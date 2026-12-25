/* Lesson: m9-frequency — Tần số, tần số tương đối, ghép nhóm và biểu đồ (Toán 9, Chương VII).
 * Nâng cấp v2: đối chiếu Chương trình GDPT 2018 môn Toán lớp 9 (bảng tần số, tần số tương đối, ghép nhóm; biểu đồ cột, quạt tròn, đoạn thẳng).
 * Every data set here is invented for this lesson (the texts say "giả sử"). Every bar, slice and strip is drawn from the data below. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var q = function (vi, en) { return { vi: vi, en: en }; };
  var search = function (term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); };
  var INK = '#0f172a', LINE = '#475569', BLUE = '#1e3a8a', AMBER = '#92400e', GREEN = '#166534', RED = '#b91c1c';
  var FILL = ['#bfdbfe', '#fed7aa', '#bbf7d0'], EDGE = ['#1d4ed8', '#c2410c', '#15803d'], TEXT = [BLUE, AMBER, GREEN];

  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function rect(cls, x, y, w, h, fill, line) { return '<rect class="' + cls + '" x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(h) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
  function path(d, color, w) { return '<path d="' + d + '" fill="none" stroke="' + (color || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }

  /* Hook: numbers of cyclists, 7 units for 1 student. */
  function wheel(x) { return '<circle cx="' + x + '" cy="186" r="17" fill="none" stroke="#475569" stroke-width="4"/>'; }
  var picHook = card(lab(200, 32, 'Số bạn đi xe đạp', 'Students who cycle') +
    rect('bar', 70, 215 - 18 * 7, 60, 18 * 7, FILL[0], EDGE[0]) + rect('bar', 270, 215 - 15 * 7, 60, 15 * 7, FILL[1], EDGE[1]) + path('M40,215 H360', INK) +
    same(100, 79, '18', BLUE) + same(300, 100, '15', AMBER) + wheel(177) + wheel(225) + path('M177,186 L190,160 H214 L200,186 Z M225,186 L212,150 H222 M190,160 L187,150 M180,150 H194', '#475569', 4) +
    lab(100, 243, '9A: 45 bạn', '9A: 45 students', BLUE) + lab(300, 243, '9B: 30 bạn', '9B: 30 students', AMBER), 280);

  /* Breakfast of 20 students. */
  var FOOD = [12, 5, 3], FOODS = [['phở', 'noodles'], ['xôi', 'sticky rice'], ['bánh mì', 'bread']];
  var picCount = card(FOOD.map(function (m, k) {
    var x = 80 + 120 * k, s = '';
    for (var i = 0; i < m; i++) s += '<circle class="dot' + k + '" cx="' + x + '" cy="' + (200 - 13 * i) + '" r="6" fill="' + FILL[k] + '" stroke="' + EDGE[k] + '" stroke-width="2"/>';
    return s + same(x, 200 - 13 * m - 4, 'm = ' + m, TEXT[k]) + lab(x, 238, FOODS[k][0], FOODS[k][1], TEXT[k]);
  }).join('') + path('M20,211 H380', INK), 274);

  /* A strip of 20 equal cells. */
  var picStrip = (function () {
    var s = '', at = 0;
    FOOD.forEach(function (m, k) {
      for (var i = 0; i < m; i++) s += '<rect class="cell' + k + '" x="' + (30 + 17 * (at + i)) + '" y="56" width="17" height="44" fill="' + FILL[k] + '" stroke="' + EDGE[k] + '" stroke-width="1.5"/>';
      var mid = 30 + 17 * (at + m / 2);
      s += same(mid, 42, m + '/20', TEXT[k]) + same(mid, 132, m * 5 + '%', TEXT[k]);
      at += m;
    });
    return card(s + path('M30,146 V160 H370 V146', INK) + same(200, 190, '100%'), 206);
  })();

  /* Pie chart: each angle is 360° · f, clockwise from 12 o'clock. */
  var picPie = (function () {
    var cx = 200, cy = 126, R = 88, a = 0, s = '';
    FOOD.forEach(function (m, k) {
      var f = m / 20, b = a + 360 * f, p = S.onCircle(cx, cy, R, a), z = S.onCircle(cx, cy, R, b), mid = S.onCircle(cx, cy, k === 2 ? R + 32 : 54, (a + b) / 2);
      s += '<path class="slice" d="M' + cx + ',' + cy + ' L' + p.x + ',' + p.y + ' A' + R + ',' + R + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + z.x + ',' + z.y + ' Z" fill="' + FILL[k] + '" stroke="' + EDGE[k] + '" stroke-width="2.5"/>' +
        same(mid.x, r2(mid.y + 8), f * 100 + '%', TEXT[k]);
      a = b;
    });
    return card(s + same(200, 248, '360° · 25% = 90°', AMBER), 264);
  })();

  /* A plant exactly on the edge of two groups, 40 units for 1 cm. */
  var picEdge = card(rect('left', 40, 72, 160, 54, FILL[0], EDGE[0]) + rect('right', 200, 72, 160, 54, FILL[1], EDGE[1]) + same(120, 107, '[8; 12)', BLUE) + same(280, 107, '[12; 16)', AMBER) +
    '<circle cx="200" cy="38" r="9" fill="#15803d"/>' + same(180, 46, '12 cm', GREEN, 23, 'end') + S.arrow(215, 38, 262, 62, '#c2410c', 4) +
    [8, 12, 16].map(function (v) { return same(40 + 40 * (v - 8), 156, String(v)); }).join(''), 172);

  /* Heights of 20 bean plants, groups 4 cm wide. */
  var PLANT = { from: 8, width: 4, m: [3, 8, 6, 3] };
  var picTable = (function () {
    var s = '', y = 70;
    s += lab(92, 34, 'Cao (cm)', 'Height (cm)') + same(230, 44, 'm') + same(325, 44, 'f') + path('M16,' + y + ' H384', INK);
    PLANT.m.forEach(function (m, i) {
      var a = PLANT.from + i * PLANT.width;
      s += same(92, y + 27, '[' + a + '; ' + (a + PLANT.width) + ')', BLUE) + same(230, y + 27, String(m)) + same(325, y + 27, m * 5 + '%', AMBER);
      y += 38; s += path('M16,' + y + ' H384', '#94a3b8', 1.5);
    });
    return card(s + lab(92, y + 26, 'Tổng', 'Total') + same(230, y + 32, String(sum(PLANT.m))) + same(325, y + 32, sum(PLANT.m) * 5 + '%', AMBER) + path('M168,16 V' + (y + 54) + ' M278,16 V' + (y + 54), '#94a3b8', 1.5), y + 66);
  })();

  /** Touching columns: x0 left end, u units for 1 on the axis, h units for 1%. */
  function columns(o) {
    var s = '', w = o.width * o.u;
    o.f.forEach(function (f, i) {
      s += rect('bar', o.x0 + i * w, o.base - f * o.h, w, f * o.h, o.pale ? '#e0f2fe' : FILL[i % 2], o.pale ? '#7dd3fc' : EDGE[i % 2]);
      if (!o.pale) s += same(r2(o.x0 + (i + 0.5) * w), r2(o.base - f * o.h - 10), f + '%', TEXT[i % 2]);
    });
    s += path('M' + (o.x0 - 14) + ',' + o.base + ' H' + (o.x0 + o.f.length * w + 14), INK);
    if (!o.pale) for (var i = 0; i <= o.f.length; i++) s += same(o.x0 + i * w, o.base + 28, String(o.from + i * o.width));
    return s;
  }
  var PF = PLANT.m.map(function (m) { return m * 100 / 20; });
  var picColumns = card(columns({ x0: 56, u: 18, width: 4, from: 8, f: PF, h: 3, base: 166 }) + lab(200, 224, 'Chiều cao (cm)', 'Height (cm)'), 260);
  var picPolygon = (function () {
    var p = PF.map(function (f, i) { return [56 + 72 * i + 36, 146 - 3 * f]; });
    return card(columns({ x0: 56, u: 18, width: 4, from: 8, f: PF, h: 3, base: 146, pale: true }) + '<polyline class="poly" points="' + p.map(function (v) { return v.join(','); }).join(' ') + '" fill="none" stroke="#b91c1c" stroke-width="4"/>' +
      p.map(function (v, i) { return '<circle class="pt" cx="' + v[0] + '" cy="' + v[1] + '" r="6.5" fill="#b91c1c"/>' + same(v[0], 174, String(10 + 4 * i), RED); }).join('') + same(200, 216, '(8 + 12) : 2 = 10', RED), 234);
  })();

  /* p2: ways of going to school, 25 students; the last share is wrong on purpose. */
  var picP2 = (function () {
    var rows = [['Đi bộ', 'Walking', 5, 20], ['Xe đạp', 'Bike', 10, 40], ['Xe buýt', 'Bus', 6, 24], ['Người nhà chở', 'Family ride', 4, 18]], s = same(248, 34, 'm') + same(334, 34, 'f'), y = 46;
    rows.forEach(function (r) {
      s += path('M12,' + y + ' H388', '#94a3b8', 1.5) + lab(108, y + 24, r[0], r[1], INK, 22) + same(248, y + 34, String(r[2])) + same(334, y + 34, r[3] + '%', AMBER);
      y += 56;
    });
    return card(s + path('M208,12 V' + (y - 4) + ' M286,12 V' + (y - 4), '#94a3b8', 1.5), y + 4);
  })();

  /* p5: the same four heights, with gaps and without. */
  var picP5 = card([50, 110, 80, 40].map(function (h, i) { return rect('gap', 24 + 40 * i, 150 - h, 26, h, FILL[0], EDGE[0]) + rect('touch', 220 + 40 * i, 150 - h, 40, h, FILL[1], EDGE[1]); }).join('') +
    path('M14,150 H190 M210,150 H390', INK) + same(97, 182, 'A', BLUE) + same(300, 182, 'B', AMBER), 198);

  /* Apply: travel times of 50 students, groups 10 minutes wide. */
  var picApply = card(columns({ x0: 44, u: 7.8, width: 10, from: 0, f: [24, 36, 28, 12], h: 3.6, base: 176 }) + lab(200, 234, 'Thời gian (phút)', 'Time (minutes)'), 270);

  KL.registerLesson({
    id: 'm9-frequency',
    version: 2,
    minutes: 30,
    summary: q('18 bạn đi xe đạp có chắc là nhiều hơn 15 bạn không? Con đếm, đổi ra phần trăm, chia nhóm rồi vẽ biểu đồ để so cho đúng.', 'Are 18 cyclists always more than 15? Count, turn counts into percentages, group the data and draw charts to compare fairly.'),
    terms: [
      { vi: 'Tần số (m)', en: 'Frequency (m)', note: q('Số lần một giá trị xuất hiện trong mẫu số liệu.', 'How many times a value appears in the data.') },
      { vi: 'Cỡ mẫu (n)', en: 'Sample size (n)', note: q('Số lượng số liệu trong mẫu, bằng tổng các tần số.', 'How many data values there are; the sum of all frequencies.') },
      { vi: 'Tần số tương đối (f)', en: 'Relative frequency (f)', note: q('Tần số chia cho cỡ mẫu, viết thành phần trăm: f = m : n · 100%.', 'Frequency divided by sample size, as a percentage: f = m : n · 100%.') },
      { vi: 'Nhóm [a; b)', en: 'Group [a; b)', note: q('Gồm các số x với a ≤ x < b: có lấy a, không lấy b.', 'All x with a ≤ x < b: a is in, b is not.') },
      { vi: 'Giá trị đại diện', en: 'Midpoint of a group', note: q('Số ở chính giữa nhóm: (a + b) : 2.', 'The number in the middle of the group: (a + b) : 2.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Bảng và biểu đồ tần số', en: 'Frequency tables and charts' }, url: 'https://www.youtube.com/watch?v=_lfh_SoX8H4' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tần số ghép nhóm', en: 'Grouped frequency' }, url: 'https://www.youtube.com/watch?v=XMXzfC3Lht0' },
      { kind: 'video', lang: 'vi', source: 'Thầy Lê Ngọc Diên - Toán THCS', verified: '2026-12-17', title: { vi: 'Tần số tương đối', en: 'Relative frequency' }, url: 'https://www.youtube.com/watch?v=GlY7wbWC384' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Frequency and relative frequency tables (Khan Academy)', 'Frequency and relative frequency tables (Khan Academy)'), url: search('Khan Academy relative frequency table histogram') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Histograms and frequency polygons explained', 'Histograms and frequency polygons explained'), url: search('grouped frequency histogram polygon midpoint') }
    ],
    steps: {
      hook: {
        scenario: q('Giả sử lớp 9A có 45 bạn, trong đó 18 bạn đi xe đạp đến trường. Lớp 9B có 30 bạn, trong đó 15 bạn đi xe đạp.', 'Suppose class 9A has 45 students and 18 of them cycle to school. Class 9B has 30 students and 15 of them cycle.'),
        figure: { svg: picHook, alt: q('Hai cột: lớp 9A có 18 bạn đi xe đạp trong 45 bạn, lớp 9B có 15 bạn trong 30 bạn.', 'Two bars: 18 cyclists out of 45 in class 9A, 15 out of 30 in class 9B.') },
        prompt: q('Ở lớp nào, đi xe đạp phổ biến hơn?', 'In which class is cycling more common?'),
        options: [
          { text: q('Ở lớp 9B', 'In class 9B') },
          { text: q('Ở lớp 9A', 'In class 9A') },
          { text: q('Hai lớp như nhau', 'The same in both') }
        ],
        answer: 0,
        reveal: q('Lớp 9A đông hơn nên số 18 chưa nói hết. 18 trong 45 bạn là 40%, còn 15 trong 30 bạn là 50%. Vậy ở lớp 9B đi xe đạp phổ biến hơn. Muốn so hai lớp khác sĩ số, con phải so phần trăm.', 'Class 9A is bigger, so 18 does not tell the whole story. 18 out of 45 is 40%, while 15 out of 30 is 50%. Cycling is more common in 9B. To compare classes of different sizes, compare percentages.')
      },
      explore: {
        intro: q('**Đếm vào nhóm:** gõ số lượng rồi mới kiểm tra. **Đoán biểu đồ:** chọn câu trả lời, hình mới đổi. Mỗi câu chỉ tính lần trả lời đầu tiên.', '**Count into groups:** type how many, then check. **Predict the chart:** choose an answer, then the picture changes. Only your first answer to each one counts.'),
        widget: 'm9-frequency/group-data',
        tasks: [
          { id: 'try-width-4', auto: true, text: q('Mở Đếm vào nhóm. Gõ đúng số lượng ngay lần đầu ở 3 nhóm khác nhau, mỗi nhóm rộng 4 phút.', 'Open Count into groups. Type the right number the first time for 3 different groups, each 4 minutes wide.') },
          { id: 'try-width-10', auto: true, text: q('Mở Đoán biểu đồ. Đoán đúng ngay lần đầu 4 câu khác nhau, trong đó có câu đổi sang nhóm rộng 10 phút.', 'Open Predict the chart. Get 4 different questions right the first time; some of them change to groups 10 minutes wide.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ số lần đến phần trăm', 'From counts to percentages'),
            items: [
              { svg: picCount, alt: q('Mỗi chấm là một bạn: 12 bạn ăn phở, 5 bạn ăn xôi, 3 bạn ăn bánh mì.', 'One dot for each student: 12 had noodles, 5 sticky rice, 3 bread.'), text: q('Giả sử 20 bạn kể món ăn sáng. Mỗi món được kể mấy lần, đó là tần số m của món ấy.', 'Suppose 20 students name their breakfast. How many times a dish is named is its frequency m.') },
              { svg: picStrip, alt: q('Dải 20 ô bằng nhau: 12 ô là 60%, 5 ô là 25%, 3 ô là 15%.', 'A strip of 20 equal cells: 12 cells are 60%, 5 are 25%, 3 are 15%.'), text: q('Chia dải 100% cho n = 20 bạn. Phần của mỗi món là tần số tương đối f = m : n · 100%.', 'Share a 100% strip among n = 20 students. Each dish gets its relative frequency f = m : n · 100%.') },
              { svg: picPie, alt: q('Hình quạt tròn: ba phần 60%, 25% và 15%; phần 25% là góc vuông.', 'A pie chart with parts of 60%, 25% and 15%; the 25% part is a right angle.'), text: q('Cuộn dải ấy thành hình tròn: 100% là 360°, nên mỗi quạt có số đo 360° · f.', 'Roll the strip into a circle: 100% is 360°, so each slice measures 360° · f.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tần số 8 không có nghĩa là 8%. Chỉ khi có đúng 100 số liệu thì hai số ấy mới trùng nhau.', 'A frequency of 8 does not mean 8%. The two match only when there are exactly 100 data values.') },
          {
            type: 'check',
            question: {
              id: 'm9fq-chk-1', type: 'mcq', kind: 'predict',
              prompt: q('Giả sử mỗi bạn trong lớp chọn một môn: đá cầu 14 bạn, bơi 12, cầu lông 8, cờ vua 6. Tần số tương đối của đá cầu là bao nhiêu?', 'Suppose each student in a class picks one sport: shuttlecock kicking 14, swimming 12, badminton 8, chess 6. What is the relative frequency of shuttlecock kicking?'),
              options: [
                { text: q('14%', '14%'), feedback: q('14 là số bạn. Lớp này có đủ 100 bạn không?', '14 is a number of students. Are there 100 students in this class?') },
                { text: q('35%', '35%'), correct: true, feedback: q('Đúng. Con đã tự tìm ra cỡ mẫu trước khi chia.', 'Right. You worked out the sample size before dividing.') },
                { text: q('40%', '40%'), feedback: q('Con cộng ra sĩ số rồi, nhưng chưa so số bạn đá cầu với sĩ số ấy.', 'You found the class size, but have not compared the 14 students with it.') },
                { text: q('54%', '54%'), feedback: q('Con vừa so với các bạn chọn môn khác. Phải so với cả lớp, tính cả các bạn đá cầu.', 'You compared with those who chose other sports. Compare with the whole class, these 14 included.') }
              ],
              explain: q('Cỡ mẫu n = 14 + 12 + 8 + 6 = 40. Vậy f = 14 : 40 · 100% = 35%.', 'The sample size is n = 14 + 12 + 8 + 6 = 40. So f = 14 : 40 · 100% = 35%.')
            }
          },
          {
            type: 'chain',
            title: q('Từ số đo đến biểu đồ ghép nhóm', 'From measurements to a grouped chart'),
            items: [
              { svg: picEdge, alt: q('Cây cao đúng 12 cm ở ranh giới hai nhóm, mũi tên chỉ sang nhóm [12; 16).', 'A plant exactly 12 cm tall on the edge of two groups; the arrow points to [12; 16).'), text: q('Số đo hiếm khi trùng nhau nên con gom thành nhóm. Nhóm [a; b) lấy a, không lấy b.', 'Measurements rarely repeat, so put them into groups. The group [a; b) takes a but not b.') },
              { svg: picTable, alt: q('Bảng chiều cao 20 cây đậu: bốn nhóm có 3, 8, 6, 3 cây, ứng với 15%, 40%, 30%, 15%.', 'Heights of 20 bean plants: four groups of 3, 8, 6 and 3 plants, or 15%, 40%, 30% and 15%.'), text: q('Giả sử đo 20 cây đậu. Đếm m của từng nhóm rồi tính f, con có bảng ghép nhóm.', 'Suppose you measure 20 bean plants. Count m for each group, then work out f: that is the grouped table.') },
              { svg: picColumns, alt: q('Bốn cột sát nhau từ 8 đến 24 cm, cao 15%, 40%, 30%, 15%.', 'Four touching columns from 8 to 24 cm, with heights 15%, 40%, 30% and 15%.'), text: q('Hết nhóm này là sang ngay nhóm kia nên các cột đứng sát nhau. Cột cao theo f.', 'One group ends where the next begins, so the columns touch. Each height shows f.') },
              { svg: picPolygon, alt: q('Bốn điểm ở giữa bốn nhóm, tại 10, 14, 18 và 22, nối thành đường gấp khúc.', 'Four points in the middle of the groups, at 10, 14, 18 and 22, joined by line segments.'), text: q('Vẽ dạng đoạn thẳng thì mỗi nhóm chỉ còn một điểm, đặt ở giá trị đại diện (a + b) : 2.', 'In a line chart each group becomes one point, placed at the midpoint (a + b) : 2.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Số đo ở ranh giới không được ghi vào cả hai nhóm. Ghi như thế, một cây bị đếm hai lần và tổng vượt quá n.', 'A value on the edge must not go into both groups. That counts one plant twice, and the total goes over n.') },
          { type: 'callout', kind: 'tip', text: q('Các f cộng lại phải được 100%. Nếu đã làm tròn thì có thể lệch chút xíu, như 33,3% + 33,3% + 33,3% = 99,9%.', 'All the f values must add up to 100%. After rounding, they may be slightly off, as in 33.3% + 33.3% + 33.3% = 99.9%.') },
          {
            type: 'check',
            question: {
              id: 'm9fq-chk-2', type: 'mcq', kind: 'predict',
              prompt: q('Trong một bảng ghép nhóm, nhóm [12; 18) có tần số tương đối 35%. Trên biểu đồ dạng đoạn thẳng, con chấm điểm nào cho nhóm này?', 'In a grouped table, the group [12; 18) has a relative frequency of 35%. Which point do you mark for it in the line chart?'),
              options: [
                { text: q('(12; 35)', '(12; 35)'), feedback: q('Ở 12 mới là mép trái của nhóm. Các số liệu trong nhóm nằm về cả hai phía của điểm này chưa?', '12 is only the left edge. Do the data in this group lie on both sides of that point?') },
                { text: q('(15; 35)', '(15; 35)'), correct: true, feedback: q('Đúng. Điểm nằm giữa nhóm và cao bằng cột của nhóm.', 'Right. The point is in the middle of the group, as high as its column.') },
                { text: q('(18; 35)', '(18; 35)'), feedback: q('Số 18 còn không thuộc nhóm này. Con xem lại dấu ngoặc tròn.', '18 is not even in this group. Look at the round bracket again.') },
                { text: q('(6; 35)', '(6; 35)'), feedback: q('6 là độ rộng của nhóm, không phải một chỗ nằm trong nhóm.', '6 is the width of the group, not a place inside it.') }
              ],
              explain: q('Giá trị đại diện là (12 + 18) : 2 = 15. Chiều cao là 35. Vậy chấm điểm (15; 35).', 'The midpoint is (12 + 18) : 2 = 15. The height is 35. So mark (15; 35).')
            }
          }
        ]
      },
      summary: {
        figure: { svg: picTable, alt: q('Bảng ghép nhóm chiều cao 20 cây đậu, có cột m, cột f và dòng tổng.', 'Grouped table of 20 plant heights with columns m and f and a total row.') },
        keyPoints: [
          { svg: picStrip, alt: q('Dải 20 ô', 'A strip of 20 cells'), text: q('Tần số tương đối f = m : n · 100%.', 'Relative frequency: f = m : n · 100%.') },
          { svg: picPie, alt: q('Hình quạt tròn', 'A pie chart'), text: q('Quạt của mỗi giá trị có số đo 360° · f.', 'The slice for each value measures 360° · f.') },
          { svg: picEdge, alt: q('Số 12 thuộc nhóm bên phải', '12 goes to the right-hand group'), text: q('Nhóm [a; b): lấy a, không lấy b.', 'Group [a; b): a is in, b is not.') },
          { svg: picPolygon, alt: q('Cột và đường nối các điểm giữa nhóm', 'Columns and a line through the midpoints'), text: q('Cột ghép nhóm sát nhau; dạng đoạn thẳng nối các điểm giữa nhóm.', 'Grouped columns touch; the line chart joins the midpoints.') }
        ],
        links: [
          { lesson: 'm8-data-charts', note: q('Ở lớp 8 con đã phân biệt số liệu rời rạc và số liệu liên tục. Số liệu liên tục rất hay phải chia nhóm.', 'In grade 8 you told discrete data from continuous data. Continuous data very often needs grouping.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm9fq-p1', type: 'mcq', kind: 'compute',
            prompt: q('Giả sử 8 bạn chạy 60 m hết số giây như sau: 8,0; 8,4; 8,5; 8,5; 8,9; 9,0; 9,3; 9,6. Tần số tương đối của nhóm [8,5; 9,0) là bao nhiêu?', 'Suppose 8 students run 60 m in these times, in seconds: 8.0; 8.4; 8.5; 8.5; 8.9; 9.0; 9.3; 9.6. What is the relative frequency of the group [8.5; 9.0)?'),
            options: [
              { text: q('50%', '50%'), feedback: q('Con xem lại bạn chạy hết 9,0 giây. Bạn ấy thuộc nhóm này hay nhóm sau?', 'Look at the student with 9.0 seconds. Is that this group or the next one?') },
              { text: q('37,5%', '37.5%'), correct: true, feedback: q('Đúng. Con lấy 8,5 và để 9,0 sang nhóm sau.', 'Right. You kept 8.5 and left 9.0 to the next group.') },
              { text: q('25%', '25%'), feedback: q('Con xem lại hai đầu mút: dấu ngoặc nào lấy, dấu nào không lấy?', 'Check the two ends: which bracket includes its number and which does not?') },
              { text: q('12,5%', '12.5%'), feedback: q('Con mới đếm số nằm hẳn bên trong. Dấu ngoặc vuông nói gì về 8,5?', 'You counted only what is strictly inside. What does the square bracket say about 8.5?') }
            ],
            explain: q('Nhóm này gồm 8,5; 8,5 và 8,9, tức là 3 số. Vậy f = 3 : 8 · 100% = 37,5%.', 'The group holds 8.5, 8.5 and 8.9, so 3 values. Then f = 3 : 8 · 100% = 37.5%.')
          },
          {
            id: 'm9fq-p2', type: 'mcq', kind: 'find-error',
            figure: { svg: picP2, alt: q('Bảng: đi bộ 5 bạn, 20%; xe đạp 10 bạn, 40%; xe buýt 6 bạn, 24%; người nhà chở 4 bạn, 18%.', 'Table: walking 5, 20%; bike 10, 40%; bus 6, 24%; family ride 4, 18%.') },
            prompt: q('Giả sử hỏi 25 bạn, mỗi bạn nói một cách đến trường. Cột m đều đúng, nhưng cột f có đúng một ô sai. Ô sai ở dòng nào?', 'Suppose 25 students each name one way of getting to school. Column m is right, but exactly one cell in column f is wrong. Which row is it in?'),
            options: [
              { text: q('Người nhà chở', 'Family ride'), correct: true, feedback: q('Đúng. Cột f cộng lại được 102% nên chắc chắn có ô sai.', 'Right. Column f adds up to 102%, so one cell must be wrong.') },
              { text: q('Đi xe buýt', 'Taking the bus'), feedback: q('Mỗi bạn chiếm 4%. Con nhân thử với số bạn ở dòng này.', 'Each student is worth 4%. Multiply by the number in this row.') },
              { text: q('Đi xe đạp', 'Riding a bike'), feedback: q('So với dòng đi bộ, số bạn gấp đôi. Phần trăm có gấp đôi không?', 'This row has twice as many students as walking. Is the percentage twice as big?') },
              { text: q('Đi bộ đến trường', 'Walking to school'), feedback: q('5 bạn là một phần mấy của 25 bạn? Con đổi ra phần trăm rồi so.', 'What fraction of 25 is 5? Turn it into a percentage and compare.') }
            ],
            explain: q('4 : 25 · 100% = 16%, không phải 18%. Sửa lại thì 20% + 40% + 24% + 16% = 100%.', '4 : 25 · 100% = 16%, not 18%. After fixing it, 20% + 40% + 24% + 16% = 100%.')
          },
          {
            id: 'm9fq-p3', type: 'mcq', kind: 'compute',
            prompt: q('Giả sử 36 bạn bình chọn nơi dã ngoại, mỗi bạn chọn một nơi. Có 8 bạn chọn đi biển. Khi vẽ biểu đồ hình quạt tròn, quạt “đi biển” có số đo bao nhiêu độ?', 'Suppose 36 students vote for a trip, one place each. 8 of them choose the beach. In the pie chart, how many degrees is the “beach” slice?'),
            options: [
              { text: q('29°', '29°'), feedback: q('Con coi 8 bạn là 8% của hình tròn. Cả lớp có bao nhiêu bạn?', 'You treated 8 students as 8% of the circle. How many students are there in all?') },
              { text: q('80°', '80°'), correct: true, feedback: q('Đúng. Hình tròn được chia đều cho cả 36 bạn.', 'Right. The circle is shared equally among all 36 students.') },
              { text: q('8°', '8°'), feedback: q('Nếu mỗi bạn chỉ được 1° thì 36 bạn có lấp đầy hình tròn không?', 'If each student got only 1°, would 36 students fill the circle?') },
              { text: q('22°', '22°'), feedback: q('Khoảng 22 là số phần trăm. Cả hình tròn là 100% nhưng có bao nhiêu độ?', 'About 22 is the percentage. The whole circle is 100%, but how many degrees?') }
            ],
            explain: q('360° chia cho 36 bạn thì mỗi bạn được 10°. 8 bạn được 8 · 10° = 80°.', '360° shared among 36 students gives 10° each. 8 students get 8 · 10° = 80°.')
          },
          {
            id: 'm9fq-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử một bảng ghép nhóm có [0; 10) 8 bạn, [10; 20) 12 bạn, [20; 30) 5 bạn. Nếu muốn đổi thành hai nhóm [0; 15) và [15; 30) mà chỉ có bảng này, con làm được gì?', 'Suppose a grouped table has [0; 10) 8 students, [10; 20) 12 students, [20; 30) 5 students. If you want two groups, [0; 15) and [15; 30), and have only this table, what can you do?'),
            options: [
              { text: q('Ghi nhóm [0; 15) có 14 bạn', 'Write 14 students for [0; 15)'), feedback: q('Con chia đôi 12 bạn của nhóm giữa. Có gì chắc rằng họ trải đều hai bên số 15?', 'You split the middle 12 in half. What makes sure they spread evenly around 15?') },
              { text: q('Phải tìm lại số liệu gốc để đếm', 'Go back to the raw data and count'), correct: true, feedback: q('Đúng. Bảng không cho biết 12 bạn ở giữa nằm bên nào của số 15.', 'Right. The table does not say on which side of 15 the middle 12 lie.') },
              { text: q('Ghi nhóm [0; 15) có 20 bạn', 'Write 20 students for [0; 15)'), feedback: q('Có thể có bạn ở nhóm giữa ứng với số 17. Bạn ấy có thuộc [0; 15) không?', 'A student in the middle group might have the value 17. Is that in [0; 15)?') },
              { text: q('Ghi nhóm [0; 15) có 8 bạn', 'Write 8 students for [0; 15)'), feedback: q('Có thể có bạn ở nhóm giữa ứng với số 11. Con đã bỏ sót bạn ấy chưa?', 'A student in the middle group might have the value 11. Have you left that one out?') }
            ],
            explain: q('Số 15 cắt ngang nhóm [10; 20). Đã ghép nhóm thì không còn thấy từng số liệu, nên nhóm [0; 15) có thể có từ 8 đến 20 bạn.', 'The number 15 cuts through [10; 20). Grouping hides the single values, so [0; 15) may hold anything from 8 to 20 students.')
          },
          {
            id: 'm9fq-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picP5, alt: q('Biểu đồ A có các cột cách nhau, biểu đồ B có các cột sát nhau.', 'Chart A has columns with gaps, chart B has touching columns.') },
            prompt: q('Ở lớp 8 con đã học số liệu rời rạc và số liệu liên tục. Số liệu nào của một lớp hợp với kiểu vẽ ở biểu đồ B?', 'In grade 8 you met discrete and continuous data. Which data about a class suits the style of chart B?'),
            options: [
              { text: q('Quãng đường từ nhà đến trường', 'Distance from home to school'), correct: true, feedback: q('Đúng. Quãng đường đo được liên tục, hết nhóm này sang nhóm kia.', 'Right. Distance is measured, so one group runs on into the next.') },
              { text: q('Số anh chị em ruột của mỗi bạn', 'Number of brothers and sisters'), feedback: q('Giữa 1 và 2 anh chị em còn giá trị nào nữa không?', 'Is there any value between 1 and 2 brothers or sisters?') },
              { text: q('Nhóm máu của từng bạn trong lớp', 'Blood type of each student'), feedback: q('Nhóm máu là tên gọi. Hai tên cạnh nhau có nối liền trên trục số không?', 'Blood types are names. Do two names join up on a number line?') },
              { text: q('Môn thể thao mỗi bạn thích nhất', 'Favourite sport of each student'), feedback: q('Đổi chỗ hai môn thì biểu đồ vẫn đúng. Với các nhóm số đo có đổi chỗ được không?', 'You can swap two sports and the chart is still right. Can you swap groups of measurements?') }
            ],
            explain: q('Quãng đường là số liệu liên tục, chia thành các nhóm nối tiếp trên trục số nên cột sát nhau. Ba loại kia là các giá trị tách rời nên cột có khe hở.', 'Distance is continuous: its groups follow one another on the number line, so columns touch. The other three have separate values, so there are gaps.')
          },
          {
            id: 'm9fq-p6', type: 'mcq', kind: 'predict',
            prompt: q('Giả sử một câu lạc bộ có 32 bạn, trong đó 16 bạn biết bơi. Có thêm 8 bạn mới vào, chưa bạn nào biết bơi. Tần số và tần số tương đối của “biết bơi” thay đổi thế nào?', 'Suppose a club has 32 members and 16 of them can swim. 8 new members join, and none of them can swim. How do the frequency and the relative frequency of “can swim” change?'),
            options: [
              { text: q('Tần số và tần số tương đối đều giữ nguyên', 'Both the frequency and the relative frequency stay the same'), feedback: q('Số bạn biết bơi giờ được so với bao nhiêu bạn?', 'How many members are the swimmers compared with now?') },
              { text: q('Tần số và tần số tương đối đều giảm', 'Both the frequency and the relative frequency go down'), feedback: q('Có bạn nào biết bơi rời câu lạc bộ không?', 'Did any swimmer leave the club?') },
              { text: q('Tần số giữ nguyên, tần số tương đối giảm', 'The frequency stays the same, the relative frequency goes down'), correct: true, feedback: q('Đúng. Vẫn từng ấy bạn biết bơi, nhưng cỡ mẫu đã lớn hơn.', 'Right. There are just as many swimmers, but the sample is larger.') },
              { text: q('Tần số tăng, tần số tương đối giữ nguyên', 'The frequency goes up, the relative frequency stays the same'), feedback: q('Tần số ở đây chỉ đếm các bạn biết bơi. Các bạn mới có biết bơi không?', 'This frequency counts swimmers only. Can the new members swim?') }
            ],
            explain: q('Vẫn có 16 bạn biết bơi. Lúc đầu là 16 : 32 = 50%, sau đó là 16 : 40 = 40%.', 'There are still 16 swimmers. At first that is 16 : 32 = 50%, then 16 : 40 = 40%.')
          }
        ]
      },
      apply: {
        intro: q('Giả sử nhà trường muốn mở xe đưa đón. Con chọn ngẫu nhiên 50 bạn, hỏi thời gian đi từ nhà đến trường rồi vẽ biểu đồ này. Mỗi cột là một nhóm rộng 10 phút.', 'Suppose your school plans a school bus. You pick 50 students at random, ask how long their trip to school takes, and draw this chart. Each column is a group 10 minutes wide.'),
        figure: { svg: picApply, alt: q('Biểu đồ cột ghép nhóm: từ 0 đến dưới 10 phút 24%, đến dưới 20 phút 36%, đến dưới 30 phút 28%, đến dưới 40 phút 12%.', 'Grouped columns: 0 to under 10 minutes 24%, to under 20 minutes 36%, to under 30 minutes 28%, to under 40 minutes 12%.') },
        mission: q('Con mở một trang sách, đếm số chữ trong 20 câu rồi chia nhóm [0; 5), [5; 10), [10; 15)… Lập bảng m và f, vẽ biểu đồ cột. Câu của sách thường dài bao nhiêu chữ?', 'Open a page of a book, count the words in 20 sentences and use the groups [0; 5), [5; 10), [10; 15)… Make a table of m and f and draw the columns. How long are most sentences?'),
        questions: [
          {
            id: 'm9fq-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Xe chạy thử chỉ chở những bạn trong số 50 bạn này đi mất từ 20 phút trở lên. Xe cần ít nhất bao nhiêu chỗ cho học sinh?', 'The trial bus takes only those of these 50 students whose trip lasts 20 minutes or more. What is the smallest number of student seats it needs?'),
            options: [
              { text: q('40 chỗ', '40 seats'), feedback: q('Con đã chọn đúng cột, nhưng số con cộng được là phần trăm. Có bao nhiêu bạn được hỏi?', 'You chose the right columns, but your sum is a percentage. How many students were asked?') },
              { text: q('20 chỗ', '20 seats'), correct: true, feedback: q('Đúng. Con đã gộp hai cột rồi đổi phần trăm ra số bạn.', 'Right. You joined two columns and turned the percentage into students.') },
              { text: q('14 chỗ', '14 seats'), feedback: q('Bạn đi mất 35 phút có được lên xe không? Con xem đã tính bạn ấy chưa.', 'Would a student with a 35-minute trip get on? Check that you counted that one.') },
              { text: q('38 chỗ', '38 seats'), feedback: q('Bạn đi mất 15 phút có được lên xe này không? Con xem lại các cột đã chọn.', 'Would a student with a 15-minute trip get on this bus? Check which columns you used.') }
            ],
            explain: q('Từ 20 phút trở lên có hai cột: 28% + 12% = 40%. 40% của 50 bạn là 20 bạn, nên cần 20 chỗ.', 'Two columns are 20 minutes or more: 28% + 12% = 40%. 40% of 50 is 20 students, so 20 seats.')
          },
          {
            id: 'm9fq-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Cả trường có 600 bạn. Nhà trường muốn ưu tiên các bạn đi mất từ 30 phút trở lên. Dựa vào mẫu này, con dự đoán khoảng bao nhiêu bạn được ưu tiên?', 'The whole school has 600 students. The school wants to put first those whose trip takes 30 minutes or more. From this sample, about how many students is that?'),
            options: [
              { text: q('Khoảng 6 bạn', 'About 6 students'), feedback: q('Đó là số bạn trong mẫu. Ngoài 50 bạn được hỏi, trường còn nhiều bạn khác.', 'That is the number in the sample. The school has many more than the 50 you asked.') },
              { text: q('Khoảng 72 bạn', 'About 72 students'), correct: true, feedback: q('Đúng. Mẫu chọn ngẫu nhiên nên con dùng được tỉ lệ của mẫu cho cả trường.', 'Right. The sample is random, so its percentage can stand for the whole school.') },
              { text: q('Khoảng 12 bạn', 'About 12 students'), feedback: q('12 trên biểu đồ là phần trăm. Phần trăm của bao nhiêu bạn?', 'The 12 in the chart is a percentage. A percentage of how many students?') },
              { text: q('Khoảng 50 bạn', 'About 50 students'), feedback: q('Con thử lại: 50 bạn trong 600 bạn có bằng tỉ lệ ghi trên cột cuối không?', 'Check it: is 50 out of 600 the percentage shown on the last column?') }
            ],
            explain: q('Nhóm từ 30 phút trở lên chiếm 12%. 12% của 600 là 72 bạn. Đây là số dự đoán, số thật có thể lệch một chút.', 'The group from 30 minutes up is 12%. 12% of 600 is 72 students. It is an estimate; the real number may differ a little.')
          },
          {
            id: 'm9fq-a3', type: 'open', kind: 'explain',
            prompt: q('An nhìn biểu đồ và nói: “Nhóm [10; 20) đông nhất.” Bình nói: “Có bạn đi mất đúng 39 phút.” Câu nào chắc chắn đúng, câu nào chưa chắc? Vì sao?', 'An looks at the chart and says, “The group [10; 20) is the largest.” Binh says, “Someone needs exactly 39 minutes.” Which statement is certain, which is not, and why?'),
            points: [
              q('Câu của An chắc chắn đúng: cột [10; 20) cao nhất, 36%, tức 18 bạn.', 'An is certainly right: the column [10; 20) is the highest, 36%, or 18 students.'),
              q('Câu của Bình chưa chắc: biểu đồ chỉ cho biết có 6 bạn trong nhóm [30; 40).', 'Binh’s statement is not certain: the chart only says that 6 students are in [30; 40).'),
              q('Muốn biết có ai đi 39 phút thì phải xem số liệu gốc.', 'To know whether anyone needs 39 minutes, look at the raw data.')
            ],
            model: q('Câu của An chắc chắn đúng vì cột [10; 20) cao nhất, 36% là 18 bạn. Câu của Bình chưa chắc: 6 bạn ở nhóm [30; 40) có thể đi 31, 35 hay 39 phút. Muốn biết thì xem lại số liệu gốc.', 'An is certainly right: the column [10; 20) is the highest, and 36% is 18 students. Binh’s statement is not certain: the 6 students in [30; 40) may need 31, 35 or 39 minutes. The raw data would tell.'),
            explain: q('Biểu đồ ghép nhóm cho thấy nhóm nào nhiều, nhóm nào ít, nhưng giấu đi từng số liệu.', 'A grouped chart shows which groups are large or small, but hides the single values.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'r-fq-1', front: q('Tính tần số tương đối f thế nào? Các f cộng lại được bao nhiêu?', 'How do you find the relative frequency f? What do all the f values add up to?'), back: q('f = m : n · 100%, với m là tần số, n là cỡ mẫu. Cộng lại được 100% (đã làm tròn thì có thể lệch chút xíu).', 'f = m : n · 100%, where m is the frequency and n the sample size. They add up to 100% (rounding may shift it slightly).'), figure: { svg: picStrip, alt: q('Dải 20 ô chia thành 60%, 25% và 15%', 'A strip of 20 cells split into 60%, 25% and 15%') } },
          { id: 'r-fq-2', front: q('Nhóm [a; b) gồm những số x nào?', 'Which numbers x are in the group [a; b)?'), back: q('Các số x với a ≤ x < b: lấy a, không lấy b.', 'All x with a ≤ x < b: a is in, b is not.'), figure: { svg: picEdge, alt: q('Số 12 thuộc [12; 16), không thuộc [8; 12)', '12 is in [12; 16), not in [8; 12)') } },
          { id: 'r-fq-3', front: q('Giá trị đại diện của nhóm [a; b) tính thế nào, dùng để làm gì?', 'How do you find the midpoint of the group [a; b), and what is it for?'), back: q('(a + b) : 2. Dùng để chấm điểm khi vẽ biểu đồ ghép nhóm dạng đoạn thẳng.', '(a + b) : 2. It tells where to mark the point in a grouped line chart.'), figure: { svg: picPolygon, alt: q('Đường nối các điểm ở giữa nhóm', 'A line joining the midpoints') } },
          { id: 'r-fq-4', front: q('Khi nào nên so tần số tương đối thay vì so tần số?', 'When should you compare relative frequencies instead of frequencies?'), back: q('Khi hai mẫu có cỡ mẫu n khác nhau, như hai lớp khác sĩ số.', 'When two samples have different sizes n, like two classes of different sizes.'), figure: { svg: picHook, alt: q('18 trong 45 bạn và 15 trong 30 bạn', '18 out of 45 and 15 out of 30 students') } },
          { id: 'r-fq-5', front: q('Vì sao các cột của biểu đồ ghép nhóm đứng sát nhau?', 'Why do the columns of a grouped chart touch?'), back: q('Vì các nhóm nối tiếp nhau trên trục số: hết nhóm này là sang ngay nhóm kia.', 'Because the groups follow one another on the number line: one ends where the next begins.'), figure: { svg: picColumns, alt: q('Bốn cột sát nhau', 'Four touching columns') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
