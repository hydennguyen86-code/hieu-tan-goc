/* Lesson: b8-lung-disease — Hen, viêm phổi, lao phổi: khí bị cản ở đâu, bệnh nào lây, dấu hiệu nào cần đi khám hay gọi 115 (KHTN 8, Bài 34). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang, có trang chỉ xem phần trích):
 * - Hen: ống dẫn khí viêm, cơ quanh ống siết lại; khò khè khi thở ra; bệnh không lây (noncommunicable); chữa tốt thì sống năng động bình thường: WHO, Asthma (2026-04-28),
 *   https://www.who.int/news-room/fact-sheets/detail/asthma . "Asthma is not contagious", nhưng nhiễm trùng làm hen nổi lên thì lây: Healthline (2025-03-27), https://www.healthline.com/health/asthma/is-asthma-contagious .
 *   Cảm, cúm là thứ hay làm hen nổi lên: American Lung Association (2026-09-01), https://www.lung.org/lung-health-diseases/lung-disease-lookup/asthma/managing-asthma/reduce-asthma-triggers .
 *   Cơn hen: ống sưng, hẹp, có chất nhầy: CDC (2026-08-28), https://www.cdc.gov/asthma/about/index.html . Thuốc phòng cơn dùng đều, thuốc cắt cơn; khói thuốc; dấu hiệu cấp cứu (môi xanh, khó nói, lơ mơ, thở rất khó):
 *   MedlinePlus, NIH (2025-01-01), https://medlineplus.gov/ency/article/000141.htm . Nên tập thể dục đều; lên cơn thì ngồi thẳng: NHS (2025-04-07), https://www.nhs.uk/conditions/asthma/ .
 *   Vẫn vận động, theo kế hoạch của bác sĩ: Nemours KidsHealth (2026-06), https://www.nemours.org/kidshealth/teens/articles/asthma.html .
 * - Khói thuốc thụ động: CDC (2025-02-24), https://www.cdc.gov/tobacco/campaign/tips/diseases/secondhand-smoke-asthma.html . Hơi thuốc lá điện tử có hại cho cả người đứng cạnh, làm tăng bụi mịn trong nhà:
 *   WHO (2024-01-19), https://www.who.int/news-room/questions-and-answers/item/tobacco-e-cigarettes . Liên quan tới triệu chứng hen ở thiếu niên (nghiên cứu cắt ngang, chưa chứng minh nhân quả): Respir Res 2020;21:300, PMC7670675.
 * - Viêm phổi: phế nang đầy mủ và dịch, khó lấy oxygen; do vi khuẩn, virus, nấm; lõm ngực; vaccine; khói bếp, khói thuốc trong nhà làm tăng nguy cơ: WHO (2022-11-11), https://www.who.int/news-room/fact-sheets/detail/pneumonia .
 *   Mầm gây viêm phổi lây được: American Lung Association (2025-12-10), https://www.lung.org/lung-health-diseases/lung-disease-lookup/pneumonia/learn-about-pneumonia .
 *   Khó thở, môi xanh, lú lẫn thì gọi cấp cứu: NHS (2026-07-17), https://www.nhs.uk/conditions/pneumonia/ . Tiếng lép bép, chụp phim; viêm phổi do virus không dùng kháng sinh: MedlinePlus (2026-08-17), https://medlineplus.gov/ency/article/000145.htm .
 * - Lao: lây qua không khí; người nhiễm mà chưa bệnh thì không lây, chừng 5–10% về sau phát bệnh; thuốc uống mỗi ngày 4–6 tháng; bỏ sớm nguy hiểm, sinh lao kháng thuốc; phòng và chữa khỏi được; triệu chứng có thể nhẹ nhiều tháng:
 *   WHO (2026-11-12), https://www.who.int/news-room/fact-sheets/detail/tuberculosis . Không lây qua bắt tay, chung đồ ăn uống, chạm chăn màn: CDC (2025-01-17), https://www.cdc.gov/tb/causes/index.html .
 *   Vài tuần đã thấy khoẻ nhưng vi khuẩn có thể còn sống: CDC (2025-04-17), https://www.cdc.gov/tb/treatment/active-tuberculosis-disease.html . Đi học lại khi nhân viên y tế cho phép; mở cửa sổ: CDC (2025-04-17), https://www.cdc.gov/tb/prevention/index.html .
 *   Phải hít lâu mới dễ nhiễm; người ở gần có thể được xét nghiệm: NHS (2026-09-10), https://www.nhs.uk/conditions/tuberculosis-tb/ . Gây hỏng phổi lâu dài nếu không chữa sớm: MedlinePlus (2024-11-10), https://medlineplus.gov/ency/article/000077.htm .
 * - Mốc ho: Bộ Y tế, Tài liệu phòng ngừa lây nhiễm lao (Hà Nội, 2025), https://kcb.vn/upload/2005611/20251014/Bai_gi_ng_Lao__danh_cho_NVYT_KSNK__9fad1.pdf : ho trên 2 tuần là dấu hiệu nghi lao quan trọng nhất; bắt tay, ôm không phải đường lây.
 *   NHS (Cough, 2023-12-08, https://www.nhs.uk/conditions/cough/) lấy mốc 3 tuần. Bài dạy mốc 2 tuần của Việt Nam, sớm hơn nên an toàn với cả hai. Ho ra máu, đau ngực thì khám gấp: cùng trang NHS.
 * - Môi xanh hay xám, không nói nổi, trẻ hút bụng vào dưới xương sườn khi thở, lơ mơ: NHS (2024-01-30), https://www.nhs.uk/symptoms/shortness-of-breath/ . Kháng sinh không trị virus: CDC (2024-04-22), https://www.cdc.gov/antibiotic-use/about/index.html .
 * Tên và chuyện các bạn trong bài là giả sử. Hình phổi vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ, không nêu liều hay tên thuốc. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', PURPLE = '#6d28d9', OCHRE = '#854d0e';
  function q(vi, en) { return { vi: vi.replace(/(\d) (tuần|tháng|ngày|phút)/g, '$1\u00a0$2'), en: en.replace(/(\d) (weeks|months|days|minutes)/g, '$1\u00a0$2') }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function germ(x, y, r) { return '<rect class="germ" x="' + (x - 8) + '" y="' + (y - 3) + '" width="16" height="6" rx="3" transform="rotate(' + (r || 0) + ' ' + x + ' ' + y + ')" fill="#a78bfa" stroke="#4c1d95" stroke-width="1.5"/>'; }

  /* One end of the airways in a 190 x 190 box: a small tube with muscle bands, three air sacs, a blood capillary below.
   * o.narrow: swollen tube, tight muscle, mucus; o.fluid: air sacs partly filled; o.tb: damaged patch with TB bacteria. The capillary turns red where oxygen gets in. */
  var SACS = [[57, 118, 31], [133, 118, 31], [95, 136, 33]];
  function pool(c, level) { var d = Math.sqrt(c[2] * c[2] - (level - c[1]) * (level - c[1])); return '<path class="fluid" d="M' + (c[0] - d).toFixed(1) + ',' + level + ' A' + c[2] + ',' + c[2] + ' 0 ' + (level < c[1] ? 1 : 0) + ' 0 ' + (c[0] + d).toFixed(1) + ',' + level + ' Z" fill="#facc15"/>'; }
  function lung(o) {
    o = o || {};
    var half = o.narrow ? 5 : 15, s = '', i;
    SACS.forEach(function (c) { s += dot(c[0], c[1], c[2], '#e0f2fe', LINE); });
    s += '<path d="M69,6 V104 H121 V6 Z" fill="' + (o.narrow ? '#fca5a5' : '#fbcfe8') + '" stroke="' + LINE + '" stroke-width="2.5"/>';
    SACS.forEach(function (c) { s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1.5) + '" fill="#e0f2fe"/>'; });
    s += '<path class="lumen" data-half="' + half + '" d="M' + (95 - half) + ',6 H' + (95 + half) + ' V112 H' + (95 - half) + ' Z" fill="#e0f2fe"/>';
    for (i = 0; i < 3; i++) s += path('M69,' + (22 + 24 * i) + ' H' + (95 - half) + ' M' + (95 + half) + ',' + (22 + 24 * i) + ' H121', '#be123c', o.narrow ? 9 : 4);
    if (o.narrow) s += '<ellipse class="mucus" cx="93" cy="58" rx="4" ry="8" fill="#bef264" stroke="#4d7c0f" stroke-width="1.5"/>';
    if (o.fluid) SACS.forEach(function (c) { s += pool(c, 106); });
    if (o.tb) s += '<path class="harm" d="M28,108 L42,96 50,104 64,92 74,106 88,112 80,126 86,142 68,146 56,152 44,140 30,136 36,122 Z" fill="#a8a29e" stroke="#44403c" stroke-width="2.5"/>' + germ(48, 114, 20) + germ(68, 112, -35) + germ(56, 128, 70) + germ(72, 131, 10) + germ(45, 131, -15);
    s += path('M8,130 Q12,182 95,182', '#7c3aed', 9) + path('M95,182 Q178,182 182,130', o.fluid || o.narrow ? '#a21caf' : '#dc2626', 9);
    return s;
  }
  /* A plain child's face. */
  function face(x, y, o) {
    o = o || {};
    return '<path d="M' + (x - 34) + ',' + (y - 6) + ' Q' + (x - 38) + ',' + (y - 50) + ' ' + x + ',' + (y - 50) + ' Q' + (x + 38) + ',' + (y - 50) + ' ' + (x + 34) + ',' + (y - 6) + ' Z" fill="' + (o.hair || '#292524') + '"/><circle cx="' + x + '" cy="' + y + '" r="34" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="2.5"/>' +
      dot(x - 12, y - 3, 3, INK) + dot(x + 12, y - 3, 3, INK) + (o.cough ? '<ellipse cx="' + x + '" cy="' + (y + 16) + '" rx="7" ry="6" fill="#7f1d1d"/>' : o.grey ? '<ellipse class="grey" cx="' + x + '" cy="' + (y + 16) + '" rx="12" ry="6" fill="#64748b" stroke="#1e293b" stroke-width="2"/>' : path('M' + (x - 10) + ',' + (y + 14) + ' Q' + x + ',' + (y + 21) + ' ' + (x + 10) + ',' + (y + 14), INK, 3));
  }
  function puff(x, y) { return path('M' + x + ',' + (y - 8) + ' l14,-8 M' + (x + 2) + ',' + y + ' h17 M' + x + ',' + (y + 8) + ' l14,8', '#0369a1', 3.5); }
  function cross(x, y, k) { return path('M' + x + ',' + (y - 20 * k) + ' V' + (y + 20 * k) + ' M' + (x - 20 * k) + ',' + y + ' H' + (x + 20 * k), BLUE, 13 * k); }
  function phone(x, y) { return '<rect x="' + (x - 29) + '" y="' + (y - 42) + '" width="58" height="84" rx="9" fill="#ffffff" stroke="' + RED + '" stroke-width="4"/>' + same(x, y + 9, '115', RED); }

  var figHook = card(face(72, 88, { cough: true }) + puff(112, 104) + face(198, 88, { cough: true, hair: '#78350f' }) + puff(238, 104) + face(324, 88, { cough: true, hair: '#1e3a8a' }) + puff(364, 104) + same(72, 166, 'An') + lab(198, 166, 'Bình', 'Binh') + lab(324, 166, 'Hà', 'Ha'), 206);
  function side(o, more) { return card(put(12, 16, 1.02, lung(o)) + more, 230); }
  var figOk = side({}, path('M138,44 H218', LINE, 2) + lab(226, 40, 'ống dẫn khí', 'airway', RED, 'start') + path('M178,132 L218,112', LINE, 2) + lab(226, 114, 'phế nang', 'air sac', BLUE, 'start') + path('M194,176 L218,184', LINE, 2) + lab(226, 188, 'mao mạch', 'capillary', RED, 'start'));
  var figAsthma = card(put(18, 12, 0.84, lung({})) + put(222, 12, 0.84, lung({ narrow: true })) + lab(98, 202, 'lúc thường', 'as usual') + lab(302, 202, 'lên cơn hen', 'asthma attack', RED), 238);
  var figPneu = side({ fluid: true }, path('M170,146 L218,112', LINE, 2) + lab(226, 114, 'dịch và mủ', 'fluid and pus', OCHRE, 'start'));
  var figTb = side({ tb: true }, path('M92,126 L218,66', LINE, 2) + lab(226, 62, 'vi khuẩn lao', 'TB bacteria', PURPLE, 'start') + lab(226, 142, 'mô phổi', 'damaged', INK, 'start') + lab(226, 194, 'bị hỏng', 'lung tissue', INK, 'start'));
  var figPass = card(face(66, 78) + face(334, 78, { hair: '#78350f' }) + S.arrow(116, 64, 284, 64, PURPLE) + germ(150, 42, 20) + germ(200, 38, -25) + germ(250, 42, 40) + path('M116,104 H284', '#94a3b8', 5, ' stroke-dasharray="10 8"') + path('M186,90 L214,118 M214,90 L186,118', RED, 6) + lab(200, 158, 'mầm bệnh truyền được', 'germs can pass', PURPLE) + lab(200, 210, 'hen thì không', 'asthma cannot', RED), 246);
  var figAir = card('<rect x="22" y="22" width="356" height="150" fill="#fefce8" stroke="' + LINE + '" stroke-width="4"/><rect x="164" y="34" width="72" height="50" fill="#bae6fd" stroke="' + LINE + '" stroke-width="3"/>' + path('M200,34 V84', LINE, 3) + face(78, 122, { cough: true }) + puff(118, 138) + face(322, 122, { hair: '#78350f' }) + germ(164, 108, 20) + germ(196, 126, -30) + germ(226, 104, 60) + germ(256, 132, 10) + germ(172, 152, -10) + germ(232, 154, 35) + germ(128, 70, 40) + germ(272, 72, -20) + lab(200, 206, 'phòng kín, ở lâu', 'closed room, long stay'), 242);

  var days = ''; for (var d = 0; d < 14; d++) days += '<rect class="day" x="' + (22 + 36 * (d % 7)) + '" y="' + (30 + 50 * Math.floor(d / 7)) + '" width="30" height="40" rx="5" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/><rect x="' + (22 + 36 * (d % 7)) + '" y="' + (30 + 50 * Math.floor(d / 7)) + '" width="30" height="10" fill="#f87171"/>';
  var figWeeks = card(days + S.arrow(276, 76, 310, 76, BLUE) + cross(348, 76, 1.1) + lab(142, 162, 'ho hơn 2\u00a0tuần', 'cough over 2\u00a0weeks') + lab(336, 162, 'đi khám', 'doctor', BLUE), 198);
  var figSoon = card(face(74, 82, { cough: true }) + '<path d="M116,78 h34 v26 h-34 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + dot(127, 90, 4, '#dc2626', RED) + dot(139, 94, 3, '#dc2626', RED) + '<path d="M236,150 V62 a11,11 0 0 1 22,0 V150 a17,17 0 1 1 -22,0 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><path d="M243,152 V74 h8 V152 a11,11 0 1 1 -8,0 Z" fill="#dc2626"/>' + cross(328, 66, 1.1) + lab(90, 154, 'ho ra máu', 'blood') + lab(236, 216, 'sốt cao', 'high fever') + lab(328, 130, 'khám ngay', 'go today', BLUE), 248);
  var chest = '<path d="M168,60 Q200,48 232,60 L228,134 H172 Z" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M176,80 Q200,72 224,80 M178,96 Q200,88 222,96', '#92400e', 3) + '<path class="dent" d="M180,112 Q200,96 220,112 Q200,122 180,112 Z" fill="#b45309"/>' + S.arrow(150, 112, 174, 112, RED) + S.arrow(250, 112, 226, 112, RED);
  var fig115 = card('<path d="M24,44 H112 V92 H72 L58,110 L58,92 H24 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M36,68 h10 M60,68 h8 M84,68 h14', INK, 5) + chest + face(330, 92, { grey: true }) + lab(84, 168, 'nói đứt hơi', 'cannot talk') + lab(224, 168, 'lõm ngực', 'chest dips') + lab(341, 168, 'môi xám', 'grey lips'), 204);
  function inhaler(x, y, fill, stroke) { return '<rect x="' + (x - 13) + '" y="' + (y - 34) + '" width="26" height="30" rx="4" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2.5"/><path d="M' + (x - 20) + ',' + (y - 12) + ' H' + (x + 20) + ' V' + (y + 46) + ' H' + (x - 46) + ' V' + (y + 22) + ' H' + (x - 20) + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  var figInh = card(inhaler(112, 62, '#fde68a', '#854d0e') + inhaler(312, 62, '#ddd6fe', '#5b21b6') + lab(100, 146, 'phòng cơn', 'preventer', OCHRE) + lab(300, 146, 'cắt cơn', 'reliever', PURPLE) + lab(100, 198, 'dùng đều', 'used regularly') + lab(300, 198, 'khi khó thở', 'when breathless'), 234);
  var noSmoke = '<rect x="38" y="84" width="60" height="12" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect x="84" y="84" width="14" height="12" fill="#fb923c"/>' + path('M96,76 q-8,-10 2,-18', '#64748b', 4) + '<circle cx="68" cy="84" r="42" fill="none" stroke="#dc2626" stroke-width="7"/>' + path('M38,54 L98,114', '#dc2626', 7);
  var shot = '<g transform="rotate(-35 200 84)"><rect x="172" y="74" width="52" height="20" fill="#e0f2fe" stroke="' + LINE + '" stroke-width="2.5"/><rect x="172" y="74" width="26" height="20" fill="#38bdf8"/>' + path('M224,84 H250 M172,84 H156 M156,74 V94', LINE, 3.5) + '</g>';
  var win = '<rect x="296" y="42" width="72" height="84" fill="#bae6fd" stroke="' + LINE + '" stroke-width="4"/><path d="M296,42 L280,54 V138 L296,126 Z M368,42 L384,54 V138 L368,126 Z" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M306,70 q12,-9 24,0 q12,9 24,0 M306,96 q12,-9 24,0 q12,9 24,0', '#0369a1', 4);
  var figPrev = card(noSmoke + shot + win + lab(78, 176, 'không khói', 'no smoke') + lab(208, 176, 'vaccine', 'vaccines') + lab(332, 176, 'thoáng', 'fresh air'), 212);

  function mini(x, o) { return put(x, 56, 0.56, lung(o)); }
  var figSummary = card(lab(66, 28, 'hen', 'asthma', RED) + lab(200, 28, 'viêm phổi', 'pneumonia', OCHRE) + lab(334, 28, 'lao phổi', 'lung TB', PURPLE) + mini(13, { narrow: true }) + mini(147, { fluid: true }) + mini(281, { tb: true }) +
    lab(82, 194, 'không lây', 'not catching') + lab(274, 194, 'mầm bệnh lây được', 'germs can spread') + path('M20,232 H380', '#94a3b8', 2) +
    cross(100, 276, 1.1) + phone(300, 288) + lab(110, 334, 'ho hơn 2\u00a0tuần', 'cough over 2\u00a0weeks', BLUE) + lab(300, 360, 'thở rất khó', 'gasping', RED), 396);

  var figTwo = card(put(12, 14, 0.9, lung({ narrow: true })) + put(218, 14, 0.9, lung({ fluid: true })) + same(97, 212, 'A') + same(303, 212, 'B'), 228);

  var altAsthma = q('Hai mảnh phổi. Lúc thường ống dẫn khí rộng. Lên cơn hen, thành ống dày lên, cơ siết lại, lòng ống rất hẹp và có chất nhầy.', 'Two pieces of lung. As usual the airway is wide. In an asthma attack the wall is thick, the muscle is tight, and the passage is very narrow with mucus.');
  var altPneu = q('Ba phế nang chứa dịch vàng gần tới miệng. Ống dẫn khí vẫn rộng.', 'Three air sacs with yellow fluid almost to the top. The airway is still wide.');
  var altTb = q('Một vùng phế nang bị hỏng, màu xám, có năm vi khuẩn lao hình que.', 'A patch of air sacs is grey and damaged, with five rod-shaped TB bacteria.');
  var altWeeks = q('Mười bốn tờ lịch, rồi mũi tên chỉ tới dấu cộng y tế.', 'Fourteen calendar sheets, then an arrow to a medical cross.');
  var alt115 = q('Ba dấu hiệu: lời nói đứt quãng, ngực lõm vào khi hít, môi màu xám.', 'Three signs: broken speech, a chest that sucks in, and grey lips.');
  var altPrev = q('Biển cấm hút thuốc, một ống tiêm và một cửa sổ mở có gió.', 'A no-smoking sign, a syringe and an open window with a breeze.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-lung-disease',
    version: 1,
    minutes: 30,
    summary: q('Hen, viêm phổi, lao phổi cản việc lấy oxygen ở đâu, bệnh nào lây, và lúc nào phải đi khám hay gọi 115?', 'Where do asthma, pneumonia and lung TB get in the way of oxygen, which can spread, and when do you need a doctor or 115?'),
    terms: [q('bệnh hen', 'asthma'), q('viêm phổi', 'pneumonia'), q('lao phổi', 'lung tuberculosis (TB)'), q('phế nang', 'air sac (alveolus)'), q('khò khè', 'wheeze'), q('thuốc phòng cơn', 'preventer'), q('thuốc cắt cơn', 'reliever'), q('lao kháng thuốc', 'drug-resistant TB')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chương trình Chống lao Quốc gia - Vietnam NTP', verified: '2026-12-26', title: q('Bạn hiểu thế nào về bệnh lao?', 'What do you know about TB? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=H2LJrW9T4Ys' },
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Đại học Y dược TP.HCM', verified: '2026-12-26', title: q('Viêm phổi và viêm phế quản khác nhau ra sao?', 'How do pneumonia and bronchitis differ? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=3W0BHn5hwF0' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Bệnh hen diễn ra thế nào? (tiếng Anh)', 'How does asthma work?'), url: 'https://www.youtube.com/watch?v=PzfLDi-sL3w' }
    ],
    steps: {
      hook: {
        scenario: q('Ở trạm y tế có ba bạn ngồi chờ, cả ba đã ho ba tuần. An ho nhiều về đêm. Bình ho có đờm. Hà ho khan và dạo này gầy đi.', 'Three children are waiting at the clinic. All of them have been coughing for three weeks. An coughs mostly at night. Binh coughs up phlegm. Ha has a dry cough and has lost weight.'),
        prompt: q('Nghe kể vậy, con đoán được bạn nào mắc bệnh gì chưa?', 'From this, can you already tell who has which illness?'),
        figure: { svg: figHook, alt: q('Ba bạn An, Bình, Hà cùng đang ho.', 'An, Binh and Ha are all coughing.') },
        options: [
          { text: q('Được, mỗi bệnh có một tiếng ho riêng', 'Yes, each illness has its own cough') },
          { text: q('Được, có đờm chắc chắn là viêm phổi', 'Yes, phlegm always means pneumonia') },
          { text: q('Chưa, mới biết là cả ba cần đi khám', 'Not yet, only that all three need a doctor') }
        ],
        answer: 2,
        reveal: q('Chưa được. Nhiều bệnh cùng gây ho. Bác sĩ phải nghe phổi, có khi chụp phim, thử đờm mới biết. Con không cần đoán tên bệnh. Con cần nhận ra dấu hiệu nào phải nhờ người lớn đưa đi khám. Nhưng bên trong phổi ba bạn, chuyện gì có thể đang xảy ra?', 'Not yet. Many illnesses cause a cough. A doctor listens to the lungs and may need an X-ray or a phlegm test. You do not have to name the illness. You need to spot the signs that call for a doctor. But what might be going on inside their lungs?')
      },
      explore: {
        intro: q('Con chọn một câu, đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'Pick a case, guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-lung-disease/lung-lab',
        tasks: [
          { id: 'b8ld-t1', auto: true, text: q('Mở Khí bị cản ở đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the trouble? Get 4 cases right on the first guess.') },
          { id: 'b8ld-t2', auto: true, text: q('Mở Lúc này làm gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What now? Get 4 cases right on the first guess.') },
          { id: 'b8ld-t3', auto: false, text: q('Đặt tay lên ngực, thở như thường và đếm số nhịp thở trong một phút. Đếm xong thì đánh dấu.', 'Put a hand on your chest, breathe as usual and count your breaths for one minute. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba bệnh, ba chỗ cản khí', 'Three illnesses, three trouble spots'),
            items: [
              { svg: figOk, alt: q('Một ống dẫn khí rộng đi xuống ba phế nang. Mao mạch ôm sát bên dưới.', 'A wide airway leads down to three air sacs. A capillary runs close below them.'), text: q('Khí theo ống nhỏ xuống phế nang. Oxygen qua thành phế nang rất mỏng rồi vào máu.', 'Air goes down small tubes to the air sacs. Oxygen crosses their very thin walls into the blood.') },
              { svg: figAsthma, alt: altAsthma, text: q('Lên cơn hen, thành ống sưng lên, cơ quanh ống siết lại, thêm chất nhầy. Lối đi của khí hẹp hẳn.', 'In an asthma attack the airway wall swells, the muscle around it tightens and mucus builds up. The way through gets very narrow.') },
              { svg: figPneu, alt: altPneu, text: q('Viêm phổi do vi khuẩn, virus hay nấm. Phế nang ứ dịch và mủ, oxygen khó qua để vào máu.', 'Pneumonia comes from bacteria, viruses or fungi. The air sacs fill with fluid and pus, so oxygen struggles to reach the blood.') },
              { svg: figTb, alt: altTb, text: q('Lao phổi do vi khuẩn lao. Chúng sống trong phổi, để lâu không chữa thì làm hỏng mô phổi.', 'Lung TB comes from TB bacteria. They live in the lungs and, if left untreated, damage the tissue.') },
              { svg: figPass, alt: q('Vi khuẩn đi được từ bạn này sang bạn kia. Một đường khác bị gạch chéo.', 'Germs can go from one child to the other. Another line is crossed out.'), text: q('Mầm bệnh gây viêm phổi và lao truyền được sang người khác. Hen không do mầm bệnh nên không lây.', 'The germs behind pneumonia and TB can pass to others. Asthma is not caused by a germ, so it does not spread.') },
              { svg: figAir, alt: q('Phòng đóng kín cửa sổ. Một bạn ho, vi khuẩn lơ lửng khắp phòng, một bạn khác ngồi cùng.', 'A room with the window shut. One child coughs, bacteria float all over the room, and another child sits there.'), text: q('Người bệnh lao phổi ho hay nói thì vi khuẩn bay vào không khí. Hít lâu trong phòng kín thì dễ nhiễm.', 'When someone with lung TB coughs or talks, bacteria get into the air. Long hours in a closed room raise the risk.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Có vi khuẩn lao trong người là đang bị bệnh? Chưa chắc. Ở nhiều người vi khuẩn nằm yên, họ không ho và không lây cho ai.', 'Does having TB bacteria in the body mean you are ill? Not always. In many people they lie quiet: no cough, and no spreading to others.') },
          { type: 'check', question: mc('b8ld-c1', 'explain',
            q('Đang lên cơn hen, An thở ra nghe khò khè, có lúc rít như tiếng còi nhỏ. Tiếng ấy từ đâu mà có?', 'During an asthma attack An wheezes when breathing out, at times like a tiny whistle. Where does the sound come from?'), [
              [q('Từ dịch và mủ đang sóng sánh trong các phế nang', 'From fluid and pus moving about in the air sacs'), q('Con xem lại hình cơn hen. Trong phế nang ở đó có gì không?', 'Look again at the asthma picture. Is there anything in the air sacs?')],
              [q('Từ luồng khí phải lách qua những ống đã rất hẹp', 'From air squeezing through tubes that are very narrow'), q('Thổi khí qua khe hẹp thì nghe thành tiếng, như khi huýt sáo.', 'Air pushed through a small gap makes a sound, as in whistling.'), true],
              [q('Từ vi khuẩn sinh sôi rất đông ở trong khí quản', 'From bacteria growing in large numbers in the windpipe'), q('Hen có do mầm bệnh gây ra không?', 'Is asthma caused by a germ?')],
              [q('Từ hai lá phổi cọ vào xương sườn ở mỗi nhịp thở', 'From the lungs rubbing the ribs with every breath'), q('Lúc thường phổi cũng nằm sát lồng ngực mà có kêu đâu. Trong cơn hen, thứ gì thay đổi?', 'Lungs always lie close to the ribs, without a sound. What changes in an attack?')]
            ], q('Ống sưng, cơ siết và chất nhầy làm lối đi hẹp lại, khí đi qua phát ra tiếng khò khè. Nhưng bệnh khác cũng có thể gây khò khè, nên nghe tiếng ấy thì con báo người lớn để đi khám.', 'Swelling, tight muscle and mucus narrow the way, so moving air makes a wheeze. Other illnesses can cause a wheeze too, so if you hear one, tell an adult and get it checked.')) },
          {
            type: 'chain',
            title: q('Khi nào đi khám, khi nào gọi 115', 'When to see a doctor, when to call 115'),
            items: [
              { svg: figWeeks, alt: altWeeks, text: q('Ho hơn 2 tuần thì đi khám, dù vẫn đi học được. Có nhiều nguyên nhân, bác sĩ mới tìm ra.', 'If a cough lasts over 2 weeks, see a doctor, even if you feel fit for school. Only a doctor can find the cause.') },
              { svg: figSoon, alt: q('Một bạn cầm khăn giấy có vết máu, một nhiệt kế chỉ cao, một dấu cộng y tế.', 'A child with blood on a tissue, a thermometer reading high and a medical cross.'), text: q('Ho ra máu, sốt cao hay đau ngực thì đi khám ngay trong ngày, đừng đợi cho đủ 2 tuần.', 'With blood, a high fever or chest pain, see a doctor the same day. Do not wait for 2 weeks to pass.') },
              { svg: fig115, alt: alt115, text: q('Thở khó tới mức nói đứt từng tiếng, ngực lõm vào khi hít, môi xanh hay xám là cấp cứu.', 'Breath so short that words break off, a chest that sucks in, or blue or grey lips: this is an emergency.') },
              { svg: figInh, alt: q('Hai bình xịt khác màu: một bình phòng cơn, một bình cắt cơn.', 'Two inhalers in different colours: a preventer and a reliever.'), text: q('Thuốc hen thường hít thẳng vào phổi. Có loại phòng cơn dùng đều, có loại cắt cơn. Bác sĩ chọn cho từng người.', 'Asthma medicine is usually breathed in. Some prevents attacks and is used regularly, some relieves them. The doctor chooses for each person.') },
              { svg: figPrev, alt: altPrev, text: q('Muốn phổi khoẻ, con tránh khói, tiêm vaccine đủ mũi, mở cửa cho thoáng, che miệng khi ho.', 'To keep lungs well, stay away from smoke, have all your vaccines, let in fresh air and cover your cough.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Thấy một dấu hiệu cấp cứu ấy, con gọi người lớn và gọi 115 ngay. Để người bệnh ngồi thẳng, con ở lại bên cạnh.', 'If you see any of those emergency signs, get an adult and call 115 at once. Keep the person sitting up and stay with them.') },
          { type: 'callout', kind: 'myth', text: q('Cứ ho là uống kháng sinh? Không. Kháng sinh không diệt được virus, mà nhiều cơn ho là do virus. Chỉ uống khi bác sĩ kê.', 'Antibiotics for every cough? No. They do not kill viruses, and many coughs come from a virus. Take them only if a doctor prescribes them.') },
          { type: 'callout', kind: 'real', text: q('Ai cũng có thể mắc lao, đó không phải lỗi của ai. Bệnh phòng được và chữa khỏi được, nên khám sớm là việc tốt.', 'Anyone can get TB, and it is nobody’s fault. It can be prevented and cured, so an early check-up is a good thing.') },
          { type: 'check', question: mc('b8ld-c2', 'what-if',
            q('Bác Tư chữa lao được hai tháng. Bác hết ho, ăn ngon, lên cân nên định thôi thuốc. Nếu bác thôi thì điều gì dễ xảy ra?', 'Uncle Tu has been treated for TB for two months. The cough is gone, he eats well and is gaining weight, so he plans to stop. What may happen if he does?'), [
              [q('Không sao, vì hết ho nghĩa là vi khuẩn đã chết hết', 'Nothing, as no cough means the bacteria are all dead'), q('Ở người có vi khuẩn nằm yên, họ có ho không?', 'Do people with quiet TB bacteria cough?')],
              [q('Bác khoẻ nhanh hơn, vì cơ thể khỏi phải lọc thuốc', 'He recovers faster, as his body has no pills to handle'), q('Bác khoẻ lên trong hai tháng vừa rồi là nhờ đâu?', 'What has made him better over these two months?')],
              [q('Có ho lại thì uống thuốc cũ vài hôm là bệnh lui', 'If the cough returns, a few days of the old pills will do'), q('Vi khuẩn sống sót sau một đợt thuốc dở dang có còn sợ thuốc ấy như trước không?', 'Are bacteria that survive half a treatment still as easy to kill with it?')],
              [q('Vi khuẩn còn sót sinh sôi lại, dễ kháng thuốc', 'Leftover bacteria grow back and may resist the medicine'), q('Thấy khoẻ chưa chắc là vi khuẩn đã hết.', 'Feeling well does not prove the bacteria are gone.'), true]
            ], q('Thuốc lao thường phải uống mỗi ngày trong 4 đến 6 tháng, có khi lâu hơn. Lao kháng thuốc khó chữa hơn nhiều. Uống thuốc thấy khó chịu thì bác nói với bác sĩ, đừng tự bỏ.', 'TB medicine is usually taken every day for 4 to 6 months, sometimes longer. Drug-resistant TB is much harder to treat. If the pills make him feel bad, he should tell the doctor, not just stop.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hen: ống hẹp, không lây. Viêm phổi: phế nang ứ dịch. Lao phổi: mô bị hỏng. Hai bệnh sau có mầm lây được. Bên dưới là dấu cộng y tế cho ho hơn 2 tuần và điện thoại 115 cho thở rất khó.', 'Asthma: narrow airway, does not spread. Pneumonia: fluid in the air sacs. Lung TB: damaged tissue. The last two have germs that can spread. Below: a medical cross for a cough over 2 weeks and a phone with 115 for very hard breathing.') },
        keyPoints: [
          { svg: figAsthma, alt: altAsthma, text: q('Hen làm ống dẫn khí hẹp lại, không lây.', 'Asthma narrows the airways and does not spread.') },
          { svg: figPneu, alt: altPneu, text: q('Viêm phổi làm phế nang ứ dịch, mầm bệnh lây được.', 'Pneumonia fills air sacs with fluid; its germs can spread.') },
          { svg: figTb, alt: altTb, text: q('Lao phổi lây qua không khí, uống đủ thuốc thì khỏi.', 'Lung TB spreads through air; a full treatment cures it.') },
          { svg: figWeeks, alt: altWeeks, text: q('Ho hơn 2 tuần thì đi khám, đừng tự đoán bệnh.', 'Cough over 2 weeks: see a doctor, do not guess.') },
          { svg: fig115, alt: alt115, text: q('Nói đứt hơi, lõm ngực, môi xám: gọi 115.', 'Broken speech, chest sucking in, grey lips: call 115.') },
          { svg: figPrev, alt: altPrev, text: q('Tránh khói, tiêm vaccine, giữ nhà thoáng khí.', 'Avoid smoke, get vaccinated, let fresh air in.') }
        ],
        links: [
          { lesson: 'b8-breathing', note: q('Oxygen vào máu ở phế nang. Ba bệnh này cản khí trước hoặc ngay tại đó.', 'Oxygen enters the blood in the air sacs. These illnesses get in the way before or right at that point.') },
          { lesson: 'b6-bacteria', note: q('Lao do vi khuẩn, nên có thuốc kháng sinh trị được.', 'TB comes from a bacterium, so there are antibiotics that treat it.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8ld-p1', type: 'order', kind: 'explain',
            prompt: q('Mấy mẩu giấy kể chuyện bệnh lao của Khoa bị xáo. Con xếp lại từ lúc bắt đầu.', 'The notes telling the story of Khoa’s TB are mixed up. Put them in order from the start.'),
            items: [
              { text: q('Chú Lâm mắc lao phổi mà chưa biết, vẫn tới dạy trống.', 'Mr Lam has lung TB but does not know, and still teaches drums.') },
              { text: q('Chú ho, vi khuẩn lơ lửng trong phòng tập đóng kín.', 'He coughs, and bacteria float in the closed practice room.') },
              { text: q('Tập chung suốt mấy tháng, Khoa hít phải vi khuẩn.', 'Over months of lessons, Khoa breathes in the bacteria.') },
              { text: q('Cơ thể Khoa giữ vi khuẩn nằm yên. Khoa vẫn khoẻ.', 'Khoa’s body keeps the bacteria quiet. Khoa feels fine.') },
              { text: q('Lâu sau, vi khuẩn sinh sôi. Khoa ho dai và sụt cân.', 'Much later the bacteria multiply. Khoa coughs on and loses weight.') }
            ],
            wrongFeedback: q('Với mỗi mẩu giấy, con hỏi: vi khuẩn lúc này đang ở đâu, đông hay ít?', 'For each note, ask where the bacteria are now, and whether they are many or few.'),
            explain: q('Hít phải vi khuẩn lao rồi, phần lớn mọi người không phát bệnh. Theo WHO, chừng 5 đến 10 trong 100 người nhiễm sẽ mắc bệnh về sau. Khám sớm thì bác sĩ có thể cho thuốc phòng.', 'Most people who breathe in TB bacteria never become ill. WHO says about 5 to 10 in every 100 infected people fall ill later. If they are seen early, a doctor can give preventive medicine.')
          },
          mc('b8ld-p2', 'connect',
            q('Ở bài Hô hấp, con đã theo khí đi qua ống dẫn rồi tới phế nang. Có loại thuốc chỉ làm một việc là dãn cơ quanh ống. Thuốc ấy giúp mảnh phổi nào trong hình lấy khí dễ hơn hẳn?', 'In the breathing lesson you followed air through the tubes to the air sacs. One kind of medicine does just one thing: it relaxes the muscle around the tubes. Which piece of lung in the picture would it clearly help?'), [
              [q('Mảnh A, vì lối cho khí đi đang bị bóp nhỏ', 'Piece A, as the way for air is being squeezed'), q('Cơ dãn ra thì đúng chỗ đang nghẽn được mở.', 'Relaxed muscle opens the very spot that is tight.'), true],
              [q('Mảnh B, vì cơ dãn ra thì dịch tự chảy đi hết', 'Piece B, as relaxed muscle lets the fluid run off'), q('Trong mảnh B, dịch nằm ở ống hay ở phế nang?', 'In piece B, is the fluid in the tube or in the sacs?')],
              [q('Cả hai như nhau, vì mảnh nào cũng thiếu khí', 'Both the same, as each piece is short of air'), q('Con so độ rộng của ống ở hai mảnh xem.', 'Compare how wide the tube is in the two pieces.')],
              [q('Không mảnh nào, vì cơ không chạm tới khí', 'Neither one, as muscle never touches the air'), q('Con nhìn mấy dải cơ ở mảnh A. Chúng dày lên thì lòng ống ra sao?', 'Look at the muscle bands in piece A. When they thicken, what happens to the passage?')]
            ], q('Mỗi bệnh nghẽn một chỗ nên cần cách chữa khác nhau. Vì vậy không ai nên dùng ké thuốc của người khác, dù cũng ho như nhau. Chọn thuốc nào là việc của bác sĩ.', 'Each illness causes trouble in a different place, so the treatments differ. That is why nobody should borrow another person’s medicine, even when the coughs seem alike. Choosing the medicine is the doctor’s job.'),
            { svg: figTwo, alt: q('Mảnh A: ống dẫn khí hẹp, phế nang trống. Mảnh B: ống dẫn khí rộng, phế nang chứa dịch.', 'Piece A: narrow airway, clear air sacs. Piece B: wide airway, fluid in the air sacs.') }),
          mc('b8ld-p3', 'find-error',
            q('Hải bị hen. Hôm thứ bảy Lan đang sổ mũi sang chơi. Thứ hai Hải sổ mũi rồi lên cơn hen. Bà nói: “Tại Lan lây hen cho cháu.” Bà nhầm ở đâu?', 'Hai has asthma. On Saturday Lan came to play with a runny nose. On Monday Hai had a runny nose, then an asthma attack. Grandma said, “Lan gave you asthma.” What is her mistake?'), [
              [q('Hen có lây, nhưng phải ăn chung bát mới lây được', 'Asthma does spread, but only by sharing a bowl'), q('Con xem lại hình có đường bị gạch chéo. Hen có mầm bệnh nào để đi theo cái bát không?', 'Look again at the picture with the crossed-out line. Does asthma have a germ that could travel on a bowl?')],
              [q('Hải lên cơn vì chơi quá vui, chẳng liên quan tới Lan', 'Hai was ill from too much fun, nothing to do with Lan'), q('Trước cơn hen, Hải có thêm dấu hiệu gì giống Lan?', 'Before the attack, what sign did Hai share with Lan?')],
              [q('Lan chỉ truyền virus cảm, còn hen là Hải vốn có sẵn', 'Lan passed on just a cold; Hai already had asthma'), q('Cái lây và cái nổi lên là hai thứ khác nhau.', 'What spread and what flared up are two different things.'), true],
              [q('Lan cũng đang mắc hen mà cả hai nhà chưa ai biết', 'Lan has asthma too, but neither family knows'), q('Sổ mũi đã đủ để nói Lan bị hen chưa? Mà nếu có, hen có truyền sang bạn được không?', 'Is a runny nose enough to say Lan has asthma? And even so, could it pass to a friend?')]
            ], q('Cảm lạnh, cúm hay làm cơn hen nổi lên. Vì vậy khi đang sổ mũi, Lan hẹn Hải hôm khác là tốt cho cả hai. Lúc Lan khoẻ, hai bạn cứ chơi với nhau.', 'Colds and flu often set off asthma. So when Lan has a runny nose, meeting another day is better for both. When Lan is well, they can play as usual.')),
          mc('b8ld-p4', 'what-if',
            q('Bi bị hen đang ngồi chơi trong phòng khách. Nếu chú hút thuốc lá điện tử mùi dâu ngay cạnh thì phổi của Bi dễ ra sao?', 'Bi, who has asthma, is playing in the living room. What may happen to Bi’s lungs if an uncle vapes a strawberry e-cigarette right there?'), [
              [q('Không sao, vì thứ bay ra chỉ là hơi nước có mùi', 'Nothing, as what comes out is only scented steam'), q('Nước thường có tự có mùi dâu và nicotine không? Trong hơi ấy còn những gì?', 'Does plain water contain strawberry flavour and nicotine? What else is in it?')],
              [q('Dễ khò khè hơn, vì hơi ấy mang theo bụi rất nhỏ', 'More likely to wheeze, as it carries very fine dust'), q('Không có lửa, không có khói đen mà vẫn có thứ gây hại bay ra.', 'No flame and no dark smoke, yet harmful stuff still comes out.'), true],
              [q('Dễ thở hơn, vì hơi ấm làm loãng đờm ở trong ống', 'Easier breathing, as the warm mist thins the phlegm'), q('Hơi ấy có phải thuốc bác sĩ kê cho Bi không?', 'Is that mist something a doctor prescribed for Bi?')],
              [q('Không sao, miễn là chú quay mặt ra phía cửa sổ', 'Nothing, as long as he turns towards the window'), q('Hơi thở ra rồi có đứng yên một chỗ trong phòng không?', 'Once breathed out, does it stay in one spot of the room?')]
            ], q('WHO ghi nhận hơi thuốc lá điện tử làm tăng bụi mịn trong nhà và có thể hại cả người ngồi cạnh. Ở tuổi thiếu niên, ai phải hít hơi này trong nhà thì hay có triệu chứng hen hơn. Nhà có người bị hen cần không khói, không hơi thuốc.', 'WHO notes that e-cigarettes raise fine dust indoors and may harm people nearby. Teenagers who breathe this mist at home more often have asthma symptoms. A home with asthma needs no smoke and no vaping.')),
          mc('b8ld-p5', 'find-error',
            q('Hải lên cơn hen, lúc đầu ho dữ dội. Giờ Hải ho ít hẳn, chỉ nói được từng tiếng, môi xám. Nam bảo: “Bớt ho là đỡ rồi, để Hải nằm ngủ.” Nam nhầm ở đâu?', 'Hai has an asthma attack and coughs hard at first. Now Hai hardly coughs, gets out one word at a time, and has grey lips. Nam says, “Less coughing means better. Let Hai lie down and sleep.” What is Nam’s mistake?'), [
              [q('Tiếng ho giảm không đáng tin bằng lời nói và màu môi', 'Less coughing tells you less than speech and lip colour'), q('Phải nhìn cả người bệnh, đừng chỉ nghe tiếng ho.', 'Look at the whole person, not just the cough.'), true],
              [q('Hải phải ho mạnh trở lại thì đờm mới ra và mới đỡ', 'Hai must cough hard again to clear phlegm and improve'), q('Lúc này Hải còn đủ hơi để ho mạnh không?', 'Does Hai have enough breath to cough hard now?')],
              [q('Nên cho Hải uống nước ấm cho ấm môi rồi mới ngủ', 'Hai should have a warm drink to warm the lips, then sleep'), q('Môi xám vì lạnh, hay vì trong máu đang thiếu thứ gì?', 'Are the lips grey from cold, or is something missing from the blood?')],
              [q('Phải chờ thêm nửa tiếng, vì cơn hen nào cũng tự lui', 'Wait half an hour more, as every attack fades by itself'), q('Trong nửa tiếng ấy, nếu Hải lịm đi thì ai giúp được?', 'If Hai passes out during that half hour, who can help?')]
            ], q('Nói từng tiếng và môi xám là dấu hiệu cấp cứu. Gọi 115 và người lớn, để Hải ngồi thẳng, ở bên cạnh. Hải có thuốc cắt cơn của mình thì dùng đúng như bác sĩ đã dặn trong lúc chờ xe.', 'One word at a time and grey lips are emergency signs. Call 115 and an adult, keep Hai sitting up and stay close. If Hai has their own reliever, use it as the doctor has advised while waiting.')),
          mc('b8ld-p6', 'real-world',
            q('Khôi ho đã gần ba tuần, mai mẹ đưa đi khám. Tối nay Khôi nên ghi điều gì để giúp bác sĩ nhiều nhất?', 'Khoi has been coughing for almost three weeks and will see a doctor tomorrow. What should Khoi write down tonight to help the doctor most?'), [
              [q('Tên căn bệnh Khôi thấy giống mình nhất khi tìm trên mạng', 'The illness that seems closest to Khoi’s after an online search'), q('Nhớ lại ba bạn ở trạm y tế. Tên bệnh do mình đoán có chắc không?', 'Think of the three children at the clinic. How sure is a name you guess yourself?')],
              [q('Tên thuốc ho mà bạn cùng lớp uống tuần trước đã khỏi', 'The cough medicine that worked for a classmate last week'), q('Bạn ấy ho vì cùng nguyên nhân với Khôi hay chưa biết?', 'Do we know that the classmate had the same cause?')],
              [q('Số lần ho đếm được trong đúng một giờ trước khi ngủ', 'How many coughs there are in the last hour before bed'), q('Một giờ ấy có cho biết ba tuần vừa rồi ra sao không?', 'Does that one hour show what the last three weeks were like?')],
              [q('Ho từ hôm nào, nặng lúc nào, có sốt hay sụt cân không', 'When it began, when it is worst, any fever or weight loss'), q('Đó là những điều chỉ Khôi và mẹ biết.', 'Those are things only Khoi and his mum know.'), true]
            ], q('Khôi kể điều mình thấy, bác sĩ khám rồi tìm ra bệnh. Con cũng nên ghi thuốc đang uống và trong nhà có ai ho lâu hay hút thuốc không.', 'Khoi reports what he notices, and the doctor examines him and finds the illness. It also helps to note any medicine he takes, and whether anyone at home has a long cough or smokes.'))
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời đang chờ con quyết định.', 'Three real situations are waiting for your decision.'),
        questions: [
          mc('b8ld-a1', 'real-world',
            q('Chị Hoa vừa biết mình mắc lao phổi. Trạm y tế hỏi mấy tháng qua chị gặp những ai. Ai cần được khám trước nhất?', 'Hoa has just learned that she has lung TB. The clinic asks whom she has met in recent months. Who should be checked first?'), [
              [q('Bác Tư, sáng nào cũng bắt tay chị ở cổng chợ', 'Mr Tu, who shakes her hand each morning at the market'), q('Vi khuẩn lao đi vào người khác qua bàn tay hay qua đường nào?', 'Do TB bacteria enter another person through the hand, or some other way?')],
              [q('Bạn Hân, hôm qua uống nước bằng cốc của chị', 'Han, who drank from her cup yesterday'), q('Con xem lại hình căn phòng. Vi khuẩn lơ lửng ở đâu?', 'Look at the picture of the room again. Where are the bacteria floating?')],
              [q('Em Vy, tối nào cũng ngủ cùng phòng kín với chị', 'Vy, who sleeps in the same closed room every night'), q('Đêm nào cũng hít chung không khí nhiều giờ liền.', 'They share the same air for hours every night.'), true],
              [q('Cô Mận, tuần trước giặt chăn màn giúp chị', 'Ms Man, who washed her bedding last week'), q('Chạm vào vải có giống hít thở nhiều giờ cạnh người bệnh không?', 'Is touching cloth like breathing for hours beside a sick person?')]
            ], q('Lao không lây qua bắt tay, chung cốc bát hay chạm chăn màn. Vì vậy ở nhà chị Hoa, giữ phòng thoáng khí mới đáng lo hơn chuyện cất riêng bát đũa. Vy nên đi khám dù chưa ho.', 'TB does not spread by shaking hands, sharing cups or touching bedding. So at Hoa’s home, letting fresh air in matters more than keeping her bowls apart. Vy should be checked even without a cough.')),
          mc('b8ld-a2', 'real-world',
            q('Hải bị hen, đang được chữa ổn định và thích chạy. Lớp chọn đội tiếp sức, có bạn nói: “Cho Hải ngồi ngoài đi, lỡ lên cơn thì sao.” Con là đội trưởng, con làm gì?', 'Hai has asthma, well controlled by treatment, and loves running. The class is picking a relay team and someone says, “Leave Hai out, there might be an attack.” You are the captain. What do you do?'), [
              [q('Để Hải làm cổ động viên, chạy là việc của bạn khoẻ', 'Make Hai a supporter, as running is for healthy children'), q('Hải đang khoẻ và muốn chạy. Đã ai hỏi Hải chưa?', 'Hai is well and wants to run. Has anyone asked Hai?')],
              [q('Hỏi Hải và thầy: bác sĩ dặn gì, thuốc để ở đâu', 'Ask Hai and the teacher: the doctor’s advice, where the medicine is'), q('Vừa có Hải trong đội, vừa biết phải làm gì khi cần.', 'Hai is on the team, and everyone knows what to do if needed.'), true],
              [q('Cho Hải chạy, nhưng dặn giấu thầy kẻo thầy không cho', 'Let Hai run, but hide it from the teacher, who may say no'), q('Nếu giữa sân Hải khó thở, ai là người cần biết trước?', 'If Hai has trouble breathing on the track, who needs to know beforehand?')],
              [q('Cho Hải chạy và bảo cứ cố, mệt mấy cũng đừng dừng', 'Let Hai run, and say not to stop however hard it gets'), q('Khi ống dẫn khí hẹp lại mà vẫn cố chạy thì sao?', 'What if the airways narrow and Hai keeps on running?')]
            ], q('Người bị hen được chữa tốt vẫn nên vận động đều. Hải khởi động kĩ, mang theo thuốc cắt cơn như bác sĩ dặn, thấy tức ngực hay khò khè thì dừng ngay và báo thầy.', 'People whose asthma is well treated should still exercise regularly. Hai warms up well, brings the reliever as the doctor advised, and stops and tells the teacher at the first tight chest or wheeze.')),
          {
            id: 'b8ld-a3', type: 'open', kind: 'explain',
            prompt: q('Vy cùng lớp đang nghỉ ở nhà chữa lao. Vy nhắn: “Tớ hết ho rồi. Hay mai tớ thôi thuốc, đi học luôn? Ở nhà buồn quá, chắc chẳng ai nhớ tớ.” Con trả lời Vy thế nào?', 'Your classmate Vy is at home being treated for TB. Vy writes: “My cough is gone. Maybe I will stop the pills and come to school tomorrow? It is lonely here. I bet nobody misses me.” What do you answer?'),
            points: [
              q('Hết ho vẫn phải uống thuốc đủ thời gian bác sĩ dặn.', 'Even with no cough, keep taking the medicine for as long as the doctor says.'),
              q('Hỏi bác sĩ ngày nào đi học lại được, đừng tự quyết.', 'Ask the doctor when it is safe to come back, rather than deciding alone.'),
              q('Vẫn làm bạn: gọi điện, gửi bài, giữ chỗ cho Vy.', 'Stay friends: call, send notes, keep a seat for Vy.')
            ],
            model: q('Tớ nhớ cậu lắm! Hết ho là tin vui, nhưng cậu đừng thôi thuốc nhé, vì vi khuẩn có thể vẫn còn. Cậu hỏi bác sĩ xem hôm nào đi học lại được. Tối nay tớ gọi video, gửi bài cho cậu. Chỗ cạnh tớ vẫn để dành. Mắc bệnh không phải lỗi của cậu đâu.', 'I miss you a lot! No more cough is great news, but please do not stop the pills, as some bacteria may still be there. Ask your doctor which day you can come back. I will video call tonight and send you the notes. The seat next to me is still yours. Being ill is not your fault.'),
            explain: q('Uống thuốc đều, người bệnh sẽ tới lúc không còn lây nữa. Bác sĩ dựa vào kết quả khám để cho biết khi nào đi học lại. Lúc còn ở nhà, một cuộc gọi của bạn giúp Vy đỡ buồn.', 'With regular treatment there comes a time when the person can no longer pass TB on. The doctor uses check-up results to say when school is safe. Until then, a call from a friend helps Vy feel less alone.')
          }
        ],
        mission: q('Cùng bố mẹ đi một vòng quanh nhà tìm ba thứ dễ làm khó thở: khói, bụi và chỗ ẩm mốc. Chọn một thứ để bớt đi ngay tuần này, rồi mở cửa cho phòng con thoáng khí.', 'Walk round your home with your parents and look for three things that make breathing harder: smoke, dust and damp, mouldy spots. Choose one to reduce this week, then open up your room to fresh air.')
      },
      review: {
        cards: [
          { id: 'b8ld-r1', front: q('Hen, viêm phổi, lao phổi cản khí ở đâu?', 'Where do asthma, pneumonia and lung TB cause trouble?'), back: q('Hen làm ống dẫn khí sưng và siết hẹp. Viêm phổi làm phế nang ứ dịch, mủ. Lao phổi để lâu làm hỏng mô phổi.', 'Asthma makes airways swell and tighten. Pneumonia fills air sacs with fluid and pus. Lung TB, if left untreated, damages lung tissue.') },
          { id: 'b8ld-r2', front: q('Trong ba bệnh ấy, bệnh nào lây?', 'Which of the three can spread?'), back: q('Hen không lây. Mầm gây viêm phổi lây được. Lao lây qua không khí khi ở gần lâu, không lây qua bắt tay hay chung bát.', 'Asthma does not spread. The germs behind pneumonia can. TB spreads through air during long contact, not by shaking hands or sharing bowls.') },
          { id: 'b8ld-r3', front: q('Ho lúc nào thì phải đi khám?', 'When does a cough need a doctor?'), back: q('Ho hơn 2 tuần thì đi khám. Ho ra máu, sốt cao hay đau ngực thì đi ngay trong ngày. Con kể dấu hiệu, bác sĩ tìm ra bệnh.', 'See a doctor if it lasts over 2 weeks. Go the same day with blood, a high fever or chest pain. You report the signs; the doctor finds the illness.') },
          { id: 'b8ld-r4', front: q('Dấu hiệu khó thở nào phải gọi 115?', 'Which breathing signs mean calling 115?'), back: q('Nói đứt từng tiếng, ngực lõm khi hít, môi xanh hay xám, hoặc lơ mơ. Để người bệnh ngồi thẳng và ở bên cạnh.', 'Words coming one at a time, a chest that sucks in, blue or grey lips, or confusion. Keep the person sitting up and stay close.') },
          { id: 'b8ld-r5', front: q('Vì sao hết ho rồi vẫn phải uống tiếp thuốc lao?', 'Why keep taking TB medicine once the cough has gone?'), back: q('Vi khuẩn có thể còn sót. Bỏ sớm thì bệnh dễ trở lại và vi khuẩn có thể kháng thuốc. Uống đủ thời gian thì lao chữa khỏi được.', 'Some bacteria may be left. Stopping early lets the illness return, and the bacteria may become resistant. With the full course, TB can be cured.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
