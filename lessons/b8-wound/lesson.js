/* Lesson: b8-wound — Đứt tay, vì sao máu tự ngừng: tiểu cầu, sợi tơ máu, vảy và da mới; chăm vết đứt nhỏ, khi nào cần người lớn hay bác sĩ (KHTN 8, Bài 33). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang):
 * - Mạch bị thương co lại làm máu ra chậm, tiểu cầu bám vào chỗ hỏng rồi dính vào nhau, sợi fibrin thành lưới giữ thêm tiểu cầu và tế bào máu, cục máu tan khi mạch lành; cục máu đông trong mạch não, mạch tim gây đột quỵ, nhồi máu cơ tim:
 *   MSD Manual, How Blood Clots (2025-09, cập nhật 2026-07), https://www.msdmanuals.com/home/blood-disorders/blood-clotting-process/how-blood-clots . Thuật ngữ: MSD tiếng Việt, Tổng quan về cầm máu (2025-09),
 *   https://www.msdmanuals.com/vi/professional/huyết-học-và-ung-thư-học/cầm-máu/tổng-quan-về-cầm-máu .
 * - Tiểu cầu bám ở chỗ mạch rách lộ sợi collagen, nút tiểu cầu chỉ là tạm, lớp lót mạch lành có chất chống đông, lưới fibrin giữ hồng cầu: Lumen Learning, Hemostasis, https://courses.lumenlearning.com/nemcc-ap2/chapter/hemostasis/ .
 * - Máu bắt đầu đông trong vài phút hay sớm hơn, vảy che mầm bệnh, 2–5 ngày đầu hơi sưng, đỏ, đau, mô mới mọc chừng 3 tuần, gãi hay bóc vảy cản lành và để sẹo: MedlinePlus, How wounds heal (2026-04-11), https://medlineplus.gov/ency/patientinstructions/000741.htm .
 * - Rửa tay trước, ép trực tiếp, gọi cấp cứu khi chảy nhiều hoặc ép khoảng 10 phút chưa ngừng, không khều dị vật, đi khám khi vết sâu, bị cắn, giẫm đinh, có dấu hiệu nhiễm trùng: MedlinePlus, Cuts and puncture wounds (2025-10-14), https://medlineplus.gov/ency/article/000043.htm .
 * - Ép bằng khăn sạch, giơ tay cao, rửa bằng nước máy, xà phòng cho vùng da quanh, băng sạch và khô; còn bẩn sau khi rửa thì đi khám; máu phun thành tia hay không ngừng thì gọi cấp cứu: NHS (2026-04-02), https://www.nhs.uk/conditions/cuts-and-grazes/ .
 * - Giữ ẩm và băng, vết đóng vảy lâu lành hơn, thay băng mỗi ngày: AAD (2025-07-02), https://www.aad.org/public/everyday-care/injured-skin/burns/wound-care-minimize-scars .
 * - Oxy già diệt vi khuẩn nhưng hại cả mô lành, có thể làm chậm lành: Cleveland Clinic (2026-08-27), https://newsroom.clevelandclinic.org/2026/08/27/treating-wounds-why-hydrogen-peroxide-is-not-recommended . Không dùng oxy già hay cồn; đắp thuốc lá, đường là sai lầm; vết sâu, bẩn thì xem lại mũi uốn ván:
 *   Bệnh viện Tâm Anh (2025-06-10), https://tamanhhospital.vn/vet-thuong/ ; ép 3–5 phút, rửa, băng: https://tamanhhospital.vn/so-cuu-vet-thuong/ (2025-06-01). Không tự đắp lá, có người tử vong vì uốn ván: Bệnh viện đa khoa tỉnh Cao Bằng, qua báo Đại biểu Nhân dân (2026-06-06), https://daibieunhandan.vn/dap-la-chua-vet-thuong-benh-nhan-tu-vong-vi-uon-van-10419439.html .
 * - Bào tử uốn ván có trong đất, tro, phân, trên da, đồ gỉ; không lây từ người sang người; cần đủ các mũi vaccine: WHO, Tetanus (2026-07-15), https://www.who.int/news-room/fact-sheets/detail/tetanus . Vết đâm sâu, vết dính đất dễ bị hơn: CDC (2026-09-08), https://www.cdc.gov/tetanus/about/index.html .
 * - Bị con vật cắn: rửa với xà phòng ít nhất 15 phút rồi đi khám ngay, mèo cũng truyền dại: WHO, Rabies (2026-09-17), https://www.who.int/news-room/fact-sheets/detail/rabies .
 * - Bệnh máu khó đông: thiếu một yếu tố đông máu nên máu lâu đông, chữa bằng cách truyền yếu tố ấy: MedlinePlus, Hemophilia (2025-02-03), https://medlineplus.gov/ency/article/000537.htm .
 * Việt Nam và nước ngoài: Tâm Anh dặn ép 3–5 phút, MedlinePlus dặn quá khoảng 10 phút chưa ngừng thì gọi cấp cứu; bài dạy ép liền tay và mốc 10 phút. Kem đánh răng: chưa tìm được trang của cơ quan y tế nói riêng về vết đứt.
 * Tên, chuyện và số đo của các bạn trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-wound/repair-lab'].model.draw;
  var path = D.path, shape = D.shape, dot = D.dot, box = D.box, put = D.put, vessel = D.vessel, skin = D.skin, finger = D.finger;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', PINK = '#9d174d', TEAL = '#0f766e', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (mm|phút|ngày|tuần|minutes|days|weeks)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function cross(x, y, k) { return path('M' + (x - 26 * k) + ',' + (y - 26 * k) + ' L' + (x + 26 * k) + ',' + (y + 26 * k) + ' M' + (x + 26 * k) + ',' + (y - 26 * k) + ' L' + (x - 26 * k) + ',' + (y + 26 * k), '#dc2626', 7); }
  function mango(x, y, k) { return put(x, y, k, shape('M-34,4 Q-30,-30 6,-26 Q40,-20 34,8 Q26,32 -8,28 Q-34,26 -34,4 Z', '#fbbf24', '#b45309') + path('M4,-26 Q6,-36 14,-38', '#166534', 5)); }
  function germ(x, y) { return dot(x, y, 8, '#86efac', GREEN, 'germ') + path('M' + x + ',' + (y - 8) + ' v-6 M' + x + ',' + (y + 8) + ' v6 M' + (x - 8) + ',' + y + ' h-6 M' + (x + 8) + ',' + y + ' h6', GREEN, 2.5); }
  function soap(x, y) { return box(x - 24, y - 14, 48, 28, '#a5f3fc', '#0e7490', 9) + dot(x - 22, y - 24, 6, '#ffffff', '#0e7490') + dot(x - 6, y - 30, 8, '#ffffff', '#0e7490') + dot(x + 12, y - 25, 5, '#ffffff', '#0e7490'); }
  function hand(x, y) { return put(x, y, 1, shape('M-34,26 V-4 Q-34,-12 -26,-12 V-30 Q-26,-38 -18,-38 Q-10,-38 -10,-30 V-36 Q-10,-44 -2,-44 Q6,-44 6,-36 V-30 Q6,-38 14,-38 Q22,-38 22,-30 V-10 Q34,-20 38,-10 L22,26 Z', '#f5d0b0')); }
  function syringe(x, y) { return box(x - 34, y - 11, 52, 22, '#dbeafe', LINE, 4) + path('M' + (x + 18) + ',' + y + ' H' + (x + 46), LINE, 3) + path('M' + (x - 34) + ',' + y + ' H' + (x - 50) + ' M' + (x - 50) + ',' + (y - 10) + ' V' + (y + 10), LINE, 5) + path('M' + (x - 16) + ',' + (y - 11) + ' v9 M' + (x - 2) + ',' + (y - 11) + ' v9', BLUE, 2.5); }
  function thermo(x, y) { return box(x - 7, y - 40, 14, 56, '#ffffff', LINE, 7) + dot(x, y + 24, 13, '#ef4444') + path('M' + x + ',' + (y + 14) + ' V' + (y - 24), '#ef4444', 6); }
  /** Skin seen from above: a closed cut with a red border `r` px wide on each side. */
  function sore(x, y, r) { return box(x - 62, y - 50, 124, 100, '#fde3cc', '#d6a77a', 10) + '<ellipse class="redness" cx="' + x + '" cy="' + y + '" rx="' + (24 + r) + '" ry="' + (4 + r) + '" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/>' + path('M' + (x - 24) + ',' + y + ' H' + (x + 24), '#7f1d1d', 5, ' stroke-linecap="round"'); }

  var figHook = card(put(130, 76, 1.3, finger('cut')) + mango(318, 58, 1) + box(262, 104, 92, 52, '#ffffff', '#64748b', 4) + path('M278,104 V156 M338,104 V156 M262,118 H354 M262,142 H354', '#93c5fd', 3) + lab(124, 148, 'vết đứt', 'the cut', RED) + lab(308, 190, 'khăn sạch', 'clean cloth'), 226);
  var figNarrow = card(put(200, 62, 0.92, vessel({ half: 24 })) + put(200, 206, 0.92, vessel({ half: 11, gap: 26, leak: 2 })) + lab(200, 122, 'lúc thường', 'normal', GREEN) + lab(200, 254, 'vừa đứt, mạch co lại', 'just cut, it narrows', RED), 290);
  var figPlug = card(put(200, 106, 0.95, vessel({ half: 22, gap: 28, plt: 7 })) + path('M222,72 L262,40', LINE, 2) + lab(272, 34, 'tiểu cầu', 'platelets', OCHRE, 'start') + lab(200, 172, 'cái nút tạm', 'a plug for now'), 208);
  var figNet = card(put(200, 112, 1.05, vessel({ half: 22, gap: 28, plt: 7, net: true })) + path('M228,72 L238,42', LINE, 2) + lab(248, 34, 'sợi tơ máu', 'fibrin', TEAL, 'start') + lab(200, 184, 'lưới sợi', 'a net of threads', TEAL), 220);
  var figClot = card(put(200, 112, 1.55, '<g>' + vesselCut() + '</g>') + lab(200, 206, 'cục máu đông', 'a blood clot', RED), 242);
  function vesselCut() { return box(-104, -42, 76, 12, '#fb923c', '#9a3412') + box(28, -42, 76, 12, '#fb923c', '#9a3412') + box(-104, 34, 208, 12, '#fb923c', '#9a3412') + [[-14, -30], [15, -26], [0, -12], [-10, -46], [13, -44]].map(function (p) { return D.redCell(p[0], p[1], 'held'); }).join('') + [[-24, -20], [24, -12], [1, -36], [-2, -55], [-12, 0], [18, 2]].map(function (p) { return D.platelet(p[0], p[1]); }).join('') + path('M-34,-52 L32,-4 M-34,-30 L34,-46 M-30,-8 L32,-28 M-18,-60 L8,10 M20,-60 L-20,8 M-4,-62 L26,8', TEAL, 2.5, ' class="net"'); }
  var figScab = card(put(200, 60, 0.95, skin({ open: 57, scab: true })) + germ(168, 22) + germ(236, 20) + germ(202, 14) + path('M250,48 L282,32', LINE, 2) + lab(312, 34, 'vảy', 'scab', '#7c2d12') + lab(200, 164, 'chỗ non được che', 'the soft spot is covered', GREEN), 200);
  var figHeal = card(put(200, 40, 0.95, skin({ open: 76, fresh: 2, scab: true })) + S.arrow(138, 128, 176, 128, PINK, 4) + S.arrow(262, 128, 224, 128, PINK, 4) + lab(200, 164, 'da mới bò vào', 'new skin creeps in', PINK), 200);
  var figFriend = card(put(200, 60, 0.98, vessel({ half: 22, gap: 26, plt: 7, net: true, held: true })) + lab(200, 130, 'ở vết đứt, có ích', 'at a cut, it helps', GREEN), 166);
  var figWash = card(put(118, 44, 1, D.tap()) + D.water(131, 62, 26) + hand(128, 142) + soap(238, 128) + path('M300,14 V166', '#cbd5e1', 2) + put(350, 86, 0.62, finger('cut')) + cross(350, 86, 1) + lab(170, 198, 'rửa tay trước', 'wash hands first', BLUE), 234);
  var figPress = card(put(170, 96, 1.4, finger('gauze')) + S.arrow(150, 16, 150, 46, RED, 6) + S.arrow(320, 128, 320, 58, BLUE, 6) + lab(160, 166, 'ép liền tay', 'keep pressing', RED) + lab(328, 166, 'giơ cao', 'hold up', BLUE), 202);
  var figRinse = card(put(150, 44, 1.1, D.tap()) + D.water(165, 62, 40) + put(140, 126, 1.1, finger('cut')) + [[196, 158], [218, 146], [180, 164]].map(function (p) { return dot(p[0], p[1], 3.5, '#a16207', '#713f12'); }).join('') + lab(300, 88, 'nước sạch', 'clean water', BLUE) + lab(290, 172, 'trôi đất cát', 'dirt goes', OCHRE), 208);
  var figCover = card(put(120, 74, 1.35, finger('plaster')) + path('M330,47.8 A28,28 0 1 1 302,47.8', GREEN, 6) + path('M286.5,48.6 L304,46.6 L295.4,62', GREEN, 6) + lab(120, 146, 'băng sạch', 'clean cover') + lab(316, 146, 'mỗi ngày', 'every day', GREEN), 182);
  var figTetanus = card(shape('M14,112 Q60,96 110,110 Q160,98 206,112 V150 H14 Z', '#a16207', '#713f12') + germ(52, 128) + germ(96, 134) + germ(140, 126) + germ(182, 134) + path('M84,30 L112,104 M74,34 L94,26', '#64748b', 7) + syringe(316, 96) + path('M236,16 V156', '#cbd5e1', 2) + lab(110, 180, 'trong đất', 'in soil', OCHRE) + lab(318, 180, 'vaccine', 'vaccination', BLUE), 216);
  var figInfect = card(sore(84, 66, 6) + S.arrow(154, 66, 186, 66, LINE) + sore(256, 66, 30) + thermo(362, 66) + lab(84, 146, 'hơi đỏ', 'a bit red', GREEN) + lab(256, 146, 'đỏ lan', 'spreading', RED) + lab(356, 146, 'sốt', 'fever', RED), 182);
  var figCall = card(put(72, 74, 1.05, D.clock()) + lab(78, 148, '10 phút', '10 minutes') + put(206, 74, 0.9, finger('gauze')) + S.arrow(270, 74, 298, 74, LINE) + put(344, 74, 1.1, D.phone()) + same(344, 156, '115', RED), 186);
  var figSummary = card(lab(200, 32, 'máu tự vá', 'blood does the patching') + put(200, 118, 0.86, vessel({ half: 20, gap: 28, plt: 7, net: true, held: true })) + S.arrow(200, 166, 200, 192, LINE) + put(200, 220, 0.86, skin({ open: 57, fresh: 1, scab: true })) + lab(200, 324, 'vảy che, da mọc', 'scab covers, skin grows', PINK) +
    path('M20,364 H380', '#94a3b8', 2) + put(80, 414, 0.8, finger('gauze')) + S.arrow(136, 414, 156, 414, LINE) + put(202, 398, 0.8, D.tap()) + D.water(213, 412, 30) + S.arrow(250, 414, 270, 414, LINE) + put(334, 414, 0.8, finger('plaster')) + lab(76, 474, 'ép', 'press', RED) + lab(204, 474, 'rửa', 'rinse', BLUE) + lab(334, 474, 'băng', 'cover', GREEN), 510);

  /* p2: a graze seen from above on a millimetre ruler, 40 px = 1 mm, 0 at x = 40; raw from 2 mm to 6 mm. */
  var figRuler = card(box(14, 18, 372, 92, '#fde3cc', '#d6a77a', 8) + box(120, 18, 160, 92, '#fca5a5', '#b91c1c', 0, 'raw') + S.arrow(130, 64, 164, 64, INK, 4) + S.arrow(270, 64, 236, 64, INK, 4) + box(14, 122, 372, 62, '#fef9c3', '#a16207', 4) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return path('M' + (40 + 40 * n) + ',122 V138', INK, 2.5, ' class="tick"') + same(40 + 40 * n, 166, String(n)); }).join('') + lab(200, 214, 'thước mm', 'ruler in mm'), 250);
  /* p5: width of the red border each evening, 22 px = 1 mm. */
  var WIDE = [3, 3, 2, 6];
  var figDays = card(path('M54,20 V176 H384', INK, 3) + [2, 4, 6].map(function (n) { return path('M48,' + (176 - 22 * n) + ' H54', INK, 3) + same(30, 184 - 22 * n, String(n)); }).join('') + WIDE.map(function (w, i) { return '<rect class="day" x="' + (80 + 78 * i) + '" y="' + (176 - 22 * w) + '" width="40" height="' + 22 * w + '" fill="#fca5a5" stroke="#b91c1c" stroke-width="2.5"/>' + same(100 + 78 * i, 206, String(i + 1)); }).join('') + lab(160, 32, 'viền đỏ (mm)', 'red border (mm)') + lab(216, 236, 'buổi tối thứ', 'evening number'), 272);

  var altPlug = q('Thành mạch rách một chỗ. Nhiều tiểu cầu hình sao dính chồng lên nhau ở đó.', 'The vessel wall is torn in one place. Many star-shaped platelets are stuck together there.');
  var altClot = q('Chỗ rách phóng to: các sợi đan thành lưới, giữ tiểu cầu và hồng cầu.', 'The tear enlarged: threads cross in a net and hold platelets and red cells.');
  var altHeal = q('Da nhìn cắt ngang: vảy ở trên, tế bào mới bò từ hai mép vào giữa.', 'Skin from the side: a scab on top, new cells creeping in from both edges.');
  var altPress = q('Một ngón tay được ép bằng gạc, mũi tên ép xuống và mũi tên giơ tay lên cao.', 'A finger pressed with gauze, one arrow pressing down and one showing the hand held up.');
  var altCover = q('Ngón tay dán băng cá nhân, bên cạnh là mũi tên vòng tròn.', 'A finger with a plaster, beside a circular arrow.');
  var altCall = q('Đồng hồ tô 10 phút, ngón tay ép gạc, điện thoại và số 115.', 'A clock with 10 minutes shaded, a finger under gauze, a phone and the number 115.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-wound',
    version: 1,
    minutes: 30,
    summary: q('Điều gì xảy ra ở một vết đứt nhỏ, từ giọt máu đầu tiên tới lúc da liền? Con chăm vết ấy thế nào, và khi nào phải gọi người giúp?', 'What happens at a small cut, from the first drop of blood to healed skin? How do you care for it, and when do you need help?'),
    terms: [q('tiểu cầu', 'platelet'), q('sợi tơ máu (fibrin)', 'fibrin thread'), q('cục máu đông', 'blood clot'), q('vảy', 'scab'), q('gạc', 'gauze'), q('nhiễm trùng', 'infection'), q('uốn ván', 'tetanus')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa học tự nhiên - KNTT', verified: '2026-12-26', title: q('Quá trình đông máu', 'How blood clots (Vietnamese)'), url: 'https://www.youtube.com/watch?v=7-nbWXxbbaA' },
      { kind: 'video', lang: 'vi', source: 'Bệnh Viện Hoàn Mỹ Đà Nẵng', verified: '2026-12-26', title: q('Sơ cứu vết thương chảy máu', 'First aid for a bleeding wound (Vietnamese)'), url: 'https://www.youtube.com/watch?v=6a3ge4UD4Lc' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Vết thương tự lành thế nào (tiếng Anh)', 'How a wound heals itself'), url: 'https://www.youtube.com/watch?v=TLVwELDMDWs' }
    ],
    steps: {
      hook: {
        scenario: q('Lan gọt xoài, lưỡi dao chạm vào đầu ngón tay. Máu rịn ra. Lan lấy khăn sạch ép chặt. Vài phút sau, mở khăn ra thì máu đã ngừng.', 'Lan is peeling a mango when the blade touches a fingertip. Blood oozes out. Lan presses a clean cloth on it. A few minutes later the cloth comes off, and the bleeding has stopped.'),
        prompt: q('Nếu nhìn thật gần, con sẽ thấy gì ở chỗ đứt lúc này?', 'If you looked very closely, what would you see at the cut now?'),
        figure: { svg: figHook, alt: q('Ngón tay có vết đứt nhỏ, quả xoài và chiếc khăn sạch gấp gọn.', 'A finger with a small cut, a mango and a folded clean cloth.') },
        options: [
          { text: q('Máu gặp gió khô lại, như vũng nước bốc hơi', 'Blood dried by the air, like a puddle drying up') },
          { text: q('Một cái nút do chính máu vừa làm ra', 'A plug that the blood itself has just made') },
          { text: q('Hai mép da đã dính liền lại như cũ', 'Two edges of skin joined up again as before') }
        ],
        answer: 1,
        reveal: q('Máu tự làm ra một cái nút. Vết đứt trong miệng lúc nào cũng ướt mà máu vẫn ngừng được, nên đâu phải nhờ gió. Đồ nghề để vá có sẵn trong máu con. Vậy nó làm việc thế nào?', 'The blood makes its own plug. A cut inside the mouth is always wet, yet it stops bleeding too, so the air is not the reason. Your blood carries its own repair kit. How does it work?')
      },
      explore: {
        intro: q('Các chuyện dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-wound/repair-lab',
        tasks: [
          { id: 'b8wd-t1', auto: true, text: q('Mở Ai làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who does this job? Get 4 cases right on the first guess.') },
          { id: 'b8wd-t2', auto: true, text: q('Mở Tự lo hay gọi giúp? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Manage it or get help? Get 4 cases right on the first guess.') },
          { id: 'b8wd-t3', auto: false, text: q('Ấn nhẹ lên móng tay cho trắng ra rồi thả. Lúc ấn, máu ở đó nhiều lên hay ít đi? Nghĩ xong thì đánh dấu.', 'Press gently on a fingernail until it turns pale, then let go. While you press, is there more blood there or less? Tick when you have thought about it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Máu vá chỗ rách', 'Blood patches the tear'),
            items: [
              { svg: figNarrow, alt: q('Trên: mạch máu lành, lòng rộng. Dưới: mạch vừa đứt, lòng hẹp lại, vài giọt máu rỉ ra.', 'Top: a healthy vessel, wide inside. Bottom: a vessel just cut, narrower, with a few drops leaking.'), text: q('Mạch máu nhỏ vừa đứt thì co hẹp lại ngay. Máu thoát ra chậm hơn.', 'A small vessel narrows as soon as it is cut. Blood escapes more slowly.') },
              { svg: figPlug, alt: altPlug, text: q('Tiểu cầu là những mảnh tế bào bé xíu. Chúng bám vào mép rách, rồi dính chồng lên nhau thành cái nút tạm.', 'Platelets are tiny pieces of cells. They cling to the torn edge, then to each other, and form a plug for now.') },
              { svg: figNet, alt: q('Các sợi mảnh chằng ngang dọc qua đám tiểu cầu ở chỗ rách.', 'Thin threads run across the heap of platelets at the tear.'), text: q('Một chất tan trong huyết tương biến thành sợi tơ máu, còn gọi là fibrin. Các sợi đan thành lưới.', 'A substance dissolved in the plasma turns into threads called fibrin. The threads weave a net.') },
              { svg: figClot, alt: altClot, text: q('Lưới giữ chặt tiểu cầu và hồng cầu. Đó là cục máu đông, bịt kín chỗ rách.', 'The net holds platelets and red cells tight. This is a blood clot, and it seals the tear.') },
              { svg: figScab, alt: q('Da nhìn cắt ngang: lớp vảy nâu che chỗ hở, mầm bệnh nằm bên ngoài.', 'Skin from the side: a brown scab covers the gap and germs stay outside.'), text: q('Mặt ngoài cục máu khô lại thành vảy. Vảy che chỗ non bên dưới khỏi mầm bệnh.', 'The outside of the clot dries into a scab. It shields the soft spot below from germs.') },
              { svg: figHeal, alt: altHeal, text: q('Bên dưới, mạch máu được nối lại. Tế bào da ở mép phân chia, bò dần vào giữa. Kín rồi thì vảy tự rơi.', 'Underneath, vessels are repaired. Skin cells at the edges divide and creep inwards. Once the gap is closed, the scab falls off by itself.') }
            ]
          },
          { type: 'check', question: mc('b8wd-c1', 'explain',
            q('Tiểu cầu và chất làm ra sợi tơ lúc nào cũng trôi trong máu. Vậy sao ngày thường, máu trong người con không đông lại?', 'Platelets and the substance that makes the threads are always drifting in your blood. So why doesn’t the blood inside you clot on an ordinary day?'), [
              [q('Vì hồng cầu quá đông, tiểu cầu không gặp được nhau', 'Because red cells crowd in and keep platelets apart'), q('Ở vết đứt cũng đầy hồng cầu mà tiểu cầu vẫn tụ lại được đấy thôi.', 'There are plenty of red cells at a cut too, and platelets still gather there.')],
              [q('Vì ở trong người tối và ấm nên sợi tơ không mọc được', 'Because it is dark and warm inside, so no threads can grow'), q('Bên trong một vết đứt sâu cũng tối và ấm. Máu ở đó có đông không?', 'It is dark and warm inside a deep cut too. Does blood clot there?')],
              [q('Vì mặt trong của mạch lành không làm tiểu cầu bám vào', 'Because the lining of a healthy vessel gives them nothing to cling to'), q('Phải có chỗ hỏng thì việc vá mới bắt đầu.', 'Repair starts only where there is damage.'), true],
              [q('Vì tim lọc bỏ hết tiểu cầu mỗi lần máu chảy qua', 'Because the heart filters out platelets each time blood passes'), q('Nếu bị lọc hết thì lúc đứt tay, tiểu cầu ở đâu ra?', 'If they were all filtered out, where would they come from when you cut a finger?')]
            ], q('Lớp lót trơn của mạch lành còn có chất chống đông. Khi thành mạch rách, lớp bên dưới lộ ra, tiểu cầu mới bám vào. Nhờ vậy nút chỉ mọc ở chỗ cần vá.', 'The smooth lining of a healthy vessel also carries substances that oppose clotting. When the wall tears, the layer beneath is exposed and platelets cling to it. So a plug forms only where it is needed.')) },
          { type: 'callout', kind: 'tip', text: q('Cục máu đông ở vết đứt là có ích. Nếu nó hình thành trong mạch chưa hề đứt, nó có thể làm tắc mạch não hay mạch tim.', 'A clot at a cut is helpful. If one forms inside a vessel that was never cut, it can block blood to the brain or the heart.') },
          {
            type: 'chain',
            title: q('Chăm một vết đứt nhỏ', 'Caring for a small cut'),
            items: [
              { svg: figWash, alt: q('Bàn tay rửa dưới vòi nước với xà phòng. Bên cạnh, ngón tay bị thương có dấu gạch chéo: đừng chạm tay trần.', 'A hand washed under a tap with soap. Beside it a cut finger is crossed out: no bare touch.'), text: q('Rửa tay bằng xà phòng trước. Nếu bạn chảy máu, con đừng chạm tay trần vào máu, gọi người lớn tới.', 'Wash your hands with soap first. If a friend is bleeding, do not touch the blood with bare hands; call an adult.') },
              { svg: figPress, alt: altPress, text: q('Ép gạc hay khăn sạch lên vết, ép liền mấy phút, đừng nhấc ra xem. Đứt ở tay thì giơ tay cao.', 'Press clean gauze or cloth on the cut for several minutes. Do not lift it to look. For a cut hand, hold it up.') },
              { svg: figRinse, alt: q('Ngón tay có vết đứt dưới vòi nước, mấy hạt đất trôi ra.', 'A cut finger under running water, with grains of dirt washing away.'), text: q('Máu ngừng rồi thì rửa vết dưới vòi nước sạch cho trôi đất cát. Rửa vùng da xung quanh bằng xà phòng.', 'Once the bleeding stops, rinse the cut under clean running water until the dirt is gone. Wash the skin around it with soap.') },
              { svg: figCover, alt: altCover, text: q('Băng bằng gạc hay băng cá nhân sạch. Thay băng mỗi ngày, và khi băng bị ướt hay bẩn.', 'Cover it with clean gauze or a plaster. Change it every day, and whenever it gets wet or dirty.') },
              { svg: figTetanus, alt: q('Vi khuẩn trong đất quanh một chiếc đinh. Bên phải là ống tiêm vaccine.', 'Bacteria in soil around a nail. On the right, a vaccine syringe.'), text: q('Vi khuẩn uốn ván có trong đất, phân và trên đồ gỉ. Bệnh rất nặng, nhưng tiêm đủ vaccine thì phòng được.', 'Tetanus bacteria live in soil, in dung and on rusty things. The disease is very serious, but full vaccination protects against it.') },
              { svg: figInfect, alt: q('Vết đứt có viền đỏ hẹp, rồi viền đỏ rộng ra. Bên cạnh là nhiệt kế báo sốt.', 'A cut with a narrow red border, then a wide one. Beside it a thermometer shows fever.'), text: q('Vài ngày đầu vết hơi đỏ, hơi sưng là thường. Đau tăng, nóng, có mủ hay sốt thì phải đi khám.', 'Slight redness and swelling are normal in the first days. More pain, heat, pus or a fever means seeing a doctor.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Máu vọt thành tia, hoặc ép liền 10 phút vẫn chảy thì gọi 115. Vết sâu, há miệng hay do con vật cắn thì đi khám ngay.', 'If blood spurts, or still flows after 10 minutes of steady pressing, call 115. A deep or gaping cut, or an animal bite, needs a doctor at once.') },
          { type: 'callout', kind: 'myth', text: q('Đắp thuốc lào, lá nhai hay kem đánh răng cho mau cầm máu? Đừng. Những thứ ấy không sạch, có thể làm vết nhiễm trùng.', 'Put tobacco, chewed leaves or toothpaste on a cut to stop the blood? Don’t. They are not clean and may cause an infection.') },
          { type: 'callout', kind: 'myth', text: q('Để hở cho thoáng thì mau lành? Chưa chắc. Vết nhỏ đã rửa sạch, được băng và không bị khô thường lành nhanh hơn.', 'Does a cut heal faster left open to the air? Not really. A small clean cut that is covered and does not dry out usually heals faster.') },
          { type: 'check', question: mc('b8wd-c2', 'real-world',
            q('Con ngã ở sân. Rửa kĩ dưới vòi nước rồi mà một viên sạn vẫn nằm sâu trong vết. Con làm gì tiếp?', 'You fall in the yard. After a good rinse under the tap, one bit of grit is still deep in the wound. What do you do next?'), [
              [q('Để yên viên sạn, nhờ người lớn đưa đi khám', 'Leave the grit alone and ask an adult to take you to a doctor'), q('Nhân viên y tế có dụng cụ sạch để lấy nó ra.', 'Health workers have clean tools to take it out.'), true],
              [q('Lấy tăm khều nhẹ cho tới khi sạn rơi ra', 'Pick at it gently with a toothpick until it comes out'), q('Đầu tăm có sạch không? Lỡ tay thì viên sạn đi về phía nào?', 'Is the toothpick clean? If your hand slips, which way does the grit go?')],
              [q('Dán băng thật kín, chờ vài hôm sạn tự trồi ra', 'Seal it with a plaster and wait for the grit to work its way out'), q('Trong mấy hôm ấy, chất bẩn trên viên sạn ở chỗ nào?', 'During those days, where is the dirt that came in on the grit?')],
              [q('Chà khăn thật mạnh cho sạn bật ra khỏi vết', 'Rub hard with a towel so the grit comes flying out'), q('Con nghĩ xem cái nút máu vừa làm xong sẽ ra sao.', 'Think about what happens to the plug the blood has just made.')]
            ], q('Rửa kĩ rồi mà vết vẫn còn bẩn là lúc cần đi khám. Đất cát sót lại dễ gây nhiễm trùng. Trong lúc chờ đi, con che vết bằng gạc sạch.', 'A wound that is still dirty after a good rinse needs a doctor. Leftover dirt can easily cause an infection. While you wait, cover it with clean gauze.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Trên: lưới sợi và tiểu cầu bịt chỗ rách, rồi vảy che cho da mới mọc. Dưới: ba bước ép, rửa, băng.', 'Top: threads and platelets seal the tear, then a scab covers growing skin. Bottom: three steps: press, rinse, cover.') },
        keyPoints: [
          { svg: figPlug, alt: altPlug, text: q('Mạch co lại, tiểu cầu dính thành nút tạm.', 'The vessel narrows and platelets form a plug for now.') },
          { svg: figClot, alt: altClot, text: q('Sợi tơ máu đan lưới, giữ hồng cầu thành cục máu đông.', 'Fibrin threads weave a net and trap red cells: a clot.') },
          { svg: figHeal, alt: altHeal, text: q('Vảy che bên trên, da mới mọc từ mép vào.', 'A scab covers the top while new skin grows from the edges.') },
          { svg: figPress, alt: altPress, text: q('Ép liền tay, rửa nước sạch, rồi băng lại.', 'Press without a break, rinse with clean water, then cover.') },
          { svg: figCall, alt: altCall, text: q('Máu vọt tia, hay ép 10 phút chưa ngừng: gọi 115.', 'Spurting blood, or 10 minutes of pressing without success: call 115.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Ở bài ấy con đã gặp tiểu cầu trong máu. Bài này cho thấy tiểu cầu làm việc ra sao.', 'You met platelets in the blood there. This lesson shows them at work.') },
          { lesson: 'b6-cell-division', note: q('Da mới có được là nhờ tế bào ở mép phân chia.', 'New skin comes from cells dividing at the edges.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8wd-p1', type: 'order', kind: 'explain',
            prompt: q('Giả sử có máy quay thật nhỏ đặt ở một vết đứt. Mấy cảnh quay bị xáo trộn. Con xếp lại theo thứ tự thời gian.', 'Suppose a tiny camera sits at a cut. Its scenes got mixed up. Put them in order of time.'),
            items: [
              { text: q('Lòng mạch vừa thu nhỏ, máu vẫn rịn ra.', 'The vessel has just become narrower; blood still oozes.') },
              { text: q('Một đống mềm toàn mảnh nhỏ, đụng nhẹ là lung lay.', 'A soft heap of small pieces that wobbles at a touch.') },
              { text: q('Đống ấy đỏ sẫm và chắc hẳn, hồng cầu mắc bên trong.', 'The heap is dark red and firm, with red cells caught inside.') },
              { text: q('Mặt trên khô cứng, bên dưới tế bào đang bò vào.', 'The top is dry and hard; below, cells are creeping in.') },
              { text: q('Lớp nâu rơi ra, để lộ da non màu hồng.', 'The brown layer drops off and shows pink young skin.') }
            ],
            wrongFeedback: q('Với mỗi cảnh, con hỏi: trước đó phải có gì rồi?', 'For each scene, ask what must already be there.'),
            explain: q('Bịt tạm trước, gia cố sau, rồi mới xây lại. Thợ sửa đê cũng làm theo thứ tự ấy: chặn nước đã, sửa cho đẹp tính sau.', 'First a quick seal, then a stronger one, and only then rebuilding. People repairing a dyke work in the same order: stop the water first, tidy up later.')
          },
          {
            id: 'b8wd-p2', type: 'numeric', kind: 'connect',
            prompt: q('Nối với bài phân chia tế bào (lớp 6). Hình là vết trầy của Nam, đặt cạnh thước mm. Giả sử tế bào da ở mỗi mép phân chia, bò vào 0,4 mm một ngày. Sau mấy ngày hai mép gặp nhau?', 'Link to cell division (grade 6). The picture shows Nam’s graze beside a mm ruler. Suppose skin cells at each edge divide and move in 0.4 mm a day. After how many days do the edges meet?'),
            figure: { svg: figRuler, alt: q('Vết trầy màu đỏ trên thước mm, mép trái ở vạch 2, mép phải ở vạch 6. Hai mũi tên chỉ từ hai mép vào giữa.', 'A red graze on a mm ruler, left edge at 2, right edge at 6. Two arrows point inwards from the edges.') },
            answer: 5, tolerance: 0, unit: { vi: 'ngày', en: 'days' },
            commonErrors: [
              { value: 10, feedback: q('Con mới cho một mép bò. Nhìn lại hai mũi tên trong hình.', 'You let only one edge move. Look at the two arrows again.') },
              { value: 7.5, feedback: q('Mép trái của vết không nằm ở vạch 0. Con đọc lại bề rộng.', 'The left edge of the graze is not at 0. Read the width again.') },
              { value: 15, feedback: q('Con xem lại hai điều: vết bắt đầu ở vạch nào, và có mấy mép đang bò.', 'Check two things: where the graze starts, and how many edges are moving.') }
            ],
            wrongFeedback: q('Con đọc bề rộng vết trầy trước. Rồi nghĩ xem mỗi ngày vết hẹp lại bao nhiêu.', 'Read the width of the graze first. Then work out how much narrower it gets each day.'),
            explain: q('Vết rộng 6 − 2 = 4 mm. Mỗi ngày hẹp lại 0,4 × 2 = 0,8 mm, nên cần 4 : 0,8 = 5 ngày. Da thật không đều như vậy. Vết sâu còn phải lấp phần thịt bên dưới, thường mất vài tuần.', 'The graze is 6 − 2 = 4 mm wide. It narrows by 0.4 × 2 = 0.8 mm a day, so it takes 4 ÷ 0.8 = 5 days. Real skin is not so regular. A deep wound must also fill up from below, which often takes some weeks.')
          },
          mc('b8wd-p3', 'what-if',
            q('Có người bị một bệnh hiếm. Tiểu cầu của họ đủ và khoẻ, nhưng máu tạo sợi tơ rất chậm. Khi họ bị đứt tay thì điều gì dễ xảy ra?', 'Some people have a rare illness. Their platelets are fine, but their blood makes threads very slowly. What is likely when they cut a finger?'), [
              [q('Vẫn như mọi người, vì tiểu cầu lo được hết', 'The same as for anyone, as platelets can do it all'), q('Nếu tiểu cầu lo được hết thì máu cần gì phải làm ra sợi tơ?', 'If platelets could do it all, why would blood make threads?')],
              [q('Nút tạm có đó nhưng yếu, máu rỉ lâu hơn', 'A weak plug forms, and the blood oozes for longer'), q('Gạch có rồi mà thiếu vữa thì tường chưa vững.', 'Bricks without mortar do not make a firm wall.'), true],
              [q('Không có nút nào, máu phun mạnh ngay từ đầu', 'No plug forms, and blood gushes from the very start'), q('Việc đầu tiên ở chỗ rách là của ai? Người này có thiếu thứ đó không?', 'Who does the first job at the tear? Does this person lack them?')],
              [q('Máu đông nhanh hơn, vì tiểu cầu khỏi phải chờ', 'It clots faster, as platelets do not have to wait'), q('Con nhớ lại cái nút lúc chưa có lưới. Nó chắc hay lỏng?', 'Remember the plug before the net arrives. Is it firm or loose?')]
            ], q('Đó là bệnh máu khó đông (hemophilia). Bác sĩ truyền cho họ chất còn thiếu. Nếu lớp con có bạn bị bệnh này, bạn va đập hay đứt tay là con báo người lớn ngay.', 'This is haemophilia. Doctors give these people the substance they lack. If a classmate has it, tell an adult at once about any knock or cut.')),
          mc('b8wd-p4', 'find-error',
            q('Năm hôm liền, sáng nào Tú cũng xối oxy già vào vết đứt. Tú bảo: “Sủi bọt là đang diệt vi khuẩn, càng xối càng mau lành.” Vết vẫn rát và chưa khép. Tú nhầm ở đâu?', 'Five mornings in a row Tu pours hydrogen peroxide on a cut. Tu says, “The fizz means it is killing germs. The more I pour, the faster it heals.” The cut still stings and has not closed. What is the mistake?'), [
              [q('Phải xối nhiều hơn nữa thì bọt mới đủ sức diệt', 'It takes much more fizz than that to kill them all'), q('Tú đã xối năm hôm rồi. Vết đang tốt lên hay đứng yên?', 'Tu has poured for five days. Is the cut getting better or standing still?')],
              [q('Bọt chỉ là hơi, oxy già chẳng khác gì nước lã', 'The fizz is just gas; peroxide is no different from water'), q('Nước lã đổ vào vết có làm Tú rát như thế không?', 'Would plain water sting like that?')],
              [q('Nên đổi sang cồn, vì cồn không sủi nên dịu hơn', 'Tu should use alcohol, which is gentler as it does not fizz'), q('Con thử nhớ cảm giác khi cồn chạm vào chỗ da trầy.', 'Remember how alcohol feels on grazed skin.')],
              [q('Oxy già hại cả tế bào lành đang vá vết đứt', 'Peroxide also harms the healthy cells mending the cut'), q('Thuốc ấy không phân biệt được bạn với thù.', 'It cannot tell friend from enemy.'), true]
            ], q('Với vết đứt nhỏ, rửa bằng nước sạch cho trôi đất cát là đủ. Cồn cũng hại mô như oxy già. Chỉ dùng thuốc sát trùng khi nhân viên y tế dặn.', 'For a small cut, rinsing with clean water until the dirt is gone is enough. Alcohol harms tissue just as peroxide does. Use an antiseptic only when a health worker tells you to.')),
          mc('b8wd-p5', 'real-world',
            q('Mỗi tối Khoa đo viền đỏ quanh vết đứt đã băng, như hình (số giả sử). Tối nào cho thấy rõ nhất là Khoa cần đi khám?', 'Every evening Khoa measures the red border around a bandaged cut, as in the picture (made-up data). Which evening shows most clearly that Khoa needs a doctor?'), [
              [q('Tối thứ nhất, vì quanh vết đã có viền đỏ', 'The first, as there was already a red border'), q('Viền đỏ ngay hôm đầu có phải lúc nào cũng xấu không?', 'Is a red border on day one always a bad sign?')],
              [q('Tối thứ ba, vì viền đỏ vẫn chưa hết hẳn', 'The third, as the red border had still not gone'), q('So với hôm trước, viền tối ấy đang rộng ra hay hẹp lại?', 'Compared with the evening before, was the border growing or shrinking?')],
              [q('Tối thứ tư, vì viền đã bớt mà nay lan rộng', 'The fourth, as it was shrinking and then spread'), q('Con đã nhìn cách viền đổi theo ngày, không chỉ nhìn một hôm.', 'You looked at how it changed over the days, not at one evening alone.'), true],
              [q('Chưa tối nào, vì trong hình không ghi có mủ', 'None of them, as the picture says nothing about pus'), q('Nhiễm trùng có mấy dấu hiệu? Có phải đợi đủ hết không?', 'How many signs of infection are there? Must you wait for all of them?')]
            ], q('Mấy hôm đầu vết đỏ một chút rồi bớt dần là đang lành. Đỏ lan rộng thì có thể đã nhiễm trùng, nên đi khám sớm, chưa cần đợi có mủ hay sốt.', 'A little redness that fades over the first days means healing. Spreading redness may mean infection, so see a doctor early, without waiting for pus or fever.'),
            { svg: figDays, alt: q('Biểu đồ cột bề rộng viền đỏ: tối 1 là 3 mm, tối 2 là 3 mm, tối 3 là 2 mm, tối 4 là 6 mm.', 'Bar chart of the red border: evening 1, 3 mm; evening 2, 3 mm; evening 3, 2 mm; evening 4, 6 mm.') }),
          mc('b8wd-p6', 'find-error',
            q('Minh giẫm phải đinh ở bãi đất. Lỗ nhỏ xíu, gần như không có máu. Minh bảo: “Đinh còn mới, máu cũng không chảy, lo gì.” Minh nhầm ở đâu?', 'Minh steps on a nail on some waste ground. The hole is tiny, with hardly any blood. Minh says, “The nail is new and I’m not bleeding, so why worry?” What is the mistake?'), [
              [q('Phải nặn cho máu ra thật nhiều thì mới an toàn', 'Minh has to squeeze out plenty of blood to be safe'), q('Nặn có rửa được đáy của một cái lỗ sâu không?', 'Does squeezing clean the bottom of a deep hole?')],
              [q('Lỗ đinh sâu và dính đất vẫn có thể gây uốn ván', 'A deep hole with soil in it can still lead to tetanus'), q('Ít máu không có nghĩa là ít nguy hiểm.', 'Little blood does not mean little danger.'), true],
              [q('Cứ dán băng thật kín thì vi khuẩn hết đường sống', 'A tight plaster is all it takes to kill the bacteria'), q('Băng ngăn thứ ở ngoài. Còn thứ đã theo đinh vào trong thì sao?', 'A plaster stops what is outside. What about things the nail carried in?')],
              [q('Nên chờ xem, bàn chân có sưng lên thì mới cần lo', 'Better to wait and worry only if the foot swells up'), q('Phòng bệnh nên làm trước hay sau khi đã có dấu hiệu?', 'Should you prevent an illness before or after the signs appear?')]
            ], q('Đinh mới cũng có thể dính đất. Minh nên rửa kĩ, kể với người lớn và đi khám ngay hôm đó, mang theo sổ tiêm chủng. Bác sĩ sẽ xem có cần tiêm thêm mũi uốn ván không.', 'Even a new nail can carry soil. Minh should wash the foot well, tell an adult and see a doctor that same day, taking the vaccination record. The doctor decides whether another tetanus injection is needed.'))
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('b8wd-a1', 'real-world',
            q('Ngày thứ sáu, vảy trên đầu gối Nam cong lên ở mép, ở giữa còn dính chặt. Nam ngứa, muốn gỡ luôn. Con khuyên gì?', 'On day six the scab on Nam’s knee is curling at the edge but still stuck in the middle. It itches, and Nam wants to pull it off. What do you advise?'), [
              [q('Để yên, vì ở giữa có thể da mới chưa che kín', 'Leave it, as new skin may not cover the middle yet'), q('Chỗ còn dính cho biết việc bên dưới chưa xong.', 'The part that still sticks tells you the work below is not done.'), true],
              [q('Gỡ luôn, vì vảy cũ chặn không cho da mới mọc', 'Pull it off, as the old scab stops new skin growing'), q('Mép vảy đã cong lên. Dưới mép ấy da mới mọc từ lúc nào?', 'The edge has curled up. When did the new skin under that edge grow?')],
              [q('Ngâm nước nóng cho vảy mềm rồi kéo ra một lượt', 'Soak it in hot water, then peel it all off in one go'), q('Kéo cả mảng thì chỗ giữa đang dính sẽ ra sao?', 'If it comes off in one piece, what happens to the part that is stuck?')],
              [q('Gỡ một nửa rồi bôi cồn cho nửa còn lại mau khô', 'Pull off half, then dab alcohol on the rest to dry it'), q('Cồn làm gì với tế bào non bên dưới?', 'What does alcohol do to the young cells below?')]
            ], q('Bóc sớm có thể làm chảy máu lại, lâu lành và để sẹo. Ngứa là chuyện thường khi da đang liền. Nam có thể che bằng băng sạch cho đỡ chạm tay vào.', 'Peeling too early may start the bleeding again, slow healing and leave a scar. Itching is common while skin mends. A clean plaster can help Nam keep fingers off it.')),
          mc('b8wd-a2', 'real-world',
            q('Lớp con đi dã ngoại. Túi sơ cứu chỉ còn chỗ cho bốn món để lo vết đứt nhỏ. Con chọn bộ nào?', 'Your class is going on a trip. The first-aid bag has room for just four things for small cuts. Which set do you choose?'), [
              [q('Oxy già, cồn, gạc sạch, băng cá nhân', 'Peroxide, alcohol, clean gauze, plasters'), q('Tay lấm đất và vết dính cát thì rửa bằng gì?', 'What would you use on muddy hands and a sandy cut?')],
              [q('Nước sạch, xà phòng, thuốc lào, khăn cũ', 'Clean water, soap, tobacco, an old towel'), q('Trong bộ này, thứ nào sẽ nằm sát vết đứt? Nó có sạch không?', 'Which of these would lie right against the cut? Is it clean?')],
              [q('Cồn, kem đánh răng, khăn giấy, băng dính', 'Alcohol, toothpaste, tissues, sticky tape'), q('Con thử làm lần lượt từng bước chăm vết đứt với bốn món ấy.', 'Try each step of caring for a cut with just these four things.')],
              [q('Nước sạch, xà phòng, gạc sạch, băng cá nhân', 'Clean water, soap, clean gauze, plasters'), q('Mỗi bước đều có đồ để dùng.', 'There is something for every step.'), true]
            ], q('Gạc để ép, nước để rửa vết, xà phòng để rửa tay và vùng da quanh, băng để che. Con nhớ ghi thêm số điện thoại của thầy cô phụ trách và số 115.', 'Gauze to press, water to rinse, soap for your hands and the skin around, plasters to cover. Also write down the teacher’s phone number and 115.')),
          {
            id: 'b8wd-a3', type: 'open', kind: 'explain',
            prompt: q('Em Bi, 5 tuổi, cứa tay vào vỏ lon cũ ngoài vườn, máu rịn ra. Bà bốc nắm thuốc lào định đắp: “Hồi xưa nhà mình toàn làm thế.” Con nói gì với bà, rồi hai bà cháu làm gì cho Bi?', 'Bi, aged 5, cuts a hand on an old can in the garden, and blood oozes out. Grandma takes a pinch of tobacco: “We always did this in the old days.” What do you say to her, and what do you two do for Bi?'),
            points: [
              q('Nói với bà nhẹ nhàng, có lí do: thuốc lào không sạch, dễ làm vết nhiễm trùng.', 'Speak gently to Grandma and give a reason: tobacco is not clean and may cause an infection.'),
              q('Kể đúng thứ tự: rửa tay, ép gạc sạch, rửa vết dưới vòi nước, băng lại.', 'Give the steps in order: wash hands, press with clean gauze, rinse the cut under the tap, cover it.'),
              q('Vỏ lon cũ dính đất nên cần hỏi trạm y tế và xem sổ tiêm uốn ván của Bi.', 'The old can had soil on it, so ask the health station and check Bi’s tetanus record.')
            ],
            model: q('Bà ơi, bà để cháu lấy gạc nhé. Thuốc lào không sạch, cháu sợ tay em nhiễm trùng. Bà rửa tay rồi ép chặt cho em, cháu giữ tay em giơ cao. Máu ngừng thì mình rửa dưới vòi rồi băng lại. Cái lon dính đất, nên mình đưa em ra trạm y tế, cháu đi tìm sổ tiêm của em ạ.', 'Grandma, let me get some gauze. Tobacco isn’t clean, and I’m afraid Bi’s hand will get infected. Please wash your hands and press firmly while I hold Bi’s hand up. When it stops, we’ll rinse it under the tap and cover it. The can had soil on it, so let’s take Bi to the health station. I’ll look for the vaccination record.'),
            explain: q('Bà làm theo cách cũ vì thương cháu. Con cảm ơn bà trước, rồi đưa ngay cách sạch hơn thì bà dễ nghe hơn là chê cách của bà.', 'Grandma uses the old way because she cares. Thank her first, then offer a cleaner way. She will listen to that more easily than to criticism.')
          }
        ],
        mission: q('Cùng bố mẹ mở tủ thuốc ở nhà. Có gạc sạch, băng cá nhân, xà phòng chưa, món nào đã quá hạn? Rồi xem sổ tiêm chủng của con, tìm dòng vaccine có uốn ván và ngày tiêm gần nhất.', 'Open the medicine cupboard at home with a parent. Is there clean gauze, plasters and soap, and is anything out of date? Then look in your vaccination record for a vaccine that covers tetanus and the date of the last dose.')
      },
      review: {
        cards: [
          { id: 'b8wd-r1', front: q('Máu bịt một vết đứt nhỏ qua những bước nào?', 'What steps does blood take to seal a small cut?'), back: q('Mạch co hẹp lại, tiểu cầu dính thành nút tạm, sợi tơ máu đan lưới giữ chặt tiểu cầu và hồng cầu.', 'The vessel narrows, platelets stick together in a plug, and fibrin threads weave a net that holds platelets and red cells tight.') },
          { id: 'b8wd-r2', front: q('Vảy để làm gì, và vì sao đừng bóc?', 'What is a scab for, and why not pick it?'), back: q('Vảy che cho da mới mọc từ mép vào. Bóc sớm có thể chảy máu lại, lâu lành và để sẹo.', 'It covers the new skin growing in from the edges. Picking it early may restart the bleeding, slow healing and leave a scar.') },
          { id: 'b8wd-r3', front: q('Đứt tay nhẹ thì làm gì?', 'What do you do for a small cut?'), back: q('Rửa tay, ép gạc sạch liền mấy phút, rửa vết dưới vòi nước sạch, băng lại, thay băng mỗi ngày. Kể với người lớn.', 'Wash hands, press clean gauze on it for several minutes, rinse under clean running water, cover it and change the cover daily. Tell an adult.') },
          { id: 'b8wd-r4', front: q('Khi nào gọi 115, khi nào đi khám?', 'When do you call 115, and when do you see a doctor?'), back: q('Máu vọt tia hay ép 10 phút chưa ngừng thì gọi 115. Vết sâu, há miệng, bị cắn, còn bẩn, đỏ lan, có mủ hay sốt thì đi khám.', 'Call 115 if blood spurts or 10 minutes of pressing does not stop it. See a doctor if it is deep, gaping, a bite, still dirty, redder and wider, has pus, or you have a fever.') },
          { id: 'b8wd-r5', front: q('Vì sao giẫm đinh, ít máu vẫn phải đi khám?', 'Why see a doctor after stepping on a nail, even with little blood?'), back: q('Lỗ sâu có thể mang vi khuẩn uốn ván từ đất vào. Bác sĩ xem sổ tiêm và quyết định có tiêm thêm không.', 'A deep hole may carry tetanus bacteria in from the soil. The doctor checks your vaccination record and decides on another dose.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
