/* Lesson: m9-quadratic-problems — Giải bài toán bằng cách lập phương trình bậc hai (Toán 9, Chương VI, Bài 21). */
/* v2: đối chiếu Chương trình GDPT 2018 môn Toán lớp 9 (giải quyết vấn đề thực tiễn gắn với phương trình bậc hai một ẩn). Số liệu trong bài là giả sử, tự đặt.
 * Sửa bài toán lối đi: (20 − 2x)(12 − 2x) = 180 mới có hai nghiệm 1 và 15 (bản cũ ghi 160). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var q = function (vi, en) { return { vi: vi, en: en }; };
  var search = function (term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); };
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e';
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function rect(cls, x, y, w, h, fill, line, more) { return '<rect class="' + cls + '" x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="3"' + (more || '') + '/>'; }
  function path(d, color, w, more) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 2.5) + '"' + (more || '') + '/>'; }
  /* a measuring line with a tick at each listed place */
  function ruleH(y, xs) { return path('M' + xs[0] + ',' + y + ' H' + xs[xs.length - 1] + xs.map(function (x) { return ' M' + x + ',' + (y - 6) + ' V' + (y + 6); }).join('')); }
  function ruleV(x, ys) { return path('M' + x + ',' + ys[0] + ' V' + ys[ys.length - 1] + ys.map(function (y) { return ' M' + (x - 6) + ',' + y + ' H' + (x + 6); }).join('')); }

  /* Hook: the plot 20 m by 12 m to scale (15 units for 1 m). The path is only a sketch: its width x is what the problem asks. */
  var picHook = card(rect('plot', 84, 44, 300, 180, '#e7d8b8', '#92400e') + rect('bed', 120, 80, 228, 108, '#bbf7d0', '#166534') +
    same(234, 30, '20 m') + same(74, 142, '12 m', INK, 'end') + same(102, 142, 'x', RED) + path('M87,156 H117 M93,151 L87,156 L93,161 M111,151 L117,156 L111,161', RED) +
    lab(234, 112, 'Trồng rau', 'Vegetables', GREEN) + same(234, 172, '180 m²', GREEN), 240);

  /* The photo, 15 cm by 10 cm, in a frame with a border of 1.5 cm everywhere. u = units for 1 cm. */
  function framed(x, y, u) {
    var b = 1.5 * u;
    return rect('outer', x, y, 18 * u, 13 * u, '#fcd34d', '#92400e') + rect('photo', x + b, y + b, 15 * u, 10 * u, '#e0f2fe', '#475569');
  }
  function scenery(x, y, k) {
    return '<polygon points="' + [[10, 62], [42, 14], [74, 62]].map(function (p) { return r1(x + p[0] * k) + ',' + r1(y + p[1] * k); }).join(' ') + '" fill="#4ade80" stroke="#166534" stroke-width="2"/><circle cx="' + r1(x + 104 * k) + '" cy="' + r1(y + 18 * k) + '" r="' + r1(9 * k) + '" fill="#fb923c"/>';
  }
  var picName = card(framed(74, 44, 14) + scenery(95, 65, 1.4) + same(200, 196, '15 cm') + same(296, 146, '10 cm', INK, 'end') +
    ruleH(34, [74, 95]) + same(84.5, 22, 'x', RED), 240);
  var picSides = card(framed(20, 84, 11) + scenery(36.5, 100.5, 1.2) + ruleH(72, [20, 36.5, 201.5, 218]) + same(28.2, 60, 'x', RED) + same(119, 60, '15') + same(209.8, 60, 'x', RED) + same(119, 28, '15 + 2x', BLUE) +
    ruleV(230, [84, 100.5, 210.5, 227]) + same(252, 100, 'x', RED) + same(255, 163, '10') + same(252, 226, 'x', RED) + path('M278,84 V227 M272,84 H284 M272,227 H284', BLUE) + same(288, 163, '10 + 2x', BLUE, 'start'), 240);
  var picArea = card(rect('outer', 40, 44, 216, 156, '#fcd34d', '#92400e') + same(148, 30, '15 + 2x', BLUE) + same(268, 130, '10 + 2x', BLUE, 'start') + same(148, 130, '234 cm²') +
    same(200, 234, '(10 + 2x)(15 + 2x) = 234', BLUE), 250);
  /* Number line: 19 units for 1; 0 stands at 316 */
  function dot(v, fill) { return '<circle class="root" cx="' + r1(316 + 19 * v) + '" cy="110" r="9" fill="' + fill + '"/>'; }
  var picRoots = card(same(200, 34, '2x² + 25x − 42 = 0', BLUE) + path('M20,110 H384 M374,104 L384,110 L374,116 M316,100 V120') + dot(-14, '#64748b') + dot(1.5, '#64748b') +
    same(50, 146, '−14') + same(316, 146, '0') + lab(344.5, 66, '1,5', '1.5'), 160);
  var picAnswer = card(framed(74, 80, 14) + scenery(95, 101, 1.4) + same(290, 66, '18 cm', INK) + same(62, 178, '13', INK, 'end') + ruleH(68, [74, 95]) + lab(106, 32, '1,5 cm', '1.5 cm', GREEN) +
    path('M345,164 L357,178 L382,144', '#166534', 7), 274);

  /* Counting: whole people only; the fifth is half a person, crossed out */
  function person(x) { return '<circle class="person" cx="' + x + '" cy="44" r="14" fill="#fdba74" stroke="#92400e" stroke-width="2.5"/><path d="M' + (x - 20) + ',112 V84 Q' + (x - 20) + ',66 ' + x + ',66 Q' + (x + 20) + ',66 ' + (x + 20) + ',84 V112 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>'; }
  var picCount = card([44, 112, 180, 248].map(person).join('') + '<path d="M334,30 A14,14 0 0 0 334,58 Z" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5"/><path d="M314,112 V84 Q314,66 334,66 V112 Z" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5"/>' +
    path('M346,40 L376,100 M376,40 L346,100', '#b91c1c', 5) + [44, 112, 180, 248].map(function (x, i) { return same(x, 142, String(i + 1)); }).join('') + same(200, 184, 'x ∈ ℕ*', BLUE), 200);
  /* 60 trees: 12 an hour takes 5 hours, 15 an hour takes 4; 40 units for 1 hour */
  function hours(y, n, fill, line) { var s = ''; for (var i = 0; i < n; i++) s += '<rect class="hour" x="' + (24 + 40 * i) + '" y="' + y + '" width="40" height="30" fill="' + fill + '" stroke="' + line + '" stroke-width="2"/>'; return s; }
  var picTime = card(lab(24, 28, 'Mỗi giờ trồng 12 cây', '12 trees an hour', BLUE, 'start') + hours(62, 5, '#bfdbfe', '#1d4ed8') + same(234, 85, '60 : 12 = 5', INK, 'start') +
    lab(24, 134, 'Mỗi giờ trồng 15 cây', '15 trees an hour', GREEN, 'start') + hours(168, 4, '#bbf7d0', '#166534') + same(194, 191, '60 : 15 = 4', INK, 'start'), 216);
  /* Growth by x = 0.25 twice: heights 80, 100, 125; the part added the second time is taller */
  function bar(x, h, add) { return rect('bar', x - 30, 146 - h, 60, h, '#bfdbfe', '#1d4ed8') + (add ? rect('add', x - 30, 146 - h, 60, add, '#fdba74', '#c2410c') : ''); }
  var picGrow = card(bar(50, 80, 0) + bar(170, 100, 20) + bar(315, 125, 25) + S.arrow(90, 100, 128, 100) + S.arrow(214, 90, 270, 90) + same(50, 176, 'A') + same(170, 176, 'A(1 + x)') + same(315, 176, 'A(1 + x)²', BLUE), 192);

  /* Summary: three steps, each with its small picture */
  function step(k, icon, vi, en) { var y = 10 + 74 * k; return '<rect x="12" y="' + y + '" width="376" height="66" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><g transform="translate(20 ' + y + ')">' + icon + '</g>' + lab(94, y + 28, vi, en, INK, 'start'); }
  var picSteps = card(step(0, '<rect x="8" y="12" width="48" height="42" fill="#fcd34d" stroke="#92400e" stroke-width="2.5"/><rect x="16" y="20" width="32" height="26" fill="#e0f2fe" stroke="#475569" stroke-width="2"/>', 'Lập phương trình', 'Set up the equation') +
    step(1, path('M4,33 H60 M44,25 V41') + '<circle cx="14" cy="33" r="6" fill="#64748b"/><circle cx="52" cy="33" r="6" fill="#64748b"/>', 'Giải phương trình', 'Solve the equation') +
    step(2, path('M6,24 L22,42 M22,24 L6,42', '#b91c1c', 4) + path('M34,34 L42,43 L58,22', '#166534', 4), 'Kiểm tra rồi trả lời', 'Check, then answer'), 240);

  /* p1: pole 8 m, rope 17 m, foot of the rope 15 m away; 14 units for 1 m */
  var bulbs = ''; for (var i = 1; i < 8; i++) bulbs += '<circle cx="' + r1(110 + 210 * i / 8) + '" cy="' + r1(36 + 112 * i / 8) + '" r="6" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>';
  var picPole = card(path('M30,148 H380', '#92400e', 5) + '<path class="pole" d="M110,148 V36" stroke="#475569" stroke-width="8"/>' + '<path class="rope" d="M110,36 L320,148" stroke="#0f172a" stroke-width="2.5"/>' + bulbs + same(238, 76, '17 m', INK, 'start') + same(84, 100, '?', RED), 172);
  /* p5: only the start and the 15 m mark (8 units for 1 m) */
  var picRocket = card(path('M30,176 H370', '#92400e', 5) + path('M50,56 H350', RED, 2.5, ' stroke-dasharray="8 6"') + same(350, 44, '15 m', RED, 'end') + '<path d="M188,172 V138 Q200,116 212,138 V172 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/><path d="M188,158 L178,174 H188 M212,158 L222,174 H212" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>' +
    S.arrow(200, 110, 200, 78, '#1d4ed8') + same(222, 108, '20 m/s', BLUE, 'start'), 196);
  /* Apply: river from A to B */
  var picBoat = card('<rect x="0" y="52" width="400" height="100" fill="#bfdbfe" stroke="#60a5fa" stroke-width="2"/>' + same(28, 38, 'A') + same(372, 38, 'B') + '<path d="M28,102 L132,102 L112,128 L46,128 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="2.5"/><path d="M56,102 V78 H92 L100,102 Z" fill="#ffffff" stroke="#b91c1c" stroke-width="2.5"/>' +
    lab(268, 82, 'Nước chảy 4 km/h', 'Current 4 km/h', BLUE) + S.arrow(180, 130, 360, 130, '#1d4ed8') + ruleH(172, [28, 372]) + same(200, 204, '48 km'), 218);

  KL.registerLesson({
    id: 'm9-quadratic-problems',
    version: 2,
    minutes: 30,
    summary: q(
      'Biến một chuyện có thật thành phương trình bậc hai, rồi xem nghiệm nào dùng được, nghiệm nào phải bỏ.',
      'Turn a real situation into a quadratic equation, then see which roots can be used and which must go.'
    ),
    terms: [
      { vi: 'điều kiện của ẩn', en: 'condition on the unknown', note: q('Những giá trị mà ẩn có thể nhận trong đời thật, viết ngay khi chọn ẩn.', 'The values the unknown can take in real life, written when you choose it.') },
      { vi: 'đối chiếu điều kiện', en: 'checking the condition', note: q('Xem từng nghiệm có hợp với điều kiện của ẩn không.', 'Seeing whether each root fits the condition on the unknown.') },
      { vi: 'lãi kép', en: 'compound interest', note: q('Tiền lãi được nhập vào vốn, kì sau tính lãi trên cả hai.', 'Interest joins the deposit, and the next period earns interest on both.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Giải bài toán bằng lập phương trình', en: 'Word problems with equations' }, url: 'https://www.youtube.com/watch?v=T3pB1NRto7c' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các bước giải bài toán', en: 'Steps to solve a word problem' }, url: 'https://www.youtube.com/watch?v=RUQlHMxDcqU' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 21 Chương VI', en: 'Lesson 21, Chapter VI' }, url: 'https://www.youtube.com/watch?v=Mze7t8zvA3k' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Quadratic word problems (Khan Academy)', 'Quadratic word problems (Khan Academy)'), url: search('Khan Academy quadratic word problems area motion') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Checking extraneous roots in word problems', 'Checking extraneous roots in word problems'), url: search('quadratic word problems rejecting negative roots') }
    ],
    steps: {
      hook: {
        scenario: q('Mảnh đất dài 20 m, rộng 12 m. Người ta làm lối đi rộng x mét sát cả bốn cạnh, phần trồng rau ở giữa còn 180 m². Minh lập phương trình đúng và giải ra hai nghiệm là 1 và 15.', 'A plot is 20 m long and 12 m wide. A path x metres wide runs along all four sides, leaving 180 m² for vegetables. Minh sets up the right equation and finds two roots, 1 and 15.'),
        figure: { svg: picHook, alt: q('Mảnh đất 20 m và 12 m, lối đi rộng x chạy quanh phần trồng rau 180 m². Bề rộng lối đi chỉ vẽ minh hoạ.', 'A 20 m by 12 m plot with a path of width x around 180 m² of vegetables. The path width is only a sketch.') },
        prompt: q('Lối đi rộng bao nhiêu mét?', 'How wide is the path?'),
        options: [
          { text: q('Chỉ có thể là 1 m', 'It can only be 1 m') },
          { text: q('1 m hay 15 m đều được, vì cả hai đều dương', '1 m or 15 m, since both are positive') },
          { text: q('Chưa biết được, phải hỏi thêm chủ vườn', 'We cannot tell without asking the owner') }
        ],
        answer: 0,
        reveal: q('Đất chỉ rộng 12 m, làm sao có lối đi 15 m ở mỗi bên. Phần rau rộng 12 − 2x phải dương nên x < 6. Thử lại với x = 1 thì phần rau là 18 · 10 = 180 m², đúng đề. Giải xong phương trình, con còn phải quay về mảnh đất thật.', 'The plot is only 12 m wide, so a 15 m path on each side cannot fit. The bed is 12 − 2x wide, which must be positive, so x < 6. Check x = 1: the bed is 18 · 10 = 180 m², as stated. After solving, go back to the real plot.')
      },
      explore: {
        intro: q('Có 5 chuyện để con chọn. Ở **Lập phương trình**, con chọn phương trình đúng với chuyện. Ở **Lọc nghiệm**, con xem nghiệm nào dùng được. Mỗi chuyện chỉ tính lần kiểm tra đầu tiên.', 'There are 5 stories to pick from. In **Set up**, choose the equation that fits the story. In **Sort the roots**, decide which roots can be used. Only the first check of each story counts.'),
        widget: 'm9-quadratic-problems/garden',
        tasks: [
          { id: 'try-overshoot', auto: true, text: q('Mở Lập phương trình. Chọn đúng ngay lần đầu ở 3 chuyện khác nhau.', 'Open Set up. Choose right the first time in 3 different stories.') },
          { id: 'match-target', auto: true, text: q('Mở Lọc nghiệm. Chọn đúng ngay lần đầu ở 3 chuyện khác nhau.', 'Open Sort the roots. Choose right the first time in 3 different stories.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ tấm ảnh đến phương trình rồi quay về tấm ảnh', 'From the photo to an equation and back'),
            items: [
              { svg: picName, alt: q('Tấm ảnh 15 cm và 10 cm trong khung có viền rộng x đều bốn phía.', 'A 15 cm by 10 cm photo in a frame with a border x wide on every side.'), text: q('Ảnh 10 cm × 15 cm lồng khung viền đều. Gọi viền rộng x cm. Viền có thật nên x > 0.', 'A 10 cm × 15 cm photo has an even border, x cm wide. A real border means x > 0.') },
              { svg: picSides, alt: q('Mỗi cạnh của khung gồm một đoạn x, cạnh ảnh và một đoạn x nữa.', 'Each side of the frame is x, then the photo, then x again.'), text: q('Hai đầu đều có viền nên mỗi cạnh dài thêm 2x. Khung có hai cạnh 10 + 2x và 15 + 2x.', 'There is a border at both ends, so each side grows by 2x. The frame measures 10 + 2x by 15 + 2x.') },
              { svg: picArea, alt: q('Cả khung là hình chữ nhật diện tích 234 cm², hai cạnh 10 + 2x và 15 + 2x.', 'The whole frame is a rectangle of 234 cm² with sides 10 + 2x and 15 + 2x.'), text: q('Đề cho diện tích cả khung là 234 cm². Diện tích viết theo hai cách phải bằng nhau, ta có phương trình.', 'The whole frame covers 234 cm². The two ways to write the area must be equal, and that is the equation.') },
              { svg: picRoots, alt: q('Trục số có hai chấm ở −14 và 1,5.', 'A number line with dots at −14 and 1.5.'), text: q('Nhân ra, thu gọn được 2x² + 25x − 42 = 0. Phương trình có hai nghiệm 1,5 và −14.', 'Multiply out and tidy up: 2x² + 25x − 42 = 0. The roots are 1.5 and −14.') },
              { svg: picAnswer, alt: q('Khung xong có viền 1,5 cm, hai cạnh 18 cm và 13 cm, kèm dấu kiểm.', 'The finished frame has a 1.5 cm border and sides of 18 cm and 13 cm, with a tick.'), text: q('Viền không thể rộng −14 cm nên loại. Thử 1,5 thì 13 · 18 = 234, đúng đề. Viền rộng 1,5 cm.', 'A border cannot be −14 cm wide, so drop it. Try 1.5: 13 · 18 = 234, as stated. The border is 1.5 cm.') }
            ]
          },
          {
            type: 'chain',
            title: q('Ba kiểu bài con sẽ gặp nhiều', 'Three kinds of problem you will often meet'),
            items: [
              { svg: picCount, alt: q('Bốn người được đánh số 1 đến 4; nửa người thứ năm bị gạch bỏ.', 'Four people numbered 1 to 4; half a fifth person is crossed out.'), text: q('Đếm người, đếm ghế, đếm áo thì không có nửa cái. Con viết x ∈ ℕ*, tức là số nguyên dương.', 'Counting people, chairs or shirts never gives a half. Write x ∈ ℕ*, a positive whole number.') },
              { svg: picTime, alt: q('Trồng 60 cây: mỗi giờ 12 cây thì hết 5 ô giờ, mỗi giờ 15 cây thì hết 4 ô giờ.', 'Planting 60 trees: 12 an hour fills 5 hour boxes, 15 an hour fills 4.'), text: q('Lấy việc phải làm chia cho năng suất thì ra thời gian. Lấy quãng đường chia cho vận tốc cũng vậy.', 'Work divided by the rate gives the time. Distance divided by speed works the same way.') },
              { svg: picGrow, alt: q('Ba cột A, A(1 + x) và A(1 + x)²; phần tăng thêm lần hai cao hơn lần một.', 'Three bars A, A(1 + x) and A(1 + x)²; the second increase is taller than the first.'), text: q('Lãi kép: mỗi năm số tiền được nhân với 1 + x. Sau hai năm, A thành A(1 + x)².', 'Compound interest multiplies the money by 1 + x each year. After two years, A becomes A(1 + x)².') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**Nghiệm dương là dùng được.** Chưa chắc. Phần còn lại sau khi cắt đi, bớt đi cũng phải dương.', '**A positive root is always fine.** Not always. What is left after cutting or taking away must be positive too.')
          },
          {
            type: 'check',
            question: {
              id: 'm9qp-chk-1',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Nhóm có x bạn định chia đều tiền mua quà. Đến hôm góp, 3 bạn rút lui, các bạn còn lại chia nhau trả đủ. Điều kiện nào của x là đủ chặt?', 'A group of x friends plans to share the cost of a gift equally. On the day, 3 drop out and the rest split the full cost. Which condition on x is tight enough?'),
              options: [
                { text: q('x > 0', 'x > 0'), feedback: q('Con thử x = 4,5. Có nhóm nào như vậy không?', 'Try x = 4.5. Is there a group like that?') },
                { text: q('x ∈ ℕ*, x > 3', 'x ∈ ℕ*, x > 3'), correct: true, feedback: q('Đúng. Số bạn là số nguyên, và phải còn người ở lại góp tiền.', 'Right. It is a whole number, and someone must stay to pay.') },
                { text: q('x ∈ ℕ*', 'x ∈ ℕ*'), feedback: q('Con thử x = 2. Nhóm 2 bạn thì lấy đâu ra 3 bạn rút lui?', 'Try x = 2. Where would the 3 friends who drop out come from?') },
                { text: q('x ∈ ℕ*, x ≥ 3', 'x ∈ ℕ*, x ≥ 3'), feedback: q('Con thử x = 3 rồi đếm xem còn mấy bạn góp tiền.', 'Try x = 3 and count how many friends are left to pay.') }
              ],
              explain: q('Số bạn là số nguyên dương. Sau khi 3 bạn rút lui thì còn x − 3 bạn, số này phải lớn hơn 0 vì ta chia tiền cho nó. Vậy x ∈ ℕ* và x > 3.', 'The number of friends is a positive whole number. With 3 gone, x − 3 friends remain, and this must be above 0 because we divide the cost by it. So x ∈ ℕ* and x > 3.')
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q('Phương trình có ẩn ở mẫu thì mẫu phải khác 0. Con quy đồng, khử mẫu cho về dạng ax² + bx + c = 0 rồi mới dùng công thức nghiệm.', 'If the unknown is in a denominator, that denominator must not be 0. Clear the fractions to reach ax² + bx + c = 0, then use the quadratic formula.')
          },
          {
            type: 'check',
            question: {
              id: 'm9qp-chk-2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Máy tính bảng giá 5 triệu đồng được giảm giá hai lần liền, mỗi lần giảm tỉ lệ x so với giá ngay trước đó. Giá cuối cùng là bao nhiêu triệu đồng?', 'A tablet costs 5 million VND and is marked down twice in a row. Each time the price drops by a fraction x of the price just before. What is the final price, in million VND?'),
              options: [
                { text: q('5(1 − 2x)', '5(1 − 2x)'), feedback: q('Con thử x = 0,5. Giảm một nửa rồi lại giảm một nửa thì máy có thành cho không?', 'Try x = 0.5. Halve the price, then halve it again. Is the tablet free?') },
                { text: q('5(1 − x)²', '5(1 − x)²'), correct: true, feedback: q('Đúng. Mỗi lần giảm, giá được nhân với 1 − x.', 'Right. Each markdown multiplies the price by 1 − x.') },
                { text: q('5 − 2x²', '5 − 2x²'), feedback: q('Con thử x = 1, tức là giảm hết giá. Biểu thức này còn lại bao nhiêu?', 'Try x = 1, a markdown of the full price. What does this expression leave?') },
                { text: q('5(1 − x²)', '5(1 − x²)'), feedback: q('Con thử x = 0,5 rồi tính từng lần giảm một, so với biểu thức này.', 'Try x = 0.5, work out each markdown in turn, and compare.') }
              ],
              explain: q('Lần đầu còn 5(1 − x). Lần sau giảm trên giá mới này nên lại nhân với 1 − x, được 5(1 − x)².', 'The first markdown leaves 5(1 − x). The second one works on this new price, so multiply by 1 − x again to get 5(1 − x)².')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**Tăng x hai lần liền là tăng 2x.** Sai. Tăng 10% rồi tăng 10% nữa là 1,1 · 1,1 = 1,21, tức là tăng 21%.', '**Two rises of x make a rise of 2x.** No. Up 10% and up 10% again is 1.1 · 1.1 = 1.21, a rise of 21%.')
          }
        ]
      },
      summary: {
        figure: { svg: picSteps, alt: q('Ba bước: lập phương trình, giải phương trình, kiểm tra rồi trả lời.', 'Three steps: set up the equation, solve it, check and answer.') },
        keyPoints: [
          { svg: picSides, alt: q('Khung ảnh có các cạnh viết theo x', 'A photo frame with sides written with x'), text: q('Chọn ẩn, ghi đơn vị và điều kiện, rồi lập phương trình.', 'Choose the unknown, its unit and condition, then set up the equation.') },
          { svg: picRoots, alt: q('Hai nghiệm trên trục số', 'Two roots on a number line'), text: q('Giải phương trình và giữ cả hai nghiệm lại để xét.', 'Solve the equation and keep both roots to examine.') },
          { svg: picAnswer, alt: q('Thử lại với khung ảnh thật', 'Checking with the real frame'), text: q('Đối chiếu từng nghiệm với điều kiện, thử lại rồi trả lời.', 'Compare each root with the condition, check it, then answer.') },
          { svg: picGrow, alt: q('Tăng đều hai lần', 'Two equal rises'), text: q('Tăng đều hai lần, mỗi lần x, thì A thành A(1 + x)².', 'Two equal rises of x turn A into A(1 + x)².') }
        ],
        links: [
          { lesson: 'm9-quadratic', note: q('Công thức nghiệm giúp con giải phương trình vừa lập được.', 'The quadratic formula solves the equation you have set up.') },
          { lesson: 'm8-word-problems', note: q('Lớp 8 con đã lập phương trình bậc nhất. Giờ có thể có tới hai nghiệm nên phải xét từng nghiệm một.', 'In grade 8 you set up linear equations. Now there may be two roots, so examine each one.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm9qp-p1',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picPole, alt: q('Cột đèn thẳng đứng, dây đèn 17 m căng chéo từ đỉnh cột xuống đất; chiều cao cột ghi dấu hỏi.', 'An upright pole with a 17 m string of lights stretched from its top to the ground; the height has a question mark.') },
            prompt: q('Một dây đèn 17 m căng thẳng từ đỉnh cột xuống đất. Từ chân cột đến chỗ buộc dây dưới đất dài hơn chiều cao cột 7 m. Cột cao bao nhiêu?', 'A 17 m string of lights is stretched from the top of a pole to the ground. The distance from the pole to the ground hook is 7 m more than the height of the pole. How tall is the pole?'),
            options: [
              { text: q('15 m', '15 m'), feedback: q('Con xem lại 15 m là chiều cao cột hay khoảng cách dưới đất.', 'Is 15 m the height of the pole or the distance along the ground?') },
              { text: q('8 m', '8 m'), correct: true, feedback: q('Đúng. Khoảng cách dưới đất là 15 m, và 8² + 15² = 17².', 'Right. The ground distance is 15 m, and 8² + 15² = 17².') },
              { text: q('10 m', '10 m'), feedback: q('Con vừa lấy 17 trừ 7. Nhưng 7 m là phần hơn so với đoạn nào?', 'You took 7 from 17. But 7 m more than which length?') },
              { text: q('8 m hoặc −15 m', '8 m or −15 m'), feedback: q('Con đọc lại đáp số như đang nói với bác thợ dựng cột. Bác dựng được cả hai không?', 'Read your answer aloud to the builder. Can both poles be built?') }
            ],
            explain: q('Gọi cột cao x (m), x > 0. Cột vuông góc với đất nên x² + (x + 7)² = 17², thu gọn được x² + 7x − 120 = 0. Nghiệm là 8 và −15, loại −15. Cột cao 8 m.', 'Let the pole be x (m) tall, x > 0. It is at right angles to the ground, so x² + (x + 7)² = 17², which becomes x² + 7x − 120 = 0. The roots are 8 and −15; drop −15. The pole is 8 m tall.')
          },
          {
            id: 'm9qp-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Đề: tìm mọi cặp số nguyên hơn kém nhau 3 và có tích 54. Lan gọi số bé là x, giải được 6 và −9. Lan loại −9 vì âm rồi trả lời 6 và 9. Lan sai ở đâu?', 'Task: find all pairs of integers that differ by 3 and have product 54. Lan calls the smaller one x and finds 6 and −9. She drops −9 because it is negative and answers 6 and 9. Where is her mistake?'),
            options: [
              { text: q('Giải sai, nghiệm âm phải là −6 mới đúng', 'She solved it wrong; the negative root is −6'), feedback: q('Con thay x = −6 vào tích x(x + 3) xem được mấy.', 'Put x = −6 into x(x + 3). What do you get?') },
              { text: q('Loại −9 trong khi đề chỉ cần số nguyên', 'She dropped −9, but the task asks for any integers'), correct: true, feedback: q('Đúng. Đề này không bắt x phải dương.', 'Right. Nothing here says x must be positive.') },
              { text: q('Quên đổi −9 thành 9 để có thêm một cặp', 'She forgot to turn −9 into 9 for another pair'), feedback: q('Nếu số bé là 9 thì số lớn là 12. Tích có bằng 54 không?', 'If the smaller number is 9, the larger is 12. Is the product 54?') },
              { text: q('Quên ghi điều kiện x > 0 từ đầu bài', 'She forgot to write the condition x > 0 at the start'), feedback: q('Con đọc lại đề xem số cần tìm có phải là độ dài hay số người không.', 'Read the task again. Are the numbers lengths, or counts of people?') }
            ],
            explain: q('x(x + 3) = 54 có hai nghiệm 6 và −9. Số nguyên âm vẫn là số nguyên nên còn cặp −9 và −6, tích cũng bằng 54. Điều kiện lấy từ đề, không phải cứ âm là bỏ.', 'x(x + 3) = 54 has roots 6 and −9. A negative integer is still an integer, so −9 and −6 also work; their product is 54. The condition comes from the task, not from a habit of dropping negatives.')
          },
          {
            id: 'm9qp-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Một tổ phải may 120 chiếc áo. Mỗi ngày tổ may thêm được 2 chiếc so với dự định nên xong sớm 3 ngày. Gọi x là số áo dự định may mỗi ngày. Phương trình nào đúng?', 'A team must sew 120 shirts. They sew 2 more shirts a day than planned and finish 3 days early. Let x be the planned number of shirts a day. Which equation is right?'),
            options: [
              { text: q('120/x − 120/(x + 2) = 3', '120/x − 120/(x + 2) = 3'), correct: true, feedback: q('Đúng. Số ngày dự định nhiều hơn số ngày thật là 3.', 'Right. The planned number of days is 3 more than the real one.') },
              { text: q('120/(x + 2) − 120/x = 3', '120/(x + 2) − 120/x = 3'), feedback: q('Con thử x = 10. Vế trái ra số dương hay số âm?', 'Try x = 10. Is the left side positive or negative?') },
              { text: q('120/x + 120/(x + 2) = 3', '120/x + 120/(x + 2) = 3'), feedback: q('Con đọc lại xem 3 ngày là cả thời gian may hay là phần xong sớm.', 'Read again: are the 3 days the whole sewing time, or how early they finish?') },
              { text: q('120/x − 120/(x − 2) = 3', '120/x − 120/(x − 2) = 3'), feedback: q('Dự định 10 chiếc một ngày thì thật ra tổ may được mấy chiếc?', 'If the plan was 10 a day, how many did they really sew?') }
            ],
            explain: q('Dự định hết 120/x ngày, thật ra hết 120/(x + 2) ngày. Xong sớm 3 ngày nên 120/x − 120/(x + 2) = 3. Giải ra x = 8: dự định 15 ngày, thật ra 12 ngày.', 'The plan takes 120/x days, the real work 120/(x + 2) days. They finish 3 days early, so 120/x − 120/(x + 2) = 3. The solution is x = 8: 15 days planned, 12 in reality.')
          },
          {
            id: 'm9qp-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Con định đọc một cuốn truyện 240 trang. Mỗi ngày đọc thêm 4 trang so với dự định thì xong sớm 5 ngày. Nếu gọi x là số **ngày** dự định, không phải số trang, thì phương trình nào đúng?', 'You plan to read a 240-page story. Reading 4 more pages a day than planned, you finish 5 days early. If x is the planned number of **days**, not pages, which equation is right?'),
            options: [
              { text: q('240/x − 240/(x + 4) = 5', '240/x − 240/(x + 4) = 5'), feedback: q('Ở đây x + 4 là số ngày cộng số trang. Hai thứ đó cộng với nhau được không?', 'Here x + 4 adds days to pages. Can those two be added?') },
              { text: q('240/(x − 5) − 240/x = 4', '240/(x − 5) − 240/x = 4'), correct: true, feedback: q('Đúng. Mỗi phân số giờ là số trang đọc trong một ngày.', 'Right. Each fraction is now a number of pages a day.') },
              { text: q('240/(x + 5) − 240/x = 4', '240/(x + 5) − 240/x = 4'), feedback: q('Xong sớm thì số ngày thật nhiều hơn hay ít hơn dự định?', 'If you finish early, do you use more days than planned, or fewer?') },
              { text: q('240/x − 240/(x − 5) = 4', '240/x − 240/(x − 5) = 4'), feedback: q('Con thử x = 10. Vế trái ra số dương hay số âm?', 'Try x = 10. Is the left side positive or negative?') }
            ],
            explain: q('Dự định đọc 240/x trang một ngày. Thật ra chỉ mất x − 5 ngày nên mỗi ngày đọc 240/(x − 5) trang, hơn dự định 4 trang. Đổi ẩn thì phương trình và điều kiện đổi theo, ở đây x > 5.', 'The plan is 240/x pages a day. You really need x − 5 days, so you read 240/(x − 5) pages a day, 4 more than planned. A new unknown means a new equation and a new condition: here x > 5.')
          },
          {
            id: 'm9qp-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picRocket, alt: q('Tên lửa nước ở mặt đất, bay thẳng lên với 20 m/s; phía trên có vạch 15 m.', 'A water rocket on the ground, going straight up at 20 m/s; a mark above shows 15 m.') },
            prompt: q('Giả sử tên lửa nước bay thẳng lên, sau t giây ở độ cao h = 20t − 5t² (mét), rồi rơi xuống đất. Lúc nào nó ở độ cao đúng 15 m?', 'Suppose a water rocket goes straight up, is at height h = 20t − 5t² (metres) after t seconds, then falls back down. When is it exactly 15 m high?'),
            options: [
              { text: q('Sau 1 giây và sau 3 giây', 'After 1 second and after 3 seconds'), correct: true, feedback: q('Đúng. Một lần lúc bay lên, một lần lúc rơi xuống.', 'Right. Once on the way up, once on the way down.') },
              { text: q('Chỉ một lần, sau 1 giây', 'Only once, after 1 second'), feedback: q('Con nghĩ tiếp xem sau khi lên cao nhất thì tên lửa đi đâu.', 'Think on: where does the rocket go after its highest point?') },
              { text: q('Chỉ một lần, sau 3 giây', 'Only once, after 3 seconds'), feedback: q('Con thay thử t = 1 vào công thức độ cao.', 'Put t = 1 into the height formula.') },
              { text: q('Không lúc nào lên tới 15 m', 'It never gets as high as 15 m'), feedback: q('Con tính độ cao lúc t = 2 rồi so với 15 m.', 'Work out the height at t = 2 and compare it with 15 m.') }
            ],
            explain: q('20t − 5t² = 15 thu gọn thành t² − 4t + 3 = 0, có nghiệm 1 và 3. Cả hai đều hợp vì tên lửa bay từ t = 0 đến t = 4. Phương trình bậc nhất ở lớp 8 không cho được hai lần như thế.', '20t − 5t² = 15 becomes t² − 4t + 3 = 0, with roots 1 and 3. Both fit, since the flight lasts from t = 0 to t = 4. The linear equations of grade 8 could not give two moments like this.')
          },
          {
            id: 'm9qp-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Giả sử gửi tiết kiệm 50 triệu đồng, lãi kép, kì hạn 1 năm, lãi suất hai năm như nhau. Sau 2 năm nhận được 56,18 triệu đồng. Lãi suất là bao nhiêu?', 'Suppose 50 million VND goes into a 1-year term deposit with compound interest, at the same rate both years. After 2 years it is 56.18 million VND. What is the rate?'),
            options: [
              { text: q('6,18%/năm', '6.18%/year'), feedback: q('Con đang chia đều phần lãi cho hai năm. Năm sau có được lãi đúng bằng năm trước không?', 'You split the interest evenly. Does the second year earn exactly as much as the first?') },
              { text: q('6%/năm', '6%/year'), correct: true, feedback: q('Đúng. Sau năm đầu có 53 triệu, rồi 53 · 1,06 = 56,18.', 'Right. After one year it is 53 million, then 53 · 1.06 = 56.18.') },
              { text: q('12,36%/năm', '12.36%/year'), feedback: q('Đó là phần tăng của cả hai năm gộp lại, so với 50 triệu.', 'That is the growth over both years together, compared with 50 million.') },
              { text: q('106%/năm', '106%/year'), feedback: q('Lãi suất này làm tiền tăng hơn gấp đôi mỗi năm. Con xem lại số vừa tìm là x hay 1 + x.', 'That rate would more than double the money each year. Did you find x, or 1 + x?') }
            ],
            explain: q('50(1 + x)² = 56,18 nên (1 + x)² = 1,1236, suy ra 1 + x = 1,06 hoặc 1 + x = −1,06. Vì x > 0 nên x = 0,06, tức là 6% một năm.', '50(1 + x)² = 56.18, so (1 + x)² = 1.1236 and 1 + x = 1.06 or 1 + x = −1.06. Since x > 0, x = 0.06, which is 6% a year.')
          }
        ]
      },
      apply: {
        intro: q('Ca nô chở khách từ bến A xuôi dòng 48 km đến bến B rồi ngược dòng về A. Thời gian chạy cả đi lẫn về là 5 giờ. Giả sử nước chảy 4 km/h.', 'A motorboat takes passengers 48 km downstream from A to B, then back upstream to A. The running time there and back is 5 hours. Suppose the current is 4 km/h.'),
        figure: { svg: picBoat, alt: q('Ca nô trên khúc sông từ A đến B dài 48 km, nước chảy từ A về B với 4 km/h.', 'A boat on a 48 km stretch of river from A to B; the current runs from A to B at 4 km/h.') },
        mission: q('Lấy một tờ giấy A4 (21 cm × 29,7 cm). Con lập phương trình tìm bề rộng x của viền đều bốn phía, sao cho phần giữa bằng nửa tờ giấy. Bấm máy tính, chọn nghiệm dùng được, kẻ viền rồi đo phần giữa để thử lại.', 'Take a sheet of A4 paper (21 cm × 29.7 cm). Set up an equation for the width x of an even border that leaves half of the sheet in the middle. Use a calculator, pick the root that works, draw the border and measure the middle to check.'),
        questions: [
          {
            id: 'm9qp-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Gọi x (km/h) là vận tốc của ca nô khi nước yên lặng. Con chọn điều kiện và phương trình nào?', 'Let x (km/h) be the speed of the boat in still water. Which condition and equation do you choose?'),
            options: [
              { text: q('x > 0 và 48/(x + 4) + 48/(x − 4) = 5', 'x > 0 and 48/(x + 4) + 48/(x − 4) = 5'), feedback: q('Con thử x = 3. Lúc quay về A, nước đẩy ca nô đi hướng nào?', 'Try x = 3. On the way back to A, which way does the water push the boat?') },
              { text: q('x > 4 và 48/(x + 4) + 48/(x − 4) = 5', 'x > 4 and 48/(x + 4) + 48/(x − 4) = 5'), correct: true, feedback: q('Đúng. Ca nô phải nhanh hơn dòng nước mới về được A.', 'Right. The boat must beat the current to get back to A.') },
              { text: q('x > 4 và 48/(x − 4) − 48/(x + 4) = 5', 'x > 4 and 48/(x − 4) − 48/(x + 4) = 5'), feedback: q('Con đọc lại xem 5 giờ là cả chuyến hay là chênh lệch giữa lúc đi và lúc về.', 'Read again: are the 5 hours the whole trip, or the gap between the two legs?') },
              { text: q('x > 4 và 48/x + 48/x = 5', 'x > 4 and 48/x + 48/x = 5'), feedback: q('Lúc xuôi được nước đẩy, lúc ngược bị nước cản. Vận tốc hai chiều có như nhau không?', 'The current helps one way and slows the other. Is the speed the same both ways?') }
            ],
            explain: q('Xuôi dòng ca nô chạy x + 4, ngược dòng chạy x − 4. Vận tốc ngược dòng phải dương nên x > 4. Cộng hai thời gian: 48/(x + 4) + 48/(x − 4) = 5.', 'Downstream the boat does x + 4, upstream x − 4. The upstream speed must be positive, so x > 4. Add the two times: 48/(x + 4) + 48/(x − 4) = 5.')
          },
          {
            id: 'm9qp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khử mẫu xong, phương trình của ca nô thành 5x² − 96x − 80 = 0. Khi nước yên lặng, ca nô chạy bao nhiêu?', 'With the fractions cleared, the boat equation is 5x² − 96x − 80 = 0. How fast does the boat go in still water?'),
            options: [
              { text: q('20 km/h', '20 km/h'), correct: true, feedback: q('Đúng. Thử lại: 48/24 + 48/16 = 2 + 3 = 5 giờ.', 'Right. Check: 48/24 + 48/16 = 2 + 3 = 5 hours.') },
              { text: q('16 km/h', '16 km/h'), feedback: q('Đó là vận tốc lúc bị nước cản.', 'That is the speed with the water holding the boat back.') },
              { text: q('24 km/h', '24 km/h'), feedback: q('Đó là vận tốc lúc được nước đẩy thêm.', 'That is the speed with the water pushing the boat along.') },
              { text: q('20 km/h hoặc −0,8 km/h', '20 km/h or −0.8 km/h'), feedback: q('Con đem cả hai số so với điều kiện đã đặt cho x.', 'Compare both numbers with the condition you set for x.') }
            ],
            explain: q('Δ′ = 48² + 5 · 80 = 2704 = 52², nên x = (48 + 52)/5 = 20 hoặc x = (48 − 52)/5 = −0,8. Vì x > 4 nên chỉ nhận 20.', 'Δ′ = 48² + 5 · 80 = 2704 = 52², so x = (48 + 52)/5 = 20 or x = (48 − 52)/5 = −0.8. Since x > 4, only 20 is kept.')
          },
          {
            id: 'm9qp-a3',
            type: 'open',
            kind: 'explain',
            prompt: q('Mùa mưa nước chảy 10 km/h. Vẫn ca nô ấy, vẫn xuôi 48 km rồi ngược 48 km. Bác lái hẹn khách đi về trong 5 giờ như cũ. Con có đồng ý không? Vì sao?', 'In the rainy season the current is 10 km/h. It is the same boat, 48 km down and 48 km back. The driver promises 5 hours there and back as before. Do you agree? Why?'),
            points: [
              q('Tính vận tốc mới: xuôi dòng 30 km/h, ngược dòng 10 km/h.', 'Finds the new speeds: 30 km/h downstream, 10 km/h upstream.'),
              q('Tính thời gian từng chiều rồi cộng: 1,6 + 4,8 = 6,4 giờ.', 'Finds each time and adds them: 1.6 + 4.8 = 6.4 hours.'),
              q('So với 5 giờ rồi quyết định không nhận lời hẹn cũ.', 'Compares with 5 hours and decides against the old promise.')
            ],
            model: q('Không. Xuôi dòng ca nô chạy 20 + 10 = 30 km/h, hết 48 : 30 = 1,6 giờ. Ngược dòng chỉ còn 20 − 10 = 10 km/h, hết 4,8 giờ. Cả chuyến 6,4 giờ, tức là 6 giờ 24 phút, nên phải hẹn lâu hơn. Nước chảy xiết còn nguy hiểm, bác nên hỏi bến có cho chạy không.', 'No. Downstream the boat does 20 + 10 = 30 km/h and needs 48 : 30 = 1.6 hours. Upstream it does only 20 − 10 = 10 km/h and needs 4.8 hours. The trip takes 6.4 hours, or 6 hours 24 minutes, so allow more time. Fast water is also dangerous, so ask the pier whether boats may run.'),
            explain: q('Nước chảy nhanh hơn thì lúc xuôi lợi được 0,4 giờ, nhưng lúc ngược mất thêm 1,8 giờ. Hai chiều không bù cho nhau.', 'A faster current saves 0.4 hours going down but costs 1.8 hours more coming back. The two legs do not cancel out.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'r-qp-1', front: q('Ba bước giải bài toán bằng cách lập phương trình bậc hai?', 'Three steps for solving quadratic word problems?'), back: q('Bước 1: lập phương trình (chọn ẩn, đặt điều kiện, viết các đại lượng theo ẩn). Bước 2: giải phương trình. Bước 3: đối chiếu điều kiện rồi trả lời.', 'Step 1: set up the equation (unknown, condition, quantities in terms of it). Step 2: solve it. Step 3: check the condition and answer.'), figure: { svg: picSteps, alt: q('Sơ đồ 3 bước', 'The three steps') } },
          { id: 'r-qp-2', front: q('Điều kiện ẩn khi x là số người / số sản phẩm?', 'Domain condition when x is people or item count?'), back: q('x ∈ ℕ* (số nguyên dương). Nếu đề bớt đi vài người thì x còn phải lớn hơn số bị bớt.', 'x ∈ ℕ* (positive integer). If some are taken away, x must also be greater than that number.'), figure: { svg: picCount, alt: q('Đếm người thì không có nửa người', 'Counting people never gives a half') } },
          { id: 'r-qp-3', front: q('Điều kiện ẩn khi x là vận tốc riêng ca nô trên sông chảy v₀?', 'Domain condition for boat speed x in current v₀?'), back: q('x > v₀ (để vận tốc ngược dòng x − v₀ > 0).', 'x > v₀ (so upstream speed x − v₀ > 0).'), figure: { svg: picBoat, alt: q('Ca nô trên sông', 'Boat on river') } },
          { id: 'r-qp-4', front: q('Vì sao nghiệm dương đôi khi vẫn bị loại?', 'Why can a positive root still be rejected?'), back: q('Vì nó có thể vượt giới hạn của đề. Đất 20 m × 12 m, phần rau 180 m² thì phương trình có nghiệm 1 và 15, nhưng đất rộng 12 m không chứa nổi lối đi 15 m.', 'It may break a limit in the problem. For a 20 m × 12 m plot with 180 m² of vegetables the roots are 1 and 15, but a plot 12 m wide cannot hold a 15 m path.'), figure: { svg: picHook, alt: q('Vườn có lối đi', 'Garden with walkway') } },
          { id: 'r-qp-5', front: q('Công thức số tiền sau 2 kỳ lãi kép với gốc A và lãi suất x?', 'Formula for balance after 2 compound periods with principal A and rate x?'), back: q('A(1 + x)² với điều kiện x > 0.', 'A(1 + x)² with x > 0.'), figure: { svg: picGrow, alt: q('Ba cột tiền, mỗi năm nhân với 1 + x', 'Three bars of money, multiplied by 1 + x each year') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
