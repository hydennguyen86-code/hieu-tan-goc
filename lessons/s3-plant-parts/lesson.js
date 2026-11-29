/* [Sonnet-C] s3-plant-parts - lesson for grade 3 (Nature & Society): what do the parts of a plant do?
 * Short sentences, few words, many pictures. All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', GREEN = '#15803d', BLUE = '#0ea5e9', ORANGE = '#f59e0b', MUTED = '#64748b';

  /* ---------- small SVG string helpers ---------- */
  function leafAt(x, y, side, s, fill) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (-side * s) + ' ' + s + ')"><path d="M0,0 C-26,-28 -66,-30 -92,-10 C-68,16 -26,18 0,0 Z" fill="' + (fill || '#4ade80') + '" stroke="#15803d" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M0,0 L-78,-6" stroke="rgba(20,83,45,.55)" stroke-width="2" fill="none"/></g>';
  }
  function flowerAt(x, y, r) {
    var out = '';
    for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; out += '<circle cx="' + (x + Math.cos(a) * r * 1.4).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * 1.4).toFixed(1) + '" r="' + r + '" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/>'; }
    return out + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.8) + '" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>';
  }
  /** A simple plant standing at (x, y) = soil level. height h of the stem in px. */
  function plant(x, y, h, withFlower) {
    var s = h / 130;
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0,0 L0,' + (-h) + '" stroke="#4d7c0f" stroke-width="' + Math.max(5, 9 * s) + '" stroke-linecap="round" fill="none"/>' +
      leafAt(0, -h * 0.35, -1, s, '#4ade80') + leafAt(0, -h * 0.35, 1, s, '#4ade80') +
      (h > 60 ? leafAt(0, -h * 0.68, -1, s * 0.78, '#4ade80') + leafAt(0, -h * 0.68, 1, s * 0.78, '#4ade80') : '') +
      (withFlower ? flowerAt(0, -h - 10 * s, 8 * s) : '') + '</g>';
  }
  function roots(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="none" stroke="#7c2d12" stroke-width="5" stroke-linecap="round">' +
      '<path d="M0,0 C0,30 -16,48 -44,70"/><path d="M0,0 C2,34 18,52 46,72"/><path d="M0,0 C0,40 0,58 2,84"/></g>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>';
  }
  function arrow(x1, y1, x2, y2, color, id, sw) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>' +
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (sw || 6) + '" stroke-linecap="round" marker-end="url(#' + id + ')"/>';
  }
  function pot(x, y) {
    return '<path d="M' + (x - 58) + ',' + y + ' L' + (x + 58) + ',' + y + ' L' + (x + 44) + ',' + (y + 62) + ' L' + (x - 44) + ',' + (y + 62) + ' Z" fill="#ea580c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="' + (x - 62) + '" y="' + (y - 10) + '" width="124" height="16" rx="5" fill="#f97316" stroke="#9a3412" stroke-width="3"/>' +
      '<rect x="' + (x - 52) + '" y="' + (y - 8) + '" width="104" height="10" fill="#7c4a1d"/>';
  }
  function searchUrl(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }

  /* Figure 1 (hook): the pot, then and now */
  var figHook = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="300" fill="#f8fafc"/>' +
    T(150, 30, 'Cây vừa nảy mầm', 'Just sprouted', { size: 19, weight: 800, fill: INK }) +
    T(490, 30, 'Vài tháng sau', 'A few months later', { size: 19, weight: 800, fill: INK }) +
    plant(150, 214, 34, false) + pot(150, 214) +
    plant(490, 214, 128, true) + pot(490, 214) +
    arrow(240, 120, 390, 120, GREEN, 'fh-go', 7) +
    '<line x1="60" y1="214" x2="580" y2="214" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="7 6"/>' +
    T(320, 262, 'Đất trong chậu: gần như còn nguyên', 'Soil in the pot: almost the same', { size: 17, weight: 800, fill: '#b91c1c' }) +
    '</svg>';

  /* Figure 2 (why): who brings what */
  var figFlow = '<svg viewBox="0 0 640 410" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="300" fill="#f0f9ff"/><rect y="300" width="640" height="110" fill="#a9784a"/>' +
    '<line x1="0" y1="300" x2="640" y2="300" stroke="#4d7c0f" stroke-width="5"/>' +
    plant(320, 300, 190, true) + roots(320, 300, 1.2) +
    '<g><circle cx="76" cy="62" r="32" fill="#fbbf24" stroke="#f59e0b" stroke-width="4"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var a = i * Math.PI / 6; return '<line x1="' + (76 + Math.cos(a) * 40).toFixed(1) + '" y1="' + (62 + Math.sin(a) * 40).toFixed(1) + '" x2="' + (76 + Math.cos(a) * 54).toFixed(1) + '" y2="' + (62 + Math.sin(a) * 54).toFixed(1) + '" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>'; }).join('') + '</g>' +
    arrow(120, 96, 214, 190, ORANGE, 'ff-sun', 6) +
    T(76, 138, 'Ánh sáng', 'Sunlight', { size: 17, weight: 800, fill: '#b45309' }) +
    arrow(590, 178, 452, 214, MUTED, 'ff-co2', 5) +
    T(534, 138, 'Khí carbon dioxide', 'Carbon dioxide', { size: 16, weight: 800, fill: '#475569' }) +
    arrow(352, 372, 352, 196, BLUE, 'ff-water', 7) +
    T(470, 350, 'Nước đi lên', 'Water goes up', { size: 17, weight: 800, fill: '#0369a1' }) +
    arrow(286, 214, 286, 352, ORANGE, 'ff-food', 7) +
    T(150, 330, 'Thức ăn xuống rễ', 'Food down to roots', { size: 17, weight: 800, fill: '#b45309' }) +
    T(150, 390, 'Lá làm ra thức ăn', 'Leaves make the food', { size: 17, weight: 800, fill: '#fff7ed' }) +
    '</svg>';

  /* Figure 3 (summary): one-picture map */
  var figMap = '<svg viewBox="0 0 760 470" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="760" height="470" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,235 L130,100"/><path d="M380,235 L380,100"/><path d="M380,235 L630,100"/><path d="M380,235 L190,370"/><path d="M380,235 L570,370"/></g>' +
    box(290, 175, 180, 120, '#dcfce7', GREEN) +
    plant(380, 282, 60, true) +
    T(380, 202, 'CÂY', 'PLANT', { size: 22, weight: 800, fill: '#14532d' }) +
    box(20, 30, 220, 110, '#fff7ed', '#b45309') + T(130, 62, 'RỄ', 'ROOT', { size: 20, weight: 800, fill: '#7c2d12' }) +
    T(130, 100, 'Hút nước. Giữ cây.', 'Takes in water. Holds the plant.', { size: 14, fill: INK }) +
    box(270, 30, 220, 110, '#ffffff', MUTED) + T(380, 62, 'THÂN', 'STEM', { size: 20, weight: 800, fill: INK }) +
    T(380, 100, 'Ống dẫn nước và thức ăn.', 'Pipes for water and food.', { size: 14, fill: INK }) +
    box(520, 30, 220, 110, '#dcfce7', GREEN) + T(630, 62, 'LÁ', 'LEAF', { size: 20, weight: 800, fill: '#14532d' }) +
    T(630, 100, 'Nhà bếp: làm thức ăn nhờ nắng.', 'The kitchen: makes food with sunlight.', { size: 14, fill: INK }) +
    box(80, 370, 220, 90, '#fce7f3', '#be185d') + T(190, 400, 'HOA', 'FLOWER', { size: 20, weight: 800, fill: '#831843' }) +
    T(190, 438, 'Tạo ra quả và hạt.', 'Makes fruits and seeds.', { size: 14, fill: INK }) +
    box(460, 370, 220, 90, '#ffedd5', '#c2410c') + T(570, 400, 'QUẢ VÀ HẠT', 'FRUIT AND SEED', { size: 20, weight: 800, fill: '#7c2d12' }) +
    T(570, 438, 'Hạt mọc thành cây mới.', 'A seed grows into a new plant.', { size: 14, fill: INK }) +
    '</svg>';

  /* Figure 4 (practice / mission): white flower in coloured water */
  var figCup = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="300" fill="#f8fafc"/>' +
    T(160, 30, 'Lúc đầu', 'At the start', { size: 18, weight: 800, fill: INK }) + T(480, 30, 'Vài giờ sau', 'A few hours later', { size: 18, weight: 800, fill: INK }) +
    [160, 480].map(function (cx, i) {
      var petal = i ? '#93c5fd' : '#ffffff';
      var pet = '';
      for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; pet += '<circle cx="' + (cx + Math.cos(a) * 24).toFixed(1) + '" cy="' + (112 + Math.sin(a) * 24).toFixed(1) + '" r="17" fill="' + petal + '" stroke="#64748b" stroke-width="3"/>'; }
      return '<path d="M' + cx + ',250 L' + cx + ',130" stroke="#4d7c0f" stroke-width="9" stroke-linecap="round"/>' + pet +
        '<circle cx="' + cx + '" cy="112" r="12" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>' +
        '<path d="M' + (cx - 44) + ',200 L' + (cx + 44) + ',200 L' + (cx + 36) + ',282 L' + (cx - 36) + ',282 Z" fill="#bae6fd" fill-opacity="0.75" stroke="#0369a1" stroke-width="3"/>' +
        '<rect x="' + (cx - 40) + '" y="206" width="80" height="74" fill="#38bdf8" fill-opacity="0.55"/>';
    }).join('') +
    T(320, 150, 'nước màu xanh', 'blue water', { size: 15, weight: 800, fill: '#0369a1' }) +
    arrow(260, 164, 396, 164, GREEN, 'fc-go', 6) +
    '</svg>';

  KL.registerLesson({
    id: 's3-plant-parts',
    version: 1,
    minutes: 18,
    summary: { vi: 'Cây không ăn đất. Mỗi bộ phận của cây có một việc, và lá là nhà bếp.', en: 'Plants do not eat soil. Every part has a job, and the leaf is the kitchen.' },

    terms: [
      { vi: 'rễ', en: 'root' },
      { vi: 'thân', en: 'stem' },
      { vi: 'lá', en: 'leaf' },
      { vi: 'hoa', en: 'flower' },
      { vi: 'quả', en: 'fruit' },
      { vi: 'hạt', en: 'seed' },
      { vi: 'chất khoáng', en: 'minerals', note: { vi: 'chất cây cần với lượng nhỏ, lấy từ đất', en: 'things a plant needs in small amounts, taken from the soil' } },
      { vi: 'khí carbon dioxide', en: 'carbon dioxide', note: { vi: 'một khí có trong không khí', en: 'a gas in the air' } },
      { vi: 'quang hợp', en: 'photosynthesis', note: { vi: 'lá làm thức ăn nhờ nắng (con chỉ cần nhớ tên)', en: 'leaves making food with sunlight (just remember the name)' } }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Các bộ phận của cây và chức năng (lớp 3, Tự nhiên và Xã hội)', en: 'Parts of a plant and their jobs (Vietnamese, grade 3)' },
        url: searchUrl('các bộ phận của cây rễ thân lá chức năng Tự nhiên và Xã hội lớp 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Video tiếng Anh dễ hiểu về các bộ phận của cây', en: 'Easy English videos about the parts of a plant' },
        url: searchUrl('parts of a plant and what they do for kids') },
      { kind: 'search', lang: 'en', source: 'Crash Course Kids',
        title: { vi: 'Cây có cần đất không? (Crash Course Kids, "Who Needs Dirt?")', en: 'Do plants need soil? (Crash Course Kids, "Who Needs Dirt?")' },
        url: searchUrl('Crash Course Kids Who Needs Dirt plants') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con gieo một hạt đậu vào chậu đất. Vài tháng sau, cây lớn lên thật nhiều. Con nhìn lại chậu: đất gần như còn nguyên!', en: 'You plant one bean seed in a pot of soil. A few months later the plant has grown a lot. You look at the pot again: the soil is almost the same!' },
        figure: { svg: figHook,
          alt: { vi: 'Hai chậu cây. Bên trái: cây con mới gieo. Bên phải: cây lớn sau vài tháng. Mức đất ở hai chậu bằng nhau.', en: 'Two pots. Left: a tiny new seedling. Right: a big plant a few months later. The soil level is the same in both pots.' } },
        prompt: { vi: 'Cây lớn lên nhiều thế. Thân cây làm từ gì là chính?', en: 'The plant grew so much. What is its body mostly made from?' },
        options: [
          { text: { vi: 'Từ đất. Cây ăn đất để lớn.', en: 'From soil. The plant eats soil to grow.' } },
          { text: { vi: 'Từ nước và không khí. Lá tự làm thức ăn nhờ nắng.', en: 'From water and air. Leaves make food using sunlight.' } },
          { text: { vi: 'Từ phân bón. Phân là thức ăn chính của cây.', en: 'From fertiliser. Fertiliser is the main food.' } }
        ],
        answer: 1,
        reveal: { vi: 'Cây không ăn đất. Lá tự làm thức ăn từ nước và khí carbon dioxide, nhờ ánh sáng Mặt Trời. Đất giữ cây đứng vững và cho nước, chất khoáng. Vì thế đất gần như không vơi.', en: 'Plants do not eat soil. Leaves make food from water and carbon dioxide, using sunlight. Soil holds the plant up and gives water and minerals. So the soil hardly goes down.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là một cây trong vườn của con. Bấm từng bộ phận để biết nó làm việc gì. Rồi thử che nắng, ngừng tưới nước, hoặc cắt rễ. **Mỗi lần thử một điều.** Nhớ bật lại như cũ trước khi thử điều mới.', en: 'This is a plant in your garden. Tap each part to see its job. Then try hiding the sun, stopping the water, or cutting the roots. **Try one thing at a time.** Switch it back before you try the next.' },
        widget: 's3-plant-parts/plant-lab',
        tasks: [
          { id: 'parts', auto: true, text: { vi: 'Bấm cả 5 bộ phận: rễ, thân, lá, hoa, quả. Đọc việc của từng bộ phận.', en: 'Tap all 5 parts: root, stem, leaf, flower, fruit. Read each job.' } },
          { id: 'dark', auto: true, text: { vi: 'Bấm "Che tối". Nước có lên tới lá không? Lá có làm được thức ăn không?', en: 'Tap "Dark". Does water still reach the leaves? Can the leaves make food?' } },
          { id: 'dry', auto: true, text: { vi: 'Bật nắng lại, rồi bấm "Đất khô" (như tua nhanh vài ngày không tưới). Cây thế nào?', en: 'Switch the sun back on, then tap "Dry soil" (like fast-forwarding a few days without water). What happens to the plant?' } },
          { id: 'cut', auto: true, text: { vi: 'Bật nước lại, rồi bấm "Cắt rễ". Đất vẫn ướt. Cây có hút được nước không?', en: 'Switch the water back on, then tap "Cut roots". The soil is still wet. Can the plant take in water?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Cây giống một cỗ máy sống. Mỗi bộ phận có một việc. Con vừa thấy: thiếu nắng, thiếu nước hay mất rễ đều làm cây yếu. Giờ ta xem cỗ máy chạy thế nào.', en: 'A plant is like a living machine. Every part has a job. You just saw that no sun, no water or no roots makes the plant weak. Now let us see how the machine works.' } },
          { type: 'figure', svg: figFlow,
            alt: { vi: 'Một cây có rễ trong đất. Mũi tên xanh: nước đi lên từ rễ. Mũi tên vàng cam: nắng đến lá và thức ăn từ lá đi xuống rễ. Mũi tên xám: khí carbon dioxide đến lá.', en: 'A plant with roots in soil. Blue arrow: water goes up from the roots. Orange arrows: sunlight reaches the leaf and food goes from the leaf down to the roots. Grey arrow: carbon dioxide reaches the leaf.' },
            caption: { vi: 'Lá nhận nắng, nước và khí, rồi làm ra thức ăn.', en: 'Leaves get sunlight, water and gas, then make food.' } },
          { type: 'chain', title: { vi: 'Cây làm thức ăn thế nào?', en: 'How does a plant make food?' }, items: [
            { vi: 'Rễ hút nước và chất khoáng từ đất. Rễ cũng giữ cho cây đứng vững.', en: 'Roots take in water and minerals from the soil. Roots also hold the plant firmly.' },
            { vi: 'Thân là ống dẫn. Nước đi từ rễ, lên thân, tới lá.', en: 'The stem is a set of pipes. Water goes from the roots, up the stem, to the leaves.' },
            { vi: 'Lá nhận ánh sáng Mặt Trời. Lá cũng hút khí carbon dioxide từ không khí qua những lỗ rất nhỏ.', en: 'Leaves catch sunlight. Leaves also take carbon dioxide from the air through tiny holes.' },
            { vi: 'Trong lá, nắng giúp nước và khí carbon dioxide biến thành thức ăn. Việc này gọi là **quang hợp**. Cây không "ăn" nắng. Nắng chỉ là sức để làm việc.', en: 'In the leaf, sunlight helps turn water and carbon dioxide into food. This is called **photosynthesis**. The plant does not "eat" sunlight. Sunlight is the energy for the work.' },
            { vi: 'Thức ăn theo thân đi tới nơi cần: lên ngọn, hoa, quả và xuống rễ. Vì thế lá là nhà bếp của cây.', en: 'The food travels along the stem to where it is needed: up to shoots, flowers and fruit, and down to the roots. That is why the leaf is the plant\'s kitchen.' }
          ] },
          { type: 'check', question: { id: 'c-dark', type: 'mcq',
            prompt: { vi: 'Cây được tưới nước đủ, nhưng bị che tối nhiều ngày. Cây sẽ thế nào?', en: 'A plant gets enough water but is kept in the dark for many days. What happens?' },
            options: [
              { text: { vi: 'Vẫn khoẻ, vì có nước.', en: 'Still healthy, because it has water.' }, feedback: { vi: 'Nước chỉ là một nguyên liệu. Không có nắng, lá không làm ra thức ăn. Trong trò chơi, nước vẫn lên lá nhưng cây yếu đi.', en: 'Water is only one ingredient. With no sunlight the leaves cannot make food. In the game the water still reached the leaves, but the plant got weak.' } },
              { text: { vi: 'Yếu dần, vì lá không làm được thức ăn.', en: 'It gets weak, because the leaves cannot make food.' }, correct: true, feedback: { vi: 'Đúng. Thiếu nắng thì lá không làm được thức ăn. Cây dùng hết thức ăn dự trữ rồi yếu dần.', en: 'Yes. With no sunlight the leaves cannot make food. The plant uses up its stored food and gets weak.' } },
              { text: { vi: 'Héo ngay, vì rễ hết nước.', en: 'Wilts at once, because the roots run out of water.' }, feedback: { vi: 'Rễ vẫn có nước để hút. Cây thiếu thức ăn chứ chưa thiếu nước.', en: 'The roots still have water to take in. The plant is short of food, not of water.' } }
            ],
            explain: { vi: 'Lá cần cả nắng, nước và khí carbon dioxide. Thiếu một thứ là không làm được thức ăn.', en: 'Leaves need sunlight, water and carbon dioxide together. Without one of them, no food.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Cây ăn đất."** Chưa đúng. Thức ăn của cây do lá tự làm ra từ nước và khí carbon dioxide. Đất giữ cây đứng vững và cho nước, chất khoáng. Vì thế chậu đất gần như không vơi.', en: '**"Plants eat soil."** Not true. A plant\'s food is made by its leaves from water and carbon dioxide. Soil holds the plant up and gives water and minerals. That is why the soil in a pot hardly goes down.' } },
          { type: 'callout', kind: 'tip', text: { vi: 'Phân bón cho cây thêm chất khoáng. Cây cần chất khoáng ít thôi. Thân cây chủ yếu làm từ nước và khí carbon dioxide. Rắc quá nhiều phân còn làm hại rễ.', en: 'Fertiliser gives a plant extra minerals. A plant needs only small amounts of minerals. Its body is mostly made from water and carbon dioxide. Too much fertiliser can even hurt the roots.' } },
          { type: 'text', text: { vi: 'Lá còn có việc khác. Qua các lỗ nhỏ, lá hút khí vào, thải khí ra và thoát hơi nước. Nước bay hơi ở lá giúp kéo nước từ rễ lên. Cây trao đổi khí cả ngày lẫn đêm qua các lỗ nhỏ, không có phổi như con.', en: 'Leaves have other jobs. Through tiny holes they take gas in, let gas out and let water vapour escape. Water leaving the leaves helps pull water up from the roots. Plants exchange gases day and night through tiny pores; they have no lungs like you.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Rễ chỉ để giữ cây. Lá chỉ để che mát."** Chưa đủ. Rễ còn hút nước. Lá còn làm ra thức ăn cho cả cây.', en: '**"Roots only hold the plant. Leaves only give shade."** Not enough. Roots also take in water. Leaves also make food for the whole plant.' } },
          { type: 'chain', title: { vi: 'Từ hoa đến cây mới', en: 'From flower to new plant' }, items: [
            { vi: 'Hoa được thụ phấn rồi mới tạo ra quả và hạt.', en: 'After pollination, a flower can make fruit and seeds.' },
            { vi: 'Quả bảo vệ hạt. Quả còn giúp hạt đi xa: gió, nước hoặc con vật mang hạt đi.', en: 'The fruit protects the seeds. It also helps seeds travel: wind, water or animals carry them away.' },
            { vi: 'Hạt khoẻ gặp đất ẩm, có không khí và đủ ấm sẽ nảy mầm. Rễ nhú ra trước, rồi tới thân và lá. Một cây mới bắt đầu.', en: 'A healthy seed in damp soil with air and enough warmth sprouts. The root comes out first, then the stem and leaves. A new plant begins.' }
          ] },
          { type: 'check', question: { id: 'c-roots', type: 'mcq',
            prompt: { vi: 'Con nhổ cây lên, rễ bị đứt hết. Đất vẫn ướt. Vì sao cây héo?', en: 'You pull up a plant and its roots break off. The soil is still wet. Why does the plant wilt?' },
            options: [
              { text: { vi: 'Không có rễ thì cây không hút được nước.', en: 'Without roots the plant cannot take in water.' }, correct: true, feedback: { vi: 'Đúng. Cây trong chậu lấy phần lớn nước từ đất qua rễ. Giống như con không có ống hút để uống nước.', en: 'Yes. A potted plant takes most of its water from the soil through its roots. It is like having a drink but no straw.' } },
              { text: { vi: 'Vì đất bị ướt quá.', en: 'Because the soil is too wet.' }, feedback: { vi: 'Ở trò chơi, đất ướt mà cây cắt rễ vẫn héo. Vấn đề là nước không đi vào cây được.', en: 'In the game the soil was wet and the plant with cut roots still wilted. The problem is that water cannot get into the plant.' } },
              { text: { vi: 'Vì lá hết nắng.', en: 'Because the leaves lost their sunlight.' }, feedback: { vi: 'Nắng vẫn chiếu vào lá. Cây héo vì thiếu nước, không phải thiếu nắng.', en: 'Sunlight still reaches the leaves. The plant wilts from lack of water, not lack of sunlight.' } }
            ],
            explain: { vi: 'Rễ là cửa để nước đi vào cây. Mất rễ là mất đường lấy nước.', en: 'Roots are the doorway for water. No roots means no way to get water.' } } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình cây trong bài là hình vẽ đơn giản. Cây thật có nhiều lá, nhiều rễ nhỏ và rất nhiều ống nhỏ trong thân. Các chấm và mũi tên chỉ để con nhìn thấy đường đi của nước và thức ăn. Trong hình, che tối là chấm thức ăn dừng ngay; cây thật còn dùng thức ăn dự trữ nên yếu dần.', en: 'The plant in the lesson is a simple drawing. A real plant has many leaves, many small roots and lots of tiny pipes in its stem. The dots and arrows only help you see where water and food go. In the drawing the food dots stop at once in the dark; a real plant lives on stored food and weakens slowly.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: Cây ở giữa. Rễ hút nước và giữ cây. Thân là ống dẫn. Lá làm thức ăn nhờ nắng. Hoa tạo quả và hạt. Hạt mọc thành cây mới.', en: 'Diagram: the plant in the middle. Roots take in water and hold the plant. The stem is a set of pipes. Leaves make food with sunlight. Flowers make fruits and seeds. A seed grows into a new plant.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Rễ hút nước và chất khoáng từ đất, và giữ cho cây đứng vững.', en: 'Roots take in water and minerals from the soil, and hold the plant firmly.' },
          { vi: 'Thân nâng cây lên và đưa nước, thức ăn đi khắp cây.', en: 'The stem holds the plant up and carries water and food around.' },
          { vi: 'Lá dùng nắng, nước và khí carbon dioxide để làm thức ăn cho cây.', en: 'Leaves use sunlight, water and carbon dioxide to make the plant\'s food.' },
          { vi: 'Hoa được thụ phấn rồi tạo quả và hạt. Hạt khoẻ mọc thành cây mới.', en: 'After pollination a flower makes fruit and seeds. A healthy seed grows into a new plant.' },
          { vi: 'Cây không ăn đất. Đất giữ cây và cho nước, chất khoáng.', en: 'Plants do not eat soil. Soil holds the plant and gives water and minerals.' }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-jobs', type: 'classify', kind: 'explain',
            prompt: { vi: 'Việc này là của bộ phận nào?', en: 'Which part does this job?' },
            buckets: [ { id: 'root', label: { vi: 'Rễ', en: 'Root' } }, { id: 'stem', label: { vi: 'Thân', en: 'Stem' } }, { id: 'leaf', label: { vi: 'Lá', en: 'Leaf' } }, { id: 'flower', label: { vi: 'Hoa', en: 'Flower' } } ],
            items: [
              { text: { vi: 'Hút nước từ đất', en: 'Takes in water from the soil' }, bucket: 'root', feedback: { vi: 'Rễ nằm trong đất nên hút được nước ở đó.', en: 'Roots are in the soil, so they take in the water there.' } },
              { text: { vi: 'Giữ cây đứng vững trong đất', en: 'Holds the plant firmly in the soil' }, bucket: 'root', feedback: { vi: 'Rễ bám vào đất như cái neo.', en: 'Roots grip the soil like an anchor.' } },
              { text: { vi: 'Đưa nước lên cao', en: 'Lifts water up high' }, bucket: 'stem', feedback: { vi: 'Thân có các ống nhỏ dẫn nước từ rễ lên lá.', en: 'The stem has tiny pipes that carry water from roots to leaves.' } },
              { text: { vi: 'Nâng lá và hoa lên', en: 'Holds leaves and flowers up' }, bucket: 'stem', feedback: { vi: 'Thân giúp lá đón được nắng.', en: 'The stem lets the leaves reach the sunlight.' } },
              { text: { vi: 'Làm ra thức ăn nhờ nắng', en: 'Makes food using sunlight' }, bucket: 'leaf', feedback: { vi: 'Lá là nhà bếp của cây.', en: 'The leaf is the plant\'s kitchen.' } },
              { text: { vi: 'Thoát hơi nước ra không khí', en: 'Lets water vapour out into the air' }, bucket: 'leaf', feedback: { vi: 'Hơi nước bay ra qua các lỗ nhỏ ở lá.', en: 'Water vapour escapes through tiny holes in the leaves.' } },
              { text: { vi: 'Tạo ra quả và hạt', en: 'Makes fruits and seeds' }, bucket: 'flower', feedback: { vi: 'Hoa tàn đi rồi quả và hạt lớn lên.', en: 'The flower fades and the fruit and seeds grow.' } }
            ],
            explain: { vi: 'Mỗi bộ phận có một việc riêng, và cả cây cần cả bốn bộ phận cùng làm việc.', en: 'Each part has its own job, and the plant needs all four working together.' } },

          { id: 'p-water-path', type: 'order', kind: 'explain',
            prompt: { vi: 'Nước đi qua cây theo thứ tự nào? Xếp từ đầu đến cuối.', en: 'In what order does water travel through a plant? Put it from start to end.' },
            items: [
              { text: { vi: 'Nước nằm trong đất', en: 'Water sits in the soil' } },
              { text: { vi: 'Rễ hút nước vào', en: 'Roots take the water in' } },
              { text: { vi: 'Thân đưa nước lên cao', en: 'The stem lifts the water up' } },
              { text: { vi: 'Lá dùng nước để làm thức ăn', en: 'Leaves use the water to make food' } }
            ],
            wrongFeedback: { vi: 'Hãy nghĩ: nước bắt đầu ở đâu? Ai hút nó vào? Ai đưa nó đi?', en: 'Think: where does the water start? Who takes it in? Who carries it?' },
            explain: { vi: 'Đất, rễ, thân, lá. Hình này theo dõi nước từ đất lên lá.', en: 'Soil, root, stem, leaf. This picture follows water from the soil up to the leaves.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bin nói: "Cây ăn đất nên đất trong chậu cứ vơi dần." Bin sai ở đâu?', en: 'Bin says: "Plants eat soil, so the soil in a pot slowly goes down." What is wrong?' },
            options: [
              { text: { vi: 'Cây không ăn đất. Lá tự làm thức ăn.', en: 'Plants do not eat soil. Leaves make the food.' }, correct: true, feedback: { vi: 'Đúng. Đất trong chậu gần như không vơi dù cây lớn lên rất nhiều.', en: 'Yes. The soil in the pot hardly goes down even when the plant grows a lot.' } },
              { text: { vi: 'Bin nói đúng rồi.', en: 'Bin is right.' }, feedback: { vi: 'Hãy nhớ hình chậu cây ở đầu bài: cây lớn lên nhiều mà mức đất trong chậu gần như không đổi. Nếu cây ăn đất thì đất phải vơi đi nhiều.', en: 'Remember the picture of the pot at the start: the plant grew a lot but the soil level in the pot hardly changed. If plants ate soil, it would go down a lot.' } },
              { text: { vi: 'Cây chỉ ăn phân bón, không ăn đất.', en: 'Plants only eat fertiliser, not soil.' }, feedback: { vi: 'Phân bón cho cây chất khoáng, chỉ cần ít thôi. Cây vẫn tự làm thức ăn ở lá. Có cây không bón phân vẫn lớn.', en: 'Fertiliser gives minerals, and only a little is needed. The plant still makes its food in the leaves. Plants can grow with no fertiliser at all.' } }
            ],
            explain: { vi: 'Thức ăn của cây do lá làm ra từ nước và khí carbon dioxide nhờ nắng.', en: 'A plant\'s food is made in the leaves from water and carbon dioxide, using sunlight.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Con cắt hết lá của một cây nhỏ. Cây vẫn có nắng và nước. Rồi sao?', en: 'You cut all the leaves off a small plant. It still has sun and water. What next?' },
            options: [
              { text: { vi: 'Cây yếu dần, vì không còn nhà bếp.', en: 'It gets weak, because the kitchen is gone.' }, correct: true, feedback: { vi: 'Đúng. Cây làm ít thức ăn hơn hẳn và dùng phần dự trữ trong lúc mọc lá mới, nên yếu dần.', en: 'Yes. The plant makes much less food and uses its stores while it grows new leaves, so it gets weak.' } },
              { text: { vi: 'Cây lớn nhanh hơn, vì rễ có nhiều nước hơn.', en: 'It grows faster, because the roots have more water.' }, feedback: { vi: 'Nước không đủ. Thức ăn cần cả nắng và lá để làm. Nước một mình không nuôi được cây.', en: 'Water is not enough. Making food needs sunlight and leaves. Water alone cannot feed the plant.' } },
              { text: { vi: 'Không sao, rễ sẽ làm thức ăn.', en: 'No problem, the roots will make the food.' }, feedback: { vi: 'Rễ hút nước, không làm thức ăn nhờ nắng. Rễ nằm dưới đất tối.', en: 'Roots take in water; they do not make food from sunlight. Roots are in the dark soil.' } }
            ],
            explain: { vi: 'Lá là nơi chính làm ra thức ăn. Mất lá là mất nhà bếp.', en: 'Leaves are where the food is made. No leaves means no kitchen.' } },

          { id: 'p-cup', type: 'mcq', kind: 'predict', figure: { svg: figCup,
              alt: { vi: 'Hai cốc nước màu xanh có một bông hoa trắng. Bên trái: lúc đầu cánh hoa trắng. Bên phải: vài giờ sau cánh hoa ngả xanh.', en: 'Two cups of blue water, each with a white flower. Left: petals white at the start. Right: a few hours later the petals turn blue.' } },
            prompt: { vi: 'Hoa trắng cắm trong nước màu xanh. Vài giờ sau, cánh hoa ngả xanh. Vì sao?', en: 'A white flower stands in blue water. A few hours later the petals turn blue. Why?' },
            options: [
              { text: { vi: 'Thân có ống đưa nước lên tới hoa.', en: 'The stem has pipes that carry water up to the flower.' }, correct: true, feedback: { vi: 'Đúng. Nước màu đi lên theo các ống trong thân, nên ta thấy đường đi của nước.', en: 'Yes. The coloured water climbs the pipes in the stem, so we can see where water goes.' } },
              { text: { vi: 'Cánh hoa hút màu từ không khí.', en: 'The petals take colour from the air.' }, feedback: { vi: 'Không khí không có màu xanh. Màu chỉ có trong nước ở cốc.', en: 'The air has no blue in it. The colour is only in the water in the cup.' } },
              { text: { vi: 'Nắng làm hoa đổi màu.', en: 'The sun changes the colour of the flower.' }, feedback: { vi: 'Con thử đặt thêm một cốc nước trong cạnh đó để kiểm tra: hoa trong nước trong không ngả xanh. Chỉ hoa trong nước màu mới đổi màu.', en: 'Try adding a glass of clear water beside it to check: that flower stays white. Only the flower in coloured water changes.' } }
            ],
            explain: { vi: 'Thân là ống dẫn nước. Màu giúp ta thấy nước đi lên.', en: 'The stem is a water pipe. The colour lets us see the water rising.' } },

          { id: 'p-eat', type: 'classify', kind: 'real-world',
            prompt: { vi: 'Món ăn này là bộ phận nào của cây?', en: 'Which part of the plant is this food?' },
            buckets: [ { id: 'root', label: { vi: 'Rễ', en: 'Root' } }, { id: 'stem', label: { vi: 'Thân', en: 'Stem' } }, { id: 'leaf', label: { vi: 'Lá', en: 'Leaf' } }, { id: 'fruit', label: { vi: 'Hoa hoặc quả', en: 'Flower or fruit' } } ],
            items: [
              { text: { vi: 'Củ cà rốt', en: 'Carrot' }, bucket: 'root', feedback: { vi: 'Cà rốt là rễ phình to, chứa thức ăn dự trữ.', en: 'A carrot is a swollen root that stores food.' } },
              { text: { vi: 'Củ khoai tây', en: 'Potato' }, bucket: 'stem', feedback: { vi: 'Khoai tây là phần thân phình to dưới đất. Trên củ có mắt, từ đó mọc cây mới.', en: 'A potato is a swollen stem underground. Its "eyes" can grow into new plants.' } },
              { text: { vi: 'Cây mía', en: 'Sugarcane' }, bucket: 'stem', feedback: { vi: 'Ta ép nước ngọt từ thân mía.', en: 'We press the sweet juice from the cane, which is the stem.' } },
              { text: { vi: 'Rau cải', en: 'Mustard greens' }, bucket: 'leaf', feedback: { vi: 'Ta ăn lá của rau cải.', en: 'We eat the leaves of mustard greens.' } },
              { text: { vi: 'Súp lơ', en: 'Cauliflower' }, bucket: 'fruit', feedback: { vi: 'Súp lơ là một chùm hoa non chưa nở.', en: 'Cauliflower is a cluster of young flowers that have not opened.' } },
              { text: { vi: 'Quả cà chua', en: 'Tomato' }, bucket: 'fruit', feedback: { vi: 'Cà chua là quả, bên trong có hạt.', en: 'A tomato is a fruit with seeds inside.' } }
            ],
            explain: { vi: 'Con ăn đủ các bộ phận của cây: rễ, thân, lá, hoa và quả.', en: 'We eat every part of plants: roots, stems, leaves, flowers and fruits.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Bà nhờ con giúp chăm vài chậu cây. Con hãy dùng điều đã học nhé.', en: 'Grandma asks you to help look after some plants. Use what you learned.' },
        questions: [
          { id: 'a-dark', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Chậu cây của bà để trong tủ tối, ngày nào cũng tưới nước. Lá nhợt dần. Con khuyên gì?', en: 'Grandma keeps a plant in a dark cupboard and waters it daily. The leaves slowly turn pale. What do you advise?' },
            options: [
              { text: { vi: 'Đưa cây ra chỗ có nắng.', en: 'Move it to a sunny place.' }, correct: true, feedback: { vi: 'Đúng. Cây có nước rồi, nhưng thiếu nắng nên lá không làm được thức ăn.', en: 'Yes. The plant has water, but without sunlight the leaves cannot make food.' } },
              { text: { vi: 'Tưới thêm thật nhiều nước.', en: 'Give it much more water.' }, feedback: { vi: 'Nước đã đủ. Tưới nhiều quá có thể làm rễ bị úng. Cây đang thiếu nắng.', en: 'There is enough water already. Too much can drown the roots. The plant is missing sunlight.' } },
              { text: { vi: 'Cắt bớt rễ cho nhẹ.', en: 'Cut off some roots to make it lighter.' }, feedback: { vi: 'Cắt rễ làm cây hút nước khó hơn. Điều đó không giúp lá có nắng.', en: 'Cutting roots makes taking in water harder. It does not give the leaves sunlight.' } }
            ],
            explain: { vi: 'Cây cần nắng, nước và khí cùng lúc. Hãy xem cây thiếu gì.', en: 'A plant needs sunlight, water and gas together. Find out which one is missing.' } },

          { id: 'a-fert', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bố rắc thật nhiều phân bón quanh gốc để cây lớn nhanh gấp đôi. Điều nào đúng?', en: 'Dad sprinkles lots of fertiliser around the plant so it will grow twice as fast. Which is true?' },
            options: [
              { text: { vi: 'Phân là thức ăn chính, càng nhiều càng tốt.', en: 'Fertiliser is the main food, more is better.' }, feedback: { vi: 'Phân chỉ cho chất khoáng, cây cần ít thôi. Thức ăn chính do lá làm ra.', en: 'Fertiliser only gives minerals, and a plant needs little. The main food is made by the leaves.' } },
              { text: { vi: 'Quá nhiều phân có thể làm hại rễ. Cây vẫn cần nắng và nước.', en: 'Too much fertiliser can hurt the roots. The plant still needs sun and water.' }, correct: true, feedback: { vi: 'Đúng. Chất khoáng chỉ cần một ít. Cây lớn nhanh khi có đủ nắng, nước và chất khoáng.', en: 'Yes. Minerals are needed only in small amounts. A plant grows well with enough sun, water and minerals.' } },
              { text: { vi: 'Phân có thể thay cho nắng.', en: 'Fertiliser can replace sunlight.' }, feedback: { vi: 'Không có gì thay được nắng. Không có nắng thì lá không làm được thức ăn.', en: 'Nothing replaces sunlight. With no sun the leaves cannot make food.' } }
            ],
            explain: { vi: 'Chất khoáng giúp cây khoẻ, nhưng chỉ cần ít. Nắng và nước vẫn quan trọng nhất.', en: 'Minerals help a plant stay healthy, but only a little is needed. Sun and water still matter most.' } },

          { id: 'a-moved', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Con chuyển cây từ vườn sang chậu mà làm đứt nhiều rễ. Ngày hôm sau cây héo. Con nên làm gì?', en: 'You move a plant from the garden into a pot and break many roots. Next day it wilts. What should you do?' },
            options: [
              { text: { vi: 'Tưới nhẹ và để chỗ mát, rễ mới sẽ mọc dần.', en: 'Water gently and keep it cool, new roots will grow slowly.' }, correct: true, feedback: { vi: 'Đúng. Ít rễ thì hút ít nước. Để cây ở chỗ mát giúp lá đỡ mất nước trong lúc rễ mới mọc.', en: 'Yes. Fewer roots take in less water. A cool spot helps the leaves lose less water while new roots grow.' } },
              { text: { vi: 'Để thật nhiều nắng cho cây nhanh khoẻ.', en: 'Put it in strong sun so it recovers fast.' }, feedback: { vi: 'Nắng gắt làm lá mất nước nhanh hơn trong lúc rễ chưa hút đủ. Cây héo thêm.', en: 'Strong sun makes the leaves lose water faster while the roots cannot take in enough. It wilts more.' } },
              { text: { vi: 'Không tưới nữa để rễ khỏi ướt.', en: 'Stop watering so the roots stay dry.' }, feedback: { vi: 'Cây cần nước để sống. Không có nước thì cây héo hơn.', en: 'A plant needs water to live. With no water it wilts even more.' } }
            ],
            explain: { vi: 'Rễ là đường lấy nước của cây. Khi rễ bị tổn thương, hãy giúp cây đỡ mất nước.', en: 'Roots are the plant\'s way to get water. When roots are hurt, help the plant lose less water.' } }
        ],
        mission: { vi: '**Thử ở nhà (nhờ người lớn):** Cắm một bông hoa trắng (hoặc cọng cần tây) vào cốc nước có pha vài giọt màu thực phẩm. Để chỗ sáng. Vài giờ sau, nhìn màu đi lên cánh hoa. Hoặc ngâm vài hạt đậu xanh qua đêm, đặt vào cốc có bông ẩm, rồi xem mỗi ngày: rễ nhú ra trước hay lá nhú ra trước?', en: '**Try at home (with a grown-up):** Put a white flower (or a celery stalk) in a cup of water with a few drops of food colouring. Keep it in a bright place. After a few hours look at the colour climbing up the petals. Or soak some mung beans overnight, put them in a cup with damp cotton, and look each day: does the root or the leaf come out first?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'root-job', front: { vi: 'Rễ làm những việc gì?', en: 'What jobs do roots do?' },
            back: { vi: 'Hút nước và chất khoáng từ đất. Giữ cho cây đứng vững.', en: 'They take in water and minerals from the soil. They hold the plant firmly.' } },
          { id: 'stem-job', front: { vi: 'Thân là gì đối với nước và thức ăn?', en: 'What is the stem for water and food?' },
            back: { vi: 'Là ống dẫn. Nước đi lên lá; thức ăn từ lá đi tới nơi cần, cả lên ngọn lẫn xuống rễ. Thân cũng nâng cây lên.', en: 'It is a set of pipes. Water goes up to the leaves; food goes from the leaves to where it is needed, up to shoots and down to roots. The stem also holds the plant up.' } },
          { id: 'leaf-job', front: { vi: 'Lá cần những gì để làm thức ăn?', en: 'What do leaves need to make food?' },
            back: { vi: 'Ánh sáng, nước và khí carbon dioxide. Thiếu một thứ là không làm được.', en: 'Sunlight, water and carbon dioxide. Without one of them, no food.' } },
          { id: 'no-soil', front: { vi: 'Cây có ăn đất không? Vì sao?', en: 'Do plants eat soil? Why or why not?' },
            back: { vi: 'Không. Lá tự làm thức ăn từ nước và khí carbon dioxide. Đất chỉ giữ cây và cho nước, chất khoáng.', en: 'No. Leaves make food from water and carbon dioxide. Soil only holds the plant and gives water and minerals.' } },
          { id: 'flower-job', front: { vi: 'Hoa, quả và hạt liên quan thế nào?', en: 'How are flower, fruit and seed connected?' },
            back: { vi: 'Hoa được thụ phấn rồi tạo quả và hạt. Quả bảo vệ hạt. Hạt khoẻ mọc thành cây mới.', en: 'After pollination a flower makes fruit and seeds. The fruit protects the seeds. A healthy seed grows into a new plant.' } },
          { id: 'cut-roots', front: { vi: 'Đất ướt mà cây cắt rễ vẫn héo. Vì sao?', en: 'The soil is wet but a plant with cut roots wilts. Why?' },
            back: { vi: 'Cây lấy phần lớn nước từ đất qua rễ. Mất rễ thì cây khó lấy đủ nước.', en: 'A plant takes most of its water from the soil through its roots. Without roots it cannot get enough.' } },
          { id: 'fertiliser', front: { vi: 'Phân bón cho cây gì? Có phải thức ăn chính không?', en: 'What does fertiliser give a plant? Is it the main food?' },
            back: { vi: 'Phân cho chất khoáng, cây cần ít thôi. Không phải thức ăn chính: thức ăn do lá làm ra.', en: 'It gives minerals, and only a little is needed. It is not the main food: the leaves make that.' },
            figure: { svg: figFlow, alt: { vi: 'Cây với nước đi lên và thức ăn đi xuống.', en: 'A plant with water going up and food going down.' } } },
          { id: 'potato', front: { vi: 'Củ cà rốt và củ khoai tây là bộ phận nào?', en: 'Which plant parts are a carrot and a potato?' },
            back: { vi: 'Cà rốt là rễ phình to. Khoai tây là thân phình to dưới đất.', en: 'A carrot is a swollen root. A potato is a swollen stem underground.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
