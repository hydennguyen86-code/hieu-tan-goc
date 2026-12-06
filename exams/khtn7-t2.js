/* Thi thử tháng 2 · Khoa học tự nhiên 7 (Kết nối tri thức): Chương VII, Bài 23 Một số yếu tố ảnh hưởng đến quang hợp,
 * Bài 24 Thực hành chứng minh quang hợp ở cây xanh, Bài 25 Hô hấp tế bào, Bài 26 Một số yếu tố ảnh hưởng đến hô hấp tế bào,
 * Bài 27 Thực hành hô hấp tế bào ở thực vật.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải). Câu viết riêng cho đề.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626';
  var SMALL = { size: 16, weight: 700, fill: INK }, LBL = { size: 22, weight: 900, fill: INK };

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
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }

  /* ---------- hình ---------- */
  /** Đồ thị định tính: cường độ quang hợp theo nhiệt độ, tăng tới một khoảng vừa phải rồi giảm (không ghi số). */
  var figTemp = card(
    '<line x1="60" y1="186" x2="370" y2="186" stroke="' + INK + '" stroke-width="3"/><path d="M362,180 l10,6 l-10,6" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<line x1="60" y1="186" x2="60" y2="60" stroke="' + INK + '" stroke-width="3"/><path d="M54,68 l6,-10 l6,10" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M70,178 C150,170 190,76 230,76 C270,76 300,150 340,180" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line x1="230" y1="76" x2="230" y2="186" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="6 5"/>' +
    T(215, 212, 'Nhiệt độ', 'Temperature', SMALL) + T(72, 28, 'Cường độ quang hợp', 'Photosynthesis rate', { size: 16, weight: 700, fill: INK, anchor: 'start' }), 240);

  /** Lá trước và sau thí nghiệm: một dải giữa lá bị che giấy đen; sau khi tẩy diệp lục và nhỏ iodine, phần được chiếu sáng có màu xanh tím. */
  function leafShape(cx, cy, fill) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="70" ry="44" fill="' + fill + '" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<path d="M' + (cx - 70) + ',' + cy + ' l-18,14" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>';
  }
  var figStarch = card(
    leafShape(100, 96, '#4ade80') + '<rect x="85" y="56" width="30" height="80" fill="#111827"/>' +
    arrow(184, 96, 224, 96, MUTED, 5) +
    leafShape(310, 96, '#4c1d95') + '<rect x="295" y="56" width="30" height="80" fill="#fde68a"/>' +
    '<ellipse cx="310" cy="96" rx="70" ry="44" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' +
    T(310, 104, 'A', '', LBL) + T(354, 104, 'B', '', { size: 22, weight: 900, fill: '#fff' }) +
    T(100, 176, 'Che giấy đen', 'Black paper strip', SMALL) + T(310, 176, 'Sau khi nhỏ iodine', 'After adding iodine', SMALL), 220);

  /** Cành rong trong cốc nước dưới phễu úp ngược, ống nghiệm úp trên cuống phễu thu khí; có ánh nắng. */
  var figOxygen = (function () {
    var s = '<circle cx="50" cy="44" r="22" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>';
    [0, 45, 90, 135, 180, 225, 270, 315].forEach(function (d) {
      var a = d * Math.PI / 180;
      s += '<line x1="' + (50 + 28 * Math.cos(a)).toFixed(1) + '" y1="' + (44 + 28 * Math.sin(a)).toFixed(1) + '" x2="' + (50 + 38 * Math.cos(a)).toFixed(1) + '" y2="' + (44 + 38 * Math.sin(a)).toFixed(1) + '" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/>';
    });
    s += '<rect x="120" y="90" width="180" height="116" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>';   // cốc nước
    s += '<line x1="120" y1="90" x2="120" y2="206" stroke="' + INK + '" stroke-width="3"/>';
    [[180, 200], [200, 200], [220, 200], [240, 200]].forEach(function (p, i) {
      s += '<path d="M' + p[0] + ',' + p[1] + ' q' + (i % 2 ? 8 : -8) + ',-24 0,-44" stroke="' + GREEN + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    });
    s += '<path d="M156,196 L196,140 L196,120 M264,196 L224,140 L224,120" stroke="' + INK + '" stroke-width="3" fill="none"/>';   // phễu úp
    s += '<path d="M194,120 V26 Q210,14 226,26 V120" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>';   // ống nghiệm úp
    s += '<path d="M196,60 V28 Q210,18 224,28 V60 Z" fill="#fff"/>';   // khí thu được ở đỉnh ống
    [[206, 100], [214, 84], [208, 70], [212, 128], [204, 150]].forEach(function (b) { s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="3.5" fill="#fff" stroke="#0284c7" stroke-width="1.5"/>'; });
    return card(s + T(320, 52, 'khí', 'gas', SMALL) + '<line x1="300" y1="50" x2="232" y2="44" stroke="' + MUTED + '" stroke-width="2"/>', 220);
  })();

  /** Sơ đồ hai quá trình: mũi tên trên (quang hợp -> hô hấp) mang glucose và oxygen; mũi tên dưới ghi dấu ?. */
  var figCycle = card(
    '<rect x="16" y="76" width="140" height="64" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<rect x="244" y="76" width="140" height="64" rx="12" fill="#ffedd5" stroke="#c2410c" stroke-width="3"/>' +
    T(86, 104, 'Quang hợp', 'Photosynthesis', { size: 18, weight: 800, fill: INK }) + T(314, 104, 'Hô hấp tế bào', 'Cell respiration', { size: 18, weight: 800, fill: INK }) +
    '<path d="M110,72 C150,30 250,30 290,72" fill="none" stroke="' + MUTED + '" stroke-width="4"/><path d="M276,66 l14,6 l-4,-15" fill="none" stroke="' + MUTED + '" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M290,144 C250,186 150,186 110,144" fill="none" stroke="' + MUTED + '" stroke-width="4"/><path d="M124,150 l-14,-6 l4,15" fill="none" stroke="' + MUTED + '" stroke-width="4" stroke-linejoin="round"/>' +
    T(200, 30, 'Glucose + Oxygen', '', { size: 18, weight: 800, fill: GREEN }) + T(200, 204, '?', '', { size: 28, weight: 900, fill: RED }), 220);

  /** Hai bình kín, trong mỗi bình có một cốc nước vôi trong: A hạt đang nảy mầm, B hạt đã luộc chín. */
  function jar(cx, sprout) {
    var s = '<rect x="' + (cx - 64) + '" y="40" width="128" height="140" rx="12" fill="#f1f5f9" stroke="' + INK + '" stroke-width="3"/>';
    s += '<rect x="' + (cx - 70) + '" y="30" width="140" height="14" rx="4" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>';   // nắp kín
    for (var i = 0; i < 9; i++) {
      var x = cx - 52 + (i % 5) * 14 + (i >= 5 ? 6 : 0), y = i >= 5 ? 160 : 170;
      s += '<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="5" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>';
      if (sprout) s += '<path d="M' + x + ',' + (y - 4) + ' q3,-8 9,-10" stroke="' + GREEN + '" stroke-width="2.5" fill="none"/>';
    }
    s += '<path d="M' + (cx + 20) + ',120 h36 l-4,46 h-28 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2.5"/>';   // cốc nước vôi trong
    return s;
  }
  var figLime = card(jar(100, true) + jar(300, false) + T(100, 24, 'A', '', LBL) + T(300, 24, 'B', '', LBL) +
    T(100, 204, 'Hạt đang nảy mầm', 'Sprouting seeds', SMALL) + T(300, 204, 'Hạt đã luộc chín', 'Boiled seeds', SMALL), 236);

  /** Hai bình cách nhiệt có nhiệt kế: A hạt nảy mầm (cột chất lỏng cao hơn), B hạt khô. */
  function flask(cx, level, sprout) {
    var s = '<rect x="' + (cx - 50) + '" y="70" width="100" height="120" rx="16" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>';
    s += '<rect x="' + (cx - 20) + '" y="60" width="40" height="14" rx="3" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>';
    for (var i = 0; i < 10; i++) {
      var x = cx - 36 + (i % 5) * 18, y = i >= 5 ? 160 : 174;
      s += '<ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="6" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>';
      if (sprout) s += '<path d="M' + x + ',' + (y - 5) + ' q3,-8 9,-10" stroke="' + GREEN + '" stroke-width="2.5" fill="none"/>';
    }
    s += '<rect x="' + (cx - 6) + '" y="16" width="12" height="150" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';   // nhiệt kế
    s += '<circle cx="' + cx + '" cy="166" r="9" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<rect x="' + (cx - 3) + '" y="' + level + '" width="6" height="' + (166 - level) + '" fill="' + RED + '"/>';
    for (var k = 0; k < 6; k++) s += '<line x1="' + (cx + 6) + '" y1="' + (36 + k * 20) + '" x2="' + (cx + 14) + '" y2="' + (36 + k * 20) + '" stroke="' + INK + '" stroke-width="2"/>';
    return s;
  }
  var FLASK_A = 46, FLASK_B = 110;   // đỉnh cột chất lỏng: A cao hơn B
  var figThermo = card(flask(110, FLASK_A, true) + flask(290, FLASK_B, false) + T(48, 110, 'A', '', LBL) + T(228, 110, 'B', '', LBL) +
    T(110, 212, 'Hạt đang nảy mầm', 'Sprouting seeds', SMALL) + T(290, 212, 'Hạt khô', 'Dry seeds', SMALL), 240);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Yếu tố ảnh hưởng đến quang hợp (Bài 23)', en: 'Part 1 · What affects photosynthesis (Lesson 23)' },
      recap: [
        { vi: 'Quang hợp chịu ảnh hưởng của **ánh sáng, nước, carbon dioxide và nhiệt độ**.', en: 'Photosynthesis depends on **light, water, carbon dioxide and temperature**.' },
        { vi: 'Thiếu nước, khí khổng đóng lại nên carbon dioxide khó vào lá. Nhiệt độ quá thấp hoặc quá cao đều làm quang hợp giảm.', en: 'Without water the stomata close, so CO₂ cannot get in. Too cold or too hot slows photosynthesis.' }
      ],
      items: [
        q('k7-light', 'what-if', 'Cây trồng trong bóng râm của nhà cao tầng có lá nhạt màu, thân mọc vươn dài. Yếu tố nào đang thiếu?', 'Plants in the shade of tall buildings have pale leaves and long thin stems. What are they short of?', [
          o('Ánh sáng', 'Light', 'Đúng. Thiếu ánh sáng, cây quang hợp yếu nên vươn dài để tìm ánh sáng.', 'Correct. With little light the plant stretches to reach it.', true),
          o('Nước', 'Water', 'Con nhầm nguyên nhân. Bóng râm không làm đất khô hơn, cây đang thiếu ánh sáng.', 'Shade does not make the soil drier. The plant lacks light.'),
          o('Carbon dioxide', 'Carbon dioxide', 'Con nhầm rồi. Bóng râm vẫn có không khí chứa carbon dioxide, chỉ thiếu ánh sáng.', 'Shady air still has CO₂. What is missing is light.')
        ], 'Ánh sáng là điều kiện cần cho quang hợp. Thiếu sáng, lá nhạt màu và cây yếu.', 'Light is needed for photosynthesis; without enough, leaves go pale.'),
        q('k7-co2', 'real-world', 'Trong nhà kính trồng rau, người ta có thể bổ sung thêm khí carbon dioxide. Mục đích là gì?', 'In vegetable greenhouses, growers sometimes add carbon dioxide. Why?', [
          o('Thêm nguyên liệu cho quang hợp', 'More raw material for photosynthesis', 'Đúng. Trong một giới hạn, thêm carbon dioxide thì quang hợp mạnh hơn.', 'Correct. Up to a limit, more CO₂ means faster photosynthesis.', true),
          o('Để cây hô hấp mạnh hơn', 'To make the plants respire faster', 'Con nhầm khí rồi. Hô hấp cần oxygen, còn carbon dioxide là nguyên liệu của quang hợp.', 'Wrong gas: respiration uses oxygen; CO₂ is used in photosynthesis.'),
          o('Để thay cho nước tưới hằng ngày', 'To replace the daily watering of plants', 'Con nhầm rồi. Carbon dioxide và nước đều là nguyên liệu, không thay được cho nhau.', 'CO₂ and water are both needed; one cannot replace the other.')
        ], 'Carbon dioxide là nguyên liệu của quang hợp. Tăng carbon dioxide (trong giới hạn) thì cây quang hợp mạnh hơn.', 'CO₂ is a raw material; more of it (up to a limit) speeds photosynthesis.'),
        q('k7-temp', 'explain', 'Đồ thị cho thấy nhiệt độ ảnh hưởng đến quang hợp thế nào?', 'What does the graph show about temperature and photosynthesis?', [
          o('Mạnh nhất ở nhiệt độ vừa phải', 'Fastest at a moderate temperature', 'Đúng. Quá lạnh hay quá nóng, quang hợp đều giảm.', 'Correct. Too cold or too hot, it slows down.', true),
          o('Nhiệt độ càng cao, quang hợp càng mạnh', 'The hotter it gets, the faster it goes', 'Con mới nhìn nửa trái đồ thị. Qua đỉnh, nhiệt độ tăng thì quang hợp giảm.', 'You read only the left half. After the peak, more heat slows it.'),
          o('Nhiệt độ không ảnh hưởng gì', 'Temperature has no effect', 'Đường cong lên rồi xuống, tức là quang hợp thay đổi theo nhiệt độ.', 'The curve rises and falls, so temperature does matter.')
        ], 'Quang hợp tăng dần tới một khoảng nhiệt độ thích hợp, sau đó giảm khi nhiệt độ quá cao.', 'It rises to a best temperature range and falls when it gets too hot.',
          fig(figTemp, 'Đồ thị có trục ngang là nhiệt độ, trục đứng là cường độ quang hợp. Đường cong đi lên, đạt đỉnh ở giữa rồi đi xuống.', 'Graph: temperature across, photosynthesis rate up. The curve rises, peaks in the middle, then falls.')),
        q('k7-water', 'what-if', 'Trời nắng gắt, thiếu nước, khí khổng của lá đóng lại. Quang hợp sẽ thế nào?', 'On a hot dry day the stomata close. What happens to photosynthesis?', [
          o('Giảm, vì carbon dioxide khó vào lá', 'It slows: less CO₂ gets in', 'Đúng. Khí khổng đóng thì carbon dioxide không vào được lá.', 'Correct. Closed stomata keep CO₂ out.', true),
          o('Tăng, vì nắng to hơn bình thường', 'It speeds up: more sunshine', 'Nắng to nhưng thiếu nước, khí khổng đóng, cây thiếu carbon dioxide nên quang hợp giảm.', 'More sun, but with closed stomata the plant lacks CO₂, so it slows.'),
          o('Không đổi, vì chỉ cần ánh sáng', 'No change: only light matters', 'Con quên nước và carbon dioxide. Quang hợp cần cả ánh sáng, nước và carbon dioxide.', 'Light is not enough; water and CO₂ are needed too.')
        ], 'Thiếu nước, khí khổng đóng, carbon dioxide không vào lá nên quang hợp giảm.', 'Short of water, stomata close, CO₂ cannot enter, photosynthesis slows.'),
        q('k7-shade', 'explain', 'Cây lá lốt trồng dưới tán cây to vẫn xanh tốt. Vì sao?', 'Wild betel (la lot) plants grow well under big trees. Why?', [
          o('Vì lá lốt là cây ưa bóng', 'It is a shade-loving plant', 'Đúng. Cây ưa bóng cần ít ánh sáng hơn cây ưa sáng.', 'Correct. Shade plants need less light than sun plants.', true),
          o('Vì lá lốt không cần quang hợp', 'It does not photosynthesise', 'Con nhầm rồi. Cây xanh nào cũng quang hợp, chỉ là cây ưa bóng cần ít ánh sáng.', 'All green plants photosynthesise; shade plants just need less light.'),
          o('Vì dưới bóng cây không có nắng hại', 'There is no harmful sun there', 'Con nghĩ nắng luôn có hại là chưa đúng. Cây ưa sáng như lúa cần nhiều nắng mới tốt.', 'Sun is not always harmful: sun plants like rice need lots of it.')
        ], 'Nhu cầu ánh sáng của mỗi loài khác nhau, có cây ưa sáng, có cây ưa bóng.', 'Plants differ: some love sun, some love shade.')
      ] },
    { title: { vi: 'Phần 2 · Thực hành chứng minh quang hợp (Bài 24)', en: 'Part 2 · Practical: showing photosynthesis (Lesson 24)' },
      recap: [
        { vi: 'Trong thí nghiệm tinh bột, ta che một phần lá bằng giấy đen, để ngoài sáng, rồi tẩy diệp lục trong cồn (đun cách thuỷ) và nhỏ **iodine**. Tinh bột gặp iodine có màu **xanh tím**.', en: 'Starch test: cover part of a leaf, leave it in light, remove chlorophyll in hot alcohol (water bath), add **iodine**. Starch turns **blue-black**.' },
        { vi: 'Trong thí nghiệm khí oxygen, cành rong đặt dưới nắng nhả bọt khí. Khí thu được làm que đóm còn tàn đỏ bùng cháy.', en: 'Oxygen test: pondweed in light gives off bubbles; the gas relights a glowing splint.' }
      ],
      items: [
        q('k7-starch', 'explain', 'Lá được che một dải giấy đen rồi để ngoài nắng. Tẩy diệp lục, nhỏ iodine, lá có màu như hình bên phải. Phần nào có tinh bột?', 'A leaf had a black strip on it in sunlight. After removing chlorophyll and adding iodine it looks like the right picture. Which part has starch?', [
          o('Phần B, được chiếu sáng', 'Part B, which got light', 'Đúng. Phần B chuyển xanh tím vì có tinh bột do quang hợp tạo ra.', 'Correct. B turned blue-black: it has starch made by photosynthesis.', true),
          o('Phần A, bị che giấy đen', 'Part A, under the paper', 'Con nhìn ngược màu rồi. Phần A không có ánh sáng nên không tạo tinh bột, không chuyển xanh tím.', 'You read the colours backwards. A had no light, so no starch.'),
          o('Cả hai phần như nhau', 'Both parts the same', 'Hai phần có màu khác nhau. Chỉ phần được chiếu sáng mới tạo tinh bột.', 'The two parts differ. Only the lit part made starch.')
        ], 'Chỉ phần lá được chiếu sáng mới quang hợp tạo tinh bột, nên chuyển xanh tím với iodine.', 'Only the lit part made starch, which turns blue-black with iodine.',
          fig(figStarch, 'Bên trái là lá xanh có dải giấy đen che ở giữa. Bên phải là lá sau khi nhỏ iodine, dải giữa (A) màu vàng nhạt, phần còn lại (B) màu xanh tím.', 'Left: a green leaf with a black strip across it. Right: after iodine, the strip (A) is pale yellow and the rest (B) is blue-black.')),
        q('k7-alcohol', 'explain', 'Vì sao phải đun lá trong cồn (đun cách thuỷ) trước khi nhỏ iodine?', 'Why is the leaf heated in alcohol (in a water bath) before adding iodine?', [
          o('Để tẩy hết màu xanh diệp lục', 'To remove the green chlorophyll', 'Đúng. Lá hết màu xanh thì mới nhìn rõ màu của iodine.', 'Correct. Without the green, the iodine colour is easy to see.', true),
          o('Để tạo ra tinh bột trong lá', 'To make starch in the leaf', 'Con nhầm rồi. Tinh bột do quang hợp tạo ra từ trước, cồn chỉ tẩy màu xanh.', 'Starch was made earlier by photosynthesis; alcohol only removes the green.'),
          o('Để giết vi khuẩn trên mặt lá', 'To kill germs on the leaf', 'Con nhầm mục đích rồi. Đun trong cồn là để tẩy diệp lục cho dễ nhìn màu.', 'That is not the aim. It removes chlorophyll so the colour shows.')
        ], 'Cồn hoà tan diệp lục, lá trắng ra, nên màu xanh tím của tinh bột với iodine hiện rõ.', 'Alcohol dissolves the chlorophyll so the blue-black starch colour shows.'),
        q('k7-iodine', 'explain', 'Nhỏ iodine vào phần lá **không** có tinh bột thì thấy màu gì?', 'What colour do you see where the leaf has **no** starch after iodine?', [
          o('Vàng nâu, màu của iodine', 'Yellow-brown, iodine’s own colour', 'Đúng. Không có tinh bột, iodine giữ màu vàng nâu của nó.', 'Correct. With no starch, iodine stays yellow-brown.', true),
          o('Xanh tím như phần có tinh bột', 'Blue-black, like the starchy part', 'Con nhầm rồi. Màu xanh tím chỉ xuất hiện khi có tinh bột.', 'Blue-black only appears where there is starch.'),
          o('Xanh lục như lá lúc đầu', 'Green, like the fresh leaf', 'Màu xanh lục của diệp lục đã được cồn tẩy hết trước khi nhỏ iodine.', 'The green chlorophyll was removed by the alcohol already.')
        ], 'Có tinh bột thì iodine chuyển xanh tím. Không có tinh bột thì iodine vẫn màu vàng nâu.', 'Starch: blue-black. No starch: iodine stays yellow-brown.'),
        q('k7-oxygen', 'explain', 'Cành rong để dưới nắng nhả bọt khí vào ống nghiệm. Đưa que đóm còn tàn đỏ vào, que đóm bùng cháy. Khí đó là gì?', 'Pondweed in sunlight gives off gas into the tube. A glowing splint bursts into flame in it. Which gas is it?', [
          o('Oxygen', 'Oxygen', 'Đúng. Oxygen duy trì sự cháy nên làm que đóm bùng cháy.', 'Correct. Oxygen keeps things burning, so the splint relights.', true),
          o('Carbon dioxide', 'Carbon dioxide', 'Con nhầm rồi. Carbon dioxide làm que đóm tắt, và đó là khí cây lấy vào khi quang hợp.', 'CO₂ puts a splint out, and plants take it in during photosynthesis.'),
          o('Hơi nước', 'Water vapour', 'Hơi nước không làm que đóm bùng cháy. Bọt khí là oxygen do quang hợp thải ra.', 'Water vapour does not relight a splint. The bubbles are oxygen.')
        ], 'Quang hợp thải ra oxygen. Oxygen làm que đóm còn tàn đỏ bùng cháy.', 'Photosynthesis gives off oxygen, which relights a glowing splint.',
          fig(figOxygen, 'Cốc nước có cành rong, phễu úp ngược trên rong, ống nghiệm úp trên cuống phễu. Bọt khí bay lên, khí tụ ở đỉnh ống. Góc trái có Mặt Trời.', 'A beaker of water with pondweed under an upside-down funnel and a test tube on top. Bubbles rise and gas collects at the top. The Sun is in the corner.'))
      ] },
    { title: { vi: 'Phần 3 · Hô hấp tế bào (Bài 25)', en: 'Part 3 · Cellular respiration (Lesson 25)' },
      recap: [
        { vi: 'Glucose + Oxygen → Nước + Carbon dioxide + Năng lượng (ATP và nhiệt).', en: 'Glucose + oxygen → water + carbon dioxide + energy (ATP and heat).' },
        { vi: 'Hô hấp tế bào diễn ra chủ yếu ở **ti thể**, trong mọi tế bào sống, cả ngày lẫn đêm.', en: 'It happens mainly in the **mitochondria**, in every living cell, day and night.' }
      ],
      items: [
        q('k7-resp-eq', 'explain', 'Phương trình chữ nào đúng với hô hấp tế bào?', 'Which word equation is cellular respiration?', [
          o('Glucose + Oxygen → Nước + Carbon dioxide + Năng lượng', 'Glucose + oxygen → water + carbon dioxide + energy', 'Đúng. Hô hấp phân giải glucose, giải phóng năng lượng.', 'Correct. Respiration breaks down glucose and releases energy.', true),
          o('Nước + Carbon dioxide → Glucose + Oxygen', 'Water + carbon dioxide → glucose + oxygen', 'Con nhầm với quang hợp rồi. Hô hấp đi theo chiều ngược lại và giải phóng năng lượng.', 'That is photosynthesis. Respiration goes the other way and releases energy.'),
          o('Glucose + Carbon dioxide → Nước + Oxygen + Năng lượng', 'Glucose + carbon dioxide → water + oxygen + energy', 'Con đổi chỗ hai khí. Hô hấp lấy oxygen vào và thải carbon dioxide ra.', 'You swapped the gases: respiration takes in oxygen and gives out CO₂.')
        ], 'Glucose + Oxygen → Nước + Carbon dioxide + Năng lượng (ATP và nhiệt).', 'Glucose + oxygen → water + CO₂ + energy (ATP and heat).'),
        q('k7-mito', 'explain', 'Hô hấp tế bào diễn ra chủ yếu ở bào quan nào?', 'In which organelle does cellular respiration mainly happen?', [
          o('Ti thể', 'Mitochondria', 'Đúng. Ti thể là nơi tạo năng lượng cho tế bào.', 'Correct. Mitochondria release energy for the cell.', true),
          o('Lục lạp', 'Chloroplasts', 'Con nhầm với quang hợp. Lục lạp là nơi quang hợp.', 'That is where photosynthesis happens.'),
          o('Nhân tế bào', 'Nucleus', 'Nhân điều khiển hoạt động của tế bào, không phải nơi hô hấp.', 'The nucleus controls the cell; respiration is not there.')
        ], 'Hô hấp tế bào diễn ra chủ yếu ở ti thể.', 'Cellular respiration happens mainly in mitochondria.'),
        q('k7-who', 'explain', 'Câu nào đúng về hô hấp tế bào?', 'Which statement about cellular respiration is right?', [
          o('Mọi tế bào sống đều hô hấp', 'Every living cell respires', 'Đúng. Tế bào động vật và thực vật đều hô hấp, cả ngày lẫn đêm.', 'Correct. Animal and plant cells respire, day and night.', true),
          o('Chỉ động vật mới hô hấp', 'Only animals respire', 'Con nghĩ cây chỉ quang hợp là chưa đúng. Tế bào thực vật cũng hô hấp để lấy năng lượng.', 'Plants respire too; they need energy as well.'),
          o('Cây chỉ hô hấp vào ban đêm', 'Plants respire only at night', 'Ban ngày cây vẫn hô hấp, chỉ là quang hợp mạnh hơn nên ta khó thấy.', 'Plants respire in the day too; photosynthesis just hides it.')
        ], 'Mọi tế bào sống đều hô hấp liên tục để có năng lượng.', 'All living cells respire all the time for energy.'),
        q('k7-energy', 'explain', 'Năng lượng giải phóng từ hô hấp tế bào được dùng thế nào?', 'How is the energy released by respiration used?', [
          o('Cho hoạt động sống và toả nhiệt', 'For life processes and as heat', 'Đúng. Một phần tích trong ATP cho hoạt động sống, một phần toả ra thành nhiệt.', 'Correct. Some is stored in ATP for life processes, some is given off as heat.', true),
          o('Tích luỹ ngược trở lại vào glucose', 'It is stored back inside glucose molecules', 'Con nhầm với quang hợp. Quang hợp tích năng lượng vào glucose, hô hấp thì giải phóng ra.', 'That is photosynthesis. Respiration releases the energy in glucose.'),
          o('Chỉ để làm cơ thể nóng lên', 'Only to warm the body', 'Con mới nói một phần. Phần lớn năng lượng dùng cho các hoạt động sống như vận động, lớn lên.', 'That is only part; much of it powers movement and growth.')
        ], 'Năng lượng từ hô hấp dùng cho các hoạt động sống, một phần toả ra dạng nhiệt.', 'Respiration energy powers life processes; some is lost as heat.'),
        q('k7-cycle', 'explain', 'Trong sơ đồ, những chất nào đi theo mũi tên có dấu hỏi, từ hô hấp sang quang hợp?', 'In the diagram, what travels along the arrow with the question mark, from respiration to photosynthesis?', [
          o('Nước và carbon dioxide', 'Water and carbon dioxide', 'Đúng. Sản phẩm của hô hấp là nguyên liệu của quang hợp.', 'Correct. The products of respiration are the raw materials of photosynthesis.', true),
          o('Glucose và oxygen', 'Glucose and oxygen', 'Đó là các chất đi theo mũi tên trên, từ quang hợp sang hô hấp.', 'Those travel along the top arrow, from photosynthesis to respiration.'),
          o('Chỉ có năng lượng ánh sáng', 'Only light energy', 'Ánh sáng đến từ Mặt Trời, không phải do hô hấp tạo ra. Hô hấp thải ra nước và carbon dioxide.', 'Light comes from the Sun, not from respiration, which gives out water and CO₂.')
        ], 'Quang hợp tạo glucose và oxygen cho hô hấp. Hô hấp thải nước và carbon dioxide cho quang hợp.', 'Photosynthesis feeds respiration and respiration feeds photosynthesis.',
          fig(figCycle, 'Hai ô Quang hợp và Hô hấp tế bào. Mũi tên trên từ quang hợp sang hô hấp ghi Glucose + Oxygen. Mũi tên dưới từ hô hấp sang quang hợp ghi dấu hỏi.', 'Two boxes, photosynthesis and cell respiration. The top arrow to respiration says glucose + oxygen; the bottom arrow back is marked with a question mark.'))
      ] },
    { title: { vi: 'Phần 4 · Yếu tố ảnh hưởng đến hô hấp tế bào (Bài 26)', en: 'Part 4 · What affects cellular respiration (Lesson 26)' },
      recap: [
        { vi: 'Hô hấp tế bào chịu ảnh hưởng của **nhiệt độ, hàm lượng nước, nồng độ oxygen và carbon dioxide**.', en: 'Respiration depends on **temperature, water content, oxygen and carbon dioxide**.' },
        { vi: 'Bảo quản nông sản là làm hô hấp chậm lại, bằng cách để lạnh, phơi khô, hoặc giữ ở nơi nhiều carbon dioxide, ít oxygen.', en: 'Storing produce means slowing respiration: keep it cold, dry, or with more CO₂ and less oxygen.' }
      ],
      items: [
        q('k7-fridge', 'real-world', 'Vì sao rau, quả cất trong ngăn mát tủ lạnh giữ được lâu hơn?', 'Why do vegetables and fruit keep longer in the fridge?', [
          o('Nhiệt độ thấp làm hô hấp chậm lại', 'Low temperature slows respiration', 'Đúng. Hô hấp chậm thì chất hữu cơ bị phân giải ít, rau quả lâu hỏng.', 'Correct. Slower respiration uses up less food, so produce lasts.', true),
          o('Trong tủ lạnh có nhiều oxygen hơn', 'The fridge has more oxygen', 'Con nhầm rồi. Thêm oxygen chỉ làm hô hấp mạnh hơn. Tủ lạnh giữ lâu là nhờ nhiệt độ thấp.', 'More oxygen would speed respiration. It is the cold that helps.'),
          o('Lạnh làm rau quả quang hợp mạnh hơn', 'The cold boosts photosynthesis in the produce', 'Trong tủ lạnh tối và lạnh, rau quả không quang hợp mạnh hơn. Nhiệt độ thấp làm hô hấp chậm lại.', 'A dark cold fridge does not boost photosynthesis. Cold slows respiration.')
        ], 'Nhiệt độ thấp làm hô hấp tế bào chậm lại, nên rau quả tiêu hao ít chất và lâu hỏng.', 'Cold slows respiration, so produce lasts longer.'),
        q('k7-dry-seed', 'real-world', 'Vì sao phải phơi thật khô thóc trước khi cất vào kho?', 'Why must rice grain be dried well before storing?', [
          o('Ít nước thì hạt hô hấp yếu', 'Dry grain respires slowly', 'Đúng. Hạt khô hô hấp rất yếu nên ít tiêu hao chất, ít bị nóng và mốc.', 'Correct. Dry grain respires very slowly, so it stays cool and does not rot.', true),
          o('Để hạt nảy mầm nhanh hơn khi gieo', 'So it sprouts faster when sown', 'Con nhầm mục đích rồi. Khi cất kho, ta muốn hạt không nảy mầm. Hạt ẩm mới dễ nảy mầm.', 'In storage we do not want sprouting; damp grain sprouts.'),
          o('Để hạt hút thêm oxygen', 'So it takes in more oxygen', 'Phơi khô không làm hạt hút thêm oxygen. Phơi khô làm giảm nước để hô hấp chậm lại.', 'Drying does not add oxygen. It removes water to slow respiration.')
        ], 'Hàm lượng nước thấp thì hô hấp tế bào yếu, hạt giữ được lâu.', 'Low water means slow respiration, so grain keeps.'),
        q('k7-co2-store', 'real-world', 'Kho bảo quản có nồng độ carbon dioxide cao giúp nông sản giữ lâu. Vì sao?', 'Stores with high carbon dioxide keep produce longer. Why?', [
          o('Carbon dioxide cao ức chế hô hấp', 'High CO₂ holds back respiration', 'Đúng. Nồng độ carbon dioxide cao làm hô hấp bị kìm lại.', 'Correct. High CO₂ slows respiration down.', true),
          o('Carbon dioxide làm quả chín nhanh', 'CO₂ makes fruit ripen faster', 'Con nói ngược rồi. Carbon dioxide cao làm hô hấp chậm nên quả chín chậm hơn.', 'Backwards: high CO₂ slows respiration and ripening.'),
          o('Nông sản quang hợp tạo thêm chất', 'Produce makes more food by photosynthesis', 'Trong kho tối, nông sản đã thu hoạch không quang hợp tạo thêm chất được.', 'Harvested produce in a dark store cannot photosynthesise.')
        ], 'Carbon dioxide là sản phẩm của hô hấp. Nồng độ cao sẽ kìm hãm hô hấp.', 'CO₂ is a product of respiration; a lot of it slows respiration.'),
        q('k7-flood', 'what-if', 'Ruộng rau bị ngập nước nhiều ngày, rễ cây bị thối. Nguyên nhân chính là gì?', 'A vegetable field is flooded for days and the roots rot. What is the main cause?', [
          o('Đất thiếu oxygen, rễ không hô hấp được', 'Too little oxygen for the roots to respire', 'Đúng. Nước chiếm hết chỗ của không khí trong đất, rễ thiếu oxygen.', 'Correct. Water fills the air spaces, so roots lack oxygen.', true),
          o('Rễ hút quá nhiều chất dinh dưỡng trong nước', 'The roots take in too much food from the water', 'Con nhầm nguyên nhân. Rễ thối vì thiếu oxygen để hô hấp, không phải vì thừa chất.', 'The roots rot from lack of oxygen, not from too much food.'),
          o('Nước làm rễ quang hợp quá mạnh', 'Water makes the roots photosynthesise', 'Rễ ở trong đất tối, không có diệp lục nên không quang hợp.', 'Roots are in the dark and have no chlorophyll; they do not photosynthesise.')
        ], 'Rễ cũng hô hấp và cần oxygen. Đất ngập úng thiếu oxygen nên rễ chết, thối.', 'Roots respire and need oxygen; waterlogged soil has too little.'),
        q('k7-exercise', 'real-world', 'Khi con chạy nhanh, con thở nhanh và sâu hơn. Vì sao?', 'When you run fast you breathe faster and deeper. Why?', [
          o('Tế bào cơ cần thêm oxygen để hô hấp', 'Muscle cells need more oxygen to respire', 'Đúng. Cơ cần nhiều năng lượng nên hô hấp tế bào mạnh lên, cần thêm oxygen.', 'Correct. Muscles need more energy, so they respire faster and need more oxygen.', true),
          o('Cơ cần thêm khí carbon dioxide để chạy', 'Muscle cells need more carbon dioxide to run', 'Con nhầm khí rồi. Carbon dioxide là chất thải của hô hấp, cơ thể cần thải nó ra.', 'Wrong gas: CO₂ is a waste of respiration that the body must get rid of.'),
          o('Để làm mát cơ thể bằng hơi thở', 'To cool the body with breath', 'Cơ thể làm mát chủ yếu bằng mồ hôi. Thở nhanh là để lấy oxygen cho hô hấp tế bào.', 'Sweat cools you. Fast breathing brings oxygen for respiration.')
        ], 'Vận động mạnh làm tế bào cơ hô hấp mạnh, cần nhiều oxygen và thải nhiều carbon dioxide.', 'Hard exercise speeds respiration in muscles: more oxygen in, more CO₂ out.')
      ] },
    { title: { vi: 'Phần 5 · Thực hành hô hấp tế bào ở thực vật (Bài 27)', en: 'Part 5 · Practical: respiration in plants (Lesson 27)' },
      recap: [
        { vi: 'Hạt đang nảy mầm hô hấp mạnh, thải carbon dioxide (làm **nước vôi trong vẩn đục**), dùng oxygen (que đóm đang cháy bị tắt) và toả nhiệt (nhiệt kế tăng).', en: 'Sprouting seeds respire fast: they give out CO₂ (**limewater turns cloudy**), use up oxygen (a burning splint goes out) and give off heat (the thermometer rises).' }
      ],
      items: [
        q('k7-limewater', 'predict', 'Hai bình đậy kín, mỗi bình có một cốc nước vôi trong. Vài giờ sau, cốc ở bình nào bị vẩn đục?', 'Two sealed jars each hold a cup of limewater. After a few hours, which cup turns cloudy?', [
          o('Bình A, có hạt đang nảy mầm', 'Jar A, with sprouting seeds', 'Đúng. Hạt nảy mầm hô hấp, thải carbon dioxide làm nước vôi trong vẩn đục.', 'Correct. Sprouting seeds respire and give out CO₂, which clouds limewater.', true),
          o('Bình B, có hạt đã luộc chín', 'Jar B, with boiled seeds', 'Hạt luộc chín đã chết, không hô hấp nên không thải carbon dioxide.', 'Boiled seeds are dead; they do not respire or give out CO₂.'),
          o('Cả hai bình như nhau', 'Both the same', 'Con quên bình B là đối chứng. Chỉ hạt sống mới hô hấp và thải carbon dioxide.', 'B is the control. Only living seeds respire and give out CO₂.')
        ], 'Hạt sống hô hấp thải carbon dioxide. Carbon dioxide làm nước vôi trong vẩn đục.', 'Living seeds give out CO₂, which turns limewater cloudy.',
          fig(figLime, 'Hai bình thuỷ tinh đậy kín. Bình A chứa hạt đang nảy mầm, bình B chứa hạt đã luộc chín. Trong mỗi bình có một cốc nước vôi trong.', 'Two sealed glass jars: A has sprouting seeds, B has boiled seeds. Each holds a cup of limewater.')),
        q('k7-splint', 'predict', 'Mở nắp bình hạt nảy mầm đã đậy kín vài giờ, đưa que đóm đang cháy vào thì que đóm tắt. Vì sao?', 'A jar of sprouting seeds was sealed for hours. A burning splint goes out inside it. Why?', [
          o('Hạt hô hấp làm bình thiếu oxygen', 'The seeds’ respiration left too little oxygen', 'Đúng. Hạt hô hấp lấy oxygen, thải carbon dioxide, nên trong bình không đủ oxygen cho que đóm cháy.', 'Correct. The seeds took in oxygen and gave out CO₂, so there is too little oxygen for the flame.', true),
          o('Hạt thải ra rất nhiều oxygen', 'The seeds gave out lots of oxygen', 'Con nói ngược rồi. Nhiều oxygen thì que đóm cháy to hơn. Hạt hô hấp dùng oxygen.', 'Backwards: more oxygen would make it burn brighter. Seeds use oxygen up.'),
          o('Hơi nước trong bình dập tắt lửa', 'Water vapour put the flame out', 'Con đoán sai nguyên nhân. Que đóm tắt vì trong bình thiếu oxygen.', 'Not the reason. The flame dies because oxygen is missing.')
        ], 'Hô hấp lấy oxygen và thải carbon dioxide. Bình kín thiếu oxygen nên que đóm tắt.', 'Respiration uses oxygen and gives out CO₂; with too little oxygen the splint goes out.'),
        q('k7-heat', 'explain', 'Vì sao nhiệt kế ở bình A chỉ nhiệt độ cao hơn ở bình B?', 'Why does the thermometer in A read higher than in B?', [
          o('Hạt nảy mầm hô hấp mạnh, toả nhiệt', 'Sprouting seeds respire fast and give off heat', 'Đúng. Hô hấp giải phóng năng lượng, một phần toả ra dạng nhiệt.', 'Correct. Respiration releases energy, partly as heat.', true),
          o('Hạt nảy mầm quang hợp, hấp thụ nhiệt', 'Sprouting seeds photosynthesise and absorb heat', 'Hạt trong bình kín, không có lá xanh nên không quang hợp. Nhiệt là do hô hấp toả ra.', 'Seeds in a closed flask cannot photosynthesise. The heat comes from respiration.'),
          o('Hạt khô ở bình B hút hết nhiệt', 'The dry seeds in B soak up the heat', 'Hạt khô hô hấp rất yếu nên toả ít nhiệt, không phải hút nhiệt của bình kia.', 'Dry seeds barely respire, so they give off little heat; they do not soak it up.')
        ], 'Hạt nảy mầm có nhiều nước nên hô hấp mạnh, toả nhiều nhiệt. Hạt khô hô hấp rất yếu.', 'Sprouting seeds respire fast and warm up; dry seeds barely respire.',
          fig(figThermo, 'Hai bình có nhiệt kế cắm vào lớp hạt. Bình A đựng hạt đang nảy mầm, cột chất lỏng trong nhiệt kế cao hơn. Bình B đựng hạt khô, cột thấp hơn.', 'Two flasks with thermometers in the seeds. A has sprouting seeds and a higher reading; B has dry seeds and a lower one.'))
      ] }
  ];

  var written = [
    { id: 'w1', points: 1.5,
      prompt: { vi: '**Bài 1** (1,5 điểm). Con làm thí nghiệm chứng minh lá cây chỉ tạo ra tinh bột khi có ánh sáng.\na) Nêu các bước làm.\nb) Nêu kết quả và rút ra kết luận.', en: '**Problem 1** (1.5 points). You show that a leaf makes starch only when it has light.\na) Describe the steps.\nb) Give the result and the conclusion.' },
      solution: { vi: 'a) Các bước:\n• Để chậu cây vào chỗ tối khoảng 2 ngày cho lá hết tinh bột cũ.\n• Dùng băng giấy đen che kín một phần lá ở cả hai mặt.\n• Đưa chậu cây ra chỗ có nắng (hoặc dưới bóng đèn) vài giờ.\n• Ngắt lá, bỏ giấy đen, đun lá trong cồn bằng cách đun cách thuỷ để tẩy hết diệp lục, rồi rửa lá bằng nước ấm.\n• Nhỏ dung dịch iodine lên lá.\nb) Kết quả: phần lá được chiếu sáng có màu **xanh tím** (có tinh bột), phần bị che vẫn màu vàng nâu (không có tinh bột).\nKết luận: lá cây chỉ tạo ra tinh bột khi được chiếu sáng.\nTự chấm:\n• Đúng hết: a) có đủ bốn bước: che một phần lá, chiếu sáng, tẩy diệp lục bằng cồn, nhỏ iodine; và b) nêu đúng màu hai phần lá cùng kết luận.\n• Đúng một phần: thiếu một trong bốn bước chính ở a); hoặc a) đủ nhưng b) thiếu kết luận hay nói sai màu.\n• Chưa đúng: không có phần lá bị che để so sánh, hoặc nói ngược kết quả.\nAn toàn: cồn dễ cháy, chỉ đun cách thuỷ và làm cùng người lớn.',
        en: 'a) Keep the plant in the dark for about 2 days; cover part of a leaf on both sides with black paper; put the plant in sunlight (or under a lamp) for a few hours; pick the leaf, remove the paper, heat it in alcohol in a water bath to remove the chlorophyll, rinse in warm water; add iodine.\nb) The lit part turns **blue-black** (starch); the covered part stays yellow-brown (no starch). Conclusion: a leaf makes starch only in light.\nSelf-marking:\n• All right: a) covers part of the leaf, light, removing chlorophyll in alcohol and iodine; b) both colours and the conclusion.\n• Partly right: one of the four main steps missing; or a) complete but b) misses the conclusion or a colour.\n• Not yet right: no covered part to compare, or the result is backwards.\nSafety: alcohol catches fire; only heat it in a water bath, with an adult.' } },
    { id: 'w2', points: 1.5,
      prompt: { vi: '**Bài 2** (1,5 điểm).\na) Viết phương trình chữ của quá trình hô hấp tế bào.\nb) Nêu hai cách bảo quản nông sản dựa vào các yếu tố ảnh hưởng đến hô hấp tế bào, và giải thích mỗi cách.', en: '**Problem 2** (1.5 points).\na) Write the word equation for cellular respiration.\nb) Give two ways to store produce based on what affects respiration, and explain each.' },
      solution: { vi: 'a) Glucose + Oxygen → Nước + Carbon dioxide + Năng lượng (ATP và nhiệt).\nb) Con nêu hai trong các cách sau:\n• Bảo quản lạnh (rau, quả trong ngăn mát): nhiệt độ thấp làm hô hấp chậm lại.\n• Bảo quản khô (phơi khô hạt thóc, ngô, đậu): ít nước nên hạt hô hấp yếu.\n• Bảo quản trong kho có nồng độ carbon dioxide cao (hoặc túi kín, hút bớt không khí): carbon dioxide cao, oxygen thấp làm hô hấp bị kìm lại.\nNhờ hô hấp chậm, nông sản tiêu hao ít chất hữu cơ, ít nóng và lâu hỏng.\nTự chấm:\n• Đúng hết: a) đủ hai chất mỗi bên và có năng lượng; b) nêu hai cách, mỗi cách có giải thích.\n• Đúng một phần: chỉ đúng a) hoặc chỉ đúng b); hoặc b) nêu cách mà chưa giải thích.\n• Chưa đúng: cả a) và b) đều sai (ví dụ a) viết nhầm sang quang hợp hoặc thiếu năng lượng, b) không nêu được cách nào đúng).',
        en: 'a) Glucose + oxygen → water + carbon dioxide + energy (ATP and heat).\nb) Any two: cold storage (low temperature slows respiration); drying grain (little water, slow respiration); storing with high CO₂ or in sealed bags (high CO₂, low oxygen hold respiration back). Slow respiration uses up less food, so produce lasts.\nSelf-marking:\n• All right: a) two substances each side plus energy; b) two ways, each explained.\n• Partly right: only a) or only b) right; or b) gives ways without explaining.\n• Not yet right: both a) and b) are wrong (e.g. a) is the photosynthesis equation or misses energy, b) has no correct way).' } }
  ];

  KL.mockExams.register({
    id: 'khtn7-t2', course: 'khtn7', grade: 7, month: 2, minutes: 45,
    title: { vi: 'Thi thử tháng 2 · Khoa học tự nhiên 7', en: 'February practice test · Grade 7 science' },
    scope: { vi: 'Chương VII · Quang hợp (tiếp), hô hấp tế bào (Bài 23–27)', en: 'Chapter VII · Photosynthesis (continued), cellular respiration (Lessons 23–27)' },
    intro: [{ vi: 'Phần trắc nghiệm 7 điểm, tự luận 3 điểm. Tự luận con làm ra giấy, nộp xong mới xem lời giải để tự chấm.', en: 'Multiple choice 7 points, written part 3 points. Do the written part on paper and mark it after submitting.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
