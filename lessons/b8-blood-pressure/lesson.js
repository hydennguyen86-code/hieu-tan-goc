/* Lesson: b8-blood-pressure — Hai số huyết áp, đo đúng, tăng huyết áp, xơ vữa động mạch, đột quỵ (KHTN 8, bài về hệ tuần hoàn). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Mốc cho người lớn ở phòng khám: số trên từ 140 hoặc số dưới từ 90 mmHg; đo ở nhà từ 135/85; cách đo; người bệnh không tự chỉnh thuốc:
 *   Phân hội Tăng huyết áp và Hội Tim mạch học Việt Nam, khuyến cáo 2022, J Clin Hypertens 24 (2022) 1121–1138, https://pmc.ncbi.nlm.nih.gov/articles/PMC9532930/ .
 *   Nơi khác dùng mốc khác: Hội Tim mạch Hoa Kỳ (AHA) gọi là tăng huyết áp từ 130/80.
 * - Hai số là gì; phải đo cao ở hai ngày khác nhau; phần lớn người bệnh không thấy gì; 44% người lớn 30–79 tuổi bị bệnh mà không biết (ước tính cho năm 2024):
 *   WHO, Hypertension (2025-09-25), https://www.who.int/news-room/fact-sheets/detail/hypertension .
 * - Chuẩn bị và tư thế đo: CDC (2026-10-13), https://www.cdc.gov/high-blood-pressure/measure/index.html ; đo hai lần cách 1 phút, mang máy tới phòng khám để so,
 *   không tự ngừng thuốc: AHA (2025-08-14), https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home .
 *   Máu bắt đầu lọt qua băng quấn ở số trên, chảy tự do ở số dưới: quy trình của Bộ Y tế (Quyết định 3192/QĐ-BYT năm 2010), đọc qua Vinmec,
 *   https://www.vinmec.com/vie/bai-viet/cach-do-huyet-ap-theo-huong-dan-cua-bo-y-te-vi .
 * - Tay buông thõng làm số trên cao thêm gần 7 mmHg, thử trên 133 người lớn: Johns Hopkins Medicine (2024-10-07), JAMA Internal Medicine,
 *   https://www.hopkinsmedicine.org/news/newsroom/news-releases/2024/10/johns-hopkins-medicine-study-finds-commonly-used-arm-positions-can-substantially-overestimate-blood-pressure-readings .
 * - Thành động mạch căng ra rồi co lại, giữ áp suất giữa hai nhịp: Westerhof và cộng sự, https://pubmed.ncbi.nlm.nih.gov/18543011/ (trích đoạn).
 * - Trẻ em so theo tuổi, giới và chiều cao: MedlinePlus, NIH (2025-10-30), https://medlineplus.gov/ency/article/007696.htm .
 * - Xơ vữa động mạch, mảng bám vỡ rồi máu đông: NHLBI, NIH (2024-10-28), https://www.nhlbi.nih.gov/health/atherosclerosis .
 * - Dấu hiệu đột quỵ, gọi 115, không cho uống thuốc, không đâm kim đầu ngón tay: Cục Quản lý Khám, chữa bệnh, Bộ Y tế (2021-04-08),
 *   http://dotquy.kcb.vn/hieu-dung-ve-dot-quy/dot-quy-la-gi-/be-fast-dau-hieu-nhan-biet-som-ve-dot-quy.html ; NHS (2024-09-12), https://www.nhs.uk/conditions/stroke/symptoms/ .
 *   Không cho ăn uống vì dễ sặc: AloBacsi (2026-10-29), https://alobacsi.com/ngay-dot-quy-the-gioi-29-10-nho-fast-de-cuu-nguoi-kip-thoi.html .
 *   Báo lần cuối thấy còn bình thường: Sở Y tế bang Wisconsin (Hoa Kỳ), https://dhs.wisconsin.gov/publications/p02469.pdf .
 * - Muối: người lớn dưới 5 g mỗi ngày, WHO (2026-05-11), https://www.who.int/news-room/fact-sheets/detail/sodium-reduction ; người Việt Nam trung bình 8,1 g năm 2023,
 *   phần lớn từ muối, nước mắm, bột canh, hạt nêm: Viện Dinh dưỡng Quốc gia, theo VietnamPlus (2026-08-19), https://www.vietnamplus.vn/muc-tieu-thu-muoi-o-nguoi-viet-nam-cao-gap-khoang-16-lan-khuyen-nghi-post1131136.vnp .
 * Hình vẽ để hiểu, không theo tỉ lệ thật. Tên người, số đo và số gam muối trong các câu hỏi là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', BLOOD = '#ef4444';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 700, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + s + '</g>'; }

  /* A person on a chair, seen from the side, about 240 x 190. o: hang (arm down), legs 'cross', talk, sleeve, stool (no back), low (cuff below the elbow),
   * glasses, cap, socks, watch, cup, shirt, spot: [x, y, r] ring drawn on the point that matters. */
  function sitter(o) {
    var skin = '#fdba74', shirt = o.shirt || '#5eead4', s = '';
    function limb(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + LINE + '" stroke-width="' + (w + 4) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
    s += path((o.stool ? 'M52,138' : 'M50,62 V138') + ' H108 M56,138 V184 M104,138 V184', '#92400e', 7);
    s += limb('M80,124 H130 V172', '#64748b', 15) + limb('M130,177 H145', o.socks ? '#f472b6' : INK, 8);
    if (o.legs === 'cross') s += limb('M80,122 L136,112 L158,146', '#94a3b8', 15) + limb('M159,152 L172,146', INK, 8);
    s += limb('M80,76 V118', shirt, 30);
    s += '<circle cx="82" cy="34" r="19" fill="' + skin + '" stroke="' + LINE + '" stroke-width="2.5"/>' + (o.cap ? '<path d="M62,30 Q64,10 84,11 Q100,13 102,27 H116 V32 H62 Z" fill="#facc15" stroke="' + LINE + '" stroke-width="2.5"/>' : '<path d="M63,38 Q58,12 82,12 Q98,13 100,26 Q82,24 74,30 Q72,40 66,46 Z" fill="' + INK + '"/>');
    s += '<circle cx="93" cy="34" r="2.5" fill="' + INK + '"/>' + (o.glasses ? '<circle cx="93" cy="34" r="7" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' + path('M86,34 H70', INK, 2.5) : '');
    s += o.talk ? '<ellipse cx="96" cy="45" rx="4" ry="5" fill="#7f1d1d"/>' + '<path d="M126,18 Q126,4 146,4 H176 Q194,4 194,20 Q194,36 176,36 H140 L122,44 L130,32 Q126,28 126,18 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M140,16 H180 M140,25 H168', LINE, 3) : path('M91,46 H99', INK, 2.5);
    if (!o.noTable) {
      s += path('M138,104 H244 M232,104 V184', '#92400e', 7);
      s += '<rect x="188" y="64" width="46" height="36" rx="5" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2.5"/><rect x="195" y="70" width="32" height="16" fill="#bbf7d0" stroke="' + LINE + '" stroke-width="1.5"/>';
      if (o.cup) s += '<path d="M148,78 H172 L169,100 H151 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M172,83 Q182,84 171,93', LINE, 2.5) + path('M151,83 H169', '#78350f', 5);
    }
    var sl = o.sleeve ? '#a16207' : shirt;
    if (o.hang) {
      s += path('M72,96 Q150,132 188,88', LINE, 2.5) + limb('M80,74 L78,112 L84,146', skin, 11) + limb('M80,73 V77', shirt, 15) + '<path class="cuff" d="M79,88 L78,106" fill="none" stroke="' + BLUE + '" stroke-width="20"/>';
    } else {
      s += limb('M82,72 L108,93 L' + (o.cup ? 142 : 164) + ',92', skin, 11) + (o.sleeve ? limb('M82,72 L108,93 L146,92', sl, 17) : limb('M82,72 L85,74', shirt, 15));
      s += o.low ? '<path class="cuff" d="M120,93 H138" fill="none" stroke="' + BLUE + '" stroke-width="20"/>' + path('M132,84 Q160,60 188,82', LINE, 2.5) : '<path class="cuff" d="M89,78 L101,87" fill="none" stroke="' + BLUE + '" stroke-width="' + (o.sleeve ? 25 : 20) + '"/>' + path('M104,82 Q150,50 188,82', LINE, 2.5);
      if (o.watch) s += path('M150,85 V99', INK, 5);
    }
    if (o.spot) s += '<circle class="spot" cx="' + o.spot[0] + '" cy="' + o.spot[1] + '" r="' + o.spot[2] + '" fill="none" stroke="' + RED + '" stroke-width="4"/>';
    return s;
  }

  /* Heart and the artery that leaves it. big: the heart is squeezing and the artery is stretched. */
  function pump(big) {
    var w = big ? 26 : 16, k = big ? 0.84 : 1, x = 86, y = 92;
    return at(x, y, k, '<path class="heart" d="M0,52 C-66,8 -56,-46 -24,-46 Q-6,-46 0,-26 Q6,-46 24,-46 C56,-46 66,8 0,52 Z" fill="#f87171" stroke="' + RED + '" stroke-width="4"/>') +
      '<path class="artery" d="M150,' + (92 - w) + ' H384 V' + (92 + w) + ' H150 Z" fill="' + BLOOD + '" stroke="' + RED + '" stroke-width="' + (big ? 5 : 7) + '"/>' +
      (big ? path('M22,60 L36,72 M22,124 L36,112', INK, 5) + S.arrow(170, 92, 236, 92, '#ffffff', 6) + S.arrow(258, 92, 324, 92, '#ffffff', 6) : S.arrow(230, 92, 262, 92, '#ffffff', 5));
  }
  var figBeat = card(pump(true) + lab(86, 182, 'tim co', 'heart squeezes', RED) + lab(272, 182, 'áp suất cao nhất', 'highest pressure', RED), 214);
  var figRest = card(pump(false) + lab(86, 182, 'tim nghỉ', 'heart rests', BLUE) + lab(272, 182, 'áp suất thấp nhất', 'lowest pressure', BLUE), 214);
  var figCuff = card(path('M20,92 H300', '#334155', 62, ' stroke-linecap="round"') + path('M20,92 H300', '#fdba74', 56, ' stroke-linecap="round"') + path('M8,92 H112 M208,92 H290', BLOOD, 16) + path('M112,84 L136,91 H184 L208,84 V100 L184,93 H136 L112,100 Z', BLOOD, 2) +
    rect(120, 34, 80, 48, '#93c5fd', BLUE, 8) + rect(120, 102, 80, 48, '#93c5fd', BLUE, 8) + path('M200,54 Q250,20 322,66', LINE, 4) + rect(314, 66, 72, 54, '#e2e8f0', LINE, 8) + rect(324, 76, 52, 24, '#bbf7d0', LINE) + lab(160, 184, 'băng quấn', 'cuff', BLUE) + lab(346, 184, 'máy đo', 'monitor'), 216);
  var figScreen = card(rect(24, 18, 150, 160, '#e2e8f0', LINE, 14) + rect(40, 32, 118, 132, '#dcfce7', LINE, 6) + same(99, 88, '118', INK, 46) + same(99, 146, '76', INK, 46) + S.arrow(236, 72, 184, 72, RED) + S.arrow(236, 130, 184, 130, BLUE) +
    lab(312, 72, 'số trên', 'top number', RED) + lab(312, 130, 'số dưới', 'bottom number', BLUE), 196);
  var cup = '<path d="M0,0 H52 L46,58 H6 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + path('M52,12 Q76,16 49,40', LINE, 3) + path('M5,12 H47', '#78350f', 9);
  function clock(cx, cy, r, h, m) { var a = (h % 12 + m / 60) * Math.PI / 6, b = m * Math.PI / 30; return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="4"/>' + path('M' + cx + ',' + cy + ' L' + (cx + 0.5 * r * Math.sin(a)).toFixed(1) + ',' + (cy - 0.5 * r * Math.cos(a)).toFixed(1), INK, 5) + path('M' + cx + ',' + cy + ' L' + (cx + 0.75 * r * Math.sin(b)).toFixed(1) + ',' + (cy - 0.75 * r * Math.cos(b)).toFixed(1), INK, 3.5); }
  var figBefore = card(at(44, 46, 1.1, cup) + path('M30,124 L132,34', RED, 7) + at(172, 14, 0.7, sitter({ noTable: true }).replace(/<path class="cuff"[^>]*>|<path d="M104,82[^>]*>/g, '')) + clock(340, 74, 36, 12, 5) + lab(98, 178, '30 phút trước', '30 min before', RED) + lab(306, 178, 'nghỉ 5 phút', 'rest 5 min', GREEN), 210);
  var figPose = card(at(70, 8, 1.1, sitter({})) + '<path class="level" d="M60,99 H176" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/><path d="M158,108 c-10,-8 -9,-16 -3,-16 q3,0 3,4 q0,-4 3,-4 c6,0 7,8 -3,16 z" fill="' + RED + '"/>' + lab(200, 244, 'băng quấn ngang tim', 'cuff level with the heart', RED), 276);
  /* Two scales, 60 to 200 on the left and 40 to 120 on the right; the hatched part is the high zone. */
  function scale(x, lo, hi, limit, vi, en) {
    var y = function (v) { return +(196 - (v - lo) / (hi - lo) * 168).toFixed(1); }, s = rect(x, 28, 60, 168, '#dcfce7', LINE), i;
    s += '<rect class="high" data-limit="' + limit + '" x="' + x + '" y="28" width="60" height="' + (y(limit) - 28).toFixed(1) + '" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>';
    for (i = 40; i < y(limit) - 6; i += 14) s += path('M' + (x + 6) + ',' + (i + 6) + ' L' + (x + 54) + ',' + (i - 6), RED, 2);
    return s + path('M' + (x + 60) + ',' + y(limit) + ' h8', RED, 4) + same(x + 102, y(limit) + 8, String(limit), RED, 26) + lab(x + 44, 226, vi, en);
  }
  var figLimit = card(scale(40, 60, 200, 140, 'số trên', 'top number') + scale(230, 40, 120, 90, 'số dưới', 'bottom number'), 260);

  function ring(cx, wall, r, extra) { return '<circle cx="' + cx + '" cy="84" r="' + (r + wall / 2) + '" fill="' + BLOOD + '" stroke="#fda4af" stroke-width="' + wall + '"/><circle cx="' + cx + '" cy="84" r="' + (r + wall) + '" fill="none" stroke="' + RED + '" stroke-width="2.5"/>' + (extra || ''); }
  var figStiff = card(ring(100, 14, 40) + S.arrow(158, 84, 232, 84) + ring(304, 24, 34, path('M304,26 l-6,9 l8,7 l-6,8 M360,72 l-8,6 l6,7 l-10,6 M268,124 l8,-8 l-2,-9 l9,-4', INK, 3.5)) + lab(100, 176, 'thành đàn hồi', 'stretchy wall', GREEN) + lab(292, 176, 'thành cứng', 'stiff wall', RED), 210);
  function vessel(crack) {
    return '<path d="M14,34 H386 V138 H14 Z" fill="' + BLOOD + '"/>' + path('M14,34 H386 M14,138 H386', '#fda4af', 14) + path('M14,26 H386 M14,146 H386', RED, 3) +
      '<path class="plaque" d="M96,41 Q150,44 170,74 Q200,92 230,74 Q250,44 304,41 Z" fill="#fde68a" stroke="#a16207" stroke-width="3"/><path class="plaque" d="M110,131 Q156,128 176,114 Q200,104 226,114 Q246,128 290,131 Z" fill="#fde68a" stroke="#a16207" stroke-width="3"/>' +
      (crack ? path('M192,85 l6,-12 l-7,-8 l8,-10', INK, 4) : '') + S.arrow(26, 88, 84, 88, '#ffffff', 6);
  }
  var figPlaque = card(vessel(true) + path('M268,60 L300,166', INK, 2.5) + lab(292, 190, 'mảng bám', 'plaque', '#854d0e') + path('M196,72 L120,166', INK, 2.5) + lab(108, 190, 'vết nứt', 'crack'), 224);

  var BRAIN = 'M60,118 C22,112 18,66 48,56 C50,24 98,12 122,30 C152,12 196,28 200,58 C228,72 222,114 190,118 C176,134 142,134 128,122 C108,136 76,134 60,118 Z';
  var figStroke = card('<path d="' + BRAIN + '" fill="#fbcfe8" stroke="' + LINE + '" stroke-width="3"/><path class="lost" d="M146,34 C176,20 197,34 200,58 C222,70 222,100 200,114 Q160,100 146,34 Z" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M128,176 V122 Q126,96 96,76 M128,118 Q134,96 148,86', BLOOD, 8) + path('M148,86 Q164,74 180,78', '#cbd5e1', 6) + '<circle class="block" cx="148" cy="86" r="9" fill="' + INK + '"/>' +
    path('M157,84 L246,48', INK, 2.5) + lab(312, 54, 'chỗ tắc', 'blocked here') + path('M206,96 L250,116', INK, 2.5) + lab(308, 142, 'thiếu oxygen', 'no oxygen', '#475569'), 196);
  function face(cx, cy, droop) { return '<circle cx="' + cx + '" cy="' + cy + '" r="40" fill="#fed7aa" stroke="' + LINE + '" stroke-width="3"/><circle cx="' + (cx - 14) + '" cy="' + (cy - 8) + '" r="4" fill="' + INK + '"/><circle cx="' + (cx + 14) + '" cy="' + (cy - (droop ? 5 : 8)) + '" r="4" fill="' + INK + '"/>' + path(droop ? 'M' + (cx - 20) + ',' + (cy + 9) + ' Q' + (cx - 10) + ',' + (cy + 21) + ' ' + cx + ',' + (cy + 18) + ' Q' + (cx + 12) + ',' + (cy + 17) + ' ' + (cx + 20) + ',' + (cy + 27) : 'M' + (cx - 18) + ',' + (cy + 12) + ' Q' + cx + ',' + (cy + 28) + ' ' + (cx + 18) + ',' + (cy + 12), RED, 4); }
  var arms = path('M0,52 L-36,18', LINE, 15, ' stroke-linecap="round"') + path('M0,52 L-36,18', '#fdba74', 11, ' stroke-linecap="round"') + path('M0,52 L38,88', LINE, 15, ' stroke-linecap="round"') + path('M0,52 L38,88', '#fdba74', 11, ' stroke-linecap="round"') + '<path d="M-17,104 V60 Q-17,42 0,42 Q17,42 17,60 V104 Z" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="0" cy="22" r="18" fill="#fed7aa" stroke="' + LINE + '" stroke-width="2.5"/>' + S.arrow(48, 48, 48, 74, RED, 4);
  var figSigns = card(face(68, 72, true) + '<g transform="translate(200 18)">' + arms + '</g>' + '<path d="M288,54 Q288,28 316,28 H362 Q386,28 386,54 V72 Q386,96 362,96 H330 L304,118 L310,94 Q288,90 288,72 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + path('M302,62 l8,-10 l8,16 l9,-13 l8,9 l10,-14 l8,17 l10,-10 l9,7', RED, 4) + lab(72, 158, 'méo miệng', 'droopy face') + lab(200, 158, 'yếu tay', 'weak arm') + lab(328, 158, 'nói ngọng', 'slurred'), 192);
  var figCall = card(rect(40, 16, 92, 150, '#1e293b', LINE, 14) + rect(48, 30, 76, 118, '#ffffff', LINE, 4) + same(86, 100, '115', RED, 32) + clock(284, 90, 58, 6, 20) + lab(86, 196, 'gọi ngay', 'call now', RED) + lab(284, 196, 'ghi giờ', 'note the time'), 228);

  var figHook = card(at(26, 8, 1.05, sitter({ shirt: '#86efac' }).replace(/M91,46 H99/, 'M88,44 Q94,51 100,43')) + rect(300, 28, 78, 78, '#ffffff', GREEN, 8) + '<path d="M331,42 h16 v17 h17 v16 h-17 v17 h-16 v-17 h-17 v-16 h17 z" fill="' + GREEN + '"/>' + lab(200, 236, 'trạm y tế phường', 'local health station'), 268);
  /* p1: the arm hangs beside the chair; a red heart marks the height of the heart. */
  var figHang = card(at(86, 8, 1.1, sitter({ hang: true })) + '<path d="M185,96 c-11,-9 -10,-18 -3,-18 q3,0 3,5 q0,-5 3,-5 c7,0 8,9 -3,18 z" fill="' + RED + '"/>' + path('M174,86 H66', RED, 2.5, ' stroke-dasharray="7 5"') + lab(38, 94, 'tim', 'heart', RED) + path('M160,114 L104,134', BLUE, 2.5) + lab(70, 158, 'băng quấn', 'cuff', BLUE), 236);
  function rows(list, step) {   // a table: name on the left (VI above EN), value on the right
    return list.map(function (r, i) { var y = 12 + step * i; return rect(16, y, 368, step, i % 2 ? '#ffffff' : '#e0f2fe', '#94a3b8') + lab(32, y + 22, r[0], r[1], INK, 'start') + same(334, y + step / 2 + 3, r[2], INK, 24); }).join('');
  }
  var LOG = [152, 138, 133, 136, 141], SALT = [['canh', 'soup', 4], ['cá kho', 'braised fish', 5], ['nước mắm chấm', 'fish sauce dip', 8], ['dưa muối', 'pickles', 3]];
  var figLog = card(rows(LOG.map(function (v, i) { return ['ngày ' + (i + 1), 'day ' + (i + 1), String(v)]; }), 52), 284);
  var figSalt = card(rows(SALT.map(function (r) { return [r[0], r[1], r[2] + ' g']; }), 54), 240);

  function cell(x, y, k, dx, dy, art, vi, en) { return rect(x, y, 184, 152, '#ffffff', '#94a3b8', 12) + at(x + dx, y + dy, k, art) + lab(x + 92, y + 120, vi, en); }
  var figSummary = card(cell(10, 10, 0.44, 8, 8, pump(true), 'số trên', 'top number') + cell(206, 10, 0.44, 8, 8, pump(false), 'số dưới', 'bottom number') + cell(10, 172, 0.44, 4, 12, vessel(false), 'xơ vữa', 'plaque') + cell(206, 172, 0.95, 28, -2, face(68, 52, true), 'gọi 115', 'call 115'), 334);

  var altBeat = q('Tim bóp lại, đẩy máu ra. Động mạch phồng to.', 'The heart squeezes and pushes blood out. The artery bulges.');
  var altRest = q('Tim giãn ra, không đẩy máu. Động mạch nhỏ hơn lúc trước.', 'The heart relaxes and does not push. The artery is narrower than before.');
  var altLimit = q('Hai thang đo. Vùng cao của số trên bắt đầu từ 140, của số dưới bắt đầu từ 90.', 'Two scales. The high zone of the top number starts at 140, of the bottom number at 90.');
  var altPlaque = q('Động mạch cắt dọc. Hai mảng bám màu vàng làm lòng mạch hẹp lại, một mảng có vết nứt.', 'An artery cut lengthwise. Two yellow plaques narrow it, and one has a crack.');
  var altSigns = q('Ba dấu hiệu: miệng méo một bên, giơ hai tay thì một tay rơi xuống, lời nói lộn xộn.', 'Three signs: a mouth drooping on one side, one of two raised arms falling, jumbled speech.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-blood-pressure',
    version: 1,
    minutes: 30,
    summary: q('Hai con số trên máy đo huyết áp là gì, đo sao cho đúng, và làm gì khi thấy dấu hiệu đột quỵ?', 'What are the two numbers on a blood pressure monitor, how do you measure well, and what do you do at the signs of a stroke?'),
    terms: [q('huyết áp', 'blood pressure'), q('huyết áp tâm thu, số trên', 'systolic pressure, top number'), q('huyết áp tâm trương, số dưới', 'diastolic pressure, bottom number'), q('tăng huyết áp', 'high blood pressure, hypertension'), q('mảng bám', 'plaque'), q('xơ vữa động mạch', 'atherosclerosis'), q('đột quỵ', 'stroke')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh Viện Đa Khoa Tâm Anh', verified: '2026-12-26', title: q('Hướng dẫn đo huyết áp đúng cách tại nhà', 'How to measure blood pressure at home (Vietnamese)'), url: 'https://www.youtube.com/watch?v=HWKFdym-KrQ' },
      { kind: 'video', lang: 'vi', source: 'Bệnh viện QUÂN DÂN Y MIỀN ĐÔNG', verified: '2026-12-26', title: q('Quy tắc FAST: 4 dấu hiệu nhận biết đột quỵ', 'The FAST rule for spotting a stroke (Vietnamese)'), url: 'https://www.youtube.com/watch?v=PdG-b_BgzMA' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Huyết áp hoạt động thế nào (tiếng Anh)', 'How blood pressure works'), url: 'https://www.youtube.com/watch?v=Ab9OZsDECZw' }
    ],
    steps: {
      hook: {
        scenario: q('Trạm y tế phường đo huyết áp miễn phí. Bác Tâm 50 tuổi, sáng nào cũng đi bộ, chẳng đau đầu bao giờ. Bác cười: “Khoẻ thế này thì đo làm gì?”', 'The local health station offers free blood pressure checks. Tam is 50, walks every morning and never has headaches. “I feel fine, so why check?” Tam laughs.'),
        prompt: q('Trên thế giới, cứ 100 người lớn bị tăng huyết áp thì khoảng bao nhiêu người không hề biết mình bị?', 'Worldwide, out of every 100 adults with high blood pressure, about how many do not know they have it?'),
        figure: { svg: figHook, alt: q('Bác Tâm vui vẻ ngồi đo huyết áp ở trạm y tế phường.', 'Tam sits happily having a blood pressure check at the health station.') },
        options: [
          { text: q('Khoảng 4 người, vì bị bệnh thì thấy mệt ngay', 'About 4, as illness makes you feel unwell at once') },
          { text: q('Khoảng 14 người, chỉ những ai ít để ý', 'About 14, only those who pay little attention') },
          { text: q('Khoảng 44 người, gần một nửa', 'About 44, nearly half') }
        ],
        answer: 2,
        reveal: q('Khoảng 44 người, theo Tổ chức Y tế Thế giới. Phần lớn người bị tăng huyết áp thấy mình vẫn khoẻ. Chỉ có đo mới biết. Vậy máy đo cái gì trong cánh tay, và hai con số trên máy nói gì?', 'About 44, says the World Health Organization. Most people with high blood pressure feel well. Only a check can tell. So what does the machine measure in the arm, and what do its two numbers say?')
      },
      explore: {
        intro: q('Tim đẩy máu theo nhịp nên áp suất máu lên rồi xuống. Băng quấn của máy đo ép vào động mạch ở cánh tay. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The heart pushes in beats, so blood pressure rises and falls. The cuff of the monitor presses on the artery in the arm. Pick a case, guess, then see the result. Only the first guess counts.'),
        widget: 'b8-blood-pressure/cuff-lab',
        tasks: [
          { id: 'b8bp-t1', auto: true, text: q('Mở Băng quấn ép tay. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The cuff squeezes. Get 4 cases right on the first guess.') },
          { id: 'b8bp-t2', auto: true, text: q('Mở Soi lỗi khi đo. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Spot the mistake. Get 4 cases right on the first guess.') },
          { id: 'b8bp-t3', auto: false, text: q('Đặt nhẹ hai ngón tay lên cổ tay, phía ngón cái. Con thấy máu tới đều đều hay từng đợt? Thấy rồi thì đánh dấu.', 'Rest two fingers lightly on your wrist, on the thumb side. Does the blood come steadily or in beats? Tick when you have felt it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai con số trên máy', 'The two numbers on the machine'),
            items: [
              { svg: figBeat, alt: altBeat, text: q('Tim co, đẩy máu vào động mạch. Áp suất máu lên cao nhất. Đó là số trên, huyết áp tâm thu.', 'The heart squeezes blood into the arteries. The pressure peaks. That is the top number, systolic pressure.') },
              { svg: figRest, alt: altRest, text: q('Tim nghỉ giữa hai nhịp. Áp suất máu xuống thấp nhất. Đó là số dưới, huyết áp tâm trương.', 'The heart rests between beats. The pressure is at its lowest. That is the bottom number, diastolic pressure.') },
              { svg: figCuff, alt: q('Băng quấn bơm căng, ép dẹt động mạch trong cánh tay. Một ống nối băng quấn với máy đo.', 'An inflated cuff squeezes the artery in the arm flat. A tube joins the cuff to the monitor.'), text: q('Máy bơm căng băng quấn, ép động mạch ở cánh tay. Rồi máy xả hơi từ từ và dò từng nhịp máu.', 'The machine inflates the cuff and squeezes the arm artery. Then it lets air out slowly and senses each beat.') },
              { svg: figScreen, alt: q('Màn hình máy đo: số trên 118, số dưới 76.', 'The monitor shows 118 on top and 76 below.'), text: q('Kết quả này viết là 118/76 mmHg. Đơn vị mmHg đo áp suất, lấy từ chiều cao cột thuỷ ngân.', 'This result is written 118/76 mmHg. The unit mmHg measures pressure by the height of a mercury column.') }
            ]
          },
          { type: 'check', question: mc('b8bp-c1', 'explain',
            q('Máy báo 118/76. Giữa hai nhịp, tim nghỉ, không đẩy thêm máu. Vậy sao áp suất trong động mạch không tụt về 0?', 'The machine shows 118/76. Between beats the heart rests and pushes no more blood. So why does the pressure in the artery not drop to 0?'), [
              [q('Tim vẫn co nhẹ suốt lúc nghỉ để giữ cho máu chảy', 'The heart keeps squeezing gently while it rests'), q('Lúc nghỉ, tim giãn ra để nhận máu về. Nó không thể vừa nhận vừa đẩy.', 'At rest the heart opens up to take blood in. It cannot fill and push at once.')],
              [q('Máu từ tĩnh mạch dồn ngược sang bù cho động mạch', 'Blood from the veins flows back to fill the artery'), q('Van tim chỉ cho máu đi một chiều. Đường này không có.', 'Heart valves let blood go one way only. There is no such path.')],
              [q('Thành động mạch vừa bị căng nay co lại, ép vào máu', 'The stretched artery wall springs back on the blood'), q('Giống quả bóng cao su bị thổi căng, thành mạch tự co về và ép tiếp.', 'Like a blown-up balloon, the wall pulls back in and keeps pressing.'), true],
              [q('Không khí ép lên da nên giữ máu đứng yên trong mạch', 'Air presses on the skin and holds the blood still'), q('Không khí ép như nhau cả khi tim co lẫn khi tim nghỉ. Với lại, máu có đứng yên đâu.', 'Air presses the same whether the heart squeezes or rests. And the blood does not stand still.')]
            ], q('Nhờ vậy máu vẫn chảy tới các cơ quan giữa hai nhịp tim. Tuổi càng cao, thành động mạch càng kém đàn hồi.', 'This keeps blood flowing to the organs between beats. With age, artery walls become less springy.')) },
          {
            type: 'chain',
            title: q('Đo đúng, đọc đúng', 'Measure well, read well'),
            items: [
              { svg: figBefore, alt: q('Cốc cà phê bị gạch chéo. Một người ngồi nghỉ bên chiếc đồng hồ.', 'A crossed-out cup of coffee. A person rests beside a clock.'), text: q('Trong 30 phút trước khi đo, không cà phê, thuốc lá hay chạy nhảy. Đi vệ sinh, rồi ngồi nghỉ 5 phút.', 'For 30 minutes before, no coffee, smoking or exercise. Use the toilet, then sit and rest for 5 minutes.') },
              { svg: figPose, alt: q('Người ngồi tựa lưng, hai chân chạm sàn, tay đặt trên bàn. Băng quấn ở bắp tay, ngang tim.', 'A person sits against the chair back, feet on the floor, arm on the table. The cuff is on the upper arm, level with the heart.'), text: q('Ngồi tựa lưng, chân chạm sàn, tay trên bàn, băng quấn ngang tim. Im lặng, đo hai lần cách nhau 1 phút.', 'Back supported, feet flat, arm on the table, cuff level with the heart. Stay silent and measure twice, 1 minute apart.') },
              { svg: figLimit, alt: altLimit, text: q('Đo ở phòng khám, người lớn có số trên từ 140 hoặc số dưới từ 90 là ở vùng cao.', 'At a clinic, an adult with a top number of 140 or more, or a bottom number of 90 or more, is in the high zone.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đo một lần thấy cao là bị bệnh rồi? Chưa. Bác sĩ còn đo lại vào ngày khác rồi mới kết luận. Con giúp ghi số, không tự đoán bệnh cho ai.', 'Does one high reading mean you are ill? No. A doctor checks again on another day before deciding. You can help write numbers down, but not decide who is ill.') },
          { type: 'callout', kind: 'warning', text: q('Mốc 140 và 90 chỉ dành cho người lớn. Con đừng đem số của mình ra so. Trẻ em được xét theo tuổi, giới tính và chiều cao.', 'The limits 140 and 90 are for adults only. Do not compare your own numbers with them. Children are judged by age, sex and height.') },
          { type: 'callout', kind: 'myth', text: q('Nhiều người nghĩ mặt đỏ hay nóng tính là huyết áp cao. Nhìn mặt không biết được, phải đo.', 'Many people think a red face or a hot temper means high blood pressure. You cannot tell by looking; you have to measure.') },
          {
            type: 'chain',
            title: q('Mạch máu hỏng dần trong im lặng', 'Arteries wear out silently'),
            items: [
              { svg: figStiff, alt: q('Hai mặt cắt động mạch. Bên trái thành mỏng, đàn hồi. Bên phải thành dày, cứng và có vết nứt nhỏ.', 'Two artery cross-sections. Left: a thin, stretchy wall. Right: a thick, stiff wall with small cracks.'), text: q('Huyết áp cao nhiều năm làm thành động mạch cứng dần và dễ tổn thương. Tim, não, thận đều bị hại theo.', 'Years of high pressure make artery walls stiff and easy to damage. The heart, brain and kidneys suffer too.') },
              { svg: figPlaque, alt: altPlaque, text: q('Mỡ và chất khác bám thành mảng trên thành mạch, lòng mạch hẹp lại: xơ vữa động mạch. Mảng bám có thể nứt.', 'Fat and other substances build plaques on the wall and narrow the artery. This is atherosclerosis. A plaque can crack.') }
            ]
          },
          { type: 'check', question: mc('b8bp-c2', 'explain',
            q('Mảng bám lớn lên suốt nhiều năm. Vậy mà có người đang khoẻ, chỉ trong vài phút một động mạch đã bị bịt kín. Điều gì dễ xảy ra nhất?', 'A plaque grows over many years. Yet in a person who feels well, an artery can become fully blocked within minutes. What most likely happened?'), [
              [q('Mảng bám nứt, máu đông lại ngay ở đó', 'The plaque cracked and blood clotted there'), q('Tiểu cầu tưởng đó là vết thương nên bịt lại, và bịt luôn cả lòng mạch.', 'Platelets treat the crack as a wound and plug it, and the artery with it.'), true],
              [q('Bữa ăn vừa rồi nhiều mỡ, lấp đầy mạch', 'A fatty meal just filled up the artery'), q('Mỡ từ một bữa ăn không dồn vào một chỗ nhanh đến thế. Mảng bám cần nhiều năm.', 'Fat from one meal does not pile up in one place that fast. Plaques take years.')],
              [q('Tim ngừng đẩy máu vào riêng nhánh ấy', 'The heart stopped sending blood to that branch'), q('Tim đẩy máu vào động mạch chủ rồi máu tự chia ra. Tim không chọn được nhánh.', 'The heart pumps into the aorta and the blood then divides. It cannot pick a branch.')],
              [q('Thành mạch mỏng đi nên lòng mạch khép lại', 'The wall became thin, so the artery closed'), q('Con xem lại hình: khi có bệnh, thành mạch thay đổi theo hướng nào?', 'Look at the picture again: how does the wall change in disease?')]
            ], q('Bình thường, máu đông giúp cầm máu ở vết đứt. Nhưng cục máu đông nằm trong động mạch thì chặn đường của máu.', 'Clotting normally stops bleeding from a cut. But a clot inside an artery stands in the way of the blood.')) },
          {
            type: 'chain',
            title: q('Đột quỵ: từng phút đều quý', 'Stroke: every minute counts'),
            items: [
              { svg: figStroke, alt: q('Não và mạch máu nuôi não. Một nhánh bị tắc, vùng não phía sau chỗ tắc chuyển màu xám.', 'The brain and its arteries. One branch is blocked and the area beyond the block has turned grey.'), text: q('Mạch máu não bị tắc hoặc bị vỡ. Phần não phía sau thiếu oxygen và bắt đầu chết. Đó là đột quỵ.', 'A brain artery is blocked or bursts. The part of the brain beyond it lacks oxygen and starts to die. This is a stroke.') },
              { svg: figSigns, alt: altSigns, text: q('Dấu hiệu tới đột ngột. Nhờ người đó cười, giơ hai tay, nói một câu: miệng méo, một tay rơi, nói ngọng.', 'Signs come suddenly. Ask the person to smile, raise both arms and speak: droopy mouth, one arm falling, slurred speech.') },
              { svg: figCall, alt: q('Điện thoại hiện số 115 và một chiếc đồng hồ.', 'A phone showing 115, and a clock.'), text: q('Chỉ cần một dấu hiệu là gọi 115 và gọi người lớn. Ghi lại giờ. Để người bệnh nằm nghỉ, đừng để ngã.', 'One sign is enough: call 115 and an adult. Write down the time. Let the person lie down and keep them from falling.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Nghi đột quỵ thì không cho ăn, uống, dùng thuốc hay chích máu đầu ngón tay. Người bệnh dễ bị sặc, còn ta thì mất thời gian.', 'If you suspect a stroke, give no food, drink or medicine and do not prick fingers. The person may choke, and time is lost.') },
          { type: 'callout', kind: 'real', text: q('Người lớn nên ăn dưới 5 g muối mỗi ngày, tính cả muối trong nước mắm, bột canh. Người Việt Nam đang ăn trung bình 8,1 g.', 'Adults should eat under 5 g of salt a day, counting the salt in fish sauce and seasoning. People in Vietnam eat 8.1 g on average.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: tim co ứng với số trên, tim nghỉ ứng với số dưới, động mạch bị xơ vữa, khuôn mặt méo miệng cần gọi 115.', 'Four boxes: squeezing heart for the top number, resting heart for the bottom number, an artery with plaque, a droopy face that means call 115.') },
        keyPoints: [
          { svg: figBeat, alt: altBeat, text: q('Số trên: áp suất máu khi tim co.', 'Top number: blood pressure when the heart squeezes.') },
          { svg: figRest, alt: altRest, text: q('Số dưới: áp suất máu khi tim nghỉ.', 'Bottom number: blood pressure when the heart rests.') },
          { svg: figLimit, alt: altLimit, text: q('Người lớn: từ 140 hoặc từ 90 là vùng cao.', 'Adults: 140 or more, or 90 or more, is high.') },
          { svg: figPlaque, alt: altPlaque, text: q('Xơ vữa: mảng bám làm động mạch cứng và hẹp.', 'Atherosclerosis: plaques make arteries stiff and narrow.') },
          { svg: figSigns, alt: altSigns, text: q('Méo miệng, yếu một tay, nói ngọng đột ngột: gọi 115.', 'Sudden droopy face, weak arm or slurred speech: call 115.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Con đã biết đường đi của máu qua tim, động mạch và tĩnh mạch. Ở đây con đo xem máu ép vào thành động mạch mạnh cỡ nào.', 'You know the path of blood through the heart, arteries and veins. Here you measure how hard it presses on the artery wall.') },
          { lesson: 'p8-fluid-pressure', note: q('Máu cũng là chất lỏng. Điều con học về áp suất trong nước giúp con hiểu vì sao phải đo đúng tư thế.', 'Blood is a liquid too. What you learned about pressure in water helps explain why posture matters when measuring.') }
        ]
      },
      practice: {
        questions: [
          mc('b8bp-p1', 'connect',
            q('Con nhớ lại bài áp suất chất lỏng. Chú Hải để tay buông thõng cạnh ghế như hình. So với khi đặt tay trên bàn, băng quấn ngang tim, số đo sẽ thế nào?', 'Think back to pressure in liquids. Hai lets his arm hang beside the chair, as shown. Compared with resting it on the table, cuff level with the heart, what will the reading be?'), [
              [q('Thấp hơn, vì máu chảy xuống tay dễ hơn', 'Lower, as blood runs down the arm easily'), q('Chảy xuống dễ thì máu dồn ép vào chỗ thấp nhiều hơn hay ít hơn?', 'If blood runs down easily, does it press more or less at the low point?')],
              [q('Như nhau, vì tim vẫn đẩy với lực như cũ', 'The same, as the heart pushes just as hard'), q('Lực của tim không đổi thật. Nhưng trong một bình nước, chỗ thấp và chỗ cao có áp suất bằng nhau không?', 'The heart does push the same. But in a tank of water, is the pressure equal at low and high points?')],
              [q('Thấp hơn, vì tay buông thì mạch máu giãn', 'Lower, as arteries relax in a hanging arm'), q('Con để ý xem trong hình cái gì đã đổi: độ cao của băng quấn so với tim.', 'Notice what has changed in the picture: the height of the cuff compared with the heart.')],
              [q('Cao hơn, vì có thêm sức ép của cột máu', 'Higher, as a column of blood adds pressure'), q('Băng quấn nằm thấp hơn tim, giống một điểm nằm sâu hơn trong bình nước.', 'The cuff is below the heart, like a deeper point in a tank of water.'), true]
            ], q('Một nghiên cứu năm 2024 trên 133 người lớn thấy tay buông thõng làm số trên cao thêm gần 7 mmHg. Chỉ sai tư thế cũng đủ làm một người khoẻ bị tưởng là có bệnh.', 'A 2024 study of 133 adults found that a hanging arm raised the top number by nearly 7 mmHg. Posture alone can make a healthy person look ill.'),
            { svg: figHang, alt: q('Chú Hải ngồi, tay buông thõng cạnh ghế. Vạch đỏ đánh dấu chỗ tim, băng quấn ở phía dưới vạch.', 'Hai sits with his arm hanging beside the chair. A red line marks the heart; the cuff is below it.') }),
          mc('b8bp-p2', 'find-error',
            q('Trạm y tế đo cho bác Lan vào hai ngày khác nhau, lần nào cũng được 132/94. Bác nói: “Chưa tới 140, vậy là ổn.” Bác nhầm ở đâu?', 'The health station checks Lan on two different days and gets 132/94 each time. “Not yet 140, so I am fine,” says Lan. What is the mistake?'), [
              [q('Bác lấy nhầm mốc, vì số trên từ 130 là phải nhập viện', 'The limit is wrong: from 130 one must go to hospital'), q('Con xem lại mốc của số trên trong bài. Và vào vùng cao có đồng nghĩa với nhập viện không?', 'Check the limit for the top number again. And does the high zone mean going to hospital?')],
              [q('Bác mới xem một số, còn bỏ qua số dưới', 'Only one number was read; the bottom one was ignored'), q('Số dưới là 94, đã qua mốc 90. Chỉ cần một trong hai số là đủ.', 'The bottom number is 94, past the limit of 90. One of the two is enough.'), true],
              [q('Bác phải lấy số trên trừ số dưới rồi mới so với mốc', 'The two numbers must be subtracted before comparing'), q('Mỗi số có một mốc riêng của nó, không cần phép trừ nào.', 'Each number has its own limit. No subtraction is needed.')],
              [q('Bác nên đo lúc vừa đi bộ về thì số mới chính xác', 'The check should come right after a walk to be exact'), q('Vừa vận động xong thì tim còn đập mạnh. Số lúc ấy có nói đúng huyết áp ngày thường không?', 'Right after exercise the heart still pumps hard. Would that show everyday blood pressure?')]
            ], q('Cả hai ngày số dưới đều ở vùng cao, nên bác Lan cần đi khám. Bác sĩ mới là người kết luận.', 'The bottom number was in the high zone on both days, so Lan should see a doctor. The doctor decides what it means.')),
          {
            id: 'b8bp-p3', type: 'numeric', kind: 'compute',
            prompt: q('Ông Năm đo ở nhà và ghi số trên vào sổ như hình. Bác sĩ dặn bỏ số của ngày đầu, rồi lấy trung bình các ngày còn lại. Trung bình là bao nhiêu mmHg?', 'Nam measures at home and writes the top number in a log, as shown. The doctor says to drop the first day and average the other days. What is the average in mmHg?'),
            figure: { svg: figLog, alt: q('Sổ đo năm ngày, số trên lần lượt là 152, 138, 133, 136, 141.', 'A five-day log; the top numbers are 152, 138, 133, 136, 141.') },
            answer: 137, tolerance: 0.001, unit: q('mmHg', 'mmHg'),
            wrongFeedback: q('Con gạch ngày 1 đi, rồi đếm xem còn mấy ngày. Đó là số con phải chia.', 'Cross out day 1 and count the days left. That is what you divide by.'),
            explain: q('(138 + 133 + 136 + 141) : 4 = 137 mmHg. Hướng dẫn đo ở nhà cũng khuyên bỏ số của ngày đầu. Mốc khi đo ở nhà cũng thấp hơn ở phòng khám một chút, nên ông mang sổ cho bác sĩ đọc.', '(138 + 133 + 136 + 141) : 4 = 137 mmHg. Guidance for home checks also says to drop the first day. Limits for home readings are also slightly lower than at a clinic, so the doctor should read the log.')
          },
          mc('b8bp-p4', 'real-world',
            q('Bốn người lớn kể bốn chuyện. Con cần gọi 115 ngay cho ai?', 'Four adults have four stories. For whom should you call 115 at once?'), [
              [q('Cô Tư mỏi cả hai vai sau một buổi gánh lúa ngoài đồng', 'Tu has two aching shoulders after a day of carrying rice'), q('Cả hai bên cùng mỏi, và có lí do rõ ràng là làm việc nặng.', 'Both sides ache, and heavy work is a clear reason.')],
              [q('Ông Bảy thấy mắt mờ dần, mỗi năm một ít, đã ba năm nay', 'Bay’s sight has faded little by little for three years'), q('Mờ dần nhiều năm thì cần hẹn khám mắt. Con so với tốc độ của các dấu hiệu đột quỵ.', 'Slow fading over years calls for an eye check. Compare its speed with the signs of a stroke.')],
              [q('Dì Sáu đang nói bỗng dính chữ, tay phải rơi đôi đũa', 'Sau suddenly slurs her words and drops her chopsticks'), q('Tới đột ngột, nói khó, lại yếu một bên tay.', 'It is sudden, with slurred speech and one weak hand.'), true],
              [q('Chú Ba tê hai chân vì ngồi xếp bằng, đứng lên thì hết', 'Ba’s legs went numb from sitting cross-legged, now fine'), q('Hai chân cùng tê vì ngồi lâu một kiểu, đổi tư thế là hết.', 'Both legs went numb from one long position, and moving cured it.')]
            ], q('Còn vài dấu hiệu nữa cũng phải gọi 115 nếu tới đột ngột: mất thăng bằng, nhìn mờ, đau đầu dữ dội. Không chắc thì cứ gọi.', 'A few more signs also mean 115 when sudden: loss of balance, blurred sight, a terrible headache. If unsure, call.')),
          mc('b8bp-p5', 'find-error',
            q('22 giờ, bà chào cả nhà rồi đi ngủ, vẫn khoẻ. 6 giờ sáng bà dậy, miệng méo, tay trái yếu. Chị Mai gọi 115, nói: “Bà bắt đầu bị lúc 6 giờ.” Chị nhầm ở đâu?', 'At 22:00 Grandma says good night, feeling well. At 6:00 she wakes with a droopy mouth and a weak left arm. Mai calls 115: “It started at 6:00.” What is her mistake?'), [
              [q('Bà có thể đã bị trong đêm, bất cứ lúc nào sau 22 giờ', 'It may have begun in the night, any time after 22:00'), q('6 giờ chỉ là lúc cả nhà nhìn thấy dấu hiệu.', '6:00 is only when the family saw the signs.'), true],
              [q('Chị phải đo huyết áp cho bà trước rồi mới được gọi', 'She must check Grandma’s blood pressure before calling'), q('Một dấu hiệu đột ngột đã đủ để gọi. Tìm máy, quấn băng thì mất thêm mấy phút?', 'One sudden sign is enough to call. How many minutes would the machine take?')],
              [q('Chị nên chờ tới trưa xem bà có đỡ hơn không đã', 'She should wait until noon to see if Grandma improves'), q('Trong lúc chờ, phần não thiếu oxygen sẽ ra sao?', 'While waiting, what happens to the part of the brain without oxygen?')],
              [q('Chị phải nói giờ gọi điện, không cần nói giờ nào khác', 'She must give only the time of the phone call'), q('Tổng đài tự biết giờ gọi. Họ cần chị kể điều mà chỉ người nhà mới biết.', 'The operator knows the time of the call. They need what only the family knows.')]
            ], q('Bác sĩ chọn cách chữa dựa vào lần cuối người bệnh còn bình thường. Con báo cả hai: 22 giờ bà còn khoẻ, 6 giờ thấy bà méo miệng.', 'Doctors choose the treatment by the last time the person was well. Report both: well at 22:00, droopy mouth seen at 6:00.')),
          mc('b8bp-p6', 'what-if',
            q('Bác Tâm uống thuốc huyết áp theo đơn được ba tháng, nay đo được 126/80. Bác tưởng đã khỏi. Nếu bác tự bỏ thuốc thì điều gì dễ xảy ra nhất?', 'Tam has taken prescribed blood pressure medicine for three months and now reads 126/80. Tam thinks it is cured. If Tam stops the medicine alone, what most likely happens?'), [
              [q('Huyết áp đứng yên ở 126/80, vì mạch máu đã quen', 'It stays at 126/80, as the arteries are used to it'), q('Con thử hỏi: số 126/80 có được là nhờ cái gì đang làm việc mỗi ngày?', 'Ask yourself: what works every day to give that 126/80?')],
              [q('Huyết áp tụt thấp hẳn, vì không còn thuốc đẩy lên', 'It falls very low, as no medicine pushes it up'), q('Thuốc này kéo huyết áp về phía nào, lên hay xuống?', 'Which way does this medicine move blood pressure, up or down?')],
              [q('Bác nhức đầu ngay hôm sau nên kịp uống thuốc lại', 'A headache comes the next day, a timely reminder'), q('Con nhớ lại chuyện ở đầu bài: bao nhiêu người bị mà không hề thấy gì?', 'Remember the start of the lesson: how many people have it and feel nothing?')],
              [q('Huyết áp dần cao trở lại mà bác không thấy gì lạ', 'It slowly rises again and Tam notices nothing'), q('Thuốc giữ số đo ở mức tốt, chứ chưa làm hết nguyên nhân.', 'The medicine holds the reading down. It has not removed the cause.'), true]
            ], q('Muốn giảm hay ngừng thuốc, bác Tâm phải hỏi bác sĩ. Con chỉ cần nhắc bác mang sổ đo đi khám đúng hẹn.', 'To cut down or stop, Tam must ask the doctor. All you need to do is remind Tam to take the log to the next visit.'))
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để kiểm tra một kết quả lạ, bớt muối cho cả nhà và xử trí khi có người bị đột quỵ.', 'Use what you have learned to check an odd result, cut the family’s salt and act when someone has a stroke.'),
        mission: q('Con làm một tấm thẻ dán cạnh điện thoại: cười, giơ hai tay, nói một câu, gọi 115, kèm địa chỉ nhà. Cả nhà cùng tập một lần. Nhà có máy đo thì con giúp người lớn ngồi đúng tư thế, và giữ kín số đo của họ.', 'Make a card to stick by the phone: smile, raise both arms, say a sentence, call 115, plus your address. Practise once with the family. If there is a monitor at home, help an adult sit correctly, and keep their numbers private.'),
        questions: [
          mc('b8bp-a1', 'real-world',
            q('Ở phòng khám, cô Vân đo ba lần đều quanh 148/92. Ở nhà, cô đo đúng cách cả tuần, lần nào cũng quanh 124/78. Muốn biết do máy ở nhà sai hay do cô hồi hộp, nên làm gì?', 'At the clinic, Van gets about 148/92 three times. At home, measured correctly all week, it is about 124/78. To find out whether the home machine is wrong or she is nervous, what should she do?'), [
              [q('Mua thêm một máy đắt tiền hơn rồi chỉ tin máy mới', 'Buy a more expensive machine and trust only that one'), q('Máy mới cho số khác thì cô lại có hai máy cãi nhau. So với cái gì mới biết máy nào đúng?', 'If the new one differs, two machines disagree. What would show which is right?')],
              [q('Mang máy ở nhà tới phòng khám, đo thử cả hai máy', 'Take the home machine to the clinic and try both there'), q('Cùng người, cùng chỗ, cùng lúc: chỉ còn khác nhau ở cái máy.', 'Same person, same place, same time: only the machine differs.'), true],
              [q('Cộng số ở nhà với số ở phòng khám rồi chia đôi', 'Add the home and clinic numbers and divide by two'), q('Nếu một trong hai số bị sai thì số chia đôi có đúng không?', 'If one of the two is wrong, is the average right?')],
              [q('Bỏ hết số ở nhà, vì chỉ có phòng khám mới đo đúng', 'Ignore the home numbers, as only clinics measure well'), q('Một người đang hồi hộp thì đo ở phòng khám có ra số ngày thường không?', 'If a person is nervous, does a clinic show their everyday number?')]
            ], q('Nếu hai máy cho số gần nhau thì nhiều khả năng cô hồi hộp khi gặp áo trắng. Chuyện này khá hay gặp. Cô đưa cả sổ đo cho bác sĩ để bác sĩ kết luận.', 'If the two machines agree, she is probably nervous at the clinic. This is quite common. She should show the log to the doctor, who will decide.')),
          mc('b8bp-a2', 'real-world',
            q('Hình cho biết lượng muối trong bữa tối của nhà Vy (số giả sử), món nào cũng ăn hết. Nhà Vy chỉ đổi một việc. Cách nào bớt được nhiều muối nhất?', 'The picture shows the salt in one dinner of Vy’s family (made-up numbers); every dish is finished. They will change just one thing. Which change cuts the most salt?'), [
              [q('Bỏ hẳn đĩa dưa muối, không dọn ra nữa', 'Leave out the plate of pickles altogether'), q('Bỏ hẳn nghe rất mạnh. Con tính xem đĩa dưa có bao nhiêu gam muối.', 'Leaving it out sounds big. Work out how many grams the pickles hold.')],
              [q('Nêm nồi canh bằng một nửa lượng muối', 'Season the soup with half the salt'), q('Con lấy số của món canh chia đôi, rồi so với các cách khác.', 'Halve the number for the soup, then compare with the other ways.')],
              [q('Rót một nửa chén nước mắm để chấm', 'Pour half the usual fish sauce dip'), q('Bớt được 8 : 2 = 4 g, nhiều nhất trong bốn cách.', 'That saves 8 : 2 = 4 g, the most of the four.'), true],
              [q('Kho cá với một nửa lượng muối', 'Braise the fish with half the salt'), q('Con lấy số của món cá kho chia đôi, rồi so với các cách khác.', 'Halve the number for the fish, then compare with the other ways.')]
            ], q('Các cách kia bớt được 3 g, 2 g và 2,5 g. Ở Việt Nam, phần lớn muối đến từ nước mắm, bột canh, hạt nêm thêm vào lúc nấu và lúc ăn. Ăn nhạt dần từng chút thì cả nhà dễ quen hơn.', 'The other ways save 3 g, 2 g and 2.5 g. In Vietnam most salt comes from fish sauce and seasoning added while cooking and eating. Cutting it little by little is easier to get used to.'),
            { svg: figSalt, alt: q('Lượng muối: canh 4 g, cá kho 5 g, nước mắm chấm 8 g, dưa muối 3 g.', 'Salt: soup 4 g, braised fish 5 g, fish sauce dip 8 g, pickles 3 g.') }),
          {
            id: 'b8bp-a3', type: 'open', kind: 'explain',
            prompt: q('18 giờ 20, ông đang ăn cơm thì rơi bát, tay phải không nhấc lên được. Bác hàng xóm bảo: “Chích máu đầu ngón tay, cho ông uống nước đường, nằm nghỉ là khỏi.” Con làm gì và nói với bác thế nào?', 'At 18:20 Grandpa drops his bowl at dinner and cannot lift his right arm. A neighbour says, “Prick his fingertips, give him sugar water and let him rest.” What do you do, and what do you tell the neighbour?'),
            points: [
              q('Gọi 115 và người lớn ngay, báo giờ 18 giờ 20, nói rõ ông yếu tay phải đột ngột.', 'Call 115 and an adult at once, give the time 18:20 and say his right arm went weak suddenly.'),
              q('Chỗ hỏng nằm ở mạch máu trong não. Máu ở đầu ngón tay không liên quan.', 'The trouble is in a brain artery. Blood in the fingertips has nothing to do with it.'),
              q('Không cho uống vì ông có thể nuốt khó và bị sặc. Giữ ông nằm yên, có người bên cạnh.', 'Give nothing to drink: swallowing may be hard and he could choke. Keep him lying still with someone beside him.')
            ],
            model: q('Con gọi 115: “Từ 18 giờ 20, tay phải ông cháu không nhấc lên được”, rồi đọc địa chỉ. Con nói: “Cháu cảm ơn bác. Ông cháu có thể bị đột quỵ, hỏng mạch máu trong não, chích ngón tay không chữa được. Ông uống nước dễ bị sặc. Bác giúp cháu đỡ ông nằm và ra đón xe cấp cứu ạ.”', 'I call 115: “Since 18:20 my grandpa cannot lift his right arm,” and give our address. I say: “Thank you. Grandpa may be having a stroke, damage to an artery in the brain. Pricking fingers cannot fix that, and he could choke on a drink. Please help me lay him down and look out for the ambulance.”'),
            explain: q('Bác hàng xóm có ý tốt, nên con cảm ơn rồi nhờ bác một việc có ích. Nếu ông gọi không đáp và không thở bình thường, con làm theo lời nhân viên 115.', 'The neighbour means well, so say thank you and give them something useful to do. If Grandpa does not respond and does not breathe normally, follow what the 115 operator says.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8bp-r1', front: q('Hai số huyết áp cho biết gì?', 'What do the two blood pressure numbers tell you?'), back: q('Số trên (tâm thu): áp suất máu khi tim co. Số dưới (tâm trương): áp suất máu khi tim nghỉ. Đơn vị là mmHg.', 'Top (systolic): blood pressure when the heart squeezes. Bottom (diastolic): blood pressure when it rests. The unit is mmHg.') },
          { id: 'b8bp-r2', front: q('Ngồi đo huyết áp thế nào cho đúng?', 'How should you sit for a blood pressure check?'), back: q('Nghỉ 5 phút, tựa lưng, chân chạm sàn, tay trên bàn, băng quấn ở bắp tay ngang tim, không nói chuyện. Đo hai lần.', 'Rest 5 minutes, back supported, feet flat, arm on a table, cuff on the upper arm level with the heart, no talking. Measure twice.') },
          { id: 'b8bp-r3', front: q('Ở phòng khám, số nào của người lớn là vùng cao?', 'At a clinic, which numbers are high for an adult?'), back: q('Số trên từ 140 hoặc số dưới từ 90 mmHg. Phải đo lại ngày khác, bác sĩ mới kết luận. Trẻ em không dùng mốc này.', 'Top number 140 or more, or bottom number 90 or more. It must be repeated on another day and judged by a doctor. Not for children.') },
          { id: 'b8bp-r4', front: q('Xơ vữa động mạch là gì?', 'What is atherosclerosis?'), back: q('Mỡ và các chất khác bám thành mảng trên thành động mạch, làm mạch cứng và hẹp. Mảng nứt có thể sinh cục máu đông.', 'Fat and other substances form plaques on the artery wall, making it stiff and narrow. A cracked plaque can cause a clot.') },
          { id: 'b8bp-r5', front: q('Thấy dấu hiệu đột quỵ thì làm gì?', 'What do you do at the signs of a stroke?'), back: q('Miệng méo, một tay yếu, nói ngọng đột ngột: gọi 115, báo giờ cuối cùng còn bình thường. Không cho ăn, uống, dùng thuốc, không chích máu.', 'Sudden droopy mouth, one weak arm, slurred speech: call 115 and give the last time the person was well. No food, drink, medicine or pricking.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
