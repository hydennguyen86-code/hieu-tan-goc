/* b8-otter-river — v1 (extension of Grade 8 ecosystems: why wild otters returned to a city river).
 * Nguồn đã đọc (2026-12-31):
 * - Tạp chí Journal of Mammalogy 2023, pmc.ncbi.nlm.nih.gov/articles/PMC10243989/ [trích]:
 *   một gia đình rái cá ở lại từ năm 1998; năm 2017 ít nhất 79 con, 11 đàn; đầu năm 2021 ít nhất 170 con, 17 đàn; xe cán là nguyên nhân chết chính.
 * - Đại học Quốc gia Singapore 2016, www.science.nus.edu.sg/wp-content/uploads/sites/11/2024/07/64rbz290-301.pdf [trích]:
 *   soi 181 mẫu phân, chừng 92% là cá, 8% là tôm.
 * - NParks Singapore, avs.nparks.gov.sg/wildlife/encountering-wildlife/otters/ [trích]:
 *   rái cá từng biến mất vì nước bẩn, về lại sau khi dọn sạch sông và cá đông lên; đứng xa, đừng sờ, đừng rượt, đừng cho ăn.
 * - Nhóm chuyên gia rái cá IUCN 2016, iucnosgbull.org/Volume33/Theng_Sivasothil_2016.html [trích]:
 *   chỗ nghỉ và hang thường ở bờ thoải, cao ráo, có cây cỏ che, ít người quấy rầy.
 * - AN TOÀN: NHS, www.nhs.uk/conditions/animal-and-human-bites/ [trích]:
 *   thú cắn thì rửa xà bông và nước, đi khám. Gọi 115 hoặc 113 khi máu chảy nhiều (QĐ 1166/QĐ-TTg).
 * - Video (xác nhận 2027-01-02): Bảo Vệ Động Vật Hoang Dã - Wildlife Protection (youtube.com/watch?v=Ui7A3VroL4A);
 *   City Echoes (youtube.com/watch?v=z6hkSl9Js-g).
 * Quy ước: mọi số đo trong câu hỏi, bảng so sánh, trò chơi và nhân vật đều là giả sử (ghi rõ trên màn hình), trừ hai nhóm số thật có nguồn. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-otter-river/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, poly = D.poly,
    otter = D.otter, fish = D.fish, weed = D.weed, citySkyline = D.citySkyline,
    grassBank = D.grassBank, riverStrip = D.riverStrip, shrimpIcon = D.shrimpIcon,
    checkMark = D.checkMark;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#ea580c',
    GREY = '#cbd5e1', CONCRETE = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|km|kg|câu|đàn|con|ngày|tháng|năm|lượt|giờ|phút|buổi|mức|ao|hộp|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|km|kg|cases?|families|otters?|days?|months?|years?|cars?|hours?|minutes?|sessions?|levels?|ponds?|boxes?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function put(right, wrong, pos) {
    var out = wrong.slice();
    out.splice(pos, 0, right);
    return out;
  }

  /* ---------- Lesson figures (Rule 91) ---------- */
  var figHook = card(
    lab(200, 26, 'rái cá trên sông giữa phố', 'otters on a city river', BLUE) +
    citySkyline(36, 56, 328, 56) +
    riverStrip(36, 118, 328, 66, false) +
    grassBank(36, 98, 170, 56) +
    otter(106, 110, 0.95) + otter(266, 146, 0.85, { flip: true }) +
    fish(212, 160, 0.65) +
    lab(200, 224, 'nhờ đâu chúng quay về?', 'what brought them back?', RED),
    256
  );

  var figFoodChain = card(
    lab(200, 26, 'chuỗi thức ăn dưới sông', 'river food chain', BLUE) +
    rect(20, 68, 72, 92, '#f0fdf4', GREEN, 2, 10) + weed(56, 148, 48) +
    S.arrow(94, 114, 114, 114, LINE, 3) +
    rect(116, 68, 72, 92, '#eff6ff', SURF, 2, 10) + shrimpIcon(152, 114, 1.5) +
    S.arrow(190, 114, 210, 114, LINE, 3) +
    rect(212, 68, 72, 92, '#eff6ff', BLUE, 2, 10) + fish(248, 114, 1.3) +
    S.arrow(286, 114, 306, 114, LINE, 3) +
    rect(308, 68, 76, 92, '#fefce8', ORANGE, 2, 10) + otter(346, 116, 0.85) +
    lab(200, 220, 'rong → tôm → cá → rái cá', 'algae → shrimp → fish → otter', INK),
    256
  );

  var figDirtyRiver = card(
    lab(200, 26, 'hồi sông ô nhiễm nặng', 'when the river was dirty', ORANGE) +
    citySkyline(36, 56, 328, 46) +
    riverStrip(36, 104, 328, 78, true) +
    rect(46, 66, 34, 38, SLATE, LINE, 1.6, 2) +
    path('M80,90 H114 V112', '#78716c', 7, ' stroke-linecap="round"') +
    dot(150, 142, 4, '#64748b') + dot(220, 152, 5, '#64748b') + dot(288, 138, 4, '#64748b') +
    lab(200, 224, 'ít oxygen, hết rong và cá', 'low oxygen, no algae or fish', RED),
    256
  );

  var figCleanOrder = card(
    lab(200, 26, 'sông sạch, tầng dưới về', 'clean river: base first', GREEN) +
    riverStrip(36, 64, 328, 118, false) +
    weed(68, 174, 36) + weed(110, 174, 32) +
    shrimpIcon(156, 154, 1.2) +
    fish(216, 134, 1.0) + fish(256, 150, 0.9, true) +
    otter(314, 104, 0.95, { flip: true }) +
    lab(200, 224, 'rong → cá đông → rái cá về', 'algae → fish → otters return', BLUE),
    256
  );

  var figThreeNeeds = card(
    lab(200, 26, 'ba thứ rái cá cần cùng lúc', 'three needs at once', BLUE) +
    rect(18, 62, 112, 108, '#eff6ff', SURF, 2, 10) + fish(74, 102, 1.2) + fish(74, 132, 0.95, true) +
    rect(144, 62, 112, 108, '#f0fdf4', GREEN, 2, 10) + grassBank(154, 92, 92, 58) + otter(196, 118, 0.72) +
    rect(270, 62, 112, 108, '#fefce8', ORANGE, 2, 10) +
    path('M284,136 Q326,84 368,136', SURF, 10, ' stroke-linecap="round"') +
    lab(74, 212, 'cá ăn', 'fish food', BLUE) +
    lab(200, 212, 'chỗ nghỉ', 'rest spot', GREEN) +
    lab(326, 212, 'lối đi', 'swim path', ORANGE),
    256
  );

  var figMangrove = card(
    lab(200, 26, 'bơi từ rừng ngập mặn sang', 'swimming from mangroves', GREEN) +
    riverStrip(36, 118, 328, 64, false) +
    grassBank(36, 78, 116, 58) +
    dot(64, 86, 16, GREEN, LINE) + dot(96, 90, 14, '#22c55e', LINE) +
    citySkyline(226, 60, 138, 56) +
    otter(178, 144, 0.92) +
    S.arrow(218, 144, 272, 144, BLUE, 3.6) +
    lab(200, 224, 'tự bơi về khi sông có cá', 'swam back once fish grew', INK),
    256
  );

  /* figRealNum: exact layout box1 y=62 h=58 text y=86; box2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 34, 'hai nhóm số thật có nguồn', 'two sourced facts', INK) +
    rect(18, 62, 364, 58, '#ffffff', SURF, 2, 10) +
    lab(200, 86, 'từ 1 đàn lên 170 con', '1 family, then 170 otters', BLUE) +
    rect(18, 132, 364, 58, '#ffffff', ORANGE, 2, 10) +
    lab(200, 154, '92% là cá, 8% là tôm', '92% fish, 8% shrimp', ORANGE),
    208
  );

  var figSummary = card(
    riverStrip(16, 98, 166, 60, true) +
    path('M200,16 V164', GREY, 2) +
    riverStrip(218, 98, 166, 60, false) +
    grassBank(218, 72, 92, 46) +
    weed(248, 154, 22) + fish(288, 136, 0.72) + otter(332, 114, 0.8, { flip: true }) +
    checkMark(364, 34) +
    lab(100, 184, 'sông ô nhiễm', 'dirty river', ORANGE) +
    lab(300, 184, 'sông sạch lại', 'clean river', GREEN) +
    lab(100, 244, 'hết cá, bỏ đi', 'no fish, gone', RED) +
    lab(300, 244, 'có cá, về lại', 'fish, return', BLUE),
    292
  );

  /* ---------- Question figures — neutral, single '?' at end, no leaked answers ---------- */
  var figC1 = card(
    lab(200, 26, 'hai con kênh sạch nhiều cá', 'two clean fish-rich canals', BLUE) +
    riverStrip(18, 116, 154, 56, false) +
    rect(18, 62, 24, 110, CONCRETE, LINE, 2) + rect(148, 62, 24, 110, CONCRETE, LINE, 2) +
    fish(94, 146, 0.7) +
    path('M200,56 V186', GREY, 2) +
    riverStrip(218, 116, 164, 56, false) +
    grassBank(218, 74, 88, 56) +
    otter(262, 102, 0.72) + fish(336, 146, 0.7, true) +
    lab(100, 214, 'kênh A: tường', 'canal A: wall', INK) +
    lab(300, 214, 'kênh B: ở?', 'canal B?', RED),
    256
  );

  var figC2 = card(
    lab(200, 26, 'kiểm ảnh hưởng tiếng ồn', 'test effect of noise', BLUE) +
    riverStrip(40, 128, 320, 48, false) +
    grassBank(40, 88, 160, 54) +
    otter(116, 112, 0.85) +
    rect(246, 74, 34, 34, '#e2e8f0', LINE, 2, 6) +
    path('M236,84 Q226,91 236,98 M226,78 Q214,91 226,104', ORANGE, 2.4, ' stroke-linecap="round"') +
    rect(306, 74, 34, 24, '#cbd5e1', LINE, 2, 4) + dot(323, 86, 5, INK) +
    lab(200, 220, 'cách thử nào chắc nhất?', 'which test is surest?', RED),
    256
  );

  var figP1 = card(
    lab(200, 26, 'cuối chuỗi thức ăn dưới nước', 'end of water food chain', BLUE) +
    riverStrip(40, 74, 320, 104, false) +
    weed(72, 170, 34) + shrimpIcon(138, 144, 1.3) + fish(218, 130, 1.15) +
    rect(278, 96, 66, 62, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="5 4"') +
    same(311, 138, '?', RED, 32) +
    lab(200, 220, 'con nào đứng cuối chuỗi?', 'which stands at the end?', RED),
    256
  );

  var figP2 = card(
    lab(200, 26, 'thả rái cá vào kênh hôi', 'put otters in foul canal', RED) +
    riverStrip(40, 114, 320, 62, true) +
    otter(178, 128, 0.95) +
    lab(200, 220, 'bạn Lam nhầm ở đâu?', 'where is Lam wrong?', RED),
    256
  );

  var figP3 = card(
    lab(200, 26, 'sông sạch nhưng gần hết cá', 'clean river, few fish left', BLUE) +
    riverStrip(40, 112, 320, 64, false) +
    grassBank(40, 76, 130, 50) +
    otter(106, 102, 0.85) +
    lab(200, 220, 'đàn rái cá sẽ ra sao?', 'what happens to otters?', RED),
    256
  );

  /* figP4: MUST NOT contain 630, 63, 105, 90 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    lab(100, 86, '6 đàn', '6 families', BLUE) +
    lab(300, 86, '7 con / đàn', '7 per family', BLUE) +
    lab(100, 154, '1,5 kg / ngày', '1.5 kg / day', ORANGE) +
    lab(300, 154, '10 ngày', '10 days', ORANGE) +
    lab(200, 224, 'tổng bao nhiêu kg cá?', 'how many kg of fish?', RED),
    256
  );

  /* figP5: 5 empty numbered boxes only */
  var figP5 = card(
    rect(14, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(41, 102, '1', BLUE, 26) +
    S.arrow(72, 93, 88, 93, LINE, 3) +
    rect(92, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(119, 102, '2', BLUE, 26) +
    S.arrow(150, 93, 166, 93, LINE, 3) +
    rect(170, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(197, 102, '3', BLUE, 26) +
    S.arrow(228, 93, 244, 93, LINE, 3) +
    rect(248, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(275, 102, '4', BLUE, 26) +
    S.arrow(306, 93, 322, 93, LINE, 3) +
    rect(326, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(353, 102, '5', BLUE, 26),
    190
  );

  /* figP6: neutral 4-row table, header "Khúc nào hợp cả hai mức?" */
  var P6_ROWS = [
    ['A', '58', '140'],
    ['B', '9', '12'],
    ['C', '47', '20'],
    ['D', '24', '85']
  ];
  var figP6 = card(
    lab(200, 28, 'Khúc nào hợp cả hai mức?', 'Which fits both limits?', BLUE) +
    lab(62, 74, 'Khúc', 'Spot', SLATE) +
    lab(194, 74, 'Cá (kg)', 'Fish (kg)', SLATE) +
    lab(326, 74, 'Xe / giờ', 'Cars / h', SLATE) +
    P6_ROWS.map(function (r, idx) {
      var y = 104 + idx * 52;
      return rect(16, y, 368, 44, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-stretch="' + r[0] + '" data-fish="' + r[1] + '" data-cars="' + r[2] + '"') +
        same(62, y + 30, r[0], INK, 22) +
        same(194, y + 30, r[1], BLUE, 22) +
        same(326, y + 30, r[2], BLUE, 22);
    }).join(''),
    324
  );

  var figA1 = card(
    lab(200, 26, 'hồ vắng rái cá hai tháng nay', 'no otters in park lake', RED) +
    riverStrip(20, 108, 126, 66, false) + otter(74, 134, 0.72) +
    rect(146, 100, 48, 76, CONCRETE, LINE, 2) +
    path('M158,108 V168 M166,108 V168 M174,108 V168 M182,108 V168', INK, 2.4) +
    riverStrip(194, 108, 186, 66, false) +
    fish(256, 146, 0.68) + fish(316, 136, 0.68, true) +
    lab(200, 220, 'nghi gì và kiểm thế nào?', 'what to suspect and test?', RED),
    256
  );

  var figA2 = card(
    lab(200, 26, 'thử căng lưới giữ cá ao', 'test net over fish pond', BLUE) +
    rect(26, 68, 152, 98, '#ffffff', SLATE, 2, 8) +
    riverStrip(34, 106, 136, 52, false) +
    path('M34,94 H170 M54,94 V106 M82,94 V106 M110,94 V106 M138,94 V106', LINE, 1.8) +
    fish(86, 134, 0.68) + fish(126, 136, 0.68, true) +
    rect(222, 68, 152, 98, '#ffffff', SLATE, 2, 8) +
    riverStrip(230, 106, 136, 52, false) +
    fish(282, 134, 0.68) + fish(322, 136, 0.68, true) +
    lab(102, 214, '3 ao có lưới', '3 netted', INK) +
    lab(298, 214, '3 ao không?', '3 open?', RED),
    256
  );

  /* figA3: strictly neutral grey/slate/white — NO green, blue, purple, orange, or brown cues */
  var figA3 = card(
    lab(200, 26, 'em đòi mua rái cá con', 'sibling wants pet otter', INK) +
    rect(116, 58, 168, 114, '#ffffff', '#475569', 2.4, 12) +
    rect(134, 72, 132, 76, '#e2e8f0', '#64748b', 1.6, 6) +
    oval(200, 114, 24, 12, '#64748b', '#334155') +
    dot(224, 108, 9, '#64748b', '#334155') +
    dot(227, 106, 1.8, '#ffffff') +
    lab(200, 220, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    256
  );

  var altChain = q('Chuỗi thức ăn gồm bốn khung nối mũi tên: rong xanh, tôm, cá xanh đậm và rái cá nâu.', 'Four boxes linked by arrows: green algae, shrimp, dark-blue fish, and brown otter.');
  var altCleanOrder = q('Dòng sông xanh có rong xanh ở đáy, tôm, đàn cá và rái cá bơi phía trên.', 'Clean blue river with green algae at the bottom, shrimp, fish, and an otter above.');
  var altThreeNeeds = q('Ba khung cạnh nhau: cá làm thức ăn, bờ cỏ làm chỗ nghỉ và dòng nước làm lối bơi.', 'Three boxes side by side: fish for food, grassy bank for rest, and waterway for travel.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ---------- Questions (11 total: c1, c2, p1..p6, a1..a3) ---------- */
  var Q_C1 = mc('b8ke-c1', 'explain',
    q('Giả sử hai kênh sạch, cá nhiều như nhau. Kênh A tường bê tông dựng đứng; kênh B bờ đất thoải, cỏ rậm. Rái cá chỉ ở và nuôi con bên kênh B. Vì sao?',
      'Suppose two clean canals have equal fish. Canal A has vertical concrete walls; Canal B has gentle grassy earth banks. Otters settle and raise pups only at Canal B. Why?'),
    put(
      [q('Bờ đất thoải, cỏ rậm có chỗ leo lên, lăn khô lông, đào hang và nấp nuôi con.', 'Gentle grassy banks let otters climb out, dry fur, dig dens, and hide pups.'),
        q('Tường bê tông dựng đứng không cho rái cá leo lên nghỉ hay làm hang kín nuôi con.', 'Vertical concrete walls leave no place to climb out, rest, or shelter pups.'), true],
      [
        [q('Rái cá cần ăn thêm thật nhiều cỏ tươi mọc dọc bờ kênh B để đủ chất nuôi con.', 'Otters need to eat lots of fresh grass along Canal B to feed their pups.'),
          q('Trong chuỗi thức ăn, món chính của rái cá là gì?', 'In the food chain, what is an otter’s main food?')],
        [q('Tường bê tông ở kênh A làm đàn cá bơi nhanh gấp đôi nên rái cá không bắt được con nào.', 'Concrete walls in Canal A make fish swim twice as fast so otters catch none.'),
          q('Đề nói cá hai kênh ra sao? Còn bờ hai kênh thì sao?', 'What does the question say about fish in both canals? And about the banks?')],
        [q('Cỏ rậm ven bờ nhả nhiều oxygen xuống nước giúp rái cá thở dưới nước lâu hơn.', 'Thick bank grass releases extra oxygen into the water so otters breathe underwater longer.'),
          q('Rái cá lấy oxygen từ nước hay từ không khí?', 'Does an otter get oxygen from water or from air?')]
      ], 2),
    q('Ngoài cá để ăn, rái cá còn cần chỗ nghỉ kín đáo để lăn khô lông, đào hang và nuôi con. Bờ đất thoải, cỏ rậm đáp ứng được điều đó, còn tường bê tông dựng đứng thì không.',
      'Besides fish, otters need sheltered banks to dry their fur, make dens, and raise pups. Gentle grassy earth banks provide that, while vertical concrete walls do not.'),
    { svg: figC1, alt: q('Kênh A có hai tường bê tông đứng hai bên; kênh B có bờ đất thoải, cỏ rậm và rái cá nằm nghỉ.', 'Canal A has vertical concrete walls; Canal B has gentle grassy banks with an otter resting.') });

  var Q_C2 = mc('b8ke-c2', 'real-world',
    q('Giả sử muốn biết riêng TIẾNG ỒN có làm rái cá rời chỗ nghỉ sớm không. Cách thử nào chắc nhất?',
      'Suppose researchers want to check only whether NOISE makes otters leave a rest spot early. Which test is surest?'),
    put(
      [q('Phát 4 mức tiếng xe từ loa nhỏ, mỗi mức 3 buổi, cùng chỗ, cùng giờ; máy quay ghi số phút ở lại.', 'Play 4 noise levels, 3 sessions each, same spot and hour, filming stay time.'),
        q('Giữ nguyên chỗ và giờ, chỉ đổi mức tiếng và đo lặp lại bằng máy quay giúp tách riêng tác động của tiếng ồn.', 'Keeping place and hour fixed while repeating filmed sessions isolates the effect of noise.'), true],
      [
        [q('Phát 4 mức tiếng xe khác nhau nhưng mỗi mức lại đem thử ở một con sông khác nhau.', 'Play 4 traffic noise levels, testing each level at a completely different river.'),
          q('Sông cũng khác nhau thì rái cá bỏ đi là do tiếng ồn hay do sông?', 'If the rivers differ too, did noise or the river drive them off?')],
        [q('Giữ nguyên 1 mức tiếng xe duy nhất, chỉ đổi 4 khung giờ sáng trưa chiều tối khác nhau.', 'Keep 1 single traffic noise level and change across 4 times of day.'),
          q('Cách này đổi thứ gì? Đề muốn biết về thứ gì?', 'What does this test change? What does the question ask about?')],
        [q('Đứng hỏi người đi bộ xem những hôm đường ồn họ có thấy rái cá ghé bờ không.', 'Ask walkers whether they saw otters on noisy days.'),
          q('Nhớ lại thì có biết chúng ở mấy phút không?', 'Can memory tell you how many minutes they stayed?')]
      ], 0),
    q('Muốn biết riêng ảnh hưởng của tiếng ồn, phải giữ nguyên địa điểm và khung giờ, chỉ đổi 4 mức tiếng, lặp 3 buổi mỗi mức và dùng máy quay ghi chính xác số phút ở lại.',
      'To test noise alone, keep spot and hour fixed, vary only 4 noise levels across 3 sessions each, and film exact minutes stayed.'),
    { svg: figC2, alt: q('Bờ cỏ ven sông có rái cá đang nghỉ, phía xa đặt loa nhỏ và máy quay.', 'Grassy riverbank with a resting otter, plus a small speaker and camera farther back.') });

  var Q_P1 = mc('b8ke-p1', 'connect',
    q('Nối với bài Hệ sinh thái. Con nào cũng đứng cuối chuỗi thức ăn ở nơi nó sống, giống rái cá ở sông?',
      'Link to Ecosystems. Which animal also stands at the end of its habitat food chain, like otters in a river?'),
    put(
      [q('Con cá sấu lớn săn cá và thú nhỏ trong đầm nước.', 'A large crocodile hunting fish and small animals in a marsh.'),
        q('Cá sấu lớn là sinh vật tiêu thụ ăn nhiều loài khác và hầu như không có loài săn lại nó.', 'A large crocodile eats other animals and sits near the end of its marsh food chain.'), true],
      [
        [q('Con ốc nhỏ bám trên tảng đá gặm lớp rong xanh.', 'A small snail clinging to stones and grazing green algae.'),
          q('Có con nào ăn lại ốc nhỏ không?', 'Does anything eat the small snail?')],
        [q('Con tép nhỏ sống gần đáy nước ăn các vụn lá cây mục.', 'A tiny shrimp near the bottom feeding on bits of rotting leaves.'),
          q('Có con nào ăn lại tép không?', 'Does anything eat the shrimp?')],
        [q('Con cá trắm cỏ bơi dọc bờ nhai các ngọn cỏ nước tươi.', 'A grass carp swimming along the bank chewing fresh water grass.'),
          q('Cá trắm ăn cỏ thì nó đứng gần đầu hay gần cuối chuỗi?', 'If it eats plants, is it near the start or the end of the chain?')]
      ], 1),
    q('Trong chuỗi thức ăn của đầm nước, cá sấu lớn là động vật săn mồi đứng cuối chuỗi, giống vị trí của rái cá trong chuỗi thức ăn ở sông.',
      'In a marsh food chain, a large crocodile is a top predator at the end of the chain, matching the otter’s place in a river.'),
    { svg: figP1, alt: q('Chuỗi thức ăn dưới nước có rong, tôm, cá và một ô trống có dấu hỏi ở cuối.', 'Underwater food chain with algae, shrimp, fish, and an empty question-mark box at the end.') });

  var Q_P2 = mc('b8ke-p2', 'find-error',
    q('Bạn Lam nói: "Mua rái cá thả xuống con kênh đang hôi đen thì kênh sẽ tự sạch". Bạn Lam nhầm ở đâu?',
      'Lam says: "Buy otters and release them into a foul black canal so the canal will clean itself." Where is Lam wrong?'),
    put(
      [q('Rái cá cần nước sạch và có cá trước mới sống được; thả vào kênh hôi nó sẽ đói và bệnh.', 'Otters need clean water and fish first; released into a foul canal they starve and fall ill.'),
        q('Rái cá là kết quả của sông đã sạch và có cá, không phải loài lọc rác hay chất bẩn.', 'Otters return after water is clean and fish recover; they do not filter dirty water.'), true],
      [
        [q('Phải thả thật đông nhiều đàn rái cá cùng lúc thì con kênh hôi mới kịp sạch nhanh.', 'You must release many otter families at once so the foul canal cleans fast.'),
          q('Ở kênh hôi, cả đàn đông đó sẽ ăn gì?', 'What would all those otters eat in a foul canal?')],
        [q('Rái cá chỉ làm sạch được sông nước chảy xiết chứ không làm sạch được kênh nước đứng.', 'Otters only clean fast-flowing rivers, not still canals.'),
          q('Rái cá làm gì với chất bẩn trong nước?', 'What does an otter do with dirt in the water?')],
        [q('Chỉ cần vớt bớt túi nhựa trên mặt kênh rồi thả rái cá ngay là kênh sẽ trong xanh.', 'Just skim plastic bags off the surface and release otters right away to make it clear.'),
          q('Hết túi nhựa rồi thì nước đã có đủ oxygen và cá chưa?', 'With the bags gone, does the water have enough oxygen and fish yet?')]
      ], 3),
    q('Rái cá không lọc chất bẩn. Phải xử lí nguồn thải cho nước sạch, rong và cá sống lại trước; nếu thả vào kênh hôi không có cá, rái cá sẽ đói và bệnh.',
      'Otters do not clean dirty water. Pollution must be stopped so algae and fish recover first; released into a foul fishless canal, otters starve and get sick.'),
    { svg: figP2, alt: q('Con kênh nước màu nâu xám đục có một con rái cá bơi giữa dòng.', 'A grey-brown polluted canal with an otter swimming in the middle.') });

  var Q_P3 = mc('b8ke-p3', 'what-if',
    q('Giả sử một trận dịch làm cá trong khúc sông chết gần hết, còn nước vẫn sạch và bờ cỏ như cũ. Vài tháng sau, điều gì dễ thấy nhất ở đàn rái cá?',
      'Suppose a disease kills almost all fish in a river stretch, while water stays clean and banks stay grassy. Months later, what is most likely for the otters?'),
    put(
      [q('Đàn thiếu ăn, đẻ ít đi và kéo nhau bơi sang khúc sông khác còn cá.', 'The family goes hungry, has fewer pups, and moves to another stretch with fish.'),
        q('Gần như toàn bộ thức ăn của rái cá là cá, nên mất cá khiến kích thước quần thể tại chỗ giảm mạnh.', 'Because otters eat mostly fish, losing fish forces them to breed less and move elsewhere.'), true],
      [
        [q('Đàn ở yên chỗ cũ và chuyển sang ăn rong xanh ven bờ cho tới khi cá có lại.', 'They stay put and switch to eating green river algae until fish return.'),
          q('Rái cá có sống được bằng rong không?', 'Can an otter live on algae?')],
        [q('Đàn vẫn đông như cũ vì nước sông vẫn sạch và bờ cỏ vẫn rậm.', 'The family stays just as large because the water is clean and grass is thick.'),
          q('Nước và bờ vẫn tốt, còn món ăn chính thì sao?', 'Water and banks are fine, but what about their main food?')],
        [q('Đàn rái cá tự nhân đôi số con để chia nhau lặn tìm mấy con cá còn sót.', 'The otters double their numbers so they can search harder for leftover fish.'),
          q('Thiếu ăn thì một quần thể dễ đông lên hay ít đi?', 'When food runs short, does a population tend to grow or shrink?')]
      ], 0),
    q('Thức ăn của rái cá chủ yếu là cá. Khi cá chết gần hết, dù nước sạch và bờ cỏ còn nguyên, đàn rái cá vẫn thiếu ăn, sinh sản ít đi và di chuyển sang khúc sông khác.',
      'Otters rely mostly on fish. When fish nearly vanish, even clean water and grassy banks cannot keep them there—they breed less and move to stretches with fish.'),
    { svg: figP3, alt: q('Khúc sông nước xanh sạch và bờ cỏ có rái cá nhưng dưới nước không thấy cá.', 'Clean blue river and grassy bank with an otter, yet no fish visible underwater.') });

  var Q_P4 = {
    id: 'b8ke-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử một con sông có 6 đàn rái cá, mỗi đàn 7 con. Mỗi con ăn 1,5 kg cá một ngày. Cả sông cần bao nhiêu kg cá cho rái cá ăn trong 10 ngày?',
      'Suppose a river has 6 otter families with 7 otters each. Each otter eats 1.5 kg of fish a day. How many kg of fish do all otters need in 10 days?'),
    figure: { svg: figP4, alt: q('Bốn ô số giả sử: 6 đàn, 7 con mỗi đàn, 1,5 kg mỗi ngày và 10 ngày.', 'Four assumed data tiles: 6 families, 7 per family, 1.5 kg per day, and 10 days.') },
    answer: 630, tolerance: 0, unit: q('kg', 'kg'),
    commonErrors: [
      { value: 63, feedback: q('Số này là của mấy ngày? Đề hỏi mấy ngày?', 'How many days is this for? How many does the question ask about?') },
      { value: 105, feedback: q('Số này là của mấy đàn? Trên sông có mấy đàn?', 'How many families is this for? How many live on the river?') },
      { value: 90, feedback: q('Lượng ăn đề cho là của một con hay của cả đàn?', 'Is the given daily food for one otter or for a whole family?') }
    ],
    wrongFeedback: q('Con đã dùng đủ mọi số liệu trong đề chưa, còn sót thứ nào không?', 'Have you used every number given, or is one left out?'),
    hint: q('Lượng cá đề cho tính cho ai và trong bao lâu? Đề hỏi cho ai và trong bao lâu?', 'Who and how long is the given fish amount for? Who and how long does the question ask about?'),
    explain: q('Tổng số rái cá là 6 × 7 = 42 con. Một ngày chúng ăn 42 × 1,5 = 63 kg cá. Trong 10 ngày cần 63 × 10 = 630 kg cá.',
      'Total otters: 6 × 7 = 42. Daily fish: 42 × 1.5 = 63 kg. Over 10 days: 63 × 10 = 630 kg.')
  };

  var Q_P5 = {
    id: 'b8ke-p5', type: 'order', kind: 'explain',
    prompt: q('Hãy xếp 5 chặng sau theo đúng thứ tự xảy ra khi một con sông bẩn được phục hồi và rái cá quay về.',
      'Put these 5 stages in order as a polluted river recovers and wild otters return.'),
    figure: { svg: figP5, alt: q('Năm ô số trống từ 1 tới 5 nối bằng mũi tên.', 'Five empty numbered boxes from 1 to 5 linked by arrows.') },
    items: [
      { text: q('Xưởng và nhà dân ngưng xả chất bẩn xuống sông', 'Factories and homes stop dumping waste into the river') },
      { text: q('Nước sạch dần, lượng oxygen trong nước nhiều lên', 'Water clears gradually and dissolved oxygen rises') },
      { text: q('Rong và các sinh vật bé trong nước sống lại', 'Algae and tiny water organisms recover') },
      { text: q('Các loài cá có đủ thức ăn nên đông dần lên', 'Fish find enough food and grow abundant') },
      { text: q('Rái cá tới bắt cá rồi ở lại lâu dài', 'Otters arrive to catch fish and stay') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    hint: q('Với mỗi chặng, phải có thứ gì sẵn trong sông thì chặng đó mới xảy ra được?', 'For each step, what must already be in the river before it can happen?'),
    explain: q('Ngưng xả bẩn giúp nước sạch và tăng oxygen; tiếp theo rong và vật bé sống lại, rồi cá đông lên, sau cùng rái cá mới tới bắt cá và ở lại.',
      'Stopping waste lets water clear and oxygen rise; algae and tiny life return, fish grow abundant, and finally otters arrive and stay.')
  };

  var Q_P6 = mc('b8ke-p6', 'real-world',
    q('Giả sử bảng so 4 khúc sông (cá 9 tới 58 kg; xe 12 tới 140 lượt/giờ). Thành phố cần cá ít nhất 40 kg mỗi 100 m và xe nhiều nhất 30 lượt/giờ. Chọn khúc nào?',
      'Suppose a table compares 4 stretches (fish 9 to 58 kg; cars 12 to 140/h). The city needs at least 40 kg fish per 100 m and at most 30 cars/h. Which fits?'),
    put(
      [q('Khúc C, vì cá 47 kg (đủ 40 kg) và xe 20 lượt (không quá 30).', 'Stretch C, because 47 kg of fish is at least 40 kg and 20 cars is within 30.'),
        q('Khúc C là nơi duy nhất vừa đủ cá ăn vừa đủ yên tĩnh theo hai mức thành phố đặt ra.', 'Stretch C is the only spot meeting both the fish and low-traffic limits.'), true],
      [
        [q('Khúc A, vì có 58 kg cá mỗi 100 m, nhiều cá nhất trong cả bốn khúc sông.', 'Stretch A, because 58 kg of fish per 100 m is the highest in the table.'),
          q('Cột cá thì đạt, còn cột xe thì sao?', 'The fish column passes, but what about cars?')],
        [q('Khúc B, vì chỉ có 12 lượt xe mỗi giờ, yên tĩnh nhất bảng.', 'Stretch B, because 12 cars per hour is the quietest stretch in the table.'),
          q('Cột xe thì đạt, còn cột cá thì sao?', 'The car column passes, but what about fish?')],
        [q('Khúc D, vì cả 24 kg cá lẫn 85 lượt xe đều nằm ở khoảng giữa của bảng.', 'Stretch D, because both 24 kg of fish and 85 cars sit near the middle of the table.'),
          q('Đặt từng số của khúc D cạnh mức cần có, số nào đạt?', 'Put each Stretch D number beside its limit. Which one passes?')]
      ], 2),
    q('Khúc A quá nhiều xe, khúc B quá ít cá, khúc D hỏng cả hai. Chỉ khúc C đạt: cá 47 kg, hơn mức 40 kg, và xe 20 lượt, dưới mức 30 lượt.', 'Stretch A has too many cars, B too few fish, and D fails both. Only C passes: 47 kg is above 40 kg and 20 cars is below 30.'),
    { svg: figP6, alt: q('Bảng bốn khúc sông A, B, C, D với cột cá (kg) và cột xe mỗi giờ.', 'Table of four river stretches A, B, C, D with fish (kg) and cars per hour.') });

  var Q_A1 = mc('b8ke-a1', 'real-world',
    q('Giả sử hồ công viên 2 tháng nay vắng hẳn rái cá dù nước, cá, cỏ vẫn như cũ và ngoài sông vẫn có đàn; chỉ cống nối mới gắn song sắt khít. Nghi gì và kiểm thế nào?',
      'Suppose a park lake has had no otters for 2 months even though water, fish, and grass are unchanged and otters remain in the river; only the linking culvert got tight iron bars. What to suspect and test?'),
    put(
      [q('Nghi song sắt chặn lối đi; thay song thưa vẫn chặn rác to, đặt máy quay đếm 2 tháng trước và sau so với cống giữ nguyên.', 'Suspect bars block entry; widen bars, film 2 months before and after vs. a control culvert.'),
        q('So sánh lượt ghé trước và sau khi nới thưa song sắt với một cống đối chứng giúp kiểm chứng đúng nguyên nhân.', 'Comparing filmed visits before and after widening bars against an unchanged culvert tests the cause.'), true],
      [
        [q('Nghi người đi dạo ban đêm đông hơn làm rái cá sợ; đếm người quanh hồ mỗi tối suốt 2 tuần, so tối đông với tối vắng', 'Suspect more night walkers scare them; count people each evening for 2 weeks and compare busy and quiet nights'),
          q('Người đông có trùng lúc với ngày rái cá bắt đầu vắng không?', 'Did the crowds begin when the otters stopped coming?')],
        [q('Nghi cá trong hồ ít dần mà không ai để ý; người quản lí hồ kéo lưới đếm cá ở 3 góc hồ, mỗi tuần một lần, suốt 4 tuần liền nhau', 'Suspect fish are slowly declining unnoticed; lake staff net and count fish in 3 corners weekly for 4 weeks'),
          q('Đề nói gì về số cá trong hồ?', 'What does the question say about the fish in the lake?')],
        [q('Nghi đàn đang nuôi con nhỏ nên ít đi xa; đặt máy quay ở bờ sông đếm rái cá con suốt 2 tuần', 'Suspect the family has small pups and stays close; film the river bank and count pups for 2 weeks'),
          q('Chuyện nuôi con có giải thích được vì sao hồ vắng đúng từ 2 tháng nay không?', 'Would pups explain why the lake emptied exactly 2 months ago?')]
      ], 3),
    q('Nước, cá, cỏ không đổi và ngoài sông vẫn có rái cá, nên khả năng cao song sắt khít đã chặn lối bơi vào hồ. Thay song thưa rồi đặt máy quay so 2 tháng trước và sau cùng cống đối chứng sẽ kiểm rõ.',
      'Since water, fish, and grass are unchanged and otters stay in the river, tight bars likely block entry. Widening the bars and filming 2 months before and after against a control culvert checks the cause.'),
    { svg: figA1, alt: q('Sông có rái cá nối vào hồ có cá qua một cống gắn song sắt đứng khít.', 'River with an otter linked to a fish-filled lake through a culvert fitted with tight vertical bars.') });

  var Q_A2 = mc('b8ke-a2', 'real-world',
    q('Giả sử nhà dân gần sông bị rái cá vào ao bắt cá kiểng và muốn biết căng lưới mặt ao có giữ được cá không. Cách so sánh nào công bằng nhất?',
      'Suppose riverside homes lose pond fish to otters and want to test if pond netting keeps fish safe. Which comparison is fairest?'),
    put(
      [q('Dùng 6 ao giống nhau cùng khu (3 ao căng lưới, 3 ao không), mỗi ao 20 con cá, đếm cá còn lại sau 30 ngày.', 'Use 6 matching ponds in one area (3 netted, 3 open), 20 fish per pond, counting surviving fish after 30 days.'),
        q('Lặp lại 3 ao mỗi nhóm, cùng số cá ban đầu và cùng khu vực giúp đánh giá công bằng hiệu quả của lưới.', 'Repeating 3 ponds per group with equal starting fish in the same area tests the net fairly.'), true],
      [
        [q('So 1 ao căng lưới ở xa sông với 1 ao không lưới nằm ngay sát bờ sông, mỗi ao thả số cá khác nhau.', 'Compare 1 netted pond far from the river with 1 open pond right by the bank, with different fish counts.'),
          q('Hai ao khác nhau mấy thứ? Lệch là do thứ nào?', 'How many things differ between the ponds? Which caused the gap?')],
        [q('Căng lưới kín cả 6 ao trong xóm, mỗi ao 20 con cá, rồi đếm cá còn lại sau 30 ngày.', 'Put nets over all 6 ponds in the neighbourhood, 20 fish each, and count fish left after 30 days.'),
          q('Ao nào là ao không có lưới để so?', 'Which pond has no net to compare with?')],
        [q('Chọn 2 ao cùng khu (1 có lưới, 1 không), mỗi ao 20 con cá, nhưng chỉ theo dõi đúng 1 đêm rồi kết luận.', 'Pick 2 ponds in one area (1 netted, 1 open), 20 fish each, watch for just 1 night, and decide.'),
          q('Nếu đêm đó rái cá không ghé thì con biết được gì?', 'If no otter came that night, what would you learn?')]
      ], 1),
    q('So sánh công bằng cần hai nhóm có lặp lại (3 ao căng lưới, 3 ao không lưới) cùng khu, cùng 20 con cá ban đầu và theo dõi đủ lâu (30 ngày) rồi đếm số cá còn lại.',
      'A fair test uses two repeated groups (3 netted, 3 open) in the same area with 20 fish each, counting remaining fish after 30 days.'),
    { svg: figA2, alt: q('Hai nhóm ao cá: một bên có lưới căng trên mặt ao, một bên không có lưới.', 'Two pond groups: one side with netting stretched over the water, the other side open.') });

  var Q_A3 = {
    id: 'b8ke-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ xem mạng thấy người ta bán rái cá con nên đòi ba mẹ mua về nuôi trong nhà tắm vì "dễ thương quá". Con nói gì và làm gì?',
      'A younger sibling sees otter pups for sale online and begs parents to buy one for the bathroom because it looks cute. What do you say and do?'),
    figure: { svg: figA3, alt: q('Khung màn hình xám trung tính hiện hình một con rái cá con, kèm câu hỏi trung tính.', 'Neutral grey screen showing an otter pup with a neutral question.') },
    points: [
      q('Nói rái cá là thú hoang được luật bảo vệ; mua là tiếp tay cho người bắt thêm.', 'Say otters are protected wildlife; buying encourages more capture.'),
      q('Giải thích nó cần sông, cần đàn, ăn rất nhiều cá, nuôi trong nhà tắm sẽ khổ.', 'Explain it needs rivers, a family, and lots of fish; bathroom life harms it.'),
      q('Rủ em xem phim hay đi sở thú, và nhờ người lớn báo kiểm lâm về chỗ rao bán.', 'Suggest videos or a zoo, and ask adults to report the seller to rangers.')
    ],
    model: q('Mình nói với em: rái cá là thú hoang được luật bảo vệ, mua là làm người ta bắt thêm ngoài tự nhiên. Nó cần sông rộng, cần đàn và ăn rất nhiều cá, nhốt trong nhà tắm sẽ rất khổ. Mình rủ em xem phim hay đi sở thú, rồi kêu ba mẹ báo kiểm lâm.',
      'I tell my sibling otters are protected wildlife and buying makes people trap more. They need rivers, a family, and lots of fish, so a bathroom makes them suffer. I offer videos or a zoo visit instead, and ask parents to report the listing to rangers.'),
    explain: q('Không mua thú hoang về nuôi để tránh tiếp tay săn bắt và giữ chúng sống đúng môi trường tự nhiên. Khi thấy rao bán rái cá, cần nhờ người lớn báo cơ quan kiểm lâm.',
      'Refusing to buy wild animals stops illegal capture and keeps them in their natural habitat. Ask adults to report wildlife listings to forestry rangers.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'b8-otter-river',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Hệ sinh thái. Vì sao rái cá bỗng quay về con sông giữa thành phố?',
      'An extension of Ecosystems. Why did wild otters return to a city river?'),
    terms: [
      q('hệ sinh thái', 'ecosystem'),
      q('chuỗi thức ăn', 'food chain'),
      q('sinh vật sản xuất', 'producer'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('quần thể', 'population'),
      q('kích thước quần thể', 'population size'),
      q('môi trường sống', 'habitat'),
      q('ô nhiễm môi trường', 'environmental pollution'),
      q('cân bằng tự nhiên', 'natural balance')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bảo Vệ Động Vật Hoang Dã - Wildlife Protection', verified: '2027-01-02', title: q('Rái cá: tay bơi giỏi của sông hồ', 'Otters: skilled swimmers of rivers and lakes (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=Ui7A3VroL4A' },
      { kind: 'video', lang: 'en', source: 'City Echoes', verified: '2027-01-02', title: q('Rái cá Singapore: từ một gia đình thành 170 con (tiếng Anh)', 'Singapore’s otters: how one family became 170'), url: 'https://www.youtube.com/watch?v=z6hkSl9Js-g' }
    ],
    steps: {
      hook: {
        scenario: q('Con coi phim quay ở Singapore. Giữa mấy toà nhà cao tầng, xe chạy ào ào, một đàn rái cá ướt nhẹp leo lên bờ, lăn qua lăn lại trên cỏ rồi nhảy ùm xuống sông bắt cá. Bà ngoại nói hồi bà còn trẻ sông bên đó hôi rình, cá còn không có. Đâu có ai chở rái cá tới thả.',
          'You watch a video from Singapore. Amid tall buildings and busy traffic, wet otters climb ashore, roll in the grass, and splash back in to hunt fish. Grandma says that river used to stink with no fish at all, and nobody trucked otters in.'),
        prompt: q('Không có ai chở rái cá tới thả, vậy theo con nhờ đâu đàn rái cá tự nhiên quay về sống ở con sông giữa thành phố?',
          'Nobody released otters there, so what do you think made wild otters return on their own to that city river?'),
        figure: {
          svg: figHook,
          alt: q('Con sông xanh giữa các khối nhà cao tầng xám, có hai con rái cá nâu trên bờ cỏ và dưới nước cùng con cá.', 'Blue river beside distant grey high-rises, with brown otters on a grassy bank and in the water near a fish.')
        },
        options: [
          { text: q('Rái cá quen sống trong nước bẩn nên chờ thành phố đông nhà rồi mới tới', 'Otters prefer dirty water and waited for tall buildings to go up') },
          { text: q('Sông được dọn sạch, cá sống lại đông nên rái cá từ vùng gần đó tự bơi về', 'Clean water brought fish back, so nearby otters swam in') },
          { text: q('Rái cá ăn rác trôi trên sông nên thành phố càng đông người, càng nhiều rác thì chúng càng đông', 'Otters eat floating trash so more city waste brought more otters') }
        ],
        answer: 1,
        reveal: q('Không ai chở rái cá tới thả cả. Người ta mất mười năm dọn sạch sông; nước sạch lại thì tầng dưới chuỗi thức ăn và cá sống lại trước, rồi rái cá ở vùng gần đó tự bơi về. Chuỗi thức ăn đó hồi phục theo thứ tự nào?',
          'Nobody brought them. Cleaning the river took ten years; once clean, the lower food chain and fish recovered first, and nearby otters swam back on their own. In what order does that food chain recover?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng khúc sông thành phố giả sử để con đoán xem rái cá ghé nhiều hay ít và việc nào giúp hay hại chúng. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use a made-up city river stretch so you can predict otter visits and what helps or harms them. Guess first before the picture updates. Only your first guess counts.'),
        widget: 'b8-otter-river/lab',
        tasks: [
          { id: 'b8ke-t1', auto: true, text: q('Mở Rái cá ghé khúc sông này ít hơn hay nhiều hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do otters visit this stretch less or more? Get 4 cases right on the first guess.') },
          { id: 'b8ke-t2', auto: true, text: q('Mở Việc này giúp hay hại rái cá? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does this help or harm otters? Get 4 cases right on the first guess.') },
          { id: 'b8ke-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao phải làm sạch sông nhiều năm thì rái cá mới quay về ở lại?', 'Answer for yourself, then tick: why did the river need years of cleaning before otters stayed?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chuỗi thức ăn quyết định ai ở lại', 'The food chain decides who can stay'),
            items: [
              {
                svg: figFoodChain,
                alt: altChain,
                text: q('Rái cá đứng gần cuối chuỗi thức ăn: rong và vật bé nuôi tôm tép, cá nhỏ; cá nuôi rái cá.', 'Otters sit near the end of the food chain: algae feed shrimp and fish, and fish feed otters.')
              },
              {
                svg: figDirtyRiver,
                alt: q('Sông màu nâu xám bị nước thải từ xưởng đổ xuống, không có rong và cá.', 'Grey-brown river receiving factory waste, with no algae or fish.'),
                text: q('Hồi sông ô nhiễm, nước ít oxygen, sinh vật sản xuất và cá đều hết nên rái cá bỏ đi.', 'When the river was polluted, low oxygen wiped out producers and fish, so otters left.')
              },
              {
                svg: figCleanOrder,
                alt: altCleanOrder,
                text: q('Dọn sạch sông suốt mười năm: rong và vật bé sống lại trước, tới cá, sau cùng mới tới rái cá.', 'After ten years of cleanup, algae and tiny life returned first, then fish, and finally otters.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Rái cá là một loài cá? Không: nó là thú, thở bằng phổi, nuôi con bằng sữa.',
              'Is an otter a kind of fish? No: it is a mammal that breathes with lungs and feeds pups milk.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Sông sạch là con vật nào cũng về cùng lúc? Không: phải có rong, vật bé, rồi cá đông lên, rái cá mới ở lại.',
              'Do all animals return at once when water clears? No: algae, tiny life, and fish must grow first.')
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Cần đủ ba thứ mới ở lâu được', 'Three needs to stay for good'),
            items: [
              {
                svg: figThreeNeeds,
                alt: altThreeNeeds,
                text: q('Rái cá cần ba thứ cùng lúc: cá để ăn, chỗ nghỉ yên và lối đi nối các khúc sông.', 'Otters need three things at once: fish to eat, quiet resting spots, and linked waterways.')
              },
              {
                svg: figMangrove,
                alt: q('Rái cá bơi từ rừng ngập mặn xanh sang khúc sông gần khu nhà cao tầng.', 'An otter swimming from green mangroves toward a river stretch near tall buildings.'),
                text: q('Nhờ rừng ngập mặn gần đó còn quần thể rái cá, chúng tự bơi qua khi sông thành phố hồi phục.', 'Because nearby mangroves still held otters, they swam over once the city river recovered.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum,
            alt: q('Hai khung số thật: từ một gia đình năm 1998 lên ít nhất 170 con đầu 2021; 92% thức ăn là cá, 8% là tôm.', 'Two sourced facts: from one family in 1998 to at least 170 otters by early 2021; 92% fish and 8% shrimp.')
          },
          {
            type: 'callout', kind: 'real',
            text: q('Ở Singapore: 1998 có 1 gia đình rái cá; 2017 ít nhất 79 con; đầu 2021 ít nhất 170 con. Soi phân thấy 92% là cá.',
              'In Singapore: 1 family in 1998; at least 79 otters in 2017; at least 170 by early 2021. Diet was about 92% fish.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Gặp rái cá: đứng xa, đừng sờ, đừng cho ăn. Bị cắn: rửa xà bông, kêu người lớn đưa đi khám; máu chảy nhiều: gọi 115 hoặc 113.',
              'If you see otters: keep far back, never touch or feed them. If bitten: wash with soap and get adult medical help; heavy bleeding: call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là sông ô nhiễm nâu xám không có cá. Bên phải là sông xanh sạch có rong, cá và rái cá quay về.', 'Left: polluted grey-brown river with no fish. Right: clean blue river with algae, fish, and returning otters.')
        },
        keyPoints: [
          { svg: figFoodChain, alt: altChain, text: q('Rái cá đứng gần cuối chuỗi thức ăn, ăn gần như toàn cá.', 'Otters sit near the end of the food chain, eating mostly fish.') },
          { svg: figCleanOrder, alt: altCleanOrder, text: q('Nước sạch lại thì rong và cá về trước, rái cá về sau.', 'When water clears, algae and fish recover first, then otters return.') },
          { svg: figThreeNeeds, alt: altThreeNeeds, text: q('Đàn rái cá ở lâu cần đủ cá, chỗ nghỉ và lối đi.', 'To stay, otters need fish, quiet resting spots, and linked waterways.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Rái cá ở gần cuối chuỗi thức ăn nên chỉ sống lâu khi các mắt xích bên dưới như rong và cá đều ổn.', 'Near the end of the food chain, otters stay only when lower links like algae and fish are stable.') },
          { lesson: 'b8-environment', note: q('Ngưng xả bẩn, xử lí nước thải giúp phục hồi môi trường sống và cân bằng tự nhiên của dòng sông.', 'Stopping pollution and treating wastewater restore river habitats and natural balance.') }
        ]
      },
      practice: {
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Ba tình huống giả sử về rái cá và một mô hình năm hộp giấy ở nhà, không ra sông.',
          'Three made-up otter situations and a five-box model at home, away from rivers.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Làm ở nhà, không ra sông: lấy 5 hộp giấy rỗng, dán tên: nước sạch, rong và vật bé, tôm tép, cá, rái cá. Chồng lên nhau theo thứ tự đó, nước sạch dưới cùng. Lần 1 rút nhanh hộp nước sạch, lần 2 chồng lại rồi nhấc hộp rái cá ra, lần 3 rút hộp cá. Mỗi lần đếm có mấy hộp bị đổ, kẻ bảng. Viết 2 câu: rút hộp nào thì đổ nhiều nhất, và vì sao muốn rái cá về phải lo nước sạch trước.',
          'Do this at home, away from rivers: take 5 empty paper boxes and label them clean water, algae and tiny life, shrimp, fish, and otters. Stack them in that order with clean water at the bottom. Try 1: pull out clean water fast; try 2: restack and lift otters off; try 3: pull out fish. Count how many boxes topple each time in a table. Write 2 sentences: which pull toppled the most boxes, and why clean water must come first.')
      },
      review: {
        cards: [
          { id: 'b8ke-r1', front: q('Vì sao rái cá chỉ quay về ở lâu sau khi sông sạch nhiều năm?', 'Why do otters stay only after a river has been cleaned for years?'), back: q('Nước sạch lại thì rong và vật bé hồi phục trước, rồi cá đông lên, sau cùng rái cá mới có đủ cá ăn để ở lại.', 'Once water clears, algae and tiny life return first, then fish grow abundant, and finally otters have enough fish to stay.') },
          { id: 'b8ke-r2', front: q('Rái cá thuộc nhóm thú hay cá, và nó ăn chủ yếu món gì?', 'Are otters mammals or fish, and what do they eat most?'), back: q('Rái cá là thú, thở bằng phổi, nuôi con bằng sữa; thức ăn của nó gần như toàn cá (khoảng 92% ở Singapore).', 'Otters are mammals that breathe with lungs and nurse pups; their diet is mostly fish (about 92% in Singapore).') },
          { id: 'b8ke-r3', front: q('Một đàn rái cá cần ba điều kiện nào cùng lúc để sống lâu ở khúc sông?', 'What three things do otters need at once to stay on a river stretch?'), back: q('Cá để ăn, chỗ nghỉ yên để nuôi con, và lối đi nối thông khúc sông này với khúc sông kia.', 'Fish to eat, quiet resting spots to raise pups, and connected waterways between river stretches.') },
          { id: 'b8ke-r4', front: q('Thấy một đàn rái cá sống lâu ở con sông cho ta biết điều gì?', 'What does a resident otter family tell us about a river?'), back: q('Cho biết cả chuỗi thức ăn phía dưới nó (nước, rong, tôm tép, cá) đang khá ổn, dù không có nghĩa nước sạch hoàn toàn.', 'It suggests the food chain below them (water, algae, shrimp, fish) is fairly stable, though not perfectly spotless.') },
          { id: 'b8ke-r5', front: q('Khi gặp rái cá ngoài tự nhiên cần giữ an toàn ra sao?', 'How should you stay safe if you see wild otters?'), back: q('Gặp rái cá: đứng xa, đừng sờ, đừng cho ăn. Bị cắn: rửa xà bông, kêu người lớn đưa đi khám; máu chảy nhiều: gọi 115 hoặc 113.', 'If you see otters: keep far back, never touch or feed them. If bitten: wash with soap and get adult medical help; heavy bleeding: call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
