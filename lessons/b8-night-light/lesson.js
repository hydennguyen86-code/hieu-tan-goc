/* Lesson: b8-night-light — Đèn đêm và con vật: lạc đường, sai giờ, và cách thắp đèn ít hại (KHTN 8, Chương VIII Bài 41). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (chỗ nào chỉ đọc bản tóm tắt thì ghi rõ):
 * - Đèn đêm làm chim di cư và rùa con lạc hướng, côn trùng quanh đèn dễ bị ăn; cách thắp: chỉ chỗ cần, vừa đủ, che chụp, màu ấm, hẹn giờ hoặc cảm biến:
 *   IUCN, Issues brief Light pollution, 4/2024, https://iucn.org/resources/issues-brief/light-pollution .
 * - Năm nguyên tắc của DarkSky International (có ích, đúng chỗ, vừa đủ, có điều khiển, màu ấm): bản giới thiệu của American Planning Association,
 *   https://planning.org/knowledgebase/resource/9290868 (trang darksky.org và trang FWC Florida chặn máy đọc, chỉ đọc trích đoạn tìm kiếm).
 * - Rùa con bò về chân trời sáng nhất; đèn kéo vào đất liền, dễ bị ăn, bị xe cán; che đèn, kéo rèm, giữ cồn cát: Sea Turtle Conservancy,
 *   https://conserveturtles.org/information-sea-turtles-threats-artificial-lighting/ .
 *   Đêm trăng non lạc nhiều hơn đêm trăng tròn, trăng thấp thì ít lạc hơn, ánh sáng gần chân trời quan trọng nhất:
 *   Frontiers in Marine Science 2020, 7:221, https://www.frontiersin.org/articles/10.3389/fmars.2020.00221/full .
 *   Đèn vàng và cam vẫn làm rùa mẹ lạc, đèn đỏ không thấy ảnh hưởng rõ, có đèn thì rùa lên đẻ ít đi ít nhất 20%, còng gió có thể đông hơn:
 *   Silva và cs. 2017 (PubMed, tóm tắt), https://doi.org/10.1016/j.jphotobiol.2017.06.006 .
 * - Côn Đảo: ánh sáng đèn pin là tối kị khi canh rùa, kiểm lâm bọc giấy bóng đỏ, rùa con theo ánh đèn quay lại bờ, rùa mẹ bị động thì bỏ ra biển:
 *   Nhân Dân, https://nhandan.vn/mot-ngay-do-de-cho-rua-bien-post715330.html ; Côn Đảo là bãi đẻ chính của rùa xanh:
 *   https://nhandan.vn/mua-rua-de-trung-o-con-dao-post885440.html .
 * - Chim di cư ở hai cột sáng New York: bay vòng, chậm lại, kêu nhiều; tắt đèn thì hết: Van Doren và cs. 2017 (PubMed, tóm tắt), https://doi.org/10.1073/pnas.1708574114 .
 *   500 lên 15 700 con trong nửa giờ (năm 2015), tắt đèn thì đi tiếp trong vài phút, tắt 20 phút khi có hơn 1 000 con: AP trên phys.org,
 *   https://phys.org/news/2017-10-tribute-dangerous-birds.html .
 *   Toà nhà Chicago nhiều cửa sổ sáng thì nhiều chim va chết hơn: Van Doren và cs. 2021 (PubMed, tóm tắt), https://doi.org/10.1073/pnas.2101666118 .
 * - Côn trùng bay nghiêng lưng về phía sáng nhất nên mắc quanh đèn: Fabian và cs. 2024, Nature Communications 15:689; tin của Imperial College London,
 *   https://www.imperial.ac.uk/news/251217/flying-insects-become-disorientated-trapped-artificial/ .
 *   Bay quanh đèn tới kiệt sức: Tuổi Trẻ, https://tuoitre.vn/nhung-rui-ro-khi-bong-toi-tu-nhien-bi-che-lap-boi-anh-sang-nhan-tao-2026060114393943.htm .
 * - Côn trùng đêm ghé hoa ít đi 62%, cây được theo dõi ít quả đi 13%: Knop và cs. 2017 (PubMed, tóm tắt), https://doi.org/10.1038/nature23288 .
 *   Sâu bướm đêm ở bờ giậu có đèn đường ít hơn 47%, đèn LED trắng hại hơn đèn natri vàng: Boyes và cs. 2021 (PubMed, tóm tắt), https://doi.org/10.1126/sciadv.abi8322 .
 * - Đom đóm: đèn có thể làm chúng khó gặp nhau, tuỳ loài: Owens và Lewis 2022 (PubMed, tóm tắt), https://doi.org/10.1098/rsos.220468 .
 * - Dơi lá mũi nhỏ (Rhinolophus hipposideros) né đèn, ra muộn hơn, không thấy dấu hiệu quen dần: Stone và cs. 2009 (PubMed, tóm tắt), https://doi.org/10.1016/j.cub.2009.05.058 .
 * - Bốn loài chim rừng hót sớm hơn gần đèn đường: Kempenaers và cs. 2010 (PubMed, tóm tắt), https://doi.org/10.1016/j.cub.2010.08.028 .
 *   Chồi cây ở Anh bật sớm tới 7,5 ngày ở nơi sáng hơn (mối liên hệ, chưa phải thí nghiệm): ffrench-Constant và cs. 2016 (PubMed, tóm tắt), https://doi.org/10.1098/rspb.2016.0813 .
 * Hình vẽ để hiểu, không theo tỉ lệ. Số trong câu hỏi ghi "giả sử" là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', NIGHT = '#1e293b', SEA = '#1e4976', SAND = '#b9a271', GLOW = '#fde047';
  /** Two languages; in Vietnamese a number stays on one line with its thousands and its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:\d{3}|lux|giờ|phút|ngày|con|lượt|năm)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function path(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, more) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (more || '') + '/>'; }
  function box(x, y, w, h, fill, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"/>'; }
  /** Drawing moved to (x, y), size k; flip = -1 turns it to face left. */
  function at(x, y, k, inner, flip) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip === -1 ? -k : k) + ' ' + k + ')">' + inner + '</g>'; }
  function night(x, y, w, h) { return box(x, y, w, h, NIGHT, 12); }
  function stars(list) { return list.map(function (p) { return dot(p[0], p[1], 1.8, '#f8fafc'); }).join(''); }
  function moon(x, y, r) { return dot(x, y, r, '#fef9c3'); }
  function turtle(x, y, k, flip) {   // seen from above, head to the right
    return at(x, y, k, path('M10,-12 Q22,-30 30,-26 Q24,-14 14,-8 Z M10,12 Q22,30 30,26 Q24,14 14,8 Z M-14,-10 L-28,-18 L-20,-4 Z M-14,10 L-28,18 L-20,4 Z', '#052e16', 1.5, '#4ade80') + dot(27, 0, 7, '#4ade80', ' stroke="#052e16" stroke-width="1.5"') +
      '<ellipse cx="0" cy="0" rx="21" ry="16" fill="#15803d" stroke="#052e16" stroke-width="2"/>' + path('M-8,-9 L6,-9 L12,0 L6,9 L-8,9 L-13,0 Z', '#86efac', 1.5), flip);
  }
  function moth(x, y, k) { return at(x, y, k, path('M0,0 Q-20,-20 -24,-4 Q-20,8 0,4 Z M0,0 Q20,-20 24,-4 Q20,8 0,4 Z M0,4 Q-14,8 -11,17 Q-4,16 0,6 Z M0,4 Q14,8 11,17 Q4,16 0,6 Z', '#78350f', 1.5, '#fcd9a0') + path('M0,-6 V14', '#78350f', 4)); }
  function bird(x, y, k, flip) { return at(x, y, k, path('M-20,3 L-32,-2 L-31,8 Z', LINE, 1.5, '#e2e8f0') + '<ellipse cx="0" cy="3" rx="21" ry="8" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="1.5"/>' + path('M-6,0 Q-18,-24 -4,-28 Q2,-14 8,0 Z', LINE, 1.5, '#cbd5e1') + path('M20,1 L29,4 L20,6 Z', LINE, 1.5, '#fb923c') + dot(14, 1, 1.8, INK), flip); }
  function bat(x, y, k) { return at(x, y, k, path('M0,-4 Q-14,-20 -38,-12 Q-32,-4 -30,6 Q-22,0 -16,8 Q-8,2 0,12 Q8,2 16,8 Q22,0 30,6 Q32,-4 38,-12 Q14,-20 0,-4 Z', '#1e1b4b', 1.5, '#a5b4fc') + '<ellipse cx="0" cy="1" rx="6" ry="11" fill="#6366f1"/>' + path('M-5,-8 L-6,-17 L0,-10 L6,-17 L5,-8 Z', '#1e1b4b', 1.5, '#6366f1')); }
  function hotel(x, y, w, h, cols, rows) {   // every window lit
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#64748b" stroke="#0f172a" stroke-width="2"/>', cw = w / cols, rh = h / rows;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) s += box(+(x + cw * c + cw * 0.22).toFixed(1), +(y + rh * r + rh * 0.22).toFixed(1), +(cw * 0.56).toFixed(1), +(rh * 0.56).toFixed(1), GLOW);
    return s;
  }
  function tree(x, y, k) { return at(x, y, k, box(-5, -34, 10, 34, '#78350f') + dot(-14, -46, 19, '#166534') + dot(14, -46, 19, '#166534') + dot(0, -62, 21, '#15803d')); }
  /** A street lamp standing at (x, y). bare: light goes everywhere. Otherwise a hood lets it fall down only. */
  function lamp(x, y, h, bare, cold) {
    var top = y - h, c = cold ? '#e0f2fe' : GLOW;
    if (bare) return dot(x, top, 52, c, ' fill-opacity="0.28"') + dot(x, top, 32, c, ' fill-opacity="0.4"') + path('M' + x + ',' + y + ' V' + (top + 12), '#94a3b8', 5) + dot(x, top, 12, c, ' stroke="#475569" stroke-width="2"');
    return '<path d="M' + (x - 13) + ',' + (top + 8) + ' L' + (x - 46) + ',' + y + ' H' + (x + 46) + ' L' + (x + 13) + ',' + (top + 8) + ' Z" fill="' + c + '" fill-opacity="0.45"/>' + path('M' + x + ',' + y + ' V' + top, '#94a3b8', 5) + path('M' + (x - 17) + ',' + (top + 8) + ' L' + (x - 9) + ',' + (top - 8) + ' H' + (x + 9) + ' L' + (x + 17) + ',' + (top + 8) + ' Z', '#0f172a', 2, '#475569');
  }
  function person(x, y, k) { return at(x, y, k, dot(0, -50, 9, '#fcd9b6') + path('M-9,-38 H9 L12,-12 H-12 Z', '#1e3a8a', 2, '#60a5fa') + path('M-6,-12 V0 M6,-12 V0', '#1e3a8a', 6)); }
  function clock(x, y, r, hx, hy) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="4"/>' + path('M' + x + ',' + (y - r * 0.62) + ' V' + y + ' L' + (x + hx) + ',' + (y + hy), LINE, 4); }
  function flower(x, y, petal) { var s = path('M' + x + ',' + y + ' V' + (y + 46), '#16a34a', 5) + path('M' + x + ',' + (y + 32) + ' q16,-14 26,-4 q-12,12 -26,4 Z', '#166534', 1.5, '#4ade80'); [0, 72, 144, 216, 288].forEach(function (a) { var p = S.onCircle(x, y, 13, a); s += dot(+p.x.toFixed(1), +p.y.toFixed(1), 9, petal, ' stroke="#64748b" stroke-width="1"'); }); return s + dot(x, y, 7, '#f59e0b'); }

  /* Hook: two beams over a city, birds coming from the left. Nothing shows what they do next. */
  var figHook = card(night(8, 8, 384, 204) + stars([[30, 30], [84, 56], [140, 26], [330, 34], [372, 70], [352, 120]]) +
    '<path d="M232,176 L222,8 H250 L246,176 Z M262,176 L262,8 H290 L276,176 Z" fill="#bfdbfe" fill-opacity="0.75"/>' + box(20, 172, 44, 40, '#475569') + box(70, 154, 36, 58, '#64748b') + box(112, 178, 50, 34, '#475569') + box(168, 150, 40, 62, '#64748b') + box(214, 176, 82, 36, '#334155') + box(302, 158, 38, 54, '#64748b') + box(346, 174, 36, 38, '#475569') +
    bird(46, 92, 0.8) + bird(98, 74, 0.8) + bird(90, 118, 0.8) + bird(150, 98, 0.8) + lab(110, 242, 'chim bay đêm', 'birds at night') + lab(290, 242, 'hai cột đèn', 'two beams'), 276);

  /* Chain 1 */
  var figSignal = card(night(10, 10, 380, 136) + moon(60, 48, 20) + stars([[112, 34], [150, 70], [196, 30], [250, 58], [300, 28], [356, 48], [330, 92]]) + bat(130, 108, 0.8) + moth(222, 104, 0.9) + bird(312, 118, 0.9) + lab(200, 178, 'trăng, sao và bóng tối', 'moon, stars and darkness'), 212);
  function beach(lit) {   // land on the left, sea on the right
    return night(10, 10, 380, 60) + box(10, 60, 190, 96, SAND) + box(200, 60, 190, 96, SEA) + path('M200,62 q8,12 0,24 q-8,12 0,24 q8,12 0,24 q-6,10 0,20', '#bae6fd', 3) + (lit ? hotel(26, 16, 62, 58, 4, 4) : tree(44, 72, 0.7) + tree(84, 72, 0.7) + moon(330, 32, 14) + stars([[140, 28], [220, 34], [262, 22]]) + path('M306,70 H354 M312,80 H348 M318,90 H342', '#fef9c3', 3));
  }
  var figDark = card(beach(false) + turtle(100, 106, 0.6) + turtle(142, 132, 0.6) + turtle(170, 96, 0.6) + S.arrow(214, 114, 270, 114, '#bbf7d0', 4) + lab(100, 188, 'bãi tối', 'dark beach') + lab(296, 188, 'biển sáng hơn', 'brighter sea', BLUE), 222);
  var figLost = card(beach(true) + turtle(120, 100, 0.6, -1) + turtle(148, 134, 0.6, -1) + turtle(176, 106, 0.6, -1) + S.arrow(92, 122, 40, 122, RED, 4) + lab(100, 188, 'đèn sau bãi', 'lights behind', RED) + lab(296, 188, 'biển', 'sea'), 222);
  var figMoth = card(night(10, 10, 186, 142) + night(204, 10, 186, 142) + stars([[40, 24], [80, 34], [126, 22], [168, 38]]) + path('M34,112 H150', '#94a3b8', 2.5) + moth(104, 86, 1.1) + lamp(297, 152, 74, true) + '<ellipse cx="297" cy="78" rx="54" ry="36" fill="none" stroke="#fca5a5" stroke-width="3" stroke-dasharray="7 6"/>' + at(350, 78, 1, '<g transform="rotate(90)">' + path('M0,0 Q-20,-20 -24,-4 Q-20,8 0,4 Z M0,0 Q20,-20 24,-4 Q20,8 0,4 Z', '#78350f', 1.5, '#fcd9a0') + path('M0,-6 V14', '#78350f', 4) + '</g>') +
    lab(103, 184, 'lưng về trời', 'back to the sky') + lab(297, 184, 'lưng về đèn', 'back to the lamp', RED), 218);

  /* Chain 2 */
  var figTiming = card(night(10, 10, 186, 142) + night(204, 10, 186, 142) + lamp(64, 152, 84, true) + bird(142, 112, 0.95) + path('M160,82 q8,-6 4,-16 M168,90 q14,-10 8,-28', '#fef9c3', 3) + lamp(258, 152, 84, true) + path('M340,152 V70 M340,112 L312,88 M340,100 L368,74', '#a16207', 6) + dot(312, 86, 8, '#4ade80') + dot(340, 66, 8, '#4ade80') + dot(368, 72, 8, '#4ade80') +
    lab(103, 184, 'hót sớm hơn', 'earlier song') + lab(297, 184, 'chồi bật sớm', 'earlier buds'), 218);
  var figShield = card(night(10, 10, 186, 160) + night(204, 10, 186, 160) + box(10, 158, 186, 12, '#475569') + box(204, 158, 186, 12, '#475569') + lamp(103, 158, 92, true, true) + lamp(297, 158, 92, false) + lab(103, 202, 'toả khắp nơi', 'light everywhere', RED) + lab(297, 202, 'chỉ rọi xuống', 'only downward', GREEN), 236);
  var figTimed = card(night(10, 10, 186, 160) + night(204, 10, 186, 160) + box(10, 158, 186, 12, '#475569') + box(204, 158, 186, 12, '#475569') + path('M103,158 V66', '#94a3b8', 5) + path('M86,74 L94,58 H112 L120,74 Z', '#0f172a', 2, '#475569') + moon(40, 38, 12) + lamp(297, 158, 92, false) + person(320, 156, 0.9) + lab(103, 202, 'vắng: tắt', 'nobody: off') + lab(297, 202, 'có người: sáng', 'someone: on', GREEN), 236);
  var figWarm = card(night(10, 10, 186, 160) + night(204, 10, 186, 160) + box(10, 158, 186, 12, '#475569') + box(204, 158, 186, 12, '#475569') + lamp(103, 158, 88, true, true) + moth(60, 56, 0.7) + moth(146, 50, 0.7) + moth(52, 102, 0.7) + moth(156, 98, 0.7) + moth(106, 32, 0.7) + lamp(297, 158, 88, true) + moth(248, 60, 0.7) + moth(348, 92, 0.7) + lab(103, 202, 'trắng xanh', 'blue-white') + lab(297, 202, 'vàng ấm', 'warm yellow'), 236);

  /* Summary: night light leads to two troubles; two ways of lighting ease them. */
  function cell(x, y, art, vi, en, fill) { return '<rect x="' + x + '" y="' + y + '" width="184" height="136" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 104, vi, en, fill); }
  var figSummary = card(lab(200, 30, 'đèn đêm rọi sai chỗ, sai lúc', 'badly aimed or timed', RED) + S.arrow(30, 48, 30, 78, RED) + S.arrow(370, 48, 370, 78, RED) +
    cell(10, 82, hotel(24, 96, 40, 52, 3, 3) + turtle(134, 124, 0.9, -1) + S.arrow(100, 124, 74, 124, RED, 3), 'lạc đường', 'lost way') + cell(206, 82, clock(252, 122, 28, 12, 8) + bird(330, 124, 1), 'sai giờ', 'wrong time') +
    S.arrow(102, 246, 102, 222, GREEN) + S.arrow(298, 246, 298, 222, GREEN) +
    cell(10, 250, '<g transform="translate(0 8)">' + lamp(102, 318, 54, false) + '</g>', 'rọi xuống', 'shield it down', GREEN) + cell(206, 250, '<g transform="translate(0 8)">' + lamp(278, 318, 54, false) + person(338, 318, 0.95) + '</g>', 'chỉ khi cần', 'when needed', GREEN), 398);

  /* p1: three plants and what carries their pollen. */
  function plant(i, x, sky, art, petal, vi, en) { return box(x, 44, 120, 148, sky, 10) + flower(x + 60, 126, petal) + art + S.t(x + 60, 30, String(i), String(i), { size: 24, weight: 800, fill: INK }) + lab(x + 60, 218, vi, en); }
  var bee = at(94, 76, 1, '<ellipse cx="0" cy="0" rx="15" ry="9" fill="#facc15" stroke="#422006" stroke-width="2"/>' + path('M-4,-8 V8 M4,-8 V8', '#422006', 3) + '<ellipse cx="-3" cy="-13" rx="9" ry="6" fill="#e0f2fe" stroke="#64748b" stroke-width="1.5"/>');
  var figPlants = card(plant(1, 8, '#bae6fd', dot(34, 68, 13, '#facc15') + bee, '#f472b6', 'ong', 'bees') + plant(2, 140, NIGHT, moon(166, 68, 12) + moth(226, 84, 0.8), '#f8fafc', 'bướm đêm', 'moths') + plant(3, 272, '#bae6fd', path('M284,72 h50 q14,0 14,-10 M284,88 h72 q14,0 14,12', '#64748b', 4), '#d9f99d', 'gió', 'wind'), 252);
  /* p5: four lamps, two numbers each. */
  var LAMPS = [['A', 25, 240], ['B', 6, 20], ['C', 12, 45], ['D', 14, 130]];
  var figTable = card(box(14, 12, 372, 58, '#dbeafe', 8) + lab(50, 38, 'kiểu', 'type') + lab(170, 38, 'số lux', 'lux') + lab(304, 38, 'côn trùng', 'insects') +
    LAMPS.map(function (r, i) { var y = 76 + i * 44; return box(14, y, 372, 40, i % 2 ? '#f1f5f9' : '#ffffff', 8) + S.t(50, y + 28, r[0], r[0], { size: 24, weight: 800, fill: INK }) + S.t(170, y + 28, String(r[1]), String(r[1]), { size: 23, weight: 700, fill: BLUE }) + S.t(304, y + 28, String(r[2]), String(r[2]), { size: 23, weight: 700, fill: RED }); }).join(''), 262);

  var altDark = q('Bãi biển tối, trăng thấp rọi xuống mặt nước. Ba rùa con bò về phía biển.', 'A dark beach with a low moon shining on the water. Three hatchlings crawl to the sea.');
  var altLost = q('Sau bãi có toà nhà rực đèn. Ba rùa con quay lưng lại biển, bò về phía toà nhà.', 'A brightly lit building behind the beach. Three hatchlings turn from the sea and crawl to the building.');
  var altTiming = q('Con chim cạnh ngọn đèn cất tiếng hót. Cành cây cạnh ngọn đèn đã có chồi xanh.', 'A bird sings beside a street lamp. A branch beside a lamp already has green buds.');
  var altShield = q('Hai ngọn đèn. Đèn trần toả sáng ra mọi phía. Đèn có chụp chỉ rọi xuống mặt đường.', 'Two lamps. The bare one shines in every direction. The hooded one lights only the ground.');
  var altTimed = q('Đường vắng thì đèn tắt. Có người đi tới thì đèn sáng.', 'The lamp is off on an empty path and on when a person comes.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-night-light',
    version: 1,
    minutes: 30,
    summary: q('Đèn đêm giúp người đi lại an toàn. Còn những con vật quen sống trong bóng tối thì sao?', 'Night lights keep people safe. But what about the animals used to living in the dark?'),
    terms: [q('nhân tố sinh thái vô sinh', 'abiotic ecological factor'), q('ô nhiễm ánh sáng', 'light pollution'), q('nhịp ngày đêm', 'day-night rhythm'), q('di cư', 'migration'), q('chụp đèn', 'lamp hood'), q('cảm biến chuyển động', 'motion sensor'), q('lux, đơn vị đo độ sáng', 'lux, a unit of brightness')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-26', title: q('Thế giới đang ô nhiễm ánh sáng', 'The world has light pollution (Vietnamese)'), url: 'https://www.youtube.com/watch?v=abx9XrF21kY' },
      { kind: 'video', lang: 'vi', source: 'Khoa Học', verified: '2026-12-26', title: q('Ô nhiễm ánh sáng làm giảm số lượng côn trùng', 'Light pollution and insect numbers (Vietnamese)'), url: 'https://www.youtube.com/watch?v=dE4RHM0dWog' },
      { kind: 'video', lang: 'en', source: 'Mote Marine Laboratory & Aquarium', verified: '2026-12-26', title: q('Ánh đèn và rùa biển (tiếng Anh)', 'Light Pollution Harms Sea Turtles'), url: 'https://www.youtube.com/watch?v=3fKhpDmYO5I' }
    ],
    steps: {
      hook: {
        scenario: q('Mỗi năm vào đêm 11 tháng 9, thành phố New York bật hai cột đèn tưởng niệm cực mạnh, rọi thẳng lên trời. Đúng mùa ấy, chim di cư bay qua thành phố trong đêm.', 'On the night of 11 September each year, New York City switches on two very strong memorial beams pointing straight up. In that same season, migrating birds fly over the city at night.'),
        prompt: q('Con đoán xem, đàn chim bay tới gần hai cột đèn thì phần lớn sẽ làm gì?', 'What do you think most birds do when they come near the two beams?'),
        figure: { svg: figHook, alt: q('Trời đêm trên thành phố. Hai cột đèn rọi thẳng lên trời. Bốn con chim đang bay tới từ bên trái.', 'A night sky over a city. Two beams point straight up. Four birds are flying in from the left.') },
        options: [
          { text: q('Chói mắt nên vòng tránh thật xa', 'Get dazzled and steer far around') },
          { text: q('Cứ bay thẳng qua như mọi đêm', 'Fly straight on as on any night') },
          { text: q('Bay vòng vòng mãi quanh cột đèn', 'Circle round and round the beams') }
        ],
        answer: 2,
        reveal: q('Rất nhiều con bay vòng quanh cột đèn, chậm lại và kêu liên tục. Năm 2015, chỉ nửa giờ sau khi bật đèn, số chim quanh đó tăng từ 500 lên 15 700 con. Chúng tốn sức mà chẳng đi tiếp được. Vì sao ánh sáng giữ chân được chim?', 'A great many circle the beams, slow down and keep calling. In 2015, within half an hour of the lights coming on, the birds nearby went from 500 to 15,700. They waste energy and get no further. Why can light hold them back?')
      },
      explore: {
        intro: q('Con đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu. Phần lớn kết quả ở trò 2 lấy từ nghiên cứu thật, số con vật trong hình chỉ để minh hoạ.', 'Guess first, then see the result. Only the first guess of each case counts. Most results in game 2 come from real studies; the number of animals drawn is only an illustration.'),
        widget: 'b8-night-light/lamp-lab',
        tasks: [
          { id: 'b8nl-t1', auto: true, text: q('Mở Con vật đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does it go. Get 4 cases right on the first guess.') },
          { id: 'b8nl-t2', auto: true, text: q('Mở Nhiều lên hay ít đi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer. Get 4 cases right on the first guess.') },
          { id: 'b8nl-t3', auto: false, text: q('Tối nay con nhìn qua cửa sổ. Ngọn đèn nào đang rọi vào chỗ chẳng ai cần sáng? Nghĩ xong thì đánh dấu.', 'Look out of your window tonight. Which lamp is lighting a place where nobody needs it? Tick when you have thought about it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao một ngọn đèn làm con vật lạc đường', 'Why a lamp can send an animal off course'),
            items: [
              { svg: figSignal, alt: q('Trời đêm có trăng sao. Một con dơi, một con bướm đêm và một con chim đang bay.', 'A night sky with moon and stars. A bat, a moth and a bird are flying.'), text: q('Ánh sáng là nhân tố sinh thái vô sinh. Nhiều con vật nhìn trời sáng hay tối để biết giờ và tìm đường.', 'Light is an abiotic ecological factor. Many animals use light and dark to tell the time and find their way.') },
              { svg: figDark, alt: altDark, text: q('Đêm, rùa con ra khỏi cát rồi bò về phía chân trời thấp và sáng nhất. Trên bãi tối, đó là mặt biển.', 'Hatchlings leave the sand at night and crawl to the lowest, brightest horizon. On a dark beach, that is the sea.') },
              { svg: figLost, alt: altLost, text: q('Đèn sau bãi sáng hơn biển thì rùa con bò ngược vào bờ. Chúng dễ kiệt sức, bị ăn thịt, bị xe cán.', 'If lights behind the beach outshine the sea, hatchlings crawl inland. They may tire out, be eaten or be run over.') },
              { svg: figMoth, alt: q('Bên trái, bướm đêm bay thẳng dưới trời sao. Bên phải, bướm đêm nghiêng lưng về ngọn đèn và bay vòng.', 'On the left a moth flies straight under the stars. On the right a moth tilts its back to a lamp and circles.'), text: q('Côn trùng bay luôn quay lưng về phía sáng nhất, vốn là bầu trời. Gần đèn, chúng nghiêng lưng về đèn nên bay vòng.', 'Flying insects keep their backs to the brightest side, normally the sky. Near a lamp they tilt towards it and keep circling.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Lâu dần con vật sẽ quen với đèn”? Chưa chắc. Ở Anh, một loài dơi được thử vẫn cứ né đèn, không thấy dấu hiệu quen dần.', '“Animals get used to lamps in time”? Not always. In Britain, one kind of bat tested kept avoiding the lamps, with no sign of getting used to them.') },
          { type: 'check', question: mc('b8nl-c1', 'explain',
            q('Ngọn đèn sau bãi rùa đêm nào cũng sáng như nhau. Đêm A trăng mọc thấp trên mặt biển. Đêm B không có trăng. Đêm nào rùa con dễ bò lạc hơn?', 'The lamp behind a turtle beach is equally bright every night. On night A a low moon hangs over the sea. On night B there is no moon. Which night are hatchlings more likely to go astray?'), [
              [q('Đêm B, vì ngọn đèn nổi hẳn lên so với biển', 'Night B, as the lamp stands out more against the sea'), q('Rùa con so hai phía với nhau, nên biển tối thì đèn càng dễ thắng.', 'Hatchlings compare the two sides, so a dark sea lets the lamp win.'), true],
              [q('Đêm A, vì quá nhiều ánh sáng làm rùa chói mắt', 'Night A, as so much light dazzles the hatchlings'), q('Đêm A, ánh trăng nằm ở phía nào của bãi? Phía ấy có phải là đường rùa con cần đi không?', 'Where is the moonlight on night A? Is that the way the hatchlings need to go?')],
              [q('Như nhau, vì ngọn đèn hai đêm sáng bằng nhau', 'The same, as the lamp is equally bright both nights'), q('Đèn không đổi, nhưng phía biển thì sao? Con so cả hai phía xem.', 'The lamp does not change, but what about the sea side? Compare both sides.')],
              [q('Không đêm nào, vì rùa con nghe tiếng sóng mà đi', 'Neither, as hatchlings just follow the sound of waves'), q('Nếu chỉ cần nghe sóng thì ánh đèn đâu làm chúng bò ngược vào bờ được.', 'If the sound of waves were enough, lamps could not turn them inland.')]
            ], q('Người ta đếm ở một bãi biển và thấy đúng như vậy. Đêm trăng non rùa con lạc nhiều hơn đêm trăng tròn, còn trăng thấp gần biển thì giúp chúng đi đúng hướng hơn.', 'Counts on real beaches agree. More hatchlings go astray at new moon than at full moon, and a low moon near the sea helps them keep the right way.')) },
          {
            type: 'chain',
            title: q('Đèn làm sai giờ, và ta thắp đèn thế nào', 'Lamps upset timing, and how we can light better'),
            items: [
              { svg: figTiming, alt: altTiming, text: q('Đèn còn làm sai giờ. Vài loài chim gần đèn hót sớm hơn. Ở Anh, chồi cây có thể bật sớm tới 7,5 ngày.', 'Lamps also upset timing. Some birds near street lamps sing earlier. In Britain, buds in brighter places can open up to 7.5 days earlier.') },
              { svg: figShield, alt: altShield, text: q('Con người vẫn cần đèn để đi lại. Lắp chụp thì ánh sáng rơi đúng chỗ, không bay lên trời hay ra bụi cây.', 'People still need lamps to get around. A hood drops the light where it is needed, not into the sky or bushes.') },
              { svg: figTimed, alt: altTimed, text: q('Đèn chỉ nên sáng lúc có người cần, và sáng vừa đủ. Hẹn giờ hoặc cảm biến chuyển động làm giúp ta việc ấy.', 'A lamp should shine only when someone needs it, and only brightly enough. A timer or a motion sensor does this for us.') },
              { svg: figWarm, alt: q('Quanh đèn trắng xanh có năm con bướm đêm. Quanh đèn vàng ấm có hai con.', 'Five moths around a blue-white lamp. Two moths around a warm yellow lamp.'), text: q('Ánh sáng vàng ấm thường ít hại hơn trắng xanh. Nhưng ít hại không có nghĩa là vô hại với mọi loài.', 'Warm yellow light usually does less harm than blue-white light. But less harm does not mean no harm to every species.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Côn Đảo là bãi đẻ lớn của rùa xanh. Có kiểm lâm bọc giấy bóng đỏ quanh đèn pin khi canh rùa, để ánh sáng thật dịu.', 'Con Dao is a major green turtle nesting site. One ranger there wraps red film round the torch on turtle watch to keep the light very soft.') },
          { type: 'callout', kind: 'warning', text: q('Con không mang đèn pin hay điện thoại ra bãi rùa đẻ. Muốn xem rùa thì đi cùng người lớn và theo cán bộ vườn quốc gia.', 'Do not take a torch or phone to a nesting beach. To see turtles, go with an adult and follow the national park staff.') },
          { type: 'check', question: mc('b8nl-c2', 'real-world',
            q('Khu nghỉ cạnh bãi rùa đẻ đã đổi bóng trắng sang bóng vàng. Bóng vẫn để trần, rọi ra bãi. Rùa con vẫn bò lạc. Nên làm gì tiếp?', 'A resort beside a nesting beach has changed white bulbs for yellow ones. The bulbs are still bare and shine onto the sand. Hatchlings still go astray. What next?'), [
              [q('Chờ thêm vài năm cho rùa con quen với màu vàng', 'Wait some years until hatchlings get used to yellow'), q('Mỗi đêm là một lứa rùa con mới nở. Chúng có kịp quen không?', 'Each night brings newly hatched turtles. Do they have time to get used to it?')],
              [q('Dời đèn ra sát mép nước để rùa con thấy rõ biển', 'Move the lamps to the water so hatchlings see the sea'), q('Rùa con xuống nước rồi vẫn còn ngọn đèn ấy sau lưng. Nó kéo rùa về đâu?', 'Once in the water, that lamp is still behind them. Where does it pull them?')],
              [q('Che và xoay đèn, sao cho từ bãi không thấy bóng', 'Hood and turn the lamps so none is seen from the sand'), q('Phía biển lại thành phía sáng nhất đối với rùa con.', 'The sea side becomes the brightest again for the hatchlings.'), true],
              [q('Lắp thêm bóng vàng cho cả bãi sáng đều như nhau', 'Add yellow bulbs so the whole beach is evenly lit'), q('Bãi sáng đều thì rùa con còn dựa vào đâu để biết phía nào là biển?', 'If all is evenly bright, what tells the hatchlings where the sea is?')]
            ], q('Trong một thí nghiệm ở Cabo Verde, đèn vàng và đèn cam vẫn làm rùa mẹ bò vòng vòng. Đổi màu chỉ là một bước. Tốt nhất là để bãi rùa đẻ được tối.', 'In an experiment in Cabo Verde, yellow and orange lamps still made mother turtles crawl in circles. Changing colour is only one step. Best of all is a dark nesting beach.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đèn đêm rọi sai chỗ, sai lúc dẫn tới hai chuyện: lạc đường và sai giờ. Hai cách làm bớt hại: che cho đèn rọi xuống, và chỉ sáng đúng lúc, vừa đủ.', 'Night light in the wrong place or time leads to two troubles: losing the way and wrong timing. Two ways to ease them: shield the lamp downward, and light only when needed.') },
        keyPoints: [
          { svg: figSignal, alt: q('Dơi, bướm đêm và chim bay dưới trăng sao.', 'A bat, a moth and a bird under the moon and stars.'), text: q('Sáng và tối là tín hiệu để con vật biết giờ, tìm đường.', 'Light and dark tell animals the time and the way.') },
          { svg: figLost, alt: altLost, text: q('Đèn sáng hơn tín hiệu tự nhiên thì con vật có thể lạc.', 'A lamp brighter than natural signals can lead animals astray.') },
          { svg: figTiming, alt: altTiming, text: q('Đèn đêm có thể làm chim hót, cây nảy chồi sai giờ.', 'Night light can shift birdsong and budding.') },
          { svg: figShield, alt: altShield, text: q('Che đèn để ánh sáng chỉ rơi vào chỗ cần.', 'Shield lamps so light falls only where needed.') },
          { svg: figTimed, alt: altTimed, text: q('Thắp đúng lúc, vừa đủ sáng, ưu tiên màu ấm.', 'Light at the right time, just enough, preferably warm.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Bài ấy kể ánh sáng là một nhân tố vô sinh. Ở đây con thấy đèn của con người làm nhân tố ấy đổi hẳn vào ban đêm.', 'That lesson lists light as an abiotic factor. Here you see how our lamps change that factor at night.') },
          { lesson: 'b8-ecosystem', note: q('Trong lưới thức ăn, một loài đổi chỗ hay ít đi thì loài khác cũng bị kéo theo. Đèn đêm bắt đầu từ côn trùng cũng vậy.', 'In a food web, when one species moves or drops, others are affected. Night light that starts with insects works the same way.') }
        ]
      },
      practice: {
        questions: [
          mc('b8nl-p1', 'connect',
            q('Hình vẽ ba cây trong một khu vườn và thứ mang phấn hoa cho từng cây. Nhớ lại bài thụ phấn ở lớp 7. Từ nay đèn vườn sáng suốt đêm thì cây nào dễ bị ít quả đi nhất?', 'The picture shows three plants in a garden and what carries pollen for each. Remember pollination from grade 7. If the garden lamps now stay on all night, which plant is most likely to bear less fruit?'), [
              [q('Cây 1', 'Plant 1'), q('Con vật ở hình 1 đi lấy mật vào lúc nào trong ngày?', 'At what time of day does the animal in picture 1 collect nectar?')],
              [q('Cây 2', 'Plant 2'), q('Hoa ít được ghé trong đêm thì ít hạt phấn tới nhuỵ, nên ít hoa đậu quả.', 'Fewer visits at night mean less pollen on the stigma, so fewer flowers set fruit.'), true],
              [q('Cây 3', 'Plant 3'), q('Con thử nghĩ xem đèn sáng có làm thứ mang phấn ở hình 3 yếu đi không.', 'Does a lamp weaken what carries the pollen in picture 3?')],
              [q('Cả ba như nhau', 'All three equally'), q('Ba cây nhờ ba thứ khác nhau. Con xem từng thứ có bị đèn đêm làm đổi không.', 'The three plants rely on different things. Check whether night light changes each one.')]
            ], q('Ở Thuỵ Sĩ, người ta đặt đèn trên đồng cỏ và theo dõi một loài cây. Ban ngày vẫn có côn trùng tới hoa, vậy mà cây vẫn ít quả đi khoảng 13%.', 'In Switzerland, researchers put lamps over meadows and followed one kind of plant. Insects still came by day, yet the plant set about 13% less fruit.'),
            { svg: figPlants, alt: q('Hình 1 trời ban ngày, có ong. Hình 2 trời đêm, có bướm đêm. Hình 3 có gió thổi.', 'Picture 1: daytime, with bees. Picture 2: night, with moths. Picture 3: wind.') }),
          mc('b8nl-p2', 'explain',
            q('Đom đóm đực chớp sáng, con cái chớp đáp lại. Từ ngày có đèn rọi vào bụi cây, không ai thấy con đom đóm nào chết. Vì sao vài năm sau, đom đóm ở đó vẫn có thể ít đi?', 'Male fireflies flash and females flash back. Since a lamp began to shine into the bushes, nobody has seen a dead firefly. Why may there still be fewer fireflies there a few years later?'), [
              [q('Đèn nóng quá nên trứng đom đóm dưới đất khô hết', 'The lamp is so hot that the eggs in the soil dry out'), q('Đèn treo cao, đất dưới bụi cây có nóng lên nhiều vậy không? Con nghĩ về ánh chớp xem.', 'The lamp hangs high. Does the soil get that hot? Think about the flashes.')],
              [q('Đom đóm thấy đủ sáng rồi nên lười chớp hẳn đi', 'Fireflies find it bright enough and grow too lazy to flash'), q('Đom đóm đâu chớp để soi đường. Đề kể chúng chớp cho ai xem?', 'Fireflies do not flash to light their way. Who are the flashes for?')],
              [q('Đom đóm ăn ánh sáng nên đèn làm chúng quá no', 'Fireflies feed on light, so the lamp overfeeds them'), q('Con vật lấy năng lượng từ thức ăn, không từ ánh sáng như cây xanh.', 'Animals get energy from food, not from light as green plants do.')],
              [q('Ánh chớp chìm trong đèn nên ít cặp tìm được nhau', 'Flashes drown in the lamplight, so fewer pairs meet'), q('Ít cặp gặp nhau thì ít trứng, lứa sau thưa dần.', 'Fewer pairs mean fewer eggs, so the next generations thin out.'), true]
            ], q('Muốn biết đèn có hại không, đếm xác con vật là chưa đủ, phải xem chúng còn sinh con được không. Mức độ tuỳ loài. Có loài đom đóm bị ảnh hưởng nặng, có loài gần như không.', 'To judge a lamp, counting dead animals is not enough; check whether they can still breed. It depends on the species. Some fireflies are hit hard, others hardly at all.')),
          mc('b8nl-p3', 'find-error',
            q('Giả sử một đêm, An đếm được 60 con bướm quanh đèn vườn và 5 con ở góc tối. An viết: “Đèn làm vườn mình có thêm nhiều bướm đêm.” An sai ở đâu?', 'Suppose one night An counts 60 moths around the garden lamp and 5 in a dark corner. An writes: “The lamp gives our garden many more moths.” Where is An wrong?'), [
              [q('Bướm đêm không bao giờ lại gần đèn, An đếm nhầm', 'Moths never come near lamps, so An miscounted'), q('Con nhớ lại chuyện côn trùng bay ngang ngọn đèn. Con số 60 có lạ không?', 'Remember what happens to insects passing a lamp. Is 60 so strange?')],
              [q('Đèn dồn bướm về một chỗ chứ đâu đẻ ra thêm bướm', 'The lamp gathers moths in one spot but makes no new ones'), q('Bướm quanh đèn là bướm ở nơi khác bay ngang rồi mắc lại.', 'Those moths were passing by from elsewhere and got caught there.'), true],
              [q('An phải đếm vào buổi trưa, lúc bướm đêm bay nhiều nhất', 'An should count at noon, when moths fly the most'), q('Bướm đêm hoạt động lúc nào? Cái tên đã cho con biết rồi.', 'When are moths of the night active? The prompt already tells you.')],
              [q('60 với 5 chênh nhau quá ít nên chưa nói được gì', 'The gap between 60 and 5 is too small to say anything'), q('60 gấp 12 lần 5, chênh nhiều đấy. Con xem lại An suy ra điều gì từ đó.', '60 is 12 times 5, a big gap. Look again at what An concludes from it.')]
            ], q('Muốn biết cả vườn nhiều hay ít bướm hơn, phải so vườn có đèn với vườn không đèn qua nhiều mùa. Bướm mắc quanh đèn còn mệt và dễ bị ăn thịt.', 'To know whether the garden gains moths, compare gardens with and without lamps over many seasons. Moths caught at a lamp also tire and are eaten more easily.')),
          {
            id: 'b8nl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đèn sân một nhà kho sáng từ 18:00 tới 6:00 sáng. Giả sử mỗi đêm chỉ có 18 lượt người qua, không lượt nào trùng nhau. Lắp cảm biến, mỗi lượt đèn sáng 5 phút. Mỗi đêm đèn sáng ít đi mấy giờ?', 'A warehouse yard lamp is on from 18:00 to 6:00. Suppose people pass only 18 times a night, never at the same time. With a sensor, it lights for 5 minutes each time. How many fewer hours is it on each night?'),
            answer: 10.5, tolerance: 0.01, unit: q('giờ', 'hours'),
            commonErrors: [
              { value: 1.5, feedback: q('Đó là số giờ đèn còn sáng. Đề hỏi bớt đi được bao nhiêu so với trước.', 'That is how long the lamp is still on. The question asks how much less than before.') },
              { value: 630, feedback: q('Con đang để đơn vị phút. Đề hỏi giờ.', 'Your answer is in minutes. The question asks for hours.') }
            ],
            wrongFeedback: q('Con tính từng phần. Trước kia đèn sáng mấy giờ? Có cảm biến thì tổng cộng sáng mấy phút, đổi ra mấy giờ?', 'Work in parts. How many hours was it on before? With the sensor, how many minutes in all, and how many hours is that?'),
            explain: q('Trước kia đèn sáng 12 giờ. Có cảm biến, đèn sáng 18 · 5 = 90 phút, tức 1,5 giờ, nên bớt được 10,5 giờ. Người vẫn thấy đường, còn sân kho tối gần suốt đêm cho con vật.', 'Before, it was on for 12 hours. With the sensor it is on for 18 · 5 = 90 minutes, or 1.5 hours, so 10.5 hours fewer. People still see the way, and the yard is dark for animals nearly all night.')
          },
          mc('b8nl-p5', 'real-world',
            q('Lối đi cần ít nhất 10 lux để thấy rõ ổ gà. Bốn kiểu đèn được thử ở cùng một chỗ, bảng ghi độ sáng trên lối đi và số côn trùng quanh đèn mỗi đêm (giả sử). Nên chọn kiểu nào?', 'A path needs at least 10 lux for people to see potholes. Four types of lamp were tried in one spot. The table gives brightness on the path and insects around the lamp each night (assumed values). Which type is best?'), [
              [q('Kiểu A', 'Type A'), q('Lối đi rất sáng, nhưng có cần sáng tới vậy không? Con xem cột côn trùng.', 'The path is very bright, but is that much needed? Look at the insects column.')],
              [q('Kiểu B', 'Type B'), q('Ít côn trùng thật. Còn người đi trên lối đó có thấy rõ ổ gà không?', 'Few insects indeed. But can people on that path see the potholes?')],
              [q('Kiểu C', 'Type C'), q('Đủ mức cho người đi, và ít côn trùng nhất trong các đèn đủ sáng.', 'Bright enough for people, with the fewest insects among the lamps that are.'), true],
              [q('Kiểu D', 'Type D'), q('Đủ sáng rồi. Trong bảng có đèn nào cũng đủ mà ít côn trùng hơn không?', 'It is bright enough. Is there another that is enough too, with fewer insects?')]
            ], q('Con loại đèn chưa đạt mức an toàn trước, rồi mới chọn đèn ít hại nhất trong số còn lại. Hai đèn sáng gần bằng nhau vẫn có thể khác nhau nhiều vì cách che và màu ánh sáng.', 'First drop the lamps that miss the safe level, then pick the least harmful of the rest. Two lamps of similar brightness can still differ a lot because of shielding and colour.'),
            { svg: figTable, alt: q('Bảng: A 25 lux, 240 côn trùng; B 6 lux, 20 côn trùng; C 12 lux, 45 côn trùng; D 14 lux, 130 côn trùng.', 'Table: A 25 lux, 240 insects; B 6 lux, 20 insects; C 12 lux, 45 insects; D 14 lux, 130 insects.') }),
          mc('b8nl-p6', 'what-if',
            q('Đêm mùa di cư, hơn 1 000 con chim đang bay vòng quanh một tháp đèn. Người ta có nên tắt đèn 20 phút không? Nếu tắt thì điều gì dễ xảy ra nhất?', 'On a migration night, over 1,000 birds are circling a tower of light. Is it worth switching the light off for 20 minutes? If so, what is most likely to happen?'), [
              [q('Nên tắt, chỉ vài phút là phần lớn chim bay đi tiếp', 'Yes, within minutes most birds fly on their way'), q('Hết ánh đèn, chim lại dựa vào các dấu hiệu quen thuộc.', 'With the light gone, birds go back to the cues they know.'), true],
              [q('Không nên, vì đang bay mà tối thì chim rơi xuống', 'No, birds in flight would fall down in the dark'), q('Trước khi có đèn điện, chim di cư đã bay đêm thế nào?', 'How did birds migrate at night before electric lights?')],
              [q('Tắt cũng vậy, vì chim đã nhớ chỗ nên vòng tới sáng', 'No use, they know the spot and circle until dawn'), q('Chim ở lại vì nhớ chỗ, hay vì có thứ gì đang giữ chúng?', 'Do birds stay because they remember the spot, or because something is holding them?')],
              [q('Phải tắt cả mùa, vì tắt 20 phút chưa kịp có tác dụng', 'It needs a whole season off, 20 minutes does nothing'), q('Con nhớ lại lúc bật đèn, đàn chim tụ về nhanh hay chậm?', 'Remember how quickly the birds gathered when the lights came on.')]
            ], q('New York làm đúng như thế. Tình nguyện viên đếm chim suốt đêm, thấy hơn 1 000 con bay vòng thì báo tắt đèn 20 phút. Lễ tưởng niệm vẫn diễn ra, chim vẫn đi tiếp được.', 'New York does just that. Volunteers count birds all night, and when over 1,000 are circling, the lights go off for 20 minutes. The memorial goes on, and so do the birds.'))
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để tính giờ ăn của dơi, chọn đèn cho một con hẻm và góp ý với một quán ăn.', 'Use what you have learned to work out bats\' feeding time, choose a lamp for an alley and give advice to a restaurant.'),
        mission: q('Tối nay, con cùng người lớn đứng ở ban công hoặc vỉa hè 10 phút. Đếm xem có mấy ngọn đèn rọi lên trời, rọi vào cây hay sáng ở chỗ không người. Chọn một ngọn và nghĩ cách sửa. Con chỉ đếm, không leo lên chỉnh đèn.', 'Tonight, stand on a balcony or pavement with an adult for 10 minutes. Count the lamps that shine into the sky, into trees or where nobody is. Pick one and think how to fix it. Only count; do not climb up to move a lamp.'),
        questions: [
          {
            id: 'b8nl-a1', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử quanh hang dơi, côn trùng bay nhiều nhất từ 18:15 tới 20:15. Dơi vốn ra ăn từ 18:15. Nay có đèn rọi cửa hang, 19:45 đèn tắt dơi mới ra. Dơi mất bao nhiêu phần trăm khoảng giờ nhiều mồi?', 'Suppose insects near a bat cave fly most from 18:15 to 20:15. Bats used to come out at 18:15. Now a lamp lights the cave until 19:45, and only then do they leave. What percentage of the best feeding time is lost?'),
            answer: 75, tolerance: 0.5, unit: q('%', '%'),
            commonErrors: [
              { value: 25, feedback: q('Đó là phần giờ nhiều mồi dơi còn được ăn. Đề hỏi phần đã mất.', 'That is the part they still get. The question asks for the part they lose.') },
              { value: 90, feedback: q('Đó là số phút dơi ra trễ. Con so nó với cả khoảng giờ nhiều mồi.', 'That is how many minutes late they are. Compare it with the whole best feeding time.') }
            ],
            wrongFeedback: q('Con tìm hai số phút. Khoảng giờ nhiều mồi dài bao lâu, và dơi ra trễ bao lâu? Rồi lấy phần trễ chia cho cả khoảng.', 'Find two times in minutes. How long is the best feeding time, and how late are the bats? Then divide the late part by the whole.'),
            explain: q('Dơi trễ 90 phút trong khoảng 120 phút, tức 75%. Chỉ một ngọn đèn đặt sai chỗ đã lấy mất ba phần tư bữa ngon nhất, dù không con dơi nào bị thương.', 'The bats are 90 minutes late out of 120, or 75%. One badly placed lamp takes three quarters of their best meal, though no bat is hurt.')
          },
          mc('b8nl-a2', 'real-world',
            q('Hẻm sau chợ tối om, các cô tan ca lúc 23:00 rất sợ. Sát hẻm là bụi cây có dơi và đom đóm. Phường đủ tiền lắp đèn. Cách nào ổn cho cả người lẫn vật?', 'The alley behind the market is pitch dark, and women leaving work at 23:00 are afraid. Bats and fireflies live in the bushes beside it. The ward can pay for lamps. Which way suits both people and animals?'), [
              [q('Không lắp đèn, dặn các cô rủ nhau đi cho đông', 'Put in no lamps and tell the women to walk in groups'), q('Con vật thì yên, nhưng có hôm chỉ một cô tan ca. Cô ấy có thấy đường không?', 'The animals are fine, but some nights one woman leaves alone. Can she see her way?')],
              [q('Đèn pha trắng thật mạnh, rọi cả hẻm lẫn bụi cây', 'Very strong white floodlights over alley and bushes'), q('Các cô đi trên lối hẻm. Có ai cần bụi cây sáng không?', 'The women walk along the alley. Does anyone need the bushes lit?')],
              [q('Dây đèn màu mắc trên cây, 21:00 tắt hết cho đỡ tốn', 'Coloured lights in the trees, all off at 21:00 to save'), q('Con so giờ tắt đèn với giờ các cô tan ca.', 'Compare the time they go off with the time the women leave work.')],
              [q('Đèn có chụp rọi xuống lối đi, có người tới thì sáng rõ', 'Hooded lamps over the path that brighten when someone comes'), q('Người thấy rõ mặt đường suốt đêm, bụi cây vẫn tối.', 'People can see the path all night, and the bushes stay dark.'), true]
            ], q('Ở đây không phải chọn người hay chọn vật. Ta giữ đèn, chỉ đổi hướng rọi và lúc sáng. Lắp xong, phường nên hỏi lại các cô xem đã thấy yên tâm chưa.', 'It is not a choice between people and animals. Keep the lamps, and change only where and when they shine. Afterwards the ward should ask the women whether they now feel safe.')),
          {
            id: 'b8nl-a3', type: 'open', kind: 'explain',
            prompt: q('Quán của bác Tư nằm cạnh ao có nhiều cây. Cho đẹp, bác rọi dàn đèn trắng lên tán cây suốt đêm, kể cả khi quán đã đóng cửa. Con viết vài câu góp ý với bác cho khéo.', 'Uncle Tu\'s restaurant stands by a pond with many trees. To look pretty, white lamps shine up into the trees all night, even after closing. Write a few polite sentences of advice.'),
            points: [
              q('Nói được phần tốt: khách cần đèn để thấy lối đi và bàn ăn.', 'Mention the good side: guests need light to see the path and the tables.'),
              q('Kể một chuyện có thể xảy ra: côn trùng mắc quanh đèn, chim ngủ trên cây bị sai giờ.', 'Name one thing that may happen: insects get caught at lamps, or birds roosting in the trees lose their timing.'),
              q('Đưa ra ít nhất hai cách sửa: xoay đèn xuống lối đi, tắt khi đóng cửa, đổi bóng vàng.', 'Give at least two fixes: turn lamps down to the path, switch off at closing, use yellow bulbs.')
            ],
            model: q('Bác Tư ơi, quán bác buổi tối đẹp lắm ạ. Nhưng đèn rọi lên cây suốt đêm có thể làm chim ngủ sai giờ, côn trùng thì bay vòng tới mệt. Bác thử xoay đèn xuống lối đi và bàn ăn, đổi sang bóng vàng dịu, rồi hẹn giờ tắt lúc đóng cửa nhé. Khách vẫn thấy ấm cúng, bác lại đỡ tiền điện.', 'Uncle Tu, your restaurant looks lovely in the evening. But light on the trees all night may upset the timing of birds asleep there, and insects circle until they are worn out. Could you turn the lamps down to the path and tables, use soft warm bulbs, and set a timer for closing time? Guests will still find it cosy, and you will save on electricity.'),
            explain: q('Người ta dễ nghe hơn khi con khen điều đúng trước, rồi đưa ra cách làm được ngay. Bác Tư không phải bỏ đèn, chỉ cần thắp khéo hơn.', 'People listen more easily when you first praise what is good and then offer something they can do at once. Uncle Tu need not give up his lamps, only use them better.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8nl-r1', front: q('Vì sao đèn sau bãi biển làm rùa con lạc đường?', 'Why do lights behind a beach lead hatchlings astray?'), back: q('Rùa con bò về phía chân trời thấp và sáng nhất. Đèn sáng hơn mặt biển thì chúng bò ngược vào bờ.', 'They crawl to the lowest, brightest horizon. If lamps outshine the sea, they crawl inland.') },
          { id: 'b8nl-r2', front: q('Vì sao côn trùng bay vòng mãi quanh đèn?', 'Why do insects keep circling a lamp?'), back: q('Chúng luôn quay lưng về phía sáng nhất. Gần đèn, chúng nghiêng lưng về đèn nên không bay thẳng được.', 'They keep their backs to the brightest side. Near a lamp they tilt towards it and cannot fly straight.') },
          { id: 'b8nl-r3', front: q('Đèn đêm không giết con vật nào thì có hại không?', 'Can a night lamp do harm if it kills no animal?'), back: q('Có thể có. Con vật có thể sai giờ, mất bữa ăn hoặc khó gặp nhau để sinh con.', 'Yes, it can. Animals may lose their timing, miss meals or fail to find a mate.') },
          { id: 'b8nl-r4', front: q('Thắp đèn thế nào để người an toàn mà ít hại con vật?', 'How do we light safely with less harm to animals?'), back: q('Chỉ thắp chỗ cần và lúc cần, che cho đèn rọi xuống, sáng vừa đủ, ưu tiên màu ấm.', 'Light only where and when needed, shield it downward, keep it just bright enough and preferably warm.') },
          { id: 'b8nl-r5', front: q('Đổi sang bóng vàng ấm đã đủ chưa?', 'Is changing to warm yellow bulbs enough?'), back: q('Chưa chắc. Màu ấm thường ít hại hơn, nhưng vẫn cần che đèn và tắt khi không ai cần.', 'Not always. Warm light usually does less harm, but lamps still need shielding and switching off when nobody needs them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
