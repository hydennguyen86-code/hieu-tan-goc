/* [Gemini] m2-left-to-right · Tính có hai dấu cộng, trừ: từ trái sang phải (grade 2, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), mạch "Số và phép tính" Toán lớp 2.
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Toán 2 (Kết nối tri thức).
 * Phạm vi: đúng 3 số, 2 dấu (+ và −), trong phạm vi 100, mọi kết quả trung gian và kết quả cuối thuộc [0, 100].
 * Không nói "làm sai thứ tự thì luôn sai"; nhấn mạnh cứ tính từ trái sang phải thì luôn đúng.
 * Toàn bộ lời bài, câu hỏi, mô phỏng và hình vẽ SVG tự biên soạn mới 100%.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', GREY = '#475569', ORANGE = '#ea580c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function numCard(val) {
    var s = String(val);
    var sz = s.length > 7 ? 24 : s.length > 4 ? 32 : 46;
    return pic(T(80, 74, s, s, { size: sz, weight: 800, fill: INK }));
  }

  /** Two-stage story card (never prints intermediate or final result for questions) */
  function twoStageCard(a, step1Vi, step1En, step2Vi, step2En, opts) {
    var o = opts || {};
    var c1 = o.c1 || '#eff6ff', b1 = o.b1 || '#2563eb';
    var c2 = o.c2 || '#f0fdf4', b2 = o.b2 || '#16a34a';
    var data = ' data-a="' + a + '"' + (o.op1 ? ' data-op1="' + o.op1 + '"' : '') + (o.b != null ? ' data-b="' + o.b + '"' : '') +
      (o.op2 ? ' data-op2="' + o.op2 + '"' : '') + (o.c != null ? ' data-c="' + o.c + '"' : '');
    var s = '<g class="story-card"' + data + '>';
    s += '<rect x="12" y="42" width="78" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="2.6"/>';
    s += T(51, 98, String(a), String(a), { size: 38, weight: 800, fill: INK });
    s += arrow(94, 84, 114, 84, GREY, 4);
    s += '<rect x="118" y="34" width="122" height="100" rx="14" fill="' + c1 + '" stroke="' + b1 + '" stroke-width="2.4"/>';
    s += T(179, 76, step1Vi, step1En, { size: 22, weight: 800, fill: INK });
    s += arrow(244, 84, 262, 84, GREY, 4);
    s += '<rect x="266" y="34" width="122" height="100" rx="14" fill="' + c2 + '" stroke="' + b2 + '" stroke-width="2.4"/>';
    s += T(327, 76, step2Vi, step2En, { size: 22, weight: 800, fill: INK });
    s += T(200, 174, o.footVi || 'Lúc sau: ?', o.footEn || 'At the end: ?', { size: 24, weight: 800, fill: BLUE });
    s += '</g>';
    return card(s, 214);
  }

  /** Two-step flow card: start number, two signed arrows, two question marks (never prints a result) */
  function jumpLineCard(a, op1, b, op2, c) {
    var s1 = (op1 === '-' ? '− ' : '+ ') + b, s2 = (op2 === '-' ? '− ' : '+ ') + c;
    var box = function (x, val, col) {
      return '<rect x="' + (x - 42) + '" y="66" width="84" height="80" rx="14" fill="#ffffff" stroke="' + col + '" stroke-width="3"/>' + T(x, 119, val, val, { size: 38, weight: 800, fill: col });
    };
    var s = '<g class="jump-card" data-a="' + a + '" data-op1="' + op1 + '" data-b="' + b + '" data-op2="' + op2 + '" data-c="' + c + '">';
    s += box(58, String(a), INK) + box(200, '?', BLUE) + box(342, '?', GREEN);
    s += arrow(104, 106, 154, 106, BLUE, 5) + arrow(246, 106, 296, 106, GREEN, 5);
    s += T(129, 52, s1, s1, { size: 30, weight: 800, fill: BLUE }) + T(271, 52, s2, s2, { size: 30, weight: 800, fill: GREEN });
    return card(s + '</g>', 172);
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: 14 kids on bus -> 6 get off -> 3 get on -> ?
  var figHook = twoStageCard(14, 'xuống 6', '6 off', 'lên 3', '3 on', {
    op1: '-', b: 6, op2: '+', c: 3, footVi: 'Trên xe còn: ?', footEn: 'On bus now: ?'
  });

  // Why Chain 1: 15 - 5 + 4 = 10 + 4 = 14 (example only, 14 never used as question answer)
  var chainLeft = card(
    '<rect x="24" y="22" width="352" height="66" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>' +
    T(200, 66, '15 − 5 + 4', '15 − 5 + 4', { size: 36, weight: 800, fill: INK }) +
    arrow(200, 92, 200, 124, BLUE, 4) +
    '<rect x="24" y="130" width="352" height="64" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.4"/>' +
    T(200, 174, '15 − 5 = 10', '15 − 5 = 10', { size: 34, weight: 800, fill: BLUE }), 212);

  var chainNext = card(
    '<rect x="24" y="22" width="352" height="66" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>' +
    T(200, 66, '10 + 4', '10 + 4', { size: 36, weight: 800, fill: BLUE }) +
    arrow(200, 92, 200, 124, GREEN, 4) +
    '<rect x="24" y="130" width="352" height="64" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.4"/>' +
    T(200, 174, '10 + 4 = 14', '10 + 4 = 14', { size: 34, weight: 800, fill: GREEN }), 212);

  // Check 1 (w-compute-plain): 48 - 12 + 3 = ?
  var figCheck1 = jumpLineCard(48, '-', 12, '+', 3);

  // Why Chain 2: each sign tells a step in story order
  var chainSigns = card(
    '<rect x="18" y="20" width="174" height="150" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.5"/>' +
    T(105, 86, '+', '+', { size: 52, weight: 800, fill: GREEN }) +
    T(105, 130, 'Thêm, lên', 'Add, get on', { size: 22, weight: 800, fill: INK }) +
    '<rect x="208" y="20" width="174" height="150" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/>' +
    T(295, 86, '−', '−', { size: 52, weight: 800, fill: ORANGE }) +
    T(295, 130, 'Bớt, xuống', 'Take, get off', { size: 22, weight: 800, fill: INK }), 190);

  var chainOrder = twoStageCard(10, 'thêm 2', 'add 2', 'bớt 1', 'take 1', {
    op1: '+', b: 2, op2: '-', c: 1, footVi: '10 + 2 − 1', footEn: '10 + 2 − 1'
  });

  // Check 2 (w-story-expr): basket 25 -> take 7 -> add 4
  var figCheck2 = twoStageCard(25, 'lấy ra 7', 'take 7', 'bỏ thêm 4', 'add 4', {
    op1: '-', b: 7, op2: '+', c: 4, footVi: 'Chọn phép tính', footEn: 'Pick calculation'
  });

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>'; };
    var s = b(14, 14) + T(104, 78, '15 − 5 + 4', '15 − 5 + 4', { size: 26, weight: 800, fill: INK }) +
      arrow(56, 102, 152, 102, BLUE, 4) + T(104, 146, 'Trái sang phải', 'Left to right', { size: 22, weight: 800, fill: BLUE });
    s += b(206, 14) + T(296, 76, '15 − 5 = 10', '15 − 5 = 10', { size: 24, weight: 800, fill: BLUE }) +
      T(296, 146, 'Bước 1 trước', 'Step 1 first', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + T(104, 268, '10 + 4 = 14', '10 + 4 = 14', { size: 24, weight: 800, fill: GREEN }) +
      T(104, 336, 'Làm tiếp bước 2', 'Then step 2', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + T(296, 268, '+  /  −', '+  /  −', { size: 36, weight: 800, fill: ORANGE }) +
      T(296, 336, 'Đúng thứ tự', 'Story order', { size: 22, weight: 800, fill: INK });
    return card(s, 396);
  })();

  var kpDir = card(arrow(44, 96, 156, 96, BLUE, 6) + T(282, 92, 'Trái sang phải', 'Left to right', { size: 26, weight: 800, fill: INK }), 190);
  var kpStep1 = card(T(100, 106, '15 − 5', '15 − 5', { size: 36, weight: 800, fill: BLUE }) + T(282, 92, 'Phép trái trước', 'Left step first', { size: 26, weight: 800, fill: INK }), 190);
  var kpStep2 = card(T(100, 106, '10 + 4', '10 + 4', { size: 36, weight: 800, fill: GREEN }) + T(282, 92, 'Rồi làm phép phải', 'Then do right step', { size: 24, weight: 800, fill: INK }), 190);
  var kpStory = card(T(100, 106, '+  /  −', '+  /  −', { size: 42, weight: 800, fill: ORANGE }) + T(284, 78, ['Theo thứ tự', 'câu chuyện'], 'Follow story order', { size: 24, weight: 800, fill: INK }), 190);

  // Practice 1 (compute with regrouping/carry): 52 - 18 + 9
  var figP1 = jumpLineCard(52, '-', 18, '+', 9);

  // Practice 2 (connect): shelf 32 -> add 9 -> lend 6
  var figP2 = twoStageCard(32, 'thêm 9', 'add 9', ['cho mượn', '6'], 'lend 6', {
    op1: '+', b: 9, op2: '-', c: 6, footVi: 'Chọn phép tính', footEn: 'Pick calculation'
  });

  // Practice 3 (find-error): Binh's neutral board: 34 - 10 + 6 = 34 - 16 = 18
  var figP3 = card(
    '<rect x="34" y="16" width="332" height="184" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="2.8"/>' +
    T(200, 62, '34 − 10 + 6', '34 − 10 + 6', { size: 34, weight: 800, fill: INK }) +
    T(200, 118, '= 34 − 16', '= 34 − 16', { size: 34, weight: 800, fill: INK }) +
    T(200, 174, '= 18', '= 18', { size: 34, weight: 800, fill: INK }), 216);

  // Practice 4 (what-if): Swap signs in 26 - 6 + 4 -> 26 + 6 - 4 (no answers printed)
  var figP4 = card(
    '<rect x="34" y="18" width="332" height="62" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>' +
    T(200, 62, '26 − 6 + 4', '26 − 6 + 4', { size: 36, weight: 800, fill: INK }) +
    arrow(200, 84, 200, 116, GREY, 4) +
    '<rect x="34" y="122" width="332" height="62" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.4"/>' +
    T(200, 166, '26 + 6 − 4', '26 + 6 − 4', { size: 36, weight: 800, fill: INK }), 204);

  // Apply 1 (real-world): Pond 35 ducks -> 11 swim away -> 7 come -> ?
  var figA1 = twoStageCard(35, 'bơi đi 11', '11 leave', 'bơi tới 7', '7 come', {
    op1: '-', b: 11, op2: '+', c: 7, footVi: 'Dưới ao còn: ?', footEn: 'In the pond now: ?'
  });

  // Apply 2 (real-world): Crate 45 apples -> sell 17 -> give away 6 -> ?
  var figA2 = twoStageCard(45, 'bán 17', 'sell 17', 'biếu 6', 'give 6', {
    op1: '-', b: 17, op2: '-', c: 6, footVi: 'Trong thùng còn: ?', footEn: 'Apples left: ?'
  });

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optErrAdd = pic(T(80, 74, '10 + 6', '10 + 6', { size: 36, weight: 800, fill: INK }));
  var optErrOrder = pic(arrow(130, 60, 30, 60, INK, 5));
  var optErrSub = pic(T(80, 74, '34 − 16', '34 − 16', { size: 34, weight: 800, fill: INK }));

  var optSame = pic(T(80, 78, '=', '=', { size: 52, weight: 800, fill: INK }));
  var optSmaller = pic(arrow(80, 26, 80, 96, INK, 5));
  var optLarger = pic(arrow(80, 96, 80, 26, INK, 5));

  var lesson = {
    id: 'm2-left-to-right',
    version: 1,
    minutes: 15,
    summary: q('Phép tính có hai dấu cộng, trừ thì làm lần lượt từ trái sang phải theo đúng thứ tự câu chuyện.', 'For two steps of adding and subtracting, work from left to right in the order of the story.'),
    terms: [
      { vi: 'từ trái sang phải', en: 'left to right', note: q('Tính phép bên trái trước, lấy kết quả đó làm tiếp phép bên phải.', 'Work out the left step first, then use that result for the right step.') },
      { vi: 'kết quả ở giữa', en: 'middle result', note: q('Số tìm được sau khi làm xong phép tính đầu tiên.', 'The number you get after finishing the first step.') },
      { vi: 'hai chặng', en: 'two steps', note: q('Câu chuyện có hai việc thêm vào hoặc bớt đi nối tiếp nhau.', 'A story with two adding or taking-away events in a row.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Tính phép tính có hai dấu cộng trừ lớp 2', 'Two-step addition and subtraction Grade 2 (Vietnamese)'), url: searchUrl('toán lớp 2 phép tính có hai dấu cộng trừ từ trái sang phải') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cộng trừ hai bước từ trái sang phải (tiếng Anh)', 'Two step addition and subtraction left to right grade 2'), url: searchUrl('two step addition subtraction left to right grade 2 maths') }
    ],
    steps: {
      hook: {
        scenario: q('Xe có 14 bạn. Tới bến, 6 bạn xuống rồi 3 bạn lên xe.', 'A bus has 14 kids. At the stop, 6 get off and 3 get on.'),
        figure: { svg: figHook, alt: q('Xe có 14 bạn, chặng một xuống 6 bạn, chặng hai lên 3 bạn, hỏi lúc sau còn mấy bạn.', 'Bus starts with 14 kids, 6 get off, then 3 get on; how many now?') },
        prompt: q('Lúc sau trên xe có bao nhiêu bạn?', 'How many kids are on the bus now?'),
        options: [
          /* Lỗi: gộp 6 + 3 = 9 rồi lấy 14 - 9 = 5 */
          { text: q('5 bạn', '5 kids'), svg: numCard(5), alt: q('Thẻ số 5.', 'Number card 5.') },
          /* Lỗi: dừng lại sau bước đầu 14 - 6 = 8 */
          { text: q('8 bạn', '8 kids'), svg: numCard(8), alt: q('Thẻ số 8.', 'Number card 8.') },
          /* Đúng: 14 - 6 = 8, 8 + 3 = 11 */
          { text: q('11 bạn', '11 kids'), svg: numCard(11), alt: q('Thẻ số 11.', 'Number card 11.') }
        ],
        answer: 2,
        reveal: q('11 bạn. Làm từ trái sang phải: 14 trừ 6 còn 8 bạn, rồi 8 cộng 3 thành 11 bạn.', '11 kids. Work left to right: 14 minus 6 leaves 8 kids, then 8 plus 3 makes 11 kids.')
      },
      explore: {
        intro: q('Con chọn phép tính khớp chuyến xe buýt rồi cho xe chạy qua từng bến.', 'Pick the calculation for the bus trip, then move the bus through each stop.'),
        widget: 'm2-left-to-right/bus',
        tasks: [
          { id: 'expr', text: q('Chọn đúng phép tính cho chuyến xe buýt.', 'Pick the matching calculation for the bus trip.'), auto: true },
          { id: 'stops', text: q('Bấm Qua bến 1, Qua bến 2 rồi chọn số khách cuối cùng.', 'Tap Stop 1, Stop 2, then pick the final number of riders.'), auto: true },
          { id: 'predict', text: q('Mở Đoán trước: đoán ai tính đúng 20 − 8 + 5 rồi bấm Cho xe chạy.', 'Open Predict: guess who is right on 20 − 8 + 5, then tap Run the bus.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tính lần lượt từ trái sang phải', 'Work from left to right'), items: [
            { text: q('Tính phép bên trái trước để ra số ở giữa.', 'Do the left step first to get the middle number.'), svg: chainLeft, alt: q('Phép tính 15 trừ 5 cộng 4: làm 15 trừ 5 bằng 10 trước.', 'In 15 minus 5 plus 4, do 15 minus 5 equals 10 first.') },
            { text: q('Lấy số ở giữa làm tiếp phép bên phải.', 'Use the middle number for the right step.'), svg: chainNext, alt: q('Lấy 10 cộng 4 bằng 14.', 'Take 10 plus 4 equals 14.') }
          ] },
          { type: 'check', question: {
            id: 'w-compute-plain', type: 'mcq',
            prompt: q('Tính từ trái sang phải: 48 − 12 + 3 bằng bao nhiêu?', 'Work left to right: what is 48 − 12 + 3?'),
            figure: { svg: figCheck1, alt: q('Sơ đồ bắt đầu từ 48, bước một trừ 12, bước hai cộng 3.', 'A two-step diagram starting at 48, first step minus 12, second step plus 3.') },
            options: [
              /* Đúng: 48 - 12 = 36, 36 + 3 = 39 */
              { text: q('39', '39'), svg: numCard(39), alt: q('Thẻ số 39.', 'Number card 39.'), correct: true, feedback: q('Đúng rồi. 48 trừ 12 bằng 36, rồi 36 cộng 3 bằng 39.', 'Right. 48 minus 12 is 36, then 36 plus 3 is 39.') },
              /* Lỗi: làm phép cộng bên phải trước (12 + 3 = 15, 48 - 15 = 33) */
              { text: q('33', '33'), svg: numCard(33), alt: q('Thẻ số 33.', 'Number card 33.'), feedback: q('Con làm 12 cộng 3 trước rồi. Hãy tính phép bên trái 48 trừ 12 trước nhé.', 'You added 12 and 3 first. Work out 48 minus 12 on the left first.') },
              /* Lỗi: dừng lại sau bước đầu (48 - 12 = 36) */
              { text: q('36', '36'), svg: numCard(36), alt: q('Thẻ số 36.', 'Number card 36.'), feedback: q('36 mới là kết quả sau bước đầu. Con nhớ làm tiếp bước cộng 3 nhé.', '36 is only the middle number. Remember to do the plus 3 step next.') }
            ],
            explain: q('Tính từ trái sang phải: 48 − 12 = 36, rồi 36 + 3 = 39.', 'Left to right: 48 − 12 = 36, then 36 + 3 = 39.')
          } },
          { type: 'callout', kind: 'myth', text: q('Không phải lúc nào cũng cộng trước trừ sau. Cứ làm lần lượt từ trái sang phải thì luôn đúng.', 'You do not always add before subtracting. Working left to right is always right.') },
          { type: 'chain', title: q('Mỗi dấu kể một chặng chuyện', 'Each sign tells a step'), items: [
            { text: q('Thêm vào viết dấu cộng, bớt đi viết dấu trừ.', 'Adding uses plus; taking away uses minus.'), svg: chainSigns, alt: q('Ô dấu cộng ghi thêm, lên; ô dấu trừ ghi bớt, xuống.', 'Plus box says add, get on; minus box says take, get off.') },
            { text: q('Viết các dấu theo đúng thứ tự xảy ra.', 'Write the signs in the order events happen.'), svg: chainOrder, alt: q('Bắt đầu 10, thêm 2 rồi bớt 1 viết là 10 cộng 2 trừ 1.', 'Start with 10, add 2 then take 1 is written 10 plus 2 minus 1.') }
          ] },
          { type: 'check', question: {
            id: 'w-story-expr', type: 'mcq',
            prompt: q('Rổ có 25 quả cam. Lấy ra 7, bỏ thêm 4. Chọn phép tính.', 'A basket has 25 oranges. Take 7 out, then add 4. Pick the calculation.'),
            figure: { svg: figCheck2, alt: q('Rổ có 25 quả cam, bước một lấy ra 7 quả, bước hai bỏ thêm 4 quả.', 'Basket starts with 25 oranges, first take 7 out, then add 4.') },
            options: [
              /* Lỗi: đảo ngược thứ tự hai dấu */
              { text: q('25 + 7 − 4', '25 + 7 − 4'), svg: numCard('25 + 7 − 4'), alt: q('Phép tính 25 cộng 7 trừ 4.', '25 plus 7 minus 4.'), feedback: q('Việc đầu tiên là lấy ra 7 quả. Lấy ra thì viết dấu cộng hay dấu trừ trước?', 'The first event is taking 7 out. Should the first sign be plus or minus?') },
              /* Đúng: bớt 7 rồi thêm 4 */
              { text: q('25 − 7 + 4', '25 − 7 + 4'), svg: numCard('25 − 7 + 4'), alt: q('Phép tính 25 trừ 7 cộng 4.', '25 minus 7 plus 4.'), correct: true, feedback: q('Đúng rồi. Lấy ra 7 viết trừ 7 trước, bỏ thêm 4 viết cộng 4 sau.', 'Right. Taking 7 out writes minus 7 first, then adding 4 writes plus 4.') },
              /* Lỗi: trừ cả hai số khi chỉ có một lần bớt */
              { text: q('25 − 7 − 4', '25 − 7 − 4'), svg: numCard('25 − 7 − 4'), alt: q('Phép tính 25 trừ 7 trừ 4.', '25 minus 7 minus 4.'), feedback: q('Ở chặng hai, 4 quả được bỏ thêm vào rổ. Bỏ thêm vào dùng dấu nào con?', 'In the second step, 4 oranges are added. Which sign means adding?') }
            ],
            explain: q('Viết dấu theo thứ tự câu chuyện: lấy ra thì trừ 7, bỏ thêm thì cộng 4.', 'Match the story order: take 7 is − 7, add 4 is + 4, giving 25 − 7 + 4.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: tính từ trái sang phải, làm bước 1 trước, lấy kết quả làm tiếp bước 2, viết dấu đúng thứ tự chuyện.', 'Four boxes: work left to right, do step 1 first, use middle result for step 2, follow story order.') },
        keyPoints: [
          { text: q('Tính từ trái sang phải.', 'Work from left to right.'), svg: kpDir, alt: q('Mũi tên từ trái sang phải.', 'Arrow from left to right.') },
          { text: q('Làm phép bên trái trước.', 'Do the left step first.'), svg: kpStep1, alt: q('Phép tính bên trái 15 trừ 5.', 'Left step 15 minus 5.') },
          { text: q('Lấy kết quả làm phép sau.', 'Use it for the next step.'), svg: kpStep2, alt: q('Bước tiếp theo 10 cộng 4.', 'Next step 10 plus 4.') },
          { text: q('Viết dấu theo thứ tự chuyện.', 'Write signs in story order.'), svg: kpStory, alt: q('Dấu cộng và dấu trừ.', 'Plus and minus signs.') }
        ],
        links: [
          { lesson: 'm2-add-sub-100', note: q('Mỗi bước trong phép tính hai dấu dùng lại cách cộng, trừ trong phạm vi 100 đã học.', 'Each step in a two-sign calculation uses addition and subtraction within 100.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-compute-carry', type: 'mcq', kind: 'compute',
            prompt: q('Tính từ trái sang phải: 52 − 18 + 9 bằng bao nhiêu?', 'Work left to right: what is 52 − 18 + 9?'),
            figure: { svg: figP1, alt: q('Sơ đồ bắt đầu từ 52, bước một trừ 18, bước hai cộng 9.', 'A two-step diagram starting at 52, first minus 18, then plus 9.') },
            options: [
              /* Lỗi: làm phép cộng bên phải trước (18 + 9 = 27, 52 - 27 = 25) */
              { text: q('25', '25'), svg: numCard(25), alt: q('Thẻ số 25.', 'Number card 25.'), feedback: q('Con gộp 18 với 9 trước rồi. Hãy tính phép trừ bên trái 52 trừ 18 trước nhé.', 'You added 18 and 9 first. Work out 52 minus 18 on the left first.') },
              /* Lỗi: dừng lại sau bước đầu (52 - 18 = 34) */
              { text: q('34', '34'), svg: numCard(34), alt: q('Thẻ số 34.', 'Number card 34.'), feedback: q('34 là kết quả sau bước đầu. Con nhớ cộng thêm 9 ở bước hai nhé.', '34 is the middle result. Remember to add 9 in the second step.') },
              /* Đúng: 52 - 18 = 34, 34 + 9 = 43 */
              { text: q('43', '43'), svg: numCard(43), alt: q('Thẻ số 43.', 'Number card 43.'), correct: true, feedback: q('Đúng rồi. 52 trừ 18 bằng 34, rồi 34 cộng 9 bằng 43.', 'Right. 52 minus 18 is 34, then 34 plus 9 is 43.') }
            ],
            explain: q('Tính từ trái sang phải có nhớ: 52 − 18 = 34, rồi 34 + 9 = 43.', 'Work left to right with regrouping: 52 − 18 = 34, then 34 + 9 = 43.') },
          { id: 'p-story-shelf', type: 'mcq', kind: 'connect',
            prompt: q('Kệ có 32 quyển sách. Thêm 9, cho mượn 6. Chọn phép tính.', 'A shelf has 32 books. Add 9 books, then lend 6 out. Pick the calculation.'),
            figure: { svg: figP2, alt: q('Kệ có 32 quyển sách, chặng một xếp thêm 9 quyển, chặng hai cho mượn 6 quyển.', 'Shelf starts with 32 books, first add 9, then lend 6.') },
            options: [
              /* Đúng: thêm 9 rồi bớt 6 */
              { text: q('32 + 9 − 6', '32 + 9 − 6'), svg: numCard('32 + 9 − 6'), alt: q('Phép tính 32 cộng 9 trừ 6.', '32 plus 9 minus 6.'), correct: true, feedback: q('Đúng rồi. Xếp thêm 9 là cộng 9, cho mượn 6 là trừ 6 theo đúng thứ tự.', 'Right. Adding 9 is plus 9, then lending 6 is minus 6, in order.') },
              /* Lỗi: đảo ngược hai dấu */
              { text: q('32 − 9 + 6', '32 − 9 + 6'), svg: numCard('32 − 9 + 6'), alt: q('Phép tính 32 trừ 9 cộng 6.', '32 minus 9 plus 6.'), feedback: q('Chặng một là xếp thêm 9 quyển lên kệ. Xếp thêm dùng dấu nào trước con?', 'The first step puts 9 more books on the shelf. Which sign comes first?') },
              /* Lỗi: cộng cả hai số dù chặng hai cho mượn */
              { text: q('32 + 9 + 6', '32 + 9 + 6'), svg: numCard('32 + 9 + 6'), alt: q('Phép tính 32 cộng 9 cộng 6.', '32 plus 9 plus 6.'), feedback: q('Ở chặng hai, 6 quyển được cho bạn mượn đi. Số sách trên kệ tăng hay giảm?', 'In the second step, 6 books are lent out. Does the shelf have more or fewer?') }
            ],
            explain: q('Xếp thêm là cộng, cho mượn là trừ, nên phép tính đúng là 32 + 9 − 6.', 'Adding is plus and lending is minus, so the calculation is 32 + 9 − 6.') },
          { id: 'p-find-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bình tính như trong hình và ra 18. Bình sai ở đâu?', 'Binh worked it out as shown and got 18. What went wrong?'),
            figure: { svg: figP3, alt: q('Bảng ghi bài của Bình: 34 trừ 10 cộng 6 bằng 34 trừ 16 bằng 18.', 'Binh\'s board shows 34 minus 10 plus 6 equals 34 minus 16 equals 18.') },
            options: [
              /* Lỗi nhiễu: nghi tính nhầm 10 + 6 */
              { text: q('Cộng nhầm số 10 với 6', 'Added 10 and 6 wrongly'), svg: optErrAdd, alt: q('Phép tính 10 cộng 6.', '10 plus 6.'), feedback: q('10 cộng 6 đúng bằng 16. Con xem Bình đã làm phép nào trước tiên nhé.', '10 plus 6 really is 16. Look at which step Binh did first.') },
              /* Đúng: làm phép cộng bên phải trước */
              { text: q('Làm phép bên phải trước', 'Did the right step first'), svg: optErrOrder, alt: q('Mũi tên chỉ ngược từ phải sang trái.', 'Arrow pointing right to left.'), correct: true, feedback: q('Đúng rồi. Bình cộng 10 với 6 bên phải trước thay vì lấy 34 trừ 10 bên trái trước.', 'Right. Binh added 10 and 6 on the right instead of doing 34 minus 10 first.') },
              /* Lỗi nhiễu: nghi tính nhầm 34 - 16 */
              { text: q('Trừ nhầm số 34 với 16', 'Subtracted 16 from 34 wrongly'), svg: optErrSub, alt: q('Phép tính 34 trừ 16.', '34 minus 16.'), feedback: q('34 trừ 16 đúng bằng 18. Lỗi của Bình nằm ngay ở bước đầu tiên, con nhìn lại nhé.', '34 minus 16 really is 18. Binh\'s mistake happened right at the first step.') }
            ],
            explain: q('Phải tính từ trái sang phải: 34 − 10 = 24, rồi 24 + 6 = 30.', 'Work left to right: 34 − 10 = 24, then 24 + 6 = 30.') },
          { id: 'p-swap-signs', type: 'mcq', kind: 'what-if',
            prompt: q('Đổi hai dấu trong 26 − 6 + 4. Kết quả mới thế nào?', 'Swap the two signs in 26 − 6 + 4. How does the answer change?'),
            figure: { svg: figP4, alt: q('Trên ghi 26 trừ 6 cộng 4, mũi tên xuống dưới ghi 26 cộng 6 trừ 4.', 'Top shows 26 minus 6 plus 4; arrow down to 26 plus 6 minus 4.') },
            options: [
              /* Lỗi: tưởng đổi dấu cộng trừ không đổi kết quả */
              { text: q('Vẫn bằng lúc đầu', 'Stays the exact same'), svg: optSame, alt: q('Dấu bằng.', 'An equals sign.'), feedback: q('Con thử tính cả hai phép từ trái sang phải rồi so hai kết quả xem nhé.', 'Work out both expressions left to right and compare the two results.') },
              /* Lỗi: đoán ngược hướng tăng giảm */
              { text: q('Nhỏ hơn lúc đầu', 'Gets smaller than before'), svg: optSmaller, alt: q('Mũi tên hướng xuống.', 'Arrow pointing down.'), feedback: q('Phép mới cộng thêm 6 rồi mới trừ 4. Con tính 26 cộng 6 trừ 4 xem lớn hơn hay nhỏ hơn?', 'The new one adds 6 and only takes 4. Work out 26 plus 6 minus 4 to compare.') },
              /* Đúng: 24 -> 28 lớn hơn lúc đầu */
              { text: q('Lớn hơn lúc đầu', 'Gets larger than before'), svg: optLarger, alt: q('Mũi tên hướng lên.', 'Arrow pointing up.'), correct: true, feedback: q('Đúng rồi. 26 trừ 6 cộng 4 bằng 24, còn 26 cộng 6 trừ 4 bằng 28 nên lớn hơn.', 'Right. 26 minus 6 plus 4 is 24, while 26 plus 6 minus 4 is 28, which is larger.') }
            ],
            explain: q('Đổi dấu làm bớt 6 thêm 4 (24) thành thêm 6 bớt 4 (28), nên kết quả lớn hơn.', 'Swapping changes taking 6 and adding 4 (24) into adding 6 and taking 4 (28), making it larger.') }
        ]
      },
      apply: {
        intro: q('Giải các bài toán hai chặng quen thuộc quanh con.', 'Solve familiar two-step stories from everyday life.'),
        questions: [
          {
            id: 'a-duck-pond', kind: 'real-world', type: 'mcq',
            prompt: q('Ao có 35 con vịt. 11 con bơi đi, 7 con bơi tới. Còn mấy?', 'A pond has 35 ducks. 11 swim away, then 7 come. How many now?'),
            figure: { svg: figA1, alt: q('Ao có 35 con vịt, chặng một 11 con bơi đi, chặng hai 7 con bơi tới.', 'A pond starts with 35 ducks; first 11 swim away, then 7 come.') },
            options: [
              { text: q('31 con vịt', '31 ducks'), svg: numCard(31), alt: q('Thẻ số 31.', 'Number card 31.'), correct: true, feedback: q('Đúng rồi. 35 trừ 11 còn 24 con, rồi 24 cộng 7 thành 31 con.', 'Right. 35 minus 11 leaves 24, then 24 plus 7 makes 31 ducks.') },
              { text: q('17 con vịt', '17 ducks'), svg: numCard(17), alt: q('Thẻ số 17.', 'Number card 17.'), feedback: q('Con bớt cả 11 và 7 rồi. 7 con sau bơi tới thì dưới ao nhiều thêm hay ít đi?', 'You took away both 11 and 7. When 7 come, does the pond have more or fewer?') },
              { text: q('24 con vịt', '24 ducks'), svg: numCard(24), alt: q('Thẻ số 24.', 'Number card 24.'), feedback: q('24 là lúc 11 con vừa bơi đi. Sau đó còn chuyện gì xảy ra nữa con?', '24 is just after 11 swam away. What happens after that?') }
            ],
            explain: q('Theo thứ tự câu chuyện: 35 − 11 = 24, rồi 24 + 7 = 31 con.', 'In story order: 35 − 11 = 24, then 24 + 7 = 31 ducks.')
          },
          { id: 'a-apples-two', type: 'mcq', kind: 'real-world',
            prompt: q('Thùng có 45 quả táo. Bán 17 quả rồi biếu 6 quả. Còn mấy quả?', 'A crate has 45 apples. Sell 17, then give away 6. How many left?'),
            figure: { svg: figA2, alt: q('Thùng có 45 quả táo, chặng một bán 17 quả, chặng hai biếu 6 quả.', 'Crate starts with 45 apples, first sell 17, then give away 6.') },
            options: [
              /* Lỗi: dừng sau bước đầu 45 - 17 = 28 */
              { text: q('28 quả táo', '28 apples'), svg: numCard(28), alt: q('Thẻ số 28.', 'Number card 28.'), feedback: q('28 mới là số táo còn lại sau khi bán 17 quả. Con trừ tiếp 6 quả biếu nữa nhé.', '28 is only after selling 17 apples. Take away the 6 given away too.') },
              /* Đúng: 45 - 17 = 28, 28 - 6 = 22 */
              { text: q('22 quả táo', '22 apples'), svg: numCard(22), alt: q('Thẻ số 22.', 'Number card 22.'), correct: true, feedback: q('Đúng rồi. 45 trừ 17 còn 28 quả, rồi 28 trừ 6 còn 22 quả táo.', 'Right. 45 minus 17 leaves 28 apples, then 28 minus 6 leaves 22 apples.') },
              /* Lỗi: làm phép trừ bên phải trước (17 - 6 = 11, 45 - 11 = 34) */
              { text: q('34 quả táo', '34 apples'), svg: numCard(34), alt: q('Thẻ số 34.', 'Number card 34.'), feedback: q('Con lấy 17 trừ 6 trước nên ra nhiều hơn. Hãy làm từ trái sang phải: 45 trừ 17 trước nhé.', 'You did 17 minus 6 first. Work left to right: start with 45 minus 17.') }
            ],
            explain: q('Tính từ trái sang phải: 45 − 17 = 28, rồi 28 − 6 = 22 quả táo.', 'Work left to right: 45 − 17 = 28, then 28 − 6 = 22 apples.') }
        ],
        mission: q('Con hãy tự kể một chuyện hai chặng với đồ chơi ở nhà rồi viết phép tính có hai dấu cộng, trừ và tính từ trái sang phải nhé.', 'Make up a two-step story with toys at home, write the two-sign calculation and work it out left to right.')
      },
      review: {
        cards: [
          { id: 'c-rule', front: q('Phép tính có hai dấu cộng, trừ thì tính theo chiều nào?', 'In which direction do you work two steps of plus and minus?'), back: q('Tính lần lượt từ trái sang phải.', 'Work step by step from left to right.'), figure: { svg: kpDir, alt: q('Mũi tên từ trái sang phải.', 'Arrow from left to right.') } },
          { id: 'c-steps', front: q('Tính 15 − 5 + 4 theo mấy bước?', 'How many steps do you use for 15 − 5 + 4?'), back: q('Hai bước: tính 15 − 5 = 10 trước, rồi tính 10 + 4 = 14.', 'Two steps: first 15 − 5 = 10, then 10 + 4 = 14.'), figure: { svg: kpStep1, alt: q('Bước một 15 trừ 5.', 'Step one 15 minus 5.') } },
          { id: 'c-trap', front: q('Trong 20 − 8 + 5, có làm 8 + 5 trước không?', 'In 20 − 8 + 5, do you do 8 + 5 first?'), back: q('Không. Tính 20 − 8 = 12 trước, rồi 12 + 5 = 17.', 'No. Do 20 − 8 = 12 first, then 12 + 5 = 17.'), figure: { svg: kpStep2, alt: q('Lấy kết quả làm tiếp.', 'Use middle result next.') } },
          { id: 'c-story', front: q('Khi gặp bài toán hai chặng, viết các dấu thế nào?', 'How do you write signs for a two-step story?'), back: q('Thêm vào viết dấu cộng, bớt đi viết dấu trừ theo đúng thứ tự xảy ra.', 'Write plus for adding and minus for taking away, in the order they happen.'), figure: { svg: kpStory, alt: q('Dấu cộng và dấu trừ.', 'Plus and minus signs.') } },
          { id: 'c-always', front: q('Có phải làm sai thứ tự lúc nào cũng ra đáp án sai không?', 'Does changing the order always give the wrong answer?'), back: q('Không hẳn (như 30 + 5 + 2), nhưng cứ từ trái sang phải thì luôn đúng.', 'Not always (like 30 + 5 + 2), yet going left to right is always right.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
