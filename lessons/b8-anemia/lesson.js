/* Lesson: b8-anemia — Thiếu máu do thiếu sắt và tan máu bẩm sinh (thalassemia): máu chở ít oxygen hơn vì sao, phòng thế nào, khi nào phải xét nghiệm (KHTN 8, Bài 33). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; vài trang dài chỉ đọc phần đầu):
 * - Thiếu máu là gì, dấu hiệu, nguyên nhân (ít sắt, kinh nguyệt nhiều, giun, bệnh hồng cầu di truyền), ăn thịt, cá, đậu, rau xanh đậm, vitamin C giúp lấy sắt, trà và cà phê làm chậm, rửa tay: WHO (2025-02-10),
 *   https://www.who.int/news-room/fact-sheets/detail/anaemia .
 * - Giới hạn huyết sắc tố (g/L): 5–11 tuổi 115; 12–14 tuổi 120; nữ từ 15 tuổi (không mang thai) 120; nam từ 15 tuổi 130; dưới 80 là nặng (từ 5 tuổi trở lên): WHO, Guideline on haemoglobin cutoffs (2024), Bảng 2 và 3,
 *   https://iris.who.int/handle/10665/376196 (đọc bảng 2 tại https://www.ncbi.nlm.nih.gov/books/NBK602183/ ; bảng 3 qua phần trích của bản đầy đủ).
 * - Huyết sắc tố làm hồng cầu có màu đỏ; hồng cầu khoẻ sống khoảng 90–120 ngày; nặng hơn thì hụt hơi cả khi nghỉ; chữa theo nguyên nhân: MedlinePlus (2026-01-29), https://medlineplus.gov/ency/article/000560.htm .
 * - Kho sắt cạn thì hồng cầu nhỏ hơn, ít huyết sắc tố hơn; sắt từ thịt cá dễ lấy hơn từ cây; quá nhiều sắt thì có hại: NIH ODS (2023-08-17), https://ods.od.nih.gov/factsheets/Iron-Consumer/ .
 * - Uống viên sắt khoảng 6 tháng, thử máu lại; để viên sắt xa trẻ nhỏ; loét dạ dày, kinh nguyệt nhiều gây thiếu sắt: NHS (2024-01-26), https://www.nhs.uk/conditions/iron-deficiency-anaemia/ . Mất 3 đến 6 tháng để đủ sắt lại: NHLBI, NIH (2022-03-24),
 *   https://www.nhlbi.nih.gov/health/anemia/iron-deficiency-anemia .
 * - Kinh kéo dài hơn 7 ngày hay phải thay băng mỗi 1 đến 2 giờ thì nên đi khám: ACOG, https://www.acog.org/womens-health/faqs/heavy-and-abnormal-periods ; NHS, https://www.nhs.uk/conditions/heavy-periods/ (cả hai chỉ xem phần trích).
 * - Giun móc gây mất máu trong ruột; ấu trùng chui qua da khi đi chân trần: WHO (2023-01-18), https://www.who.int/news-room/fact-sheets/detail/soil-transmitted-helminth-infections .
 *   Trẻ từ 24 tháng tẩy giun 2 lần mỗi năm; rửa tay bằng xà phòng: Viện Dinh dưỡng (2026-05), hướng dẫn thông điệp Ngày Vi chất dinh dưỡng, https://viendinhduong.vn (tệp PDF, xem phần trích).
 * - Không uống trà, cà phê ngay sau ăn; không tự ý uống sắt vì sắt dư hại gan: Viện Huyết học – Truyền máu Trung ương (2021-04-30), https://vienhuyethoc.vn/cho-tre-an-nhung-thu-nay-cha-me-khoi-lo-con-thieu-mau-thieu-sat/ .
 * - Thalassemia: hồng cầu nhỏ, dễ vỡ; trên 13% người Việt Nam mang gene, có ở mọi tỉnh và dân tộc, đa số không biết; chỉ bổ sung sắt khi có bằng chứng thiếu sắt; chữa tốt thì học tập, làm việc được: Viện Huyết học – Truyền máu Trung ương (2026-05-08),
 *   https://vienhuyethoc.vn/co-the-ban-chua-biet-ve-tan-mau-bam-sinh-thalassemia/ . Một người mang gene, một người không: con có thể mang gene nhưng không mắc bệnh: (2025-11-03), https://vienhuyethoc.vn/nhung-ai-nen-xet-nghiem-gen-tan-mau-bam-sinh/ .
 *   Người mang gene không phát bệnh, đôi khi thiếu máu nhẹ, không cần chữa, không uống sắt nếu không thiếu sắt: NHS (2022-10-17), https://www.nhs.uk/conditions/thalassaemia/carriers/ . Di truyền từ bố mẹ, truyền máu đều và thuốc thải sắt; có người phải bớt món nhiều sắt; bạn bè giúp được nhiều: CDC (2024-05-15),
 *   https://www.cdc.gov/thalassemia/about/index.html và .../living-with/index.html .
 * - Khó thở nặng, tức ngực, môi tái: gọi cấp cứu: NHS (2024-01-30), https://www.nhs.uk/symptoms/shortness-of-breath/ .
 * Tên, chuyện và số đo của các bạn trong bài là giả sử. Phần di truyền nói gọn cho lớp 8: thalassemia có nhiều loại, nặng nhẹ khác nhau. Bài không thay bác sĩ, không nêu liều thuốc. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', PURPLE = '#6d28d9', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (g\/L|ngày|tuần|tháng|tuổi|giờ|lần|days|weeks|months|hours)/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function no(x, y, r) { var k = r * 0.7; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#dc2626" stroke-width="7"/>' + path('M' + (x - k) + ',' + (y - k) + ' L' + (x + k) + ',' + (y + k), '#dc2626', 7); }
  function cross(x, y, k) { return path('M' + x + ',' + (y - 20 * k) + ' V' + (y + 20 * k) + ' M' + (x - 20 * k) + ',' + y + ' H' + (x + 20 * k), BLUE, 13 * k); }

  /* Red cell: hb = number of haemoglobin grains; load = how many of them carry oxygen (blue pairs). Small and pale when hb is low. */
  var SPOT = [[0, 0], [-0.5, -0.25], [0.5, -0.25], [-0.45, 0.4], [0.45, 0.4], [0, -0.62]];
  function cell(x, y, r, hb, load, pale) {
    var s = '<circle class="cell" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (pale ? '#fecaca' : '#f87171') + '" stroke="' + RED + '" stroke-width="3"/>', i, g = Math.max(4, r * 0.15);
    for (i = 0; i < hb; i++) {
      var a = x + SPOT[i][0] * r, b = y + SPOT[i][1] * r;
      s += '<circle class="hb" cx="' + a.toFixed(1) + '" cy="' + b.toFixed(1) + '" r="' + g.toFixed(1) + '" fill="#991b1b"/>';
      if (i < load) s += '<circle class="oxy" cx="' + (a + g * 1.1).toFixed(1) + '" cy="' + (b - g * 1.1).toFixed(1) + '" r="' + (g * 0.8).toFixed(1) + '" fill="#38bdf8" stroke="#ffffff" stroke-width="1.5"/>';
    }
    return s;
  }
  function vessel(y, h) { return '<rect x="14" y="' + y + '" width="372" height="' + h + '" rx="14" fill="#fff1f2" stroke="#fb7185" stroke-width="3"/>'; }
  function face(x, y, k, skin, hair) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + shape('M-46,96 Q-46,48 0,48 Q46,48 46,96 Z', hair === 'long' ? '#a7f3d0' : '#bfdbfe') + (hair === 'long' ? shape('M-38,-2 Q-44,46 -30,50 H30 Q44,46 38,-2 Z', '#292524', '#292524') : '') +
      '<circle cx="0" cy="8" r="34" fill="' + skin + '" stroke="' + LINE + '" stroke-width="2.5"/>' + '<path d="M-34,4 Q-36,-32 0,-32 Q36,-32 34,4 Q0,-14 -34,4 Z" fill="#292524"/>' + dot(-12, 10, 3, INK, INK) + dot(12, 10, 3, INK, INK) + path('M-9,25 Q0,21 9,25', INK, 3) + '</g>';
  }
  function pill(x, y) { return '<rect x="' + (x - 26) + '" y="' + (y - 11) + '" width="52" height="22" rx="11" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><path d="M' + x + ',' + (y - 11) + ' H' + (x + 15) + ' Q' + (x + 26) + ',' + (y - 11) + ' ' + (x + 26) + ',' + y + ' Q' + (x + 26) + ',' + (y + 11) + ' ' + (x + 15) + ',' + (y + 11) + ' H' + x + ' Z" fill="#a16207"/>'; }
  /* A person with two gene bars; a barred gene is the thalassemia one. */
  function gene(x, y, bad) { return '<rect class="' + (bad ? 'bad' : 'good') + '" x="' + (x - 7) + '" y="' + (y - 17) + '" width="14" height="34" rx="6" fill="' + (bad ? '#7c3aed' : '#ffffff') + '" stroke="' + LINE + '" stroke-width="2"/>' + (bad ? path('M' + (x - 6) + ',' + (y + 5) + ' L' + (x + 6) + ',' + (y - 5), '#ffffff', 4) : ''); }
  function person(x, y, a, b) { return dot(x, y, 14, '#f5c9a3') + shape('M' + (x - 26) + ',' + (y + 64) + ' V' + (y + 34) + ' Q' + (x - 26) + ',' + (y + 18) + ' ' + x + ',' + (y + 18) + ' Q' + (x + 26) + ',' + (y + 18) + ' ' + (x + 26) + ',' + (y + 34) + ' V' + (y + 64) + ' Z', '#e0f2fe') + gene(x - 10, y + 42, a) + gene(x + 10, y + 42, b); }
  function store(x, y, n) { var s = '<rect x="' + x + '" y="' + y + '" width="86" height="66" rx="8" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="3"/>', i; for (i = 0; i < n; i++) s += dot(x + 18 + 25 * (i % 3), y + 48 - 27 * Math.floor(i / 3), 10, '#a16207', '#713f12', 'iron'); return s; }
  function drop(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + shape('M0,-40 Q26,-2 22,14 Q18,36 0,36 Q-18,36 -22,14 Q-26,-2 0,-40 Z', '#dc2626', '#7f1d1d', 3) + '</g>'; }
  function worm(x, y) { return path('M' + (x - 40) + ',' + (y + 14) + ' q14,-34 30,-8 q14,24 28,-4 q8,-18 22,-10', '#9d174d', 13, ' stroke-linecap="round"') + path('M' + (x - 40) + ',' + (y + 14) + ' q14,-34 30,-8 q14,24 28,-4 q8,-18 22,-10', '#f9a8d4', 8, ' stroke-linecap="round"'); }
  function leaf(x, y) { return shape('M' + x + ',' + (y + 34) + ' Q' + (x - 34) + ',' + (y + 18) + ' ' + (x - 26) + ',' + (y - 16) + ' Q' + (x - 12) + ',' + (y - 38) + ' ' + x + ',' + (y - 40) + ' Q' + (x + 12) + ',' + (y - 38) + ' ' + (x + 26) + ',' + (y - 16) + ' Q' + (x + 34) + ',' + (y + 18) + ' ' + x + ',' + (y + 34) + ' Z', '#4ade80', GREEN, 3) + path('M' + x + ',' + (y + 44) + ' V' + (y - 26) + ' M' + x + ',' + (y + 14) + ' l-15,-13 M' + x + ',' + (y + 14) + ' l15,-13 M' + x + ',' + (y - 6) + ' l-11,-10 M' + x + ',' + (y - 6) + ' l11,-10', GREEN, 3); }
  function fish(x, y) { return shape('M' + (x + 26) + ',' + y + ' l26,-20 v40 Z', '#7dd3fc') + '<ellipse cx="' + (x - 6) + '" cy="' + y + '" rx="40" ry="22" fill="#7dd3fc" stroke="' + LINE + '" stroke-width="2.5"/>' + dot(x - 28, y - 5, 3, INK, INK) + path('M' + (x - 14) + ',' + (y - 13) + ' q8,13 0,26', LINE, 2.5); }
  function guava(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="32" fill="#bef264" stroke="' + GREEN + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="20" fill="#fda4af"/>' + [[0, -9], [9, 0], [0, 9], [-9, 0]].map(function (p) { return dot(x + p[0], y + p[1], 2, '#fef3c7', '#a16207'); }).join('') + shape('M' + x + ',' + (y - 32) + ' q6,-20 26,-18 q-4,18 -26,18 Z', '#4ade80', GREEN); }
  function tea(x, y) { return shape('M' + (x - 30) + ',' + (y - 20) + ' H' + (x + 30) + ' Q' + (x + 28) + ',' + (y + 26) + ' ' + (x + 12) + ',' + (y + 30) + ' H' + (x - 12) + ' Q' + (x - 28) + ',' + (y + 26) + ' ' + (x - 30) + ',' + (y - 20) + ' Z', '#ffffff') + '<ellipse cx="' + x + '" cy="' + (y - 20) + '" rx="30" ry="8" fill="#92400e" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M' + (x + 29) + ',' + (y - 8) + ' q20,2 14,18 q-4,10 -20,8', LINE, 3) + path('M' + (x - 8) + ',' + (y - 34) + ' q-6,-9 0,-18 M' + (x + 8) + ',' + (y - 34) + ' q-6,-9 0,-18', '#94a3b8', 3); }
  function tube(x, y) { return '<rect x="' + (x - 14) + '" y="' + (y - 34) + '" width="28" height="78" rx="13" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><path d="M' + (x - 11) + ',' + (y - 2) + ' H' + (x + 11) + ' V' + (y + 30) + ' Q' + (x + 11) + ',' + (y + 41) + ' ' + x + ',' + (y + 41) + ' Q' + (x - 11) + ',' + (y + 41) + ' ' + (x - 11) + ',' + (y + 30) + ' Z" fill="#dc2626"/><rect x="' + (x - 18) + '" y="' + (y - 44) + '" width="36" height="15" rx="4" fill="#7c3aed" stroke="' + LINE + '" stroke-width="2"/>'; }

  var PALE = '#f7e3cf';
  var figHook = card(face(92, 48, 1, PALE, 'long') + face(308, 48, 1, PALE) + pill(178, 62) + path('M164,86 l9,10 l18,-22', GREEN, 6) + pill(226, 122) + path('M214,140 l22,22 M236,140 l-22,22', '#dc2626', 6) + lab(92, 176, 'bạn Lan', 'Lan') + lab(308, 176, 'bạn Huy', 'Huy'), 210);
  var figCell = card(cell(102, 100, 78, 6, 4) + path('M154,71 L212,66', LINE, 2) + lab(220, 72, 'khí oxygen', 'oxygen', BLUE, 'start') + path('M144,132 L212,142', LINE, 2) + lab(220, 150, 'huyết sắc tố', 'haemoglobin', RED, 'start'), 200);
  function row(y, r, hb, load, pale) { return [70, 156, 242, 328].map(function (x) { return cell(x, y, r, hb, load, pale); }).join(''); }
  var figShort = card(lab(200, 32, 'đủ huyết sắc tố', 'enough haemoglobin', GREEN) + vessel(66, 78) + row(105, 31, 6, 5) + lab(200, 176, 'hụt huyết sắc tố', 'short of haemoglobin', RED) + vessel(210, 78) + row(249, 22, 2, 2, true), 302);
  var figIron = card(store(24, 24, 6) + S.arrow(126, 57, 196, 57, LINE) + cell(256, 57, 38, 6, 0) + store(24, 128, 1) + S.arrow(126, 161, 196, 161, LINE) + cell(256, 161, 26, 2, 0, true) + lab(67, 226, 'kho sắt', 'iron store', OCHRE) + lab(256, 226, 'hồng cầu', 'red cell', RED), 262);
  var bowl = shape('M28,66 H124 Q120,108 92,110 H60 Q32,108 28,66 Z', '#ffffff') + shape('M36,66 Q46,34 76,38 Q108,34 116,66 Z', '#f8fafc');
  var figLoss = card(bowl + drop(200, 74, 1) + worm(328, 74) + lab(72, 146, 'ít sắt', 'little iron') + lab(200, 146, 'mất máu', 'blood loss', RED) + lab(328, 146, 'giun móc', 'hookworm'), 182);
  var figThal = card(path('M40,30 Q84,56 40,82 Q-4,108 40,134', PURPLE, 6, ' transform="translate(20 0)"') + path('M40,30 Q-4,56 40,82 Q84,108 40,134', '#0369a1', 6, ' transform="translate(20 0)"') + path('M46,48 H74 M42,58 H78 M46,68 H74 M46,98 H74 M42,108 H78 M46,118 H74', LINE, 3) + S.arrow(108, 82, 160, 82, LINE) + cell(212, 82, 27, 2, 0, true) + S.arrow(254, 82, 296, 82, LINE) +
    '<g class="broken">' + shape('M312,72 Q316,50 338,50 L330,66 L340,76 L322,84 Z', '#fecaca', RED, 3) + shape('M350,56 Q372,62 372,84 L356,82 L348,70 Z', '#fecaca', RED, 3) + shape('M322,98 L338,92 L352,96 L362,104 Q350,118 332,114 Z', '#fecaca', RED, 3) + '</g>' + lab(76, 170, 'gene bệnh', 'changed gene', PURPLE) + lab(212, 170, 'nhỏ, nhạt', 'small, pale', RED) + lab(334, 170, 'dễ vỡ', 'breaks', RED), 206);
  function family(x, a, b, c) { return person(x - 44, 30, a[0], a[1]) + person(x + 44, 30, b[0], b[1]) + S.arrow(x, 104, x, 128, LINE) + person(x, 150, c[0], c[1]); }
  var figFamily = card(family(102, [1, 0], [0, 1], [1, 1]) + family(298, [1, 0], [0, 0], [1, 0]) + path('M200,20 V214', '#cbd5e1', 2) + lab(102, 244, 'mắc bệnh', 'ill', RED) + lab(298, 244, 'mang gene', 'carrier', PURPLE), 280);
  var egg = '<ellipse cx="200" cy="66" rx="26" ry="33" fill="#fde68a" stroke="' + OCHRE + '" stroke-width="3"/>';
  var figFood = card(fish(74, 66) + egg + leaf(322, 66) + lab(74, 142, 'thịt, cá', 'meat, fish') + lab(200, 142, 'trứng', 'eggs') + lab(316, 142, 'rau, đậu', 'greens, beans', GREEN), 178);
  var figC = card(guava(104, 74) + tea(292, 80) + lab(104, 148, 'lấy thêm sắt', 'more iron', GREEN) + lab(292, 148, 'lấy ít đi', 'less iron', RED), 184);
  var sandal = '<ellipse cx="54" cy="68" rx="17" ry="38" fill="#fcd34d" stroke="' + LINE + '" stroke-width="2.5"/><ellipse cx="96" cy="68" rx="17" ry="38" fill="#fcd34d" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M38,66 Q54,36 70,66 M80,66 Q96,36 112,66', '#b45309', 7);
  var soap = '<rect x="166" y="54" width="68" height="42" rx="14" fill="#fbcfe8" stroke="' + LINE + '" stroke-width="2.5"/>' + dot(178, 40, 9, '#ffffff', '#0ea5e9') + dot(204, 32, 12, '#ffffff', '#0ea5e9') + dot(228, 42, 7, '#ffffff', '#0ea5e9');
  var figWorm = card(sandal + soap + worm(326, 66) + no(326, 66, 44) + lab(75, 146, 'đi dép', 'shoes on') + lab(200, 146, 'xà phòng', 'soap') + lab(326, 146, 'tẩy giun', 'deworming'), 182);
  var sheet = '<rect x="150" y="22" width="110" height="98" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + path('M164,46 H214 M164,70 H214 M164,94 H214', '#94a3b8', 6) + path('M236,36 V54 M229,48 L236,55 L243,48 M236,60 V78 M229,72 L236,79 L243,72', RED, 4);
  var figTest = card(tube(72, 72) + S.arrow(102, 72, 140, 72, LINE) + sheet + S.arrow(270, 72, 306, 72, LINE) + cross(346, 72, 1.2) + lab(72, 150, 'lấy máu', 'blood test') + lab(205, 150, 'phiếu', 'results') + lab(346, 150, 'bác sĩ', 'doctor', BLUE), 186);
  var liver = shape('M250,56 Q276,30 336,38 Q376,44 370,66 Q352,82 322,82 Q306,110 278,108 Q244,102 250,56 Z', '#b45309', '#7c2d12', 3);
  var figPills = card(pill(72, 50) + pill(72, 86) + S.arrow(122, 68, 226, 68, RED) + liver + [[282, 58], [306, 54], [330, 58], [284, 82], [308, 70], [350, 60]].map(function (p) { return dot(p[0], p[1], 7, '#facc15', '#713f12', 'iron'); }).join('') + lab(72, 142, 'tự uống', 'on your own') + lab(310, 142, 'sắt dư ở gan', 'too much iron', RED), 178);
  var bag = '<rect x="174" y="22" width="52" height="66" rx="10" fill="#fee2e2" stroke="' + LINE + '" stroke-width="2.5"/><path d="M177,48 H223 V78 Q223,85 216,85 H184 Q177,85 177,78 Z" fill="#dc2626"/>' + path('M200,88 V104 Q200,116 184,116 H150', RED, 4);
  var figFriend = card(face(96, 48, 0.95, PALE) + bag + face(318, 48, 0.95, '#f5c9a3', 'long') + '<circle cx="236" cy="124" r="17" fill="#fb923c" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M219,124 H253 M236,107 V141', LINE, 2) + lab(200, 176, 'vẫn học, vẫn chơi cùng nhau', 'still study and play together', GREEN), 212);
  var figSummary = card(lab(102, 34, 'thiếu sắt', 'short of iron', OCHRE) + store(59, 72, 1) + lab(298, 34, 'gene bệnh', 'changed gene', PURPLE) + gene(284, 105, 1) + gene(312, 105, 1) + S.arrow(102, 146, 102, 172, LINE) + S.arrow(298, 146, 298, 172, LINE) + cell(102, 204, 23, 2, 2, true) + cell(298, 204, 23, 2, 2, true) + lab(200, 260, 'máu chở ít oxygen', 'blood carries less oxygen', RED) +
    path('M20,300 H380', '#94a3b8', 2) + tube(92, 364) + S.arrow(130, 364, 222, 364, LINE) + cross(282, 364, 1.3) + lab(200, 438, 'xét nghiệm rồi mới chữa', 'test first, then treat', BLUE), 474);
  function line(y) { return path('M14,' + y + ' H386', '#cbd5e1', 2); }
  var figSheets = card('<rect x="14" y="10" width="372" height="238" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + lab(26, 38, 'phiếu máu', 'blood test', INK, 'start') + same(236, 42, 'A', BLUE, 26) + same(332, 42, 'B', BLUE, 26) + line(70) + lab(26, 96, 'huyết sắc tố', 'haemoglobin', INK, 'start') + same(236, 100, '104') + same(332, 100, '102') + line(126) +
    lab(26, 152, 'hồng cầu', 'red cells', INK, 'start') + lab(236, 152, 'nhỏ', 'small') + lab(332, 152, 'nhỏ', 'small') + line(182) + lab(26, 207, 'kho sắt', 'iron store', INK, 'start') + lab(236, 207, 'cạn', 'empty') + lab(332, 207, 'đủ', 'enough'), 260);

  var altShort = q('Hai mạch máu, mỗi mạch có bốn hồng cầu. Mạch trên: hồng cầu to, chở nhiều oxygen. Mạch dưới: hồng cầu nhỏ, nhạt, chở ít oxygen.', 'Two blood vessels with four red cells each. Above: large cells with plenty of oxygen. Below: small pale cells with little oxygen.');
  var altIron = q('Kho sắt đầy thì hồng cầu to, đỏ. Kho sắt gần cạn thì hồng cầu nhỏ, nhạt.', 'A full iron store goes with a large red cell. A nearly empty store goes with a small pale one.');
  var altFamily = q('Hai gia đình. Bên trái, con nhận gene bệnh từ cả bố và mẹ. Bên phải, con chỉ nhận một gene bệnh.', 'Two families. On the left the child gets the thalassemia gene from both parents. On the right the child gets just one.');
  var altC = q('Quả ổi giúp lấy thêm sắt. Tách trà làm cơ thể lấy ít sắt đi.', 'A guava helps the body take in more iron. A cup of tea makes it take in less.');
  var altTest = q('Ống máu, tờ phiếu kết quả rồi tới bác sĩ.', 'A tube of blood, a result sheet, then a doctor.');
  var altPills = q('Hai viên thuốc, mũi tên chỉ tới lá gan có nhiều hạt sắt.', 'Two pills and an arrow to a liver holding many grains of iron.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-anemia',
    version: 1,
    minutes: 30,
    summary: q('Thiếu sắt và tan máu bẩm sinh đều làm máu chở ít oxygen. Vì sao, phòng thế nào, và vì sao phải xét nghiệm trước khi uống viên sắt?', 'Lack of iron and thalassemia both leave the blood carrying less oxygen. Why, how can you prevent it, and why test before taking iron pills?'),
    terms: [q('thiếu máu', 'anaemia'), q('hồng cầu', 'red blood cell'), q('huyết sắc tố', 'haemoglobin'), q('thiếu sắt', 'iron deficiency'), q('tan máu bẩm sinh (thalassemia)', 'thalassemia'), q('người mang gene', 'carrier'), q('truyền máu', 'blood transfusion'), q('giun móc', 'hookworm')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Viện Huyết học - Truyền máu Trung ương', verified: '2026-12-26', title: q('Bệnh tan máu bẩm sinh và những điều được quan tâm nhất hiện nay', 'Common questions about thalassemia (Vietnamese)'), url: 'https://www.youtube.com/watch?v=UZXsweKPQqk' },
      { kind: 'video', lang: 'vi', source: 'Bệnh viện đa khoa tỉnh Phú Thọ', verified: '2026-12-26', title: q('Thiếu máu do thiếu sắt', 'Iron deficiency anaemia (Vietnamese)'), url: 'https://www.youtube.com/watch?v=AwguyZCqeF8' },
      { kind: 'video', lang: 'en', source: 'American Society of Hematology', verified: '2026-12-26', title: q('Hồng cầu và bệnh thiếu máu (tiếng Anh)', 'The role of red blood cells in anemia'), url: 'https://www.youtube.com/watch?v=_ZV5140OykE' }
    ],
    steps: {
      hook: {
        scenario: q('Lan và Huy học cùng lớp. Cả hai đều xanh xao, leo một tầng cầu thang là hụt hơi. Đi khám về, Lan được bác sĩ kê viên sắt. Còn Huy thì bác sĩ dặn: đừng uống viên sắt.', 'Lan and Huy are classmates. Both look pale and get out of breath after one flight of stairs. After a check-up, Lan is given iron pills. Huy is told not to take any.'),
        prompt: q('Trông giống nhau như thế, sao lời dặn lại ngược nhau?', 'They look so alike. Why is the advice the opposite?'),
        figure: { svg: figHook, alt: q('Lan và Huy đều xanh xao. Cạnh Lan là viên thuốc có dấu tích, cạnh Huy là viên thuốc có dấu gạch.', 'Lan and Huy both look pale. Next to Lan is a pill with a tick, next to Huy a pill with a cross.') },
        options: [
          { text: q('Huy bị nhẹ hơn, nghỉ vài hôm là khoẻ', 'Huy has a mild case and just needs a few days of rest') },
          { text: q('Máu của Huy thiếu vì một lí do khác', 'Something else is wrong with Huy’s blood') },
          { text: q('Huy còn bé quá nên chưa uống thuốc được', 'Huy is too young to take any medicine') }
        ],
        answer: 1,
        reveal: q('Lan thiếu sắt. Huy mắc tan máu bẩm sinh, còn gọi là thalassemia. Nhìn ngoài thì giống, chỉ xét nghiệm máu mới phân biệt được. Vậy trong máu có gì mà khi hụt đi, ai cũng xanh xao và mau mệt?', 'Lan is short of iron. Huy has an inherited illness called thalassemia. They look alike from outside; only a blood test can tell them apart. So what is it in blood that leaves people pale and tired when it runs short?')
      },
      explore: {
        intro: q('Các ca dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The cases below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-anemia/blood-lab',
        tasks: [
          { id: 'b8an-t1', auto: true, text: q('Mở Máu hụt vì đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Why is it short? Get 4 cases right on the first guess.') },
          { id: 'b8an-t2', auto: true, text: q('Mở Đọc phiếu máu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the result. Get 4 cases right on the first guess.') },
          { id: 'b8an-t3', auto: false, text: q('Hỏi bố mẹ: lần gần nhất con tẩy giun là khi nào? Ghi vào lịch rồi đánh dấu.', 'Ask your parents when you last had deworming medicine. Write it on the calendar, then tick.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao máu chở ít oxygen', 'Why blood carries less oxygen'),
            items: [
              { svg: figCell, alt: q('Một hồng cầu, bên trong có các hạt huyết sắc tố, vài hạt đang giữ oxygen.', 'A red cell with grains of haemoglobin inside; some of them hold oxygen.'), text: q('Trong hồng cầu có huyết sắc tố, một chất màu đỏ chứa sắt. Nó nhận oxygen ở phổi rồi nhả ra khắp cơ thể.', 'Red cells hold haemoglobin, a red substance with iron in it. It picks up oxygen in the lungs and lets it go around the body.') },
              { svg: figShort, alt: altShort, text: q('Huyết sắc tố hụt đi thì cơ thể nhận ít oxygen, nên mau mệt, dễ hụt hơi, da nhợt. Đó là thiếu máu.', 'With too little haemoglobin the body gets less oxygen, so a person tires fast, gets breathless and looks pale. That is anaemia.') },
              { svg: figIron, alt: altIron, text: q('Cơ thể cần sắt để làm huyết sắc tố. Kho sắt cạn thì hồng cầu mới làm ra nhỏ hơn và nhạt màu.', 'The body needs iron to make haemoglobin. When the iron store runs out, new red cells come out smaller and paler.') },
              { svg: figLoss, alt: q('Bát cơm trắng, giọt máu và con giun móc.', 'A bowl of plain rice, a drop of blood and a hookworm.'), text: q('Kho sắt cạn vì ăn ít sắt, hoặc mất máu lâu ngày do kinh nguyệt nhiều, vết loét rỉ máu, giun móc trong ruột.', 'The store runs low from eating little iron, or from slow blood loss: heavy periods, a bleeding ulcer, hookworms in the gut.') },
              { svg: figThal, alt: q('Đoạn gene, mũi tên tới một hồng cầu nhỏ và nhạt, rồi tới một hồng cầu đã vỡ.', 'A piece of gene, an arrow to a small pale red cell, then to a broken one.'), text: q('Tan máu bẩm sinh (thalassemia) thì khác. Do gene nhận từ bố mẹ, cơ thể làm huyết sắc tố kém, hồng cầu chóng vỡ.', 'Thalassemia is different. Because of genes from the parents, the body makes haemoglobin poorly and red cells break early.') },
              { svg: figFamily, alt: altFamily, text: q('Nhận gene bệnh từ cả bố lẫn mẹ thì mắc bệnh. Nhận từ một người thôi thì là người mang gene, thường vẫn khoẻ.', 'A child who gets the gene from both parents is ill. One who gets it from just one parent is a carrier, usually healthy.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trông khoẻ là không mang gene? Chưa chắc. Trên 13% người Việt Nam mang gene thalassemia, đa số không biết. Phải thử máu mới rõ.', 'Healthy looks mean no gene? Not so. Over 13% of people in Vietnam carry a thalassemia gene, and most do not know. Only a blood test can tell.') },
          { type: 'check', question: mc('b8an-c1', 'explain',
            q('Phiếu máu của Vy ghi: số hồng cầu bình thường. Nhưng mỗi hồng cầu của Vy chỉ có chừng nửa phần huyết sắc tố so với bạn khác. Máu Vy chở oxygen thế nào?', 'Vy’s result says the number of red cells is normal. But each cell holds only about half as much haemoglobin as other people’s. How well does Vy’s blood carry oxygen?'), [
              [q('Như các bạn, vì số hồng cầu vẫn đủ', 'As well as others, as there are enough red cells'), q('Đủ số xe, nhưng mỗi xe còn mấy chỗ ngồi?', 'There are enough buses, but how many seats does each one have?')],
              [q('Kém hơn, dù đếm hồng cầu vẫn thấy đủ', 'Less well, even though the count looks fine'), q('Thứ giữ oxygen nằm bên trong hồng cầu.', 'What holds the oxygen is inside the cells.'), true],
              [q('Tốt hơn, vì hồng cầu nhẹ nên chạy nhanh', 'Better, as lighter cells travel faster'), q('Máu chảy nhanh hay chậm là do tim đẩy. Hồng cầu nhẹ có tự chạy được không?', 'The heart sets the speed of the blood. Can a lighter cell move by itself?')],
              [q('Như các bạn, vì oxygen tan sẵn trong máu', 'As well as others, as oxygen dissolves in blood'), q('Nếu vậy thì cơ thể cần gì tới hồng cầu nữa? Con xem lại hình đầu tiên.', 'Then why would the body need red cells at all? Look at the first picture again.')]
            ], q('Vì vậy bác sĩ không chỉ đếm hồng cầu mà còn đo lượng huyết sắc tố trong máu. Đó là dòng quan trọng nhất khi xem ai có thiếu máu hay không.', 'That is why doctors do more than count cells. They also measure the haemoglobin in the blood, the key line for telling whether someone has anaemia.')) },
          { type: 'callout', kind: 'myth', text: q('Thiếu máu là trong người có ít máu? Không hẳn. Máu có thể vẫn đầy, chỉ là chở được ít oxygen.', 'Does anaemia mean there is little blood in the body? Not quite. There may be plenty of blood; it just carries less oxygen.') },
          {
            type: 'chain',
            title: q('Phòng, khám và giúp bạn', 'Prevent, get checked, help a friend'),
            items: [
              { svg: figFood, alt: q('Con cá, quả trứng và lá rau xanh.', 'A fish, an egg and a green leaf.'), text: q('Thịt, cá, trứng, đậu và rau xanh đậm đều có sắt. Cơ thể lấy sắt từ thịt cá dễ hơn từ rau đậu.', 'Meat, fish, eggs, beans and dark greens all contain iron. The body takes iron from meat and fish more easily than from plants.') },
              { svg: figC, alt: altC, text: q('Vitamin C trong rau quả tươi giúp cơ thể lấy được nhiều sắt hơn từ bữa ăn. Trà và cà phê thì cản lại.', 'Vitamin C in fresh fruit and vegetables helps the body take more iron from a meal. Tea and coffee get in the way.') },
              { svg: figWorm, alt: q('Đôi dép, bánh xà phòng và con giun bị gạch chéo.', 'A pair of sandals, a bar of soap and a crossed-out worm.'), text: q('Để tránh giun: đi dép khi ra vườn, rửa tay bằng xà phòng, tẩy giun mỗi năm 2 lần theo trạm y tế.', 'To avoid worms: wear shoes in the garden, wash hands with soap, and take deworming medicine 2 times a year as the clinic advises.') },
              { svg: figTest, alt: altTest, text: q('Xanh xao, mau mệt kéo dài thì con báo bố mẹ đưa đi khám. Thử máu mới biết có thiếu máu không, vì đâu.', 'If you stay pale and tired, ask your parents to take you to a doctor. Blood tests show whether it is anaemia, and why.') },
              { svg: figPills, alt: altPills, text: q('Tự uống viên sắt khi chưa rõ nguyên nhân thì sắt có thể dư, hại gan. Có người y tế hướng dẫn mới uống.', 'Taking iron pills without knowing the cause can leave too much iron and harm the liver. Take them only when a health worker says so.') },
              { svg: figFriend, alt: q('Một bạn xanh xao đang truyền máu và một bạn khác, giữa hai bạn có quả bóng.', 'A pale child having a transfusion and a friend, with a ball between them.'), text: q('Bạn mắc thalassemia nặng phải truyền máu đều đặn và dùng thuốc thải sắt. Được chữa đủ, bạn vẫn học, vẫn chơi.', 'A friend with severe thalassemia needs regular transfusions and medicine to remove iron. With full treatment they can still study and play.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Bạn hay nghỉ học để truyền máu thì con chép bài hộ, rủ chơi trò vừa sức. Đừng trêu bạn xanh xao hay thấp bé.', 'If a friend misses school for transfusions, share your notes and pick games that suit them. Never tease them for being pale or small.') },
          { type: 'callout', kind: 'warning', text: q('Ngồi yên cũng khó thở, tức ngực, ngất hay môi tái xám: gọi người lớn và 115 ngay. Cất viên sắt xa em nhỏ, nuốt nhiều rất nguy hiểm.', 'Hard to breathe at rest, tight chest, fainting or grey lips: call an adult and 115 now. Keep iron pills away from small children; an overdose is very dangerous.') },
          { type: 'check', question: mc('b8an-c2', 'real-world',
            q('Trưa nào nhà Mai cũng ăn cơm, rau muống, đậu phụ rồi uống trà đặc, chưa mua được thịt cá. Đổi thế nào để lấy được nhiều sắt nhất từ bữa ấy?', 'Mai’s family has rice, water spinach and tofu for lunch, then strong tea. They cannot afford meat or fish now. Which change gets the most iron from that meal?'), [
              [q('Thay cốc trà đặc bằng cốc cà phê sữa', 'Have milk coffee instead of the strong tea'), q('Con so cà phê với trà: thứ nào không cản sắt?', 'Compare coffee with tea: is either of them harmless to iron?')],
              [q('Bớt đậu phụ, ăn thêm bát cơm trắng', 'Eat less tofu and one more bowl of rice'), q('Trong bữa ấy, sắt nằm ở món nào? Bỏ món đó đi thì còn gì?', 'Which dish in this meal holds iron? What is left without it?')],
              [q('Uống trà ngay trước bữa thay vì sau bữa', 'Drink the tea right before lunch, not after'), q('Lúc cơm rau xuống tới nơi, trà vẫn còn trong bụng.', 'When the food arrives, the tea is still in the stomach.')],
              [q('Ăn thêm quả ổi, để trà sang lúc khác', 'Add a guava and leave the tea for later'), q('Một thứ giúp thì thêm vào, một thứ cản thì dời đi.', 'One thing that helps goes in; one that hinders moves away.'), true]
            ], q('Rau và đậu có sắt nhưng khó lấy, nên ăn kèm gì rất quan trọng. Khi nào mua được thịt, cá hay trứng thì nhà Mai thêm vào.', 'Greens and beans have iron, but it is hard to take in, so what goes with them matters a lot. When the family can buy meat, fish or eggs, they can add some.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Thiếu sắt và thalassemia đều cho hồng cầu nhỏ, nhạt, máu chở ít oxygen. Bên dưới: ống máu rồi tới bác sĩ.', 'Lack of iron and thalassemia both lead to small pale red cells and less oxygen. Below: a tube of blood, then a doctor.') },
        keyPoints: [
          { svg: figShort, alt: altShort, text: q('Huyết sắc tố hụt thì máu chở ít oxygen.', 'Too little haemoglobin: blood carries less oxygen.') },
          { svg: figIron, alt: altIron, text: q('Kho sắt cạn vì ăn ít sắt hoặc mất máu lâu ngày.', 'Iron runs low from poor diet or slow blood loss.') },
          { svg: figFamily, alt: altFamily, text: q('Thalassemia do gene từ bố mẹ, không lây.', 'Thalassemia comes from the parents’ genes. You cannot catch it.') },
          { svg: figC, alt: altC, text: q('Ăn món có sắt kèm rau quả tươi, tránh trà.', 'Eat iron-rich food with fresh fruit, without tea.') },
          { svg: figTest, alt: altTest, text: q('Xanh xao, mau mệt kéo dài: đi khám, thử máu.', 'Pale and tired for long? See a doctor, test the blood.') },
          { svg: figPills, alt: altPills, text: q('Không tự uống viên sắt.', 'Do not take iron pills on your own.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Hồng cầu đi một vòng cơ thể thế nào, nhận và nhả oxygen ở đâu.', 'How red cells travel round the body, and where they pick up and drop oxygen.') },
          { lesson: 'b8-blood-donation', note: q('Máu cho các bạn mắc thalassemia đến từ những người hiến máu.', 'The blood for people with thalassemia comes from donors.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8an-p1', type: 'numeric', kind: 'compute',
            prompt: q('Ở tuổi 13, huyết sắc tố từ 120 g/L trở lên là không thiếu máu. Giả sử máu của Mai có 84 g/L. Máu Mai chở được oxygen bằng bao nhiêu phần trăm so với mức 120 g/L?', 'At age 13, haemoglobin of 120 g/L or more means no anaemia. Suppose Mai has 84 g/L. What percentage of the oxygen can Mai’s blood carry, compared with the 120 g/L level?'),
            answer: 70, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 30, feedback: q('Đó là phần còn thiếu. Câu hỏi hỏi phần máu vẫn chở được.', 'That is the missing part. The question asks for the part the blood can still carry.') },
              { value: 36, feedback: q('Đó là số gam còn thiếu trong mỗi lít. Con đổi sang phần trăm của mức cần có.', 'That is how many grams are missing in each litre. Turn the amount Mai has into a percentage of the needed level.') }
            ],
            wrongFeedback: q('Huyết sắc tố bớt đi bao nhiêu phần thì oxygen chở được cũng bớt bấy nhiêu. Con lấy số của Mai chia cho mức cần có.', 'Oxygen falls in step with haemoglobin. Divide Mai’s figure by the level needed.'),
            explain: q('84 : 120 = 0,7, tức là 70%. Mỗi lít máu của Mai giao được ít oxygen hơn hẳn, nên leo cầu thang là hụt hơi. Mai cần được bác sĩ tìm nguyên nhân.', '84 : 120 = 0.7, which is 70%. Each litre of Mai’s blood delivers much less oxygen, so stairs leave Mai breathless. A doctor needs to find the cause.')
          },
          mc('b8an-p2', 'connect',
            q('Nối với bài Máu và hệ tuần hoàn: huyết sắc tố chở oxygen. Hai bạn A và B bằng tuổi nhau, mức cần có của tuổi ấy là 120 g/L. Con đọc hai phiếu trong hình. Nhận xét nào hợp lí?', 'Link to the lesson on blood: haemoglobin carries oxygen. Pupils A and B are the same age; the level needed is 120 g/L. Read the two results in the picture. Which comment makes sense?'), [
              [q('Cả hai cùng thiếu sắt, vì hồng cầu đều nhỏ', 'Both are short of iron, as both have small red cells'), q('Hồng cầu nhỏ có thể do nhiều lí do. Con đọc tiếp dòng cuối.', 'Small red cells can have more than one reason. Read the last line too.')],
              [q('Chỉ A thiếu máu, vì kho sắt của B đủ', 'Only A has anaemia, as B’s iron store is fine'), q('Con so dòng huyết sắc tố của B với mức 120.', 'Compare B’s haemoglobin with the level of 120.')],
              [q('Cả hai thiếu máu, B phải tìm lí do khác', 'Both have anaemia; B’s has another cause'), q('Kho sắt đủ mà vẫn hụt thì cái thiếu không phải là sắt.', 'If the store is full and it is still low, iron is not what is missing.'), true],
              [q('Cả hai đều khoẻ, vì hai số gần bằng nhau', 'Both are healthy, as the two numbers are close'), q('Hai số gần nhau chưa nói được gì. Con so từng số với mức cần có.', 'Being close to each other says nothing. Compare each number with the level needed.')]
            ], q('Lí do của B có thể là thalassemia, cũng có thể là chuyện khác, nên bác sĩ sẽ cho thử thêm. Con đọc phiếu để hiểu lời bác sĩ, chứ không tự kết luận bệnh.', 'B’s cause may be thalassemia or something else, so the doctor will order more tests. Reading a result helps you follow the doctor; it does not replace the doctor.'),
            { svg: figSheets, alt: q('Phiếu máu. A: huyết sắc tố 104, hồng cầu nhỏ, kho sắt cạn. B: huyết sắc tố 102, hồng cầu nhỏ, kho sắt đủ.', 'Blood results. A: haemoglobin 104, small red cells, empty iron store. B: haemoglobin 102, small red cells, enough iron.') }),
          mc('b8an-p3', 'find-error',
            q('Huy mắc thalassemia nặng. Hôm qua truyền máu xong, hôm nay Huy hồng hào, chạy nhảy được. Tú nói: “Thế là khỏi rồi, tháng sau đừng đi viện nữa.” Tú nhầm ở đâu?', 'Huy has severe thalassemia. After a transfusion yesterday, Huy looks rosy and runs about today. Tu says, “You are cured, so skip the hospital next month.” What is Tu’s mistake?'), [
              [q('Hồng cầu được truyền rồi cũng già đi và hết', 'The donated red cells will grow old and be gone'), q('Cơ thể Huy vẫn làm huyết sắc tố kém như trước.', 'Huy’s body still makes haemoglobin as poorly as before.'), true],
              [q('Phải truyền hai túi một lần thì mới khỏi hẳn', 'It takes two bags in one go to be fully cured'), q('Truyền nhiều hơn thì gene của Huy có đổi không?', 'Would more blood change Huy’s genes?')],
              [q('Phải uống thêm viên sắt thì máu mới ở lại', 'Iron pills are needed to keep the new blood in'), q('Máu truyền vào đã mang theo sắt. Con nhớ Huy phải dùng thuốc gì?', 'The donated blood already brings iron. What medicine does Huy have to take?')],
              [q('Phải nằm viện đủ một tháng thì mới khỏi', 'Only a full month in hospital brings a cure'), q('Nằm nghỉ có làm cơ thể tạo huyết sắc tố khác đi không?', 'Does resting change how the body makes haemoglobin?')]
            ], q('Hồng cầu khoẻ cũng chỉ sống khoảng 3 đến 4 tháng. Vì vậy người bệnh nặng phải truyền đúng hẹn. Bỏ hẹn thì mệt trở lại, các cơ quan lại thiếu oxygen.', 'Even healthy red cells live only about 3 to 4 months. So people who are severely ill need transfusions on schedule. Miss one, and the tiredness returns as organs run short of oxygen.')),
          {
            id: 'b8an-p4', type: 'order', kind: 'real-world',
            prompt: q('Mấy tuần nay Vân xanh xao, leo cầu thang là hụt hơi. Con xếp các việc theo thứ tự nên làm.', 'For some weeks Van has been pale and breathless on the stairs. Put the steps in the right order.'),
            items: [
              { text: q('Vân kể cho bố mẹ mình thấy thế nào, từ bao giờ.', 'Van tells the parents what it feels like and since when.') },
              { text: q('Bố mẹ đưa Vân đi khám, bác sĩ hỏi chuyện ăn uống.', 'The parents take Van to a doctor, who asks about meals.') },
              { text: q('Vân được lấy một ít máu để làm xét nghiệm.', 'A little of Van’s blood is taken for testing.') },
              { text: q('Phiếu cho thấy kho sắt cạn, bác sĩ tìm xem vì đâu.', 'The result shows an empty iron store; the doctor looks for the reason.') },
              { text: q('Vân uống thuốc theo đơn rồi thử máu lại đúng hẹn.', 'Van takes the prescribed medicine and returns for another blood test.') }
            ],
            wrongFeedback: q('Với mỗi việc, con hỏi: muốn làm việc này thì phải biết điều gì trước?', 'For each step, ask what must be known before it can be done.'),
            explain: q('Thuốc đứng gần cuối, vì phải biết thiếu gì và vì sao thiếu thì mới chữa đúng. Thử máu lại cho biết thuốc có tác dụng không.', 'Medicine comes near the end, because the right treatment depends on what is missing and why. The second test shows whether it is working.')
          },
          mc('b8an-p5', 'find-error',
            q('Chị Ngân 15 tuổi. Kỳ kinh nào của chị cũng dài 9 ngày, có hôm mỗi giờ phải thay băng một lần, chị hay chóng mặt. Bạn chị bảo: “Con gái ai chẳng thế, cố chịu đi.” Bạn chị nhầm ở đâu?', 'Ngan is 15. Every period lasts 9 days, on some days a pad is full within an hour, and Ngan often feels dizzy. A friend says, “All girls go through that, just bear it.” What is the friend’s mistake?'), [
              [q('Mấy ngày ấy chị phải nằm nghỉ, không đi học', 'Ngan should stay in bed those days, not at school'), q('Nằm nghỉ có làm máu ra ít hơn không? Con để ý số ngày và số lần thay băng.', 'Does lying down reduce the bleeding? Look at the days and how often the pad fills.')],
              [q('Chóng mặt là do học khuya, không phải do kinh', 'The dizziness comes from late study, not the period'), q('Có thể, nhưng còn manh mối nào rõ hơn trong câu chuyện?', 'Perhaps, but is there a clearer clue in the story?')],
              [q('Ra nhiều và lâu như vậy thì nên đi khám', 'Bleeding that much for that long needs a doctor'), q('Mất máu tháng này qua tháng khác thì kho sắt dễ cạn.', 'Losing blood month after month can empty the iron store.'), true],
              [q('Chị nên uống ít nước để máu ra ít hơn', 'Ngan should drink less water to bleed less'), q('Uống ít nước chỉ làm người thêm mệt. Máu kinh không phải do nước uống vào.', 'Less water only makes a person more tired. A period does not come from what you drink.')]
            ], q('Các bác sĩ dặn: kinh kéo dài hơn 7 ngày, hay cứ 1 đến 2 giờ đã phải thay băng thì nên đi khám. Chuyện này không có gì xấu hổ, chị nói với mẹ hoặc cô y tế.', 'Doctors advise a check-up if a period lasts more than 7 days or a pad fills every 1 to 2 hours. It is nothing to be ashamed of. Ngan can tell her mother or the school nurse.')),
          mc('b8an-p6', 'what-if',
            q('Bác sĩ thấy Vy thiếu sắt nên kê viên sắt. Uống được 3 tuần, Vy hết mệt. Nếu Vy tự ngừng thuốc và bỏ hẹn thử máu lại thì điều gì dễ xảy ra?', 'A doctor finds that Vy is short of iron and prescribes iron pills. After 3 weeks Vy no longer feels tired. What is likely if Vy stops the pills and skips the next blood test?'), [
              [q('Không sao cả, hết mệt là kho sắt đã đầy lại', 'Nothing; feeling fine means the store is full again'), q('Cảm giác khoẻ và lượng sắt để dành có luôn đi cùng nhau không? Ai đo được?', 'Do feeling well and stored iron always go together? What could measure it?')],
              [q('Vy dễ thiếu máu trở lại sau một thời gian', 'Vy may well become anaemic again after a while'), q('Đỡ mệt đến trước, kho sắt đầy lại đến sau.', 'Feeling better comes first; a full store comes later.'), true],
              [q('Cơ thể quen thuốc, từ nay hết lấy được sắt', 'The body gets used to pills and stops taking iron in'), q('Trước khi có thuốc, cơ thể vẫn lấy sắt từ đâu?', 'Where did the body get iron before the pills?')],
              [q('Hồng cầu vỡ hết ngay trong ngày ngừng thuốc', 'All the red cells break on the day the pills stop'), q('Hồng cầu đã làm xong còn sống được bao lâu nữa?', 'How long do finished red cells go on living?')]
            ], q('Thường phải mất 3 đến 6 tháng cơ thể mới đủ sắt lại. Uống bao lâu là do bác sĩ quyết định theo kết quả thử máu. Khó chịu vì thuốc thì Vy báo bác sĩ, đừng tự bỏ.', 'It often takes 3 to 6 months for iron to return to normal. The doctor decides how long, using blood tests. If the pills upset Vy, the doctor should hear about it; do not just stop.'))
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời đang chờ con quyết định.', 'Three real situations are waiting for your decision.'),
        questions: [
          mc('b8an-a1', 'real-world',
            q('Cô Hiền thử máu, biết mình mang gene thalassemia. Chồng cô cũng đi thử, chú không mang gene bệnh này. Hai người định sinh con. Con của họ có thể thế nào?', 'A blood test shows that Hien carries a thalassemia gene. Hien’s husband is tested too and does not carry it. They plan to have children. What can be said about the children?'), [
              [q('Có thể mang gene, nhưng không mắc bệnh', 'They may carry the gene but will not be ill'), q('Bố không có gene bệnh để truyền sang con.', 'The father has no thalassemia gene to pass on.'), true],
              [q('Con nào cũng mang gene, vì mẹ có sẵn', 'All will carry the gene, as the mother has it'), q('Cô Hiền có một gene bệnh và một gene lành. Con nhận cái nào?', 'Hien has one thalassemia gene and one normal gene. Which one does a child get?')],
              [q('Con gái sẽ mắc bệnh, con trai thì không', 'Daughters will be ill, sons will not'), q('Thalassemia gặp ở cả nam và nữ. Con đếm gene bệnh nhận từ mỗi người.', 'Both boys and girls can have thalassemia. Count the genes from each parent.')],
              [q('Con đầu khoẻ mạnh, con thứ hai mắc bệnh', 'The first child is healthy, the second ill'), q('Mỗi lần sinh con, gene được truyền lại từ đầu. Thứ tự có ảnh hưởng không?', 'Genes are passed on afresh each time. Does the order matter?')]
            ], q('Muốn mắc bệnh, con phải nhận gene bệnh từ cả hai phía. Nếu cả hai vợ chồng cùng mang gene thì họ nên gặp bác sĩ trước khi sinh con. Vì thế người lớn được khuyên thử máu trước khi cưới.', 'To be ill, a child must get the gene from both sides. If both parents were carriers, they should see a doctor before having a baby. That is why adults are advised to be tested before marriage.')),
          mc('b8an-a2', 'real-world',
            q('Phiếu của cô Thu ghi: mang gene thalassemia, thiếu máu rất nhẹ, kho sắt đủ. Có người bán hàng trên mạng nhắn: “Uống viên sắt này một tháng là hồng hào.” Cô Thu nên làm gì?', 'Thu’s result says: thalassemia carrier, very mild anaemia, enough iron. An online seller writes, “One month of these iron pills and you will glow.” What should Thu do?'), [
              [q('Uống đủ một tháng rồi mới đi thử máu lại', 'Take them for one month, then test again'), q('Phiếu của cô Thu có dòng nào cho thấy cần thêm sắt không?', 'Does any line of the result say more iron is needed?')],
              [q('Uống cùng nước cam cho sắt vào nhanh hơn', 'Take them with orange juice to work faster'), q('Cách ấy làm sắt vào nhiều hơn. Cô Thu có cần thế không?', 'That brings in more iron. Is that what Thu needs?')],
              [q('Không uống, và kiêng hẳn thịt cá suốt đời', 'Refuse, and never eat meat or fish again'), q('Bữa ăn thường ngày khác viên sắt. Bác sĩ có dặn cô kiêng không?', 'Daily food is not the same as pills. Did a doctor tell Thu to avoid it?')],
              [q('Không mua, có gì thắc mắc thì hỏi bác sĩ', 'Not buy them, and ask the doctor if unsure'), q('Không thiếu sắt thì thêm sắt chẳng giúp gì.', 'With enough iron already, more does not help.'), true]
            ], q('Người mang gene đôi khi thiếu máu nhẹ. Kiểu này không cần chữa, và viên sắt cũng không giúp nó đỡ hơn. Uống sắt khi đã đủ còn có thể gây hại.', 'Carriers sometimes have mild anaemia. It needs no treatment, and iron pills do not improve it. Taking iron when you already have enough can even do harm.')),
          {
            id: 'b8an-a3', type: 'open', kind: 'explain',
            prompt: q('Nhóm lớp nhắn: “Huy bảo mình bị thalassemia, phải truyền máu. Có lây không, tớ đổi chỗ nhé?” Hà nhắn tiếp: “Dạo này tớ cũng xanh xao, mai mua viên sắt uống.” Con trả lời hai bạn thế nào?', 'In the class chat: “Huy says it is thalassemia and needs transfusions. Is it catching? Should I change seats?” Then Ha: “I look pale too. I’ll buy iron pills tomorrow.” What do you write to them?'),
            points: [
              q('Thalassemia do gene, ngồi cạnh hay chơi chung không lây.', 'Thalassemia comes from genes; sitting or playing together cannot spread it.'),
              q('Nghĩ ra một việc cụ thể để giúp Huy, và không đem bệnh của bạn ra đùa.', 'Name one real way to help Huy, and do not joke about the illness.'),
              q('Khuyên Hà báo bố mẹ, đi khám và thử máu trước, đừng tự mua viên sắt.', 'Tell Ha to talk to the parents and get tested first, not to buy iron pills.')
            ],
            model: q('Không lây đâu, bệnh của Huy là do gene bố mẹ truyền cho. Cậu cứ ngồi cạnh như mọi khi, hôm nào Huy đi truyền máu thì tụi mình chép bài hộ. Còn Hà ơi, xanh xao có nhiều lí do lắm. Cậu nói với mẹ đưa đi khám, thử máu đã. Chưa biết mà uống sắt thì có khi lại hại.', 'It is not catching. Huy’s illness comes from genes passed on by the parents. Sit next to Huy as always, and on transfusion days we can take turns copying the notes. And Ha, there are many reasons for looking pale. Ask your mum to take you to a doctor and find out what is missing first. Taking iron without knowing could do harm.'),
            explain: q('Con không cần đoán Hà bị gì. Con giúp nhiều nhất khi nói đúng, nói nhẹ nhàng và chỉ bạn tới người lớn.', 'You need not guess what Ha has. You help most by being correct, being gentle and pointing your friend to an adult.')
          }
        ],
        mission: q('Trong một tuần, con ghi lại bữa trưa mỗi ngày: món nào có sắt, có rau quả tươi không, có uống trà cùng bữa không. Cuối tuần con bàn với bố mẹ một điều muốn đổi.', 'For one week, note your lunch each day: which dish had iron, was there fresh fruit or vegetables, was there tea with it? At the end, talk with your parents about one thing to change.')
      },
      review: {
        cards: [
          { id: 'b8an-r1', front: q('Vì sao người thiếu máu mau mệt, hay hụt hơi?', 'Why do people with anaemia tire quickly and get breathless?'), back: q('Máu có ít huyết sắc tố nên chở ít oxygen, các cơ quan nhận không đủ.', 'The blood has little haemoglobin and carries less oxygen, so the organs do not get enough.') },
          { id: 'b8an-r2', front: q('Kho sắt trong cơ thể cạn vì những lí do nào?', 'Why does the body’s iron store run out?'), back: q('Ăn ít món có sắt, hoặc mất máu lâu ngày: kinh nguyệt ra nhiều, vết loét rỉ máu, giun móc.', 'Too little iron in food, or slow blood loss: heavy periods, a bleeding ulcer, hookworms.') },
          { id: 'b8an-r3', front: q('Người mang gene thalassemia khác người mắc bệnh ở đâu?', 'How is a thalassemia carrier different from someone who is ill?'), back: q('Người mang gene chỉ nhận gene bệnh từ một người, thường vẫn khoẻ. Người mắc bệnh nhận từ cả bố lẫn mẹ.', 'A carrier has the gene from one parent only and is usually healthy. A person who is ill got it from both parents.') },
          { id: 'b8an-r4', front: q('Ăn thế nào để cơ thể lấy được nhiều sắt?', 'How should you eat to take in more iron?'), back: q('Ăn thịt, cá, trứng, đậu, rau xanh đậm, kèm rau quả tươi giàu vitamin C. Đừng uống trà, cà phê cùng bữa hay ngay sau bữa.', 'Eat meat, fish, eggs, beans and dark greens with fresh fruit rich in vitamin C. No tea or coffee with or right after the meal.') },
          { id: 'b8an-r5', front: q('Vì sao phải thử máu trước khi uống viên sắt?', 'Why test the blood before taking iron pills?'), back: q('Xanh xao có thể không phải do thiếu sắt. Uống khi không thiếu thì sắt dư, có thể hại gan. Để bác sĩ quyết định.', 'Looking pale may not be from lack of iron. If you do not lack it, extra iron can harm the liver. Let a doctor decide.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
