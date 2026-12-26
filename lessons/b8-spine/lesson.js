/* Lesson: b8-spine — Xương đặc dần rồi xốp đi (loãng xương), cong vẹo cột sống, cặp sách và cách đọc bằng chứng (KHTN 8, Bài 31). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * XƯƠNG
 * - Xương luôn bị lấy đi và đắp lại; đặc nhất vào khoảng 25–30 tuổi; từ khoảng 40 tuổi giảm chậm; tuổi lớn nhanh là lúc đắp nhiều nhất; phụ nữ mất xương nhanh
 *   trong khoảng 10 năm sau mãn kinh; đi, chạy, đá bóng, bóng rổ giúp xương: AAOS OrthoInfo, Healthy Bones at Every Age, https://www.orthoinfo.org/en/staying-healthy/healthy-bones-at-every-age/ .
 * - Loãng xương không gây triệu chứng lúc đầu, estrogen giảm khi mãn kinh, nằm lâu vì bệnh cũng mất xương, đo mật độ xương (DEXA): MedlinePlus, NIH (2025-01-28), https://medlineplus.gov/ency/article/000360.htm .
 *   "Silent disease": MedlinePlus (2025-09-30), https://medlineplus.gov/osteoporosis.html . Hay phát hiện khi gãy xương vì ngã nhẹ: NHS (2026-10-29), https://www.nhs.uk/conditions/osteoporosis/ .
 * - Phi hành gia mất 1–1,5% mật độ xương mỗi tháng vì xương hông, cột sống không phải đỡ cơ thể: NASA (2025-05-16), https://www.nasa.gov/reference/risk-of-spaceflight-induced-bone-changes/ .
 * - Bơi, đạp xe ít tác động lên xương; tập thêm bật nhảy 9 tháng thì xương chân tăng nhiều hơn: Vlachopoulos D. và cộng sự, Arch Osteoporos 13 (2018) 128,
 *   https://doi.org/10.1007/s11657-018-0543-4 (PubMed 30446875, tóm tắt).
 * - 5–17 tuổi: vận động làm khoẻ cơ và xương ít nhất 3 ngày mỗi tuần: hướng dẫn của WHO 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/ .
 * - Món giàu calcium, vitamin D giúp hấp thu, không tự ý uống viên: Sức khỏe & Đời sống, báo của Bộ Y tế (2025-09-03),
 *   https://suckhoedoisong.vn/bo-sung-thuc-pham-giau-canxi-cho-tre-day-thi-can-ghi-nho-4-luu-y-nay-169250901111038975.htm .
 * CỘT SỐNG
 * - Khoảng 8 trên 10 ca không rõ nguyên nhân, không phòng được, không do tư thế xấu; vẫn nên vận động: NHS (2023-04-12), https://www.nhs.uk/conditions/scoliosis/ .
 * - Đeo cặp nặng, tư thế xấu không gây vẹo cột sống: Scoliosis Research Society, https://www.srs.org/Patients/Conditions/Scoliosis ; đai để đường cong khỏi tăng thêm,
 *   không phải để chữa khỏi: https://www.srs.org/Patients/Diagnosis-And-Treatment/Living-with-Scoliosis .
 * - Dấu hiệu, có thể tăng nhanh khi lớn nhanh, khám lại sau mỗi 6–12 tháng, có yếu tố gia đình, nhân viên y tế cho cúi người để xem: AAOS OrthoInfo,
 *   https://www.orthoinfo.org/en/diseases--conditions/idiopathic-scoliosis-in-children-and-adolescents/ . Ba đoạn cong tự nhiên: https://www.orthoinfo.org/en/diseases--conditions/spine-basics/ .
 * - Đường cong tạm thời mất đi khi đổi tư thế, không có xoay đốt sống: Spine-health, https://www.spine-health.com/conditions/scoliosis/types-scoliosis .
 * - Cặp: đeo hai quai, thắt dây cho sát lưng, đồ nặng để thấp và vào giữa, đừng bỏ qua cơn đau lưng ở trẻ: AAOS OrthoInfo, https://www.orthoinfo.org/en/staying-healthy/backpack-safety/ .
 * - Tổng quan 69 nghiên cứu: chưa có bằng chứng thuyết phục là cặp làm tăng đau lưng: Yamato T.P. và cộng sự, Br J Sports Med 52 (2018) 1241,
 *   https://doi.org/10.1136/bjsports-2017-098927 (PubMed 29720469, tóm tắt). Cặp không làm tăng khả năng bị vẹo: Ghanem I., Rizkallah M., Curr Opin Pediatr 31 (2019) 48,
 *   https://doi.org/10.1097/MOP.0000000000000705 (PubMed 30461512, tóm tắt).
 * - Đau lưng kèm tê, yếu hai chân hoặc sau tai nạn nặng thì đi cấp cứu: NHS (2026-03-05), https://www.nhs.uk/conditions/back-pain/ .
 * KHÁC SÁCH: sách học và báo Sức khỏe & Đời sống (2026-05-23, https://suckhoedoisong.vn/veo-cot-song-o-tre-gay-he-luy-gi-1692605191610466.htm) kể tư thế sai, mang nặng trong các yếu tố
 *   liên quan; một tổng quan phạm vi (https://doi.org/10.1515/ijamh-2023-0166) cũng vậy. NHS, SRS, AAOS nói không phải nguyên nhân. Không câu hỏi nào bắt con chọn giữa hai bên.
 * Hình vẽ để hiểu, không theo tỉ lệ thật. Số trong câu về Lâm và Tài, số trong trò Đọc nghiên cứu là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', BONE = '#fde9c8', EDGE = '#92400e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx, more) { return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }

  /* Bone seen from inside: walls of thickness w around the holes of a grid; thin = porous. */
  function sample(x, y, size, w) {
    var s = '<rect class="bone" data-w="' + w + '" x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" rx="10" fill="' + BONE + '" stroke="' + EDGE + '" stroke-width="3"/>', c = size / 4;
    for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) s += '<rect x="' + n1(x + i * c + w / 2) + '" y="' + n1(y + j * c + w / 2) + '" width="' + n1(c - w) + '" height="' + n1(c - w) + '" rx="' + n1((c - w) / 3) + '" fill="#7c2d12"/>';
    return s;
  }
  /* 24 vertebrae. off(t): sideways place for t from 0 (neck) to 1 (hips); each one is turned along the line. */
  function spine(cx, y0, h, off, fill, cls) {
    var s = '<g class="' + (cls || 'spine') + '">', N = 24, step = h / (N - 1);
    for (var i = 0; i < N; i++) {
      var t = i / (N - 1), x = cx + off(t), w = 13 + 11 * t, a = -Math.atan2(off(t + 0.01) - off(t - 0.01), 0.02 * h) * 180 / Math.PI;
      s += '<rect class="vert" x="' + n1(x - w / 2) + '" y="' + n1(y0 + i * step - step * 0.38) + '" width="' + n1(w) + '" height="' + n1(step * 0.76) + '" rx="1.5" fill="' + (fill || BONE) + '" stroke="' + EDGE + '" stroke-width="1.5" transform="rotate(' + n1(a) + ' ' + n1(x) + ' ' + n1(y0 + i * step) + ')"/>';
    }
    return s + '</g>';
  }
  function straight() { return 0; }
  function bend(a) { return function (t) { return a * Math.sin(2 * Math.PI * t); }; }
  function threeCurves(a) { return function (t) { return -a * Math.sin(3 * Math.PI * t); }; }

  /* A pupil from the side, facing left; lean in degrees; bag: depth of the bag (0 = none). Origin = the hips. */
  function kid(x, y, lean, bag, more) {
    return '<g transform="translate(' + x + ' ' + y + ')">' + path('M-3,0 L-12,66 h-14 M5,0 L12,66 h-14', '#1e3a8a', 11) +
      '<g transform="rotate(' + -lean + ')">' + (bag ? '<rect class="bag" x="13" y="-72" width="' + bag + '" height="62" rx="9" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' : '') +
      '<rect x="-14" y="-76" width="28" height="80" rx="13" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/>' + (bag ? path('M12,-66 Q-20,-62 -9,-30 L12,-22', '#92400e', 5) : path('M0,-60 L-8,-22', '#fdba74', 8)) +
      dot(-3, -98, 20, '#fed7aa') + '<path d="M-20,-106 A20,20 0 0 1 16,-92 L8,-108 Z" fill="#1e293b"/><circle cx="-14" cy="-98" r="2.6" fill="' + INK + '"/>' + (more || '') + '</g></g>';
  }
  /* Head and shoulders from the back; tilt lifts one shoulder. */
  function back(cx, y, tilt, inner) {
    return path('M' + (cx - 46) + ',' + (y + 132) + ' V' + (y + 34 + tilt) + ' Q' + (cx - 44) + ',' + (y + 14 + tilt) + ' ' + (cx - 14) + ',' + (y + 8) + ' M' + (cx + 46) + ',' + (y + 132) + ' V' + (y + 34 - tilt) + ' Q' + (cx + 44) + ',' + (y + 14 - tilt) + ' ' + (cx + 14) + ',' + (y + 8), LINE, 3) + dot(cx, y - 14, 20, '#1e293b') + inner;
  }

  var figHook = card(kid(150, 142, 12, 46) + path('M40,212 H262', '#94a3b8', 4) + dot(318, 70, 34, '#fef9c3', '#a16207') + same(318, 78, '?', '#854d0e') + lab(318, 146, 'cặp nặng', 'heavy bag', EDGE), 232);
  /* Old bone goes out on the left, new bone comes in on the right. */
  function chips(x, y, n, fill) { var s = ''; for (var i = 0; i < n; i++) s += box(x + 24 * (i % 3), y + 20 * Math.floor(i / 3), 18, 13, fill, EDGE, 3); return s; }
  var figSwap = card('<path d="M70,96 H150 Q166,132 190,96 H330 V166 H70 Z" fill="' + BONE + '" stroke="' + EDGE + '" stroke-width="3"/>' + box(244, 98, 60, 22, '#86efac', GREEN, 3) + chips(60, 26, 5, '#fecaca') + path('M168,104 Q160,66 142,52', RED, 4) + '<path d="M136,46 L150,48 L142,60 Z" fill="' + RED + '"/>' + chips(290, 26, 5, '#bbf7d0') + path('M286,52 Q274,62 274,76', GREEN, 4) + '<path d="M274,90 L267,76 H281 Z" fill="' + GREEN + '"/>' +
    lab(104, 198, 'lấy đi chỗ cũ', 'old bone out', RED) + lab(296, 198, 'đắp chỗ mới', 'new bone in', GREEN), 236);
  /* Amount of bone (0–100) at each age: up to about 27, level to 40, then slowly down. */
  function amount(a) { return a < 27 ? 20 + 80 * Math.sin(Math.PI / 2 * a / 27) : a < 40 ? 100 : 100 - 0.8 * (a - 40); }
  function ageLine(f, from, to, x, y) { var p = []; for (var a = from; a <= to; a += 1) p.push(n1(x(a)) + ',' + n1(y(f(a)))); return p.join(' '); }
  function lx(a) { return 46 + 4.1 * a; } function ly(v) { return 170 - 1.25 * v; }
  function life(extra) { return path('M46,24 V170 H384', LINE, 3) + '<polyline class="life" points="' + ageLine(amount, 0, 80, lx, ly) + '" fill="none" stroke="' + BLUE + '" stroke-width="5"/>' + extra; }
  var figLife = card(life(path('M' + lx(14) + ',170 V' + n1(ly(amount(14))), GREEN, 3, ' stroke-dasharray="5 7"') + dot(lx(14), ly(amount(14)), 7, GREEN) + [14, 27, 40, 80].map(function (a) { return path('M' + n1(lx(a)) + ',170 v7', LINE, 3) + same(n1(lx(a)) - (a === 80 ? 6 : 0), 200, String(a)); }).join('') + lab(196, 232, 'tuổi', 'age') + lab(216, 128, 'lượng xương', 'amount of bone', BLUE)), 262);
  var figPorous = card(sample(48, 22, 120, 14) + sample(232, 22, 120, 5) + lab(108, 172, 'xương đặc', 'dense bone') + lab(292, 172, 'loãng xương', 'osteoporosis', RED), 208);
  var figQuiet = card(dot(92, 74, 34, '#fed7aa') + '<path d="M58,70 A34,34 0 0 1 126,70 Q92,34 58,70 Z" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2.5"/>' + dot(80, 76, 3, INK, INK) + dot(104, 76, 3, INK, INK) + path('M80,90 Q92,100 104,90', INK, 3) + '<path d="M40,160 Q44,114 92,112 Q140,114 144,160 Z" fill="#c4b5fd" stroke="' + LINE + '" stroke-width="2.5"/>' + S.arrow(160, 86, 222, 86, '#64748b') + sample(240, 34, 112, 5) + lab(92, 194, 'không đau', 'no pain') + lab(296, 194, 'trong xương', 'inside bone'), 230);
  function leaf(x, y) { return '<path d="M' + x + ',' + y + ' q-26,-20 0,-50 q26,30 0,50 z" fill="#22c55e" stroke="#166534" stroke-width="2.5"/>' + path('M' + x + ',' + (y + 12) + ' v-46', '#166534', 2.5); }
  var figFood = card('<path d="M34,54 l8,-16 h28 l8,16 v66 h-44 z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + box(38, 74, 36, 24, '#93c5fd', BLUE, 3) +
    [44, 76, 108].map(function (y) { return '<path d="M126,' + y + ' q22,-15 44,0 l14,-9 v18 l-14,-9 q-22,15 -44,0 z" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2.5"/>'; }).join('') + box(222, 60, 62, 46, '#fef9c3', '#a16207', 5) + path('M222,83 h62 M253,60 v46', '#a16207', 2) + leaf(334, 110) + leaf(358, 114) +
    lab(56, 154, 'sữa', 'milk') + lab(154, 154, 'cá nhỏ', 'tiny fish') + lab(253, 154, 'đậu phụ', 'tofu') + lab(346, 154, 'rau', 'greens'), 190);
  var figLoad = card('<path d="M200,30 Q92,40 104,120 Q112,190 200,186 Q288,190 296,120 Q308,40 200,30" fill="none" stroke="#db2777" stroke-width="4"/>' + dot(200, 64, 17, '#fed7aa') + box(186, 82, 28, 46, '#86efac', LINE, 11) + path('M188,92 L112,112 M212,92 L288,112', '#fdba74', 8) + path('M194,130 L188,166 M206,130 L212,166', '#1e3a8a', 10) + path('M146,176 H254', '#94a3b8', 4) + S.arrow(166, 120, 166, 162, RED) + S.arrow(234, 120, 234, 162, RED) + lab(200, 220, 'chân đỡ cả người', 'legs carry the body', RED), 256);

  var figSide = card(kid(82, 142, 0, 0) + spine(196, 28, 176, threeCurves(13)) + path('M222,50 H250 M222,108 H250 M222,164 H250', LINE, 2) + lab(260, 57, 'cổ', 'neck', INK, 'start') + lab(260, 115, 'ngực', 'chest', INK, 'start') + lab(260, 171, 'thắt lưng', 'waist', INK, 'start') + path('M30,212 H130', '#94a3b8', 4), 226);
  var figCurve = card(back(104, 46, 0, spine(104, 58, 120, straight)) + back(296, 46, 7, spine(296, 58, 120, bend(13))) + lab(104, 214, 'thẳng', 'straight') + lab(296, 214, 'cong sang bên', 'curves sideways', RED), 250);
  var ten = ''; for (var k = 0; k < 10; k++) { var tx = 48 + 76 * (k % 5), ty = 18 + 84 * Math.floor(k / 5); ten += '<g class="' + (k < 8 ? 'unknown' : 'known') + '">' + box(tx - 27, ty, 54, 70, k < 8 ? '#fef9c3' : '#e2e8f0', k < 8 ? '#a16207' : '#64748b', 8) + '<g transform="translate(' + (tx - (k < 8 ? 15 : 0)) + ' ' + (ty + 10) + ') scale(0.42)">' + spine(0, 0, 118, bend(12)) + '</g>' + (k < 8 ? same(tx + 10, ty + 43, '?', '#854d0e') : '') + '</g>'; }
  var figTen = card(ten + lab(200, 218, 'ô vàng: chưa rõ vì sao', 'yellow: cause not known', '#854d0e'), 254);
  var figTired = card(kid(150, 142, 12, 46, dot(4, -72, 9, '#f87171', RED) + dot(8, -20, 9, '#f87171', RED)) + path('M40,212 H262', '#94a3b8', 4) + lab(318, 76, 'vai ê', 'sore', RED) + lab(318, 140, 'lưng mỏi', 'tired back', RED), 232);
  var figDoctor = card(path('M58,196 V130 M76,196 V130', '#1e3a8a', 11) + '<path d="M52,132 Q50,92 92,88 Q134,88 142,112 L132,124 Q100,108 84,134 Z" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/>' + dot(152, 130, 17, '#fed7aa') + '<path d="M138,140 A17,17 0 0 0 168,136 L156,132 Z" fill="#1e293b"/>' + path('M112,112 L118,156', '#fdba74', 8) + dot(28, 56, 17, '#fed7aa') + '<rect x="14" y="76" width="30" height="78" rx="11" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M20,154 V196 M36,154 V196', '#334155', 9) + path('M14,204 H190', '#94a3b8', 4) + S.arrow(196, 110, 240, 110, '#64748b') +
    box(258, 24, 110, 172, '#0f172a', '#475569', 8) + spine(313, 38, 144, bend(12), '#e2e8f0') + lab(100, 238, 'khám lưng', 'back check') + lab(313, 238, 'X-quang', 'X-ray', INK), 272);

  function cell(x, y, art, vi, en, fill) { return '<rect x="' + x + '" y="' + y + '" width="184" height="152" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 122, vi, en, fill); }
  var figSummary = card(cell(10, 10, '<g transform="translate(16 12) scale(0.45)">' + life('') + '</g>', 'đắp rồi giảm', 'up, then down', BLUE) + cell(206, 10, sample(220, 22, 74, 9) + sample(304, 22, 74, 3), 'đặc rồi xốp', 'dense to porous') +
    cell(10, 174, spine(66, 188, 82, straight, null, 'spine').replace(/stroke-width="1.5"/g, 'stroke-width="1"') + spine(136, 188, 82, bend(10)).replace(/stroke-width="1.5"/g, 'stroke-width="1"'), 'cong lệch', 'sideways', RED) + cell(206, 174, '<g transform="translate(298 240) scale(0.5)">' + kid(0, 0, 12, 46) + '</g>', 'vai lưng mỏi', 'tired back'), 338);

  /* p1: four lines of bone from age 20 to 80. */
  var LINES = {
    A: function (a) { return 90 - 0.3 * Math.max(0, a - 40); },
    B: function (a) { return a < 40 ? 90 : a < 50 ? 90 - 0.4 * (a - 40) : a < 60 ? 86 - 3 * (a - 50) : 56 - 0.5 * (a - 60); },
    C: function (a) { return a < 40 ? 60 : a < 50 ? 60 - 0.4 * (a - 40) : a < 60 ? 56 + 3 * (a - 50) : 86; },
    D: function (a) { return a < 30 ? 90 - 3.4 * (a - 20) : 56; }
  };
  var figFour = card(Object.keys(LINES).map(function (id, i) {
    var x = 12 + 194 * (i % 2), y = 12 + 164 * Math.floor(i / 2), px = function (a) { return x + 38 + 2.2 * (a - 20); }, py = function (v) { return y + 118 - v; };
    return '<rect x="' + x + '" y="' + y + '" width="182" height="154" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + path('M' + (x + 38) + ',' + (y + 16) + ' V' + (y + 118) + ' H' + (x + 174), LINE, 2.5) + same(x + 19, y + 30, id) + path('M' + n1(px(50)) + ',' + (y + 118) + ' v6', LINE, 2.5) + same(n1(px(50)), y + 145, '50') +
      '<polyline class="line" data-id="' + id + '" points="' + ageLine(LINES[id], 20, 80, px, py) + '" fill="none" stroke="' + BLUE + '" stroke-width="4.5"/>';
  }).join(''), 344);

  /* a2: the same three thick books, a raincoat and a pencil case, packed in four ways. The back is on the left. */
  var PACKS = { A: { top: 0, far: 0 }, B: { top: 1, far: 1 }, C: { low: 1, far: 0 }, D: { top: 1, far: 0 } };   // top/far: steps of the books; low: the bag hangs down
  function pack(id, i) {
    var x = 12 + 194 * (i % 2), y = 12 + 164 * Math.floor(i / 2), p = PACKS[id], bx = x + 74 + (p.low ? 9 : 0), by = y + 16 + (p.low ? 36 : 0), s = '<rect x="' + x + '" y="' + y + '" width="182" height="154" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="' + (x + 36) + '" y="' + (y + 12) + '" width="30" height="130" rx="13" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M' + (x + 64) + ',' + (y + 24) + ' Q' + (x + 26) + ',' + (y + 34) + ' ' + (x + 44) + ',' + (by + 60) + ' L' + bx + ',' + (by + 76), EDGE, 4);
    s += '<rect class="sack" data-id="' + id + '" x="' + bx + '" y="' + by + '" width="86" height="92" rx="9" fill="#fef3c7" stroke="' + EDGE + '" stroke-width="3"/>';
    for (var n = 0; n < 3; n++) s += '<rect class="book" x="' + (bx + 7 + (p.far ? 38 : 0) + 12 * n) + '" y="' + (by + (id === 'A' ? 7 : 41)) + '" width="10" height="44" rx="2" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.5"/>';
    var fx = bx + (p.far ? 7 : 46), fy = by + 45;
    s += '<rect x="' + (id === 'A' ? bx + 7 : fx) + '" y="' + (id === 'A' ? by + 57 : fy) + '" width="' + (id === 'A' ? 40 : 32) + '" height="' + (id === 'A' ? 28 : 40) + '" rx="8" fill="#86efac" stroke="#166534" stroke-width="2"/>';
    return s + same(x + 19, y + 30, id);
  }
  var figPacks = card(['A', 'B', 'C', 'D'].map(pack).join('') + box(24, 346, 16, 26, '#1d4ed8', '#1e3a8a', 3) + lab(50, 366, 'sách dày', 'thick books', BLUE, 'start') + box(204, 346, 26, 26, '#86efac', GREEN, 7) + lab(240, 366, 'áo mưa', 'raincoat', GREEN, 'start'), 398);

  var altSwap = q('Một mẩu xương. Bên trái, các mảnh cũ được lấy ra, để lại chỗ lõm. Bên phải, các mảnh mới được đắp vào.', 'A piece of bone. On the left, old bits are taken out and leave a dip. On the right, new bits are put in.');
  var altLife = q('Đường lượng xương theo tuổi: lên nhanh ở tuổi 14, cao nhất từ 27 tới 40 tuổi, rồi đi xuống từ từ.', 'The amount of bone by age: rising fast at 14, highest from 27 to 40, then going down slowly.');
  var altPorous = q('Hai mẩu xương cùng cỡ. Mẩu trái có vách dày. Mẩu phải có vách mỏng và nhiều khoảng trống lớn.', 'Two bone samples of the same size. The left one has thick walls. The right one has thin walls and large gaps.');
  var altCurve = q('Hai lưng nhìn từ phía sau. Bên trái cột sống thẳng. Bên phải cột sống cong hình chữ S, một vai cao hơn.', 'Two backs seen from behind. On the left the spine is straight. On the right it bends like an S and one shoulder is higher.');
  var altTired = q('Bạn nhỏ đeo cặp to, người chúi về trước. Vai và thắt lưng được tô đỏ.', 'A pupil with a big bag leans forward. The shoulder and the lower back are marked in red.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-spine',
    version: 1,
    minutes: 30,
    summary: q('Xương đặc lên rồi xốp đi thế nào, vẹo cột sống là gì, và bằng chứng nói gì về chiếc cặp nặng?', 'How do bones get denser and later more porous, what is a curved spine, and what does the evidence say about heavy bags?'),
    terms: [q('lượng xương', 'amount of bone (bone mass)'), q('loãng xương', 'osteoporosis'), q('đo mật độ xương', 'bone density scan'), q('đốt sống', 'vertebra'), q('vẹo cột sống', 'scoliosis'), q('bằng chứng', 'evidence')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'ANTV - Truyền hình Công an Nhân dân', verified: '2026-12-26', title: q('Bệnh loãng xương: Nguyên nhân, triệu chứng, chẩn đoán, phân loại', 'Osteoporosis: causes, signs and tests (Vietnamese)'), url: 'https://www.youtube.com/watch?v=XwYN46eQPnk' },
      { kind: 'video', lang: 'vi', source: 'BS TÔ VĂN QUỲNH - BV HỮU NGHỊ VIỆT ĐỨC', verified: '2026-12-26', title: q('Nhận biết sớm cong vẹo cột sống ở trẻ em', 'Spotting a curved spine early in children (Vietnamese)'), url: 'https://www.youtube.com/watch?v=A90hgWukSqw' },
      { kind: 'video', lang: 'en', source: 'Children\'s Hospital Colorado', verified: '2026-12-26', title: q('Vẹo cột sống là gì? (tiếng Anh)', 'What is scoliosis?'), url: 'https://www.youtube.com/watch?v=gQTyP9WQj_I' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng nào An cũng đeo chiếc cặp đầy sách đi bộ tới trường. Cô hàng xóm lắc đầu: “Đeo nặng thế này, mai mốt cong cột sống mất thôi!”', 'Every morning An walks to school with a bag full of books. A neighbour shakes her head: “With a load like that, your spine will end up curved!”'),
        prompt: q('Các nhà khoa học đã xem lại rất nhiều nghiên cứu về cặp sách. Con đoán họ thấy gì?', 'Scientists have looked back over many studies of school bags. What do you think they found?'),
        figure: { svg: figHook, alt: q('Bạn An đeo chiếc cặp to, nhìn từ bên cạnh. Có một dấu hỏi.', 'An with a big school bag, seen from the side. There is a question mark.') },
        options: [
          { text: q('Cặp càng nặng thì cột sống càng dễ cong mãi mãi', 'The heavier the bag, the more the spine stays curved') },
          { text: q('Chưa có bằng chứng chắc là cặp làm cong lưng', 'No good evidence that bags curve the spine') },
          { text: q('Cặp nặng tới đâu thì lưng cũng chẳng thấy mỏi', 'However heavy the bag, the back feels nothing') }
        ],
        answer: 1,
        reveal: q('Cặp nặng làm vai ê, lưng mỏi là có thật. Còn chuyện cặp làm cột sống cong lâu dài thì các nghiên cứu chưa tìm ra bằng chứng chắc. Vậy cột sống cong là vì sao, và xương khoẻ lên hay yếu đi nhờ đâu?', 'A heavy bag really can make shoulders sore and the back tired. But studies have not found good evidence that it curves the spine for good. So why do spines curve, and what makes bones stronger or weaker?')
      },
      explore: {
        intro: q('Trò thứ nhất: con đoán xương đặc lên hay xốp đi. Trò thứ hai: con đọc câu hỏi và một nghiên cứu tưởng tượng, rồi xem nó trả lời được không. Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Game one: guess whether bone gets denser or more porous. Game two: read a question and a made-up study, then decide whether the study answers it. Guess first; the result comes after. Only the first guess of each case counts.'),
        widget: 'b8-spine/bone-lab',
        tasks: [
          { id: 'b8sp-t1', auto: true, text: q('Mở Đắp và lấy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Build and remove. Get 4 cases right on the first guess.') },
          { id: 'b8sp-t2', auto: true, text: q('Mở Đọc nghiên cứu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read a study. Get 4 cases right on the first guess.') },
          { id: 'b8sp-t3', auto: false, text: q('Con nhấc cặp đi học của mình, đoán xem nặng mấy kg rồi đặt lên cân nhà để kiểm tra. Đoán xong và cân xong thì đánh dấu.', 'Lift your own school bag, guess its mass in kg, then check with a scale at home. Tick when you have guessed and weighed.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Xương được xây lại suốt đời', 'Bone is rebuilt all your life'),
            items: [
              { svg: figSwap, alt: altSwap, text: q('Xương là mô sống. Suốt đời, chỗ cũ bị lấy đi và chỗ mới được đắp vào.', 'Bone is living tissue. All your life, old bone is taken away and new bone is put in.') },
              { svg: figLife, alt: altLife, text: q('Tuổi đang lớn đắp nhiều hơn lấy. Xương đặc nhất vào khoảng 25 đến 30 tuổi, rồi giảm dần từ khoảng 40 tuổi.', 'Growing bodies build more than they remove. Bone is densest at about 25 to 30, then slowly declines from about 40.') },
              { svg: figLoad, alt: q('Một bạn nhảy dây. Hai mũi tên cho thấy sức nặng của người dồn xuống chân.', 'A child skipping with a rope. Two arrows show the weight of the body pressing down on the legs.'), text: q('Chạy, nhảy, đá bóng làm xương phải đỡ nặng nhiều lần. Xương được dùng như vậy sẽ chắc lên.', 'Running, jumping and football make bones take loads again and again. Bones used this way get stronger.') },
              { svg: figFood, alt: q('Bốn món: hộp sữa, cá nhỏ, đậu phụ và rau xanh.', 'Four foods: milk, tiny fish, tofu and green leaves.'), text: q('Calcium để đắp xương có trong sữa, cá nhỏ ăn cả xương, đậu phụ, rau xanh đậm. Vitamin D giúp ruột lấy calcium.', 'Calcium for bones is in milk, tiny fish eaten whole, tofu and dark greens. Vitamin D helps the gut take it in.') },
              { svg: figPorous, alt: altPorous, text: q('Mất nhiều xương quá thì bên trong xốp đi và yếu, dễ gãy. Đó là loãng xương.', 'When too much bone is lost, the inside becomes porous and weak and breaks easily. This is osteoporosis.') },
              { svg: figQuiet, alt: q('Bà cụ mỉm cười, trong khi mẩu xương của bà có vách mỏng.', 'An old woman smiles, while her bone sample has thin walls.'), text: q('Lúc đầu loãng xương không gây đau, nên nhiều người mắc bệnh mà không hay.', 'At first osteoporosis does not hurt, so many people have it without knowing.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Loãng xương là chuyện của người già, con chưa cần lo.” Thật ra tuổi con là lúc xương đắp nhanh nhất, để dành cho mấy chục năm sau.', '“Osteoporosis is for old people, not for me.” In fact, your age is when bone builds fastest, saving up for the decades ahead.') },
          { type: 'check', question: mc('b8sp-c1', 'explain',
            q('Phi hành gia trên trạm vũ trụ được ăn đủ chất. Vậy mà sau nhiều tháng, xương hông và cột sống của họ vẫn loãng đi. Lí do chính là gì?', 'Astronauts on a space station eat well. Yet after many months their hip and spine bones still lose density. What is the main reason?'), [
              [q('Trong trạm ít ánh sáng nên xương không lớn thêm', 'There is little light, so bones stop growing'), q('Thiếu nắng thì ít vitamin D, nhưng họ đã được ăn đủ chất rồi.', 'Less sun means less vitamin D, but they already get what they need from food.')],
              [q('Mỗi tháng trên đó cơ thể già đi cả chục tuổi', 'Each month up there ages the body ten years'), q('Phi hành gia trở về vẫn trẻ như bạn bè cùng tuổi.', 'Returning astronauts are as young as friends of the same age.')],
              [q('Ở đó người lơ lửng nên các xương ấy ít phải đỡ', 'They float, so those bones have little to hold up'), q('Hông và cột sống là nơi đỡ thân người khi ta đứng trên mặt đất.', 'Hips and spine carry the body when we stand on Earth.'), true],
              [q('Calcium trong thức ăn cũng lơ lửng, không vào máu', 'Calcium in food floats too and never enters the blood'), q('Nếu thức ăn không vào được máu thì họ đã đói lả từ lâu.', 'If food could not enter the blood, they would have starved long ago.')]
            ], q('Vì vậy trên trạm có máy tập kéo nặng. Phi hành gia tập đều thì xương bớt loãng.', 'So the station has resistance machines. Regular training helps limit the bone loss.')) },
          {
            type: 'chain',
            title: q('Cột sống cong là thế nào?', 'What is a curved spine?'),
            items: [
              { svg: figSide, alt: q('Một bạn đứng nghiêng và cột sống của bạn ấy, có ba đoạn cong ở cổ, ngực và thắt lưng.', 'A child from the side and the spine, with three curves at the neck, chest and waist.'), text: q('Nhìn từ bên cạnh, cột sống khoẻ vốn có ba đoạn cong nhẹ. Đó là bình thường.', 'From the side, a healthy spine has three gentle curves. This is normal.') },
              { svg: figCurve, alt: altCurve, text: q('Nhìn từ phía sau, cột sống khoẻ gần như thẳng. Vẹo cột sống là cong sang bên, các đốt sống còn bị xoay.', 'From behind, a healthy spine is almost straight. In scoliosis it curves sideways and the vertebrae also turn.') },
              { svg: figTen, alt: q('Mười ô có hình cột sống cong. Tám ô màu vàng có dấu hỏi.', 'Ten boxes with a curved spine. Eight yellow ones have a question mark.'), text: q('Khoảng 8 trên 10 ca không tìm ra nguyên nhân. Nhà có người bị thì dễ gặp hơn. Không ai có lỗi.', 'In about 8 of 10 cases no cause is found. It is more common in some families. Nobody is to blame.') },
              { svg: figTired, alt: altTired, text: q('Cặp nặng dễ làm vai ê, lưng mỏi. Đó là chuyện cần sửa, dù cột sống không bị cong.', 'A heavy bag can make shoulders sore and the back tired. That is worth fixing, even though the spine is not curved.') },
              { svg: figDoctor, alt: q('Nhân viên y tế đứng sau một bạn đang cúi người. Bên cạnh là phim X-quang cột sống cong.', 'A health worker stands behind a child who is bending forward. Next to them is an X-ray of a curved spine.'), text: q('Muốn biết chắc phải nhờ nhân viên y tế. Họ xem lưng lúc con cúi người, cần thì cho chụp X-quang.', 'Only a health worker can tell for sure. They look at your back as you bend forward and may order an X-ray.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Sách học của con có thể ghi ngồi sai, mang nặng gây cong vẹo cột sống. Các hội bác sĩ về xương nay cho rằng đó không phải nguyên nhân.', 'Your school book may say that bad posture and heavy loads curve the spine. Bone doctors’ societies now say these are not the cause.') },
          { type: 'callout', kind: 'myth', text: q('“Bị vẹo cột sống thì phải nghỉ chơi thể thao.” Không đúng. Vận động vẫn tốt, trừ khi bác sĩ dặn khác.', '“With a curved spine you must give up sport.” Not true. Being active is still good, unless a doctor says otherwise.') },
          { type: 'callout', kind: 'warning', text: q('Vai lệch mãi hay lưng đau hoài: nói với bố mẹ để đi khám. Đau lưng mà tê, yếu hai chân hoặc sau tai nạn nặng: đi cấp cứu ngay.', 'Shoulders stay uneven or back pain goes on: tell your parents and see a doctor. Back pain with numb, weak legs or after a bad accident: emergency care now.') },
          { type: 'check', question: mc('b8sp-c2', 'explain',
            q('Đeo cặp nặng trên một vai, Lan soi gương thấy mình nghiêng hẳn. Đặt cặp xuống, Lan đứng thẳng lại ngay. Nhận xét nào hợp lí nhất?', 'With a heavy bag on one shoulder, Lan sees in the mirror that she leans. She puts the bag down and stands straight at once. Which comment makes most sense?'), [
              [q('Lan chỉ nghiêng tạm trong lúc đang mang nặng', 'Lan only leans for as long as she carries the load'), q('Đường cong lâu dài không mất đi chỉ nhờ đặt cặp xuống.', 'A lasting curve does not vanish when a bag is put down.'), true],
              [q('Cột sống Lan đã vẹo, chỉ là chưa thấy đau', 'Her spine is already curved but does not hurt yet'), q('Nếu các đốt sống đã xoay thì đặt cặp xuống có làm chúng xoay lại không?', 'If the vertebrae had already turned, would putting the bag down turn them back?')],
              [q('Xương của Lan mềm nên cặp uốn cong được', 'Her bones are soft, so the bag can bend them'), q('Cả thân người nghiêng được là nhờ khớp và cơ. Xương có cần bị uốn không?', 'Joints and muscles let the whole body lean. Do bones have to bend for that?')],
              [q('Vai đeo cặp khoẻ hơn nên kéo lệch cột sống', 'The stronger shoulder pulls the spine to one side'), q('Vai nào khoẻ hơn thì sau khi đặt cặp xuống vẫn khoẻ hơn. Vậy sao người lại thẳng?', 'A stronger shoulder is still stronger after the bag is down. So why does she stand straight?')]
            ], q('Đường cong tạm thời mất đi khi đổi tư thế, còn vẹo cột sống thì không. Lan vẫn nên đeo cả hai quai cho vai đỡ ê. Nếu bỏ cặp ra mà vai vẫn lệch, Lan cần nói với bố mẹ.', 'A temporary curve goes away when the position changes; scoliosis does not. Lan should still use both straps so her shoulder does not get sore. If her shoulders stay uneven without the bag, she should tell her parents.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: lượng xương lên rồi giảm theo tuổi; xương đặc và xương xốp; cột sống thẳng và cột sống cong sang bên; bạn nhỏ đeo cặp nặng.', 'Four boxes: bone rising then falling with age; dense and porous bone; a straight spine and one that curves sideways; a child with a heavy bag.') },
        keyPoints: [
          { svg: figSwap, alt: altSwap, text: q('Xương là mô sống, luôn bị lấy đi và đắp lại.', 'Bone is living tissue, always removed and rebuilt.') },
          { svg: figLife, alt: altLife, text: q('Tuổi đang lớn là lúc đắp xương nhiều nhất.', 'The growing years are when bone builds most.') },
          { svg: figPorous, alt: altPorous, text: q('Loãng xương: xương xốp, yếu, lúc đầu không đau.', 'Osteoporosis: porous, weak bone, painless at first.') },
          { svg: figCurve, alt: altCurve, text: q('Vẹo cột sống: cong sang bên, phần lớn chưa rõ nguyên nhân.', 'Scoliosis: a sideways curve, mostly with no known cause.') },
          { svg: figTired, alt: altTired, text: q('Cặp nặng làm mỏi vai, lưng. Vai lệch mãi thì đi khám.', 'Heavy bags tire you. If shoulders stay uneven, see a doctor.') }
        ],
        links: [
          { lesson: 'b8-movement', note: q('Con đã biết xương gồm chất khoáng và chất hữu cơ. Ở đây con thấy lượng xương thay đổi suốt cả đời.', 'You know bone is made of minerals and organic matter. Here you see how the amount of bone changes over a lifetime.') },
          { lesson: 'b8-hormones', note: q('Hormone theo máu tới xương và góp phần quyết định xương được đắp hay bị lấy đi nhiều hơn.', 'Hormones travel in the blood to bones and help decide whether more bone is built or removed.') }
        ]
      },
      practice: {
        questions: [
          mc('b8sp-p1', 'connect',
            q('Estrogen là một hormone giúp giữ xương. Khoảng 50 tuổi, cơ thể phụ nữ tạo ra ít estrogen hẳn đi. Đường nào hợp nhất với lượng xương của nhiều phụ nữ từ 20 đến 80 tuổi?', 'Estrogen is a hormone that helps keep bone. At about 50, a woman’s body makes far less of it. Which one best fits the amount of bone in many women from 20 to 80?'), [
              [q('Đường A', 'Line A'), q('Đường này đi xuống đều đều. Nó có cho thấy chuyện gì xảy ra quanh tuổi 50 không?', 'This line falls at one steady rate. Does it show anything happening around 50?')],
              [q('Đường B', 'Line B'), q('Thiếu hormone giữ xương thì xương mất nhanh hơn hẳn trong những năm đầu.', 'With less of the hormone that keeps bone, loss speeds up in the first years.'), true],
              [q('Đường C', 'Line C'), q('Sau tuổi 50 đường này đi lên. Bớt một chất giữ xương thì xương có nhiều thêm không?', 'After 50 this line goes up. Would losing a helper add bone?')],
              [q('Đường D', 'Line D'), q('Đường này tụt mạnh lúc còn trẻ. Con xem lại tuổi mà estrogen giảm.', 'This line drops sharply in youth. Check the age at which estrogen falls.')]
            ], q('Mãn kinh là chuyện tự nhiên. Vì vậy các bà, các mẹ ở tuổi này nên hỏi bác sĩ về xương của mình. Đàn ông lớn tuổi cũng mất xương.', 'Menopause is natural. Women of this age should ask a doctor about their bones. Older men lose bone too.'),
            { svg: figFour, alt: q('Bốn đồ thị A, B, C, D. Trục ngang là tuổi từ 20 đến 80, có đánh dấu 50. Trục đứng là lượng xương.', 'Four graphs A, B, C, D. The horizontal axis is age from 20 to 80 with 50 marked. The vertical axis is the amount of bone.') }),
          {
            id: 'b8sp-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lúc 40 tuổi, Lâm có 100 phần xương, Tài có 85 phần. Từ đó mỗi năm cả hai đều mất 1 phần. Còn 70 phần thì xương rất dễ gãy. Tài tới mức đó sớm hơn Lâm mấy năm?', 'Suppose that at 40, Lam has 100 parts of bone and Tai has 85. From then on each loses 1 part a year. At 70 parts, bones break very easily. How many years earlier than Lam does Tai get there?'),
            answer: 15, tolerance: 0, unit: q('năm', 'years'),
            wrongFeedback: q('Con tính riêng từng người: từ lúc 40 tuổi, mỗi người còn mấy năm nữa mới tới mức dễ gãy? Rồi so hai kết quả.', 'Work out each person first: from age 40, how many years until bones break easily? Then compare the two.'),
            explain: q('Lâm mất 100 − 70 = 30 phần nên cần 30 năm. Tài mất 85 − 70 = 15 phần nên cần 15 năm. Tài sớm hơn 30 − 15 = 15 năm. Lúc trẻ để dành được nhiều xương thì về già đỡ lo hơn.', 'Lam loses 100 − 70 = 30 parts, which takes 30 years. Tai loses 85 − 70 = 15 parts, which takes 15 years. Tai is 30 − 15 = 15 years earlier. More bone saved when young means less worry in old age.')
          },
          mc('b8sp-p3', 'find-error',
            q('Bà Tư 68 tuổi vấp nhẹ ngoài sân mà gãy cổ tay. Tháo bột xong, bà nói: “Tay hết đau rồi, vậy là xương bà tốt, khỏi đi đo.” Bà nhầm ở đâu?', 'Mrs Tu, 68, tripped lightly in the yard and broke her wrist. With the cast off, she says, “My hand no longer hurts, so my bones are fine. No scan needed.” Where is she wrong?'), [
              [q('Tháo bột rồi thì cổ tay vẫn còn gãy như cũ', 'With the cast off, the wrist is still broken'), q('Bác sĩ chỉ tháo bột khi xương đã liền.', 'Doctors take a cast off only when the bone has joined.')],
              [q('Ở tuổi của bà, xương gãy không thể liền lại', 'At her age a broken bone cannot heal'), q('Xương là mô sống ở mọi tuổi, có thể liền chậm hơn.', 'Bone is living tissue at every age; it may just heal more slowly.')],
              [q('Đo xương là để xem cổ tay đã hết sưng chưa', 'The scan shows whether the wrist is still swollen'), q('Sưng thì nhìn là thấy. Máy đo xương cho biết điều gì mắt không thấy?', 'Swelling can be seen. What does the bone scan show that eyes cannot?')],
              [q('Bà lấy chuyện hết đau để đoán xương tốt hay xốp', 'She uses the lack of pain to judge how dense her bones are'), q('Xương xốp cũng có thể chẳng đau chút nào.', 'Porous bone may not hurt at all.'), true]
            ], q('Chỉ vấp nhẹ mà gãy là dấu hiệu nên nói với bác sĩ. Đo mật độ xương sẽ cho biết xương đặc hay xốp để chữa sớm.', 'A break from a light trip is a sign to tell a doctor about. A bone density scan shows whether bones are dense or porous, so treatment can start early.')),
          {
            id: 'b8sp-p4', type: 'order', kind: 'explain',
            prompt: q('Có người muốn biết cặp nặng có làm cột sống cong không. Con xếp các bằng chứng từ yếu đến mạnh.', 'Someone wants to know whether heavy bags curve the spine. Put the evidence in order from weakest to strongest.'),
            items: [
              { text: q('Một bạn kể: “Mình đeo cặp nặng, giờ lưng mình cong”', 'One pupil says, “I carried a heavy bag and now my back is curved”') },
              { text: q('Khám lưng 200 bạn đúng một lần, rồi hỏi về cặp', 'Check the backs of 200 pupils just once, then ask about bags') },
              { text: q('Cân cặp của 2 000 bạn lưng còn thẳng, khám lại suốt ba năm', 'Weigh the bags of 2,000 pupils with straight backs, then check them for three years') },
              { text: q('Gom nhiều nghiên cứu theo dõi lâu như thế, xét kĩ rồi tổng kết', 'Gather many such long studies, check their quality and sum them up') }
            ],
            wrongFeedback: q('Con hỏi ba điều: có bao nhiêu người, có biết cái nào xảy ra trước không, và có được kiểm lại bằng nghiên cứu khác không.', 'Ask three things: how many people, do we know what came first, and was it checked against other studies?'),
            explain: q('Càng nhiều người, càng theo dõi lâu và càng được kiểm lại thì càng đáng tin. Khi nhiều nghiên cứu tốt cùng nói một điều, ta tin điều ấy hơn một câu chuyện.', 'More people, longer follow-up and more checking make evidence stronger. When many good studies agree, we trust them more than a single story.')
          },
          mc('b8sp-p5', 'find-error',
            q('Một phiếu hỏi phát đúng một lần cho thấy: bạn nào hay đau lưng thì hay than cặp nặng. Nam kết luận: “Vậy là cặp nặng gây đau lưng.” Nam vội ở đâu?', 'A survey given out just once shows that pupils with back pain often complain of heavy bags. Nam concludes, “So heavy bags cause back pain.” Where is he too hasty?'), [
              [q('Đau lưng không đo được nên hỏi cũng vô ích', 'Pain cannot be measured, so asking is useless'), q('Bác sĩ vẫn hỏi người bệnh đau ở đâu, đau bao lâu để tìm hiểu.', 'Doctors do ask where it hurts and for how long, and they learn from it.')],
              [q('Phiếu hỏi thì ai cũng trả lời sai sự thật', 'Everybody answers surveys untruthfully'), q('Có người nhớ nhầm, nhưng nói ai cũng sai thì quá đà.', 'Some people misremember, but saying everyone is wrong goes too far.')],
              [q('Có thể lưng đau trước nên đeo gì cũng thấy nặng', 'The pain may have come first, so any bag feels heavy'), q('Hỏi một lần thì không biết chuyện nào xảy ra trước.', 'A one-time survey cannot tell which came first.'), true],
              [q('Đau lưng chỉ do cột sống cong, không do gì khác', 'Back pain comes only from a curved spine'), q('Nhiều người cột sống thẳng vẫn đau lưng, chẳng hạn sau khi khuân đồ.', 'Many people with straight spines get back pain, for example after moving furniture.')]
            ], q('Muốn biết rõ hơn, phải theo dõi từ lúc các bạn chưa đau. Một tổng quan gom 69 nghiên cứu cũng chưa thấy bằng chứng thuyết phục là cặp sách làm các bạn dễ bị đau lưng hơn. Còn mỏi lúc đang đeo nặng thì vẫn có thật.', 'To know more, follow pupils from before any pain. A review of 69 studies found no convincing evidence that school bags make back pain more likely. Feeling tired under a heavy load is still real.')),
          mc('b8sp-p6', 'what-if',
            q('Vy và Sơn có đường cong nhẹ như nhau, đều không đau. Sơn 19 tuổi, đã thôi cao hai năm nay. Nếu Vy mới 12 tuổi và đang cao rất nhanh, bác sĩ nên hẹn Vy thế nào?', 'Vy and Son have the same slight curve and no pain. Son is 19 and stopped growing two years ago. If Vy is only 12 and growing very fast, how should the doctor plan her visits?'), [
              [q('Khám dày hơn Sơn, vì đường cong dễ đổi lúc đang lớn', 'More often than Son, as curves can change during growth'), q('Lúc người cao nhanh, đường cong có thể tăng nhanh theo.', 'When the body shoots up, a curve can grow quickly too.'), true],
              [q('Khám thưa hơn Sơn, vì còn nhỏ thì lưng sẽ tự thẳng lại', 'Less often than Son, as a young back will straighten by itself'), q('Đốt sống đã xoay có tự xoay về khi con cao lên không? Con nhớ lại hình cột sống cong.', 'Do turned vertebrae turn back as you grow? Think of the picture of the curved spine.')],
              [q('Khám đều như Sơn, vì hai đường cong đang bằng nhau', 'As often as Son, as the two curves are now equal'), q('Hôm nay bằng nhau. Sang năm, cột sống của ai còn thay đổi nhiều?', 'They are equal today. Next year, whose spine will still be changing a lot?')],
              [q('Không cần khám lại, vì Vy chưa thấy đau ở đâu cả', 'No more visits, as Vy does not feel pain anywhere'), q('Cột sống cong thường không đau. Vậy chờ tới lúc đau thì có kịp không?', 'A curved spine often does not hurt. Is waiting for pain a good plan?')]
            ], q('Bạn đang lớn thường được hẹn khám lại sau mỗi 6 đến 12 tháng. Nhiều đường cong nhẹ chỉ cần theo dõi, không phải chữa.', 'Children who are still growing are usually checked every 6 to 12 months. Many slight curves only need watching, not treatment.'))
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để chọn việc làm cho xương, cho lưng, và để trả lời những lời khuyên trái nhau.', 'Use what you have learned to choose what to do for your bones and back, and to answer advice that disagrees.'),
        mission: q('Trong một tuần, con ghi lại lúc nào vai hay lưng mỏi và lúc đó con đang làm gì. Cuối tuần xem lại cùng bố mẹ: điều gì hay đi kèm với mỏi? Nếu ngày nào cũng đau, con nhờ bố mẹ đưa đi khám.', 'For one week, note when your shoulders or back feel tired and what you were doing. Look at the notes with your parents: what often goes with being tired? If it hurts every day, ask them to take you to a doctor.'),
        questions: [
          mc('b8sp-a1', 'real-world',
            q('Phúc 14 tuổi, khoẻ mạnh, mỗi tuần bơi 5 buổi và không chơi môn nào khác. Phúc muốn xương chân đặc thêm. Thêm việc nào hợp nhất?', 'Phuc is 14 and healthy. He swims 5 times a week and does no other sport. He wants denser leg bones. What is the best thing to add?'), [
              [q('Bơi thêm hai buổi nữa cho thành bảy buổi', 'Swim twice more, making seven sessions'), q('Bơi tốt cho tim phổi. Nhưng khi nước nâng người, chân có phải đỡ nặng không?', 'Swimming is good for heart and lungs. But when water holds you up, do your legs carry much?')],
              [q('Nhảy dây vài phút, mỗi tuần ba ngày trở lên', 'Skip with a rope for a few minutes, three or more days a week'), q('Mỗi lần tiếp đất, xương chân phải đỡ cả người.', 'At every landing the leg bones hold up the whole body.'), true],
              [q('Đạp xe chậm thêm hai buổi cho chân dẻo dai', 'Cycle slowly twice more for stronger legs'), q('Trên xe đạp, cái gì đỡ phần lớn sức nặng của người?', 'On a bike, what carries most of the body’s weight?')],
              [q('Bớt bơi, ngồi nghỉ nhiều cho xương kịp đắp', 'Swim less and sit more so bone has time to build'), q('Xương ít phải làm việc thì được đắp thêm hay bị lấy bớt?', 'When bones have little work, is more built or more removed?')]
            ], q('Trong một thử nghiệm 9 tháng, các bạn nam tập bơi hay đạp xe mà tập thêm bật nhảy thì xương chân tăng nhiều hơn các bạn chỉ bơi hay đạp xe. Phúc vẫn nên bơi, chỉ cần thêm môn có chạy nhảy.', 'In a 9-month trial, boys who swam or cycled and also did jumping gained more leg bone than boys who only swam or cycled. Phuc should keep swimming and just add something with running or jumping.')),
          mc('b8sp-a2', 'real-world',
            q('Hôm nay Hà bắt buộc mang ba quyển sách dày và một áo mưa. Hình là bốn cách mang, lưng Hà ở bên trái. Cách nào đỡ mỏi lưng nhất?', 'Today Ha has to carry three thick books and a raincoat. The picture shows four ways, with her back on the left. Which way is easiest on her back?'), [
              [q('Cách A: sách trên cao, sát lưng, dây thắt gọn', 'Way A: books high, near the back, straps tight'), q('Đồ nặng nằm trên cao thì khi Hà cúi hay rẽ, cặp dễ kéo người đi đâu?', 'With the heavy things up high, where does the bag pull Ha when she bends or turns?')],
              [q('Cách B: sách ở dưới, ngăn ngoài, dây thắt gọn', 'Way B: books low, in the outer pocket, straps tight'), q('Con cầm một chai nước sát người rồi đưa ra xa. Lúc nào thấy nặng hơn?', 'Hold a bottle of water close to you, then further out. When does it feel heavier?')],
              [q('Cách C: sách ở dưới, sát lưng, dây thả thật dài', 'Way C: books low, near the back, straps very long'), q('Xếp trong cặp thì ổn. Con nhìn xem cả chiếc cặp đang nằm ở đâu so với lưng.', 'The packing is fine. Look at where the whole bag hangs.')],
              [q('Cách D: sách ở dưới, sát lưng, dây thắt gọn', 'Way D: books low, near the back, straps tight'), q('Đồ nặng ở thấp, gần người, và cả chiếc cặp áp sát lưng.', 'The heavy things are low and close, and the whole bag sits against her back.'), true]
            ], q('Bác sĩ chỉnh hình khuyên để đồ nặng ở thấp, gần giữa cặp, thắt dây cho cặp sát lưng và đeo cả hai quai. Đã xếp gọn mà vai vẫn ê thì phải bớt đồ.', 'Bone doctors advise keeping heavy things low and near the middle, straps snug so the bag stays close, and both straps on. If shoulders are still sore, carry less.'),
            { svg: figPacks, alt: q('Bốn chiếc cặp A, B, C, D sau lưng một bạn. Ba quyển sách dày màu xanh dương và một áo mưa màu xanh lá nằm ở các chỗ khác nhau. Ở hình C, chiếc cặp treo thấp hơn.', 'Four bags A, B, C, D behind a pupil. Three thick blue books and a green raincoat lie in different places. In picture C the bag hangs lower.') }),
          {
            id: 'b8sp-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ thấy vai Khôi bên cao bên thấp, định mua chiếc đai trên mạng ghi “30 ngày hết vẹo”. Bà trách: “Tại cháu đeo cặp nặng!” Con giúp Khôi trả lời cả hai người.', 'Khoi’s mum sees that one of his shoulders is higher. She wants to buy a belt online that says “No more curve in 30 days”. Grandma says, “It’s because of your heavy bag!” Help Khoi answer them both.'),
            points: [
              q('Vai lệch mới là dấu hiệu, chưa biết có vẹo hay không. Khôi cần đi khám trước.', 'Uneven shoulders are only a sign, so we do not yet know if there is a curve. Khoi needs a check first.'),
              q('Đai chỉ dùng khi bác sĩ chỉ định, để cong không tăng thêm. Đừng tin lời hứa 30 ngày.', 'A brace is used only when a doctor orders it, to stop a curve from growing. The 30-day promise is not to be trusted.'),
              q('Phần lớn ca vẹo chưa rõ nguyên nhân. Không trách ai cả, nhưng cặp nhẹ thì vai đỡ ê.', 'Most curves have no known cause. Nobody is to blame, though a lighter bag means less sore shoulders.')
            ],
            model: q('Mẹ ơi, vai lệch chưa chắc là vẹo, mình đi khám trước nhé. Cần đai thì bác sĩ chọn, không ai hứa chắc 30 ngày là khỏi được ạ. Bà ơi, phần lớn các bạn bị vẹo không rõ vì sao, nên không phải lỗi của ai. Nhưng cặp nặng làm vai ê thật, cháu sẽ mang gọn hơn.', 'Mum, uneven shoulders may not be a curve, so let’s see a doctor first. If I need a brace, the doctor will choose it; nobody can promise a cure in 30 days. Grandma, most curves have no known cause, so nobody is to blame. But a heavy bag does make shoulders sore, so I will pack lighter.'),
            explain: q('Trả lời hay là nói điều mình biết, điều chưa biết, rồi chọn việc an toàn. Ở đây việc an toàn là đi khám.', 'A good answer says what we know and what we do not know, then picks the safe step. Here that step is seeing a doctor.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8sp-r1', front: q('Lượng xương thay đổi thế nào theo tuổi?', 'How does the amount of bone change with age?'), back: q('Tăng nhanh lúc đang lớn, nhiều nhất khoảng 25 đến 30 tuổi, giảm dần từ khoảng 40 tuổi.', 'It rises fast while you grow, peaks at about 25 to 30, and slowly falls from about 40.') },
          { id: 'b8sp-r2', front: q('Loãng xương là gì? Vì sao khó biết?', 'What is osteoporosis? Why is it hard to notice?'), back: q('Mất nhiều xương nên bên trong xốp, yếu, dễ gãy. Lúc đầu không đau; bác sĩ đo mật độ xương để biết.', 'So much bone is lost that the inside is porous, weak and easily broken. It is painless at first; a bone density scan can show it.') },
          { id: 'b8sp-r3', front: q('Con làm gì để đắp được nhiều xương?', 'What can you do to build plenty of bone?'), back: q('Chơi môn có chạy nhảy ít nhất ba ngày mỗi tuần. Ăn món có calcium như sữa, cá nhỏ, đậu phụ, rau xanh đậm.', 'Do sports with running and jumping at least three days a week. Eat foods with calcium such as milk, tiny fish, tofu and dark greens.') },
          { id: 'b8sp-r4', front: q('Vẹo cột sống là gì? Do đâu?', 'What is scoliosis? What causes it?'), back: q('Cột sống cong sang bên và các đốt bị xoay. Phần lớn ca chưa rõ nguyên nhân, không ai có lỗi.', 'The spine curves sideways and the vertebrae turn. Most cases have no known cause, and nobody is to blame.') },
          { id: 'b8sp-r5', front: q('Khi nào cần đi khám lưng?', 'When should a back be checked?'), back: q('Vai lệch mãi, lưng đau hoài thì đi khám. Đau lưng kèm tê, yếu hai chân hoặc sau tai nạn nặng thì đi cấp cứu.', 'If shoulders stay uneven or back pain goes on, see a doctor. Back pain with numb, weak legs or after a bad accident needs emergency care.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
