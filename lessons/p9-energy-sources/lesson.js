/* p9-energy-sources, v2: energy flow on Earth, fossil and renewable energy, efficient use.
 * Sources (read 2026-12-25; own drawings, no text or picture copied):
 * - Our World in Data, "Electricity generation by source", data by Ember (2026) and others, year 2025, TWh:
 *   https://ourworldindata.org/grapher/electricity-prod-source-stacked
 *   World: coal 10471.53, gas 6921.14, oil 841.62, nuclear 2811.57, hydro 4434.97, wind 2713.14, solar 2778.64, bioenergy 710.41, other 89.33.
 *   Viet Nam: coal 149.24, gas 19.34, oil 0.62, hydro 102.35, wind 14.37, solar 23.04, bioenergy 1.03.
 * - Nhan Dan newspaper, 29/12/2025, installed capacity of Viet Nam at the end of 2025 (about 87 600 MW without imports): wind, solar, biomass and others
 *   24 453 MW = 27.9%, coal 32.1%, hydro 28.1%: https://nhandan.vn/post-933828.html
 *   So 28% of the capacity and (14.37 + 23.04 + 1.03) / 309.99 = 12% of the electricity. Part of the rooftop solar used at home may be missing from the data.
 * - IPCC AR5 WGIII (2014), Annex III, table A.III.2, lifecycle emissions, medians in g CO2-eq/kWh: coal 820, utility solar 48, hydro 24 (from 1 to 2200:
 *   some reservoirs give off much methane), onshore wind 11: https://www.ipcc.ch/site/assets/uploads/2018/02/ipcc_wg3_ar5_annex-iii.pdf
 * - U.S. EIA, solar, wind, hydropower and the environment; tides come from the pull of the Moon and Sun and the turning Earth:
 *   https://www.eia.gov/energyexplained/solar/solar-energy-and-the-environment.php (also wind/wind-energy-…, hydropower/hydropower-…, hydropower/tidal-power.php)
 * - Tran T. Tung, Nguyen Q. Chien, International Marine Energy Journal 6(1), 2023, wave power off Phu Yen: most in December (29.0 kW/m), low from May to
 *   August, NE monsoon (October to February) mean 18.2 kW/m, other months 2.44 kW/m: https://tethys-engineering.pnnl.gov/sites/default/files/publications/Tung_2023.pdf
 * - VnExpress International and Tuoi Tre News, June 2023: 11 northern hydropower plants stopped for lack of water, Son La reservoir below its dead level (search
 *   summary only): https://e.vnexpress.net/news/business/economy/11-hydropower-plants-shut-down-due-to-water-shortage-4615445.html
 * - IRENA, Renewable Power Generation Costs in 2024 (search summary only): the cost of building large solar plants fell 87% from 2010 to 2024, so the lesson does not say that
 *   panels are expensive or that fossil fuel is always cheap: https://www.irena.org/Publications/2025/Jun/Renewable-Power-Generation-Costs-in-2024
 * Assumed numbers ("giả sử" in the text): the oil fields of p2, the dams of p3, the turbines of p4, the classes of p6, all places of the game.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', LINE = '#334155', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function L(x, y, vi, en, fill, anchor) { return T(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function N(x, y, s, fill, anchor) { return L(x, y, s, s, fill, anchor); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function rect(x, y, w, h, fill, line, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2.5"' : '') + '/>'; }
  function path(d, line, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (line ? ' stroke="' + line + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>'; }
  function dot(x, y, r, fill, line) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2.5"' : '') + '/>'; }
  function ray(a, r) { return r1(r * Math.cos(a * Math.PI / 180)) + ',' + r1(-r * Math.sin(a * Math.PI / 180)); }

  /* ---------- Small pictures, each inside a box of 60 x 60 around (0, 0); the game uses them too ---------- */
  function fan(cy, r, hub) { return [90, 210, 330].map(function (a) { var p = ray(a, r).split(','); return path('M0,' + cy + ' L' + p[0] + ',' + r1(+p[1] + cy), BLUE, 5); }).join('') + dot(0, cy, hub || 4, INK); }
  function flame(k) { return path('M0,' + (-22 * k) + ' C' + 16 * k + ',' + (-4 * k) + ' ' + 14 * k + ',' + 14 * k + ' 0,' + 14 * k + ' C' + (-14 * k) + ',' + 14 * k + ' ' + (-16 * k) + ',' + (-4 * k) + ' 0,' + (-22 * k) + ' Z', '#c2410c', 2.5, '#fb923c'); }
  function leafTree(x, y, k) { return path('M' + x + ',' + (y + 14 * k) + ' V' + (y + 28 * k), '#78350f', 5 * k) + dot(x, y, 15 * k, '#86efac', GREEN); }
  var ART = {
    sun: function () { var d = ''; for (var a = 0; a < 360; a += 45) d += 'M' + ray(a, 20) + ' L' + ray(a, 28) + ' '; return dot(0, 0, 14, '#facc15', AMBER) + path(d.trim(), AMBER, 3); },
    moon: function () { return path('M8,-24 A24,24 0 1 0 8,24 A30,30 0 0 1 8,-24 Z', LINE, 2.5, '#e2e8f0'); },
    core: function () { return dot(0, 0, 27, '#a8a29e', LINE) + dot(0, 0, 18, '#fb923c') + dot(0, 0, 8, '#fde047'); },
    wind: function () { return path('M-26,-10 H10 Q22,-10 20,-20 Q14,-28 8,-20 M-26,2 H24 M-26,14 H6 Q18,14 16,24 Q10,30 4,23', '#0369a1', 4); },
    turbine: function () { return path('M0,-8 V28', LINE, 5) + fan(-8, 20); },
    land: function () { return rect(-28, 0, 28, 20, '#fdba74', AMBER) + rect(0, 6, 28, 14, '#bae6fd', BLUE) + path('M-20,-6 V-24 M-24,-19 L-20,-25 L-16,-19 M-8,-6 V-24 M-12,-19 L-8,-25 L-4,-19', RED, 3); },
    tide: function () { return path('M-28,18 V4 Q-14,-12 0,4 Q14,20 28,4 V18 Z', BLUE, 3, '#bae6fd') + path('M0,-10 V-28 M-6,-21 L0,-28 L6,-21', BLUE, 4); },
    wave: function () { return path('M-28,18 V4 Q-18,-20 -4,4 Q8,-20 28,4 V18 Z', BLUE, 3, '#bae6fd'); },
    boil: function () { return rect(-22, 4, 44, 22, '#bae6fd', BLUE, 4) + path('M-12,-4 Q-18,-12 -12,-17 Q-6,-22 -12,-28 M0,-4 Q-6,-12 0,-17 Q6,-22 0,-28 M12,-4 Q6,-12 12,-17 Q18,-22 12,-28', LINE, 3); },
    wheel: function () { var d = ''; for (var a = 0; a < 360; a += 45) d += 'M' + ray(a, 6) + ' L' + ray(a + 12, 23) + ' '; return dot(0, 0, 25, '#e2e8f0', LINE) + path(d.trim(), LINE, 4) + dot(0, 0, 5, INK); },
    bulb: function () { return dot(0, -6, 17, '#fef08a', AMBER) + rect(-8, 12, 16, 12, '#cbd5e1', LINE, 2) + path('M-5,8 V-4 L0,2 L5,-4 V8', AMBER, 2.5); },
    grass: function () { return path('M-26,22 H26', '#78350f', 4) + path('M-18,20 Q-22,2 -26,-6 M-14,20 Q-14,-6 -10,-18 M-2,20 Q-4,-2 -8,-8 M4,20 Q4,-10 10,-24 M16,20 Q16,0 24,-8', GREEN, 5); },
    buffalo: function () { return '<ellipse cx="-4" cy="2" rx="19" ry="12" fill="#57534e"/>' + path('M-16,10 V24 M-8,12 V24 M4,12 V24 M10,10 V24', '#57534e', 5) + dot(18, -4, 8, '#57534e') + path('M14,-11 Q8,-22 16,-24 M22,-11 Q30,-20 22,-25', LINE, 3) + path('M-22,-2 Q-29,6 -26,14', '#57534e', 3); },
    cart: function () { return rect(-24, -14, 44, 20, '#fcd34d', AMBER, 3) + path('M20,-2 H29', LINE, 4) + dot(-12, 14, 10, '#ffffff', LINE) + dot(12, 14, 10, '#ffffff', LINE); },
    atom: function () { var s = ''; [[-7, -6], [6, -8], [0, 4], [-10, 6], [11, 5], [2, -16], [-2, 15]].forEach(function (p, i) { s += dot(p[0], p[1], 7, i % 2 ? '#fca5a5' : '#cbd5e1', LINE); }); return s + path('M20,-18 L28,-26 M22,14 L29,20 M-20,-14 L-28,-20', RED, 3.5); },
    forest: function () { return leafTree(-15, -4, 0.9) + leafTree(14, -6, 1) + path('M-28,24 H28', '#78350f', 4); },
    layers: function () { return rect(-28, -26, 56, 18, '#d6c7a8', '#8a7650') + rect(-28, -8, 56, 16, '#b8a27c', '#8a7650') + rect(-28, 8, 56, 16, '#44403c', '#292524') + path('M0,-24 V2 M-6,-4 L0,3 L6,-4', RED, 4); },
    coal: function () { return path('M-26,20 L-20,2 L-8,-2 L-4,-16 L12,-14 L16,0 L26,6 L28,20 Z', '#0f172a', 2.5, '#44403c') + path('M-14,8 L-6,12 M4,-6 L8,2 M12,10 L18,12', '#a8a29e', 2.5); },
    flame: function () { return flame(1.25); },
    drops: function () { return path('M-12,-24 Q2,-2 -12,4 Q-26,-2 -12,-24 Z M12,-8 Q26,14 12,22 Q-2,14 12,-8 Z', BLUE, 2.5, '#93c5fd'); },
    panel: function () { return path('M-24,14 L-14,-16 H26 L16,14 Z', INK, 2.5, '#60a5fa') + path('M-19,-1 H21 M-1,-16 L-11,14 M13,-16 L3,14', '#dbeafe', 2) + path('M-4,14 V25 M-14,25 H6', LINE, 4); },
    house: function () { return rect(-18, -4, 36, 28, '#fef3c7', LINE) + path('M-26,-2 L0,-24 L26,-2 Z', LINE, 2.5, '#fca5a5') + rect(-5, 8, 10, 16, '#a16207'); }
  };
  function art(name, x, y, k) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (k && k !== 1 ? ' scale(' + k + ')' : '') + '">' + ART[name]() + '</g>'; }
  KL.models = KL.models || {};
  KL.models['p9-energy-sources/art'] = art;

  /* ---------- Hook: three jobs in one home ---------- */
  function shirt(x, y) { return path('M' + (x - 26) + ',' + y + ' l14,-10 q12,10 24,0 l14,10 l-10,14 l-6,-4 v34 h-20 v-34 l-6,4 Z', BLUE, 2.5, '#bfdbfe'); }
  function figHook() {
    return card(art('house', 200, 34, 0.9) + rect(12, 74, 118, 100, '#ffffff', '#94a3b8', 10) + rect(141, 74, 118, 100, '#ffffff', '#94a3b8', 10) + rect(270, 74, 118, 100, '#ffffff', '#94a3b8', 10) +
      rect(44, 92, 54, 30, '#cbd5e1', LINE, 5) + path('M38,100 H44 M98,100 H104 M44,92 H98', LINE, 4) + '<g transform="translate(71 146)">' + flame(0.8) + '</g>' + path('M46,162 H96', LINE, 4) +
      dot(200, 112, 30, '#f1f5f9', LINE) + '<g transform="translate(200 112)">' + fan(0, 22, 5) + '</g>' + path('M200,142 V162 M180,164 H220', LINE, 5) +
      path('M276,92 H382', LINE, 3) + shirt(329, 108) +
      L(71, 202, 'Bếp gas', 'Gas stove') + L(200, 202, 'Quạt điện', 'Fan') + L(329, 202, 'Phơi áo', 'Drying'), 232);
  }

  /* ---------- Chain A: sunlight on the move ---------- */
  function figWind() {
    return card(art('sun', 60, 46, 1.2) + rect(0, 150, 190, 84, '#fdba74') + rect(190, 162, 210, 72, '#bae6fd') + arrow(80, 140, 80, 98, RED) + arrow(130, 140, 130, 98, RED) + arrow(352, 120, 196, 120, '#0369a1') + arrow(150, 50, 290, 50, '#64748b') +
      path('M200,162 Q216,146 232,162 Q248,178 264,162 Q280,146 296,162 Q312,178 328,162 Q344,146 360,162 Q376,178 392,162', BLUE, 4) + L(276, 84, 'gió', 'wind', '#0369a1') + L(92, 182, 'đất nóng', 'hot land') + L(296, 198, 'biển có sóng', 'sea and waves', BLUE), 234);
  }
  function figRiver() {
    return card(art('sun', 356, 44, 1.1) + rect(236, 176, 164, 44, '#bae6fd') + path('M0,220 V92 L52,62 L104,96 L150,150 L236,184 V220 Z', '#4d7c0f', 3, '#bef264') + path('M62,76 Q92,112 128,136 Q164,160 240,190', BLUE, 8) +
      arrow(274, 166, 274, 92, RED) + dot(150, 48, 20, '#e2e8f0') + dot(176, 38, 24, '#e2e8f0') + dot(204, 50, 19, '#e2e8f0') + arrow(280, 48, 236, 48, '#64748b') + path('M150,78 l-6,14 M172,78 l-6,14 M194,78 l-6,14', BLUE, 4) + L(338, 136, 'bốc hơi', 'rises', RED) + L(70, 176, 'sông', 'river', BLUE) + L(66, 34, 'mưa', 'rain', BLUE), 222);
  }
  function figLiving() {
    return card(art('sun', 44, 60, 1.1) + arrow(80, 60, 122, 60, AMBER) + art('grass', 164, 58, 1.2) + arrow(206, 60, 250, 60, AMBER) + art('buffalo', 300, 58, 1.4) + path('M312,104 Q240,140 172,104 M182,102 L170,102 L176,114', '#64748b', 4) + L(240, 152, 'CO₂ và nước trở về cây', 'CO₂ and water go back', '#475569') + L(200, 204, 'nhiệt toả đi, không về', 'heat leaves for good', RED), 238);
  }
  function figCoal() {
    return card(art('forest', 58, 64, 1.3) + arrow(102, 64, 142, 64) + art('layers', 184, 62, 1.2) + arrow(226, 64, 266, 64) + art('coal', 316, 62, 1.3) + L(60, 134, 'rừng cổ', 'forest') + L(186, 134, 'bị vùi', 'buried') + L(318, 134, 'than', 'coal') + path('M30,176 H362 M352,168 L364,176 L352,184', AMBER, 4) + L(200, 208, 'hàng triệu năm', 'millions of years', AMBER), 240);
  }
  function figOther() {
    function row(i, a, vi, en, vi2, en2) { var y = 12 + 68 * i; return rect(12, y, 376, 60, '#ffffff', '#94a3b8', 10) + art(a, 46, y + 30, 0.86) + L(84, y + 25, vi, en, INK, 'start') + L(240, y + 25, vi2, en2, AMBER, 'start'); }
    return card(row(0, 'core', 'Địa nhiệt', 'Geothermal', 'lòng đất', 'inside Earth') + row(1, 'moon', 'Thuỷ triều', 'Tides', 'Mặt Trăng', 'the Moon') + row(2, 'atom', 'Hạt nhân', 'Nuclear', 'urani', 'uranium'), 220);
  }

  /* ---------- Chain B: fossil fuels ---------- */
  function figStore() {
    return card(art('coal', 60, 56, 1.4) + rect(118, 24, 60, 62, '#d6d3d1', LINE, 6) + path('M118,44 H178 M118,66 H178', LINE, 3) + rect(200, 34, 74, 52, '#fecaca', LINE, 24) + arrow(282, 60, 308, 60) + art('bulb', 342, 60, 1.2) +
      L(60, 126, 'than', 'coal') + L(148, 126, 'dầu', 'oil') + L(237, 126, 'khí', 'gas') + L(342, 126, 'lúc cần', 'on call', AMBER), 158);
  }
  /* 3.45 px for 1%; shares of the electricity made in 2025, from the TWh in the comment above */
  var MIX = { world: { fossil: 57, hydro: 14, other: 20, nuclear: 9 }, vn: { fossil: 55, hydro: 33, other: 12, nuclear: 0 } };
  var MIXFILL = { fossil: '#d6d3d1', hydro: '#93c5fd', other: '#86efac', nuclear: '#fca5a5' };
  function figMix() {
    function row(y, m) {
      var x = 28;
      return Object.keys(MIXFILL).map(function (k) { if (!m[k]) return ''; var s = rect(x, y, 3.45 * m[k], 46, MIXFILL[k], LINE, 0, 'mix ' + k) + (m[k] > 10 ? N(x + 1.725 * m[k], y + 31, String(m[k])) : ''); x += 3.45 * m[k]; return s; }).join('');
    }
    function key(x, y, k, vi, en) { return rect(x, y, 22, 22, MIXFILL[k], LINE, 3) + L(x + 32, y + 18, vi, en, INK, 'start'); }
    return card(L(200, 28, 'Thế giới, 2025 (%)', 'World, 2025 (%)') + row(58, MIX.world) + L(200, 134, 'Việt Nam, 2025 (%)', 'Viet Nam, 2025 (%)') + row(164, MIX.vn) +
      key(24, 226, 'fossil', 'hoá thạch', 'fossil') + key(200, 226, 'hydro', 'thuỷ điện', 'hydro') + key(24, 276, 'nuclear', 'hạt nhân', 'nuclear') + key(24, 326, 'other', 'gió, nắng, khác', 'wind, sun, other'), 380);
  }
  function figSmoke() {
    return card(rect(24, 130, 110, 74, '#cbd5e1', LINE) + rect(92, 70, 30, 60, '#a8a29e', LINE) + dot(118, 50, 15, '#d6d3d1') + dot(142, 40, 19, '#d6d3d1') + dot(170, 46, 15, '#d6d3d1') + '<g transform="translate(58 172)">' + flame(1) + '</g>' +
      arrow(192, 34, 224, 34) + N(260, 40, 'CO₂', RED) + L(284, 72, 'giữ nhiệt lại', 'traps heat', RED) + arrow(150, 150, 192, 150) + L(292, 134, 'bụi, SO₂, NO₂', 'dust, SO₂, NO₂', AMBER) + L(292, 192, 'hại phổi', 'harm lungs', AMBER), 222);
  }
  function figFast() {
    return card(rect(24, 64, 352, 30, '#d6c7a8', '#8a7650', 6) + L(200, 30, 'tạo thành', 'to form', INK) + art('layers', 60, 140, 0.9) + L(98, 146, 'hàng triệu năm', 'millions of years', AMBER, 'start') + path('M24,186 H376', '#94a3b8', 2) + rect(24, 206, 8, 30, '#fca5a5', RED) + L(48, 222, 'dùng: vài trăm năm', 'use: a few centuries', RED, 'start'), 264);
  }
  function figPrice() {
    function one(x, a, vi, en) { return a + L(x, 118, vi, en); }
    var rig = path('M36,84 L58,18 L80,84 M43,62 H73 M50,42 H66', LINE, 4), ship = path('M118,58 H214 L204,82 H128 Z', LINE, 3, '#fca5a5') + rect(136, 36, 48, 20, '#e2e8f0', LINE) + path('M110,90 H222', BLUE, 4), clean = path('M262,84 V36 H292 V84 Z', LINE, 3, '#d6d3d1') + path('M300,52 q12,-14 24,0 q12,14 24,0', GREEN, 4) + path('M304,72 q10,-10 20,0 q10,10 20,0', GREEN, 4);
    return card(one(58, rig, 'khoan', 'drilling') + one(166, ship, 'chở', 'shipping') + one(306, clean, 'xử lí, thuế', 'clean-up, tax') + arrow(200, 148, 200, 178) + rect(110, 188, 180, 60, '#fef3c7', AMBER, 8) + L(200, 214, 'giá bán', 'price', AMBER), 260);
  }

  /* ---------- Chain C: renewable energy ---------- */
  function figRenew() {
    function one(x, a, vi, en) { return art(a, x, 52, 1.2) + path('M' + (x - 24) + ',96 A34,34 0 0 0 ' + (x + 24) + ',96 M' + (x + 24) + ',108 V96 H' + (x + 12), GREEN, 4) + L(x, 144, vi, en); }
    return card(one(66, 'sun', 'nắng', 'sunlight') + one(200, 'wind', 'gió', 'wind') + one(334, 'drops', 'sông', 'rivers'), 178);
  }
  /* lifecycle g CO2-eq for 1 kWh, IPCC 2014 medians: 0.26 px for 1 g */
  function figLife() {
    function row(y, a, v, fill) { return art(a, 38, y + 22, 0.72) + rect(74, y, Math.max(2.8, 0.26 * v), 44, fill, LINE, 0, 'life') + N(74 + 0.26 * v + 16, y + 30, v + ' g', INK, 'start'); }
    return card(L(200, 28, 'CO₂ cho 1 kWh điện', 'CO₂ for 1 kWh') + row(62, 'coal', 820, '#a8a29e') + row(122, 'panel', 48, '#93c5fd') + row(182, 'turbine', 11, '#86efac'), 242);
  }
  function figWeather() {
    return card(rect(12, 12, 118, 110, '#1e293b', LINE, 10) + art('moon', 50, 46, 0.7) + art('panel', 84, 84, 0.9) + rect(141, 12, 118, 110, '#e0f2fe', LINE, 10) + art('turbine', 200, 68, 1.5) + rect(270, 12, 118, 110, '#fef3c7', LINE, 10) +
      path('M272,58 L300,52 L320,96 H386 M320,96 V120', '#78350f', 4) + path('M322,106 H384', BLUE, 5) + L(71, 152, 'đêm', 'night') + L(200, 152, 'lặng gió', 'no wind') + L(329, 152, 'hồ cạn', 'low water'), 186);
  }
  /* 3.3 px for 1%; class "cap" and "made" */
  function figCapacity() {
    function row(y, v, cls, vi, en) { return L(30, y, vi, en, INK, 'start') + rect(30, y + 30, 330, 42, '#ffffff', LINE) + rect(30, y + 30, 3.3 * v, 42, '#86efac', GREEN, 0, cls) + N(30 + 3.3 * v + 14, y + 59, '≈ ' + v + '%', GREEN, 'start'); }
    return card(row(30, 28, 'cap', 'Công suất đặt', 'Installed capacity') + row(136, 12, 'made', 'Điện làm ra cả năm', 'Electricity made'), 226);
  }
  function figHarm() {
    return card(rect(12, 60, 100, 62, '#bae6fd', BLUE) + path('M112,34 L136,122 H112 Z', LINE, 3, '#94a3b8') + path('M30,60 V42 M58,60 V46 M86,60 V44', '#78350f', 4) + dot(30, 38, 10, '#86efac', GREEN) + dot(58, 42, 9, '#86efac', GREEN) + dot(86, 40, 9, '#86efac', GREEN) +
      art('turbine', 210, 82, 1.4) + path('M150,40 q9,-10 14,0 q5,-10 14,0', INK, 4) + path('M276,58 h40 l-8,28 h-40 Z M326,66 h42 l-8,28 h-42 Z M296,92 h40 l-8,28 h-40 Z', INK, 2.5, '#60a5fa') + path('M286,62 l8,10 l-6,8 M340,70 l4,10 l-8,8', '#ffffff', 3) + L(72, 156, 'ngập đất', 'flooding') + L(206, 156, 'chim, dơi', 'birds') + L(326, 156, 'rác pin', 'old panels'), 188);
  }
  function figLid() {
    function pot(x, lid) {
      return rect(x - 44, 72, 88, 48, '#cbd5e1', LINE, 6) + path('M' + (x - 54) + ',88 h10 M' + (x + 44) + ',88 h10', LINE, 5) + (lid ? path('M' + (x - 48) + ',70 Q' + x + ',38 ' + (x + 48) + ',70 Z', LINE, 3, '#e2e8f0') + dot(x, 48, 5, INK) : path('M' + (x - 22) + ',62 q-8,-10 0,-20 q8,-10 0,-20 M' + x + ',62 q-8,-10 0,-20 q8,-10 0,-20 M' + (x + 22) + ',62 q-8,-10 0,-20 q8,-10 0,-20', RED, 4)) +
        (lid ? [-14, 14] : [-26, 0, 26]).map(function (d) { return '<g transform="translate(' + (x + d) + ' 146)">' + flame(0.8) + '</g>'; }).join('');
    }
    return card(pot(104, false) + pot(296, true) + L(104, 192, 'mở vung', 'lid off') + L(296, 192, 'đậy vung', 'lid on', GREEN), 226);
  }

  /* ---------- Summary: where each source starts ---------- */
  function figSummary() {
    function box(x, y, w, fill, line, vi, en) { return rect(x, y, w, 58, fill, line, 10) + L(x + w / 2, y + 25, vi, en); }
    return card(art('sun', 104, 40, 1.1) + arrow(74, 78, 74, 110, AMBER) + arrow(150, 66, 226, 110, AMBER) + box(12, 118, 162, '#e0f2fe', BLUE, 'gió, sông', 'wind, rivers') + box(206, 118, 182, '#dcfce7', GREEN, 'sinh vật', 'living things') +
      arrow(310, 184, 310, 226, LINE) + L(288, 202, 'triệu năm', 'long ages', AMBER, 'end') + box(206, 234, 182, '#e7e5e4', LINE, 'hoá thạch', 'fossil fuels') + box(12, 234, 162, '#fef3c7', AMBER, 'địa nhiệt', 'geothermal') + box(12, 302, 162, '#fef3c7', AMBER, 'thuỷ triều', 'tides') + box(206, 302, 182, '#fef3c7', AMBER, 'hạt nhân', 'nuclear') + L(278, 32, 'từ nắng', 'from sunlight', AMBER) + L(200, 390, 'Ô vàng: không từ nắng', 'Yellow: not sunlight', AMBER), 424);
  }

  /* ---------- Figure of p3: 1.2 px for 1 m of height, 0.6 px of arrow width for 1 m³/s ---------- */
  var DAMS = [{ n: 'A', h: 40, flow: 30 }, { n: 'B', h: 100, flow: 15 }];
  function figDams() {
    return card(DAMS.map(function (d, i) {
      var x = 12 + 194 * i, top = 172 - 1.2 * d.h;
      return N(x + 24, 34, d.n, BLUE) + rect(x, top, 66, 1.2 * d.h + 16, '#bae6fd', BLUE, 0, 'lake') + path('M' + (x + 66) + ',' + (top - 8) + ' H' + (x + 78) + ' L' + (x + 94) + ',188 H' + (x + 66) + ' Z', LINE, 2.5, '#94a3b8') + '<path class="flow" d="M' + (x + 96) + ',172 H' + (x + 118) + '" stroke="' + BLUE + '" stroke-width="' + 0.6 * d.flow + '" fill="none"/>' + art('wheel', x + 146, 172, 0.9) +
        path('M' + (x + 108) + ',' + top + ' V148 M' + (x + 102) + ',' + (top + 8) + ' L' + (x + 108) + ',' + top + ' L' + (x + 114) + ',' + (top + 8), RED, 3) + N(x + 118, 108, d.h + ' m', RED, 'start') + N(x + 90, 226, d.flow + ' m³/s', BLUE);
    }).join(''), 246);
  }

  KL.registerLesson({
    id: 'p9-energy-sources',
    version: 2,
    minutes: 25,
    summary: q(
      'Năng lượng ta dùng mỗi ngày bắt nguồn từ đâu, và mỗi nguồn điện được gì, mất gì?',
      'Where does the energy we use every day come from, and what are the gains and costs of each source?'
    ),
    terms: [
      { vi: 'vòng năng lượng', en: 'energy cycle' },
      { vi: 'năng lượng hoá thạch', en: 'fossil energy' },
      { vi: 'năng lượng tái tạo', en: 'renewable energy' },
      { vi: 'công suất đặt', en: 'installed capacity' },
      { vi: 'hiệu ứng nhà kính', en: 'greenhouse effect' },
      { vi: 'sử dụng hiệu quả năng lượng', en: 'energy efficiency' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Vòng năng lượng, năng lượng hoá thạch', en: 'Energy cycle and fossil energy' }, url: 'https://www.youtube.com/watch?v=eGqY5FXwsyI' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Năng lượng tái tạo', en: 'Renewable energy' }, url: 'https://www.youtube.com/watch?v=w4pK6406mfQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Năng lượng hoá thạch và môi trường', en: 'Fossil energy and the environment' }, url: 'https://www.youtube.com/watch?v=jvSYTd_iO0o' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('So sánh năng lượng tái tạo và hoá thạch (tiếng Anh)', 'Renewable vs fossil energy (English)'), url: search('renewable energy vs fossil fuels pros cons physics') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mặt Trời nuôi vòng năng lượng Trái Đất (tiếng Anh)', 'How the Sun drives Earth energy cycles (English)'), url: search('sun drives water cycle wind fossil fuels science') }
    ],
    steps: {
      hook: {
        scenario: q('Buổi trưa, nhà Mai nấu cơm bằng bếp gas. Quạt chạy bằng điện của một nhà máy thuỷ điện trên núi. Ngoài sân, quần áo phơi dưới nắng.', 'At noon, Mai’s family cooks rice on a gas stove. The fan runs on electricity from a hydropower plant in the mountains. Outside, clothes dry in the sun.'),
        figure: { svg: figHook(), alt: q('Ba việc trong một ngôi nhà: nấu trên bếp gas, bật quạt điện và phơi áo.', 'Three jobs in one home: cooking on gas, running an electric fan and drying clothes.') },
        prompt: q('Việc nào đang dùng năng lượng vốn đến từ Mặt Trời?', 'Which jobs use energy that first came from the Sun?'),
        options: [
          { text: q('Cả ba việc', 'All three jobs') },
          { text: q('Chỉ có phơi quần áo', 'Only drying the clothes') },
          { text: q('Phơi quần áo và chạy quạt', 'Drying the clothes and the fan') }
        ],
        answer: 0,
        reveal: q('Cả ba việc. Nắng làm nước bốc hơi, nước mưa rơi xuống núi rồi mới chảy qua nhà máy thuỷ điện. Gas lấy từ dầu khí, do xác sinh vật sống nhờ nắng từ hàng triệu năm trước để lại. Vậy có nguồn năng lượng nào không đến từ nắng không?', 'All three. Sunlight lifts water into the air, and rain falls on the mountains before it runs through the plant. The gas comes from living things that depended on sunlight millions of years ago. So is there any energy source that does not come from sunlight?')
      },

      explore: {
        intro: q('Con chọn trò, chọn một câu rồi đoán. Đoán xong mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu tiên. Số liệu của các nơi trong trò là giả sử.', 'Pick a game and a question, then guess. The result shows after your guess. Only the first guess of each question counts. The figures for the places in the game are made up.'),
        widget: 'p9-energy-sources/village-power',
        tasks: [
          { id: 'p9es-t1', auto: true, text: q('Trò **Tìm mắt xích:** đoán đúng ngay lần đầu ở 4 câu.', 'Game **Find the link:** guess right the first time in 4 questions.') },
          { id: 'p9es-t2', auto: true, text: q('Trò **Chọn nguồn điện:** đoán đúng ngay lần đầu ở 4 câu.', 'Game **Choose a source:** guess right the first time in 4 questions.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nắng đi những đường nào?', 'Which ways does sunlight go?'),
            items: [
              { svg: figWind(), alt: q('Nắng làm đất nóng hơn biển, khí nóng bay lên, gió từ biển thổi vào và tạo sóng.', 'Sunlight heats land more than sea; hot air rises, wind blows in from the sea and makes waves.'),
                text: q('Nắng làm nơi nóng, nơi mát. Không khí chuyển động giữa hai nơi thành gió, gió thổi trên biển thành sóng.', 'Sunlight makes some places hotter than others. Air moves between them as wind, and wind over the sea makes waves.') },
              { svg: figRiver(), alt: q('Nước biển bốc hơi thành mây, mưa xuống núi rồi chảy theo sông ra biển.', 'Sea water evaporates into clouds, rains on the mountains and runs back to the sea in rivers.'),
                text: q('Nắng làm nước bốc hơi thành mây. Mưa rơi xuống núi cao rồi chảy theo sông về biển.', 'Sunlight turns water into vapour and clouds. Rain falls on high mountains and runs to the sea in rivers.') },
              { svg: figLiving(), alt: q('Nắng tới cỏ, trâu ăn cỏ; CO₂ và nước trở về cây, còn nhiệt toả đi.', 'Sunlight reaches grass, a buffalo eats it; CO₂ and water return to plants while heat leaves.'),
                text: q('Cây quang hợp, cất năng lượng của nắng trong đường. Động vật ăn cây rồi hô hấp để lấy năng lượng ấy ra dùng.', 'Plants store the energy of sunlight in sugar by photosynthesis. Animals eat plants and use that energy through respiration.') },
              { svg: figCoal(), alt: q('Rừng cổ bị vùi dưới các lớp đất, sau hàng triệu năm thành than.', 'An old forest is buried under layers of ground and becomes coal after millions of years.'),
                text: q('Một phần xác sinh vật bị vùi sâu. Qua hàng triệu năm nóng và nén chặt, chúng thành than, dầu mỏ, khí thiên nhiên.', 'Some dead plants and tiny animals were buried deep. Millions of years of heat and pressure made them coal, oil and gas.') },
              { svg: figOther(), alt: q('Ba nguồn không từ nắng: địa nhiệt trong lòng đất, thuỷ triều do lực hút, hạt nhân urani.', 'Three sources not from sunlight: heat inside Earth, tides from gravity, uranium nuclei.'),
                text: q('Ba ngoại lệ: địa nhiệt trong lòng Trái Đất, thuỷ triều do Mặt Trăng và Mặt Trời hút, và năng lượng hạt nhân.', 'Three exceptions are heat inside the Earth, tides from the pull of the Moon and the Sun, and nuclear energy.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Gọi là vòng năng lượng, nhưng chỉ có nước và CO₂ đi vòng. Năng lượng toả dần thành nhiệt ra vũ trụ, nên Trái Đất luôn cần nắng mới.', 'We say energy cycle, but only water and CO₂ go round. The energy slowly leaves as heat into space, so Earth always needs new sunlight.') },
          {
            type: 'check',
            question: {
              id: 'p9es-c1',
              type: 'mcq',
              prompt: q('Giả sử nắng tới Trái Đất yếu hẳn đi trong mười năm. Nhà máy nào ít bị thiếu nguồn để phát điện nhất trong mười năm đó?', 'Suppose sunlight reaching Earth becomes much weaker for ten years. Which plant is least likely to run short of its source in those ten years?'),
              options: [
                { text: q('Nhà máy đốt than lấy từ mỏ', 'A plant burning coal from a mine'), correct: true, feedback: q('Năng lượng ấy đã được cất dưới đất từ rất lâu.', 'That energy was stored underground long ago.') },
                { text: q('Nhà máy thuỷ điện trên núi', 'A hydropower plant in the hills'), feedback: q('Nước trên núi từ đâu mà có? Nắng yếu đi thì mưa thế nào?', 'Where does mountain water come from? What happens to rain when sunlight is weak?') },
                { text: q('Trang trại gió ngoài khơi', 'A wind farm out at sea'), feedback: q('Con nhớ lại vì sao không khí chuyển động. Bớt nắng thì điều ấy còn mạnh không?', 'Think again about why air moves. Is that still strong with less sunlight?') },
                { text: q('Nhà máy đốt gỗ rừng trồng', 'A plant burning planted wood'), feedback: q('Rừng phải lớn lên mới có gỗ để đốt. Cây lớn nhờ gì?', 'The forest must grow before there is wood to burn. What does it need to grow?') }
              ],
              explain: q('Than cũng có gốc từ nắng, nhưng là nắng của hàng triệu năm trước. Mưa, gió và rừng trồng thì cần nắng của hôm nay.', 'Coal also began with sunlight, but the sunlight of millions of years ago. Rain, wind and planted forests need the sunlight of today.')
            }
          },
          {
            type: 'chain',
            title: q('Nhiên liệu hoá thạch được gì, mất gì?', 'Fossil fuels: what do we gain and lose?'),
            items: [
              { svg: figStore(), alt: q('Than, dầu, khí cất trong kho và bể, đem ra phát điện lúc cần.', 'Coal, oil and gas are kept in stores and tanks and used for power when needed.'),
                text: q('Than, dầu, khí chứa nhiều năng lượng, chở được, cất được. Cần điện lúc nào thì đốt lúc ấy.', 'Coal, oil and gas hold much energy and can be moved and stored. They can be burned whenever power is needed.') },
              { svg: figMix(), alt: q('Phần trăm điện năm 2025. Thế giới: hoá thạch 57, thuỷ điện 14, gió, nắng và nguồn khác 20, hạt nhân 9. Việt Nam: hoá thạch 55, thuỷ điện 33, gió, nắng và nguồn khác 12.', 'Share of electricity in 2025. World: fossil 57, hydro 14, wind, sun and other 20, nuclear 9. Viet Nam: fossil 55, hydro 33, wind, sun and other 12.'),
                text: q('Năm 2025, nhiên liệu hoá thạch vẫn làm ra hơn một nửa số điện của thế giới và của Việt Nam.', 'In 2025, fossil fuels still made more than half of the electricity of the world and of Viet Nam.') },
              { svg: figSmoke(), alt: q('Khói nhà máy có CO₂ giữ nhiệt, có bụi, SO₂ và NO₂ hại phổi.', 'Smoke from a plant has CO₂ that traps heat, and dust, SO₂ and NO₂ that harm the lungs.'),
                text: q('Khi cháy, chúng thải CO₂ làm Trái Đất nóng lên. Bụi, CO, SO₂ và NO₂ thì làm bẩn không khí, hại sức khoẻ.', 'Burning them gives off CO₂, which warms the Earth. Dust, CO, SO₂ and NO₂ make the air dirty and harm our health.') },
              { svg: figFast(), alt: q('Dải thời gian tạo thành rất dài, dải thời gian sử dụng rất ngắn.', 'A very long bar for forming and a very short bar for using.'),
                text: q('Thiên nhiên mất hàng triệu năm mới tạo ra, còn ta dùng rất nhanh. Các mỏ dễ lấy cạn trước.', 'Nature takes millions of years to make them, but we use them fast. The easy fields run out first.') },
              { svg: figPrice(), alt: q('Tiền khoan, chở, xử lí ô nhiễm và thuế góp vào giá bán.', 'Drilling, shipping, clean-up and tax add up to the price.'),
                text: q('Giá bán gồm tiền tìm mỏ, khoan, chở, xử lí ô nhiễm và thuế. Giá còn lên xuống theo người mua, người bán.', 'The price includes finding, drilling, shipping, clean-up and tax. It also moves with how much people buy and sell.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Bếp than, máy phát điện thải khí CO không mùi, gây chết người. Đừng dùng trong nhà. Đừng chạm dây điện, đừng nhìn thẳng Mặt Trời.', 'Coal stoves and generators give off CO, which has no smell and can kill. Never run them indoors. Do not touch power lines or look at the Sun.') },
          {
            type: 'chain',
            title: q('Năng lượng tái tạo được gì, mất gì?', 'Renewable energy: what do we gain and lose?'),
            items: [
              { svg: figRenew(), alt: q('Nắng, gió, nước sông đều có mũi tên vòng lại.', 'Sunlight, wind and rivers, each with an arrow coming back.'),
                text: q('Nắng, gió, sóng và nước sông liên tục được thiên nhiên bù lại, nên gọi là năng lượng tái tạo.', 'Sunlight, wind, waves and rivers are always being refilled by nature, so we call them renewable.') },
              { svg: figLife(), alt: q('CO₂ cho 1 kWh điện: than 820 g, mặt trời 48 g, gió 11 g.', 'CO₂ for 1 kWh of electricity: coal 820 g, solar 48 g, wind 11 g.'),
                text: q('Tính cả lúc làm máy và dựng trạm, điện mặt trời, điện gió thải ít CO₂ hơn điện than hơn chục lần.', 'Even counting how the machines are made and built, solar and wind give off over ten times less CO₂ than coal.') },
              { svg: figWeather(), alt: q('Ban đêm tấm pin nghỉ, lặng gió tua-bin đứng, mùa khô hồ cạn.', 'Panels rest at night, turbines stop without wind, lakes run low in the dry season.'),
                text: q('Nhưng các nguồn này tuỳ vào trời. Có đêm, có lúc lặng gió, có mùa khô, nên phải trữ điện hoặc ghép nhiều nguồn.', 'But they depend on the weather. There are nights, calm days and dry seasons, so we store power or combine sources.') },
              { svg: figCapacity(), alt: q('Gió, mặt trời và sinh khối ở Việt Nam: khoảng 28% công suất đặt, khoảng 12% điện làm ra trong năm 2025.', 'Wind, solar and biomass in Viet Nam: about 28% of installed capacity, about 12% of the electricity made in 2025.'),
                text: q('Năm 2025, gió, mặt trời và sinh khối chiếm khoảng 28% công suất đặt cả nước nhưng chỉ cho khoảng 12% điện.', 'In 2025, wind, solar and biomass were about 28% of Viet Nam’s installed capacity but gave only about 12% of its electricity.') },
              { svg: figHarm(), alt: q('Hồ thuỷ điện làm ngập cây, chim bay gần cánh quạt, tấm pin cũ vỡ.', 'A dam lake floods trees, a bird flies near turbine blades, old panels are broken.'),
                text: q('Chúng vẫn đụng tới môi trường. Hồ chứa làm ngập đất, cánh quạt làm chết chim và dơi, pin cũ thành rác.', 'They still affect nature. Lakes behind dams flood land, blades kill some birds and bats, and old panels become waste.') },
              { svg: figLid(), alt: q('Nồi mở vung cần ba ngọn lửa, nồi đậy vung chỉ cần hai.', 'A pot without its lid needs three flames; with the lid it needs two.'),
                text: q('Nguồn nào cũng có cái giá, nên hãy dùng cho hiệu quả. Đậy vung thì khoai vẫn chín mà tốn ít gas hơn.', 'Every source has a cost, so use energy well. With the lid on, the potatoes still cook but use less gas.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Công suất đặt là mức phát mạnh nhất theo thiết kế. Điện làm ra còn tuỳ máy chạy mạnh trong bao lâu. Một bên tính bằng MW, một bên bằng MWh.', 'Installed capacity is the most a plant is built to give. The electricity made depends on how long it runs hard. One is in MW, the other in MWh.') },
          { type: 'callout', kind: 'myth', text: q('“Đã tái tạo thì vô hại.” Chưa đúng. Tái tạo chỉ nói rằng nguồn được bù lại. Hại nhiều hay ít phải xem từng nơi, từng cách làm.', '“Renewable means harmless.” Not quite. It only says the source is refilled. How much harm it does depends on the place and the method.') },
          { type: 'callout', kind: 'myth', text: q('“Dầu mỏ là xác khủng long.” Không phải. Dầu chủ yếu do các sinh vật biển bé li ti để lại, còn than do cây cối thời cổ.', '“Oil is dead dinosaurs.” No. Oil comes mostly from tiny sea life, and coal comes from ancient plants.') }
        ]
      },

      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Từ nắng có hai đường: tới gió, sóng, sông và tới cây, động vật; sinh vật bị vùi hàng triệu năm thành than, dầu, khí. Địa nhiệt, thuỷ triều, hạt nhân đứng riêng.', 'Two paths from sunlight: to wind, waves and rivers, and to living things; buried for millions of years they become coal, oil and gas. Geothermal, tides and nuclear stand apart.'),
          caption: q('Mỗi nguồn năng lượng bắt đầu từ đâu?', 'Where does each energy source begin?')
        },
        keyPoints: [
          { svg: figRiver(), alt: q('Nắng, mây, mưa và sông.', 'Sunlight, clouds, rain and a river.'), text: q('Phần lớn năng lượng ta dùng bắt nguồn từ Mặt Trời.', 'Most of the energy we use began with the Sun.') },
          { svg: figSmoke(), alt: q('Khói nhà máy có CO₂, bụi, SO₂ và NO₂.', 'Smoke from a plant with CO₂, dust, SO₂ and NO₂.'), text: q('Hoá thạch dễ cất trữ nhưng có hạn và gây ô nhiễm.', 'Fossil fuels store well but are limited and polluting.') },
          { svg: figWeather(), alt: q('Đêm, lặng gió, hồ cạn.', 'Night, no wind, low water.'), text: q('Tái tạo được bù lại, nhưng tuỳ trời và vẫn có tác động.', 'Renewables are refilled, but depend on weather and have impacts.') },
          { svg: figLid(), alt: q('Nồi đậy vung cần ít lửa hơn.', 'A pot with its lid on needs less fire.'), text: q('Dùng hiệu quả là được cùng kết quả mà tốn ít năng lượng.', 'Efficient use means the same result with less energy.') }
        ],
        links: [
          { lesson: 'p9-induction-ac', note: q('Gió, sóng và nước sông làm quay tua-bin. Máy phát tạo ra điện nhờ hiện tượng cảm ứng điện từ.', 'Wind, waves and rivers turn turbines. The generator makes electricity by electromagnetic induction.') },
          { lesson: 'p9-mechanical-energy', note: q('Nước trên cao có thế năng trọng trường. Khi chảy xuống, thế năng chuyển thành động năng.', 'Water high up has gravitational potential energy. As it runs down, this becomes kinetic energy.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p9es-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Nam nói: “Củi lấy từ cây, mà cây mọc lại được. Vậy cả làng chặt bao nhiêu củi rừng cũng không bao giờ hết.” Nam sai ở đâu?', 'Nam says: “Firewood comes from trees, and trees grow back. So however much the village cuts, the forest will never run out.” Where is Nam wrong?'),
            options: [
              { text: q('Quên so tốc độ chặt với tốc độ rừng mọc', 'Nam forgot how fast the forest grows back'), correct: true, feedback: q('Nguồn mọc lại được vẫn có thể cạn.', 'A source that grows back can still run out.') },
              { text: q('Rừng phải mất hàng triệu năm mới mọc lại', 'A forest needs millions of years to grow back'), feedback: q('Con nghĩ tới một rừng keo trồng để lấy gỗ. Bao lâu thì thu hoạch được?', 'Think of a forest planted for wood. How long until it can be cut?') },
              { text: q('Củi không phải là nguồn có gốc từ nắng', 'Firewood is not a source that began with sunlight'), feedback: q('Cây lấy gì để tạo ra chất gỗ? Con xem lại phần quang hợp.', 'What does a tree use to make wood? Look at photosynthesis again.') },
              { text: q('Đốt củi thải CO₂ nên củi là hoá thạch', 'Burning wood gives CO₂, so wood is a fossil fuel'), feedback: q('Hoá thạch hay không là do nguồn hình thành thế nào, không phải do khí thải ra.', 'What makes a fuel fossil is how it formed, not the gas it gives off.') }
            ],
            explain: q('Củi là năng lượng tái tạo khi mỗi năm chỉ lấy không quá phần rừng mọc thêm. Chặt nhanh hơn thế thì rừng cạn dần.', 'Firewood is renewable when we take no more each year than the forest adds. Cut faster than that and the forest shrinks.')
          },
          {
            id: 'p9es-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử lấy một thùng dầu tốn 20 USD ở mỏ A, 45 USD ở mỏ B, 70 USD ở mỏ C ngoài biển sâu. Không mỏ nào chịu bán lỗ. Nếu cần dầu của cả ba mỏ thì giá dầu phải thế nào?', 'Suppose producing one barrel of oil costs 20 USD at field A, 45 USD at field B, 70 USD at deep-sea field C. No field sells at a loss. If the market needs oil from all three, what must the price be?'),
            options: [
              { text: q('Từ 70 USD một thùng trở lên', 'At least 70 USD a barrel'), correct: true, feedback: q('Con đã xét cả mỏ tốn kém nhất.', 'You also looked at the most costly field.') },
              { text: q('Từ 45 USD một thùng trở lên', 'At least 45 USD a barrel'), feedback: q('Con đã lấy số trung bình. Với giá ấy, mỏ C lãi hay lỗ?', 'You took the average. At that price, does field C gain or lose?') },
              { text: q('Từ 20 USD một thùng trở lên', 'At least 20 USD a barrel'), feedback: q('Với giá ấy thì những mỏ nào chịu bán?', 'At that price, which fields would sell?') },
              { text: q('Từ 135 USD một thùng trở lên', 'At least 135 USD a barrel'), feedback: q('Con đã cộng cả ba. Mỗi thùng dầu được lấy từ mấy mỏ?', 'You added all three. How many fields does one barrel come from?') }
            ],
            explain: q('Giá phải bù được chi phí 70 USD của mỏ C. Vì vậy khi mỏ dễ cạn, phải khoan nơi xa và sâu, giá thường tăng. Ngoài đời giá còn tuỳ thuế và cung cầu.', 'The price must cover the 70 USD cost of field C. So when easy fields run out and drilling moves far and deep, prices tend to rise. Real prices also depend on tax, supply and demand.')
          },
          {
            id: 'p9es-p3', type: 'mcq', kind: 'connect',
            figure: { svg: figDams(), alt: q('Đập A: mức nước cao 40 m, 30 m³/s. Đập B: mức nước cao 100 m, 15 m³/s.', 'Dam A: water 40 m high, 30 m³/s. Dam B: water 100 m high, 15 m³/s.') },
            prompt: q('Giả sử hồ A cao hơn tua-bin 40 m, mỗi giây xả 30 m³ nước. Hồ B cao hơn tua-bin 100 m, mỗi giây xả 15 m³. Hao phí như nhau. Dựa vào thế năng, con so công suất phát điện của hai nhà máy.', 'Suppose lake A is 40 m above its turbine and releases 30 m³ of water a second. Lake B is 100 m above and releases 15 m³. Losses are the same. Use potential energy to compare their power.'),
            options: [
              { text: q('Nhà máy B phát mạnh hơn', 'Plant B gives more power'), correct: true, feedback: q('Con đã xét cả độ cao lẫn lượng nước.', 'You looked at both the height and the amount of water.') },
              { text: q('Nhà máy A phát mạnh hơn', 'Plant A gives more power'), feedback: q('A xả nhiều nước hơn. Nhưng thế năng còn phụ thuộc vào gì nữa?', 'A releases more water. What else does potential energy depend on?') },
              { text: q('Hai nhà máy mạnh như nhau', 'Both give the same power'), feedback: q('Lượng nước gấp mấy lần? Độ cao gấp mấy lần? Con so hai số ấy.', 'How many times more water? How many times higher? Compare the two.') },
              { text: q('Phải biết diện tích hồ mới so được', 'We need the area of the lakes'), feedback: q('Hồ rộng thì phát được lâu. Còn mỗi giây có bao nhiêu nước chảy qua thì đề đã cho.', 'A wide lake lasts longer. But the water passing each second is already given.') }
            ],
            explain: q('Thế năng Wt = P · h. Mỗi giây so tích lượng nước và độ cao: A là 30 · 40 = 1 200, B là 15 · 100 = 1 500. Thế năng này chuyển thành động năng rồi thành điện năng.', 'Potential energy is Wt = P · h. For each second compare water times height: A is 30 · 40 = 1,200 and B is 15 · 100 = 1,500. This energy becomes kinetic energy, then electricity.')
          },
          {
            id: 'p9es-p4', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử hai tua-bin gió giống hệt nhau, cùng công suất 5 MW. Trong một năm, chiếc trên đất liền làm ra 13 000 MWh, chiếc ngoài khơi làm ra 20 000 MWh. Vì sao có thể khác nhau như vậy?', 'Suppose two wind turbines are identical, both rated 5 MW. In one year the one on land makes 13,000 MWh and the one at sea makes 20,000 MWh. What can explain the difference?'),
            options: [
              { text: q('Gió ngoài khơi mạnh và đều hơn', 'Wind at sea is stronger and steadier'), correct: true, feedback: q('Mặt biển trống trải, ít vật cản gió.', 'The open sea has little to slow the wind.') },
              { text: q('Công suất ghi trên máy ngoài khơi lớn hơn', 'The turbine at sea has a higher rating'), feedback: q('Con đọc lại đề xem công suất của hai chiếc.', 'Read the ratings of the two turbines again.') },
              { text: q('Sóng biển đẩy thêm cánh quạt', 'Sea waves also push the blades'), feedback: q('Cánh quạt nằm cao trên mặt nước. Thứ gì chạm vào chúng?', 'The blades are high above the water. What touches them?') },
              { text: q('Ngoài khơi mỗi ngày có nhiều giờ hơn', 'At sea there are more hours in a day'), feedback: q('Cả hai chiếc đều có 8 760 giờ trong một năm. Con tìm chỗ khác nhau của hai nơi.', 'Both have 8,760 hours in a year. Look for what differs between the two places.') }
            ],
            explain: q('Cùng 5 MW mà máy nào được chạy mạnh lâu hơn thì làm ra nhiều MWh hơn. Đổi lại, dựng máy và kéo cáp ngoài biển tốn kém hơn.', 'With the same 5 MW, the machine that runs hard for longer makes more MWh. On the other hand, building and laying cables at sea costs more.')
          },
          {
            id: 'p9es-p5', type: 'mcq', kind: 'explain',
            prompt: q('Một nhà máy điện than lắp bộ lọc, giữ lại gần hết bụi và SO₂. Dân quanh đó dễ thở hơn. Vì sao nhà máy vẫn góp phần làm Trái Đất nóng lên?', 'A coal power plant fits filters that catch nearly all the dust and SO₂. People nearby breathe more easily. Why does the plant still help to warm the Earth?'),
            options: [
              { text: q('Khí CO₂ vẫn theo ống khói bay ra', 'CO₂ still goes out of the chimney'), correct: true, feedback: q('Bộ lọc bụi và SO₂ không giữ khí này.', 'Filters for dust and SO₂ do not catch this gas.') },
              { text: q('Hơi nóng của lò sưởi ấm cả Trái Đất', 'Heat from the furnace warms the whole Earth'), feedback: q('Nhiệt của mọi lò đốt nhỏ hơn rất nhiều so với nhiệt từ nắng. Con nghĩ tới thứ giữ nhiệt lại.', 'The heat of all furnaces is tiny next to the heat from sunlight. Think of what holds heat in.') },
              { text: q('Khói nhà máy làm thủng tầng ozone', 'The smoke makes a hole in the ozone layer'), feedback: q('Tầng ozone chắn tia cực tím. Đó là một chuyện khác.', 'The ozone layer blocks ultraviolet rays. That is a different problem.') },
              { text: q('Chút bụi lọt qua giữ gần hết nhiệt', 'The little dust that escapes holds most heat'), feedback: q('Gần hết bụi đã được giữ lại. Khi than cháy còn sinh ra chất gì nhiều nhất?', 'Nearly all the dust is caught. What does burning coal make most of?') }
            ],
            explain: q('Than cháy thì carbon kết hợp với oxygen thành CO₂. Lọc bụi và SO₂ giúp không khí sạch hơn, còn muốn bớt nóng lên thì phải đốt ít đi hoặc thu giữ CO₂.', 'When coal burns, carbon joins oxygen to form CO₂. Filtering dust and SO₂ cleans the air, but to slow warming we must burn less or capture the CO₂.')
          },
          {
            id: 'p9es-p6', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử hai lớp đều giảm điện thắp sáng từ 2 kWh xuống 1 kWh mỗi ngày. Lớp 9A thay đèn mới, phòng sáng như cũ. Lớp 9B tắt nửa số đèn, cuối lớp đọc không rõ. Lớp nào dùng năng lượng hiệu quả hơn?', 'Suppose two classes both cut lighting from 2 kWh to 1 kWh a day. Class 9A fits new lamps and the room is as bright as before. Class 9B turns off half its lamps and the back row cannot read. Which uses energy more efficiently?'),
            options: [
              { text: q('Lớp 9A, vì vẫn đủ sáng mà bớt điện', 'Class 9A, as it is still bright on less power'), correct: true, feedback: q('Con đã xét cả kết quả nhận được.', 'You also looked at the result.') },
              { text: q('Như nhau, vì đều bớt được 1 kWh mỗi ngày', 'The same, as both save 1 kWh each day'), feedback: q('Số điện bớt được bằng nhau. Còn việc mà đèn phải làm thì sao?', 'The saving is equal. What about the job the lamps must do?') },
              { text: q('Lớp 9B, vì không phải bỏ tiền mua đèn mới', 'Class 9B, as it did not have to buy new lamps'), feedback: q('Tiền mua đèn là một chuyện khác. Lớp 9B có còn học được như trước không?', 'The cost of lamps is another matter. Can class 9B still study as before?') },
              { text: q('Lớp 9B, vì ít bóng sáng hơn', 'Class 9B, as fewer of its lamps are turned on'), feedback: q('Đếm bóng chưa đủ. Con xem bàn cuối lớp nhận được bao nhiêu ánh sáng.', 'Counting lamps is not enough. Think of how much light the back row gets.') }
            ],
            explain: q('Dùng hiệu quả là được cùng kết quả mà tốn ít năng lượng hơn. Lớp 9B bớt điện nhưng cũng mất luôn ánh sáng cần để học.', 'Efficient use means the same result with less energy. Class 9B saves power but also loses the light it needs for study.')
          }
        ]
      },

      apply: {
        intro: q('Mỗi câu là một lần chọn. Con cân cái được với cái mất rồi hãy quyết định.', 'Each question is a choice. Weigh what is gained against what is lost, then decide.'),
        questions: [
          {
            id: 'p9es-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Đầu tháng Sáu năm 2023, miền Bắc nắng gắt kéo dài. Nhiều hồ thuỷ điện cạn, 11 nhà máy phải dừng. Lắp thêm nguồn nào thì đỡ thiếu điện nhất vào các buổi trưa như thế?', 'In early June 2023 the north of Viet Nam had long, hot, sunny weather. Many hydropower lakes ran low and 11 plants stopped. Which extra source helps most at noon on such days?'),
            options: [
              { text: q('Pin mặt trời trên các mái nhà', 'Solar panels on the roofs'), correct: true, feedback: q('Lúc nguồn này yếu thì nguồn kia lại mạnh.', 'One source is strong just when the other is weak.') },
              { text: q('Thêm đập trên chính sông đó', 'One more dam on the same river'), feedback: q('Đập mới lấy nước từ đâu trong những ngày ấy?', 'Where would the new dam get its water in those days?') },
              { text: q('Thêm tua-bin cho các hồ đang cạn', 'More turbines at the low lakes'), feedback: q('Lắp thêm máy thì công suất đặt tăng. Còn nước để quay máy thì sao?', 'More machines raise the installed capacity. What about the water to turn them?') },
              { text: q('Máy phát điện thuỷ triều ở lòng hồ', 'Tidal units in the lakes'), feedback: q('Mực nước trong hồ trên núi có lên xuống theo thuỷ triều không?', 'Does a mountain lake rise and fall with the tides?') }
            ],
            explain: q('Trưa nắng gắt là lúc pin phát mạnh, đỡ phần cho thuỷ điện để dành nước. Tối đến thì vẫn cần nguồn khác, vì vậy người ta ghép nhiều nguồn.', 'Panels are strong on sunny noons, so the lakes can save their water. In the evening other sources are still needed, which is why many are combined.')
          },
          {
            id: 'p9es-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Ngoài khơi miền Trung, gió mùa đông bắc (khoảng tháng Mười đến tháng Hai) thổi mạnh và đều, gió mùa hè yếu hơn. Trạm điện sóng ở đó mỗi năm phải nghỉ một tháng để sửa máy. Nên nghỉ lúc nào?', 'Off central Viet Nam, the northeast monsoon (about October to February) blows hard and steadily, while summer wind is weaker. A wave power station there must stop one month a year for repairs. When is best?'),
            options: [
              { text: q('Tháng Sáu, lúc biển thường ít sóng hơn', 'June, when the sea is usually calmer'), correct: true, feedback: q('Nghỉ lúc này mất ít điện, đi biển cũng đỡ nguy hiểm.', 'Stopping then loses little power, and work at sea is safer.') },
              { text: q('Tháng Mười Hai, lúc máy đang chạy khoẻ', 'December, when the machine runs hard'), feedback: q('Máy đang chạy khoẻ mà dừng cả tháng thì mất nhiều hay ít điện?', 'If a machine running hard stops for a month, is much or little power lost?') },
              { text: q('Tháng Một, lúc trời mát nên dễ làm việc', 'January, when cool air makes work easy'), feedback: q('Trời mát thật. Nhưng gió và sóng tháng ấy ra sao?', 'It is cool. But what are the wind and waves like that month?') },
              { text: q('Lúc nào cũng được, vì biển luôn có sóng', 'Any month, as the sea always has waves'), feedback: q('Sóng do gió tạo ra. Gió có mạnh như nhau quanh năm không?', 'Wind makes waves. Is the wind equally strong all year?') }
            ],
            explain: q('Gió càng mạnh và thổi càng lâu thì sóng càng lớn. Một nghiên cứu năm 2023 ở biển Phú Yên cho thấy sóng tháng Mười Hai mang nhiều năng lượng nhất, từ tháng Năm đến tháng Tám thì ít.', 'The harder and longer the wind blows, the bigger the waves. A 2023 study off Phu Yen found the most wave energy in December and little from May to August.')
          },
          {
            id: 'p9es-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Một bệnh viện hay bị bão làm mất điện lưới tới ba ngày. Họ cần nguồn dự phòng chạy ngay và chạy suốt ba ngày, dù trời mưa hay lặng gió. Chọn cách nào chắc nhất?', 'Storms often cut a hospital off from the grid for up to three days. It needs a backup that starts at once and runs all three days, in rain or calm. Which choice is the surest?'),
            options: [
              { text: q('Máy phát diesel và bể dầu trữ sẵn', 'A diesel generator with a full tank'), correct: true, feedback: q('Dầu cất sẵn được nên không phải chờ trời.', 'Stored fuel does not have to wait for the weather.') },
              { text: q('Dàn pin mặt trời, không có bộ trữ điện', 'Solar panels with no storage battery'), feedback: q('Ban đêm và lúc mây bão dày thì phòng mổ lấy điện đâu?', 'Where does the operating room get power at night or under storm clouds?') },
              { text: q('Một tua-bin gió dựng ở sân bệnh viện', 'One wind turbine in the yard'), feedback: q('Lặng gió thì sao? Bão quá mạnh thì tua-bin cũng phải dừng cho an toàn.', 'What if the air is calm? In a very strong storm a turbine must also stop for safety.') },
              { text: q('Kéo thêm một đường dây từ lưới điện', 'One more power line from the same grid'), feedback: q('Cả lưới điện mất thì đường dây mới có điện không?', 'If the whole grid is down, does the new line have power?') }
            ],
            explain: q('Ở đây ưu điểm dễ cất trữ quan trọng hơn cả. Cái giá là khói và CO₂, nên chỉ chạy lúc cần, đặt máy ngoài trời. Pin mặt trời kèm bộ trữ đủ lớn cũng giúp bớt dầu.', 'Here being easy to store matters most. The cost is smoke and CO₂, so it runs only when needed, and outdoors. Solar panels with a large enough battery can cut the fuel used.')
          },
          {
            id: 'p9es-a4', type: 'open', kind: 'explain',
            prompt: q('Con chọn hai việc trong nhà đang tốn điện, gas hoặc xăng. Với mỗi việc, nêu một cách làm vẫn được kết quả như cũ mà tốn ít năng lượng hơn, và nói vì sao cách đó bớt được.', 'Pick two jobs at home that use electricity, gas or petrol. For each one, give a way to get the same result with less energy, and say why it saves energy.'),
            points: [
              q('Mỗi việc vẫn giữ được kết quả cần có, không phải nhịn dùng.', 'Each job still gives the result you need, without going without.'),
              q('Nói rõ phần năng lượng nào trước đây bị phí.', 'It says which energy was wasted before.'),
              q('Nối được với môi trường: đốt ít nhiên liệu hơn thì thải ít CO₂ hơn.', 'It links to nature: burning less fuel gives off less CO₂.')
            ],
            model: q('Nhà con thay bóng đèn sợi đốt bằng đèn LED. Phòng vẫn sáng như cũ mà bớt điện, vì đèn cũ biến phần lớn điện thành nhiệt. Đi học gần, con đạp xe thay vì để bố mẹ chở bằng xe máy. Con vẫn đến lớp đúng giờ mà không tốn xăng, không thải CO₂ từ ống xả.', 'We changed our old bulbs for LED lamps. The room is as bright but uses less power, because old bulbs turn most of the electricity into heat. School is near, so I cycle instead of getting a lift by motorbike. I still arrive on time, with no petrol and no CO₂ from an exhaust.'),
            explain: q('Tiết kiệm tốt nhất là bớt phần phí mà không bớt phần có ích. Tắt thứ không ai dùng cũng là một cách.', 'The best saving cuts the waste, not the useful part. Turning off what nobody is using works too.')
          }
        ],
        mission: q('Con cùng bố mẹ xem hoá đơn tiền điện hai tháng gần nhất. Tháng nào dùng nhiều kWh hơn, và vì sao? Chọn một việc để bớt rồi xem hoá đơn sau. Chỉ xem giấy, không chạm vào công tơ hay ổ điện.', 'With your parents, look at your last two electricity bills. Which month used more kWh, and why? Choose one thing to cut, then check the next bill. Only read the bills. Do not touch the meter or the sockets.')
      },

      review: {
        cards: [
          { id: 'p9es-r1', front: q('Nguồn gốc chủ yếu của năng lượng trên Trái Đất là gì?', 'What is the main origin of Earth\'s energy?'), back: q('Mặt Trời (truyền năng lượng qua vòng vật sống và vòng tuần hoàn nước).', 'The Sun (driving both living energy cycles and the water cycle).') },
          { id: 'p9es-r2', front: q('Kể tên các nhiên liệu hoá thạch chính?', 'Name the main fossil fuels?'), back: q('Than mỏ, dầu mỏ, khí thiên nhiên và khí mỏ dầu.', 'Coal, petroleum (oil), natural gas, and oil-field gas.') },
          { id: 'p9es-r3', front: q('Ưu và nhược điểm chính của năng lượng hoá thạch?', 'Main pros and cons of fossil fuels?'), back: q('Ưu: sẵn có, dễ khai thác, tích trữ, công nghệ phổ biến. Nhược: cạn kiệt, đốt thải CO₂, CO, SO₂, NO₂ gây ô nhiễm.', 'Pros: abundant, easy to store, widely used technology. Cons: finite, burning emits CO₂, CO, SO₂, NO₂.') },
          { id: 'p9es-r4', front: q('Giá nhiên liệu hoá thạch phụ thuộc lớn vào yếu tố nào?', 'What heavily drives fossil fuel prices?'), back: q('Chi phí khai thác (thăm dò, khoan, vận chuyển, lưu kho, xử lí môi trường) và cung cầu thị trường.', 'Extraction costs (drilling, transport, storage, cleanup) and market supply-demand.') },
          { id: 'p9es-r5', front: q('Năng lượng tái tạo là gì? Nêu 4 dạng chính trong SGK.', 'What is renewable energy? Name 4 textbook types.'), back: q('Nguồn sẵn có trong tự nhiên, liên tục được bổ sung: Mặt Trời, gió, sóng biển, dòng sông (cùng sinh khối, địa nhiệt).', 'Natural sources continuously replenished: solar, wind, ocean waves, rivers (plus biomass, geothermal).') },
          { id: 'p9es-r6', front: q('Thế nào là sử dụng hiệu quả năng lượng?', 'What does efficient energy use mean?'), back: q('Dùng ít năng lượng hơn để thực hiện cùng một công việc, ví dụ thay đèn sợi đốt bằng đèn LED.', 'Using less energy for the same task, such as replacing incandescent bulbs with LEDs.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
