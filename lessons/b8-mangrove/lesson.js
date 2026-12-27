/* Lesson: b8-mangrove — Rừng ngập mặn giữ bờ biển bằng cách nào? Cây sống trong bùn mặn, làm yếu sóng, giữ bùn, trồng lại cho đúng (KHTN 8, Chương VIII, bảo vệ môi trường). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26. "Trích đoạn" = chỉ đọc phần trích do công cụ tìm kiếm đưa ra, chưa mở cả trang.
 * - Rễ thở, rễ chống, lọc muối ở rễ (loài đước hơn 90% muối), thải muối qua lá (mắm), hạt nảy mầm trên cây mẹ: Smithsonian Ocean, https://ocean.si.edu/ocean-life/plants-algae/mangroves ;
 *   AMNH, https://www.amnh.org/explore/videos/biodiversity/mangroves/what-is-a-mangrove (rễ thở lấy oxygen trừ khi bị lấp hoặc ngập quá lâu); NOAA, https://oceanservice.noaa.gov/education/tutorial_estuaries/est07_adaptations.html (cả ba: trích đoạn).
 * - 100 m rừng làm sóng thấp đi 13–66%, phần lớn đo với sóng nhỏ dưới 70 cm: McIvor và cs. 2012, https://repository.tudelft.nl/record/uuid:c77ceec8-8db6-4080-b5bb-f414dca9d39d (trích đoạn);
 *   nước sâu vượt đám rễ thì rễ kém tác dụng: https://news.mongabay.com/2012/09/mangroves-protect-coastal-areas-against-storm-damage/ .
 * - Nước dâng do bão giảm 5–50 cm mỗi km rừng; bão rất lớn có thể làm hỏng cả rừng; nên dùng cùng đê, cảnh báo sớm và sơ tán: McIvor và cs. 2012, báo cáo NCP 2012-02, https://repository.tudelft.nl/file/File_4d0410ba-0879-42eb-be64-1d223e76787b (trích đoạn).
 * - Đo ở Việt Nam: sóng giảm dần theo bề rộng rừng (32 ô, 6 loài): Bao 2011, https://doi.org/10.5697/oc.53-3.807 ; rừng non nửa năm tuổi làm yếu sóng kém hơn hẳn rừng 5–6 tuổi: Magi và cs., https://agriknowledge.affrc.go.jp/RN/2010552340.pdf (trích đoạn).
 * - Rễ làm nước chậm, bùn lắng, đất được giữ: https://www.nature.org/media/oceansandcoasts/mangroves-for-coastal-defence.pdf . Thiếu bùn thì rừng rộng cũng không giữ được bờ (gần 370 km bờ có rừng ở Đồng bằng sông Cửu Long),
 *   nhưng rừng vẫn làm bờ lở chậm hơn: Besset và cs. 2019, https://doi.org/10.1016/j.ecss.2019.106263 ; đập và khai thác cát làm giảm bùn: Kondolf và cs. 2022, https://doi.org/10.1126/science.abm5176 (trích đoạn).
 * - Chỗ nuôi tôm cá con; 78% carbon của rừng nằm trong 1 m bùn trên cùng; nuôi thuỷ sản là nguyên nhân mất rừng lớn nhất 2000–2020: Global Mangrove Alliance, State of the World's Mangroves 2024 (dẫn FAO 2023), https://mangroveactionproject.org/wp-content/uploads/2024/07/SOWM-2024-HR.pdf (trích đoạn).
 * - Trồng trên bãi lầy trống chỉ sống 1,4% (119 lần trồng ở hai nước Đông Nam Á); hay sai loài, sai chỗ: Wodehouse và Rayment 2019, https://doi.org/10.1016/j.ecss.2019.04.003 ;
 *   IUCN 2017, https://iucn.org/news/forests/201702/mass-mangrove-restoration-driven-good-intentions-offering-limited-results ; trả lại dòng nước để cây tự mọc: Wetlands International 2016, https://www.wetlands.org/publication/mangrove-restoration-to-plant-or-not-to-plant/ (trích đoạn).
 * - Việt Nam: 171 296 ha rừng ngập mặn năm 2020, đo từ ảnh vệ tinh (Global Mangrove Watch), đọc qua https://nationsinquiry.com/datasets/mangrove-area/2020 . Số của cơ quan trong nước tính theo cách khác nên có thể khác.
 * - Cần Giờ: thuốc diệt cỏ thời chiến tranh phá khoảng 57% rừng, trồng lại từ 1978, hơn 20 000 ha, khu dự trữ sinh quyển UNESCO 1/2000: ISME 2014, https://mangrove.or.jp/img/publications/book_pdf/TR06-Technical_6.pdf ; hồ sơ UNESCO-MAB (trích đoạn).
 * - Tôm dưới rừng ở Cà Mau: 25 922 ha (2024), giá cao hơn 5–10% khi có chứng nhận: https://thuysanvietnam.com.vn/ca-mau-phat-trien-nuoi-thuy-san-duoi-tan-rung-ngap-man/ ; tỉ lệ rừng ít nhất 60% ở một xã huyện Ngọc Hiển cũ: https://doi.org/10.1007/s10745-023-00424-x
 *   (báo trong nước ghi 50–70% tuỳ nơi, nên câu tính nói "giả sử"); tôm ăn thức ăn tự nhiên, trú trong rễ: https://vnexpress.net/nuoi-tom-sinh-thai-duoi-tan-rung-dat-tieu-chuan-quoc-te-4755238.html (trích đoạn).
 * - Bùn lún, triều lên nhanh: HM Coastguard, https://hmcoastguard.org.uk/coast-clever (trích đoạn).
 * Hình vẽ để hiểu, không theo tỉ lệ. Số trong câu hỏi là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', MUD = '#a8927a', SEA = '#bae6fd';
  /** Two languages; in Vietnamese a number stays on one line with its thousands and its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:\d{3}|\d{4}|ha|km|cm|m|cây|nhà|năm|trụ|cái)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function at(x, y, k, s, back) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (back ? -k : k) + ' ' + k + ')">' + s + '</g>'; }
  function box(x, y, w, h, fill, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (more || '') + '/>'; }

  /* Trees stand on y = 30 and are about 100 tall. */
  /** Rhizophora: the trunk stands on arching stilt roots. */
  function duoc() { return path('M0,-12 Q-8,2 -10,30 M0,-12 Q8,2 10,30 M0,-16 Q-24,-8 -26,30 M0,-16 Q24,-8 26,30 M0,-20 Q-40,-14 -42,30 M0,-20 Q40,-14 42,30', '#92400e', 4) + path('M0,-10 V-46', '#78350f', 7) + '<ellipse cx="0" cy="-52" rx="34" ry="20" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>'; }
  /** Avicennia: a plain trunk with pencil-like breathing roots around it. */
  function mam() { return path('M0,30 V-40', '#78716c', 7) + path('M-46,30 V14 M-35,30 V10 M-24,30 V15 M-13,30 V12 M13,30 V12 M24,30 V15 M35,30 V10 M46,30 V14', '#57534e', 4) + '<ellipse cx="0" cy="-50" rx="34" ry="21" fill="#94b49f" stroke="#3f6212" stroke-width="2.5"/>'; }
  /** A seedling already sprouted: long green spear with two leaves. */
  function spear() { return path('M0,26 V-6', '#65a30d', 7) + path('M0,-6 V-14', '#92400e', 6); }
  function young() { return path('M0,30 V-6', '#65a30d', 5) + '<ellipse cx="-9" cy="-10" rx="11" ry="6" fill="#4ade80" stroke="#166534" stroke-width="2"/><ellipse cx="9" cy="-14" rx="11" ry="6" fill="#4ade80" stroke="#166534" stroke-width="2"/>'; }
  function dead() { return path('M0,30 V-8 M0,6 L9,-4', '#a8a29e', 5); }
  function wave(x, s, h) { return '<path d="M' + (x - 34) + ',' + s + ' Q' + (x - 4) + ',' + (s - 2) + ' ' + (x + 4) + ',' + (s - h) + ' Q' + (x + 12) + ',' + (s - 3) + ' ' + (x + 32) + ',' + s + ' Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>'; }
  function shrimp() { return path('M-26,18 Q-22,-14 12,-14 Q30,-12 32,2', '#fb7185', 13) + path('M30,-4 Q44,-20 54,-18 M30,0 Q46,-6 56,0 M-4,-6 V8 M8,-6 V8 M-26,18 L-38,26', '#be123c', 2.5) + '<circle cx="27" cy="-5" r="2.5" fill="#0f172a"/>'; }
  function fish(c) { return '<path d="M-26,4 L-50,-12 V20 Z" fill="' + c + '" stroke="' + LINE + '" stroke-width="2.5"/><ellipse cx="6" cy="4" rx="38" ry="18" fill="' + c + '" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="30" cy="0" r="3" fill="#0f172a"/>'; }
  function crab() { return path('M-24,8 L-40,18 M-22,2 L-40,4 M24,8 L40,18 M22,2 L40,4 M-18,-8 L-30,-22 M18,-8 L30,-22', '#c2410c', 4) + '<ellipse cx="0" cy="4" rx="26" ry="16" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/><circle cx="-8" cy="-10" r="3.5" fill="#0f172a"/><circle cx="8" cy="-10" r="3.5" fill="#0f172a"/>'; }
  function person(x, y, k, c) { return at(x, y, k, '<circle cx="0" cy="-34" r="13" fill="#fcd9b6" stroke="#334155" stroke-width="2.5"/><path d="M-18,30 V-4 Q-16,-18 0,-18 Q16,-18 18,-4 V30 Z" fill="' + c + '" stroke="#334155" stroke-width="2.5"/>'); }
  function many(list, y, k, draw) { return list.map(function (x) { return at(x, y, k, draw()); }).join(''); }
  function dike(x, y) { return '<path d="M' + x + ',' + y + ' L' + (x + 24) + ',' + (y - 46) + ' H' + (x + 48) + ' L' + (x + 72) + ',' + y + ' Z" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="3"/>'; }

  /* Hook: planting day on the bare mudflat, before any result. */
  var figHook = card(box(0, 0, 400, 110, '#e0f2fe', ' rx="16"') + box(0, 96, 400, 26, '#7dd3fc') + box(0, 120, 400, 82, MUD) + wave(60, 98, 20) + wave(200, 98, 20) + wave(330, 98, 20) +
    many([40, 90, 140, 190, 240], 134, 0.62, young) + many([64, 114, 164, 214], 168, 0.7, young) + person(300, 146, 1, '#fdba74') + person(356, 152, 1.15, '#93c5fd') + lab(200, 232, 'bãi lầy trống', 'bare mudflat'), 264);

  /* Learning part 1. */
  var figBreath = card(box(0, 110, 400, 48, MUD) + path('M30,132 H214', '#57534e', 6) + at(122, 80, 1, mam()) + path('M262,134 H376', '#57534e', 6) + [276, 304, 332, 360].map(function (x) { return path('M' + x + ',134 V74', '#57534e', 9); }).join('') +
    [290, 318, 346].map(function (x) { return S.arrow(x, 26, x, 66, BLUE); }).join('') + lab(122, 190, 'cây mắm', 'Avicennia') + lab(300, 190, 'rễ thở', 'breathing roots'), 222);
  var figStilt = card(box(0, 134, 400, 34, MUD) + at(120, 98, 1.2, duoc()) + '<path d="M284,60 Q268,100 262,134 H338 Q332,100 316,60 Z" fill="#fde68a" stroke="#92400e" stroke-width="3"/>' + path('M292,62 L280,134 M300,62 V134 M308,62 L320,134 M276,84 H324 M268,110 H332', '#92400e', 2.5) + lab(120, 200, 'cây đước', 'Rhizophora') + lab(300, 200, 'cái nơm', 'fish basket'), 232);
  function salt(x, y) { return '<rect class="salt" x="' + (x - 5) + '" y="' + (y - 5) + '" width="10" height="10" fill="#ffffff" stroke="#475569" stroke-width="2"/>'; }
  var figSalt = card(box(0, 104, 400, 56, '#a5d8f3') + at(96, 100, 1.2, duoc()) + at(304, 100, 1.2, mam()) + [22, 34, 158, 170].map(function (x, i) { return salt(x, 122 + 18 * (i % 2)); }).join('') +
    [282, 304, 326].map(function (x, i) { return salt(x, 40 - 8 * (i % 2)); }).join('') + [236, 372].map(function (x) { return salt(x, 146); }).join('') + lab(92, 192, 'chặn ở rễ', 'blocked at root') + lab(290, 192, 'đẩy ra ở lá', 'pushed out by leaf'), 224);
  var figSpear = card(box(0, 126, 400, 40, MUD) + box(150, 104, 250, 22, '#7dd3fc') + '<ellipse cx="90" cy="34" rx="78" ry="26" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>' + [50, 90, 130].map(function (x) { return at(x, 70, 0.8, spear()); }).join('') + at(90, 122, 0.9, spear()) +
    S.arrow(180, 78, 262, 78, BLUE) + '<g transform="translate(226 106) rotate(80)">' + spear() + '</g>' + at(340, 102, 0.9, young()) + lab(90, 198, 'trụ mầm', 'sprouted seed') + lab(286, 198, 'trôi rồi bén rễ', 'drifts, then roots'), 230);
  var TREES = [110, 160, 210, 260];
  var figWave = card(box(0, 104, 400, 26, SEA) + box(0, 130, 330, 24, MUD) + box(328, 130, 72, 24, MUD) + many(TREES, 113, 0.58, duoc) + wave(40, 106, 44) + wave(136, 106, 28) + wave(236, 106, 16) + wave(304, 106, 9) + dike(326, 130) + lab(66, 186, 'sóng cao', 'high wave') + lab(196, 186, 'rừng', 'forest') + lab(350, 186, 'đê', 'dyke'), 218);
  var figMud = card(box(0, 74, 400, 60, SEA) + '<path d="M0,132 H150 Q190,112 230,110 H400 V158 H0 Z" fill="' + MUD + '"/>' + many([250, 310, 366], 93, 0.6, duoc) + S.arrow(24, 62, 130, 62, BLUE) + S.arrow(176, 62, 214, 62, BLUE) +
    [[30, 88], [58, 104], [84, 90], [112, 106], [140, 92], [168, 104]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#92400e"/>'; }).join('') + lab(100, 190, 'nước mang bùn', 'water with mud') + lab(306, 190, 'bùn lắng lại', 'mud settles'), 222);

  /* Learning part 2. */
  var figNursery = card(box(0, 60, 400, 78, '#a5d8f3') + box(0, 138, 400, 24, MUD) + at(120, 80, 1.95, duoc()).replace(/<ellipse[^>]*>/, '') + at(300, 80, 1.95, duoc()).replace(/<ellipse[^>]*>/, '') + box(0, 0, 400, 24, '#4d9f5b') + at(212, 90, 0.55, fish('#fde047')) + at(120, 112, 0.42, fish('#fb923c')) + at(300, 108, 0.45, shrimp()) + at(212, 124, 0.45, crab()) + lab(200, 194, 'tôm, cua, cá con', 'young shrimp, crabs, fish'), 226);
  function carbon(n, x, y, w, name) { var s = ''; for (var i = 0; i < n; i++) s += '<circle class="' + name + '" cx="' + (x + (i % w) * 26) + '" cy="' + (y + 24 * Math.floor(i / w)) + '" r="9" fill="#334155"/>'; return s; }
  var figCarbon = card(box(0, 88, 400, 82, MUD) + at(110, 64, 0.8, duoc()) + carbon(2, 170, 62, 2, 'up') + carbon(8, 230, 114, 4, 'down') + lab(300, 50, 'cây: 2 phần', 'trees: 2 parts') + lab(200, 202, 'bùn: 8 phần', 'mud: 8 parts'), 234);
  var figHeight = card('<path d="M0,152 L400,62 V172 H0 Z" fill="' + MUD + '"/><path d="M0,100 H231 L0,152 Z" fill="#7dd3fc"/>' + many([40, 78, 116], 120, 0.55, dead).replace(/translate\((\d+) 120\)/g, function (m, x) { return 'translate(' + x + ' ' + (152 - 0.225 * x - 16).toFixed(1) + ')'; }) +
    [250, 300, 350].map(function (x) { return at(x, (152 - 0.225 * x - 18).toFixed(1), 0.6, x === 250 ? mam() : duoc()); }).join('') + lab(90, 204, 'quá thấp', 'too low', RED) + lab(300, 204, 'đúng độ cao', 'right height', GREEN), 236);
  function pond(x, open) { return box(x, 96, 170, 44, open ? '#7dd3fc' : '#94a89a') + '<path d="M' + x + ',140 L' + (x + 10) + ',74 H' + (x + 26) + ' L' + (x + 36) + ',140 Z M' + (x + 134) + ',140 L' + (x + 144) + ',' + (open ? 122 : 74) + ' H' + (x + 160) + ' L' + (x + 170) + ',140 Z" fill="#a16207" stroke="#713f12" stroke-width="2.5"/>'; }
  var figPond = card(box(0, 140, 400, 20, MUD) + pond(16, false) + pond(214, true) + many([272, 300, 328], 124, 0.62, young) + S.arrow(392, 92, 352, 92, BLUE) + lab(101, 192, 'bờ kín', 'closed bank') + lab(299, 192, 'triều ra vào', 'tide flows in'), 224);
  var figShrimp = card(box(0, 104, 400, 46, '#a5d8f3') + box(0, 150, 400, 14, MUD) + '<path d="M0,164 V104 H120 L140,150 H262 L282,104 H400 V164 Z" fill="' + MUD + '"/>' + many([36, 92, 310, 366], 83, 0.7, duoc) + at(196, 126, 0.55, shrimp()) + person(200, 62, 0.8, '#93c5fd') + '<path d="M156,90 H246 L234,106 H168 Z" fill="#a16207" stroke="#713f12" stroke-width="2.5"/>' + lab(66, 196, 'rừng', 'forest') + lab(202, 196, 'tôm, cua', 'shrimp, crab') + lab(338, 196, 'rừng', 'forest'), 228);
  var figHelp = card(box(0, 128, 400, 34, MUD) + many([50, 350], 98, 1, duoc) + box(96, 104, 208, 12, '#d6a76c', ' stroke="#78350f" stroke-width="2.5"') + path('M112,116 V136 M200,116 V136 M288,116 V136', '#78350f', 6) + person(168, 82, 0.72, '#fdba74') + person(222, 74, 0.98, '#93c5fd') + lab(200, 194, 'đi trên cầu, cùng bố mẹ', 'on the boardwalk, with parents'), 226);

  /* The four ideas together. */
  function cell(x, y, art, vi, en, c) { return box(x, y, 184, 142, '#ffffff', ' rx="12" stroke="#94a3b8" stroke-width="2"') + art + lab(x + 92, y + 108, vi, en, c); }
  var figSummary = card(cell(10, 10, at(60, 66, 0.6, mam()) + at(144, 66, 0.6, duoc()), 'ở bùn mặn', 'salty mud', GREEN) + cell(206, 10, wave(246, 84, 40) + many([290], 66, 0.62, duoc) + wave(350, 84, 14), 'làm yếu sóng', 'weaken waves', BLUE) +
    cell(10, 162, at(0, 10, 1, box(20, 212, 164, 16, MUD) + at(102, 197, 0.5, duoc()) + '<circle cx="40" cy="204" r="4" fill="#92400e"/><circle cx="54" cy="194" r="4" fill="#92400e"/><circle cx="160" cy="202" r="4" fill="#92400e"/>'), 'giữ bùn lại', 'hold the mud', INK) + cell(206, 162, S.arrow(222, 206, 256, 206, BLUE) + many([282, 312, 342], 218, 0.62, young), 'đúng chỗ', 'right place', GREEN), 314);

  /* p1: grams of salt in a litre of water, outside and inside two trees. */
  var figP1 = card(box(0, 128, 400, 92, '#a5d8f3') + at(100, 116, 1.25, duoc()) + at(300, 116, 1.25, mam()) + [280, 300, 320].map(function (x, i) { return salt(x, 54 - 8 * (i % 2)); }).join('') +
    lab(200, 184, 'nước biển: 35 g', 'sea water: 35 g', BLUE) + lab(100, 252, 'cây 1', 'tree 1') + lab(300, 252, 'cây 2', 'tree 2') + lab(100, 298, 'thân: 0,5 g', 'trunk: 0.5 g') + lab(300, 298, 'thân: 4 g', 'trunk: 4 g'), 330);

  var altBreath = q('Cây mắm có nhiều rễ nhỏ mọc thẳng lên khỏi bùn. Bên cạnh là rễ thở vẽ to, mũi tên chỉ không khí đi xuống.', 'An Avicennia tree with many small roots standing up from the mud. Beside it, enlarged breathing roots with arrows for air.');
  var altWave = q('Sóng đi từ trái sang phải qua bốn cây đước, thấp dần tới chân đê.', 'A wave moves from left to right past four Rhizophora trees, getting lower on its way to the dyke.');
  var altMud = q('Nước mang những hạt bùn chảy tới đám rễ đước, nền bùn ở đó cao hơn.', 'Water carries bits of mud towards the Rhizophora roots, where the mud floor is higher.');
  var altHeight = q('Bãi dốc. Ba cây non chết ở chỗ thấp ngập nước. Ba cây to ở phần cao hơn.', 'A sloping shore. Three dead seedlings stand in the low flooded part. Three big trees stand higher up.');
  var altPond = q('Ao bên trái có bờ kín, không có cây. Ao bên phải bờ đã mở, nước vào và có ba cây con.', 'The pond on the left has closed banks and no plants. The one on the right is open, water flows in and three seedlings grow.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-mangrove',
    version: 1,
    minutes: 30,
    summary: q('Cây ngập mặn sống thế nào trong bùn mặn, làm yếu sóng ra sao, và vì sao trồng thật nhiều cây vẫn có thể không thành rừng?', 'How do mangroves live in salty mud and weaken waves, and why can planting very many still fail to make a forest?'),
    terms: [q('rừng ngập mặn', 'mangrove forest'), q('rễ thở', 'breathing roots (pneumatophores)'), q('rễ chống', 'stilt roots'), q('trụ mầm', 'propagule (sprouted seed)'), q('nước dâng do bão', 'storm surge'), q('bãi lầy', 'mudflat'), q('phục hồi rừng', 'forest restoration')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Nhân Dân', verified: '2026-12-26', title: q('Cà Mau nỗ lực giữ rừng ven biển', 'Ca Mau works to keep its coastal forest (Vietnamese)'), url: 'https://www.youtube.com/watch?v=hIBEv_hSf6M' },
      { kind: 'video', lang: 'vi', source: 'UNDP Climate', verified: '2026-12-26', title: q('Hồi sinh rừng ngập mặn ở Việt Nam', 'Mangrove revitalization in Viet Nam (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VLYiSImPFlU' },
      { kind: 'video', lang: 'en', source: 'National Geographic', verified: '2026-12-26', title: q('Đo rừng ngập mặn (tiếng Anh)', 'Measuring Mangroves | Explorers in the Field'), url: 'https://www.youtube.com/watch?v=rIXeDlgx5Rc' }
    ],
    steps: {
      hook: {
        scenario: q('Cả xã ra bãi lầy trống ngoài biển, nơi xưa nay chưa có cây nào. Một ngày họ trồng xong 5 000 cây đước con, thẳng hàng. Ai cũng vui.', 'A whole commune goes out to a bare mudflat by the sea, where no tree has ever grown. In one day they plant 5,000 young Rhizophora in straight rows. Everyone is happy.'),
        prompt: q('Con đoán xem, vài năm sau quay lại thì thấy gì?', 'What do you think they will find when they return a few years later?'),
        figure: { svg: figHook, alt: q('Hai người đứng trên bãi lầy sát biển, trước mặt là những hàng cây con mới trồng.', 'Two people stand on a mudflat by the sea, facing rows of newly planted seedlings.') },
        options: [
          { text: q('Một khu rừng non xanh kín cả bãi', 'A young green forest all over the flat') },
          { text: q('Chừng một nửa số cây còn sống', 'About half of the trees still alive') },
          { text: q('Hầu như chẳng còn cây nào', 'Hardly any trees left') }
        ],
        answer: 2,
        reveal: q('Nhiều khả năng cây đã chết gần hết. Một nghiên cứu ở Đông Nam Á thấy trồng trên bãi lầy trống như thế, cứ 100 trụ mầm chỉ hơn 1 cái sống. Vậy cây ngập mặn cần gì? Và khi đã thành rừng, nó giữ bờ bằng cách nào?', 'Most likely nearly all have died. A study in Southeast Asia found that on bare mudflats like this, only a little over 1 in 100 lived. So what do mangroves need? And once they form a forest, how do they protect the shore?')
      },
      explore: {
        intro: q('Hai trò này cho con đoán chuyện của sóng và của cây non. Các chuyện đều là giả sử. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'In these two games you guess about waves and about young trees. All the cases are made up. Pick a case, guess, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-mangrove/shore',
        tasks: [
          { id: 'b8mg-t1', auto: true, text: q('Mở Sóng qua rừng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Waves through the forest. Get 4 cases right on the first guess.') },
          { id: 'b8mg-t2', auto: true, text: q('Mở Có nên trồng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Plant or not. Get 4 cases right on the first guess.') },
          { id: 'b8mg-t3', auto: false, text: q('Con nhớ lại một bờ biển, bờ sông từng thấy. Ở đó có cây, có đê hay để trống? Nghĩ xong thì đánh dấu.', 'Think of a sea shore or river bank you have seen. Did it have trees, a dyke, or nothing? Tick when you have thought about it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đứng vững giữa bùn và sóng', 'Standing firm in mud and waves'),
            items: [
              { svg: figBreath, alt: altBreath, text: q('Bùn ngập nước có rất ít oxygen. Cây mắm mọc rễ thở nhô lên khỏi bùn để lấy không khí khi nước rút.', 'Flooded mud holds very little oxygen. Avicennia sends breathing roots up out of the mud to take in air at low tide.') },
              { svg: figStilt, alt: q('Cây đước đứng trên chùm rễ chống toả tròn. Bên cạnh là cái nơm úp cá có dáng giống thế.', 'A Rhizophora tree stands on a ring of stilt roots. Beside it is a fish basket of a similar shape.'), text: q('Cây đước có rễ chống toả ra quanh gốc như cái nơm. Nhờ vậy cây đứng vững trên bùn mềm.', 'Rhizophora has stilt roots spreading around its base like a fish basket. They keep it steady on soft mud.') },
              { svg: figSalt, alt: q('Cây đước có các hạt muối nằm ngoài rễ. Cây mắm có hạt muối trên lá.', 'Around the Rhizophora, salt grains stay outside the roots. The Avicennia has salt grains on its leaves.'), text: q('Đước chặn phần lớn muối ngay ở rễ. Mắm còn đẩy bớt muối ra qua lá, có khi thấy cả hạt muối.', 'Rhizophora blocks most of the salt at its roots. Avicennia also pushes salt out through its leaves, sometimes leaving visible grains.') },
              { svg: figSpear, alt: q('Trên tán đước treo ba trụ mầm. Một cái cắm xuống bùn, một cái trôi theo nước, xa hơn có một cây con.', 'Three sprouted seeds hang from the tree. One stands in the mud, one drifts away, and farther on a young plant grows.'), text: q('Hạt đước nảy mầm ngay trên cây mẹ. Trụ mầm rụng xuống, cắm vào bùn hoặc trôi đi nơi khác rồi bén rễ.', 'Rhizophora seeds sprout while still on the parent tree. They drop, stick in the mud or drift elsewhere, then take root.') },
              { svg: figWave, alt: altWave, text: q('Sóng luồn qua rễ và thân, cứ va thêm lại yếu thêm một chút. Rừng càng rộng, sóng tới đê càng thấp.', 'Waves push through roots and trunks and lose a little strength at each one. The wider the forest, the lower the waves at the dyke.') },
              { svg: figMud, alt: altMud, text: q('Đám rễ làm nước chảy chậm lại, bùn trong nước lắng xuống. Rễ nhỏ đan nhau giữ lấy bùn, nên bờ đỡ lở.', 'The roots slow the water, so the mud in it settles. Fine tangled roots hold it, and the shore wears away less.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Người ta đo được 100 m rừng làm sóng thấp đi 13–66%. Còn nước dâng do bão thì cả 1 km rừng chỉ hạ được 5–50 cm.', 'Measurements show 100 m of forest lowers waves by 13–66%. But a whole 1 km of forest lowers a storm surge by only 5–50 cm.') },
          { type: 'callout', kind: 'myth', text: q('Có rừng ngập mặn thì khỏi lo bão? Không. Bão lớn có thể quật đổ cả rừng. Vẫn cần đê, cần tin báo bão và đi sơ tán.', 'With mangroves, is there no need to fear storms? No. A big storm can break the forest too. Dykes, warnings and evacuation are still needed.') },
          { type: 'check', question: mc('b8mg-c1', 'explain',
            q('Người ta nạo kênh rồi đổ bùn vào một khu rừng mắm. Lớp bùn dày lấp kín mọi rễ thở. Thân và lá không bị gì. Vài tháng sau cây chết dần. Vì sao?', 'Workers dredge a canal and dump the mud in an Avicennia forest. The thick layer buries every breathing root. Trunks and leaves are unharmed. Over the next months the trees slowly die. Why?'), [
              [q('Rễ thở bị che nắng nên không quang hợp cho cây', 'The breathing roots are shaded and cannot photosynthesise'), q('Lá vẫn xanh và vẫn đủ nắng. Con nhớ lại việc chính của loại rễ này.', 'The leaves are green and still in the sun. Recall the main job of these roots.')],
              [q('Bùn mới quá mặn nên lá cây bị muối phủ kín', 'The new mud is so salty that salt covers the leaves'), q('Mắm vốn quen với bùn mặn. Đề cho biết cái gì đã thay đổi quanh gốc cây?', 'Avicennia is used to salty mud. What does the story say has changed around the trees?')],
              [q('Phần rễ ở dưới sâu bị thiếu oxygen để hô hấp', 'The roots deep below lack oxygen for respiration'), q('Rễ thở giống như ống thở của người lặn. Lấp mất ống thì phần bên dưới bị ngạt.', 'Breathing roots work like a snorkel. Block it and the part below suffocates.'), true],
              [q('Lớp bùn nặng làm rễ thở gãy nên cây bị đổ', 'The heavy mud snaps the breathing roots and trees fall'), q('Đề nói cây chết dần mà thân không bị gì. Cây đổ có giống như vậy không?', 'The trees die slowly with unharmed trunks. Is that what falling over looks like?')]
            ], q('Rễ cũng phải hô hấp như mọi phần sống khác của cây. Vì vậy đổ bùn, đổ rác vào rừng ngập mặn có thể giết cây dù không ai chặt.', 'Roots respire like every other living part of a plant. So dumping mud or rubbish in a mangrove forest can kill trees that nobody cuts.')) },
          {
            type: 'chain',
            title: q('Giữ rừng và trồng lại cho đúng', 'Keeping the forest and replanting it well'),
            items: [
              { svg: figNursery, alt: q('Dưới đám rễ đước ngập nước có hai con cá nhỏ, một con tôm và một con cua.', 'Among the flooded Rhizophora roots are two small fish, a shrimp and a crab.'), text: q('Đám rễ là chỗ trú của tôm, cua, cá con. Lá rụng mục ra lại nuôi nhiều con vật nhỏ.', 'The roots shelter young shrimp, crabs and fish. Fallen leaves rot and feed many small animals.') },
              { svg: figCarbon, alt: q('Mười chấm thay cho carbon của rừng: hai chấm ở cây, tám chấm nằm trong bùn.', 'Ten dots stand for the carbon of the forest: two in the trees, eight in the mud.'), text: q('Lá, rễ chết vùi trong bùn thiếu oxygen nên mục rất chậm. Gần tám phần mười carbon của rừng nằm trong bùn.', 'Dead leaves and roots rot very slowly in mud with little oxygen. Nearly eight tenths of the forest’s carbon lies in the mud.') },
              { svg: figHeight, alt: altHeight, text: q('Mỗi loài hợp với một độ cao trên bãi. Trồng quá thấp thì cây non ngập gần suốt ngày, lại bị sóng lay.', 'Each species suits a certain height on the shore. Planted too low, seedlings are under water most of the day and shaken by waves.') },
              { svg: figPond, alt: altPond, text: q('Nhiều ao tôm cũ bị bờ chặn mất triều. Mở lối cho nước ra vào, có nơi cây tự mọc lại.', 'Many old shrimp ponds have banks that shut out the tide. Let the water flow again and in some places trees return without planting.') },
              { svg: figShrimp, alt: q('Kênh nước giữa hai dải rừng đước. Trong kênh có tôm, một người ngồi trên xuồng.', 'A channel between two strips of Rhizophora. There is a shrimp in it and a person in a boat.'), text: q('Ở Cà Mau, nhiều nhà nuôi tôm, cua ngay dưới rừng đước. Năm 2024 có gần 26 000 ha như vậy.', 'In Ca Mau, many families raise shrimp and crabs under the Rhizophora forest. In 2024 there were nearly 26,000 ha of this.') },
              { svg: figHelp, alt: q('Một bạn nhỏ và một người lớn đi trên cầu gỗ giữa rừng đước.', 'A child and an adult walk on a wooden boardwalk through the forest.'), text: q('Nhà mình cũng góp sức được: đi thăm rừng theo lối có cầu, không xả rác, không bẻ trụ mầm, kể cho bạn bè.', 'Your family can help too: visit on the boardwalk, leave no litter, break off no sprouted seeds, and tell others.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Thuốc diệt cỏ thời chiến tranh phá hơn nửa rừng Cần Giờ. Từ năm 1978, người dân trồng lại khoảng 20 000 ha. Năm 2000, UNESCO vinh danh.', 'Wartime herbicides destroyed over half of Can Gio’s mangroves. From 1978 people replanted about 20,000 ha. UNESCO recognised it in 2000.') },
          { type: 'callout', kind: 'myth', text: q('Cứ trồng thật nhiều là có rừng? Chưa chắc. Cần Giờ trồng lại nơi vốn từng là rừng, khác hẳn bãi lầy chưa bao giờ có cây.', 'Does planting a lot always make a forest? Not always. Can Gio replanted land that had been forest, unlike a flat where no tree ever grew.') },
          { type: 'callout', kind: 'warning', text: q('Con không tự ra bãi lầy: bùn có thể giữ chặt chân, triều lên rất nhanh. Có lệnh sơ tán bão thì cả nhà đi ngay.', 'Never go onto a mudflat alone: mud can trap your legs and the tide rises fast. If told to evacuate before a storm, the whole family goes at once.') },
          { type: 'check', question: mc('b8mg-c2', 'real-world',
            q('Đội A: “Trồng 10 000 cây trong một ngày!” Đội B: “Trồng 1 000 cây, ba năm sau còn 600.” (giả sử). Muốn góp tiền cho rừng thật, nên hỏi đội A câu nào trước?', 'Team A: “We planted 10,000 trees in one day!” Team B: “We planted 1,000; three years later 600 are left.” (made up). To give money for real forest, what should you ask team A first?'), [
              [q('Hôm ấy có bao nhiêu người tới trồng cây cùng đội?', 'How many people came to plant with the team that day?'), q('Đông người thì trồng nhanh. Nhưng con đang muốn biết điều gì về cây?', 'Many hands plant faster. But what do you want to know about the trees?')],
              [q('Mỗi cây con đội mua hết bao nhiêu tiền?', 'How much did the team pay for each seedling?'), q('Giá rẻ là tốt, nhưng cây rẻ mà chết thì có thành rừng không?', 'Cheap is good, but do cheap trees that die make a forest?')],
              [q('Năm sau đội có định trồng nhiều hơn nữa không?', 'Will the team plant even more next year?'), q('Trước khi trồng thêm, nên biết chuyện gì đã xảy ra với đợt trước.', 'Before planting more, it helps to know what became of the last lot.')],
              [q('Sau vài năm, còn bao nhiêu cây trong số ấy sống?', 'After a few years, how many of them are alive?'), q('Đội B có con số này, đội A thì chưa nói.', 'Team B gives this number. Team A has not.'), true]
            ], q('Số cây trồng chỉ cho biết đội đã bỏ công. Muốn biết có thành rừng không thì phải quay lại đếm sau nhiều năm. Có thể đội A cũng làm tốt, nên hỏi trước đã.', 'The number planted only shows effort. To know whether a forest is growing, someone must come back and count years later. Team A may have done well too, so ask first.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn hình: cây mắm và cây đước, sóng cao rồi thấp khi qua cây, bùn quanh rễ đước, ba cây con ở chỗ có nước vào.', 'Four pictures: Avicennia and Rhizophora, a wave high and then low past a tree, mud around roots, three seedlings where water flows in.') },
        keyPoints: [
          { svg: figBreath, alt: altBreath, text: q('Rễ thở lấy không khí, rễ chống giữ cây đứng vững.', 'Breathing roots take in air; stilt roots keep trees steady.') },
          { svg: figWave, alt: altWave, text: q('Rừng rộng làm yếu sóng dần, nhưng không chặn được bão lớn.', 'A wide forest weakens waves but cannot stop a big storm.') },
          { svg: figMud, alt: altMud, text: q('Nước chậm lại, bùn lắng xuống, rễ giữ lấy bùn.', 'Water slows, mud settles and roots hold it.') },
          { svg: figHeight, alt: altHeight, text: q('Trồng đúng độ cao, đúng loài thì cây mới dễ sống.', 'Right height and right species: trees are likely to live.') },
          { svg: figPond, alt: altPond, text: q('Trả lại lối cho triều, cây có thể tự mọc.', 'Give the tide its way back and trees may return.') }
        ],
        links: [
          { lesson: 'b8-environment', note: q('Bài đó nói rừng ngập mặn giúp người đi biển. Bài này cho con thấy cây làm việc ấy thế nào và cách giữ rừng.', 'That lesson said mangroves help fishers. This one shows how the trees do their work and how to keep them.') },
          { lesson: 'b7-plant-transport', note: q('Con đã biết nước đi từ rễ lên lá. Cây ngập mặn cũng vậy, chỉ thêm việc xử lí muối.', 'You know how water travels from root to leaf. Mangroves do the same, and also have to deal with salt.') },
          { lesson: 'b8-ecological-factors', note: q('Mỗi loài có giới hạn sinh thái riêng. Vì vậy trên cùng một bờ, mỗi độ cao lại hợp với một loài cây.', 'Each species has its own tolerance range. That is why each height on one shore suits a different tree.') }
        ]
      },
      practice: {
        questions: [
          mc('b8mg-p1', 'connect',
            q('Hình ghi số gam muối trong mỗi lít nước, ở ngoài và ở trong thân hai cây ngập mặn (giả sử). Nhớ lại đường nước đi từ rễ lên lá ở lớp 7. Nhận xét nào hợp với hình?', 'The picture gives the grams of salt in each litre of water, outside and inside two mangrove trees (made up). Recall from grade 7 how water travels from root to leaf. Which statement fits the picture?'), [
              [q('Rễ cây 1 chặn muối kĩ hơn, cây 2 thải thêm muối ở lá', 'Tree 1 keeps out more salt at its roots; tree 2 also sheds it by leaf'), q('Thân cây 1 gần như nước ngọt. Trên lá cây 2 thì thấy hạt muối.', 'The water in trunk 1 is almost fresh. On the leaves of tree 2 there are salt grains.'), true],
              [q('Rễ cây 2 chặn muối kĩ hơn, cây 1 thải thêm muối ở lá', 'Tree 2 keeps out more salt at its roots; tree 1 also sheds it by leaf'), q('Nước qua rễ rồi mới tới thân. Con so hai con số ghi ở thân.', 'Water passes the roots before the trunk. Compare the two numbers for the trunks.')],
              [q('Rễ hai cây đều để muối vào hết, rồi cùng thải ra ở lá', 'Both trees let all the salt in, then both shed it by leaf'), q('Nếu muối vào hết thì nước trong thân phải mặn bằng nước ở đâu?', 'If all the salt came in, how salty would the water in the trunk be?')],
              [q('Hai cây đều lấy nước mưa ở lá, không dùng nước ở rễ', 'Both trees drink rain through the leaves, not water at the roots'), q('Vậy muối trong thân từ đâu tới? Con dò lại chiều nước đi trong cây.', 'Then where does the salt in the trunk come from? Trace the direction of water in a plant.')]
            ], q('Cả hai cây đều chặn được phần lớn muối ở rễ: từ 35 g chỉ còn 0,5 g và 4 g. Phần lọt vào cây 2 nhiều hơn nên nó cần thêm một lối thải.', 'Both trees keep out most of the salt at the roots: 35 g falls to 0.5 g and 4 g. More gets into tree 2, so it needs an extra way out.'),
            { svg: figP1, alt: q('Hai cây cùng đứng trong nước biển có 35 g muối mỗi lít. Thân cây 1 có 0,5 g. Thân cây 2 có 4 g, trên lá có hạt màu trắng.', 'Two trees stand in sea water with 35 g of salt per litre. Trunk 1 has 0.5 g. Trunk 2 has 4 g, with white grains on the leaves.') }),
          {
            id: 'b8mg-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cứ qua thêm 50 m rừng, sóng chỉ còn cao bằng 80% lúc mới vào đoạn ấy. Sóng cao 100 cm đi vào rừng. Qua hết 150 m rừng, sóng còn cao bao nhiêu xăng-ti-mét?', 'Suppose that after each 50 m of forest, a wave keeps 80% of the height it had when it entered that stretch. A 100 cm wave enters. How many centimetres high is it after 150 m of forest?'),
            answer: 51.2, tolerance: 0.05, unit: q('cm', 'cm'),
            commonErrors: [{ value: 40, feedback: q('Con đã trừ đều 20 cm cho mỗi đoạn. Sóng vào đoạn thứ hai có còn cao 100 cm không?', 'You took off 20 cm for each stretch. Is the wave still 100 cm high when it enters the second one?') }],
            wrongFeedback: q('Con chia rừng thành từng đoạn 50 m rồi tính lần lượt. Sóng ra khỏi đoạn trước mới vào đoạn sau.', 'Split the forest into 50 m stretches and work through them in turn. The wave leaving one stretch enters the next.'),
            explain: q('Có ba đoạn: 100 → 80 → 64 → 51,2 cm. Đoạn đầu hạ được 20 cm, đoạn cuối chỉ 12,8 cm. Vậy dải cây sát biển đỡ sóng nhiều nhất, nhưng các dải phía sau vẫn có ích.', 'There are three stretches: 100 → 80 → 64 → 51.2 cm. The first takes off 20 cm, the last only 12.8 cm. The seaward part weakens waves most, yet the rest still helps.')
          },
          mc('b8mg-p3', 'find-error',
            q('Đài báo bão gây nước dâng 3 m. Chú Tư nói: “Trước xóm có 1 km rừng ngập mặn. 100 m đã bớt được 66%, vậy 1 km thì nước chẳng vào nổi. Khỏi sơ tán!” Chú nhầm nặng nhất ở đâu?', 'The radio warns of a 3 m storm surge. Mr Tu says: “We have 1 km of mangroves in front. If 100 m takes away 66%, then with 1 km no water gets in. No need to evacuate!” What is his worst mistake?'), [
              [q('Chú phải nhân 66% với 10 thì mới ra đúng cho 1 km', 'He should multiply 66% by 10 to get it right for 1 km'), q('Nhân lên thì được 660%. Có thứ gì bớt đi được 660% không?', 'That gives 660%. Can anything shrink by 660%?')],
              [q('Chú lấy số đo của sóng đem tính cho mực nước dâng', 'He uses a number measured for waves to judge the rise of water'), q('Sóng là gợn nhấp nhô ở trên. Nước dâng là cả mặt biển cao lên, rừng khó cản hơn nhiều.', 'Waves are the ups and downs on top. A surge is the whole sea rising, which a forest can hardly hold back.'), true],
              [q('Chú tưởng rừng rộng thì đỡ sóng hơn rừng hẹp', 'He thinks a wide forest weakens waves more than a narrow one'), q('Con nhớ lại đường đi của sóng qua từng hàng cây. Chỗ này chú có sai không?', 'Recall how a wave passes row after row of trees. Is he wrong about this?')],
              [q('Chú tin đài, trong khi tin bão thường báo quá lên', 'He trusts the radio, though storm news often exaggerates'), q('Nếu tin sai thì mất một buổi. Nếu tin đúng mà ở lại thì sao?', 'If the warning is wrong, you lose an evening. If it is right and you stay, then what?')]
            ], q('Kể cả lấy số cao nhất là 50 cm cho 1 km rừng, nước vẫn dâng 2,5 m. Có rừng vẫn đỡ hơn không có. Nhưng bão lớn sắp vào thì phải nghe tin báo và đi sơ tán.', 'Even at the best figure, 50 cm for 1 km of forest, the water would still rise 2.5 m. The forest helps. But with a big storm coming, follow the warnings and evacuate.')),
          {
            id: 'b8mg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nơi ấy quy định rừng phải chiếm ít nhất 60% diện tích mỗi vuông tôm. Vuông nhà cô Út rộng 5 ha, ao chiếm 2,6 ha, còn lại là rừng. Cô phải trả lại cho rừng ít nhất bao nhiêu héc-ta ao?', 'Suppose a local rule says forest must cover at least 60% of each shrimp plot. Mrs Ut’s plot is 5 ha. Ponds now take 2.6 ha and the rest is forest. At least how many hectares of pond must she give back to forest?'),
            answer: 0.6, tolerance: 0.001, unit: q('ha', 'ha'),
            commonErrors: [{ value: 0.4, feedback: q('Con xem lại 0,4 là hiệu của hai số nào. Nhà cô cần bao nhiêu héc-ta rừng?', 'Check which two numbers give 0.4. How many hectares of forest does she need?') }],
            wrongFeedback: q('Con tính diện tích rừng tối thiểu của cả vuông 5 ha. Rồi so với diện tích rừng đang có.', 'Find the smallest forest area allowed for the whole 5 ha. Then compare it with the forest she has now.'),
            explain: q('Rừng phải có ít nhất 60% của 5 ha, tức là 3 ha. Hiện có 5 − 2,6 = 2,4 ha, nên còn thiếu 3 − 2,4 = 0,6 ha. Tỉ lệ thật thì mỗi nơi một khác.', 'Forest must be at least 60% of 5 ha, which is 3 ha. She has 5 − 2.6 = 2.4 ha now, so 3 − 2.4 = 0.6 ha is missing. The real share differs from place to place.')
          },
          mc('b8mg-p5', 'what-if',
            q('Giả sử ở một bờ biển, dải thấp phía ngoài chỉ có mắm mọc, dải cao phía trong mới có đước. Khoảng trống cần trồng nằm ở dải thấp. Kho giống còn rất nhiều đước, ít mắm. Nên làm gì?', 'Suppose that on one coast only Avicennia grows on the low outer strip, and Rhizophora only on the higher inner strip. The gap to plant is on the low strip. The nursery has plenty of Rhizophora but few Avicennia. What is best?'), [
              [q('Trồng mắm trước, phần còn thiếu thì ươm thêm', 'Plant Avicennia first, and grow more for the rest'), q('Loài đang tự sống ở độ cao ấy là lời mách tốt nhất.', 'The species already living at that height is the best clue.'), true],
              [q('Trồng đước cho kín, vì kho đang có sẵn nhiều', 'Fill the gap with Rhizophora, as there is plenty'), q('Kho có sẵn thì tiện cho người. Còn cây thì cần gì để sống?', 'That suits the people. But what do the trees need to live?')],
              [q('Trồng mỗi loài một nửa cho rừng được đa dạng', 'Plant half of each so the forest is more diverse'), q('Đa dạng là điều hay. Nhưng vì sao dải thấp trước nay không có đước?', 'Diversity is good. But why has the low strip never had any Rhizophora?')],
              [q('Trồng đước thật dày để cây nọ đỡ cây kia', 'Plant Rhizophora very close so they support each other'), q('Trồng dày có làm chỗ ấy bớt ngập không?', 'Does close planting make the place flood any less?')]
            ], q('Nhiều nơi trồng đước chỉ vì trụ mầm to, dễ nhặt, dễ cắm. Một nghiên cứu ở Đông Nam Á coi việc chọn sai loài, sai chỗ là lí do chính khiến nhiều đợt trồng hỏng.', 'Many projects plant Rhizophora just because its big sprouts are easy to collect and push in. A study in Southeast Asia names wrong species and wrong site as a main reason plantings fail.')),
          {
            id: 'b8mg-p6', type: 'order', kind: 'real-world',
            prompt: q('Một cánh rừng ngập mặn đang chết dần. Xã muốn cứu rừng mà không phí công. Con xếp các việc theo thứ tự hợp lí.', 'A mangrove forest is slowly dying. The commune wants to save it without wasting effort. Put the steps in a sensible order.'),
            items: [
              { text: q('Tìm xem vì sao cây chết: do nước, do sóng hay do người chặt', 'Find out why trees die: water, waves or cutting') },
              { text: q('Gỡ nguyên nhân ấy, ví dụ khơi lại cống bị lấp', 'Remove that cause, for example by clearing a blocked culvert') },
              { text: q('Chờ một, hai mùa quả, đếm xem có bao nhiêu cây con tự mọc', 'Wait one or two fruiting seasons and count the new seedlings') },
              { text: q('Trồng thêm vào những chỗ vẫn còn trống', 'Plant in the places that are still bare') },
              { text: q('Mỗi năm quay lại đếm cây trồng còn sống', 'Come back each year and count the planted trees still alive') }
            ],
            wrongFeedback: q('Nếu nguyên nhân cũ vẫn còn thì cây mới trồng sẽ ra sao? Con cũng nghĩ xem lúc nào mới biết chỗ nào còn trống.', 'If the old cause is still there, what happens to newly planted trees? Also ask when you can tell which places are still bare.'),
            explain: q('Làm theo thứ tự này, có khi chẳng phải trồng nhiều. Trồng ngay từ đầu thì dễ tốn cây, vì điều làm rừng chết vẫn còn đó.', 'In this order, little planting may be needed. Planting first often wastes seedlings, because whatever killed the forest is still there.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để đoán chuyện một cửa sông, giúp một xã ven biển và góp ý cho bạn.', 'Use what you have learned to think about a river mouth, help a coastal commune and advise a friend.'),
        mission: q('Cùng bố mẹ làm bờ biển nhỏ trong khay: đắp dốc cát ẩm, một nửa cắm nhiều que tăm bỏ đầu nhọn, nửa kia để trống. Đổ ít nước, lấy tấm bìa đẩy sóng nhẹ. Cát bên nào trôi nhiều hơn?', 'With your parents, build a small shore in a tray: a slope of damp sand, one half full of toothpicks with the sharp tips removed, the other half bare. Add a little water and push gentle waves with a card. Which side loses more sand?'),
        questions: [
          mc('b8mg-a1', 'what-if',
            q('Giả sử nhiều đập mới ở thượng nguồn giữ lại gần hết bùn, nước sông về tới biển trong hơn hẳn. Rừng ngập mặn ở cửa sông vẫn còn nguyên. Nhiều năm sau, bờ dưới rừng dễ thế nào?', 'Suppose many new dams upstream hold back nearly all the mud, and the river reaches the sea much clearer. The mangroves at its mouth are untouched. After many years, what is likely for the shore under them?'), [
              [q('Vẫn cao lên như trước, vì rễ cây tự làm ra bùn', 'It rises as before, because the roots make the mud'), q('Lá, rễ mục có góp một ít. Còn phần lớn bùn ở cửa sông vốn từ đâu trôi về?', 'Rotting leaves and roots add a little. But where does most of the mud at a river mouth come from?')],
              [q('Cao lên nhanh hơn, vì nước trong thì dễ lắng', 'It rises faster, because clear water settles easily'), q('Trong nước có gì để lắng xuống? Con so nước đục với nước trong.', 'What is there in the water to settle? Compare muddy water with clear water.')],
              [q('Không đổi gì, vì rừng còn nguyên thì bờ còn nguyên', 'Nothing changes, because the forest is untouched'), q('Rừng không đổi, nhưng sóng vẫn lấy bùn đi mỗi ngày. Có gì bù lại không?', 'The forest is the same, but waves still take mud away daily. Does anything replace it?')],
              [q('Bồi chậm lại, có thể lở dần, vì ít bùn được đưa tới', 'It builds up slower and may wear away, as less mud arrives'), q('Rễ chỉ giữ được thứ mà nước mang tới.', 'Roots can hold only what the water brings.'), true]
            ], q('Các nhà khoa học xem gần 370 km bờ biển có rừng ở Đồng bằng sông Cửu Long. Nơi thiếu bùn, rừng rộng cũng không đủ giữ bờ khỏi lở, nhưng chặt rừng thì bờ lở nặng hơn.', 'Scientists studied nearly 370 km of forested coast in the Mekong Delta. Where mud was lacking, even a wide forest could not stop erosion, but cutting it made erosion worse.')),
          mc('b8mg-a2', 'real-world',
            q('Giả sử xã có dải rừng đước rộng 300 m che trước đê. Bốn mươi gia đình ở đó sống nhờ tôm cua. Xã muốn các nhà khá hơn mà đê vẫn được che. Nên chọn cách nào?', 'Suppose a commune has a 300 m wide strip of Rhizophora in front of its dyke. Forty families there live on shrimp and crabs. The commune wants them to earn more while the dyke stays sheltered. Which plan is best?'), [
              [q('Chặt nửa rừng phía biển, đào ao nuôi tôm thật dày', 'Cut the seaward half and dig ponds packed with shrimp'), q('Nửa rừng ấy gặp sóng trước tiên. Mất nó thì sóng tới đê sẽ thế nào?', 'That half meets the waves first. Without it, what reaches the dyke?')],
              [q('Giữ đủ bề rộng rừng, nuôi tôm cua thưa dưới tán', 'Keep the full width and raise a few shrimp and crabs under it'), q('Đê còn được che, các nhà vẫn có thu nhập nên cũng muốn giữ rừng.', 'The dyke stays sheltered, and families who earn from the forest want to keep it.'), true],
              [q('Rào kín cả rừng, từ nay không cho ai vào bắt cua', 'Fence off the whole forest and let nobody catch crabs'), q('Rừng còn đó. Nhưng bốn mươi nhà lấy gì sống, và ai sẽ giúp trông rừng?', 'The forest stays. But how will forty families live, and who will help guard it?')],
              [q('Bán hết gỗ đước, lấy tiền ấy xây con đê cao hơn', 'Sell all the timber and use the money for a higher dyke'), q('Gỗ bán được một lần. Còn sóng thì sau đó ngày nào cũng đánh thẳng vào đâu?', 'Timber sells once. After that, where do the waves strike every day?')]
            ], q('Nuôi thưa thì mỗi héc-ta ít tôm hơn, đổi lại đỡ tốn thức ăn, và tôm có chứng nhận bán được giá hơn. Cả nước có khoảng 170 000 ha rừng ngập mặn (đo từ vệ tinh, năm 2020).', 'Low-density ponds give fewer shrimp per hectare, but need little feed, and certified shrimp sell for more. Vietnam has about 170,000 ha of mangroves (measured by satellite, 2020).')),
          {
            id: 'b8mg-a3', type: 'open', kind: 'explain',
            prompt: q('Minh nhắn vào nhóm lớp: “Chủ nhật này bọn mình tự ra bãi lầy trồng 500 cây đước nhé. Khỏi báo người lớn, càng nhiều cây càng tốt!” Con viết vài câu trả lời Minh.', 'Minh writes in the class group: “This Sunday let’s go to the mudflat by ourselves and plant 500 Rhizophora. No need to tell the grown-ups. The more trees, the better!” Write a few sentences back.'),
            points: [
              q('Khen ý tốt, nhưng nói rõ không tự ra bãi lầy vì bùn lún và triều lên nhanh.', 'Praise the idea, but say clearly not to go alone because of deep mud and the fast tide.'),
              q('Nói rằng trồng nhiều chưa đủ, phải đúng chỗ và đúng loài, nên hỏi người giữ rừng.', 'Say that many trees are not enough; the place and species must be right, so ask the forest rangers.'),
              q('Đưa ra một việc khác cả lớp làm được, có người lớn đi cùng.', 'Suggest something else the class can do with adults.')
            ],
            model: q('Minh ơi, ý cậu hay lắm, nhưng đừng tự ra bãi lầy. Bùn giữ chân, triều lên là không chạy kịp. Với lại trồng sai chỗ thì 500 cây cũng chết gần hết. Hay mình nhờ cô hỏi ban quản lí rừng xem nên trồng ở đâu, cây gì? Trong lúc chờ, cả lớp cùng thầy cô đi thăm rừng trên lối có cầu nhé.', 'Minh, I love your idea, but let’s not go to the mudflat by ourselves. The mud traps your legs and you cannot outrun the tide. And in the wrong place, nearly all 500 would die. Shall we get our teacher to ask the forest office where planting is needed, and which tree? Meanwhile the class can visit the forest on the boardwalk with teachers.'),
            explain: q('Ngày trồng cây nào cũng cần người biết rõ con nước và bãi. Có khi ban quản lí rừng bảo rằng chỗ ấy nên để cây tự mọc, và lớp con giúp bằng cách kể cho mọi người biết.', 'Every planting day needs someone who knows the tides and the shore. The forest office may even say the place should regrow by itself, and your class can help by spreading the word.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8mg-r1', front: q('Cây ngập mặn sống trong bùn thiếu oxygen và nước mặn nhờ đâu?', 'How do mangroves live in salty mud with little oxygen?'), back: q('Rễ thở nhô lên lấy không khí. Rễ chống giữ cây đứng vững. Rễ chặn bớt muối, có loài còn thải muối qua lá.', 'Breathing roots stick up to take in air. Stilt roots keep the tree steady. Roots keep out much of the salt, and some species also shed it through leaves.') },
          { id: 'b8mg-r2', front: q('Vì sao rừng càng rộng thì sóng tới đê càng thấp?', 'Why are waves at the dyke lower behind a wider forest?'), back: q('Sóng va vào rễ và thân, mỗi hàng cây làm nó yếu thêm một chút.', 'Waves hit roots and trunks, and each row of trees weakens them a little more.') },
          { id: 'b8mg-r3', front: q('Có rừng ngập mặn rồi, bão lớn vào có cần sơ tán không?', 'With mangroves in front, must people still evacuate before a big storm?'), back: q('Có. Rừng làm yếu sóng nhưng chỉ hạ được một phần nước dâng. Vẫn cần đê, tin báo bão và sơ tán.', 'Yes. The forest weakens waves but lowers only part of the surge. Dykes, warnings and evacuation are still needed.') },
          { id: 'b8mg-r4', front: q('Vì sao nhiều đợt trồng rừng ngập mặn bị hỏng?', 'Why do many mangrove plantings fail?'), back: q('Trồng chỗ quá thấp, nhiều sóng, hoặc sai loài. Có nơi chỉ cần mở lối cho triều là cây tự mọc.', 'The place is too low or too exposed, or the species is wrong. In some places, letting the tide back in is enough for trees to return.') },
          { id: 'b8mg-r5', front: q('Làm sao vừa giữ rừng vừa có thu nhập?', 'How can people keep the forest and still earn a living?'), back: q('Nuôi tôm cua thưa dưới tán rừng và giữ đủ bề rộng của rừng, như nhiều nhà ở Cà Mau.', 'Raise shrimp and crabs at low density under the trees and keep the forest wide enough, as many families in Ca Mau do.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
