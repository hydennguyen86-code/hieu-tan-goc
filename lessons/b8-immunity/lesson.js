/* Lesson: b8-immunity — Miễn dịch, trí nhớ miễn dịch và vaccine (KHTN 8, phần máu và hệ tuần hoàn). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Quần đảo Faroe: University of Pittsburgh HSLS, "A natural experiment", https://dec.hsls.pitt.edu/s/measles/page/measles4 (7 782 người, khoảng 6 000 người mắc, 65 năm không có sởi,
 *   người trên 65 tuổi dường như miễn dịch). Không cụ nào Panum hỏi chuyện mắc sởi lần hai: trích đoạn tìm kiếm về P. L. Panum (Hektoen International,
 *   https://hekint.org/2021/08/18/peter-panum-and-the-geography-of-disease/, và các trang cùng kết quả).
 * - Da, lớp nhầy, kháng nguyên, kháng thể, tế bào nhớ, vaccine: WHO, "How do vaccines work?" (2025-02-25), https://www.who.int/news-room/feature-stories/detail/how-do-vaccines-work ;
 *   MedlinePlus (NIH), "Immune response" (2026-01-20), https://medlineplus.gov/ency/article/000821.htm .
 * - Bạch cầu nuốt mầm bệnh, sốt cản mầm bệnh: OpenStax Concepts of Biology 17.2, https://openstax.org/books/concepts-biology/pages/17-2-innate-immunity .
 * - Bạch cầu phá tế bào bị nhiễm, lần hai nhanh và nhiều hơn, kháng thể từ mẹ: OpenStax 17.3, https://openstax.org/books/concepts-biology/pages/17-3-adaptive-immunity .
 * - Kháng thể có sẵn: có tác dụng ngay, chỉ vài tuần tới vài tháng: CDC, "Immunity Types" (2024-07-30), https://www.cdc.gov/vaccines/basics/immunity-types.html .
 * - Cúm đổi kháng nguyên, vaccine được xem lại hằng năm: CDC (2024-09-17), https://www.cdc.gov/flu/php/viruses/change.html . Sởi chỉ có một kiểu kháng nguyên:
 *   CDC Pink Book, ch. 13 (2024), https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-13-measles.html .
 * - Đậu bò và đậu mùa: CDC, "History of Smallpox" (2024-10-23), https://www.cdc.gov/smallpox/about/history.html .
 * - Bệnh dại: WHO, "Rabies" (2026-09-17), https://www.who.int/news-room/fact-sheets/detail/rabies (rửa ít nhất 15 phút; kháng thể chỉ dùng khi vết thương nặng);
 *   CDC (2026-11-30), https://www.cdc.gov/rabies/hcp/clinical-care/post-exposure-prophylaxis.html (kháng thể có ngay, chờ vaccine có tác dụng).
 * - Sốt nhẹ, đau tay sau tiêm thường nhẹ và ngắn: WHO, "Vaccine safety" (2025-09-23), https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-vaccine-safety .
 * - Theo dõi ít nhất 30 phút tại điểm tiêm, 24 giờ ở nhà: Bộ Y tế, Thông tư 13/2026/TT-BYT, Điều 12 (đọc bản đăng lại),
 *   https://hethongphapluat.com/thong-tu-13-2026-tt-byt-quy-dinh-ve-hoat-dong-tiem-chung-do-bo-truong-bo-y-te-ban-hanh.html .
 * - Khi nào đi khám: Sức khỏe & Đời sống, báo của Bộ Y tế (2020-02-01 và 2023-09-27), https://suckhoedoisong.vn/tiem-chung-vacxin-the-nao-cho-an-toan-169154131.htm (từ 39 °C, co giật,
 *   khó thở, li bì, phản ứng quá 24 giờ), https://suckhoedoisong.vn/cach-nhan-biet-bat-thuong-sau-tiem-vaccine-169230926092937217.htm ; GOV.UK (2025-12-24),
 *   https://www.gov.uk/government/publications/what-to-expect-after-vaccinations/what-to-expect-after-vaccinations (gọi bác sĩ khi sốt 39–40 °C); HealthLinkBC (2025-11-20),
 *   https://www.healthlinkbc.ca/health-library/vaccinations/care-after-getting-immunization (cấp cứu khi khó thở, sưng môi, lưỡi, họng, co giật; ở đây cho chờ sốt 3 ngày, bài dùng mốc
 *   sớm hơn của Việt Nam là một ngày).
 * Số trong biểu đồ và trong câu hỏi về trường học, phòng thí nghiệm là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', SPIKE = '#78350f';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function g(x, y, inner, more) { return '<g transform="translate(' + x + ' ' + y + ')' + (more ? ' ' + more : '') + '">' + inner + '</g>'; }

  /* Antigens stand on the germ (base at 0, tip at -16); an antibody has two cups that fit over one kind. */
  var PEG = { tri: 'M-8,0 L0,-16 L8,0 Z', sq: 'M-7,0 V-14 H7 V0 Z', round: 'M-8,0 L-8,-6 A8,8 0 0 1 8,-6 L8,0 Z' };
  var CUP = { tri: 'M-11,0 L0,-20 L11,0', sq: 'M-11,0 V-18 H11 V0', round: 'M-11,0 L-11,-7 A11,11 0 0 1 11,-7 L11,0' };
  /** Antibody with its first cup open downwards at (0, 0); the stem points away. */
  function ab(kind) { return '<path class="ab" d="' + CUP[kind] + ' M0,-20 L17,-38 M17,-38 L34,-20 M17,-38 V-62" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="' + CUP[kind] + '" transform="translate(34 0)" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>'; }
  /** The same Y turned by 60 degrees: one cup sits on the germ at (0, 0), the other cup is free. */
  function abOn(kind) { return '<path class="ab" d="' + CUP[kind] + ' M0,-20 V-40 M0,-40 L17,-50 M0,-40 L-21,-52" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="' + CUP[kind] + '" transform="translate(34.3 -60) rotate(-120)" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>'; }
  /** Germ: kinds = antigens in turn round the circle; on = angles where an antibody sits. */
  function germ(cx, cy, r, kinds, on, fill) {
    var n = 8, s = '';
    for (var i = 0; i < n; i++) s += g(0, 0, g(0, -r + 1, '<path class="peg" data-s="' + kinds[i % kinds.length] + '" d="' + PEG[kinds[i % kinds.length]] + '" fill="#f59e0b" stroke="' + SPIKE + '" stroke-width="2"/>'), 'rotate(' + 45 * i + ')');
    (on || []).forEach(function (a) { s += g(0, 0, g(0, -r - 4, abOn(a[1])), 'rotate(' + a[0] + ')'); });
    return g(cx, cy, s + '<circle r="' + r + '" fill="' + (fill || '#fecaca') + '" stroke="' + RED + '" stroke-width="3"/>');
  }
  function rod(x, y, turn) { return g(x, y, '<rect class="bact" x="-15" y="-7" width="30" height="14" rx="7" fill="#86efac" stroke="' + GREEN + '" stroke-width="2.5"/>', 'rotate(' + (turn || 0) + ')'); }
  function tiny(x, y) { return '<circle class="virus" cx="' + x + '" cy="' + y + '" r="8" fill="#fca5a5" stroke="' + RED + '" stroke-width="2.5"/>'; }

  function face(cx, cy, r, hair, extra) {
    return '<path d="M' + (cx - r - 4) + ',' + (cy + r + 30) + ' Q' + (cx - r) + ',' + (cy + r + 4) + ' ' + cx + ',' + (cy + r + 2) + ' Q' + (cx + r) + ',' + (cy + r + 4) + ' ' + (cx + r + 4) + ',' + (cy + r + 30) + ' Z" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 5) + '" r="' + (r + 4) + '" fill="' + hair + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fed7aa" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<circle cx="' + (cx - r * 0.36) + '" cy="' + (cy - 3) + '" r="3.2" fill="' + INK + '"/><circle cx="' + (cx + r * 0.36) + '" cy="' + (cy - 3) + '" r="3.2" fill="' + INK + '"/>' + (extra || '');
  }
  function mouth(cx, cy, d) { return '<path d="M' + (cx - 9) + ',' + cy + ' Q' + cx + ',' + (cy + d) + ' ' + (cx + 9) + ',' + cy + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; }

  /* Hook: a child with measles in 1781, the same person old in 1846. */
  var spots = [[84, 66], [96, 92], [122, 70], [106, 58], [126, 88], [88, 82]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#dc2626"/>'; }).join('');
  var figHook = card('<rect x="14" y="14" width="180" height="146" rx="12" fill="#e0f2fe"/><rect x="206" y="14" width="180" height="146" rx="12" fill="#e0f2fe"/>' +
    face(104, 78, 32, '#78350f', spots + mouth(104, 97, -8)) + face(296, 78, 32, '#cbd5e1', '<path d="M276,68 h10 M306,68 h10 M284,100 q12,4 24,0" stroke="' + LINE + '" stroke-width="2.5" fill="none"/>') + '<path d="M350,140 V96 q0,-12 -12,-12" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>' +
    S.arrow(180, 60, 220, 60) + same(104, 190, '1781') + same(296, 190, '1846') + lab(104, 220, 'mắc sởi', 'has measles') + lab(296, 220, 'mắc lại?', 'ill again?'), 254);

  /* Layers. Each drawing sits in a box 180 wide, 120 high, so the summary can use it again. */
  function artSkin() {
    var s = '';
    for (var r = 0; r < 3; r++) for (var i = 0; i < 5; i++) s += '<rect x="' + (4 + 35 * i) + '" y="' + (62 + 19 * r) + '" width="33" height="17" rx="6" fill="' + ['#fcd9b6', '#fbbf8f', '#f9a873'][r] + '" stroke="#9a3412" stroke-width="1.5"/>';
    return s + rod(34, 46, 10) + rod(92, 40, -20) + rod(146, 47, 14);
  }
  function artMucus() {
    var s = '<rect x="4" y="34" width="174" height="34" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>';
    for (var i = 0; i < 5; i++) s += '<path d="M' + (12 + 35 * i) + ',88 v-14 M' + (20 + 35 * i) + ',88 v-14 M' + (28 + 35 * i) + ',88 v-14" stroke="#9a3412" stroke-width="2.5"/><rect x="' + (4 + 35 * i) + '" y="88" width="33" height="30" rx="6" fill="#fecdd3" stroke="#9f1239" stroke-width="1.5"/>';
    return s + tiny(40, 50) + tiny(94, 52) + tiny(144, 48);
  }
  function artEat() {
    return '<path d="M60,112 C24,112 14,78 34,58 C26,34 58,16 78,28 C96,8 128,14 130,34 C120,38 116,46 126,54 C134,60 146,58 150,66 C152,94 124,116 96,110 C84,116 72,114 60,112 Z" fill="#ddd6fe" stroke="#6d28d9" stroke-width="3"/><circle cx="66" cy="84" r="18" fill="#8b5cf6"/>' +
      '<circle cx="82" cy="50" r="19" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2"/>' + rod(82, 50, 20) + rod(148, 42, -10);
  }
  function memoryCell(x, y) {
    var s = '';
    [0, 90, 180, 270].forEach(function (a) { s += g(0, 0, g(0, -25, '<path d="M0,0 V-8 M-11,-26 L0,-8 L11,-26" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'), 'rotate(' + (45 + a) + ')'); });
    return '<g class="mem" transform="translate(' + x + ' ' + y + ')">' + s + '<circle r="25" fill="#c7d2fe" stroke="#3730a3" stroke-width="3"/><circle r="13" fill="#6366f1"/></g>';
  }
  var figBarrier = card(g(12, 6, artSkin()) + g(206, 6, artMucus()) + lab(100, 156, 'da lành', 'whole skin') + lab(296, 156, 'lớp nhầy ở mũi', 'mucus in the nose'), 192);
  var figEat = card(g(96, 8, artEat(), 'scale(1.15)') + lab(118, 174, 'bạch cầu', 'white cell', '#5b21b6') + lab(300, 174, 'vi khuẩn', 'bacterium', GREEN), 208);
  var figAnti = card(germ(128, 128, 40, ['tri'], [[45, 'tri'], [180, 'tri'], [270, 'tri']]) + g(318, 58, ab('sq'), 'rotate(180)') + g(318, 176, ab('round'), 'rotate(180)') + lab(200, 272, 'kháng thể chỉ khớp một loại', 'an antibody fits one kind only', BLUE), 308);
  var figKill = card('<ellipse cx="110" cy="96" rx="74" ry="68" fill="#fecdd3"/><path d="M36,96 C30,48 86,18 136,28 C178,34 190,70 182,96 M178,116 C168,152 130,170 92,162 C62,156 40,130 37,112" fill="none" stroke="#9f1239" stroke-width="4" stroke-dasharray="16 9"/><circle cx="92" cy="104" r="22" fill="#fb7185"/>' + tiny(82, 62) + tiny(118, 56) + tiny(146, 80) + tiny(136, 118) + tiny(104, 144) +
    '<circle cx="246" cy="100" r="46" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="4"/><circle cx="250" cy="100" r="24" fill="#22c55e"/><path d="M202,84 h-14 M200,100 h-14 M202,116 h-14" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    lab(116, 200, 'tế bào bị nhiễm', 'infected cell', '#9f1239') + lab(306, 200, 'bạch cầu', 'white cell', GREEN), 236);
  var figMemory = card(g(80, 90, '<circle r="34" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 6"/><path d="M-16,-16 L16,16 M16,-16 L-16,16" stroke="#94a3b8" stroke-width="4"/>') + S.arrow(134, 90, 182, 90) + memoryCell(236, 90) + memoryCell(342, 90) + lab(80, 172, 'đã khỏi', 'recovered') + lab(286, 172, 'tế bào nhớ', 'memory cells', '#3730a3'), 206);

  /* Curves: one hump for a first meeting; a fast, tall, slowly falling rise for the next one. */
  function hump(t, peak, n) { return t <= 0 ? 0 : Math.pow(t / peak, n) * Math.exp(n * (1 - t / peak)); }
  function rise(t, k) { return t <= 0 ? 0 : (1 - Math.exp(-Math.pow(t / k, 3))) * (1 - 0.006 * t); }
  function plot(x0, y0, dx, end, f, cls) {
    var p = [];
    for (var d = 0; d <= end; d += 0.5) p.push((x0 + dx * d).toFixed(2) + ',' + (y0 - f(d)).toFixed(2));
    return '<path class="' + cls + '" d="M' + p.join(' L') + '" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linejoin="round"/>';
  }
  var figTwice = card('<path d="M50,64 V210 H384" fill="none" stroke="' + INK + '" stroke-width="3"/>' + plot(50, 208, 6, 54, function (d) { return 34 * hump(d - 3, 13, 5) + 128 * rise(d - 30, 7); }, 'curve') + lab(16, 34, 'lượng kháng thể', 'antibody level', INK, 'start') +
    S.arrow(68, 246, 68, 218, RED) + S.arrow(230, 246, 230, 218, RED) + lab(84, 274, 'gặp lần đầu', 'first meeting', RED) + lab(272, 274, 'gặp lại', 'met again', RED), 308);

  function syringe(x, y, bits) {
    return g(x, y, '<rect x="0" y="-19" width="92" height="38" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><path d="M0,0 H-26 M-26,-15 V15 M92,0 H98 M98,-9 V9 M98,0 H132" stroke="' + LINE + '" stroke-width="4"/>' + bits);
  }
  function bit(kind, x, y) { return g(x, y, '<path class="bit" data-s="' + kind + '" d="' + PEG[kind] + '" fill="#f59e0b" stroke="' + SPIKE + '" stroke-width="2"/>'); }
  var figVaccine = card(syringe(46, 78, bit('tri', 18, 8) + bit('tri', 46, 8) + bit('tri', 74, 8)) + S.arrow(196, 78, 250, 78) + memoryCell(320, 78) + lab(104, 158, 'kháng nguyên', 'antigens') + lab(318, 158, 'tế bào nhớ', 'memory cell', '#3730a3'), 192);

  var figChange = card(lab(156, 32, 'năm ngoái', 'last year') + lab(310, 32, 'năm nay', 'this year') + lab(16, 128, 'cúm', 'flu', RED, 'start') + lab(16, 252, 'sởi', 'measles', RED, 'start') +
    germ(156, 118, 24, ['tri']) + germ(310, 118, 24, ['sq']) + germ(156, 242, 24, ['round'], null, '#e9d5ff') + germ(310, 242, 24, ['round'], null, '#e9d5ff') + S.arrow(212, 118, 256, 118) + S.arrow(212, 242, 256, 242), 300);

  var figGiven = card(face(96, 70, 36, '#1e293b', mouth(96, 88, 9)) + face(310, 84, 26, '#78350f', mouth(310, 97, 7)) + g(152, 74, ab('tri')) + g(216, 74, ab('round')) + S.arrow(162, 100, 262, 100) + lab(96, 172, 'mẹ', 'mother') + lab(310, 172, 'bé sơ sinh', 'newborn'), 208);

  function cell4(x, y, art, vi, en) { return '<rect x="' + x + '" y="' + y + '" width="184" height="172" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 138, vi, en); }
  var figSummary = card(cell4(10, 10, g(16, 6, artSkin(), 'scale(0.95)'), 'chặn', 'block') + cell4(206, 10, g(216, 14, artEat(), 'scale(0.9)'), 'nuốt', 'engulf') +
    cell4(10, 192, germ(86, 258, 24, ['tri'], [[90, 'tri']]), 'kháng thể', 'antibodies') + cell4(206, 192, memoryCell(298, 254), 'nhớ', 'remember'), 376);

  /* p1: two people in a smallpox outbreak; only what was seen, not why. */
  var pox = [[-14, -16], [2, -20], [15, -12], [-20, 6], [20, 5], [-10, 18], [13, 17], [0, 8]].map(function (d) { return '<circle cx="' + (300 + d[0]) + '" cy="' + (104 + d[1]) + '" r="3.8" fill="#dc2626"/>'; }).join('');
  var figPox = card(lab(200, 30, 'khi có dịch đậu mùa', 'in a smallpox outbreak', RED) + face(100, 104, 32, '#78350f', mouth(100, 119, 9)) + face(300, 104, 32, '#1e293b', mouth(300, 125, -7) + pox) +
    S.t(100, 188, 'đã bị đậu bò', 'had cowpox', { size: 22, weight: 700, fill: INK }) + S.t(296, 188, 'chưa bị đậu bò', 'never had cowpox', { size: 22, weight: 700, fill: INK }), 224);

  /* p4: made-up levels. Dose 1 on day 0, dose 2 on day 30; the curve meets the dashed line on days 16 and 34. */
  var X0 = 58, DX = 6, Y0 = 236, H1 = 44, LIMIT = H1 * hump(16, 21, 8), H2 = (LIMIT - H1 * hump(34, 21, 8)) / rise(4, 8.2);
  function dose(d) { return H1 * hump(d, 21, 8) + H2 * rise(d - 30, 8.2); }
  var gridLines = '';
  for (var d0 = 2; d0 <= 50; d0 += 2) gridLines += '<path class="day" data-d="' + d0 + '" d="M' + (X0 + DX * d0) + ',72 V' + Y0 + '" stroke="' + (d0 % 10 ? '#cbd5e1' : '#64748b') + '" stroke-width="' + (d0 % 10 ? 1 : 2) + '"/>';
  var figDose = card(gridLines + '<path d="M' + X0 + ',72 V' + Y0 + ' H372" fill="none" stroke="' + INK + '" stroke-width="3"/><path class="limit" d="M' + X0 + ',' + (Y0 - LIMIT).toFixed(2) + ' H366" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 5"/>' + plot(X0, Y0, DX, 50, dose, 'curve') +
    lab(16, 30, 'lượng kháng thể', 'antibody level', BLUE, 'start') + lab(384, 30, 'mức bảo vệ', 'safe level', RED, 'end') + '<path d="M366,60 V' + (Y0 - LIMIT - 4).toFixed(2) + '" stroke="' + RED + '" stroke-width="2"/>' +
    [0, 10, 20, 30, 40, 50].map(function (d) { return same(X0 + DX * d, Y0 + 26, String(d)); }).join('') + lab(X0, Y0 + 56, 'mũi 1', 'dose 1') + lab(X0 + 180, Y0 + 56, 'mũi 2', 'dose 2') + lab(X0 + 288, Y0 + 56, 'ngày', 'day'), 326);

  /* p5: made-up shares of virus that last year's antibodies still hold. */
  function bar(y, name, v) { return same(30, y + 30, name) + '<rect x="56" y="' + y + '" width="250" height="42" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect class="share" data-v="' + v + '" x="56" y="' + y + '" width="' + 2.5 * v + '" height="42" rx="6" fill="#60a5fa"/>' + same(352, y + 30, v + '%'); }
  var figShare = card(bar(24, 'A', 95) + bar(92, 'B', 15), 158);

  /* p6: what each dose holds. A = pointed, B = square. */
  var figMix = card(syringe(66, 60, bit('tri', 24, 8) + bit('tri', 62, 8)) + syringe(66, 140, bit('tri', 24, 8) + bit('sq', 62, 7)) + lab(212, 68, 'mũi 1: A', 'dose 1: A', INK, 'start') + lab(212, 148, 'mũi 2: A, B', 'dose 2: A, B', INK, 'start'), 200);

  /* a2: 900 and 100 pupils, one small square for 10 pupils. */
  function squares(x, y, n, cols, fill) { var s = ''; for (var i = 0; i < n; i++) s += '<rect class="ten" x="' + (x + 14 * (i % cols)) + '" y="' + (y + 14 * Math.floor(i / cols)) + '" width="11" height="11" fill="' + fill + '"/>'; return s; }
  var figSchool = card(squares(24, 24, 90, 15, '#60a5fa') + squares(298, 24, 10, 5, '#f59e0b') + lab(128, 138, '900 đã tiêm', '900 vaccinated', BLUE) + lab(318, 138, '100 chưa', '100 not', '#92400e'), 172);

  var altAnti = q('Mầm bệnh có gai nhọn, ba kháng thể khe nhọn bám vào. Kháng thể khe vuông và khe tròn ở ngoài, không bám được.', 'A germ with pointed antigens held by three antibodies with pointed slots. Antibodies with square and round slots stay off.');
  var altTwice = q('Đường kháng thể: gặp lần đầu nhô thấp rồi giảm, gặp lại thì vọt lên cao và giảm chậm.', 'Antibody curve: a low bump at the first meeting, then a tall fast rise when met again, falling slowly.');
  var altVaccine = q('Ống tiêm chứa các mảnh kháng nguyên, mũi tên chỉ sang một tế bào nhớ.', 'A syringe with antigen pieces and an arrow to a memory cell.');
  var altBarrier = q('Vi khuẩn nằm trên mặt da lành. Virus mắc trong lớp nhầy ở mũi.', 'Bacteria lie on top of whole skin. Viruses are caught in mucus in the nose.');
  var altMemory = q('Mầm bệnh đã biến mất, còn lại hai tế bào nhớ.', 'The germ is gone; two memory cells are left.');
  var altChange = q('Virus cúm năm ngoái gai nhọn, năm nay gai vuông. Virus sởi hai năm đều gai tròn.', 'Flu virus: pointed antigens last year, square this year. Measles virus: round in both years.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-immunity',
    version: 1,
    minutes: 30,
    summary: q('Vì sao có bệnh mắc một lần rồi thôi, và vaccine giúp cơ thể tập trước ra sao?', 'Why do we catch some diseases only once, and how does a vaccine let the body practise first?'),
    terms: [q('miễn dịch', 'immunity'), q('kháng nguyên', 'antigen'), q('kháng thể', 'antibody'), q('bạch cầu', 'white blood cell'), q('tế bào nhớ', 'memory cell'), q('vaccine', 'vaccine')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TRUNG TÂM KIỂM SOÁT BỆNH TẬT THÀNH PHỐ HỒ CHÍ MINH', verified: '2026-12-26', title: q('Vắc xin hoạt động như thế nào?', 'How do vaccines work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MIR_6dniYnY' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Hệ miễn dịch làm việc thế nào? (tiếng Anh)', 'How does your immune system work?'), url: 'https://www.youtube.com/watch?v=PSRJfaAYkW4' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Vaccine làm việc thế nào? (tiếng Anh)', 'How do vaccines work?'), url: 'https://www.youtube.com/watch?v=rb7TVW77ZCs' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1781, bệnh sởi lan khắp quần đảo Faroe rồi biến mất. Suốt 65 năm sau, ở đó không ai mắc sởi. Năm 1846 sởi quay lại, khoảng 6 000 trong gần 7 800 người dân đổ bệnh.', 'In 1781 measles spread over the Faroe Islands and then went away. For 65 years nobody there had it. In 1846 it came back, and about 6,000 of nearly 7,800 people fell ill.'),
        prompt: q('Con đoán xem, các cụ già từng mắc sởi hồi năm 1781 thì sao?', 'What do you think happened to the old people who had had measles back in 1781?'),
        figure: { svg: figHook, alt: q('Năm 1781 một em bé nổi ban sởi. Năm 1846 em bé ấy đã là cụ già chống gậy, kèm câu hỏi có mắc lại không.', 'In 1781 a child has a measles rash. In 1846 the same person is old, with a cane, and we ask: ill again?') },
        options: [
          { text: q('Hầu hết mắc lại, vì đã quá lâu', 'Most fell ill again, as it was so long ago') },
          { text: q('Gần như không ai mắc lại', 'Hardly anyone fell ill again') },
          { text: q('Khoảng một nửa mắc lại', 'About half fell ill again') }
        ],
        answer: 1,
        reveal: q('Bác sĩ Panum đi hỏi chuyện các cụ từng mắc sởi hồi 1781. Không cụ nào ông gặp mắc lại. Sau 65 năm, cơ thể các cụ vẫn nhận ra virus sởi. Cơ thể nhớ mặt mầm bệnh bằng cách nào?', 'Doctor Panum asked the old people who had had measles in 1781. None of those he met fell ill again. After 65 years their bodies still knew the measles virus. How does a body remember the face of a germ?')
      },
      explore: {
        intro: q('Trên mặt mầm bệnh có kháng nguyên, giống như gương mặt của nó. Kháng thể là chất cơ thể làm ra để bám vào kháng nguyên. Có hai trò. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'A germ carries antigens on its surface, a bit like its face. Antibodies are made by your body to attach to antigens. There are two games. Pick a case, guess, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-immunity/meet-germ',
        tasks: [
          { id: 'b8im-t1', auto: true, text: q('Mở Tìm kháng thể khớp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Find the antibody that fits. Get 4 cases right on the first guess.') },
          { id: 'b8im-t2', auto: true, text: q('Mở Đoán đường kháng thể. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Guess the antibody curve. Get 4 cases right on the first guess.') },
          { id: 'b8im-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: khi nào kháng thể tăng nhanh, khi nào tăng chậm?', 'Answer for yourself, then tick: when do antibodies rise fast, and when slowly?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cơ thể có nhiều lớp bảo vệ', 'The body has layers of defence'),
            items: [
              { svg: figBarrier, alt: altBarrier, text: q('Lớp đầu tiên là da và lớp nhầy. Da lành chặn mầm bệnh ở ngoài, lớp nhầy trong mũi giữ chúng lại.', 'The first layer is skin and mucus. Whole skin keeps germs out, and mucus in the nose traps them.') },
              { svg: figEat, alt: q('Một bạch cầu màu tím đã nuốt một vi khuẩn và đang vươn ra ôm vi khuẩn thứ hai.', 'A purple white cell has swallowed one bacterium and reaches round a second.'), text: q('Mầm bệnh lọt qua vết xước thì gặp bạch cầu. Nhiều bạch cầu nuốt và tiêu hoá mầm bệnh, lạ hay quen đều nuốt.', 'Germs that slip in through a cut meet white cells. Many of these swallow and digest germs, known or unknown.') },
              { svg: figAnti, alt: altAnti, text: q('Một nhóm bạch cầu khác làm ra kháng thể. Mỗi loại kháng thể chỉ khớp một loại kháng nguyên, như chìa với ổ khoá.', 'Other white cells make antibodies. Each kind of antibody fits only one kind of antigen, like a key and a lock.') },
              { svg: figKill, alt: q('Bạch cầu màu xanh áp vào một tế bào chứa virus, màng tế bào ấy đang vỡ ra.', 'A green white cell presses against a cell full of viruses, and that cell is breaking up.'), text: q('Kháng thể trong máu không chui vào tế bào. Vì vậy có bạch cầu chuyên tìm và phá tế bào đã bị virus chiếm.', 'Antibodies in the blood do not go inside cells. So some white cells find and destroy cells taken over by a virus.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhiều bạn nghĩ mầm bệnh làm cơ thể nóng lên. Thật ra cơ thể tự tăng nhiệt, vì nóng lên thì nhiều mầm bệnh khó sinh sôi.', 'Many people think germs heat the body. In fact the body warms itself up, because many germs grow poorly when it is warmer.') },
          { type: 'check', question: mc('b8im-c1', 'explain',
            q('Giả sử một người thiếu loại bạch cầu chuyên phá tế bào bị nhiễm. Các bạch cầu khác và kháng thể vẫn đủ. Người ấy khó dọn sạch mầm bệnh nào nhất?', 'Suppose a person lacks the white cells that destroy infected cells. Their other white cells and antibodies are fine. Which germ is hardest for this person to clear?'), [
              [q('Vi khuẩn đang trôi trong máu', 'Bacteria drifting in the blood'), q('Trong máu có kháng thể và bạch cầu nuốt. Hai thứ ấy người này vẫn đủ.', 'Blood has antibodies and swallowing white cells. This person still has both.')],
              [q('Vi khuẩn bám ở vết xước trên tay', 'Bacteria on a scratch on the hand'), q('Ở vết xước, bạch cầu nào tới trước? Con xem người này có thiếu loại đó không.', 'Which white cells come first to a scratch? Check whether this person lacks that kind.')],
              [q('Virus đang nhân lên trong tế bào phổi', 'Viruses multiplying inside lung cells'), q('Ở trong tế bào thì kháng thể không chạm tới.', 'Inside a cell, antibodies cannot reach them.'), true],
              [q('Virus vừa dính vào lớp nhầy ở mũi', 'Viruses just stuck in mucus in the nose'), q('Lớp nhầy là lớp bảo vệ thứ nhất, chưa cần tới bạch cầu nào.', 'Mucus is the first layer; no white cell is needed yet.')]
            ], q('Mỗi lớp bảo vệ lo một chỗ. Virus trốn trong tế bào thì phải phá cả tế bào đó mới dọn được.', 'Each layer looks after one place. When a virus hides in a cell, that whole cell must be destroyed to clear it.')) },
          {
            type: 'chain',
            title: q('Vì sao cơ thể nhớ được?', 'How can the body remember?'),
            items: [
              { svg: figMemory, alt: altMemory, text: q('Lần đầu, cơ thể cần nhiều ngày mới đủ kháng thể khớp. Khỏi rồi, một số bạch cầu ở lại làm tế bào nhớ.', 'The first time, the body needs time to make enough antibodies that fit. After recovery, some white cells stay on as memory cells.') },
              { svg: figTwice, alt: altTwice, text: q('Mầm bệnh cũ quay lại thì tế bào nhớ nhận ra. Kháng thể tăng nhanh và nhiều hơn, thường chặn được bệnh từ sớm.', 'When the old germ returns, memory cells know it. Antibodies rise faster and higher, and often stop the illness early.') }
            ]
          },
          {
            type: 'chain',
            title: q('Vaccine cho cơ thể tập trước', 'A vaccine lets the body practise'),
            items: [
              { svg: figVaccine, alt: altVaccine, text: q('Vaccine đưa kháng nguyên vào để cơ thể tập. Có loại dùng mầm bệnh yếu hay đã chết, có loại chỉ dùng một mảnh.', 'A vaccine shows the body an antigen for practice. Some use a weakened or dead germ, some only a piece of it.') },
              { svg: figChange, alt: altChange, text: q('Virus cúm hay đổi kháng nguyên nên vaccine cúm được xem lại mỗi năm. Virus sởi gần như không đổi, vaccine sởi vẫn khớp.', 'Flu viruses often change their antigens, so flu vaccine is reviewed every year. Measles hardly changes, so its vaccine still fits.') },
              { svg: figGiven, alt: q('Kháng thể đi từ người mẹ sang bé sơ sinh.', 'Antibodies pass from a mother to her newborn.'), text: q('Bé sơ sinh có kháng thể mẹ truyền cho từ trong bụng. Kháng thể ấy dùng được ngay, nhưng mất dần sau vài tháng.', 'A newborn has antibodies passed on by the mother before birth. They work at once but fade within months.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Vaccine không phải thuốc diệt mầm bệnh. Vaccine chỉ cho cơ thể xem mặt, còn kháng thể do chính cơ thể con làm ra.', 'A vaccine is not a medicine that kills germs. It only shows your body the face; your own body makes the antibodies.') },
          { type: 'callout', kind: 'real', text: q('Sau tiêm, đau tay hay sốt nhẹ là chuyện thường gặp và mau hết. Con ngồi lại điểm tiêm ít nhất 30 phút, về nhà nhờ người lớn theo dõi.', 'A sore arm or mild fever after a vaccine is common and short. Stay at least 30 minutes, then let an adult watch over you at home.') },
          { type: 'callout', kind: 'warning', text: q('Khó thở, sưng môi, sưng mặt, co giật hay lịm đi: gọi 115 ngay. Sốt từ 39 °C hoặc sốt quá một ngày: đi khám.', 'Trouble breathing, swollen lips or face, a fit or passing out: call 115 at once. Fever of 39 °C or more, or over a day: see a doctor.') },
          { type: 'check', question: mc('b8im-c2', 'explain',
            q('Có loại vaccine chỉ chứa một mảnh protein lấy từ vỏ virus. Vì sao loại này không thể gây ra bệnh do virus ấy?', 'Some vaccines hold only one piece of protein from the shell of a virus. Why can this kind not cause the disease of that virus?'), [
              [q('Mảnh protein quá nhỏ nên cơ thể không thấy', 'The piece is too small for the body to notice'), q('Nếu cơ thể không thấy thì làm sao tập được? Con nghĩ lại vaccine dùng để làm gì.', 'If the body did not notice it, how could it practise? Think again about what a vaccine is for.')],
              [q('Mảnh protein không thể nhân lên thành virus', 'A piece of protein cannot multiply into viruses'), q('Mảnh vỏ không mang vật chất di truyền của virus.', 'A piece of shell carries no genetic material of the virus.'), true],
              [q('Thuốc trong vaccine đã giết chết mảnh protein', 'Medicine in the vaccine has killed the piece'), q('Một mảnh protein vốn không sống, nên không có gì để giết.', 'A piece of protein was never alive, so there is nothing to kill.')],
              [q('Kháng thể trong ống tiêm đã bám kín mảnh ấy', 'Antibodies in the syringe already cover the piece'), q('Kháng thể sau khi tiêm vaccine do ai làm ra? Con xem lại khung Hay nhầm ở ngay trên.', 'After a vaccine, who makes the antibodies? Look again at the Common mix-up box above.')]
            ], q('Muốn gây bệnh, virus phải vào tế bào và nhân lên. Một mảnh vỏ không làm được việc đó, nhưng vẫn đủ để cơ thể nhớ mặt.', 'To cause disease a virus must enter cells and multiply. A piece of shell cannot do that, but it is enough for the body to learn the face.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: da chặn vi khuẩn, bạch cầu nuốt vi khuẩn, kháng thể khớp với gai, tế bào nhớ.', 'Four boxes: skin blocks bacteria, a white cell engulfs one, an antibody that fits the spikes, a memory cell.') },
        keyPoints: [
          { svg: figBarrier, alt: altBarrier, text: q('Da và lớp nhầy chặn mầm bệnh trước tiên.', 'Skin and mucus stop germs first.') },
          { svg: figAnti, alt: altAnti, text: q('Mỗi kháng thể chỉ khớp một loại kháng nguyên.', 'Each antibody fits only one kind of antigen.') },
          { svg: figTwice, alt: altTwice, text: q('Nhờ tế bào nhớ, lần gặp sau phản ứng nhanh và mạnh hơn.', 'Memory cells make the next response faster and stronger.') },
          { svg: figVaccine, alt: altVaccine, text: q('Vaccine cho cơ thể tập với kháng nguyên trước khi gặp bệnh.', 'A vaccine lets the body practise with antigens before the disease.') },
          { svg: figChange, alt: altChange, text: q('Kháng nguyên đổi thì kháng thể cũ bám kém đi.', 'When antigens change, old antibodies hold less well.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Con đã gặp bạch cầu trong máu. Ở đây con biết thêm mỗi nhóm bạch cầu làm một việc khác nhau.', 'You met white cells in the blood. Here you learn that different groups do different jobs.') },
          { lesson: 'b8-herd-immunity', note: q('Bài này nói về một cơ thể. Khi nhiều người cùng có miễn dịch thì cả khu phố được che chở.', 'This lesson is about one body. When many people are immune, a whole neighbourhood is protected.') }
        ]
      },
      practice: {
        questions: [
          mc('b8im-p1', 'connect',
            q('Ngày xưa, người vắt sữa từng mắc đậu bò, một bệnh nhẹ, thì ít khi mắc đậu mùa, một bệnh rất nặng. Hai bệnh do hai virus khác nhau. Cách giải thích nào hợp lí nhất?', 'Long ago, milkers who had had cowpox, a mild disease, rarely caught smallpox, a very serious one. Two different viruses cause them. Which explanation makes the most sense?'), [
              [q('Hai virus có kháng nguyên gần giống nhau', 'The two viruses have very similar antigens'), q('Kháng thể và tế bào nhớ có từ đậu bò khớp luôn với đậu mùa.', 'Antibodies and memory cells from cowpox also fit smallpox.'), true],
              [q('Kháng thể nào cũng bám được mọi loại virus', 'Any antibody can attach to every kind of virus'), q('Nếu vậy, mắc cảm một lần là hết mọi bệnh. Con thấy có đúng không?', 'Then one cold would protect you from every disease. Does that match real life?')],
              [q('Virus đậu bò ở lại trong máu, ăn virus đậu mùa', 'Cowpox virus stays in the blood and eats smallpox'), q('Virus không ăn. Khỏi bệnh rồi, cái gì ở lại trong cơ thể?', 'Viruses do not eat. After recovery, what stays in the body?')],
              [q('Da có sẹo đậu bò dày lên, virus không vào nữa', 'Cowpox scars thicken the skin and keep viruses out'), q('Sẹo chỉ có vài chỗ ở tay. Đậu mùa còn vào qua đường thở.', 'Scars cover only a few spots on the hands. Smallpox also gets in through breathing.')]
            ], q('Năm 1796, bác sĩ Jenner dựa vào điều này để thử cách phòng đậu mùa. Từ đó mới có tên vaccine. Năm 1980, thế giới tuyên bố hết bệnh đậu mùa.', 'In 1796 Doctor Jenner used this to try to prevent smallpox. The word vaccine comes from this. In 1980 the world was declared free of smallpox.'),
            { svg: figPox, alt: q('Khi có dịch đậu mùa, người đã bị đậu bò vẫn khoẻ, người chưa bị đậu bò nổi nhiều nốt trên mặt.', 'In a smallpox outbreak, the person who had cowpox stays well; the one who never had it has many spots on the face.') }),
          {
            id: 'b8im-p2', type: 'order', kind: 'explain',
            prompt: q('Bạn Khang chưa tiêm phòng và mắc quai bị lần đầu. Con xếp các việc trong cơ thể Khang theo đúng thứ tự.', 'Khang had no vaccine and catches mumps for the first time. Put what happens in Khang’s body in the right order.'),
            items: [
              { text: q('Virus vượt qua lớp nhầy ở mũi và họng', 'The virus gets past the mucus in nose and throat') },
              { text: q('Bạch cầu nuốt được một ít virus nhưng không xuể', 'White cells swallow some viruses but cannot keep up') },
              { text: q('Kháng thể khớp với virus quai bị tăng dần', 'Antibodies that fit the mumps virus slowly increase') },
              { text: q('Virus bị dọn sạch, Khang khoẻ lại', 'The virus is cleared and Khang gets well') },
              { text: q('Kháng thể giảm dần, tế bào nhớ vẫn còn', 'Antibodies slowly drop; memory cells remain') }
            ],
            wrongFeedback: q('Con đi theo đường của virus: ở ngoài, vào trong, gặp ai trước, rồi chuyện gì còn lại sau khi khỏi.', 'Follow the virus: outside, then inside, who meets it first, and what is left after recovery.'),
            explain: q('Bạch cầu nuốt có mặt ngay, còn kháng thể khớp phải chờ nhiều ngày mới đủ. Vì vậy lần đầu Khang bị bệnh.', 'Swallowing white cells are there at once, but enough matching antibodies take days. That is why Khang falls ill the first time.')
          },
          mc('b8im-p3', 'find-error',
            q('Hai năm sau khi khỏi một bệnh, máu của Long còn rất ít kháng thể chống bệnh ấy. Long kết luận: “Cơ thể tớ quên bệnh này rồi.” Kết quả nào cho thấy Long sai?', 'Two years after an illness, Long’s blood has very few antibodies against it. Long says: “My body has forgotten this disease.” Which result shows that Long is wrong?'), [
              [q('Gặp một bệnh khác, kháng thể tăng chậm như thường', 'With another disease, antibodies rise slowly as usual'), q('Bệnh khác là một gương mặt khác, không nói gì về trí nhớ với bệnh cũ.', 'Another disease is another face; it says nothing about memory of the old one.')],
              [q('Tháng sau thử lại, lượng kháng thể vẫn rất ít', 'A new test next month still finds very few antibodies'), q('Kết quả này chỉ lặp lại điều Long đã biết. Kháng thể có phải thứ duy nhất ở lại không?', 'This only repeats what Long knows. Are antibodies the only thing that stays?')],
              [q('Số lượng hồng cầu của Long vẫn ở mức bình thường', 'The number of Long’s red cells is still normal'), q('Hồng cầu lo chở oxygen, không giữ trí nhớ về mầm bệnh.', 'Red cells carry oxygen; they keep no memory of germs.')],
              [q('Gặp lại mầm bệnh cũ, kháng thể vọt lên chỉ sau ít ngày', 'With the old germ back, antibodies shoot up within days'), q('Phản ứng nhanh như vậy chỉ có khi tế bào nhớ vẫn còn.', 'Such a quick response needs memory cells that are still there.'), true]
            ], q('Kháng thể ít đi không có nghĩa là đã quên. Trí nhớ nằm ở tế bào nhớ, chúng làm ra kháng thể mới khi cần. Với một số bệnh, trí nhớ này yếu dần nên cần tiêm nhắc.', 'Fewer antibodies does not mean forgotten. The memory is in memory cells, which make new antibodies when needed. For some diseases it weakens, so booster doses are needed.')),
          {
            id: 'b8im-p4', type: 'numeric', kind: 'compute',
            figure: { svg: figDose, alt: q('Biểu đồ kháng thể theo ngày, mỗi ô dọc là 2 ngày. Mũi 1 ở ngày 0, mũi 2 ở ngày 30. Đường kháng thể cắt vạch đỏ lúc đi lên ở ngày 16 và ngày 34.', 'Antibody level by day; each thin line is 2 days. Dose 1 on day 0, dose 2 on day 30. The rising curve crosses the red line on day 16 and day 34.') },
            prompt: q('Biểu đồ dùng số giả sử, mỗi vạch mảnh là 2 ngày. Sau mỗi mũi, kháng thể cần một thời gian mới lên tới vạch đỏ. Thời gian ấy sau mũi 2 ngắn hơn sau mũi 1 bao nhiêu ngày?', 'The graph uses made-up numbers; each thin line is 2 days. After each dose, antibodies need some time to reach the red line. How many days shorter is that time after dose 2 than after dose 1?'),
            answer: 12, tolerance: 0, unit: q('ngày', 'days'),
            wrongFeedback: q('Con đọc hai chỗ đường xanh đi lên cắt vạch đỏ. Nhớ đếm từ đúng ngày tiêm của từng mũi, không phải từ ngày 0.', 'Read the two places where the rising blue curve meets the red line. Count from the day of each dose, not from day 0.'),
            explain: q('Mũi 1: từ ngày 0 tới ngày 16 là 16 ngày. Mũi 2: từ ngày 30 tới ngày 34 là 4 ngày. 16 − 4 = 12 ngày. Tế bào nhớ có từ mũi 1 giúp mũi 2 nhanh như vậy.', 'Dose 1: day 0 to day 16 is 16 days. Dose 2: day 30 to day 34 is 4 days. 16 − 4 = 12 days. Memory cells from dose 1 make dose 2 this quick.')
          },
          mc('b8im-p5', 'explain',
            q('Giả sử phòng thí nghiệm lấy kháng thể của người đã tiêm vaccine A và B năm ngoái, thử với virus A và B bắt được năm nay. Hình cho biết bao nhiêu phần virus bị kháng thể bám. Nên làm gì với hai vaccine?', 'Suppose a lab takes antibodies from people given vaccines A and B last year and tests them on this year’s viruses A and B. The picture shows how much virus they hold. What should be done?'), [
              [q('Đổi mới vaccine A, giữ nguyên vaccine B', 'Renew vaccine A, keep vaccine B as it is'), q('Con đọc lại thanh A dài hay ngắn, và thanh dài có nghĩa là gì.', 'Read bar A again: is it long or short, and what does a long bar mean?')],
              [q('Đổi mới cả hai, vì virus nào cũng đổi mỗi năm', 'Renew both, as every virus changes every year'), q('Con so hai thanh: có phải virus nào cũng đổi nhiều không?', 'Compare the bars: did both viruses change a lot?')],
              [q('Giữ cả hai, chỉ tiêm B nhiều hơn là đủ', 'Keep both and just give a bigger dose of B'), q('Thêm nhiều chìa không khớp thì ổ khoá có mở được không?', 'Would more keys of the wrong shape open the lock?')],
              [q('Đổi mới vaccine B, giữ nguyên vaccine A', 'Renew vaccine B, keep vaccine A as it is'), q('Kháng thể cũ gần như không còn bám được B.', 'The old antibodies hardly hold B any more.'), true]
            ], q('Virus B giống cúm, kháng nguyên đã đổi. Virus A giống sởi, gần như giữ nguyên. Nhà khoa học phải đo như vậy rồi mới quyết định.', 'Virus B is like flu: its antigens have changed. Virus A is like measles: nearly the same. Scientists measure like this before they decide.'),
            { svg: figShare, alt: q('Kháng thể bám được 95% virus A và 15% virus B.', 'The antibodies hold 95% of virus A and 15% of virus B.') }),
          mc('b8im-p6', 'what-if',
            q('Cơ thể chưa từng gặp A hay B. Mũi 1 chỉ có kháng nguyên A. Bốn tuần sau, nếu mũi 2 có cả A và B thì hai loại kháng thể thay đổi thế nào?', 'A body has never met A or B. Dose 1 holds only antigen A. Four weeks later, what if dose 2 holds both A and B? How do the two antibodies change?'), [
              [q('Cả hai cùng tăng nhanh, vì đây là mũi thứ hai', 'Both rise fast, because this is the second dose'), q('Mũi thứ hai của cơ thể, nhưng là lần thứ mấy gặp B?', 'It is the second dose, but which meeting with B is it?')],
              [q('Kháng thể A tăng nhanh, kháng thể B tăng chậm', 'Antibody A rises fast, antibody B rises slowly'), q('A đã có tế bào nhớ, B thì chưa.', 'There are memory cells for A but none for B.'), true],
              [q('Cả hai cùng tăng chậm, vì hai thứ cản nhau', 'Both rise slowly, because the two get in the way'), q('Mỗi loại kháng nguyên do nhóm bạch cầu riêng lo. Với A, cơ thể đã tập lần nào chưa?', 'Each antigen has its own white cells. Has the body practised with A before?')],
              [q('Kháng thể A không tăng nữa, chỉ B tăng nhanh', 'Antibody A stops rising, only B rises fast'), q('Gặp lại kháng nguyên quen thì tế bào nhớ ngồi yên hay làm việc?', 'When a known antigen returns, do memory cells rest or work?')]
            ], q('Trí nhớ riêng cho từng kháng nguyên. Cùng một mũi tiêm nhưng với A là gặp lại, với B là gặp lần đầu.', 'Memory is separate for each antigen. In the same dose, A is met again while B is met for the first time.'),
            { svg: figMix, alt: q('Ống tiêm mũi 1 chỉ có mảnh nhọn A. Ống tiêm mũi 2 có một mảnh nhọn A và một mảnh vuông B.', 'Syringe 1 holds only pointed pieces A. Syringe 2 holds one pointed piece A and one square piece B.') })
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để hiểu việc bác sĩ làm và xem xét một lời đồn.', 'Use what you have learned to understand a doctor’s choice and to check a rumour.'),
        mission: q('Con cắt giấy ba kháng nguyên nhọn, vuông, tròn và ba kháng thể có khe khớp. Đố cả nhà ghép đôi, bấm giờ lần đầu và lần hai. Lần nào nhanh hơn? Con kể cho cả nhà nghe tế bào nhớ giúp cơ thể ra sao.', 'Cut three paper antigens, pointed, square and round, and three antibodies with slots that fit. Ask your family to match them and time two rounds. Which is faster? Then tell them how memory cells help the body.'),
        questions: [
          mc('b8im-a1', 'real-world',
            q('Chị Mai bị chó nghi dại cắn sâu, đã rửa vết cắn bằng xà phòng và đi khám ngay. Bác sĩ cho tiêm cả kháng thể dại làm sẵn lẫn vaccine dại. Vì sao cần cả hai?', 'A dog that may have rabies bit Mai deeply. Mai washed the bite with soap and went to a doctor at once. The doctor gives ready-made rabies antibodies and also rabies vaccine. Why both?'), [
              [q('Kháng thể làm sẵn giúp nhớ lâu, vaccine đỡ ngay hôm đó', 'Ready-made ones give long memory, the vaccine helps that day'), q('Con nhớ lại bé sơ sinh nhận kháng thể của mẹ: có dùng được lâu không?', 'Remember the newborn with antibodies from the mother: did they last?')],
              [q('Kháng thể làm sẵn giảm đau, vaccine diệt virus ở vết cắn', 'Ready-made ones ease pain, the vaccine kills virus in the bite'), q('Vaccine chỉ cho cơ thể xem mặt mầm bệnh, không diệt virus.', 'A vaccine only shows the body the face of the germ; it kills no virus.')],
              [q('Kháng thể làm sẵn đỡ ngay, vaccine giúp cơ thể tự làm sau', 'Ready-made ones help now, the vaccine lets the body make its own'), q('Cơ thể cần nhiều ngày mới tự làm đủ, mà bệnh dại thì không chờ được.', 'The body needs days to make enough, and rabies cannot wait.'), true],
              [q('Hai thứ như nhau, tiêm hai lần thì liều mạnh gấp đôi', 'They are the same thing, so two shots double the dose'), q('Một bên là kháng thể, một bên là kháng nguyên. Con xem mỗi thứ làm gì.', 'One is antibody, the other is antigen. Look at what each one does.')]
            ], q('Khi bị chó cắn, con báo người lớn, rửa vết cắn với xà phòng ít nhất 15 phút rồi đi khám ngay. Có cần kháng thể làm sẵn hay không là do bác sĩ quyết định.', 'If a dog bites you, tell an adult, wash the bite with soap for at least 15 minutes and see a doctor at once. The doctor decides whether ready-made antibodies are needed.')),
          mc('b8im-a2', 'real-world',
            q('Giả sử một trường có 900 bạn đã tiêm và 100 bạn chưa tiêm. Có 18 bạn đã tiêm và 12 bạn chưa tiêm mắc bệnh. Có người bảo: “Đa số người mắc đã tiêm, vậy tiêm vô ích.” Con trả lời sao?', 'Suppose a school has 900 vaccinated pupils and 100 who are not. 18 vaccinated and 12 unvaccinated pupils fall ill. Someone says: “Most of the ill were vaccinated, so it is useless.” What do you answer?'), [
              [q('Phải so tỉ lệ: 2% nhóm đã tiêm mắc, nhóm kia tới 12%', 'Compare shares: 2% of the vaccinated fell ill, 12% of the others'), q('Hai nhóm đông khác nhau nên phải tính phần trăm.', 'The groups differ in size, so work out percentages.'), true],
              [q('Bạn ấy nói phải: 18 nhiều hơn 12 nên tiêm dễ mắc hơn', 'That is right: 18 is more than 12, so vaccination raises risk'), q('Con xem mỗi nhóm có bao nhiêu bạn rồi hãy so.', 'Look at how many pupils are in each group before comparing.')],
              [q('Số liệu bị sai: đã tiêm thì không thể có ai mắc bệnh', 'The data is wrong: nobody vaccinated can ever fall ill'), q('Không vaccine nào che chở được đủ 100% người tiêm.', 'No vaccine protects a full 100% of people.')],
              [q('Hai nhóm như nhau: cả trường chỉ có 30 bạn mắc bệnh', 'Both are the same: only 30 pupils in the school fell ill'), q('Cộng chung lại thì không còn thấy hai nhóm khác nhau ra sao.', 'Adding them together hides how the groups differ.')]
            ], q('18 : 900 = 2%, còn 12 : 100 = 12%, gấp 6 lần. Người nói câu ấy không bịa số, chỉ quên rằng nhóm đã tiêm đông hơn nhiều.', '18 : 900 = 2%, while 12 : 100 = 12%, 6 times as high. The speaker did not make up the numbers, only forgot that the vaccinated group is far bigger.'),
            { svg: figSchool, alt: q('Mỗi ô vuông là 10 bạn: 90 ô xanh đã tiêm, 10 ô vàng chưa tiêm.', 'Each square is 10 pupils: 90 blue squares vaccinated, 10 yellow squares not.') }),
          {
            id: 'b8im-a3', type: 'open', kind: 'explain',
            prompt: q('Tối hôm tiêm vaccine, Vy sốt 38 °C và đau tay. Nhóm lớp có tin: “Vaccine làm Vy mắc bệnh, đừng ai tiêm nữa!” Con viết một lời nhắn lịch sự: giải thích vì sao Vy sốt, và lúc nào thì phải đi khám.', 'On the evening of a vaccination Vy has a fever of 38 °C and a sore arm. A class message says: “The vaccine made Vy ill, nobody should get it!” Write a polite reply: why Vy has a fever, and when to see a doctor.'),
            points: [
              q('Sốt nhẹ và đau tay thường là do cơ thể đang phản ứng với kháng nguyên, tức là đang tập.', 'Mild fever and a sore arm usually mean the body is reacting to the antigen: it is practising.'),
              q('Sốt từ 39 °C hoặc quá một ngày: đi khám. Khó thở, sưng mặt, co giật: gọi 115.', '39 °C or more, or over a day: see a doctor. Trouble breathing, swollen face, a fit: call 115.'),
              q('Lời lẽ tôn trọng: hiểu bạn lo cho Vy, không chê bạn, rủ hỏi trạm y tế.', 'Respectful words: you see that they worry about Vy, you do not mock them, you suggest asking the health station.')
            ],
            model: q('Tớ hiểu các bạn lo cho Vy. Sau khi tiêm, cơ thể tập nhận mặt mầm bệnh nên có thể sốt nhẹ, đau tay, thường mau hết. Nếu Vy sốt từ 39 °C hoặc quá một ngày thì đi khám, còn khó thở, sưng mặt hay co giật thì gọi 115 ngay. Ai còn lo thì mình cùng hỏi trạm y tế nhé.', 'I can see you are worried about Vy. After a vaccine the body practises on the germ’s face, so a mild fever and a sore arm can come and usually pass soon. With 39 °C or more, or over a day, Vy should see a doctor; with trouble breathing, a swollen face or a fit, call 115 at once. If you still worry, let us ask the health station together.'),
            explain: q('Bài làm tốt có lí do từ khoa học, có dấu hiệu cần đi khám và không làm ai xấu hổ. Tiêm loại nào, lúc nào thì theo lịch của trạm y tế.', 'A good answer gives a scientific reason, the signs that need a doctor, and shames nobody. For which vaccine and when, follow the health station.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8im-r1', front: q('Kháng nguyên và kháng thể khác nhau thế nào?', 'How do antigens and antibodies differ?'), back: q('Kháng nguyên nằm trên mầm bệnh, như gương mặt của nó. Kháng thể do cơ thể làm ra, khớp với một loại kháng nguyên.', 'An antigen is on the germ, like its face. An antibody is made by the body and fits one kind of antigen.') },
          { id: 'b8im-r2', front: q('Kể các lớp bảo vệ của cơ thể.', 'Name the body’s layers of defence.'), back: q('Da và lớp nhầy; bạch cầu nuốt mầm bệnh; kháng thể khớp; bạch cầu phá tế bào bị nhiễm.', 'Skin and mucus; white cells that swallow germs; matching antibodies; white cells that destroy infected cells.') },
          { id: 'b8im-r3', front: q('Vì sao lần gặp sau phản ứng nhanh hơn lần đầu?', 'Why is the response faster at the next meeting?'), back: q('Tế bào nhớ còn lại từ lần đầu nhận ra kháng nguyên quen và làm kháng thể ngay.', 'Memory cells left from the first time know the antigen and make antibodies at once.') },
          { id: 'b8im-r4', front: q('Vì sao vaccine cúm được xem lại mỗi năm, vaccine sởi thì không?', 'Why is flu vaccine reviewed every year but measles vaccine is not?'), back: q('Virus cúm hay đổi kháng nguyên. Kháng nguyên của virus sởi gần như giữ nguyên.', 'Flu viruses often change their antigens. Those of the measles virus stay almost the same.') },
          { id: 'b8im-r5', front: q('Sau khi tiêm, dấu hiệu nào phải gọi 115 ngay?', 'After a vaccine, which signs mean call 115 at once?'), back: q('Khó thở, sưng môi hay mặt, co giật, lịm đi. Sốt từ 39 °C hoặc sốt quá một ngày thì đi khám.', 'Trouble breathing, swollen lips or face, a fit, passing out. For 39 °C or more, or fever over a day, see a doctor.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
