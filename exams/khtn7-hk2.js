/* Ôn cuối năm · Khoa học tự nhiên 7 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018).
 * Nguồn tham khảo: SGK Khoa học tự nhiên 7 (Kết nối tri thức), bản OCR nội bộ SGK-OCR/k7/ (Chương VI–X, Bài 18–42), đọc ngày 17/12/2026.
 * Tính nguyên bản: Toàn bộ 24 câu trắc nghiệm, 3 bài tự luận và 5 hình vẽ SVG được biên soạn mới hoàn toàn cho đề ôn cuối năm,
 * không sao chép câu hỏi từ 5 đề thi thử tháng (khtn7-t1..t5) hay chuyển thể từ nguồn ngoài.
 * Cấu trúc: 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, mỗi bài 1 điểm có biểu điểm từng ý), 60 phút, final: true.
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

  /* ---------- Hình 1 (hk7-01): Hai thanh nam châm đặt gần nhau cực Bắc (N) đối diện cực Bắc (N) ---------- */
  var figPoles = fig(card360(
    '<rect x="24" y="76" width="66" height="48" fill="#3b82f6" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="90" y="76" width="66" height="48" fill="#ef4444" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="204" y="76" width="66" height="48" fill="#ef4444" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="270" y="76" width="66" height="48" fill="#3b82f6" stroke="' + INK + '" stroke-width="2"/>' +
    T(57, 108, 'S', '', { size: 22, weight: 800, fill: '#fff' }) +
    T(123, 108, 'N', '', { size: 22, weight: 800, fill: '#fff' }) +
    T(237, 108, 'N', '', { size: 22, weight: 800, fill: '#fff' }) +
    T(303, 108, 'S', '', { size: 22, weight: 800, fill: '#fff' }) +
    T(180, 108, '?', '', { size: 24, weight: 900, fill: INK }) +
    T(180, 42, 'Hai cực cùng tên gần nhau', 'Same poles facing', { size: 18, weight: 700, fill: INK }),
    170
  ), 'Hai thanh nam châm thẳng đặt thẳng hàng, hai cực Bắc (N) màu đỏ hướng vào nhau, ở giữa có dấu hỏi.', 'Two bar magnets aligned with their red North (N) poles facing each other and a question mark between them.');

  /* ---------- Hình 2 (hk7-06): Sơ đồ quang hợp ở lá cây có dấu hỏi ở phần sản phẩm ---------- */
  var figLeaf = fig(card360(
    '<rect x="18" y="34" width="118" height="122" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(77, 68, 'Nước + CO₂', 'Water + CO₂', { size: 18, weight: 700, fill: BLUE }) +
    T(77, 120, 'Ánh sáng', 'Sunlight', { size: 18, weight: 700, fill: AMBER }) +
    '<line x1="138" y1="95" x2="176" y2="95" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<polygon points="176,95 166,89 166,101" fill="' + GREEN + '"/>' +
    '<rect x="180" y="54" width="66" height="82" rx="10" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(213, 96, 'Lá', 'Leaf', { size: 18, weight: 800, fill: GREEN }) +
    '<line x1="248" y1="95" x2="276" y2="95" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<polygon points="276,95 266,89 266,101" fill="' + GREEN + '"/>' +
    '<rect x="278" y="46" width="66" height="98" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>' +
    T(311, 102, '?', '', { size: 24, weight: 900, fill: RED }),
    186
  ), 'Sơ đồ quang hợp: đầu vào là Nước, CO₂ và Ánh sáng đi vào Lá, mũi tên đi ra chỉ vào ô dấu hỏi sản phẩm.', 'Photosynthesis diagram: Water, CO₂, and Sunlight enter a Leaf, with an arrow pointing to a question-mark product box.');

  /* ---------- Hình 3 (hk7-13): Hai dòng vận chuyển đi lên và đi xuống trong thân cây ---------- */
  var figStem = fig(card360(
    '<rect x="134" y="26" width="92" height="156" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<line x1="162" y1="164" x2="162" y2="46" stroke="' + BLUE + '" stroke-width="4"/>' +
    '<polygon points="162,40 154,54 170,54" fill="' + BLUE + '"/>' +
    '<line x1="198" y1="44" x2="198" y2="162" stroke="' + AMBER + '" stroke-width="4"/>' +
    '<polygon points="198,168 190,154 206,154" fill="' + AMBER + '"/>' +
    T(72, 92, 'Nước, khoáng', 'Water, ions', { size: 18, weight: 700, fill: BLUE }) +
    T(72, 140, 'Mạch ?', 'Tube ?', { size: 18, weight: 800, fill: RED }) +
    T(290, 92, 'Chất hữu cơ', 'Organics', { size: 18, weight: 700, fill: AMBER }) +
    T(290, 140, 'Đi xuống', 'Downward', { size: 18, weight: 700, fill: INK }),
    206
  ), 'Thân cây có hai mũi tên: bên trái mũi tên xanh đi lên ghi Nước, khoáng và Mạch ?; bên phải mũi tên cam đi xuống ghi Chất hữu cơ.', 'A plant stem with two arrows: left blue upward arrow for water and minerals (Tube ?), right orange downward arrow for organic matter.');

  /* ---------- Hình 4 (hk7-18): Vòng đời của ếch ---------- */
  var figFrog = fig(card360(
    '<rect x="18" y="34" width="144" height="58" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(90, 62, '1. Trứng', '1. Eggs', { size: 18, weight: 700, fill: INK }) +
    '<rect x="198" y="34" width="144" height="58" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(270, 62, '2. Nòng nọc', '2. Tadpole', { size: 18, weight: 700, fill: INK }) +
    '<rect x="198" y="120" width="144" height="58" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>' +
    T(270, 148, '3. Mọc chân', '3. Legs grow', { size: 18, weight: 700, fill: INK }) +
    '<rect x="18" y="120" width="144" height="58" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>' +
    T(90, 148, '4. Ếch lớn', '4. Adult frog', { size: 18, weight: 700, fill: INK }) +
    '<line x1="162" y1="63" x2="194" y2="63" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<line x1="270" y1="92" x2="270" y2="118" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<line x1="198" y1="149" x2="166" y2="149" stroke="' + INK + '" stroke-width="2.5"/>',
    200
  ), 'Sơ đồ 4 giai đoạn vòng đời ếch: 1. Trứng sang 2. Nòng nọc xuống 3. Mọc chân sang 4. Ếch lớn.', 'Four-stage frog life cycle diagram: 1. Eggs to 2. Tadpole to 3. Legs grow to 4. Adult frog.');

  /* ---------- Hình 5 (hk7-21): Sơ đồ thụ tinh ở động vật ---------- */
  var figZygote = fig(card360(
    '<rect x="14" y="54" width="96" height="86" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(62, 88, 'Giao tử', 'Gametes', { size: 18, weight: 700, fill: BLUE }) +
    '<line x1="112" y1="97" x2="136" y2="97" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect x="138" y="54" width="84" height="86" rx="10" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>' +
    T(180, 105, '?', '', { size: 24, weight: 900, fill: RED }) +
    '<line x1="224" y1="97" x2="248" y2="97" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect x="250" y="54" width="96" height="86" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(298, 88, 'Phôi → Con', 'Embryo', { size: 18, weight: 700, fill: GREEN }),
    186
  ), 'Sơ đồ sinh sản hữu tính: Giao tử đực và cái kết hợp tạo ô dấu hỏi, sau đó phát triển thành Phôi rồi cơ thể mới.', 'Sexual reproduction diagram: Male and female gametes form a question-mark cell, which develops into an embryo and new organism.');

  /* ---------- 5 nhóm câu hỏi (24 câu trắc nghiệm) ---------- */
  var groups = [
    {
      title: { vi: 'Phần 1 · Từ (Chương VI, Bài 18–20)', en: 'Part 1 · Magnetism (Chapter VI, Lessons 18–20)' },
      recap: [
        { vi: '**Nam châm**: có hai cực Bắc (N) và Nam (S); cùng tên đẩy nhau, khác tên hút nhau. **Từ trường** bao quanh nam châm và dòng điện; nhận biết bằng kim nam châm. **Nam châm điện** có lõi sắt non làm tăng từ trường, chỉ có từ tính khi có dòng điện.', en: '**Magnets**: North (N) and South (S) poles; like poles repel, unlike attract. **Magnetic fields** surround magnets and currents. **Electromagnets** use a soft iron core and are magnetic only while current flows.' }
      ],
      items: [
        q('hk7-01', 'predict', 'p7-magnet',
          'Đặt hai thanh nam châm thẳng gần nhau sao cho hai cực Bắc (N) hướng vào nhau như hình. Điều gì xảy ra?',
          'Two bar magnets are placed close with their North (N) poles facing each other as shown. What happens?',
          [
            o('Hai nam châm đẩy nhau', 'The two magnets repel each other', 'Hai cực cùng tên đặt gần nhau thì đẩy nhau.', 'Like magnetic poles placed near each other repel.', true),
            o('Hai nam châm hút chặt vào nhau', 'The two magnets pull tightly together', 'Chỉ hai cực khác tên (N và S) mới hút nhau; ở đây cả hai đều là cực N.', 'Only unlike poles (N and S) attract; both here are N poles.'),
            o('Hai nam châm đứng yên, không tương tác', 'The magnets stay still with no interaction', 'Mỗi nam châm đều có từ trường tác dụng lực từ lên nam châm kia.', 'Each magnet has a magnetic field that exerts force on the other.'),
            o('Một cực Bắc tự đổi thành cực Nam', 'One North pole flips into a South pole', 'Đưa gần không làm cực nam châm vĩnh cửu tự đảo ngược ngay lập tức.', 'Bringing magnets close does not flip a permanent magnet pole.')
          ],
          'Hai cực từ cùng tên (N – N hoặc S – S) đặt gần nhau thì đẩy nhau; khác tên thì hút nhau.',
          'Like magnetic poles (N–N or S–S) repel each other; unlike poles attract.',
          figPoles),
        q('hk7-02', 'explain', 'p7-magnet',
          'Vì sao kim la bàn đặt xa các nam châm và vật bằng sắt lại luôn định hướng Bắc – Nam địa lí?',
          'Why does a compass needle far from magnets and iron always align North–South?',
          [
            o('Do từ trường Trái Đất tác dụng lực từ lên kim', 'Earth’s magnetic field exerts magnetic force on the needle', 'Trái Đất là một nam châm khổng lồ nên từ trường của nó định hướng kim la bàn.', 'Earth acts like a giant magnet whose field aligns the compass needle.', true),
            o('Do sức gió thổi từ cực Bắc xuống cực Nam', 'Because winds blow from North to South', 'Kim la bàn nằm trong hộp kín, không chịu tác dụng trực tiếp của gió.', 'A compass needle sits inside a sealed case, sheltered from wind.'),
            o('Do lực hấp dẫn kéo đầu kim về phía xích đạo', 'Because gravity pulls the needle toward the equator', 'Trọng lực hướng về tâm Trái Đất, không định hướng Bắc – Nam trên mặt phẳng ngang.', 'Gravity pulls downward, not North–South in the horizontal plane.'),
            o('Do kim la bàn tự phát ra dòng điện một chiều', 'Because the needle generates direct current', 'Kim la bàn là nam châm vĩnh cửu, không phải nguồn điện.', 'A compass needle is a permanent magnet, not an electric source.')
          ],
          'Trái Đất có từ trường tác dụng lực từ lên kim la bàn, làm kim luôn chỉ hướng Bắc – Nam.',
          'Earth’s magnetic field acts on the compass needle, aligning it North–South.'),
        q('hk7-03', 'find-error', 'p7-electromagnet',
          'Bạn Hùng nói: "Ngắt điện nam châm điện rồi thì lõi sắt non vẫn hút chặt kẹp giấy mãi mãi." Hùng sai ở đâu?',
          'Hung says: "After switching off an electromagnet, its soft iron core keeps holding paperclips forever." Where is Hung wrong?',
          [
            o('Ngắt dòng điện thì nam châm điện mất từ tính, thả kẹp giấy ra', 'Cutting current turns off its magnetism, releasing the clips', 'Từ trường nam châm điện chỉ tồn tại khi có dòng điện chạy trong ống dây.', 'An electromagnet’s magnetic field exists only while electric current flows.', true),
            o('Lõi sắt non không bao giờ bị nhiễm từ kể cả khi có điện', 'Soft iron never becomes magnetised even with current', 'Khi có dòng điện, lõi sắt non bị nhiễm từ mạnh và làm tăng từ trường ống dây.', 'When current flows, soft iron magnetises strongly and boosts the field.'),
            o('Nam châm điện chỉ hút được đồng và nhôm, không hút kẹp giấy sắt', 'Electromagnets attract copper and aluminium, not steel clips', 'Nam châm hút vật liệu từ như sắt, thép; không hút đồng hay nhôm.', 'Magnets attract iron and steel, not copper or aluminium.'),
            o('Phải tăng thêm số pin thì kẹp giấy mới rơi xuống được', 'You must add more batteries to make the clips fall', 'Tăng nguồn điện làm nam châm hút mạnh hơn, không làm rơi kẹp giấy.', 'Adding batteries strengthens the magnet instead of dropping the clips.')
          ],
          'Từ trường của nam châm điện chỉ tồn tại khi có dòng điện; ngắt điện thì lõi sắt non mất từ tính.',
          'An electromagnet only has a magnetic field while current flows; switching off drops the clips.'),
        q('hk7-04', 'real-world', 'p7-electromagnet',
          'Ở bãi phế liệu, cần cẩu dùng nam châm điện nhấc đống sắt vụn lên thùng xe tải. Muốn thả sắt xuống, người lái làm gì?',
          'At a scrapyard, an electromagnet crane lifts scrap iron over a truck. How does the operator drop it?',
          [
            o('Ngắt dòng điện chạy qua cuộn dây nam châm điện', 'Switch off the current in the electromagnet coil', 'Ngắt điện làm mất từ trường ngay lập tức nên sắt vụn rơi xuống thùng xe.', 'Cutting current removes the magnetic field so the scrap drops immediately.', true),
            o('Tăng cường độ dòng điện qua cuộn dây lên gấp đôi', 'Double the electric current through the coil', 'Tăng dòng điện làm lực hút mạnh thêm, sắt vụn càng dính chặt.', 'Increasing current makes the magnet pull even harder.'),
            o('Quấn thêm nhiều vòng dây đồng quanh lõi sắt non', 'Wind more copper coils around the iron core', 'Quấn thêm vòng dây làm tăng từ trường, không giúp thả sắt vụn.', 'Adding coils strengthens the field rather than releasing the iron.'),
            o('Dùng gậy gỗ gõ mạnh từng miếng sắt cho rơi xuống', 'Hit each scrap piece off with a wooden stick', 'Chỉ cần ngắt công tắc điện là thả toàn bộ sắt nhanh và an toàn.', 'Simply turning off the switch releases all the iron quickly and safely.')
          ],
          'Ưu điểm lớn của nam châm điện là bật, tắt từ trường dễ dàng bằng cách đóng hoặc ngắt dòng điện.',
          'Electromagnets can be switched on and off easily by closing or opening the circuit.')
      ]
    },
    {
      title: { vi: 'Phần 2 · Trao đổi chất, quang hợp, hô hấp (Chương VII, Bài 21–27)', en: 'Part 2 · Metabolism, photosynthesis, respiration (Chapter VII, Lessons 21–27)' },
      recap: [
        { vi: '**Quang hợp**: Nước + Carbon dioxide → Glucose + Oxygen (nhờ ánh sáng, diệp lục; quang năng → hoá năng). **Hô hấp tế bào**: Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP). Hai quá trình trái ngược nhưng phụ thuộc lẫn nhau.', en: '**Photosynthesis**: Water + CO₂ → Glucose + O₂ (light + chlorophyll; light → chemical energy). **Respiration**: Glucose + O₂ → CO₂ + Water + Energy (ATP). Opposite yet interdependent.' }
      ],
      items: [
        q('hk7-05', 'explain', 'b7-metabolism',
          'Cơ thể người biến đổi hoá năng trong thức ăn thành nhiệt năng và động năng khi hoạt động. Đây là ví dụ về quá trình nào?',
          'The human body turns chemical energy in food into heat and motion during activity. Which process is this?',
          [
            o('Chuyển hoá năng lượng', 'Energy transformation', 'Chuyển hoá năng lượng là sự biến đổi năng lượng từ dạng này sang dạng khác.', 'Energy transformation changes energy from one form into another.', true),
            o('Quang hợp ở tế bào cơ', 'Photosynthesis in muscle cells', 'Động vật không có diệp lục nên không thực hiện quang hợp.', 'Animals lack chlorophyll and cannot photosynthesise.'),
            o('Thoát hơi nước qua lá', 'Transpiration through leaves', 'Thoát hơi nước là quá trình ở thực vật, không phải chuyển hoá thức ăn ở người.', 'Transpiration happens in plants, not food energy use in humans.'),
            o('Sinh sản sinh dưỡng', 'Vegetative reproduction', 'Sinh sản sinh dưỡng là tạo cây mới từ rễ, thân, lá.', 'Vegetative reproduction forms new plants from roots, stems, or leaves.')
          ],
          'Chuyển hoá năng lượng là sự biến đổi năng lượng từ dạng này sang dạng khác trong cơ thể sống.',
          'Energy transformation is the conversion of energy from one form to another in living organisms.'),
        q('hk7-06', 'explain', 'b7-photosynthesis',
          'Quan sát sơ đồ quang hợp ở lá cây. Dấu hỏi (?) biểu diễn những sản phẩm nào?',
          'Look at the leaf photosynthesis diagram. Which products belong in the question-mark box?',
          [
            o('Chất hữu cơ (glucose) và khí oxygen', 'Organic matter (glucose) and oxygen', 'Quang hợp tổng hợp chất hữu cơ (glucose) và giải phóng khí oxygen.', 'Photosynthesis produces glucose and releases oxygen gas.', true),
            o('Nước và khí carbon dioxide', 'Water and carbon dioxide', 'Nước và carbon dioxide là nguyên liệu đầu vào, không phải sản phẩm.', 'Water and carbon dioxide are inputs, not products.'),
            o('Muối khoáng và khí nitrogen', 'Minerals and nitrogen gas', 'Quang hợp không tạo ra muối khoáng hay khí nitrogen.', 'Photosynthesis does not produce minerals or nitrogen gas.'),
            o('Nhiệt năng và khí carbon dioxide', 'Heat energy and carbon dioxide', 'Khí carbon dioxide và nhiệt là sản phẩm của hô hấp tế bào, không phải quang hợp.', 'Carbon dioxide and heat are outputs of respiration, not photosynthesis.')
          ],
          'Lá cây dùng nước, carbon dioxide và ánh sáng để tổng hợp chất hữu cơ (glucose) và thải khí oxygen.',
          'Leaves use water, carbon dioxide, and light to make glucose and release oxygen.',
          figLeaf),
        q('hk7-07', 'real-world', 'b7-photosynthesis',
          'Ở vườn nhà, người trồng tỉa bớt cành lá rậm rạp cho cây ăn quả để tán thoáng hơn. Việc này giúp tăng yếu tố nào cho quang hợp?',
          'Gardeners prune dense branches on fruit trees to open the canopy. Which photosynthesis factor improves?',
          [
            o('Ánh sáng chiếu tới các lá bên trong', 'Light reaching the inner leaves', 'Tán thoáng giúp nhiều lá nhận đủ ánh sáng để quang hợp tốt hơn.', 'An open canopy lets more leaves receive light for photosynthesis.', true),
            o('Lượng đất sét bám trên bề mặt lá', 'Clay sticking to the leaf surface', 'Đất bám lên lá chỉ cản ánh sáng và bít khí khổng.', 'Soil on leaves blocks sunlight and clogs stomata.'),
            o('Độ sâu của rễ cọc đâm xuống lòng đất', 'Depth of the taproot underground', 'Tỉa cành tác động trực tiếp đến ánh sáng trên tán lá, không kéo dài rễ.', 'Pruning adjusts light in the canopy rather than lengthening roots.'),
            o('Số lượng sâu ăn lá trên các cành non', 'Number of leaf-eating caterpillars', 'Sâu ăn lá làm giảm diện tích quang hợp; tỉa tán giúp cây khoẻ và nhận sáng tốt.', 'Caterpillars reduce leaf area; pruning improves light exposure.')
          ],
          'Ánh sáng là yếu tố chủ yếu ảnh hưởng đến quang hợp; tỉa cành hợp lí giúp lá nhận đủ sáng.',
          'Light is a key factor in photosynthesis; pruning helps inner leaves get enough light.'),
        q('hk7-08', 'explain', 'b7-respiration',
          'Nhận xét nào đúng về mối quan hệ giữa quang hợp và hô hấp tế bào ở thực vật?',
          'Which statement correctly describes the link between photosynthesis and cellular respiration in plants?',
          [
            o('Sản phẩm của quá trình này là nguyên liệu của quá trình kia', 'Products of one process are inputs for the other', 'Quang hợp tạo glucose và O₂ cho hô hấp; hô hấp tạo CO₂ và nước cho quang hợp.', 'Photosynthesis supplies glucose and O₂; respiration returns CO₂ and water.', true),
            o('Hai quá trình diễn ra độc lập, không liên quan đến nhau', 'The two processes are unrelated and independent', 'Hai quá trình trái ngược về biểu hiện nhưng phụ thuộc chặt chẽ vào nhau.', 'Though opposite in direction, they tightly depend on each other.'),
            o('Cả hai quá trình đều chỉ tiêu thụ khí carbon dioxide', 'Both processes only consume carbon dioxide', 'Quang hợp lấy CO₂, còn hô hấp tế bào lấy O₂ và thải CO₂.', 'Photosynthesis takes in CO₂, while respiration uses O₂ and releases CO₂.'),
            o('Cả hai quá trình đều chỉ diễn ra khi có ánh sáng mặt trời', 'Both processes happen only in sunlight', 'Hô hấp tế bào diễn ra liên tục cả ngày lẫn đêm, không cần ánh sáng.', 'Cellular respiration runs day and night without needing light.')
          ],
          'Quang hợp và hô hấp tế bào trái ngược nhau về chất tham gia và sản phẩm nhưng phụ thuộc lẫn nhau.',
          'Photosynthesis and cellular respiration are opposite in inputs and outputs yet interdependent.'),
        q('hk7-09', 'real-world', 'b7-respiration',
          'Sau mưa lớn làm đất vườn bị nén chặt, bác nông dân xới tơi đất quanh gốc rau. Việc này giúp ích gì cho rễ cây?',
          'After heavy rain packs garden soil tightly, a farmer loosens soil around vegetable roots. Why?',
          [
            o('Tăng lượng khí oxygen trong đất giúp rễ hô hấp tốt', 'Adds oxygen in the soil so roots respire well', 'Đất tơi xốp chứa nhiều không khí (oxygen) để tế bào rễ hô hấp tạo năng lượng.', 'Loose soil holds more oxygen for root cellular respiration.', true),
            o('Giúp rễ cây nhận ánh sáng để tự quang hợp dưới đất', 'Helps roots get sunlight to photosynthesise underground', 'Rễ không có diệp lục và nằm dưới đất nên không quang hợp.', 'Roots lack chlorophyll and do not photosynthesise underground.'),
            o('Làm bay hơi hết toàn bộ nước trong đất quanh gốc', 'Evaporates all the water from the soil', 'Cây vẫn cần nước để sống; xới đất nhằm làm thoáng khí cho rễ hô hấp.', 'Plants still need water; loosening soil improves air supply for roots.'),
            o('Ngăn rễ cây hút chất khoáng hoà tan từ đất', 'Stops roots from absorbing dissolved minerals', 'Rễ hô hấp tốt còn giúp hấp thụ nước và chất khoáng hiệu quả hơn.', 'Healthy root respiration actually supports mineral uptake.')
          ],
          'Cày, bừa, xới xáo làm đất tơi xốp, tăng nồng độ O₂ trong đất giúp rễ cây hô hấp tế bào tốt hơn.',
          'Loosening soil raises oxygen levels around roots, supporting cellular respiration.'),
        q('hk7-10', 'find-error', 'b7-respiration',
          'Bạn Lan nói: "Ban đêm trời tối, cây không quang hợp nên cũng ngừng hô hấp để giữ năng lượng." Lan sai ở đâu?',
          'Lan says: "At night plants stop photosynthesising, so they stop respiring to save energy." Where is Lan wrong?',
          [
            o('Hô hấp tế bào diễn ra liên tục cả ngày lẫn đêm', 'Cellular respiration runs continuously day and night', 'Tế bào sống luôn cần năng lượng ATP nên cây hô hấp suốt ngày đêm.', 'Living cells always need ATP energy, so plants respire day and night.', true),
            o('Ban đêm cây vẫn quang hợp mạnh hơn ban ngày', 'Plants photosynthesise faster at night than in daytime', 'Quang hợp cần ánh sáng nên không diễn ra trong bóng tối.', 'Photosynthesis requires light and stops in darkness.'),
            o('Cây xanh không bao giờ thực hiện hô hấp tế bào', 'Green plants never carry out cellular respiration', 'Mọi sinh vật sống, kể cả thực vật, đều hô hấp tế bào.', 'All living organisms, including plants, perform cellular respiration.'),
            o('Ban đêm cây chỉ hấp thụ khí carbon dioxide qua lá', 'At night plants only take in carbon dioxide through leaves', 'Ban đêm cây hô hấp nên lấy O₂ và thải CO₂.', 'At night respiring plants take in O₂ and release CO₂.')
          ],
          'Hô hấp tế bào diễn ra liên tục cả ngày lẫn đêm để cung cấp năng lượng cho mọi hoạt động sống của cây.',
          'Cellular respiration continues day and night to supply energy for plant life processes.')
      ]
    },
    {
      title: { vi: 'Phần 3 · Trao đổi khí, nước, chất dinh dưỡng (Chương VII, Bài 28–32)', en: 'Part 3 · Gas exchange, water, and nutrients (Chapter VII, Lessons 28–32)' },
      recap: [
        { vi: '**Trao đổi khí**: thực vật qua khí khổng; người qua phổi (phế nang). **Nước** có tính phân cực nên là dung môi hoà tan nhiều chất. Ở cây: **mạch gỗ** đưa nước, khoáng đi lên; **mạch rây** đưa chất hữu cơ đi xuống.', en: '**Gas exchange**: stomata in plants; lungs (alveoli) in humans. **Water** is polar, dissolving many substances. In plants: **xylem** carries water up; **phloem** carries organics down.' }
      ],
      items: [
        q('hk7-11', 'explain', 'b7-animal-exchange',
          'Ở người, sự trao đổi khí oxygen và carbon dioxide giữa không khí hít vào với máu diễn ra trực tiếp ở đâu?',
          'In humans, where does O₂ and CO₂ exchange between inhaled air and blood directly occur?',
          [
            o('Ở các phế nang trong phổi', 'In the alveoli of the lungs', 'Phế nang có thành mỏng và nhiều mao mạch bao quanh giúp trao đổi khí nhanh.', 'Alveoli have thin walls and rich capillaries for fast gas exchange.', true),
            o('Ở khoang mũi và thanh quản', 'In the nasal cavity and larynx', 'Mũi và thanh quản thuộc đường dẫn khí, làm ấm và lọc không khí.', 'The nose and larynx conduct, warm, and filter air.'),
            o('Ở dạ dày và ruột non', 'In the stomach and small intestine', 'Dạ dày và ruột non thuộc hệ tiêu hoá, không thực hiện trao đổi khí.', 'The stomach and small intestine digest and absorb food, not gases.'),
            o('Ở khí quản trước khi vào phổi', 'In the trachea before reaching the lungs', 'Khí quản chỉ dẫn khí đi vào phổi, không trao đổi khí với máu.', 'The trachea only conducts air to the lungs.')
          ],
          'Khi hít vào, không khí theo đường dẫn khí tới các phế nang ở phổi để trao đổi O₂ và CO₂ với máu.',
          'Inhaled air travels through airways to lung alveoli, where O₂ and CO₂ exchange with blood.'),
        q('hk7-12', 'explain', 'b7-water-nutrients',
          'Vì sao nước có thể hoà tan nhiều chất khoáng và chất dinh dưỡng để vận chuyển trong cơ thể sinh vật?',
          'Why can water dissolve many minerals and nutrients for transport inside organisms?',
          [
            o('Vì phân tử nước có tính phân cực', 'Because water molecules are polar', 'Tính phân cực giúp phân tử nước liên kết và hoà tan được nhiều chất.', 'Polarity allows water molecules to attract and dissolve many substances.', true),
            o('Vì nước không màu và không mùi', 'Because water is colourless and odourless', 'Không màu, không mùi không quyết định khả năng hoà tan của nước.', 'Being colourless and odourless does not cause water’s dissolving power.'),
            o('Vì nước chỉ cấu tạo từ nguyên tố oxygen', 'Because water contains only oxygen', 'Nước được cấu tạo từ hai nguyên tố là hydrogen và oxygen.', 'Water is made of two elements: hydrogen and oxygen.'),
            o('Vì nước luôn ở thể rắn trong tế bào', 'Because water stays solid inside cells', 'Trong cơ thể sống, nước chủ yếu ở thể lỏng để hoà tan và vận chuyển chất.', 'Water stays liquid in living cells so it can transport dissolved substances.')
          ],
          'Nước gồm hydrogen và oxygen, có tính phân cực nên là dung môi hoà tan nhiều chất cho cơ thể.',
          'Water is made of hydrogen and oxygen; its polarity makes it a solvent for many nutrients.'),
        q('hk7-13', 'explain', 'b7-plant-transport',
          'Quan sát sơ đồ hai dòng vận chuyển trong thân cây. Dòng đi lên đưa nước và chất khoáng đi qua loại mạch nào?',
          'Look at the two transport streams in the stem. Which tubes carry water and minerals upward?',
          [
            o('Mạch gỗ', 'Xylem', 'Nước và chất khoáng hoà tan được rễ hút lên thân, lá theo mạch gỗ.', 'Water and dissolved minerals move upward from roots to leaves in xylem.', true),
            o('Mạch rây', 'Phloem', 'Mạch rây vận chuyển chất hữu cơ từ lá xuống nơi dự trữ hoặc cần dùng.', 'Phloem carries organic food downward from leaves.'),
            o('Khí khổng', 'Stomata', 'Khí khổng nằm ở biểu bì lá, dùng để trao đổi khí và thoát hơi nước.', 'Stomata are pores on leaves for gas exchange and transpiration.'),
            o('Bầu nhuỵ', 'Ovary', 'Bầu nhuỵ là bộ phận của hoa dùng trong sinh sản hữu tính.', 'The ovary is a flower part involved in sexual reproduction.')
          ],
          'Mạch gỗ vận chuyển nước và chất khoáng từ rễ lên lá (dòng đi lên); mạch rây vận chuyển chất hữu cơ.',
          'Xylem transports water and minerals upward; phloem transports organic substances.',
          figStem),
        q('hk7-14', 'real-world', 'b7-plant-transport',
          'Khi bứng cây con từ vườn ươm đem trồng chỗ mới, nhà vườn thường tỉa bớt lá. Việc này nhằm mục đích gì?',
          'When transplanting seedlings to a new spot, gardeners trim off some leaves. Why?',
          [
            o('Giảm thoát hơi nước qua lá để cây đỡ héo', 'Reduce leaf transpiration so the seedling wilts less', 'Rễ mới bứng chưa hút đủ nước nên tỉa bớt lá giúp cây giữ nước.', 'Newly moved roots absorb less water, so fewer leaves prevent wilting.', true),
            o('Làm cho cây không cần quang hợp nữa', 'So the plant never needs to photosynthesise', 'Cây vẫn cần giữ lại một số lá để quang hợp sau khi bén rễ.', 'The seedling still keeps some leaves to photosynthesise once settled.'),
            o('Tăng tốc độ hút nước của rễ ngay lập tức', 'Immediately speed up root water absorption', 'Tỉa lá giảm mất nước, không làm rễ mọc dài ngay lập tức.', 'Trimming leaves cuts water loss rather than instantly growing roots.'),
            o('Giúp thân cây chuyển sang sinh sản bằng hạt', 'Make the stem switch to seed reproduction', 'Tỉa lá giúp cây con sống sót, không liên quan đến tạo hạt.', 'Leaf trimming helps survival, not seed formation.')
          ],
          'Tỉa bớt lá khi đánh chuyển cây giúp giảm lượng hơi nước thoát ra, tránh héo khi rễ chưa hồi phục.',
          'Trimming some leaves reduces transpiration and prevents wilting while roots recover.'),
        q('hk7-15', 'real-world', 'b7-water-nutrients',
          'Ở bệnh viện, trẻ bị tiêu chảy mất nhiều nước được cho uống dung dịch bù nước oresol. Vì sao mất nước nặng rất nguy hiểm?',
          'At a hospital, a child with diarrhoea is given oral rehydration solution. Why is severe water loss dangerous?',
          [
            o('Rối loạn trao đổi chất, vận chuyển chất và điều hoà thân nhiệt', 'Disrupts metabolism, transport, and body temperature control', 'Nước chiếm phần lớn cơ thể, làm dung môi, vận chuyển chất và điều hoà nhiệt.', 'Water is vital for metabolism, transport, and regulating body temperature.', true),
            o('Làm xương lập tức biến thành chất lỏng', 'Causes bones to immediately turn liquid', 'Mất nước không làm tan xương mà làm rối loạn trao đổi chất và tuần hoàn.', 'Dehydration disrupts metabolism and blood circulation, not liquefying bones.'),
            o('Làm phổi ngừng lấy khí nitrogen từ không khí', 'Stops the lungs from using nitrogen gas', 'Cơ thể hô hấp lấy khí oxygen, không dùng khí nitrogen để hô hấp.', 'Lungs take in oxygen for respiration, not nitrogen.'),
            o('Làm da người có thể tự quang hợp thay cho ăn uống', 'Makes human skin photosynthesise instead of eating', 'Cơ thể người không có diệp lục và không thể quang hợp.', 'Human skin lacks chlorophyll and cannot photosynthesise.')
          ],
          'Nước là thành phần chủ yếu của tế bào, là dung môi, giúp vận chuyển chất và điều hoà thân nhiệt.',
          'Water is the main part of cells, acting as a solvent, transport medium, and temperature regulator.')
      ]
    },
    {
      title: { vi: 'Phần 4 · Cảm ứng, sinh trưởng và phát triển (Chương VIII–IX, Bài 33–38)', en: 'Part 4 · Responses, growth, and development (Chapters VIII–IX, Lessons 33–38)' },
      recap: [
        { vi: '**Cảm ứng**: phản ứng trước kích thích (hướng sáng, hướng nước, hướng trọng lực, tập tính bẩm sinh và học được). **Sinh trưởng** là tăng kích thước, khối lượng; **phát triển** gồm sinh trưởng, phân hoá tế bào và phát sinh hình thái.', en: '**Response**: reacting to stimuli (tropisms; innate and learned behaviours). **Growth** is an increase in size and mass; **development** adds cell differentiation and new body forms.' }
      ],
      items: [
        q('hk7-16', 'explain', 'b7-responses',
          'Đặt chậu cây nằm ngang, sau vài ngày rễ mọc cong hướng xuống mặt đất. Phản ứng này của rễ là hiện tượng gì?',
          'A potted plant is laid on its side; after a few days, its root bends downward. What response is this?',
          [
            o('Tính hướng trọng lực (hướng đất)', 'Gravitropism (geotropism)', 'Rễ mọc theo chiều trọng lực để bám chắc vào đất và hút nước, khoáng.', 'Roots grow toward gravity to anchor the plant and absorb water.', true),
            o('Tập tính học được ở thực vật', 'Learned behaviour in plants', 'Tập tính chỉ có ở động vật có hệ thần kinh; ở cây là tính hướng.', 'Behaviour occurs in animals; directional plant growth is a tropism.'),
            o('Sinh sản vô tính bằng rễ', 'Asexual reproduction by roots', 'Rễ cong xuống là phản ứng cảm ứng, không tạo ra cây mới.', 'Root bending is a stimulus response, not making a new plant.'),
            o('Quá trình thoát hơi nước qua rễ', 'Transpiration through the roots', 'Thoát hơi nước diễn ra chủ yếu qua khí khổng ở lá.', 'Transpiration occurs mainly through stomata in leaves.')
          ],
          'Rễ mọc hướng về phía trọng lực là biểu hiện cảm ứng ở thực vật, giúp cây bám đất và lấy nước.',
          'Roots bending downward toward gravity is gravitropism, helping plants anchor and get water.'),
        q('hk7-17', 'real-world', 'b7-responses',
          'Người nuôi gà gõ đều tiếng kẻng mỗi lần rải thóc. Quen dần, chỉ nghe kẻng là đàn gà chạy tới. Đây là loại tập tính nào?',
          'A farmer rings a bell each time chickens are fed. Soon they run over at the bell sound. What behaviour is this?',
          [
            o('Tập tính học được', 'Learned behaviour', 'Tập tính này hình thành qua lặp lại nhiều lần trong đời sống của đàn gà.', 'This behaviour forms through repeated experience during the chickens’ lives.', true),
            o('Tập tính bẩm sinh có sẵn từ khi nở', 'Innate behaviour present at hatching', 'Gà con mới nở chưa biết tiếng kẻng nghĩa là có thức ăn.', 'Newly hatched chicks do not know a bell signals food.'),
            o('Tính hướng sáng ở động vật', 'Phototropism in animals', 'Ở đây kích thích là âm thanh tiếng kẻng, không phải ánh sáng.', 'The stimulus here is sound from the bell, not light.'),
            o('Sự biến thái hoàn toàn', 'Complete metamorphosis', 'Biến thái là thay đổi hình dạng trong vòng đời, không phải phản xạ với kẻng.', 'Metamorphosis is a body-form change in a life cycle, not a bell response.')
          ],
          'Gà nghe tiếng kẻng chạy về ăn là tập tính học được, hình thành do luyện tập và lặp lại.',
          'Coming to a bell is a learned behaviour built through repetition.'),
        q('hk7-18', 'explain', 'b7-growth',
          'Quan sát sơ đồ vòng đời ếch. Việc nòng nọc mọc chân, tiêu biến đuôi thành ếch sống trên cạn thể hiện rõ nhất quá trình nào?',
          'Look at the frog life cycle. A tadpole growing legs and losing its tail to become a frog best shows which process?',
          [
            o('Phát triển', 'Development', 'Phát triển gồm sinh trưởng, phân hoá tế bào và hình thành cơ quan, hình thái mới.', 'Development includes growth, cell differentiation, and forming new body structures.', true),
            o('Chỉ là sinh trưởng đơn thuần', 'Growth alone', 'Sinh trưởng chỉ là tăng kích thước, khối lượng; ở đây còn thay đổi hẳn hình thái.', 'Growth is just getting bigger; here the body form transforms completely.'),
            o('Sinh sản vô tính bằng phân mảnh', 'Asexual reproduction by fragmentation', 'Ếch sinh sản hữu tính; vòng đời này mô tả sự phát triển của một cá thể.', 'Frogs reproduce sexually; this diagram shows one individual developing.'),
            o('Quang hợp chuyển hoá năng lượng', 'Photosynthesis', 'Ếch là động vật dị dưỡng, không thực hiện quang hợp.', 'Frogs are animals and do not photosynthesise.')
          ],
          'Phát triển bao gồm sinh trưởng, phân hoá tế bào và phát sinh hình thái cơ quan và cơ thể.',
          'Development combines growth, cell differentiation, and new body morphology.',
          figFrog),
        q('hk7-19', 'real-world', 'b7-growth',
          'Trên ruộng lúa, bà con bón phân cân đối theo từng giai đoạn đẻ nhánh và làm đòng. Biện pháp này tác động vào nhân tố nào?',
          'Rice farmers apply balanced fertiliser at tillering and heading stages. Which growth factor are they managing?',
          [
            o('Chất dinh dưỡng', 'Nutrients', 'Phân bón cung cấp chất khoáng cần thiết giúp cây lúa sinh trưởng, phát triển tốt.', 'Fertiliser supplies mineral nutrients needed for healthy rice growth.', true),
            o('Từ trường của đất ruộng', 'Magnetic field of the soil', 'Phân bón cung cấp chất dinh dưỡng, không tạo ra từ trường.', 'Fertiliser supplies nutrients, not a magnetic field.'),
            o('Tập tính bẩm sinh của cây lúa', 'Innate behaviour of rice', 'Thực vật không có tập tính; bón phân tác động vào dinh dưỡng.', 'Plants do not have behaviours; fertilising adjusts nutrition.'),
            o('Độ dài ngày và đêm trong năm', 'Day and night length', 'Bón phân không làm thay đổi thời gian chiếu sáng của Mặt Trời.', 'Fertilising does not change daylight duration.')
          ],
          'Chất dinh dưỡng là nhân tố chủ yếu ảnh hưởng sinh trưởng và phát triển; bón phân hợp lí giúp tăng năng suất.',
          'Nutrients strongly affect growth and development; balanced fertilising raises crop yields.')
      ]
    },
    {
      title: { vi: 'Phần 5 · Sinh sản; cơ thể là một thể thống nhất (Chương X, Bài 39–42)', en: 'Part 5 · Reproduction and the unified organism (Chapter X, Lessons 39–42)' },
      recap: [
        { vi: '**Sinh sản**: vô tính (không kết hợp giao tử, con giống mẹ) và hữu tính (giao tử đực + cái → hợp tử, con đa dạng); được điều hoà chủ yếu bởi **hormone**. **Cơ thể là một thể thống nhất**: mọi hoạt động sống đều diễn ra ở tế bào và liên hệ chặt chẽ với nhau.', en: '**Reproduction**: asexual (no gamete union) and sexual (gametes form a zygote); regulated mainly by **hormones**. **Unified organism**: all life processes happen in cells and work together.' }
      ],
      items: [
        q('hk7-20', 'explain', 'b7-reproduction',
          'Bà con nông dân trồng khoai tây bằng củ có mắt mầm để nhân nhanh giống. Đây là hình thức sinh sản nào?',
          'Farmers plant potato tubers with sprouting eyes to propagate the crop. What kind of reproduction is this?',
          [
            o('Sinh sản sinh dưỡng (vô tính)', 'Vegetative (asexual) reproduction', 'Cây mới mọc từ thân củ của cây mẹ, không qua kết hợp giao tử.', 'New plants grow from the parent’s stem tuber without gamete union.', true),
            o('Sinh sản hữu tính bằng hạt', 'Sexual reproduction by seeds', 'Trồng từ củ không dùng hạt được tạo ra sau thụ phấn và thụ tinh.', 'Planting tubers does not use seeds formed by pollination and fertilisation.'),
            o('Trinh sản ở thực vật', 'Parthenogenesis in plants', 'Trinh sản là trứng không thụ tinh nở thành con ở một số động vật như ong đực.', 'Parthenogenesis occurs in some animals like male bees, not potato tubers.'),
            o('Thụ phấn nhân tạo', 'Artificial pollination', 'Thụ phấn nhân tạo dùng cho hoa trong sinh sản hữu tính.', 'Hand pollination applies to flowers in sexual reproduction.')
          ],
          'Cây mới mọc từ rễ, thân củ hoặc lá của cây mẹ là sinh sản sinh dưỡng — một kiểu sinh sản vô tính.',
          'New plants growing from roots, tubers, or leaves are vegetative (asexual) reproduction.'),
        q('hk7-21', 'explain', 'b7-reproduction',
          'Quan sát sơ đồ sinh sản hữu tính ở động vật. Tế bào mới hình thành ở ô dấu hỏi (?) là gì?',
          'Look at the animal sexual reproduction diagram. What cell forms in the question-mark box?',
          [
            o('Hợp tử', 'Zygote', 'Giao tử đực kết hợp với giao tử cái tạo thành hợp tử, rồi phát triển thành phôi.', 'Male and female gametes join to form a zygote, which grows into an embryo.', true),
            o('Khí khổng', 'Stoma', 'Khí khổng là cấu tạo trao đổi khí trên lá cây.', 'A stoma is a gas-exchange pore on plant leaves.'),
            o('Lông hút', 'Root hair', 'Lông hút là tế bào ở rễ cây dùng để hút nước và muối khoáng.', 'Root hairs absorb water and minerals in plants.'),
            o('Mô phân sinh', 'Meristem', 'Mô phân sinh là nhóm tế bào phân chia giúp cây sinh trưởng.', 'Meristem is dividing plant tissue for growth.')
          ],
          'Trong sinh sản hữu tính, giao tử đực kết hợp giao tử cái tạo hợp tử, phát triển thành cơ thể mới.',
          'In sexual reproduction, male and female gametes unite into a zygote that grows into a new organism.',
          figZygote),
        q('hk7-22', 'explain', 'b7-reproduction',
          'Ở cả thực vật và động vật, quá trình sinh sản được điều hoà chủ yếu nhờ yếu tố bên trong nào?',
          'In both plants and animals, which internal factor mainly regulates reproduction?',
          [
            o('Hormone', 'Hormones', 'Các hormone bên trong cơ thể điều hoà việc ra hoa, tạo giao tử và sinh sản.', 'Internal hormones regulate flowering, gamete formation, and reproduction.', true),
            o('Độ ẩm không khí', 'Air humidity', 'Độ ẩm là yếu tố bên ngoài từ môi trường, không phải yếu tố bên trong.', 'Humidity is an external environmental factor, not an internal one.'),
            o('Nhiệt độ nước ao', 'Pond water temperature', 'Nhiệt độ là yếu tố bên ngoài ảnh hưởng sinh sản, không phải yếu tố bên trong.', 'Temperature is an external factor, not an internal regulator.'),
            o('Thời gian chiếu sáng', 'Light duration', 'Ánh sáng là yếu tố môi trường bên ngoài tác động từ bên ngoài vào cơ thể.', 'Light is an external environmental factor.')
          ],
          'Quá trình sinh sản ở sinh vật được điều hoà chủ yếu bởi các hormone bên trong cơ thể.',
          'Reproduction in organisms is mainly regulated internally by hormones.'),
        q('hk7-23', 'explain', 'b7-whole-body',
          'Mọi cơ thể sống từ đơn bào đến đa bào đều được cấu tạo từ đơn vị cơ bản nào?',
          'Every living organism, unicellular or multicellular, is built from which basic unit?',
          [
            o('Tế bào', 'Cells', 'Tế bào là đơn vị cấu tạo và chức năng cơ bản của mọi cơ thể sống.', 'Cells are the basic structural and functional units of all life.', true),
            o('Mạch gỗ', 'Xylem', 'Chỉ thực vật có mạch mới có mạch gỗ; động vật và vi khuẩn không có.', 'Only vascular plants have xylem; animals and bacteria do not.'),
            o('Phế nang', 'Alveoli', 'Phế nang chỉ có trong phổi của động vật có xương sống thở bằng phổi.', 'Alveoli exist only in lungs of air-breathing vertebrates.'),
            o('Lục lạp', 'Chloroplasts', 'Lục lạp chỉ có ở sinh vật quang hợp như thực vật, không có ở động vật.', 'Chloroplasts exist in photosynthetic organisms, not in animals.')
          ],
          'Mọi cơ thể sống đều được cấu tạo từ tế bào; các hoạt động sống đều bắt nguồn từ tế bào.',
          'All living organisms are made of cells, where basic life processes occur.'),
        q('hk7-24', 'what-if', 'b7-whole-body',
          'Nếu hệ tuần hoàn hoạt động kém khiến máu vận chuyển chậm lại, tế bào cơ khi vận động sẽ gặp điều gì?',
          'If poor circulation slows blood flow, what happens to muscle cells during exercise?',
          [
            o('Thiếu oxygen, chất dinh dưỡng và ứ chất thải nên cơ nhanh mỏi', 'Lack oxygen and nutrients while waste builds up, causing fast fatigue', 'Máu đưa O₂, chất dinh dưỡng tới tế bào và mang chất thải đi; máu chậm làm cơ thiếu năng lượng.', 'Blood delivers O₂ and nutrients and removes waste; slow flow starves muscles.', true),
            o('Tế bào cơ tự tạo thêm oxygen và khoẻ hơn bình thường', 'Muscle cells make their own oxygen and grow stronger', 'Tế bào cơ tiêu thụ oxygen để hô hấp, không tự tạo được oxygen.', 'Muscle cells consume oxygen for respiration and cannot produce it.'),
            o('Chỉ tim bị ảnh hưởng, các tế bào cơ không liên quan gì', 'Only the heart is affected; muscle cells are unaffected', 'Cơ thể là một thể thống nhất nên hoạt động của hệ tuần hoàn ảnh hưởng trực tiếp tới tế bào cơ.', 'The body is unified, so circulation directly affects muscle cell activity.'),
            o('Tế bào cơ ngừng cần năng lượng khi con chạy nhảy', 'Muscle cells stop needing energy while running', 'Khi vận động, tế bào cơ càng cần nhiều năng lượng từ hô hấp tế bào.', 'Exercising muscles actually need more energy from cellular respiration.')
          ],
          'Các cơ quan và hệ cơ quan phối hợp chặt chẽ tạo nên một thể thống nhất; một hệ suy giảm sẽ ảnh hưởng hệ khác.',
          'Organs and organ systems work as a unified whole; a slowdown in one system affects the others.')
      ]
    }
  ];

  /* ---------- 3 bài tự luận (3 điểm, mỗi bài 1 điểm có biểu điểm từng ý) ---------- */
  var written = [
    {
      id: 'tl1',
      points: 1,
      review: 'p7-electromagnet',
      prompt: {
        vi: '**Bài 1** (1 điểm).\na) Nêu hai ưu điểm của nam châm điện so với nam châm vĩnh cửu.\nb) Giải thích vì sao cần cẩu ở bãi phế liệu dùng nam châm điện để bốc dỡ sắt thép mà không dùng nam châm vĩnh cửu.',
        en: '**Problem 1** (1 point).\na) State two advantages of an electromagnet over a permanent magnet.\nb) Explain why scrapyard cranes use an electromagnet instead of a permanent magnet to lift and drop scrap iron.'
      },
      solution: {
        vi: '• a) Hai ưu điểm của nam châm điện: (1) có thể bật hoặc tắt từ trường bằng cách đóng, ngắt dòng điện (0,25 điểm); (2) có thể thay đổi độ mạnh từ trường bằng cách thay đổi cường độ dòng điện hoặc số vòng dây (0,25 điểm).\n• b) Cần cẩu đóng công tắc để hút sắt vụn lên cao rồi di chuyển đến thùng xe (0,25 điểm); sau đó ngắt dòng điện làm mất từ trường để thả sắt rơi xuống nhanh chóng, an toàn — điều nam châm vĩnh cửu không làm được (0,25 điểm).',
        en: '• a) Two advantages: (1) magnetism can be turned on or off by switching the current (0.25 pts); (2) field strength can be adjusted by changing current or coil turns (0.25 pts).\n• b) The crane closes the switch to lift scrap iron over the truck (0.25 pts), then switches off the current so the field vanishes and the iron drops quickly and safely—impossible with a permanent magnet (0.25 pts).'
      }
    },
    {
      id: 'tl2',
      points: 1,
      review: 'b7-photosynthesis',
      prompt: {
        vi: '**Bài 2** (1 điểm).\na) So sánh quang hợp và hô hấp tế bào ở thực vật về nguyên liệu và sản phẩm chính.\nb) Giải thích vì sao không nên đặt nhiều chậu cây xanh trong phòng ngủ đóng kín cửa vào ban đêm.',
        en: '**Problem 2** (1 point).\na) Compare photosynthesis and cellular respiration in plants in terms of main inputs and outputs.\nb) Explain why you should not keep many potted plants inside a tightly closed bedroom at night.'
      },
      solution: {
        vi: '• a) Quang hợp: nguyên liệu là nước và CO₂ (nhờ ánh sáng, diệp lục), sản phẩm là chất hữu cơ (glucose) và O₂ (0,25 điểm).\n• Hô hấp tế bào: nguyên liệu là chất hữu cơ (glucose) và O₂, sản phẩm là CO₂, nước và năng lượng ATP (0,25 điểm).\n• b) Ban đêm không có ánh sáng nên cây ngừng quang hợp nhưng vẫn hô hấp tế bào liên tục (0,25 điểm), hút O₂ và thải CO₂ làm phòng kín dễ thiếu khí O₂, gây ngột ngạt cho người ngủ (0,25 điểm).',
        en: '• a) Photosynthesis uses water and CO₂ (with light and chlorophyll) to produce glucose and O₂ (0.25 pts).\n• Cellular respiration uses glucose and O₂ to produce CO₂, water, and ATP energy (0.25 pts).\n• b) At night with no light, plants stop photosynthesising yet keep respiring (0.25 pts), taking in O₂ and releasing CO₂, which can reduce oxygen in a closed room (0.25 pts).'
      }
    },
    {
      id: 'tl3',
      points: 1,
      review: 'b7-growth',
      prompt: {
        vi: '**Bài 3** (1 điểm).\na) Vì sao khi trồng cây mướp hoặc cây cà phê, người trồng thường bấm ngọn đúng lúc?\nb) Nêu hai biện pháp con người vận dụng yếu tố bên ngoài để điều khiển sinh trưởng hoặc sinh sản ở cây trồng, vật nuôi.',
        en: '**Problem 3** (1 point).\na) Why do farmers pinch off the shoot tip of luffa or coffee plants at the right time?\nb) Give two ways people adjust external factors to control growth or reproduction in crops or livestock.'
      },
      solution: {
        vi: '• a) Đỉnh thân có mô phân sinh đỉnh giúp cây mọc vươn dài lên trên (0,25 điểm). Bấm ngọn giúp hạn chế mọc quá cao, kích thích cây phát triển nhiều chồi bên để tăng số cành, hoa và quả (0,25 điểm).\n• b) Nêu đúng hai biện pháp thực tế (mỗi biện pháp 0,25 điểm), ví dụ: thắp đèn ban đêm điều chỉnh ánh sáng giúp thanh long ra hoa trái vụ; che nylon giữ ấm cho mạ non mùa rét (nhiệt độ); tưới nước, bón phân hợp lí hoặc thụ phấn nhân tạo tăng đậu quả.',
        en: '• a) The shoot tip holds apical meristem that lengthens the stem (0.25 pts). Pinching the tip limits excess height and stimulates side branches for more flowers and fruit (0.25 pts).\n• b) Two valid practices (0.25 pts each), e.g. night lighting for off-season dragon fruit flowering (light), plastic covers warming rice seedlings in cold weather (temperature), balanced watering/fertilising, or hand pollination.'
      }
    }
  ];

  KL.mockExams.register({
    id: 'khtn7-hk2',
    course: 'khtn7',
    grade: 7,
    month: 5,
    final: true,
    minutes: 60,
    title: { vi: 'Ôn cuối năm · Khoa học tự nhiên 7', en: 'End-of-year review · Grade 7 science' },
    scope: { vi: 'Cả học kỳ 2: Chương VI–X (Bài 18–42)', en: 'All of semester 2: Chapters VI–X (Lessons 18–42)' },
    intro: [{ vi: 'Đề ôn cả học kỳ 2 gồm 24 câu trắc nghiệm và 3 bài tự luận. Mỗi phần có mục **Ôn nhanh** để con xem lại nếu cần. Bài tự luận con làm ra giấy rồi tự chấm theo biểu điểm sau khi nộp.', en: 'A full semester-2 review with 24 multiple-choice questions and 3 written problems. Open **Quick recap** if needed. Write the 3 problems on paper and self-mark after submitting.' }],
    groups: groups,
    written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
