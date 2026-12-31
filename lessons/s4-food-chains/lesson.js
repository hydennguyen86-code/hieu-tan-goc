/* CHỜ ĐỐI CHIẾU SGK — s4-food-chains: Chuỗi thức ăn: ai ăn ai? (Khoa học 4, Chương trình GDPT 2018).
 * Biên soạn mới 100% văn bản, câu hỏi và hình SVG.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', GREEN = '#15803d', BLUE = '#1d4ed8', AMBER = '#b45309', RED = '#dc2626';

  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21, fw = opts.weight || 800, fill = opts.fill || INK, anc = opts.anchor || 'middle';
    var enFs = Math.max(18, opts.enSize || Math.round(fs * 0.85));
    var gap = Math.ceil(fs * 1.15);
    if (String(vi).trim().toLowerCase() === String(en).trim().toLowerCase()) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="' + fw + '" fill="' + fill + '">' + en + '</text></g>';
  }

  /* Hình sinh vật vẽ quanh gốc (0, 0), cao rộng khoảng 60. Bài học (lesson.js) và trò chơi (widgets.js) dùng chung một bộ hình. */
  var ICONS = (function () {
    function p(d, stroke, w, fill) { return ['path', { d: d, fill: fill || 'none', stroke: stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }]; }
    function c(x, y, r, fill, stroke, w) { return ['circle', { cx: x, cy: y, r: r, fill: fill, stroke: stroke || 'none', 'stroke-width': w || 0 }]; }
    function e(x, y, rx, ry, fill, stroke, w) { return ['ellipse', { cx: x, cy: y, rx: rx, ry: ry, fill: fill, stroke: stroke || 'none', 'stroke-width': w || 0 }]; }
    var G = '#15803d', D = '#1e293b', B = '#78350f';
    return {
      lua: [p('M-4,26 Q-6,-4 6,-20 Q16,-28 22,-12', G, 4), p('M-4,12 Q-20,4 -24,-12', G, 4), e(7, -19, 4, 7, '#facc15', B, 1.5), e(15, -21, 4, 7, '#facc15', B, 1.5), e(21, -14, 4, 7, '#facc15', B, 1.5), e(23, -4, 4, 7, '#facc15', B, 1.5)],
      co_cay: [p('M-4,26 Q-6,0 -20,-16 M0,26 Q-2,-4 0,-24 M4,26 Q6,2 20,-16 M-8,26 Q-14,14 -26,6 M8,26 Q14,14 26,6', G, 4.5)],
      rau: [['rect', { x: -5, y: 4, width: 10, height: 22, rx: 4, fill: '#f0fdf4', stroke: G, 'stroke-width': 2 }], e(-12, -2, 12, 16, '#4ade80', G, 2.5), e(12, -2, 12, 16, '#4ade80', G, 2.5), e(0, -8, 11, 17, '#86efac', G, 2.5), p('M0,6 L0,-18', G, 2)],
      rong: [p('M-14,26 Q-22,12 -14,2 Q-6,-10 -14,-24 M2,26 Q10,12 2,2 Q-6,-10 2,-26 M18,26 Q24,14 18,4 Q12,-6 18,-18', '#16a34a', 6)],
      beo: [e(-13, -2, 10, 6, '#4ade80', G, 2.5), e(7, -8, 10, 6, '#86efac', G, 2.5), e(15, 6, 9, 6, '#4ade80', G, 2.5), e(-4, 8, 8, 5, '#86efac', G, 2.5), p('M-28,22 q7,-7 14,0 t14,0 t14,0 t14,0', '#0284c7', 3)],
      tao: [c(-13, -3, 5, '#4ade80', G, 2), c(1, 7, 6, '#4ade80', G, 2), c(12, -9, 5, '#86efac', G, 2), c(-4, -15, 4, '#86efac', G, 2), c(16, 9, 4, '#4ade80', G, 2), c(-15, 13, 4, '#86efac', G, 2)],
      la: [p('M-24,16 Q-18,-24 24,-20 Q20,18 -24,16 Z', G, 3, '#4ade80'), p('M-28,22 L14,-12', G, 2.5)],
      chuot: [p('M-18,10 Q-32,10 -30,-6', '#475569', 3), e(-1, 6, 19, 13, '#94a3b8', '#475569', 2.5), e(18, 3, 11, 8, '#94a3b8', '#475569', 2.5), c(11, -8, 7, '#cbd5e1', '#475569', 2.5), c(21, 0, 2.2, D), c(29, 4, 2.4, '#f472b6')],
      ran: [p('M-26,16 Q-18,-14 -5,4 Q8,22 14,-4', '#65a30d', 9), e(17, -11, 9, 7, '#65a30d'), c(19, -13, 2, '#ffffff'), p('M26,-10 L32,-14 M26,-10 L32,-6', '#dc2626', 2)],
      sau: [p('M-18,10 L-18,17 M-6,10 L-6,17 M6,10 L6,17', '#365314', 2.5), c(-20, 4, 8, '#84cc16', '#365314', 2.5), c(-8, 2, 9, '#a3e635', '#365314', 2.5), c(5, 2, 9, '#84cc16', '#365314', 2.5), c(18, -2, 9, '#a3e635', '#365314', 2.5), p('M15,-10 L12,-19 M21,-10 L24,-19', '#365314', 2.5), c(21, -3, 2.2, D)],
      chauchau: [p('M-2,8 L4,20 M9,8 L15,20', '#3f6212', 3), e(-2, 3, 21, 7, '#a3e635', '#3f6212', 2.5), p('M-4,3 L-14,-17 L-24,19', '#3f6212', 4), c(20, -1, 7, '#a3e635', '#3f6212', 2.5), c(22, -3, 2.2, D), p('M22,-8 Q24,-20 32,-20', '#3f6212', 2.5)],
      chimse: [p('M-14,4 L-30,-4 L-26,10 Z', '#7c4a1e', 2.5, '#a16207'), e(-1, 5, 17, 13, '#d6a56a', '#7c4a1e', 2.5), p('M-9,3 Q0,15 9,3', '#7c4a1e', 2.5), c(14, -8, 9, '#d6a56a', '#7c4a1e', 2.5), c(17, -10, 2.2, D), p('M23,-9 L31,-6 L23,-3 Z', '#c2410c', 1, '#ea580c'), p('M-3,18 L-3,26 M5,18 L5,26', '#7c4a1e', 2.5)],
      co: [p('M-6,12 L-6,28 M3,12 L3,28', D, 2.5), p('M7,2 Q19,-8 11,-20', '#64748b', 9), p('M7,2 Q19,-8 11,-20', '#ffffff', 5), e(-4, 4, 17, 10, '#ffffff', '#64748b', 2.5), c(13, -22, 6, '#ffffff', '#64748b', 2.5), c(14, -23, 1.8, D), p('M19,-22 L31,-18', '#ea580c', 3.5)],
      cu: [p('M-14,-10 L-15,-26 L-5,-18 Z M14,-10 L15,-26 L5,-18 Z', '#5b3a1e', 2, '#b08968'), e(0, 4, 18, 22, '#b08968', '#5b3a1e', 2.5), e(0, 12, 10, 12, '#ede0d4'), c(-7, -7, 7.5, '#ffffff', '#5b3a1e', 2), c(7, -7, 7.5, '#ffffff', '#5b3a1e', 2), c(-7, -7, 3.4, D), c(7, -7, 3.4, D), p('M-3,0 L3,0 L0,7 Z', '#c2410c', 1, '#ea580c')],
      ech: [p('M-16,12 Q-32,18 -18,22 M16,12 Q32,18 18,22', '#15803d', 5), e(0, 8, 20, 13, '#4ade80', '#15803d', 2.5), c(-9, -7, 7, '#ffffff', '#15803d', 2.5), c(9, -7, 7, '#ffffff', '#15803d', 2.5), c(-9, -7, 3, D), c(9, -7, 3, D), p('M-9,9 Q0,16 9,9', '#15803d', 2.5)],
      tom: [p('M-16,14 Q-24,-14 2,-14 Q20,-13 20,0', '#c2410c', 14), p('M-16,14 Q-24,-14 2,-14 Q20,-13 20,0', '#fdba74', 10), p('M-16,-6 L-24,-9 M-7,-12 L-10,-20 M5,-13 L5,-21', '#c2410c', 2), p('M-16,18 L-27,24 M-16,18 L-10,27', '#c2410c', 4), p('M20,2 Q32,2 30,-20 M20,4 Q30,12 26,20', '#c2410c', 2), c(18, -6, 2.2, D)],
      canho: [p('M-14,2 L-28,-8 L-28,12 Z', '#0369a1', 2.5, '#38bdf8'), e(3, 2, 19, 11, '#38bdf8', '#0369a1', 2.5), c(13, -1, 2.4, D), p('M4,-3 Q8,2 4,7', '#0369a1', 2)],
      cabay: [p('M-10,2 L-28,-14 L-24,2 L-28,18 Z', '#c2410c', 2.5, '#fb923c'), e(4, 2, 16, 8, '#fdba74', '#c2410c', 2.5), c(13, 0, 2.2, D)],
      catre: [p('M-14,2 L-28,-6 L-28,10 Z', '#334155', 2.5, '#64748b'), e(2, 2, 21, 9, '#64748b', '#334155', 2.5), c(15, -1, 2, '#ffffff'), p('M22,1 Q30,-6 30,-14 M22,4 Q30,8 29,18', '#334155', 2)],
      oc: [p('M-22,18 L24,18', '#78350f', 7), c(-4, 3, 16, '#f59e0b', B, 2.5), p('M-4,3 q5,-6 8,1 q0,9 -9,8 q-11,-3 -7,-14', B, 2.5), p('M17,16 L21,2 M23,16 L29,4', '#78350f', 2.5)],
      bogay: [p('M-10,-22 Q14,-12 -3,2 Q-14,12 2,18', '#57534e', 5), c(5, 20, 6, '#78716c', '#292524', 2), c(7, 21, 1.6, '#ffffff'), p('M-14,-24 L-6,-24', '#292524', 3)]
    };
  })();

  /** Vẽ sinh vật id với tâm (cx, cy). */
  function I(id, cx, cy, k) {
    return '<g class="obj-' + id + '" transform="translate(' + cx + ',' + cy + ')' + (k ? ' scale(' + k + ')' : '') + '">' + ICONS[id].map(function (o) {
      return '<' + o[0] + Object.keys(o[1]).map(function (a) { return ' ' + a + '="' + o[1][a] + '"'; }).join('') + '/>';
    }).join('') + '</g>';
  }
  function drawSun(cx, cy) {
    return '<g class="obj-sun"><circle cx="' + cx + '" cy="' + cy + '" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="3"/></g>';
  }
  function L(x, y, vi, en, fill) { return T(x, y, vi, en, { size: 21, weight: 800, fill: fill || INK }); }
  /** Ba sinh vật nối bằng hai mũi tên: [id, vi, en] mỗi ô. */
  function chain3(list, colour) {
    return list.map(function (o, i) { return I(o[0], 66 + i * 134, 66) + L(66 + i * 134, 128, o[1], o[2]); }).join('') +
      arrow(106, 68, 158, 68, colour, 5) + arrow(240, 68, 292, 68, colour, 5);
  }

  /* Hook: pondweed and snail with a question mark (no arrow) */
  var picHook = card(I('rong', 96, 74) + L(96, 134, 'Rong rêu', 'Pondweed') + T(200, 88, '?', '?', { size: 42, weight: 800, fill: AMBER }) + I('oc', 304, 74) + L(304, 134, 'Ốc nhỏ', 'Small snail'), 176);

  /* Why chain 1 */
  var picPlant1 = card(drawSun(64, 48) + arrow(90, 58, 156, 82, '#ca8a04', 4) + I('la', 200, 92) + L(326, 40, 'Nước, khí', 'Water, air', BLUE) + arrow(300, 72, 240, 88, BLUE, 4) + L(200, 156, 'Lá cây tự làm thức ăn', 'Leaves make own food', GREEN), 198);
  var picPlant2 = card(I('rau', 66, 74) + arrow(104, 76, 156, 76, AMBER, 5) + I('sau', 200, 74) + arrow(242, 76, 292, 76, AMBER, 5) + I('chimse', 332, 74) + L(200, 140, 'Động vật phải ăn sinh vật khác', 'Animals eat other living things', AMBER), 182);

  /* Why chain 2 */
  var picArrow1 = card(chain3([['co_cay', 'Cỏ', 'Grass'], ['chauchau', 'Châu chấu', 'Grasshopper'], ['ech', 'Ếch', 'Frog']], GREEN), 170);
  var picArrow2 = card(I('lua', 76, 66) + I('rau', 200, 66) + I('rong', 324, 66) + L(76, 124, 'Lúa', 'Rice') + L(200, 124, 'Rau', 'Greens') + L(324, 124, 'Rong', 'Pondweed'), 166);

  /* Check 2 */
  var picCheckArrow = card(chain3([['rau', 'Rau cải', 'Greens'], ['sau', 'Sâu', 'Caterpillar'], ['chimse', 'Chim sẻ', 'Sparrow']], GREEN), 170);

  /* Why chain 3: many shrimps, one small fish, one egret */
  var picBal1 = card(I('tom', 50, 54) + I('tom', 112, 54) + I('tom', 50, 116) + I('tom', 112, 116) + arrow(150, 86, 192, 86, BLUE, 5) + I('canho', 230, 86) + arrow(264, 86, 300, 86, BLUE, 5) + I('co', 340, 84) + L(200, 176, 'Cá nhỏ ít: tôm có thể nhiều lên', 'Fewer fish: more shrimp at first', BLUE), 218);
  var picBal2 = card(I('canho', 92, 70) + arrow(134, 70, 236, 70, AMBER, 5) + I('co', 290, 68) + L(200, 136, 'Ít cá thì cò thiếu thức ăn', 'Few fish: the egret goes hungry', AMBER), 178);

  /* Practice connect: three loose cards, no arrows */
  var picPondCards = card([['catre', 'Cá trê', 'Catfish'], ['rong', 'Rong', 'Pondweed'], ['oc', 'Ốc bươu', 'Snail']].map(function (o, i) {
    return '<rect x="' + (12 + i * 130) + '" y="20" width="116" height="140" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' + I(o[0], 70 + i * 130, 64) + L(70 + i * 130, 118, o[1], o[2]);
  }).join(''), 180);

  /* Practice find-error: neutral colour, nothing marked */
  var picErrorChain = card(chain3([['chimse', 'Chim sâu', 'Warbler'], ['sau', 'Sâu xanh', 'Caterpillar'], ['la', 'Lá cam', 'Orange leaf']], INK), 170);

  /* Apply: jar with algae, larvae and one guppy (no arrows) */
  var picJar = card('<g class="obj-jar"><path d="M116,30 L284,30 L306,166 Q200,186 94,166 Z" fill="#e0f2fe" stroke="#92400e" stroke-width="5"/></g>' +
    I('tao', 146, 134) + I('bogay', 206, 74) + I('bogay', 246, 74) + I('cabay', 238, 138) + L(200, 210, 'Chum nước có tảo, bọ gậy, cá', 'Jar with algae, larvae, a fish', BLUE), 252);

  /* Summary map: 4 cards */
  var figMap = (function () {
    var box = function (i, colour, art, vi, en) { return '<g transform="translate(0,' + (i * 168) + ')"><rect x="14" y="12" width="372" height="156" rx="14" fill="#fff" stroke="' + colour + '" stroke-width="3"/>' + art + L(200, 122, vi, en, colour) + '</g>'; };
    return '<svg viewBox="0 0 400 684" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="684" rx="16" fill="#f8fafc"/>' +
      box(0, GREEN, drawSun(120, 58) + arrow(150, 60, 204, 60, '#ca8a04', 4) + I('la', 250, 60), 'Thực vật tự làm ra thức ăn', 'Plants make their own food') +
      box(1, BLUE, I('lua', 100, 58) + I('rau', 200, 58) + I('rong', 300, 58), 'Chuỗi bắt đầu từ thực vật', 'Chains start with plants') +
      box(2, AMBER, I('co_cay', 110, 58) + arrow(152, 60, 242, 60, AMBER, 5) + I('chauchau', 290, 58), 'Mũi tên: từ thức ăn tới con ăn', 'Arrow: from food to eater') +
      box(3, RED, I('chuot', 66, 58) + I('chuot', 132, 58) + arrow(176, 60, 252, 60, RED, 5) + I('ran', 304, 58), 'Một loài đổi, loài khác đổi theo', 'One changes, others change too') + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 's4-food-chains',
    version: 1,
    minutes: 20,
    summary: q('Từ cây xanh tới các loài vật, mũi tên chỉ đường đi của thức ăn và cho thấy vì sao cần giữ cân bằng.', 'From green plants to animals, arrows trace food paths and show why balance matters.'),

    terms: [
      { vi: 'chuỗi thức ăn', en: 'food chain', note: q('dãy sinh vật nối nhau bằng mũi tên chỉ ai là thức ăn của ai', 'linked living things showing who is food for whom') },
      { vi: 'mắt xích', en: 'link', note: q('mỗi sinh vật đứng ở một vị trí trong chuỗi thức ăn', 'each living thing in a food chain') },
      { vi: 'mũi tên thức ăn', en: 'food arrow', note: q('luôn đi từ sinh vật bị ăn tới con vật ăn nó', 'always points from food to the animal that eats it') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Chuỗi thức ăn trong tự nhiên Khoa học 4', 'Food chains in nature Grade 4 (Vietnamese)'),
        url: search('Khoa học 4 chuỗi thức ăn trong tự nhiên kết nối tri thức') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Vai trò của thực vật trong chuỗi thức ăn', 'Role of plants in food chains (Vietnamese)'),
        url: search('vai trò của thực vật trong chuỗi thức ăn lớp 4') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chuỗi thức ăn cho học sinh tiểu học (tiếng Anh)', 'Food chains for kids (English)'),
        url: search('food chains for kids primary science') }
    ],

    steps: {
      hook: {
        scenario: q('Trong ao có rong rêu và ốc nhỏ ăn rong rêu. Ta nối hai sinh vật này bằng một mũi tên.', 'In a pond, a small snail eats pondweed. We connect them with one arrow.'),
        figure: { svg: picHook, alt: q('Bên trái là rong rêu, bên phải là ốc nhỏ, ở giữa là dấu hỏi.', 'Pondweed on the left, small snail on the right, question mark between them.') },
        prompt: q('Mũi tên trong chuỗi thức ăn chỉ từ đâu sang đâu?', 'Which way does the food-chain arrow point?'),
        options: [
          { text: q('Từ ốc nhỏ sang rong rêu', 'From snail to pondweed') },
          { text: q('Từ rong rêu sang ốc nhỏ', 'From pondweed to snail') },
          { text: q('Vẽ hai chiều qua lại nhau', 'Both ways back and forth') }
        ],
        answer: 1,
        reveal: q('Mũi tên chỉ từ rong rêu sang ốc nhỏ, vì thức ăn đi từ rong rêu vào bụng ốc. Hôm nay con sẽ tự xếp chuỗi thức ăn ở nhiều nơi sống quen thuộc.', 'The arrow points from pondweed to snail, because food goes from pondweed into the snail. Today you will build food chains in familiar habitats.')
      },

      explore: {
        intro: q('Con chọn từng nơi sống để xếp đúng chuỗi thức ăn, rồi sang thẻ **Đoán trước** xem chuyện gì xảy ra khi mất rắn.', 'Pick each habitat to build its food chain, then switch to **Predict first** to see what happens without snakes.'),
        widget: 's4-food-chains/build',
        tasks: [
          { id: 'build-two', auto: true, text: q('Xếp đúng ít nhất 2 chuỗi thức ăn ở các nơi sống khác nhau.', 'Build at least 2 food chains correctly in different habitats.') },
          { id: 'predict-snake', auto: true, text: q('Sang mục Đoán trước: ở ruộng lúa, bắt hết rắn thì lúc đầu số chuột thế nào? Chọn rồi bấm Xem kết quả.', 'In Predict first: in a rice field, if all snakes are removed, what happens to mice at first? Pick and press View result.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Mọi sinh vật đều cần thức ăn, nhưng cách tìm thức ăn của cây và con vật rất khác nhau.', 'All living things need food, yet plants and animals get it very differently.') },
          { type: 'chain', title: q('Cây tự làm thức ăn, động vật phải ăn', 'Plants make food, animals eat'), items: [
            { svg: picPlant1, alt: q('Ánh sáng Mặt Trời, nước và khí đi vào lá cây để tự làm thức ăn.', 'Sunlight, water and air reach green leaves to make food.'),
              text: q('Thực vật dùng ánh sáng, nước và khí các-bô-níc tự làm thức ăn.', 'Plants use sunlight, water and carbon dioxide to make food.') },
            { svg: picPlant2, alt: q('Mũi tên từ rau sang con sâu, từ con sâu sang con chim.', 'Arrows from greens to a caterpillar and from the caterpillar to a bird.'),
              text: q('Động vật không tự làm được nên phải ăn cây hoặc con vật khác.', 'Animals cannot make food, so they eat plants or other animals.') }
          ] },
          { type: 'check', question: { id: 'c-plant-food', type: 'mcq',
            prompt: q('Cây xanh có thức ăn để lớn lên bằng cách nào?', 'How do green plants get food to grow?'),
            options: [
              { text: q('Tự làm nhờ nắng, nước và khí', 'Make it using sun, water and air'), correct: true, feedback: q('Đúng rồi! Lá cây dùng ánh sáng Mặt Trời, nước và khí các-bô-níc để tự làm ra thức ăn.', 'Right! Leaves use sunlight, water and carbon dioxide to make their own food.') },
              { text: q('Hút thức ăn có sẵn từ trong đất', 'Absorb ready-made food from soil'), feedback: q('Rễ cây chỉ hút nước và muối khoáng từ đất. Con nhớ lại bộ phận nào dùng ánh nắng để tạo thức ăn.', 'Roots only take in water and minerals from soil. Recall which part uses sunlight to make food.') },
              { text: q('Ăn các loài sâu nhỏ đậu trên lá', 'Eat small caterpillars on leaves'), feedback: q('Sâu là con ăn lá cây chứ cây không ăn sâu. Cây xanh có cách tự tạo ra thức ăn riêng.', 'Caterpillars eat leaves, not the other way around. Green plants make food themselves.') }
            ],
            explain: q('Thực vật tự làm ra thức ăn nhờ ánh sáng Mặt Trời, nước và khí các-bô-níc.', 'Plants make their own food using sunlight, water and carbon dioxide.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cây lấy thức ăn có sẵn từ đất.”** Không phải. Đất cung cấp nước và muối khoáng, còn lá cây tự tạo thức ăn nhờ ánh sáng Mặt Trời.', '**“Plants eat soil.”** Not true. Soil gives water and minerals, while leaves make food using sunlight.') },
          { type: 'chain', title: q('Hướng mũi tên trong chuỗi thức ăn', 'Arrow direction in a food chain'), items: [
            { svg: picArrow1, alt: q('Cỏ mũi tên sang châu chấu, châu chấu mũi tên sang ếch.', 'Grass with arrow to grasshopper, grasshopper with arrow to frog.'),
              text: q('Mũi tên đi từ **thức ăn** sang **con vật ăn nó**.', 'Arrows point from **food** to **the animal eating it**.') },
            { svg: picArrow2, alt: q('Lúa, rau và rong: ba thực vật có thể đứng đầu chuỗi.', 'Rice, greens and pondweed: three plants that can start a chain.'),
              text: q('Chuỗi thức ăn thường bắt đầu bằng thực vật.', 'Food chains usually start with green plants.') }
          ] },
          { type: 'check', question: { id: 'c-arrow-read', type: 'mcq',
            prompt: q('Nhìn chuỗi Rau cải → Sâu → Chim sẻ. Con vật nào ăn con sâu?', 'Look at Greens → Caterpillar → Sparrow. Which animal eats the caterpillar?'),
            figure: { svg: picCheckArrow, alt: q('Rau cải mũi tên sang sâu, sâu mũi tên sang chim sẻ.', 'Greens arrow to caterpillar, caterpillar arrow to sparrow.') },
            options: [
              { text: q('Cây rau cải', 'The green plant'), feedback: q('Mũi tên đi từ rau cải sang sâu, nghĩa là sâu ăn rau cải. Con nhìn mũi tên đi ra từ con sâu.', 'The arrow goes from greens to caterpillar, so the caterpillar eats greens. Follow the arrow leaving the caterpillar.') },
              { text: q('Con chim sẻ', 'The sparrow'), correct: true, feedback: q('Đúng rồi! Mũi tên đi từ sâu sang chim sẻ nghĩa là sâu là thức ăn của chim sẻ.', 'Right! The arrow from caterpillar to sparrow means the sparrow eats the caterpillar.') },
              { text: q('Cả rau cải và chim sẻ', 'Both greens and sparrow'), feedback: q('Rau cải là thực vật, không ăn sâu. Con xem đầu nhọn mũi tên xuất phát từ sâu chỉ vào ai.', 'Greens are plants and do not eat insects. Look where the arrow from the caterpillar points.') }
            ],
            explain: q('Mũi tên đi từ sâu sang chim sẻ nên chim sẻ ăn sâu.', 'The arrow points from caterpillar to sparrow, so the sparrow eats the caterpillar.') } },
          { type: 'chain', title: q('Khi một mắt xích ít đi', 'When one link drops'), items: [
            { svg: picBal1, alt: q('Bốn con tôm, một con cá nhỏ và một con cò nối bằng mũi tên.', 'Four shrimps, one small fish and one egret joined by arrows.'),
              text: q('Cá nhỏ ít đi, lúc đầu tôm có thể nhiều lên.', 'With fewer small fish, shrimp may increase at first.') },
            { svg: picBal2, alt: q('Mũi tên từ một con cá nhỏ sang con cò trắng.', 'Arrow from one small fish to an egret.'),
              text: q('Cò thiếu mồi nên có thể ít đi hoặc bay nơi khác.', 'Egrets lack food and may drop or fly elsewhere.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Mũi tên chỉ từ con ăn sang con bị ăn.”** Ngược rồi. Mũi tên chỉ đường đi của thức ăn, nên đi từ vật bị ăn sang con ăn nó.', '**“Arrows point from eater to food.”** Backwards. Arrows trace where food goes, from food to eater.') },
          { type: 'callout', kind: 'model', text: q('Chuỗi thức ăn chỉ vẽ một nhánh đơn giản để dễ hiểu. Ngoài tự nhiên, mỗi loài có thể ăn nhiều loại thức ăn.', 'A food chain shows one simple path. In nature, an animal may eat several kinds of food.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ 4 thẻ: thực vật tự làm thức ăn; chuỗi bắt đầu từ thực vật; mũi tên đi từ thức ăn tới con ăn; mất một loài làm loài khác đổi theo.', 'Map of 4 cards: plants make food; chains start with plants; arrows go from food to eater; losing one affects others.'),
          caption: q('Bốn ý chính của chuỗi thức ăn.', 'Four key ideas of food chains.') },
        keyPoints: [
          { svg: picPlant1, alt: q('Cây xanh tự làm thức ăn.', 'Plant making food.'), text: q('Thực vật tự làm ra thức ăn.', 'Plants make their own food.') },
          { svg: picArrow2, alt: q('Lúa, rau và rong.', 'Rice, greens and pondweed.'), text: q('Chuỗi thường bắt đầu từ thực vật.', 'Chains usually start with plants.') },
          { svg: picArrow1, alt: q('Cỏ mũi tên sang châu chấu sang ếch.', 'Grass to grasshopper to frog.'), text: q('Mũi tên từ thức ăn sang con ăn.', 'Arrows point from food to eater.') },
          { svg: picBal1, alt: q('Tôm, cá nhỏ, cò trắng.', 'Shrimp, fish, egret.'), text: q('Mất một mắt xích, mắt xích khác đổi.', 'Losing one link affects others.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Lên lớp trên, con sẽ học bài Hệ sinh thái để xem nhiều chuỗi thức ăn đan vào nhau thành lưới thức ăn.', 'In higher grades, Ecosystems shows how many food chains connect into a food web.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-first-link', type: 'mcq', kind: 'connect',
            prompt: q('Trong đầm nước có cá trê, rong nước và ốc bươu. Sinh vật nào đứng đầu chuỗi thức ăn?', 'In a marsh live catfish, pondweed and snails. Which living thing starts the food chain?'),
            figure: { svg: picPondCards, alt: q('Ba thẻ rời không có mũi tên: Cá trê, Rong nước, Ốc bươu.', 'Three separate cards without arrows: Catfish, Pondweed, Snail.') },
            options: [
              { text: q('Cá trê vì thân to nhất', 'Catfish as it is the largest'), feedback: q('Con to nhất không đứng đầu chuỗi. Con tìm sinh vật biết tự làm thức ăn nhờ ánh nắng.', 'The largest animal does not start the chain. Find the living thing that makes food using sunlight.') },
              { text: q('Ốc bươu vì ăn được rong', 'Snail because it eats pondweed'), feedback: q('Ốc bươu phải ăn loài khác nên không tự tạo thức ăn được. Sinh vật nào làm thức ăn cho ốc?', 'Snails eat other things and cannot make food. What does the snail eat?') },
              { text: q('Rong nước vì là thực vật', 'Pondweed because it is a plant'), correct: true, feedback: q('Đúng rồi! Rong nước là thực vật, tự làm ra thức ăn nên đứng đầu chuỗi.', 'Right! Pondweed is a plant that makes its own food, so it starts the chain.') }
            ],
            explain: q('Rong nước tự làm thức ăn nhờ ánh nắng nên đứng đầu chuỗi: Rong nước → Ốc bươu → Cá trê.', 'Pondweed makes its own food using sunlight, starting the chain: Pondweed → Snail → Catfish.') },

          { id: 'p-arrow-error', type: 'mcq', kind: 'find-error',
            prompt: q('An vẽ chuỗi thức ăn ở vườn là Chim sâu → Sâu xanh → Lá cam. An vẽ sai ở đâu?', 'An drew a garden chain as Warbler → Caterpillar → Orange leaf. What is wrong with it?'),
            figure: { svg: picErrorChain, alt: q('Chim sâu mũi tên sang sâu xanh, sâu xanh mũi tên sang lá cam.', 'Bird with arrow to caterpillar, caterpillar with arrow to orange leaf.') },
            options: [
              { text: q('Vẽ ngược chiều mũi tên thức ăn', 'The food arrows point backwards'), correct: true, feedback: q('Chuẩn rồi! Lá cam là thức ăn của sâu xanh, sâu xanh là thức ăn của chim sâu nên phải vẽ ngược lại.', 'Spot on! Leaves feed caterpillars and caterpillars feed birds, so arrows must go the other way.') },
              { text: q('Chim sâu không ăn loài sâu xanh', 'Warblers never eat caterpillars'), feedback: q('Chim sâu có ăn sâu xanh. Con đọc từng cặp trong chuỗi xem: cái nào là thức ăn của cái nào?', 'Warblers do eat caterpillars. Read each pair in the chain: which one is food for the other?') },
              { text: q('Chuỗi chỉ có ba mắt xích nên thiếu', 'Three links are too few for a chain'), feedback: q('Chuỗi có ba mắt xích vẫn được. Con đọc từng cặp trong chuỗi xem có đúng không.', 'A chain can have three links. Read each pair in the chain and see if it is right.') }
            ],
            explain: q('Chuỗi đúng phải là Lá cam → Sâu xanh → Chim sâu, đi từ thức ăn sang con vật ăn nó.', 'The right chain is Orange leaf → Caterpillar → Bird, from food to eater.') },

          { id: 'p-two-chains', type: 'mcq', kind: 'explain',
            prompt: q('Mai viết Lúa → Gà → Người. Lan viết Lúa → Châu chấu → Gà → Người. Ai viết đúng?', 'Mai writes Rice → Chicken → Person. Lan writes Rice → Grasshopper → Chicken → Person. Who is right?'),
            options: [
              { text: q('Chỉ Mai, vì chuỗi phải ngắn', 'Only Mai, since chains must be short'), feedback: q('Một chuỗi có thể có ba hay bốn mắt xích. Con đọc từng mũi tên trong chuỗi của Lan xem.', 'A chain can have three or four links. Read each arrow in Lan’s chain.') },
              { text: q('Chỉ Lan, vì gà không ăn thóc', 'Only Lan, as chickens do not eat rice'), feedback: q('Con nhớ xem người nuôi gà thường rải gì cho gà ăn.', 'Think what people often scatter for chickens to eat.') },
              { text: q('Cả hai, vì gà ăn thóc và châu chấu', 'Both, as chickens eat both foods'), correct: true, feedback: q('Đúng rồi! Gà ăn được nhiều thứ nên có mặt trong nhiều chuỗi.', 'Right! Chickens eat many things, so they belong to many chains.') }
            ],
            explain: q('Một con vật có thể ăn nhiều loại thức ăn, nên nó nằm trong nhiều chuỗi khác nhau.', 'One animal may eat several foods, so it can be in several chains.') },

          { id: 'p-whatif-frog', type: 'mcq', kind: 'what-if',
            prompt: q('Bãi cỏ có chuỗi Cỏ → Châu chấu → Ếch. Nếu ếch bị bắt gần hết, lúc đầu cỏ có thể thế nào?', 'A meadow has Grass → Grasshopper → Frog. If most frogs are caught, what may happen to the grass at first?'),
            options: [
              { text: q('Nhiều lên, vì ít con vật giẫm cỏ', 'More grass, as fewer animals step on it'), feedback: q('Ếch nhỏ có làm hỏng nhiều cỏ không? Con xem con vật nào trong chuỗi ăn cỏ.', 'Do small frogs harm much grass? See which animal in the chain eats grass.') },
              { text: q('Ít đi, vì có nhiều châu chấu ăn cỏ', 'Less grass, as more grasshoppers eat it'), correct: true, feedback: q('Đúng rồi! Bớt ếch thì châu chấu nhiều lên, cỏ bị ăn nhiều hơn.', 'Right! With fewer frogs there are more grasshoppers, and they eat more grass.') },
              { text: q('Như cũ, vì ếch không ăn cỏ', 'The same, as frogs do not eat grass'), feedback: q('Ếch không ăn cỏ, nhưng ếch ăn con gì? Con đi tiếp theo mũi tên xem.', 'Frogs do not eat grass, but what do they eat? Follow the arrows.') }
            ],
            explain: q('Ít ếch thì lúc đầu châu chấu có thể nhiều lên và ăn nhiều cỏ hơn. Mắt xích ở xa cũng bị ảnh hưởng.', 'With fewer frogs, grasshoppers may increase at first and eat more grass. Even a link further away is affected.') }
        ]
      },

      apply: {
        intro: q('Hiểu chuỗi thức ăn giúp con người bảo vệ mùa màng và giữ nhà sạch muỗi mà không phá hỏng thiên nhiên.', 'Knowing food chains helps people protect crops and have fewer mosquitoes without harming nature.'),
        figure: { svg: picJar,
          alt: q('Chum nước mưa có tảo, bọ gậy và một con cá bảy màu bơi bên trong.', 'Rainwater jar with algae, mosquito larvae and a guppy inside.'),
          caption: q('Thả cá bảy màu trong chum nước.', 'Keeping guppies in a rainwater jar.') },
        questions: [
          { id: 'a-owl-field', type: 'mcq', kind: 'real-world',
            prompt: q('Có người đuổi cú mèo vì sợ xui. Theo chuỗi Lúa → Chuột → Cú mèo, vì sao nên để cú ở lại?', 'Some people chase owls away, thinking they bring bad luck. From Rice → Mouse → Owl, why should owls stay?'),
            options: [
              { text: q('Cú bắt bớt chuột phá lúa', 'Owls catch mice that eat the rice'), correct: true, feedback: q('Chính xác! Cú săn chuột nên chuột khó tăng quá nhiều. Cú không mang lại xui xẻo.', 'Exactly! Owls hunt mice, so mice cannot grow too many. Owls do not bring bad luck.') },
              { text: q('Cú ăn lúa rụng nên ruộng sạch', 'Owls eat fallen rice and tidy up'), feedback: q('Con xem mũi tên chỉ vào cú mèo đi ra từ sinh vật nào.', 'Look at the arrow that points to the owl. Where does it come from?') },
              { text: q('Cú bắt hết chuột, không sót con nào', 'Owls catch every single mouse'), feedback: q('Nếu hết sạch chuột thì cú còn gì để ăn? Con nghĩ lại điều cú làm được.', 'If every mouse were gone, what would owls eat? Think again about what owls can do.') }
            ],
            explain: q('Cú mèo ăn chuột nên giúp chuột không tăng quá nhiều, lúa bớt bị phá.', 'Owls eat mice, which keeps mice from growing too many and protects the rice.') },

          { id: 'a-fish-jar', type: 'mcq', kind: 'real-world',
            prompt: q('Chum nước lớn không đậy kín được. Bọ gậy trong chum ăn tảo; người lớn thả cá bảy màu ăn bọ gậy. Chuỗi nào đúng?', 'A big water jar cannot be covered. Mosquito larvae in it eat algae; adults add guppies that eat the larvae. Which chain is right?'),
            options: [
              { text: q('Cá bảy màu → Bọ gậy → Tảo', 'Guppy → Larvae → Algae'), feedback: q('Con đọc thử một mũi tên: từ thức ăn tới con ăn nó. Bọ gậy có ăn cá không?', 'Read one arrow: from food to eater. Do larvae eat the fish?') },
              { text: q('Tảo → Bọ gậy → Cá bảy màu', 'Algae → Larvae → Guppy'), correct: true, feedback: q('Chuẩn rồi! Tảo là thức ăn của bọ gậy, bọ gậy là thức ăn của cá.', 'Spot on! Algae feed the larvae, and the larvae feed the fish.') },
              { text: q('Bọ gậy → Tảo → Cá bảy màu', 'Larvae → Algae → Guppy'), feedback: q('Bọ gậy có phải thức ăn của tảo không? Con đọc lại xem con nào ăn gì.', 'Are larvae food for algae? Read again who eats what.') }
            ],
            explain: q('Tảo tự làm ra thức ăn nhờ ánh sáng nên đứng đầu: Tảo → Bọ gậy → Cá bảy màu. Ít bọ gậy thì ít muỗi.', 'Algae make their own food using light, so they come first: Algae → Larvae → Guppy. Fewer larvae means fewer mosquitoes.') }
        ],
        mission: q('Con cùng người lớn quan sát cây cối ở sân trường hoặc công viên (chỉ nhìn, không bắt hay chạm con vật) và kể một chuỗi thức ăn 3 mắt xích.', 'With an adult, observe plants and animals in a park (just look, never catch or touch) and name a 3-link food chain.')
      },

      review: {
        cards: [
          { id: 'r-plant', front: q('Thực vật lấy thức ăn từ đâu?', 'Where do plants get their food?'),
            back: q('Lá cây tự làm ra thức ăn nhờ ánh sáng Mặt Trời, nước và khí các-bô-níc.', 'Green leaves make their own food using sunlight, water and carbon dioxide.'),
            figure: { svg: picPlant1, alt: q('Ánh sáng, nước, khí giúp lá cây tự làm thức ăn.', 'Sunlight, water and air help leaves make food.') } },
          { id: 'r-first', front: q('Chuỗi thức ăn thường bắt đầu bằng nhóm sinh vật nào?', 'What kind of living thing usually starts a food chain?'),
            back: q('Thực vật (như lúa, cỏ, rau, rong, bèo) vì chúng tự làm ra thức ăn.', 'Plants (like rice, grass, greens, pondweed) because they make their own food.') },
          { id: 'r-arrow', front: q('Mũi tên trong chuỗi thức ăn có ý nghĩa gì?', 'What does an arrow mean in a food chain?'),
            back: q('Chỉ chiều đi của thức ăn: từ sinh vật bị ăn sang con vật ăn nó.', 'It shows the path of food: from the living thing eaten to the animal eating it.'),
            figure: { svg: picArrow1, alt: q('Cỏ mũi tên sang châu chấu sang ếch.', 'Grass arrow to grasshopper arrow to frog.') } },
          { id: 'r-remove', front: q('Nếu một loài săn mồi bị bắt gần hết, con mồi của nó lúc đầu ra sao?', 'If a predator is mostly removed, what happens to its prey at first?'),
            back: q('Lúc đầu con mồi bớt kẻ săn bắt nên số lượng có thể tăng lên.', 'With fewer predators, prey numbers may increase at first.') },
          { id: 'r-protect', front: q('Vì sao không nên bắt hết rắn, ếch hay cú mèo ngoài đồng?', 'Why should we avoid removing snakes, frogs or owls from fields?'),
            back: q('Vì chúng giúp giữ cân bằng tự nhiên, hạn chế chuột và sâu bọ tăng quá nhiều.', 'They help keep natural balance by limiting mice and insect pests.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
