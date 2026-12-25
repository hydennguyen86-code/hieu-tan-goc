/* Lesson: m6-lines — Điểm, đường thẳng, tia, đoạn thẳng, trung điểm (Toán 6 KNTT · Chương VIII Bài 32–35). */
/* Nâng cấp v2: đối chiếu Chương trình GDPT 2018 môn Toán lớp 6 (điểm, đường thẳng, tia, đoạn thẳng, trung điểm). Hình tự vẽ bằng KL.svg. */
(function (root) {
  'use strict';
  var S = root.KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1d4ed8', GREEN = '#0f766e', AMBER = '#92400e';
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function line(x1, y1, x2, y2, color, w, more) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (color || BLUE) + '" stroke-width="' + (w || 3) + '"' + (more || '') + '/>'; }
  function dot(x, y, color, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="6" fill="' + (color || BLUE) + '"/>'; }
  var DASH = ' stroke-dasharray="6 4"';

  /* Hook: 20 units for 1 cm. AB = 120 (6 cm); MA = MB = 100 (5 cm). */
  var picHook = card(line(140, 128, 260, 128) + line(200, 48, 140, 128, GREEN, 2.5, DASH) + line(200, 48, 260, 128, GREEN, 2.5, DASH) +
    dot(140, 128) + dot(260, 128) + dot(200, 48, RED) + same(118, 136, 'A', BLUE) + same(282, 136, 'B', BLUE) + same(200, 34, 'M', RED) +
    same(126, 84, '5 cm', GREEN) + same(274, 84, '5 cm', GREEN) + same(200, 158, '6 cm', BLUE), 176);

  /* A straight line runs to both edges of the picture; a ray runs to one edge. No arrowheads. */
  var picOn = card(line(0, 78, 400, 78, AMBER, 4) + dot(130, 78, RED) + dot(262, 36, BLUE) + same(24, 62, 'd', AMBER) + same(130, 112, 'M ∈ d', RED) + same(282, 44, 'N ∉ d', BLUE, 'start'), 130);

  var fan = [20, 65, 110, 155].map(function (g) { var p = S.polar(100, 84, 68, g), q = S.polar(100, 84, 68, g + 180); return line(+p.x.toFixed(1), +p.y.toFixed(1), +q.x.toFixed(1), +q.y.toFixed(1), '#64748b', 2.5); }).join('');
  var picTwo = card(fan + dot(100, 84, RED) + same(56, 90, 'A', RED) +
    '<polygon class="ruler" points="226,117.6 372,38 384.5,60.8 238.5,140.4" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' + line(212, 125.3, 392, 27.1, BLUE, 3.5) + dot(240, 110, RED) + dot(350, 50, RED) +
    same(230, 92, 'A', RED) + same(336, 34, 'B', RED) + lab(100, 180, 'nhiều đường', 'many lines') + lab(300, 180, 'một đường', 'one line', BLUE), 216);

  var picCollinear = card(line(0, 62, 400, 62) + dot(70, 62, RED) + dot(180, 62, RED) + dot(310, 62, RED) + dot(240, 112, '#475569') + same(70, 42, 'A', RED) + same(180, 42, 'B', RED) + same(310, 42, 'C', RED) + same(264, 120, 'D', '#475569'), 140);

  var sleepers = [246, 282, 318, 354].map(function (x) { return '<rect x="' + x + '" y="34" width="14" height="96" fill="#d6b48a" stroke="#92400e" stroke-width="1.5"/>'; }).join('');
  var picPair = card(line(22, 34, 178, 132, RED, 3.5) + line(22, 132, 178, 34, BLUE, 3.5) + dot(100, 83, INK) + sleepers + line(228, 52, 400, 52, GREEN, 4) + line(228, 112, 400, 112, GREEN, 4) +
    same(210, 60, 'a', GREEN) + same(210, 120, 'b', GREEN) + lab(100, 170, 'Cắt nhau', 'They cross') + lab(312, 170, 'Song song', 'Parallel', GREEN), 206);

  var picRay = card('<rect x="16" y="66" width="60" height="28" rx="6" fill="#475569"/><polygon points="76,66 96,56 96,104 76,94" fill="#334155"/>' + line(104, 80, 400, 80, '#d97706', 4) + dot(104, 80, RED) +
    same(118, 116, 'O', RED) + same(374, 116, 'x', '#b45309') + lab(246, 34, 'tia Ox', 'ray Ox', '#b45309'), 134);

  var picOpposite = card(line(0, 66, 200, 66, RED, 4) + line(200, 66, 400, 66, BLUE, 4) + dot(200, 66, INK) + same(24, 48, 'x', RED) + same(200, 46, 'O') + same(376, 48, 'y', BLUE) + lab(96, 104, 'tia Ox', 'ray Ox', RED) + lab(304, 104, 'tia Oy', 'ray Oy', BLUE), 142);

  /* Ruler: 44 units for 1 cm, mark 0 at x = 40; AB = 7 cm. */
  var marks = '';
  for (var i = 0; i <= 7; i++) marks += line(40 + 44 * i, 86, 40 + 44 * i, 97, INK, 2) + same(40 + 44 * i, 120, String(i));
  var picSegment = card('<rect class="ruler" x="18" y="86" width="364" height="44" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' + marks + line(40, 58, 348, 58, BLUE, 5) + line(40, 64, 40, 84, '#64748b', 2, DASH) + line(348, 64, 348, 84, '#64748b', 2, DASH) + dot(40, 58) + dot(348, 58) +
    same(40, 40, 'A', BLUE) + same(348, 40, 'B', BLUE) + same(194, 40, '7 cm', BLUE), 146);

  /* 26 units for 1 cm: AB = 9 cm, BC = 4 cm. */
  var picSum = card(line(31, 64, 265, 64, BLUE, 5) + line(265, 64, 369, 64, '#c2410c', 5) + dot(31, 64) + dot(265, 64, RED) + dot(369, 64, '#c2410c') + same(31, 44, 'A', BLUE) + same(265, 44, 'B', RED) + same(369, 44, 'C', '#c2410c') +
    same(148, 98, '9 cm', BLUE) + same(317, 98, '4 cm', '#c2410c') + same(200, 138, '9 + 4 = 13 (cm)'), 156);

  /* A paper strip with its fold in the middle; one stroke on each equal half. */
  var picMidpoint = card('<rect x="60" y="54" width="280" height="44" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' + line(200, 54, 200, 98, '#d97706', 2, DASH) + line(60, 76, 340, 76, GREEN, 4) + line(130, 66, 130, 86, RED, 3) + line(270, 66, 270, 86, RED, 3) + dot(60, 76, GREEN) + dot(200, 76, RED) + dot(340, 76, GREEN) +
    same(36, 84, 'A', GREEN) + same(364, 84, 'B', GREEN) + same(200, 42, 'M', RED) + same(200, 130, 'MA = MB', RED), 148);

  var picC1 = card(line(0, 66, 400, 66, '#475569') + dot(100, 66) + dot(200, 66, RED) + dot(300, 66) + same(24, 48, 'x', '#475569') + same(376, 48, 'y', '#475569') + same(100, 46, 'A', BLUE) + same(200, 46, 'O', RED) + same(300, 46, 'B', BLUE), 90);
  var picP2 = card(line(0, 66, 400, 66, '#475569') + [[80, 'A'], [190, 'B'], [320, 'C']].map(function (p) { return dot(p[0], 66) + same(p[0], 46, p[1], BLUE); }).join(''), 90);
  var picP3 = card(line(0, 66, 400, 66, '#475569') + dot(140, 66) + dot(260, 66) + same(140, 46, 'A', BLUE) + same(260, 46, 'B', BLUE), 90);

  /* p4: 28 units for 1 cm. AC = 12 cm, AB = 4 cm, the arrow is 2 cm long. */
  var picP4 = card(line(32, 66, 368, 66, BLUE, 4) + dot(32, 66) + dot(144, 66, RED) + dot(368, 66) + S.arrow(144, 44, 200, 44, RED, 4) + same(172, 28, '2 cm', RED) + same(32, 98, 'A', BLUE) + same(88, 98, '4 cm', BLUE) + same(144, 98, 'B', RED) + same(368, 98, 'C', BLUE) +
    '<path d="M32,112 V128 M368,112 V128 M32,120 H368" fill="none" stroke="#475569" stroke-width="2.5"/>' + same(200, 150, '12 cm', '#475569'), 168);

  /* p5: a ruler broken on the left, 32 units for 1 cm; mark 3 at x = 52, mark 11.5 at x = 324. */
  var broken = '';
  for (i = 3; i <= 13; i++) broken += line(52 + 32 * (i - 3), 88, 52 + 32 * (i - 3), 101, INK, 2) + (i < 13 ? line(68 + 32 * (i - 3), 88, 68 + 32 * (i - 3), 95, INK, 1.5) : '') + (i % 2 ? same(52 + 32 * (i - 3), 123, String(i)) : '');
  var picP5 = card('<polygon class="ruler" points="24,88 394,88 394,134 26,134 36,122 24,111 34,99" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' + broken + line(52, 60, 324, 60, BLUE, 5) + line(52, 66, 52, 86, '#64748b', 2, DASH) + line(324, 66, 324, 86, '#64748b', 2, DASH) + dot(52, 60) + dot(324, 60) + same(52, 42, 'A', BLUE) + same(324, 42, 'B', BLUE), 150);

  /* p6: number line, 36 units for 1, zero at x = 200 (not written). */
  var ticks = '';
  for (i = -5; i <= 5; i++) ticks += line(200 + 36 * i, 58, 200 + 36 * i, 74, INK, 2);
  var picConnect = card(S.arrow(6, 66, 394, 66, INK, 3) + ticks + dot(56, 66, RED) + dot(344, 66) + same(56, 44, 'A', RED) + same(344, 44, 'B', BLUE) + same(56, 104, '−4', RED) + same(344, 104, '4', BLUE), 122);

  /* a1: the pitch from above; peg C is off the line through A and B. */
  var picPegs = card('<rect x="14" y="14" width="372" height="142" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><path d="M50,104 L210,72 L350,104" fill="none" stroke="#a16207" stroke-width="3.5"/>' + dot(50, 104, RED) + dot(210, 72, RED) + dot(350, 104, RED) + same(50, 138, 'A', RED) + same(210, 54, 'C', RED) + same(350, 138, 'B', RED), 170);

  /* a2: 90 units for 1 m; the plank runs from x = 38 to x = 362, the seats are 0.4 m from the ends. */
  function kid(x, c) { return '<circle class="seat" cx="' + x + '" cy="26" r="12" fill="#fcd9b6" stroke="#92400e" stroke-width="2"/><rect x="' + (x - 10) + '" y="39" width="20" height="26" rx="6" fill="' + c + '"/>'; }
  var picSeesaw = card(kid(74, '#2563eb') + kid(326, '#dc2626') + '<rect class="plank" x="38" y="66" width="324" height="9" fill="#b45309"/><polygon points="200,76 186,102 214,102" fill="#475569"/>' +
    '<path d="M38,112 V128 M74,112 V128 M326,112 V128 M362,112 V128 M38,120 H362" fill="none" stroke="#475569" stroke-width="2.5"/>' + lab(50, 154, '0,4 m', '0.4 m') + lab(200, 154, '2,8 m', '2.8 m') + lab(350, 154, '0,4 m', '0.4 m'), 194);

  var picSummary = card(line(12, 34, 100, 34) + dot(36, 34, RED) + dot(78, 34, RED) + lab(116, 40, 'Hai điểm, một đường', 'Two points, one line', BLUE, 'start') +
    line(12, 100, 56, 100, RED, 4) + line(56, 100, 100, 100, BLUE, 4) + dot(56, 100, INK) + lab(116, 106, 'Hai tia đối nhau', 'Opposite rays', INK, 'start') +
    line(16, 166, 72, 166, BLUE, 5) + line(72, 166, 98, 166, '#c2410c', 5) + dot(16, 166) + dot(72, 166, RED) + dot(98, 166, '#c2410c') + same(116, 174, 'AB + BC = AC', INK, 'start') +
    line(16, 220, 98, 220, GREEN, 4) + dot(16, 220, GREEN) + dot(57, 220, RED) + dot(98, 220, GREEN) + same(116, 228, 'MA = MB', GREEN, 'start'), 250);

  root.KL.registerLesson({
    id: 'm6-lines',
    version: 2,
    minutes: 35,
    summary: { vi: 'Điểm M cách đều hai đầu A và B. Như thế đã đủ để M là trung điểm của AB chưa? Con kéo điểm, đo và đoán để tìm ra.', en: 'Point M is equally far from A and B. Is that enough to make M the midpoint of AB? Move the point, measure and predict to find out.' },
    terms: [
      { vi: 'ba điểm thẳng hàng', en: 'collinear points' },
      { vi: 'hai tia đối nhau', en: 'opposite rays' },
      { vi: 'đoạn thẳng', en: 'line segment' },
      { vi: 'trung điểm của đoạn thẳng', en: 'midpoint of a segment' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Trung điểm của đoạn thẳng', en: 'The midpoint of a segment' }, url: 'https://www.youtube.com/watch?v=FtVG_MJofKM' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Điểm nằm giữa hai điểm. Tia', en: 'Points between two points. Rays' }, url: 'https://www.youtube.com/watch?v=t86tXtdnmhc' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đoạn thẳng, độ dài', en: 'Segments and length' }, url: 'https://www.youtube.com/watch?v=ajwHBKCkj08' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Points lines rays and line segments geometry', en: 'Points lines rays and line segments geometry' },
        url: 'https://www.youtube.com/results?search_query=points+lines+rays+line+segments+geometry+middle+school'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Midpoint of a line segment explained', en: 'Midpoint of a line segment explained' },
        url: 'https://www.youtube.com/results?search_query=midpoint+of+a+line+segment+explained'
      }
    ],
    steps: {
      hook: {
        scenario: { vi: 'An chọn điểm M ở phía trên đoạn thẳng AB dài 6 cm, sao cho MA = 5 cm và MB = 5 cm. An bảo: “M là trung điểm của AB.”', en: 'An picks point M above segment AB, which is 6 cm long, so that MA = 5 cm and MB = 5 cm. An says, “M is the midpoint of AB.”' },
        prompt: { vi: 'Theo con, M đã là trung điểm của AB chưa?', en: 'Do you think M is the midpoint of AB?' },
        figure: { svg: picHook, alt: { vi: 'Đoạn thẳng AB dài 6 cm, điểm M ở phía trên, cách A và cách B đều 5 cm.', en: 'Segment AB is 6 cm long; point M is above it, 5 cm from A and 5 cm from B.' } },
        options: [
          { text: { vi: 'Rồi, MA và MB dài bằng nhau', en: 'Yes, MA and MB are equally long' } },
          { text: { vi: 'Chưa, M không ở trên đoạn AB', en: 'No, M is not on segment AB' } },
          { text: { vi: 'Chưa, MA và MB phải là 6 cm', en: 'No, MA and MB must be 6 cm' } }
        ],
        answer: 1,
        reveal: { vi: 'M chưa phải trung điểm. M cách đều hai đầu nhưng nằm ngoài đoạn AB. Trung điểm phải nằm trên đoạn AB, ở đây là chỗ cách mỗi đầu 3 cm.', en: 'M is not the midpoint. It is equally far from both ends, but it is not on segment AB. The midpoint must be on the segment, here 3 cm from each end.' }
      },

      explore: {
        intro: { vi: 'Con kéo M để xem hai sợi dây MA, MB dài ngắn thế nào. Sau đó con chỉ được biết ba độ dài và phải đoán M nằm ở đâu.', en: 'Move M to see how the strings MA and MB change. After that you only get three lengths and must work out where M is.' },
        widget: 'm6-lines/midpoint-lab',
        tasks: [
          { id: 'on-segment', text: { vi: 'Trò “Đoán chỗ của M”: đoán đúng 2 lượt M ở trên đoạn AB mà lệch về một đầu. Giữa hai lượt đó không đoán sai.', en: 'Game “Where is M?”: find 2 cases with M on segment AB but nearer one end, with no wrong guess in between.' }, auto: true },
          { id: 'find-midpoint', text: { vi: 'Đoán đúng 2 lượt M là trung điểm của AB. Giữa hai lượt đó không đoán sai.', en: 'Find 2 cases with M at the midpoint of AB, with no wrong guess in between.' }, auto: true },
          { id: 'off-line', text: { vi: 'Đoán đúng 2 lượt M ở ngoài đoạn AB mà MA = MB. Giữa hai lượt đó không đoán sai.', en: 'Find 2 cases with M off segment AB although MA = MB, with no wrong guess in between.' }, auto: true }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: { vi: 'Hạt M xâu trên sợi dây d: M thuộc d, viết M ∈ d. Hạt N không thuộc d, viết N ∉ d.', en: 'Bead M is on string d: M lies on d, written M ∈ d. Bead N is not on d, written N ∉ d.' },
                svg: picOn, alt: { vi: 'Đường thẳng d kéo dài hai phía, điểm M nằm trên d, điểm N nằm ngoài d.', en: 'Line d runs on both ways; point M is on d, point N is off d.' } },
              { text: { vi: 'Qua một điểm A, con kẻ được rất nhiều đường thẳng. Qua hai điểm A và B, con chỉ kẻ được một.', en: 'Through one point A you can draw very many lines. Through two points A and B you can draw only one.' },
                svg: picTwo, alt: { vi: 'Bên trái bốn đường thẳng cùng đi qua điểm A, bên phải một đường thẳng kẻ theo thước qua A và B.', en: 'On the left, four lines pass through point A; on the right, one line drawn along a ruler through A and B.' } },
              { text: { vi: 'Ba điểm A, B, C cùng nằm trên một đường thẳng: chúng thẳng hàng. Điểm D không thẳng hàng với A và B.', en: 'Points A, B, C lie on one line: they are collinear. Point D is not collinear with A and B.' },
                svg: picCollinear, alt: { vi: 'Ba điểm A, B, C nằm trên một đường thẳng, điểm D nằm ngoài đường đó.', en: 'Points A, B, C on one line and point D off that line.' } },
              { text: { vi: 'Trên một tờ giấy, hai đường thẳng khác nhau hoặc cắt nhau tại một điểm, hoặc song song, viết a // b.', en: 'On one sheet of paper, two different lines either cross at one point or are parallel, written a // b.' },
                svg: picPair, alt: { vi: 'Bên trái hai đường thẳng cắt nhau, bên phải hai thanh ray a và b song song.', en: 'On the left two lines cross; on the right rails a and b are parallel.' } },
              { text: { vi: 'Tia Ox như vệt đèn pin: bắt đầu ở gốc O rồi kéo dài mãi về phía x. Tên tia viết gốc trước.', en: 'Ray Ox is like a torch beam: it starts at its origin O and goes on forever towards x. Write the origin first.' },
                svg: picRay, alt: { vi: 'Đèn pin đặt ở O, vệt sáng đi thẳng về phía x đến hết hình.', en: 'A torch at O; its beam goes straight towards x to the edge of the picture.' } },
              { text: { vi: 'Hai tia Ox và Oy có chung gốc O và ghép lại thành một đường thẳng: đó là hai tia đối nhau.', en: 'Rays Ox and Oy share the origin O and together make one line: they are opposite rays.' },
                svg: picOpposite, alt: { vi: 'Điểm O nằm trên đường thẳng xy, chia nó thành tia Ox màu đỏ và tia Oy màu xanh.', en: 'Point O on line xy splits it into a red ray Ox and a blue ray Oy.' } }
            ]
          },
          { type: 'callout', kind: 'warning', text: { vi: 'Hai đường thẳng không gặp nhau trong hình vẽ thì chưa chắc song song. Đường thẳng kéo dài mãi về hai phía, có thể chúng gặp nhau ở ngoài tờ giấy.', en: 'Two lines that do not meet in a drawing are not always parallel. Lines go on forever both ways, so they may meet beyond the paper.' } },
          {
            type: 'check',
            question:
              {
                id: 'm6li-c1', type: 'mcq', kind: 'explain',
                figure: { svg: picC1, alt: { vi: 'Đường thẳng xy có ba điểm theo thứ tự A, O, B.', en: 'Line xy with three points in the order A, O, B.' } },
                prompt: { vi: 'Điểm O nằm giữa hai điểm A và B trên đường thẳng xy. Cặp tia nào là hai tia đối nhau?', en: 'Point O lies between points A and B on line xy. Which pair of rays are opposite rays?' },
                explain: { vi: 'Chữ đứng trước là gốc. Tia OA và tia OB cùng bắt đầu ở O, một tia đi về phía x, một tia đi về phía y.', en: 'The first letter is the origin. Rays OA and OB both start at O; one goes towards x, the other towards y.' },
                options: [
                  { text: { vi: 'Tia OA và tia OB', en: 'Ray OA and ray OB' }, correct: true,
                feedback: { vi: 'Đúng. Con đã nhìn chữ đứng trước trong tên tia.', en: 'Right. You looked at the first letter of each name.' } },
                  { text: { vi: 'Tia AO và tia BO', en: 'Ray AO and ray BO' },
                feedback: { vi: 'Con đặt đầu bút vào gốc của từng tia. Có phải cùng một chỗ không?', en: 'Put your pencil on the origin of each ray. Is it the same place?' } },
                  { text: { vi: 'Tia AB và tia AO', en: 'Ray AB and ray AO' },
                feedback: { vi: 'Con vạch hai tia này từ A. Chúng đi về mấy phía?', en: 'Trace these two rays from A. Do they go two ways?' } }
                ]
              }
          },
          {
            type: 'chain',
            items: [
              { text: { vi: 'Đoạn thẳng AB dừng ở hai đầu mút A và B, nên con đo được độ dài của nó.', en: 'Segment AB stops at its two endpoints A and B, so you can measure its length.' },
                svg: picSegment, alt: { vi: 'Đoạn thẳng AB đặt dọc thước, đầu A ở vạch 0, đầu B ở vạch 7.', en: 'Segment AB along a ruler, A at mark 0 and B at mark 7.' } },
              { text: { vi: 'Điểm B nằm giữa A và C thì hai đoạn nhỏ ghép lại vừa đúng đoạn lớn: AB + BC = AC.', en: 'When B is between A and C, the two small segments make up the big one: AB + BC = AC.' },
                svg: picSum, alt: { vi: 'Đoạn AB 9 cm nối tiếp đoạn BC 4 cm thành đoạn AC.', en: 'Segment AB of 9 cm followed by BC of 4 cm makes AC.' } },
              { text: { vi: 'Gấp đôi băng giấy, nếp gấp M là trung điểm của AB: M nằm giữa A, B và cách đều A, B.', en: 'Fold a strip in half: the crease M is the midpoint of AB. It lies between A and B, equally far from both.' },
                svg: picMidpoint, alt: { vi: 'Băng giấy có nếp gấp M ở giữa, hai nửa MA và MB có cùng dấu gạch.', en: 'A paper strip with crease M in the middle; the halves MA and MB carry the same mark.' } }
            ]
          }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: { vi: 'Bốn hình nhỏ: đường thẳng qua hai điểm, hai tia đối nhau, cộng độ dài hai đoạn, trung điểm.', en: 'Four small pictures: a line through two points, opposite rays, adding two lengths, a midpoint.' } },
        keyPoints: [
          { text: { vi: 'Qua hai điểm khác nhau chỉ có một đường thẳng.', en: 'Only one line passes through two different points.' },
            svg: picTwo, alt: { vi: 'Đường thẳng qua hai điểm', en: 'A line through two points' } },
          { text: { vi: 'Hai đường thẳng song song thì không có điểm chung.', en: 'Parallel lines have no point in common.' },
            svg: picPair, alt: { vi: 'Hai đường cắt nhau và hai đường song song', en: 'Two crossing lines and two parallel lines' } },
          { text: { vi: 'Hai tia đối nhau: chung gốc và ghép thành một đường thẳng.', en: 'Opposite rays: one origin, and together they make a line.' },
            svg: picOpposite, alt: { vi: 'Hai tia đối nhau', en: 'Opposite rays' } },
          { text: { vi: 'Khi B nằm giữa A và C thì AB + BC = AC.', en: 'When B is between A and C, AB + BC = AC.' },
            svg: picSum, alt: { vi: 'Cộng độ dài hai đoạn', en: 'Adding two lengths' } },
          { text: { vi: 'Trung điểm nằm giữa hai đầu mút và cách đều hai đầu mút.', en: 'A midpoint lies between the endpoints, equally far from both.' },
            svg: picMidpoint, alt: { vi: 'Trung điểm của đoạn thẳng', en: 'The midpoint of a segment' } }
        ],
        links: [
          { lesson: 'm6-integers', note: { vi: 'Trục số là một đường thẳng. Điểm gốc O chia nó thành hai tia đối nhau: phía số dương và phía số âm.', en: 'The number line is a straight line. Its origin O splits it into two opposite rays: the positive side and the negative side.' } }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6li-p1', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Sợi dây AB dài 10 cm có một nút thắt N. Đoạn AN dài gấp ba lần đoạn NB. Đoạn NB dài bao nhiêu?', en: 'A string AB is 10 cm long and has a knot N. Part AN is three times as long as part NB. How long is NB?' },
            explain: { vi: 'N nằm giữa A và B nên AN + NB = AB. AN bằng 3 đoạn như NB, vậy cả dây bằng 4 đoạn như thế: NB = 10 : 4 = 2,5 cm.', en: 'N is between A and B, so AN + NB = AB. AN is 3 parts like NB, so the string is 4 such parts: NB = 10 : 4 = 2.5 cm.' },
            options: [
              { text: { vi: '5 cm', en: '5 cm' },
                feedback: { vi: 'Nếu NB dài như thế thì AN dài bao nhiêu? Có gấp ba lần không?', en: 'If NB were that long, how long would AN be? Is it three times as long?' } },
              { text: { vi: '2,5 cm', en: '2.5 cm' }, correct: true,
                feedback: { vi: 'Đúng. Nút thắt không phải trung điểm của sợi dây.', en: 'Right. The knot is not the midpoint of the string.' } },
              { text: { vi: '7,5 cm', en: '7.5 cm' },
                feedback: { vi: 'Con đọc lại đề: NB là đoạn dài hay đoạn ngắn?', en: 'Read the question again: is NB the long part or the short part?' } }
            ]
          },
          {
            id: 'm6li-p2', type: 'mcq', kind: 'find-error',
            figure: { svg: picP2, alt: { vi: 'Đường thẳng có ba điểm theo thứ tự A, B, C.', en: 'A line with three points in the order A, B, C.' } },
            prompt: { vi: 'Ba điểm A, B, C thẳng hàng theo thứ tự đó. Hùng nói: “Tia AB và tia BC là hai tia đối nhau.” Sửa tên một tia thế nào để câu của Hùng đúng?', en: 'Points A, B, C are collinear in that order. Hung says, “Rays AB and BC are opposite rays.” How can you change one ray to make this true?' },
            explain: { vi: 'Tia AB có gốc A, tia BC có gốc B nên câu của Hùng sai. Đổi thành tia BA thì cả hai tia cùng có gốc B và đi về hai phía.', en: 'Ray AB starts at A and ray BC starts at B, so Hung is wrong. With ray BA, both rays start at B and go opposite ways.' },
            options: [
              { text: { vi: 'Đổi tia AB thành tia BA', en: 'Change ray AB to ray BA' }, correct: true,
                feedback: { vi: 'Đúng. Đổi thứ tự hai chữ là đổi gốc của tia.', en: 'Right. Swapping the letters changes the origin.' } },
              { text: { vi: 'Đổi tia BC thành tia AC', en: 'Change ray BC to ray AC' },
                feedback: { vi: 'Bây giờ hai tia cùng bắt đầu ở A. Chúng có đi ngược nhau không?', en: 'Now both rays start at A. Do they go opposite ways?' } },
              { text: { vi: 'Đổi tia BC thành tia CB', en: 'Change ray BC to ray CB' },
                feedback: { vi: 'Con chỉ tay vào gốc của tia AB rồi gốc của tia CB xem sao.', en: 'Point to the origin of ray AB, then to the origin of ray CB.' } }
            ]
          },
          {
            id: 'm6li-p3', type: 'mcq', kind: 'explain',
            figure: { svg: picP3, alt: { vi: 'Đường thẳng đi qua hai điểm A và B.', en: 'A line through points A and B.' } },
            prompt: { vi: 'Điểm C thuộc tia AB nhưng không thuộc đoạn thẳng AB. Điểm C nằm ở phần nào của đường thẳng AB?', en: 'Point C is on ray AB but not on segment AB. Which part of line AB is C on?' },
            explain: { vi: 'Đường thẳng AB kéo dài mãi về hai phía. Tia AB đi từ A qua B rồi đi tiếp mãi. Đoạn thẳng AB dừng lại ở B. Vậy C ở phần quá B.', en: 'Line AB goes on forever both ways. Ray AB goes from A through B and on forever. Segment AB stops at B. So C is past B.' },
            options: [
              { text: { vi: 'Phần kéo dài quá điểm B', en: 'The part past point B' }, correct: true,
                feedback: { vi: 'Đúng. Tia đi tiếp, còn đoạn thẳng thì dừng.', en: 'Right. The ray goes on, but the segment stops.' } },
              { text: { vi: 'Phần kéo dài quá điểm A', en: 'The part past point A' },
                feedback: { vi: 'Tia AB bắt đầu ở đâu và đi về phía nào?', en: 'Where does ray AB start, and which way does it go?' } },
              { text: { vi: 'Phần giữa hai điểm A và B', en: 'The part between A and B' },
                feedback: { vi: 'Đoạn thẳng AB gồm những điểm nào? Con đọc lại đề nhé.', en: 'Which points make up segment AB? Read the question again.' } }
            ]
          },
          {
            id: 'm6li-p4', type: 'mcq', kind: 'what-if',
            figure: { svg: picP4, alt: { vi: 'Đoạn AC 12 cm vẽ đúng tỉ lệ, B cách A 4 cm, mũi tên dài 2 cm chỉ từ B về phía C.', en: 'Segment AC of 12 cm to scale, B is 4 cm from A, an arrow 2 cm long points from B towards C.' } },
            prompt: { vi: 'Đoạn thẳng AC dài 12 cm, điểm B nằm giữa A và C, AB = 4 cm. Dịch B dọc theo AC về phía C thêm 2 cm thì điều gì xảy ra?', en: 'Segment AC is 12 cm long, B is between A and C, and AB = 4 cm. What happens if B moves 2 cm along AC towards C?' },
            explain: { vi: 'Lúc này AB = 4 + 2 = 6 cm và BC = 12 − 6 = 6 cm. B nằm giữa A, C và cách đều hai đầu.', en: 'Now AB = 4 + 2 = 6 cm and BC = 12 − 6 = 6 cm. B is between A and C, equally far from both.' },
            options: [
              { text: { vi: 'B thành trung điểm của AC', en: 'B is the midpoint of AC' }, correct: true,
                feedback: { vi: 'Đúng. Con đã tính lại cả hai đoạn.', en: 'Right. You worked out both parts again.' } },
              { text: { vi: 'Đoạn AC dài thêm 2 cm', en: 'AC gets 2 cm longer' },
                feedback: { vi: 'Hai đầu mút A và C có dịch chuyển không?', en: 'Do the endpoints A and C move?' } },
              { text: { vi: 'Đoạn AB ngắn đi 2 cm', en: 'AB gets 2 cm shorter' },
                feedback: { vi: 'Đi về phía C thì B xa A hơn hay gần A hơn?', en: 'Moving towards C, does B get farther from A or nearer?' } }
            ]
          },
          {
            id: 'm6li-p5', type: 'mcq', kind: 'compute',
            figure: { svg: picP5, alt: { vi: 'Thước gãy đầu trái, đầu A ở vạch 3, đầu B ở giữa vạch 11 và vạch 12.', en: 'A ruler broken on the left; A is at mark 3, B is halfway between marks 11 and 12.' } },
            prompt: { vi: 'Thước của Hoa bị gãy mất đoạn đầu. Hoa đặt điểm A ở vạch 3 cm, điểm B ở vạch 11,5 cm. Đoạn thẳng AB dài bao nhiêu?', en: 'The start of Hoa’s ruler has broken off. She puts A at the 3 cm mark and B at the 11.5 cm mark. How long is segment AB?' },
            explain: { vi: 'Vạch 3 đến vạch 11,5 cách nhau 11,5 − 3 = 8,5 cm. Thước gãy vẫn đo được nếu con nhớ vạch bắt đầu.', en: 'From mark 3 to mark 11.5 is 11.5 − 3 = 8.5 cm. A broken ruler still works if you remember the starting mark.' },
            options: [
              { text: { vi: '8,5 cm', en: '8.5 cm' }, correct: true,
                feedback: { vi: 'Đúng. Con đã để ý vạch bắt đầu.', en: 'Right. You noticed the starting mark.' } },
              { text: { vi: '11,5 cm', en: '11.5 cm' },
                feedback: { vi: 'Đo như thế thì điểm A phải ở vạch nào?', en: 'For that reading, where would A have to be?' } },
              { text: { vi: '14,5 cm', en: '14.5 cm' },
                feedback: { vi: 'Số này còn lớn hơn cả vạch cuối của AB. Có hợp lí không?', en: 'This is more than the last mark of AB. Does that make sense?' } }
            ]
          },
          {
            id: 'm6li-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: { vi: 'Trục số có vạch từng đơn vị, điểm A ở −4, điểm B ở 4.', en: 'A number line with a mark for each unit, A at −4 and B at 4.' } },
            prompt: { vi: 'Trên trục số, điểm A biểu diễn số −4 và điểm B biểu diễn số 4. Trung điểm của đoạn thẳng AB biểu diễn số nào?', en: 'On a number line, A stands for −4 and B stands for 4. Which number does the midpoint of segment AB stand for?' },
            explain: { vi: 'Đoạn AB dài 8 đơn vị, một nửa là 4 đơn vị. Từ A đếm sang phải 4 đơn vị thì đến gốc O, tức là số 0.', en: 'AB is 8 units long and half of it is 4 units. Counting 4 units right from A brings you to the origin O, the number 0.' },
            options: [
              { text: { vi: 'Số 0', en: 'The number 0' }, correct: true,
                feedback: { vi: 'Đúng. Con đã tìm vị trí, không chỉ tìm độ dài.', en: 'Right. You found the place, not only the length.' } },
              { text: { vi: 'Số 2', en: 'The number 2' },
                feedback: { vi: 'Con đếm số vạch từ chỗ này đến A rồi đến B. Hai bên có bằng nhau không?', en: 'Count the marks from here to A and to B. Are they equal?' } },
              { text: { vi: 'Số 4', en: 'The number 4' },
                feedback: { vi: 'Con xem trên trục số: điểm nào đang ở đó rồi?', en: 'Look at the number line: which point is already there?' } }
            ]
          }
        ]
      },

      apply: {
        intro: { vi: 'Con dùng đường thẳng, độ dài và trung điểm để kẻ sân bóng, làm bập bênh và tìm đường đến trường.', en: 'Use lines, lengths and midpoints to mark a pitch, build a seesaw and find the way to school.' },
        questions: [
          {
            id: 'm6li-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picPegs, alt: { vi: 'Sân cỏ nhìn từ trên xuống: dây đi từ cọc A, vòng qua cọc C rồi đến cọc B.', en: 'The pitch from above: the string goes from peg A round peg C to peg B.' } },
            prompt: { vi: 'Vạch biên sân bóng phải đi thẳng qua hai góc sân A và B. Bác thợ căng dây qua ba cọc A, C, B như hình nhìn từ trên xuống. Bác nên làm gì?', en: 'The touchline must run straight through corners A and B. The worker stretches a string round pegs A, C, B, seen from above. What should the worker do?' },
            explain: { vi: 'Hai cọc A và B đã cho đúng một đường thẳng. Ba điểm A, C, B không thẳng hàng nên cọc C kéo dây lệch đi.', en: 'Pegs A and B already fix exactly one line. Points A, C, B are not collinear, so peg C pulls the string off it.' },
            options: [
              { text: { vi: 'Nhổ cọc C, giữ cọc A và cọc B', en: 'Pull out C, keep pegs A and B' }, correct: true,
                feedback: { vi: 'Đúng. Thêm cọc ở sai chỗ chỉ làm dây lệch.', en: 'Right. An extra peg in the wrong place only bends the string.' } },
              { text: { vi: 'Nhổ cọc A, giữ cọc C và cọc B', en: 'Pull out A, keep pegs C and B' },
                feedback: { vi: 'Khi đó dây có còn đi qua cả hai góc sân không?', en: 'Would the string still pass through both corners?' } },
              { text: { vi: 'Giữ cả ba cọc, kéo dây căng hơn', en: 'Keep all three, pull the string tighter' },
                feedback: { vi: 'Dây căng hơn có rời khỏi cọc C được không?', en: 'Can a tighter string get away from peg C?' } }
            ]
          },
          {
            id: 'm6li-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picSeesaw, alt: { vi: 'Thanh bập bênh vẽ đúng tỉ lệ: mỗi bạn ngồi cách đầu thanh 0,4 m, hai bạn cách nhau 2,8 m.', en: 'A seesaw plank to scale: each child sits 0.4 m from an end, and they are 2.8 m apart.' } },
            prompt: { vi: 'Hai bạn nặng bằng nhau chơi bập bênh (giả sử). Mỗi bạn ngồi cách đầu thanh gỗ gần mình 0,4 m, hai bạn cách nhau 2,8 m. Trục đỡ ở trung điểm thanh gỗ. Trục cách mỗi đầu thanh bao nhiêu?', en: 'Suppose two equally heavy children ride a seesaw. Each sits 0.4 m from the nearer end, and they are 2.8 m apart. The pivot is at the midpoint of the plank. How far is it from each end?' },
            explain: { vi: 'Cả thanh gỗ dài 0,4 + 2,8 + 0,4 = 3,6 m. Trung điểm cách mỗi đầu 3,6 : 2 = 1,8 m.', en: 'The whole plank is 0.4 + 2.8 + 0.4 = 3.6 m. The midpoint is 3.6 : 2 = 1.8 m from each end.' },
            options: [
              { text: { vi: '1,8 m', en: '1.8 m' }, correct: true,
                feedback: { vi: 'Đúng. Con đã tính cả hai đoạn ở hai đầu thanh.', en: 'Right. You counted both end pieces.' } },
              { text: { vi: '1,4 m', en: '1.4 m' },
                feedback: { vi: 'Đó là khoảng cách từ trục đến chỗ ngồi. Đề hỏi đến đâu?', en: 'That is from the pivot to a seat. Where does the question ask to?' } },
              { text: { vi: '3,6 m', en: '3.6 m' },
                feedback: { vi: 'Trục mà cách mỗi đầu như thế thì cả thanh dài bao nhiêu?', en: 'If the pivot were that far from each end, how long would the plank be?' } }
            ]
          },
          {
            id: 'm6li-a3', type: 'open', kind: 'real-world',
            prompt: { vi: 'Đường thẳng từ nhà Minh (A) đến trường (C) dài 1,2 km, dọc đường có hiệu sách (B). Giả sử Minh đi đều, AB và BC cùng hết 8 phút. B có là trung điểm của AC không, vì sao? AB dài bao nhiêu mét?', en: 'The straight road from Minh’s home (A) to school (C) is 1.2 km long, with a bookshop (B) on it. Suppose Minh walks steadily and AB and BC each take 8 minutes. Is B the midpoint of AC? Why? How many metres is AB?' },
            explain: { vi: 'B nằm giữa A và C. Minh đi đều mà hai đoạn hết thời gian như nhau nên AB = BC. Vậy B là trung điểm của AC. Đổi 1,2 km = 1 200 m, AB = 1 200 : 2 = 600 m.', en: 'B is between A and C. Minh walks steadily and both parts take the same time, so AB = BC. So B is the midpoint of AC. 1.2 km = 1,200 m, and AB = 1,200 : 2 = 600 m.' },
            model: { vi: 'Hiệu sách ở trên đường thẳng từ nhà đến trường nên B nằm giữa A và C. Minh đi đều, hai đoạn đều hết 8 phút nên AB = BC. B có đủ hai điều kiện nên là trung điểm của AC. Đổi 1,2 km = 1 200 m. AB = 1 200 : 2 = 600 m.', en: 'The bookshop is on the straight road from home to school, so B is between A and C. Minh walks steadily and each part takes 8 minutes, so AB = BC. B meets both conditions, so it is the midpoint of AC. 1.2 km = 1,200 m. AB = 1,200 : 2 = 600 m.' },
            points: [
              { vi: 'Nói được B nằm giữa A và C.', en: 'Say that B is between A and C.' },
              { vi: 'Giải thích vì sao AB = BC: đi đều và hết thời gian như nhau.', en: 'Explain why AB = BC: a steady walk and equal times.' },
              { vi: 'Đổi ki-lô-mét ra mét rồi tính AB.', en: 'Change kilometres to metres, then find AB.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          { id: 'm6li-r1', front: { vi: 'Có bao nhiêu đường thẳng đi qua hai điểm khác nhau A và B?', en: 'How many lines pass through two different points A and B?' },
            back: { vi: 'Chỉ có một đường thẳng.', en: 'Only one line.' } },
          { id: 'm6li-r2', front: { vi: 'Khi nào ba điểm A, B, C thẳng hàng?', en: 'When are three points A, B, C collinear?' },
            back: { vi: 'Khi cả ba điểm cùng nằm trên một đường thẳng.', en: 'When all three lie on one line.' } },
          { id: 'm6li-r3', front: { vi: 'Hai tia Ox và Oy đối nhau khi nào?', en: 'When are rays Ox and Oy opposite rays?' },
            back: { vi: 'Khi chúng chung gốc O và ghép lại thành đường thẳng xy.', en: 'When they share the origin O and together make line xy.' } },
          { id: 'm6li-r4', front: { vi: 'Điểm B nằm giữa A và C. Ba độ dài AB, BC, AC liên hệ thế nào?', en: 'B lies between A and C. How are the lengths AB, BC and AC related?' },
            back: { vi: 'AB + BC = AC.', en: 'AB + BC = AC.' } },
          { id: 'm6li-r5', front: { vi: 'Muốn M là trung điểm của đoạn thẳng AB thì cần hai điều kiện nào?', en: 'Which two conditions make M the midpoint of segment AB?' },
            back: { vi: 'M nằm giữa A và B. M cách đều A và B: MA = MB = AB : 2.', en: 'M lies between A and B. M is equally far from A and B: MA = MB = AB : 2.' } },
          { id: 'm6li-r6', front: { vi: 'Hai đường thẳng song song có mấy điểm chung? Viết kí hiệu thế nào?', en: 'How many points do two parallel lines share? How do you write it?' },
            back: { vi: 'Không có điểm chung nào. Viết a // b.', en: 'None. Write a // b.' } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
