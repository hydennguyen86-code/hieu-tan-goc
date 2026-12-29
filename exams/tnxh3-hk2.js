/* Ôn cuối năm · Tự nhiên và Xã hội 3 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018).
 * Nguồn tham khảo: Nội dung 11 bài học TNXH 3 đã đối chiếu SGK Kết nối tri thức trong REPO-GOC/lessons/ (các bài s3-plant-parts đến s3-day-night,
 * (Chủ đề 4–6, Bài 13–30) và khuôn mã REPO-GOC/exams/tnxh3-t5.js, toan3-hk2.js; đọc ngày 17/12/2026.
 * Tính nguyên bản: Toàn bộ 20 câu trắc nghiệm và 8 hình vẽ SVG được biên soạn mới hoàn toàn cho đề ôn cuối năm,
 * không sao chép câu hỏi từ 5 đề thi thử tháng (tnxh3-t1..t5), bài học hay nguồn bên ngoài.
 * Cấu trúc: 20 câu trắc nghiệm, không tự luận (lớp 3), 35 phút, final: true, month: 5.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309';

  function card360(inner, h) {
    return '<svg viewBox="0 0 360 ' + (h || 200) + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="352" height="' + ((h || 200) - 8) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
      inner + '</svg>';
  }
  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }

  /* ---------- Hình 1 (hk3-01): Hoa trắng cắm cốc nước màu đỏ chuyển hồng ---------- */
  var figFlowerCup = fig(card360(
    '<rect x="44" y="114" width="64" height="58" rx="6" fill="#fecaca" stroke="' + RED + '" stroke-width="2"/>' +
    '<line x1="76" y1="146" x2="76" y2="66" stroke="' + GREEN + '" stroke-width="5"/>' +
    '<circle cx="76" cy="54" r="18" fill="#ffffff" stroke="' + INK + '" stroke-width="2"/>' +
    T(76, 192, 'Lúc đầu', 'At first', { size: 18, weight: 700, fill: INK }) +
    '<line x1="138" y1="106" x2="210" y2="106" stroke="' + INK + '" stroke-width="3"/>' +
    '<polygon points="214,106 202,99 202,113" fill="' + INK + '"/>' +
    '<rect x="248" y="114" width="64" height="58" rx="6" fill="#fecaca" stroke="' + RED + '" stroke-width="2"/>' +
    '<line x1="280" y1="146" x2="280" y2="66" stroke="' + GREEN + '" stroke-width="5"/>' +
    '<circle cx="280" cy="54" r="18" fill="#f9a8d4" stroke="' + RED + '" stroke-width="2"/>' +
    T(280, 192, 'Hôm sau', 'Next day', { size: 18, weight: 700, fill: RED }),
    206
  ), 'Hai cốc nước màu đỏ: cốc trái có hoa trắng lúc đầu, mũi tên sang cốc phải hôm sau cánh hoa đổi màu hồng.', 'Two cups of red water: a white flower at first on the left, and a pink flower the next day on the right.');

  /* ---------- Hình 2 (hk3-04): Con ếch (da trần) và con rùa (mai cứng) ---------- */
  var figAnimalCover = fig(card360(
    '<rect x="18" y="28" width="152" height="148" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<ellipse cx="94" cy="96" rx="40" ry="26" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<circle cx="76" cy="74" r="8" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
    '<circle cx="112" cy="74" r="8" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
    T(94, 158, 'Ếch', 'Frog', { size: 19, weight: 800, fill: GREEN }) +
    '<rect x="190" y="28" width="152" height="148" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>' +
    '<path d="M224,110 A42,36 0 0 1 308,110 Z" fill="#a16207" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect x="220" y="110" width="92" height="10" rx="4" fill="#d97706"/>' +
    T(266, 158, 'Rùa', 'Turtle', { size: 19, weight: 800, fill: AMBER }),
    196
  ), 'Hai ô hình: bên trái là con ếch màu xanh lá, bên phải là con rùa có chiếc mai cứng hình vòm.', 'Two boxes: a green frog on the left and a turtle with a hard dome shell on the right.');

  /* ---------- Hình 3 (hk3-07): Ống tiêu hoá và tuyến tiêu hoá gửi dịch vào ---------- */
  var figDigestGland = fig(card360(
    '<rect x="18" y="34" width="142" height="128" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(89, 82, 'Tuyến nước bọt', 'Saliva glands', { size: 18, weight: 700, fill: BLUE }) +
    T(89, 128, 'Gan, tuỵ', 'Liver, pancreas', { size: 18, weight: 700, fill: BLUE }) +
    '<line x1="162" y1="98" x2="206" y2="98" stroke="' + RED + '" stroke-width="3.5"/>' +
    '<polygon points="210,98 198,91 198,105" fill="' + RED + '"/>' +
    '<rect x="214" y="34" width="128" height="128" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>' +
    T(278, 86, 'Ống tiêu hoá', 'Food tube', { size: 18, weight: 800, fill: AMBER }) +
    T(278, 130, '(thức ăn đi)', '(food path)', { size: 18, weight: 600, fill: INK }),
    190
  ), 'Sơ đồ gồm ô Tuyến nước bọt, gan, tuỵ có mũi tên chỉ vào ô Ống tiêu hoá nơi thức ăn đi qua.', 'Diagram showing saliva glands, liver, and pancreas pointing into the digestive tube where food passes.');

  /* ---------- Hình 4 (hk3-09): Máu đi qua phổi rồi từ tim đi khắp cơ thể ---------- */
  var figBloodFlow = fig(card360(
    '<rect x="20" y="54" width="96" height="84" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(68, 102, '?', '', { size: 26, weight: 900, fill: RED }) +
    '<line x1="118" y1="96" x2="146" y2="96" stroke="' + RED + '" stroke-width="3.5"/>' +
    '<polygon points="150,96 138,89 138,103" fill="' + RED + '"/>' +
    '<rect x="152" y="54" width="76" height="84" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>' +
    T(190, 102, 'Tim', 'Heart', { size: 19, weight: 800, fill: RED }) +
    '<line x1="230" y1="96" x2="254" y2="96" stroke="' + RED + '" stroke-width="3.5"/>' +
    '<polygon points="258,96 246,89 246,103" fill="' + RED + '"/>' +
    '<rect x="260" y="54" width="84" height="84" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(302, 102, 'Cơ thể', 'Body', { size: 18, weight: 800, fill: GREEN }) +
    T(180, 34, 'Máu lấy ô-xi rồi đi nuôi cơ thể', 'Blood picks up O2 for body', { size: 18, weight: 700, fill: INK }),
    176
  ), 'Sơ đồ đường máu: ô dấu hỏi nơi lấy ô-xi có mũi tên tới Tim, rồi mũi tên tới Cơ thể.', 'Blood flow diagram: a question-mark box where oxygen is picked up leads to the Heart, then to the Body.');

  /* ---------- Hình 5 (hk3-11): Đường truyền tin và lệnh của cơ quan thần kinh ---------- */
  var figNerveSignal = fig(card360(
    '<rect x="16" y="58" width="96" height="76" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(64, 102, 'Mắt thấy', 'Eyes see', { size: 18, weight: 700, fill: BLUE }) +
    '<line x1="114" y1="84" x2="142" y2="84" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="144" y="58" width="72" height="76" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>' +
    T(180, 102, 'Não', 'Brain', { size: 19, weight: 800, fill: AMBER }) +
    '<line x1="218" y1="108" x2="246" y2="108" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="248" y="58" width="96" height="76" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(296, 102, 'Tay bắt', 'Hands catch', { size: 18, weight: 700, fill: GREEN }) +
    T(180, 166, 'Dây thần kinh nối ở giữa', 'Nerves connect them', { size: 18, weight: 700, fill: RED }),
    188
  ), 'Sơ đồ ba ô: Mắt thấy nối tới Não rồi nối tới Tay bắt, phía dưới ghi Dây thần kinh nối ở giữa.', 'Three-box diagram: Eyes see connects to Brain, then to Hands catch, with Nerves connecting them.');

  /* ---------- Hình 6 (hk3-14): Sơ đồ sân trường với hướng Bắc ở trên ---------- */
  var figMapYard = fig(card360(
    '<line x1="56" y1="74" x2="56" y2="30" stroke="' + RED + '" stroke-width="3.5"/>' +
    '<polygon points="56,22 48,36 64,36" fill="' + RED + '"/>' +
    T(56, 98, 'Bắc', 'North', { size: 19, weight: 800, fill: RED }) +
    '<rect x="130" y="34" width="170" height="58" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(215, 69, 'Dãy lớp học', 'Classrooms', { size: 18, weight: 800, fill: BLUE }) +
    '<rect x="130" y="120" width="170" height="54" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(215, 153, 'Cổng trường', 'School gate', { size: 18, weight: 800, fill: GREEN }),
    194
  ), 'Sơ đồ trường học: mũi tên đỏ chỉ lên trên ghi Bắc; Dãy lớp học ở trên và Cổng trường ở ngay phía dưới.', 'School map: a red upward arrow marks North; Classrooms are above and the School gate is directly below.');

  /* ---------- Hình 7 (hk3-16): Quả địa cầu với 5 đới khí hậu đối xứng qua xích đạo ---------- */
  var figZones5 = fig(card360(
    '<circle cx="180" cy="100" r="80" fill="#fef08a" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<path d="M126,42 A80,80 0 0 1 234,42 Z" fill="#bae6fd"/>' +
    '<path d="M126,158 A80,80 0 0 0 234,158 Z" fill="#bae6fd"/>' +
    '<line x1="100" y1="100" x2="260" y2="100" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    T(180, 108, 'Xích đạo', 'Equator', { size: 18, weight: 800, fill: RED }) +
    T(302, 46, 'Cực Bắc', 'N. Pole', { size: 18, weight: 700, fill: BLUE }) +
    T(302, 166, 'Cực Nam', 'S. Pole', { size: 18, weight: 700, fill: BLUE }),
    200
  ), 'Quả địa cầu có đường nét đứt màu đỏ ở giữa ghi Xích đạo, hai vùng xanh nhạt ở đầu trên Cực Bắc và đầu dưới Cực Nam.', 'A globe with a red dashed Equator across the middle and light blue caps at the North and South Poles.');

  /* ---------- Hình 8 (hk3-19): Mặt Trời chiếu sáng một nửa Trái Đất ---------- */
  var figDayNight = fig(card360(
    '<rect x="8" y="8" width="344" height="176" rx="12" fill="#0f172a"/>' +
    '<circle cx="56" cy="96" r="34" fill="#fbbf24"/>' +
    '<line x1="102" y1="74" x2="148" y2="74" stroke="#fde047" stroke-width="3"/>' +
    '<line x1="102" y1="96" x2="148" y2="96" stroke="#fde047" stroke-width="3"/>' +
    '<line x1="102" y1="118" x2="148" y2="118" stroke="#fde047" stroke-width="3"/>' +
    '<circle cx="236" cy="96" r="56" fill="#334155" stroke="#94a3b8" stroke-width="2"/>' +
    '<path d="M236,40 A56,56 0 0 0 236,152 Z" fill="#38bdf8"/>' +
    T(56, 162, 'Mặt Trời', 'Sun', { size: 18, weight: 800, fill: '#fde68a' }) +
    T(206, 102, 'Ngày', 'Day', { size: 18, weight: 800, fill: '#0f172a' }) +
    T(266, 102, 'Đêm', 'Night', { size: 18, weight: 800, fill: '#f8fafc' }),
    192
  ), 'Mặt Trời vàng bên trái chiếu tia sáng vào Trái Đất hình cầu: nửa hướng về Mặt Trời sáng (Ngày), nửa kia tối (Đêm).', 'Yellow Sun on the left shining rays onto the round Earth: the facing half is bright (Day) and the far half is dark (Night).');

  /* ---------- 3 nhóm câu hỏi (20 câu trắc nghiệm, không tự luận) ---------- */
  var groups = [
    {
      title: { vi: 'Phần 1 · Thực vật và động vật (Chủ đề 4, Bài 13–16)', en: 'Part 1 · Plants and animals (Topic 4, Lessons 13–16)' },
      items: [
        q('hk3-01', 'explain', 's3-plant-parts',
          'Cắm hoa trắng vào cốc nước màu đỏ, hôm sau hoa đổi hồng. Bộ phận nào dẫn nước màu lên hoa?',
          'A white flower in red water turns pink next day. Which plant part carried the coloured water up?',
          [
            o('Thân cây', 'The stem', 'Thân cây dẫn nước và chất hoà tan đi lên tới hoa.', 'The stem carries water up to the flower.', true),
            o('Hạt cây', 'The seed', 'Hạt dùng để mọc thành cây mới, không dẫn nước lên hoa.', 'Seeds grow new plants; they do not carry water up.'),
            o('Vỏ quả', 'The fruit skin', 'Bông hoa cắm trong cốc không có quả để dẫn nước.', 'The cut flower has no fruit to carry water.'),
            o('Cánh hoa', 'The petals', 'Cánh hoa chỉ đổi màu sau khi thân đã dẫn nước lên.', 'Petals only turn pink after the stem carries water up.')
          ],
          'Thân cây có nhiệm vụ vận chuyển nước lên cành, lá và hoa.',
          'The stem transports water upward to branches, leaves, and flowers.',
          figFlowerCup),
        q('hk3-02', 'real-world', 's3-plant-parts',
          'Sau mưa lớn, chậu rau nhà con ngập úng nhiều ngày khiến lá vàng dần. Vì sao?',
          'After heavy rain, a potted plant stays flooded for days and leaves turn yellow. Why?',
          [
            o('Rễ cây thiếu không khí và bị thối', 'Roots lack air and start to rot', 'Đất ngập nước lâu làm rễ không lấy được không khí nên dễ thối.', 'Flooded soil keeps air from the roots, causing root rot.', true),
            o('Lá cây có quá nhiều ánh nắng', 'Leaves get too much sunlight', 'Lá vàng ở đây là do đất ngập úng, không phải do nắng.', 'Yellowing here comes from waterlogged soil, not sunlight.'),
            o('Rễ cây thích ngâm nước càng lâu càng tốt', 'Roots grow better when flooded longer', 'Tưới quá nhiều hay ngập úng đều làm hại rễ cây.', 'Too much water harms plant roots instead of helping.'),
            o('Đất trong chậu biến thành cát trắng', 'Soil in the pot turns into sand', 'Ngập úng làm đất thiếu không khí cho rễ, không đổi đất thành cát.', 'Flooding removes air around roots; soil does not become sand.')
          ],
          'Nước thiếu hay thừa đều hại cây; đất ngập lâu làm rễ thiếu không khí và thối.',
          'Too little or too much water harms plants; flooded roots lack air and rot.'),
        q('hk3-03', 'find-error', 's3-plant-parts',
          'Nam nói: "Cây lớn nhanh là do rễ ăn hết đất trong chậu." Nam sai ở đâu?',
          'Nam says: "Plants grow fast because roots eat the soil." Where is Nam wrong?',
          [
            o('Thức ăn của cây do lá tự làm, không phải ăn đất', 'Leaves make plant food; roots do not eat soil', 'Cây lớn lên mà đất trong chậu gần như không vơi; lá mới là nơi làm thức ăn.', 'Soil barely shrinks as plants grow; leaves make the food.', true),
            o('Rễ cây chỉ ăn sỏi đá chứ không ăn đất mềm', 'Roots only eat pebbles instead of soft soil', 'Rễ hút nước và chất khoáng hoà tan, không ăn đất hay sỏi đá.', 'Roots absorb water and minerals; they never eat soil or stones.'),
            o('Cây lớn lên nhờ hoa ăn sâu bọ mỗi ngày', 'Plants grow because flowers eat insects daily', 'Cây xanh tự làm thức ăn ở lá nhờ ánh sáng, nước và không khí.', 'Green plants make food in leaves using light, water, and air.'),
            o('Nam nói đúng vì chậu cây luôn hết sạch đất', 'Nam is right because pots lose all their soil', 'Đất trong chậu gần như không vơi khi cây lớn lên.', 'The soil in a pot barely decreases as a plant grows.')
          ],
          'Cây không ăn đất; lá dùng ánh sáng, nước và không khí để làm thức ăn cho cây.',
          'Plants do not eat soil; leaves use light, water, and air to make food.'),
        q('hk3-04', 'explain', 's3-animal-parts',
          'Nhìn hình ếch và rùa. Chiếc mai cứng bao phủ bên ngoài giúp con rùa làm gì?',
          'Look at the frog and turtle. How does the hard shell help the turtle?',
          [
            o('Che chở cơ thể khi gặp nguy hiểm', 'Protects its body from danger', 'Rùa có thể rụt đầu và chân vào mai cứng để tự bảo vệ.', 'A turtle can pull its head and legs inside for safety.', true),
            o('Giúp rùa bay cao trên bầu trời', 'Helps the turtle fly high in the sky', 'Rùa không có cánh và không thể bay; mai dùng để che chở.', 'Turtles have no wings and cannot fly; shells protect them.'),
            o('Giúp rùa hít thở thay cho mũi', 'Lets the turtle breathe instead of its nose', 'Mai cứng bảo vệ thân rùa, không phải cơ quan hô hấp.', 'The hard shell protects the body; it is not for breathing.'),
            o('Giúp rùa tự làm thức ăn như lá cây', 'Makes food like a plant leaf', 'Động vật không tự làm thức ăn bằng ánh sáng như lá cây.', 'Animals cannot make food from sunlight like leaves do.')
          ],
          'Vảy và mai cứng giúp che chở cơ thể một số động vật như rùa, cá, rắn.',
          'Scales and hard shells protect the bodies of animals like turtles, fish, and snakes.',
          figAnimalCover),
        q('hk3-05', 'explain', 's3-animal-parts',
          'Ếch không có lông hay vảy mà có lớp da trần. Da ếch luôn cần đặc điểm nào?',
          'Frogs have bare skin with no fur or scales. How must frog skin stay?',
          [
            o('Luôn ẩm ướt', 'Always moist', 'Ếch có da trần và cần giữ da luôn ẩm để sống khoẻ.', 'Frogs have bare skin that must stay moist.', true),
            o('Luôn khô cứng như đá', 'Always dry like stone', 'Da ếch bị khô quá lâu sẽ rất hại cho ếch.', 'Dry skin harms frogs; their skin needs moisture.'),
            o('Phủ đầy lông vũ dày', 'Covered in thick feathers', 'Chim, gà mới có lông vũ; ếch có da trần.', 'Birds and chickens have feathers; frogs have bare skin.'),
            o('Mọc thêm mai cứng như rùa', 'Growing a hard shell like a turtle', 'Rùa mới có mai cứng, còn ếch có da trần mềm và ẩm.', 'Turtles have hard shells, while frogs have soft moist skin.')
          ],
          'Ếch có da trần, không lông, không vảy; da ếch cần luôn ẩm.',
          'Frogs have bare skin without fur or scales; it must stay moist.'),
        q('hk3-06', 'real-world', 's3-use-wisely',
          'Ở trường, việc làm nào giúp con dùng giấy vở hợp lí để góp phần bảo vệ cây xanh?',
          'At school, which habit uses paper wisely and helps save trees?',
          [
            o('Viết kín hai mặt giấy, không xé trang trắng', 'Write on both sides and do not tear blank pages', 'Giấy làm từ gỗ cây nên dùng tiết kiệm giúp giảm chặt cây.', 'Paper comes from wood, so saving paper saves trees.', true),
            o('Xé giấy trắng gấp thật nhiều máy bay thả chơi', 'Tear clean pages to fold many paper planes', 'Xé bỏ giấy trắng gây lãng phí gỗ từ rừng cây.', 'Tearing clean pages wastes wood from trees.'),
            o('Dùng vở mới mỗi tuần dù vở cũ còn nhiều trang', 'Start a new notebook every week', 'Bỏ phí trang trắng là dùng thực vật chưa hợp lí.', 'Leaving blank pages unused wastes plant resources.'),
            o('Vứt giấy vụn bừa bãi ra sân trường', 'Throw scrap paper across the schoolyard', 'Cần giữ vệ sinh và thu gom giấy loại để tái chế.', 'Keep the yard clean and collect scrap paper for recycling.')
          ],
          'Giấy vở làm từ gỗ cây; dùng tiết kiệm giấy vở là sử dụng hợp lí thực vật.',
          'Notebooks come from wood; saving paper is a wise way to use plants.')
      ]
    },
    {
      title: { vi: 'Phần 2 · Con người và sức khoẻ (Chủ đề 5, Bài 17–24)', en: 'Part 2 · Humans and health (Topic 5, Lessons 17–24)' },
      items: [
        q('hk3-07', 'explain', 's3-digestion',
          'Nhìn sơ đồ. Tuyến nước bọt, gan và tuỵ có nhiệm vụ gì trong tiêu hoá?',
          'Look at the diagram. What do saliva glands, liver, and pancreas do in digestion?',
          [
            o('Tiết dịch tiêu hoá vào ống, thức ăn không đi qua', 'Send digestive juices into the tube; food does not pass through', 'Các tuyến tiêu hoá nằm ngoài ống, chỉ gửi dịch vào giúp biến đổi thức ăn.', 'Digestive glands sit outside the tube and send juices in.', true),
            o('Đẩy thức ăn trực tiếp từ gan ra hậu môn', 'Push food straight from liver to anus', 'Thức ăn chỉ đi trong ống tiêu hoá, không đi vào gan.', 'Food travels inside the digestive tube, not through the liver.'),
            o('Bơm máu đỏ đi khắp các ngón tay', 'Pump red blood to the fingers', 'Tim mới có nhiệm vụ bơm máu đi khắp cơ thể.', 'The heart pumps blood around the body, not digestive glands.'),
            o('Điều khiển mắt nhìn và chân chạy nhảy', 'Control the eyes and running legs', 'Não và cơ quan thần kinh mới điều khiển mắt và chân tay.', 'The brain and nervous system control eyes and legs.')
          ],
          'Tuyến nước bọt, gan và tuỵ là các tuyến tiêu hoá gửi dịch vào ống tiêu hoá.',
          'Saliva glands, liver, and pancreas send digestive juices into the food tube.',
          figDigestGland),
        q('hk3-08', 'explain', 's3-digestion',
          'Trong cơ quan tiêu hoá, bộ phận nào hút bớt nước để cặn bã tạo thành phân?',
          'In the digestive system, which part absorbs water so waste forms stool?',
          [
            o('Ruột già', 'The large intestine', 'Ruột già hút bớt nước rồi đưa chất bã thành phân ra hậu môn.', 'The large intestine absorbs water and forms stool.', true),
            o('Thực quản', 'The gullet', 'Thực quản chỉ bóp đẩy thức ăn từ miệng xuống dạ dày.', 'The gullet only pushes food from mouth to stomach.'),
            o('Tuyến nước bọt', 'Saliva glands', 'Tuyến nước bọt tiết nước bọt ở miệng để làm ẩm thức ăn.', 'Saliva glands wet food inside the mouth.'),
            o('Khoang miệng', 'The mouth', 'Miệng nhai và nghiền nhỏ thức ăn ở chặng đầu tiên.', 'The mouth chews food at the very first step.')
          ],
          'Ruột già hút bớt nước từ chất bã để tạo thành phân, thải ra ngoài qua hậu môn.',
          'The large intestine absorbs water from waste to form stool.'),
        q('hk3-09', 'explain', 's3-circulation',
          'Nhìn sơ đồ đường đi của máu. Ô dấu hỏi (?) nơi máu lấy khí ô-xi là bộ phận nào?',
          'Look at the blood flow diagram. Where (?) does blood pick up oxygen?',
          [
            o('Phổi', 'The lungs', 'Máu đi qua phổi để nhận khí ô-xi rồi theo tim đi nuôi cơ thể.', 'Blood passes through the lungs to pick up oxygen.', true),
            o('Dạ dày', 'The stomach', 'Dạ dày co bóp thức ăn, không phải nơi máu lấy khí ô-xi.', 'The stomach digests food; it is not where blood gets oxygen.'),
            o('Ruột già', 'The large intestine', 'Ruột già hút nước từ chất bã tiêu hoá, không lấy khí ô-xi.', 'The large intestine absorbs water from waste, not oxygen.'),
            o('Hộp sọ', 'The skull', 'Hộp sọ che chở cho não, không trao đổi khí cho máu.', 'The skull protects the brain and does not supply oxygen.')
          ],
          'Máu nhận khí ô-xi khi đi qua phổi rồi được tim bơm đi nuôi khắp cơ thể.',
          'Blood picks up oxygen in the lungs before the heart pumps it to the body.',
          figBloodFlow),
        q('hk3-10', 'explain', 's3-circulation',
          'Khi con ngồi yên đọc sách trên ghế, máu trong cơ thể con có lưu thông không?',
          'When you sit still reading a book, does blood still flow inside your body?',
          [
            o('Có, tim vẫn co bóp đều để bơm máu', 'Yes, the heart still beats to pump blood', 'Tim co bóp liên tục cả khi con nghỉ ngơi hay ngủ.', 'Your heart beats nonstop even while you sit or sleep.', true),
            o('Không, máu chỉ chảy khi con chạy nhảy', 'No, blood flows only when running', 'Chạy làm tim đập nhanh hơn, nhưng ngồi yên tim vẫn bơm máu.', 'Running makes the heart beat faster, yet it still beats at rest.'),
            o('Không, máu dừng hẳn để tim nghỉ ngơi', 'No, blood stops so the heart can rest', 'Máu phải luôn lưu thông để mang ô-xi nuôi cơ thể.', 'Blood must keep moving to bring oxygen to every part.'),
            o('Chỉ chảy ở hai bàn chân, không lên đầu', 'It flows only in the feet, not the head', 'Máu luôn chảy khắp cơ thể, kể cả lên não.', 'Blood flows all over the body, including to the brain.')
          ],
          'Khi con ngồi yên, tim vẫn co bóp đều đặn để máu luôn lưu thông nuôi cơ thể.',
          'Even at rest, the heart keeps pumping blood throughout the body.'),
        q('hk3-11', 'explain', 's3-nervous',
          'Nhìn sơ đồ. Khi mắt thấy bóng và tay bắt lấy, dây thần kinh làm nhiệm vụ gì?',
          'Look at the diagram. When eyes see a ball and hands catch it, what do nerves do?',
          [
            o('Đưa tin về não và truyền lệnh ra tay chân', 'Carry signals to the brain and orders to hands', 'Dây thần kinh nối các bộ phận với não và tuỷ sống để truyền tin, lệnh.', 'Nerves carry messages to the brain and orders to limbs.', true),
            o('Bơm máu đỏ nuôi các ngón tay', 'Pump red blood into the fingers', 'Mạch máu và tim mới làm nhiệm vụ bơm, dẫn máu.', 'The heart and blood vessels carry blood, not nerves.'),
            o('Nghiền nhỏ thức ăn thành chất bổ', 'Break down food into nutrients', 'Cơ quan tiêu hoá mới làm nhiệm vụ tiêu hoá thức ăn.', 'The digestive system breaks down food, not nerves.'),
            o('Che chở hộp sọ khỏi va đập mạnh', 'Shield the skull from hard hits', 'Mũ bảo hiểm và hộp sọ bảo vệ não; dây thần kinh truyền tin và lệnh.', 'Helmets and the skull protect the brain; nerves send signals.')
          ],
          'Dây thần kinh làm nhiệm vụ đưa tin về não, tuỷ sống và truyền lệnh ra tay chân.',
          'Nerves carry information to the brain and spinal cord and send orders out.',
          figNerveSignal),
        q('hk3-12', 'real-world', 's3-harmful',
          'Đã khuya mà con vẫn còn bài tập. Cách nào giúp bảo vệ cơ quan thần kinh tốt nhất?',
          'It is late at night and you still have homework. What best protects your nervous system?',
          [
            o('Đi ngủ đúng giờ, sáng mai dậy sớm làm tiếp', 'Go to bed on time and finish in the morning', 'Ngủ đủ giấc giúp não nghỉ ngơi và tỉnh táo hơn hôm sau.', 'Enough sleep lets your brain rest and stay sharp.', true),
            o('Thức đến nửa đêm để làm cho xong hết', 'Stay up until midnight to finish everything', 'Thức khuya làm não mệt mỏi và có hại cho thần kinh.', 'Staying up late tires the brain and harms nerves.'),
            o('Chơi điện tử một giờ cho đỡ buồn ngủ', 'Play video games for an hour to wake up', 'Chơi điện tử lâu vào buổi tối càng hại cho cơ quan thần kinh.', 'Long late-night gaming further strains the nervous system.'),
            o('Uống một cốc cà phê đặc để thức trắng', 'Drink strong coffee to stay awake all night', 'Trẻ em cần tránh cà phê và không nên thức khuya.', 'Children should avoid coffee and get enough sleep.')
          ],
          'Không thức khuya, ngủ đủ giấc giúp cơ quan thần kinh được nghỉ ngơi và khoẻ mạnh.',
          'Avoiding late nights and sleeping enough keep the nervous system healthy.'),
        q('hk3-13', 'find-error', 's3-harmful',
          'Minh nói: "Uống cà phê và nước tăng lực giúp học sinh lớp 3 học giỏi hơn." Minh sai ở đâu?',
          'Minh says: "Coffee and energy drinks help third graders study better." Where is Minh wrong?',
          [
            o('Cà phê và nước tăng lực có hại cho trẻ em', 'Coffee and energy drinks are harmful for children', 'Hai đồ uống này không hợp với trẻ em và gây hại cơ quan thần kinh.', 'These drinks do not suit children and harm the nervous system.', true),
            o('Trẻ em chỉ được uống nước tăng lực lúc đi ngủ', 'Children should drink energy drinks at bedtime', 'Nước tăng lực không hợp với trẻ em và còn gây khó ngủ.', 'Energy drinks are unsuitable for kids and disturb sleep.'),
            o('Cà phê chỉ hại cho răng chứ không hại thần kinh', 'Coffee only harms teeth, not nerves', 'Cà phê tác động trực tiếp lên cơ quan thần kinh của trẻ nhỏ.', 'Coffee directly affects a child’s nervous system.'),
            o('Minh nói đúng vì người lớn cũng hay uống', 'Minh is right because adults drink them', 'Cơ thể trẻ em đang lớn, cần tránh cà phê và nước tăng lực.', 'Growing children must avoid coffee and energy drinks.')
          ],
          'Trẻ em cần tránh cà phê, nước tăng lực, rượu bia, khói thuốc để bảo vệ cơ quan thần kinh.',
          'Children should avoid coffee, energy drinks, alcohol, and smoke to protect their nerves.')
      ]
    },
    {
      title: { vi: 'Phần 3 · Trái Đất và bầu trời (Chủ đề 6, Bài 25–30)', en: 'Part 3 · Earth and sky (Topic 6, Lessons 25–30)' },
      items: [
        q('hk3-14', 'real-world', 's3-directions',
          'Nhìn sơ đồ sân trường (phía Bắc ở trên). Cổng trường nằm ở phía nào của dãy lớp học?',
          'Look at the school map (North is up). Which direction is the school gate from the classrooms?',
          [
            o('Phía Nam', 'South', 'Phía Bắc ở trên thì phía dưới ngay đối diện là phía Nam.', 'When North is up, straight down is South.', true),
            o('Phía Bắc', 'North', 'Phía Bắc ở trên cùng; cổng trường nằm ở phía dưới dãy lớp.', 'North is at the top; the gate lies below the classrooms.'),
            o('Phía Đông', 'East', 'Phía Đông nằm bên phải sơ đồ, không ở phía dưới.', 'East is on the right side of the map, not below.'),
            o('Phía Tây', 'West', 'Phía Tây nằm bên trái sơ đồ, không ở phía dưới.', 'West is on the left side of the map, not below.')
          ],
          'Trên sơ đồ: Bắc ở trên, Nam ở dưới, Đông bên phải, Tây bên trái.',
          'On maps: North is up, South is down, East is right, West is left.',
          figMapYard),
        q('hk3-15', 'explain', 's3-directions',
          'Buổi sáng, con đứng nhìn thẳng về phía Mặt Trời mọc. Sau lưng con là phía nào?',
          'In the morning, you face the rising Sun. Which direction is behind you?',
          [
            o('Phía Tây', 'West', 'Mặt Trời mọc ở phía Đông nên sau lưng con là phía Tây.', 'The Sun rises in the East, so West is behind you.', true),
            o('Phía Đông', 'East', 'Phía Đông ở ngay trước mặt con, nơi Mặt Trời mọc.', 'East is in front of you, where the Sun rises.'),
            o('Phía Bắc', 'North', 'Khi mặt hướng Đông, phía Bắc ở bên tay trái con.', 'Facing East, North is on your left.'),
            o('Phía Nam', 'South', 'Khi mặt hướng Đông, phía Nam ở bên tay phải con.', 'Facing East, South is on your right.')
          ],
          'Buổi sáng Mặt Trời mọc ở phía Đông; phía đối diện sau lưng là phía Tây.',
          'The Sun rises in the East, so the opposite direction behind you is West.'),
        q('hk3-16', 'explain', 's3-climate-zones',
          'Nhìn quả địa cầu chia 5 đới khí hậu. Hai vùng gần cực Bắc và cực Nam thuộc đới nào?',
          'Look at the globe’s 5 climate zones. Which zone lies near the North and South Poles?',
          [
            o('Đới lạnh', 'The cold zone', 'Hai vùng quanh hai cực nhận nắng chiếu xiên nên là đới lạnh.', 'Areas near both poles get slanted sunlight and form cold zones.', true),
            o('Đới nóng', 'The hot zone', 'Đới nóng nằm ở giữa, dọc quanh đường xích đạo.', 'The hot zone lies in the middle around the equator.'),
            o('Đới ôn hoà', 'The temperate zone', 'Đới ôn hoà nằm ở giữa đới nóng và đới lạnh.', 'Temperate zones sit between the hot and cold zones.'),
            o('Đới mưa phùn', 'The drizzle zone', 'Trái Đất chia thành đới nóng, đới ôn hoà và đới lạnh.', 'Earth has hot, temperate, and cold climate zones.')
          ],
          'Từ cực về xích đạo gồm đới lạnh, đới ôn hoà và đới nóng; gần hai cực là đới lạnh.',
          'Earth has cold zones near the poles, temperate zones in between, and a hot zone at the equator.',
          figZones5),
        q('hk3-17', 'real-world', 's3-climate-zones',
          'Hôm qua chợ quê con nắng gắt, hôm nay mưa rào. Điều con vừa kể là thời tiết hay khí hậu?',
          'Yesterday the village market was sunny; today it rains. Is this weather or climate?',
          [
            o('Thời tiết, vì thay đổi theo từng ngày', 'Weather, because it changes day by day', 'Thời tiết là nắng mưa hôm nay; khí hậu là trạng thái lặp lại nhiều năm.', 'Weather is today’s sun or rain; climate is the long-term pattern.', true),
            o('Khí hậu, vì trời mưa rất to', 'Climate, because the rain is heavy', 'Một trận mưa hôm nay chỉ là thời tiết trong ngày.', 'One rainy day is weather, not climate.'),
            o('Khí hậu, vì xảy ra ở chợ quê', 'Climate, because it happens at a market', 'Dù ở đâu, nắng mưa trong một hai ngày vẫn là thời tiết.', 'Anywhere, daily sun or rain is weather.'),
            o('Cả hai đều giống hệt nhau', 'Both mean the exact same thing', 'Thời tiết nói về từng ngày, còn khí hậu nói về nhiều năm.', 'Weather is daily; climate describes patterns over many years.')
          ],
          'Thời tiết là nắng mưa từng ngày; khí hậu là thời tiết thường gặp trong nhiều năm.',
          'Weather is day-to-day conditions; climate is the usual weather over many years.'),
        q('hk3-18', 'explain', 's3-landforms',
          'Trên bề mặt Trái Đất, phần nước mặn rộng lớn hơn cả phần đất liền là gì?',
          'On Earth’s surface, what huge salty water area is larger than all land?',
          [
            o('Biển và đại dương', 'Seas and oceans', 'Biển và đại dương có nước mặn và rộng hơn đất liền rất nhiều.', 'Seas and oceans have salty water and cover more area than land.', true),
            o('Sông và suối', 'Rivers and streams', 'Sông, suối là dòng nước ngọt chảy trên đất liền.', 'Rivers and streams are freshwater flowing on land.'),
            o('Ao và hồ', 'Ponds and lakes', 'Ao, hồ là vùng nước có đất bao quanh, nhỏ hơn đại dương rất nhiều.', 'Ponds and lakes are surrounded by land and much smaller.'),
            o('Cao nguyên', 'Plateaus', 'Cao nguyên là vùng đất liền nhô cao có mặt khá phẳng.', 'Plateaus are high, fairly flat land areas.')
          ],
          'Nước biển có vị mặn; biển và đại dương chiếm phần lớn bề mặt Trái Đất.',
          'Seawater is salty, and seas and oceans cover most of Earth’s surface.'),
        q('hk3-19', 'explain', 's3-day-night',
          'Nhìn hình. Vì sao cùng một lúc có nơi trên Trái Đất là ngày, nơi khác là đêm?',
          'Look at the picture. Why is it day in one place and night in another at the same time?',
          [
            o('Trái Đất hình cầu nên Mặt Trời chỉ chiếu sáng một nửa', 'Earth is round, so the Sun lights only one half', 'Nửa hướng về Mặt Trời là ban ngày, nửa khuất sáng là ban đêm.', 'The side facing the Sun has day; the dark side has night.', true),
            o('Ban đêm là do mây đen che kín Mặt Trời', 'Night happens when clouds cover the Sun', 'Mây chỉ làm trời râm; ban đêm là do nửa đó quay lưng với Mặt Trời.', 'Clouds only block some light; night is the side facing away.'),
            o('Mặt Trời tắt hẳn đèn vào mỗi buổi tối', 'The Sun turns off every evening', 'Mặt Trời luôn chiếu sáng không ngừng.', 'The Sun shines nonstop all the time.'),
            o('Trái Đất phẳng nên nắng chỉ tới góc trái', 'Earth is flat so light hits only one corner', 'Trái Đất có dạng hình cầu giống quả địa cầu.', 'Earth is round like a globe.')
          ],
          'Trái Đất hình cầu nên Mặt Trời chỉ chiếu sáng được một nửa: nửa sáng là ngày, nửa tối là đêm.',
          'Because Earth is round, the Sun lights only one half at a time: day and night.',
          figDayNight),
        q('hk3-20', 'real-world', 's3-day-night',
          'Khi Việt Nam đang giữa trưa nắng gắt, nơi đối diện bên kia Trái Đất đang là lúc nào?',
          'When it is bright noon in Vietnam, what time is it on the opposite side of Earth?',
          [
            o('Khoảng nửa đêm', 'Around midnight', 'Hai phía đối diện nhau trên Trái Đất: một bên giữa trưa thì bên kia gần nửa đêm.', 'Opposite sides of Earth have opposite times: noon here means midnight there.', true),
            o('Cũng đang giữa trưa nắng gắt', 'Also bright noon', 'Mặt Trời không thể chiếu thẳng cả hai mặt đối diện cùng lúc.', 'The Sun cannot shine directly on opposite sides at once.'),
            o('Lúc Mặt Trời vừa mới mọc', 'Just at sunrise', 'Nơi đối diện hoàn toàn với giữa trưa nằm chính giữa phần tối là nửa đêm.', 'Directly opposite noon lies the middle of the night side.'),
            o('Không có ngày hay đêm', 'Neither day nor night', 'Mọi nơi trên Trái Đất đều lần lượt có ngày và đêm.', 'Every place on Earth experiences day and night.')
          ],
          'Hai phía đối diện nhau của Trái Đất có ngày và đêm trái ngược nhau.',
          'Opposite sides of Earth experience opposite times of day and night.')
      ]
    }
  ];

  KL.mockExams.register({
    id: 'tnxh3-hk2',
    course: 'tnxh3',
    grade: 3,
    month: 5,
    final: true,
    minutes: 35,
    title: { vi: 'Ôn cuối năm · Tự nhiên và Xã hội 3', en: 'End-of-year review · Grade 3 nature and society' },
    scope: { vi: 'Cả học kỳ 2: Chủ đề 4–6 (Bài 13–30)', en: 'All of semester 2: Topics 4–6 (Lessons 13–30)' },
    intro: [{ vi: 'Đề ôn cả học kỳ 2 gồm 20 câu trắc nghiệm. Con nhìn kĩ hình, đọc chậm rồi mới chọn đáp án đúng nhất.', en: 'A semester-2 review with 20 multiple-choice questions. Look closely at each picture and read carefully before choosing.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
