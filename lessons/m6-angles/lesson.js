/* Lesson: m6-angles — Góc và số đo góc (Toán 6 KNTT · Chương VIII Bài 36–37). */
/* Nâng cấp v2: đối chiếu Chương trình GDPT 2018 môn Toán lớp 6 (góc, điểm trong của góc, số đo góc, các góc đặc biệt). Hình tự vẽ bằng KL.svg.
 * Góc dựng thang khoảng 75° (quy tắc 1 : 4): https://www.hse.gov.uk/work-at-height/ladders/types-of-ladder.htm, truy cập 2026-12-25. */
(function (root) {
  'use strict';
  var S = root.KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1d4ed8', GREEN = '#0f766e', AMBER = '#92400e', GREY = '#475569';
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function n(v) { return +v.toFixed(1); }
  function pt(cx, cy, r, deg) { var p = S.polar(cx, cy, r, deg); return { x: n(p.x), y: n(p.y) }; }
  function line(x1, y1, x2, y2, color, w, more) { return '<line' + (more || '') + ' x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (color || BLUE) + '" stroke-width="' + (w || 3) + '"/>'; }
  function dot(x, y, color) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="' + (color || BLUE) + '"/>'; }
  function side(x, y, r, deg, color, w) { var p = pt(x, y, r, deg); return line(x, y, p.x, p.y, color, w, ' class="side"'); }
  /** A side of an angle is a ray: drawn from (x, y) to the edge of the box [left, top, right, bottom]. */
  function ray(x, y, deg, box, color, w) {
    var c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180), k = [];
    if (c > 1e-9) k.push((box[2] - x) / c); if (c < -1e-9) k.push((box[0] - x) / c);
    if (s > 1e-9) k.push((y - box[1]) / s); if (s < -1e-9) k.push((y - box[3]) / s);
    return side(x, y, Math.min.apply(null, k), deg, color, w);
  }
  function arc(x, y, r, a0, a1, color) { return '<path d="' + S.arcPath(x, y, r, a0, a1) + '" fill="none" stroke="' + (color || RED) + '" stroke-width="3"/>'; }
  function square(x, y, color) { return '<path d="M' + (x + 18) + ',' + y + ' V' + (y - 18) + ' H' + x + '" fill="none" stroke="' + (color || RED) + '" stroke-width="3"/>'; }

  /* Hook: both angles are 45°; the sides are 58 and 116 units long. */
  var picHook = card(side(48, 128, 58, 0) + side(48, 128, 58, 45) + arc(48, 128, 26, 0, 45) + dot(48, 128) + same(48, 160, 'A', BLUE) + same(126, 112, '45°', RED) +
    side(214, 128, 116, 0, GREEN) + side(214, 128, 116, 45, GREEN) + arc(214, 128, 26, 0, 45) + dot(214, 128, GREEN) + same(214, 160, 'B', GREEN) + same(276, 112, '?', RED), 176);

  var B1 = [0, 0, 400, 172];
  var picParts = card(ray(96, 126, 0, B1) + ray(96, 126, 55, B1) + arc(96, 126, 34, 0, 55) + dot(96, 126, RED) + same(96, 158, 'O', RED) + same(376, 112, 'x', BLUE) + same(148, 26, 'y', BLUE) +
    lab(44, 104, 'đỉnh', 'vertex', RED) + lab(262, 82, 'cạnh Ox', 'side Ox', BLUE) + lab(76, 34, 'cạnh Oy', 'side Oy', BLUE), 172);

  var picInside = card('<polygon points="70,130 ' + n(70 + 130 / Math.tan(48 * Math.PI / 180)) + ',0 400,0 400,130" fill="#dcfce7"/>' + ray(70, 130, 0, [0, 0, 400, 172]) + ray(70, 130, 48, [0, 0, 400, 172]) + dot(70, 130) +
    dot(250, 72, GREEN) + dot(230, 130, RED) + dot(76, 48, GREY) + same(274, 80, 'M', GREEN) + same(230, 160, 'K', RED) + same(52, 56, 'N', GREY) + same(70, 162, 'O', BLUE) + same(376, 118, 'x', BLUE) + same(146, 24, 'y', BLUE), 174);

  /** Protractor with centre (200, 180): one mark for each 5°, two rings of numbers; the inner ring starts at the right, the outer ring at the left. */
  var CX = 200, CY = 180;
  function protractor() {
    var out = '<path class="protractor" d="M32,180 A168,168 0 0 1 368,180" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><rect x="32" y="180" width="336" height="8" fill="#fde68a"/>';
    for (var a = 0; a <= 180; a += 5) { var p = pt(CX, CY, a % 10 ? 165 : a % 30 ? 162 : 160, a), q = pt(CX, CY, 168, a); out += line(p.x, p.y, q.x, q.y, '#b45309', a % 30 ? 1.2 : 2.4, ' class="tick"'); }
    for (a = 0; a <= 180; a += 30) {
      var flat = a % 180 === 0, i = S.polar(CX, CY, flat ? 82 : 92, a), o = S.polar(CX, CY, flat ? 124 : 135, a), up = flat ? -9 : 8;
      out += '<g class="inner">' + same(n(i.x), n(i.y + up), String(a), AMBER) + '</g><g class="outer">' + same(n(o.x), n(o.y + up), String(180 - a), GREY) + '</g>';
    }
    return out;
  }
  var B2 = [0, 0, 400, 228];
  var picPlace = card(protractor() + ray(CX, CY, 0, B2) + ray(CX, CY, 45, B2, GREY, 2) + dot(CX, CY, RED) + same(CX, 214, 'O', RED) + same(384, 168, 'x', BLUE), 228);
  var picRead = card(protractor() + ray(CX, CY, 0, B2) + ray(CX, CY, 45, B2, RED, 4) + arc(CX, CY, 34, 0, 45) + dot(CX, CY) + same(CX, 214, 'O', BLUE) + same(384, 168, 'x', BLUE) + same(384, 32, 'y', RED) + same(290, 216, '45°', RED), 228);

  function panel(x, inner, vi, en, color) { return '<rect x="' + x + '" y="12" width="182" height="120" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' + inner + lab(x + 91, 164, vi, en, color); }
  function box(x) { return [x, 12, x + 182, 132]; }
  var picRight = card(panel(12, '<polygon class="setsquare" points="50,112 50,42 160,112" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' + ray(50, 112, 0, box(12)) + ray(50, 112, 90, box(12)) + square(50, 112) + dot(50, 112), 'vuông 90°', 'right 90°', RED) +
    panel(206, ray(236, 112, 0, box(206), GREEN) + ray(236, 112, 40, box(206), GREEN) + arc(236, 112, 34, 0, 40) + dot(236, 112, GREEN), 'nhọn', 'acute', GREEN), 202);
  var picObtuse = card(panel(12, ray(120, 108, 0, box(12), '#c2410c') + ray(120, 108, 145, box(12), '#c2410c') + arc(120, 108, 28, 0, 145) + dot(120, 108, '#c2410c'), 'tù', 'obtuse', '#c2410c') +
    panel(206, ray(297, 96, 0, box(206)) + ray(297, 96, 180, box(206)) + arc(297, 96, 28, 0, 180) + dot(297, 96), 'bẹt 180°', 'straight 180°'), 202);

  function fan(x, y, r, a0, a1, count, fill) {
    var out = '<path d="' + S.arcPath(x, y, r, a0, a1).replace('M', 'M' + x + ',' + y + ' L') + ' Z" fill="' + fill + '" stroke="' + AMBER + '" stroke-width="2"/>';
    for (var i = 0; i < count; i++) out += side(x, y, r, a0 + (a1 - a0) * i / (count - 1), AMBER, i && i < count - 1 ? 2 : 4.5);
    return out + dot(x, y, INK);
  }
  var picCompare = card(fan(46, 130, 110, 20, 60, 4, '#fecaca') + fan(280, 130, 82, 32.5, 147.5, 7, '#bfdbfe') + same(176, 126, '40°', RED) + same(280, 34, '115°', BLUE), 156);

  var picP1 = card(fan(200, 172, 122, 30, 150, 7, '#fde68a') + arc(200, 172, 134, 70, 90) + same(224, 26, '20°', RED), 192);
  var picP2 = card(protractor() + ray(CX, CY, 180, B2) + ray(CX, CY, 45, B2, RED, 4) + dot(CX, CY) + same(CX, 214, 'O', BLUE) + same(16, 168, 'x', BLUE) + same(384, 32, 'y', RED), 228);
  var picP3 = card(side(50, 132, 130, 0) + side(50, 132, 130, 50) + dot(50, 132) + dot(300, 62, GREEN) + dot(116, 132, RED) + same(50, 162, 'O', BLUE) + same(300, 44, 'P', GREEN) + same(116, 162, 'Q', RED) + same(196, 140, 'x', BLUE) + same(146, 26, 'y', BLUE), 178);
  var picP4 = card(side(150, 140, 118, 0, GREY, 7) + side(150, 140, 118, 55, GREY, 7) + arc(150, 140, 46, 0, 55) + dot(150, 140, INK) + same(226, 112, '55°', RED), 162);
  var picP6 = card(ray(200, 118, 0, [0, 0, 400, 158], GREY) + ray(200, 118, 180, [0, 0, 400, 158], GREY) + ray(200, 118, 120, [0, 0, 400, 158], RED, 5) + arc(200, 118, 32, 120, 180) + dot(200, 118, INK) +
    same(24, 104, 'x', GREY) + same(376, 104, 'y', GREY) + same(116, 24, 'z', RED) + same(200, 148, 'O') + same(136, 98, '60°', RED), 162);

  /* a1: each ladder is 120 units long; its angle with the ground is 75°, 50° or 88°. */
  function ladder(x, deg, name) {
    var top = pt(x, 146, 120, deg), out = line(x, 146, top.x, top.y, AMBER, 7, ' class="ladder"'), i, p;
    for (i = 1; i < 8; i++) { p = S.polar(x, 146, 15 * i, deg); out += '<circle cx="' + n(p.x) + '" cy="' + n(p.y) + '" r="2" fill="#fde68a"/>'; }
    return '<rect x="' + n(top.x + 0.5) + '" y="16" width="10" height="130" fill="#94a3b8"/>' + out + same(n((x + top.x) / 2), 180, name);
  }
  var picLadder = card(line(8, 147.5, 392, 147.5, '#4d7c0f', 4) + ladder(48, 75, 'A') + ladder(160, 50, 'B') + ladder(330, 88, 'C'), 194);

  var B3 = [0, 0, 400, 176];
  var picRoads = card(ray(150, 146, 0, B3, GREY, 7) + ray(150, 146, 40, B3, GREY, 7) + ray(150, 146, 105, B3, GREY, 7) + arc(150, 146, 58, 0, 40) + arc(150, 146, 44, 40, 105, BLUE) + dot(150, 146, RED) +
    same(240, 128, '40°', RED) + same(182, 84, '65°', BLUE) + same(122, 156, 'O', RED) + same(374, 128, 'a', GREY) + same(314, 46, 'b', GREY) + same(94, 28, 'c', GREY), 176);

  function small(x, y, deg, vi, en, color) { return side(x, y, 62, 0, color, 4) + side(x, y, 62, deg, color, 4) + dot(x, y, INK) + (deg === 90 ? square(x, y) : arc(x, y, 22, 0, deg)) + lab(deg > 120 ? x : x + 30, y + 34, vi, en, color); }
  var picSummary = card(small(68, 78, 40, 'nhọn', 'acute', GREEN) + small(262, 78, 90, 'vuông', 'right', RED) + small(100, 200, 145, 'tù', 'obtuse', '#c2410c') + small(294, 200, 180, 'bẹt', 'straight', BLUE), 274);

  root.KL.registerLesson({
    id: 'm6-angles',
    version: 2,
    minutes: 30,
    summary: { vi: 'Kéo dài hai cạnh thì góc có lớn hơn không? Con xoay tia, tập nhìn góc bằng mắt rồi đo lại bằng thước.', en: 'Does an angle get bigger when its sides get longer? Turn a ray, judge the angle by eye, then measure it.' },
    terms: [
      { vi: 'góc, đỉnh và cạnh của góc', en: 'angle, vertex and sides' },
      { vi: 'điểm trong của góc', en: 'interior point of an angle' },
      { vi: 'số đo góc (độ)', en: 'angle measure (degrees)' },
      { vi: 'góc nhọn, vuông, tù, bẹt', en: 'acute, right, obtuse, straight angles' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CCTL', verified: '2026-12-17', title: { vi: 'Dùng thước đo góc', en: 'Using a protractor' }, url: 'https://www.youtube.com/watch?v=7mA6l16Bum4' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Số đo góc', en: 'Measuring angles' }, url: 'https://www.youtube.com/watch?v=MoyxkvZuh1o' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Góc', en: 'Angles' }, url: 'https://www.youtube.com/watch?v=Sxcs3ZVOXDs' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'How to use a protractor to measure angles', en: 'How to use a protractor to measure angles' },
        url: 'https://www.youtube.com/results?search_query=how+to+use+a+protractor+to+measure+angles'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Acute right obtuse and straight angles explained', en: 'Acute right obtuse and straight angles explained' },
        url: 'https://www.youtube.com/results?search_query=acute+right+obtuse+straight+angles+geometry'
      }
    ],
    steps: {
      hook: {
        scenario: { vi: 'Lan vẽ góc A bằng 45°. Minh đặt giấy bóng lên, tô lại góc đó, rồi kéo dài hai cạnh cho dài gấp đôi. Hình của Minh là góc B.', en: 'Lan draws angle A of 45°. Minh traces it on thin paper, then makes both sides twice as long. Minh’s drawing is angle B.' },
        prompt: { vi: 'Theo con, góc B bằng bao nhiêu độ?', en: 'How many degrees do you think angle B is?' },
        figure: { svg: picHook, alt: { vi: 'Góc A 45° có hai cạnh ngắn; góc B có hai cạnh dài gấp đôi và ghi dấu hỏi.', en: 'Angle A of 45° has short sides; angle B has sides twice as long and a question mark.' } },
        options: [
          { text: { vi: '90°, gấp đôi góc A', en: '90°, twice angle A' } },
          { text: { vi: '45°, bằng góc A', en: '45°, equal to angle A' } },
          { text: { vi: 'Bé hơn 45°, vì trông hẹp hơn', en: 'Less than 45°, it looks narrower' } }
        ],
        answer: 1,
        reveal: { vi: 'Góc B vẫn bằng 45°. Số đo góc cho biết hai cạnh mở rộng đến đâu, không cho biết cạnh dài hay ngắn. Minh chỉ kéo dài cạnh nên góc không đổi.', en: 'Angle B is still 45°. The measure tells how wide the sides open, not how long they are. Minh only made the sides longer, so the angle stays the same.' }
      },

      explore: {
        intro: { vi: 'Tia Ox nằm mỗi lượt một hướng. Con xoay tia Oy, nhìn bằng mắt cho vừa ý rồi mới bấm “Đo góc”. Lần đo đầu mới được tính.', en: 'Ray Ox points a different way each time. Turn ray Oy, judge by eye, and only then press “Measure”. Only the first measurement counts.' },
        widget: 'm6-angles/protractor-lab',
        tasks: [
          { id: 'make-right', text: { vi: 'Phần Góc vuông: làm được 2 lượt mà lần đo đầu lệch 90° không quá 5°.', en: 'Right angle: in 2 rounds, get within 5° of 90° at the first measurement.' }, auto: true },
          { id: 'make-obtuse', text: { vi: 'Phần Góc tù: làm được 2 lượt mà lần đo đầu lệch số độ đã cho không quá 10°.', en: 'Obtuse angle: in 2 rounds, get within 10° of the given size at the first measurement.' }, auto: true },
          { id: 'make-straight', text: { vi: 'Phần Góc bẹt: làm được 2 lượt mà lần đo đầu lệch 180° không quá 5°.', en: 'Straight angle: in 2 rounds, get within 5° of 180° at the first measurement.' }, auto: true }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: { vi: 'Góc xOy gồm hai tia Ox và Oy chung gốc O. Điểm O là đỉnh, hai tia là hai cạnh của góc.', en: 'Angle xOy is made of two rays Ox and Oy from one origin O. O is the vertex; the rays are the sides.' },
                svg: picParts, alt: { vi: 'Hai tia Ox và Oy cùng đi từ O đến hết hình, ghi tên đỉnh và hai cạnh.', en: 'Rays Ox and Oy both run from O to the edge; the vertex and the sides are named.' } },
              { text: { vi: 'Điểm M nằm giữa hai cạnh: M là điểm trong của góc. Điểm K trên cạnh và điểm N bên ngoài thì không phải.', en: 'Point M lies between the two sides: it is an interior point. K on a side and N outside are not.' },
                svg: picInside, alt: { vi: 'Miền giữa hai cạnh tô xanh, M ở trong miền đó, K trên cạnh Ox, N ở ngoài.', en: 'The region between the sides is green; M is in it, K is on side Ox, N is outside.' } },
              { text: { vi: 'Muốn đo góc, con đặt tâm thước trùng đỉnh O và cho vạch 0 nằm trên cạnh Ox.', en: 'To measure an angle, put the centre of the protractor on vertex O and a 0 mark on side Ox.' },
                svg: picPlace, alt: { vi: 'Thước đo góc có tâm ở O, vạch 0 của vòng trong nằm trên tia Ox.', en: 'A protractor with its centre at O; the 0 of the inner ring lies on ray Ox.' } },
              { text: { vi: 'Đọc số ở chỗ cạnh Oy cắt thước, trên vòng có số 0 nằm ở Ox. Góc này bằng 45°.', en: 'Read where side Oy crosses the protractor, on the ring whose 0 is at Ox. This angle is 45°.' },
                svg: picRead, alt: { vi: 'Cạnh Oy cắt thước ở giữa số 30 và số 60 của vòng trong.', en: 'Side Oy crosses the protractor halfway between 30 and 60 on the inner ring.' } }
            ]
          },
          { type: 'callout', kind: 'warning', text: { vi: 'Trên thước có hai vòng số ngược chiều nhau. Trước khi đọc, con tìm số 0 nằm trên cạnh thứ nhất rồi đếm tiếp theo đúng vòng đó.', en: 'A protractor has two rings of numbers running opposite ways. First find the 0 on one side of the angle, then keep counting along that ring.' } },
          {
            type: 'chain',
            items: [
              { text: { vi: 'Góc ở chỗ vuông của ê ke là góc vuông, bằng 90°. Góc nhỏ hơn góc vuông là góc nhọn.', en: 'The square corner of a set square is a right angle, 90°. An angle smaller than that is acute.' },
                svg: picRight, alt: { vi: 'Bên trái ê ke đặt khít góc vuông, bên phải một góc hẹp hơn.', en: 'On the left a set square fits a right angle; on the right a narrower angle.' } },
              { text: { vi: 'Góc lớn hơn góc vuông nhưng nhỏ hơn 180° là góc tù. Hai tia đối nhau tạo thành góc bẹt, bằng 180°.', en: 'An angle larger than a right angle but less than 180° is obtuse. Two opposite rays make a straight angle, 180°.' },
                svg: picObtuse, alt: { vi: 'Bên trái một góc tù, bên phải hai cạnh nằm trên một đường thẳng.', en: 'On the left an obtuse angle; on the right the two sides lie on one line.' } },
              { text: { vi: 'Góc nào có số đo lớn hơn thì góc đó lớn hơn, dù cạnh dài hay ngắn.', en: 'The angle with the larger measure is the larger angle, whether its sides are long or short.' },
                svg: picCompare, alt: { vi: 'Chiếc quạt nan dài mở 40°, chiếc quạt nan ngắn mở 115°.', en: 'A fan with long ribs opens 40°; a fan with short ribs opens 115°.' } }
            ]
          },
          {
            type: 'check',
            question:
              {
                id: 'm6an-c1', type: 'mcq', kind: 'explain',
                prompt: { vi: 'Chiếc quạt giấy mở rộng hơn góc vuông của ê ke. Hai nan ngoài cùng chưa nằm trên một đường thẳng. Góc giữa hai nan đó có thể là bao nhiêu độ?', en: 'A paper fan is open wider than the right angle of a set square. Its two outer ribs are not yet in one line. What could the angle between them be?' },
                explain: { vi: 'Mở rộng hơn góc vuông thì lớn hơn 90°. Hai nan chưa thẳng hàng thì nhỏ hơn 180°. Chỉ 135° nằm giữa hai số đó, là góc tù.', en: 'Wider than a right angle means more than 90°. Not in one line means less than 180°. Only 135° is between them; it is obtuse.' },
                options: [
                  { text: { vi: '63°', en: '63°' },
                feedback: { vi: 'Đặt ê ke lên góc này thì quạt có rộng hơn ê ke không?', en: 'If you put a set square on this angle, is the fan wider?' } },
                  { text: { vi: '135°', en: '135°' }, correct: true,
                feedback: { vi: 'Đúng. Con đã dùng cả hai điều đề cho.', en: 'Right. You used both facts.' } },
                  { text: { vi: '180°', en: '180°' },
                feedback: { vi: 'Góc này có hai cạnh nằm thế nào? Con đọc lại câu thứ hai.', en: 'How do the sides of this angle lie? Read the second sentence again.' } }
                ]
              }
          }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: { vi: 'Bốn góc nhỏ: góc nhọn, góc vuông, góc tù và góc bẹt.', en: 'Four small angles: acute, right, obtuse and straight.' } },
        keyPoints: [
          { text: { vi: 'Góc gồm hai tia chung gốc; gốc chung là đỉnh.', en: 'An angle is two rays from one origin, the vertex.' },
            svg: picParts, alt: { vi: 'Đỉnh và hai cạnh của góc', en: 'The vertex and sides of an angle' } },
          { text: { vi: 'Tâm thước đặt ở đỉnh, vạch 0 nằm trên một cạnh.', en: 'Protractor centre on the vertex, 0 on one side.' },
            svg: picPlace, alt: { vi: 'Cách đặt thước đo góc', en: 'Placing a protractor' } },
          { text: { vi: 'Góc nhọn nhỏ hơn góc vuông; góc vuông bằng 90°.', en: 'An acute angle is smaller than a right angle, which is 90°.' },
            svg: picRight, alt: { vi: 'Góc vuông và góc nhọn', en: 'A right angle and an acute angle' } },
          { text: { vi: 'Góc tù lớn hơn góc vuông nhưng nhỏ hơn góc bẹt.', en: 'An obtuse angle is between a right angle and a straight angle.' },
            svg: picObtuse, alt: { vi: 'Góc tù và góc bẹt', en: 'An obtuse angle and a straight angle' } },
          { text: { vi: 'Kéo dài cạnh không làm góc lớn hơn.', en: 'Longer sides do not make an angle larger.' },
            svg: picCompare, alt: { vi: 'Hai chiếc quạt nan dài, nan ngắn', en: 'Fans with long and short ribs' } }
        ],
        links: [
          { lesson: 'm6-lines', note: { vi: 'Hai tia đối nhau trong bài đó chính là hai cạnh của góc bẹt.', en: 'The opposite rays in that lesson are the sides of a straight angle.' } },
          { lesson: 'm7-angles', note: { vi: 'Lên lớp 7, con dùng góc bẹt 180° để tính góc kề bù và góc đối đỉnh.', en: 'In grade 7 you use the 180° straight angle to find supplementary and vertical angles.' } }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6an-p1', type: 'mcq', kind: 'compute',
            figure: { svg: picP1, alt: { vi: 'Chiếc quạt có các nan cách đều nhau, một khe ghi 20°.', en: 'A fan with evenly spaced ribs; one gap is marked 20°.' } },
            prompt: { vi: 'Chiếc quạt giấy có 7 nan, hai nan cạnh nhau tạo góc 20°. Góc giữa hai nan ngoài cùng bằng bao nhiêu độ, là góc gì?', en: 'A paper fan has 7 ribs, and neighbouring ribs make 20°. What is the angle between the two outer ribs, and what kind is it?' },
            explain: { vi: '7 nan chỉ tạo 6 khe, mỗi khe 20°, nên góc cần tìm là tích 6 · 20°. Tích này lớn hơn 90° và nhỏ hơn 180° nên là góc tù.', en: '7 ribs make only 6 gaps of 20° each, so the angle is the product 6 · 20°. It is more than 90° and less than 180°, so it is obtuse.' },
            options: [
              { text: { vi: '120°, góc tù', en: '120°, obtuse' }, correct: true,
                feedback: { vi: 'Đúng. Con đã đếm khe chứ không đếm nan.', en: 'Right. You counted gaps, not ribs.' } },
              { text: { vi: '140°, góc tù', en: '140°, obtuse' },
                feedback: { vi: 'Con đếm xem giữa các nan có mấy khe.', en: 'Count the gaps between the ribs.' } },
              { text: { vi: '20°, góc nhọn', en: '20°, acute' },
                feedback: { vi: 'Đó là góc giữa hai nan nào? Con tìm hai nan ngoài cùng.', en: 'Which two ribs make that angle? Find the two outer ribs.' } }
            ]
          },
          {
            id: 'm6an-p2', type: 'mcq', kind: 'find-error',
            figure: { svg: picP2, alt: { vi: 'Thước đo góc có tâm ở O, tia Ox chỉ sang trái, tia Oy chỉ lên phía bên phải.', en: 'A protractor with its centre at O; ray Ox points left, ray Oy points up to the right.' } },
            prompt: { vi: 'Nam đo góc xOy như trong hình rồi viết: “Đây là góc nhọn.” Nam sai ở bước nào?', en: 'Nam measures angle xOy as in the picture and writes, “This is an acute angle.” Which step went wrong?' },
            explain: { vi: 'Cạnh Ox nằm ở số 0 của vòng ngoài nên phải đọc vòng ngoài: Oy ở giữa 120 và 150, tức 135°. Nam đọc vòng trong được 45°.', en: 'Side Ox is at the 0 of the outer ring, so read that ring: Oy is halfway between 120 and 150, that is 135°. Nam read 45° on the inner ring.' },
            options: [
              { text: { vi: 'Đọc số trên thước', en: 'Reading the number' }, correct: true,
                feedback: { vi: 'Đúng. Con đã tìm số 0 trên cạnh Ox trước.', en: 'Right. You found the 0 on side Ox first.' } },
              { text: { vi: 'Đặt tâm của thước', en: 'Placing the centre' },
                feedback: { vi: 'Con nhìn đỉnh O và tâm thước. Hai điểm có trùng nhau không?', en: 'Look at O and the centre of the protractor. Are they together?' } },
              { text: { vi: 'Đặt cạnh Ox vào vạch 0', en: 'Putting side Ox on a 0 mark' },
                feedback: { vi: 'Con nhìn đầu bên trái của thước. Có số 0 nào ở đó không?', en: 'Look at the left end of the protractor. Is there a 0 there?' } }
            ]
          },
          {
            id: 'm6an-p3', type: 'mcq', kind: 'explain',
            figure: { svg: picP3, alt: { vi: 'Hai cạnh Ox, Oy vẽ ngắn; điểm P ở xa phía bên phải, điểm Q trên cạnh Ox.', en: 'Short sides Ox and Oy; point P is far to the right, point Q is on side Ox.' } },
            prompt: { vi: 'Hình chỉ vẽ một phần hai cạnh của góc xOy. Trong hai điểm P và Q, điểm nào là điểm trong của góc?', en: 'The picture shows only part of the sides of angle xOy. Of the points P and Q, which are interior points?' },
            explain: { vi: 'Hai cạnh là hai tia nên còn kéo dài mãi. Khi kéo dài, P nằm giữa hai cạnh nên là điểm trong. Q nằm trên cạnh Ox nên không phải.', en: 'The sides are rays, so they go on forever. Once extended, P is between them, so it is interior. Q is on side Ox, so it is not.' },
            options: [
              { text: { vi: 'Chỉ có điểm P', en: 'Only point P' }, correct: true,
                feedback: { vi: 'Đúng. Con đã kéo dài hai cạnh trong đầu.', en: 'Right. You extended the sides in your mind.' } },
              { text: { vi: 'Điểm P và điểm Q', en: 'Both P and Q' },
                feedback: { vi: 'Con xem Q nằm giữa hai cạnh hay nằm ngay trên một cạnh.', en: 'Is Q between the sides, or right on one of them?' } },
              { text: { vi: 'Không có điểm nào', en: 'Neither point' },
                feedback: { vi: 'Con đặt thước kéo dài hai cạnh rồi nhìn lại.', en: 'Use a ruler to extend both sides, then look again.' } }
            ]
          },
          {
            id: 'm6an-p4', type: 'mcq', kind: 'what-if',
            figure: { svg: picP4, alt: { vi: 'Com-pa mở 55°, hai chân dài bằng nhau.', en: 'A pair of compasses open 55° with equal legs.' } },
            prompt: { vi: 'Com-pa đang mở 55°. Con mở thêm 45° rồi kéo một chân com-pa dài gấp đôi. Góc giữa hai chân lúc này là bao nhiêu?', en: 'A pair of compasses is open 55°. You open it 45° more, then make one leg twice as long. What is the angle between the legs now?' },
            explain: { vi: 'Mở thêm thì góc lớn lên: 55° + 45° = 100°, là góc tù. Kéo dài chân com-pa không làm góc thay đổi.', en: 'Opening it more makes the angle bigger: 55° + 45° = 100°, which is obtuse. A longer leg does not change the angle.' },
            options: [
              { text: { vi: '100°, góc tù', en: '100°, obtuse' }, correct: true,
                feedback: { vi: 'Đúng. Chỉ việc mở thêm làm góc thay đổi.', en: 'Right. Only the opening changes the angle.' } },
              { text: { vi: '110°, gấp đôi góc cũ', en: '110°, twice as much' },
                feedback: { vi: 'Khi chân com-pa dài ra, độ mở có đổi không?', en: 'When a leg gets longer, does the opening change?' } },
              { text: { vi: '10°, góc nhọn', en: '10°, acute' },
                feedback: { vi: 'Mở thêm thì hai chân gần nhau hay xa nhau hơn?', en: 'When you open it more, do the legs get closer or farther apart?' } }
            ]
          },
          {
            id: 'm6an-p5', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Góc A bằng 92°, góc B bằng 89°, góc C là góc bẹt, góc D là góc vuông. Xếp bốn góc từ bé đến lớn.', en: 'Angle A is 92°, angle B is 89°, angle C is a straight angle and angle D is a right angle. Order them from smallest to largest.' },
            explain: { vi: 'Góc bẹt bằng 180°, góc vuông bằng 90°. So bốn số: 89° < 90° < 92° < 180°, nên thứ tự là B, D, A, C.', en: 'A straight angle is 180° and a right angle is 90°. Compare: 89° < 90° < 92° < 180°, so the order is B, D, A, C.' },
            options: [
              { text: { vi: 'B, D, A, C', en: 'B, D, A, C' }, correct: true,
                feedback: { vi: 'Đúng. Con đã đổi tên góc ra số độ.', en: 'Right. You turned the names into degrees.' } },
              { text: { vi: 'B, A, D, C', en: 'B, A, D, C' },
                feedback: { vi: 'Con đổi góc D ra số độ rồi so lại với góc A.', en: 'Write angle D in degrees and compare it with A again.' } },
              { text: { vi: 'C, A, D, B', en: 'C, A, D, B' },
                feedback: { vi: 'Con đọc lại đề: xếp theo chiều nào?', en: 'Read again: which way should they be ordered?' } }
            ]
          },
          {
            id: 'm6an-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picP6, alt: { vi: 'Đường thẳng xy, thanh chắn Oz đi lên nghiêng về phía x, góc xOz ghi 60°.', en: 'Line xy and barrier Oz leaning towards x; angle xOz is marked 60°.' } },
            prompt: { vi: 'Thanh chắn Oz đang mở trên con đường thẳng xy, góc xOz = 60°. Góc zOy ở phía bên kia bằng bao nhiêu độ?', en: 'Barrier Oz is raised over the straight road xy, and angle xOz = 60°. How many degrees is angle zOy on the other side?' },
            explain: { vi: 'Hai tia Ox và Oy đối nhau nên góc xOy là góc bẹt, bằng 180°. Tia Oz chia góc bẹt làm hai phần: 180° − 60° = 120°.', en: 'Rays Ox and Oy are opposite, so angle xOy is a straight angle, 180°. Ray Oz splits it in two: 180° − 60° = 120°.' },
            options: [
              { text: { vi: '120°', en: '120°' }, correct: true,
                feedback: { vi: 'Đúng. Con đã nhìn ra góc bẹt trên con đường.', en: 'Right. You saw the straight angle along the road.' } },
              { text: { vi: '30°', en: '30°' },
                feedback: { vi: 'Hai góc này ghép lại thành góc vuông hay góc bẹt?', en: 'Do the two angles together make a right angle or a straight angle?' } },
              { text: { vi: '60°', en: '60°' },
                feedback: { vi: 'Thanh chắn nghiêng về một phía. Hai góc trông có bằng nhau không?', en: 'The barrier leans to one side. Do the two angles look equal?' } }
            ]
          }
        ]
      },

      apply: {
        intro: { vi: 'Con dùng số đo góc để xem thang, đọc đồng hồ và nhìn ngã rẽ trên đường.', en: 'Use angle measures to look at a ladder, read a clock and study a road junction.' },
        questions: [
          {
            id: 'm6an-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picLadder, alt: { vi: 'Ba chiếc thang ghi A, B, C dựa vào ba bức tường với độ nghiêng khác nhau.', en: 'Three ladders marked A, B, C lean on three walls at different slopes.' } },
            prompt: { vi: 'Người lớn dựng thang tựa vào tường. Lời khuyên an toàn: góc giữa thang và mặt đất khoảng 75°. Trong hình, cách dựng nào gần lời khuyên nhất?', en: 'An adult leans a ladder on a wall. The safety advice is about 75° between the ground and the ladder. Which ladder in the picture is closest to this?' },
            explain: { vi: '75° là góc nhọn, chỉ kém góc vuông 15°. Thang B ngả nhiều, chân dễ trượt. Thang C gần như thẳng đứng, dễ đổ ra sau. Chỉ người lớn được dựng và giữ thang.', en: '75° is acute, only 15° less than a right angle. Ladder B leans a lot, so its foot may slip. Ladder C is almost upright and may tip back. Only adults may put up and hold a ladder.' },
            options: [
              { text: { vi: 'Thang A', en: 'Ladder A' }, correct: true,
                feedback: { vi: 'Đúng. Con đã so góc với góc vuông.', en: 'Right. You compared the angle with a right angle.' } },
              { text: { vi: 'Thang B', en: 'Ladder B' },
                feedback: { vi: 'Góc này gần một nửa góc vuông. 75° có gần góc vuông hơn không?', en: 'This is about half a right angle. Is 75° nearer to a right angle?' } },
              { text: { vi: 'Thang C', en: 'Ladder C' },
                feedback: { vi: 'Góc này gần như là góc vuông. Con so 75° với 90° xem kém bao nhiêu.', en: 'This is almost a right angle. How far is 75° from 90°?' } }
            ]
          },
          {
            id: 'm6an-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con nhìn đồng hồ kim ở hai thời điểm. Lần đầu, kim giờ và kim phút tạo góc vuông. Lần sau, hai kim tạo góc bẹt. Đó là hai lúc nào?', en: 'You look at a clock twice. First the hour and minute hands make a right angle. Later they make a straight angle. Which two times are they?' },
            explain: { vi: 'Mặt đồng hồ có 12 khoảng bằng nhau, mỗi khoảng 360° : 12 = 30°. Lúc 3 giờ: 3 · 30° = 90°. Lúc 6 giờ: 6 · 30° = 180°.', en: 'A clock face has 12 equal gaps of 360° : 12 = 30° each. At 3:00: 3 · 30° = 90°. At 6:00: 6 · 30° = 180°.' },
            options: [
              { text: { vi: 'Lúc 3 giờ và lúc 12 giờ', en: 'At 3:00 and at 12:00' },
                feedback: { vi: 'Con vẽ hai kim lúc 12 giờ. Chúng có chỉ hai phía ngược nhau không?', en: 'Draw the hands at 12:00. Do they point opposite ways?' } },
              { text: { vi: 'Lúc 3 giờ và lúc 6 giờ', en: 'At 3:00 and at 6:00' }, correct: true,
                feedback: { vi: 'Đúng. Con đã đếm các khoảng giữa hai kim.', en: 'Right. You counted the gaps between the hands.' } },
              { text: { vi: 'Lúc 4 giờ và lúc 6 giờ', en: 'At 4:00 and at 6:00' },
                feedback: { vi: 'Con đặt góc ê ke vào hai kim lúc 4 giờ. Có khít không?', en: 'Put a set square on the hands at 4:00. Does it fit?' } }
            ]
          },
          {
            id: 'm6an-a3', type: 'open', kind: 'real-world',
            figure: { svg: picRoads, alt: { vi: 'Ba con đường đi ra từ O, góc aOb ghi 40°, góc bOc ghi 65°.', en: 'Three roads leave O; angle aOb is marked 40° and angle bOc 65°.' } },
            prompt: { vi: 'Ba con đường thẳng Oa, Ob, Oc cùng đi ra từ ngã rẽ O, đường Ob nằm giữa. Góc aOb = 40°, góc bOc = 65°. Kể tên mọi góc có đỉnh O. Góc nào lớn nhất, bao nhiêu độ và là góc gì?', en: 'Three straight roads Oa, Ob, Oc leave junction O, with Ob in the middle. Angle aOb = 40° and angle bOc = 65°. Name every angle with vertex O. Which is largest, how many degrees, and what kind?' },
            explain: { vi: 'Cứ hai tia chung gốc O tạo một góc nên có ba góc: aOb, bOc, aOc. Góc aOc = 40° + 65° = 105° là lớn nhất, và là góc tù.', en: 'Every two rays from O make an angle, so there are three: aOb, bOc and aOc. Angle aOc = 40° + 65° = 105° is the largest, and it is obtuse.' },
            model: { vi: 'Có ba góc: aOb, bOc và aOc. Tia Ob nằm giữa nên góc aOc = 40° + 65° = 105°. Đây là góc lớn nhất. 105° lớn hơn 90° và nhỏ hơn 180° nên góc aOc là góc tù.', en: 'There are three angles: aOb, bOc and aOc. Ob is in the middle, so angle aOc = 40° + 65° = 105°. This is the largest. 105° is more than 90° and less than 180°, so angle aOc is obtuse.' },
            points: [
              { vi: 'Ghép từng cặp đường để kể đủ các góc, không bỏ sót góc ngoài cùng.', en: 'Pair up the roads to name all the angles, including the outer one.' },
              { vi: 'Tính số đo góc lớn nhất từ hai góc đã biết.', en: 'Work out the largest angle from the two given ones.' },
              { vi: 'So số đo đó với 90° và 180° để gọi tên loại góc.', en: 'Compare it with 90° and 180° to name its kind.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          { id: 'm6an-r1', front: { vi: 'Góc xOy gồm những gì? Đâu là đỉnh, đâu là cạnh?', en: 'What makes up angle xOy? Which is the vertex and which are the sides?' },
            back: { vi: 'Hai tia Ox và Oy chung gốc O. O là đỉnh, hai tia Ox và Oy là hai cạnh.', en: 'Two rays Ox and Oy from one origin O. O is the vertex; rays Ox and Oy are the sides.' } },
          { id: 'm6an-r2', front: { vi: 'Góc bẹt là góc thế nào, bằng bao nhiêu độ?', en: 'What is a straight angle, and how many degrees is it?' },
            back: { vi: 'Góc có hai cạnh là hai tia đối nhau, bằng 180°.', en: 'An angle whose sides are opposite rays; it is 180°.' } },
          { id: 'm6an-r3', front: { vi: 'Điểm nằm trên cạnh của góc có phải điểm trong của góc không?', en: 'Is a point on a side of an angle an interior point?' },
            back: { vi: 'Không. Điểm trong phải nằm giữa hai cạnh.', en: 'No. An interior point must lie between the two sides.' } },
          { id: 'm6an-r4', front: { vi: 'Đo góc bằng thước đo góc gồm ba bước nào?', en: 'What are the three steps for measuring an angle with a protractor?' },
            back: { vi: 'Đặt tâm thước ở đỉnh. Cho vạch 0 nằm trên một cạnh. Đọc số ở cạnh kia, trên vòng có số 0 đó.', en: 'Put the centre on the vertex. Put a 0 mark on one side. Read the number at the other side, on the ring with that 0.' } },
          { id: 'm6an-r5', front: { vi: 'Góc nhọn, góc vuông, góc tù khác nhau thế nào?', en: 'How do acute, right and obtuse angles differ?' },
            back: { vi: 'Góc nhọn nhỏ hơn 90°. Góc vuông bằng 90°. Góc tù lớn hơn 90° và nhỏ hơn 180°.', en: 'Acute is less than 90°. Right is 90°. Obtuse is more than 90° and less than 180°.' } },
          { id: 'm6an-r6', front: { vi: 'Kéo dài hai cạnh của góc 40° lên gấp đôi thì góc bằng bao nhiêu?', en: 'You make the sides of a 40° angle twice as long. How big is the angle now?' },
            back: { vi: 'Vẫn 40°. Số đo chỉ phụ thuộc hai cạnh mở rộng đến đâu.', en: 'Still 40°. The measure depends only on how wide the sides open.' } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
