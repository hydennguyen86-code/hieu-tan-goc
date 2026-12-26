/* Lesson: b8-addiction — Chất gây nghiện và hệ thần kinh (KHTN 8, Bài 37). Bài phòng ngừa: không mô tả cách dùng, cách tìm hay cách giấu chất nào. */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (chỗ nào chỉ đọc qua trích đoạn thì ghi rõ):
 * - Dopamine khiến não muốn lặp lại, chất gây nghiện làm tín hiệu mạnh hơn nhiều phần thưởng thường ngày, não bớt thụ thể, dung nạp, khó chịu khi thiếu chất,
 *   vùng trước trán chín sau cùng: NIDA, NIH, Drugs, Brains, and Behavior (2020-07), https://nida.nih.gov/publications/drugs-brains-behavior-science-addiction/drugs-brain .
 * - Nghiện chữa được, tái nghiện không phải là thất bại, não hồi phục được ít nhất một phần: NIDA, cùng tập, trang treatment-recovery.
 * - Não phát triển tới khoảng giữa tuổi 20, não tuổi teen dễ bị rượu làm hại: NIAAA, NIH (2024-11), https://www.niaaa.nih.gov/publications/alcohol-and-adolescent-brain .
 *   Mốc khoảng 25 tuổi: Surgeon General's Advisory (2018-12), https://www.cdc.gov/tobacco/basic_information/e-cigarettes/surgeon-general-advisory/ (trích đoạn).
 * - Phần lớn thuốc lá điện tử có nicotine, hại vùng não lo chú ý, học, tâm trạng: CDC (2024-10-17), https://www.cdc.gov/tobacco/e-cigarettes/youth.html .
 *   Dấu hiệu nghiện có thể tới trước khi dùng hằng ngày: CDC (2024-10-17), https://www.cdc.gov/tobacco/e-cigarettes/why-youth-vape.html .
 * - Triệu chứng khi thiếu nicotine và giảm dần theo thời gian: CDC (2024-09-27), https://www.cdc.gov/tobacco/campaign/tips/quit-smoking/7-common-withdrawal-symptoms/index.html ;
 *   nặng nhất trong tuần đầu: National Cancer Institute (2022-01-03), https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/withdrawal-fact-sheet .
 * - Người hút hay nhầm cơn thiếu nicotine với căng thẳng: NHS, https://www.nhs.uk/better-health/quit-smoking/why-quit-smoking/the-truth-about-smoking-stress-and-mental-health .
 * - Uống quen, ít thấy say vẫn hại gan, tim, não: NIAAA, Rethinking Drinking, bản đăng lại ở https://courses.lumenlearning.com/suny-hccc-fitness-1/chapter/rethinking-drinking/ .
 * - Tư vấn cùng thuốc cai làm cơ hội bỏ thuốc tăng hơn gấp đôi, thuốc lá điện tử có hại: WHO, Tobacco (2026-06-26), https://www.who.int/news-room/fact-sheets/detail/tobacco .
 * - Tổng đài cai thuốc lá miễn phí 1800 6606 (Bệnh viện Bạch Mai), 20,3% người được tư vấn không hút lại ít nhất 12 tháng: Sức khỏe & Đời sống, báo của Bộ Y tế
 *   (2026-08-05), https://suckhoedoisong.vn/tu-van-cai-nghien-thuoc-la-chia-khoa-giup-hang-tram-nghin-nguoi-tu-bo-khoi-thuoc-169260805163132989.htm . Trong bài làm tròn thành 20 trên 100.
 * - 8% học sinh 13–15 tuổi dùng thuốc lá điện tử năm 2023: Bộ Y tế, theo Sức khỏe & Đời sống (2025-01-23),
 *   https://suckhoedoisong.vn/bo-y-te-yeu-cau-day-manh-kiem-tra-phat-hien-xu-phat-nghiem-quang-cao-thuoc-la-dien-tu-nung-nong-169250123154244223.htm . Số 650 bạn là giả sử.
 * - Tổng đài quốc gia bảo vệ trẻ em 111, trẻ tự gọi được: Cục Bà mẹ và Trẻ em, Bộ Y tế, theo Sức khỏe & Đời sống (2026-05-09),
 *   https://suckhoedoisong.vn/tong-dai-111-tiep-nhan-hon-46000-cuoc-goi-trong-mot-thang-nhieu-tre-cau-cuu-vi-khung-hoang-tam-ly-16926050907065846.htm .
 * - Người uống rượu rồi bất tỉnh: gọi cấp cứu, không để một mình, đặt nằm nghiêng, đừng nghĩ ngủ là tỉnh, kể cho nhân viên cấp cứu đã uống gì, bao nhiêu: NIAAA (2025-12),
 *   https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-dangers-of-alcohol-overdose ; NHS (2026-06-04), https://www.nhs.uk/conditions/alcohol-poisoning/ .
 * - Luật Phòng, chống tác hại của rượu, bia 44/2019/QH14, Điều 5 khoản 1, 2 (Công báo 559+560, 2019-07-17): cấm xúi giục, ép người khác uống; cấm người chưa đủ 18 tuổi uống.
 * - Luật Phòng, chống tác hại của thuốc lá 09/2012/QH13, Điều 9: cấm người chưa đủ 18 tuổi sử dụng thuốc lá (trích đoạn).
 * - Thuốc lá điện tử bị cấm sản xuất, kinh doanh, sử dụng từ năm 2025: Nghị quyết 173/2024/QH15, theo https://xaydungchinhsach.chinhphu.vn/cam-san-xuat-kinh-doanh-nhap-khau-chua-chap-van-chuyen-su-dung-thuoc-la-dien-tu-thuoc-la-nung-nong-tu-nam-2025-119241214164955394.htm .
 *   Luật 55/2026/QH16 (thông qua 2026-11-21, hiệu lực 2027-07-01) ghi tiếp lệnh cấm này: https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luatso55luatsdbsluatpcthtl_final.signed.pdf .
 * Hình tế bào não trong bài là mô hình để hiểu, số chấm và số cổng là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', AMBER = '#d97706', VIOLET = '#6d28d9';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }

  /* A model, not anatomy. o.dots: how much the sending cell lets out; o.gates: open receivers out of 8; o.sub: an addictive substance is there.
   * Signal = dots x gates / 8; the dashed line is the everyday level, 4. */
  function level(o) { return o.dots * o.gates / 8; }
  function meter(x, bottom, v, hide) {
    var s = '<rect x="' + (x - 19) + '" y="' + (bottom - 136) + '" width="38" height="136" rx="4" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>';
    if (hide) return s + S.t(x, bottom - 24, '?', '?', { size: 24, weight: 800, fill: INK });
    return s + '<rect class="signal" data-v="' + v + '" x="' + (x - 14) + '" y="' + (bottom - 2 - 16 * v) + '" width="28" height="' + 16 * v + '" fill="' + AMBER + '"/>' + path('M' + (x - 28) + ',' + (bottom - 66) + ' H' + (x + 28), INK, 3, ' class="usual" stroke-dasharray="7 4"');
  }
  function synapse(o) {
    var s = '<rect x="18" y="24" width="82" height="152" rx="26" fill="#fef3c7" stroke="' + LINE + '" stroke-width="3"/><rect x="236" y="24" width="66" height="152" rx="18" fill="#dbeafe" stroke="' + LINE + '" stroke-width="3"/>';
    for (var k = 0; k < 6; k++) s += '<circle cx="' + (46 + 27 * (k % 2)) + '" cy="' + (62 + 36 * Math.floor(k / 2)) + '" r="7" fill="#ffffff" stroke="' + AMBER + '" stroke-width="3"/>';
    if (o.sub) for (k = 0; k < 3; k++) s += '<rect class="sub" x="90" y="' + (48 + 42 * k) + '" width="17" height="17" transform="rotate(45 98.5 ' + (56.5 + 42 * k) + ')" fill="#6d28d9" stroke="#ffffff" stroke-width="2"/>';
    for (k = 0; k < o.dots; k++) s += '<circle class="dot" cx="' + (o.dots > 4 ? 138 + 38 * (k % 2) : 157) + '" cy="' + (48 + 34 * (o.dots > 4 ? Math.floor(k / 2) : k)) + '" r="8" fill="' + AMBER + '"/>';
    var shut = o.gates === 8 ? [] : o.gates === 6 ? [2, 5] : [1, 3, 4, 6];
    for (k = 0; k < 8; k++) {
      var y = 39 + 17.5 * k;
      s += shut.indexOf(k) < 0 ? '<rect class="gate" x="214" y="' + (y - 5) + '" width="26" height="10" rx="4" fill="' + GREEN + '"/>' : '<rect class="shut" x="214" y="' + (y - 5) + '" width="26" height="10" rx="4" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>';
    }
    return s + (o.bare ? '' : S.arrow(307, 100, 323, 100, LINE)) + meter(358, 176, level(o), o.hide);
  }
  function face(cx, cy, mouth, hair) {
    return '<path d="M' + (cx - 44) + ',' + (cy + 74) + ' Q' + (cx - 40) + ',' + (cy + 38) + ' ' + cx + ',' + (cy + 36) + ' Q' + (cx + 40) + ',' + (cy + 38) + ' ' + (cx + 44) + ',' + (cy + 74) + ' Z" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="' + cx + '" cy="' + cy + '" r="34" fill="#fed7aa" stroke="' + LINE + '" stroke-width="2.5"/><path d="M' + (cx - 34) + ',' + (cy - 4) + ' Q' + (cx - 30) + ',' + (cy - 42) + ' ' + cx + ',' + (cy - 40) + ' Q' + (cx + 30) + ',' + (cy - 42) + ' ' + (cx + 34) + ',' + (cy - 4) + ' Q' + (cx + 16) + ',' + (cy - 22) + ' ' + cx + ',' + (cy - 20) + ' Q' + (cx - 16) + ',' + (cy - 22) + ' ' + (cx - 34) + ',' + (cy - 4) + ' Z" fill="' + (hair || '#1e293b') + '"/><circle cx="' + (cx - 12) + '" cy="' + (cy + 2) + '" r="3.5" fill="' + INK + '"/><circle cx="' + (cx + 12) + '" cy="' + (cy + 2) + '" r="3.5" fill="' + INK + '"/>' + path(mouth === 'sad' ? 'M' + (cx - 12) + ',' + (cy + 21) + ' Q' + cx + ',' + (cy + 11) + ' ' + (cx + 12) + ',' + (cy + 21) : mouth === 'flat' ? 'M' + (cx - 9) + ',' + (cy + 17) + ' h18' : 'M' + (cx - 12) + ',' + (cy + 13) + ' Q' + cx + ',' + (cy + 24) + ' ' + (cx + 12) + ',' + (cy + 13), INK, 3);
  }
  var days = '<rect x="24" y="30" width="138" height="112" rx="10" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><path d="M24,56 V40 Q24,30 34,30 H152 Q162,30 162,40 V56 Z" fill="' + RED + '"/>';
  for (var d = 0; d < 6; d++) {
    var dx = 38 + 40 * (d % 3), dy = 66 + 36 * Math.floor(d / 3);
    days += '<rect x="' + dx + '" y="' + dy + '" width="30" height="28" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>' + (d < 3 ? path('M' + (dx + 6) + ',' + (dy + 6) + ' l18,16 M' + (dx + 24) + ',' + (dy + 6) + ' l-18,16', RED, 4) : '');
  }
  var figHook = card(days + face(214 + 40, 74, 'sad') + path('M296,38 l12,-10 M302,54 l16,-4 M212,38 l-12,-10', AMBER, 4) + '<path d="M326,92 H382 L376,148 H332 Z" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="3"/><rect x="340" y="62" width="28" height="36" rx="3" transform="rotate(14 354 80)" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + lab(93, 178, 'ngày thứ ba', 'day three') + lab(254, 178, 'chú Tư', 'Uncle Tu') + lab(346, 178, 'đã vứt', 'binned'), 212);

  var figUsual = card(synapse({ dots: 4, gates: 8 }) + lab(59, 212, 'tế bào', 'cell') + lab(204, 212, 'cổng nhận', 'receivers', GREEN) + lab(337, 212, 'tín hiệu', 'signal', '#92400e'), 248);
  var figStrong = card(synapse({ dots: 8, gates: 8, sub: true }) + lab(112, 212, 'chất gây nghiện', 'the substance', VIOLET) + lab(312, 212, 'quá mạnh', 'too strong', '#92400e'), 248);
  var figFewer = card(synapse({ dots: 8, gates: 4, sub: true }) + lab(236, 212, 'bớt cổng nhận', 'fewer receivers', GREEN), 248);
  function pile(x) { var s = ''; for (var k = 0; k < 3; k++) s += '<rect class="sub" x="' + (x + 26 * k) + '" y="34" width="16" height="16" transform="rotate(45 ' + (x + 8 + 26 * k) + ' 42)" fill="' + VIOLET + '"/>'; return s; }
  var figSame = card(pile(66) + pile(266) + S.arrow(100, 62, 100, 82, LINE) + S.arrow(300, 62, 300, 82, LINE) + '<g transform="translate(0 52)">' + meter(100, 176, level({ dots: 8, gates: 8 })) + meter(300, 176, level({ dots: 8, gates: 4 })) + '</g>' + lab(100, 264, 'lúc đầu', 'at first') + lab(300, 264, 'về sau', 'later'), 300);
  var figLack = card(synapse({ dots: 4, gates: 4 }) + lab(76, 212, 'thiếu chất', 'without it') + lab(290, 212, 'dưới mức thường', 'below the usual', '#92400e'), 248);
  var figTeen = card('<g transform="translate(-10 0)"><path d="M150,190 V168 Q112,172 112,146 V128 L96,122 L112,96 Q112,26 196,26 Q284,28 284,108 Q284,150 262,166 V190 Z" fill="#fed7aa" stroke="' + LINE + '" stroke-width="3"/><path class="brain" d="M134,96 Q134,44 196,44 Q266,46 266,100 Q266,132 226,130 Q214,146 196,130 H150 Q134,126 134,96 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/><path class="front" d="M134,96 Q134,48 184,44 V130 H150 Q134,126 134,96 Z" fill="#ffffff" stroke="#9d174d" stroke-width="3" stroke-dasharray="7 4"/>' + path('M198,66 Q212,80 226,66 Q238,56 250,72 M198,96 Q212,110 226,96 Q238,86 250,102', '#9d174d', 2.5) + '</g>' + path('M140,72 H90', LINE, 2) + lab(48, 62, 'thuỳ', 'frontal', '#9d174d') + lab(48, 108, 'trán', 'lobe', '#9d174d') + lab(338, 86, 'chín sau', 'last to') + lab(338, 132, 'cùng', 'mature'), 214);
  var figHelp = card(face(74, 66, 'flat', '#475569') + face(204, 66, 'smile') + '<path d="M198,120 h12 M204,114 v12" stroke="' + RED + '" stroke-width="5"/><rect x="308" y="34" width="60" height="104" rx="10" fill="#1e293b"/><rect x="315" y="46" width="46" height="74" rx="3" fill="#dcfce7"/>' + path('M326,68 Q324,94 350,100 L350,88 L342,86 Q336,82 336,76 L334,66 Z', GREEN, 3) + lab(74, 176, 'muốn bỏ', 'quitting') + lab(204, 176, 'thầy thuốc', 'doctor') + lab(338, 176, 'tổng đài', 'helpline', GREEN), 212);

  function cell(x, y, o, vi, en) { o.bare = true; return '<rect x="' + x + '" y="' + y + '" width="184" height="150" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><g transform="translate(' + (x + 2) + ' ' + (y - 2) + ') scale(0.46)">' + synapse(o) + '</g>' + lab(x + 92, y + 112, vi, en); }
  var figSummary = card(cell(10, 10, { dots: 4, gates: 8 }, 'thường ngày', 'every day') + cell(206, 10, { dots: 8, gates: 8, sub: true }, 'quá mạnh', 'too strong') + cell(10, 172, { dots: 8, gates: 4, sub: true }, 'dung nạp', 'tolerance') + cell(206, 172, { dots: 4, gates: 4 }, 'thiếu chất', 'without it'), 334);

  /* p1: the same pot with the same steam, seen at two times. */
  function kitchen(x, h, m) {
    var a = (h * 30 + m / 2) * Math.PI / 180, b = m * 6 * Math.PI / 180, s = '';
    for (var k = 0; k < 3; k++) s += path('M' + (x - 24 + 24 * k) + ',94 Q' + (x - 33 + 24 * k) + ',82 ' + (x - 24 + 24 * k) + ',72 Q' + (x - 15 + 24 * k) + ',61 ' + (x - 24 + 24 * k) + ',50', '#94a3b8', 4, ' class="steam"');
    s += '<path d="M' + (x - 46) + ',104 H' + (x + 46) + ' V138 Q' + (x + 46) + ',152 ' + (x + 32) + ',152 H' + (x - 32) + ' Q' + (x - 46) + ',152 ' + (x - 46) + ',138 Z" fill="#94a3b8" stroke="' + LINE + '" stroke-width="3"/>' + path('M' + (x - 58) + ',116 H' + (x - 46) + ' M' + (x + 46) + ',116 H' + (x + 58), LINE, 6);
    s += '<circle cx="' + (x + 62) + '" cy="50" r="26" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + path('M' + (x + 62) + ',50 l' + (13 * Math.sin(a)).toFixed(1) + ',' + (-13 * Math.cos(a)).toFixed(1), INK, 4) + '<path class="minute" data-m="' + m + '" d="M' + (x + 62) + ',50 l' + (19 * Math.sin(b)).toFixed(1) + ',' + (-19 * Math.cos(b)).toFixed(1) + '" fill="none" stroke="' + RED + '" stroke-width="3"/>';
    return s;
  }
  var figKitchen = card(kitchen(90, 6, 0) + kitchen(290, 6, 20) + lab(90, 186, 'mới vào bếp', 'just came in') + lab(290, 186, '20 phút sau', '20 minutes later'), 222);
  var hundred = '';
  for (var n = 0; n < 100; n++) hundred += '<circle class="' + (n < 20 ? 'free' : 'other') + '" cx="' + (56 + 32 * (n % 10)) + '" cy="' + (26 + 18 * Math.floor(n / 10)) + '" r="7" fill="' + (n < 20 ? GREEN : '#ffffff') + '" stroke="' + (n < 20 ? GREEN : '#64748b') + '" stroke-width="2"/>';
  var figHundred = card(hundred + '<circle cx="52" cy="226" r="7" fill="' + GREEN + '"/>' + lab(72, 234, 'một năm không hút lại', 'smoke-free for a year', GREEN, 'start'), 268);

  var altUsual = q('Tế bào gửi thả 4 chấm dopamine. Tế bào nhận có 8 cổng mở. Cột tín hiệu cao ngang vạch thường ngày.', 'The sending cell lets out 4 dots of dopamine. The receiving cell has 8 open receivers. The signal bar reaches the everyday line.');
  var altFewer = q('Vẫn 8 chấm dopamine, nhưng bốn cổng nhận đã đóng, chỉ còn bốn cổng mở.', 'Still 8 dots of dopamine, but four receivers are shut and only four are open.');
  var altSame = q('Hai lần có lượng chất như nhau. Cột tín hiệu lúc đầu cao gấp đôi cột về sau.', 'The same amount both times. The signal bar at first is twice as high as later.');
  var altLack = q('Không có chất gây nghiện, tế bào thả 4 chấm mà chỉ còn bốn cổng mở. Cột tín hiệu thấp hơn vạch thường ngày.', 'Without the substance the cell lets out 4 dots and only four receivers are open. The signal bar is below the everyday line.');
  var altTeen = q('Đầu một bạn nhìn nghiêng. Vùng não sau trán viền nét đứt vì chưa phát triển xong.', 'A teenager’s head from the side. The brain area behind the forehead has a dashed edge, as it is not fully developed.');
  var altHelp = q('Một người muốn bỏ thuốc ngồi cạnh thầy thuốc. Bên cạnh là điện thoại gọi tổng đài.', 'A person who wants to quit sits next to a doctor. Beside them is a phone for the helpline.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-addiction',
    version: 1,
    minutes: 30,
    summary: q('Chất gây nghiện làm não thay đổi thế nào, vì sao khó bỏ, và con làm gì khi bị rủ hay khi có người cần giúp?', 'How do addictive substances change the brain, why is quitting hard, and what can you do when pressed or when someone needs help?'),
    terms: [q('chất gây nghiện', 'addictive substance'), q('dopamine', 'dopamine'), q('thụ thể', 'receptor'), q('dung nạp', 'tolerance'), q('phụ thuộc', 'dependence'), q('nicotine', 'nicotine'), q('ethanol', 'ethanol')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vật lý THPT QT', verified: '2026-12-26', title: q('KHTN 8 Bài 37: Hệ thần kinh và các giác quan ở người', 'The nervous system and the senses, a grade 8 lesson (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Cp8PqOdb5IM' },
      { kind: 'video', lang: 'en', source: 'Healthy Canadians', verified: '2026-12-26', title: q('Nicotine rất dễ gây nghiện (tiếng Anh, 15 giây)', 'Youth Vaping: Nicotine is very addictive'), url: 'https://www.youtube.com/watch?v=5LZJTrYisXE' },
      { kind: 'video', lang: 'en', source: 'Healthy Canadians', verified: '2026-12-26', title: q('Nicotine có thể hại não tuổi teen (tiếng Anh, 15 giây)', 'Youth Vaping: Vaping nicotine can harm teen brain development'), url: 'https://www.youtube.com/watch?v=Ow6Lz7q85cE' }
    ],
    steps: {
      hook: {
        scenario: q('Chú Tư hút thuốc mười năm rồi quyết tâm bỏ. Chú vứt hết thuốc vào thùng rác. Đến ngày thứ ba, chú cáu gắt, khó ngủ, làm gì cũng khó tập trung, dù chú rất muốn bỏ.', 'Uncle Tu smoked for ten years, then decided to quit. He threw all his cigarettes in the bin. By day three he is grumpy, sleeps badly and cannot focus, although he really wants to quit.'),
        prompt: q('Con đoán xem, vì sao chú Tư khó chịu như vậy?', 'Why do you think Uncle Tu feels so bad?'),
        figure: { svg: figHook, alt: q('Tờ lịch gạch ba ngày. Chú Tư nhăn mặt. Bên cạnh là thùng rác có bao thuốc đã vứt.', 'A calendar with three days crossed off. Uncle Tu frowns. Beside him is a bin with the thrown-away pack.') },
        options: [
          { text: q('Chú chưa đủ quyết tâm nên thấy khổ', 'He is not determined enough, so it hurts') },
          { text: q('Não chú quen nicotine, nay phải chỉnh lại', 'His brain got used to nicotine and must readjust') },
          { text: q('Phổi chú thiếu khói nên cả người mệt', 'His lungs miss the smoke, so he is tired all over') }
        ],
        answer: 1,
        reveal: q('Chú rất quyết tâm. Nhưng suốt mười năm, não chú đã tự chỉnh theo nicotine. Bây giờ não phải chỉnh lại, và việc đó cần thời gian. Não tự chỉnh bằng cách nào?', 'He is very determined. But for ten years his brain adjusted itself to nicotine. Now it has to adjust back, and that takes time. How does a brain adjust itself?')
      },
      explore: {
        intro: q('Trò đầu là mô hình tín hiệu “đáng làm lại” trong não. Trò sau là những câu rủ rê con có thể gặp. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The first game is a model of the brain’s “do it again” signal. The second has things people may say to press you. Pick a case, guess, then see the result. Only the first guess counts.'),
        widget: 'b8-addiction/signal-lab',
        tasks: [
          { id: 'b8ad-t1', auto: true, text: q('Mở Tín hiệu trong não. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Signals in the brain. Get 4 cases right on the first guess.') },
          { id: 'b8ad-t2', auto: true, text: q('Mở Nhận ra lời rủ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Spot the pressure. Get 4 cases right on the first guess.') },
          { id: 'b8ad-t3', auto: false, text: q('Nghĩ tới một người lớn con tin, có chuyện khó vẫn kể được. Nghĩ ra rồi thì đánh dấu.', 'Think of an adult you trust and could tell about something hard. Tick when you have someone in mind.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Não tự chỉnh thế nào', 'How the brain adjusts itself'),
            items: [
              { svg: figUsual, alt: altUsual, text: q('Khi con được khen hay ghi bàn, tế bào não thả một ít dopamine. Tín hiệu ấy báo rằng việc này đáng làm lại.', 'When you are praised or score a goal, brain cells let out a little dopamine. The signal says: worth doing again.') },
              { svg: figStrong, alt: q('Có chất gây nghiện, tế bào gửi thả 8 chấm dopamine. Cột tín hiệu vọt cao gấp đôi vạch thường ngày.', 'With an addictive substance the cell lets out 8 dots of dopamine. The signal bar is twice as high as the everyday line.'), text: q('Nicotine, ethanol trong rượu bia và ma tuý làm tín hiệu ấy mạnh khác thường. Não bị dạy phải tìm chất đó.', 'Nicotine, ethanol in alcoholic drinks and illegal drugs make that signal far too strong. The brain is trained to seek the substance.') },
              { svg: figFewer, alt: altFewer, text: q('Bị tín hiệu mạnh dội vào nhiều lần, tế bào nhận bớt các cổng nhận, gọi là thụ thể.', 'Hit by strong signals again and again, the receiving cell cuts down its receivers, called receptors.') },
              { svg: figSame, alt: altSame, text: q('Vẫn lượng chất ấy mà tín hiệu yếu hơn trước. Hiện tượng này gọi là dung nạp.', 'The same amount now gives a weaker signal than before. This is called tolerance.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Hình này là mô hình đơn giản. Trong não thật, mỗi chất tác động theo một cách riêng và gây ra nhiều thay đổi khác nữa.', 'This is a simple model. In a real brain each substance works in its own way and causes many other changes too.') },
          { type: 'check', question: mc('b8ad-c1', 'explain',
            q('Hai chú uống lượng bia như nhau. Chú Hùng uống quen nên trông vẫn tỉnh. Chú nói: “Uống không say là cơ thể khoẻ, bia không hại.” Vì sao chú nhầm?', 'Two men drink the same amount of beer. Hung drinks often and still looks sober. He says, “Not getting drunk means I am healthy; beer does me no harm.” Why is he mistaken?'), [
              [q('Gan chú đã lọc sạch bia trước khi bia tới não', 'His liver cleans out the beer before it reaches the brain'), q('Gan cần nhiều thời gian để xử lí ethanol. Trong lúc ấy, máu đưa ethanol đi những đâu?', 'The liver needs a long time to deal with ethanol. Where does the blood carry it meanwhile?')],
              [q('Não chú kém nhạy đi, còn gan và tim vẫn bị hại', 'His brain is less sensitive; liver and heart are still harmed'), q('Thấy ít say không có nghĩa là ethanol trong máu ít đi.', 'Feeling less drunk does not mean less ethanol in the blood.'), true],
              [q('Chú ăn no nên bia nằm yên trong dạ dày cả buổi', 'He is full, so the beer stays in his stomach all evening'), q('Ăn no chỉ làm ethanol vào máu chậm hơn. Cuối cùng nó có vào máu không?', 'A full stomach only slows ethanol down. Does it get into the blood in the end?')],
              [q('Bia chỉ hại người mới uống, chú đã qua lúc đó rồi', 'Beer harms only new drinkers, and he is past that stage'), q('Uống càng nhiều năm thì cơ thể tiếp xúc với ethanol nhiều lên hay ít đi?', 'Over more years of drinking, does the body meet more ethanol or less?')]
            ], q('Người ít thấy say thường uống nhiều hơn mà không biết mình đang bị hại. Đó là dấu hiệu cần cẩn thận, không phải điều để khoe.', 'People who feel little effect often drink more without noticing the harm. It is a reason for care, not for pride.')) },
          {
            type: 'chain',
            title: q('Vì sao khó bỏ, và vì sao bỏ được', 'Why quitting is hard, and why it can be done'),
            items: [
              { svg: figLack, alt: altLack, text: q('Khi thiếu chất, tín hiệu tụt dưới mức thường. Người ta thèm, bồn chồn, khó ngủ. Cơ thể đã phụ thuộc vào chất ấy.', 'Without the substance the signal drops below the usual. People crave it, feel restless, sleep badly. The body depends on it.') },
              { svg: figTeen, alt: altTeen, text: q('Vùng não lo cân nhắc, kiềm chế phát triển tới khoảng 25 tuổi. Não tuổi teen vì thế dễ bị nicotine tác động hơn.', 'The brain area for weighing choices and self-control develops until about 25. So nicotine affects a teenage brain more easily.') },
              { svg: figHelp, alt: altHelp, text: q('Nghiện là một bệnh chữa được. Não có thể hồi phục dần, và có người giúp thì đỡ khó hơn.', 'Addiction is a health problem that can be treated. The brain can slowly recover, and help makes it easier.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhiều người nghĩ ai nghiện là do hư hay lười. Thật ra não họ đã thay đổi. Người thân hút thuốc hay uống rượu vẫn đáng được con thương.', 'Many think addicted people are bad or lazy. In fact their brains have changed. A relative who smokes or drinks still deserves your love.') },
          { type: 'callout', kind: 'myth', text: q('Thuốc lá điện tử không phải chỉ là hơi nước. Phần lớn có nicotine. Việt Nam đã cấm bán và cấm dùng loại này từ năm 2025.', 'An e-cigarette is not just water vapour. Most contain nicotine. Viet Nam has banned selling and using them since 2025.') },
          { type: 'callout', kind: 'real', text: q('Ở Việt Nam, người chưa đủ 18 tuổi không được uống rượu bia, không được hút thuốc. Luật cũng cấm rủ rê, ép người khác uống.', 'In Viet Nam, people under 18 may not drink alcohol or smoke. The law also forbids pushing others to drink.') },
          { type: 'callout', kind: 'warning', text: q('Ai uống rượu hay dùng chất gì rồi gọi không tỉnh: gọi 115 ngay, đặt nằm nghiêng, ở lại bên họ. Đừng nghĩ để ngủ một giấc là tỉnh.', 'Someone drank or used something and will not wake: call 115 at once, lay them on their side and stay. Do not let them “sleep it off”.') },
          { type: 'callout', kind: 'real', text: q('Khó từ chối, hay lo cho ai đó? Con kể với người lớn con tin, cô y tế ở trường, hoặc gọi 111. Tổng đài cai thuốc lá miễn phí là 1800 6606.', 'Hard to say no, or worried about someone? Tell an adult you trust or the school nurse, or call 111. The free quit-smoking line is 1800 6606.') },
          { type: 'check', question: mc('b8ad-c2', 'explain',
            q('Một trang mạng bán thuốc lá điện tử viết: “Nghiên cứu cho thấy hàng của chúng tôi không gây nghiện.” Con nên hỏi câu nào trước để biết có tin được không?', 'A website selling e-cigarettes writes, “Research shows our product is not addictive.” Which question should you ask first to judge whether to believe it?'), [
              [q('Bài viết ấy đã có bao nhiêu lượt thích rồi?', 'How many likes does the post have so far?'), q('Một tin sai có thể được rất nhiều người bấm thích không?', 'Can a false story get a lot of likes?')],
              [q('Bài viết ấy có dùng nhiều từ khoa học không?', 'Does the post use many scientific words?'), q('Từ ngữ nghe khoa học thì ai cũng viết ra được.', 'Anyone can write words that sound scientific.')],
              [q('Trong lớp có bạn nào tin bài viết ấy không?', 'Does anyone in class believe the post?'), q('Bạn con tin thì bài viết có thêm bằng chứng nào không?', 'If a friend believes it, does the post gain any evidence?')],
              [q('Ai làm nghiên cứu ấy, họ có bán hàng này không?', 'Who did the research, and do they sell it?'), q('Người bán được lợi khi con tin, nên phải tìm thêm nguồn không bán hàng.', 'The seller gains if you believe it, so look for a source that sells nothing.'), true]
            ], q('Con đối chiếu với nơi không bán hàng, như Bộ Y tế hay Tổ chức Y tế Thế giới. Cả hai đều nói nicotine gây nghiện.', 'Check with places that sell nothing, such as the Ministry of Health or the World Health Organization. Both say nicotine is addictive.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn mô hình: thường ngày, tín hiệu ngang vạch; có chất gây nghiện, tín hiệu vọt cao; dung nạp, bớt cổng nhận; thiếu chất, tín hiệu dưới vạch.', 'Four models: every day, signal at the line; with an addictive substance, far above; tolerance, fewer receivers; without the substance, below the line.') },
        keyPoints: [
          { svg: figStrong, alt: q('Có chất gây nghiện, cột tín hiệu cao gấp đôi vạch thường ngày.', 'With an addictive substance the signal bar is twice the everyday line.'), text: q('Chất gây nghiện làm tín hiệu “đáng làm lại” mạnh khác thường.', 'Addictive substances make the “do it again” signal far too strong.') },
          { svg: figFewer, alt: altFewer, text: q('Não bớt thụ thể để chỉnh lại, đó là dung nạp.', 'The brain cuts down receptors to adjust: tolerance.') },
          { svg: figLack, alt: altLack, text: q('Phụ thuộc: thiếu chất thì tín hiệu tụt, người khó chịu.', 'Dependence: without the substance the signal drops and people feel bad.') },
          { svg: figTeen, alt: altTeen, text: q('Não tuổi teen chưa phát triển xong nên dễ bị tác động hơn.', 'The teenage brain is still developing, so it is affected more easily.') },
          { svg: figHelp, alt: altHelp, text: q('Nghiện là bệnh chữa được, và con luôn có người để hỏi.', 'Addiction can be treated, and there is always someone to ask.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Con đã biết tế bào thần kinh truyền tín hiệu. Ở đây con thấy điều gì xảy ra khi tín hiệu ấy mạnh khác thường.', 'You know that nerve cells pass signals. Here you see what happens when a signal is far too strong.') },
          { lesson: 'b8-breathing', note: q('Khói thuốc làm hại đường thở. Bài này cho biết vì sao biết là hại mà vẫn khó bỏ.', 'Smoke harms the airways. This lesson shows why quitting is hard even when people know that.') }
        ]
      },
      practice: {
        questions: [
          mc('b8ad-p1', 'connect',
            q('Bố nấu phở. Mới vào bếp, con thấy mùi rất đậm. 20 phút sau con gần như không thấy mùi, dù nồi vẫn bốc hơi như hình. Ở người dùng nicotine lâu ngày, chuyện gì giống như vậy?', 'Dad is cooking pho. When you walk in, the smell is strong. After 20 minutes you hardly notice it, though the pot steams as shown. What is similar in someone who has long used nicotine?'), [
              [q('Nơi nhận kém nhạy đi, dù lượng đến vẫn như cũ', 'The receiver is less sensitive, though as much arrives'), q('Mùi vẫn còn đó, chỉ có phần tiếp nhận của con đã thay đổi.', 'The smell is still there; only the receiving part has changed.'), true],
              [q('Chất ấy bay hết dọc đường nên não không gặp nữa', 'The substance is lost on the way and never meets the brain'), q('Con nhìn hơi nước ở hai lúc trong hình. Có lúc nào ít đi không?', 'Look at the steam at both times in the picture. Is there less at either one?')],
              [q('Cơ thể đã quen nên chất ấy không còn hại nữa', 'The body is used to it, so the substance does no more harm'), q('Con không thấy mùi nữa thì mùi có biến mất khỏi bếp không?', 'When you stop noticing the smell, has it left the kitchen?')],
              [q('Não ngừng làm việc nên không nhận được gì cả', 'The brain stops working, so it receives nothing at all'), q('Lúc ấy nếu có mùi khét, con có nhận ra ngay không?', 'If something started burning then, would you notice at once?')]
            ], q('Cơ thể hay giảm nhạy với thứ kéo dài mãi. Với mùi phở, ra ngoài một lát là mũi nhạy lại. Với nicotine, não cần nhiều thời gian hơn nhiều.', 'The body often becomes less sensitive to things that go on and on. With pho, a short walk outside resets your nose. With nicotine, the brain needs far longer.'),
            { svg: figKitchen, alt: q('Cùng một nồi phở lúc 6 giờ và lúc 6 giờ 20 phút. Hơi bốc lên như nhau.', 'The same pot of pho at 6 o’clock and at 20 past 6. The steam is the same.') }),
          {
            id: 'b8ad-p2', type: 'order', kind: 'explain',
            prompt: q('Chị Lan từng hút thuốc và nay bỏ hẳn, có bác sĩ giúp. Con xếp những việc xảy ra với chị theo đúng thứ tự.', 'Lan used to smoke and now quits for good with a doctor’s help. Put what happens to her in the right order.'),
            items: [
              { text: q('Chị ngừng hút, nicotine trong máu giảm dần', 'She stops smoking and the nicotine in her blood falls') },
              { text: q('Não đang quen có nicotine nay bị thiếu, tín hiệu tụt', 'Her brain, used to nicotine, now lacks it; the signal drops') },
              { text: q('Mấy ngày đầu chị thèm thuốc và cáu gắt nhiều nhất', 'In the first days her cravings and bad moods are at their worst') },
              { text: q('Chị vẫn không hút, não chỉnh lại từng chút', 'She still does not smoke, and her brain readjusts bit by bit') },
              { text: q('Nhiều tuần sau, cơn thèm thưa dần và nhẹ đi', 'Weeks later, cravings are rarer and weaker') }
            ],
            wrongFeedback: q('Con hỏi ba điều: cái gì đổi trong máu trước, não phản ứng ra sao, rồi cơ thể cần gì để đỡ dần.', 'Ask three things: what changes in the blood first, how the brain reacts, and what the body needs to get better.'),
            explain: q('Khó chịu nhất thường là tuần đầu, rồi đỡ dần nếu không hút lại. Biết trước điều này, người cai dễ kiên trì hơn.', 'The first week is usually the worst, then it eases as long as the person does not smoke again. Knowing this helps people keep going.')
          },
          mc('b8ad-p3', 'find-error',
            q('Bác Tám hay cáu khi lâu chưa hút thuốc, hút xong thì dịu lại. Bác bảo: “Thuốc lá chữa căng thẳng cho tôi.” Lời bác sai ở đâu?', 'Mr Tam gets grumpy when he has not smoked for a while, and calms down after a cigarette. He says, “Cigarettes cure my stress.” Where is the mistake?'), [
              [q('Bác hút chưa đủ nhiều nên thuốc chưa kịp có tác dụng', 'He does not smoke enough for the cigarettes to work'), q('Bác hút xong đã dịu ngay rồi. Điều cần hỏi là cơn cáu từ đâu tới.', 'He already calms down right away. The question is where the bad mood came from.')],
              [q('Nicotine không tới được não nên chẳng đổi được tâm trạng', 'Nicotine never reaches the brain, so it cannot change moods'), q('Nếu vậy thì làm sao bác thấy khác đi sau khi hút?', 'Then how could he feel different after smoking?')],
              [q('Thuốc chỉ làm dịu cơn khó chịu do chính nó gây ra', 'It only calms the bad feeling that it caused itself'), q('Giữa hai lần hút, nicotine giảm nên bác khó chịu. Người không hút không có cơn ấy.', 'Between cigarettes nicotine falls, so he feels bad. Non-smokers do not get this.'), true],
              [q('Bác chỉ tưởng là mình cáu, thật ra bác vẫn vui', 'He only thinks he is grumpy; in fact he is happy'), q('Cơn khó chịu của người thiếu nicotine là có thật.', 'The bad feeling of someone lacking nicotine is real.')]
            ], q('Rất nhiều người hút nhầm như bác. Khi bỏ được một thời gian, người ta thường bớt lo âu và căng thẳng hơn lúc còn hút.', 'Many smokers make the same mistake. After quitting for a while, people usually feel less anxious and stressed than when they smoked.')),
          mc('b8ad-p4', 'what-if',
            q('Huy rủ Linh hút thử sau giờ học. Linh không muốn nhưng ngại nói. Nếu Linh đáp “Để hôm khác nhé, nay tớ mệt” thì chuyện gì dễ xảy ra nhất?', 'Huy asks Linh to try smoking after school. Linh does not want to but feels shy. If Linh answers, “Another day, I’m tired today,” what is most likely to happen?'), [
              [q('Huy hiểu là Linh không thích và thôi rủ hẳn', 'Huy understands that Linh does not want to and stops asking'), q('Con đọc lại câu của Linh. Có chỗ nào nói là Linh không thích không?', 'Read what Linh said again. Does any part say Linh does not want to?')],
              [q('Hôm khác Huy lại rủ, vì câu ấy nghe như lời hẹn', 'Huy asks again another day, as it sounds like a promise'), q('Lí do “mệt” hôm sau sẽ hết, còn lời rủ thì vẫn còn.', 'Being tired will be over tomorrow, but the invitation will still stand.'), true],
              [q('Huy tự bỏ thuốc, vì thấy Linh lo cho mình', 'Huy quits smoking, because Linh cares about him'), q('Trong câu trả lời, Linh có nói gì tới sức khoẻ của Huy không?', 'Did Linh say anything about Huy’s health?')],
              [q('Huy giận ngay, vì bị từ chối quá thẳng', 'Huy gets angry at once, as the refusal is too blunt'), q('Câu của Linh thẳng hay vòng vo?', 'Is Linh’s answer blunt or roundabout?')]
            ], q('Linh có thể nói gọn “Tớ không hút”, rồi rủ sang việc khác như đi đá cầu. Bị nài mãi thì Linh có quyền đi chỗ khác mà không cần giải thích.', 'Linh can simply say, “I don’t smoke,” and suggest something else, like a game of shuttlecock. If the pushing goes on, Linh may walk away without explaining.')),
          {
            id: 'b8ad-p5', type: 'numeric', kind: 'compute',
            prompt: q('Huy bảo: “Cả trường ai cũng hút thuốc lá điện tử.” Theo Bộ Y tế, năm 2023 cứ 100 học sinh 13–15 tuổi thì khoảng 8 bạn dùng. Giả sử trường con có 650 bạn, cùng tỉ lệ ấy. Khoảng bao nhiêu bạn không dùng?', 'Huy says, “Everyone at school vapes.” The Ministry of Health found that in 2023 about 8 in 100 pupils aged 13–15 did. Suppose your school has 650 pupils at that rate. About how many do not vape?'),
            answer: 598, tolerance: 0.5, unit: q('bạn', 'pupils'),
            wrongFeedback: q('Con đọc lại câu hỏi xem đang hỏi nhóm nào. Rồi tính xem cứ 100 bạn thì nhóm ấy có mấy bạn.', 'Read again which group the question asks about. Then work out how many of them there are in every 100.'),
            explain: q('Cứ 100 bạn thì 100 − 8 = 92 bạn không dùng. Vậy có khoảng 650 × 92 : 100 = 598 bạn. Người không hút đông hơn hẳn, nên con không hề lẻ loi.', 'In every 100, 100 − 8 = 92 do not vape. So about 650 × 92 : 100 = 598 pupils. Those who do not are far more, so you are not alone at all.')
          },
          mc('b8ad-p6', 'real-world',
            q('Anh họ uống rượu rồi lịm đi. Con đã gọi 115 và ngồi cạnh anh. Bạn của anh thì thầm: “Đừng nói anh ấy uống rượu, kẻo bị mắng.” Con nói gì với nhân viên cấp cứu?', 'Your cousin drank alcohol and passed out. You have called 115 and sit beside him. His friend whispers, “Don’t say he drank, or he’ll be told off.” What do you tell the ambulance staff?'), [
              [q('Kể thật anh đã uống gì, chừng bao nhiêu, từ lúc nào', 'The truth: what he drank, about how much, since when'), q('Biết rõ nguyên nhân thì họ chữa đúng và nhanh hơn.', 'Knowing the cause helps them treat him correctly and faster.'), true],
              [q('Nói anh bị mệt, chuyện uống rượu để gia đình kể sau', 'Say he is just tired and let the family explain later'), q('Nếu nghe là “mệt”, họ sẽ nghĩ tới những bệnh nào? Có mất thời gian không?', 'If they hear “tired”, what illnesses will they think of? Would time be lost?')],
              [q('Nói là con không biết gì, để bạn của anh khỏi giận', 'Say you know nothing, so that his friend is not angry'), q('Lúc này điều gì gấp hơn, tính mạng của anh hay cơn giận của bạn anh?', 'What is more urgent now, his life or his friend’s anger?')],
              [q('Chỉ kể chuyện ấy khi họ hỏi đúng tên loại rượu', 'Mention it only if they ask for the exact kind of drink'), q('Họ mới tới, làm sao biết mà hỏi trúng loại rượu?', 'They have only just arrived. How could they know which drink to ask about?')]
            ], q('Nói thật không phải là mách lẻo. Con cũng kể nếu anh có uống thuốc hay dùng thứ gì khác. Chuyện nhắc nhở anh để khi anh khoẻ lại rồi tính.', 'Telling the truth is not telling tales. Also mention any medicine or anything else he took. Talking about what he did can wait until he is well.'))
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để nhận ra dấu hiệu, đọc số liệu và giúp một người bạn.', 'Use what you have learned to notice a sign, read some data and help a friend.'),
        mission: q('Tập nói to trước gương một câu từ chối ngắn của riêng con, rồi thêm một việc khác để rủ bạn làm. Sau đó hỏi một người lớn trong nhà xem hồi bằng tuổi con, họ từ chối lời rủ bằng cách nào.', 'In front of a mirror, say aloud your own short way of saying no, then add something else to do together. After that, ask an adult at home how they said no at your age.'),
        questions: [
          mc('b8ad-a1', 'real-world',
            q('Minh 14 tuổi nói: “Tớ chỉ hút thuốc lá điện tử cuối tuần nên chưa thể nghiện.” Chuyện nào dưới đây cho thấy Minh có thể đã phụ thuộc vào nicotine?', 'Minh, 14, says, “I only vape at weekends, so I can’t be addicted yet.” Which of these suggests that Minh may already depend on nicotine?'), [
              [q('Minh luôn hút cùng hai bạn, chưa bao giờ hút một mình', 'Minh always vapes with two friends, never alone'), q('Điều này cho biết Minh ở cạnh ai. Nó có cho biết cơ thể Minh ra sao khi thiếu nicotine không?', 'This tells you who Minh is with. Does it tell you how his body feels without nicotine?')],
              [q('Minh được một anh lớp trên rủ hút từ tháng trước', 'An older pupil got Minh to start last month'), q('Điều này nói về lúc bắt đầu. Dấu hiệu phụ thuộc nằm ở chỗ khác.', 'This is about how it began. The sign of dependence lies elsewhere.')],
              [q('Minh ho và rát họng mỗi khi hút ở chỗ kín gió', 'Minh coughs and has a sore throat after vaping indoors'), q('Đó là cổ họng bị kích ứng. Phụ thuộc là chuyện của não khi thiếu chất.', 'That is an irritated throat. Dependence is about the brain when the substance is missing.')],
              [q('Hôm thứ tư không hút, Minh đứng ngồi không yên cả buổi', 'On Wednesday, without it, Minh could not sit still all day'), q('Khó chịu khi thiếu nicotine là dấu hiệu não đã chỉnh theo nó.', 'Feeling bad without nicotine is a sign that the brain has adjusted to it.'), true]
            ], q('Ở tuổi teen, dấu hiệu phụ thuộc có thể tới sớm, có khi trước cả lúc hút hằng ngày. Nhận ra sớm và nhờ người lớn giúp thì dễ bỏ hơn.', 'In teenagers, signs of dependence can come early, sometimes before daily use. Noticing early and asking an adult for help makes quitting easier.')),
          mc('b8ad-a2', 'real-world',
            q('Cô của Mai tự cai thuốc hai lần chưa được, nay hỏi Mai có nên gọi tổng đài. WHO nói có tư vấn và thuốc cai, cơ hội bỏ được tăng hơn gấp đôi. Hình là kết quả một tổng đài. Mai nên nói gì?', 'Mai’s aunt tried twice alone to quit smoking and asks whether to call a helpline. WHO says counselling and medicine more than double the chance. The picture shows one helpline’s result. What should Mai say?'), [
              [q('“Cô gọi đi, gọi một lần là chắc chắn bỏ được luôn.”', '“Call them. After one call you will quit for sure.”'), q('Con đếm các chấm xanh trong hình. Có phải ai gọi cũng bỏ được không?', 'Count the green dots. Did everyone who called manage to quit?')],
              [q('“Cô đừng gọi, trong hình phần lớn đâu có bỏ được.”', '“Don’t call. Most people in the picture did not quit.”'), q('Muốn biết gọi có ích không, phải so với người tự cai. WHO nói gì về chuyện ấy?', 'To know if calling helps, compare with quitting alone. What does WHO say about that?')],
              [q('“Cô gọi đi, có người giúp thì dễ bỏ hơn tự cai.”', '“Call them. With help it is easier than alone.”'), q('Cơ hội tăng lên, tuy không ai hứa chắc được.', 'The chance goes up, though no one can promise success.'), true],
              [q('“Cô cai hỏng hai lần rồi, lần này chắc cũng vậy.”', '“You failed twice, so this time will be the same.”'), q('Hai lần trước cô cai một mình. Lần này có gì khác không?', 'The last two times she was on her own. Is anything different now?')]
            ], q('Hút lại rồi cai tiếp là chuyện hay gặp, không phải là thất bại. Mai chỉ cần động viên. Cai thuốc là việc của cô với thầy thuốc, Mai không phải canh cô.', 'Slipping and trying again is common; it is not failure. Mai only needs to encourage. Quitting is up to the aunt and her doctor, and Mai does not have to watch over her.'),
            { svg: figHundred, alt: q('100 chấm là 100 người được một tổng đài ở Việt Nam tư vấn. Hai hàng chấm xanh là người không hút lại suốt một năm.', '100 dots are 100 people advised by a helpline in Viet Nam. Two rows of green dots are those who stayed smoke-free for a year.') }),
          {
            id: 'b8ad-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân nhắn: “Tớ hút thuốc lá điện tử mấy tháng nay, muốn bỏ mà không được. Tớ kém quá. Cậu đừng kể ai nhé.” Con viết câu trả lời cho bạn.', 'A close friend writes, “I’ve been vaping for months. I want to stop but can’t. I’m so weak. Don’t tell anyone.” Write your answer.'),
            points: [
              q('Không chê bạn. Bạn khó bỏ vì não đã chỉnh theo nicotine, không phải vì bạn kém.', 'Do not blame your friend. Quitting is hard because the brain has adjusted to nicotine, not because of weakness.'),
              q('Rủ bạn cùng tới gặp một người lớn tin cậy, cô y tế, bác sĩ, hoặc gọi 1800 6606 hay 111.', 'Offer to go together to a trusted adult, the school nurse or a doctor, or call 1800 6606 or 111.'),
              q('Nói thật là con không giữ kín một mình được khi sức khoẻ của bạn gặp nguy hiểm.', 'Be honest that you cannot keep it to yourself if your friend’s health is in danger.')
            ],
            model: q('Cảm ơn cậu đã kể cho tớ. Cậu không kém đâu, não cậu quen có nicotine nên bỏ mới khó như vậy. Có người giúp thì dễ hơn. Mai tớ đi cùng cậu gặp cô y tế nhé, hoặc mình gọi 1800 6606. Tớ không kể lung tung đâu. Nhưng nếu cậu mệt nặng, tớ phải báo người lớn ngay.', 'Thank you for telling me. You are not weak. Your brain got used to nicotine, and that is why it is so hard. It is easier with help. Tomorrow I’ll go with you to the school nurse, or we can call 1800 6606. I won’t spread it around. But if you feel really ill, I must tell an adult at once.'),
            explain: q('Con không phải tự mình chữa cho bạn. Việc của con là lắng nghe và nối bạn với người giúp được. Kể với người lớn để bạn an toàn không phải là phản bội.', 'You do not have to cure your friend yourself. Your part is to listen and connect them with someone who can help. Telling an adult to keep a friend safe is not a betrayal.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8ad-r1', front: q('Chất gây nghiện làm gì với tín hiệu “đáng làm lại” trong não?', 'What do addictive substances do to the brain’s “do it again” signal?'), back: q('Làm tín hiệu ấy mạnh khác thường, nên não bị dạy phải tìm chất đó. Ví dụ: nicotine trong thuốc lá, ethanol trong rượu bia, ma tuý.', 'They make it far too strong, so the brain is trained to seek the substance. Examples: nicotine in tobacco, ethanol in alcoholic drinks, illegal drugs.') },
          { id: 'b8ad-r2', front: q('Dung nạp và phụ thuộc khác nhau thế nào?', 'How do tolerance and dependence differ?'), back: q('Dung nạp: cùng một lượng mà não nhận tín hiệu yếu hơn trước. Phụ thuộc: thiếu chất thì thèm, bồn chồn, khó ngủ.', 'Tolerance: the same amount gives a weaker signal than before. Dependence: without the substance, a person craves it, is restless and sleeps badly.') },
          { id: 'b8ad-r3', front: q('Vì sao não tuổi teen dễ bị nicotine và rượu tác động hơn?', 'Why do nicotine and alcohol affect a teenage brain more easily?'), back: q('Não còn đang phát triển tới khoảng 25 tuổi. Vùng giúp cân nhắc và kiềm chế hoàn thiện sau cùng.', 'The brain keeps developing until about 25. The area for weighing choices and self-control matures last.') },
          { id: 'b8ad-r4', front: q('Muốn được giúp về thuốc lá, rượu hay khi bị rủ rê, con tìm ai?', 'Who can help with smoking, alcohol or pressure from others?'), back: q('Người lớn con tin, cô y tế ở trường, bác sĩ. Số 111 bảo vệ trẻ em. Số 1800 6606 tư vấn cai thuốc lá miễn phí.', 'An adult you trust, the school nurse, a doctor. 111 is the child protection line. 1800 6606 gives free advice on quitting smoking.') },
          { id: 'b8ad-r5', front: q('Có người uống rượu hay dùng chất gì rồi gọi không tỉnh. Con làm gì?', 'Someone drank or used something and will not wake up. What do you do?'), back: q('Gọi 115 ngay, gọi người lớn, đặt họ nằm nghiêng và ở lại bên họ. Kể thật với nhân viên cấp cứu.', 'Call 115 at once, get an adult, lay the person on their side and stay. Tell the ambulance staff the truth.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
