/* Lesson: b8-exercise — Vì sao tập nặng thì mỏi, và vì sao phải khởi động: cơ lấy năng lượng thế nào, mỏi và ê cơ, tập đều, tăng dần, nghỉ, lúc phải dừng (KHTN 8, Bài 31). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang, xem bản tóm tắt của trang):
 * - Cơ lấy năng lượng từ glucose có và không có oxygen; kiểu không cần oxygen nhanh nhưng ngắn; mỏi cơ có nhiều nguyên nhân, chưa rõ hết; sau khi tập còn cần thêm oxygen để hồi lại nên vẫn thở nhanh: OpenStax, Anatomy and Physiology 2e, mục 10.3,
 *   https://openstax.org/books/anatomy-and-physiology-2e/pages/10-3-muscle-fiber-contraction-and-relaxation .
 * - Tập sức bền: thêm mao mạch và ti thể; ê cơ sau tập do tổn thương nhỏ ở sợi cơ rồi được sửa: cùng sách, mục 10.6, https://openstax.org/books/anatomy-and-physiology-2e/pages/10-6-exercise-and-muscle-performance .
 *   Người tập quen có nhịp tim lúc nghỉ thấp: mục 19.4, https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology ; tổng hợp 191 nghiên cứu, tập đều làm nhịp tim lúc nghỉ giảm (2018, chỉ xem phần trích), https://pubmed.ncbi.nlm.nih.gov/30513777/ .
 * - Vai trò của acid lactic trong mỏi cơ được xét lại; phosphate và calcium quan trọng: Allen và Trajanovska (2012), Frontiers in Physiology, https://pmc.ncbi.nlm.nih.gov/articles/PMC3518787 .
 * - Lactate không gây ê cơ mấy ngày sau; gan và thận đổi lại thành glucose: Cleveland Clinic (2022-12-09), https://my.clevelandclinic.org/health/body/24521-lactic-acid . Hết trong khoảng một giờ, còn ê cơ tới sau 24 đến 72 giờ: Houston Methodist (2021-10-19),
 *   https://www.houstonmethodist.org/blog/articles/2021/oct/is-lactic-acid-buildup-really-what-causes-muscle-soreness-after-a-workout/ .
 * - Khởi động 5 đến 10 phút, chậm rồi nhanh dần; tập xong đi chậm lại 5 đến 10 phút, dừng đột ngột dễ chóng mặt: American Heart Association (2024-01-16), https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down .
 * - Kéo dãn đứng yên hợp hơn sau khi tập; tăng khoảng 10% mỗi tuần; xen ngày nghỉ; đau thì dừng: Nemours KidsHealth (2020-08), https://www.nemours.org/kidshealth/teens/articles/sport-safety.html .
 * - Không quá 5 đến 6 ngày tập mỗi tuần, mỗi lần tăng không quá 10 đến 20%, dấu hiệu tập quá sức: American Academy of Pediatrics (2024-01-22), https://www.healthychildren.org/English/health-issues/injuries-emergencies/sports-injuries/Pages/Preventing-Overuse-Injuries.aspx .
 * - Nước lọc trước, trong và sau khi tập: American Academy of Pediatrics (2024-07-26), https://www.healthychildren.org/English/healthy-living/nutrition/Pages/Choose-Water-for-Healthy-Hydration.aspx .
 * - Tuổi 5–17: ít nhất 60 phút mỗi ngày, ít nhất 3 ngày mỗi tuần có hoạt động giúp cơ và xương chắc: WHO, https://www.who.int/initiatives/behealthy/physical-activity . Tính trung bình cả tuần: NHS (2024-10-23),
 *   https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-children-and-young-people/ . Bộ Y tế khuyên cùng mức ấy, thêm khởi động, uống đủ nước, không tập quá sức: báo Đại Đoàn Kết dẫn cẩm nang của Cục Phòng bệnh (2026-08-01), https://daidoanket.vn/tre-em-can-van-dong-toi-thieu-60-phut-moi-ngay.html .
 * - Ngất khi đang tập, đau ngực: gọi cấp cứu: NHS (2026-08-17), https://www.nhs.uk/conditions/fainting/ và (2023-08-08), https://www.nhs.uk/conditions/chest-pain/ . Phải khám trước khi chơi lại: Duke Health (2025-01-16), https://www.dukehealth.org/blog/preventing-sudden-cardiac-arrest-young-athletes .
 *   Đau khớp không đứng nổi thì cần khám: NHS (2024-04-23), https://www.nhs.uk/conditions/sprains-and-strains/ .
 * Tên, chuyện và số đo của các bạn trong bài là giả sử. Bài không thay bác sĩ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', PURPLE = '#6d28d9', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (\d{3})(?!\d)/g, '$1' + NB + '$2').replace(/(\d) (mL|phút|giây|ngày|tuần|tháng|tuổi|giờ|nhịp|minutes|seconds|days|weeks|beats)/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, cls, stroke) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }

  /* A child drawn from joints: head, neck, hip, then two arms and two legs (elbow/hand, knee/foot). About 120 high. */
  var POSE = {
    walk: [[2, 0], [0, 16], [0, 58], [-14, 38, -8, 54], [14, 38, 24, 50], [14, 84, 20, 112], [-8, 86, -24, 110]],
    run: [[10, 0], [5, 16], [-4, 56], [-14, 34, -24, 20], [19, 37, 34, 25], [21, 70, 15, 100], [-16, 82, -42, 88]],
    bent: [[36, 12], [22, 22], [-10, 50], [23, 50, 13, 78], [28, 50, 18, 80], [13, 80, 2, 112], [5, 82, -10, 112]],
    stand: [[0, 0], [0, 16], [0, 58], [-14, 38, -14, 58], [14, 38, 14, 58], [-8, 85, -10, 112], [8, 85, 10, 112]]
  };
  function kid(x, y, k, pose, shirt) {
    var p = POSE[pose], n = p[1], h = p[2], s = '';
    function limb(from, to, c, w) { return path('M' + from[0] + ',' + from[1] + ' L' + to[0] + ',' + to[1] + ' L' + to[2] + ',' + to[3], c, w); }
    s += limb([n[0], n[1] + 7], p[3], '#d8a47f', 7) + limb(h, p[6], '#334155', 10) + limb(h, p[5], '#475569', 10);
    s += path('M' + n[0] + ',' + (n[1] + 4) + ' L' + h[0] + ',' + h[1], shirt, 19) + limb([n[0], n[1] + 7], p[4], '#f0bd97', 7);
    s += dot(p[0][0], p[0][1], 14, '#f5c9a3') + '<path d="M' + (p[0][0] - 14) + ',' + (p[0][1] - 1) + ' a14,14 0 0 1 28,0 Q' + p[0][0] + ',' + (p[0][1] - 9) + ' ' + (p[0][0] - 14) + ',' + (p[0][1] - 1) + ' Z" fill="#292524"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + s + '</g>';
  }
  function puffs(x, y) { return path('M' + x + ',' + y + ' q8,-8 16,0 q8,8 16,0 M' + (x + 2) + ',' + (y + 14) + ' q8,-8 16,0 q8,8 16,0', '#0ea5e9', 4); }
  function sugar(x, y, r) { var p = [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 3; return (x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1); }); return shape('M' + p.join(' L') + ' Z', '#fde68a', OCHRE, 3, 'sugar'); }
  function oxy(x, y) { return '<g class="oxy">' + dot(x - 8, y, 10, '#38bdf8', '#075985') + dot(x + 8, y, 10, '#38bdf8', '#075985') + '</g>'; }
  function lact(x, y) { return dot(x, y, 9, '#c4b5fd', PURPLE, 'lact'); }
  function muscle(x, y, w, h, fill) {   // spindle with fibres, tendon at both ends
    var a = x - w / 2, b = x + w / 2;
    return path('M' + (a - 14) + ',' + y + ' H' + (b + 14), '#cbd5e1', 9) + shape('M' + a + ',' + y + ' Q' + x + ',' + (y - h) + ' ' + b + ',' + y + ' Q' + x + ',' + (y + h) + ' ' + a + ',' + y + ' Z', fill || '#f87171', RED, 3) +
      path('M' + (a + 14) + ',' + y + ' H' + (b - 14) + ' M' + (a + 22) + ',' + (y - 4) + ' Q' + x + ',' + (y - h * 0.55) + ' ' + (b - 22) + ',' + (y - 4) + ' M' + (a + 22) + ',' + (y + 4) + ' Q' + x + ',' + (y + h * 0.55) + ' ' + (b - 22) + ',' + (y + 4), '#fecaca', 2.5);
  }
  function bolt(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + shape('M6,-32 L-18,6 H-2 L-8,32 L18,-8 H2 Z', '#facc15', OCHRE, 3, 'bolt') + '</g>'; }
  function heart(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + shape('M0,28 C-46,-2 -28,-34 0,-14 C28,-34 46,-2 0,28 Z', '#ef4444', '#7f1d1d', 3) + '</g>'; }
  function bone(x, y) { return shape('M' + (x - 26) + ',' + (y - 6) + ' Q' + (x - 32) + ',' + (y - 20) + ' ' + (x - 42) + ',' + (y - 12) + ' Q' + (x - 50) + ',' + (y - 4) + ' ' + (x - 42) + ',' + y + ' Q' + (x - 50) + ',' + (y + 4) + ' ' + (x - 42) + ',' + (y + 12) + ' Q' + (x - 32) + ',' + (y + 20) + ' ' + (x - 26) + ',' + (y + 6) + ' H' + (x + 26) + ' Q' + (x + 32) + ',' + (y + 20) + ' ' + (x + 42) + ',' + (y + 12) + ' Q' + (x + 50) + ',' + (y + 4) + ' ' + (x + 42) + ',' + y + ' Q' + (x + 50) + ',' + (y - 4) + ' ' + (x + 42) + ',' + (y - 12) + ' Q' + (x + 32) + ',' + (y - 20) + ' ' + (x + 26) + ',' + (y - 6) + ' Z', '#fef3c7'); }

  var figHook = card(path('M20,152 H380', '#94a3b8', 3) + kid(96, 38, 1, 'bent', '#fb923c') + puffs(154, 52) + kid(296, 38, 1, 'run', '#34d399') + lab(100, 186, 'bạn Khoa', 'Khoa') + lab(296, 186, 'bạn An', 'An'), 222);
  var figFuel = card(sugar(56, 50, 24) + oxy(56, 134) + S.arrow(92, 58, 136, 82, LINE) + S.arrow(92, 128, 136, 104, LINE) + muscle(216, 92, 116, 52) + S.arrow(296, 92, 326, 92, LINE) + bolt(356, 92, 1.05) + lab(96, 32, 'glucose', 'sugar (glucose)', OCHRE, 'start') + lab(92, 166, 'oxygen', 'oxygen gas', BLUE, 'start') + lab(317, 166, 'năng lượng', 'energy', OCHRE), 200);
  /* Bars to scale, 14 px a unit. Walking: need 5, arrives 5. All-out: need 13, arrives 8. */
  function bars(y, need, got) {
    return box(120, y, need * 14, 26, '#fed7aa', 'need') + box(120, y + 50, got * 14, 26, '#7dd3fc', 'got') + (need > got ? '<rect class="gap" x="' + (123 + got * 14) + '" y="' + (y + 50) + '" width="' + ((need - got) * 14 - 3) + '" height="26" rx="6" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 5"/>' : '') +
      lab(110, y + 20, 'cần', 'need', OCHRE, 'end') + lab(110, y + 70, 'tới', 'arrives', BLUE, 'end');
  }
  var figHard = card(kid(345, 14, 0.85, 'walk', '#34d399') + bars(16, 5, 5) + path('M20,132 H380', '#cbd5e1', 2) + kid(350, 152, 0.85, 'run', '#fb923c') + bars(152, 13, 8), 262);
  var figNoOxy = card(sugar(52, 72, 24) + S.arrow(84, 72, 122, 72, LINE) + muscle(204, 72, 116, 52) + S.arrow(284, 60, 316, 46, LINE) + S.arrow(284, 84, 316, 100, LINE) + bolt(346, 36, 0.62) + lact(336, 104) + lact(356, 98) + lact(354, 118) + lab(60, 142, 'glucose', 'sugar') + lab(322, 158, 'có lactate', 'lactate', PURPLE), 196);
  /* Pulse: up while running, down slowly after the stop at x = 200. */
  var figAfter = card(path('M40,24 V160 H376', LINE, 3) + path('M200,24 V160', '#94a3b8', 3, ' stroke-dasharray="6 6"') + path('M44,138 C70,138 76,52 124,48 L200,46 C236,48 262,104 306,124 C330,134 350,137 370,138', '#dc2626', 5) + heart(330, 66, 0.9) + lab(120, 190, 'đang chạy', 'running', OCHRE) + lab(290, 190, 'đứng nghỉ', 'resting', BLUE), 226);
  function battery(x, y, n) { return box(x - 40, y - 22, 80, 44, '#ffffff') + box(x + 40, y - 9, 8, 18, LINE) + [0, 1, 2, 3].slice(0, n).map(function (i) { return '<rect class="cellb" x="' + (x - 34 + i * 17.5) + '" y="' + (y - 16) + '" width="14" height="32" rx="3" fill="#f59e0b"/>'; }).join(''); }
  var figTired = card(battery(92, 58, 1) + '<circle cx="292" cy="58" r="40" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' + [[-18, -12], [6, -20], [20, 4], [-6, 8], [-22, 14], [8, 24]].map(function (p, i) { return dot(292 + p[0], 58 + p[1], 7, i % 2 ? '#a3e635' : '#f0abfc'); }).join('') + lab(92, 122, 'sắp cạn', 'running low', OCHRE) + lab(292, 122, 'chất trong cơ', 'inside the cells', PURPLE) + S.arrow(92, 152, 150, 186, LINE) + S.arrow(292, 152, 250, 186, LINE) + lab(200, 218, 'cơ co yếu đi', 'weaker pull', RED), 254);
  function tear(x, y) { return path('M' + x + ',' + (y - 9) + ' l-6,6 l10,5 l-6,7', '#450a0a', 4); }
  var figSore = card(muscle(200, 62, 270, 74) + tear(140, 54) + tear(196, 72) + '<rect x="244" y="50" width="34" height="16" rx="7" fill="#fcd9b6" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M257,54 v8 M265,54 v8', LINE, 2) + lab(116, 138, 'rách rất nhỏ', 'tiny tears', RED) + lab(292, 138, 'đang sửa', 'being repaired', GREEN), 174);
  function vessels(x, y, n) { return Array.from({ length: n }, function (_, i) { var a = y - 44 + 88 * (i + 0.5) / n; return '<path class="vessel" d="M' + (x - 58) + ',' + a + ' q29,-9 58,0 q29,9 58,0" fill="none" stroke="#2563eb" stroke-width="4"/>'; }).join(''); }
  var figTrain = card(muscle(94, 58, 110, 56) + vessels(94, 58, 2) + S.arrow(178, 58, 218, 58, LINE) + muscle(302, 58, 116, 66) + vessels(302, 58, 5) + lab(94, 128, 'mới tập', 'at first') + lab(302, 128, 'tập đều', 'after training', GREEN) + heart(140, 188, 1) + bone(252, 188), 226);
  var figWarm = card(path('M20,152 H380', '#94a3b8', 3) + kid(70, 34, 1, 'walk', '#60a5fa') + kid(206, 34, 1, 'run', '#60a5fa') + kid(332, 34, 1, 'stand', '#60a5fa') + path('M303,84 a16,16 0 1 0 6,24 M303,84 l3,-12 M303,84 l-12,-3', '#d97706', 4) + lab(70, 186, 'đi nhanh', 'walk fast') + lab(196, 186, 'chạy chậm', 'jog') + lab(328, 186, 'xoay khớp', 'joints'), 222);
  /* Bars to scale: 5 px a minute; each week at most a tenth more. */
  var WEEKS = [20, 22, 24, 26];
  var figStep = card(WEEKS.map(function (m, i) { var x = 34 + i * 88; return box(x, 176 - m * 5, 68, m * 5, '#86efac', 'week') + same(x + 34, 166, String(m)); }).join('') + path('M20,177 H380', LINE, 3) + lab(200, 208, 'phút mỗi buổi, tuần 1–4', 'minutes a session, weeks 1–4'), 244);
  var figRest = card([1, 2, 0, 3, 4, 5, 0].map(function (d, i) { var x = 16 + i * 53; return box(x, 28, 48, 62, d ? '#bbf7d0' : '#e0e7ff', d ? 'day' : 'off') + (d ? path('M' + (x + 13) + ',60 l8,10 l15,-22', GREEN, 6) : shape('M' + (x + 28) + ',42 a18,18 0 1 0 8,26 a15,15 0 0 1 -8,-26 Z', '#818cf8', '#3730a3')); }).join('') + lab(110, 128, 'ngày tập', 'training', GREEN) + lab(292, 128, 'ngày nghỉ', 'rest day', PURPLE), 164);
  function bottle(x, y) { return box(x - 9, y - 46, 18, 14, '#2563eb') + shape('M' + (x - 9) + ',' + (y - 32) + ' H' + (x + 9) + ' Q' + (x + 21) + ',' + (y - 26) + ' ' + (x + 21) + ',' + (y - 12) + ' V' + (y + 40) + ' H' + (x - 21) + ' V' + (y - 12) + ' Q' + (x - 21) + ',' + (y - 26) + ' ' + (x - 9) + ',' + (y - 32) + ' Z', '#e0f2fe') + '<rect x="' + (x - 18) + '" y="' + (y - 4) + '" width="36" height="41" fill="#38bdf8"/>'; }
  var figWater = card(bottle(72, 66) + bottle(200, 66) + bottle(328, 66) + S.arrow(104, 70, 166, 70, LINE) + S.arrow(232, 70, 294, 70, LINE) + lab(72, 140, 'trước', 'before', BLUE) + lab(200, 140, 'trong', 'during', BLUE) + lab(328, 140, 'sau', 'after', BLUE), 176);
  function bike(x, y) { return '<circle cx="' + (x - 30) + '" cy="' + y + '" r="20" fill="none" stroke="' + LINE + '" stroke-width="4"/><circle cx="' + (x + 30) + '" cy="' + y + '" r="20" fill="none" stroke="' + LINE + '" stroke-width="4"/>' + path('M' + (x - 30) + ',' + y + ' L' + (x - 12) + ',' + (y - 34) + ' H' + (x + 20) + ' L' + x + ',' + y + ' H' + (x - 30) + ' M' + x + ',' + y + ' L' + (x - 14) + ',' + (y - 42) + ' M' + (x - 22) + ',' + (y - 42) + ' h16 M' + (x + 30) + ',' + y + ' L' + (x + 17) + ',' + (y - 46) + ' h12', '#dc2626', 5); }
  var figHour = card('<circle cx="84" cy="76" r="54" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="7"/>' + same(84, 87, '60', GREEN, 32) + kid(214, 26, 0.88, 'walk', '#f472b6') + bike(326, 100) + lab(84, 164, 'phút/ngày', 'min a day', GREEN) + lab(214, 164, 'đi bộ', 'walk') + lab(326, 164, 'đạp xe', 'cycle'), 200);
  var figStop = card(kid(66, 34, 1, 'stand', '#60a5fa') + shape('M66,50 l6,10 l11,-3 l-3,11 l10,6 l-10,6 l3,11 l-11,-3 l-6,10 l-6,-10 l-11,3 l3,-11 l-10,-6 l10,-6 l-3,-11 l11,3 Z', '#fca5a5', RED) + S.arrow(118, 88, 156, 88, LINE) + shape('M184,46 H224 L246,68 V108 L224,130 H184 L162,108 V68 Z', '#dc2626', '#7f1d1d', 4) + box(186, 80, 36, 16, '#ffffff') + S.arrow(256, 88, 292, 88, LINE) + kid(332, 28, 1.05, 'stand', '#a78bfa') + lab(66, 184, 'tức ngực', 'chest pain', RED) + lab(204, 184, 'dừng', 'stop', RED) + lab(326, 184, 'người lớn', 'an adult', PURPLE), 220);
  var figSummary = card(lab(104, 32, 'vừa sức', 'gentle', GREEN) + lab(296, 32, 'hết sức', 'all-out', RED) + kid(104, 72, 0.7, 'walk', '#34d399') + kid(296, 72, 0.7, 'run', '#fb923c') + lab(104, 184, 'đủ oxygen', 'enough oxygen', BLUE) + lab(296, 184, 'có lactate', 'some lactate', PURPLE) + S.arrow(104, 214, 104, 240, LINE) + S.arrow(296, 214, 296, 240, LINE) + lab(104, 266, 'làm được lâu', 'lasts long', GREEN) + lab(296, 266, 'mau mỏi', 'tires fast', RED) +
    path('M20,304 H380', '#94a3b8', 2) + lab(72, 336, 'khởi động', 'warm up') + S.arrow(142, 330, 160, 330, LINE) + lab(224, 336, 'tăng dần', 'build up') + S.arrow(288, 330, 306, 330, LINE) + lab(345, 336, 'nghỉ', 'rest') + lab(200, 392, 'cơ, tim và xương khoẻ dần', 'muscles, heart, bones grow fit', GREEN), 426);
  /* p2: need (dashed) jumps to 5 at the start and drops at the stop; supply (solid) lags both ways. 24 px a unit, base y 176. */
  var figLag = card(path('M34,16 V182 H384', LINE, 3) + path('M44,158 H70 V52 H270 V158 H374', '#c2410c', 5, ' class="need" stroke-dasharray="10 8"') + path('M44,158 H70 C92,152 104,58 146,54 H270 C292,58 300,140 366,156', '#0369a1', 5, ' class="got"') + path('M150,170 V196 M270,170 V196', LINE, 3) + same(110, 210, '1', INK, 26) + same(210, 210, '2', INK, 26) + same(324, 210, '3', INK, 26) +
    path('M28,240 H70', '#c2410c', 5, ' stroke-dasharray="10 8"') + lab(80, 247, 'cơ cần', 'needed', '#9a3412', 'start') + path('M178,240 H220', '#0369a1', 5) + lab(232, 247, 'máu đưa tới', 'delivered', BLUE, 'start'), 284);

  var altHard = q('Bạn đi bộ: thanh oxygen cần và tới dài bằng nhau. Bạn chạy nhanh: thanh tới ngắn hơn, phần thiếu có viền đứt.', 'Walking: the bars of oxygen needed and arriving are equal. Sprinting: the arriving bar is shorter; the missing part has a dashed edge.');
  var altSore = q('Sợi cơ có vài vết rách rất nhỏ, một vết đã được dán lại.', 'A muscle with a few tiny tears; one of them is already patched.');
  var altWarm = q('Ba việc khởi động: đi nhanh, chạy chậm, xoay khớp.', 'Three ways to warm up: walk fast, jog, move the joints.');
  var altStep = q('Bốn cột cao dần: 20, 22, 24, 26 phút.', 'Four bars growing slowly: 20, 22, 24, 26 minutes.');
  var altTrain = q('Cơ mới tập có ít mạch máu nhỏ. Cơ tập đều to hơn và có nhiều mạch hơn. Bên dưới là tim và xương.', 'A muscle at first has few small vessels. After training it is larger with more vessels. Below: a heart and a bone.');
  var altStop = q('Một bạn tức ngực, biển dừng, rồi tới người lớn.', 'A child with chest pain, a stop sign, then an adult.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-exercise',
    version: 1,
    minutes: 30,
    summary: q('Cơ lấy năng lượng ở đâu, vì sao làm hết sức thì mau mỏi, và tập thế nào để khoẻ lên mà không bị đau?', 'Where do muscles get energy, why does an all-out effort tire them so fast, and how can you train without getting hurt?'),
    terms: [q('glucose', 'glucose'), q('lactate', 'lactate'), q('mỏi cơ', 'muscle fatigue'), q('ê cơ', 'muscle soreness'), q('khởi động', 'warm-up'), q('nhịp tim', 'heart rate'), q('vừa sức', 'at a comfortable level'), q('ngày nghỉ', 'rest day')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện ĐKQT Vinmec', verified: '2026-12-26', title: q('Khởi động khi chạy bộ thế nào để tránh chấn thương?', 'How to warm up for running without getting hurt (Vietnamese)'), url: 'https://www.youtube.com/watch?v=EP-9i7xQzN8' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Lí do bất ngờ khiến cơ bị mỏi (tiếng Anh)', 'The surprising reason our muscles get tired'), url: 'https://www.youtube.com/watch?v=rLsimrBoYXc' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-26', title: q('Acid lactic có thật sự làm đau cơ? (tiếng Anh)', 'Does lactic acid really cause muscle pain?'), url: 'https://www.youtube.com/watch?v=cdphJJcR-Og' }
    ],
    steps: {
      hook: {
        scenario: q('Vào giờ thể dục, Khoa chạy hết tốc lực. Mới nửa phút, chân Khoa đã nặng trĩu, phải dừng. An chạy chậm, vừa chạy vừa kể chuyện, mười phút vẫn khoẻ. Khoa đứng yên một lúc rồi mà vẫn thở hồng hộc.', 'In PE, Khoa runs flat out. After half a minute the legs feel like lead and Khoa has to stop. An jogs and chats, still fine after ten minutes. Khoa has been standing still for a while, yet is still panting.'),
        prompt: q('Khoa đứng yên rồi, sao vẫn thở dốc?', 'Khoa is standing still. Why the panting?'),
        figure: { svg: figHook, alt: q('Khoa cúi người chống tay lên gối, thở dốc. An vẫn đang chạy.', 'Khoa bends over with hands on knees, panting. An is still running.') },
        options: [
          { text: q('Phổi của Khoa yếu hơn phổi của An', 'Khoa has weaker lungs than An') },
          { text: q('Thở dốc để cho người mau mát lại', 'Panting is there to cool the body') },
          { text: q('Cơ thể còn cần thêm oxygen để hồi lại', 'The body needs extra oxygen to recover') }
        ],
        answer: 2,
        reveal: q('Lúc chạy hết sức, cơ của Khoa dùng năng lượng nhanh hơn mức oxygen kịp đưa tới. Dừng rồi, cơ thể vẫn cần thêm oxygen để hồi lại. Vậy lúc oxygen chưa tới kịp, cơ lấy năng lượng bằng cách nào?', 'Running flat out, Khoa’s muscles used energy faster than oxygen could arrive. Even after stopping, the body needs extra oxygen to recover. So how do muscles get energy when oxygen is late?')
      },
      explore: {
        intro: q('Các bạn dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The children below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-exercise/muscle-lab',
        tasks: [
          { id: 'b8ex-t1', auto: true, text: q('Mở Oxygen có kịp không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is there enough oxygen? Get 4 cases right on the first guess.') },
          { id: 'b8ex-t2', auto: true, text: q('Mở Tập tiếp hay dừng? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Go on or stop? Get 4 cases right on the first guess.') },
          { id: 'b8ex-t3', auto: false, text: q('Lúc đang ngồi nghỉ, con đếm nhịp tim ở cổ tay trong 1 phút, ghi lại rồi đánh dấu.', 'While sitting at rest, count the pulse at your wrist for 1 minute. Write it down, then tick.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao cơ mỏi', 'Why muscles tire'),
            items: [
              { svg: figFuel, alt: q('Glucose và oxygen đi vào cơ, cơ có năng lượng.', 'Glucose and oxygen go into a muscle, which gets energy.'), text: q('Cơ co được là nhờ năng lượng. Phần lớn thời gian, cơ lấy năng lượng từ glucose cùng với oxygen do máu đưa tới.', 'Muscles need energy to pull. Most of the time they get it from glucose together with oxygen brought by the blood.') },
              { svg: figHard, alt: altHard, text: q('Đi bộ thì oxygen tới kịp, cơ làm được lâu. Chạy hết tốc lực thì cơ cần nhiều hơn hẳn, oxygen tới không kịp.', 'When you walk, oxygen arrives in time and the muscles last long. In an all-out sprint they need far more, and oxygen cannot keep up.') },
              { svg: figNoOxy, alt: q('Chỉ có glucose đi vào cơ. Cơ có một ít năng lượng và sinh ra lactate.', 'Only glucose goes into the muscle. It gets a little energy and makes lactate.'), text: q('Phần còn thiếu, cơ lấy từ glucose mà không cần oxygen. Cách này nhanh nhưng được ít, và sinh ra lactate.', 'For the missing part, muscles use glucose without oxygen. This is fast but gives little energy, and it makes lactate.') },
              { svg: figAfter, alt: q('Đường nhịp tim lên cao lúc chạy, rồi xuống từ từ lúc nghỉ.', 'The pulse line is high during the run and comes down slowly at rest.'), text: q('Vừa dừng lại, tim vẫn đập nhanh, con vẫn thở gấp. Cơ thể cần thêm oxygen để đưa cơ về như cũ.', 'Just after you stop, the pulse and breathing stay fast. The body needs extra oxygen to bring the muscles back to normal.') },
              { svg: figTired, alt: q('Pin gần cạn và các chất trong cơ thay đổi cùng làm cơ co yếu đi.', 'A nearly empty battery and changed substances in the muscle both lead to a weaker pull.'), text: q('Mỏi là lúc cơ co yếu dần. Có nhiều nguyên nhân: phần năng lượng dùng nhanh bị vơi, nhiều chất trong cơ thay đổi.', 'Fatigue means the muscle pulls more weakly. There are several causes: quick energy runs low, and many substances in the cells change.') },
              { svg: figSore, alt: altSore, text: q('Hôm sau mới thấy ê là chuyện khác. Sợi cơ có những chỗ rách rất nhỏ, cơ thể đang sửa cho chắc hơn.', 'Soreness the next day is something else. The muscle fibres have tiny tears, and the body is repairing them to be stronger.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Lactate là chất thải độc, chỉ làm cơ mỏi.” Chưa đúng. Mỏi có nhiều nguyên nhân, còn lactate được cơ thể đổi lại thành glucose để dùng.', '“Lactate is a poison that only tires you.” Not so. Fatigue has several causes, and the body turns lactate back into glucose to use again.') },
          { type: 'check', question: mc('b8ex-c1', 'explain',
            q('Giả sử thử máu cho Bình và Mai ngay khi vừa vận động xong. Máu Mai có nhiều lactate hơn hẳn. Mai vừa làm gì?', 'Suppose Binh and Mai have a blood test right after being active. Mai’s blood has much more lactate. What did Mai just do?'), [
              [q('Đi bộ nửa giờ, vừa đi vừa kể chuyện', 'Walked for half an hour, chatting all the way'), q('Vừa đi vừa nói được thì oxygen có tới kịp cơ không?', 'If you can chat, is oxygen reaching the muscles in time?')],
              [q('Đạp xe thong thả quanh hồ với bố', 'Cycled slowly round the lake with Dad'), q('Thời gian dài không quyết định. Con nghĩ xem cơ có thiếu oxygen không.', 'A long time is not what matters. Were the muscles short of oxygen?')],
              [q('Đạp xe vượt dốc hết sức nửa phút', 'Raced a bike uphill for half a minute'), q('Lactate sinh ra nhiều khi oxygen tới không kịp.', 'Much lactate is made when oxygen cannot keep up.'), true],
              [q('Nằm đọc truyện suốt cả buổi chiều', 'Lay down reading all afternoon'), q('Lúc nằm yên, cơ cần nhiều hay ít năng lượng?', 'Lying still, how much energy do muscles need?')]
            ], q('Lactate là dấu vết của kiểu lấy năng lượng không cần oxygen. Lúc nào trong máu cũng có một ít, làm càng gắng sức thì càng tăng.', 'Lactate is a trace of getting energy without oxygen. There is always a little in the blood, and it rises as the effort gets harder.')) },
          { type: 'callout', kind: 'myth', text: q('“Phải tập thật mệt mới có ích.” Không phải. Đi bộ nhanh hay đạp xe tới trường cũng giúp tim và cơ khoẻ lên.', '“Only exhausting exercise does any good.” Not so. Brisk walking or cycling to school also makes the heart and muscles fitter.') },
          {
            type: 'chain',
            title: q('Tập thế nào để khoẻ lên', 'How to train and get fitter'),
            items: [
              { svg: figTrain, alt: altTrain, text: q('Tập đều nhiều tuần, cơ có thêm mạch máu nhỏ nên nhận oxygen nhanh hơn. Tim khoẻ hơn, xương chắc hơn.', 'After weeks of regular training, muscles have more small blood vessels and get oxygen faster. The heart is fitter and bones are stronger.') },
              { svg: figWarm, alt: altWarm, text: q('Khởi động 5 đến 10 phút, chậm rồi nhanh dần. Máu tới cơ nhiều hơn, cơ ấm và dẻo hơn, đỡ bị đau.', 'Warm up for 5 to 10 minutes, slowly then faster. More blood reaches the muscles; they get warm and flexible and are less easily hurt.') },
              { svg: figStep, alt: altStep, text: q('Tăng từng chút, mỗi tuần thêm chừng một phần mười. Cơ, gân và xương cần thời gian để quen.', 'Build up bit by bit, about one tenth more each week. Muscles, tendons and bones need time to get used to it.') },
              { svg: figRest, alt: q('Bảy ngày trong tuần, năm ngày tập và hai ngày nghỉ.', 'Seven days of a week: five for training, two for rest.'), text: q('Mỗi tuần nên có một, hai ngày không tập nặng. Môn con tập nhiều thì mỗi năm nghỉ hai, ba tháng.', 'Keep one or two days a week free of hard training. Take two or three months a year off your main sport.') },
              { svg: figWater, alt: q('Ba chai nước: trước, trong và sau khi tập.', 'Three bottles of water: before, during and after exercise.'), text: q('Uống nước trước, trong và sau khi tập. Với phần lớn buổi tập, nước lọc là đủ.', 'Drink water before, during and after exercise. For most sessions plain water is enough.') },
              { svg: figHour, alt: q('Đồng hồ ghi 60 phút, một bạn đi bộ và một chiếc xe đạp.', 'A clock marked 60 minutes, a child walking and a bicycle.'), text: q('Tuổi 5 đến 17 nên vận động trung bình ít nhất 60 phút mỗi ngày. Đi bộ, đạp xe, chơi ngoài sân đều tính.', 'At ages 5 to 17, aim for an average of at least 60 minutes a day. Walking, cycling and playing outside all count.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Tập xong, con đi chậm dần 5 đến 10 phút rồi mới kéo dãn cơ. Đang chạy nhanh mà đứng phắt lại thì dễ chóng mặt.', 'After exercise, slow down for 5 to 10 minutes, then stretch. Stopping dead after a fast run can make you dizzy.') },
          { type: 'callout', kind: 'warning', text: q('Tức ngực, ngất, khớp đau nhói: dừng ngay, báo người lớn. Ngất khi đang tập hay đau ngực không dứt: gọi 115. Khám xong mới tập lại.', 'Chest pain, fainting or sharp joint pain: stop and tell an adult. Fainting during exercise, or chest pain that stays: call 115. See a doctor before training again.') },
          { type: 'check', question: mc('b8ex-c2', 'real-world',
            q('Sáng lạnh, còn 8 phút nữa Vy vào trận cầu lông. Từ giờ tới lúc ấy Vy nên làm gì?', 'On a cold morning, Vy’s badminton match starts in 8 minutes. What should Vy do until then?'), [
              [q('Chạy chậm, xoay khớp, rồi vung vợt nhanh dần', 'Jog, move the joints, then swing faster and faster'), q('Người ấm dần lên bằng chính những động tác sắp dùng.', 'The body warms up with the very moves it is about to use.'), true],
              [q('Ngồi yên trong áo ấm để dành sức cho trận đấu', 'Sit still in a warm coat to save strength for the match'), q('Áo giữ ấm da. Vậy máu tới cơ có nhiều lên không?', 'A coat keeps the skin warm. Does it bring more blood to the muscles?')],
              [q('Bật nhảy đập cầu hết sức ngay từ quả đầu tiên', 'Jump and smash as hard as possible from the first shot'), q('Lúc ấy cơ đang lạnh hay đã ấm?', 'Are the muscles cold or warm at that moment?')],
              [q('Đứng một chỗ ép dẻo, giữ mỗi thế thật lâu', 'Stand in one place and hold long, deep stretches'), q('Đứng yên giữ lâu thì tim có đập nhanh dần lên không?', 'Does the pulse climb while you stand and hold still?')]
            ], q('Kéo dãn giữ yên hợp với lúc tập xong hơn. Trước trận, con cần nhịp tim lên từ từ và các khớp được cử động.', 'Holding a stretch suits the end of a session better. Before a match, the pulse should climb gently and the joints should move.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vừa sức: đủ oxygen, làm được lâu. Hết sức: có lactate, mau mỏi. Bên dưới: khởi động, tăng dần, nghỉ, rồi cơ, tim và xương khoẻ dần.', 'Gentle: enough oxygen, lasts long. All-out: some lactate, tires fast. Below: warm up, build up, rest, and muscles, heart and bones grow fit.') },
        keyPoints: [
          { svg: figHard, alt: altHard, text: q('Làm hết sức thì oxygen tới không kịp, cơ mau mỏi.', 'All-out effort outruns oxygen, so muscles tire fast.') },
          { svg: figSore, alt: altSore, text: q('Ê cơ hôm sau là do những chỗ rách rất nhỏ.', 'Next-day soreness comes from tiny tears.') },
          { svg: figTrain, alt: altTrain, text: q('Tập đều giúp cơ, tim và xương khoẻ lên.', 'Regular training strengthens muscles, heart and bones.') },
          { svg: figWarm, alt: altWarm, text: q('Khởi động 5 đến 10 phút trước khi tập.', 'Warm up for 5 to 10 minutes first.') },
          { svg: figStep, alt: altStep, text: q('Tăng từng chút và có ngày nghỉ.', 'Build up slowly and take rest days.') },
          { svg: figStop, alt: altStop, text: q('Tức ngực, ngất, khớp đau nhói: dừng, báo người lớn.', 'Chest pain, fainting, sharp joint pain: stop, tell an adult.') }
        ],
        links: [
          { lesson: 'b8-movement', note: q('Cơ co lại kéo xương thế nào để con chạy, nhảy.', 'How muscles pull on bones so that you can run and jump.') },
          { lesson: 'b8-breathing', note: q('Oxygen đi từ không khí vào máu ở đâu.', 'Where oxygen passes from the air into the blood.') },
          { lesson: 'b8-circulation', note: q('Tim đẩy máu mang oxygen tới cơ.', 'The heart pushes blood with oxygen to the muscles.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8ex-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lúc nghỉ, mỗi phút tim chú Nam đẩy 4 800 mL máu. Mỗi nhịp 60 mL nên tim đập 80 nhịp. Sau một năm tập đều, mỗi nhịp đẩy được 75 mL. Giờ mỗi phút tim chỉ cần đập mấy nhịp?', 'Suppose Nam’s heart pumps 4,800 mL of blood a minute at rest. At 60 mL a beat, it beats 80 times. After a year of training it pumps 75 mL a beat. How many beats a minute are enough now?'),
            answer: 64, tolerance: 0, unit: { vi: 'nhịp', en: 'beats' },
            commonErrors: [
              { value: 100, feedback: q('Mỗi nhịp đẩy được nhiều hơn thì tim phải đập nhiều hơn hay ít hơn?', 'If each beat pumps more, does the heart need more beats or fewer?') },
              { value: 65, feedback: q('Con lấy 80 bớt 15. Nhưng 15 là số mL thêm trong mỗi nhịp, không phải số nhịp.', 'You took 15 from 80. But 15 is the extra mL in each beat, not a number of beats.') }
            ],
            wrongFeedback: q('Lượng máu mỗi phút không đổi. Con tìm xem chia lượng ấy cho mỗi nhịp được mấy lần.', 'The blood pumped each minute stays the same. How many beats share that amount?'),
            explain: q('4 800 : 75 = 64. Tim khoẻ thì mỗi nhịp đẩy nhiều máu hơn, lúc nghỉ đập thưa hơn. Mỗi người một khác, nên con so với chính mình, đừng so với bạn.', '4,800 : 75 = 64. A fitter heart pumps more with each beat and beats less often at rest. Everyone is different, so compare with yourself, not with friends.')
          },
          mc('b8ex-p2', 'connect',
            q('Nối với bài Hô hấp tế bào: tế bào dùng oxygen để lấy năng lượng từ glucose. Hình vẽ một lần chạy đều rồi dừng. Ở khúc nào cơ phải lấy nhiều năng lượng nhất theo kiểu không cần oxygen?', 'Link to the lesson on cellular respiration: cells use oxygen to get energy from glucose. The graph shows a steady run, then a stop. In which part do muscles rely most on energy made without oxygen?'), [
              [q('Khúc 1, vì máu chưa đưa kịp mức cơ cần', 'Part 1, as the blood is not yet keeping up'), q('Nét liền nằm dưới nét đứt.', 'The solid line lies below the dashed one.'), true],
              [q('Khúc 2, vì lúc ấy cơ chạy lâu nhất', 'Part 2, as that is the longest stretch of running'), q('Con so hai nét ở khúc 2: chúng cách xa hay sát nhau?', 'Compare the two lines in part 2: far apart or close together?')],
              [q('Khúc 3, vì đã dừng mà vẫn còn thở gấp', 'Part 3, as breathing is still fast after stopping'), q('Ở khúc 3, oxygen đưa tới nhiều hơn hay ít hơn mức cơ cần?', 'In part 3, is more or less oxygen delivered than needed?')],
              [q('Cả ba khúc như nhau, vì đều cần glucose', 'All three alike, as they all need glucose'), q('Glucose dùng cho cả hai kiểu. Con nhìn khoảng cách giữa hai nét.', 'Both ways use glucose. Look at the distance between the two lines.')]
            ], q('Mới chạy, tim và phổi cần một lúc mới tăng kịp. Khởi động giúp chúng tăng dần từ trước. Khúc 3 thì ngược lại, oxygen tới nhiều hơn mức cần để cơ hồi lại.', 'At the start, the heart and lungs need a while to speed up. A warm-up gets them going beforehand. Part 3 is the reverse: extra oxygen arrives and the muscles recover.'),
            { svg: figLag, alt: q('Nét đứt là oxygen cơ cần: tăng vọt khi bắt đầu chạy, giảm hẳn khi dừng. Nét liền là oxygen máu đưa tới: tăng từ từ ở khúc 1, ngang mức ở khúc 2, giảm từ từ ở khúc 3.', 'Dashed line: oxygen needed; it jumps at the start and drops at the stop. Solid line: oxygen delivered; it rises slowly in part 1, is level in part 2 and falls slowly in part 3.') }),
          mc('b8ex-p3', 'find-error',
            q('Giả sử Hân chạy nước rút sáng thứ bảy. Lactate trong máu tăng vọt, một giờ sau đã như thường. Chủ nhật đùi Hân mới ê nhất. Tú nói: “Tại lactate còn đọng trong đùi.” Tú nhầm ở đâu?', 'Suppose Han sprints on Saturday morning. Lactate in the blood shoots up and is back to normal an hour later. The thighs hurt most on Sunday. Tu says, “Lactate is still stuck in your thighs.” What is Tu’s mistake?'), [
              [q('Chạy nước rút thì cơ không sinh ra lactate', 'Sprinting does not make any lactate'), q('Con đọc lại câu chuyện: ngay sau khi chạy, lactate thế nào?', 'Read the story again: what happened to lactate right after the run?')],
              [q('Lactate đọng ở bắp chân chứ không ở đùi', 'Lactate collects down in the calves, not in the thighs'), q('Chỗ nào cũng thế thôi. Con so giờ lactate tăng với giờ thấy đau.', 'The place is not the point. Compare when lactate rose with when it hurt.')],
              [q('Hân bị ê là vì hôm qua không uống nước', 'The legs hurt because Han drank no water'), q('Câu chuyện có nhắc tới nước không? Con tìm manh mối về thời gian.', 'Does the story mention water? Look for a clue about time.')],
              [q('Lúc ê nhất thì lactate đã về như thường rồi', 'Lactate was back to normal long before it hurt most'), q('Hai chuyện lệch nhau gần cả ngày.', 'The two are almost a day apart.'), true]
            ], q('Vì vậy Hân không cần chạy thêm để đẩy lactate ra. Đi lại nhẹ nhàng cho đỡ cứng, vài hôm sẽ hết. Đau dữ dội hay sưng to thì phải đi khám.', 'So Han need not run more to flush lactate out. Gentle moving eases the stiffness, and it fades in a few days. Severe pain or big swelling needs a doctor.')),
          {
            id: 'b8ex-p4', type: 'order', kind: 'real-world',
            prompt: q('Đội bóng lớp Dũng có một tiếng trên sân. Con xếp buổi tập theo thứ tự hợp lí.', 'Dung’s class team has one hour on the pitch. Put the session in a sensible order.'),
            items: [
              { text: q('Đi nhanh rồi chạy chậm quanh sân.', 'Walk fast, then jog round the pitch.') },
              { text: q('Xoay cổ chân, đá lăng chân, chuyền bóng nhẹ.', 'Circle the ankles, swing the legs, pass the ball gently.') },
              { text: q('Chia hai đội, đá hết sức.', 'Split into two teams and play at full speed.') },
              { text: q('Đi bộ chậm dần cho nhịp tim hạ xuống.', 'Walk more and more slowly to let the pulse come down.') },
              { text: q('Ngồi xuống, kéo dãn đùi và bắp chân.', 'Sit down and stretch the thighs and calves.') }
            ],
            wrongFeedback: q('Con thử hình dung nhịp tim của cả buổi: nên lên và xuống từ từ hay đột ngột?', 'Picture the pulse through the hour: should it rise and fall gently or suddenly?'),
            explain: q('Nhịp tim lên từ từ rồi xuống từ từ. Phần chơi hết sức nằm ở giữa, lúc cơ đã ấm. Kéo dãn để cuối buổi, khi cơ còn ấm.', 'The pulse climbs gently and comes down gently. Full speed belongs in the middle, once muscles are warm. Stretching comes last, while they still are.')
          },
          mc('b8ex-p5', 'find-error',
            q('Tuần đầu, mỗi ngày Sơn chạy 10 phút, thấy khoẻ. Tuần sau Sơn chạy luôn 40 phút mỗi ngày. Tới thứ năm, cẳng chân Sơn đau, chạy là đau. Sơn nói: “Tại giày cũ.” Sơn bỏ sót điều gì lớn hơn?', 'In week one Son runs 10 minutes a day and feels great. In week two Son goes straight to 40 minutes a day. By Thursday the shins hurt with every run. Son says, “It’s my old shoes.” What bigger cause is Son missing?'), [
              [q('Chạy ít nhất một tiếng thì chân mới hết đau', 'Only runs of an hour or more stop the pain'), q('Chân đang đau vì phải làm nhiều. Làm nhiều thêm thì sao?', 'The legs hurt from doing a lot. What would even more do?')],
              [q('Tăng gấp bốn trong một tuần, chân chưa kịp quen', 'Four times as much in a week, too fast for the legs'), q('Giày cũng đáng xem, nhưng thay đổi lớn nhất là số phút.', 'Shoes are worth a look, but the biggest change is the minutes.'), true],
              [q('Tuổi của Sơn chưa được chạy bộ một chút nào', 'Children of that age must not run at all'), q('Tuần đầu Sơn chạy thấy khoẻ. Điều gì đã đổi ở tuần sau?', 'Week one felt great. What changed in week two?')],
              [q('Phải chạy thật nhanh thì cẳng chân mới khoẻ', 'Shins get strong only from running very fast'), q('Nhanh hơn thì chân chịu thêm hay bớt?', 'Does going faster load the legs more or less?')]
            ], q('Sơn nên nghỉ chạy và nói với bố mẹ. Hết đau thì bắt đầu lại ở mức đã thấy ổn, rồi mỗi tuần thêm một hai phút. Đau mãi không bớt thì đi khám.', 'Son should stop running and tell a parent. Once the pain is gone, start again at the level that felt fine and add a minute or two each week. If the pain stays, see a doctor.')),
          mc('b8ex-p6', 'what-if',
            q('Đội nhảy dây tập năm buổi mỗi tuần, ai cũng tiến bộ. Còn ba tuần nữa thi. Nếu cả đội bỏ hết ngày nghỉ, ngày nào cũng nhảy tới rã chân, điều gì dễ xảy ra?', 'A skipping team trains five times a week and everyone is improving. The contest is three weeks away. What is likely if they drop all rest days and skip to exhaustion every day?'), [
              [q('Tiến bộ nhanh gấp đôi, vì tập nhiều hơn', 'They improve twice as fast by doing more'), q('Cơ chắc lên trong lúc nhảy hay trong lúc được sửa?', 'Do muscles get stronger while skipping or while being repaired?')],
              [q('Không có gì đổi, vì chân đã quen từ trước', 'Nothing changes, as the legs are used to it'), q('Chân quen với năm buổi. Bảy buổi tới rã chân có giống thế không?', 'The legs are used to five sessions. Is seven to exhaustion the same?')],
              [q('Nhảy kém dần và dễ đau, vì chưa kịp hồi', 'They get worse and sore, with no time to recover'), q('Chỗ cần sửa chưa xong đã phải làm tiếp.', 'Repairs are not finished before the next load.'), true],
              [q('Tim quen dần nên sẽ hết thấy mỏi hẳn', 'The heart adapts, so nobody ever feels tired'), q('Tim khoẻ đến mấy thì chân có khỏi phải nghỉ không?', 'However fit the heart, can the legs do without rest?')]
            ], q('Mệt rã, chậm đi, đau một chỗ dai dẳng là dấu hiệu tập quá sức. Đội giữ ngày nghỉ, hôm ấy ôn nhịp đếm hay xem lại động tác là vừa.', 'Being worn out, getting slower and a lasting pain in one spot are signs of overdoing it. Keep the rest days and use them to practise the count or go over the moves.'))
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời đang chờ con quyết định.', 'Three real situations are waiting for your decision.'),
        questions: [
          mc('b8ex-a1', 'real-world',
            q('Đội tiếp sức tập bốn lượt nước rút, giữa hai lượt chỉ nghỉ 15 giây. Lượt đầu nhanh, lượt thứ tư chậm hẳn, chân nặng trĩu. Muốn lượt nào cũng nhanh, đội nên đổi gì?', 'A relay team practises four sprints with only 15 seconds of rest between them. The first is fast; by the fourth, legs are heavy and slow. What should they change to keep every sprint fast?'), [
              [q('Nín thở lúc chạy để dành oxygen cho lượt sau', 'Hold their breath while running to save oxygen'), q('Cơ thể có để dành oxygen bằng cách nín thở được không?', 'Can the body save oxygen by not breathing?')],
              [q('Chạy thêm vài lượt nữa cho chân hết nặng', 'Run a few more sprints until legs feel light'), q('Lượt thứ tư đã chậm hơn lượt đầu. Lượt thứ sáu sẽ thế nào?', 'The fourth was slower than the first. What will the sixth be like?')],
              [q('Bỏ khởi động để giữ sức cho lượt đầu tiên', 'Skip the warm-up to save strength for the first one'), q('Lượt đầu vốn đã nhanh. Chỗ cần sửa nằm ở đâu?', 'The first is already fast. Where is the problem?')],
              [q('Nghỉ lâu hơn giữa hai lượt, đi lại nhẹ nhàng', 'Rest longer between sprints, walking gently'), q('Cơ cần thời gian để đầy lại phần năng lượng dùng nhanh.', 'Muscles need time to refill their quick energy.'), true]
            ], q('Thở dốc sau mỗi lượt chính là lúc cơ thể lấy thêm oxygen để hồi lại. Nghỉ quá ngắn thì lượt sau phải bắt đầu khi cơ còn đang mỏi.', 'Panting after each sprint is the body taking in extra oxygen to recover. With too short a rest, the next sprint starts on tired muscles.')),
          mc('b8ex-a2', 'real-world',
            q('Đang chạy 800 m, Phong bỗng tối sầm mặt, ngã xuống, gọi không thưa. Vài giây sau Phong tỉnh, cười: “Tớ ổn rồi, còn một vòng thôi, để tớ chạy nốt.” Con làm gì?', 'In an 800 m run, Phong’s sight goes dark. Phong falls and does not answer. Seconds later Phong wakes up and smiles: “I’m fine, just one lap left, let me finish.” What do you do?'), [
              [q('Để bạn đi bộ nốt vòng cuối, con đi bên cạnh', 'Let Phong walk the last lap with you alongside'), q('Đi bộ vẫn là vận động. Mình đã biết vì sao bạn ngã chưa?', 'Walking is still exercise. Do we know why Phong fell?')],
              [q('Giữ bạn nằm nghỉ, báo thầy cô và gọi 115', 'Keep Phong lying down, tell a teacher, call 115'), q('Ngất giữa lúc đang chạy có thể là chuyện của tim.', 'Fainting in the middle of a run can come from the heart.'), true],
              [q('Cho bạn uống nước ngọt, mười phút sau chạy lại', 'Give Phong a sweet drink and run again in ten minutes'), q('Bạn chỉ khát hay đói thôi, hay còn lí do khác? Ai kiểm tra được?', 'Is it only thirst or hunger, or something else? Who can check?')],
              [q('Hẹn bạn hôm sau tập nhẹ hơn, khỏi phiền thầy', 'Plan a lighter run tomorrow and not bother the teacher'), q('Hôm sau có ai biết chuyện này để giúp bạn không?', 'Would anyone tomorrow know about this and be able to help?')]
            ], q('Ngất đúng lúc đang gắng sức thì phải được kiểm tra ngay, dù bạn đã tỉnh và thấy khoẻ. Bác sĩ khám và cho phép rồi Phong mới tập lại.', 'A faint during hard effort must be checked at once, even if your friend is awake and feels well. Phong trains again only after a doctor says so.')),
          {
            id: 'b8ex-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn nhắn: “Tháng sau tớ thi vào đội bóng. Từ mai ngày nào tớ cũng chạy một tiếng, vào sân là bứt tốc luôn, khỏi nghỉ. Hôm qua chạy đầu gối đau nhói, nhưng kệ.” Con trả lời bạn thế nào?', 'A friend writes: “Football team trials are next month. From tomorrow I’ll run an hour every day, sprint straight away, no days off. My knee had a sharp pain yesterday, but never mind.” What do you reply?'),
            points: [
              q('Đầu gối đau nhói thì dừng chạy, nói với bố mẹ hay thầy để được khám.', 'With a sharp knee pain, stop running and tell a parent or teacher so it can be checked.'),
              q('Khi được tập lại: khởi động trước, bắt đầu ít rồi tăng dần từng tuần.', 'When it is all right to train again: warm up first, start small and add a little each week.'),
              q('Có ngày nghỉ, và nói rõ vì sao cần nghỉ.', 'Take rest days, and say why they matter.')
            ],
            model: q('Tớ biết cậu mong vào đội lắm. Nhưng gối đau nhói thì cậu dừng chạy đã, tối nay kể với mẹ để đi khám nhé. Khi nào tập lại được, tớ chạy cùng. Mình khởi động trước, tuần đầu chạy ngắn thôi rồi thêm dần. Mỗi tuần nghỉ hai hôm cho cơ kịp sửa.', 'I know how much you want this. But with a sharp knee pain, stop running for now. Tell your mum tonight and get it checked. When you can train again, I’ll run with you. We’ll warm up, start short and add a little. Two days off a week let the muscles repair.'),
            explain: q('Lời khuyên tốt vừa giữ an toàn vừa giữ được niềm vui của bạn. Con không cần đoán đầu gối bị gì, việc ấy để người khám.', 'Good advice keeps your friend safe and still hopeful. You need not guess what is wrong with the knee; leave that to whoever examines it.')
          }
        ],
        mission: q('Trong một tuần, tối nào con cũng ghi số phút đã vận động: đi bộ, đạp xe, chơi, làm việc nhà. Cuối tuần con cộng lại, chia cho 7 rồi rủ bố mẹ chọn một việc để làm cùng.', 'For one week, note each evening how many minutes you were active: walking, cycling, playing, chores. At the end add them up, divide by 7, and pick one activity to do with your parents.')
      },
      review: {
        cards: [
          { id: 'b8ex-r1', front: q('Vì sao làm hết sức thì cơ mau mỏi?', 'Why do muscles tire fast in an all-out effort?'), back: q('Oxygen tới không kịp. Cơ phải lấy thêm năng lượng kiểu không cần oxygen, nhanh nhưng được ít. Nhiều chất trong cơ thay đổi làm cơ co yếu đi.', 'Oxygen cannot keep up. Muscles add energy made without oxygen, which is fast but small. Many changes inside the cells weaken the pull.') },
          { id: 'b8ex-r2', front: q('Ê cơ vào ngày hôm sau là do đâu?', 'What causes muscle soreness the next day?'), back: q('Do những chỗ rách rất nhỏ ở sợi cơ và việc sửa lại chúng, không phải do lactate.', 'Tiny tears in the fibres and their repair, not lactate.') },
          { id: 'b8ex-r3', front: q('Khởi động thế nào, để làm gì?', 'How do you warm up, and what for?'), back: q('5 đến 10 phút, chậm rồi nhanh dần. Máu tới cơ nhiều hơn, cơ ấm và dẻo hơn.', '5 to 10 minutes, slowly then faster. More blood reaches the muscles, which get warm and flexible.') },
          { id: 'b8ex-r4', front: q('Tăng sức tập và nghỉ thế nào cho an toàn?', 'How do you build up and rest safely?'), back: q('Mỗi tuần thêm chừng một phần mười, có một, hai ngày nghỉ tập nặng.', 'Add about one tenth a week and keep one or two days free of hard training.') },
          { id: 'b8ex-r5', front: q('Đang tập, dấu hiệu nào bắt con dừng ngay?', 'Which signs mean you must stop at once?'), back: q('Tức ngực, ngất, khớp đau nhói. Dừng lại, báo người lớn. Ngất khi đang tập hay đau ngực không dứt thì gọi 115.', 'Chest pain, fainting, sharp joint pain. Stop and tell an adult. Call 115 for fainting during exercise or chest pain that stays.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
