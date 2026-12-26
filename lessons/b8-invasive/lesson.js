/* Lesson: b8-invasive — Thả rùa tai đỏ xuống hồ: tốt hay hại? Loài ngoại lai, loài ngoại lai xâm hại, cách phòng và xử lí (KHTN 8, Chương VIII Bài 46). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Danh mục loài ngoại lai xâm hại đang có hiệu lực: Phụ lục VI, Thông tư 47/2026/TT-BNNMT ngày 30/10/2026, hiệu lực từ 15/12/2026, thay Thông tư 69/2025/TT-BNNMT:
 *   https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/47-bnnmt.signed.pdf và .../phulucvi.danhmucloaingoailaixamhai.ttlvbttn__30102026163955_signed.pdf .
 *   Có tên: rùa tai đỏ, ốc bươu vàng, trinh nữ thân gỗ (mai dương), tôm càng đỏ (Cherax quadricarinatus), bèo tây, cá ăn muỗi (Gambusia affinis). Không có ngô, sắn.
 * - Định nghĩa loài ngoại lai, loài ngoại lai xâm hại (Điều 3), cấm nhập khẩu, phát triển (Điều 7), ai phát hiện thì báo ngay uỷ ban nhân dân cấp xã nơi gần nhất (Điều 53 khoản 3):
 *   Luật Đa dạng sinh học, văn bản hợp nhất 73/VBHN-VPQH, https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/73-vbhn-vpqh.pdf .
 * - Hơn 37 000 loài ngoại lai, hơn 3 500 loài xâm hại; phòng là rẻ nhất; khống chế sinh học thành công ở hơn 60% trường hợp đã biết: IPBES 9/2023, https://www.eurekalert.org/news-releases/1000413 .
 * - Rùa tai đỏ: gốc miền trung nước Mỹ, lan ra chủ yếu do người thả; bắt bớt rùa tai đỏ thì rùa bản địa nặng cân hơn, có thể vì bớt bị giành ăn: https://pmc.ncbi.nlm.nih.gov/articles/PMC6698372/ ;
 *   giành chỗ phơi nắng trong một số thí nghiệm nuôi (cùng bài, trích đoạn; ngoài hồ thật chưa rõ). Hồ Hoàn Kiếm, 8/2026, bẫy khoảng 50 con; rùa có thể mang Salmonella:
 *   https://vtcnews.vn/bay-bat-50-con-rua-tai-do-o-ho-hoan-kiem-ar1034269.html . Không mua bán, không thả: https://en.nbca.gov.vn/preventing-the-release-of-invasive-alien-species/ .
 * - Ốc bươu vàng: gốc Nam Mỹ, ổ trứng hồng thường vài trăm trứng, ăn gần như mọi thứ, phá lúa non: EPPO, https://gd.eppo.int/taxon/POMACA/datasheet .
 * - Mai dương: lấn cỏ, lác và chỗ ở của chim ở Tràm Chim (trích đoạn các bài về Tràm Chim); hạt sống trong đất cát tới khoảng 20 năm: https://nt.gov.au/environment/weeds/weeds-in-the-nt/A-Z-list-of-weeds-in-the-NT/mimosa (trích đoạn).
 * - Cá ăn muỗi: đưa tới New Zealand những năm 1930, bọ gậy chỉ là phần nhỏ thức ăn, ăn trứng cá bản địa: https://doc.govt.nz/nature/pests-and-threats/freshwater-pests/gambusia .
 * - Cá, rùa, cây bể cá không nuôi nữa: tìm người nhận, hỏi tiệm; cây làm khô, bọc kín rồi bỏ rác: https://www.dfo-mpo.gc.ca/species-especes/ais-eae/prevention/dlil-nlrp-eng.html , https://www.fws.gov/story/how-break-your-goldfish .
 * - Xử lí muộn tốn hơn: Cuthbert và cs. 2022, https://doi.org/10.1016/j.scitotenv.2022.153404 (trích đoạn).
 * - Phóng sinh: Giáo hội Phật giáo Việt Nam, công văn 285/HĐTS-VP1 (2026), không phải nghi lễ bắt buộc, không đặt mua, thu gom nhiều con vật để thả: https://baomoi.com/c05-t49449802.epi ;
 *   trồng cây, giữ sông hồ sạch, góp cứu hộ con vật bị nạn: https://vtcnews.vn/da-den-luc-chuyen-tu-mua-vat-phong-sinh-sang-bao-ho-su-song-ar1035308.html .
 * - Trò chơi: ngô không tự sống ngoài ruộng: OECD dẫn trong https://pmc.ncbi.nlm.nih.gov/articles/PMC5202252 (trích đoạn); cá hồi vân cần nước lạnh: FAO, https://fao.org/fishery/docs/CDrom/aquaculture/I1129m/file/en/en_rainbowtrout.htm (trích đoạn);
 *   tằm nuôi không tự sống ngoài tự nhiên: https://phys.org/news/2018-07-genetic-silkworm-unravel-history-domestication.amp (trích đoạn); tulip cần nhiều tuần lạnh mới ra hoa lại (trích đoạn). Hình vẽ để hiểu, không theo tỉ lệ. Số trong câu hỏi là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155';
  /** Two languages; in Vietnamese a number stays on one line with its thousands and its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:\d{3}|\d{4}|con|năm|tháng|trứng|giờ|loài|nghìn|triệu|m²|m|°C)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  /** Puts a drawing at (x, y), k times as big; back = true turns it to face left. */
  function at(x, y, k, s, back) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (back ? -k : k) + ' ' + k + ')">' + s + '</g>'; }
  function eye(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 2.5) + '" fill="#0f172a"/>'; }

  /* Living things, each about 100 wide, standing on y = 30 and facing right. */
  function turtle(red) {   // red = the red-eared slider: green shell, red patch behind the eye
    var shell = red ? '#4d7c0f' : '#a16207', edge = red ? '#1a2e05' : '#713f12';
    return '<path d="M34,8 Q46,-14 60,-2 Q64,12 40,16 Z" fill="#a3b86c" stroke="#3f6212" stroke-width="2.5"/><path d="M-26,14 L-30,30 H-16 L-12,16 Z M14,16 L18,30 H32 L28,14 Z M-36,12 L-50,20 L-34,18 Z" fill="#a3b86c" stroke="#3f6212" stroke-width="2.5"/><path d="M-38,18 Q-34,-20 0,-20 Q34,-20 38,18 Z" fill="' + shell + '" stroke="' + edge + '" stroke-width="3"/>' + path('M-14,-17 L-18,18 M14,-17 L18,18 M-34,2 H34', edge, 2.5) + (red ? '<ellipse class="ear" cx="43" cy="2" rx="6" ry="3.6" fill="#dc2626"/>' : '') + eye(54, -1, 2.4);
  }
  function snail(c) { return '<path d="M-44,30 Q-40,16 -10,18 H28 Q34,-2 46,-2 Q56,2 52,16 Q48,30 34,30 Z" fill="#fcd34d" stroke="#92400e" stroke-width="2.5"/>' + path('M44,-2 L40,-14 M50,0 L54,-12', '#92400e', 3) + '<circle cx="-6" cy="0" r="25" fill="' + (c || '#ca8a04') + '" stroke="#713f12" stroke-width="3"/>' + path('M-6,0 Q2,-10 10,0 Q8,16 -8,14 Q-24,8 -18,-8 Q-8,-20 8,-14', '#fde68a', 3); }
  function fish(c) { return '<path d="M-26,4 L-50,-12 V20 Z" fill="' + c + '" stroke="' + LINE + '" stroke-width="2.5"/><ellipse cx="6" cy="4" rx="38" ry="18" fill="' + c + '" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M16,-6 Q10,4 16,14', LINE, 2.5) + eye(30, 0, 3); }
  function weed() { return path('M-18,30 Q-28,8 -16,-18 M0,30 Q-10,2 2,-26 M18,30 Q28,8 16,-18', '#15803d', 6); }
  function shrimp() { return path('M-26,18 Q-22,-14 12,-14 Q30,-12 32,2', '#fb7185', 13) + path('M30,-4 Q44,-20 54,-18 M30,0 Q46,-6 56,0 M-4,-6 V8 M8,-6 V8 M-26,18 L-38,26', '#be123c', 2.5) + eye(27, -5, 2.5); }
  /** Water hyacinth: round leaves and a purple flower, floating. */
  function hyacinth() { return '<ellipse cx="-22" cy="12" rx="18" ry="11" fill="#4ade80" stroke="#166534" stroke-width="2.5"/><ellipse cx="22" cy="12" rx="18" ry="11" fill="#4ade80" stroke="#166534" stroke-width="2.5"/><ellipse cx="0" cy="18" rx="17" ry="11" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' + path('M0,10 V-14', '#166534', 3.5) + '<circle cx="-6" cy="-16" r="7" fill="#c084fc"/><circle cx="6" cy="-16" r="7" fill="#c084fc"/><circle cx="0" cy="-25" r="7" fill="#a855f7"/>'; }
  /** Mimosa pigra: a thorny bush with pink ball flowers. */
  function mimosa() { return path('M0,30 V-8 M0,14 L-26,-14 M0,8 L26,-18 M0,-4 L-10,-34 M0,-4 L12,-36', '#78350f', 4) + path('M-8,10 l-6,2 M-18,-2 l-7,1 M10,2 l6,4 M20,-8 l7,3', '#78350f', 2.5) + '<ellipse cx="-30" cy="-18" rx="16" ry="9" fill="#65a30d"/><ellipse cx="30" cy="-22" rx="16" ry="9" fill="#65a30d"/><ellipse cx="0" cy="-20" rx="16" ry="9" fill="#65a30d"/><circle cx="-12" cy="-38" r="8" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/><circle cx="14" cy="-40" r="8" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/>'; }
  function cassava() { return path('M0,14 V-34', '#92400e', 5) + path('M0,-34 L-26,-48 M0,-34 L26,-48 M0,-34 L-30,-28 M0,-34 L30,-28 M0,-34 V-60', '#16a34a', 7) + '<path d="M-4,14 Q-34,18 -40,40 Q-14,38 0,18 Z M4,14 Q34,18 40,40 Q14,38 0,18 Z" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>'; }
  function tree(x, y, k) { return at(x, y, k || 1, '<rect x="-5" y="-6" width="10" height="36" fill="#92400e"/><circle cx="0" cy="-26" r="24" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>'); }
  function person(x, y, k, c) { return at(x, y, k, '<circle cx="0" cy="-34" r="13" fill="#fcd9b6" stroke="#334155" stroke-width="2.5"/><path d="M-18,30 V-4 Q-16,-18 0,-18 Q16,-18 18,-4 V30 Z" fill="' + c + '" stroke="#334155" stroke-width="2.5"/>'); }
  function water(y, h) { return '<rect x="0" y="' + y + '" width="400" height="' + h + '" fill="#bae6fd"/>'; }
  function log(x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="16" rx="8" fill="#a16207" stroke="#713f12" stroke-width="2.5"/>'; }
  /** Pink egg mass on a stem. */
  function eggs(x, y) { var s = ''; for (var i = 0; i < 24; i++) s += '<circle cx="' + (x - 9 + 9 * (i % 3)) + '" cy="' + (y + 7 * Math.floor(i / 3)) + '" r="4.6" fill="#f472b6" stroke="#be185d" stroke-width="1.2"/>'; return s; }
  function tank(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#e0f2fe" stroke="#475569" stroke-width="4"/>' + path('M' + (x + 4) + ',' + (y + 14) + ' H' + (x + w - 4), '#38bdf8', 3); }

  /* Hook: the moment of release, before any result. */
  var figHook = card('<rect x="0" y="0" width="400" height="120" rx="16" fill="#fef9c3"/>' + water(120, 86) + '<path d="M0,96 H150 Q168,120 150,206 H0 Z" fill="#d9f0c8"/>' + tree(34, 84) + person(94, 124, 1.3, '#93c5fd') + path('M112,118 L150,128', '#fcd9b6', 8) +
    at(176, 140, 0.55, turtle(true)) + log(262, 158, 116) + at(318, 144, 0.55, turtle(false), true) + lab(100, 232, 'rùa tai đỏ', 'red-eared slider') + lab(304, 232, 'rùa vốn ở hồ', 'local turtle'), 264);

  /* Learning part 1. */
  var figAlien = card('<ellipse cx="86" cy="84" rx="70" ry="66" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><ellipse cx="314" cy="84" rx="70" ry="66" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' + at(86, 92, 0.95, cassava()) + at(290, 96, 0.7, cassava()) + at(340, 96, 0.7, cassava()) + S.arrow(166, 84, 234, 84, LINE) +
    lab(86, 178, 'Nam Mỹ', 'South America') + lab(314, 178, 'Việt Nam', 'our fields'), 210);
  function ten() { var s = ''; for (var i = 0; i < 10; i++) { var x = 72 + 64 * (i % 5), y = 42 + 60 * Math.floor(i / 5); s += '<circle class="' + (i === 9 ? 'bad' : 'fine') + '" cx="' + x + '" cy="' + y + '" r="22" fill="' + (i === 9 ? '#fecaca' : '#dcfce7') + '" stroke="' + (i === 9 ? RED : '#16a34a') + '" stroke-width="' + (i === 9 ? 5 : 2.5) + '"/>' + (i === 9 ? path('M' + (x - 9) + ',' + (y - 9) + ' L' + (x + 9) + ',' + (y + 9) + ' M' + (x + 9) + ',' + (y - 9) + ' L' + (x - 9) + ',' + (y + 9), RED, 5) : ''); } return s; }
  var figTen = card(ten() + lab(200, 164, '10 loài ngoại lai', '10 alien species'), 198);
  var figSnail = card(water(110, 56) + path('M60,166 V20 M330,166 V28', '#65a30d', 6) + eggs(60, 26) + eggs(330, 34) + at(140, 130, 0.9, snail()) + at(250, 134, 0.7, snail(), true) + at(204, 90, 0.4, snail()) + lab(200, 196, 'ốc bươu vàng', 'golden apple snail'), 228);
  var figBask = card('<circle cx="350" cy="34" r="20" fill="#fde047" stroke="#eab308" stroke-width="3"/>' + water(86, 82) + log(70, 82, 190) + at(118, 62, 0.75, turtle(true)) + at(204, 62, 0.75, turtle(true)) + at(326, 126, 0.75, turtle(false), true) + lab(140, 130, 'chỗ phơi nắng', 'basking spot') + lab(200, 196, 'ai giành được chỗ?', 'who gets the spot?'), 228);
  var figMimosa = card('<rect x="0" y="118" width="400" height="48" fill="#bae6fd"/>' + [58, 118, 178, 238].map(function (x, i) { return at(x, 108 + 6 * (i % 2), 1.1, mimosa()); }).join('') + path('M310,150 q-4,-26 -10,-36 M320,150 V110 M330,150 q4,-26 10,-36 M356,150 q-4,-26 -10,-36 M366,150 V110 M376,150 q4,-26 8,-36', '#65a30d', 4) + lab(140, 196, 'mai dương', 'mimosa') + lab(340, 196, 'cỏ', 'grass'), 228);

  /* Learning part 2. */
  var figTank = card(tank(16, 30, 130, 100) + at(82, 86, 0.8, fish('#fb923c')) + S.arrow(158, 80, 212, 80, GREEN) + tank(226, 30, 158, 100) + at(276, 74, 0.65, fish('#fb923c')) + at(336, 98, 0.65, fish('#fde047')) + lab(88, 162, 'bể nhà mình', 'our tank') + lab(305, 162, 'bể nhà khác', 'another tank'), 194);
  var figKind = card('<rect x="0" y="118" width="400" height="44" fill="#d9f0c8"/>' + tree(56, 108, 1.1) + person(112, 128, 0.9, '#fdba74') + path('M128,122 L148,146', '#fcd9b6', 6) + '<ellipse cx="294" cy="136" rx="92" ry="22" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.5"/>' + person(210, 104, 0.9, '#93c5fd') + path('M224,96 L262,120', '#92400e', 4) + '<path d="M334,72 h40 l-5,46 h-30 Z" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' + lab(84, 190, 'trồng cây', 'plant trees') + lab(294, 190, 'giữ hồ sạch', 'keep lakes clean'), 222);
  function larva(x, y) { return path('M' + x + ',' + y + ' q8,6 0,12 q-8,6 0,12', '#57534e', 4); }
  var figGam = card('<rect x="6" y="8" width="388" height="126" rx="12" fill="#e0f2fe"/>' + larva(54, 36) + larva(84, 62) + at(200, 70, 1, fish('#a8a29e')) + [[300, 50], [320, 44], [340, 52], [306, 72], [326, 68], [346, 74]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#fdba74" stroke="#c2410c" stroke-width="2"/>'; }).join('') + S.arrow(254, 72, 284, 66, RED) + lab(70, 164, 'bọ gậy', 'larvae') + lab(200, 164, 'cá ăn muỗi', 'mosquitofish') + lab(334, 164, 'trứng cá', 'fish eggs'), 198);
  function patches(x, n) { var s = ''; for (var i = 0; i < n; i++) s += '<g class="clump">' + at(x + 34 + 38 * (i % 4), 40 + 32 * Math.floor(i / 4), 0.38, hyacinth()) + '</g>'; return s; }
  var figEarly = card('<rect x="8" y="10" width="186" height="118" rx="14" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/><rect x="206" y="10" width="186" height="118" rx="14" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' + patches(8, 2) + patches(208, 12) + lab(101, 158, 'mới có', 'just arrived') + lab(299, 158, 'để lâu', 'left for years'), 190);
  var figTell = card(person(60, 100, 0.85, '#fdba74') + person(118, 86, 1.2, '#93c5fd') + S.arrow(156, 84, 206, 84, LINE) + '<path d="M222,56 L300,16 L378,56 Z" fill="#f87171" stroke="' + LINE + '" stroke-width="3"/><rect x="236" y="56" width="128" height="68" fill="#fef3c7" stroke="' + LINE + '" stroke-width="3"/><rect x="286" y="82" width="28" height="42" fill="#92400e"/>' + lab(96, 156, 'con và bố mẹ', 'you and parents') + lab(300, 156, 'uỷ ban xã', 'commune office'), 190);

  /* The four ideas together. */
  function cell(x, y, art, vi, en, c) { return '<rect x="' + x + '" y="' + y + '" width="184" height="132" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 100, vi, en, c); }
  var figSummary = card(cell(10, 10, at(56, 48, 0.5, turtle(true)) + at(102, 48, 0.5, turtle(true)) + at(148, 48, 0.5, turtle(true)), 'lan nhanh', 'spreads fast', RED) + cell(206, 10, at(268, 48, 0.62, turtle(true)) + at(344, 48, 0.62, turtle(false), true), 'lấn loài cũ', 'crowds others', RED) +
    cell(10, 152, tank(52, 164, 100, 62) + at(102, 198, 0.6, fish('#fb923c')), 'không thả ra', 'never release', GREEN) + cell(206, 152, person(262, 200, 0.55, '#fdba74') + person(300, 194, 0.72, '#93c5fd') + '<rect x="332" y="172" width="24" height="42" rx="5" fill="#ffffff" stroke="' + BLUE + '" stroke-width="4"/>', 'báo sớm', 'report early', BLUE), 296);

  /* p1: what each fish eats. */
  function food(kind, x, y) { return '<g class="' + kind + '">' + at(x, y, kind === 'weed' ? 0.62 : 0.5, kind === 'weed' ? weed() : kind === 'snail' ? snail('#a8a29e') : shrimp()) + '</g>'; }
  function eats(y, c, vi, en, list) { return at(164, y - 4, 0.62, fish(c)) + lab(70, y + 1, vi, en) + S.arrow(204, y, 238, y, LINE) + list.map(function (k, i) { return food(k, 276 + 72 * i, y - 2); }).join(''); }
  var figFood = card('<rect x="8" y="8" width="384" height="66" rx="10" fill="#fee2e2"/>' + eats(38, '#f87171', 'loài mới', 'new fish', ['weed', 'snail']) + eats(108, '#7dd3fc', 'cá A', 'fish A', ['snail', 'shrimp']) + eats(172, '#fde047', 'cá B', 'fish B', ['shrimp']) + eats(236, '#86efac', 'cá C', 'fish C', ['weed']), 276);

  var altAlien = q('Cây sắn ở Nam Mỹ. Mũi tên chỉ sang ruộng sắn ở Việt Nam.', 'A cassava plant in South America. An arrow leads to cassava fields in Vietnam.');
  var altTen = q('Mười hình tròn thay cho mười loài ngoại lai, một hình có dấu gạch chéo.', 'Ten circles stand for ten alien species. One of them is crossed.');
  var altBask = q('Hai con rùa tai đỏ nằm trên khúc gỗ dưới nắng. Một con rùa khác bơi dưới nước.', 'Two red-eared sliders lie on a log in the sun. Another turtle swims in the water.');
  var altTank = q('Con cá cam ở bể nhà mình. Mũi tên chỉ sang bể của người nhận, trong đó có cá cam và cá vàng.', 'An orange fish in our tank. An arrow leads to the new owner’s tank, which holds an orange fish and a yellow one.');
  var altEarly = q('Hồ bên trái có hai khóm bèo. Hồ bên phải có mười hai khóm, gần kín mặt nước.', 'The lake on the left has two clumps of water hyacinth. The one on the right has twelve and is nearly covered.');
  var altTell = q('Bạn nhỏ và người lớn đi tới uỷ ban xã.', 'A child and an adult on the way to the commune office.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-invasive',
    version: 1,
    minutes: 30,
    summary: q('Vì sao một con vật hiền lành thả xuống hồ có thể làm loài khác mất chỗ, và con giúp bằng cách nào mà không gây hại thêm?', 'How can a gentle animal set free in a lake push others out, and how can you help without doing more harm?'),
    terms: [q('loài ngoại lai', 'alien species'), q('loài ngoại lai xâm hại', 'invasive alien species'), q('loài bản địa', 'native species'), q('cân bằng tự nhiên', 'balance of nature'), q('cạnh tranh', 'competition'), q('khống chế sinh học', 'biological control'), q('phóng sinh', 'life release')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-26', title: q('Hiểm hoạ từ phóng sinh rùa tai đỏ ở lễ hội chùa Hương', 'The danger of releasing red-eared sliders at the Huong Pagoda festival (Vietnamese)'), url: 'https://www.youtube.com/watch?v=7z4umleT7D0' },
      { kind: 'video', lang: 'vi', source: 'VTV4', verified: '2026-12-26', title: q('Kiểm soát sinh vật ngoại lai xâm hại', 'Controlling invasive alien species (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Mf3YQYx8qUg' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Mối nguy từ các loài xâm hại (tiếng Anh)', 'The threat of invasive species'), url: 'https://www.youtube.com/watch?v=spTWwqVP_2s' }
    ],
    steps: {
      hook: {
        scenario: q('Ngày rằm, một chú mua mấy con rùa tai đỏ rồi thả xuống hồ. Chú mong chúng được tự do. Trong hồ vốn đã có một loài rùa sống từ lâu.', 'On a full-moon day, a man buys some red-eared sliders and sets them free in a lake. He wants them to have a free life. Another kind of turtle has long lived in that lake.'),
        prompt: q('Con đoán xem, vài năm sau chuyện gì dễ xảy ra nhất ở hồ?', 'What do you think is most likely to happen in the lake a few years later?'),
        figure: { svg: figHook, alt: q('Một người đứng ở bờ hồ thả rùa tai đỏ xuống nước. Trên khúc gỗ có một con rùa khác.', 'A man on the bank lets a red-eared slider into the water. Another turtle sits on a log.') },
        options: [
          { text: q('Hồ có thêm một loài nên khoẻ mạnh hơn trước', 'With one more species, the lake is healthier') },
          { text: q('Rùa mới giành thức ăn của loài rùa vốn ở đó', 'The new turtles take food from the lake’s own turtles') },
          { text: q('Rùa mới lạ nước nên chết hết sau vài tuần', 'The new turtles cannot adapt and die within weeks') }
        ],
        answer: 1,
        reveal: q('Rùa tai đỏ quê ở Bắc Mỹ, ăn được nhiều thứ và sống khoẻ ở nước ta. Tháng 8 năm 2026, người ta bẫy khoảng 50 con ở hồ Hoàn Kiếm. Vậy có phải loài nào từ xa tới cũng gây hại không?', 'Red-eared sliders come from North America, eat many things and live well in Vietnam. In August 2026, about 50 were trapped in Hoan Kiem Lake. So does every species from far away do harm?')
      },
      explore: {
        intro: q('Hai trò này cho con đoán chuyện của những loài từ xa tới. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'In these two games you guess what happens to species from far away. Pick a case, guess, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-invasive/newcomers',
        tasks: [
          { id: 'b8iv-t1', auto: true, text: q('Mở Loài mới tới. Đoán đúng ngay lần đầu ở 4 câu.', 'Open New arrivals. Get 4 cases right on the first guess.') },
          { id: 'b8iv-t2', auto: true, text: q('Mở Chuyện ở hồ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open At the lake. Get 4 cases right on the first guess.') },
          { id: 'b8iv-t3', auto: false, text: q('Con nhớ xem quanh nhà có ao, hồ hay kênh nào người ta hay thả cá, thả rùa không. Nghĩ xong thì đánh dấu.', 'Is there a pond, lake or canal near you where people release fish or turtles? Tick when you have thought about it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khách từ xa và kẻ lấn chỗ', 'Guests from afar and those that take over'),
            items: [
              { svg: figAlien, alt: altAlien, text: q('Loài ngoại lai là loài sống ở nơi vốn không phải quê của nó. Cây sắn quê ở Nam Mỹ.', 'An alien species lives in a place that was not its natural home. Cassava comes from South America.') },
              { svg: figTen, alt: altTen, text: q('Cứ khoảng mười loài ngoại lai mới có một loài lấn chỗ hoặc gây hại. Đó là loài ngoại lai xâm hại.', 'Only about one alien species in ten crowds out others or does harm. That one is called invasive.') },
              { svg: figSnail, alt: q('Ba con ốc bươu vàng ở dưới nước. Trên hai thân cây có ổ trứng màu hồng.', 'Three golden apple snails in water. Pink egg masses cling to two stems.'), text: q('Loài đẻ nhiều, ăn được nhiều thứ, lại ít kẻ thù ở nơi mới thì dễ lan rộng. Ốc bươu vàng là như vậy.', 'A species that breeds fast, eats many things and has few enemies in its new home spreads easily, like this snail.') },
              { svg: figBask, alt: altBask, text: q('Rùa tai đỏ có thể giành thức ăn, chỗ phơi nắng. Rùa bản địa, tức là rùa vốn ở đó, dễ yếu đi.', 'Red-eared sliders may take food and basking spots. Native turtles, the ones already there, may grow weaker.') },
              { svg: figMimosa, alt: q('Bốn bụi mai dương có gai mọc kín bãi nước, bên cạnh chỉ còn một ít cỏ.', 'Four thorny mimosa bushes fill the wetland, with only a little grass beside them.'), text: q('Cây mai dương mọc kín bãi ngập nước, lấn chỗ của cỏ và chim. Hạt nằm trong đất nhiều năm vẫn nảy mầm.', 'Mimosa fills wetlands and takes space from grass and birds. Its seeds can still sprout after years in the soil.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Danh mục loài ngoại lai xâm hại của nước ta hiện có rùa tai đỏ, ốc bươu vàng, mai dương, tôm càng đỏ và bèo tây.', 'Vietnam’s current list of invasive alien species includes the red-eared slider, golden apple snail, mimosa, red claw crayfish and water hyacinth.') },
          { type: 'callout', kind: 'myth', text: q('Thêm một loài thì hồ luôn giàu thêm? Không hẳn. Loài mới có thể làm vài loài cũ biến mất, rồi hồ lại nghèo đi.', 'Does one more species always make a lake richer? Not quite. It may drive out several old ones and leave the lake poorer.') },
          { type: 'check', question: mc('b8iv-c1', 'explain',
            q('Chuột đồng vốn sống ở ruộng nước ta từ xưa. Năm nay chuột đông bất thường, phá hỏng nhiều lúa. Gọi chúng là loài ngoại lai xâm hại có đúng không?', 'Rice-field rats have lived in Vietnam’s fields since long ago. This year there are far too many and they ruin much rice. Is it right to call them an invasive alien species?'), [
              [q('Đúng, vì chúng gây hại nặng cho lúa', 'Yes, because they do great harm to rice'), q('Gây hại mới là một nửa. Con xem lại chữ “ngoại lai” nói về điều gì.', 'Harm is only half of it. Look again at what “alien” means.')],
              [q('Không, vì đây vốn là quê của chúng', 'No, because this is their natural home'), q('Chúng gây hại, nhưng không từ nơi khác tới.', 'They do harm, but they did not come from elsewhere.'), true],
              [q('Đúng, vì chúng sinh sôi quá nhanh', 'Yes, because they multiply very fast'), q('Nhiều loài sống ở đây từ xưa cũng đẻ nhanh. Vậy đẻ nhanh có cho biết loài ấy từ đâu tới không?', 'Many species that have always lived here breed fast too. Does fast breeding tell you where a species came from?')],
              [q('Không, vì chúng mới phá có một vụ lúa', 'No, because they ruined only one crop'), q('Nếu năm sau chúng phá tiếp thì tên gọi có đổi không? Con nghĩ về nơi chúng vốn sống.', 'If they did it again next year, would the name change? Think about where they naturally live.')]
            ], q('Loài bản địa cũng có lúc đông quá mức, ví dụ khi thiếu rắn, cú. Lúc ấy vẫn cần kìm bớt. Nhưng muốn gọi là ngoại lai thì loài ấy phải từ nơi khác tới.', 'Native species can also grow too many, for example when snakes and owls are few. They still need control. But to be called alien, a species must come from elsewhere.')) },
          {
            type: 'chain',
            title: q('Giúp mà không gây hại thêm', 'Helping without doing more harm'),
            items: [
              { svg: figTank, alt: altTank, text: q('Cá cảnh không nuôi nữa thì đừng thả. Nhờ bố mẹ hỏi tiệm, tìm người nhận. Rùa tai đỏ thì hỏi uỷ ban xã.', 'Never set pet fish free. Ask your parents to call the shop or find a new owner. For red-eared sliders, ask the commune office.') },
              { svg: figKind, alt: q('Một người trồng cây, một người vớt rác ở hồ.', 'One person plants a tree, another takes litter out of a lake.'), text: q('Lòng thương con vật rất đáng quý. Nhiều người chọn trồng cây, giữ hồ sạch, hoặc góp tiền cứu hộ con vật bị nạn.', 'Caring for animals is precious. Many people choose to plant trees, keep lakes clean or support animal rescue.') },
              { svg: figGam, alt: q('Con cá ăn muỗi quay lưng lại hai con bọ gậy và bơi tới ổ trứng cá.', 'A mosquitofish turns its back on two mosquito larvae and swims to some fish eggs.'), text: q('New Zealand từng thả cá ăn muỗi để diệt muỗi. Cá ăn ít bọ gậy mà lại ăn cả trứng cá bản địa.', 'New Zealand once released mosquitofish to fight mosquitoes. Larvae were a small part of their food, and they ate native fish eggs.') },
              { svg: figEarly, alt: altEarly, text: q('Vài khóm bèo mới tới thì người lớn vớt một buổi là xong. Để bèo phủ kín hồ thì vất vả hơn nhiều.', 'Adults can clear a few new clumps in one morning. Once they cover the lake, it takes far more work.') },
              { svg: figTell, alt: altTell, text: q('Theo luật, ai phát hiện loài ngoại lai xâm hại thì báo ngay uỷ ban xã, phường gần nhất. Con nhờ người lớn báo.', 'By law, anyone who finds an invasive alien species must tell the nearest commune or ward office. Ask an adult to do it.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Loài xâm hại là con vật xấu? Không. Nó chỉ sống như ở quê nó. Người mang nó tới, nên người lo xử lí, và không hành hạ nó.', 'Are invasive animals bad? No. They live as they did at home. People brought them, so people must deal with it, without cruelty.') },
          { type: 'callout', kind: 'warning', text: q('Con không tự bắt con vật lạ, không đánh nó, không đụng vào thuốc diệt ốc, diệt cỏ. Rùa có thể mang vi khuẩn gây bệnh.', 'Do not catch or hit strange animals, and never touch snail or weed poison. Turtles can carry germs that make you ill.') },
          { type: 'check', question: mc('b8iv-c2', 'real-world',
            q('An dọn bể cá, còn thừa nhiều rong mà không biết là loài gì. An nên làm thế nào với chỗ rong ấy?', 'An cleans the fish tank and has a lot of waterweed left over, of an unknown kind. What should An do with it?'), [
              [q('Thả xuống mương để cá ngoài đó có thêm rong ăn', 'Drop it in a ditch so the fish there have more to eat'), q('Chưa biết là loài gì. Một mẩu rong ra mương rồi sẽ trôi tới đâu?', 'Its kind is unknown. Where might one piece drift to from the ditch?')],
              [q('Xả vào bồn cầu cùng với nước cũ trong bể cá', 'Flush it down the toilet with the old tank water'), q('Nước thải có nơi vẫn chảy ra sông, kênh. Rong còn sống có thể đi theo.', 'In some places waste water still ends up in rivers and canals. Living weed may go with it.')],
              [q('Vớt ra bờ ao gần nhà cho rong tự héo dần', 'Leave it on the bank of a nearby pond to wither'), q('Gặp một trận mưa to thì chỗ rong trên bờ ao sẽ đi đâu?', 'What happens to weed on a pond bank when heavy rain comes?')],
              [q('Phơi thật khô trong chậu, gói kín rồi bỏ thùng rác', 'Dry it fully in a basin, seal it in a bag and bin it'), q('Rong chết hẳn và không có đường ra sông hồ.', 'The weed is dead and has no way to reach a river or lake.'), true]
            ], q('Cây cũng lan được như con vật. Cơ quan thuỷ sản Canada khuyên làm khô, bọc kín rồi bỏ rác. Nước bể cũ thì đổ lên đất, xa ao và cống.', 'Plants can spread just as animals do. Canada’s fisheries agency advises drying them, sealing them up and binning them. Pour old tank water on soil, away from ponds and drains.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn hình: ba con rùa tai đỏ, rùa tai đỏ đối mặt rùa khác, cá ở trong bể, bạn nhỏ và người lớn cầm điện thoại.', 'Four pictures: three red-eared sliders, a slider facing another turtle, a fish in a tank, a child and an adult with a phone.') },
        keyPoints: [
          { svg: figTen, alt: altTen, text: q('Phần lớn loài ngoại lai không xâm hại.', 'Most alien species are not invasive.') },
          { svg: figBask, alt: altBask, text: q('Loài xâm hại lan nhanh, lấn chỗ loài bản địa.', 'Invasive species spread fast and crowd out native ones.') },
          { svg: figTank, alt: altTank, text: q('Không thả vật nuôi, cây bể cá ra sông hồ.', 'Never release pets or tank plants into rivers or lakes.') },
          { svg: figEarly, alt: altEarly, text: q('Phát hiện sớm thì dễ làm và đỡ tốn.', 'Found early, it is easier and cheaper to deal with.') },
          { svg: figTell, alt: altTell, text: q('Thấy loài xâm hại thì nhờ người lớn báo xã, phường.', 'If you see one, ask an adult to tell the commune office.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Con đã biết lưới thức ăn nối các loài với nhau. Ở đây con thấy một loài mới chen vào lưới ấy.', 'You know that a food web links species together. Here you see a new species push into that web.') },
          { lesson: 'b8-environment', note: q('Bài đó nói về cân bằng tự nhiên. Bài này kể một lí do làm mất cân bằng và cách phòng.', 'That lesson was about the balance of nature. This one gives one thing that upsets it, and how to prevent it.') },
          { lesson: 'b8-populations-communities', note: q('Con đã học quần thể và quần xã. Loài xâm hại đông lên có thể làm quần xã mất bớt loài.', 'You have learned about populations and communities. A growing invasive species can leave a community with fewer species.') }
        ]
      },
      practice: {
        questions: [
          mc('b8iv-p1', 'connect',
            q('Hình cho thấy thức ăn của một loài cá mới tới và ba loài cá bản địa trong hồ (giả sử). Nhớ lại lưới thức ăn, loài bản địa nào dễ thiếu ăn nhất khi loài mới đông lên?', 'The picture shows what a new fish and three native fish in a lake eat (assumed). Think of food webs: which native fish is most likely to go hungry as the new fish multiply?'), [
              [q('Cá A', 'Fish A'), q('Cá A bị giành ốc thật. Nhưng nó còn món nào khác để ăn không?', 'Fish A does lose snails. But does it have something else to eat?')],
              [q('Cá B', 'Fish B'), q('Con dò xem món của cá B có nằm trong hàng của loài mới không.', 'Check whether the food of fish B appears in the row of the new fish.')],
              [q('Cá C', 'Fish C'), q('Cá C chỉ có một món, và loài mới cũng ăn món ấy.', 'Fish C has only one food, and the new fish eats it too.'), true],
              [q('Cả ba như nhau', 'All three alike'), q('Con so từng hàng với hàng trên cùng. Có hàng nào không chung món nào không?', 'Compare each row with the top one. Is there a row that shares no food at all?')]
            ], q('Loài chỉ quen một món dễ khổ khi có kẻ giành món ấy. Loài ăn được nhiều món thì còn đường xoay xở.', 'A species with a single food suffers when a rival takes it. One that eats several foods can switch.'),
            { svg: figFood, alt: q('Loài cá mới ăn rong và ốc. Cá A ăn ốc và tép. Cá B ăn tép. Cá C ăn rong.', 'The new fish eats waterweed and snails. Fish A eats snails and shrimps. Fish B eats shrimps. Fish C eats waterweed.') }),
          {
            id: 'b8iv-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử hai loài cá đều đẻ 200 trứng mỗi lứa. Cá bản địa bị kẻ thù ăn mất 95% số trứng. Cá mới tới lạ mặt nên chỉ mất 60%. Mỗi lứa, cá mới tới còn nhiều hơn bao nhiêu trứng?', 'Suppose two kinds of fish both lay 200 eggs at a time. Enemies eat 95% of the native fish’s eggs. They do not know the new fish, so it loses only 60%. How many more eggs does the new fish have left each time?'),
            answer: 70, tolerance: 0.01, unit: q('trứng', 'eggs'),
            wrongFeedback: q('Con tính số trứng còn lại của từng loài trước. Mất bao nhiêu phần trăm thì còn bấy nhiêu phần trăm nào?', 'First find how many eggs each fish has left. If that share is lost, what share remains?'),
            explain: q('Cá bản địa còn 5% của 200, tức là 10 trứng. Cá mới tới còn 40% của 200, tức là 80 trứng. Chênh nhau 80 − 10 = 70. Đẻ như nhau mà ít kẻ thù hơn thì vẫn đông lên nhanh hơn.', 'The native fish keeps 5% of 200, which is 10 eggs. The new fish keeps 40% of 200, which is 80. The gap is 80 − 10 = 70. With the same number of eggs but fewer enemies, it still grows faster.')
          },
          mc('b8iv-p3', 'find-error',
            q('Nam viết: “Ở Nam Mỹ, ốc bươu vàng sống từ xưa mà đầm lầy vẫn ổn. Vậy mang sang nước ta, ốc cũng sẽ vô hại.” Nam quên mất điều gì?', 'Nam writes: “In South America, golden apple snails have always lived in marshes that are doing fine. So they will be harmless in Vietnam too.” What did Nam forget?'), [
              [q('Nơi mới có thể thiếu những con vật vốn kìm được ốc', 'The new place may lack the animals that kept the snails in check'), q('Cùng một con ốc, nhưng những loài sống quanh nó đã khác.', 'It is the same snail, but the species around it are different.'), true],
              [q('Ốc phải mất rất nhiều năm mới quen được nước lạ', 'Snails need a great many years to get used to strange water'), q('Nếu vậy thì ốc sẽ càng ít hại. Nhưng thực tế ruộng lúa nước ta ra sao?', 'Then they would do even less harm. But what has happened in our rice fields?')],
              [q('Ốc ở Nam Mỹ là một loài khác, chỉ giống nhau cái tên', 'The snails in South America are another species with the same name'), q('Vẫn là một loài ấy, được người mang đi. Con tìm chỗ khác nhau ở nơi sống.', 'It is the same species, carried by people. Look for what differs between the two places.')],
              [q('Đầm lầy ở Nam Mỹ không có cây nào cho ốc ăn cả', 'Marshes in South America have no plants for snails to eat'), q('Không có gì ăn thì sao ốc sống được từ xưa tới nay ở đó?', 'With nothing to eat, how could they have lived there for so long?')]
            ], q('Muốn biết một loài có hại không, phải xét cả nơi nó tới, gồm kẻ thù, thức ăn, khí hậu. Vì vậy trước khi nhập một loài mới, người ta phải đánh giá nguy cơ.', 'To judge whether a species is harmful, look at the new place too: enemies, food and climate. That is why the risk must be assessed before a new species is brought in.')),
          {
            id: 'b8iv-p4', type: 'numeric', kind: 'what-if',
            prompt: q('Giả sử một loài cây lạ đang phủ 20 m² mặt hồ, cứ mỗi tháng lại rộng gấp đôi. Vớt 1 m² tốn 50 nghìn đồng. Để 3 tháng nữa mới vớt thì tốn hơn vớt ngay bao nhiêu triệu đồng?', 'Suppose a strange plant covers 20 m² of a lake and doubles in area every month. Clearing 1 m² costs 50 thousand dong. How many million dong more does it cost to wait 3 months than to clear it now?'),
            answer: 7, tolerance: 0.001, unit: q('triệu đồng', 'million dong'),
            wrongFeedback: q('Con viết diện tích sau từng tháng một. Rồi tính tiền vớt lúc này và lúc đó, lấy hiệu, đổi ra triệu đồng.', 'Write the area after each month, one by one. Then find the cost now and the cost later, subtract, and change to millions.'),
            explain: q('Diện tích tăng 20 → 40 → 80 → 160 m². Vớt ngay tốn 20 · 50 = 1 000 nghìn đồng, tức là 1 triệu. Để sau tốn 160 · 50 = 8 000 nghìn đồng, tức là 8 triệu. Chênh nhau 8 − 1 = 7 triệu đồng.', 'The area grows 20 → 40 → 80 → 160 m². Clearing now costs 20 · 50 = 1,000 thousand dong, or 1 million. Later it costs 160 · 50 = 8,000 thousand, or 8 million. The difference is 8 − 1 = 7 million dong.')
          },
          mc('b8iv-p5', 'what-if',
            q('Để trừ ốc bươu vàng, người ta thử cá X trong bể (giả sử). Bể có 40 ốc bươu vàng và 40 ốc bản địa, hôm sau còn 37 và 8 con. Thả cá X xuống hồ thì điều gì dễ xảy ra?', 'To fight golden apple snails, people test fish X in a tank (assumed). It holds 40 golden apple snails and 40 native ones; next day 37 and 8 are left. What is likely if fish X goes into the lake?'), [
              [q('Ốc bươu vàng mau hết, ốc bản địa vẫn gần như cũ', 'Apple snails soon vanish, native snails stay about the same'), q('Đó là điều người ta mong. Con xem trong bể loài ốc nào mất nhiều hơn.', 'That is what people hope for. See which snails lost more in the tank.')],
              [q('Ốc bản địa giảm mạnh, ốc bươu vàng vẫn còn nhiều', 'Native snails drop sharply, many apple snails remain'), q('Cá X ăn 32 ốc bản địa mà chỉ ăn 3 ốc bươu vàng.', 'Fish X ate 32 native snails but only 3 golden apple snails.'), true],
              [q('Hai loài ốc giảm đều như nhau, rồi cá X tự chết hết', 'Both snails drop equally, then fish X dies out by itself'), q('Con so 40 với 37, rồi 40 với 8. Hai loài có mất như nhau không?', 'Compare 40 with 37, then 40 with 8. Did both lose the same?')],
              [q('Không loài ốc nào giảm, vì hồ rộng hơn bể rất nhiều', 'Neither snail drops, because a lake is far bigger than a tank'), q('Hồ rộng thì chậm hơn, nhưng cá X có thôi thích món nó thích không?', 'A big lake may slow things down, but would fish X stop liking its favourite food?')]
            ], q('Dùng loài này kìm loài kia đã thành công ở nhiều nơi, nhờ các nhà khoa học thử kĩ trước khi thả. Kết quả thử như trên là lí do để dừng lại.', 'Using one species to control another has worked in many places, because scientists test carefully before release. A test result like this one is a reason to stop.')),
          mc('b8iv-p6', 'real-world',
            q('Hồ gần trường có con rùa lạ. Bốn bạn soạn tin nhờ bố mẹ gửi cho uỷ ban phường. Tin nào giúp người đi kiểm tra nhiều nhất?', 'There is a strange turtle in the lake near school. Four pupils write a message for their parents to send to the ward office. Which one helps the inspectors most?'), [
              [q('“Hồ gần trường có con rùa nguy hiểm lắm, các chú tới bắt ngay giúp ạ!”', '“There is a very dangerous turtle in the lake near school. Come and catch it now!”'), q('Người nhận biết con lo, nhưng họ biết tìm ở hồ nào, chỗ nào chưa?', 'They can tell you are worried. But do they know which lake and which spot?')],
              [q('“Cháu chắc chắn hồ có rất nhiều rùa tai đỏ, bạn cháu kể thế ạ.”', '“I am sure the lake is full of red-eared sliders. My friend told me.”'), q('Bạn này đã tự nhìn thấy chưa? Nghe kể lại thì có chắc chắn được không?', 'Did this pupil see it? Can you be sure from what someone else said?')],
              [q('“8 giờ sáng nay, bờ đông hồ Sen, có con rùa vệt đỏ sau mắt. Có ảnh ạ.”', '“At 8 this morning, one turtle on the east bank of Sen Lake, red patch behind the eye. Photo attached.”'), q('Có nơi, có giờ, có đặc điểm. Loài gì thì để người có chuyên môn xem ảnh.', 'It gives the place, the time and what was seen. Experts can name the species from the photo.'), true],
              [q('“Có người vừa thả rùa xuống hồ, chắc là cô bán cá ở đầu chợ ạ.”', '“Someone has just released a turtle in the lake. It must be the fish seller by the market.”'), q('Chữ “chắc là” cho thấy đây là đoán. Đoán sai thì ai bị oan?', '“It must be” shows this is a guess. Who is blamed unfairly if it is wrong?')]
            ], q('Có những loài rùa bản địa quý trông cũng lạ mắt. Vì vậy con chỉ kể điều con thấy, đứng xa mà chụp, không tự kết luận và không tự bắt.', 'Some rare native turtles look unusual too. So report only what you saw, take the photo from a distance, and do not decide or catch anything yourself.'))
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để xét một loài sắp nhập về, chọn nơi cần làm trước và trò chuyện với người thân.', 'Use what you have learned to judge a species before it is brought in, choose where to act first, and talk with your family.'),
        mission: q('Cùng bố mẹ hỏi một tiệm cá cảnh gần nhà xem họ có nhận lại cá mà khách không nuôi nữa không. Rồi con kể cho cả nhà nghe.', 'With your parents, ask a pet-fish shop near you whether it takes back fish that people no longer want. Then tell your family.'),
        questions: [
          mc('b8iv-a1', 'real-world',
            q('Một trại ở Cần Thơ, nơi nước ấm quanh năm, muốn nhập một loài cá nước ngọt từ nước khác về nuôi. Nếu cá xổng ra sông, loài nào dễ thành loài xâm hại nhất?', 'A farm in Can Tho, where the water is warm all year, wants to bring in a freshwater fish from abroad. If the fish escape into the river, which kind is most likely to become invasive?'), [
              [q('Cá to và dữ, chỉ đẻ được trong nước lạnh dưới 10 °C', 'Big and fierce, breeds only in cold water below 10 °C'), q('Trông thì đáng sợ. Nhưng ở sông này, đời con của nó từ đâu ra?', 'It looks frightening. But in this river, where would its young come from?')],
              [q('Cá đẹp, đẻ rất nhiều trứng, trứng chỉ nở trong nước biển', 'Pretty, lays a great many eggs that hatch only in sea water'), q('Đẻ nhiều đấy, nhưng con xem trứng cần nước gì mới nở.', 'It lays many eggs, but check what water they need to hatch.')],
              [q('Cá hiền, chỉ ăn một loại rong không có ở nước ta', 'Gentle, eats only one waterweed not found in Vietnam'), q('Ra tới sông rồi thì loài cá này lấy gì để ăn?', 'Once in the river, what would this fish eat?')],
              [q('Cá nhỏ, ăn đủ thứ, mỗi năm đẻ nhiều lứa trong nước ấm', 'Small, eats almost anything, breeds often in warm water'), q('Nơi này có đủ nước ấm và thức ăn cho nó sinh sôi.', 'This place has the warm water and food it needs to multiply.'), true]
            ], q('To, dữ hay lạ mắt chưa nói lên điều gì. Người ta xét xem loài ấy có sống được, đẻ được, ăn được ở nơi mới không.', 'Being big, fierce or odd-looking tells you little. Experts ask whether the species can live, breed and feed in the new place.')),
          mc('b8iv-a2', 'real-world',
            q('Giả sử phường chỉ đủ tiền xử lí cây lạ ở một ao trong năm nay. Ao A mới có 2 khóm, nước chảy ra sông. Ao B đã kín từ 8 năm trước, không thông đi đâu. Nên làm ao nào trước?', 'Suppose a ward can afford to clear a strange plant from only one pond this year. Pond A has 2 new clumps and flows into a river. Pond B has been covered for 8 years and is closed off. Which should come first?'), [
              [q('Ao A, vì cây ở đó còn ít mà lại có đường ra sông', 'Pond A, as it has few plants but a way out to the river'), q('Tốn ít mà chặn được cây theo nước đi khắp nơi.', 'It costs little and stops the plant from travelling everywhere.'), true],
              [q('Ao B, vì ao nào nhiều cây lạ hơn thì phải cứu trước', 'Pond B, as the pond with more plants must be saved first'), q('Ao B đáng lo thật. Nhưng trong lúc làm ao B thì ao kia sẽ ra sao?', 'Pond B is a worry. But what happens to the other pond in the meantime?')],
              [q('Mỗi ao một nửa số tiền, như thế mới công bằng cho cả hai', 'Half the money for each pond, which is fair to both of them'), q('Dọn dở dang thì chỗ cây còn sót sẽ làm gì trong những tháng sau?', 'If the job is half done, what will the plants left behind do in the next months?')],
              [q('Chưa làm vội, chờ xem cây ở ao A có lan ra thật hay không', 'Neither yet, wait to see if the plant in pond A really spreads'), q('Lúc đã thấy cây ở ngoài sông thì còn vớt hết được không?', 'Once the plant is seen in the river, could you still remove it all?')]
            ], q('Ao B vẫn phải làm, nhưng để năm sau thì tình hình ít thay đổi. Còn ao A chậm một năm là cây có thể đã ở khắp con sông.', 'Pond B still needs work, but a year’s wait changes little there. After a year’s delay at pond A, the plant could be all along the river.')),
          {
            id: 'b8iv-a3', type: 'open', kind: 'explain',
            prompt: q('Rằm này bà định mua năm con rùa tai đỏ thả xuống hồ để làm việc thiện. Con viết vài câu nói với bà, sao cho bà vui mà hồ vẫn an toàn.', 'This full-moon day, Grandma plans to buy five red-eared sliders and release them in the lake as a good deed. Write a few sentences to her that keep her happy and the lake safe.'),
            points: [
              q('Lễ phép, quý tấm lòng của bà, không chê việc phóng sinh.', 'Be polite, value her kindness and do not mock life release.'),
              q('Nói rõ vì sao rùa tai đỏ có thể hại các loài ở hồ.', 'Explain clearly why these turtles may harm the species in the lake.'),
              q('Rủ bà làm một việc thiện khác mà cả nhà làm được.', 'Invite her to do another good deed that your family can manage.')
            ],
            model: q('Bà ơi, cháu biết bà thương con vật. Nhưng rùa tai đỏ không phải rùa ở nước mình. Nó ăn đủ thứ, có thể giành hết thức ăn của rùa và cá trong hồ. Mình mua thì người ta lại đem thêm về bán. Rằm này cháu với bà trồng một cây ở sân chùa, rồi nhặt rác quanh hồ, bà nhé.', 'Grandma, I know you love animals. But red-eared sliders are not from our country. They eat almost anything and may take the food of the turtles and fish in the lake. If we buy them, sellers will bring in more. This full-moon day, let us plant a tree in the pagoda yard and pick up litter around the lake together.'),
            explain: q('Giáo hội Phật giáo Việt Nam cũng nhắc rằng phóng sinh không phải nghi lễ bắt buộc, và khuyên không đặt mua, thu gom nhiều con vật để thả.', 'The Vietnam Buddhist Sangha also reminds people that life release is not a required ritual, and advises against ordering or collecting many animals to release.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8iv-r1', front: q('Loài ngoại lai khác loài ngoại lai xâm hại ở chỗ nào?', 'How does an alien species differ from an invasive one?'), back: q('Loài ngoại lai sống ở nơi không phải quê của nó. Chỉ khi nó lấn chỗ hoặc gây hại cho loài bản địa thì mới gọi là xâm hại.', 'An alien species lives outside its natural home. It is invasive only if it crowds out or harms native species.') },
          { id: 'b8iv-r2', front: q('Vì sao có loài mới tới lại lan rất nhanh?', 'Why do some new species spread so fast?'), back: q('Nơi mới hợp khí hậu, ít kẻ thù. Loài ấy lại đẻ nhiều và ăn được nhiều thứ.', 'The climate suits them and they have few enemies there. They also breed fast and eat many things.') },
          { id: 'b8iv-r3', front: q('Cá, rùa, rong bể cá không nuôi nữa thì làm gì?', 'What do you do with pet fish, turtles or tank plants you no longer want?'), back: q('Không thả ra sông hồ. Cá thì nhờ bố mẹ hỏi tiệm hoặc tìm người nhận. Rùa tai đỏ thì hỏi uỷ ban xã, phường. Rong thì phơi khô, gói kín, bỏ rác.', 'Never put them in rivers or lakes. For fish, ask your parents to call the shop or find a new owner. For red-eared sliders, ask the commune office. Dry the plants, seal them up and bin them.') },
          { id: 'b8iv-r4', front: q('Vì sao không vội thả loài thứ hai để diệt loài xâm hại?', 'Why not rush to release a second species against an invasive one?'), back: q('Nó có thể ăn loài bản địa rồi thành loài xâm hại mới. Phải để nhà khoa học thử kĩ trước.', 'It may eat native species and become a new invader. Scientists must test it carefully first.') },
          { id: 'b8iv-r5', front: q('Thấy loài ngoại lai xâm hại, con làm gì?', 'What do you do when you see an invasive alien species?'), back: q('Không bắt, không đánh. Đứng xa chụp ảnh, nhớ nơi và giờ, nhờ người lớn báo uỷ ban xã, phường. Báo sớm thì dễ xử lí.', 'Do not catch or hit it. Take a photo from a distance, note the place and time, and ask an adult to tell the commune office. Early reports help most.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
