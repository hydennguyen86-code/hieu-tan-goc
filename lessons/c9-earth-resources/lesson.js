/* Lesson: c9-earth-resources (chemistry 9: Earth's crust, limestone, silicate industry, fossil fuels, carbon cycle, global warming). */
/* Version 2. Sources, all opened 2026-12-25:
 * - Crust by mass, O 46.1 %, Si 28.2 %, Al 8.23 %, Fe 5.63 %, Ca 4.15 %: CRC Handbook of Chemistry and Physics, 97th ed., p. 14-17,
 *   as tabulated at https://en.wikipedia.org/wiki/Abundance_of_elements_in_Earth%27s_crust (the handbook itself was not opened).
 *   Georgia State University, HyperPhysics, gives O 46.6, Si 27.7: https://hyperphysics.gsu.edu/hbase/Tables/elabund.html
 * - Warming against 1850–1900: 1.09 °C as the 2011–2020 average, IPCC AR6 WG1 (2021), SPM A.1.2,
 *   https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf ; 1.55 °C ± 0.13 for the single year 2024 and 1.43 °C ± 0.13 for 2025,
 *   WMO, State of the Global Climate 2025 (23 Mar 2026), https://wmo.int/publication-series/state-of-global-climate/state-of-global-climate-2025
 *   (both read as search extracts). School books may print 1.5 °C for 1901–2020.
 * - CO2 278 ppm in 1750, 419.3 ppm in 2023: Global Carbon Budget 2024, https://essd.copernicus.org/articles/17/965/2025/
 * - CH4 holds 27–30 times as much heat as the same mass of CO2 over 100 years: US EPA, https://www.epa.gov/ghgemissions/understanding-global-warming-potentials
 * - Sea level rises from warm water expanding and ice on land melting: NOAA, https://oceanservice.noaa.gov/facts/sealevel.html
 * - Aluminium 186 GJ/t from ore, 8.3 GJ/t recycled: International Aluminium Institute,
 *   https://international-aluminium.org/landing/aluminium-recycling-saves-95-of-the-energy-needed-for-primary-aluminium-production/
 * - Quicklime and water give heat; harm to eyes and skin; flush at once: NIOSH, https://www.cdc.gov/niosh/npg/npgd0093.html
 * - Limestone in kilns gives off CO2: Carbon Brief, https://www.carbonbrief.org/qa-why-cement-emissions-matter-for-climate-change/
 * - Heat of burning, CH4 890 kJ/mol, C 394 kJ/mol: NIST WebBook, https://webbook.nist.gov (C74828, C124389)
 * - Petrol 8,887 g CO2 a gallon = 2.3 kg a litre: US EPA, https://www.epa.gov/energy/greenhouse-gases-equivalencies-calculator-calculations-and-references
 * 0.6 kg CO2 for 1 kWh is an assumed figure and the question says so. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e';
  function b(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor, size) { return S.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function vn(v) { return String(v).replace('.', ','); }
  function rect(x, y, w, h, fill, line, r, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (r || 0) + '" fill="' + fill + '" stroke="' + (line || 'none') + '" stroke-width="2.5"/>'; }
  function path(d, fill, line, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (line || 'none') + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function oval(x, y, rx, ry, fill, line) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
  function go(x1, y1, x2, y2, c) { return S.arrow(x1, y1, x2, y2, c || '#b45309', 5); }

  /* ---------- things ---------- */
  function rock(x, y, k, fill, line) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + path('M-40,18 L-34,-12 L-10,-28 L20,-24 L40,-2 L36,18 Z', fill, line) + path('M-34,-12 L-8,-4 L20,-24 M-8,-4 L-2,18', 'none', line, 2) + '</g>'; }
  function pile(x, y, fill, line, k) { k = k || 1; return path('M' + (x - 44 * k) + ',' + y + ' Q' + (x - 14 * k) + ',' + (y - 44 * k) + ' ' + x + ',' + (y - 44 * k) + ' Q' + (x + 14 * k) + ',' + (y - 44 * k) + ' ' + (x + 44 * k) + ',' + y + ' Z', fill, line); }
  function crystal(x, y) { return path('M' + (x - 18) + ',' + y + ' V' + (y - 44) + ' L' + (x - 4) + ',' + (y - 66) + ' L' + (x + 12) + ',' + (y - 44) + ' V' + y + ' Z M' + (x - 4) + ',' + (y - 66) + ' V' + y, '#e0f2fe', '#0369a1') + path('M' + (x + 12) + ',' + y + ' V' + (y - 28) + ' L' + (x + 23) + ',' + (y - 44) + ' L' + (x + 34) + ',' + (y - 28) + ' V' + y + ' Z', '#bae6fd', '#0369a1'); }
  function flame(x, y, k) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')" d="M0,0 Q-16,-8 -10,-24 Q-6,-16 -2,-20 Q-2,-34 6,-40 Q6,-26 12,-20 Q18,-6 0,0 Z" fill="#f97316" stroke="#b91c1c" stroke-width="2"/>'; }
  function tree(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-5,0 V-30 H5 V0 Z" fill="#92400e"/><circle cx="-14" cy="-40" r="16" fill="#22c55e" stroke="#166534" stroke-width="2"/><circle cx="14" cy="-40" r="16" fill="#22c55e" stroke="#166534" stroke-width="2"/><circle cx="0" cy="-56" r="18" fill="#22c55e" stroke="#166534" stroke-width="2"/></g>'; }
  function vase(x, y) { return path('M' + (x - 12) + ',' + (y - 66) + ' H' + (x + 12) + ' L' + (x + 9) + ',' + (y - 50) + ' Q' + (x + 32) + ',' + (y - 28) + ' ' + (x + 14) + ',' + y + ' H' + (x - 14) + ' Q' + (x - 32) + ',' + (y - 28) + ' ' + (x - 9) + ',' + (y - 50) + ' Z', '#f8fafc', '#1d4ed8') + path('M' + (x - 21) + ',' + (y - 26) + ' q7,-9 14,0 q7,9 14,0 q7,-9 14,0', 'none', '#1d4ed8'); }
  function bottle(x, y) { return path('M' + (x - 8) + ',' + (y - 78) + ' H' + (x + 8) + ' V' + (y - 54) + ' Q' + (x + 22) + ',' + (y - 46) + ' ' + (x + 22) + ',' + (y - 32) + ' V' + y + ' H' + (x - 22) + ' V' + (y - 32) + ' Q' + (x - 22) + ',' + (y - 46) + ' ' + (x - 8) + ',' + (y - 54) + ' Z', '#ccfbf1', '#0f766e') + path('M' + (x - 13) + ',' + (y - 32) + ' V' + (y - 10), 'none', '#ffffff', 4); }
  function co2(x, y, k) { k = k || 1; return '<g class="co2" transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><circle cx="-11" cy="0" r="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/><circle cx="11" cy="0" r="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/><circle cx="0" cy="0" r="8" fill="#334155" stroke="#0f172a" stroke-width="1.5"/></g>'; }
  function ch4(x, y, k) { return '<g class="ch4" transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' + [[-10, -10], [10, -10], [-10, 10], [10, 10]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>'; }).join('') + '<circle cx="0" cy="0" r="9" fill="#334155" stroke="#0f172a" stroke-width="1.5"/></g>'; }

  /* ---------- hook: a rock on a scale ---------- */
  var picHook = card(rock(200, 96, 2.1, '#cbd5e1', '#475569') + oval(168, 78, 7, 5, '#fda4af', '#9f1239') + oval(232, 98, 8, 5, '#1f2937', '#0f172a') + oval(206, 122, 6, 5, '#fef3c7', '#a16207') +
    rect(96, 136, 208, 12, '#94a3b8', '#334155', 6) + path('M120,148 L108,206 H292 L280,148 Z', '#e2e8f0', '#334155') + lab(200, 176, '1 kg đá', '1 kg of rock', INK), 220);

  /* ---------- crust: bars at 5 units for 1 % ---------- */
  var CRUST = [['O', 46.1, '#0284c7'], ['Si', 28.2, '#0f766e'], ['Al', 8.2, '#7c3aed'], ['Fe', 5.6, '#b45309'], ['Ca', 4.2, '#475569']];
  var picCrust = card(CRUST.map(function (c, i) {
    var y = 18 + 50 * i, w = r1(5 * c[1]);
    return '<g class="bi-svg"><text x="24" y="' + (y + 25) + '" text-anchor="start" font-size="23" font-weight="700" fill="' + INK + '">' + c[0] + '</text></g>' + rect(66, y, w, 34, c[2], 'none', 4, 'bar') + lab(66 + w + 12, y + 20, vn(c[1]) + '%', c[1] + '%', INK, 'start');
  }).join(''), 272);

  /* ---------- three minerals ---------- */
  var picMinerals = card(crystal(62, 108) + rock(200, 90, 1.05, '#c2410c', '#7c2d12') + rock(332, 90, 1.05, '#f1f5f9', '#64748b') +
    same(70, 144, 'SiO₂', BLUE) + same(200, 144, 'Al₂O₃', BLUE) + same(332, 144, 'CaCO₃', BLUE) +
    lab(70, 178, 'Cát', 'Sand') + lab(200, 178, 'Bauxite', 'Bauxite ore', INK, 'middle', 22.5) + lab(332, 178, 'Đá vôi', 'Limestone'), 214);

  /* ---------- lime kiln ---------- */
  function kiln(x, y) { return path('M' + (x - 46) + ',' + y + ' L' + (x - 30) + ',' + (y - 104) + ' H' + (x + 30) + ' L' + (x + 46) + ',' + y + ' Z', '#fdba74', '#7c2d12') + path('M' + (x - 41) + ',' + (y - 34) + ' H' + (x + 41) + ' M' + (x - 36) + ',' + (y - 68) + ' H' + (x + 36), 'none', '#7c2d12', 2) + path('M' + (x - 16) + ',' + y + ' V' + (y - 14) + ' Q' + x + ',' + (y - 32) + ' ' + (x + 16) + ',' + (y - 14) + ' V' + y + ' Z', '#fde047', '#7c2d12') + flame(x, y - 1, 0.55); }
  var picKiln = card(kiln(200, 196) + rock(66, 168, 0.95, '#f1f5f9', '#64748b') + go(112, 162, 146, 162) + go(254, 162, 288, 162) + rock(336, 168, 0.8, '#ffffff', '#64748b') +
    same(66, 216, 'CaCO₃', BLUE) + same(336, 216, 'CaO', BLUE) + go(200, 82, 200, 52, '#64748b') + co2(200, 30, 1.1) + same(252, 38, 'CO₂', RED, 'start'), 232);

  /* ---------- slaking ---------- */
  var picSlake = card(rock(66, 116, 0.95, '#ffffff', '#64748b') + same(66, 170, 'CaO', BLUE) + same(122, 124, '+', INK) + path('M174,72 Q150,104 150,116 A24,24 0 0 0 198,116 Q198,104 174,72 Z', '#7dd3fc', '#0369a1') + same(174, 170, 'H₂O', BLUE) +
    go(212, 114, 244, 114) + path('M258,96 H372 L360,136 H270 Z', '#e2e8f0', '#475569') + path('M266,96 Q290,84 314,96 Q340,106 364,96', '#ffffff', '#94a3b8') + path('M284,76 q-10,-14 0,-26 q10,-12 0,-26 M314,76 q-10,-14 0,-26 q10,-12 0,-26 M344,76 q-10,-14 0,-26 q10,-12 0,-26', 'none', '#f97316', 4) + same(314, 170, 'Ca(OH)₂', BLUE), 190);

  /* ---------- pottery, glass, cement ---------- */
  var picPot = card(pile(64, 116, '#c08457', '#7c2d12') + go(116, 92, 144, 92) + rect(156, 34, 88, 82, '#fca5a5', '#7f1d1d', 10) + rect(172, 56, 56, 60, '#fef3c7', '#7f1d1d', 6) + flame(200, 114, 1) + go(256, 92, 284, 92) + vase(336, 116) +
    lab(64, 150, 'Đất sét', 'Clay') + lab(200, 150, 'Nung', 'Firing') + lab(336, 150, 'Đồ gốm', 'Pottery'), 188);
  var picGlass = card(pile(56, 76, '#fef3c7', '#a16207', 0.9) + same(56, 108, 'SiO₂', BLUE) + pile(166, 76, '#ffffff', '#64748b', 0.9) + same(166, 108, 'Na₂CO₃', BLUE) + pile(276, 76, '#e2e8f0', '#64748b', 0.9) + same(276, 108, 'CaCO₃', BLUE) +
    path('M20,126 V136 H312 V126', 'none', '#64748b', 3) + go(166, 138, 166, 162) + rect(96, 170, 140, 40, '#fb923c', '#7c2d12', 12) + flame(130, 236, 0.6) + flame(166, 236, 0.6) + flame(202, 236, 0.6) + go(250, 190, 300, 190) + bottle(344, 226), 246);
  var balls = [[238, 88], [262, 92], [250, 70], [286, 88], [274, 70]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#64748b" stroke="#1e293b" stroke-width="2"/>'; }).join('');
  var picCement = card(rock(48, 62, 0.62, '#f1f5f9', '#64748b') + pile(108, 74, '#c08457', '#7c2d12', 0.55) + rock(158, 64, 0.45, '#991b1b', '#450a0a') + go(182, 62, 214, 62) + balls + go(304, 62, 330, 62) + path('M340,34 H388 L384,100 H344 Z', '#e7e5e4', '#57534e') + path('M340,34 Q364,44 388,34', 'none', '#57534e') +
    lab(100, 128, 'Nguyên liệu', 'Raw materials', INK, 'middle', 22.5) + lab(262, 128, 'Clinker', 'Clinker balls', INK, 'middle', 22.5) + lab(200, 180, 'Nghiền cùng thạch cao', 'Ground with gypsum', AMBER), 214);

  /* ---------- silicon ---------- */
  var picSilicon = card(pile(60, 104, '#fef3c7', '#a16207') + same(60, 138, 'SiO₂', BLUE) + go(112, 82, 142, 82) + '<circle cx="192" cy="78" r="38" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>' + path('M166,66 H218 M158,84 H226 M178,46 V112 M206,46 V112', 'none', '#e2e8f0', 2) + same(192, 146, 'Si', BLUE) + go(240, 82, 270, 82) +
    rect(296, 26, 56, 44, '#1f2937', '#0f172a', 5) + path('M286,36 H296 M286,48 H296 M286,60 H296 M352,36 H362 M352,48 H362 M352,60 H362', 'none', '#475569', 3) + path('M292,96 H372 L360,146 H280 Z M319,96 L307,146 M345,96 L333,146 M286,121 H366', '#1d4ed8', '#bfdbfe', 2), 166);

  /* ---------- carbon ---------- */
  var picForms = card(rect(8, 8, 184, 184, '#eef2ff', '#6366f1', 12) + rect(208, 8, 184, 184, '#fff7ed', '#ea580c', 12) + path('M36,64 L52,44 H84 L100,64 L68,104 Z M36,64 H100 M58,64 L68,104 L78,64', '#a5f3fc', '#0e7490') + path('M122,96 L166,40 L176,48 L132,104 Z', '#334155', '#0f172a') + path('M122,96 L116,110 L132,104 Z', '#fde68a', '#0f172a') +
    lab(100, 146, 'Đơn chất', 'Element', INK) + co2(256, 44, 1.2) + rock(346, 50, 0.6, '#f1f5f9', '#64748b') + rect(236, 78, 34, 30, '#ffffff', '#64748b', 3) + path('M236,88 h34 M253,78 v30', 'none', '#cbd5e1', 2) + path('M322,108 L346,74 L370,108 Z', '#fde68a', '#a16207') + lab(300, 146, 'Hợp chất', 'Compounds', INK), 200);
  var picFast = card('<rect width="400" height="220" rx="16" fill="#e0f2fe"/>' + rect(0, 184, 400, 36, '#bbf7d0', 'none') + tree(96, 188, 1.35) + co2(200, 36, 1.2) + go(176, 56, 136, 84, '#16a34a') + go(292, 104, 226, 56, '#dc2626') +
    path('M262,184 V158 Q266,140 294,140 H322 Q336,140 336,154 V184 H326 V170 H276 V184 Z', '#475569', '#1e293b') + path('M332,140 Q338,126 350,130 Q364,138 364,152 Q356,160 346,156 L334,158 Z', '#475569', '#1e293b') + path('M342,130 Q336,114 322,116 M349,129 Q352,114 342,108', 'none', '#0f172a', 4) + path('M351,140 h5', 'none', '#f8fafc', 2.5) + go(150, 170, 246, 170, '#16a34a'), 220);
  var picSlow = card('<rect width="400" height="250" rx="16" fill="#e0f2fe"/>' + rect(0, 108, 400, 142, '#d6b98c', 'none') + rect(0, 196, 400, 30, '#1f2937', '#0f172a') + path('M56,210 q14,-10 28,0 M64,202 v14 M330,212 q14,-10 28,0 M340,204 v14', 'none', '#9ca3af', 2.5) +
    path('M154,108 V74 H176 L180,34 H196 L200,74 H246 V108 Z', '#cbd5e1', '#334155') + go(200, 196, 200, 118) + go(232, 60, 272, 34, '#dc2626') + co2(306, 28, 1.2) + lab(94, 142, 'Vùi rất lâu', 'Buried long ago', INK, 'middle', 22.5), 250);
  var picHouse = card('<rect width="400" height="230" rx="16" fill="#e0f2fe"/><circle cx="46" cy="44" r="22" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>' + rect(0, 190, 400, 40, '#86efac', 'none') + go(76, 64, 146, 180, '#eab308') + go(208, 184, 208, 120, '#dc2626') + co2(170, 92, 1.1) + ch4(224, 92, 1.1) + co2(278, 92, 1.1) + ch4(330, 92, 1.1) + go(236, 118, 248, 182, '#dc2626') + go(290, 74, 306, 24, '#dc2626') +
    lab(328, 152, 'Giữ nhiệt', 'Heat held', RED, 'middle', 22.5), 230);
  /* CO2 bars: 0.4 unit for 1 ppm */
  var PPM = [[1750, 278, '0,028%', '0.028%'], [2023, 419.3, '0,042%', '0.042%']];
  var picPpm = card(path('M40,236 H360', 'none', '#334155', 3) + PPM.map(function (p, i) { var x = 78 + 150 * i, t = r1(235 - 0.4 * p[1]); return rect(x, t, 94, 0.4 * p[1], i ? '#ef4444' : '#38bdf8', 'none', 0, 'ppm') + lab(x + 47, r1(t - 28), p[2], p[3]) + same(x + 47, 264, String(p[0]), INK); }).join(''), 280);
  var picEffects = card(rect(8, 8, 184, 150, '#fee2e2', 'none', 12) + '<circle cx="100" cy="52" r="24" fill="#f97316" stroke="#b91c1c" stroke-width="2.5"/>' + path('M20,150 H180 M40,150 l14,-16 l14,16 M90,150 l12,-20 l12,20 M136,150 l10,-14 l10,14', 'none', '#7c2d12') + rect(208, 8, 184, 150, '#dbeafe', 'none', 12) +
    path('M216,112 q14,-10 28,0 q14,10 28,0 q14,-10 28,0 q14,10 28,0 q14,-10 28,0 q14,10 28,0 V152 H216 Z', '#38bdf8', '#0369a1') + path('M270,110 V72 H330 V110 M260,74 L300,42 L340,74 Z', '#fde68a', '#92400e') + lab(100, 186, 'Hạn hán', 'Drought', RED, 'middle', 22.5) + lab(300, 186, 'Biển dâng', 'Rising sea', BLUE, 'middle', 22.5), 219);

  /* ---------- aluminium: 1.8 units for 1 GJ ---------- */
  function can(x, y) { return path('M' + (x - 14) + ',' + (y - 40) + ' H' + (x + 14) + ' V' + y + ' H' + (x - 14) + ' Z', '#cbd5e1', '#475569') + path('M' + (x - 14) + ',' + (y - 28) + ' H' + (x + 14) + ' V' + (y - 12) + ' H' + (x - 14) + ' Z', '#ef4444', '#475569'); }
  var picCan = card(lab(24, 34, 'Làm nhôm từ quặng', 'Aluminium from ore', INK, 'start') + rect(24, 66, 1.8 * 186, 30, '#f97316', 'none', 0, 'energy') + lab(24, 130, 'Nấu lại lon cũ', 'Melting old cans', INK, 'start') + rect(24, 162, 1.8 * 8.3, 30, '#16a34a', 'none', 0, 'energy') + can(270, 196) + can(306, 196) + can(342, 196), 212);
  var picMine = card(path('M0,190 L70,60 L120,96 L170,40 L250,190 Z', '#94a3b8', '#475569') + path('M130,190 V160 H160 V130 H190 V100 H206 L250,190 Z', '#f1f5f9', '#64748b') + rect(0, 188, 400, 32, '#d6b98c', 'none') + rect(284, 144, 66, 30, '#facc15', '#713f12', 3) + rect(352, 154, 26, 20, '#fde68a', '#713f12', 3) + pile(316, 143, '#e2e8f0', '#64748b', 0.6) + ['300', '338', '366'].map(function (x) { return '<circle cx="' + x + '" cy="180" r="9" fill="#1f2937" stroke="#94a3b8" stroke-width="2.5"/>'; }).join(''), 220);

  /* ---------- summary ---------- */
  function box(x, y, w, h, fill, line, vi, en) { return rect(x, y, w, h, fill, line, 10) + lab(x + w / 2, y + h / 2 - 2, vi, en, INK, 'middle', 22.5); }
  var picSum = card(box(14, 8, 372, 62, '#e0f2fe', '#0369a1', 'CO₂ trong không khí', 'CO₂ in the air') +
    go(30, 78, 30, 194, '#16a34a') + lab(42, 130, 'hút', 'takes', GREEN, 'start', 22.5) + go(107, 194, 107, 78, '#dc2626') + lab(119, 130, 'nhả', 'gives', RED, 'start', 22.5) + box(14, 202, 126, 62, '#dcfce7', '#16a34a', 'Cây cối', 'Plants') +
    go(190, 194, 190, 78, '#dc2626') + lab(202, 130, 'nung', 'heat', RED, 'start', 22.5) + box(148, 202, 116, 62, '#f1f5f9', '#475569', 'Đá vôi', 'Limestone') + go(302, 194, 302, 78, '#dc2626') + lab(314, 130, 'đốt', 'burn', RED, 'start', 22.5) + box(272, 202, 114, 62, '#e5e7eb', '#1f2937', 'Than đá', 'Coal') +
    go(212, 270, 212, 302) + box(30, 310, 340, 62, '#fef3c7', '#b45309', 'Vôi, xi măng, thuỷ tinh', 'Lime, cement, glass'), 384);

  /* ---------- questions ---------- */
  var picHeat = card(lab(24, 34, 'Than: 1 mol C', 'Coal: 1 mol of C', INK, 'start') + rect(24, 66, 0.3 * 394, 32, '#475569', 'none', 0, 'heat') + go(156, 82, 196, 82) + co2(226, 82, 1.1) +
    lab(24, 134, 'Khí: 1 mol CH₄', 'Gas: 1 mol of CH₄', INK, 'start') + rect(24, 166, 0.3 * 890, 32, '#f97316', 'none', 0, 'heat') + go(304, 182, 340, 182) + co2(368, 182, 1.1), 216);
  function cup(x, level) { return rect(x - 62, level, 124, 170 - level, '#bae6fd', 'none', 0, 'water') + path('M' + (x - 64) + ',40 V172 H' + (x + 64) + ' V40', 'none', '#334155', 4) + path('M' + (x - 74) + ',90 h-12 M' + (x + 74) + ',90 h12', 'none', '#dc2626', 4); }
  var picCups = card(cup(100, 90) + rect(76, 85, 48, 48, '#ffffff', '#0284c7', 6) + cup(300, 90) + path('M264,170 Q258,84 300,78 Q344,84 336,170 Z', '#a8a29e', '#57534e') + rect(276, 30, 48, 48, '#ffffff', '#0284c7', 6) + lab(100, 200, 'Cốc 1', 'Cup 1') + lab(300, 200, 'Cốc 2', 'Cup 2'), 236);

  function opt(id, vi, en, fvi, fen, ok) { var o = { id: id, text: b(vi, en), feedback: b(fvi, fen) }; if (ok) o.correct = true; return o; }
  function item(svg, avi, aen, vi, en) { return { svg: svg, alt: b(avi, aen), text: b(vi, en) }; }

  KL.registerLesson({
    id: 'c9-earth-resources',
    version: 2,
    minutes: 35,
    terms: [b('vỏ Trái Đất', 'Earth’s crust'), b('đá vôi', 'limestone'), b('vôi sống, vôi tôi', 'quicklime, slaked lime'), b('công nghiệp silicate', 'silicate industry'), b('nhiên liệu hoá thạch', 'fossil fuel'), b('chu trình carbon', 'carbon cycle'), b('sự ấm lên toàn cầu', 'global warming')],
    summary: b('Đất đá cho ta gốm, thuỷ tinh, xi măng, chip điện tử. Khi nung đá, đốt than, carbon ngủ yên trong đất bay lên trời thành CO₂. Rồi sao nữa?', 'Rocks give us pottery, glass, cement and computer chips. When we heat rock and burn coal, carbon asleep in the ground rises as CO₂. What then?'),
    steps: {
      hook: {
        scenario: b('Con nhặt một hòn đá, đặt lên cân thì vừa đúng 1 kg. Hòn đá cứng, nặng và khô.', 'You pick up a rock and put it on a scale: exactly 1 kg. It is hard, heavy and dry.'),
        prompt: b('Trong một hòn đá bình thường như vậy, nguyên tố nào thường chiếm nhiều khối lượng nhất?', 'In an ordinary rock like this, which element usually makes up the most mass?'),
        figure: { svg: picHook, alt: b('Hòn đá xám có đốm nằm trên một chiếc cân', 'A speckled grey rock on a scale') },
        options: [
          { id: 'a', text: b('Oxygen', 'Oxygen') },
          { id: 'b', text: b('Sắt', 'Iron') },
          { id: 'c', text: b('Carbon', 'Carbon') }
        ],
        answer: 0,
        reveal: b('Là oxygen. Tính trung bình, cứ 1 kg vỏ Trái Đất có khoảng 461 g oxygen, còn sắt chỉ khoảng 56 g. Cát, đất sét, đá vôi đều có nguyên tố oxygen.', 'It is oxygen. On average, 1 kg of Earth’s crust holds about 461 g of oxygen but only about 56 g of iron. Sand, clay and limestone all contain the element oxygen.')
      },

      explore: {
        intro: b('Mỗi cụm ba quả cầu trên trời là một phân tử CO₂. Con đoán trước, rồi xem carbon đi đâu. Chỉ lần đoán đầu của mỗi câu được tính.', 'Each cluster of three balls in the sky is a CO₂ molecule. Guess first, then see where the carbon goes. Only your first guess on each question counts.'),
        widget: 'c9-earth-resources/carbon-cycle',
        tasks: [
          { id: 'c9er-t1', auto: true, text: b('Trò CO₂ trong không khí: đoán đúng ngay lần đầu ít nhất 5 câu, có đủ cả tăng, giảm và không đổi.', 'CO₂ in the air: get at least 5 questions right first time, with at least one “up”, one “down” and one “no change”.') },
          { id: 'c9er-t2', auto: true, text: b('Trò Lần theo carbon: đoán đúng ngay lần đầu ít nhất 4 câu.', 'Follow the carbon: get at least 4 questions right first time.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: b('Đất đá làm từ gì?', 'What is rock made of?'), items: [
            item(picCrust, 'Biểu đồ thanh: O 46,1%, Si 28,2%, Al 8,2%, Fe 5,6%, Ca 4,2%', 'Bar chart: O 46.1%, Si 28.2%, Al 8.2%, Fe 5.6%, Ca 4.2%',
              'Tính theo khối lượng, oxygen và silicon chiếm gần ba phần tư vỏ Trái Đất. Nhôm, sắt, calcium ít hơn nhiều.', 'By mass, oxygen and silicon make up nearly three quarters of Earth’s crust. Aluminium, iron and calcium come far behind.'),
            item(picMinerals, 'Tinh thể thạch anh SiO₂, quặng bauxite Al₂O₃, đá vôi CaCO₃', 'Quartz crystal SiO₂, bauxite ore Al₂O₃, limestone CaCO₃',
              'Các nguyên tố ấy kết hợp với nhau. Đất đá chủ yếu là oxide (SiO₂, Al₂O₃) và muối (silicate, carbonate).', 'These elements combine with each other. Rocks are mostly oxides (SiO₂, Al₂O₃) and salts (silicates, carbonates).')
          ] },
          { type: 'chain', title: b('Từ đá thành đồ dùng', 'From rock to useful things'), items: [
            item(picKiln, 'Đá vôi CaCO₃ vào lò, vôi sống CaO ra lò, khí CO₂ bay lên', 'Limestone CaCO₃ goes into a kiln, quicklime CaO comes out and CO₂ rises',
              'Đá vôi hầu như không tan trong nước. Nung thật nóng thì nó thành vôi sống: CaCO₃ → CaO + CO₂.', 'Limestone hardly dissolves in water. Heated strongly, it becomes quicklime: CaCO₃ → CaO + CO₂.'),
            item(picSlake, 'Vôi sống CaO gặp nước thành vôi tôi Ca(OH)₂, hơi nóng bốc lên', 'Quicklime CaO meets water and becomes slaked lime Ca(OH)₂, with steam rising',
              'Vôi sống gặp nước rã thành vôi tôi, rất nóng: CaO + H₂O → Ca(OH)₂. Cả hai dùng để khử chua đất.', 'Quicklime crumbles in water to slaked lime and gets very hot: CaO + H₂O → Ca(OH)₂. Both are used on acidic soil.'),
            item(picPot, 'Đống đất sét, lò nung, rồi chiếc bình gốm', 'A heap of clay, a kiln, then a pottery vase',
              'Đất sét ướt thì dẻo, nặn được. Nung lên, nó cứng hẳn thành gạch, ngói, bát đĩa.', 'Wet clay is soft enough to shape. Fired, it hardens for good into bricks, tiles and dishes.'),
            item(picGlass, 'Ba đống SiO₂, Na₂CO₃, CaCO₃ đổ vào bể nấu, thổi ra chiếc chai', 'Heaps of SiO₂, Na₂CO₃ and CaCO₃ go into a furnace and come out as a bottle',
              'Cát trắng, soda và đá vôi nấu chảy ở khoảng 1 400 °C, để nguội từ từ thành thuỷ tinh làm chai, cửa kính.', 'White sand, soda and limestone melt at about 1,400 °C and cool slowly into glass for bottles and windows.'),
            item(picCement, 'Đá vôi, đất sét và chút quặng sắt nung thành viên clinker, nghiền với thạch cao thành xi măng', 'Limestone, clay and a little iron ore become clinker balls, ground with gypsum into cement',
              'Đá vôi, đất sét và ít quặng sắt nung thành clinker (clanhke). Nghiền clinker với chút thạch cao thì được xi măng.', 'Limestone, clay and a little iron ore are fired into clinker. Clinker ground with a little gypsum makes cement.'),
            item(picSilicon, 'Đống cát SiO₂, phiến silicon tinh khiết, rồi chip và pin Mặt Trời', 'A heap of sand SiO₂, a wafer of pure silicon, then a chip and a solar panel',
              'Người ta tách silicon ra, làm thật sạch, được chất bán dẫn để làm chip và pin Mặt Trời.', 'Silicon is separated out and made very pure. This semiconductor goes into chips and solar cells.')
          ] },
          { type: 'callout', kind: 'warning', text: b('Vôi sống gặp nước, mồ hôi thì nóng rực, bỏng da, hỏng mắt. Con không tôi vôi, thử acid ở nhà. Dính vôi: xối ngay nhiều nước, gọi người lớn.', 'Quicklime heats up fiercely with water or sweat and burns skin and eyes. Never slake lime or try acids at home. If lime touches you, rinse at once with lots of water and call an adult.') },
          { type: 'check', question: {
            id: 'c9er-chk1', type: 'mcq', kind: 'explain',
            prompt: b('Khi nấu cát (SiO₂), đá vôi (CaCO₃) và soda (Na₂CO₃) thành thuỷ tinh, hỗn hợp sủi bọt CO₂. Bọt khí ấy do nguyên liệu nào sinh ra?', 'When sand (SiO₂), limestone (CaCO₃) and soda (Na₂CO₃) are melted into glass, CO₂ bubbles appear. Which raw materials do they come from?'),
            options: [
              opt('a', 'Đá vôi và soda', 'Limestone and soda', 'Đúng. Cả hai đều là muối carbonate, có sẵn carbon.', 'Right. Both are carbonates, so they already hold carbon.', true),
              opt('b', 'Cát trắng và soda', 'White sand and soda', 'Con xem lại công thức của cát. Trong SiO₂ có nguyên tử carbon không?', 'Look at the formula of sand again. Is there any carbon in SiO₂?'),
              opt('c', 'Cát trắng và đá vôi', 'White sand and limestone', 'Cát chỉ có silicon và oxygen thì lấy đâu ra carbon để thành CO₂?', 'Sand holds only silicon and oxygen, so where would the carbon for CO₂ come from?'),
              opt('d', 'Chỉ đá vôi', 'Limestone only', 'Con đếm nguyên tử C trong cả ba công thức, đừng dừng ở chất đầu tiên.', 'Count the C atoms in all three formulas. Do not stop at the first one.')
            ],
            explain: b('CaCO₃ → CaO + CO₂ và Na₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂. Sau đó CaO + SiO₂ → CaSiO₃. Thuỷ tinh thường là hỗn hợp hai muối silicate này.', 'CaCO₃ → CaO + CO₂ and Na₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂. Then CaO + SiO₂ → CaSiO₃. Ordinary glass is a mixture of these two silicates.')
          } },
          { type: 'chain', title: b('Carbon đi vòng quanh', 'Carbon goes round'), items: [
            item(picForms, 'Bên trái là kim cương và ruột bút chì; bên phải là CO₂, đá vôi, đường và phô mai', 'On the left, diamond and pencil lead; on the right, CO₂, limestone, sugar and cheese',
              'Carbon có khi là đơn chất (kim cương, than chì), có khi nằm trong CO₂, đá vôi và mọi chất hữu cơ.', 'Carbon can be a pure element (diamond, graphite) or part of CO₂, limestone and every organic compound.'),
            item(picFast, 'CO₂ vào cây xanh, trâu ăn cây rồi thở CO₂ trả lại không khí', 'CO₂ goes into a tree, a buffalo eats plants and breathes CO₂ back out',
              'Cây lấy CO₂ để quang hợp. Sinh vật hô hấp, xác bị phân huỷ thì trả CO₂ lại. Vòng này đi nhanh.', 'Plants take in CO₂ for photosynthesis. Respiration and decay give it back. This loop is quick.'),
            item(picSlow, 'Lớp than có hoá thạch dưới sâu, nhà máy đào than lên đốt và thải CO₂', 'A deep coal layer with fossils; a power station burns the coal and gives off CO₂',
              'Than, dầu mỏ, khí thiên nhiên là xác sinh vật bị vùi hàng triệu năm. Đốt lên, lượng carbon cũ ấy bay ra.', 'Coal, oil and natural gas are living things buried millions of years ago. Burning them releases that old carbon.'),
            item(picHouse, 'Nắng sưởi mặt đất, CO₂ và CH₄ giữ lại một phần nhiệt toả lên', 'Sunlight warms the ground; CO₂ and CH₄ hold back part of the heat going up',
              'CO₂ và CH₄ giữ lại một phần nhiệt từ mặt đất. Cùng khối lượng, CH₄ giữ nhiệt mạnh hơn CO₂ nhiều lần.', 'CO₂ and CH₄ hold back some heat from the ground. For the same mass, CH₄ holds far more than CO₂.'),
            item(picPpm, 'Hai cột: năm 1750 CO₂ chiếm 0,028%, năm 2023 chiếm 0,042%', 'Two bars: CO₂ was 0.028% in 1750 and 0.042% in 2023',
              'Từ năm 1750 đến 2023, phần CO₂ trong không khí tăng một nửa, chủ yếu do con người đốt nhiên liệu và phá rừng.', 'From 1750 to 2023 the share of CO₂ in the air grew by half, mainly from burning fuels and clearing forests.'),
            item(picEffects, 'Bên trái đất nứt nẻ dưới nắng; bên phải nước biển dâng tới ngôi nhà', 'On the left, cracked ground in the sun; on the right, the sea reaches a house',
              'Trái Đất ấm lên thì nắng nóng, mưa lớn dữ hơn, nước biển dâng. CO₂ tan vào biển còn làm nước biển acid hơn.', 'A warmer Earth brings fiercer heat and heavy rain, and the sea rises. CO₂ dissolving in the sea also makes it more acidic.')
          ] },
          { type: 'callout', kind: 'myth', text: b('“CO₂ có hại, càng ít càng tốt?” Không phải. Hết CO₂ thì cây không quang hợp được và Trái Đất lạnh cóng. Rắc rối là nó đang tăng quá nhanh.', '“CO₂ is bad, so the less the better?” No. With none, plants could not make food and Earth would freeze. The trouble is that it is rising too fast.') },
          { type: 'callout', kind: 'tip', text: b('So với 1850–1900, Trái Đất ấm hơn khoảng 1,1 °C (trung bình 2011–2020), riêng năm 2024 là 1,55 °C. Sách học có thể ghi 1,5 °C tới năm 2020.', 'Compared with 1850–1900, Earth was about 1.1 °C warmer (2011–2020 average), and 1.55 °C in the single year 2024. School books may say 1.5 °C by 2020.') },
          { type: 'check', question: {
            id: 'c9er-chk2', type: 'mcq', kind: 'explain',
            prompt: b('Một bãi rác thu khí CH₄ rồi đốt để phát điện: CH₄ + 2O₂ → CO₂ + 2H₂O. Với khí hậu, cách này so với để CH₄ bay lên trời thì thế nào?', 'A landfill collects its CH₄ and burns it for power: CH₄ + 2O₂ → CO₂ + 2H₂O. For the climate, how does this compare with letting the CH₄ escape?'),
            options: [
              opt('a', 'Tốt hơn, dù vẫn còn thải khí nhà kính', 'Better, though a greenhouse gas is left', 'Đúng. Khí giữ nhiệt mạnh được đổi thành khí giữ nhiệt yếu hơn.', 'Right. A strong heat-holding gas is swapped for a weaker one.', true),
              opt('b', 'Như nhau, vì hai khí đều giữ nhiệt', 'The same, because both gases hold heat', 'Cùng giữ nhiệt nhưng có mạnh như nhau không? Con xem lại hình nắng sưởi mặt đất.', 'Both hold heat, but equally well? Look again at the picture of the warmed ground.'),
              opt('c', 'Tốt hơn, vì không còn thải khí nhà kính', 'Better, because no greenhouse gas is left', 'Con đọc lại vế phải của phương trình. Trong đó có chất nào?', 'Read the right-hand side of the equation again. What is in it?'),
              opt('d', 'Tệ hơn, vì ngọn lửa làm nóng không khí', 'Worse, because the flame heats the air', 'Nhiệt của ngọn lửa tan đi nhanh. Khí nhà kính thì ở lại giữ nhiệt nhiều năm.', 'The heat of the flame soon spreads out. Greenhouse gases stay and hold heat for years.')
            ],
            explain: b('16 g CH₄ cháy thành 44 g CO₂. Nhưng tính trong 100 năm, mỗi gam CH₄ giữ nhiệt gấp 27 đến 30 lần một gam CO₂, nên đốt đi vẫn lợi hơn. Ruộng lúa, trâu bò cũng thải CH₄.', '16 g of CH₄ burns to 44 g of CO₂. But over 100 years each gram of CH₄ holds 27 to 30 times as much heat as a gram of CO₂, so burning it is still better. Rice fields and cattle give off CH₄ too.')
          } },
          { type: 'chain', title: b('Lấy ít đi, dùng lại nhiều hơn', 'Take less, reuse more'), items: [
            item(picMine, 'Núi đá bị khoét thành bậc, xe tải chở đá đi', 'A hillside cut into steps and a truck carrying rock away',
              'Mỏ cho ta nhiên liệu, vật liệu và việc làm. Đổi lại là núi trơ trọi, bụi, nước bẩn, bãi thải.', 'Mines give us fuel, materials and jobs. The price is bare hills, dust, dirty water and waste heaps.'),
            item(picCan, 'Thanh năng lượng làm nhôm từ quặng rất dài, thanh nấu lại lon cũ rất ngắn', 'A very long energy bar for aluminium from ore and a very short one for melting old cans',
              'Nấu lại lon nhôm cũ chỉ tốn chưa tới 5% năng lượng so với làm nhôm mới từ quặng.', 'Melting old aluminium cans takes less than 5% of the energy needed to make new aluminium from ore.')
          ] },
          { type: 'callout', kind: 'myth', text: b('“Đất rộng thế, đào mãi không hết?” Quặng giàu và dầu mỏ chỉ có ở vài nơi. Chúng hình thành rất lâu, ta lấy đi nhanh hơn nhiều.', '“The ground is so big, it will never run out?” Rich ores and oil lie in only some places. They took ages to form and we take them far faster.') }
        ]
      },

      summary: {
        figure: { svg: picSum, alt: b('Sơ đồ: cây hút và nhả CO₂; nung đá vôi và đốt than đưa CO₂ lên không khí; đá vôi còn dùng làm vôi, xi măng, thuỷ tinh', 'Map: plants take in and give off CO₂; heating limestone and burning coal send CO₂ into the air; limestone also makes lime, cement and glass') },
        keyPoints: [
          item(picCrust, 'Biểu đồ các nguyên tố trong vỏ Trái Đất', 'Chart of the elements in Earth’s crust', 'Vỏ Trái Đất nhiều nhất là oxygen và silicon, nằm trong oxide và muối.', 'Earth’s crust is mostly oxygen and silicon, held in oxides and salts.'),
          item(picPot, 'Đất sét nung thành gốm', 'Clay fired into pottery', 'Công nghiệp silicate làm ra đồ gốm, thuỷ tinh và xi măng.', 'The silicate industry makes pottery, glass and cement.'),
          item(picFast, 'Carbon đi giữa không khí, cây và con trâu', 'Carbon moves between air, tree and buffalo', 'Carbon đi vòng giữa không khí, sinh vật, biển và đất đá.', 'Carbon moves between air, living things, sea and rock.'),
          item(picHouse, 'CO₂ và CH₄ giữ nhiệt', 'CO₂ and CH₄ hold heat', 'Con người thải thêm CO₂ và CH₄ nên Trái Đất ấm lên.', 'People add CO₂ and CH₄, so Earth warms up.'),
          item(picCan, 'So năng lượng làm nhôm từ quặng và từ lon cũ', 'Energy for aluminium from ore and from old cans', 'Tài nguyên có hạn, nên dùng tiết kiệm và tái chế.', 'Resources are limited, so save and recycle.')
        ],
        links: [
          { lesson: 'c9-fuels', note: b('Bài Nguồn nhiên liệu cho con biết dầu mỏ, khí thiên nhiên từ đâu ra. Bài này cho thấy đốt chúng thì carbon đi đâu.', 'The lesson on fuel sources shows where oil and natural gas come from. This one shows where their carbon goes when they burn.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c9er-p1', type: 'mcq', kind: 'explain',
            prompt: b('Cát rất rẻ. Vì sao người ta không cắt thẳng hạt cát ra làm chip điện tử?', 'Sand is very cheap. Why do people not simply cut chips straight out of sand grains?'),
            options: [
              opt('a', 'Cát là SiO₂, một chất gần như không dẫn điện', 'Sand is SiO₂, which hardly conducts electricity', 'Đúng. Hợp chất có tính chất khác hẳn đơn chất tạo ra nó.', 'Right. A compound behaves quite differently from the element in it.', true),
              opt('b', 'Cát dẫn điện quá tốt nên chip rất dễ bị chập', 'Sand conducts so well that the chip would short out', 'Thuỷ tinh và sứ đều làm từ cát. Người ta dùng chúng để dẫn điện hay để chặn dòng điện?', 'Glass and china are made with sand. Are they used to carry current or to stop it?'),
              opt('c', 'Trong hạt cát chỉ có rất ít nguyên tử silicon', 'A grain of sand holds very few silicon atoms', 'Con tính thử: trong 60 g SiO₂ có 28 g Si. Thế có phải là ít không?', 'Work it out: 60 g of SiO₂ holds 28 g of Si. Is that very little?'),
              opt('d', 'Cát tan dần khi gặp hơi ẩm trong không khí', 'Sand slowly dissolves in damp air', 'Bãi cát ngâm trong nước biển mãi vẫn còn đó.', 'A beach sits in sea water for ages and is still there.')
            ],
            explain: b('Trong cát, silicon đã liên kết với oxygen. Phải tách ra, làm sạch thành đơn chất Si thì mới có chất bán dẫn.', 'In sand, silicon is bonded to oxygen. It must be separated and purified into the element Si to become a semiconductor.')
          },
          {
            id: 'c9er-p2', type: 'mcq', kind: 'find-error',
            prompt: b('Huy nói: “Oxygen là chất khí. Vỏ Trái Đất nhiều oxygen nhất, vậy trong đá phải đầy bọt khí oxygen.” Huy sai ở đâu?', 'Huy says, “Oxygen is a gas. Earth’s crust has more oxygen than anything else, so rocks must be full of oxygen bubbles.” Where is the mistake?'),
            options: [
              opt('a', 'Oxygen trong đá đã liên kết với nguyên tố khác', 'The oxygen in rock is bonded to other elements', 'Đúng. Trong SiO₂ hay CaCO₃ không còn phân tử khí O₂ nào.', 'Right. There are no O₂ gas molecules in SiO₂ or CaCO₃.', true),
              opt('b', 'Vỏ Trái Đất có nhiều silicon hơn cả oxygen', 'Earth’s crust has more silicon than oxygen', 'Con nhìn lại hai thanh dài nhất trong biểu đồ.', 'Look again at the two longest bars in the chart.'),
              opt('c', 'Oxygen chỉ có trong không khí và trong nước', 'Oxygen exists only in the air and in water', 'Con tìm chữ O trong công thức của cát và đá vôi.', 'Look for the letter O in the formulas of sand and limestone.'),
              opt('d', 'Khí oxygen trong đá đã thoát ra hết từ lâu', 'The oxygen gas in rock escaped long ago', 'Nếu đã thoát hết thì sao cân lên vẫn thấy gần nửa khối lượng đá là oxygen?', 'If it had all escaped, why is nearly half the mass of rock still oxygen?')
            ],
            explain: b('Nguyên tố oxygen khác khí oxygen O₂. Trong đá, nguyên tử oxygen nằm trong oxide và muối nên đá vẫn rắn chắc.', 'The element oxygen is not the same as oxygen gas, O₂. In rock, oxygen atoms sit in oxides and salts, so the rock is solid.')
          },
          {
            id: 'c9er-p3', type: 'mcq', kind: 'what-if',
            prompt: b('Một cục đá vôi nung chưa tới, lõi bên trong vẫn là CaCO₃. Nếu người thợ thả cục này vào nước thì cuối cùng ta thấy gì?', 'A lump of limestone was not heated long enough, so its core is still CaCO₃. If a worker drops it into water, what will we see in the end?'),
            options: [
              opt('a', 'Vỏ ngoài rã thành bột nhão, lõi vẫn là cục đá', 'The outside turns to paste, the core stays a stone', 'Đúng. Chỉ phần đã thành CaO mới phản ứng với nước.', 'Right. Only the part that became CaO reacts with water.', true),
              opt('b', 'Cả cục rã hết, chỉ còn lại bột nhão trắng', 'The whole lump falls apart into white paste', 'Như thế thì đá vôi chưa nung thả xuống nước cũng phải rã. Núi đá vôi gặp mưa có thế không?', 'Then raw limestone would fall apart in water too. Is that what rain does to limestone hills?'),
              opt('c', 'Cả cục vẫn cứng nguyên, nước không nóng lên', 'The whole lump stays hard and the water stays cool', 'Phần ngoài đã đủ nóng để thành chất khác. Chất ấy gặp nước thì sao?', 'The outside got hot enough to become a new substance. What does that do in water?'),
              opt('d', 'Lõi rã thành bột nhão, vỏ ngoài vẫn còn cứng', 'The core turns to paste, the outside stays hard', 'Con nghĩ xem khi nung, phần nào nóng lên trước.', 'Think which part gets hot first in a kiln.')
            ],
            explain: b('Vỏ ngoài: CaO + H₂O → Ca(OH)₂, toả nhiều nhiệt. Lõi CaCO₃ hầu như không tan. Thợ phải đeo kính, găng và đứng xa vì vôi nóng bắn ra gây bỏng.', 'Outside: CaO + H₂O → Ca(OH)₂, giving off a lot of heat. The CaCO₃ core hardly dissolves. Workers need goggles, gloves and distance, as hot lime can splash and burn.')
          },
          {
            id: 'c9er-p4', type: 'mcq', kind: 'compute',
            prompt: b('Một lò nung hết 50 tấn CaCO₃ theo phản ứng CaCO₃ → CaO + CO₂. Bao nhiêu tấn CO₂ bay ra? (Ca = 40, C = 12, O = 16)', 'A kiln fully converts 50 tonnes of CaCO₃: CaCO₃ → CaO + CO₂. How many tonnes of CO₂ come out? (Ca = 40, C = 12, O = 16)'),
            options: [
              opt('a', '22 tấn', '22 tonnes', 'Đúng. Tỉ lệ khối lượng CO₂ và CaCO₃ là 44 : 100.', 'Right. The mass ratio of CO₂ to CaCO₃ is 44 : 100.', true),
              opt('b', '28 tấn', '28 tonnes', 'Đó là khối lượng chất rắn nằm lại trong lò.', 'That is the mass of the solid left in the kiln.'),
              opt('c', '25 tấn', '25 tonnes', 'Con chia đôi khối lượng. Một mol CaO và một mol CO₂ có nặng bằng nhau không?', 'You split the mass in half. Do one mole of CaO and one mole of CO₂ weigh the same?'),
              opt('d', '50 tấn', '50 tonnes', 'Nếu cả 50 tấn bay đi thì trong lò còn lại gì?', 'If all 50 tonnes flew away, what would be left in the kiln?')
            ],
            explain: b('100 g CaCO₃ cho 56 g CaO và 44 g CO₂. Vậy 50 tấn cho 50 · 44 : 100 = 22 tấn CO₂. Đó là chưa kể CO₂ từ than đốt lò.', '100 g of CaCO₃ gives 56 g of CaO and 44 g of CO₂. So 50 tonnes give 50 · 44 : 100 = 22 tonnes of CO₂, not counting the fuel that heats the kiln.')
          },
          {
            id: 'c9er-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picHeat, alt: b('Thanh nhiệt của 1 mol C ngắn hơn thanh nhiệt của 1 mol CH₄; mỗi bên sinh một phân tử CO₂', 'The heat bar for 1 mol of C is shorter than the one for 1 mol of CH₄; each side makes one CO₂') },
            prompt: b('Khí thiên nhiên chủ yếu là CH₄. Cháy hết, 1 mol C toả khoảng 394 kJ, 1 mol CH₄ toả khoảng 890 kJ, đều sinh 1 mol CO₂. Cần cùng một lượng nhiệt thì đốt thứ nào thải nhiều CO₂ hơn?', 'Natural gas is mostly CH₄. Burned fully, 1 mol of C gives about 394 kJ and 1 mol of CH₄ about 890 kJ, each making 1 mol of CO₂. For the same heat, which gives off more CO₂?'),
            options: [
              opt('a', 'Than, lượng CO₂ gấp hơn hai lần', 'Coal, more than twice as much CO₂', 'Đúng. Phải đốt nhiều mol C hơn mới đủ nhiệt.', 'Right. More moles of C must burn to give enough heat.', true),
              opt('b', 'Khí, lượng CO₂ gấp hơn hai lần', 'Gas, more than twice as much CO₂', 'Con thử tính để có 890 kJ thì cần bao nhiêu mol C.', 'Try working out how many moles of C give 890 kJ.'),
              opt('c', 'Hai thứ thải lượng CO₂ bằng nhau', 'Both give off the same amount of CO₂', 'Bằng nhau khi số mol bằng nhau. Ở đây thứ phải bằng nhau là nhiệt.', 'That holds for equal moles. Here it is the heat that must be equal.'),
              opt('d', 'Than, nhưng chỉ hơn vài phần trăm', 'Coal, but only by a few per cent', 'Con so độ dài hai thanh nhiệt. Chúng chênh nhau ít hay nhiều?', 'Compare the two heat bars. Is the difference small or large?')
            ],
            explain: b('890 : 394 ≈ 2,3. Muốn có 890 kJ phải đốt khoảng 2,3 mol C, thải 2,3 mol CO₂, còn CH₄ chỉ thải 1 mol. Khí vẫn là nhiên liệu hoá thạch, nên về lâu dài cần điện gió, điện mặt trời.', '890 : 394 ≈ 2.3. To get 890 kJ, about 2.3 mol of C must burn, giving 2.3 mol of CO₂, against 1 mol from CH₄. Gas is still a fossil fuel, so in the long run we need wind and solar power.')
          },
          {
            id: 'c9er-p6', type: 'mcq', kind: 'explain',
            prompt: b('Bốn nhà đun bếp bằng bốn thứ khác nhau. Nhà nào lấy carbon nằm sâu dưới đất hàng triệu năm đưa thêm vào không khí?', 'Four homes cook with four different fuels. Which one adds carbon to the air that lay deep underground for millions of years?'),
            options: [
              opt('a', 'Nhà dùng bình gas làm từ dầu mỏ', 'The home using bottled gas from crude oil', 'Đúng. Gas ấy đi lên từ lòng đất cùng dầu mỏ.', 'Right. That gas came up out of the ground with oil.', true),
              opt('b', 'Nhà dùng biogas ủ từ phân lợn', 'The home using biogas from pig manure', 'Con lần ngược lại: phân lợn từ thức ăn, thức ăn từ cây nào, lớn lên khi nào?', 'Trace it back: manure comes from feed, and feed from plants. When did those plants grow?'),
              opt('c', 'Nhà dùng củi chặt trong vườn nhà', 'The home using firewood from its garden', 'Cây trong vườn mới lấy carbon ấy từ không khí mấy năm nay thôi.', 'The garden trees took that carbon from the air only a few years ago.'),
              opt('d', 'Nhà dùng rơm khô sau vụ gặt', 'The home using dry straw after harvest', 'Lúa mới lớn trong vài tháng thì carbon của nó cũ đến đâu?', 'Rice grows in a few months, so how old can its carbon be?')
            ],
            explain: b('Bốn bếp đều thải CO₂. Carbon trong củi, rơm, biogas vừa được cây lấy từ không khí. Carbon trong gas thì cũ, nay mới bay lên. Khói củi rơm vẫn hại phổi, bếp cần thoáng.', 'All four stoves give off CO₂. Plants took the carbon in wood, straw and biogas from the air recently. The carbon in bottled gas is old and only now goes up. Wood and straw smoke still harms lungs, so air the kitchen well.')
          }
        ]
      },

      apply: {
        intro: b('Giờ con dùng những điều vừa học để chọn và quyết định.', 'Now use what you have learned to choose and decide.'),
        mission: b('Con tìm trong nhà 3 món: một món gốm, một món thuỷ tinh, một chỗ có xi măng. Ghi xem mỗi món làm từ loại đá, đất hay cát nào. Rồi con chọn một cách bớt điện, thử một tuần và so số kWh trên công tơ hay hoá đơn (nhờ người lớn đọc giúp, không chạm vào công tơ).', 'Find 3 things at home: one of pottery, one of glass and one place with cement. Write down which rock, clay or sand each one came from. Then choose one way to save electricity, try it for a week and compare the kWh on the meter or bill (ask an adult to read it; do not touch the meter).'),
        questions: [
          {
            id: 'c9er-a1', type: 'mcq', kind: 'real-world',
            prompt: b('Giả sử dùng 1 kWh điện thải 0,6 kg CO₂, dùng 1 lít xăng thải 2,3 kg CO₂. Nhà Lan chỉ kịp làm một việc trong tháng này. Việc nào bớt được nhiều CO₂ nhất?', 'Suppose 1 kWh of electricity means 0.6 kg of CO₂ and 1 litre of petrol means 2.3 kg. Lan’s family has time for only one change this month. Which cuts the most CO₂?'),
            options: [
              opt('a', 'Bớt 40 kWh nhờ tắt bình nóng lạnh đúng lúc', 'Save 40 kWh by switching the water heater off in time', 'Đúng. 40 · 0,6 = 24 kg, lớn nhất trong bốn việc.', 'Right. 40 · 0.6 = 24 kg, the largest of the four.', true),
              opt('b', 'Bớt 8 lít xăng nhờ đi làm bằng xe buýt', 'Save 8 litres of petrol by taking the bus to work', 'Mỗi lít xăng thải nhiều hơn mỗi kWh thật, nhưng con đã nhân với số lít chưa?', 'A litre of petrol does give off more than a kWh, but did you multiply by the number of litres?'),
              opt('c', 'Bớt 15 kWh nhờ thay bóng đèn cũ bằng đèn LED', 'Save 15 kWh by changing old bulbs to LED lamps', 'Thay đèn thì dễ, nhưng con tính số kg CO₂ rồi so với các việc kia nhé.', 'Changing bulbs is easy, but work out the kg of CO₂ and compare it with the others.'),
              opt('d', 'Bớt 3 lít xăng nhờ đi chợ bằng xe đạp', 'Save 3 litres of petrol by cycling to the market', 'Việc này tốt cho sức khoẻ, nhưng con thử nhân 3 với 2,3 rồi so.', 'It is healthy, but try 3 times 2.3 and compare.')
            ],
            explain: b('Bốn việc bớt lần lượt 24; 18,4; 9 và 6,9 kg CO₂. Phải nhân lượng dùng với lượng thải của mỗi đơn vị rồi mới so được. Làm được cả bốn thì càng tốt.', 'The four changes save 24, 18.4, 9 and 6.9 kg of CO₂. Multiply the amount used by the CO₂ of each unit, then compare. Doing all four is better still.')
          },
          {
            id: 'c9er-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picCups, alt: b('Cốc 1 có viên đá nổi trong nước; cốc 2 có viên đá nằm trên hòn sỏi cao hơn mặt nước; vạch đỏ ghi mực nước lúc đầu', 'Cup 1 has ice floating in water; cup 2 has ice on a stone above the water; red marks show the starting level') },
            prompt: b('Cốc 1 có đá nổi trong nước, cốc 2 có đá nằm trên hòn sỏi nhô khỏi nước. Đá tan hết, chỉ nước cốc 2 dâng rõ. Vậy băng ở đâu tan thì mực nước biển dâng nhiều?', 'Cup 1 has floating ice; cup 2 has ice on a stone above the water. When the ice melts, only the water in cup 2 clearly rises. So which melting ice raises the sea a lot?'),
            options: [
              opt('a', 'Băng phủ trên đất liền Greenland', 'Ice covering the land of Greenland', 'Đúng. Nó giống viên đá nằm trên hòn sỏi.', 'Right. It is like the ice on the stone.', true),
              opt('b', 'Băng trôi trên biển Bắc Cực', 'Ice floating on the Arctic Ocean', 'Băng ấy giống viên đá ở cốc nào? Nước cốc đó có dâng rõ không?', 'Which cup is that like? Did the water there clearly rise?'),
              opt('c', 'Cả hai loại băng đều dâng như nhau', 'Both kinds of ice raise it equally', 'Nếu thế thì mực nước hai cốc phải thay đổi như nhau.', 'Then the water would have changed equally in both cups.'),
              opt('d', 'Không loại băng nào làm biển dâng', 'Neither kind of ice raises the sea', 'Con xem lại cốc 2 sau khi đá tan.', 'Look again at cup 2 after the ice has melted.')
            ],
            explain: b('Băng nổi đã chiếm sẵn chỗ trong nước. Băng trên đất liền tan thì đổ thêm nước vào biển. Nước biển ấm còn nở ra. Vì vậy vùng thấp như Đồng bằng sông Cửu Long dễ bị ngập và nhiễm mặn.', 'Floating ice already takes up room in the water. Melting land ice adds new water to the sea. Warm sea water also expands. That is why low land like the Mekong Delta is at risk of flooding and salty water.')
          },
          {
            id: 'c9er-a3', type: 'open', kind: 'explain',
            prompt: b('Một công ty xin mở mỏ đá vôi và lò nung vôi ở xã con. Con hãy ghi một lợi ích, hai tác hại và hai điều kiện con muốn công ty phải làm.', 'A company asks to open a limestone quarry and a lime kiln in your village. Write one benefit, two harms and two conditions you want the company to meet.'),
            points: [
              b('Một lợi ích: có việc làm, có vôi và đá để xây dựng, khử chua đất.', 'One benefit: jobs, or lime and stone for building and for acidic soil.'),
              b('Hai tác hại: mất núi và cây, bụi, tiếng nổ, nước bẩn, lò thải CO₂.', 'Two harms: lost hills and trees, dust, blasting noise, dirty water, CO₂ from the kiln.'),
              b('Hai điều kiện khớp với tác hại đã nêu, như lọc bụi, trồng lại cây, giới hạn chỗ đào.', 'Two conditions that match the harms, such as filtering dust, replanting trees, limiting the area dug.')
            ],
            model: b('Mỏ cho người trong xã việc làm và có đá, vôi để xây nhà. Nhưng nổ mìn làm mất núi, bụi bay vào nhà, và lò nung thải nhiều CO₂. Con đồng ý nếu công ty chỉ đào trong khu được phép, phun nước và lọc bụi, trồng lại cây ở chỗ đã đào xong. Mỗi tháng công ty báo kết quả đo bụi cho xã.', 'The quarry gives villagers jobs, stone and lime for building. But blasting destroys hills, dust gets into homes and the kiln gives off a lot of CO₂. I agree if the company digs only in the permitted area, sprays water and filters dust, and replants trees where digging is finished. I also want the village to see monthly dust measurements.'),
            explain: b('Một góp ý tốt nhìn cả hai mặt, và mỗi điều kiện phải chữa đúng một tác hại đã nêu.', 'Good advice looks at both sides, and each condition should deal with one of the harms you named.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'c9er-r1', front: b('Hai nguyên tố nhiều nhất trong vỏ Trái Đất?', 'Two most abundant elements in Earth’s crust?'), back: b('Oxygen (46,10%) và silicon (28,20%), tiếp theo là Al (8,23%), Fe (5,63%).', 'Oxygen (46.10%) and silicon (28.20%), followed by Al (8.23%) and Fe (5.63%).') },
          { id: 'c9er-r2', front: b('Thành phần chính của đá vôi và phản ứng nung vôi?', 'Main component of limestone, and what happens in a lime kiln?'), back: b('Calcium carbonate (CaCO₃). Nung nóng: CaCO₃ → CaO + CO₂.', 'Calcium carbonate (CaCO₃). Heated strongly: CaCO₃ → CaO + CO₂.') },
          { id: 'c9er-r3', front: b('Ba ngành chính của công nghiệp silicate?', 'Three main branches of the silicate industry?'), back: b('Sản xuất đồ gốm (gạch ngói, sứ), thuỷ tinh và xi măng.', 'Ceramics (bricks, porcelain), glass, and cement production.') },
          { id: 'c9er-r4', front: b('Nguyên liệu sản xuất thuỷ tinh thường và xi măng?', 'Raw materials for ordinary glass and cement?'), back: b('Thuỷ tinh: cát trắng, đá vôi, soda (Na₂CO₃). Xi măng: đá vôi, đất sét, ít quặng sắt nung thành clinker, rồi nghiền với khoảng 5% thạch cao.', 'Glass: white sand, limestone, soda (Na₂CO₃). Cement: limestone, clay and a little iron ore fired into clinker, then ground with about 5% gypsum.') },
          { id: 'c9er-r5', front: b('Con người thải thêm hai khí nhà kính chính nào làm Trái Đất ấm lên?', 'Which two main greenhouse gases do people add, warming Earth?'), back: b('Carbon dioxide (CO₂) và methane (CH₄).', 'Carbon dioxide (CO₂) and methane (CH₄).') },
          { id: 'c9er-r6', front: b('Quá trình nào hấp thụ và phát thải CO₂ trong chu trình carbon?', 'What absorbs and releases CO₂ in the carbon cycle?'), back: b('Hấp thụ: quang hợp của cây xanh, hoà tan vào nước biển. Phát thải: hô hấp, đốt nhiên liệu hoá thạch, nung đá vôi, cháy rừng, núi lửa.', 'Absorb: photosynthesis, dissolving in the sea. Release: respiration, burning fossil fuels, heating limestone, wildfires, volcanoes.') }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hoá học vỏ Trái Đất', en: 'Chemistry of the Earth’s crust' }, url: 'https://www.youtube.com/watch?v=GI00IWjtZpQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đá vôi, công nghiệp silicate', en: 'Limestone and silicates' }, url: 'https://www.youtube.com/watch?v=TChnf6kYXZ0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Nhiên liệu hoá thạch, nguồn carbon', en: 'Fossil fuels and carbon' }, url: 'https://www.youtube.com/watch?v=if0iI-N8VFo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem giải thích chu trình carbon (EN)', en: 'Carbon cycle explained (EN)' }, url: 'https://www.youtube.com/results?search_query=carbon%20cycle%20photosynthesis%20fossil%20fuels%20global%20warming%20explained' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem quy trình làm thuỷ tinh và xi măng (EN)', en: 'Glass and cement making chemistry (EN)' }, url: 'https://www.youtube.com/results?search_query=how%20glass%20and%20cement%20are%20made%20limestone%20silica%20chemistry' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
