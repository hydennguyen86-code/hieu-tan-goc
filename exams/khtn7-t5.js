/* Thi thử tháng 5 · KHTN 7 (Kết nối tri thức): Chương IX · Bài 38 Thực hành quan sát, mô tả sự sinh trưởng và phát triển ở
 * một số sinh vật; Chương X · Bài 39 Sinh sản vô tính ở sinh vật, Bài 40 Sinh sản hữu tính ở sinh vật, Bài 41 Một số yếu tố
 * ảnh hưởng và điều hoà, điều khiển sinh sản ở sinh vật, Bài 42 Cơ thể sinh vật là một thể thống nhất.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm). Thuật ngữ theo bài "Sinh sản ở sinh vật" của app: sinh sản vô tính,
 * hữu tính, sinh sản sinh dưỡng, nảy chồi, phân mảnh, trinh sản, giao tử, hợp tử, thụ phấn, thụ tinh, noãn, bầu nhuỵ.
 * Bảng chiều cao cây đậu là số minh hoạ (tests/exams-t3-5.test.js tính lại).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', LEAFC = '#4ade80', BLUE = '#1d4ed8';
  var LBL = { size: 18, weight: 800, fill: INK };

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
  function badge(n, x, y) { return '<circle class="badge" data-n="' + n + '" cx="' + x + '" cy="' + y + '" r="15" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + T(x, y + 7, String(n), '', { size: 18, weight: 900, fill: INK }); }

  /* ---------- hình: bảng theo dõi chiều cao cây đậu (số minh hoạ) ---------- */
  var BEAN = [[2, 3], [4, 7], [6, 12]];
  var figBean = (function () {
    var x0 = 20, y0 = 60, c0 = 120, cw = 80, rh = 56;
    var s = T(200, 32, 'Chiều cao cây đậu', 'Bean plant height', { size: 20, weight: 900, fill: BLUE });
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (c0 + cw * 3) + '" height="' + (rh * 2) + '" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/><rect x="' + x0 + '" y="' + y0 + '" width="' + (c0 + cw * 3) + '" height="' + rh + '" fill="#dcfce7" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var i = 0; i <= 2; i++) s += '<line x1="' + (x0 + c0 + cw * i) + '" y1="' + y0 + '" x2="' + (x0 + c0 + cw * i) + '" y2="' + (y0 + rh * 2) + '" stroke="' + INK + '" stroke-width="2.5"/>';
    s += T(x0 + c0 / 2, y0 + 26, 'Ngày', 'Day', LBL) + T(x0 + c0 / 2, y0 + rh + 26, 'Chiều cao', 'Height', LBL);
    BEAN.forEach(function (b, i) { s += T(x0 + c0 + cw * i + cw / 2, y0 + 34, String(b[0]), '', { size: 22, weight: 900, fill: INK }) + T(x0 + c0 + cw * i + cw / 2, y0 + rh + 34, b[1] + ' cm', '', { size: 22, weight: 900, fill: INK }); });
    return card(s, 196);
  })();

  /* ---------- hình: lá bỏng có các cây con mọc ở mép lá ---------- */
  var figKalanchoe = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="#f0fdf4"/><rect x="0" y="176" width="400" height="44" fill="#d6b98c"/>' +
    '<path d="M70,160 C70,90 200,50 330,100 C300,170 120,190 70,160 Z" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="3"/>' +
    [[110, 128], [160, 82], [220, 70], [280, 82], [318, 120], [260, 160], [190, 172], [124, 166]].map(function (p) {
      return '<path d="M' + p[0] + ',' + p[1] + ' l0,-14 M' + p[0] + ',' + (p[1] - 10) + ' q-10,-8 -14,0 M' + p[0] + ',' + (p[1] - 10) + ' q10,-8 14,0" stroke="#166534" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M' + p[0] + ',' + p[1] + ' l-4,8 M' + p[0] + ',' + p[1] + ' l4,8" stroke="#92400e" stroke-width="2"/>';
    }).join(''), 220);

  /* ---------- hình: thuỷ tức có một chồi mọc bên thân ---------- */
  var figHydra = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="#e0f2fe"/>' +
    '<path d="M180,200 C170,150 172,90 176,60 L214,60 C218,90 220,150 210,200 Z" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>' +
    [-40, -20, 0, 20, 40].map(function (d) { return '<path d="M195,60 q' + d + ',-30 ' + (d * 1.6) + ',-46" stroke="#9a3412" stroke-width="3" fill="none" stroke-linecap="round"/>'; }).join('') +
    '<path class="bud" d="M214,140 C240,136 256,120 262,100 L280,102 C276,130 252,154 216,158 Z" fill="#fed7aa" stroke="#9a3412" stroke-width="3"/>' +
    [-14, 0, 14].map(function (d) { return '<path d="M271,101 q' + d + ',-18 ' + (d * 1.4) + ',-28" stroke="#9a3412" stroke-width="2.5" fill="none" stroke-linecap="round"/>'; }).join(''), 220);

  /* ---------- hình: hoa cắt dọc, đánh số 1 nhị, 2 đầu nhuỵ, 3 bầu nhuỵ, 4 cánh hoa ---------- */
  var FLOWER = { stamen: [138, 86], stigma: [200, 62], ovary: [200, 150], petal: [266, 112] };
  var figFlower = card('<rect x="0" y="0" width="400" height="240" rx="16" fill="#fdf4ff"/>' +
    '<path d="M200,236 V176" stroke="#65a30d" stroke-width="8"/>' +
    '<path d="M196,170 C150,160 110,110 104,60 C140,80 170,120 196,160 Z M204,170 C250,160 290,110 296,60 C260,80 230,120 204,160 Z" fill="#f9a8d4" stroke="#be185d" stroke-width="2.5"/>' +
    '<ellipse class="ovary" cx="' + FLOWER.ovary[0] + '" cy="' + FLOWER.ovary[1] + '" rx="20" ry="22" fill="#86efac" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<circle cx="194" cy="146" r="4" fill="#fef9c3" stroke="' + GREEN + '"/><circle cx="206" cy="154" r="4" fill="#fef9c3" stroke="' + GREEN + '"/>' +
    '<path d="M200,128 V72" stroke="' + GREEN + '" stroke-width="6"/><ellipse cx="200" cy="66" rx="12" ry="7" fill="#22c55e" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<path d="M186,166 C176,130 160,110 148,92 M214,166 C224,130 240,110 252,92" stroke="#ca8a04" stroke-width="3" fill="none"/>' +
    '<ellipse cx="146" cy="88" rx="10" ry="6" fill="#facc15" stroke="#a16207" stroke-width="2"/><ellipse cx="254" cy="88" rx="10" ry="6" fill="#facc15" stroke="#a16207" stroke-width="2"/>' +
    badge(1, 70, 110) + '<line x1="85" y1="106" x2="' + (FLOWER.stamen[0] - 2) + '" y2="' + FLOWER.stamen[1] + '" stroke="' + INK + '" stroke-width="2"/>' +
    badge(2, 200, 24) + '<line x1="200" y1="39" x2="' + FLOWER.stigma[0] + '" y2="' + FLOWER.stigma[1] + '" stroke="' + INK + '" stroke-width="2"/>' +
    badge(3, 300, 180) + '<line x1="285" y1="176" x2="' + (FLOWER.ovary[0] + 20) + '" y2="' + FLOWER.ovary[1] + '" stroke="' + INK + '" stroke-width="2"/>' +
    badge(4, 340, 70) + '<line x1="326" y1="76" x2="' + FLOWER.petal[0] + '" y2="' + FLOWER.petal[1] + '" stroke="' + INK + '" stroke-width="2"/>', 240);
  var flowerFig = fig(figFlower, 'Hoa cắt dọc, đánh số: 1 chỉ bao phấn màu vàng ở đầu một sợi nhị; 2 chỉ đầu nhuỵ ở trên cùng; 3 chỉ phần phình to màu xanh ở gốc nhuỵ, bên trong có các hạt nhỏ; 4 chỉ cánh hoa màu hồng.', 'A flower cut in half: 1 points to a yellow anther on a stamen; 2 to the stigma at the top; 3 to the swollen green base of the pistil with small beads inside; 4 to a pink petal.');

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Quan sát sinh trưởng và phát triển (Bài 38)', en: 'Part 1 · Observing growth and development (Lesson 38)' },
      items: [
        q('k7-bean-table', 'compute', 'Bạn Mai đo chiều cao cây đậu và ghi vào bảng như hình. Từ ngày 2 đến ngày 6, cây cao thêm bao nhiêu?', 'Mai measured her bean plant and recorded it in the table. How much did it grow from day 2 to day 6?', [
          ok('9 cm', '9 cm'),
          o('12 cm', '12 cm', 'Đó là chiều cao vào ngày 6. Phần cao thêm là 12 − 3.', 'That is the height on day 6. The increase is 12 − 3.'),
          o('15 cm', '15 cm', 'Con cộng 3 + 12 rồi. Phần cao thêm là hiệu 12 − 3.', 'You added 3 + 12. The increase is the difference: 12 − 3.')
        ], 'Cây cao thêm 12 − 3 = 9 (cm) trong 4 ngày. Đo đều đặn, cách vài ngày một lần, là cách theo dõi sinh trưởng.', 'It grew 12 − 3 = 9 cm in 4 days. Measuring at regular intervals tracks growth.',
          fig(figBean, 'Bảng "Chiều cao cây đậu": ngày 2 cao 3 cm, ngày 4 cao 7 cm, ngày 6 cao 12 cm.', 'Table "Bean plant height": day 2, 3 cm; day 4, 7 cm; day 6, 12 cm.')),
        q('k7-fair-test', 'explain', 'Muốn tìm hiểu ánh sáng ảnh hưởng thế nào đến sinh trưởng của cây đậu, hai chậu thí nghiệm cần như thế nào?', 'To find out how light affects bean growth, how should the two test pots be set up?', [
          ok('Giống nhau mọi thứ, chỉ khác ánh sáng', 'The same in every way except light'),
          o('Khác nhau càng nhiều điều càng tốt', 'As different as possible', 'Nếu khác nhiều điều, con không biết cây lớn khác nhau là do ánh sáng hay do điều khác.', 'With many differences you cannot tell which one caused the result.'),
          o('Chỉ cần gieo hạt cùng một ngày', 'Just sow them on the same day', 'Cùng ngày gieo chưa đủ. Giống cây, đất, lượng nước cũng phải như nhau, chỉ ánh sáng khác.', 'Same day is not enough. Seeds, soil and water must match too; only light differs.')
        ], 'Để so sánh đúng, con chỉ thay đổi một yếu tố cần tìm hiểu và giữ nguyên các yếu tố khác.', 'A fair test changes only the factor being studied.')
      ] },
    { title: { vi: 'Phần 2 · Sinh sản vô tính (Bài 39)', en: 'Part 2 · Asexual reproduction (Lesson 39)' },
      recap: [
        { vi: '**Sinh sản vô tính**: không có sự kết hợp giao tử đực và giao tử cái; con sinh ra giống hệt mẹ. Ở thực vật có sinh sản sinh dưỡng (từ rễ, thân, lá), giâm, chiết, ghép, nuôi cấy mô. Ở động vật có nảy chồi, phân mảnh, trinh sản.', en: '**Asexual reproduction**: no joining of male and female gametes; offspring are identical to the parent. Plants: vegetative reproduction, cuttings, layering, grafting, tissue culture. Animals: budding, fragmentation, parthenogenesis.' }
      ],
      items: [
        q('k7-asexual', 'explain', 'Đặc điểm nào là của sinh sản vô tính?', 'Which is a feature of asexual reproduction?', [
          ok('Không có kết hợp giao tử đực và cái', 'No joining of male and female gametes'),
          o('Giao tử đực kết hợp với giao tử cái', 'A male gamete joins a female gamete', 'Đó là sinh sản hữu tính. Sinh sản vô tính không có sự kết hợp giao tử.', 'That is sexual reproduction. Asexual reproduction has no joining of gametes.'),
          o('Chỉ xảy ra ở thực vật, không có ở động vật', 'Only in plants, never in animals', 'Động vật cũng sinh sản vô tính, như thuỷ tức nảy chồi hay sao biển phân mảnh.', 'Animals do it too: hydra bud, starfish fragment.')
        ], 'Trong sinh sản vô tính, con tạo ra từ một phần cơ thể mẹ, không qua kết hợp giao tử, nên giống hệt mẹ.', 'Offspring come from part of one parent with no gametes joining, so they are identical.'),
        q('k7-kalanchoe', 'explain', 'Lá bỏng rụng xuống đất ẩm, các cây con mọc ra từ mép lá như hình. Đây là hình thức sinh sản nào?', 'A kalanchoe leaf falls on damp soil and plantlets grow from its edge. What kind of reproduction is this?', [
          ok('Sinh sản sinh dưỡng', 'Vegetative reproduction'),
          o('Sinh sản hữu tính', 'Sexual reproduction', 'Không có hoa, không có thụ phấn, thụ tinh. Cây mới mọc từ lá là sinh sản vô tính.', 'No flowers, no pollination or fertilisation. A new plant from a leaf is asexual.'),
          o('Sinh sản bằng hạt', 'Reproduction by seeds', 'Không có hạt nào cả. Cây con mọc trực tiếp từ mép lá.', 'There are no seeds. The plantlets grow straight from the leaf edge.')
        ], 'Cây mới mọc từ rễ, thân hoặc lá của cây mẹ là sinh sản sinh dưỡng, một kiểu sinh sản vô tính.', 'A new plant from a root, stem or leaf is vegetative reproduction, a kind of asexual reproduction.',
          fig(figKalanchoe, 'Một chiếc lá bỏng nằm trên đất; dọc mép lá có nhiều cây con nhỏ, mỗi cây có hai lá non và rễ nhỏ.', 'A kalanchoe leaf on soil; many tiny plantlets with two leaves and small roots grow along its edge.')),
        q('k7-hydra', 'explain', 'Trên thân thuỷ tức mọc ra một chồi như hình, chồi lớn dần rồi tách ra thành con mới. Đây là hình thức nào?', 'A bud grows on a hydra’s body, gets bigger and breaks off as a new animal. What is this?', [
          ok('Nảy chồi', 'Budding'),
          o('Phân mảnh', 'Fragmentation', 'Phân mảnh là cơ thể đứt thành mảnh, mỗi mảnh thành con mới, như sao biển.', 'Fragmentation is a body breaking into pieces that each regrow, as in starfish.'),
          o('Trinh sản', 'Parthenogenesis', 'Trinh sản là trứng không thụ tinh phát triển thành con, như ong đực.', 'Parthenogenesis is an unfertilised egg developing, as in male bees.')
        ], 'Thuỷ tức sinh sản vô tính bằng nảy chồi.', 'Hydra reproduce asexually by budding.',
          fig(figHydra, 'Con thuỷ tức hình ống, đầu có các tua. Bên thân có một chồi nhỏ cũng có tua đang mọc ra.', 'A tube-shaped hydra with tentacles; a small bud with its own tentacles grows from its side.')),
        q('k7-starfish', 'explain', 'Sao biển bị đứt thành nhiều mảnh, mỗi mảnh mọc lại đủ phần thành một con mới. Đây là hình thức nào?', 'A starfish breaks into pieces and each piece regrows into a new starfish. What is this?', [
          ok('Phân mảnh', 'Fragmentation'),
          o('Nảy chồi', 'Budding', 'Nảy chồi là mọc ra một chồi rồi tách ra, như thuỷ tức. Ở sao biển, cơ thể đứt thành mảnh.', 'Budding is growing a bud that breaks off, like hydra. Here the body breaks apart.'),
          o('Sinh sản hữu tính', 'Sexual reproduction', 'Không có giao tử kết hợp, mỗi mảnh tự mọc thành con, nên đây là sinh sản vô tính.', 'No gametes join; each piece regrows: asexual.')
        ], 'Sao biển có thể sinh sản vô tính bằng phân mảnh.', 'Starfish can reproduce asexually by fragmentation.'),
        q('k7-drone', 'explain', 'Ở ong mật, trứng không được thụ tinh vẫn nở thành ong đực. Đây là hình thức nào?', 'In honeybees, unfertilised eggs still hatch into male bees. What is this?', [
          ok('Trinh sản', 'Parthenogenesis'),
          o('Sinh sản hữu tính', 'Sexual reproduction', 'Trứng không được thụ tinh, không có giao tử đực kết hợp, nên đây là sinh sản vô tính.', 'The egg is not fertilised, so no gametes join: asexual.'),
          o('Phân mảnh', 'Fragmentation', 'Phân mảnh là cơ thể đứt thành mảnh. Ở đây con mới nở từ trứng không thụ tinh.', 'Fragmentation is a body breaking up. Here a new bee hatches from an unfertilised egg.')
        ], 'Trứng không thụ tinh phát triển thành cơ thể mới, đó là trinh sản.', 'An unfertilised egg developing into a new animal: parthenogenesis.'),
        q('k7-cassava', 'real-world', 'Người trồng sắn (khoai mì) thường nhân giống bằng cách nào?', 'How do farmers usually propagate cassava?', [
          ok('Giâm đoạn thân có mắt xuống đất', 'Planting stem pieces with buds'),
          o('Gieo hạt sắn', 'Sowing cassava seeds', 'Sắn rất ít khi trồng bằng hạt. Giâm đoạn thân nhanh, cây giống hệt mẹ.', 'Cassava is rarely grown from seed. Stem cuttings are quick and true to type.'),
          o('Thụ phấn nhân tạo cho hoa sắn', 'Hand-pollinating cassava flowers', 'Thụ phấn tạo ra hạt (hữu tính). Người trồng sắn chỉ cần giâm đoạn thân.', 'Pollination makes seeds (sexual). Farmers simply plant stem cuttings.')
        ], 'Khi giâm cành, người ta cắm đoạn thân có mắt, chồi xuống đất ẩm để nó ra rễ thành cây mới.', 'A stem piece with buds in damp soil roots and grows into a new plant.'),
        q('k7-keep-variety', 'real-world', 'Vườn có cây cam rất ngọt. Muốn có thêm nhiều cây giữ đúng giống cam ngọt ấy, nên làm thế nào?', 'A garden has a very sweet orange tree. How can you get more trees exactly like it?', [
          ok('Chiết cành hoặc ghép', 'Layering or grafting'),
          o('Gieo hạt của quả cam ngọt', 'Sowing seeds from the sweet oranges', 'Hạt có được nhờ thụ phấn, thụ tinh; cây con mang đặc điểm của cả bố và mẹ, có thể không ngọt bằng.', 'Seeds come from pollination; seedlings mix both parents and may be less sweet.'),
          o('Thụ phấn nhân tạo cho hoa cam', 'Hand-pollinating the orange flowers', 'Thụ phấn giúp đậu quả nhưng không tạo ra cây mới giữ đúng giống.', 'Pollination helps fruit set but does not make new true-to-type trees.')
        ], 'Chiết, ghép là sinh sản vô tính nên cây con giữ nguyên đặc điểm tốt của cây mẹ.', 'Layering and grafting are asexual, so the new trees keep the parent’s qualities.')
      ] },
    { title: { vi: 'Phần 3 · Sinh sản hữu tính (Bài 40)', en: 'Part 3 · Sexual reproduction (Lesson 40)' },
      recap: [
        { vi: '**Sinh sản hữu tính**: giao tử đực kết hợp giao tử cái tạo **hợp tử**; con mang đặc điểm của cả bố và mẹ. Ở cây có hoa: **thụ phấn** (hạt phấn tới đầu nhuỵ) → **thụ tinh** → noãn thành hạt, bầu nhuỵ thành quả.', en: '**Sexual reproduction**: male and female gametes join to form a **zygote**; offspring share traits of both parents. In flowering plants: **pollination** → **fertilisation** → ovules become seeds, the ovary becomes the fruit.' }
      ],
      items: [
        q('k7-flower-3', 'explain', 'Trong hình hoa cắt dọc, số 3 chỉ bộ phận nào?', 'In the cut flower, what does number 3 point to?', [
          ok('Bầu nhuỵ', 'The ovary'),
          o('Nhị', 'A stamen', 'Nhị có bao phấn chứa hạt phấn (số 1). Số 3 là phần phình to ở gốc nhuỵ.', 'The stamen with its pollen sac is number 1. Number 3 is the swollen base of the pistil.'),
          o('Đầu nhuỵ', 'The stigma', 'Đầu nhuỵ ở trên cùng (số 2), nơi hạt phấn rơi vào. Số 3 ở gốc nhuỵ.', 'The stigma is at the top (number 2). Number 3 is at the base.')
        ], 'Bầu nhuỵ ở gốc nhuỵ, chứa noãn. Sau thụ tinh, bầu nhuỵ phát triển thành quả.', 'The ovary at the base of the pistil holds ovules; it becomes the fruit.', flowerFig),
        q('k7-ovule', 'explain', 'Sau khi thụ tinh, noãn phát triển thành gì?', 'After fertilisation, what does an ovule become?', [
          ok('Hạt', 'A seed'),
          o('Quả', 'A fruit', 'Quả do bầu nhuỵ phát triển thành. Noãn nằm trong bầu nhuỵ và thành hạt.', 'The fruit comes from the ovary. The ovules inside become seeds.'),
          o('Hoa mới', 'A new flower', 'Noãn không thành hoa. Sau thụ tinh, noãn thành hạt chứa phôi.', 'Ovules do not become flowers. After fertilisation they become seeds with embryos.')
        ], 'Nhớ cặp đôi: noãn thành hạt, bầu nhuỵ thành quả.', 'Ovule → seed; ovary → fruit.'),
        q('k7-fruit', 'explain', 'Quả cà chua phát triển từ bộ phận nào của hoa?', 'Which part of the flower does a tomato fruit grow from?', [
          ok('Bầu nhuỵ', 'The ovary'),
          o('Noãn trong bầu', 'The ovules', 'Noãn thành hạt (các hạt trong quả cà chua). Phần thịt quả là bầu nhuỵ phát triển thành.', 'Ovules become the seeds. The fruit flesh grows from the ovary.'),
          o('Nhị hoa', 'The stamens', 'Nhị tạo hạt phấn, sau khi thụ phấn thì héo đi, không thành quả.', 'Stamens make pollen and wither; they do not become fruit.')
        ], 'Bầu nhuỵ thành quả; noãn bên trong thành hạt.', 'The ovary becomes the fruit; the ovules inside become seeds.'),
        q('k7-pollination', 'explain', 'Thụ phấn là gì?', 'What is pollination?', [
          ok('Hạt phấn tiếp xúc với đầu nhuỵ', 'Pollen landing on the stigma'),
          o('Giao tử đực kết hợp với giao tử cái', 'A male gamete joining a female gamete', 'Đó là thụ tinh, xảy ra sau thụ phấn, trong noãn.', 'That is fertilisation, which comes after, inside the ovule.'),
          o('Noãn phát triển thành hạt', 'An ovule turning into a seed', 'Đó là bước sau thụ tinh. Thụ phấn là hạt phấn tới đầu nhuỵ.', 'That comes after fertilisation. Pollination is pollen reaching the stigma.')
        ], 'Thụ phấn (hạt phấn tới đầu nhuỵ) → thụ tinh (giao tử kết hợp) → hình thành quả và hạt.', 'Pollination → fertilisation → fruit and seeds.'),
        q('k7-bisexual', 'explain', 'Hoa lưỡng tính là hoa như thế nào?', 'What is a bisexual flower?', [
          ok('Có cả nhị và nhuỵ', 'It has both stamens and a pistil'),
          o('Chỉ có nhị hoặc chỉ có nhuỵ', 'It has only stamens or only a pistil', 'Đó là hoa đơn tính, như hoa bí, hoa mướp.', 'That is a unisexual flower, like pumpkin or luffa.'),
          o('Có hai màu cánh hoa', 'Its petals have two colours', '"Lưỡng tính" nói về cơ quan sinh sản (nhị, nhuỵ), không nói về màu cánh hoa.', '"Bisexual" is about stamens and pistil, not petal colour.')
        ], 'Hoa lưỡng tính có cả nhị và nhuỵ (hoa hồng, hoa bưởi); hoa đơn tính chỉ có nhị hoặc nhuỵ.', 'Bisexual flowers have both; unisexual flowers have only one.'),
        q('k7-internal', 'explain', 'Loài nào dưới đây thụ tinh trong?', 'Which of these has internal fertilisation?', [
          ok('Gà', 'Chicken'),
          o('Cá chép', 'Carp', 'Cá chép đẻ trứng vào nước, tinh trùng gặp trứng ngoài cơ thể, đó là thụ tinh ngoài.', 'Carp lay eggs in water and sperm meet them outside: external.'),
          o('Ếch', 'Frog', 'Ếch cũng thụ tinh ngoài, trong nước.', 'Frogs also fertilise externally, in water.')
        ], 'Gà, thỏ thụ tinh trong cơ thể con cái; cá chép, ếch thụ tinh ngoài, trong nước.', 'Chickens and rabbits fertilise internally; carp and frogs externally.'),
        q('k7-sexual-adv', 'explain', 'Con sinh ra từ sinh sản hữu tính có đặc điểm gì?', 'What is true of offspring from sexual reproduction?', [
          ok('Mang đặc điểm của cả bố và mẹ', 'They have traits of both parents'),
          o('Giống hệt mẹ', 'They are identical to the mother', 'Giống hệt mẹ là con của sinh sản vô tính. Hữu tính thì con nhận đặc điểm từ cả bố và mẹ.', 'Identical offspring come from asexual reproduction.'),
          o('Chỉ giống bố', 'They are like the father only', 'Hợp tử có giao tử của cả bố và mẹ, nên con mang đặc điểm của cả hai.', 'The zygote has gametes from both, so offspring take after both.')
        ], 'Hữu tính tạo ra con đa dạng, mang đặc điểm của cả bố và mẹ; nhờ đó người ta lai tạo giống mới.', 'Sexual reproduction makes varied offspring with traits of both parents, useful for breeding new varieties.')
      ] },
    { title: { vi: 'Phần 4 · Điều khiển sinh sản (Bài 41) và cơ thể là một thể thống nhất (Bài 42)', en: 'Part 4 · Controlling reproduction (Lesson 41) and the organism as a whole (Lesson 42)' },
      items: [
        q('k7-dragonfruit', 'real-world', 'Người trồng thanh long thắp đèn cho vườn vào ban đêm mùa đông để cây ra hoa trái vụ. Họ đã điều chỉnh yếu tố nào?', 'Dragon fruit growers light their gardens at night in winter so the plants flower out of season. Which factor are they changing?', [
          ok('Ánh sáng', 'Light'),
          o('Nhiệt độ, vì đèn sưởi ấm cây', 'Temperature, as the lamps warm the plants', 'Đèn chiếu sáng làm ngày dài hơn; tác động chính là ánh sáng, không phải sưởi ấm.', 'The lamps make the day longer; the main effect is light, not warmth.'),
          o('Lượng nước tưới', 'The amount of water', 'Thắp đèn không thay đổi lượng nước. Yếu tố được điều chỉnh là ánh sáng.', 'Lamps do not change the water. They change light.')
        ], 'Ánh sáng là yếu tố bên ngoài ảnh hưởng đến sinh sản; con người điều chỉnh nó để cây ra hoa theo ý muốn.', 'Light affects reproduction; people adjust it to make plants flower when they want.'),
        q('k7-carp', 'predict', 'Cá chép chỉ đẻ trứng khi nhiệt độ nước trên 15 °C. Mùa xuân, nước ao 20 °C. Cá chép trong ao có thể đẻ trứng không?', 'Carp only spawn when the water is above 15 °C. In spring the pond is 20 °C. Can the carp spawn?', [
          ok('Có thể, vì nước đã trên 15 °C', 'Yes, the water is above 15 °C'),
          o('Không, cá chỉ đẻ khi nước rất lạnh', 'No, carp only spawn in very cold water', 'Ngược lại, nước dưới 15 °C thì cá chưa đẻ. Nước 20 °C đã đủ ấm rồi.', 'The opposite: below 15 °C they do not spawn. 20 °C is warm enough.'),
          o('Không, vì nhiệt độ không ảnh hưởng đến việc cá đẻ', 'No, temperature does not affect spawning', 'Nhiệt độ ảnh hưởng rõ đến sinh sản của cá chép, nước phải trên 15 °C.', 'Temperature clearly matters: it must be above 15 °C.')
        ], 'Nhiệt độ ảnh hưởng đến sinh sản; người nuôi dựa vào đó để cho cá đẻ đúng lúc.', 'Temperature affects reproduction; farmers use this to time spawning.'),
        q('k7-spray', 'real-world', 'Vì sao không nên phun thuốc trừ sâu lúc cây ăn quả đang ra hoa rộ?', 'Why should fruit trees not be sprayed with insecticide while in full flower?', [
          ok('Để không giết ong, bướm thụ phấn', 'To avoid killing the bees that pollinate'),
          o('Để hoa không bị đổi màu', 'So the flowers keep their colour', 'Lí do chính không phải màu hoa. Thuốc giết côn trùng thụ phấn, hoa ít được thụ phấn, ít quả.', 'Colour is not the reason. Spray kills pollinators, so fewer flowers set fruit.'),
          o('Vì lúc ra hoa cây không có sâu', 'Because there are no pests at flowering', 'Lúc ra hoa vẫn có thể có sâu. Không phun để bảo vệ ong, bướm đang thụ phấn.', 'There may still be pests. The point is to protect the pollinators.')
        ], 'Ong, bướm giúp thụ phấn; bảo vệ chúng thì cây đậu nhiều quả hơn.', 'Bees and butterflies pollinate; protecting them gives more fruit.'),
        q('k7-hand-pollinate', 'real-world', 'Người trồng bí, ngô thường thụ phấn bổ sung bằng tay để làm gì?', 'Squash and maize growers often add pollen by hand. Why?', [
          ok('Tăng số hoa được thụ phấn, được nhiều quả, hạt', 'More flowers pollinated, more fruit and seeds'),
          o('Để quả không có hạt', 'To make seedless fruit', 'Thụ phấn bổ sung giúp nhiều hoa đậu quả, hạt hơn. Nó không làm quả mất hạt.', 'Extra pollen helps more flowers set fruit and seeds. It does not make fruit seedless.'),
          o('Để cây không cần tưới nước', 'So the plants need no water', 'Thụ phấn không thay thế được nước. Cây vẫn cần tưới.', 'Pollination does not replace water.')
        ], 'Thụ phấn nhân tạo giúp nhiều hoa được thụ phấn, tăng năng suất quả và hạt.', 'Hand pollination raises fruit and seed yield.'),
        q('k7-run', 'explain', 'Khi con chạy nhanh, tim đập nhanh, thở nhanh, ra nhiều mồ hôi. Điều này cho thấy gì?', 'When you run fast, your heart beats faster, you breathe faster and you sweat. What does this show?', [
          ok('Các cơ quan phối hợp cùng hoạt động', 'The organs work together'),
          o('Chỉ có cơ chân làm việc', 'Only the leg muscles are working', 'Cơ chân cần thêm oxygen và chất dinh dưỡng, nên tim, phổi, da cùng làm việc mạnh hơn.', 'Leg muscles need more oxygen and food, so heart, lungs and skin all work harder.'),
          o('Mỗi cơ quan hoạt động riêng, không liên quan', 'Each organ works on its own', 'Tim, phổi, da cùng thay đổi một lúc là vì chúng phối hợp với nhau dưới sự điều khiển của thần kinh.', 'They change together because they are coordinated by the nervous system.')
        ], 'Cơ thể là một thể thống nhất, các cơ quan luôn liên hệ và phối hợp với nhau.', 'The body is a unified whole: organs are linked and coordinated.'),
        q('k7-drought', 'predict', 'Cây ăn quả bị thiếu nước kéo dài nhiều tuần. Điều gì có thể xảy ra?', 'A fruit tree goes short of water for several weeks. What may happen?', [
          ok('Cây chậm lớn, ít hoa, ít quả', 'Slow growth, fewer flowers and fruit'),
          o('Chỉ lá héo, hoa và quả không ảnh hưởng', 'Only the leaves wilt; flowers and fruit are fine', 'Thiếu nước làm quang hợp giảm, cây thiếu chất hữu cơ, ảnh hưởng cả sinh trưởng và sinh sản.', 'Less water means less photosynthesis, which affects growth and reproduction too.'),
          o('Cây ra nhiều hoa hơn bình thường', 'More flowers than usual', 'Cây thiếu nước yếu đi, thường ít hoa, ít quả chứ không nhiều hơn.', 'A thirsty tree weakens and usually flowers less, not more.')
        ], 'Trao đổi chất, sinh trưởng và sinh sản liên quan chặt với nhau, nên thiếu nước làm cả cơ thể bị ảnh hưởng.', 'Metabolism, growth and reproduction are linked: lack of water affects the whole plant.')
      ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    'b7-growth': 'k7-bean-table k7-fair-test',
    'b7-reproduction': 'k7-asexual k7-kalanchoe k7-hydra k7-starfish k7-drone k7-cassava k7-keep-variety k7-flower-3 k7-ovule k7-fruit k7-pollination k7-bisexual k7-internal k7-sexual-adv k7-dragonfruit k7-carp k7-spray k7-hand-pollinate'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('khtn7-t5: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  var written = [
    { id: 'w1', points: 1.5,
      prompt: { vi: '**Bài 1** (1,5 điểm).\na) So sánh sinh sản vô tính và sinh sản hữu tính theo hai ý: có hay không có sự kết hợp giao tử; con sinh ra giống mẹ hay mang đặc điểm của cả bố và mẹ. Mỗi loại cho một ví dụ.\nb) Vì sao nhà vườn thường nhân giống cây ăn quả bằng chiết cành hoặc ghép, mà không gieo hạt?', en: '**Problem 1** (1.5 points).\na) Compare asexual and sexual reproduction: do gametes join; are offspring like the mother or a mix of both parents? Give one example of each.\nb) Why do growers propagate fruit trees by layering or grafting rather than from seed?' },
      solution: { vi: 'a) **Vô tính**: không có kết hợp giao tử đực và cái; con giống hệt mẹ (ví dụ: giâm cành sắn, thuỷ tức nảy chồi).\n**Hữu tính**: giao tử đực kết hợp giao tử cái tạo hợp tử; con mang đặc điểm của cả bố và mẹ (ví dụ: gieo hạt lúa, gà con nở từ trứng đã thụ tinh).\nb) Chiết, ghép là sinh sản vô tính nên cây con **giữ nguyên đặc điểm tốt** của cây mẹ (quả ngon, ngọt); cây chiết, ghép còn **ra quả sớm hơn** cây gieo hạt. Cây gieo từ hạt mang đặc điểm của cả bố và mẹ, có thể kém hơn cây mẹ.\nTự chấm:\n• Đúng hết: a) đủ hai ý so sánh và hai ví dụ đúng; b) nêu được giữ nguyên đặc điểm tốt của cây mẹ.\n• Đúng một phần: a) đúng nhưng b) chỉ nói "nhanh hơn"; hoặc b) đúng nhưng a) thiếu một ý hay một ví dụ.\n• Chưa đúng: nhầm vô tính với hữu tính, hoặc cho rằng cây gieo từ hạt luôn giống hệt mẹ.',
        en: 'a) **Asexual**: no gametes join; offspring identical to the parent (cassava cuttings, hydra budding). **Sexual**: male and female gametes form a zygote; offspring take after both parents (sowing rice, a chick from a fertilised egg).\nb) Layering and grafting are asexual, so new trees **keep the parent’s good traits**, and they **fruit sooner**. Seedlings mix both parents and may be worse.\nSelf-marking:\n• All right: both comparisons with two correct examples; b) keeps the parent’s traits.\n• Partly right: a) right but b) only "faster"; or b) right but a point or example missing in a).\n• Not yet right: asexual and sexual mixed up, or seedlings said to be identical to the parent.' } },
    { id: 'w2', points: 1.5,
      prompt: { vi: '**Bài 2** (1,5 điểm).\na) Sắp xếp các giai đoạn sau theo đúng thứ tự trong sinh sản hữu tính ở cây có hoa: thụ tinh; hình thành quả và hạt; thụ phấn; tạo giao tử.\nb) Sau thụ tinh, bộ phận nào của hoa thành quả, bộ phận nào thành hạt?\nc) Một quả cà chua có 40 hạt. Trong bầu nhuỵ của hoa ấy, ít nhất bao nhiêu noãn đã được thụ tinh? Vì sao?', en: '**Problem 2** (1.5 points).\na) Put these stages of sexual reproduction in flowering plants in order: fertilisation; fruit and seed formation; pollination; gamete formation.\nb) After fertilisation, which part becomes the fruit and which the seeds?\nc) A tomato has 40 seeds. At least how many ovules were fertilised? Why?' },
      solution: { vi: 'a) **Tạo giao tử → thụ phấn → thụ tinh → hình thành quả và hạt.**\nb) **Bầu nhuỵ** phát triển thành quả; **noãn** đã thụ tinh phát triển thành hạt.\nc) Mỗi hạt do một noãn đã được thụ tinh tạo thành, nên có ít nhất **40 noãn** được thụ tinh.\nTự chấm:\n• Đúng hết: a) đúng thứ tự; b) bầu nhuỵ thành quả, noãn thành hạt; c) 40 noãn có giải thích.\n• Đúng một phần: đúng hai trong ba ý (ví dụ đổi chỗ thụ phấn với thụ tinh, hoặc c) chỉ ghi số không giải thích).\n• Chưa đúng: đúng một ý trở xuống, hoặc nhầm noãn thành quả, bầu nhuỵ thành hạt.',
        en: 'a) **Gamete formation → pollination → fertilisation → fruit and seeds.**\nb) The **ovary** becomes the fruit; fertilised **ovules** become seeds.\nc) Each seed comes from one fertilised ovule, so at least **40 ovules**.\nSelf-marking:\n• All right: correct order; ovary → fruit, ovule → seed; 40 with a reason.\n• Partly right: two of the three (e.g. pollination and fertilisation swapped, or 40 with no reason).\n• Not yet right: one or none right, or ovule and ovary swapped.' } }
  ];

  KL.mockExams.register({
    id: 'khtn7-t5', course: 'khtn7', grade: 7, month: 5, minutes: 45,
    title: { vi: 'Thi thử tháng 5 · Khoa học tự nhiên 7', en: 'May practice test · Grade 7 science' },
    scope: { vi: 'Chương IX (Bài 38); Chương X · Sinh sản ở sinh vật (Bài 39–42)', en: 'Chapter IX (Lesson 38); Chapter X · Reproduction (39–42)' },
    intro: [{ vi: 'Mỗi phần có mục **Ôn nhanh**, con mở ra xem nếu cần. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải để tự chấm.', en: 'Each part has a **Quick recap** you can open. Do the written problems on paper and mark them after submitting.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
