/* p8-weep-hole — v1 (extension of Grade 8 fluid pressure: why hillside retaining walls have weep holes).
 * Nguồn đã đọc (2026-12-31):
 * - Sở Xây dựng và Phát triển Hồng Kông, www.cedd.gov.hk/filemanager/eng/content_106/eg1_20200601.pdf [trích]:
 *   lỗ thoát nước thường rộng 75 mm, cách nhau không quá 1,5 m theo bề ngang, 1,0 m theo bề đứng, có lớp lọc;
 *   tường tầng hầm thì không chừa lỗ.
 * - Bộ Nông nghiệp Mỹ, directives.nrcs.usda.gov/sites/default/files2/1720451716/TR-210-74%2C%20Lateral%20Earth%20Pressures.pdf [trích]:
 *   nước kẹt sau tường nhiều khi làm tổng lực đẩy ngang tăng gần gấp đôi so với đất chỉ ẩm.
 * - Công binh Mỹ, www.publications.usace.army.mil/Portals/76/Publications/EngineerManuals/EM_1110-2-2502.pdf [trích]:
 *   thoát nước kém là một lí do chính làm hư tường kè; lỗ phải có sỏi hoặc vải lọc để khỏi nghẹt.
 * - AN TOÀN: Cơ quan Khảo sát Địa chất Mỹ, www.usgs.gov/programs/landslide-hazards/what-are-signs-landslide-development-what-do-i-do-if-a-landslide-occurs [trích];
 *   Hồng Kông, ginfo.cedd.gov.hk/hkss/en/protection-against-landslide-emergency/evidences/index.html [trích];
 *   QĐ 1166/QĐ-TTg (gọi 114, 115 hoặc 113).
 * - Video (xác nhận 2027-01-02): Thắng Nguyễn (youtube.com/watch?v=fzylLCCNnBQ); Practical Engineering (youtube.com/watch?v=--DKkzWVh-E).
 * Quy ước: mọi số đo trong câu hỏi, bảng so sánh, trò chơi và nhân vật đều là giả sử (ghi rõ trên màn hình), trừ hai số thật có nguồn. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-weep-hole/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    arrowRight = D.arrowRight, wallScene = D.wallScene, checkMark = D.checkMark;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', WATER_LIGHT = '#dbeafe',
    GREEN = '#15803d', RED = '#dc2626', ORANGE = '#ea580c',
    WALL = '#94a3b8', WALL_DARK = '#475569', SOIL = '#b08968', SOIL_DARK = '#7f5539',
    GRAVEL = '#cbd5e1', GREY = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|ml|lít|kPa|Pa|giây|phút|giờ|ngày|tháng|câu|lỗ|lần|thùng|đoạn|triệu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|ml|L|kPa|Pa|seconds?|s|minutes?|min|hours?|h|days?|months?|cases?|holes?|times?|boxes?|sections?)(?![a-z²³])/g, '$1\u00a0$2');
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
    lab(200, 26, 'tường kè đục lỗ rỉ nước', 'wall with dripping holes', BLUE) +
    wallScene(42, 186, 286, 122, { waterFrac: 0.48, pipe: true, drip: true, gravel: true, fabric: true }) +
    lab(200, 224, 'thợ làm ẩu hay cố ý?', 'sloppy or on purpose?', RED),
    256
  );

  var figSoilPush = card(
    lab(200, 26, 'đất sau tường luôn đẩy', 'soil always pushes wall', BLUE) +
    wallScene(42, 184, 286, 118, { waterFrac: 0, arrows: 'mid' }) +
    lab(200, 224, 'khối đất ép ngang vào tường', 'soil presses on the wall', ORANGE),
    256
  );

  var figRainPool = card(
    lab(200, 26, 'mưa dồn nước sau tường', 'rain pools behind wall', BLUE) +
    wallScene(42, 186, 286, 102, { waterFrac: 0.65, rain: 'mid' }) +
    lab(200, 224, 'nước lọt kẽ đất dồn lại', 'water fills soil gaps', BLUE),
    256
  );

  var figDeepPush = card(
    lab(200, 26, 'càng xuống sâu đẩy càng mạnh', 'deeper water pushes harder', ORANGE) +
    wallScene(42, 184, 286, 118, { waterFrac: 0.78, arrows: 'strong' }) +
    lab(200, 224, 'đất đẩy cộng nước đẩy', 'soil push plus water push', ORANGE),
    256
  );

  var figHoleDrain = card(
    lab(200, 26, 'chừa lỗ hạ mặt nước', 'holes lower water level', GREEN) +
    wallScene(42, 184, 286, 118, { waterFrac: 0.22, pipe: true, drip: true, arrows: 'light' }) +
    lab(200, 224, 'nước ra, lực đẩy nhỏ hẳn', 'water out, push drops', GREEN),
    256
  );

  var figFilterGravel = card(
    lab(200, 26, 'vải lọc và lớp sỏi sau lỗ', 'filter and gravel behind', GREEN) +
    wallScene(42, 184, 286, 118, { waterFrac: 0.25, gravel: true, fabric: true, pipe: true, drip: true }) +
    lab(200, 224, 'giữ hạt đất, cho nước qua', 'traps soil, passes water', BLUE),
    256
  );

  var figBasement = card(
    lab(200, 26, 'tường tầng hầm không lỗ', 'sealed basement wall', BLUE) +
    rect(40, 62, 150, 122, SOIL, SOIL_DARK, 1.6, 2) +
    rect(41, 96, 148, 87, WATER_LIGHT, null, 0, 0, ' opacity="0.72"') +
    path('M41,96 H188', BLUE, 2, ' stroke-dasharray="5 3"') +
    rect(190, 56, 62, 128, WALL, WALL_DARK, 2.4, 2) +
    arrowRight(154, 186, 168, ORANGE, 2.8) +
    arrowRight(164, 186, 138, ORANGE, 2.6) +
    path('M36,184 H356', SOIL_DARK, 2.2) +
    lab(200, 224, 'tường dày chịu cả nước đẩy', 'thick wall holds water too', INK),
    256
  );

  /* figRealNum: exact layout box1 y=62 h=58 text y=86; box2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 34, 'hai con số có nguồn', 'two sourced numbers', INK) +
    rect(18, 62, 364, 58, '#ffffff', SURF, 2, 10) +
    lab(200, 86, 'lỗ 75 mm, cách 1,5 m', '75 mm hole, 1.5 m apart', BLUE) +
    rect(18, 132, 364, 58, '#ffffff', ORANGE, 2, 10) +
    lab(200, 154, 'nước kẹt: đẩy gần gấp đôi', 'trapped water: near double', ORANGE),
    208
  );

  var figSummary = card(
    wallScene(16, 150, 158, 100, { waterFrac: 0.78, arrows: 'strong' }) +
    path('M200,16 V164', GREY, 2) +
    wallScene(214, 150, 158, 100, { waterFrac: 0.22, gravel: true, fabric: true, pipe: true, drip: true, arrows: 'light' }) +
    checkMark(364, 34) +
    lab(100, 188, 'nước kẹt', 'trapped water', ORANGE) +
    lab(300, 188, 'có lỗ thoát', 'with weep hole', GREEN) +
    lab(100, 232, 'đẩy mạnh hơn', 'stronger push', RED) +
    lab(300, 232, 'đẩy nhẹ hơn', 'lighter push', BLUE),
    272
  );

  /* ---------- Question figures — neutral, single '?' at end, no leaked answers ---------- */
  var figC1 = card(
    lab(200, 26, 'hai đoạn tường dầm mưa', 'two walls in 3-day rain', BLUE) +
    wallScene(18, 174, 152, 102, { waterFrac: 0, pipe: true, drip: true, rain: 'mid' }) +
    path('M200,56 V186', GREY, 2) +
    wallScene(214, 174, 152, 102, { waterFrac: 0, pipe: true, plugged: true, tilt: true, rain: 'mid' }) +
    lab(100, 214, 'A: đứng yên', 'A: upright', INK) +
    lab(300, 214, 'B: nghiêng?', 'B: tilts?', RED),
    256
  );

  var figC2 = card(
    lab(200, 26, 'đo lực đẩy lên tấm chắn', 'measure push on barrier', BLUE) +
    rect(40, 56, 320, 124, '#ffffff', SLATE, 2, 10) +
    rect(58, 74, 118, 92, SOIL, SOIL_DARK, 1.6, 3) +
    rect(59, 104, 116, 61, WATER_LIGHT, null, 0, 0, ' opacity="0.7"') +
    path('M59,104 H175', BLUE, 2, ' stroke-dasharray="5 3"') +
    rect(176, 68, 18, 100, WALL, WALL_DARK, 2, 2) +
    rect(206, 104, 86, 24, '#e2e8f0', LINE, 1.8, 4) +
    path('M194,116 H206', LINE, 2.4) +
    same(249, 124, 'N', INK, 22) +
    lab(200, 220, 'cách thử nào chắc nhất?', 'which test is surest?', RED),
    256
  );

  var figP1 = card(
    lab(200, 26, 'công trình rỗng trong đất ẩm', 'empty basin in wet soil', BLUE) +
    rect(54, 58, 292, 122, SOIL, SOIL_DARK, 1.8, 6) +
    rect(92, 58, 216, 82, '#ffffff', WALL_DARK, 3, 2) +
    rect(188, 132, 24, 14, '#ffffff', LINE, 2, 3) +
    path('M200,168 V148 M194,154 L200,148 L206,154', SURF, 2.6, ' stroke-linecap="round" stroke-linejoin="round"') +
    lab(200, 220, 'chỗ nào cũng bớt áp suất?', 'which also relieves push?', RED),
    256
  );

  var figP2 = card(
    lab(200, 26, 'bạn Hà muốn trét kín lỗ', 'Ha wants to seal holes', RED) +
    wallScene(42, 180, 286, 114, { waterFrac: 0.32, pipe: true, drip: true }) +
    lab(200, 220, 'bạn Hà nhầm ở đâu?', 'where is Ha wrong?', RED),
    256
  );

  var figP3 = card(
    lab(200, 26, 'thêm rãnh dọc đỉnh đồi', 'add a hilltop ditch', BLUE) +
    wallScene(46, 182, 276, 110, { waterFrac: 0.38, pipe: true, drip: true, rain: 'mid' }) +
    poly('66,74 104,74 96,90 74,90', '#cbd5e1', WALL_DARK, 2) +
    lab(200, 220, 'trận mưa sau ra sao?', 'what happens next rain?', RED),
    256
  );

  /* figP4: MUST NOT contain 22, 28, 6, 34 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    wallScene(20, 174, 150, 102, { waterFrac: 0.85, pipe: true, plugged: true }) +
    path('M200,56 V186', GREY, 2) +
    wallScene(214, 174, 150, 102, { waterFrac: 0.22, pipe: true, drip: true }) +
    lab(100, 214, 'cao 2,8 m', '2.8 m high', INK) +
    lab(300, 214, 'còn 0,6 m?', '0.6 m left?', RED),
    256
  );

  /* figP5: 5 empty numbered boxes only */
  var figP5 = card(
    rect(14, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(41, 102, '1', BLUE, 26) +
    arrowRight(72, 88, 93, LINE, 3) +
    rect(92, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(119, 102, '2', BLUE, 26) +
    arrowRight(150, 166, 93, LINE, 3) +
    rect(170, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(197, 102, '3', BLUE, 26) +
    arrowRight(228, 244, 93, LINE, 3) +
    rect(248, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(275, 102, '4', BLUE, 26) +
    arrowRight(306, 322, 93, LINE, 3) +
    rect(326, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(353, 102, '5', BLUE, 26),
    190
  );

  /* figP6: neutral 4-row table, header "Cách nào hợp cả hai mức?" */
  var P6_ROWS = [
    ['A', '12', '47'],
    ['B', '190', '8'],
    ['C', '35', '15'],
    ['D', '110', '31']
  ];
  var figP6 = card(
    lab(200, 28, 'Cách nào hợp cả hai mức?', 'Which fits both limits?', BLUE) +
    lab(62, 74, 'Cách', 'Way', SLATE) +
    lab(194, 74, 'Nước (cm)', 'Water (cm)', SLATE) +
    lab(326, 74, 'Giá (tr)', 'Cost (M)', SLATE) +
    P6_ROWS.map(function (r, idx) {
      var y = 104 + idx * 52;
      return rect(16, y, 368, 44, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-way="' + r[0] + '" data-cm="' + r[1] + '" data-cost="' + r[2] + '"') +
        same(62, y + 30, r[0], INK, 22) +
        same(194, y + 30, r[1], BLUE, 22) +
        same(326, y + 30, r[2], BLUE, 22);
    }).join(''),
    324
  );

  var figA1 = card(
    lab(200, 26, 'đoạn 3 phồng và khô ráo', 'sec. 3 bulges, stays dry', RED) +
    wallScene(20, 174, 150, 102, { waterFrac: 0, pipe: true, drip: true, rain: 'heavy' }) +
    path('M200,56 V186', GREY, 2) +
    wallScene(214, 174, 150, 102, { waterFrac: 0, pipe: true, tilt: true, rain: 'heavy' }) +
    path('M324,78 Q336,102 326,128 Q340,146 330,168', GREEN, 3, ' stroke-linecap="round"') +
    lab(100, 214, 'khác: chảy', 'others: flow', INK) +
    lab(300, 214, 'đoạn 3: khô?', 'sec. 3: dry?', RED),
    256
  );

  var figA2 = card(
    lab(200, 26, 'thử lớp sỏi sau lỗ thoát', 'test gravel behind hole', BLUE) +
    rect(34, 58, 136, 112, '#ffffff', SLATE, 2, 8) +
    rect(42, 74, 98, 88, SOIL, SOIL_DARK, 1.5, 2) +
    rect(140, 74, 22, 88, '#e2e8f0', SLATE, 1.4, 2) +
    dot(151, 94, 4, GRAVEL, SLATE) + dot(151, 116, 4, GRAVEL, SLATE) + dot(151, 138, 4, GRAVEL, SLATE) +
    rect(230, 58, 136, 112, '#ffffff', SLATE, 2, 8) +
    rect(238, 74, 120, 88, SOIL, SOIL_DARK, 1.5, 2) +
    lab(102, 214, 'có lớp sỏi', 'with gravel', INK) +
    lab(298, 214, 'không sỏi?', 'no gravel?', RED),
    256
  );

  /* figA3: strictly neutral grey/slate/white — NO green, blue, purple, orange, or brown cues */
  var figA3 = card(
    lab(200, 26, 'vết nứt mới và nước đục', 'fresh crack and muddy drip', INK) +
    poly('116,54 196,54 218,176 116,176', '#cbd5e1', '#475569', 2.4) +
    path('M162,64 L154,90 L168,114 L158,140', '#334155', 2.6, ' stroke-linecap="round"') +
    rect(198, 128, 24, 10, '#ffffff', '#475569', 1.8, 2) +
    path('M224,134 Q242,146 248,174', '#64748b', 3.2, ' stroke-linecap="round"') +
    path('M64,176 H336', '#475569', 2.4) +
    lab(200, 220, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    256
  );

  var altDeepPush = q('Nước mưa dồn sau tường kè tạo mặt nước nét đứt xanh dương và các mũi tên cam đẩy vào tường dài dần xuống sâu.', 'Rainwater pools behind a retaining wall with a dashed blue water table and orange arrows growing longer with depth.');
  var altHoleDrain = q('Tường kè có ống nhỏ trắng chúc ra ngoài đang chảy nước, mặt nước hạ thấp và mũi tên cam ngắn đi.', 'A retaining wall with an outward-tilted white pipe dripping water, lower water level, and shorter orange push arrows.');
  var altFilterGravel = q('Sau tường có tấm vải lọc, dải sỏi xám nhạt và ống trắng chúc ra ngoài cho nước chảy ra còn hạt đất ở lại.', 'Behind the wall sit filter fabric, light-grey gravel, and an outward-tilted white pipe draining water while holding soil back.');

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
  var Q_C1 = mc('p8ul-c1', 'explain',
    q('Giả sử hai đoạn tường kè giống hệt, cùng đất, cùng dầm 3 ngày mưa. Đoạn A lỗ thông đứng yên; đoạn B bị trét xi măng kín nghiêng ra 3 cm. Vì sao?',
      'Suppose two identical walls hold the same soil through 3 rainy days. Section A with open holes stays upright; Section B with cement-sealed holes tilts out 3 cm. Why?'),
    put(
      [q('Ở đoạn B, nước mưa dồn lại làm mặt nước dâng cao và đẩy thêm vào tường.', 'In Section B, rainwater pools behind, raising the water level and push.'),
        q('Khi nước không có lối ra, áp suất chất lỏng dâng lên và cộng thêm vào lực đẩy lên tường.', 'With no way out, liquid pressure rises and adds to the push on the wall.'), true],
      [
        [q('Lỗ đục làm đoạn A nhẹ hơn nên đất sau tường đẩy ít hơn.', 'Holes make Section A lighter so soil pushes less.'),
          q('Tường nhẹ đi thì đất phía sau có đẩy yếu đi không?', 'If the wall is lighter, does the soil behind push less?')],
        [q('Gió ngoài đường thổi xuyên qua mấy cái lỗ, đẩy ngược khối đất ở đoạn A lùi lại phía sau.', 'Road wind blows right through the holes and pushes the soil behind Section A backward.'),
          q('Một ngọn gió thổi qua ống có lùi nổi cả khối đất không?', 'Could wind through a pipe push back a whole mass of soil?')],
        [q('Lớp xi măng trét thêm vào các lỗ làm đoạn B nặng quá sức chịu của nền nên tự ngả ra.', 'The extra cement sealing the holes makes Section B too heavy for the ground, so it tips.'),
          q('Mấy nắm xi măng nặng bao nhiêu so với cả bức tường?', 'How heavy are a few handfuls of cement next to the whole wall?')]
      ], 1),
    q('Khi lỗ ở đoạn B bị bít, nước mưa dồn lại sau tường làm mặt nước dâng cao. Càng xuống sâu áp suất nước càng lớn, cộng thêm vào lực đẩy của đất khiến đoạn B nghiêng ra.',
      'With Section B sealed, rainwater pools behind the wall and raises the water level. Deeper water adds greater pressure on top of the soil push, tilting Section B.'),
    { svg: figC1, alt: q('Hai đoạn tường kè giống nhau dưới mưa: đoạn A có lỗ thông đứng yên, đoạn B lỗ bị trét kín nghiêng ra ngoài.', 'Two identical walls in rain: Section A with open holes stays upright, Section B with sealed holes tilts outward.') });

  var Q_C2 = mc('p8ul-c2', 'real-world',
    q('Giả sử phòng thử muốn biết riêng ĐỘ CAO MẶT NƯỚC sau tấm chắn có làm lực đẩy lên tấm lớn thêm không. Cách thử nào chắc nhất?',
      'Suppose a test lab wants to check only whether WATER HEIGHT behind a barrier increases the push on it. Which test is surest?'),
    put(
      [q('Thử 4 mức nước, cùng một tấm chắn, cùng loại cát, mỗi mức đo lực kế 3 lần.', 'Test 4 water levels, same barrier and sand, measuring with a force meter 3 times each.'),
        q('Chỉ đổi độ cao mặt nước và đo lặp lại bằng lực kế giúp tách riêng ảnh hưởng của nước.', 'Changing only water height and repeating force-meter readings isolates the effect of water.'), true],
      [
        [q('Thử 4 mức nước khác nhau nhưng mỗi mức lại đổ một loại cát mịn hay thô khác hẳn nhau.', 'Test 4 different water levels while pouring a different fine or coarse sand for each level.'),
          q('Cát cũng đổi theo thì lực khác nhau là do nước hay do cát?', 'If the sand changes too, is the gap from water or sand?')],
        [q('Giữ nguyên 1 mức nước, chỉ thay 4 tấm chắn dày mỏng khác nhau.', 'Keep 1 water level and swap 4 barrier thicknesses.'),
          q('Cách này đổi thứ gì? Đề muốn biết về thứ gì?', 'What does this test change? What does the question ask about?')],
        [q('Thử 4 mức nước khác nhau, mỗi mức chỉ nhìn bằng mắt 1 lần xem tấm chắn có hơi cong không.', 'Test 4 different water levels and eyeball each 1 time to see if the barrier bends slightly.'),
          q('Nhìn một lần thì có biết lực mạnh bao nhiêu không?', 'Does one glance tell you how strong the push is?')]
      ], 0),
    q('Muốn kiểm riêng độ cao mặt nước, phòng thử phải giữ nguyên tấm chắn và loại cát, chỉ đổi mức nước rồi đo lực kế nhiều lần cho từng mức.',
      'To test water height alone, the lab keeps the barrier and sand fixed, changes only water height, and repeats force-meter measurements.'),
    { svg: figC2, alt: q('Hộp mô hình phòng thử có cát, nước, tấm chắn và lực kế đo lực đẩy lên tấm chắn.', 'Lab test box with sand, water, barrier plate, and force meter measuring push on the plate.') });

  var Q_P1 = mc('p8ul-p1', 'connect',
    q('Nối với bài Áp suất chất lỏng. Chỗ nào cũng chừa lối cho nước ra để bớt áp suất đẩy lên công trình?',
      'Link to Fluid pressure. Which example also leaves a path for water to escape so pressure pushes less on a structure?'),
    put(
      [q('Van nhỏ dưới đáy hồ bơi mở cho nước ngầm thoát để đáy hồ khỏi bị đội lên lúc hồ cạn.', 'A small pool-floor valve opens for groundwater so the empty floor is not pushed up.'),
        q('Van đáy hồ xả bớt áp suất nước ngầm từ dưới lên, giống lỗ thoát xả áp suất nước sau tường.', 'The pool valve relieves upward groundwater pressure, just as weep holes relieve pressure behind a wall.'), true],
      [
        [q('Chiếc rổ nhựa có nhiều lỗ tròn để nước rửa rau chảy xuống cho ráo.', 'A plastic colander with round holes so rinse water drains off.'),
          q('Lỗ rổ để rau ráo hay để rổ khỏi bị nước đẩy hư?', 'Are colander holes for draining, or to stop water pushing it out of shape?')],
        [q('Lỗ kim rất nhỏ trên nắp bình nước uống giúp không khí lọt vào khi ta nghiêng bình rót ra.', 'A tiny pinhole in a drink lid lets air enter when you tilt the bottle to pour.'),
          q('Qua lỗ này, thứ đi vô là nước hay không khí?', 'What goes in through this pinhole, water or air?')],
        [q('Các khe hở dài trên nắp cống bên lề đường để nước mưa trên mặt đường chảy xuống ống ngầm.', 'Long slots in a roadside grate let surface rainwater drop down into the storm drain.'),
          q('Nước trên mặt đường có đang bị kẹt sau công trình nào không?', 'Is water on the road trapped behind any structure?')]
      ], 2),
    q('Lúc hồ bơi tháo cạn, nước ngầm quanh đáy hồ vẫn có áp suất đẩy hướng lên. Van nhỏ mở cho nước thoát bớt để giảm lực đẩy đó, cùng nguyên lí với lỗ thoát ở tường kè.',
      'When a pool is drained, surrounding groundwater still pushes upward on its floor. The small valve lets water escape to lower that push, matching weep holes in a wall.'),
    { svg: figP1, alt: q('Mặt cắt công trình rỗng nằm trong đất ẩm có một van nhỏ ở đáy hướng lên.', 'Cross-section of an empty basin in wet ground with a small bottom valve.') });

  var Q_P2 = mc('p8ul-p2', 'find-error',
    q('Giả sử thấy nước trong chảy đều từ lỗ tường kè, bạn Hà nói: "Lỗ chảy nước là tường bị hư rồi, trét kín lại cho chắc". Bạn Hà nhầm ở đâu?',
      'Suppose Ha sees clear water dripping steadily from wall holes and says: "Leaking holes mean the wall is broken; seal them shut to make it strong." What is Ha missing?'),
    put(
      [q('Nước chảy đều là lỗ đang làm việc; trét kín thì nước dồn lại đẩy tường mạnh hơn.', 'Steady flow means the holes are working; sealing them traps water that pushes harder.'),
        q('Lỗ thoát được chừa sẵn để xả nước sau lưng tường, nên trét kín sẽ làm tăng lực đẩy.', 'Weep holes are built to drain water behind the wall, so sealing them increases the push.'), true],
      [
        [q('Chỉ nên trét kín hàng lỗ dưới thấp, còn hàng lỗ trên cứ để hở.', 'Only seal the lower row of holes and leave the upper row open.'),
          q('Nước ở chỗ cao hay chỗ thấp đẩy tường mạnh hơn?', 'Does water push harder high up or low down?')],
        [q('Nước chảy ra là do tường bê tông mới xây còn ướt, chờ vài tuần khô hẳn rồi hãy trét kín.', 'The flow is just wet fresh concrete; wait a few weeks until it dries, then seal the holes.'),
          q('Nước từ bê tông ướt có chảy đều hoài không? Mưa sau thì sao?', 'Would wet concrete drip steadily for so long? And after the next rain?')],
        [q('Không cần trét kín bằng xi măng mà chỉ cần nhét chặt giẻ vào lỗ để nước khỏi chảy ướt đường.', 'Skip cement and just stuff rags tightly into the holes so water stops wetting the road.'),
          q('Nhét giẻ rồi thì nước sau tường còn lối ra không?', 'With rags inside, does the water still have a way out?')]
      ], 3),
    q('Nước trong chảy đều từ lỗ thoát cho thấy đường thoát đang thông tốt. Nếu trét kín, nước mưa bị giữ lại sau tường làm áp suất tăng lên và đẩy tường mạnh hơn.',
      'Clear steady water from weep holes shows the drains are working. Sealing them traps rainwater behind the wall, raising pressure and pushing harder.'),
    { svg: figP2, alt: q('Tường kè có ống nhỏ chảy dòng nước trong đều ra ngoài.', 'Retaining wall with a small pipe dripping clear steady water outside.') });

  var Q_P3 = mc('p8ul-p3', 'what-if',
    q('Giả sử người ta xây thêm rãnh xi măng dọc đỉnh đồi hứng nước mưa dẫn qua chỗ khác. Trận mưa sau, chuyện gì dễ thấy nhất ở tường kè?',
      'Suppose workers add a concrete ditch along the hilltop to divert rainwater elsewhere. In the next rain, what is most likely at the retaining wall?'),
    put(
      [q('Nước dồn sau tường ít hơn, lỗ chảy ít hơn và tường bị đẩy nhẹ hơn, vẫn cần giữ lỗ.', 'Less water pools behind, holes drip less and push drops, yet holes are still needed.'),
        q('Rãnh chặn bớt nước mặt chảy xuống, nhưng một phần mưa vẫn ngấm vào đất nên vẫn cần lỗ thoát.', 'The ditch diverts surface runoff, yet some rain still enters the soil, so weep holes remain needed.'), true],
      [
        [q('Đất sau tường khô hẳn nên có thể lấp kín hết các lỗ thoát.', 'Soil stays dry all season, so every weep hole can be sealed.'),
          q('Mưa rơi vô khoảng đất nằm giữa rãnh và tường thì đi đâu?', 'Where does rain go that falls between the ditch and the wall?')],
        [q('Lỗ thoát sẽ chảy mạnh hơn trước nhiều vì rãnh trên đỉnh ép nước đi nhanh xuống chân tường.', 'The holes will gush much harder because the hilltop ditch forces water down to the base faster.'),
          q('Nước đã rẽ sang chỗ khác thì phần tới tường nhiều lên hay ít đi?', 'If water is led elsewhere, does more or less reach the wall?')],
        [q('Tường kè bị đẩy mạnh hơn trước vì rãnh xi măng làm mặt đất trên đỉnh đồi nặng thêm rất nhiều.', 'The wall is pushed much harder because the concrete ditch makes the hilltop far too heavy.'),
          q('Cái rãnh nặng thêm bao nhiêu so với lượng nước nó dẫn đi?', 'How does the ditch’s weight compare with the water it leads away?')]
      ], 1),
    q('Rãnh dọc đỉnh đồi chuyển bớt nước mưa sang hướng khác nên nước dồn sau tường giảm rõ, lực đẩy nhẹ hơn. Tuy vậy, mưa vẫn rơi vào phần đất ngay sau tường nên lỗ thoát vẫn cần giữ thông.',
      'The hilltop ditch diverts much of the rainwater away, cutting water behind the wall and easing the push. Rain still falls on the slope right behind the wall, so weep holes must stay open.'),
    { svg: figP3, alt: q('Tường kè ven đồi có thêm rãnh xi măng nhỏ nằm dọc đỉnh đồi phía trên.', 'Hillside retaining wall with an added concrete ditch along the hilltop above.') });

  var Q_P4 = {
    id: 'p8ul-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử lỗ nghẹt giữ nước cao 2,8 m từ chân tường; thông xong còn cao 0,6 m. Mỗi 1 m sâu, áp suất nước tăng 10 kPa. Áp suất ở chân tường giảm bao nhiêu kPa?',
      'Suppose blocked holes trap water 2.8 m high from the wall base. After clearing, water drops to 0.6 m. Each 1 m of depth adds 10 kPa. By how many kPa does water pressure at the base drop?'),
    figure: { svg: figP4, alt: q('So sánh mực nước sau tường lúc nghẹt cao 2,8 m và sau khi thông lỗ còn 0,6 m.', 'Comparison of water height behind a wall: 2.8 m when blocked versus 0.6 m after clearing.') },
    answer: 22, tolerance: 0, unit: q('kPa', 'kPa'),
    commonErrors: [
      { value: 28, feedback: q('Số này là lúc lỗ còn nghẹt. Lúc đã thông thì còn bao nhiêu?', 'This is for the blocked wall. What is it once the holes are clear?') },
      { value: 6, feedback: q('Số này là phần còn lại. Đề hỏi phần còn lại hay phần đã giảm?', 'This is what remains. Does the question ask what remains or what was lost?') },
      { value: 34, feedback: q('Nước hạ xuống thì áp suất chênh nhau ra sao? Con đã cộng hay trừ?', 'When water drops, how do the two pressures compare? Did you add or subtract?') }
    ],
    wrongFeedback: q('Áp suất lúc nghẹt và lúc thông khác nhau ở đâu? Con đã tìm đủ cả hai chưa?', 'How do the blocked and clear pressures differ? Have you found both?'),
    hint: q('Xuống sâu thêm một mét thì áp suất đổi ra sao? Hai lần đo khác nhau ở chỗ nào?', 'How does pressure change one metre deeper? What differs between the two cases?'),
    explain: q('Lúc nghẹt, áp suất ở chân tường là 2,8 × 10 = 28 kPa. Sau khi thông lỗ, còn 0,6 × 10 = 6 kPa. Vậy áp suất giảm 28 − 6 = 22 kPa.',
      'When blocked, base pressure is 2.8 × 10 = 28 kPa. After clearing, it is 0.6 × 10 = 6 kPa. The drop is 28 − 6 = 22 kPa.')
  };

  var Q_P5 = {
    id: 'p8ul-p5', type: 'order', kind: 'explain',
    prompt: q('Hãy xếp 5 chặng sau theo đúng thứ tự xảy ra khi mưa rơi xuống sườn đồi có tường kè chừa lỗ thoát.',
      'Put these 5 stages in order for rain falling on a hillside behind a retaining wall with weep holes.'),
    figure: { svg: figP5, alt: q('Năm ô số trống từ 1 tới 5 nối bằng mũi tên.', 'Five empty numbered boxes from 1 to 5 linked by arrows.') },
    items: [
      { text: q('Mưa rơi xuống đất trên sườn đồi', 'Rain falls onto the hillside soil') },
      { text: q('Nước dồn về phía sau bức tường', 'Water collects behind the wall') },
      { text: q('Nước lọt qua tấm vải lọc và lớp sỏi', 'Water passes through the filter fabric and gravel') },
      { text: q('Nước chảy ra ngoài theo miệng lỗ thoát', 'Water drains out through the weep holes') },
      { text: q('Mặt nước sau tường hạ xuống, tường bị đẩy nhẹ bớt', 'Water behind the wall drops, easing the push') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    hint: q('Với mỗi chặng, giọt nước phải đi qua chỗ nào trước thì mới tới được đây?', 'For each step, where must the drop have been before it could get here?'),
    explain: q('Mưa rơi xuống đất trên đồi, dồn về sau tường, lọt qua vải lọc và sỏi để chảy ra miệng lỗ; cuối cùng mặt nước hạ xuống nên tường bị đẩy nhẹ bớt.',
      'Rain hits the slope, collects behind the wall, passes through fabric and gravel to exit the holes, and finally lowers the water level to ease the push.')
  };

  var Q_P6 = mc('p8ul-p6', 'real-world',
    q('Giả sử bảng so 4 cách cho 10 m tường (nước 12 tới 190 cm; giá 8 tới 47 triệu). Xã cần nước nhiều nhất 50 cm, giá nhiều nhất 20 triệu. Chọn cách nào?',
      'Suppose a table compares 4 plans per 10 m wall (water 12 to 190 cm; cost 8 to 47 million VND). The commune needs at most 50 cm water and 20 million VND. Which fits?'),
    put(
      [q('Cách C, vì nước còn 35 cm (không quá 50 cm) và giá 15 triệu đồng (không quá 20 triệu).', 'Way C, since water is 35 cm (within 50 cm) and cost is 15 million (within 20 million).'),
        q('Cách C là phương án duy nhất giữ cả mặt nước lẫn chi phí trong hai mức xã đặt ra.', 'Way C is the only plan that keeps both water height and cost within the commune limits.'), true],
      [
        [q('Cách A, vì mặt nước còn 12 cm là thấp nhất cả bảng.', 'Way A, since 12 cm is the lowest water level in the table.'),
          q('Cột nước thì đạt, còn cột giá thì sao?', 'The water column passes, but what about cost?')],
        [q('Cách B, vì giá chỉ 8 triệu đồng, rẻ nhất bảng nên tiết kiệm được nhiều kinh phí cho xã.', 'Way B, since 8 million VND is the lowest cost in the table and saves the commune money.'),
          q('Cột giá thì đạt, còn cột nước thì sao?', 'The cost column passes, but what about water?')],
        [q('Cách D, vì mặt nước 110 cm và giá 31 triệu đồng đều ở tầm trung bình của cả bảng.', 'Way D, since 110 cm of water and 31 million VND both sit near the middle of the table.'),
          q('Đặt từng số của cách D cạnh mức xã cần, số nào đạt?', 'Put each Way D number beside its limit. Which one passes?')]
      ], 2),
    q('Cách A quá giá, cách B để nước quá cao, cách D hỏng cả hai. Chỉ cách C đạt: nước 35 cm, không quá 50 cm, và giá 15 triệu đồng, không quá 20 triệu.', 'Way A costs too much, Way B leaves water too high, and Way D fails both. Only Way C passes: 35 cm is within 50 cm and 15 million is within 20 million.'),
    { svg: figP6, alt: q('Bảng bốn cách làm lỗ thoát A, B, C, D với mặt nước còn lại (cm) và giá (triệu đồng).', 'Table of four drainage options A, B, C, D with remaining water height (cm) and cost (million VND).') });

  var Q_A1 = mc('p8ul-a1', 'real-world',
    q('Giả sử mùa mưa này đoạn tường số 3 hơi phồng ra, dây leo trùm kín và khô ráo lúc mưa to, còn đoạn khác chảy thành vòi. Nghi điều gì và kiểm thế nào?',
      'Suppose this rainy season Section 3 bulges slightly, stays vine-covered and dry in heavy rain while other sections flow strongly. What to suspect and how to check?'),
    put(
      [q('Nghi rễ và bùn bít lỗ thoát; xã rào xa, kĩ sư đo mặt nước trước và sau khi thợ thông lỗ.', 'Suspect roots and mud blocked holes; fence off, let engineers check water before and after clearing.'),
        q('Tách người khỏi chỗ phồng rồi so mặt nước trước và sau khi thông lỗ sẽ kiểm chứng nguyên nhân.', 'Keeping people back and comparing water levels before and after clearing tests the cause.'), true],
      [
        [q('Nghi xe tải qua đoạn 3 nhiều hơn mọi năm; đếm xe mỗi ngày ở cả hai đoạn trong 2 tuần', 'Suspect more trucks pass Section 3 than in past years; count trucks at both sections for 2 weeks'),
          q('Xe chạy nhiều thì sao lúc mưa to đoạn này lại khô?', 'If trucks were the cause, why would this section stay dry in heavy rain?')],
        [q('Nghi bê tông đoạn 3 nở ra vì nắng nóng; đo bề dày tường lúc sáng sớm và lúc trưa trong 2 tuần', 'Suspect heat made the Section 3 concrete swell; measure wall thickness at dawn and noon for 2 weeks'),
          q('Mấy đoạn khác cũng phơi nắng như vậy, chúng có phồng không?', 'Other sections get the same sun. Do they bulge?')],
        [q('Nghi nền dưới chân đoạn 3 bị lún; kĩ sư đóng cọc mốc từ xa rồi đo độ lún mỗi tuần một lần', 'Suspect the ground under Section 3 is sinking; engineers set markers and measure the sinking weekly'),
          q('Nền lún có giải thích được vì sao lỗ không chảy nước không?', 'Would sinking ground explain why no water comes out?')]
      ], 0),
    q('Khi các đoạn khác chảy mạnh mà đoạn 3 khô ráo và phồng ra, khả năng cao nước bị kẹt sau tường do rễ và bùn bít lỗ. Xã cần rào xa để an toàn, rồi kĩ sư đo mặt nước trước và sau khi thợ thông lỗ.',
      'When other sections flow strongly while Section 3 stays dry and bulges, trapped water from blocked holes is likely. Fencing the area keeps people safe while engineers measure water levels before and after clearing.'),
    { svg: figA1, alt: q('Đoạn tường khác chảy nước mạnh trong mưa to, còn đoạn 3 có dây leo trùm kín, khô ráo và hơi phồng.', 'Other wall sections flow strongly in heavy rain, while Section 3 is vine-covered, dry, and bulging slightly.') });

  var Q_A2 = mc('p8ul-a2', 'real-world',
    q('Giả sử muốn biết lót lớp sỏi sau lỗ thoát có giúp lỗ lâu nghẹt không. Cách so sánh nào công bằng nhất?',
      'Suppose you want to test whether a gravel layer behind a weep hole keeps it from clogging longer. Which comparison is fairest?'),
    put(
      [q('Dùng 6 thùng giống nhau (3 có sỏi, 3 không), cùng loại đất, cùng lượng nước mỗi ngày, đo ml chảy trong 10 phút suốt 14 ngày.', 'Use 6 matching boxes (3 with gravel, 3 without), same soil and same daily water, measuring the 10-minute flow for 14 days.'),
        q('Lặp lại 3 thùng mỗi nhóm, giữ nguyên đất và nước rồi đo lượng chảy suốt 14 ngày cho thấy độ nghẹt rõ.', 'Repeating 3 boxes per group with fixed soil and water over 14 days shows clogging clearly.'), true],
      [
        [q('Dùng 2 thùng: thùng có sỏi đổ cát sạch hạt to còn thùng không sỏi đổ bùn mịn nhão, rồi rót nước 1 lần và nhìn xem.', 'Use 2 boxes: put clean coarse sand in the gravel box and soft fine mud in the plain box, pour 1 time, and look closely.'),
          q('Đất trong hai thùng khác nhau: lệch là do sỏi hay do đất?', 'The soils differ: is the gap from gravel or soil?')],
        [q('Dùng 6 thùng giống nhau đều có lót lớp sỏi dày như nhau nhưng khoan cỡ lỗ to nhỏ khác nhau, rồi đo nước chảy trong 1 ngày.', 'Use 6 identical boxes that all have a thick gravel layer, drill different hole sizes, and measure water flow for 1 day.'),
          q('Thùng nào là thùng không có sỏi để so?', 'Which box has no gravel to compare with?')],
        [q('Dùng 2 thùng cùng loại đất (1 có sỏi, 1 không), rót nước thật mạnh 1 lần trong đúng 1 phút rồi kết luận ngay lập tức.', 'Use 2 boxes with the exact same soil (1 with gravel, 1 without), pour hard once for 1 minute, and decide right away.'),
          q('Lỗ nghẹt dần qua nhiều ngày, một phút có đủ thấy không?', 'Holes clog over many days. Is one minute enough?')]
      ], 3),
    q('Để so công bằng, cần hai nhóm (3 thùng có sỏi, 3 thùng không sỏi) giống nhau về thùng, đất và lượng nước mỗi ngày, rồi đo lượng nước chảy ra trong 10 phút đều đặn suốt 14 ngày.',
      'A fair test needs two matched groups (3 with gravel, 3 without) with identical boxes, soil, and daily water, measuring 10-minute outflow each day for 14 days.'),
    { svg: figA2, alt: q('Hai thùng mô hình đựng đất, một thùng có dải sỏi xám nhạt sau lỗ và một thùng không có sỏi.', 'Two model boxes of soil, one with a light-grey gravel layer behind the hole and one without.') });

  var Q_A3 = {
    id: 'p8ul-a3', type: 'open', kind: 'explain',
    prompt: q('Tan học vừa dứt mưa to, bạn rủ đứng dưới chân tường kè chờ ba mẹ cho mát; con thấy vết nứt mới và nước chảy đục ngầu. Con nói gì và làm gì?',
      'After heavy rain, a friend suggests waiting under a retaining wall for shade; you spot a fresh crack and muddy water dripping. What do you say and do?'),
    figure: { svg: figA3, alt: q('Bức tường kè xám trung tính có vết nứt dài trên thân và dòng nước đục chảy ra từ ống thoát.', 'A neutral grey retaining wall with a long crack on its face and muddy water dripping from a pipe.') },
    points: [
      q('Nói tường có vết nứt mới và nước đục là dấu hiệu sắp hư, không được đứng đây.', 'Say a fresh crack and muddy drip warn the wall may fail, so do not wait there.'),
      q('Kéo bạn đi xa chân tường và chân dốc ngay, không tới gần coi hay quay phim.', 'Pull your friend far from the wall and slope right away; do not go closer or film.'),
      q('Báo người lớn để báo xã, đồng thời dặn mấy bạn khác đừng lại gần chân tường.', 'Tell adults to alert local authorities and warn other classmates to stay away.')
    ],
    model: q('Mình nói ngay: "Tường có vết nứt mới và nước chảy đục ngầu, có thể sắp hư, đừng đứng đây!" Mình kéo bạn đi xa chân tường và chân dốc liền, không tới gần coi hay quay phim, rồi báo ba mẹ để báo xã và dặn mấy bạn khác tránh xa.',
      'I say right away: "That fresh crack and muddy drip mean the wall may fail—let us leave!" I pull my friend far from the wall and slope without going closer or filming, tell adults to alert local authorities, and warn other students to stay away.'),
    explain: q('Vết nứt mới và nước từ tường kè đổi sang đục ngầu là dấu hiệu bất thường. Việc quan trọng nhất là rời xa chân tường và chân dốc ngay, rồi báo người lớn để chính quyền xử lí.',
      'A fresh crack and muddy water from a retaining wall are warning signs. Moving far from the wall and slope right away and alerting adults keeps everyone safe.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'p8-weep-hole',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất chất lỏng. Vì sao tường giữ đồi lại đục hàng lỗ cho nước chảy?',
      'An extension of Fluid pressure. Why do hillside walls have rows of dripping holes?'),
    terms: [
      q('áp suất chất lỏng', 'liquid pressure'),
      q('độ sâu', 'depth'),
      q('áp lực', 'normal force'),
      q('trọng lượng', 'weight'),
      q('kilôpascal (1 kPa = 1 000 Pa)', 'kilopascal (1 kPa = 1,000 Pa)'),
      q('lỗ thoát nước', 'weep hole')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thắng Nguyễn', verified: '2027-01-02', title: q('Giữ mái dốc bằng thanh thép và thoát nước ra sao?', 'Holding a slope with steel bars and drainage (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=fzylLCCNnBQ' },
      { kind: 'video', lang: 'en', source: 'Practical Engineering', verified: '2027-01-02', title: q('Vì sao tường kè bị sập? (tiếng Anh)', 'Why retaining walls collapse'), url: 'https://www.youtube.com/watch?v=--DKkzWVh-E' }
    ],
    steps: {
      hook: {
        scenario: q('Xe lên dốc đồi, một bên là bức tường bê tông cao giữ cả sườn đất. Trên mặt tường có từng hàng lỗ tròn cắm khúc ống nhựa. Trời tạnh mưa từ sáng mà mấy lỗ vẫn rỉ nước thành vệt. Xây tường cho chắc mà lại đục lỗ rồi để nước chảy hoài.',
          'Riding uphill, a tall concrete wall holds back the slope beside the road. Rows of round pipes poke through the face. Rain stopped hours ago, yet water still drips down in streaks. Why punch holes in a sturdy wall and let water keep dripping?'),
        prompt: q('Theo con, mấy hàng lỗ nhỏ đang rỉ nước trên tường kè là do thợ làm sót hay người ta cố ý chừa sẵn?',
          'Do you think those rows of small dripping holes on the retaining wall are builders mistakes or left there on purpose?'),
        figure: {
          svg: figHook,
          alt: q('Cắt ngang tường kè bê tông xám giữ đất nâu trên đồi, có ống nhỏ trắng xuyên tường rỉ nước.', 'Cross-section of a grey hillside retaining wall holding brown soil, with a white pipe dripping water.')
        },
        options: [
          { text: q('Thợ đổ bê tông bị sót khuôn nên nước trong đồi cứ rò rỉ ra ngoài', 'Builders left gaps in the mould by mistake, so hill water keeps leaking out') },
          { text: q('Người ta cố ý chừa sẵn lỗ cho nước sau tường chảy ra bớt', 'Engineers left the holes on purpose so trapped water drains out') },
          { text: q('Lỗ để móc dây buộc đá lúc xây, xây xong quên chưa trám lại', 'Holes held tie ropes during construction and were left unsealed') }
        ],
        answer: 1,
        reveal: q('Đó là chỗ người ta cố ý chừa sẵn. Khi nước mưa dồn lại sau tường, nó đẩy thêm vào tường rất mạnh; lỗ thoát cho nước đi ra để mặt nước hạ xuống. Vậy nước sau tường tạo ra lực đẩy mạnh cỡ nào?',
          'They are built on purpose. Rainwater pooling behind the wall pushes hard against it; the holes let water escape so the water level stays low. Just how strong is that water push?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng tường kè ven đồi giả sử để con đoán lực đẩy lên tường và việc của từng bộ phận. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use a made-up hillside retaining wall so you can predict push on the wall and each part’s job. Guess first before the picture updates. Only your first guess counts.'),
        widget: 'p8-weep-hole/lab',
        tasks: [
          { id: 'p8ul-t1', auto: true, text: q('Mở Tường bị đẩy nhẹ hơn hay mạnh hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pushed less hard or harder? Get 4 cases right on the first guess.') },
          { id: 'p8ul-t2', auto: true, text: q('Mở Bộ phận này lo việc gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What job does this part do? Get 4 cases right on the first guess.') },
          { id: 'p8ul-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao tường kè ven đồi cần chừa lỗ cho nước chảy ra?', 'Answer for yourself, then tick: why does a hillside retaining wall need holes that drip water?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khi nước mưa dồn lại sau tường', 'When rainwater pools behind the wall'),
            items: [
              {
                svg: figSoilPush,
                alt: q('Khối đất nâu sau tường kè xám tạo mũi tên cam đẩy ngang vào mặt sau tường.', 'Brown soil behind a grey retaining wall pushes sideways with orange arrows.'),
                text: q('Khối đất sau tường vốn luôn tạo lực đẩy lên tường kè.', 'Soil behind the wall already pushes sideways on the retaining wall.')
              },
              {
                svg: figRainPool,
                alt: q('Mưa xanh rơi xuống đất nâu, nước đi vào các kẽ đất và dồn lại phía sau tường.', 'Blue rain falls on brown soil, moving into soil gaps and pooling behind the wall.'),
                text: q('Trời mưa, nước đi xuống các kẽ giữa hạt đất rồi dồn lại ngay phía sau tường.', 'In rain, water moves into gaps between soil grains and collects behind the wall.')
              },
              {
                svg: figDeepPush,
                alt: altDeepPush,
                text: q('Nước có trọng lượng nên có áp suất chất lỏng; càng sâu áp suất càng lớn, đẩy vuông góc vào tường.', 'Water has weight, creating liquid pressure that grows with depth and pushes straight on the wall.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Lỗ trên tường là chỗ thợ làm sót? Không: người ta chừa sẵn từng hàng lỗ cho nước sau tường đi ra.',
              'Are wall holes builders mistakes? No: rows of holes are planned so water behind the wall can escape.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Chỉ có đất mới đẩy tường, nước trong đất không đẩy gì? Không: nước dồn trong đất vẫn có áp suất, càng sâu càng lớn.',
              'Does only soil push the wall while water pushes nothing? No: trapped water in soil still has pressure that grows with depth.')
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Lỗ thoát, lớp lọc và tường kín', 'Weep holes, filters, and sealed walls'),
            items: [
              {
                svg: figHoleDrain,
                alt: altHoleDrain,
                text: q('Chừa lỗ hơi chúc ra ngoài cho nước tự chảy; mặt nước không dâng cao nên phần nước đẩy nhỏ hẳn.', 'Outward-tilted holes let water drain on its own; water stays low so water push drops sharply.')
              },
              {
                svg: figFilterGravel,
                alt: altFilterGravel,
                text: q('Sau lỗ có lớp sỏi và tấm vải lọc: nước lọt qua còn hạt đất bị giữ lại để lỗ lâu nghẹt.', 'Behind the holes sit gravel and filter fabric: water passes while soil grains stay back.')
              },
              {
                svg: figBasement,
                alt: q('Tường tầng hầm bê tông dày không chừa lỗ đang chịu lực đẩy của cả đất và nước sau lưng.', 'A thick sealed basement wall with no holes holding back both soil and water push.'),
                text: q('Tường tầng hầm không chừa lỗ; khi đó kĩ sư phải tính tường đủ dày để đỡ luôn phần nước đẩy.', 'Basement walls have no holes, so engineers design them thick enough to hold water push too.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum,
            alt: q('Hai khung số thật: lỗ rộng 75 mm cách nhau không quá 1,5 m; nước kẹt làm tổng lực đẩy gần gấp đôi.', 'Two sourced numbers: 75 mm holes spaced up to 1.5 m apart; trapped water nearly doubles the total push.')
          },
          {
            type: 'callout', kind: 'real',
            text: q('Lỗ thoát nước thường rộng 75 mm, cách nhau không quá 1,5 m theo bề ngang. Nước kẹt có khi làm tổng lực đẩy tăng gần gấp đôi.',
              'Weep holes are often 75 mm wide, spaced at most 1.5 m horizontally. Trapped water can nearly double total push.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Tường kè nghiêng, nứt mới hay chảy nước đục: đi xa ngay, báo người lớn. Đất sạt, có người bị đè: gọi 114, 115 hoặc 113.',
              'If a wall tilts, shows fresh cracks, or drips muddy water: move far away and tell an adult. If a slide traps someone: call 114, 115, or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là tường kè bị nước kẹt đẩy mạnh. Bên phải là tường có lỗ thoát và lớp lọc giúp mặt nước hạ thấp, đẩy nhẹ hơn.', 'Left: retaining wall pushed hard by trapped water. Right: wall with weep hole and filter lowering water for a lighter push.')
        },
        keyPoints: [
          { svg: figDeepPush, alt: altDeepPush, text: q('Nước dồn sau tường tăng áp suất theo độ sâu, đẩy thêm tường.', 'Trapped water builds pressure with depth, adding extra wall push.') },
          { svg: figHoleDrain, alt: altHoleDrain, text: q('Lỗ thoát hạ mặt nước sau tường, giúp giảm mạnh phần nước đẩy.', 'Weep holes lower water behind the wall, sharply cutting water push.') },
          { svg: figFilterGravel, alt: altFilterGravel, text: q('Sỏi và vải lọc giữ hạt đất lại để lỗ thoát lâu nghẹt.', 'Gravel and filter fabric hold soil grains back so holes stay clear.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Áp suất chất lỏng tăng theo độ sâu giải thích vì sao nước kẹt sau tường đẩy rất mạnh ở gần chân tường.', 'Liquid pressure growing with depth explains why trapped water pushes hardest near the wall base.') },
          { lesson: 'p8-pressure', note: q('Tổng áp lực lên mặt tường tăng lên khi có thêm nước đẩy cộng vào phần đất đẩy.', 'Total force on the wall face rises when water push adds to soil push.') }
        ]
      },
      practice: {
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Ba tình huống giả sử về tường kè và một thí nghiệm nhỏ trong thau ở nhà, cách xa tường thật.',
          'Three made-up retaining-wall situations and a small basin test at home, away from real walls.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Làm trong thau, cách xa tường thật: lấy 2 hộp sữa giấy 1 lít rửa sạch, nhờ người lớn cắt bỏ mặt trên và đục 4 lỗ nhỏ sát đáy một mặt của hộp 1. Đổ cát ẩm bằng nhau, chừng nửa hộp. Đặt trong thau, rót từ từ mỗi hộp 300 ml nước. Chờ 5 phút, lấy thước đo bề ngang chỗ hộp phồng nhất. Làm 3 lần, kẻ bảng. Viết 2 câu: hộp nào phồng hơn, và mấy lỗ nhỏ giúp thành hộp chỗ nào.',
          'Work in a basin, away from real walls: wash 2 empty 1 L milk cartons, ask an adult to cut off the tops and poke 4 small holes near the bottom of one side on carton 1. Fill both halfway with equal damp sand. Set them in a basin and slowly pour 300 ml of water into each. Wait 5 minutes, then measure the widest bulge with a ruler. Repeat 3 times in a table. Write 2 sentences: which carton bulged more, and how the holes helped the wall.')
      },
      review: {
        cards: [
          { id: 'p8ul-r1', front: q('Vì sao tường kè ven đồi lại chừa hàng lỗ nhỏ?', 'Why do hillside retaining walls leave rows of small holes?'), back: q('Để nước mưa sau tường chảy ra ngoài, mặt nước không dâng cao và giảm áp suất nước đẩy lên tường.', 'So rainwater behind the wall drains out, keeping the water level low and reducing water push.') },
          { id: 'p8ul-r2', front: q('Áp suất nước sau tường thay đổi thế nào khi xuống sâu hơn?', 'How does water pressure behind a wall change with depth?'), back: q('Càng xuống sâu dưới mặt nước, áp suất chất lỏng càng lớn và đẩy vuông góc vào mặt tường càng mạnh.', 'Deeper below the water surface, liquid pressure grows larger and pushes harder straight on the wall.') },
          { id: 'p8ul-r3', front: q('Lớp sỏi và tấm vải lọc phía sau lỗ thoát dùng để làm gì?', 'What are the gravel layer and filter fabric behind weep holes for?'), back: q('Giữ các hạt đất ở lại sườn đồi và chỉ cho nước lọt qua để lỗ thoát lâu bị nghẹt.', 'They hold soil grains back on the slope while letting water pass so the holes clog more slowly.') },
          { id: 'p8ul-r4', front: q('Tường tầng hầm không chừa lỗ thoát thì kĩ sư xử lí thế nào?', 'How do engineers handle basement walls that have no weep holes?'), back: q('Kĩ sư phải tính cho tường đủ dày và chắc để chịu luôn cả phần lực đẩy của nước phía sau.', 'Engineers design the wall thick and strong enough to hold the extra water push too.') },
          { id: 'p8ul-r5', front: q('Gặp tường kè có dấu hiệu lạ hay đất sạt thì xử lí an toàn ra sao?', 'What is the safe response to wall warning signs or a landslide?'), back: q('Tường kè nghiêng, nứt mới hay chảy nước đục: đi xa ngay, báo người lớn. Đất sạt, có người bị đè: gọi 114, 115 hoặc 113.', 'If a wall tilts, shows fresh cracks, or drips muddy water: move far away and tell an adult. If a slide traps someone: call 114, 115, or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
