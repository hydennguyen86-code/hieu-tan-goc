/* Lesson: b8-toxin-chain — Chất độc lâu phân huỷ đi theo chuỗi thức ăn, cá và thuỷ ngân (KHTN 8, Chương VIII Bài 44, 47). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm hoặc bản tóm tắt thì ghi rõ):
 * - Vi khuẩn biến thuỷ ngân thành methylmercury; cá lớn ăn nhiều cá nhỏ nên dễ có nhiều; đốt than là nguồn lớn; thai nhi và trẻ nhỏ dễ bị hại nhất;
 *   nhiệt kế không thuỷ ngân thay được: WHO, Mercury and health, https://www.who.int/news-room/fact-sheets/detail/mercury-and-health .
 *   Công ước Minamata về thuỷ ngân thông qua năm 2013 (cùng trang WHO; trang của Công ước không mở được).
 * - Lấy vào nhanh hơn thải ra thì tích lại, nồng độ tăng từ con mồi tới con săn: US EPA, https://www.epa.gov/salish-sea/toxics-food-web .
 *   Tảo lấy methylmercury từ nước, sinh vật thải methylmercury chậm: USGS FS-216-95 (chỉ đọc trích đoạn tìm kiếm).
 * - Cá lớn ăn cá khác và cá sống lâu có nhiều hơn; làm sạch hay nấu không làm bớt thuỷ ngân vì nó ở khắp phần thịt; nên ăn nhiều loại cá; cơ thể thải thuỷ ngân
 *   mất nhiều tháng: US FDA, https://www.fda.gov/food/consumers/questions-answers-fdaepa-advice-about-eating-fish-those-who-might-become-or-are-pregnant-or .
 *   Lợi ích của cá; loại nên chọn (cá cơm, cá mòi, cá rô phi, cá hồi, tôm) và loại nên tránh (cá kiếm, cá mập, cá ngừ mắt to) với người mang thai, cho con bú
 *   và trẻ em: https://www.fda.gov/food/consumers/advice-about-eating-fish .
 * - Số đo trung bình (mg/kg) cá cơm 0,016; cá mòi 0,013; cá rô phi 0,013; cá hồi tươi 0,022; cá mập 0,979; cá kiếm 0,995: US FDA 1990–2012,
 *   https://www.fda.gov/food/environmental-contaminants-food/mercury-levels-commercial-fish-and-shellfish-1990-2012 .
 * - Việt Nam: QCVN 8-2:2011/BYT (Bộ Y tế) cho phép methyl thuỷ ngân tối đa 0,5 mg/kg ở cá thường, 1,0 mg/kg ở cá ăn thịt (cá mập, cá kiếm, cá ngừ…);
 *   bản PDF: https://hsinchu.bsmi.gov.tw/wSite/public/Attachment/f1535015001288.pdf . Bài không in số này. Chưa mở được lời khuyên ăn cá riêng của Bộ Y tế.
 * - DDT theo nước xuống sông, vào cây cỏ, cá rồi đại bàng, tích trong mỡ, vỏ trứng mỏng và nứt khi ấp; cấm năm 1972; 417 cặp năm 1963, 9 789 cặp năm 2007
 *   (48 bang phía nam): US FWS, https://www.fws.gov/story/2007-05/bald-eagle-numbers-soaring-0 . Bảo vệ nơi ở cũng góp phần: Federal Register 2007-07-09 (trích đoạn).
 *   DDT rất bền, tích trong mô mỡ: US EPA, https://www.epa.gov/ingredients-used-pesticide-products/ddt-brief-history-and-status .
 * - Pyrethrin: chuột thải hơn 85% trong hai ngày, mau phân huỷ ngoài nắng, rất độc với cá: NPIC, https://npic.orst.edu/factsheets/pyrethrins.html .
 * - Pin, nhiệt kế, bóng đèn có thuỷ ngân, đem đốt thì thuỷ ngân bay ra: US EPA, https://www.epa.gov/mercury/basic-information-about-mercury .
 *   Nhiệt kế vỡ: https://www.epa.gov/mercury/what-do-if-mercury-thermometer-breaks ; không dùng máy hút bụi: Tuổi Trẻ 2024-07-11 dẫn bác sĩ BV Bạch Mai,
 *   https://tuoitre.vn/nhiet-ke-vo-nguy-hiem-nhiem-doc-thuy-ngan-nguy-co-lon-neu-dung-may-hut-bui-don-20240711195330453.htm .
 *   Việt Nam: pin thải là chất thải nguy hại, để riêng (Công văn 9368/BTNMT-KSONMT 2023, Thông tư 35/2024/TT-BTNMT, trích đoạn); bao gói thuốc bảo vệ thực vật
 *   bỏ vào bể chứa riêng (Thông tư liên tịch 05/2016, trích đoạn).
 * - Vi nhựa có ở nhiều bậc nhưng chưa thấy dấu hiệu rõ là tăng dần theo bậc, còn thiếu số liệu: Miller và cs. 2020 (PubMed, tóm tắt), https://doi.org/10.1371/journal.pone.0240792 .
 * Hình vẽ để hiểu, không theo tỉ lệ; số chấm đỏ chỉ minh hoạ. Số trong câu hỏi là số giả sử, trừ số về pyrethrin. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', BROWN = '#7c2d12', SEA = '#bfe3f7';
  /** Two languages; in Vietnamese a number stays on one line with its thousands and its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:\d{3}|mg|kg|g|tuổi|năm|ngày|cặp|viên)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function sea(x, y, w, h) { return '<rect class="sea" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + SEA + '"/>'; }
  function spread(x, y, w, h, n, draw) { var s = ''; for (var i = 1; i <= n; i++) s += draw(n1(x + w * ((i * 0.618) % 1)), n1(y + h * ((i * 0.5698) % 1)), i); return s; }
  /** Red dots: the toxin. */
  function dots(x, y, w, h, n, r) { return spread(x, y, w, h, n, function (a, b) { return '<circle class="hg" cx="' + a + '" cy="' + b + '" r="' + (r || 3) + '" fill="#dc2626"/>'; }); }
  function algae(x, y, w, h, n) { return spread(x, y, w, h, n, function (a, b, i) { return '<circle class="alga" cx="' + a + '" cy="' + b + '" r="' + (4 + i % 3) + '" fill="#16a34a"/>'; }); }
  /** A small fish; n red dots inside. */
  function small(x, y, k, n) { return at(x, y, k, path('M-16,0 L-32,-11 L-32,11 Z', LINE, 2, '#fdba74') + '<ellipse cx="2" cy="0" rx="21" ry="11" fill="#fdba74" stroke="' + LINE + '" stroke-width="2"/><circle cx="14" cy="-3" r="2.4" fill="' + INK + '"/>' + (n ? dots(-10, -5, 18, 11, n, 2.6) : '')); }
  /** A big hunter; sword = true draws a swordfish. */
  function big(x, y, k, n, sword) {
    return at(x, y, k, (sword ? path('M58,0 L104,-3', LINE, 5) : '') + path('M-54,0 L-86,-28 L-76,0 L-86,28 Z', LINE, 2.5, '#94a3b8') + path('M-12,-24 L4,-46 L18,-22 Z', LINE, 2.5, '#94a3b8') +
      '<ellipse cx="0" cy="0" rx="62" ry="26" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="42" cy="-6" r="3.6" fill="' + INK + '"/>' + (n ? dots(-42, -14, 72, 30, n, 3) : ''));
  }
  function legs(c) { return path('M-6,18 V34 M8,18 V34', c, 3); }
  function eagle(x, y, k, n) { return at(x, y, k, legs('#ca8a04') + path('M-22,4 L-44,20 L-26,18 Z', LINE, 2, '#f8fafc') + '<ellipse cx="0" cy="2" rx="27" ry="18" fill="#7c4a1e" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="26" cy="-16" r="12" fill="#f8fafc" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M37,-19 Q50,-18 47,-6 L37,-11 Z', LINE, 2, '#facc15') + '<circle cx="29" cy="-18" r="2.4" fill="' + INK + '"/>' + (n ? dots(-19, -9, 36, 22, n, 2.3) : '')); }
  function heron(x, y, k) { return at(x, y, k, path('M-4,16 V40 M6,16 V40', '#ca8a04', 3) + path('M18,-6 Q34,-18 24,-34', '#ffffff', 9) + path('M18,-6 Q34,-18 24,-34', '#64748b', 2) + '<ellipse cx="0" cy="2" rx="26" ry="15" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="24" cy="-34" r="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M32,-36 L54,-31 L32,-30 Z', LINE, 2, '#facc15') + '<circle cx="26" cy="-36" r="2" fill="' + INK + '"/>'); }
  function duck(x, y, k) { return at(x, y, k, legs('#ea580c') + path('M-20,0 L-40,-12 L-30,8 Z', LINE, 2, '#fef08a') + '<ellipse cx="0" cy="4" rx="27" ry="16" fill="#fef08a" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="24" cy="-14" r="11" fill="#fef08a" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M34,-16 H50 Q50,-8 34,-9 Z', LINE, 2, '#fb923c') + '<circle cx="27" cy="-16" r="2.3" fill="' + INK + '"/>'); }
  function plant(x, y) { return '<rect x="' + (x - 40) + '" y="' + (y - 34) + '" width="80" height="34" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2.5"/><rect x="' + (x - 26) + '" y="' + (y - 82) + '" width="20" height="48" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M' + (x - 14) + ',' + (y - 92) + ' q8,-20 32,-12 q14,-16 34,-2', '#64748b', 8); }
  function nest(x, y, cracked) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="21" ry="28" fill="#fefce8" stroke="' + LINE + '" stroke-width="' + (cracked ? 1.5 : 4) + '"/>' + (cracked ? path('M' + (x - 20) + ',' + (y - 4) + ' l11,9 l8,-13 l9,14 l11,-10', INK, 2.5) : '') + path('M' + (x - 46) + ',' + (y + 22) + ' Q' + x + ',' + (y + 52) + ' ' + (x + 46) + ',' + (y + 22), '#92400e', 9); }
  function battery(x, y) { return '<rect x="' + (x - 14) + '" y="' + (y - 26) + '" width="28" height="52" rx="4" fill="#fbbf24" stroke="' + LINE + '" stroke-width="2.5"/><rect x="' + (x - 6) + '" y="' + (y - 33) + '" width="12" height="7" fill="#64748b" stroke="' + LINE + '" stroke-width="2"/><rect x="' + (x - 14) + '" y="' + (y + 2) + '" width="28" height="24" rx="4" fill="' + INK + '"/>'; }
  function thermo(x, y) { return '<rect x="' + (x - 6) + '" y="' + (y - 34) + '" width="12" height="56" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M' + x + ',' + (y - 8) + ' V' + (y + 24), '#94a3b8', 4) + '<circle cx="' + x + '" cy="' + (y + 26) + '" r="9" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2.5"/>'; }
  function bottle(x, y) { return path('M' + (x - 8) + ',' + (y - 32) + ' H' + (x + 8) + ' V' + (y - 18) + ' L' + (x + 18) + ',' + (y - 6) + ' V' + (y + 30) + ' H' + (x - 18) + ' V' + (y - 6) + ' L' + (x - 8) + ',' + (y - 18) + ' Z', LINE, 2.5, '#86efac') + path('M' + (x - 8) + ',' + (y + 2) + ' l16,16 M' + (x + 8) + ',' + (y + 2) + ' l-16,16', RED, 4); }

  /* Hook: the eggs crack, the river water holds almost nothing. */
  var figHook = card(eagle(88, 62, 1.35, 0) + nest(200, 74, true) + path('M8,150 Q100,132 200,150 Q300,168 392,150 V212 H8 Z', '#60a5fa', 2, SEA) + dots(40, 164, 320, 34, 4, 3) + small(300, 180, 1, 0) + lab(318, 60, 'trứng nứt', 'cracked egg') + lab(200, 242, 'nước chỉ có rất ít DDT', 'very little DDT in the water'), 274);

  /* Chain 1: how it builds up. */
  var figEnter = card(plant(90, 122) + S.arrow(190, 60, 262, 118, RED) + sea(20, 122, 360, 82) + dots(40, 140, 320, 46, 16) + lab(284, 48, 'khói đốt than', 'coal smoke') + lab(200, 234, 'thuỷ ngân xuống nước', 'mercury reaches water', RED), 266);
  var figAlgae = card(sea(20, 16, 360, 144) + algae(50, 34, 300, 108, 26) + dots(52, 38, 300, 104, 9, 3) + lab(200, 194, 'tảo lấy vào từng chút', 'algae take in a little', GREEN), 226);
  var figStay = card(sea(20, 16, 360, 150) + algae(38, 46, 62, 90, 12) + S.arrow(116, 92, 154, 92, LINE) + small(238, 90, 2.3, 7) + S.arrow(300, 92, 352, 92, '#94a3b8', 3) + lab(200, 198, 'vào nhiều, ra rất chậm', 'much in, little out', RED), 230);
  var figBig = card(sea(20, 16, 360, 164) + small(68, 46, 0.9, 2) + small(64, 82, 0.9, 2) + small(70, 118, 0.9, 2) + small(64, 154, 0.9, 2) + small(126, 62, 0.9, 2) + small(126, 134, 0.9, 2) + S.arrow(156, 98, 194, 98, LINE) + big(292, 100, 1.05, 26) + lab(94, 212, 'nhiều cá nhỏ', 'many small fish') + lab(296, 212, 'một cá lớn', 'one big fish', RED), 244);

  /* Chain 2. */
  function tag(x, y, vi, en, art) { return '<rect x="' + x + '" y="' + y + '" width="184" height="150" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 112, vi, en); }
  function clock(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="32" fill="#ffffff" stroke="' + LINE + '" stroke-width="4"/>' + path('M' + x + ',' + (y - 20) + ' V' + y + ' L' + (x + 15) + ',' + (y + 9), LINE, 4); }
  var figTwo = card(tag(10, 12, 'lâu phân huỷ', 'lasts long', clock(60, 60) + dots(106, 34, 60, 52, 10, 4)) + tag(206, 12, 'lâu thải ra', 'leaves slowly', small(292, 62, 1.9, 8)), 176);
  var figEagle = card(nest(74, 56, true) + S.arrow(140, 60, 196, 60, GREEN) + nest(270, 56, false) + eagle(352, 62, 0.72, 0) + lab(74, 134, '1963', '1963') + lab(74, 164, '417 cặp', '417 pairs', RED) + lab(290, 134, '2007', '2007') + lab(290, 164, '9 789 cặp', '9,789 pairs', GREEN), 196);
  var figGood = card('<ellipse cx="130" cy="84" rx="104" ry="54" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><ellipse cx="130" cy="84" rx="78" ry="38" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>' + small(134, 84, 2, 0) + path('M306,102 C254,66 274,30 306,56 C338,30 358,66 306,102 Z', RED, 3, '#fecaca') + lab(130, 168, 'đạm, omega-3', 'protein, omega-3') + lab(306, 168, 'tốt cho tim', 'good for heart'), 200);
  var figCare = card('<circle cx="110" cy="38" r="20" fill="#fcd9b6" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M90,36 Q92,12 112,14 Q134,16 130,44', INK, 6) + path('M94,60 H124 Q152,92 134,148 H88 Z', LINE, 2.5, '#c4b5fd') + '<circle cx="280" cy="76" r="17" fill="#fcd9b6" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M264,72 Q268,54 282,56 Q298,58 296,72', INK, 5) + path('M262,96 H298 L306,148 H254 Z', LINE, 2.5, '#fde68a') + lab(110, 180, 'người mang thai', 'pregnant women') + lab(290, 180, 'trẻ nhỏ', 'small children'), 212);
  var figBurn = card(battery(60, 62) + thermo(110, 62) + S.arrow(140, 64, 178, 64, LINE) + path('M190,112 L198,64 H262 L270,112 Z', LINE, 3, '#cbd5e1') + path('M212,64 Q206,40 222,28 Q226,44 236,30 Q254,46 246,64 Z', '#c2410c', 2.5, '#fb923c') + path('M276,34 q20,-20 40,-2 q20,-14 34,2', '#64748b', 8) + dots(290, 42, 70, 60, 9, 3) + sea(284, 112, 104, 30) + lab(102, 146, 'pin, nhiệt kế', 'old devices') + lab(280, 176, 'thuỷ ngân bay ra', 'mercury gets out', RED), 208);

  function cell(x, y, art, vi, en, fill) { return '<rect x="' + x + '" y="' + y + '" width="184" height="132" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 100, vi, en, fill); }
  var figSummary = card(cell(10, 10, algae(40, 26, 124, 50, 16) + dots(44, 28, 120, 48, 2), 'tảo', 'algae') + cell(206, 10, small(300, 52, 1.6, 3), 'cá nhỏ', 'small fish') +
    cell(10, 152, big(106, 204, 0.86, 9), 'cá lớn', 'big fish') + cell(206, 152, eagle(292, 194, 1.15, 15), 'đại bàng', 'eagle'), 296);

  /* p1: three birds of one lake and what each one lives on. */
  function up(x, y1, y2) { return S.arrow(x, y1, x, y2, LINE, 4); }
  var figBirds = card(duck(64, 46, 0.9) + heron(192, 52, 0.9) + eagle(318, 48, 0.9, 0) + lab(68, 108, 'vịt', 'duck') + lab(200, 108, 'cò', 'heron') + lab(328, 108, 'đại bàng', 'eagle') +
    up(68, 306, 142) + up(200, 306, 246) + small(204, 224, 1.1, 0) + up(200, 204, 142) + up(328, 306, 280) + small(332, 262, 1.1, 0) + up(328, 244, 218) + big(332, 188, 0.62, 0) + up(328, 162, 142) + '<rect x="16" y="312" width="368" height="30" rx="10" fill="#dcfce7"/>' + algae(28, 318, 344, 18, 30) + lab(200, 370, 'tảo và bèo', 'algae and duckweed', GREEN), 402);
  /* p4: four rows, one number each. */
  var ROWS = [['tảo', 'algae', '0,002', '0.002'], ['tôm nhỏ', 'small shrimp', '0,006', '0.006'], ['cá nhỏ', 'small fish', '0,03', '0.03'], ['cá lớn', 'big fish', '0,12', '0.12']];
  var figTable = card('<rect x="14" y="12" width="372" height="56" rx="8" fill="#dbeafe"/>' + lab(34, 38, 'sinh vật', 'living thing', INK, 'start') + lab(290, 38, 'mg mỗi kg', 'mg per kg') + ROWS.map(function (r, i) { var y = 72 + i * 58; return '<rect x="14" y="' + y + '" width="372" height="54" rx="8" fill="' + (i % 2 ? '#f1f5f9' : '#ffffff') + '"/>' + lab(34, y + 23, r[0], r[1], INK, 'start') + lab(290, y + 23, r[2], r[3], BLUE); }).join(''), 312);

  var altStay = q('Cá nhỏ ăn nhiều tảo. Trong thân cá có nhiều chấm đỏ, chỉ một mũi tên mảnh đi ra.', 'A small fish eats lots of algae. Its body holds many red dots, and only a thin arrow leads out.');
  var altBig = q('Sáu con cá nhỏ, mỗi con hai chấm đỏ. Mũi tên chỉ sang một con cá lớn có dày đặc chấm đỏ.', 'Six small fish with two red dots each. An arrow leads to one big fish full of red dots.');
  var altTwo = q('Hai thẻ: chiếc đồng hồ cạnh các chấm đỏ còn nguyên, và con cá giữ nhiều chấm đỏ trong thân.', 'Two cards: a clock beside red dots that are still there, and a fish keeping many red dots inside.');
  var altGood = q('Đĩa cá cạnh một trái tim.', 'A plate of fish beside a heart.');
  var altBurn = q('Pin và nhiệt kế cũ bị đem đốt. Chấm đỏ theo khói bay ra rồi rơi xuống nước.', 'Old batteries and a thermometer are burnt. Red dots leave with the smoke and fall into water.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-toxin-chain',
    version: 1,
    minutes: 30,
    summary: q('Nước sông chỉ có rất ít chất độc, vì sao vẫn đáng lo? Và ta ăn cá thế nào cho khôn?', 'A river holds only a trace of a toxin, so why does it still matter? And how do we eat fish wisely?'),
    terms: [q('chuỗi thức ăn', 'food chain'), q('nồng độ', 'concentration'), q('tích luỹ sinh học', 'bioaccumulation'), q('khuếch đại sinh học', 'biomagnification'), q('thuỷ ngân', 'mercury'), q('methylmercury', 'methylmercury'), q('thuốc trừ sâu', 'pesticide'), q('vi nhựa', 'microplastics')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV Thời Tiết', verified: '2026-12-26', title: q('Cảnh báo nguy cơ từ thuỷ ngân trong đại dương', 'Mercury in the ocean (Vietnamese)'), url: 'https://www.youtube.com/watch?v=BadUlAlLpoQ' },
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-26', title: q('Nếu vẫn đang vứt pin vào thùng rác thì hãy dừng ngay', 'Stop throwing batteries in the bin (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xkHUIZOqPz8' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-26', title: q('Khuếch đại sinh học và chuyện chất độc (tiếng Anh)', 'Biomagnification and the Trouble with Toxins'), url: 'https://www.youtube.com/watch?v=TZk6vcmLcKw' }
    ],
    steps: {
      hook: {
        scenario: q('Những năm 1960 ở Mỹ, vỏ trứng đại bàng mỏng tới mức nứt ngay khi chim mẹ ấp. Thủ phạm là DDT, một thuốc trừ sâu. Chẳng ai phun thuốc lên đại bàng, còn nước sông chỉ có rất ít DDT.', 'In the 1960s in the USA, eagle eggshells were so thin that they cracked under the mother bird. The cause was DDT, a pesticide. Nobody sprayed the eagles, and river water held very little DDT.'),
        prompt: q('Con đoán xem, phần lớn DDT vào cơ thể đại bàng bằng đường nào?', 'How did most of the DDT get into the eagles?'),
        figure: { svg: figHook, alt: q('Đại bàng đứng cạnh ổ có quả trứng nứt. Dưới sông có một con cá, trong nước chỉ có vài chấm đỏ.', 'An eagle beside a nest with a cracked egg. In the river below are one fish and only a few red dots.') },
        options: [
          { text: q('Từ thuốc bay trong gió mà chim hít phải', 'From spray in the wind that the birds breathed in') },
          { text: q('Từ những con cá chim ăn suốt nhiều năm', 'From the fish they ate year after year') },
          { text: q('Từ nước sông mà chim uống mỗi ngày', 'From the river water they drank every day') }
        ],
        answer: 1,
        reveal: q('Nhiều nhất là từ cá. Nhưng cá cũng sống trong chính dòng nước có rất ít DDT ấy. Vậy vì sao trong cá lại nhiều hơn trong nước, và trong đại bàng còn nhiều hơn nữa?', 'Mostly from the fish. But the fish lived in that same water with very little DDT. So why did fish hold more than the water, and eagles even more?')
      },
      explore: {
        intro: q('Con đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu. Các tình huống ở trò 1 là giả sử. Số đo cá ở trò 2 là số thật.', 'Guess first, then see the result. Only the first guess of each case counts. The cases in game 1 are made up (suppose). The fish values in game 2 are real.'),
        widget: 'b8-toxin-chain/build-up',
        tasks: [
          { id: 'b8tc-t1', auto: true, text: q('Mở Dồn lại hay vơi đi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Builds up or drops. Get 4 cases right on the first guess.') },
          { id: 'b8tc-t2', auto: true, text: q('Mở Ai mang nhiều hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who carries more. Get 4 cases right on the first guess.') },
          { id: 'b8tc-t3', auto: false, text: q('Con nhớ lại các loại cá nhà mình ăn tuần này. Loại nào nhỏ, loại nào to và chuyên ăn cá khác? Nghĩ xong thì đánh dấu.', 'Think of the fish your family ate this week. Which were small, and which were big hunters of other fish? Tick when you have thought about it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ một chút trong nước tới rất nhiều trong cá lớn', 'From a trace in water to a lot in a big fish'),
            items: [
              { svg: figEnter, alt: q('Khói từ nhà máy đốt than mang chấm đỏ xuống biển.', 'Smoke from a coal plant carries red dots down to the sea.'), text: q('Khói đốt than và chất thải đưa thuỷ ngân xuống sông biển. Vi khuẩn biến nó thành methylmercury, một chất độc.', 'Coal smoke and waste bring mercury into rivers and seas. Bacteria turn it into methylmercury, a toxin.') },
              { svg: figAlgae, alt: q('Nhiều chấm tảo xanh trong nước, xen vài chấm đỏ.', 'Many green algae in the water with a few red dots among them.'), text: q('Tảo lấy methylmercury từ nước. Mỗi hạt tảo chỉ mang một chút xíu.', 'Algae take methylmercury from the water. Each one carries only a trace.') },
              { svg: figStay, alt: altStay, text: q('Con vật nhỏ ăn nhiều tảo. Methylmercury vào nhanh, ra rất chậm nên ở lại trong mình. Đó là tích luỹ sinh học.', 'Small animals eat lots of algae. Methylmercury comes in fast and leaves slowly, so it stays in the body. This is bioaccumulation.') },
              { svg: figBig, alt: altBig, text: q('Cá lớn ăn cá nhỏ suốt nhiều năm. Càng lên bậc cao, mỗi kilôgam càng nhiều chất độc. Đó là khuếch đại sinh học.', 'A big fish eats small fish for years. At each step, a kilogram of body carries more toxin. This is biomagnification.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Nước chỉ có chút xíu thì chẳng sao”? Chưa chắc. Phải xem thêm chất ấy ở lại trong cơ thể bao lâu.', '“Only a trace in the water, so no worry”? Not always. Ask how long the substance stays in a body.') },
          { type: 'check', question: mc('b8tc-c1', 'explain',
            q('Pyrethrin là thuốc trừ sâu rất độc với cá. Chuột ăn phải thì hai ngày thải ra hơn 85%. Nó có dễ dồn lên theo chuỗi thức ăn như DDT không?', 'Pyrethrin is a pesticide, very toxic to fish. Mice that eat it get rid of over 85% in two days. Does it easily build up along a food chain as DDT does?'), [
              [q('Có, vì chất nào càng độc thì càng dễ dồn lên', 'Yes, because the more toxic it is, the more it builds up'), q('Độc là gây hại nhiều hay ít. Con thử hỏi thêm: ăn vào rồi, nó còn trong mình con vật mấy ngày?', 'Toxic tells how much harm it does. Ask one more thing: once eaten, how many days does it stay in the animal?')],
              [q('Khó, vì còn rất ít để truyền sang con ăn nó', 'Hardly, because little is left to pass to the next eater'), q('Phần lớn đã ra ngoài trước khi con vật bị ăn.', 'Most of it is gone before the animal is eaten.'), true],
              [q('Có, vì thuốc trừ sâu nào cũng bền như nhau', 'Yes, because all pesticides last equally long'), q('Con so hai ngày của chất này với chuyện DDT ở lại trong đại bàng.', 'Compare the two days of this substance with DDT staying in eagles.')],
              [q('Không, vì nó chỉ gây hại cho mỗi loài cá thôi', 'No, because it harms nothing except fish'), q('Nó là chất trừ sâu mà. Gây hại cho loài nào cũng chưa cho biết nó ở lại bao lâu.', 'It is made to kill insects. And whom it harms does not tell you how long it stays.')]
            ], q('Độc và dồn lên là hai chuyện khác nhau. Chất không dồn lên vẫn có thể giết cá ngay lúc nó chảy xuống ao.', 'Being toxic and building up are two different things. A substance that does not build up can still kill fish the moment it runs into a pond.')) },
          {
            type: 'chain',
            title: q('Chất nào đáng lo, và ta làm gì', 'Which substances matter, and what we do'),
            items: [
              { svg: figTwo, alt: altTwo, text: q('Chất dồn lên mạnh thường vừa lâu phân huỷ, vừa lâu ra khỏi cơ thể. Methylmercury và DDT đều như thế.', 'Substances that build up strongly usually break down slowly and leave the body slowly. Methylmercury and DDT both do.') },
              { svg: figEagle, alt: q('Năm 1963: trứng nứt, 417 cặp đại bàng. Năm 2007: trứng lành, 9 789 cặp.', 'In 1963: a cracked egg, 417 pairs of eagles. In 2007: a whole egg, 9,789 pairs.'), text: q('Năm 1972 Mỹ cấm DDT, nơi ở của đại bàng cũng được bảo vệ. Từ 417 cặp, đại bàng đông lại dần.', 'In 1972 the USA banned DDT, and eagle habitat was protected too. From 417 pairs, the eagles slowly came back.') },
              { svg: figGood, alt: altGood, text: q('Cá có đạm, omega-3, vitamin D, tốt cho não và tim. Ta không bỏ cá, chỉ chọn loại ít thuỷ ngân.', 'Fish has protein, omega-3 and vitamin D, good for brain and heart. We keep eating fish and just choose low-mercury kinds.') },
              { svg: figCare, alt: q('Một người mang thai và một em nhỏ.', 'A pregnant woman and a small child.'), text: q('Não thai nhi và trẻ nhỏ đang lớn nên dễ bị hại. Người mang thai, trẻ nhỏ cần theo lời khuyên y tế.', 'The brains of unborn babies and small children are still growing and are harmed more easily. They should follow health advice.') },
              { svg: figBurn, alt: altBurn, text: q('Một số pin và nhiệt kế có thuỷ ngân. Đốt chung với rác, thuỷ ngân theo khói bay ra rồi lại xuống nước.', 'Some batteries and thermometers contain mercury. Burnt with rubbish, it leaves with the smoke and ends up in water again.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Người ta đã thấy vi nhựa trong động vật ở nhiều bậc. Chúng có dồn dần lên như methylmercury không thì vẫn đang được nghiên cứu.', 'Microplastics have been found in animals at many levels. Whether they build up the way methylmercury does is still being studied.') },
          { type: 'callout', kind: 'warning', text: q('Hạt thuỷ ngân, pin chảy nước, chai thuốc trừ sâu: con không chạm, không ngửi. Tránh xa và gọi người lớn.', 'Mercury beads, leaking batteries, pesticide bottles: do not touch or sniff them. Stay away and call an adult.') },
          { type: 'check', question: mc('b8tc-c2', 'real-world',
            q('Bé Na 4 tuổi mê cá kiếm nướng, tuần nào cũng đòi. Mẹ muốn Na vẫn được ăn cá mà nhận ít thuỷ ngân. Cách nào hợp nhất?', 'Na, aged 4, loves grilled swordfish and asks for it every week. Mum wants her to keep eating fish but take in little mercury. Which way fits best?'), [
              [q('Vẫn cá kiếm, nhưng nướng thật kĩ và lâu hơn', 'Still swordfish, but grilled longer and well done'), q('Lửa nóng diệt được vi khuẩn. Nhưng thuỷ ngân nằm khắp phần thịt, nấu lâu có làm nó ít đi không?', 'Heat kills bacteria. But mercury sits all through the flesh. Would longer cooking make it less?')],
              [q('Vẫn cá kiếm, nhưng lột da và bỏ hết phần đầu', 'Still swordfish, but with the skin and head removed'), q('Phần Na ăn là thịt cá. Con nghĩ xem thuỷ ngân có chỉ nằm ở da và đầu không.', 'Na eats the flesh. Does mercury sit only in the skin and the head?')],
              [q('Bỏ hẳn mọi loại cá, chuyển sang ăn thịt heo', 'Give up every kind of fish and eat pork instead'), q('Làm vậy Na mất cả omega-3 trong cá. Mẹ muốn Na vẫn ăn cá mà.', 'Then Na also loses the omega-3 in fish. Mum wants her to keep eating fish.')],
              [q('Đổi sang cá cơm, cá rô phi, cá hồi, thay phiên nhau', 'Switch to anchovy, tilapia and salmon in turn'), q('Các loại này đo thấy rất ít thuỷ ngân, lại đủ chất.', 'These kinds are measured with very little mercury and are still nourishing.'), true]
            ], q('Cơ quan y tế Mỹ khuyên trẻ em và người mang thai tránh cá kiếm, cá mập, cá ngừ mắt to, và ăn nhiều loại cá ít thuỷ ngân. Lỡ ăn một bữa thì không cần hoảng. Băn khoăn thì hỏi bác sĩ.', 'US health agencies advise children and pregnant women to avoid swordfish, shark and bigeye tuna and to eat a variety of low-mercury fish. One meal is no reason to panic. If in doubt, ask a doctor.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: tảo có rất ít chấm đỏ, cá nhỏ có ít, cá lớn có nhiều, đại bàng có nhiều nhất.', 'Four boxes: algae with very few red dots, small fish with a few, big fish with many, an eagle with the most.') },
        keyPoints: [
          { svg: figStay, alt: altStay, text: q('Chất vào nhanh, ra chậm thì tích lại trong cơ thể.', 'What enters fast and leaves slowly builds up in the body.') },
          { svg: figBig, alt: altBig, text: q('Càng lên bậc cao, mỗi kilôgam cơ thể càng nhiều chất độc.', 'Higher up the chain, each kilogram holds more toxin.') },
          { svg: figTwo, alt: altTwo, text: q('Chất lâu phân huỷ, lâu thải ra mới dồn lên nhiều.', 'Only what lasts and leaves slowly builds up much.') },
          { svg: figGood, alt: altGood, text: q('Vẫn ăn cá, chọn cá nhỏ và đổi nhiều loại.', 'Keep eating fish: small ones, many kinds.') },
          { svg: figBurn, alt: altBurn, text: q('Giữ chất độc lâu phân huỷ lại trước khi nó ra sông biển.', 'Stop long-lasting toxins before they reach rivers and seas.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Mũi tên trong chuỗi thức ăn chỉ chiều thức ăn đi. Chất độc lâu phân huỷ cũng đi theo đúng chiều ấy.', 'Arrows in a food chain show where the food goes. Long-lasting toxins travel the same way.') },
          { lesson: 'b8-environment', note: q('Bài ấy nói về ô nhiễm và cách bảo vệ môi trường. Ở đây con thấy vì sao chỉ một chút chất độc cũng đáng giữ lại.', 'That lesson covers pollution and protection. Here you see why even a trace of some toxins is worth keeping out.') }
        ]
      },
      practice: {
        questions: [
          mc('b8tc-p1', 'connect',
            q('Hình vẽ ba loài chim ở một hồ có ít thuỷ ngân. Giả sử mỗi loài chỉ ăn đúng như hình và sống lâu như nhau. Nhớ lại các bậc của chuỗi thức ăn: một kilôgam cơ thể loài nào mang nhiều thuỷ ngân nhất?', 'The picture shows three birds at a lake with a little mercury. Suppose each eats only what is shown and all live equally long. Remember the steps of a food chain: a kilogram of which bird holds the most mercury?'), [
              [q('Vịt, vì nó ăn thẳng thứ mọc trong nước hồ', 'The duck, as it eats what grows in the lake itself'), q('Tảo và bèo lấy thuỷ ngân từ nước, mỗi hạt chỉ một chút. Đã có con nào gom lại trước vịt chưa?', 'Algae and duckweed take only a trace from the water. Has any animal gathered it before the duck?')],
              [q('Cò, vì mỗi ngày nó lội và đứng lâu dưới nước', 'The heron, as it stands in the water for hours'), q('Nước hồ có rất ít. Con nhìn theo mũi tên thức ăn, đừng nhìn chỗ chim đứng.', 'The water holds very little. Follow the food arrows, not where the bird stands.')],
              [q('Đại bàng, vì thức ăn của nó đã qua nhiều bậc', 'The eagle, as its food has passed the most steps'), q('Thuỷ ngân được gom thêm một lần ở cá nhỏ, một lần nữa ở cá lớn.', 'Mercury was gathered once in the small fish and again in the big fish.'), true],
              [q('Cả ba như nhau, vì cùng sống quanh một hồ nước', 'All the same, as they live around one lake'), q('Cùng hồ nhưng có ăn cùng món không? Con đếm số con vật nằm dưới mỗi loài chim.', 'Same lake, but the same food? Count the animals below each bird.')]
            ], q('Muốn đoán nhanh, con đếm xem thức ăn đã đi qua mấy con vật. Ngoài đời còn phải xem con vật sống bao lâu và nặng bao nhiêu.', 'For a quick guess, count how many animals the food has passed through. In real life, age and weight matter too.'),
            { svg: figBirds, alt: q('Vịt ăn tảo và bèo. Cò ăn cá nhỏ, cá nhỏ ăn tảo. Đại bàng ăn cá lớn, cá lớn ăn cá nhỏ, cá nhỏ ăn tảo.', 'The duck eats algae and duckweed. The heron eats small fish, which eat algae. The eagle eats big fish, which eat small fish, which eat algae.') }),
          {
            id: 'b8tc-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cả đời một con cá lớn ăn 60 kg cá nhỏ, mỗi kilôgam có 0,02 mg thuỷ ngân. Nó giữ lại một nửa số thuỷ ngân ấy và nay nặng 4 kg. Mỗi kilôgam cá lớn có mấy mg thuỷ ngân?', 'Suppose a big fish eats 60 kg of small fish in its life, with 0.02 mg of mercury per kilogram. It keeps half of that mercury and now weighs 4 kg. How many mg of mercury are in each kilogram of the big fish?'),
            answer: 0.15, tolerance: 0.001, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 0.6, feedback: q('Đó là thuỷ ngân trong cả con cá. Đề hỏi trong mỗi kilôgam.', 'That is the mercury in the whole fish. The question asks for each kilogram.') },
              { value: 0.3, feedback: q('Con đã tính như cá giữ lại tất cả. Con đọc lại phần cá giữ được.', 'You counted as if the fish kept everything. Read again how much it keeps.') }
            ],
            wrongFeedback: q('Con đi từng bước: cả đời ăn vào bao nhiêu mg, giữ lại bao nhiêu, rồi chia đều cho khối lượng con cá.', 'Go step by step: how many mg it ate, how many it kept, then share that over the weight of the fish.'),
            explain: q('Ăn vào 60 · 0,02 = 1,2 mg, giữ lại 0,6 mg, chia cho 4 kg được 0,15 mg mỗi kilôgam. Thức ăn chỉ có 0,02 mg mỗi kilôgam, vậy cá lớn đã gấp 7,5 lần.', 'It ate 60 · 0.02 = 1.2 mg and kept 0.6 mg; over 4 kg that is 0.15 mg per kilogram. Its food had only 0.02 mg per kilogram, so the big fish has 7.5 times as much.')
          },
          mc('b8tc-p3', 'find-error',
            q('Giả sử một mẻ cá cơm 1 000 kg có 20 mg thuỷ ngân. Một tảng cá kiếm 10 kg có 10 mg. An nói: “Cá cơm có tới 20 mg, vậy ăn cá cơm nhận nhiều thuỷ ngân hơn.” An sai ở đâu?', 'Suppose a 1,000 kg catch of anchovies holds 20 mg of mercury in all. A 10 kg piece of swordfish holds 10 mg. An says: “Anchovies have 20 mg, so eating anchovies gives you more mercury.” Where is An wrong?'), [
              [q('An so hai tổng mà quên hai bên nặng khác nhau', 'An compared totals and forgot the weights differ'), q('Bữa ăn chỉ vài trăm gam, đâu ai ăn hết cả mẻ cá.', 'A meal is a few hundred grams; nobody eats the whole catch.'), true],
              [q('An tưởng cá cơm có thuỷ ngân, thật ra không có', 'An thinks anchovies hold mercury, but they have none'), q('Đề cho cả mẻ có 20 mg, nên cá cơm vẫn có một ít.', 'The catch holds 20 mg, so anchovies do have a little.')],
              [q('An phải so một con cá cơm với cả tảng cá kiếm', 'An should compare one anchovy with the whole piece'), q('Một con cá cơm nhẹ hơn tảng cá kiếm rất nhiều. So như vậy đã công bằng chưa?', 'One anchovy is far lighter than that piece. Would that be a fair comparison?')],
              [q('An quên cá cơm sống gần bờ, cá kiếm ở ngoài khơi', 'An forgot anchovies live near shore, swordfish far out'), q('Nơi sống có thể khác, nhưng câu của An dựa trên con số nào?', 'They may live in different places, but which number did An rely on?')]
            ], q('Chia ra thì cá cơm có 0,02 mg, cá kiếm có 1 mg trong mỗi kilôgam. Cùng một đĩa cá nặng như nhau, đĩa cá kiếm nhiều gấp 50 lần.', 'Divide it out: anchovies hold 0.02 mg and swordfish 1 mg per kilogram. For two plates of the same weight, the swordfish has 50 times as much.')),
          mc('b8tc-p4', 'compute',
            q('Bảng ghi số mg thuỷ ngân trong mỗi kilôgam sinh vật ở một vùng nước (số giả sử). Từ bậc nào sang bậc nào thì nồng độ tăng gấp nhiều lần nhất?', 'The table gives mg of mercury per kilogram of living things in one stretch of water (assumed values). Between which two steps does the concentration multiply the most?'), [
              [q('Từ tảo sang tôm nhỏ', 'From algae to small shrimp'), q('Con lấy 0,006 chia cho 0,002 rồi so với các bước khác.', 'Divide 0.006 by 0.002, then compare with the other steps.')],
              [q('Từ tôm nhỏ sang cá nhỏ', 'From small shrimp to small fish'), q('0,03 : 0,006 cho số lần lớn nhất trong ba bước.', '0.03 : 0.006 gives the largest factor of the three.'), true],
              [q('Từ cá nhỏ sang cá lớn', 'From small fish to big fish'), q('Bước này cộng thêm nhiều nhất. Đề hỏi gấp mấy lần, con thử chia xem.', 'This step adds the most. The question asks how many times, so try dividing.')],
              [q('Bước nào cũng gấp như nhau', 'Every step multiplies the same'), q('Con chia số dưới cho số ngay trên nó, làm cả ba lần. Kết quả có bằng nhau không?', 'Divide each number by the one just above it, three times. Are the results equal?')]
            ], q('Ba bước lần lượt gấp 3, gấp 5 và gấp 4 lần. Từ tảo tới cá lớn, nồng độ đã gấp 3 · 5 · 4 = 60 lần, dù mỗi bước trông không lớn lắm.', 'The three steps multiply by 3, 5 and 4. From algae to big fish that makes 3 · 5 · 4 = 60 times, though no single step looks huge.'),
            { svg: figTable, alt: q('Bảng: tảo 0,002; tôm nhỏ 0,006; cá nhỏ 0,03; cá lớn 0,12 mg mỗi kilôgam.', 'Table: algae 0.002; small shrimp 0.006; small fish 0.03; big fish 0.12 mg per kilogram.') }),
          {
            id: 'b8tc-p5', type: 'order', kind: 'real-world',
            prompt: q('Con đang ở trong phòng thì chiếc nhiệt kế thuỷ ngân rơi vỡ. Con xếp các việc theo thứ tự an toàn.', 'You are in a room when a mercury thermometer falls and breaks. Put the actions in a safe order.'),
            items: [
              { text: q('Con bước tránh chỗ vỡ và ra khỏi phòng', 'You step around the spill and leave the room') },
              { text: q('Con báo ngay cho người lớn trong nhà', 'You tell an adult at home at once') },
              { text: q('Người lớn mở cửa sổ, đóng cửa sang phòng khác', 'The adult opens windows and shuts doors to other rooms') },
              { text: q('Người lớn gom các hạt thuỷ ngân vào túi kín', 'The adult gathers the mercury beads into a sealed bag') },
              { text: q('Để phòng thoáng gió cả ngày rồi con mới vào lại', 'The room airs for a full day before you go back in') }
            ],
            wrongFeedback: q('Con hỏi hai điều: ai không được ở lại gần, và phòng phải thế nào trước khi có người cúi xuống dọn?', 'Ask two things: who must not stay near, and how should the room be before anyone bends down to clean?'),
            explain: q('Thuỷ ngân bay hơi, hít vào thì hại. Máy hút bụi và chổi làm nó tản ra thêm. Đổ xuống cống thì nó theo nước ra sông, vào chuỗi thức ăn.', 'Mercury gives off vapour that is harmful to breathe. A vacuum cleaner or a broom spreads it. Poured down a drain, it can reach rivers and the food chain.')
          },
          {
            id: 'b8tc-p6', type: 'numeric', kind: 'what-if',
            prompt: q('Giả sử mỗi tuần chú Ba ăn 500 g cá lớn có 0,6 mg thuỷ ngân mỗi kilôgam. Nếu chú đổi 400 g trong đó sang cá nhỏ có 0,05 mg mỗi kilôgam thì mỗi tuần chú nhận mấy mg thuỷ ngân?', 'Suppose Uncle Ba eats 500 g of big fish a week, with 0.6 mg of mercury per kilogram. If he swaps 400 g of it for small fish with 0.05 mg per kilogram, how many mg of mercury does he take in each week?'),
            answer: 0.08, tolerance: 0.0005, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 0.02, feedback: q('Con mới tính phần cá nhỏ. Chú Ba còn ăn thêm gì nữa?', 'You counted only the small fish. What else does Uncle Ba still eat?') },
              { value: 80, feedback: q('Con chưa đổi gam sang kilôgam.', 'You have not changed grams to kilograms.') }
            ],
            wrongFeedback: q('Con đổi gam ra kilôgam, tính riêng từng loại cá rồi mới cộng lại.', 'Change grams to kilograms, work out each kind of fish, then add.'),
            explain: q('Cá lớn còn 0,1 · 0,6 = 0,06 mg, cá nhỏ 0,4 · 0,05 = 0,02 mg, cộng lại 0,08 mg. Trước khi đổi là 0,3 mg. Vẫn ăn 500 g cá mà thuỷ ngân bớt hơn hai phần ba.', 'Big fish now gives 0.1 · 0.6 = 0.06 mg and small fish 0.4 · 0.05 = 0.02 mg, 0.08 mg in all. Before the change it was 0.3 mg. The same 500 g of fish brings less than a third of the mercury.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để chọn mẫu xét nghiệm, dọn đồ cũ cho đúng và trả lời một tin đồn.', 'Use what you have learned to choose a test sample, clear out old things properly and answer a rumour.'),
        mission: q('Cùng bố mẹ ghi tên các loại cá nhà mình ăn trong một tuần. Con đánh dấu loại nhỏ và loại to chuyên ăn cá khác. Rồi nhờ bố mẹ hỏi xem gần nhà có chỗ nào nhận pin cũ.', 'With your parents, list the fish your family eats in one week. Mark the small kinds and the big hunters. Then ask your parents to find out where old batteries are collected near your home.'),
        questions: [
          mc('b8tc-a1', 'real-world',
            q('Đội khảo sát muốn biết sớm một cái hồ có bị nhiễm thuỷ ngân hay không, dù chỉ rất ít. Tiền chỉ đủ xét nghiệm một mẫu trước. Nên lấy mẫu nào để dễ đo thấy nhất?', 'A team wants to find out early whether a lake has mercury in it, even a trace. There is money for only one sample at first. Which sample makes it easiest to detect?'), [
              [q('Một chai nước múc ở chính giữa lòng hồ', 'A bottle of water from the middle of the lake'), q('Nếu hồ nhiễm rất ít, máy có dễ đo được một chút ấy trong nước không?', 'If there is only a trace, how easily could a machine find it in the water?')],
              [q('Một nắm tảo xanh vớt được ở sát ven bờ', 'A handful of green algae from near the shore'), q('Tảo đã gom được một chút. Còn mẫu nào được gom thêm nhiều lần nữa không?', 'Algae have gathered a little. Is there a sample where it was gathered several more times?')],
              [q('Một mẻ cá con mới nở được vài ba ngày', 'A batch of baby fish that hatched days ago'), q('Cá con mới ăn được mấy bữa, thời gian tích lại còn quá ngắn.', 'Baby fish have eaten only a few meals, so there was little time to build up.')],
              [q('Một con cá lóc to, sống nhiều năm rồi', 'A large snakehead that is several years old'), q('Nó săn cá khác và đã ăn cá trong hồ suốt nhiều năm.', 'It hunts other fish and has fed in the lake for years.'), true]
            ], q('Con vật cuối chuỗi giống như cuốn sổ ghi lại nhiều năm của cái hồ. Nếu nó có nhiều thuỷ ngân, đội mới đo tiếp các loài khác rồi báo cho người dân nên ăn loại nào.', 'The animal at the end of the chain is like a diary of the lake over many years. If it holds much mercury, the team tests other species and then tells people which fish to eat.')),
          mc('b8tc-a2', 'real-world',
            q('Dọn kho, nhà con thấy 6 viên pin cũ, một nhiệt kế thuỷ ngân còn nguyên và nửa chai thuốc trừ sâu hết hạn. Cách nào giữ được chất độc khỏi sông ngòi và chuỗi thức ăn?', 'Clearing the shed, your family finds 6 old batteries, an unbroken mercury thermometer and half a bottle of expired pesticide. Which way keeps the toxins out of rivers and food chains?'), [
              [q('Dốc thuốc xuống cống, rửa chai rồi bỏ thùng rác', 'Pour the pesticide down the drain, rinse the bottle, bin it'), q('Nước cống và nước rửa chai chảy về đâu?', 'Where do the drain and the rinsing water flow to?')],
              [q('Gom hết vào thùng sắt rồi đốt cho cháy sạch', 'Put everything in a metal drum and burn it all up'), q('Thuỷ ngân có cháy mất đi không, hay nó theo khói bay ra?', 'Does mercury burn away, or does it leave with the smoke?')],
              [q('Người lớn để riêng, đậy kín, hỏi phường nơi nhận', 'Adults keep them apart, sealed, and ask where to hand them in'), q('Chất độc nằm yên trong đồ đựng cho tới khi tới đúng nơi xử lí.', 'The toxins stay in their containers until they reach the right place.'), true],
              [q('Đào một cái hố thật sâu sau vườn rồi chôn cả ba', 'Dig a very deep hole in the garden and bury all three'), q('Vài năm nữa vỏ pin gỉ thủng. Nước mưa ngấm qua đó rồi đi đâu?', 'In a few years the battery cases rust through. Where does the rain seeping past them go?')]
            ], q('Ba món này là rác nguy hại nên không bỏ chung với rác thường. Vỏ chai thuốc ngoài đồng cũng có bể chứa riêng. Lần sau mua nhiệt kế, nhà con có thể chọn loại điện tử.', 'These three are hazardous waste and do not go in the ordinary bin. Empty pesticide bottles from fields have their own collection tanks too. Next time, your family can buy a digital thermometer.')),
          {
            id: 'b8tc-a3', type: 'open', kind: 'explain',
            prompt: q('Nhóm chat của họ hàng có tin: “Cá biển đầy thuỷ ngân, từ nay đừng ai ăn cá nữa!” Dì Hoa đang mang thai đọc xong rất lo. Con viết vài câu trả lời cả nhóm.', 'A message in the family chat says: “Sea fish is full of mercury, nobody should eat fish any more!” Aunt Hoa, who is pregnant, is very worried. Write a few sentences to the group.'),
            points: [
              q('Nói phần đúng của tin: cá có thuỷ ngân, nhiều nhất ở cá to, sống lâu, chuyên ăn cá khác.', 'Say what is true: fish contain mercury, most of all big, long-living hunters of other fish.'),
              q('Nói phần sai: không phải cá nào cũng nhiều. Cá nhỏ có rất ít, mà cá lại nhiều chất tốt.', 'Say what is wrong: not all fish hold much. Small fish have very little, and fish is nourishing.'),
              q('Đưa ra việc làm: chọn cá nhỏ, đổi nhiều loại. Dì Hoa hỏi thêm bác sĩ khám thai.', 'Say what to do: choose small fish and vary the kinds. Aunt Hoa asks her doctor.')
            ],
            model: q('Tin này chỉ đúng một phần ạ. Cá kiếm, cá mập to và sống lâu nên có nhiều thuỷ ngân. Còn cá cơm, cá mòi, cá rô phi có rất ít, lại nhiều đạm và omega-3. Nhà mình vẫn nên ăn cá, chọn cá nhỏ và đổi loại mỗi bữa. Dì Hoa tránh mấy loại to kia và hỏi thêm bác sĩ nhé.', 'This message is only partly true. Swordfish and shark are big and live long, so they hold a lot of mercury. Anchovies, sardines and tilapia have very little, with plenty of protein and omega-3. Let us keep eating fish, choose small ones and vary them. Aunt Hoa can skip those big fish and ask her doctor to be sure.'),
            explain: q('Tin đồn dễ lan khi có một nửa là thật. Con giữ lại phần thật, sửa phần sai, rồi chỉ cho mọi người một việc làm được ngay.', 'Rumours spread easily when half of them is true. Keep the true part, correct the rest, then give people one thing they can do right away.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8tc-r1', front: q('Vì sao methylmercury tích lại trong cơ thể cá?', 'Why does methylmercury build up in a fish?'), back: q('Vì nó vào theo thức ăn nhanh hơn nó ra khỏi cơ thể.', 'Because it comes in with food faster than it leaves the body.') },
          { id: 'b8tc-r2', front: q('Khuếch đại sinh học là gì?', 'What is biomagnification?'), back: q('Càng lên bậc cao của chuỗi thức ăn, mỗi kilôgam cơ thể càng mang nhiều chất độc lâu phân huỷ.', 'Going up a food chain, each kilogram of body holds more of a long-lasting toxin.') },
          { id: 'b8tc-r3', front: q('Chất rất độc có luôn dồn lên theo chuỗi thức ăn không?', 'Does a very toxic substance always build up along the food chain?'), back: q('Không. Chất mau phân huỷ hoặc mau ra khỏi cơ thể thì khó dồn lên, dù nó vẫn có thể gây hại ngay.', 'No. If it breaks down or leaves the body fast, it hardly builds up, though it can still do harm at once.') },
          { id: 'b8tc-r4', front: q('Muốn so thuỷ ngân trong hai loại cá thì so số nào?', 'Which number do you compare for mercury in two kinds of fish?'), back: q('So số mg trong mỗi kilôgam, không so tổng số mg.', 'Compare the mg per kilogram, not the total mg.') },
          { id: 'b8tc-r5', front: q('Ăn cá thế nào để được lợi mà ít thuỷ ngân?', 'How do you get the good of fish with little mercury?'), back: q('Chọn cá nhỏ, đổi nhiều loại. Người mang thai và trẻ nhỏ tránh cá kiếm, cá mập, cá ngừ mắt to và theo lời khuyên của y tế.', 'Choose small fish and vary the kinds. Pregnant women and small children avoid swordfish, shark and bigeye tuna and follow health advice.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
