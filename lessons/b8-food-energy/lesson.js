/* Lesson: b8-food-energy — Ăn cơm hay ăn thịt: năng lượng hao đi đâu? Dòng năng lượng qua các bậc dinh dưỡng, tháp năng lượng, chất độc tích dần, bỏ phí thức ăn (KHTN 8, Chương VIII Bài 44). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Năng lượng qua các bậc, tháp năng lượng luôn đứng, tháp số lượng có thể ngược (200 cây nuôi 150 000 côn trùng ăn lá), chuỗi ngắn vì hết năng lượng, suối Silver Springs 14,48%,
 *   thú và chim tốn nhiều năng lượng để giữ ấm hơn cá, côn trùng (sâu tích khoảng 18%): OpenStax, Biology 2e, mục 46.2, https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems .
 * - Trung bình khoảng 10%, phần còn lại thành nhiệt, phân, xác: National Geographic Education, https://education.nationalgeographic.org/resource/energy-flow-and-10-percent-rule/ .
 *   Lindeman (1942) dẫn các số từ 0,1% tới 37,5%: https://en.wikipedia.org/wiki/Ecological_efficiency (nguồn thứ cấp).
 * - Thức ăn khô để có 1 kg phần ăn được: gà 3,3 kg, lợn 6,4 kg, bò 25 kg (kể cả cỏ); năng lượng vào thịt gà 13%, lợn 8,6%, bò 1,9%, trứng 19%, sữa 24%:
 *   Our World in Data theo Alexander và cs. 2016 (Global Environmental Change 41, 88–98), https://ourworldindata.org/grapher/feed-required-to-produce-one-kilogram-of-meat-or-dairy-product , https://ourworldindata.org/grapher/energy-efficiency-of-meat-and-dairy-production .
 * - Khoảng hai phần ba đồng cỏ không trồng trọt được: https://ourworldindata.org/land-use-diets (dẫn Mottet và cs. 2017; Poore và Nemecek 2018). Khoảng 86% thức ăn chăn nuôi người không ăn được:
 *   Mottet và cs. 2017 (FAO), tóm tắt ở https://www.feedipedia.org/content/86-livestock-animal-feeds-do-not-compete-food .
 * - Hổ: khoảng 50 con mồi một năm, bắt khoảng 10% đàn mồi (trích đoạn); 3,2–16,8 con hổ trên 100 km² ở 11 nơi tại Ấn Độ (tóm tắt qua PubMed): Karanth và cs. 2004, https://doi.org/10.1073/pnas.0306210101 .
 * - DDT ở cửa sông Long Island: 0,04 phần triệu ở sinh vật phù du, 75 phần triệu ở một con mòng biển: Woodwell và cs. 1967 (tóm tắt qua PubMed), https://doi.org/10.1126/science.156.3776.821 .
 *   Bền, tích trong mỡ, công ước Stockholm chỉ còn cho dùng để trừ muỗi sốt rét: https://www.epa.gov/ingredients-used-pesticide-products/ddt-brief-history-and-status .
 *   Vỏ trứng mỏng, chim ăn cá bị nặng, chim đông lại sau lệnh cấm 1972: https://www.epa.gov/archive/epa/aboutepa/eagles-other-birds-thrive-after-epas-1972-ddt-ban.html .
 * - Bỏ phí 19% thức ăn đã tới người mua, 60% từ hộ gia đình, 79 kg mỗi người một năm: UNEP, Food Waste Index 2024, đọc qua https://news.un.org/en/story/2024/03/1148036 .
 * - Thịt, trứng, sữa cho đạm tốt, sắt, vitamin B12, quan trọng ở tuổi đang lớn: FAO 25/4/2023, https://www.fao.org/newsroom/detail/meat-eggs-and-milk-essential-source-of-nutrients-new-fao-report-says-250423/en .
 *   Trẻ ăn chay vẫn đủ chất nếu ăn đa dạng, để ý sắt, B12, hỏi bác sĩ: Viện Hàn lâm Nhi khoa Hoa Kỳ, https://www.healthychildren.org/English/tips-tools/ask-the-pediatrician/Pages/My-child-wants-to-be-a-vegetarian-Is-that-ok.aspx .
 * - Gà mùa rét cần thêm năng lượng để giữ ấm, che gió lùa mà vẫn để thoáng khí: Ohio State University Extension, https://ohioline.osu.edu/factsheet/anr-66 ; ăn thêm tới 25%: University of New Hampshire Extension, https://extension.unh.edu/blog/2024/02/how-should-i-take-care-backyard-chickens-winter .
 * Hình vẽ để hiểu, con vật không theo tỉ lệ. Số trong trò chơi và số ghi "giả sử" trong câu hỏi là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', ORANGE = '#c2410c';
  /** Two languages; in Vietnamese a number stays on one line with its thousands and its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:\d{3}|kg|g|J|con|người|phần|tuổi|km²)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  /** Puts a drawing at (x, y), k times as big; back = true turns it to face left. */
  function at(x, y, k, s, back) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (back ? -k : k) + ' ' + k + ')">' + s + '</g>'; }
  function eye(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 2.5) + '" fill="#0f172a"/>'; }
  function box(x, y, w, h, fill, stroke, name) { return '<rect' + (name ? ' class="' + name + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2.5"/>'; }

  /* Living things, each about 100 wide, standing on y = 30 and facing right. */
  function cow(c) { return shape('M-34,8 V30 H-24 V10 Z M-20,8 V30 H-10 V10 Z M14,8 V30 H24 V10 Z M26,8 V30 H36 V8 Z', c) + shape('M-42,-14 Q-40,-22 -28,-22 H28 Q40,-22 40,-8 V8 Q38,14 28,14 H-30 Q-42,14 -42,2 Z', c) + shape('M34,-26 Q46,-32 58,-24 L64,-8 Q60,0 50,-2 L36,-8 Z', c) + path('M42,-28 Q40,-38 48,-40 M-42,-12 Q-52,-4 -48,12', LINE, 3.5) + eye(52, -18, 2.6); }
  function hen(c) { return path('M-4,18 V30 H4 M8,18 V30 H16', '#d97706', 3.5) + shape('M-40,-20 Q-30,-2 -10,-6 Q8,-8 14,-26 Q30,-34 34,-18 Q36,14 6,20 Q-30,22 -40,-20 Z', c || '#fdba74') + shape('M34,-22 L46,-17 L34,-13 Z', '#facc15', '#a16207') + shape('M16,-28 Q16,-40 22,-32 Q26,-42 29,-30 Z', '#ef4444', RED, 2) + eye(27, -20, 2.6) + path('M-18,2 Q-6,12 6,2', '#9a3412', 3); }
  function fish(c) { return shape('M-26,4 L-50,-12 V20 Z', c) + '<ellipse cx="6" cy="4" rx="38" ry="18" fill="' + c + '" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M16,-6 Q10,4 16,14', LINE, 2.5) + eye(30, 0, 3); }
  function tiger() { return shape('M-34,6 V30 H-24 V8 Z M22,6 V30 H32 V6 Z M-18,8 V30 H-10 V8 Z M10,8 V30 H18 V8 Z', '#fb923c') + shape('M-42,-8 Q-34,-20 0,-18 Q30,-20 36,-6 Q36,12 20,12 H-28 Q-42,12 -42,-8 Z', '#fb923c') + '<circle cx="46" cy="-14" r="16" fill="#fb923c" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="37" cy="-29" r="5" fill="#fb923c" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="55" cy="-29" r="5" fill="#fb923c" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M-26,-16 V-2 M-14,-17 V0 M-2,-17 V-2 M10,-17 V0 M22,-17 V-4 M-42,-4 Q-58,-8 -56,-26', INK, 3.5) + eye(42, -16, 2.2) + eye(52, -16, 2.2) + path('M44,-7 H50', INK, 2.5); }
  function deer(c) { return path('M-24,8 V30 M-14,8 V30 M12,8 V30 M22,8 V30', '#92400e', 5) + shape('M-34,-10 Q-20,-16 14,-14 L26,-34 L34,-30 L26,2 Q18,12 -22,12 Q-36,8 -34,-10 Z', c || '#d6a36a') + shape('M22,-40 Q34,-46 48,-32 Q44,-26 28,-28 Z', c || '#d6a36a') + path('M26,-42 L18,-58 M22,-50 L12,-52 M32,-43 L34,-60 M33,-52 L42,-56', '#78350f', 3) + eye(36, -36, 2.2); }
  function duck() { return path('M-2,18 V30 H8 M12,18 V30 H22', '#ea580c', 3.5) + shape('M-44,-14 Q-34,4 -8,0 Q14,-2 14,-22 Q18,-38 30,-32 Q40,-24 32,-10 Q36,18 2,20 Q-34,20 -44,-14 Z', '#fef9c3') + shape('M35,-24 Q46,-24 54,-18 Q48,-13 35,-15 Z', '#fb923c', '#9a3412') + eye(28, -24, 2.6) + path('M-20,6 Q-6,14 8,6', '#a16207', 3); }
  /** Osprey: a white-bellied bird with spread wings. */
  function osprey() { return shape('M-4,-4 Q-34,-34 -60,-18 Q-38,-10 -20,12 Z M10,-4 Q34,-36 60,-22 Q42,-10 24,10 Z', '#78716c') + shape('M-18,20 Q-22,-6 4,-12 Q26,-10 22,14 Q4,30 -18,20 Z', '#fafaf9') + '<circle cx="10" cy="-18" r="11" fill="#fafaf9" stroke="' + LINE + '" stroke-width="2.5"/>' + shape('M20,-20 L32,-13 L20,-11 Z', '#475569') + path('M4,-20 H20', '#57534e', 4) + eye(14, -19, 2); }
  function rice(x, y, k) { return at(x, y, k, path('M0,30 Q-2,-6 -20,-26 M0,30 V-20 M0,30 Q2,-6 22,-24 M0,26 Q-22,14 -28,-4 M0,26 Q22,14 28,-2', '#65a30d', 4.5) + [[-20, -26], [0, -22], [22, -24]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + (p[1] - 6) + '" rx="5" ry="11" fill="#facc15" stroke="#a16207" stroke-width="2"/>'; }).join('')); }
  function grass(x, y, k) { return at(x, y, k || 1, path('M-14,30 Q-14,14 -22,2 M-6,30 V-4 M4,30 Q4,12 10,-2 M14,30 Q16,18 24,8', '#16a34a', 4.5)); }
  function tree(x, y, k) { return at(x, y, k || 1, '<rect x="-5" y="-6" width="10" height="36" fill="#92400e"/><circle cx="0" cy="-26" r="24" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>'); }
  function person(x, y, k, c) { return at(x, y, k, '<circle cx="0" cy="-34" r="13" fill="#fcd9b6" stroke="#334155" stroke-width="2.5"/><path d="M-18,30 V-4 Q-16,-18 0,-18 Q16,-18 18,-4 V30 Z" fill="' + c + '" stroke="#334155" stroke-width="2.5"/>'); }
  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += 'M' + (x + (r + 6) * Math.cos(a)).toFixed(1) + ',' + (y + (r + 6) * Math.sin(a)).toFixed(1) + ' L' + (x + (r + 14) * Math.cos(a)).toFixed(1) + ',' + (y + (r + 14) * Math.sin(a)).toFixed(1) + ' '; } return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fde047" stroke="#eab308" stroke-width="3"/>' + path(s, '#eab308', 3.5); }
  function wave(x, y) { return path('M' + x + ',' + y + ' q-7,-8 0,-16 q7,-8 0,-16', RED, 4); }
  function sack(x, y, k) { return at(x, y, k, shape('M-26,30 Q-36,0 -18,-20 H18 Q36,0 26,30 Z', '#e7c08a', '#78350f') + shape('M-18,-20 Q-24,-34 -14,-32 H14 Q24,-34 18,-20 Z', '#fde68a', '#78350f') + '<ellipse cx="0" cy="6" rx="8" ry="15" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>'); }
  function bowl(x, y, k) { return at(x, y, k, '<ellipse cx="0" cy="-2" rx="26" ry="14" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + shape('M-30,0 H30 Q26,28 0,30 Q-26,28 -30,0 Z', '#93c5fd')); }

  /* Hook: the same sack of maize, two ways to use it; no result. */
  var figHook = card(sack(48, 112, 1.1) + S.arrow(92, 84, 150, 58, LINE) + S.arrow(92, 128, 150, 158, LINE) + [230, 270, 310, 350].map(function (x, i) { return person(x, 50, 0.72, ['#93c5fd', '#fdba74', '#86efac', '#f9a8d4'][i]); }).join('') + at(196, 160, 0.72, hen()) + S.arrow(240, 162, 280, 162, LINE) + person(322, 164, 0.72, '#93c5fd') + S.t(362, 176, '?', '?', { size: 36, weight: 700, fill: BLUE }) +
    lab(282, 95, '100 người ăn ngô', '100 people eat it', INK) + lab(200, 212, 'gà ăn ngô, người ăn gà', 'hens eat it, people eat hens'), 246);

  /* Learning part 1. */
  var figSun = card(sun(66, 54, 24) + S.arrow(112, 66, 172, 88, '#ca8a04') + rice(212, 102, 1.25) + rice(268, 102, 1.25) + rice(324, 102, 1.25) + box(168, 140, 212, 14, '#a16207') + lab(66, 128, 'nắng', 'sunlight') + lab(228, 184, 'năng lượng nằm trong cây', 'energy stored in plants', GREEN), 216);
  var figHeat = card(at(110, 98, 1.25, hen()) + wave(84, 54) + wave(112, 44) + wave(140, 42) + path('M40,84 H22 M42,102 H18 M46,120 H26', LINE, 4) + at(290, 96, 1.25, cow('#d6a36a')) + wave(262, 56) + wave(290, 56) + wave(318, 52) + lab(200, 170, 'toả thành nhiệt', 'given off as heat', RED), 202);
  function bone(x, y) { return path('M' + x + ',' + y + ' l34,-12', '#a8a29e', 9) + '<circle cx="' + (x - 3) + '" cy="' + (y - 5) + '" r="6" fill="#a8a29e"/><circle cx="' + (x + 2) + '" cy="' + (y + 6) + '" r="6" fill="#a8a29e"/><circle cx="' + (x + 32) + '" cy="' + (y - 18) + '" r="6" fill="#a8a29e"/><circle cx="' + (x + 38) + '" cy="' + (y - 7) + '" r="6" fill="#a8a29e"/>'; }
  var figLeft = card(path('M60,30 V74', '#65a30d', 6) + path('M60,74 q-20,8 -30,34 M60,74 q-4,18 -8,38 M60,74 q8,18 6,38 M60,74 q20,8 30,32', '#a16207', 4) + bone(166, 84) + shape('M290,112 Q288,96 306,94 Q304,80 322,78 Q330,62 338,78 Q356,80 354,94 Q372,96 370,112 Z', '#92400e', '#451a03') + lab(60, 146, 'gốc, rễ', 'roots') + lab(186, 146, 'xương', 'bones') + lab(330, 146, 'phân', 'droppings'), 180);
  function tenth() { var s = ''; for (var i = 0; i < 100; i++) s += '<rect class="' + (i >= 90 ? 'kept' : 'spent') + '" x="' + (24 + 15 * (i % 10)) + '" y="' + (12 + 15 * Math.floor(i / 10)) + '" width="13" height="13" fill="' + (i >= 90 ? '#16a34a' : '#fecaca') + '" stroke="' + (i >= 90 ? GREEN : '#fca5a5') + '" stroke-width="1.5"/>'; return s; }
  var figTenth = card(tenth() + lab(196, 76, 'hao đi', 'spent', RED, 'start') + lab(196, 154, 'sang bậc sau', 'passed on', GREEN, 'start'), 190);
  /** Three layers drawn to scale, 100 : 10 : 1 (300, 30 and 3 wide). */
  var figPyr = card(box(198.5, 22, 3, 44, '#ea580c', '', 'layer') + box(185, 70, 30, 44, '#d6a36a', '', 'layer') + box(50, 118, 300, 56, '#86efac', '', 'layer') + at(284, 46, 0.5, tiger()) + at(284, 100, 0.55, deer()) + lab(96, 32, 'hổ: 1', 'tigers: 1') + lab(96, 82, 'nai: 10', 'deer: 10') + lab(200, 142, 'cỏ cây: 100', 'plants: 100', GREEN), 186);

  /* Learning part 2. */
  function bugs() { var s = ''; for (var i = 0; i < 24; i++) { var a = i * 2.4, r = 12 + 1.9 * i; s += '<ellipse class="bug" cx="' + (110 + r * Math.cos(a)).toFixed(1) + '" cy="' + (72 + 0.92 * r * Math.sin(a)).toFixed(1) + '" rx="5" ry="3.4" fill="#fde047" stroke="#713f12" stroke-width="1.6"/>'; } return s; }
  var figTree = card('<rect x="100" y="110" width="20" height="52" fill="#92400e"/><circle cx="110" cy="72" r="64" fill="#4d9f5b" stroke="#166534" stroke-width="3"/>' + bugs() + box(292, 44, 16, 40, '#fde047', '#a16207') + box(220, 88, 160, 40, '#86efac', GREEN) + lab(121, 192, '1 cây, nhiều sâu', '1 tree, many insects') + lab(300, 160, 'năng lượng', 'energy'), 226);
  var figTiger = card(box(0, 104, 400, 50, '#d9f0c8') + [28, 72, 116, 284, 328, 372].map(function (x, i) { return tree(x, 84 + 8 * (i % 2), 1.15); }).join('') + at(200, 96, 0.95, tiger()) + [40, 92, 144, 256, 308, 360].map(function (x) { return at(x, 136, 0.36, deer()); }).join('') + lab(200, 186, '1 hổ cần cả cánh rừng', '1 tiger needs a whole forest'), 218);
  /** Bars to scale: 7 px for 1 kg of dry feed. */
  function feed(y, kg, art, c) { return art + box(100, y, 7 * kg, 30, c, LINE, 'feed'); }
  var figFeed = card(feed(24, 3.3, at(50, 44, 0.62, hen()), '#fdba74') + feed(82, 6.4, at(50, 100, 0.6, shape('M-30,10 V30 H-20 V10 Z M16,10 V30 H26 V10 Z', '#f9a8d4') + '<ellipse cx="-2" cy="0" rx="38" ry="20" fill="#f9a8d4" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="38" cy="-4" r="14" fill="#f9a8d4" stroke="' + LINE + '" stroke-width="2.5"/><ellipse cx="50" cy="-1" rx="5" ry="7" fill="#f472b6" stroke="' + LINE + '" stroke-width="2"/>' + eye(39, -8, 2.4)), '#f9a8d4') + feed(140, 25, at(50, 158, 0.6, cow('#d6a36a')), '#d6a36a') +
    lab(134, 46, '3,3 kg', '3.3 kg', INK, 'start') + lab(156, 104, '6,4 kg', '6.4 kg', INK, 'start') + lab(283, 162, 'bò 25 kg', 'cow 25 kg', INK, 'start') + lab(200, 210, 'thức ăn cho 1 kg thịt', 'feed for 1 kg of meat'), 242);
  var figGraze = card(shape('M0,150 Q110,30 250,70 Q340,96 400,150 Z', '#bbf7d0', '#16a34a') + grass(60, 96, 0.7) + grass(120, 62, 0.7) + grass(300, 74, 0.7) + at(190, 36, 0.8, cow('#d6a36a')) + '<circle cx="106" cy="122" r="9" fill="#a8a29e"/><circle cx="256" cy="110" r="11" fill="#a8a29e"/><circle cx="336" cy="130" r="8" fill="#a8a29e"/>' + S.arrow(270, 34, 312, 34, LINE) + shape('M326,18 h24 v8 l5,8 v28 h-34 v-28 l5,-8 Z', '#ffffff') + lab(200, 184, 'cỏ trên đất dốc thành sữa', 'hill grass turned into milk'), 216);
  function dots(n, x, y, w, seed) { var s = ''; for (var i = 0; i < n; i++) s += '<circle class="ddt" cx="' + (x + w * Math.cos(i * 2.4 + seed) * Math.sqrt((i + 0.5) / n)).toFixed(1) + '" cy="' + (y + 0.45 * w * Math.sin(i * 2.4 + seed) * Math.sqrt((i + 0.5) / n)).toFixed(1) + '" r="2.8" fill="#dc2626"/>'; return s; }
  function plankton(x, y) { return [[0, 0], [22, 10], [-20, 12], [8, 26], [-10, -16]].map(function (p) { return '<circle cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="9" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>'; }).join('') + dots(1, x, y, 4, 0); }
  var figDdt = card(plankton(56, 70) + S.arrow(92, 76, 122, 76, LINE) + at(184, 74, 1, fish('#bae6fd')) + dots(5, 186, 79, 24, 1) + S.arrow(234, 76, 262, 76, LINE) + at(326, 78, 1.05, osprey()) + dots(16, 328, 87, 17, 0) + lab(58, 142, 'phù du', 'plankton') + lab(186, 142, 'cá', 'fish') + lab(322, 142, 'chim ăn cá', 'fish eater'), 176);

  /* The four ideas together. */
  function cell(x, y, art, vi, en, c) { return '<rect x="' + x + '" y="' + y + '" width="184" height="132" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 100, vi, en, c); }
  var figSummary = card(cell(10, 10, at(102, 54, 0.72, hen()) + wave(72, 50) + wave(140, 46), 'phần lớn hao', 'most is spent', RED) + cell(206, 10, box(291, 20, 14, 14, '#ea580c') + box(268, 36, 60, 14, '#d6a36a') + box(228, 52, 140, 16, '#86efac'), 'tháp hẹp dần', 'it narrows', GREEN) +
    cell(10, 152, at(102, 194, 0.72, osprey()) + dots(12, 103, 201, 11, 0), 'độc dồn lên', 'poison piles up', RED) + cell(206, 152, bowl(298, 190, 0.9), 'ăn hết phần', 'waste less', BLUE), 296);

  /* p1: the same 100 J of food in a carp and in a duck; 3 px for 1 J. */
  function parts(y, live, art) { return art + box(76, y, 60, 34, '#d6b38a', LINE, 'out') + box(136, y, 3 * live, 34, '#fca5a5', LINE, 'live') + box(136 + 3 * live, y, 3 * (80 - live), 34, '#86efac', LINE, 'grow'); }
  var figTwo = card(parts(22, 45, at(38, 36, 0.62, fish('#fb923c'))) + parts(80, 72, at(36, 98, 0.62, duck())) + box(16, 138, 22, 22, '#d6b38a', LINE) + box(16, 188, 22, 22, '#fca5a5', LINE) + box(206, 138, 22, 22, '#86efac', LINE) + lab(48, 156, 'theo phân', 'droppings', INK, 'start') + lab(48, 206, 'dùng để sống', 'used for living', INK, 'start') + lab(238, 156, 'lớn thêm', 'growth', INK, 'start'), 238);

  var altPyr = q('Tháp ba tầng vẽ đúng tỉ lệ. Cỏ cây 100 phần, nai 10 phần, hổ 1 phần.', 'A pyramid of three layers drawn to scale. Plants 100 parts, deer 10 parts, tigers 1 part.');
  var altHeat = q('Con gà đang chạy và con bò đứng. Trên mình cả hai có những làn hơi nóng bay lên.', 'A running hen and a standing cow. Waves of heat rise from both.');
  var altTiger = q('Một con hổ ở giữa rừng, quanh nó là nhiều cây và nhiều con nai nhỏ.', 'One tiger in a forest with many trees and many small deer around it.');
  var altDdt = q('Sinh vật phù du có một chấm đỏ, con cá có năm chấm, con chim ăn cá có mười sáu chấm.', 'Plankton has one red dot, the fish has five and the fish-eating bird has sixteen.');
  var altGraze = q('Con bò ăn cỏ trên sườn đồi nhiều đá. Mũi tên chỉ sang một chai sữa.', 'A cow grazes on a stony hillside. An arrow leads to a bottle of milk.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-food-energy',
    version: 1,
    minutes: 30,
    summary: q('Vì sao cùng một ruộng ngô, ăn ngô nuôi được đông người hơn ăn thịt gà? Và vì sao rừng lại có ít hổ đến thế?', 'Why does a field of maize feed more people as maize than as chicken? And why are tigers so few?'),
    terms: [q('sinh vật sản xuất', 'producer'), q('sinh vật tiêu thụ', 'consumer'), q('bậc dinh dưỡng', 'trophic level'), q('tháp năng lượng', 'energy pyramid'), q('tháp số lượng', 'pyramid of numbers'), q('tích tụ qua chuỗi thức ăn', 'biomagnification')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV7', verified: '2026-12-26', title: q('Tháp sinh thái, dòng năng lượng trong hệ sinh thái (bài ôn của lớp 12, xem thêm)', 'Ecological pyramids and energy flow (Vietnamese, a grade 12 review, extra)'), url: 'https://www.youtube.com/watch?v=5K5E_Fz7_zQ' },
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-26', title: q('Bạn có lãng phí thực phẩm?', 'Do you waste food? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=nYhKIDoAE5w' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-26', title: q('Lưới thức ăn và tháp năng lượng (tiếng Anh)', 'Food Webs and Energy Pyramids: Bedrocks of Biodiversity'), url: 'https://www.youtube.com/watch?v=-oVavgmveyY' }
    ],
    steps: {
      hook: {
        scenario: q('Giả sử có một kho ngô. Nếu cả làng ăn ngô thì đủ năng lượng cho 100 người trong một ngày. Có người bàn: đem hết ngô cho gà ăn, rồi cả làng ăn thịt gà.', 'Suppose there is a store of maize. Eaten as maize, it gives 100 people enough energy for one day. Someone suggests feeding it all to hens and eating the chicken instead.'),
        prompt: q('Chỉ tính năng lượng thôi, chỗ thịt gà ấy đủ cho khoảng bao nhiêu người trong một ngày?', 'Counting energy only, about how many people would that chicken feed for one day?'),
        figure: { svg: figHook, alt: q('Một bao ngô có hai mũi tên. Một mũi tên chỉ tới một nhóm người. Mũi tên kia chỉ tới con gà, rồi từ gà tới người, có dấu hỏi.', 'A sack of maize with two arrows. One leads to a group of people. The other leads to a hen, then to people with a question mark.') },
        options: [
          { text: q('Khoảng 100 người, vì ngô đã thành thịt', 'About 100, since the maize became meat') },
          { text: q('Khoảng 60 người, vì gà cũng ăn mất một ít', 'About 60, since the hens use up a little') },
          { text: q('Khoảng 13 người, vì gà đã dùng gần hết', 'About 13, since the hens used most of it') }
        ],
        answer: 2,
        reveal: q('Khoảng 13 người thôi. Cứ 100 phần năng lượng gà ăn vào, chừng 13 phần nằm lại trong miếng thịt. Vậy những phần kia đi đâu? Và thịt có gì quý mà ngô ít có?', 'Only about 13. Of every 100 parts of energy that hens eat, about 13 end up in the meat. So where do the others go? And what does meat have that maize lacks?')
      },
      explore: {
        intro: q('Hai trò này cho con lần theo năng lượng. Các chuyện đều là giả sử. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'In these two games you follow the energy. All the stories are assumed. Pick a case, guess, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-food-energy/follow',
        tasks: [
          { id: 'b8fe-t1', auto: true, text: q('Mở Năng lượng đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does it go. Get 4 cases right on the first guess.') },
          { id: 'b8fe-t2', auto: true, text: q('Mở Trên đỉnh tháp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open At the top. Get 4 cases right on the first guess.') },
          { id: 'b8fe-t3', auto: false, text: q('Con nhớ lại bữa cơm gần nhất. Món nào từ cây, món nào từ con vật, con vật ấy ăn gì? Nghĩ xong thì đánh dấu.', 'Think of your last meal. Which dishes came from plants, which from animals, and what did those animals eat? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Năng lượng hao dần', 'Energy runs down'),
            items: [
              { svg: figSun, alt: q('Mặt Trời chiếu xuống ba khóm lúa.', 'The Sun shines on three rice plants.'), text: q('Cây xanh hứng nắng, cất một phần năng lượng ấy vào thân, lá, hạt. Mọi con vật đều sống nhờ phần này.', 'Green plants catch sunlight and store part of its energy in stems, leaves and seeds. All animals live on that part.') },
              { svg: figHeat, alt: altHeat, text: q('Con vật ăn vào rồi dùng phần lớn để thở, đi lại, giữ ấm. Phần ấy cuối cùng toả thành nhiệt.', 'Animals use most of what they eat to breathe, move and keep warm. In the end it is given off as heat.') },
              { svg: figLeft, alt: q('Gốc rễ của cây, một khúc xương và một đống phân.', 'Plant roots, a bone and a pile of droppings.'), text: q('Gốc rễ, xương, lông thường không ai ăn. Phần không tiêu hoá được thì ra theo phân.', 'Roots, bones and fur are often left uneaten. What cannot be digested leaves in droppings.') },
              { svg: figTenth, alt: q('Một trăm ô vuông. Chín mươi ô màu hồng, mười ô màu xanh.', 'One hundred squares. Ninety are pink and ten are green.'), text: q('Chỉ phần làm con vật lớn lên mới sang được bậc sau. Trung bình chừng một phần mười.', 'Only the part that makes the animal grow can pass to the next level. On average it is about one tenth.') },
              { svg: figPyr, alt: altPyr, text: q('Xếp năng lượng của từng bậc chồng lên nhau, ta được tháp năng lượng. Càng lên cao càng hẹp.', 'Stack the energy of each level and you get an energy pyramid. It narrows quickly towards the top.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lúc nào cũng đúng một phần mười? Không. Đó là số trung bình rất thô. Có nơi thấp hơn nhiều, có con suối đo được gần 15%.', 'Is it always exactly one tenth? No, that is a very rough average. Some places are far lower, and one spring measured nearly 15%.') },
          { type: 'check', question: mc('b8fe-c1', 'explain',
            q('Con chó nhà Nam đã lớn hẳn. Suốt một năm, ngày nào nó cũng ăn một bát đầy mà vẫn nặng 12 kg. Phần lớn năng lượng trong chỗ thức ăn ấy đã đi đâu?', 'Nam’s dog is fully grown. For a whole year it has eaten a full bowl every day, yet it still weighs 12 kg. Where has most of the energy in that food gone?'), [
              [q('Biến mất hẳn sau khi nó tiêu hoá xong', 'It vanished once the food was digested'), q('Năng lượng không tự mất đi được. Con sờ vào mình chó xem thấy gì?', 'Energy cannot simply vanish. What do you feel when you touch the dog?')],
              [q('Nằm trong lớp mỡ, để dành cho năm sau', 'It lies in body fat, saved for next year'), q('Mỡ dày thêm suốt cả năm thì số cân có đứng yên không?', 'If fat built up all year, would the weight stay the same?')],
              [q('Thành chạy nhảy, hơi ấm rồi toả ra ngoài', 'It became movement and warmth, then left'), q('Nó không lớn thêm, nhưng ngày nào cũng sống, chạy và ấm.', 'It no longer grows, yet every day it lives, runs and stays warm.'), true],
              [q('Ra hết theo phân, vì nó không lớn nữa', 'It all left in droppings, as growth stopped'), q('Nếu ra hết theo phân thì nó lấy gì để chạy và sủa cả ngày?', 'If it all went out in droppings, what would power its running and barking?')]
            ], q('Con đang lớn thì khác, một phần thức ăn thành xương thịt mới. Vì vậy bữa ăn của con phải đủ cho cả việc sống lẫn việc lớn.', 'A growing child is different: part of the food becomes new bone and muscle. So your meals must cover both living and growing.')) },
          {
            type: 'chain',
            title: q('Tháp năng lượng kể gì?', 'What does the pyramid tell us?'),
            items: [
              { svg: figTree, alt: q('Một cái cây có rất nhiều sâu bọ trên tán. Bên cạnh là tháp năng lượng, tầng cây rộng, tầng sâu hẹp.', 'A tree with many insects in its crown. Beside it is an energy pyramid with a wide layer for the tree and a narrow one for the insects.'), text: q('Một cây nuôi nghìn con sâu, nên tháp số lượng có thể lộn ngược. Tháp năng lượng thì không, vì sâu sống nhờ cây.', 'One tree feeds thousands of insects, so a pyramid of numbers can be upside down. An energy pyramid cannot, as the insects live off the tree.') },
              { svg: figTiger, alt: altTiger, text: q('Qua vài bậc, năng lượng còn rất ít. Vì vậy chuỗi thức ăn thường ngắn, và một con hổ cần cả vùng rừng rộng.', 'After a few levels little energy is left. So food chains are usually short, and one tiger needs a wide forest.') },
              { svg: figFeed, alt: q('Ba thanh dài đúng tỉ lệ: gà 3,3 kg, lợn 6,4 kg, bò 25 kg thức ăn.', 'Three bars drawn to scale: hen 3.3 kg, pig 6.4 kg, cow 25 kg of feed.'), text: q('Số này là thức ăn khô, tính trung bình thế giới. Càng cần nhiều thức ăn thì càng cần nhiều đất.', 'These are world averages for dry feed. The more feed an animal needs, the more land it takes.') },
              { svg: figGraze, alt: altGraze, text: q('Nhưng bò, dê ăn được cỏ, rơm mà người không ăn được. Khoảng hai phần ba đồng cỏ thế giới không trồng trọt được.', 'But cows and goats eat grass and straw, which people cannot. About two thirds of the world’s pastures cannot grow crops.') },
              { svg: figDdt, alt: altDdt, text: q('Thuốc trừ sâu DDT lâu phân huỷ, bám trong mỡ. Càng lên cao càng đặc, làm trứng chim ăn cá mỏng vỏ, dễ vỡ.', 'The insecticide DDT breaks down very slowly and stays in fat. It gets denser up the chain and made fish-eating birds lay thin, fragile eggs.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Khoảng một phần năm thức ăn đã tới tay người mua bị bỏ đi (UNEP, 2024). Bỏ bát cơm là bỏ cả nắng, nước và công của vụ lúa.', 'About a fifth of the food that reaches buyers is thrown away (UNEP, 2024). A wasted bowl of rice wastes the sun, water and work behind it.') },
          { type: 'callout', kind: 'myth', text: q('Vậy ăn thịt là xấu? Không. Thịt, cá, trứng, sữa cho đạm tốt và sắt, rất cần ở tuổi đang lớn. Mỗi nhà có cách ăn riêng.', 'So is eating meat bad? No. Meat, fish, eggs and milk give good protein and iron, which growing bodies need. Every family eats in its own way.') },
          { type: 'callout', kind: 'warning', text: q('Con đừng tự bỏ hẳn một nhóm thức ăn. Nhà ăn chay thì ăn đa dạng, và hỏi bác sĩ về sắt, vitamin B12.', 'Do not drop a whole food group on your own. If your family is vegetarian, eat a varied diet and ask a doctor about iron and vitamin B12.') },
          { type: 'check', question: mc('b8fe-c2', 'explain',
            q('Trên mình một con trâu có 300 con ve hút máu (giả sử). Xét chuỗi cỏ → trâu → ve. Trong tháp năng lượng, tầng của ve so với tầng của trâu thế nào?', 'A buffalo carries 300 blood-sucking ticks (assumed). Take the chain grass → buffalo → ticks. In the energy pyramid, how does the ticks’ layer compare with the buffalo’s?'), [
              [q('Rộng hơn, vì ve đông hơn trâu rất nhiều', 'Wider, as there are far more ticks'), q('Con đang đếm số con. Tháp này xếp theo thứ gì?', 'You are counting animals. What does this pyramid measure?')],
              [q('Hẹp hơn, vì ve chỉ lấy một phần từ trâu', 'Narrower, as ticks take only part of it'), q('Đông mấy thì cả đàn ve cũng chỉ sống nhờ một con trâu.', 'However many there are, all the ticks live off one buffalo.'), true],
              [q('Bằng nhau, vì ve hút thẳng máu của trâu', 'Equal, as ticks drink the buffalo’s blood'), q('Trâu đã dùng năng lượng để cày, để thở. Chỗ ấy ve có hút được không?', 'The buffalo used energy to plough and breathe. Can ticks suck that up?')],
              [q('Không vẽ được, vì con ve quá nhỏ bé', 'It cannot be drawn, as ticks are too small'), q('Nhỏ vẫn đo được. Người ta cộng năng lượng của cả đàn lại.', 'Small things can still be measured. We add up the energy of them all.')]
            ], q('Tháp số lượng của chuỗi này lộn ngược: một con trâu ở dưới, 300 con ve ở trên. Muốn biết bậc nào nuôi được bậc nào thì phải nhìn năng lượng.', 'The pyramid of numbers here is upside down: one buffalo below, 300 ticks above. To see which level can feed which, look at energy.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn hình: con gà toả nhiệt, tháp ba tầng hẹp dần, con chim có nhiều chấm đỏ, một bát cơm.', 'Four pictures: a hen giving off heat, a three-layer pyramid, a bird with many red dots, a bowl of rice.') },
        keyPoints: [
          { svg: figHeat, alt: altHeat, text: q('Ở mỗi bậc, phần lớn năng lượng dùng để sống rồi toả nhiệt.', 'At each level, most energy is used for living and leaves as heat.') },
          { svg: figPyr, alt: altPyr, text: q('Trung bình chừng một phần mười sang bậc sau.', 'On average about one tenth passes on.') },
          { svg: figTiger, alt: altTiger, text: q('Vì thế chuỗi thức ăn ngắn và thú dữ lớn rất ít.', 'So food chains are short and big hunters are few.') },
          { svg: figDdt, alt: altDdt, text: q('Chất độc lâu phân huỷ thì dồn lên cuối chuỗi.', 'Poisons that last build up towards the end of the chain.') },
          { svg: figGraze, alt: altGraze, text: q('Con vật ăn cỏ biến thứ ta không ăn được thành thức ăn.', 'Grazing animals turn what we cannot eat into food.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài đó cho con biết ai ăn ai. Bài này cho biết mỗi lần ăn, năng lượng còn lại bao nhiêu.', 'That lesson showed who eats whom. This one shows how much energy is left each time.') },
          { lesson: 'b7-respiration', note: q('Con đã học hô hấp tế bào. Đó là lúc năng lượng trong thức ăn được lấy ra để sống.', 'You have learned about cellular respiration. That is when the energy in food is released for living.') },
          { lesson: 'b8-environment', note: q('Bài đó nói về giữ cân bằng tự nhiên. Tháp năng lượng cho thấy vì sao phải giữ từ cỏ cây trở lên.', 'That lesson was about the balance of nature. The energy pyramid shows why protection starts with the plants.') }
        ]
      },
      practice: {
        questions: [
          mc('b8fe-p1', 'connect',
            q('Cá chép và vịt cùng ăn thức ăn chứa 100 J. Hình cho thấy 100 J ấy đi đâu (giả sử). Nhớ lại bài hô hấp tế bào và thân nhiệt: vì sao phần “dùng để sống” của vịt dài hơn?', 'A carp and a duck each eat food holding 100 J. The picture shows where the 100 J go (assumed). Think of cellular respiration and body heat: why is the duck’s “used for living” part longer?'), [
              [q('Vịt phải dùng thêm để giữ thân luôn ấm', 'The duck uses more to keep its body warm'), q('Thân cá ấm lạnh theo nước, còn vịt lúc nào cũng phải ấm.', 'A carp is as warm as its water. A duck must stay warm all the time.'), true],
              [q('Vịt ăn vào nhiều năng lượng hơn cá chép', 'The duck took in more energy than the carp'), q('Con đọc lại đề. Hai con ăn vào bao nhiêu J?', 'Read the question again. How many joules did each eat?')],
              [q('Cá sống dưới nước nên không hô hấp tế bào', 'The carp lives in water, so its cells do not respire'), q('Tế bào sống nào cũng hô hấp. Trong hình, phần để sống của cá có bằng 0 không?', 'All living cells respire. Is the carp’s part for living zero in the picture?')],
              [q('Vịt tiêu hoá kém nên mất nhiều theo phân', 'The duck digests badly and loses more in droppings'), q('Con so hai đoạn “theo phân” trong hình xem đoạn nào dài hơn.', 'Compare the two “droppings” parts. Is one of them longer?')]
            ], q('Chim và thú giữ thân ấm nên tốn nhiều năng lượng hơn cá, ếch, sâu. Vì vậy ăn cùng một lượng thì cá thường tích lại được nhiều hơn.', 'Birds and mammals keep warm, so they spend more energy than fish, frogs or caterpillars. From the same amount of food, fish usually store more.'),
            { svg: figTwo, alt: q('Hai thanh dài bằng nhau, mỗi thanh ba đoạn: theo phân, dùng để sống, lớn thêm. Đoạn theo phân của cá và vịt bằng nhau.', 'Two bars of equal length, each in three parts: droppings, used for living, growth. The droppings parts of carp and duck are equal.') }),
          {
            id: 'b8fe-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi con sâu ăn lá chứa 500 J. Trong đó 260 J ra theo phân, 160 J dùng để sống, còn lại tích vào thân. Chim nuốt 10 con sâu như thế thì nhận được bao nhiêu J?', 'Suppose each caterpillar eats leaves holding 500 J. Of this, 260 J leave in droppings, 160 J are used for living and the rest is stored in its body. A bird swallows 10 such caterpillars. How many joules does it get?'),
            answer: 800, tolerance: 0.01, unit: q('J', 'J'),
            wrongFeedback: q('Chim chỉ lấy được phần còn nằm trong thân sâu. Con tính phần ấy cho một con sâu trước.', 'The bird gets only what is still in the caterpillars’ bodies. Work that out for one caterpillar first.'),
            explain: q('Mỗi con sâu tích 500 − 260 − 160 = 80 J, mười con là 800 J. Chỗ lá chúng ăn chứa 5 000 J, vậy còn 16%. Sâu không phải giữ ấm nên tỉ lệ này cao hơn một phần mười.', 'Each caterpillar stores 500 − 260 − 160 = 80 J, so ten hold 800 J. The leaves they ate held 5,000 J, so 16% is left. Caterpillars need not keep warm, so this share is above one tenth.')
          },
          mc('b8fe-p3', 'find-error',
            q('Tú viết: “Nấm và vi khuẩn phân giải lá rụng, chất khoáng về đất rồi cây hút lại. Năng lượng cũng quay vòng y như thế, nên khu rừng già không cần thêm nắng nữa.” Tú nhầm ở đâu?', 'Tu writes: “Fungi and bacteria break down fallen leaves, minerals return to the soil and plants take them up again. Energy goes round in the same way, so an old forest needs no more sunlight.” What did Tu get wrong?'), [
              [q('Nấm và vi khuẩn không phân giải được lá', 'Fungi and bacteria cannot break down leaves'), q('Phần này Tú viết đúng. Lá mục trong vườn là nhờ chúng.', 'Tu is right about that. They are what rots leaves in a garden.')],
              [q('Cây chỉ hút nước, không hút chất khoáng', 'Plants take up only water, not minerals'), q('Vậy người ta bón phân cho cây để làm gì?', 'Then why do people give plants fertiliser?')],
              [q('Rừng cần nắng chỉ để lá khỏi bị lạnh', 'A forest needs sunlight only to keep leaves warm'), q('Lá dùng ánh sáng để làm ra thứ gì cho cây?', 'What do leaves make with light?')],
              [q('Nhiệt toả ra rồi thì cây không dùng lại được', 'Plants cannot reuse heat once it is given off'), q('Chất khoáng quay lại, còn năng lượng thì đi một chiều.', 'Minerals come back, but energy goes one way.'), true]
            ], q('Nấm và vi khuẩn cũng phải sống, nên chúng cũng toả nhiệt. Lá không quang hợp bằng nhiệt được, vì vậy hệ sinh thái cần nắng mới mỗi ngày.', 'Fungi and bacteria have to live too, so they give off heat as well. Leaves cannot photosynthesise with heat, so an ecosystem needs new sunlight every day.')),
          {
            id: 'b8fe-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một con hổ bắt chừng 50 con mồi cỡ con nai mỗi năm. Giả sử rừng có 3 000 con mồi, mỗi năm hổ chỉ bắt 10% thì đàn mồi không hụt. Rừng nuôi được mấy con hổ?', 'A tiger takes about 50 deer-sized animals a year. Suppose a forest has 3,000 prey, and the herds hold steady if tigers take only 10% a year. How many tigers can it support?'),
            answer: 6, tolerance: 0.001, unit: q('con hổ', 'tigers'),
            wrongFeedback: q('Con tính xem mỗi năm hổ được bắt tất cả bao nhiêu con mồi. Rồi chia cho phần của một con hổ.', 'First find how many prey the tigers may take in a year altogether. Then share that out by what one tiger needs.'),
            explain: q('Mỗi năm được bắt 10% của 3 000, tức là 300 con. Chia cho 50 thì được 6 con hổ. Vậy sau lưng mỗi con hổ phải có 500 con mồi, và cả vùng cỏ cây nuôi chúng.', 'Each year 10% of 3,000, or 300 animals, may be taken. Divided by 50, that feeds 6 tigers. So behind each tiger stand 500 prey animals and all the plants that feed them.')
          },
          mc('b8fe-p5', 'what-if',
            q('Giả sử nước hồ có chất X. Con vật nào nuốt phải cũng thải ra hết trong một ngày, không giữ trong mỡ. Theo chuỗi tảo → tôm → cá → chim, càng lên cao chất X thế nào?', 'Suppose a lake contains substance X. Animals that swallow X pass all of it out within a day and keep none in their fat. In the chain algae → shrimps → fish → birds, what happens to X on the way up?'), [
              [q('Đặc nhất ở chim, vì chim đứng cuối chuỗi', 'Densest in birds, as they end the chain'), q('DDT thì như vậy. Con xem chất X khác DDT ở điểm nào.', 'That is true of DDT. How does X differ from DDT?')],
              [q('Đặc lên gấp mười lần sau mỗi bậc thức ăn', 'Ten times denser after every feeding level'), q('Con đang lấy số của năng lượng để tính chất độc. Hai thứ có đi giống nhau không?', 'You are using the energy number for a poison. Do the two travel in the same way?')],
              [q('Khó đặc dần lên, vì con mồi đã thải bớt', 'Hardly denser, as prey have passed it out'), q('Mỗi con mồi chỉ mang theo phần của ngày hôm ấy.', 'Each prey animal carries only that day’s share.'), true],
              [q('Không thể vào chim, vì chim không ở dưới hồ', 'It cannot reach birds, as they live outside the lake'), q('Chim bắt cá trong hồ để ăn. Vậy thứ gì theo cá vào chim?', 'Birds eat fish from the lake. What comes along with the fish?')]
            ], q('Chất chỉ dồn lên khi nó lâu phân huỷ và khó thải ra. DDT như thế, nên công ước Stockholm nay chỉ cho dùng để trừ muỗi sốt rét. Sau khi Mỹ cấm năm 1972, chim ăn cá đông trở lại. Chất X vẫn có thể độc, chỉ là không dồn.', 'A substance builds up only if it lasts long and is hard to get rid of. DDT is like that, so the Stockholm Convention now allows it only against malaria mosquitoes. After the US ban in 1972, fish-eating birds recovered. X may still be poisonous; it just does not build up.')),
          mc('b8fe-p6', 'real-world',
            q('Một xã có hai mảnh đất (giả sử). Đồi A dốc, đất mỏng, chỉ cỏ mọc được. Ruộng B phẳng, đủ nước. Dùng thế nào để có nhiều thức ăn cho người mà vẫn giữ được đất?', 'A commune has two pieces of land (assumed). Hill A is steep with thin soil where only grass grows. Field B is flat with enough water. How should they be used to get plenty of food for people and still protect the soil?'), [
              [q('Đồi A thả ít bò, ruộng B trồng lúa và đậu', 'A few cows on hill A, rice and beans on field B'), q('Mỗi mảnh làm đúng việc nó làm tốt nhất.', 'Each piece of land does what it does best.'), true],
              [q('Đồi A cày trồng ngô, ruộng B trồng cỏ cho bò', 'Maize on hill A, grass for cows on field B'), q('Mưa xuống sườn dốc vừa cày thì đất mỏng ấy đi đâu?', 'When rain falls on a freshly ploughed slope, where does the thin soil go?')],
              [q('Đồi A bỏ không, ruộng B trồng ngô nuôi bò', 'Hill A left empty, maize for cows on field B'), q('Ngô ở ruộng B đi qua bò rồi mới tới người. Con tính xem còn lại bao nhiêu.', 'Maize from field B passes through cows before it reaches people. How much is left?')],
              [q('Cả hai nơi thả thật đông bò để có nhiều thịt', 'Large herds of cows on both, for plenty of meat'), q('Đông quá thì cỏ trên đồi có kịp mọc lại không?', 'With too many cows, can the grass on the hill grow back?')]
            ], q('Tháp năng lượng nói rằng ăn thẳng từ cây thì được nhiều hơn. Nhưng chỗ chỉ có cỏ thì con bò giúp ta lấy được phần năng lượng mà ta không tự ăn được.', 'The energy pyramid says that eating plants directly gives more. But where only grass grows, cows bring us energy we could not eat ourselves.'))
        ]
      },
      apply: {
        intro: q('Con dùng tháp năng lượng để giúp bà nuôi gà, cất thức ăn sau bữa cỗ và nói chuyện với bạn.', 'Use the energy pyramid to help Grandma with her hens, to save food after a feast and to talk with a friend.'),
        mission: q('Ba ngày liền, cuối bữa tối con ghi món nào còn thừa và thừa chừng nào. Rồi cả nhà cùng chọn một cách để ngày mai thừa ít hơn.', 'For three evenings, note which dishes are left over and how much. Then choose one way together to have less left tomorrow.'),
        questions: [
          mc('b8fe-a1', 'real-world',
            q('Mùa rét, đàn gà của bà ăn nhiều hơn hẳn mà lớn chậm. Bà muốn đỡ tốn cám, gà vẫn khoẻ. Con khuyên bà cách nào?', 'In cold weather Grandma’s hens eat much more but grow slowly. She wants to use less feed and keep them healthy. What do you suggest?'), [
              [q('Bớt cám đi một nửa cho gà khỏi ăn thừa', 'Halve the feed so the hens do not overeat'), q('Gà ăn thêm là để làm gì khi trời lạnh? Bớt đi thì chuyện gì xảy ra?', 'What is the extra food for in the cold? What happens if you take it away?')],
              [q('Đuổi gà chạy quanh sân cho người ấm lên', 'Chase the hens round the yard to warm them'), q('Gà lấy năng lượng ở đâu ra để chạy?', 'Where would the hens get the energy to run?')],
              [q('Bịt kín chuồng, không chừa một khe nào cả', 'Seal the coop completely, leaving no gap at all'), q('Hơi ẩm và mùi phân trong chuồng sẽ thoát ra lối nào?', 'How would damp air and the smell of droppings get out?')],
              [q('Che gió lùa, lót rơm khô, vẫn chừa lỗ thoáng', 'Block draughts, add dry straw, keep a vent open'), q('Gà bớt mất nhiệt nên bớt phải ăn chỉ để giữ ấm.', 'The hens lose less heat, so less feed is burned just to keep warm.'), true]
            ], q('Trời lạnh, gà cần thêm năng lượng để giữ ấm. Chuồng đỡ gió thì nhiều cám hơn được dùng để lớn. Chuồng vẫn phải thoáng để không ẩm và ngột.', 'In the cold, hens need extra energy to stay warm. Out of the wind, more of the feed goes into growth. The coop must still be aired so it does not get damp and stuffy.')),
          mc('b8fe-a2', 'real-world',
            q('Sau bữa cỗ còn một hộp 500 g thịt gà và một hộp 500 g cơm mới nấu. Tủ lạnh chỉ đủ chỗ cho một hộp, hộp kia cho chó ăn. Cất hộp nào thì đỡ phí năng lượng của cây cối nhất?', 'After a feast there are 500 g of chicken and 500 g of rice, freshly cooked. The fridge has room for one box; the dog gets the other. Which should you keep to waste the least plant energy?'), [
              [q('Hộp cơm, vì lúa đứng ở đầu chuỗi thức ăn', 'The rice, as rice starts the food chain'), q('Đứng đầu chuỗi thì đường đi tới bát của mình dài hay ngắn?', 'If it starts the chain, is its path to your bowl long or short?')],
              [q('Hộp thịt, vì phải tốn nhiều cám, ngô mới có', 'The chicken, as it took a lot of grain to make'), q('Phía sau miếng thịt là chỗ thức ăn gà đã ăn từ lúc nhỏ.', 'Behind the meat is all the feed the hen ate since it was a chick.'), true],
              [q('Hộp nào cũng được, vì hai hộp nặng như nhau', 'Either one, as the two boxes weigh the same'), q('Cùng cân nặng, nhưng phải trồng bao nhiêu mới có được mỗi hộp?', 'The weight is equal, but how much had to be grown for each box?')],
              [q('Hộp cơm, vì ăn cơm mới no được lâu', 'The rice, as only rice keeps you full'), q('Câu hỏi là về năng lượng đã tốn để làm ra, không phải về no.', 'The question is about the energy spent to make it, not about feeling full.')]
            ], q('Để có 1 kg thịt gà, trung bình cần khoảng 3,3 kg thức ăn khô. Cơm cũng quý, nên cách hay nhất là lần sau nấu vừa đủ, và chia phần còn lại từ sớm.', 'On average, 1 kg of chicken takes about 3.3 kg of dry feed. Rice is precious too, so the best plan is to cook the right amount next time and share out what is left early.')),
          {
            id: 'b8fe-a3', type: 'open', kind: 'explain',
            prompt: q('Vy 13 tuổi nhắn vào nhóm lớp: “Từ mai tớ bỏ hẳn thịt, cá, trứng, sữa để cứu rừng. Ai còn mang thịt bò tới lớp là ích kỉ.” Con viết vài câu trả lời Vy.', 'Vy, aged 13, writes in the class chat: “From tomorrow I will give up meat, fish, eggs and milk to save the forests. Anyone who still brings beef to school is selfish.” Write a few sentences back to Vy.'),
            points: [
              q('Ghi nhận điều Vy nói đúng: làm ra thịt, nhất là thịt bò, tốn nhiều thức ăn và đất hơn.', 'Agree with what is true: meat, beef above all, takes more feed and land.'),
              q('Nhắc rằng tuổi đang lớn cần đủ đạm, sắt, B12. Muốn đổi thì hỏi bố mẹ, bác sĩ.', 'Point out that growing bodies need protein, iron and vitamin B12, so ask parents and a doctor before changing.'),
              q('Không chê bữa ăn của nhà ai, và rủ cả lớp làm một việc vừa sức như ăn hết phần của mình.', 'Judge nobody’s meal, and suggest something everyone can do, such as finishing what they take.')
            ],
            model: q('Vy ơi, đúng là nuôi bò tốn nhiều cỏ, ngô và đất hơn trồng đậu. Nhưng bọn mình đang lớn, cần đủ đạm, sắt và B12. Cậu hỏi bố mẹ với bác sĩ đã nhé. Mỗi nhà ăn một kiểu, mình đừng gọi ai là ích kỉ. Hay tuần này cả lớp thi không bỏ thừa cơm trưa đi?', 'Vy, you are right that raising cattle takes more grass, maize and land than growing beans. But we are still growing and need enough protein, iron and B12. Please ask your parents and a doctor first. Every family eats differently, so let us not call anyone selfish. How about a class challenge to leave no lunch uneaten this week?'),
            explain: q('Nhiều gia đình ăn chay vẫn khoẻ vì họ ăn đa dạng và để ý sắt, B12. Người lớn muốn đổi món cũng có nhiều cách, như thêm đậu phụ, trứng, gà vào những bữa vốn hay ăn thịt bò.', 'Many vegetarian families are healthy because they eat a varied diet and watch their iron and B12. Adults who want a change have many options too, such as tofu, eggs or chicken in meals that often had beef.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8fe-r1', front: q('Vì sao chỉ một phần nhỏ năng lượng sang được bậc sau?', 'Why does only a small part of the energy reach the next level?'), back: q('Con vật dùng phần lớn để thở, đi lại, giữ ấm rồi toả nhiệt. Một phần ra theo phân hoặc không ai ăn. Trung bình còn chừng một phần mười, nhưng nơi nhiều nơi ít.', 'Animals use most of it to breathe, move and keep warm, and it leaves as heat. Some goes out in droppings or is never eaten. On average about a tenth is left, but this varies a lot.') },
          { id: 'b8fe-r2', front: q('Vì sao tháp năng lượng không bao giờ lộn ngược?', 'Why is an energy pyramid never upside down?'), back: q('Bậc trên chỉ lấy được năng lượng từ bậc dưới, mà lại lấy được một phần. Tháp số lượng thì có thể ngược, như một cây nuôi hàng nghìn con sâu.', 'Each level gets its energy only from the one below, and only part of it. A pyramid of numbers can be upside down, as when one tree feeds thousands of insects.') },
          { id: 'b8fe-r3', front: q('Vì sao rừng có rất ít hổ?', 'Why are there so few tigers in a forest?'), back: q('Hổ ở gần đỉnh tháp, năng lượng tới đó còn rất ít. Mỗi con cần nhiều con mồi và cả vùng rừng rộng.', 'Tigers are near the top of the pyramid, where little energy arrives. Each one needs many prey animals and a wide forest.') },
          { id: 'b8fe-r4', front: q('Chất độc nào thì dồn lên theo chuỗi thức ăn?', 'Which poisons build up along a food chain?'), back: q('Chất lâu phân huỷ và khó thải ra khỏi cơ thể, như DDT bám trong mỡ. Con vật ở cuối chuỗi chịu nặng nhất.', 'Those that last long and are hard to get rid of, such as DDT, which stays in fat. Animals at the end of the chain suffer most.') },
          { id: 'b8fe-r5', front: q('Làm ra thịt tốn nhiều hơn, vậy có nên bỏ hẳn thịt không?', 'Meat takes more to produce. Should you give it up completely?'), back: q('Con đang lớn, cần đủ đạm và sắt, nên đừng tự bỏ. Bò, dê còn ăn được cỏ mà người không ăn được. Việc con làm được ngay là lấy vừa đủ và ăn hết.', 'You are growing and need protein and iron, so do not drop it on your own. Cows and goats also eat grass that people cannot. What you can do now is take the right amount and finish it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
