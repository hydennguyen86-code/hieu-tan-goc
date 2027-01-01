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
  /* Nhãn hai dòng: chữ Anh cỡ >= 18, cách dòng Việt >= 1,1 lần cỡ chữ (luật 91). */
  function lab(x, y, vi, en, o) {
    o = o || {};
    var size = o.size || 24, a = ' x="' + x + '" text-anchor="' + (o.anchor || 'middle') + '" fill="' + (o.fill || INK) + '" font-weight="800"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + size + '">' + S.esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + Math.ceil(size * 1.1)) + '" font-size="' + Math.max(18, Math.round(size * 0.8)) + '">' + S.esc(en) + '</text></g>';
  }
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
        '<g class="bi-svg"><text class="vi" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 32) + '" font-size="22">' + r[0] + '</text>' +
        '<text class="en" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 58) + '" font-size="18">' + r[1] + '</text></g>';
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
  var TOWEL = '<path d="M-50 -36 H50" stroke="#92400e" stroke-width="6" stroke-linecap="round"/><path d="M-32 -38 Q-32 -42 -28 -42 H28 Q32 -42 32 -38 V34 H-32Z" fill="#fbcfe8" stroke="#be185d" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M-31 14 H31 M-31 22 H31" stroke="#be185d" stroke-width="2.5"/><path d="M-26 35 v7 M-16 35 v7 M-6 35 v7 M4 35 v7 M14 35 v7 M24 35 v7" stroke="#be185d" stroke-width="2.5" stroke-linecap="round"/>';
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

  var hookForest = art(card(
    '<g transform="translate(8,10) scale(0.44)">' + scene(FULL) + '</g>' +
    arrow(188, 66, 213, 66, '#475569') +
    '<rect x="218" y="12" width="172" height="110" rx="14" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    '<text x="304" y="82" text-anchor="middle" font-size="44" font-weight="800" fill="#ea580c">?</text>' +
    lab(98, 160, 'Rừng xanh', 'Green forest') + lab(304, 160, 'Chặt hết → ?', 'All cut → ?'), 206),
    q('Bên trái: rừng xanh có chim và cá. Mũi tên chỉ sang ô dấu hỏi sau khi chặt hết cây.', 'Left: a green forest with birds and fish. An arrow points to a question mark after all trees are cut.'),
    q('', ''));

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
      lab(x + 94, y + 138, vi, en, { size: 22 });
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

  /* ---------- Added 11/12/2026 (Tự soạn theo SGK Tự nhiên và Xã hội 3 (Kết nối tri thức), Bài 16; words and picture our own) ---------- */
  /* apply, after a-leftover-rice: soapy hands over a home sink, the tap above has only a "?" (no running water, no closed tap drawn) */
  var figSoapHands = card(
    '<rect class="tap" x="196" y="22" width="90" height="14" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
    '<rect x="262" y="10" width="22" height="12" rx="4" fill="#64748b"/>' +
    '<path d="M212 36 V66" fill="none" stroke="#64748b" stroke-width="12" stroke-linecap="round"/>' +
    T(250, 86, '?', '?', { size: 34, weight: 800, fill: '#ea580c' }) +
    lab(96, 48, 'Vòi nước: ?', 'Tap: ?', { size: 22 }) +
    '<path class="sink" d="M74 150 H326 Q320 204 200 206 Q80 204 74 150Z" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>' +
    '<ellipse cx="176" cy="122" rx="42" ry="22" fill="#fcd9b6" stroke="#b45309" stroke-width="2.5" transform="rotate(-18 176 122)"/>' +
    '<ellipse cx="228" cy="122" rx="42" ry="22" fill="#fcd9b6" stroke="#b45309" stroke-width="2.5" transform="rotate(18 228 122)"/>' +
    [[160, 106, 9], [182, 98, 8], [202, 108, 11], [224, 98, 8], [244, 108, 9], [200, 132, 9], [172, 134, 7], [230, 134, 8], [148, 122, 6], [256, 122, 6]].map(function (b) {
      return '<circle class="bubble" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#fff" stroke="#93c5fd" stroke-width="2"/>';
    }).join('') +
    lab(200, 232, 'Xoa xà phòng', 'Rubbing soap', { size: 22 }), 270);

  KL.registerLesson({
    id: 's3-use-wisely', version: 5, minutes: 20,
    summary: q('Con chặt cây, trồng cây, vứt và nhặt rác để thấy rừng và suối thay đổi ra sao.', 'Cut and plant trees, drop and pick up litter, and see how the forest and stream change.'),
    terms: [
      { vi: 'sử dụng hợp lí', en: 'wise use', note: q('Dùng vừa đủ, tiết kiệm và không gây cạn kiệt.', 'Using just enough, without waste, so nothing runs out.') },
      { vi: 'khai thác quá mức', en: 'overuse', note: q('Lấy quá nhiều, quá nhanh so với tốc độ lớn lại.', 'Taking too much, faster than nature can grow back.') },
      { vi: 'tiết kiệm', en: 'save', note: q('Dùng cẩn thận, không bỏ phí đồ dùng hay thức ăn.', 'Using things carefully without wasting goods or food.') },
      { vi: 'động vật hoang dã', en: 'wild animals', note: q('Các loài vật sống tự nhiên trong rừng, biển, không do người nuôi.', 'Animals that live naturally in forests or seas, not raised by people.') },
      { vi: 'cạn kiệt', en: 'run out', note: q('Ít dần đi cho tới khi không còn nữa.', 'Becoming fewer and fewer until none are left.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-16',
        title: { vi: 'Việc làm hợp lí và chưa hợp lí với cây, con vật hằng ngày', en: 'Everyday ways we use plants and animals well, or badly' },
        url: 'https://www.youtube.com/watch?v=5FQaCg3cMRQ' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-16',
        title: { vi: 'Khai thác quá mức gây hại gì, cần làm gì', en: 'What overuse harms and what we can do' },
        url: 'https://www.youtube.com/watch?v=GWjQwVxgYQU' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Tiết kiệm thức ăn, giấy vở để giữ tài nguyên', en: 'Saving food and paper to protect resources' },
        url: 'https://www.youtube.com/watch?v=vqvmO-vWJ7g' },
      search('en', q('Bảo vệ rừng và động vật hoang dã', 'Protecting forests and wildlife'), 'why we should protect forests and wildlife for kids')
    ],
    steps: {
      hook: {
        scenario: q('Người ta chặt hết rừng để lấy gỗ mà không trồng lại.', 'People cut down a whole forest for wood and plant no new trees.'),
        figure: picture(hookForest),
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
          q('Bi nói: "Chỉ bắt một con hươu mẹ thì có sao đâu." Con nghĩ thế nào?', 'Bi says: "Catching just one mother deer is fine." What do you think?'), [
            choice(q('Có hại, vì hươu con khó sống sót', 'Harmful: the fawns may not survive'), q('Hươu con cần sữa mẹ. Mất mẹ, cả đàn ít đi.', 'Fawns need their mother’s milk. Without her, the herd shrinks.'), true),
            choice(q('Không hại, vì rừng còn nhiều hươu', 'Harmless: the forest has many deer'), q('Nhiều loài thú rừng đang rất ít. Mỗi con đều quý.', 'Many forest animals are already rare. Each one matters.')),
            choice(q('Không hại, vì hươu con tự lớn được', 'Harmless: fawns grow up by themselves'), q('Hươu con còn bú, chưa tự kiếm ăn được.', 'Fawns still drink milk and cannot find food alone.'))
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
        question('p-from-plants', 'connect', q('Bài Bộ phận của thực vật cho biết cây có quả. Quả bông chín cho sợi trắng mềm. Đồ nào dưới đây làm từ sợi đó?', 'The plant parts lesson showed that plants have fruits. A ripe cotton boll gives soft white fibre. Which item is made from it?'), [
          choice(q('Chiếc thìa bằng kim loại', 'A spoon made of metal'), q('Thìa này làm từ kim loại. Sợi bông mềm, không làm được thìa cứng.', 'This spoon is made of metal. Soft cotton fibre cannot make a hard spoon.'), false,
            pic(g(80, 60, 1.2, SPOON)), q('Một chiếc thìa kim loại.', 'A metal spoon.')),
          choice(q('Chiếc khăn mặt bằng vải', 'A towel made of cloth'), q('Sợi bông được dệt thành vải, rồi may thành khăn.', 'Cotton fibre is woven into cloth, then sewn into towels.'), true,
            pic(g(80, 60, 1.1, TOWEL)), q('Một chiếc khăn mặt vắt trên thanh treo.', 'A towel hanging on a rail.')),
          choice(q('Chiếc chai làm từ nhựa', 'A bottle made of plastic'), q('Chai này làm từ nhựa, không làm từ sợi của cây.', 'This bottle is made of plastic, not of plant fibre.'), false,
            pic(g(80, 64, 1, BOTTLE)), q('Một chai nhựa.', 'A plastic bottle.'))
        ], q('Cây bông cho sợi để dệt vải. Vì vậy khăn, áo bằng vải bông có nguồn gốc từ thực vật.', 'Cotton plants give fibre for cloth. So cotton towels and shirts come from plants.'),
          { svg: bridge([['Quả bông chín', 'A ripe cotton boll'], ['Cho sợi trắng mềm', 'Gives soft white fibre'], ['Làm ra đồ gì?', 'What is it made into?']]),
            alt: q('Sơ đồ nối bài: quả bông chín cho sợi trắng mềm, sợi đó làm ra đồ gì?', 'Link diagram: a ripe cotton boll gives soft white fibre. What is it made into?') }),
        question('p-leftover', 'find-error', q('Bạn Minh lấy đầy một đĩa thịt rồi ăn dở, bỏ đi. Bạn làm sai ở đâu?', 'Minh takes a full plate of meat and throws half away. What is wrong?'), [
          choice(q('Không sai vì nhà có nhiều tiền', 'Nothing, his family has money'), q('Dù có tiền, bỏ phí thức ăn vẫn phí con vật và công nuôi trồng.', 'Even with money, wasting food wastes animals and farmers’ work.')),
          choice(q('Nên lấy thêm rau cho đĩa đầy hơn', 'He should add more vegetables too'), q('Chỉ nên lấy vừa đủ ăn. Lấy thêm rồi bỏ đi càng lãng phí.', 'Take only what you can finish. Taking more and throwing it away wastes more.')),
          choice(q('Lấy quá nhiều, gây lãng phí thức ăn', 'He took too much and wasted food'), q('Lấy vừa đủ và ăn hết thì không phí thức ăn.', 'Right. Take just enough and finish it, so no food is wasted.'), true)
        ], q('Lấy thức ăn vừa đủ và ăn hết suất là dùng hợp lí thực vật và động vật.', 'Taking just enough food and finishing it uses plants and animals wisely.'),
        fig(card(g(200, 120, 1.5, PLATE) + g(340, 196, 1.1, D.kid('#60a5fa')), 220), q('Một đĩa còn nhiều miếng thịt ăn dở, cạnh đó là bạn Minh.', 'A plate with lots of half-eaten meat, next to Minh.'))),
        question('p-baby-fish', 'what-if', q('Nếu người ta bắt hết cá nhỏ ngoài sông, sau này sẽ ra sao?', 'If people catch all the baby fish in a river, what happens later?'), [
          choice(q('Cá con tự sinh ra gấp đôi ngay', 'Baby fish double right away'), q('Cá con bị bắt hết thì không còn cá lớn đẻ trứng. Sông dần hết cá.', 'With no baby fish to grow up and lay eggs, the river runs out of fish.')),
          choice(q('Nước sông sẽ trở nên sạch hơn', 'The river water gets cleaner'), q('Cá là một phần của dòng sông. Mất cá không làm nước sạch hơn.', 'Fish belong in the river. Losing them does not make the water cleaner.')),
          choice(q('Cá không kịp lớn, sông sẽ hết cá', 'No fish grow up, so none are left'), q('Cá nhỏ cần thời gian lớn lên rồi mới đẻ trứng.', 'Right. Baby fish need time to grow up before they lay eggs.'), true)
        ], q('Không bắt cá quá nhỏ giúp cá có thời gian lớn lên và sinh sản tiếp.', 'Leaving baby fish alone lets them grow up and have young.'),
        fig(card('<path d="M0 90 Q200 74 400 90 V204 Q400 220 384 220 H16 Q0 220 0 204Z" fill="#7dd3fc"/>' + g(200, 110, 1.6, NET) +
          [[160, 130], [190, 140], [220, 132], [176, 158], [206, 162], [236, 150], [150, 150], [250, 128]].map(function (p) { return babyFish(p[0], p[1]); }).join(''), 220),
        q('Chiếc lưới mắt dày vớt cả đàn cá con nhỏ xíu dưới sông.', 'A fine net scoops up a whole group of tiny baby fish.'))),
        question('p-wild', 'explain', q('Việc làm nào giúp bảo vệ động vật hoang dã?', 'Which action helps protect wild animals?'), [
          choice(q('Mua chim rừng về nhốt trong lồng', 'Buy wild birds to keep in a cage'), q('Chim rừng cần bay ngoài trời. Nhốt trong lồng, chim dễ ốm.', 'Wild birds need the open sky. In a cage they easily get sick.')),
          choice(q('Ngắm thú rừng từ xa, không bắt', 'Watch from afar, do not catch them'), q('Ngắm từ xa thì thú rừng vẫn sống yên trong rừng.', 'Watched from afar, wild animals stay safe in the forest.'), true),
          choice(q('Đuổi bắt rùa nhỏ ở ven rừng', 'Catch small turtles near the forest'), q('Con vật nào cũng cần sống ở nơi tự nhiên. Không bắt chúng mới là bảo vệ.', 'Every wild animal needs its natural home. Leaving them alone protects them.'))
        ], q('Để thú rừng sống yên ở nơi tự nhiên là cách bảo vệ chúng.', 'Leaving wild animals in peace in nature protects them.')),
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
          question('a-market-bird', 'real-world', q('Ở chợ, Nam muốn mua con chim rừng bị nhốt rồi thả cho nó bay đi. Vì sao vẫn không nên mua?', 'At the market, Nam wants to buy a caged wild bird and set it free. Why is buying it still not a good idea?'), [
            choice(q('Chim thả ra sẽ tự quay về lồng', 'A freed bird flies back to its cage'), q('Chim rừng thích bay tự do, không tìm về lồng.', 'Wild birds like to fly free; they do not look for the cage.')),
            choice(q('Chim rừng thả ra không biết bay', 'A freed wild bird cannot fly at all'), q('Chim rừng biết bay. Chuyện đáng lo là người ta lại đi bắt con khác.', 'Wild birds can fly. The worry is that people catch others.')),
            choice(q('Bán được chim, họ lại bắt thêm', 'After a sale, they catch more birds'), q('Nam có ý tốt, nhưng trả tiền thì việc bắt chim vẫn tiếp tục. Nên nhờ bố mẹ báo người có trách nhiệm.', 'Nam means well, but paying keeps the trapping going. Ask parents to report it.'), true)
          ], q('Không mua bán động vật hoang dã là cách đơn giản để bảo vệ chúng.', 'Not buying wild animals is a practical way to protect them.'),
          fig(card(g(200, 128, 1.9, CAGE) + g(200, 140, 1.4, CAGED_BIRD), 220), q('Một chú chim rừng bị nhốt trong lồng nhỏ ở chợ.', 'A wild bird shut in a small cage at a market.'))),
          question('a-leftover-rice', 'real-world', q('Sau bữa tối, nhà con còn một hộp cơm thừa sạch. Làm thế nào là hợp lí nhất?', 'After dinner, your family has a clean box of leftover rice. What is the wisest choice?'), [
            choice(q('Cất tủ lạnh để hôm sau ăn tiếp', 'Keep it in the fridge for tomorrow'), q('Cơm sạch cất tủ lạnh, hôm sau hâm nóng vẫn ngon.', 'Right. Clean rice kept in the fridge is still good tomorrow.'), true),
            choice(q('Đổ hết đi vì để mai mất ngon', 'Throw it all away: it will taste bad'), q('Cơm sạch vẫn còn ăn được, đổ đi sẽ lãng phí gạo. Con chọn cách bảo quản khác nhé.', 'Clean rice is still good to eat, so throwing it away wastes food. Pick a better way to keep it.')),
            choice(q('Để trên bàn qua đêm cho tiện ăn', 'Leave it on the table overnight'), q('Cơm để ngoài qua đêm dễ thiu, ăn vào dễ đau bụng.', 'Rice left out overnight can spoil and upset your stomach.'))
          ], q('Cơm nấu từ hạt lúa. Cất cơm thừa sạch để ăn tiếp là dùng hợp lí thực vật.', 'Rice comes from rice plants. Keeping clean leftovers to eat later uses plants wisely.'),
          fig(card(g(146, 132, 1.5, BOX) + '<circle cx="294" cy="112" r="34" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/><text x="294" y="124" text-anchor="middle" font-size="38" font-weight="800" fill="#ea580c">?</text>' + lab(200, 198, 'Cơm thừa sạch', 'Clean leftover rice', { size: 22 }), 246), q('Hộp cơm thừa sạch đậy nắp kín và dấu hỏi bên cạnh.', 'A closed box of clean leftover rice with a question mark beside it.'))),
          /* Added 11/12/2026 (Tự soạn theo SGK Tự nhiên và Xã hội 3 (Kết nối tri thức), Bài 16) */
          question('s3-uw-apply-save-water', 'real-world', q('Ở nhà, khi đang xoa xà phòng rửa tay trước bữa ăn, con làm gì để tiết kiệm nước sạch?', 'At home, while rubbing soap on your hands before a meal, how can you save clean water?'), [
            choice(q('Khoá vòi lúc xoa xà phòng', 'Turn off the tap while rubbing soap'), q('Đúng! Khoá vòi khi xoa xà phòng giúp nước không chảy phí, xong mới mở lại để xả sạch bọt.', 'Right! Turning off the tap while soaping stops water waste; turn it back on to rinse.'), true),
            choice(q('Mở vòi nước chảy mạnh suốt lúc xoa', 'Leave the tap running fast the whole time'), q('Để nước chảy liên tục lúc chưa xả tay làm lãng phí rất nhiều nước sạch.', 'Letting water run before rinsing wastes a lot of clean water.')),
            choice(q('Để vòi chảy nhỏ thì không phí', 'A small trickle wastes nothing'), q('Vòi chảy nhỏ lâu vẫn tốn nhiều nước. Lúc xoa xà phòng chưa cần nước đâu con.', 'Even a small trickle wastes lots of water. You do not need water while soaping up.'))
          ], q('Làm ướt tay, khoá vòi khi xoa xà phòng rồi mới mở lại để xả giúp tay sạch và không lãng phí nước.', 'Wet your hands, turn off the tap while soaping, then rinse so your hands are clean without wasting water.'),
          fig(figSoapHands, q('Đôi bàn tay đang xoa bọt xà phòng trên bồn rửa, phía trên vòi nước có dấu hỏi.', 'Two hands rubbing soap bubbles over a sink, with a question mark by the tap above.')))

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
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-use-wisely", {
 "figures": {
  "p-wild": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"64\" cy=\"76\" r=\"28\" fill=\"#22c55e\"/><rect x=\"58\" y=\"104\" width=\"12\" height=\"54\" fill=\"#78350f\"/><path d=\"M168,66 Q184,48 202,64 Q220,48 236,66\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"202\" cy=\"64\" r=\"6\" fill=\"#3b82f6\"/><path d=\"M256,144 Q288,108 320,144 Z\" fill=\"#16a34a\" stroke=\"#14532d\" stroke-width=\"2\"/><circle cx=\"330\" cy=\"136\" r=\"9\" fill=\"#4ade80\" stroke=\"#14532d\" stroke-width=\"1.5\"/><line x1=\"268\" y1=\"144\" x2=\"268\" y2=\"156\" stroke=\"#14532d\" stroke-width=\"4\"/><line x1=\"308\" y1=\"144\" x2=\"308\" y2=\"156\" stroke=\"#14532d\" stroke-width=\"4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bảo vệ động vật hoang dã</text><text class=\"en\" x=\"200\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Protect wildlife</text></g></svg>",
   "alt": {
    "vi": "Khu rừng xanh có chim và rùa sống tự do.",
    "en": "A green forest where a bird and a turtle live freely."
   }
  }
 },
 "optionPics": {
  "p-wild": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"46\" y=\"28\" width=\"108\" height=\"92\" rx=\"12\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"3\"/><path d=\"M92 28 Q92 14 100 14 Q108 14 108 28\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\"/><path d=\"M50 98 H150\" stroke=\"#92400e\" stroke-width=\"5\"/><g class=\"bird\" transform=\"translate(98,77) scale(1.15)\"><path class=\"leg\" d=\"M-4 9 V19\" stroke=\"#b45309\" stroke-width=\"2.2\"/><path class=\"leg\" d=\"M4 9 V19\" stroke=\"#b45309\" stroke-width=\"2.2\"/><path d=\"M-12 -2 L-28 5 L-12 7Z\" fill=\"#0369a1\"/><ellipse rx=\"15\" ry=\"10.5\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"1.8\"/><circle cx=\"13\" cy=\"-9\" r=\"7.5\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"1.8\"/><path d=\"M20 -11 L28 -8.5 L20 -6Z\" fill=\"#f59e0b\"/><circle cx=\"15\" cy=\"-10.5\" r=\"1.7\" fill=\"#1e293b\"/></g><path d=\"M64 28 V120 M82 28 V120 M100 28 V120 M118 28 V120 M136 28 V120\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
    "alt": {
     "vi": "Một chú chim rừng bị nhốt trong lồng.",
     "en": "A wild bird shut in a cage."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M0 112 H200 V124 Q200 140 184 140 H16 Q0 140 0 124Z\" fill=\"#bbf7d0\"/><rect x=\"166\" y=\"56\" width=\"10\" height=\"58\" fill=\"#78350f\"/><circle cx=\"172\" cy=\"38\" r=\"24\" fill=\"#22c55e\"/><path d=\"M168 74 H126\" stroke=\"#78350f\" stroke-width=\"5\" stroke-linecap=\"round\"/><g class=\"bird\" transform=\"translate(138,54.5) scale(-0.9,0.9)\"><path class=\"leg\" d=\"M-4 9 V19\" stroke=\"#b45309\" stroke-width=\"2.2\"/><path class=\"leg\" d=\"M4 9 V19\" stroke=\"#b45309\" stroke-width=\"2.2\"/><path d=\"M-12 -2 L-28 5 L-12 7Z\" fill=\"#0369a1\"/><ellipse rx=\"15\" ry=\"10.5\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"1.8\"/><circle cx=\"13\" cy=\"-9\" r=\"7.5\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"1.8\"/><path d=\"M20 -11 L28 -8.5 L20 -6Z\" fill=\"#f59e0b\"/><circle cx=\"15\" cy=\"-10.5\" r=\"1.7\" fill=\"#1e293b\"/></g><rect x=\"33\" y=\"94\" width=\"8\" height=\"24\" rx=\"3\" fill=\"#1e3a8a\"/><rect x=\"45\" y=\"94\" width=\"8\" height=\"24\" rx=\"3\" fill=\"#1e3a8a\"/><rect x=\"28\" y=\"60\" width=\"30\" height=\"38\" rx=\"9\" fill=\"#60a5fa\"/><circle cx=\"43\" cy=\"42\" r=\"17\" fill=\"#fcd9b6\"/><path d=\"M26 41 Q26 22 43 22 Q59 22 60 36 Q46 30 26 41Z\" fill=\"#1e293b\"/><rect x=\"54\" y=\"37\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#334155\"/><rect x=\"72\" y=\"34\" width=\"7\" height=\"16\" rx=\"2\" fill=\"#0f172a\"/><path d=\"M50 68 L66 62 L66 48\" fill=\"none\" stroke=\"#fcd9b6\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
    "alt": {
     "vi": "Bạn nhỏ dùng ống nhòm ngắm chim từ xa.",
     "en": "A child watches a bird from afar with binoculars."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M0 108 H200 V124 Q200 140 184 140 H16 Q0 140 0 124Z\" fill=\"#bbf7d0\"/><path class=\"leg\" d=\"M102 96 V112\" stroke=\"#14532d\" stroke-width=\"8\" stroke-linecap=\"round\"/><path class=\"leg\" d=\"M114 98 V112\" stroke=\"#4d7c0f\" stroke-width=\"8\" stroke-linecap=\"round\"/><path class=\"leg\" d=\"M134 98 V112\" stroke=\"#4d7c0f\" stroke-width=\"8\" stroke-linecap=\"round\"/><path class=\"leg\" d=\"M146 96 V112\" stroke=\"#14532d\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"163\" cy=\"88\" r=\"10\" fill=\"#4ade80\" stroke=\"#14532d\" stroke-width=\"2\"/><circle cx=\"166\" cy=\"86\" r=\"1.8\" fill=\"#1e293b\"/><path d=\"M88 100 Q92 62 124 62 Q156 62 160 100Z\" fill=\"#16a34a\" stroke=\"#14532d\" stroke-width=\"2.5\"/><path d=\"M108 100 L114 78 H134 L140 100 M114 78 L106 68 M134 78 L142 68\" fill=\"none\" stroke=\"#14532d\" stroke-width=\"2\"/><path d=\"M12 22 L76 44\" stroke=\"#78350f\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M76 44 Q88 124 128 122 Q176 118 180 44Z\" fill=\"#e0f2fe\" fill-opacity=\".35\" stroke=\"none\"/><path d=\"M92 46 L112 118 M112 46 L126 121 M132 46 L138 120 M152 46 L150 116 M80 66 H176 M86 88 H169\" stroke=\"#64748b\" stroke-width=\"1.6\"/><ellipse cx=\"128\" cy=\"44\" rx=\"52\" ry=\"10\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\"/><path d=\"M76 44 Q88 124 128 122 Q176 118 180 44\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/></svg>",
    "alt": {
     "vi": "Chiếc vợt lưới chụp lên một chú rùa nhỏ.",
     "en": "A net comes down over a small turtle."
    }
   }
  ]
 },
 "cards": {
  "gifts": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(74,84) scale(1)\"><rect x=\"-6\" y=\"4\" width=\"12\" height=\"30\" rx=\"3\" fill=\"#92400e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"-12\" r=\"22\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"-16\" cy=\"0\" r=\"14\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"16\" cy=\"0\" r=\"14\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/></g><line x1=\"124\" y1=\"84\" x2=\"190\" y2=\"84\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"198,84 190,87.6 190,80.4\" fill=\"#16a34a\"/><rect x=\"203\" y=\"34\" width=\"176\" height=\"102\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"291\" y=\"68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Quả, rau, gỗ</text><text class=\"en\" x=\"291\" y=\"94\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Fruit, veg, wood</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thiên nhiên cho ta nhiều lợi ích</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Nature gives us many gifts</text></g></svg>",
   "alt": {
    "vi": "Một cây xanh, mũi tên chỉ sang ô chữ: quả, rau, gỗ. Dòng dưới: thiên nhiên cho ta nhiều lợi ích.",
    "en": "A green tree with an arrow to a box: fruit, vegetables, wood. Below: nature gives us many gifts."
   }
  },
  "overuse": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"116\" width=\"360\" height=\"44\" rx=\"8\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M48,132 L72,146 L94,136 M140,126 L160,148 L184,138 M240,130 L264,146 L296,134 M320,128 L342,148\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"66\" y=\"88\" width=\"34\" height=\"36\" fill=\"#92400e\" stroke=\"#451a03\" stroke-width=\"2\"/><ellipse cx=\"83\" cy=\"88\" rx=\"17\" ry=\"6\" fill=\"#fde68a\" stroke=\"#78350f\" stroke-width=\"1.8\"/><ellipse cx=\"83\" cy=\"88\" rx=\"8\" ry=\"3\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"1.2\"/><rect x=\"176\" y=\"92\" width=\"38\" height=\"34\" fill=\"#92400e\" stroke=\"#451a03\" stroke-width=\"2\"/><ellipse cx=\"195\" cy=\"92\" rx=\"19\" ry=\"6\" fill=\"#fde68a\" stroke=\"#78350f\" stroke-width=\"1.8\"/><ellipse cx=\"195\" cy=\"92\" rx=\"9\" ry=\"3\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"1.2\"/><rect x=\"288\" y=\"86\" width=\"34\" height=\"38\" fill=\"#92400e\" stroke=\"#451a03\" stroke-width=\"2\"/><ellipse cx=\"305\" cy=\"86\" rx=\"17\" ry=\"6\" fill=\"#fde68a\" stroke=\"#78350f\" stroke-width=\"1.8\"/><ellipse cx=\"305\" cy=\"86\" rx=\"8\" ry=\"3\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"1.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Khai thác bừa bãi → Cạn kiệt</text><text class=\"en\" x=\"200\" y=\"211\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Overuse → Depletion</text></g></svg>",
   "alt": {
    "vi": "Rừng chỉ còn gốc cây trên đất khô nứt.",
    "en": "Only tree stumps are left on dry, cracked soil."
   }
  },
  "paper": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"62\" y=\"40\" width=\"86\" height=\"104\" rx=\"8\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><path d=\"M76,66H134M76,86H134M76,106H134M76,126H134\" stroke=\"#475569\" stroke-width=\"2.5\"/><line x1=\"164\" y1=\"92\" x2=\"224\" y2=\"92\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"232,92 224,95.6 224,88.4\" fill=\"#16a34a\"/><g transform=\"translate(294,92) scale(1.2)\"><rect x=\"-6\" y=\"4\" width=\"12\" height=\"30\" rx=\"3\" fill=\"#92400e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"-12\" r=\"22\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"-16\" cy=\"0\" r=\"14\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"16\" cy=\"0\" r=\"14\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tiết kiệm giấy = Bảo vệ rừng</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Save paper = Save forests</text></g></svg>",
   "alt": {
    "vi": "Trang vở viết kín, mũi tên chỉ sang cây xanh. Tiết kiệm giấy là bảo vệ rừng.",
    "en": "A fully written page with an arrow to a green tree. Saving paper saves forests."
   }
  },
  "daily": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M56,94 L154,94 L140,136 L70,136 Z\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><ellipse cx=\"105\" cy=\"94\" rx=\"49\" ry=\"8\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"112\" y1=\"74\" x2=\"152\" y2=\"90\" stroke=\"#92400e\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"116\" y1=\"68\" x2=\"154\" y2=\"84\" stroke=\"#92400e\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><rect x=\"228\" y=\"66\" width=\"16\" height=\"44\" rx=\"3\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M244,82 L316,82 Q326,82 326,94 L326,112 L310,112 L310,96 L244,96 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2.2\"/><rect x=\"274\" y=\"62\" width=\"12\" height=\"20\" fill=\"#64748b\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"256\" y=\"54\" width=\"48\" height=\"10\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><circle cx=\"280\" cy=\"59\" r=\"4\" fill=\"#ffffff\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Dùng vừa đủ, không lãng phí</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Use wisely, zero waste</text></g></svg>",
   "alt": {
    "vi": "Bát ăn sạch cùng đôi đũa và vòi nước đã khoá. Dùng vừa đủ, không lãng phí.",
    "en": "An empty bowl with chopsticks and a closed tap. Use wisely, zero waste."
   }
  },
  "trees": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"102\" cy=\"86\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"95.6\" cy=\"84\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"108.4\" cy=\"84\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M97,91 Q102,96 107,91\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M84,120 Q102,104 120,120 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><g transform=\"translate(200,106) scale(1.15)\"><polygon points=\"-22,6 22,6 16,34 -16,34\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"0\" y1=\"6\" x2=\"0\" y2=\"-28\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"-14\" cy=\"-14\" rx=\"13\" ry=\"7\" transform=\"rotate(-25 -14 -14)\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"14\" cy=\"-18\" rx=\"13\" ry=\"7\" transform=\"rotate(25 14 -18)\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"0\" cy=\"-32\" rx=\"10\" ry=\"7\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"1.8\"/></g><circle cx=\"298\" cy=\"86\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"291.6\" cy=\"84\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"304.4\" cy=\"84\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M293,91 Q298,96 303,91\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M280,120 Q298,104 316,120 Z\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Trồng thêm cây xanh</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Plant more green trees</text></g></svg>",
   "alt": {
    "vi": "Hai bạn nhỏ đứng hai bên một chậu cây non. Trồng thêm cây xanh.",
    "en": "Two children stand beside a potted young tree. Plant more green trees."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-source-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp mỗi món đồ dùng hoặc thức ăn vào đúng nguồn gốc: từ thực vật hay từ động vật.",
     "en": "Sort each food or item into its source: from plants or from animals."
    },
    "explain": {
     "vi": "Cây cho gỗ, giấy, gạo, rau, quả; động vật cho trứng, sữa, mật ong, len và nhiều lợi ích khác.",
     "en": "Plants give wood, paper, rice, and veggies; animals give eggs, milk, honey, and wool."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Từ thực vật",
       "en": "From plants"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Từ động vật",
       "en": "From animals"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Quyển vở, bàn gỗ",
       "en": "Paper and wood desk"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(0,12)\"><rect x=\"24\" y=\"24\" width=\"58\" height=\"72\" rx=\"5\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"34\" y1=\"24\" x2=\"34\" y2=\"96\" stroke=\"#ef4444\" stroke-width=\"1.5\"/><path d=\"M40,40H74 M40,52H74 M40,64H74 M40,76H74 M40,88H74\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><rect x=\"102\" y=\"54\" width=\"72\" height=\"14\" rx=\"3\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"2\"/><line x1=\"112\" y1=\"68\" x2=\"112\" y2=\"98\" stroke=\"#78350f\" stroke-width=\"5\"/><line x1=\"164\" y1=\"68\" x2=\"164\" y2=\"98\" stroke=\"#78350f\" stroke-width=\"5\"/></g></svg>",
      "alt": {
       "vi": "Quyển vở giấy và chiếc bàn gỗ nhỏ.",
       "en": "A paper notebook and a small wooden desk."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Giấy viết và bàn gỗ đều được làm ra từ gỗ của các loài cây xanh.",
       "en": "Paper notebooks and wooden desks both come from trees (plants)."
      }
     },
     {
      "text": {
       "vi": "Trứng gà, sữa tươi",
       "en": "Eggs and fresh milk"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(0,12)\"><ellipse cx=\"58\" cy=\"64\" rx=\"20\" ry=\"26\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><rect x=\"108\" y=\"44\" width=\"48\" height=\"54\" rx=\"4\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"108,44 132,24 156,44\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M132 54 Q118 72 118 80 A14 14 0 0 0 146 80 Q146 72 132 54Z\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/></g></svg>",
      "alt": {
       "vi": "Quả trứng gà và hộp sữa tươi.",
       "en": "A chicken egg and a fresh milk carton."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Trứng từ gà, sữa từ bò nên đây là thực phẩm có nguồn gốc động vật.",
       "en": "Eggs come from hens and milk from cows, so both come from animals."
      }
     },
     {
      "text": {
       "vi": "Gạo, rau cải xanh",
       "en": "Rice and leafy greens"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(0,12)\"><path d=\"M26,64 Q58,34 90,64 Z\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><circle cx=\"48\" cy=\"54\" r=\"2\" fill=\"#cbd5e1\"/><circle cx=\"60\" cy=\"48\" r=\"2\" fill=\"#cbd5e1\"/><circle cx=\"70\" cy=\"56\" r=\"2\" fill=\"#cbd5e1\"/><path d=\"M22,64 L94,64 L82,94 L34,94 Z\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.2\"/><ellipse cx=\"136\" cy=\"52\" rx=\"14\" ry=\"22\" transform=\"rotate(-20 136 52)\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2\"/><ellipse cx=\"158\" cy=\"52\" rx=\"14\" ry=\"22\" transform=\"rotate(20 158 52)\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><rect x=\"138\" y=\"70\" width=\"18\" height=\"24\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"1.8\"/><line x1=\"136\" y1=\"80\" x2=\"158\" y2=\"80\" stroke=\"#ef4444\" stroke-width=\"3\"/></g></svg>",
      "alt": {
       "vi": "Bát gạo trắng và bó rau cải tươi.",
       "en": "A bowl of white rice and fresh green vegetables."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Gạo từ cây lúa và rau xanh đều có nguồn gốc từ thực vật.",
       "en": "Rice comes from rice plants and greens are leafy plants."
      }
     },
     {
      "text": {
       "vi": "Áo len, mật ong",
       "en": "Wool sweater, honey"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(0,12)\"><polygon points=\"28,38 78,38 90,58 78,66 74,56 74,96 32,96 32,56 28,66 16,58\" fill=\"#fda4af\" stroke=\"#be123c\" stroke-width=\"2\"/><path d=\"M38,54 L46,62 L54,54 L62,62 L70,54 M38,72 L46,80 L54,72 L62,80 L70,72\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.5\"/><rect x=\"116\" y=\"46\" width=\"48\" height=\"50\" rx=\"10\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"122\" y=\"36\" width=\"36\" height=\"12\" rx=\"3\" fill=\"#92400e\"/><ellipse cx=\"172\" cy=\"34\" rx=\"8\" ry=\"5\" fill=\"#fde047\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"170\" y1=\"29\" x2=\"170\" y2=\"39\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"175\" y1=\"29\" x2=\"175\" y2=\"39\" stroke=\"#1e293b\" stroke-width=\"2\"/></g></svg>",
      "alt": {
       "vi": "Chiếc áo len ấm và hũ mật ong vàng.",
       "en": "A warm wool sweater and a jar of golden honey."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Len lấy từ lông cừu và mật do ong tạo ra nên đều từ động vật.",
       "en": "Wool comes from sheep and honey from bees, so both are from animals."
      }
     }
    ]
   }
  },
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-save-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi hành động vào đúng nhóm: sử dụng hợp lí hay gây lãng phí, hại thiên nhiên.",
     "en": "Sort each action into wise use or wasteful and harmful to nature."
    },
    "explain": {
     "vi": "Tiết kiệm giấy, thức ăn và không mua bán thú hoang dã giúp bảo vệ thực vật, động vật bền lâu.",
     "en": "Saving paper and food and refusing wildlife products protects plants and animals for the future."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Hợp lí, tiết kiệm",
       "en": "Wise and saving"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Lãng phí, có hại",
       "en": "Wasteful or harmful"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Viết kín hai mặt",
       "en": "Use both sides of paper"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(0,12)\"><rect x=\"34\" y=\"16\" width=\"64\" height=\"78\" rx=\"4\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"102\" y=\"16\" width=\"64\" height=\"78\" rx=\"4\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M44,32H88 M44,46H88 M44,60H88 M44,74H88 M112,32H156 M112,46H156 M112,60H156 M112,74H156\" stroke=\"#64748b\" stroke-width=\"2\"/></g></svg>",
      "alt": {
       "vi": "Trang vở viết sạch đẹp kín cả hai mặt.",
       "en": "Clean notebook pages written fully on both sides."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Dùng hết cả hai mặt giấy giúp giảm lượng cây xanh bị chặt làm giấy.",
       "en": "Using both sides of paper saves trees from being cut down."
      }
     },
     {
      "text": {
       "vi": "Xé giấy vở mới",
       "en": "Tear fresh notebook pages"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(0,12)\"><polygon points=\"28,40 82,30 88,78 34,86\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><polygon points=\"94,34 152,42 144,88 88,80\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M150,72 L168,64 L174,82 L158,90 Z\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"18\" y1=\"94\" x2=\"182\" y2=\"94\" stroke=\"#94a3b8\" stroke-width=\"2\"/></g></svg>",
      "alt": {
       "vi": "Trang vở trắng mới tinh bị xé vứt đầy sàn.",
       "en": "Blank new notebook pages torn and thrown on the floor."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Xé giấy trắng còn mới gây lãng phí tài nguyên gỗ rừng.",
       "en": "Tearing up clean pages wastes forest wood resources."
      }
     },
     {
      "text": {
       "vi": "Lấy cơm vừa đủ",
       "en": "Take just enough food"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"22\" y=\"22\" width=\"156\" height=\"96\" rx=\"12\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2.5\"/><rect x=\"32\" y=\"32\" width=\"66\" height=\"76\" rx=\"8\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"106\" y=\"32\" width=\"62\" height=\"34\" rx=\"7\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"106\" y=\"74\" width=\"62\" height=\"34\" rx=\"7\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M43 84 Q46 58 65 57 Q84 58 87 84 Q65 92 43 84Z\" fill=\"#fefce8\" stroke=\"#ca8a04\" stroke-width=\"2\"/><path d=\"M55 70 l5 -2 M66 66 l5 2 M60 78 l5 1 M73 77 l5 -2\" stroke=\"#ca8a04\" stroke-width=\"2\" stroke-linecap=\"round\"/><ellipse cx=\"127\" cy=\"50\" rx=\"13\" ry=\"7\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(-18 127 50)\"/><ellipse cx=\"146\" cy=\"49\" rx=\"13\" ry=\"7\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(18 146 49)\"/><ellipse cx=\"137\" cy=\"91\" rx=\"17\" ry=\"11\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"137\" cy=\"91\" r=\"6\" fill=\"#facc15\"/></svg>",
      "alt": {
       "vi": "Khay cơm có một phần cơm, rau và trứng vừa đủ ăn.",
       "en": "A meal tray with just enough rice, greens and egg."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Lấy vừa đủ ăn giúp tránh bỏ phí công sức người trồng trọt và chăn nuôi.",
       "en": "Taking only what you can eat avoids wasting food and farm work."
      }
     },
     {
      "text": {
       "vi": "Mua chim rừng nhốt",
       "en": "Buy wild caged birds"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"46\" y=\"28\" width=\"108\" height=\"92\" rx=\"12\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"3\"/><path d=\"M92 28 Q92 14 100 14 Q108 14 108 28\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\"/><path d=\"M50 98 H150\" stroke=\"#92400e\" stroke-width=\"5\"/><g class=\"bird\" transform=\"translate(98,77) scale(1.15)\"><path class=\"leg\" d=\"M-4 9 V19\" stroke=\"#b45309\" stroke-width=\"2.2\"/><path class=\"leg\" d=\"M4 9 V19\" stroke=\"#b45309\" stroke-width=\"2.2\"/><path d=\"M-12 -2 L-28 5 L-12 7Z\" fill=\"#0369a1\"/><ellipse rx=\"15\" ry=\"10.5\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"1.8\"/><circle cx=\"13\" cy=\"-9\" r=\"7.5\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"1.8\"/><path d=\"M20 -11 L28 -8.5 L20 -6Z\" fill=\"#f59e0b\"/><circle cx=\"15\" cy=\"-10.5\" r=\"1.7\" fill=\"#1e293b\"/></g><path d=\"M64 28 V120 M82 28 V120 M100 28 V120 M118 28 V120 M136 28 V120\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Một chú chim rừng bị nhốt trong lồng.",
       "en": "A wild bird shut in a cage."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Chim rừng cần sống ngoài tự nhiên. Nhốt vào lồng là hại chim.",
       "en": "Wild birds need to live in nature. Caging them harms them."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Nhà con còn nhiều rau sắp héo. Con cùng bố mẹ làm gì để không phí? Lần sau đi chợ nên mua thế nào?",
   "en": "Your family has lots of vegetables about to wilt. What can you and your parents do so none is wasted? How should you shop next time?"
  },
  "points": [
   {
    "vi": "Nấu ăn trước, phần còn lại cho gà ăn hoặc ủ phân bón cây.",
    "en": "Cook them first; feed the rest to hens or make compost."
   },
   {
    "vi": "Lần sau mua vừa đủ ăn.",
    "en": "Next time, buy just enough."
   }
  ],
  "model": {
   "vi": "Nhà con nấu canh rau ngay hôm nay. Phần già con cho gà ăn. Lần sau nhà con mua vừa đủ để không phí rau và công người trồng.",
   "en": "We cook vegetable soup today and feed the old leaves to the hens. Next time we buy just enough, so no vegetables or farmers' work is wasted."
  },
  "explain": {
   "vi": "Rau là thực vật, phải chăm nhiều ngày mới lớn. Dùng hết rau là dùng hợp lí thực vật.",
   "en": "Vegetables are plants that need many days of care to grow. Using them all is wise use of plants."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><path d=\"M0 184 H400 V204 Q400 220 384 220 H16 Q0 220 0 204Z\" fill=\"#fde68a\"/><g class=\"veg\" transform=\"translate(84,112) rotate(-102)\"><path d=\"M0 0 Q-4 -20 0 -34\" fill=\"none\" stroke=\"#a3b18a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M0 -26 Q-24 -40 -14 -62 Q0 -76 14 -62 Q24 -40 0 -26Z\" fill=\"#d9e021\" stroke=\"#4d7c0f\" stroke-width=\"2.5\"/><path d=\"M0 -28 V-60\" stroke=\"#4d7c0f\" stroke-width=\"2\"/><path d=\"M8 -64 Q18 -56 14 -46\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g class=\"veg\" transform=\"translate(116,122) rotate(-54)\"><path d=\"M0 0 Q-4 -20 0 -34\" fill=\"none\" stroke=\"#a3b18a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M0 -26 Q-24 -40 -14 -62 Q0 -76 14 -62 Q24 -40 0 -26Z\" fill=\"#a3b91e\" stroke=\"#4d7c0f\" stroke-width=\"2.5\"/><path d=\"M0 -28 V-60\" stroke=\"#4d7c0f\" stroke-width=\"2\"/><path d=\"M8 -64 Q18 -56 14 -46\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g class=\"veg\" transform=\"translate(150,120) rotate(-16)\"><path d=\"M0 0 Q-4 -20 0 -34\" fill=\"none\" stroke=\"#a3b18a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M0 -26 Q-24 -40 -14 -62 Q0 -76 14 -62 Q24 -40 0 -26Z\" fill=\"#a3e635\" stroke=\"#4d7c0f\" stroke-width=\"2.5\"/><path d=\"M0 -28 V-60\" stroke=\"#4d7c0f\" stroke-width=\"2\"/><path d=\"M8 -64 Q18 -56 14 -46\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g class=\"veg\" transform=\"translate(184,122) rotate(46)\"><path d=\"M0 0 Q-4 -20 0 -34\" fill=\"none\" stroke=\"#a3b18a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M0 -26 Q-24 -40 -14 -62 Q0 -76 14 -62 Q24 -40 0 -26Z\" fill=\"#a3b91e\" stroke=\"#4d7c0f\" stroke-width=\"2.5\"/><path d=\"M0 -28 V-60\" stroke=\"#4d7c0f\" stroke-width=\"2\"/><path d=\"M8 -64 Q18 -56 14 -46\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g class=\"veg\" transform=\"translate(216,112) rotate(102)\"><path d=\"M0 0 Q-4 -20 0 -34\" fill=\"none\" stroke=\"#a3b18a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M0 -26 Q-24 -40 -14 -62 Q0 -76 14 -62 Q24 -40 0 -26Z\" fill=\"#d9e021\" stroke=\"#4d7c0f\" stroke-width=\"2.5\"/><path d=\"M0 -28 V-60\" stroke=\"#4d7c0f\" stroke-width=\"2\"/><path d=\"M8 -64 Q18 -56 14 -46\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><path d=\"M72 118 H228 L208 188 H92Z\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M78 138 H222 M84 156 H216 M89 173 H211 M108 118 L116 188 M136 118 L139 188 M164 118 L161 188 M192 118 L184 188\" stroke=\"#92400e\" stroke-width=\"2.5\"/><rect x=\"64\" y=\"110\" width=\"172\" height=\"13\" rx=\"6\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"2.5\"/><circle cx=\"340\" cy=\"92\" r=\"38\" fill=\"#ea580c\"/><text x=\"340\" y=\"108\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Rổ rau lá đã hơi héo rũ xuống, bên cạnh có dấu hỏi.",
    "en": "A basket of drooping, slightly wilted greens beside a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-use-wisely", [
 {
  "q": "p-wild",
  "img": "wild-deer-forest",
  "h": 225,
  "alt": {
   "vi": "Hai con hươu sao nâu hiền lành đang ăn cỏ yên bình giữa khu rừng xanh ngập nắng.",
   "en": "Two gentle brown spotted deer grazing peacefully among tall green trees and ferns in a sunlit forest."
  }
 },
 {
  "at": "steps.why.blocks.0.items.2",
  "img": "children-watering-saplings",
  "h": 225,
  "alt": {
   "vi": "Hai bạn nhỏ cười tươi cầm bình tưới xanh chăm sóc những cây non mới trồng bên bìa rừng nắng.",
   "en": "Two smiling Vietnamese children using green watering cans to water young tree saplings at a sunny forest edge."
  }
 },
 {
  "at": "steps.why.blocks.4.c-hunt.figure",
  "img": "deer-birds-green-forest",
  "h": 225,
  "alt": {
   "vi": "Hai con hươu đứng yên bình dưới tán cây cao cùng hai chú chim rừng đậu trên cành lá xanh.",
   "en": "Two brown deer standing calmly beneath tall trees while two small birds perch on a leafy branch in a green forest."
  }
 },
 {
  "at": "steps.practice.questions.p-leftover.figure",
  "img": "leftover-meat-plate",
  "h": 225,
  "alt": {
   "vi": "Một bạn trai ngồi bên bàn ăn cạnh chiếc đĩa trắng còn thừa rất nhiều miếng thịt ăn dở.",
   "en": "A Vietnamese boy sitting at a dining table beside a white plate still holding many half-eaten pieces of cooked meat."
  }
 },
 {
  "at": "steps.practice.questions.p-baby-fish.figure",
  "img": "fine-net-tiny-fish",
  "h": 225,
  "alt": {
   "vi": "Một chiếc lưới mắt dày vừa nhấc lên khỏi mặt sông chứa nhiều con cá con nhỏ xíu màu bạc.",
   "en": "A fine-mesh fishing net lifted above a Vietnamese river carrying a cluster of tiny silver baby fish."
  }
 },
 {
  "at": "steps.practice.questions.p-small-plants.figure",
  "img": "girl-grass-butterflies",
  "h": 225,
  "alt": {
   "vi": "Một bạn gái mỉm cười chỉ vào khóm cỏ xanh ven đường có hai con bướm vàng đang đậu.",
   "en": "A smiling Vietnamese girl pointing gently toward a lush patch of roadside grass with two yellow butterflies."
  }
 },
 {
  "at": "steps.apply.questions.a-market-bird.figure",
  "img": "caged-wild-bird-market",
  "h": 225,
  "alt": {
   "vi": "Một chú chim rừng nhỏ nhiều màu bị nhốt trong chiếc lồng tre tròn đặt trên sạp gỗ ở chợ.",
   "en": "A small colourful wild forest bird sitting inside a small round bamboo cage on a wooden stall at a market."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
