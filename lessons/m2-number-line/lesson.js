/* [Gemini] m2-number-line · Tia số, số liền trước, số liền sau (grade 2, Toán).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT),
 * mạch Số và phép tính Toán lớp 2; tên bài và diễn đạt chưa đối chiếu với bản in SGK Toán 2.
 * Grade 2: every question is mcq with 3 picture options { text, svg, alt };
 * all number lines use the shared equal-spaced renderer KL.widgets['m2-number-line/hop'].art.numberLine.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var ART = KL.widgets['m2-number-line/hop'].art;
  var INK = '#1e293b', BLUE = '#2563eb', GREY = '#475569', GREEN = '#15803d';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function label(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 26, weight: 800, fill: fill || INK }); }
  function numText(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 34, weight: 800, fill: fill || INK }); }

  /** Uniform 3-option answer card: a clean tick mark on a short line with the number below. */
  function tickCard(n) {
    return pic(
      '<line x1="22" y1="42" x2="138" y2="42" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<line x1="80" y1="30" x2="80" y2="54" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="80" cy="42" r="6" fill="' + BLUE + '"/>' +
      numText(80, 96, n, 44, INK)
    );
  }

  /** Uniform book page answer card. */
  function pageCard(n) {
    return pic(
      '<rect x="34" y="16" width="92" height="88" rx="8" fill="#ffffff" stroke="#92400e" stroke-width="3"/>' +
      '<line x1="48" y1="34" x2="112" y2="34" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="48" y1="48" x2="98" y2="48" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>' +
      numText(80, 90, n, 38, INK)
    );
  }

  /** Uniform cinema seat answer card. */
  function seatCard(n) {
    return pic(
      '<rect x="38" y="20" width="84" height="58" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
      '<rect x="30" y="74" width="100" height="24" rx="8" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/>' +
      numText(80, 62, n, 38, INK)
    );
  }

  /** Direction card for p-find-err: an arrow left or right with the size of the step above it. */
  function shiftCard(left, n) {
    return pic('<line x1="30" y1="80" x2="130" y2="80" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="' + (left ? 'M46,64 L30,80 L46,96' : 'M114,64 L130,80 L114,96') + '" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      numText(80, 56, n, 38, BLUE));
  }

  /* ---------- figures ---------- */
  var figHook = card(
    ART.numberLine({ start: 0, step: 2, count: 6, y: 100, hide: [8], frog: 6, hops: { from: 6, hops: 1 }, size: 24 }) +
    label(200, 174, 'Đếm thêm 2 mỗi vạch', 'Count by 2s', 26, GREY),
    220
  );

  var chainStart0 = card(
    ART.numberLine({ start: 0, step: 1, count: 6, y: 98, mark: 0, size: 24 }) +
    label(200, 170, 'Bắt đầu từ 0, cách đều nhau', 'Starts at 0, equal gaps', 26, GREY),
    216
  );
  var chainRightBig = card(
    ART.numberLine({ start: 0, step: 10, count: 3, y: 98, size: 26 }) +
    label(200, 170, 'Sang phải: số lớn dần', 'Right: numbers grow', 26, GREY),
    216
  );

  var chainPrevNext = card(
    ART.numberLine({ start: 31, step: 1, count: 4, y: 104, broken: true, mark: 33, hops: { from: 33, hops: 1 }, size: 26 }) +
    label(112, 42, 'Liền trước', 'Just before', 24, GREY) +
    label(292, 42, 'Liền sau', 'Just after', 24, BLUE) +
    label(200, 178, 'Một đoạn của tia số', 'Part of a number line', 26, GREY),
    222
  );
  var chainZeroFirst = card(
    ART.numberLine({ start: 0, step: 1, count: 5, y: 96, mark: 0, frog: 0, size: 26 }) +
    label(200, 170, '0 ở đầu tia số', '0 starts the line', 26, GREY),
    216
  );

  var figPrevBasic = card(
    ART.numberLine({ start: 43, step: 1, count: 5, y: 102, broken: true, hide: [45], mark: 46, hops: { from: 46, hops: -1 }, size: 24 }) +
    label(200, 176, 'Một đoạn của tia số', 'Part of a number line', 26, GREY),
    220
  );
  var figNextBasic = card(
    ART.numberLine({ start: 56, step: 1, count: 5, y: 102, broken: true, hide: [59], mark: 58, hops: { from: 58, hops: 1 }, size: 24 }) +
    label(200, 176, 'Một đoạn của tia số', 'Part of a number line', 26, GREY),
    220
  );

  var figSummary = (function () {
    function box(x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; }
    var s = box(14, 14) + box(206, 14) + box(14, 202) + box(206, 202);
    s += ART.numberLine({ start: 0, step: 1, count: 3, x0: 30, x1: 162, y: 74, mark: 0, size: 22 }) + label(104, 150, 'Từ vạch 0', 'From 0', 24);
    s += ART.numberLine({ start: 0, step: 10, count: 3, x0: 222, x1: 354, y: 74, size: 20 }) + label(296, 150, 'Đếm cách đều', 'Equal steps', 24);
    s += ART.numberLine({ start: 32, step: 1, count: 2, x0: 60, x1: 160, y: 264, broken: true, mark: 33, size: 22 }) + label(104, 342, 'Trước, sau', 'Before, after', 24);
    s += ART.numberLine({ start: 32, step: 1, count: 2, x0: 252, x1: 352, y: 264, broken: true, hops: { from: 32, hops: 1 }, size: 22 }) + label(296, 342, 'Phải lớn hơn', 'Right: larger', 24);
    return card(s, 392);
  })();

  var kpZero = card(ART.numberLine({ start: 0, step: 1, count: 5, y: 92, mark: 0, size: 26 }), 160);
  var kpRight = card(ART.numberLine({ start: 0, step: 10, count: 3, y: 92, size: 26 }), 160);
  var kpPrev = card(ART.numberLine({ start: 31, step: 1, count: 4, y: 92, broken: true, mark: 32, hops: { from: 33, hops: -1 }, size: 26 }), 160);
  var kpNext = card(ART.numberLine({ start: 31, step: 1, count: 4, y: 92, broken: true, mark: 34, hops: { from: 33, hops: 1 }, size: 26 }), 160);

  var figFindErr = card(
    '<rect x="96" y="16" width="208" height="58" rx="10" fill="#14532d" stroke="#78350f" stroke-width="6"/>' +
    T(200, 56, '69 → 68', '69 → 68', { size: 34, weight: 800, fill: '#f8fafc' }) +
    ART.numberLine({ start: 67, step: 1, count: 4, y: 126, broken: true, hide: [70], mark: 69, size: 24 }) +
    label(200, 198, 'Bin viết sai số liền sau', 'Bin wrote it wrong', 24, GREY),
    236
  );

  var figWhatIfTen = card(
    '<rect x="62" y="44" width="92" height="70" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="6 4"/>' +
    KL.svg.arrow(168, 79, 232, 79, GREY, 4) +
    '<rect x="246" y="44" width="92" height="70" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + numText(292, 93, 80, 40, INK) +
    label(200, 160, 'Số liền sau là 80', 'The number just after is 80', 26, GREY),
    206
  );

  var figStep5 = card(
    ART.numberLine({ start: 80, step: 5, count: 4, y: 102, broken: true, hide: [95], mark: 90, size: 24 }) +
    label(200, 176, 'Đếm thêm 5 mỗi vạch', 'Count by 5s', 26, GREY),
    220
  );

  var figStep10 = card(
    '<path d="M12,84 L20,84 L24,77 L30,91 L34,84 H366" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M356,76 L369,84 L356,92" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<line x1="150" y1="75" x2="150" y2="93" stroke="' + BLUE + '" stroke-width="4"/>' + numText(150, 126, 57, 28, BLUE) +
    '<line x1="282" y1="75" x2="282" y2="93" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="258" y="100" width="48" height="34" rx="6" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.8" stroke-dasharray="5 3"/>' +
    label(200, 176, 'Một đoạn của tia số', 'Part of a number line', 26, GREY),
    220
  );

  var figBookPage = card(
    '<rect x="38" y="24" width="162" height="132" rx="10" fill="#ffffff" stroke="#92400e" stroke-width="3.5"/>' +
    '<rect x="200" y="24" width="162" height="132" rx="10" fill="#fef3c7" stroke="#92400e" stroke-width="3.5"/>' +
    '<line x1="60" y1="54" x2="174" y2="54" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="60" y1="74" x2="156" y2="74" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="222" y1="54" x2="338" y2="54" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="222" y1="74" x2="318" y2="74" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="92" y="102" width="54" height="36" rx="6" fill="#f8fafc" stroke="' + BLUE + '" stroke-width="2.8" stroke-dasharray="5 3"/>' +
    numText(281, 134, '55', 40, INK) +
    label(200, 188, 'Hai trang liền nhau', 'Two pages side by side', 26, GREY),
    230
  );

  var figSeats = (function () {
    var s = '', nums = ['37', '38', '39', ''];
    for (var i = 0; i < 4; i++) {
      var x = 22 + i * 92;
      s += '<g class="obj-seat">' +
        '<rect x="' + x + '" y="36" width="76" height="62" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
        '<rect x="' + (x - 4) + '" y="94" width="84" height="24" rx="8" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/>';
      if (nums[i]) {
        s += numText(x + 38, 80, nums[i], 34, INK);
      } else {
        s += '<rect x="' + (x + 16) + '" y="50" width="44" height="32" rx="6" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.6" stroke-dasharray="5 3"/>';
      }
      s += '</g>';
    }
    s += label(200, 166, 'Hàng ghế đánh số liền nhau', 'Seats numbered in order', 26, GREY);
    return card(s, 212);
  })();

  var lesson = {
    id: 'm2-number-line',
    version: 1,
    minutes: 15,
    summary: q('Đọc tia số, tìm số liền trước và số liền sau.', 'Read number lines and find numbers just before and after.'),
    terms: [
      { vi: 'tia số', en: 'number line' },
      { vi: 'số liền trước', en: 'number just before' },
      { vi: 'số liền sau', en: 'number just after' },
      { vi: 'vạch chia', en: 'tick mark' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Tia số, số liền trước, số liền sau Toán lớp 2', 'Number lines, before and after Grade 2'), url: searchUrl('tia số số liền trước số liền sau toán lớp 2') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tia số và đếm cách đều (tiếng Anh)', 'Number lines and skip counting for kids'), url: searchUrl('number line before and after skip counting grade 2') }
    ],
    steps: {
      hook: {
        scenario: q('Tia số này đếm thêm 2 sau mỗi vạch: 0, 2, 4, 6.', 'This number line counts by 2s: 0, 2, 4, 6.'),
        figure: { svg: figHook, alt: q('Tia số đếm thêm 2: 0, 2, 4, 6, ô trống, 10, 12. Ếch ở số 6 nhảy 1 bước sang ô trống.', 'A number line counting by 2s: 0, 2, 4, 6, blank, 10, 12. A frog on 6 hops to the blank.') },
        prompt: q('Vạch trống ngay sau số 6 là số mấy?', 'Which number goes on the blank mark after 6?'),
        options: [
          { text: q('Số 7', 'Number 7'), svg: tickCard(7), alt: q('Vạch số 7.', 'Tick mark 7.') },
          { text: q('Số 8', 'Number 8'), svg: tickCard(8), alt: q('Vạch số 8.', 'Tick mark 8.') },
          { text: q('Số 9', 'Number 9'), svg: tickCard(9), alt: q('Vạch số 9.', 'Tick mark 9.') }
        ],
        answer: 1,
        reveal: q('Là số 8. Mỗi bước trên tia số này tăng thêm 2, nên 6 thêm 2 bằng 8.', 'It is 8. Each step on this number line adds 2, so 6 plus 2 makes 8.')
      },
      explore: {
        intro: q('Con bấm nút để đưa ếch nhảy tới đúng số, rồi mở Đoán trước.', 'Tap buttons to hop the frog to the target, then open Predict.'),
        widget: 'm2-number-line/hop',
        tasks: [
          { id: 'hop-one', text: q('Đưa ếch tới đúng số ở 2 màn đếm 1.', 'Land the frog on the target in 2 count-by-1 rounds.'), auto: true },
          { id: 'step-5', text: q('Mở màn đếm 5 và nhảy tới đúng vạch.', 'Open the count-by-5 round and land on the mark.'), auto: true },
          { id: 'predict-5', text: q('Mở Đoán trước: đoán số rồi bấm Nhảy thử.', 'Open Predict: pick a guess, then tap Test hop.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tia số có gì đặc biệt?', 'How a number line works'), items: [
            { text: q('Tia số từ 0, các vạch cách đều.', 'A number line starts at 0 with equal gaps.'), svg: chainStart0, alt: q('Tia số từ 0 đến 6 với các vạch cách đều nhau.', 'A number line from 0 to 6 with equal gaps.') },
            { text: q('Càng sang phải, số trên tia số càng lớn.', 'Further right means larger numbers.'), svg: chainRightBig, alt: q('Tia số đếm chục 0, 10, 20, 30 tăng dần sang phải.', 'A number line 0, 10, 20, 30 growing to the right.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Mỗi vạch không phải lúc nào cũng hơn nhau 1. Con nhớ nhìn hai vạch cạnh nhau xem đếm 1, 2, 5 hay 10.', 'Ticks do not always go up by 1. Check two marks side by side to see if it counts by 1, 2, 5 or 10.') },
          { type: 'chain', title: q('Số liền trước và số liền sau', 'Just before and just after'), items: [
            { text: q('Liền trước bên trái, liền sau bên phải.', 'Just before sits left; just after sits right.'), svg: chainPrevNext, alt: q('Một đoạn tia số 31 đến 35: 32 là liền trước của 33, 34 là liền sau của 33.', 'Part of a number line 31 to 35: 32 is just before 33, 34 is just after 33.') },
            { text: q('Số 0 đứng đầu, không có số liền trước.', '0 comes first; no number is just before it.'), svg: chainZeroFirst, alt: q('Tia số bắt đầu tại 0 có chú ếch đứng ở vạch 0.', 'A number line starting at 0 with a frog on 0.') }
          ] },
          { type: 'check', question: {
            id: 'w-prev-basic', type: 'mcq',
            prompt: q('Trên đoạn tia số này, số liền trước của 46 là số mấy?', 'On this line part, which number is just before 46?'),
            figure: { svg: figPrevBasic, alt: q('Một đoạn tia số: 43, 44, ô trống, 46, 47, 48, mũi tên lùi 1 bước từ 46.', 'Part of a number line: 43, 44, blank, 46, 47, 48, arrow 1 step left from 46.') },
            options: [
              { text: q('Số 45', 'Number 45'), svg: tickCard(45), alt: q('Vạch số 45.', 'Tick mark 45.'), correct: true, feedback: q('Đúng rồi. Lùi 1 đơn vị sang trái từ 46 là số 45.', 'Right. Stepping 1 left from 46 gives 45.') },
              { text: q('Số 47', 'Number 47'), svg: tickCard(47), alt: q('Vạch số 47.', 'Tick mark 47.'), feedback: q('Số 47 đứng bên phải 46. Con nhìn vạch ngay bên trái 46 nhé.', '47 sits to the right of 46. Look at the mark just to the left of 46.') },
              { text: q('Số 44', 'Number 44'), svg: tickCard(44), alt: q('Vạch số 44.', 'Tick mark 44.'), feedback: q('Số 44 cách 46 tới 2 bước. Con chỉ lùi 1 vạch từ 46 thôi nhé.', '44 is 2 steps away. Step back just 1 mark from 46.') }
            ],
            explain: q('Số liền trước đứng ngay bên trái và kém 1 đơn vị.', 'The number just before sits directly left and is 1 less.')
          } },
          { type: 'check', question: {
            id: 'w-next-basic', type: 'mcq',
            prompt: q('Trên đoạn tia số này, số liền sau của 58 là số mấy?', 'On this line part, which number is just after 58?'),
            figure: { svg: figNextBasic, alt: q('Một đoạn tia số: 56, 57, 58, ô trống, 60, 61, mũi tên tiến 1 bước từ 58.', 'Part of a number line: 56, 57, 58, blank, 60, 61, arrow 1 step right from 58.') },
            options: [
              { text: q('Số 57', 'Number 57'), svg: tickCard(57), alt: q('Vạch số 57.', 'Tick mark 57.'), feedback: q('Số 57 đứng bên trái 58. Số liền sau phải đứng ngay bên phải 58.', '57 sits left of 58. Just after sits directly to the right of 58.') },
              { text: q('Số 60', 'Number 60'), svg: tickCard(60), alt: q('Vạch số 60.', 'Tick mark 60.'), feedback: q('Số 60 cách 58 hai vạch. Con nhìn ô trống ngay sát bên phải 58 nhé.', '60 is two marks away. Look at the blank mark right next to 58.') },
              { text: q('Số 59', 'Number 59'), svg: tickCard(59), alt: q('Vạch số 59.', 'Tick mark 59.'), correct: true, feedback: q('Đúng rồi. Thêm 1 đơn vị sang phải từ 58 là số 59.', 'Right. Stepping 1 right from 58 gives 59.') }
            ],
            explain: q('Số liền sau đứng ngay bên phải và hơn 1 đơn vị.', 'The number just after sits directly right and is 1 more.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn khung tóm tắt: tia số từ vạch 0; đếm cách đều; số liền trước và liền sau; càng sang phải số càng lớn.', 'Four boxes: starts at 0; equal steps; before and after; larger to the right.') },
        keyPoints: [
          { text: q('Tia số bắt đầu từ 0.', 'Number lines start at 0.'), svg: kpZero, alt: q('Tia số từ 0 đến 5.', 'Number line 0 to 5.') },
          { text: q('Càng sang phải, số càng lớn.', 'Right means larger numbers.'), svg: kpRight, alt: q('Tia số 0, 10, 20, 30.', 'Number line 0, 10, 20, 30.') },
          { text: q('Liền trước bên trái, kém 1.', 'Just before: left, 1 less.'), svg: kpPrev, alt: q('32 đứng ngay bên trái 33.', '32 sits left of 33.') },
          { text: q('Liền sau bên phải, hơn 1.', 'Just after: right, 1 more.'), svg: kpNext, alt: q('34 đứng ngay bên phải 33.', '34 sits right of 33.') }
        ],
        links: [{ lesson: 'm2-add-sub-20', note: q('Tìm số liền sau là thêm 1, tìm số liền trước là bớt 1.', 'Just after adds 1; just before takes away 1.') }]
      },
      practice: {
        questions: [
          { id: 'p-find-err', type: 'mcq', kind: 'find-error',
            prompt: q('Bin nói số liền sau của 69 là 68. Bin nhầm ở đâu?', 'Bin says the number just after 69 is 68. What is the mistake?'),
            figure: { svg: figFindErr, alt: q('Bảng ghi 69 sang 68, dưới là đoạn tia số 67, 68, 69, ô trống, 71.', 'Board shows 69 to 68, above a line part 67, 68, 69, blank, 71.') },
            options: [
              { text: q('Giảm 1 chục', 'Dropped 1 ten'), svg: shiftCard(true, 10), alt: q('Mũi tên sang trái, số 10.', 'Arrow left with 10.'), feedback: q('Bớt 1 chục thì 69 thành 59. Con so lại 68 với 69 nhé.', 'One ten less than 69 is 59. Compare 68 with 69 again.') },
              { text: q('Lùi 1 đơn vị', 'Stepped back 1'), svg: shiftCard(true, 1), alt: q('Mũi tên sang trái, số 1.', 'Arrow left with 1.'), correct: true, feedback: q('Đúng rồi. Bin lùi 1 nên ra số liền trước, không phải số liền sau.', 'Right. Bin stepped back 1, which gives the number just before.') },
              { text: q('Tăng thêm 2 đơn vị', 'Went up by 2 ones'), svg: shiftCard(false, 2), alt: q('Mũi tên sang phải, số 2.', 'Arrow right with 2.'), feedback: q('Tăng thêm thì phải lớn hơn 69. Số Bin nói lớn hơn hay bé hơn 69?', 'Going up gives more than 69. Is the number Bin said larger or smaller?') }
            ],
            explain: q('Lùi 1 thì ra số liền trước. Số liền sau của 69 là thêm 1: số 70.', 'Going back 1 gives the number just before. Just after 69 is 1 more: 70.') },
          { id: 'p-whatif-ten', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu số liền sau của một số là 80 thì số đó là mấy?', 'If the number just after a number is 80, what is that number?'),
            figure: { svg: figWhatIfTen, alt: q('Ô trống, mũi tên sang phải, rồi số 80.', 'A blank box, an arrow to the right, then 80.') },
            options: [
              { text: q('Số 81', 'Number 81'), svg: tickCard(81), alt: q('Vạch số 81.', 'Tick mark 81.'), feedback: q('Số liền sau của 81 là 82. Con thử một số bé hơn 80 nhé.', 'Just after 81 is 82. Try a number smaller than 80.') },
              { text: q('Số 70', 'Number 70'), svg: tickCard(70), alt: q('Vạch số 70.', 'Tick mark 70.'), feedback: q('Số liền sau của 70 là 71, chưa tới 80. Con thử lại nhé.', 'Just after 70 is 71, not 80. Try again.') },
              { text: q('Số 79', 'Number 79'), svg: tickCard(79), alt: q('Vạch số 79.', 'Tick mark 79.'), correct: true, feedback: q('Đúng rồi. 79 thêm 1 là 80, nên 80 là số liền sau của 79.', 'Right. 79 plus 1 is 80, so 80 is just after 79.') }
            ],
            explain: q('Số cần tìm thêm 1 thì được 80, nên số đó là 79.', 'The number plus 1 makes 80, so it is 79.') },
          { id: 'p-step-5', type: 'mcq', kind: 'compute',
            prompt: q('Tia số này đếm thêm 5 mỗi vạch. Vạch trống sau 90 là số mấy?', 'This line counts by 5s. Which number is on the blank mark after 90?'),
            figure: { svg: figStep5, alt: q('Một đoạn tia số đếm 5: 80, 85, 90, ô trống, 100.', 'Part of a count-by-5 line: 80, 85, 90, blank, 100.') },
            options: [
              { text: q('Số 95', 'Number 95'), svg: tickCard(95), alt: q('Vạch số 95.', 'Tick mark 95.'), correct: true, feedback: q('Đúng rồi. Mỗi vạch tăng 5 nên sau 90 là 95, rồi tới 100.', 'Right. Each mark adds 5, so after 90 comes 95, then 100.') },
              { text: q('Số 91', 'Number 91'), svg: tickCard(91), alt: q('Vạch số 91.', 'Tick mark 91.'), feedback: q('Tia số này đếm thêm 5, không đếm 1. Con nhìn hai vạch 80 và 85 nhé.', 'This line counts by 5s, not 1s. Check the gap from 80 to 85.') },
              { text: q('Số 99', 'Number 99'), svg: tickCard(99), alt: q('Vạch số 99.', 'Tick mark 99.'), feedback: q('99 chỉ kém 100 một đơn vị. Con xem từ 80 đến 85 thêm mấy nhé.', '99 is only 1 less than 100. Check the step from 80 to 85.') }
            ],
            explain: q('Xem khoảng cách giữa hai vạch cạnh nhau rồi cộng thêm đúng bước đó.', 'Check the gap between two neighbouring marks, then add that step.') },
          { id: 'p-connect-10', type: 'mcq', kind: 'connect',
            prompt: q('Số nào đứng ở vạch bên phải số 57 trên tia số?', 'Which number can sit to the right of 57 on a number line?'),
            figure: { svg: figStep10, alt: q('Tia số có vạch 57 và một ô trống ở bên phải.', 'A number line with 57 marked and a blank to its right.') },
            options: [
              { text: q('Số 49', 'Number 49'), svg: tickCard(49), alt: q('Vạch số 49.', 'Tick mark 49.'), feedback: q('49 có 4 chục, 57 có 5 chục. Số nào lớn hơn?', '49 has 4 tens and 57 has 5 tens. Which is larger?') },
              { text: q('Số 61', 'Number 61'), svg: tickCard(61), alt: q('Vạch số 61.', 'Tick mark 61.'), correct: true, feedback: q('Đúng rồi. 61 lớn hơn 57 nên đứng bên phải 57.', 'Right. 61 is larger than 57, so it sits to the right.') },
              { text: q('Số 56', 'Number 56'), svg: tickCard(56), alt: q('Vạch số 56.', 'Tick mark 56.'), feedback: q('56 là số liền trước của 57. Vậy nó đứng bên nào của 57?', '56 is just before 57. Which side of 57 is it on?') }
            ],
            explain: q('Trên tia số, số ở bên phải luôn lớn hơn số ở bên trái.', 'On a number line, a number to the right is always larger.') }
        ]
      },
      apply: {
        intro: q('Số liền trước, liền sau quanh con nào.', 'Numbers just before and after around you.'),
        questions: [
          { id: 'a-book-page', type: 'mcq', kind: 'real-world',
            prompt: q('An đang đọc trang 55. Trang liền trước là trang mấy?', 'An is reading page 55. Which page is just before it?'),
            figure: { svg: figBookPage, alt: q('Quyển sách mở ra: trang phải ghi số 55, trang trái để ô trống.', 'An open book: the right page says 55, the left page has a blank.') },
            options: [
              { text: q('Trang 54', 'Page 54'), svg: pageCard(54), alt: q('Trang sách số 54.', 'Book page 54.'), correct: true, feedback: q('Đúng rồi. Bớt 1 từ 55 là 54, trang liền trước.', 'Right. 1 less than 55 is 54, the page just before.') },
              { text: q('Trang 56', 'Page 56'), svg: pageCard(56), alt: q('Trang sách số 56.', 'Book page 56.'), feedback: q('Trang 56 phải lật sang mới thấy, nó đứng sau trang 55.', 'You turn over to reach page 56; it comes after page 55.') },
              { text: q('Trang 45', 'Page 45'), svg: pageCard(45), alt: q('Trang sách số 45.', 'Book page 45.'), feedback: q('Từ 55 về 45 là lùi 10 trang. Trang liền trước chỉ lùi 1 trang.', 'From 55 to 45 is 10 pages back. Just before is only 1 page back.') }
            ],
            explain: q('Số trang sách đánh liên tiếp nên trang ngay trước là số liền trước.', 'Book pages run in order, so the page before is 1 less.') },
          { id: 'a-cinema-seat', type: 'mcq', kind: 'real-world',
            prompt: q('Ghế đánh số liền nhau. Ghế liền sau ghế 39 là số mấy?', 'Seats are numbered in order. Which seat comes just after seat 39?'),
            figure: { svg: figSeats, alt: q('Bốn chiếc ghế xếp hàng ngang: ghế 37, ghế 38, ghế 39 và một ghế chưa ghi số ở bên phải.', 'Four seats in a row: 37, 38, 39 and a blank seat on the right.') },
            options: [
              { text: q('Ghế 30', 'Seat 30'), svg: seatCard(30), alt: q('Ghế số 30.', 'Seat 30.'), feedback: q('30 bé hơn 39. Hết 9 đơn vị rồi thì sang chục nào tiếp theo?', '30 is less than 39. After 9 ones, which ten comes next?') },
              { text: q('Ghế 41', 'Seat 41'), svg: seatCard(41), alt: q('Ghế số 41.', 'Seat 41.'), feedback: q('Ghế 41 đã bỏ qua một ghế. Con đếm tiếp 37, 38, 39 nhé.', 'Seat 41 skips a seat. Count on from 37, 38, 39.') },
              { text: q('Ghế 40', 'Seat 40'), svg: seatCard(40), alt: q('Ghế số 40.', 'Seat 40.'), correct: true, feedback: q('Đúng rồi. 39 thêm 1 là 40.', 'Right. 39 plus 1 is 40.') }
            ],
            explain: q('Ghế cùng hàng đánh số liền nhau thì ghế kế tiếp tăng thêm 1.', 'Consecutive seats in one row go up by 1.') }
        ],
        mission: q('Con mở một quyển truyện bất kì, đọc số trang rồi nói trang liền trước và liền sau.', 'Open any storybook, read a page number, and name the pages just before and after.')
      },
      review: {
        cards: [
          { id: 'c-start0', front: q('Tia số bắt đầu từ vạch số mấy?', 'Which number starts a number line?'), back: q('Bắt đầu từ vạch 0, các vạch cách đều nhau.', 'It starts at 0 with equal gaps.'), figure: { svg: kpZero, alt: q('Tia số từ 0 đến 5.', 'Number line 0 to 5.') } },
          { id: 'c-dir', front: q('Trên tia số, càng sang phải thì số thế nào?', 'On a number line, what happens going right?'), back: q('Càng sang phải số càng lớn.', 'Numbers get larger to the right.') },
          { id: 'c-prev', front: q('Số liền trước đứng ở đâu và hơn kém mấy?', 'Where is the number just before, and by how much?'), back: q('Đứng ngay bên trái, kém 1 đơn vị.', 'Directly to the left, 1 less.'), figure: { svg: kpPrev, alt: q('32 đứng ngay bên trái 33.', '32 is just left of 33.') } },
          { id: 'c-next', front: q('Số liền sau đứng ở đâu và hơn kém mấy?', 'Where is the number just after, and by how much?'), back: q('Đứng ngay bên phải, hơn 1 đơn vị.', 'Directly to the right, 1 more.'), figure: { svg: kpNext, alt: q('34 đứng ngay bên phải 33.', '34 is just right of 33.') } },
          { id: 'c-step', front: q('Trước khi điền số lên tia số, cần xem gì trước?', 'What should you check first on a number line?'), back: q('Xem khoảng cách giữa hai vạch cạnh nhau đếm 1, 2, 5 hay 10.', 'Check the step between neighbouring marks: 1, 2, 5 or 10.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
