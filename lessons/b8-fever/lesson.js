/* Lesson: b8-fever — Sốt: não nâng mức nhiệt, khác say nắng; đo nhiệt, chăm người sốt, dấu hiệu phải đi khám hay gọi 115 (KHTN 8, chương Sinh học cơ thể người). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; vài trang dài chỉ đọc phần đầu):
 * - Mức đặt ở vùng dưới đồi tăng thì mạch co, có khi run cơ; mức đặt hạ thì đổ mồ hôi, dãn mạch; nóng mà mức đặt không đổi thì không phải sốt: Merck Manual (2026-11), https://www.merckmanuals.com/professional/infectious-diseases/biology-of-infectious-disease/fever (đọc phần trích) ;
 *   bản cho người đọc phổ thông (2026-05), https://www.merckmanuals.com/home/infections/biology-of-infectious-disease/fever-in-adults (sốt quá 24 đến 48 giờ thì hỏi bác sĩ; cổ cứng, lú lẫn, khó thở là dấu hiệu nặng).
 * - Bạch cầu thả chất báo tin làm não nâng mức đặt; tăng 1 °C thì cơ thể dùng thêm khoảng 10 đến 12,5% năng lượng; bạch cầu hoạt động mạnh hơn, nhiều mầm bệnh sinh sôi kém đi; sờ tay hay nhầm: StatPearls, NCBI (2023-09-04), https://www.ncbi.nlm.nih.gov/books/NBK562334/ .
 * - Run cơ là để sinh nhiệt, hay có lúc bắt đầu nhiễm trùng: MedlinePlus (2025-01-01), https://medlineplus.gov/ency/article/003091.htm .
 * - Mặc mỏng, chăn mỏng, uống nhiều nước; không tắm lạnh, chườm đá, xoa cồn; khó gọi dậy, lú lẫn, khó thở, môi tím, cổ cứng, co giật thì gọi cấp cứu: MedlinePlus (2024-07-31), https://medlineplus.gov/ency/article/003090.htm .
 * - Co giật khi sốt: không nhét gì vào miệng, hết giật thì đặt nằm nghiêng: NHS (2026-11-26), https://www.nhs.uk/conditions/febrile-seizures/ .
 * - Từ 38 °C là sốt; dưới 3 tháng tuổi mà sốt thì đi khám ngay; đo giữa hõm nách, khép tay; không đắp nhiều chăn; không cho người dưới 16 tuổi uống aspirin: NHS (2024-01-03), https://www.nhs.uk/symptoms/fever-in-children/ . Rửa đầu nhiệt kế, tránh nhiệt kế thuỷ tinh: NHS (2026-10-19), https://www.nhs.uk/symptoms/fever-in-adults/ .
 * - Số đo ở nách thường thấp hơn ở miệng; chờ sau khi tắm nóng; rửa nhiệt kế trước và sau khi dùng: MedlinePlus (2026-01-14), https://medlineplus.gov/ency/article/003400.htm . Đo ở nách trên 37,2 °C đã tính là sốt ở trẻ em (003090.htm); Bệnh viện Nhi Trung ương lấy mốc trên 37,5 °C (2022, chỉ xem phần trích).
 * - Thuốc cảm cúm có thể cũng chứa paracetamol; lỡ dùng quá thì hỏi bác sĩ ngay: NHS (2025-10-02), https://www.nhs.uk/medicines/paracetamol-for-children/ .
 * - Say nắng: dấu hiệu, gọi cấp cứu, làm mát: NHS (2026-05-28), https://www.nhs.uk/conditions/heat-exhaustion-heatstroke/ ; thuốc hạ sốt không giúp mà còn có thể gây hại: MedlinePlus (2025-10-14), https://medlineplus.gov/ency/article/000056.htm .
 * - Sốt xuất huyết: dấu hiệu nặng hay tới sau khi hết sốt; tránh ibuprofen và aspirin vì tăng nguy cơ chảy máu: WHO (2025-08-21), https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue ; CDC (2026-12-08), https://www.cdc.gov/dengue/treatment/index.html ;
 *   giai đoạn nguy hiểm bắt đầu lúc hạ sốt, kéo dài 24 đến 48 giờ: CDC (2026-11-18), https://www.cdc.gov/dengue/hcp/clinical-signs/index.html .
 *   Bộ Y tế: ngày thứ 3 đến 7, khó chịu hơn dù đã hạ sốt thì khám lại ngay, không dùng aspirin, analgin, ibuprofen: hướng dẫn 2760/QĐ-BYT (2023-07-04), đọc qua bản trình bày trên trang TP Hải Phòng, https://cdn.haiphong.gov.vn/gov-hpg/SiteFolders/Root/6458/tintuc/2024/6/cap-nhat-chan-doan-va-dieu-tri-dhf-qd-2670-2023.pdf .
 *   Hướng dẫn mới 3848/QĐ-BYT ghi ngày thứ 3 đến 6: VietnamPlus (2026-12-12), https://www.vietnamplus.vn/bo-y-te-bo-sung-nhieu-noi-dung-moi-trong-dieu-tri-benh-sot-xuat-huyet-post1154187.amp . Bài chỉ nói “thường từ ngày thứ ba”.
 *   Tránh hai thuốc ấy tới khi loại trừ sốt xuất huyết: lời Cục Y tế dự phòng (2017), chỉ xem phần trích. Dấu hiệu đi viện: Báo Sức khoẻ và Đời sống (2026-11-07), https://suckhoedoisong.vn/sot-xuat-huyet-tang-manh-bac-si-canh-bao-thoi-diem-de-nguy-kich-nhat-169261107133430695.htm .
 * - Kháng sinh không diệt được virus: CDC (2026-12-16), https://www.cdc.gov/antibiotic-use/about/index.html .
 * Khác nhau giữa các nguồn: Bộ Y tế cho lau mát bằng nước ấm, NHS khuyên không lau; bài chỉ dạy điều cả hai cùng tránh (đá, cồn, ủ kín). NHS cho trẻ dùng ibuprofen, còn ở Việt Nam phải loại trừ sốt xuất huyết trước; bài dạy theo cách an toàn hơn.
 * Tên, chuyện và số đo của các bạn trong bài là giả sử. Bài không thay bác sĩ, không nêu lượng thuốc. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', PURPLE = '#6d28d9', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (°C|%|kcal|giờ|phút|ngày|tuổi|hours|days|minutes)/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function num(x, y, v, fill) { var s = v.toFixed(1); return S.t(x, y, s.replace('.', ','), s, { size: 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function no(x, y, r) { var k = r * 0.7; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#dc2626" stroke-width="6"/>' + path('M' + (x - k) + ',' + (y - k) + ' L' + (x + k) + ',' + (y + k), '#dc2626', 6); }
  function cross(x, y, k) { return path('M' + x + ',' + (y - 20 * k) + ' V' + (y + 20 * k) + ' M' + (x - 20 * k) + ',' + y + ' H' + (x + 20 * k), BLUE, 13 * k); }

  /* Thermometer, 36 to 41 °C to scale. Red column = body, purple marker = level set by the brain (left out when set is null). */
  function thermo(x, top, h, body, set) {
    function y(v) { return +(top + h - (v - 36) / 5 * h).toFixed(1); }
    var s = '<rect x="' + (x - 11) + '" y="' + top + '" width="22" height="' + (h + 12) + '" rx="11" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<rect class="body" data-v="' + body + '" x="' + (x - 6) + '" y="' + y(body) + '" width="12" height="' + +(top + h + 12 - y(body)).toFixed(1) + '" fill="#dc2626"/>' + dot(x, top + h + 20, 17, '#dc2626');
    if (set != null) s += '<path class="set" data-v="' + set + '" d="M' + (x - 15) + ',' + y(set) + ' H' + (x + 15) + ' M' + (x + 15) + ',' + y(set) + ' l15,-9 v18 Z" fill="' + PURPLE + '" stroke="' + PURPLE + '" stroke-width="4"/>';
    return s;
  }
  function virus(x, y, r, cls) {
    var s = '', i, a;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += 'M' + (x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1) + ' L' + (x + r * 1.5 * Math.cos(a)).toFixed(1) + ',' + (y + r * 1.5 * Math.sin(a)).toFixed(1) + ' '; }
    return path(s.trim(), '#15803d', 3) + dot(x, y, r, '#86efac', '#15803d', cls);
  }
  /* mood: cold (shiver marks), hot (sweat drops), ill (mouth down), calm */
  function face(x, y, k, mood) {
    var s = shape('M-46,92 Q-46,46 0,46 Q46,46 46,92 Z', '#bfdbfe') + '<circle cx="0" cy="8" r="34" fill="' + (mood === 'cold' ? '#f7e3cf' : mood === 'hot' ? '#fdba9a' : '#f5c9a3') + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<path d="M-34,4 Q-36,-32 0,-32 Q36,-32 34,4 Q0,-14 -34,4 Z" fill="#292524"/>' + dot(-12, 10, 3, INK, INK) + dot(12, 10, 3, INK, INK);
    s += mood === 'cold' ? path('M-12,26 l5,-4 l5,4 l5,-4 l5,4 l5,-4', INK, 2.5) + path('M-50,-10 l-7,8 l7,8 l-7,8 M50,-10 l7,8 l-7,8 l7,8', BLUE, 3.5) : mood === 'ill' ? path('M-9,32 Q0,27 9,32', INK, 3) : path('M-9,' + (mood === 'hot' ? 25 : 22) + ' Q0,' + (mood === 'hot' ? 21 : 29) + ' 9,' + (mood === 'hot' ? 25 : 22), INK, 3);
    if (mood === 'hot') s += [[-44, 2], [44, 0], [-50, 30], [50, 28]].map(function (p) { return shape('M' + p[0] + ',' + p[1] + ' q7,11 0,15 q-7,-4 0,-15 Z', '#38bdf8', '#0369a1', 1.5); }).join('');
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + s + '</g>';
  }
  function brain(x, y) { return shape('M' + (x - 40) + ',' + (y + 14) + ' Q' + (x - 58) + ',' + (y - 8) + ' ' + (x - 36) + ',' + (y - 24) + ' Q' + (x - 22) + ',' + (y - 44) + ' ' + x + ',' + (y - 34) + ' Q' + (x + 26) + ',' + (y - 44) + ' ' + (x + 38) + ',' + (y - 22) + ' Q' + (x + 58) + ',' + (y - 6) + ' ' + (x + 40) + ',' + (y + 14) + ' Q' + (x + 20) + ',' + (y + 28) + ' ' + (x + 6) + ',' + (y + 20) + ' L' + (x + 4) + ',' + (y + 38) + ' H' + (x - 10) + ' L' + (x - 10) + ',' + (y + 20) + ' Q' + (x - 28) + ',' + (y + 26) + ' ' + (x - 40) + ',' + (y + 14) + ' Z', '#fbcfe8', '#9d174d', 3) + path('M' + (x - 28) + ',' + (y - 6) + ' q12,-14 24,0 M' + (x + 6) + ',' + (y - 14) + ' q14,-8 24,6', '#9d174d', 2.5) + dot(x, y + 8, 8, PURPLE, PURPLE); }
  function sun(x, y) { var s = '', i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += 'M' + (x + 27 * Math.cos(a)).toFixed(1) + ',' + (y + 27 * Math.sin(a)).toFixed(1) + ' L' + (x + 37 * Math.cos(a)).toFixed(1) + ',' + (y + 37 * Math.sin(a)).toFixed(1) + ' '; } return path(s.trim(), '#d97706', 4) + dot(x, y, 20, '#fbbf24', '#d97706'); }
  function glass(x, y) { return shape('M' + (x - 22) + ',' + (y - 34) + ' H' + (x + 22) + ' L' + (x + 16) + ',' + (y + 34) + ' H' + (x - 16) + ' Z', '#ffffff') + '<path d="M' + (x - 19) + ',' + (y - 14) + ' H' + (x + 19) + ' L' + (x + 15) + ',' + (y + 31) + ' H' + (x - 15) + ' Z" fill="#7dd3fc"/>'; }
  function stick(x, y) { return shape('M' + (x - 62) + ',' + (y - 4) + ' H' + (x - 30) + ' L' + (x - 18) + ',' + (y - 15) + ' H' + (x + 48) + ' Q' + (x + 60) + ',' + (y - 15) + ' ' + (x + 60) + ',' + y + ' Q' + (x + 60) + ',' + (y + 15) + ' ' + (x + 48) + ',' + (y + 15) + ' H' + (x - 18) + ' L' + (x - 30) + ',' + (y + 4) + ' H' + (x - 62) + ' Z', '#e0f2fe') + '<rect x="' + (x - 6) + '" y="' + (y - 9) + '" width="38" height="18" rx="3" fill="#a7f3d0" stroke="' + LINE + '" stroke-width="2"/>' + path('M' + (x + 1) + ',' + y + ' h5 m5,0 h5 m5,0 h5', INK, 3); }
  function bottle(x, y, fill) { return '<rect x="' + (x - 12) + '" y="' + (y - 44) + '" width="24" height="16" rx="3" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect x="' + (x - 24) + '" y="' + (y - 28) + '" width="48" height="66" rx="8" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2.5"/><rect x="' + (x - 18) + '" y="' + (y - 14) + '" width="36" height="34" fill="#ffffff" stroke="' + LINE + '" stroke-width="1.5"/>' + path('M' + (x - 11) + ',' + (y - 5) + ' h22 M' + (x - 11) + ',' + (y + 3) + ' h22 M' + (x - 11) + ',' + (y + 11) + ' h14', '#64748b', 2.5); }
  function ice(x, y) { return shape('M' + (x - 24) + ',' + (y - 10) + ' l24,-12 l24,12 v26 l-24,12 l-24,-12 Z', '#bae6fd', '#0369a1') + path('M' + (x - 24) + ',' + (y - 10) + ' l24,12 l24,-12 M' + x + ',' + (y + 2) + ' v26', '#0369a1', 2.5); }
  function mosquito(x, y) { return path('M' + (x - 8) + ',' + (y + 8) + ' l-14,24 M' + (x + 2) + ',' + (y + 10) + ' l0,26 M' + (x + 12) + ',' + (y + 8) + ' l16,22 M' + (x - 24) + ',' + (y - 4) + ' l-20,16', INK, 3) + '<ellipse cx="' + (x + 12) + '" cy="' + (y - 20) + '" rx="28" ry="9" fill="#e0f2fe" stroke="' + LINE + '" stroke-width="2"/><ellipse cx="' + (x + 16) + '" cy="' + (y + 2) + '" rx="34" ry="9" fill="#475569" stroke="' + INK + '" stroke-width="2"/>' + path('M' + (x + 4) + ',' + (y - 5) + ' v14 M' + (x + 18) + ',' + (y - 6) + ' v16 M' + (x + 32) + ',' + (y - 5) + ' v14', '#ffffff', 3) + dot(x - 22, y - 3, 9, '#475569', INK); }
  function pills(x, y) { return '<rect x="' + (x - 30) + '" y="' + (y - 20) + '" width="60" height="40" rx="6" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2.5"/>' + [-16, 0, 16].map(function (d) { return dot(x + d, y - 8, 5, '#ffffff') + dot(x + d, y + 9, 5, '#ffffff'); }).join(''); }

  var bed = '<rect x="24" y="118" width="230" height="22" rx="6" fill="#a16207" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M34,140 V158 M244,140 V158', LINE, 6) + '<rect x="30" y="92" width="62" height="26" rx="12" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' +
    '<circle cx="78" cy="80" r="26" fill="#fdba9a" stroke="' + LINE + '" stroke-width="2.5"/><path d="M53,86 Q46,54 76,54 Q90,54 96,62 Q70,62 53,86 Z" fill="#292524"/>' + dot(84, 78, 3, INK, INK) + path('M82,94 l4,-4 l4,4 l4,-4', INK, 2.5) + shape('M98,118 Q100,72 140,74 Q172,64 206,78 Q250,84 250,118 Z', '#93c5fd') + path('M120,56 l-6,7 l6,7 M150,50 l-6,7 l6,7 M180,50 l-6,7 l6,7', BLUE, 3.5);
  var figHook = card(bed + thermo(318, 22, 100, 38.9, null) + num(318, 184, 38.9, RED) + lab(136, 184, 'An kêu rét', 'An feels cold', BLUE), 218);
  var figBrain = card(brain(104, 76) + S.arrow(160, 84, 232, 84, PURPLE) + thermo(290, 22, 92, 37, 37) + lab(104, 162, 'mức đặt', 'set level', PURPLE) + same(290, 180, '37 °C', PURPLE), 200);
  var figSignal = card(virus(48, 48, 13) + virus(44, 98, 13) + '<circle cx="118" cy="76" r="34" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' + dot(110, 72, 11, '#a78bfa', PURPLE) + dot(128, 82, 10, '#a78bfa', PURPLE) + [168, 188, 208].map(function (x) { return dot(x, 76, 6, '#fb923c', '#c2410c', 'msg'); }).join('') + brain(280, 72) + S.arrow(364, 108, 364, 30, PURPLE) +
    lab(104, 150, 'bạch cầu', 'white cell') + lab(290, 150, 'nâng mức đặt', 'level goes up', PURPLE), 186);
  var figShiver = card(face(90, 48, 1, 'cold') + thermo(276, 20, 104, 37.4, 39) + lab(90, 174, 'run, rét', 'shivering', BLUE) + lab(276, 184, 'thấp hơn mức đặt', 'below the level'), 218);
  function germs(list) { return list.map(function (p) { return virus(p[0], p[1], 8, 'germ'); }).join(''); }
  var figFight = card('<rect x="20" y="16" width="168" height="112" rx="16" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="2.5"/><rect x="212" y="16" width="168" height="112" rx="16" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' + germs([[48, 42], [88, 38], [128, 44], [164, 40], [52, 78], [94, 74], [138, 80], [70, 108], [112, 108], [160, 110]]) + germs([[242, 44], [300, 104], [352, 48]]) +
    lab(104, 162, 'lúc thường', 'usual level') + lab(296, 162, 'khi sốt', 'in a fever', RED), 198);
  var figSweat = card(face(84, 48, 1, 'hot') + thermo(276, 20, 104, 38.8, 37) + lab(84, 174, 'đổ mồ hôi', 'sweats', BLUE) + lab(276, 184, 'cao hơn mức đặt', 'above the level'), 218);
  var figHeat = card(sun(50, 52) + S.arrow(92, 62, 138, 78, '#d97706') + S.arrow(82, 90, 134, 104, '#d97706') + face(190, 56, 0.95, 'hot') + thermo(316, 20, 104, 40.4, 37) + lab(130, 190, 'nhiệt dồn vào', 'heat pours in', '#92400e') + lab(310, 190, 'vẫn 37 °C', 'still 37 °C', PURPLE), 224);
  var note = '<rect x="240" y="20" width="122" height="98" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M254,44 H348 M254,68 H348 M254,92 H348', '#94a3b8', 4) + path('M286,30 V108 M318,30 V108', '#cbd5e1', 2);
  var figMeasure = card(stick(106, 70) + S.arrow(184, 70, 224, 70, LINE) + note + lab(100, 146, 'đo', 'measure') + lab(301, 146, 'ghi lại', 'write it down'), 182);
  var figCare = card(glass(64, 66) + shape('M120,96 Q124,52 170,56 Q214,44 238,64 Q250,74 246,96 Z', '#bfdbfe') + path('M136,82 q14,-14 28,0 q14,14 28,0 q14,-14 28,0', '#60a5fa', 3) + ice(326, 64) + no(326, 66, 42) + lab(64, 144, 'nước', 'water', GREEN) + lab(180, 144, 'chăn mỏng', 'thin blanket', GREEN) + lab(325, 144, 'đá, cồn', 'ice, alcohol', RED), 180);
  var figMed = card(bottle(116, 66, '#fef3c7') + '<circle cx="136" cy="74" r="26" fill="none" stroke="' + INK + '" stroke-width="5"/>' + path('M155,93 L176,114', INK, 8) + face(288, 44, 0.85, 'calm') + lab(116, 152, 'đọc nhãn', 'read the label') + lab(288, 152, 'người lớn', 'an adult'), 188);
  var figNoAsp = card(mosquito(78, 62) + pills(210, 66) + pills(322, 66) + no(210, 66, 40) + no(322, 66, 40) + lab(74, 142, 'muỗi vằn', 'mosquito') + lab(268, 142, 'aspirin, ibuprofen', 'no aspirin, ibuprofen', RED), 178);
  /* Fever curve for the chain: days 1 to 5, no numbers on it; the dangerous stretch is shaded where the fever falls. */
  var figDrop = card('<rect x="222" y="18" width="104" height="106" fill="#fee2e2"/>' + path('M50,18 V124 H372', LINE, 3) + path('M62,40 L112,34 L162,44 L212,36 L262,96 L312,102 L362,104', RED, 5) + shape('M274,34 l19,33 h-38 Z', '#fde047', '#a16207', 3) + path('M274,46 v9 M274,61 v1', INK, 4) + lab(130, 156, 'đang sốt', 'fever', RED) + lab(286, 156, 'vừa hạ sốt', 'fever drops', INK), 192);
  var figDoctor = card(face(98, 44, 0.9, 'ill') + shape('M95,56 q5,7 0,10 q-5,-3 0,-10 Z', '#dc2626', '#7f1d1d', 2) + S.arrow(158, 70, 208, 70, LINE) + '<rect x="226" y="28" width="124" height="90" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + cross(288, 73, 1.4) + lab(106, 156, 'dấu hiệu nặng', 'danger signs', RED) + lab(288, 156, 'đi khám', 'see a doctor', BLUE), 192);
  var figSummary = card(lab(104, 34, 'sốt', 'fever', RED) + thermo(104, 70, 92, 38.4, 39.2) + lab(104, 224, 'mức đặt tăng', 'level goes up', PURPLE) + lab(296, 34, 'say nắng', 'heatstroke', '#92400e') + thermo(296, 70, 92, 40.4, 37) + lab(296, 224, 'mức như cũ', 'level stays', PURPLE) + path('M200,24 V244 M20,266 H380', '#94a3b8', 2) +
    glass(64, 316) + stick(196, 316) + cross(332, 316, 1.4) + lab(64, 384, 'uống', 'drink', GREEN) + lab(190, 384, 'đo, ghi', 'measure') + lab(320, 384, 'canh chừng', 'keep watch', BLUE), 420);

  function row(y) { return path('M14,' + y + ' H386', '#cbd5e1', 2); }
  function cells(y, h, vi, en, v) { return lab(64, y, h + ' giờ', h + ':00') + lab(190, y, vi, en) + num(326, y, v); }
  var figLog = card('<rect x="14" y="10" width="372" height="226" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + lab(64, 36, 'lúc', 'time', BLUE) + lab(190, 36, 'nơi đo', 'place', BLUE) + same(326, 36, '°C', BLUE) + row(66) + cells(92, 8, 'nách', 'armpit', 38.1) + row(122) + cells(148, 12, 'miệng', 'mouth', 38.7) + row(178) + cells(204, 16, 'nách', 'armpit', 38.5), 248);
  var figThree = card([['X', 37], ['Y', 38.2], ['Z', 39.4]].map(function (p, i) { var x = 74 + 126 * i; return same(x, 34, p[0], INK, 26) + thermo(x, 52, 110, 38.2, p[1]) + num(x, 226, 38.2, RED); }).join(''), 258);
  function box(y, vi, en, vi2, en2) { return '<rect x="12" y="' + y + '" width="376" height="112" rx="10" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + lab(200, y + 29, vi, en, BLUE) + lab(200, y + 79, vi2, en2); }
  var figLabels = card(box(10, 'Hộp A: hạ sốt', 'Box A: fever', 'có paracetamol', 'has paracetamol') + box(132, 'Hộp B: cảm cúm', 'Box B: cold and flu', 'có paracetamol, vitamin C', 'has paracetamol, vitamin C'), 254);
  var DAYS = [39.4, 39.2, 39.5, 37.3];
  function dx(i) { return 82 + 90 * i; } function dy(v) { return +(176 - (v - 37) * 44).toFixed(1); }
  var figDays = card(path('M36,24 V196 H384', LINE, 3) + path('M' + DAYS.map(function (v, i) { return dx(i) + ',' + dy(v); }).join(' L'), RED, 4) + DAYS.map(function (v, i) { return '<circle class="day" data-v="' + v + '" cx="' + dx(i) + '" cy="' + dy(v) + '" r="6" fill="' + RED + '"/>' + num(i === 3 ? 302 : dx(i), i === 3 ? 164 : dy(v) - 36, v); }).join('') + DAYS.map(function (v, i) { return S.t(dx(i), 224, 'ngày ' + (i + 1), 'day ' + (i + 1), { size: 22, weight: 700, fill: INK }); }).join(''), 260);

  var altShiver = q('Một bạn đang run. Trên nhiệt kế, cột đỏ của cơ thể nằm thấp hơn mức đặt.', 'A child shivers. On the thermometer the red column of the body is below the set level.');
  var altSweat = q('Một bạn đổ mồ hôi. Cột đỏ của cơ thể nằm cao hơn mức đặt.', 'A child sweats. The red column of the body is above the set level.');
  var altHeat = q('Nắng dồn nhiệt vào một bạn. Cơ thể rất nóng, mức đặt vẫn ở 37 độ.', 'The Sun pours heat into a child. The body is very hot while the set level stays at 37 degrees.');
  var altCare = q('Cốc nước, chăn mỏng, và viên đá bị gạch chéo.', 'A glass of water, a thin blanket, and a crossed-out ice cube.');
  var altMed = q('Kính lúp soi nhãn chai thuốc, bên cạnh là một người lớn.', 'A magnifying glass over a medicine label, next to an adult.');
  var altDrop = q('Đường nhiệt độ cao mấy ngày rồi tụt xuống. Đoạn vừa tụt được tô đỏ, có dấu cảnh báo.', 'A temperature line stays high for days, then falls. The stretch where it falls is shaded with a warning sign.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-fever',
    version: 1,
    minutes: 30,
    summary: q('Vì sao đang sốt mà lại thấy rét? Con hiểu não đặt lại mức nhiệt ra sao, chăm người sốt thế nào và lúc nào phải nhờ bác sĩ.', 'Why do you feel cold when you have a fever? See how the brain resets the level, how to care for someone, and when a doctor is needed.'),
    terms: [q('sốt', 'fever'), q('thân nhiệt', 'body temperature'), q('mức đặt', 'set level (set point)'), q('run cơ', 'shivering'), q('say nắng', 'heatstroke'), q('nhiệt kế điện tử', 'digital thermometer'), q('sốt xuất huyết', 'dengue'), q('dấu hiệu cảnh báo', 'warning sign')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh Viện Nhi Đồng 1', verified: '2026-12-26', title: q('Trẻ bị sốt: chăm sóc trẻ bệnh tại nhà', 'Caring for a child with fever at home (Vietnamese)'), url: 'https://www.youtube.com/watch?v=BgARez-7NHU' },
      { kind: 'video', lang: 'vi', source: 'Báo Sức khỏe & Đời sống', verified: '2026-12-26', title: q('Giai đoạn nguy hiểm nhất của bệnh sốt xuất huyết', 'The most dangerous stage of dengue (Vietnamese)'), url: 'https://www.youtube.com/watch?v=KGp-QtT7YdM' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Vì sao khi ốm con bị sốt? (tiếng Anh)', 'Why do you get a fever when you’re sick?'), url: 'https://www.youtube.com/watch?v=jRvxnpfCDSo' }
    ],
    steps: {
      hook: {
        scenario: q('Tối nay An bị cúm. Sờ vào người An nóng hầm hập, nhiệt kế chỉ 38,9 °C. Vậy mà An run cầm cập, kêu rét và đòi thêm chăn.', 'An has the flu tonight. An’s skin feels burning hot and the thermometer shows 38.9 °C. Yet An is shivering, feels cold and wants another blanket.'),
        prompt: q('Người nóng như thế, sao An lại thấy rét?', 'With a body that hot, why does An feel cold?'),
        figure: { svg: figHook, alt: q('An nằm run trong chăn. Nhiệt kế chỉ 38,9 độ.', 'An shivers under a blanket. The thermometer shows 38.9 degrees.') },
        options: [
          { text: q('Nhiệt thoát hết ra ngoài nên bên trong lạnh', 'All the heat has escaped, so the inside is cold') },
          { text: q('Nhiệt kế đo sai, thật ra An đang lạnh', 'The thermometer is wrong and An is really cold') },
          { text: q('Não An đang muốn cơ thể nóng hơn nữa', 'An’s brain wants the body to be even hotter') }
        ],
        answer: 2,
        reveal: q('Nhiệt kế đúng, An nóng lên thật. Nhưng não An vừa chọn một mức nhiệt cao hơn lúc khoẻ. So với mức mới ấy, cơ thể An vẫn còn lạnh. Vì sao não lại làm thế khi có virus?', 'The thermometer is right: An really is getting hotter. But An’s brain has just picked a higher temperature than usual. Compared with that, the body is still cold. Why would the brain do this when a virus arrives?')
      },
      explore: {
        intro: q('Mức đặt là nhiệt độ mà não muốn cơ thể giữ. Các ca dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả, mỗi câu chỉ tính lần đoán đầu.', 'The set level is the temperature the brain wants the body to keep. The cases below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-fever/fever-lab',
        tasks: [
          { id: 'b8fv-t1', auto: true, text: q('Mở Cơ thể sẽ làm gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What will the body do? Get 4 cases right on the first guess.') },
          { id: 'b8fv-t2', auto: true, text: q('Mở Chăm bạn đang sốt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Caring for a friend. Get 4 cases right on the first guess.') },
          { id: 'b8fv-t3', auto: false, text: q('Hỏi bố mẹ: nhiệt kế nhà mình để ở đâu, là loại nào? Nhìn thấy rồi thì đánh dấu.', 'Ask your parents where the thermometer is kept and which kind it is. Tick once you have seen it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cơ thể tự tăng nhiệt', 'The body turns up its own heat'),
            items: [
              { svg: figBrain, alt: q('Bộ não chỉ tới một nhiệt kế, mức đặt ở 37 độ.', 'A brain pointing to a thermometer with the set level at 37 degrees.'), text: q('Trong não có nơi giữ nhiệt cho cơ thể, giống nút chỉnh của máy điều hoà. Lúc khoẻ, mức đặt quanh 37 °C.', 'One part of the brain controls body heat, like the dial of an air conditioner. In health it is set at about 37 °C.') },
              { svg: figSignal, alt: q('Virus gặp bạch cầu. Bạch cầu thả chất báo tin đi tới não, mũi tên ở não chỉ lên.', 'Viruses meet a white blood cell. It sends messengers to the brain, and an arrow there points up.'), text: q('Gặp mầm bệnh, bạch cầu thả ra chất báo tin. Tin theo máu tới não và não nâng mức đặt lên.', 'When white blood cells meet germs, they release messengers. These reach the brain in the blood, and the brain raises the level.') },
              { svg: figShiver, alt: altShiver, text: q('Cơ thể lúc này thấp hơn mức mới. Mạch dưới da co lại, cơ run để sinh nhiệt, nên con thấy rét.', 'The body is now below the new level. Vessels in the skin narrow and muscles shiver to make heat, so you feel cold.') },
              { svg: figFight, alt: q('Hai ô mầm bệnh. Lúc thường có mười mầm bệnh, khi sốt chỉ còn ba.', 'Two boxes of germs. At the usual level there are ten, in a fever only three.'), text: q('Nóng hơn thì nhiều mầm bệnh khó sinh sôi, còn bạch cầu làm việc mạnh hơn. Sốt là một cách chống bệnh.', 'In more heat many germs multiply poorly, while white blood cells work harder. Fever is one way to fight illness.') },
              { svg: figSweat, alt: altSweat, text: q('Bệnh lui, mức đặt hạ xuống. Cơ thể thành ra nóng hơn mức ấy nên đổ mồ hôi để toả bớt nhiệt.', 'As the illness fades, the level drops. The body is now hotter than that level, so it sweats to lose heat.') },
              { svg: figHeat, alt: altHeat, text: q('Say nắng thì khác hẳn. Não không nâng mức đặt. Nhiệt dồn vào người nhiều quá, cơ thể toả không kịp.', 'Heatstroke is quite different. The brain does not raise the level. Too much heat pours in and the body cannot lose it fast enough.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Sốt là một căn bệnh? Không. Sốt cho biết cơ thể đang chống lại một thứ gì đó, thường là mầm bệnh. Cần tìm xem đó là gì.', 'Is fever an illness? No. It tells you the body is fighting something, usually germs. What matters is finding out what.') },
          { type: 'check', question: mc('b8fv-c1', 'predict',
            q('Hai bạn bị cúm, cùng đo được 38,5 °C. Bình run lập cập, trùm kín chăn. Chi đạp chăn ra, mồ hôi ướt áo. Lát nữa nhiệt độ hai bạn thay đổi thế nào?', 'Two pupils have the flu and both measure 38.5 °C. Binh shivers and pulls the blanket up. Chi kicks it off, shirt wet with sweat. What will probably happen to their temperatures next?'), [
              [q('Bình hạ xuống, Chi tăng lên', 'Binh’s falls, Chi’s rises'), q('Run cơ làm ra nhiệt hay lấy bớt nhiệt đi? Con xem lại hình bạn đang run.', 'Does shivering make heat or take it away? Look again at the picture of the shivering child.')],
              [q('Bình tăng lên, Chi hạ xuống', 'Binh’s rises, Chi’s falls'), q('Một bạn đang sinh thêm nhiệt, bạn kia đang toả nhiệt.', 'One body is making heat, the other is losing it.'), true],
              [q('Cả hai cùng tăng lên thêm nữa', 'Both will go up even further'), q('Chi đang đổ mồ hôi. Mồ hôi bay hơi thì mang gì đi?', 'Chi is sweating. What does sweat carry away as it dries?')],
              [q('Cả hai giữ yên vì cùng bệnh', 'Both stay, as they are both ill'), q('Cùng bệnh, cùng số đo, nhưng cơ thể hai bạn đang làm việc giống nhau không?', 'Same illness, same number, but are the two bodies doing the same thing?')]
            ], q('Một số đo chỉ cho biết lúc này nóng bao nhiêu. Nhìn thêm bạn ấy đang run hay đổ mồ hôi, con đoán được nhiệt độ sắp đi về đâu.', 'One reading only tells how hot someone is now. Seeing whether they shiver or sweat helps you guess where the temperature is heading.')) },
          { type: 'callout', kind: 'warning', text: q('Say nắng: người rất nóng, nói lẫn, co giật hoặc ngất. Gọi 115 ngay, đưa vào chỗ mát, vẩy nước mát và quạt trong lúc chờ.', 'Heatstroke: very hot, confused, having a fit or fainting. Call 115 at once, move the person somewhere cool, wet with cool water and fan while waiting.') },
          {
            type: 'chain',
            title: q('Đo, chăm và canh chừng', 'Measure, care and keep watch'),
            items: [
              { svg: figMeasure, alt: q('Nhiệt kế điện tử, mũi tên chỉ tới tờ giấy kẻ bảng.', 'A digital thermometer, with an arrow to a sheet with a table.'), text: q('Sờ trán hay nhầm, con dùng nhiệt kế điện tử. Từ 38 °C là sốt. Ghi lại số, giờ và nơi đo.', 'Touching the forehead can mislead, so use a digital thermometer. From 38 °C it is a fever. Note the number, time and place.') },
              { svg: figCare, alt: altCare, text: q('Người sốt cần nghỉ, uống nhiều nước, mặc đồ mỏng, đắp chăn mỏng. Đừng ủ kín, chườm đá hay xoa cồn.', 'Someone with a fever needs rest, plenty to drink, light clothes and a thin blanket. No bundling up, ice or alcohol rubs.') },
              { svg: figMed, alt: altMed, text: q('Thuốc hạ sốt phải do người lớn đưa, theo đúng nhãn hoặc lời bác sĩ. Uống thêm thuốc khác thì đọc nhãn cả hai.', 'Fever medicine must come from an adult who follows the label or a doctor. Before adding another medicine, read both labels.') },
              { svg: figNoAsp, alt: q('Con muỗi vằn và hai vỉ thuốc bị gạch chéo.', 'A striped mosquito and two crossed-out packs of pills.'), text: q('Trẻ em không uống aspirin. Chưa loại trừ sốt xuất huyết thì cũng tránh ibuprofen, vì hai thuốc này làm dễ chảy máu.', 'Children must not take aspirin. Until a doctor rules out dengue, avoid ibuprofen too: both make bleeding more likely.') },
              { svg: figDrop, alt: altDrop, text: q('Sốt xuất huyết có thể trở nặng đúng lúc vừa hạ sốt, thường từ ngày thứ ba. Vì vậy vẫn phải canh chừng.', 'Dengue can turn severe just as the fever drops, often from day three on. So you still need to keep watch.') },
              { svg: figDoctor, alt: q('Một bạn bị chảy máu mũi, mũi tên chỉ tới bệnh viện.', 'A child with a nosebleed and an arrow to a hospital.'), text: q('Đi khám ngay khi đau bụng nhiều, nôn liên tục, chảy máu, lừ đừ, tiểu ít. Sốt hai ngày chưa lui cũng đi khám.', 'See a doctor now for bad belly pain, constant vomiting, bleeding, listlessness or little urine. Also if fever lasts two days.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cứ sốt là uống kháng sinh? Không. Kháng sinh không phải thuốc hạ sốt và không diệt được virus. Chỉ uống khi bác sĩ kê.', 'Fever means antibiotics? No. They are not fever medicine and do not kill viruses. Take them only when a doctor prescribes them.') },
          { type: 'callout', kind: 'warning', text: q('Gọi 115 khi người sốt khó thở, môi tím tái, cứng cổ, nói lẫn, rất khó gọi dậy hoặc co giật.', 'Call 115 if someone with a fever struggles to breathe, has blue lips, a stiff neck, confusion or a fit, or is very hard to wake.') },
          { type: 'check', question: mc('b8fv-c2', 'real-world',
            q('Nam bị sốt, mẹ ghi sổ như hình. Xem sổ, câu nào chắc chắn đúng?', 'Nam has a fever and his mother keeps the record in the picture. Which statement is certainly true?'), [
              [q('Cùng đo ở nách, chiều nóng hơn sáng', 'By armpit, afternoon was hotter than morning'), q('Hai số ấy đo cùng một chỗ nên so được.', 'Those two were taken at the same place, so they can be compared.'), true],
              [q('Nam nóng nhất lúc 12 giờ, rồi đỡ dần', 'Nam was hottest at 12:00, then improved'), q('Con xem cột giữa: lần đo 12 giờ có gì khác hai lần kia?', 'Look at the middle column: what is different about the 12:00 reading?')],
              [q('Nhiệt kế hỏng vì ba lần ra ba số', 'The thermometer is broken: three numbers'), q('Thân nhiệt có đứng yên cả ngày không?', 'Does body temperature stay still all day?')],
              [q('Nam hết sốt từ trưa nên khỏi ghi nữa', 'The fever ended at noon, so stop noting'), q('Con so số cuối cùng với mốc 38 °C.', 'Compare the last number with 38 °C.')]
            ], q('Số đo ở nách thường thấp hơn ở miệng một chút. Trộn hai nơi đo thì dễ tưởng Nam đang đỡ. Muốn theo dõi, mỗi lần nên đo cùng một chỗ.', 'Armpit readings are usually a little lower than mouth readings. Mixing the two makes it look as if Nam is improving. To follow a fever, measure at the same place each time.'),
            { svg: figLog, alt: q('Sổ ghi nhiệt độ. 8 giờ, nách, 38,1. 12 giờ, miệng, 38,7. 16 giờ, nách, 38,5.', 'Temperature record. 8:00, armpit, 38.1. 12:00, mouth, 38.7. 16:00, armpit, 38.5.') }) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sốt: mức đặt tăng. Say nắng: mức đặt giữ yên mà cơ thể rất nóng. Bên dưới: uống nước, đo và ghi, canh dấu hiệu nặng.', 'Fever: the set level goes up. Heatstroke: the level stays while the body is very hot. Below: drink, measure and note, watch for danger signs.') },
        keyPoints: [
          { svg: figShiver, alt: altShiver, text: q('Sốt: não nâng mức đặt, cơ thể run để nóng lên.', 'Fever: the brain raises the level and the body shivers to warm up.') },
          { svg: figSweat, alt: altSweat, text: q('Mức đặt hạ xuống thì đổ mồ hôi.', 'When the level drops, you sweat.') },
          { svg: figHeat, alt: altHeat, text: q('Say nắng: mức đặt không đổi, gọi 115.', 'Heatstroke: the level has not changed. Call 115.') },
          { svg: figCare, alt: altCare, text: q('Uống nước, mặc mỏng, không ủ, không đá, không cồn.', 'Drink, dress lightly. No bundling, ice or alcohol.') },
          { svg: figMed, alt: altMed, text: q('Thuốc do người lớn đưa. Trẻ em không uống aspirin.', 'An adult gives medicine. No aspirin for children.') },
          { svg: figDrop, alt: altDrop, text: q('Sốt xuất huyết: vừa hạ sốt vẫn phải canh chừng.', 'Dengue: keep watching even as the fever drops.') }
        ],
        links: [
          { lesson: 'b8-homeostasis', note: q('Bài ấy cho con thấy cơ thể giữ mọi thứ quanh một mức. Bài này thêm một điều: khi có mầm bệnh, não tự dời mức ấy.', 'That lesson shows how the body keeps things near a level. This one adds that the brain itself can move the level when germs arrive.') },
          { lesson: 'b8-skin-temperature', note: q('Da co mạch, dãn mạch, đổ mồ hôi theo lệnh não. Khi sốt, não vẫn dùng những cách ấy nhưng theo mức đặt mới.', 'Skin vessels and sweat glands follow the brain. In a fever the brain uses the same tools with a new set level.') },
          { lesson: 'b6-viruses', note: q('Nhiều cơn sốt là do virus. Bài này nhắc lại vì sao kháng sinh không diệt được virus.', 'Many fevers come from viruses. That lesson shows why antibiotics cannot kill them.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8fv-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giữ mức nhiệt cao rất tốn sức. Giả sử lúc khoẻ, ở 37 °C, Tú nằm nghỉ dùng 60 kcal mỗi giờ. Cứ nóng thêm 1 °C thì dùng thêm 10% của 60 kcal. Khi sốt 39 °C, mỗi giờ Tú dùng bao nhiêu kcal?', 'Staying hot is hard work. Suppose that in health, at 37 °C, Tu uses 60 kcal per hour at rest. Each extra 1 °C adds 10% of 60 kcal. How many kcal per hour does Tu use at 39 °C?'),
            answer: 72, tolerance: 0, unit: { vi: 'kcal', en: 'kcal' },
            commonErrors: [
              { value: 66, feedback: q('Con mới tính cho một độ. Tú nóng hơn lúc khoẻ mấy độ?', 'That covers one degree only. How many degrees hotter than usual is Tu?') },
              { value: 12, feedback: q('Đó mới là phần dùng thêm. Lúc khoẻ Tú đã dùng bao nhiêu rồi?', 'That is only the extra part. How much does Tu already use in health?') }
            ],
            wrongFeedback: q('Con tìm xem Tú nóng thêm mấy độ, tính phần dùng thêm, rồi cộng với phần lúc khoẻ.', 'Find how many degrees were added, work out the extra energy, then add what Tu uses in health.'),
            explain: q('Nóng thêm 2 °C nên dùng thêm 20% của 60, tức là 12. Vậy 60 + 12 = 72 kcal. Cơ thể phải tự làm ra nhiệt ấy, nên người sốt mệt, tim đập nhanh và cần nghỉ.', 'Two extra degrees add 20% of 60, which is 12. So 60 + 12 = 72 kcal. The body has to make that heat itself, which is why people with a fever are tired, have a fast heartbeat and need rest.')
          },
          mc('b8fv-p2', 'connect',
            q('Ở bài Da và điều hoà thân nhiệt, con biết mạch dưới da co lại để giữ nhiệt. Ba bạn trong hình có cùng số đo. Vạch tím là mức đặt trong não. Lúc này bạn nào da tái vì mạch đang co?', 'In the lesson on skin you learned that skin vessels narrow to keep heat in. The three children in the picture have the same reading. The purple mark is the brain’s set level. Whose skin is pale now because the vessels are narrowing?'), [
              [q('Bạn X', 'Child X'), q('Cột đỏ của X đã cao hơn vạch tím. Cơ thể X cần giữ nhiệt hay toả nhiệt?', 'X’s red column is already above the purple mark. Does X’s body need to keep heat or lose it?')],
              [q('Bạn Y', 'Child Y'), q('Cột đỏ của Y ngang vạch tím. Có lí do gì để giữ thêm nhiệt không?', 'Y’s red column is level with the purple mark. Is there a reason to keep more heat?')],
              [q('Bạn Z', 'Child Z'), q('Cột đỏ còn thấp hơn vạch tím.', 'The red column is still below the purple mark.'), true],
              [q('Cả ba bạn', 'All three'), q('Số đo giống nhau, nhưng ba vạch tím có ở cùng một chỗ không?', 'The readings match, but are the three purple marks in the same place?')]
            ], q('Da không làm theo số đo, da làm theo khoảng cách giữa số đo và mức đặt. X đang đổ mồ hôi, Y giữ yên, còn Z co mạch và có thể run.', 'The skin does not follow the reading. It follows the gap between the reading and the set level. X sweats, Y holds steady, and Z’s vessels narrow and Z may shiver.'),
            { svg: figThree, alt: q('Ba nhiệt kế X, Y, Z đều chỉ 38,2 độ. Vạch tím của X thấp hơn cột đỏ, của Y ngang cột đỏ, của Z cao hơn cột đỏ.', 'Three thermometers X, Y and Z all show 38.2 degrees. The purple mark is below the red column for X, level with it for Y, above it for Z.') }),
          mc('b8fv-p3', 'what-if',
            q('Thuốc hạ sốt có tác dụng vì nó kéo mức đặt trong não xuống. Chú Hải gặt lúa giữa trưa, bị say nắng, người 40,5 °C. Nếu chỉ cho chú uống thuốc hạ sốt rồi ngồi chờ thì sao?', 'Fever medicine works by pulling the brain’s set level down. Hai was harvesting rice at noon and now has heatstroke, at 40.5 °C. What if people just give Hai fever medicine and wait?'), [
              [q('Chú mát ngay, vì thuốc hạ được mọi kiểu nóng', 'Hai cools at once; it works on any kind of heat'), q('Con đọc lại câu đầu: thuốc này tác động vào đâu?', 'Read the first sentence again: what does this medicine act on?')],
              [q('Chú mát chậm, vì trời nóng làm thuốc yếu đi', 'Hai cools slowly; hot weather weakens it'), q('Thử nghĩ thuốc vẫn mạnh như thường. Nó có gì để kéo xuống không?', 'Imagine the medicine at full strength. Is there anything for it to pull down?')],
              [q('Chú không mát, vì thuốc chỉ hợp với trẻ em', 'Hai stays hot; it only works for children'), q('Người lớn bị cúm uống thuốc hạ sốt có đỡ không?', 'Does fever medicine help adults with the flu?')],
              [q('Chú không mát, vì mức đặt của chú vẫn như cũ', 'Hai stays hot; the set level never went up'), q('Nóng do nhiệt dồn vào thì phải lấy nhiệt ra.', 'When heat has poured in, heat has to be taken out.'), true]
            ], q('Chờ như vậy còn mất thời gian quý. Gọi 115, đưa chú vào bóng râm, cởi bớt áo, vẩy nước mát và quạt liên tục. Chú lơ mơ thì đừng cho uống gì.', 'Waiting also wastes precious time. Call 115, move Hai into the shade, take off extra clothing, wet the skin with cool water and keep fanning. If Hai is drowsy, give nothing by mouth.')),
          {
            id: 'b8fv-p4', type: 'order', kind: 'real-world',
            prompt: q('Con giúp mẹ đo nhiệt độ cho em bằng nhiệt kế điện tử, đo ở nách. Xếp các việc theo đúng thứ tự.', 'You help your mother take your little brother’s temperature under the arm with a digital thermometer. Put the steps in order.'),
            items: [
              { text: q('Rửa đầu nhiệt kế bằng nước mát và xà phòng, lau khô.', 'Wash the tip with cool water and soap, then dry it.') },
              { text: q('Bật máy, đặt đầu đo vào giữa hõm nách.', 'Switch it on and put the tip in the middle of the armpit.') },
              { text: q('Khép tay em sát vào người, giữ yên.', 'Hold his arm close to his body and keep still.') },
              { text: q('Nghe tiếng bíp thì lấy ra, đọc số.', 'When it beeps, take it out and read the number.') },
              { text: q('Ghi số đo, giờ và chữ “nách” vào sổ.', 'Write down the number, the time and the word “armpit”.') }
            ],
            wrongFeedback: q('Con hình dung mình đang cầm nhiệt kế: muốn làm việc này thì việc nào phải xong trước?', 'Picture yourself holding the thermometer: what must be finished before you can do each step?'),
            explain: q('Tay hở thì không khí lọt vào, số đo dễ thấp hơn thật. Em vừa tắm nước nóng hay vừa chạy nhảy thì chờ một lúc rồi hãy đo. Đo xong, mẹ con nhớ rửa lại đầu nhiệt kế.', 'If the arm is loose, air gets in and the number may be too low. After a hot bath or running around, wait a while before measuring. Wash the tip again when you finish.')
          },
          mc('b8fv-p5', 'find-error',
            q('Mẹ vừa cho Bin uống thuốc ở hộp A. Bà đưa thêm hộp B và bảo: “Khác tên, khác hộp, uống cả hai cho mau khỏi.” Con đọc nhãn trong hình. Bà nhầm ở đâu?', 'Bin’s mother has just given Bin medicine from box A. Grandma offers box B as well: “Different name, different box. Take both and get well faster.” Read the labels. What is Grandma’s mistake?'), [
              [q('Hai hộp có chung một chất, dễ bị quá liều', 'Both hold the same drug, so it may be too much'), q('Tên hộp khác nhau, nhưng dòng bên dưới lặp lại.', 'The names differ, but the line below repeats.'), true],
              [q('Hộp B phải uống trước thì hộp A mới có ích', 'Box B has to come first for box A to work'), q('Đổi thứ tự uống thì thứ có trong hai hộp có đổi không?', 'Does changing the order change what is in the boxes?')],
              [q('Vitamin C làm Bin nóng hơn nên phải bỏ đi', 'Vitamin C makes Bin hotter, so leave it out'), q('Con so hai nhãn với nhau, đừng chỉ nhìn chỗ khác nhau.', 'Compare the two labels, and do not look only at the difference.')],
              [q('Thuốc cảm cúm chỉ dùng được cho người già', 'Cold medicine is meant only for old people'), q('Nhãn trong hình có dòng nào nói vậy không?', 'Does any line on the label say so?')]
            ], q('Nhiều loại thuốc cảm có sẵn thuốc hạ sốt bên trong. Vì vậy người lớn đọc dòng thành phần trước, chưa rõ thì hỏi dược sĩ. Lỡ uống quá thì gọi bác sĩ ngay và đưa xem vỏ hộp.', 'Many cold medicines already contain fever medicine. So adults should read the ingredients first and ask a pharmacist if unsure. If someone has taken too much, call a doctor at once and show the box.'),
            { svg: figLabels, alt: q('Hai nhãn thuốc. Hộp A, hạ sốt, có paracetamol. Hộp B, cảm cúm, có paracetamol và vitamin C.', 'Two labels. Box A, for fever, has paracetamol. Box B, for cold and flu, has paracetamol and vitamin C.') }),
          mc('b8fv-p6', 'real-world',
            q('Mẹ đo nhiệt độ cho Khôi mỗi sáng, lần nào cũng ở nách. Sáng ngày 4, Khôi lừ đừ, kêu đau bụng, nôn ba lần. Chú Ba xem sổ rồi bảo: “Ổn rồi.” Nhà Khôi nên làm gì?', 'Khoi’s mother measures under the arm every morning. On the morning of day 4, Khoi is listless, has belly pain and has vomited three times. Uncle Ba looks at the record and says, “All fine now.” What should the family do?'), [
              [q('Cho Khôi ngủ thêm, tới chiều đo lại rồi tính', 'Let Khoi sleep and measure again in the afternoon'), q('Số đo sáng nay đã thấp. Đo lại có trả lời được vì sao Khôi đau bụng, nôn không?', 'This morning’s number is already low. Would another one explain the pain and vomiting?')],
              [q('Đưa Khôi tới bệnh viện ngay trong sáng nay', 'Take Khoi to hospital this very morning'), q('Người mệt hơn quan trọng hơn con số đẹp.', 'Feeling worse matters more than a nice number.'), true],
              [q('Cho Khôi uống ibuprofen để bớt đau bụng', 'Give Khoi ibuprofen to ease the belly pain'), q('Chưa ai biết Khôi bị bệnh gì. Con nhớ hình có con muỗi vằn.', 'Nobody knows yet what illness it is. Remember the picture with the mosquito.')],
              [q('Cho Khôi ăn cháo, ngày mai đi học bình thường', 'Give Khoi porridge and go to school tomorrow'), q('Con đọc lại ba điều Khôi đang gặp. Người đang khoẻ lên có vậy không?', 'Read again the three things Khoi has. Is that how someone getting better looks?')]
            ], q('Đây có thể là sốt xuất huyết đang trở nặng, bác sĩ phải khám và thử máu mới biết. Mẹ mang theo cả sổ ghi, vì nó cho bác sĩ thấy ngày bắt đầu sốt và ngày hạ sốt.', 'This may be dengue turning severe; only an examination and blood tests can tell. The record should go along too, as it shows the doctor when the fever began and when it dropped.'),
            { svg: figDays, alt: q('Nhiệt độ của Khôi: ngày 1 là 39,4; ngày 2 là 39,2; ngày 3 là 39,5; ngày 4 là 37,3.', 'Khoi’s temperature: day 1, 39.4; day 2, 39.2; day 3, 39.5; day 4, 37.3.') })
        ]
      },
      apply: {
        intro: q('Ba chuyện ngoài đời đang chờ con quyết định.', 'Three real situations are waiting for your decision.'),
        questions: [
          mc('b8fv-a1', 'real-world',
            q('Đức bị cúm, sốt 39 °C. Bạn cùng phòng chườm đá khắp người Đức. Đức run bần bật, khổ sở. Nửa giờ sau đo lại, Đức vẫn 39 °C (số giả sử). Vì sao cách này không có ích?', 'Duc has the flu and a fever of 39 °C. A roommate covers Duc with ice packs. Duc shakes hard and feels awful. Half an hour later Duc is still at 39 °C (made-up number). Why did it not help?'), [
              [q('Đá còn ít quá, phải thêm đá và chườm lâu hơn', 'Too little ice; add more and keep it on longer'), q('Lạnh hơn nữa thì Đức sẽ run ít đi hay nhiều lên?', 'With even more cold, would Duc shake less or more?')],
              [q('Nhiệt kế hỏng, chườm đá thì số phải giảm ngay', 'The thermometer broke; ice must lower the number'), q('Đức run bần bật suốt lúc chườm. Việc run ấy làm ra thứ gì?', 'Duc was shaking the whole time. What does shaking produce?')],
              [q('Nước đá ngấm qua da, nuôi virus sinh sôi thêm', 'Icy water soaked in and fed the virus'), q('Virus nhân lên ở đâu, trong nước hay trong tế bào?', 'Where do viruses multiply, in water or in cells?')],
              [q('Mức đặt chưa hạ, nên cơ thể sinh nhiệt bù lại', 'The set level is unchanged, so the body makes up the heat'), q('Lấy nhiệt đi mà não vẫn muốn mức cũ.', 'Heat was removed, but the brain still wants the same level.'), true]
            ], q('Khi sốt, chống lại mức đặt bằng đá lạnh chỉ làm người bệnh khổ thêm. Đức cần uống nước, mặc mỏng, nghỉ ngơi. Say nắng thì ngược lại, phải làm mát thật nhanh.', 'In a fever, fighting the set level with ice only makes the person feel worse. Duc needs drinks, light clothes and rest. Heatstroke is the opposite: cool the person fast.')),
          mc('b8fv-a2', 'real-world',
            q('Bốn người trong xóm cùng bị sốt từ tối qua. Người lớn đang phân nhau đi giúp. Ai cần gọi 115 ngay?', 'Four neighbours have had a fever since last night. The adults are deciding whom to help first. Who needs a 115 call right now?'), [
              [q('Anh Tú, 39,6 °C, đau mỏi người, nói chuyện rành rọt', 'Tu, 39.6 °C, aching all over, talking clearly'), q('Con số cao khiến mình lo. Nhưng anh Tú có dấu hiệu nào trong khung cảnh báo không?', 'The high number is worrying. But does Tu have any sign from the warning box?')],
              [q('Bạn Mai, 39,1 °C, ho và sổ mũi, uống nước đều', 'Mai, 39.1 °C, cough and runny nose, drinking well'), q('Mai cần nghỉ và được theo dõi. Con xem có ai lạ hơn không.', 'Mai needs rest and someone to keep an eye on her. Does anyone else seem stranger?')],
              [q('Bé Na, 38,3 °C, cổ cứng đờ, lay mãi mới mở mắt', 'Na, 38.3 °C, neck very stiff, takes long to rouse'), q('Bé sốt nhẹ hơn, nhưng có tới hai dấu hiệu nguy hiểm.', 'The fever is lower, yet there are two danger signs.'), true],
              [q('Bác Sơn, 38,8 °C, đau họng, mệt, nằm xem ti vi', 'Son, 38.8 °C, sore throat, tired, watching TV'), q('Bác mệt vì ốm. Con để ý xem ai không còn tỉnh táo.', 'Son is tired from being ill. Look for someone who is not fully awake.')]
            ], q('Số đo cao nhất chưa chắc là người nguy nhất. Hãy nhìn người bệnh thở ra sao, có tỉnh không, cổ có cúi được không. Ba người kia vẫn cần có người để ý và đi khám khi có dấu hiệu nặng hay sốt chưa lui. Riêng em bé dưới 3 tháng mà sốt thì phải đi khám ngay.', 'The highest number is not always the person in most danger. Look at how they breathe, whether they are awake and whether they can bend the neck. The other three still need watching, and a doctor if danger signs appear or the fever goes on. A baby under 3 months with a fever needs a doctor at once.')),
          {
            id: 'b8fv-a3', type: 'open', kind: 'explain',
            prompt: q('Tối, con ở nhà với bà. Em con 6 tuổi sốt 39 °C, kêu rét, vẫn tỉnh. Bà định trùm hai chăn bông, xoa rượu, cho em uống aspirin của ông. Xóm đang có sốt xuất huyết. Con nói gì, làm gì?', 'You are home with Grandma tonight. Your brother, 6, has a fever of 39 °C, feels cold but is alert. Grandma plans two thick quilts, a rub with alcohol and Grandpa’s aspirin. There is dengue nearby. What do you say and do?'),
            points: [
              q('Đắp một chăn mỏng, cho em uống nước từng ngụm. Không trùm kín, không xoa rượu.', 'One thin blanket and sips of water. No thick quilts, no alcohol rub.'),
              q('Không cho em uống aspirin. Gọi bố mẹ và hỏi bác sĩ hoặc dược sĩ về thuốc.', 'No aspirin. Call your parents and ask a doctor or pharmacist about medicine.'),
              q('Đo, ghi lại, canh dấu hiệu nặng cả khi đã hạ sốt. Biết lúc nào gọi 115.', 'Measure, note and watch for danger signs, even after the fever drops. Know when to call 115.')
            ],
            model: q('Bà ơi, em rét vì cơ thể đang tự nóng lên. Mình đắp chăn mỏng, cháu rót nước cho em, bà đừng xoa rượu nhé. Trẻ em không uống aspirin, xóm lại đang có sốt xuất huyết, dễ chảy máu lắm. Cháu gọi mẹ hỏi bác sĩ. Cháu đo và ghi lại. Em khó thở, khó gọi dậy hay co giật thì mình gọi 115.', 'Grandma, he feels cold because his body is warming itself up. Let’s use just a thin blanket, and I’ll get him some water. Please don’t rub alcohol on him. Children can’t have aspirin, and with dengue around it could make him bleed. I’ll call Mum so she can ask a doctor. I’ll measure and write down the time. If he struggles to breathe, is hard to wake or has a fit, we call 115.'),
            explain: q('Bà làm vậy vì thương em. Con nói nhẹ nhàng, nêu lí do và làm ngay việc có ích, như rót nước, thì bà dễ nghe hơn.', 'Grandma does this out of love. Speak gently, give a reason and do something useful right away, like fetching water. That makes it easier for her to agree.')
          }
        ],
        mission: q('Cùng bố mẹ làm tấm thẻ “Khi có người sốt” dán cạnh tủ thuốc: nhiệt kế để ở đâu, số trạm y tế, số 115, và bảng trống có bốn cột ngày, giờ, nơi đo, số đo.', 'With your parents, make a card called “When someone has a fever” for the medicine cabinet: where the thermometer is, the clinic’s number, 115, and an empty table with four columns: day, time, place and reading.')
      },
      review: {
        cards: [
          { id: 'b8fv-r1', front: q('Vì sao lúc bắt đầu sốt, người nóng mà vẫn thấy rét?', 'Why do you feel cold at the start of a fever although you are hot?'), back: q('Não vừa nâng mức đặt. Cơ thể còn thấp hơn mức ấy nên co mạch, run cơ để nóng lên.', 'The brain has just raised the set level. The body is still below it, so vessels narrow and muscles shiver to warm up.') },
          { id: 'b8fv-r2', front: q('Sốt khác say nắng ở đâu?', 'How is fever different from heatstroke?'), back: q('Sốt: não nâng mức đặt. Say nắng: mức đặt giữ yên, nhiệt dồn vào quá nhiều. Say nắng thì gọi 115 và làm mát ngay.', 'Fever: the brain raises the level. Heatstroke: the level stays, but too much heat pours in. For heatstroke call 115 and cool the person at once.') },
          { id: 'b8fv-r3', front: q('Chăm người sốt thế nào cho đúng?', 'How do you care for someone with a fever?'), back: q('Nghỉ, uống nhiều nước, mặc mỏng, đo và ghi lại. Không ủ kín, không đá, không cồn. Thuốc để người lớn lo.', 'Rest, plenty to drink, light clothes, measure and note. No bundling, ice or alcohol. Leave medicine to adults.') },
          { id: 'b8fv-r4', front: q('Vì sao chưa rõ bệnh thì không uống aspirin hay ibuprofen?', 'Why avoid aspirin and ibuprofen before the illness is known?'), back: q('Đó có thể là sốt xuất huyết, hai thuốc này làm dễ chảy máu. Riêng aspirin thì trẻ em không uống.', 'It could be dengue, and both make bleeding more likely. Aspirin is not for children in any case.') },
          { id: 'b8fv-r5', front: q('Dấu hiệu nào phải đi khám ngay, dấu hiệu nào gọi 115?', 'Which signs mean see a doctor now, and which mean call 115?'), back: q('Đi khám ngay: đau bụng nhiều, nôn liên tục, chảy máu, lừ đừ, tiểu ít, kể cả khi vừa hạ sốt. Gọi 115: khó thở, môi tím, cứng cổ, nói lẫn, khó gọi dậy, co giật.', 'Doctor now: bad belly pain, constant vomiting, bleeding, listlessness, little urine, even if the fever has dropped. Call 115: trouble breathing, blue lips, stiff neck, confusion, hard to wake, a fit.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
