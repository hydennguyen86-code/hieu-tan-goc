/* [Sonnet-B] m3-perimeter-area - Chu vi và diện tích hình chữ nhật (lớp 3). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', ORANGE = '#ea580c', DORANGE = '#c2410c', DPURPLE = '#6d28d9', GREEN = '#15803d';

  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  /* w × h grid of unit squares; border drawn thick */
  function grid(x, y, cell, w, h, border) {
    var s = '', r, c;
    for (r = 0; r < h; r++) for (c = 0; c < w; c++) s += '<rect x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="2"/>';
    if (border) s += '<rect x="' + x + '" y="' + y + '" width="' + (w * cell) + '" height="' + (h * cell) + '" fill="none" stroke="' + ORANGE + '" stroke-width="7" stroke-linejoin="round"/>';
    return s;
  }
  function arrow(id, color) { return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>'; }

  /* Figure 1: an ant walks once around a 4 × 3 rectangle */
  var figBorder = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="300" fill="#f8fafc"/>' + arrow('pa-a', DORANGE) +
    grid(80, 70, 50, 4, 3, true) +
    '<path d="M80,70 L280,70 L280,220 L80,220 L80,100" fill="none" stroke="' + DORANGE + '" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round" marker-end="url(#pa-a)"/>' +
    '<g transform="translate(140 70)"><g stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"><line x1="-8" y1="0" x2="-14" y2="-9"/><line x1="0" y1="0" x2="-2" y2="-10"/><line x1="6" y1="0" x2="10" y2="-9"/><line x1="-8" y1="0" x2="-14" y2="9"/><line x1="0" y1="0" x2="-2" y2="10"/><line x1="6" y1="0" x2="10" y2="9"/><line x1="16" y1="-3" x2="22" y2="-9"/><line x1="16" y1="3" x2="22" y2="9"/></g>' +
    '<ellipse cx="-12" cy="0" rx="11" ry="7" fill="#1e293b"/><ellipse cx="3" cy="0" rx="6" ry="5" fill="#1e293b"/><circle cx="13" cy="0" r="5.5" fill="#1e293b"/></g>' +
    T(180, 50, '4 cm', '4 cm', { size: 18, weight: 800, fill: DORANGE }) + T(318, 150, '3 cm', '3 cm', { size: 18, weight: 800, fill: DORANGE }) +
    T(470, 100, 'Kiến bò một vòng:', 'The ant walks once round:', { size: 18, weight: 800, fill: INK }) +
    T(470, 150, '4 + 3 + 4 + 3 = 14 cm', '4 + 3 + 4 + 3 = 14 cm', { size: 22, weight: 800, fill: DORANGE }) +
    T(470, 200, 'Đó là chu vi', 'That is the perimeter', { size: 18, weight: 700, fill: INK }) +
    '</svg>';

  /* Figure 2: area by counting squares */
  var figArea = '<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="280" fill="#f8fafc"/>' +
    grid(60, 40, 50, 4, 3, false) +
    '<g font-size="20" font-weight="800" fill="' + DPURPLE + '" text-anchor="middle">' + [0, 1, 2].map(function (r) { return [0, 1, 2, 3].map(function (c) { return '<text x="' + (85 + c * 50) + '" y="' + (73 + r * 50) + '">' + (r * 4 + c + 1) + '</text>'; }).join(''); }).join('') + '</g>' +
    T(160, 224, '3 hàng, mỗi hàng 4 ô', '3 rows, 4 squares in each', { size: 17, weight: 700, fill: INK }) +
    T(470, 100, 'Đếm ô: 12 ô', 'Count: 12 squares', { size: 19, weight: 800, fill: INK }) +
    T(470, 160, '4 × 3 = 12', '4 × 3 = 12', { size: 26, weight: 800, fill: DPURPLE }) +
    T(470, 212, 'Diện tích 12 cm²', 'Area: 12 cm²', { size: 19, weight: 800, fill: DPURPLE }) +
    '</svg>';

  /* Figure 3: three gardens with the same 12 cm border */
  var figSame = '<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="320" fill="#f8fafc"/>' +
    grid(24, 40, 28, 5, 1, true) + T(94, 120, '5 × 1', '5 × 1', { size: 18, weight: 800, fill: INK }) + T(94, 160, 'Diện tích 5 cm²', 'Area 5 cm²', { size: 16, weight: 700, fill: DPURPLE }) +
    grid(236, 40, 28, 4, 2, true) + T(292, 120, '4 × 2', '4 × 2', { size: 18, weight: 800, fill: INK }) + T(292, 160, 'Diện tích 8 cm²', 'Area 8 cm²', { size: 16, weight: 700, fill: DPURPLE }) +
    grid(440, 40, 28, 3, 3, true) + T(482, 148, '3 × 3', '3 × 3', { size: 18, weight: 800, fill: INK }) + T(482, 188, 'Diện tích 9 cm²', 'Area 9 cm²', { size: 16, weight: 700, fill: DPURPLE }) +
    T(320, 240, 'Cả ba đều có chu vi 12 cm', 'All three have a 12 cm perimeter', { size: 20, weight: 800, fill: DORANGE }) +
    T(320, 284, 'mà diện tích khác nhau', 'but their areas differ', { size: 16, weight: 700, fill: INK }) +
    '</svg>';

  /* Figure 4: the whole lesson */
  var figMap = '<svg viewBox="0 0 760 520" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="520" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,225 L140,170"/><path d="M380,225 L620,170"/><path d="M380,295 L140,350"/><path d="M380,295 L620,350"/></g>' +
    box(190, 210, 380, 100, '#ede9fe', PURPLE) + T(380, 252, 'HÌNH CHỮ NHẬT', 'RECTANGLE', { size: 24, weight: 800, fill: '#4c1d95' }) +
    box(20, 20, 240, 150, '#fff7ed', ORANGE) + T(140, 52, 'CHU VI', 'PERIMETER', { size: 20, weight: 800, fill: DORANGE }) + T(140, 100, 'đường viền, đo bằng cm', 'the border, in cm', { size: 14.5, fill: INK }) + T(140, 146, '(dài + rộng) × 2', '(length + width) × 2', { size: 16, weight: 800, fill: DORANGE }) +
    box(500, 20, 240, 150, '#f5f3ff', PURPLE) + T(620, 52, 'DIỆN TÍCH', 'AREA', { size: 20, weight: 800, fill: DPURPLE }) + T(620, 100, 'đếm ô vuông, đo bằng cm²', 'count squares, in cm²', { size: 14.5, fill: INK }) + T(620, 146, 'dài × rộng', 'length × width', { size: 16, weight: 800, fill: DPURPLE }) +
    box(20, 350, 240, 150, '#ffffff', MUTED) + T(140, 384, 'Cùng chu vi', 'Same perimeter', { size: 18, weight: 800, fill: INK }) + T(140, 434, 'có thể khác diện tích', 'can have different areas', { size: 14.5, fill: INK }) +
    box(500, 350, 240, 150, '#ffffff', MUTED) + T(620, 384, 'Hình vuông', 'Square', { size: 18, weight: 800, fill: INK }) + T(620, 434, '4 cạnh bằng nhau', '4 equal sides', { size: 14.5, fill: INK }) + T(620, 476, 'là hình chữ nhật đặc biệt', 'a special rectangle', { size: 13.5, fill: INK }) +
    '</svg>';

  /* Figure 5: garden fence */
  var figGarden = '<svg viewBox="0 0 640 262" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="262" fill="#f8fafc"/>' +
    '<rect x="40" y="70" width="250" height="50" fill="#bbf7d0" stroke="#92400e" stroke-width="7" stroke-dasharray="14 6"/>' + T(165, 160, 'Vườn A: 5 m × 1 m', 'Garden A: 5 m × 1 m', { size: 17, weight: 800, fill: INK }) +
    '<rect x="390" y="48" width="150" height="150" fill="#bbf7d0" stroke="#92400e" stroke-width="7" stroke-dasharray="14 6"/>' + T(465, 232, 'Vườn B: 3 m × 3 m', 'Garden B: 3 m × 3 m', { size: 17, weight: 800, fill: INK }) +
    T(320, 24, '12 m hàng rào mỗi vườn', '12 m of fence each', { size: 16, weight: 700, fill: DORANGE }) +
    '</svg>';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-perimeter-area',
    version: 2,
    minutes: 20,
    summary: q('Hai mảnh vườn cùng dùng 12 m hàng rào, mảnh nào trồng được nhiều rau hơn? Chu vi và diện tích khác nhau thế nào?', 'Two gardens use 12 m of fence each. Which grows more veggies? How do perimeter and area differ?'),

    terms: [
      { vi: 'chu vi', en: 'perimeter', note: q('độ dài đường bao quanh hình', 'the length around a shape') },
      { vi: 'diện tích', en: 'area', note: q('số ô vuông 1 cm² phủ kín hình', 'the number of 1 cm² squares that cover a shape') },
      { vi: 'hình chữ nhật', en: 'rectangle' },
      { vi: 'hình vuông', en: 'square', note: q('hình chữ nhật có 4 cạnh bằng nhau', 'a rectangle with 4 equal sides') },
      { vi: 'chiều dài, chiều rộng', en: 'length, width' },
      { vi: 'xăng-ti-mét (cm)', en: 'centimetre (cm)', note: q('đo độ dài', 'measures length') },
      { vi: 'xăng-ti-mét vuông (cm²)', en: 'square centimetre (cm²)', note: q('đo diện tích: một ô vuông cạnh 1 cm', 'measures area: a square with sides of 1 cm') }
    ],

    videos: [
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-28',
        title: q('So sánh diện tích và chu vi hình chữ nhật (tiếng Anh, có hình, xem cùng bố mẹ)', 'Comparing areas and perimeters of rectangles (English, with pictures, watch with a grown-up)'),
        url: 'https://www.youtube.com/watch?v=nLY2bzRfQyo' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-28',
        title: q('Các hình chữ nhật có cùng chu vi (tiếng Anh)', 'Rectangles that have the same perimeter (English)'),
        url: 'https://www.youtube.com/watch?v=tnZmzk4Imq0' },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Chu vi hình chữ nhật lớp 3 (tiếng Việt)', 'Perimeter of a rectangle, grade 3 (Vietnamese)'),
        url: search('chu vi hình chữ nhật toán lớp 3') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Diện tích hình chữ nhật lớp 3 (tiếng Việt)', 'Area of a rectangle, grade 3 (Vietnamese)'),
        url: search('diện tích hình chữ nhật toán lớp 3 xăng-ti-mét vuông') }
    ],

    steps: {
      hook: {
        scenario: q('Bác nông dân có hai đoạn hàng rào, mỗi đoạn dài 12 m. Bác rào hai mảnh vườn hình chữ nhật, mỗi mảnh dùng hết một đoạn. Mảnh A dài 5 m, rộng 1 m. Mảnh B dài 3 m, rộng 3 m.', 'A farmer has two lengths of fence, each 12 m long. She fences two rectangular gardens, using one length on each. Garden A is 5 m long and 1 m wide. Garden B is 3 m long and 3 m wide.'),
        prompt: q('Mảnh nào có chỗ trồng rau rộng hơn?', 'Which garden has more growing space?'),
        options: [
          { text: q('Mảnh A, vì nó dài hơn', 'Garden A, because it is longer') },
          { text: q('Mảnh B', 'Garden B') },
          { text: q('Như nhau, vì cùng 12 m hàng rào', 'The same, because both use 12 m of fence') }
        ],
        answer: 1,
        reveal: q('Mảnh B có chỗ trồng rộng hơn. Cùng độ dài hàng rào nhưng hai mảnh vườn có chỗ trồng rau khác nhau. Hàng rào là chu vi. Chỗ trồng rau là diện tích.', 'Garden B has more growing space. The fence length is the same but the growing space differs. The fence is the perimeter. The growing space is the area.')
      },

      explore: {
        intro: q('Hãy kéo **chấm cam** ở góc để đổi hình chữ nhật. Mỗi ô vuông là 1 cm × 1 cm. **Đường cam** là chu vi. **Các ô tím** là diện tích. Con cũng dùng được hai thanh trượt.', 'Drag the **orange dot** in the corner to change the rectangle. Each square is 1 cm × 1 cm. The **orange line** is the perimeter. The **purple squares** are the area. You can also use the two sliders.'),
        widget: 'm3-perimeter-area/rect-lab',
        tasks: [
          { id: 'area', auto: true, text: q('Kéo ra một hình chữ nhật có ít nhất 6 ô tím. Đếm ô tím rồi so với phép nhân dài × rộng.', 'Make a rectangle with at least 6 purple squares. Count them and compare with length × width.') },
          { id: 'square', auto: true, text: q('Kéo thành một hình vuông (dài bằng rộng, ít nhất 2 cm). Chu vi của nó là mấy?', 'Make a square (length equals width, at least 2 cm). What is its perimeter?') },
          { id: 'rope', auto: true, text: q('Chọn “Sợi dây 12 cm”. Thử ít nhất 3 hình khác nhau bằng cách đổi cạnh ngang. Diện tích có giống nhau không?', 'Choose “12 cm rope”. Try at least 3 different shapes by changing the horizontal side. Are the areas the same?') }
        ],
        phet: {
          sim: 'area-builder', locale: 'vi',
          title: q('Diện tích', 'Area Builder'),
          task: q('Chọn màn Khám phá. Kéo các ô vuông để xếp một hình. Xem chu vi và diện tích thay đổi thế nào khi con thêm ô.', 'Choose the Explore screen. Drag squares to build a shape. Watch how the perimeter and area change when you add squares.')
        }
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Chu vi** là độ dài đường bao quanh hình. **Diện tích** là số ô vuông 1 cm² phủ kín hình. Hai điều này khác nhau.', '**Perimeter** is the length around a shape. **Area** is the number of 1 cm² squares that cover it. These are two different things.') },
          { type: 'figure', svg: figBorder,
            alt: q('Hình chữ nhật dài 4 cm, rộng 3 cm. Một con kiến bò một vòng quanh viền: 4 + 3 + 4 + 3 = 14 cm.', 'A rectangle 4 cm long and 3 cm wide. An ant walks once round the border: 4 + 3 + 4 + 3 = 14 cm.'),
            caption: q('Chu vi: đi một vòng quanh viền.', 'Perimeter: walk once round the border.') },
          { type: 'chain', title: q('Vì sao chu vi là (dài + rộng) × 2?', 'Why is the perimeter (length + width) × 2?'), items: [
            q('Con kiến đi một vòng quanh hình chữ nhật. Nó đi qua 4 cạnh.', 'The ant walks once round the rectangle. It passes 4 sides.'),
            q('Hình chữ nhật có 2 cạnh dài bằng nhau và 2 cạnh rộng bằng nhau.', 'A rectangle has 2 equal long sides and 2 equal short sides.'),
            q('Vậy quãng đường là dài + rộng + dài + rộng. Đó là (dài + rộng) × 2.', 'So the path is length + width + length + width. That is (length + width) × 2.'),
            q('Chu vi là độ dài, nên ta đo bằng cm hoặc m.', 'The perimeter is a length, so we measure it in cm or m.')
          ] },
          { type: 'check', question: { id: 'c-peri', type: 'mcq',
            prompt: q('Hình chữ nhật dài 5 cm, rộng 2 cm. Kiến bò một vòng quanh được bao nhiêu?', 'A rectangle is 5 cm long and 2 cm wide. How far does an ant walk once round?'),
            options: [
              { text: q('14 cm', '14 cm'), correct: true, feedback: q('Đúng! (5 + 2) × 2 = 14.', 'Yes! (5 + 2) × 2 = 14.') },
              { text: q('7 cm', '7 cm'), feedback: q('7 là 5 + 2, mới đi hết 2 cạnh. Còn 2 cạnh nữa.', '7 is 5 + 2, which covers only 2 sides. There are 2 more sides.') },
              { text: q('10 cm', '10 cm'), feedback: q('10 là 5 × 2. Đó là diện tích, không phải đường đi quanh viền.', '10 is 5 × 2. That is the area, not the walk round the border.') }
            ],
            explain: q('Chu vi: cộng dài và rộng rồi nhân 2.', 'Perimeter: add length and width, then times 2.') } },
          { type: 'figure', svg: figArea,
            alt: q('Hình chữ nhật 4 cột, 3 hàng, có 12 ô vuông được đánh số từ 1 đến 12.', 'A rectangle with 4 columns and 3 rows of 12 squares numbered 1 to 12.'),
            caption: q('Diện tích: đếm các ô vuông.', 'Area: count the squares.') },
          { type: 'chain', title: q('Vì sao diện tích là dài × rộng?', 'Why is the area length × width?'), items: [
            q('Diện tích cho biết cần bao nhiêu ô vuông 1 cm² để phủ kín hình.', 'Area tells how many 1 cm² squares cover the shape completely.'),
            q('Ta có thể đếm từng ô: 1, 2, 3, ... 12. Nhưng đếm lâu.', 'We can count each square: 1, 2, 3, ... 12. But that is slow.'),
            q('Các ô xếp thành hàng và cột, giống mảng chấm ở bài nhân. 3 hàng, mỗi hàng 4 ô.', 'The squares sit in rows and columns, like the dot arrays in the multiplication lesson. 3 rows with 4 squares in each.'),
            q('Mỗi hàng 4 ô, lấy 3 lần: số ô là 4 × 3 = 12. Vậy diện tích = dài × rộng, đo bằng cm².', '4 squares in a row, taken 3 times: 4 × 3 = 12 squares. So area = length × width, in cm².')
          ] },
          { type: 'check', question: { id: 'c-area', type: 'mcq',
            prompt: q('Hình chữ nhật dài 6 cm, rộng 2 cm. Cần bao nhiêu ô vuông 1 cm² để phủ kín?', 'A rectangle is 6 cm long and 2 cm wide. How many 1 cm² squares cover it?'),
            options: [
              { text: q('12 ô', '12 squares'), correct: true, feedback: q('Đúng! 2 hàng, mỗi hàng 6 ô: 6 được lấy 2 lần, 6 × 2 = 12.', 'Yes! 2 rows with 6 squares each: 6 taken 2 times, 6 × 2 = 12.') },
              { text: q('16 ô', '16 squares'), feedback: q('16 là (6 + 2) × 2, tức là chu vi. Diện tích thì đếm ô bên trong.', '16 is (6 + 2) × 2, the perimeter. Area counts the squares inside.') },
              { text: q('8 ô', '8 squares'), feedback: q('8 là 6 + 2. Cộng thì không đếm được số ô trong các hàng.', '8 is 6 + 2. Adding does not count the squares in the rows.') }
            ],
            explain: q('Diện tích: hàng nhân cột.', 'Area: rows times columns.') } },
          { type: 'callout', kind: 'myth', text: q('**“Chu vi lớn hơn thì diện tích lớn hơn.”** Không đúng! Hình 5 × 1 có chu vi 12 cm, diện tích 5 cm². Hình 3 × 2 có chu vi 10 cm, diện tích 6 cm². Chu vi bé hơn mà diện tích lại lớn hơn.', '**“A bigger perimeter means a bigger area.”** Not true! A 5 × 1 shape has perimeter 12 cm and area 5 cm². A 3 × 2 shape has perimeter 10 cm and area 6 cm². The perimeter is smaller, yet the area is bigger.') },
          { type: 'figure', svg: figSame,
            alt: q('Ba hình chữ nhật cùng chu vi 12 cm: 5 × 1 có diện tích 5, 4 × 2 có diện tích 8, 3 × 3 có diện tích 9.', 'Three rectangles with the same 12 cm perimeter: 5 × 1 has area 5, 4 × 2 has area 8, 3 × 3 has area 9.'),
            caption: q('Cùng chu vi, khác diện tích.', 'Same perimeter, different areas.') },
          { type: 'chain', title: q('Vì sao hình gần vuông thì diện tích lớn hơn?', 'Why is the area bigger when the shape is closer to a square?'), items: [
            q('Dây dài 12 cm, nên dài + rộng luôn bằng 6.', 'The rope is 12 cm, so length + width is always 6.'),
            q('Bắt đầu từ hình 5 × 1: chỉ một hàng 5 ô. Diện tích 5.', 'Start with 5 × 1: just one row of 5 squares. The area is 5.'),
            q('Bớt 1 ô ở chiều dài, thêm 1 ô ở chiều rộng. Thành hình 4 × 2.', 'Take 1 off the length and add 1 to the width. It becomes 4 × 2.'),
            q('Hàng cũ mất 1 ô, nhưng có thêm một hàng mới 4 ô. Được 8 ô, hơn trước 3 ô.', 'The old row loses 1 square, but a new row of 4 appears. That is 8 squares, 3 more than before.'),
            q('Đổi tiếp thành 3 × 3: hai hàng cũ mất 2 ô, hàng mới có 3 ô. Được 9 ô, hơn trước 1 ô.', 'Change again to 3 × 3: two old rows lose 2 squares, the new row has 3. That is 9 squares, 1 more.'),
            q('Đổi nữa thành 2 × 4 thì lại chỉ còn 8 ô. Dài và rộng càng gần nhau, diện tích càng lớn.', 'Change once more to 2 × 4 and it drops back to 8. The closer length and width are, the bigger the area.')
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Diện tích 12 cm² cũng là 12 cm.”** Không đúng! cm đo độ dài, như một đoạn dây. cm² đếm ô vuông phủ kín hình. Hai đơn vị này khác nhau.', '**“An area of 12 cm² is also 12 cm.”** Not true! cm measures a length, like a piece of string. cm² counts the squares that cover a shape. The two units are different.') },
          { type: 'callout', kind: 'tip', text: q('Hình vuông là hình chữ nhật có 4 cạnh bằng nhau. Chu vi hình vuông cạnh 3 cm là 3 × 4 = 12 cm. Diện tích là 3 × 3 = 9 cm².', 'A square is a rectangle with 4 equal sides. The perimeter of a square with sides of 3 cm is 3 × 4 = 12 cm. Its area is 3 × 3 = 9 cm².') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: Hình chữ nhật ở giữa. Chu vi: đường viền, đo bằng cm, (dài + rộng) × 2. Diện tích: đếm ô vuông, đo bằng cm², dài × rộng. Cùng chu vi có thể khác diện tích. Hình vuông là hình chữ nhật đặc biệt.', 'Diagram: a rectangle in the middle. Perimeter: the border in cm, (length + width) × 2. Area: count squares, in cm², length × width. The same perimeter can give different areas. A square is a special rectangle.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          q('Chu vi là độ dài đường bao quanh: (dài + rộng) × 2, đo bằng cm.', 'Perimeter is the length around: (length + width) × 2, in cm.'),
          q('Diện tích là số ô vuông 1 cm² phủ kín hình: dài × rộng, đo bằng cm².', 'Area is the number of 1 cm² squares that cover a shape: length × width, in cm².'),
          q('Cùng chu vi có thể khác diện tích. Chu vi lớn hơn chưa chắc diện tích lớn hơn.', 'The same perimeter can give different areas. A bigger perimeter does not always mean a bigger area.'),
          q('Hình vuông là hình chữ nhật có 4 cạnh bằng nhau.', 'A square is a rectangle with 4 equal sides.')
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('Các ô vuông xếp thành hàng và cột như mảng chấm. Đếm ô chính là phép nhân: diện tích = dài × rộng.', 'The squares sit in rows and columns like the dot arrays. Counting them is multiplication: area = length × width.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-which', type: 'mcq', kind: 'explain',
            prompt: q('Bố muốn rào quanh một mảnh vườn. Bố cần biết độ dài hàng rào. Bố tính gì?', 'Dad wants to fence round a garden. He needs the length of fence. What does he work out?'),
            options: [
              { text: q('Chu vi', 'The perimeter'), correct: true, feedback: q('Đúng! Hàng rào chạy quanh viền, đó là chu vi.', 'Yes! The fence runs round the border: that is the perimeter.') },
              { text: q('Diện tích', 'The area'), feedback: q('Diện tích cho biết chỗ trồng rau bên trong, không phải độ dài hàng rào.', 'The area tells the growing space inside, not the length of fence.') },
              { text: q('Cả hai giống nhau', 'Both are the same'), feedback: q('Hai thứ khác nhau: vườn A và B cùng hàng rào 12 m mà chỗ trồng rau khác nhau.', 'They are different: gardens A and B have the same 12 m fence but different growing space.') }
            ],
            explain: q('Viền là chu vi. Bên trong là diện tích.', 'The border is perimeter. The inside is area.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bi tính chu vi hình chữ nhật dài 6 cm, rộng 2 cm: “6 + 2 = 8 cm”. Bi sai ở đâu?', 'Bi works out the perimeter of a rectangle 6 cm long and 2 cm wide: “6 + 2 = 8 cm”. What is wrong?'),
            options: [
              { text: q('Bi chưa nhân 2. Đúng là (6 + 2) × 2 = 16 cm', 'Bi did not multiply by 2. It is (6 + 2) × 2 = 16 cm'), correct: true, feedback: q('Đúng! (6 + 2) × 2 = 16 cm.', 'Yes! (6 + 2) × 2 = 16 cm.') },
              { text: q('Bi phải nhân dài với rộng: 6 × 2 = 12 cm', 'Bi should multiply length by width: 6 × 2 = 12 cm'), feedback: q('6 × 2 = 12 là diện tích (12 cm²), không phải chu vi.', '6 × 2 = 12 is the area (12 cm²), not the perimeter.') },
              { text: q('Bi đúng, vì 8 cm là tổng hai cạnh', 'Bi is right, since 8 cm is the two sides added'), feedback: q('Con kiến đi một vòng qua 4 cạnh, mà 6 + 2 chỉ có 2 cạnh.', 'The ant passes 4 sides, but 6 + 2 covers only 2.') }
            ],
            explain: q('Đừng quên: chu vi gồm 4 cạnh.', 'Do not forget: the perimeter has 4 sides.') },

          { id: 'p-square', type: 'mcq', kind: 'explain',
            prompt: q('Hình vuông có cạnh 3 cm. Câu nào đúng?', 'A square has sides of 3 cm. Which sentence is right?'),
            options: [
              { text: q('Chu vi 12 cm, diện tích 9 cm²', 'Perimeter 12 cm, area 9 cm²'), correct: true, feedback: q('Đúng! Chu vi: 3 × 4 = 12 vì có 4 cạnh bằng nhau. Diện tích: 3 hàng, mỗi hàng 3 ô, 3 × 3 = 9.', 'Yes! Perimeter: 3 × 4 = 12 because there are 4 equal sides. Area: 3 rows of 3 squares, 3 × 3 = 9.') },
              { text: q('Chu vi 12 cm, diện tích 12 cm²', 'Perimeter 12 cm, area 12 cm²'), feedback: q('Chu vi đúng. Nhưng diện tích là 3 hàng, mỗi hàng 3 ô: 3 × 3 = 9, chứ không phải 3 × 4.', 'The perimeter is right. But the area is 3 rows of 3 squares: 3 × 3 = 9, not 3 × 4.') },
              { text: q('Chu vi 6 cm, diện tích 9 cm²', 'Perimeter 6 cm, area 9 cm²'), feedback: q('3 + 3 = 6 mới đi hết 2 cạnh. Hình vuông có 4 cạnh, nên chu vi là 3 × 4.', '3 + 3 = 6 covers only 2 sides. A square has 4 sides, so the perimeter is 3 × 4.') }
            ],
            explain: q('Hình vuông: chu vi = cạnh × 4, diện tích = cạnh × cạnh.', 'Square: perimeter = side × 4, area = side × side.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Hình chữ nhật dài 3 cm, rộng 2 cm có diện tích 6 cm². Kéo dài ra thành 6 cm (rộng vẫn 2 cm). Diện tích thế nào?', 'A rectangle 3 cm long and 2 cm wide has area 6 cm². Stretch it to 6 cm long (still 2 cm wide). What happens to the area?'),
            options: [
              { text: q('Gấp đôi: 12 cm²', 'It doubles: 12 cm²'), correct: true, feedback: q('Đúng! Mỗi hàng có 6 ô thay vì 3, mà vẫn 2 hàng: 6 × 2 = 12.', 'Yes! Each row has 6 squares instead of 3, still 2 rows: 6 × 2 = 12.') },
              { text: q('Vẫn 6 cm²', 'Still 6 cm²'), feedback: q('Hình dài ra thì có thêm ô. Hãy kéo thử ở máy.', 'The shape gets longer, so there are more squares. Try it in the lab.') },
              { text: q('Thêm 3: thành 9 cm²', 'It grows by 3: 9 cm²'), feedback: q('Thêm 3 cm vào chiều dài thì thêm 3 ô ở mỗi hàng, mà có 2 hàng, nên thêm 6 ô.', 'Adding 3 cm of length adds 3 squares in each row, and there are 2 rows, so 6 more squares.') }
            ],
            explain: q('Dài gấp đôi thì diện tích gấp đôi (khi chiều rộng không đổi).', 'Double the length gives double the area (if the width stays the same).') },

          { id: 'p-sort', type: 'classify', kind: 'real-world',
            prompt: q('Việc nào cần tính chu vi, việc nào cần tính diện tích?', 'Which jobs need the perimeter and which need the area?'),
            buckets: [ { id: 'peri', label: q('Chu vi (độ dài viền)', 'Perimeter (length of border)') }, { id: 'area', label: q('Diện tích (ô bên trong)', 'Area (squares inside)') } ],
            items: [
              { text: q('Mua dây viền quanh tấm thảm', 'Buying ribbon to edge a rug'), bucket: 'peri', feedback: q('Dây chạy quanh mép, nên cần chu vi.', 'The ribbon runs round the edge, so we need the perimeter.') },
              { text: q('Lát gạch kín nền nhà', 'Tiling the whole floor'), bucket: 'area', feedback: q('Gạch phủ kín phần bên trong: cần diện tích.', 'Tiles cover the inside: we need the area.') },
              { text: q('Rào xung quanh vườn rau', 'Fencing round a vegetable garden'), bucket: 'peri', feedback: q('Hàng rào chạy quanh viền: chu vi.', 'The fence runs round the border: perimeter.') },
              { text: q('Sơn kín một bức tường', 'Painting a whole wall'), bucket: 'area', feedback: q('Sơn phủ kín mặt tường: diện tích.', 'Paint covers the wall: area.') },
              { text: q('Chạy một vòng quanh sân trường', 'Running once round the playground'), bucket: 'peri', feedback: q('Quãng đường chạy là độ dài quanh sân: chu vi.', 'The running distance is the length round the field: perimeter.') },
              { text: q('Phủ kín tờ giấy bằng ô vuông nhỏ', 'Covering a sheet of paper with small squares'), bucket: 'area', feedback: q('Phủ kín bên trong: diện tích.', 'Covering the inside: area.') }
            ],
            explain: q('Quanh mép là chu vi. Phủ kín là diện tích.', 'Round the edge is perimeter. Covering is area.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            prompt: q('Một hình chữ nhật có 3 hàng ô, mỗi hàng 5 ô. Phép tính nhanh nhất để tìm số ô là gì?', 'A rectangle has 3 rows of 5 squares. What is the quickest way to find the number of squares?'),
            options: [
              { text: q('5 × 3', '5 × 3'), correct: true, feedback: q('Đúng! Giống mảng chấm ở bài nhân: 5 ô được lấy 3 lần (3 hàng). Kết quả 15 ô.', 'Yes! Like the dot arrays in the multiplication lesson: 5 squares taken 3 times (3 rows). That makes 15 squares.') },
              { text: q('5 + 3', '5 + 3'), feedback: q('Cộng chỉ cho 8, ít hơn số ô thật. Các hàng bằng nhau nên ta nhân.', 'Adding gives only 8, fewer than the real squares. The rows are equal, so we multiply.') },
              { text: q('5 : 3', '5 ÷ 3'), feedback: q('Chia là chia nhóm, không phải gộp nhóm. Ở đây ta gộp 3 hàng bằng nhau.', 'Dividing splits things. Here we join 3 equal rows.') }
            ],
            explain: q('Đếm ô theo hàng và cột chính là phép nhân.', 'Counting squares by rows and columns is multiplication.') },

          { id: 'p-number', type: 'numeric', kind: 'compute',
            prompt: q('Hình chữ nhật dài 7 cm, rộng 3 cm. Chu vi là bao nhiêu xăng-ti-mét?', 'A rectangle is 7 cm long and 3 cm wide. What is its perimeter in centimetres?'),
            answer: 20, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 10, feedback: q('10 là 7 + 3: mới đi 2 cạnh. Còn hai cạnh nữa.', '10 is 7 + 3: only 2 sides. Two more to go.') },
              { value: 21, feedback: q('21 là 7 × 3: đó là diện tích (21 cm²), không phải chu vi.', '21 is 7 × 3: that is the area (21 cm²), not the perimeter.') }
            ],
            wrongFeedback: q('Con kiến đi qua 4 cạnh: 7, 3, 7, 3. Cộng lại xem.', 'The ant passes 4 sides: 7, 3, 7, 3. Add them up.'),
            explain: q('(7 + 3) × 2 = 20 cm.', '(7 + 3) × 2 = 20 cm.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Cả ba hình chữ nhật đều có chu vi 12 cm. Xếp theo diện tích từ BÉ đến LỚN:', 'All three rectangles have a 12 cm perimeter. Put them in order of area, SMALLEST first:'),
            items: [
              { text: q('Dài 5 cm, rộng 1 cm', '5 cm long, 1 cm wide') },
              { text: q('Dài 4 cm, rộng 2 cm', '4 cm long, 2 cm wide') },
              { text: q('Dài 3 cm, rộng 3 cm', '3 cm long, 3 cm wide') }
            ],
            wrongFeedback: q('Tính từng hình: dài × rộng. 5 × 1 là bao nhiêu? 4 × 2? 3 × 3?', 'Work each one out: length × width. What is 5 × 1? 4 × 2? 3 × 3?'),
            explain: q('5 × 1 = 5, 4 × 2 = 8, 3 × 3 = 9. Hình càng gần vuông thì diện tích càng lớn.', '5 × 1 = 5, 4 × 2 = 8, 3 × 3 = 9. The closer to a square, the bigger the area.') }
        ]
      },

      apply: {
        intro: q('Chu vi và diện tích có trong sân vườn, nhà cửa, trường học. Mỗi lần hãy hỏi: **cần đường viền hay cần phủ kín?** Ở đây ô vuông có cạnh 1 m. Lớp sau con sẽ gọi nó là mét vuông (m²).', 'Perimeter and area are in gardens, homes and schools. Each time ask: **do we need the border or the covering?** Here each square has sides of 1 m. In later grades you will call it a square metre (m²).'),
        figure: { svg: figGarden,
          alt: q('Hai mảnh vườn cùng 12 m hàng rào: vườn A dài 5 m rộng 1 m, vườn B vuông 3 m mỗi cạnh.', 'Two gardens with the same 12 m of fence: garden A is 5 m by 1 m, garden B is a 3 m square.'),
          caption: q('Cùng hàng rào, khác chỗ trồng rau.', 'Same fence, different growing space.') },
        questions: [
          { id: 'a-garden', type: 'mcq', kind: 'real-world',
            prompt: q('Nhìn lại hai mảnh vườn. Vườn A (5 m × 1 m) và vườn B (3 m × 3 m). Mảnh nào có chỗ trồng rau rộng hơn, và vì sao?', 'Look at the two gardens again. Garden A (5 m × 1 m) and garden B (3 m × 3 m). Which has more growing space, and why?'),
            options: [
              { text: q('Vườn B: được 9 ô vuông, vườn A chỉ được 5 ô', 'Garden B: it holds 9 squares, garden A only 5'), correct: true, feedback: q('Đúng! 3 × 3 = 9 còn 5 × 1 = 5. Hàng rào bằng nhau nhưng diện tích khác.', 'Yes! 3 × 3 = 9 and 5 × 1 = 5. The fence is equal but the area is not.') },
              { text: q('Vườn A, vì nó dài hơn nên rộng hơn', 'Garden A, because it is longer so it is bigger'), feedback: q('Dài nhưng chỉ có 1 hàng ô, nên chỉ được 5 ô. Vườn B có 3 hàng.', 'Long but only 1 row of squares, so just 5 squares. Garden B has 3 rows.') },
              { text: q('Bằng nhau, vì cùng 12 m hàng rào', 'Equal, because both use 12 m of fence'), feedback: q('Chu vi bằng nhau chưa chắc diện tích bằng nhau. Con xem lại ba hình cùng chu vi 12 cm.', 'Equal perimeters do not mean equal areas. Look again at the three shapes with a 12 cm perimeter.') }
            ],
            explain: q('Cùng chu vi, hình gần vuông có diện tích lớn hơn.', 'With the same perimeter, a shape closer to a square has more area.') },

          { id: 'a-fence', type: 'numeric', kind: 'real-world',
            prompt: q('Sân trường hình chữ nhật dài 20 m, rộng 10 m. Chạy một vòng quanh sân được bao nhiêu mét?', 'A school field is a rectangle 20 m long and 10 m wide. How many metres is one run round it?'),
            answer: 60, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 30, feedback: q('30 là 20 + 10, mới có 2 cạnh. Một vòng đi qua 4 cạnh.', '30 is 20 + 10, only 2 sides. A lap passes 4 sides.') },
              { value: 200, feedback: q('200 là 20 × 10, tức là diện tích (200 ô vuông cạnh 1 m). Chạy một vòng quanh là chu vi.', '200 is 20 × 10, the area (200 squares with 1 m sides). A run round is the perimeter.') }
            ],
            wrongFeedback: q('Một vòng đi qua 20, 10, 20, 10. Cộng lại xem.', 'One lap passes 20, 10, 20, 10. Add them.'),
            explain: q('(20 + 10) × 2 = 60 m.', '(20 + 10) × 2 = 60 m.') },

          { id: 'a-tiles', type: 'mcq', kind: 'real-world',
            prompt: q('Sàn phòng chơi dài 4 m, rộng 3 m. Mỗi tấm xốp lót sàn là ô vuông cạnh 1 m. Cần mấy tấm để lót kín?', 'A playroom floor is 4 m long and 3 m wide. Each foam mat is a square with 1 m sides. How many mats cover it?'),
            options: [
              { text: q('12 tấm', '12 mats'), correct: true, feedback: q('Đúng! 3 hàng, mỗi hàng 4 tấm: 4 × 3 = 12.', 'Yes! 3 rows of 4 mats: 4 × 3 = 12.') },
              { text: q('14 tấm', '14 mats'), feedback: q('14 là chu vi (4 + 3) × 2. Lót sàn là phủ bên trong, cần diện tích.', '14 is the perimeter (4 + 3) × 2. Covering a floor fills the inside, so we need the area.') },
              { text: q('7 tấm', '7 mats'), feedback: q('7 là 4 + 3. Hàng nào cũng cần đủ tấm nên phải nhân.', '7 is 4 + 3. Every row needs its mats, so we multiply.') }
            ],
            explain: q('Lót kín sàn: diện tích = dài × rộng.', 'Covering a floor: area = length × width.') },

          { id: 'a-units', type: 'mcq', kind: 'explain',
            prompt: q('Một tờ giấy dài 5 cm, rộng 2 cm. Câu nào viết đúng đơn vị?', 'A card is 5 cm long and 2 cm wide. Which sentence uses the right units?'),
            options: [
              { text: q('Chu vi 14 cm, diện tích 10 cm²', 'Perimeter 14 cm, area 10 cm²'), correct: true, feedback: q('Đúng! Chu vi là độ dài (cm), diện tích là số ô vuông (cm²).', 'Yes! Perimeter is a length (cm), area counts squares (cm²).') },
              { text: q('Chu vi 14 cm², diện tích 10 cm', 'Perimeter 14 cm², area 10 cm'), feedback: q('Hai đơn vị bị đảo. Chu vi là độ dài nên là cm.', 'The units are swapped. Perimeter is a length, so cm.') },
              { text: q('Chu vi 14 cm, diện tích 10 cm', 'Perimeter 14 cm, area 10 cm'), feedback: q('Diện tích đếm ô vuông nên viết cm² (có số 2 nhỏ).', 'Area counts squares, so we write cm² (with the small 2).') }
            ],
            explain: q('Độ dài: cm. Diện tích: cm².', 'Length: cm. Area: cm².') }
        ],
        mission: q('Lấy giấy kẻ ô. Vẽ hình chữ nhật dài 4 ô, rộng 3 ô. Đếm ô bên trong: được 12. Đếm cạnh ô quanh viền: được 14. Giờ vẽ hình chữ nhật khác cũng có 14 cạnh ô quanh viền, ví dụ 6 × 1 hoặc 5 × 2. Đếm ô bên trong: có bằng 12 không? Rồi lấy thước đo mặt bàn hoặc quyển vở, tính chu vi bằng cm.', 'Take squared paper. Draw a rectangle 4 squares long and 3 wide. Count the squares inside: 12. Count the square sides along the border: 14. Now draw another rectangle with 14 border sides too, such as 6 × 1 or 5 × 2. Count the squares inside: is it 12? Then use a ruler to measure a table top or a notebook, and work out its perimeter in cm.')
      },

      review: {
        cards: [
          { id: 'peri', front: q('Chu vi là gì? Đo bằng đơn vị nào?', 'What is perimeter? Which unit measures it?'),
            back: q('Độ dài đường bao quanh hình. Đo bằng cm hoặc m.', 'The length round a shape. Measured in cm or m.'),
            figure: { svg: figBorder, alt: q('Kiến bò một vòng quanh hình chữ nhật 4 × 3: 14 cm.', 'An ant walks round a 4 by 3 rectangle: 14 cm.') } },
          { id: 'area', front: q('Diện tích là gì? Đo bằng đơn vị nào?', 'What is area? Which unit measures it?'),
            back: q('Số ô vuông 1 cm² phủ kín hình. Đo bằng cm².', 'The number of 1 cm² squares that cover a shape. Measured in cm².') },
          { id: 'peri-formula', front: q('Chu vi hình chữ nhật tính thế nào? Vì sao nhân 2?', 'How do you find the perimeter of a rectangle? Why times 2?'),
            back: q('(dài + rộng) × 2. Có 2 cạnh dài và 2 cạnh rộng.', '(length + width) × 2. There are 2 long and 2 short sides.') },
          { id: 'area-formula', front: q('Diện tích hình chữ nhật tính thế nào? Vì sao nhân?', 'How do you find the area of a rectangle? Why multiply?'),
            back: q('Dài × rộng. Các ô xếp thành hàng và cột như mảng, đếm là nhân.', 'Length × width. The squares form rows and columns like an array, so counting is multiplying.') },
          { id: 'same-peri', front: q('Hai hình cùng chu vi có cùng diện tích không? Cho ví dụ.', 'Do two shapes with the same perimeter have the same area? Give an example.'),
            back: q('Không chắc. Chu vi 12 cm: 5 × 1 có diện tích 5, 3 × 3 có diện tích 9.', 'Not always. Perimeter 12 cm: 5 × 1 has area 5, 3 × 3 has area 9.'),
            figure: { svg: figSame, alt: q('Ba hình chữ nhật cùng chu vi 12 cm, diện tích 5, 8 và 9.', 'Three rectangles with a 12 cm perimeter and areas 5, 8 and 9.') } },
          { id: 'units', front: q('Vì sao diện tích viết cm² còn chu vi viết cm?', 'Why is area in cm² but perimeter in cm?'),
            back: q('Chu vi là độ dài. Diện tích đếm ô vuông 1 cm × 1 cm.', 'Perimeter is a length. Area counts squares of 1 cm × 1 cm.') },
          { id: 'square', front: q('Hình vuông có phải hình chữ nhật không?', 'Is a square a rectangle?'),
            back: q('Có. Nó là hình chữ nhật có 4 cạnh bằng nhau.', 'Yes. It is a rectangle with 4 equal sides.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
