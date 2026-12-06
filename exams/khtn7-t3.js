/* Thi thử tháng 3 · KHTN 7 (Kết nối tri thức): Chương VII · Bài 28 Trao đổi khí ở sinh vật, Bài 29 Vai trò của nước và
 * chất dinh dưỡng đối với sinh vật, Bài 30 Trao đổi nước và chất dinh dưỡng ở thực vật, Bài 31 Trao đổi nước và chất
 * dinh dưỡng ở động vật, Bài 32 Thực hành chứng minh thân vận chuyển nước và lá thoát hơi nước.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm). Thuật ngữ theo bài "Trao đổi nước và chất dinh dưỡng ở thực vật"
 * của app: khí khổng, lông hút, mạch gỗ, mạch rây, thoát hơi nước.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', LEAFC = '#4ade80';
  var LBL = { size: 20, weight: 800, fill: INK };

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  var OK = ['Đúng.', 'Correct.'];
  function ok(vi, en, fbVi, fbEn) { return o(vi, en, fbVi || OK[0], fbEn || OK[1], true); }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }

  /* ---------- hình: khí khổng (hai tế bào hình hạt đậu, khe ở giữa), nền tế bào biểu bì ---------- */
  var figStoma = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="#ecfccb"/>' +
    '<path d="M40,30 h100 v60 h-100 Z M260,30 h100 v60 h-100 Z M40,130 h100 v60 h-100 Z M260,130 h100 v60 h-100 Z" fill="none" stroke="#a3e635" stroke-width="3"/>' +
    '<path d="M200,40 C150,40 140,110 150,140 C160,175 190,184 200,180 C186,150 186,70 200,40 Z" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="4"/>' +
    '<path d="M200,40 C250,40 260,110 250,140 C240,175 210,184 200,180 C214,150 214,70 200,40 Z" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="4"/>' +
    '<ellipse cx="200" cy="110" rx="9" ry="50" fill="#fef9c3" stroke="' + GREEN + '" stroke-width="2"/>' +
    [[170, 80], [166, 120], [178, 150], [230, 80], [234, 120], [222, 150]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#16a34a"/>'; }).join('') +
    arrow(340, 110, 216, 110, RED, 5) + T(360, 118, '?', '', { size: 30, weight: 900, fill: RED }), 220);

  /* ---------- hình: đầu rễ có lông hút, mũi tên chỉ vào một lông hút ---------- */
  var figRootHair = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="#e7cfa9"/>' +
    '<path d="M200,0 C204,60 206,120 202,196 q-2,10 -6,0 C192,120 190,60 186,0 Z" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
    [60, 80, 100, 120, 140].map(function (y, i) { return '<path d="M187,' + y + ' q-' + (30 + i * 4) + ',-4 -' + (52 + i * 4) + ',' + (6 + i) + ' M203,' + (y + 6) + ' q' + (30 + i * 4) + ',-4 ' + (52 + i * 4) + ',' + (6 + i) + '" stroke="#b45309" stroke-width="2.5" fill="none" stroke-linecap="round"/>'; }).join('') +
    arrow(320, 40, 262, 92, RED, 5) + T(336, 36, '?', '', { size: 30, weight: 900, fill: RED }), 220);

  /* ---------- hình: cành cần tây trong cốc nước màu đỏ; mặt cắt ngang thân có các chấm đỏ ---------- */
  var figCelery = card('<path d="M60,90 h90 l-8,110 h-74 Z" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/><path d="M62,110 h86" stroke="' + RED + '" stroke-width="2"/>' +
    '<path d="M98,190 C96,140 100,80 104,40 M110,190 C110,140 112,80 120,36" stroke="#65a30d" stroke-width="10" stroke-linecap="round" fill="none"/>' +
    '<path d="M104,40 q-24,-20 -40,-8 q14,18 40,8 Z M120,36 q10,-26 32,-22 q-6,22 -32,22 Z" fill="#f87171" stroke="#991b1b" stroke-width="2"/>' +
    arrow(170, 120, 230, 120, '#64748b', 5) +
    '<path d="M260,120 C260,80 340,80 344,120 C346,150 300,160 296,146 C290,160 258,150 260,120 Z" fill="#d9f99d" stroke="#4d7c0f" stroke-width="3"/>' +
    [[278, 116], [296, 104], [316, 104], [332, 118], [306, 130], [284, 134]].map(function (p) { return '<circle class="xylem-dot" cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + RED + '"/>'; }).join('') +
    T(302, 190, 'mặt cắt ngang', 'cross-section', LBL), 224);

  /* ---------- hình: hai chậu cây trùm túi nylon ngoài nắng; A còn lá (túi đọng giọt nước), B ngắt hết lá ---------- */
  function pot(x, leaves) {
    var s = '<path d="M' + (x - 34) + ',170 h68 l-8,40 h-52 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.5"/>';
    s += '<line x1="' + x + '" y1="170" x2="' + x + '" y2="74" stroke="#4d7c0f" stroke-width="6"/>';
    if (leaves) [[88, -1], [104, 1], [120, -1], [136, 1]].forEach(function (l) { s += '<ellipse cx="' + (x + l[1] * 22) + '" cy="' + l[0] + '" rx="20" ry="9" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="2"/>'; });
    s += '<path d="M' + (x - 50) + ',170 C' + (x - 56) + ',60 ' + (x - 30) + ',40 ' + x + ',40 C' + (x + 30) + ',40 ' + (x + 56) + ',60 ' + (x + 50) + ',170" fill="#e0f2fe" fill-opacity="0.35" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>';
    if (leaves) [[-40, 80], [-36, 120], [38, 96], [42, 140], [-20, 54], [22, 52]].forEach(function (d) { s += '<path class="drop" d="M' + (x + d[0]) + ',' + d[1] + ' q5,8 0,12 q-5,-4 0,-12 Z" fill="#38bdf8"/>'; });
    return s;
  }
  var figBags = card(pot(110, true) + pot(290, false) + '<circle cx="200" cy="24" r="14" fill="#fbbf24"/>' +
    T(110, 236, 'A', '', { size: 24, weight: 900, fill: INK }) + T(290, 236, 'B', '', { size: 24, weight: 900, fill: INK }), 248);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Trao đổi khí ở sinh vật (Bài 28)', en: 'Part 1 · Gas exchange (Lesson 28)' },
      recap: [
        { vi: 'Ở lá, khí đi ra vào qua **khí khổng** bằng khuếch tán. Khí khổng gồm hai tế bào hình hạt đậu; đủ nước và có ánh sáng thì mở, thiếu nước thì khép lại.', en: 'Gases pass in and out of leaves through **stomata** by diffusion. Each stoma has two bean-shaped guard cells; it opens with light and enough water, closes when water is short.' },
        { vi: 'Động vật trao đổi khí qua da (giun đất), mang (cá), hệ thống ống khí (côn trùng), phổi (chim, thú, người).', en: 'Animals exchange gases through skin (earthworm), gills (fish), tracheae (insects) or lungs (birds, mammals, humans).' }
      ],
      items: [
        q('k7-stoma', 'explain', 'Mũi tên trong hình chỉ vào cấu tạo nào (hai tế bào hình hạt đậu áp sát nhau trên biểu bì lá)?', 'What is the structure the arrow points to (two bean-shaped cells side by side on a leaf surface)?', [
          ok('Khí khổng', 'A stoma'),
          o('Lông hút của rễ', 'A root hair', 'Lông hút nằm ở rễ, là phần kéo dài của tế bào biểu bì rễ. Hai tế bào hình hạt đậu trên lá là khí khổng.', 'Root hairs are on roots. Two bean-shaped cells on a leaf form a stoma.'),
          o('Lục lạp', 'A chloroplast', 'Lục lạp là bào quan nhỏ nằm trong tế bào (các chấm xanh trong hình). Cả cấu tạo có khe ở giữa là khí khổng.', 'Chloroplasts are the small green dots inside cells. The whole slit structure is a stoma.')
        ], 'Khí khổng gồm hai tế bào hình hạt đậu, giữa có khe để khí và hơi nước đi qua.', 'A stoma is two bean-shaped cells with a slit for gases and water vapour.',
          fig(figStoma, 'Hai tế bào hình hạt đậu màu xanh áp sát nhau, ở giữa có một khe hẹp; bên trong có các chấm xanh. Mũi tên đỏ có dấu hỏi chỉ vào khe.', 'Two green bean-shaped cells side by side with a narrow slit between them, green dots inside. A red arrow with a question mark points at the slit.')),
        q('k7-co2-in', 'explain', 'Khi cây quang hợp, khí nào từ không khí đi vào lá qua khí khổng?', 'During photosynthesis, which gas enters the leaf through the stomata?', [
          ok('Carbon dioxide', 'Carbon dioxide'),
          o('Oxygen', 'Oxygen', 'Khi quang hợp, cây tạo ra oxygen rồi thải ra ngoài. Khí đi vào lá là carbon dioxide.', 'Photosynthesis makes oxygen, which leaves the leaf. Carbon dioxide goes in.'),
          o('Hơi nước', 'Water vapour', 'Hơi nước đi ra khỏi lá (thoát hơi nước). Khí đi vào để quang hợp là carbon dioxide.', 'Water vapour goes out (transpiration). Carbon dioxide goes in for photosynthesis.')
        ], 'Khi quang hợp, carbon dioxide vào lá còn oxygen đi ra. Hô hấp thì ngược lại.', 'Photosynthesis: CO₂ in, O₂ out. Respiration: the reverse.'),
        q('k7-stoma-close', 'explain', 'Ở hầu hết các cây, khí khổng khép lại khi nào?', 'In most plants, when do the stomata close?', [
          ok('Khi cây thiếu nước', 'When the plant is short of water'),
          o('Khi có ánh sáng và đủ nước', 'When there is light and enough water', 'Có ánh sáng và đủ nước thì tế bào khí khổng trương lên, khí khổng mở.', 'With light and enough water the guard cells swell and the stoma opens.'),
          o('Không bao giờ, lúc nào cũng mở', 'Never; they are always open', 'Khí khổng đóng mở được. Thiếu nước, tế bào xẹp xuống, khí khổng khép lại để giữ nước.', 'Stomata open and close. When water is short the cells go limp and the stoma closes.')
        ], 'Thiếu nước, tế bào khí khổng xẹp, khí khổng khép lại, cây đỡ mất nước.', 'Short of water, guard cells go limp and the stoma closes, saving water.'),
        q('k7-fish', 'explain', 'Cá trao đổi khí với môi trường qua cơ quan nào?', 'Through which organ do fish exchange gases?', [
          ok('Mang', 'Gills'),
          o('Phổi', 'Lungs', 'Phổi là cơ quan trao đổi khí của chim, thú, người. Cá lấy oxygen hoà tan trong nước qua mang.', 'Lungs are for birds, mammals and humans. Fish take oxygen from water through gills.'),
          o('Da', 'Skin', 'Trao đổi khí qua da là kiểu của giun đất. Cá dùng mang.', 'Gas exchange through the skin is the earthworm’s way. Fish use gills.')
        ], 'Cá hô hấp bằng mang, lấy oxygen hoà tan trong nước.', 'Fish breathe with gills, taking oxygen dissolved in water.'),
        q('k7-insect', 'explain', 'Châu chấu trao đổi khí với môi trường qua cơ quan nào?', 'How does a grasshopper exchange gases?', [
          ok('Hệ thống ống khí', 'Air tubes (tracheae)'),
          o('Mang, như cá', 'Gills, like a fish', 'Mang dùng để lấy oxygen trong nước, như ở cá. Châu chấu sống trên cạn, dùng hệ thống ống khí.', 'Gills take oxygen from water, as in fish. Grasshoppers live on land and use air tubes.'),
          o('Phổi, giống như người', 'Lungs, the way people do', 'Côn trùng không có phổi. Không khí đi vào cơ thể qua các lỗ thở và hệ thống ống khí.', 'Insects have no lungs. Air enters through breathing holes and a system of tubes.')
        ], 'Côn trùng trao đổi khí qua hệ thống ống khí phân nhánh tới các tế bào.', 'Insects exchange gases through branching air tubes that reach the cells.'),
        q('k7-worm', 'explain', 'Giun đất trao đổi khí qua da. Vì sao da giun đất cần luôn ẩm?', 'Earthworms exchange gases through their skin. Why must the skin stay moist?', [
          ok('Khí thấm qua da ẩm', 'Gases pass through moist skin'),
          o('Vì giun đất sống dưới nước', 'Because earthworms live in water', 'Giun đất sống trong đất ẩm, không sống dưới nước. Da ẩm để khí khuếch tán qua da.', 'Earthworms live in damp soil, not water. Moist skin lets gases diffuse through.'),
          o('Vì da ẩm giữ ấm cơ thể', 'Because moist skin keeps it warm', 'Da ẩm không giúp giữ ấm. Lớp ẩm giúp oxygen và carbon dioxide thấm qua da.', 'Moist skin does not keep it warm. The moisture lets oxygen and carbon dioxide pass through.')
        ], 'Giun đất trao đổi khí qua da; khí hoà vào lớp ẩm rồi khuếch tán qua da.', 'Gases dissolve in the moist layer and diffuse through the skin.')
      ] },
    { title: { vi: 'Phần 2 · Vai trò của nước và chất dinh dưỡng (Bài 29)', en: 'Part 2 · The role of water and nutrients (Lesson 29)' },
      items: [
        q('k7-water-role', 'explain', 'Vai trò nào dưới đây là vai trò của nước đối với tế bào?', 'Which of these is a role of water in cells?', [
          ok('Hoà tan và vận chuyển các chất', 'Dissolving and carrying substances'),
          o('Cung cấp năng lượng cho tế bào', 'Supplying energy for the cell’s work', 'Nước không cho năng lượng. Năng lượng đến từ các chất như carbohydrate, lipid được phân giải khi hô hấp tế bào.', 'Water gives no energy. Energy comes from nutrients such as carbohydrates broken down in respiration.'),
          o('Chỉ để làm mát cơ thể', 'Only cooling the body', 'Làm mát chỉ là một vai trò. Nước còn là dung môi, môi trường cho các phản ứng, nguyên liệu của quang hợp.', 'Cooling is only one role. Water is also a solvent, the medium for reactions and a raw material for photosynthesis.')
        ], 'Nước là thành phần chủ yếu của tế bào, là dung môi hoà tan và vận chuyển các chất, tham gia điều hoà nhiệt độ.', 'Water makes up most of the cell, dissolves and carries substances, and helps control temperature.'),
        q('k7-energy', 'explain', 'Nhóm chất nào dưới đây chủ yếu cung cấp năng lượng cho cơ thể?', 'Which group mainly supplies energy to the body?', [
          ok('Tinh bột, đường', 'Starch and sugars'),
          o('Nước và chất khoáng', 'Water and minerals', 'Nước và chất khoáng rất cần nhưng không cung cấp năng lượng.', 'Water and minerals are essential but supply no energy.'),
          o('Các loại vitamin', 'Vitamins of all kinds', 'Vitamin cần với lượng nhỏ để cơ thể hoạt động bình thường, không phải nguồn năng lượng chính.', 'Vitamins are needed in small amounts; they are not the main energy source.')
        ], 'Carbohydrate (và lipid, protein) cung cấp năng lượng; vitamin, chất khoáng, nước tham gia các hoạt động sống khác.', 'Carbohydrates (and fats, proteins) give energy; vitamins, minerals and water do other jobs.'),
        q('k7-nitrogen', 'predict', 'Cây trồng thiếu nitrogen thường có biểu hiện nào?', 'What does a crop usually look like when it lacks nitrogen?', [
          ok('Lá vàng, cây chậm lớn', 'Yellow leaves, slow growth'),
          o('Lá xanh đậm, cây lớn nhanh', 'Dark green leaves, fast growth', 'Đó là biểu hiện của cây đủ nitrogen. Thiếu nitrogen thì lá vàng, cây còi cọc.', 'That is a plant with enough nitrogen. Without it, leaves yellow and growth is stunted.'),
          o('Cây ra hoa sớm, nhiều quả', 'Early flowers and lots of fruit', 'Thiếu chất khoáng làm cây yếu, không làm cây ra nhiều quả hơn.', 'Lacking a mineral weakens the plant; it does not give more fruit.')
        ], 'Nitrogen cần để cây lớn và lá xanh. Thiếu nitrogen thì lá vàng, cây chậm lớn, nên người ta bón phân đạm.', 'Nitrogen is needed for growth and green leaves; that is why farmers add nitrogen fertiliser.'),
        q('k7-sweat', 'real-world', 'Trời nắng nóng, con chạy nhảy nhiều. Vì sao cần uống đủ nước?', 'On a hot day you run about a lot. Why should you drink enough water?', [
          ok('Để bù lượng nước mất qua mồ hôi', 'To replace water lost as sweat'),
          o('Vì nước cung cấp năng lượng để chạy', 'Because water gives energy for running', 'Nước không cho năng lượng. Ta uống để bù nước đã mất khi ra nhiều mồ hôi.', 'Water gives no energy. We drink to replace water lost by sweating.'),
          o('Để cơ thể không ra mồ hôi nữa', 'So the body stops sweating', 'Uống nước không làm ngừng ra mồ hôi. Mồ hôi giúp làm mát cơ thể, nên cần bù nước.', 'Drinking does not stop sweating. Sweat cools you, so the water must be replaced.')
        ], 'Ra nhiều mồ hôi là mất nhiều nước; uống đủ nước để cơ thể không bị thiếu nước.', 'Sweating loses water; drinking enough prevents dehydration.')
      ] },
    { title: { vi: 'Phần 3 · Trao đổi nước và chất dinh dưỡng ở thực vật (Bài 30, 32)', en: 'Part 3 · Water and nutrients in plants (Lessons 30, 32)' },
      recap: [
        { vi: 'Rễ hút nước và chất khoáng nhờ **lông hút**. Nước và chất khoáng đi lên theo **mạch gỗ**; chất hữu cơ từ lá đi tới các bộ phận theo **mạch rây**.', en: 'Roots absorb water and minerals through **root hairs**. Water and minerals go up in the **xylem**; sugars from the leaves travel in the **phloem**.' },
        { vi: 'Phần lớn nước cây hút vào thoát ra ngoài qua khí khổng ở lá (thoát hơi nước).', en: 'Most of the water a plant takes up leaves through the stomata (transpiration).' }
      ],
      items: [
        q('k7-root-hair', 'explain', 'Mũi tên trong hình chỉ vào bộ phận nào mọc ra từ rễ cây?', 'What is the part of the root the arrow points to?', [
          ok('Lông hút', 'A root hair'),
          o('Mạch gỗ', 'Xylem vessels', 'Mạch gỗ nằm bên trong rễ, thân, không nhìn thấy từ ngoài. Các sợi nhỏ mọc ra từ rễ là lông hút.', 'Xylem is inside the root and stem. The fine threads growing out are root hairs.'),
          o('Khí khổng', 'A stoma', 'Khí khổng ở lá, không ở rễ.', 'Stomata are on leaves, not roots.')
        ], 'Lông hút làm tăng bề mặt tiếp xúc với đất, giúp rễ hút nước và chất khoáng.', 'Root hairs give a large surface to absorb water and minerals.',
          fig(figRootHair, 'Một đoạn rễ trong đất, hai bên mọc ra rất nhiều sợi nhỏ. Mũi tên đỏ có dấu hỏi chỉ vào một sợi nhỏ.', 'A root in soil with many fine threads on both sides. A red arrow with a question mark points at one thread.')),
        q('k7-xylem', 'explain', 'Nước và chất khoáng được vận chuyển từ rễ lên lá theo con đường nào?', 'How are water and minerals carried from the roots to the leaves?', [
          ok('Theo mạch gỗ', 'In the xylem'),
          o('Theo mạch rây', 'In the phloem', 'Mạch rây chở chất hữu cơ từ lá đi. Nước và chất khoáng đi lên theo mạch gỗ.', 'Phloem carries sugars from the leaves. Water and minerals go up in the xylem.'),
          o('Qua các khí khổng', 'Through the stomata', 'Khí khổng ở lá là nơi hơi nước thoát ra, không phải đường dẫn nước từ rễ lên.', 'Stomata are where vapour leaves the leaf, not the pipe from the roots.')
        ], 'Mạch gỗ nối liền từ rễ qua thân lên lá, tạo dòng đi lên của nước và chất khoáng.', 'Xylem runs from root to leaf, carrying water and minerals up.'),
        q('k7-phloem', 'explain', 'Chất hữu cơ do lá tạo ra được chuyển xuống củ khoai lang theo con đường nào?', 'How do sugars made in the leaves reach a sweet potato tuber?', [
          ok('Theo mạch rây', 'In the phloem'),
          o('Theo mạch gỗ', 'In the xylem', 'Mạch gỗ chở nước và chất khoáng đi lên. Chất hữu cơ đi theo mạch rây.', 'Xylem carries water and minerals up. Sugars travel in the phloem.'),
          o('Qua các lông hút', 'Through the root hairs', 'Lông hút hút nước và chất khoáng từ đất vào, không chở chất hữu cơ từ lá xuống.', 'Root hairs take in water and minerals; they do not carry sugars down.')
        ], 'Mạch rây vận chuyển chất hữu cơ từ lá tới nơi cần dùng hoặc nơi dự trữ (củ, quả, hạt).', 'Phloem carries sugars from leaves to where they are used or stored.'),
        q('k7-celery', 'predict', 'Cắm cành cần tây vào cốc nước pha màu đỏ khoảng 1 giờ, rồi cắt ngang thân. Mặt cắt sẽ thế nào?', 'A celery stalk stands in red-coloured water for about an hour, then is cut across. What does the cut face show?', [
          ok('Có các chấm đỏ ở chỗ mạch gỗ', 'Red dots where the xylem is'),
          o('Đỏ đều khắp mặt cắt', 'Red all over evenly', 'Nước màu không thấm đều khắp thân mà đi trong các mạch gỗ, nên chỉ thấy các chấm đỏ.', 'The dye does not soak the whole stem; it travels in the xylem, so you see red dots.'),
          o('Không có màu, nước chỉ ở đáy cốc', 'No colour; the water stays at the bottom', 'Thân vận chuyển nước lên trên, nên nước màu đi lên theo mạch gỗ, lá cũng ngả màu.', 'The stem carries water up, so the dye rises in the xylem and even the leaves change colour.')
        ], 'Nước màu đi lên theo mạch gỗ, làm mặt cắt có chấm đỏ và lá ngả màu. Điều đó cho thấy thân vận chuyển nước.', 'The dye rises in the xylem: red dots and coloured leaves show the stem carries water.',
          fig(figCelery, 'Cành cần tây cắm trong cốc nước màu đỏ, lá đã ngả đỏ. Mũi tên chỉ sang mặt cắt ngang thân có sáu chấm đỏ.', 'A celery stalk in a cup of red water, leaves turning red. An arrow points to a cross-section with six red dots.')),
        q('k7-bags', 'explain', 'Hai chậu cây trùm túi nylon, để ngoài nắng: chậu A còn lá, chậu B đã ngắt hết lá. Sau vài giờ, túi A có nhiều giọt nước, túi B gần như khô. Thí nghiệm chứng minh điều gì?', 'Two potted plants are covered with plastic bags in the sun: A has leaves, B has had all its leaves removed. After a few hours bag A is covered in drops; bag B is almost dry. What does this show?', [
          ok('Lá thoát hơi nước', 'Leaves give off water vapour'),
          o('Rễ hút hơi nước từ không khí', 'Roots take water vapour from the air', 'Hai chậu đều có rễ mà chỉ túi A có nước. Điều khác nhau là lá, nên nước thoát ra từ lá.', 'Both have roots but only A has drops. The difference is the leaves.'),
          o('Túi nylon tự tạo ra nước', 'The plastic bag makes water', 'Hai túi giống nhau mà túi B gần như khô, nên nước không do túi tạo ra.', 'The bags are the same but B is dry, so the bag does not make water.')
        ], 'Hai chậu chỉ khác nhau ở lá, mà chậu còn lá có hơi nước đọng lại. Vậy lá thoát hơi nước.', 'Only the leaves differ: the plant with leaves gives off vapour.',
          fig(figBags, 'Hai chậu cây trùm túi nylon trong suốt, có Mặt Trời. Chậu A còn lá, trong túi có nhiều giọt nước xanh. Chậu B chỉ còn thân, túi khô.', 'Two potted plants under clear plastic bags in the sun. A has leaves and many blue drops in its bag. B is a bare stem; its bag is dry.')),
        q('k7-transpire', 'explain', 'Thoát hơi nước có vai trò gì đối với cây?', 'What does transpiration do for the plant?', [
          ok('Kéo nước lên và làm mát lá', 'Pulls water up and cools the leaves'),
          o('Chỉ làm cây mất nước vô ích', 'It only wastes water', 'Thoát hơi nước tạo lực kéo nước và chất khoáng từ rễ lên lá, và giúp lá không quá nóng.', 'Transpiration pulls water and minerals up and keeps leaves from overheating.'),
          o('Giúp rễ lấy oxygen trong đất', 'It helps roots get oxygen from soil', 'Thoát hơi nước diễn ra ở lá, không giúp rễ lấy oxygen trong đất.', 'Transpiration happens at the leaves; it is not how roots get oxygen.')
        ], 'Hơi nước thoát ra ở lá kéo cột nước trong mạch gỗ đi lên và mang theo nhiệt, làm mát lá.', 'Vapour leaving the leaves pulls the water column up and carries heat away.'),
        q('k7-dry-day', 'real-world', 'Lúc nào cây thoát hơi nước mạnh, cần tưới nhiều nước hơn?', 'When does a plant lose water fastest and need more watering?', [
          ok('Trời nắng, khô hanh, có gió', 'Sunny, dry and windy weather'),
          o('Trời mưa phùn, không khí ẩm ướt', 'Damp, drizzly days with moist air', 'Không khí ẩm làm cây thoát hơi nước chậm lại.', 'Moist air slows transpiration down.'),
          o('Ban đêm mát, lặng gió', 'Cool, still nights', 'Ở đa số cây, khí khổng thường đóng vào ban đêm, trời lại mát, nên cây thoát hơi nước ít.', 'In most plants the stomata usually close at night and it is cool, so little water is lost.')
        ], 'Nắng, không khí khô và gió làm lá thoát hơi nước mạnh, nên những ngày đó cần tưới nhiều hơn.', 'Sun, dry air and wind speed up transpiration, so water more on those days.')
      ] },
    { title: { vi: 'Phần 4 · Trao đổi nước và chất dinh dưỡng ở động vật (Bài 31)', en: 'Part 4 · Water and nutrients in animals (Lesson 31)' },
      items: [
        q('k7-absorb', 'explain', 'Ở người, chất dinh dưỡng được hấp thụ chủ yếu ở đâu?', 'In humans, where are nutrients mainly absorbed?', [
          ok('Ruột non', 'The small intestine'),
          o('Dạ dày', 'The stomach', 'Dạ dày co bóp, biến đổi một phần thức ăn. Phần lớn chất dinh dưỡng được hấp thụ ở ruột non.', 'The stomach churns and breaks down some food. Most nutrients are absorbed in the small intestine.'),
          o('Ruột già', 'The large intestine', 'Ruột già chủ yếu hấp thụ lại nước. Chất dinh dưỡng được hấp thụ chủ yếu ở ruột non.', 'The large intestine mainly takes back water. Nutrients are absorbed in the small intestine.')
        ], 'Thức ăn tiêu hoá thành các chất đơn giản rồi hấp thụ chủ yếu ở ruột non để vào máu.', 'Digested food is absorbed into the blood mainly in the small intestine.'),
        q('k7-carry', 'explain', 'Sau khi được hấp thụ, chất dinh dưỡng được đưa tới các tế bào nhờ gì?', 'After absorption, how do nutrients reach the cells?', [
          ok('Máu trong hệ tuần hoàn', 'Blood in the vessels'),
          o('Các dây thần kinh khắp cơ thể', 'Nerves all over the body', 'Dây thần kinh truyền tin, không chở chất dinh dưỡng.', 'Nerves carry signals, not nutrients.'),
          o('Không khí trong phổi', 'Air breathed into the lungs', 'Phổi trao đổi khí, không chở chất dinh dưỡng.', 'Lungs exchange gases; they do not carry nutrients.')
        ], 'Máu vận chuyển chất dinh dưỡng và oxygen tới mọi tế bào.', 'Blood carries nutrients and oxygen to every cell.'),
        q('k7-water-out', 'explain', 'Nước được thải ra khỏi cơ thể người qua những con đường nào?', 'How does water leave the human body?', [
          ok('Nước tiểu, mồ hôi, hơi thở và phân', 'Urine, sweat, breath and faeces'),
          o('Chỉ qua nước tiểu', 'Only in urine', 'Nước tiểu là đường chính nhưng không phải duy nhất. Ta còn mất nước qua mồ hôi, hơi thở, phân.', 'Urine is the main way, not the only one. We also lose water in sweat, breath and faeces.'),
          o('Chỉ qua mồ hôi', 'Only in sweat', 'Mồ hôi chỉ là một đường. Phần lớn nước thải ra qua nước tiểu.', 'Sweat is just one way. Most water leaves in urine.')
        ], 'Nước thải ra qua nước tiểu (nhiều nhất), mồ hôi, hơi thở và phân, nên phải uống bù đủ nước.', 'Water leaves in urine (most), sweat, breath and faeces, so we must drink to replace it.'),
        q('k7-urine', 'predict', 'Bạn An uống rất ít nước cả ngày, nước tiểu có màu vàng sẫm. Điều này cho biết gì?', 'An has drunk very little all day and his urine is dark yellow. What does this suggest?', [
          ok('An đang thiếu nước', 'An is short of water'),
          o('An đang uống thừa nước', 'An has had too much water', 'Thừa nước thì nước tiểu nhạt màu và nhiều. Nước tiểu sẫm màu là dấu hiệu thiếu nước.', 'Too much water makes pale, plentiful urine. Dark urine is a sign of too little.'),
          o('Hoàn toàn bình thường', 'It is completely normal', 'An uống ít mà nước tiểu sẫm màu vì cơ thể đang thiếu nước. An nên uống thêm nước.', 'Little to drink and dark urine means the body is saving water. An should drink more.')
        ], 'Khi thiếu nước, cơ thể thải ít nước tiểu và nước tiểu đậm màu.', 'Short of water, the body makes less, darker urine.'),
        q('k7-colon', 'explain', 'Ruột già có vai trò chủ yếu nào trong trao đổi nước?', 'What is the main role of the large intestine in water exchange?', [
          ok('Hấp thụ lại nước', 'Taking back water'),
          o('Hấp thụ phần lớn chất dinh dưỡng', 'Absorbing most nutrients', 'Phần lớn chất dinh dưỡng được hấp thụ ở ruột non. Ruột già chủ yếu hấp thụ lại nước.', 'Most nutrients are absorbed in the small intestine. The large intestine mainly takes back water.'),
          o('Tiết dịch tiêu hoá tinh bột', 'Making juices to digest starch', 'Tinh bột được tiêu hoá ở miệng và ruột non. Ruột già hấp thụ lại nước.', 'Starch is digested in the mouth and small intestine. The large intestine takes back water.')
        ], 'Ở ruột già, nước tiếp tục được hấp thụ, phần còn lại thành phân.', 'In the large intestine more water is absorbed; the rest becomes faeces.')
      ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    'b7-plant-transport': 'k7-stoma k7-co2-in k7-stoma-close k7-nitrogen k7-root-hair k7-xylem k7-phloem k7-celery k7-bags k7-transpire k7-dry-day'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('khtn7-t3: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  var written = [
    { id: 'w1', points: 1.5,
      prompt: { vi: '**Bài 1** (1,5 điểm).\na) Nêu con đường đi của nước từ đất vào cây, lên lá rồi ra ngoài không khí (kể tên các bộ phận nước đi qua).\nb) Cây trồng bị ngập úng lâu ngày dễ bị chết. Giải thích vì sao.', en: '**Problem 1** (1.5 points).\na) Describe the path of water from the soil into the plant, up to the leaves and out into the air (name the parts it passes).\nb) Crops left waterlogged for a long time often die. Explain why.' },
      solution: { vi: 'a) Nước trong đất → **lông hút** của rễ → vỏ rễ → **mạch gỗ** của rễ → mạch gỗ của thân → mạch gỗ của lá → hơi nước thoát ra ngoài qua **khí khổng** (thoát hơi nước).\nb) Đất ngập úng thiếu không khí, rễ thiếu **oxygen** để hô hấp. Rễ không có đủ năng lượng để hút nước và chất khoáng, lâu ngày rễ bị hỏng, cây chết.\nTự chấm:\n• Đúng hết: a) nêu đủ lông hút, mạch gỗ, khí khổng theo đúng thứ tự; b) nêu được rễ thiếu oxygen để hô hấp.\n• Đúng một phần: a) đúng nhưng b) chỉ nói "nhiều nước quá" mà không nêu thiếu oxygen; hoặc b) đúng nhưng a) nhầm mạch gỗ với mạch rây.\n• Chưa đúng: sai cả hai ý, hoặc nói nước đi lên theo mạch rây và không giải thích được b).',
        en: 'a) Soil water → **root hairs** → root cortex → **xylem** of root → xylem of stem → xylem of leaf → out as vapour through the **stomata** (transpiration).\nb) Waterlogged soil has no air, so roots lack **oxygen** for respiration. Without energy they cannot take up water and minerals; the roots rot and the plant dies.\nSelf-marking:\n• All right: root hairs, xylem, stomata in order; roots short of oxygen in b).\n• Partly right: a) right but b) only "too much water"; or b) right but xylem confused with phloem in a).\n• Not yet right: both parts wrong, or water said to rise in the phloem with no reason for b).' } },
    { id: 'w2', points: 1.5,
      prompt: { vi: '**Bài 2** (1,5 điểm). Bạn Minh muốn chứng minh thân cây vận chuyển nước.\na) Nêu cách bố trí thí nghiệm với một cành hoa hoặc cành cần tây.\nb) Nêu kết quả mong đợi và kết luận.', en: '**Problem 2** (1.5 points). Minh wants to show that a stem carries water.\na) Describe how to set up the experiment with a white flower or a celery stalk.\nb) State the expected result and the conclusion.' },
      solution: { vi: 'a) Cắm cành hoa (màu trắng) hoặc cành cần tây vào cốc nước có pha màu (ví dụ mực đỏ, phẩm màu), để ở chỗ thoáng khoảng 30–60 phút hoặc lâu hơn. Nhờ người lớn cắt cành bằng dao.\nb) Kết quả: cánh hoa hoặc lá **ngả màu** của nước; cắt ngang thân thấy các **chấm màu** ở vị trí mạch gỗ.\nKết luận: nước được **vận chuyển trong thân theo mạch gỗ** đi lên lá, hoa.\nTự chấm:\n• Đúng hết: a) có cành, nước pha màu, thời gian chờ; b) nêu lá hoặc hoa ngả màu, mặt cắt có chấm màu và kết luận nước đi theo mạch gỗ.\n• Đúng một phần: bố trí đúng nhưng kết luận thiếu "mạch gỗ"; hoặc nêu đúng kết quả mà bố trí thiếu nước pha màu.\n• Chưa đúng: không dùng nước màu nên không thấy được đường đi của nước, hoặc kết luận nước đi theo mạch rây.',
        en: 'a) Stand a white flower or celery stalk in coloured water (red ink or food dye) for 30–60 minutes or longer. Ask an adult to cut the stem.\nb) Result: petals or leaves **take on the colour**; a cross-section shows **coloured dots** where the xylem is. Conclusion: water is **carried up the stem in the xylem**.\nSelf-marking:\n• All right: stem, coloured water, waiting time; colour in leaves/petals, coloured dots and the xylem conclusion.\n• Partly right: set-up right but no "xylem"; or right result without coloured water in the set-up.\n• Not yet right: no dye so nothing can be seen, or water said to travel in the phloem.' } }
  ];

  KL.mockExams.register({
    id: 'khtn7-t3', course: 'khtn7', grade: 7, month: 3, minutes: 45,
    title: { vi: 'Thi thử tháng 3 · Khoa học tự nhiên 7', en: 'March practice test · Grade 7 science' },
    scope: { vi: 'Chương VII · Trao đổi khí, nước và chất dinh dưỡng (Bài 28–32)', en: 'Chapter VII · Gas exchange, water and nutrients (Lessons 28–32)' },
    intro: [{ vi: 'Mỗi phần có mục **Ôn nhanh**, con mở ra xem nếu cần. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải để tự chấm.', en: 'Each part has a **Quick recap** you can open. Do the written problems on paper and mark them after submitting.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
