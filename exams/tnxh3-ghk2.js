/* Ôn giữa học kỳ 2 · Tự nhiên và Xã hội 3 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018).
 * Phạm vi: Nửa đầu học kỳ 2 — Chủ đề 4 và đầu Chủ đề 5 (Bài 13–19): Thực vật, Động vật, Sử dụng hợp lí
 * thực vật và động vật, Cơ quan tiêu hoá.
 * Nguồn tham khảo: Nội dung 4 bài học TNXH 3 đã đối chiếu SGK Kết nối tri thức trong lessons/
 * (s3-plant-parts, s3-animal-parts, s3-use-wisely, s3-digestion) và khuôn mã exams/tnxh3-hk2.js; đối chiếu ngày 17/12/2026.
 * Tính nguyên bản: Toàn bộ 20 câu trắc nghiệm song ngữ và 7 hình vẽ SVG được biên soạn mới hoàn toàn,
 * không sao chép câu hỏi từ đề tháng (tnxh3-t1..t5), đề ôn cuối năm (tnxh3-hk2), bài học hay nguồn bên ngoài.
 * Cấu trúc: 20 câu trắc nghiệm, không tự luận (lớp 3), 35 phút, final: 'mid', month: 3.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309';

  function card360(inner, h) {
    return '<svg viewBox="0 0 360 ' + (h || 190) + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="352" height="' + ((h || 190) - 8) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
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

  /* ---------- Hình 1 (n3g-01): Hai loại rễ: Hình A (rễ cọc) và Hình B (rễ chùm) ---------- */
  var figRoots = fig(card360(
    '<rect x="18" y="16" width="152" height="168" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
    '<line x1="34" y1="58" x2="154" y2="58" stroke="#92400e" stroke-width="2.5"/>' +
    '<line x1="94" y1="26" x2="94" y2="58" stroke="' + GREEN + '" stroke-width="5"/>' +
    '<path d="M88,58 L94,126 L100,58 Z" fill="#b45309"/>' +
    '<line x1="92" y1="76" x2="66" y2="94" stroke="#b45309" stroke-width="2.5"/>' +
    '<line x1="96" y1="84" x2="122" y2="104" stroke="#b45309" stroke-width="2.5"/>' +
    '<line x1="92" y1="100" x2="72" y2="116" stroke="#b45309" stroke-width="2"/>' +
    T(94, 152, 'Hình A', 'Figure A', { size: 18, weight: 800, fill: BLUE }) +
    '<rect x="190" y="16" width="152" height="168" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
    '<line x1="206" y1="58" x2="326" y2="58" stroke="#92400e" stroke-width="2.5"/>' +
    '<line x1="266" y1="26" x2="266" y2="58" stroke="' + GREEN + '" stroke-width="5"/>' +
    '<path d="M266,58 Q238,90 230,122 M266,58 Q252,92 248,124 M266,58 L266,126 M266,58 Q280,92 284,124 M266,58 Q294,90 302,122" fill="none" stroke="#b45309" stroke-width="2.5"/>' +
    T(266, 152, 'Hình B', 'Figure B', { size: 18, weight: 800, fill: BLUE }),
    202
  ), 'Hai hình bộ rễ: Hình A có một rễ cái to dài đâm thẳng xuống và các rễ con nhỏ; Hình B có nhiều rễ dài gần bằng nhau mọc thành chùm.', 'Two root types: Figure A has one thick main root with small side roots; Figure B has many equal-sized roots in a bunch.');

  /* ---------- Hình 2 (n3g-04): Chậu cây ngoài nắng xanh thấp và chậu trong tối cao lá vàng ---------- */
  var figLightPlant = fig(card360(
    '<rect x="18" y="16" width="152" height="176" rx="12" fill="#fefce8" stroke="#eab308" stroke-width="2"/>' +
    '<circle cx="52" cy="46" r="14" fill="#facc15"/>' +
    '<rect x="74" y="110" width="44" height="28" rx="4" fill="#b45309"/>' +
    '<line x1="96" y1="110" x2="96" y2="72" stroke="' + GREEN + '" stroke-width="5"/>' +
    '<ellipse cx="82" cy="74" rx="14" ry="8" fill="#22c55e"/>' +
    '<ellipse cx="110" cy="74" rx="14" ry="8" fill="#22c55e"/>' +
    T(94, 160, 'Ngoài nắng', 'In sunlight', { size: 18, weight: 800, fill: GREEN }) +
    '<rect x="190" y="16" width="152" height="176" rx="12" fill="#1e293b" stroke="#475569" stroke-width="2"/>' +
    '<rect x="244" y="110" width="44" height="28" rx="4" fill="#b45309"/>' +
    '<line x1="266" y1="110" x2="266" y2="40" stroke="#fde047" stroke-width="3"/>' +
    '<ellipse cx="254" cy="44" rx="12" ry="6" fill="#fef08a"/>' +
    '<ellipse cx="278" cy="44" rx="12" ry="6" fill="#fef08a"/>' +
    T(266, 160, 'Trong tối', 'In the dark', { size: 18, weight: 800, fill: '#fef08a' }),
    210
  ), 'Hai chậu cây đậu: bên trái đặt ngoài nắng có thân mập thấp, lá xanh; bên phải đặt trong tối có thân cao gầy, lá vàng nhạt.', 'Two bean pots: in sunlight on the left, short and green; in the dark on the right, tall, thin, and pale yellow.');

  /* ---------- Hình 3 (n3g-08): Con nhím có bộ lông nhọn ---------- */
  var figPorcupine = fig(card360(
    '<ellipse cx="176" cy="110" rx="64" ry="38" fill="#92400e" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<circle cx="118" cy="114" r="20" fill="#b45309" stroke="' + INK + '" stroke-width="2"/>' +
    '<circle cx="110" cy="108" r="4" fill="' + INK + '"/>' +
    '<line x1="146" y1="76" x2="132" y2="42" stroke="' + INK + '" stroke-width="3"/>' +
    '<line x1="168" y1="72" x2="164" y2="36" stroke="' + INK + '" stroke-width="3"/>' +
    '<line x1="192" y1="72" x2="202" y2="36" stroke="' + INK + '" stroke-width="3"/>' +
    '<line x1="214" y1="80" x2="238" y2="50" stroke="' + INK + '" stroke-width="3"/>' +
    '<line x1="230" y1="94" x2="262" y2="76" stroke="' + INK + '" stroke-width="3"/>' +
    '<line x1="238" y1="110" x2="270" y2="106" stroke="' + INK + '" stroke-width="3"/>' +
    T(278, 52, 'Lông nhọn', 'Sharp quills', { size: 18, weight: 800, fill: RED }) +
    T(176, 174, 'Con nhím', 'Porcupine', { size: 19, weight: 800, fill: INK }),
    212
  ), 'Hình con nhím màu nâu với nhiều gai lông nhọn dựng xù phía lưng.', 'A brown porcupine with sharp quills sticking up on its back.');

  /* ---------- Hình 4 (n3g-12): Gỗ cây làm ra giấy vở và bàn ghế ---------- */
  var figWoodUse = fig(card360(
    '<rect x="20" y="20" width="114" height="142" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<rect x="70" y="76" width="14" height="32" fill="#92400e"/>' +
    '<circle cx="77" cy="58" r="24" fill="#22c55e"/>' +
    T(77, 132, 'Cây gỗ', 'Trees', { size: 18, weight: 800, fill: GREEN }) +
    '<line x1="142" y1="90" x2="188" y2="90" stroke="' + INK + '" stroke-width="3.5"/>' +
    '<polygon points="194,90 182,83 182,97" fill="' + INK + '"/>' +
    '<rect x="202" y="20" width="138" height="142" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>' +
    T(271, 66, 'Bàn ghế', 'Desks', { size: 18, weight: 800, fill: AMBER }) +
    T(271, 128, 'Giấy vở', 'Notebooks', { size: 18, weight: 800, fill: AMBER }),
    182
  ), 'Sơ đồ gồm ô Cây gỗ có mũi tên chỉ sang ô Bàn ghế và Giấy vở.', 'Diagram showing Trees with an arrow pointing to Desks and Notebooks.');

  /* ---------- Hình 5 (n3g-14): Vị trí cơ quan tiêu hoá ở bụng (1: bụng trên lệch trái, 2: quanh rốn) ---------- */
  var figBellyMap = fig(card360(
    '<rect x="96" y="18" width="168" height="156" rx="34" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>' +
    '<path d="M180,36 C214,36 226,56 218,80 C210,96 186,96 178,84 C172,74 176,50 180,36 Z" fill="#fca5a5" stroke="' + RED + '" stroke-width="2.5"/>' +
    '<rect x="136" y="102" width="88" height="52" rx="16" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>' +
    T(198, 72, '1', '', { size: 22, weight: 900, fill: RED }) +
    T(180, 136, '2', '', { size: 22, weight: 900, fill: AMBER }) +
    T(50, 72, 'Trên', 'Upper', { size: 18, weight: 700, fill: INK }) +
    T(310, 134, 'Quanh rốn', 'Center', { size: 18, weight: 700, fill: INK }),
    192
  ), 'Hình phần bụng người: số 1 là túi nằm ở bụng trên lệch trái, số 2 nằm ở vùng quanh rốn.', 'Torso diagram: number 1 is the pouch in the upper-left belly, and number 2 is around the navel.');

  /* ---------- Hình 6 (n3g-15): Thực quản co bóp đẩy thức ăn xuống dạ dày ---------- */
  var figGulletPush = fig(card360(
    '<rect x="148" y="18" width="64" height="104" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
    '<circle cx="180" cy="74" r="14" fill="#d97706" stroke="' + INK + '" stroke-width="2"/>' +
    '<line x1="116" y1="52" x2="144" y2="52" stroke="' + BLUE + '" stroke-width="3.5"/>' +
    '<polygon points="148,52 138,46 138,58" fill="' + BLUE + '"/>' +
    '<line x1="244" y1="52" x2="216" y2="52" stroke="' + BLUE + '" stroke-width="3.5"/>' +
    '<polygon points="212,52 222,46 222,58" fill="' + BLUE + '"/>' +
    '<line x1="180" y1="94" x2="180" y2="130" stroke="' + RED + '" stroke-width="3.5"/>' +
    '<polygon points="180,136 173,124 187,124" fill="' + RED + '"/>' +
    '<rect x="112" y="138" width="136" height="56" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
    T(180, 164, 'Dạ dày', 'Stomach', { size: 18, weight: 800, fill: AMBER }) +
    T(66, 58, 'Co bóp', 'Squeeze', { size: 18, weight: 700, fill: BLUE }),
    212
  ), 'Hình ống thực quản có mũi tên hai bên co bóp phía trên viên thức ăn để đẩy xuống dạ dày.', 'Diagram of the gullet squeezing from both sides above food to push it down to the stomach.');

  /* ---------- Hình 7 (n3g-17): Chuỗi chất bổ ? -> Lá lúa -> Gạo -> Cơ thể con ---------- */
  var figRiceEnergy = fig(card360(
    '<rect x="10" y="34" width="44" height="72" rx="10" fill="#fef9c3" stroke="#eab308" stroke-width="2"/>' +
    T(32, 78, '?', '', { size: 24, weight: 900, fill: RED }) +
    '<line x1="55" y1="70" x2="67" y2="70" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="68" y="34" width="76" height="72" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(106, 68, 'Lá lúa', 'Rice leaf', { size: 18, weight: 800, fill: GREEN }) +
    '<line x1="145" y1="70" x2="157" y2="70" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="158" y="34" width="64" height="72" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>' +
    T(190, 68, 'Gạo', 'Rice', { size: 18, weight: 800, fill: AMBER }) +
    '<line x1="223" y1="70" x2="235" y2="70" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="236" y="34" width="114" height="72" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(293, 68, 'Cơ thể con', 'Your body', { size: 18, weight: 800, fill: BLUE }),
    142
  ), 'Sơ đồ bốn ô nối tiếp nhau: ô dấu hỏi tới Lá lúa, tới Gạo, rồi tới Cơ thể con.', 'Four linked boxes: a question mark leads to Rice leaf, then Rice, then Your body.');

  var groups = [
    {
      title: { vi: 'Phần 1 · Thực vật (Chủ đề 4, Bài 13–14)', en: 'Part 1 · Plants (Topic 4, Lessons 13–14)' },
      recap: [
        { vi: 'Cây cần nước, ánh sáng, không khí và chất khoáng để sống.', en: 'Plants need water, light, air, and minerals to live.' },
        { vi: 'Rễ hút nước, giữ cây; thân dẫn nước; lá tự làm thức ăn.', en: 'Roots absorb water; stems carry water; leaves make food.' },
        { vi: 'Quả chứa hạt; hạt gặp ẩm sẽ mọc thành cây mới.', en: 'Fruits hold seeds; seeds grow into new plants.' }
      ],
      items: [
        q('n3g-01', 'explain', 's3-plant-parts',
          'Nhìn hình. Bộ rễ ở Hình A có một rễ cái to dài gọi là rễ gì?',
          'Look at the picture. What do we call the root type in Figure A with one thick main root?',
          [
            o('Rễ cọc', 'Taproot', 'Rễ cọc có một rễ cái to, dài và nhiều rễ con mọc xung quanh.', 'A taproot has one thick main root with smaller side roots.', true),
            o('Rễ chùm', 'Fibrous root', 'Rễ chùm gồm nhiều rễ dài gần bằng nhau mọc thành chùm như Hình B.', 'Fibrous roots are many equal roots in a bunch, like Figure B.'),
            o('Thân leo', 'Climbing stem', 'Thân leo là một kiểu thân cây, không phải tên loại rễ.', 'A climbing stem is a kind of stem, not a root.'),
            o('Thân gỗ', 'Woody stem', 'Thân gỗ là thân cứng ở trên mặt đất, không phải bộ rễ dưới đất.', 'A woody stem is above ground, not a root underground.')
          ],
          'Rễ cọc gồm một rễ cái to dài và các rễ con; rễ chùm gồm nhiều rễ gần bằng nhau.',
          'A taproot has one thick main root and side roots; fibrous roots grow in a bunch.',
          figRoots),
        q('n3g-02', 'explain', 's3-plant-parts',
          'Khi tự làm thức ăn dưới ánh sáng Mặt Trời, lá cây nhả ra khí gì?',
          'When leaves make food in sunlight, what gas do they release?',
          [
            o('Khí ô-xi', 'Oxygen', 'Khi làm thức ăn dưới ánh sáng, lá cây nhả khí ô-xi ra không khí.', 'While making food in light, leaves release oxygen into the air.', true),
            o('Khí bụi', 'Dust gas', 'Bụi không phải khí do lá cây tạo ra khi làm thức ăn.', 'Dust is not a gas made by leaves.'),
            o('Khí ga', 'Cooking gas', 'Lá cây nhả khí ô-xi giúp người và vật thở, không phải khí ga.', 'Leaves release oxygen for breathing, not cooking gas.'),
            o('Khói đen', 'Black smoke', 'Lá cây làm sạch không khí và nhả khí ô-xi, không nhả khói.', 'Leaves clean the air and release oxygen, never smoke.')
          ],
          'Lá cây dùng ánh sáng, nước và không khí để làm thức ăn, đồng thời nhả khí ô-xi.',
          'Leaves use light, water, and air to make food and release oxygen.'),
        q('n3g-03', 'explain', 's3-plant-parts',
          'Cây xanh cần đủ bốn yếu tố nào để sống và phát triển khoẻ mạnh?',
          'Which four things do green plants need to live and grow well?',
          [
            o('Nước, ánh sáng, không khí, chất khoáng', 'Water, light, air, minerals', 'Thiếu một trong bốn yếu tố này, cây sẽ yếu dần đi.', 'Without any one of these four, a plant grows weak.', true),
            o('Chỉ cần nước mưa, cát trắng và sỏi đá khô', 'Only rainwater, white sand, and dry pebbles', 'Không có ánh sáng, không khí và chất khoáng thì cây không sống khoẻ được.', 'Plants also need light, air, and minerals to stay healthy.'),
            o('Ánh sáng và túi ni-lông', 'Light and plastic bags', 'Túi ni-lông không nuôi cây; cây cần nước, không khí và chất khoáng.', 'Plastic does not feed plants; they need water, air, and minerals.'),
            o('Đất sét và sỏi đá khô', 'Dry clay and pebbles', 'Cây không sống nổi nếu thiếu nước, ánh sáng và không khí.', 'Plants cannot live without water, light, and air.')
          ],
          'Cây cần đủ nước, ánh sáng, không khí và chất khoáng để sống khoẻ mạnh.',
          'Plants need water, light, air, and minerals to stay healthy.'),
        q('n3g-04', 'explain', 's3-plant-parts',
          'Nhìn hình. Cây đậu trong hộp tối mọc cao nhưng lá vàng vì sao?',
          'Look at the picture. Why is the bean plant in the dark tall but yellow?',
          [
            o('Thiếu ánh sáng nên lá không làm thức ăn', 'No light for leaves to make food', 'Cây vươn dài tìm sáng, dùng hết chất trong hạt nên lá vàng yếu.', 'It stretches for light and uses up seed food, turning pale and weak.', true),
            o('Cây để trong hộp tối khoẻ hơn cây ngoài nắng', 'The plant in the dark box is much stronger', 'Cây vươn cao nhưng thân gầy, lá vàng nên yếu hơn cây ngoài nắng.', 'It is tall but thin and yellow, so it is weaker.'),
            o('Cây trong tối uống quá nhiều nước mưa', 'It drank too much rainwater', 'Nguyên nhân ở đây là thiếu ánh sáng Mặt Trời trong hộp tối.', 'The cause here is the lack of sunlight inside the dark box.'),
            o('Hạt đậu đó không có chất dinh dưỡng', 'That bean seed had no food inside', 'Cây đã dùng hết thức ăn trong hạt để vươn lên tìm ánh sáng.', 'It used up the seed\'s stored food while stretching for light.')
          ],
          'Thiếu ánh sáng, cây vươn dài tìm sáng và lá vàng vì không tự làm được thức ăn.',
          'Without light, the plant stretches and turns yellow because leaves cannot make food.',
          figLightPlant),
        q('n3g-05', 'find-error', 's3-plant-parts',
          'Lan nói: "Ban đêm lá cây vẫn làm thức ăn bình thường như ban ngày." Lan sai ở đâu?',
          'Lan says: "At night leaves still make food just like in the day." Where is Lan wrong?',
          [
            o('Ban đêm không có nắng để lá làm thức ăn', 'No sunlight at night to make food', 'Lá cần có ánh sáng Mặt Trời mới làm được thức ăn cho cây.', 'Leaves need sunlight to make food for the plant.', true),
            o('Ban đêm mọi cây đều rụng hết lá', 'Every tree drops all its leaves at night', 'Lá vẫn ở trên cây vào ban đêm, chỉ là không có ánh sáng để làm thức ăn.', 'Leaves stay on trees at night; they just lack sunlight.'),
            o('Ban đêm rễ cây không chạm vào đất', 'Roots do not touch soil at night', 'Rễ vẫn bám đất hút nước; thiếu ánh sáng mới làm lá ngừng làm thức ăn.', 'Roots stay in soil; lack of light stops leaves making food.'),
            o('Lan nói đúng vì lá làm thức ăn suốt cả ngày đêm', 'Lan is right because leaves make food all day and night', 'Không có ánh sáng Mặt Trời vào ban đêm nên lá không làm thức ăn.', 'Without sunlight at night, leaves cannot make food.')
          ],
          'Lá cây cần ánh sáng Mặt Trời để làm thức ăn, nên ban đêm lá không làm thức ăn.',
          'Leaves need sunlight to make food, so they do not make food at night.'),
        q('n3g-06', 'explain', 's3-plant-parts',
          'Làm thí nghiệm xem cây có cần nắng không, vì sao con chỉ đổi ánh sáng?',
          'In an experiment to test if plants need light, why change only light?',
          [
            o('Để biết chắc đổi khác là do ánh sáng', 'To be sure the change is from light', 'Nếu đổi hai thứ cùng lúc thì con không biết cây thay đổi do thứ nào.', 'If you change two things, you cannot tell which caused the change.', true),
            o('Để đỡ tốn thời gian tưới nước', 'To save time watering the plants', 'Cả hai chậu vẫn cần tưới lượng nước giống nhau để thí nghiệm công bằng.', 'Both pots still need the same amount of water for a fair test.'),
            o('Vì cây không cần nước khi con làm thí nghiệm', 'Because plants do not need water during tests', 'Cây luôn cần nước; chỉ giữ nước giống nhau ở hai chậu.', 'Plants always need water; keep watering equal in both pots.'),
            o('Để hai chậu cây mọc nhanh gấp đôi', 'To make both pots grow twice as fast', 'Giữ các yếu tố khác giống nhau là để so sánh công bằng, không phải mọc nhanh.', 'Keeping other factors equal makes the comparison fair.')
          ],
          'Chỉ thay đổi một yếu tố để biết chắc nguyên nhân làm cây thay đổi.',
          'Change only one factor so you know for sure what caused the change.'),
        q('n3g-07', 'real-world', 's3-plant-parts',
          'Bác nông dân bón phân cho ruộng lúa. Cách bón nào đúng?',
          'A farmer adds fertiliser to a rice field. Which way is right?',
          [
            o('Bón vừa đủ, đúng loại để thêm chất khoáng', 'Use the right kind and amount of fertiliser', 'Nhiều vụ lúa đã lấy bớt chất khoáng trong đất; bón quá nhiều lại hại rễ.', 'Crops use up soil minerals; too much fertiliser harms roots.', true),
            o('Bón càng nhiều phân càng tốt cho rễ lúa', 'Add as much fertiliser as possible', 'Bón quá nhiều phân sẽ làm hại rễ cây, khiến lúa bị héo.', 'Too much fertiliser damages plant roots.'),
            o('Không bao giờ cần bón phân dù đã trồng nhiều vụ', 'Never add any fertiliser even after many crops', 'Sau nhiều vụ trồng, đất ít chất khoáng đi nên cần bổ sung vừa đủ.', 'Soil loses minerals over crops and needs careful topping up.'),
            o('Rải phân khô lên ngọn lá để lúa ăn ngay', 'Put dry fertiliser on leaf tips to eat', 'Rễ cây hút chất khoáng hoà tan trong đất, không phải lá ăn phân.', 'Roots absorb dissolved minerals from soil, not leaves.')
          ],
          'Bón phân giúp bổ sung chất khoáng cho đất; cần bón vừa đủ và đúng loại.',
          'Fertiliser replaces soil minerals; use the right kind in the right amount.')
      ]
    },
    {
      title: { vi: 'Phần 2 · Động vật và sử dụng hợp lí (Chủ đề 4, Bài 15–16)', en: 'Part 2 · Animals and wise use (Topic 4, Lessons 15–16)' },
      recap: [
        { vi: 'Cơ thể động vật thường có ba phần: đầu, mình và cơ quan di chuyển.', en: 'Animal bodies usually have a head, trunk, and moving parts.' },
        { vi: 'Lớp bao phủ khác nhau: lông mao, lông vũ, vảy, mai hoặc da trần.', en: 'Body coverings vary: fur, feathers, scales, shells, or bare skin.' },
        { vi: 'Dùng tiết kiệm giấy, gỗ, thức ăn và không săn bắt thú hoang dã.', en: 'Save paper, wood, and food, and do not hunt wild animals.' }
      ],
      items: [
        q('n3g-08', 'explain', 's3-animal-parts',
          'Nhìn hình con nhím. Bộ lông nhọn xù lên giúp con nhím làm gì?',
          'Look at the porcupine. How do its sharp quills help it?',
          [
            o('Tự vệ trước con vật khác', 'Protect itself from enemies', 'Khi gặp nguy, nhím xù lông nhọn để che chở cơ thể.', 'In danger, a porcupine raises its sharp quills for defence.', true),
            o('Giúp nhím bay lên cành cây cao', 'Help it fly up into high trees', 'Nhím không có cánh và không biết bay; lông nhọn dùng để tự vệ.', 'Porcupines cannot fly; sharp quills are for protection.'),
            o('Giúp nhím bơi nhanh dưới đáy biển', 'Help it swim fast under the sea', 'Nhím sống trên cạn và dùng lông nhọn để tránh kẻ thù.', 'Porcupines live on land and use quills against predators.'),
            o('Giúp nhím tự làm thức ăn từ nắng', 'Help it make food from sunlight', 'Chỉ cây xanh mới tự làm thức ăn nhờ ánh sáng; động vật phải đi tìm ăn.', 'Only plants make food from sunlight; animals must find food.')
          ],
          'Bộ lông nhọn giúp con nhím tự vệ, tránh bị con vật khác tấn công.',
          'Sharp quills help the porcupine defend itself from other animals.',
          figPorcupine),
        q('n3g-09', 'explain', 's3-animal-parts',
          'Con vịt và con chim sẻ có chung lớp bao phủ cơ thể là gì?',
          'What body covering do ducks and sparrows share?',
          [
            o('Lông vũ', 'Feathers', 'Vịt, gà, chim đều có lớp lông vũ giúp giữ ấm và bay.', 'Ducks, chickens, and birds have feathers for warmth and flight.', true),
            o('Lông mao', 'Fur', 'Mèo, chó, thỏ mới có lông mao; vịt và chim có lông vũ.', 'Cats, dogs, and rabbits have fur; ducks and birds have feathers.'),
            o('Vảy cứng', 'Hard scales', 'Cá, rắn mới có vảy; vịt và chim sẻ có lông vũ.', 'Fish and snakes have scales; ducks and sparrows have feathers.'),
            o('Da trần', 'Bare skin', 'Ếch có da trần ẩm ướt, còn vịt và chim sẻ có lông vũ.', 'Frogs have moist bare skin, while ducks and sparrows have feathers.')
          ],
          'Gà, vịt, chim sẻ đều có lớp lông vũ bao phủ cơ thể.',
          'Chickens, ducks, and sparrows all have feathers covering their bodies.'),
        q('n3g-10', 'explain', 's3-animal-parts',
          'Con gà có hai cánh nhưng vì sao gà không bay xa như chim én?',
          'Chickens have two wings, so why cannot they fly far like swallows?',
          [
            o('Thân gà nặng và hai cánh ngắn', 'Heavy body and short wings', 'Cấu tạo cơ thể làm gà chỉ bay được đoạn ngắn, thấp.', 'Their heavy body and short wings allow only short, low flights.', true),
            o('Gà không có lông vũ trên hai cánh', 'Chickens have no feathers on their wings', 'Gà vẫn có lông vũ, chỉ là thân nặng và cánh ngắn hơn chim én.', 'Chickens do have feathers, just shorter wings and heavier bodies.'),
            o('Gà sợ độ cao nên không thích bay xa', 'Chickens are afraid of heights', 'Lí do là cấu tạo thân nặng, cánh ngắn chứ không phải vì sợ.', 'It is because of their body shape, not fear of heights.'),
            o('Chân gà quá ngắn để chạy lấy đà', 'Chicken legs are too short to run', 'Gà đi chạy rất tốt, nhưng thân nặng và cánh ngắn nên không bay xa.', 'Chickens walk well, but their heavy body limits flight.')
          ],
          'Thân gà nặng và cánh ngắn nên gà chỉ bay thấp, bay ngắn, không bay xa như chim én.',
          'With a heavy body and short wings, a chicken only makes short, low flights.'),
        q('n3g-11', 'find-error', 's3-animal-parts',
          'Huy nói: "Cá heo sống dưới nước nên cá heo là một loài cá." Huy nhầm ở đâu?',
          'Huy says: "Dolphins live in water, so they are fish." Where is Huy wrong?',
          [
            o('Không có vảy, phải ngoi lên thở', 'No scales, surfaces to breathe', 'Cá heo không phải là cá; nó không có vảy và thở bằng không khí trên mặt nước.', 'Dolphins are not fish; they lack scales and breathe air at the surface.', true),
            o('Cá heo sống trên cạn chứ không dưới nước', 'Dolphins live on land, not in water', 'Cá heo sống ở biển, nhưng không phải loài cá vì không có vảy và ngoi lên thở.', 'Dolphins do live in the sea, yet they are not fish.'),
            o('Cá heo có vảy nhưng không biết bơi', 'Dolphins have scales but cannot swim', 'Cá heo bơi rất giỏi và không có vảy như cá.', 'Dolphins swim very well and have smooth skin, not scales.'),
            o('Huy nói đúng vì vật gì bơi được đều là cá', 'Huy is right because everything that swims is a fish', 'Không phải con gì sống dưới nước cũng là cá, ví dụ cá heo.', 'Not every water animal is a fish; dolphins are not fish.')
          ],
          'Cá heo không phải là cá: nó không có vảy và phải ngoi lên mặt nước để thở.',
          'Dolphins are not fish: they have no scales and must surface to breathe air.'),
        q('n3g-12', 'real-world', 's3-use-wisely',
          'Nhìn hình. Khi con giữ gìn bàn ghế gỗ ở lớp là con đang làm gì?',
          'Look at the picture. When you take care of wooden desks at school, what are you doing?',
          [
            o('Dùng hợp lí thực vật, giữ rừng', 'Using plants wisely, saving trees', 'Bàn ghế và giấy vở làm từ gỗ cây; giữ gìn bền giúp bảo vệ rừng.', 'Desks and paper come from wood; caring for them saves trees.', true),
            o('Làm cây xanh ngoài sân trường mọc chậm lại', 'Making schoolyard trees grow slower', 'Giữ gìn đồ gỗ giúp giảm nhu cầu chặt thêm cây xanh.', 'Caring for wooden desks helps reduce tree cutting.'),
            o('Lãng phí gỗ của các cánh rừng', 'Wasting wood from forests', 'Giữ bàn ghế bền đẹp là tiết kiệm gỗ, không phải lãng phí.', 'Keeping desks in good shape saves wood instead of wasting it.'),
            o('Chỉ giúp lớp đẹp chứ không liên quan tới cây', 'Only making the room neat, unrelated to trees', 'Bàn ghế làm từ gỗ cây nên dùng bền là góp phần bảo vệ cây xanh.', 'Desks come from trees, so caring for them helps protect plants.')
          ],
          'Bàn ghế và giấy vở làm từ gỗ cây; giữ gìn đồ dùng là sử dụng hợp lí thực vật.',
          'Desks and notebooks come from trees; caring for them uses plants wisely.',
          figWoodUse),
        q('n3g-13', 'real-world', 's3-use-wisely',
          'Nếu con người săn bắt thú rừng và chặt cây quá mức, điều gì sẽ xảy ra?',
          'What happens if people hunt too many wild animals and cut too many trees?',
          [
            o('Nhiều loài ít dần rồi mất hẳn', 'Many species shrink and vanish', 'Khai thác quá mức làm sinh vật không kịp sinh sôi rồi dần mất hẳn.', 'Overuse leaves plants and animals unable to recover and they vanish.', true),
            o('Cây rừng sẽ tự mọc đầy lại ngay ngày hôm sau', 'Forests grow completely back the very next day', 'Cây rừng cần nhiều năm mới lớn; chặt quá mức sẽ làm rừng biến mất.', 'Forest trees take years to grow back.'),
            o('Động vật hoang dã sẽ đông đúc hơn trước', 'Wild animals will become more numerous', 'Săn bắt quá mức và mất rừng làm thú hoang dã giảm mạnh.', 'Hunting and tree loss reduce wild animal numbers.'),
            o('Không ảnh hưởng gì đến đời sống con người', 'It has no effect on human life', 'Con người cần cây và động vật để có thức ăn, không khí sạch và đồ dùng.', 'People rely on plants and animals for food, clean air, and goods.')
          ],
          'Khai thác cây và săn bắt động vật quá mức khiến chúng ít dần rồi mất hẳn.',
          'Overusing plants and hunting wild animals cause them to shrink or disappear.')
      ]
    },
    {
      title: { vi: 'Phần 3 · Cơ quan tiêu hoá (Chủ đề 5, Bài 17–19)', en: 'Part 3 · The digestive system (Topic 5, Lessons 17–19)' },
      recap: [
        { vi: 'Ống tiêu hoá gồm 6 chặng: miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn.', en: 'Food path: mouth, gullet, stomach, small intestine, large intestine, anus.' },
        { vi: 'Tuyến nước bọt, gan, tuỵ gửi dịch vào ống; thức ăn không đi qua chúng.', en: 'Saliva glands, liver, pancreas send juices in; food does not pass through.' },
        { vi: 'Ăn chín uống sôi, nhai kĩ, không chạy nhảy ngay sau khi ăn no.', en: 'Eat clean food, chew well, and rest a bit after eating.' }
      ],
      items: [
        q('n3g-14', 'explain', 's3-digestion',
          'Nhìn hình vị trí các cơ quan ở bụng. Số 1 ở bụng trên lệch trái là gì?',
          'Look at the belly diagram. What is number 1 in the upper-left belly?',
          [
            o('Túi dạ dày', 'The stomach pouch', 'Dạ dày nằm ở bụng trên, lệch về bên trái; quanh rốn là ruột non.', 'The stomach sits in the upper-left belly; the small intestine is around the navel.', true),
            o('Đoạn ruột non', 'The small intestine', 'Ruột non cuộn ở vùng quanh rốn (số 2), không ở bụng trên lệch trái.', 'The small intestine is around the navel (number 2).'),
            o('Hậu môn', 'The anus', 'Hậu môn nằm ở cuối cùng của ống tiêu hoá, phía dưới cùng.', 'The anus is at the very bottom end of the food tube.'),
            o('Tuyến nước bọt', 'Saliva glands', 'Tuyến nước bọt nằm ở vùng miệng, không nằm trong bụng.', 'Saliva glands are around the mouth, not in the belly.')
          ],
          'Dạ dày nằm ở bụng trên, lệch sang trái; vùng quanh rốn là ruột non.',
          'The stomach lies in the upper-left belly, while the small intestine is around the navel.',
          figBellyMap),
        q('n3g-15', 'explain', 's3-digestion',
          'Thức ăn từ miệng đi xuống dạ dày bằng cách nào?',
          'How does food move from the mouth down to the stomach?',
          [
            o('Thực quản co bóp đẩy xuống', 'The gullet squeezes it down', 'Thực quản bóp từng đợt đẩy thức ăn xuống dạ dày, thức ăn không tự rơi.', 'The gullet squeezes in waves; food does not simply drop.', true),
            o('Thức ăn tự rơi thẳng xuống như hòn đá', 'Food just falls straight down like a stone', 'Thức ăn không tự rơi; thực quản phải co bóp để đẩy thức ăn xuống.', 'Food does not just fall; the gullet pushes it down.'),
            o('Phổi thổi gió đẩy thức ăn xuống bụng', 'The lungs blow air to push food down', 'Phổi dùng để thở, còn thực quản mới đẩy thức ăn xuống dạ dày.', 'Lungs are for breathing; the gullet pushes food to the stomach.'),
            o('Máu kéo thức ăn từ miệng xuống dạ dày', 'Blood pulls food from the mouth to the stomach', 'Máu chỉ nhận chất bổ dưỡng ở ruột non, không kéo thức ăn trong thực quản.', 'Blood absorbs nutrients in the small intestine, not in the gullet.')
          ],
          'Thực quản co bóp từng đợt đẩy thức ăn từ miệng xuống dạ dày.',
          'The gullet squeezes in waves to push food from the mouth to the stomach.',
          figGulletPush),
        q('n3g-16', 'explain', 's3-digestion',
          'Vì sao hằng ngày con cần ăn uống đầy đủ các bữa?',
          'Why do you need regular meals every day?',
          [
            o('Để có sức, lớn lên và mau lành', 'For energy, growth, and healing', 'Thức ăn cung cấp chất dinh dưỡng nuôi cơ thể lớn lên và khoẻ mạnh.', 'Food gives energy and nutrients to grow, stay warm, and heal.', true),
            o('Chỉ để miệng không thấy buồn chán', 'Just so your mouth does not feel bored', 'Cơ thể thật sự cần năng lượng và chất bổ từ thức ăn để sống và lớn lên.', 'Your body truly needs energy and nutrients from food.'),
            o('Để dạ dày hoạt động không bao giờ nghỉ', 'So the stomach works without ever resting', 'Dạ dày cần ăn đúng bữa và có thời gian nghỉ giữa các bữa.', 'The stomach needs regular meals and rest between them.'),
            o('Chỉ cần uống nước lọc cả ngày là đủ lớn', 'Drinking only plain water all day is enough to grow', 'Nước rất cần nhưng không thay được chất dinh dưỡng từ thức ăn.', 'Water is vital, yet it cannot replace nutrients from food.')
          ],
          'Thức ăn cho con sức học chơi, giúp cơ thể lớn lên, giữ ấm và mau lành vết xước.',
          'Food gives energy to learn and play, helps you grow, keeps you warm, and heals scrapes.'),
        q('n3g-17', 'explain', 's3-digestion',
          'Nhìn sơ đồ. Chất bổ trong bát cơm con ăn hằng ngày bắt nguồn từ đâu?',
          'Look at the diagram. Where do the nutrients in your daily bowl of rice come from?',
          [
            o('Từ nắng giúp lá lúa làm thức ăn', 'From sunlight via rice leaves', 'Lá lúa dùng ánh sáng Mặt Trời làm thức ăn rồi cất vào hạt gạo.', 'Rice leaves use sunlight to make food and store it in rice grains.', true),
            o('Từ chiếc nồi điện dùng để nấu cơm', 'From the electric cooker that boils the rice', 'Nồi chỉ làm chín hạt gạo; chất bổ trong hạt gạo do cây lúa tạo từ ánh sáng.', 'The cooker only cooks rice; sunlight helped the plant make the food.'),
            o('Từ màu trắng của chiếc bát sứ', 'From the white colour of the rice bowl', 'Chiếc bát chỉ đựng cơm, không tạo ra chất bổ trong hạt gạo.', 'The bowl only holds rice; it does not make nutrients.'),
            o('Từ hạt gạo tự sinh ra mà không cần cây lúa', 'From rice grains making themselves without plants', 'Hạt gạo do cây lúa tạo nên nhờ ánh sáng Mặt Trời, nước và không khí.', 'Rice plants make rice grains using sunlight, water, and air.')
          ],
          'Chất bổ trong bát cơm bắt nguồn từ Mặt Trời: lá lúa dùng ánh sáng làm thức ăn, cất vào hạt gạo.',
          'Nutrients in rice come from the Sun: rice leaves use sunlight to make food stored in grains.',
          figRiceEnergy),
        q('n3g-18', 'explain', 's3-digestion',
          'Trong các bộ phận sau, thức ăn KHÔNG đi trực tiếp qua bộ phận nào?',
          'Through which of these parts does food NOT pass directly?',
          [
            o('Gan và tuỵ', 'Liver and pancreas', 'Gan và tuỵ là tuyến tiêu hoá nằm ngoài ống, chỉ gửi dịch vào ống.', 'The liver and pancreas are glands outside the tube; they only send juices in.', true),
            o('Ống thực quản', 'The gullet tube', 'Thức ăn đi qua thực quản ngay sau khi nuốt ở miệng.', 'Food passes through the gullet right after the mouth.'),
            o('Dạ dày', 'The stomach', 'Dạ dày là chặng thứ ba trong ống tiêu hoá nơi thức ăn đi qua.', 'The stomach is the third stop in the food tube.'),
            o('Ruột non', 'The small intestine', 'Thức ăn đi qua ruột non để biến thành chất bổ dưỡng thấm vào máu.', 'Food passes through the small intestine so nutrients enter the blood.')
          ],
          'Gan, tuỵ và tuyến nước bọt chỉ gửi dịch vào ống tiêu hoá; thức ăn không đi qua chúng.',
          'Liver, pancreas, and saliva glands send juices in; food does not pass through them.'),
        q('n3g-19', 'real-world', 's3-digestion',
          'Đi học về thấy đĩa bún để ngoài nắng từ sáng, có ruồi đậu. Con nên làm gì?',
          'After school you see noodles left in the sun since morning with flies on them. What should you do?',
          [
            o('Không ăn vì dễ đau bụng, ngộ độc', 'Do not eat it; it may be spoiled', 'Thức ăn để lâu ngoài nắng có ruồi đậu dễ hỏng, rất hại cho tiêu hoá.', 'Food left out with flies spoils and harms your digestion.', true),
            o('Đuổi ruồi đi rồi ăn hết cho đỡ phí', 'Chase the flies away and eat it all', 'Ruồi mang vi khuẩn và bún để nắng đã ôi thiu, ăn vào dễ đau bụng.', 'Flies carry germs and sun-warmed noodles spoil easily.'),
            o('Chỉ bỏ phần mặt trên, ăn phần bún bên dưới', 'Throw away the top and eat the bottom part', 'Cả đĩa bún để lâu ngoài nắng đều có thể đã hỏng, không nên ăn.', 'The whole dish left in the sun can be spoiled.'),
            o('Chan thêm nhiều nước mắm là ăn được', 'Add lots of fish sauce and eat it', 'Nước mắm không diệt được chất hỏng trong thức ăn ôi thiu.', 'Fish sauce cannot make spoiled food safe to eat.')
          ],
          'Không ăn thức ăn ôi thiu, có ruồi đậu để bảo vệ cơ quan tiêu hoá và tránh ngộ độc.',
          'Avoid spoiled food or food touched by flies to protect your digestion.'),
        q('n3g-20', 'real-world', 's3-digestion',
          'Bữa trưa ở trường, An chỉ ăn cơm với thịt kho, không ăn rau xanh. Con khuyên An sao?',
          'At school lunch, An only eats rice and meat, skipping green vegetables. What advice do you give An?',
          [
            o('Ăn thêm rau xanh cho đủ chất', 'Eat green vegetables for balance', 'Ăn đa dạng cơm, thịt, rau xanh giúp cơ quan tiêu hoá khoẻ mạnh.', 'Eating rice, meat, and vegetables keeps digestion healthy.', true),
            o('Chỉ ăn thịt là đủ chất, không cần ăn rau', 'Meat alone is enough; vegetables are not needed', 'Thiếu rau xanh dễ bị táo bón và thiếu vitamin cho cơ thể.', 'Skipping vegetables can cause constipation and lack of vitamins.'),
            o('Uống nước ngọt có ga thay cho rau xanh', 'Drink fizzy soda instead of vegetables', 'Nước ngọt nhiều đường không thay thế được rau xanh và không tốt cho tiêu hoá.', 'Sugary soda cannot replace vegetables and is poor for digestion.'),
            o('Nhịn luôn bữa trưa cho đỡ phải ăn rau', 'Skip lunch so you do not have to eat vegetables', 'Nhịn ăn làm cơ thể mệt mỏi và có hại cho dạ dày.', 'Skipping meals makes you tired and harms your stomach.')
          ],
          'Cần ăn uống đủ chất, có rau xanh và uống đủ nước để cơ quan tiêu hoá khoẻ mạnh.',
          'Eat a balanced meal with vegetables and water to keep digestion healthy.')
      ]
    }
  ];

  KL.mockExams.register({
    id: 'tnxh3-ghk2',
    course: 'tnxh3',
    grade: 3,
    month: 3,
    final: 'mid',
    minutes: 35,
    title: { vi: 'Ôn giữa học kỳ 2 · Tự nhiên và Xã hội 3', en: 'Mid-semester 2 review · Grade 3 nature and society' },
    scope: { vi: 'Nửa đầu học kỳ 2: Chủ đề 4 và đầu Chủ đề 5 (Bài 13–19)', en: 'First half of semester 2: Topic 4 and early Topic 5 (Lessons 13–19)' },
    intro: [{ vi: 'Đề ôn giữa học kỳ 2 gồm 20 câu trắc nghiệm. Con nhìn kĩ hình, đọc chậm từng câu rồi mới chọn đáp án đúng nhất.', en: 'Mid-semester 2 review with 20 multiple-choice questions. Look closely at each picture and read carefully before choosing.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
