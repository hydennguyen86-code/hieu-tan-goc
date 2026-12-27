/* Lesson: p8-tipping — Vì sao vật đổ: lực đẩy và trọng lượng làm vật quay quanh mép đáy; đáy rộng, phần nặng ở thấp, neo giữ thì khó đổ (KHTN 8, Bài 18). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang):
 * - Điểm đặt trọng lượng thấp và đáy rộng thì vững; vật nghiêng đổ khi đường thẳng đứng kẻ từ điểm ấy rơi ra ngoài đáy; đối trọng của cần cẩu:
 *   schoolphysics.co.uk, Stability and centre of gravity, https://www.schoolphysics.co.uk/age11-14/Mechanics/Statics/text/Stability_/index.html .
 * - Tủ, kệ, ti-vi: gắn vào tường bằng thanh giữ hay dây chống đổ, đóng ngăn kéo khi không dùng, mỗi lần chỉ mở một ngăn, đồ nặng để ngăn dưới, bỏ đồ chơi khỏi nóc tủ, dặn trẻ không leo, không đu:
 *   Health Canada (2025-01-24), https://www.canada.ca/en/health-canada/services/household-products/furniture-appliance-television-tip-overs.html .
 * - Mở nhiều ngăn kéo cùng lúc, đồ nặng ở trên cao, trẻ nhỏ leo trèo làm tủ dễ đổ; không đặt ti-vi trên tủ ngăn kéo:
 *   American Academy of Pediatrics, HealthyChildren (2021-12-01), https://www.healthychildren.org/English/safety-prevention/at-home/Pages/Preventing-Furniture-and-TV-Tip-overs.aspx .
 * - Trẻ hay leo đồ đạc; lắp dụng cụ chống đổ ngay; ti-vi không treo tường cũng phải neo; cất đồ chơi, điều khiển khỏi nóc: U.S. Consumer Product Safety Commission, Anchor It!,
 *   https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/AnchorItgov .
 * - Hàng đã không vững thì chỉ chằng dây thôi không thể làm cho an toàn; hàng nặng ở tầng dưới, trọng tâm thấp: Bộ Giao thông Anh, GOV.UK (2026-09-24),
 *   https://www.gov.uk/guidance/securing-loads-on-hgvs-and-goods-vehicles/6-how-to-carry-different-types-of-load-in-hgvs-and-goods-vehicles .
 * - Chân chống duỗi hết để khỏi lật, tấm lót để trải lực ra nền đất: MSHA (Mỹ), PIB P11-14. CHỈ đọc trích đoạn ở trang tìm kiếm, chưa mở được văn bản.
 * Số đo, tên người và chuyện trong bài là giả sử. Các phép tính coi vật cứng, không trượt (trừ câu a2), trọng lượng đặt ở một điểm. Hình vẽ để hiểu, độ nghiêng thường vẽ quá lên.
 * Chữ "trọng tâm" là của lớp trên, bài chỉ nhắc tên một lần; trong bài gọi là điểm đặt của trọng lượng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-tipping/tilt-lab'].model.draw, M = KL.widgets['p8-tipping/tilt-lab'].model, T = D.THING, lean = D.lean, ground = D.ground, turn = D.turn;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (N·m|N|cm|m|kg)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 24, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 2) + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2.5"/>'; }
  function put(x, y, art) { return '<g transform="translate(' + x + ' ' + y + ')">' + art + '</g>'; }
  function arr(x1, y1, x2, y2, col, w) { return S.arrow(x1, y1, x2, y2, col, w || 5); }
  function weight(x, y) { return dot(x, y, 7, '#dc2626', '#ffffff', 'weight'); }

  /* A cupboard, base edge at 0,0, base from -2w to 0. */
  function cupboard(w, H) { return box(-2 * w, -H, 2 * w, H, '#e7b77a') + path('M' + (-w) + ',' + (6 - H) + ' V-6', '#92400e', 2.5) + dot(-w - 7, -H * 0.68, 3, INK, INK) + dot(7 - w, -H * 0.68, 3, INK, INK); }
  /* A tall shoe box cut open, with the bag of rice fixed near the bottom or near the lid. */
  function rice(low) { var y = low ? -34 : -126; return box(-52, -130, 52, 130, '#ecfccb') + box(-47, y, 42, 30, '#fbbf24', 8) + path('M-38,' + (y + 15) + ' H-14', '#92400e', 3); }
  var LEAN = 20;
  var figHook = card(ground(170, 20, 380) + lean(120, 170, 26, 19, LEAN, rice(true), 0) + lean(300, 170, 26, 111, LEAN, rice(false), 0) + same(100, 206, 'A') + same(280, 206, 'B'), 222);

  var figEdge = card(ground(170, 20, 380) + lean(220, 170, 34, 65, 9, cupboard(34, 130), 0) + arr(92, 84, 156, 84, BLUE, 7) + lab(66, 40, 'đẩy', 'push', BLUE) + same(244, 160, 'O') + turn(258, 112, 66, true), 196);
  var figPoint = card(ground(170, 20, 380) + put(140, 170, cupboard(34, 130)) + [[-51, -112], [-17, -112], [-51, -22], [-17, -22]].map(function (p) { return arr(140 + p[0], 170 + p[1] - 10, 140 + p[0], 170 + p[1] + 12, '#64748b', 3); }).join('') +
    put(330, 170, cupboard(34, 130)) + arr(296, 105, 296, 156, '#dc2626', 7) + weight(296, 105) + arr(170, 100, 236, 100, LINE), 196);
  var figMoments = card(ground(170, 20, 380) + lean(210, 170, 34, 65, 9, cupboard(34, 130), 0) + arr(84, 62, 148, 62, BLUE, 7) + (function () { var g = M.weightAt(34, 65, 9); return arr(210 + g.x, 170 + g.y, 210 + g.x, 158, '#dc2626', 7) + weight((210 + g.x).toFixed(1), (170 + g.y).toFixed(1)); })() + same(234, 160, 'O') +
    lab(262, 52, 'đẩy ra', 'pushes over', BLUE, 'start') + lab(262, 110, 'kéo về', 'pulls back', RED, 'start'), 196);
  var figMove = card(ground(170, 14, 386) + [[92, 0], [212, 12], [328, 24]].map(function (p) { return lean(p[0], 170, 28, 56, p[1], cupboard(28, 112), 2); }).join(''), 190);
  var figBack = card(ground(170, 20, 380) + lean(210, 170, 34, 65, 15, cupboard(34, 130), 2) + turn(332, 116, 56, false), 190);
  var figOver = card(ground(170, 20, 380) + lean(180, 170, 34, 65, 42, cupboard(34, 130), 2) + turn(336, 116, 56, true), 190);

  /* c1: two carts seen from behind on slopes of different steepness; the wheel edge on the low side is O. */
  var CARTS = { P: { w: 22, h: 88, deg: 20 }, Q: { w: 22, h: 24, deg: 30 } };
  function slope(ox, oy, deg, len) { var a = deg * Math.PI / 180, x1 = ox - len * Math.cos(a), y1 = oy - len * Math.sin(a), x2 = ox + 34 * Math.cos(a), y2 = oy + 34 * Math.sin(a); return shape('M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' H' + x1.toFixed(1) + ' Z', '#d6d3d1', '#78716c'); }
  var figCarts = card(slope(120, 186, 20, 84) + lean(120, 186, 22, 88, 20, T.cart(22, [[52, 118, '#fde68a']]), 1) + slope(312, 186, 30, 84) + lean(312, 186, 22, 24, 30, T.cart(22, [[48, 24, '#b91c1c']]), 1) + same(46, 60, 'P', INK, 26) + same(350, 60, 'Q', INK, 26) + lab(100, 238, 'chở rơm', 'straw') + lab(300, 238, 'chở gạch', 'bricks'), 272);

  function pairAt(a, artA, b, artB) { return lean(112, 170, a[0], a[1], M.limit(a[0], a[1]), artA, 2) + lean(310, 170, b[0], b[1], M.limit(b[0], b[1]), artB, 2); }
  var figWide = card(ground(170, 14, 386) + pairAt([18, 56], T.wood(18, 112), [44, 56], T.wood(44, 112)), 190);
  var figLow = card(ground(170, 14, 386) + pairAt([26, 90], T.shelf(26, 124, [3]), [26, 36], T.shelf(26, 124, [0])), 190);
  var figBoth = card(ground(160, 40, 360) + path('M150,146 V56 L236,34', LINE, 7, ' stroke-linejoin="round"') + shape('M222,24 L268,14 L276,56 L232,60 Z', '#fde68a') + box(90, 144, 120, 16, '#475569', 5) + weight(156, 134) + lab(150, 194, 'đế rộng và nặng', 'wide, heavy foot'), 228);
  var figHigh = card(ground(170, 20, 380) + put(152, 170, cupboard(34, 130)) + arr(30, 58, 78, 58, BLUE, 7) + put(338, 170, cupboard(34, 130)) + arr(216, 134, 264, 134, BLUE, 7) + path('M168,58 V168 M160,58 H176 M354,134 V168 M346,134 H362', RED, 4) + lab(118, 204, 'dễ đổ', 'falls easily', RED) + lab(304, 204, 'khó đổ', 'hard to tip', GREEN), 240);
  var figSlope = card(slope(150, 176, 14, 128) + lean(150, 176, 30, 34, 14, T.cart(30, [[56, 34, '#64748b']]), 2) + slope(338, 176, 14, 112) + lean(338, 176, 30, 78, 14, T.cart(30, [[56, 34, '#64748b'], [52, 34, '#64748b'], [48, 34, '#64748b']]), 2), 222);
  var figAnchor = card(box(40, 14, 22, 156, '#cbd5e1', 1) + ground(170, 30, 370) + lean(166, 170, 34, 65, 5, cupboard(34, 130), 0) + path('M62,44 H110', '#dc2626', 5) + dot(62, 44, 6, '#475569', INK) + dot(110, 44, 6, '#475569', INK) + lab(212, 60, 'dây neo', 'anchor strap', RED, 'start') + lab(212, 114, 'vào tường', 'to the wall', LINE, 'start'), 190);
  /* Summary map: push -> turns about O -> is the point past O? -> back / falls; below: three ways. */
  var figSummary = card(ground(116, 40, 170) + lean(122, 116, 24, 46, 10, cupboard(24, 92), 1) + arr(22, 40, 62, 40, BLUE, 6) + lab(276, 44, 'quay quanh mép O', 'turns about edge O', BLUE) + arr(200, 130, 120, 160, GREEN) + arr(200, 130, 280, 160, RED) + lab(100, 188, 'chưa qua mép', 'not past it', GREEN) + lab(300, 188, 'đã qua mép', 'past it', RED) +
    ground(330, 30, 370) + lean(120, 330, 24, 46, 14, cupboard(24, 92), 2) + lean(282, 330, 24, 46, 42, cupboard(24, 92), 2) + lab(100, 360, 'dựng trở lại', 'comes back up', GREEN) + lab(300, 360, 'đổ', 'falls', RED) +
    path('M20,402 H380', '#94a3b8', 2) + put(116, 480, T.wood(44, 44)) + put(228, 480, T.shelf(24, 60, [0])) + box(290, 416, 12, 64, '#cbd5e1', 1) + put(350, 480, box(-32, -52, 32, 52, '#e7b77a')) + path('M302,436 H318', '#dc2626', 5) + ground(480, 20, 380) + lab(62, 512, 'đáy rộng', 'wide base') + lab(200, 512, 'nặng ở thấp', 'heavy low') + lab(336, 512, 'neo lại', 'anchor it'), 546);

  /* p2: books 20 cm wide, each 3 cm further out: 1 cm = 8 units. */
  function books(n, x0, y0) { var s = '', i; for (i = 0; i < n; i++) s += '<rect class="book" x="' + (x0 + 24 * i) + '" y="' + (y0 - 24 * (i + 1)) + '" width="160" height="24" rx="3" fill="' + ['#fca5a5', '#93c5fd', '#86efac'][i % 3] + '" stroke="' + LINE + '" stroke-width="2.5"/>'; return s; }
  var figBooks = card(books(4, 96, 140) + ground(140, 40, 370) + path('M96,156 V172 M256,156 V172 M96,164 H256', INK, 3) + same(176, 198, '20 cm', INK, 23) + path('M328,28 V44 M304,28 V44 M304,36 H328', INK, 3) + same(316, 20, '3 cm', INK, 23).replace('y="20"', 'y="22"'), 214);
  /* p4: a crane lorry from behind: legs out to both sides, a wide board under each foot. */
  var figCrane = card(ground(178, 14, 386) + box(142, 78, 116, 70, '#fbbf24', 6) + box(170, 40, 50, 40, '#fde68a', 4) + path('M226,78 L302,16 V52', '#b45309', 9, ' stroke-linejoin="round"') + path('M302,52 q0,12 -9,12', LINE, 4) + dot(162, 160, 16, INK, INK) + dot(238, 160, 16, INK, INK) +
    path('M142,132 H72 V166 M258,132 H328 V166', LINE, 9) + box(40, 166, 64, 12, WOODY()) + box(296, 166, 64, 12, WOODY()) + lab(72, 208, 'tấm gỗ', 'board', OCHRE) + lab(84, 48, 'chân chống', 'leg', LINE) + path('M72,82 V124', '#94a3b8', 2.5), 242);
  function WOODY() { return '#e7b77a'; }
  /* p5: a wooden toy crane: load on the right hook, bag of marbles on the left. */
  var figToy = card(ground(176, 146, 262) + box(150, 160, 84, 16, '#a16207') + path('M192,160 V46', '#a16207', 11) + path('M84,46 H330', '#a16207', 9) + path('M108,46 V74 M310,46 V104', LINE, 3) + shape('M92,76 H124 L130,106 Q108,118 86,106 Z', '#a5b4fc') + box(292, 104, 36, 30, '#fca5a5') + lab(98, 144, 'túi bi', 'marbles', BLUE) + lab(312, 160, 'hàng', 'load', RED), 200);
  /* a1: the chest from the side, 1.6 units a centimetre; weight 400 N, child 120 N. Front edge O. */
  function chest(ox, open, g, c) {
    var s = box(ox - 72, 30, 72, 120, '#e7b77a'), i;
    for (i = 0; i < 3; i++) s += open ? box(ox - 20, 36 + 32 * i, 58, 24, '#fde68a') : path('M' + ox + ',' + (48 + 32 * i) + ' h7', LINE, 7);
    s += arr(ox - 1.6 * g, 88, ox - 1.6 * g, 138, '#dc2626', 6) + weight(ox - 1.6 * g, 86);
    return s + arr(ox + 1.6 * c, 40, ox + 1.6 * c, 86, BLUE, 6) + dot(ox, 150, 5, '#ffffff', INK, 'rim') + same(ox + 24, 146, 'O', INK, 22);
  }
  var CHEST = { P: 400, C: 120, shut: [20, 15], open: [8, 40] };
  var figChest = card(ground(150, 14, 386) + chest(100, false, 20, 15) + chest(290, true, 8, 40) + path('M196,16 V322', '#cbd5e1', 2) + lab(100, 184, 'đóng hết', 'all shut') + lab(290, 184, 'mở ba ngăn', 'three open') +
    lab(100, 236, 'tủ 20 cm', 'chest 20 cm', RED) + lab(290, 236, 'tủ 8 cm', 'chest 8 cm', RED) + lab(100, 288, 'bé 15 cm', 'child 15 cm', BLUE) + lab(290, 288, 'bé 40 cm', 'child 40 cm', BLUE), 326);
  /* a2: cupboard 50 cm deep, side view. */
  var figPush = card(ground(176, 30, 370) + box(170, 20, 60, 156, '#e7b77a') + arr(200, 96, 200, 150, '#dc2626', 6) + weight(200, 94) + arr(100, 104, 164, 104, BLUE, 7) + path('M88,104 V174 M80,104 H96 M80,174 H96', LINE, 3) + same(60, 148, '?', OCHRE, 30) + same(120, 84, '200 N', BLUE, 23) + same(286, 104, '600 N', RED, 23) + path('M170,188 V200 M230,188 V200 M170,194 H230', INK, 3) + same(200, 226, '50 cm', INK, 23), 240);
  var figHome = card(box(34, 14, 20, 156, '#cbd5e1', 1) + ground(170, 24, 376) + put(166, 170, box(-88, -112, 88, 112, '#e7b77a') + [0, 1, 2].map(function (i) { return path('M-82,' + (-80 + 36 * i) + ' H-6', '#92400e', 2.5) + dot(-44, -96 + 36 * i, 4, INK, INK); }).join('')) + path('M54,72 H84', '#dc2626', 5) + dot(84, 72, 5, '#475569', INK) + lab(200, 70, 'ngăn kéo đóng', 'drawers shut', LINE, 'start') + lab(200, 124, 'đã neo', 'anchored', RED, 'start'), 190);

  var altBack = q('Tủ nghiêng ít. Đường thẳng đứng từ chấm đỏ rơi xuống phía trong mép O, mũi tên chỉ tủ quay về.', 'The cupboard leans a little. The line straight down from the red dot lands inside the edge O, and an arrow shows it turning back.');
  var altOver = q('Tủ nghiêng nhiều. Đường thẳng đứng từ chấm đỏ rơi ra ngoài mép O, mũi tên chỉ tủ quay ra ngoài.', 'The cupboard leans a lot. The line straight down from the red dot lands outside the edge O, and an arrow shows it turning over.');
  var altWide = q('Hai khối gỗ cao bằng nhau. Khối đáy hẹp mới nghiêng ít, chấm đỏ đã ngay trên mép. Khối đáy rộng nghiêng nhiều hơn hẳn mới tới lúc ấy.', 'Two blocks of the same height. The narrow one brings its red dot above the edge after a small lean; the wide one leans much further first.');
  var altLow = q('Hai giá sách như nhau. Sách nặng ở trên thì nghiêng ít đã tới mép. Sách nặng ở dưới thì nghiêng nhiều hơn hẳn.', 'Two identical bookcases. With heavy books on top a small lean is enough; with heavy books at the bottom it leans much further.');
  var altHigh = q('Hai tủ như nhau, hai lực đẩy như nhau. Bên trái đẩy trên cao, bên phải đẩy gần sàn. Vạch đỏ là khoảng cách từ sàn tới chỗ đẩy.', 'Two identical cupboards and equal pushes, one high up and one near the floor. The red mark is the distance from the floor to the push.');
  var altHome = q('Tủ ngăn kéo đóng kín, được giữ vào tường bằng dây.', 'A chest with its drawers shut, held to the wall by a strap.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-tipping',
    version: 1,
    minutes: 30,
    summary: q('Lúc nào một vật bị đẩy sẽ đổ, lúc nào nó đứng lại được? Xếp đồ, chở hàng, đặt tủ thế nào cho khó đổ?', 'When does a pushed object fall, and when does it settle back? How should we stack, load and place things so they are hard to tip?'),
    terms: [q('mép đáy', 'edge of the base'), q('trọng lượng', 'weight'), q('điểm đặt của trọng lượng (trọng tâm)', 'point where the weight acts (centre of gravity)'), q('moment lực', 'moment of a force'), q('cánh tay đòn', 'lever arm'), q('neo vào tường', 'anchor to the wall')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vedu TV', verified: '2026-12-26', title: q('Vật lí vui: cân bằng bền và không bền', 'Fun physics: stable and unstable balance (Vietnamese)'), url: 'https://www.youtube.com/watch?v=bFJu44I9lA4' },
      { kind: 'video', lang: 'vi', source: 'DPRO Viet Nam', verified: '2026-12-26', title: q('Vì sao ô tô dễ bị lật và cần lưu ý gì khi lái', 'Why cars roll over and what drivers should watch for (Vietnamese)'), url: 'https://www.youtube.com/watch?v=JsekkuWS39A' },
      { kind: 'video', lang: 'en', source: 'U.S. Consumer Product Safety Commission', verified: '2026-12-26', title: q('Cách neo tủ để bảo vệ em nhỏ (tiếng Anh)', 'How to anchor furniture and protect children from tip-overs'), url: 'https://www.youtube.com/watch?v=oZbMXT_w_Ck' }
    ],
    steps: {
      hook: {
        scenario: q('An có hai hộp giày cao giống hệt nhau. Trong mỗi hộp, An dán chặt một túi gạo 1 kg. Hộp A dán sát đáy, hộp B dán sát nắp. An nghiêng hai hộp như nhau rồi buông tay cùng lúc.', 'An has two identical tall shoe boxes. Inside each, An firmly tapes a 1 kg bag of rice: near the bottom in box A, near the lid in box B. An leans both boxes equally, then lets go of both at once.'),
        prompt: q('Chuyện gì xảy ra với hai hộp?', 'What happens to the two boxes?'),
        figure: { svg: figHook, alt: q('Hai hộp cao nghiêng như nhau. Túi gạo ở hộp A nằm sát đáy, ở hộp B nằm sát nắp.', 'Two tall boxes leaning equally. The rice is near the bottom of box A and near the lid of box B.') },
        options: [
          { text: q('Cả hai cùng đổ, vì nghiêng như nhau', 'Both fall, as they lean equally') },
          { text: q('Cả hai dựng lại, vì nặng như nhau', 'Both come back up, as they weigh the same') },
          { text: q('Một hộp dựng lại, một hộp đổ', 'One comes back up and the other falls') }
        ],
        answer: 2,
        reveal: q('Hộp A dựng lại, hộp B đổ. Hai hộp nặng như nhau, nghiêng như nhau, chỉ khác chỗ để gạo. Vậy cùng là trọng lượng, sao lúc thì nó kéo hộp về, lúc lại kéo hộp đổ?', 'Box A comes back up and box B falls. They weigh the same and lean the same; only the place of the rice differs. So why does weight pull one box back and pull the other one over?')
      },
      explore: {
        intro: q('Các vật dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The objects below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p8-tipping/tilt-lab',
        tasks: [
          { id: 'p8tp-t1', auto: true, text: q('Mở Buông tay thì sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Let go: what happens? Get 4 cases right on the first guess.') },
          { id: 'p8tp-t2', auto: true, text: q('Mở Đổi một thứ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Change one thing. Get 4 cases right on the first guess.') },
          { id: 'p8tp-t3', auto: false, text: q('Đứng thẳng cạnh bàn để có chỗ vịn, rồi từ từ nhấc chân trái. Người con tự ngả sang phía nào? Thấy rồi thì đánh dấu.', 'Stand straight beside a table you can hold, then slowly lift your left foot. Which way does your body shift by itself? Tick when you have felt it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lúc nào thì vật đổ?', 'When does an object fall?'),
            items: [
              { svg: figEdge, alt: q('Bàn tay đẩy phần trên của tủ. Đáy tủ hở lên, tủ quay quanh mép O ở phía bên kia.', 'A push near the top of a cupboard. Its base lifts and it turns about the edge O on the far side.'), text: q('Đẩy phần trên của tủ mà chân tủ không trượt, tủ sẽ quay. Trục quay là mép đáy O ở phía bên kia.', 'Push the top of a cupboard whose foot does not slide, and it turns. The pivot is the far edge of its base, O.') },
              { svg: figPoint, alt: q('Bên trái, trọng lực kéo nhiều phần của tủ. Bên phải, tất cả được gộp thành một mũi tên đặt ở chấm đỏ giữa tủ.', 'Left: gravity pulls many parts of the cupboard. Right: all of it is drawn as one arrow at a red dot in the middle.'), text: q('Ta coi cả trọng lượng của tủ như đặt vào một điểm, vẽ bằng chấm đỏ. Vật đều đặn thì điểm ấy ở giữa.', 'We treat the whole weight as acting at one point, shown as a red dot. In an even object it is in the middle.') },
              { svg: figMoments, alt: q('Lực đẩy làm tủ quay ra ngoài quanh O. Trọng lượng ở chấm đỏ làm tủ quay về.', 'The push turns the cupboard outwards about O. The weight at the red dot turns it back.'), text: q('Hai lực làm tủ quay ngược chiều nhau. Moment của lực đẩy lớn hơn moment của trọng lượng thì tủ mới nhấc lên.', 'The two forces turn it opposite ways. It lifts only when the moment of the push is larger than the moment of the weight.') },
              { svg: figMove, alt: q('Một cái tủ ở ba lúc: đứng thẳng, nghiêng ít, nghiêng nhiều hơn. Chấm đỏ dịch dần về phía trên mép O.', 'One cupboard at three moments: upright, leaning a little, leaning more. The red dot moves towards the place above the edge O.'), text: q('Tủ nghiêng dần thì chấm đỏ dịch dần về phía mép O.', 'As the cupboard leans more, the red dot moves towards the edge O.') },
              { svg: figBack, alt: altBack, text: q('Chấm đỏ chưa qua mép O mà con buông tay, trọng lượng sẽ kéo tủ dựng trở lại.', 'Let go while the red dot is not yet past O, and the weight pulls the cupboard back up.') },
              { svg: figOver, alt: altOver, text: q('Chấm đỏ đã qua mép O thì trọng lượng đổi phe. Không ai đẩy nữa, tủ vẫn tự đổ.', 'Once the red dot is past O, the weight changes sides. With nobody pushing, the cupboard still falls.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Vật đã nghiêng thì thế nào cũng đổ? Không. Chấm đỏ còn ở phía trong mép đáy thì vật còn đứng được.', 'Must a leaning object fall? No. While the red dot is still inside the edge of the base, it can stand.') },
          { type: 'check', question: mc('p8tp-c1', 'explain',
            q('Hai xe đẩy đỗ ngang trên hai con dốc, nhìn từ phía sau, bánh đã chèn chặt. Hình vẽ dốc quá lên cho dễ nhìn. Xe nào đổ?', 'Two hand carts stand across two slopes, seen from behind, wheels firmly blocked. The slopes are drawn extra steep. Which cart falls?'), [
              [q('Chỉ xe P', 'Only cart P'), q('Dốc của xe P thoải hơn, vậy mà vẫn không cứu được xe.', 'Its slope is gentler, yet that does not save it.'), true],
              [q('Chỉ xe Q', 'Only cart Q'), q('Dốc của Q dựng hơn thật. Con thử kẻ một đường thẳng đứng từ chấm đỏ của Q xuống.', 'Q is on a steeper slope, true. Now draw a line straight down from its red dot.')],
              [q('Cả P và Q', 'Both P and Q'), q('Con xem riêng từng xe. Chấm đỏ của mỗi xe đang ở phía nào của bánh thấp?', 'Look at each cart alone. On which side of the lower wheel is its red dot?')],
              [q('Không xe nào', 'Neither of them'), q('Bánh chèn chặt thì xe không trượt. Nhưng xe còn quay quanh bánh thấp được không?', 'Blocked wheels stop sliding. But can the cart still turn about the lower wheel?')]
            ], q('Kẻ thẳng xuống từ chấm đỏ thì đường của P rơi ra ngoài bánh thấp, đường của Q rơi ở phía trong. Nhìn dốc thôi chưa đủ, phải xem hàng chất cao hay thấp nữa.', 'Straight down from the red dot, the line of P lands outside the lower wheel and the line of Q lands inside. The slope alone is not enough; the height of the load matters too.'),
            { svg: figCarts, alt: q('Xe P trên dốc thoải, chở rơm chất cao, chấm đỏ ở cao. Xe Q trên dốc dựng hơn, chở gạch thấp, chấm đỏ ở thấp.', 'Cart P is on the gentler slope with a tall load of straw and a high red dot. Cart Q is on the steeper slope with a low load of bricks and a low red dot.') }) },
          {
            type: 'chain',
            title: q('Làm sao cho khó đổ?', 'How do we make things hard to tip?'),
            items: [
              { svg: figWide, alt: altWide, text: q('Đáy càng rộng, chấm đỏ càng phải đi xa mới tới mép.', 'The wider the base, the further the red dot has to go to reach the edge.') },
              { svg: figLow, alt: altLow, text: q('Phần nặng để thấp thì chấm đỏ thấp. Tủ phải nghiêng nhiều hơn, chấm mới qua mép.', 'Keep the heavy part low and the red dot is low. It then takes a bigger lean to bring the dot past the edge.') },
              { svg: figBoth, alt: q('Đèn bàn có đầu đèn vươn ra ngoài. Đế đèn rộng và nặng, chấm đỏ nằm thấp, ngay trên đế.', 'A desk lamp whose head reaches out to the side. Its foot is wide and heavy, and the red dot is low, above the foot.'), text: q('Đèn bàn dùng cả hai cách. Đế vừa rộng vừa nặng, nên đầu đèn vươn ra mà đèn vẫn đứng.', 'A desk lamp uses both ideas. Its foot is wide and heavy, so the head can reach out and the lamp still stands.') },
              { svg: figHigh, alt: altHigh, text: q('Cùng một lực, đẩy càng cao thì cánh tay đòn tính từ mép đáy càng dài, tủ càng dễ đổ.', 'With the same force, a higher push has a longer lever arm from the base edge, so the cupboard tips more easily.') },
              { svg: figSlope, alt: q('Hai xe như nhau trên dốc như nhau. Xe chở thấp có chấm đỏ ở giữa hai bánh. Xe chở cao có chấm đỏ sát bánh thấp.', 'Two identical carts on equal slopes. The low load keeps its red dot between the wheels. The high load brings its dot close to the lower wheel.'), text: q('Trên đường nghiêng, chấm đỏ lệch về phía thấp. Xe chở cao thì chấm lệch nhiều hơn, dễ lật hơn.', 'On a sideways slope the red dot shifts to the low side. With a tall load it shifts more, so the cart tips more easily.') },
              { svg: figAnchor, alt: q('Tủ cao vừa hơi nghiêng, sợi dây nối tủ với tường đã căng ra giữ lại.', 'A tall cupboard has just begun to lean and the strap to the wall is tight, holding it.'), text: q('Tủ cao thì nhờ người lớn neo vào tường. Tủ vừa nghiêng, dây neo đã giữ lại.', 'Ask an adult to anchor a tall cupboard to the wall. As soon as it leans, the strap holds it.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Đừng leo tủ, đừng đu lên ngăn kéo. Mỗi lần chỉ mở một ngăn, xong thì đóng lại. Tủ, kệ, ti-vi nên được người lớn neo chắc.', 'Never climb a cupboard or hang on a drawer. Open one drawer at a time and shut it again. Adults should anchor cupboards, shelves and TVs.') },
          { type: 'callout', kind: 'myth', text: q('Vật nặng thì không lo đổ? Không phải. Vật nặng khó xô hơn, nhưng chấm đỏ qua mép thì vẫn đổ, và đè càng nguy hiểm.', 'Is a heavy object safe from falling? No. It is harder to push, but past the edge it still falls, and it is more dangerous when it lands.') },
          { type: 'check', question: mc('p8tp-c2', 'real-world',
            q('Trên xe buýt, con đứng quay mặt về phía đầu xe, tay nắm chắc tay vịn. Xe hay phanh gấp. Đặt chân thế nào thì khó ngã nhất?', 'On a bus you stand facing the front, holding the rail firmly. The bus often brakes hard. How should you place your feet?'), [
              [q('Hai chân dang rộng sang hai bên', 'Feet wide apart, left and right'), q('Đáy rộng ra thật, nhưng rộng về phía nào? Lúc phanh, người con bị chúi về phía nào?', 'The base is wider, but in which direction? And which way do you tip when the bus brakes?')],
              [q('Hai chân khép sát, đứng thật thẳng', 'Feet close together, standing very straight'), q('Con thử hình dung vùng giữa hai bàn chân lúc ấy rộng hay hẹp.', 'Picture the area between your feet. Is it large or small?')],
              [q('Hai chân song song, kiễng gót lên', 'Feet side by side, up on your toes'), q('Kiễng gót thì phần chân chạm sàn còn lại bao nhiêu?', 'On tiptoe, how much of your feet still touches the floor?')],
              [q('Một chân trước, một chân sau', 'One foot forward, one foot back'), q('Đáy cần dài ra đúng theo hướng mình dễ ngã.', 'The base must be longer in the direction you may fall.'), true]
            ], q('Xe phanh hay tăng tốc thì người ngả ra trước hoặc ra sau, nên chân phải đứng rộng theo chiều dọc của xe. Dù đứng thế nào, tay vẫn phải nắm chắc.', 'When the bus brakes or speeds up you tip forwards or backwards, so your feet need to be apart along the bus. However you stand, keep holding on.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đẩy thì tủ quay quanh mép O. Chấm đỏ chưa qua mép thì tủ dựng lại, đã qua mép thì tủ đổ. Bên dưới là ba cách giữ: đáy rộng, phần nặng ở thấp, neo lại.', 'A push turns the cupboard about the edge O. If the red dot is not past the edge it comes back; if it is past, it falls. Below are three ways to help: wide base, heavy part low, anchoring.') },
        keyPoints: [
          { svg: figEdge, alt: q('Tủ bị đẩy, quay quanh mép đáy O.', 'A pushed cupboard turning about its base edge O.'), text: q('Bị đẩy, vật quay quanh mép đáy.', 'A pushed object turns about the edge of its base.') },
          { svg: figBack, alt: altBack, text: q('Chấm đỏ còn trong mép thì trọng lượng kéo về.', 'Red dot inside the edge: the weight pulls it back.') },
          { svg: figOver, alt: altOver, text: q('Chấm đỏ qua mép thì trọng lượng kéo đổ.', 'Red dot past the edge: the weight pulls it over.') },
          { svg: figWide, alt: altWide, text: q('Đáy rộng thì khó đổ.', 'A wide base makes tipping harder.') },
          { svg: figLow, alt: altLow, text: q('Phần nặng để thấp thì khó đổ.', 'Keeping the heavy part low makes tipping harder.') },
          { svg: figHome, alt: altHome, text: q('Tủ cao phải neo vào tường, đừng leo trèo.', 'Anchor tall furniture to the wall and never climb it.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Moment lực bằng lực nhân cánh tay đòn. Ở đây trục quay là mép đáy.', 'A moment is force times lever arm. Here the pivot is the edge of the base.') },
          { lesson: 'p8-pressure', note: q('Đáy rộng còn làm áp suất nhỏ đi, nên đất mềm đỡ lún. Đất lún một bên cũng làm vật nghiêng.', 'A wide base also lowers the pressure, so soft ground sinks less. Ground sinking on one side makes things lean too.') }
        ]
      },
      practice: {
        questions: [
          mc('p8tp-p1', 'explain',
            q('Lan đứng áp lưng và gót chân sát tường rồi cúi nhặt cây bút ngay trước mũi chân. Lan cứ chúi về phía trước. Vì sao?', 'Lan stands with back and heels against a wall and bends to pick up a pen just in front of the toes. Lan keeps tipping forward. Why?'), [
              [q('Lúc cúi xuống, trọng lượng của Lan tăng lên', 'Bending down makes Lan heavier'), q('Đứng trên cân mà cúi từ từ thì số cân có đổi không?', 'If you bend slowly on a scale, does the reading change?')],
              [q('Trọng lượng của Lan đặt ra ngoài mũi bàn chân', 'Lan’s weight now acts beyond the toes'), q('Bức tường không cho hông Lan lùi lại.', 'The wall does not let Lan’s hips move back.'), true],
              [q('Hai bàn chân của Lan bị trượt ra phía trước', 'Lan’s feet are sliding forward'), q('Chân mà trượt ra trước thì người ngã về phía nào?', 'If the feet slid forward, which way would Lan fall?')],
              [q('Sàn nhà không đủ cứng để đỡ được Lan', 'The floor is not hard enough to hold Lan'), q('Trước khi cúi, sàn vẫn đỡ được Lan đấy thôi.', 'The floor held Lan perfectly well before the bend.')]
            ], q('Bình thường khi cúi, đầu ra trước thì hông tự lùi ra sau để giữ thăng bằng. Áp sát tường thì hông hết chỗ lùi, nên phần thân trên kéo cả người chúi tới.', 'Normally, as the head goes forward the hips move back to keep the balance. Against the wall they cannot, so the upper body tips the whole person forward.')),
          {
            id: 'p8tp-p2', type: 'numeric', kind: 'compute',
            prompt: q('Các quyển sách giống nhau rộng 20 cm. Quyển trên nhô ra 3 cm so với quyển ngay dưới. Con chồng nhẹ từng quyển. Đặt tới quyển thứ mấy, tính cả quyển dưới cùng, thì chồng sách đổ?', 'Identical books are 20 cm wide. Each sticks out 3 cm further than the one below. You add them gently one at a time. Counting the bottom one, which book makes the stack fall?'),
            figure: { svg: figBooks, alt: q('Bốn quyển sách rộng 20 cm chồng lệch dần sang phải, mỗi quyển lệch thêm 3 cm.', 'Four books 20 cm wide stacked in steps to the right, each 3 cm further out.') },
            answer: 7, tolerance: 0,
            commonErrors: [
              { value: 5, feedback: q('Con đang xét riêng quyển trên cùng. Các quyển ở giữa còn giữ nó lại, nên phải xét cả phần nằm trên quyển dưới cùng.', 'You looked at the top book alone. The middle ones help hold it, so take the whole part resting on the bottom book.') },
              { value: 6, feedback: q('Con đếm lại xem đã tính cả quyển dưới cùng chưa.', 'Count again. Did you include the bottom book?') },
              { value: 8, feedback: q('Đừng đợi quyển trên cùng nhô hẳn ra ngoài. Con xem điểm giữa của phần nằm trên.', 'Do not wait until the top book is completely outside. Look at the middle of the upper part.') }
            ],
            wrongFeedback: q('Coi các quyển nằm trên quyển dưới cùng là một vật. Trọng lượng của nó đặt ở chính giữa. Con xem khi nào điểm ấy qua mép quyển dưới cùng.', 'Treat all the books resting on the bottom one as one object. Its weight acts in its middle. When does that point pass the edge of the bottom book?'),
            explain: q('Từ giữa quyển dưới cùng tới mép là 10 cm. Có 5 quyển nằm trên, chúng lệch từ 3 tới 15 cm, điểm giữa lệch 9 cm, chưa đổ. Thêm một quyển, chúng lệch từ 3 tới 18 cm, điểm giữa lệch 10,5 cm, đã qua mép. Cộng quyển dưới cùng là quyển thứ 7.', 'From the middle of the bottom book to its edge is 10 cm. Five books above are 3 to 15 cm out, so their middle is 9 cm out: still standing. One more and they are 3 to 18 cm out, middle at 10.5 cm: past the edge. With the bottom book, that is book number 7.')
          },
          mc('p8tp-p3', 'find-error',
            q('Bảo đẩy ngang vào nóc một thùng cao, đẩy 30 N thì đáy thùng bắt đầu hở lên. Bảo nói: “Muốn nghiêng thêm nữa thì phải đẩy mạnh hơn 30 N.” Bảo nhầm ở đâu?', 'Bao pushes sideways at the top of a tall crate. At 30 N its base starts to lift. Bao says, “To tilt it further I must push harder than 30 N.” What is the mistake?'), [
              [q('Thùng nghiêng đi thì trọng lượng của thùng giảm', 'A tilted crate weighs less'), q('Thùng vẫn chừng ấy đồ. Trái Đất có kéo nhẹ đi không?', 'The crate holds the same things. Does the Earth pull it less?')],
              [q('Lực 30 N chỉ dùng để thắng ma sát với sàn', 'The 30 N only beats friction with the floor'), q('Nếu thế thì thùng phải trượt đi chứ, sao đáy lại hở lên?', 'Then the crate would slide. Why does its base lift instead?')],
              [q('Thùng nghiêng, cánh tay đòn của trọng lượng ngắn lại', 'As it tilts, the lever arm of the weight gets shorter'), q('Trọng lượng vẫn thế mà tác dụng kéo về yếu dần.', 'The weight is the same, but its turning effect fades.'), true],
              [q('Thùng nghiêng rồi thì mép đáy hết là trục quay', 'Once it tilts, the base edge is no longer the pivot'), q('Lúc nghiêng, thùng còn chạm sàn ở chỗ nào?', 'While it tilts, where does the crate still touch the floor?')]
            ], q('Khó nhất là lúc mới nhấc đáy. Càng nghiêng càng nhẹ tay, qua mép thì thùng tự đổ. Vì vậy tủ cao phải được giữ từ trước, đừng đợi tới lúc nó đã nghiêng.', 'The hardest moment is the first lift. After that it gets easier and easier, and past the edge the crate falls by itself. So hold a tall cupboard in place beforehand; do not wait until it is already leaning.')),
          mc('p8tp-p4', 'connect',
            q('Nối với bài Áp suất. Trước khi cẩu hàng, xe cẩu duỗi chân chống ra hai bên và lót tấm gỗ rộng dưới mỗi chân. Mỗi thứ lo việc gì?', 'Link to the pressure lesson. Before lifting, a crane lorry puts out legs on both sides, with a wide board under each foot. What is each one for?'), [
              [q('Chân chống cho khỏi lật, tấm gỗ cho đất đỡ lún', 'The legs stop it tipping, the boards stop the ground sinking'), q('Một thứ đưa mép đáy ra xa, một thứ làm diện tích ép lớn lên.', 'One moves the edge of the base outwards, the other makes the pressed area larger.'), true],
              [q('Chân chống cho đất đỡ lún, tấm gỗ cho khỏi lật', 'The legs stop the ground sinking, the boards stop it tipping'), q('Con tìm mép đáy của xe trước và sau khi duỗi chân. Thứ gì đã dời mép ấy?', 'Find the edge of the base before and after. What moved it?')],
              [q('Cả hai làm xe nặng thêm nên khó bị nhấc lên', 'Both make the lorry heavier, so it is harder to lift'), q('Chân chống vốn ở sẵn trên xe. Duỗi ra thì xe có nặng thêm không?', 'The legs were on the lorry already. Does putting them out add weight?')],
              [q('Cả hai cho bánh xe khỏi lăn trên đường dốc', 'Both stop the wheels from rolling on a slope'), q('Muốn bánh khỏi lăn, chèn bánh là đủ. Cần gì phải duỗi chân ra thật xa?', 'Blocks would stop the wheels. Why put the legs so far out?')]
            ], q('Hai việc cần nhau. Đất dưới một chân mà lún thì xe nghiêng, rồi vẫn có thể lật dù chân đã duỗi xa.', 'Each needs the other. If the ground sinks under one foot, the lorry leans and may still tip, however far out the legs are.'),
            { svg: figCrane, alt: q('Xe cẩu nhìn từ phía sau. Hai chân chống duỗi ra hai bên, dưới mỗi chân có một tấm gỗ rộng.', 'A crane lorry from behind, with a leg out on each side and a wide board under each foot.') }),
          mc('p8tp-p5', 'what-if',
            q('Cần cẩu đồ chơi của An đứng vững khi móc hàng, nhờ túi bi treo ở phía kia. Nếu An thay bằng túi bi nặng gấp ba rồi gỡ hàng ra thì sao?', 'An’s toy crane stands firmly with its load, thanks to a bag of marbles on the other side. What if An uses a bag three times as heavy and then takes the load off?'), [
              [q('Cẩu càng vững, vì cả cái cẩu nặng hơn trước', 'It is even steadier, as the crane is heavier now'), q('Nặng thêm ở đâu? Con tìm xem điểm đặt trọng lượng dịch về phía nào.', 'Heavier where? Find which way the point where the weight acts has moved.')],
              [q('Cẩu dễ đổ về phía túi bi', 'It may fall towards the marbles'), q('Thứ giữ cho cẩu khỏi đổ bên này lại kéo nó đổ bên kia.', 'What saves it from falling one way can pull it over the other way.'), true],
              [q('Cẩu dễ đổ về phía móc hàng', 'It may fall towards the hook'), q('Gỡ hàng rồi thì phía móc còn gì kéo xuống nữa?', 'With the load gone, what still pulls down on the hook side?')],
              [q('Cẩu vẫn vững như lúc đang móc hàng', 'It is as steady as with the load on'), q('Lúc có hàng, hai bên kéo ngược nhau. Bây giờ còn mấy bên?', 'With the load on, two sides pulled against each other. How many are left?')]
            ], q('Túi bi ở đây là đối trọng. Đối trọng phải vừa đủ, để điểm đặt trọng lượng nằm trong đáy cả lúc có hàng lẫn lúc không có hàng.', 'The bag of marbles is a counterweight. It must be just right, so that the point where the weight acts stays over the base both with and without the load.'),
            { svg: figToy, alt: q('Cần cẩu gỗ đồ chơi có đế hẹp. Bên phải móc một hộp hàng, bên trái treo một túi bi.', 'A wooden toy crane with a narrow foot. A box hangs on the right and a bag of marbles on the left.') }),
          mc('p8tp-p6', 'find-error',
            q('Chú Tư chồng sáu thùng nước thật cao trên xe đẩy hẹp, chằng dây rất chặt rồi nói: “Buộc chặt thế này, đường nghiêng cũng hết lo lật.” Chú nhầm ở đâu?', 'Tu stacks six crates of water very high on a narrow cart, ties them down tightly and says, “Tied like this, it can’t tip even on a slope.” What is the mistake?'), [
              [q('Dây chằng làm hàng nặng thêm nên dễ lật hơn', 'The ropes add weight, so it tips more easily'), q('Sợi dây nặng bao nhiêu so với sáu thùng nước?', 'How heavy is a rope compared with six crates of water?')],
              [q('Phải buộc lỏng để hàng tự dồn về phía cao', 'It should be loose so the load can move uphill'), q('Trên đường nghiêng, đồ buộc lỏng trượt về phía cao hay phía thấp?', 'On a slope, does a loose load slide uphill or downhill?')],
              [q('Dây giữ hàng với xe, còn cả xe vẫn lật được', 'Ropes hold load to cart, but all of it can still tip'), q('Buộc xong, xe và hàng thành một vật cao.', 'Once tied, cart and load are one tall object.'), true],
              [q('Nước sóng sánh trong thùng sẽ làm đứt dây', 'Water sloshing in the crates will break the ropes'), q('Cứ cho là dây không đứt. Xe đã hết đường lật chưa?', 'Say the ropes hold. Is there no way left for the cart to tip?')]
            ], q('Chằng dây vẫn cần, để hàng khỏi rơi. Nhưng trước hết phải xếp cho vững. Chú nên chở làm hai chuyến, chồng thấp xuống, thùng nặng để dưới.', 'Ropes are still needed so nothing falls off. But first the load must be stable. Tu should make two trips with lower stacks and the heavy crates at the bottom.'))
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định. Số đo là giả sử.', 'Three real tasks are waiting for your decision. The measurements are made up.'),
        questions: [
          mc('p8tp-a1', 'real-world',
            q('Tủ nặng 400 N. Một bé nặng 120 N đu lên mặt trước tủ. Hình ghi khoảng cách từ mép O tới trọng lượng của tủ và của bé, lúc đóng và lúc mở ngăn kéo. Lúc nào tủ đổ?', 'A chest weighs 400 N. A child weighing 120 N hangs on its front. The picture gives the distances from the edge O to each weight, drawers shut and open. When does it fall?'), [
              [q('Cả lúc đóng lẫn lúc mở, vì bé luôn ở ngoài mép O', 'Both times, as the child is always outside O'), q('Bé ở ngoài mép thì có kéo tủ đổ. Nhưng phía bên kia, tủ kéo lại mạnh cỡ nào?', 'Outside O the child does pull it over. But how strongly does the chest pull back?')],
              [q('Không lúc nào, vì bé nhẹ hơn tủ rất nhiều', 'Never, as the child is much lighter than the chest'), q('So nặng nhẹ thôi chưa đủ. Con nhân thêm khoảng cách tới O rồi so lại.', 'Comparing weights is not enough. Multiply by the distances to O, then compare.')],
              [q('Chỉ lúc đóng hết ngăn kéo', 'Only with all drawers shut'), q('Con tính lại moment của tủ lúc này, lấy 400 N nhân với bao nhiêu mét?', 'Work out the moment of the chest here: 400 N times how many metres?')],
              [q('Chỉ lúc mở ba ngăn kéo', 'Only with three drawers open'), q('Ngăn kéo mở làm hai khoảng cách cùng đổi theo hướng xấu.', 'The open drawers change both distances for the worse.'), true]
            ], q('Lúc đóng, tủ kéo về 400 · 0,2 = 80 N·m, bé kéo ra 120 · 0,15 = 18 N·m. Lúc mở, tủ chỉ còn 400 · 0,08 = 32 N·m, bé thì tới 120 · 0,4 = 48 N·m. Tủ thật còn chịu thêm cú giật khi bé trèo, nên đóng ngăn kéo rồi vẫn phải neo.', 'Shut: the chest pulls back with 400 · 0.2 = 80 N·m, the child pulls over with 120 · 0.15 = 18 N·m. Open: the chest has only 400 · 0.08 = 32 N·m, the child 120 · 0.4 = 48 N·m. A climbing child also jerks a real chest, so anchor it even if the drawers are kept shut.'),
            { svg: figChest, alt: q('Tủ nhìn từ bên cạnh ở hai lúc. Đóng hết: tủ cách O 20 cm, bé cách O 15 cm. Mở ba ngăn: tủ cách O 8 cm, bé cách O 40 cm.', 'The chest from the side, twice. All shut: chest weight 20 cm from O, child 15 cm. Three open: chest weight 8 cm from O, child 40 cm.') }),
          mc('p8tp-a2', 'real-world',
            q('Bố dời một tủ rỗng nặng 600 N, sâu 50 cm, trọng lượng đặt ở giữa. Đẩy ngang 200 N thì tủ mới trượt. Bố muốn đẩy cao cho đỡ mỏi lưng. Chỗ cao nhất mà tủ trượt chứ không nghiêng?', 'Dad moves an empty 600 N cupboard, 50 cm deep, its weight acting in the middle. It takes a 200 N sideways push to slide it. Dad wants to push high to spare his back. What is the highest place where it slides without tipping?'), [
              [q('Cách sàn 0,3 m', '0.3 m above the floor'), q('Chỗ này an toàn, nhưng bố phải khom rất thấp. Con thử chỗ cao hơn xem.', 'This is safe, but Dad has to bend very low. Try a higher place.')],
              [q('Cách sàn 0,6 m', '0.6 m above the floor'), q('Ở đây lực đẩy đủ làm tủ trượt mà chưa đủ làm tủ quay.', 'Here the push is enough to slide it but not enough to turn it.'), true],
              [q('Cách sàn 0,9 m', '0.9 m above the floor'), q('Con tính 200 · 0,9 rồi so với moment của trọng lượng. Nhớ đo từ mép đáy tới giữa tủ.', 'Work out 200 · 0.9 and compare it with the moment of the weight. Measure from the base edge to the middle.')],
              [q('Cách sàn 1,2 m', '1.2 m above the floor'), q('Con vừa lấy cả 50 cm làm cánh tay đòn phải không? Trọng lượng đặt ở đâu?', 'Did you use the full 50 cm as the lever arm? Where does the weight act?')]
            ], q('Trọng lượng giữ tủ với moment 600 · 0,25 = 150 N·m. Đẩy ở 0,6 m thì moment là 200 · 0,6 = 120 N·m, tủ không nghiêng. Ở 0,9 m đã là 180 N·m. Dời tủ thật là việc của người lớn, lấy hết đồ ra trước.', 'The weight holds the cupboard with a moment of 600 · 0.25 = 150 N·m. A push at 0.6 m gives 200 · 0.6 = 120 N·m, so it does not tip. At 0.9 m it is already 180 N·m. Moving a real cupboard is a job for adults, after emptying it.'),
            { svg: figPush, alt: q('Tủ nhìn từ bên cạnh, sâu 50 cm, trọng lượng 600 N ở giữa. Lực đẩy ngang 200 N, độ cao chưa biết.', 'A cupboard from the side, 50 cm deep, its 600 N weight in the middle. A 200 N sideways push at an unknown height.') }),
          {
            id: 'p8tp-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà cô Hạnh có em bé 2 tuổi. Trên nóc tủ ngăn kéo có ti-vi và hộp đồ chơi. Cô bảo: “Tủ nặng thế này, bé sao làm đổ được!” Con nói gì với cô?', 'Hanh has a 2-year-old. A TV and a toy box sit on top of the chest of drawers. Hanh says, “It’s so heavy, how could a toddler tip it over?” What do you say?'),
            points: [
              q('Giải thích được vì sao tủ nặng vẫn đổ, có nhắc tới mép đáy, ngăn kéo mở hoặc chỗ bé bám.', 'Explain why a heavy chest can still fall, mentioning the edge of the base, open drawers or where the child hangs.'),
              q('Khuyên nhờ người lớn neo tủ và ti-vi vào tường.', 'Advise that an adult anchors the chest and the TV to the wall.'),
              q('Khuyên cất đồ chơi khỏi nóc tủ, đóng ngăn kéo, để đồ nặng ở ngăn dưới.', 'Advise taking the toys off the top, keeping drawers shut and putting heavy things in the bottom drawers.')
            ],
            model: q('Cô ơi, tủ nặng vẫn đổ được ạ. Bé kéo mấy ngăn ra rồi trèo lên thì sức nặng dồn hết ra phía trước, qua mép đáy là tủ ập xuống. Cô đừng để hộp đồ chơi với ti-vi trên nóc tủ. Cô nhờ người bắt tủ vào tường nhé, đồ nặng thì cô xếp xuống ngăn dưới cùng.', 'Even a heavy chest can fall. If your child pulls out a few drawers and climbs up, the weight moves to the front, and once it is past the base edge the chest comes down. Please do not keep the toy box and the TV up there. Get someone to fix the chest to the wall, and put the heavy things in the bottom drawer.'),
            explain: q('Dặn bé đừng trèo là chưa đủ, vì bé 2 tuổi chưa chắc đã nghe. Neo tủ thì lúc người lớn quay đi, tủ vẫn được giữ.', 'Telling a 2-year-old not to climb is not enough, as a toddler may not listen. An anchored chest stays held even when the adults look away.')
          }
        ],
        mission: q('Con lấy một chai nhựa có nắp, dựng trên bàn. Đoán xem lúc chai rỗng, lúc có một phần ba nước, lúc đầy nước, lúc nào nghiêng được nhiều nhất mà vẫn dựng lại. Rồi nghiêng từ từ, tay kia đỡ sẵn. Vẽ chấm đỏ cho từng lúc.', 'Take a plastic bottle with a cap and stand it on a table. Guess: empty, one-third full or full, when can it lean furthest and still come back up? Then lean it slowly, with your other hand ready. Draw the red dot for each.')
      },
      review: {
        cards: [
          { id: 'p8tp-r1', front: q('Một vật bị đẩy nghiêng quay quanh chỗ nào?', 'What does a pushed object turn about?'), back: q('Quay quanh mép đáy ở phía bên kia chỗ đẩy.', 'The edge of its base on the side away from the push.') },
          { id: 'p8tp-r2', front: q('Lúc nào vật nghiêng tự đổ, không cần ai đẩy nữa?', 'When does a leaning object fall by itself?'), back: q('Khi điểm đặt của trọng lượng đã qua khỏi mép đáy. Lúc đó trọng lượng kéo vật quay ra ngoài.', 'When the point where its weight acts is past the edge of the base. The weight then turns it outwards.') },
          { id: 'p8tp-r3', front: q('Vì sao phần nặng nên để thấp?', 'Why should the heavy part be kept low?'), back: q('Điểm đặt trọng lượng thấp thì vật phải nghiêng nhiều hơn, điểm ấy mới qua mép đáy.', 'With a low point of weight, the object must lean further before that point passes the edge of the base.') },
          { id: 'p8tp-r4', front: q('Cùng một lực, đẩy tủ ở trên cao hay gần sàn dễ làm tủ đổ hơn? Vì sao?', 'With the same force, does a high push or a low push tip a cupboard more easily? Why?'), back: q('Đẩy trên cao. Cánh tay đòn tính từ mép đáy dài hơn nên moment lớn hơn.', 'A high push. Its lever arm from the base edge is longer, so its moment is larger.') },
          { id: 'p8tp-r5', front: q('Kể ba việc giúp tủ ngăn kéo không đổ vào em nhỏ.', 'Name three things that keep a chest of drawers from falling on a small child.'), back: q('Người lớn neo tủ vào tường. Đồ nặng để ngăn dưới, ngăn kéo luôn đóng. Không để đồ chơi trên nóc tủ.', 'Adults anchor it to the wall. Heavy things go in the bottom drawers, and drawers stay shut. No toys on top.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
