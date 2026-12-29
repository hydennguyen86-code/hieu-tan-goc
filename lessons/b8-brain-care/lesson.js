/* Lesson: b8-brain-care — Động kinh, chấn động não, Parkinson, Alzheimer: chuyện gì xảy ra trong não, giúp thế nào cho đúng, khi nào gọi 115 (KHTN 8, Bài 37). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang, có trang chỉ xem phần trích):
 * - Động kinh: nhiều tế bào não cùng phóng điện quá mức; không lây; một cơn chưa phải là động kinh (tới 10% số người có một cơn trong đời), phải có từ hai cơn không rõ tác nhân;
 *   khoảng một nửa số ca chưa rõ nguyên nhân; tới 70% có thể hết cơn nhờ thuốc; kì thị kéo dài nhiều thế kỉ: WHO, Epilepsy (2024-02-07), https://www.who.int/news-room/fact-sheets/detail/epilepsy .
 *   Không lây; cơn ngã xuống co giật không phải loại hay gặp nhất, có người chỉ nhìn trân trân, lơ ngơ: CDC (2024-05-15), https://www.cdc.gov/epilepsy/about/index.html .
 *   Cơn cục bộ bắt đầu ở một bên não, cử động lạ ở một bên người: CDC (2024-05-15), https://www.cdc.gov/epilepsy/about/types-of-seizures.html . Phần lớn cơn tự hết sau vài giây tới vài phút: NHS (2025-03-06), https://www.nhs.uk/conditions/epilepsy/ .
 *   Dấu hiệu của cơn tuỳ vùng não bị ảnh hưởng; sốt cao, chấn thương đầu cũng có thể gây co giật: MedlinePlus (2025-04-16), https://medlineplus.gov/ency/article/003200.htm .
 * - Sơ cứu cơn co giật: ở bên, dọn vật cứng, lót đầu, nới cổ áo, ghi giờ; không giữ chặt, không đưa gì vào miệng, chưa tỉnh hẳn thì không cho ăn uống; quá 5 phút, có cơn nữa, khó thở, bị thương, dưới nước, lần đầu thì gọi cấp cứu:
 *   CDC (2024-05-15), https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html ; NHS (2023-12-19), https://www.nhs.uk/symptoms/what-to-do-if-someone-has-a-seizure-fit/ ;
 *   Epilepsy Society (cập nhật 2026-12-02; "they will not swallow their tongue"; cơn lơ ngơ thì không giữ, dẫn nhẹ ra khỏi chỗ nguy hiểm), https://epilepsysociety.org.uk/first-aid ;
 *   Bệnh viện Nhân dân 115, ThS.BS Phan Thị Nguyệt, báo Tiền Phong (2026-12-01; mốc 5 phút, gọi 115), https://tienphong.vn/nguoi-len-con-dong-kinh-lo-can-luoi-co-nen-nhet-thia-vao-mieng-post1898773.tpo ;
 *   Bệnh viện Tâm Anh (cập nhật 2024-09-11; giữ chặt dễ trật khớp, gãy xương; nhét vật dễ gãy răng, nghẹt thở), https://tamanhhospital.vn/sai-lam-khi-so-cuu-nguoi-benh-dong-kinh/ .
 *   KHÁC NHAU: CDC bảo nhẹ nhàng cho nằm nghiêng khi đang nằm; NHS, Epilepsy Society và BV Nhân dân 115 bảo nghiêng khi cơn đã giảm hoặc dứt. Bài dạy: hết giật thì nghiêng (không phải ghì người đang giật).
 *   Chưa tìm được tài liệu của Bộ Y tế hay Hội Chữ thập đỏ Việt Nam về sơ cứu co giật để mở đọc.
 * - Chấn động não: do va, đập hay lắc mạnh, cả khi cú va vào thân làm đầu giật tới lui; não nảy hoặc xoắn trong hộp sọ, chất hoá học đổi, tế bào có khi bị kéo căng: CDC HEADS UP (2025-01-07), https://www.cdc.gov/heads-up/about/index.html .
 *   Dấu hiệu, dấu hiệu nguy hiểm, có khi vài giờ tới vài ngày mới thấy: CDC (2025-09-15), https://www.cdc.gov/heads-up/signs-symptoms/index.html . Ngừng chơi ngay, nghỉ tới khi nhân viên y tế cho phép; chơi lại sớm dễ bị lần nữa:
 *   CDC (2025-09-15), https://www.cdc.gov/heads-up/response/index.html . Sáu bước trở lại, mỗi bước ít nhất 24 giờ, đau lại thì dừng, báo nhân viên y tế, hết hẳn rồi làm lại từ bước trước: CDC (2025-09-15), https://www.cdc.gov/heads-up/guidelines/returning-to-sports.html .
 *   Mệt thì cứ ngủ, có người lớn ở cùng ít nhất 24 giờ đầu; tránh môn va chạm ít nhất 3 tuần: NHS (2025-05-29), https://www.nhs.uk/conditions/concussion/ .
 *   KHÁC NHAU: CDC tính theo sáu bước, NHS thêm mốc 3 tuần cho môn va chạm. Bài dạy: bác sĩ cho phép rồi mới tập lại dần, và nêu mốc 3 tuần ở lời giải a2.
 * - Parkinson: tế bào ở chất đen mất dần nên thiếu dopamine: NHS (2022-11-03), https://www.nhs.uk/conditions/parkinsons-disease/ ; run lúc tay nghỉ, chậm, cứng, khó biểu lộ nét mặt: https://www.nhs.uk/conditions/parkinsons-disease/symptoms/ .
 *   Chưa rõ nguyên nhân; chưa chữa khỏi, thuốc làm tăng dopamine và tập luyện làm nhẹ triệu chứng: WHO (2023-08-09), https://www.who.int/news-room/fact-sheets/detail/parkinson-disease .
 * - Alzheimer: tế bào hỏng rồi chết, mảng và đám rối protein, thường bắt đầu ở phần não giúp học điều mới: Alzheimer's Association, https://www.alz.org/alzheimers-dementia/what-is-alzheimers .
 *   Sa sút trí tuệ không phải lẽ tất nhiên của tuổi già; vận động, không hút thuốc, ăn cân bằng, giao tiếp giúp giảm nguy cơ: WHO (2026-10-26), https://www.who.int/news-room/fact-sheets/detail/dementia .
 *   Hỏi đi hỏi lại là một triệu chứng: NHS (2023-07-10), https://www.nhs.uk/conditions/dementia/symptoms-and-diagnosis/symptoms/ . Đừng cãi, đừng bắt lỗi, hãy kiên nhẫn: https://www.alz.org/help-support/caregiving/daily-care/communications ;
 *   nói chậm, câu ngắn, cho thời gian đáp: NHS (2023-02-13), https://www.nhs.uk/conditions/dementia/living-with-dementia/communication/ .
 * Tên và chuyện các bạn trong bài là giả sử. Hình não vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ hay lớp sơ cứu, không nêu tên thuốc. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', PURPLE = '#6d28d9', OCHRE = '#854d0e';
  function q(vi, en) { return { vi: vi.replace(/(\d) (phút|giờ|tuần|năm)/g, '$1\u00a0$2'), en: en.replace(/(\d) (minutes|hours|weeks|years)/g, '$1\u00a0$2') }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function no(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#dc2626" stroke-width="7"/>' + path('M' + (x - r * 0.7) + ',' + (y - r * 0.7) + ' L' + (x + r * 0.7) + ',' + (y + r * 0.7), '#dc2626', 7); }

  /* A nerve cell about 44 wide. o.fire: it fires now (yellow star behind it); o.gone: only a dashed outline is left. */
  function cell(x, y, o) {
    o = o || {};
    var arms = 'M' + (x - 22) + ',' + (y - 12) + ' L' + x + ',' + y + ' L' + (x + 22) + ',' + (y - 14) + ' M' + (x - 20) + ',' + (y + 14) + ' L' + x + ',' + y + ' L' + (x + 20) + ',' + (y + 16);
    if (o.gone) return path(arms, '#94a3b8', 2.5, ' stroke-dasharray="4 4"') + '<circle class="gone" cx="' + x + '" cy="' + y + '" r="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 4"/>';
    var star = '';
    if (o.fire) { var p = []; for (var i = 0; i < 16; i++) { var r = i % 2 ? 15 : 27, a = Math.PI * i / 8; p.push((x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1)); } star = '<polygon class="fire" points="' + p.join(' ') + '" fill="#fde047" stroke="#a16207" stroke-width="2"/>'; }
    return star + path(arms, '#7c3aed', 4) + dot(x, y, 10, '#c4b5fd', '#5b21b6', 'cell');
  }
  var SPOTS = [[34, 34], [96, 26], [150, 46], [44, 92], [104, 84], [152, 112], [92, 138], [34, 146]];
  function cells(fn) { return SPOTS.map(function (c, i) { return cell(c[0], c[1], fn(i)); }).join(''); }
  /* The brain seen from the left side, in a 150 x 120 box. */
  function brain(fill) {
    return '<path d="M60,104 L78,120 90,116 84,98 Z" fill="#fda4af" stroke="#9f1239" stroke-width="3"/><path class="brain" d="M22,84 Q2,72 10,50 Q10,26 36,20 Q52,2 78,8 Q106,2 120,22 Q144,32 142,58 Q148,82 124,90 Q104,106 78,98 Q48,104 22,84 Z" fill="' + (fill || '#fecdd3') + '" stroke="#9f1239" stroke-width="3"/>' +
      path('M34,44 Q48,30 60,44 Q72,58 88,42 M84,24 Q96,34 112,30 M28,66 Q46,58 58,72 Q74,84 92,70 Q108,56 126,66', '#be123c', 3);
  }
  /* Skull with the brain inside; dx moves the brain off its place. */
  function skull(x, y, dx) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="66" ry="56" fill="#f8fafc" stroke="' + LINE + '" stroke-width="7"/><ellipse cx="' + x + '" cy="' + y + '" rx="62" ry="52" fill="#bae6fd"/><g class="inside" data-dx="' + dx + '">' + put(x + dx - 43, y - 36, 0.58, brain()) + '</g>'; }
  function face(x, y, o) {
    o = o || {};
    var eye = o.shut ? path('M' + (x - 18) + ',' + (y - 2) + ' h11 M' + (x + 7) + ',' + (y - 2) + ' h11', INK, 3) : dot(x - 12, y - 3, 3, INK) + dot(x + 12, y - 3, 3, INK);
    var mouth = o.sick ? '<ellipse cx="' + x + '" cy="' + (y + 15) + '" rx="8" ry="6" fill="#7f1d1d"/><path class="sick" d="M' + (x - 5) + ',' + (y + 18) + ' h10 l5,34 h-20 Z" fill="#bef264" stroke="#4d7c0f" stroke-width="2"/>' : o.sad ? path('M' + (x - 10) + ',' + (y + 18) + ' Q' + x + ',' + (y + 10) + ' ' + (x + 10) + ',' + (y + 18), INK, 3) : path('M' + (x - 10) + ',' + (y + 14) + ' Q' + x + ',' + (y + 21) + ' ' + (x + 10) + ',' + (y + 14), INK, 3);
    return '<path d="M' + (x - 34) + ',' + (y - 6) + ' Q' + (x - 38) + ',' + (y - 50) + ' ' + x + ',' + (y - 50) + ' Q' + (x + 38) + ',' + (y - 50) + ' ' + (x + 34) + ',' + (y - 6) + ' Z" fill="' + (o.hair || '#292524') + '"/><circle cx="' + x + '" cy="' + y + '" r="34" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="2.5"/>' + eye + mouth;
  }
  /* A child lying on the floor seen from above, 170 wide, head at the left. o.side: on the side with a bent knee; o.jerk: jerking marks. */
  function lying(x, y, o) {
    o = o || {};
    var skin = '#f5c9a3', legs = o.side ? 'M' + (x + 98) + ',' + (y + 2) + ' L' + (x + 160) + ',' + (y + 8) + ' M' + (x + 98) + ',' + y + ' L' + (x + 130) + ',' + (y + 36) + ' L' + (x + 102) + ',' + (y + 46) : 'M' + (x + 98) + ',' + (y - 7) + ' L' + (x + 164) + ',' + (y - 16) + ' M' + (x + 98) + ',' + (y + 7) + ' L' + (x + 164) + ',' + (y + 16);
    var arms = o.side ? 'M' + (x + 34) + ',' + (y + 6) + ' L' + (x + 34) + ',' + (y + 38) + ' L' + (x + 4) + ',' + (y + 30) : 'M' + (x + 36) + ',' + (y - 12) + ' L' + (x + 56) + ',' + (y - 38) + ' M' + (x + 36) + ',' + (y + 12) + ' L' + (x + 56) + ',' + (y + 38);
    return '<g class="lying" data-side="' + (o.side ? 1 : 0) + '">' + path(legs, '#1e3a8a', 15, ' stroke-linecap="round" stroke-linejoin="round"') + '<rect x="' + (x + 20) + '" y="' + (y - 18) + '" width="84" height="36" rx="16" fill="#38bdf8" stroke="' + LINE + '" stroke-width="2.5"/>' + path(arms, skin, 11, ' stroke-linecap="round" stroke-linejoin="round"') +
      '<circle cx="' + x + '" cy="' + y + '" r="21" fill="' + skin + '" stroke="' + LINE + '" stroke-width="2.5"/><path d="M' + (x - 1) + ',' + (y - 21) + ' A21,21 0 0 0 ' + (x - 1) + ',' + (y + 21) + ' Q' + (x - 10) + ',' + y + ' ' + (x - 1) + ',' + (y - 21) + ' Z" fill="#292524"/></g>' +
      (o.jerk ? path('M' + (x + 68) + ',' + (y - 46) + ' l8,8 -6,6 8,8 M' + (x + 68) + ',' + (y + 46) + ' l8,-8 -6,-6 8,-8 M' + (x + 178) + ',' + (y - 24) + ' l8,8 -6,6 8,8 M' + (x + 178) + ',' + (y + 8) + ' l8,8 -6,6 8,8', '#dc2626', 3.5) : '');
  }
  function clock(x, y, r, five) {
    var s = dot(x, y, r, '#ffffff', LINE), i, p = S.onCircle(x, y, r - 5, 0), z = S.onCircle(x, y, r - 5, 30);
    if (five) s += '<path class="five" d="M' + x + ',' + y + ' L' + p.x + ',' + p.y + ' A' + (r - 5) + ',' + (r - 5) + ' 0 0 1 ' + z.x + ',' + z.y + ' Z" fill="#fca5a5"/>';
    for (i = 0; i < 12; i++) { var a = S.onCircle(x, y, r - 3, 30 * i), b = S.onCircle(x, y, r - 8, 30 * i); s += path('M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y, LINE, 2.5); }
    var m = S.onCircle(x, y, r - 11, five ? 30 : 0);
    return s + path('M' + x + ',' + y + ' L' + m.x + ',' + m.y, RED, 4) + dot(x, y, 3, INK);
  }
  function spoon(x, y) { return '<ellipse cx="' + (x - 20) + '" cy="' + y + '" rx="14" ry="10" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M' + (x - 6) + ',' + y + ' H' + (x + 34), LINE, 6); }
  function glass(x, y) { return '<path d="M' + (x - 15) + ',' + (y - 22) + ' H' + (x + 15) + ' L' + (x + 11) + ',' + (y + 22) + ' H' + (x - 11) + ' Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><path d="M' + (x - 13) + ',' + (y - 6) + ' H' + (x + 13) + ' L' + (x + 10) + ',' + (y + 20) + ' H' + (x - 10) + ' Z" fill="#7dd3fc"/>'; }
  function phone(x, y) { return '<rect x="' + (x - 29) + '" y="' + (y - 42) + '" width="58" height="84" rx="9" fill="#ffffff" stroke="' + RED + '" stroke-width="4"/>' + same(x, y + 9, '115', RED); }
  function cross(x, y, k) { return path('M' + x + ',' + (y - 20 * k) + ' V' + (y + 20 * k) + ' M' + (x - 20 * k) + ',' + y + ' H' + (x + 20 * k), BLUE, 13 * k); }
  function ball(x, y, r) { return dot(x, y, r, '#ffffff', LINE) + '<polygon points="' + [0, 1, 2, 3, 4].map(function (i) { var p = S.onCircle(x, y, r * 0.45, 72 * i); return p.x + ',' + p.y; }).join(' ') + '" fill="' + INK + '"/>'; }
  function bolt(x, y) { return path('M' + x + ',' + y + ' l10,12 -9,3 10,13', '#dc2626', 4); }

  var figHook = card(lying(46, 128, { jerk: true }) + face(310, 78, { sad: true, hair: '#78350f' }) + path('M308,116 L306,166', '#f5c9a3', 11, ' stroke-linecap="round"') + spoon(276, 170) + path('M352,74 h24 M352,92 h18', '#0369a1', 4), 196);
  var figOk = card(put(24, 22, 1, brain()) + S.arrow(182, 78, 226, 78, PURPLE) + '<g>' + cell(262, 52, { fire: true }) + cell(326, 86, {}) + cell(270, 124, {}) + '</g>' + lab(100, 176, 'não', 'brain', RED) + lab(292, 176, 'tế bào não', 'brain cells', PURPLE), 212);
  var figSeize = card(put(6, 12, 1, cells(function (i) { return { fire: i === 1 || i === 7 }; })) + put(212, 12, 1, cells(function () { return { fire: true }; })) + path('M200,16 V184', '#94a3b8', 2) + lab(98, 212, 'lúc thường', 'as usual') + lab(302, 212, 'trong cơn', 'in a seizure', RED), 248);
  var figShake = card(skull(96, 82, 0) + skull(296, 82, 17) + S.arrow(180, 82, 216, 82, RED) + bolt(374, 66) + lab(96, 172, 'lúc thường', 'as usual') + lab(296, 172, 'đầu bị lắc', 'head jolted', RED), 208);
  var figPark = card(put(6, 12, 1, cells(function () { return {}; })) + put(212, 12, 1, cells(function (i) { return { gone: i > 2 }; })) + path('M200,16 V184', '#94a3b8', 2) + lab(98, 212, 'lúc khoẻ', 'healthy') + lab(302, 212, 'Parkinson', "Parkinson's", RED), 248);
  var figAlz = card(put(26, 18, 1.12, brain()) + '<ellipse class="spot" cx="112" cy="102" rx="27" ry="13" fill="#57534e" stroke="#1c1917" stroke-width="2.5"/>' + path('M140,102 L214,102', LINE, 2.5) + lab(222, 94, 'nơi giúp', 'helps with', INK, 'start') + lab(222, 146, 'học điều mới', 'new learning', INK, 'start'), 186);

  var figHelp = card(lying(66, 92, { jerk: true }) + '<rect class="pillow" x="22" y="118" width="58" height="14" rx="6" fill="#fde68a" stroke="' + OCHRE + '" stroke-width="2.5"/>' + clock(334, 66, 38) + path('M286,128 h36 v30 M286,128 v30 M286,128 v-30', '#92400e', 6) + S.arrow(334, 140, 374, 140, GREEN) + lab(110, 194, 'lót đầu', 'cushion the head') + lab(306, 194, 'ghi giờ, dọn', 'time, clear'), 230);
  var figNo = card('<g class="hold">' + put(16, 40, 0.62, lying(26, 46, {})) + S.arrow(62, 22, 62, 50, RED) + S.arrow(98, 22, 98, 50, RED) + '</g>' + spoon(204, 70) + glass(328, 70) + no(78, 68, 50) + no(208, 70, 46) + no(328, 70, 46) + lab(78, 158, 'giữ chặt', 'hold down') + lab(204, 158, 'nhét thìa', 'spoon') + lab(334, 158, 'cho uống', 'drink'), 194);
  var figSide = card(lying(66, 78, { side: true }) + path('M254,58 l12,14 24,-32', GREEN, 8) + face(348, 82, { hair: '#1e3a8a' }) + lab(150, 160, 'cho nằm nghiêng', 'on the side') + lab(348, 160, 'ở bên', 'stay', GREEN), 196);
  var figCall = card(clock(88, 74, 52, true) + S.arrow(156, 74, 196, 74, RED) + phone(236, 74) + S.arrow(312, 74, 276, 74, RED) + same(350, 90, '?', OCHRE, 48) + lab(88, 160, 'quá 5\u00a0phút', 'over 5\u00a0minutes') + lab(336, 160, 'lần đầu', 'first time'), 196);
  var figStop = card(face(84, 84, { sad: true }) + ball(142, 48, 19) + path('M122,34 l-10,-10 M118,54 l-14,2', '#dc2626', 4) + S.arrow(174, 84, 214, 84, BLUE) + cross(268, 84, 1.2) + face(348, 84, { hair: '#64748b' }) + lab(92, 158, 'ngừng chơi', 'stop playing') + lab(300, 158, 'báo, đi khám', 'get checked', BLUE), 194);
  var figDanger = card(face(68, 82, { sick: true }) + face(200, 82, { shut: true, hair: '#78350f' }) + face(330, 82, { sad: true, hair: '#1e3a8a' }) + bolt(368, 26) + bolt(284, 26) + path('M242,34 h14 l-14,16 h14 M262,16 h10 l-10,12 h10', '#0369a1', 3.5) + lab(72, 172, 'nôn nhiều', 'vomiting') + lab(200, 172, 'ngủ lịm', 'hard to wake') + lab(334, 172, 'đau dần', 'worse pain'), 208);
  var steps = ''; for (var n = 0; n < 6; n++) steps += '<rect class="step" x="' + (40 + 54 * n) + '" y="' + (138 - 18 * n) + '" width="54" height="' + (28 + 18 * n) + '" fill="' + ['#dcfce7', '#bbf7d0', '#86efac', '#fde68a', '#fdba74', '#fca5a5'][n] + '" stroke="' + LINE + '" stroke-width="2.5"/>';
  var figSteps = card(steps + S.arrow(66, 114, 262, 48, BLUE) + ball(337, 28, 17) + lab(88, 194, 'đi học lại', 'school') + lab(320, 194, 'thi đấu', 'matches', RED), 230);

  var figSummary = card(lab(104, 30, 'động kinh', 'epilepsy', RED) + lab(298, 30, 'chấn động não', 'concussion', RED) + put(46, 60, 0.56, cells(function () { return { fire: true }; })) + put(230, 54, 0.8, skull(84, 66, 17)) +
    lab(104, 184, 'Parkinson', "Parkinson's", PURPLE) + lab(298, 184, 'Alzheimer', "Alzheimer's", PURPLE) + put(48, 208, 0.62, cells(function (i) { return { gone: i > 2 }; })) + put(230, 210, 0.86, brain() + '<ellipse cx="77" cy="75" rx="24" ry="12" fill="#57534e"/>') + path('M20,322 H380', '#94a3b8', 2) +
    put(6, 318, 0.86, lying(46, 60, { side: true })) + phone(316, 382) + lab(110, 444, 'ở bên, ghi giờ', 'stay, time it', GREEN) + lab(300, 452, 'nặng thì gọi', 'if serious', RED), 486);

  /* The gap between two nerve cells: dots are dopamine, the messenger. */
  function gap(x, k) {
    var s = '<path d="M' + (x - 14) + ',14 V52 Q' + (x - 48) + ',56 ' + (x - 48) + ',84 H' + (x + 48) + ' Q' + (x + 48) + ',56 ' + (x + 14) + ',52 V14 Z" fill="#c4b5fd" stroke="#5b21b6" stroke-width="3"/><path d="M' + (x - 54) + ',148 H' + (x + 54) + ' Q' + (x + 50) + ',182 ' + (x + 16) + ',184 H' + (x - 16) + ' Q' + (x - 50) + ',182 ' + (x - 54) + ',148 Z" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="3"/>';
    for (var i = 0; i < k; i++) s += dot(x - 40 + 16 * (i % 6), i < 6 ? 104 : 126, 5, '#fb923c', '#9a3412', 'dopa');
    return s;
  }
  var figGap = card(gap(98, 12) + '<g class="b">' + gap(302, 4) + '</g>' + same(98, 218, 'A') + same(302, 218, 'B'), 234);

  var altSeize = q('Tám tế bào não. Lúc thường chỉ hai tế bào loé sáng. Trong cơn, cả tám cùng loé sáng.', 'Eight brain cells. As usual only two light up. In a seizure all eight light up at once.');
  var altShake = q('Hai hộp sọ nhìn từ bên cạnh. Lúc thường não nằm giữa. Khi đầu bị lắc, não dạt sát vào thành sọ.', 'Two skulls from the side. As usual the brain sits in the middle. When the head is jolted, the brain slides against the wall.');
  var altPark = q('Lúc khoẻ có đủ tám tế bào. Ở người bệnh, năm tế bào chỉ còn nét đứt.', 'The healthy side has all eight cells. On the other side, five are only dashed outlines.');
  var altAlz = q('Bộ não nhìn từ bên cạnh, có một vùng sẫm màu ở phía dưới.', 'A brain from the side with a dark patch in the lower part.');
  var altSide = q('Một bạn nằm nghiêng, một chân co lại. Có dấu tích và một bạn khác ở bên.', 'A child lying on one side with a bent knee. There is a tick, and a friend close by.');
  var altCall = q('Đồng hồ tô đỏ 5 phút đầu và dấu hỏi, cả hai chỉ tới điện thoại 115.', 'A clock with the first 5 minutes in red and a question mark, both pointing to a phone with 115.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-brain-care',
    version: 1,
    minutes: 30,
    summary: q('Động kinh, chấn động não, Parkinson, Alzheimer làm não thay đổi ra sao, và con giúp người bệnh thế nào cho đúng?', 'What do epilepsy, concussion, Parkinson’s and Alzheimer’s do to the brain, and how can you really help?'),
    terms: [q('động kinh', 'epilepsy'), q('cơn co giật', 'seizure'), q('chấn động não', 'concussion'), q('bệnh Parkinson', "Parkinson's disease"), q('bệnh Alzheimer', "Alzheimer's disease"), q('dopamine', 'dopamine'), q('nằm nghiêng an toàn', 'recovery position')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Sức khỏe & Đời sống', verified: '2026-12-26', title: q('Cách sơ cứu người lên cơn động kinh', 'First aid for an epileptic seizure (Vietnamese)'), url: 'https://www.youtube.com/watch?v=5vFV4L9By5o' },
      { kind: 'video', lang: 'vi', source: 'Bệnh Viện Đa Khoa Tâm Anh', verified: '2026-12-26', title: q('Dấu hiệu bệnh Alzheimer, nguyên nhân và cách điều trị', "Alzheimer's disease: signs, causes and care (Vietnamese)"), url: 'https://www.youtube.com/watch?v=KrqNLGylC3c' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Chuyện gì xảy ra khi bị chấn động não? (tiếng Anh)', 'What happens when you have a concussion?'), url: 'https://www.youtube.com/watch?v=xvjK-4NXRsM' }
    ],
    steps: {
      hook: {
        scenario: q('Giờ ra chơi, Huy bỗng ngã xuống sàn, tay chân co giật. Một bạn sợ Huy nuốt lưỡi nên chạy đi lấy thìa cho Huy cắn.', 'At break, Huy suddenly falls to the floor and his arms and legs jerk. A friend fears he will swallow his tongue and runs for a spoon to put between his teeth.'),
        prompt: q('Theo con, nên làm gì với chiếc thìa?', 'What should happen with the spoon?'),
        figure: { svg: figHook, alt: q('Một bạn nằm co giật trên sàn. Một bạn khác lo lắng cầm chiếc thìa chạy tới.', 'A child is jerking on the floor. A worried friend runs up with a spoon.') },
        options: [
          { text: q('Cho Huy cắn ngay, càng nhanh càng tốt', 'Put it between his teeth, the sooner the better') },
          { text: q('Bọc khăn mềm quanh thìa rồi mới cho cắn', 'Wrap it in a soft cloth first, then use it') },
          { text: q('Cất đi, không đưa gì vào miệng Huy cả', 'Put it away, nothing goes into his mouth') }
        ],
        answer: 2,
        reveal: q('Cất thìa đi. Huy không nuốt được lưỡi của mình đâu. Đồ vật trong miệng, dù có bọc khăn, dễ làm gãy răng hay gây nghẹt thở. Bạn kia rất tốt bụng, chỉ là chưa biết cách. Vậy trong đầu Huy đang có chuyện gì, và giúp thế nào mới đúng?', 'Put the spoon away. Huy cannot swallow his own tongue. Anything in the mouth, even wrapped, can break teeth or block his breathing. The friend is kind but has not learned what to do. So what is going on in Huy’s brain, and what really helps?')
      },
      explore: {
        intro: q('Con chọn một câu, đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'Pick a case, guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-brain-care/brain-lab',
        tasks: [
          { id: 'b8br-t1', auto: true, text: q('Mở Trong não có chuyện gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is going on inside? Get 4 cases right on the first guess.') },
          { id: 'b8br-t2', auto: true, text: q('Mở Con làm gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What do you do? Get 4 cases right on the first guess.') },
          { id: 'b8br-t3', auto: false, text: q('Thả viên đất nặn vào hộp nhựa đầy nước, đậy kín. Đẩy hộp đi rồi dừng gấp, xem viên đất chạy đâu. Xong thì đánh dấu.', 'Drop a ball of clay into a plastic box full of water and close it. Slide the box, stop it sharply and see where the ball goes. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bốn bệnh, bốn chuyện khác nhau trong não', 'Four conditions, four different stories in the brain'),
            items: [
              { svg: figOk, alt: q('Bộ não, bên cạnh là ba tế bào não phóng to. Một tế bào đang loé sáng.', 'A brain, with three brain cells enlarged beside it. One of them is lighting up.'), text: q('Tế bào não báo tin cho nhau bằng tín hiệu điện rất nhỏ. Nhờ vậy con nghĩ, nhớ và cử động được.', 'Brain cells pass messages with tiny electrical signals. That is how you think, remember and move.') },
              { svg: figSeize, alt: altSeize, text: q('Động kinh: có lúc rất nhiều tế bào cùng phát điện một lượt. Tín hiệu rối lên, thành một cơn, rồi thường tự hết.', 'Epilepsy: at times a great many cells fire together. The signals get jumbled in a seizure, which usually ends by itself.') },
              { svg: figShake, alt: altShake, text: q('Chấn động não: cú va hay cú lắc mạnh làm não xô vào thành sọ. Bên ngoài có khi không thấy vết gì.', 'Concussion: a hard knock or jolt throws the brain against the skull. From outside there may be nothing to see.') },
              { svg: figPark, alt: altPark, text: q('Parkinson: tế bào làm ra dopamine mất dần. Thiếu chất báo tin này, tay run lúc nghỉ, người cứng và chậm.', "Parkinson's: the cells that make dopamine slowly die. Without enough of this messenger, hands shake at rest and the body turns stiff and slow.") },
              { svg: figAlz, alt: altAlz, text: q('Alzheimer: tế bào não hỏng rồi chết dần, thường bắt đầu ở nơi giúp học điều mới. Vì vậy chuyện mới hay quên trước.', "Alzheimer's: brain cells fail and die, usually starting where new things are learnt. So recent events are often lost first.") }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Động kinh là bị ma nhập, đứng gần thì lây? Không. Đây là bệnh của não, không phải lỗi của ai. Uống thuốc đều thì bớt lên cơn.', 'Is epilepsy a curse that others can catch? No. It is a brain condition with no germ to pass on. It is nobody’s fault, and it can be treated.') },
          { type: 'check', question: mc('b8br-c1', 'explain',
            q('Tú bị động kinh. Mỗi lần lên cơn, chỉ bàn tay trái của Tú giật, Tú vẫn tỉnh và nói chuyện được. Vì sao cả người không giật?', 'Tu has epilepsy. In each seizure only the left hand jerks, and Tu stays awake and can talk. Why does the rest of the body not jerk?'), [
              [q('Vì cơ bàn tay trái yếu hơn các cơ khác', 'Because the left hand has weaker muscles'), q('Cơn bắt đầu từ cơ hay từ nơi gửi lệnh cho cơ?', 'Does a seizure start in a muscle, or in the place that sends it orders?')],
              [q('Vì Tú cố giữ yên được phần còn lại', 'Because Tu manages to hold the rest still'), q('Trong cơn, người bệnh có chọn được chỗ nào giật không?', 'Can a person choose what jerks during a seizure?')],
              [q('Vì chỉ vùng não lo bàn tay ấy bị rối', 'Because only the brain area for that hand is jumbled'), q('Mỗi vùng não lo một việc, vùng nào rối thì việc ấy bị ảnh hưởng.', 'Each brain area has its own job, and only that job is disturbed.'), true],
              [q('Vì Tú không bị động kinh, chỉ mỏi tay thôi', 'Because it is not epilepsy, just a tired hand'), q('Con đọc lại câu đầu. Bác sĩ đã tìm ra bệnh của Tú chưa?', 'Read the first sentence again. Is Tu’s illness already known?')]
            ], q('Nơi tín hiệu rối quyết định cơn trông ra sao. Có người giật cả người, có người chỉ giật một tay, có người chỉ nhìn trân trân vài giây rồi thôi.', 'Where the signals get jumbled decides what a seizure looks like. Some people jerk all over, some in one hand, and some just stare for a few seconds.')) },
          {
            type: 'chain',
            title: q('Khi có người co giật', 'When someone has a seizure'),
            items: [
              { svg: figHelp, alt: q('Một bạn đang co giật, đầu có gối mềm. Chiếc ghế được kéo ra xa. Có đồng hồ để xem giờ.', 'A child in a seizure with something soft by the head. A chair is moved away. There is a clock to check the time.'), text: q('Bạn co giật: gọi người lớn, nhìn đồng hồ, dọn vật cứng, lót áo mềm dưới đầu, nới cổ áo.', 'In a seizure: call an adult, check the clock, move hard things, put something soft under the head, loosen the collar.') },
              { svg: figNo, alt: q('Ba hình bị gạch: giữ chặt người, nhét thìa, cho uống nước.', 'Three crossed-out pictures: holding the person down, a spoon, a drink.'), text: q('Đừng giữ chặt tay chân, bạn dễ bị trật khớp. Chưa tỉnh hẳn thì không cho ăn, uống gì.', 'Do not hold the arms and legs, as joints can get hurt. No food or drink until fully awake.') },
              { svg: figSide, alt: altSide, text: q('Hết giật thì nhẹ nhàng cho bạn nằm nghiêng, để nước bọt chảy ra. Ở bên tới khi bạn tỉnh hẳn.', 'When the jerking stops, gently turn them on their side so spit can run out. Stay until they are fully awake.') },
              { svg: figCall, alt: altCall, text: q('Gọi 115 khi cơn quá 5 phút, có cơn nữa, khó thở, bị thương, dưới nước, hay là lần đầu.', 'Call 115 if it lasts over 5 minutes, another follows, breathing is hard, someone is injured or in water, or it is a first seizure.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Thấy ai co giật dưới nước, con hô to gọi người lớn và gọi 115, đừng tự nhảy xuống. Bài này không thay lớp sơ cứu hay bác sĩ.', 'If someone has a seizure in water, shout for an adult and call 115; do not jump in. This lesson does not replace a first-aid class or a doctor.') },
          {
            type: 'chain',
            title: q('Khi đầu bị va mạnh', 'After a hard knock on the head'),
            items: [
              { svg: figStop, alt: q('Một bạn vừa bị bóng đập vào đầu. Mũi tên chỉ tới dấu cộng y tế và một người lớn.', 'A child has just been hit on the head by a ball. An arrow points to a medical cross and an adult.'), text: q('Bị va đầu: ngừng chơi ngay, báo người lớn, đi khám. Có dấu hiệu vài giờ, vài ngày sau mới hiện ra.', 'After a head knock: stop playing at once, tell an adult, get checked. Some signs show only hours or days later.') },
              { svg: figDanger, alt: q('Ba bạn: một bạn nôn, một bạn ngủ lịm, một bạn đau đầu dữ dội.', 'Three children: one vomiting, one hard to wake, one with a terrible headache.'), text: q('Sau va đầu mà nôn nhiều lần, gọi khó dậy, đau tăng dần, nói líu, yếu tay hay co giật: gọi 115.', 'After a head knock, repeated vomiting, hard to wake, growing pain, slurred speech, a weak arm or a seizure: call 115.') },
              { svg: figSteps, alt: q('Sáu bậc thang đi lên. Bậc thấp nhất là đi học lại, bậc cao nhất là thi đấu.', 'Six steps going up. The lowest is going back to school, the highest is playing matches.'), text: q('Bác sĩ cho phép rồi mới tập lại, từ nhẹ tới mạnh qua sáu bước, mỗi bước ít nhất một ngày.', 'Go back to sport only when a doctor agrees, from light to hard in six steps, at least a day for each.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Va đầu xong phải thức cả đêm? Không cần, ngủ cũng là nghỉ. Nhưng ngày đầu phải có người lớn ở cùng, gọi khó dậy thì gọi 115.', 'Must you stay awake all night after a head knock? No, sleep is rest. But an adult must stay for the first day and call 115 if you are hard to wake.') },
          { type: 'callout', kind: 'real', text: q('Vận động, không thuốc lá, ăn đủ chất, hay trò chuyện: cả nhà làm vậy thì giảm được nguy cơ sa sút trí tuệ khi lớn tuổi.', 'Moving, not smoking, eating well and staying in touch with people lower the risk of dementia in later life, for the whole family.') },
          { type: 'check', question: mc('b8br-c2', 'what-if',
            q('Huy đang co giật ở sân trường. Lúc đầu không ai nhìn đồng hồ. Mai đoán mới 1 phút, Sơn đoán đã 7 phút, cơn vẫn chưa dứt. Lúc này nên làm gì?', 'Huy is having a seizure in the schoolyard. Nobody checked the time at the start. Mai guesses 1 minute, Son guesses 7 minutes, and it has not stopped. What now?'), [
              [q('Gọi 115 ngay, vì có thể cơn đã quá lâu', 'Call 115 now, as it may already be too long'), q('Không chắc thì chọn cách an toàn hơn cho Huy.', 'When unsure, choose what is safer for Huy.'), true],
              [q('Bấm giờ từ bây giờ, đủ 5 phút nữa mới gọi', 'Start timing now and call after 5 more minutes'), q('Nếu Sơn đoán đúng thì Huy phải chờ tổng cộng bao lâu?', 'If Son is right, how long will Huy have waited in all?')],
              [q('Lấy số ở giữa là 4 phút, đợi thêm 1 phút', 'Take the middle, 4 minutes, and wait 1 more'), q('Số ở giữa hai lời đoán có phải là số đo thật không?', 'Is the middle of two guesses a real measurement?')],
              [q('Giữ chặt Huy cho dứt cơn, rồi tính sau', 'Hold Huy tightly to end it, then decide'), q('Giữ tay chân có làm tín hiệu trong não hết rối không?', 'Does holding the limbs calm the signals in the brain?')]
            ], q('Con nói thật với 115 là không rõ cơn bắt đầu lúc nào, rồi ghi giờ từ lúc ấy. Nhân viên cấp cứu sẽ dặn làm gì tiếp qua điện thoại.', 'Tell 115 honestly that nobody saw when it began, then note the time from that moment. They will tell you over the phone what to do next.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Động kinh: mọi tế bào cùng loé sáng. Chấn động não: não dạt vào thành sọ. Parkinson: nhiều tế bào mất. Alzheimer: vùng học điều mới bị hỏng. Bên dưới: nằm nghiêng có người ở bên, và điện thoại 115 khi nặng.', "Epilepsy: all cells light up together. Concussion: the brain is pushed to the skull. Parkinson's: many cells are gone. Alzheimer's: the area for learning new things is damaged. Below: lying on the side, and a phone with 115 for serious signs.") },
        keyPoints: [
          { svg: figSeize, alt: altSeize, text: q('Động kinh: tế bào não phát điện cùng lúc. Bệnh không lây.', 'Epilepsy: brain cells fire together. It does not spread.') },
          { svg: figShake, alt: altShake, text: q('Chấn động não: não bị lắc trong hộp sọ.', 'Concussion: the brain is shaken inside the skull.') },
          { svg: figPark, alt: altPark, text: q('Parkinson và Alzheimer: tế bào não mất dần.', "Parkinson's and Alzheimer's: brain cells are slowly lost.") },
          { svg: figSide, alt: altSide, text: q('Co giật: không giữ, dọn chỗ, hết giật thì nằm nghiêng.', 'Seizure: do not hold, clear space, then on the side.') },
          { svg: figCall, alt: altCall, text: q('Quá 5 phút hay lần đầu: gọi 115.', 'Over 5 minutes or a first seizure: call 115.') },
          { svg: figSteps, alt: q('Sáu bậc thang từ đi học lại tới thi đấu.', 'Six steps from school to matches.'), text: q('Va đầu: ngừng chơi, đi khám, tập lại từng bước.', 'Head knock: stop, get checked, return step by step.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Não nhận tin và ra lệnh. Bốn bệnh này làm việc nhận tin hay ra lệnh bị rối.', 'The brain takes in messages and sends orders. These four conditions disturb that work.') },
          { lesson: 's3-helmet-fit', note: q('Mũ bảo hiểm vừa đầu đỡ bớt lực khi ngã xe, để đầu ít bị thương hơn.', 'A helmet that fits takes some of the force in a fall, so the head is hurt less.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8br-p1', type: 'order', kind: 'explain',
            prompt: q('Minh chơi bóng bầu dục và bị chấn động não, dù đầu không hề đập vào đâu. Con xếp lại chuyện đã xảy ra.', 'Minh played rugby and got a concussion, although his head never hit anything. Put the story in order.'),
            items: [
              { text: q('Một bạn chạy nhanh húc vai vào lưng Minh.', 'A fast runner’s shoulder slams into Minh’s back.') },
              { text: q('Cổ Minh gập, đầu văng ra trước rồi giật về sau.', 'Minh’s neck bends; his head whips forward, then back.') },
              { text: q('Hộp sọ đã dừng mà não bên trong vẫn còn trôi tới.', 'The skull has stopped, but the brain inside still moves on.') },
              { text: q('Tế bào não bị kéo căng, làm việc không còn trơn tru.', 'Brain cells are stretched and no longer work smoothly.') },
              { text: q('Tối đó Minh nhức đầu, đọc mãi một trang không hiểu.', 'That evening Minh has a headache and cannot take in a page.') }
            ],
            wrongFeedback: q('Con đi theo cú húc: lực tới lưng trước, rồi truyền lên đâu, sau đó mới tới thứ gì nằm bên trong?', 'Follow the push: it reaches the back first. Where does it go next, and what lies inside?'),
            explain: q('Không cần đập đầu mới bị chấn động não. Chỉ cần đầu văng tới lui thật mạnh. Vì vậy ngã mạnh hay bị húc mạnh rồi thấy nhức đầu, chóng mặt thì cũng báo người lớn.', 'The head does not have to hit anything. Being whipped back and forth is enough. So after a hard fall or shove, tell an adult about any headache or dizziness.')
          },
          mc('b8br-p2', 'connect',
            q('Ở bài Hệ thần kinh, con biết não gửi lệnh tới cơ. Hình vẽ chỗ hai tế bào báo tin cho nhau, chấm cam là dopamine. B là của ông Bảy, bị Parkinson. Thuốc làm tăng dopamine giúp ông thế nào?', "In the nervous system lesson the brain sends orders to muscles. The picture shows two cells passing a message; orange dots are dopamine. B is Mr Bay, who has Parkinson's. How does a medicine that raises dopamine help him?"), [
              [q('Làm cơ tay to lên, nên tay khoẻ và hết run', 'It builds arm muscle, so the arm is strong and still'), q('Trong hình có cơ nào không, hay chỉ có tế bào não?', 'Is there a muscle in the picture, or only brain cells?')],
              [q('Làm tế bào đã mất mọc lại, nên ông khỏi bệnh', 'It regrows the lost cells, so he is cured'), q('Thuốc thêm các chấm cam. Nó có làm ra thêm tế bào không?', 'The medicine adds orange dots. Does it make any cells?')],
              [q('Chặn bớt tin từ não xuống, nên tay nằm yên', 'It blocks messages from the brain, so the hand rests'), q('So A với B, ông đang thừa hay đang thiếu tin nhắn?', 'Compare A and B. Does he have too many messages or too few?')],
              [q('Bù chất báo tin đang thiếu, nên ông đỡ cứng, đỡ chậm', 'It tops up the messenger, so he is less stiff and slow'), q('Tin truyền qua dễ hơn, dù số tế bào vẫn vậy.', 'Messages cross more easily, though the cells are still missing.'), true]
            ], q('Hiện chưa có cách chữa khỏi Parkinson. Thuốc và tập luyện giúp ông cử động dễ hơn mỗi ngày. Ông làm gì cũng lâu hơn, nên người nhà cứ thong thả chờ.', "There is no cure for Parkinson's yet. Medicine and exercise make moving easier each day. Everything takes him longer, so the family can simply give him time."),
            { svg: figGap, alt: q('Hai chỗ nối giữa hai tế bào. Ở A có 12 chấm cam, ở B có 4 chấm cam.', 'Two gaps between cells. A has 12 orange dots, B has 4.') }),
          mc('b8br-p3', 'find-error',
            q('Bà Năm mấy tháng nay hay lạc trên đường về nhà mình và gọi nhầm tên đồ vật. Chú Tư bảo: “Ai già cũng thế, khám làm gì.” Chú nhầm ở đâu?', 'For months Mrs Nam has been getting lost on her own way home and mixing up words for things. Mr Tu says, “Every old person is like that. No need for a doctor.” What is his mistake?'), [
              [q('Bà không già, vì chỉ người trên 100 tuổi mới lẫn', 'She is not old, as only people over 100 get confused'), q('Con quanh nhà có gặp ai chưa tới tuổi ấy mà đã lẫn chưa?', 'Do you know anyone younger than that who gets confused?')],
              [q('Bà có thể đang bị bệnh ở não, không phải cứ già là vậy', 'She may have a brain illness; age alone does not do this'), q('Nhiều người rất già vẫn minh mẫn.', 'Many very old people think clearly.'), true],
              [q('Bà cứ ở trong nhà suốt thì sẽ hết lạc và nhớ lại được', 'If she stays indoors all day, her memory will come back'), q('Ở trong nhà thì bà có thôi gọi nhầm tên đồ vật không?', 'Would staying in stop her mixing up words?')],
              [q('Bà bị Alzheimer rồi, nên chú phải mua thuốc cho bà ngay', "It is Alzheimer's for sure, so he should buy her medicine"), q('Hai dấu hiệu ấy đã đủ để mình gọi tên bệnh chưa?', 'Are two signs enough for us to name the illness?')]
            ], q('Lạc đường quen và quên từ là lí do để đi khám. Nhiều bệnh có thể gây ra, chỉ bác sĩ mới tìm được. Khám sớm thì cả nhà biết cách giúp bà sớm.', 'Getting lost on a familiar road and losing words are reasons to see a doctor. Many illnesses can cause this, and only a doctor can tell. The sooner they know, the sooner the family can help.')),
          {
            id: 'b8br-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cô giáo ghi: 9 giờ 57 Huy bắt đầu giật, 10 giờ hết giật, 10 giờ 6 mở mắt, 10 giờ 20 nói chuyện như thường. Nhân viên y tế hỏi: “Em giật trong mấy phút?”', 'The teacher noted: 9:57 Huy starts to jerk, 10:00 jerking stops, 10:06 opens his eyes, 10:20 talks as usual. The medic asks, “How many minutes did the jerking last?”'),
            answer: 3, tolerance: 0.001, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 9, feedback: q('Lúc mở mắt, tay chân Huy đã yên được một lúc rồi. Con tìm giờ hết giật.', 'By the time he opened his eyes, his limbs had been still for a while. Find when the jerking stopped.') },
              { value: 23, feedback: q('Con đã tính cả lúc Huy nằm nghỉ cho tỉnh. Người ta chỉ hỏi lúc giật.', 'You also counted the time he rested. The question is about the jerking only.') }
            ],
            wrongFeedback: q('Trong bốn mốc giờ, con chọn hai mốc: lúc bắt đầu giật và lúc thôi giật.', 'Of the four times, choose two: when the jerking began and when it ended.'),
            explain: q('Từ 9 giờ 57 tới 10 giờ là 3 phút. Lơ mơ một lúc sau cơn là chuyện thường gặp, nên cô ghi riêng. Kể đủ các mốc giờ giúp bác sĩ rất nhiều.', 'From 9:57 to 10:00 is 3 minutes. Being drowsy for a while afterwards is common, so the teacher noted it separately. Giving all the times helps the doctor a lot.')
          },
          mc('b8br-p5', 'find-error',
            q('Đạt nhảy đánh đầu, trán đụng trán bạn khác, đứng lảo đảo. Mười phút sau Đạt tươi tỉnh, xin vào sân. Khoa bảo: “Cậu hết choáng rồi, đá tiếp được.” Khoa nhầm ở đâu?', 'Dat jumps for a header, bumps foreheads with another player and staggers. Ten minutes later he feels bright and asks to play. Khoa says, “You are not dizzy now, so play on.” What is his mistake?'), [
              [q('Đạt phải uống nước đường cho lại sức rồi mới vào', 'Dat should have a sugary drink before going back on'), q('Đạt đang thiếu sức, hay não vừa bị xô mạnh?', 'Is Dat short of energy, or was his brain thrown about?')],
              [q('Đạt vào được, nhưng phải tránh mọi pha đánh đầu', 'Dat can play, as long as he avoids headers'), q('Chạy, ngã, va vai có làm đầu bị lắc nữa không?', 'Can running, falling or a shoulder knock jolt the head again?')],
              [q('Thấy ổn lúc này chưa có nghĩa là não đã ổn', 'Feeling fine now does not mean the brain is fine'), q('Có dấu hiệu tới tối, thậm chí hôm sau mới thấy.', 'Some signs show only that evening or the next day.'), true],
              [q('Phải chờ thêm mười phút nữa thì mới chắc chắn', 'He must wait ten more minutes to be sure'), q('Dấu hiệu của chấn động não có theo đúng giờ như vậy không?', 'Do the signs of a concussion keep to such a timetable?')]
            ], q('Đạt nghỉ hẳn hôm đó và đi khám. Chơi lại khi não chưa lành thì dễ bị chấn động lần nữa, có thể để lại hại lâu dài. Bạn tốt là người nói với thầy giúp Đạt.', 'Dat is done for the day and sees a doctor. Playing before the brain heals makes another concussion more likely, and that can do lasting harm. A good friend tells the coach.')),
          mc('b8br-p6', 'what-if',
            q('Bà bị Alzheimer, hỏi “Ba cháu về chưa?” tới lần thứ năm. Nếu con gắt “Cháu nói rồi mà, bà phải nhớ chứ!” thì điều gì dễ xảy ra nhất?', "Grandma has Alzheimer's and asks “Is your dad home yet?” for the fifth time. What is most likely if you snap, “I told you already, you must remember!”?"), [
              [q('Bà buồn, rồi lát nữa vẫn hỏi lại câu ấy', 'She is hurt, and soon asks the same thing again'), q('Lời gắt không giúp bà giữ được câu trả lời.', 'Snapping does not help her keep the answer.'), true],
              [q('Bà cố hơn một chút nên nhớ được câu ấy', 'She tries a bit harder and remembers it'), q('Bà quên vì lười nhớ, hay vì tế bào não đã hỏng?', 'Does she forget from not trying, or because brain cells are damaged?')],
              [q('Não bà được luyện nên bệnh nhẹ dần đi', 'Her brain gets practice, so the illness fades'), q('Có ai khoẻ lại vì bị mắng không?', 'Does anyone get well from being scolded?')],
              [q('Bà hiểu ra và chuyển sang hỏi chuyện khác', 'She understands and moves on to other questions'), q('Bốn câu trả lời trước bà có còn giữ được không?', 'Did she keep any of the first four answers?')]
            ], q('Với bà, lần nào cũng là lần đầu hỏi. Con đáp ngắn, giọng ấm: “Sáu giờ ba về bà ạ”, rồi rủ bà nhặt rau hay xem ảnh cũ. Mệt quá thì nhờ người khác thay con một lúc.', 'For her, each time is the first time. Answer briefly and warmly: “Dad is home at six, Grandma,” then invite her to sort vegetables or look at old photos. If you are tired, ask someone to take over for a while.'))
        ]
      },
      apply: {
        intro: q('Ba chuyện ngoài đời đang chờ con quyết định.', 'Three real situations are waiting for your decision.'),
        questions: [
          mc('b8br-a1', 'real-world',
            q('Vy 13 tuổi, tuần trước co giật một lần, lần đầu trong đời. Vy đang chờ kết quả khám. Nhóm chat lớp ghi: “Vy bị động kinh đó.” Con nhắn câu nào đúng nhất?', 'Vy, 13, had a seizure last week, the first in her life. She is waiting for her test results. The class chat says, “Vy has epilepsy.” Which reply is the most accurate?'), [
              [q('“Đúng rồi, đã co giật thì chắc chắn là động kinh.”', '“Yes, a seizure always means epilepsy.”'), q('Sốt cao hay va đầu mạnh cũng có thể gây một cơn. Lúc đó có phải động kinh không?', 'A high fever or a hard knock can also cause one. Would that be epilepsy?')],
              [q('“Không phải, động kinh chỉ có ở người lớn tuổi.”', '“No, only older people get epilepsy.”'), q('Con nhớ lại Tú và Huy trong bài. Hai bạn ấy bao nhiêu tuổi?', 'Think of Tu and Huy in this lesson. Are they old?')],
              [q('“Không sao đâu, hết cơn rồi thì khỏi cần đi khám.”', '“It is fine, no need for a doctor once it stops.”'), q('Cơn đầu tiên mà không ai tìm nguyên nhân thì có an toàn không?', 'Is it safe if nobody looks for the cause of a first seizure?')],
              [q('“Một cơn thì chưa biết được, và đây là chuyện của Vy.”', '“One seizure cannot tell us, and it is Vy’s business.”'), q('Vừa đúng sự thật, vừa tôn trọng Vy.', 'It is true, and it respects Vy.'), true]
            ], q('Theo WHO, cứ 100 người thì có tới 10 người bị một cơn co giật trong đời. Phải có từ hai cơn không rõ lí do trở lên mới nghĩ tới động kinh. Bác sĩ khám rồi mới kết luận.', 'WHO says up to 10 in every 100 people have one seizure in their lives. Epilepsy means two or more with no clear trigger. A doctor decides after the tests.')),
          mc('b8br-a2', 'real-world',
            q('Đạt đã được bác sĩ cho tập lại. Hôm qua đi bộ nhanh thì ổn. Sáng nay chạy vừa thì đầu nhức trở lại. Mai có trận chung kết. Đạt nên làm gì?', 'The doctor has let Dat start training again. Fast walking went well yesterday. This morning, during an easy run, the headache came back. The final is tomorrow. What should Dat do?'), [
              [q('Uống thuốc giảm đau, mai đá chung kết rồi nghỉ sau', 'Take a painkiller, play the final, then rest'), q('Hết đau nhờ thuốc thì não đã lành chưa?', 'If a pill hides the pain, has the brain healed?')],
              [q('Dừng, báo bác sĩ, hết đau hẳn mới quay lại bước đi bộ', 'Stop, tell the doctor, and go back to walking once well'), q('Cơn đau cho biết bước chạy đang quá sức.', 'The pain shows that running was too much.'), true],
              [q('Chạy cố thêm vài vòng cho đầu quen dần với cơn đau', 'Run a few more laps so the head gets used to it'), q('Cơn đau là thứ để tập cho quen, hay là lời báo?', 'Is the pain something to get used to, or a message?')],
              [q('Giấu thầy chuyện nhức đầu và xin đá mười phút cuối', 'Hide it from the coach and play the last ten minutes'), q('Nếu Đạt lại bị va đầu, ai biết đường mà giúp?', 'If Dat is knocked again, who will know how to help?')]
            ], q('Mỗi bước phải không đau mới lên bước sau, vội quá thì dễ bị chấn động lần nữa. Cơ quan y tế Anh còn khuyên tránh môn va chạm ít nhất 3 tuần. Đạt vẫn có thể ra sân cổ vũ cả đội.', 'Each step must be free of symptoms before the next one; rushing makes another concussion more likely. The UK health service also advises no contact sport for at least 3 weeks. Dat can still come and cheer for the team.')),
          {
            id: 'b8br-a3', type: 'open', kind: 'explain',
            prompt: q('Huy đi học lại sau cơn co giật. Mấy bạn đổi chỗ ngồi vì sợ lây, một bạn định đăng video quay Huy lúc lên cơn. Con nói gì với các bạn, làm gì cho Huy?', 'Huy is back at school after a seizure. Some classmates change seats, afraid of catching it, and one wants to post a video of the seizure. What do you say to them, and what do you do for Huy?'),
            points: [
              q('Động kinh không lây, không do ma quỷ, không phải lỗi của Huy.', 'Epilepsy does not spread, is not a curse and is not Huy’s fault.'),
              q('Không đăng video. Xoá đi, vì đó là chuyện riêng của Huy.', 'Do not post the video. Delete it, as it is private to Huy.'),
              q('Ngồi cạnh Huy, chơi như trước, hỏi Huy muốn được giúp thế nào.', 'Sit next to Huy, play as before, and ask how Huy would like to be helped.')
            ],
            model: q('Với các bạn: “Động kinh là do tế bào não phát điện rối lên, không có mầm bệnh nào để lây. Cậu xoá video đi, là cậu thì cậu có muốn ai xem không?” Với Huy, tớ ngồi cạnh và rủ đá cầu như mọi hôm. Tớ hỏi: “Lần sau nếu cậu lên cơn, cậu muốn tớ làm gì?” Chuyện video tớ báo cô.', 'To the others: “In epilepsy the brain cells fire in a jumble. There is no germ to catch. Please delete the video. Would you want people to see one of you?” For Huy, I sit beside him and we play as usual. I ask, “If it happens again, what would you like me to do?” I also tell the teacher about the video.'),
            explain: q('Nhiều người bị động kinh uống thuốc đều thì không còn lên cơn. Điều làm các bạn ấy khổ thêm là bị xa lánh. Biết việc phải làm rồi thì cả lớp bớt sợ.', 'Many people with epilepsy have no more seizures when they take their medicine regularly. Being avoided is what makes life harder. Once the class knows what to do, there is less to fear.')
          }
        ],
        mission: q('Cùng bố mẹ đi một vòng quanh nhà, tìm ba chỗ dễ làm người ta trượt hay vấp mà va đầu, như sàn ướt, thảm trơn, bậc tối. Chọn một chỗ và sửa ngay trong tuần này.', 'Walk round your home with your parents and find three places where someone could slip or trip and hit their head, such as a wet floor, a loose rug or a dark step. Choose one and fix it this week.')
      },
      review: {
        cards: [
          { id: 'b8br-r1', front: q('Trong cơn động kinh, não có chuyện gì? Bệnh có lây không?', 'What happens in the brain in an epileptic seizure? Does it spread?'), back: q('Rất nhiều tế bào não cùng phát điện một lượt nên tín hiệu rối lên. Bệnh không lây, không phải lỗi của ai.', 'A great many brain cells fire at once, so the signals get jumbled. It does not spread and is nobody’s fault.') },
          { id: 'b8br-r2', front: q('Bạn đang co giật, con làm gì và tránh gì?', 'A friend is having a seizure. What do you do, and what do you avoid?'), back: q('Gọi người lớn, xem giờ, dọn vật cứng, lót đầu. Không giữ chặt, không đưa gì vào miệng. Hết giật thì cho nằm nghiêng, ở bên bạn.', 'Call an adult, check the time, clear hard things, cushion the head. Do not hold them down or put anything in the mouth. When it stops, turn them on their side and stay.') },
          { id: 'b8br-r3', front: q('Co giật thế nào thì gọi 115?', 'Which seizures mean calling 115?'), back: q('Quá 5 phút, có cơn nữa, khó thở, bị thương, ở dưới nước, hay là lần đầu. Không rõ đã bao lâu thì cũng gọi.', 'Over 5 minutes, another one follows, hard breathing, an injury, in water, or a first seizure. Also call if nobody knows how long it has lasted.') },
          { id: 'b8br-r4', front: q('Bị va đầu lúc đang chơi thì làm gì?', 'You hit your head while playing. What now?'), back: q('Ngừng chơi cả hôm đó, báo người lớn, đi khám. Nôn nhiều lần, khó gọi dậy, đau tăng dần thì gọi 115. Bác sĩ cho phép mới tập lại từng bước.', 'Stop for the day, tell an adult, get checked. Repeated vomiting, hard to wake or growing pain: call 115. Return step by step once a doctor agrees.') },
          { id: 'b8br-r5', front: q('Parkinson và Alzheimer khác nhau ở đâu?', "How do Parkinson's and Alzheimer's differ?"), back: q('Parkinson mất tế bào làm ra dopamine nên run, cứng, chậm. Alzheimer mất tế bào ở nơi học và nhớ nên hay quên chuyện mới. Cả hai đều cần được chờ đợi và nói năng dịu dàng.', "Parkinson's loses the cells that make dopamine, so people shake and are stiff and slow. Alzheimer's loses cells for learning and memory, so recent events are forgotten. Both need patience and gentle words.") }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
