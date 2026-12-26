/* Lesson: b8-food-safety — Vi khuẩn trong thức ăn, cất món thừa, đọc nhãn, xử trí khi nghi ngộ độc (KHTN 8, Chương VII Bài 32). */
/* Nguồn đã mở đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Vùng 4–60 °C vi khuẩn sinh sôi nhanh, tủ lạnh 4 °C trở xuống chỉ kìm chứ không diệt, cất trong 2 giờ, chia hộp nông, hâm kĩ và chỉ hâm một lần, đồ sống ở ngăn dưới đồ chín,
 *   rã đông trong tủ lạnh, mua đồ lạnh sau cùng, thớt riêng cho đồ sống và đồ chín: Trung tâm An toàn Thực phẩm Hồng Kông (CFS), "Năm chìa khoá đảm bảo an toàn thực phẩm", bản tiếng Việt, 11/2025,
 *   https://www.cfs.gov.hk/english/food_leg/files/5_keys_brochure_v.pdf .
 * - 2 giờ, còn 1 giờ khi trên 90 °F (32 °C), không rã đông trên bàn, chia hộp nông rồi cất tủ: CDC (2025-11-24), https://www.cdc.gov/food-safety/prevention/index.html .
 * - Nấu diệt được tụ cầu nhưng không phá được độc tố của nó; phát bệnh sau 30 phút tới 8 giờ: CDC (2026-10-28), https://www.cdc.gov/staph-food-poisoning/about/index.html .
 * - Món thừa trông và ngửi vẫn bình thường mà vẫn có thể gây bệnh: Health Canada (2026-12-16), https://www.canada.ca/en/health-canada/services/general-food-safety-tips/food-safety-tips-leftovers.html .
 * - Ăn món thừa trong 48 giờ: Food Standards Agency, Anh (2017-12-18), https://www.gov.uk/government/publications/how-to-chill-freeze-and-defrost-food-safely/how-to-chill-freeze-and-defrost-food-safely .
 * - Gà sống không cần rửa, nước bắn đưa vi khuẩn đi; thớt riêng: CDC (2024-04-29), https://www.cdc.gov/food-safety/foods/chicken.html .
 * - Dấu hiệu nặng (tiêu chảy ra máu, sốt trên 102 °F, nôn tới mức không giữ được nước, tiểu ít, khô miệng, chóng mặt): CDC (2025-11-24), https://www.cdc.gov/food-safety/signs-symptoms/index.html .
 * - Uống từng ngụm nhỏ, dung dịch bù nước, trẻ dưới 12 tuổi không uống thuốc cầm tiêu chảy, khi nào gọi cấp cứu: NHS (2024-12-19), https://www.nhs.uk/conditions/food-poisoning/ .
 *   Ở Việt Nam, bác sĩ Bệnh viện Đại học Y Dược TP HCM cũng dặn uống oresol từng ngụm, không tự uống thuốc chống nôn hay cầm tiêu chảy: VnExpress (2024-09-22), https://vnexpress.net/xu-tri-khi-ngo-doc-thuc-pham-4792601.html .
 * - Mỗi năm 866 triệu người, gần 1 trên 9 người, ốm vì đồ ăn nhiễm bẩn (ước tính cho năm 2021): WHO (2026-06-04), https://www.who.int/news-room/fact-sheets/detail/food-safety .
 * - 10 nguyên tắc của Cục An toàn thực phẩm (nấu kĩ, ăn ngay, đun kĩ lại, không để lẫn sống và chín): https://giaoduc.net.vn/muon-tranh-ngo-doc-hay-lam-theo-loi-khuyen-cua-cuc-an-toan-thuc-pham-post203482.gd (2019-10-19).
 * Khác nhau giữa các nguồn: bản 10 nguyên tắc cũ của WHO, báo Thanh tra đăng lại năm 2014, ghi giữ quá 5 giờ thì để dưới 10 °C hoặc trên 60 °C
 *   (https://thanhtra.com.vn/y-te-8CCF74D5E/10-nguyen-tac-vang-ve-ve-sinh-an-toan-thuc-pham-3852075B.html). Bài dạy mức chặt hơn: 2 giờ (trời nóng 1 giờ), 4 °C trở xuống, ăn trong 2 ngày.
 * Số trong đồ thị, trong các món ở hội trại và số chấm vi khuẩn là số giả sử, chỉ cho thấy chiều thay đổi. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#15803d', BLUE = '#1d4ed8', LINE = '#334155', TOX = '#7e22ce', WOOD = '#92400e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="3"/>'; }
  function at(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }

  /* Germs: green = alive, grey and crossed = dead; purple diamonds = toxin. */
  function live(x, y) { return '<ellipse class="live" cx="' + x + '" cy="' + y + '" rx="7" ry="5" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>'; }
  function dead(x, y) { return '<ellipse class="dead" cx="' + x + '" cy="' + y + '" rx="7" ry="5" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' + path('M' + (x - 5) + ',' + (y - 7) + ' l10,14', '#64748b', 2); }
  function toxin(x, y) { return '<path class="toxin" d="M' + x + ',' + (y - 7) + ' l6,7 l-6,7 l-6,-7 Z" fill="#e9d5ff" stroke="' + TOX + '" stroke-width="2.5"/>'; }
  function many(x, y, n, cols, dx, dy, one) { var s = ''; for (var i = 0; i < n; i++) s += one(x + dx * (i % cols), y + dy * Math.floor(i / cols)); return s; }

  function pot(cx, y, fill) {   // a cooking pot, 120 wide, 74 high
    return path('M' + (cx - 60) + ',' + (y + 22) + ' h-14 v16 h14 M' + (cx + 60) + ',' + (y + 22) + ' h14 v16 h-14', LINE, 5) + '<path d="M' + (cx - 60) + ',' + y + ' H' + (cx + 60) + ' V' + (y + 58) + ' q0,16 -16,16 H' + (cx - 44) + ' q-16,0 -16,-16 Z" fill="' + (fill || '#cbd5e1') + '" stroke="' + LINE + '" stroke-width="3"/>';
  }
  function table(x, w, y) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + 22) + ',' + y + ' v34 M' + (x + w - 22) + ',' + y + ' v34', WOOD, 7); }
  function sun(cx, cy) { return '<circle class="sun" cx="' + cx + '" cy="' + cy + '" r="15" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>' + path('M' + cx + ',' + (cy - 21) + ' v-8 M' + cx + ',' + (cy + 21) + ' v8 M' + (cx - 21) + ',' + cy + ' h-8 M' + (cx + 21) + ',' + cy + ' h8', '#b45309', 3); }
  function hand(cx, cy, r, deg, w) { var a = deg * Math.PI / 180; return '<path class="hand" d="M' + cx + ',' + cy + ' L' + n1(cx + r * Math.sin(a)) + ',' + n1(cy - r * Math.cos(a)) + '" fill="none" stroke="' + INK + '" stroke-width="' + w + '"/>'; }
  /** A clock face showing h o'clock; `shade` hours before h are coloured. */
  function clock(cx, cy, r, h, shade, color) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>', i, a;
    if (shade) { a = (h - shade) * Math.PI / 6; var b = h * Math.PI / 6, k = r - 3; s += '<path class="shade" data-h="' + shade + '" d="M' + cx + ',' + cy + ' L' + n1(cx + k * Math.sin(a)) + ',' + n1(cy - k * Math.cos(a)) + ' A' + k + ',' + k + ' 0 0 1 ' + n1(cx + k * Math.sin(b)) + ',' + n1(cy - k * Math.cos(b)) + ' Z" fill="' + color + '"/>'; }
    for (i = 0; i < 12; i++) { a = i * Math.PI / 6; s += path('M' + n1(cx + (r - 9) * Math.sin(a)) + ',' + n1(cy - (r - 9) * Math.cos(a)) + ' L' + n1(cx + (r - 3) * Math.sin(a)) + ',' + n1(cy - (r - 3) * Math.cos(a)), LINE, 2); }
    return s + hand(cx, cy, r * 0.5, h * 30, 5) + hand(cx, cy, r * 0.74, 0, 3);
  }

  var figHook = card(clock(66, 64, 38, 12) + clock(334, 64, 38, 6) + pot(200, 66, '#fdba74') + path('M140,60 H260 M200,60 v-12 M188,46 h24', LINE, 6) + S.arrow(112, 24, 288, 24) + table(144, 112, 146) + lab(69, 142, 'giữa trưa', 'midday') + lab(330, 142, 'chập tối', 'evening'), 200);

  /* Thermometer: 100 °C at y = 30, 0 °C at y = 230. */
  function yT(t) { return 230 - 2 * t; }
  var figZone = card('<rect class="zone" x="96" y="' + yT(60) + '" width="288" height="' + (yT(4) - yT(60)) + '" fill="#fee2e2"/>' + path('M96,' + yT(60) + ' H384 M96,' + yT(4) + ' H384', RED, 2.5, ' stroke-dasharray="7 5"') +
    '<rect x="44" y="18" width="26" height="222" rx="13" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><rect x="52" y="' + yT(60) + '" width="10" height="128" fill="' + RED + '"/><circle cx="57" cy="248" r="20" fill="' + RED + '" stroke="' + LINE + '" stroke-width="3"/>' +
    same(132, 96, '60 °C') + same(132, 250, '4 °C') + many(230, 60, 6, 6, 24, 0, dead) + many(118, 126, 22, 11, 25, 20, live) + lab(240, 186, 'vùng nguy hiểm', 'danger zone', RED) + many(230, 246, 6, 6, 24, 0, live), 286);
  function fridge(x, y, w, h) { return box(x, y, w, h, '#e0f2fe') + path('M' + (x + w / 2) + ',' + (y + 12) + ' v26 M' + (x + w / 2 - 12) + ',' + (y + 18) + ' l24,14 M' + (x + w / 2 + 12) + ',' + (y + 18) + ' l-24,14', '#0284c7', 3); }
  var figCold = card(fridge(20, 18, 150, 124) + many(50, 84, 6, 3, 44, 32, live) + S.arrow(184, 82, 222, 82) + box(236, 18, 146, 124, '#ffedd5') + many(254, 36, 30, 6, 22, 22, live) + lab(100, 176, 'trong tủ lạnh', 'in the fridge') + lab(309, 176, 'lấy ra ngoài', 'taken out'), 214);
  var figBoil = card(pot(200, 62, '#e0f2fe') + path('M170,50 q-10,-10 0,-20 q10,-10 0,-20 M200,50 q-10,-10 0,-20 q10,-10 0,-20 M230,50 q-10,-10 0,-20 q10,-10 0,-20', '#94a3b8', 4) + many(156, 84, 8, 4, 29, 28, dead) + path('M170,160 q-10,-12 0,-18 M200,160 q-10,-12 0,-18 M230,160 q-10,-12 0,-18', '#ea580c', 6) + lab(200, 194, 'sôi kĩ khắp nồi', 'boiling all through'), 232);
  var figToxin = card(box(16, 18, 158, 124, '#ffffff') + many(38, 40, 10, 5, 28, 52, live) + many(52, 66, 8, 4, 28, 52, toxin) + S.arrow(186, 80, 214, 80) + box(226, 18, 158, 124, '#ffffff') + many(248, 40, 10, 5, 28, 52, dead) + many(262, 66, 8, 4, 28, 52, toxin) + lab(95, 176, 'để lâu', 'left out') + lab(305, 176, 'sau khi đun', 'after boiling'), 214);

  function salad(cx, y) { return '<path d="M' + (cx - 50) + ',' + y + ' q8,-34 30,-20 q14,-26 32,-6 q28,-12 38,26 Z" fill="#86efac" stroke="' + GREEN + '" stroke-width="3"/><path d="M' + (cx - 58) + ',' + y + ' H' + (cx + 58) + ' q-6,46 -40,46 h-36 q-34,0 -40,-46 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>'; }
  function meat(cx, cy) { return '<path d="M' + (cx - 40) + ',' + cy + ' q-2,-24 28,-22 q42,-4 50,18 q6,20 -22,22 q-52,6 -56,-18 Z" fill="#fda4af" stroke="' + RED + '" stroke-width="3"/>'; }
  var figCross = card('<rect x="14" y="98" width="156" height="22" rx="8" fill="#d6a56b" stroke="' + WOOD + '" stroke-width="3"/>' + meat(84, 76) + many(66, 70, 4, 2, 24, 14, live) + many(30, 110, 6, 6, 25, 0, live) + '<path d="M176,60 l58,-14 l-2,14 l-54,14 Z" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="3"/>' + many(192, 63, 2, 2, 22, 0, live) + S.arrow(180, 104, 234, 104) + salad(312, 72) + many(284, 60, 4, 4, 18, 0, live) + lab(90, 156, 'thịt sống', 'raw meat') + lab(312, 156, 'rau ăn sống', 'raw salad'), 194);
  var figTwo = card(clock(100, 74, 52, 2, 2, '#fde68a') + clock(286, 74, 52, 1, 1, '#fca5a5') + sun(364, 44) + lab(100, 160, '2 giờ', '2 hours') + lab(286, 160, '1 giờ', '1 hour', RED) + lab(286, 214, 'trên 32 °C', 'above 32 °C', RED), 252);
  function tub(x, y) { return '<path d="M' + (x + 4) + ',' + (y + 10) + ' H' + (x + 116) + ' l-6,28 H' + (x + 10) + ' Z" fill="#fdba74" stroke="' + LINE + '" stroke-width="3"/><rect x="' + x + '" y="' + y + '" width="120" height="10" rx="4" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/>'; }
  var figStore = card(pot(92, 62, '#fdba74') + S.arrow(178, 96, 214, 96) + box(226, 14, 156, 164, '#e0f2fe') + tub(244, 28) + tub(244, 78) + tub(244, 128) + lab(200, 214, 'hộp nông, có nắp', 'shallow boxes with lids'), 250);
  function person(cx, cy, r, shirt) { return '<path d="M' + (cx - r * 1.4) + ',' + (cy + r * 2.5) + ' Q' + (cx - r * 1.3) + ',' + (cy + r * 1.2) + ' ' + cx + ',' + (cy + r * 1.1) + ' Q' + (cx + r * 1.3) + ',' + (cy + r * 1.2) + ' ' + (cx + r * 1.4) + ',' + (cy + r * 2.5) + ' Z" fill="' + shirt + '" stroke="' + LINE + '" stroke-width="3"/><circle cx="' + cx + '" cy="' + (cy - 4) + '" r="' + (r + 4) + '" fill="#1e293b"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fed7aa" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="' + (cx - r * 0.35) + '" cy="' + cy + '" r="2.5" fill="' + INK + '"/><circle cx="' + (cx + r * 0.35) + '" cy="' + cy + '" r="2.5" fill="' + INK + '"/>'; }
  var figCare = card(person(82, 66, 28, '#93c5fd') + path('M72,84 q10,-8 20,0', INK, 3) + person(176, 54, 34, '#fcd34d') + path('M164,70 q12,8 24,0', INK, 3) + '<path d="M294,46 h56 l-8,88 h-40 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><path d="M297,76 h50 l-6,55 h-38 Z" fill="#7dd3fc"/>' + lab(130, 176, 'báo người lớn', 'tell an adult') + lab(316, 176, 'từng ngụm', 'small sips'), 214);

  function cell(x, y, art, vi, en, fill) { return '<rect x="' + x + '" y="' + y + '" width="184" height="142" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 108, vi, en, fill); }
  var figSummary = card(cell(10, 10, many(50, 40, 6, 3, 52, 34, live), 'lạnh: ngủ', 'cold: asleep', BLUE) + cell(206, 10, many(224, 30, 28, 7, 25, 16, live), 'ấm: sinh sôi', 'warm: they grow', RED) +
    cell(10, 162, many(42, 192, 8, 4, 40, 34, dead), 'sôi: chết', 'boiled: dead') + cell(206, 162, many(238, 192, 8, 4, 40, 34, toxin), 'độc tố: còn', 'toxins may stay', TOX), 314);

  /* p2: temperature of a big pot in a fridge, one dot each hour (made-up data). */
  var COOL = [90, 60, 42, 30, 21, 15, 10, 7, 4], gx = function (h) { return 92 + 35 * h; }, gy = function (t) { return 214 - 2 * t; };
  var grid = ''; COOL.forEach(function (_, h) { grid += path('M' + gx(h) + ',26 V214', '#cbd5e1', 1.5); });
  var figCool = card('<rect x="92" y="' + gy(60) + '" width="280" height="' + (gy(4) - gy(60)) + '" fill="#fee2e2"/>' + grid + path('M92,' + gy(60) + ' H372 M92,' + gy(4) + ' H372', RED, 2.5, ' stroke-dasharray="7 5"') + path('M92,20 V214 H380', LINE, 3) +
    '<polyline points="' + COOL.map(function (t, h) { return gx(h) + ',' + gy(t); }).join(' ') + '" fill="none" stroke="' + BLUE + '" stroke-width="4"/>' + COOL.map(function (t, h) { return '<circle class="point" data-t="' + t + '" cx="' + gx(h) + '" cy="' + gy(t) + '" r="5" fill="' + BLUE + '"/>'; }).join('') +
    same(80, gy(60) + 8, '60 °C', INK, 'end') + same(80, gy(4) + 6, '4 °C', INK, 'end') + [0, 2, 4, 6, 8].map(function (h) { return same(gx(h), 242, String(h)); }).join('') + lab(232, 272, 'số giờ trong tủ lạnh', 'hours in the fridge'), 306);

  /* p4: four free places in a fridge. */
  function spot(x, y, n) { return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="#fef08a" stroke="' + LINE + '" stroke-width="3"/>' + same(x, y + 8, String(n)); }
  var figFridge = card(box(24, 12, 230, 264, '#e0f2fe') + path('M30,100 H248 M30,190 H248', '#0284c7', 5) + box(272, 12, 104, 264, '#f1f5f9') + path('M280,120 H368 M280,250 H368', '#0284c7', 5) +
    spot(139, 62, 1) + at(36, 160, 0.7, tub(0, 0)) + at(154, 167, 0.45, salad(0, 0)) + spot(218, 150, 2) + spot(139, 236, 3) + spot(324, 80, 4) +
    '<path d="M300,246 v-62 l6,-14 v-14 h14 v14 l6,14 v62 Z" fill="#bae6fd" stroke="' + LINE + '" stroke-width="3"/><path d="M334,246 v-50 h24 v50 Z" fill="#fde68a" stroke="' + LINE + '" stroke-width="3"/>', 290);

  /* a1: four foods at a camp (made-up data). */
  function tray(x, y, vi, en, t, tvi, ten) { var h = n1(0.92 * t); return '<rect x="' + x + '" y="' + y + '" width="186" height="146" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><rect x="' + (x + 160) + '" y="' + (y + 18) + '" width="12" height="104" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/><rect class="tray" data-t="' + t + '" x="' + (x + 163) + '" y="' + n1(y + 119 - h) + '" width="6" height="' + h + '" fill="' + RED + '"/>' + lab(x + 12, y + 32, vi, en, INK, 'start') + same(x + 12, y + 86, t + ' °C', RED, 'start') + lab(x + 12, y + 114, tvi, ten, INK, 'start'); }
  var figTrays = card(tray(8, 8, 'súp cua', 'crab soup', 70, '4 giờ', '4 hours') + tray(206, 8, 'chả lụa', 'pork roll', 30, '20 phút', '20 minutes') + tray(8, 162, 'cháo đậu', 'porridge', 50, '4 giờ', '4 hours') + tray(206, 162, 'sữa chua', 'yoghurt', 4, '4 giờ', '4 hours'), 316);

  var altZone = q('Nhiệt kế. Giữa 4 °C và 60 °C là vùng nguy hiểm, vi khuẩn rất đông. Dưới 4 °C vi khuẩn ít, trên 60 °C vi khuẩn chết dần.', 'A thermometer. Between 4 °C and 60 °C is the danger zone, full of germs. Below 4 °C there are few; above 60 °C they die off.');
  var altCold = q('Trong tủ lạnh có ít vi khuẩn còn sống. Lấy ra ngoài, chúng thành rất đông.', 'A few living germs in the fridge. Once taken out, they become a crowd.');
  var altToxin = q('Bên trái, món để lâu có vi khuẩn xanh và hạt độc tố tím. Bên phải, sau khi đun, vi khuẩn chết hết mà hạt tím vẫn còn.', 'Left: food left out holds green germs and purple toxin. Right: after boiling the germs are dead but the purple bits remain.');
  var altCross = q('Vi khuẩn từ miếng thịt sống dính vào thớt, vào dao rồi sang bát rau ăn sống.', 'Germs from raw meat get onto the board and the knife, then into a bowl of raw salad.');
  var altTwo = q('Đồng hồ thứ nhất tô màu 2 giờ. Đồng hồ thứ hai có Mặt Trời, tô màu 1 giờ, ghi trên 32 °C.', 'The first clock has 2 hours coloured. The second, with a sun and the label above 32 °C, has 1 hour coloured.');
  var altStore = q('Nồi thức ăn được chia vào ba hộp nông có nắp trong tủ lạnh.', 'Food from a pot is shared into three shallow boxes with lids in a fridge.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-food-safety',
    version: 1,
    minutes: 30,
    summary: q('Vì sao đun sôi lại chưa chắc đã an toàn, và nhà mình cất món thừa thế nào để ăn yên tâm?', 'Why is boiling food again not always enough, and how can a family store leftovers safely?'),
    terms: [q('vi khuẩn', 'bacteria (germs)'), q('độc tố', 'toxin'), q('vùng nguy hiểm', 'danger zone'), q('lây chéo', 'cross-contamination'), q('ngộ độc thực phẩm', 'food poisoning'), q('hạn dùng', 'use-by date'), q('rã đông', 'to thaw')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CDC LÀO CAI', verified: '2026-12-26', title: q('5 chìa khóa vàng để có thực phẩm an toàn', 'Five keys to safer food (Vietnamese)'), url: 'https://www.youtube.com/watch?v=XuC470PXOUw' },
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-26', title: q('Cách bảo quản thực phẩm mùa nắng nóng', 'Storing food in hot weather (Vietnamese)'), url: 'https://www.youtube.com/watch?v=LeHLll8UMCk' },
      { kind: 'video', lang: 'en', source: 'World Health Organization (WHO)', verified: '2026-12-26', title: q('Năm chìa khoá để có thực phẩm an toàn (tiếng Anh)', 'WHO: Five keys to safer food'), url: 'https://www.youtube.com/watch?v=ONkKy68HEIM' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa hè, nhà Linh nấu nồi thịt kho rồi để quên trên bàn. Chập tối cả nhà mới nhớ ra. Nồi thịt không có mùi gì lạ. Bố Linh định đun sôi thật kĩ rồi dọn cơm.', 'One summer midday, Linh’s family cooks a pot of braised pork and forgets it on the table. They remember it only in the evening. It has no odd smell. Dad plans to boil it well and serve it.'),
        prompt: q('Con đoán xem, đun sôi kĩ rồi thì nồi thịt ấy thế nào?', 'What do you think about the pork once it has been boiled well?'),
        figure: { svg: figHook, alt: q('Nồi thịt đậy nắp nằm trên bàn từ 12 giờ trưa tới 6 giờ tối.', 'A covered pot stays on a table from 12 noon to 6 in the evening.') },
        options: [
          { text: q('An toàn, vì nước sôi diệt hết mầm bệnh', 'Safe, as boiling kills everything harmful') },
          { text: q('Vẫn có thể làm cả nhà bị ngộ độc', 'It could still make the family ill') },
          { text: q('An toàn, vì ngửi không thấy mùi lạ', 'Safe, as there is no odd smell') }
        ],
        answer: 1,
        reveal: q('Vẫn có thể gây ngộ độc. Đun sôi giết được vi khuẩn, nhưng suốt buổi chiều chúng đã kịp để lại một thứ khác trong nồi. Nhà Linh nên bỏ nồi thịt này. Để dành đồ ăn là thói quen tốt, chỉ cần cất sớm. Vậy thứ còn lại kia là gì?', 'It could still make them ill. Boiling kills germs, but all afternoon they were leaving something else in the pot. The family should throw this one away. Saving food is a good habit; it just has to be stored early. So what was left behind?')
      },
      explore: {
        intro: q('Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu. Con chỉ chơi trên màn hình, không để đồ ăn ra ngoài để thử thật.', 'Pick a case, guess, then see the result. Only the first guess counts. Play on the screen only; do not leave real food out to test it.'),
        widget: 'b8-food-safety/keep-lab',
        tasks: [
          { id: 'b8fs-t1', auto: true, text: q('Mở Nóng hay lạnh. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hot or cold. Get 4 cases right on the first guess.') },
          { id: 'b8fs-t2', auto: true, text: q('Mở Cất hay bỏ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Keep or throw. Get 4 cases right on the first guess.') },
          { id: 'b8fs-t3', auto: false, text: q('Nhớ lại bữa cơm gần nhất ở nhà con. Món thừa được cất lúc nào, ở đâu? Nhớ ra rồi thì đánh dấu.', 'Think of your last family meal. When and where were the leftovers stored? Tick when you remember.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vi khuẩn làm gì trong món ăn', 'What germs do in food'),
            items: [
              { svg: figZone, alt: altZone, text: q('Từ 4 °C tới 60 °C là vùng nguy hiểm. Vi khuẩn có nước, có thức ăn, đủ ấm nên sinh sôi nhanh.', 'From 4 °C to 60 °C is the danger zone. Germs have water, food and warmth, so they multiply fast.') },
              { svg: figCold, alt: altCold, text: q('Tủ lạnh chỉ kìm vi khuẩn lại chứ không giết chúng. Món ăn ấm lên thì chúng lại sinh sôi.', 'A fridge only slows germs; it does not kill them. When the food warms up, they multiply again.') },
              { svg: figBoil, alt: q('Nồi canh sôi, vi khuẩn trong nồi đều bị gạch chéo.', 'A boiling pot in which all germs are crossed out.'), text: q('Nấu chín kĩ tới tận giữa miếng thì phần lớn vi khuẩn chết.', 'When food is cooked through to the middle, most germs die.') },
              { svg: figToxin, alt: altToxin, text: q('Lúc sinh sôi, có loài thải ra **độc tố**, tức là chất độc. Đun sôi không phá được một số độc tố.', 'While multiplying, some kinds release **toxins**, which are poisons. Boiling does not destroy some of them.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Không có mùi lạ là ăn được.” Chưa chắc. Món có vi khuẩn gây bệnh vẫn có thể trông ngon và thơm như thường. Con đừng nếm thử.', '“No odd smell means it is fine.” Not always. Food with harmful germs can look and smell normal. Do not taste it to check.') },
          { type: 'check', question: mc('b8fs-c1', 'explain',
            q('Hai nồi cháo vừa sôi kĩ, xét nghiệm không còn vi khuẩn sống. Nồi A mới nấu. Nồi B để ngoài cả ngày rồi mới đun lại. Vì sao vẫn phải bỏ nồi B?', 'Two pots of porridge have just boiled; tests find no living germs. Pot A is fresh. Pot B stood out all day before reboiling. Why must B still go?'), [
              [q('Vi khuẩn chết rồi vẫn đẻ thêm trong cháo', 'Dead germs go on multiplying in the porridge'), q('Đã chết thì không sinh sôi được nữa. Vậy trong nồi B còn lại thứ gì khác?', 'Dead germs cannot multiply. So what else is left in pot B?')],
              [q('Độc tố có từ trước lúc đun có thể vẫn còn', 'Toxins made before boiling may still be there'), q('Xét nghiệm chỉ tìm vi khuẩn sống, không nói gì về chất chúng để lại.', 'The test looked only for living germs, not for what they left behind.'), true],
              [q('Cháo đun hai lần thì không còn chất bổ nào', 'Porridge boiled twice has no goodness left'), q('Đun lại có làm mất bớt vitamin. Nhưng thiếu vitamin thì có gây ngộ độc không?', 'Reboiling loses some vitamins. But would that poison anyone?')],
              [q('Nồi B lâu hơn nên sôi ở nhiệt độ thấp hơn', 'Pot B is older, so it boils at a lower temperature'), q('Hai nồi cháo giống nhau thì sôi ở cùng một nhiệt độ.', 'Two pots of the same porridge boil at the same temperature.')]
            ], q('Vì vậy cất sớm quan trọng hơn đun lại. Đun lại chỉ có ích khi món ăn đã được giữ lạnh đúng cách từ đầu.', 'That is why storing food early matters more than reboiling it. Reheating helps only if the food was kept cold from the start.')) },
          {
            type: 'chain',
            title: q('Giữ món ăn an toàn', 'Keeping food safe'),
            items: [
              { svg: figCross, alt: altCross, text: q('Vi khuẩn từ thịt sống theo tay, dao, thớt sang món ăn ngay. Đó là **lây chéo**. Cần để riêng đồ sống, đồ chín.', 'Germs travel from raw meat by hand, knife and board to ready food. This is **cross-contamination**. Keep raw and cooked apart.') },
              { svg: figTwo, alt: altTwo, text: q('Món chín chỉ nên để ngoài tối đa 2 giờ. Trời nóng trên 32 °C thì tối đa 1 giờ.', 'Cooked food should stay out for 2 hours at most. Above 32 °C, 1 hour at most.') },
              { svg: figStore, alt: altStore, text: q('Chia vào hộp nông cho mau nguội, đậy nắp, cất ở 4 °C trở xuống. Ăn trong 2 ngày, hâm nóng kĩ một lần.', 'Use shallow boxes to cool it fast, cover, and keep at 4 °C or below. Eat within 2 days, reheated well once.') },
              { svg: figCare, alt: q('Một bạn nhỏ bị mệt đứng cạnh người lớn. Bên phải là cốc nước.', 'A child who feels ill stands beside an adult. On the right is a glass of water.'), text: q('Ăn xong mà đau bụng, nôn, tiêu chảy thì báo người lớn ngay. Nghỉ ngơi, uống nước hoặc oresol từng ngụm nhỏ.', 'If you have belly pain, vomiting or diarrhoea after eating, tell an adult at once. Rest, and sip water or oral rehydration solution.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Phải chờ nguội hẳn mới được cất tủ.” Không cần. Chia ra hộp nông, chờ bớt bốc hơi rồi cất, miễn là chưa quá giờ.', '“Wait until it is quite cold before storing.” No need. Use shallow boxes, let the steam fade, then store it, within the time limit.') },
          { type: 'callout', kind: 'warning', text: q('Đi khám ngay khi nôn liên tục, tiêu chảy ra máu, sốt cao, đau bụng dữ dội, tiểu rất ít. Khó thở hay lơ mơ thì gọi **115**.', 'See a doctor at once for constant vomiting, bloody diarrhoea, high fever, severe pain or very little urine. Trouble breathing or drowsiness: call **115**.') },
          { type: 'callout', kind: 'real', text: q('WHO ước tính trong năm 2021, cứ 9 người thì gần 1 người bị ốm vì đồ ăn nhiễm bẩn. Trẻ dưới 5 tuổi chịu hại nặng nhất.', 'WHO estimates that in 2021 almost 1 in 9 people fell ill from contaminated food. Children under 5 were hit hardest.') },
          { type: 'check', question: mc('b8fs-c2', 'real-world',
            q('Hộp sữa thanh trùng ghi “giữ lạnh 2–4 °C”, còn 8 ngày mới hết hạn. Cửa hàng lại bày sữa trên kệ ngoài trời suốt buổi trưa. Còn tin được hạn ấy không?', 'A carton of fresh milk says “keep at 2–4 °C” and has 8 days left. But the shop has kept it on an outdoor shelf all midday. Can you still trust that date?'), [
              [q('Còn, vì vỏ hộp vẫn kín và chưa bị phồng', 'Yes, as the carton is sealed and not swollen'), q('Vỏ kín chặn vi khuẩn từ ngoài vào. Còn số ít đã có sẵn trong sữa thì sao?', 'A sealed carton keeps new germs out. What about the few already in the milk?')],
              [q('Còn, nếu mua về là cất tủ lạnh ngay', 'Yes, if you put it in your fridge at once'), q('Tủ lạnh nhà con có xoá được mấy giờ sữa đã nằm ngoài nắng không?', 'Can your fridge undo the hours the milk spent in the heat?')],
              [q('Còn, nhưng phải trừ bớt đi đúng một nửa', 'Yes, but cut the time left by exactly half'), q('Con số một nửa ấy lấy ở đâu ra? Nhãn đâu có ghi cách trừ nào.', 'Where does that half come from? The label gives no such rule.')],
              [q('Không, vì sữa chưa được giữ như nhãn dặn', 'No, as it was not kept the way the label says'), q('Hạn dùng được tính cho hộp sữa luôn nằm trong tủ lạnh.', 'The date was worked out for milk that always stays cold.'), true]
            ], q('Hạn dùng luôn đi cùng dòng bảo quản, con đọc cả hai. Sữa tiệt trùng ghi “để nơi khô, mát” thì khác, chưa mở hộp không cần tủ lạnh.', 'A date always goes with the storage line, so read both. Long-life milk that says “store in a cool, dry place” is different: unopened, it needs no fridge.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: lạnh thì vi khuẩn ngủ, ấm thì chúng sinh sôi, sôi thì chúng chết, còn độc tố thì có thể vẫn ở lại.', 'Four boxes: in the cold germs sleep, in warmth they multiply, in boiling food they die, but toxins may stay.') },
        keyPoints: [
          { svg: figZone, alt: altZone, text: q('Từ 4 °C tới 60 °C, vi khuẩn sinh sôi rất nhanh.', 'From 4 °C to 60 °C, germs multiply fast.') },
          { svg: figToxin, alt: altToxin, text: q('Đun lại giết vi khuẩn, nhưng có độc tố không mất.', 'Reboiling kills germs, but some toxins stay.') },
          { svg: figCross, alt: altCross, text: q('Để riêng đồ sống và đồ chín, rửa tay, dao, thớt.', 'Keep raw and cooked apart; wash hands, knives, boards.') },
          { svg: figTwo, alt: altTwo, text: q('Cất trong 2 giờ, trời nóng trên 32 °C thì 1 giờ.', 'Store within 2 hours, or 1 hour above 32 °C.') },
          { svg: figStore, alt: altStore, text: q('Hộp nông, có nắp, 4 °C trở xuống, ăn trong 2 ngày.', 'Shallow, covered, 4 °C or below; eat within 2 days.') }
        ],
        links: [
          { lesson: 'b8-digestion', note: q('Con đã biết thức ăn đi qua những đâu để vào máu. Vì đi đường ấy nên món nhiễm bẩn làm hại dạ dày và ruột trước tiên.', 'You know the path food takes into the blood. That is why contaminated food harms the stomach and gut first.') },
          { lesson: 's4-food-label', note: q('Ở lớp 4 con đã học đọc ngày trên nhãn. Ở đây con biết thêm ngày ấy phụ thuộc vào cách bảo quản.', 'In grade 4 you learned to read dates on labels. Here you learn that the date depends on how the food is kept.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8fs-p1', type: 'order', kind: 'real-world',
            prompt: q('Nhà Tâm chỉ có một con dao và một cái thớt. Tâm cần thái dưa chuột ăn sống và thái gà sống để kho. Con xếp các việc để vi khuẩn từ gà không sang dưa.', 'Tam’s home has one knife and one board. Tam must slice cucumber to eat raw and cut raw chicken to braise. Order the steps so that no chicken germs reach the cucumber.'),
            items: [
              { text: q('Rửa tay bằng xà phòng, lấy dao và thớt sạch ra', 'Wash hands with soap and take out the clean knife and board') },
              { text: q('Thái dưa chuột trên thớt sạch', 'Slice the cucumber on the clean board') },
              { text: q('Cất đĩa dưa có nắp đậy ra chỗ khác', 'Cover the cucumber and move it away') },
              { text: q('Thái gà sống rồi cho ngay vào nồi', 'Cut the raw chicken and put it straight into the pot') },
              { text: q('Rửa dao, thớt và tay bằng xà phòng', 'Wash the knife, board and hands with soap') }
            ],
            wrongFeedback: q('Con tìm xem món nào sẽ không được nấu nữa. Món ấy cần gặp dao và thớt vào lúc chúng sạch nhất.', 'Find the food that will not be cooked. It should meet the knife and board when they are cleanest.'),
            explain: q('Gà sẽ được kho chín, còn dưa thì ăn luôn, nên dưa phải thái trước. Nhà có hai cái thớt thì để riêng một cái cho đồ sống.', 'The chicken will be cooked but the cucumber will not, so the cucumber goes first. With two boards, keep one just for raw meat.')
          },
          {
            id: 'b8fs-p2', type: 'numeric', kind: 'compute',
            prompt: q('Bác Tư cất nguyên một nồi cháo to vào tủ lạnh. Đồ thị giả sử cho biết nhiệt độ giữa nồi. Cháo nằm trong vùng nguy hiểm mấy giờ?', 'Mr Tu puts a whole big pot of porridge in the fridge. The made-up graph shows the temperature in its middle. How many hours does the porridge spend in the danger zone?'),
            figure: { svg: figCool, alt: q('Đồ thị nhiệt độ giảm dần theo số giờ trong tủ lạnh, từ 0 tới 8. Hai vạch đứt ở 60 °C và 4 °C.', 'A graph of temperature falling with hours in the fridge, from 0 to 8. Dashed lines mark 60 °C and 4 °C.') },
            answer: 7, tolerance: 0, unit: q('giờ', 'hours'),
            wrongFeedback: q('Con tìm lúc đường xanh chạm vạch trên, rồi lúc nó chạm vạch dưới. Khoảng giữa hai lúc ấy dài bao nhiêu?', 'Find when the blue line meets the upper dashed line, then when it meets the lower one. How long is it between the two?'),
            explain: q('Đường xanh gặp vạch 60 °C lúc 1 giờ và gặp vạch 4 °C lúc 8 giờ, nên 8 − 1 = 7. Nằm trong tủ lạnh mà giữa nồi vẫn ấm rất lâu. Chia ra hộp nông thì nguội nhanh hơn nhiều.', 'The blue line meets 60 °C at hour 1 and 4 °C at hour 8, so 8 − 1 = 7. Even in a fridge, the middle stays warm for a long time. Shallow boxes cool much faster.')
          },
          mc('b8fs-p3', 'what-if',
            q('Mẹ lấy khối thịt trong ngăn đông ra để trên bàn từ sáng, tới trưa giữa khối vẫn còn đá. Nếu mẹ chuyển thịt xuống ngăn mát từ tối trước thì có gì khác?', 'Mum takes a block of meat from the freezer and leaves it on the table all morning; at noon its middle is still ice. What if she had moved it to the fridge the night before?'), [
              [q('Lớp ngoài tan ra vẫn lạnh nên vi khuẩn tăng chậm', 'The outside thaws but stays cold, so germs increase slowly'), q('Trên bàn, lớp ngoài đã ấm suốt buổi sáng trong khi bên trong còn đá.', 'On the table, the outside was warm all morning while the inside was still ice.'), true],
              [q('Vi khuẩn chết hết vì thịt được ở lạnh lâu hơn', 'All germs die, since the meat stays cold for longer'), q('Thịt đã nằm trong ngăn đông rất lâu rồi. Vi khuẩn trong đó đã chết hết chưa?', 'The meat was in the freezer for a long time. Were its germs all dead?')],
              [q('Giữa khối thịt sẽ tan trước, lớp ngoài tan sau', 'The middle would thaw first and the outside last'), q('Hơi ấm đi từ ngoài vào, ở trên bàn hay trong tủ lạnh cũng vậy.', 'Warmth comes from the outside in, on a table or in a fridge.')],
              [q('Không khác gì, vì trước khi ăn thịt cũng được nấu', 'No change, because the meat gets cooked before eating'), q('Nấu giết được vi khuẩn. Còn chất chúng thải ra suốt buổi sáng thì sao?', 'Cooking kills germs. What about anything they released all morning?')]
            ], q('Rã đông trong ngăn mát lâu hơn, nên phải tính trước một buổi. Cần gấp thì rã đông bằng lò vi sóng rồi nấu ngay.', 'Thawing in the fridge takes longer, so plan ahead. In a hurry, use a microwave and cook the meat straight away.')),
          mc('b8fs-p4', 'connect',
            q('Khay cá sống đang rã đông hay rỉ nước, nắp không kín. Trong tủ còn bốn chỗ trống như hình. Nhớ lại nước chảy theo hướng nào, con đặt khay ở đâu?', 'A tray of raw fish is thawing. It drips and its lid is loose. The fridge has four free places, as shown. Remember which way water flows. Where do you put the tray?'), [
              [q('Chỗ số 1, trên ngăn cao nhất', 'Place 1, on the top shelf'), q('Con lần theo một giọt nước cá từ chỗ này. Nó rơi trúng thứ gì?', 'Follow a drop of fish juice from here. What does it land on?')],
              [q('Chỗ số 2, cạnh món đã nấu chín', 'Place 2, beside the cooked food'), q('Nước rỉ ra sẽ loang trên mặt ngăn. Bên cạnh nó đang có gì?', 'The juice will spread along the shelf. What stands next to it?')],
              [q('Chỗ số 3, ở ngăn dưới cùng', 'Place 3, on the bottom shelf'), q('Có rỉ thì nước cá cũng không gặp món ăn ngay nào.', 'If it drips, the juice meets no ready-to-eat food.'), true],
              [q('Chỗ số 4, ở phía trên cánh cửa', 'Place 4, high up in the door'), q('Cửa mở ra đóng vào liên tục thì khay hở sẽ ra sao? Con nhìn xem dưới đó có gì.', 'What happens to an open tray when the door keeps swinging? Look at what is below it.')]
            ], q('Nước chảy từ cao xuống thấp nên đồ sống luôn nằm dưới đồ chín. Tủ nào có hộc rau ở đáy thì đặt khay cá vào hộp kín trước đã.', 'Water flows down, so raw food always goes below cooked food. If your fridge has a vegetable drawer at the bottom, put the tray in a sealed box first.'),
            { svg: figFridge, alt: q('Tủ lạnh mở cửa. Chỗ 1 ở ngăn trên, chỗ 2 ở ngăn giữa cạnh hộp thức ăn chín và bát rau, chỗ 3 ở ngăn dưới, chỗ 4 ở cánh cửa phía trên các chai.', 'An open fridge. Place 1 is on the top shelf; 2 on the middle shelf beside a box of cooked food and a salad bowl; 3 on the bottom shelf; 4 in the door above the bottles.') }),
          mc('b8fs-p5', 'find-error',
            q('Ăn cỗ về, bé Bin 7 tuổi đau bụng và tiêu chảy. Nhà Bin làm bốn việc trong lúc theo dõi. Việc nào không nên làm?', 'After a party, 7-year-old Bin has belly pain and diarrhoea. The family does four things while watching over him. Which one is a mistake?'), [
              [q('Cho Bin uống từng ngụm oresol pha đúng nhãn', 'Give Bin sips of rehydration drink mixed as labelled'), q('Tiêu chảy làm mất nước và muối. Việc này bù lại cả hai.', 'Diarrhoea drains water and salts. This puts both back.')],
              [q('Ghi lại món Bin đã ăn và giờ bắt đầu đau', 'Write down what Bin ate and when the pain began'), q('Nếu phải đi khám thì bác sĩ sẽ hỏi gì đầu tiên?', 'If Bin has to see a doctor, what will the doctor ask first?')],
              [q('Để ý xem môi Bin có khô, có tiểu ít không', 'Check whether his lips are dry and he urinates less'), q('Khô môi và tiểu ít báo hiệu điều gì? Biết sớm thì có lợi không?', 'What do dry lips and little urine tell you? Is it useful to know early?')],
              [q('Cho Bin uống viên cầm tiêu chảy của bố', 'Give Bin one of his father’s anti-diarrhoea pills'), q('Thuốc ấy có thể giữ mầm bệnh ở lại trong ruột, và không hợp với trẻ nhỏ.', 'Such pills can hold germs inside the gut, and they are not meant for young children.'), true]
            ], q('Thuốc nào cũng phải hỏi bác sĩ trước, kể cả kháng sinh. Cũng không tự móc họng cho nôn. Bin nặng lên thì đưa đi khám ngay.', 'Ask a doctor before any medicine, antibiotics included. Do not try to make him vomit either. If Bin gets worse, take him to a doctor at once.')),
          mc('b8fs-p6', 'real-world',
            q('Trời 35 °C, con cùng bố ghé nhà bà chơi hơn một giờ, và mua gạo, thịt xay, sữa chua. Hai bố con không mang túi giữ lạnh. Chợ gần nhà. Nên đi thế nào?', 'It is 35 °C. You and Dad will visit Grandma for over an hour and buy rice, minced meat and yoghurt. You have no cool bag. The market is near home. What is the best plan?'), [
              [q('Ghé bà, mua gạo, mua thịt và sữa chua, về nhà', 'Grandma, rice, meat and yoghurt, home'), q('Đồ cần lạnh được mua sau cùng nên ở ngoài nóng ít nhất.', 'What needs the cold is bought last, so it spends the least time in the heat.'), true],
              [q('Mua gạo và sữa chua, ghé bà, mua thịt, về nhà', 'Rice and yoghurt, Grandma, meat, home'), q('Thịt thì ổn rồi. Con tính xem sữa chua ở ngoài trời nóng bao lâu.', 'The meat is fine. Work out how long the yoghurt is in the heat.')],
              [q('Mua thịt và sữa chua, mua gạo, ghé bà, về nhà', 'Meat and yoghurt, rice, Grandma, home'), q('Trong lúc hai bố con ngồi chơi, thịt và sữa chua nằm ở đâu?', 'While you two sit and chat, where are the meat and yoghurt?')],
              [q('Mua thịt, ghé bà, mua gạo và sữa chua, về nhà', 'Meat, Grandma, rice and yoghurt, home'), q('Sữa chua thì ổn rồi. Còn thịt xay phải chờ bao lâu mới được vào tủ lạnh?', 'The yoghurt is fine. How long does the minced meat wait for a fridge?')]
            ], q('Về tới nhà, con cất thịt và sữa chua trước, gạo để sau. Có túi giữ lạnh và đá thì muốn đi thứ tự nào cũng dễ hơn.', 'At home, put away the meat and yoghurt first and the rice later. With a cool bag and ice, the order matters less.'))
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để giữ bữa ăn đông người an toàn và biết lúc nào phải nhờ bác sĩ.', 'Use what you have learned to keep a shared meal safe and to know when a doctor is needed.'),
        mission: q('Cùng người lớn mở tủ lạnh nhà con. Đồ sống có nằm dưới đồ chín không? Hộp nào chưa ghi ngày cất thì dán nhãn ghi ngày. Món nào nghi quá hạn thì hỏi người lớn, không nếm thử.', 'Open your fridge with an adult. Is raw food below cooked food? Put a date label on any box that has none. If something may be too old, ask the adult and do not taste it.'),
        questions: [
          mc('b8fs-a1', 'real-world',
            q('Hội trại lớp có bốn món. Hình ghi nhiệt độ của từng món và món ấy đã ở nhiệt độ đó bao lâu. Con phụ trách bếp, món nào phải bỏ đi?', 'Your class camp has four foods. The picture gives the temperature of each and how long it has been at that temperature. You run the kitchen. Which one must be thrown away?'), [
              [q('Nồi súp cua', 'The pot of soup'), q('Súp đã ở đó lâu. Nhưng con so nhiệt độ của nó với vùng nguy hiểm xem.', 'The soup has been there long. But compare its temperature with the danger zone.')],
              [q('Đĩa chả lụa', 'The plate of pork roll'), q('Nhiệt độ này đúng là hợp với vi khuẩn. Còn thời gian thì đã quá giới hạn chưa?', 'Germs do like this temperature. But is the time past the limit?')],
              [q('Nồi cháo đậu', 'The pot of porridge'), q('50 °C sờ vào còn nóng, nhưng vẫn nằm trong vùng nguy hiểm, lại quá 2 giờ.', '50 °C feels hot, yet it is inside the danger zone, and for more than 2 hours.'), true],
              [q('Hộp sữa chua', 'The box of yoghurt'), q('Con tìm 4 °C trên nhiệt kế ở bước Vì sao. Vi khuẩn ở đó tăng nhanh hay chậm?', 'Find 4 °C on the thermometer in the Why step. Do germs increase fast or slowly there?')]
            ], q('Phải xét cả nhiệt độ lẫn thời gian. Muốn giữ nóng cho hội trại thì nồi ủ phải trên 60 °C. Chả lụa nên ăn sớm hoặc cho vào thùng đá.', 'You need both temperature and time. To keep food hot at a camp, the warmer must stay above 60 °C. Eat the pork roll soon or put it on ice.'),
            { svg: figTrays, alt: q('Bốn thẻ. Súp cua 70 °C trong 4 giờ. Chả lụa 30 °C trong 20 phút. Cháo đậu 50 °C trong 4 giờ. Sữa chua 4 °C trong 4 giờ.', 'Four cards. Crab soup 70 °C for 4 hours. Pork roll 30 °C for 20 minutes. Porridge 50 °C for 4 hours. Yoghurt 4 °C for 4 hours.') }),
          mc('b8fs-a2', 'real-world',
            q('Sau một bữa tiệc, bốn người thấy khó chịu trong bụng. Người lớn đã biết chuyện. Ai cần được đưa đi cơ sở y tế ngay, không chờ thêm?', 'After a party, four people feel ill. The adults already know. Who needs to be taken to a clinic at once, without waiting?'), [
              [q('Anh Tú, 20 tuổi, tiêu chảy hai lần, uống nước được', 'Tu, 20, diarrhoea twice, can drink water'), q('Anh Tú còn uống bù được. Có ai đang mất nước mà không bù nổi không?', 'Tu can still replace water. Is anyone losing water and unable to replace it?')],
              [q('Bé Na, 3 tuổi, uống gì cũng nôn, cả buổi chưa đi tiểu', 'Na, 3, vomits every drink, no urine all afternoon'), q('Na còn nhỏ, không giữ được nước và đã có dấu hiệu mất nước.', 'Na is small, cannot keep water down and already shows signs of dehydration.'), true],
              [q('Chị Hương, 30 tuổi, bụng hơi đau, vẫn ăn được cháo', 'Huong, 30, mild belly pain, can eat porridge'), q('Chị Hương cần nghỉ và theo dõi. Ai đang có dấu hiệu nặng hơn?', 'Huong should rest and be watched. Who shows more serious signs?')],
              [q('Bạn Khôi, 13 tuổi, đã nôn một lần, giờ thấy đỡ', 'Khoi, 13, vomited once and now feels better'), q('Khôi đang đỡ dần. Con so với người nôn mãi không dứt.', 'Khoi is getting better. Compare with someone who cannot stop vomiting.')]
            ], q('Trẻ nhỏ mất nước rất nhanh. Ba người còn lại nghỉ ngơi, uống từng ngụm và được theo dõi. Ai có thêm dấu hiệu nặng thì cũng đi khám ngay.', 'Small children lose water very fast. The other three rest, sip drinks and are watched. Anyone who develops a serious sign should also see a doctor at once.')),
          {
            id: 'b8fs-a3', type: 'open', kind: 'explain',
            prompt: q('Giỗ ông, trời 30 °C, giờ là 12 giờ 30. Gà luộc và xôi nấu xong lúc 11 giờ còn nhiều. Đĩa nộm tôm để ngoài từ 9 giờ. Bà tiếc của, định để cả trên bàn tới tối. Con nói với bà thế nào?', 'It is a family memorial meal, 30 °C, 12:30. Much chicken and sticky rice, cooked at 11:00, is left. A prawn salad has been out since 9:00. Grandma hates waste and plans to leave all on the table till evening. What do you tell her?'),
            points: [
              q('Gà và xôi mới để ngoài 1 giờ rưỡi. Chia hộp nông, đậy nắp, cất tủ lạnh trước 13 giờ.', 'The chicken and rice have been out for 1 and a half hours. Put them in shallow covered boxes in the fridge before 13:00.'),
              q('Nộm tôm đã để ngoài 3 giờ rưỡi, quá 2 giờ nên phải bỏ, không nếm thử.', 'The prawn salad has been out for 3 and a half hours, over the 2-hour limit, so it must go. No tasting.'),
              q('Nói lễ phép, khen bà biết tiết kiệm, và nêu lí do. Tối hâm nóng kĩ rồi mới ăn.', 'Be polite, praise her thrift and give the reason. In the evening, reheat well before eating.')
            ],
            model: q('Bà ơi, bà để dành là phải ạ. Gà với xôi mới nấu được 1 giờ rưỡi, cháu chia ra hộp nông, cất tủ lạnh luôn, tối mình hâm thật nóng. Còn đĩa nộm tôm để ngoài hơn 3 giờ rồi, cháu xin bỏ ạ. Trời này vi khuẩn sinh sôi nhanh, có khi chẳng có mùi gì mà cả nhà đau bụng.', 'Grandma, you are right to save food. The chicken and sticky rice were cooked only 1 and a half hours ago, so I will put them in shallow boxes in the fridge now, and we can heat them well tonight. The prawn salad has been out for over 3 hours, so please let me throw it away. Germs grow fast in this weather, and food may smell fine yet make us all ill.'),
            explain: q('Để dành và an toàn đi cùng nhau được. Lần sau, nhà con múc vừa đủ ra đĩa, phần còn lại cất ngay từ đầu bữa.', 'Saving food and staying safe go together. Next time, serve just enough and store the rest at the start of the meal.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8fs-r1', front: q('Vùng nhiệt độ nguy hiểm với món ăn là từ đâu tới đâu?', 'What is the danger zone for food temperature?'), back: q('Từ 4 °C tới 60 °C. Ở đó vi khuẩn sinh sôi rất nhanh.', 'From 4 °C to 60 °C. Germs multiply very fast there.') },
          { id: 'b8fs-r2', front: q('Món để quên cả buổi, đun sôi lại có chắc an toàn không?', 'Food was left out for hours. Does reboiling make it safe?'), back: q('Không. Vi khuẩn chết nhưng có độc tố không bị đun sôi phá huỷ. Nên bỏ.', 'No. Germs die, but some toxins survive boiling. Throw it away.') },
          { id: 'b8fs-r3', front: q('Món chín được để ngoài bao lâu? Cất tủ lạnh được bao lâu?', 'How long may cooked food stay out? How long in the fridge?'), back: q('Ngoài tối đa 2 giờ, trên 32 °C thì 1 giờ. Trong tủ lạnh thì ăn trong 2 ngày, hâm nóng kĩ một lần.', 'Out for 2 hours at most, 1 hour above 32 °C. From the fridge, eat within 2 days, reheated well once.') },
          { id: 'b8fs-r4', front: q('Lây chéo là gì? Tránh thế nào?', 'What is cross-contamination, and how do you avoid it?'), back: q('Vi khuẩn từ đồ sống sang món ăn ngay qua tay, dao, thớt, nước rỉ. Để riêng, đồ sống ở ngăn dưới, rửa bằng xà phòng.', 'Germs pass from raw food to ready food by hands, knives, boards or drips. Keep them apart, raw food lowest, and wash with soap.') },
          { id: 'b8fs-r5', front: q('Nghi bị ngộ độc thực phẩm thì làm gì?', 'What do you do if you suspect food poisoning?'), back: q('Báo người lớn, nghỉ, uống nước hoặc oresol từng ngụm, không tự uống thuốc. Nôn liên tục, ra máu, sốt cao, tiểu rất ít thì đi khám ngay.', 'Tell an adult, rest, sip water or rehydration drink, take no medicine on your own. Constant vomiting, blood, high fever or very little urine: see a doctor at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
