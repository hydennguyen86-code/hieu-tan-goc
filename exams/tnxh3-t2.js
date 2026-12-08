/* Thi thử tháng 2 · Tự nhiên và Xã hội 3 (Kết nối tri thức): Bài 16 Sử dụng hợp lí thực vật và động vật,
 * Bài 17 Ôn tập chủ đề Thực vật và động vật, Chủ đề 5 · Bài 18 Cơ quan tiêu hoá, Bài 19 Chăm sóc và bảo vệ cơ quan tiêu hoá.
 * Câu viết riêng cho đề. Mỗi phương án sai là một hiểu nhầm hay gặp; phản hồi gọi đúng hiểu nhầm đó.
 * Sơ đồ cơ quan tiêu hoá đánh số 1–6 theo đường đi của thức ăn (tests/exams-t2.test.js kiểm số và vị trí).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', LEAFC = '#4ade80', STEM = '#4d7c0f', SOIL = '#a9784a', WOOD = '#92400e';
  var LBL = { size: 26, weight: 900, fill: INK };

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

  /* ---------- hình: thực vật, động vật ---------- */
  var LEAF = 'M0,0 C-20,-22 -52,-24 -72,-8 C-54,12 -20,14 0,0 Z';
  function leaf(x, y, side, s) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (side * -18) + ') scale(' + (-side * s) + ' ' + s + ')"><path d="' + LEAF + '" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="' + (3 / s).toFixed(1) + '" stroke-linejoin="round"/></g>';
  }
  function ground(y) { return '<rect x="0" y="' + y + '" width="400" height="' + (224 - y) + '" fill="' + SOIL + '"/><line x1="0" y1="' + y + '" x2="400" y2="' + y + '" stroke="#4d7c0f" stroke-width="4"/>'; }

  /** Cây gỗ to (thân nâu, tán lá) -> mũi tên -> cái bàn gỗ có vân gỗ. */
  var figTreeTable = (function () {
    var s = ground(196);
    s += '<rect x="76" y="92" width="30" height="106" fill="' + WOOD + '" stroke="#78350f" stroke-width="3"/>';
    s += '<circle cx="64" cy="76" r="38" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="3"/><circle cx="118" cy="76" r="38" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="3"/><circle cx="91" cy="44" r="38" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="3"/>';
    s += arrow(170, 130, 226, 130, '#64748b', 6);
    s += '<rect x="244" y="118" width="136" height="18" rx="3" fill="#d97706" stroke="#78350f" stroke-width="3"/>';
    s += '<rect x="256" y="136" width="12" height="60" fill="#d97706" stroke="#78350f" stroke-width="3"/><rect x="356" y="136" width="12" height="60" fill="#d97706" stroke="#78350f" stroke-width="3"/>';
    s += '<path d="M252,124 q30,-4 60,0 t60,0 M262,131 q40,-3 100,0" stroke="#78350f" stroke-width="1.5" fill="none"/>';
    return card(s, 224);
  })();

  /** Chiếc áo len: thân áo, hai tay, gấu và cổ tay có đường bo, mặt áo có các mũi đan chữ V. */
  var figSweater = (function () {
    var s = '<path d="M150,40 L120,48 L70,120 L96,138 L132,96 L132,196 L268,196 L268,96 L304,138 L330,120 L280,48 L250,40 Q200,70 150,40 Z" fill="#f87171" stroke="#991b1b" stroke-width="4" stroke-linejoin="round"/>';
    s += '<path d="M150,40 Q200,76 250,40" stroke="#991b1b" stroke-width="6" fill="none"/>';
    s += '<path d="M132,180 H268 M70,120 L96,138 M330,120 L304,138" stroke="#991b1b" stroke-width="8" fill="none"/>';
    for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++) {
      var x = 150 + c * 20, y = 96 + r * 20;
      s += '<path d="M' + x + ',' + y + ' l5,8 l5,-8" stroke="#fecaca" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    }
    return card(s, 220);
  })();

  /** Cây nhỏ trong đất, mũi tên đỏ chỉ vào một chiếc lá. */
  var figLeafArrow = (function () {
    var s = ground(170) + '<line x1="170" y1="170" x2="170" y2="60" stroke="' + STEM + '" stroke-width="8" stroke-linecap="round"/>';
    s += leaf(170, 60, -1, 0.8) + leaf(170, 60, 1, 0.8) + leaf(170, 112, -1, 0.75) + leaf(170, 112, 1, 0.75);
    s += '<path d="M170,170 q-10,24 -26,40 M170,170 q4,26 0,44 M170,170 q12,22 26,38" stroke="#92400e" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s += arrow(320, 70, 238, 96, RED, 6) + T(344, 76, '?', '', { size: 34, weight: 900, fill: RED });
    return card(s, 224);
  })();

  /** Con rắn trườn trên mặt đất: thân uốn lượn, không có chân. */
  var figSnake = (function () {
    var s = '<rect x="0" y="168" width="400" height="56" fill="#bbf7d0"/>';
    s += '<path d="M40,150 C80,100 120,100 150,140 C180,180 220,180 250,140 C276,104 310,104 330,126" stroke="#65a30d" stroke-width="22" fill="none" stroke-linecap="round"/>';
    s += '<path d="M40,150 C80,100 120,100 150,140 C180,180 220,180 250,140 C276,104 310,104 330,126" stroke="#365314" stroke-width="3" stroke-dasharray="2 14" fill="none"/>';
    s += '<ellipse cx="342" cy="132" rx="22" ry="15" fill="#65a30d" stroke="#365314" stroke-width="3"/><circle cx="348" cy="126" r="4" fill="' + INK + '"/>';
    s += '<path d="M364,136 l16,2 l6,-5 M380,138 l6,5" stroke="' + RED + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    return card(s, 224);
  })();

  /* ---------- hình: cơ quan tiêu hoá ---------- */
  /** Sơ đồ người: 1 miệng, 2 thực quản, 3 dạ dày, 4 ruột non, 5 ruột già, 6 hậu môn. Tâm mỗi bộ phận ở ORGANS. */
  var ORGANS = { mouth: [200, 66], gullet: [207, 104], stomach: [238, 150], small: [204, 236], large: [148, 236], anus: [204, 306] };
  function body() {
    var s = '<path d="M186,80 h28 v14 q70,4 82,24 l-6,196 h-180 l-6,-196 q12,-20 82,-24 Z" fill="#fde7d4" stroke="#c2410c" stroke-width="2.5"/>';
    s += '<circle cx="200" cy="48" r="34" fill="#fde7d4" stroke="#c2410c" stroke-width="2.5"/>';
    s += '<path d="M186,62 q14,12 28,0" stroke="' + RED + '" stroke-width="5" fill="#fca5a5" stroke-linecap="round"/>';   // miệng
    s += '<path d="M200,70 C200,96 210,112 214,128" stroke="#f97316" stroke-width="9" fill="none" stroke-linecap="round"/>';   // thực quản
    s += '<ellipse cx="240" cy="150" rx="32" ry="22" transform="rotate(-24 240 150)" fill="#fb923c" stroke="#9a3412" stroke-width="3"/>';   // dạ dày
    s += '<path d="M150,276 V192 H262 V270 C262,290 222,286 206,296 V306" stroke="#a16207" stroke-width="16" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';   // ruột già
    s += '<path d="M172,206 h56 q10,0 10,10 q0,10 -10,10 h-56 q-10,0 -10,10 q0,10 10,10 h56 q10,0 10,10 q0,10 -10,10 h-56" stroke="#f472b6" stroke-width="9" fill="none" stroke-linecap="round"/>';   // ruột non
    s += '<path d="M222,166 C214,184 182,190 172,206" stroke="#f472b6" stroke-width="9" fill="none" stroke-linecap="round"/>';   // dạ dày -> ruột non
    s += '<path d="M172,266 C160,266 154,270 152,276" stroke="#f472b6" stroke-width="9" fill="none" stroke-linecap="round"/>';   // ruột non -> ruột già
    s += '<circle cx="206" cy="310" r="5" fill="#78350f"/>';   // hậu môn
    return s;
  }
  function badge(n, cx, cy, tx, ty) {
    return '<line x1="' + cx + '" y1="' + cy + '" x2="' + tx + '" y2="' + ty + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + T(cx, cy + 8, String(n), '', { size: 22, weight: 900, fill: INK });
  }
  var BADGES = [[1, 110, 60, 'mouth'], [2, 110, 112, 'gullet'], [3, 336, 140, 'stomach'], [4, 336, 236, 'small'], [5, 64, 236, 'large'], [6, 300, 318, 'anus']];
  var figDigestNum = card(body() + BADGES.map(function (b) { var t = ORGANS[b[3]]; return badge(b[0], b[1], b[2], t[0], t[1]); }).join(''), 340);
  var figDigestArrow = card(body() + arrow(330, 84, 218, 104, RED, 6) + T(352, 92, '?', '', { size: 34, weight: 900, fill: RED }), 340);

  /** Hai bạn vừa ăn xong: A chạy đá bóng, B ngồi trên ghế đọc sách. */
  var figAfterMeal = (function () {
    var s = '<rect x="0" y="200" width="400" height="40" fill="#e2e8f0"/>';
    s += '<path d="M176,36 h48 q0,26 -24,26 q-24,0 -24,-26 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M212,24 l-20,30 M220,26 l-18,30" stroke="' + WOOD + '" stroke-width="3"/>';   // bát cơm đã ăn hết
    var limb = '" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    // A: chạy, người nghiêng về trước, chân sải
    s += '<circle cx="104" cy="70" r="17" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M100,88 L88,140' + limb + '<path d="M96,100 L68,118 M96,100 L128,88' + limb;
    s += '<path d="M88,140 L62,170 L46,166 M88,140 L116,168 L122,198' + limb;
    s += '<circle cx="156" cy="186" r="14" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M150,180 l6,-4 l6,4 l-2,7 h-8 Z" fill="' + INK + '"/>';
    s += '<path d="M30,92 h22 M24,110 h22 M30,128 h22" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>';
    // B: ngồi trên ghế, cầm sách
    s += '<rect x="262" y="146" width="70" height="10" fill="' + WOOD + '"/><rect x="326" y="96" width="8" height="104" fill="' + WOOD + '"/><rect x="266" y="156" width="8" height="44" fill="' + WOOD + '"/>';
    s += '<circle cx="304" cy="82" r="17" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M304,100 L308,144 L270,144 L270,196' + limb + '<path d="M304,112 L282,124' + limb;
    s += '<path d="M258,108 l18,4 l18,-4 v24 l-18,4 l-18,-4 Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.5"/><line x1="276" y1="112" x2="276" y2="136" stroke="#1d4ed8" stroke-width="2"/>';
    return card(s + T(104, 234, 'A', '', LBL) + T(300, 234, 'B', '', LBL), 246);
  })();

  /** Rửa tay dưới vòi nước, có bọt xà phòng. */
  var figWash = (function () {
    var s = '<path d="M150,30 h80 v20 h-30 v18 h-20 v-18 h-30 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    s += '<path d="M200,70 v24" stroke="#38bdf8" stroke-width="10" stroke-linecap="round" stroke-dasharray="10 6"/>';
    /** Bàn tay: lòng bàn tay, bốn ngón chụm lên trên và ngón cái chĩa vào giữa. */
    function hand(x, flip) {
      var g = '<rect x="0" y="0" width="54" height="58" rx="20" fill="#fcd34d" stroke="#92400e" stroke-width="3"/>';
      [4, 16, 28, 40].forEach(function (fx, i) { g += '<rect x="' + fx + '" y="' + (-34 + Math.abs(i - 1.5) * 5) + '" width="11" height="44" rx="5.5" fill="#fcd34d" stroke="#92400e" stroke-width="3"/>'; });
      g += '<rect x="44" y="18" width="12" height="34" rx="6" transform="rotate(-40 50 35)" fill="#fcd34d" stroke="#92400e" stroke-width="3"/>';
      return '<g transform="translate(' + x + ' 126) scale(' + flip + ' 1)">' + g + '</g>';
    }
    s += hand(132, 1) + hand(268, -1);
    [[180, 112, 10], [200, 128, 13], [222, 112, 9], [212, 156, 8], [186, 150, 7], [232, 140, 6], [168, 176, 8], [236, 172, 7]].forEach(function (b) {
      s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>';
    });
    s += '<rect x="300" y="168" width="60" height="30" rx="8" fill="#f9a8d4" stroke="#9d174d" stroke-width="3"/>';   // bánh xà phòng
    return card(s + '<rect x="40" y="198" width="320" height="10" rx="5" fill="#cbd5e1"/>', 220);
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Sử dụng hợp lí thực vật và động vật (Bài 16)', en: 'Part 1 · Using plants and animals wisely (Lesson 16)' }, items: [
      q('n3-wood-part', 'explain', 'Để làm chiếc bàn gỗ, người ta lấy bộ phận nào của cây?', 'To make a wooden table, which part of the tree do people use?', [
        o('Thân cây', 'The trunk', 'Đúng rồi. Thân cây gỗ to, cứng, cưa ra thành tấm gỗ.', 'Right. A tree trunk is big and hard; it is sawn into boards.', true),
        o('Lá cây', 'The leaves', 'Lá mỏng và mềm, không làm bàn được. Gỗ lấy từ thân cây.', 'Leaves are thin and soft. Wood comes from the trunk.'),
        o('Rễ cây', 'The roots', 'Rễ nằm dưới đất, cong và nhỏ hơn thân. Gỗ làm bàn lấy từ thân cây to, thẳng.', 'Roots are underground and bent. Table wood comes from the big straight trunk.')
      ], 'Gỗ lấy từ thân cây. Thân cây gỗ cứng và to.', 'Wood comes from the trunk, which is big and hard.',
        fig(figTreeTable, 'Một cây to có thân nâu, mũi tên chỉ sang một chiếc bàn gỗ.', 'A big tree with a brown trunk; an arrow points to a wooden table.')),
      q('n3-wool', 'real-world', 'Len để đan chiếc áo này lấy từ đâu?', 'Where does the wool for this jumper come from?', [
        o('Lông con cừu', 'Sheep’s fleece', 'Đúng rồi. Người ta cắt lông cừu, kéo thành sợi len.', 'Right. Sheep are sheared and the fleece is spun into wool.', true),
        o('Quả của cây bông', 'Cotton plants', 'Cây bông cho sợi bông để may áo phông. Len là lông cừu.', 'Cotton makes T-shirts. Wool is sheep’s fleece.'),
        o('Kén của con tằm', 'Silkworm cocoons', 'Kén tằm cho tơ để dệt lụa. Len là lông cừu.', 'Cocoons give silk. Wool is sheep’s fleece.')
      ], 'Áo len làm từ lông cừu. Con người lấy đồ dùng từ cả động vật và thực vật.', 'Wool comes from sheep. We get things from both animals and plants.',
        fig(figSweater, 'Một chiếc áo len màu đỏ có các mũi đan nhỏ.', 'A red knitted jumper with small stitches.')),
      q('n3-plant-wise', 'explain', 'Việc làm nào là sử dụng cây hợp lí?', 'Which action uses plants wisely?', [
        o('Trồng thêm cây sau khi chặt', 'Plant new trees after cutting', 'Đúng rồi. Chặt bao nhiêu thì trồng lại, rừng mới không mất.', 'Right. Replant what is cut so the forest stays.', true),
        o('Bẻ cành, hái hoa ở công viên', 'Pick flowers in the park', 'Hoa ở công viên để mọi người cùng ngắm. Bẻ cành làm cây yếu đi.', 'Park flowers are for everyone. Breaking branches hurts the plants.'),
        o('Chặt hết cây rừng lấy gỗ', 'Cut down a whole forest for wood', 'Chặt hết thì mất rừng, đất dễ sạt lở, con vật mất chỗ ở.', 'Then the forest is gone, soil washes away and animals lose their homes.')
      ], 'Dùng cây vừa đủ, trồng thêm cây và chăm sóc cây là sử dụng hợp lí.', 'Use only what we need, plant more and look after plants.'),
      q('n3-protect-animal', 'explain', 'Việc làm nào giúp bảo vệ động vật hoang dã?', 'Which action helps protect wild animals?', [
        o('Không mua bán con vật rừng', 'Never buy or sell wild animals', 'Đúng rồi. Không ai mua thì người ta sẽ không bắt con vật rừng.', 'Right. If no one buys, people stop catching them.', true),
        o('Bắt chim non về nhà nuôi', 'Take baby birds home as pets', 'Chim non cần chim bố mẹ chăm. Bắt về nuôi, chim dễ chết.', 'Baby birds need their parents. Taken home, they often die.'),
        o('Đặt bẫy bắt chim ở bìa rừng', 'Set traps for birds near the forest', 'Bẫy làm chim bị thương hoặc chết, chim trong rừng ít dần.', 'Traps hurt or kill birds, so there are fewer and fewer.')
      ], 'Để động vật sống tự do trong rừng, không săn bắt, không mua bán.', 'Let wild animals live free: no hunting, no buying or selling.'),
      q('n3-meal', 'real-world', 'Trong bữa cơm, việc nào là dùng thức ăn hợp lí?', 'At mealtime, which is the wise way to use food?', [
        o('Lấy vừa đủ, ăn hết phần mình', 'Take enough and finish it', 'Đúng rồi. Lấy vừa đủ thì không phải đổ thức ăn đi.', 'Right. Take just enough so nothing is thrown away.', true),
        o('Lấy thật nhiều rồi bỏ thừa', 'Take lots and leave some', 'Cơm thừa phải đổ đi là phí gạo, phí công người trồng lúa.', 'Leftovers are thrown away: a waste of rice and the farmers’ work.'),
        o('Chỉ ăn thịt, bỏ lại hết phần rau', 'Eat only meat, leave the greens', 'Bỏ rau là phí thức ăn, cơ thể lại thiếu chất có trong rau.', 'Leaving greens wastes food, and your body misses what greens give.')
      ], 'Thức ăn lấy từ cây và con vật. Dùng vừa đủ là không lãng phí.', 'Food comes from plants and animals. Using just enough avoids waste.')
    ] },
    { title: { vi: 'Phần 2 · Ôn tập thực vật và động vật (Bài 17)', en: 'Part 2 · Plants and animals review (Lesson 17)' }, items: [
      q('n3-leaf-job', 'explain', 'Bộ phận mũi tên chỉ vào có chức năng gì?', 'What does the part the arrow points at do?', [
        o('Làm thức ăn nuôi cây', 'Makes food for the plant', 'Đúng rồi. Mũi tên chỉ vào lá. Lá dùng ánh sáng để làm thức ăn nuôi cây.', 'Right. It is a leaf; leaves use light to make food.', true),
        o('Hút nước và chất khoáng', 'Takes in water and minerals', 'Đó là việc của rễ ở dưới đất. Mũi tên chỉ vào lá.', 'That is the roots’ job underground. The arrow points at a leaf.'),
        o('Giữ cho cây đứng vững', 'Holds the plant steady', 'Rễ bám đất giữ cây. Mũi tên chỉ vào lá.', 'Roots hold the plant. The arrow points at a leaf.')
      ], 'Rễ hút nước, thân dẫn nước, lá làm thức ăn cho cây.', 'Roots take in water, the stem carries it, leaves make food.',
        fig(figLeafArrow, 'Cây nhỏ trồng trong đất có bốn chiếc lá. Mũi tên đỏ chỉ vào một chiếc lá.', 'A small plant with four leaves; a red arrow points at a leaf.')),
      q('n3-snake', 'explain', 'Con rắn di chuyển bằng cách nào?', 'How does a snake move?', [
        o('Trườn bằng thân mình', 'It slides on its body', 'Đúng rồi. Rắn uốn thân để trườn đi.', 'Right. A snake bends its body to slide along.', true),
        o('Đi bằng bốn chân', 'It walks on four legs', 'Rắn không có chân. Rắn uốn mình để trườn.', 'Snakes have no legs. They bend their body.'),
        o('Nhảy bằng hai chân sau', 'It hops on its back legs', 'Ếch mới nhảy bằng chân sau. Rắn không có chân.', 'Frogs hop on back legs. Snakes have no legs.')
      ], 'Mỗi con vật di chuyển bằng bộ phận riêng như chân, cánh, vây, hay cả thân mình.', 'Animals move with legs, wings, fins or their whole body.',
        fig(figSnake, 'Con rắn có thân dài uốn lượn trên bãi cỏ, không có chân.', 'A long snake curving across the grass, with no legs.'))
    ] },
    { title: { vi: 'Phần 3 · Cơ quan tiêu hoá (Bài 18)', en: 'Part 3 · The digestive system (Lesson 18)' }, items: [
      q('n3-stomach', 'explain', 'Số 3 chỉ bộ phận nào?', 'Which part is number 3?', [
        o('Dạ dày', 'Stomach', 'Đúng rồi. Dạ dày như cái túi, nhào trộn thức ăn.', 'Right. The stomach is like a bag that churns food.', true),
        o('Ruột non', 'Small intestine', 'Ruột non là ống dài cuộn lại ở giữa bụng, đó là số 4.', 'The small intestine is the long coiled tube: number 4.'),
        o('Thực quản', 'Food pipe', 'Thực quản là ống nối miệng với dạ dày, đó là số 2.', 'The food pipe joins the mouth to the stomach: number 2.')
      ], 'Theo thứ tự: 1 miệng, 2 thực quản, 3 dạ dày, 4 ruột non, 5 ruột già, 6 hậu môn.', 'In order: 1 mouth, 2 food pipe, 3 stomach, 4 small intestine, 5 large intestine, 6 anus.',
        fig(figDigestNum, 'Sơ đồ cơ quan tiêu hoá trong cơ thể người, các bộ phận đánh số từ 1 đến 6.', 'A diagram of the digestive system in the body, parts numbered 1 to 6.')),
      q('n3-gullet', 'explain', 'Mũi tên chỉ vào bộ phận nào?', 'Which part is the arrow pointing at?', [
        o('Thực quản', 'Food pipe', 'Đúng rồi. Thực quản đưa thức ăn từ miệng xuống dạ dày.', 'Right. It carries food from the mouth to the stomach.', true),
        o('Khí quản', 'Windpipe', 'Khí quản dẫn không khí vào phổi, thuộc cơ quan hô hấp. Ống dẫn thức ăn là thực quản.', 'The windpipe takes air to the lungs. The food tube is the food pipe.'),
        o('Ruột già', 'Large intestine', 'Ruột già nằm ở bụng dưới. Mũi tên chỉ ống nối miệng với dạ dày.', 'The large intestine is low in the belly. The arrow is on the tube from mouth to stomach.')
      ], 'Thực quản là ống nối miệng với dạ dày.', 'The food pipe joins the mouth to the stomach.',
        fig(figDigestArrow, 'Sơ đồ cơ quan tiêu hoá, mũi tên đỏ chỉ vào ống nối miệng với dạ dày.', 'A digestive system diagram; a red arrow points at the tube from the mouth to the stomach.')),
      q('n3-order', 'explain', 'Thức ăn đi qua các bộ phận theo thứ tự nào?', 'In what order does food pass through these parts?', [
        o('Miệng → thực quản → dạ dày → ruột non', 'Mouth → food pipe → stomach → small intestine', 'Đúng rồi. Thức ăn đi từ trên xuống dưới như trong sơ đồ.', 'Right. Food goes from top to bottom as in the diagram.', true),
        o('Miệng → dạ dày → thực quản → ruột non', 'Mouth → stomach → food pipe → small intestine', 'Con đảo thực quản và dạ dày. Thức ăn qua thực quản rồi mới xuống dạ dày.', 'You swapped them. Food goes down the food pipe before the stomach.'),
        o('Miệng → thực quản → ruột non → dạ dày', 'Mouth → food pipe → small intestine → stomach', 'Con đảo dạ dày và ruột non. Thức ăn xuống dạ dày trước, rồi mới tới ruột non.', 'You swapped them. Food reaches the stomach before the small intestine.')
      ], 'Thức ăn đi theo thứ tự 1 → 2 → 3 → 4 → 5, chất bã ra ngoài ở 6.', 'Food goes 1 → 2 → 3 → 4 → 5; waste leaves at 6.',
        fig(figDigestNum, 'Sơ đồ cơ quan tiêu hoá, các bộ phận đánh số từ 1 đến 6 theo đường đi của thức ăn.', 'A digestive system diagram, parts numbered 1 to 6 along the path of food.')),
      q('n3-mouth', 'explain', 'Ở miệng, thức ăn được làm gì?', 'What happens to food in the mouth?', [
        o('Nhai nhỏ, trộn với nước bọt', 'Chewed and mixed with saliva', 'Đúng rồi. Răng nhai nhỏ, lưỡi đảo, nước bọt làm mềm thức ăn.', 'Right. Teeth chew, the tongue mixes and saliva softens the food.', true),
        o('Thấm vào máu đi nuôi cơ thể', 'It soaks into the blood to feed you', 'Chất dinh dưỡng thấm vào máu ở ruột non, không phải ở miệng.', 'Food goes into the blood in the small intestine, not the mouth.'),
        o('Biến thành chất bã, thải ra', 'It turns into waste', 'Chất bã thành phân ở ruột già, rồi ra ngoài qua hậu môn.', 'Waste forms in the large intestine and leaves through the anus.')
      ], 'Miệng nhai nhỏ thức ăn và trộn với nước bọt.', 'The mouth chews food and mixes it with spit.'),
      q('n3-small-int', 'explain', 'Chất dinh dưỡng từ thức ăn thấm vào máu chủ yếu ở đâu?', 'Where does goodness from food mostly pass into the blood?', [
        o('Ruột non', 'Small intestine', 'Đúng rồi. Ở ruột non, chất dinh dưỡng thấm vào máu đi nuôi cơ thể.', 'Right. In the small intestine, goodness passes into the blood.', true),
        o('Dạ dày', 'Stomach', 'Dạ dày nhào trộn thức ăn cho nhỏ ra. Chất dinh dưỡng thấm vào máu ở ruột non.', 'The stomach churns food. Goodness enters the blood in the small intestine.'),
        o('Ruột già', 'Large intestine', 'Ruột già chứa chất bã để thành phân. Chất dinh dưỡng đã thấm vào máu ở ruột non.', 'The large intestine holds waste. Goodness already entered the blood in the small intestine.')
      ], 'Ruột non biến thức ăn thành chất dinh dưỡng. Chất dinh dưỡng thấm vào máu đi nuôi cơ thể.', 'The small intestine turns food into goodness that goes into the blood.'),
      q('n3-waste', 'explain', 'Chất bã (phần thức ăn cơ thể không dùng) đi đâu?', 'Where does waste (food the body cannot use) go?', [
        o('Xuống ruột già rồi ra ngoài', 'To the large intestine, then out', 'Đúng rồi. Ở ruột già, chất bã thành phân, rồi ra ngoài qua hậu môn.', 'Right. It becomes poo in the large intestine and leaves through the anus.', true),
        o('Quay lại dạ dày tiêu hoá lại', 'Back to the stomach again', 'Thức ăn chỉ đi một chiều từ trên xuống, không quay lại dạ dày.', 'Food moves one way, downwards. It does not go back.'),
        o('Theo máu đi nuôi cơ thể', 'Into the blood to feed the whole body', 'Chỉ chất dinh dưỡng mới theo máu đi nuôi cơ thể. Chất bã được thải ra ngoài.', 'Only the goodness goes into the blood. Waste is pushed out.')
      ], 'Chất bã xuống ruột già, thành phân, ra ngoài qua hậu môn.', 'Waste goes to the large intestine, becomes poo and leaves through the anus.')
    ] },
    { title: { vi: 'Phần 4 · Chăm sóc cơ quan tiêu hoá (Bài 19)', en: 'Part 4 · Caring for the digestive system (Lesson 19)' }, items: [
      q('n3-chew', 'explain', 'Vì sao nên ăn chậm, nhai kĩ?', 'Why should we eat slowly and chew well?', [
        o('Để thức ăn dễ tiêu hơn', 'So food is easier to digest', 'Đúng rồi. Thức ăn nhỏ, mềm thì dạ dày đỡ vất vả.', 'Right. Small, soft food is easier on the stomach.', true),
        o('Để ăn được nhiều hơn', 'So we can eat a lot more food', 'Nhai kĩ không phải để ăn nhiều. Ăn quá no còn hại dạ dày.', 'Chewing is not for eating more. Eating too much hurts the stomach.'),
        o('Để thức ăn ngon miệng hơn', 'So the food tastes better', 'Nhai kĩ không làm món ăn ngon hơn. Nhai kĩ để thức ăn nhỏ, mềm, dạ dày tiêu hoá dễ hơn.', 'Chewing does not make food taste better. It makes food small and soft so the stomach can digest it.')
      ], 'Ăn chậm, nhai kĩ giúp tiêu hoá tốt.', 'Eating slowly and chewing well helps digestion.'),
      q('n3-after-meal', 'real-world', 'Vừa ăn no xong, bạn nào làm đúng?', 'Just after a big meal, who is doing the right thing?', [
        o('Bạn B ngồi nghỉ', 'B, who is resting', 'Đúng rồi. Ăn xong nên nghỉ một lúc rồi mới chạy nhảy.', 'Right. Rest a while after eating before running about.', true),
        o('Bạn A chạy đá bóng', 'A, who plays football', 'Chạy nhảy ngay sau khi ăn no dễ bị đau bụng.', 'Running right after a big meal can give you a stomach ache.'),
        o('Cả hai bạn', 'Both of them', 'Bạn A chạy ngay sau khi ăn là chưa đúng.', 'A is running straight after eating, which is not good.')
      ], 'Ăn no xong, con nên nghỉ ngơi, không chạy nhảy ngay.', 'After a meal, rest first; do not run about at once.',
        fig(figAfterMeal, 'Ở giữa là bát cơm đã ăn hết. Bạn A đang chạy đá bóng, bạn B ngồi trên ghế đọc sách.', 'An empty rice bowl in the middle. A is running after a ball; B sits on a chair reading.')),
      q('n3-wash', 'explain', 'Khi nào con cần rửa tay bằng xà phòng?', 'When should you wash your hands with soap?', [
        o('Trước khi ăn, sau khi đi vệ sinh', 'Before eating and after the toilet', 'Đúng rồi. Rửa tay để vi khuẩn không theo thức ăn vào bụng.', 'Right. It stops germs going into your tummy with food.', true),
        o('Chỉ khi nhìn thấy tay bẩn', 'Only when they look dirty', 'Vi khuẩn rất nhỏ, mắt không nhìn thấy. Tay trông sạch vẫn có thể có vi khuẩn.', 'Germs are too small to see. Clean-looking hands can still have germs.'),
        o('Chỉ sau khi đã ăn xong', 'Only after eating', 'Phải rửa trước khi ăn để vi khuẩn không theo thức ăn vào bụng.', 'Wash before eating so germs do not go in with the food.')
      ], 'Rửa tay bằng xà phòng trước khi ăn và sau khi đi vệ sinh để phòng đau bụng, tiêu chảy.', 'Wash with soap before eating and after the toilet to avoid tummy bugs.',
        fig(figWash, 'Hai bàn tay đầy bọt xà phòng dưới vòi nước, bên cạnh có bánh xà phòng.', 'Two soapy hands under a tap, with a bar of soap beside them.')),
      q('n3-good-food', 'explain', 'Thức ăn nào tốt cho cơ quan tiêu hoá?', 'Which food is good for the digestive system?', [
        o('Rau xanh và quả chín', 'Green vegetables and ripe fruit', 'Đúng rồi. Rau, quả giúp tiêu hoá tốt, dễ đi vệ sinh.', 'Right. Vegetables and fruit help digestion.', true),
        o('Đồ ăn đã ôi thiu', 'Food that has gone off', 'Thức ăn ôi thiu có nhiều vi khuẩn, dễ gây đau bụng, tiêu chảy.', 'Spoiled food has many germs and can make you sick.'),
        o('Thật nhiều kẹo và nước ngọt', 'Lots of sweets and fizzy drinks', 'Nhiều đồ ngọt hại răng, không tốt cho tiêu hoá.', 'Lots of sugar hurts teeth and is bad for digestion.')
      ], 'Ăn rau, quả tươi, thức ăn sạch, chín; không ăn đồ ôi thiu.', 'Eat fresh vegetables and fruit and clean, cooked food; never spoiled food.'),
      q('n3-habit', 'explain', 'Thói quen nào giúp cơ quan tiêu hoá khoẻ?', 'Which habit keeps the digestive system healthy?', [
        o('Đi đại tiện đều đặn mỗi ngày', 'Going to the toilet every day', 'Đúng rồi. Đi đại tiện đều đặn giúp không bị táo bón.', 'Right. A regular toilet habit stops constipation.', true),
        o('Nhịn đi vệ sinh khi đang chơi', 'Holding it in while you are playing', 'Nhịn đi vệ sinh lâu dễ bị táo bón, đau bụng.', 'Holding it in can cause constipation and tummy aches.'),
        o('Uống rất ít nước trong ngày', 'Drinking very little water', 'Uống ít nước dễ bị táo bón. Con nhớ uống đủ nước.', 'Too little water causes constipation. Drink enough.')
      ], 'Ăn uống đúng cách, uống đủ nước, đi đại tiện đều đặn giúp cơ quan tiêu hoá khoẻ.', 'Eat well, drink enough water and go to the toilet regularly.')
    ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    's3-use-wisely': 'n3-wood-part n3-wool n3-plant-wise n3-protect-animal n3-meal',
    's3-digestion': 'n3-stomach n3-gullet n3-order n3-mouth n3-small-int n3-waste n3-chew n3-after-meal n3-wash n3-good-food n3-habit'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('tnxh3-t2: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  KL.mockExams.register({
    id: 'tnxh3-t2', course: 'tnxh3', grade: 3, month: 2, minutes: 30,
    title: { vi: 'Thi thử tháng 2 · Tự nhiên và Xã hội 3', en: 'February practice test · Grade 3 nature & society' },
    scope: { vi: 'Sử dụng hợp lí thực vật và động vật, ôn tập Chủ đề 4; Chủ đề 5 · Cơ quan tiêu hoá (Bài 16–19)', en: 'Using plants and animals wisely, Topic 4 review; Topic 5 · The digestive system (Lessons 16–19)' },
    intro: [{ vi: 'Con nhìn kĩ từng hình rồi mới chọn.', en: 'Look carefully at each picture before you choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
