/* Lesson: b8-biosphere — Sinh quyển (KHTN 8 KNTT · Bài 45). */
/* Nguồn đọc thêm (24/12/2026):
 * - Độ sâu lớn nhất khoảng 11 000 m (10 994 m), ánh sáng theo độ sâu: https://noaa.gov/jetstream/ocean/layers-of-ocean
 *   Ba tầng 0–200 m, 200–1 500 m, sâu hơn 1 500 m là cách chia của bài học; NOAA chia thành năm tầng.
 * - Khí hậu Việt Nam (phần lớn nơi mưa 1 400–2 400 mm mỗi năm; núi cao lạnh hơn, Phan Rang khô hơn nhiều): https://en.wikipedia.org/wiki/Climate_of_Vietnam
 * - Ven bờ giàu sinh vật hơn vùng khơi: https://askabiologist.asu.edu/explore/marine
 * - Sao la sống trong rừng Trường Sơn: https://www.esabii.biodic.go.jp/database/mammal/cetartiodactyla/pseudoryx_nghetinhensis.html
 * Version 3, read 26/12/2026:
 * - Hook: closed tropical evergreen rainforest below 1,000 m, wettest place in Viet Nam: https://en.nbca.gov.vn/vuon-quoc-gia-bach-ma/ ,
 *   https://vnexpress.net/noi-mua-nhieu-nhat-ca-nuoc-4410280.html (the two give different yearly totals, so the lesson prints none);
 *   Núi Chúa beside the sea, scrub of thorny trees on the lower slopes, driest province: https://en.wikipedia.org/wiki/N%C3%BAi_Ch%C3%BAa_National_Park ;
 *   dry forest, world biosphere reserve: https://special.nhandan.vn/sinhquyen_vietnam
 * - Climate and plants of the land biomes: OpenStax Biology 2e, 44.3, https://openstax.org/books/biology-2e/pages/44-3-terrestrial-biomes ;
 *   tundra 150-250 mm a year, wet ground because cold slows evaporation: https://science.nasa.gov/kids/earth/mission-biomes/biotundra ;
 *   savanna 500-1,270 mm a year: https://en.wikipedia.org/wiki/Savanna (OpenStax prints 100-400 mm; the card uses 800 mm and a long dry season)
 * - Gobi, a cold desert, average winter minimum -21 °C: https://en.wikipedia.org/wiki/Gobi_Desert
 * - Fennec fox https://nationalzoo.si.edu/animals/fennec-fox ; Arctic fox https://aquariumofpacific.org/onlinelearningcenter/species/arctic_fox ,
 *   https://animaldiversity.org/accounts/Vulpes_lagopus/ ; cushion plants https://en.wikipedia.org/wiki/Cushion_plant ; orchids on branches
 *   https://en.wikipedia.org/wiki/Epiphyte ; kangaroo rats https://www.nps.gov/whsa/learn/nature/kangaroo-rats.htm
 * - Most fish stand only a narrow range of salt: https://en.wikipedia.org/wiki/Euryhaline
 * - Light: little below 200 m, none below 1,000 m: https://oceanservice.noaa.gov/facts/light_travel.html
 * - Sperm whale https://www.fisheries.noaa.gov/species/sperm-whale ; fish eggs drift in the top 200 m
 *   https://www.fisheries.noaa.gov/west-coast/science-data/frequently-asked-questions-about-ichthyoplankton ; flying fish
 *   https://utmsi.utexas.edu/science-and-the-sea/radio-program/flying-fish/ ; lanternfish 300-1,500 m by day https://en.wikipedia.org/wiki/Lanternfish ;
 *   giant tubeworm 1,900-3,600 m https://www.mbari.org/animal/giant-tubeworm/ , fixed for life https://en.wikipedia.org/wiki/Giant_tube_worm ;
 *   deep-sea sea cucumbers eat sediment https://en.wikipedia.org/wiki/Sea_cucumber
 */
(function (root) {
  'use strict';
  var S = root.KL.svg;
  var T = S.t;
  var card = S.card;

  var K = '#334155', INK = '#0f172a', BLUE = '#0369a1', GREEN = '#15803d', BROWN = '#92400e', ORANGE = '#c2410c', VIOLET = '#7c3aed', RED = '#b91c1c';
  function label(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return label(x, y, s, s, fill, anchor, size || 22); }   // one text for both languages
  function path(d, fill, stroke, w, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function line(x1, y1, x2, y2, stroke, w, extra) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function circle(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, a, b, fill, stroke, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function at(x, y, k, inner, flip) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (flip ? -k : k) + ',' + k + ')">' + inner + '</g>'; }
  function tree(c) { c = c || '#16a34a'; return rect(-5, -30, 10, 30, BROWN, null, 2) + circle(0, -48, 24, c, '#14532d', 2) + circle(-16, -38, 15, c) + circle(16, -38, 15, c); }
  function pine() { return rect(-4, -14, 8, 14, BROWN, null, 1) + path('M0,-72L20,-38H10L24,-14H-24L-10,-38H-20Z', '#166534', '#052e16', 2); }
  function fish(c, mark) { c = c || '#0284c7'; return path('M18,0L32,-10V10Z', c, K, 1.5) + oval(0, 0, 21, 11, c, K) + circle(-12, -3, 2.4, '#fff') + (mark ? circle(4, -1, 6, '#f97316', '#fff', 2) : ''); }
  function worm() { return path('M-34,4Q-22,-10 -10,2Q2,14 14,2Q26,-10 36,-4', 'none', '#be5b50', 8) + circle(34, -5, 1.6, INK); }
  function sun() { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += line((Math.cos(a) * 19).toFixed(1), (Math.sin(a) * 19).toFixed(1), (Math.cos(a) * 26).toFixed(1), (Math.sin(a) * 26).toFixed(1), '#f59e0b', 3); } return s + circle(0, 0, 15, '#facc15', '#d97706', 2); }
  var cactus = path('M0,0V-44M0,-20H-14V-32M0,-14H14V-28', 'none', '#15803d', 9);
  function flying() { return path('M-18,-6Q-8,-16 0,0Q8,-16 18,-6', 'none', K, 4); }

  function low(x, y) { return oval(x, y - 4, 16, 6, '#84cc16', '#4d7c0f'); }
  function bush() { return path('M0,0L-16,-26M0,0L-5,-32M0,0L9,-30M0,0L20,-22M-9,-15L-20,-14M5,-16L16,-34', 'none', '#7c6f28', 4); }
  function grass(x, y) { return path('M' + x + ',' + y + 'L' + (x - 5) + ',' + (y - 15) + 'M' + (x + 4) + ',' + y + 'V' + (y - 18) + 'M' + (x + 8) + ',' + y + 'L' + (x + 14) + ',' + (y - 14), 'none', '#65a30d', 3); }
  function flat() { return rect(-3, -44, 6, 44, BROWN, null, 1) + oval(0, -46, 28, 9, '#4d7c0f', '#365314'); }
  function snow(list) { return list.map(function (p) { return circle(p[0], p[1], 3, '#94a3b8'); }).join(''); }
  function rain(list) { return list.map(function (p) { return line(p[0], p[1], p[0] - 4, p[1] + 11, '#0284c7', 3); }).join(''); }
  function crab() { return path('M-12,6L-24,14M-14,0L-28,2M12,6L24,14M14,0L28,2', 'none', '#f97316', 4) + oval(0, 0, 16, 9, '#f97316', '#7c2d12', 2); }

  /* Hook: two feet of mountains by the same sea; no rain is drawn, for rain is the answer */
  function coast(x, green) {
    return rect(x, 12, 184, 176, '#e0f2fe', null, 10) + path('M' + x + ',96Q' + (x + 60) + ',30 ' + (x + 110) + ',52Q' + (x + 150) + ',66 ' + (x + 184) + ',92V158H' + x + 'Z', green ? '#4d7c0f' : '#c8a97e', green ? '#365314' : '#92400e', 2) + rect(x, 158, 184, 30, '#38bdf8', null, 0) +
      (green ? [36, 64, 92, 120, 148].map(function (d, i) { return at(x + d, 156 - i % 2 * 5, i % 2 ? 0.95 : 0.8, tree(i % 2 ? '#16a34a' : '#166534')); }).join('')
        : [26, 72, 114, 158].map(function (d, i) { return at(x + d, 152 - i % 2 * 16, 0.95, bush()); }).join('') + oval(x + 50, 148, 13, 8, '#a8a29e', '#57534e') + oval(x + 138, 150, 10, 6, '#a8a29e', '#57534e'));
  }
  var picHook = card(coast(10, true) + coast(206, false) + label(102, 216, 'Bạch Mã', 'Bach Ma', GREEN) + label(298, 216, 'Núi Chúa', 'Nui Chua', BROWN), 250);

  /* 1. Air, ground and water with a living thing in each */
  var picSphere = card(rect(8, 62, 384, 158, '#e0f2fe', null, 0) + path('M8,130H200Q222,132 236,170L260,196H392V220H8Z', '#b08968', '#78350f', 2) + path('M222,138H392V196H262L238,170Z', '#38bdf8', BLUE, 2) +
    rect(8, 124, 196, 8, '#4ade80', null, 2) + at(60, 126, 1, tree()) + at(150, 126, 0.9, tree('#65a30d')) + at(230, 90, 1, flying()) + at(300, 110, 0.9, flying()) + at(100, 180, 1.2, worm()) + at(320, 166, 1, fish('#f97316')) +
    label(200, 28, 'Khí quyển', 'Atmosphere', '#1e40af') + label(306, 246, 'Thuỷ quyển', 'Hydrosphere', BLUE) + label(100, 246, 'Thạch quyển', 'Lithosphere', BROWN), 280);

  /* 2. Warmth upwards, rain to the right: only where both are plenty do tall trees stand close together */
  var picReason = card(rect(40, 64, 350, 166, '#f8fafc', '#cbd5e1', 6) + S.arrow(24, 230, 24, 66, RED, 5) + S.arrow(40, 246, 388, 246, '#0284c7', 5) +
    label(14, 28, 'Nóng dần', 'Warmer', RED, 'start') + label(214, 278, 'Mưa nhiều dần', 'More rain', '#0284c7') +
    line(50, 146, 380, 146, '#94a3b8', 3) + line(50, 222, 380, 222, '#94a3b8', 3) + at(84, 146, 0.95, bush()) + at(190, 146, 1, flat()) + grass(150, 146) + grass(222, 146) + [286, 318, 352].map(function (x, i) { return at(x, 146, i === 1 ? 0.95 : 0.75, tree(i === 1 ? '#166534' : '#16a34a')); }).join('') +
    low(84, 222) + low(130, 222) + [236, 290, 344].map(function (x) { return at(x, 222, 0.8, pine()); }).join(''), 312);

  function panel(x, w, fill, stroke, inner) { return rect(x, 12, w, 130, fill, stroke, 10) + inner; }
  /* 3. Hot lands: the same heat, less and less rain */
  var picHot = card(panel(8, 122, '#dcfce7', GREEN, rain([[28, 22], [54, 26], [82, 22], [110, 26], [40, 42], [98, 42]]) + [[34, 0.85], [102, 0.85], [68, 1]].map(function (p) { return at(p[0], 136, p[1], tree(p[1] === 1 ? '#166534' : '#16a34a')); }).join('')) +
    panel(139, 122, '#fef9c3', '#a16207', rain([[176, 24], [224, 24]]) + at(186, 136, 1, flat()) + grass(154, 136) + grass(218, 136) + grass(238, 136)) +
    panel(270, 122, '#fed7aa', ORANGE, at(362, 42, 0.75, sun()) + path('M272,128Q304,108 336,124Q364,134 390,118V140H272Z', '#fdba74') + at(318, 126, 0.9, cactus)) +
    label(69, 170, 'Rừng mưa', 'Rainforest', GREEN, null, 22) + label(200, 170, 'Savan', 'Savanna', '#854d0e', null, 22) + label(331, 170, 'Sa mạc', 'Desert', ORANGE, null, 22), 204);

  /* 4. Cold lands: roots go down in one, are stopped by the ice in the other */
  var picCold = card(panel(8, 188, '#dbeafe', '#166534', rect(10, 112, 184, 28, '#a8896c', null, 4) + [44, 102, 160].map(function (x) { return at(x, 114, 1.05, pine()) + path('M' + x + ',114V130M' + x + ',118L' + (x - 10) + ',130M' + x + ',118L' + (x + 10) + ',130', 'none', '#5b3a1e', 3); }).join('') + snow([[30, 26], [74, 34], [132, 28], [178, 40]])) +
    panel(204, 188, '#f1f5f9', K, rect(206, 92, 184, 14, '#a8896c', null, 0) + rect(206, 106, 184, 34, '#7dd3fc', null, 4) + path('M226,114L238,132M262,114L274,132M298,114L310,132M334,114L346,132M366,114L378,132', 'none', '#e0f2fe', 4) + [232, 276, 322, 364].map(function (x) { return low(x, 94); }).join('') + snow([[230, 30], [270, 52], [318, 32], [366, 48]])) +
    label(102, 170, 'Rừng lá kim', 'Conifer forest', '#166534') + label(298, 170, 'Đồng rêu', 'Tundra', K), 204);

  /* 5. Temperate lands */
  var picMild = card(panel(8, 188, '#ecfccb', GREEN, rain([[34, 20], [70, 26], [110, 20], [150, 26], [180, 20]]) + [[36, '#f59e0b'], [80, '#ea580c'], [124, '#eab308'], [168, '#f59e0b']].map(function (p) { return at(p[0], 136, 0.9, tree(p[1])); }).join('')) +
    panel(204, 188, '#fef9c3', '#a16207', rain([[250, 22], [340, 26]]) + [216, 238, 262, 330, 352, 372].map(function (x) { return grass(x, 136); }).join('') + path('M286,112V134M310,112V134', 'none', '#451a03', 6) + oval(298, 104, 24, 15, '#92400e', '#451a03', 2) + oval(272, 104, 10, 10, '#78350f', '#451a03')) +
    label(102, 170, 'Rừng ôn đới', 'Temperate forest', GREEN) + label(298, 170, 'Đồng cỏ', 'Grassland', '#854d0e'), 204);

  /* Four climates on land. Not in the order from cold to warm (that is the answer of b8bi-p6). */
  function land(x, y, fill, color, inner, vi, en) { return rect(x, y, 180, 84, fill, color, 10) + inner + label(x + 90, y + 108, vi, en, color, null, 22); }
  var picTerrestrial = card(
    land(12, 10, '#dcfce7', GREEN, [42, 72, 102, 132, 160].map(function (x, i) { return at(x, i % 2 ? 92 : 86, i % 2 ? 0.95 : 0.75, tree(i % 2 ? '#16a34a' : '#166534')); }).join('') + rain([[56, 16], [118, 16], [172, 18]]), 'Nóng, ẩm', 'Hot and wet') +
    land(208, 10, '#f1f5f9', K, path('M211,92V76Q250,66 300,76Q350,80 385,72V92Z', '#cbd5e1') + [240, 280, 330, 364].map(function (x) { return oval(x, 80, 13, 5, '#84cc16', '#4d7c0f'); }).join('') + snow([[250, 30], [300, 40], [350, 28]]), 'Rất lạnh', 'Very cold') +
    land(12, 156, '#fed7aa', ORANGE, path('M14,230Q60,200 110,224Q150,230 190,218V236H14Z', '#fdba74') + at(150, 226, 0.8, cactus) + at(50, 186, 0.8, sun()), 'Nóng, khô', 'Hot and dry') +
    land(208, 156, '#dbeafe', '#166534', [238, 276, 318, 358].map(function (x) { return at(x, 236, 0.95, pine()); }).join(''), 'Đông dài', 'Long winter'), 300);

  /* 6. Fresh water (a lake and a river) and the sea */
  var picWaters = card(panel(8, 188, '#ecfccb', '#0e7490', oval(62, 106, 44, 22, '#7dd3fc', '#0e7490', 2) + at(62, 106, 0.6, fish('#a3a3a3')) + path('M140,140Q112,104 146,82Q176,62 158,14H184Q194,66 170,92Q144,112 172,140Z', '#7dd3fc', '#0e7490', 2) + at(34, 78, 0.7, tree())) +
    panel(204, 188, '#e0f2fe', '#1e3a8a', path('M206,58Q222,48 238,58Q254,68 270,58Q286,48 302,58Q318,68 334,58Q350,48 366,58Q378,66 390,58V140H206Z', '#1d4ed8') + at(260, 92, 0.9, fish('#fca5a5')) + at(336, 114, 0.9, fish('#fde047'))) +
    label(102, 170, 'Nước ngọt', 'Fresh water', '#0e7490') + label(298, 170, 'Biển', 'Sea', '#1e3a8a'), 204);

  /* 7. Sunlight fades with depth: fewer and thinner rays, darker water. Bands are not to scale. */
  var picLight = card(rect(112, 40, 278, 60, '#bae6fd', null, 0) + rect(112, 100, 278, 76, '#1d6fa5', null, 0) + rect(112, 176, 278, 64, '#0b1f33', null, 0) + at(150, 24, 0.6, sun()) +
    [[152, 48], [184, 40], [350, 40], [378, 40]].map(function (p) { return line(p[0], p[1], p[0] - 14, p[1] + 52, '#facc15', 5); }).join('') + line(172, 108, 164, 138, '#fde68a', 2.5) + line(348, 108, 340, 134, '#fde68a', 2.5) +
    same(104, 48, '0 m', K, 22, 'end') + same(104, 108, '200 m', K, 22, 'end') + label(104, 176, '1 000 m', '1,000 m', K, 'end', 22) +
    [[42, 'Còn nắng', 'Sunlit'], [110, 'Mờ dần', 'Dim'], [180, 'Tối đen', 'Dark']].map(function (b) { return rect(196, b[0], 130, 56, '#ffffff', null, 8) + label(261, b[0] + 23, b[1], b[2], INK); }).join(''), 256);

  /* 8. The sea from the side: layers by depth, coast and open ocean by distance. Bands equal, as in the widget. */
  var picMarine = card(rect(112, 62, 278, 60, '#bae6fd', null, 0) + rect(112, 122, 278, 60, '#0284c7', null, 0) + rect(112, 182, 278, 66, '#082f49', null, 0) + path('M112,62V248H390V236Q300,240 262,226Q222,204 212,140Q206,96 178,88Q138,82 124,62Z', '#a8896c', '#78350f', 2) +
    [[250, 78], [276, 98], [306, 80], [372, 92], [190, 80]].map(function (p) { return circle(p[0], p[1], 5, '#e879f9', '#86198f'); }).join('') + at(340, 102, 0.6, fish('#f59e0b')) + at(270, 156, 0.95, fish('#e2e8f0')) + at(346, 146, 0.8, fish('#fca5a5')) + at(330, 226, 0.9, crab()) +
    label(164, 28, 'Ven bờ', 'Coast', BROWN) + label(312, 28, 'Vùng khơi', 'Open ocean', BLUE) +
    same(104, 82, '0 m', K, 22, 'end') + same(104, 130, '200 m', K, 22, 'end') + label(104, 188, '1 500 m', '1,500 m', K, 'end', 22), 260);

  /* b8bi-p5: a mountain top and the valley at its foot */
  var picConnect = card(path('M150,196L236,58L252,46L268,60L290,80L312,64L390,196Z', '#a8a29e', '#57534e', 2.5) + rect(10, 194, 380, 10, '#65a30d', null, 3) + [30, 62, 94, 126].map(function (x) { return at(x, 196, 0.85, tree()); }).join('') +
    at(244, 76, 0.28, tree('#65a30d')) + at(266, 88, 0.28, tree('#65a30d')) + at(290, 106, 0.28, tree('#65a30d')) + label(130, 34, 'Đỉnh núi', 'Mountain top', INK) + label(100, 228, 'Thung lũng', 'Valley', GREEN) + label(300, 228, 'Cùng vĩ độ', 'Same latitude', VIOLET), 260);

  var picSummary = card(rect(10, 14, 120, 90, '#dcfce7', GREEN, 10) + at(44, 98, 0.95, tree()) + at(94, 98, 1, pine()) + label(70, 130, 'Trên cạn', 'Land', GREEN) +
    rect(140, 14, 120, 90, '#ecfccb', '#0e7490', 10) + path('M144,88Q176,84 182,60Q190,38 218,40Q246,38 256,20V46Q230,48 224,68Q214,94 190,100H144Z', '#7dd3fc', '#0e7490', 2) + label(200, 130, 'Nước ngọt', 'Fresh water', '#0e7490') +
    rect(270, 14, 120, 90, '#bae6fd', '#1e3a8a', 10) + path('M273,46Q290,36 306,46Q324,56 340,46Q356,36 372,46L387,44V101H273Z', '#1d4ed8') + at(326, 74, 0.9, fish('#fca5a5')) + label(330, 130, 'Biển', 'Sea', '#1e3a8a'), 164);

  root.KL.registerLesson({
    id: 'b8-biosphere',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Vì sao Trái Đất có từ đồng rêu băng giá đến rừng nhiệt đới nhiều tầng và đại dương chia thành nhiều tầng sâu?',
      en: 'Why does Earth span from icy tundra to dense tropical forests, and how do ocean depths divide marine life?'
    },
    terms: [
      { vi: 'sinh quyển', en: 'biosphere' },
      { vi: 'khu sinh học (trên cạn, nước ngọt, biển)', en: 'biome (terrestrial, freshwater, marine)' },
      { vi: 'rừng mưa nhiệt đới', en: 'tropical rainforest' },
      { vi: 'vùng ven bờ và vùng khơi', en: 'coastal zone and open ocean' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Các khu sinh học trên Trái Đất', en: 'Biomes of the Earth' }, url: 'https://www.youtube.com/watch?v=txyQJ4P2gBM' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Sinh quyển', en: 'The biosphere' }, url: 'https://www.youtube.com/watch?v=mpZKVCTUbp8' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng sinh quyển', en: 'Lesson on the biosphere' }, url: 'https://www.youtube.com/watch?v=LSs8Phd8sKw' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Major biomes of the world explained', en: 'Major biomes of the world explained' },
        url: 'https://www.youtube.com/results?search_query=biomes+of+the+world+middle+school+science'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Ocean depth zones explained', en: 'Ocean depth zones explained' },
        url: 'https://www.youtube.com/results?search_query=ocean+depth+zones+photic+aphotic+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Bạch Mã và Núi Chúa đều ở miền Trung, đều sát biển. Chân núi Bạch Mã là rừng rậm xanh um. Sườn thấp của Núi Chúa phần lớn là bụi cây lùn, đầy gai.', en: 'Bach Ma and Nui Chua are both in central Viet Nam, both close to the sea. The foot of Bach Ma is dense green forest. The lower slopes of Nui Chua are mostly short, thorny bushes.'
        },
        prompt: {
          vi: 'Theo con, vì sao cây cối hai nơi khác nhau đến vậy?', en: 'Why do you think the plants of the two places are so different?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai chân núi sát biển. Bên trái cây to mọc kín, bên phải chỉ có bụi gai thấp và đá.',
            en: 'Two mountain feet by the sea. On the left tall trees grow close together; on the right only low thorny bushes and rocks.'
          }
        },
        options: [
          { text: { vi: 'Một nơi mưa rất nhiều, còn nơi kia quanh năm rất ít mưa', en: 'One place gets a lot of rain, the other gets very little all year' } },
          { text: { vi: 'Một nơi được người ta trồng rừng, còn nơi kia không ai trồng', en: 'People planted a forest in one place, and nobody did in the other' } },
          { text: { vi: 'Một nơi có đất sẫm màu, còn nơi kia có đất nhạt màu', en: 'One place has dark-coloured soil, the other has light-coloured soil' } },
          { text: { vi: 'Một nơi gần xích đạo hơn, nên cây ở đó lớn nhanh hơn hẳn', en: 'One place is nearer the equator, so its plants grow much faster' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Bạch Mã là một trong những nơi mưa nhiều nhất nước ta, còn Núi Chúa thuộc vùng khô nhất. Thiếu nước, cây thấp đi, lá nhỏ, nhiều gai để đỡ mất nước. Núi Chúa gần xích đạo hơn mà cây vẫn thấp.', en: 'Bach Ma is one of the wettest places in Viet Nam, and Nui Chua is in the driest region. Short of water, plants stay low, with small leaves and many thorns, and lose less water. Nui Chua is nearer the equator, yet its plants are low.'
        }
      },
      explore: {
        intro: {
          vi: 'Có ba trò. Mỗi trò con chọn một câu, đọc kỹ rồi **đoán trước**. Đoán xong mới thấy kết quả, và chỉ lần đoán đầu tiên được tính.',
          en: 'There are three games. In each one, pick a case, read it and **guess first**. The result shows only after your guess, and only your first guess counts.'
        },
        widget: 'b8-biosphere/biome-trek',
        tasks: [
          {
            id: 'rainforest',
            text: { vi: 'Trò “Đọc thẻ khí hậu”: xem nhiệt độ và lượng mưa rồi đoán khu sinh học. Đoán đúng ngay lần đầu 4 câu là xong.', en: 'Game “Read a climate card”: look at the temperature and the rain, then guess the biome. Get 4 cases right on the first guess to finish.' },
            auto: true
          },
          {
            id: 'extreme',
            text: { vi: 'Trò “Ai sống ở đâu?”: nơi rất lạnh, rất khô hay rất ẩm hợp với sinh vật nào? Đoán đúng ngay lần đầu 4 câu là xong.', en: 'Game “Who lives where?”: which living thing suits a very cold, a very dry or a very wet place? Get 4 cases right on the first guess to finish.' },
            auto: true
          },
          {
            id: 'marine',
            text: { vi: 'Trò “Tầng biển nào?”: đọc cách sống của con vật rồi đoán nó ở tầng nào. Đoán đúng ngay lần đầu 4 câu là xong.', en: 'Game “Which sea layer?”: read how the animal lives, then guess its layer. Get 4 cases right on the first guess to finish.' },
            auto: true
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: '**Sinh quyển** gồm mọi sinh vật cùng môi trường vô sinh ở **thạch quyển** (đất), **khí quyển** (không khí) và **thuỷ quyển** (nước).', en: 'The **biosphere** is all life plus its non-living surroundings in the **lithosphere** (soil), **atmosphere** (air) and **hydrosphere** (water).' },
                svg: picSphere,
                alt: { vi: 'Mặt cắt có chim trên không, cây và giun ở đất, cá dưới nước.', en: 'A cross-section with birds in the air, trees and a worm on land, and a fish in water.' }
              },
              {
                text: { vi: 'Cây cần đủ ấm và đủ nước. Vì vậy **nhiệt độ** và **độ ẩm** quyết định mỗi vùng thành **khu sinh học** nào.', en: 'Plants need enough warmth and enough water. So **temperature** and **moisture** decide which **biome** each region becomes.' },
                svg: picReason,
                alt: { vi: 'Càng lên trên càng nóng, càng sang phải càng nhiều mưa. Cây to mọc dày nhất ở góc vừa nóng vừa nhiều mưa.', en: 'Warmer towards the top, more rain towards the right. Trees are densest in the corner that is both hot and rainy.' }
              },
              {
                text: { vi: 'Vùng nóng mưa quanh năm có **rừng mưa nhiệt đới**. Mùa khô dài thì thành **savan** nhiều cỏ. Hiếm mưa thì thành **sa mạc**.', en: 'Hot lands with rain all year have **tropical rainforest**. A long dry season gives grassy **savanna**. Rare rain gives **desert**.' },
                svg: picHot,
                alt: { vi: 'Ba vùng nóng: rừng nhiều tầng dưới mưa, đồng cỏ có một cây thưa, cồn cát có xương rồng.', en: 'Three hot lands: layered forest in the rain, grassland with a lone tree, sand dunes with a cactus.' }
              },
              {
                text: { vi: 'Vùng lạnh có **rừng lá kim**. Nơi đất đóng băng, rễ khó xuống sâu, chỉ còn cây thấp của **đồng rêu hàn đới**.', en: 'Cold lands have **coniferous forest**. Where the ground is frozen, roots cannot go deep, so only mosses and low plants of the **tundra** grow.' },
                svg: picCold,
                alt: { vi: 'Bên trái cây lá kim cắm rễ vào đất. Bên phải cây thấp trên lớp đất mỏng, dưới là băng.', en: 'On the left conifers root in the soil. On the right low plants sit on thin soil above ice.' }
              },
              {
                text: { vi: 'Vùng ôn đới đủ mưa có **rừng ôn đới**, nhiều cây rụng lá tránh rét. Mưa ít hơn thì thành **đồng cỏ ôn đới**.', en: 'Temperate lands with enough rain have **temperate forest**, where many trees drop their leaves before winter. Less rain gives **temperate grassland**.' },
                svg: picMild,
                alt: { vi: 'Bên trái rừng cây lá vàng, lá cam. Bên phải đồng cỏ có một con bò rừng.', en: 'On the left a forest with yellow and orange leaves. On the right grassland with a bison.' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: { vi: 'Nhìn một vùng đất liền, con hỏi hai câu: nóng hay lạnh, mưa nhiều hay ít? Trước khi chọn cây để trồng, người ta cũng cần hỏi vậy.', en: 'For any land region, ask two questions: warm or cold, much rain or little? People need to ask the same before choosing what to plant.' }
          },
          {
            type: 'check',
            question: {
              id: 'b8bi-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Phần lớn nước ta có nhiệt độ trung bình năm trên 20 °C, mưa khoảng 1 400–2 400 mm mỗi năm. Theo cách chia ở lớp 8, nơi như vậy thuộc khu sinh học nào?', en: 'Most of Vietnam averages above 20 °C, with about 1,400–2,400 mm of rain a year. In the grade 8 classification, which biome is such a place in?' },
              explain: { vi: 'Cả nước nằm trong vùng nhiệt đới, phần lớn nóng và mưa nhiều. Vùng núi cao và nơi khô hơn có cây cối khác đi.', en: 'The whole country lies in the tropics, and most of it is warm and rainy. High mountains and drier places have different plants.' },
              options: [
                {
                  text: { vi: 'Savan, vì nóng quanh năm và chỉ mưa vừa phải', en: 'Savanna: hot all year with only moderate rain' },
                  feedback: { vi: 'Nóng thì đúng, nhưng 1 400–2 400 mm mỗi năm là mưa nhiều.', en: 'It is hot, but 1,400–2,400 mm a year is a lot of rain.' }
                },
                {
                  text: { vi: 'Rừng mưa nhiệt đới, vì vừa nóng vừa mưa nhiều', en: 'Tropical rainforest: both warm and very rainy' },
                  correct: true,
                  feedback: { vi: 'Nóng và mưa nhiều hợp với rừng mưa nhiệt đới.', en: 'Warmth and plenty of rain suit tropical rainforest.' }
                },
                {
                  text: { vi: 'Rừng ôn đới, vì có mùa đông dài và rất lạnh', en: 'Temperate forest: the winter is long and very cold' },
                  feedback: { vi: 'Trung bình trên 20 °C cả năm thì không có mùa đông dài và rất lạnh.', en: 'An average above 20 °C does not fit a long, very cold winter.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Dưới nước có khu **nước ngọt** (ao, hồ, sông, suối) và khu **biển**. Phần lớn loài cá chỉ hợp với một trong hai.', en: 'In water there are **freshwater** biomes (ponds, lakes, rivers, streams) and the **marine** biome. Most kinds of fish suit only one of the two.' },
                svg: picWaters,
                alt: { vi: 'Bên trái một hồ nhỏ và một dòng sông. Bên phải là biển có cá.', en: 'On the left a small lake and a river. On the right the sea with fish.' }
              },
              {
                text: { vi: 'Nước hút dần ánh nắng. Dưới 200 m chỉ còn ánh sáng rất yếu, dưới 1 000 m thì tối đen.', en: 'Water soaks up sunlight bit by bit. Below 200 m only very weak light is left, and below 1,000 m it is dark.' },
                svg: picLight,
                alt: { vi: 'Tia nắng nhiều ở lớp nước trên, thưa và mảnh ở lớp giữa, không còn ở lớp dưới.', en: 'Many sun rays in the top water, a few thin ones in the middle, none at the bottom.' }
              },
              {
                text: { vi: 'Theo chiều sâu, biển có **tầng mặt**, **tầng giữa**, **tầng đáy**. Theo chiều ngang, biển có **vùng ven bờ** và **vùng khơi**.', en: 'By depth, the sea has a **surface**, a **middle** and a **bottom** layer. By distance, it has **coastal waters** and the **open ocean**.' },
                svg: picMarine,
                alt: { vi: 'Mặt cắt biển: gần bờ nông, ra xa sâu dần; có vạch 0 m, 200 m và 1 500 m; tầng nào cũng có sinh vật.', en: 'The sea from the side: shallow near the coast, deeper far out; marks at 0 m, 200 m and 1,500 m; there is life in every layer.' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: { vi: '“Sa mạc nào cũng nóng” là chưa đúng. Sa mạc là nơi rất ít mưa. Ở sa mạc Gobi, đêm mùa đông thường lạnh tới −21 °C.', en: '“Every desert is hot” is not true. A desert is a place with very little rain. In the Gobi Desert, winter nights often reach −21 °C.' }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Ba ô: cây trên cạn, dòng sông nước ngọt, cá dưới biển.', en: 'Three panels: trees on land, a freshwater river, a fish in the sea.' }
        },
        keyPoints: [
          {
            text: { vi: 'Sinh quyển gồm sinh vật cùng đất, khí và nước của Trái Đất.', en: 'The biosphere spans life plus Earth’s soil, air, and water.' },
            svg: picSphere,
            alt: { vi: 'Chim trên không, cây và giun ở đất, cá dưới nước.', en: 'Birds in the air, trees and a worm on land, a fish in water.' }
          },
          {
            text: { vi: 'Khu trên cạn phân bố theo nhiệt độ và độ ẩm.', en: 'Land biomes follow temperature and moisture.' },
            svg: picTerrestrial,
            alt: { vi: 'Bốn nơi có khí hậu khác nhau, cây cối cũng khác nhau.', en: 'Four places with different climates and different plants.' }
          },
          {
            text: { vi: 'Đại dương chia theo độ sâu và khoảng cách tới bờ.', en: 'Oceans divide by depth and distance from shore.' },
            svg: picMarine,
            alt: { vi: 'Ba tầng nước biển, mỗi tầng có động vật khác nhau.', en: 'Three ocean layers, each with different animals.' }
          }
        ],
        links: [
          {
            lesson: 'b8-ecosystem',
            note: {
              vi: 'Ôn lại cấu trúc hệ sinh thái, chuỗi và lưới thức ăn tạo nên các khu sinh học lớn.',
              en: 'Review ecosystem structure and food webs that build up Earth’s large biomes.'
            }
          },
          {
            lesson: 'b8-ecological-factors',
            note: {
              vi: 'Xem lại cách nhiệt độ, ánh sáng, độ ẩm và giới hạn sinh thái quy định nơi sống của loài.',
              en: 'Revisit how temperature, light, moisture, and tolerance limits define where species live.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8bi-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Hồ Tây và sông Tiền đều là nước ngọt nhưng thuộc hai nhóm khác nhau. Người ta dựa vào đâu để chia nhóm?', en: 'West Lake and the Tien River are both fresh water but belong to different groups. What is the grouping based on?' },
            explain: { vi: 'Khu sinh học nước ngọt gồm nhóm nước đứng (ao, hồ, đầm) và nhóm nước chảy (sông, suối).', en: 'Freshwater biomes are divided into standing water (ponds, lakes, marshes) and flowing water (rivers, streams).' },
            options: [
              {
                text: { vi: 'Độ mặn: nước hồ mặn, còn nước sông thì ngọt', en: 'Salinity: lake water is salty, river water is fresh' },
                feedback: { vi: 'Đề cho biết cả hai đều là nước ngọt.', en: 'The question says both are fresh water.' }
              },
              {
                text: { vi: 'Dòng chảy: nước hồ đứng, còn nước sông chảy', en: 'Flow: lake water is still, while river water moves along' },
                correct: true,
                feedback: { vi: 'Nước đứng gồm ao, hồ, đầm. Nước chảy gồm sông, suối.', en: 'Still waters are ponds, lakes and marshes. Flowing waters are rivers and streams.' }
              },
              {
                text: { vi: 'Độ sâu: nơi sâu gọi là hồ, nơi nông là sông', en: 'Depth: deep places are lakes, shallow ones are rivers' },
                feedback: { vi: 'Có sông sâu hơn hồ, nên độ sâu không dùng để chia nhóm này.', en: 'Some rivers are deeper than lakes, so depth is not used for this grouping.' }
              }
            ]
          },
          {
            id: 'b8bi-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Tuấn nói: "Vùng khơi rộng hơn vùng ven bờ rất nhiều nên chắc chắn giàu loài hơn." Tuấn quên điều gì?', en: 'Tuan says: "The open ocean is far larger than coastal waters, so it must have more species." What does Tuan forget?' },
            explain: { vi: 'Vùng ven bờ nông, nhận nhiều ánh sáng và chất dinh dưỡng từ đất liền đổ ra nên thường có thành phần loài phong phú hơn vùng khơi.', en: 'Coastal waters are shallow and receive abundant sunlight and nutrients washed from land, supporting richer species diversity than the open sea.' },
            options: [
              {
                text: { vi: 'Ven bờ nông, nhiều nắng và chất dinh dưỡng nên thường giàu loài hơn', en: 'Coasts are shallow, sunny and rich in nutrients, so often richer in species' },
                correct: true,
                feedback: { vi: 'Điều kiện sống tốt quan trọng hơn diện tích.', en: 'Good living conditions matter more than area.' }
              },
              {
                text: { vi: 'Vùng khơi thật ra nhỏ hơn vùng ven bờ nên mới có ít loài hơn', en: 'The open ocean is really smaller than the coasts, so it has fewer species' },
                feedback: { vi: 'Vùng khơi rộng hơn nhiều, Tuấn nói đúng chỗ này.', en: 'The open ocean is much larger; Tuan is right about that.' }
              },
              {
                text: { vi: 'Vùng khơi có nước quá mặn nên không có sinh vật nào sống được', en: 'Open-ocean water is too salty for any living thing to survive there' },
                feedback: { vi: 'Ngoài khơi vẫn có tảo, cá ngừ, cá mập và nhiều loài khác.', en: 'The open ocean still has algae, tuna, sharks and many other species.' }
              }
            ]
          },
          {
            id: 'b8bi-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Một vùng rừng mưa nhiệt đới ngày càng ít mưa trong hàng trăm năm, nhiệt độ vẫn nóng. Khu sinh học ở đó có thể đổi thế nào?', en: 'A tropical rainforest area gets less and less rain over hundreds of years while staying hot. How may its biome change?' },
            explain: { vi: 'Ở vùng nhiệt đới (nền nhiệt nóng), khi độ ẩm giảm dần, thảm thực vật có thể chuyển sang savan (ẩm trung bình) hoặc sa mạc (khô hạn kéo dài).', en: 'In warm tropical climates, dropping moisture can gradually shift rainforest toward savanna (moderate moisture) or desert (arid).' },
            options: [
              {
                text: { vi: 'Thành rừng ôn đới, vì cây sẽ rụng lá khi ít mưa', en: 'To temperate forest, because trees drop leaves when dry' },
                feedback: { vi: 'Rừng ôn đới cần khí hậu mát hơn. Vùng này vẫn nóng.', en: 'Temperate forest needs a cooler climate. This area is still hot.' }
              },
              {
                text: { vi: 'Thành savan, rồi thành sa mạc nếu mưa còn rất ít', en: 'To savanna, and later to desert if hardly any rain is left' },
                correct: true,
                feedback: { vi: 'Vẫn nóng nhưng khô dần thì cây to thưa đi, cỏ nhiều lên.', en: 'Hot but ever drier: tall trees thin out and grass spreads.' }
              },
              {
                text: { vi: 'Vẫn là rừng mưa, vì nhiệt độ ở đó không thay đổi', en: 'Still rainforest, because the temperature has not changed' },
                feedback: { vi: 'Nhiệt độ chưa đủ. Rừng mưa còn cần mưa nhiều.', en: 'Temperature is not enough. Rainforest also needs plenty of rain.' }
              }
            ]
          },
          {
            id: 'b8bi-p4',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Tàu nghiên cứu ở ngoài khơi cần lấy mẫu tảo quang hợp. Nên lấy nước ở độ sâu nào?', en: 'A research ship in the open ocean needs samples of photosynthetic algae. At what depth should it collect water?' },
            explain: { vi: 'Tảo quang hợp cần ánh sáng Mặt Trời nên tập trung chủ yếu ở tầng nước mặt (0 – 200 m), nơi ánh sáng chiếu tới mạnh nhất.', en: 'Photosynthetic algae require sunlight, so they concentrate mainly in the sunlit surface zone (0 – 200 m).' },
            options: [
              {
                text: { vi: 'Khoảng 4 000 m', en: 'About 4,000 m' },
                feedback: { vi: 'Ở 4 000 m không còn ánh sáng mặt trời nên tảo không quang hợp được.', en: 'No sunlight reaches 4,000 m, so algae cannot photosynthesise there.' }
              },
              {
                text: { vi: 'Khoảng 100 m', en: 'About 100 m' },
                correct: true,
                feedback: { vi: 'Tầng nước mặt, tới khoảng 200 m, còn ánh sáng cho tảo quang hợp.', en: 'The surface layer, down to about 200 m, still has light for algae to photosynthesise.' }
              },
              {
                text: { vi: 'Khoảng 900 m', en: 'About 900 m' },
                feedback: { vi: 'Ở 900 m ánh sáng rất yếu, không đủ cho tảo quang hợp.', en: 'At 900 m light is very weak, too little for algae to photosynthesise.' }
              }
            ]
          },
          {
            id: 'b8bi-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Núi cao có cây nhỏ thưa, dưới thung lũng có cây to.', en: 'A high mountain with small sparse trees and a valley with big trees.' }
            },
            prompt: { vi: 'Đỉnh Fansipan và thung lũng dưới chân núi gần như cùng một vĩ độ. Vì sao cây cối hai nơi khác nhau?', en: 'The top of Fansipan and the valley below lie at almost the same latitude. Why do different plants grow there?' },
            explain: { vi: 'Nhiệt độ và độ ẩm quyết định loài nào sống được. Hai yếu tố này thay đổi theo vĩ độ và cả theo độ cao.', en: 'Temperature and moisture decide which species can survive. Both change with latitude and also with height.' },
            options: [
              {
                text: { vi: 'Lên cao thì lạnh hơn, nên loài cây sống được cũng khác', en: 'It is colder higher up, so the plants that can survive there differ' },
                correct: true,
                feedback: { vi: 'Khí hậu đổi theo cả độ cao, nên hệ sinh thái cũng đổi.', en: 'Climate changes with height too, so the ecosystem changes.' }
              },
              {
                text: { vi: 'Đỉnh núi gần Mặt Trời hơn nên nóng và khô hơn hẳn', en: 'The top is nearer the Sun, so it is far hotter and drier' },
                feedback: { vi: 'Vài nghìn mét là quá nhỏ so với khoảng cách tới Mặt Trời. Con thử nghĩ xem người leo núi cao mang theo quần áo gì.', en: 'A few thousand metres is tiny next to the distance to the Sun. Think about what clothes mountain climbers take with them.' }
              },
              {
                text: { vi: 'Cùng vĩ độ thì khí hậu như nhau, chỉ khác do người trồng', en: 'Same latitude, same climate; people planted them differently' },
                feedback: { vi: 'Đi từ thung lũng lên đỉnh, vĩ độ gần như giữ nguyên. Con tìm xem còn điều gì thay đổi trên đường đi.', en: 'From the valley to the top, latitude hardly changes. Look for what else changes along the way.' }
              }
            ]
          },
          {
            id: 'b8bi-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: { vi: 'Đi từ gần Bắc Cực về xích đạo, luôn qua vùng đủ ẩm, con sẽ gặp các khu sinh học theo thứ tự nào?', en: 'Travelling from near the North Pole to the equator, always through moist regions, in what order do you meet the biomes?' },
            explain: { vi: 'Từ cực về xích đạo (nhiệt độ tăng dần) ở vùng đủ ẩm, thứ tự là: đồng rêu hàn đới → rừng lá kim → rừng ôn đới → rừng mưa nhiệt đới.', en: 'From poles to equator (warming climate) in moist zones: tundra → coniferous forest → temperate forest → tropical rainforest.' },
            options: [
              {
                text: { vi: 'Rừng lá kim → Đồng rêu hàn đới → Rừng ôn đới → Rừng mưa nhiệt đới', en: 'Coniferous forest → Tundra → Temperate forest → Tropical rainforest' },
                feedback: { vi: 'Con so lại hai khu đầu tiên. Ở khu nào lạnh tới mức cây to không mọc nổi?', en: 'Compare the first two again. Which one is so cold that tall trees cannot grow?' }
              },
              {
                text: { vi: 'Đồng rêu hàn đới → Rừng lá kim → Rừng ôn đới → Rừng mưa nhiệt đới', en: 'Tundra → Coniferous forest → Temperate forest → Tropical rainforest' },
                correct: true,
                feedback: { vi: 'Nhiệt độ tăng dần từ cực về xích đạo.', en: 'It gets warmer from the pole to the equator.' }
              },
              {
                text: { vi: 'Đồng rêu hàn đới → Rừng ôn đới → Rừng lá kim → Rừng mưa nhiệt đới', en: 'Tundra → Temperate forest → Coniferous forest → Tropical rainforest' },
                feedback: { vi: 'Con so lại hai khu rừng ở giữa. Loại cây nào chịu được mùa đông dài hơn?', en: 'Compare the two forests in the middle again. Which kind of tree can stand a longer winter?' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Con chọn việc vừa sức để bảo vệ sinh quyển, rồi tìm nơi sống của vài loài quen thuộc.', en: 'Choose things you can do to protect the biosphere, then find where some familiar species live.'
        },
        questions: [
          {
            id: 'b8bi-a1',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Nêu 2 việc làm cụ thể, an toàn mà học sinh lớp 8 có thể thực hiện ở nhà hoặc ở trường (hoặc cùng bố mẹ, thầy cô) để góp phần bảo vệ sinh quyển.',
              en: 'Give 2 concrete, safe actions an 8th-grade student can do at home or school (or with parents/teachers) to help protect the biosphere.'
            },
            explain: {
              vi: 'Học sinh có thể bảo vệ sinh quyển từ những việc vừa sức: trồng cây ở sân trường, phân loại rác, hạn chế nhựa dùng một lần, tiết kiệm điện nước; không tự ý đi nhặt rác một mình dọc bờ sông hay bờ biển vì nguy hiểm.',
              en: 'Students can protect the biosphere safely by planting trees at school, sorting waste, cutting single-use plastics, and saving energy/water; never pick up trash alone along riverbanks or coastlines.'
            },
            model: {
              vi: 'Ở trường và ở nhà, con có thể trồng cây xanh, phân loại rác tái chế, giảm đồ nhựa dùng một lần và tiết kiệm điện, nước. Khi dọn vệ sinh môi trường, con luôn đi cùng bố mẹ hoặc thầy cô, không tự ý nhặt rác một mình dọc bờ sông hay bờ biển.',
              en: 'At school and home, I can plant trees, sort recyclables, cut single-use plastics, and save electricity and water. For cleanups, I always go with parents or teachers and never pick up trash alone along riverbanks or coastlines.'
            },
            points: [
              { vi: 'Trồng, chăm sóc cây xanh ở nhà hoặc sân trường; hạn chế đồ nhựa dùng một lần.', en: 'Plant and care for trees at home or school; reduce single-use plastics.' },
              { vi: 'Tiết kiệm điện, nước, giấy và phân loại rác tái chế hằng ngày.', en: 'Save electricity, water, and paper, and sort recyclables daily.' },
              { vi: 'Đi cùng người lớn; không tự nhặt rác một mình ở bờ sông, bờ biển.', en: 'Go with adults; never pick up trash alone along rivers or coasts.' }
            ]
          },
          {
            id: 'b8bi-a2',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Chuồn chuồn đẻ trứng xuống ao, ấu trùng lớn lên trong nước, con trưởng thành bay đi săn muỗi. Vòng đời này diễn ra chủ yếu ở hai quyển nào?', en: 'Dragonflies lay eggs in ponds, the larvae grow in water, and adults fly off to hunt mosquitoes. In which two spheres does this life cycle mainly take place?' },
            explain: { vi: 'Nhiều loài sống ở hơn một quyển. Sinh quyển gồm sự sống ở cả đất, nước và không khí, nối với nhau.', en: 'Many species live in more than one sphere. The biosphere is life in soil, water and air, all linked together.' },
            options: [
              {
                text: { vi: 'Thạch quyển và khí quyển', en: 'Lithosphere and atmosphere' },
                feedback: { vi: 'Con đọc lại chỗ ấu trùng lớn lên. Nơi đó là đất hay là nước?', en: 'Read again where the larvae grow up. Is it soil or water?' }
              },
              {
                text: { vi: 'Thuỷ quyển và khí quyển', en: 'Hydrosphere and atmosphere' },
                correct: true,
                feedback: { vi: 'Ấu trùng ở trong nước, con trưởng thành bay trong không khí.', en: 'Larvae live in water and adults fly in the air.' }
              },
              {
                text: { vi: 'Thạch quyển và thuỷ quyển', en: 'Lithosphere and hydrosphere' },
                feedback: { vi: 'Con đọc lại chỗ con trưởng thành săn mồi. Nơi đó là đất hay là không khí?', en: 'Read again where the adults hunt. Is it in the soil or in the air?' }
              }
            ]
          },
          {
            id: 'b8bi-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Cá tra sống ở sông Hậu, cá ngừ sống ngoài khơi, sao la sống trong rừng Trường Sơn. Ba loài lần lượt thuộc nhóm khu sinh học nào?', en: 'Tra catfish live in the Hau River, tuna in the open ocean, and saola in the Truong Son forest. Which biome groups do they belong to, in that order?' },
            explain: { vi: 'Muốn biết một loài thuộc nhóm nào, con xem nơi nó sống là đất liền, nước ngọt hay biển.', en: 'To find a species’ group, check whether it lives on land, in fresh water or in the sea.' },
            options: [
              {
                text: { vi: 'Nước ngọt, biển, trên cạn', en: 'Freshwater, marine, land' },
                correct: true,
                feedback: { vi: 'Sông là nước ngọt, vùng khơi là biển, rừng là trên cạn.', en: 'A river is fresh water, the open ocean is marine, a forest is on land.' }
              },
              {
                text: { vi: 'Biển, nước ngọt, trên cạn', en: 'Marine, freshwater, land' },
                feedback: { vi: 'Con xem lại hai loài cá. Loài nào sống ở nơi nước mặn?', en: 'Look at the two fish again. Which one lives in salt water?' }
              },
              {
                text: { vi: 'Nước ngọt, trên cạn, biển', en: 'Freshwater, land, marine' },
                feedback: { vi: 'Con xem lại hai loài sau. Loài nào có chân và đi trên mặt đất?', en: 'Look at the last two again. Which one has legs and walks on the ground?' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8bi-r1',
            front: { vi: 'Sinh quyển là gì?', en: 'What is the biosphere?' },
            back: { vi: 'Toàn bộ sinh vật sống trên Trái Đất cùng nhân tố vô sinh trong thạch quyển, khí quyển và thuỷ quyển.', en: 'All living organisms on Earth and abiotic factors across lithosphere, atmosphere, and hydrosphere.' }
          },
          {
            id: 'b8bi-r2',
            front: { vi: 'Hai yếu tố chính quyết định khu sinh học trên cạn?', en: 'Two main factors shaping terrestrial biomes?' },
            back: { vi: 'Nhiệt độ (nóng hay lạnh) và độ ẩm (mưa nhiều hay ít).', en: 'Temperature (warm or cold) and moisture (much or little rain).' }
          },
          {
            id: 'b8bi-r3',
            front: { vi: 'Phần lớn nước ta thuộc khu sinh học nào?', en: 'Which biome does most of Vietnam belong to?' },
            back: { vi: 'Phần lớn là rừng mưa nhiệt đới: nóng, mưa nhiều. Núi cao và nơi khô có cây cối khác.', en: 'Mostly tropical rainforest: warm and rainy. High mountains and dry places have different plants.' }
          },
          {
            id: 'b8bi-r4',
            front: { vi: 'Hai nhóm của khu sinh học nước ngọt?', en: 'Two groups of freshwater biomes?' },
            back: { vi: 'Nước đứng (ao, hồ, đầm) và nước chảy (sông, suối).', en: 'Standing water (ponds, lakes) and flowing water (rivers, streams).' }
          },
          {
            id: 'b8bi-r5',
            front: { vi: 'Ba tầng độ sâu của khu sinh học biển?', en: 'Three depth zones of the marine biome?' },
            back: { vi: 'Tầng mặt (0–200 m: sinh vật nổi), tầng giữa (200–1 500 m: tự bơi), tầng đáy (từ 1 500 m tới đáy: động vật đáy).', en: 'Surface (0–200 m: plankton), middle (200–1,500 m: swimmers), bottom (from 1,500 m to the sea floor: bottom-dwelling animals).' }
          },
          {
            id: 'b8bi-r6',
            front: { vi: 'Giữa vùng ven bờ và vùng khơi, nơi nào giàu loài hơn?', en: 'Between coastal waters and open ocean, which is richer in species?' },
            back: { vi: 'Vùng ven bờ (nông, nhiều ánh sáng và dinh dưỡng từ đất liền).', en: 'Coastal zone (shallow, sunlit, and nutrient-rich from land runoff).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
