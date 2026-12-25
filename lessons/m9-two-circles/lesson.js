/* m9-two-circles — Vị trí tương đối của hai đường tròn
 * (Toán 9 tập một, Chương V Bài 17, Kết nối tri thức; trang 104–107; manifest ghi Bài 18).
 * All examples, diagrams and exercises are self-written (not copied from SGK). Lengths in the questions are made up.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', BLUE = '#1d4ed8', ORANGE = '#c2410c', RED = '#b91c1c', GREEN = '#166534';

  /** Text in both languages; "R − r < d" and "9 cm" are kept on one line. */
  function tie(s) { return s.replace(/ ([+−<>≤≥]) (?=\S)/g, '\u00a0$1\u00a0').replace(/(\d) (c?m)(?![A-Za-zÀ-ỹ])/g, '$1\u00a0$2'); }
  function raw(vi, en) { return { vi: vi, en: en }; }   // review cards: unchanged since version 1
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(r1(x), r1(y), vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function ring(cls, x, y, r, fill, line) { return '<circle class="' + cls + '" cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" fill-opacity="0.6" stroke="' + line + '" stroke-width="3"/>'; }
  function dot(cls, x, y, fill, r) { return '<circle class="' + cls + '" cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r || 4.5) + '" fill="' + fill + '"/>'; }
  function path(d, color, w, dash, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2.5) + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>'; }
  function big(x, y, r) { return ring('big', x, y, r, '#dbeafe', BLUE); }
  function small(x, y, r) { return ring('small', x, y, r, '#fed7aa', ORANGE); }
  /** A length laid out as a bar with two end marks. */
  function bar(cls, x1, x2, y, color) { return path('M' + r1(x1) + ',' + y + ' H' + r1(x2), color, 6, false, cls) + path('M' + r1(x1) + ',' + (y - 8) + ' V' + (y + 8) + ' M' + r1(x2) + ',' + (y - 8) + ' V' + (y + 8), color, 2.5); }
  function drop(xs, y, to) { return path(xs.map(function (x) { return 'M' + r1(x) + ',' + y + ' V' + to; }).join(' '), '#64748b', 1.5, true); }

  /* 1. Hook: the stage floor, the small spot still outside the big one. */
  var picHook = card('<rect x="8" y="8" width="384" height="214" rx="12" fill="#1e293b"/>' + '<circle class="big" cx="282" cy="115" r="88" fill="#fde68a" stroke="#f59e0b" stroke-width="3"/><circle class="small" cx="70" cy="115" r="46" fill="#fef9c3" stroke="#f59e0b" stroke-width="3"/>' +
    path('M70,115 H250', '#b91c1c', 4, true) + S.arrow(252, 115, 272, 115, '#b91c1c', 4) + dot('target', 282, 115, '#b91c1c', 5), 230);

  /* 2. The five positions: under the circles, R and r are laid out as bars, d as a bar below them. */
  var picOut = card(drop([141, 291], 92, 236) + big(141, 92, 80) + small(291, 92, 48) + path('M141,92 H291', INK) + dot('center', 141, 92, BLUE) + dot('center', 291, 92, ORANGE) +
    same(141, 80, 'O', BLUE) + same(293, 80, 'O′', ORANGE) + bar('R', 141, 221, 192, BLUE) + bar('r', 243, 291, 192, ORANGE) + same(181, 219, 'R', BLUE) + same(267, 219, 'r', ORANGE) +
    bar('d', 141, 291, 238, RED) + same(216, 266, 'd', RED), 276);
  var picExt = card(drop([152, 280], 92, 236) + drop([232], 100, 190) + big(152, 92, 80) + small(280, 92, 48) + path('M152,92 H280', INK) + path('M232,46 V84', GREEN, 2) + dot('center', 152, 92, BLUE) + dot('center', 280, 92, ORANGE) + dot('common', 232, 92, GREEN, 6) +
    same(152, 80, 'O', BLUE) + same(282, 80, 'O′', ORANGE) + same(232, 36, 'A', GREEN) + bar('R', 152, 232, 192, BLUE) + bar('r', 232, 280, 192, ORANGE) + same(192, 219, 'R', BLUE) + same(256, 219, 'r', ORANGE) +
    bar('d', 152, 280, 238, RED) + same(216, 266, 'd', RED), 276);
  var cutA = (110 * 110 + 90 * 90 - 60 * 60) / 220, cutH = Math.sqrt(90 * 90 - cutA * cutA);
  var picCut = card(drop([155, 265], 106, 222) + big(155, 106, 90) + small(265, 106, 60) + '<path class="tri" d="M155,106 L' + r1(155 + cutA) + ',' + r1(106 - cutH) + ' L265,106 Z" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
    dot('center', 155, 106, BLUE) + dot('center', 265, 106, ORANGE) + dot('common', 155 + cutA, 106 - cutH, GREEN, 6) + dot('common', 155 + cutA, 106 + cutH, GREEN, 6) +
    same(142, 114, 'O', BLUE, 'end') + same(278, 114, 'O′', ORANGE, 'start') + same(155 + cutA, 32, 'A', GREEN) + same(155 + cutA, 194, 'B', GREEN) + same(178, 71, 'R', BLUE) + same(267, 72, 'r', ORANGE) +
    bar('d', 155, 265, 224, RED) + same(210, 252, 'd', RED), 262);
  var picInt = card(drop([155, 191, 245], 102, 240) + big(155, 102, 90) + small(191, 102, 54) + path('M155,102 H245', INK) + dot('center', 155, 102, BLUE) + dot('center', 191, 102, ORANGE) + dot('common', 245, 102, GREEN, 6) +
    same(161, 90, 'O', BLUE) + same(205, 90, 'O′', ORANGE) + same(258, 110, 'A', GREEN, 'start') + bar('R', 155, 245, 210, BLUE) + same(142, 218, 'R', BLUE, 'end') +
    bar('d', 155, 191, 242, RED) + bar('r', 191, 245, 242, ORANGE) + same(173, 270, 'd', RED) + same(218, 270, 'r', ORANGE), 280);
  var picIn = card(drop([155, 177, 227, 245], 102, 240) + big(155, 102, 90) + small(177, 102, 50) + path('M155,102 H227', INK) + dot('center', 155, 102, BLUE) + dot('center', 177, 102, ORANGE) +
    same(151, 90, 'O', BLUE) + same(183, 90, 'O′', ORANGE) + bar('R', 155, 245, 210, BLUE) + same(142, 218, 'R', BLUE, 'end') +
    bar('d', 155, 177, 242, RED) + bar('r', 177, 227, 242, ORANGE) + same(166, 270, 'd', RED) + same(202, 270, 'r', ORANGE), 280);

  /* 3. Summary: d on a number line, one small pair (radii 18 and 11) above each part. */
  function mini(x, d, y) { return big(x, y, 18) + small(x + d, y, 11); }
  var picLine = card(mini(48, 3, 46) + mini(125, 7, 46) + mini(189, 18, 46) + mini(259, 29, 46) + mini(340, 33, 46) + dot('common', 143, 46, GREEN, 4) + dot('common', 277, 46, GREEN, 4) +
    path('M20,96 H380 M370,90 L380,96 L370,102', INK, 3) + path('M20,88 V104', INK, 3) + dot('mark', 125, 96, GREEN, 7) + dot('mark', 270, 96, GREEN, 7) +
    same(20, 128, '0') + same(125, 128, 'R − r', GREEN) + same(270, 128, 'R + r', GREEN) + same(372, 128, 'd', RED) +
    lab(54, 166, 'đựng', 'inside', RED) + lab(184, 166, 'cắt nhau', 'crossing', BLUE) + lab(320, 166, 'ngoài nhau', 'apart', RED) +
    lab(200, 224, 'chấm xanh: tiếp xúc', 'green dot: touching', GREEN), 258);
  /* Key points: the two ways of touching, the two ways of having no common point. */
  var picTouch = card(big(84, 70, 50) + small(164, 70, 30) + dot('common', 134, 70, GREEN, 6) + same(108, 154, 'd = R + r', GREEN) + big(300, 70, 50) + small(320, 70, 30) + dot('common', 350, 70, GREEN, 6) + same(300, 154, 'd = R − r', GREEN), 168);
  var picApart = card(big(70, 70, 48) + small(164, 70, 28) + same(106, 154, 'd > R + r', RED) + big(300, 70, 50) + small(308, 70, 28) + same(300, 154, 'd < R − r', RED), 168);

  /* 4. p2: pipes of radius 16 and 9 on the floor, 7.4 units for 1 cm. The places where they stand on the floor are √(25² − 7²) apart. */
  var K = 7.4, ox = 137, sx = ox + K * Math.sqrt(25 * 25 - 7 * 7), floor = 252;
  var picPipes = card(big(ox, floor - 16 * K, 16 * K) + small(sx, floor - 9 * K, 9 * K) + path('M' + ox + ',' + r1(floor - 16 * K) + ' H' + r1(ox + 16 * K), INK) + path('M' + r1(sx) + ',' + r1(floor - 9 * K) + ' H' + r1(sx + 9 * K), INK) +
    dot('center', ox, floor - 16 * K, BLUE) + dot('center', sx, floor - 9 * K, ORANGE) + same(ox + 54, floor - 16 * K - 11, '16 cm', BLUE) + same(sx + 2, floor - 9 * K - 11, '9 cm', ORANGE) +
    path('M8,' + floor + ' H392', '#475569', 4) + dot('foot', ox, floor, RED, 6) + dot('foot', sx, floor, RED, 6) + path('M' + ox + ',268 V288 M' + r1(sx) + ',268 V288 M' + ox + ',278 H' + r1(sx), RED) + same((ox + sx) / 2, 308, '?', RED), 318);

  /* 5. a1: the two watered zones, each drawn alone, 10 units for 1 m. */
  var picWater = card('<rect x="8" y="10" width="192" height="192" rx="12" fill="#ecfccb"/><rect x="208" y="10" width="184" height="192" rx="12" fill="#ecfccb"/>' + big(104, 100, 80) + small(300, 80, 55) + path('M104,100 H184', INK) + path('M300,80 V135', INK) +
    dot('center', 104, 100, BLUE, 7) + dot('center', 300, 80, ORANGE, 7) + same(144, 89, '8 m', BLUE) + lab(300, 163, '5,5 m', '5.5 m', ORANGE), 212);
  /* 6. a2: round table top, 2 units for 1 cm. */
  var picTable = card('<circle class="table" cx="124" cy="118" r="100" fill="#fef3c7" stroke="#92400e" stroke-width="4"/><circle class="hole" cx="164" cy="82" r="8" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' + path('M124,118 H24', '#92400e') + dot('center', 124, 118, '#92400e', 5) +
    same(80, 107, '50 cm', '#92400e') + path('M174,80 L256,62', '#475569', 2) + lab(320, 48, 'lỗ đặt cốc', 'cup hole') + same(320, 104, 'r = 4 cm'), 236);

  KL.registerLesson({
    id: 'm9-two-circles',
    version: 2,
    minutes: 30,
    summary: q('Một đường tròn nhỏ trượt vào giữa một đường tròn to. Chỉ nhìn khoảng cách hai tâm và hai bán kính, con biết ngay chúng chạm, cắt hay rời nhau.',
      'A small circle slides to the middle of a big one. The distance between centers and the two radii tell you at once whether they touch, cross or stay apart.'),

    terms: [
      { vi: 'tiếp xúc ngoài', en: 'externally tangent', note: q('hai đường tròn có 1 điểm chung nằm giữa hai tâm: d = R + r', 'the circles share 1 point, between the centers: d = R + r') },
      { vi: 'tiếp xúc trong', en: 'internally tangent', note: q('đường tròn nhỏ nằm trong và chạm đường tròn lớn tại 1 điểm: d = R − r > 0', 'the small circle is inside and touches the big one at 1 point: d = R − r > 0') },
      { vi: 'đường tròn này đựng đường tròn kia', en: 'one circle contains the other', note: q('đường tròn nhỏ nằm hẳn trong đường tròn lớn, không có điểm chung: d < R − r', 'the small circle lies fully inside the big one, no common point: d < R − r') },
      { vi: 'hai đường tròn đồng tâm', en: 'concentric circles', note: q('hai tâm trùng nhau (d = 0), hai bán kính khác nhau', 'the same center (d = 0), different radii') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Vị trí của hai đường tròn', en: 'Two circles' }, url: 'https://www.youtube.com/watch?v=VWRIqVg5XHA' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Cắt nhau, tiếp xúc, đựng nhau', en: 'Intersecting, tangent, nested' }, url: 'https://www.youtube.com/watch?v=ekYcVmzz8Lc' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 17 Chương V', en: 'Lesson 17, Chapter V' }, url: 'https://www.youtube.com/watch?v=XOaoEWs2PfQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Relative positions of two circles (tiếng Anh)', 'Relative positions of two circles (English)'), url: search('relative positions of two circles tangent intersecting concentric') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Internally and externally tangent circles (tiếng Anh)', 'Internally and externally tangent circles (English)'), url: search('internally and externally tangent circles distance between centers') }
    ],

    steps: {
      hook: {
        scenario: q('Trên sân khấu tối, hai đèn rọi thẳng xuống sàn hai vệt sáng tròn, một to một nhỏ. Vệt nhỏ trượt từ ngoài vào đúng giữa vệt to rồi dừng.',
          'On a dark stage, two lamps shine straight down and make two round spots, one big and one small. The small spot slides from outside to the very middle of the big one, then stops.'),
        figure: { svg: picHook, alt: q('Sàn sân khấu nhìn từ trên xuống: vệt sáng nhỏ ở ngoài, mũi tên chỉ vào giữa vệt sáng to.', 'The stage floor from above: the small spot is outside, an arrow points to the middle of the big spot.') },
        prompt: q('Trong lúc trượt, có mấy lúc viền hai vệt sáng chỉ gặp nhau ở đúng một điểm?', 'On the way, how many times do the edges of the two spots meet at exactly one point?'),
        options: [{ text: q('Một lúc', 'Once') }, { text: q('Hai lúc', 'Twice') }, { text: q('Ba lúc', 'Three times') }],
        answer: 1,
        reveal: q('Hai lúc. Lúc đầu hai viền chạm nhau từ phía ngoài. Sau đó hai viền cắt nhau, rồi vệt nhỏ lọt hẳn vào trong và chạm viền lần nữa, lần này từ phía trong. Lần đầu d = R + r, lần sau d = R − r.',
          'Twice. First the edges touch from outside. Then they cross, and just as the small spot gets fully in, the edges touch again, this time from inside. The first time d = R + r, the second time d = R − r.')
      },

      explore: {
        intro: q('O là tâm đường tròn lớn, O′ là tâm đường tròn nhỏ. Con chọn một cặp bán kính, tính OO′ để hai đường tròn chạm nhau rồi bấm Kiểm tra. Mỗi cặp chỉ tính lần kiểm tra đầu tiên.',
          'O is the center of the big circle, O′ the center of the small one. Pick a pair of radii, work out OO′ so that the circles touch, then press Check. Only the first check of each pair counts.'),
        widget: 'm9-two-circles/drag-center',
        tasks: [
          { id: 'hit-ext', auto: true, text: q('Mở Tiếp xúc ngoài. Gõ đúng OO′ ngay lần đầu ở 2 cặp khác nhau.', 'Open From outside. Type the right OO′ the first time for 2 different pairs.') },
          { id: 'hit-int', auto: true, text: q('Mở Tiếp xúc trong. Gõ đúng OO′ ngay lần đầu ở 2 cặp khác nhau.', 'Open From inside. Type the right OO′ the first time for 2 different pairs.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Gọi d = OO′ là khoảng cách hai tâm. R là bán kính đường tròn lớn, r là bán kính đường tròn nhỏ. Con xem O′ tiến dần về phía O.',
            'Let d = OO′ be the distance between the centers, R the radius of the big circle and r the radius of the small one. Watch O′ move towards O.') },
          {
            type: 'chain',
            items: [
              { svg: picOut, alt: q('Hai đường tròn rời nhau; đoạn d dài hơn R và r ghép lại.', 'Two separate circles; the bar d is longer than R and r together.'),
                text: q('Hai bán kính chưa với tới nhau nên d > R + r. Hai đường tròn ngoài nhau, không có điểm chung.', 'The two radii do not reach each other, so d > R + r. The circles are apart, with no common point.') },
              { svg: picExt, alt: q('Hai đường tròn chạm nhau tại A nằm giữa O và O′; đoạn d dài đúng bằng R và r ghép lại.', 'Two circles touch at A, between O and O′; the bar d is exactly R and r together.'),
                text: q('Tiếp xúc ngoài: tiếp điểm A nằm giữa O và O′, nên d = OA + AO′ = R + r.', 'Externally tangent: the point A lies between O and O′, so d = OA + AO′ = R + r.') },
              { svg: picCut, alt: q('Hai đường tròn cắt nhau tại A và B; tam giác OAO′ có ba cạnh R, r và d.', 'Two circles cross at A and B; triangle OAO′ has sides R, r and d.'),
                text: q('Cắt nhau tại A, B: tam giác OAO′ có ba cạnh R, r, d nên R − r < d < R + r.', 'Crossing at A, B: triangle OAO′ has sides R, r, d, so R − r < d < R + r.') },
              { svg: picInt, alt: q('Đường tròn nhỏ nằm trong và chạm đường tròn lớn tại A; d và r ghép lại dài đúng bằng R.', 'The small circle is inside and touches the big one at A; d and r together are exactly R.'),
                text: q('Tiếp xúc trong: O′ nằm giữa O và A, nên d = OA − O′A = R − r.', 'Internally tangent: O′ lies between O and A, so d = OA − O′A = R − r.') },
              { svg: picIn, alt: q('Đường tròn nhỏ nằm hẳn trong đường tròn lớn; d và r ghép lại vẫn ngắn hơn R.', 'The small circle lies fully inside the big one; d and r together are still shorter than R.'),
                text: q('d < R − r: (O) đựng (O′), không có điểm chung. Khi d = 0, hai đường tròn đồng tâm.', 'd < R − r: (O) contains (O′), no common point. When d = 0, the circles are concentric.') }
            ]
          },
          { type: 'text', text: q('Vì sao cắt nhau lại cần hai mốc? Trong tam giác, một cạnh luôn nhỏ hơn tổng và lớn hơn hiệu hai cạnh kia.', 'Why does crossing need two limits? In a triangle, a side is always less than the sum and more than the difference of the other two.') },
          { type: 'callout', kind: 'myth', text: q('“Không cắt nhau” khác “không giao nhau”. Hai đường tròn tiếp xúc thì không cắt nhau, nhưng vẫn có một điểm chung.', '“Not crossing” is not the same as “not meeting”. Tangent circles do not cross, yet they still share one point.') },
          {
            type: 'check',
            question: {
              id: 'm9tc-w1', type: 'mcq', kind: 'explain',
              prompt: q('Cho (O; 15 cm) và (O′; 6 cm), biết OO′ = 9 cm. Hai đường tròn này có vị trí tương đối nào?', 'Circles (O; 15 cm) and (O′; 6 cm) have OO′ = 9 cm. What is their relative position?'),
              options: [
                { text: q('Tiếp xúc trong', 'Internally tangent'), correct: true, feedback: q('15 − 6 = 9 nên d bằng hiệu hai bán kính.', '15 − 6 = 9, so d equals the difference of the radii.') },
                { text: q('Tiếp xúc ngoài', 'Externally tangent'), feedback: q('Khi chạm từ phía ngoài, O′ phải nằm ngoài (O). Ở đây OO′ có dài hơn 15 cm không?', 'When they touch from outside, O′ is outside (O). Is OO′ longer than 15 cm here?') },
                { text: q('Cắt nhau', 'Crossing'), feedback: q('Con thử vẽ tam giác có ba cạnh 15 cm, 6 cm và 9 cm xem có vẽ được không.', 'Try to draw a triangle with sides 15 cm, 6 cm and 9 cm. Can it be done?') }
              ],
              explain: q('Hiệu hai bán kính là 15 − 6 = 9 cm, đúng bằng OO′. Đường tròn nhỏ nằm trong và chạm đường tròn lớn.', 'The difference of the radii is 15 − 6 = 9 cm, exactly OO′. The small circle is inside and touches the big one.')
            }
          },
          { type: 'callout', kind: 'myth', text: q('Hình vẽ trông như chạm chưa chắc là tiếp xúc, vì nét bút có bề dày. Con tính rồi so sánh, đừng đoán bằng mắt.', 'Circles that look tangent may not be, because a pen line has thickness. Calculate and compare; do not judge by eye.') },
          {
            type: 'check',
            question: {
              id: 'm9tc-w2', type: 'mcq', kind: 'compute',
              prompt: q('Hai đường tròn có bán kính 17 cm và 8 cm, hai tâm cách nhau 20 cm. Chúng có mấy điểm chung?', 'Two circles have radii 17 cm and 8 cm. Their centers are 20 cm apart. How many points do they share?'),
              options: [
                { text: q('Có hai điểm', 'Two points'), correct: true, feedback: q('17 − 8 = 9 và 17 + 8 = 25, mà 9 < 20 < 25.', '17 − 8 = 9 and 17 + 8 = 25, and 9 < 20 < 25.') },
                { text: q('Có một điểm', 'One point'), feedback: q('Muốn chỉ chạm nhau, d phải bằng đúng tổng hoặc hiệu hai bán kính. Con tính thử hai số đó.', 'To just touch, d must equal the sum or the difference of the radii. Work out those two numbers.') },
                { text: q('Không có điểm nào', 'No points at all'), feedback: q('20 > 17 mới cho biết O′ ở ngoài đường tròn lớn. Đường tròn nhỏ còn vươn ra thêm 8 cm nữa.', '20 > 17 only says that O′ is outside the big circle. The small circle still reaches 8 cm further.') }
              ],
              explain: q('Hiệu hai bán kính là 9 cm, tổng là 25 cm. Khoảng cách 20 cm nằm giữa hai mốc nên hai đường tròn cắt nhau.', 'The difference of the radii is 9 cm and the sum is 25 cm. The distance 20 cm lies between them, so the circles cross.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picLine, alt: q('Trục số của d với hai mốc R − r và R + r; trên mỗi phần có một cặp đường tròn nhỏ: đựng, tiếp xúc trong, cắt nhau, tiếp xúc ngoài, ngoài nhau.', 'A number line for d with marks R − r and R + r; above each part a small pair of circles: inside, internally tangent, crossing, externally tangent, apart.') },
        keyPoints: [
          { svg: picCut, alt: q('Hai đường tròn cắt nhau tại A và B.', 'Two circles crossing at A and B.'), text: q('Cắt nhau (2 điểm chung): R − r < d < R + r.', 'Crossing (2 common points): R − r < d < R + r.') },
          { svg: picTouch, alt: q('Bên trái là tiếp xúc ngoài, bên phải là tiếp xúc trong.', 'Externally tangent on the left, internally tangent on the right.'), text: q('Tiếp xúc: d = R + r (ngoài), d = R − r (trong).', 'Tangent: d = R + r (external), d = R − r (internal).') },
          { svg: picApart, alt: q('Bên trái hai đường tròn ngoài nhau, bên phải đường tròn lớn đựng đường tròn nhỏ.', 'Two circles apart on the left; the big one contains the small one on the right.'), text: q('Ngoài nhau: d > R + r. Đựng: d < R − r.', 'Apart: d > R + r. Containing: d < R − r.') }
        ],
        links: [
          { lesson: 'm9-line-circle', note: q('Ở bài Đường thẳng và đường tròn, con cũng so một khoảng cách với bán kính để biết số điểm chung.', 'In the lesson on a line and a circle you also compare a distance with the radius to find the number of common points.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9tc-p1', type: 'mcq', kind: 'compute',
            prompt: q('Cho (O; 14 cm) và (O′; 5 cm), biết OO′ = 7 cm. Hai đường tròn này có vị trí tương đối nào?', 'Circles (O; 14 cm) and (O′; 5 cm) have OO′ = 7 cm. What is their relative position?'),
            options: [
              { text: q('(O) đựng (O′)', '(O) contains (O′)'), correct: true, feedback: q('14 − 5 = 9 mà 7 < 9.', '14 − 5 = 9 and 7 < 9.') },
              { text: q('Tiếp xúc trong', 'Internally tangent'), feedback: q('Đi từ O qua O′ thêm 5 cm nữa thì đã tới viền đường tròn lớn chưa?', 'Go from O through O′ and 5 cm further. Do you reach the edge of the big circle?') },
              { text: q('Cắt nhau', 'Crossing'), feedback: q('Muốn cắt nhau, đường tròn nhỏ phải có chỗ thò ra ngoài. Điểm xa O nhất của nó cách O bao nhiêu?', 'To cross, part of the small circle must stick out. How far from O is its farthest point?') },
              { text: q('Ngoài nhau', 'Apart'), feedback: q('OO′ ngắn hơn 14 cm, vậy O′ nằm ở đâu so với đường tròn lớn?', 'OO′ is shorter than 14 cm. So where is O′ compared with the big circle?') }
            ],
            explain: q('Hiệu hai bán kính là 14 − 5 = 9 cm, còn OO′ chỉ dài 7 cm. Đường tròn nhỏ nằm hẳn bên trong, chỗ gần viền nhất vẫn cách 2 cm.', 'The difference of the radii is 14 − 5 = 9 cm, but OO′ is only 7 cm. The small circle is fully inside, still 2 cm from the edge at the nearest place.')
          },
          {
            id: 'm9tc-p2', type: 'mcq', kind: 'connect',
            prompt: q('Hai ống tròn bán kính 16 cm và 9 cm nằm sát nhau trên sàn phẳng. Hai chỗ ống chạm sàn cách nhau bao xa? Con nhớ lại định lí Pythagore nhé.', 'Two round pipes of radii 16 cm and 9 cm lie side by side, touching, on a flat floor. How far apart are the two places where they touch the floor? Think of Pythagoras.'),
            figure: { svg: picPipes, alt: q('Hai đường tròn bán kính 16 cm và 9 cm tiếp xúc nhau, cùng chạm sàn; khoảng cách hai chỗ chạm sàn ghi dấu hỏi.', 'Circles of radii 16 cm and 9 cm touch each other and the floor; the distance between the two floor points is marked with a question mark.') },
            options: [
              { text: q('24 cm', '24 cm'), correct: true, feedback: q('OO′ = 25 cm, O cao hơn O′ 7 cm, nên khoảng cách là √(25² − 7²).', 'OO′ = 25 cm and O is 7 cm higher than O′, so the distance is √(25² − 7²).') },
              { text: q('25 cm', '25 cm'), feedback: q('Đó là độ dài OO′. Đoạn này đi chếch, còn sàn nằm ngang.', 'That is the length of OO′. It slopes, while the floor is level.') },
              { text: q('7 cm', '7 cm'), feedback: q('Đó là hiệu hai bán kính, cho biết O cao hơn O′ bao nhiêu.', 'That is the difference of the radii: how much higher O is than O′.') }
            ],
            explain: q('Hai ống tiếp xúc ngoài nên OO′ = 16 + 9 = 25 cm. Tâm ống to cao hơn 16 − 9 = 7 cm. Trong tam giác vuông có cạnh huyền 25 cm, cạnh nằm ngang là √(25² − 7²) = 24 cm.', 'The pipes are externally tangent, so OO′ = 16 + 9 = 25 cm. The center of the big pipe is 16 − 9 = 7 cm higher. In the right triangle with hypotenuse 25 cm, the level side is √(25² − 7²) = 24 cm.')
          },
          {
            id: 'm9tc-p3', type: 'mcq', kind: 'find-error',
            prompt: q('Cho (O; 8 cm), (O′; 18 cm) và OO′ = 6 cm. Lan viết 8 − 18 = −10 và 8 + 18 = 26, mà −10 < 6 < 26 nên hai đường tròn cắt nhau. Lan sai ở đâu?', 'Circles (O; 8 cm) and (O′; 18 cm) have OO′ = 6 cm. Lan writes 8 − 18 = −10 and 8 + 18 = 26. Since −10 < 6 < 26, she says the circles cross. What is her mistake?'),
            options: [
              { text: q('Lan lấy bán kính nhỏ trừ bán kính lớn', 'She took the smaller radius minus the larger'), correct: true, feedback: q('Hiệu phải là 18 − 8 = 10. Vì 6 < 10 nên (O′) đựng (O).', 'The difference should be 18 − 8 = 10. Since 6 < 10, (O′) contains (O).') },
              { text: q('Lan cộng nhầm, 8 + 18 không bằng 26', 'She added wrongly, 8 + 18 is not 26'), feedback: q('Con đặt tính lại phép cộng này xem.', 'Do that addition again and see.') },
              { text: q('Lan phải so OO′ với từng bán kính mới đúng', 'She should compare OO′ with each radius in turn'), feedback: q('So với từng bán kính chỉ biết tâm này nằm trong hay ngoài đường tròn kia, chưa biết hai đường tròn có gặp nhau không.', 'That only tells whether one center is inside the other circle, not whether the two circles meet.') }
            ],
            explain: q('Mốc thứ nhất là bán kính lớn trừ bán kính nhỏ, 18 − 8 = 10 cm. OO′ = 6 cm chưa tới mốc này nên (O′) đựng (O), không có điểm chung.', 'The first limit is the larger radius minus the smaller, 18 − 8 = 10 cm. OO′ = 6 cm is below it, so (O′) contains (O) and they share no point.')
          },
          {
            id: 'm9tc-p4', type: 'mcq', kind: 'what-if',
            prompt: q('(O; 16 cm) và (O′; 3 cm) đang tiếp xúc ngoài. Nếu dời O′ thẳng về phía O thêm 6 cm thì hai đường tròn ở vị trí nào?', '(O; 16 cm) and (O′; 3 cm) are externally tangent. If O′ moves 6 cm straight towards O, what is their position now?'),
            options: [
              { text: q('Tiếp xúc trong', 'Internally tangent'), correct: true, feedback: q('Khoảng cách d từ 19 cm còn 13 cm, bằng 16 − 3.', 'The distance d goes from 19 cm to 13 cm, which is 16 − 3.') },
              { text: q('Cắt nhau', 'Crossing'), feedback: q('Lúc mới dời thì đúng là cắt nhau. Con tính d sau khi dời đủ 6 cm rồi so lại.', 'They do cross at the start of the move. Find d after the full 6 cm, then compare again.') },
              { text: q('(O) đựng (O′)', '(O) contains (O′)'), feedback: q('Dời 6 cm bằng đúng một đường kính của đường tròn nhỏ. Lúc đó điểm xa O nhất của nó nằm ở đâu?', 'A 6 cm move is exactly one diameter of the small circle. Where is its farthest point from O then?') }
            ],
            explain: q('Lúc đầu d = 16 + 3 = 19 cm. Sau khi dời, d = 19 − 6 = 13 cm, bằng hiệu 16 − 3. Dời đi đúng một đường kính thì đường tròn nhỏ vừa lọt hẳn vào trong.', 'At first d = 16 + 3 = 19 cm. After the move d = 19 − 6 = 13 cm, equal to 16 − 3. Moving by exactly one diameter brings the small circle just fully inside.')
          },
          {
            id: 'm9tc-p5', type: 'mcq', kind: 'compute',
            prompt: q('Đường tròn (O; 5 cm) tiếp xúc với đường tròn tâm O′, biết OO′ = 22 cm. Bán kính đường tròn tâm O′ là bao nhiêu?', 'Circle (O; 5 cm) is tangent to a circle with center O′, and OO′ = 22 cm. What is the radius of the circle with center O′?'),
            options: [
              { text: q('17 cm hoặc 27 cm', '17 cm or 27 cm'), correct: true, feedback: q('5 + 17 = 22 là tiếp xúc ngoài, 27 − 5 = 22 là tiếp xúc trong.', '5 + 17 = 22 is external, 27 − 5 = 22 is internal.') },
              { text: q('Chỉ có thể là 17 cm', 'It can only be 17 cm'), feedback: q('Đề chỉ nói tiếp xúc, chưa nói kiểu nào. Con thử vẽ đường tròn tâm O′ to hơn nữa.', 'The question only says tangent, not which kind. Try drawing a bigger circle around O′.') },
              { text: q('Chỉ có thể là 27 cm', 'It can only be 27 cm'), feedback: q('Lúc này (O) nằm trong đường tròn kia. Hai đường tròn còn kiểu chạm nào khác không?', 'Here (O) lies inside the other circle. Is there another way for them to touch?') }
            ],
            explain: q('Tiếp xúc ngoài thì 5 + r′ = 22, được r′ = 17 cm. Tiếp xúc trong thì r′ − 5 = 22, được r′ = 27 cm. Đề không nói rõ kiểu nào nên nhận cả hai.', 'If external, 5 + r′ = 22 gives r′ = 17 cm. If internal, r′ − 5 = 22 gives r′ = 27 cm. The question does not say which, so both are right.')
          },
          {
            id: 'm9tc-p6', type: 'mcq', kind: 'explain',
            prompt: q('Hai đường tròn có bán kính bằng nhau nhưng hai tâm khác nhau. Vì sao chúng không thể tiếp xúc trong?', 'Two circles have equal radii but different centers. Why can they never be internally tangent?'),
            options: [
              { text: q('Vì muốn thế thì hai tâm phải trùng nhau', 'Because their centers would have to coincide'), correct: true, feedback: q('Hiệu hai bán kính là 0 nên d cũng phải bằng 0.', 'The difference of the radii is 0, so d would have to be 0 too.') },
              { text: q('Vì hai đường tròn bằng nhau thì luôn cắt nhau', 'Because equal circles always cross each other'), feedback: q('Con đặt hai đồng xu giống nhau ở hai đầu bàn. Viền của chúng có cắt nhau không?', 'Put two equal coins at the two ends of a table. Do their edges cross?') },
              { text: q('Vì hai đường tròn bằng nhau thì không chạm nhau', 'Because equal circles can never touch each other'), feedback: q('Con đẩy hai đồng xu giống nhau lại sát cạnh nhau xem.', 'Push two equal coins together side by side and look.') }
            ],
            explain: q('Tiếp xúc trong cần d bằng hiệu hai bán kính. Bán kính bằng nhau thì hiệu là 0, hai tâm trùng nhau và hai đường tròn chồng khít thành một.', 'Internal tangency needs d to equal the difference of the radii. With equal radii that is 0: the centers coincide and the two circles become one.')
          }
        ]
      },

      apply: {
        intro: q('Hai mốc R − r và R + r giúp con đặt vòi tưới, khoét mặt bàn cho đúng chỗ và kiểm tra lời người khác nói.', 'The limits R − r and R + r help you place sprinklers, cut a table top in the right spot and check what others claim.'),
        questions: [
          {
            id: 'm9tc-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Hai vòi xoay tưới hai vùng tròn bán kính 8 m và 5,5 m. Hai vùng không được chồng lên nhau, và chỗ khô hẹp nhất ở giữa không quá 1 m. Nên đặt hai vòi cách nhau bao xa?', 'Two sprinklers water round zones of radii 8 m and 5.5 m. The zones must not overlap, and the dry gap at its narrowest must be at most 1 m. How far apart should the sprinklers be?'),
            figure: { svg: picWater, alt: q('Hai vùng tưới vẽ riêng: một vùng bán kính 8 m, một vùng bán kính 5,5 m.', 'The two watered zones drawn separately: radius 8 m and radius 5.5 m.') },
            options: [
              { text: q('14 m', '14 m'), correct: true, feedback: q('Hai bán kính cộng lại là 13,5 m, chỗ khô còn 0,5 m.', 'The radii add up to 13.5 m, which leaves a dry gap of 0.5 m.') },
              { text: q('13 m', '13 m'), feedback: q('Con đặt hai bán kính nối đuôi nhau trên đoạn 13 m xem có vừa không.', 'Lay the two radii end to end along 13 m. Do they fit?') },
              { text: q('15 m', '15 m'), feedback: q('Hai vùng không chồng lên nhau, nhưng con tính lại bề rộng chỗ khô ở giữa.', 'The zones do not overlap, but work out how wide the dry gap is.') }
            ],
            explain: q('Không chồng lên nhau thì d ≥ 8 + 5,5 = 13,5 m. Chỗ khô không quá 1 m thì d ≤ 14,5 m. Trong ba số chỉ có 14 m nằm giữa hai mốc này.', 'No overlap means d ≥ 8 + 5.5 = 13.5 m. A gap of at most 1 m means d ≤ 14.5 m. Of the three numbers only 14 m lies between these limits.')
          },
          {
            id: 'm9tc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Trên mặt bàn tròn bán kính 50 cm, chú thợ khoét một lỗ tròn bán kính 4 cm để đặt cốc. Mép lỗ phải cách mép bàn ít nhất 10 cm. Tâm lỗ cách tâm bàn nhiều nhất bao xa?', 'A round table top of radius 50 cm gets a round cup hole of radius 4 cm. The two edges must be at least 10 cm apart. At most how far can the center of the hole be from the center of the table?'),
            figure: { svg: picTable, alt: q('Mặt bàn tròn bán kính 50 cm có một lỗ tròn bán kính 4 cm.', 'A round table top of radius 50 cm with a round hole of radius 4 cm.') },
            options: [
              { text: q('36 cm', '36 cm'), correct: true, feedback: q('36 + 4 + 10 = 50, vừa đủ tới mép bàn.', '36 + 4 + 10 = 50, which just reaches the edge.') },
              { text: q('40 cm', '40 cm'), feedback: q('Con đã chừa 10 cm tính từ tâm lỗ. Đề yêu cầu chừa từ mép lỗ.', 'You kept 10 cm from the center of the hole. The rule is about the edge of the hole.') },
              { text: q('46 cm', '46 cm'), feedback: q('Ở khoảng cách này lỗ chạm luôn mép bàn, gỗ sẽ vỡ.', 'At this distance the hole touches the edge of the table and the wood breaks.') }
            ],
            explain: q('Đi từ tâm bàn ra mép qua tâm lỗ: d, rồi 4 cm, rồi ít nhất 10 cm, tất cả là 50 cm. Vậy d ≤ 50 − 4 − 10 = 36 cm.', 'Go from the center of the table through the hole to the edge: d, then 4 cm, then at least 10 cm, 50 cm in all. So d ≤ 50 − 4 − 10 = 36 cm.')
          },
          {
            id: 'm9tc-a3', type: 'open', kind: 'real-world',
            prompt: q('Nam nói: “Cứ d < R + r là hai đường tròn cắt nhau.” Con lấy một ví dụ bằng số cho thấy Nam nói chưa đủ, rồi sửa lại câu của Nam.', 'Nam says, “Whenever d < R + r, the two circles cross.” Give an example with numbers to show that this is not enough, then correct what Nam said.'),
            points: [
              q('Chọn được R, r, d cụ thể với d < R + r mà hai đường tròn không cắt nhau', 'Gives actual R, r, d with d < R + r where the circles do not cross'),
              q('Nói rõ ví dụ đó là tiếp xúc trong (d = R − r) hay đựng nhau (d < R − r)', 'Says whether the example is internally tangent (d = R − r) or one containing the other (d < R − r)'),
              q('Sửa câu của Nam thành R − r < d < R + r', 'Corrects the claim to R − r < d < R + r')
            ],
            model: q('Lấy R = 10 cm, r = 2 cm, d = 3 cm. Ta có 3 < 12 nhưng 3 < 10 − 2 = 8, nên đường tròn lớn đựng đường tròn nhỏ, không có điểm chung nào. Nếu d = 8 cm thì hai đường tròn cũng chỉ tiếp xúc trong. Câu đúng là hai đường tròn cắt nhau khi R − r < d < R + r.',
              'Take R = 10 cm, r = 2 cm, d = 3 cm. Then 3 < 12, but 3 < 10 − 2 = 8, so the big circle contains the small one and they share no point. With d = 8 cm they are only internally tangent. The correct claim: the circles cross when R − r < d < R + r.'),
            explain: q('Điều kiện d < R + r chỉ loại được hai trường hợp ngoài nhau và tiếp xúc ngoài. Muốn chắc là cắt nhau, con so thêm với R − r.', 'The condition d < R + r only rules out circles that are apart or externally tangent. To be sure they cross, compare with R − r as well.')
          }
        ],
        mission: q('Con mở com-pa vẽ hai đường tròn bán kính 4 cm và 2,5 cm với hai tâm cách nhau 1 cm, rồi 5 cm, rồi 6,5 cm. Trước mỗi lần vẽ, con đoán số điểm chung, vẽ xong đếm lại.',
          'Use a compass to draw circles of radii 4 cm and 2.5 cm with centers 1 cm apart, then 5 cm, then 6.5 cm. Before each drawing, predict the number of common points; then count them.')
      },

      review: {
        cards: [
          { id: 'r-tc-cut', front: raw('Điều kiện để hai đường tròn (O; R) và (O′; r) cắt nhau (R ≥ r)?', 'Condition for circles (O; R) and (O′; r) to intersect (R ≥ r)?'), back: raw('R − r < d < R + r (có 2 điểm chung).', 'R − r < d < R + r (2 common points).'), figure: { svg: picCut, alt: q('Hai đường tròn cắt nhau tại A và B.', 'Two circles crossing at A and B.') } },
          { id: 'r-tc-ext', front: raw('Điều kiện để hai đường tròn tiếp xúc ngoài?', 'Condition for external tangency?'), back: raw('d = R + r (1 điểm chung nằm giữa hai tâm O và O′).', 'd = R + r (1 point between centers O and O′).'), figure: { svg: picExt, alt: q('Tiếp xúc ngoài.', 'External tangency.') } },
          { id: 'r-tc-int', front: raw('Điều kiện để hai đường tròn tiếp xúc trong?', 'Condition for internal tangency?'), back: raw('d = R − r > 0 (1 điểm chung thẳng hàng với O, O′).', 'd = R − r > 0 (1 point collinear with O, O′).'), figure: { svg: picInt, alt: q('Tiếp xúc trong.', 'Internal tangency.') } },
          { id: 'r-tc-disj', front: raw('Điều kiện ở ngoài nhau và đựng nhau (0 điểm chung)?', 'Conditions for outside and containing (0 common points)?'), back: raw('Ở ngoài nhau: d > R + r; Đựng nhau: d < R − r (đồng tâm khi d = 0, R ≠ r).', 'Outside: d > R + r; Containing: d < R − r (concentric when d = 0, R ≠ r).'), figure: { svg: picLine, alt: q('Trục số của d.', 'Number line of d.') } },
          { id: 'r-tc-collinear', front: raw('Tính chất tiếp điểm khi hai đường tròn tiếp xúc nhau?', 'Property of the tangency point of two tangent circles?'), back: raw('Tiếp điểm luôn thẳng hàng với hai tâm O và O′ (nằm trên đường nối tâm OO′).', 'The point of tangency is always collinear with centers O and O′.'), figure: { svg: picTouch, alt: q('Tiếp điểm thẳng hàng với hai tâm.', 'Contact point collinear with centers.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
