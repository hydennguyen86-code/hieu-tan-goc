/* Lesson: b8-sleep — Vì sao tuổi thiếu niên khó ngủ sớm, khó dậy sớm: sức ép ngủ, đồng hồ trong não và melatonin, ánh sáng, caffeine, thiếu ngủ, khi nào đi khám (KHTN 8, Bài 37, bảo vệ hệ thần kinh). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; vài trang dài chỉ đọc phần đầu):
 * - Hai cơ chế của giấc ngủ, đồng hồ trong não nhận tin ánh sáng từ mắt, tuyến tùng tiết melatonin, adenosine tăng dần khi thức, caffeine chặn adenosine; thiếu ngủ làm khó tập trung, phản ứng chậm: NINDS, NIH,
 *   https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-understanding-sleep ; NHLBI, NIH (2022-03-24), https://www.nhlbi.nih.gov/health/sleep/sleep-wake-cycle .
 * - Tuổi dậy thì đồng hồ dời muộn (bảng 2: 1–3 giờ ở người, cũng thấy ở khỉ, chuột), sức ép ngủ tăng chậm hơn, nhu cầu ngủ không giảm, giờ vào học và học thêm làm ngủ ít: Carskadon (2011), PMC3130594, https://doi.org/10.1016/j.pcl.2011.03.003 (toàn văn qua PubMed).
 *   Phần “sức ép ngủ tăng chậm hơn” dựa trên các nghiên cứu nhỏ, nên bài viết “nghiên cứu cho thấy có lẽ”.
 * - Dời muộn tới 2 giờ khi bắt đầu dậy thì; cất màn hình khỏi phòng ngủ, tắt ít nhất 60 phút trước khi ngủ; giờ dậy ngày thường và ngày nghỉ như nhau: American Academy of Pediatrics (2026-08-07),
 *   https://www.healthychildren.org/English/healthy-living/sleep/Pages/healthy-sleep-habits-how-many-hours-does-your-child-need.aspx .
 * - Ánh sáng buổi tối và đầu đêm đẩy đồng hồ muộn đi, ánh sáng cuối đêm và sáng sớm kéo sớm lại; càng thức lâu sức ép ngủ càng lớn: Carskadon và Tarokh (2014), PMC4658519, https://doi.org/10.1111/nure.12147 .
 * - 13–18 tuổi ngủ 8–10 giờ trong 24 giờ: đồng thuận của American Academy of Sleep Medicine (2016), theo NICHD, NIH (2019-04-29), https://www.nichd.nih.gov/health/topics/sleep/conditioninfo/how-much ; CDC (2024-05-15), https://www.cdc.gov/sleep/about/index.html .
 * - Màn hình và giấc ngủ: 16 chuyên gia đồng ý rằng dùng màn hình và nội dung xem trước khi ngủ làm trẻ em, thiếu niên ngủ kém; không đạt đồng thuận về riêng ánh sáng màn hình: National Sleep Foundation (2024), https://doi.org/10.1016/j.sleh.2024.05.001 (tóm tắt trên PubMed;
 *   câu về ánh sáng: phần trích kết quả tìm kiếm).
 * - Cuối tuần thức khuya hơn 1,5 giờ, dậy muộn hơn 3 giờ thì melatonin tăng muộn thêm khoảng 45 phút (45 bạn 15–17 tuổi, hai thí nghiệm): Crowley và Carskadon (2010), https://doi.org/10.3109/07420528.2010.503293 (tóm tắt).
 * - Caffeine: người lớn trung bình khoảng 5 giờ bớt một nửa, mỗi người mỗi khác; trẻ trên 9 tháng tương tự người lớn: StatPearls, NCBI (2024-05-29), https://www.ncbi.nlm.nih.gov/books/NBK519490/ . Uống trước khi ngủ 6 giờ vẫn làm hại giấc ngủ (400 mg, người lớn): Drake và cộng sự (2013),
 *   https://doi.org/10.5664/jcsm.3170 (tóm tắt). Không dùng caffeine buổi chiều, tối: CDC, trang trên.
 * - Thiếu ngủ: khó học, khó nhớ, dễ cáu, buồn, phản ứng chậm, có lúc ngủ gật vài giây mà không biết; lái xe nguy hiểm: NHLBI (2022-06-15), https://www.nhlbi.nih.gov/health/sleep-deprivation/health-effects .
 * - Thói quen ngủ cho trẻ vị thành niên: ngủ dậy đúng giờ, hạn chế thiết bị điện tử ít nhất 1 giờ trước ngủ, tránh cà phê, trà sữa, trà, tránh ngủ trưa lâu, rối loạn kéo dài thì đi khám: Bệnh viện Nhi Trung ương (2023-09-09),
 *   https://benhviennhitrunguong.gov.vn/huong-dan-ve-sinh-giac-ngu-dung-cach-cho-tre-vi-thanh-nien.html .
 * - Ngáy to, ngừng thở rồi thở lại, thở hổn hển, ban ngày rất mệt thì đi khám; người chứng kiến kể lại giúp bác sĩ; không uống thuốc ngủ khi bác sĩ chưa khuyên: NHS (2026-05-11), https://www.nhs.uk/conditions/sleep-apnoea/ . Mất ngủ, thuốc ngủ: NHS (2024-03-19), https://www.nhs.uk/conditions/insomnia/ .
 * - Nằm khoảng 20 phút chưa ngủ được thì dậy, làm việc nhẹ nhàng như đọc sách, buồn ngủ hãy nằm lại: NHS, https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-fall-asleep-faster-and-sleep-better/ .
 * - Buồn mãi không hết, mất hứng thú, khó ngủ thì đi khám: NHS (2023-05-16), https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/children-depressed-signs/ .
 * - Melatonin cho trẻ em: chưa rõ liều, chưa rõ về lâu dài, phải hỏi nhân viên y tế: NCCIH, NIH (2024-05), https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know .
 * - Tổng đài 111, miễn phí, 24/24, Cục Bà mẹ và Trẻ em, Bộ Y tế (trích): https://tongdai111.vn/sites/gioi-thieu .
 * Tên, chuyện, đồ thị melatonin và số caffeine trong câu hỏi là giả sử. Bài không thay bác sĩ, không nêu liều thuốc. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', PURPLE = '#6d28d9', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (mg|ngày|tuần|tháng|tuổi|giờ|tiếng|phút|đêm|weeks|months|hours|minutes|years)/g, '$1' + NB + '$2').replace(/giờ (\d)/g, 'giờ' + NB + '$1'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, rx, fill, stroke, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2.5) + '"/>'; }
  function no(x, y, r) { var k = r * 0.7; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#dc2626" stroke-width="6"/>' + path('M' + (x - k) + ',' + (y - k) + ' L' + (x + k) + ',' + (y + k), '#dc2626', 6); }
  function cross(x, y, k) { return path('M' + x + ',' + (y - 20 * k) + ' V' + (y + 20 * k) + ' M' + (x - 20 * k) + ',' + y + ' H' + (x + 20 * k), BLUE, 13 * k); }

  /* Clock face with computed hands. */
  function clock(x, y, r, h, m) {
    var s = '<circle class="clock" data-t="' + h + ':' + m + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>', i, a;
    for (i = 0; i < 12; i++) { a = i * Math.PI / 6; s += path('M' + (x + Math.sin(a) * r * 0.8).toFixed(1) + ',' + (y - Math.cos(a) * r * 0.8).toFixed(1) + ' L' + (x + Math.sin(a) * r * 0.92).toFixed(1) + ',' + (y - Math.cos(a) * r * 0.92).toFixed(1), LINE, 2); }
    function hand(deg, len, w) { var b = deg * Math.PI / 180; return path('M' + x + ',' + y + ' L' + (x + Math.sin(b) * len).toFixed(1) + ',' + (y - Math.cos(b) * len).toFixed(1), INK, w, ' stroke-linecap="round"'); }
    return s + hand((h % 12) * 30 + m / 2, r * 0.48, 4.5) + hand(m * 6, r * 0.72, 3);
  }
  /* The clock inside the brain. */
  function brain(x, y, k, h, m) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + shape('M-54,10 Q-66,-14 -44,-28 Q-38,-52 -12,-48 Q8,-62 28,-46 Q54,-44 54,-18 Q68,2 50,20 Q46,42 22,40 Q12,52 -6,44 Q-30,52 -38,34 Q-56,32 -54,10 Z', '#fbcfe8', '#be185d', 3) + path('M8,42 Q14,56 26,60', '#be185d', 9, ' stroke-linecap="round"') + clock(0, -4, 31, h, m) + '</g>';
  }
  function face(x, y, k, long, eyes, mouth) {
    var e = eyes === 'open' ? dot(-12, 8, 4, INK, INK) + dot(12, 8, 4, INK, INK) : path('M-18,8 Q-12,14 -6,8 M6,8 Q12,14 18,8', INK, 3);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + (long ? shape('M-38,-2 Q-44,40 -30,44 H30 Q44,40 38,-2 Z', '#292524', '#292524') : '') + '<circle cx="0" cy="8" r="34" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="2.5"/><path d="M-34,4 Q-36,-32 0,-32 Q36,-32 34,4 Q0,-14 -34,4 Z" fill="#292524"/>' + e +
      path(mouth === 'sad' ? 'M-9,28 Q0,20 9,28' : mouth === 'o' ? 'M-5,26 Q0,18 5,26 Q0,34 -5,26' : 'M-8,25 H8', INK, 3) + '</g>';
  }
  function bed(x, y, long, eyes, cover) { return box(x - 62, y - 44, 124, 142, 10, '#d6a77a', '#7c4a21', 3) + box(x - 50, y - 34, 100, 62, 14, '#ffffff') + face(x, y, 0.82, long, eyes) + box(x - 56, y + 40, 112, 54, 10, cover); }
  function moon(x, y, k) { return shape('M' + (x + 8 * k) + ',' + (y - 24 * k) + ' Q' + (x - 26 * k) + ',' + (y - 20 * k) + ' ' + (x - 20 * k) + ',' + (y + 8 * k) + ' Q' + (x - 10 * k) + ',' + (y + 30 * k) + ' ' + (x + 20 * k) + ',' + (y + 16 * k) + ' Q' + (x - 6 * k) + ',' + (y + 10 * k) + ' ' + (x + 8 * k) + ',' + (y - 24 * k) + ' Z', '#fde68a', OCHRE); }
  function sun(x, y, r) { var s = '', i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += 'M' + (x + Math.cos(a) * (r + 5)).toFixed(1) + ',' + (y + Math.sin(a) * (r + 5)).toFixed(1) + ' L' + (x + Math.cos(a) * (r + 14)).toFixed(1) + ',' + (y + Math.sin(a) * (r + 14)).toFixed(1) + ' '; } return path(s.trim(), '#d97706', 4) + dot(x, y, r, '#fde047', '#d97706'); }
  function lamp(x, y) { return path('M' + x + ',' + (y - 44) + ' V' + (y - 24), LINE, 4) + shape('M' + (x - 26) + ',' + (y + 4) + ' Q' + (x - 24) + ',' + (y - 24) + ' ' + x + ',' + (y - 24) + ' Q' + (x + 24) + ',' + (y - 24) + ' ' + (x + 26) + ',' + (y + 4) + ' Z', '#94a3b8') + shape('M' + (x - 12) + ',' + (y + 4) + ' Q' + x + ',' + (y + 24) + ' ' + (x + 12) + ',' + (y + 4) + ' Z', '#fde047', '#d97706') + path('M' + (x - 24) + ',' + (y + 14) + ' l-9,12 M' + x + ',' + (y + 26) + ' v13 M' + (x + 24) + ',' + (y + 14) + ' l9,12', '#d97706', 4); }
  function phone(x, y) { return box(x - 20, y - 36, 40, 72, 8, '#1e293b') + '<rect x="' + (x - 15) + '" y="' + (y - 28) + '" width="30" height="54" rx="3" fill="#bae6fd"/>'; }
  function cup(x, y) { return shape('M' + (x - 30) + ',' + (y - 20) + ' H' + (x + 30) + ' Q' + (x + 28) + ',' + (y + 26) + ' ' + (x + 12) + ',' + (y + 30) + ' H' + (x - 12) + ' Q' + (x - 28) + ',' + (y + 26) + ' ' + (x - 30) + ',' + (y - 20) + ' Z', '#ffffff') + '<ellipse cx="' + x + '" cy="' + (y - 20) + '" rx="30" ry="8" fill="#78350f" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M' + (x + 29) + ',' + (y - 8) + ' q20,2 14,18 q-4,10 -20,8', LINE, 3) + path('M' + (x - 8) + ',' + (y - 34) + ' q-6,-9 0,-18 M' + (x + 8) + ',' + (y - 34) + ' q-6,-9 0,-18', '#94a3b8', 3); }
  /* Sleep-pressure tank, f = how full (0 to 1). */
  function tank(x, y, f) { var h = Math.round(92 * f); return box(x - 28, y - 50, 56, 100, 9, '#f1f5f9', LINE, 3) + '<rect class="fill" data-f="' + f + '" x="' + (x - 24) + '" y="' + (y + 46 - h) + '" width="48" height="' + h + '" rx="5" fill="#f59e0b"/>' + path('M' + (x + 28) + ',' + (y - 25) + ' h-11 M' + (x + 28) + ',' + y + ' h-11 M' + (x + 28) + ',' + (y + 25) + ' h-11', LINE, 2.5); }

  var figHook = card(moon(64, 46, 1) + clock(200, 50, 36, 21, 30) + bed(96, 150, true, 'closed', '#f9a8d4') + bed(304, 150, false, 'open', '#93c5fd') + lab(96, 276, 'Na, 8 tuổi', 'Na, age 8') + lab(304, 276, 'Minh, 13 tuổi', 'Minh, age 13'), 312);
  var figPressure = card(tank(72, 66, 0.12) + S.arrow(112, 66, 158, 66, LINE) + tank(200, 66, 0.5) + S.arrow(240, 66, 286, 66, LINE) + tank(328, 66, 0.92) + lab(72, 146, 'sáng', 'morning') + lab(200, 146, 'chiều', 'afternoon') + lab(328, 146, 'tối', 'night', PURPLE), 182);
  var figClock = card(moon(56, 70, 1.1) + S.arrow(88, 70, 118, 70, LINE) + brain(188, 72, 0.95, 22, 0) + S.arrow(252, 70, 284, 70, PURPLE) + face(338, 66, 0.95, false, 'closed') + [[262, 44], [276, 30], [266, 98], [282, 110]].map(function (p) { return dot(p[0], p[1], 6, '#a78bfa', PURPLE, 'mel'); }).join('') + lab(66, 156, 'trời tối', 'dark') + lab(190, 156, 'não', 'brain') + lab(322, 156, 'báo đêm', 'night signal', PURPLE), 192);
  var figTwo = card(tank(58, 82, 0.92) + S.arrow(96, 82, 130, 82, '#b45309') + bed(200, 58, true, 'closed', '#c4b5fd') + S.arrow(304, 82, 270, 82, PURPLE) + brain(347, 82, 0.62, 22, 0) + lab(90, 188, 'thức đã lâu', 'long awake', OCHRE) + lab(302, 188, 'giờ của đêm', 'night time', PURPLE), 224);
  var figShift = card(lab(200, 32, 'giờ bắt đầu buồn ngủ', 'when sleepiness starts') + brain(96, 116, 1, 21, 0) + S.arrow(174, 112, 222, 112, RED) + brain(300, 116, 1, 22, 30) + lab(96, 206, '9 tuổi', 'age 9') + lab(300, 206, '14 tuổi', 'age 14', RED), 242);
  var figSlow = card(lab(200, 32, 'cùng thức lâu như nhau', 'awake for just as long') + tank(108, 116, 0.88) + tank(292, 116, 0.6) + lab(108, 196, 'trẻ nhỏ', 'child') + lab(292, 196, 'thiếu niên', 'teenager', RED), 232);
  var figSchool = card(clock(260, 50, 30, 6, 0) + path('M240,24 l-10,-9 M280,24 l10,-9', RED, 6, ' stroke-linecap="round"') + '<rect class="slept" x="20" y="96" width="240" height="44" fill="#a78bfa" stroke="' + LINE + '" stroke-width="2.5"/><rect class="lost" x="260" y="96" width="120" height="44" fill="#ffffff" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 5"/>' + path('M260,82 V150', RED, 4) + moon(66, 50, 0.8) + lab(136, 178, 'ngủ được', 'slept', PURPLE) + lab(318, 178, 'còn thiếu', 'missing', RED), 214);
  var figLight = card(sun(50, 74, 20) + brain(144, 74, 0.68, 21, 0) + S.arrow(172, 134, 104, 134, GREEN) + path('M200,20 V200', '#cbd5e1', 2) + lamp(250, 74) + brain(340, 74, 0.68, 23, 0) + S.arrow(306, 134, 374, 134, RED) + lab(100, 176, 'kéo sớm lại', 'earlier', GREEN) + lab(300, 176, 'đẩy muộn đi', 'later', RED), 212);
  var figPhone = card(box(34, 82, 100, 44, 8, '#d6a77a', '#7c4a21', 3) + phone(84, 56) + path('M200,14 V150', LINE, 9) + bed(300, 56, false, 'closed', '#93c5fd') + lab(90, 188, 'để bên ngoài', 'left outside') + lab(300, 188, 'phòng ngủ', 'bedroom'), 224);
  var figCaf = card(cup(84, 82) + S.arrow(140, 78, 204, 78, LINE) + tank(290, 76, 0.85) + '<path class="cover" d="M244,34 H336 V100 Q313,112 290,100 Q267,88 244,100 Z" fill="#a16207" stroke="#713f12" stroke-width="3"/>' + lab(90, 160, 'caffeine vào', 'caffeine') + lab(290, 160, 'che mất', 'hidden', RED), 196);
  var book = shape('M72,40 Q50,28 28,36 V96 Q50,88 72,100 Q94,88 116,96 V36 Q94,28 72,40 Z', '#ffffff') + path('M72,40 V100 M40,52 H60 M40,68 H60 M84,52 H104 M84,68 H104', '#64748b', 3);
  var bike = path('M296,84 L314,56 H342 L356,84 M314,56 L326,84 H296 M326,84 L342,56 L338,44 H350 M314,56 L310,46 H320', RED, 4) + '<circle cx="296" cy="84" r="18" fill="none" stroke="' + LINE + '" stroke-width="4"/><circle cx="358" cy="84" r="18" fill="none" stroke="' + LINE + '" stroke-width="4"/>';
  var figShort = card(book + face(200, 60, 1, false, 'open', 'sad') + bike + lab(72, 144, 'khó nhớ', 'forgetful') + lab(200, 144, 'dễ cáu', 'grumpy') + lab(326, 144, 'chậm hơn', 'slower', RED), 180);
  var figWeekend = card(brain(96, 72, 1, 22, 30) + S.arrow(174, 70, 222, 70, RED) + brain(300, 72, 1, 23, 15) + lab(96, 164, 'thứ Sáu', 'Friday') + lab(300, 164, 'Chủ nhật', 'Sunday', RED), 200);
  var cal = box(166, 24, 68, 72, 7, '#ffffff') + '<rect x="166" y="24" width="68" height="18" rx="5" fill="#dc2626"/>' + path('M176,56 l8,8 M184,56 l-8,8 M196,56 l8,8 M204,56 l-8,8 M216,56 l8,8 M224,56 l-8,8 M176,76 l8,8 M184,76 l-8,8 M196,76 l8,8 M204,76 l-8,8 M216,76 l8,8 M224,76 l-8,8', LINE, 3);
  var figSigns = card(face(66, 58, 0.95, false, 'closed', 'o') + path('M104,70 q6,-12 12,0 M140,70 q6,-12 12,0', LINE, 4) + path('M122,62 l12,12 M134,62 l-12,12', '#dc2626', 5) + cal + face(332, 58, 0.95, true, 'open', 'sad') + lab(68, 146, 'nghẹn', 'choking') + lab(200, 146, 'nhiều tuần', 'for weeks') + lab(332, 146, 'rất buồn', 'very sad') + S.arrow(200, 180, 200, 206, LINE) + cross(150, 232, 0.9) + lab(184, 240, 'bác sĩ', 'doctor', BLUE, 'start'), 276);
  var figSummary = card(tank(66, 72, 0.92) + S.arrow(104, 72, 134, 72, '#b45309') + bed(200, 48, false, 'closed', '#93c5fd') + S.arrow(300, 72, 268, 72, PURPLE) + brain(344, 72, 0.62, 22, 30) + lab(92, 178, 'sức ép ngủ', 'sleep pressure', OCHRE) + lab(312, 178, 'đồng hồ', 'brain clock', PURPLE) + path('M20,212 H380', '#94a3b8', 2) +
    sun(68, 268, 20) + phone(200, 266) + no(200, 266, 42) + cup(326, 276) + no(326, 270, 44) + lab(70, 342, 'nắng sớm', 'sunlight', GREEN) + lab(200, 342, 'cất máy', 'no phone', RED) + lab(324, 342, 'chiều, tối', 'late drinks', RED), 378);

  /* Made-up melatonin curves of two brothers: same height, B two hours later. */
  function gx(h) { return 52 + (h - 19) * 52; }
  function gy(v) { return 196 - v * 116; }
  function curve(mid) { var s = '', i, h; for (i = 0; i <= 60; i++) { h = 19 + i * 0.1; s += (i ? ' L' : 'M') + gx(h).toFixed(1) + ',' + gy(0.05 + 0.95 / (1 + Math.exp(-(h - mid) * 4))).toFixed(1); } return s; }
  var figGraph = card(lab(52, 34, 'melatonin trong máu', 'melatonin in the blood', INK, 'start') + path('M52,62 V196 H376', LINE, 3) + [19, 21, 23, 25].map(function (h) { return path('M' + gx(h) + ',196 v8', LINE, 3) + same(gx(h), 228, String(h > 24 ? h - 24 : h)); }).join('') +
    '<path class="curve" data-mid="20.7" d="' + curve(20.7) + '" fill="none" stroke="' + BLUE + '" stroke-width="5"/><path class="curve" data-mid="22.7" d="' + curve(22.7) + '" fill="none" stroke="#c2410c" stroke-width="5" stroke-dasharray="11 6"/>' + same(gx(20.7) - 28, 122, 'A', BLUE, 26) + same(gx(22.7) + 32, 146, 'B', '#c2410c', 26) + lab(200, 260, 'giờ trong đêm', 'hour of the night'), 294);

  var altTwo = q('Bình sức ép ngủ đã đầy và đồng hồ trong não chỉ giờ đêm, cả hai cùng kéo bạn nhỏ vào giường.', 'A full tank of sleep pressure and the brain clock at night both pull a child into bed.');
  var altShift = q('Hai chiếc đồng hồ trong não, ví dụ: bạn 9 tuổi buồn ngủ từ 21 giờ, bạn 14 tuổi từ 22 giờ 30.', 'Two brain clocks, for example: a 9-year-old gets sleepy from 21:00, a 14-year-old from 22:30.');
  var altSchool = q('Thanh giấc ngủ bị chuông 6 giờ cắt ngang, phần sau còn thiếu.', 'A bar of sleep cut off by the 6:00 alarm; the last part is missing.');
  var altLight = q('Nắng sáng sớm kéo đồng hồ trong não sớm lại. Đèn sáng buổi khuya đẩy đồng hồ muộn đi.', 'Early sunlight pulls the brain clock earlier. A bright lamp late at night pushes it later.');
  var altCaf = q('Tách cà phê, mũi tên tới bình sức ép ngủ. Bình vẫn gần đầy nhưng bị một tấm rèm che.', 'A cup of coffee and an arrow to the sleep pressure tank. The tank is still nearly full, but a curtain covers it.');
  var altSigns = q('Bạn ngủ há miệng bị nghẹn thở, tờ lịch gạch nhiều ngày, bạn mặt buồn. Mũi tên chỉ tới bác sĩ.', 'A sleeper who chokes, a calendar with many days crossed, a sad face. An arrow leads to a doctor.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-sleep',
    version: 1,
    minutes: 30,
    summary: q('Tới tuổi dậy thì, đồng hồ trong não dời muộn đi nên tối khó ngủ, sáng khó dậy. Điều gì làm con buồn ngủ, và con chỉnh được những gì?', 'In the teenage years the brain clock moves later, so nights and mornings get hard. What makes you sleepy, and what can you change?'),
    terms: [q('sức ép ngủ', 'sleep pressure'), q('đồng hồ sinh học', 'body clock'), q('melatonin (hormone báo đêm)', 'melatonin'), q('adenosine (chất tích dần khi thức)', 'adenosine'), q('caffeine (chất trong cà phê, trà)', 'caffeine'), q('ngưng thở khi ngủ', 'sleep apnoea')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-26', title: q('Người trẻ với các vấn đề về giấc ngủ', 'Young people and sleep problems (Vietnamese)'), url: 'https://www.youtube.com/watch?v=BxjRVSHh6r0' },
      { kind: 'video', lang: 'vi', source: 'Bệnh viện ĐKQT Vinmec', verified: '2026-12-26', title: q('Lợi ích của một giấc ngủ ngon', 'Why a good night’s sleep matters (Vietnamese)'), url: 'https://www.youtube.com/watch?v=oSrjFejFPp0' },
      { kind: 'video', lang: 'en', source: 'AASM Sleep Education', verified: '2026-12-26', title: q('Vì sao tuổi teen hay buồn ngủ? (tiếng Anh)', 'Why Are Teens So Sleepy?'), url: 'https://www.youtube.com/watch?v=8J32CMnLRZ4' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà Minh tắt đèn lúc 21 giờ 30, không ai cầm điện thoại. Em Na 8 tuổi ngủ ngay. Minh 13 tuổi nằm mãi tới 23 giờ mới ngủ. Hồi bằng tuổi Na, Minh cũng ngủ ngay như thế.', 'At Minh’s home the lights go off at 21:30 and nobody holds a phone. Na, age 8, falls asleep at once. Minh, age 13, lies awake until 23:00. At Na’s age, Minh fell asleep at once too.'),
        prompt: q('Theo con, vì sao Minh nằm mãi không ngủ được?', 'Why do you think Minh cannot fall asleep?'),
        figure: { svg: figHook, alt: q('Đồng hồ chỉ 21 giờ 30. Na nhắm mắt ngủ, Minh nằm giường bên mở mắt.', 'The clock shows 21:30. Na sleeps with eyes closed; in the other bed Minh’s eyes are open.') },
        options: [
          { text: q('Minh không chịu cố nhắm mắt lại', 'Minh is not trying to keep both eyes shut') },
          { text: q('Minh lớn rồi, chỉ cần ngủ 6 tiếng là đủ', 'Minh is older and needs only 6 hours of sleep') },
          { text: q('Cơ thể Minh chưa tới giờ buồn ngủ', 'Minh’s body has not reached its sleepy time') }
        ],
        answer: 2,
        reveal: q('Không phải lỗi của Minh. Trong não có một chiếc đồng hồ báo giờ ngủ. Tới tuổi dậy thì, đồng hồ ấy dời muộn hơn hồi nhỏ. Vậy điều gì làm người ta buồn ngủ, và Minh chỉnh được gì?', 'It is not Minh’s fault. A clock in the brain tells the body when to sleep. In the teenage years it moves later than in childhood. So what makes people sleepy, and what can Minh change?')
      },
      explore: {
        intro: q('Các chuyện dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-sleep/night-lab',
        tasks: [
          { id: 'b8sl-t1', auto: true, text: q('Mở Vì sao chưa ngủ được? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Why still awake? Get 4 cases right on the first guess.') },
          { id: 'b8sl-t2', auto: true, text: q('Mở Ánh sáng đẩy đồng hồ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Light and the clock. Get 4 cases right on the first guess.') },
          { id: 'b8sl-t3', auto: false, text: q('Lấy giờ con phải dậy sáng mai, đếm lùi 9 giờ. Con hỏi bố mẹ xem tối nay nhà mình làm được không, rồi đánh dấu.', 'Take tomorrow’s wake-up time and count back 9 hours. Ask your parents if that bedtime could work tonight, then tick.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai lực kéo con vào giấc ngủ', 'Two forces that pull you to sleep'),
            items: [
              { svg: figPressure, alt: q('Ba chiếc bình: sáng gần cạn, chiều một nửa, tối gần đầy.', 'Three tanks: nearly empty in the morning, half full in the afternoon, nearly full at night.'), text: q('Lúc con thức, não tích dần adenosine. Càng thức lâu, sức ép ngủ càng lớn. Ngủ đủ thì sức ép ấy xả đi.', 'While you are awake, adenosine builds up in the brain. The longer you are up, the greater the sleep pressure. Sleep lets it go.') },
              { svg: figClock, alt: q('Mặt trăng, đồng hồ trong não rồi các hạt melatonin đi tới một bạn đang nhắm mắt.', 'The moon, the clock in the brain, then grains of melatonin reaching a child with closed eyes.'), text: q('Lực thứ hai là đồng hồ sinh học trong não. Tới giờ đêm, nó cho tiết hormone melatonin để báo cả cơ thể.', 'The second force is the body clock in the brain. At its night time it has melatonin, a hormone, released to tell the whole body.') },
              { svg: figTwo, alt: altTwo, text: q('Con dễ ngủ nhất khi hai lực cùng kéo: thức đã đủ lâu, và đồng hồ trong não đã tới đêm.', 'You fall asleep most easily when both pull together: you have been awake long enough, and the brain clock has reached night.') },
              { svg: figShift, alt: altShift, text: q('Tuổi dậy thì, đồng hồ ấy dời muộn đi, có bạn tới 2 giờ. Vì thế tối khó ngủ, sáng khó dậy.', 'In the teenage years this clock moves later, by up to 2 hours for some. So nights and mornings are both harder.') },
              { svg: figSlow, alt: q('Cùng thức lâu như nhau, bình của trẻ nhỏ gần đầy, bình của thiếu niên mới hơn một nửa.', 'After the same time awake, the child’s tank is nearly full and the teenager’s just over half full.'), text: q('Nghiên cứu cho thấy có lẽ sức ép ngủ cũng tăng chậm hơn, nên thiếu niên thức khuya dễ hơn em nhỏ.', 'Studies suggest that sleep pressure also builds more slowly, so teenagers can stay up more easily than small children.') },
              { svg: figSchool, alt: altSchool, text: q('Nhưng giờ vào học không dời theo. Tuổi 13 đến 18 cần ngủ 8 đến 10 giờ mỗi ngày, nhiều bạn ngủ thiếu.', 'But school does not start later. Ages 13 to 18 need 8 to 10 hours of sleep a day, and many get less.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Thiếu niên khó dậy sớm là vì lười? Không. Ở khỉ và chuột, đồng hồ sinh học cũng dời muộn đi khi tới tuổi dậy thì.', 'Are teenagers slow to get up because they are lazy? No. In monkeys and mice the body clock also moves later around puberty.') },
          { type: 'check', question: mc('b8sl-c1', 'explain',
            q('Cô Hà trực đêm ở bệnh viện, cả đêm không chợp mắt. 3 giờ sáng cô buồn ngủ rũ. Đến 8 giờ sáng cô lại thấy tỉnh hơn, dù đã thức lâu hơn. Vì sao?', 'Ha works a night shift at a hospital and does not sleep at all. At 3:00 she can hardly stay awake. At 8:00 she feels more awake, though she has been up longer. Why?'), [
              [q('Sức ép ngủ tự xả hết khi trời vừa sáng', 'Sleep pressure drains away as soon as it is light'), q('Sức ép ngủ xả đi bằng cách nào? Cô Hà đã làm việc đó chưa?', 'How does sleep pressure go away? Has Ha done that yet?')],
              [q('Cơ thể cô đã quen, từ nay không cần ngủ', 'Her body has adapted and no longer needs sleep'), q('Nếu vậy thì tối nay cô có buồn ngủ nữa không?', 'If so, would she feel sleepy tonight?')],
              [q('Đồng hồ trong não cô đang báo ban ngày', 'The clock in her brain is signalling daytime'), q('Một lực vẫn kéo cô đi ngủ, lực kia đã đổi chiều.', 'One force still pulls her towards sleep; the other has changed sides.'), true],
              [q('Thức càng lâu thì adenosine càng cạn dần', 'The longer she is up, the less adenosine is left'), q('Con xem lại ba chiếc bình: thức thêm thì bình vơi hay đầy?', 'Look at the three tanks again: does more time awake empty or fill them?')]
            ], q('Tỉnh hơn không có nghĩa là hết thiếu ngủ. Sức ép ngủ của cô vẫn rất lớn, nên cô vẫn dễ ngủ gật khi lái xe về. Cô nên nhờ người đón.', 'Feeling more awake does not mean the lost sleep is back. Her sleep pressure is still very high, so she could nod off while riding home. A lift is safer.')) },
          { type: 'callout', kind: 'myth', text: q('Điện thoại làm khó ngủ chỉ vì ánh sáng xanh? Không hẳn. Ánh sáng ấy mạnh tới đâu, các nhà khoa học còn đang bàn.', 'Do phones disturb sleep only through blue light? Not quite. Scientists are still debating how strong that effect is.') },
          {
            type: 'chain',
            title: q('Con chỉnh được những gì', 'What you can change'),
            items: [
              { svg: figLight, alt: altLight, text: q('Đèn sáng mạnh lúc khuya đẩy đồng hồ muộn thêm. Sáng sớm ra ngoài trời thì đồng hồ được kéo sớm lại.', 'Bright light late at night pushes the clock later. Going outdoors early in the morning pulls it earlier again.') },
              { svg: figPhone, alt: q('Điện thoại đặt trên kệ ngoài cửa. Trong phòng, một bạn đang ngủ.', 'A phone on a shelf outside the wall. In the room a child is asleep.'), text: q('Cất điện thoại, máy tính ít nhất 1 giờ trước khi ngủ, tốt nhất là để ngoài phòng ngủ.', 'Put away phones and computers at least 1 hour before sleep, and best of all keep them out of the bedroom.') },
              { svg: figCaf, alt: altCaf, text: q('Caffeine trong cà phê, trà, cola, nước tăng lực che cơn buồn ngủ nhiều giờ. Chiều tối con đừng uống.', 'Caffeine in coffee, tea, cola and energy drinks hides sleepiness for hours. Skip it in the afternoon and evening.') },
              { svg: figWeekend, alt: q('Đồng hồ trong não thứ Sáu và Chủ nhật. Kim Chủ nhật muộn hơn một chút.', 'The brain clock on Friday and on Sunday. Sunday’s hands are a little later.'), text: q('Ngày nghỉ thức khuya, dậy trưa thì đồng hồ dời muộn thêm. Con giữ giờ ngủ, giờ dậy gần như ngày thường.', 'Late nights and late mornings on days off move the clock even later. Keep bedtime and wake-up time close to school days.') },
              { svg: figShort, alt: q('Quyển sách, khuôn mặt cau có và chiếc xe đạp.', 'A book, a grumpy face and a bicycle.'), text: q('Ngủ thiếu nhiều đêm thì khó tập trung, khó nhớ bài, dễ cáu, dễ buồn. Đi đường cũng phản ứng chậm hơn.', 'After many short nights it is harder to focus and remember, and easier to feel cross or sad. On the road you also react more slowly.') },
              { svg: figSigns, alt: altSigns, text: q('Ngáy to kèm nghẹn thở, mất ngủ nhiều tuần, hay buồn mãi không hết thì con nói với người lớn để đi khám.', 'Loud snoring with choking, weeks of bad sleep, or sadness that stays: tell an adult so that you can see a doctor.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Học thêm tới khuya, nhà ồn, vào học sớm: một mình con không đổi được. Con bàn với bố mẹ và thầy cô để sắp lại lịch.', 'Late classes, a noisy home, an early school start: you cannot fix these alone. Talk with your parents and teachers about the timetable.') },
          { type: 'callout', kind: 'warning', text: q('Đừng tự uống thuốc ngủ hay viên melatonin, kể cả loại bán trên mạng. Chỉ dùng khi bác sĩ đã khám và dặn.', 'Never take sleeping pills or melatonin pills on your own, even ones sold online. Use them only if a doctor has examined you and says so.') },
          { type: 'check', question: mc('b8sl-c2', 'real-world',
            q('Linh muốn tối buồn ngủ sớm hơn. Linh học lúc 6 giờ và 20 giờ, ở bàn cạnh cửa sổ hoặc dưới dàn đèn rất sáng. Nên ngồi đâu, lúc nào?', 'Linh wants to feel sleepy earlier at night. Linh studies at 6:00 and 20:00, at a window desk or under very bright lights. Which plan fits best?'), [
              [q('Cả hai buổi đều ngồi dưới dàn đèn cho sáng mắt', 'Sit under the bright lights both times to see well'), q('Buổi tối, ánh sáng mạnh đẩy đồng hồ về phía nào?', 'In the evening, which way does strong light push the clock?')],
              [q('Sáng ngồi cạnh cửa sổ, tối dùng đèn bàn vừa đủ đọc', 'Window desk in the morning, a small reading lamp at night'), q('Buổi cần nhiều sáng thì nhận nhiều, buổi cần dịu thì cho dịu.', 'Plenty of light when it helps, gentle light when it does not.'), true],
              [q('Sáng kéo kín rèm, tối ngồi dưới dàn đèn cho tỉnh', 'Curtains shut in the morning, bright lights at night'), q('Con thử vẽ mũi tên của từng buổi. Hai mũi tên cùng chỉ về đâu?', 'Draw the arrow for each session. Which way do both arrows point?')],
              [q('Cả hai buổi đều kéo rèm, học trong phòng mờ tối', 'Shut the curtains and study in a dim room both times'), q('Buổi sáng Linh đang bỏ phí điều gì? Mắt có dễ đọc không?', 'What is Linh missing in the morning? Is it easy to read like that?')]
            ], q('Đổi chỗ ngồi không tốn tiền mà làm được mỗi ngày. Đồng hồ trong não nhích dần từng chút, nên Linh cần giữ đều nhiều ngày.', 'Changing seats costs nothing and can be done daily. The brain clock moves a little at a time, so Linh needs to keep it up for many days.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sức ép ngủ và đồng hồ trong não cùng kéo bạn nhỏ vào giường. Bên dưới: nắng sớm, cất điện thoại, không uống cà phê buổi chiều tối.', 'Sleep pressure and the brain clock both pull a child into bed. Below: early sunlight, phone away, no coffee late in the day.') },
        keyPoints: [
          { svg: figTwo, alt: altTwo, text: q('Hai lực gây buồn ngủ: thức đã lâu, đồng hồ trong não.', 'Two forces bring sleep: time awake and the brain clock.') },
          { svg: figShift, alt: altShift, text: q('Tuổi dậy thì, đồng hồ ấy dời muộn. Không phải con lười.', 'The clock moves later in the teenage years. It is not laziness.') },
          { svg: figSchool, alt: altSchool, text: q('Tuổi 13 đến 18 cần ngủ 8 đến 10 giờ mỗi ngày.', 'Ages 13 to 18 need 8 to 10 hours a day.') },
          { svg: figLight, alt: altLight, text: q('Nắng sớm kéo đồng hồ sớm lại, đèn khuya đẩy muộn đi.', 'Early sun pulls the clock earlier, late light pushes it later.') },
          { svg: figCaf, alt: altCaf, text: q('Caffeine che cơn buồn ngủ suốt nhiều giờ.', 'Caffeine hides sleepiness for many hours.') },
          { svg: figSigns, alt: altSigns, text: q('Nghẹn thở, mất ngủ nhiều tuần, buồn mãi: đi khám.', 'Choking, weeks of bad sleep, lasting sadness: see a doctor.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Mắt gửi tín hiệu ánh sáng về não bằng đường nào.', 'How the eyes send light signals to the brain.') },
          { lesson: 'b8-hormones', note: q('Hormone theo máu tới các cơ quan thế nào. Melatonin cũng là một hormone.', 'How hormones travel in the blood. Melatonin is a hormone too.') }
        ]
      },
      practice: {
        questions: [
          mc('b8sl-p1', 'connect',
            q('Nối với bài Hệ nội tiết: hormone đi theo máu. Hình vẽ melatonin (giả sử) trong máu hai anh em, A 10 tuổi và B 15 tuổi. Tối nào B cũng khó ngủ. Nhận xét nào đúng với hình?', 'Link to the lesson on hormones: they travel in the blood. The graph shows made-up melatonin levels of two brothers, A aged 10 and B aged 15. B finds it hard to fall asleep. Which comment fits the graph?'), [
              [q('Cơ thể B làm ra ít melatonin hơn nên phải uống thêm', 'B’s body makes less melatonin, so B should take more'), q('Con so độ cao của hai đường lúc 1 giờ.', 'Compare the heights of the two lines at 1:00.')],
              [q('Melatonin của B tăng sớm hơn nên B thức giấc giữa đêm', 'B’s melatonin rises earlier, so B wakes in the night'), q('Con dóng từ chỗ mỗi đường bắt đầu dốc lên xuống trục giờ.', 'From where each line starts to climb, look down to the hours.')],
              [q('Hai đường y như nhau nên B khó ngủ là do B không cố', 'The lines are the same, so B is just not trying'), q('Hai đường có dốc lên cùng một lúc không?', 'Do the two lines climb at the same time?')],
              [q('Melatonin của B vẫn đủ, chỉ là tín hiệu đêm tới muộn', 'B has enough melatonin; the night signal just comes late'), q('Hai đường lên cao bằng nhau, chỉ lệch nhau về giờ.', 'Both lines reach the same height; only the time differs.'), true]
            ], q('Đồ thị cho thấy B lệch giờ chứ không thiếu chất. Vì vậy điều đáng thử trước là ánh sáng và giờ giấc, không phải viên uống.', 'The graph shows a shift in time, not a lack. So light and regular hours are the first things to try, not pills.'),
            { svg: figGraph, alt: q('Đồ thị melatonin từ 19 giờ tới 1 giờ. Đường A nét liền, đường B nét đứt.', 'Melatonin from 19:00 to 1:00. Line A is solid, line B is dashed.') }),
          {
            id: 'b8sl-p2', type: 'order', kind: 'explain',
            prompt: q('Cả khu mất điện lúc chập tối. Con xếp những việc xảy ra trong người bạn Thư cho tới khi Thư buồn ngủ.', 'The power goes out at dusk. Put in order what happens in Thu’s body until Thu feels sleepy.'),
            items: [
              { text: q('Mắt nhận ít ánh sáng hẳn đi.', 'The eyes receive much less light.') },
              { text: q('Dây thần kinh báo tin ấy về não.', 'Nerves carry that news to the brain.') },
              { text: q('Đồng hồ trong não ra hiệu là đã tới đêm.', 'The brain clock signals that night has come.') },
              { text: q('Một tuyến nhỏ trong não tiết melatonin vào máu.', 'A small gland in the brain releases melatonin into the blood.') },
              { text: q('Melatonin theo máu đi khắp người, Thư thấy buồn ngủ.', 'Melatonin travels round the body and Thu feels sleepy.') }
            ],
            wrongFeedback: q('Với mỗi việc, con hỏi: ai báo cho ai? Người nhận tin phải đứng sau người gửi.', 'For each step ask: who tells whom? The one who gets the message comes after the sender.'),
            explain: q('Tuyến nhỏ ấy là tuyến tùng. Đồng hồ trong não tự chạy, ánh sáng chỉ chỉnh cho khớp ngày và đêm. Nên mất điện một tối chưa làm Thư ngủ sớm hẳn được.', 'That small gland is the pineal gland. The brain clock runs by itself; light only sets it to match day and night. So one dark evening does not change Thu’s sleep for good.')
          },
          mc('b8sl-p3', 'find-error',
            q('Ngày thường Khôi dậy lúc 6 giờ, tới 22 giờ là ngủ ngon. Chủ nhật Khôi ngủ tới 10 giờ. 21 giờ Khôi nằm mãi vẫn tỉnh, lo lắng: “Chắc tớ bị bệnh mất ngủ.” Khôi nhầm ở đâu?', 'On school days Khoi gets up at 6:00 and sleeps well by 22:00. On Sunday Khoi sleeps until 10:00. At 21:00 Khoi lies wide awake and worries, “I must have insomnia.” What is Khoi’s mistake?'), [
              [q('Hôm ấy Khôi mới thức 11 tiếng, bình chưa đầy', 'Khoi was up only 11 hours; the tank is not full yet'), q('Ngày thường Khôi thức 16 tiếng rồi mới nằm.', 'On school days Khoi is up for 16 hours before bed.'), true],
              [q('Khôi ngủ nhiều quá nên não đã hết melatonin', 'Khoi slept so much that the melatonin ran out'), q('Melatonin được tiết ra mỗi đêm. Con thử đếm số giờ Khôi đã thức.', 'Melatonin is released every night. Try counting how long Khoi has been up.')],
              [q('Khôi phải nằm im thêm thì sức ép ngủ mới tăng', 'Khoi must lie still for sleep pressure to rise'), q('Sức ép ngủ tăng nhờ điều gì? Nằm im có phải điều ấy không?', 'What makes sleep pressure rise? Is lying still the reason?')],
              [q('Đó không phải mất ngủ mà do Khôi ăn tối quá no', 'It is not insomnia but a dinner that was too big'), q('Trong chuyện không có chi tiết nào về bữa tối. Con dùng các mốc giờ.', 'The story says nothing about dinner. Use the times given.')]
            ], q('Một tối khó ngủ chưa phải là bệnh. Khôi đứng dậy, đọc sách nhẹ nhàng, buồn ngủ hãy nằm. Nếu nhiều tuần liền vẫn khó ngủ thì mới cần đi khám.', 'One bad night is not an illness. Khoi can get up, read something calm and lie down when sleepy. If it goes on for weeks, that is the time to see a doctor.')),
          {
            id: 'b8sl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một lon nước tăng lực có 80 mg caffeine, và cơ thể Huy cứ 5 giờ thì bớt được một nửa. Huy uống hết lon lúc 17 giờ. Tới 3 giờ sáng, trong người Huy còn bao nhiêu mg?', 'Suppose an energy drink has 80 mg of caffeine and Huy’s body clears half of it every 5 hours. Huy finishes the can at 17:00. How many mg are left at 3:00 in the morning?'),
            answer: 20, tolerance: 0, unit: { vi: 'mg', en: 'mg' },
            commonErrors: [
              { value: 0, feedback: q('Lần sau chỉ bớt một nửa của phần còn lại, không phải một nửa của cả lon.', 'The second time, only half of what is left goes, not half of the whole can.') },
              { value: 40, feedback: q('Đó là lúc 22 giờ. Từ đó tới 3 giờ sáng còn mấy tiếng nữa?', 'That is the amount at 22:00. How many hours are there from then to 3:00?') }
            ],
            wrongFeedback: q('Con đếm xem từ 17 giờ tới 3 giờ sáng có mấy lần 5 giờ, rồi chia đôi từng lần một.', 'Count how many times 5 hours fits between 17:00 and 3:00, then halve once for each.'),
            explain: q('Từ 17 giờ tới 3 giờ sáng là 10 giờ, tức hai lần 5 giờ. 80 chia đôi còn 40, chia đôi nữa còn 20 mg. Người thật mỗi người một khác, có người chậm hơn nhiều. Uống lúc chiều mà nửa đêm vẫn chưa hết.', 'From 17:00 to 3:00 is 10 hours, or two lots of 5. Half of 80 is 40, and half again is 20 mg. Real people differ, and some are much slower. A drink in the afternoon is still there at midnight.')
          },
          mc('b8sl-p5', 'find-error',
            q('Thảo bật chế độ lọc ánh sáng xanh, vặn màn hình mờ đi rồi đấu xếp hạng tới sát giờ ngủ. Thảo bảo: “Hết ánh sáng xanh rồi, chơi thế này chẳng hại gì giấc ngủ.” Thảo nhầm ở đâu?', 'Thao turns on the blue light filter, dims the screen and plays ranked matches right up to bedtime. Thao says, “No more blue light, so this cannot hurt my sleep.” What is Thao’s mistake?'), [
              [q('Lọc ánh sáng xanh làm mắt mỏi nên càng khó ngủ', 'The filter tires the eyes, which makes sleep harder'), q('Chẳng có bằng chứng nào trong bài cho điều này. Con nghĩ xem lúc đấu, tim và đầu óc thế nào.', 'Nothing in the lesson supports this. Think about the heart and mind during a match.')],
              [q('Phải ngồi cách màn hình hai mét thì mới hết hại', 'Only sitting two metres away makes it harmless'), q('Ngồi xa thì ánh sáng yếu đi, nhưng trận đấu có bớt căng không?', 'Sitting back weakens the light, but is the match any less tense?')],
              [q('Trận đấu hồi hộp cũng giữ cho đầu óc Thảo thức', 'A tense match also keeps the brain awake'), q('Màn hình tối đi, nhưng người chơi vẫn căng như dây đàn.', 'The screen is dim, but Thao’s mind is still racing.'), true],
              [q('Phải chơi trên máy tính bảng, đừng dùng điện thoại', 'It should be played on a tablet, not on a phone'), q('Đổi máy thì trò chơi có đổi không?', 'Does the game change when the device does?')]
            ], q('Năm 2024, một nhóm chuyên gia về giấc ngủ đồng ý rằng nội dung con xem trước khi ngủ làm giấc ngủ kém đi. Riêng về ánh sáng màn hình, họ chưa đồng ý với nhau.', 'In 2024 a panel of sleep experts agreed that what teenagers do on screens before bed harms sleep. About screen light alone, they did not agree.')),
          mc('b8sl-p6', 'what-if',
            q('Cả mùa hè, đêm nào Sơn cũng 2 giờ mới ngủ, 11 giờ mới dậy. Mai khai giảng, phải dậy lúc 6 giờ. Nếu tối nay Sơn mới bắt đầu nằm từ 21 giờ 30 thì điều gì dễ xảy ra?', 'All summer Son has slept from 2:00 to 11:00. School starts tomorrow and Son must get up at 6:00. What is likely if tonight is the first time Son goes to bed at 21:30?'), [
              [q('Ngủ được ngay, vì Sơn biết mai phải đi học', 'Son falls asleep at once, knowing school is tomorrow'), q('Đồng hồ trong não có nghe theo lịch khai giảng không?', 'Does the brain clock follow the school calendar?')],
              [q('Nằm tỉnh tới khuya, sáng mai dậy rất mệt', 'Son lies awake until late and is worn out tomorrow'), q('Đồng hồ của Sơn đã lệch nhiều giờ, một tối chưa kéo về kịp.', 'Son’s clock is off by hours; one evening cannot bring it back.'), true],
              [q('Không sao, vì cả hè Sơn đã để dành giấc ngủ', 'No problem, as Son stored up sleep all summer'), q('Sức ép ngủ hôm nay tính từ lúc Sơn dậy hôm nay hay từ đầu hè?', 'Does today’s sleep pressure count from this morning or from early summer?')],
              [q('Ngủ một mạch tới trưa, chuông kêu cũng vô ích', 'Son sleeps right through to noon despite the alarm'), q('Muốn ngủ một mạch thì trước hết phải ngủ được đã. 21 giờ 30 là lúc nào với cơ thể Sơn?', 'To sleep through, Son must first fall asleep. What time does 21:30 feel like to Son’s body?')]
            ], q('Sơn nên bắt đầu trước khai giảng một, hai tuần. Mỗi ngày dậy sớm hơn một chút, ra ngoài trời buổi sáng, tối giảm đèn, rồi giờ buồn ngủ sẽ sớm dần.', 'Son should start one or two weeks before school. Get up a little earlier each day, go outdoors in the morning, dim the lights at night, and sleepiness will come earlier step by step.'))
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời đang chờ con quyết định.', 'Three real situations are waiting for your decision.'),
        questions: [
          mc('b8sl-a1', 'real-world',
            q('Bố dậy từ tờ mờ sáng, làm việc cả ngày. 10 giờ đêm, bố uống ly cà phê đậm rồi định lái xe suốt đêm về quê. Bố bảo: “Tỉnh rồi, bố lái được.” Con nói câu nào đúng nhất?', 'Dad got up at dawn and worked all day. At 10 p.m. he drinks a strong coffee and plans to drive all night to his home town. He says, “I’m awake now, I can drive.” What is the best thing to say?'), [
              [q('“Bố chỉ thấy tỉnh thôi, chứ vẫn thiếu ngủ. Sáng mai hãy đi.”', '“You only feel awake; you still lack sleep. Go tomorrow.”'), q('Tấm rèm che chiếc bình, còn chiếc bình vẫn đầy.', 'The curtain covers the tank, but the tank is still full.'), true],
              [q('“Cà phê làm xả hết sức ép ngủ rồi, bố đi cẩn thận nhé.”', '“Coffee has drained the sleep pressure. Drive carefully.”'), q('Chỉ có một cách xả sức ép ngủ. Cà phê có phải cách đó không?', 'There is only one way to drain sleep pressure. Is coffee that way?')],
              [q('“Bố mang theo một ly nữa, buồn ngủ thì uống tiếp.”', '“Take another cup and drink it when you feel sleepy.”'), q('Khi thấy buồn ngủ trên đường thì có kịp không? Người ta có thể gật đi vài giây mà không hay.', 'Would that be in time? People can nod off for seconds without noticing.')],
              [q('“Đi đêm càng tốt, lúc ấy đồng hồ trong não cho tỉnh.”', '“Night is better; the brain clock keeps you awake then.”'), q('Nửa đêm, đồng hồ trong não báo thức hay báo ngủ?', 'In the middle of the night, does the brain clock signal wake or sleep?')]
            ], q('Lúc nửa đêm, hai lực cùng kéo bố vào giấc ngủ, cà phê chỉ làm bố khó nhận ra. Thiếu ngủ mà lái xe nguy hiểm chẳng kém gì say rượu. Ngủ một giấc rồi sáng đi thì cả nhà yên tâm.', 'In the middle of the night both forces pull Dad towards sleep, and coffee only makes it harder to notice. Driving without sleep can be as dangerous as driving drunk. Sleep first and leave in the morning.')),
          mc('b8sl-a2', 'real-world',
            q('Em Tí 9 tuổi đêm nào cũng ngáy to, có lúc im bặt vài giây rồi thở hổn hển. Tí ngủ 10 tiếng mà ở lớp vẫn gật gù. Bà bảo: “Ngáy là ngủ say.” Con nên làm gì?', 'Ti, age 9, snores loudly every night, sometimes goes silent for a few seconds, then gasps. Ti sleeps 10 hours but still nods off in class. Grandma says, “Snoring means deep sleep.” What should you do?'), [
              [q('Để em ngủ yên, sáng gọi dậy muộn hơn một chút', 'Let Ti sleep and wake Ti a little later'), q('Em đã ngủ đủ giờ mà vẫn mệt. Vậy thiếu giờ có phải lí do không?', 'Ti already sleeps long enough and is still tired. Are more hours the answer?')],
              [q('Cho em uống trà đậm buổi sáng để khỏi ngủ gật', 'Give Ti strong tea in the morning to stop nodding off'), q('Trà che cơn buồn ngủ. Còn những lúc im bặt thì ai lo?', 'Tea hides sleepiness. What about the silent moments?')],
              [q('Tìm mua thuốc chống ngáy cho em trên mạng', 'Look for an anti-snoring medicine for Ti online'), q('Chưa biết vì sao em nghẹn thì thuốc nào là đúng?', 'If nobody knows why Ti chokes, which medicine is right?')],
              [q('Kể rõ cho bố mẹ nghe, nhờ đưa em đi khám', 'Describe it to your parents and ask for a check-up'), q('Người ngủ không tự biết, nên lời kể của con rất quý.', 'The sleeper cannot tell, so what you saw matters a lot.'), true]
            ], q('Im bặt rồi thở hổn hển có thể là ngưng thở khi ngủ. Giấc ngủ bị ngắt nhiều lần nên ngủ lâu vẫn mệt. Bác sĩ khám mới biết chắc và chữa đúng.', 'Going silent and then gasping may be sleep apnoea. Sleep is broken many times, so long nights still leave a child tired. Only a doctor can tell for sure and treat it.')),
          {
            id: 'b8sl-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân nhắn: “Ba tuần nay đêm nào tớ cũng 2 giờ mới ngủ được. Tớ buồn, chẳng muốn gặp ai. Mẹ bảo tại tớ lười. Tớ định đặt melatonin trên mạng.” Con trả lời bạn thế nào?', 'Your best friend writes, “For three weeks I haven’t slept before 2:00. I feel sad and don’t want to see anyone. Mum says I’m lazy. I’m going to order melatonin online.” How do you answer?'),
            points: [
              q('Nói cho bạn biết đây không phải do lười, và con lo cho bạn.', 'Tell your friend it is not laziness and that you care.'),
              q('Khuyên bạn đừng tự uống melatonin, để bác sĩ khám và dặn.', 'Advise against taking melatonin alone; a doctor should decide.'),
              q('Rủ bạn kể với một người lớn tin được để đi khám, vì đã ba tuần và bạn rất buồn.', 'Help your friend tell a trusted adult and see a doctor, because it has been three weeks and your friend is very sad.')
            ],
            model: q('Cậu không lười đâu, tớ lo cho cậu lắm. Khó ngủ ba tuần liền mà lại buồn như thế thì nên đi khám. Cậu khoan đặt melatonin nhé, chưa biết vì sao mà tự uống là không nên. Mai tớ đi cùng cậu gặp cô y tế, nhờ cô nói với mẹ cậu. Buồn quá thì cậu nhắn tớ, hoặc gọi 111, họ nghe cả đêm.', 'You are not lazy, and I am worried about you. Three weeks of bad sleep and feeling this sad means it is time to see a doctor. Please don’t order melatonin yet; taking it without knowing the cause is not a good idea. Tomorrow I’ll go with you to the school nurse, and the nurse can talk to your mum. If it gets too much, text me, or call 111. They answer all night.'),
            explain: q('Con không cần tìm ra bệnh của bạn. Nếu bạn nói muốn làm đau mình, con báo ngay cho người lớn, đừng giữ bí mật một mình.', 'You do not have to work out what is wrong. If your friend talks about self-harm, tell an adult at once and do not keep it secret.')
          }
        ],
        mission: q('Trong 7 ngày, con ghi giờ nằm, giờ dậy, lúc uống trà hay cà phê và lúc ra ngoài trời buổi sáng. Cuối tuần, con cùng bố mẹ chọn một điều để đổi, kể cả lịch học thêm.', 'For 7 days, note when you go to bed, get up, drink tea or coffee, and go outdoors in the morning. At the end, choose one thing to change with your parents, even the extra classes.')
      },
      review: {
        cards: [
          { id: 'b8sl-r1', front: q('Hai lực nào làm con buồn ngủ?', 'Which two forces make you sleepy?'), back: q('Sức ép ngủ tăng dần khi thức. Đồng hồ trong não tới đêm thì cho tiết melatonin.', 'Sleep pressure grows while you are awake. At night the brain clock has melatonin released.') },
          { id: 'b8sl-r2', front: q('Vì sao tuổi dậy thì khó ngủ sớm, khó dậy sớm?', 'Why is it hard to sleep and wake early in the teenage years?'), back: q('Đồng hồ trong não dời muộn đi, có bạn tới 2 giờ, mà giờ vào học không dời. Đó không phải là lười.', 'The brain clock moves later, by up to 2 hours for some, but school does not. It is not laziness.') },
          { id: 'b8sl-r3', front: q('Tuổi 13 đến 18 cần ngủ bao nhiêu? Thiếu ngủ thì sao?', 'How much sleep do ages 13 to 18 need? What if they get less?'), back: q('8 đến 10 giờ mỗi ngày. Thiếu ngủ thì khó tập trung, khó nhớ, dễ cáu, dễ buồn, đi đường phản ứng chậm.', '8 to 10 hours a day. With less, it is harder to focus and remember, easier to feel cross or sad, and reactions on the road are slower.') },
          { id: 'b8sl-r4', front: q('Làm gì để giờ buồn ngủ tới sớm hơn?', 'How can you make sleepiness come earlier?'), back: q('Sáng ra ngoài trời. Tối giảm đèn, cất điện thoại ít nhất 1 giờ trước khi ngủ. Chiều tối không uống đồ có caffeine. Ngày nghỉ dậy gần giờ ngày thường.', 'Go outdoors in the morning. Dim lights at night and put the phone away at least 1 hour before sleep. No caffeine from the afternoon on. Get up at nearly the same time on days off.') },
          { id: 'b8sl-r5', front: q('Khi nào chuyện ngủ cần tới bác sĩ? Viên melatonin thì sao?', 'When does sleep need a doctor? What about melatonin pills?'), back: q('Ngáy to kèm nghẹn thở, mất ngủ nhiều tuần, buồn mãi không hết. Không tự uống thuốc ngủ hay melatonin khi bác sĩ chưa dặn.', 'Loud snoring with choking, weeks of bad sleep, sadness that stays. Never take sleeping pills or melatonin unless a doctor says so.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
