/* Lesson: b8-nosebleed — Chảy máu cam: vì sao mũi dễ chảy máu, vì sao bóp mũi thì máu cầm, xử trí đúng cách, khi nào đi khám (KHTN 8, Chương VII, hệ tuần hoàn ở người, phần mở rộng). */
/* Nguồn đọc ngày 2026-12-26 (qua công cụ đọc trang; riêng BJA Education và NCBI NBK229 chỉ đọc qua đoạn trích tìm kiếm):
 * - Mạch máu nhỏ nằm rất nông, khoảng 90% chảy từ phía trước vách ngăn; khí khô, lò sưởi, máy điều hoà làm niêm mạc đóng vảy, nứt; xì nhẹ trước khi bóp; ngồi thẳng, đầu hơi ngả về trước, không nằm, không ngửa;
 *   bóp phần cánh mũi mềm 10 phút theo đồng hồ, không bóp phần xương, đừng thả tay sớm vì máu cần thời gian để đông; nhổ máu trong miệng; quá 20 phút, tái lại nhiều lần, ra nhiều, sau chấn thương, yếu, chóng mặt,
 *   máu cứ xuống họng dù đã cúi, có vết bầm, đang dùng thuốc chống đông thì đi khám: Bệnh viện Nhi Trung ương (2016-03-15), https://benhviennhitrunguong.gov.vn/chay-mau-cam-o-tre-em-va-cach-xu-tri.html .
 *   Trưởng khoa Cấp cứu của bệnh viện này nói lại cùng các bước, năm 2023: https://daibieunhandan.vn/bac-si-huong-dan-cha-me-5-buoc-xu-tri-dung-khi-tre-bi-chay-mau-cam-10315299.html .
 * - Ngồi thẳng, hơi cúi, bóp cánh mũi 10–15 phút, thở miệng, không ngửa vì máu xuống họng và khó biết mất bao nhiêu máu, không nhét giấy hay bông sâu; giữ ẩm khi dùng điều hoà, cắt móng tay:
 *   Bệnh viện Từ Dũ (2026-05-19), https://www.tudu.com.vn/vn/benh-vien-tu-du-co-so-2/tai-mui-hong/chay-mau-cam-xu-tri-dung-cach-tai-nha/ .
 * - Mũi làm ấm, làm ẩm khí; 80–90% chảy ở phía trước, chảy phía sau thì máu xuống họng; nhiều máu, khó thở, chấn thương nặng thì đi cấp cứu: Bệnh viện Bạch Mai (2022-07-01),
 *   https://chanthuongvacotsong.bachmai.gov.vn/chay-mau-mui-nhung-thong-tin-can-biet-ve-chan-doan-va-dieu-tri/ .
 * - Không ngửa vì dễ sặc, nôn; xì mũi sau khi cầm có thể làm bong cục máu đông; thuốc co mạch chỉ dùng khi bác sĩ dặn: Vinmec (2024-07-10), https://www.vinmec.com/vie/bai-viet/so-cuu-chay-mau-cam-o-tre-nho-vi .
 * - Không nhét khăn giấy vì không sạch: Bệnh viện Tâm Anh (2023-05-26), https://tamanhhospital.vn/so-cuu-chay-mau-cam/ .
 * - Cúi ra trước, bóp 10–15 phút, thở miệng; đi cấp cứu khi quá 10–15 phút, ra nhiều, sau cú đập vào đầu, yếu, choáng, khó thở; trẻ dưới 2 tuổi, hay bị, dùng thuốc chống đông thì đi khám; 24 giờ sau đừng xì, ngoáy, gắng sức:
 *   NHS (2023-12-05), https://www.nhs.uk/conditions/nosebleed/ .
 * - Bóp phần mềm ít nhất 10 phút, không hé xem, thêm 10 phút nữa chưa cầm thì đi cấp cứu; không nhét gì vào mũi; nước muối, máy tạo ẩm theo lời bác sĩ; hầu như trẻ nào cũng bị: AAP, HealthyChildren (2025-01-23),
 *   https://www.healthychildren.org/English/health-issues/conditions/ear-nose-throat/Pages/Chronic-Nosebleeds-What-To-Do.aspx .
 * - Mốc 20 phút, tránh nuốt máu, không nhét gạc, vài giờ sau đừng xì, giữ ẩm: MedlinePlus (2025-07-28), https://medlineplus.gov/ency/article/003106.htm . Nhổ máu ra, ngửa đầu dễ sặc: British Red Cross, https://www.redcross.org.uk/first-aid/learn-first-aid/nosebleeds .
 * - Mạch máu giúp làm ấm, làm ẩm khí và nằm sát mặt trong; khi bóp, máu bắt đầu đông: Cleveland Clinic (2024-12-18), https://my.clevelandclinic.org/health/diseases/13464-nosebleed-epistaxis . Lớp lót mỏng, dính vào sụn cứng: https://www.ncbi.nlm.nih.gov/books/NBK229/ .
 * - Hắt hơi thì há miệng, choáng thì ngồi xuống, đừng tò mò buông tay sớm: Bristol NHS (2024-04-30), https://www.bristolft.nhs.uk/health-information-and-advice/nosebleeds .
 * - Khí tới phổi có 44 g hơi nước mỗi mét khối, mũi góp phần lớn, thở ra thì một phần nước đọng lại: BJA Education (2015), https://www.bjaed.org/article/S2058-5349(17)30153-1/fulltext .
 * - Có máu mũi sau chấn thương đầu thì gọi 115: Bộ Y tế và Bộ GDĐT, Hướng dẫn sơ cấp cứu ban đầu (2022), https://xdcs.cdnchinhphu.vn/446259493575335936/2023/4/11/tai-lieu-huong-dan-scc-ban-dau-tntt-thuong-gap-o-te-final-9213-16811846829911543611299.pdf .
 *   Dấu hiệu cần để ý sau cú đập đầu (nôn, choáng, lơ mơ, nói khó): NHS (2025-05-29), https://www.nhs.uk/conditions/head-injury-and-concussion/ .
 *   KHÁC NHAU: tài liệu 2022 này ghi ngồi ngửa đầu khi bóp mũi. Mọi nguồn còn lại ở trên, kể cả Bệnh viện Nhi Trung ương, dặn cúi ra trước và đừng ngửa, nên bài dạy cúi. Thời gian chờ cũng khác nhau (15, 20, 30 phút);
 *   bài dạy bóp hai lượt 10 phút, báo người lớn từ đầu, sau lượt đầu chưa cầm thì chuẩn bị đi viện.
 * - Tránh chạm trực tiếp vào máu người khác, dùng găng hoặc túi ni lông: Bệnh viện Nhi Trung ương (2016-09-24), https://benhviennhitrunguong.gov.vn/so-cuu-nan-nhan-co-vet-thuong-chay-mau.html .
 * Tên, chuyện và số đo của các bạn trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ, không nêu tên thuốc. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-nosebleed/nose-lab'].model.draw, drop = D.drop, lining = D.lining, clock = D.clock;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', AIR = '#0369a1', SKIN = '#f5d0b0', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (000)(?!\d)/g, '$1' + NB + '$2').replace(/(\d) (lần|lượt|giờ|phút|ngày|tháng|tuổi|m³|g|times|rounds|seconds|minutes|minute|hours|months)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, r, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  var ROUND = ' stroke-linecap="round" stroke-linejoin="round"';
  function cross(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#dc2626" stroke-width="6"/>' + path('M' + (x - r * 0.7) + ',' + (y - r * 0.7) + ' L' + (x + r * 0.7) + ',' + (y + r * 0.7), '#dc2626', 6); }

  /* Face cut down the middle, looking right, 156 wide, 190 high: nose space (blue) lined in pink, bone in grey, throat going down. */
  function cutNose() {
    return shape('M70,4 Q78,30 92,52 L146,100 Q156,114 138,118 L112,121 Q108,128 117,136 Q122,144 110,149 Q120,158 108,165 Q112,184 84,188 H4 V4 Z', SKIN) +
      shape('M126,116 Q132,104 118,92 L82,60 Q66,50 40,56 Q14,64 12,100 V186 H34 V128 Q36,114 56,113 H98 Q108,113 112,117 Z', '#e0f2fe', '#fb7185', 5) +
      '<path class="bone" d="M72,16 Q82,40 95,55 L110,69 L102,73 L82,54 Q68,42 62,24 Z" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2"/>';
  }
  /* Head from the side, looking right, turning at the neck: turn > 0 looks down, turn < 0 looks up. Shoulders stay still. */
  function person(shirt, turn, inside) {
    return shape('M-50,112 Q-50,62 -6,58 Q36,62 36,112 Z', shirt) + '<g transform="rotate(' + turn + ' -6 50)">' + shape('M-24,20 V64 H12 V40 Z', SKIN, SKIN, 1) +
      shape('M-40,0 Q-42,-46 2,-46 Q38,-46 41,-14 L57,6 L43,12 L46,20 L42,26 L44,34 Q38,48 14,44 L-24,30 Q-38,20 -40,0 Z', SKIN) +
      shape('M-41,8 Q-52,-54 2,-54 Q36,-54 41,-26 Q14,-34 -4,-20 Q-8,4 -24,10 Z', '#292524') + dot(24, -6, 3, INK, INK) + (inside || '') + '</g>';
  }
  /* Nose from the front, 0,0 at its middle; at = height of the pinching fingers (null = none). */
  function frontNose(at) {
    function hand(s) { return path('M' + (s * 88) + ',' + (at + 22) + ' L' + (s * 40) + ',' + at, LINE, 27, ROUND) + path('M' + (s * 88) + ',' + (at + 22) + ' L' + (s * 40) + ',' + at, '#e8b98d', 22, ROUND); }
    return shape('M-15,-62 Q-14,-20 -30,14 Q-48,40 -24,48 Q0,58 24,48 Q48,40 30,14 Q14,-20 15,-62 Z', SKIN) + '<path d="M-10,-60 Q-9,-26 -15,-8 H15 Q9,-26 10,-60 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>' +
      '<ellipse cx="-14" cy="44" rx="8" ry="5" fill="#7f1d1d" stroke="' + LINE + '" stroke-width="2"/><ellipse cx="14" cy="44" rx="8" ry="5" fill="#7f1d1d" stroke="' + LINE + '" stroke-width="2"/>' + (at === null ? '' : hand(-1) + hand(1));
  }
  /* The soft part of the nose cut across, seen from the front: wall in the middle, two soft sides. */
  function wings(pressed) {
    var side = pressed ? 'M-7,-56 Q-34,-34 -26,44 H-9 V-44 Z' : 'M-7,-56 Q-66,-22 -58,44 H-44 Q-48,-16 -7,-40 Z';
    return shape(side, SKIN) + '<g transform="scale(-1 1)">' + shape(side, SKIN) + '</g>' + '<rect x="-7" y="-54" width="14" height="98" rx="4" fill="#fecdd3" stroke="#be123c" stroke-width="2.5"/><circle cx="-4" cy="12" r="6" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>' +
      (pressed ? S.arrow(-74, 12, -36, 12, BLUE, 6) + S.arrow(74, 12, 36, 12, BLUE, 6) : drop(-22, 14, 0.9) + drop(-24, 50, 0.9));
  }
  function doctor(x, y, k) { return put(x, y, k, shape('M-46,92 Q-46,46 0,46 Q46,46 46,92 Z', '#ffffff') + box(-11, 30, 22, 22, 5, '#e8b98d', '#e8b98d') + dot(0, 4, 34, '#e8b98d') + '<path d="M-34,0 Q-36,-36 0,-36 Q36,-36 34,0 Q0,-18 -34,0 Z" fill="#292524"/>' + dot(-12, 4, 3, INK, INK) + dot(12, 4, 3, INK, INK) + path('M-9,18 Q0,26 9,18', INK, 3) + path('M-16,52 Q-14,78 2,78 Q18,78 16,52', BLUE, 4) + dot(2, 82, 6, '#cbd5e1')); }
  function nail(x, y, k) { return put(x, y, k, shape('M-18,46 V-14 Q-18,-34 0,-34 Q18,-34 18,-14 V46 Z', SKIN) + shape('M-11,-10 Q-11,-29 0,-29 Q11,-29 11,-10 Q0,-4 -11,-10 Z', '#fff1f2', '#be123c', 2)); }
  function tissue(x, y, k) { return put(x, y, k, shape('M-12,-36 L10,-38 L14,30 L-8,34 Z', '#ffffff') + path('M-6,-30 L0,26 M4,-32 L8,24', '#94a3b8', 2)); }
  function leaf(x, y, k) { return put(x, y, k, shape('M0,-34 Q30,-6 0,30 Q-30,-6 0,-34 Z', '#4ade80', GREEN) + path('M0,-28 V40 M0,-8 L12,-16 M0,-8 L-12,-16 M0,8 L13,-1 M0,8 L-13,-1', GREEN, 2.5)); }
  function ball(x, y, r) { return dot(x, y, r, '#ffffff') + shape('M' + x + ',' + (y - r * 0.4) + ' l' + (r * 0.38) + ',' + (r * 0.28) + ' l' + (-r * 0.15) + ',' + (r * 0.45) + ' h' + (-r * 0.46) + ' l' + (-r * 0.15) + ',' + (-r * 0.45) + ' Z', INK, INK, 1); }
  function mist(x, y, k) { return put(x, y, k, box(-26, 0, 52, 38, 10, '#dbeafe') + path('M-12,-8 q-8,-9 0,-17 q8,-8 0,-16 M12,-8 q-8,-9 0,-17 q8,-8 0,-16', '#38bdf8', 5, ROUND) + path('M-14,22 H14', AIR, 4)); }
  function dropper(x, y, k) { return put(x, y, k, box(-14, -4, 28, 44, 5, '#ffffff') + shape('M-8,-4 L-4,-22 H4 L8,-4 Z', '#bae6fd') + shape('M-7,-22 V-38 Q0,-46 7,-38 V-22 Z', '#f472b6') + path('M-8,14 H8 M-8,24 H8', AIR, 3)); }

  var spot = function (x, y, r) { return '<circle class="spot" cx="' + x + '" cy="' + y + '" r="' + (r || 7) + '" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/>'; };
  var AIRWAY = path('M46,10 H20 Q-4,10 -6,34 V60', '#7dd3fc', 9, ' stroke-linejoin="round"');
  var BYMOUTH = path('M44,27 H22 Q-2,27 -4,44 V60', '#7dd3fc', 9, ' stroke-linejoin="round"') + path('M80,-22 L56,8', LINE, 17, ROUND) + path('M80,-22 L56,8', '#e8b98d', 13, ROUND);
  var figHook = card(put(76, 70, 0.92, person('#bfdbfe', -34)) + '<g transform="translate(166 132)"><g transform="rotate(-90)">' + put(0, 0, 0.66, person('#fde68a', 0)) + '</g></g>' + put(326, 70, 0.92, person('#bbf7d0', 24)) + lab(76, 204, 'ngửa ra', 'head back') + lab(200, 204, 'nằm', 'lie down') + lab(324, 204, 'cúi tới', 'lean forward'), 240);
  var figWarm = card(put(16, 14, 1, cutNose()) + S.arrow(204, 134, 152, 134, AIR, 6) + path('M130,122 Q104,92 72,92 Q41,94 39,136 V192', '#f97316', 6, ROUND) + lab(304, 142, 'khí lạnh, khô', 'cold, dry air', AIR) + lab(300, 52, 'ấm và ẩm dần', 'warmer, moister', '#c2410c') + path('M204,46 L112,94', '#94a3b8', 2.5), 216);
  var figFront = card(put(16, 14, 1, cutNose()) + path('M112,126 L118,104 M116,113 L107,106 M115,117 L127,110 M127,110 L128,101', '#dc2626', 3.5, ROUND) + '<circle cx="119" cy="112" r="24" fill="none" stroke="' + INK + '" stroke-width="3"/>' + path('M140,100 L216,78 M142,120 L216,164', '#94a3b8', 2.5) + put(298, 120, 0.98, lining('moist')) + lab(298, 30, 'phóng to', 'enlarged') + lab(298, 200, 'mạch máu nhỏ', 'tiny vessels', RED), 236);
  var figDry = card(put(100, 72, 1, lining('moist')) + S.arrow(186, 72, 212, 72, LINE) + put(300, 72, 1, lining('dry')) + lab(100, 154, 'ẩm', 'moist', AIR) + lab(300, 154, 'khô, nứt', 'dry, cracked', '#c2410c'), 190);
  var figBreak = card(put(76, 74, 1.05, frontNose(null)) + path('M74,150 L66,122', LINE, 22, ROUND) + path('M74,150 L66,122', '#e8b98d', 17, ROUND) + tissue(200, 74, 1.4) + path('M166,56 h-14 M166,74 h-18 M166,92 h-14', AIR, 4, ROUND) + ball(330, 72, 32) + path('M282,56 h-16 M280,74 h-20 M282,92 h-16', '#94a3b8', 4, ROUND) + lab(70, 196, 'ngoáy', 'picking', RED) + lab(200, 196, 'xì mạnh', 'hard blowing', RED) + lab(330, 196, 'va đập', 'a knock', RED), 232);
  var figPinch = card(put(100, 72, 1, wings(false)) + put(300, 72, 1, wings(true)) + lab(100, 166, 'chưa bóp', 'not pinched') + lab(300, 166, 'bóp chặt', 'pinched', BLUE), 202);
  function clot() { return put(300, 76, 1, lining('dry').replace('data-state="dry"', 'data-state="clot"') + shape('M-13,-10 Q0,-24 13,-10 L8,12 H-8 Z', '#9f1239', '#4c0519', 2.5) + path('M-9,-8 L7,8 M8,-9 L-6,8 M-10,0 H9', '#fecdd3', 2)); }
  var figClot = card(put(92, 74, 1.4, clock(10)) + S.arrow(156, 74, 196, 74, LINE) + clot() + lab(100, 160, 'cần thời gian', 'it takes time') + lab(300, 160, 'cục máu đông', 'blood clot', RED), 196);
  var figSit = card(put(150, 78, 1.12, person('#bbf7d0', 24, BYMOUTH)) + path('M210,146 h32 M206,158 h28', AIR, 4, ROUND) + lab(312, 158, 'thở miệng', 'by mouth', AIR) + lab(150, 238, 'ngồi, hơi cúi', 'sit, lean forward', GREEN), 274);
  var figTen = card(put(112, 76, 1.05, frontNose(24)) + put(306, 76, 1.45, clock(10)) + lab(112, 172, 'phần mềm', 'the soft part', GREEN) + lab(306, 172, '10 phút liền', '10 minutes', GREEN), 208);
  var figAgain = card(put(64, 66, 1.1, clock(10)) + S.arrow(112, 66, 140, 66, LINE) + put(190, 66, 1.1, clock(10)) + S.arrow(238, 66, 266, 66, LINE) + put(334, 68, 1.1, D.ambulance()) + lab(64, 148, 'lượt 1', 'round 1') + lab(190, 148, 'lượt 2', 'round 2') + lab(326, 148, 'chưa cầm', 'not stopped', RED), 184);
  var figBack = card(put(150, 84, 1.12, person('#bfdbfe', -34, AIRWAY + path('M40,14 H20 Q0,14 -1,34 V60', '#dc2626', 4, ROUND))) + path('M172,102 L222,104', '#94a3b8', 2.5) + lab(309, 112, 'xuống họng', 'down the throat', RED) + cross(330, 48, 26) + lab(150, 246, 'ngửa đầu', 'head back', RED), 282);
  var figStuff = card(tissue(84, 76, 1.25) + leaf(200, 74, 1.25) + '<g transform="translate(316 76)">' + dot(-14, 4, 18, '#ffffff') + dot(12, -8, 18, '#ffffff') + dot(8, 16, 18, '#ffffff') + '</g>' + cross(84, 74, 52) + cross(200, 74, 52) + cross(316, 74, 52) + lab(84, 164, 'giấy', 'tissue') + lab(200, 164, 'lá', 'leaves') + lab(316, 164, 'bông', 'cotton'), 200);
  var figAfter = card(tissue(78, 74, 1.2) + path('M50,56 h-14 M50,74 h-18 M50,92 h-14', AIR, 4, ROUND) + cross(74, 74, 52) + '<g>' + nail(200, 72, 1) + '</g>' + cross(200, 74, 52) + ball(326, 74, 28) + cross(326, 74, 52) + lab(74, 164, 'xì', 'blowing') + lab(200, 164, 'ngoáy', 'picking') + lab(326, 164, 'chạy nhảy', 'hard play'), 200);
  var figPrevent = card(nail(76, 62, 1.15) + mist(200, 74, 1.15) + dropper(296, 72, 1.1) + doctor(352, 68, 0.6) + lab(76, 156, 'cắt móng', 'short nails', GREEN) + lab(200, 156, 'giữ ẩm', 'moist air', AIR) + lab(324, 156, 'hỏi bác sĩ', 'ask first', BLUE), 192);
  var figDoctor = card(put(100, 78, 1.35, D.calendar()) + drop(76, 60, 0.9) + drop(98, 60, 0.9) + drop(120, 60, 0.9) + drop(76, 88, 0.9) + S.arrow(170, 78, 230, 78, LINE) + doctor(306, 66, 1.05) + lab(100, 170, 'hay bị', 'often', RED) + lab(306, 196, 'đi khám', 'see a doctor', BLUE), 232);
  var figSummary = card(put(92, 70, 0.95, lining('dry')) + S.arrow(174, 70, 206, 70, LINE) + put(298, 70, 0.95, lining('broken')) + lab(92, 146, 'khô, nứt', 'dry, cracked', '#c2410c') + lab(298, 146, 'mạch vỡ', 'broken vessel', RED) + path('M20,176 H380', '#94a3b8', 2) +
    put(64, 246, 0.72, person('#bbf7d0', 24)) + put(196, 246, 0.74, frontNose(24)) + put(330, 246, 1.2, clock(10)) + lab(64, 352, 'hơi cúi', 'lean', GREEN) + lab(194, 352, 'bóp chỗ mềm', 'pinch', GREEN) + lab(330, 352, '10 phút', '10 minutes', GREEN), 388);

  /* p2: three bleeding spots. 1 low at the front, 2 high under the bone, 3 deep at the back above the throat. */
  function tag(x, y, s) { return box(x - 16, y - 15, 32, 30, 8, '#ffffff', INK) + same(x, y + 7, s, INK); }
  var figSpots = card(put(100, 12, 1.12, cutNose()) + path('M234,130 L306,130 M194,86 L286,46 M130,104 L50,76', INK, 2.5) + spot(234, 126) + spot(196, 86) + spot(130, 104) + tag(322, 130, '1') + tag(302, 42, '2') + tag(36, 72, '3'), 236);
  /* a1: Ha's diary, six nights. */
  var NIGHTS = { football: [1, 1, 0, 0, 1, 0], late: [0, 0, 1, 1, 0, 1], cooler: [0, 1, 1, 0, 0, 1], bleed: [0, 1, 1, 0, 0, 1] };
  var figDiary = card([0, 1, 2, 3, 4, 5].map(function (i) { return same(186 + i * 37, 34, String(i + 1)); }).join('') + path('M14,46 H386', INK, 2.5) + ['football', 'late', 'cooler', 'bleed'].map(function (k, r) {
    var y = 76 + r * 50, name = { football: ['đá bóng', 'football'], late: ['thức khuya', 'late night'], cooler: ['máy lạnh', 'air con'], bleed: ['chảy máu', 'nosebleed'] }[k];
    return (r === 3 ? box(12, y - 21, 376, 52, 6, '#ffe4e6', '#fda4af') : '') + lab(24, y + 1, name[0], name[1], r === 3 ? RED : INK, 'start') + NIGHTS[k].map(function (v, i) { return v ? '<circle class="on" data-row="' + k + '" data-night="' + (i + 1) + '" cx="' + (186 + i * 37) + '" cy="' + (y - 6) + '" r="9" fill="' + (r === 3 ? '#dc2626' : BLUE) + '" stroke="' + INK + '" stroke-width="2"/>' : path('M' + (180 + i * 37) + ',' + (y - 6) + ' h12', '#94a3b8', 3); }).join('');
  }).join(''), 262);

  var altDry = q('Bên trái, lớp lót ẩm phủ kín các mạch máu nhỏ. Bên phải, lớp lót khô, có vảy và vết nứt.', 'Left: a moist lining covers the tiny vessels. Right: the lining is dry, flaky and cracked.');
  var altFront = q('Mũi cắt dọc, vòng tròn ở phía trước, thấp. Hình phóng to: lớp lót mỏng, ngay dưới là mạch máu nhỏ.', 'A nose cut lengthwise, with a ring low at the front. Enlarged: a thin lining with tiny vessels just below it.');
  var altPinch = q('Chưa bóp thì mạch vỡ còn chảy. Bóp lại thì hai cánh mũi áp sát vách giữa, đè lên mạch.', 'Not pinched, the broken vessel drips. Pinched, both soft sides press on the middle wall and the vessel.');
  var altSit = q('Một bạn ngồi, đầu hơi cúi ra trước, ngón tay bóp mũi, thở bằng miệng.', 'A child sits with the head tipped a little forward, fingers on the nose, breathing through the mouth.');
  var altTen = q('Hai ngón tay bóp hai cánh mũi mềm. Đồng hồ tô 10 phút.', 'Two fingers pinch the soft sides of the nose. A clock shows 10 minutes shaded.');
  var altAgain = q('Lượt bóp thứ nhất, lượt bóp thứ hai, rồi xe cứu thương nếu chưa cầm.', 'First round, second round, then an ambulance if it is still bleeding.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-nosebleed',
    version: 1,
    minutes: 30,
    summary: q('Sao chẳng ai đụng vào mà mũi lại chảy máu? Gặp lúc ấy, đầu để thế nào, tay làm gì? Đây là bài mở rộng của phần hệ tuần hoàn.', 'Why can a nose bleed when nobody has touched it? What should you do with your head and your hands? This lesson goes beyond the circulatory system unit.'),
    terms: [q('chảy máu cam (chảy máu mũi)', 'nosebleed'), q('niêm mạc mũi (lớp lót trong mũi)', 'nasal lining'), q('vách ngăn mũi', 'nasal septum (middle wall)'), q('cánh mũi', 'soft side of the nose'), q('cục máu đông', 'blood clot'), q('thuốc chống đông máu', 'blood thinner'), q('bác sĩ tai mũi họng', 'ear, nose and throat doctor')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh Viện Nhi Đồng 1', verified: '2026-12-26', title: q('Xử trí chảy máu mũi tại nhà', 'Dealing with a nosebleed at home (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ZvSokCs5G5A' },
      { kind: 'video', lang: 'vi', source: 'Bệnh Viện Hoàn Mỹ Đà Nẵng', verified: '2026-12-26', title: q('Sơ cứu chảy máu cam', 'First aid for a nosebleed (Vietnamese)'), url: 'https://www.youtube.com/watch?v=HLGK4cNDIks' },
      { kind: 'video', lang: 'en', source: 'NHS', verified: '2026-12-26', title: q('Xử trí chảy máu cam (tiếng Anh)', 'How to treat a nosebleed'), url: 'https://www.youtube.com/watch?v=vrDAeYCF79U' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng nay trời hanh. Minh đang chép bài thì một giọt đỏ rơi xuống vở. Mũi Minh chảy máu. Ba bạn cùng nói một lúc: “Ngửa đầu ra!”, “Nằm xuống đi!”, “Cúi ra trước!”', 'It is a dry morning. Minh is copying notes when a red drop lands on the page. Minh has a nosebleed. Three friends call out at once: “Head back!”, “Lie down!”, “Lean forward!”'),
        prompt: q('Con nghe theo bạn nào?', 'Which friend would you listen to?'),
        figure: { svg: figHook, alt: q('Ba tư thế: ngửa đầu ra sau, nằm ngửa, cúi đầu ra trước.', 'Three positions: head back, lying on the back, leaning forward.') },
        options: [
          { text: q('Bạn bảo ngửa đầu ra sau', 'The one who says head back') },
          { text: q('Bạn bảo nằm xuống nghỉ', 'The one who says lie down') },
          { text: q('Bạn bảo hơi cúi ra trước', 'The one who says lean forward') }
        ],
        answer: 2,
        reveal: q('Hơi cúi ra trước. Máu sẽ ra ngoài theo lỗ mũi thay vì trôi xuống họng. Chuyện này rất nhiều bạn từng gặp, thường không đáng sợ. Nhưng chẳng ai đụng vào Minh cả. Vậy sao mũi lại chảy máu?', 'Lean forward a little. The blood then leaves through the nostrils instead of running down the throat. Many children have been through this, and it is usually nothing to fear. But nobody touched Minh. So why did the nose bleed?')
      },
      explore: {
        intro: q('Các chuyện dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-nosebleed/nose-lab',
        tasks: [
          { id: 'b8nb-t1', auto: true, text: q('Mở Lớp lót mũi ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to the lining? Get 4 cases right on the first guess.') },
          { id: 'b8nb-t2', auto: true, text: q('Mở Làm gì tiếp? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What next? Get 4 cases right on the first guess.') },
          { id: 'b8nb-t3', auto: false, text: q('Con vuốt nhẹ ngón tay từ giữa hai mắt xuống đầu mũi. Tới đâu thì hết cứng, bắt đầu mềm? Tìm được thì đánh dấu.', 'Slide a finger gently from between your eyes down to the tip of your nose. Where does it stop being hard and turn soft? Tick when you find it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao mũi dễ chảy máu', 'Why noses bleed easily'),
            items: [
              { svg: figWarm, alt: q('Mũi cắt dọc. Khí lạnh khô đi vào lỗ mũi, ấm và ẩm dần rồi xuống họng.', 'A nose cut lengthwise. Cold, dry air enters the nostril, turns warm and moist, then goes down the throat.'), text: q('Mũi sưởi ấm và làm ẩm khí con hít vào. Muốn vậy, lớp lót trong mũi cần rất nhiều mạch máu nhỏ.', 'Your nose warms and moistens the air you breathe in. For that, its lining needs a great many tiny blood vessels.') },
              { svg: figFront, alt: altFront, text: q('Các mạch ấy nằm ngay dưới lớp lót mỏng. Phía trước vách ngăn có cả một đám, và máu cam thường chảy từ đây.', 'They lie just under the thin lining. A whole cluster sits at the front of the middle wall, where most nosebleeds start.') },
              { svg: figDry, alt: altDry, text: q('Khí khô lấy bớt nước của lớp lót. Lớp lót khô thì đóng vảy và nứt, cọ nhẹ cũng dễ chảy máu.', 'Dry air takes water from the lining. A dry lining gets crusty and cracks, and even a light rub can make it bleed.') },
              { svg: figBreak, alt: q('Ngón tay ở lỗ mũi, tờ khăn giấy, quả bóng đang bay.', 'A finger at the nostril, a tissue, and a flying ball.'), text: q('Cảm lạnh, dị ứng cũng làm lớp lót sưng, dễ tổn thương. Ngoáy mũi, xì mạnh hay bị va thì mạch có thể vỡ.', 'Colds and allergies also leave the lining swollen and easily hurt. Picking, hard blowing or a knock can then break a vessel.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Chảy máu cam là mắc bệnh nặng? Thường thì không. Hầu như bạn nào cũng có lần bị, và phần lớn tự lo được ở nhà.', 'Does a nosebleed mean a serious illness? Usually not. Almost every child gets one, and most can be handled at home.') },
          { type: 'check', question: mc('b8nb-c1', 'explain',
            q('Con thử tưởng tượng lớp lót trong mũi dày và khô như da cánh tay. Sáng mùa đông, con hít vào bằng mũi. So với bây giờ thì khác thế nào?', 'Imagine that the lining of your nose were as thick and dry as the skin on your arm. You breathe in through it on a winter morning. What would be different from now?'), [
              [q('Mũi ít chảy máu hơn, khí tới phổi vẫn ấm như cũ', 'Fewer nosebleeds, and the air reaching the lungs is as warm as ever'), q('Hơi ấm và nước lấy từ đâu ra để đưa vào khí? Lớp dày và khô còn đưa được như trước không?', 'Where do the warmth and water for the air come from? Could a thick, dry layer still pass them on?')],
              [q('Mũi ít chảy máu hơn, nhưng khí tới họng lạnh và khô', 'Fewer nosebleeds, but the air reaching the throat is cold and dry'), q('Được cái này thì mất cái kia.', 'You gain one thing and lose another.'), true],
              [q('Mũi hay chảy máu hơn, vì lớp dày thì có nhiều mạch', 'More nosebleeds, as a thick layer holds more vessels'), q('Con gãi nhẹ cánh tay có hay ra máu không?', 'Does a light scratch on your arm often draw blood?')],
              [q('Chẳng khác gì, vì mạch máu bên dưới vẫn còn đủ', 'No difference, as all the vessels are still underneath'), q('Mạch còn đủ, nhưng nay nằm cách mặt da bao xa?', 'They are all there, but how far below the surface are they now?')]
            ], q('Lớp lót phải mỏng và ẩm thì hơi ấm và nước mới sang khí dễ dàng. Cái giá là nó dễ bị thương. Vì vậy mình giữ cho nó ẩm và đừng cào vào nó.', 'The lining has to be thin and moist so that warmth and water pass easily into the air. The price is that it is easily hurt. So keep it moist and do not scratch it.')) },
          {
            type: 'chain',
            title: q('Cúi, bóp, chờ', 'Lean, pinch, wait'),
            items: [
              { svg: figSit, alt: altSit, text: q('Báo người lớn. Con ngồi thẳng, hơi cúi đầu ra trước, thở bằng miệng.', 'Tell an adult. Sit upright, tip your head a little forward and breathe through your mouth.') },
              { svg: figPinch, alt: altPinch, text: q('Khi con bóp, hai cánh mũi áp chặt vào vách giữa và đè lên mạch vỡ. Máu gần như không ra được nữa.', 'When you pinch the soft sides, they press against the middle wall and squeeze the broken vessel. Hardly any blood gets out.') },
              { svg: figClot, alt: q('Đồng hồ tô 10 phút, rồi một nút máu đông bịt chỗ nứt trên lớp lót.', 'A clock with 10 minutes shaded, then a clot plugging the crack in the lining.'), text: q('Máu đứng yên ở đó thì đông lại thành cái nút bịt chỗ vỡ. Việc này cần thời gian, đừng vội buông tay.', 'Blood held still there clots and plugs the break. That takes time, so the fingers must stay for quite a while.') },
              { svg: figTen, alt: altTen, text: q('Bóp chặt cả hai cánh mũi, chỗ mềm, liền 10 phút. Con nhìn đồng hồ, giữa chừng đừng hé tay ra xem.', 'Pinch both soft sides firmly for 10 minutes without a break. Watch a clock and do not peek halfway.') },
              { svg: figAgain, alt: altAgain, text: q('Còn chảy thì bóp thêm một lượt 10 phút, người lớn chuẩn bị đưa đi. Vẫn chưa cầm thì tới viện ngay.', 'Still bleeding? Pinch for another 10 minutes while an adult gets ready to go. If that fails, go to hospital at once.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bóp mũi thì phải nín thở? Không cần. Con há miệng ra, thở đều bằng miệng suốt lúc bóp.', 'Do you have to hold your breath while pinching? No. Open your mouth and breathe steadily through it the whole time.') },
          {
            type: 'chain',
            title: q('Điều nên tránh, và cách giữ mũi khoẻ', 'What to avoid, and how to keep your nose well'),
            items: [
              { svg: figBack, alt: q('Một bạn ngửa đầu ra sau, vệt máu đi từ mũi xuống họng, có dấu cấm.', 'A child tips the head back and a red line runs from nose to throat, with a “no” sign.'), text: q('Đừng ngửa đầu hay nằm ngửa. Máu trôi xuống họng làm con dễ sặc, nuốt vào thì buồn nôn.', 'Do not tip your head back or lie on your back. Blood runs down the throat. You may choke on it or feel sick.') },
              { svg: figStuff, alt: q('Giấy, lá cây và cục bông đều có dấu cấm.', 'Tissue, leaves and cotton, each with a “no” sign.'), text: q('Đừng nhét giấy, lá hay bông vào mũi. Chúng không sạch và có thể làm lớp lót xước thêm.', 'Do not stuff tissue, leaves or cotton into your nose. They are not clean and may scratch the lining more.') },
              { svg: figAfter, alt: q('Xì mũi, ngoáy mũi và đá bóng đều có dấu cấm.', 'Blowing, picking and ball games, each with a “no” sign.'), text: q('Cầm rồi thì nghỉ ngơi. Trong 24 giờ, đừng xì, đừng ngoáy mũi, đừng chạy nhảy hay mang vác nặng.', 'Once it stops, rest. For 24 hours do not blow or pick your nose, play hard or lift heavy things.') },
              { svg: figPrevent, alt: q('Ngón tay móng ngắn, máy tạo ẩm, lọ nhỏ mũi cạnh bác sĩ.', 'A finger with a short nail, a humidifier, and nose drops beside a doctor.'), text: q('Con cắt ngắn móng tay, giữ phòng đủ ẩm. Thuốc nhỏ hay xịt mũi chỉ dùng khi người lớn hoặc bác sĩ dặn.', 'Keep your nails short and the room air moist. Use nose drops or sprays only when an adult or a doctor tells you to.') },
              { svg: figDoctor, alt: q('Tờ lịch có nhiều giọt đỏ, mũi tên chỉ tới bác sĩ.', 'A calendar with several red drops and an arrow to a doctor.'), text: q('Hay bị, có vết bầm lạ, hoặc bé dưới 2 tuổi: đi khám. Người uống thuốc chống đông máu thì gọi bác sĩ ngay.', 'Often, with odd bruises, or under age 2: see a doctor. Anyone on blood thinners should call their doctor right away.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Gọi người lớn và 115 ngay, đừng chờ, nếu chảy máu mũi sau cú đập vào đầu, hoặc máu ra rất nhiều, người choáng, tái nhợt, khó thở.', 'Get an adult and call 115 at once, without waiting, if it follows a blow to the head, or there is a lot of blood, faintness, paleness or trouble breathing.') },
          { type: 'callout', kind: 'tip', text: q('Bạn con bị chảy máu cam? Gọi thầy cô, đưa bạn khăn giấy để hứng, ngồi cạnh cho bạn đỡ sợ. Đừng chạm tay trần vào máu của bạn.', 'A friend has a nosebleed? Call a teacher, hand over tissues to catch drips, and stay close. Do not touch the blood with bare hands.') },
          { type: 'check', question: mc('b8nb-c2', 'real-world',
            q('Con đang ngồi bóp mũi đúng cách thì thấy có vị máu trong miệng. Con làm gì?', 'You are sitting and pinching your nose the right way when you taste blood in your mouth. What do you do?'), [
              [q('Nuốt xuống cho khỏi dây ra áo, vẫn bóp tiếp', 'Swallow it to keep your shirt clean, and keep pinching'), q('Máu vào dạ dày thì bụng con dễ thấy thế nào?', 'How is your tummy likely to feel with blood in it?')],
              [q('Buông tay ra, chạy đi súc miệng cho sạch đã', 'Let go and run to rinse your mouth first'), q('Đang bóp dở mà buông thì chỗ mạch vỡ sẽ ra sao?', 'What happens at the broken vessel if you let go halfway?')],
              [q('Ngẩng cao mặt lên để máu thôi chảy ra miệng', 'Lift your face up so that blood stops reaching the mouth'), q('Lúc ngẩng mặt, từ mũi xuống họng là đi lên hay đi xuống?', 'With your face up, is the way from nose to throat uphill or downhill?')],
              [q('Nhổ ra khăn giấy, tay vẫn bóp mũi như cũ', 'Spit it into a tissue and keep pinching as before'), q('Vừa khỏi nuốt máu, vừa giữ được sức ép.', 'You avoid swallowing it and keep the pressure on.'), true]
            ], q('Một ít máu rỉ ra phía sau là chuyện có thể gặp. Nhưng nếu con đã cúi mà máu cứ chảy xuống họng, chỗ vỡ có thể nằm sâu phía sau mũi. Lúc đó người lớn cần đưa con đi khám ngay.', 'A little blood may seep backwards. But if it keeps running down your throat even though you lean forward, the break may be deep at the back of the nose. Then an adult needs to take you to a doctor straight away.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hàng trên: lớp lót khô nứt, rồi mạch nhỏ vỡ. Hàng dưới: hơi cúi, bóp chỗ mềm, giữ 10 phút.', 'Top row: a dry, cracked lining, then a broken vessel. Bottom row: lean forward, pinch the soft part, hold for 10 minutes.') },
        keyPoints: [
          { svg: figFront, alt: altFront, text: q('Trong mũi, mạch máu nhỏ nằm sát dưới lớp lót mỏng.', 'Inside the nose, tiny vessels lie just under a thin lining.') },
          { svg: figDry, alt: altDry, text: q('Lớp lót khô thì nứt, mạch dễ vỡ.', 'A dry lining cracks and vessels break easily.') },
          { svg: figPinch, alt: altPinch, text: q('Bóp cánh mũi là đè lên mạch vỡ, chờ máu đông.', 'Pinching presses on the broken vessel while blood clots.') },
          { svg: figSit, alt: altSit, text: q('Ngồi thẳng, hơi cúi ra trước, thở bằng miệng.', 'Sit up, lean a little forward, breathe through your mouth.') },
          { svg: figTen, alt: altTen, text: q('Bóp chỗ mềm liền 10 phút, đừng hé ra xem.', 'Pinch the soft part for 10 minutes, no peeking.') },
          { svg: figAgain, alt: altAgain, text: q('Hai lượt chưa cầm thì tới viện ngay.', 'Two rounds and still bleeding? Go to hospital at once.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Mao mạch là gì, tiểu cầu giúp máu đông ra sao.', 'What capillaries are and how platelets help blood clot.') },
          { lesson: 'b8-breathing', note: q('Không khí đi từ mũi xuống phổi bằng đường nào.', 'The path air takes from the nose down to the lungs.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8nb-p1', type: 'numeric', kind: 'compute',
            prompt: q('Khí xuống tới phổi mang khoảng 44 g hơi nước trong mỗi m³. Giả sử đêm hanh, khí trong phòng chỉ có 8 g mỗi m³. Cả đêm Vy hít vào 3 m³ khí. Mũi và đường thở phải góp thêm bao nhiêu gam nước?', 'Air reaching the lungs carries about 44 g of water vapour per m³. Suppose that on a dry night the room air holds only 8 g per m³. Vy breathes in 3 m³ overnight. How many grams of water must the nose and airways add?'),
            answer: 108, tolerance: 0, unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 132, feedback: q('Khí trong phòng đã có sẵn một ít hơi nước rồi, con trừ phần ấy chưa?', 'The room air already brings some water. Have you taken that away?') },
              { value: 36, feedback: q('Con mới tính cho một mét khối khí.', 'That is for one cubic metre only.') }
            ],
            wrongFeedback: q('Con tìm lượng nước phải góp cho một mét khối trước, rồi xem Vy hít bao nhiêu mét khối.', 'First find the water added to one cubic metre, then see how many cubic metres Vy breathes in.'),
            explain: q('Mỗi mét khối phải thêm 44 − 8 = 36 g. Cả đêm là 36 × 3 = 108 g, hơn nửa cốc nước nhỏ. Lúc thở ra, một phần nước đọng lại trong mũi. Đêm càng hanh, lớp lót càng phải góp nhiều nên càng dễ khô.', 'Each cubic metre needs 44 − 8 = 36 g more. Over the night that is 36 × 3 = 108 g, more than half a small glass. Some of it settles back in the nose as you breathe out. The drier the night, the more the lining must give and the drier it gets.')
          },
          mc('b8nb-p2', 'connect',
            q('Nối với bài Máu và hệ tuần hoàn: mạch bị ép xẹp thì máu khó đi qua. Hình đánh dấu ba chỗ mạch vỡ ở ba người. Phần màu xám là xương. Bóp cánh mũi giúp được ai nhiều nhất?', 'Link to the circulation lesson: blood can hardly pass a squashed vessel. The picture marks broken vessels in three people. The grey part is bone. Who gets the most help from pinching the soft sides?'), [
              [q('Người số 1, chỗ vỡ thấp và ở phía trước', 'Person 1, with the break low down at the front'), q('Ngón tay chỉ ép được những gì nằm giữa hai cánh mũi.', 'Fingers can squeeze only what lies between the soft sides.'), true],
              [q('Người số 2, chỗ vỡ cao và nằm sau xương', 'Person 2, with the break high up behind the bone'), q('Con thử bóp đoạn có xương xem nó có lún vào không.', 'Try squeezing the bony part. Does it give way at all?')],
              [q('Người số 3, chỗ vỡ sâu và gần xuống họng', 'Person 3, with the break deep down near the throat'), q('Từ cánh mũi vào tới chỗ ấy còn xa. Sức ép có tới không?', 'It is a long way in from the soft sides. Does the squeeze reach it?')],
              [q('Cả ba như nhau, vì cùng nằm trong một cái mũi', 'All three equally, as all are inside the same nose'), q('Cùng một mũi, nhưng ngón tay con có chạm ép được mọi chỗ không?', 'The same nose, yes, but can your fingers press on every spot in it?')]
            ], q('May là phần lớn lần chảy máu ở trẻ em nằm ở phía trước như người số 1. Chỗ vỡ sâu phía sau thì ít gặp hơn, máu hay chảy xuống họng và cần bác sĩ cầm giúp.', 'Luckily most nosebleeds in children are at the front, as in person 1. Breaks deep at the back are rarer, often bleed down the throat and need a doctor to stop them.'),
            { svg: figSpots, alt: q('Mũi cắt dọc với ba chấm đỏ. Số 1 thấp ở phía trước, số 2 cao gần xương, số 3 sâu phía sau.', 'A nose cut lengthwise with three red dots. 1 is low at the front, 2 is high near the bone, 3 is deep at the back.') }),
          mc('b8nb-p3', 'find-error',
            q('Tú ngồi hơi cúi, bóp thật chặt đoạn mũi cứng ngang hai mắt, đủ thời gian. Buông ra, máu vẫn chảy như cũ. Tú bảo: “Bóp mũi chẳng có tác dụng gì.” Tú nhầm ở đâu?', 'Tu sits leaning forward and squeezes hard on the stiff part of the nose, level with the eyes, for the full time. After letting go it bleeds as before. Tu says, “Pinching does nothing.” What is the mistake?'), [
              [q('Tú bóp chưa đủ lâu, chỗ ấy phải giữ cả tiếng', 'Tu stopped too soon; that spot needs a whole hour'), q('Bóp thêm một tiếng thì đoạn cứng ấy có lún vào chút nào không?', 'After an hour more, would that stiff part give way at all?')],
              [q('Tú bóp còn nhẹ, phải bóp tới lúc thật đau', 'Tu was too gentle; it must be squeezed until it hurts'), q('Tú đã bóp thật chặt. Con nghĩ xem dưới ngón tay Tú là gì.', 'Tu did squeeze hard. Think about what is under those fingers.')],
              [q('Tú bóp nhầm chỗ, sức ép không tới mạch vỡ', 'Tu pinched the wrong place, so the vessel felt no pressure'), q('Chỗ ấy có xương đỡ, còn mạch hay vỡ thì ở thấp hơn.', 'Bone holds that part firm, and the usual break is lower down.'), true],
              [q('Tú ngồi sai, phải đứng dậy thì bóp mới có ích', 'Tu sat wrongly; pinching only helps when you stand'), q('Đứng hay ngồi thì ngón tay Tú vẫn đang ép vào đâu?', 'Standing or sitting, what are Tu’s fingers pressing on?')]
            ], q('Tú chuyển ngón tay xuống hai cánh mũi rồi tính giờ lại từ đầu. Nếu vẫn chưa cầm thì nhờ người lớn đưa đi khám.', 'Tu should move the fingers down to the soft sides and start the timing again. If it still will not stop, an adult should take Tu to a doctor.')),
          mc('b8nb-p4', 'real-world',
            q('Mai bắt đầu bóp mũi lúc 9 giờ 2 phút. Tới 9 giờ 6 phút, Mai buông tay ra xem, thấy máu còn chảy nên bóp lại ngay. Sớm nhất lúc nào Mai nên buông tay để xem lần nữa?', 'Mai starts pinching at 9:02. At 9:06 Mai lets go to look, sees that it is still bleeding and pinches again at once. What is the earliest time Mai should let go to look again?'), [
              [q('9 giờ 10 phút', '9:10'), q('Lần trước Mai giữ 4 phút và máu còn chảy. Thêm 4 phút nữa có đủ không?', 'Mai held for 4 minutes before and it still bled. Are 4 more enough?')],
              [q('9 giờ 12 phút', '9:12'), q('Con đang cộng cả quãng trước lúc Mai buông tay. Lúc buông ra, cái nút đang hình thành ra sao?', 'You are counting the time before Mai let go. What happened to the forming plug at that moment?')],
              [q('9 giờ 16 phút', '9:16'), q('Phải tính lại từ lúc bóp lần sau.', 'The count starts again from the second pinch.'), true],
              [q('9 giờ 26 phút', '9:26'), q('Đây là giờ của hai lượt bóp liền nhau. Mai có cần đợi tới lúc đó mới xem không?', 'That is the time for two rounds in a row. Must Mai wait that long to look?')]
            ], q('Buông tay ra là máu lại chảy qua chỗ vỡ, nên lượt bóp tính lại từ 9 giờ 6 phút. Mẹo nhỏ: mở một bài hát hay một tập truyện tranh để đỡ sốt ruột mà hé ra xem.', 'Once Mai lets go, blood runs through the break again, so the round starts over at 9:06. A small trick: put on some songs or open a comic, and you will be less tempted to peek.')),
          mc('b8nb-p5', 'what-if',
            q('Máu mũi Huy đã cầm được nửa tiếng. Huy thấy mũi nghèn nghẹt, vướng vướng. Nếu Huy xì một hơi thật mạnh cho thông thì dễ xảy ra chuyện gì nhất?', 'Huy’s nosebleed stopped half an hour ago. The nose feels blocked, as if something is stuck. If Huy gives one very hard blow to clear it, what is most likely to happen?'), [
              [q('Cái nút bịt chỗ vỡ bật ra, máu lại chảy', 'The plug on the break pops off and it bleeds again'), q('Thứ làm Huy thấy vướng có thể chính là thứ đang giữ cho máu ngừng.', 'What feels stuck may be the very thing holding the blood back.'), true],
              [q('Mũi thông hẳn, chỗ vỡ nhờ vậy mau lành hơn', 'The nose clears and the break heals faster'), q('Thông thì dễ chịu thật. Nhưng thứ vừa bay ra khăn giấy là gì?', 'A clear nose feels nice. But what just flew into the tissue?')],
              [q('Không sao cả, nửa tiếng là mạch đã liền lại', 'Nothing, as the vessel has healed in half an hour'), q('Vết xước trên tay con có lành lại trong nửa tiếng không?', 'Does a scratch on your hand heal within half an hour?')],
              [q('Máu bị thổi ngược lên đầu, làm Huy choáng', 'Blood is blown up into the head and Huy feels faint'), q('Xì mũi thì hơi đi ra hay đi ngược vào đầu?', 'When you blow, does air go out or up into the head?')]
            ], q('Thấy vướng thì Huy cứ thở nhẹ, để yên trong 24 giờ. Muốn hắt hơi thì há miệng ra mà hắt hơi. Nếu máu chảy lại thì ngồi xuống, bóp mũi như lần đầu.', 'If it feels blocked, Huy should breathe gently and leave it alone for 24 hours. If a sneeze comes, sneeze with the mouth open. If the bleeding returns, sit down and pinch as before.')),
          mc('b8nb-p6', 'find-error',
            q('Sơn chảy máu cam và đang ngửa mặt lên trời. Một lát sau không thấy giọt nào ở lỗ mũi. Sơn bảo: “Cầm rồi!”, nhưng Sơn cứ phải nuốt liên tục. Sơn nhầm ở đâu?', 'Son has a nosebleed and is facing the sky. After a while no drops appear at the nostrils. “It’s stopped!” says Son, yet Son has to keep swallowing. What is the mistake?'), [
              [q('Máu cầm thật rồi, Sơn nuốt nhiều chỉ vì khát', 'It really has stopped; Son swallows only from thirst'), q('Sơn đâu có uống gì. Vậy Sơn đang nuốt thứ gì?', 'Son is not drinking anything. So what is being swallowed?')],
              [q('Máu cầm thật rồi, nhưng phải ngửa thêm cho chắc', 'It really has stopped, but Son should stay tilted to be safe'), q('Muốn biết máu cầm chưa, nhìn mỗi lỗ mũi lúc này có đủ không?', 'To know whether it has stopped, is looking at the nostrils enough right now?')],
              [q('Máu chưa cầm, nó đang dồn cả lên trán và mắt', 'It has not stopped; the blood is collecting in the forehead'), q('Con nhìn lại hình mũi cắt dọc. Khoang mũi thông xuống đâu?', 'Look at the nose cut lengthwise again. Where does the space lead?')],
              [q('Máu chưa cầm, nó chỉ đổi lối chảy ra phía sau', 'It has not stopped; it only changed course to the back'), q('Phải nuốt liên tục là dấu hiệu Sơn đã bỏ qua.', 'The constant swallowing is the clue Son missed.'), true]
            ], q('Ngửa mặt lên thì khó biết máu còn chảy hay không, ra nhiều hay ít. Sơn nên cúi ra trước, nhổ máu trong miệng ra rồi bóp mũi. Lúc đó nhìn khăn giấy là biết.', 'Facing up, you cannot tell whether it is still bleeding or how much. Son should lean forward, spit out what is in the mouth and pinch. Then the tissue tells the truth.'))
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('b8nb-a1', 'real-world',
            q('Hà ghi sổ sáu ngày (số liệu giả sử). Chấm tròn là có. Dòng cuối là những sáng hôm sau Hà chảy máu mũi. Theo sổ này, thói quen nào đáng nghi nhất?', 'Ha kept a diary for six days (made-up data). A dot means yes. The last row shows when Ha’s nose bled the next morning. Going by this diary, which habit is the most suspicious?'), [
              [q('Đá bóng buổi chiều, vì người nóng thì mạch nở', 'Afternoon football, as a hot body widens the vessels'), q('Con dò ngày 1 và ngày 5: có đá bóng, sáng hôm sau mũi Hà thế nào?', 'Check days 1 and 5: football was played. How was Ha’s nose the next morning?')],
              [q('Bật máy lạnh suốt đêm, vì khí trong phòng bị khô', 'Air conditioning all night, as it dries the room air'), q('Các chấm của hai dòng ấy trùng nhau cả sáu ngày.', 'The dots in those two rows agree on all six days.'), true],
              [q('Thức khuya xem phim, vì thiếu ngủ thì máu loãng', 'Staying up late, as lack of sleep thins the blood'), q('Con dò ngày 2 và ngày 4 ở dòng thức khuya rồi so với dòng cuối.', 'Check days 2 and 4 in that row, then compare them with the last row.')],
              [q('Cả ba như nhau, vì tối nào cũng có ít nhất một thứ', 'All three alike, as every day has at least one of them'), q('Có mặt thôi chưa đủ. Con xem dòng nào khớp với dòng cuối từng ngày.', 'Being there is not enough. Which row matches the last one day by day?')]
            ], q('Hà thử giữ phòng ẩm hơn, bớt giờ chạy máy, rồi ghi sổ tiếp xem có đỡ không. Sáu ngày thì chưa đủ để chắc chắn. Mà bị nhiều lần như thế, Hà nên đi khám và mang theo cuốn sổ.', 'Ha can try keeping the room moister, running the machine for fewer hours and writing on to see if it helps. Six days are not enough to be sure. And with this many nosebleeds Ha should see a doctor and bring the diary.'),
            { svg: figDiary, alt: q('Bảng sáu ngày. Đá bóng: 1, 2, 5. Thức khuya: 3, 4, 6. Máy lạnh: 2, 3, 6. Chảy máu: 2, 3, 6.', 'A table of six days. Football: 1, 2, 5. Late night: 3, 4, 6. Air conditioning: 2, 3, 6. Nosebleed: 2, 3, 6.') }),
          mc('b8nb-a2', 'real-world',
            q('Tranh bóng, Khải ngã đập đầu xuống sân. Mũi rỉ vài giọt máu, bóp một lát là cầm. Khải thấy bình thường và đòi vào đá tiếp. Con làm gì?', 'Going for the ball, Khai falls and hits the head on the ground. A few drops come from the nose and soon stop with pinching. Khai feels fine and wants to play on. What do you do?'), [
              [q('Giữ Khải nghỉ yên, gọi người lớn và 115 ngay', 'Keep Khai resting, get an adult and call 115 now'), q('Điều đáng lo là cú đập, không phải mấy giọt máu.', 'The worry is the blow, not the few drops.'), true],
              [q('Để Khải đá tiếp, vì máu ra ít mà cũng đã cầm', 'Let Khai play on, as it bled little and has stopped'), q('Máu mũi ít có cho con biết bên trong đầu ra sao không?', 'Does a small nosebleed tell you what is going on inside the head?')],
              [q('Đưa Khải về nhà ngủ, sáng mai còn đau mới khám', 'Take Khai home to sleep; see a doctor if it hurts tomorrow'), q('Nếu bên trong đầu có chuyện mà Khải đang ngủ thì ai nhận ra?', 'If something is wrong inside the head, who will notice while Khai sleeps?')],
              [q('Bóp mũi Khải thêm một lượt nữa rồi cho đá tiếp', 'Pinch Khai’s nose for one more round, then play on'), q('Bóp mũi lo được cho cái mũi. Còn cái đầu vừa bị đập?', 'Pinching takes care of the nose. What about the head that was hit?')]
            ], q('Chảy máu mũi sau cú đập vào đầu thì phải để nhân viên y tế xem, dù máu ra ít và bạn thấy khoẻ. Trong lúc chờ, con ngồi cạnh Khải, để ý xem Khải có nôn, choáng, lơ mơ hay nói năng khác thường không rồi báo lại.', 'A nosebleed after a blow to the head must be checked by medical staff, even if there is little blood and your friend feels well. While waiting, stay with Khai and report any vomiting, dizziness, drowsiness or odd speech.')),
          {
            id: 'b8nb-a3', type: 'open', kind: 'explain',
            prompt: q('Giờ ra chơi, Vy chảy máu mũi. Một bạn kéo đầu Vy ngửa ra sau, một bạn vo giấy định nhét vào mũi, mấy bạn khác vừa quay phim vừa cười. Con nói gì và làm gì?', 'At break Vy’s nose starts to bleed. One classmate pulls Vy’s head back, another rolls up paper to push into the nose, and some others film and laugh. What do you say and do?'),
            points: [
              q('Nói với hai bạn kia vì sao không nên ngửa đầu, không nên nhét giấy.', 'Tell the two classmates why not to tilt the head back or stuff in paper.'),
              q('Chỉ Vy cách làm: tư thế nào, bóp chỗ nào, bao lâu, thở ra sao, và nhờ người gọi thầy cô.', 'Show Vy what to do: which position, where to pinch, how long, how to breathe, and send someone for a teacher.'),
              q('Bảo các bạn cất điện thoại, giúp Vy đỡ ngại. Nói khi nào thì phải đi viện.', 'Ask the others to put their phones away and help Vy feel less embarrassed. Say when Vy would need a hospital.')
            ],
            model: q('Đừng kéo đầu Vy ra sau, dễ sặc đấy. Giấy không sạch, đừng nhét. Vy ngồi cúi ra trước chút, bóp hai cánh mũi, thở bằng miệng nha. Tớ canh 10 phút cho. Nam gọi cô giúp tớ. Các cậu cất điện thoại đi, ai chẳng có lần bị. Hai lượt chưa cầm hay Vy choáng thì phải đi viện.', 'Don’t pull Vy’s head back, Vy could choke. No paper, it isn’t clean. Vy, sit and lean forward a bit, pinch the soft sides, breathe through your mouth. I’ll time 10 minutes. Nam, get the teacher. Phones away, it happens to us all. If two rounds fail or Vy feels faint, it’s hospital.'),
            explain: q('Vy bình tĩnh thì mới ngồi yên bóp mũi đủ lâu được. Một người canh giờ, một người gọi thầy cô, một người ngồi cạnh là đã giúp được nhiều. Quay phim bạn lúc bạn đau là làm bạn tổn thương thêm.', 'Vy has to be calm to sit still and pinch for long enough. One person to time, one to fetch a teacher and one to sit close is already a great help. Filming someone who is hurt only hurts them more.')
          }
        ],
        mission: q('Con viết một tờ giấy nhỏ ghi ba việc cần làm khi chảy máu cam và khi nào phải đi viện, rồi dán cạnh tủ thuốc. Sau đó con chỉ cho cả nhà tìm chỗ mềm trên mũi mình và tập ngồi đúng tư thế một lần.', 'Write a small note with three things to do for a nosebleed and when to go to hospital, and stick it by the medicine cabinet. Then show your family how to find the soft part of their own nose and practise the sitting position once.')
      },
      review: {
        cards: [
          { id: 'b8nb-r1', front: q('Vì sao mũi dễ chảy máu?', 'Why does the nose bleed easily?'), back: q('Nhiều mạch máu nhỏ nằm ngay dưới lớp lót mỏng. Khí khô, cảm lạnh, ngoáy mũi, xì mạnh hay va đập làm mạch dễ vỡ.', 'Many tiny vessels lie just under a thin lining. Dry air, colds, picking, hard blowing or a knock can break them.') },
          { id: 'b8nb-r2', front: q('Vì sao bóp mũi thì máu cầm?', 'Why does pinching stop the bleeding?'), back: q('Hai cánh mũi ép vào vách giữa, đè lên mạch vỡ. Máu gần như đứng yên nên đủ thời gian đông lại, bịt chỗ vỡ.', 'The soft sides press on the middle wall and the broken vessel. The blood is held almost still long enough to clot and plug the break.') },
          { id: 'b8nb-r3', front: q('Chảy máu cam thì làm thế nào?', 'What do you do for a nosebleed?'), back: q('Báo người lớn. Ngồi thẳng, hơi cúi ra trước, thở bằng miệng. Bóp chỗ mềm của mũi liền 10 phút. Còn chảy thì bóp thêm một lượt.', 'Tell an adult. Sit up, lean a little forward, breathe through your mouth. Pinch the soft part for 10 minutes without a break. Still bleeding? One more round.') },
          { id: 'b8nb-r4', front: q('Những việc nào nên tránh?', 'What should you avoid?'), back: q('Đừng ngửa đầu, nằm ngửa hay nhét giấy, lá, bông. Cầm rồi thì 24 giờ đừng xì, đừng ngoáy, đừng chạy nhảy.', 'No head back, no lying on your back, no tissue, leaves or cotton in the nose. After it stops: no blowing, picking or hard play for 24 hours.') },
          { id: 'b8nb-r5', front: q('Khi nào đi viện, khi nào đi khám?', 'When is it hospital, and when a doctor’s visit?'), back: q('Tới viện hoặc gọi 115 ngay: hai lượt bóp chưa cầm, sau cú đập đầu, ra rất nhiều, choáng, tái, khó thở. Hay bị, có vết bầm lạ, dưới 2 tuổi: đi khám. Uống thuốc chống đông máu: gọi bác sĩ ngay.', 'Hospital or 115 at once: two rounds fail, after a blow to the head, a lot of blood, faint, pale or short of breath. Often, odd bruises or under age 2: see a doctor. On blood thinners: call the doctor right away.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
