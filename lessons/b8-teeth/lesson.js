/* Lesson: b8-teeth — Vì sao răng bị sâu, cách phòng và xử trí khi răng rơi khỏi ổ (KHTN 8, Bài 32). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Mảng bám biến đường thành acid; chải ngày hai lần bằng kem có fluor 1000–1500 ppm; bớt đường, uống nước: WHO, Oral health (2025-03-17),
 *   https://www.who.int/news-room/fact-sheets/detail/oral-health ; WHO, Sugars and dental caries (2025-08-14), https://www.who.int/news-room/fact-sheets/detail/sugars-and-dental-caries .
 * - Răng mất rồi lấy lại khoáng cả ngày, nước bọt và fluor giúp men bù khoáng, đốm trắng còn lui được, lỗ thì nha sĩ phải trám; đường và tinh bột nuôi vi khuẩn;
 *   ăn bao nhiêu lần cũng quan trọng như ăn gì: NIDCR, NIH (2025-01), https://www.nidcr.nih.gov/health-info/tooth-decay/more-info/tooth-decay-process ; ban đầu thường không có triệu chứng: (2025-09) https://www.nidcr.nih.gov/health-info/tooth-decay .
 * - Càng ăn uống đồ ngọt nhiều lần càng dễ sâu răng: Childsmile, NHS Scotland, https://childsmile.nhs.scot/?p=47 . Nhấp đồ ngọt cả ngày thì răng không kịp hồi phục; sâu tới ngà hay buốt, tới tuỷ thì đau:
 *   Great Ormond Street Hospital (2017), https://www.gosh.nhs.uk/conditions-and-treatments/general-medical-conditions/tooth-decay/ .
 * - pH dưới khoảng 5,5 thì răng bắt đầu mất khoáng; các giai đoạn men, ngà, tuỷ; nuốt nhiều fluor có thể làm răng đổi màu: Cẩm nang MSD bản tiếng Việt, Sâu răng (2024-11), https://www.msdmanuals.com/vi/professional/rối-loạn-nha-khoa/các-bệnh-nha-khoa-thường-gặp/sâu-răng .
 * - Men, ngà, tuỷ, dây chằng quanh răng: OpenStax, Anatomy and Physiology 2e, 23.3, https://openstax.org/books/anatomy-and-physiology-2e/pages/23-3-the-mouth-pharynx-and-esophagus .
 * - Lượng kem: dưới 3 tuổi một lớp mỏng, 3–6 tuổi cỡ hạt đậu: NHS (2025-06-30), https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/ .
 *   CDC (2024-05-15) khuyên dưới 2 tuổi thì hỏi bác sĩ hay nha sĩ trước: https://www.cdc.gov/oral-health/prevention/oral-health-tips-for-children.html .
 * - Sau đồ chua: súc miệng bằng nước, đừng chải ngay: ADA (2025-10-22), https://www.ada.org/resources/ada-library/oral-health-topics/dental-erosion ; chờ ít nhất 30 phút: Healthdirect Australia (2025-07), https://www.healthdirect.gov.au/dental-erosion .
 * - Lợi chảy máu do mảng bám: NHS (2026-04-20), https://www.nhs.uk/conditions/gum-disease/ . Dấu hiệu cấp cứu: NHS (2026-03-18), https://www.nhs.uk/conditions/dental-abscess/ .
 * - Khám răng khoảng 6 tháng một lần: Bệnh viện Trung ương Quân đội 108 (2015-05-26), http://benhvien108.vn/sau-rang-va-phuong-phap-phong-tranh-o-lua-tuoi-hoc-duong.htm .
 * - Răng rơi khỏi ổ: cầm thân răng, rửa nhẹ bằng sữa, cắm lại ngay nếu làm được, không thì ngâm sữa, tới nha sĩ ngay; không cắm lại răng sữa: IADT 2020 (Fouad và cộng sự),
 *   https://eprints.whiterose.ac.uk/161687/1/IADT%20guidelines%20-%20Avulsion%20of%20permanent%20teeth.pdf ; NHS (2025-02-06), https://www.nhs.uk/conditions/knocked-out-tooth/ ;
 *   Báo Sức khoẻ và Đời sống (2023-06-18), https://suckhoedoisong.vn/so-cuu-rang-roi-khoi-o-dung-cach-khi-gap-tai-nan-chan-thuong-rang-169230616103916492.htm .
 *   Ép gạc cầm máu cho răng sữa: báo Hà Tĩnh dẫn lời bác sĩ nha khoa (2024-04-15), https://baohatinh.vn/rang-roi-khoi-huyet-o-rang-xu-tri-the-nao-post264815.html .
 *   Răng sữa: Bệnh viện 108 (2024-01-08), https://benhvien108.vn/chan-thuong-rang-sua.htm . Ngã đập đầu: NHS (2025-05-29), https://www.nhs.uk/conditions/head-injury-and-concussion/ .
 * - Chuyện "con sâu trong răng": Macaulay Museum of Dental History, https://waring.library.musc.edu/exhibits/macaulay/prevention.php .
 * Số phút acid, đồ thị pH và chuyện xông khói trong bài là giả sử. Hình răng vẽ để hiểu, không theo tỉ lệ thật. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', ACID = '#dc2626', PLAQUE = '#ca8a04';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }

  /* A back tooth cut in half, in a 120 x 190 box. stage: how far the decay has gone. */
  var DEEP = { enamel: 30, dentine: 50, pulp: 74 };
  function tooth(stage, o) {
    o = o || {};
    var s = (o.bare ? '' : '<path d="M-34,100 Q-8,84 14,92 L16,196 H-34 Z M154,100 Q128,84 106,92 L104,196 H154 Z" fill="' + (o.gum || '#fda4af') + '" stroke="#be123c" stroke-width="2"/>') +
      '<path class="enamel" d="M10,70 C4,30 14,6 34,8 Q48,10 60,20 Q72,10 86,8 C106,6 116,30 110,70 Q108,84 102,92 H18 Q12,84 10,70 Z" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="3"/>' +
      '<path class="dentine" d="M24,70 C20,42 28,24 40,26 Q52,30 60,36 Q68,30 80,26 C92,24 100,42 96,70 L102,92 C102,130 98,166 86,184 C78,180 76,146 60,126 C44,146 42,180 34,184 C22,166 18,130 18,92 Z" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/>' +
      '<path class="pulp" d="M44,62 C44,54 52,58 60,62 C68,58 76,54 76,62 L80,92 C82,120 86,150 85,172 C80,150 74,122 60,108 C46,122 40,150 35,172 C34,150 38,120 40,92 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.5"/>';
    if (stage === 'spot') s += '<ellipse class="spot" cx="60" cy="22" rx="13" ry="6" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>';
    else if (stage) { var y = DEEP[stage], w = stage === 'enamel' ? 7 : stage === 'dentine' ? 13 : 12; s += '<path class="cavity" data-depth="' + y + '" d="M54,16 L60,20 L66,16 L' + (60 + w) + ',' + Math.min(y - 4, 44) + ' Q60,' + (y + 4) + ' ' + (60 - w) + ',' + Math.min(y - 4, 44) + ' Z" fill="#451a03" stroke="#1c0a00" stroke-width="2"/>'; }
    return s;
  }
  function sweet(x, y) { return '<g class="candy">' + '<path d="M' + (x - 11) + ',' + y + ' l-9,-7 v14 Z M' + (x + 11) + ',' + y + ' l9,-7 v14 Z" fill="#f472b6" stroke="#9d174d" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="11" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.5"/></g>'; }
  function germ(x, y, r) { return '<rect class="germ" x="' + (x - 11) + '" y="' + (y - 5) + '" width="22" height="10" rx="5" transform="rotate(' + (r || 0) + ' ' + x + ' ' + y + ')" fill="#86efac" stroke="' + GREEN + '" stroke-width="2"/>'; }
  function cube(x, y) { return '<rect class="sugar" x="' + (x - 8) + '" y="' + (y - 8) + '" width="16" height="16" rx="2" fill="#ffffff" stroke="#9d174d" stroke-width="2.5"/>'; }
  function drop(x, y) { return '<path class="acid" d="M' + x + ',' + (y - 13) + ' q12,17 0,23 q-12,-6 0,-23 Z" fill="' + ACID + '"/>'; }

  /* Hook: six sweets each, all at once or one at a time. */
  function track(y) { return path('M64,' + y + ' H368', LINE, 3) + path('M64,' + (y - 7) + ' v14 M165,' + (y - 7) + ' v14 M266,' + (y - 7) + ' v14 M367,' + (y - 7) + ' v14', LINE, 3); }
  var hookA = '', hookB = '';
  for (var i = 0; i < 6; i++) { hookA += sweet(84, 146 - 24 * i); hookB += sweet(84 + 50 * i, 208); }
  var figHook = card(track(166) + hookA + track(230) + hookB + same(32, 154, 'An') + same(32, 216, 'Bi') + same(64, 262, '13:00') + same(165, 262, '14:00') + same(266, 262, '15:00') + same(356, 262, '16:00'), 282);

  var figParts = card(put(56, 20, 1.15, tooth()) + path('M182,64 H262 M150,108 H262 M138,172 H262', LINE, 2) + lab(270, 58, 'men răng', 'enamel', BLUE, 'start') + lab(270, 116, 'ngà răng', 'dentine', '#92400e', 'start') + lab(270, 180, 'tuỷ răng', 'pulp', '#9f1239', 'start'), 262);
  var film = '<path d="M20,150 V128 Q60,112 110,122 Q160,132 210,120 Q260,110 310,122 Q345,130 380,126 V150 Z" fill="#fef08a" stroke="' + PLAQUE + '" stroke-width="2.5"/>' + germ(60, 135, 10) + germ(112, 134, -14) + germ(166, 137, 6) + germ(222, 133, -8) + germ(276, 137, 12) + germ(334, 135, -6);
  var slab = '<rect x="20" y="150" width="360" height="34" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="3"/>';
  var figAcid = card(cube(60, 64) + cube(96, 52) + cube(132, 66) + S.arrow(96, 76, 96, 108, '#9d174d') + film + slab + drop(256, 98) + drop(296, 88) + drop(334, 100) + lab(180, 48, 'đường', 'sugar', '#9d174d') + lab(296, 24, 'thải acid', 'acid out', ACID) + lab(200, 212, 'mảng bám trên men răng', 'plaque on enamel', '#854d0e'), 246);
  /* Enamel as rows of mineral grains; some leave (down = false) or come back (down = true). */
  function grains(back) {
    var s = '', gone = { 2: 1, 5: 1, 8: 1 };
    for (var r = 0; r < 2; r++) for (var c = 0; c < 11; c++) {
      var x = 40 + 32 * c, y = 140 + 28 * r;
      if (!r && gone[c]) s += '<circle cx="' + x + '" cy="' + y + '" r="11" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/><circle class="loose" cx="' + x + '" cy="72" r="11" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' + (back ? S.arrow(x, 88, x, 124, BLUE) : S.arrow(x, 124, x, 88, ACID));
      else s += '<circle class="grain" cx="' + x + '" cy="' + y + '" r="11" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>';
    }
    return s;
  }
  var figLose = card(grains(false) + drop(56, 88) + drop(152, 88) + drop(248, 88) + drop(344, 88) + lab(200, 26, 'gặp acid', 'acid attack', ACID) + lab(200, 210, 'men mất khoáng, mềm đi', 'enamel loses minerals', INK), 246);
  function spit(x) { return '<path class="spit" d="M' + x + ',70 q14,20 0,27 q-14,-7 0,-27 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5"/>'; }
  var figBack = card(grains(true) + spit(56) + spit(152) + spit(248) + spit(344) + lab(200, 26, 'nước bọt và fluor', 'saliva and fluoride', '#0369a1') + lab(200, 210, 'men lấy lại khoáng', 'minerals come back', INK), 246);
  /* An and Bi: red = acid, blue = time to recover. 101 px an hour from 13:00; acid is drawn for 30 minutes after each time. */
  function belt(y, starts) {
    var s = '<rect x="64" y="' + y + '" width="303" height="26" fill="#bae6fd" stroke="' + LINE + '" stroke-width="2"/>';
    starts.forEach(function (x) { s += '<rect class="hit" x="' + x + '" y="' + y + '" width="42" height="26" fill="' + ACID + '"/>'; });
    return s;
  }
  var figOften = card(belt(40, [74]) + belt(104, [74, 124, 174, 224, 274, 324]) + same(32, 60, 'An') + same(32, 124, 'Bi') + '<rect x="70" y="160" width="22" height="22" fill="' + ACID + '"/>' + lab(102, 179, 'bị acid', 'acid', ACID, 'start') + '<rect x="206" y="160" width="22" height="22" fill="#bae6fd" stroke="' + LINE + '" stroke-width="2"/>' + lab(238, 179, 'bù khoáng', 'recovery', '#0369a1', 'start'), 216);

  var figSpot = card(put(56, 20, 1.15, tooth('spot')) + path('M146,42 L262,58', LINE, 2) + lab(270, 62, 'đốm trắng', 'white spot', INK, 'start') + lab(270, 150, 'chưa đau', 'no pain yet', GREEN, 'start'), 262);
  var figHole = card(put(56, 20, 1.15, tooth('dentine')) + path('M140,58 L262,68', LINE, 2) + lab(270, 72, 'lỗ sâu', 'a hole', '#451a03', 'start') + lab(270, 150, 'hay buốt', 'sharp pain', RED, 'start'), 262);
  var figPulp = card(put(56, 20, 1.15, tooth('pulp')) + path('M138,98 L262,82', LINE, 2) + lab(270, 72, 'tới tuỷ', 'in the pulp', '#9f1239', 'start') + '<path d="M278,152 l10,-14 6,18 10,-20 6,18 10,-14" fill="none" stroke="' + RED + '" stroke-width="4"/>' + lab(270, 188, 'đau nhức', 'bad ache', RED, 'start'), 262);
  var figGum = card(put(56, 20, 1.15, tooth(null, { gum: '#ef4444' }) + '<path class="plaque" d="M10,68 Q-2,82 8,96 L18,92 Q12,84 10,68 Z M110,68 Q122,82 112,96 L102,92 Q108,84 110,68 Z" fill="#facc15" stroke="' + PLAQUE + '" stroke-width="2.5"/>') + path('M192,116 L262,78', LINE, 2) + lab(270, 76, 'mảng bám', 'plaque', '#854d0e', 'start') + path('M222,190 H262', LINE, 2) + lab(270, 196, 'lợi đỏ', 'red gum', RED, 'start'), 262);
  /* A front tooth out of its socket: crown, root and the living layer around the root. */
  function front(x, y, k) { return put(x, y, k, '<path class="cells" d="M12,76 Q14,140 36,176 Q58,140 60,76" fill="none" stroke="#e11d48" stroke-width="7" stroke-dasharray="7 4"/><path d="M14,74 Q18,138 36,168 Q54,138 58,74 Z" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/><path d="M8,8 Q36,-2 64,8 Q70,48 58,76 Q36,64 14,76 Q2,48 8,8 Z" fill="#f8fafc" stroke="' + LINE + '" stroke-width="3"/>'); }
  var figRoot = card(front(80, 26, 1.12) + path('M150,62 H232 M146,140 H232', LINE, 2) + lab(240, 58, 'thân răng', 'crown', BLUE, 'start') + lab(240, 134, 'tế bào sống', 'living cells', '#be123c', 'start') + lab(240, 194, 'chân răng', 'root', '#92400e', 'start') + path('M128,188 H232', LINE, 2), 244);

  /* Summary: what attacks above, what protects below, the enamel in the middle. */
  var figSummary = card(cube(38, 44) + cube(62, 52) + lab(50, 94, 'đường', 'sugar', '#9d174d') + S.arrow(92, 48, 124, 48) + '<ellipse cx="172" cy="48" rx="40" ry="24" fill="#fef08a" stroke="' + PLAQUE + '" stroke-width="2.5"/>' + germ(158, 42, 10) + germ(184, 54, -12) + lab(172, 94, 'vi khuẩn', 'bacteria', '#854d0e') + S.arrow(220, 48, 262, 48) + drop(292, 50) + drop(316, 46) + drop(340, 52) + lab(318, 94, 'ra acid', 'acid', ACID) +
    S.arrow(316, 124, 316, 156, ACID) + lab(262, 148, 'lấy khoáng', 'takes minerals', ACID, 'end') + put(262, 162, 0.62, tooth('spot', { bare: true })) + lab(300, 306, 'men răng', 'enamel', BLUE) +
    spit(56).replace('M56,70', 'M56,190') + '<rect x="84" y="192" width="70" height="26" rx="6" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/><path d="M154,196 h10 v18 h-10 Z" fill="' + BLUE + '"/>' + S.arrow(178, 206, 252, 206, BLUE) + lab(110, 250, 'nước bọt, fluor', 'saliva, fluoride', '#0369a1') + lab(110, 306, 'trả khoáng', 'give them back', BLUE), 344);

  /* p2: when Hoa ate. */
  var figHoa = card(path('M50,92 H350', LINE, 3) + path('M50,84 v16 M150,84 v16 M250,84 v16 M350,84 v16', LINE, 3) + sweet(50, 58) + sweet(83.3, 58).replace('class="candy"', 'class="candy" data-m="20"') + sweet(250, 58) + same(50, 130, '14:00') + same(150, 130, '15:00') + same(250, 130, '16:00') + same(350, 130, '17:00'), 154);
  /* p3: made-up pH curve; 5.5 is the line. Points A to E sit on the curve. */
  function py(v) { return 34 + (7.5 - v) * 50; }
  var CURVE = [['A', 88, 7], ['B', 128, 5.5], ['C', 172, 4.5], ['D', 268, 5.5], ['E', 352, 6.8]];
  var figPh = card(path('M60,20 V228 H384', LINE, 3) + path('M60,' + py(5.5) + ' H384', ACID, 2.5, ' stroke-dasharray="8 5"') +
    path('M62,' + py(7) + ' H88 C104,' + py(7) + ' 112,' + py(6.1) + ' 128,' + py(5.5) + ' C140,' + py(5.05) + ' 152,' + py(4.5) + ' 172,' + py(4.5) + ' C204,' + py(4.5) + ' 234,' + py(5.1) + ' 268,' + py(5.5) + ' C296,' + py(5.83) + ' 318,' + py(6.8) + ' 352,' + py(6.8) + ' H380', BLUE, 4) +
    CURVE.map(function (p) { return '<circle class="mark" data-ph="' + p[2] + '" cx="' + p[1] + '" cy="' + py(p[2]) + '" r="6" fill="' + INK + '"/>'; }).join('') +
    same(100, py(7) - 13, 'A') + same(150, py(5.5) - 12, 'B') + same(172, py(4.5) + 30, 'C') + same(262, py(5.5) - 18, 'D') + same(352, py(6.8) - 14, 'E') + same(30, py(7) + 8, '7') + lab(30, py(5.5) + 8, '5,5', '5.5', ACID) + same(30, 30, 'pH') + lab(222, 254, 'thời gian', 'time'), 290);
  /* p5: Bống's brush. */
  var figBrush = card('<rect x="150" y="74" width="230" height="22" rx="11" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="3"/><rect x="24" y="70" width="140" height="28" rx="12" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="3"/>' + path('M34,70 V46 M46,70 V46 M58,70 V46 M70,70 V46 M82,70 V46 M94,70 V46 M106,70 V46 M118,70 V46 M130,70 V46 M142,70 V46 M154,70 V46', LINE, 5) + '<path class="paste" d="M28,46 Q24,22 44,26 Q58,12 74,24 Q90,12 106,24 Q122,12 136,24 Q160,16 160,46 Z" fill="#a7f3d0" stroke="#047857" stroke-width="3"/>' + lab(200, 136, 'bàn chải của em Bống', 'Bong’s toothbrush'), 170);
  /* a2: the tooth on the grass. */
  var blades = ''; for (var g = 0; g < 18; g++) blades += 'M' + (20 + 21 * g) + ',150 l' + (g % 2 ? 7 : -5) + ',-' + (24 + 7 * (g % 3)) + ' ';
  var figGrass = card('<rect x="12" y="146" width="376" height="46" rx="8" fill="#bbf7d0"/>' + path(blades, GREEN, 4) + '<g transform="translate(130 118) scale(0.62) rotate(-82)">' + '<path d="M14,74 Q18,138 36,168 Q54,138 58,74 Z" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/><path d="M8,8 Q36,-2 64,8 Q70,48 58,76 Q36,64 14,76 Q2,48 8,8 Z" fill="#f8fafc" stroke="' + LINE + '" stroke-width="3"/></g><circle cx="330" cy="116" r="32" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/><path d="M330,102 l13,10 -5,15 h-16 l-5,-15 Z" fill="' + INK + '"/>', 204);

  var altParts = q('Răng hàm cắt đôi. Men trắng bọc thân răng, bên dưới là ngà màu vàng, trong cùng là tuỷ màu hồng.', 'A back tooth cut in half. White enamel covers the crown, yellow dentine lies below it and pink pulp is in the centre.');
  var altAcid = q('Mảng bám có vi khuẩn phủ trên men răng. Các hạt đường đi vào mảng bám, những giọt acid hiện ra.', 'Plaque with bacteria covers the enamel. Sugar grains go into the plaque and drops of acid appear.');
  var altBack = q('Các hạt khoáng quay về chỗ trống trên men răng, nhờ nước bọt và fluor.', 'Mineral grains return to the gaps in the enamel, with help from saliva and fluoride.');
  var altOften = q('Dải của An có một ô đỏ, còn lại màu xanh. Dải của Bi có sáu ô đỏ sát nhau, màu xanh còn rất ít.', 'An’s bar has one red block and the rest is blue. Bi’s bar has six red blocks close together with very little blue.');
  var altHole = q('Răng cắt đôi có lỗ nâu xuyên qua men, vào tới ngà.', 'A tooth cut in half with a brown hole through the enamel into the dentine.');
  var altRoot = q('Một răng cửa nằm rời. Thân răng trắng ở trên. Quanh chân răng có một lớp tế bào sống màu đỏ.', 'A front tooth on its own. The white crown is at the top. A red layer of living cells surrounds the root.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-teeth',
    version: 1,
    minutes: 30,
    summary: q('Vi khuẩn, đường và acid làm thủng lớp cứng nhất cơ thể ra sao, và con giữ răng bằng cách nào?', 'How do bacteria, sugar and acid break through the hardest layer in the body, and how can you protect your teeth?'),
    terms: [q('men răng', 'enamel'), q('ngà răng', 'dentine'), q('tuỷ răng', 'pulp'), q('mảng bám', 'plaque'), q('khoáng', 'mineral'), q('kem có fluor', 'fluoride toothpaste'), q('lợi', 'gum'), q('răng vĩnh viễn', 'permanent tooth')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BV Hoan My Saigon', verified: '2026-12-26', title: q('Bệnh sâu răng, phòng ngừa và điều trị', 'Tooth decay: prevention and treatment (Vietnamese)'), url: 'https://www.youtube.com/watch?v=QA5l3135NO4' },
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Đại học Y dược TP.HCM', verified: '2026-12-26', title: q('Răng bật khỏi ổ răng, sơ cứu thế nào?', 'First aid for a knocked-out tooth (Vietnamese)'), url: 'https://www.youtube.com/watch?v=qebpNQ1W2YE' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Vì sao răng bị sâu? (tiếng Anh)', 'What causes cavities?'), url: 'https://www.youtube.com/watch?v=zGoBFU1q4g0' }
    ],
    steps: {
      hook: {
        scenario: q('An và Bi mỗi bạn có 6 viên kẹo giống hệt nhau. An ăn hết cả 6 viên một lúc sau bữa trưa. Bi để dành, chừng nửa tiếng lại ngậm một viên. Tối về, hai bạn chải răng như nhau.', 'An and Bi each have 6 identical sweets. An eats all 6 at once after lunch. Bi saves them and has one about every half hour. In the evening both brush their teeth the same way.'),
        prompt: q('Ngày nào cũng vậy thì răng bạn nào dễ sâu hơn?', 'If they do this every day, whose teeth are more likely to decay?'),
        figure: { svg: figHook, alt: q('Hai trục giờ từ 13:00 tới 16:00. Kẹo của An dồn một chỗ lúc đầu. Kẹo của Bi rải đều.', 'Two time lines from 13:00 to 16:00. An’s sweets are piled up at the start. Bi’s are spread out.') },
        options: [
          { text: q('An, vì 6 viên đường dồn vào một lúc', 'An, as six sweets of sugar arrive at once') },
          { text: q('Như nhau, vì cùng ăn 6 viên kẹo', 'The same, as both eat 6 sweets') },
          { text: q('Bi, vì ăn làm nhiều lần', 'Bi, as Bi has sweets more often') }
        ],
        answer: 2,
        reveal: q('Răng Bi dễ sâu hơn, dù số kẹo bằng nhau. Ăn bớt đường thì tốt cho cả hai. Nhưng số lần ăn cũng quan trọng không kém. Giữa hai lần ăn, trên răng có chuyện gì mà Bi bị thiệt?', 'Bi’s teeth are more at risk, even with the same number of sweets. Less sugar would help both. But how often you eat it matters too. What happens on a tooth between snacks that Bi misses out on?')
      },
      explore: {
        intro: q('Sau mỗi lần ăn uống đồ ngọt, răng bị acid tấn công một lúc. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'After each sweet snack or drink, acid attacks the teeth for a while. Pick a case, guess, then see the result. Only the first guess counts.'),
        widget: 'b8-teeth/tooth-lab',
        tasks: [
          { id: 'b8te-t1', auto: true, text: q('Mở Đếm giờ acid. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Acid clock. Get 4 cases right on the first guess.') },
          { id: 'b8te-t2', auto: true, text: q('Mở Sâu tới lớp nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How deep is it? Get 4 cases right on the first guess.') },
          { id: 'b8te-t3', auto: false, text: q('Nhớ lại hôm qua con ăn uống đồ ngọt vào những lúc nào. Đếm được mấy lần thì đánh dấu.', 'Think back to when you had sweet food or drink yesterday. Tick when you have counted the times.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Răng mất khoáng rồi lấy lại khoáng', 'Teeth lose minerals and get them back'),
            items: [
              { svg: figParts, alt: altParts, text: q('Men bọc ngoài, cứng nhất cơ thể. Bên dưới là ngà. Trong cùng là tuỷ, có mạch máu và dây thần kinh.', 'Enamel is the outer layer, the hardest in the body. Below it is dentine. Innermost is the pulp, with blood vessels and nerves.') },
              { svg: figAcid, alt: altAcid, text: q('Vi khuẩn sống trong mảng bám dính trên răng. Chúng dùng đường làm thức ăn và thải ra acid.', 'Bacteria live in the sticky plaque on teeth. They feed on sugar and give off acid.') },
              { svg: figLose, alt: q('Giọt acid chạm vào men. Ba hạt khoáng rời khỏi men, để lại chỗ trống.', 'Acid drops touch the enamel. Three mineral grains leave it and gaps remain.'), text: q('Acid lấy khoáng ra khỏi men. Đồ uống chua có sẵn acid cũng vậy. Men lúc đó mềm hơn bình thường.', 'Acid pulls minerals out of enamel. Sour drinks, which already contain acid, do the same. The enamel is softer for a while.') },
              { svg: figBack, alt: altBack, text: q('Hết acid, nước bọt mang khoáng trở lại cho men. Fluor trong kem đánh răng giúp thêm.', 'Once the acid is gone, saliva brings minerals back to the enamel. Fluoride in toothpaste helps.') },
              { svg: figOften, alt: altOften, text: q('An có cả buổi chiều để bù khoáng. Bi vừa hết đợt acid này lại tới đợt khác nên răng không kịp bù.', 'An has the whole afternoon to recover. Bi goes from one acid attack to the next, so the teeth cannot catch up.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tên bệnh là “sâu răng” nhưng trong răng không có con sâu nào. Thủ phạm là acid do vi khuẩn trong mảng bám tạo ra.', 'In Vietnamese the disease is called “tooth worm”, but no worm lives in a tooth. The culprit is acid made by bacteria in plaque.') },
          { type: 'check', question: mc('b8te-c1', 'explain',
            q('Ngân không thích kẹo, chỉ nhâm nhi bim bim khoai tây mặn suốt buổi chiều. Nha sĩ vẫn dặn Ngân coi chừng sâu răng. Vì sao?', 'Ngan does not like sweets. She just nibbles salty potato crisps all afternoon. The dentist still warns her about tooth decay. Why?'), [
              [q('Muối trong bim bim mài mòn men răng dần dần', 'Salt in the crisps slowly wears down the enamel'), q('Muối tan ngay trong nước bọt. Trong khoai tây còn chất gì vi khuẩn thích hơn?', 'Salt dissolves in saliva at once. What else is in potato that bacteria would like more?')],
              [q('Tinh bột dính ở răng bị cắt thành đường nuôi vi khuẩn', 'Starch stuck on teeth is cut into sugar for bacteria'), q('Enzyme trong nước bọt cắt tinh bột. Nhâm nhi cả chiều thì acid cũng có cả chiều.', 'An enzyme in saliva cuts starch. Nibbling all afternoon means acid all afternoon.'), true],
              [q('Bim bim giòn làm men răng nứt ra rồi thành lỗ sâu', 'Crunchy crisps crack the enamel and leave holes'), q('Men là lớp cứng nhất cơ thể. Con nhớ lại thứ gì lấy khoáng của men.', 'Enamel is the hardest layer in the body. Remember what takes its minerals.')],
              [q('Dầu mỡ phủ kín răng nên nước bọt không chạm tới được', 'Oil coats the teeth, so saliva cannot reach them'), q('Vi khuẩn cần một thứ để tạo ra acid. Dầu mỡ có phải thứ ấy không?', 'Bacteria need something to make acid from. Is oil that thing?')]
            ], q('Không ngọt chưa chắc đã lành cho răng. Bánh mì, bánh quy, bim bim dính lại kẽ răng cũng nuôi vi khuẩn. Đổi sang ăn đúng bữa thì răng có lúc nghỉ.', 'Food that is not sweet can still harm teeth. Bread, biscuits and crisps stuck between teeth also feed bacteria. Eating at mealtimes gives teeth a rest.')) },
          {
            type: 'chain',
            title: q('Khi răng và lợi bị bệnh', 'When teeth and gums get sick'),
            items: [
              { svg: figSpot, alt: q('Răng cắt đôi có một đốm trắng đục trên men, mặt răng còn liền.', 'A tooth cut in half with a chalky white spot on the enamel; the surface is still whole.'), text: q('Mất khoáng nhiều hơn được bù thì men có đốm trắng đục, chưa đau. Lúc này men còn lấy lại khoáng được.', 'When more is lost than returned, a chalky white spot appears. It does not hurt. Enamel can still get its minerals back.') },
              { svg: figHole, alt: altHole, text: q('Men thủng thành lỗ thì lỗ không tự liền, nha sĩ phải trám. Sâu tới ngà, răng hay buốt khi gặp lạnh, nóng, ngọt.', 'Once there is a hole, it cannot close by itself; a dentist must fill it. In dentine, cold, heat or sweets often sting.') },
              { svg: figPulp, alt: q('Răng cắt đôi, lỗ nâu đã ăn tới tuỷ màu hồng.', 'A tooth cut in half; the brown hole has reached the pink pulp.'), text: q('Vi khuẩn tới tuỷ thì răng đau nhức. Để lâu có thể nhiễm trùng, sưng cả mặt.', 'When bacteria reach the pulp, the tooth aches badly. If left, it can become infected and the face may swell.') },
              { svg: figGum, alt: q('Mảng bám màu vàng nằm ở chỗ răng gặp lợi. Lợi đỏ lên.', 'Yellow plaque sits where the tooth meets the gum. The gum is red.'), text: q('Mảng bám nằm ở mép lợi thì làm lợi đỏ, sưng và dễ chảy máu.', 'Plaque along the edge of the gum makes it red, swollen and quick to bleed.') },
              { svg: figRoot, alt: altRoot, text: q('Quanh chân răng có lớp tế bào sống giữ răng trong xương. Để khô hay chà xát thì lớp này hỏng.', 'A layer of living cells around the root holds the tooth in the bone. Drying or rubbing damages it.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Không đau thì răng chưa sâu? Chưa chắc. Sâu răng lúc đầu thường không đau, nên vẫn cần nha sĩ soi.', 'No pain, no decay? Not always. Early decay usually does not hurt, so a dentist still needs to look.') },
          { type: 'callout', kind: 'real', text: q('Ba việc giữ răng: chải ngày hai lần bằng kem có fluor, bớt số lần ăn uống đồ ngọt, khám răng khoảng 6 tháng một lần.', 'Three things protect teeth: brush twice a day with fluoride toothpaste, have sweet things less often, and see a dentist about every 6 months.') },
          { type: 'callout', kind: 'warning', text: q('Sưng mặt hay sưng trong miệng mà khó thở, khó nuốt, khó há miệng, sưng quanh mắt: báo người lớn, gọi 115 hoặc đi cấp cứu ngay.', 'Swollen face or mouth with trouble breathing, swallowing or opening the mouth, or swelling round the eye: tell an adult and call 115 or go to emergency care now.') },
          { type: 'check', question: mc('b8te-c2', 'real-world',
            q('Nha sĩ thấy răng Mai có một đốm trắng đục, mặt răng còn liền, chưa có lỗ. Mấy tháng tới Mai nên làm gì?', 'The dentist finds a chalky white spot on Mai’s tooth. The surface is whole and there is no hole. What should Mai do over the next few months?'), [
              [q('Xin trám ngay, vì đốm nào rồi cũng sẽ thành lỗ sâu', 'Ask for a filling now, as every spot turns into a hole'), q('Mặt răng còn liền thì men còn cơ hội nào? Con xem lại hình đốm trắng.', 'While the surface is whole, what chance does the enamel have? Look at the white spot picture again.')],
              [q('Cứ để đó, khi nào thấy đau thì mới đi khám', 'Leave it, and see a dentist only when it hurts'), q('Đến lúc răng đau thì acid đã đi qua lớp men rồi.', 'By the time it hurts, acid has already gone through the enamel.')],
              [q('Chà thật mạnh bằng kem tẩy trắng cho hết đốm', 'Scrub hard with whitening paste to remove the spot'), q('Đốm là chỗ men thiếu khoáng, không phải vết bẩn dính bên ngoài.', 'The spot is enamel short of minerals, not dirt on the outside.')],
              [q('Chải kem có fluor, bớt ăn vặt, khám lại theo hẹn', 'Use fluoride paste, snack less, return for the check'), q('Men có thêm khoáng và thời gian để bù, nha sĩ xem đốm có lan không.', 'The enamel gets minerals and time to recover, and the dentist checks whether the spot grows.'), true]
            ], q('Phát hiện sớm nên răng Mai có thể chưa cần khoan. Nha sĩ cũng có thể bôi fluor lên răng. Nếu đốm thành lỗ thì phải trám.', 'Found early, Mai’s tooth may not need drilling. The dentist may also put fluoride on it. If the spot becomes a hole, it needs a filling.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đường tới vi khuẩn, vi khuẩn tạo acid, acid lấy khoáng của men răng. Nước bọt và fluor trả khoáng cho men răng.', 'Sugar goes to bacteria, bacteria make acid, and acid takes minerals from enamel. Saliva and fluoride give minerals back.') },
        keyPoints: [
          { svg: figAcid, alt: altAcid, text: q('Vi khuẩn trong mảng bám dùng đường, tạo ra acid.', 'Bacteria in plaque use sugar and make acid.') },
          { svg: figBack, alt: altBack, text: q('Acid lấy khoáng của men, nước bọt và fluor giúp bù lại.', 'Acid takes minerals; saliva and fluoride help return them.') },
          { svg: figOften, alt: altOften, text: q('Ăn vặt nhiều lần thì răng không kịp bù khoáng.', 'With frequent snacks, teeth cannot catch up.') },
          { svg: figHole, alt: altHole, text: q('Đốm trắng còn lui được, đã thành lỗ thì phải trám.', 'A white spot can heal; a hole needs a filling.') },
          { svg: figRoot, alt: altRoot, text: q('Tế bào quanh chân răng sợ khô và sợ chà xát.', 'Cells around the root are harmed by drying and rubbing.') }
        ],
        links: [
          { lesson: 'b8-digestion', note: q('Răng nghiền thức ăn, enzyme nước bọt cắt tinh bột ngay trong miệng.', 'Teeth grind food, and an enzyme in saliva starts cutting starch in the mouth.') },
          { lesson: 'c8-acids-bases', note: q('Thang pH cho biết lúc nào trên răng đang có nhiều acid.', 'The pH scale tells when there is a lot of acid on the teeth.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8te-p1', type: 'order', kind: 'explain',
            prompt: q('Nhật kí về một chiếc răng của Tí rơi mất ngày tháng. Con xếp các mẩu giấy theo thứ tự răng hỏng dần.', 'Ti’s notes about one tooth have lost their dates. Put them in order as the tooth gets worse.'),
            items: [
              { text: q('Giờ học nào Tí cũng lén ngậm kẹo, tối lại hay quên chải răng.', 'Ti secretly sucks sweets in every class and often forgets to brush at night.') },
              { text: q('Nha sĩ soi thấy một đốm trắng đục. Tí chẳng thấy gì lạ.', 'The dentist sees a chalky white spot. Ti feels nothing odd.') },
              { text: q('Lưỡi chạm thấy một lỗ bé tí. Uống nước đá vẫn bình thường.', 'Ti’s tongue finds a tiny hole. Iced water still feels fine.') },
              { text: q('Ngụm nước đá nào cũng làm răng buốt nhói rồi hết.', 'Every sip of iced water gives a sharp pain that soon stops.') },
              { text: q('Răng tự đau nhức cả đêm, Tí không ngủ được.', 'The tooth aches all night by itself and Ti cannot sleep.') }
            ],
            wrongFeedback: q('Con tự hỏi ở mỗi mẩu giấy, chỗ hỏng đang ở men, ngà hay tuỷ.', 'For each note, ask whether the damage is in the enamel, the dentine or the pulp.'),
            explain: q('Chỗ hỏng đi từ ngoài vào, từ men tới ngà rồi tới tuỷ. Đi khám ở mẩu giấy thứ hai thì nhẹ nhàng hơn nhiều so với mẩu cuối.', 'The damage moves inwards, from enamel to dentine to pulp. Treating it at the second note is much easier than at the last one.')
          },
          {
            id: 'b8te-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cứ ăn một viên kẹo thì acid tấn công răng suốt 40 phút kể từ lúc ăn. Hoa ăn ba viên vào các lúc 14:00, 14:20 và 16:00. Răng Hoa bị acid tấn công tất cả bao nhiêu phút?', 'Suppose each sweet starts an acid attack that lasts 40 minutes from the moment it is eaten. Hoa eats three sweets, at 14:00, 14:20 and 16:00. For how many minutes in all are her teeth under attack?'),
            figure: { svg: figHoa, alt: q('Trục giờ từ 14:00 tới 17:00, ba viên kẹo ở 14:00, 14:20 và 16:00.', 'A time line from 14:00 to 17:00 with sweets at 14:00, 14:20 and 16:00.') },
            answer: 100, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 120, feedback: q('Lúc 14:20, đợt acid của viên đầu đã hết chưa? Đoạn nào con đếm hai lần?', 'At 14:20, was the first attack over? Which stretch did you count twice?') },
              { value: 80, feedback: q('Viên lúc 14:20 có làm đợt acid đầu kéo dài thêm không?', 'Does the sweet at 14:20 make the first attack last longer?') }
            ],
            wrongFeedback: q('Con tô từng đợt acid lên trục giờ rồi xem đợt nào chồng lên nhau.', 'Shade each attack on the time line and see which ones overlap.'),
            explain: q('Hai viên đầu tạo một đợt liền từ 14:00 tới 15:00, là 60 phút. Viên lúc 16:00 thêm 40 phút. Tất cả là 60 + 40 = 100 phút.', 'The first two sweets make one attack from 14:00 to 15:00, 60 minutes. The one at 16:00 adds 40 minutes. In all, 60 + 40 = 100 minutes.')
          },
          mc('b8te-p3', 'connect',
            q('Nối với bài Acid và base. Khi pH ở mảng bám xuống dưới 5,5 thì men bắt đầu mất khoáng. Đồ thị giả sử vẽ pH sau khi Tâm ăn kẹo lúc A. Men mất khoáng trong khoảng nào?', 'Link to Acids and bases. When the pH in plaque falls below 5.5, enamel starts to lose minerals. This made-up graph shows pH after Tam eats a sweet at A. During which stretch is enamel losing minerals?'), [
              [q('Từ A đến C', 'From A to C'), q('Ở đoạn này pH đang giảm. Ngay sau A, pH đã xuống dưới vạch đỏ chưa?', 'The pH is falling here. Just after A, is it already below the red line?')],
              [q('Từ C đến E', 'From C to E'), q('Ở đoạn này pH đang tăng. Ngay trước E, pH nằm trên hay dưới vạch đỏ?', 'The pH is rising here. Just before E, is it above or below the red line?')],
              [q('Từ B đến D', 'From B to D'), q('Cả đoạn này đường cong nằm dưới vạch đỏ, kể cả lúc pH đã tăng trở lại.', 'The curve stays under the red line here, even while the pH is climbing back.'), true],
              [q('Từ A đến E', 'From A to E'), q('Con so từng phần của đường cong với vạch đỏ, đừng chỉ xem pH có đổi hay không.', 'Compare each part of the curve with the red line, not just whether the pH changes.')]
            ], q('pH càng thấp thì càng nhiều acid. Ra khỏi khoảng ấy, men mới lấy lại khoáng. Ăn thêm một viên nữa thì đường cong lại tụt xuống từ đầu.', 'The lower the pH, the more acid. Only after that stretch can enamel get minerals back. One more sweet and the curve drops all over again.'),
            { svg: figPh, alt: q('Đường pH đi ngang ở A, tụt xuống qua B, thấp nhất ở C, tăng dần qua D rồi tới E. Vạch đỏ nét đứt ở mức 5,5 đi qua B và D.', 'The pH line is level at A, falls through B, is lowest at C, then rises through D to E. A dashed red line at 5.5 passes through B and D.') }),
          mc('b8te-p4', 'find-error',
            q('Khoa vừa uống một cốc nước chanh. Khoa nói: “Acid đang bám trên răng, phải lấy bàn chải chà sạch ngay mới kịp.” Khoa nhầm ở đâu?', 'Khoa has just had a glass of lime juice. He says, “There is acid on my teeth. I must scrub it off with a brush right now.” What is his mistake?'), [
              [q('Men đang mềm, chà lúc này dễ làm mòn men', 'Enamel is soft now, so scrubbing can wear it away'), q('Súc miệng bằng nước trước, để nước bọt có thời gian làm việc.', 'Rinse with water first and give saliva time to work.'), true],
              [q('Nước chanh chỉ có đường chứ không có acid', 'Lime juice contains sugar but no acid'), q('Con nhớ nước chanh làm quỳ tím đổi sang màu gì?', 'Remember what colour lime juice turns litmus.')],
              [q('Nước chanh xuống thẳng dạ dày, không chạm răng', 'Lime juice goes to the stomach and misses the teeth'), q('Trước khi xuống dạ dày, ngụm nước chanh đi qua đâu?', 'Where does a mouthful go before it reaches the stomach?')],
              [q('Bàn chải không lấy được acid, phải dùng tăm', 'A brush cannot remove acid; use a toothpick'), q('Acid tan trong nước bọt. Tăm có gắp được acid ra không?', 'Acid is dissolved in saliva. Can a toothpick pick it out?')]
            ], q('Uống đồ chua xong, con súc miệng bằng nước, chờ ít nhất 30 phút rồi mới chải. Sau khi nôn cũng làm như vậy, vì dịch dạ dày có acid.', 'After something sour, rinse with water and wait at least 30 minutes before brushing. Do the same after vomiting, because stomach juice is acidic.')),
          mc('b8te-p5', 'real-world',
            q('Em Bống 4 tuổi nặn kem có fluor kín cả mặt bàn chải như trong quảng cáo. Em lại hay nuốt kem vì thơm. Con giúp em thế nào?', 'Bong is 4. She covers the whole brush with fluoride toothpaste, as in the adverts. She also swallows it because it tastes nice. How do you help her?'), [
              [q('Đổi sang kem không có fluor để em nuốt thoải mái', 'Switch to paste without fluoride so she can swallow it'), q('Vậy thì men răng của em mất thứ gì đang giúp nó?', 'Then what help would her enamel lose?')],
              [q('Cứ để em nặn kín bàn chải, dặn em nuốt ít thôi', 'Let her cover the brush, but tell her to swallow less'), q('Kem đầy miệng thì em 4 tuổi có nhổ ra hết được không?', 'With a mouthful of paste, can a 4-year-old spit it all out?')],
              [q('Cất kem đi, em chải nước lã cho tới khi thay răng', 'Put it away; she brushes with water until new teeth come'), q('Còn mấy năm nữa em mới thay răng. Răng sữa có bị sâu không?', 'New teeth are years away. Can baby teeth decay?')],
              [q('Người lớn nặn cỡ hạt đậu, nhắc em nhổ kem ra', 'An adult puts on a pea-sized bit; remind her to spit'), q('Men vẫn được fluor giúp mà em không nuốt nhiều kem.', 'Her enamel still gets fluoride and she swallows little paste.'), true]
            ], q('Từ 3 đến 6 tuổi lấy cỡ hạt đậu. Dưới 3 tuổi chỉ phết một lớp mỏng, hỏi nha sĩ trước khi dùng. Nuốt nhiều fluor lâu ngày có thể làm răng đổi màu.', 'From 3 to 6, use a pea-sized amount. Under 3, use only a thin smear and ask a dentist first. Swallowing a lot of fluoride over time can discolour teeth.'),
            { svg: figBrush, alt: q('Một bàn chải có kem phủ kín từ đầu tới cuối phần lông.', 'A toothbrush with paste covering the bristles from end to end.') }),
          mc('b8te-p6', 'what-if',
            q('Lợi của Hùng đỏ và chảy máu mỗi khi chải răng. Nếu Hùng kiêng chải chỗ ấy hai tuần cho lợi lành thì sao?', 'Hung’s gum is red and bleeds whenever he brushes. What if he stops brushing that spot for two weeks to let it heal?'), [
              [q('Lợi lành hẳn, vì không bị bàn chải chạm vào nữa', 'It heals fully, as the brush no longer touches it'), q('Bàn chải nghỉ, nhưng thứ làm lợi đỏ lên có nghỉ không?', 'The brush rests, but does the thing that made it red rest too?')],
              [q('Mảng bám dày thêm, lợi có thể càng sưng đỏ hơn', 'Plaque builds up, and the gum may swell even more'), q('Vi khuẩn ở mép lợi không bị ai đụng tới nữa.', 'Nothing disturbs the bacteria at the edge of the gum any more.'), true],
              [q('Lợi vẫn y như cũ, vì chảy máu là do thiếu ngủ', 'No change, as the bleeding comes from lack of sleep'), q('Con xem lại hình mép lợi. Có gì nằm ở đó?', 'Look at the gum picture again. What is sitting there?')],
              [q('Răng chỗ ấy dễ sâu, còn lợi thì không ảnh hưởng', 'The tooth may decay, but the gum is not affected'), q('Con nhìn xem mảng bám chạm vào những gì ở mép lợi.', 'See what the plaque touches along the edge of the gum.')]
            ], q('Hùng nên chải nhẹ bằng bàn chải lông mềm, ngày hai lần, cả chỗ mép lợi, và đi nha sĩ xem lợi.', 'Hung should brush gently with a soft brush twice a day, including the edge of the gum, and have a dentist look at it.'))
        ]
      },
      apply: {
        intro: q('Bây giờ con dùng điều đã học để kiểm tra một lời đồn và xử trí khi răng bị rơi.', 'Now use what you have learned to test a rumour and to act when a tooth is knocked out.'),
        questions: [
          mc('b8te-a1', 'real-world',
            q('Một người bán thuốc đốt hạt cây, xông khói vào miệng khách rồi hứng bát nước. Trong bát có sợi trắng, ông bảo đó là con sâu trong răng. Thử cách nào thì biết sợi trắng có phải từ răng ra không?', 'A street healer burns seeds, lets the smoke into a customer’s mouth and holds a bowl of water below. White threads appear, and he says they are tooth worms. Which test shows whether they come from the tooth?'), [
              [q('Đốt đúng loại hạt ấy trên bát nước, không có khách', 'Burn the same seeds over a bowl with no customer'), q('Chỉ bỏ đi cái miệng, mọi thứ khác giữ nguyên. Đó là thí nghiệm đối chứng.', 'Only the mouth is taken away and the rest stays the same. That is a control test.'), true],
              [q('Xông cho mười khách nữa rồi đếm số sợi trắng', 'Smoke ten more customers and count the threads'), q('Lần nào cũng có cả hạt lẫn miệng khách. Làm sao biết sợi từ bên nào?', 'Each time there are both seeds and a mouth. How do you know which one they come from?')],
              [q('Hỏi xem khách có thấy đỡ đau sau khi xông không', 'Ask whether customers feel less pain afterwards'), q('Khách đỡ đau hay không có cho con biết sợi trắng là gì không?', 'Does less pain tell you what the threads are?')],
              [q('Hỏi ông đã chữa cho bao nhiêu người trong đời', 'Ask how many people he has treated in his life'), q('Nhiều người tin một điều thì điều ấy đã chắc đúng chưa?', 'If many people believe something, is it sure to be true?')]
            ], q('Không có ai mà sợi trắng vẫn hiện ra thì nó không đến từ răng. Răng sâu do acid của vi khuẩn, không có con sâu nào để bắt. Con đừng xông thử, đau răng thì đi nha sĩ.', 'If the threads appear with nobody there, they do not come from a tooth. Decay is caused by acid from bacteria; there is no worm to catch. Do not try the smoke. For toothache, see a dentist.')),
          mc('b8te-a2', 'real-world',
            q('Quân 13 tuổi, bị bóng đập vào miệng. Một răng cửa rơi ra cỏ, còn nguyên chân. Quân tỉnh táo. Thầy gọi xe đi nha sĩ, không dám tự cắm lại. Giữ răng thế nào?', 'A ball hits Quan, 13, in the mouth. A front tooth lands on the grass, root and all. He is awake. The teacher calls a car but does not dare to put it back. How should they keep the tooth?'), [
              [q('Kì chân răng cho thật sạch rồi gói vào giấy khô', 'Scrub the root clean, then wrap it in dry paper'), q('Lớp tế bào quanh chân răng sợ những gì nhỉ?', 'What harms the layer of cells around the root?')],
              [q('Ngâm răng vào cồn để diệt hết vi khuẩn bám trên đó', 'Put it in alcohol to kill all the bacteria on it'), q('Cồn diệt vi khuẩn. Còn tế bào sống ở chân răng thì sao?', 'Alcohol kills bacteria. What about the living cells on the root?')],
              [q('Cầm phần thân răng, thả vào hộp sữa tươi không đường', 'Hold it by the crown and drop it into plain fresh milk'), q('Không chạm vào chân răng, và sữa giữ cho tế bào ở đó khỏi khô.', 'Nobody touches the root, and milk keeps its cells from drying out.'), true],
              [q('Bỏ vào túi áo, chờ miệng hết chảy máu mới đi', 'Put it in a pocket and leave once the bleeding stops'), q('Trong túi áo, chân răng ướt hay khô dần? Chờ có lợi gì không?', 'In a pocket, does the root stay wet or dry out? Does waiting help?')]
            ], q('Đi nha sĩ ngay, từng phút đều quý. Nếu có người lớn làm được thì cắm lại răng vĩnh viễn tại chỗ là tốt nhất: rửa nhẹ bằng sữa, đặt đúng chiều, cắn nhẹ khăn sạch.', 'Go to the dentist at once; every minute counts. If an adult can do it, putting a permanent tooth back on the spot is best: rinse gently in milk, place it the right way round, and bite softly on a clean cloth.'),
            { svg: figGrass, alt: q('Một răng cửa còn cả chân nằm trên cỏ, cạnh quả bóng.', 'A front tooth with its root lies on the grass near a ball.') }),
          {
            id: 'b8te-a3', type: 'open', kind: 'explain',
            prompt: q('Em gái con 3 tuổi ngã, một răng cửa rơi hẳn ra. Em tỉnh, chỉ khóc. Bà nhặt răng định cắm lại ngay, vì nghe nói răng rơi cắm lại sẽ sống. Con nói gì với bà và làm gì tiếp?', 'Your 3-year-old sister falls and a front tooth comes right out. She is awake, just crying. Grandma wants to put it straight back, as she heard this saves a tooth. What do you tell her, and what do you do next?'),
            points: [
              q('Đó là răng sữa. Không cắm lại, vì có thể làm hỏng răng vĩnh viễn ở bên dưới.', 'She is 3, so it is a baby tooth. Do not put it back: that could damage the permanent tooth growing below.'),
              q('Người lớn giữ gạc sạch ép nhẹ lên chỗ chảy máu, dỗ em bình tĩnh.', 'An adult presses clean gauze gently on the bleeding spot and calms her.'),
              q('Đưa em đi nha sĩ khám, mang theo chiếc răng.', 'Take her to a dentist and bring the tooth.')
            ],
            model: q('Bà ơi, bà đừng cắm lại ạ. Cắm lại ngay chỉ dành cho răng vĩnh viễn. Em mới 3 tuổi, đây là răng sữa, bên dưới còn mầm răng vĩnh viễn, ấn vào có thể làm hỏng mầm. Bà giữ giúp cháu miếng gạc sạch ở chỗ chảy máu. Cháu gọi bố mẹ đưa em đi nha sĩ và mang theo chiếc răng.', 'Grandma, please do not put it back. That is only for permanent teeth. She is 3, so this is a baby tooth. A permanent tooth is growing below, and pushing could damage it. Please hold clean gauze on the bleeding spot. I will call our parents to take her to a dentist, and we will bring the tooth.'),
            explain: q('Nha sĩ xem răng có gãy sót không và hẹn theo dõi răng mới mọc. Nếu em ngã đập đầu mà lơ mơ, co giật hay khó đánh thức thì gọi 115 trước.', 'The dentist checks for broken pieces and follows how the new tooth comes in. If she hit her head and is drowsy, has a fit or is hard to wake, call 115 first.')
          }
        ],
        mission: q('Tối nay con đọc nhãn kem đánh răng ở nhà, tìm chữ fluor (hoặc fluoride) và số ppm. Tổ chức Y tế Thế giới khuyên từ 1 000 đến 1 500 ppm. Rồi con chọn một lần ăn vặt ngọt trong ngày để chuyển vào bữa chính.', 'Tonight, read the label of the toothpaste at home. Look for the word fluoride and the ppm number. The World Health Organization advises 1,000 to 1,500 ppm. Then pick one sweet snack of the day and move it to a mealtime.')
      },
      review: {
        cards: [
          { id: 'b8te-r1', front: q('Răng bị sâu như thế nào?', 'How does a tooth decay?'), back: q('Vi khuẩn trong mảng bám dùng đường, tạo ra acid. Acid lấy khoáng của men. Mất nhiều hơn được bù thì men thủng dần.', 'Bacteria in plaque use sugar and make acid. Acid takes minerals from enamel. When more is lost than returned, a hole forms.') },
          { id: 'b8te-r2', front: q('Vì sao số lần ăn ngọt cũng quan trọng như lượng đường?', 'Why does how often you eat sweets matter, not just how much?'), back: q('Mỗi lần ăn là một đợt acid. Ăn lắt nhắt thì nước bọt không kịp trả khoáng cho men.', 'Each time brings an acid attack. With constant snacks, saliva has no time to return minerals to the enamel.') },
          { id: 'b8te-r3', front: q('Đốm trắng và lỗ sâu khác nhau thế nào?', 'How do a white spot and a hole differ?'), back: q('Đốm trắng: men mất khoáng, còn có thể bù lại. Lỗ sâu: không tự liền, nha sĩ phải trám.', 'White spot: enamel has lost minerals but may get them back. Hole: it does not close by itself; a dentist must fill it.') },
          { id: 'b8te-r4', front: q('Răng rơi hẳn khỏi ổ thì làm gì?', 'What do you do when a tooth is knocked right out?'), back: q('Răng vĩnh viễn: cầm thân răng, không chà chân răng. Người lớn cắm lại được thì cắm ngay, không thì ngâm sữa tươi. Đi nha sĩ ngay. Răng sữa: không cắm lại, vẫn đi khám.', 'Permanent tooth: hold the crown, do not rub the root. If an adult can put it back, do so at once; if not, keep it in milk. Go to a dentist now. Baby tooth: do not put it back, but still see a dentist.') },
          { id: 'b8te-r5', front: q('Đau răng kèm dấu hiệu nào thì phải đi cấp cứu?', 'Which signs with toothache need emergency care?'), back: q('Sưng mặt hay sưng trong miệng mà khó thở, khó nuốt, khó há miệng, hoặc sưng quanh mắt. Gọi 115.', 'A swollen face or mouth with trouble breathing, swallowing or opening the mouth, or swelling round the eye. Call 115.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
