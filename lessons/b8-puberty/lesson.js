/* Lesson: b8-puberty — Dậy thì: hormone làm cơ thể đổi thế nào, vì sao mỗi bạn một khác, chăm mình và giúp bạn ra sao, khi nào hỏi người lớn hay bác sĩ (KHTN 8, Bài 40). */
/* Mức nội dung: giáo dục sức khoẻ cho 13–14 tuổi, phụ huynh có thể đọc cùng. Không có nội dung tình dục; hình chỉ vẽ người mặc quần áo, lịch, đồ vật, sơ đồ.
 * Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; chỗ nào chỉ xem phần trích thì ghi "trích"):
 * - Não ra tín hiệu, tuyến yên tiết LH và FSH, tuyến sinh dục làm ra estrogen hay testosterone; con gái thường bắt đầu 8–13 tuổi, con trai 9–14; mỗi bạn một nhịp; tâm trạng thất thường: Cleveland Clinic (2024-08-26), https://my.clevelandclinic.org/health/body/puberty .
 *   WHO (2020-10-19): thứ tự thay đổi khá giống nhau, còn thời điểm và tốc độ khác nhau ở từng người, https://www.who.int/news-room/questions-and-answers/item/adolescent-health-and-development .
 *   Cùng khoảng tuổi 8–13 và 9–14: Bệnh viện Nhi Trung ương (trích), https://benhviennhitrunguong.gov.vn/tre-thuong-day-thi-o-do-tuoi-nao-2.html .
 * - Lớn vọt 2 đến 3 năm, lúc nhanh nhất có bạn cao thêm 10 cm hay hơn trong một năm; bàn chân có thể lớn trước nên dễ vụng về; mồ hôi gặp vi khuẩn thì có mùi; tắm mỗi ngày; mộng tinh rồi sẽ thưa dần: Nemours KidsHealth (2023-06, trích dài), https://kidshealth.org/LurieChildrens/en/kids/puberty.html .
 *   Mồ hôi mới ra thường không có mùi: UNICEF ESA (trích), https://www.unicef.org/esa/media/14056/file/Puberty%20A5%20final%20(web-ready).pdf.pdf . Vi khuẩn trên da dùng mồ hôi ấy; thanh quản lớn lên, giọng lên xuống rồi sẽ hết: Raising Children Network (trích), https://raisingchildren.net.au/pre-teens/development/puberty-sexual-development/physical-changes-in-puberty .
 * - Sụn đầu xương khép lại cuối tuổi dậy thì: Mayo Clinic Press (2024-12-06, trích), https://mcpress.mayoclinic.org/parenting/how-do-kids-grow/ . Dậy thì quá sớm thì cao vọt trước rồi ngừng sớm, có thể thấp hơn mức đáng có: Endocrine Society (2022-01-24, trích), https://www.endocrine.org/patient-engagement/endocrine-library/precocious-puberty .
 * - Khám khi dậy thì trước 8 tuổi (con gái), trước 9 tuổi (con trai): Endocrine Society như trên; TS.BS Nguyễn Ngọc Khánh, BV Nhi Trung ương, qua VietNamNet (2022-05-14, trích), https://vietnamnet.vn/day-thi-som-gia-tang-nguy-hiem-khi-cha-me-tu-tiem-thuoc-uc-che-cho-con-2019342.html (cũng cảnh báo tự mua thuốc ức chế dậy thì).
 *   Bắt đầu 8–14 tuổi là bình thường, chưa bắt đầu khi tới 15 thì có thể là muộn: NHS (2026-04-02), https://www.nhs.uk/conditions/early-or-delayed-puberty/ . Nemours lấy mốc 14: https://kidshealth.org/en/teens/puberty.html . Bài lấy mốc sớm hơn, "qua 14 tuổi", để an toàn theo cả hai.
 * - Kinh nguyệt: phần lớn có kinh lần đầu lúc 12–13 tuổi; 2–7 ngày; chu kì 21–45 ngày vẫn bình thường ở tuổi này; đếm từ ngày đầu kì này; khám khi hơn 7 ngày, 1–2 giờ đã phải thay băng, ngừng hơn 3 tháng, 15 tuổi chưa có; chóng mặt thì khám ngay: ACOG (duyệt 2025-11), https://www.acog.org/womens-health/faqs/your-first-period .
 *   Chưa đều trong khoảng 1–2 năm đầu, thay băng 3–5 lần một ngày, tắm hằng ngày, có gì lạ thì kể cha mẹ, thầy cô hoặc gọi 111: tài liệu của Bộ Y tế (QĐ 2885/QĐ-BYT) do CDC Huế đăng (2024-03-15), https://cdc.hue.gov.vn/quy-trinh-chuyen-mon-ky-thuat/cham-soc-suc-khoe-sinh-san-vi-thanh-nien-tuoi-day-thi.html .
 *   Tài liệu này ghi 18 tuổi mới coi là chưa có kinh; ACOG, NHS, UNICEF ghi 15. Bài dạy mốc 15 vì đi khám sớm thì an toàn hơn.
 *   Mỗi miếng băng không quá 6 giờ; vẫn tắm và sinh hoạt như thường; nửa tiếng đẫm một băng, liên tiếp hai băng thì tới ngay cơ sở y tế: BV Hùng Vương (2016-12-06, trích), https://www.bvhungvuong.vn/danh-cho-benh-nhan/ve-sinh-phu-khoa-o-tuoi-teen . Thay mỗi 3–4 giờ, rửa tay trước khi thay, vi khuẩn dễ sinh sôi trong máu kinh: BV ĐH Y Dược TPHCM cơ sở 3 (2024-05-03, trích), https://bvdaihoccoso3.com.vn/ve-sinh-kinh-nguyet-dung-cach/ . ACOG ghi 4–8 giờ; bài lấy khoảng chung là chừng 4 giờ, không quá 6 giờ.
 *   Có kinh ở trường thì hỏi cô giáo hay y tế trường, buộc áo ngang hông để che: NHS (2023-01-05), https://www.nhs.uk/conditions/periods/starting-periods/ . Không trêu, giúp bạn một cách kín đáo: UNICEF Belize (trích), https://www.unicef.org/belize/media/11046/file/UNICEF_MENSTRUATION%20BOOKLET%20Final%20Version.pdf.pdf .
 * - Không viên uống, sữa hay thực phẩm bổ sung nào làm người ta cao thêm: Nemours (2021-01), https://www.nemours.org/kidshealth/parents/articles/grow-taller.html . Hormone tăng trưởng là thuốc tiêm, do bác sĩ nội tiết nhi chỉ định: Vinmec (2024-07-10), https://www.vinmec.com/vie/bai-viet/co-nen-cho-tre-uong-thuoc-tang-chieu-cao-vi . Quảng cáo cao thêm ở tuổi 20–30 là phi lí: GS Tạ Văn Bình, trang BV Bạch Mai (2015-08-24, trích), https://chanthuongvacotsong.bachmai.gov.vn/dung-bien-con-thanh-khong-lo-vi-tu-bo-sung-hormone-cao-lon/ .
 * - Buồn, lo kéo dài thì nói với bác sĩ hay người lớn: Nemours (trích), https://www.nemours.org/kidshealth/parents/articles/understanding-puberty.html .
 * - Tổng đài 111, miễn phí, 24/24, thuộc Cục Bà mẹ và Trẻ em, Bộ Y tế (trích): https://tongdai111.vn/sites/gioi-thieu .
 * Tên và chuyện các bạn, viên "Cao Vượt" trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', PURPLE = '#6d28d9', SKIN = '#f5c9a3', HAIR = '#292524';
  function q(vi, en) { return { vi: vi.replace(/(\d) (tuổi|tuần|tháng|ngày|phút|giờ|cm|năm|miếng)/g, '$1\u00a0$2'), en: en.replace(/(\d) (years|weeks|months|days|minutes|hours|cm|pads)/g, '$1\u00a0$2') }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function cross(x, y, k) { return path('M' + x + ',' + (y - 20 * k) + ' V' + (y + 20 * k) + ' M' + (x - 20 * k) + ',' + y + ' H' + (x + 20 * k), BLUE, 13 * k); }
  function horm(x, y) { return dot(x, y, 6, '#a78bfa', PURPLE, 'hormone'); }
  function drop(x, y, fill, k, cls) { k = k || 1; return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="M' + x + ',' + (y - 11 * k) + ' Q' + (x + 9 * k) + ',' + (y + 2 * k) + ' ' + x + ',' + (y + 7 * k) + ' Q' + (x - 9 * k) + ',' + (y + 2 * k) + ' ' + x + ',' + (y - 11 * k) + ' Z" fill="' + fill + '" stroke="' + LINE + '" stroke-width="1.5"/>'; }

  /* A clothed child from the front; feet at (0,0), leg = length of the legs (body and head sit on top). Trousers keep the length 78 for every leg. */
  function kid(o) {
    var top = -(o.leg || 88), s = '';   // top: waist
    if (o.long) s += shape('M-24,' + (top - 92) + ' V' + (top - 46) + ' H24 V' + (top - 92) + ' Z', HAIR);
    if (o.skirt) s += shape('M-9,' + (top + 44) + ' H-1 V-6 H-9 Z M1,' + (top + 44) + ' H9 V-6 H1 Z', SKIN);
    else s += shape('M-15,' + top + ' H-1 V-6 H-13 Z M15,' + top + ' H1 V-6 H13 Z', SKIN) + shape('M-18,' + top + ' H18 L16,' + (top + 78) + ' H1 L0,' + (top + 18) + ' L-1,' + (top + 78) + ' H-16 Z', '#475569', 'trousers');
    s += shape('M-19,0 Q-18,-10 -8,-9 H-1 V0 Z M19,0 Q18,-10 8,-9 H1 V0 Z', '#e2e8f0');
    s += path('M-22,' + (top - 52) + ' L-31,' + (top - 4) + ' M22,' + (top - 52) + ' L31,' + (top - 4), LINE, 13, ' stroke-linecap="round"') + path('M-22,' + (top - 52) + ' L-31,' + (top - 4) + ' M22,' + (top - 52) + ' L31,' + (top - 4), SKIN, 9, ' stroke-linecap="round"');
    s += shape('M-12,' + (top - 64) + ' H12 L31,' + (top - 54) + ' L27,' + (top - 34) + ' L20,' + (top - 38) + ' V' + (top + 2) + ' H-20 V' + (top - 38) + ' L-27,' + (top - 34) + ' L-31,' + (top - 54) + ' Z', o.shirt || '#93c5fd');
    if (o.skirt) s += shape('M-20,' + top + ' H20 L29,' + (top + 50) + ' H-29 Z', '#1e3a8a');
    s += dot(0, top - 86, 21, SKIN) + shape('M-22,' + (top - 86) + ' Q-24,' + (top - 111) + ' 0,' + (top - 111) + ' Q24,' + (top - 111) + ' 22,' + (top - 86) + ' Q10,' + (top - 100) + ' -22,' + (top - 86) + ' Z', HAIR);
    return s + dot(-7, top - 84, 2, INK, INK) + dot(7, top - 84, 2, INK, INK) + path('M-7,' + (top - 74) + ' Q0,' + (top - 69) + ' 7,' + (top - 74), INK, 2.5);
  }
  function face(x, y, mood) {
    var m = { happy: 'M-13,9 Q0,24 13,9', cross: 'M-12,16 H12', sad: 'M-12,18 Q0,6 12,18' }[mood];
    return put(x, y, 1, dot(0, 0, 32, SKIN) + shape('M-33,0 Q-36,-38 0,-37 Q36,-38 33,0 Q14,-22 -33,0 Z', HAIR) + dot(-11, 1, 3, INK, INK) + dot(11, 1, 3, INK, INK) + path(m, INK, 3.5, ' stroke-linecap="round"') + (mood === 'cross' ? path('M-18,-10 L-6,-5 M18,-10 L6,-5', INK, 3.5) : '') + (mood === 'sad' ? drop(-15, 14, '#38bdf8', 0.7) : ''));
  }
  /* A pad: long rounded shape with two wings. full: soaked. */
  function pad(x, y, full) { return put(x, y, 1, shape('M-32,-12 Q-32,0 -32,12 H32 V-12 Z', '#fbcfe8') + '<rect x="-18" y="-40" width="36" height="80" rx="17" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + (full ? '<rect x="-12" y="-33" width="24" height="66" rx="12" fill="#dc2626"/>' : path('M-9,-24 V24 M9,-24 V24', '#cbd5e1', 2))); }
  /* A clock with one hand at 12 and a sector of h hours. */
  function clock(x, y, r, h) { var p = S.onCircle(x, y, r - 5, h * 30); return dot(x, y, r, '#ffffff') + '<path class="sector" data-hours="' + h + '" d="M' + x + ',' + y + ' V' + (y - r + 5) + ' A' + (r - 5) + ',' + (r - 5) + ' 0 0 1 ' + p.x + ',' + p.y + ' Z" fill="#fde68a" stroke="' + LINE + '" stroke-width="2.5"/>'; }
  /* A small month page, 7 columns; the first k days carry a drop. */
  function month(x, y, k, rows) { var s = '<rect x="' + (x - 6) + '" y="' + (y - 18) + '" width="' + 124 + '" height="' + (22 + 20 * rows) + '" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect x="' + (x - 6) + '" y="' + (y - 18) + '" width="124" height="12" rx="5" fill="' + BLUE + '"/>', i; for (i = 0; i < 7 * rows; i++) s += '<rect x="' + (x + 16 * (i % 7)) + '" y="' + (y + 20 * Math.floor(i / 7)) + '" width="13" height="16" rx="2" fill="' + (i < k ? '#fecaca' : '#f1f5f9') + '"/>' + (i < k ? drop(x + 6.5 + 16 * (i % 7), y + 9.5 + 20 * Math.floor(i / 7), '#dc2626', 0.6, 'red') : ''); return s; }
  function shoe(x, y, k) { return put(x, y, k, shape('M0,0 V-34 Q14,-40 26,-34 Q34,-18 62,-14 Q74,-10 72,0 Z', '#93c5fd', 'shoe') + path('M0,-6 H72 M30,-26 L22,-18 M40,-20 L32,-12', LINE, 2.5)); }

  var figHook = card(put(110, 226, 1, kid({ leg: 86 })) + put(290, 226, 1, kid({ leg: 104 })) + path('M20,227 H380', LINE, 3) + path('M150,29 H252', '#94a3b8', 2, ' stroke-dasharray="6 5"') + lab(110, 258, 'tháng 6', 'June') + lab(290, 258, 'tháng 9', 'September'), 292);
  var head = shape('M60,188 V160 Q24,140 26,88 Q30,22 98,20 Q160,22 164,82 L178,112 L164,118 V142 Q162,158 140,156 H128 V188 Z', SKIN) + shape('M46,88 Q40,42 92,38 Q144,38 146,76 Q142,98 112,98 Q106,110 92,104 Q60,114 46,88 Z', '#f9a8d4') + path('M62,62 Q78,52 88,66 M100,54 Q116,52 120,68 M66,88 Q84,78 100,86', '#be185d', 3);
  var figBrain = card(head + dot(110, 112, 8, '#a78bfa', PURPLE, 'pituitary') + path('M140,60 L222,44', LINE, 2) + lab(230, 51, 'não', 'brain', RED, 'start') + path('M118,113 L222,134', LINE, 2) + lab(230, 141, 'tuyến yên', 'pituitary', PURPLE, 'start'), 204);
  function vessel(x1, x2, y) { return path('M' + x1 + ',' + y + ' H' + x2, '#dc2626', 34) + path('M' + x1 + ',' + y + ' H' + x2, '#fecaca', 28); }
  var figBlood = card(vessel(100, 290, 66) + dot(76, 66, 34, '#ddd6fe', PURPLE) + dot(304, 66, 40, '#fde68a') + [128, 158, 190, 222, 250].map(function (x, i) { return horm(x, 66 + (i % 2 ? 6 : -6)); }).join('') + lab(76, 134, 'tuyến yên', 'pituitary', PURPLE) + lab(290, 134, 'tuyến sinh dục', 'sex glands'), 170);
  function bone(x, y, k) { return put(x, y, k, shape('M-9,-52 Q-24,-56 -20,-72 Q-8,-82 0,-72 Q8,-82 20,-72 Q24,-56 9,-52 V52 Q24,56 20,72 Q8,82 0,72 Q-8,82 -20,72 Q-24,56 -9,52 Z', '#fef9c3')); }
  var figSpread = card(put(200, 226, 1, kid({ leg: 88 })) + [[164, 120, 136, 96], [164, 152, 122, 164], [238, 132, 268, 132]].map(function (p) { return S.arrow(p[0], p[1], p[2], p[3], PURPLE, 4); }).join('') + horm(189, 100) + horm(200, 114) + horm(211, 100) + horm(200, 86) +
    put(112, 62, 0.62, bone(0, 0, 1)) + drop(84, 176, '#38bdf8', 1.8) + put(318, 118, 0.85, face(0, 0, 'happy')) + lab(84, 226, 'mồ hôi', 'sweat', BLUE) + lab(52, 70, 'xương', 'bone', INK) + lab(318, 186, 'cảm xúc', 'feelings'), 262);
  var figBone = card(shoe(40, 122, 1) + shoe(238, 122, 1.4) + path('M20,123 H380', LINE, 3) + S.arrow(142, 92, 212, 92, GREEN) + lab(76, 154, 'đầu năm', 'January') + lab(288, 154, 'cuối năm', 'December'), 190);
  function boneEnd(x, open) { return put(x, 16, 1, shape('M-20,130 V74 Q-46,66 -44,44 Q-40,10 -14,16 Q0,24 14,16 Q40,10 44,44 Q46,66 20,74 V130 Z', '#fef9c3') + (open ? '<path class="plate" d="M-40,54 Q0,72 40,54 L36,66 Q0,84 -36,66 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' : path('M-30,66 Q0,76 30,66', '#ca8a04', 2.5, ' class="closed"'))); }
  var figPlate = card(boneEnd(104, true) + boneEnd(300, false) + lab(104, 180, 'sụn còn mở', 'plate open', BLUE) + lab(300, 180, 'sụn đã khép', 'plate closed'), 216);
  function shirt(x, y, k, wet) { return put(x, y, k, shape('M-22,-50 Q0,-36 22,-50 L62,-30 L50,2 L34,-6 V56 H-34 V-6 L-50,2 L-62,-30 Z', '#bae6fd') + (wet ? '<ellipse cx="-34" cy="2" rx="12" ry="17" fill="#0284c7"/><ellipse cx="34" cy="2" rx="12" ry="17" fill="#0284c7"/>' : '')); }
  function germ(x, y, a) { return '<rect class="germ" transform="rotate(' + a + ' ' + x + ' ' + y + ')" x="' + (x - 11) + '" y="' + (y - 5) + '" width="22" height="10" rx="5" fill="#86efac" stroke="' + GREEN + '" stroke-width="2"/>'; }
  var figSweat = card(shirt(100, 68, 1, true) + path('M146,72 L234,44 M146,82 L234,104', LINE, 2) + dot(286, 74, 56, '#fff7ed') + [[262, 54], [304, 48], [284, 98]].map(function (p) { return drop(p[0], p[1], '#38bdf8', 1.2); }).join('') + germ(284, 70, 20) + germ(316, 82, -40) + germ(254, 84, 60) + lab(100, 160, 'mồ hôi', 'sweat', BLUE) + lab(286, 160, 'vi khuẩn', 'bacteria', GREEN), 196);
  var figMood = card(face(74, 62, 'happy') + face(200, 62, 'cross') + face(326, 62, 'sad') + lab(74, 130, 'vui', 'happy') + lab(200, 130, 'cáu', 'cross') + lab(326, 130, 'buồn', 'sad'), 166);
  /* Age axis: 1 year = 28 px, age 5 at x = 60. */
  function ax(a) { return 60 + 28 * (a - 5); }
  var figAges = card(path('M40,34 H376', LINE, 3) + '<rect class="girl" x="' + ax(8) + '" y="48" width="' + (ax(13) - ax(8)) + '" height="24" rx="6" fill="#f9a8d4" stroke="' + LINE + '" stroke-width="2"/><rect class="boy" x="' + ax(9) + '" y="112" width="' + (ax(14) - ax(9)) + '" height="24" rx="6" fill="#7dd3fc" stroke="' + LINE + '" stroke-width="2"/>' +
    [8, 9, 13, 14].map(function (a) { return path('M' + ax(a) + ',28 V40', LINE, 3); }).join('') + same(ax(8) - 4, 22, '8') + same(ax(9) + 4, 22, '9') + same(ax(13) - 6, 22, '13') + same(ax(14) + 8, 22, '14') + lab(128, 66, 'con gái', 'girls', RED, 'end') + lab(128, 130, 'con trai', 'boys', BLUE, 'end'), 168);

  var figPeriod = card(month(34, 44, 5, 4) + drop(222, 84, '#dc2626', 2.6) + lab(262, 88, '2–7 ngày', '2–7 days', RED, 'start'), 154);
  function strip(y, n) { var s = ''; for (var i = 0; i <= n; i++) s += '<rect class="' + (i === 0 || i === n ? 'start' : 'plain') + '" x="' + (22 + 8.4 * i).toFixed(1) + '" y="' + y + '" width="7" height="24" rx="2" fill="' + (i === 0 || i === n ? '#dc2626' : '#e2e8f0') + '" stroke="#94a3b8" stroke-width="1"/>'; return '<g class="cycle" data-days="' + n + '">' + s + '</g>'; }
  var figIrregular = card(strip(24, 26) + strip(66, 42) + strip(108, 32), 156);
  var tap = path('M-34,-26 H6 Q22,-26 22,-6', LINE, 15, ' stroke-linecap="round"') + path('M-34,-26 H6 Q22,-26 22,-6', '#cbd5e1', 10, ' stroke-linecap="round"') + drop(22, 20, '#38bdf8', 1.1) + path('M-6,46 Q22,32 50,46', LINE, 17, ' stroke-linecap="round"') + path('M-6,46 Q22,32 50,46', SKIN, 12, ' stroke-linecap="round"');
  var figPad = card(pad(66, 66) + clock(200, 66, 42, 4) + put(320, 62, 1, tap) + lab(200, 144, '4 giờ', '4 hours'), 180);
  var figBag = card(shape('M44,60 Q44,28 100,28 Q156,28 156,60 V148 H44 Z', '#60a5fa') + path('M82,28 Q82,10 100,10 Q118,10 118,28', LINE, 5) + shape('M62,92 H138 V136 H62 Z', '#bfdbfe') + S.arrow(236, 84, 176, 84, GREEN) + pad(284, 60) + shape('M326,34 H386 L382,60 Q364,64 360,86 H352 Q348,64 330,60 Z', '#ffffff') + shirt(316, 130, 0.42, false), 172);
  var figNight = card('<rect x="22" y="18" width="92" height="78" rx="6" fill="#1e3a8a" stroke="' + LINE + '" stroke-width="3"/><path d="M76,30 Q50,38 58,62 Q68,80 90,70 Q66,66 76,30 Z" fill="#fde047"/>' + shape('M150,70 H164 V150 H150 Z M362,96 H376 V150 H362 Z M164,112 H362 V136 H164 Z', '#a16207') + shape('M168,92 H214 V112 H168 Z', '#ffffff') + dot(200, 82, 17, SKIN) + shape('M183,80 Q184,62 202,64 Q218,66 217,80 Q204,72 183,80 Z', HAIR) + path('M194,86 h5 M205,86 h5', INK, 2.5) + shape('M216,112 Q218,82 250,86 H350 Q362,90 362,112 Z', '#93c5fd'), 168);
  var figDaily = card(path('M34,24 H70 Q86,24 86,40', LINE, 6) + shape('M66,42 H106 L112,54 H60 Z', '#cbd5e1') + [[68, 76], [86, 82], [104, 76], [74, 100], [98, 102]].map(function (p) { return drop(p[0], p[1], '#38bdf8', 0.9); }).join('') + shirt(204, 68, 0.8, false) + '<path d="M326,28 Q292,38 302,74 Q316,100 346,84 Q314,78 326,28 Z" fill="#fbbf24" stroke="' + LINE + '" stroke-width="2.5"/>' + lab(84, 146, 'tắm', 'wash', BLUE) + lab(204, 146, 'áo sạch', 'clean top') + lab(326, 146, 'ngủ đủ', 'sleep'), 182);
  var figEarlyLate = card(path('M40,86 H370', LINE, 3) + '<rect class="usual" x="' + ax(8) + '" y="68" width="' + (ax(14) - ax(8)) + '" height="36" rx="8" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>' + cross(88, 50, 1) + cross(354, 50, 1) + same(ax(8), 134, '8') + same(ax(14), 134, '14') + lab(ax(11), 32, 'thường gặp', 'usual', GREEN) + lab(ax(11), 134, 'tuổi', 'age'), 172);
  var swirl = path('M0,0 q8,-10 16,0 q4,18 -16,20 q-26,-2 -26,-24 q2,-28 32,-28 q34,4 32,36 q-4,30 -36,32', PURPLE, 5, ' stroke-linecap="round"');
  var figSigns = card(month(12, 38, 9, 3) + pad(186, 62, true) + clock(238, 62, 24, 2) + put(330, 68, 1, swirl) + lab(68, 140, '> 7 ngày', '> 7 days', RED) + lab(204, 140, '1–2 giờ', '1–2 hours', RED) + lab(326, 140, 'chóng mặt', 'dizzy', RED), 176);

  function twoKids(a, b) { return put(110, 236, 0.86, kid({ leg: 92, skirt: true, long: true, shirt: '#ffffff' })) + put(290, 236, 0.86, kid({ leg: 92, shirt: '#ffffff' })) + same(48, 160, a, BLUE, 26) + same(352, 160, b, BLUE, 26); }
  var figSignal = card(dot(200, 32, 20, '#ddd6fe', PURPLE) + horm(150, 38) + horm(172, 34) + dot(140, 52, 6, '#fdba74', '#c2410c', 'second') + horm(250, 38) + horm(228, 34) + dot(260, 52, 6, '#fdba74', '#c2410c', 'second') + twoKids('A', 'B'), 246);
  function page(x, day) { return '<rect x="' + (x - 70) + '" y="24" width="140" height="112" rx="10" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><rect x="' + (x - 70) + '" y="24" width="140" height="20" rx="8" fill="' + BLUE + '"/>' + same(x, 88, day, INK, 34) + drop(x, 114, '#dc2626', 1.2); }
  var figCount = card(page(100, '3/3') + page(300, '10/4') + S.arrow(180, 82, 220, 82, LINE), 156);
  var figSummary = card(put(34, 8, 0.62, head) + dot(102, 77, 6, '#a78bfa', PURPLE) + S.arrow(152, 66, 196, 66, PURPLE) + horm(162, 44) + horm(182, 48) + put(238, 138, 0.6, kid({ leg: 92, skirt: true, long: true, shirt: '#ffffff' })) + put(310, 138, 0.6, kid({ leg: 104, shirt: '#ffffff' })) + path('M20,152 H380', '#94a3b8', 2) + pad(70, 206) + clock(134, 206, 28, 4) + shirt(244, 204, 0.62, false) + cross(338, 206, 1.4) + lab(100, 276, 'thay đúng giờ', 'change in time') + lab(244, 276, 'sạch', 'clean') + lab(338, 276, 'hỏi', 'ask', BLUE), 312);

  var altPlate = q('Hai đầu xương. Bên trái có một lớp sụn màu xanh. Bên phải không còn lớp sụn ấy.', 'Two bone ends. The left one has a blue layer of cartilage. The right one no longer has it.');
  var altAges = q('Thang tuổi. Thanh của con gái từ 8 tới 13 tuổi, thanh của con trai từ 9 tới 14 tuổi.', 'An age scale. The girls’ bar goes from 8 to 13, the boys’ bar from 9 to 14.');
  var altBlood = q('Tuyến yên thả các hạt hormone vào mạch máu. Mạch máu dẫn tới tuyến sinh dục.', 'The pituitary releases dots of hormone into a blood vessel, which leads to the sex glands.');
  var altPad = q('Miếng băng vệ sinh, đồng hồ tô 4 giờ và đôi tay dưới vòi nước.', 'A pad, a clock with 4 hours shaded and hands under a tap.');
  var altEarly = q('Thang tuổi, đoạn thường gặp từ 8 tới 14. Dấu cộng y tế ở phía trước 8 và phía sau 14.', 'An age scale with the usual stretch from 8 to 14. Medical crosses stand before 8 and after 14.');
  var altSweat = q('Áo ướt ở nách. Hình phóng to: các giọt mồ hôi và vi khuẩn nằm cạnh nhau.', 'A shirt wet under the arms. Close up: drops of sweat next to bacteria.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-puberty',
    version: 1,
    minutes: 30,
    summary: q('Vì sao tới tuổi dậy thì cơ thể và cảm xúc đổi nhanh, vì sao mỗi bạn một khác, và khi nào nên hỏi người lớn hay bác sĩ?', 'Why do body and feelings change so fast at puberty, why does everyone differ, and when should you ask an adult or a doctor?'),
    terms: [q('dậy thì', 'puberty'), q('hormone', 'hormone'), q('tuyến yên', 'pituitary gland'), q('tuyến sinh dục', 'sex glands'), q('sụn tăng trưởng', 'growth plate'), q('kinh nguyệt', 'period'), q('chu kì kinh', 'menstrual cycle'), q('băng vệ sinh', 'sanitary pad')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TRUNG TÂM KIỂM SOÁT BỆNH TẬT THÀNH PHỐ HỒ CHÍ MINH', verified: '2026-12-26', title: q('Cơ thể tớ thay đổi rồi! Hiểu về tuổi dậy thì', 'My body is changing! Understanding puberty (Vietnamese)'), url: 'https://www.youtube.com/watch?v=dg6LiVO6M8w' },
      { kind: 'video', lang: 'vi', source: 'Cục Dân số, Bộ Y tế', verified: '2026-12-26', title: q('Tuổi dậy thì: Làm thế nào khi kinh nguyệt đến lần đầu?', 'What to do when the first period comes (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xt6AHl1K0Zk' },
      { kind: 'video', lang: 'en', source: 'Nemours KidsHealth', verified: '2026-12-26', title: q('Hệ nội tiết làm việc thế nào (tiếng Anh)', 'How the Endocrine System Works'), url: 'https://www.youtube.com/watch?v=HXPCQBD_WGI' }
    ],
    steps: {
      hook: {
        scenario: q('Đầu hè, quần của Khoa còn chấm gót. Tới khai giảng, quần đã hở mắt cá. Áo mặc nửa ngày có mùi. Chuyện nhỏ cũng làm Khoa phát cáu. Mẹ bảo: “Con dậy thì rồi.”', 'In early summer Khoa’s trousers still touched his heels. By the first day of school his ankles show. His shirt smells after half a day. Small things make him cross. Mum says, “You have started puberty.”'),
        prompt: q('Xương, da và cảm xúc cùng đổi một lúc. Theo con, tín hiệu đầu tiên phát ra từ đâu?', 'Bones, skin and feelings all change at once. Where do you think the first signal comes from?'),
        figure: { svg: figHook, alt: q('Khoa hồi tháng 6 mặc quần dài tới gót. Tháng 9, Khoa cao hơn, vẫn chiếc quần ấy nhưng hở mắt cá.', 'Khoa in June in trousers down to his heels. In September he is taller, and the same trousers show his ankles.') },
        options: [
          { text: q('Từ xương, vì chân dài ra trước', 'From the bones, as the legs grow first') },
          { text: q('Từ một vùng nhỏ trong não', 'From a small area inside the brain') },
          { text: q('Từ dạ dày, vì mùa hè ăn nhiều', 'From the stomach, after a summer of eating') }
        ],
        answer: 1,
        reveal: q('Từ não. Một vùng nhỏ trong não phát tín hiệu trước, rồi các tuyến mới làm ra hormone. Khoa không ăn gì đặc biệt, cũng không làm gì sai. Bạn nào rồi cũng tới lúc ấy, chỉ là sớm muộn khác nhau. Vậy tín hiệu đi thế nào mà cả người cùng đổi?', 'From the brain. A small area in the brain sends a signal first, and then glands make hormones. Khoa ate nothing special and did nothing wrong. Everyone gets there, some sooner, some later. So how does that signal change the whole body?')
      },
      explore: {
        intro: q('Con chọn một câu, đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu. Tên và chuyện là giả sử.', 'Pick a case, guess first, then see the result. Only the first guess of each case counts. Names and stories are made up.'),
        widget: 'b8-puberty/puberty-lab',
        tasks: [
          { id: 'b8pu-t1', auto: true, text: q('Mở Cái gì đang đổi? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is changing? Get 4 cases right on the first guess.') },
          { id: 'b8pu-t2', auto: true, text: q('Mở Lúc này làm gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What now? Get 4 cases right on the first guess.') },
          { id: 'b8pu-t3', auto: false, text: q('Nghĩ tới một người lớn mà con thấy dễ nói chuyện nhất. Nghĩ xong thì đánh dấu, không cần viết tên.', 'Think of the adult you find easiest to talk to. Tick when you have one in mind. No need to write the name.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao cả người cùng đổi', 'Why the whole body changes'),
            items: [
              { svg: figBrain, alt: q('Đầu người nhìn nghiêng, bên trong có não. Tuyến yên nhỏ như hạt đậu nằm dưới não.', 'A head from the side with the brain inside. The pituitary, small as a pea, sits under the brain.'), text: q('Một vùng nhỏ trong não phát tín hiệu. Tuyến yên nằm ngay dưới não nhận được và tiết ra hormone.', 'A small area in the brain sends a signal. The pituitary, just under the brain, picks it up and releases hormones.') },
              { svg: figBlood, alt: altBlood, text: q('Hormone theo máu tới tuyến sinh dục. Ở con gái là hai buồng trứng, ở con trai là hai tinh hoàn.', 'The hormones travel in blood to the sex glands: two ovaries in girls, two testes in boys.') },
              { svg: figSpread, alt: q('Một bạn nhỏ, các hạt hormone ở giữa người và ba mũi tên chỉ tới xương, mồ hôi và cảm xúc.', 'A child with dots of hormone in the middle and three arrows to bone, sweat and feelings.'), text: q('Tuyến sinh dục làm ra hormone của mình rồi thả vào máu. Máu đưa hormone đi khắp người.', 'The sex glands make hormones of their own and release them into blood, which carries them all over the body.') }
            ]
          },
          {
            type: 'chain',
            title: q('Từng chỗ đổi ra sao', 'How each part changes'),
            items: [
              { svg: figBone, alt: q('Một chiếc giày nhỏ đầu năm và một chiếc giày to hơn cuối năm.', 'A small shoe in January and a larger shoe in December.'), text: q('Xương dài nhanh, có bạn cao thêm chừng 10 cm một năm. Bàn chân hay lớn trước nên con dễ vấp.', 'Bones lengthen fast. Some teens gain about 10 cm in a year. Feet often grow first, so you may trip.') },
              { svg: figPlate, alt: altPlate, text: q('Gần đầu xương có lớp sụn, nhờ nó mà xương dài ra. Cuối tuổi dậy thì, lớp sụn khép lại và con ngừng cao.', 'Near the end of a bone, a layer of cartilage makes it longer. Late in puberty it closes and you stop getting taller.') },
              { svg: figSweat, alt: altSweat, text: q('Tuyến mồ hôi ở nách làm việc mạnh hơn. Vi khuẩn sống trên da gặp mồ hôi thì sinh ra mùi.', 'Sweat glands under the arms work harder. When bacteria on the skin meet that sweat, a smell appears.') },
              { svg: figMood, alt: q('Ba khuôn mặt của một bạn: vui, cáu và buồn.', 'Three faces of one child: happy, cross and sad.'), text: q('Hormone tăng, não cũng còn đang lớn. Con có thể vui đó rồi cáu đó, dễ tủi thân hơn trước.', 'Hormones rise and the brain is still growing too. You may swing from happy to cross and feel hurt more easily.') },
              { svg: figAges, alt: altAges, text: q('Con gái thường bắt đầu lúc 8 đến 13 tuổi, con trai 9 đến 14 tuổi. Sớm muộn trong khoảng ấy đều bình thường.', 'Girls usually start between 8 and 13, boys between 9 and 14. Early or late within that range is normal.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bạn cùng tuổi đã đổi mà mình chưa là có bệnh? Không hẳn. Mỗi người một nhịp, thường giống bố mẹ hay anh chị trong nhà.', 'Friends your age have changed and you have not, so you are ill? Not likely. Everyone has their own pace, often like others in the family.') },
          { type: 'check', question: mc('b8pu-c1', 'what-if',
            q('Giả sử tuyến sinh dục của An hoàn toàn khoẻ mạnh, nhưng não chưa phát tín hiệu nào. Lúc này cơ thể An thế nào?', 'Suppose An’s sex glands are perfectly healthy, but the brain has not sent any signal yet. What is An’s body like now?'), [
              [q('Đã dậy thì, vì tuyến sinh dục tự biết lúc nào bắt đầu', 'In puberty, as the sex glands know by themselves when to start'), q('Con lần lại đường đi của hormone. Tuyến sinh dục đứng thứ mấy?', 'Trace the path of the hormones again. Where do the sex glands come in?')],
              [q('Đã dậy thì, miễn là An ăn khoẻ và tập thể thao đều', 'In puberty, as long as An eats well and does sport'), q('Ăn và tập giúp cơ thể khoẻ. Nhưng chúng có thay được tín hiệu không?', 'Food and sport keep a body healthy. Can they stand in for the signal?')],
              [q('Chưa dậy thì, vì tuyến sinh dục chưa nhận được lệnh', 'Not in puberty yet, as the sex glands have had no order'), q('Tuyến khoẻ mà không có lệnh thì vẫn chờ.', 'A healthy gland with no order just waits.'), true],
              [q('Chỉ có cảm xúc là đổi, còn xương với da thì chưa', 'Only the feelings have changed, not the bones and skin'), q('Cảm xúc đổi cũng nhờ thứ gì đang tăng lên trong máu?', 'What has to rise in the blood for feelings to change as well?')]
            ], q('Mọi thứ bắt đầu từ não. Vì vậy khi một bạn dậy thì quá sớm hay quá muộn, bác sĩ có thể thử máu đo hormone, xem trục trặc nằm ở đâu.', 'It all begins in the brain. That is why, if someone starts far too early or too late, doctors may measure hormones in the blood to find where the trouble is.')) },
          {
            type: 'chain',
            title: q('Khi có kinh', 'When periods start'),
            items: [
              { svg: figPeriod, alt: q('Tờ lịch có năm ngày đầu mang giọt máu.', 'A month page with a drop on the first five days.'), text: q('Con gái thường có kinh lần đầu lúc 12, 13 tuổi. Mỗi kì ra máu 2 đến 7 ngày. Đó không phải vết thương.', 'Girls often have their first period at 12 or 13. Bleeding lasts 2 to 7 days. It is not an injury.') },
              { svg: figIrregular, alt: q('Ba chu kì liền nhau dài ngắn khác nhau.', 'Three cycles in a row, all of different lengths.'), text: q('Một, hai năm đầu, kinh có thể chưa đều. Con ghi ngày đầu của mỗi kì vào lịch để theo dõi.', 'In the first year or two, periods may be irregular. Mark the first day of each one on a calendar.') },
              { svg: figPad, alt: altPad, text: q('Thay băng vệ sinh chừng 4 giờ một lần, đừng để quá 6 giờ. Rửa tay trước và sau khi thay.', 'Change your pad about every 4 hours, and never go past 6. Wash your hands before and after.') },
              { svg: figBag, alt: q('Chiếc cặp, bên cạnh là băng vệ sinh, quần lót sạch và áo khoác.', 'A school bag, and beside it a pad, clean underwear and a jacket.'), text: q('Trong cặp để sẵn băng và quần lót sạch. Ở trường bất ngờ có kinh thì con báo cô giáo hay phòng y tế.', 'Keep a pad and clean underwear in your bag. If it starts at school, tell a teacher or the school nurse.') }
            ]
          },
          {
            type: 'chain',
            title: q('Mỗi ngày, và lúc cần đi khám', 'Every day, and when to see a doctor'),
            items: [
              { svg: figNight, alt: q('Một bạn nằm ngủ, đắp chăn, ngoài cửa sổ có trăng.', 'A child asleep under a blanket, with the moon in the window.'), text: q('Con trai ngủ dậy có khi thấy quần ướt, gọi là mộng tinh, chuyện này bình thường và rồi sẽ thưa dần.', 'Boys may wake with damp pants, called a wet dream, which is normal and happens less often with time.') },
              { svg: figDaily, alt: q('Vòi hoa sen, chiếc áo sạch và mặt trăng.', 'A shower, a clean top and the moon.'), text: q('Mỗi ngày con tắm, thay áo và đồ lót, ngủ đủ giấc. Tập thể thao xong thì tắm hoặc lau người.', 'Every day, wash, change your top and underwear, and get enough sleep. After sport, shower or wipe down.') },
              { svg: figEarlyLate, alt: altEarly, text: q('Con gái dậy thì trước 8 tuổi, con trai trước 9 tuổi, hoặc qua 14 tuổi chưa thấy gì đổi thì nên đi khám.', 'Girls starting before 8, boys before 9, or no change at all after 14: it is time to see a doctor.') },
              { svg: figSigns, alt: q('Tờ lịch có chín ngày ra máu, miếng băng đẫm cạnh đồng hồ, vòng xoáy chỉ chóng mặt.', 'A month page with nine days of bleeding, a soaked pad beside a clock, and a swirl for dizziness.'), text: q('Kinh kéo dài hơn 7 ngày, hay cứ 1 đến 2 giờ đã đẫm băng thì đi khám. Chóng mặt thì đi ngay.', 'If bleeding lasts over 7 days, or a pad is soaked every 1 to 2 hours, see a doctor. If dizzy too, go at once.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Đừng tự uống viên “tăng chiều cao” hay thuốc “chặn dậy thì” mua trên mạng. Lo về chiều cao hay tuổi dậy thì, con nhờ bố mẹ đưa đi khám.', 'Never take “grow taller” pills or “stop puberty” drugs bought online. Worried about height or timing? Ask your parents to take you to a doctor.') },
          { type: 'callout', kind: 'myth', text: q('Đang có kinh thì phải kiêng tắm, kiêng vận động? Không. Con vẫn tắm hằng ngày, vẫn đi học, chơi thể thao vừa sức.', 'No washing or exercise during a period? Not so. Wash every day, go to school and play sport as you feel able.') },
          { type: 'callout', kind: 'real', text: q('Cơ thể con là của con. Ai chạm, chụp ảnh hay trêu làm con khó chịu, con kể người lớn mình tin, hoặc gọi 111, miễn phí cả ngày đêm.', 'Your body is yours. If touching, photos or teasing upset you, tell an adult you trust, or in Vietnam call 111, free day and night.') },
          { type: 'check', question: mc('b8pu-c2', 'explain',
            q('Tan giờ thể dục, Sơn không tắm mà xịt thật nhiều nước hoa lên áo. Một tiếng sau, áo có mùi còn nồng hơn. Vì sao?', 'After PE, Son skips the shower and sprays a lot of perfume on his shirt. An hour later the shirt smells even stronger. Why?'), [
              [q('Vì mồ hôi và vi khuẩn vẫn còn nguyên trên da và áo', 'Because the sweat and bacteria are still on his skin and shirt'), q('Nước hoa chỉ thêm một mùi nữa.', 'Perfume only adds one more smell.'), true],
              [q('Vì nước hoa làm cho tuyến mồ hôi của Sơn to thêm ra', 'Because perfume makes Son’s sweat glands grow bigger'), q('Thứ gì làm tuyến mồ hôi hoạt động mạnh ở tuổi này?', 'What makes sweat glands busier at this age?')],
              [q('Vì Sơn bị bệnh ở da, người khoẻ thì không có mùi', 'Because Son has a skin disease; healthy people never smell'), q('Con nghĩ tới cả đội bóng sau trận đấu xem.', 'Think of a whole football team after a match.')],
              [q('Vì mồ hôi vừa mới ra khỏi da đã có mùi rất nồng', 'Because sweat already smells strong as it leaves the skin'), q('Nếu vậy thì sao lúc mới đổ mồ hôi chưa ai thấy mùi?', 'Then why does nobody notice a smell when the sweat is fresh?')]
            ], q('Tắm và thay áo mới lấy được mồ hôi cùng vi khuẩn đi. Chưa tắm được thì con lau người, thay áo sạch. Lăn khử mùi thì dùng khi da đã sạch. Bạn nào có mùi, con nói riêng thật nhẹ, đừng nói trước lớp.', 'Washing and a clean shirt take away the sweat and the bacteria. No shower? Wipe down and change your shirt. Deodorant goes on clean skin. If a friend smells, say it kindly and in private, not in front of the class.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Phía trên: não gửi hormone tới hai bạn học sinh. Phía dưới: thay băng đúng giờ, áo sạch, dấu cộng y tế chỉ việc đi hỏi.', 'Above: the brain sends hormones to two students. Below: changing pads in time, a clean top, and a medical cross for asking.') },
        keyPoints: [
          { svg: figBlood, alt: altBlood, text: q('Não ra tín hiệu, hormone theo máu làm cả người đổi.', 'The brain signals, and hormones in blood change the whole body.') },
          { svg: figPlate, alt: altPlate, text: q('Xương dài nhờ lớp sụn. Sụn khép thì ngừng cao.', 'Cartilage makes bones longer. Once it closes, growth stops.') },
          { svg: figAges, alt: altAges, text: q('Mỗi bạn bắt đầu một lúc, không ai giống ai.', 'Everyone starts at their own time.') },
          { svg: figSweat, alt: altSweat, text: q('Tắm và thay áo mỗi ngày để bớt mùi.', 'Wash and change your top daily to smell less.') },
          { svg: figPad, alt: altPad, text: q('Thay băng chừng 4 giờ một lần, rửa tay.', 'Change pads about every 4 hours and wash your hands.') },
          { svg: figEarlyLate, alt: altEarly, text: q('Quá sớm, quá muộn hay thấy lạ thì đi khám.', 'Too early, too late or something odd: see a doctor.') }
        ],
        links: [
          { lesson: 'b8-hormones', note: q('Hormone là gì và các tuyến nội tiết nằm ở đâu.', 'What hormones are and where the glands sit.') },
          { lesson: 'b7-height-chart', note: q('Vẽ biểu đồ để thấy năm nào con lớn nhanh nhất.', 'Plot your height to see which year you grew fastest.') },
          { lesson: 'b8-reproduction', note: q('Vì sao mỗi tháng lớp lót tử cung lại bong ra.', 'Why the lining of the uterus is shed each month.') }
        ]
      },
      practice: {
        questions: [
          mc('b8pu-p1', 'connect',
            q('Ở bài Hormone, con biết hormone theo máu tới cơ quan nhận nó. Tuyến yên của bạn gái A và bạn trai B tiết ra cùng hai loại hormone như hình. Vì sao cơ thể hai bạn đổi khác nhau?', 'In the hormone lesson, hormones travel in blood to the organs that respond. As pictured, the pituitary of girl A and boy B releases the same two hormones. Why do their bodies change differently?'), [
              [q('Vì máu của bạn trai chảy nhanh hơn máu của bạn gái', 'Because a boy’s blood flows faster than a girl’s blood'), q('Máu nhanh hay chậm thì hormone vẫn tới. Thứ nhận nó có giống nhau không?', 'Fast or slow, the hormones arrive. Is what receives them the same?')],
              [q('Vì nơi nhận lệnh khác nhau, làm ra hormone khác nhau', 'Because different glands get the order and make different hormones'), q('Cùng một lệnh, hai nơi nhận làm hai việc.', 'One order, two receivers, two results.'), true],
              [q('Vì não của bạn gái ra lệnh mạnh hơn não của bạn trai', 'Because a girl’s brain gives stronger orders than a boy’s'), q('Con nhìn lại các hạt trong hình. Hai bên có khác gì không?', 'Look at the dots in the picture. Is there any difference between the two sides?')],
              [q('Vì bạn trai vận động nhiều nên hormone đổi sang loại khác', 'Because boys move more, so the hormones turn into another kind'), q('Bạn gái tập thể thao mỗi ngày thì có thành con trai không?', 'Does a girl who trains every day turn into a boy?')]
            ], q('Buồng trứng làm ra nhiều estrogen, tinh hoàn làm ra nhiều testosterone. Vai rộng hơn, giọng trầm hẳn hay có kinh là do hai hormone ấy. Còn cao vọt, đổ mồ hôi, vui buồn thất thường thì bạn nào cũng có.', 'Ovaries make a lot of estrogen, testes a lot of testosterone. Broader shoulders, a much deeper voice or periods come from these. The growth spurt, sweat and mood swings happen to everyone.'),
            { svg: figSignal, alt: q('Tuyến yên ở trên, hai loại hạt hormone đi sang hai phía như nhau. Bên trái là bạn gái A, bên phải là bạn trai B.', 'The pituitary above sends the same two kinds of dots to both sides. Girl A is on the left, boy B on the right.') }),
          mc('b8pu-p2', 'find-error',
            q('Tháng này giọng Long đang trầm lại bỗng the thé, trong một câu đổi mấy lần. Long không đau họng, không sốt. Long nói: “Tớ hát nhiều nên hỏng giọng, phải im lặng cả tháng.” Long nhầm ở đâu?', 'This month Long’s voice jumps from deep to squeaky several times in one sentence. No sore throat, no fever. Long says, “Too much singing broke my voice. I must stay silent for a month.” What is the mistake?'), [
              [q('Im lặng chưa đủ, phải uống thêm kháng sinh mới khỏi', 'Silence is not enough; it takes antibiotics to get well'), q('Kháng sinh trị vi khuẩn. Long có dấu hiệu nhiễm khuẩn nào không?', 'Antibiotics fight bacteria. Does Long show any sign of infection?')],
              [q('Chỉ cần im một tuần là giọng trở lại như hồi lớp 5', 'One silent week will bring back the voice he had in grade 5'), q('Cơ thể đang lớn thì có quay về như cũ không?', 'Does a growing body go back to what it was?')],
              [q('Giọng the thé là giọng thật, giọng trầm mới là hỏng', 'The squeaky voice is the real one; the deep one is broken'), q('Con nghĩ tới giọng của bố hay các anh lớn.', 'Think of your father’s voice, or an older brother’s.')],
              [q('Không có gì hỏng, chỗ phát ra giọng nói đang lớn lên', 'Nothing is broken; the part that makes the voice is growing'), q('Bộ phận lớn nhanh thì cần thời gian để ổn định.', 'A part that grows fast needs time to settle.'), true]
            ], q('Thanh quản ở cổ lớn lên, giọng dần trầm xuống. Mấy tháng đầu giọng dễ nhảy lên nhảy xuống, rồi sẽ hết. Long cứ nói bình thường, và các bạn đừng nhại lại.', 'The voice box in the throat grows and the voice slowly deepens. At first it jumps up and down, then this stops. Long can just talk as usual, and friends should not mimic him.')),
          mc('b8pu-p3', 'what-if',
            q('Giả sử hormone dậy thì tăng cao từ lúc em Bi mới 6 tuổi. Năm nay Bi cao vọt, cao nhất lớp. Nếu không ai đưa Bi đi khám, sau này chiều cao của Bi dễ ra sao?', 'Suppose puberty hormones rise when little Bi is only 6. This year Bi shoots up and is the tallest in class. If nobody takes Bi to a doctor, what may happen to Bi’s height later?'), [
              [q('Cứ cao hơn bạn mãi, vì Bi đã bắt đầu lớn vọt sớm hơn', 'Always taller than friends, as Bi started shooting up sooner'), q('Bắt đầu sớm thì đoạn kết của tuổi dậy thì tới lúc nào?', 'If it starts early, when does the end of puberty come?')],
              [q('Có thể ngừng cao sớm, vì lớp sụn ở xương khép sớm', 'May stop growing early, as the cartilage in the bones closes early'), q('Hormone ấy vừa giúp xương dài nhanh, vừa làm sụn khép lại.', 'The same hormones speed up bone growth and also close the cartilage.'), true],
              [q('Chẳng khác gì, vì hormone dậy thì không chạm tới xương', 'No difference, as puberty hormones never reach the bones'), q('Vậy vì sao năm nay Bi cao vọt lên?', 'Then why did Bi shoot up this year?')],
              [q('Thấp lại dần, vì xương dài nhanh quá thì sẽ co ngắn', 'Shrinks back, as bones that lengthen too fast get shorter'), q('Quần ngắn đi là do chân dài ra. Có khi nào con thấy ngược lại chưa?', 'Trousers look short because legs get longer. Have you ever seen the opposite?')]
            ], q('Vì thế thấy em nhỏ lớn vọt và có dấu hiệu dậy thì trước 8, 9 tuổi, nhà mình đừng vội mừng. Bác sĩ khám rồi mới biết có cần chữa không. Nhiều em chỉ cần theo dõi.', 'So when a small child shoots up and shows signs of puberty before 8 or 9, do not just celebrate. A doctor can tell whether treatment is needed. Many children only need watching.')),
          {
            id: 'b8pu-p4', type: 'numeric', kind: 'real-world',
            prompt: q('Vy mới có kinh được nửa năm. Vy khoanh ngày đầu của hai kì liền nhau: 3/3 và 10/4. Một chu kì tính từ ngày đầu kì này tới hết ngày trước kì sau. Chu kì của Vy dài mấy ngày?', 'Vy’s periods began half a year ago. She circles the first day of two periods in a row: 3/3 and 10/4 (day/month). A cycle runs from the first day of one to the day before the next. How many days is Vy’s cycle?'),
            figure: { svg: figCount, alt: q('Hai tờ lịch: ngày 3 tháng 3 và ngày 10 tháng 4, mỗi tờ có một giọt máu.', 'Two calendar pages, 3 March and 10 April, each with a drop.') },
            answer: 38, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 39, feedback: q('Ngày 10/4 đã thuộc về kì sau. Con có đếm cả ngày ấy không?', '10 April already belongs to the next cycle. Did you count it too?') },
              { value: 37, feedback: q('Con xem lại tháng 3 có bao nhiêu ngày.', 'Check how many days there are in March.') },
              { value: 7, feedback: q('Con mới trừ hai số ngày. Hai ngày ấy có cùng một tháng không?', 'You only subtracted the day numbers. Are they in the same month?') }
            ],
            wrongFeedback: q('Con đếm số ngày từ 3/3 tới hết tháng 3, rồi cộng thêm những ngày đầu tháng 4.', 'Count the days from 3 March to the end of March, then add the first days of April.'),
            explain: q('Từ 3/3 tới hết 31/3 là 29 ngày, thêm 9 ngày đầu tháng 4 là 38 ngày. Ở tuổi này, từ 21 tới 45 ngày vẫn bình thường. Đang đều mà ngừng hơn 3 tháng, hay 15 tuổi chưa có kinh, thì nên hỏi bác sĩ.', 'From 3 to 31 March is 29 days, plus the first 9 days of April makes 38. At this age, 21 to 45 days is still normal. If periods stop for over 3 months, or have not begun by 15, ask a doctor.')
          },
          mc('b8pu-p5', 'real-world',
            q('Giờ ra chơi, Đức thấy một vệt đỏ phía sau váy của Thư. Thư chưa biết. Mấy bạn đằng sau bắt đầu khúc khích cười. Đức nên làm gì?', 'At break Duc notices a red stain on the back of Thu’s skirt. Thu has not noticed. A few classmates behind her start to giggle. What should Duc do?'), [
              [q('Gọi to cho Thư biết ngay, kẻo lát nữa nhiều bạn thấy hơn', 'Call it out to Thu right away, before more classmates can see'), q('Gọi to thì có thêm bao nhiêu bạn quay lại nhìn?', 'If he shouts, how many more people turn to look?')],
              [q('Lờ đi như không thấy, vì con trai không nên biết chuyện này', 'Act as if he saw nothing, as boys should not know about this'), q('Nếu ai cũng lờ đi thì Thư sẽ biết chuyện bằng cách nào?', 'If everyone looks away, how will Thu find out?')],
              [q('Nói nhỏ với Thư, đưa áo khoác để che và nhờ cô giúp', 'Tell Thu quietly, lend a jacket to cover it and get a teacher'), q('Thư được giúp mà không bị cả lớp nhìn.', 'Thu gets help without the whole class staring.'), true],
              [q('Chụp lại gửi riêng cho Thư để Thư tự xem và tự lo', 'Take a photo and send it to Thu so she can sort it out herself'), q('Nếu là con, con có muốn trong máy bạn khác có tấm ảnh ấy không?', 'Would you want that picture to be on someone else’s phone?')]
            ], q('Buộc áo khoác ngang hông là che được. Cô giáo hay phòng y tế thường có băng. Đức cũng có thể nói với mấy bạn đang cười: “Chuyện bình thường thôi, đừng cười nữa.”', 'A jacket tied round the waist covers it. A teacher or the school nurse often has pads. Duc can also tell the others, “It is normal. Stop laughing.”')),
          mc('b8pu-p6', 'find-error',
            q('Ngày đầu có kinh, Hân thấy ra rất ít. Hân dùng một miếng băng từ 6:30 và định 17:00 về nhà mới thay. Hân bảo: “Ít thế này, thay làm gì cho phí.” Hân nhầm ở đâu?', 'On day one of her period Han sees very little blood. She puts on a pad at 6:30 and plans to change it at home at 17:00. “So little,” she says, “why waste one?” What is her mistake?'), [
              [q('Dù ra ít, để một miếng băng lâu như thế vẫn không sạch', 'Even with little blood, a pad left on that long is not clean'), q('Tới giờ thì thay, chứ không đợi tới lúc đầy.', 'Go by the clock, not by how full it looks.'), true],
              [q('Ra ít là dấu hiệu bệnh, Hân phải nghỉ học đi khám ngay', 'So little blood means illness; she must miss school and see a doctor'), q('Ngày đầu và những kì đầu có thể ra ít. Còn dấu hiệu nào khác không?', 'Day one, and early periods, can be light. Is there any other sign?')],
              [q('Ra ít thì khỏi dùng băng, mặc chiếc quần sẫm màu là đủ', 'With so little she needs no pad, just dark trousers'), q('Quần sẫm che được vệt. Máu có còn ở đó không?', 'Dark trousers hide a stain. Is the blood still there?')],
              [q('Hân nên dán hai miếng chồng lên nhau rồi để tới tối', 'She should stick two pads together and leave them on until night'), q('Miếng nằm sát da được dùng trong bao lâu?', 'How long would the pad next to her skin be worn?')]
            ], q('Từ 6:30 tới 17:00 là 10 tiếng rưỡi. Vi khuẩn dễ sinh sôi trong máu kinh để lâu. Hân mang theo hai, ba miếng, thay vào giờ ra chơi. Miếng cũ gói lại rồi bỏ thùng rác.', 'From 6:30 to 17:00 is ten and a half hours. Bacteria multiply easily in menstrual blood left for long. Han can carry two or three pads and change at break. Wrap the old one and put it in the bin.'))
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời đang chờ con quyết định.', 'Three real situations are waiting for your decision.'),
        questions: [
          mc('b8pu-a1', 'real-world',
            q('Phúc định để dành tiền mua viên uống “Cao Vượt”. Trên hộp có bốn câu quảng cáo. Câu nào trái hẳn với cách xương dài ra?', 'Phuc wants to save up for “Cao Vuot” pills. There are four claims on the box. Which one flatly goes against the way bones grow longer?'), [
              [q('“Trong viên có canxi và vitamin D, cần cho xương”', '“Contains calcium and vitamin D, which bones need”'), q('Chuyện xương cần hai chất ấy có đúng không? Đúng, nhưng hộp có hứa quá lời ở câu này chưa?', 'Do bones need these two? Does this line promise anything more than that?')],
              [q('“Người 25 tuổi uống đều vẫn cao thêm được 5 cm”', '“Even at 25, take it daily and grow 5 cm taller”'), q('Ở tuổi ấy, lớp sụn giúp xương dài ra đã khép.', 'By that age the cartilage that lengthens bones has closed.'), true],
              [q('“Nhiều bạn dùng sản phẩm này trong lúc đang lớn”', '“Many teens use this product while they are growing”'), q('Câu này có thể thật. Nhưng những bạn ấy không uống thì có lớn không?', 'This may be true. But would those teens have grown without it?')],
              [q('“Hormone của cơ thể có vai trò làm xương dài ra”', '“The body’s own hormones play a part in bone growth”'), q('Con nhớ lại vì sao Khoa ở đầu bài cao vọt.', 'Remember why Khoa shot up at the start of the lesson.')]
            ], q('Quảng cáo hay trộn vài câu đúng với một câu sai. Theo Nemours, không viên uống hay đồ bổ sung nào làm người ta cao thêm. Hormone tăng trưởng thật là thuốc tiêm, bác sĩ khám rồi mới dùng. Phúc lo thì nhờ bố mẹ đưa đi đo và khám.', 'Adverts often mix true lines with a false one. Nemours says no pill or supplement makes anyone taller. Real growth hormone is an injection that doctors give only after a check. If Phuc worries, his parents can take him to be measured and examined.')),
          mc('b8pu-a2', 'real-world',
            q('Bốn bạn viết cho phòng y tế của trường. Bạn nào cần được đưa đi khám ngay hôm nay?', 'Four students write to the school nurse. Which of them needs to be taken to a doctor today?'), [
              [q('Mai: “Kì kinh thứ hai của em tới sau kì đầu 40 ngày.”', 'Mai: “My second period came 40 days after my first.”'), q('Kinh mới có, còn chưa đều. Mai có thấy mệt hay đau gì không?', 'Her periods are new and not regular yet. Does she feel unwell at all?')],
              [q('Phúc: “Em 13 tuổi mà giọng vẫn trong như hồi lớp 5.”', 'Phuc: “I am 13 but my voice is as clear as in grade 5.”'), q('Con so tuổi của Phúc với thang tuổi của con trai.', 'Compare Phuc’s age with the age scale for boys.')],
              [q('Tùng: “Nửa năm em cao thêm 5 cm, hay vấp cầu thang.”', 'Tung: “I grew 5 cm in half a year and trip on the stairs.”'), q('Chân dài nhanh thì bước đi có kịp quen không?', 'When legs lengthen fast, do your steps keep up?')],
              [q('Lan: “Từ 8 giờ tới 11 giờ em đẫm 3 miếng băng, lảo đảo.”', 'Lan: “From 8 to 11 I soaked through 3 pads, and I feel faint.”'), q('Mất nhiều máu trong mấy tiếng, lại lảo đảo, thì không chờ.', 'Heavy bleeding within hours plus feeling faint cannot wait.'), true]
            ], q('Lan cần có người lớn đi cùng, đừng tự về một mình. Nếu Lan ngất hoặc không đứng nổi thì gọi 115. Ba bạn kia không gấp. Bạn nào vẫn lo thì cứ hỏi thêm cô y tế.', 'Lan needs an adult with her and must not go home alone. If she faints or cannot stand, call 115 in Vietnam. The other three are not urgent, but anyone still worried can always ask the nurse.')),
          {
            id: 'b8pu-a3', type: 'open', kind: 'explain',
            prompt: q('Em họ 11 tuổi nhắn: “Quần em có vệt nâu đỏ. Em sợ bị bệnh nặng. Nhà chỉ có bố, em ngại nên định giấu đi.” Con trả lời em thế nào?', 'Your 11-year-old cousin writes: “There is a reddish-brown stain on my pants. I am scared I am very ill. Only Dad is home and I feel shy, so I will hide it.” What do you answer?'),
            points: [
              q('Trấn an: rất có thể là kì kinh đầu, bạn gái nào lớn lên cũng có.', 'Reassure: it is most likely a first period, which every girl gets as she grows.'),
              q('Bày việc làm ngay: dùng băng, thay quần sạch, rửa tay.', 'Say what to do now: use a pad, change into clean pants, wash hands.'),
              q('Khuyên em nói với bố hoặc một người lớn khác, đừng giấu.', 'Encourage telling Dad or another adult instead of hiding it.')
            ],
            model: q('Em đừng sợ. Nhiều khả năng đây là kì kinh đầu tiên, bạn gái nào lớn lên cũng có, em không làm gì sai. Em thay quần sạch, dán băng rồi rửa tay. Em nói với bố: “Con có kinh rồi, bố mua băng giúp con nhé.” Ngại quá thì để bác gái gọi. Đau hay ra máu nhiều thì bảo bố ngay.', 'Do not be scared. This is most likely your first period. Every girl gets it, and you did nothing wrong. Put on clean pants with a pad and wash your hands. Tell Dad, “My period started, could you buy pads?” Too shy? My mum will call. If it hurts or bleeds a lot, tell Dad at once.'),
            explain: q('Kì đầu thường ra ít và có màu nâu đỏ. Bố cũng giúp được, vì mua băng hay đưa đi khám là việc chăm con. Em biết trước mình cần nói câu gì thì bớt ngại nhiều.', 'A first period is often light and reddish-brown. Dads can help too: buying pads or going to the doctor is part of caring for a child. Knowing exactly what to say makes it much less awkward.')
          }
        ],
        mission: q('Con soạn một túi nhỏ để trong cặp: hai miếng băng vệ sinh, khăn giấy, một chiếc áo mỏng. Con trai cũng soạn được, để giúp bạn hay em gái khi cần. Rồi hỏi bố hoặc mẹ: hồi bằng tuổi con, bố mẹ thấy điều gì khó nói nhất?', 'Pack a small pouch for your school bag: two pads, tissues and a thin jacket. Boys can pack one too, to help a friend or sister. Then ask Mum or Dad what was hardest to talk about when they were your age.')
      },
      review: {
        cards: [
          { id: 'b8pu-r1', front: q('Vì sao tới tuổi dậy thì, cả người cùng đổi?', 'Why does the whole body change at puberty?'), back: q('Não phát tín hiệu, tuyến yên tiết hormone tới tuyến sinh dục. Tuyến sinh dục làm ra hormone theo máu đi khắp người.', 'The brain sends a signal, and the pituitary’s hormones reach the sex glands. These make hormones that travel in blood all over the body.') },
          { id: 'b8pu-r2', front: q('Vì sao hết tuổi dậy thì thì không cao thêm nữa?', 'Why do you stop getting taller after puberty?'), back: q('Xương dài ra nhờ lớp sụn gần đầu xương. Cuối tuổi dậy thì lớp sụn ấy khép lại. Không viên uống nào làm con cao thêm.', 'Bones lengthen through a layer of cartilage near their ends. Late in puberty it closes. No pill makes you taller.') },
          { id: 'b8pu-r3', front: q('Dậy thì lúc mấy tuổi thì nên đi khám?', 'At what age does the timing of puberty need a doctor?'), back: q('Con gái trước 8 tuổi, con trai trước 9 tuổi, hoặc qua 14 tuổi chưa thấy gì đổi. Trong khoảng ấy, sớm hay muộn đều bình thường.', 'Girls before 8, boys before 9, or no change at all after 14. In between, early or late is normal.') },
          { id: 'b8pu-r4', front: q('Có kinh thì chăm mình thế nào, khi nào đi khám?', 'How do you care for yourself during a period, and when do you see a doctor?'), back: q('Thay băng chừng 4 giờ một lần, rửa tay, tắm hằng ngày. Hơn 7 ngày, hay cứ 1 đến 2 giờ đã đẫm băng thì đi khám, chóng mặt thì đi ngay.', 'Change pads about every 4 hours, wash your hands, wash daily. Over 7 days, or a pad soaked every 1 to 2 hours: see a doctor. If dizzy, go at once.') },
          { id: 'b8pu-r5', front: q('Có người trêu chọc hay chạm vào con làm con khó chịu, con làm gì?', 'Someone teases you or touches you and it upsets you. What do you do?'), back: q('Không phải lỗi của con. Con tránh ra, kể với người lớn mình tin. Chưa ai giúp thì kể người khác, hoặc gọi 111.', 'It is not your fault. Move away and tell an adult you trust. If no one helps, tell someone else, or in Vietnam call 111.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
