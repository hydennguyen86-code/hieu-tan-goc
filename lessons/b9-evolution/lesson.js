/* Lesson: b9-evolution: Tiến hoá, phát sinh và phát triển sự sống (KHTN 9, Chương trình GDPT 2018). */
/* v2. Sources read 2026-12-25:
 * - Smithsonian National Museum of Natural History, Human Origins: https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens
 *   (about 300 000 years ago to present, Africa), .../homo-erectus (1.89 million to 110 000), .../homo-habilis (2.4 to 1.4 million),
 *   .../homo-neanderthalensis (400 000 to 40 000), .../australopithecus-sediba (about 1.98 million, one of the latest of its genus);
 *   https://humanorigins.si.edu/education/frequently-asked-questions (common ancestor with chimpanzees 8 to 6 million years ago).
 * - Australian Museum, Australopithecus anamensis (4.2 to 3.8 million, the earliest): https://australian.museum/learn/science/human-evolution/australopithecus-anamensis/
 * - Oldest multicellular eukaryote fossils, about 1.63 billion years: Miao et al., Science Advances 2024, doi 10.1126/sciadv.adk3208,
 *   news page of the Nanjing Institute of Geology and Palaeontology: https://english.nigpas.cas.cn/new/hs/rp/202401/t20240124_656672.html
 * - Cells that stay together after dividing as the usual road to many-celled plants and animals: eLife 2014, https://elifesciences.org/articles/01893
 * - Peppered moth: birds take the moth that stands out, Cook et al., Biology Letters 2012, doi 10.1098/rsbl.2011.1136 (bats took both forms alike);
 *   the dark form comes from one mutation dated to about 1819, van't Hof et al., Nature 2016, https://www.nature.com/articles/nature17951
 * - Grove snails, light banded shells in grassland, dark plain ones in woodland: https://www.mun.ca/biology/scarr/Cepaea_nemoralis_variation.html
 * - Broilers of 1957, 1978, 2005 raised alike to 56 days (905 g, 1 808 g, 4 202 g): Zuidhof et al., Poultry Science 2014, https://pmc.ncbi.nlm.nih.gov/articles/PMC4988556
 * - Maize from teosinte: https://learn.genetics.utah.edu/content/evolution/corn/
 * - Potato clones and disease: https://evolution.berkeley.edu/the-relevance-of-evolution/agriculture/monoculture-and-the-irish-potato-famine-cases-of-missing-genetic-variation/
 * - Mitochondria have their own, bacteria-like DNA: https://undsci.berkeley.edu/article/0_0_0/endosymbiosis_07
 * - Antibiotics do not treat viruses; use only as prescribed, no leftovers: CDC, https://www.cdc.gov/antibiotic-use/about/index.html ; WHO fact sheet on
 *   antimicrobial resistance. "Stopping early causes resistance" is disputed (Llewelyn et al., BMJ 2017;358:j3418), so no question rests on it.
 * - Rotating insecticides with different modes of action, combined with other control: IRAC, https://irac-online.org/mode-of-action/classification-online/
 * Older school dates (Homo sapiens 100 000 to 150 000 years, Australopithecus 2 to 8 million, first many-celled life 1.8 billion) are only named in neutral notes. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function at(x, y, k, inner, cls) { return '<g' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + k + ')">' + inner + '</g>'; }
  function rect(x, y, w, h, fill, line, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2"' : '') + '/>'; }
  function dot(x, y, r, fill, line, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, line) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2"' : '') + '/>'; }
  function path(d, line, w, fill, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (line ? ' stroke="' + line + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (extra || '') + '/>'; }

  /* A grove snail: striped yellow shell or plain brown shell. Feet on y = 0. */
  function snail(x, y, k, brown) {
    return at(x, y, k, path('M-24,0 Q-20,-9 -6,-9 L14,-9 Q20,-22 27,-20 Q32,-16 27,-6 Q26,0 18,0 Z', '#57534e', 2, '#d6c7a8') + path('M24,-20 L22,-29 M28,-19 L31,-28', '#57534e', 2) +
      dot(-4, -20, 14, brown ? '#7c2d12' : '#fde047', '#451a03') + (brown ? path('M-4,-20 Q-8,-28 -13,-20 Q-13,-11 -3,-10', '#fed7aa', 2) : path('M-14,-26 Q-4,-34 6,-26 M-17,-19 Q-4,-28 9,-19', '#451a03', 2.5)), 'snail ' + (brown ? 'brown' : 'yellow'));
  }
  function thrush(x, y, k) {
    return at(x, y, k, path('M-44,-34 L-70,-26 L-42,-22 Z', '#44403c', 2, '#78716c') + path('M-48,-30 Q-30,-56 4,-50 Q14,-66 28,-60 Q38,-54 34,-42 Q24,-14 -8,-12 Q-34,-12 -48,-30 Z', '#44403c', 2, '#a8a29e') +
      path('M34,-54 L50,-48 L34,-45 Z', '#78350f', 2, '#f59e0b') + dot(25, -53, 3, '#0f172a') + dot(6, -26, 2.5, '#44403c') + dot(-6, -22, 2.5, '#44403c') + dot(14, -34, 2.5, '#44403c') + dot(-14, -30, 2.5, '#44403c') + path('M-10,-12 V0 M2,-13 V0', '#78350f', 3));
  }
  function grass(y, h) { var d = '', i; for (i = 0; i < 24; i++) d += 'M' + (12 + i * 16.4).toFixed(1) + ',' + (y + 6) + ' l-4,-16 M' + (12 + i * 16.4).toFixed(1) + ',' + (y + 6) + ' l5,-13 '; return rect(0, y, 400, h, '#bbf7d0') + path(d, '#4d7c0f', 2.5); }

  /* Hook: a child and a chimpanzee look at each other through the glass. */
  var picHook = card(rect(0, 150, 400, 60, '#d6d3d1') +
    path('M58,210 Q58,140 105,132 Q152,140 152,210 Z', '#292524', 2, '#44403c') + dot(62, 98, 16, '#d6a77a', '#292524') + dot(148, 98, 16, '#d6a77a', '#292524') + dot(105, 96, 42, '#44403c', '#292524') +
    path('M105,78 Q92,62 78,78 Q68,96 80,108 Q80,132 105,132 Q130,132 130,108 Q142,96 132,78 Q118,62 105,78 Z', null, 0, '#e7bd94') + dot(92, 90, 5, '#1c1917') + dot(118, 90, 5, '#1c1917') + path('M101,106 h2 M107,106 h2 M90,118 Q105,127 120,118', '#292524', 3) +
    rect(285, 128, 22, 26, '#fcd9b6') + path('M250,210 Q250,150 284,146 Q296,158 308,146 Q342,150 342,210 Z', '#1e3a8a', 2, '#60a5fa') + dot(296, 100, 38, '#fcd9b6', '#92400e') + path('M258,98 Q256,54 296,54 Q338,54 334,98 Q322,78 296,78 Q270,78 258,98 Z', '#1c1917', 2, '#1c1917') +
    dot(283, 100, 4.5, '#1c1917') + dot(309, 100, 4.5, '#1c1917') + path('M284,118 Q296,126 308,118', '#92400e', 3) + path('M200,14 V210', '#38bdf8', 6) + path('M186,40 l-14,22 M228,60 l-14,22', '#bae6fd', 4), 210);

  /* Chain 1 */
  var picVary = card(snail(110, 64, 1.5, false) + snail(290, 64, 1.5, true) + S.arrow(110, 80, 110, 116) + S.arrow(290, 80, 290, 116) +
    [50, 110, 170].map(function (x) { return snail(x, 160, 0.95, false); }).join('') + [230, 290, 350].map(function (x) { return snail(x, 160, 0.95, true); }).join(''), 178);
  var picSelect = card(rect(0, 0, 400, 118, '#e0f2fe') + grass(118, 82) + thrush(118, 176, 1.5) + snail(204, 128, 0.8, true) + snail(262, 186, 0.95, false) + snail(338, 158, 0.95, false) + snail(338, 194, 0.95, false) + snail(48, 192, 0.95, false), 200);
  function herd(y, brown) { var s = '', i; for (i = 0; i < 10; i++) s += snail(38 + 36 * i, y, 0.62, i < brown); return at(0, 0, 1, s, 'herd'); }
  var picRatio = card(lab(200, 28, 'Lúc đầu', 'At first') + herd(82, 6) + S.arrow(200, 94, 200, 118) + lab(200, 146, 'Nhiều đời sau', 'Many generations later') + herd(200, 2), 216);
  /* Artificial selection: a teosinte ear, an old maize ear, a modern one. */
  function ear(cx, h, w, cols, rows) {
    var s = path('M' + cx + ',' + (178 + 14) + ' V178', '#4d7c0f', 6), i, j, cw = w / cols, rh = h / rows;
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) s += '<rect class="grain" x="' + r1(cx - w / 2 + i * cw) + '" y="' + r1(178 - (j + 1) * rh) + '" width="' + r1(cw) + '" height="' + r1(rh) + '" rx="3" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>';
    return s;
  }
  var picMaize = card(ear(58, 60, 13, 1, 6) + S.arrow(88, 140, 128, 140) + ear(172, 96, 36, 4, 9) + S.arrow(216, 140, 256, 140) + ear(320, 156, 72, 8, 14), 204);
  /* Lamarck: one wading bird stretches its legs. Darwin: birds with different legs are there already. */
  function wader(x, water, leg, k) {
    var top = water + 14 - leg;
    return at(x, 0, 1, path('M-5,' + (water + 14) + ' V' + top + ' M6,' + (water + 14) + ' V' + top, '#c2410c', 3) + oval(0, top - 9, 22, 12, '#f8fafc', '#334155') + path('M15,' + (top - 15) + ' Q26,' + (top - 24) + ' 22,' + (top - 34), '#334155', 4) + dot(22, top - 36, 6, '#f8fafc', '#334155') + path('M28,' + (top - 36) + ' h13', '#c2410c', 3), 'wader');
  }
  function pond(y) { return rect(10, y, 380, 20, '#7dd3fc'); }
  var picTwo = card(lab(200, 28, 'Lamarck (1809)', 'Lamarck, 1809', BLUE) + pond(136) + wader(70, 136, 26) + S.arrow(116, 112, 146, 112) + wader(192, 136, 38) + S.arrow(238, 112, 268, 112) + wader(318, 136, 50) +
    path('M10,172 H390', '#94a3b8', 2) + lab(200, 200, 'Darwin (1859)', 'Darwin, 1859', GREEN) + pond(308) + wader(56, 308, 26) + wader(136, 308, 50) + wader(216, 308, 38) + wader(296, 308, 50) + path('M38,266 L78,302 M78,266 L38,302', RED, 5), 336);
  /* Five factors, one small picture each. */
  function tile(x, y, n, inner) { return rect(x, y, 116, 100, '#ffffff', '#94a3b8', 12) + inner + S.t(x + 18, y + 28, String(n), String(n), { size: 22, weight: 700, fill: BLUE }); }
  function helix(x, y) { return path('M' + x + ',' + y + ' q14,-14 28,0 q14,14 28,0 M' + x + ',' + (y + 12) + ' q14,14 28,0 q14,-14 28,0', '#1d4ed8', 4); }
  var picFive = card(
    tile(12, 12, 1, helix(42, 62) + path('M92,30 L84,46 H94 L86,60', '#dc2626', 4)) +
    tile(142, 12, 2, snail(168, 96, 0.6, false) + snail(230, 96, 0.6, true) + path('M160,68 Q196,34 232,62 M232,62 l-13,-2 M232,62 l0,-13', '#64748b', 3.5)) +
    tile(272, 12, 3, thrush(338, 96, 0.72) + snail(371, 103, 0.4, true)) +
    tile(77, 124, 4, path('M116,176 Q108,152 128,150 Q134,134 152,142 Q172,138 172,156 Q180,170 166,176 Z', '#475569', 2, '#cbd5e1') + path('M144,176 L136,192 H148 L140,210', '#ca8a04', 4)) +
    tile(207, 124, 5, snail(244, 214, 0.6, false) + snail(292, 214, 0.6, false) + path('M268,184 Q256,172 262,165 Q267,162 268,169 Q269,162 274,165 Q280,172 268,184 Z', '#b91c1c', 2, '#f87171')), 236);

  /* Chain 2 */
  var picEarly = card(rect(0, 0, 400, 130, '#fed7aa') + rect(0, 130, 400, 70, '#0e7490') + path('M250,130 L300,56 L326,56 L380,130 Z', '#44403c', 2, '#78716c') + path('M302,56 Q312,66 324,56 M310,60 L304,92 M318,60 L326,84', '#dc2626', 5) + dot(312, 36, 13, '#a8a29e') + dot(330, 24, 16, '#a8a29e') +
    path('M40,44 Q36,22 62,24 Q78,8 98,22 Q124,20 118,44 Z', '#475569', 2, '#94a3b8') + path('M82,46 L66,80 H86 L70,126', '#facc15', 6) +
    [[60, 158], [150, 172], [232, 156], [322, 174]].map(function (p) { return path('M' + p[0] + ',' + p[1] + ' l14,-8 l14,8 l14,-8', '#e2e8f0', 3) + dot(p[0], p[1], 5, '#1e293b', '#e2e8f0') + dot(p[0] + 14, p[1] - 8, 5, '#dc2626', '#e2e8f0') + dot(p[0] + 28, p[1], 5, '#60a5fa', '#e2e8f0') + dot(p[0] + 42, p[1] - 8, 5, '#f8fafc', '#e2e8f0'); }).join(''), 200);
  function lipids(cx, cy, r, n) {   // a double layer: heads outside and inside, tails between
    var s = '', i, a, c, z;
    for (i = 0; i < n; i++) { a = 2 * Math.PI * i / n; c = Math.cos(a); z = Math.sin(a);
      s += path('M' + r1(cx + r * c) + ',' + r1(cy + r * z) + ' L' + r1(cx + (r - 28) * c) + ',' + r1(cy + (r - 28) * z), '#fdba74', 3) + dot(cx + r * c, cy + r * z, 5, '#ea580c') + dot(cx + (r - 28) * c, cy + (r - 28) * z, 5, '#ea580c'); }
    return s;
  }
  var picProto = card(rect(0, 0, 400, 210, '#cffafe') + lipids(200, 105, 92, 40) + path('M160,92 q10,-18 20,0 q10,18 20,0 q10,-18 20,0 q10,18 20,0 M168,126 q9,-14 18,0 q9,14 18,0 q9,-14 18,0', '#7c3aed', 5), 210);
  function mito(x, y, k) { return at(x, y, k, oval(0, 0, 24, 13, '#fca5a5', '#b91c1c') + path('M-14,-4 q5,9 9,0 q5,-9 9,0 q5,9 9,0', '#b91c1c', 2.5)); }
  var picEndo = card(oval(76, 100, 46, 54, '#dbeafe', '#1d4ed8') + helix(48, 92) + mito(148, 100, 0.95) + S.arrow(182, 100, 212, 100) +
    oval(306, 100, 78, 76, '#dbeafe', '#1d4ed8') + dot(290, 86, 37, '#c7d2fe', '#4338ca') + helix(262, 80) + mito(350, 122, 0.8) + mito(306, 148, 0.8), 200);
  function cell(x, y, r, fill) { return dot(x, y, r, fill || '#bbf7d0', '#15803d', 3) + dot(x, y, r * 0.34, '#166534'); }
  var picMulti = card(cell(44, 100, 24) + S.arrow(78, 100, 104, 100) + cell(136, 80, 21) + cell(136, 120, 21) + S.arrow(168, 100, 194, 100) +
    [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return cell(298 + 62 * Math.cos(i * Math.PI / 4), 100 + 62 * Math.sin(i * Math.PI / 4), 23); }).join('') + cell(276, 100, 21, '#fde68a') + cell(320, 100, 21, '#fde68a'), 200);
  /* Time bars, 80 units for a million years; today is x = 380. */
  function bar(y, from, to, fill, vi, en) { return lab(20, y - 10, vi, en, INK, 'start') + '<rect class="span" x="' + r1(380 - 80 * from) + '" y="' + (y + 17) + '" width="' + r1(80 * (from - to)) + '" height="16" fill="' + fill + '" stroke="#0f172a" stroke-width="1.5"/>'; }
  var picHuman = card(bar(38, 4.2, 2, '#fb923c', 'Người vượn phương nam', 'Australopithecus') + bar(114, 2.4, 1.4, '#facc15', 'Homo habilis (khéo léo)', 'Homo habilis') +
    bar(190, 1.9, 0.11, '#4ade80', 'Homo erectus (đứng thẳng)', 'Homo erectus') + bar(266, 0.3, 0, '#60a5fa', 'Homo sapiens (tinh khôn)', 'Homo sapiens') +
    path('M20,316 H380 M60,310 V322 M140,310 V322 M220,310 V322 M300,310 V322 M380,310 V322', INK, 2.5) + [4, 3, 2, 1, 0].map(function (n, i) { return S.t(60 + 80 * i, 344, String(n), String(n), { size: 22, weight: 700, fill: INK }); }).join('') +
    lab(200, 374, 'triệu năm trước', 'million years ago'), 408);

  /* p1: a field of identical plants and a mixed one. p3: the island before and after the storm. p5: three chickens. */
  function plant(x, y, fill) { return path('M' + x + ',' + y + ' V' + (y - 34), '#166534', 4) + oval(x - 10, y - 24, 10, 6, fill, '#14532d') + oval(x + 10, y - 30, 10, 6, fill, '#14532d') + oval(x, y - 42, 7, 9, fill, '#14532d') + oval(x, y + 11, 10, 7, '#d6a77a', '#78350f'); }
  function field(x, fills) { return rect(x, 14, 180, 142, '#fef3c7', '#92400e', 10) + [0, 1, 2, 3, 4, 5].map(function (i) { return plant(x + 36 + 54 * (i % 3), i < 3 ? 66 : 132, fills[i % fills.length]); }).join(''); }
  var picField = card(field(12, ['#4ade80']) + field(208, ['#4ade80', '#fde047', '#c084fc', '#fb923c', '#38bdf8', '#f8fafc']) + lab(102, 184, 'Một giống', 'One clone') + lab(298, 184, 'Nhiều giống', 'Mixed plants'), 220);
  function lizard(x, y, brown) { return at(x, y, 0.8, path('M-10,-2 L-16,7 M-10,2 L-16,-7 M8,-2 L14,7 M8,2 L14,-7', brown ? '#78350f' : '#15803d', 3) + path('M-40,9 Q-26,-6 -10,-6 Q4,-8 13,-4 Q26,-8 28,0 Q26,8 13,4 Q4,8 -10,6 Q-24,3 -40,9 Z', '#1c1917', 1.5, brown ? '#b45309' : '#4ade80') + dot(21, -3, 1.6, '#0f172a') + (brown ? path('M-9,-5 V5 M-2,-6 V6 M5,-5 V5', '#451a03', 2) : ''), 'lizard ' + (brown ? 'brown' : 'green')); }
  var picIsland = card(oval(98, 92, 88, 74, '#fef08a', '#a16207') + [[60, 50, 1], [112, 42, 0], [44, 82, 0], [98, 74, 1], [150, 76, 0], [58, 114, 1], [112, 106, 0], [156, 108, 1], [82, 142, 0], [128, 138, 1]].map(function (p) { return lizard(p[0], p[1], p[2]); }).join('') + S.arrow(192, 92, 210, 92) +
    oval(302, 92, 88, 74, '#fef08a', '#a16207') + [[272, 60, 1], [330, 72, 1], [262, 104, 0], [318, 120, 1]].map(function (p) { return lizard(p[0], p[1], p[2]); }).join('') + lab(98, 196, 'Trước bão', 'Before the storm') + lab(302, 196, 'Sau bão', 'After it'), 230);
  function chicken(x, k) { return at(x, 130, r1(k * 100) / 100, path('M-8,-4 V12 M6,-4 V12', '#d97706', 4) + path('M-40,-44 Q-22,-26 -4,-36 Q10,-42 12,-60 Q22,-72 32,-60 Q34,-26 14,-8 Q-8,2 -26,-10 Q-42,-22 -40,-44 Z', '#78716c', 2, '#ffffff') + path('M32,-60 L42,-55 L32,-51 Z', '#b45309', 1.5, '#f59e0b') + path('M16,-68 Q18,-78 22,-70 Q27,-78 28,-67', '#b91c1c', 2, '#f87171') + dot(24, -58, 2.5, '#0f172a'), 'chicken'); }
  function size(g) { return Math.cbrt(g / 4200); }   // same shape, weight in proportion to the volume
  var picChicken = card([[66, '1957', '905 g', 905], [186, '1978', '1 808 g', 1808], [322, '2005', '4 200 g', 4200]].map(function (c) { return chicken(c[0], 1.35 * size(c[3])) + S.t(c[0], 172, c[1], c[1], { size: 22, weight: 700, fill: BLUE }) + S.t(c[0], 200, c[2], c[2], { size: 22, weight: 700, fill: INK }); }).join(''), 216);

  /* Summary: a tree of life with one root. */
  function leaf(y, vi, en, fill) { return dot(236, y, 9, fill, INK) + lab(256, y + 6, vi, en, INK, 'start'); }
  var picTree = card(path('M22,138 H70 M70,138 V32 H228 M70,138 V175 H112 M112,175 V88 H228 M112,175 V206 H152 M152,206 V144 H228 M152,206 V228 H190 M190,228 V200 H228 M190,228 V256 H228', '#475569', 4) + dot(22, 138, 10, '#facc15', INK) +
    leaf(32, 'Vi khuẩn', 'Bacteria', '#fdba74') + leaf(88, 'Cổ khuẩn', 'Archaea', '#fca5a5') + leaf(144, 'Thực vật', 'Plants', '#86efac') + leaf(200, 'Nấm', 'Fungi', '#d8b4fe') + leaf(256, 'Động vật', 'Animals', '#93c5fd'), 296);

  function opt(vi, en, fvi, fen, ok) { var o = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) o.correct = true; return o; }

  KL.registerLesson({
    id: 'b9-evolution',
    version: 2,
    minutes: 30,
    summary: q(
      'Vì sao trong rừng ám khói, bướm sẫm màu lại đông dần lên, và sự sống trên Trái Đất đã đi từ đâu tới con người?',
      'Why did dark moths become common in sooty woods, and how did life on Earth lead to so many species, us included?'
    ),
    terms: [
      q('Tiến hoá sinh học', 'Biological evolution'),
      q('Chọn lọc nhân tạo / Chọn lọc tự nhiên', 'Artificial / Natural selection'),
      q('Thuyết tiến hoá tổng hợp hiện đại', 'Modern synthetic theory of evolution'),
      q('Tiến hoá hoá học / Tiền sinh học / Sinh học', 'Chemical / Prebiotic / Biological evolution'),
      q('Homo sapiens (người tinh khôn)', 'Homo sapiens (modern humans)')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tiến hoá, các hình thức chọn lọc', en: 'Evolution and selection' }, url: 'https://www.youtube.com/watch?v=kdfPh8Du_L8' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cơ chế tiến hoá', en: 'Mechanisms of evolution' }, url: 'https://www.youtube.com/watch?v=PdR4ObSfl8I' },
      { kind: 'video', lang: 'vi', source: 'CÔ HIẾU (SINH HỌC - HÓA HỌC - KHOA HỌC TỰ NHIÊN)', verified: '2026-12-17', title: { vi: 'Phát sinh sự sống trên Trái Đất', en: 'Origin of life on Earth' }, url: 'https://www.youtube.com/watch?v=tH8ISVMBysM' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chọn lọc tự nhiên qua ví dụ bướm bạch dương', 'Peppered moth natural selection explained'),
        url: 'https://www.youtube.com/results?search_query=peppered+moth+natural+selection+biology'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Từ tế bào nhân sơ đến sinh vật đa bào và loài người', 'Origin of life and human evolution timeline'),
        url: 'https://www.youtube.com/results?search_query=origin+of+life+prokaryote+eukaryote+human+evolution'
      }
    ],
    steps: {
      hook: {
        scenario: q('Ở sở thú, em con nhìn chú tinh tinh sau tấm kính rồi hỏi: “Người từ tinh tinh mà ra, vậy sao con này mãi không thành người?”', 'At the zoo, your little brother looks at a chimpanzee behind the glass and asks: “If people came from chimps, why doesn’t this one ever turn into a person?”'),
        prompt: q('Con sẽ trả lời em thế nào?', 'What would you tell him?'),
        figure: { svg: picHook, alt: q('Tinh tinh và một bạn nhỏ nhìn nhau qua tấm kính', 'A chimpanzee and a child look at each other through a glass wall') },
        options: [
          { text: q('Người không sinh ra từ tinh tinh, hai loài chỉ có chung một tổ tiên xa', 'People do not come from chimps; the two only share a distant ancestor') },
          { text: q('Tinh tinh đang thành người đấy, nhưng chậm quá nên mình chưa thấy', 'Chimps are turning into people, only too slowly for us to see') },
          { text: q('Người và tinh tinh giống nhau tình cờ thôi, chẳng có họ hàng gì', 'People and chimps look alike by chance; they are not related at all') }
        ],
        answer: 0,
        reveal: q('Tinh tinh là họ hàng, không phải ông bà của ta. Khoảng 6 đến 8 triệu năm trước có một loài vượn cổ, nay không còn. Từ đó tách ra hai nhánh, một nhánh dẫn tới tinh tinh, một nhánh dẫn tới người. Tinh tinh ngày nay đi trên nhánh riêng của mình.', 'Chimps are our relatives, not our grandparents. About 6 to 8 million years ago there was an ancient ape, now gone. Two branches split from it: one led to chimps, one led to us. Today’s chimps are on a branch of their own.')
      },
      explore: {
        intro: q('Loài bướm này có con cánh sáng, có con cánh sẫm, do gene. Ở mỗi trò, con chọn một câu rồi đoán. Chỉ lần đoán đầu tiên của mỗi câu được tính.', 'This moth has a light form and a dark form, set by genes. In each game, pick a question and make a guess. Only your first guess of each question counts.'),
        widget: 'b9-evolution/moth-bark',
        tasks: [
          { id: 'b9ev-t1', auto: true, text: q('Mở **Đi săn**. Đoán đúng ngay lần đầu ở 3 câu.', 'Open **The hunt**. Get 3 questions right on the first guess.') },
          { id: 'b9ev-t2', auto: true, text: q('Mở **Cả đàn**. Đoán đúng ngay lần đầu ở 3 câu.', 'Open **The population**. Get 3 questions right on the first guess.') },
          { id: 'b9ev-t3', auto: true, text: q('Mở **Một con**. Đoán đúng ngay lần đầu ở 3 câu.', 'Open **One moth**. Get 3 questions right on the first guess.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('1. Quần thể đổi dần như thế nào?', '1. How does a population change?'),
            items: [
              { svg: picVary, alt: q('Ốc vỏ vàng sinh ốc con vỏ vàng, ốc vỏ nâu sinh ốc con vỏ nâu', 'A yellow snail has yellow young, a brown snail has brown young'),
                text: q('Ốc cùng loài mà vỏ khác màu. Khác nhau do gene thì truyền được cho con, gọi là **biến dị di truyền**.', 'Snails of one species differ in colour. Differences set by genes pass to the young: **heritable variation**.') },
              { svg: picSelect, alt: q('Chim bắt con ốc nâu trên cỏ, các con ốc vàng vẫn còn', 'On grass, a bird takes the brown snail; the yellow ones are left'),
                text: q('Trên cỏ, chim dễ thấy ốc nâu. Ốc vàng sống sót và đẻ nhiều hơn. Đó là **chọn lọc tự nhiên**.', 'On grass, birds spot brown snails easily. Yellow ones survive and breed more: **natural selection**.') },
              { svg: picRatio, alt: q('Lúc đầu 6 ốc nâu, 4 ốc vàng; nhiều đời sau còn 2 ốc nâu, 8 ốc vàng', 'At first 6 brown and 4 yellow snails; many generations later 2 brown and 8 yellow'),
                text: q('Không con ốc nào đổi màu. Tỉ lệ các allele trong **quần thể** đổi qua nhiều đời, đó là **tiến hoá**.', 'No snail changed colour. The share of each allele in the **population** changed over generations: **evolution**.') },
              { svg: picMaize, alt: q('Từ bông cỏ dại nhỏ vài hạt đến bắp ngô lớn nhiều hàng hạt', 'From a small wild grass ear with few grains to a big maize cob'),
                text: q('Ngô vốn là cỏ dại. Đời nào người trồng cũng giữ hạt của bắp to để gieo. Đó là **chọn lọc nhân tạo**.', 'Maize began as a wild grass. Farmers kept sowing seed from the best ears: **artificial selection**.') },
              { svg: picTwo, alt: q('Trên: một con chim vươn chân dài dần. Dưới: bốn con chim chân dài ngắn khác nhau, con chân ngắn bị gạch', 'Top: one bird stretches its legs longer. Bottom: four birds with different legs, the short-legged one crossed out'),
                text: q('Lamarck nghĩ: vươn mãi thì chân dài ra, rồi truyền cho con. Darwin: đàn có sẵn con chân dài, chúng sống sót nhiều hơn.', 'Lamarck: stretching makes legs longer, and the young inherit it. Darwin: long-legged birds were already there and survived more often.') },
              { svg: picFive, alt: q('Năm hình đánh số: đoạn DNA bị đổi, ốc sang đàn khác, chim bắt ốc, sét đánh, hai con ốc cùng màu ghép đôi', 'Five numbered pictures: changed DNA, a snail joining another group, a bird taking a snail, lightning, two snails of one colour pairing'),
                text: q('Năm nhân tố: đột biến, di – nhập gene, chọn lọc tự nhiên, yếu tố ngẫu nhiên, giao phối không ngẫu nhiên.', 'Five factors: mutation, gene flow, natural selection, chance events (genetic drift), non-random mating.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhiều người nghĩ tiến hoá là leo lên bậc cao hơn. Không có đích nào cả. Hợp với nơi đang sống thì để lại nhiều con, thế thôi.', 'Many think evolution climbs towards something higher. It has no goal. Those that suit their place right now leave more young, that is all.') },
          {
            type: 'check',
            question: {
              id: 'b9ev-c1', type: 'mcq', kind: 'explain',
              prompt: q('Bắp cải, su hào và súp lơ đều có gốc từ một loài cải dại. Vì sao một loài lại cho ra những loại rau khác hẳn nhau?', 'Cabbage, kohlrabi and cauliflower all come from one wild cabbage plant. How did one species give such different vegetables?'),
              options: [
                opt('Cây cải tự đổi dạng để được người trồng nhiều hơn', 'The plants changed shape so that people would grow more of them', 'Cây không có ý định. Con nghĩ xem ai quyết định cây nào được lấy hạt gieo tiếp.', 'Plants have no plans. Who decided which plants gave seed for the next sowing?'),
                opt('Mỗi nơi giữ giống theo một ý: cây lá to, thân to hay hoa to', 'Growers kept seed for different things: big leaves, stems or flowers', 'Đúng. Cùng một nguồn biến dị, chọn theo hướng khác nhau thì ra giống khác nhau.', 'Right. The same variation, selected in different directions, gives different varieties.', true),
                opt('Mỗi loại đất và phân bón làm gene của cây đổi theo một kiểu', 'Each soil and fertiliser changed the genes of the plants in its own way', 'Gieo hạt su hào ở vườn đất khác, cây mọc lên có thành bắp cải không?', 'Sow kohlrabi seed in another soil: does a cabbage come up?'),
                opt('Người ta ghép cành của nhiều loài cây khác nhau lại với nhau', 'People grafted branches from many different species together', 'Cây ghép không truyền dáng ghép qua hạt, mà ba loại rau này đều trồng được từ hạt.', 'A graft is not passed on through seed, yet all three vegetables grow from seed.')
              ],
              explain: q('Trong đám cải dại có sẵn cây lá to, cây thân to, cây cụm hoa to. Người mỗi vùng giữ hạt của kiểu mình thích, qua rất nhiều đời thì thành các giống khác nhau.', 'Among the wild plants, some already had bigger leaves, stems or flower heads. Each region kept seed from the kind it liked, and after many generations the varieties were far apart.')
            }
          },
          {
            type: 'chain',
            title: q('2. Sự sống đi từ đâu tới con người?', '2. How did life lead to us?'),
            items: [
              { svg: picEarly, alt: q('Trái Đất non trẻ có núi lửa, sét và biển; trong biển có các chuỗi phân tử nhỏ', 'The young Earth with a volcano, lightning and a sea holding small chains of molecules'),
                text: q('**Tiến hoá hoá học:** khi Trái Đất còn non trẻ, chất vô cơ phản ứng thành chất hữu cơ như amino acid.', '**Chemical evolution:** on the young Earth, inorganic substances reacted into organic ones such as amino acids.') },
              { svg: picProto, alt: q('Một giọt nhỏ có màng hai lớp, bên trong có sợi RNA', 'A tiny droplet with a two-layer membrane and RNA strands inside'),
                text: q('**Tiến hoá tiền sinh học:** màng kép bọc các phân tử, có cả RNA tự sao chép được, thành tế bào sơ khai.', '**Prebiotic evolution:** a double membrane enclosed molecules, among them RNA that could copy itself: a protocell.') },
              { svg: picEndo, alt: q('Một tế bào giữ vi khuẩn ở bên trong; về sau tế bào có nhân và ti thể', 'A cell keeps a bacterium inside; later the cell has a nucleus and mitochondria'),
                text: q('**Tiến hoá sinh học:** nhân sơ có trước. Vi khuẩn sống trong một tế bào trở thành **ti thể** của tế bào nhân thực.', '**Biological evolution:** prokaryotes came first. One cell kept a bacterium living inside; it became the **mitochondrion** of eukaryotic cells.') },
              { svg: picMulti, alt: q('Một tế bào chia đôi, các tế bào con dính nhau thành khối, tế bào giữa khác tế bào ngoài', 'One cell divides, the new cells stay together in a cluster; inner cells differ from outer ones'),
                text: q('Các tế bào phân chia mà không tách rời, rồi mỗi nhóm lo một việc. **Sinh vật đa bào** ra đời như thế.', 'Cells divided without separating, then groups took on different jobs. That is how **many-celled life** arose.') },
              { svg: picHuman, alt: q('Bốn thanh thời gian: người vượn phương nam 4,2 đến 2 triệu năm; Homo habilis 2,4 đến 1,4; Homo erectus 1,9 đến 0,1; Homo sapiens 0,3 đến nay', 'Four time bars: Australopithecus 4.2 to 2 million years; Homo habilis 2.4 to 1.4; Homo erectus 1.9 to 0.1; Homo sapiens 0.3 to today'),
                text: q('Nhánh người có nhiều loài. Homo sapiens, loài của chúng ta, có ở châu Phi từ khoảng 300 000 năm trước.', 'The human branch had many species. Homo sapiens, our own, has existed since about 300 000 years ago, first in Africa.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Sách học của con có thể ghi Homo sapiens 100 000–150 000 năm, người vượn 2–8 triệu năm. Hình trên theo tài liệu mới hơn.', 'Your school book may say 100 000–150 000 years for Homo sapiens and 2–8 million for Australopithecus. The picture uses newer sources.') },
          {
            type: 'check',
            question: {
              id: 'b9ev-c2', type: 'mcq', kind: 'explain',
              prompt: q('Tế bào sơ khai có lẽ dùng RNA mạch đơn để giữ thông tin di truyền. Về sau, DNA mạch kép làm việc này. Hai mạch có lợi gì hơn một mạch?', 'Protocells probably stored genetic information in single-stranded RNA. Later, double-stranded DNA took over. What is better about two strands?'),
              options: [
                opt('Hỏng một mạch thì mạch kia còn làm khuôn để sửa', 'If one strand is damaged, the other is a template for repair', 'Đúng. Hai mạch bổ sung nên biết mạch này là suy ra mạch kia.', 'Right. The strands are complementary, so one tells you the other.', true),
                opt('Có hai mạch thì DNA không bao giờ bị đột biến nữa', 'With two strands, DNA can never mutate again', 'Nếu thế thì sinh vật ngày nay đâu còn đột biến nào. Con nhớ lại bài đột biến gene.', 'Then living things today would have no mutations at all. Think back to gene mutation.'),
                opt('Mỗi mạch ghi một nửa số gene nên chứa được gấp đôi', 'Each strand holds half of the genes, so it stores twice as much', 'Con nhớ lại quy tắc A với T, G với C. Biết mạch này rồi, mạch kia có thêm thông tin gì mới không?', 'Recall A with T, G with C. Once you know one strand, does the other add anything new?'),
                opt('Hai mạch thì DNA không cần nucleotide như RNA nữa', 'With two strands, DNA no longer needs nucleotides as RNA does', 'Con xem lại DNA được ghép từ những đơn vị nào.', 'Check which units DNA is built from.')
              ],
              explain: q('Hai mạch bổ sung cho nhau, nên chỗ hỏng ở một mạch được sửa theo mạch còn lại. DNA cũng bền hơn RNA về mặt hoá học. Vì thế DNA giữ thông tin ổn định hơn, tuy vẫn có lúc sai.', 'The strands are complementary, so damage on one is repaired from the other. DNA is also chemically more stable than RNA. It keeps information more safely, though errors still happen.')
            }
          },
          { type: 'callout', kind: 'warning', text: q('Vi khuẩn cũng chịu chọn lọc tự nhiên. Kháng sinh là thuốc phải có đơn của bác sĩ, con đừng tự uống hay đưa ai uống.', 'Bacteria are under natural selection too. Antibiotics need a doctor’s prescription: never take them or give them to anyone on your own.') }
        ]
      },
      summary: {
        figure: { svg: picTree, alt: q('Cây sự sống có một gốc chung, chia nhánh thành vi khuẩn, cổ khuẩn, thực vật, nấm và động vật', 'A tree of life with one root, branching into bacteria, archaea, plants, fungi and animals') },
        keyPoints: [
          { svg: picRatio, alt: q('Tỉ lệ ốc nâu và ốc vàng đổi qua nhiều đời', 'The shares of brown and yellow snails change over generations'), text: q('Tiến hoá: đặc tính di truyền của quần thể đổi qua các thế hệ.', 'Evolution: heritable traits of a population change over generations.') },
          { svg: picSelect, alt: q('Chim bắt ốc nâu trên cỏ', 'A bird takes a brown snail on grass'), text: q('Chọn lọc tự nhiên: dạng hợp môi trường để lại nhiều con hơn.', 'Natural selection: forms that suit the environment leave more young.') },
          { svg: picMaize, alt: q('Từ cỏ dại thành ngô', 'From wild grass to maize'), text: q('Chọn lọc nhân tạo: con người chọn cá thể được sinh sản.', 'Artificial selection: people choose which individuals breed.') },
          { svg: picFive, alt: q('Năm nhân tố tiến hoá', 'The five factors of evolution'), text: q('Năm nhân tố làm đổi tần số allele hoặc tần số kiểu gene.', 'Five factors change allele frequencies or genotype frequencies.') },
          { svg: picEndo, alt: q('Tế bào nhân thực có ti thể', 'A eukaryotic cell gains mitochondria'), text: q('Sự sống: nhân sơ có trước, rồi nhân thực, rồi đa bào.', 'Life: prokaryotes first, then eukaryotes, then many-celled life.') },
          { svg: picHuman, alt: q('Bốn thanh thời gian của nhánh người', 'Four time bars of the human branch'), text: q('Homo sapiens có từ khoảng 300 000 năm trước, ở châu Phi.', 'Homo sapiens dates from about 300 000 years ago, in Africa.') }
        ],
        links: [
          { lesson: 'b9-genetics-intro', note: q('Biến dị di truyền con học ở phần di truyền chính là nguyên liệu của tiến hoá.', 'The heritable variation you met in genetics is the raw material of evolution.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b9ev-p1', type: 'mcq', kind: 'connect',
            figure: { svg: picField, alt: q('Ruộng trái có sáu cây khoai giống hệt nhau; ruộng phải có sáu cây khác nhau', 'The left field has six identical potato plants; the right field has six different ones') },
            prompt: q('Ruộng bên trái trồng khoai tây từ củ của một giống, cây nào cũng cùng kiểu gene. Một bệnh lạ lan tới. So với ruộng bên phải, ruộng này ra sao?', 'The left field grows potatoes from tubers of one plant, so all have the same genotype. A new disease arrives. How does this field compare with the right one?'),
            options: [
              opt('Dễ mất trắng hơn: một cây không chống được thì cả ruộng cũng vậy', 'More likely to lose everything: if one plant fails, they all fail', 'Đúng. Không có khác biệt thì chọn lọc chẳng có gì để giữ lại.', 'Right. With no differences, selection has nothing to keep.', true),
              opt('An toàn hơn: cây giống nhau thì cùng đổi gene để chống bệnh', 'Safer: identical plants change their genes together to fight it', 'Đột biến xảy ra ngẫu nhiên ở từng tế bào, không theo ý cây và không theo cả ruộng.', 'Mutations strike single cells at random, not on purpose and not a whole field at once.'),
              opt('An toàn hơn: cả ruộng đều là giống khoẻ thì bệnh nào cũng qua', 'Safer: when all plants are a strong variety, any disease passes', 'Một giống khoẻ với bệnh cũ có chắc khoẻ với bệnh chưa từng gặp không?', 'Does being strong against old diseases guarantee anything against one never met before?'),
              opt('Như nhau: bệnh lây sang cây nào là do may rủi, không do gene', 'The same: which plant falls ill is pure luck, genes do not matter', 'Có giống lúa kháng rầy, có giống không. Vậy gene có liên quan không?', 'Some rice varieties resist pests and others do not. So do genes matter?')
            ],
            explain: q('Ruộng nhiều kiểu gene có thể có sẵn vài cây chống được bệnh, chúng sống và sinh sản tiếp. Ruộng một kiểu gene thì không. Ở Ireland những năm 1840, khoai cùng một giống đã mất mùa hàng loạt vì bệnh.', 'A mixed field may already hold a few resistant plants, which live and breed. A single-genotype field does not. In 1840s Ireland, potatoes of one variety failed on a huge scale when a disease came.')
          },
          {
            id: 'b9ev-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Khoa viết: “Cá sống trong hang tối không dùng tới mắt nên mắt mỗi con teo dần, rồi chúng truyền đôi mắt teo ấy cho con.” Bạn sai ở đâu?', 'Khoa writes: “Fish in dark caves do not use their eyes, so each fish’s eyes shrink, and it passes those shrunken eyes to its young.” Where is the mistake?'),
            options: [
              opt('Mắt teo vì ít dùng trong đời một con thì không truyền cho con', 'Eyes that shrink from disuse in one lifetime are not inherited', 'Đúng. Chỉ thay đổi ở gene trong trứng hay tinh trùng mới sang được đời sau.', 'Right. Only changes in the genes of eggs or sperm reach the next generation.', true),
              opt('Cá trong hang vẫn cần mắt, vì hang nào cũng có chút ánh sáng', 'Cave fish still need eyes, because every cave has a little light', 'Hang sâu tối hẳn. Con xem lại đoạn bạn nói về chuyện truyền cho con.', 'Deep caves are fully dark. Look again at the part about passing it on.'),
              opt('Cá phải muốn bỏ đôi mắt thì mắt mới mất, chứ không tự teo được', 'The fish must want to lose their eyes; eyes do not shrink by themselves', 'Con cá có muốn thì gene của nó cũng không đổi theo.', 'Even if a fish could want that, its genes would not follow.'),
              opt('Cá con nhận mắt teo từ nước trong hang, không phải từ bố mẹ', 'The young get shrunken eyes from the cave water, not from their parents', 'Cá hang nuôi trong bể sáng, đẻ ra con vẫn mù. Vậy có phải do nước hang không?', 'Cave fish bred in a bright tank still have blind young. So is it the cave water?')
            ],
            explain: q('Khoa nghĩ giống Lamarck. Theo Darwin và di truyền học, trong đàn có sẵn con mang đột biến làm mắt nhỏ. Ở chỗ tối, mắt nhỏ không hại gì, có khi còn đỡ tốn năng lượng, nên allele ấy phổ biến dần.', 'Khoa thinks like Lamarck. In Darwin’s view, with genetics added, some fish already carried mutations for small eyes. In the dark, small eyes do no harm and may save energy, so those alleles became common.')
          },
          {
            id: 'b9ev-p3', type: 'mcq', kind: 'what-if',
            figure: { svg: picIsland, alt: q('Trước bão, đảo có 5 thằn lằn vằn nâu và 5 con xanh; sau bão còn 3 con nâu và 1 con xanh', 'Before the storm the island has 5 striped brown and 5 green lizards; after it, 3 brown and 1 green') },
            prompt: q('Bão cuốn thằn lằn trên đảo đi, trúng con nào mất con ấy, không kể màu. Nhiều đời sau, đảo hầu hết là con nâu. Kết luận nào đúng?', 'A storm sweeps lizards off an island, hitting any of them whatever their colour. Many generations later, nearly all are brown. Which conclusion is right?'),
            options: [
              opt('Quần thể đã tiến hoá do may rủi, màu nâu chưa chắc có lợi', 'The population evolved by chance; brown may give no advantage', 'Đúng. Con nâu còn lại nhiều hơn chỉ vì gặp may trong cơn bão.', 'Right. More brown ones were left only because they were lucky.', true),
              opt('Quần thể đã tiến hoá, chứng tỏ màu nâu giúp thằn lằn chịu bão', 'The population evolved, so brown must help lizards survive storms', 'Con đọc lại đề: màu có ảnh hưởng tới con nào bị cuốn đi không?', 'Read the question again: did colour affect which ones were swept away?'),
              opt('Quần thể không tiến hoá, vì chẳng có đột biến nào mới xuất hiện', 'The population did not evolve, since no new mutation appeared', 'Tiến hoá là đổi tần số allele. Đột biến có phải nhân tố duy nhất không?', 'Evolution is a change in allele frequencies. Is mutation the only factor?'),
              opt('Các con xanh đã đổi sang màu nâu để tránh những cơn bão sau', 'The green lizards turned brown to escape the storms to come', 'Màu da ở đây do gene. Một con có tự đổi gene của mình được không?', 'Colour here is set by genes. Can a lizard change its own genes?')
            ],
            explain: q('Bão không chọn theo màu, nên đây là yếu tố ngẫu nhiên, còn gọi là phiêu bạt di truyền. Quần thể càng nhỏ thì may rủi càng làm tần số allele đổi mạnh.', 'The storm did not select by colour, so this is a chance event: genetic drift. The smaller the population, the more chance shifts allele frequencies.')
          },
          {
            id: 'b9ev-p4', type: 'mcq', kind: 'explain',
            prompt: q('Các nhà khoa học cho rằng ti thể vốn là vi khuẩn sống trong một tế bào khác. Phát hiện nào ủng hộ ý này mạnh nhất?', 'Scientists think mitochondria were once bacteria living inside another cell. Which finding supports this most strongly?'),
            options: [
              opt('Ti thể có DNA riêng, dạng vòng, rất gần với DNA vi khuẩn', 'Mitochondria have their own ring-shaped DNA, close to bacterial DNA', 'Đúng. Một bộ phận do tế bào tự làm ra thì khó có DNA kiểu vi khuẩn.', 'Right. A part made by the cell itself would hardly have bacteria-like DNA.', true),
              opt('Ti thể nằm trong tế bào chất, ở bên ngoài nhân tế bào', 'Mitochondria lie in the cytoplasm, outside the nucleus of the cell', 'Nhiều bộ phận khác cũng nằm ở đó. Điều này có cho biết gốc gác của ti thể không?', 'Many other parts lie there too. Does that tell you where mitochondria came from?'),
              opt('Ti thể giúp tế bào lấy năng lượng từ chất hữu cơ khi hô hấp', 'Mitochondria help the cell get energy from food in respiration', 'Đây là việc ti thể làm. Biết việc làm thì đã biết nguồn gốc chưa?', 'That is what mitochondria do. Does the job tell you the origin?'),
              opt('Ti thể nhỏ đến mức phải dùng kính hiển vi mới quan sát được', 'Mitochondria are so small that you need a microscope to see them', 'Ribosome còn nhỏ hơn mà không phải vi khuẩn. Nhỏ thôi thì chưa đủ.', 'Ribosomes are smaller still and are not bacteria. Being small is not enough.')
            ],
            explain: q('Bằng chứng mạnh là thứ khó giải thích theo cách khác. DNA của ti thể giống DNA vi khuẩn hơn là giống DNA trong nhân. Ti thể còn tự phân đôi như vi khuẩn.', 'Strong evidence is hard to explain in any other way. Mitochondrial DNA is closer to bacterial DNA than to the DNA in the nucleus. Mitochondria also split in two as bacteria do.')
          },
          {
            id: 'b9ev-p5', type: 'mcq', kind: 'compute',
            figure: { svg: picChicken, alt: q('Ba con gà to dần: giống 1957 nặng 905 g, giống 1978 nặng 1 808 g, giống 2005 nặng 4 200 g', 'Three chickens of growing size: 1957 breed 905 g, 1978 breed 1 808 g, 2005 breed 4 200 g') },
            prompt: q('Ba giống gà thịt được nuôi như nhau, ăn cùng loại thức ăn tới 56 ngày tuổi. Khối lượng trung bình (làm tròn) ghi trong hình. Từ giống 1957 đến giống 2005, phần tăng do di truyền là bao nhiêu?', 'Three meat breeds were raised alike on the same feed to 56 days. The picture shows their mean mass, rounded. From the 1957 breed to the 2005 breed, how much of the gain is genetic?'),
            options: [
              opt('0 g, vì gà lớn nhanh là do thức ăn chứ không do giống', '0 g, because chickens grow by feed and not by breed', 'Thức ăn của ba nhóm giống hệt nhau. Vậy cái gì làm chúng khác nhau?', 'All three groups ate the same feed. So what makes them differ?'),
              opt('2 392 g, là phần chênh giữa hai giống mới nhất', '2 392 g, the difference between the two newest breeds', 'Con xem lại mốc bắt đầu mà đề hỏi.', 'Check which breed the question starts from.'),
              opt('3 295 g, là toàn bộ phần chênh giữa hai giống đó', '3 295 g, the whole difference between the two breeds', 'Đúng. Nuôi như nhau nên chỗ khác nhau là do gene.', 'Right. Raised alike, they differ because of their genes.', true),
              opt('5 105 g, là khối lượng của cả hai giống gộp lại', '5 105 g, the masses of the two breeds put together', 'Hỏi tăng bao nhiêu thì gộp hai khối lượng có ra không?', 'Does adding two masses tell you how much one grew?')
            ],
            explain: q('Điều kiện nuôi giống nhau nên phần chênh là do giống: 4 200 − 905 = 3 295 g. Chọn gà lớn nhanh để nhân giống qua nhiều đời đã tạo ra khác biệt ấy.', 'Conditions were the same, so the difference comes from the breed: 4 200 − 905 = 3 295 g. Breeding from fast-growing birds for many generations built it up.')
          },
          {
            id: 'b9ev-p6', type: 'mcq', kind: 'explain',
            prompt: q('Hoá thạch người Neanderthal có tuổi từ khoảng 400 000 đến 40 000 năm. Homo sapiens có từ khoảng 300 000 năm trước đến nay. Từ hai khoảng này, con suy ra được gì?', 'Neanderthal fossils date from about 400 000 to 40 000 years ago. Homo sapiens has lived from about 300 000 years ago until now. What follows from these dates?'),
            options: [
              opt('Hai loài người đã sống cùng thời trong một quãng rất dài', 'Two human species lived at the same time for a very long while', 'Đúng. Hai khoảng thời gian chồng lên nhau.', 'Right. The two time spans overlap.', true),
              opt('Người Neanderthal cuối cùng đã sinh ra Homo sapiens đầu tiên', 'The last Neanderthals gave birth to the first Homo sapiens', 'Con so hai mốc: Homo sapiens đầu tiên và người Neanderthal cuối cùng, ai có trước?', 'Compare the first Homo sapiens with the last Neanderthals: which came earlier?'),
              opt('Khoảng 40 000 năm trước mới có Homo sapiens thay chỗ', 'Homo sapiens only appeared about 40 000 years ago to take over', 'Con xem lại mốc bắt đầu của Homo sapiens trong đề.', 'Check when Homo sapiens starts in the question.'),
              opt('Homo sapiens có trước, người Neanderthal tách ra về sau', 'Homo sapiens came first, and Neanderthals split off later', 'Con so hai mốc sớm nhất, số năm nào lớn hơn?', 'Compare the two earliest dates: which number of years is larger?')
            ],
            explain: q('Hai loài cùng sống từ khoảng 300 000 đến 40 000 năm trước, có lúc còn có con chung. Nhánh người giống cây nhiều cành hơn là hàng dọc nối đuôi nhau. Sách học của con có thể ghi người Neanderthal có từ 600 000 năm trước.', 'Both lived from about 300 000 to 40 000 years ago, and at times had children together. The human branch is more like a bush than a queue. Your school book may say Neanderthals date from 600 000 years ago.')
          }
        ]
      },
      apply: {
        intro: q('Vi khuẩn và sâu hại sinh sản rất nhanh nên ta thấy chúng tiến hoá ngay trong đời mình. Con thử quyết định trong hai tình huống sau.', 'Bacteria and pests breed so fast that we can watch them evolve. Decide what to do in two real situations.'),
        questions: [
          {
            id: 'b9ev-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Bà bị cảm do virus. Nhà còn mấy viên kháng sinh từ đợt trước, bà định uống “cho chắc”. Con nên nói gì với bà?', 'Grandma has a cold caused by a virus. A few antibiotic pills are left from last time, and she wants to take them “to be safe”. What should you tell her?'),
            options: [
              opt('Bà uống được ạ, kháng sinh diệt cả vi khuẩn lẫn virus cảm', 'Go ahead, antibiotics kill both bacteria and cold viruses', 'Kháng sinh đánh vào bộ phận mà vi khuẩn có. Virus có cấu tạo tế bào không?', 'Antibiotics hit parts that bacteria have. Is a virus made of cells?'),
              opt('Bà đừng uống ạ, thuốc không trị cảm mà còn giữ lại vi khuẩn kháng thuốc', 'Please don’t: they won’t cure a cold, and they leave resistant bacteria behind', 'Đúng. Vi khuẩn thường chết bớt, vi khuẩn kháng thuốc có thêm chỗ để sinh sôi.', 'Right. Ordinary bacteria die off, and resistant ones get more room to multiply.', true),
              opt('Bà uống nửa viên thôi ạ, liều nhẹ thì vi khuẩn không kịp kháng thuốc', 'Take only half a pill, a light dose gives bacteria no time to resist', 'Liều nhẹ thì những vi khuẩn nào dễ sống sót hơn? Và bệnh này do virus cơ mà.', 'With a light dose, which bacteria survive more easily? And this illness is viral.'),
              opt('Bà đừng uống ạ, kháng sinh sẽ dạy virus cảm cách chống lại thuốc', 'Please don’t: antibiotics would teach the cold virus to fight the drug', 'Khuyên đừng uống thì được, nhưng thuốc có dạy được mầm bệnh điều gì không?', 'Not taking them is fine, but can a drug teach a germ anything?')
            ],
            explain: q('Kháng sinh không trị được virus. Trong người bà luôn có nhiều vi khuẩn, vài con có thể mang sẵn gene kháng thuốc. Thuốc diệt các con khác, còn chúng sinh sôi. Muốn dùng kháng sinh phải có bác sĩ kê đơn.', 'Antibiotics do nothing to viruses. Our bodies always hold many bacteria, and a few may already carry resistance genes. The drug kills the others and these multiply. Take antibiotics only when a doctor prescribes them.')
          },
          {
            id: 'b9ev-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Ruộng rau phun mãi một loại thuốc, giờ nhiều sâu không chết nữa. Vụ tới nên làm thế nào để số sâu kháng thuốc tăng chậm nhất?', 'A vegetable field was sprayed with one pesticide for years, and now many pests survive it. What should be done next season to slow the rise of resistant pests most?'),
            options: [
              opt('Chỉ phun khi cần, đổi thuốc khác cách tác dụng, giữ thiên địch', 'Spray only when needed, rotate drug types, protect natural enemies', 'Đúng. Con kháng thuốc cũ không còn được lợi mãi ở mọi vụ.', 'Right. Pests that resist one drug no longer win every season.', true),
              opt('Phun thuốc cũ với liều gấp đôi, thật dày, cho sâu chết hết', 'Spray the old drug at double dose, very often, to kill every pest', 'Con nào còn sống sau liều gấp đôi, và đời sau của nó sẽ thế nào? Rau cũng dễ tồn dư thuốc.', 'Which pests outlive a double dose, and what are their young like? Residues on food rise too.'),
              opt('Giữ nguyên thuốc cũ, chờ vài vụ cho sâu quen rồi yếu dần đi', 'Keep the old drug and wait for the pests to get used to it and weaken', 'Từng con sâu không “quen” thuốc. Mỗi lần phun, con nào được để lại?', 'Single pests do not “get used to” a drug. Each time you spray, which ones are left?'),
              opt('Phun thuốc cũ sớm hơn, lúc sâu còn non chưa kịp học cách kháng', 'Spray the old drug earlier, before young pests learn to resist it', 'Kháng thuốc nằm ở gene, có từ lúc trong trứng. Sâu non có cần học không?', 'Resistance is in the genes, there from the egg. Do young pests need to learn it?')
            ],
            explain: q('Mỗi lần phun cùng một thuốc là một lần chọn giữ sâu mang allele kháng thuốc đó. Đổi thuốc có cách tác dụng khác, phun ít lại và nhờ thiên địch thì áp lực chọn lọc không dồn về một phía. Người lớn phun thuốc phải theo nhãn và mặc đồ bảo hộ.', 'Each spray of the same drug selects pests with alleles for resisting it. Rotating types, spraying less and using natural enemies keeps selection from pushing one way. Adults who spray must follow the label and wear protection.')
          },
          {
            id: 'b9ev-a3', type: 'open', kind: 'real-world',
            prompt: q('Vì sao hươu cao cổ có cổ dài? Con viết một câu theo cách nghĩ của Lamarck, một câu theo Darwin. Rồi nêu một ví dụ chọn lọc tự nhiên trong đời sống.', 'Why do giraffes have long necks? Write one sentence as Lamarck would and one as Darwin would. Then give one example of natural selection from real life.'),
            points: [
              q('Lamarck: hươu vươn cổ nhiều nên cổ dài ra, rồi truyền cho con.', 'Lamarck: giraffes stretched, their necks grew longer, and their young inherited it.'),
              q('Darwin: đàn có sẵn con cổ dài, con cổ ngắn; con cổ dài sống sót và đẻ nhiều hơn.', 'Darwin: some giraffes already had longer necks; they survived and bred more.'),
              q('Có một ví dụ thật, nói rõ dạng nào được giữ lại.', 'One real example that says which form is kept.')
            ],
            model: q('Lamarck: hươu vươn cổ ăn lá cao nên cổ dài ra, con sinh ra cũng cổ dài. Darwin: trong đàn có sẵn con cổ dài hơn, chúng ăn được nhiều lá, sống sót và đẻ nhiều hơn, nên đời sau nhiều con cổ dài. Ví dụ: phun mãi một loại thuốc thì sâu kháng thuốc còn lại và đông dần.', 'Lamarck: giraffes stretched for high leaves, so their necks grew and their young were born with long necks. Darwin: some already had longer necks, ate more leaves, survived and bred more, so later generations had more long necks. Example: with one pesticide used again and again, resistant pests are left and multiply.'),
            explain: q('Điểm khác chính là thứ tự. Với Lamarck, con vật đổi vì nó cố gắng. Với Darwin, khác biệt có trước một cách ngẫu nhiên, môi trường chọn sau.', 'The main difference is the order. For Lamarck, animals change because they try. For Darwin, differences come first, by chance, and the environment selects afterwards.')
          }
        ],
        mission: q('Chơi trò “chim săn mồi”. Rải 10 mẩu giấy xanh, 10 mẩu nâu lên tấm thảm hay khăn nhiều màu. Nhờ một người nhặt thật nhanh 10 mẩu. Mỗi mẩu còn lại “đẻ” thêm một mẩu cùng màu. Chơi 3 lượt, đoán trước màu nào đông lên, rồi đổi tấm khăn khác xem sao.', 'Play “hungry bird”. Scatter 10 green and 10 brown bits of paper on a patterned rug or towel. Ask someone to grab 10 bits as fast as they can. Each bit left has one “baby” of its own colour. Play 3 rounds, predict which colour will win, then try a different towel.')
      },
      review: {
        cards: [
          { id: 'b9ev-r1', front: q('Tiến hoá sinh học là gì?', 'What is biological evolution?'), back: q('Là sự thay đổi đặc tính di truyền (tần số allele, kiểu gene) của quần thể sinh vật qua các thế hệ nối tiếp nhau.', 'The change in heritable traits (allele and genotype frequencies) of a biological population across generations.') },
          { id: 'b9ev-r2', front: q('Phân biệt chọn lọc nhân tạo và chọn lọc tự nhiên.', 'Distinguish artificial selection from natural selection.'), back: q('Chọn lọc nhân tạo do con người chọn giữ biến dị có ích cho mình (cây mù tạc, gà siêu thịt); chọn lọc tự nhiên do môi trường sàng lọc cá thể thích nghi (bướm bạch dương, kháng thuốc).', 'Humans drive artificial selection for useful traits (mustard crops, broiler chickens); the environment drives natural selection for survival (peppered moths, drug resistance).') },
          { id: 'b9ev-r3', front: q('Kể tên 5 nhân tố tiến hoá theo thuyết tiến hoá tổng hợp hiện đại.', 'Name the 5 evolutionary factors in modern synthetic theory.'), back: q('Đột biến, di – nhập gene, chọn lọc tự nhiên, yếu tố ngẫu nhiên (phiêu bạt di truyền) và giao phối không ngẫu nhiên.', 'Mutation, gene flow, natural selection, genetic drift, and non-random mating.') },
          { id: 'b9ev-r4', front: q('Sự phát sinh và phát triển sự sống gồm 3 giai đoạn lớn nào?', 'What are the 3 major stages of life’s origin and evolution?'), back: q('Tiến hoá hoá học (vô cơ → hữu cơ), tiến hoá tiền sinh học (màng kép, tế bào sơ khai, RNA → DNA) và tiến hoá sinh học (nhân sơ → nhân thực → đa bào).', 'Chemical evolution (inorganic → organic), prebiotic evolution (bilayers, protocells, RNA → DNA), and biological evolution (prokaryotes → eukaryotes → multicellular).') },
          { id: 'b9ev-r5', front: q('Sinh vật đa bào xuất hiện như thế nào và cách nay khoảng bao lâu?', 'How did many-celled life arise, and about how long ago?'), back: q('Các tế bào nhân thực phân chia mà không tách rời nhau, rồi chia việc cho nhau. Hoá thạch cổ nhất được công bố là loại giống tảo, khoảng 1,63 tỉ năm. Sách học của con có thể ghi 1,8 tỉ năm.', 'Eukaryotic cells divided without separating, then shared out the work. The oldest reported fossils are alga-like, about 1.63 billion years old. Your school book may say 1.8 billion.') },
          { id: 'b9ev-r6', front: q('Homo sapiens (người tinh khôn) xuất hiện ở đâu và khoảng bao lâu trước?', 'Where and roughly when did Homo sapiens appear?'), back: q('Ở châu Phi, khoảng 300 000 năm trước. Người có chung tổ tiên xa với tinh tinh, không tiến hoá từ loài khỉ hay vượn nào ngày nay. Sách học của con có thể ghi 100 000–150 000 năm.', 'In Africa, about 300 000 years ago. We share a distant ancestor with chimpanzees and did not evolve from any ape or monkey living today. Your school book may say 100 000–150 000 years.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
