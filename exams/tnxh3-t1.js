/* Thi thử tháng 1 · Tự nhiên và Xã hội 3 (Kết nối tri thức): Chủ đề 4, Bài 13–15
 * (một số bộ phận của thực vật, chức năng của chúng, một số bộ phận của động vật và chức năng của chúng).
 * Ba câu mượn nguyên từ bài s3-plant-parts (không đổi id, đáp án); các câu khác viết riêng cho đề.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', LEAFC = '#4ade80', STEM = '#4d7c0f', SOIL = '#a9784a', ROOT = '#92400e';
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
  function borrow(id) { return { lesson: 's3-plant-parts', ref: id }; }

  /* ---------- hình ---------- */
  var LEAF = 'M0,0 C-20,-22 -52,-24 -72,-8 C-54,12 -20,14 0,0 Z';
  function leaf(x, y, side, s, fill) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (side * -18) + ') scale(' + (-side * s) + ' ' + s + ')"><path d="' + LEAF + '" fill="' + (fill || LEAFC) + '" stroke="' + GREEN + '" stroke-width="' + (3 / s).toFixed(1) + '" stroke-linejoin="round"/></g>';
  }
  function soil(y, h) { return '<rect x="0" y="' + y + '" width="400" height="' + h + '" fill="' + SOIL + '"/><line x1="0" y1="' + y + '" x2="400" y2="' + y + '" stroke="#4d7c0f" stroke-width="4"/>'; }
  function stem(x, y1, y2, w) { return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="' + STEM + '" stroke-width="' + (w || 8) + '" stroke-linecap="round"/>'; }
  /** Rễ cọc: một rễ chính to, rễ con mọc hai bên. */
  function taproot(x, y, len) {
    var s = '<path d="M' + x + ',' + y + ' L' + x + ',' + (y + len) + '" stroke="' + ROOT + '" stroke-width="7" stroke-linecap="round"/>';
    for (var i = 1; i <= 3; i++) {
      var yy = y + len * i / 4;
      s += '<path d="M' + x + ',' + yy + ' q-14,6 -' + (30 - i * 5) + ',16 M' + x + ',' + yy + ' q14,6 ' + (30 - i * 5) + ',16" stroke="' + ROOT + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    return s;
  }
  /** Rễ chùm: nhiều rễ dài gần bằng nhau mọc ra từ gốc. */
  function fibrous(x, y, len) {
    var s = '';
    [-40, -26, -12, 0, 12, 26, 40].forEach(function (dx) {
      s += '<path d="M' + x + ',' + y + ' q' + (dx * 0.4) + ',' + (len * 0.5) + ' ' + dx + ',' + len + '" stroke="' + ROOT + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    });
    return s;
  }
  function smallPlant(x, ground, h) { return stem(x, ground, ground - h, 7) + leaf(x, ground - h, -1, 0.7) + leaf(x, ground - h, 1, 0.7) + leaf(x, ground - h * 0.55, -1, 0.6) + leaf(x, ground - h * 0.55, 1, 0.6); }

  var figRootArrow = card(soil(120, 100) + smallPlant(170, 120, 80) + fibrous(170, 120, 70) +
    arrow(320, 175, 220, 170, RED, 6) + T(345, 184, '?', '', { size: 34, weight: 900, fill: RED }), 220);

  var figRootTypes = card(soil(100, 120) +
    smallPlant(110, 100, 66) + taproot(110, 100, 90) + smallPlant(290, 100, 66) + fibrous(290, 100, 80) +
    T(30, 40, 'A', '', LBL) + T(370, 40, 'B', '', LBL), 220);

  var figStemTypes = (function () {
    var g = 175;
    var s = '<rect x="0" y="' + g + '" width="400" height="45" fill="' + SOIL + '"/><line x1="0" y1="' + g + '" x2="400" y2="' + g + '" stroke="#4d7c0f" stroke-width="4"/>';
    // A: thân leo quấn quanh cọc
    s += '<line x1="70" y1="' + g + '" x2="70" y2="38" stroke="#a16207" stroke-width="8" stroke-linecap="round"/>';
    s += '<path d="M70,' + g + ' C40,160 100,145 70,130 C40,115 100,100 70,85 C40,70 100,55 70,44" stroke="' + STEM + '" stroke-width="5" fill="none"/>';
    s += leaf(58, 148, -1, 0.45) + leaf(84, 118, 1, 0.45) + leaf(58, 92, -1, 0.45) + leaf(82, 62, 1, 0.45);
    // B: thân bò sát mặt đất
    s += '<path d="M128,' + (g - 4) + ' C170,' + (g - 12) + ' 230,' + (g + 2) + ' 292,' + (g - 6) + '" stroke="' + STEM + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    [140, 180, 220, 260].forEach(function (x, i) { s += leaf(x, g - 6, i % 2 ? 1 : -1, 0.6) + '<path d="M' + x + ',' + (g - 3) + ' l-5,16 M' + x + ',' + (g - 3) + ' l6,15" stroke="' + ROOT + '" stroke-width="3"/>'; });
    // C: thân đứng (cây gỗ nhỏ)
    s += '<rect x="327" y="100" width="14" height="' + (g - 100) + '" fill="#92400e"/><circle cx="334" cy="80" r="44" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="3"/>';
    return card(s + T(28, 40, 'A', '', LBL) + T(210, 112, 'B', '', LBL) + T(270, 40, 'C', '', LBL), 220);
  })();

  var figLeafParts = (function () {
    var s = '<path d="M60,150 C120,40 280,30 340,110 C270,170 130,190 60,150 Z" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="4"/>';
    s += '<path d="M60,150 C150,120 250,100 340,110" stroke="' + GREEN + '" stroke-width="4" fill="none"/>';
    [[120, 136, 150, 84], [170, 125, 205, 70], [220, 116, 258, 64], [140, 132, 170, 168], [200, 120, 232, 160], [255, 112, 290, 146]].forEach(function (v) {
      s += '<path d="M' + v[0] + ',' + v[1] + ' L' + v[2] + ',' + v[3] + '" stroke="' + GREEN + '" stroke-width="2.5"/>';
    });
    s += '<path d="M60,150 L14,196" stroke="' + STEM + '" stroke-width="8" stroke-linecap="round"/>';
    s += arrow(110, 205, 40, 176, RED, 6) + T(132, 212, '?', '', { size: 32, weight: 900, fill: RED });
    return card(s, 224);
  })();

  /** mũi tên nước: từ đám rễ đi lên, dọc theo thân, dừng dưới cặp lá thấp */
  function waterUp(x, yRoot, side) {
    return '<path d="M' + (x + side * 22) + ',' + yRoot + ' L' + x + ',118 L' + x + ',96" stroke="#0369a1" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 8) + ',104 L' + x + ',92 L' + (x + 8) + ',104" stroke="#0369a1" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  var figWater = card(soil(120, 100) + smallPlant(200, 120, 80) + fibrous(200, 120, 72) +
    [[150, 172], [250, 176], [176, 200], [228, 202]].map(function (d) {
      return '<path d="M' + d[0] + ',' + (d[1] - 12) + ' c7,8 7,12 0,14 c-7,-2 -7,-6 0,-14 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>';
    }).join('') + waterUp(188, 172, -1) + waterUp(212, 172, 1), 220);

  var figSeed = (function () {
    var g = 150, s = soil(g, 70);
    s += '<ellipse cx="70" cy="' + (g + 22) + '" rx="20" ry="13" fill="#fbbf24" stroke="#78350f" stroke-width="3"/>';   // hạt nằm trong đất
    s += fibrous(200, g + 30, 20) + '<ellipse cx="200" cy="' + (g + 22) + '" rx="18" ry="12" fill="#fbbf24" stroke="#78350f" stroke-width="3"/>' +
      '<path d="M200,' + (g + 10) + ' q-6,-30 10,-46" stroke="' + STEM + '" stroke-width="5" fill="none"/>' + leaf(210, g - 36, 1, 0.32);
    s += smallPlant(330, g, 78) + fibrous(330, g, 40);
    s += arrow(102, 118, 160, 118, '#64748b', 5) + arrow(232, 110, 284, 110, '#64748b', 5);
    return card(s + T(70, 214, '1', '', { size: 26, weight: 900, fill: '#fff' }) + T(200, 214, '2', '', { size: 26, weight: 900, fill: '#fff' }) + T(330, 214, '3', '', { size: 26, weight: 900, fill: '#fff' }), 220);
  })();

  var figWilt = (function () {
    function pot(x) { return '<path d="M' + (x - 44) + ',140 h88 l-10,64 h-68 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="3"/>'; }
    var s = pot(100) + pot(300);
    // trước khi tưới: thân cong, lá rũ
    s += '<path d="M100,140 C100,100 112,84 134,82" stroke="' + STEM + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    s += '<path d="M134,82 C150,92 154,110 150,124 C140,112 132,98 134,82 Z" fill="#bef264" stroke="' + GREEN + '" stroke-width="3"/>';
    s += '<path d="M112,104 C96,112 90,128 92,140 C102,130 110,118 112,104 Z" fill="#bef264" stroke="' + GREEN + '" stroke-width="3"/>';
    // sau khi tưới: thân thẳng, lá xoè
    s += stem(300, 140, 56, 7) + leaf(300, 56, -1, 0.7) + leaf(300, 56, 1, 0.7) + leaf(300, 100, -1, 0.6) + leaf(300, 100, 1, 0.6);
    s += '<path d="M178,70 h44" stroke="#64748b" stroke-width="5" stroke-linecap="round"/><path d="M214,62 l10,8 l-10,8" stroke="#64748b" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<path d="M190,44 c6,7 6,11 0,13 c-6,-2 -6,-6 0,-13 Z M206,36 c6,7 6,11 0,13 c-6,-2 -6,-6 0,-13 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>';
    return card(s, 220);
  })();

  var figFish = (function () {
    var s = '<path d="M90,110 C130,50 250,50 300,110 C250,170 130,170 90,110 Z" fill="#fdba74" stroke="#9a3412" stroke-width="4"/>';
    s += '<path d="M300,110 L360,70 L350,110 L360,150 Z" fill="#fb923c" stroke="#9a3412" stroke-width="4" stroke-linejoin="round"/>';
    s += '<path d="M180,62 C200,30 240,34 252,66 Z" fill="#fb923c" stroke="#9a3412" stroke-width="3.5"/>';   // vây lưng
    s += '<path d="M170,140 C176,172 206,176 214,150 Z" fill="#fb923c" stroke="#9a3412" stroke-width="3.5"/>';  // vây bụng
    s += '<circle cx="125" cy="100" r="8" fill="' + INK + '"/><path d="M150,80 C140,100 140,120 150,140" stroke="#9a3412" stroke-width="3" fill="none"/>';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) s += '<path d="M' + (175 + c * 24) + ',' + (92 + r * 16) + ' q8,6 0,12" stroke="#c2410c" stroke-width="2" fill="none"/>';
    s += arrow(232, 206, 196, 166, RED, 6) + T(252, 212, '?', '', { size: 32, weight: 900, fill: RED });
    return card(s, 224);
  })();

  var figCat = (function () {
    var HEAD = '#fca5a5', BODY = '#93c5fd', LEGS = '#fde047';
    var s = '<ellipse cx="200" cy="112" rx="88" ry="42" fill="' + BODY + '" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M288,104 C330,90 340,50 322,36" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M288,104 C330,90 340,50 322,36" stroke="' + BODY + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    [140, 172, 228, 262].forEach(function (x) { s += '<rect x="' + (x - 10) + '" y="140" width="20" height="50" rx="9" fill="' + LEGS + '" stroke="' + INK + '" stroke-width="3"/>'; });
    s += '<path d="M70,62 L80,28 L98,52 Z M118,52 L134,28 L140,64 Z" fill="' + HEAD + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    s += '<circle cx="108" cy="82" r="40" fill="' + HEAD + '" stroke="' + INK + '" stroke-width="3"/>';
    s += '<circle cx="94" cy="76" r="5" fill="' + INK + '"/><circle cx="122" cy="76" r="5" fill="' + INK + '"/><path d="M104,92 l4,5 l4,-5 Z" fill="' + INK + '"/>';
    s += '<path d="M60,94 h26 M60,102 h26 M130,94 h26 M130,102 h26" stroke="' + INK + '" stroke-width="1.5"/>';
    return card(s + T(36, 92, '1', '', LBL) + T(200, 118, '2', '', LBL) + T(300, 186, '3', '', LBL), 224);
  })();

  var figFrog = (function () {
    var s = '<path d="M30,196 Q200,-10 370,196" stroke="#94a3b8" stroke-width="3" stroke-dasharray="8 8" fill="none"/>';
    s += '<ellipse cx="200" cy="96" rx="50" ry="30" fill="#4ade80" stroke="' + GREEN + '" stroke-width="3"/>';
    s += '<circle cx="236" cy="72" r="12" fill="#4ade80" stroke="' + GREEN + '" stroke-width="3"/><circle cx="238" cy="70" r="5" fill="' + INK + '"/>';
    s += '<path d="M232,112 l22,26 l14,2 M222,116 l10,30 l12,4" stroke="' + GREEN + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';   // chân trước ngắn
    s += '<path d="M160,106 l-56,30 l-48,34 l-12,2 M168,116 l-46,46 l-30,30 l-12,0" stroke="' + GREEN + '" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';   // chân sau dài
    return card(s + '<rect x="0" y="196" width="400" height="28" fill="#86efac"/>', 224);
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Bộ phận của thực vật', en: 'Part 1 · Parts of a plant' }, items: [
      q('n3-root-name', 'explain', 'Mũi tên chỉ vào bộ phận nào của cây?', 'Which part of the plant is the arrow pointing at?', [
        o('Rễ', 'Root', 'Đúng rồi. Rễ nằm dưới đất, toả ra nhiều sợi.', 'Right. Roots are under the ground and spread out.', true),
        o('Thân', 'Stem', 'Thân mọc ở trên mặt đất và mang lá. Phần dưới đất là rễ.', 'The stem is above the ground and holds the leaves.'),
        o('Hạt', 'Seed', 'Hạt gieo xuống đất rồi nảy mầm. Cây lớn rồi thì phần dưới đất là rễ.', 'A seed is sown to sprout. In a grown plant, the part underground is the root.')
      ], 'Rễ ở dưới đất. Thân, lá ở trên mặt đất.', 'Roots are under the ground; the stem and leaves are above.',
        fig(figRootArrow, 'Một cây nhỏ trồng trong đất, mũi tên đỏ chỉ vào phần nằm dưới đất.', 'A small plant in soil; a red arrow points at the part under the ground.')),
      q('n3-root-type', 'explain', 'Cây nào có rễ chùm?', 'Which plant has fibrous roots?', [
        o('Cây B', 'Plant B', 'Đúng rồi. Rễ chùm gồm nhiều rễ dài gần bằng nhau.', 'Right. Fibrous roots are many roots of about the same size.', true),
        o('Cây A', 'Plant A', 'Cây A có một rễ chính to, đó là rễ cọc.', 'Plant A has one thick main root: a taproot.'),
        o('Cả hai cây', 'Both plants', 'Cây A cũng có rễ con nhưng lại có một rễ chính to. Đó là rễ cọc.', 'Plant A has small roots too, but one main root, so it is a taproot.')
      ], 'Rễ cọc có một rễ chính to. Rễ chùm có nhiều rễ gần bằng nhau.', 'A taproot has one main root; fibrous roots are many similar roots.',
        fig(figRootTypes, 'Cây A có một rễ chính to và rễ con hai bên. Cây B có nhiều rễ dài gần bằng nhau.', 'Two plants: A has one thick main root with side roots; B has many roots of about the same length.')),
      q('n3-stem-type', 'explain', 'Cây nào có thân leo?', 'Which plant has a climbing stem?', [
        o('Cây A', 'Plant A', 'Đúng rồi. Thân quấn quanh cọc để leo lên cao.', 'Right. The stem winds around a stake to climb.', true),
        o('Cây B', 'Plant B', 'Thân cây B nằm sát mặt đất. Đó là thân bò.', 'Plant B lies along the ground: a creeping stem.'),
        o('Cây C', 'Plant C', 'Cây C tự đứng thẳng. Đó là thân đứng.', 'Plant C stands up by itself: an upright stem.')
      ], 'Thân leo bám vào vật khác. Thân bò nằm trên đất. Thân đứng tự đứng thẳng.', 'Climbing stems hold onto things; creeping stems lie on the ground; upright stems stand alone.',
        fig(figStemTypes, 'Cây A quấn quanh cái cọc. Cây B nằm bò trên mặt đất. Cây C có thân đứng thẳng.', 'Three plants: A winds around a stake, B creeps on the ground, C stands upright.')),
      q('n3-wood', 'real-world', 'Cây nào có thân gỗ?', 'Which plant has a woody stem?', [
        o('Cây xoài', 'Mango tree', 'Đúng rồi. Thân xoài cứng, to và sống nhiều năm.', 'Right. A mango trunk is hard and big and lives for years.', true),
        o('Cây rau muống', 'Water spinach', 'Thân rau muống mềm, nhiều nước. Đó là thân thảo.', 'Water spinach has a soft, juicy stem: not woody.'),
        o('Cây lúa', 'Rice plant', 'Thân lúa mềm và nhỏ. Đó là thân thảo.', 'A rice stem is soft and thin: not woody.')
      ], 'Thân gỗ cứng và to. Thân thảo mềm, thường nhỏ.', 'Woody stems are hard and thick; soft stems are not woody.'),
      q('n3-leaf-part', 'explain', 'Mũi tên chỉ vào phần nào của lá?', 'Which part of the leaf is the arrow pointing at?', [
        o('Cuống lá', 'Leaf stalk', 'Đúng rồi. Cuống lá nối phiến lá với cành.', 'Right. The stalk joins the leaf to the branch.', true),
        o('Phiến lá', 'Leaf blade', 'Phiến lá là phần rộng, màu xanh. Mũi tên chỉ phần nhỏ ở gốc lá.', 'The blade is the wide green part. The arrow points at the thin part at the base.'),
        o('Gân lá', 'Leaf vein', 'Gân lá là những đường nổi trên phiến lá. Mũi tên chỉ phần ở ngoài phiến lá.', 'Veins are lines on the blade. The arrow points outside the blade.')
      ], 'Lá thường có cuống lá, phiến lá và gân lá.', 'A leaf usually has a stalk, a blade and veins.',
        fig(figLeafParts, 'Một chiếc lá có phiến rộng và nhiều gân lá. Mũi tên đỏ chỉ vào phần cuống ở gốc lá.', 'A leaf with a wide blade and veins; a red arrow points at the thin stalk at its base.')),
      q('n3-flower', 'explain', 'Bộ phận nào của cây sau này thường thành quả?', 'Which part of a plant usually turns into a fruit?', [
        o('Hoa', 'Flower', 'Đúng rồi. Hoa tàn đi thì quả lớn dần lên.', 'Right. When a flower fades, the fruit grows.', true),
        o('Lá', 'Leaf', 'Lá làm thức ăn cho cây. Lá không biến thành quả.', 'Leaves make food for the plant; they do not become fruit.'),
        o('Rễ', 'Root', 'Rễ ở dưới đất, hút nước. Quả mọc từ hoa ở trên cây.', 'Roots are underground and take in water. Fruit grows from flowers.')
      ], 'Hoa kết thành quả. Trong quả có hạt.', 'Flowers turn into fruit; fruit holds seeds.')
    ] },
    { title: { vi: 'Phần 2 · Chức năng của rễ, thân, lá', en: 'Part 2 · What roots, stems and leaves do' }, items: [
      q('n3-root-job', 'explain', 'Rễ giúp cây làm việc gì?', 'What do roots do for the plant?', [
        o('Hút nước, chất khoáng và giữ cây', 'Take in water and hold the plant', 'Đúng rồi. Rễ hút nước và bám đất cho cây đứng vững.', 'Right. Roots take in water and hold the plant firmly.', true),
        o('Dùng ánh sáng để làm thức ăn', 'Use sunlight to make food', 'Đó là việc của lá. Rễ ở dưới đất tối, không có nắng.', 'That is the leaves’ job. Roots are in the dark soil.'),
        o('Chỉ giữ cây, không hút gì cả', 'Only hold the plant up, take in nothing', 'Rễ có giữ cây, nhưng rễ còn hút nước cho cả cây.', 'Roots hold the plant, but they also take in water.')
      ], 'Rễ hút nước, chất khoáng và giữ cây đứng vững.', 'Roots take in water and minerals and hold the plant steady.',
        fig(figWater, 'Cây có rễ dưới đất và các giọt nước xung quanh. Mũi tên xanh chỉ nước đi lên thân.', 'A plant with roots in soil, water drops around them and blue arrows going up the stem.')),
      borrow('p-cup'),
      q('n3-wilt', 'predict', 'Cây đang héo. Tưới nước vào đất, vài giờ sau cây tươi lại. Vì sao?', 'A plant wilts. You water the soil and it perks up. Why?', [
        o('Rễ hút nước, thân đưa nước lên lá', 'Roots take water, the stem carries it up', 'Đúng rồi. Nước đi từ rễ, qua thân, lên lá.', 'Right. Water goes from the roots, up the stem, to the leaves.', true),
        o('Nước thấm qua lá vào trong cây', 'Water soaks in through the leaves', 'Con tưới vào đất chứ không tưới lên lá. Nước vào cây qua rễ.', 'You watered the soil, not the leaves. Water enters through the roots.'),
        o('Đất mát nên lá tự tươi lại', 'Cool soil makes the leaves fresh', 'Đất mát chưa đủ làm cây tươi. Nước phải đi lên tới lá.', 'Cool soil is not enough. The water has to reach the leaves.')
      ], 'Rễ hút nước, thân dẫn nước lên lá.', 'Roots take in water; the stem carries it to the leaves.',
        fig(figWilt, 'Chậu bên trái trồng cây héo, lá rũ. Mũi tên kèm giọt nước chỉ sang chậu bên phải có cây tươi, lá xoè.', 'Left pot: a wilted plant. Arrow and water drops. Right pot: the same plant fresh again.')),
      borrow('p-whatif'),
      borrow('p-soil'),
      q('n3-seed', 'explain', 'Ba hình cho thấy hạt làm được việc gì?', 'What do the three pictures show a seed can do?', [
        o('Nảy mầm, mọc thành cây mới', 'Sprout and grow into a new plant', 'Đúng rồi. Hạt nảy mầm, rồi lớn thành cây con.', 'Right. The seed sprouts and grows into a young plant.', true),
        o('Hút nước giúp cho cây mẹ', 'Take in water for the parent plant', 'Hút nước là việc của rễ. Hình cho thấy hạt mọc thành cây.', 'Taking in water is the roots’ job. The pictures show a seed growing.'),
        o('Làm thức ăn nuôi rễ cây', 'Make food for the roots', 'Làm thức ăn là việc của lá. Hình vẽ hạt đang nảy mầm.', 'Leaves make food. The pictures show a seed sprouting.')
      ], 'Hạt gieo xuống đất sẽ nảy mầm thành cây mới.', 'A seed in the soil sprouts into a new plant.',
        fig(figSeed, 'Ba hình nối với nhau bằng mũi tên. Hình 1 là hạt trong đất, hình 2 là hạt nảy mầm, hình 3 là cây con có lá.', 'Three pictures joined by arrows: 1 a seed in soil, 2 the seed sprouting, 3 a young plant with leaves.'))
    ] },
    { title: { vi: 'Phần 3 · Bộ phận của động vật', en: 'Part 3 · Parts of animals' }, items: [
      q('n3-cat', 'explain', 'Cơ thể con mèo gồm ba phần nào?', 'What three parts make up a cat’s body?', [
        o('Đầu, mình và chân', 'Head, body and legs', 'Đúng rồi. Hình tô ba màu cho đầu, mình và chân.', 'Right. The three colours show head, body and legs.', true),
        o('Mắt, mũi và miệng', 'Eyes, nose and mouth', 'Đó là các bộ phận nhỏ trên đầu, không phải ba phần của cơ thể.', 'Those are small parts of the head, not the three body parts.'),
        o('Đầu, đuôi và bộ lông', 'Head, tail and fur', 'Đuôi gắn vào mình. Lông phủ bên ngoài, không phải một phần riêng.', 'The tail is part of the body; fur covers the outside.')
      ], 'Cơ thể động vật thường có đầu, mình và bộ phận di chuyển.', 'An animal body usually has a head, a body and parts for moving.',
        fig(figCat, 'Hình con mèo tô ba màu gồm đầu đỏ nhạt (số 1), mình xanh (số 2) và bốn chân vàng (số 3).', 'A cat in three colours: pink head (1), blue body (2), four yellow legs (3).')),
      q('n3-fin', 'explain', 'Mũi tên chỉ vào bộ phận nào của con cá?', 'Which part of the fish is the arrow pointing at?', [
        o('Vây', 'Fin', 'Đúng rồi. Cá dùng vây và đuôi để bơi.', 'Right. A fish swims with its fins and tail.', true),
        o('Vảy', 'Scales', 'Vảy là những mảnh nhỏ phủ trên mình cá. Mũi tên chỉ phần nhô ra.', 'Scales are small pieces on the body. The arrow points at a part sticking out.'),
        o('Mang', 'Gills', 'Mang ở hai bên đầu, giúp cá thở. Mũi tên chỉ vào phần dưới bụng.', 'Gills are beside the head for breathing. The arrow points under the belly.')
      ], 'Vây giúp cá bơi. Vảy che chở cơ thể. Mang giúp cá thở.', 'Fins help it swim; scales protect it; gills help it breathe.',
        fig(figFish, 'Con cá có vảy trên mình, mang sau mắt, vây lưng, vây bụng và đuôi. Mũi tên đỏ chỉ vào vây dưới bụng.', 'A fish with scales, gills, a back fin, a belly fin and a tail. A red arrow points at the belly fin.')),
      q('n3-wing', 'real-world', 'Con vật nào di chuyển chủ yếu bằng cánh?', 'Which animal moves mainly with its wings?', [
        o('Chim sẻ', 'Sparrow', 'Đúng rồi. Chim sẻ bay đi kiếm ăn bằng đôi cánh.', 'Right. A sparrow flies with its wings to find food.', true),
        o('Con gà', 'Chicken', 'Gà có cánh nhưng chủ yếu đi bằng hai chân, chỉ bay được đoạn rất ngắn.', 'A chicken has wings but mostly walks; it only flies a little.'),
        o('Cá chép', 'Carp', 'Cá chép bơi bằng vây và đuôi, không có cánh.', 'A carp swims with fins and a tail; it has no wings.')
      ], 'Có cánh chưa chắc đã bay giỏi. Con xem con vật đi lại bằng gì nhiều nhất.', 'Having wings does not mean flying a lot. Look at how the animal mostly moves.'),
      q('n3-frog', 'explain', 'Ếch dùng bộ phận nào để nhảy xa?', 'What does a frog use to jump far?', [
        o('Hai chân sau', 'Its back legs', 'Đúng rồi. Chân sau dài, khoẻ, gấp lại rồi bật mạnh.', 'Right. The long back legs fold and then push hard.', true),
        o('Hai chân trước', 'Its front legs', 'Chân trước của ếch ngắn, dùng để chống đỡ khi đáp xuống.', 'The front legs are short; they help when it lands.'),
        o('Cái đuôi', 'Its tail', 'Ếch trưởng thành không có đuôi. Nòng nọc mới có đuôi.', 'Adult frogs have no tail. Only tadpoles do.')
      ], 'Chân sau dài và khoẻ giúp ếch bật nhảy xa.', 'Long, strong back legs help a frog jump far.',
        fig(figFrog, 'Con ếch đang bật nhảy theo đường cong. Hai chân sau rất dài duỗi ra sau, hai chân trước ngắn.', 'A frog in mid-jump along a curved path; its long back legs stretch behind, its front legs are short.')),
      q('n3-cover', 'explain', 'Phần lớn cơ thể con cá có gì bao phủ?', 'What covers most of a fish’s body?', [
        o('Vảy', 'Scales', 'Đúng rồi. Vảy xếp lớp, che chở cho mình cá.', 'Right. Overlapping scales protect the fish.', true),
        o('Lông', 'Fur or feathers', 'Chim, mèo, chó có lông. Cá sống dưới nước, mình phủ vảy.', 'Birds, cats and dogs have fur or feathers. A fish has scales.'),
        o('Vỏ cứng', 'A hard shell', 'Ốc, cua mới có vỏ cứng. Cá có vảy.', 'Snails and crabs have hard shells. A fish has scales.')
      ], 'Mỗi con vật có lớp che chở riêng như lông, vảy hay vỏ cứng.', 'Each animal has its own cover: fur, feathers, scales or a shell.'),
      q('n3-fur', 'explain', 'Bộ lông dày có ích gì cho con thỏ vào mùa đông?', 'How does thick fur help a rabbit in winter?', [
        o('Giúp thỏ giữ ấm', 'It keeps the body warm', 'Đúng rồi. Lông dày giữ hơi ấm, như áo len của con.', 'Right. Thick fur keeps warmth in, like a jumper.', true),
        o('Giúp thỏ chạy nhanh', 'It helps it run fast', 'Thỏ chạy nhanh nhờ đôi chân sau khoẻ, không nhờ lông.', 'Rabbits run fast thanks to strong back legs, not fur.'),
        o('Giúp thỏ thở dễ hơn', 'It helps it breathe', 'Thỏ thở bằng mũi. Lông phủ ngoài da để giữ ấm.', 'Rabbits breathe through their nose; fur keeps them warm.')
      ], 'Lông của thú giúp giữ ấm và che chở cơ thể.', 'Animal fur keeps the body warm and protected.')
    ] }
  ];

  KL.mockExams.register({
    id: 'tnxh3-t1', course: 'tnxh3', grade: 3, month: 1, minutes: 30,
    title: { vi: 'Thi thử tháng 1 · Tự nhiên và Xã hội 3', en: 'January practice test · Grade 3 nature & society' },
    scope: { vi: 'Chủ đề 4 · Thực vật và động vật (Bài 13–15)', en: 'Topic 4 · Plants and animals (Lessons 13–15)' },
    intro: [{ vi: 'Con nhìn kĩ từng hình rồi mới chọn.', en: 'Look carefully at each picture before you choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
