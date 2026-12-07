/* [Claude] s3-use-wisely · Sử dụng hợp lí thực vật và động vật (TNXH 3 Kết nối tri thức, Bài 16).
 * Draft text by Gemini (Gemini sua tieng Viet/tnxh3-hk2/gemini-4-bai.md, s3-use-wisely), with Claude's review fixes
 * (RA-SOAT-claude.md: "Chung" and "s3-use-wisely") applied:
 *  - step 2 buttons: Chặt cây quá nhiều / Trồng cây non / Vứt rác xuống suối / Nhặt rác ở suối (every button changes the
 *    forest or the stream; the old "Dùng vừa đủ thức ăn" button changed nothing in the picture);
 *  - review card 5: "ít dần" (not "giảm sút");
 *  - why check 1: each of the 3 answers has its own picture (full notebook, paper plane from torn paper, broken branch);
 *  - every right answer has a short "Đúng rồi." feedback with the reason.
 * Hook options carry no feedback in this app (it is a prediction); the misconceptions of the wrong hook options are
 * answered in the reveal.
 * Not used: generated questions (no computation), PhET (no matching sim), IM K–5 (maths only). YCCĐ: not mapped yet.
 * Drawings of the forest, trees, birds, fish and litter come from the widget (KL.widgets['s3-use-wisely/forest'].draw)
 * so the lesson pictures and the widget look the same. All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card, arrow = S.arrow;
  var D = KL.widgets['s3-use-wisely/forest'].draw, g = D.g, scene = D.scene;
  var INK = '#1e293b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, o) { o = o || {}; return T(x, y, vi, en, { size: o.size || 24, weight: 800, fill: o.fill || INK, anchor: o.anchor }); }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function picture(c) { return { svg: c.svg, alt: c.alt }; }
  function cardText(c, text) { return art(c.svg, c.alt, text); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }

  /* Sơ đồ "nối bài": ba ô chữ nối bằng mũi tên, đọc từ trên xuống. */
  function bridge(rows) {
    var C = [['#2563eb', '#eff6ff'], ['#0f766e', '#f0fdfa'], ['#d97706', '#fffbeb']], out = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 115, c = C[i];
      if (i) out += '<path d="M200,' + (y - 34) + ' L200,' + (y - 6) + ' M193,' + (y - 15) + ' L200,' + (y - 6) + ' L207,' + (y - 15) + '" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
      out += '<rect x="14" y="' + y + '" width="372" height="75" rx="12" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="2"/>' +
        '<g class="bi-svg"><text class="vi" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 34) + '" font-size="22">' + r[0] + '</text>' +
        '<text class="en" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 57) + '" font-size="18">' + r[1] + '</text></g>';
    });
    return '<svg viewBox="0 0 400 333" xmlns="http://www.w3.org/2000/svg" role="img">' + out + '</svg>';
  }
  function st(slots, trash) { return { slots: slots, trash: trash || 0 }; }
  var FULL = st(['tree', 'tree', 'tree', 'tree', 'tree', 'tree']);
  var BARE = st(['stump', 'stump', 'stump', 'stump', 'stump', 'stump']);
  var YOUNGS = st(['tree', 'tree', 'young', 'young', 'tree', 'tree']);

  /* ---------- small drawings (local coords around 0,0) ---------- */
  var BOWL = '<path d="M-34 0 H34 Q31 30 0 32 Q-31 30 -34 0Z" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/>';
  var RICE = '<path d="M-30 0 Q0 -30 30 0Z" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><ellipse cx="14" cy="-6" rx="9" ry="4" fill="#22c55e" transform="rotate(-20 14 -6)"/>';
  var TABLE = '<rect x="-38" y="-30" width="76" height="10" rx="3" fill="#b45309"/><path d="M-30 -20 V12 M30 -20 V12" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M-26 -27 H26" stroke="#d97706" stroke-width="2"/>';
  var LEAF = '<path d="M0 20 Q-30 -4 0 -36 Q30 -4 0 20Z" fill="#16a34a"/><path d="M0 18 V-30 M0 -8 L-10 -16 M0 4 L10 -6" stroke="#bbf7d0" stroke-width="2.5" fill="none"/>' +
    '<path d="M20 20 Q2 4 20 -16 Q38 4 20 20Z" fill="#22c55e"/>';
  var HOUSE = '<path d="M-36 -12 L0 -42 L36 -12Z" fill="#92400e"/><rect x="-28" y="-12" width="56" height="36" fill="#d97706"/>' +
    '<path d="M-28 0 H28 M-28 12 H28" stroke="#b45309" stroke-width="2"/><rect x="-7" y="4" width="14" height="20" fill="#78350f"/>';
  var NOTEBOOK_FULL = '<path d="M0 -34 L-52 -30 V30 L0 34Z" fill="#fff" stroke="#475569" stroke-width="3"/><path d="M0 -34 L52 -30 V30 L0 34Z" fill="#fff" stroke="#475569" stroke-width="3"/>' +
    [-20, -10, 0, 10, 20].map(function (y) { return '<path d="M-44 ' + y + ' H-8 M8 ' + y + ' H44" stroke="#2563eb" stroke-width="2.5"/>'; }).join('');
  var NOTEBOOK_HALF = '<path d="M0 -34 L-52 -30 V30 L0 34Z" fill="#fff" stroke="#475569" stroke-width="3"/><path d="M0 -34 L52 -30 V30 L0 34Z" fill="#fff" stroke="#475569" stroke-width="3"/>' +
    [-20, -10, 0, 10, 20].map(function (y) { return '<path d="M-44 ' + y + ' H-8" stroke="#2563eb" stroke-width="2.5"/>'; }).join('');
  var NOTEBOOK_CLOSED = '<rect x="-30" y="-38" width="60" height="76" rx="5" fill="#fde68a" stroke="#475569" stroke-width="3"/><rect x="-18" y="-22" width="36" height="16" rx="3" fill="#fff" stroke="#475569" stroke-width="2"/>' +
    '<path d="M-30 -30 h-6 M-30 -14 h-6 M-30 2 h-6 M-30 18 h-6 M-30 32 h-6" stroke="#475569" stroke-width="3"/>';
  var PLANE = '<path d="M-44 6 L40 -22 L-6 22 Z" fill="#fff" stroke="#475569" stroke-width="3" stroke-linejoin="round"/><path d="M40 -22 L-12 8 L-6 22" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
  var TORN = '<path d="M-18 -26 H18 V12 L12 18 L6 12 L0 18 L-6 12 L-12 18 L-18 12Z" fill="#fff" stroke="#475569" stroke-width="2.5"/>';
  var BROKEN = '<path d="M-50 -4 L-6 -10" stroke="#92400e" stroke-width="9" stroke-linecap="round"/><path d="M-6 -10 l6 -6 l2 8 l6 -6" stroke="#92400e" stroke-width="3" fill="none"/>' +
    '<path d="M10 6 L50 22" stroke="#92400e" stroke-width="8" stroke-linecap="round"/><ellipse cx="34" cy="10" rx="10" ry="5" fill="#22c55e" transform="rotate(20 34 10)"/>' +
    '<ellipse cx="44" cy="28" rx="10" ry="5" fill="#22c55e" transform="rotate(-20 44 28)"/><ellipse cx="-36" cy="-16" rx="10" ry="5" fill="#22c55e" transform="rotate(-15 -36 -16)"/>' +
    '<path d="M0 -2 l-6 -8 M2 0 l8 -4" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>';
  var SPOON = '<ellipse cx="-24" cy="0" rx="18" ry="12" fill="#cbd5e1" stroke="#475569" stroke-width="3"/><path d="M-6 0 H44" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>';
  var BOTTLE = '<path d="M-14 -22 Q-14 -32 -6 -34 V-44 H6 V-34 Q14 -32 14 -22 V36 Q14 42 8 42 H-8 Q-14 42 -14 36Z" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/>' +
    '<rect x="-7" y="-50" width="14" height="8" fill="#0369a1"/><path d="M-14 0 H14" stroke="#0369a1" stroke-width="2"/>';
  var PLATE = '<ellipse rx="70" ry="20" fill="#f8fafc" stroke="#475569" stroke-width="3"/><ellipse rx="52" ry="13" fill="none" stroke="#cbd5e1" stroke-width="2"/>' +
    '<path d="M-36 -2 q6 -10 16 -4 q4 8 -6 10 q-10 2 -10 -6Z M-4 -6 q8 -8 18 -2 q2 8 -8 10 q-12 0 -10 -8Z M22 2 q6 -8 14 -2 q2 6 -6 8 q-8 0 -8 -6Z" fill="#a16207"/>';
  var NET = '<path d="M-70 -30 Q0 70 70 -30" fill="#e0f2fe" fill-opacity=".4" stroke="#475569" stroke-width="3"/>' +
    [-50, -30, -10, 10, 30, 50].map(function (x) { return '<path d="M' + x + ' -30 L' + (x * 0.4) + ' 34" stroke="#475569" stroke-width="1.6"/>'; }).join('') +
    '<path d="M-60 -10 Q0 14 60 -10 M-44 12 Q0 30 44 12" stroke="#475569" stroke-width="1.6" fill="none"/><path d="M-70 -30 L-90 -60 M70 -30 L90 -60" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>';
  function babyFish(x, y) { return g(x, y, 0.45, D.FISH, 'baby-fish'); }
  var BUTTERFLY = '<ellipse cx="-7" cy="-4" rx="8" ry="6" fill="#f472b6"/><ellipse cx="7" cy="-4" rx="8" ry="6" fill="#f472b6"/><ellipse cx="-6" cy="6" rx="5" ry="4" fill="#fb7185"/><ellipse cx="6" cy="6" rx="5" ry="4" fill="#fb7185"/><path d="M0 -8 V10" stroke="#1e293b" stroke-width="2.5"/>';
  function grass(x, y) { return '<path d="M' + (x - 10) + ' ' + y + ' q2 -24 6 -30 M' + x + ' ' + y + ' q0 -30 2 -38 M' + (x + 10) + ' ' + y + ' q-2 -22 -8 -28" stroke="#16a34a" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
  var CAGE = '<path d="M-34 30 V-14 Q-34 -46 0 -46 Q34 -46 34 -14 V30Z" fill="none" stroke="#475569" stroke-width="3"/>' +
    [-22, -11, 0, 11, 22].map(function (x) { return '<path d="M' + x + ' 30 V' + (-44 + Math.abs(x) * 0.4) + '" stroke="#475569" stroke-width="2"/>'; }).join('') +
    '<path d="M-38 30 H38" stroke="#475569" stroke-width="5"/><path d="M0 -46 V-56" stroke="#475569" stroke-width="3"/>';
  var CAGED_BIRD = '<ellipse cx="0" cy="8" rx="14" ry="10" fill="#38bdf8"/><circle cx="10" cy="-2" r="7" fill="#38bdf8"/><path d="M16 -2 l7 2 l-7 2Z" fill="#f59e0b"/><circle cx="11" cy="-3" r="1.6" fill="#1e293b"/>' +
    '<path d="M-14 8 l-9 -4 v8Z" fill="#0284c7"/><path d="M-2 18 v8 M4 18 v8" stroke="#f59e0b" stroke-width="2"/><path d="M-6 26 h12" stroke="#dc2626" stroke-width="2"/>';
  var BOX = '<rect x="-34" y="-12" width="68" height="34" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="3"/><rect x="-38" y="-20" width="76" height="10" rx="4" fill="#38bdf8"/>' +
    '<circle cx="-12" cy="6" r="3" fill="#e2e8f0"/><circle cx="4" cy="8" r="3" fill="#e2e8f0"/><circle cx="16" cy="3" r="3" fill="#e2e8f0"/>';
  var FRIDGE = '<rect x="-36" y="-70" width="72" height="140" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="3"/><path d="M-36 -20 H36" stroke="#475569" stroke-width="3"/>' +
    '<path d="M24 -56 V-34 M24 -8 V20" stroke="#475569" stroke-width="5" stroke-linecap="round"/>';
  var SCHOOL = '<rect x="-80" y="-60" width="160" height="60" fill="#fde68a" stroke="#b45309" stroke-width="3"/><path d="M-90 -60 L0 -92 L90 -60Z" fill="#dc2626"/>' +
    [-56, -24, 24, 56].map(function (x) { return '<rect x="' + (x - 10) + '" y="-46" width="20" height="18" fill="#bae6fd" stroke="#b45309" stroke-width="2"/>'; }).join('') +
    '<rect x="-12" y="-30" width="24" height="30" fill="#92400e"/>';
  function hole(x, y) { return '<ellipse class="hole" cx="' + x + '" cy="' + y + '" rx="20" ry="7" fill="#78350f"/><path d="M' + (x + 16) + ' ' + (y - 4) + ' q8 -6 14 0" fill="#a16207"/>'; }
  var NOSIGN = '<circle r="34" fill="#fff" stroke="#dc2626" stroke-width="7"/>' + g(0, 0, 0.62, CAGE) + '<path d="M-24 -24 L24 24" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/>';

  /* ---------- picture cards ---------- */
  var gifts = art(card(
    g(52, 70, 1, BOWL + RICE) + g(242, 84, 0.8, TABLE) + g(52, 210, 1, LEAF) + g(236, 210, 1, HOUSE) +
    lab(98, 74, 'Thức ăn', 'Food', { anchor: 'start' }) + lab(284, 74, 'Đồ dùng', 'Goods', { anchor: 'start' }) +
    lab(98, 206, 'Thuốc', 'Medicine', { anchor: 'start' }) + lab(284, 206, 'Chỗ ở', 'Shelter', { anchor: 'start' }), 260),
  q('Bốn hình: bát cơm có rau, cái bàn gỗ, lá cây làm thuốc, ngôi nhà gỗ.', 'Four pictures: a bowl of rice with greens, a wooden table, medicinal leaves, a wooden house.'),
  q('Thực vật và động vật cho ta thức ăn, thuốc, đồ dùng, chỗ ở.', 'Plants and animals give us food, medicine, goods, and shelter.'));

  function beforeAfter(l1, l2) {
    return card('<g transform="translate(8,10) scale(0.44)">' + scene(FULL) + '</g>' + '<g transform="translate(216,10) scale(0.44)">' + scene(BARE) + '</g>' +
      arrow(188, 66, 213, 66, '#475569') + l1 + l2, 200);
  }
  var overuse = art(beforeAfter(lab(98, 160, 'Trước', 'Before'), lab(302, 160, 'Chặt hết', 'All cut')),
    q('Bên trái: rừng rậm có chim, cá. Bên phải: chỉ còn gốc cây, đất khô, chim bay đi.', 'Left: a thick forest with birds and fish. Right: only stumps, dry soil, no birds.'),
    q('Nếu khai thác quá mức, cây và con vật sẽ ít dần đi.', 'If we take too much, plants and animals become scarce.'));

  var wise = art(card(
    '<path d="M0 150 Q200 130 400 150 V204 Q400 220 384 220 H16 Q0 220 0 204Z" fill="#bbf7d0"/>' +
    g(40, 168, 0.9, D.TREE, 'tree') + g(360, 168, 0.9, D.TREE, 'tree') +
    g(170, 176, 1.2, D.YOUNG, 'young') + g(250, 176, 1.2, D.YOUNG, 'young') +
    g(110, 196, 1.1, D.kid('#f472b6')) + g(138, 140, 1, D.CAN) + g(306, 196, 1.1, D.kid('#60a5fa')) +
    g(90, 50, 1, D.BIRD, 'bird') + g(300, 40, 1, D.BIRD, 'bird'), 220),
  q('Hai bạn nhỏ tưới cây non mới trồng bên bìa rừng. Chim bay trên trời.', 'Two children water young trees at the edge of a forest. Birds fly above.'),
  q('Dùng tiết kiệm và trồng thêm cây giúp thiên nhiên luôn bền vững.', 'Saving resources and planting trees keeps nature healthy.'));

  var wildForest = { svg: D.svg(scene(FULL, { deer: true }), 260),
    alt: q('Hai con hươu và đàn chim sống yên bình trong rừng xanh.', 'Two deer and some birds live peacefully in a green forest.') };

  var saveFood = art(card(
    g(110, 110, 1.4, BOWL) + '<path d="M130 80 L190 50 M136 86 L196 58" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>' +
    g(290, 100, 1.3, NOTEBOOK_FULL) +
    lab(110, 186, 'Ăn hết', 'Eat it all') + lab(290, 186, 'Viết kín trang', 'Fill the pages'), 230),
  q('Bát cơm đã ăn hết sạch, và cuốn vở viết kín trang.', 'An empty, finished bowl and a notebook with full pages.'),
  q('Dùng tiết kiệm thức ăn và giấy vở.', 'Save food and paper every day.'));

  var protect = art(card(
    '<path d="M0 150 Q200 130 400 150 V204 Q400 220 384 220 H16 Q0 220 0 204Z" fill="#bbf7d0"/>' +
    g(200, 176, 1.2, D.YOUNG, 'young') + g(150, 196, 1.1, D.kid('#f472b6')) + g(176, 140, 1, D.CAN) +
    g(300, 196, 1, '<path d="M0 0 V-52" stroke="#475569" stroke-width="5"/>') + g(300, 120, 1, NOSIGN) +
    g(70, 50, 1, D.BIRD, 'bird') + g(130, 34, 1, D.BIRD, 'bird') + g(230, 56, 1, D.BIRD, 'bird'), 220),
  q('Một bạn tưới cây non. Bên cạnh là biển cấm bắt chim, trên trời có đàn chim.', 'A child waters a young tree. Next to it is a sign against catching birds; birds fly above.'),
  q('Trồng cây, bảo vệ con vật hoang dã.', 'Plant trees and protect wild animals.'));

  /* summary: idea in the middle, four boxes */
  function box(x, y, inner, vi, en) {
    return '<rect x="' + x + '" y="' + y + '" width="188" height="174" rx="16" fill="#fff" stroke="#16a34a" stroke-width="3"/>' + inner +
      lab(x + 94, y + 138, vi, en, { size: 24 });
  }
  var mapSvg = '<svg viewBox="0 0 400 446" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="446" rx="16" fill="#f0fdf4"/>' +
    box(8, 8, g(66, 56, 1, BOWL) + g(140, 64, 0.6, NOTEBOOK_FULL), 'Dùng tiết kiệm', 'Waste less') +
    box(204, 8, g(262, 100, 1.2, D.YOUNG) + g(340, 100, 1.2, D.YOUNG) + g(300, 100, 0.85, D.kid('#60a5fa')), 'Trồng thêm cây', 'Plant more trees') +
    box(8, 264, g(102, 322, 0.95, NOSIGN), 'Không săn bắt', 'Do not hunt') +
    box(204, 264, g(298, 336, 0.62, D.TREE) + '<path d="M214 340 Q298 324 382 340 V370 H214Z" fill="#7dd3fc"/>' + g(262, 354, 0.8, D.FISH) + g(336, 352, 0.8, D.FISH), 'Giữ sạch nơi ở', 'Keep homes clean') +
    '<rect x="70" y="187" width="260" height="72" rx="36" fill="#dcfce7" stroke="#16a34a" stroke-width="4"/>' + lab(200, 218, 'Sử dụng hợp lí', 'Wise use', { fill: '#166534' }) + '</svg>';

  /* ---------- questions ---------- */
  function choice(text, feedback, correct, picSvg, alt) {
    var o = { text: text, feedback: feedback, correct: !!correct };
    if (picSvg) { o.svg = picSvg; o.alt = alt; }
    return o;
  }
  function question(id, kind, prompt, options, explain, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, alt) { return { svg: svg, alt: alt }; }
  function review(id, front, back) { return { id: id, front: front, back: back }; }
  function search(lang, title, term) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term) };
  }

  KL.registerLesson({
    id: 's3-use-wisely', version: 1, minutes: 20,
    summary: q('Con chặt cây, trồng cây, vứt và nhặt rác để thấy rừng và suối thay đổi ra sao.', 'Cut and plant trees, drop and pick up litter, and see how the forest and stream change.'),
    terms: [
      { vi: 'sử dụng hợp lí', en: 'wise use', note: q('Dùng vừa đủ, tiết kiệm và không gây cạn kiệt.', 'Using just enough, without waste, so nothing runs out.') },
      { vi: 'khai thác quá mức', en: 'overuse', note: q('Lấy quá nhiều, quá nhanh so với tốc độ lớn lại.', 'Taking too much, faster than nature can grow back.') },
      { vi: 'tiết kiệm', en: 'save', note: q('Dùng cẩn thận, không bỏ phí đồ dùng hay thức ăn.', 'Using things carefully without wasting goods or food.') },
      { vi: 'động vật hoang dã', en: 'wild animals', note: q('Các loài vật sống tự nhiên trong rừng, biển, không do người nuôi.', 'Animals that live naturally in forests or seas, not raised by people.') },
      { vi: 'cạn kiệt', en: 'run out', note: q('Ít dần đi cho tới khi không còn nữa.', 'Becoming fewer and fewer until none are left.') }
    ],
    videos: [
      search('vi', q('Sử dụng hợp lí thực vật và động vật', 'Using plants and animals wisely (Vietnamese)'), 'Kết nối tri thức TNXH 3 Bài 16 Sử dụng hợp lí thực vật và động vật'),
      search('en', q('Bảo vệ rừng và động vật hoang dã', 'Protecting forests and wildlife'), 'why we should protect forests and wildlife for kids')
    ],
    steps: {
      hook: {
        scenario: q('Người ta chặt hết rừng để lấy gỗ mà không trồng lại.', 'People cut down a whole forest for wood and plant no new trees.'),
        figure: picture(overuse),
        prompt: q('Điều gì sẽ xảy ra?', 'What will happen?'),
        options: [
          { text: q('Rừng tự mọc lại ngay hôm sau', 'The forest grows back the next day') },
          { text: q('Cây cạn dần, thú mất nơi ở', 'Trees run out and animals lose homes') },
          { text: q('Con vật chuyển lên sống trong phố', 'Wild animals move into the city') }
        ],
        answer: 1,
        reveal: q('Cây rừng cần rất nhiều năm mới lớn. Mất rừng, gỗ cạn dần, chim thú không còn chỗ sống và khó tìm thức ăn.', 'Forest trees take many years to grow. Without the forest, wood runs out and wild animals lose their homes and food.')
      },
      explore: {
        widget: 's3-use-wisely/forest',
        intro: q('Con chạm các nút và nhìn rừng, chim, suối, cá thay đổi.', 'Tap the buttons and watch the forest, birds, stream and fish change.'),
        tasks: [
          { id: 'cut', auto: true, text: q('Chạm “Chặt cây quá nhiều”. Chim còn ở lại không?', 'Tap “Cut too many trees”. Do the birds stay?') },
          { id: 'plant', auto: true, text: q('Chạm “Trồng cây non” tới khi rừng đủ cây. Chim có quay lại không?', 'Tap “Plant young trees” until the forest is full. Do the birds come back?') },
          { id: 'clean', auto: true, text: q('Chạm “Vứt rác xuống suối”, rồi “Nhặt rác ở suối” tới khi suối sạch. Cá có quay về không?', 'Tap “Throw litter in the stream”, then “Pick litter from the stream” until it is clean. Do the fish come back?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Vì sao phải dùng hợp lí?', 'Why use them wisely?'), items: [gifts, overuse, wise] },
        { type: 'callout', kind: 'myth', text: q('“Cây cối và con vật tự nhiên lấy mãi không hết.” Không đúng. Nếu lấy quá nhanh, chúng sẽ cạn kiệt hoặc mất hẳn.', '“Wild plants and animals never run out.” Not true. If taken too fast, they can run out or disappear.') },
        { type: 'text', text: q('Giữ sạch nơi sống và không săn bắt con vật hoang dã giúp nhiều loài sống lâu dài.', 'Keeping habitats clean and not hunting wild animals helps many species survive for a long time.') },
        { type: 'check', question: question('c-paper', 'explain',
          q('Việc làm nào dưới đây giúp sử dụng hợp lí thực vật?', 'Which action below uses plants wisely?'), [
            choice(q('Viết kín trang vở, không xé giấy', 'Fill notebook pages, do not tear them'), q('Giấy làm từ gỗ cây, dùng hết trang là tiết kiệm cây.', 'Right. Paper comes from trees, so using every page saves trees.'), true,
              pic(g(80, 60, 1.1, NOTEBOOK_FULL)), q('Cuốn vở mở, hai trang viết kín dòng.', 'An open notebook with both pages fully written.')),
            choice(q('Xé giấy trắng gấp máy bay chơi', 'Tear clean pages for paper planes'), q('Giấy làm từ gỗ cây. Xé giấy lãng phí là làm tốn thêm cây xanh.', 'Paper comes from trees. Wasting paper means more trees are cut down.'), false,
              pic(g(52, 62, 1, TORN) + g(106, 60, 0.9, PLANE)), q('Một trang giấy bị xé và một chiếc máy bay giấy.', 'A torn page and a paper plane.')),
            choice(q('Bẻ cành cây xanh ngoài công viên', 'Break green branches in the park'), q('Bẻ cành làm cây yếu đi và mất bóng mát. Con hãy giữ gìn cây xanh.', 'Breaking branches weakens trees and loses shade. Take care of trees.'), false,
              pic(g(80, 60, 1.1, BROKEN)), q('Một cành cây xanh bị bẻ gãy làm đôi.', 'A green branch snapped in two.'))
          ], q('Tiết kiệm giấy vở và không bẻ cành là cách dùng hợp lí thực vật mỗi ngày.', 'Saving paper and not breaking branches are daily ways to use plants wisely.')) },
        { type: 'check', question: question('c-hunt', 'explain',
          q('Vì sao không nên săn bắt con vật hoang dã trong rừng?', 'Why should we not hunt wild animals in the forest?'), [
            choice(q('Chúng có thể ít dần rồi mất hẳn', 'They may become rare and disappear'), q('Bắt mãi thì con vật ít dần, rồi có thể mất hẳn.', 'Right. If we keep catching them, they become rare and may disappear.'), true),
            choice(q('Thú hoang dã sống ở đâu cũng được', 'Wild animals can live anywhere'), q('Con vật hoang dã chỉ sống tốt ở nơi tự nhiên. Bắt chúng đi, chúng dễ chết.', 'Wild animals live well only in nature. Taken away, they easily die.')),
            choice(q('Trong rừng có quá nhiều con vật rồi', 'The forest already has too many animals'), q('Nhiều loài thú rừng đang rất ít. Săn bắt làm chúng biến mất khỏi tự nhiên.', 'Many forest animals are already rare. Hunting can make them vanish.'))
          ], q('Không săn bắt giúp con vật hoang dã sống an toàn và sinh con.', 'Not hunting keeps wild animals safe so they can have young.'), wildForest) },
        { type: 'callout', kind: 'model', text: q('Trong trò chơi, cây non mọc ngay. Ngoài đời, cây non cần nhiều năm mới lớn thành rừng.', 'In the game, young trees appear at once. In real life, they take many years to become a forest.') }
      ] },
      summary: {
        links: [
          { lesson: 's3-plant-parts', note: q('Bài Bộ phận của thực vật: cây cho ta gỗ, rau, quả. Bài này con học dùng chúng tiết kiệm.', 'Plant parts lesson: plants give us wood, vegetables and fruit. This lesson: use them wisely.') },
          { lesson: 's3-animal-parts', note: q('Bài Bộ phận của động vật: con vật có lông, vảy, cánh. Bài này con học bảo vệ chúng.', 'Animal parts lesson: animals have fur, scales and wings. This lesson: protect them.') }
        ],
        figure: { svg: mapSvg, alt: q('Sơ đồ: ở giữa là “Sử dụng hợp lí”, bốn ô: dùng tiết kiệm, trồng thêm cây, không săn bắt, giữ sạch nơi ở.', 'Map: “Wise use” in the middle, four boxes: waste less, plant more trees, do not hunt, keep homes clean.') },
        keyPoints: [
          cardText(gifts, q('Cây và vật cho thức ăn, đồ dùng.', 'Plants and animals give food and goods.')),
          cardText(overuse, q('Lấy quá mức sẽ làm cạn kiệt.', 'Taking too much makes them run out.')),
          cardText(saveFood, q('Dùng tiết kiệm thức ăn và giấy vở.', 'Save food and paper every day.')),
          cardText(protect, q('Trồng cây, bảo vệ con vật hoang dã.', 'Plant trees and protect wild animals.'))
        ]
      },
      practice: { questions: [
        question('p-from-plants', 'connect', q('Bài Bộ phận của thực vật cho biết thân cây to cho ta gỗ. Đồ dùng nào dưới đây làm từ thực vật?', 'The plant parts lesson showed that thick trunks give us wood. Which item below is made from plants?'), [
          choice(q('Chiếc thìa bằng kim loại', 'A metal spoon'), q('Thìa kim loại không làm từ cây. Giấy vở mới làm từ gỗ cây.', 'Metal spoons do not come from plants. Notebook paper is made from wood.'), false,
            pic(g(80, 60, 1.2, SPOON)), q('Một chiếc thìa kim loại.', 'A metal spoon.')),
          choice(q('Cuốn vở viết bằng giấy', 'A paper notebook'), q('Giấy vở làm từ gỗ của cây.', 'Right. Notebook paper is made from wood.'), true,
            pic(g(80, 60, 1.1, NOTEBOOK_CLOSED)), q('Một cuốn vở giấy.', 'A paper notebook.')),
          choice(q('Chiếc chai làm từ nhựa', 'A plastic bottle'), q('Chai nhựa không làm từ cây. Cuốn vở giấy mới có nguồn gốc từ thực vật.', 'Plastic bottles are not made from plants. Paper notebooks come from trees.'), false,
            pic(g(80, 64, 1, BOTTLE)), q('Một chai nhựa.', 'A plastic bottle.'))
        ], q('Gỗ từ cây dùng để làm bàn ghế, nhà cửa và giấy viết.', 'Wood from trees is used for furniture, houses and paper.'),
          { svg: bridge([['Thân cây to', 'A thick trunk'], ['Cho ta gỗ', 'Gives us wood'], ['Gỗ làm thành đồ dùng', 'Wood becomes things we use']]),
            alt: q('Sơ đồ nối bài: thân cây to cho ta gỗ, gỗ làm thành đồ dùng.', 'Link diagram: a thick trunk gives wood, and wood becomes things we use.') }),
        question('p-leftover', 'find-error', q('Bạn Minh lấy đầy một đĩa thịt rồi ăn dở, bỏ đi. Bạn làm sai ở đâu?', 'Minh takes a full plate of meat and throws half away. What is wrong?'), [
          choice(q('Không sai vì nhà có nhiều tiền', 'Nothing, his family has money'), q('Dù có tiền, bỏ phí thức ăn vẫn phí con vật và công nuôi trồng.', 'Even with money, wasting food wastes animals and farmers’ work.')),
          choice(q('Nên lấy thêm rau cho đĩa đầy hơn', 'He should add more vegetables too'), q('Chỉ nên lấy vừa đủ ăn. Lấy thêm rồi bỏ đi càng lãng phí.', 'Take only what you can finish. Taking more and throwing it away wastes more.')),
          choice(q('Lấy quá nhiều, gây lãng phí thức ăn', 'He took too much and wasted food'), q('Lấy vừa đủ và ăn hết thì không phí thức ăn.', 'Right. Take just enough and finish it, so no food is wasted.'), true)
        ], q('Lấy thức ăn vừa đủ và ăn hết suất là dùng hợp lí thực vật và động vật.', 'Taking just enough food and finishing it uses plants and animals wisely.'),
        fig(card(g(200, 120, 1.5, PLATE) + g(340, 196, 1.1, D.kid('#60a5fa')), 220), q('Một đĩa còn nhiều miếng thịt ăn dở, cạnh đó là bạn Minh.', 'A plate with lots of half-eaten meat, next to Minh.'))),
        question('p-baby-fish', 'what-if', q('Nếu người ta bắt hết cá nhỏ ngoài sông, sau này sẽ ra sao?', 'If people catch all the baby fish in a river, what happens later?'), [
          choice(q('Cá con tự sinh ra gấp đôi ngay', 'Baby fish double right away'), q('Cá con bị bắt hết thì không còn cá lớn đẻ trứng. Sông dần hết cá.', 'With no baby fish to grow up and lay eggs, the river runs out of fish.')),
          choice(q('Nước sông sẽ trở nên sạch hơn', 'The river water gets cleaner'), q('Cá là một phần của dòng sông. Mất cá không làm nước sạch hơn.', 'Fish belong in the river. Losing them does not make the water cleaner.')),
          choice(q('Cá không kịp lớn, sông sẽ hết cá', 'Fish cannot grow up and the river runs out'), q('Cá nhỏ cần thời gian lớn lên rồi mới đẻ trứng.', 'Right. Baby fish need time to grow up before they lay eggs.'), true)
        ], q('Không bắt cá quá nhỏ giúp cá có thời gian lớn lên và sinh sản tiếp.', 'Leaving baby fish alone lets them grow up and have young.'),
        fig(card('<path d="M0 90 Q200 74 400 90 V204 Q400 220 384 220 H16 Q0 220 0 204Z" fill="#7dd3fc"/>' + g(200, 110, 1.6, NET) +
          [[160, 130], [190, 140], [220, 132], [176, 158], [206, 162], [236, 150], [150, 150], [250, 128]].map(function (p) { return babyFish(p[0], p[1]); }).join(''), 220),
        q('Chiếc lưới mắt dày vớt cả đàn cá con nhỏ xíu dưới sông.', 'A fine net scoops up a whole group of tiny baby fish.'))),
        question('p-wild', 'explain', q('Việc làm nào giúp bảo vệ động vật hoang dã?', 'Which action helps protect wild animals?'), [
          choice(q('Mua chim rừng về nhốt trong lồng', 'Buy wild birds to keep in a cage'), q('Chim rừng cần bay ngoài trời. Mua chim rừng làm người ta bắt thêm chim.', 'Wild birds need the open sky. Buying them makes people catch more.')),
          choice(q('Không mua đồ làm từ thú rừng', 'Do not buy things made from wild animals'), q('Không ai mua thì người ta thôi săn bắt.', 'Right. If nobody buys, people stop hunting.'), true),
          choice(q('Đuổi bắt rùa nhỏ ở ven rừng', 'Catch small turtles near the forest'), q('Con vật nào cũng cần sống ở nơi tự nhiên. Không bắt chúng mới là bảo vệ.', 'Every wild animal needs its natural home. Leaving them alone protects them.'))
        ], q('Không săn bắt và không mua đồ làm từ thú rừng giúp bảo vệ động vật hoang dã.', 'No hunting and no buying wild animal goods help protect wildlife.')),
        question('p-small-plants', 'find-error', q('Bạn Hoa nói chỉ cần bảo vệ cây to, còn cỏ và cây nhỏ nhổ hết cũng được. Đúng không?', 'Hoa says only big trees matter and small plants can all be pulled up. Is she right?'), [
          choice(q('Đúng, vì cỏ không cho gỗ', 'Yes, because grass gives no wood'), q('Cây nhỏ và cỏ giữ đất, là thức ăn và chỗ trú cho sâu bọ, chim nhỏ.', 'Small plants and grass hold the soil and feed and shelter insects and small birds.')),
          choice(q('Sai, vì cây nhỏ cũng có ích', 'No, small plants are useful too'), q('Cỏ và cây nhỏ cũng giữ đất và nuôi nhiều con vật nhỏ.', 'Right. Grass and small plants also hold soil and feed many small animals.'), true),
          choice(q('Đúng, vì cỏ mọc rất nhanh', 'Yes, because grass grows fast'), q('Dù mọc nhanh, cây nhỏ vẫn cần giữ gìn để bảo vệ đất và con vật nhỏ.', 'Even fast-growing plants protect the soil and support small animals.'))
        ], q('Mọi loài cây, từ cây to đến cỏ nhỏ, đều có ích trong tự nhiên.', 'All plants, from tall trees to small grass, are useful in nature.'),
        fig(card('<path d="M0 150 Q200 136 400 150 V204 Q400 220 384 220 H16 Q0 220 0 204Z" fill="#bbf7d0"/>' +
          [150, 200, 250, 300, 350].map(function (x) { return grass(x, 196); }).join('') +
          g(190, 110, 1.2, BUTTERFLY) + g(300, 130, 1.2, BUTTERFLY) + g(70, 200, 1.1, D.kid('#f472b6')) +
          '<path d="M82 150 L130 176" stroke="#fcd9b6" stroke-width="7" stroke-linecap="round"/>', 220),
        q('Bạn Hoa chỉ vào đám cỏ xanh ven đường, có hai con bướm đậu.', 'Hoa points at green grass by the road with two butterflies.'))),
        question('p-school-trees', 'what-if', q('Nếu cả trường cùng trồng thêm nhiều cây xanh, sân trường sẽ ra sao?', 'If the whole school plants many more trees, how will the schoolyard change?'), [
          choice(q('Sân trường sẽ nóng và bụi hơn', 'Hotter and dustier'), q('Tán lá che nắng và cản bụi. Nhiều cây làm sân trường mát hơn.', 'Leaves give shade and trap dust. More trees make the yard cooler.')),
          choice(q('Cây lớn lên không có ích gì', 'The trees bring no benefit'), q('Cây xanh cho bóng mát, làm sạch không khí và là chỗ ở cho chim.', 'Trees give shade, clean the air and are homes for birds.')),
          choice(q('Sân trường mát và trong lành hơn', 'Cooler yard and cleaner air'), q('Cây cho bóng mát và làm không khí trong lành.', 'Right. Trees give shade and make the air fresh.'), true)
        ], q('Trồng thêm cây xanh mang lại bóng mát, không khí trong lành và chỗ ở cho con vật.', 'More trees bring shade, fresh air and homes for animals.'),
        fig(card('<path d="M0 120 H400 V204 Q400 220 384 220 H16 Q0 220 0 204Z" fill="#e7d3a1"/>' + g(110, 122, 1, SCHOOL) +
          hole(260, 160) + hole(330, 190) + hole(230, 200) + g(320, 150, 1, D.YOUNG, 'young') + g(370, 150, 1, D.YOUNG, 'young'), 220),
        q('Sân trường rộng, có ba hố đất mới đào và hai cây non chờ trồng.', 'A big schoolyard with three freshly dug holes and two young trees ready to plant.')))
      ] },
      apply: {
        intro: q('Ở nhà và ngoài chợ, con chọn cách dùng hợp lí.', 'At home and at the market, choose the wise way.'),
        questions: [
          question('a-blank-pages', 'real-world', q('Cuối năm học, vở của con còn nhiều trang trắng. Con nên làm gì?', 'At the end of the school year, your notebook has many blank pages. What should you do?'), [
            choice(q('Vứt vào thùng rác cho gọn cặp', 'Throw it in the bin'), q('Trang trắng vẫn viết nháp tốt. Vứt đi là phí gỗ cây làm giấy.', 'Blank pages are fine for rough work. Throwing them away wastes trees.')),
            choice(q('Giữ lại làm giấy nháp năm sau', 'Keep it as scrap paper for next year'), q('Dùng hết giấy là tiết kiệm cây.', 'Right. Using all the paper saves trees.'), true),
            choice(q('Xé vụn tung lên sân cho vui', 'Tear it up and throw it around for fun'), q('Xé giấy vừa xả rác vừa phí cây. Con hãy dùng hết trang trắng.', 'Tearing paper makes litter and wastes trees. Use the blank pages.'))
          ], q('Dùng nốt giấy trắng giúp tiết kiệm giấy và bớt chặt cây.', 'Using up blank pages saves paper and means fewer trees are cut.'),
          fig(card(g(200, 110, 2, NOTEBOOK_HALF), 220), q('Cuốn vở mở: trang trái viết kín, trang phải còn trắng.', 'An open notebook: the left page is written, the right page is blank.'))),
          question('a-market-bird', 'real-world', q('Ở chợ, con thấy người bán một chú chim rừng bị nhốt. Con nên nói gì với bố mẹ?', 'At the market, you see a wild bird in a cage for sale. What should you tell your parents?'), [
            choice(q('Mua về nhốt lồng cho vui nhà', 'Buy it to keep in a cage at home'), q('Mua chim rừng khiến người ta tiếp tục bắt thêm chim ngoài tự nhiên.', 'Buying wild birds makes people catch even more birds.')),
            choice(q('Mua về nấu ăn thử cho biết', 'Buy it to try eating it'), q('Chim rừng là con vật hoang dã, cần bảo vệ chứ không mua bán hay ăn thịt.', 'Wild birds need protection. They should not be bought or eaten.')),
            choice(q('Nhà mình đừng mua thú rừng ạ', 'Let us not buy wild animals'), q('Không ai mua thì người ta thôi bắt chim rừng.', 'Right. If nobody buys, people stop catching wild birds.'), true)
          ], q('Không mua bán động vật hoang dã là cách đơn giản để bảo vệ chúng.', 'Not buying wild animals is a practical way to protect them.'),
          fig(card(g(200, 128, 1.9, CAGE) + g(200, 140, 1.4, CAGED_BIRD), 220), q('Một chú chim rừng bị nhốt trong lồng nhỏ ở chợ.', 'A wild bird shut in a small cage at a market.'))),
          question('a-leftover-rice', 'real-world', q('Sau bữa tối, nhà con còn một hộp cơm thừa sạch. Làm thế nào là hợp lí nhất?', 'After dinner, your family has a clean box of leftover rice. What is the wisest choice?'), [
            choice(q('Cất tủ lạnh để hôm sau ăn tiếp', 'Keep it in the fridge for tomorrow'), q('Cơm sạch cất tủ lạnh, hôm sau hâm nóng vẫn ngon.', 'Right. Clean rice kept in the fridge is still good tomorrow.'), true),
            choice(q('Đổ hết đi vì để mai mất ngon', 'Throw it all away now'), q('Cơm sạch cất tủ lạnh, hôm sau rang hay hâm nóng vẫn ngon, đỡ phí gạo.', 'Clean rice in the fridge can be fried or heated tomorrow, so no rice is wasted.')),
            choice(q('Lần sau nấu thật nhiều cho thừa', 'Next time, cook far too much'), q('Nấu vừa đủ ăn giúp tiết kiệm gạo và công sức của bác nông dân.', 'Cooking just enough saves rice and the farmers’ hard work.'))
          ], q('Cất cơm thừa sạch sẽ và nấu vừa đủ là dùng hợp lí thực vật.', 'Keeping clean leftovers and cooking just enough uses plant food wisely.'),
          fig(card(g(130, 130, 1.4, BOX) + arrow(196, 120, 256, 120, '#475569') + g(320, 116, 1.25, FRIDGE), 230), q('Hộp cơm đậy nắp, mũi tên chỉ vào tủ lạnh.', 'A closed box of rice with an arrow to the fridge.')))
        ],
        mission: q('Con cùng bố mẹ tìm ở nhà một thứ còn dùng được, như vở còn trang trắng hay thức ăn còn sạch. Cả nhà cùng dùng nốt nhé.', 'With your parents, find something at home that can still be used: a notebook with blank pages, clean leftover food. Use it up together.')
      },
      review: { cards: [
        review('gifts', q('Thực vật và động vật cho con người những gì?', 'What do plants and animals give people?'), q('Thức ăn, đồ dùng, thuốc và chỗ ở.', 'Food, goods, medicine and shelter.')),
        review('overuse', q('Khai thác cây và con vật quá mức thì sao?', 'What happens if we overuse plants and animals?'), q('Chúng sẽ ít dần hoặc mất hẳn.', 'They become scarce or disappear.')),
        review('paper', q('Giấy vở làm từ đâu?', 'Where does notebook paper come from?'), q('Từ gỗ của cây.', 'From the wood of trees.')),
        review('daily', q('Nêu hai cách dùng hợp lí thực vật mỗi ngày.', 'Name two daily ways to use plants wisely.'), q('Tiết kiệm giấy vở và không bỏ phí thức ăn.', 'Save paper and do not waste food.')),
        review('hunt', q('Vì sao không nên săn bắt động vật hoang dã?', 'Why should we not hunt wild animals?'), q('Để chúng không ít dần rồi mất hẳn.', 'So they do not become rare and disappear.')),
        review('trees', q('Trồng thêm cây xanh mang lại lợi ích gì?', 'What do new trees give us?'), q('Bóng mát, không khí sạch và chỗ ở cho chim thú.', 'Shade, clean air and homes for animals.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
