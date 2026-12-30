/* Lesson: b8-rice-pests — Thiên địch, rầy nâu bùng phát sau khi phun và cách giữ lúa ít hại (KHTN 8, Chương VIII, hệ sinh thái, phần mở rộng). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (chỗ nào chỉ đọc bản tóm tắt hay trích đoạn tìm kiếm thì ghi rõ):
 * - Thuốc trừ sâu diệt thiên địch, nặng nhất với loài săn mồi và ong kí sinh ở mặt nước; rầy sinh sản nhanh nên bùng lên; ở vùng nhiệt đới rầy nâu có thể qua 12 lứa một năm;
 *   ở ô đã phun, thiên địch đông lại sau khi rầy đã bùng; đầu vụ loài ăn mùn, ăn sinh vật nổi nuôi thiên địch; lúa thừa đạm làm rầy sống và đẻ nhiều hơn; rầy thích nghi với giống kháng;
 *   nên giữ ếch, vịt, cá; Java: 765 loài nhện và côn trùng, khoảng 17% ăn cây: Islam, Heong, Catling, Kiritani (IRRI), FAO, Background Study Paper 62, 2012, http://www.fao.org/4/ap630e/ap630e.pdf .
 *   Cùng tài liệu: các nhà khoa học còn bàn về việc gieo đồng loạt trên vùng rất rộng. Bài chỉ nói gieo theo lịch của địa phương.
 * - Trứng rầy nở sau 4–8 ngày; nhện, bọ rùa, chuồn chuồn ăn rầy; bọ xít mù xanh hút trứng, ong kí sinh tấn công trứng; cháy rầy; chỉ dùng thuốc khi rầy sắp gây thiệt hại đáng kể;
 *   giống chống chịu, chia nhỏ phân đạm, gieo cùng lúc với hàng xóm, để cây bờ ruộng ra hoa: Pacific Pests, Pathogens and Weeds, Fact Sheet 064, https://apps.lucidcentral.org/pppw_v12/text/web_full/entities/rice_brown_planthopper_064.htm .
 * - Trứng rầy nằm sâu trong mô lúa, bờ có hoa thì trứng bị kí sinh và ăn nhiều hơn; mật hoa nuôi ong kí sinh: Rice Today (IRRI), https://ricetoday.irri.org/managing-pests-with-nature/ .
 *   Phun sớm trừ sâu ăn lá giết ong kí sinh và nhện: Rice Today (IRRI), https://ricetoday.irri.org/letting-nature-manage-its-battles/ .
 * - Trồng cây có mật quanh ruộng ở Thái Lan, Trung Quốc, Việt Nam, bốn năm: bớt 70% số lần phun, thêm 5% năng suất: Gurr và cs. 2016, Nature Plants (PubMed, tóm tắt), https://doi.org/10.1038/nplants.2016.14 .
 *   An Giang: ruộng lúa bờ hoa phun 2–3 lần thay vì 5–7 lần mỗi vụ: Báo Nông nghiệp 2021-11-14, https://nongnghiepmoitruong.vn/giam-50-chi-phi-thuoc-bao-ve-thuc-vat-nho-mo-hinh-ruong-lua-bo-hoa-d307585.html .
 * - Rầy nâu ở đồng bằng sông Hồng đã kháng Fenobucarb (7/7 nơi) và Imidacloprid (4/7 nơi): Cục Bảo vệ thực vật, https://www.ppd.gov.vn/FileUpload/Documents/nghiencuutinhkhangthuoc.doc .
 * - Bản tin rầy tính theo con/m²; né rầy, giống kháng, bớt đạm, giữ nhện, bọ rùa, ong; "4 đúng": VietnamPlus 2026-08-25, https://www.vietnamplus.vn/ray-nau-bung-phat-ca-mau-cap-bach-phong-tru-post1132329.vnp .
 *   "4 đúng", thời gian cách li, bao bì về nơi thu gom, không phun định kì: Nhân Dân 2019-09-24, https://nhandan.vn/su-dung-thuoc-bao-ve-thuc-vat-dung-cach-an-toan-post371812.html .
 * - Thuốc có thể ngăn mất mùa lớn; rửa hoặc gọt rau quả; người không phun thì tránh xa lúc phun và một thời gian sau đó: WHO 2022-09-15, https://www.who.int/news-room/fact-sheets/detail/pesticide-residues-in-food .
 *   Trẻ em không pha, không phun thuốc, không vào ruộng có biển báo vừa phun: American Academy of Pediatrics, https://aap.org/en/patient-care/environmental-health/promoting-healthy-environments-for-children/pesticides .
 *   Thuốc còn đọng trên cây, đất, nước tưới: US EPA (tiếng Việt), https://www.epa.gov/system/files/documents/2021-09/wps_protect-poster_8x12_vietnamese.pdf .
 *   Trúng độc: gọi 115, đưa ra chỗ thoáng, mang theo bao bì, nhãn thuốc: BV Đa khoa Tâm Anh, cập nhật 2024-11-13, https://tamanhhospital.vn/xu-tri-ngo-doc-thuoc-tru-sau/ .
 * Sâu cuốn lá và rầy lưng trắng hại lúa (trò 2): kiến thức nông học phổ biến, chỉ xem trích đoạn tờ 423 cùng bộ Pacific Pests, chưa mở.
 * Mọi số rầy, số nhện, ngưỡng và phần trăm trong trò chơi, câu hỏi là số giả sử. Ngưỡng thật do cán bộ bảo vệ thực vật địa phương hướng dẫn. Hình vẽ không theo tỉ lệ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', BROWN = '#7c2d12';
  /** Two languages; in Vietnamese a number stays on one line with its thousands and its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:\d{3}|m²|con|rầy|nhện|khóm|ngày|tuần|năm|loài|lứa)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function path(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function many(list, draw) { return list.map(function (p) { return draw(p[0], p[1]); }).join(''); }

  /* ===== The animals (side views show three legs; spiders have eight) ===== */
  function hopper(x, y, k) { return '<g class="ray">' + at(x, y, k, path('M-8,9 l-7,10 M2,10 l1,11 M10,8 l9,9', INK, 2.2) + '<ellipse cx="0" cy="4" rx="19" ry="8" fill="#b45309" stroke="' + INK + '" stroke-width="2"/>' + path('M-29,5 Q-12,-13 12,-5 L8,6 Z', INK, 2, '#d97706') + '<circle cx="18" cy="1" r="7" fill="#b45309" stroke="' + INK + '" stroke-width="2"/><circle cx="20" cy="-1" r="2.4" fill="' + INK + '"/>') + '</g>'; }
  function spider(x, y, k) {
    var legs = [[-34, -20], [-20, -27], [10, -27], [30, -20]].map(function (p, i) { var s = -8 + i * 6; return 'M' + s + ',-4 L' + ((s + p[0]) / 2) + ',' + (p[1] - 2) + ' L' + p[0] + ',' + (p[1] + 9) + ' M' + s + ',4 L' + ((s + p[0]) / 2) + ',' + (2 - p[1]) + ' L' + p[0] + ',' + (-p[1] - 9); }).join(' ');
    return '<g class="nhen">' + at(x, y, k, path(legs, INK, 2.6) + '<ellipse cx="-13" cy="0" rx="14" ry="11" fill="#57534e" stroke="' + INK + '" stroke-width="2"/><circle cx="8" cy="0" r="9" fill="#78716c" stroke="' + INK + '" stroke-width="2"/><circle cx="13" cy="-3" r="1.8" fill="#fff"/><circle cx="13" cy="3" r="1.8" fill="#fff"/>') + '</g>';
  }
  function wasp(x, y, k) { return at(x, y, k, path('M-2,6 l-5,11 M3,6 l1,12 M8,5 l7,10', INK, 2) + path('M0,-5 Q-26,-30 -30,-12 Q-22,-2 0,-3 Z', LINE, 2, '#e0f2fe') + '<ellipse cx="-20" cy="5" rx="13" ry="6" fill="#111827"/><circle cx="3" cy="0" r="7" fill="#374151"/><circle cx="15" cy="-2" r="6" fill="#111827"/>' + path('M18,-7 L30,-15 M20,-5 L33,-8', INK, 2)); }
  function mirid(x, y, k) { return at(x, y, k, path('M-8,8 l-8,11 M2,8 l0,12 M10,7 l8,10', '#14532d', 2.2) + '<ellipse cx="-2" cy="0" rx="23" ry="9" fill="#4ade80" stroke="#14532d" stroke-width="2.2"/>' + path('M-24,0 L4,-7', '#14532d', 2) + '<circle cx="23" cy="0" r="6" fill="#111827"/>' + path('M27,-4 L42,-14 M26,5 L25,20', INK, 2.2)); }
  function dragonfly(x, y, k) { return at(x, y, k, path('M6,-2 L-14,-28 L0,-30 Z M8,-2 L14,-31 L26,-26 Z M6,2 L-14,28 L0,30 Z M8,2 L14,31 L26,26 Z', LINE, 2, '#e0f2fe') + path('M6,0 L-46,0', RED, 7) + '<circle cx="8" cy="0" r="8" fill="' + RED + '"/><circle cx="20" cy="0" r="7" fill="' + INK + '"/>'); }
  function ladybird(x, y, k) { return at(x, y, k, path('M-10,9 l-4,8 M0,10 v8 M10,9 l5,8', INK, 2.4) + path('M-20,10 Q-18,-16 4,-14 Q20,-12 20,10 Z', INK, 2.4, '#ef4444') + '<circle cx="22" cy="4" r="7" fill="' + INK + '"/><circle cx="-6" cy="-3" r="3.4" fill="' + INK + '"/><circle cx="6" cy="2" r="3.4" fill="' + INK + '"/>'); }
  function midge(x, y, k) { return at(x, y, k, path('M-2,4 l-7,13 M3,4 l1,14 M7,3 l9,12', INK, 1.8) + path('M0,-3 Q-18,-24 -24,-8 Z', LINE, 1.8, '#e0f2fe') + '<ellipse cx="-6" cy="2" rx="14" ry="4" fill="#64748b"/><circle cx="10" cy="-1" r="5" fill="#475569"/>'); }

  /* ===== Rice, flowers, tools ===== */
  function rice(x, y, k, dry) { var c = dry ? '#b45309' : '#16a34a', d = dry ? '#92400e' : '#15803d'; return '<g class="khom">' + at(x, y, k, path('M-3,0 Q-10,-46 -34,-66 M3,0 Q10,-46 34,-64 M-6,0 Q-22,-26 -42,-34 M6,0 Q22,-26 42,-32', d, 4.5) + path('M0,0 Q-3,-50 -9,-84 M1,0 Q7,-50 12,-80', c, 5)) + '</g>'; }
  function flower(x, y, c) { return path('M' + x + ',' + y + ' v-24', '#15803d', 3.5) + [0, 72, 144, 216, 288].map(function (a) { var r = a * Math.PI / 180; return '<circle cx="' + (x + 7 * Math.sin(r)).toFixed(1) + '" cy="' + (y - 31 - 7 * Math.cos(r)).toFixed(1) + '" r="5.5" fill="' + c + '" stroke="#92400e" stroke-width="1"/>'; }).join('') + '<circle cx="' + x + '" cy="' + (y - 31) + '" r="4" fill="#92400e"/>'; }
  function bottle(x, y, k) { return at(x, y, k, path('M-8,-34 H8 V-20 L18,-8 V32 H-18 V-8 L-8,-20 Z', LINE, 2.5, '#fca5a5') + '<rect x="-12" y="0" width="24" height="22" fill="#fff" stroke="' + LINE + '" stroke-width="2"/>' + path('M-6,5 l12,12 M6,5 l-12,12', RED, 3)); }
  function mist(x, y, w, h) { var s = ''; for (var i = 1; i <= 16; i++) s += '<circle cx="' + (x + w * ((i * 0.618) % 1)).toFixed(1) + '" cy="' + (y + h * ((i * 0.5698) % 1)).toFixed(1) + '" r="3.2" fill="#a78bfa"/>'; return s; }
  function mud(x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" rx="5" fill="#a16207"/>'; }
  function cell(x, y, w, h, art, vi, en, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + w / 2, y + h - 34, vi, en, fill); }
  function eggs(x, y, n) { var s = ''; for (var i = 0; i < n; i++) s += '<ellipse class="trung" cx="' + (x + i * 9) + '" cy="' + y + '" rx="3.6" ry="9" fill="#ffffff" stroke="' + INK + '" stroke-width="1.6"/>'; return s; }
  function clip(x, y) { return '<rect x="' + (x - 26) + '" y="' + (y - 32) + '" width="52" height="64" rx="6" fill="#fef3c7" stroke="' + LINE + '" stroke-width="2.5"/><rect x="' + (x - 12) + '" y="' + (y - 38) + '" width="24" height="11" rx="4" fill="#64748b"/>' + path('M' + (x - 16) + ',' + (y - 14) + ' v14 m8,-14 v14 m8,-14 v14 m8,-14 v14 M' + (x - 16) + ',' + (y + 10) + ' v12 m8,-12 v12', INK, 2.6); }

  /* Hook: the same day, one month after spraying. */
  var figHook = card(mud(10, 146, 184) + mud(206, 146, 184) + rice(56, 146, 1.1) + rice(146, 146, 1.1) + rice(252, 146, 1.1) + rice(342, 146, 1.1) +
    many([[44, 128], [72, 112], [40, 100], [60, 86], [134, 128], [162, 112], [130, 100], [156, 86], [100, 130]], function (x, y) { return hopper(x, y, 0.62); }) + many([[262, 122]], function (x, y) { return hopper(x, y, 0.62); }) + bottle(102, 40, 0.8) +
    path('M200,14 V164', '#94a3b8', 3) + lab(102, 192, 'đã phun', 'sprayed', RED) + lab(298, 192, 'không phun', 'not sprayed', GREEN), 226);

  /* Chain 1: from guards to surge. */
  var figBurn = card(mud(14, 142, 176) + mud(210, 142, 176) + rice(102, 142, 1.25) + hopper(80, 126, 0.75) + hopper(126, 120, 0.75) + rice(298, 142, 1.25, true) + many([[262, 128], [286, 110], [318, 126], [340, 108], [300, 88]], function (x, y) { return hopper(x, y, 0.75); }) + lab(102, 188, 'rầy hút nhựa', 'sucking sap') + lab(298, 188, 'cháy rầy', 'hopperburn', RED), 222);
  var figGuards = card(cell(10, 10, 380, 130, spider(70, 48, 0.9) + dragonfly(204, 48, 0.9) + ladybird(320, 48, 1.1), 'ăn rầy', 'eat planthoppers', GREEN) + cell(10, 150, 380, 126, mirid(116, 188, 1.1) + wasp(280, 192, 1.1), 'phá trứng rầy', 'destroy the eggs', GREEN), 286);
  var figSpray = card(cell(10, 10, 184, 178, bottle(44, 58, 0.9) + mist(72, 26, 104, 92) + at(122, 76, 1, '<g transform="rotate(180)">' + spider(0, 0, 1.05) + '</g>'), 'nhện chết', 'spiders die', RED) + cell(206, 10, 184, 178, '<rect x="236" y="38" width="124" height="66" rx="16" fill="#86efac" stroke="#15803d" stroke-width="3"/>' + path('M246,52 H350 M246,92 H350', '#15803d', 2) + eggs(271, 72, 7), 'trứng rầy', 'hopper eggs'), 198);
  var figSurge = card(mud(14, 138, 372) + rice(70, 138, 1.15) + rice(200, 138, 1.15) + rice(330, 138, 1.15) + many([[52, 120], [84, 106], [60, 88], [182, 122], [214, 108], [190, 90], [222, 74], [312, 120], [344, 106], [318, 88]], function (x, y) { return hopper(x, y, 0.66); }) + spider(136, 128, 0.72) + lab(104, 186, 'rầy: rất nhiều', 'many hoppers', RED) + lab(302, 186, 'nhện: còn ít', 'few spiders'), 220);

  /* Chain 2: what to do. */
  var figCount = card(mud(34, 140, 170) + rice(120, 140, 1.4) + hopper(98, 122, 0.8) + hopper(146, 112, 0.8) + spider(122, 92, 0.75) + '<circle cx="122" cy="106" r="54" fill="none" stroke="' + BLUE + '" stroke-width="6"/>' + path('M160,144 L190,174', BLUE, 9) + clip(300, 78) + lab(306, 146, 'rầy và nhện', 'both kinds') + lab(94, 192, 'vạch gốc lúa', 'open the clump'), 226);
  var figScale = card('<rect x="50" y="110" width="76" height="40" fill="#fbbf24" stroke="' + LINE + '" stroke-width="2.5"/><rect x="274" y="22" width="76" height="128" fill="#f87171" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M20,150 H380', LINE, 4) + '<path d="M20,64 H262 M362,64 H382" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="10 8" fill="none"/>' + hopper(88, 92, 0.8) + spider(178, 116, 0.9) + many([[296, 48], [330, 78], [298, 108]], function (x, y) { return hopper(x, y, 0.72); }) + lab(140, 28, 'ngưỡng', 'threshold', BLUE) + lab(100, 184, 'để yên', 'leave it', GREEN) + lab(300, 184, 'cần xem xét', 'time to act', RED), 218);
  function row(y, art, vi, en) { return '<rect x="10" y="' + y + '" width="380" height="76" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(118, y + 34, vi, en, INK, 'start'); }
  var figPlant = card(row(10, rice(66, 78, 0.72), 'giống kháng rầy', 'resistant variety') + row(94, path('M44,106 H88 L94,160 H38 Z', LINE, 2.5, '#e2e8f0') + path('M54,134 H78', RED, 6), 'không thừa phân đạm', 'no excess nitrogen') + row(178, '<rect x="40" y="194" width="52" height="46" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect x="40" y="194" width="52" height="13" fill="#ef4444"/>' + path('M54,222 l9,9 l17,-15', GREEN, 4.5), 'gieo đúng lịch', 'sow on schedule'), 264);
  var figFlower = card(mud(10, 142, 380) + path('M10,142 Q100,112 190,142 Z', '#a16207', 2, '#a16207') + flower(50, 130, '#facc15') + flower(82, 126, '#fb923c') + flower(114, 126, '#facc15') + flower(146, 130, '#fb923c') + wasp(96, 52, 0.9) + wasp(238, 70, 0.9) + S.arrow(130, 52, 196, 62, LINE, 3) + rice(262, 142, 1) + rice(344, 142, 0.95) + lab(100, 188, 'mật nuôi ong', 'nectar for wasps', GREEN) + lab(296, 188, 'ong tìm trứng', 'wasps seek eggs'), 222);
  var figFour = card(cell(10, 10, 184, 126, bottle(102, 48, 0.72), 'đúng thuốc', 'right product') + cell(206, 10, 184, 126, path('M276,22 H320 L314,76 H282 Z', LINE, 2.5, '#ffffff') + path('M281,56 H317 L314,76 H282 Z', '#7c3aed', 2, '#c4b5fd') + path('M296,34 h10 M296,45 h10', LINE, 2.5), 'đúng liều', 'right dose') +
    cell(10, 146, 184, 126, '<circle cx="102" cy="186" r="28" fill="#ffffff" stroke="' + LINE + '" stroke-width="4"/>' + path('M102,168 V186 L115,194', LINE, 4), 'đúng lúc', 'right time') + cell(206, 146, 184, 126, path('M232,190 H284', LINE, 7) + path('M284,180 L302,174 V206 L284,200 Z', LINE, 2.5, '#94a3b8') + mist(308, 166, 50, 46), 'đúng cách', 'right way'), 282);

  var figSummary = card(cell(10, 10, 184, 128, spider(66, 48, 0.9) + wasp(144, 50, 0.95), 'thiên địch', 'keep guards', GREEN) + cell(206, 10, 184, 128, clip(298, 49), 'đếm trước', 'count first', BLUE) + cell(10, 148, 184, 128, rice(62, 218, 0.68) + flower(116, 216, '#facc15') + flower(150, 216, '#fb923c'), 'trồng khéo', 'grow wisely', GREEN) + cell(206, 148, 184, 128, bottle(298, 186, 0.78), 'thuốc sau', 'spray last', RED), 286);

  /* ===== Question pictures: data only ===== */
  function grid(rows, xs, first, fills) { return rows.map(function (r, i) { var y = 12 + i * 62; return '<rect x="10" y="' + y + '" width="380" height="58" rx="8" fill="' + (i ? (i % 2 ? '#ffffff' : '#f1f5f9') : '#dbeafe') + '"/>' + r.map(function (c, j) { return !c[0] ? '' : lab(xs[j], y + 25, c[0], c[1] || c[0], j && i ? BLUE : INK, j ? 'middle' : 'start'); }).join(''); }).join(''); }
  var figCage = card(grid([[['', ''], ['đã phun', 'sprayed'], ['không phun', 'not sprayed']], [['quây lưới', 'netted'], ['30'], ['80']], [['để ngỏ', 'open'], ['60'], ['12']]], [24, 184, 311]), 204);
  /* p1: the web of a rice field early in the season; arrows point to the eater. */
  function box(x, y, w, art, vi, en) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="100" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + w / 2, y + 68, vi, en); }
  var figWeb = card(box(125, 10, 150, spider(200, 38, 0.6), 'nhện', 'spider') + box(24, 160, 150, midge(98, 184, 1), 'muỗi nhỏ', 'midge') + box(226, 160, 150, hopper(301, 184, 1), 'rầy nâu', 'planthopper') + box(24, 310, 150, path('M75,342 q12,-14 24,0 q12,14 24,0 q12,-14 24,0', BROWN, 6), 'mùn', 'rotting bits') + box(226, 310, 150, rice(301, 352, 0.42), 'lúa', 'rice') +
    S.arrow(99, 306, 99, 266, LINE, 4) + S.arrow(301, 306, 301, 266, LINE, 4) + S.arrow(112, 156, 150, 116, LINE, 4) + S.arrow(288, 156, 250, 116, LINE, 4), 420);
  var COUNTS = [14, 9, 22, 11, 19];
  var figClumps = card(mud(10, 118, 380) + COUNTS.map(function (n, i) { var x = 50 + i * 75; return rice(x, 118, 0.82) + hopper(x, 106, 0.5) + '<text x="' + x + '" y="162" text-anchor="middle" font-size="24" font-weight="700" fill="' + RED + '">' + n + '</text>'; }).join('') + lab(200, 194, 'số rầy đếm được ở mỗi khóm', 'planthoppers counted per clump'), 228);
  var FIELDS = [['bác An', 'Mr An', 28, 8], ['bác Bình', 'Mr Binh', 14, 1], ['cô Cúc', 'Ms Cuc', 25, 3], ['chú Dũng', 'Mr Dung', 36, 9]];
  var figFields = card(grid([[['ruộng', 'field'], ['rầy', 'hoppers'], ['nhện', 'spiders']]].concat(FIELDS.map(function (f) { return [[f[0], f[1]], ['' + f[2]], ['' + f[3]]]; })), [28, 210, 326]), 328);
  var PRODUCTS = [['K', 95, 90, 7], ['L', 85, 20, 7], ['M', 88, 10, 21], ['N', 25, 5, 3]];
  var figProducts = card(grid([[['thuốc', 'type'], ['rầy', 'hoppers'], ['nhện', 'spiders'], ['cách li', 'wait']]].concat(PRODUCTS.map(function (p) { return [[p[0]], [p[1] + '%'], [p[2] + '%'], [p[3] + ' ngày', p[3] + ' days']]; })), [24, 146, 236, 328]), 328);

  var altGuards = q('Hàng trên: nhện, chuồn chuồn, bọ rùa. Hàng dưới: bọ xít xanh nhỏ và ong kí sinh tí hon.', 'Top row: a spider, a dragonfly, a ladybird. Bottom row: a small green bug and a tiny parasitic wasp.');
  var altSurge = q('Ruộng lúa đầy rầy nâu, chỉ còn một con nhện.', 'A rice field full of brown planthoppers with a single spider.');
  var altCount = q('Kính lúp soi gốc lúa có rầy và nhện. Bên cạnh là bảng ghi số đếm.', 'A magnifying glass over the base of a rice clump with planthoppers and a spider. A tally sheet beside it.');
  var altPlant = q('Ba hàng: khóm lúa khoẻ, bao phân có dấu trừ, tờ lịch có dấu tích.', 'Three rows: a healthy clump, a fertiliser bag with a minus sign, a calendar with a tick.');
  var altFour = q('Bốn ô: chai thuốc có nhãn, cốc đong, đồng hồ, vòi phun.', 'Four boxes: a labelled bottle, a measuring cup, a clock, a spray nozzle.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-rice-pests',
    version: 1,
    minutes: 30,
    summary: q('Vì sao có ruộng phun thuốc rồi mà rầy lại bùng lên, và người trồng lúa quyết định thế nào cho ít hại nhất?', 'Why do planthoppers surge in some fields after spraying, and how do rice growers decide with the least harm?'),
    terms: [q('thiên địch', 'natural enemy'), q('rầy nâu', 'brown planthopper'), q('ong kí sinh', 'parasitic wasp'), q('bùng phát trở lại', 'resurgence'), q('ngưỡng', 'threshold'), q('kháng thuốc', 'pesticide resistance'), q('thời gian cách li', 'waiting period before harvest'), q('ruộng lúa bờ hoa', 'rice field with flowering banks')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nông nghiệp Sinh thái', verified: '2026-12-26', title: q('Những loài côn trùng có ích bà con nông dân nên biết', 'Useful insects farmers should know (Vietnamese)'), url: 'https://www.youtube.com/watch?v=WFD3Z9Hd7uQ' },
      { kind: 'video', lang: 'vi', source: 'Truyền Hình Đồng Tháp', verified: '2026-12-26', title: q('Ruộng lúa bờ hoa: Đẹp cảnh quan, lợi kinh tế', 'Rice fields with flowering banks (Vietnamese)'), url: 'https://www.youtube.com/watch?v=K1g3nn0lSnE' },
      { kind: 'video', lang: 'en', source: 'Financial Times', verified: '2026-12-26', title: q('Trừ sâu hại theo cách của thiên nhiên (tiếng Anh)', 'Fighting agricultural pests, the natural way'), url: 'https://www.youtube.com/watch?v=YJ9UILJW53M' }
    ],
    steps: {
      hook: {
        scenario: q('Hai ruộng lúa sát nhau, cùng giống, cùng ngày gieo. Đầu vụ, chú Tư phun một loại thuốc diệt được nhiều loài sâu bọ. Ruộng bên cạnh không phun. Một tháng sau, rầy nâu ở ruộng chú Tư lại đông hơn hẳn.', 'Two rice fields lie side by side, same variety, same sowing day. Early on, Uncle Tu sprays a product that kills many kinds of insects. The field next door is not sprayed. A month later, Uncle Tu has far more brown planthoppers.'),
        prompt: q('Con đoán xem, vì sao ruộng đã phun lại nhiều rầy hơn?', 'Why do you think the sprayed field has more planthoppers?'),
        figure: { svg: figHook, alt: q('Hai ruộng lúa sát nhau. Ruộng đã phun có rất nhiều rầy, ruộng không phun chỉ có một con.', 'Two rice fields side by side. The sprayed one has many planthoppers, the other only one.') },
        options: [
          { text: q('Thuốc giả nên không giết được con rầy nào', 'The product was fake and killed no planthoppers') },
          { text: q('Thuốc giết cả những con vật vẫn ăn rầy', 'The product also killed the animals that eat them') },
          { text: q('Rầy ruộng bên sợ thuốc nên chạy sang đây', 'Hoppers next door feared the spray and moved here') }
        ],
        answer: 1,
        reveal: q('Lần phun ấy giết cả nhện và nhiều con vật khác vẫn ăn rầy mỗi ngày. Nhưng rầy cũng chết nhiều mà. Vậy vì sao vài tuần sau rầy đông lại được, còn nhện thì chưa?', 'That spray also killed spiders and many other animals that eat planthoppers every day. But many planthoppers died too. So why could they come back within weeks when the spiders could not?')
      },
      explore: {
        intro: q('Con đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu. Các ruộng ở trò 1 là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. The fields in game 1 are made up (suppose).'),
        widget: 'b8-rice-pests/field',
        tasks: [
          { id: 'b8pp-t1', auto: true, text: q('Mở Ruộng nào nhiều rầy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which field has more. Get 4 cases right on the first guess.') },
          { id: 'b8pp-t2', auto: true, text: q('Mở Bạn hay thù của lúa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Friend or foe of rice. Get 4 cases right on the first guess.') },
          { id: 'b8pp-t3', auto: false, text: q('Con nhớ lại một lần thấy nhện, chuồn chuồn hay bọ rùa ngoài vườn. Lúc ấy nó đang rình hay đang ăn gì? Nghĩ xong thì đánh dấu.', 'Remember a time you saw a spider, a dragonfly or a ladybird outdoors. What was it hunting or eating? Tick when you have thought about it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao rầy bùng lên sau khi phun', 'Why planthoppers surge after spraying'),
            items: [
              { svg: figBurn, alt: q('Khóm lúa xanh có hai con rầy. Khóm lúa khô nâu có năm con rầy.', 'A green clump with two planthoppers. A dry brown clump with five.'), text: q('Rầy nâu bám gốc lúa hút nhựa. Đông quá thì cả đám lúa vàng rồi khô, gọi là cháy rầy.', 'Brown planthoppers suck sap at the base of the rice. Too many of them turn whole patches yellow, then dry: hopperburn.') },
              { svg: figGuards, alt: altGuards, text: q('Ngày thường, nhiều con vật giữ rầy ở mức thấp. Con thì ăn rầy, con thì phá trứng. Chúng là thiên địch.', 'Normally many animals keep planthoppers low. Some eat them, some destroy the eggs. They are natural enemies.') },
              { svg: figSpray, alt: q('Bên trái, con nhện nằm ngửa trong màn thuốc. Bên phải, một hàng trứng nằm bên trong lá lúa.', 'Left, a spider on its back in the spray. Right, a row of eggs inside a rice leaf.'), text: q('Thuốc diệt nhiều loài giết luôn nhện và ong kí sinh. Còn trứng rầy thì nằm sâu trong lá lúa.', 'A broad insecticide kills spiders and parasitic wasps too. Planthopper eggs, meanwhile, lie deep inside the rice leaf.') },
              { svg: figSurge, alt: altSurge, text: q('Ở xứ nóng, rầy sinh tới 12 lứa một năm. Nhện đông lại chậm hơn. Rầy tăng vọt, gọi là bùng phát trở lại.', 'In the tropics planthoppers can have 12 generations a year. Spiders recover later. Planthoppers shoot up: this is resurgence.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Con gì bò trong ruộng cũng hại lúa”? Không. Ở Java người ta đếm được 765 loài nhện và côn trùng, chỉ khoảng 1/6 là loài ăn cây.', '“Everything that crawls in a field harms rice”? No. In Java people counted 765 kinds of spiders and insects; only about 1 in 6 eat plants.') },
          { type: 'check', question: mc('b8pp-c1', 'explain',
            q('Hình ghi số rầy mỗi khóm sau bốn tuần (giả sử). Ô quây lưới chỉ có rầy, ô để ngỏ có cả nhện. Số liệu cho con biết điều gì?', 'The table gives planthoppers per clump after four weeks (suppose). Netted plots hold only planthoppers; open plots have spiders too. What do the numbers tell you?'), [
              [q('Thuốc này vô dụng, phun ở ô nào cũng còn rầy', 'The product is useless, as hoppers remain everywhere'), q('Con so hai ô quây lưới với nhau xem thuốc có làm bớt rầy không.', 'Compare the two netted plots. Did the product cut the numbers there?')],
              [q('Rầy chỉ bùng lên khi ruộng có nhện để mất', 'Hoppers surge only where there were spiders to lose'), q('Trong lưới, phun làm rầy ít đi. Ngoài lưới, phun làm rầy đông lên.', 'Under the net, spraying cut the numbers. Outside, spraying raised them.'), true],
              [q('Phun ở đâu thì rầy ở đó cũng đông thêm lên', 'Wherever you spray, planthoppers always increase'), q('Con xem lại hàng ô quây lưới. 30 so với 80 thì là tăng hay giảm?', 'Look again at the netted row. Is 30 against 80 a rise or a drop?')],
              [q('Quây lưới giúp rầy khó sống hơn ngoài ruộng', 'A net makes life harder for hoppers than the open'), q('Con so hai ô không phun. Rầy trong lưới có ít hơn không?', 'Compare the two unsprayed plots. Are there fewer under the net?')]
            ], q('Muốn biết nhện có vai trò gì, người ta so nơi có nhện với nơi không có nhện, còn mọi thứ khác giữ như nhau. Cùng một lần phun mà hai nơi cho kết quả ngược nhau.', 'To learn what spiders do, compare a place with spiders to one without, keeping all else the same. The same spray gives opposite results in the two places.'),
            { svg: figCage, alt: q('Bảng số rầy mỗi khóm. Ô quây lưới: đã phun 30, không phun 80. Ô để ngỏ: đã phun 60, không phun 12.', 'Table of planthoppers per clump. Netted: sprayed 30, not sprayed 80. Open: sprayed 60, not sprayed 12.') }) },
          {
            type: 'chain',
            title: q('Giữ lúa mà ít hại nhất', 'Protecting rice with the least harm'),
            items: [
              { svg: figCount, alt: altCount, text: q('Trước hết là đếm. Người lớn vạch gốc nhiều khóm lúa ở nhiều chỗ, đếm cả rầy lẫn thiên địch.', 'Count first. Adults open many clumps in many spots and count both planthoppers and natural enemies.') },
              { svg: figScale, alt: q('Cột thấp dưới vạch ngưỡng có một con nhện bên cạnh. Cột cao vượt vạch có nhiều rầy.', 'A low bar under the threshold line with a spider beside it. A high bar above the line with many planthoppers.'), text: q('Ngưỡng là mức rầy bắt đầu làm mất nhiều lúa. Dưới ngưỡng, chưa cần thuốc. Cán bộ nông nghiệp biết ngưỡng từng vùng.', 'The threshold is where planthoppers start to cost much rice. Below it, no spraying yet. Local farm officers give the figure.') },
              { svg: figPlant, alt: altPlant, text: q('Lúa thừa đạm làm rầy đẻ nhiều hơn. Chọn giống kháng rầy và gieo theo lịch của vùng cũng giúp bớt rầy.', 'Too much nitrogen helps planthoppers breed. Resistant varieties and sowing by the local calendar also keep them down.') },
              { svg: figFlower, alt: q('Bờ ruộng có bốn bông hoa, ong tí hon bay từ hoa sang lúa.', 'A bank with four flowers; tiny wasps fly from the flowers to the rice.'), text: q('Thử trồng hoa quanh ruộng ở ba nước, có Việt Nam, người ta bớt được 70% số lần phun mà lúa vẫn tăng 5%.', 'In trials with flowers around fields in three countries, Vietnam included, spraying fell by 70% and yields still rose 5%.') },
              { svg: figFour, alt: altFour, text: q('Khi thật cần, người lớn dùng thuốc theo “4 đúng”. Phun xong phải chờ đủ số ngày cách li rồi mới gặt.', 'When truly needed, adults spray by the “4 rights”. Then they wait out the days on the label before harvest.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Thuốc trừ sâu có thể cứu một vụ lúa khỏi mất trắng. Điều cần nghĩ là dùng lúc nào, chỗ nào và loại nào.', 'An insecticide can save a crop from being lost. The question is when, where and which one to use.') },
          { type: 'callout', kind: 'myth', text: q('“Rầy không chết thì pha đặc gấp đôi”? Đừng. Vài con chịu được thuốc sống sót, đẻ ra lứa con cũng chịu được thuốc.', '“They did not die, so double the dose”? No. A few that withstand the product survive, and their young withstand it too.') },
          { type: 'callout', kind: 'warning', text: q('Con không pha, không phun, không cầm chai thuốc. Nghi có người trúng độc: báo người lớn, gọi 115, đưa nhãn thuốc cho bác sĩ.', 'Never mix, spray or handle pesticide. If someone may be poisoned: tell an adult, call 115 and give the label to the doctor.') },
          { type: 'check', question: mc('b8pp-c2', 'real-world',
            q('Con thả diều trên đê. Dây đứt, diều rơi xuống ruộng lúa vừa phun thuốc sáng nay. Con nên làm gì?', 'You are flying a kite on the dyke. The string snaps and the kite lands in a rice field sprayed this morning. What should you do?'), [
              [q('Đi ủng và đeo khẩu trang rồi lội thật nhanh ra nhặt', 'Put on boots and a mask, then wade out quickly'), q('Khẩu trang che mũi miệng. Còn tay và chân con quệt vào lá lúa thì sao?', 'A mask covers nose and mouth. What about your arms and legs brushing the leaves?')],
              [q('Chờ tới chiều, lá lúa khô ráo rồi hãy lội xuống', 'Wait until the leaves are dry in the afternoon'), q('Nước thuốc khô đi, nhưng chất thuốc có biến mất khỏi lá không?', 'The water dries off, but does the chemical leave the leaf?')],
              [q('Dùng sào dài đứng sát mép ruộng khều diều vào', 'Stand at the edge and pull it in with a long pole'), q('Con vẫn đứng sát ruộng, rồi lại cầm vào chiếc diều dính thuốc.', 'You would still be right by the field, and then holding a kite with pesticide on it.')],
              [q('Để diều đó, nhờ bố mẹ hỏi chủ ruộng bao giờ vào được', 'Leave it; your parents ask the owner when it is safe'), q('Chủ ruộng biết đã dùng thuốc gì và nhãn ghi phải chờ bao lâu.', 'The owner knows which product was used and how long the label says to wait.'), true]
            ], q('Thuốc còn đọng trên lá, trong đất và nước ruộng. Người không làm việc phun thuốc cần tránh xa lúc đang phun và một thời gian sau đó. Lỡ dính thuốc thì tắm ngay bằng xà phòng và báo người lớn.', 'Residue stays on leaves, in soil and in field water. People not doing the spraying should keep away during it and for some time after. If any gets on you, wash with soap at once and tell an adult.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: nhện và ong kí sinh; bảng ghi số đếm; khóm lúa bên hoa; chai thuốc.', 'Four boxes: a spider and a wasp; a tally sheet; rice beside flowers; a pesticide bottle.') },
        keyPoints: [
          { svg: figGuards, alt: altGuards, text: q('Thiên địch ăn rầy, phá trứng rầy, giữ rầy ở mức thấp.', 'Natural enemies eat planthoppers and their eggs and keep numbers low.') },
          { svg: figSurge, alt: altSurge, text: q('Mất thiên địch, rầy sinh sản nhanh nên có thể bùng lên.', 'Without them, fast-breeding planthoppers can surge.') },
          { svg: figCount, alt: altCount, text: q('Đếm cả rầy lẫn thiên địch rồi mới quyết định.', 'Count both planthoppers and natural enemies before deciding.') },
          { svg: figPlant, alt: altPlant, text: q('Phòng từ đầu: giống tốt, vừa đạm, đúng lịch, bờ hoa.', 'Prevent early: good variety, less nitrogen, right calendar, flowers.') },
          { svg: figFour, alt: altFour, text: q('Khi cần thuốc, người lớn làm theo “4 đúng” và cách li.', 'If spraying is needed, adults follow the “4 rights” and wait.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Mũi tên trong lưới thức ăn cho biết ai ăn ai. Ở đây con dùng nó để đoán hậu quả của một lần phun thuốc.', 'Arrows in a food web show who eats whom. Here you use them to foresee what one spray can do.') },
          { lesson: 'b8-populations-communities', note: q('Bài ấy dạy mật độ cá thể. Người trồng lúa dùng đúng số đó để biết rầy đã nhiều chưa.', 'That lesson covers population density. Rice growers use that very number to judge the planthoppers.') }
        ]
      },
      practice: {
        questions: [
          mc('b8pp-p1', 'connect',
            q('Nhớ lại lưới thức ăn. Đầu vụ, ruộng gần như chưa có rầy. Giả sử có người diệt hết muỗi nhỏ mà nhện không chết con nào. Vài tuần sau rầy bay tới. Chuyện gì dễ xảy ra?', 'Think back to food webs. Early on there are almost no planthoppers. Suppose someone wipes out the midges and no spider dies. Weeks later planthoppers fly in. What is likely?'), [
              [q('Rầy khó sống, vì đã mất món muỗi nhỏ để ăn', 'They struggle, as their midge food has gone'), q('Con dò mũi tên đi tới ô rầy. Mũi tên ấy xuất phát từ đâu?', 'Follow the arrow that leads to the planthopper. Where does it start?')],
              [q('Rầy bị ăn hết, vì nhện đang đói lâu ngày', 'They all get eaten, as the spiders are hungry'), q('Suốt mấy tuần không có gì ăn, nhện có còn ở ruộng đông như trước không?', 'After weeks with nothing to eat, would as many spiders still be in the field?')],
              [q('Rầy dễ đông lên, vì nhện đã vắng đi do thiếu ăn', 'They multiply, as starved spiders have thinned out'), q('Muỗi nhỏ nuôi nhện trong lúc ruộng chưa có rầy.', 'Midges feed the spiders while there are no planthoppers yet.'), true],
              [q('Rầy vẫn thế, vì thuốc không hề chạm tới nhện', 'No change, as the spray never touched the spiders'), q('Không trúng thuốc, nhưng món ăn của nhện lúc đó là gì?', 'It did not hit them, but what were the spiders eating at that time?')]
            ], q('Ở ruộng lúa nhiệt đới, các con ăn mùn và ăn sinh vật nhỏ trong nước đông lên trước rầy. Nhờ chúng, nhện có mặt sẵn khi rầy tới. Mất một loài vô hại cũng có thể làm sâu hại đông lên.', 'In tropical rice fields, animals that live on rotting bits and tiny water life build up before planthoppers do. Thanks to them, spiders are already there when planthoppers arrive. Losing a harmless species can still help a pest.'),
            { svg: figWeb, alt: q('Lưới thức ăn: mùn tới muỗi nhỏ, muỗi nhỏ tới nhện; lúa tới rầy nâu, rầy nâu tới nhện.', 'Food web: rotting bits to midge, midge to spider; rice to planthopper, planthopper to spider.') }),
          {
            id: 'b8pp-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi khóm có 20 rầy, lứa con đông gấp 10. Ruộng A không phun, thiên địch ăn 90% lứa con. Ruộng B phun chết 80% rầy mẹ, lứa con chỉ bị ăn 25%. Sau lứa ấy, B hơn A mấy rầy mỗi khóm?', 'Suppose each clump has 20 planthoppers and the young are 10 times as many. Field A: no spray, 90% of the young eaten. Field B: spray kills 80% of the parents, only 25% of the young get eaten. How many more has B per clump?'),
            answer: 10, tolerance: 0.001, unit: q('con', 'planthoppers'),
            commonErrors: [
              { value: 30, feedback: q('Đó là số rầy ở ruộng B. Đề hỏi B hơn A bao nhiêu.', 'That is the number in field B. The question asks how many more than in A.') },
              { value: 130, feedback: q('Con quên rằng ở ruộng B, thuốc đã giết bớt lứa mẹ.', 'You forgot that in field B the spray had killed some of the parents.') }
            ],
            wrongFeedback: q('Con tính riêng từng ruộng: còn mấy con mẹ, đẻ ra mấy con, bị ăn mất mấy con. Xong mới trừ.', 'Work out each field alone: parents left, young born, young eaten. Subtract at the end.'),
            explain: q('Ruộng A: 20 · 10 = 200 con, còn 10% là 20. Ruộng B: còn 4 con mẹ, đẻ ra 40 con, bị ăn 10 còn 30. Phun chết tới 80% mà chỉ một lứa sau, B đã nhiều hơn A 10 con mỗi khóm.', 'Field A: 20 · 10 = 200 young, 10% remain, so 20. Field B: 4 parents, 40 young, 10 eaten, 30 remain. The spray killed 80%, yet one generation later B has 10 more per clump than A.')
          },
          mc('b8pp-p3', 'find-error',
            q('Hôm qua ruộng nhà Nam có 30 rầy mỗi khóm. Sáng nay phun thuốc, chiều đếm lại còn 3. Nam ghi: “Hết lo rầy cho cả vụ rồi.” Chỗ sai lớn nhất của Nam là gì?', 'Yesterday Nam’s field had 30 planthoppers per clump. It was sprayed this morning; by afternoon 3 were left. Nam writes: “No more planthopper worries this season.” What is Nam’s biggest mistake?'), [
              [q('Nam đếm quá sớm, chưa biết trứng có nở thêm không', 'Nam counted too soon to know whether eggs will hatch'), q('Con số 3 chỉ nói về rầy đang bám trên lúa chiều nay.', 'The 3 only tells of planthoppers sitting on the rice this afternoon.'), true],
              [q('Nam đếm nhầm, vì thuốc không thể giết nhanh vậy', 'Nam miscounted, as no product can kill that quickly'), q('Con số chiều nay có thể đúng. Con thử hỏi: vài ngày nữa nó có còn đúng không?', 'This afternoon’s count may well be right. Ask instead: will it still be right in a few days?')],
              [q('Nam phải đếm theo mét vuông chứ không phải đếm theo khóm', 'Nam should count per square metre rather than per clump'), q('Hai lần Nam đều đếm theo khóm nên vẫn so được với nhau.', 'Both counts were per clump, so they can be compared.')],
              [q('Nam quên rằng còn 3 con thì lúa đã cháy rầy rồi', 'Nam forgot that 3 hoppers already mean hopperburn'), q('Cháy rầy xảy ra khi rầy rất đông. Con số 3 còn thấp.', 'Hopperburn comes when there are a great many. Three is low.')]
            ], q('Trứng rầy nở sau khoảng 4 tới 8 ngày. Vì vậy người ta đếm lại sau đó, và đếm cả nhện xem còn ai canh ruộng.', 'Planthopper eggs hatch after about 4 to 8 days. So people count again after that, and count spiders too to see who is still on guard.')),
          {
            id: 'b8pp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bản tin sâu bệnh ghi số rầy trên mỗi mét vuông. Bác Hai đếm rầy ở 5 khóm như hình (số giả sử). Mỗi mét vuông ruộng có 40 khóm. Ruộng bác có khoảng bao nhiêu con mỗi mét vuông?', 'Pest bulletins give planthoppers per square metre. Mr Hai counts 5 clumps as shown (assumed numbers). Each square metre of the field has 40 clumps. About how many planthoppers are there per square metre?'),
            figure: { svg: figClumps, alt: q('Năm khóm lúa có số rầy lần lượt là 14, 9, 22, 11, 19.', 'Five clumps with 14, 9, 22, 11 and 19 planthoppers.') },
            answer: 600, tolerance: 0.5, unit: q('con/m²', 'per m²'),
            commonErrors: [
              { value: 3000, feedback: q('Con đã lấy tổng rầy của cả năm khóm. Một khóm thì khoảng mấy con?', 'You used the total for all five clumps. About how many are on one clump?') },
              { value: 15, feedback: q('Đó là số rầy trung bình của một khóm. Một mét vuông có nhiều khóm hơn thế.', 'That is the average for one clump. A square metre has many more clumps.') }
            ],
            wrongFeedback: q('Con tìm trung bình một khóm có mấy con rồi mới tính cho cả mét vuông.', 'Find the average per clump first, then work out a whole square metre.'),
            explain: q('Tổng 75 con chia cho 5 khóm được 15 con, nhân 40 khóm được 600 con mỗi mét vuông. Các khóm chênh nhau nhiều, nên đếm càng nhiều khóm ở nhiều chỗ thì càng đáng tin.', '75 in all over 5 clumps gives 15, times 40 clumps gives 600 per square metre. Clumps differ a lot, so the more clumps you count in more places, the more you can trust the result.')
          },
          mc('b8pp-p5', 'real-world',
            q('Hình ghi số rầy và nhện mỗi khóm. Giả sử chỉ tính chuyện thuốc khi rầy vượt 20 con và nhiều hơn 5 lần số nhện. Ruộng nào cần tính chuyện thuốc?', 'The table gives planthoppers and spiders per clump. Suppose you consider spraying only if there are over 20 planthoppers and more than 5 times as many as spiders. Which field is it?'), [
              [q('Ruộng bác An', 'Mr An’s field'), q('Rầy đã vượt 20. Con lấy số nhện nhân 5 rồi so lại.', 'It is over 20. Now multiply the spiders by 5 and compare.')],
              [q('Ruộng bác Bình', 'Mr Binh’s field'), q('Nhện ít thật, nhưng con xem lại điều kiện thứ nhất.', 'Spiders are few, but check the first condition.')],
              [q('Ruộng cô Cúc', 'Ms Cuc’s field'), q('25 vượt 20, mà nhện chỉ có 3 con: 3 · 5 = 15.', '25 is over 20, and there are only 3 spiders: 3 · 5 = 15.'), true],
              [q('Ruộng chú Dũng', 'Mr Dung’s field'), q('Rầy đông nhất đấy. Còn nhện ở đó thì sao?', 'It has the most planthoppers. But what about its spiders?')]
            ], q('Ruộng nhiều rầy nhất chưa chắc là ruộng nguy nhất, vì ở đó nhện cũng đông. Ngoài đời, người ta còn xem lúa đang ở tuổi nào và hỏi cán bộ bảo vệ thực vật.', 'The field with the most planthoppers is not always the one in most danger, for its spiders may be many too. In real life, people also look at the age of the rice and ask a plant protection officer.'),
            { svg: figFields, alt: q('Bảng: bác An 28 rầy, 8 nhện; bác Bình 14 rầy, 1 nhện; cô Cúc 25 rầy, 3 nhện; chú Dũng 36 rầy, 9 nhện.', 'Table: Mr An 28 planthoppers, 8 spiders; Mr Binh 14 and 1; Ms Cuc 25 and 3; Mr Dung 36 and 9.') }),
          mc('b8pp-p6', 'what-if',
            q('Hình ghi phần trăm rầy và nhện bị bốn loại thuốc giết, cùng số ngày cách li (giả sử). Ruộng bác Hai đã vượt ngưỡng, bác định chọn thuốc M. Nếu 12 ngày nữa phải gặt thì nên chọn loại nào?', 'The table gives the % of planthoppers and spiders four products kill, and days to wait before harvest (suppose). Mr Hai’s field is over the threshold and he planned to use M. If he must harvest in 12 days, which one fits?'), [
              [q('Thuốc K', 'Product K'), q('Giết rầy mạnh nhất. Nhưng sau đó còn ai canh ruộng?', 'It kills the most planthoppers. But who guards the field afterwards?')],
              [q('Thuốc L', 'Product L'), q('Kịp cách li, trừ được phần lớn rầy và giữ lại nhiều nhện.', 'The wait is short enough, most planthoppers die and most spiders stay.'), true],
              [q('Vẫn thuốc M', 'Still product M'), q('Nhện sống nhiều nhất trong ba loại mạnh. Con so số ngày cách li với ngày gặt.', 'Of the three strong ones it spares the most spiders. Compare its wait with the harvest day.')],
              [q('Thuốc N', 'Product N'), q('Nhện gần như còn đủ. Còn rầy thì chết được bao nhiêu phần?', 'Nearly all spiders live. But what share of the planthoppers die?')]
            ], q('Chọn thuốc là cân ba điều cùng lúc: trừ được rầy, giữ được thiên địch, kịp hết ngày cách li để gạo an toàn. Người lớn đọc nhãn và hỏi cán bộ nông nghiệp trước khi mua.', 'Choosing a product means weighing three things at once: it controls the pest, spares natural enemies, and its wait ends before harvest so the rice is safe. Adults read the label and ask a farm officer before buying.'),
            { svg: figProducts, alt: q('Bảng: K giết 95% rầy, 90% nhện, cách li 7 ngày; L 85%, 20%, 7 ngày; M 88%, 10%, 21 ngày; N 25%, 5%, 3 ngày.', 'Table: K kills 95% of planthoppers and 90% of spiders, wait 7 days; L 85%, 20%, 7 days; M 88%, 10%, 21 days; N 25%, 5%, 3 days.') })
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để tìm nguyên nhân, cân phần được phần mất và trả lời một tin nhắn.', 'Use what you have learned to find a cause, weigh gains against losses and answer a message.'),
        mission: q('Cùng bố mẹ đi quanh vườn hay công viên, chỗ chắc chắn không vừa phun thuốc. Con tìm ba con vật săn sâu bọ, chỉ nhìn chứ không chạm, rồi vẽ lại. Về nhà, con rửa rau quả dưới vòi nước chảy trước bữa ăn.', 'With your parents, walk round a garden or park that has surely not just been sprayed. Find three animals that hunt insects; look, do not touch, then draw them. At home, wash the vegetables and fruit under running water before the meal.'),
        questions: [
          mc('b8pp-a1', 'real-world',
            q('Phun thuốc được ba tuần thì ruộng bác Sáu đầy rầy. Bác nghĩ là do nhện chết hết. Anh Bảy cho là gió vừa đưa rầy từ nơi khác tới. Điều nào ủng hộ ý bác Sáu nhất?', 'Three weeks after spraying, Mr Sau’s field is full of planthoppers. He thinks it is because the spiders died. Mr Bay thinks the wind has just brought them in. Which finding best supports Mr Sau?'), [
              [q('Ruộng sát bên không phun, nhện đông và rất ít rầy', 'Next door, unsprayed: many spiders and few hoppers'), q('Gió thổi qua cả hai ruộng, vậy mà chỉ ruộng mất nhện mới đầy rầy.', 'Wind blows over both fields, yet only the one without spiders filled up.'), true],
              [q('Cả cánh đồng đều đầy rầy, kể cả nơi không phun', 'The whole plain is full of them, even unsprayed fields'), q('Nơi không phun cũng đầy rầy. Điều ấy hợp với ý của ai hơn?', 'Unsprayed places are full too. Whose idea does that fit better?')],
              [q('Trên lúa nhiều rầy cánh dài, loại bay được rất xa', 'The rice is full of long-winged hoppers that fly far'), q('Rầy bay xa thì có thể từ đâu tới?', 'If they fly far, where might they have come from?')],
              [q('Nhãn chai thuốc của bác có ghi là trừ được rầy', 'The label on his bottle says it controls planthoppers'), q('Nhãn cho biết thuốc diệt gì. Nó có cho biết rầy hôm nay từ đâu ra không?', 'The label tells what it kills. Does it tell where today’s planthoppers came from?')]
            ], q('Muốn chọn giữa hai cách giải thích, con tìm điều mà chỉ một bên đoán trúng. Ngoài đời, hai nguyên nhân có thể cùng xảy ra, nên người ta đếm ở nhiều ruộng.', 'To choose between two explanations, look for something only one of them predicts. In real life both causes can act together, so people count in many fields.')),
          mc('b8pp-a2', 'real-world',
            q('Ruộng cô Lan có góc đông 34 rầy và 1 nhện mỗi khóm, lúa bắt đầu vàng. Phần còn lại có 6 rầy và 4 nhện. Giả sử ngưỡng là 20 rầy. Cách nào cứu lúa mà ít hại nhất?', 'In Ms Lan’s field, the east corner has 34 planthoppers and 1 spider per clump, and the rice is turning yellow. The rest has 6 planthoppers and 4 spiders. Suppose the threshold is 20. Which way saves the rice with the least harm?'), [
              [q('Phun đều cả ruộng một lượt để rầy khỏi lan ra', 'Spray the whole field evenly so they cannot spread'), q('Phần ruộng có 4 nhện mỗi khóm sẽ ra sao sau lần phun ấy?', 'What would happen to the part that has 4 spiders per clump?')],
              [q('Không phun chỗ nào, chờ nhện từ bên kia bò sang', 'Spray nowhere and wait for spiders to move across'), q('Góc đông vượt ngưỡng nhiều và lúa đã vàng. Lúa có chờ được không?', 'The corner is far above the threshold and already yellow. Can the rice wait?')],
              [q('Bón thêm phân đạm vào góc đông cho lúa xanh lại', 'Add nitrogen to the east corner to green the rice up'), q('Lúa vàng vì bị hút nhựa. Thêm đạm thì ai được lợi?', 'It is yellow because its sap is being sucked. Who gains from more nitrogen?')],
              [q('Chỉ xử lí góc đông bằng thuốc ít hại nhện, rồi đếm lại', 'Treat only that corner, spare the spiders, count again'), q('Chữa đúng chỗ nguy, còn nhện ở phần kia vẫn được giữ.', 'The danger spot is treated and the spiders elsewhere are kept.'), true]
            ], q('Không phun lần nào chưa chắc đã tốt, phun khắp nơi cũng vậy. Người lớn làm việc này theo hướng dẫn trên nhãn, còn đếm lại sau vài ngày cho biết có cần làm gì thêm.', 'Never spraying is not always best, and neither is spraying everywhere. Adults do this by the label, and a new count some days later shows whether more is needed.')),
          {
            id: 'b8pp-a3', type: 'open', kind: 'explain',
            prompt: q('Cậu Út nhắn: “Lúa mới lên 15 ngày, cậu thấy vài con rầy. Mai cậu phun phòng cả ruộng cho yên tâm, cháu ra cầm vòi phụ cậu nhé!” Con viết vài câu trả lời cậu.', 'Uncle Ut writes: “The rice is only 15 days old and I saw a few planthoppers. Tomorrow I will spray the whole field to be safe. Come and hold the hose for me!” Write a few sentences back.'),
            points: [
              q('Từ chối ra phụ phun, vì trẻ em không được tiếp xúc với thuốc.', 'Say no to helping with the spray, because children must not be exposed to pesticide.'),
              q('Nói vì sao phun phòng có thể phản tác dụng: mất nhện, mất ong, rầy dễ bùng lên sau đó.', 'Explain why spraying just in case can backfire: spiders and wasps die and planthoppers may surge later.'),
              q('Đưa ra việc làm được: đếm rầy và nhện, so với ngưỡng, hỏi cán bộ nông nghiệp.', 'Offer something to do: count planthoppers and spiders on many clumps, compare with the threshold, ask a plant protection officer.')
            ],
            model: q('Cậu ơi, cháu không cầm vòi được đâu ạ, trẻ em phải tránh xa thuốc. Mới có vài con rầy, cậu khoan phun nhé. Phun lúc này nhện với ong kí sinh chết theo, vài tuần nữa rầy dễ bùng lên hơn. Cậu thử đếm rầy và nhện ở nhiều khóm, rồi hỏi cán bộ bảo vệ thực vật xem đã tới ngưỡng chưa ạ.', 'Uncle, I cannot hold the hose; children must stay away from pesticide. There are only a few planthoppers, so please wait. Spraying now would also kill spiders and parasitic wasps, and planthoppers could surge in a few weeks. Could you count both on many clumps and ask the plant protection officer whether the threshold is reached?'),
            explain: q('Cậu lo mất lúa là có lí. Lời khuyên dễ nghe hơn khi con hiểu nỗi lo ấy và chỉ ra một việc cụ thể để làm ngay ngày mai.', 'Uncle is right to worry about the crop. Advice is easier to take when you understand that worry and offer something definite to do tomorrow.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8pp-r1', front: q('Thiên địch của rầy nâu là những con nào?', 'What are the natural enemies of the brown planthopper?'), back: q('Nhện, chuồn chuồn, bọ rùa ăn rầy. Bọ xít mù xanh và ong kí sinh phá trứng rầy. Ếch và vịt cũng bắt sâu bọ.', 'Spiders, dragonflies and ladybirds eat it. Green mirid bugs and parasitic wasps destroy its eggs. Frogs and ducks catch insects too.') },
          { id: 'b8pp-r2', front: q('Vì sao phun thuốc diệt nhiều loài có thể làm rầy bùng lên?', 'Why can a broad insecticide make planthoppers surge?'), back: q('Thuốc giết cả thiên địch. Rầy sinh sản nhanh, thiên địch đông lại chậm hơn.', 'It kills natural enemies too. Planthoppers breed fast, and their enemies recover later.') },
          { id: 'b8pp-r3', front: q('Trước khi nghĩ tới thuốc, người trồng lúa đếm những gì?', 'What do rice growers count before thinking of spraying?'), back: q('Đếm rầy và cả thiên địch ở nhiều khóm lúa, rồi so với ngưỡng của địa phương.', 'Planthoppers and natural enemies on many clumps, then compare with the local threshold.') },
          { id: 'b8pp-r4', front: q('Vì sao dùng mãi một loại thuốc thì rầy khó chết dần?', 'Why does one product, used again and again, work less and less?'), back: q('Những con chịu được thuốc sống sót và đẻ ra lứa con cũng chịu được thuốc.', 'Those that withstand it survive and have young that withstand it too.') },
          { id: 'b8pp-r5', front: q('Con làm gì khi thấy ruộng vừa phun thuốc?', 'What do you do near a field that has just been sprayed?'), back: q('Tránh xa, không xuống ruộng, không chạm vào chai thuốc. Nghi có người trúng độc thì báo người lớn và gọi 115.', 'Keep away, do not go in and do not touch the bottles. If someone may be poisoned, tell an adult and call 115.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
