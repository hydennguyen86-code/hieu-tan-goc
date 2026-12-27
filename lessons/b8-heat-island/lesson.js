/* Lesson: b8-heat-island — Phố nóng hơn vùng quanh, nhất là về đêm: đảo nhiệt đô thị (KHTN 8, Chương VIII, bài mở rộng). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (chỗ nào chỉ đọc bản tóm tắt thì ghi rõ):
 * - Vật liệu phố hút nhiều nắng, cất nhiệt và nhả chậm sau khi Mặt Trời lặn; nhà cao sát nhau cản gió; ít cây nên thiếu bóng và hơi nước; xe, máy lạnh thải nhiệt;
 *   trời quang, lặng gió thì chênh rõ hơn, gió mạnh và mây làm chênh yếu đi: US EPA, https://www.epa.gov/heatislands/what-are-heat-islands .
 * - Chênh lệch thường lớn hơn về đêm, hay lớn nhất 3 tới 5 giờ sau khi Mặt Trời lặn; không khí thành phố lớn có thể nóng hơn vùng quê 1 tới 12 °C:
 *   UCAR, https://scied.ucar.edu/learning-zone/climate-change-impacts/urban-heat-islands .
 * - Hà Nội và TP.HCM: kết quả MÔ PHỎNG, vùng lõi phố lúc chênh nhất về đêm hơn khoảng 1,5–2 °C (trung vị); bê tông, nhựa đường nhả nhiệt đã trữ; không có đêm mát
 *   thì cơ thể khó hồi lại, hại nhất cho người già, người bệnh mạn tính, người làm ngoài trời: AFD, Policy Dialogue 93 (11/2026),
 *   https://www.afd.fr/sites/default/files/2026-11/policy-dialogue-93_hanoi_hcmc_vf_revised_vf.pdf .
 * - TP.HCM: mảng xanh có thể làm nhẹ tác hại của đảo nhiệt: Dang và cs. 2018 (PubMed, chỉ đọc tóm tắt), https://doi.org/10.2105/AJPH.2017.304123 .
 * - Cây che nắng và thoát hơi nước; rừng trong phố mát hơn chỗ không cây trung bình 1,6 °C: US EPA, https://www.epa.gov/heatislands/benefits-trees-and-vegetation .
 * - Cây trong phố làm mát ban ngày, nhưng tán quá dày ở phố hẹp có thể giữ bớt nhiệt ban đêm (tổng hợp 182 nghiên cứu): thông cáo của ĐH Cambridge 12/2024,
 *   https://www.eurekalert.org/news-releases/1066813 .
 * - Mái sáng màu: nhà không máy lạnh, nhiệt độ cao nhất trong nhà giảm 1,2 tới 3,3 °C: US EPA, https://www.epa.gov/heatislands/using-cool-roofs-reduce-heat-islands .
 * - Máy lạnh thải nhiệt ra ngoài, ban đêm có nơi làm không khí nóng thêm khoảng 1 °C (mô phỏng Phoenix): ASU, https://news.asu.edu/20140514-ac-nighttime-temps .
 * - Đảo nhiệt và biến đổi khí hậu là hai chuyện khác nhau, làm nặng thêm cho nhau: US EPA, https://www.epa.gov/heatislands/climate-change-and-heat-islands .
 * - Uống nước đều, nghỉ chỗ mát, thăm người già sống một mình, không để ai trong xe đỗ, máy lạnh 27 °C thêm quạt, quạt chỉ dùng khi dưới 40 °C:
 *   WHO, https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health . Sốc nhiệt: gọi cấp cứu ngay, đưa vào chỗ mát, khăn ướt lạnh, quạt; người ngất thì đặt
 *   nằm nghiêng: WHO, https://www.who.int/news-room/questions-and-answers/item/heatwaves-how-to-stay-cool . Lú lẫn là dấu hiệu nặng: British Red Cross,
 *   https://www.redcross.org.uk/first-aid/learn-first-aid/heatstroke .
 * - Việt Nam: lú lẫn, nói lắp, ngất thì gọi 115 trước, trong lúc chờ thì làm mát, chỉ cho uống khi tỉnh: BV Tâm Anh, https://tamanhhospital.vn/say-nang-say-nong/ .
 *   Cục Phòng bệnh, Bộ Y tế (báo Znews 26/5/2026 dẫn lại): https://znews.vn/nang-nong-gay-gat-bo-y-te-ra-khuyen-cao-moc-gio-nguy-hiem-nhat-post1654304.html .
 * - Trẻ bú mẹ hoàn toàn không cho uống thêm nước nếu y tế không bảo: WHO, https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding .
 * Số trong câu hỏi, hình mở bài và trò chơi đều là số giả sử. Hình vẽ để hiểu, không theo tỉ lệ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', HOT = '#ea580c';
  /** Two languages; in Vietnamese a number stays on one line with its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:°C|độ|giờ|km|m|người|máy|triệu|phiếu|tháng)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function rect(x, y, w, h, fill, r, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function sun(x, y, r) { var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>'; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += path('M' + n1(x + (r + 5) * Math.cos(a)) + ',' + n1(y + (r + 5) * Math.sin(a)) + ' L' + n1(x + (r + 12) * Math.cos(a)) + ',' + n1(y + (r + 12) * Math.sin(a)), '#ca8a04', 3); } return s; }
  function moon(x, y) { return path('M' + (x + 6) + ',' + (y - 15) + ' C' + (x - 14) + ',' + (y - 14) + ' ' + (x - 14) + ',' + (y + 14) + ' ' + (x + 6) + ',' + (y + 15) + ' C' + (x - 3) + ',' + (y + 6) + ' ' + (x - 3) + ',' + (y - 6) + ' ' + (x + 6) + ',' + (y - 15) + ' Z', '#ca8a04', 2, '#fde68a'); }
  /** A block of flats: base at y. */
  function house(x, y, w, h, fill, lit) {
    var s = rect(x, y - h, w, h, fill || '#cbd5e1', 2, LINE);
    for (var r = 0; r * 26 + 34 < h; r++) for (var c = 0; c * 22 + 24 < w; c++) s += rect(x + 9 + c * 22, y - h + 12 + r * 26, 11, 14, lit ? '#fde047' : '#e0f2fe', 1);
    return s;
  }
  function hut(x, y) { return rect(x, y - 30, 48, 30, '#fef3c7', 1, LINE) + path('M' + (x - 8) + ',' + (y - 30) + ' L' + (x + 24) + ',' + (y - 56) + ' L' + (x + 56) + ',' + (y - 30) + ' Z', LINE, 2.5, '#b45309'); }
  function tree(x, y, k, crown) { k = k || 1; return rect(n1(x - 4 * k), n1(y - 34 * k), n1(8 * k), n1(34 * k), '#92400e') + '<circle class="crown" cx="' + x + '" cy="' + n1(y - 52 * k) + '" r="' + n1(27 * k) + '" fill="' + (crown || '#22c55e') + '" stroke="#166534" stroke-width="2.5"/>'; }
  /** Heat: a short wavy arrow, up or down. */
  function heat(x, y, up, c) { return up ? path('M' + x + ',' + y + ' q-7,-9 0,-17 q7,-8 0,-16', c || HOT, 4) + path('M' + (x - 7) + ',' + (y - 28) + ' l7,-9 l7,9', c || HOT, 4) : path('M' + x + ',' + (y - 36) + ' q-7,9 0,17 q7,8 0,15', c || HOT, 4) + path('M' + (x - 7) + ',' + (y - 9) + ' l7,9 l7,-9', c || HOT, 4); }
  function drop(x, y) { return path('M' + x + ',' + (y - 9) + ' q9,12 0,16 q-9,-4 0,-16 Z', BLUE, 2, '#93c5fd'); }
  function person(x, y, c, k) { k = k || 1; return '<circle cx="' + x + '" cy="' + n1(y - 44 * k) + '" r="' + n1(11 * k) + '" fill="#fcd9b6" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M' + n1(x - 13 * k) + ',' + y + ' L' + n1(x - 9 * k) + ',' + n1(y - 31 * k) + ' H' + n1(x + 9 * k) + ' L' + n1(x + 13 * k) + ',' + y + ' Z', LINE, 2.5, c); }
  function road(x, y, w, h) { return rect(x, y, w, h || 20, '#475569', 3); }
  function bus(x, y) { return rect(x, y - 44, 92, 36, '#38bdf8', 6, LINE) + rect(x + 9, y - 37, 16, 13, '#f0f9ff') + rect(x + 32, y - 37, 16, 13, '#f0f9ff') + rect(x + 55, y - 37, 16, 13, '#f0f9ff') + '<circle cx="' + (x + 22) + '" cy="' + (y - 6) + '" r="8" fill="' + INK + '"/><circle cx="' + (x + 70) + '" cy="' + (y - 6) + '" r="8" fill="' + INK + '"/>'; }
  function car(x, y) { return path('M' + x + ',' + (y - 8) + ' V' + (y - 22) + ' L' + (x + 14) + ',' + (y - 24) + ' L' + (x + 24) + ',' + (y - 38) + ' H' + (x + 50) + ' L' + (x + 62) + ',' + (y - 23) + ' L' + (x + 74) + ',' + (y - 20) + ' V' + (y - 8) + ' Z', LINE, 2.5, '#f87171') + '<circle cx="' + (x + 18) + '" cy="' + (y - 7) + '" r="8" fill="' + INK + '"/><circle cx="' + (x + 57) + '" cy="' + (y - 7) + '" r="8" fill="' + INK + '"/>'; }
  /** The outdoor unit of an air conditioner. */
  function unit(x, y) { return rect(x, y, 46, 34, '#f8fafc', 4, LINE) + '<circle cx="' + (x + 18) + '" cy="' + (y + 17) + '" r="11" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2"/>'; }
  function night(h) { return rect(8, 8, 384, h, '#1e293b', 12); }
  function day(h) { return rect(8, 8, 384, h, '#e0f2fe', 12); }

  /* Hook: two places at 22:00. */
  var figHook = card(night(160) + moon(200, 38) + house(24, 150, 44, 118, '#94a3b8', true) + house(74, 150, 44, 92, '#a8a29e', true) + house(124, 150, 44, 126, '#94a3b8', true) + road(8, 150, 180, 18) +
    rect(212, 150, 180, 18, '#4d7c0f') + hut(236, 150) + tree(334, 150, 1.1) + lab(98, 200, 'phố: 31 °C', 'city: 31 °C', RED) + lab(302, 200, 'làng: 28 °C', 'village: 28 °C', BLUE), 236);

  /* Chain 1 */
  var figDay = card(day(158) + sun(200, 40, 17) + house(24, 146, 62, 104) + house(314, 146, 62, 104) + road(8, 146, 384, 20) + heat(130, 140, false) + heat(200, 140, false) + heat(270, 140, false) + lab(200, 198, 'ban ngày: cất nhiệt', 'daytime: heat goes in', RED), 232);
  var figNight = card(night(158) + moon(200, 34) + house(24, 146, 62, 104, '#94a3b8', true) + house(314, 146, 62, 104, '#94a3b8', true) + road(8, 146, 384, 20) + heat(130, 138, true) + heat(200, 138, true) + heat(270, 138, true) + lab(200, 198, 'ban đêm: nhả nhiệt', 'at night: heat comes out', RED), 232);
  var figCanyon = card(rect(8, 8, 384, 166, '#e0f2fe', 12) + house(100, 160, 62, 142) + house(238, 160, 62, 142) + road(162, 160, 76, 14) + S.arrow(18, 70, 88, 70, BLUE, 5) + path('M176,138 L224,112 L176,86 L224,60', HOT, 4) + path('M212,59 L224,60 L218,70', HOT, 4) + lab(84, 204, 'gió yếu đi', 'less wind', BLUE) + lab(282, 204, 'nhiệt khó thoát', 'heat is trapped', RED), 238);
  var figTree = card(day(164) + sun(58, 44, 16) + path('M92,58 L146,74 M88,72 L142,96', '#ca8a04', 4) + tree(200, 158, 1.6) + rect(8, 156, 384, 16, '#65a30d') + drop(262, 52) + drop(284, 82) + drop(266, 112) + S.arrow(302, 104, 340, 58, BLUE, 4) + lab(108, 204, 'bóng râm', 'shade', GREEN) + lab(290, 204, 'hơi nước', 'water vapour', BLUE), 238);
  var figWaste = card(day(158) + house(24, 146, 70, 118) + unit(94, 62) + S.arrow(148, 79, 190, 79, HOT, 5) + road(8, 146, 384, 20) + car(230, 154) + path('M320,142 q14,-14 26,-2 q12,-14 24,0', '#64748b', 5) + heat(266, 108, true) + lab(110, 198, 'máy lạnh', 'air conditioner') + lab(296, 198, 'xe cộ', 'traffic'), 232);

  /* Chain 2 */
  var figPlant = card(day(158) + sun(48, 42, 14) + road(8, 146, 384, 20) + tree(130, 146, 1.25) + tree(220, 146, 1.25) + tree(310, 146, 1.25) + person(174, 146, '#c4b5fd', 0.9) + person(264, 146, '#fde68a', 0.9) + lab(200, 198, 'cây che đường và người', 'trees shade road and people', GREEN), 232);
  function roof(x, c, w) { return rect(x, 96, 120, 62, '#f1f5f9', 1, LINE) + path('M' + (x - 12) + ',96 L' + (x + 60) + ',62 L' + (x + 132) + ',96 Z', LINE, 2.5, c) + w; }
  var figRoof = card(day(158) + sun(200, 34, 12) + roof(36, '#ffffff', S.arrow(150, 40, 118, 66, '#ca8a04', 4) + S.arrow(84, 60, 56, 26, '#ca8a04', 4)) + roof(244, '#334155', S.arrow(250, 40, 282, 66, '#ca8a04', 4)) + lab(98, 198, 'mái sáng', 'pale roof', GREEN) + lab(302, 198, 'mái sẫm', 'dark roof', RED), 232);
  var figPond = card(day(158) + '<ellipse cx="112" cy="136" rx="88" ry="22" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2.5"/>' + drop(74, 96) + drop(112, 82) + drop(150, 96) + rect(224, 116, 152, 42, '#a16207', 4) + [0, 1, 2, 3].map(function (i) { return rect(230 + i * 37, 108, 30, 16, '#cbd5e1', 2, LINE); }).join('') + drop(262, 82) + drop(300, 68) + drop(338, 82) + lab(108, 198, 'hồ nước', 'pond', BLUE) + lab(300, 198, 'nền thấm nước', 'permeable floor', GREEN), 232);
  var figBus = card(day(158) + road(8, 146, 384, 20) + bus(56, 154) + person(226, 146, '#86efac', 0.95) + person(262, 146, '#fca5a5', 0.95) + house(330, 146, 48, 112) + unit(284, 58) + lab(110, 198, 'đi chung xe', 'share a ride', GREEN) + lab(302, 198, 'đi bộ', 'walk', GREEN), 232);
  function bed(x, vi, en, t, c) { return rect(x, 12, 184, 132, '#1e293b', 12) + moon(x + 30, 40) + rect(x + 18, 104, 148, 22, '#e2e8f0', 4) + '<circle cx="' + (x + 40) + '" cy="92" r="13" fill="#fcd9b6" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M' + (x + 56) + ',104 q40,-24 100,0 Z', LINE, 2.5, c) + t + lab(x + 92, 176, vi, en, c === '#93c5fd' ? BLUE : RED); }
  var figRest = card(bed(10, 'đêm mát', 'cool night', '', '#93c5fd') + bed(206, 'đêm nóng', 'hot night', drop(238, 72) + drop(264, 72) + heat(300, 76, true) + heat(336, 76, true), '#fca5a5'), 210);

  /* Summary: the hot street and the cooler one, both at night. */
  var figSummary = card(rect(8, 8, 188, 166, '#1e293b', 12) + rect(204, 8, 188, 166, '#1e293b', 12) + house(18, 156, 44, 126, '#94a3b8', true) + house(142, 156, 44, 126, '#94a3b8', true) + rect(8, 156, 188, 18, '#475569') + heat(82, 146, true) + heat(102, 146, true) + heat(122, 146, true) +
    house(214, 156, 40, 70, '#f8fafc', true) + tree(290, 156, 1.1) + tree(354, 156, 1.1) + rect(204, 156, 188, 18, '#65a30d') + drop(322, 52) + moon(230, 40) + lab(102, 206, 'nguội chậm', 'cools slowly', RED) + lab(298, 206, 'nguội nhanh', 'cools fast', GREEN), 240);

  /* c2: four measurement slips. */
  function table(cols, head, rows, hh) {   // cols: x of each column; row: [text or [vi, en]]
    var out = rect(12, 12, 376, 58, '#dbeafe', 8) + head.map(function (t, i) { return lab(cols[i], 38, t[0], t[1]); }).join('');
    rows.forEach(function (r, k) { var y = 74 + k * hh; out += rect(12, y, 376, hh - 4, k % 2 ? '#f1f5f9' : '#ffffff', 8) + r.map(function (t, i) { return lab(cols[i], y + 23, t[0], t[1], i ? BLUE : INK); }).join(''); });
    return card(out, 78 + rows.length * hh);
  }
  var figSlips = table([50, 141, 231, 327], [['số', 'slip'], ['phố', 'street'], ['giờ', 'time'], ['máy đo', 'device']], [
    [['1', '1'], ['có cây', 'trees'], ['13 giờ', '1 p.m.'], ['có che', 'shaded']],
    [['2', '2'], ['trống', 'bare'], ['13 giờ', '1 p.m.'], ['có nắng', 'in sun']],
    [['3', '3'], ['trống', 'bare'], ['13 giờ', '1 p.m.'], ['có che', 'shaded']],
    [['4', '4'], ['trống', 'bare'], ['16 giờ', '4 p.m.'], ['có che', 'shaded']]], 58);
  /* p5: people outside at 14:00 and the share of the place already in shade. */
  var PLACES = [['chợ', 'market', 300, 95], ['bãi xe', 'car park', 25, 0], ['trạm buýt', 'bus stop', 90, 0], ['công viên', 'park', 150, 70]];
  var figPlaces = table([84, 200, 316], [['nơi', 'place'], ['số người', 'people'], ['có bóng', 'in shade']], PLACES.map(function (p) { return [[p[0], p[1]], [String(p[2]), String(p[2])], [p[3] + '%', p[3] + '%']]; }), 58);

  /* p1: same trees, wet and dry soil. */
  function plot(x, crown, soil, crack) { return rect(x, 8, 184, 170, '#e0f2fe', 12) + sun(x + 34, 40, 12) + tree(x + 104, 140, 1.35, crown) + rect(x, 138, 184, 40, soil) + crack; }
  var figDry = card(plot(8, '#22c55e', '#78350f', [30, 66, 140, 164].map(function (d) { return drop(8 + d, 158); }).join('')) + plot(208, '#a3b85c', '#d6a765', path('M226,140 l10,16 l-8,18 M262,140 l-6,14 l12,20 M330,140 l8,16 l-6,18 M366,140 l-8,20', '#7c2d12', 3)) + lab(100, 210, 'phố 1: ẩm', 'street 1: damp') + lab(300, 210, 'phố 2: khô', 'street 2: dry'), 244);

  /* p4: two lines through five measured hours. */
  var HOURS = [14, 17, 20, 23, 2], CITY = [36, 35, 32, 31, 29], LAND = [35, 33, 29, 27, 27];
  function px(i) { return 46 + i * 77; } function py(v) { return n1(66 + (36 - v) * 15); }
  function line(a, c, dash) { return '<polyline points="' + a.map(function (v, i) { return px(i) + ',' + py(v); }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="4"' + (dash ? ' stroke-dasharray="9 7"' : '') + '/>' + a.map(function (v, i) { return '<circle class="pt" data-v="' + v + '" cx="' + px(i) + '" cy="' + py(v) + '" r="6" fill="' + c + '"/>'; }).join(''); }
  function num(x, y, s, c) { return S.t(x, y, s, s, { size: 22, weight: 700, fill: c }); }
  var figLines = card(line(CITY, RED) + line(LAND, BLUE, true) + CITY.map(function (v, i) { return num(px(i), py(v) - 16, String(v), RED); }).join('') + LAND.map(function (v, i) { return num(px(i), py(v) + 32, String(v), BLUE); }).join('') +
    path('M20,252 H380', LINE, 2.5) + HOURS.map(function (v, i) { return num(px(i), 280, v + 'h', INK); }).join('') + path('M36,306 H76', RED, 4) + lab(112, 312, 'phố', 'city', RED) + '<path d="M196,306 H240" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="9 7"/>' + lab(302, 312, 'ngoại ô', 'suburb', BLUE), 348);

  var altDay = q('Ban ngày, nắng chiếu xuống phố. Các mũi tên nhiệt đi vào mặt đường.', 'By day the Sun shines on the street. Heat arrows go into the road.');
  var altNight = q('Ban đêm, các mũi tên nhiệt đi từ mặt đường lên không khí.', 'At night heat arrows rise from the road into the air.');
  var altCanyon = q('Hai toà nhà cao đứng sát nhau. Gió bị chặn ở ngoài, tia nhiệt dội qua lại giữa hai tường.', 'Two tall buildings close together. The wind is blocked outside and heat bounces between the walls.');
  var altTree = q('Một cây lớn chặn tia nắng, hơi nước bay ra từ tán lá.', 'A big tree blocks sun rays while water vapour leaves its crown.');
  var altWaste = q('Cục nóng máy lạnh và một ô tô thả nhiệt ra đường.', 'An outdoor air conditioner unit and a car give off heat into the street.');
  var altRest = q('Hai người ngủ. Đêm mát, một người ngủ yên. Đêm nóng, người kia đổ mồ hôi.', 'Two sleepers. On the cool night one rests well. On the hot night the other is sweating.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-heat-island',
    version: 1,
    minutes: 30,
    summary: q('Cùng một đêm, vì sao phố và làng nóng khác nhau? Và một con phố làm gì để người ở đó dễ chịu, an toàn hơn? (bài mở rộng)', 'On the same night, why do a city and a village feel so different? And what can a street do to keep its people comfortable and safe? (extension lesson)'),
    terms: [q('đảo nhiệt đô thị', 'urban heat island'), q('trữ nhiệt', 'store heat'), q('thoát hơi nước', 'transpiration'), q('nhiệt thải', 'waste heat'), q('mặt nền thấm nước', 'permeable surface'), q('sốc nhiệt', 'heatstroke')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-26', title: q('Hiện tượng hòn đảo nhiệt đô thị ở Hà Nội', 'The urban heat island in Hanoi (Vietnamese)'), url: 'https://www.youtube.com/watch?v=iQN1i1kU-go' },
      { kind: 'video', lang: 'vi', source: 'HTV Tin Tức', verified: '2026-12-26', title: q('Nắng nóng và đảo nhiệt đô thị tại TP.HCM', 'Heat and the urban heat island in Ho Chi Minh City (Vietnamese)'), url: 'https://www.youtube.com/watch?v=gGQtFRgS_dI' },
      { kind: 'video', lang: 'en', source: 'NSF NCAR & UCAR Science Education', verified: '2026-12-26', title: q('Vì sao thành phố nóng thế? (tiếng Anh)', 'What Makes Cities So Hot?'), url: 'https://www.youtube.com/watch?v=pFMVpYkQjbc' }
    ],
    steps: {
      hook: {
        scenario: q('22 giờ một đêm hè, Mặt Trời lặn đã lâu. An ở phố gọi cho bà ở làng, cách đó 20 km. Bà bảo ngoài sân mát rồi. Còn ngõ nhà An vẫn hầm hập, không khí 31 °C (số giả sử).', 'It is 10 p.m. on a summer night, long after sunset. An, in the city, calls Grandma in a village 20 km away. Her yard is already cool. An\'s lane is still stuffy, the air at 31 °C (assumed value).'),
        prompt: q('Con đoán xem, cái gì góp nhiều nhất làm phố còn nóng tới khuya?', 'What do you think does most to keep the city hot so late?'),
        figure: { svg: figHook, alt: q('Đêm có trăng. Bên trái là phố toàn nhà cao, 31 °C. Bên phải là làng có cỏ và cây, 28 °C.', 'A moonlit night. On the left a city of tall houses at 31 °C. On the right a village with grass and trees at 28 °C.') },
        options: [
          { text: q('Hơi thở và thân nhiệt của rất đông người', 'The breath and body heat of so many people') },
          { text: q('Gió đêm thổi hơi nóng từ nơi khác tới phố', 'Night wind bringing hot air in from elsewhere') },
          { text: q('Nhựa đường, tường nhà đã phơi nắng cả ngày', 'Roads and walls that lay in the sun all day') }
        ],
        answer: 2,
        reveal: q('Ban ngày, đường và tường nhà cất rất nhiều nhiệt từ nắng. Tối đến, chúng nhả nhiệt ra dần. Người ta gọi khu phố nóng hơn vùng quanh là đảo nhiệt đô thị. Còn những gì nữa làm phố nóng, và làm sao cho phố mát lại?', 'By day, roads and walls store a lot of heat from the Sun. After dark they slowly give it back. A built-up area hotter than its surroundings is called an urban heat island. What else heats a city, and how can we cool it?')
      },
      explore: {
        intro: q('Con đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu. Các tình huống đều là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All cases are made up (suppose).'),
        widget: 'b8-heat-island/night-street',
        tasks: [
          { id: 'b8hn-t1', auto: true, text: q('Mở Cất hay nhả. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Store or release. Get 4 cases right on the first guess.') },
          { id: 'b8hn-t2', auto: true, text: q('Mở Sửa con phố. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Change the street. Get 4 cases right on the first guess.') },
          { id: 'b8hn-t3', auto: false, text: q('Con nhớ lại đoạn đường gần nhà. Chỗ nào tối vẫn còn hầm hập, chỗ nào mát sớm? Nghĩ xong thì đánh dấu.', 'Think of a road near your home. Which spot stays stuffy after dark, and which cools early? Tick when you have thought about it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao phố nguội chậm', 'Why a city cools slowly'),
            items: [
              { svg: figDay, alt: altDay, text: q('Ban ngày, nhựa đường và bê tông hút nhiều nắng. Nhiệt đi vào trong và được cất ở đó.', 'By day, asphalt and concrete take in a lot of sunlight. The heat goes inside and is stored there.') },
              { svg: figNight, alt: altNight, text: q('Tối đến, mặt đường và tường nhà nhả nhiệt ấy ra từ từ. Không khí trong phố vì vậy nguội chậm.', 'After dark, roads and walls slowly give that heat back. So the city air cools slowly.') },
              { svg: figCanyon, alt: altCanyon, text: q('Nhà cao sát nhau chặn bớt gió. Nhiệt từ tường này gặp ngay tường kia nên khó thoát lên trời.', 'Tall buildings close together block some of the wind. Heat from one wall meets the other, so it hardly escapes to the sky.') },
              { svg: figTree, alt: altTree, text: q('Tán cây chặn nắng. Nước bay hơi từ lá lấy bớt nhiệt của không khí. Phố ít cây thì mất cả hai.', 'Trees block the sun. Water evaporating from leaves takes heat from the air. A street with few trees loses both.') },
              { svg: figWaste, alt: altWaste, text: q('Động cơ xe thả nhiệt ra đường. Máy lạnh không làm nhiệt biến mất, nó chỉ dời nhiệt từ phòng ra ngoài.', 'Engines give off heat into the street. An air conditioner does not destroy heat, it only moves it from the room to the outside.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Theo một mô phỏng năm 2026, lúc chênh nhất về đêm, lõi Hà Nội và TP.HCM nóng hơn vùng quanh chừng 1,5–2 °C.', 'In a 2026 computer simulation, at the night-time peak the cores of Hanoi and Ho Chi Minh City were about 1.5–2 °C hotter than around them.') },
          { type: 'check', question: mc('b8hn-c1', 'predict',
            q('Nhóm con đo nhiệt độ ở phố và ở làng vào ba đêm hè. Ban ngày trước đó, trời cũng giống hệt đêm ấy. Đêm nào phố nóng hơn làng nhiều nhất?', 'Your group measures the temperature in a city and a village on three summer nights. The day before each night had the same weather. On which night is the city hotter than the village by the most?'), [
              [q('Đêm nhiều mây, gió thổi mạnh', 'A cloudy night with a strong wind'), q('Mây che bớt nắng ban ngày. Còn gió mạnh thì làm gì với không khí nóng trong phố?', 'Clouds cut the sunshine by day. And what does a strong wind do to the hot air in the city?')],
              [q('Đêm quang mây, gió thổi mạnh', 'A clear night with a strong wind'), q('Ban ngày phố cất được nhiều nhiệt thật. Nhưng gió mang khí nóng ấy đi đâu?', 'The city did store much heat by day. But where does the wind carry that hot air?')],
              [q('Đêm quang mây, trời lặng gió', 'A clear night, with no wind at all'), q('Ban ngày nắng nhiều, tối lại chẳng có gió mang khí nóng đi.', 'Plenty of sun by day, then no wind to carry the hot air off.'), true],
              [q('Cả ba đêm chênh nhau như nhau', 'The gap is the same on all three'), q('Phố vẫn là phố ấy. Nhưng nắng ban ngày và gió có giống nhau cả ba lần không?', 'It is the same city. But were the sunshine and the wind the same all three times?')]
            ], q('Muốn thấy rõ đảo nhiệt, người ta hay đo vào đêm quang và lặng gió. Gió mạnh trộn không khí trong phố với không khí vùng quanh nên hai nơi gần giống nhau hơn.', 'To see a heat island clearly, people like to measure on clear, calm nights. Strong wind mixes city air with the air around it, so the two places become more alike.')) },
          {
            type: 'chain',
            title: q('Làm mát phố, giữ người an toàn', 'Cooling a street, keeping people safe'),
            items: [
              { svg: figPlant, alt: q('Ba cây lớn dọc đường, người đi bộ dưới bóng cây.', 'Three big trees along a road, people walking in their shade.'), text: q('Trồng cây đúng chỗ, chừa lối cho gió. Bóng cây che mặt đường, tường nhà và người đi bộ.', 'Plant trees in the right places and leave room for the wind. They shade the road, the walls and people on foot.') },
              { svg: figRoof, alt: q('Mái sáng hắt tia nắng lên trời. Mái sẫm để tia nắng đi vào.', 'A pale roof throws a sun ray back to the sky. A dark roof lets it in.'), text: q('Mái sáng màu hắt lại nhiều nắng. Mái được che bóng cũng vậy: ngày cất ít nhiệt thì tối nhả ít.', 'A pale roof throws back much sunlight. A shaded roof helps too: less heat stored by day means less released at night.') },
              { svg: figPond, alt: q('Hồ nước và nền gạch có khe đất, hơi nước bay lên từ cả hai.', 'A pond and a floor of tiles with soil gaps, water vapour rising from both.'), text: q('Hồ nước và nền thấm nước giữ được nước. Nước bay hơi thì mang bớt nhiệt đi.', 'Ponds and permeable ground hold water. When that water evaporates, it carries heat away.') },
              { svg: figBus, alt: q('Một xe buýt, hai người đi bộ và một toà nhà có máy lạnh đang tắt.', 'A bus, two people walking and a building whose air conditioner is off.'), text: q('Đi bộ, đi xe buýt, bật máy lạnh vừa đủ ở 27 °C kèm quạt: phố bớt nhận nhiệt thải.', 'Walk, take the bus, run the air conditioner only as needed at 27 °C with a fan: the street gets less waste heat.') },
              { svg: figRest, alt: altRest, text: q('Sau ngày nóng, cơ thể cần đêm mát để hồi sức. Người già, em bé, người làm ngoài trời dễ kiệt sức nhất.', 'After a hot day the body needs a cool night to recover. Old people, babies and outdoor workers are worn out most easily.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Đảo nhiệt chính là biến đổi khí hậu”? Không, hai chuyện có nguyên nhân khác nhau. Nhưng gặp nhau thì phố càng nóng.', '“The heat island is climate change”? No, they have different causes. But together they make a city even hotter.') },
          { type: 'callout', kind: 'tip', text: q('Đợt nóng: con uống nước đều, nghỉ chỗ râm hay phòng mát, tránh nắng trưa. Đừng để ai trong xe đang đỗ, dù chỉ một lát.', 'In a heatwave: drink water regularly, rest in shade or a cool room, avoid the midday sun. Never leave anyone in a parked car, even briefly.') },
          { type: 'callout', kind: 'warning', text: q('Ai rất nóng mà nói lẫn, lơ mơ hay ngất: gọi người lớn và 115 ngay. Đưa vào chỗ mát, lau nước mát, quạt. Chỉ cho uống khi tỉnh hẳn.', 'Someone very hot who is confused, drowsy or faints: get an adult and call 115 at once. Move them somewhere cool, wipe with cool water, fan. Drinks only if fully awake.') },
          { type: 'check', question: mc('b8hn-c2', 'real-world',
            q('Nhóm con muốn biết hàng cây có làm không khí trong phố mát hơn không. Máy đo đều treo cao 1,5 m, cùng một ngày. So hai phiếu nào thì công bằng?', 'Your group wants to know whether a row of trees makes the air in a street cooler. All devices hang 1.5 m high, on the same day. Which two slips make a fair comparison?'), [
              [q('Phiếu 1 với phiếu 2', 'Slip 1 with slip 2'), q('Con so cột máy đo. Máy phơi nắng thì nóng lên vì nắng rọi thẳng vào nó.', 'Look at the device column. A device in the sun heats up because the Sun shines right on it.')],
              [q('Phiếu 1 với phiếu 3', 'Slip 1 with slip 3'), q('Hai phiếu chỉ khác nhau ở hàng cây.', 'The two slips differ only in the trees.'), true],
              [q('Phiếu 1 với phiếu 4', 'Slip 1 with slip 4'), q('Từ 13 giờ tới 16 giờ, trời đã đổi khác rồi. Vậy số đo khác nhau là do cây hay do giờ?', 'From 1 p.m. to 4 p.m. the weather has changed. So is the difference due to the trees or the time?')],
              [q('Phiếu 2 với phiếu 3', 'Slip 2 with slip 3'), q('Con xem cột phố. Hai phiếu này có phiếu nào đo ở phố có cây không?', 'Check the street column. Is either of these two from the street with trees?')]
            ], q('Muốn biết một thứ có tác dụng không, con chỉ để thứ ấy khác nhau. Máy đo phải được che nắng thì mới cho biết nhiệt độ của không khí.', 'To test one thing, let only that thing differ. A thermometer must be shaded from the Sun to show the temperature of the air.'),
            { svg: figSlips, alt: q('Bốn phiếu. Phiếu 1: phố có cây, 13 giờ, máy có che. Phiếu 2: phố trống, 13 giờ, máy phơi nắng. Phiếu 3: phố trống, 13 giờ, máy có che. Phiếu 4: phố trống, 16 giờ, máy có che.', 'Four slips. Slip 1: street with trees, 1 p.m., device shaded. Slip 2: bare street, 1 p.m., device in the sun. Slip 3: bare street, 1 p.m., device shaded. Slip 4: bare street, 4 p.m., device shaded.') }) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai con phố ban đêm. Bên trái toàn nhà cao và nhựa đường, nhiệt bốc lên nhiều. Bên phải có mái sáng, cây và cỏ.', 'Two streets at night. On the left, tall houses and asphalt with much heat rising. On the right, a pale roof, trees and grass.') },
        keyPoints: [
          { svg: figNight, alt: altNight, text: q('Đường và tường cất nhiệt ban ngày, nhả ra ban đêm.', 'Roads and walls store heat by day and release it at night.') },
          { svg: figCanyon, alt: altCanyon, text: q('Nhà cao sát nhau làm gió yếu, nhiệt khó thoát.', 'Close tall buildings weaken the wind and trap heat.') },
          { svg: figTree, alt: altTree, text: q('Cây che nắng và làm mát bằng hơi nước từ lá.', 'Trees shade, and cool the air with water from leaves.') },
          { svg: figWaste, alt: altWaste, text: q('Xe cộ và máy lạnh thả thêm nhiệt ra phố.', 'Traffic and air conditioners add heat to the street.') },
          { svg: figRest, alt: altRest, text: q('Đêm nóng rất hại cho người già, em bé, người làm ngoài trời.', 'Hot nights are hard on old people, babies and outdoor workers.') }
        ],
        links: [
          { lesson: 'b8-environment', note: q('Bài ấy nói con người làm môi trường thay đổi. Ở đây con thấy cách xây một con phố cũng đổi cả nhiệt độ của nó.', 'That lesson shows how people change the environment. Here you see that the way we build a street changes even its temperature.') },
          { lesson: 'p8-heat-transfer', note: q('Dẫn nhiệt, đối lưu, bức xạ nhiệt ở bài ấy chính là các đường nhiệt đi vào và đi ra khỏi mặt đường.', 'Conduction, convection and radiation from that lesson are the very ways heat enters and leaves a road.') }
        ]
      },
      practice: {
        questions: [
          mc('b8hn-p1', 'connect',
            q('Lớp 7 con đã học: lá thoát hơi nước qua khí khổng. Hai phố trồng cây như nhau, nhưng phố 2 bị hạn, khí khổng khép gần hết. Trưa nắng, cây ở đó thế nào?', 'In grade 7 you learned that leaves lose water through stomata. Two streets have the same trees, but street 2 is in drought and its stomata are nearly closed. What do those trees do at a sunny noon?'), [
              [q('Làm mát như phố 1, vì tán cây rộng bằng nhau', 'They cool as well as in street 1, as the crowns are equal'), q('Bóng râm thì đúng là bằng nhau. Nhưng cây còn làm mát bằng cách nào nữa?', 'The shade is indeed equal. But in what other way do trees cool the air?')],
              [q('Làm mát hơn phố 1, vì nước được giữ lại trong lá', 'They cool better than in street 1, as water stays in the leaves'), q('Nước nằm yên trong lá có lấy nhiệt của không khí không? Con nghĩ tới lúc mồ hôi khô trên da.', 'Does water sitting in a leaf take heat from the air? Think of sweat drying on your skin.')],
              [q('Không giúp gì cả, vì cây thiếu nước thì hết làm mát', 'They do not help at all, as a thirsty tree cannot cool'), q('Con đứng dưới tán cây ấy giữa trưa. Nắng có còn rọi thẳng vào con không?', 'Stand under that crown at noon. Does the Sun still shine right on you?')],
              [q('Vẫn cho bóng râm, nhưng làm mát không khí kém đi', 'They still give full shade, but cool the air far less'), q('Tán lá vẫn chặn nắng, còn nước bay hơi từ lá thì ít hẳn.', 'The crown still blocks the sun, but far less water evaporates from the leaves.'), true]
            ], q('Vì vậy trồng cây chưa đủ. Mùa nắng nóng, cây trong phố cần được tưới và cần đất thấm nước quanh gốc.', 'So planting is not enough. In hot dry weather, street trees need watering and soil around them that lets water in.'),
            { svg: figDry, alt: q('Phố 1: cây lá xanh, đất ẩm. Phố 2: cây tán rộng bằng thế, lá ngả vàng, đất khô nứt.', 'Street 1: a green tree on damp soil. Street 2: a tree just as wide with yellowing leaves on dry, cracked soil.') }),
          {
            id: 'b8hn-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi giờ, một máy lạnh lấy 9 triệu jun nhiệt khỏi phòng và dùng 3 triệu jun điện, phần điện này rồi cũng thành nhiệt. Ngõ có 10 máy. Mỗi giờ, các cục nóng thả ra ngõ mấy triệu jun?', 'Suppose each hour an air conditioner takes 9 million joules of heat from a room and uses 3 million joules of electricity, which also becomes heat. A lane has 10 machines. How many million joules do the outdoor units release hourly?'),
            answer: 120, tolerance: 0.5, unit: q('triệu jun', 'million joules'),
            commonErrors: [
              { value: 90, feedback: q('Đó là nhiệt lấy ra từ các phòng. Phần điện máy dùng thì đi đâu?', 'That is the heat taken from the rooms. Where does the electricity go?') },
              { value: 60, feedback: q('Con đã lấy hiệu. Điện dùng để chạy máy có làm nhiệt ít đi không?', 'You subtracted. Does the electricity that runs the machine make the heat smaller?') },
              { value: 12, feedback: q('Con mới tính một máy. Cả ngõ có mấy máy?', 'That is one machine. How many are there in the lane?') }
            ],
            wrongFeedback: q('Con tính cho một máy trước: hai phần nhiệt nào cùng ra ở cục nóng? Rồi mới tính cho cả ngõ.', 'Start with one machine: which two amounts of heat come out of the outdoor unit? Then do the whole lane.'),
            explain: q('Mỗi máy thả 9 + 3 = 12 triệu jun, 10 máy là 120 triệu jun. Phòng mát đi bao nhiêu thì ngoài ngõ nhận nhiều hơn thế. Bật vừa đủ và đóng kín cửa là giúp cả hàng xóm.', 'Each machine gives off 9 + 3 = 12 million joules, so 10 give 120 million. The lane always gets more heat than the rooms lose. Using them only as needed, with doors shut, helps the neighbours too.')
          },
          mc('b8hn-p3', 'what-if',
            q('Giả sử từ năm sau, cả thế giới thôi thải khí giữ nhiệt, mọi xe đều chạy điện. Phố con vẫn đường nhựa, nhà cao, ít cây. Đêm hè quang mây, phố còn nóng hơn làng bên không?', 'Suppose that from next year the world stops emitting heat-trapping gases and all vehicles are electric. Your city keeps its asphalt, tall buildings and few trees. On a clear summer night, is it still hotter than the village nearby?'), [
              [q('Còn, vì đường và tường nhà vẫn cất nhiệt như trước', 'Yes, as its roads and walls store heat as before'), q('Nắng vẫn chiếu, mà mặt đường và cây cối chưa đổi gì.', 'The Sun still shines, and the roads and trees have not changed.'), true],
              [q('Hết, vì không còn khí giữ nhiệt nằm trên phố nữa', 'No, as no heat-trapping gas sits over the city'), q('Khí ấy trải khắp Trái Đất, trên cả làng lẫn phố. Vậy cái gì làm hai nơi khác nhau?', 'Those gases spread over the whole Earth, village and city alike. So what makes the two places differ?')],
              [q('Hết, vì xe chạy điện không toả ra chút nhiệt nào', 'No, as electric vehicles give off no heat at all'), q('Xe điện toả ít nhiệt hơn nhiều. Nhưng xe có phải thứ duy nhất làm phố nóng không?', 'They give off much less heat. But are vehicles the only thing that heats a city?')],
              [q('Ngược lại, phố sẽ mát hơn làng vào mỗi buổi tối', 'The reverse, the city will be cooler every night'), q('Muốn thế thì phố phải nguội nhanh hơn làng. Con so mặt đường với bãi cỏ xem.', 'For that the city would have to cool faster than the village. Compare a road with a meadow.')]
            ], q('Thôi thải khí giữ nhiệt rất cần cho cả Trái Đất. Còn muốn bớt chênh lệch giữa phố và làng thì phải sửa chính con phố: thêm cây, thêm nước, đổi mái, đổi nền.', 'Ending those emissions matters for the whole Earth. But to shrink the gap between city and village, the street itself must change: more trees, more water, other roofs, other ground.')),
          {
            id: 'b8hn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đồ thị ghi nhiệt độ không khí ở phố và ở ngoại ô, từ trưa tới khuya (số giả sử). Trong năm lần đo, lúc phố nóng hơn ngoại ô nhiều nhất thì chênh bao nhiêu độ?', 'The graph shows air temperature in a city and a suburb from midday to late night (assumed values). Of the five readings, how many degrees is the gap when the city is hotter than the suburb by the most?'),
            answer: 4, tolerance: 0.01, unit: q('°C', '°C'),
            figure: { svg: figLines, alt: q('Phố lúc 14, 17, 20, 23 và 2 giờ: 36, 35, 32, 31, 29 °C. Ngoại ô: 35, 33, 29, 27, 27 °C.', 'City at 14, 17, 20, 23 and 2 o\'clock: 36, 35, 32, 31, 29 °C. Suburb: 35, 33, 29, 27, 27 °C.') },
            commonErrors: [
              { value: 1, feedback: q('Đó là lúc 14 giờ, khi trời nóng nhất. Lúc nóng nhất có phải lúc chênh nhiều nhất không?', 'That is 2 p.m., the hottest time. Is the hottest time also the time of the biggest gap?') },
              { value: 9, feedback: q('Con lấy hai số ở hai giờ khác nhau. Hãy so hai nơi vào cùng một giờ.', 'You used numbers from two different hours. Compare the two places at the same hour.') },
              { value: 7, feedback: q('Đó là phố tự nguội đi trong cả buổi. Đề hỏi phố so với ngoại ô.', 'That is how much the city itself cooled. The question compares the city with the suburb.') }
            ],
            wrongFeedback: q('Ở mỗi giờ, con lấy số trên trừ số dưới. Làm đủ năm lần rồi chọn hiệu lớn nhất.', 'At each hour, take the upper number minus the lower one. Do all five, then pick the largest.'),
            explain: q('Năm hiệu lần lượt là 1, 2, 3, 4, 2. Lớn nhất vào 23 giờ: 31 − 27 = 4. Buổi trưa hai nơi chênh ít. Tới tối, ngoại ô nguội nhanh hơn nên khoảng cách giãn ra.', 'The five gaps are 1, 2, 3, 4, 2. The largest is at 11 p.m.: 31 − 27 = 4. At midday the gap is small. In the evening the suburb cools faster, so the gap opens up.')
          },
          mc('b8hn-p5', 'real-world',
            q('Phường chỉ đủ tiền trồng cây ở một nơi. Bảng ghi số người ngoài trời lúc 14 giờ và phần diện tích đã có bóng (số giả sử), người đứng rải đều. Trồng ở đâu thì che được nhiều người đang đứng nắng nhất?', 'The ward can afford trees in only one place. The table shows people outdoors at 14:00, spread evenly, and the share already in shade (assumed values). Where would trees shade the most people now standing in the sun?'), [
              [q('Ở khu chợ', 'At the market'), q('Chợ đông nhất. Nhưng bao nhiêu người trong số đó đã đứng trong bóng râm rồi?', 'The market is the busiest. But how many of those people are in shade already?')],
              [q('Ở bãi xe', 'At the car park'), q('Bãi xe chưa có chút bóng nào. Con xem thử có mấy người ở đó.', 'The car park has no shade at all. Check how many people are there.')],
              [q('Ở trạm buýt', 'At the bus stop'), q('Cả 90 người chờ xe đều đang đứng nắng.', 'All 90 people waiting there are in the sun.'), true],
              [q('Ở công viên', 'In the park'), q('Con tính thử 30% còn lại của 150 người là bao nhiêu, rồi so với các nơi khác.', 'Work out the remaining 30% of 150 people, then compare with the other places.')]
            ], q('Số người đang đứng nắng: chợ 15, bãi xe 25, trạm buýt 90, công viên 45. Khi trồng nhớ chừa lối cho gió: ở phố hẹp, tán quá dày có thể giữ bớt khí nóng về đêm.', 'People in the sun: market 15, car park 25, bus stop 90, park 45. Leave room for the wind when planting: in a narrow street, a very dense canopy can hold some hot air at night.'),
            { svg: figPlaces, alt: q('Chợ: 300 người, 95% có bóng. Bãi xe: 25 người, 0%. Trạm buýt: 90 người, 0%. Công viên: 150 người, 70%.', 'Market: 300 people, 95% in shade. Car park: 25 people, 0%. Bus stop: 90 people, 0%. Park: 150 people, 70%.') }),
          mc('b8hn-p6', 'find-error',
            q('Dự báo (giả sử): hôm nay cao nhất 38 °C, đêm 26 °C. Ngày mai cao nhất 36 °C, đêm 30 °C. Nam nói: “Mai mát hơn, bà sống một mình cũng đỡ mệt, khỏi cần sang thăm.” Nam bỏ sót điều gì?', 'Forecast (assumed): today a high of 38 °C, 26 °C at night. Tomorrow a high of 36 °C, 30 °C at night. Nam says: “Tomorrow is cooler, so Grandma, living alone, will feel better. No need to visit.” What did Nam miss?'), [
              [q('Người già chịu nóng giỏi hơn người trẻ', 'Old people stand heat better than the young'), q('Nếu thế thì bà đâu cần ai sang thăm. Con xem lại ai dễ kiệt sức vì nóng.', 'If so, nobody would need to visit her. Check again who is worn out by heat most easily.')],
              [q('Đêm mai lại nóng hơn đêm nay tới những 4 độ', 'Tomorrow night is hotter, by 4 degrees'), q('Nam chỉ nhìn số ban ngày. Đêm 30 °C thì bà khó ngủ, khó hồi sức.', 'Nam looked only at the daytime number. At 30 °C at night, Grandma can hardly sleep and recover.'), true],
              [q('Trưa mai thật ra còn nóng hơn trưa nay', 'Tomorrow noon is in fact hotter than today'), q('Con đọc lại hai số cao nhất trong dự báo.', 'Read the two highs in the forecast again.')],
              [q('Dự báo chỉ dùng cho vùng quê, không cho phố', 'Forecasts are for villages, not for cities'), q('Dự báo có cả cho thành phố. Nam đọc đúng số, nhưng đã đọc hết các số chưa?', 'There are forecasts for cities too. Nam read the numbers right, but did Nam read them all?')]
            ], q('Tối mai là lúc bà cần người ghé qua: rót nước, đưa bà sang phòng mát, xem bà có tỉnh táo không. Nhà có em bé bú mẹ hoàn toàn thì đừng tự cho uống nước, hãy hỏi y tế.', 'Tomorrow evening is when Grandma needs a visitor: pour her water, help her to a cooler room, check she is alert. For a baby fed only on breast milk, do not give water on your own; ask a health worker.'))
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để làm sân bóng đỡ nóng, hỏi cho ra một lời quảng cáo và lên kế hoạch cho con ngõ.', 'Use what you have learned to make a court less hot, question an advert and plan for a lane.'),
        mission: q('Một tối quang mây, con cùng người lớn đi bộ qua ba chỗ: đường nhựa, chỗ sát tường bê tông, bãi cỏ hay công viên. Ghi giờ và chỗ nào thấy nóng, chỗ nào mát. Nhà có nhiệt kế phòng thì đo ở cùng độ cao.', 'On a clear evening, walk with an adult past three spots: an asphalt road, a concrete wall, and grass or a park. Note the time and which feels hot or cool. If you have a room thermometer, measure at the same height.'),
        questions: [
          mc('b8hn-a1', 'real-world',
            q('Đội bóng tập lúc 20 giờ trên sân bê tông ngoài trời. Nắng tắt đã lâu mà sân vẫn hầm hập. Đội chỉ làm được một việc. Việc nào giúp giờ tập đỡ nóng nhất?', 'A team trains at 20:00 on an open concrete court. The Sun set long ago, yet the court is still stuffy. They can do only one thing. Which makes training time coolest?'), [
              [q('Căng lưới che sân từ lúc tắt nắng tới khuya', 'Put a shade net over the court from sunset till late'), q('Lúc ấy nắng đã hết. Sân nóng lên từ khi nào trong ngày?', 'By then there is no sun left. At what time of day did the court heat up?')],
              [q('Sơn mặt sân thành màu đen cho nhanh khô ráo', 'Paint the court black so that it dries faster'), q('Mặt màu sẫm thì hút nắng nhiều hơn hay ít hơn?', 'Does a dark surface take in more sunlight or less?')],
              [q('Đổ thêm một lớp bê tông cho nền sân dày hơn', 'Pour another layer to make the concrete thicker'), q('Nền dày thêm thì cất được nhiều nhiệt hơn hay ít hơn?', 'Can a thicker slab store more heat or less?')],
              [q('Căng lưới che sân từ sáng cho tới lúc tắt nắng', 'Put a shade net over the court from morning to sunset'), q('Ban ngày sân ít nhận nắng thì tối chẳng còn nhiều nhiệt để nhả.', 'With less sun by day, the court has less heat to give back in the evening.'), true]
            ], q('Muốn buổi tối mát, phải lo từ ban ngày. Nắng tắt rồi thì nên cuốn lưới lại cho sân thoáng gió.', 'For a cool evening, start in the daytime. Once the Sun is down, roll the net back so the court gets the breeze.')),
          mc('b8hn-a2', 'real-world',
            q('Quảng cáo ghi: “Sơn mái trắng, mát hơn 15 độ!” Bố mẹ con muốn biết ngồi trong phòng sẽ mát thêm được bao nhiêu. Nên hỏi người bán câu nào trước?', 'An advert says: “White roof paint, 15 degrees cooler!” Your parents want to know how much cooler it will be to sit in the room. Which question should they ask the seller first?'), [
              [q('Con số 15 độ ấy đo ở mặt mái hay trong phòng?', 'Were those 15 degrees measured on the roof or in the room?'), q('Mặt mái và không khí trong phòng là hai chỗ đo khác hẳn nhau.', 'The roof surface and the air in the room are two very different places to measure.'), true],
              [q('Đã có bao nhiêu nhà trong phố mua loại sơn này?', 'How many homes in the street have bought this paint?'), q('Nhiều người mua có cho biết trong phòng mát thêm mấy độ không?', 'Does the number of buyers tell you how many degrees cooler the room gets?')],
              [q('Sơn trắng ấy đắt hơn sơn thường bao nhiêu tiền?', 'How much more does it cost than ordinary paint?'), q('Giá cũng cần hỏi. Nhưng nó có trả lời điều bố mẹ đang muốn biết không?', 'The price matters too. But does it answer what your parents want to know?')],
              [q('Sơn xong thì phải chờ mấy tiếng cho mái thật khô?', 'After painting, how many hours until the roof is dry?'), q('Câu này để tính giờ làm. Bố mẹ con đang cần con số nào?', 'That helps plan the work. Which number do your parents need?')]
            ], q('Mặt mái có thể mát đi rất nhiều, còn trong phòng thì ít hơn hẳn. Theo cơ quan môi trường Mỹ, nhà không máy lạnh có mái sáng thì lúc nóng nhất trong nhà mát hơn khoảng 1,2 tới 3,3 °C. Vẫn đáng làm.', 'The roof surface can get much cooler, the room far less so. The US environment agency reports that pale roofs lower the hottest indoor temperature by about 1.2 to 3.3 °C in homes without air conditioning. That is still worth doing.')),
          {
            id: 'b8hn-a3', type: 'open', kind: 'explain',
            prompt: q('Đang đợt nóng. Ngõ nhà con toàn bê tông, có hai cụ già sống một mình. Con góp ý cho tổ dân phố: tối nay làm gì, trong năm tới làm gì, và đo thế nào để biết có tác dụng?', 'It is a heatwave. Your lane is all concrete, and two old people live alone there. Advise the neighbours: what to do this evening, what to do over the next year, and how to measure whether it worked.'),
            points: [
              q('Tối nay: người lớn ghé hai cụ, mang nước, mời sang chỗ mát. Cụ nói lẫn thì gọi 115 ngay.', 'This evening: adults visit both with water and offer a cool place. If one is confused, call 115 at once.'),
              q('Trong năm: chọn một, hai việc và nói vì sao, như trồng cây, mái sáng, nền thấm nước.', 'Over the year: choose one or two and say why, such as trees, pale roofs, permeable ground.'),
              q('Đo trước và sau: cùng giờ, cùng độ cao, máy được che, thời tiết giống nhau.', 'Measure before and after: same hour, same height, device shaded, similar weather.')
            ],
            model: q('Tối nay, cô chú trong ngõ ghé hai cụ, mang nước và mời các cụ sang phòng mát. Cụ nào nói lẫn thì gọi 115 ngay, vừa chờ vừa lau mát. Trong năm, ngõ sơn mái sáng, trồng cây ở đoạn nắng nhất để ban ngày cất ít nhiệt hơn. Con đo lúc 14 giờ và 21 giờ, cao 1,5 m, trước và sau khi làm.', 'This evening, adults in the lane visit the two, bring water and invite them to a cool room. If one is confused, call 115 at once and cool them while waiting. Over the year, the lane paints roofs a pale colour and plants trees in the sunniest part, so less heat is stored by day. I measure at 2 p.m. and 9 p.m., 1.5 m high, before and after the work.'),
            explain: q('Một kế hoạch tốt có cả việc gấp lẫn việc lâu dài. Cây cần nhiều năm mới lớn, nên tối nay vẫn phải có người gõ cửa. Đo thêm một ngõ chưa sửa để so thì càng chắc.', 'A good plan has both urgent and long-term actions. Trees take years to grow, so tonight someone still has to knock on the door. Measuring an unchanged lane as well makes the result surer.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8hn-r1', front: q('Vì sao phố nguội chậm hơn làng sau khi Mặt Trời lặn?', 'Why does a city cool more slowly than a village after sunset?'), back: q('Nhựa đường, bê tông cất nhiều nhiệt ban ngày rồi nhả ra từ từ. Nhà cao sát nhau lại cản gió, giữ nhiệt.', 'Asphalt and concrete store much heat by day and release it slowly. Close tall buildings also block wind and trap heat.') },
          { id: 'b8hn-r2', front: q('Cây làm mát con phố bằng hai cách nào?', 'In which two ways do trees cool a street?'), back: q('Tán cây che nắng, và nước bay hơi từ lá lấy bớt nhiệt của không khí.', 'The crown gives shade, and water evaporating from the leaves takes heat from the air.') },
          { id: 'b8hn-r3', front: q('Máy lạnh làm mát phòng. Nhiệt đi đâu?', 'An air conditioner cools a room. Where does the heat go?'), back: q('Ra ngoài đường qua cục nóng, cộng thêm phần nhiệt từ điện máy dùng.', 'Out into the street through the outdoor unit, plus the heat from the electricity it uses.') },
          { id: 'b8hn-r4', front: q('Đảo nhiệt đô thị có phải là biến đổi khí hậu không?', 'Is an urban heat island the same as climate change?'), back: q('Không. Đảo nhiệt do cách xây phố và nhiệt thải tại chỗ. Biến đổi khí hậu do khí giữ nhiệt trên cả Trái Đất. Hai chuyện cộng vào nhau.', 'No. A heat island comes from how a city is built and its own waste heat. Climate change comes from heat-trapping gases over the whole Earth. The two add up.') },
          { id: 'b8hn-r5', front: q('Trời nóng, thấy một người rất nóng mà nói lẫn hay ngất thì làm gì?', 'It is hot and someone is very hot and confused, or faints. What do you do?'), back: q('Gọi người lớn và 115 ngay. Đưa vào chỗ mát, lau nước mát, quạt. Chỉ cho uống khi tỉnh hẳn.', 'Get an adult and call 115 at once. Move them somewhere cool, wipe with cool water, fan. Drinks only if fully awake.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
