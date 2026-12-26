/* Lesson: c8-salt-water — Nước sông mặn dần, tưới cây được không? Độ mặn phần nghìn, vì sao đổi khi pha thêm nước hay khi nước bay hơi; đọc số đo, lấy và trữ nước
 * (KHTN 8, Chương I Bài 4, dung dịch và nồng độ, phần mở rộng). */
/* Sách học chỉ dùng để xem phạm vi và thuật ngữ; lời, hình và số là của app. Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; chỗ nào chỉ đọc đoạn trích thì ghi rõ):
 * - Mức cho từng cây: sầu riêng, chôm chôm dưới 0,3‰; nhãn, chuối, bưởi, lúa dưới 1‰; xoài, mãng cầu xiêm dưới 3‰; dừa chịu khoảng 4‰, nên tưới ở mức 2‰ trở lại; rau và cây giống không dùng nước mặn;
 *   đây là mức chịu ngắn hạn, đo nước trước khi tưới: Sở Nông nghiệp Bến Tre, công văn 702 (07/03/2022), theo Báo Đồng Khởi, https://baodongkhoi.vn/luu-y-kha-na-ng-chiu-ma-n-cua-cac-loai-ca-y-trong-pho-bien-15032022-a97974.html .
 *   Các nơi ghi mức hơi khác nhau (Viện Cây ăn quả miền Nam 2026, https://sofri.org.vn/vi/cac-giai-phap-phong-chong-han-man-cho-cay-an-qua-vung-dong-bang-song-cuu-long-mua-kho-2025-2026.html ; trang này cũng nói trữ nước
 *   trong mương lót ni lông, túi ni lông dày, tủ gốc, theo dõi dự báo). Bài dùng một bộ số của Bến Tre, là bộ chặt hơn.
 * - Canh ngày nước kém, lúc nước ròng để lấy nước: GS.TS Nguyễn Bảo Vệ, Báo Vĩnh Long (22/02/2020), https://baovinhlong.com.vn/thoi-su/202002/canh-nuoc-rong-de-lay-nuoc-ngot-cho-cay-trong-mua-han-man-2989505/ .
 * - Đo trước khi bơm; đóng cống ngày triều cao: Khuyến nông Việt Nam, đăng lại (2016, đoạn trích), https://nongthonmoi.hatinh.gov.vn/Khoa-hoc-cong-nghe/Bien-phap-han-che-tac-hai-cua-man-den-cay-an-trai-44262.html .
 *   Đo trước, trong và sau khi bơm: Báo Vĩnh Long (07/03/2023, đoạn trích), https://baovinhlong.com.vn/kinh-te/202303/cham-soc-bao-ve-cay-trong-trong-dieu-kien-han-man-3159197/ .
 * - Đóng cống khi độ mặn ngoài cống vượt 1‰; gió chướng mạnh, nước thượng nguồn ít thì mặn vào sâu: Báo Vĩnh Long (03/01/2024, đoạn trích), https://baovinhlong.com.vn/xa-hoi/202401/linh-hoat-ung-pho-voi-xam-nhap-man-3179144/ .
 * - Mùa khô 2019–2020, nước 4 g/L vào sâu hàng chục km trên sông Cửu Long, do nước thượng nguồn về ít và triều cao: Bộ Nông nghiệp (đoạn trích), http://phongchongthientai.mard.gov.vn/en/Pages/mard-report-on-the-drought-and-saltwater-intrusion-in-mekong-river-delta.aspx ;
 *   Park và cs. 2021 (đoạn trích), https://pmc.ncbi.nlm.nih.gov/articles/PMC8800995/ .
 * - Triều lên đẩy nước mặn vào cửa sông, triều xuống thì ngược lại: NOAA, https://oceanservice.noaa.gov/education/tutorial_estuaries/est05_circulation.html . Nước biển khoảng 35‰: NOAA, https://oceanservice.noaa.gov/facts/whysalty.html .
 *   Không uống nước mặn, thận phải dùng nhiều nước hơn để thải muối: NOAA, https://oceanservice.noaa.gov/facts/drinksw.html .
 * - Nước ngọt dưới 1 000 phần triệu (1‰); chưng cất: USGS (đoạn trích), https://www.usgs.gov/water-science-school/science/desalination .
 * - Đun sôi không bỏ được muối, nước cạn thì muối đậm hơn; nhiều người chưa thấy mặn khi sodium dưới 200 mg/L (khoảng 0,5 g muối mỗi lít): Michigan DHHS (2026, đoạn trích), https://www.michigan.gov/mdhhs/-/media/Project/Websites/mdhhs/Safety-and-Injury-Prevention/Environmental-Health/Care-for-MI-Drinking-Water/Documents/Sodium-in-Drinking-Water-FINAL-2025.pdf .
 *   Lọc thường không bỏ được muối: Louisiana Department of Health (đoạn trích), https://ldh.la.gov/assets/oph/Center-EH/envepi/PWI/Documents/SELA-Ready-Saltwater-Intrusion-Private-Water-Wells-FAQ.pdf .
 * - Muối quanh rễ làm cây khó lấy nước, dù đất ướt; nước bay hơi, muối ở lại và dồn trong đất: FAO (đoạn trích), https://www.fao.org/4/a1336e/a1336e07.pdf , https://www.fao.org/4/R4082E/r4082e08.htm .
 * - Tôm mùa khô, lúa mùa mưa sau khi rửa mặn: Khuyến nông Việt Nam (đoạn trích), https://khuyennongvn.gov.vn/portals/0/tailieu/2014/12/host/ts40_tomlua_2013.pdf .
 * - Đậy kín đồ chứa nước để muỗi không đẻ trứng: Bộ Y tế, theo CDC Hà Nội (03/11/2023, đoạn trích), https://hanoicdc.gov.vn/1511n/huong-dan-nguoi-dan-cach-diet-lang-quang-bo-gay--phong-chong-sot-xuat-huyet-.html ;
 *   đậy đồ chứa nước để trẻ nhỏ khỏi ngã vào: UNICEF (đoạn trích), https://www.unicef.org/parenting/safety/drowning-prevention-tips .
 * Số đo, lượng nước và các câu chuyện trong trò và câu hỏi là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, arrow = S.arrow, D = KL.widgets['c8-salt-water/salt-lab'].model.draw;
  var path = D.path, shape = D.shape, dot = D.dot, box = D.box, put = D.put, tank = D.tank;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', TEAL = '#0f766e', FRESH = '#bfdbfe', SALTY = '#5eead4', SOIL = '#d6a56b', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + NB).replace(/(\d) (g|kg|km|m³|lít|litre|tháng|ngày|months|days)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }

  /* ---------- salinity ---------- */
  var heap = shape('M-34,0 Q-22,-10 -14,-24 Q0,-44 14,-24 Q22,-10 34,0 Z', '#ffffff', '#64748b', 2.5, 'heap');
  var defPic = card(put(66, 92, 1, heap) + same(128, 84, '+', INK, 30) + put(206, 92, 1, tank({ water: 58, n: 0, w: 100, H: 74 })) + same(288, 84, '=', INK, 30) + same(346, 84, '4‰', TEAL, 38) +
    lab(66, 122, '4 g muối', '4 g salt') + lab(206, 122, '996 g nước', '996 g water') + lab(200, 176, 'Có 1 000 g nước lợ', 'That is 1,000 g of salty water', TEAL), 212);
  /** Bars at 4 px for each part per thousand. */
  function bar(x, v, fill) { return box(x - 34, 164 - 4 * v, 68, 4 * v, fill, LINE, 0, 'bar'); }
  var seaPic = card(bar(70, 1, FRESH) + bar(200, 4, SALTY) + bar(330, 35, '#0d9488') + path('M20,164 H380', LINE, 3) + lab(70, 126, 'dưới 1‰', 'under 1‰', BLUE) + same(200, 138, '4‰', TEAL) + same(262, 40, '35‰', TEAL) +
    lab(70, 188, 'Nước ngọt', 'Fresh') + lab(200, 188, 'Nước lợ', 'Brackish') + lab(330, 188, 'Nước biển', 'Sea'), 224);
  var litrePic = card(put(76, 128, 1, tank({ water: 84, n: 4, w: 92, H: 100, color: SALTY })) + lab(262, 52, '1 lít ≈ 1 000 g', '1 litre ≈ 1,000 g') + lab(262, 114, 'nên 4 g/L ≈ 4‰', 'so 4 g/L ≈ 4‰', TEAL), 152);

  /* ---------- why it changes ---------- */
  /** Side view of a river: sea on the left up to x = edge, fresh water on the right. */
  function river(edge) { return box(12, 84, edge - 12, 60, '#2dd4bf', '#0f766e', 0, 'salty') + box(edge, 84, 388 - edge, 60, FRESH, BLUE, 0, 'fresh') + shape('M12,144 H388 V160 H12 Z', SOIL, '#92400e'); }
  function names() { return lab(66, 30, 'Biển', 'Sea', TEAL) + lab(306, 30, 'Nước sông về', 'River water', BLUE); }
  var highPic = card(river(268) + names() + arrow(60, 114, 236, 114, '#134e4a') + arrow(376, 114, 312, 114, BLUE) + lab(200, 188, 'Mùa khô, nước lớn', 'Dry season, high tide'), 224);
  var lowPic = card(river(126) + names() + arrow(376, 114, 160, 114, BLUE) + arrow(100, 114, 40, 114, '#134e4a') + lab(200, 188, 'Nước ròng', 'Low tide'), 224);
  var dilutePic = card(put(86, 128, 1, tank({ water: 46, n: 8, H: 108 })) + arrow(162, 84, 236, 84, LINE) + put(200, 44, 0.8, D.rain()) + put(314, 128, 1, tank({ water: 92, n: 8, H: 108 })) + lab(200, 158, 'Thêm nước ngọt: nhạt đi', 'Add fresh water: less salty', BLUE), 194);
  var dryPic = card(put(86, 128, 1, tank({ water: 92, n: 8, H: 108 })) + arrow(162, 92, 236, 92, LINE) + put(200, 44, 0.95, D.sun(16)) + put(314, 128, 1, tank({ water: 30, n: 8, H: 108 })) + put(314, 84, 1, D.vapour()) + lab(200, 158, 'Nước bay hơi: mặn lên', 'Water evaporates: saltier', RED), 194);

  /* ---------- plants ---------- */
  function salts(list) { return list.map(function (p) { return dot(p[0], p[1], 5, '#ffffff', TEAL, 'salt'); }).join(''); }
  function plant(x, wilt) { return path('M' + x + ',84 V34', '#16a34a', 7) + (wilt ? shape('M' + x + ',44 Q' + (x - 34) + ',34 ' + (x - 40) + ',76 Q' + (x - 18) + ',66 ' + x + ',44 Z', '#a3a635', '#3f6212') + shape('M' + x + ',44 Q' + (x + 34) + ',34 ' + (x + 40) + ',76 Q' + (x + 18) + ',66 ' + x + ',44 Z', '#a3a635', '#3f6212') :
    shape('M' + x + ',44 Q' + (x - 20) + ',8 ' + (x - 52) + ',22 Q' + (x - 30) + ',50 ' + x + ',44 Z', '#22c55e', GREEN) + shape('M' + x + ',44 Q' + (x + 20) + ',8 ' + (x + 52) + ',22 Q' + (x + 30) + ',50 ' + x + ',44 Z', '#22c55e', GREEN)) + path('M' + x + ',86 V132 M' + x + ',96 L' + (x - 28) + ',124 M' + x + ',96 L' + (x + 28) + ',124', '#78350f', 4); }
  var rootPic = card(box(12, 84, 184, 64, SOIL, '#92400e') + box(204, 84, 184, 64, SOIL, '#92400e') + plant(104, false) + plant(296, true) + arrow(30, 112, 66, 112, BLUE) + arrow(178, 112, 142, 112, BLUE) + salts([[222, 96], [240, 116], [224, 136], [252, 138], [262, 98], [330, 98], [344, 120], [334, 140], [368, 100], [370, 134]]) +
    lab(104, 174, 'Nước ngọt', 'Fresh water', BLUE) + lab(296, 174, 'Nước mặn', 'Salty water', TEAL), 210);
  /** Limits drawn at 50 px for each part per thousand. */
  function limit(y, v, vi, en, vvi, ven) { return lab(14, y + 18, vi, en, INK, 'start') + box(152, y, 50 * v, 26, SALTY, TEAL, 3, 'limit') + (vvi === ven ? same(152 + 50 * v + 32, y + 21, vvi, TEAL) : lab(152 + 50 * v + 40, y + 18, vvi, ven, TEAL)); }
  var limitPic = card(limit(16, 0.3, 'Chôm chôm', 'Rambutan', '0,3‰', '0.3‰') + limit(72, 1, 'Lúa', 'Rice', '1‰', '1‰') + limit(128, 3, 'Xoài', 'Mango', '3‰', '3‰'), 184);

  /* ---------- taking and storing water ---------- */
  var meterPic = card(box(190, 76, 198, 78, FRESH, BLUE) + put(244, 74, 1, D.meter()) + put(330, 104, 1, D.drop(1)) + lab(90, 58, 'Đo trước', 'Measure first') + lab(90, 114, 'rồi mới tưới', 'then water'), 168);
  var gatePic = card(box(12, 84, 176, 60, SALTY, TEAL) + box(212, 96, 176, 48, FRESH, BLUE) + shape('M12,144 H388 V158 H12 Z', SOIL, '#92400e') + put(200, 144, 1, D.gate(false)) + arrow(40, 114, 116, 114, TEAL) + lab(70, 48, 'Sông', 'River', TEAL) + lab(326, 48, 'Mương', 'Ditch', BLUE) + lab(200, 186, 'Nước lớn: đóng cống', 'High tide: gate shut'), 222);
  function jar() { return shape('M-30,-82 H30 Q54,-46 32,0 H-32 Q-54,-46 -30,-82 Z', '#c2703d', '#7c2d12') + box(-36, -96, 72, 14, '#a16207', '#713f12', 4, 'lid'); }
  function bag() { return shape('M-74,0 Q-88,-22 -70,-44 Q0,-60 70,-44 Q88,-22 74,0 Z', '#93c5fd', BLUE, 2.5, 'bag') + box(48, -62, 16, 16, '#475569'); }
  var storePic = card(put(98, 116, 1, jar()) + put(282, 116, 1, bag()) + lab(98, 146, 'Lu có nắp', 'Jar with a lid') + lab(282, 146, 'Túi ni lông kín', 'Sealed bag'), 182);
  function shrimp() { return path('M-34,14 Q-30,-22 4,-20 Q32,-18 34,6 L24,16', '#ea580c', 13) + path('M-34,14 l-10,10 M-34,14 l4,14 M30,-6 q16,-8 22,-26 M-10,-10 l-4,16 M4,-12 l0,16 M16,-10 l4,14', '#9a3412', 3); }
  var cropPic = card(box(12, 86, 182, 40, SALTY, TEAL) + box(206, 86, 182, 40, FRESH, BLUE) + put(103, 54, 1.1, shrimp()) + put(297, 96, 1, D.tree('rice')) + lab(103, 152, 'Mùa khô: tôm', 'Dry: shrimp') + lab(297, 152, 'Mùa mưa: lúa', 'Rainy: rice'), 188);

  /* ---------- summary, hook, questions ---------- */
  function tile(x, y, w, fill, stroke, vi, en) { return box(x, y, w, 58, fill, stroke, 12) + lab(x + w / 2, y + 26, vi, en); }
  var summaryPic = card(tile(12, 12, 376, '#ccfbf1', TEAL, '4‰ = 4 g muối / 1 000 g', '4‰ = 4 g salt / 1,000 g') + arrow(110, 74, 96, 104, LINE) + arrow(290, 74, 304, 104, LINE) + tile(12, 110, 182, '#dbeafe', BLUE, 'Pha: nhạt đi', 'Dilute: weaker') + tile(206, 110, 182, '#fee2e2', RED, 'Cạn: mặn lên', 'Dry: saltier') +
    lab(200, 200, 'Vậy hôm nay tưới được không?', 'So can we water today?') + arrow(200, 230, 200, 248, LINE) + tile(12, 254, 116, '#fef9c3', '#a16207', 'Đo', 'Measure') + arrow(134, 283, 156, 283, LINE) + tile(162, 254, 226, '#dcfce7', GREEN, 'So với mức chịu', 'Compare to limit'), 326);
  var hookPic = card(box(12, 104, 376, 56, FRESH, BLUE) + path('M30,122 q12,-9 24,0 q12,9 24,0 M120,140 q12,-9 24,0 q12,9 24,0', '#60a5fa', 4) + shape('M250,104 L268,62 H352 L370,104 Z', '#fde68a', '#92400e') + shape('M256,64 L310,24 L364,64 Z', '#b45309', '#78350f') + put(212, 104, 0.8, D.tree('coconut')) + put(116, 92, 0.9, D.meter()) + same(66, 62, '?', RED, 40), 176);
  var stillPic = card(put(56, 42, 0.95, D.sun(17)) + box(96, 116, 176, 34, '#475569', INK, 3) + box(102, 122, 164, 20, SALTY, SALTY, 0, 'tray-water') + path('M96,116 V34 L292,92 V108', '#0ea5e9', 5) + [[136, 60], [186, 75], [236, 90]].map(function (p) { return put(p[0], p[1], 0.3, D.drop(1)); }).join('') +
    put(292, 122, 0.36, D.drop(1)) + path('M270,134 V162 H318 V134', LINE, 4) + lab(174, 188, 'Khay nước lợ', 'Tray of salty water') + lab(354, 138, 'Cốc', 'Cup') + path('M80,162 H262', LINE, 3), 224);
  var twoPic = card(put(76, 128, 1, tank({ water: 42, n: 0, w: 116, H: 62 })) + lab(76, 28, 'Ao: 0,2‰', 'Pond: 0.2‰', BLUE) + box(206, 86, 182, 42, SALTY, TEAL) + lab(297, 28, 'Kênh: 1,8‰', 'Canal: 1.8‰', TEAL) +
    put(104, 282, 0.95, D.tree('durian')) + put(297, 282, 0.95, D.tree('coconut')) + lab(110, 306, 'Sầu riêng: 0,3‰', 'Durian: 0.3‰') + lab(297, 306, 'Dừa: 2‰', 'Coconut: 2‰') + path('M20,150 H380', '#cbd5e1', 2), 342);
  var DAYS = [1.4, 1.6, 1.2, 0.8, 0.5, 0.3];
  /** 60 px for each part per thousand. */
  var daysPic = card(DAYS.map(function (v, i) { var x = 40 + 64 * i; return box(x - 20, 158 - 60 * v, 40, 60 * v, SALTY, TEAL, 0, 'day') + lab(x, 158 - 60 * v - 30, String(v).replace('.', ','), String(v), TEAL) + same(x, 184, String(i + 1)); }).join('') + path('M12,158 H388', LINE, 3) + lab(200, 212, 'Ngày', 'Day'), 246);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }
  var defAlt = q('4 g muối cộng 996 g nước thành 1 000 g nước lợ, độ mặn 4‰.', '4 g of salt plus 996 g of water make 1,000 g of salty water: a salinity of 4‰.');
  var diluteAlt = q('Hai bể đều có tám chấm muối. Bể sau khi mưa có nhiều nước hơn nên các chấm thưa hơn.', 'Two tanks, each with eight salt dots. After the rain there is more water, so the dots are further apart.');
  var dryAlt = q('Hai bể đều có tám chấm muối. Bể sau khi nắng còn ít nước nên các chấm dày hơn.', 'Two tanks, each with eight salt dots. After the sun there is less water, so the dots are closer together.');
  var highAlt = q('Sông nhìn ngang. Nước biển ở bên trái đã vào quá nửa sông, nước sông về rất yếu.', 'A river from the side. Sea water from the left fills more than half of it; the river flow is weak.');
  var limitAlt = q('Ba thanh: chôm chôm 0,3‰, lúa 1‰, xoài 3‰.', 'Three bars: rambutan 0.3‰, rice 1‰, mango 3‰.');
  var meterAlt = q('Bút đo cắm trong nước, bên cạnh là một giọt nước tưới.', 'A pocket meter standing in water, next to a drop of water for the plants.');

  KL.registerLesson({
    id: 'c8-salt-water', version: 1, minutes: 25,
    summary: q('Mùa khô, nhiều nhà vườn ở Đồng bằng sông Cửu Long phải đo nước trước khi tưới. Con tập đọc con số trên máy, rồi giúp họ quyết định nên làm gì với nước.',
      'In the dry season many growers in the Mekong Delta must measure the water before they use it. Learn to read the number on the meter, then help them decide what to do.'),
    terms: [q('độ mặn', 'salinity'), q('phần nghìn (‰)', 'parts per thousand (‰)'), q('nước lợ', 'brackish water'), q('xâm nhập mặn', 'saltwater intrusion'), q('nước lớn, nước ròng', 'high tide, low tide'), q('cống ngăn mặn', 'salt-control gate')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KÊNH VTC16', verified: '2026-12-26', title: q('Giải bài toán hạn mặn cho Đồng bằng Sông Cửu Long', 'Tackling drought and salt water in the Mekong Delta'), url: 'https://www.youtube.com/watch?v=mshP2SY6_BU' },
      { kind: 'video', lang: 'vi', source: 'THVL Tổng Hợp', verified: '2026-12-26', title: q('Đồng bằng sông Cửu Long chủ động ứng phó xâm nhập mặn', 'The Mekong Delta prepares for saltwater intrusion'), url: 'https://www.youtube.com/watch?v=EZXYNPlmM1g' },
      { kind: 'video', lang: 'en', source: 'AFP News Agency', verified: '2026-12-26', title: q('Nông dân Việt Nam thiếu nước ngọt khi hạn làm nước mặn lên', 'Vietnam farmers struggle for fresh water as drought brings salinisation'), url: 'https://www.youtube.com/watch?v=8RAMRgeWsXQ' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà cô Út ở Bến Tre, cách biển 40 km. Mùa mưa, nước con sông trước nhà ngọt lịm. Sang tháng Ba, đã lâu không mưa, cô nhúng máy đo xuống sông thì thấy nước mặn.',
          'Ut’s house in Ben Tre is 40 km from the sea. In the rainy season the river in front of it is fresh. Now it is March, with no rain for a long time, and the meter shows that the river is salty.'),
        figure: { svg: hookPic, alt: q('Ngôi nhà và cây dừa bên bờ sông. Một bút đo cắm xuống nước, cạnh đó có dấu hỏi.', 'A house and a coconut tree by a river. A pocket meter stands in the water, with a question mark beside it.') },
        prompt: q('Con đoán xem, muối ấy từ đâu tới?', 'Where do you think that salt comes from?'),
        options: [{ text: q('Từ nước sông, vì nắng làm sông cạn bớt', 'From the river itself, as the sun dries it up') }, { text: q('Từ biển, vì nước biển vào sâu trong sông', 'From the sea, as sea water moves up the river') }, { text: q('Từ đáy sông, vì bùn ở đó có sẵn muối', 'From the river bed, as its mud holds salt') }],
        answer: 1,
        reveal: q('Sông chảy ra biển, nhưng mùa khô nước từ thượng nguồn về rất ít. Khi triều lên, nước biển đẩy ngược vào sông, có năm sâu hơn **60 km**. Triều xuống, nước mặn lại lùi ra. Vậy có hôm nào nước này tưới cây được không?',
          'Rivers run to the sea, but in the dry season very little water comes from upstream. At high tide sea water pushes up the river, in some years more than **60 km**. At low tide it moves back out. So are there days when this water is fit for plants?')
      },
      explore: {
        intro: q('Có hai trò. **Mặn hay nhạt?**: con xem một thay đổi làm độ mặn tăng, giảm hay giữ nguyên. **Tưới được chưa?**: con so nước với mức cây chịu được. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Saltier or not?**: see whether a change raises the salinity, lowers it or leaves it alone. **Ready to water?**: compare the water with what the crop can take. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c8-salt-water/salt-lab',
        tasks: [
          { id: 'c8sw-t1', auto: true, text: q('Trò **Mặn hay nhạt?**: đoán đúng ngay lần đầu ở 4 câu.', 'Game **Saltier or not?**: guess 4 cases right the first time.') },
          { id: 'c8sw-t2', auto: true, text: q('Trò **Tưới được chưa?**: đoán đúng ngay lần đầu ở 4 câu.', 'Game **Ready to water?**: guess 4 cases right the first time.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Con số trên máy nói gì?', 'What does the number on the meter say?'), items: [
            { svg: defPic, alt: defAlt, text: q('Độ mặn 4‰ nghĩa là cứ 1 000 g nước ấy có 4 g muối đã tan. Viết theo phần trăm là 0,4%.', 'A salinity of 4‰ means 4 g of dissolved salt in every 1,000 g of that water. As a percentage it is 0.4%.') },
            { svg: seaPic, alt: q('Ba cột: nước ngọt dưới 1‰, nước lợ 4‰, nước biển 35‰.', 'Three bars: fresh water under 1‰, brackish water 4‰, sea water 35‰.'), text: q('Nước biển khoảng 35‰. Nước ngọt thường dưới 1‰. Nước lợ nằm ở giữa.', 'Sea water is about 35‰. Fresh water is usually under 1‰. Brackish water lies in between.') },
            { svg: litrePic, alt: q('Một bình nước lợ. 1 lít nặng gần 1 000 g nên 4 g/L gần bằng 4‰.', 'A container of brackish water. One litre is nearly 1,000 g, so 4 g/L is close to 4‰.'), text: q('Bản tin hay ghi g/L. Với nước lợ, 1 lít nặng gần 1 000 g, nên hai cách ghi cho số gần như nhau.', 'News reports often use g/L. One litre of brackish water is nearly 1,000 g, so both give almost the same number.') }
          ] },
          { type: 'check', question: mc('c8sw-c1', 'explain', 1, q('Máy của chú Hai chỉ hiện phần trăm. Nhúng xuống kênh, máy hiện 0,15%. Xã dặn đóng cống khi nước kênh vượt 1‰. Chú nên làm gì?', 'Hai’s meter only shows percentages. In the canal it shows 0.15%. The village says to shut the gate when the canal is above 1‰. What should Hai do?'),
            q('Đóng cống, vì nước kênh đang là 1,5‰', 'Shut it, as the canal is at 1.5‰'), q('0,15 g trong 100 g cũng là 1,5 g trong 1 000 g.', '0.15 g in 100 g is the same as 1.5 g in 1,000 g.'), [
              [q('Để cống mở, vì 0,15 còn nhỏ hơn 1', 'Leave it open, as 0.15 is less than 1'), q('Hai con số này có cùng kí hiệu đứng sau không?', 'Do these two numbers have the same sign after them?')],
              [q('Đóng cống, vì nước kênh đang là 15‰', 'Shut it, as the canal is at 15‰'), q('Số này gần bằng một nửa nước biển. Con đổi lại từ số gam muối trong 100 g nước.', 'That is almost half as salty as the sea. Start again from the grams of salt in 100 g.')]
            ], q('Trước khi so hai số, con xem chúng có cùng đơn vị chưa. Bỏ sót một kí hiệu nhỏ là cả vườn có thể nhận nước mặn.', 'Before you compare two numbers, check that they are in the same unit. Miss one small sign and the whole garden may get salty water.')) },
          { type: 'chain', title: q('Vì sao số ấy cứ thay đổi?', 'Why does the number keep changing?'), items: [
            { svg: highPic, alt: highAlt, text: q('Mùa khô, nước sông về ít nên đẩy biển không nổi. Gặp lúc nước lớn, nước mặn vào sâu.', 'In the dry season the weak river cannot hold the sea back. At high tide salt water goes far inland.') },
            { svg: lowPic, alt: q('Cũng con sông ấy lúc nước ròng. Nước biển lùi ra gần cửa sông.', 'The same river at low tide. The sea water has moved back near the mouth.'), text: q('Nước ròng, nước mặn lùi về phía biển. Lúc này nước sông thường nhạt hơn, nhưng không phải hôm nào cũng vậy.', 'At low tide salt water moves back to the sea. The river is then usually less salty, but not every day.') },
            { svg: dilutePic, alt: diluteAlt, text: q('Thêm nước ngọt thì muối chia ra trong nhiều nước hơn. Độ mặn giảm.', 'Add fresh water and the salt is spread through more water. The salinity falls.') },
            { svg: dryPic, alt: dryAlt, text: q('Phơi nắng thì chỉ có nước bay hơi. Muối dồn lại trong phần nước còn lại, nên độ mặn tăng.', 'In the sun only water evaporates. The salt is packed into what is left, so the salinity rises.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Đun sôi hay lọc qua vải là hết mặn? Không. Muối đã tan lọt qua vải, còn trong nồi thì nước cạn dần mà muối không bớt.', 'Does boiling or straining through cloth remove salt? No. Dissolved salt passes through cloth, and in a pot the water boils down but the salt does not.') },
          { type: 'chain', title: q('Cây gặp nước mặn thì sao?', 'What does salty water do to plants?'), items: [
            { svg: rootPic, alt: q('Hai cây: một cây trong đất tưới nước ngọt lá xoè, một cây trong đất có nhiều chấm muối lá rũ.', 'Two plants: one in soil with fresh water has open leaves; one in soil full of salt dots droops.'), text: q('Muối nhiều quanh rễ làm rễ khó hút nước. Đất ướt mà cây vẫn có thể thiếu nước.', 'A lot of salt around the roots makes it hard to take in water. The plant can lack water in wet soil.') },
            { svg: limitPic, alt: limitAlt, text: q('Mỗi cây chịu mặn một khác. Theo ngành nông nghiệp Bến Tre, chỉ nên tưới khi nước còn dưới các mức này.', 'Crops differ. The Ben Tre agriculture department says to water only when the water is below these levels.') }
          ] },
          { type: 'chain', title: q('Nhà vườn xoay xở thế nào?', 'How do growers manage?'), items: [
            { svg: meterPic, alt: meterAlt, text: q('Họ nghe bản tin độ mặn, rồi tự đo ngay chỗ mình lấy nước. Số đo tại chỗ mới quyết định.', 'They follow the salinity news, then measure at the very place they take water. That reading decides.') },
            { svg: gatePic, alt: q('Cống đóng kín giữa sông mặn và mương nước ngọt.', 'A shut gate between the salty river and the fresh garden ditch.'), text: q('Nước ngoài sông mặn thì đóng cống. Nước nhạt lại, họ mở cống cho vào mương.', 'When the river is salty they shut the gate. When it is fresher they open it to fill the ditch.') },
            { svg: storePic, alt: q('Một cái lu có nắp và một túi ni lông lớn đựng nước.', 'A jar with a lid and a large plastic bag of water.'), text: q('Trước mùa mặn, họ trữ nước ngọt trong ao, mương, lu hay túi ni lông dày, rồi tưới dè.', 'Before the salty season they store fresh water in ponds, ditches, jars or thick plastic bags, and use it sparingly.') },
            { svg: cropPic, alt: q('Mùa khô ruộng nước mặn nuôi tôm, mùa mưa ruộng nước ngọt trồng lúa.', 'In the dry season the salty field holds shrimp; in the rainy season the fresh field grows rice.'), text: q('Có nơi đổi cách làm theo mùa. Nước mặn thì nuôi tôm, mưa về rửa mặn xong thì trồng lúa.', 'Some places change with the season: shrimp in salty water, then rice once the rains have washed the field.') }
          ] },
          { type: 'check', question: mc('c8sw-c2', 'explain', 2, q('Gió chướng thổi mạnh từ biển vào. Lúc nước ròng, cô Ba đo nước sông được 1,4‰. Cây bưởi chỉ chịu dưới 1‰. Ao còn nước ngọt. Cô nên làm gì?', 'A strong wind blows in from the sea. At low tide Ba measures 1.4‰ in the river. Pomelo trees only take water below 1‰. The pond still has fresh water. What should Ba do?'),
            q('Chưa bơm, tưới dè bằng nước ao', 'Do not pump; use pond water sparingly'), q('Số đo hôm nay đáng tin hơn thói quen của con nước.', 'Today’s reading counts for more than what the tide usually does.'), [
              [q('Cứ bơm, vì nước ròng thì phải nhạt', 'Pump, as low tide must mean fresh water'), q('Chữ “thường” có nghĩa là luôn luôn không? Máy đang hiện số mấy?', 'Does “usually” mean always? What does the meter show?')],
              [q('Cứ bơm, nhưng tưới ít hơn mọi ngày', 'Pump, but give less water than usual'), q('Tưới ít đi thì mỗi 1 000 g nước ấy có bớt mặn không?', 'If you use less, is each 1,000 g of that water any less salty?')]
            ], q('Gió mạnh từ biển có thể giữ nước mặn lại trong sông. Cô chờ vài hôm rồi đo tiếp, khi nào xuống dưới 1‰ thì lấy đầy ao.', 'A strong sea wind can keep salt water in the river. Ba waits some days, measures again, and fills the pond when it is below 1‰.')) },
          { type: 'callout', kind: 'myth', text: q('Nếm không thấy mặn là tưới được? Chưa chắc. Lưỡi nhiều người chưa nhận ra vị mặn mà nước đã quá mức cây chôm chôm chịu nổi.', 'No salty taste, so it is fine for plants? Not always. Water can be too salty for rambutan before many people can taste it.') },
          { type: 'callout', kind: 'warning', text: q('Đừng uống nước sông bị mặn, càng uống càng khát. Lu, bể trữ nước phải đậy kín để muỗi không đẻ trứng và em nhỏ không ngã vào.', 'Do not drink salty river water; it makes you thirstier. Keep jars and tanks covered, so mosquitoes cannot breed and small children cannot fall in.') }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Độ mặn 4‰ là 4 g muối trong 1 000 g nước lợ. Pha thêm nước ngọt thì nhạt đi, nước cạn thì mặn lên. Muốn biết hôm nay tưới được không thì đo rồi so với mức cây chịu.', 'A salinity of 4‰ is 4 g of salt in 1,000 g of brackish water. Diluting lowers it, drying up raises it. To decide whether to water today, measure and compare with the crop’s limit.') },
        keyPoints: [
          { svg: defPic, alt: defAlt, text: q('4‰ là 4 g muối trong 1 000 g nước lợ.', '4‰ is 4 g of salt in 1,000 g of brackish water.') },
          { svg: dilutePic, alt: diluteAlt, text: q('Thêm nước ngọt thì độ mặn giảm.', 'Adding fresh water lowers the salinity.') },
          { svg: dryPic, alt: dryAlt, text: q('Nước bay hơi, muối ở lại, độ mặn tăng.', 'Water evaporates, salt stays, salinity rises.') },
          { svg: highPic, alt: highAlt, text: q('Mùa khô, nước lớn đẩy nước mặn vào sâu.', 'In the dry season high tides push salt water inland.') },
          { svg: limitPic, alt: limitAlt, text: q('Mỗi cây có một mức chịu mặn riêng.', 'Each crop has its own salt limit.') },
          { svg: meterPic, alt: meterAlt, text: q('Đo tại chỗ rồi mới quyết định tưới.', 'Measure on the spot, then decide.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Độ mặn là nồng độ của muối trong nước. Ở đó con tính theo 100 g dung dịch, ở đây tính theo 1 000 g.', 'Salinity is the concentration of salt in water. There you worked with 100 g of solution, here with 1,000 g.') },
          { lesson: 'b7-plant-transport', note: q('Ở đó con theo nước đi từ rễ lên lá. Muối nhiều quanh rễ làm chặng đầu tiên ấy khó hơn.', 'There you followed water from root to leaf. Too much salt around the roots makes that first stage harder.') }
        ]
      },
      practice: {
        questions: [
          mc('c8sw-p1', 'connect', 3, q('Nối với bài Nước ở lớp 4, nước bay hơi rồi ngưng tụ. Khay nước lợ đậy kính nghiêng, phơi nắng cả ngày. Giọt nước đọng dưới kính chảy vào cốc. Chiều tối, nước ở hai chỗ thế nào?', 'Linked to Water in grade 4: water evaporates, then condenses. A tray of salty water under sloping glass stands in the sun all day. Drops under the glass run into the cup. What is the water like in the two places by evening?'),
            q('Cốc gần như ngọt, khay mặn hơn trước', 'Cup nearly fresh, tray saltier than before'), q('Hơi nước bay lên mà không mang theo muối.', 'The vapour rises without taking the salt along.'), [
              [q('Cốc và khay đều mặn như lúc đầu', 'Cup and tray both as salty as at first'), q('Muốn sang được cốc, nước phải thành hơi. Muối có bay theo không?', 'To reach the cup, water must become vapour. Does salt go with it?')],
              [q('Cốc mặn hơn khay, vì giọt nước đậm', 'Cup saltier than tray, as drops are strong'), q('Giọt nước ấy vốn là hơi vừa đọng lại. Trong hơi có gì?', 'Those drops were vapour a moment ago. What is in vapour?')],
              [q('Cốc gần như ngọt, khay cũng nhạt đi', 'Cup nearly fresh, tray less salty too'), q('Muối trong khay không đi đâu cả. Còn nước trong khay thì sao?', 'The salt in the tray has not gone anywhere. What about the water there?')]
            ], q('Cách này gọi là chưng cất. Nó tách được nước khỏi muối, nhưng mỗi ngày chỉ được ít nước, nên khó đủ tưới cả vườn.', 'This is distillation. It does separate water from salt, but gives only a little each day, so it can hardly water a whole garden.'),
            { svg: stillPic, alt: q('Khay nước lợ dưới tấm kính nghiêng, nắng chiếu vào. Các giọt nước dưới kính chảy về một cái cốc.', 'A tray of salty water under sloping glass, in the sun. Drops under the glass run down to a cup.') }),
          { id: 'c8sw-p2', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi ngày, một gốc cây nhận 40 kg nước tưới có độ mặn 1,5‰. Suốt 30 ngày không có giọt mưa nào. Bao nhiêu gam muối đã theo nước vào đất quanh gốc cây ấy?', 'Every day one tree gets 40 kg of water with a salinity of 1.5‰. There is no rain at all for 30 days. How many grams of salt has the water carried into the soil around that tree?'),
            answer: 1800, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 60, feedback: q('Đó là muối của một ngày. Người ta tưới bao nhiêu ngày?', 'That is the salt from one day. For how many days did they water?') },
              { value: 18000, feedback: q('Con đã tính như phần trăm. ‰ là số gam trong bao nhiêu gam nước?', 'You worked as if it were a percentage. ‰ means grams in how many grams of water?') },
              { value: 1.8, feedback: q('Số này tính bằng ki-lô-gam. Đề hỏi đơn vị nào?', 'This number is in kilograms. Which unit does the question ask for?') }
            ],
            wrongFeedback: q('Con tìm số gam muối trong 1 kg nước trước, rồi trong 40 kg, rồi mới tính cho cả tháng.', 'First find the grams of salt in 1 kg of water, then in 40 kg, and only then for the whole month.'),
            explain: q('1 kg nước có 1,5 g muối, vậy mỗi ngày có 40 · 1,5 = 60 g. Sau 30 ngày là 30 · 60 = 1 800 g, gần 2 kg muối. Nước chỉ hơi lợ mà tưới lâu vẫn có thể làm đất mặn dần.', '1 kg of water holds 1.5 g of salt, so each day brings 40 · 1.5 = 60 g. After 30 days that is 30 · 60 = 1,800 g, almost 2 kg. Even weakly salty water can slowly make soil salty.') },
          mc('c8sw-p3', 'find-error', 0, q('Lu có 100 kg nước 2‰. Lan đổ thêm 100 kg nước mưa rồi nói: “Độ mặn còn một nửa. Vậy nếu tưới hết cả lu, muối vào đất cũng chỉ còn một nửa.” Lan sai ở đâu?', 'A jar holds 100 kg of water at 2‰. Lan adds 100 kg of rain water and says: “The salinity is halved. So if we use the whole jar, only half as much salt goes into the soil.” What is her mistake?'),
            q('Số gam muối trong lu vẫn như cũ', 'The jar still holds as many grams of salt'), q('Nước nhiều gấp đôi, còn muối thì không mất đi đâu.', 'There is twice as much water, but no salt has left.'), [
              [q('Độ mặn vẫn là 2‰ chứ không giảm', 'The salinity is still 2‰, not lower'), q('Mỗi 1 000 g nước lúc này có còn chừng ấy gam muối như trước không?', 'Does each 1,000 g now hold as many grams of salt as before?')],
              [q('Độ mặn tăng gấp đôi, vì lu đầy hơn', 'The salinity doubles, as the jar is fuller'), q('Nước mưa đem thêm nước. Nó có đem thêm muối không?', 'Rain brings more water. Does it bring more salt?')]
            ], q('Pha loãng vẫn có ích, vì rễ gặp nước nhạt hơn. Nhưng muốn đất nhận ít muối đi thì phải tưới ít nước ấy hơn, hoặc dùng nước ngọt.', 'Diluting still helps, as the roots meet weaker water. But for the soil to get less salt, you must use less of that water or use fresh water.')),
          { id: 'c8sw-p4', type: 'order', kind: 'explain',
            prompt: q('Cô Út cần lấy nước sông vào ao mà không để nước mặn lọt vào. Con xếp các việc theo thứ tự.', 'Ut needs to fill the pond from the river without letting salt water in. Put the jobs in order.'),
            items: [{ text: q('Xem bản tin, chọn ngày độ mặn được báo là thấp', 'Read the forecast and pick a day with low salinity') }, { text: q('Đến ngày đã chọn, đợi nước ròng', 'On that day, wait for low tide') }, { text: q('Đo nước ngay chỗ định bơm', 'Measure the water right where the pump will go') }, { text: q('Thấy số đo dưới mức cây chịu thì bắt đầu bơm', 'Start pumping once the reading is below the crop’s limit') }, { text: q('Đang bơm vẫn đo lại, số tăng quá mức thì tắt máy', 'Keep measuring while pumping; stop if it climbs too high') }],
            wrongFeedback: q('Con hỏi ở mỗi bước: việc này cần biết trước điều gì? Có việc nào làm xong rồi thì không sửa lại được?', 'At each step ask: what must be known before this? Is there a job that cannot be undone afterwards?'),
            explain: q('Bản tin giúp chọn ngày, con nước giúp chọn giờ, còn số đo mới cho phép bơm. Nước mặn đã vào ao thì cả ao nước ngọt cũ cũng mặn theo.', 'The forecast picks the day, the tide picks the hour, and the reading gives permission. Once salt water gets into the pond, the fresh water already there turns salty too.') },
          mc('c8sw-p5', 'explain', 1, q('Hình ghi độ mặn của hai nguồn nước (giả sử) và mức nước nên dùng cho từng cây. Ao chỉ còn ít nước, kênh thì nhiều. Vườn có cả hai loại cây. Nên chia nước thế nào?', 'The picture shows the salinity of two sources (made up) and the limit for each crop. The pond has little water left; the canal has plenty. The garden has both crops. How should the water be shared out?'),
            q('Nước ao cho sầu riêng, nước kênh cho dừa', 'Pond for the durian, canal for the coconuts'), q('Nước ngọt đang hiếm nên để dành cho cây không chịu được mặn.', 'Fresh water is scarce, so it is kept for the crop that cannot take salt.'), [
              [q('Trộn ao với kênh, rồi tưới cho cả hai', 'Mix pond and canal, then water both'), q('Kênh nhiều, ao ít. Trộn xong, nước còn dưới 0,3‰ được không?', 'There is much canal water and little pond water. Would the mixture stay below 0.3‰?')],
              [q('Nước ao cho dừa, nước kênh cho sầu riêng', 'Pond for the coconuts, canal for the durian'), q('Con đọc lại số ghi dưới từng cây. Cây nào chịu được 1,8‰?', 'Read the number under each tree again. Which one can take 1.8‰?')],
              [q('Nước kênh cho cả hai, nước ao để dành', 'Canal for both, and save the pond water'), q('Để dành là tốt. Nhưng trong lúc ấy cây nào phải nhận nước quá mặn?', 'Saving is good. But which tree gets water that is too salty meanwhile?')]
            ], q('Trộn vào là mất luôn phần nước ngọt quý. Dừa chịu mặn khá, nhưng tưới lâu ngày muối vẫn dồn trong đất, nên cũng chỉ tưới vừa đủ và đo thường xuyên.', 'Mixing would waste the precious fresh water. Coconuts take salt fairly well, but over time it still builds up in the soil, so give just enough and measure often.'),
            { svg: twoPic, alt: q('Ao ít nước 0,2‰. Kênh nhiều nước 1,8‰. Mức nên dùng: sầu riêng dưới 0,3‰, dừa khoảng 2‰ trở lại.', 'A pond with little water, 0.2‰. A canal with plenty, 1.8‰. Limits: durian below 0.3‰, coconut up to about 2‰.') }),
          mc('c8sw-p6', 'what-if', 2, q('Chú Tư có 10 m³ nước 0,8‰, phải giữ qua ba tháng nắng để tưới cây chịu dưới 1‰. Nếu chú để nước trong ao rộng và nông thay cho túi kín thì chú dễ gặp chuyện gì?', 'Tu has 10 m³ of water at 0.8‰ to keep through three sunny months, for crops that take water below 1‰. What is likely to happen if it is kept in a wide, shallow pond instead of a sealed bag?'),
            q('Vừa thiếu nước, vừa quá mặn cho cây', 'Too little water, and too salty for the crops'), q('Mặt nước rộng phơi nắng thì mất nước mà không mất muối.', 'A wide surface in the sun loses water but no salt.'), [
              [q('Thiếu nước, nhưng độ mặn vẫn như cũ', 'Too little water, but no change in salinity'), q('Múc nước đi thì đúng thế. Ở đây nước mất đi bằng cách nào?', 'That is true when water is scooped out. How is it lost here?')],
              [q('Đủ nước, nhưng quá mặn cho cây', 'Enough water, but too salty for the crops'), q('Muối từ đâu thêm vào mà nước vẫn đủ? Con nghĩ lại cái ao dưới nắng.', 'Where would extra salt come from, with no water lost? Think of the pond in the sun.')],
              [q('Thiếu nước, nhưng phần còn lại nhạt hơn', 'Too little water, but the rest is less salty'), q('Muốn nhạt hơn thì muối phải ra khỏi ao. Có đường nào không?', 'To be less salty, salt must leave the pond. Is there a way out?')]
            ], q('Nước 0,8‰ đã gần sát mức 1‰, chỉ bay hơi thêm một phần là vượt. Trữ nước thì nên chọn chỗ kín, ít nắng và có mặt nước hẹp.', 'Water at 0.8‰ is already close to 1‰, so losing a part of it is enough to pass the limit. Store water somewhere closed and shaded, with a small surface.'))
        ]
      },
      apply: {
        intro: q('Giờ con giúp mấy nhà vườn quyết định việc của họ.', 'Now help some growers with their own decisions.'),
        questions: [
          mc('c8sw-a1', 'real-world', 0, q('Mưa đầu mùa làm ruộng ngập nước lợ. Bác Sáu giữ nguyên nước ấy, chờ nắng cho cạn rồi mới gieo lúa. Đất vẫn mặn như trước mưa. Lẽ ra bác nên làm gì?', 'The first rains leave the field under brackish water. Sau keeps that water, waits for the sun to dry the field, then sows rice. The soil is as salty as before the rain. What should Sau have done?'),
            q('Tháo nước ấy đi, rồi hứng mưa mới vào', 'Drain that water, then catch new rain'), q('Muối chỉ rời ruộng khi có nước mang nó ra ngoài.', 'Salt leaves the field only when water carries it out.'), [
              [q('Chờ nắng lâu hơn cho muối bay hơi hết', 'Wait longer for the salt to evaporate too'), q('Đĩa nước biển phơi khô thì còn lại gì?', 'What is left when a dish of sea water dries out?')],
              [q('Bừa thật kĩ cho muối tan hết vào nước', 'Work the soil so all the salt dissolves'), q('Tan rồi thì muối ở trong nước. Nước ấy sau đó đi đâu?', 'Once dissolved, the salt is in the water. Where does that water go next?')]
            ], q('Nông dân gọi việc này là rửa mặn. Mưa hoà tan muối, rồi phải có đường cho nước ấy chảy ra. Làm vài lần, đo thấy nước đủ nhạt thì mới gieo.', 'Farmers call this washing out the salt. Rain dissolves the salt, and that water needs a way out. Repeat it a few times, and sow only when the reading is low enough.')),
          mc('c8sw-a2', 'real-world', 2, q('Hình là dự báo độ mặn (‰) lúc nước ròng (giả sử). Ao chỉ còn đủ nước cho 5 ngày, kể cả hôm đầu. Vườn không thể nhịn tưới. Muốn đổ đầy ao bằng nước nhạt nhất có thể, nên bơm hôm nào?', 'The picture shows forecast salinity (‰) at low tide (made up). The pond has enough water for 5 days, counting the first. The garden cannot go without water. To fill the pond with the freshest water possible, which day is best?'),
            q('Ngày 5', 'Day 5'), q('Nhạt nhất trong những ngày ao còn cầm cự được.', 'It is the freshest day while the pond still lasts.'), [
              [q('Ngày 1', 'Day 1'), q('Lấy sớm thì yên tâm. Nhưng nước hôm ấy so với những ngày sau thế nào?', 'Going early feels safe. But how does that day’s water compare with later ones?')],
              [q('Ngày 4', 'Day 4'), q('Hôm ấy nước khá nhạt. Ao có buộc cô phải lấy ngay chưa?', 'The water is fairly fresh then. Does the pond force you to pump yet?')],
              [q('Ngày 6', 'Day 6'), q('Cột ngày ấy thấp nhất. Con đọc lại xem ao còn nước tới bao giờ.', 'That bar is the lowest. Read again how long the pond lasts.')]
            ], q('Dự báo có thể sai, nên từ ngày 4 đã nên ra đo thử mỗi ngày. Nếu số đo thật lại tăng thì phải tính lại ngay.', 'A forecast can be wrong, so start measuring every day from day 4. If the real readings go up instead, plan again at once.'),
            { svg: daysPic, alt: q('Sáu cột độ mặn dự báo từ ngày đầu tới ngày cuối, lần lượt là 1,4; 1,6; 1,2; 0,8; 0,5; 0,3 phần nghìn.', 'Six bars of forecast salinity, from the first day to the last: 1.4; 1.6; 1.2; 0.8; 0.5; 0.3 parts per thousand.') }),
          { id: 'c8sw-a3', type: 'open', kind: 'real-world',
            prompt: q('Bác Năm kể: “Nước rạch tôi nếm chỉ hơi lợ. Tôi hứng đầy ba lu để hở ngoài sân, đem tưới sầu riêng con, còn thì đun sôi cho cháu uống.” Con chỉ ra ba chỗ chưa ổn và cách sửa.', 'Nam says: “The creek tastes only a little salty. I filled three open jars in the yard. I use them on the young durian trees and boil the rest for my grandchild to drink.” Point out three problems and how to fix them.'),
            points: [
              q('Nếm thì không biết số. Phải đo, rồi so với mức 0,3‰ của sầu riêng.', 'Tasting gives no number. Measure, then compare with 0.3‰ for durian.'),
              q('Đun sôi không bỏ được muối. Cho cháu uống nước ngọt sạch.', 'Boiling does not remove salt. Give the child clean fresh water.'),
              q('Lu để hở thì nước bay hơi, mặn thêm, muỗi đẻ trứng, em nhỏ có thể ngã vào. Phải đậy nắp.', 'Open jars lose water and get saltier; mosquitoes breed there and a small child could fall in. Cover them.')
            ],
            model: q('Bác mượn máy đo nhé, lưỡi không cho ra con số. Sầu riêng chỉ nên tưới nước dưới 0,3‰, nước đã nếm thấy lợ thì đừng tưới. Đun sôi diệt được mầm bệnh nhưng muối vẫn còn, cháu phải uống nước ngọt sạch. Lu thì bác đậy thật kín, vừa đỡ cạn, vừa tránh muỗi, em nhỏ cũng an toàn.',
              'A tongue cannot give a number, so please borrow a meter. Durian should only get water below 0.3‰, so do not use water that already tastes salty. Boiling kills germs but the salt stays, so your grandchild needs clean fresh water. Put tight lids on the three jars: less water is lost, mosquitoes stay out and small children are safe.'),
            explain: q('Bài làm tốt thay việc nếm bằng đo, tách chuyện diệt khuẩn với chuyện bỏ muối, và giữ nước trong đồ có nắp.', 'A good answer replaces tasting with measuring, keeps killing germs apart from removing salt, and stores water under a lid.') }
        ],
        mission: q('Con hoà một thìa cà phê muối vào một cốc nước, chia đều ra hai cái đĩa. Một đĩa bọc kín, một đĩa để hở, đặt cạnh nhau bên cửa sổ, nhớ dán nhãn “đừng uống”. Con đoán trước, rồi mỗi ngày nhìn mực nước và mép đĩa. Bốn ngày sau, con giải thích cho bố mẹ vì sao hai đĩa khác nhau.',
          'Dissolve a teaspoon of salt in a glass of water and share it equally between two dishes. Cover one tightly and leave the other open, side by side at a window, with a label “do not drink”. Guess first, then look at the water and the rim of each dish every day. After four days, explain to your parents why the dishes differ.')
      },
      review: {
        cards: [
          { id: 'c8sw-r1', front: q('Độ mặn 4‰ nghĩa là gì? Viết theo phần trăm là bao nhiêu?', 'What does a salinity of 4‰ mean? What is it as a percentage?'), back: q('4 g muối trong 1 000 g nước lợ, tức 0,4%.', '4 g of salt in 1,000 g of brackish water, or 0.4%.') },
          { id: 'c8sw-r2', front: q('Vì sao mùa khô nước sông gần biển hay bị mặn?', 'Why do rivers near the sea turn salty in the dry season?'), back: q('Nước thượng nguồn về ít, nước biển theo triều vào sâu trong sông.', 'Little water comes from upstream, so the tide pushes sea water far up the river.') },
          { id: 'c8sw-r3', front: q('Nước lợ bay hơi bớt thì độ mặn thế nào? Vì sao?', 'What happens to the salinity when some brackish water evaporates? Why?'), back: q('Tăng lên, vì nước bay đi còn muối ở lại.', 'It rises, because water leaves and the salt stays.') },
          { id: 'c8sw-r4', front: q('Đun sôi, lọc vải, chưng cất: cách nào tách được muối khỏi nước?', 'Boiling, straining through cloth, distilling: which one separates salt from water?'), back: q('Chưng cất. Hơi nước ngưng lại là nước gần như ngọt, muối ở lại.', 'Distilling. The condensed vapour is nearly fresh water; the salt stays behind.') },
          { id: 'c8sw-r5', front: q('Muốn biết nước sông hôm nay tưới được không thì làm gì?', 'How do you find out whether today’s river water is fit for a crop?'), back: q('Đo ngay chỗ lấy nước, rồi so với mức chịu mặn của cây.', 'Measure where you take the water, then compare with the crop’s salt limit.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
