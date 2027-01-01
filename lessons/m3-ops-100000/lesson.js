/* [Opus] m3-ops-100000 - Cộng, trừ trong phạm vi 100 000 (Toán 3 KNTT, Chủ đề 12, Bài 63–65). Original text and figures.
 * Every written calculation in the pictures is drawn by the widget model (M.columnSvg), so digits and carries are computed,
 * not typed; every bar diagram is M.barSvg, drawn to scale. Pictures counted by tests: <text class="carry">, <text class="ten">,
 * <text class="dg-res">, <rect class="bar" data-role data-value>, <path class="q-brace">, number cards <g class="ncard" data-value>.
 * Practice is ordered by skill (IXL style): cộng có nhớ · trừ qua chữ số 0 · tính nhẩm · chọn phép tính. Some mcq carry
 * `variants`: after a wrong answer and the "why was it wrong?" gate, the child retries on a fresh problem of the same skill. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m3-ops-100000/column-lab'].model, P = M.PLACES, fmt = M.fmt;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', PURPLE = '#7e22ce';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function num(x, y, s, size, fill, anchor) {   // numbers and signs: the same in both languages, one line
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(s) + '</text>';
  }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* two short lines of numbers on the right of a picture */
  function ann(l1, l2, fill, x, y, size) {
    x = x || 325; y = y || 92; size = size || 30;
    return num(x, y, l1, size, fill || INK) + (l2 ? num(x, y + 44, l2, size, fill || INK) : '');
  }
  var COL = { cx: 128, cell: 40, size: 30 };
  function calc(op, a, b, o) { return M.columnSvg(op, a, b, Object.assign({}, COL, o || {})); }
  function opt(s, fbVi, fbEn, correct) { var o = { text: Array.isArray(s) ? q(s[0], s[1]) : q(s, s), feedback: q(fbVi, fbEn) }; if (correct) o.correct = true; return o; }

  /* ---------- hook: Minh took the smaller digit from the bigger one in every place ---------- */
  var figHook = card(T(52, 44, 'Minh', 'Minh', { size: 24, weight: 800, fill: '#be185d' }) + calc('-', 40000, 12350, { cx: 220, y: 8, wrong: 32350 }), 214);

  /* ---------- chain 1: adding with carries, 47 386 + 25 748 ---------- */
  var picAlign = card(calc('+', 47386, 25748, { cx: 118, y: 14, upto: 0 }) + [4, 3, 2, 1, 0].map(function (p, i) {
    var y = 8 + i * 45;   // room for the English line under each size-22 place name
    return '<rect x="234" y="' + y + '" width="22" height="22" rx="5" fill="' + P[p].fill + '" stroke="' + P[p].ink + '" stroke-width="2.5"/>' +
      T(262, y + 19, P[p].vi.replace('hàng ', ''), p === 4 ? '10 thousands' : P[p].en, { size: 22, weight: 800, fill: P[p].ink, anchor: 'start' });
  }).join(''), 240);
  var picAddOnes = card(calc('+', 47386, 25748, { y: 14, upto: 1, hi: 0 }) + ann('6 + 8', '= 14', P[0].ink) + T(325, 176, 'nhớ 1', 'carry 1', { size: 24, weight: 800, fill: RED }), 214);
  var picAddTens = card(calc('+', 47386, 25748, { y: 14, upto: 2, hi: 1 }) + ann('8 + 4 + 1', '= 13', P[1].ink, 322, 92, 28) + T(325, 176, 'nhớ 1', 'carry 1', { size: 24, weight: 800, fill: RED }), 214);
  var picAddDone = card(calc('+', 47386, 25748, { y: 14 }) + ann('= 73 134', null, PURPLE, 320, 110), 214);
  var picAddCheck = card(calc('-', 73134, 25748, { y: 6 }) + ann('47 386', null, GREEN, 320, 100) + tick(302, 130), 230);

  /* check: Nam wrote 4 120 one place too far left */
  var figMisalign = card(T(46, 40, 'Nam', 'Nam', { size: 24, weight: 800, fill: '#1d4ed8' }) + calc('+', 52345, 4120, { cx: 222, y: 12, shift: 1, wrong: 93545 }), 214);

  /* ---------- chain 2: subtracting across zeros, 50 000 − 18 735 ---------- */
  var picSubOnes = card(calc('-', 50000, 18735, { y: 6, upto: 1, hi: 0 }) + ann('10 − 5', '= 5', P[0].ink, 325, 104), 230);
  var picSubTens = card(calc('-', 50000, 18735, { y: 6, upto: 2, hi: 1 }) + ann('3 + 1 = 4', '10 − 4 = 6', P[1].ink, 322, 104, 24), 230);
  var picSubDone = card(calc('-', 50000, 18735, { y: 6 }) + ann('= 31 265', null, PURPLE, 320, 120), 230);
  var picSubCheck = card(calc('+', 31265, 18735, { y: 14 }) + ann('50 000', null, GREEN, 320, 92) + tick(302, 124), 214);

  /* ---------- chain 3: mental maths with round thousands (plain number cards, counted: <g class="ncard">) ---------- */
  function ncard(x, y, label, value, fill, ink, gone, w) {
    w = w || 66;
    return '<g class="ncard' + (gone ? ' gone' : '') + '" data-value="' + value + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="32" rx="6" fill="' + (gone ? '#fff' : fill) + '" stroke="' + ink + '" stroke-width="2.5"' + (gone ? ' stroke-dasharray="6 5"' : '') + '/>' +
      num(x + w / 2, y + 23, label, 18,
        gone ? MUTED : INK) + (gone ? '<path d="M' + (x + 4) + ',' + (y + 4) + ' L' + (x + w - 4) + ',' + (y + 28) + '" stroke="' + RED + '" stroke-width="3"/>' : '') + '</g>';
  }
  var picMentalAdd = card((function () {
    var s = '', i;
    for (i = 0; i < 3; i++) s += ncard(6 + i * 78, 12, '10 000', 10000, '#fda4af', '#be123c', false, 76);
    for (i = 0; i < 6; i++) s += ncard(6 + (i % 3) * 78, 52 + Math.floor(i / 3) * 40, '1 000', 1000, '#c4b5fd', '#6d28d9', false, 68);
    s += num(249, 82, '+', 30, MUTED);
    for (i = 0; i < 8; i++) s += ncard(260 + (i % 2) * 68, 12 + Math.floor(i / 2) * 40, '1 000', 1000, '#fde68a', '#b45309', false, 66);
    return s + num(200, 196, '36 000 + 8 000 = 44 000', 28, INK);
  })(), 214);
  var picMentalSub = card((function () {
    var s = '';
    for (var i = 0; i < 9; i++) s += ncard(6 + (i % 5) * 78, 14 + Math.floor(i / 5) * 44, '10 000', 10000, '#fda4af', '#be123c', i >= 6, 76);
    return s + num(200, 140, '90 000 − 30 000 = 60 000', 28, INK) +
      T(200, 178, '9 chục nghìn − 3 chục nghìn', '9 ten thousands − 3 ten thousands', { size: 22, weight: 800, fill: '#be123c' });
  })(), 214);

  /* ---------- chain 4: choosing the operation from a bar diagram ---------- */
  function barCard(id, o) { return card(M.barSvg(M.story(id), o), 220); }
  var picBarJoin = barCard('join'), picBarTake = barCard('take'), picBarMore = barCard('more'), picBarPart = barCard('part'), picBarMissing = barCard('missing');
  /* the question c-story has its own numbers, which the widget never shows */
  var picBarTricky = card(M.barSvg({ id: 'c-story', kind: 'less', a: 30000, b: 8000, rows: [q('Tổ A', 'Team A'), q('Tổ B', 'Team B')] }), 220);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, inner, title, sum, stroke, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="368" height="240" rx="20" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 184, y + 196, title[0], title[1], { size: 24, weight: 800, fill: INK }) + (sum ? T(x + 184, y + 228, sum[0], sum[1], { size: 22, weight: 800, fill: ink }) : '');
    }
    var mini = { cell: 32, size: 24 };
    var s = '<svg viewBox="0 0 400 1152" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1152" fill="#f8fafc"/>';
    s += '<circle cx="200" cy="64" r="52" fill="#fde68a" stroke="#b45309" stroke-width="4"/>' + num(200, 73, '100 000', 24, '#b45309');
    s += cell(16, 132, M.columnSvg('+', 47386, 25748, Object.assign({ cx: 200, y: 136 }, mini)), ['Cộng: đủ 10 thì nhớ 1', 'Add: 10 or more, carry 1'], null, P[4].ink, INK);
    s += cell(16, 388, M.columnSvg('-', 50000, 18735, Object.assign({ cx: 200, y: 388 }, mini)), ['Trừ: 10 − 5, nhớ 1', 'Subtract: 10 − 5, carry 1'], null, P[1].ink, INK);
    s += cell(16, 644, num(200, 716, '31 265 + 18 735', 30, INK) + num(200, 762, '= 50 000', 30, GREEN) + tick(290, 736), ['Thử lại bằng phép ngược', 'Check the other way'], null, GREEN, GREEN);
    s += cell(16, 900, (function () {   // the 'take' story, drawn again to fit the box: 48 000 in all, 15 000 sold, the rest is "?"
      var x0 = 65, W = 270, w1 = 15000 * W / 48000, by = 968;
      return '<path d="M' + x0 + ',' + (by - 8) + ' q0,-12 12,-12 H' + (x0 + W / 2 - 10) + ' l10,-12 l10,12 H' + (x0 + W - 12) + ' q12,0 12,12" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
        num(x0 + W / 2, by - 44, '48 000', 26, INK) +
        '<rect class="bar" data-role="part1" data-value="15000" x="' + x0 + '" y="' + by + '" width="' + w1.toFixed(1) + '" height="44" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/>' +
        '<rect class="bar" data-role="part2" data-value="33000" x="' + (x0 + w1).toFixed(1) + '" y="' + by + '" width="' + (W - w1).toFixed(1) + '" height="44" rx="4" fill="#fff" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 6"/>' +
        num(x0 + w1 / 2, by + 29, '15 000', 18, '#1d4ed8') + num(x0 + w1 + (W - w1) / 2, by + 34, '?', 34, RED);
    })(), ['Một phần thì trừ', 'A part: subtract'], null, '#b45309', INK);
    return s + '</svg>';
  })();

  /* key point: line up, then work right to left */
  var picKpAlign = card(calc('+', 47386, 25748, { cx: 200, y: 8, upto: 0 }) + arrow(300, 200, 100, 200, RED), 214);

  /* apply: a ticket board (plain drawing) */
  var figTickets = card('<rect x="20" y="14" width="360" height="150" rx="14" fill="#0f172a" stroke="#334155" stroke-width="4"/><line x1="200" y1="30" x2="200" y2="148" stroke="#334155" stroke-width="3"/>' +
    T(110, 56, 'Số chỗ', 'Seats', { size: 22, weight: 800, fill: '#e2e8f0' }) + num(110, 130, '50 000', 34, '#fde047') +
    T(290, 56, 'Đã bán', 'Sold', { size: 22, weight: 800, fill: '#e2e8f0' }) + num(290, 130, '23 640', 34, '#86efac') +
    '<rect x="150" y="164" width="100" height="40" rx="4" fill="#334155"/>', 210);

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Unit 3, CC BY 4.0; words and pictures our own) ---------- */
  /* why, after the round-thousands chain: 50 000 − 18 735 estimated by rounding 18 735 to the nearest ten thousand */
  var picEstimate = card(num(200, 42, '50 000 − 18 735', 26, INK) +
    '<rect x="90" y="62" width="220" height="46" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>' + num(200, 94, '18 735 → 20 000', 22, INK) +
    num(200, 148, '50 000 − 20 000 = 30 000', 24, GREEN) +
    T(200, 186, 'Hiệu gần 30 000', 'Result near 30 000', { size: 22, weight: 800, fill: INK }), 226);

  KL.registerLesson({
    id: 'm3-ops-100000',
    version: 6,
    minutes: 25,
    summary: q('40 000 − 12 350 = ? Minh ra 32 350. Cùng đặt tính cộng, trừ số có năm chữ số và chọn đúng phép tính.', '40 000 − 12 350 = ? Minh gets 32 350. Let\'s add and subtract five-digit numbers in columns and pick the right operation.'),

    terms: [
      { vi: 'đặt tính rồi tính', en: 'write in columns, then work it out', note: q('viết các chữ số cùng hàng thẳng cột', 'digits of the same place go in one column') },
      { vi: 'nhớ', en: 'carry', note: q('đủ 10 ở một hàng thì đưa 1 sang hàng bên trái', '10 in one place moves 1 to the place on the left') },
      { vi: 'tổng, số hạng', en: 'sum, addend' },
      { vi: 'hiệu, số bị trừ, số trừ', en: 'difference, starting number, number taken away' },
      { vi: 'thử lại', en: 'check (with the opposite operation)' },
      { vi: 'tính nhẩm', en: 'mental maths' },
      { vi: 'sơ đồ đoạn thẳng', en: 'bar diagram', note: q('vẽ mỗi số thành một đoạn, dài ngắn theo số', 'each number is a bar, as long as the number is big') },
      { vi: 'bài toán có lời văn', en: 'word problem' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình: cộng, trừ số đến 100 000', en: 'Cartoon: adding and subtracting to 100 000' },
        url: 'https://www.youtube.com/watch?v=QupZoWv8lWk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cộng có nhớ trong phạm vi 100 000', en: 'Adding with carrying to 100 000' },
        url: 'https://www.youtube.com/watch?v=xUXi4EMGMcY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Trừ có nhớ khi gặp chữ số 0', en: 'Subtracting with borrowing across a zero' },
        url: 'https://www.youtube.com/watch?v=8CO9n77JaEg' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Trừ qua chữ số 0 (tiếng Anh)', 'Subtracting across zeros'),
        url: search('subtracting across zeros 5 digit numbers for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Sơ đồ đoạn thẳng cho bài toán cộng, trừ (tiếng Anh)', 'Bar models for addition and subtraction word problems'),
        url: search('bar model addition subtraction word problems for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Tàu chở 40 000 kg hàng, dỡ xuống 12 350 kg. Minh đặt tính và ra 32 350 kg.', 'A ship carries 40 000 kg of goods and unloads 12 350 kg. Minh works it out in columns and gets 32 350 kg.'),
        figure: { svg: figHook, alt: q('Minh đặt tính 40 000 − 12 350 và viết kết quả 32 350.', 'Minh writes 40 000 − 12 350 in columns and gets 32 350.') },
        prompt: q('Trên tàu còn bao nhiêu ki-lô-gam hàng?', 'How many kilograms are left on the ship?'),
        options: [
          { text: q('32 350 kg', '32 350 kg') },
          { text: q('27 650 kg', '27 650 kg') },
          { text: q('37 650 kg', '37 650 kg') }
        ],
        answer: 1,
        reveal: q('Còn 27 650 kg. Minh thấy 0 không trừ được 5 nên lấy 5 − 0, như thế là sai.\nPhải lấy 10 − 5 = 5 rồi nhớ 1. Thử lại: 27 650 + 12 350 = 40 000.', 'There are 27 650 kg left. Minh saw 0 minus 5 and did 5 − 0 instead, which is wrong.\nTake 10 − 5 = 5 and carry 1. Check: 27 650 + 12 350 = 40 000.')
      },

      explore: {
        intro: q('Có hai chế độ. **Đặt tính**: máy làm từng bước như con viết vào vở, hoặc con tự viết. **Chọn phép tính**: nhìn sơ đồ rồi chọn cộng hay trừ.', 'There are two views. **Columns**: the machine works step by step, like your notebook, or you write it yourself. **Pick the operation**: look at the bar diagram, then choose add or subtract.'),
        widget: 'm3-ops-100000/column-lab',
        tasks: [
          { id: 'add', auto: true, text: q('Chọn 47 386 + 25 748, bấm “Bước tiếp” đến hết. Có mấy lần nhớ 1?', 'Choose 47 386 + 25 748 and press “Next step” to the end. How many times do you carry 1?') },
          { id: 'sub-zero', auto: true, text: q('Chọn phép trừ 50 000 − 18 735. Gặp chữ số 0 ở trên thì máy làm gì?', 'Choose 50 000 − 18 735. What does the machine do with a 0 on top?') },
          { id: 'check', auto: true, text: q('Làm xong một phép tính, bấm “Thử lại”.', 'Finish a calculation, then press “Check it”.') },
          { id: 'self', auto: true, text: q('Chọn “Con tự làm” và tự viết từng chữ số. Viết sai thì máy nói con sai ở đâu.', 'Choose “You do it” and write each digit yourself. A wrong digit tells you what went wrong.') },
          { id: 'story', auto: true, text: q('Ở chế độ “Chọn phép tính”, chọn đúng phép tính cho 3 bài toán.', 'In “Pick the operation”, choose the right operation for 3 problems.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Số có năm chữ số cũng đặt thẳng cột, tính từ phải sang trái như số có bốn chữ số.', 'Five-digit numbers also line up by place, and we work from right to left, as with four digits.') },
          { type: 'chain', title: q('Cộng có nhớ: 47 386 + 25 748', 'Adding with carries: 47 386 + 25 748'), items: [
            { svg: picAlign, alt: q('47 386 + 25 748 đặt thẳng cột, năm cột màu: chục nghìn, nghìn, trăm, chục, đơn vị.', '47 386 + 25 748 in columns, five coloured places: ten thousands, thousands, hundreds, tens, ones.'),
              text: q('Đặt thẳng cột, đơn vị thẳng đơn vị, chục thẳng chục.', 'Line up: ones under ones, tens under tens.') },
            { svg: picAddOnes, alt: q('Hàng đơn vị: 6 + 8 = 14, viết 4, nhớ 1 màu đỏ trên hàng chục.', 'Ones: 6 + 8 = 14, write 4, a red carried 1 above the tens.'),
              text: q('6 + 8 = 14, viết 4, nhớ 1 sang hàng chục.', '6 + 8 = 14: write 4, carry 1 to the tens.') },
            { svg: picAddTens, alt: q('Hàng chục: 8 + 4 = 12, thêm 1 bằng 13, viết 3, nhớ 1.', 'Tens: 8 + 4 = 12, plus 1 is 13, write 3, carry 1.'),
              text: q('8 + 4 = 12, thêm 1 nhớ là 13, viết 3, nhớ 1.', '8 + 4 = 12, plus the carried 1 is 13: write 3, carry 1.') },
            { svg: picAddDone, alt: q('Phép cộng xong: 47 386 + 25 748 = 73 134, có bốn lần nhớ.', 'The finished sum: 47 386 + 25 748 = 73 134, with four carries.'),
              text: q('Làm tiếp như vậy, được 73 134.', 'Keep going the same way: 73 134.') },
            { svg: picAddCheck, alt: q('Thử lại: 73 134 − 25 748 = 47 386, đúng bằng số hạng thứ nhất.', 'Check: 73 134 − 25 748 = 47 386, the first number again.'),
              text: q('Thử lại: 73 134 − 25 748 = 47 386. Đúng!', 'Check: 73 134 − 25 748 = 47 386. Right!') }
          ] },
          { type: 'check', question: { id: 'c-carry', type: 'mcq',
            prompt: q('38 527 + 24 365 = ?', '38 527 + 24 365 = ?'),
            options: [
              opt('62 892', 'Đúng! Hàng đơn vị 7 + 5 = 12 nhớ 1, hàng nghìn 8 + 4 = 12 nhớ 1.', 'Yes! Ones: 7 + 5 = 12, carry 1. Thousands: 8 + 4 = 12, carry 1.', true),
              opt('52 882', 'Con không nhớ lần nào. 7 + 5 = 12 thì viết 2 và nhớ 1 sang hàng chục.', 'You never carried. 7 + 5 = 12: write 2 and carry 1 to the tens.'),
              opt('62 882', 'Con quên nhớ 1 từ hàng đơn vị. Hàng chục phải là 2 + 6 + 1 = 9.', 'You forgot the carry from the ones. The tens are 2 + 6 + 1 = 9.')
            ],
            explain: q('Hàng nào cộng được 10 trở lên thì viết chữ số hàng đơn vị và nhớ 1 sang hàng bên trái.', 'When a place adds up to 10 or more, write the ones digit and carry 1 to the left.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cộng được 14 thì viết cả 14 xuống.”** Sai. Chỉ viết 4, còn 1 chục nhớ sang hàng bên trái.', '**“If a place makes 14, write 14 down.”** No. Write only the 4; the 1 ten is carried to the left.') },
          { type: 'check', question: { id: 'c-align', type: 'mcq',
            figure: { svg: figMisalign, alt: q('Nam viết 52 345 + 4 120 với 4 120 lệch sang trái một cột, ra 93 545.', 'Nam writes 52 345 + 4 120 with 4 120 one column too far left and gets 93 545.') },
            prompt: q('Nam đặt tính 52 345 + 4 120 như hình. Nam làm đúng không?', 'Nam writes 52 345 + 4 120 like this. Is it right?'),
            options: [
              { text: q('Sai, phải lùi 4 120 sang phải', 'Wrong, 4 120 must move right'), correct: true, feedback: q('Đúng! Chữ số 0 của 4 120 là đơn vị, phải nằm dưới số 5. Tổng đúng là 56 465.', 'Yes! The 0 of 4 120 is the ones, so it goes under the 5. The right sum is 56 465.') },
              { text: q('Đúng, tổng của Nam là 93 545', 'Right, Nam gets the sum 93 545'), feedback: q('Thêm 4 120 mà tổng tăng hơn 40 000 sao? Nam viết lệch nên 4 120 thành 41 200.', 'Adding 4 120 makes it grow by over 40 000? The shift turned 4 120 into 41 200.') },
              { text: q('Sai, phải viết số bé lên trên', 'Wrong, the smaller goes on top'), feedback: q('Số nào ở trên cũng được. Nam sai vì viết 4 120 lệch sang trái.', 'Either number can go on top. The mistake is that 4 120 moved left.') }
            ],
            explain: q('Số có bốn chữ số đặt dưới số có năm chữ số thì thẳng hàng đơn vị, nên bắt đầu lùi sang phải một cột.', 'A four-digit number under a five-digit one lines up at the ones, so it starts one column to the right.') } },
          { type: 'chain', title: q('Trừ qua chữ số 0: 50 000 − 18 735', 'Subtracting across zeros: 50 000 − 18 735'), items: [
            { svg: picSubOnes, alt: q('Hàng đơn vị: 0 không trừ được 5, lấy 10 − 5 = 5. Số 1 đỏ cạnh số 0, số +1 đỏ dưới hàng chục.', 'Ones: 0 is less than 5, so 10 − 5 = 5. A red 1 by the 0, a red +1 under the tens.'),
              text: q('0 không trừ được 5, lấy 10 − 5 = 5, nhớ 1.', '0 is less than 5: take 10 − 5 = 5, carry 1.') },
            { svg: picSubTens, alt: q('Hàng chục: 3 thêm 1 bằng 4. 0 không trừ được 4, lấy 10 − 4 = 6, nhớ 1.', 'Tens: 3 plus 1 is 4. 0 is less than 4, so 10 − 4 = 6, carry 1.'),
              text: q('3 thêm 1 bằng 4. Lấy 10 − 4 = 6, lại nhớ 1.', '3 plus 1 is 4. Take 10 − 4 = 6, carry 1 again.') },
            { svg: picSubDone, alt: q('Phép trừ xong: 50 000 − 18 735 = 31 265.', 'The finished subtraction: 50 000 − 18 735 = 31 265.'),
              text: q('Hàng nào cũng làm vậy, được 31 265.', 'Every place works the same way: 31 265.') },
            { svg: picSubCheck, alt: q('Thử lại: 31 265 + 18 735 = 50 000, đúng bằng số bị trừ.', 'Check: 31 265 + 18 735 = 50 000, the number we started with.'),
              text: q('Thử lại: 31 265 + 18 735 = 50 000. Đúng!', 'Check: 31 265 + 18 735 = 50 000. Right!') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“0 không trừ được 5 thì lấy 5 − 0.”** Sai. Đổi chỗ là sai phép tính. Lấy 10 − 5 = 5, rồi nhớ 1 sang hàng bên trái.', '**“0 minus 5 does not work, so do 5 − 0.”** No. Swapping changes the sum. Take 10 − 5 = 5, then carry 1 to the left.') },
          { type: 'check', question: { id: 'c-zero', type: 'mcq',
            prompt: q('80 000 − 34 672 = ?', '80 000 − 34 672 = ?'),
            options: [
              opt('45 328', 'Đúng! Bốn hàng bên phải (từ đơn vị đến nghìn) đều lấy 10 trừ rồi nhớ 1. Thử lại: 45 328 + 34 672 = 80 000.', 'Yes! The four places on the right (ones to thousands) each take 10 and carry 1. Check: 45 328 + 34 672 = 80 000.', true),
              opt('54 672', 'Con lấy chữ số dưới trừ số 0 ở trên. 0 không trừ được 2 thì lấy 10 − 2 = 8, nhớ 1.', 'You took the top 0 from the bottom digit. 0 minus 2 does not work: take 10 − 2 = 8, carry 1.'),
              opt('56 438', 'Con có lấy 10 trừ nhưng quên nhớ 1 sang hàng bên trái. Hàng chục phải là 10 − 8.', 'You took 10 each time but never carried 1 on. The tens should be 10 − 8.')
            ],
            explain: q('Gặp chữ số 0 ở trên thì lấy 10 trừ, rồi nhớ 1 cộng vào chữ số dưới của hàng bên trái.', 'A 0 on top: take 10 minus, then add the carried 1 to the next digit below.') } },
          { type: 'chain', title: q('Tính nhẩm số tròn nghìn', 'Mental maths with round thousands'), items: [
            { svg: picMentalAdd, alt: q('3 thẻ 10 000 và 6 thẻ 1 000, thêm 8 thẻ 1 000. 36 000 + 8 000 = 44 000.', '3 cards of 10 000 and 6 of 1 000, plus 8 more of 1 000. 36 000 + 8 000 = 44 000.'),
              text: q('36 nghìn + 8 nghìn = 44 nghìn, viết 44 000.', '36 thousand + 8 thousand = 44 thousand: 44 000.') },
            { svg: picMentalSub, alt: q('9 thẻ 10 000, gạch đi 3 thẻ, còn 6 thẻ. 90 000 − 30 000 = 60 000.', '9 cards of 10 000, 3 crossed out, 6 left. 90 000 − 30 000 = 60 000.'),
              text: q('9 chục nghìn − 3 chục nghìn = 6 chục nghìn.', '9 ten thousands − 3 ten thousands = 6 ten thousands.') }
          ] },
          { type: 'figure', id: 'm3-ops100k-fig-estimate', svg: picEstimate,
            alt: q('Phép trừ 50 000 trừ 18 735 làm tròn 18 735 thành 20 000 để ước lượng 50 000 trừ 20 000 bằng 30 000, hiệu gần 30 000.', '50 000 minus 18 735 rounded to 50 000 minus 20 000 equals 30 000, estimating a result near 30 000.'),
            caption: q('Ước lượng bằng số tròn chục nghìn để kiểm nhanh kết quả.', 'Estimate with round ten thousands to check if an answer makes sense.') },
          { type: 'check', question: { id: 'c-sign', type: 'mcq',
            prompt: q('Dấu nào điền vào chỗ chấm: 67 000 + 5 000 … 73 000?', 'Which sign goes in the gap: 67 000 + 5 000 … 73 000?'),
            options: [
              opt('<', 'Đúng! Vế trái là 67 nghìn + 5 nghìn = 72 nghìn, bé hơn 73 nghìn.', 'Yes! The left side is 67 thousand + 5 thousand = 72 thousand, less than 73 thousand.', true),
              opt('>', 'Bên trái có hai số nhưng chưa chắc lớn hơn. Con tính tổng trước rồi so sánh nhé.', 'Having two numbers on the left does not make it larger. Find the sum first, then compare.'),
              opt('=', 'Con cộng nhầm 67 + 5 thành 73. Đếm lại: 67 nghìn thêm 5 nghìn là 72 nghìn.', 'You made 67 + 5 into 73. Count again: 67 thousand and 5 thousand is 72 thousand.')
            ],
            explain: q('Có phép tính ở một vế thì tính ra số trước, rồi mới so sánh.', 'When one side has a sum, work it out first, then compare.') } },
          { type: 'chain', title: q('Chọn phép tính', 'Picking the operation'), items: [
            { svg: picBarJoin, alt: q('Sơ đồ: đoạn kho A 32 000 nối với đoạn kho B 25 000. Ngoặc đỏ trên cả đoạn, có dấu hỏi.', 'Bar diagram: store A 32 000 joined to store B 25 000. A red brace over the whole bar with a question mark.'),
              text: q('Tìm cả đoạn gồm hai phần thì làm phép cộng.', 'Finding a whole made of two parts: add.') },
            { svg: picBarMore, alt: q('Tổ A 24 000. Tổ B dài bằng tổ A thêm đoạn vàng 6 000. Dấu hỏi dưới cả đoạn tổ B.', 'Team A 24 000. Team B is as long plus a yellow 6 000. The question mark is under the whole of team B.'),
              text: q('“Nhiều hơn” mà hỏi số lớn thì làm phép cộng.', '“More than”, asking for the bigger number: add.') },
            { svg: picBarTake, alt: q('Cả đoạn 48 000. Phần đã bán 15 000 bị gạch. Phần còn lại có dấu hỏi.', 'The whole bar is 48 000. The sold part, 15 000, is crossed out. The part left has a question mark.'),
              text: q('Bớt đi, tìm phần còn lại thì làm phép trừ.', 'Taking away, finding what is left: subtract.') },
            { svg: picBarPart, alt: q('Cả đoạn 60 000 gồm ngày đầu 35 000 và ngày sau có dấu hỏi.', 'The whole bar 60 000 is day 1, 35 000, and day 2 with a question mark.'),
              text: q('Biết cả đoạn và một phần, tìm phần kia: phép trừ.', 'Know the whole and one part, find the other: subtract.') },
            { svg: picBarMissing, alt: q('Cả đoạn 35 000 gồm phần nhập thêm 14 200 và phần lúc đầu có dấu hỏi.', 'The whole bar 35 000 is the 14 200 that arrived and the part at first, with a question mark.'),
              text: q('? + 14 200 = 35 000 nên lấy 35 000 − 14 200.', '? + 14 200 = 35 000: work out 35 000 − 14 200.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Thấy chữ ‘nhiều hơn’ là làm phép cộng.”** Sai. Đội A gấp 26 000 ngôi sao, nhiều hơn đội B 7 000. Vậy đội B ít hơn: 26 000 − 7 000.', '**“‘More than’ always means add.”** No. Team A folds 26 000 stars, 7 000 more than team B. So team B has fewer: 26 000 − 7 000.') },
          { type: 'check', question: { id: 'c-story', type: 'mcq',
            figure: { svg: picBarTricky, alt: q('Tổ A 30 000. Tổ B ngắn hơn, thiếu đoạn 8 000 nét đứt. Dấu hỏi dưới đoạn tổ B.', 'Team A 30 000. Team B is shorter, missing a dashed 8 000. The question mark is under team B.') },
            prompt: q('Tổ A trồng 30 000 cây, nhiều hơn tổ B 8 000 cây. Tổ B trồng bao nhiêu cây?', 'Team A plants 30 000 trees, 8 000 more than team B. How many does team B plant?'),
            options: [
              opt(['22 000 cây', '22 000 trees'], 'Đúng! Tổ A nhiều hơn nên tổ B ít hơn: 30 000 − 8 000 = 22 000.', 'Yes! Team A has more, so team B has fewer: 30 000 − 8 000 = 22 000.', true),
              opt(['38 000 cây', '38 000 trees'], 'Con thấy chữ “nhiều hơn” nên cộng. Nhưng người nhiều hơn là tổ A, tổ B ít hơn.', 'You saw “more” and added. But team A is the one with more; team B has fewer.'),
              opt(['8 000 cây', '8 000 trees'], '8 000 chỉ là phần chênh lệch giữa hai tổ, chưa phải số cây của tổ B.', '8 000 is only the difference between the teams, not team B\'s trees.')
            ],
            explain: q('Vẽ sơ đồ: đoạn tổ B ngắn hơn đoạn tổ A. Tìm đoạn ngắn thì làm phép trừ.', 'Draw it: team B\'s bar is shorter than team A\'s. Finding the shorter bar: subtract.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ quanh 100 000. Bốn ô: cộng 47 386 + 25 748 = 73 134 có nhớ; trừ 50 000 − 18 735 = 31 265; thử lại 31 265 + 18 735 = 50 000; sơ đồ đoạn thẳng, tìm một phần thì trừ.', 'A map around 100 000. Four boxes: 47 386 + 25 748 = 73 134 with carries; 50 000 − 18 735 = 31 265; check 31 265 + 18 735 = 50 000; a bar diagram: finding a part means subtract.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-numbers-100000', note: q('Bài trước con xếp số có năm chữ số vào năm hàng. Đặt tính chính là xếp các hàng thẳng cột.', 'Last lesson you put five-digit numbers into five places. Writing in columns lines those places up.') },
          { lesson: 'm3-ops-10000', note: q('Ở bài cộng, trừ đến 10 000, con đã nhớ 1 và lấy 12 − 6. Số có năm chữ số chỉ thêm một cột.', 'Up to 10 000 you already carried 1 and took 12 − 6. Five-digit numbers just add one more column.') }
        ],
        keyPoints: [
          { svg: picKpAlign, alt: q('Phép cộng đặt thẳng cột, mũi tên đỏ từ phải sang trái.', 'A sum in columns, a red arrow from right to left.'), text: q('Thẳng cột, tính từ phải sang trái.', 'Line up, work right to left.') },
          { svg: picAddOnes, alt: q('6 + 8 = 14, viết 4, nhớ 1.', '6 + 8 = 14, write 4, carry 1.'), text: q('Đủ 10 thì nhớ 1 sang trái.', 'Ten or more: carry 1 left.') },
          { svg: picSubOnes, alt: q('0 không trừ được 5, lấy 10 − 5 rồi nhớ 1.', '0 is less than 5, so 10 − 5 and carry 1.'), text: q('Gặp 0 thì lấy 10 trừ, nhớ 1.', 'A 0 on top: take 10, carry 1.') },
          { svg: picSubCheck, alt: q('Thử lại phép trừ bằng phép cộng.', 'Checking a subtraction with an addition.'), text: q('Thử lại bằng phép tính ngược.', 'Check with the opposite operation.') },
          { svg: picBarTake, alt: q('Sơ đồ đoạn thẳng: tìm phần còn lại thì trừ.', 'Bar diagram: finding the part left means subtract.'), text: q('Tìm cả thì cộng, một phần thì trừ.', 'Whole: add. A part: subtract.') }
        ]
      },

      practice: {
        questions: [
          /* skill 1 · cộng có nhớ */
          { id: 'p-add', type: 'numeric', kind: 'compute',
            prompt: q('Đặt tính rồi tính: 29 458 + 36 784 = ?', 'Write it in columns: 29 458 + 36 784 = ?'),
            answer: 66242, tolerance: 0,
            commonErrors: [
              { value: 55132, feedback: q('Con không nhớ lần nào. 8 + 4 = 12 nên phải nhớ 1 sang hàng chục.', 'You never carried. 8 + 4 = 12, so carry 1 to the tens.') },
              { value: 56242, feedback: q('Con quên lần nhớ cuối cùng. 9 + 6 + 1 = 16, nhớ 1, nên hàng chục nghìn là 2 + 3 + 1 = 6.', 'You forgot the last carry. 9 + 6 + 1 = 16, carry 1, so the ten thousands are 2 + 3 + 1 = 6.') }
            ],
            wrongFeedback: q('Cộng từ hàng đơn vị. Hàng nào được 10 trở lên thì nhớ 1 sang hàng bên trái.', 'Start at the ones. Any place with 10 or more carries 1 to the left.'),
            explain: q('29 458 + 36 784 = 66 242, có bốn lần nhớ. Thử lại: 66 242 − 36 784 = 29 458.', '29 458 + 36 784 = 66 242, with four carries. Check: 66 242 − 36 784 = 29 458.') },

          { id: 'p-add-error', type: 'mcq', kind: 'find-error',
            figure: { svg: card(T(46, 40, 'Lan', 'Lan', { size: 24, weight: 800, fill: '#be185d' }) + calc('+', 56789, 27456, { cx: 222, y: 12, wrong: M.addNoCarry(56789, 27456) }), 214),
              alt: q('Lan tính 56 789 + 27 456 ra 73 135.', 'Lan works out 56 789 + 27 456 and gets 73 135.') },
            prompt: q('Lan tính 56 789 + 27 456 = 73 135. Lan sai ở đâu?', 'Lan works out 56 789 + 27 456 = 73 135. What went wrong?'),
            options: [
              { text: q('Lan quên cộng thêm số nhớ', 'Lan forgot to add the carries'), correct: true, feedback: q('Đúng! 9 + 6 = 15 thì viết 5, nhớ 1. Lan bỏ mất mọi số nhớ. Tổng đúng là 84 245.', 'Yes! 9 + 6 = 15: write 5, carry 1. Lan dropped every carry. The right sum is 84 245.') },
              { text: q('Lan đặt các số lệch cột', 'Lan did not line up the places'), feedback: q('Các chữ số đã thẳng cột rồi. Con xem hàng đơn vị: 9 + 6 = 15, số 1 đi đâu?', 'The digits are lined up. Look at the ones: 9 + 6 = 15. Where did the 1 go?') },
              { text: q('Lan cộng từ trái sang phải', 'Lan added from left to right'), feedback: q('Hướng cộng không làm sai chữ số. Con hãy kiểm tra lại các bước cộng có nhớ nhé.', 'The direction does not change the digits. Check the carrying steps in Lan\'s addition.') }
            ],
            explain: q('Tổng mỗi hàng được 10 trở lên thì phải nhớ 1, nếu không kết quả bị thiếu.', 'A place that reaches 10 or more must carry 1, or the answer comes out too small.') },

          /* skill 2 · trừ qua chữ số 0 */
          { id: 'p-sub-zero', type: 'numeric', kind: 'compute',
            prompt: q('Đặt tính rồi tính: 60 000 − 27 345 = ?', 'Write it in columns: 60 000 − 27 345 = ?'),
            answer: 32655, tolerance: 0,
            commonErrors: [
              { value: 47345, feedback: q('Con lấy chữ số dưới trừ số 0 ở trên. 0 không trừ được 5 thì lấy 10 − 5 = 5, nhớ 1.', 'You took the top 0 from the bottom digit. 0 minus 5 does not work: take 10 − 5 = 5, carry 1.') },
              { value: 43765, feedback: q('Con lấy 10 trừ nhưng quên nhớ 1. Hàng chục: 4 thêm 1 bằng 5, rồi 10 − 5 = 5.', 'You took 10 but never carried 1. Tens: 4 plus 1 is 5, then 10 − 5 = 5.') },
              { value: 42655, feedback: q('Con quên lần nhớ cuối. Hàng chục nghìn: 2 thêm 1 bằng 3, rồi 6 − 3 = 3.', 'You forgot the last carry. Ten thousands: 2 plus 1 is 3, then 6 − 3 = 3.') }
            ],
            wrongFeedback: q('Bắt đầu ở hàng đơn vị. Gặp 0 ở trên thì lấy 10 trừ và nhớ 1.', 'Start at the ones. A 0 on top: take 10 minus, and carry 1.'),
            explain: q('60 000 − 27 345 = 32 655. Thử lại: 32 655 + 27 345 = 60 000.', '60 000 − 27 345 = 32 655. Check: 32 655 + 27 345 = 60 000.') },

          { id: 'p-sub-error', type: 'mcq', kind: 'find-error',
            prompt: q('Hà tính 40 200 − 15 860 = 35 660. Hà sai ở đâu?', 'Ha works out 40 200 − 15 860 = 35 660. What went wrong?'),
            options: [
              { text: q('Hà lấy 6 − 0 thay cho 10 − 6', 'Ha did 6 − 0 instead of 10 − 6'), correct: true, feedback: q('Đúng! Ở trên là 0 thì phải lấy 10 − 6 = 4, nhớ 1. Kết quả đúng là 24 340.', 'Yes! With 0 on top, take 10 − 6 = 4 and carry 1. The right answer is 24 340.') },
              { text: q('Hà đặt tính lệch hàng', 'Ha did not line up the places'), feedback: q('Hai số đều có năm chữ số nên thẳng cột rồi. Lỗi ở chỗ gặp số 0 ở trên.', 'Both numbers have five digits, so they line up. The mistake is with the 0 on top.') },
              { text: q('Hà lấy 10 trừ nhưng quên nhớ 1', 'Ha took 10 but forgot to carry 1'), feedback: q('Nếu chỉ quên nhớ thì hàng chục phải là 4. Con xem lại cách Hà tính hàng chục nhé.', 'If she only forgot to carry, the tens digit would be 4. Recheck how Ha subtracted the tens.') }
            ],
            variants: [
              { prompt: q('Tú tính 70 400 − 28 150 = 52 350. Tú sai ở đâu?', 'Tu works out 70 400 − 28 150 = 52 350. What went wrong?'),
                options: [
                  { text: q('Tú lấy 10 trừ nhưng quên nhớ 1', 'Tu took 10 but forgot to carry 1'), correct: true, feedback: q('Đúng! Sau 10 − 5 phải nhớ 1, nên hàng trăm là 4 − (1 + 1) = 2. Kết quả đúng là 42 250.', 'Yes! After 10 − 5, carry 1, so the hundreds are 4 − 2 = 2. The right answer is 42 250.') },
                  { text: q('Tú đặt tính lệch hàng', 'Tu did not line up the places'), feedback: q('Hai số đều có năm chữ số nên thẳng cột rồi. Lỗi ở chỗ số nhớ.', 'Both numbers have five digits, so they line up. The mistake is the carry.') },
                  { text: q('Tú lấy số lớn trừ số bé', 'Tu took the smaller digit from the bigger'), feedback: q('Nếu vậy thì hàng nghìn là 8 − 0 = 8. Tú viết 2, tức là có lấy 10 − 8 nhưng quên nhớ 1.', 'Then the thousands would be 8 − 0 = 8. Tu wrote 2, so Tu did take 10 − 8 but forgot to carry 1.') }
                ],
                explain: q('Mỗi lần lấy 10 trừ thì phải nhớ 1 cộng vào chữ số dưới của hàng bên trái.', 'Every time you take 10, carry 1 onto the next digit below.') }
            ],
            explain: q('Gặp chữ số 0 ở trên thì lấy 10 trừ, không đổi chỗ hai chữ số. Thử lại để biết mình đúng chưa.', 'A 0 on top: take 10 minus; never swap the digits. Check to be sure.') },

          /* skill 3 · tính nhẩm */
          { id: 'p-mental', type: 'mcq', kind: 'explain',
            prompt: q('Tính nhẩm: 54 000 − 9 000 = ?', 'Mental maths: 54 000 − 9 000 = ?'),
            options: [
              opt('45 000', 'Đúng! 54 nghìn − 9 nghìn = 45 nghìn.', 'Yes! 54 thousand − 9 thousand = 45 thousand.', true),
              opt('53 100', 'Con trừ 9 trăm. 9 000 là 9 nghìn, phải trừ ở hàng nghìn.', 'You took away 9 hundreds. 9 000 is 9 thousand: take it from the thousands.'),
              opt('63 000', 'Con làm phép cộng. Dấu − là bớt đi, số phải nhỏ lại.', 'You added. The − sign takes away, so the number gets smaller.')
            ],
            variants: [
              { prompt: q('Tính nhẩm: 38 000 + 6 000 = ?', 'Mental maths: 38 000 + 6 000 = ?'),
                options: [
                  opt('44 000', 'Đúng! 38 nghìn + 6 nghìn = 44 nghìn.', 'Yes! 38 thousand + 6 thousand = 44 thousand.', true),
                  opt('38 600', 'Con cộng 6 vào hàng trăm. 6 000 là 6 nghìn.', 'You added 6 to the hundreds. 6 000 is 6 thousand.'),
                  opt('32 000', 'Con làm phép trừ. Dấu + là thêm vào, số phải lớn lên.', 'You subtracted. The + sign adds, so the number gets bigger.')
                ],
                explain: q('Đếm theo nghìn: bỏ ba chữ số 0, tính với số nghìn, rồi viết lại ba chữ số 0.', 'Count in thousands: work with the thousands, then write the three zeros back.') }
            ],
            explain: q('Đếm theo nghìn: 54 nghìn bớt 9 nghìn còn 45 nghìn.', 'Count in thousands: 54 thousand take away 9 thousand is 45 thousand.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('47 386 + 25 748 = 73 134. Nếu số thứ hai là 25 758 thì tổng là bao nhiêu?', '47 386 + 25 748 = 73 134. What if the second number were 25 758?'),
            options: [
              opt('73 144', 'Đúng! 25 758 hơn 25 748 đúng 10, nên tổng cũng hơn 10.', 'Yes! 25 758 is 10 more than 25 748, so the sum is 10 more too.', true),
              opt('73 135', 'Số thứ hai tăng 10 chứ không phải 1. Chữ số đổi ở hàng chục.', 'The second number grew by 10, not 1. The digit changed in the tens.'),
              opt('74 134', 'Số thứ hai chỉ tăng 10, không phải 1 000. Con xem chữ số đổi ở hàng nào.', 'It grew by 10, not 1 000. Look at which place changed.')
            ],
            explain: q('Một số hạng thêm bao nhiêu thì tổng thêm bấy nhiêu, không cần tính lại từ đầu.', 'Add something to one addend and the sum grows by the same amount: no need to start again.') },

          /* skill 4 · chọn phép tính */
          { id: 'p-choose', type: 'mcq', kind: 'explain',
            prompt: q('Ngày thứ nhất xưởng làm 18 250 chai nước. Ngày thứ hai làm nhiều hơn ngày thứ nhất 2 750 chai. Ngày thứ hai làm bao nhiêu chai?', 'On day 1 a factory makes 18 250 bottles. On day 2 it makes 2 750 more than on day 1. How many on day 2?'),
            options: [
              opt(['21 000 chai', '21 000 bottles'], 'Đúng! Ngày thứ hai nhiều hơn: 18 250 + 2 750 = 21 000.', 'Yes! Day 2 has more: 18 250 + 2 750 = 21 000.', true),
              opt(['15 500 chai', '15 500 bottles'], 'Con làm phép trừ. Ngày thứ hai làm nhiều hơn nên số chai phải lớn hơn 18 250.', 'You subtracted. Day 2 makes more, so it must be more than 18 250.'),
              opt(['2 750 chai', '2 750 bottles'], '2 750 chỉ là phần nhiều hơn, chưa phải số chai ngày thứ hai.', '2 750 is only the extra, not day 2\'s total.')
            ],
            variants: [
              { prompt: q('Ngày thứ nhất xưởng làm 18 250 chai, nhiều hơn ngày thứ hai 2 750 chai. Ngày thứ hai làm bao nhiêu chai?', 'On day 1 a factory makes 18 250 bottles, 2 750 more than on day 2. How many on day 2?'),
                options: [
                  opt(['15 500 chai', '15 500 bottles'], 'Đúng! Ngày thứ nhất nhiều hơn, nên ngày thứ hai ít hơn: 18 250 − 2 750 = 15 500.', 'Yes! Day 1 has more, so day 2 has fewer: 18 250 − 2 750 = 15 500.', true),
                  opt(['21 000 chai', '21 000 bottles'], 'Con thấy chữ “nhiều hơn” nên cộng. Nhưng ngày thứ nhất mới là ngày nhiều hơn.', 'You saw “more” and added. But day 1 is the day with more.'),
                  opt(['2 750 chai', '2 750 bottles'], '2 750 chỉ là phần chênh lệch, chưa phải số chai ngày thứ hai.', '2 750 is only the difference, not day 2\'s total.')
                ],
                explain: q('Xem ai nhiều hơn ai. Hỏi số bé hơn thì làm phép trừ.', 'See who has more. Asking for the smaller number: subtract.') }
            ],
            explain: q('Vẽ hai đoạn: đoạn ngày thứ hai dài hơn thêm 2 750. Tìm đoạn dài thì làm phép cộng.', 'Draw two bars: day 2\'s bar is 2 750 longer. Finding the longer bar: add.') },

          { id: 'p-choose-sort', type: 'classify', kind: 'explain',
            prompt: q('Mỗi bài toán làm phép cộng hay phép trừ?', 'Does each problem need adding or subtracting?'),
            buckets: [ { id: 'add', label: q('Phép cộng', 'Add') }, { id: 'sub', label: q('Phép trừ', 'Subtract') } ],
            items: [
              { text: q('Có 12 000 quyển sách, mua thêm 3 000 quyển. Có tất cả bao nhiêu?', 'There are 12 000 books; 3 000 more are bought. How many in all?'), bucket: 'add', feedback: q('Mua thêm, hỏi tất cả: gộp hai phần, làm phép cộng.', 'More bought, asking for all: join the parts, add.') },
              { text: q('Có 12 000 quyển sách, cho đi 3 000 quyển. Còn lại bao nhiêu?', 'There are 12 000 books; 3 000 are given away. How many are left?'), bucket: 'sub', feedback: q('Cho đi, hỏi còn lại: bớt đi, làm phép trừ.', 'Given away, asking what is left: subtract.') },
              { text: q('Tổ A trồng 5 000 cây, tổ B trồng nhiều hơn tổ A 1 200 cây. Tổ B trồng bao nhiêu cây?', 'Team A plants 5 000 trees, team B plants 1 200 more than A. Team B?'), bucket: 'add', feedback: q('Tổ B nhiều hơn, hỏi tổ B: số lớn hơn, làm phép cộng.', 'Team B has more and we want team B: the bigger number, add.') },
              { text: q('Tổ A trồng 5 000 cây, tổ B trồng ít hơn tổ A 1 200 cây. Tổ B trồng bao nhiêu cây?', 'Team A plants 5 000 trees, team B plants 1 200 fewer. Team B?'), bucket: 'sub', feedback: q('Tổ B ít hơn: số bé hơn, làm phép trừ.', 'Team B has fewer: the smaller number, subtract.') },
              { text: q('Hai ngày bán 30 000 kg, ngày đầu bán 14 000 kg. Ngày sau bán bao nhiêu?', 'Two days sell 30 000 kg; day 1 sells 14 000 kg. Day 2?'), bucket: 'sub', feedback: q('Biết cả hai ngày và một ngày, tìm ngày kia: phép trừ.', 'Know both days and one day, find the other: subtract.') },
              { text: q('Tổ A trồng 5 000 cây, nhiều hơn tổ B 1 200 cây. Tổ B trồng bao nhiêu cây?', 'Team A plants 5 000 trees, 1 200 more than team B. Team B?'), bucket: 'sub', feedback: q('Có chữ “nhiều hơn” nhưng người nhiều hơn là tổ A. Tổ B ít hơn: phép trừ.', 'It says “more”, but team A is the one with more. Team B has fewer: subtract.') }
            ],
            explain: q('Tìm cả đoạn hay số lớn hơn thì cộng. Tìm một phần hay số bé hơn thì trừ.', 'Finding a whole or the bigger number: add. Finding a part or the smaller number: subtract.') }
        ]
      },

      apply: {
        intro: q('Ở sân vận động, kho hàng, nhà máy, số có năm chữ số được cộng, trừ hằng ngày.', 'At stadiums, stores and factories, five-digit numbers are added and subtracted every day.'),
        figure: { svg: figTickets,
          alt: q('Bảng điện sân vận động: số chỗ 50 000, đã bán 23 640 vé.', 'A stadium board: 50 000 seats, 23 640 tickets sold.'),
          caption: q('Bảng vé một trận đấu (số minh hoạ).', 'Ticket board for one match (made-up numbers).') },
        questions: [
          { id: 'a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 499\" role=\"img\" aria-label=\"Sơ đồ nối quy tắc đổi 10 thẻ 1 000 thành 1 thẻ 10 000 với phép cộng có nhớ\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Đổi thẻ hàng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Trading cards</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"22\">10 thẻ 1 000 = 1 thẻ 10 000</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Ten 1 000s = one 10 000</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Đủ 10 thì gom lên hàng trên</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">10 of one place trade up 1</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"242\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Cộng có nhớ đến 100 000</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Carrying within 100 000</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"22\">12 nghìn = ? chục nghìn</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"362\" font-size=\"22\">+ ? nghìn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"389\" font-size=\"19\">12 thousand = ? ten-thousand</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"412\" font-size=\"19\">+ ? thousand</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"444\" font-size=\"22\">Viết mấy, nhớ mấy?</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"467\" font-size=\"18\">Write what, carry what?</text></g></svg>", alt: {"vi":"Bài trước: 10 thẻ 1 000 đổi được 1 thẻ 10 000. Bài này: 12 nghìn gồm mấy chục nghìn và mấy nghìn? Viết mấy, nhớ mấy?","en":"Last lesson: ten 1 000 cards make one 10 000 card. This lesson: 12 thousand is how many ten-thousands and how many thousands? Write what, carry what?"} },
            prompt: q('Bài trước, 10 thẻ 1 000 đổi được 1 thẻ 10 000. Khi cộng, hàng nghìn được 12 thì sao?', 'Last lesson, ten 1 000 cards made one 10 000 card. When adding, what if the thousands make 12?'),
            options: [
              { text: q('Viết 2, nhớ 1 sang hàng chục nghìn', 'Write 2, carry 1 to the ten thousands'), correct: true, feedback: q('Đúng! 12 nghìn là 1 chục nghìn và 2 nghìn. Nhớ 1 chính là đổi 10 thẻ 1 000 lấy 1 thẻ 10 000.', 'Yes! 12 thousand is 1 ten thousand and 2 thousand. Carrying 1 is trading ten 1 000 cards for one 10 000 card.') },
              { text: q('Viết cả 12 vào hàng nghìn', 'Write all of 12 in the thousands'), feedback: q('Mỗi hàng chỉ ghi một chữ số, như mỗi phòng trong ngôi nhà ở bài trước.', 'Each place holds one digit, like each room of the house last lesson.') },
              { text: q('Viết 1, nhớ 2 sang hàng chục nghìn', 'Write 1, carry 2 to the ten thousands'), feedback: q('12 nghìn gồm 1 chục nghìn và 2 nghìn. Con viết phần nghìn, nhớ phần chục nghìn nhé.', '12 thousands is 1 ten-thousand and 2 thousands. Write the thousands and carry the ten-thousand.') }
            ],
            explain: q('Nhớ 1 sang hàng bên trái chính là đổi 10 của hàng này lấy 1 của hàng trên.', 'Carrying 1 to the left is trading 10 of one place for 1 of the next.') },

          { id: 'a-tickets', type: 'numeric', kind: 'real-world',
            prompt: q('Sân vận động có 50 000 chỗ, đã bán 23 640 vé. Còn bao nhiêu vé chưa bán?', 'A stadium has 50 000 seats and 23 640 tickets are sold. How many tickets are not sold yet?'),
            answer: 26360, tolerance: 0,
            unit: q('vé', 'tickets'),
            commonErrors: [
              { value: M.subReversed(50000, 23640), feedback: q('Con lấy chữ số dưới trừ số 0 ở trên. 0 không trừ được 4 thì lấy 10 − 4 = 6, nhớ 1.', 'You took the top 0 from the bottom digit. 0 minus 4 does not work: take 10 − 4 = 6, carry 1.') },
              { value: M.subNoCarry(50000, 23640), feedback: q('Con lấy 10 trừ nhưng quên nhớ 1 sang hàng bên trái.', 'You took 10 but never carried 1 to the left.') },
              { value: 73640, feedback: q('Con làm phép cộng. Bán đi rồi thì số vé còn lại phải ít hơn 50 000.', 'You added. Tickets sold are gone, so fewer than 50 000 are left.') }
            ],
            wrongFeedback: q('Tìm phần còn lại thì làm phép trừ 50 000 − 23 640. Gặp 0 ở trên thì lấy 10 trừ, nhớ 1.', 'Left over means subtract: 50 000 − 23 640. A 0 on top: take 10 minus, carry 1.'),
            explain: q('50 000 − 23 640 = 26 360 (vé). Thử lại: 26 360 + 23 640 = 50 000.', '50 000 − 23 640 = 26 360 tickets. Check: 26 360 + 23 640 = 50 000.') },

          { id: 'a-two-step', type: 'numeric', kind: 'real-world',
            prompt: q('Tuần 1 cửa hàng bán 23 500 kg gạo. Tuần 2 bán ít hơn tuần 1 là 4 800 kg. Cả hai tuần bán bao nhiêu ki-lô-gam gạo?', 'In week 1 a shop sells 23 500 kg of rice. Week 2 sells 4 800 kg less. How much rice in both weeks?'),
            answer: 42200, tolerance: 0,
            unit: q('kg', 'kg'),
            commonErrors: [
              { value: 18700, feedback: q('Đó mới là tuần 2. Đề hỏi cả hai tuần, phải cộng thêm tuần 1.', 'That is only week 2. The question asks for both weeks: add week 1.') },
              { value: 51800, feedback: q('Con tính tuần 2 nhiều hơn. Đề nói tuần 2 ít hơn, nên tuần 2 là 23 500 − 4 800.', 'You made week 2 bigger. Week 2 sells less: 23 500 − 4 800.') },
              { value: 28300, feedback: q('Con cộng 23 500 với 4 800. Phải tìm tuần 2 trước, rồi cộng hai tuần.', 'You added 23 500 and 4 800. Find week 2 first, then add both weeks.') }
            ],
            wrongFeedback: q('Bài toán hai bước: tìm tuần 2 trước, rồi cộng cả hai tuần.', 'Two steps: find week 2 first, then add both weeks.'),
            explain: q('Tuần 2: 23 500 − 4 800 = 18 700 (kg). Cả hai tuần: 23 500 + 18 700 = 42 200 (kg).', 'Week 2: 23 500 − 4 800 = 18 700 kg. Both weeks: 23 500 + 18 700 = 42 200 kg.') },

          { id: 'a-missing', type: 'numeric', kind: 'real-world',
            prompt: q('Kho có một số bao gạo. Nhập thêm 12 400 bao thì kho có 30 000 bao. Lúc đầu kho có bao nhiêu bao?', 'A store has some sacks of rice. After 12 400 more arrive it has 30 000. How many sacks were there at first?'),
            answer: 17600, tolerance: 0,
            unit: q('bao', 'sacks'),
            commonErrors: [
              { value: 42400, feedback: q('Con cộng 30 000 với 12 400. Nhưng 30 000 đã là số bao sau khi nhập thêm, nên phải trừ đi phần nhập thêm.', 'You added. 30 000 is already the total after the new sacks came, so take the new sacks away.') },
              { value: M.subReversed(30000, 12400), feedback: q('Con lấy chữ số dưới trừ số 0 ở trên. 0 không trừ được 4 thì lấy 10 − 4 = 6, nhớ 1.', 'You took the top 0 from the bottom digit. 0 minus 4 does not work: take 10 − 4 = 6, carry 1.') },
              { value: M.subNoCarry(30000, 12400), feedback: q('Con lấy 10 trừ nhưng quên nhớ 1 sang hàng bên trái.', 'You took 10 but never carried 1 to the left.') }
            ],
            wrongFeedback: q('Lúc đầu + 12 400 = 30 000. Muốn tìm số hạng chưa biết, lấy tổng trừ số hạng kia.', 'At first + 12 400 = 30 000. To find a missing addend, take the other addend from the total.'),
            explain: q('? + 12 400 = 30 000, nên lúc đầu có 30 000 − 12 400 = 17 600 (bao). Thử lại: 17 600 + 12 400 = 30 000.', '? + 12 400 = 30 000, so at first there were 30 000 − 12 400 = 17 600 sacks. Check: 17 600 + 12 400 = 30 000.') },

          { id: 'a-check', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ tính 52 380 − 17 640 = 34 740. Con thử lại thế nào?', 'Mum works out 52 380 − 17 640 = 34 740. How do you check it?'),
            options: [
              opt('34 740 + 17 640', 'Đúng! Hiệu cộng số trừ phải bằng số bị trừ: 34 740 + 17 640 = 52 380.', 'Yes! Difference plus the number taken away gives the start: 34 740 + 17 640 = 52 380.', true),
              opt('52 380 + 17 640', 'Cộng hai số này thì được một số lớn hơn, không cho biết phép trừ đúng hay sai.', 'Adding these gives a bigger number; it does not check the subtraction.'),
              opt('34 740 − 17 640', 'Phép trừ thì thử lại bằng phép cộng, không trừ thêm lần nữa.', 'Check a subtraction with an addition, not another subtraction.')
            ],
            explain: q('Thử lại phép trừ bằng cách lấy hiệu cộng số trừ, được số bị trừ là đúng.', 'To check a subtraction: difference + number taken away = starting number.') }
        ],
        mission: q('Con nhờ bố mẹ đọc hai số có năm chữ số (trên hoá đơn, công tơ điện). Con cộng hoặc trừ ra giấy, rồi thử lại.', 'Ask your parents to read you two five-digit numbers (from a bill or the electricity meter). Add or subtract them on paper, then check.')
      },

      review: {
        cards: [
          { id: 'carry', front: q('Cộng hàng đơn vị được 14 thì viết gì? Vì sao?', 'The ones add up to 14. What do you write? Why?'),
            back: q('Viết 4, nhớ 1 sang hàng chục. 14 là 1 chục và 4 đơn vị.', 'Write 4, carry 1 to the tens. 14 is 1 ten and 4 ones.'),
            figure: { svg: picAddOnes, alt: q('6 + 8 = 14, viết 4, nhớ 1.', '6 + 8 = 14, write 4, carry 1.') } },
          { id: 'zero-top', front: q('Trừ mà ở trên là 0, ở dưới là 5 thì làm thế nào?', 'Subtracting with 0 on top and 5 below: what do you do?'),
            back: q('Lấy 10 − 5 = 5, viết 5, rồi nhớ 1 cộng vào chữ số dưới của hàng bên trái.', 'Take 10 − 5 = 5, write 5, then add the carried 1 to the next digit below.'),
            figure: { svg: picSubOnes, alt: q('0 không trừ được 5, lấy 10 − 5 = 5, nhớ 1.', '0 is less than 5: 10 − 5 = 5, carry 1.') } },
          { id: 'no-swap', front: q('Vì sao không được lấy 5 − 0 khi gặp 0 − 5?', 'Why can you not do 5 − 0 when you meet 0 − 5?'),
            back: q('Vì đổi chỗ là làm phép trừ khác. Kết quả sẽ lớn hơn thật, thử lại sẽ thấy sai.', 'Swapping makes a different subtraction. The answer comes out too big, and checking shows it.') },
          { id: 'align', front: q('Đặt 52 345 + 4 120 thế nào cho đúng?', 'How do you line up 52 345 + 4 120?'),
            back: q('Thẳng hàng đơn vị: số 0 của 4 120 nằm dưới số 5. Tổng là 56 465.', 'Line up the ones: the 0 of 4 120 goes under the 5. The sum is 56 465.') },
          { id: 'check-sub', front: q('Thử lại phép trừ 50 000 − 18 735 = 31 265 thế nào?', 'How do you check 50 000 − 18 735 = 31 265?'),
            back: q('Cộng hiệu với số trừ, ta có 31 265 + 18 735 = 50 000, bằng số bị trừ là đúng.', 'Add the difference and the number taken away: 31 265 + 18 735 = 50 000. Right!') },
          { id: 'missing-addend', front: q('? + 14 200 = 35 000. Tìm dấu ? thế nào?', '? + 14 200 = 35 000. How do you find the question mark?'),
            back: q('Lấy tổng trừ số hạng đã biết: 35 000 − 14 200 = 20 800.', 'Take the known addend from the total: 35 000 − 14 200 = 20 800.'),
            figure: { svg: picBarMissing, alt: q('Cả đoạn 35 000, phần đã biết 14 200, phần còn lại có dấu hỏi.', 'The whole bar 35 000, the known part 14 200, the other part a question mark.') } },
          { id: 'pick-op', front: q('“Tổ A nhiều hơn tổ B 8 000 cây.” Tìm tổ B thì cộng hay trừ?', '“Team A has 8 000 more trees than team B.” To find team B, add or subtract?'),
            back: q('Trừ. Tổ A nhiều hơn nên tổ B ít hơn. Vẽ sơ đồ sẽ thấy đoạn tổ B ngắn hơn.', 'Subtract. Team A has more, so team B has fewer. A bar diagram shows team B is shorter.'),
            figure: { svg: picBarTricky, alt: q('Đoạn tổ B ngắn hơn đoạn tổ A 8 000.', 'Team B\'s bar is 8 000 shorter than team A\'s.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-ops-100000", {
 "figures": {
  "p-add": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"86\" y=\"24\" width=\"228\" height=\"172\" rx=\"14\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"272\" y=\"72\" text-anchor=\"end\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">29 458</text><text x=\"120\" y=\"114\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">+</text><text x=\"272\" y=\"114\" text-anchor=\"end\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">36 784</text><line x1=\"112\" y1=\"130\" x2=\"282\" y2=\"130\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Đặt tính cộng 29 458 + 36 784",
    "en": "Vertical addition 29 458 + 36 784"
   }
  },
  "p-sub-zero": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"86\" y=\"24\" width=\"228\" height=\"172\" rx=\"14\" fill=\"#fff\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"272\" y=\"72\" text-anchor=\"end\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">60 000</text><text x=\"120\" y=\"114\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">−</text><text x=\"272\" y=\"114\" text-anchor=\"end\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">27 345</text><line x1=\"112\" y1=\"130\" x2=\"282\" y2=\"130\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#2563eb\">?</text></svg>",
   "alt": {
    "vi": "Đặt tính trừ 60 000 − 27 345",
    "en": "Vertical subtraction 60 000 − 27 345"
   }
  },
  "p-sub-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"34\" y=\"24\" width=\"272\" height=\"172\" rx=\"14\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"256\" y=\"70\" text-anchor=\"end\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">40 200</text><text x=\"88\" y=\"112\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">−</text><text x=\"256\" y=\"112\" text-anchor=\"end\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">15 860</text><line x1=\"74\" y1=\"128\" x2=\"264\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"256\" y=\"170\" text-anchor=\"end\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">35 660 ?</text><circle cx=\"350\" cy=\"74\" r=\"22\" fill=\"#ea580c\"/><text x=\"350\" y=\"82\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bài trừ sai của Hà 40 200 − 15 860 = 35 660",
    "en": "Ha wrong subtraction 40 200 − 15 860 = 35 660"
   }
  },
  "p-mental": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"26\" y=\"36\" width=\"348\" height=\"72\" rx=\"14\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"200\" y=\"82\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#16a34a\">54 000 − 9 000 = ?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"152\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">54 nghìn − 9 nghìn</text><text class=\"en\" x=\"200\" y=\"173\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">54 thousand − 9 thousand</text></g></svg>",
   "alt": {
    "vi": "Thẻ nhẩm 54 000 − 9 000 = ?",
    "en": "Mental maths card 54 000 − 9 000 = ?"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"20\" y=\"34\" width=\"360\" height=\"62\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">47 386 + 25 748 = 73 134</text><rect x=\"20\" y=\"120\" width=\"360\" height=\"62\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"200\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">47 386 + 25 758 = ?</text></svg>",
   "alt": {
    "vi": "So sánh 47 386 + 25 748 = 73 134 và + 25 758 = ?",
    "en": "Comparing + 25 748 = 73 134 with + 25 758 = ?"
   }
  },
  "a-tickets": {
   "svg": "<svg viewBox=\"0 0 400 232\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"232\" rx=\"16\" fill=\"#f8fafc\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"30\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Sân vận động: 50 000 chỗ</text><text class=\"en\" x=\"200\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Stadium: 50 000 seats</text></g><rect x=\"22\" y=\"64\" width=\"194\" height=\"84\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"119\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Đã bán</text><text class=\"en\" x=\"119\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Sold</text></g><text x=\"119\" y=\"140\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">23 640</text><rect x=\"222\" y=\"64\" width=\"156\" height=\"84\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Còn lại</text><text class=\"en\" x=\"300\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Left</text></g><text x=\"300\" y=\"140\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đã bán 23 640 vé · Còn ? vé</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Sold 23 640 tickets · Left: ?</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ thanh 50 000 chỗ: đã bán 23 640 và còn ?",
    "en": "Bar model 50 000 seats: sold 23 640 and ? left"
   }
  }
 },
 "prompts": {
  "p-sub-error": "Nhìn bài trừ 40 200 − 15 860 = 35 660 của Hà. Hà sai ở đâu?"
 },
 "optionPics": {
  "p-mental": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"160\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">45 000</text></svg>",
    "alt": {
     "vi": "Thẻ số 45 000",
     "en": "Card 45 000"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"160\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">53 100</text></svg>",
    "alt": {
     "vi": "Thẻ số 53 100",
     "en": "Card 53 100"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"160\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">63 000</text></svg>",
    "alt": {
     "vi": "Thẻ số 63 000",
     "en": "Card 63 000"
    }
   }
  ]
 },
 "cards": {
  "no-swap": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"18\" y=\"34\" width=\"174\" height=\"152\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"105\" y=\"86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">0 − 5 → 5</text><circle cx=\"105\" cy=\"140\" r=\"20\" fill=\"#dc2626\"/><line x1=\"97\" y1=\"132\" x2=\"113\" y2=\"148\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"113\" y1=\"132\" x2=\"97\" y2=\"148\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"208\" y=\"34\" width=\"174\" height=\"152\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"295\" y=\"86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">10 − 5 = 5</text><circle cx=\"295\" cy=\"140\" r=\"20\" fill=\"#16a34a\"/><polyline points=\"286,140 293,147.6 304.6,133\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
   "alt": {
    "vi": "Không đổi 0 − 5 thành 5 − 0; phải mượn 10 − 5 = 5",
    "en": "Never swap 0 − 5 to 5 − 0; borrow 10 − 5 = 5"
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Xưởng có 70 000 m vải, đã may hết 24 650 m. Bình trừ ra còn 54 650 m. Vì sao con biết Bình tính sai?",
   "en": "A mill has 70 000 m of cloth and uses 24 650 m. Binh gets 54 650 m left. How do you know Binh is wrong?"
  },
  "points": [
   {
    "vi": "Thử lại bằng phép cộng: 54 650 + 24 650 = 79 300 > 70 000.",
    "en": "Check by adding: 54 650 + 24 650 = 79 300, which exceeds 70 000."
   },
   {
    "vi": "Bình lấy chữ số dưới trừ số 0 ở trên thay vì lấy 10 trừ rồi nhớ 1 (đúng là 45 350 m).",
    "en": "Binh subtracted upside down across zeros instead of taking 10 and carrying 1 (the true answer is 45 350 m)."
   }
  ],
  "model": {
   "vi": "Con thử cộng 54 650 + 24 650 = 79 300, lớn hơn 70 000 m lúc đầu. Bình đã trừ ngược khi gặp số 0 nên sai; đúng là 45 350 m.",
   "en": "Adding back gives 54 650 + 24 650 = 79 300, more than 70 000 m. Binh subtracted upside down across zeros; the right answer is 45 350 m."
  },
  "explain": {
   "vi": "Khi trừ từ số tròn chục nghìn, không bao giờ đổi chỗ chữ số dưới trừ trên; hãy luôn thử lại bằng phép cộng.",
   "en": "When subtracting from round ten-thousands, never swap digits; always check your answer with addition."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"24\" y=\"34\" width=\"150\" height=\"64\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"99\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">70 000 m</text><line x1=\"182\" y1=\"66\" x2=\"216\" y2=\"66\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"224,66 216,69.6 216,62.4\" fill=\"#ea580c\"/><rect x=\"232\" y=\"34\" width=\"144\" height=\"64\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"304\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">− 24 650</text><rect x=\"48\" y=\"120\" width=\"250\" height=\"74\" rx=\"12\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"173\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Bình: 54 650 ?</text><text class=\"en\" x=\"173\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Binh: 54 650 ?</text></g><circle cx=\"342\" cy=\"156\" r=\"22\" fill=\"#ea580c\"/><text x=\"342\" y=\"164\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Xưởng 70 000 m vải may hết 24 650 m và bảng Bình ghi còn 54 650 m?",
    "en": "Mill 70 000 m cloth minus 24 650 m with Binh claiming 54 650 m?"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
