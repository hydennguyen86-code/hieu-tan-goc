/* [Gemini] m2-sum-parts · Số hạng, tổng; số bị trừ, số trừ, hiệu (grade 2, Toán).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT),
 * mạch Số và phép tính Toán lớp 2; tên bài và diễn đạt chưa đối chiếu với bản in SGK Toán 2.
 * Scope: addition & subtraction within 100 without regrouping; names of parts and using them.
 * Grade 2: every question is mcq with 3 picture options { text, svg, alt }.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', BLUE = '#2563eb', GREY = '#475569', GREEN = '#15803d', AMBER = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function label(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 26, weight: 800, fill: fill || INK }); }
  function numText(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 34, weight: 800, fill: fill || INK }); }

  function basket(cx, cy, n, stroke) {
    return '<g class="obj-basket">' +
      '<path d="M' + (cx - 38) + ',' + (cy - 12) + ' L' + (cx - 30) + ',' + (cy + 28) + ' H' + (cx + 30) + ' L' + (cx + 38) + ',' + (cy - 12) + ' Z" fill="#fef3c7" stroke="' + (stroke || AMBER) + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="' + (cx - 42) + '" y1="' + (cy - 12) + '" x2="' + (cx + 42) + '" y2="' + (cy - 12) + '" stroke="' + (stroke || AMBER) + '" stroke-width="4" stroke-linecap="round"/>' +
      numText(cx, cy + 18, n, 28, INK) + '</g>';
  }

  function stickBundle(cx, cy, n, fill) {
    return '<g class="obj-bundle">' +
      '<rect x="' + (cx - 36) + '" y="' + (cy - 28) + '" width="72" height="56" rx="10" fill="' + (fill || '#fed7aa') + '" stroke="' + AMBER + '" stroke-width="3"/>' +
      '<line x1="' + (cx - 36) + '" y1="' + (cy + 17) + '" x2="' + (cx + 36) + '" y2="' + (cy + 17) + '" stroke="#dc2626" stroke-width="6"/>' +
      numText(cx, cy + 6, n, 30, INK) + '</g>';
  }

  function numCard(s) {
    return pic(
      '<rect x="18" y="20" width="124" height="80" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      numText(80, 74, s, String(s).length > 5 ? 28 : 42, INK)
    );
  }

  function exprCard(s) {
    return pic(
      '<rect x="12" y="22" width="136" height="76" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      numText(80, 72, s, 30, INK)
    );
  }

  /** Plain name tag: the colour says nothing about the place in the sum. */
  function tagCard(fill, stroke) {
    return pic('<path d="M44,28 H134 Q142,28 142,36 V84 Q142,92 134,92 H44 L18,60 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="44" cy="60" r="7" fill="#ffffff" stroke="' + stroke + '" stroke-width="3"/><path d="M66,52 H122 M66,68 H106" stroke="' + stroke + '" stroke-width="4" stroke-linecap="round"/>');
  }
  var TAGS = [tagCard('#fef3c7', '#92400e'), tagCard('#dcfce7', '#166534'), tagCard('#ede9fe', '#5b21b6')];

  /** Two sticks bars (Binh longer, Ha shorter) for what 52 - 23 tells us. */
  function barsCard(kind) {
    function bar(y, w, on) { return '<rect x="22" y="' + y + '" width="' + w + '" height="22" rx="5" fill="' + (on ? '#60a5fa' : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
    var s = bar(30, 112, kind === 'all') + bar(68, 50, kind !== 'more');
    if (kind === 'more') s += '<rect x="72" y="30" width="62" height="22" rx="5" fill="#60a5fa" stroke="' + INK + '" stroke-width="2.5"/>';
    return pic(s);
  }

  /** Two plain number cards side by side, with no sign that gives the operation away. */
  function twoNumbers(a, b) {
    function one(x, n) { return '<rect x="' + x + '" y="30" width="108" height="76" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + numText(x + 54, 84, n, 44, INK); }
    return card(one(74, a) + one(218, b) + label(200, 152, 'Hai số ' + a + ' và ' + b, 'The numbers ' + a + ' and ' + b, 26, GREY), 196);
  }

  /** Uniform change-direction card for p-whatif-addend. */
  function deltaCard(kind) {
    var inner = '<rect x="20" y="22" width="120" height="76" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="3"/>';
    if (kind === 'down') {
      inner += '<path d="M56,42 L56,82 M46,72 L56,82 L66,72" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + numText(104, 72, '2', 36, INK);
    } else if (kind === 'same') {
      inner += '<line x1="46" y1="52" x2="114" y2="52" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><line x1="46" y1="68" x2="114" y2="68" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    } else {
      inner += '<path d="M56,82 L56,42 M46,52 L56,42 L66,52" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + numText(104, 72, '2', 36, INK);
    }
    return pic(inner);
  }

  /* ---------- figures ---------- */
  var figHook = card(
    basket(86, 62, 28, AMBER) +
    arrow(136, 62, 186, 62, GREY, 4) +
    basket(236, 62, 13, GREY) +
    '<rect x="70" y="114" width="260" height="58" rx="12" fill="#14532d" stroke="#78350f" stroke-width="6"/>' +
    T(200, 154, '28 − 13 = 15', '28 − 13 = 15', { size: 34, weight: 800, fill: '#f8fafc' }) +
    label(200, 200, 'Bớt 13 quả ra khỏi rổ', 'Take 13 out of the basket', 24, GREY),
    236
  );

  var chainAddParts = card(
    basket(84, 52, 31, AMBER) + numText(144, 62, '+', 32, INK) + basket(204, 52, 15, AMBER) + numText(264, 62, '=', 32, INK) +
    '<rect x="292" y="28" width="76" height="52" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + numText(330, 65, 46, 32, INK) +
    label(84, 122, 'Số hạng', 'Addend', 22, AMBER) +
    label(204, 122, 'Số hạng', 'Addend', 22, AMBER) +
    label(330, 122, 'Tổng', 'Sum', 24, BLUE) +
    label(200, 178, '31 + 15 cũng là tổng', '31 + 15 is also the sum', 24, GREY),
    220
  );

  var chainSwapAdd = card(
    numText(200, 66, '31 + 15 = 46', 36, INK) +
    numText(200, 122, '15 + 31 = 46', 36, GREEN) +
    label(200, 174, 'Đổi số hạng: tổng vẫn bằng', 'Swap addends: same sum', 22, GREY),
    218
  );

  var chainSubParts = card(
    basket(82, 52, 57, AMBER) + numText(144, 62, '−', 32, INK) + basket(206, 52, 24, GREY) + numText(268, 62, '=', 32, INK) +
    '<rect x="296" y="28" width="76" height="52" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + numText(334, 65, 33, 32, INK) +
    label(82, 122, 'Số bị trừ', 'Minuend', 22, AMBER) +
    label(206, 122, 'Số trừ', 'Subtrahend', 22, GREY) +
    label(334, 122, 'Hiệu', 'Difference', 22, BLUE) +
    label(200, 178, '57 − 24 cũng là hiệu', '57 − 24 is also the difference', 24, GREY),
    220
  );

  var chainSubNoSwap = card(
    numText(200, 68, '57 − 24 = 33', 36, INK) +
    '<rect x="84" y="96" width="232" height="48" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>' +
    numText(200, 130, '24 − 57', 30, '#991b1b') +
    '<line x1="96" y1="104" x2="304" y2="136" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
    label(200, 182, 'Số bị trừ luôn đứng trước', 'Minuend always comes first', 24, GREY),
    220
  );

  var figFindSum = twoNumbers(24, 13);

  var figPickDiff = twoNumbers(65, 21);

  var figSummary = (function () {
    function box(x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; }
    var s = box(14, 14) + box(206, 14) + box(14, 202) + box(206, 202);
    s += numText(104, 72, '31 + 15 = 46', 24, INK) + label(104, 142, 'Số hạng, tổng', 'Addends, sum', 22);
    s += numText(296, 64, '31 + 15', 24, INK) + numText(296, 98, '= 15 + 31', 24, GREEN) + label(296, 142, 'Đổi chỗ: bằng', 'Swap: same', 22);
    s += numText(104, 246, '57 − 24 = 33', 24, INK) + label(104, 330, 'Phép trừ: hiệu', 'Subtract: difference', 22);
    s += numText(296, 260, '24 − 57', 26, '#991b1b') + '<line x1="240" y1="238" x2="352" y2="266" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' + label(296, 330, 'Không đổi chỗ', 'No swapping', 22);
    return card(s, 392);
  })();

  var kpAdd = card(numText(200, 74, '31 + 15 = 46', 40, INK) + label(200, 128, 'Số hạng và tổng', 'Addends and sum', 26, GREY), 174);
  var kpSub = card(numText(200, 74, '57 − 24 = 33', 40, INK) + label(200, 128, 'Số bị trừ, số trừ, hiệu', 'Minuend, subtrahend, difference', 24, GREY), 174);
  var kpSwap = card(numText(200, 74, '31 + 15 = 15 + 31', 36, GREEN) + label(200, 128, 'Tổng không đổi', 'Same sum', 26, GREY), 174);
  var kpExpr = card(label(200, 58, '31 + 15 là tổng', '31 + 15 is a sum', 30, GREEN) + label(200, 126, '57 − 24 là hiệu', '57 − 24 is a difference', 30, BLUE), 174);

  var figFindErr = card(
    '<rect x="64" y="24" width="272" height="72" rx="12" fill="#14532d" stroke="#78350f" stroke-width="6"/>' +
    T(200, 72, '78 − 34 = 44', '78 − 34 = 44', { size: 38, weight: 800, fill: '#f8fafc' }) +
    '<rect x="174" y="34" width="54" height="50" rx="8" fill="none" stroke="#f8fafc" stroke-width="3" stroke-dasharray="5 3"/>' +
    label(200, 148, 'Na gọi 34 là số bị trừ', 'Na calls 34 the minuend', 26, GREY),
    196
  );

  var figWhatIf = card(
    basket(88, 72, 42, AMBER) +
    numText(152, 82, '+', 34, INK) +
    basket(216, 72, 15, AMBER) +
    arrow(320, 72, 268, 72, BLUE, 4) +
    '<g class="obj-orange"><circle cx="342" cy="60" r="13" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/></g>' +
    '<g class="obj-orange"><circle cx="342" cy="92" r="13" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/></g>' +
    label(200, 162, '42 + 15 = 57 · thêm 2 vào 15', '42 + 15 = 57 · add 2 to 15', 24, GREY),
    208
  );

  var figComputeDiff = twoNumbers(89, 25);

  var figClasses = card(
    '<rect x="34" y="18" width="136" height="104" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
    label(102, 46, 'Lớp 2A', 'Class 2A', 22, GREY) + numText(102, 110, '31', 32, INK) +
    '<rect x="230" y="18" width="136" height="104" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
    label(298, 46, 'Lớp 2B', 'Class 2B', 22, GREY) + numText(298, 110, '26', 32, INK) +
    label(200, 164, 'Số bạn của hai lớp', 'Pupils in the two classes', 26, GREY),
    210
  );

  var figOranges = card(
    basket(104, 76, 45, AMBER) +
    arrow(156, 76, 218, 76, GREY, 4) +
    basket(272, 76, 14, GREY) +
    label(200, 164, '45 quả, lấy 14 quả ép nước', '45 oranges, take 14 for juice', 24, GREY),
    210
  );

  var figSticks = card(
    stickBundle(104, 72, 52, '#fed7aa') +
        stickBundle(294, 72, 23, '#fed7aa') +
    label(200, 160, 'Bình 52 que và Hà 23 que', 'Binh 52 and Ha 23 sticks', 24, GREY),
    206
  );

  var lesson = {
    id: 'm2-sum-parts',
    version: 1,
    minutes: 15,
    summary: q('Gọi đúng tên các phần trong phép cộng và phép trừ.', 'Name and use every part of addition and subtraction.'),
    terms: [
      { vi: 'số hạng', en: 'addend' },
      { vi: 'tổng', en: 'sum' },
      { vi: 'số bị trừ', en: 'minuend' },
      { vi: 'số trừ', en: 'subtrahend' },
      { vi: 'hiệu', en: 'difference' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Số hạng, tổng, số bị trừ, số trừ, hiệu Toán 2', 'Addends, sum, minuend, subtrahend, difference Grade 2'), url: searchUrl('số hạng tổng số bị trừ số trừ hiệu toán lớp 2') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tên các phần phép cộng và trừ (tiếng Anh)', 'Parts of addition and subtraction for kids'), url: searchUrl('addend sum minuend subtrahend difference grade 2') }
    ],
    steps: {
      hook: {
        scenario: q('Rổ có 28 quả táo, lấy bớt 13 quả nên còn 15 quả.', 'A basket has 28 apples; taking 13 leaves 15.'),
        figure: { svg: figHook, alt: q('Rổ 28 quả bớt đi 13 quả, phép tính 28 trừ 13 bằng 15.', 'Basket of 28 taking away 13: 28 minus 13 equals 15.') },
        prompt: q('Số 15 trong phép trừ này được gọi là gì?', 'What is 15 called in this subtraction?'),
        options: [
          { text: q('Tổng', 'Sum'), svg: TAGS[0], alt: q('Thẻ tên màu vàng.', 'A yellow name tag.') },
          { text: q('Số trừ', 'Subtrahend'), svg: TAGS[1], alt: q('Thẻ tên màu xanh.', 'A green name tag.') },
          { text: q('Hiệu', 'Difference'), svg: TAGS[2], alt: q('Thẻ tên màu tím.', 'A purple name tag.') }
        ],
        answer: 2,
        reveal: q('Là hiệu. Trong phép trừ, kết quả tìm được gọi là hiệu, không gọi là tổng.', 'It is the difference. In subtraction, the result is called the difference, not the sum.')
      },
      explore: {
        intro: q('Con chạm tên gọi rồi chạm số đúng chỗ, sau đó mở Đoán trước.', 'Tap a name then its matching number, then open Predict.'),
        widget: 'm2-sum-parts/labels',
        tasks: [
          { id: 'label-add', text: q('Gắn đúng tên cho 1 phép cộng.', 'Label all parts of 1 addition.'), auto: true },
          { id: 'label-sub', text: q('Gắn đúng tên cho 1 phép trừ.', 'Label all parts of 1 subtraction.'), auto: true },
          { id: 'predict-swap', text: q('Mở Đoán trước: đoán tổng rồi bấm Đổi chỗ.', 'Open Predict: guess the sum, then tap Swap.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Phép cộng: số hạng và tổng', 'Addition: addends and sum'), items: [
            { text: q('Hai số gộp là số hạng, kết quả là tổng.', 'The joined numbers are addends; the result is the sum.'), svg: chainAddParts, alt: q('31 cộng 15 bằng 46: 31 và 15 là số hạng, 46 là tổng, 31 cộng 15 cũng là tổng.', '31 plus 15 equals 46: 31 and 15 are addends, 46 is the sum, 31 plus 15 is also the sum.') },
            { text: q('Đổi chỗ hai số hạng thì tổng vẫn giữ nguyên.', 'Swapping the two addends keeps the sum the same.'), svg: chainSwapAdd, alt: q('31 cộng 15 bằng 46 và 15 cộng 31 cũng bằng 46.', '31 plus 15 equals 46 and 15 plus 31 also equals 46.') }
          ] },
          { type: 'chain', title: q('Phép trừ: số bị trừ, số trừ, hiệu', 'Subtraction: minuend, subtrahend, difference'), items: [
            { text: q('Số bị trừ, trừ đi số trừ, được hiệu.', 'Minuend take away subtrahend gives the difference.'), svg: chainSubParts, alt: q('57 trừ 24 bằng 33: 57 là số bị trừ, 24 là số trừ, 33 là hiệu.', '57 minus 24 equals 33: 57 is the minuend, 24 is the subtrahend, 33 is the difference.') },
            { text: q('Số bị trừ đứng trước, không đổi chỗ được.', 'The minuend stays first; you cannot swap them.'), svg: chainSubNoSwap, alt: q('57 trừ 24 bằng 33, còn 24 trừ 57 bị gạch bỏ vì không đổi chỗ được.', '57 minus 24 equals 33, while 24 minus 57 is crossed out because you cannot swap.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Kết quả phép trừ là hiệu, không phải tổng. Số bị trừ và số trừ không đổi chỗ được như phép cộng.', 'A subtraction result is a difference, not a sum. You cannot swap the minuend and subtrahend.') },
          { type: 'check', question: {
            id: 'w-find-sum', type: 'mcq',
            prompt: q('Tổng của 24 và 13 bằng bao nhiêu?', 'What is the sum of 24 and 13?'),
            figure: { svg: figFindSum, alt: q('Hai thẻ số 24 và 13.', 'Two number cards, 24 and 13.') },
            options: [
              { text: q('Số 37', 'Number 37'), svg: numCard(37), alt: q('Số 37.', 'Number 37.'), correct: true, feedback: q('Đúng rồi. Tổng là kết quả phép cộng: 24 cộng 13 bằng 37.', 'Right. The sum is the addition result: 24 plus 13 makes 37.') },
              { text: q('Số 11', 'Number 11'), svg: numCard(11), alt: q('Số 11.', 'Number 11.'), feedback: q('Con vừa làm phép trừ rồi. Nghe từ tổng thì con gộp hai số lại nhé.', 'You just subtracted. The word sum means put both numbers together.') },
              { text: q('Số 27', 'Number 27'), svg: numCard(27), alt: q('Số 27.', 'Number 27.'), feedback: q('Con cộng cả hàng chục nữa: 2 chục thêm 1 chục là mấy chục?', 'Add the tens too: 2 tens plus 1 ten makes how many tens?') }
            ],
            explain: q('Tìm tổng của hai số thì ta làm phép cộng.', 'To find the sum of two numbers, add them.')
          } },
          { type: 'check', question: {
            id: 'w-pick-diff-expr', type: 'mcq',
            prompt: q('Phép tính nào viết đúng "hiệu của 65 và 21"?', 'Which expression shows "the difference of 65 and 21"?'),
            figure: { svg: figPickDiff, alt: q('Hai thẻ số 65 và 21.', 'Two number cards, 65 and 21.') },
            options: [
              { text: q('65 + 21', '65 + 21'), svg: exprCard('65 + 21'), alt: q('Phép tính 65 cộng 21.', 'Expression 65 plus 21.'), feedback: q('Phép cộng là tổng. Đề hỏi hiệu thì con chọn phép trừ nhé.', 'Addition gives a sum. Difference asks for subtraction.') },
              { text: q('65 − 21', '65 − 21'), svg: exprCard('65 − 21'), alt: q('Phép tính 65 trừ 21.', 'Expression 65 minus 21.'), correct: true, feedback: q('Đúng rồi. Hiệu của 65 và 21 viết là 65 trừ 21.', 'Right. The difference of 65 and 21 is written 65 minus 21.') },
              { text: q('21 − 65', '21 − 65'), svg: exprCard('21 − 65'), alt: q('Phép tính 21 trừ 65.', 'Expression 21 minus 65.'), feedback: q('Số bị trừ 65 phải đứng trước. Có 21 không đủ để bớt 65.', 'The starting number 65 must come first. 21 is not enough to take 65.') }
            ],
            explain: q('Hiệu của hai số viết bằng phép trừ, số bị trừ đứng trước.', 'The difference of two numbers uses subtraction with the minuend first.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn khung: 31 cộng 15 bằng 46 là số hạng và tổng; đổi chỗ tổng giữ nguyên; 57 trừ 24 bằng 33 là số bị trừ, số trừ, hiệu; 24 trừ 57 bị gạch vì không đổi chỗ được.', 'Four boxes: addends and sum; swapping keeps the sum; minuend, subtrahend and difference; 24 minus 57 crossed out, no swapping.') },
        keyPoints: [
          { text: q('Phép cộng: số hạng và tổng.', 'Addition: addends and sum.'), svg: kpAdd, alt: q('31 cộng 15 bằng 46.', '31 plus 15 equals 46.') },
          { text: q('Đổi số hạng, tổng không đổi.', 'Swap addends: same sum.'), svg: kpSwap, alt: q('31 cộng 15 bằng 15 cộng 31.', '31 plus 15 equals 15 plus 31.') },
          { text: q('Số bị trừ, số trừ, hiệu.', 'Minuend, subtrahend, difference.'), svg: kpSub, alt: q('57 trừ 24 bằng 33.', '57 minus 24 equals 33.') },
          { text: q('Phép cộng cũng gọi là tổng.', 'The addition is also called a sum.'), svg: kpExpr, alt: q('31 cộng 15 là tổng, 57 trừ 24 là hiệu.', '31 plus 15 is a sum; 57 minus 24 is a difference.') }
        ],
        links: [{ lesson: 'm2-add-sub-20', note: q('Các tên số hạng, tổng, số bị trừ, số trừ, hiệu dùng cho mọi phép cộng trừ.', 'These part names work for every addition and subtraction.') }]
      },
      practice: {
        questions: [
          { id: 'p-find-err', type: 'mcq', kind: 'find-error',
            prompt: q('Na gọi 34 là số bị trừ. Đúng ra 34 là gì?', 'Na calls 34 the minuend. What should 34 be called?'),
            figure: { svg: figFindErr, alt: q('Bảng ghi 78 trừ 34 bằng 44, số 34 được đóng khung nét đứt.', 'Slate says 78 minus 34 equals 44, with 34 framed.') },
            options: [
              { text: q('Đó là số trừ', 'It is the subtrahend'), svg: TAGS[1], alt: q('Thẻ tên màu xanh.', 'A green name tag.'), correct: true, feedback: q('Đúng rồi. 78 mới là số bị trừ ban đầu, còn 34 là phần bớt đi nên là số trừ.', 'Right. 78 is the starting minuend; 34 is taken away, so it is the subtrahend.') },
              { text: q('Đó là hiệu', 'It is the difference'), svg: TAGS[2], alt: q('Thẻ tên màu tím.', 'A purple name tag.'), feedback: q('Hiệu là kết quả sau dấu bằng. Con nhìn vị trí của số 34 trong phép tính nhé.', 'The difference is after the equals sign. Check where 34 sits.') },
              { text: q('Đó là số hạng', 'It is an addend'), svg: TAGS[0], alt: q('Thẻ tên màu vàng.', 'A yellow name tag.'), feedback: q('Số hạng chỉ dùng cho phép cộng. Con nhìn dấu ở giữa 78 và 34 xem.', 'Addends belong to addition. Look at the sign between 78 and 34.') }
            ],
            explain: q('Số đứng trước dấu trừ là số bị trừ, số bớt đi là số trừ.', 'Before the minus sign is the minuend; the part taken away is the subtrahend.') },
          { id: 'p-whatif-addend', type: 'mcq', kind: 'what-if',
            prompt: q('Thêm 2 vào số hạng 15 trên hình, tổng sẽ thế nào?', 'Add 2 to addend 15 in the picture: what happens to the sum?'),
            figure: { svg: figWhatIf, alt: q('Rổ 42 cộng rổ 15, có mũi tên thêm 2 quả cam vào rổ 15.', 'Basket 42 plus basket 15, arrow adding 2 more oranges to basket 15.') },
            options: [
              { text: q('Giảm đi 2', 'Drops by 2'), svg: deltaCard('down'), alt: q('Mũi tên chỉ xuống kèm số 2.', 'Down arrow with 2.'), feedback: q('Con thử tính 42 + 17 rồi so với 57 nhé.', 'Work out 42 + 17, then compare it with 57.') },
              { text: q('Giữ nguyên', 'Stays the same'), svg: deltaCard('same'), alt: q('Hai vạch ngang bằng nhau.', 'Two equal bars.'), feedback: q('Tổng chỉ giữ nguyên khi đổi chỗ hai số hạng. Ở đây 15 đã thành 17 rồi.', 'The sum stays the same when you swap addends. Here 15 has become 17.') },
              { text: q('Tăng thêm 2', 'Grows by 2'), svg: deltaCard('up'), alt: q('Mũi tên chỉ lên kèm số 2.', 'Up arrow with 2.'), correct: true, feedback: q('Đúng rồi. Một số hạng tăng thêm 2 thì tổng cũng tăng thêm 2.', 'Right. When one addend grows by 2, the sum also grows by 2.') }
            ],
            explain: q('Khi giữ nguyên một số hạng và tăng số hạng kia, tổng tăng thêm bấy nhiêu.', 'Keep one addend and grow the other: the sum grows by the same amount.') },
          { id: 'p-compute-diff', type: 'mcq', kind: 'compute',
            prompt: q('Hiệu của 89 và 25 bằng bao nhiêu?', 'What is the difference of 89 and 25?'),
            figure: { svg: figComputeDiff, alt: q('Hai thẻ số 89 và 25.', 'Two number cards, 89 and 25.') },
            options: [
              { text: q('Số 63', 'Number 63'), svg: numCard(63), alt: q('Số 63.', 'Number 63.'), feedback: q('Con trừ lại hàng đơn vị xem 9 bớt 5 còn mấy nhé.', 'Check the ones again: what is 9 minus 5?') },
              { text: q('Số 64', 'Number 64'), svg: numCard(64), alt: q('Số 64.', 'Number 64.'), correct: true, feedback: q('Đúng rồi. Hiệu của 89 và 25 là 64. Thử lại: 64 + 25 = 89.', 'Right. The difference of 89 and 25 is 64. Check: 64 + 25 = 89.') },
              { text: q('Số 74', 'Number 74'), svg: numCard(74), alt: q('Số 74.', 'Number 74.'), feedback: q('Con trừ lại hàng chục xem 8 chục bớt 2 chục còn mấy chục nhé.', 'Check the tens again: 8 tens minus 2 tens leaves how many tens?') }
            ],
            explain: q('Tìm hiệu thì trừ hàng đơn vị rồi trừ hàng chục.', 'To find a difference, subtract the ones and subtract the tens.') },
          { id: 'p-connect-word', type: 'mcq', kind: 'connect',
            prompt: q('Lớp 2A có 31 bạn, 2B có 26 bạn. 31 + 26 gọi là gì?', 'Class 2A has 31 pupils, 2B has 26. What is 31 + 26 called?'),
            figure: { svg: figClasses, alt: q('Bảng lớp 2A ghi 31 và bảng lớp 2B ghi 26.', 'Class 2A sign shows 31 and class 2B sign shows 26.') },
            options: [
              { text: q('Hiệu của 31 và 26', 'Difference of 31 and 26'), svg: TAGS[0], alt: q('Thẻ tên màu vàng.', 'A yellow name tag.'), feedback: q('Hiệu dùng cho phép trừ. Con nhìn lại dấu giữa 31 và 26 nhé.', 'A difference goes with subtraction. Look at the sign between 31 and 26.') },
              { text: q('Số hạng 31', 'The addend 31'), svg: TAGS[1], alt: q('Thẻ tên màu xanh.', 'A green name tag.'), feedback: q('Số hạng chỉ là một số, 31 hoặc 26. Đề hỏi cả phép cộng 31 + 26.', 'An addend is one number, 31 or 26. This asks about the whole 31 + 26.') },
              { text: q('Tổng của 31 và 26', 'Sum of 31 and 26'), svg: TAGS[2], alt: q('Thẻ tên màu tím.', 'A purple name tag.'), correct: true, feedback: q('Đúng rồi. 31 + 26 là tổng, cho biết hai lớp có tất cả bao nhiêu bạn.', 'Right. 31 + 26 is the sum: how many pupils in both classes.') }
            ],
            explain: q('Gộp hai nhóm thì viết phép cộng; phép cộng đó cũng gọi là tổng.', 'Joining two groups uses addition; that expression is also called a sum.') }
        ]
      },
      apply: {
        intro: q('Dùng tên gọi các phần trong việc hằng ngày nào.', 'Use the part names in everyday situations.'),
        questions: [
          { id: 'a-basket-subtrahend', type: 'mcq', kind: 'real-world',
            prompt: q('Rổ 45 quả cam, mẹ lấy 14 quả. Số nào là số trừ?', 'A basket has 45 oranges; Mum takes 14. Which is the subtrahend?'),
            figure: { svg: figOranges, alt: q('Rổ có 45 quả cam, mũi tên lấy ra 14 quả.', 'Basket of 45 oranges, arrow taking out 14.') },
            options: [
              { text: q('Số 14', 'Number 14'), svg: numCard(14), alt: q('Số 14.', 'Number 14.'), correct: true, feedback: q('Đúng rồi. 14 là số quả lấy bớt đi nên 14 là số trừ.', 'Right. 14 is the part taken away, so 14 is the subtrahend.') },
              { text: q('Số 45', 'Number 45'), svg: numCard(45), alt: q('Số 45.', 'Number 45.'), feedback: q('45 là số quả có lúc đầu, gọi là số bị trừ. Con tìm số bị lấy bớt đi nhé.', '45 is the starting number, the minuend. Find the number taken away.') },
              { text: q('Số 31', 'Number 31'), svg: numCard(31), alt: q('Số 31.', 'Number 31.'), feedback: q('31 là số quả còn lại, gọi là hiệu. Đề hỏi số quả mẹ đã lấy bớt đi.', '31 is what is left, the difference. Find the number Mum took away.') }
            ],
            explain: q('Phần bị lấy bớt đi trong bài toán chính là số trừ.', 'The part taken away in a story is the subtrahend.') },
          { id: 'a-sticks-diff', type: 'mcq', kind: 'real-world',
            prompt: q('Bình có 52 que, Hà có 23 que. Hiệu 52 − 23 cho biết gì?', 'Binh has 52 sticks, Ha has 23. What does 52 − 23 tell us?'),
            figure: { svg: figSticks, alt: q('Bó 52 que tính của Bình và bó 23 que tính của Hà.', 'Binh has a bundle of 52 sticks and Ha has a bundle of 23.') },
            options: [
              { text: q('Cả hai có mấy que', 'How many both have'), svg: barsCard('all'), alt: q('Hai băng dài, ngắn đều tô xanh.', 'A long and a short bar, both blue.'), feedback: q('Muốn biết cả hai có mấy que thì cần tổng 52 + 23.', 'To know how many both have, you need the sum 52 + 23.') },
              { text: q('Bình hơn mấy que', 'How many more Binh has'), svg: barsCard('more'), alt: q('Phần dài hơn của băng trên tô xanh.', 'The extra part of the long bar is blue.'), correct: true, feedback: q('Đúng rồi. Hiệu 52 − 23 cho biết Bình có nhiều hơn Hà bao nhiêu que.', 'Right. The difference 52 − 23 tells how many more sticks Binh has than Ha.') },
              { text: q('Hà có mấy que', 'How many sticks Ha has'), svg: barsCard('ha'), alt: q('Chỉ băng ngắn tô xanh.', 'Only the short bar is blue.'), feedback: q('Số que của Hà đề đã cho là 23, không cần trừ nữa.', 'We already know Ha has 23. No need to subtract.') }
            ],
            explain: q('Hiệu của hai số cho biết số này hơn số kia bao nhiêu.', 'The difference of two numbers tells how much larger one is.') }
        ],
        mission: q('Con tự viết một phép cộng và một phép trừ, rồi đọc to tên từng số cho bố mẹ nghe.', 'Write one addition and one subtraction, and read each part name aloud to your parents.')
      },
      review: {
        cards: [
          { id: 'c-addends', front: q('Trong 31 + 15 = 46, đâu là số hạng, đâu là tổng?', 'In 31 + 15 = 46, which are addends and which is the sum?'), back: q('31 và 15 là số hạng, 46 là tổng.', '31 and 15 are addends; 46 is the sum.'), figure: { svg: kpAdd, alt: q('31 cộng 15 bằng 46.', '31 plus 15 equals 46.') } },
          { id: 'c-swap', front: q('Đổi chỗ hai số hạng thì tổng thế nào?', 'What happens to the sum if you swap the addends?'), back: q('Tổng không thay đổi.', 'The sum stays the same.'), figure: { svg: kpSwap, alt: q('31 cộng 15 bằng 15 cộng 31.', '31 plus 15 equals 15 plus 31.') } },
          { id: 'c-subparts', front: q('Trong 57 − 24 = 33, tên gọi từng số là gì?', 'In 57 − 24 = 33, what is each number called?'), back: q('57 là số bị trừ, 24 là số trừ, 33 là hiệu.', '57 is minuend, 24 is subtrahend, 33 is difference.'), figure: { svg: kpSub, alt: q('57 trừ 24 bằng 33.', '57 minus 24 equals 33.') } },
          { id: 'c-expr', front: q('"57 − 24" có gọi là hiệu không?', 'Is "57 − 24" also called a difference?'), back: q('Có, 57 − 24 cũng gọi là hiệu của 57 và 24.', 'Yes, 57 − 24 is also the difference of 57 and 24.') },
          { id: 'c-noswap', front: q('Có đổi chỗ số bị trừ và số trừ được không?', 'Can you swap the minuend and the subtrahend?'), back: q('Không, trong phép trừ số bị trừ đứng trước.', 'No, the minuend must stay first in subtraction.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
