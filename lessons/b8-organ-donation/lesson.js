/* Lesson: b8-organ-donation — Vì sao một người sống được với một quả thận, vì sao cơ thể có thể thải tạng ghép, tin đúng tin sai về hiến tạng và tôn trọng ý mỗi người (KHTN 8, Chương VII, hệ bài tiết ở người, phần mở rộng). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; chỗ ghi “phần trích” là chỉ thấy đoạn trích của công cụ tìm kiếm):
 * - Một quả thận khoẻ làm việc tốt như hai; phần lớn người có một quả thận sống khoẻ; đo huyết áp, chức năng thận ít nhất mỗi năm một lần: National Kidney Foundation, Living with One Kidney (2024-03-18), https://www.kidney.org/kidney-topics/living-one-kidney .
 *   Nguy cơ về sau thấp nhưng có (huyết áp hơi tăng, bệnh thận nặng dưới 1 trong 200 người): NHS Organ Donation, https://www.organdonation.nhs.uk/become-a-living-donor/donating-your-kidney/living-with-one-kidney/ .
 * - Sau khi cho một quả: quả còn lại lọc nhiều hơn khoảng 40%, phần vỏ dày thêm, tổng sức lọc giảm khoảng 30%: Blantz, Steiner, J Clin Invest 2015, bàn về Lenihan và cộng sự, https://jci.org/articles/view/80818 . Câu p1 dùng số giả sử theo đúng tỉ lệ ấy.
 * - Khám hằng năm, được đổi ý tới lúc mổ, khoảng 3 tháng thì trở lại nhịp sống cũ: Kidney Care UK, https://kidneycareuk.org/kidney-disease-information/treatments/kidney-transplantation/donating-a-kidney-living-kidney-donation/ . Đổi ý bất cứ lúc nào: GOV.WALES, https://www.gov.wales/living-donation/how-living-donation-works .
 * - Người sống cho một phần gan, gan người cho mọc lại về cỡ bình thường; thải ghép là khi hệ miễn dịch coi gan mới là “lạ”; uống thuốc suốt đời, dễ nhiễm bệnh hơn: NIDDK, Liver Transplant (2017-03), https://www.niddk.nih.gov/health-information/liver-disease/liver-transplant/all-content .
 * - Thận ghép đặt ở bụng dưới, thận cũ thường để yên; thuốc chống thải ghép làm hệ miễn dịch yếu đi, dễ nhiễm bệnh; ghép là cách chữa chứ không làm khỏi hẳn; lọc máu là cách chữa khác: NIDDK, Kidney Transplant (2018-01),
 *   https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/kidney-transplant ; National Kidney Foundation (2024-03-15), https://www.kidney.org/kidney-topics/kidney-transplant (uống thuốc chừng nào thận ghép còn làm việc).
 * - Thải ghép có thể xảy ra, phát hiện sớm thường chữa được; bỏ thuốc thì nguy cơ cao hơn: NHS Blood and Transplant, https://www.nhsbt.nhs.uk/organ-transplantation/kidney/benefits-and-risks-of-a-kidney-transplant/risks-of-a-kidney-transplant/rejection-of-a-transplanted-kidney/ .
 * - Kháng nguyên càng giống càng ít bị thải; sinh đôi cùng trứng gần như không bao giờ bị thải: MedlinePlus, Transplant rejection (2025-04-01), https://medlineplus.gov/ency/article/000815.htm .
 *   So nhóm máu, mô, thử chéo; anh chị em ruột có thể giống từ 0 tới 100%: National Kidney Foundation, https://www.kidney.org/kidney-topics/blood-tests-transplant .
 * - Thận nằm ngay dưới khung xương sườn, hai bên xương sống: NIDDK, Your Kidneys & How They Work (2018-06), https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work .
 * - Người ghép thận nên tránh gần người đang cúm, cảm hay nhiễm bệnh, rửa tay: AboutKidsHealth, SickKids (2017-11-30), https://teens.aboutkidshealth.ca/infection-after-a-kidney-transplant- .
 * - Giác mạc là lớp trong suốt phía trước mắt, thay bằng mô khoẻ của người hiến: National Eye Institute (2025-09-04), https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/corneal-conditions/corneal-transplants .
 * - Tự nguyện, được rút lời, cấm mua bán vì dễ lợi dụng người nghèo và yếu thế nhất, dẫn tới buôn người; bảo vệ trẻ em: WHO, Guiding Principles on Human Cell, Tissue and Organ Transplantation, EB124/15 (nguyên tắc 3, 4, 5), https://apps.who.int/gb/archive/pdf_files/EB124/B124_15-en.pdf .
 * - Luật Việt Nam đang có hiệu lực: Luật 75/2006/QH11, Điều 4 (tự nguyện, không vì mục đích thương mại), Điều 5 (từ đủ 18 tuổi, có năng lực hành vi dân sự đầy đủ), Điều 11 (cấm ép buộc, cấm mua bán, cấm quảng cáo, môi giới vì mục đích thương mại, cấm lấy ở người sống dưới 18 tuổi),
 *   Điều 13 khoản 4 (có mẫu đơn thay đổi, huỷ bỏ đăng ký): bản chép ở https://hoatieu.vn/phap-luat/luat-hien-lay-ghep-mo-bo-phan-co-the-nguoi-va-hien-lay-xac-so-75-2006-qh-11-58545 .
 * - Luật sửa đổi được Quốc hội thông qua ngày 2026-11-21, có hiệu lực từ 2028-01-01, vẫn giữ mốc đủ 18 tuổi mới được đăng ký; dự thảo tháng 10 từng cho người dưới 18 tuổi đăng ký khi người đại diện đồng ý, rồi bỏ: Báo Đại biểu Nhân dân (2026-11-21),
 *   https://daibieunhandan.vn/quoc-hoi-thong-qua-3-luat-ve-y-te-thuoc-la-va-hien-tang-10444426.html . Luật mới còn có quy định riêng cho người 18 đến dưới 25 tuổi hiến khi còn sống; các báo tả hơi khác nhau
 *   (https://nguoiquansat.vn/chinh-thuc-cam-lay-tang-nguoi-duoi-18-tuoi-de-ghep-cho-nguoi-khac-329436.html ; https://lsvn.vn/bo-quy-dinh-nguoi-duoi-18-tuoi-dang-ky-hien-bo-phan-co-the-nguoi-a182943.html ), nên bài không nêu chi tiết này.
 * - Môi giới, mua bán mô tạng qua mạng xã hội, Bộ Y tế chỉ đạo chấn chỉnh: VTC News (2026-03-11), https://vtcnews.vn/xuat-hien-duong-day-moi-gioi-mua-ban-tang-trai-phep-bo-y-te-chi-dao-khan-ar1006975.html .
 * - Bài kêu gọi quyên góp giả danh bệnh viện, gọi bệnh viện hỏi trước khi chuyển tiền: Bệnh viện Bạch Mai, theo VOH (2025-04-29), https://voh.com.vn/suc-khoe/canh-bao-lua-dao-mao-danh-benh-vien-bach-mai-de-quyen-gop-tien-591771.html .
 * Tên, chuyện và số đo của mọi người trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ, không nêu tên thuốc, không vận động ai đăng ký. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-organ-donation/giving-lab'].model.draw, kidney = D.kidney, liver = D.liver, body = D.body, tract = D.tract, flip = D.flip, put = D.put;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', GOLD = '#b45309', NB = '\u00a0', TAN = '#e8b98d';
  function nb(s) { return s.replace(/(\d) (mL|tuổi|tháng|năm|months|years)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, r, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  var ROUND = ' stroke-linecap="round" stroke-linejoin="round"', NEWKID = '#0d9488';

  function pills(x, y, k) { return put(x, y, k, box(-22, -18, 44, 52, 7, '#fdba74') + box(-25, -32, 50, 15, 4, '#ffffff') + box(-15, -4, 30, 22, 3, '#ffffff', '#ffffff') + path('M0,-1 V15 M-8,7 H8', RED, 5)); }
  function clock(x, y, k) { return put(x, y, k, dot(0, 0, 26, '#ffffff') + path('M0,-16 V0 H12', INK, 4, ROUND)); }
  function no(x, y, k) { return put(x, y, k, '<circle cx="0" cy="0" r="40" fill="none" stroke="#dc2626" stroke-width="6"/>' + path('M-28,-28 L28,28', '#dc2626', 6)); }
  /** A cell with marks on its rim. kind: 'own' (round marks), 'other' (square marks). */
  function cell(x, y, r, kind, fill) {
    var s = '', i, a, X, Y;
    for (i = 0; i < 6; i++) { a = Math.PI * (i / 3 + 1 / 6); X = +(x + (r + 6) * Math.cos(a)).toFixed(1); Y = +(y + (r + 6) * Math.sin(a)).toFixed(1); s += kind === 'own' ? dot(X, Y, 6.5, '#60a5fa', BLUE) : '<rect class="mark" x="' + (X - 6.5).toFixed(1) + '" y="' + (Y - 6.5).toFixed(1) + '" width="13" height="13" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>'; }
    return s + dot(x, y, r, fill || '#ffe4e6', '#9f1239');
  }
  /** A white blood cell keeping watch. look: 'calm' or 'alert'. */
  function guard(x, y, k, look) { return put(x, y, k, shape('M-30,0 Q-36,-24 -14,-28 Q0,-40 16,-28 Q36,-24 32,0 Q36,22 14,28 Q0,40 -16,28 Q-36,22 -30,0 Z', '#ffffff', '#6d28d9', 3) + (look === 'calm' ? path('M-15,-3 q5,5 10,0 M5,-3 q5,5 10,0', INK, 3, ROUND) + path('M-7,12 Q0,17 7,12', INK, 3, ROUND) : dot(-10, -2, 4, INK, INK) + dot(10, -2, 4, INK, INK) + path('M-18,-14 L-5,-9 M18,-14 L5,-9 M-7,14 H7', INK, 3, ROUND))); }
  function machine(x, y, k) { return put(x, y, k, box(-34, -52, 68, 100, 8, '#e2e8f0') + box(-24, -42, 48, 26, 4, '#bae6fd') + path('M-18,-28 h10 l5,-8 l6,14 l5,-6 h10', BLUE, 3, ROUND) + dot(-12, 6, 10, '#ffffff') + dot(14, 6, 10, '#ffffff') + box(-10, 22, 20, 20, 4, '#fecaca', RED)); }
  function heart(x, y, k) { return put(x, y, k, shape('M0,34 C-58,-6 -32,-50 0,-22 C32,-50 58,-6 0,34 Z', '#f87171', '#991b1b', 3)); }
  function eye(x, y, k) { return put(x, y, k, shape('M-46,0 Q0,-44 46,0 Q0,44 -46,0 Z', '#ffffff') + dot(0, 0, 19, '#92400e') + dot(0, 0, 8, INK, INK) + '<circle cx="0" cy="0" r="25" fill="none" stroke="#38bdf8" stroke-width="5"/>'); }
  function chat(x, y, w, h, fill) { return shape('M' + (x - w / 2) + ',' + (y - h / 2) + ' H' + (x + w / 2) + ' V' + (y + h / 2) + ' H' + (x - 4) + ' L' + (x - 16) + ',' + (y + h / 2 + 14) + ' V' + (y + h / 2) + ' H' + (x - w / 2) + ' Z', fill || '#ffffff'); }

  var figHook = card(put(104, 70, 1.05, body('#a7f3d0', 'smile', null, '#44403c')) + put(296, 70, 1.05, body('#bfdbfe', 'smile')) + S.arrow(166, 100, 232, 100, GOLD) + put(199, 60, 0.7, kidney()) + pills(368, 72, 0.7) + lab(104, 196, 'cô Hạnh', 'Aunt Hanh') + lab(296, 196, 'chú Tâm', 'Uncle Tam'), 230);
  var figOne = card(put(104, 76, 1.05, tract(2)) + S.arrow(188, 76, 222, 76, LINE) + put(306, 76, 1.05, tract(1)) + lab(104, 176, 'hai quả', 'two kidneys') + lab(292, 176, 'một quả khoẻ', 'one healthy one', GREEN), 212);
  var figCheck = card(put(92, 68, 1, body('#a7f3d0', 'smile', null, '#44403c')) + S.arrow(150, 80, 178, 80, LINE) + put(238, 68, 1, D.doctor) + box(306, 26, 66, 92, 5, '#ffffff') + path('M316,46 l5,6 l10,-12 M316,72 l5,6 l10,-12 M316,98 l5,6 l10,-12', GREEN, 4, ROUND) + path('M340,46 H362 M340,72 H362 M340,98 H362', '#94a3b8', 4) + lab(200, 188, 'khám thật kĩ trước', 'careful checks first', BLUE), 222);
  var figLiver = card(put(100, 70, 1.05, liver(true)) + S.arrow(182, 70, 220, 70, LINE) + put(300, 70, 1.05, liver(false)) + lab(100, 144, 'cho một phần', 'a part is given') + lab(300, 144, 'vài tháng sau', 'months later', GREEN), 180);
  var figOther = card(heart(110, 72, 1.15) + eye(290, 70, 1.25) + lab(110, 150, 'tim', 'heart', RED) + lab(290, 150, 'giác mạc', 'cornea', '#0369a1'), 186);
  var figMarks = card(cell(78, 78, 34, 'own') + guard(156, 78, 0.95, 'calm') + path('M200,14 V166', '#cbd5e1', 2) + cell(256, 78, 34, 'other', '#ccfbf1') + guard(340, 78, 0.95, 'alert') + lab(104, 164, 'quen, để yên', 'known: left alone', GREEN) + lab(298, 164, 'lạ, tấn công', 'foreign: attack', RED), 200);
  function tube(x, y) { return put(x, y, 1, shape('M-9,-34 H9 V26 Q9,36 0,36 Q-9,36 -9,26 Z', '#ffffff') + shape('M-7,-6 H7 V26 Q7,33 0,33 Q-7,33 -7,26 Z', '#dc2626', '#991b1b', 1.5)); }
  var figMatch = card(put(66, 66, 0.95, body('#a7f3d0', 'smile', null, '#44403c')) + tube(146, 72) + S.arrow(186, 72, 168, 72, LINE, 4) + S.arrow(214, 72, 232, 72, LINE, 4) + tube(254, 72) + put(334, 66, 0.95, body('#bfdbfe', 'smile')) + lab(200, 184, 'nhóm máu và mô', 'blood group and tissue', BLUE), 218);
  var figMed = card(pills(76, 72, 1.25) + clock(150, 74, 1) + S.arrow(188, 74, 218, 74, LINE) + guard(272, 72, 1.15, 'calm') + put(350, 74, 1, kidney(NEWKID)) + lab(110, 156, 'mỗi ngày', 'every day', RED) + lab(304, 156, 'dịu lại', 'calmed down', '#6d28d9'), 190);
  var figAdult = card(box(28, 26, 150, 98, 10, '#fef9c3') + put(70, 62, 0.62, body('#a7f3d0', 'smile', null, '#44403c')) + same(136, 84, '18', INK, 34) + S.arrow(192, 76, 226, 76, LINE) + box(246, 20, 100, 112, 6, '#ffffff') + path('M262,44 H330 M262,64 H330 M262,84 H310', '#94a3b8', 4) + path('M268,114 q8,-18 14,-2 q6,12 12,-4 q8,-10 24,2', BLUE, 4, ROUND) + lab(103, 164, 'đủ 18 tuổi', 'aged 18 or over') + lab(296, 164, 'tự mình muốn', 'own free choice', GREEN), 200);
  var figSale = card(put(108, 78, 1.1, kidney()) + S.arrow(160, 66, 238, 66, '#94a3b8') + S.arrow(238, 96, 160, 96, '#94a3b8') + put(300, 80, 1.3, D.money) + no(200, 80, 1.35) + lab(200, 172, 'luật cấm mua bán', 'buying, selling: banned', RED), 208);
  var figTalk = card(put(70, 112, 0.85, body('#fde68a', 'calm', null, '#a8a29e')) + put(200, 112, 0.85, body('#bfdbfe', 'smile', TAN)) + put(330, 112, 0.85, body('#fecaca', 'calm')) + chat(76, 38, 78, 38) + chat(206, 38, 78, 38, '#fef9c3') + chat(336, 38, 78, 38) + path('M54,38 H98 M184,38 H228 M314,38 H358', '#64748b', 5, ROUND + ' stroke-dasharray="1 13"') + lab(200, 224, 'ai cũng được nói', 'everyone gets a say'), 258);
  var figMachine = card(put(100, 72, 1.05, body('#bfdbfe', 'smile', TAN)) + path('M142,140 Q190,170 226,112 M142,152 Q206,190 246,124', RED, 5) + machine(268, 82, 1.1) + lab(84, 206, 'người bệnh', 'patient') + lab(290, 206, 'máy lọc máu', 'dialysis machine', BLUE), 240);
  var figSummary = card(put(78, 62, 0.95, tract(1)) + S.arrow(142, 62, 166, 62, LINE) + guard(212, 62, 1, 'alert') + S.arrow(254, 62, 278, 62, LINE) + pills(326, 62, 1.2) + lab(76, 154, 'một là đủ', 'one will do', GREEN) + lab(212, 154, 'coi là lạ', 'foreign', '#6d28d9') + lab(328, 154, 'thuốc', 'medicine', RED) + path('M20,190 H380', '#94a3b8', 2) +
    same(76, 268, '18', INK, 44) + put(170, 252, 0.75, kidney()) + put(236, 252, 0.8, D.money) + no(202, 252, 1.15) + put(330, 238, 0.85, body('#fde68a', 'smile')) + lab(76, 342, 'tự nguyện', 'free choice', GREEN) + lab(202, 342, 'cấm bán', 'no sales', RED) + lab(330, 342, 'tôn trọng', 'respect', BLUE), 378);

  /* p2: where a transplanted kidney sits and what it is joined to. */
  var figPlace = card(shape('M130,16 H270 Q262,100 278,150 Q290,200 274,262 H140 Q128,200 132,150 Q142,100 130,16 Z', '#fdf2e9') + path('M192,20 V188 L222,206', '#dc2626', 8) + path('M208,20 V178 L226,190', '#2563eb', 8) + put(158, 74, 0.72, flip(kidney('#d6d3d1'))) + put(242, 74, 0.72, kidney('#d6d3d1')) + put(240, 196, 0.78, kidney(NEWKID)) + path('M232,214 Q224,232 212,236', '#ca8a04', 6) + shape('M182,232 Q200,224 218,232 Q220,252 200,256 Q180,252 182,232 Z', '#fde68a', '#a16207', 3) +
    path('M112,70 L138,74', '#94a3b8', 2.5) + lab(56, 78, 'thận cũ', 'old one') + path('M264,194 L286,184', '#94a3b8', 2.5) + lab(338, 172, 'quả mới', 'new one', '#0f766e') + path('M132,240 L176,244', '#94a3b8', 2.5) + lab(64, 240, 'bóng đái', 'bladder', '#854d0e'), 278);

  var altOne = q('Bên trái, hai quả thận nối xuống bóng đái. Bên phải, chỉ còn một quả thận nối xuống bóng đái.', 'Left: two kidneys joined to the bladder. Right: a single kidney joined to the bladder.');
  var altMarks = q('Tế bào có dấu tròn, bạch cầu mỉm cười. Tế bào có dấu vuông, bạch cầu cau mày.', 'A cell with round marks and a smiling white blood cell. A cell with square marks and a frowning one.');
  var altMed = q('Lọ thuốc, đồng hồ, bạch cầu dịu lại bên quả thận ghép.', 'A medicine bottle, a clock, and a calm white blood cell beside the transplanted kidney.');
  var altAdult = q('Tấm thẻ ghi số 18 và một tờ đơn có chữ kí.', 'A card with the number 18 and a signed form.');
  var altSale = q('Quả thận và tiền, có biển cấm ở giữa.', 'A kidney and money with a ban sign between them.');
  var altTalk = q('Bà, bố và một người trẻ, ai cũng có một ô lời nói.', 'A grandparent, a parent and a young adult, each with a speech bubble.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-organ-donation',
    version: 1,
    minutes: 30,
    summary: q('Cho đi một quả thận thì cơ thể xoay xở thế nào? Người nhận cần gì? Tin nào về hiến tạng đáng tin? Đây là bài mở rộng của phần hệ bài tiết.', 'How does a body manage after giving a kidney away? What does the receiver need? Which news about donation can you trust? This lesson goes beyond the excretory system unit.'),
    terms: [q('hiến tạng', 'organ donation'), q('ghép tạng', 'organ transplant'), q('thải ghép', 'transplant rejection'), q('thuốc chống thải ghép', 'anti-rejection medicine'), q('hệ miễn dịch', 'immune system'), q('giác mạc', 'cornea'), q('tự nguyện', 'voluntary')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Đại học Y dược TP.HCM', verified: '2026-12-26', title: q('Ghép thận có phải là “chữa hết” bệnh thận?', 'Does a transplant cure kidney disease? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=iDttg67a4IE' },
      { kind: 'video', lang: 'vi', source: 'TT Tiết niệu - Thận học - Nam khoa BVĐK Tâm Anh', verified: '2026-12-26', title: q('Chuyên gia trả lời: Thuốc chống thải ghép', 'An expert answers: anti-rejection medicines (Vietnamese)'), url: 'https://www.youtube.com/watch?v=G5OEqxg0QHM' },
      { kind: 'video', lang: 'en', source: 'Cincinnati Children\'s', verified: '2026-12-26', title: q('Ghép thận là gì? (tiếng Anh)', 'What is a Kidney Transplant?'), url: 'https://www.youtube.com/watch?v=g19-iDS1X6Y' }
    ],
    steps: {
      hook: {
        scenario: q('Chuyện giả sử. Hai quả thận của chú Tâm không còn làm việc được. Cô Hạnh, chị ruột của chú, tự nguyện cho chú một quả. Một năm sau, cả hai cùng đi bộ buổi sáng. Cô chẳng phải uống thuốc gì, còn chú sáng tối đều có thuốc.', 'A made-up story. Uncle Tam’s two kidneys had stopped working. Aunt Hanh, Uncle Tam’s sister, chose to give one of hers. A year later they go for morning walks together. Aunt Hanh needs no medicine. Uncle Tam takes some every morning and evening.'),
        prompt: q('Quả thận chú nhận rất khoẻ. Vậy vì sao chú vẫn phải uống thuốc mỗi ngày?', 'The kidney Uncle Tam received is very healthy. So why the medicine every day?'),
        figure: { svg: figHook, alt: q('Cô Hạnh và chú Tâm cùng mỉm cười, mũi tên có quả thận từ cô sang chú. Cạnh chú có lọ thuốc.', 'Aunt Hanh and Uncle Tam smile. An arrow with a kidney goes from one to the other. A medicine bottle stands by Uncle Tam.') },
        options: [
          { text: q('Để quả thận mới có thêm sức mà lọc máu', 'To give the new kidney more strength to filter blood') },
          { text: q('Để hai quả thận cũ khoẻ lại từng chút một', 'To help the two old kidneys recover little by little') },
          { text: q('Để cơ thể chú không chống lại quả thận mới', 'To keep the body from fighting the new kidney') }
        ],
        answer: 2,
        reveal: q('Cơ thể chú có một đội bảo vệ là hệ miễn dịch, luôn tìm và chống lại vật lạ. Quả thận của cô Hạnh rất tốt, nhưng với đội ấy, nó là vật lạ. Thuốc giúp đội bảo vệ dịu lại. Còn cô Hạnh thì sao, một quả thận có đủ cho cô không?', 'Uncle Tam’s body has a defence team, the immune system, that looks for foreign things and fights them. Aunt Hanh’s kidney is a good one, but to that team it is foreign. The medicine calms the team down. And what about Aunt Hanh? Is one kidney enough?')
      },
      explore: {
        intro: q('Các chuyện và tin nhắn dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories and messages below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-organ-donation/giving-lab',
        tasks: [
          { id: 'b8od-t1', auto: true, text: q('Mở Sau khi cho thì sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What changes after giving? Get 4 cases right on the first guess.') },
          { id: 'b8od-t2', auto: true, text: q('Mở Tin này thế nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What about this message? Get 4 cases right on the first guess.') },
          { id: 'b8od-t3', auto: false, text: q('Đặt hai bàn tay ra sau lưng, ngay dưới khung xương sườn, hai bên xương sống. Hai quả thận nằm quanh chỗ ấy. Tìm được thì đánh dấu.', 'Put both hands on your back, just below the ribs, one on each side of the spine. Your kidneys lie around there. Tick when you have found the place.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cho và nhận', 'Giving and receiving'),
            items: [
              { svg: figOne, alt: altOne, text: q('Một quả thận khoẻ đủ sức lọc máu cho cả cơ thể. Nhờ vậy, người lớn khoẻ mạnh có thể cho đi một quả.', 'One healthy kidney can filter blood for the whole body. That is why a healthy adult is able to give one away.') },
              { svg: figLiver, alt: q('Lá gan thiếu một phần, rồi lá gan đầy đủ.', 'A liver with a part missing, then a full liver.'), text: q('Gan lại có cách khác. Người khoẻ cho một phần, phần ở lại lớn dần lên.', 'The liver has another way. A healthy person gives a part, and the part that stays grows.') },
              { svg: figOther, alt: q('Một trái tim và một con mắt, giác mạc có viền xanh.', 'A heart and an eye with the cornea outlined in blue.'), text: q('Tim, và giác mạc giúp mắt nhìn rõ, thường nhận từ người đã mất.', 'Hearts, and corneas that help eyes see clearly, usually come from people who have died.') },
              { svg: figMarks, alt: altMarks, text: q('Tế bào của mỗi người mang dấu hiệu riêng, do gene quy định. Đội bảo vệ nhìn dấu hiệu để biết quen hay lạ.', 'Each person’s cells carry their own marks, set by genes. The defence team reads the marks to tell known from foreign.') },
              { svg: figMatch, alt: q('Hai người và hai ống máu, có mũi tên so với nhau.', 'Two people and two blood tubes being compared.'), text: q('Trước khi ghép, bác sĩ so nhóm máu và mô của hai người. Càng hợp thì càng ít nguy cơ thải ghép.', 'Before a transplant, doctors compare the two people’s blood groups and tissue. The better the match, the lower the risk of rejection.') },
              { svg: figMed, alt: altMed, text: q('Người nhận uống thuốc chống thải ghép lâu dài. Đội bảo vệ dịu xuống thì cũng khó chặn mầm bệnh hơn.', 'The receiver takes anti-rejection medicine for the long term. A calmer defence team also finds it harder to stop germs.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Còn một quả vẫn sống được, vậy cho thận là chuyện nhỏ? Không. Đó là một ca mổ lớn, có rủi ro, và phải khám lại hằng năm.', 'One kidney is enough, so giving one is no big deal? Not so. It is a major operation with risks, and check-ups are needed every year.') },
          { type: 'check', question: mc('b8od-c1', 'explain',
            q('Hai chị em sinh đôi cùng trứng có bộ gene gần như y hệt nhau. Người chị nhận một quả thận của em. So với nhận của một người lạ thì thế nào?', 'Identical twins have almost exactly the same genes. One twin receives a kidney from the other. How does this compare with a kidney from a stranger?'), [
              [q('Dễ thải ghép hơn, vì hai quả thận giống nhau quá', 'More rejection, as the two kidneys are too alike'), q('Đội bảo vệ chống lại thứ quen hay thứ lạ?', 'Does the defence team fight what it knows or what is foreign?')],
              [q('Nguy cơ như nhau, vì vẫn là thận của người khác', 'The same risk, as it is still another person’s kidney'), q('Đội bảo vệ có biết tên người cho không? Nó dựa vào đâu?', 'Does the team know the giver’s name? What does it go by?')],
              [q('Ít thải ghép hơn hẳn, vì dấu hiệu tế bào rất giống', 'Far less rejection, as the marks on the cells are so alike'), q('Gene giống thì đội bảo vệ khó thấy có gì lạ.', 'With the same genes, there is little for the team to find odd.'), true],
              [q('Còn tuỳ, vì chị em thân nhau thì cơ thể mới chịu', 'It depends, as the body accepts it only when the two are close'), q('Tình cảm có làm đổi dấu hiệu trên tế bào không?', 'Do feelings change the marks on cells?')]
            ], q('Ca ghép giữa hai người sinh đôi cùng trứng gần như không bao giờ bị thải. Còn anh chị em ruột bình thường thì phải thử mới biết hợp tới đâu.', 'Transplants between identical twins are almost never rejected. Ordinary brothers and sisters need tests to see how well they match.')) },
          {
            type: 'chain',
            title: q('Ý muốn của mỗi người', 'Each person’s choice'),
            items: [
              { svg: figAdult, alt: altAdult, text: q('Ở Việt Nam, người hiến phải đủ 18 tuổi và tự mình muốn. Trẻ em không đăng ký, và không ai được ép ai.', 'In Vietnam a donor must be at least 18 and willing. Children do not register, and nobody may force anyone.') },
              { svg: figCheck, alt: q('Một người đứng cạnh bác sĩ và một tờ giấy có ba dấu kiểm.', 'A person next to a doctor and a sheet with three ticks.'), text: q('Người muốn cho còn phải đủ khoẻ. Bác sĩ khám rất kĩ, thấy chưa an toàn thì không nhận.', 'The person must also be healthy enough. Doctors check very carefully and say no if it is not safe.') },
              { svg: figSale, alt: altSale, text: q('Luật cấm mua bán bộ phận cơ thể người. Quảng cáo hay môi giới để kiếm tiền cũng bị cấm.', 'The law forbids buying or selling human organs. Advertising or arranging it for money is banned too.') },
              { svg: figTalk, alt: altTalk, text: q('Có người muốn hiến, có người không, có người còn nghĩ. Cả nhà nói chuyện với nhau thì hiểu nhau hơn.', 'Some people want to donate, some do not, some are still thinking. Families who talk understand each other better.') },
              { svg: figMachine, alt: q('Một người ngồi cạnh máy lọc máu, có hai ống nối.', 'A person beside a dialysis machine, joined by two tubes.'), text: q('Người suy thận chưa ghép vẫn có cách chữa khác, như dùng máy lọc máu. Bác sĩ cùng họ chọn cách hợp nhất.', 'People with kidney failure who have no transplant can have other treatment, such as dialysis. Doctors help them choose.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Thấy ai trên mạng rủ mua bán thận hay hứa tiền, hứa quà, con đừng trả lời. Kể ngay với bố mẹ hoặc thầy cô.', 'If anyone online offers to buy or sell a kidney, or promises money or gifts, do not reply. Tell your parents or a teacher at once.') },
          { type: 'callout', kind: 'myth', text: q('Nhận thận của ai thì tính nết giống người ấy? Không. Thận lọc máu, không giữ tính nết hay kỉ niệm.', 'Does a new kidney give you the giver’s personality? No. A kidney filters blood. It holds no character or memories.') },
          { type: 'callout', kind: 'tip', text: q('Nhà con đang có chuyện buồn về sức khoẻ? Đọc bài này mà thấy nặng lòng thì cứ nghỉ, rồi kể với người lớn con tin.', 'Is someone in your family unwell? If this lesson feels heavy, take a break and talk to an adult you trust.') },
          { type: 'check', question: mc('b8od-c2', 'real-world',
            q('Bữa tối, chị Lan 20 tuổi nói muốn đăng ký hiến tạng. Bà nội không vui, vì trái với điều bà tin. Cả nhà im lặng. Con nói thế nào thì hay nhất?', 'At dinner Lan, who is 20, says she wants to register as an organ donor. Grandma is unhappy, as it goes against her beliefs. Everyone falls silent. What is the best thing for you to say?'), [
              [q('“Bà nghĩ thế là chưa biết thương người khác rồi.”', '“Thinking like that means you don’t care about others.”'), q('Nghe câu ấy, bà có muốn kể tiếp điều bà lo không?', 'After hearing that, would Grandma want to say what worries her?')],
              [q('“Bà kể vì sao bà lo đi ạ, rồi chị cũng kể ý chị nhé.”', '“Grandma, tell us what worries you, then Lan can share too.”'), q('Ai cũng được nói, và chưa ai bị chê.', 'Both get to speak, and nobody has been put down.'), true],
              [q('“Chị cứ đăng ký đi, đừng nói gì với bà là xong ạ.”', '“Just register, and don’t say a word to Grandma.”'), q('Sau này bà mới biết thì bà thấy thế nào?', 'How would Grandma feel on finding out later?')],
              [q('“Chị phải nghe lời bà, từ nay đừng nhắc nữa ạ.”', '“You must do as Grandma says and never mention it again.”'), q('Chị Lan đã là người lớn. Ý của chị có cần được nghe không?', 'Lan is an adult. Doesn’t her view need to be heard?')]
            ], q('Chị Lan có quyền chọn, còn bà có quyền tin điều bà tin. Con không cần phân xử ai đúng. Nghe nhau trước đã, chuyện này không phải quyết ngay trong một bữa cơm.', 'Lan has the right to choose, and Grandma has the right to her beliefs. You do not need to judge. Listen first. This does not have to be settled over one dinner.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hàng trên: một quả thận nối bóng đái, bạch cầu cau mày, lọ thuốc. Hàng dưới: số 18, biển cấm mua bán, một người mỉm cười.', 'Top row: one kidney joined to the bladder, a frowning white blood cell, a medicine bottle. Bottom row: the number 18, a no-sales sign, a smiling person.') },
        keyPoints: [
          { svg: figOne, alt: altOne, text: q('Một quả thận khoẻ đủ lọc máu cho cả cơ thể.', 'One healthy kidney can filter blood for the whole body.') },
          { svg: figMarks, alt: altMarks, text: q('Hệ miễn dịch coi tạng ghép là vật lạ.', 'The immune system treats a transplant as foreign.') },
          { svg: figMed, alt: altMed, text: q('Thuốc chống thải ghép giúp giữ tạng, nhưng dễ nhiễm bệnh hơn.', 'Anti-rejection medicine protects the organ but makes infection easier.') },
          { svg: figAdult, alt: altAdult, text: q('Người hiến phải đủ 18 tuổi và tự nguyện.', 'A donor must be at least 18 and willing.') },
          { svg: figSale, alt: altSale, text: q('Mua bán tạng là phạm luật. Gặp thì kể người lớn.', 'Buying or selling organs is illegal. Tell an adult.') },
          { svg: figTalk, alt: altTalk, text: q('Muốn hiến hay không, ý ai cũng đáng tôn trọng.', 'Donating or not, every choice deserves respect.') }
        ],
        links: [
          { lesson: 'b8-excretion', note: q('Thận lọc máu và làm ra nước tiểu thế nào.', 'How kidneys filter blood and make urine.') },
          { lesson: 'b8-blood-donation', note: q('Hiến máu khác ở chỗ cơ thể tự làm ra máu mới.', 'Giving blood is different: the body makes new blood.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8od-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử trước đây mỗi quả thận của cô Hạnh lọc 50 mL mỗi phút. Cô cho một quả, quả còn lại lọc tăng thêm 40%. Bây giờ cô lọc được bằng bao nhiêu phần trăm lúc còn hai quả?', 'Suppose each of Aunt Hanh’s kidneys filtered 50 mL a minute. She gives one, and the other now filters 40% more. What percentage of her old two-kidney filtering is left?'),
            answer: 70, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 50, feedback: q('Con đã quên phần làm thêm của quả còn lại.', 'You left out the extra work of the kidney that is left.') },
              { value: 140, feedback: q('Con đang so với một quả. Lúc trước cô có mấy quả?', 'You are comparing with one kidney. How many were there before?') },
              { value: 90, feedback: q('40% ở đây là 40% của 50 mL, không phải cộng thẳng 40 vào 50.', 'The 40% is 40% of 50 mL. You cannot just add 40 to 50.') }
            ],
            wrongFeedback: q('Con tính xem quả còn lại giờ lọc bao nhiêu mL, rồi so với tổng của hai quả lúc trước.', 'Find how many mL the kidney now filters, then compare with the total for both kidneys before.'),
            explain: q('Quả còn lại lọc 50 + 20 = 70 mL mỗi phút. Lúc trước hai quả lọc 100 mL. Vậy còn 70%. Số là giả sử, nhưng gần với kết quả đo ở người cho thận. Người khoẻ dùng chừng ấy là đủ.', 'The kidney now filters 50 + 20 = 70 mL a minute. Before, the two filtered 100 mL. So 70% is left. The numbers are made up but close to what is measured in real donors. For a healthy person that is enough.')
          },
          mc('b8od-p2', 'connect',
            q('Nối với bài Hệ bài tiết. Hình vẽ quả thận ghép nằm ở bụng dưới, không nằm cạnh hai quả cũ. Nằm ở đó nó có lọc máu được không?', 'Link to the excretory system. The picture shows a transplanted kidney low in the belly, not beside the two old ones. Can it filter blood down there?'), [
              [q('Không, vì thận phải nằm sát lưng mới lọc được', 'No, a kidney can only filter close to the back'), q('Thận cần thứ gì chảy qua để lọc? Trong hình có thứ ấy không?', 'What must flow through a kidney? Is it there in the picture?')],
              [q('Không, vì nó chưa được nối với hai quả thận cũ', 'No, it is not joined to the two old kidneys'), q('Bình thường hai quả thận có nối với nhau không?', 'Are your two kidneys normally joined to each other?')],
              [q('Có, vì máu vào ra được và nước tiểu có lối xuống', 'Yes, blood gets in and out and urine has a way down'), q('Có đủ ba đường nối thì chỗ nằm không quan trọng lắm.', 'With all three links in place, the exact spot matters little.'), true],
              [q('Có, vì nó hút chất thải thẳng từ ruột ở bên cạnh', 'Yes, it draws waste straight from the gut next to it'), q('Urea tới thận bằng đường nào, qua ruột hay qua máu?', 'How does urea reach a kidney, through the gut or in the blood?')]
            ], q('Mạch đỏ đưa máu tới, mạch xanh đưa máu đã lọc đi, ống vàng dẫn nước tiểu xuống bóng đái. Bụng dưới có mạch máu lớn và gần bóng đái, nên bác sĩ hay đặt thận ghép ở đó.', 'The red vessel brings blood, the blue one takes filtered blood away, and the yellow tube leads urine to the bladder. The lower belly has large blood vessels and is near the bladder, so doctors usually choose it.'),
            { svg: figPlace, alt: q('Phần bụng có hai quả thận cũ màu xám ở trên, một quả thận ghép màu xanh ở dưới, nối với mạch đỏ, mạch xanh và ống vàng xuống bóng đái.', 'The belly with two grey old kidneys above and one green transplanted kidney below, joined to a red vessel, a blue vessel and a yellow tube to the bladder.') }),
          mc('b8od-p3', 'find-error',
            q('Ghép thận được hai năm, chú Tâm thấy khoẻ. Chú bảo: “Quả thận ở trong người chú lâu rồi, cơ thể quen rồi. Chú bỏ thuốc được.” Chú nhầm ở đâu?', 'Two years after the transplant Uncle Tam feels well and says, “This kidney has been inside me for so long that my body is used to it. I can stop the medicine.” What is the mistake?'), [
              [q('Tế bào của quả thận vẫn mang dấu hiệu của cô Hạnh', 'The kidney’s cells still carry Aunt Hanh’s marks'), q('Ở lâu trong người chú, gene của quả thận vẫn thế.', 'However long it stays, the kidney’s genes do not change.'), true],
              [q('Phải đủ năm năm thì cơ thể mới quen được với quả thận', 'It takes a full five years for the body to get used to it'), q('Con thử nghĩ: năm tháng trôi qua thì thứ gì trên tế bào đổi?', 'As years go by, what on the cells would change?')],
              [q('Thuốc ấy đang lọc máu thay cho quả thận mới ghép', 'The medicine is filtering blood in place of the new kidney'), q('Thuốc tác động lên đội bảo vệ hay lên việc lọc máu?', 'Does the medicine act on the defence team or on filtering?')],
              [q('Thiếu thuốc thì quả thận mới sẽ không lớn thêm nữa', 'Without the medicine the new kidney would stop growing'), q('Có phải người ta uống thuốc này để thận to ra không?', 'Is this medicine taken to make the kidney bigger?')]
            ], q('Chú thấy khoẻ một phần là nhờ uống thuốc đều. Tự bỏ thuốc thì nguy cơ thải ghép tăng lên. Muốn đổi gì về thuốc, chú phải hỏi bác sĩ. Nếu lỡ thải ghép mà phát hiện sớm thì thường chữa được.', 'Uncle Tam feels well partly because of taking the medicine regularly. Stopping raises the risk of rejection. Any change has to go through the doctor. If rejection does start and is found early, it can usually be treated.')),
          mc('b8od-p4', 'find-error',
            q('An đọc một bài báo về dự thảo luật, trong đó có ý cho người dưới 18 tuổi đăng ký hiến tạng. An kể cả lớp: “Bọn mình đăng ký được rồi đấy.” An nhầm ở đâu?', 'An reads a news story about a draft law with an idea to let people under 18 register as donors. An tells the class, “We can register now.” What is the mistake?'), [
              [q('Báo viết về luật thì luôn sai, không nên đọc', 'News stories about laws are always wrong, so skip them'), q('Bài báo có nói sai không, hay An hiểu quá điều báo viết?', 'Was the story wrong, or did An read too much into it?')],
              [q('Luật ấy chỉ dành cho các bạn từ lớp 9 trở lên', 'That law is only for students in grade 9 and above'), q('Phần lớn các bạn lớp 9 bao nhiêu tuổi?', 'How old are most grade 9 students?')],
              [q('Muốn đăng ký thì cả lớp phải cùng đi một lượt', 'To register, the whole class has to go together'), q('Hiến hay không là ý của từng người hay của cả lớp?', 'Is donating up to each person or up to a class?')],
              [q('Dự thảo mới là ý đang bàn, chưa phải là luật', 'A draft is only being discussed; it is not yet a law'), q('Muốn biết chắc thì phải xem bản đã được thông qua.', 'To be sure, look at the version that was passed.'), true]
            ], q('Đây là chuyện có thật năm 2026. Quốc hội đã bàn, rồi thông qua bản luật vẫn giữ mốc đủ 18 tuổi. Đọc tin về luật, con xem ngày đăng và xem đó là dự thảo hay luật đã thông qua.', 'This really happened in 2026. The National Assembly discussed the idea, then passed a law that keeps the age at 18. With news about laws, check the date and whether it is a draft or has been passed.')),
          mc('b8od-p5', 'what-if',
            q('Nếu một nước cho mua bán thận tự do như mua bán xe, điều gì dễ xảy ra nhất?', 'If a country let people buy and sell kidneys freely, like cars, what would most likely happen?'), [
              [q('Ai cũng có thận để ghép, giàu hay nghèo đều như nhau', 'Everyone would get a kidney, rich and poor alike'), q('Giá cao thì ai mua nổi, ai không?', 'With a high price, who could pay and who could not?')],
              [q('Người nghèo, người mắc nợ dễ bị ép bán thận của mình', 'Poor people and those in debt could be pushed into selling'), q('Lúc túng thiếu, lời “tự nguyện” có khi không còn là tự nguyện.', 'When someone is desperate, a “free choice” may not be free.'), true],
              [q('Người bán sẽ được khám kĩ hơn, vì đã có tiền trả cho họ', 'Sellers would be checked better, as money is being paid'), q('Người mua bán lo cho sức khoẻ người bán hay lo cho món tiền?', 'Do dealers care more about the seller’s health or the money?')],
              [q('Cơ thể người nhận ít chống lại hơn, vì đã trả tiền rồi', 'The receiver’s body would fight less, as it was paid for'), q('Đội bảo vệ dựa vào tiền hay dựa vào dấu hiệu tế bào?', 'Does the defence team go by money or by marks on cells?')]
            ], q('Vì vậy Tổ chức Y tế Thế giới kêu gọi các nước cấm mua bán tạng, và luật Việt Nam cũng cấm. Người đang túng thiếu cần được giúp, không đáng bị chê.', 'That is why the World Health Organization calls for a ban on buying and selling organs, and Vietnamese law bans it too. People in need deserve help, not blame.')),
          mc('b8od-p6', 'real-world',
            q('Chú Nam nhận lời cho em họ một phần gan. Gần tới ngày mổ, chú lo quá, muốn thôi. Họ hàng bảo: “Đã hứa thì phải làm.” Câu nào đúng?', 'Uncle Nam agreed to give a cousin part of his liver. As the day of the operation comes near, he is very worried and wants to stop. Relatives say, “A promise is a promise.” Which statement is right?'), [
              [q('Chú được đổi ý, và nên nói thật với bác sĩ của mình', 'He may change his mind and should be open with his doctor'), q('Đã là tự nguyện thì phải được dừng lại.', 'If it is a free choice, stopping must be possible.'), true],
              [q('Chú không được đổi ý, vì đã kí vào giấy của bệnh viện', 'He may not change his mind, as he has already signed the papers'), q('Nếu kí rồi là bị buộc phải làm thì có còn tự nguyện không?', 'If signing forced him to go on, would it still be voluntary?')],
              [q('Chú chỉ được đổi ý khi đã tìm ra người khác cho thay', 'He may change his mind only after finding someone else'), q('Tìm người thay có phải việc của chú Nam không?', 'Is finding someone else Uncle Nam’s job?')],
              [q('Chú được đổi ý, nhưng phải đưa tiền bù cho người em', 'He may change his mind but has to pay the cousin money'), q('Hiến tạng có được tính bằng tiền không?', 'Can organ donation be counted in money?')]
            ], q('Lo trước một ca mổ lớn là chuyện bình thường. Bác sĩ có thể giúp chú nói với gia đình. Còn người em vẫn được bác sĩ tìm cách chữa khác.', 'Being worried before a major operation is normal. Doctors can help Uncle Nam talk to the family. The cousin’s doctors will still look for other ways to help.'))
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('b8od-a1', 'real-world',
            q('Chủ nhật con hẹn sang chơi cờ với chú Tâm, người đã ghép thận. Sáng ra con sốt, ho và sổ mũi. Con làm thế nào?', 'You planned to play chess on Sunday with Uncle Tam, who has a transplanted kidney. That morning you have a fever, a cough and a runny nose. What do you do?'), [
              [q('Vẫn sang, vì chú uống thuốc mỗi ngày nên khó bị lây', 'Go anyway; with daily medicine he will hardly catch it'), q('Con nhớ lại xem thuốc của chú làm đội bảo vệ mạnh lên hay dịu xuống.', 'Does that medicine make the defence team stronger or calmer?')],
              [q('Vẫn sang, nhưng nhắc chú bỏ thuốc hôm ấy cho khoẻ', 'Go, but tell him to skip the medicine that day'), q('Bỏ thuốc thì quả thận ghép gặp chuyện gì?', 'What could happen to the kidney without the medicine?')],
              [q('Từ nay thôi không sang nữa, kẻo chú lây bệnh của con', 'Never visit again, in case he catches something from you'), q('Lúc con khoẻ thì sao? Chú có buồn không?', 'What about when you are well? Would he be sad?')],
              [q('Gọi video chơi cờ với chú, khi nào khỏi hẳn mới sang', 'Play chess by video call and visit once you are well'), q('Chú vẫn vui mà đỡ gặp mầm bệnh.', 'He still has fun and meets fewer germs.'), true]
            ], q('Cảm cúm với con có thể nhẹ, nhưng người dùng thuốc chống thải ghép dễ nhiễm bệnh hơn. Khi con khoẻ thì cứ sang chơi, rửa tay sạch trước là được.', 'A cold may be mild for you, but people on anti-rejection medicine catch infections more easily. When you are well, do go and visit. Just wash your hands first.')),
          mc('b8od-a2', 'real-world',
            q('Một trang mạng đăng: “Bé Na cần ghép gan gấp. Chuyển tiền vào tài khoản này!” Bài có tên một bệnh viện lớn. Bố định chuyển ngay. Con góp ý thế nào?', 'A page posts: “Little Na urgently needs a liver transplant. Send money to this account!” It names a big hospital. Dad is about to send money. What do you suggest?'), [
              [q('Chuyển luôn đi bố, bài có tên bệnh viện thì chắc thật rồi', 'Send it now; with a hospital’s name on it, it must be true'), q('Người viết bài có thể tự gõ tên một bệnh viện vào không?', 'Could anyone type a hospital’s name into a post?')],
              [q('Bố gọi hỏi bệnh viện ấy trước, lấy số trên trang chính thức', 'Call that hospital first, using the number on its official site'), q('Hỏi đúng nơi thì biết chắc, và vẫn giúp được người bệnh thật.', 'Asking the right place gives a sure answer and still helps real patients.'), true],
              [q('Bố nhắn hỏi người đăng bài xem chuyện này có thật không', 'Message the person who posted it and ask if it is true'), q('Nếu là bài giả thì người ấy sẽ trả lời bố thế nào?', 'If the post is fake, what will that person answer?')],
              [q('Bố chia sẻ bài cho thật nhiều người, rồi hẵng tìm hiểu sau', 'Share the post widely first and look into it later'), q('Nếu là bài giả thì những người bạn của bố sẽ ra sao?', 'If it is fake, what happens to Dad’s friends?')]
            ], q('Đã có kẻ mượn tên bệnh viện để xin tiền. Gọi hỏi chỉ mất vài phút. Nếu chuyện là thật, bệnh viện sẽ chỉ cách giúp an toàn. Mình cẩn thận chứ không phải hết thương người.', 'Some people have used hospitals’ names to ask for money. A call takes only a few minutes. If the story is true, the hospital can show a safe way to help. Being careful does not mean you have stopped caring.')),
          {
            id: 'b8od-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân định đăng lên nhóm lớp: “Ai không đăng ký hiến tạng là ích kỉ. Cả lớp mình đăng ký ngay hôm nay đi!” Bạn hỏi con trước khi đăng. Con trả lời bạn thế nào?', 'Your best friend wants to post in the class group: “Anyone who won’t register as an organ donor is selfish. Let’s all register today!” Your friend asks you first. What do you say?'),
            points: [
              q('Nhận ra ý tốt của bạn, rồi chỉ chỗ sai: cả lớp chưa đủ 18 tuổi nên chưa đăng ký.', 'Notice the good intention, then point out the mistake: the class is under 18.'),
              q('Nói vì sao không nên gọi ai là ích kỉ: mỗi người có lí do riêng.', 'Say why nobody should be called selfish: people have their own reasons.'),
              q('Gợi ý một cách viết khác tử tế hơn, hoặc một việc vừa sức.', 'Suggest a kinder way to write it, or something your age can do.')
            ],
            model: q('Cậu muốn giúp người bệnh, tớ quý lắm. Nhưng bọn mình chưa đủ 18 tuổi nên chưa đăng ký đâu. Với lại mỗi người có lí do riêng, gọi họ là ích kỉ thì buồn lắm, lỡ nhà bạn nào đang có người ốm. Hay mình đăng: “Tớ vừa học về ghép thận, ai muốn nghe tớ kể không?”', 'I know you want to help sick people, and I like that about you. But we are under 18, so we can’t register. And everyone has their own reasons. Calling them selfish would hurt, especially if someone’s family member is ill. How about this: “I’ve just learned how kidney transplants work. Anyone want to hear about it?”'),
            explain: q('Một người không hiến tạng vẫn có thể rất tốt bụng. Quyết định này là của người lớn, sau khi tìm hiểu kĩ và nói chuyện với gia đình.', 'A person who does not donate can still be very kind. This is a decision for adults, after learning about it and talking with their families.')
          }
        ],
        mission: q('Kể cho một người trong nhà nghe vì sao người ghép thận phải uống thuốc mỗi ngày. Rồi hỏi: “Bố mẹ từng nghe chuyện gì về ghép tạng chưa ạ?” Con chỉ cần lắng nghe, không cần ai phải quyết định gì.', 'Tell someone at home why a person with a transplanted kidney takes medicine every day. Then ask, “Have you ever heard a story about transplants?” Just listen. Nobody has to decide anything.')
      },
      review: {
        cards: [
          { id: 'b8od-r1', front: q('Vì sao một người khoẻ mạnh sống được với một quả thận?', 'Why can a healthy person live with one kidney?'), back: q('Một quả khoẻ đủ sức lọc máu cho cả cơ thể. Quả còn lại lớn thêm và lọc nhiều hơn trước. Mỗi năm cần khám lại.', 'One healthy kidney can filter for the whole body. It grows and filters more than before. A yearly check-up is needed.') },
          { id: 'b8od-r2', front: q('Vì sao cơ thể có thể thải tạng ghép?', 'Why may a body reject a transplant?'), back: q('Tế bào của tạng mang dấu hiệu của người cho. Hệ miễn dịch thấy lạ nên chống lại.', 'The organ’s cells carry the giver’s marks. The immune system finds them foreign and fights them.') },
          { id: 'b8od-r3', front: q('Thuốc chống thải ghép có lợi gì, có hại gì?', 'What is good and bad about anti-rejection medicine?'), back: q('Thuốc làm hệ miễn dịch dịu lại nên giữ được tạng ghép. Nhưng người uống dễ nhiễm bệnh hơn. Không được tự ý bỏ thuốc.', 'It calms the immune system and protects the transplant, but infections come more easily. Never stop it without a doctor.') },
          { id: 'b8od-r4', front: q('Ở Việt Nam, ai được hiến tạng?', 'Who may donate organs in Vietnam?'), back: q('Người từ đủ 18 tuổi, tự mình muốn, không ai ép. Đổi ý cũng được. Trẻ em không đăng ký.', 'People aged 18 or over who choose it freely. They may change their minds. Children do not register.') },
          { id: 'b8od-r5', front: q('Thấy tin rủ mua bán thận trên mạng thì con làm gì?', 'What do you do about an online offer to buy or sell a kidney?'), back: q('Không trả lời, không cho thông tin của mình. Kể ngay với bố mẹ hoặc thầy cô. Mua bán tạng là phạm luật.', 'Do not reply or give your details. Tell your parents or a teacher at once. Trading organs is against the law.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
