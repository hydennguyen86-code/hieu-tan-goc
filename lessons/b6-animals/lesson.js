/* b6-animals — Động vật
 * (KHTN 6, Chương VII Bài 36, Kết nối tri thức; trang 125–132).
 * Đối chiếu CT GDPT 2018 môn KHTN 6; đường lây sán dây lợn (Taenia solium) đối chiếu WHO (https://www.who.int/news-room/fact-sheets/detail/taeniasis-cysticercosis) và CDC DPDx (https://www.cdc.gov/dpdx/cysticercosis/index.html), truy cập 2026-12-25.
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Pork tapeworm: undercooked infected pork gives the adult worm in the gut; swallowed eggs (unwashed hands, food, water) give larvae in the body, eating pork does not
 *   (the WHO and CDC DPDx pages above; https://www.cdc.gov/cysticercosis/about/index.html, also handwashing with soap and washing vegetables).
 * - 95 percent of animal species have no backbone (https://manoa.hawaii.edu/exploringourfluidearth/biological/invertebrates/what-invertebrate).
 * - Corals are animals; polyps catch food with tentacles (https://oceanservice.noaa.gov/facts/coral.html); same phylum as jellyfish, Cnidaria (https://en.wikipedia.org/wiki/Coral).
 * - Amphibians: skin without scales that must stay moist to take in oxygen; adult frogs also have lungs (https://en.wikipedia.org/wiki/Amphibian).
 * - Tam Dao newt is an amphibian (https://en.wikipedia.org/wiki/Tam_Dao_salamander). Seahorse is a fish with a fin on its back (https://en.wikipedia.org/wiki/Seahorse).
 * - Platypus: fur, lays eggs, young drink milk (https://australian.museum/learn/animals/mammals/platypus/).
 * - Shrimp and crabs have ten walking legs (https://en.wikipedia.org/wiki/Decapod_anatomy).
 * - Golden apple snail cuts young rice below the water line, pink eggs (https://plantix.net/en/library/plant-diseases/800019/golden-apple-snail/).
 * - Trichogramma: tiny wasps that lay their eggs inside the eggs of moths (https://en.wikipedia.org/wiki/Trichogramma).
 * - Anopheles spreads malaria (https://www.cdc.gov/mosquitoes/about/life-cycle-of-anopheles-mosquitoes.html).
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
  /* A path written around (0, 0), moved to (x, y), k times as large; f = -1 mirrors it. */
  function sh(d, x, y, k, f) { return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, function (_, a, b) { return r1(x + a * k * (f || 1)) + ' ' + r1(y + b * k); }); }
  /* A leaf from (x, y), a = angle in degrees (0 = right, 90 = up). */
  function leaf(x, y, len, w, a, fill, stroke) {
    var c = Math.cos(a * Math.PI / 180), s = -Math.sin(a * Math.PI / 180);
    function p(u, v) { return r1(x + u * c - v * s) + ' ' + r1(y + u * s + v * c); }
    return blob('M ' + p(0, 0) + ' Q ' + p(len * 0.45, -w) + ' ' + p(len, 0) + ' Q ' + p(len * 0.45, w) + ' ' + p(0, 0) + ' Z', fill || '#4ade80', stroke || GREEN, 1.5);
  }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function mosquito(x, y, k) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    return curve('M ' + p(-4, 4) + ' L ' + p(-14, 14) + ' L ' + p(-14, 26) + ' M ' + p(2, 4) + ' L ' + p(4, 16) + ' L ' + p(0, 27) + ' M ' + p(8, 3) + ' L ' + p(20, 14) + ' L ' + p(20, 26) + ' M ' + p(-18, -1) + ' L ' + p(-32, 12), INK, 2) + oval(x - 2 * k, y - 11 * k, 8 * k, 12 * k, '#e2e8f0', MUTED, 1.5) + oval(x + 13 * k, y + 2 * k, 17 * k, 5 * k, '#475569', INK, 1.5) + dot(x - 4 * k, y, 7 * k, '#475569', INK) + dot(x - 15 * k, y - 1 * k, 5 * k, '#475569', INK);
  }
  function moon(x, y, r) { return blob('M ' + x + ' ' + (y - r) + ' Q ' + (x - r * 1.5) + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q ' + (x - r * 0.5) + ' ' + y + ' ' + x + ' ' + (y - r) + ' Z', '#fde047', RUST, 1.5); }
  function sun(x, y, r) { var d = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; d += 'M ' + r1(x + 1.35 * r * Math.cos(a)) + ' ' + r1(y + 1.35 * r * Math.sin(a)) + ' L ' + r1(x + 1.8 * r * Math.cos(a)) + ' ' + r1(y + 1.8 * r * Math.sin(a)) + ' '; } return curve(d, '#d97706', 2.5) + dot(x, y, r, '#fde047', '#d97706', 2); }
  var VES = '#0284c7', WOODY = '#92400e';
  var SHELL = '#b45309', PINK = '#f472b6', PALE = '#fdba74';
  function eye(x, y, r) { return dot(x, y, r, '#ffffff', INK, 1.5) + dot(x, y, r * 0.45, INK); }
  /* Animals: (x, y) = middle, k = size; most look to the left. */
  function jellyfish(x, y, k) { return curve(sh('M -20 4 Q -28 20 -18 32 Q -10 42 -18 54 M -7 6 Q -14 22 -5 36 Q 2 46 -5 58 M 7 6 Q 0 22 8 36 Q 15 46 7 58 M 20 4 Q 13 20 21 32 Q 28 42 20 54', x, y - 8 * k, k), '#a855f7', 3) + blob(sh('M -32 6 Q -32 -34 0 -34 Q 32 -34 32 6 Q 16 14 0 6 Q -16 14 -32 6 Z', x, y - 8 * k, k), '#e9d5ff', '#7e22ce', 2.5); }
  function earthworm(x, y, k) {
    var d = sh('M -42 6 Q -26 -22 -4 0 Q 18 22 42 -6', x, y, k), s = curve(d, '#9d174d', 15 * k) + curve(d, PINK, 11 * k), i;
    for (i = 1; i < 12; i++) { var t = i / 12, u = t < 0.5 ? 2 * t : 2 * t - 1, p = t < 0.5 ? [[-42, 6], [-26, -22], [-4, 0]] : [[-4, 0], [18, 22], [42, -6]], X = [0, 1].map(function (j) { return (1 - u) * (1 - u) * p[0][j] + 2 * u * (1 - u) * p[1][j] + u * u * p[2][j]; }), D = [0, 1].map(function (j) { return (1 - u) * (p[1][j] - p[0][j]) + u * (p[2][j] - p[1][j]); }), L = Math.hypot(D[0], D[1]) / 5.5;
      s += curve(sh('M ' + r1(X[0] - D[1] / L) + ' ' + r1(X[1] + D[0] / L) + ' L ' + r1(X[0] + D[1] / L) + ' ' + r1(X[1] - D[0] / L), x, y, k), '#9d174d', 1.6); }
    return s;
  }
  function shellSpiral(x, y, k, col) { return dot(x, y, 23 * k, col || '#d97706', INK, 2.5) + curve(sh('M 21 6 Q 14 18 0 16 Q -15 12 -14 -2 Q -10 -14 2 -12 Q 12 -8 9 2 Q 4 9 -3 4 Q -6 -2 0 -3', x, y, k), INK, 2.5); }
  function snail(x, y, k) { return blob(sh('M 40 26 Q 10 30 -34 26 Q -46 18 -42 -2 Q -34 -10 -28 0 Q -26 10 -12 10 L 24 12 Q 34 16 40 26 Z', x, y, k), PALE, SHELL, 2) + curve(sh('M -38 -4 L -46 -22 M -33 -5 L -32 -24', x, y, k), SHELL, 2.5) + dot(x - 46 * k, y - 23 * k, 2.8 * k, INK) + dot(x - 32 * k, y - 25 * k, 2.8 * k, INK) + shellSpiral(x + 4 * k, y - 6 * k, k); }
  function octopus(x, y, k) {
    var arms = ['M -16 14 Q -40 16 -50 4 Q -56 -4 -48 -8', 'M -14 18 Q -38 32 -56 24 Q -62 18 -56 14', 'M -10 20 Q -26 44 -44 42 Q -52 38 -46 32', 'M -4 22 Q -8 48 -22 52 Q -32 52 -28 44', 'M 4 22 Q 8 48 22 52 Q 32 52 28 44', 'M 10 20 Q 26 44 44 42 Q 52 38 46 32', 'M 14 18 Q 38 32 56 24 Q 62 18 56 14', 'M 16 14 Q 40 16 50 4 Q 56 -4 48 -8'];
    return arms.map(function (d) { return curve(sh(d, x, y, k), '#be123c', 10 * k); }).join('') + arms.map(function (d) { return curve(sh(d, x, y, k), '#fb7185', 7 * k).replace('<path', '<path class="arm"'); }).join('') + blob(sh('M -20 16 Q -34 -46 0 -48 Q 34 -46 20 16 Q 0 30 -20 16 Z', x, y, k), '#fb7185', '#be123c', 2.5) + eye(x - 9 * k, y + 1 * k, 5 * k) + eye(x + 9 * k, y + 1 * k, 5 * k);
  }
  /* Jointed legs: each is a path with one bend. */
  function legs(list, x, y, k, col, w) { return list.map(function (d) { return curve(sh(d, x, y, k), col, w).replace('<path', '<path class="leg"'); }).join(''); }
  function grasshopper(x, y, k) {
    return legs(['M -12 8 L -20 20 L -26 28', 'M -2 9 L -6 20 L -10 28', 'M 8 6 L 34 -22 L 46 28'], x + 3 * k, y - 2 * k, k, '#3f6212', 2.5) + blob(sh('M -30 -8 Q 0 -18 46 2 Q 30 12 -26 10 Z', x, y, k), '#a3e635', '#3f6212', 2.5) + blob(sh('M -28 -8 Q -46 -14 -44 6 Q -38 14 -26 10 Z', x, y, k), '#84cc16', '#3f6212', 2.5) + dot(x - 37 * k, y - 3 * k, 3.4 * k, INK) + curve(sh('M -40 -10 Q -50 -26 -60 -28 M -36 -10 Q -42 -28 -50 -34', x, y, k), '#3f6212', 2) +
      legs(['M -16 8 L -24 18 L -32 28', 'M -6 9 L -12 18 L -18 28', 'M 4 6 L 28 -24 L 40 28'], x, y, k, '#4d7c0f', 3);
  }
  function crab(x, y, k) {
    var L = ['M -26 2 L -44 -4 L -52 14', 'M -27 7 L -46 6 L -50 24', 'M -25 12 L -42 18 L -42 33', 'M -20 16 L -32 28 L -28 39'], R = L.map(function (d) { return d.replace(/(-?\d+) (-?\d+)/g, function (_, a, b) { return -a + ' ' + b; }); });
    return legs(L.concat(R), x, y, k, '#9a3412', 4 * k + 0.5) + [1, -1].map(function (f) { return curve(sh('M 22 -6 L 40 -16 L 38 -26', x, y, k, f), '#9a3412', 5 * k) + blob(sh('M 36 -24 Q 24 -36 34 -50 L 38 -38 L 46 -50 Q 54 -34 42 -24 Z', x, y, k, f), '#fb923c', '#9a3412', 2) + curve(sh('M 8 -14 L 9 -24', x, y, k, f), '#9a3412', 2.5) + dot(x + f * 9 * k, y - 26 * k, 3.4 * k, INK); }).join('') + oval(x, y + 2 * k, 31 * k, 19 * k, '#fb923c', '#9a3412', 2.5) + curve(sh('M -10 6 Q 0 12 10 6', x, y, k), '#9a3412', 2);
  }
  function spider(x, y, k) {
    var L = ['M -8 -14 L -30 -34 L -38 -52', 'M -9 -9 L -36 -18 L -52 -30', 'M -9 -4 L -36 2 L -50 20', 'M -8 1 L -28 20 L -34 46'], R = L.map(function (d) { return d.replace(/(-?\d+) (-?\d+)/g, function (_, a, b) { return -a + ' ' + b; }); });
    return legs(L.concat(R), x, y, k, INK, 3) + oval(x, y + 18 * k, 17 * k, 21 * k, '#78716c', INK, 2.5) + oval(x, y - 8 * k, 11 * k, 12 * k, '#a8a29e', INK, 2.5) + dot(x - 4 * k, y - 14 * k, 2 * k, INK) + dot(x + 4 * k, y - 14 * k, 2 * k, INK);
  }
  /* Shrimp seen from above: ten walking legs. */
  function shrimp(x, y, k) {
    var L = [-22, -15, -8, -1, 6].map(function (t, i) { return 'M -8 ' + t + ' L -26 ' + (t - 8 + i * 4) + ' L -36 ' + (t - 2 + i * 6); }), R = L.map(function (d) { return d.replace(/(-?\d+) (-?\d+)/g, function (_, a, b) { return -a + ' ' + b; }); });
    return legs(L.concat(R), x, y, k, '#c2410c', 2.6) + curve(sh('M -4 -36 Q -20 -52 -36 -50 M 4 -36 Q 20 -52 36 -50', x, y, k), '#c2410c', 2) + [-1, 0, 1].map(function (f) { return leaf(x, y + 44 * k, 22 * k, 6 * k, 270 + f * 32, '#fdba74', '#c2410c'); }).join('') +
      blob(sh('M 0 -50 L 11 -28 L 12 8 Q 8 30 5 48 L -5 48 Q -8 30 -12 8 L -11 -28 Z', x, y, k), '#fed7aa', '#c2410c', 2.5) + curve(sh('M -12 10 Q 0 15 12 10 M -10 21 Q 0 26 10 21 M -8 32 Q 0 37 8 32 M -6 41 Q 0 45 6 41', x, y, k), '#c2410c', 2) + dot(x - 9 * k, y - 32 * k, 3 * k, INK) + dot(x + 9 * k, y - 32 * k, 3 * k, INK);
  }
  function fish(x, y, k, col) { return blob(sh('M 26 0 L 46 -16 L 42 0 L 46 16 Z', x, y, k), col || '#38bdf8', LINE, 2) + blob(sh('M -6 -14 Q 4 -28 18 -10 Z', x, y, k), col || '#38bdf8', LINE, 2) + oval(x, y, 32 * k, 16 * k, col || '#38bdf8', LINE) + eye(x - 20 * k, y - 4 * k, 4 * k) + curve(sh('M -10 -9 Q -5 0 -10 9 M 2 -6 Q 6 0 2 6 M 13 -5 Q 17 0 13 5', x, y, k), LINE, 2); }
  function frog(x, y, k) { return blob(sh('M 12 24 Q 44 28 40 4 Q 30 -10 14 0 Z', x, y, k), '#4ade80', GREEN, 2.5) + curve(sh('M 32 22 L 44 28 L 22 28', x, y, k), GREEN, 4) + blob(sh('M -38 0 Q -38 -16 -22 -18 Q 4 -20 28 14 Q 20 28 -8 24 Q -30 16 -38 0 Z', x, y, k), '#86efac', GREEN, 2.5) + eye(x - 24 * k, y - 18 * k, 6 * k) + curve(sh('M -37 2 Q -28 6 -18 0', x, y, k), GREEN, 2) + curve(sh('M -12 20 L -16 30 L -26 30', x, y, k), GREEN, 4) + dot(x + 4 * k, y - 2 * k, 2.6 * k, GREEN) + dot(x + 14 * k, y + 8 * k, 2.6 * k, GREEN); }
  /* A lizard (dry = true) or a newt, seen from above, head to the left. */
  function lizard(x, y, k, dry) {
    var c = dry ? ['#d6b370', '#78350f'] : ['#57534e', '#1c1917'], s = curve(sh('M 26 0 Q 48 -12 64 2 Q 76 12 88 2', x, y, k), c[1], 10 * k) + curve(sh('M 26 0 Q 48 -12 64 2 Q 76 12 88 2', x, y, k), c[0], 6.5 * k);
    s += [[-16, -1], [-16, 1], [18, -1], [18, 1]].map(function (p) { var f = p[1], a = p[0], toes = dry ? 'M ' + (a - 12) + ' ' + f * 28 + ' L ' + (a - 20) + ' ' + f * 27 + ' M ' + (a - 12) + ' ' + f * 28 + ' L ' + (a - 17) + ' ' + f * 35 + ' M ' + (a - 12) + ' ' + f * 28 + ' L ' + (a - 9) + ' ' + f * 36 : ''; return curve(sh('M ' + a + ' ' + f * 9 + ' L ' + (a + 4) + ' ' + f * 20 + ' L ' + (a - 12) + ' ' + f * 28, x, y, k), c[1], 5 * k) + (dry ? curve(sh(toes, x, y, k), c[1], 2) : dot(x + (a - 12) * k, y + f * 28 * k, 4.5 * k, c[0], c[1], 1.5)); }).join('');
    s += oval(x, y, 32 * k, 13 * k, c[0], c[1], 2.5) + blob(sh('M -26 -9 Q -46 -14 -52 0 Q -46 14 -26 9 Z', x, y, k), c[0], c[1], 2.5) + dot(x - 41 * k, y - 7 * k, 2.6 * k, INK) + dot(x - 41 * k, y + 7 * k, 2.6 * k, INK);
    if (dry) s += curve(sh([[-14, -5], [-4, -5], [6, -5], [16, -5], [-19, 1], [-9, 1], [1, 1], [11, 1], [-14, 7], [-4, 7], [6, 7], [16, 7]].map(function (p) { return 'M ' + (p[0] - 4) + ' ' + p[1] + ' L ' + p[0] + ' ' + (p[1] - 4) + ' L ' + (p[0] + 4) + ' ' + p[1]; }).join(' '), x, y, k), c[1], 1.6);
    return s;
  }
  function bird(x, y, k, col, hawk) { return blob(sh('M 26 -2 L 56 -12 L 50 12 Z', x, y, k), hawk ? '#78350f' : '#0284c7', LINE, 2) + curve(sh('M -6 20 L -6 34 M 8 20 L 8 34', x, y, k), RUST, 3) + oval(x, y, 32 * k, 21 * k, col, LINE) + dot(x - 28 * k, y - 20 * k, 14 * k, col, LINE, 2) + blob(sh(hawk ? 'M -40 -26 Q -56 -24 -52 -10 Q -46 -16 -40 -15 Z' : 'M -41 -24 L -56 -18 L -40 -14 Z', x, y, k), '#f59e0b', RUST, 1.5) + dot(x - 31 * k, y - 23 * k, 2.6 * k, INK) + blob(sh('M -10 -8 Q 14 -18 26 6 Q 4 14 -10 -8 Z', x, y, k), hawk ? '#78350f' : '#0284c7', LINE, 1.5); }
  function rabbit(x, y, k) { return oval(x - 25 * k, y - 34 * k, 5 * k, 17 * k, '#e7e5e4', LINE) + oval(x - 14 * k, y - 34 * k, 5 * k, 17 * k, '#d6d3d1', LINE) + dot(x + 34 * k, y + 6 * k, 8 * k, '#ffffff', LINE, 2) + oval(x + 8 * k, y + 6 * k, 28 * k, 20 * k, '#e7e5e4', LINE) + oval(x - 22 * k, y - 10 * k, 16 * k, 14 * k, '#e7e5e4', LINE) + dot(x - 27 * k, y - 13 * k, 2.8 * k, INK) + dot(x - 38 * k, y - 8 * k, 2.4 * k, PINK) + oval(x - 12 * k, y + 26 * k, 11 * k, 5 * k, '#e7e5e4', LINE) + oval(x + 20 * k, y + 26 * k, 14 * k, 5 * k, '#e7e5e4', LINE); }
  function whale(x, y, k) { return blob(sh('M 62 -4 Q 84 -10 88 -32 Q 100 -26 100 -14 Q 112 -22 120 -16 Q 110 4 80 10 Z', x, y, k), '#475569', INK, 2.5) + blob(sh('M -70 4 Q -66 -34 -10 -34 Q 44 -30 84 -2 Q 60 26 0 30 Q -62 32 -70 4 Z', x, y, k), '#64748b', INK, 2.5) + blob(sh('M -68 10 Q -30 18 4 28 Q -56 34 -68 10 Z', x, y, k), '#e2e8f0', INK, 1.5) + blob(sh('M -18 14 Q -10 36 8 40 Q 10 24 0 12 Z', x, y, k), '#475569', INK, 2) + eye(x - 44 * k, y + 2 * k, 4 * k); }
  function bat(x, y, k) {
    var w = 'M 8 -8 Q 30 -36 72 -26 Q 62 -10 66 8 Q 52 -2 42 12 Q 32 2 22 16 Q 16 8 8 12 Z';
    return blob(sh(w, x, y, k), '#78716c', INK, 2.5) + blob(sh(w, x, y, k, -1), '#78716c', INK, 2.5) + curve(sh('M 10 -6 L 42 12 M 26 -20 L 42 12 M 26 -20 L 66 8', x, y, k), INK, 1.5) + curve(sh('M 10 -6 L 42 12 M 26 -20 L 42 12 M 26 -20 L 66 8', x, y, k, -1), INK, 1.5) + oval(x, y + 4 * k, 11 * k, 18 * k, '#92603a', INK) + blob(sh('M -11 -18 L -13 -34 L -2 -25 Z M 11 -18 L 13 -34 L 2 -25 Z', x, y, k), '#92603a', INK, 2) + dot(x, y - 16 * k, 11 * k, '#92603a', INK, 2) + dot(x - 4 * k, y - 18 * k, 2 * k, INK) + dot(x + 4 * k, y - 18 * k, 2 * k, INK);
  }
  function mouse(x, y, k) { return curve(sh('M 28 8 Q 46 14 50 -8', x, y, k), PINK, 3) + oval(x + 4 * k, y + 4 * k, 27 * k, 15 * k, '#a8a29e', INK) + dot(x - 16 * k, y - 10 * k, 9 * k, '#d6d3d1', INK, 2) + blob(sh('M -16 -8 L -42 6 L -14 14 Z', x, y, k), '#a8a29e', INK, 2) + dot(x - 25 * k, y + 1 * k, 2.4 * k, INK) + dot(x - 42 * k, y + 6 * k, 3 * k, PINK); }
  function snake(x, y, k) { var d = sh('M 40 14 Q 28 -12 14 4 Q 0 22 -12 2 Q -22 -16 -32 -10', x, y, k); return curve(d, '#3f6212', 13 * k) + curve(d, '#84cc16', 9 * k) + curve(sh('M -42 -8 L -52 -6 M -52 -6 L -57 -10 M -52 -6 L -57 -2', x, y, k), RED, 1.8) + oval(x - 36 * k, y - 9 * k, 10 * k, 7 * k, '#84cc16', '#3f6212') + dot(x - 38 * k, y - 11 * k, 2 * k, INK); }
  function greens(x, y, k) { return [150, 30, 120, 60, 90].map(function (a) { return leaf(x, y, 46 * k, 17 * k, a, '#4ade80') + curve('M ' + x + ' ' + y + ' L ' + r1(x + 34 * k * Math.cos(a * Math.PI / 180)) + ' ' + r1(y - 34 * k * Math.sin(a * Math.PI / 180)), GREEN, 1.5); }).join(''); }
  function rice(x, y, k) { return curve(sh('M 0 0 L 0 -52', x, y, k), GREEN, 3) + leaf(x, y - 8 * k, 44 * k, 4.5 * k, 62) + leaf(x, y - 8 * k, 44 * k, 4.5 * k, 118) + leaf(x, y - 26 * k, 32 * k, 4 * k, 70) + leaf(x, y - 26 * k, 32 * k, 4 * k, 110); }
  function blossom(x, y, r) { var s = ''; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; s += oval(x + r * 0.62 * Math.cos(a), y + r * 0.62 * Math.sin(a), r * 0.42, r * 0.42, '#f9a8d4', '#be185d', 1.5); } return s + dot(x, y, r * 0.34, '#facc15', RUST, 1.5); }
  function wasp(x, y, k) { return legs(['M -4 6 L -10 14 L -14 20', 'M 1 7 L 0 14 L -2 21', 'M 6 6 L 10 13 L 12 20'], x, y, k, INK, 1.8) + leaf(x, y - 4 * k, 34 * k, 9 * k, 40, '#e0f2fe', '#64748b') + leaf(x, y - 4 * k, 28 * k, 7 * k, 68, '#e0f2fe', '#64748b') + oval(x + 14 * k, y + 2 * k, 13 * k, 7 * k, '#fbbf24', INK) + dot(x, y, 7 * k, '#fbbf24', INK, 2) + dot(x - 11 * k, y - 2 * k, 6 * k, '#fde68a', INK, 2) + dot(x - 13 * k, y - 3 * k, 2.4 * k, '#dc2626') + curve(sh('M -14 -7 L -20 -15 L -26 -14', x, y, k), INK, 1.8); }
  function face(x, y, r, ill) { return dot(x, y, r, ill ? '#fecaca' : '#fde4c8', INK, 2.5) + blob(sh('M -1 -0.2 Q -0.9 -1.15 0 -1.12 Q 0.9 -1.15 1 -0.2 Q 0.5 -0.6 -1 -0.2 Z', x, y, r), INK) + dot(x - r * 0.35, y, r * 0.09, INK) + dot(x + r * 0.35, y, r * 0.09, INK) + curve(ill ? sh('M -0.3 0.55 Q 0 0.3 0.3 0.55', x, y, r) : sh('M -0.3 0.42 Q 0 0.7 0.3 0.42', x, y, r), INK, 2.5) + (ill ? curve(sh('M 0.1 0.45 L 0.8 0.75', x, y, r), RED, 4) : ''); }
  function pinkEggs(x, y, k) { return [[-5, -14], [4, -15], [-7, -5], [1, -6], [8, -7], [-6, 4], [2, 3], [8, 2], [-3, 12], [5, 11]].map(function (p) { return dot(x + p[0] * k, y + p[1] * k, 5 * k, '#f472b6', '#be185d', 1.3).replace('<circle', '<circle class="egg"'); }).join(''); }

  function picHook() { return svgWrap(196, box(0, 58, 205, 82, '#bae6fd') + box(205, 0, 195, 140, '#312e81') + whale(86, 100, 0.8) + curve('M 78 62 Q 74 40 58 38 M 78 62 Q 82 40 98 38', VES, 3) + moon(236, 32, 13) + bat(304, 74, 1.1) + T(100, 164, 'Cá voi', 'Whale') + T(304, 164, 'Con dơi', 'Bat')); }
  /* The groups */
  function picGrid() {
    var s = ''; for (var i = 0; i < 100; i++) s += '<rect class="' + (i < 95 ? 'inv' : 'ver') + '" x="' + (20 + (i % 20) * 18) + '" y="' + (14 + Math.floor(i / 20) * 18) + '" width="15" height="15" rx="2" fill="' + (i < 95 ? '#fb923c' : BLUE) + '"/>';
    return svgWrap(168, s + T(140, 132, 'Không xương sống', 'No backbone', { fill: '#9a3412' }) + T(328, 132, 'Có xương', 'Backbone', { fill: BLUE }));
  }
  function picJelly() { return svgWrap(160, box(0, 0, 400, 160, '#e0f2fe', null, 14) + jellyfish(200, 74, 1.25)); }
  function picWormBody() { return svgWrap(140, earthworm(200, 70, 2.3)); }
  function picSnail() { return svgWrap(150, box(40, 116, 320, 12, '#e7d3b1', null, 6) + snail(200, 78, 1.55)); }
  function picJoints() { return svgWrap(176, grasshopper(76, 72, 1.05) + crab(204, 74, 1) + spider(336, 70, 0.95) + T(72, 142, 'Châu chấu', 'Grasshopper') + T(204, 142, 'Cua', 'Crab') + T(336, 142, 'Nhện', 'Spider')); }
  function picFive() {
    return svgWrap(296, [[fish(56, 28, 0.9), 'Cá', 'Fish', 'Vây, vảy', 'Fins, scales'], [frog(56, 84, 0.85), 'Lưỡng cư', 'Amphibian', 'Da ẩm', 'Moist skin'], [lizard(46, 144, 0.55, true), 'Bò sát', 'Reptile', 'Vảy khô', 'Dry scales'], [bird(58, 204, 0.7, '#38bdf8'), 'Chim', 'Bird', 'Lông vũ', 'Feathers'], [rabbit(56, 262, 0.68), 'Thú', 'Mammal', 'Lông mao', 'Fur']].map(function (r, i) {
      return r[0] + T(116, 26 + i * 58, r[1], r[2], { anchor: 'start' }) + T(258, 26 + i * 58, r[3], r[4], { anchor: 'start', fill: GREEN });
    }).join(''));
  }
  /* What animals do */
  function picBee() {
    var bee = leaf(150, 58, 34, 11, 60, '#e0f2fe', '#64748b') + leaf(154, 58, 32, 10, 95, '#e0f2fe', '#64748b') + oval(152, 70, 24, 15, '#facc15', INK) + curve('M 146 57 V 83 M 157 56 V 84 M 167 60 V 80', INK, 4) + dot(127, 66, 10, INK) + dot(124, 64, 2.2, '#ffffff') + curve('M 121 58 L 112 48', INK, 2);
    return svgWrap(184, curve('M 76 82 V 116', GREEN, 5) + blossom(76, 66, 36) + bee + arrow(196, 70, 246, 70) + curve('M 310 34 Q 312 22 322 16', WOODY, 4) + leaf(312, 28, 26, 9, 10) + dot(310, 70, 36, '#fb923c', RUST, 2.5) + T(76, 146, 'Hoa', 'Flower') + T(310, 146, 'Quả', 'Fruit'));
  }
  function picWorm() { return svgWrap(186, box(0, 34, 400, 94, '#a16207') + rice(60, 36, 0.6) + rice(330, 36, 0.6) + curve('M 90 34 Q 100 80 160 84 M 250 84 Q 296 90 300 34 M 200 100 Q 220 122 330 112', '#e7d3b1', 13) + earthworm(204, 84, 1.05) + T(200, 152, 'Đất tơi xốp', 'Loose soil')); }
  function picEaten() { return svgWrap(172, rice(48, 104, 1.35) + arrow(88, 70, 120, 70) + grasshopper(196, 74, 0.95) + arrow(250, 70, 282, 70) + frog(338, 74, 1) + T(48, 138, 'Lúa', 'Rice') + T(190, 138, 'Châu chấu', 'Grasshopper') + T(338, 138, 'Ếch', 'Frog')); }
  function picUse() {
    var eggs = [[52, 80], [84, 80], [68, 56]].map(function (p) { return oval(p[0], p[1], 16, 21, '#fde4c8', RUST); }).join(''), milk = blob('M 172 34 L 228 34 L 220 104 L 180 104 Z', '#e0f2fe', LINE) + blob('M 174 52 L 226 52 L 220 102 L 180 102 Z', '#ffffff', LINE, 1.5);
    return svgWrap(176, eggs + milk + dot(332, 70, 34, '#f9a8d4', '#be185d', 2.5) + curve('M 302 60 Q 332 84 362 58 M 300 76 Q 334 100 364 74 M 316 42 Q 312 74 330 102 M 340 38 Q 334 70 352 96 M 340 104 Q 370 110 386 98', '#be185d', 2) + T(68, 138, 'Trứng', 'Eggs') + T(200, 138, 'Sữa', 'Milk') + T(332, 138, 'Len', 'Wool'));
  }
  function picPest() { return svgWrap(192, box(0, 74, 400, 58, '#bae6fd') + rice(50, 126, 1.3) + rice(100, 126, 1.3) + curve('M 340 128 V 26', WOODY, 7) + pinkEggs(340, 44, 1.05) + curve('M 150 128 V 98 M 176 128 V 92', GREEN, 4) + snail(238, 100, 0.95) + T(120, 156, 'Ốc bươu vàng', 'Golden apple snail') + T(330, 156, 'Trứng', 'Eggs')); }
  function picMalaria() { return svgWrap(180, face(88, 66, 38, true) + arrow(132, 66, 160, 66, RED) + mosquito(199, 60, 0.85) + arrow(240, 66, 268, 66, RED) + face(312, 66, 38, false) + T(88, 142, 'Người bệnh', 'Sick person') + T(304, 142, 'Người khoẻ', 'Healthy person')); }
  function picMap() {
    function cell(y, col, list, vi, en) { return box(8, y, 384, 126, '#ffffff', col, 10) + list.join('') + T(200, y + 92, vi, en, { fill: col }); }
    return svgWrap(272, cell(6, '#9a3412', [jellyfish(48, 44, 0.62), earthworm(126, 42, 0.8), snail(208, 42, 0.75), crab(286, 46, 0.6), spider(358, 40, 0.52)], 'Không xương sống', 'No backbone') + cell(140, BLUE, [fish(54, 180, 0.8), frog(130, 178, 0.75), lizard(196, 182, 0.42, true), bird(286, 182, 0.55, '#38bdf8'), rabbit(356, 182, 0.55)], 'Có xương sống', 'Backbone'));
  }
  /* Questions */
  function picOcto() { return svgWrap(156, box(0, 0, 400, 156, '#e0f2fe', null, 14) + octopus(200, 78, 1.25)); }
  function picDrought() { return svgWrap(160, sun(58, 36, 17) + blob('M 0 92 Q 90 84 130 112 Q 200 132 280 110 Q 320 86 400 92 V 160 H 0 Z', '#d6b98c', RUST, 2) + curve('M 150 122 L 170 140 L 160 158 M 170 140 L 200 146 M 230 126 L 222 144 L 240 158 M 222 144 L 200 146 M 60 104 L 76 122 L 66 142 M 76 122 L 104 128 M 330 104 L 318 124 L 338 144 M 318 124 L 290 130', '#78350f', 2.5) + frog(206, 90, 1.1)); }
  function picTrays() {
    function tray(x, y, n, list) { return box(x, y, 188, 88, '#ffffff', '#94a3b8', 10) + T(x + 20, y + 52, String(n)) + list.join(''); }
    return svgWrap(196, tray(8, 8, 1, [jellyfish(62, 48, 0.5), earthworm(106, 52, 0.4), snake(162, 52, 0.48)]) + tray(204, 8, 2, [crab(270, 56, 0.42), spider(320, 52, 0.42), frog(367, 54, 0.44)]) +
      tray(8, 100, 3, [snail(70, 144, 0.48), shrimp(116, 146, 0.52), earthworm(163, 144, 0.42)]) + tray(204, 100, 4, [grasshopper(276, 146, 0.42), octopus(324, 142, 0.34), fish(366, 144, 0.4)]));
  }
  function picCoral() {
    var br = 'M 92 124 V 88 M 92 96 Q 66 84 62 52 M 92 88 Q 98 60 90 28 M 94 92 Q 122 80 128 46 M 64 68 Q 48 60 42 44 M 124 66 Q 142 58 148 40', s = curve(br, '#be123c', 17) + curve(br, '#fb7185', 12);
    s += [[62, 50], [90, 26], [128, 44], [42, 42], [148, 38], [78, 84], [108, 78], [92, 60]].map(function (p) { return dot(p[0], p[1], 3.5, '#fff1f2', '#be123c', 1); }).join('') + curve('M 104 58 L 230 26 M 104 64 L 232 108', MUTED, 1.8) + dot(286, 68, 60, '#e0f2fe', LINE, 3);
    [-62, -38, -14, 14, 38, 62].forEach(function (a, i) { var r = (a - 90) * Math.PI / 180; s += curve('M ' + r1(286 + a * 0.32) + ' 74 Q ' + r1(286 + 30 * Math.cos(r)) + ' ' + r1(74 + 34 * Math.sin(r)) + ' ' + r1(286 + 50 * Math.cos(r) + (i % 2 ? 5 : -5)) + ' ' + r1(76 + 50 * Math.sin(r)), '#fb7185', 6); });
    return svgWrap(196, s + blob('M 262 114 L 264 76 Q 286 66 308 76 L 310 114 Z', '#fda4af', '#be123c', 2.5) + oval(286, 76, 11, 5, '#881337') + T(94, 160, 'Cành san hô', 'Coral branch') + T(292, 160, 'Phóng to', 'Enlarged'));
  }
  function picLegs() { return svgWrap(188, spider(70, 70, 1.05) + shrimp(204, 66, 1.05) + earthworm(332, 70, 1.1) + T(70, 154, 'Nhện', 'Spider') + T(204, 154, 'Tôm', 'Shrimp') + T(332, 154, 'Giun đất', 'Earthworm')); }
  function picChain() {
    function g(n, art) { return '<g data-chain="' + n + '">' + art + '</g>'; }
    return svgWrap(164, g('plant', greens(42, 86, 0.75)) + arrow(80, 66, 104, 66) + g('mouse', mouse(144, 66, 0.68)) + arrow(184, 66, 208, 66) + g('snake', snake(252, 68, 0.6)) + arrow(284, 66, 308, 66) + g('hawk', bird(352, 74, 0.62, '#b45309', true)) + T(44, 130, 'Rau', 'Greens') + T(146, 130, 'Chuột', 'Mouse') + T(238, 130, 'Rắn', 'Snake') + T(334, 130, 'Diều hâu', 'Hawk'));
  }
  function picTwins() { return svgWrap(150, box(6, 8, 190, 104, '#fef9c3', null, 10) + box(204, 8, 190, 104, '#dbeafe', null, 10) + lizard(82, 60, 1.05, true) + lizard(280, 60, 1.05, false) + T(100, 138, 'A') + T(300, 138, 'B')); }
  function picField() {
    return svgWrap(158, box(0, 68, 400, 90, '#bae6fd') + box(0, 134, 400, 24, '#a16207') + rice(40, 138, 1.35) + rice(208, 138, 1.35) + rice(374, 138, 1.35) + curve('M 82 138 V 88 M 124 138 V 94 M 166 138 V 86 M 250 138 V 92 M 334 138 V 88', GREEN, 4) + leaf(92, 66, 36, 4, 8) + leaf(140, 72, 34, 4, 172) + leaf(236, 66, 34, 4, 4) + curve('M 292 138 V 14', WOODY, 8) + pinkEggs(292, 34, 1.05));
  }
  function picPath() {
    var hand = blob(sh('M -20 30 L -20 0 Q -32 -12 -26 -18 Q -18 -18 -14 -8 L -14 -34 Q -9 -40 -5 -34 L -4 -14 L -3 -40 Q 2 -46 6 -40 L 7 -14 L 9 -34 Q 14 -40 18 -33 L 18 6 Q 18 22 12 30 Z', 148, 62, 1), '#fde4c8', INK, 2.5), bugs = function (l) { return l.map(function (p) { return dot(p[0], p[1], 3.6, '#7c2d12', INK, 1); }).join(''); };
    var mouth = dot(248, 62, 34, '#fde4c8', INK, 2.5) + dot(236, 52, 3, INK) + dot(260, 52, 3, INK) + oval(248, 76, 12, 9, '#881337', INK) + bugs([[248, 76]]);
    var body = dot(346, 34, 15, '#fde4c8', INK, 2.5) + blob('M 318 98 L 320 62 Q 322 50 346 50 Q 370 50 372 62 L 374 98 Z', '#bfdbfe', INK, 2.5) + [[336, 68], [356, 74], [342, 86]].map(function (p) { return oval(p[0], p[1], 6.5, 4.5, '#ffffff', RED, 2); }).join('');
    return svgWrap(172, blob('M 14 96 Q 20 68 50 66 Q 82 68 88 96 Z', '#a16207', INK, 2) + bugs([[36, 82], [50, 76], [64, 84], [48, 90], [74, 90]]) + arrow(92, 62, 114, 62, RED) + hand + bugs([[140, 74], [154, 66], [150, 84]]) + arrow(180, 62, 206, 62, RED) + mouth + arrow(288, 62, 310, 62, RED) + body + T(50, 136, 'Trứng', 'Eggs') + T(148, 136, 'Tay', 'Hands') + T(248, 136, 'Miệng', 'Mouth') + T(346, 136, 'Cơ thể', 'Body'));
  }
  function picWasp() {
    function eggs(x, col, open) { return leaf(x - 88, 88, 178, 44, 0, '#bbf7d0') + curve('M ' + (x - 88) + ' 88 H ' + (x + 80), GREEN, 2) + [[-34, 84], [-8, 78], [18, 84], [-20, 98], [8, 100]].map(function (p, i) { return oval(x + p[0], p[1], 13, 9, col, INK) + (open && i !== 1 ? dot(x + p[0] + 3, p[1] - 1, 4, '#f8fafc', INK, 1.5) : ''); }).join(''); }
    return svgWrap(182, eggs(100, '#fef9c3', false) + wasp(98, 54, 0.95) + eggs(300, '#57534e', true) + wasp(268, 56, 0.7) + wasp(324, 50, 0.7) + wasp(352, 74, 0.6) + T(100, 146, 'Lúc thả ong', 'Wasps set free') + T(300, 146, 'Ít lâu sau', 'Later on'));
  }

  KL.registerLesson({
    id: 'b6-animals',
    version: 2,
    minutes: 30,
    summary: q('Người ta dựa vào đâu để xếp nhóm động vật, và chúng giúp ích hay gây hại cho ta thế nào?',
      'What do we look at to sort animals into groups, and how do they help or harm us?'),

    terms: [
      { vi: 'động vật không xương sống', en: 'invertebrates', note: q('trong cơ thể không có xương sống, ví dụ sứa, giun đất, ốc, cua', 'animals with no backbone, for example jellyfish, earthworms, snails, crabs') },
      { vi: 'động vật có xương sống', en: 'vertebrates', note: q('gồm cá, lưỡng cư, bò sát, chim và thú', 'fish, amphibians, reptiles, birds and mammals') },
      { vi: 'chân khớp', en: 'arthropods', note: q('động vật không xương sống có chân gồm nhiều đốt nối nhau, ví dụ châu chấu, cua, nhện', 'invertebrates with legs made of joined parts, for example grasshoppers, crabs, spiders') },
      { vi: 'thú (động vật có vú)', en: 'mammals', note: q('phần lớn có lông mao, nuôi con bằng sữa', 'most have fur; they feed their young with milk') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Động vật', en: 'Animals' }, url: 'https://www.youtube.com/watch?v=XXyUT10sTl0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Động vật không xương sống', en: 'Invertebrates' }, url: 'https://www.youtube.com/watch?v=lyoOj_XkbFs' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Vai trò của động vật', en: 'Roles of animals' }, url: 'https://www.youtube.com/watch?v=mtQc8LWWvaU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vertebrates and invertebrates classification kids (tiếng Anh)', 'Animal groups (English)'), url: search('vertebrates and invertebrates classification for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Why are whales and bats mammals (tiếng Anh)', 'Whales and bats are mammals (English)'), url: search('why are whales and bats mammals science for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Hùng xếp con vật theo chỗ ở: cá voi vào nhóm Cá, con dơi vào nhóm Chim.', 'Hung sorts animals by where they live: the whale with the fish, the bat with the birds.'),
        figure: { svg: picHook(), alt: q('Cá voi phun nước trên mặt biển; con dơi có hai tai bay trong đêm.', 'A whale spouting at the sea surface; a bat with two ears flying at night.') },
        text: q('Thật ra hai con này cùng thuộc một nhóm.', 'In fact both animals belong to one and the same group.'),
        prompt: q('Theo con, đó là nhóm nào?', 'Which group do you think it is?'),
        options: [
          { text: q('Nhóm Cá', 'Fish') },
          { text: q('Nhóm Thú', 'Mammals') },
          { text: q('Nhóm Chim', 'Birds') }
        ],
        answer: 1,
        reveal: q('Cả hai đều thở bằng phổi và nuôi con bằng sữa nên là thú. Người ta xếp nhóm theo đặc điểm cơ thể, không theo chỗ ở.',
          'Both breathe with lungs and feed their young with milk, so they are mammals. Animals are grouped by their bodies, not by where they live.')
      },

      explore: {
        intro: q('Sáu con vật này dễ làm người ta xếp nhầm. Con tìm dấu hiệu trong hình trước, rồi mới đoán nhóm.', 'These six animals are easy to put in the wrong group. Find a clue in the picture first, then predict the group.'),
        widget: 'b6-animals/sort-animal',
        tasks: [
          { id: 'try-two', auto: true, text: q('Chọn đúng cả dấu hiệu lẫn nhóm ngay lần đầu cho 2 con vật.', 'Get both the clue and the group right the first time for 2 animals.') },
          { id: 'try-four', auto: true, text: q('Làm đúng ngay lần đầu cho 4 con vật.', 'Do the same for 4 animals.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Các nhóm động vật', 'Groups of animals'),
            items: [
              { svg: picGrid(), alt: q('Một trăm ô vuông: 95 ô cam là không xương sống, 5 ô xanh là có xương sống.', 'A hundred squares: 95 orange for no backbone, 5 blue for a backbone.'),
                text: q('Cứ 100 loài động vật thì khoảng 95 loài không có xương sống.', 'Out of every 100 animal species, about 95 have no backbone.') },
              { svg: picJelly(), alt: q('Con sứa hình chiếc dù, có nhiều tua ở phía dưới.', 'An umbrella-shaped jellyfish with many tentacles below.'),
                text: q('Sứa thuộc nhóm ruột khoang: thân rỗng, quanh miệng có tua bắt mồi.', 'Jellyfish are cnidarians: a hollow body with tentacles around the mouth to catch food.') },
              { svg: picWormBody(), alt: q('Con giun đất dài, thân có nhiều vòng.', 'A long earthworm with many rings.'),
                text: q('Giun đất thuộc nhóm giun đốt: thân dài, chia thành nhiều đốt.', 'Earthworms are annelids: a long body divided into many rings.') },
              { svg: picSnail(), alt: q('Con ốc sên mang vỏ xoắn, bò bằng phần thịt mềm.', 'A snail with a spiral shell creeping on its soft body.'),
                text: q('Ốc sên thuộc nhóm thân mềm, nhóm mà phần lớn có vỏ cứng che thân.', 'Snails are molluscs, a group in which most have a hard shell over the body.') },
              { svg: picJoints(), alt: q('Châu chấu, cua và nhện, chân con nào cũng gập ở các chỗ nối.', 'A grasshopper, a crab and a spider; all their legs bend at joints.'),
                text: q('Châu chấu, cua và nhện là chân khớp: chân gồm nhiều đốt nối nhau.', 'Grasshoppers, crabs and spiders are arthropods: their legs are made of joined parts.') },
              { svg: picFive(), alt: q('Năm hàng: cá có vây và vảy, lưỡng cư da ẩm, bò sát vảy khô, chim lông vũ, thú lông mao.', 'Five rows: fish with fins and scales, amphibian with moist skin, reptile with dry scales, bird with feathers, mammal with fur.'),
                text: q('Động vật có xương sống gồm năm nhóm, và lớp da bên ngoài giúp ta nhận ra chúng.', 'Vertebrates come in five groups, and their outer covering helps us tell them apart.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6an-w1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picOcto(), alt: q('Bạch tuộc: đầu to có hai mắt, tám tay mềm uốn cong, không thấy vỏ.', 'An octopus: a big head with two eyes, eight soft curling arms, no shell in sight.') },
              prompt: q('Bạch tuộc không có xương sống. Con nhìn kĩ thân và các tay của nó. Nó thuộc nhóm nào?', 'An octopus has no backbone. Look closely at its body and arms. Which group is it in?'),
              options: [
                { text: q('Thân mềm', 'Molluscs'), correct: true, feedback: q('Đúng rồi. Không có vỏ vẫn không làm con nhầm.', 'Right. The missing shell did not fool you.') },
                { text: q('Chân khớp', 'Arthropods'), feedback: q('Tay của nó uốn cong mềm mại hay gập ở từng đốt?', 'Do its arms curl smoothly or bend at joints?') },
                { text: q('Giun đốt', 'Annelids'), feedback: q('Con tìm các vòng đốt trên thân nó xem.', 'Look for rings along its body.') }
              ],
              explain: q('Bạch tuộc là họ hàng của ốc và mực. Phần lớn nhóm này có vỏ, riêng nó thì không.', 'The octopus is a relative of snails and squid. Most of that group have a shell, but it does not.')
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Thịt lợn gạo nấu chưa chín có thể làm con nhiễm sán. Tay, rau và nước bẩn có thể mang trứng giun, sán. Thuốc tẩy giun do người lớn và nhân viên y tế quyết định.',
              'Undercooked infected pork can give you tapeworms. Dirty hands, vegetables and water can carry worm eggs. Grown-ups and health workers decide on worm medicine.')
          },
          {
            type: 'chain',
            title: q('Động vật giúp ích và gây hại', 'Animals that help and harm'),
            items: [
              { svg: picBee(), alt: q('Con ong bay cạnh bông hoa; mũi tên chỉ sang một quả cam.', 'A bee beside a flower; an arrow leads to an orange.'),
                text: q('Ong đi hút mật và thụ phấn cho hoa, nhờ đó cây kết quả.', 'Bees visit flowers for nectar and pollinate them, so plants can bear fruit.') },
              { svg: picWorm(), alt: q('Giun đất trong đất có nhiều đường hang, bên trên là cây lúa.', 'An earthworm in soil with many tunnels, rice plants above.'),
                text: q('Giun đất đào hang làm cho đất tơi xốp.', 'Earthworms dig tunnels that keep the soil loose.') },
              { svg: picEaten(), alt: q('Mũi tên đi từ cây lúa tới châu chấu, rồi tới con ếch.', 'Arrows from a rice plant to a grasshopper to a frog.'),
                text: q('Loài này là thức ăn của loài kia: châu chấu ăn lúa, ếch ăn châu chấu.', 'One kind is food for another: grasshoppers eat rice, and frogs eat grasshoppers.') },
              { svg: picUse(), alt: q('Ba quả trứng, một cốc sữa và một cuộn len.', 'Three eggs, a glass of milk and a ball of wool.'),
                text: q('Con người nuôi nhiều con vật để lấy thịt, trứng, sữa và len.', 'People keep many animals for meat, eggs, milk and wool.') },
              { svg: picPest(), alt: q('Ốc bươu vàng trong ruộng nước, cạnh những thân lúa cụt; trên cọc có ổ trứng màu hồng.', 'A golden apple snail in a rice field beside cut stems; a cluster of pink eggs on a post.'),
                text: q('Một số loài phá hại mùa màng, như ốc bươu vàng ăn lúa non.', 'Some kinds damage crops, like the golden apple snail that eats young rice.') },
              { svg: picMalaria(), alt: q('Mũi tên đi từ người bệnh tới con muỗi, rồi tới người khoẻ.', 'Arrows from a sick person to a mosquito to a healthy person.'),
                text: q('Muỗi Anophen mang mầm bệnh sốt rét từ người này sang người khác.', 'Anopheles mosquitoes carry the malaria parasite from one person to another.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6an-w2',
              type: 'mcq',
              kind: 'predict',
              figure: { svg: picDrought(), alt: q('Trời nắng, đáy ao nứt nẻ, một con ếch ngồi trên đất khô.', 'Hot sun, a cracked pond bed, a frog sitting on the dry ground.') },
              prompt: q('Ếch thở bằng phổi và cả qua lớp da ẩm. Giả sử trời hạn, ao cạn, ếch không tìm được chỗ ẩm nào. Điều gì dễ xảy ra?', 'A frog breathes with its lungs and also through its moist skin. Suppose a drought dries the pond and the frog finds no damp place. What is likely?'),
              options: [
                { text: q('Da khô đi, ếch khó thở hơn', 'Its skin dries and breathing gets harder'), correct: true, feedback: q('Đúng rồi. Con đã nghĩ tới cả hai cách thở.', 'Right. You thought of both ways of breathing.') },
                { text: q('Ếch mọc lại mang để thở', 'It grows gills again to breathe'), feedback: q('Mang chỉ dùng được ở đâu? Ở đó có nước không?', 'Where do gills work? Is there water here?') },
                { text: q('Ếch thở như thường nhờ phổi', 'It breathes as usual with its lungs'), feedback: q('Con đọc lại xem ếch thở bằng mấy cách.', 'Read again: how many ways does it breathe?') }
              ],
              explain: q('Vì thế ếch hay ở chỗ ẩm và ra ngoài vào ban đêm hay sau mưa.', 'That is why frogs stay in damp places and come out at night or after rain.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Hai nhóm lớn: không xương sống có sứa, giun đất, ốc sên, cua, nhện; có xương sống có cá, ếch, thằn lằn, chim, thỏ.', 'Two big groups: no backbone with jellyfish, earthworm, snail, crab, spider; backbone with fish, frog, lizard, bird, rabbit.') },
        keyPoints: [
          { svg: picGrid(), alt: q('95 ô cam và 5 ô xanh.', '95 orange squares and 5 blue ones.'), text: q('Xếp nhóm theo đặc điểm cơ thể, trước hết là xương sống.', 'Sort by body features, first of all the backbone.') },
          { svg: picFive(), alt: q('Năm nhóm có xương sống.', 'The five vertebrate groups.'), text: q('Cá, lưỡng cư, bò sát, chim, thú khác nhau ở lớp da.', 'Fish, amphibians, reptiles, birds and mammals differ in their covering.') },
          { svg: picBee(), alt: q('Ong thụ phấn cho hoa.', 'A bee pollinating a flower.'), text: q('Nhiều loài có ích; một số phá mùa màng hoặc truyền bệnh.', 'Many kinds help; some damage crops or spread disease.') }
        ],
        links: [
          { lesson: 'b6-classification', note: q('Dùng khoá lưỡng phân để tách các nhóm động vật ở bài này.', 'Use a dichotomous key to separate the animal groups of this lesson.') },
          { lesson: 'b6-organisms', note: q('Xem lại vì sao động vật là cơ thể gồm nhiều tế bào.', 'Look again at why animals are made of many cells.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6an-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picTrays(), alt: q('Khay 1: sứa, giun đất, rắn. Khay 2: cua, nhện, ếch. Khay 3: ốc sên, tôm, giun đất. Khay 4: châu chấu, bạch tuộc, cá.', 'Tray 1: jellyfish, earthworm, snake. Tray 2: crab, spider, frog. Tray 3: snail, shrimp, earthworm. Tray 4: grasshopper, octopus, fish.') },
            prompt: q('Lớp con xếp mô hình con vật vào bốn khay. Khay nào chỉ có động vật không xương sống?', 'Your class puts model animals into four trays. Which tray holds only invertebrates?'),
            options: [
              { text: q('Khay 3', 'Tray 3'), correct: true, feedback: q('Đúng rồi. Con đã xét đủ ba con trong khay.', 'Right. You checked all three animals in the tray.') },
              { text: q('Khay 1', 'Tray 1'), feedback: q('Rắn không có chân, nhưng bên trong thân nó có gì?', 'A snake has no legs, but what is inside its body?') },
              { text: q('Khay 2', 'Tray 2'), feedback: q('Con xem lại con vật ngồi bên phải.', 'Check the animal sitting on the right.') },
              { text: q('Khay 4', 'Tray 4'), feedback: q('Khi ăn cá, con phải gỡ thứ gì ra?', 'What do you have to take out when you eat fish?') }
            ],
            explain: q('Rắn, ếch và cá đều có xương sống nên ba khay kia không đạt.', 'Snakes, frogs and fish all have a backbone, so the other three trays fail.')
          },
          {
            id: 'b6an-p2',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picCoral(), alt: q('Cành san hô đỏ có nhiều chấm nhỏ; phóng to một chấm thấy thân rỗng, miệng ở giữa và các tua xung quanh.', 'A red coral branch with many small dots; one dot enlarged shows a hollow body, a mouth in the middle and tentacles around it.') },
            prompt: q('Rạn san hô trông như một vườn cây dưới biển. Con xem hình phóng to một chấm nhỏ trên cành. San hô thuộc nhóm nào?', 'A coral reef looks like a garden under the sea. Look at one small dot on the branch, enlarged. Which group are corals in?'),
            options: [
              { text: q('Ruột khoang', 'Cnidarians'), correct: true, feedback: q('Đúng rồi. Con đã nhận ra nét giống con sứa.', 'Right. You spotted the likeness to a jellyfish.') },
              { text: q('Thân mềm', 'Molluscs'), feedback: q('Con so hình phóng to với ốc sên rồi với sứa xem.', 'Compare the enlarged picture with a snail, then with a jellyfish.') },
              { text: q('Thực vật có hoa', 'Flowering plants'), feedback: q('Những “cánh hoa” ấy vây quanh thứ gì ở giữa?', 'What do those “petals” surround in the middle?') },
              { text: q('Thực vật không hoa', 'Plants without flowers'), feedback: q('Cây có miệng để bắt mồi không?', 'Does a plant have a mouth to catch food?') }
            ],
            explain: q('Mỗi chấm nhỏ là một con vật có tua bắt mồi. Nhiều con sống cạnh nhau tạo thành cành.', 'Each dot is an animal that catches food with its tentacles. Many of them living together form the branch.')
          },
          {
            id: 'b6an-p3',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picLegs(), alt: q('Nhện, tôm nhìn từ trên xuống và giun đất, thấy rõ từng chiếc chân.', 'A spider, a shrimp seen from above and an earthworm, with every leg visible.') },
            prompt: q('Nam nói: “Ba con này đều nhỏ nên là côn trùng.” Côn trùng có 6 chân. Con đếm chân trong hình rồi sửa cho Nam.', 'Nam says: “These three are all small, so they are insects.” Insects have 6 legs. Count the legs in the picture and correct Nam.'),
            options: [
              { text: q('Không con nào là côn trùng', 'None of the three is an insect'), correct: true, feedback: q('Đúng rồi. Con đếm chân, không nhìn kích thước.', 'Right. You counted legs and ignored size.') },
              { text: q('Chỉ nhện là côn trùng', 'Only the spider is an insect'), feedback: q('Con đếm lại số chân ở cả hai bên thân nhện.', 'Count the spider’s legs again, on both sides.') },
              { text: q('Chỉ tôm là côn trùng', 'Only the shrimp is an insect'), feedback: q('Con đếm một bên thân tôm rồi nhân đôi.', 'Count one side of the shrimp, then double it.') },
              { text: q('Nhện và tôm là côn trùng', 'The spider and the shrimp are insects'), feedback: q('Hai con này có số chân bằng nhau không?', 'Do these two have the same number of legs?') }
            ],
            explain: q('Nhện có 8 chân, tôm có 10 chân để bò, giun đất không có chân.', 'A spider has 8 legs, a shrimp has 10 walking legs, and an earthworm has none.')
          },
          {
            id: 'b6an-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picChain(), alt: q('Mũi tên đi từ rau tới chuột, tới rắn, rồi tới diều hâu.', 'Arrows from greens to a mouse to a snake to a hawk.') },
            prompt: q('Hình vẽ con nào làm thức ăn cho con nào ở một cánh đồng. Nếu rắn bị bắt gần hết, điều gì có thể xảy ra trước tiên?', 'The picture shows what is eaten by what in a field. If nearly all the snakes are caught, what may happen first?'),
            options: [
              { text: q('Chuột có thể nhiều lên', 'There may be more mice'), correct: true, feedback: q('Đúng rồi. Con đã xem rắn ăn con gì.', 'Right. You checked what snakes eat.') },
              { text: q('Chuột có thể ít đi', 'There may be fewer mice'), feedback: q('Chuột bớt đi một kẻ săn mồi hay thêm một kẻ?', 'Do the mice lose a hunter or gain one?') },
              { text: q('Rau có thể nhiều lên', 'There may be more greens'), feedback: q('Con nào ăn rau? Số con đó thay đổi ra sao?', 'Which animal eats greens? How does its number change?') },
              { text: q('Mọi thứ vẫn như cũ', 'Everything stays the same'), feedback: q('Con che con rắn trong hình lại. Mũi tên nào bị đứt?', 'Cover the snake in the picture. Which arrows are broken?') }
            ],
            explain: q('Sau đó rau có thể bị phá nhiều hơn, còn diều hâu bớt đi một loại thức ăn.', 'After that the greens may suffer more, and hawks lose one kind of food.')
          },
          {
            id: 'b6an-p5',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picTwins(), alt: q('Hai con vật bốn chân có đuôi. Con A có vảy khô và móng vuốt; con B da trơn, đầu ngón tròn.', 'Two four-legged animals with tails. A has dry scales and claws; B has smooth skin and round toes.') },
            prompt: q('Hai con vật này đều có xương sống, dáng gần giống nhau. Con nhìn kĩ lớp da và bàn chân. Con A thuộc nhóm nào?', 'Both animals have a backbone and look much alike. Study their skin and feet. Which group is A in?'),
            options: [
              { text: q('Bò sát', 'Reptiles'), correct: true, feedback: q('Đúng rồi. Con xét lớp da, không xét dáng.', 'Right. You judged by the skin, not the shape.') },
              { text: q('Lưỡng cư', 'Amphibians'), feedback: q('Con so da của con A với da của con B xem.', 'Compare the skin of A with the skin of B.') },
              { text: q('Thú', 'Mammals'), feedback: q('Con có thấy lông mao trên thân nó không?', 'Can you see any fur on its body?') },
              { text: q('Cá', 'Fish'), feedback: q('Nó di chuyển bằng vây hay bằng chân?', 'Does it move with fins or with legs?') }
            ],
            explain: q('Con A là thằn lằn. Con B là lưỡng cư, da trơn và luôn cần ẩm.', 'A is a lizard. B is an amphibian, with smooth skin that must stay moist.')
          },
          {
            id: 'b6an-p6',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picField(), alt: q('Ruộng nước: nhiều cây mạ bị cắt cụt dưới mặt nước, lá nổi lềnh bềnh; trên cọc có một ổ trứng hồng.', 'A flooded field: many seedlings cut off below the water, leaves floating; a pink egg cluster on a post.') },
            prompt: q('Sáng ra, bác nông dân thấy nhiều cây mạ bị cắn cụt như hình. Con đoán con vật nào đã làm việc này?', 'In the morning a farmer finds many rice seedlings bitten off as shown. Which animal do you think did it?'),
            options: [
              { text: q('Ốc bươu vàng', 'Apple snail'), correct: true, feedback: q('Đúng rồi. Con đã tìm được dấu vết trên cọc.', 'Right. You found the trace on the post.') },
              { text: q('Châu chấu', 'Grasshopper'), feedback: q('Châu chấu có cắn được thân cây ở dưới nước không?', 'Can a grasshopper bite a stem under water?') },
              { text: q('Giun đất', 'Earthworm'), feedback: q('Giun đất sống ở đâu, và làm gì cho đất?', 'Where do earthworms live, and what do they do there?') },
              { text: q('Con ếch', 'Frog'), feedback: q('Thức ăn của ếch là cây hay là con vật?', 'Do frogs eat plants or animals?') }
            ],
            explain: q('Ổ trứng hồng trên mặt nước là dấu hiệu dễ nhận ra. Người ta bắt ốc và gom trứng để bớt phải phun thuốc.', 'Pink eggs above the water are an easy sign. People pick off snails and eggs so they need less spraying.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng điều đã học để giữ sức khoẻ và hiểu việc đồng ruộng.', 'Use what you have learned to stay healthy and to understand farm work.'),
        mission: q('Cùng người lớn, con tìm quanh nhà những chỗ nước đọng mà muỗi có thể đẻ trứng, rồi nhờ người lớn đổ đi hoặc đậy kín.',
          'With a grown-up, look around your home for standing water where mosquitoes could lay eggs, and ask them to empty or cover it.'),
        questions: [
          {
            id: 'b6an-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picPath(), alt: q('Mũi tên: trứng sán trong đất bẩn, bám vào tay, vào miệng, rồi thành ấu trùng trong cơ thể.', 'Arrows: tapeworm eggs in dirty soil, onto a hand, into a mouth, then larvae in the body.') },
            prompt: q('Hình vẽ một đường đi của trứng sán dây lợn vào cơ thể. Việc nào chặn được đường này?', 'The picture shows one way pork tapeworm eggs get into the body. Which action blocks this path?'),
            options: [
              { text: q('Rửa tay với xà phòng trước khi ăn', 'Washing hands with soap before eating'), correct: true, feedback: q('Đúng rồi. Con đã cắt đường đi ở bàn tay.', 'Right. You cut the path at the hands.') },
              { text: q('Uống thuốc tẩy giun thay cho rửa tay', 'Taking worm pills instead of washing hands'), feedback: q('Thuốc có ngăn trứng bám vào tay và vào miệng không?', 'Do pills stop eggs from getting onto hands and into the mouth?') },
              { text: q('Chỉ ăn thịt lợn đã nấu chín kĩ', 'Eating only well-cooked pork'), feedback: q('Việc này nên làm. Nhưng trong hình có miếng thịt nào không?', 'A good habit. But is there any meat in the picture?') },
              { text: q('Không chơi với bạn bị nhiễm sán', 'Not playing with a friend who has worms'), feedback: q('Con dò theo mũi tên: trứng đi qua chỗ nào trước miệng?', 'Follow the arrows: where are the eggs just before the mouth?') }
            ],
            explain: q('Con cũng cần rửa sạch rau, uống nước đun sôi. Nấu thịt chín kĩ thì chặn một đường khác: sán trong thịt lợn gạo.', 'Also wash vegetables and drink boiled water. Cooking meat well blocks another path: tapeworms in infected pork.')
          },
          {
            id: 'b6an-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picWasp(), alt: q('Lúc thả ong: ong nhỏ đậu trên các trứng sâu màu vàng nhạt. Ít lâu sau: trứng sẫm màu, có lỗ, nhiều ong nhỏ bay quanh, không có sâu.', 'Wasps set free: a tiny wasp on pale pest eggs. Later on: the eggs are dark with holes, small wasps around them, no caterpillars.') },
            prompt: q('Người ta thả ong mắt đỏ, một loài ong nhỏ xíu, vào ruộng ngô để trừ sâu. Con so hai hình. Vì sao sâu ít đi?', 'Farmers release tiny Trichogramma wasps in a maize field to control caterpillars. Compare the pictures. Why are there fewer caterpillars?'),
            options: [
              { text: q('Ong đẻ trứng vào trong trứng sâu', 'The wasps lay eggs inside the pest eggs'), correct: true, feedback: q('Đúng rồi. Con đã nhìn xem con gì chui ra.', 'Right. You looked at what came out.') },
              { text: q('Ong đốt chết những con sâu lớn', 'The wasps sting big caterpillars to death'), feedback: q('Trong hình có con sâu lớn nào không?', 'Is there a big caterpillar in the pictures?') },
              { text: q('Ong ăn hết lá nên sâu bị đói', 'The wasps eat the leaves so caterpillars starve'), feedback: q('Chiếc lá ở hai hình có khác nhau không?', 'Is the leaf different in the two pictures?') },
              { text: q('Ong thụ phấn nên cây chống được sâu', 'The wasps pollinate, so plants resist pests'), feedback: q('Con xem ong đậu ở đâu: trên hoa hay chỗ khác?', 'Where does the wasp sit: on a flower or somewhere else?') }
            ],
            explain: q('Ong non lớn lên bên trong nên trứng không nở ra sâu. Cách này giúp bớt phun thuốc.', 'Young wasps grow inside, so no caterpillar hatches. This way farmers spray less.')
          },
          {
            id: 'b6an-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Một em nhỏ nói: “Con vật nào cũng gây hại, diệt hết đi!” Con kể một con có ích, một con gây hại, và một cách phòng tránh an toàn để trả lời em.',
              'A little child says: “All these animals are bad, get rid of them!” Name one helpful animal, one harmful one and one safe way to protect ourselves in your answer.'),
            points: [
              q('Một con vật có ích và việc nó làm', 'One helpful animal and what it does'),
              q('Một con vật gây hại và tác hại của nó', 'One harmful animal and the harm it does'),
              q('Một cách phòng tránh an toàn, con làm được hoặc nhờ người lớn', 'One safe way to protect ourselves, by yourself or with a grown-up')
            ],
            model: q('Không phải con nào cũng hại đâu em. Ong thụ phấn cho hoa nên mình mới có quả ăn. Muỗi thì có thể truyền bệnh, nên nhà mình ngủ màn và đổ hết nước đọng để muỗi không có chỗ đẻ.',
              'Not all of them are harmful. Bees pollinate flowers, and that gives us fruit to eat. Mosquitoes can spread disease, so we sleep under nets and empty standing water so they have nowhere to lay eggs.'),
            explain: q('Bài làm tốt nói rõ lợi ích, tác hại cụ thể, và không khuyên diệt sạch mọi loài.', 'A good answer is clear about the help and the harm, and does not advise killing everything.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-an-inv', front: q('Kể bốn nhóm động vật không xương sống, mỗi nhóm một con.', 'Name four groups of invertebrates with one animal each.'), back: q('Ruột khoang: sứa. Giun đốt: giun đất. Thân mềm: ốc sên. Chân khớp: cua.', 'Cnidarians: jellyfish. Annelids: earthworm. Molluscs: snail. Arthropods: crab.'), figure: { svg: picMap(), alt: q('Động vật không xương sống và có xương sống.', 'Animals without and with a backbone.') } },
          { id: 'r-an-ver', front: q('Lớp da của năm nhóm có xương sống khác nhau thế nào?', 'How do the coverings of the five vertebrate groups differ?'), back: q('Cá: phần lớn có vảy. Lưỡng cư: da ẩm. Bò sát: vảy khô. Chim: lông vũ. Thú: lông mao.', 'Fish: mostly scales. Amphibians: moist skin. Reptiles: dry scales. Birds: feathers. Mammals: fur.'), figure: { svg: picFive(), alt: q('Năm nhóm có xương sống.', 'The five vertebrate groups.') } },
          { id: 'r-an-mam', front: q('Vì sao cá voi và con dơi đều là thú?', 'Why are whales and bats both mammals?'), back: q('Cả hai thở bằng phổi và nuôi con bằng sữa.', 'Both breathe with lungs and feed their young with milk.'), figure: { svg: picHook(), alt: q('Cá voi và con dơi.', 'A whale and a bat.') } },
          { id: 'r-an-cor', front: q('San hô là cây hay con vật?', 'Is coral a plant or an animal?'), back: q('San hô là động vật ruột khoang, cùng nhóm với sứa, bắt mồi bằng tua.', 'Corals are cnidarians, like jellyfish, and catch food with tentacles.'), figure: { svg: picCoral(), alt: q('Cành san hô và hình phóng to.', 'A coral branch and an enlarged view.') } },
          { id: 'r-an-hyg', front: q('Con phòng giun, sán bằng những việc nào?', 'How do you protect yourself from worms?'), back: q('Rửa tay với xà phòng, rửa sạch rau, uống nước đun sôi, ăn thịt nấu chín kĩ.', 'Wash hands with soap, wash vegetables, drink boiled water, eat well-cooked meat.'), figure: { svg: picPath(), alt: q('Đường đi của trứng sán.', 'The path of tapeworm eggs.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
