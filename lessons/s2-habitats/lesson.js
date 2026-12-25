/* [Claude] s2-habitats · Cây và con vật sống ở đâu? (grade 2, Tự nhiên và Xã hội). docs/LOP1-LOP2.md §3.6.
 * Topic from the TN&XH 2 programme (GDPT 2018), "Thực vật và động vật" (môi trường sống). CHỜ ĐỐI CHIẾU SGK: lesson name,
 * lesson number and the book's wording ("môi trường sống", "sống trên cạn", "sống dưới nước", "vừa trên cạn vừa dưới nước")
 * have not been checked against the Kết nối tri thức book (no TN&XH 2 book in Book Source on 06/12/2026).
 * Classification used here and in the widget: vịt = "cả hai" (swims with webbed feet, walks, sleeps and lays eggs on land);
 * ếch = "cả hai"; tôm, cua, cá = "dưới nước" (tôm, cua are not fish); sen, bèo tây = "dưới nước"; gà, mèo, cây bàng = "trên cạn".
 * Draft text by Gemini (gemini-3-bai.md, s2-habitats), adapted to the schema and checked by Claude.
 * Ideas (not text) from CK-12 2nd Grade for Utah SEEd (CC BY-NC): 2.2.1 Different Habitats (PDF p.47–48) and
 * 2.2.2 Structure and Function (PDF p.58).
 * Grade 2: answers are picture buttons (2–3 each); pictures never give the answer away (no red/green marks; the
 * find-error answers use the same grey marks).
 * Drawings of the animals and plants come from the widget (KL.widgets['s2-habitats/sort'].draw), so they match.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var D = KL.widgets['s2-habitats/sort'].draw, th = D.thing, g = D.g;
  var INK = '#1e293b', GREY = '#475569', SKIN = '#fcd9b6', LINE = '#9a3412';
  var WATER = '#bae6fd', GRASS = '#bbf7d0', SKY = '#e0f2fe', SAND = '#fef3c7';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function lab(x, y, vi, en, size) { return T(x, y, vi, en, { size: size || 26, weight: 800, fill: INK }); }
  function ask(x, y) { return T(x, y, '?', '?', { size: 56, weight: 800, fill: GREY }); }

  /* ---------- small drawing kit ---------- */
  /** grey "equals" / "not equals" marks between two pictures (grey on purpose: no right/wrong colour) */
  function eq(x, y) { return '<path d="M' + (x - 12) + ',' + (y - 6) + ' h24 M' + (x - 12) + ',' + (y + 6) + ' h24" stroke="' + GREY + '" stroke-width="5" stroke-linecap="round"/>'; }
  function neq(x, y) { return eq(x, y) + '<path d="M' + (x + 8) + ',' + (y - 16) + ' L' + (x - 8) + ',' + (y + 16) + '" stroke="' + GREY + '" stroke-width="5" stroke-linecap="round"/>'; }
  function tick(x, y) { return '<path d="M' + (x - 18) + ',' + y + ' L' + (x - 5) + ',' + (y + 14) + ' L' + (x + 20) + ',' + (y - 16) + '" stroke="' + GREY + '" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y) { return '<path d="M' + (x - 16) + ',' + (y - 16) + ' L' + (x + 16) + ',' + (y + 16) + ' M' + (x + 16) + ',' + (y - 16) + ' L' + (x - 16) + ',' + (y + 16) + '" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round"/>'; }
  /** a child standing on (x, y + 40*s); arms: 'down' | 'up' (pointing up-left) | 'point' (pointing right) | 'climb'; back: seen from behind */
  function kid(x, y, s, shirt, arms, back) {
    var A = arms === 'point' ? 'M-10,-12 L-18,10 M10,-12 L34,-20' : arms === 'up' ? 'M-10,-12 L-26,-34 M10,-12 L26,-34' : arms === 'climb' ? 'M-10,-12 L-14,-40 M10,-12 L14,-40' : 'M-10,-12 L-18,10 M10,-12 L18,10';
    var face = back ? '<path d="M-12,-32 Q0,-50 12,-32 Q12,-20 0,-19 Q-12,-20 -12,-32 Z" fill="#1e293b"/>' :
      '<path d="M-12,-32 Q0,-48 12,-32 Q6,-40 -12,-32 Z" fill="#1e293b"/><circle cx="-4" cy="-30" r="1.8" fill="' + INK + '"/><circle cx="4" cy="-30" r="1.8" fill="' + INK + '"/><path d="M-4,-24 Q0,-21 4,-24" stroke="' + LINE + '" stroke-width="1.8" fill="none"/>';
    return g(x, y, s, '<path d="' + A + '" stroke="' + SKIN + '" stroke-width="6" stroke-linecap="round" fill="none"/>' +
      '<path d="M-5,12 L-7,40 M5,12 L7,40" stroke="#334155" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="-12" y="-17" width="24" height="31" rx="7" fill="' + (shirt || '#2563eb') + '"/>' +
      '<circle cx="0" cy="-30" r="12" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/>' + face);
  }
  function bin(x, y, s) { return g(x, y, s, '<path d="M-16,-18 L16,-18 L12,24 L-12,24 Z" fill="#16a34a" stroke="#14532d" stroke-width="3" stroke-linejoin="round"/><rect x="-20" y="-25" width="40" height="8" rx="3" fill="#15803d" stroke="#14532d" stroke-width="2.5"/><path d="M-6,-10 L-5,16 M6,-10 L5,16" stroke="#bbf7d0" stroke-width="2.5"/>'); }
  function bottle(x, y, r) { return g(x, y, 1, '<g transform="rotate(' + (r || 0) + ')"><rect x="-16" y="-7" width="26" height="14" rx="5" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/><rect x="10" y="-4" width="8" height="8" rx="2" fill="#2563eb"/></g>'); }
  function wrapper(x, y) { return '<path d="M' + (x - 12) + ',' + (y - 6) + ' l24,-4 l-2,14 l-24,4 Z" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>'; }
  function nest(x, y, s) {
    return g(x, y, s, '<circle cx="-9" cy="-6" r="8" fill="#fde047" stroke="#a16207" stroke-width="2"/><circle cx="9" cy="-6" r="8" fill="#fde047" stroke="#a16207" stroke-width="2"/>' +
      '<path d="M-14,-6 l-6,2 l6,2 Z M4,-6 l-6,2 l6,2 Z" fill="#f97316"/><circle cx="-10" cy="-9" r="1.6" fill="' + INK + '"/><circle cx="8" cy="-9" r="1.6" fill="' + INK + '"/>' +
      '<path d="M-24,-2 Q0,22 24,-2 Z" fill="#a16207" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/><path d="M-18,4 L16,0 M-12,10 L12,6" stroke="#78350f" stroke-width="2"/>');
  }
  function branch(x1, y1, x2, y2) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="#78350f" stroke-width="9" stroke-linecap="round"/><ellipse cx="' + (x2 - 10) + '" cy="' + (y2 - 10) + '" rx="22" ry="10" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>'; }
  function hand(x, y, s, rot) {
    return g(x, y, s, '<g transform="rotate(' + (rot || 0) + ')"><rect x="-14" y="-4" width="28" height="26" rx="8" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      [-9, -3, 3, 9].map(function (fx) { return '<rect x="' + (fx - 3) + '" y="-18" width="6" height="18" rx="3" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/>'; }).join('') + '</g>');
  }
  function plate(x, y, s) { return g(x, y, s, '<ellipse cx="0" cy="6" rx="34" ry="10" fill="#fff" stroke="' + GREY + '" stroke-width="3"/><path d="M-22,4 Q0,-18 22,4 Z" fill="#fde68a" stroke="#a16207" stroke-width="2"/><circle cx="-8" cy="-2" r="3" fill="#a16207"/><circle cx="6" cy="-4" r="3" fill="#a16207"/>'); }
  function weeds(x, y) { return '<path d="M' + x + ',' + y + ' q-8,-20 0,-40 q8,-20 0,-40 M' + (x + 14) + ',' + y + ' q8,-18 0,-34 q-8,-16 0,-30" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/>'; }
  function bubbles(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="none" stroke="#0284c7" stroke-width="2"/><circle cx="' + (x + 8) + '" cy="' + (y - 14) + '" r="4" fill="none" stroke="#0284c7" stroke-width="2"/><circle cx="' + (x + 2) + '" cy="' + (y - 26) + '" r="3" fill="none" stroke="#0284c7" stroke-width="2"/>'; }
  var CARP = { c: '#fb923c', d: '#9a3412' };
  /** land on the left, water on the right, inside a 400 × H card */
  function bank(h, split) { split = split || 200; return '<rect x="0" y="0" width="400" height="' + h + '" rx="16" fill="' + GRASS + '"/><path d="M' + split + ',0 L384,0 Q400,0 400,16 L400,' + (h - 16) + ' Q400,' + h + ' 384,' + h + ' L' + split + ',' + h + ' Z" fill="' + WATER + '"/>'; }

  /* ---------- figures ---------- */
  var figHook = card('<rect x="20" y="20" width="360" height="180" rx="14" fill="' + WATER + '"/>' + weeds(60, 200) + weeds(330, 200) + th('shrimp', 200, 106, 1.5) + bubbles(300, 70), 220);

  var chainHome = card('<rect x="20" y="20" width="180" height="180" rx="14" fill="' + SAND + '"/><rect x="20" y="150" width="180" height="50" fill="' + GRASS + '"/>' +
    '<rect x="200" y="20" width="180" height="180" rx="14" fill="' + WATER + '"/><rect x="200" y="20" width="20" height="180" fill="' + WATER + '"/>' +
    th('tree', 78, 106, 0.95) + th('hen', 152, 128, 0.62) + th('lotus', 258, 84, 0.85) + th('fish', 322, 158, 0.7), 220);
  var chainFish = card(D.zoom.fish(), 220);
  var chainFeet = card(D.bigWebFoot(110, 86, 1.3) + D.bigHenFoot(290, 86, 1.3) + '<path d="M200,30 L200,154" stroke="#cbd5e1" stroke-width="3"/>' +
    lab(110, 180, 'vịt', 'duck') + lab(290, 180, 'gà', 'hen'), 220);
  var chainFrog = card(bank(220, 200) + D.lotusPad(320, 160, 46, 12) + th('frog', 196, 120, 1.4) + '<path d="M250,190 q20,-8 40,0 M60,60 q10,-6 20,0" stroke="#0284c7" stroke-width="3" fill="none"/>', 220);
  var figPond = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="' + SKY + '"/><path d="M0,100 L400,100 L400,204 Q400,220 384,220 L16,220 Q0,220 0,204 Z" fill="' + WATER + '"/>' +
    '<path d="M110,100 Q106,150 112,210 M150,92 Q156,150 148,210" stroke="#15803d" stroke-width="4" fill="none"/>' + D.lotusPad(110, 100, 50, 13) + D.lotusFlower(150, 90, 1.2) +
    th('hyacinth', 290, 92, 1.4), 220);
  var figDuckHen = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="' + SAND + '"/><path d="M200,0 L384,0 Q400,0 400,16 L400,204 Q400,220 384,220 L200,220 Z" fill="' + SKY + '"/>' +
    th('hen', 104, 116, 1.25) + th('duck', 300, 106, 1.25) + '<path d="M200,138 L384,138 Q400,138 400,150 L400,204 Q400,220 384,220 L200,220 Z" fill="' + WATER + '"/>' +
    '<path d="M230,160 q12,-6 24,0 M320,176 q12,-6 24,0" stroke="#0284c7" stroke-width="3" fill="none"/>', 220);

  var figSummary = (function () {
    var s = lab(200, 42, 'Nơi sống', 'Homes', 30);
    var box = function (x, y, fill, inner, vi, en) {
      return '<rect x="' + x + '" y="' + y + '" width="180" height="168" rx="14" fill="' + fill + '" stroke="#94a3b8" stroke-width="3"/>' + inner + lab(x + 90, y + 126, vi, en);
    };
    s += box(16, 88, SAND, th('tree', 58, 140, 0.6) + th('hen', 118, 150, 0.5) + th('cat', 164, 150, 0.5), 'Trên cạn', 'On land');
    s += box(204, 88, WATER, th('fish', 244, 144, 0.42) + th('shrimp', 304, 146, 0.42) + th('lotus', 358, 146, 0.5), 'Dưới nước', 'In water');
    s += '<rect x="16" y="266" width="180" height="168" rx="14" fill="' + GRASS + '" stroke="#94a3b8" stroke-width="3"/><path d="M106,267 L182,267 Q195,267 195,280 L195,433 L106,433 Z" fill="' + WATER + '"/>' +
      th('frog', 106, 320, 0.8) + lab(106, 392, 'Cả hai', 'Both');
    s += box(204, 266, '#f8fafc', kid(262, 316, 0.85, '#f59e0b', 'point') + bin(336, 334, 0.9) + wrapper(310, 300), 'Giữ sạch', 'Keep clean');
    return card(s, 444);
  })();

  var kpHomes = card('<rect x="0" y="0" width="400" height="180" rx="16" fill="' + SAND + '"/><path d="M0,130 L200,130 L200,180 L16,180 Q0,180 0,164 Z" fill="' + GRASS + '"/><path d="M200,0 L384,0 Q400,0 400,16 L400,164 Q400,180 384,180 L200,180 Z" fill="' + WATER + '"/>' +
    th('hen', 100, 96, 1.1) + th('fish', 300, 96, 1.1), 180);
  var kpFood = card('<ellipse cx="300" cy="148" rx="80" ry="22" fill="' + WATER + '" stroke="#0284c7" stroke-width="3"/>' + th('mango', 110, 96, 1.4) + nest(150, 50, 0.9) + th('fish', 300, 146, 0.4), 180);
  var kpBody = card(th('fish', 120, 90, 1.3) + D.bigWebFoot(300, 86, 1.1), 180);
  var kpFrog = card(bank(180, 200) + th('frog', 200, 96, 1.4), 180);
  var kpClean = card('<ellipse cx="160" cy="118" rx="130" ry="44" fill="' + WATER + '" stroke="#0284c7" stroke-width="3"/>' + th('fish', 130, 118, 0.6) + th('lotus', 214, 106, 0.6) + bin(340, 110, 1.3), 180);

  var figWaterAsk = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="' + SKY + '"/><path d="M0,100 L400,100 L400,204 Q400,220 384,220 L16,220 Q0,220 0,204 Z" fill="' + WATER + '"/>' +
    '<path d="M60,140 q14,-8 28,0 M280,170 q14,-8 28,0 M300,124 q14,-8 28,0" stroke="#0284c7" stroke-width="3" fill="none"/>' + ask(200, 180), 220);
  var figNamCrab = card(bank(220, 170) + kid(100, 120, 1.6, '#2563eb', 'point') + th('crab', 290, 150, 1.1) + '<path d="M196,90 q14,-8 28,0 M330,70 q14,-8 28,0" stroke="#0284c7" stroke-width="3" fill="none"/>', 220);
  var figFishGrass = card(bank(220, 270) + plate(110, 168, 1.3) + th('fish', 332, 130, 0.7, CARP) + arrow(280, 120, 196, 112, GREY, 5) + ask(150, 90), 220);
  var figBankAsk = card(bank(220, 200) + ask(200, 132), 220);
  var figTrash = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="' + GRASS + '"/><ellipse cx="200" cy="120" rx="170" ry="80" fill="' + WATER + '" stroke="#0284c7" stroke-width="3"/>' +
    bottle(130, 90, -15) + bottle(250, 150, 20) + bottle(290, 92, 5) + wrapper(180, 140) + th('fish', 200, 108, 0.6), 220);
  var figNest = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="' + SKY + '"/><path d="M60,220 L72,40 L92,40 L104,220 Z" fill="#92400e" stroke="#78350f" stroke-width="3"/>' +
    branch(90, 110, 330, 90) + '<ellipse cx="90" cy="40" rx="80" ry="34" fill="#16a34a" stroke="#14532d" stroke-width="3"/>' + nest(230, 84, 1.5), 220);

  /* answer pictures */
  var pond = function (inner) { return pic('<path d="M0,14 Q0,0 14,0 L146,0 Q160,0 160,14 L160,72 L0,72 Z" fill="' + GRASS + '"/><path d="M0,72 L160,72 L160,106 Q160,120 146,120 L14,120 Q0,120 0,106 Z" fill="' + WATER + '"/>' + inner); };
  var grassPic = function (inner) { return pic('<rect x="0" y="80" width="160" height="40" rx="14" fill="' + GRASS + '"/><rect x="0" y="80" width="160" height="16" fill="' + GRASS + '"/>' + inner); };

  var lesson = {
    id: 's2-habitats',
    version: 3,
    minutes: 15,
    summary: q('Tôm, cua sống dưới nước. Vậy tôm có phải là cá không? Con thử đoán nhé.', 'Shrimp and crabs live in water. So is a shrimp a fish? Have a guess.'),
    terms: [
      { vi: 'nơi sống', en: 'habitat', note: q('Chỗ cây và con vật ở, ăn và lớn lên.', 'The place where a plant or animal lives and grows.') },
      { vi: 'trên cạn', en: 'on land', note: q('Ở trên mặt đất, không ở trong nước.', 'On dry ground, not in water.') },
      { vi: 'dưới nước', en: 'in water', note: q('Ở trong ao, sông, hồ hay biển.', 'In a pond, river, lake or sea.') },
      { vi: 'vây', en: 'fin' },
      { vi: 'mang', en: 'gills' },
      { vi: 'màng chân', en: 'webbed feet', note: q('Lớp da nối các ngón chân, giúp bơi giỏi.', 'Skin between the toes that helps an animal swim.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: '10 Phút Học Bài TV', verified: '2026-12-16',
        title: { vi: 'Việc con làm để giữ nơi sống cây và vật sạch đẹp', en: 'Everyday actions to keep plant and animal homes clean' },
        url: 'https://www.youtube.com/watch?v=cUvY2gkRflQ' },
      { kind: 'video', lang: 'vi', source: 'Thắng Nguyễn Đình', verified: '2026-12-16',
        title: { vi: 'Khám phá con vật sống trên cạn, dưới nước và cả hai', en: 'Animals on land, in water, and in both habitats' },
        url: 'https://www.youtube.com/watch?v=Cy5b_SF7AfY' },
      { kind: 'video', lang: 'vi', source: '10 Phút Học Bài TV', verified: '2026-12-16',
        title: { vi: 'Tìm hiểu nơi sống phù hợp của nhiều loài động vật', en: 'Exploring where different animals live and thrive' },
        url: 'https://www.youtube.com/watch?v=O5mRO8UmIHw' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Nơi sống của con vật bằng tiếng Anh', 'Animal habitats for kids'), url: searchUrl('animal habitats for kids land and water') }
    ],
    steps: {
      hook: {
        scenario: q('Con tôm sống dưới nước.', 'A shrimp lives in water.'),
        figure: { svg: figHook, alt: q('Con tôm đang bơi trong nước, cạnh rong rêu.', 'A shrimp swimming in water next to some weeds.') },
        prompt: q('Vậy con tôm có phải là cá không?', 'So is a shrimp a fish?'),
        options: [
          { text: q('Không phải cá', 'Not a fish'), svg: pic(th('shrimp', 38, 60, 0.46) + neq(84, 60) + th('fish', 126, 60, 0.4)), alt: q('Con tôm, dấu khác, con cá.', 'A shrimp, a not-equal sign, a fish.') },
          { text: q('Đúng là cá', 'Yes, a fish'), svg: pic(th('shrimp', 38, 60, 0.46) + eq(84, 60) + th('fish', 126, 60, 0.4)), alt: q('Con tôm, dấu bằng, con cá.', 'A shrimp, an equals sign, a fish.') }
        ],
        answer: 0,
        reveal: q('Tôm sống dưới nước nhưng không phải cá. Tôm có vỏ cứng, không có vây như cá.', 'A shrimp lives in water but is not a fish. It has a hard shell and no fish fins.')
      },
      explore: {
        intro: q('Con chạm một con vật hay một cây, rồi chạm vào nơi nó sống.', 'Tap an animal or a plant, then tap the place where it lives.'),
        widget: 's2-habitats/sort',
        tasks: [
          { id: 'fish', text: q('Đưa con cá vào đúng nơi sống của nó.', 'Put the fish in its right home.'), auto: true },
          { id: 'lotus', text: q('Đưa cây sen vào đúng nơi sống.', 'Put the lotus in its right home.'), auto: true },
          { id: 'frog', text: q('Đưa con ếch vào đúng nơi sống của nó.', 'Put the frog in its right home.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mỗi loài hợp với nơi sống của nó', 'Each living thing fits its home'), items: [
            { text: q('Nơi sống có thức ăn, nước và chỗ ở.', 'A home gives food, water and shelter.'), svg: chainHome, alt: q('Bên trái là đất có cây bàng và con gà. Bên phải là nước có cây sen và con cá.', 'On the left, land with a tree and a hen. On the right, water with a lotus and a fish.') },
            { text: q('Cá có vây và mang để sống dưới nước.', 'Fish have fins and gills for life in water.'), svg: chainFish, alt: q('Con cá to, mũi tên chỉ vây và mang.', 'A big fish, arrows pointing to its fin and gills.') },
            { text: q('Chân vịt có màng để bơi. Chân gà thì không.', 'A duck has webbed feet to swim. A hen does not.'), svg: chainFeet, alt: q('Chân vịt có màng nối các ngón, bên cạnh chân gà có ngón rời.', 'A duck foot with skin between the toes, next to a hen foot with separate toes.') },
            { text: q('Ếch có da ẩm và chân sau có màng.', 'A frog has damp skin and webbed back legs.'), svg: chainFrog, alt: q('Con ếch ngồi ở bờ ao, nửa bên đất, nửa bên nước.', 'A frog sitting on the pond bank, half on land, half by the water.') }
          ] },
          { type: 'check', question: {
            id: 'w-duck-feet', type: 'mcq', prompt: q('Bộ phận nào giúp vịt bơi giỏi hơn gà?', 'Which body part helps a duck swim better than a hen?'),
            figure: { svg: figDuckHen, alt: q('Con gà trên sân, con vịt đang bơi dưới ao.', 'A hen in the yard and a duck swimming in the pond.') },
            options: [
              { text: q('Chân có màng', 'Webbed feet'), svg: pic(D.bigWebFoot(80, 62, 1)), alt: q('Bàn chân có màng nối các ngón.', 'A foot with skin between the toes.'), correct: true, feedback: q('Đúng rồi. Màng chân đẩy nước giúp vịt bơi giỏi.', 'Right. Webbed feet push water so a duck swims well.') },
              { text: q('Cái mỏ dẹt', 'The flat beak'), svg: pic('<circle cx="104" cy="60" r="34" fill="#fde047" stroke="#a16207" stroke-width="3"/><path d="M74,52 Q50,58 26,56 Q14,64 26,72 Q50,76 74,74 Z" fill="#f59e0b" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/><circle cx="96" cy="50" r="5" fill="' + INK + '"/>'), alt: q('Cái mỏ dẹt của con vịt.', 'The flat beak of a duck.'), feedback: q('Con nhìn lại hình, vịt dùng mỏ để ăn hay dùng bộ phận nào để đẩy nước?', 'Look at the picture: does a duck push water with its beak or another part?') },
              { text: q('Bộ lông mượt', 'Smooth feathers'), svg: pic('<path d="M40,96 Q60,30 124,22 Q112,80 40,96 Z" fill="#fde047" stroke="#a16207" stroke-width="3"/><path d="M40,96 L118,28" stroke="#a16207" stroke-width="3"/>'), alt: q('Một chiếc lông chim.', 'A feather.'), feedback: q('Lông giúp vịt khỏi ướt, còn bộ phận nào ở dưới nước đẩy vịt đi?', 'Feathers keep a duck dry, but which part underwater pushes it forward?') }
            ],
            explain: q('Chân vịt có màng da nối các ngón, nên đẩy nước rất giỏi.', 'A duck has skin between its toes, so it pushes water well.')
          } },
          { type: 'figure', svg: figPond, alt: q('Mặt ao có lá sen, hoa sen và cây bèo tây nổi trên nước.', 'A pond with lotus leaves, a lotus flower and a floating water hyacinth.'), caption: q('Có những loài cây mọc ngay trên mặt ao.', 'Some plants grow right on the pond surface.') },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ cây nào cũng chỉ sống trên cạn. Nhưng bèo tây sống dưới nước, lá nổi trên mặt nước.', 'Some think all plants live only on land. Yet water hyacinth lives in water, with its leaves floating on top.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ nơi sống: trên cạn có cây bàng, gà, mèo; dưới nước có cá, tôm, sen; cả hai nơi có ếch; bạn nhỏ bỏ rác vào thùng để giữ sạch nơi sống.', 'Homes: on land a tree, a hen, a cat; in water a fish, a shrimp, a lotus; both places a frog; a child puts rubbish in a bin to keep homes clean.') },
        keyPoints: [
          { text: q('Có nơi trên cạn, dưới nước.', 'Homes are on land or in water.'), svg: kpHomes, alt: q('Con gà trên đất, con cá dưới nước.', 'A hen on land, a fish in water.') },
          { text: q('Có thức ăn, nước, chỗ ở.', 'Homes give food, water, shelter.'), svg: kpFood, alt: q('Cây xoài có quả, tổ chim trên cây, ao nước có cá.', 'A mango tree with fruit, a bird nest in it, a pond with a fish.') },
          { text: q('Cơ thể hợp với nơi sống.', 'Bodies fit where they live.'), svg: kpBody, alt: q('Con cá có vây và bàn chân vịt có màng.', 'A fish with fins and a webbed duck foot.') },
          { text: q('Vài loài sống cả hai nơi.', 'Some live in both places.'), svg: kpFrog, alt: q('Con ếch ở bờ ao, giữa đất và nước.', 'A frog on the bank, between land and water.') },
          { text: q('Giữ nơi sống sạch sẽ.', 'Keep homes clean.'), svg: kpClean, alt: q('Ao nước trong có cá và sen, bên cạnh là thùng rác.', 'A clean pond with a fish and a lotus, a bin beside it.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-water-plant', type: 'mcq', kind: 'explain',
            prompt: q('Cây nào dưới đây sống ở dưới nước?', 'Which plant below lives in water?'),
            figure: { svg: figWaterAsk, alt: q('Mặt ao yên lặng, ở giữa có dấu hỏi.', 'A calm pond with a question mark in the middle.') },
            options: [
              { text: q('Cây sen', 'Lotus'), svg: pic(th('lotus', 80, 62, 1)), alt: q('Bông sen hồng và lá sen tròn.', 'A pink lotus flower and a round leaf.'), correct: true, feedback: q('Đúng rồi. Lá sen tròn nổi trên mặt ao, rễ bám dưới bùn.', 'Right. Lotus leaves float on the pond, and roots hold the mud.') },
              { text: q('Cây bàng', 'Tropical almond tree'), svg: pic(th('tree', 80, 62, 1)), alt: q('Cây bàng có tán xoè từng tầng.', 'A tree with layered, spreading branches.'), feedback: q('Con nhìn hình cây bàng xem nó mọc trên đất hay trên nước?', 'Look at the almond tree: is it growing on land or in water?') },
              { text: q('Cây xoài', 'Mango tree'), svg: pic(th('mango', 80, 64, 1)), alt: q('Cây xoài có quả vàng.', 'A mango tree with yellow fruit.'), feedback: q('Con nhìn hình cây xoài xem nó đứng trên cỏ hay nổi trên ao?', 'Look at the mango tree: is it on grass or floating on a pond?') }
            ],
            explain: q('Có cây sống trên cạn, có cây sống dưới nước như sen và bèo tây.', 'Some plants live on land, some live in water, like lotus and water hyacinth.') },
          { id: 'p-crab', type: 'mcq', kind: 'find-error',
            prompt: q('Nhìn con cua trong hình, Nam bảo nó là cá. Nam nói đúng không?', 'Looking at the crab in the picture, Nam calls it a fish. Is he right?'),
            figure: { svg: figNamCrab, alt: q('Bạn Nam đứng trên bờ, chỉ tay vào con cua dưới nước.', 'Nam stands on the bank, pointing at a crab in the water.') },
            options: [
              { text: q('Nam nói sai', 'Nam is wrong'), svg: pic(kid(56, 62, 1, '#2563eb') + cross(118, 60)), alt: q('Bạn Nam và dấu gạch chéo màu xám.', 'Nam and a grey cross.'), correct: true, feedback: q('Đúng rồi. Cua có mai cứng và hai càng, không có vây như cá.', 'Right. A crab has a hard shell and two claws, not fish fins.') },
              { text: q('Nam nói đúng', 'Nam is right'), svg: pic(kid(56, 62, 1, '#2563eb') + tick(118, 60)), alt: q('Bạn Nam và dấu tích màu xám.', 'Nam and a grey tick.'), feedback: q('Con nhìn kỹ hình con cua xem nó có vây, hay có mai và càng?', 'Look closely at the crab: does it have fins, or a shell and claws?') }
            ],
            explain: q('Dưới nước có cá, tôm, cua. Không phải con nào cũng là cá.', 'Fish, shrimp and crabs live in water. Not all of them are fish.') },
          { id: 'p-fish-grass', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu thả con cá chép lên bãi cỏ có thức ăn, điều gì xảy ra?', 'If you put a carp on grass with food, what happens?'),
            figure: { svg: figFishGrass, alt: q('Bãi cỏ có đĩa thức ăn, mũi tên từ ao lên bãi cỏ, có dấu hỏi.', 'Grass with a plate of food, an arrow from the pond to the grass, a question mark.') },
            options: [
              { text: q('Cá không sống được', 'The fish cannot live'), svg: grassPic(th('fish', 80, 74, 0.8, { c: CARP.c, d: CARP.d, mood: 'tired' })), alt: q('Con cá chép nằm nghiêng trên bãi cỏ.', 'A carp lying on its side on the grass.'), correct: true, feedback: q('Đúng rồi. Cá chép thở bằng mang trong nước, lên cạn lâu không thở được.', 'Right. A carp breathes with gills in water and cannot breathe on land.') },
              { text: q('Cá vẫn sống khoẻ mạnh', 'The fish lives on, healthy'), svg: grassPic(th('fish', 80, 70, 0.8, { c: CARP.c, d: CARP.d, mood: 'happy' })), alt: q('Con cá chép đang cười trên bãi cỏ.', 'A smiling carp on the grass.'), feedback: q('Có thức ăn là chưa đủ, con nghĩ xem cá chép thở bằng gì nhé.', 'Food is not enough; think about how a carp breathes.') },
              { text: q('Cá mọc chân đi', 'The fish grows legs'), svg: grassPic('<path d="M66,70 L60,100 M92,70 L98,100" stroke="' + GREY + '" stroke-width="5" stroke-linecap="round"/>' + th('fish', 80, 60, 0.8, CARP)), alt: q('Con cá chép có thêm hai cái chân.', 'A carp with two legs added.'), feedback: q('Con nhìn lại thân cá chép xem nó có chân để đi trên cỏ không nhé.', 'Look at the carp body again: does it have legs to walk on grass?') }
            ],
            explain: q('Cá chép thở bằng mang dưới nước, nên cần sống ở ao hồ.', 'A carp breathes with gills in water, so it needs a pond or lake.') },
          { id: 'p-both', type: 'mcq', kind: 'explain',
            prompt: q('Con vật nào vừa bơi dưới ao, vừa nhảy trên bờ cỏ ẩm?', 'Which animal swims in the pond and hops on damp grass?'),
            figure: { svg: figBankAsk, alt: q('Bờ ao: bên trái là cỏ, bên phải là nước, ở giữa có dấu hỏi.', 'A pond bank: grass on the left, water on the right, a question mark between.') },
            options: [
              { text: q('Con ếch', 'A frog'), svg: pic(th('frog', 80, 58, 1)), alt: q('Con ếch màu xanh.', 'A green frog.'), correct: true, feedback: q('Đúng rồi. Ếch có chân sau có màng để bơi và da ẩm ở bờ ao.', 'Right. A frog has webbed legs to swim and damp skin on the bank.') },
              { text: q('Con cá chép', 'A carp'), svg: pic(th('fish', 76, 60, 1, CARP)), alt: q('Con cá chép màu cam.', 'An orange carp.'), feedback: q('Con nhìn con cá chép xem nó có chân để nhảy trên bờ cỏ không nhé.', 'Look at the carp: does it have legs to hop on the grass?') },
              { text: q('Con mèo', 'A cat'), svg: pic(th('cat', 80, 62, 1)), alt: q('Con mèo màu cam đang ngồi.', 'An orange cat sitting.'), feedback: q('Con nhớ lại xem mèo có thích xuống nước bơi không nhé.', 'Think back: does a cat like to swim in water?') }
            ],
            explain: q('Ếch có da ẩm và chân sau có màng, nên vừa bơi vừa nhảy trên bờ.', 'A frog has damp skin and webbed back legs to swim and hop on land.') }
        ]
      },
      apply: {
        intro: q('Giữ gìn nơi sống của cây và con vật.', 'Take care of the homes of plants and animals.'),
        questions: [
          { id: 'a-trash', type: 'mcq', kind: 'real-world',
            prompt: q('Thấy rác nhựa trôi dưới ao cá, con nên làm gì?', 'You see plastic rubbish in a fish pond. What should you do?'),
            figure: { svg: figTrash, alt: q('Ao cá có mấy chai nhựa và vỏ bánh nổi trên mặt nước.', 'A fish pond with plastic bottles and a wrapper floating on it.') },
            options: [
              { text: q('Nhờ người lớn vớt rác', 'Ask a grown-up to clean it'), svg: pond(kid(36, 44, 0.65, '#f59e0b') + kid(92, 40, 0.8, '#15803d', 'point') + '<path d="M118,24 L140,94" stroke="#78350f" stroke-width="4"/><ellipse cx="140" cy="98" rx="11" ry="6" fill="none" stroke="' + GREY + '" stroke-width="3"/>' + bottle(110, 100, 10)), alt: q('Bạn nhỏ và người lớn cầm vợt vớt chai nhựa.', 'A child with a grown-up holding a net to scoop out a bottle.'), correct: true, feedback: q('Đúng rồi. Nhờ người lớn vớt rác vừa an toàn vừa giúp nước ao sạch.', 'Right. Asking a grown-up is safe and keeps the pond clean.') },
              { text: q('Kệ rác trôi đó', 'Leave the rubbish there'), svg: pond(bottle(40, 96, -10) + bottle(84, 104, 15) + kid(124, 38, 0.8, '#f59e0b', 'down', true)), alt: q('Bạn nhỏ quay lưng bỏ đi, rác vẫn trôi dưới ao.', 'A child walking away while rubbish floats in the pond.'), feedback: q('Nếu rác cứ nổi mãi ở đó thì nước ao và đàn cá sẽ ra sao?', 'If rubbish stays there, what happens to the pond water and fish?') },
              { text: q('Ném thêm vỏ bánh xuống ao', 'Throw more wrappers in'), svg: pond(hand(70, 34, 1.1, 180) + wrapper(80, 70) + '<path d="M80,80 L80,94" stroke="' + GREY + '" stroke-width="3" stroke-dasharray="4 4"/>'), alt: q('Bàn tay thả vỏ bánh xuống ao.', 'A hand dropping a wrapper into the pond.'), feedback: q('Con nhìn hình ao đầy chai nhựa, thêm rác nữa thì cá sống thế nào?', 'Look at the bottles in the pond: how will fish live with more rubbish?') }
            ],
            explain: q('Giữ nước sạch là giúp cá và cây dưới ao sống khoẻ.', 'Keeping water clean helps fish and pond plants stay healthy.') },
          { id: 'a-nest', type: 'mcq', kind: 'real-world',
            prompt: q('Thấy tổ chim trên cây ở công viên, con nên làm gì?', 'You see a bird nest in a park tree. What should you do?'),
            figure: { svg: figNest, alt: q('Tổ chim có hai chú chim non trên cành cây.', 'A nest with two baby birds on a branch.') },
            options: [
              { text: q('Đứng xa nhìn nhẹ nhàng', 'Watch quietly from afar'), svg: pic('<path d="M30,112 L34,40 L44,40 L48,112 Z" fill="#92400e"/><ellipse cx="40" cy="36" rx="30" ry="18" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>' + nest(52, 40, 0.5) + kid(122, 70, 0.9, '#f59e0b')), alt: q('Bạn nhỏ đứng xa, nhìn lên tổ chim trên cây.', 'A child standing far away, looking up at the nest.'), correct: true, feedback: q('Đúng rồi. Đứng xa và giữ im lặng để chim mẹ yên tâm về tổ.', 'Right. Stay back and stay quiet so the mother bird feels safe.') },
              { text: q('Rung cành cho chim bay', 'Shake the branch'), svg: pic(branch(10, 60, 140, 50) + nest(98, 44, 0.6) + hand(44, 70, 1, 0) + '<path d="M20,30 q-6,10 0,20 M150,24 q6,10 0,20" stroke="' + GREY + '" stroke-width="3" fill="none"/>'), alt: q('Bàn tay nắm cành cây có tổ chim, rung mạnh.', 'A hand shaking a branch with a nest on it.'), feedback: q('Con nhìn hai chú chim non trong tổ, rung cành mạnh thì tổ sẽ ra sao?', 'Look at the two baby birds: what happens to the nest if you shake the branch?') },
              { text: q('Leo lên bắt chim non', 'Climb up to take the chicks'), svg: pic('<path d="M60,112 L66,8 L88,8 L94,112 Z" fill="#92400e" stroke="#78350f" stroke-width="2.5"/>' + kid(70, 66, 0.85, '#f59e0b', 'climb', true) + nest(120, 22, 0.55) + '<path d="M88,26 L140,22" stroke="#78350f" stroke-width="5"/>'), alt: q('Bạn nhỏ bám thân cây trèo lên chỗ tổ chim.', 'A child climbing the tree trunk towards the nest.'), feedback: q('Leo lên cành cao có an toàn không, và chim non cần ở với ai?', 'Is climbing high safe, and who do the baby birds need to stay with?') }
            ],
            explain: q('Không phá tổ chim là giữ gìn nơi sống của con vật.', 'Leaving nests alone protects animal homes.') }
        ],
        mission: q('Con ra vườn hay ra ao, tìm một con vật và nói nó sống ở đâu nhé.', 'Go to a garden or a pond, find an animal and say where it lives.')
      },
      review: {
        cards: [
          { id: 'c-homes', front: q('Kể tên hai nơi sống chính của cây và con vật.', 'Name two main homes for plants and animals.'), back: q('Trên cạn và dưới nước.', 'On land and in water.'), figure: { svg: kpHomes, alt: q('Con gà trên đất, con cá dưới nước.', 'A hen on land, a fish in water.') } },
          { id: 'c-give', front: q('Nơi sống cho cây và con vật những gì?', 'What does a home give living things?'), back: q('Thức ăn, nước và chỗ ở.', 'Food, water and shelter.') },
          { id: 'c-fish', front: q('Cá có gì để sống dưới nước?', 'What helps a fish live in water?'), back: q('Có vây và mang.', 'Fins and gills.'), figure: { svg: chainFish, alt: q('Con cá to, mũi tên chỉ vây và mang.', 'A big fish, arrows pointing to its fin and gills.') } },
          { id: 'c-shrimp', front: q('Tôm, cua sống dưới nước có phải cá không?', 'Shrimp and crabs live in water. Are they fish?'), back: q('Không phải cá.', 'No, they are not fish.') },
          { id: 'c-frog', front: q('Con vật nào sống cả trên cạn lẫn dưới nước?', 'Which animal lives on land and in water?'), back: q('Con ếch.', 'A frog.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s2-habitats", [
 {
  "at": "steps.hook.figure",
  "img": "shrimp-swimming-pond-weed",
  "h": 225,
  "alt": {
   "vi": "Một con tôm nước ngọt bơi nhẹ trong làn nước ao trong xanh bên cạnh nhánh rong xanh.",
   "en": "One single freshwater shrimp swimming underwater in clear pale green pond water beside a small aquatic plant."
  }
 },
 {
  "at": "steps.why.blocks.0.items.3",
  "img": "green-frog-pond-edge",
  "h": 225,
  "alt": {
   "vi": "Một con ếch màu xanh ngồi yên trên bờ cỏ sát mép nước ao trong phẳng lặng.",
   "en": "One single green frog sitting calmly on a grassy pond bank right at the edge of clear water."
  }
 },
 {
  "at": "steps.why.blocks.2",
  "img": "lotus-and-hyacinth-pond",
  "h": 225,
  "alt": {
   "vi": "Mặt ao yên bình dưới nắng có một bông sen hồng, hai lá sen xanh tròn và cụm bèo tây nổi trên nước.",
   "en": "A calm sunlit pond surface with one pink lotus flower, two round green lotus leaves, and a floating green water hyacinth."
  }
 },
 {
  "at": "steps.practice.questions.p-water-plant.options.0",
  "img": "single-pink-lotus-leaf",
  "h": 400,
  "alt": {
   "vi": "Một bông hoa sen hồng nở cạnh một chiếc lá sen xanh tròn nổi trên mặt nước yên ả.",
   "en": "One pink lotus flower beside one round green lotus leaf floating on calm pale blue water."
  }
 },
 {
  "at": "steps.practice.questions.p-water-plant.options.1",
  "img": "single-tropical-almond-tree",
  "h": 400,
  "alt": {
   "vi": "Một cây bàng thân nâu thẳng có tán lá xanh xoè từng tầng đứng riêng trên bãi cỏ dưới trời trong.",
   "en": "One single tropical almond tree with layered green leafy branches standing alone on grass under a pale sky."
  }
 },
 {
  "at": "steps.practice.questions.p-water-plant.options.2",
  "img": "single-fruiting-mango-tree",
  "h": 400,
  "alt": {
   "vi": "Một cây xoài tán lá xanh tươi có vài quả xoài chín vàng treo trên cành giữa bãi cỏ nắng.",
   "en": "One single green mango tree with several ripe yellow mangoes hanging among its branches on a sunny lawn."
  }
 },
 {
  "at": "steps.practice.questions.p-both.options.0",
  "img": "single-green-frog-option",
  "h": 400,
  "alt": {
   "vi": "Một con ếch màu xanh tươi ngồi gọn gàng trên nền sáng sạch.",
   "en": "One single bright green frog sitting calmly on a clean pale surface, the only animal in the picture."
  }
 },
 {
  "at": "steps.practice.questions.p-both.options.1",
  "img": "single-orange-carp-option",
  "h": 400,
  "alt": {
   "vi": "Một con cá chép màu cam sáng bóng bơi trong làn nước xanh nhạt.",
   "en": "One single shiny orange carp fish swimming smoothly in clear pale blue water, the only animal in the picture."
  }
 },
 {
  "at": "steps.practice.questions.p-both.options.2",
  "img": "single-orange-cat-option",
  "h": 400,
  "alt": {
   "vi": "Một con mèo lông màu cam ngồi ngay ngắn trên nền sáng sạch.",
   "en": "One single fluffy orange tabby cat sitting neatly on a clean pale surface, the only animal in the picture."
  }
 },
 {
  "at": "steps.apply.questions.a-nest.figure",
  "img": "bird-nest-two-chicks",
  "h": 225,
  "alt": {
   "vi": "Một tổ chim nhỏ bằng cành khô đặt trên cành cây xanh, bên trong có hai chú chim non bé xíu.",
   "en": "A small brown twig bird nest resting on a leafy green tree branch with two tiny baby birds peeking out."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
