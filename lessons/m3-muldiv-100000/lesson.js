/* [Opus] m3-muldiv-100000 - Nhân, chia trong phạm vi 100 000 (Toán 3 KNTT, Chủ đề 14, Bài 70–72). Original text and figures.
 * Every written calculation in the pictures is drawn by the widget model (M.columnSvg / M.divSvg), so digits, carries, quotient
 * digits and remainders are computed, not typed; every bar diagram is M.barSvg (equal parts drawn equal).
 * Pictures counted by tests: <text class="carry">, <text class="dg-res">, <text class="dg-q">, <text class="dg-rem">,
 * number cards <g class="ncard" data-value>, bars <rect class="bar" data-role data-value>.
 * Practice is ordered by skill (IXL style): nhân có nhớ · chia, thương có chữ số 0 · chia có dư · tính nhẩm · chọn phép tính.
 * Some mcq carry `variants`: after a wrong answer and the "why was it wrong?" gate, the retry is a fresh problem of the same skill. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var M = KL.widgets['m3-muldiv-100000/muldiv-lab'].model, P = M.PLACES, fmt = M.fmt;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', PURPLE = '#7e22ce';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function num(x, y, s, size, fill, anchor) {   // numbers and signs: the same in both languages, one line
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(s) + '</text>';
  }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function ann(l1, l2, fill, x, y, size) {
    x = x || 325; y = y || 92; size = size || 30;
    return num(x, y, l1, size, fill || INK) + (l2 ? num(x, y + 44, l2, size, fill || INK) : '');
  }
  function opt(s, fbVi, fbEn, correct) { var o = { text: Array.isArray(s) ? q(s[0], s[1]) : q(s, s), feedback: q(fbVi, fbEn) }; if (correct) o.correct = true; return o; }
  var COL = { cx: 128, cell: 40, size: 30 };
  function mul(a, d, o) { return M.columnSvg(a, d, Object.assign({}, COL, o || {})); }
  function divCard(a, d, o, right) { return card(M.divSvg(a, d, Object.assign({ x: 16, y: 10, cell: 34, size: 30 }, o)) + (right || ''), M.divHeight(a, d, { size: 30 }) + 20); }

  /* ---------- hook: Lan forgot the 0 in the quotient ---------- */
  var figHook = card(T(52, 44, 'Lan', 'Lan', { size: 24, weight: 800, fill: '#be185d' }) + M.divSvg(12408, 4, { x: 110, y: 14, cell: 34, size: 30, wrongQ: 312, rows: 2 }), 130);

  /* ---------- chain 1: multiplying, 21 427 × 3 ---------- */
  var picMulMeaning = card(num(200, 52, '21 427', 32, INK) + num(200, 94, '21 427', 32, INK) + num(200, 136, '21 427', 32, INK) +
    num(126, 94, '+', 32, MUTED) + num(126, 136, '+', 32, MUTED) + '<path d="M118,152 H282" stroke="' + INK + '" stroke-width="3"/>' + num(200, 194, '= 21 427 × 3', 32, PURPLE), 214);
  var picMulOnes = card(mul(21427, 3, { y: 12, upto: 1, hi: 0 }) + ann('3 × 7', '= 21', P[0].ink) + T(325, 176, 'nhớ 2', 'carry 2', { size: 24, weight: 800, fill: RED }), 210);
  var picMulTens = card(mul(21427, 3, { y: 12, upto: 2, hi: 1 }) + ann('3 × 2 = 6', '6 + 2 = 8', P[1].ink, 322, 92, 26), 210);
  var picMulDone = card(mul(21427, 3, { y: 12 }) + ann('= 64 281', null, PURPLE, 320, 110), 210);

  /* check: Lan multiplied without carrying */
  var figMulError = card(T(46, 40, 'Lan', 'Lan', { size: 24, weight: 800, fill: '#be185d' }) + mul(16238, 4, { cx: 222, y: 12, wrong: M.mulNoCarry(16238, 4) }), 210);

  /* ---------- chain 2: dividing from the left, 36 248 : 4 (a 0 in the quotient) ---------- */
  var picDiv1 = divCard(36248, 4, { upto: 1, hi: 0 }, ann('36 : 4', '= 9', PURPLE, 336, 120));
  var picDiv2 = divCard(36248, 4, { upto: 2, hi: 1 }, ann('2 : 4', '= 0', RED, 336, 120));
  var picDiv3 = divCard(36248, 4, { upto: 3, hi: 2 }, ann('24 : 4', '= 6', PURPLE, 336, 120));
  var picDivDone = divCard(36248, 4, {}, ann('8 : 4', '= 2', PURPLE, 336, 110) + num(336, 196, '9 062', 30, GREEN));

  /* ---------- chain 3: a remainder, 17 435 : 4 = 4 358 (dư 3) ---------- */
  var picRem = divCard(17435, 4, {}, num(336, 196, '3 < 4', 30, RED));
  var picRemCheck = card(mul(4358, 4, { cx: 120, y: 12 }) + ann('+ 3', '= 17 435', GREEN, 322, 92, 26) + tick(304, 160), 214);

  /* ---------- chain 4: mental maths with round thousands (plain number cards, counted: <g class="ncard">) ---------- */
  function ncard(x, y, label, value, fill, ink, w) {
    w = w || 70;
    return '<g class="ncard" data-value="' + value + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="32" rx="6" fill="' + fill + '" stroke="' + ink + '" stroke-width="2.5"/>' + num(x + w / 2, y + 23, label, 18, INK) + '</g>';
  }
  var picMentalMul = card((function () {
    var s = '';
    for (var g = 0; g < 4; g++) {
      var gx = 10 + g * 96;
      s += '<rect x="' + gx + '" y="8" width="88" height="96" rx="12" fill="#fff" stroke="#be123c" stroke-width="2" stroke-dasharray="6 5"/>';
      s += ncard(gx + 5, 18, '10 000', 10000, '#fda4af', '#be123c', 78) + ncard(gx + 5, 62, '10 000', 10000, '#fda4af', '#be123c', 78);
    }
    return s + num(200, 148, '20 000 × 4 = 80 000', 30, INK) + T(200, 186, '2 chục nghìn × 4 = 8 chục nghìn', '2 ten thousands × 4 = 8 ten thousands', { size: 22, weight: 800, fill: '#be123c' });
  })(), 214);
  var picMentalDiv = card((function () {
    var s = '<path d="M2,52 q0,-12 12,-12 H190 l10,-12 l10,12 H386 q12,0 12,12" fill="none" stroke="' + INK + '" stroke-width="3"/>' + num(200, 22, '30 000', 22, INK);
    for (var i = 0; i < 6; i++) s += '<rect class="bar" data-role="part" data-value="5000" x="' + (2 + i * 66) + '" y="60" width="66" height="40" rx="4" fill="' + (i === 0 ? '#fde68a' : '#bfdbfe') + '" stroke="' + (i === 0 ? '#b45309' : '#1d4ed8') + '" stroke-width="3"/>' +
      num(2 + i * 66 + 33, 86, '5 000', 18, INK);
    return s + num(200, 148, '30 000 : 6 = 5 000', 30, INK) + T(200, 186, '30 nghìn : 6 = 5 nghìn', '30 thousand ÷ 6 = 5 thousand', { size: 22, weight: 800, fill: '#6d28d9' });
  })(), 214);

  /* ---------- chain 5: choosing × or : from a bar diagram ---------- */
  function barCard(id, o) { return card(M.barSvg(M.story(id), o), 220); }
  var picBarTimes = barCard('times'), picBarShare = barCard('share'), picBarGroups = barCard('groups'), picBarGap = barCard('gap');
  /* c-story: its own numbers, so it does not repeat the widget's "reduce" problem (24 000 : 4) */
  var STORY_REDUCE = { id: 'reduce', kind: 'reduce', a: 27000, b: 3, unit: { vi: 'l', en: 'l' }, rows: [{ vi: 'Bể to', en: 'Big' }, { vi: 'Bể nhỏ', en: 'Small' }] };
  var picBarReduce = card(M.barSvg(STORY_REDUCE), 220);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, h, inner, title, stroke) {
      return '<rect x="' + x + '" y="' + y + '" width="368" height="' + h + '" rx="20" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 184, y + h - 38, title[0], title[1], { size: 24, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 400 1168" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1168" fill="#f8fafc"/>';
    s += '<circle cx="200" cy="64" r="52" fill="#fde68a" stroke="#b45309" stroke-width="4"/>' + num(200, 73, '100 000', 24, '#b45309');
    s += cell(16, 132, 244, M.columnSvg(21427, 3, { cx: 200, y: 142, cell: 36, size: 26 }), ['Nhân từ phải, nhớ', 'Multiply from the right'], P[4].ink);
    s += cell(16, 392, 248, M.divSvg(36248, 4, { x: 84, y: 400, cell: 26, size: 22 }), ['Chia từ trái, giữ số 0', 'Divide from the left, keep 0s'], P[3].ink);
    s += cell(16, 656, 240, num(200, 728, '17 435 : 4', 34, INK) + T(200, 774, '= 4 358 (dư 3)', '= 4 358 r 3', { size: 30, weight: 800, fill: PURPLE }), ['Số dư bé hơn số chia', 'Remainder < divisor'], RED);
    s += cell(16, 912, 240, num(200, 984, '4 358 × 4 + 3', 32, INK) + num(200, 1034, '= 17 435', 32, GREEN) + tick(294, 1008), ['Thử lại bằng phép nhân', 'Check with ×'], GREEN);
    return s + '</svg>';
  })();

  /* apply: an egg farm board (plain drawing) */
  var figEggs = card('<rect x="20" y="14" width="360" height="150" rx="14" fill="#0f172a" stroke="#334155" stroke-width="4"/><line x1="200" y1="30" x2="200" y2="148" stroke="#334155" stroke-width="3"/>' +
    T(110, 56, 'Số trứng', 'Eggs', { size: 22, weight: 800, fill: '#e2e8f0' }) + num(110, 130, '10 250', 34, '#fde047') +
    T(290, 56, 'Mỗi vỉ', 'Per tray', { size: 22, weight: 800, fill: '#e2e8f0' }) + num(290, 130, '6', 34, '#86efac') +
    '<rect x="150" y="164" width="100" height="40" rx="4" fill="#334155"/>', 210);

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 6, CC BY 4.0; words and pictures our own) ---------- */
  /* why, after chain 1: 21 427 × 3 split by all five places (counted: <g class="part" data-value>) */
  var SPLIT = [[20000, 14, 44], [1000, 141, 44], [400, 268, 44], [20, 77, 116], [7, 205, 116]];
  var picSplitPlaces = card(num(200, 32, '21 427 × 3', 24, INK) + SPLIT.map(function (p) {
    return '<g class="part" data-value="' + p[0] * 3 + '"><rect x="' + p[1] + '" y="' + p[2] + '" width="118" height="62" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>' +
      num(p[1] + 59, p[2] + 25, fmt(p[0]) + ' × 3', 18, INK) + num(p[1] + 59, p[2] + 51, '= ' + fmt(p[0] * 3), 18, PURPLE) + '</g>';
  }).join('') + num(200, 208, '= ' + fmt(21427 * 3), 26, GREEN), 222);
  /* why check after c-mul: one line of digits at a fixed pitch so the changed thousands digit can be ringed */
  function digitLine(y, s, ring, fill) {
    var size = 26, w = function (ch) { return ch === ' ' ? 10 : 19; }, total = 0, x, out = '', i;
    for (i = 0; i < s.length; i++) total += w(s[i]);
    x = 200 - total / 2;
    for (i = 0; i < s.length; i++) {
      var cx = x + w(s[i]) / 2;
      if (i === ring) out += '<rect class="ring" x="' + (cx - 12) + '" y="' + (y - 27) + '" width="24" height="34" rx="7" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/>';
      if (s[i] !== ' ') out += num(cx, y, s[i], size, fill || INK);
      x += w(s[i]);
    }
    return out;
  }
  var picWhatifDigit = card(digitLine(64, '21 427 × 3 = 64 281', 1) +
    KL.svg.arrow(200, 88, 200, 122, MUTED, 4) +
    digitLine(160, '22 427 × 3 = ?', 1) +
    T(200, 204, 'Tăng thêm ?', 'More by ?', { size: 22, weight: 800, fill: '#ea580c' }), 236);

  KL.registerLesson({
    id: 'm3-muldiv-100000',
    version: 7,
    minutes: 25,
    summary: q('12 408 : 4 = ? Lan ra 312. Cùng đặt tính nhân, chia số có năm chữ số và không bỏ quên số 0.', '12 408 ÷ 4 = ? Lan gets 312. Let\'s multiply and divide five-digit numbers in columns and keep every 0.'),

    terms: [
      { vi: 'thừa số, tích', en: 'factor, product' },
      { vi: 'số bị chia, số chia, thương', en: 'dividend, divisor, quotient' },
      { vi: 'số dư', en: 'remainder', note: q('luôn bé hơn số chia', 'always less than the divisor') },
      { vi: 'nhớ', en: 'carry', note: q('nhân xong rồi mới cộng số nhớ', 'multiply first, then add the carry') },
      { vi: 'hạ', en: 'bring down', note: q('đưa chữ số tiếp theo xuống cạnh số dư', 'move the next digit down next to the remainder') },
      { vi: 'thử lại', en: 'check (with the opposite operation)' },
      { vi: 'gấp lên, giảm đi một số lần', en: 'times as many, times fewer' },
      { vi: 'sơ đồ đoạn thẳng', en: 'bar diagram' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cô giáo làm mẫu nhân số có năm chữ số, có nhớ', en: 'A teacher multiplies a five-digit number, with carrying' },
        url: 'https://www.youtube.com/watch?v=4alhRmjz4UM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Chia số có năm chữ số: chữ số 0 ở thương và số dư', en: 'Dividing a five-digit number: zeros in the answer and remainders' },
        url: 'https://www.youtube.com/watch?v=Smqjxj26LDc' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Chữa bài nhân số có năm chữ số', en: 'Worked exercises on five-digit multiplication' },
        url: 'https://www.youtube.com/watch?v=_M84tQxmD2E' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Nhân số nhiều chữ số với số có một chữ số (tiếng Anh)', 'Multiplying by a one-digit number with regrouping'),
        url: search('multiply 5 digit by 1 digit with regrouping for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chia dài, thương có chữ số 0 (tiếng Anh)', 'Long division with a zero in the quotient'),
        url: search('long division zero in the quotient for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Trang trại có 12 408 quả trứng, xếp đều vào 4 khay lớn. Lan đặt tính chia và ra 312 quả mỗi khay.', 'A farm has 12 408 eggs and puts them equally into 4 big trays. Lan works it out and gets 312 eggs a tray.'),
        figure: { svg: figHook, alt: q('Lan đặt tính 12 408 : 4 và viết thương 312.', 'Lan writes 12 408 ÷ 4 and gets 312.') },
        prompt: q('Mỗi khay có bao nhiêu quả trứng?', 'How many eggs are in each tray?'),
        options: [
          { text: q('312 quả', '312 eggs') },
          { text: q('3 102 quả', '3 102 eggs') },
          { text: q('3 120 quả', '3 120 eggs') }
        ],
        answer: 1,
        reveal: q('Mỗi khay có 3 102 quả. Hạ 0 xuống, 0 bé hơn 4 nên phải viết 0 vào thương. Lan bỏ quên số 0 đó.\nThử lại: 3 102 × 4 = 12 408. Còn 312 × 4 chỉ là 1 248.', 'Each tray has 3 102 eggs. Bringing down the 0 gives 0, less than 4, so a 0 goes in the answer. Lan left it out.\nCheck: 3 102 × 4 = 12 408, but 312 × 4 is only 1 248.')
      },

      explore: {
        intro: q('Có hai chế độ. **Đặt tính**: máy làm từng bước, hoặc con tự làm và máy chỉ chỗ sai. **Chọn phép tính**: nhìn sơ đồ rồi chọn nhân hay chia.', 'There are two views. **Columns**: the machine works step by step, or you do it and it shows your mistakes. **Pick the operation**: look at the diagram, then choose × or ÷.'),
        widget: 'm3-muldiv-100000/muldiv-lab',
        tasks: [
          { id: 'mul', auto: true, text: q('Chọn 21 427 × 3, bấm “Bước tiếp” đến hết. Hàng nào phải nhớ?', 'Choose 21 427 × 3 and press “Next step” to the end. Which places carry?') },
          { id: 'div-zero', auto: true, text: q('Chọn 36 248 : 4. Vì sao thương có chữ số 0?', 'Choose 36 248 ÷ 4. Why is there a 0 in the answer?') },
          { id: 'rem', auto: true, text: q('Chọn 17 435 : 4. Số dư là mấy, có bé hơn số chia không?', 'Choose 17 435 ÷ 4. What is the remainder? Is it less than the divisor?') },
          { id: 'self', auto: true, text: q('Chọn “Con tự làm” và tự viết từng chữ số. Viết sai thì máy nói con sai ở đâu.', 'Choose “You do it” and write each digit yourself. A wrong digit tells you what went wrong.') },
          { id: 'story', auto: true, text: q('Ở chế độ “Chọn phép tính”, chọn đúng phép tính cho 3 bài toán.', 'In “Pick the operation”, choose the right operation for 3 problems.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Nhân: 21 427 × 3', 'Multiplying: 21 427 × 3'), items: [
            { svg: picMulMeaning, alt: q('21 427 + 21 427 + 21 427 = 21 427 × 3.', '21 427 + 21 427 + 21 427 = 21 427 × 3.'),
              text: q('21 427 × 3 là 21 427 lấy 3 lần.', '21 427 × 3 means 21 427 taken 3 times.') },
            { svg: picMulOnes, alt: q('Hàng đơn vị: 3 × 7 = 21, viết 1, nhớ 2 màu đỏ trên hàng chục.', 'Ones: 3 × 7 = 21, write 1, a red carried 2 above the tens.'),
              text: q('Từ phải sang: 3 × 7 = 21, viết 1, nhớ 2.', 'From the right: 3 × 7 = 21, write 1, carry 2.') },
            { svg: picMulTens, alt: q('Hàng chục: 3 × 2 = 6, thêm 2 bằng 8, viết 8.', 'Tens: 3 × 2 = 6, plus 2 is 8, write 8.'),
              text: q('Nhân trước được 3 × 2 = 6, rồi thêm 2 nhớ là 8.', 'Multiply first: 3 × 2 = 6, then add the carried 2: 8.') },
            { svg: picMulDone, alt: q('Phép nhân xong: 21 427 × 3 = 64 281.', 'The finished multiplication: 21 427 × 3 = 64 281.'),
              text: q('Làm tiếp như vậy, được 64 281.', 'Keep going the same way: 64 281.') }
          ] },
          { type: 'figure', id: 'm3-md100k-fig-split-places', svg: picSplitPlaces,
            alt: q('Sơ đồ tách 21 427 nhân 3 theo năm hàng: 20 000 nhân 3 bằng 60 000, 1 000 nhân 3 bằng 3 000, 400 nhân 3 bằng 1 200, 20 nhân 3 bằng 60 và 7 nhân 3 bằng 21, cộng lại bằng 64 281.',
              'Diagram splitting 21 427 times 3 by all five places: 20 000 times 3, 1 000 times 3, 400 times 3, 20 times 3, and 7 times 3, adding to 64 281.'),
            caption: q('Tách 21 427 theo từng hàng, nhân với 3 rồi cộng lại.', 'Split 21 427 by place, multiply each by 3, then add them up.') },
          { type: 'check', question: { id: 'c-mul', type: 'mcq',
            prompt: q('13 052 × 6 = ?', '13 052 × 6 = ?'),
            options: [
              opt('78 312', 'Đúng! 2 × 6 = 12 nhớ 1; 5 × 6 = 30 thêm 1 là 31 nhớ 3; 0 × 6 = 0 thêm 3 là 3; 3 × 6 = 18 nhớ 1; 1 × 6 = 6 thêm 1 là 7.', 'Yes! 2 × 6 = 12, carry 1; 5 × 6 = 30 plus 1 is 31, carry 3; 0 × 6 = 0 plus 3 is 3; 3 × 6 = 18, carry 1; 1 × 6 = 6 plus 1 is 7.', true),
              opt('68 002', 'Con không nhớ lần nào. 2 × 6 = 12 thì viết 2 và nhớ 1 sang hàng chục.', 'You never carried. 2 × 6 = 12: write 2 and carry 1 to the tens.'),
              opt('78 302', 'Con quên cộng 1 đã nhớ vào hàng chục: 5 × 6 = 30, thêm 1 là 31, viết 1.', 'You forgot the carried 1 in the tens: 5 × 6 = 30, plus 1 is 31, write 1.')
            ],
            explain: q('Nhân từng hàng từ phải sang trái. Nhân xong mới cộng số nhớ, rồi viết chữ số hàng đơn vị.', 'Multiply each place from the right. Multiply first, then add the carry, then write the ones digit.') } },
          { type: 'check', question: { id: 'm3-md100k-check-whatif-digit', type: 'mcq', kind: 'what-if',
            prompt: q('Biết 21 427 × 3 = 64 281. Nếu đổi thành 22 427 × 3, tích tăng mấy?', '21 427 × 3 = 64 281. If we change it to 22 427 × 3, how much more is the product?'),
            figure: { svg: picWhatifDigit, alt: q('Phép nhân 21 427 nhân 3 bằng 64 281 ở trên và 22 427 nhân 3 bằng dấu hỏi ở dưới, khoanh chữ số hàng nghìn đổi từ 1 sang 2.', '21 427 times 3 equals 64 281 above 22 427 times 3 equals ?, with the thousands digit circled from 1 to 2.') },
            options: [
              opt(['Tăng 3 000', '3 000 more'], 'Đúng rồi. Thừa số tăng thêm 1 000, nhân với 3 nên tích tăng thêm 1 000 × 3 = 3 000.', 'Right. The factor increases by 1 000, multiplied by 3, so the product increases by 3 000.', true),
              opt(['Tăng 1 000', '1 000 more'], 'Chưa đúng. Thừa số tăng 1 000 và được lấy 3 lần, con hãy nhân thêm 3 nhé.', 'Not quite. The factor increases by 1 000 and is taken 3 times, so multiply by 3.'),
              opt(['Tăng 3', '3 more'], 'Chưa đúng. Chữ số 1 đổi thành 2 ở hàng nghìn, tức tăng 1 000 chứ không phải tăng 1.', 'Not yet. The digit 1 changed to 2 in the thousands place, which adds 1 000, not 1.')
            ],
            explain: q('Đổi 1 nghìn thành 2 nghìn là tăng 1 000. Lấy 3 lần thì tích tăng 1 000 × 3 = 3 000 (thành 67 281).', 'Changing 1 thousand to 2 thousand adds 1 000. Taken 3 times, the product grows by 3 000 (to 67 281).') } },
          { type: 'callout', kind: 'myth', text: q('**“Có nhớ 2 thì cộng 2 vào chữ số rồi mới nhân.”** Sai. Phải nhân trước: 3 × 2 = 6, rồi mới thêm 2 là 8.', '**“With a carried 2, add it to the digit, then multiply.”** No. Multiply first: 3 × 2 = 6, then add 2: 8.') },
          { type: 'chain', title: q('Chia: 36 248 : 4', 'Dividing: 36 248 ÷ 4'), items: [
            { svg: picDiv1, alt: q('Phép chia 36 248 : 4. Khoanh 36. 36 : 4 = 9, viết 9 vào thương.', '36 248 ÷ 4 written out. 36 is ringed. 36 ÷ 4 = 9, write 9 in the answer.'),
              text: q('Chia từ trái: 3 bé hơn 4, lấy 36 : 4 = 9.', 'Divide from the left: 3 is less than 4, so 36 ÷ 4 = 9.') },
            { svg: picDiv2, alt: q('Hạ 2, được 02. 2 : 4 được 0, viết 0 vào thương.', 'Bring down 2 to make 02. 2 ÷ 4 is 0, write 0 in the answer.'),
              text: q('Hạ 2. 2 bé hơn 4 nên viết **0** vào thương.', 'Bring down 2. 2 is less than 4, so write **0** in the answer.') },
            { svg: picDiv3, alt: q('Hạ 4, được 24. 24 : 4 = 6.', 'Bring down 4 to make 24. 24 ÷ 4 = 6.'),
              text: q('Hạ 4, được 24. 24 : 4 = 6.', 'Bring down 4: 24. 24 ÷ 4 = 6.') },
            { svg: picDivDone, alt: q('Hạ 8, 8 : 4 = 2. Thương là 9 062, số dư 0.', 'Bring down 8, 8 ÷ 4 = 2. The answer is 9 062, remainder 0.'),
              text: q('Hạ 8, 8 : 4 = 2. Thương là 9 062.', 'Bring down 8: 8 ÷ 4 = 2. The answer is 9 062.') }
          ] },
          { type: 'check', question: { id: 'c-zero', type: 'mcq',
            prompt: q('45 210 : 5 = ?', '45 210 ÷ 5 = ?'),
            options: [
              opt('9 042', 'Đúng! 45 : 5 = 9. Hạ 2, 2 bé hơn 5 nên viết 0. Hạ 1 được 21, 21 : 5 = 4 dư 1. Hạ 0 được 10, 10 : 5 = 2.', 'Yes! 45 ÷ 5 = 9. Bring down 2: less than 5, write 0. 21 ÷ 5 = 4 r 1. 10 ÷ 5 = 2.', true),
              opt('942', 'Con quên số 0. Hạ 2 mà 2 bé hơn 5 thì vẫn phải viết 0 vào thương.', 'You forgot the 0. When 2 is less than 5, you still write 0 in the answer.'),
              opt('9 420', 'Số 0 đặt sai chỗ. Thử lại: 9 420 × 5 = 47 100, không phải 45 210.', 'The 0 is in the wrong place. Check: 9 420 × 5 = 47 100, not 45 210.')
            ],
            explain: q('Mỗi lần hạ một chữ số là viết một chữ số vào thương, kể cả số 0.', 'Every digit you bring down puts one digit in the answer, even a 0.') } },
          { type: 'chain', title: q('Chia có dư: 17 435 : 4', 'Dividing with a remainder: 17 435 ÷ 4'), items: [
            { svg: picRem, alt: q('17 435 : 4 = 4 358, số dư 3 màu đỏ. 3 bé hơn 4.', '17 435 ÷ 4 = 4 358, the remainder 3 in red. 3 is less than 4.'),
              text: q('17 435 : 4 = 4 358, dư 3. Số dư 3 < 4.', '17 435 ÷ 4 = 4 358, remainder 3, and 3 < 4.') },
            { svg: picRemCheck, alt: q('Thử lại: 4 358 × 4 = 17 432, cộng 3 bằng 17 435.', 'Check: 4 358 × 4 = 17 432, plus 3 is 17 435.'),
              text: q('Thử lại: 4 358 × 4 + 3 = 17 435.', 'Check: 4 358 × 4 + 3 = 17 435.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“25 619 : 6 = 4 268 (dư 11).”** Còn 11 thì chia tiếp được, vì 11 lớn hơn 6. Số dư luôn bé hơn số chia.', '**“25 619 ÷ 6 = 4 268 remainder 11.”** With 11 left you can divide again, because 11 is more than 6. The remainder is always less than the divisor.') },
          { type: 'chain', title: q('Tính nhẩm số tròn nghìn', 'Mental maths with round thousands'), items: [
            { svg: picMentalMul, alt: q('4 nhóm, mỗi nhóm 2 thẻ 10 000. 20 000 × 4 = 80 000.', '4 groups of two 10 000 cards. 20 000 × 4 = 80 000.'),
              text: q('2 chục nghìn × 4 = 8 chục nghìn, viết 80 000.', '2 ten thousands × 4 = 8 ten thousands: 80 000.') },
            { svg: picMentalDiv, alt: q('Đoạn 30 000 chia thành 6 phần bằng nhau, mỗi phần 5 000.', 'A 30 000 bar in 6 equal parts of 5 000 each.'),
              text: q('30 nghìn : 6 = 5 nghìn, viết 5 000.', '30 thousand ÷ 6 = 5 thousand: 5 000.') }
          ] },
          { type: 'check', question: { id: 'c-mental', type: 'mcq',
            prompt: q('Tính nhẩm: 60 000 : 3 = ?', 'Mental maths: 60 000 ÷ 3 = ?'),
            options: [
              opt('20 000', 'Đúng! 6 chục nghìn : 3 = 2 chục nghìn.', 'Yes! 6 ten thousands ÷ 3 = 2 ten thousands.', true),
              opt('2 000', 'Con viết thiếu một chữ số 0. 6 chục nghìn chia 3 vẫn phải là số chục nghìn.', 'You missed a zero. Dividing 6 ten-thousands by 3 still gives ten-thousands.'),
              opt('59 997', 'Con trừ đi 3 rồi. Đề bài yêu cầu chia 6 chục nghìn cho 3, con tính lại nhé.', 'You subtracted 3. The question asks to divide 6 ten-thousands by 3, so try again.')
            ],
            explain: q('Đếm theo chục nghìn: 6 chục nghìn chia 3 được 2 chục nghìn.', 'Count in ten thousands: 6 ten thousands ÷ 3 = 2 ten thousands.') } },
          { type: 'chain', title: q('Chọn phép tính', 'Picking the operation'), items: [
            { svg: picBarTimes, alt: q('4 đoạn bằng nhau, mỗi đoạn 16 250. Ngoặc đỏ trên cả 4 đoạn, có dấu hỏi.', '4 equal bars of 16 250 each. A red brace over all 4 with a question mark.'),
              text: q('Nhiều phần bằng nhau, tìm cả đoạn: phép nhân.', 'Several equal parts, find the whole: multiply.') },
            { svg: picBarShare, alt: q('Cả đoạn 24 800 chia thành 4 phần bằng nhau, một phần có dấu hỏi.', 'The whole bar 24 800 in 4 equal parts; one part has a question mark.'),
              text: q('Chia đều cả đoạn, tìm một phần: phép chia.', 'Share the whole equally, find one part: divide.') },
            { svg: picBarGroups, alt: q('Cả đoạn 18 450, mỗi phần 5. Hỏi có mấy phần.', 'The whole bar 18 450, each part 5. How many parts?'),
              text: q('Biết mỗi phần, hỏi có mấy phần: phép chia.', 'Know each part, how many parts: divide.') },
            { svg: picBarGap, alt: q('Tháng 1 một đoạn 12 000. Tháng 2 dài gấp 3 lần, có dấu hỏi.', 'January is one bar of 12 000. February is 3 times as long, with a question mark.'),
              text: q('Gấp lên 3 lần: phép nhân.', '3 times as many: multiply.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Thấy chữ ‘mỗi’ là làm phép nhân.”** Sai. “24 800 quyển sách chia đều cho 4 thư viện, mỗi thư viện bao nhiêu?” phải làm phép chia.', '**“‘Each’ always means multiply.”** No. “24 800 books shared among 4 libraries: how many each?” needs a division.') },
          { type: 'check', question: { id: 'c-story', type: 'mcq',
            figure: { svg: picBarReduce, alt: q('Bể to là 3 đoạn bằng nhau, tổng 27 000. Bể nhỏ là một đoạn, có dấu hỏi.', 'The big tank is 3 equal bars, 27 000 in all. The small tank is one bar, with a question mark.') },
            prompt: q('Bể to chứa 27 000 l. Số lít bể nhỏ bằng bể to giảm đi 3 lần. Bể nhỏ chứa bao nhiêu?', 'The big tank holds 27 000 l. The small tank holds that amount made 3 times smaller. How much does it hold?'),
            options: [
              opt('9 000 l', 'Đúng! Giảm đi 3 lần là chia cho 3: 27 000 : 3 = 9 000.', 'Yes! 3 times smaller means ÷ 3: 27 000 ÷ 3 = 9 000.', true),
              opt('81 000 l', 'Con nhân 3, tức là gấp lên 3 lần. “Giảm đi 3 lần” thì chia cho 3.', 'You multiplied by 3, which is 3 times as many. “3 times smaller” means ÷ 3.'),
              opt('26 997 l', 'Con bớt đi 3. “Giảm đi 3 lần” là chia cho 3, không phải trừ đi 3.', 'You took 3 away. “3 times smaller” means ÷ 3, not minus 3.')
            ],
            explain: q('Gấp lên một số lần thì nhân, giảm đi một số lần thì chia.', '“Times as many” means multiply; “times smaller” means divide.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ quanh 100 000. Bốn ô: 21 427 × 3 = 64 281 nhân từ phải; 36 248 : 4 = 9 062 chia từ trái, giữ số 0; 17 435 : 4 = 4 358 dư 3, số dư bé hơn số chia; thử lại 4 358 × 4 + 3 = 17 435.', 'A map around 100 000. Four boxes: 21 427 × 3 = 64 281 from the right; 36 248 ÷ 4 = 9 062 from the left, keeping the 0; 17 435 ÷ 4 = 4 358 r 3, remainder less than divisor; check 4 358 × 4 + 3 = 17 435.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-ops-100000', note: q('Ở bài cộng, trừ đến 100 000, con đã đặt tính số có năm chữ số và nhớ sang trái. Phép nhân cũng nhớ như thế.', 'In adding and subtracting to 100 000 you wrote five-digit numbers in columns and carried to the left. Multiplying carries the same way.') },
          { lesson: 'm3-ops-10000', note: q('Ở bài nhân, chia đến 10 000, con đã nhân 1 427 × 3 và chia 2 416 : 4. Số có năm chữ số chỉ thêm một cột.', 'Up to 10 000 you already did 1 427 × 3 and 2 416 ÷ 4. Five-digit numbers just add one more column.') },
          { lesson: 'm3-mul-div', note: q('Bảng nhân, bảng chia là nền của mọi bước nhân, chia ở bài này.', 'The times tables are the base of every multiply and divide step here.') }
        ],
        keyPoints: [
          { svg: picMulOnes, alt: q('3 × 7 = 21, viết 1, nhớ 2.', '3 × 7 = 21, write 1, carry 2.'), text: q('Nhân từ phải, nhân xong mới cộng nhớ.', 'From the right; multiply, then add the carry.') },
          { svg: picDiv2, alt: q('Hạ 2, 2 bé hơn 4, viết 0 vào thương.', 'Bring down 2, less than 4, write 0 in the answer.'), text: q('Chia từ trái, không quên số 0.', 'Divide from the left, keep the 0s.') },
          { svg: picRem, alt: q('17 435 : 4 = 4 358 dư 3.', '17 435 ÷ 4 = 4 358 r 3.'), text: q('Số dư bé hơn số chia.', 'Remainder is less than the divisor.') },
          { svg: picRemCheck, alt: q('Thử lại 4 358 × 4 + 3 = 17 435.', 'Check 4 358 × 4 + 3 = 17 435.'), text: q('Thử lại bằng phép nhân.', 'Check with a multiplication.') },
          { svg: picBarShare, alt: q('Chia đều cả đoạn thành 4 phần.', 'A whole shared into 4 equal parts.'), text: q('Tìm cả thì nhân, một phần thì chia.', 'Whole: multiply. One part: divide.') }
        ]
      },

      practice: {
        questions: [
          /* skill 1 · nhân có nhớ */
          { id: 'p-mul', type: 'numeric', kind: 'compute',
            prompt: q('Đặt tính rồi tính: 24 507 × 3 = ?', 'Write it in columns: 24 507 × 3 = ?'),
            answer: 73521, tolerance: 0,
            commonErrors: [
              { value: M.mulNoCarry(24507, 3), feedback: q('Con không nhớ lần nào. 7 × 3 = 21 thì viết 1, nhớ 2 sang hàng chục.', 'You never carried. 7 × 3 = 21: write 1, carry 2 to the tens.') },
              { value: 73501, feedback: q('Con quên cộng 2 đã nhớ vào hàng chục: 0 × 3 = 0, thêm 2 là 2.', 'You forgot the carried 2 in the tens: 0 × 3 = 0, plus 2 is 2.') }
            ],
            wrongFeedback: q('Nhân từ hàng đơn vị. Nhân xong mới cộng số nhớ.', 'Start at the ones. Multiply, then add the carry.'),
            explain: q('24 507 × 3 = 73 521. Thử lại: 73 521 : 3 = 24 507.', '24 507 × 3 = 73 521. Check: 73 521 ÷ 3 = 24 507.') },

          { id: 'p-mul-error', type: 'mcq', kind: 'find-error',
            figure: { svg: figMulError, alt: q('Lan tính 16 238 × 4 ra 44 822.', 'Lan works out 16 238 × 4 and gets 44 822.') },
            prompt: q('Lan tính 16 238 × 4 = 44 822. Lan sai ở đâu?', 'Lan works out 16 238 × 4 = 44 822. What went wrong?'),
            options: [
              { text: q('Lan quên nhớ sang hàng trái', 'Lan never carried to the left'), correct: true, feedback: q('Đúng! 8 × 4 = 32 thì viết 2, nhớ 3. Lan bỏ mất mọi số nhớ. Tích đúng là 64 952.', 'Yes! 8 × 4 = 32: write 2, carry 3. Lan dropped every carry. The right product is 64 952.') },
              { text: q('Lan nhân từ trái sang phải', 'Lan multiplied from left to right'), feedback: q('Hướng nhân không làm sai chữ số. Con hãy kiểm tra lại các bước nhân có nhớ của Lan.', 'The direction does not change the digits. Check how Lan handled carrying in each column.') },
              { text: q('Lan nhân nhầm số 4 thành 3', 'Lan multiplied by 3, not 4'), feedback: q('Hàng đơn vị 8 × 4 = 32, viết 2 đúng. Con xem Lan sót gì ở bước sau.', 'In the ones, 8 × 4 = 32, so writing 2 is right. Check what Lan missed next.') }
            ],
            explain: q('Tích mỗi hàng được 10 trở lên thì viết chữ số hàng đơn vị và nhớ số chục sang trái.', 'When a place makes 10 or more, write the ones digit and carry the tens to the left.') },

          /* skill 2 · chia, thương có chữ số 0 */
          { id: 'p-div-zero', type: 'numeric', kind: 'compute',
            prompt: q('Đặt tính rồi tính: 35 140 : 7 = ?', 'Write it in columns: 35 140 ÷ 7 = ?'),
            answer: 5020, tolerance: 0,
            commonErrors: [
              { value: 52, feedback: q('Con bỏ cả hai số 0 của thương. Hạ 1 mà 1 bé hơn 7 thì viết 0; hạ 0 được 0 cũng viết 0.', 'You dropped both 0s. 1 is less than 7: write 0; 0 ÷ 7 is 0: write 0 too.') },
              { value: 502, feedback: q('Con quên số 0 cuối. Hạ 0 xuống, 0 : 7 = 0, vẫn phải viết 0.', 'You forgot the last 0. Bring down 0: 0 ÷ 7 = 0, and that 0 goes in the answer.') },
              { value: 520, feedback: q('Con quên số 0 ở giữa. Hạ 1, 1 bé hơn 7 nên viết 0.', 'You forgot the 0 in the middle. Bring down 1: less than 7, write 0.') }
            ],
            wrongFeedback: q('Chia từ trái. Mỗi lần hạ một chữ số là viết một chữ số vào thương.', 'Divide from the left. Every digit brought down puts one digit in the answer.'),
            explain: q('35 140 : 7 = 5 020. Thử lại: 5 020 × 7 = 35 140.', '35 140 ÷ 7 = 5 020. Check: 5 020 × 7 = 35 140.') },

          { id: 'p-div-error', type: 'mcq', kind: 'find-error',
            prompt: q('Hà tính 42 168 : 6 = 728. Hà sai ở đâu?', 'Ha works out 42 168 ÷ 6 = 728. What went wrong?'),
            options: [
              opt(['Hà quên viết 0 vào thương', 'Ha left a 0 out of the answer'], 'Đúng! Hạ 1, 1 bé hơn 6 nên phải viết 0. Thương đúng là 7 028.', 'Yes! Bring down 1: less than 6, so write 0. The right answer is 7 028.', true),
              opt(['Hà nhân nhầm khi thử lại', 'Ha made a mistake in the check'], 'Thử lại 728 × 6 = 4 368, sai thật. Con xem lại lượt chia thứ hai nhé.', 'Checking gives 728 × 6 = 4 368, far from 42 168, so the quotient is wrong. Recheck step two.'),
              opt(['Hà chia từ phải sang trái', 'Ha divided from right to left'], 'Các chữ số 7, 2, 8 đúng thứ tự. Con xem Hà viết đủ chữ số thương chưa.', 'The digits 7, 2, 8 are in the right order. Check whether Ha wrote enough quotient digits.')
            ],
            variants: [
              { prompt: q('Tú tính 27 045 : 9 = 35. Tú sai ở đâu?', 'Tu works out 27 045 ÷ 9 = 35. What went wrong?'),
                options: [
                  opt(['Tú quên viết 0 vào thương', 'Tu left 0s out of the answer'], 'Đúng! Hạ 0 và hạ 4 đều bé hơn 9 nên mỗi lần viết 0. Thương đúng là 3 005.', 'Yes! Bringing down 0 and then 4 both give less than 9, so write 0 each time. The right answer is 3 005.', true),
                  opt(['Tú nhân nhầm khi thử lại', 'Tu made a mistake in the check'], 'Thử lại 35 × 9 = 315, khác xa 27 045, nên thương sai thật. Lỗi là thiếu các số 0.', 'Checking gives 35 × 9 = 315, far from 27 045. The 0s are missing.'),
                  opt(['Tú chia từ phải sang trái', 'Tu divided from right to left'], 'Các chữ số 3, 5 đúng thứ tự. Chỉ thiếu hai số 0 ở giữa.', 'The digits 3, 5 are in order. Two 0s in the middle are missing.')
                ],
                explain: q('Mỗi lần hạ mà chưa chia được thì viết 0 vào thương.', 'Each time a bring-down is too small to divide, write 0 in the answer.') }
            ],
            explain: q('Thương có bao nhiêu lần hạ thì có thêm bấy nhiêu chữ số. Thử lại để biết mình có quên số 0 không.', 'The answer gets one digit for each bring-down. Check to see if a 0 is missing.') },

          /* skill 3 · chia có dư */
          { id: 'p-rem', type: 'mcq', kind: 'explain',
            prompt: q('23 459 : 4 = ?', '23 459 ÷ 4 = ?'),
            options: [
              opt(['5 864 (dư 3)', '5 864 r 3'], 'Đúng! 5 864 × 4 = 23 456, còn dư 3, và 3 < 4.', 'Yes! 5 864 × 4 = 23 456, 3 left over, and 3 < 4.', true),
              opt(['5 863 (dư 7)', '5 863 r 7'], 'Số dư 7 lớn hơn số chia 4 nên còn chia tiếp được. Số dư phải bé hơn 4.', 'A remainder of 7 is more than 4, so you can still divide. It must be less than 4.'),
              opt('5 864', 'Con quên phần dư rồi. 5 864 × 4 chưa bằng 23 459, con tìm xem còn thừa mấy nhé.', 'You forgot the remainder. 5 864 × 4 is less than 23 459, so find how much is left.')
            ],
            variants: [
              { prompt: q('31 207 : 5 = ?', '31 207 ÷ 5 = ?'),
                options: [
                  opt(['6 241 (dư 2)', '6 241 r 2'], 'Đúng! 6 241 × 5 = 31 205, còn dư 2, và 2 < 5.', 'Yes! 6 241 × 5 = 31 205, 2 left over, and 2 < 5.', true),
                  opt(['6 240 (dư 7)', '6 240 r 7'], 'Số dư 7 lớn hơn số chia 5 nên còn chia tiếp được.', 'A remainder of 7 is more than 5, so you can still divide.'),
                  opt('6 241', 'Con quên số dư. 6 241 × 5 = 31 205, còn thừa 2.', 'You forgot the remainder. 6 241 × 5 = 31 205, so 2 is left.')
                ],
                explain: q('Thương nhân số chia cộng số dư phải bằng số bị chia, và số dư bé hơn số chia.', 'Answer × divisor + remainder gives the number back, and the remainder is less than the divisor.') }
            ],
            explain: q('Thương nhân số chia cộng số dư phải bằng số bị chia, và số dư luôn bé hơn số chia.', 'Quotient × divisor + remainder must equal the dividend, and the remainder is always less than the divisor.') },

          /* skill 4 · tính nhẩm */
          { id: 'p-mental', type: 'mcq', kind: 'explain',
            prompt: q('Tính nhẩm: 90 000 : 3 = ?', 'Mental maths: 90 000 ÷ 3 = ?'),
            options: [
              opt('30 000', 'Đúng! 9 chục nghìn : 3 = 3 chục nghìn.', 'Yes! 9 ten thousands ÷ 3 = 3 ten thousands.', true),
              opt('3 000', 'Con viết thiếu một chữ số 0. 9 chục nghìn chia 3 vẫn là chục nghìn.', 'One 0 is missing. 9 ten thousands ÷ 3 is still ten thousands.'),
              opt('45 000', 'Con chia cho 2. Đề bài chia cho 3: 9 : 3 = 3.', 'You divided by 2. It says ÷ 3: 9 ÷ 3 = 3.')
            ],
            variants: [
              { prompt: q('Tính nhẩm: 15 000 × 4 = ?', 'Mental maths: 15 000 × 4 = ?'),
                options: [
                  opt('60 000', 'Đúng! 15 nghìn × 4 = 60 nghìn.', 'Yes! 15 thousand × 4 = 60 thousand.', true),
                  opt('19 000', 'Con cộng thêm 4 nghìn. Dấu × là lấy 15 nghìn 4 lần.', 'You added 4 thousand. × means 15 thousand taken 4 times.'),
                  opt('40 000', 'Con quên nhớ: 5 × 4 = 20, viết 0 nhớ 2; 1 × 4 thêm 2 là 6.', 'You forgot the carry: 5 × 4 = 20, write 0 carry 2; 1 × 4 plus 2 is 6.')
                ],
                explain: q('Tính với số nghìn, rồi viết lại ba chữ số 0.', 'Work with the thousands, then write the three zeros back.') }
            ],
            explain: q('Đếm theo chục nghìn: 9 chục nghìn chia 3 được 3 chục nghìn.', 'Count in ten thousands: 9 ten thousands ÷ 3 = 3 ten thousands.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('21 427 × 3 = 64 281. Nếu nhân với 4 thì 21 427 × 4 bằng bao nhiêu?', '21 427 × 3 = 64 281. What if you multiply by 4: 21 427 × 4?'),
            options: [
              opt('85 708', 'Đúng! Nhân 4 là thêm một lần 21 427 nữa: 64 281 + 21 427 = 85 708.', 'Yes! × 4 is one more 21 427: 64 281 + 21 427 = 85 708.', true),
              opt('64 282', 'Thừa số tăng 1 thì tích tăng thêm cả 21 427, không phải tăng 1.', 'The factor grew by 1, so the product grows by a whole 21 427, not by 1.'),
              opt('64 285', 'Con cộng thêm 4. Nhân 4 là lấy 21 427 bốn lần.', 'You added 4. × 4 means 21 427 taken four times.')
            ],
            explain: q('21 427 × 4 = 21 427 × 3 + 21 427. Thêm một lần thì cộng thêm một số 21 427.', '21 427 × 4 = 21 427 × 3 + 21 427: one more time adds one more 21 427.') },

          /* skill 5 · chọn phép tính */
          { id: 'p-choose-sort', type: 'classify', kind: 'explain',
            prompt: q('Mỗi bài toán làm phép nhân hay phép chia?', 'Does each problem need × or ÷?'),
            buckets: [ { id: 'mul', label: q('Phép nhân', 'Multiply') }, { id: 'div', label: q('Phép chia', 'Divide') } ],
            items: [
              { text: q('Mỗi hộp có 12 500 đồng xu. Có 4 hộp. Có tất cả bao nhiêu đồng xu?', 'Each box holds 12 500 coins. There are 4 boxes. How many coins in all?'), bucket: 'mul', feedback: q('4 phần bằng nhau, tìm cả: phép nhân.', '4 equal parts, find the whole: multiply.') },
              { text: q('Có 12 500 đồng xu chia đều vào 4 hộp. Mỗi hộp có bao nhiêu đồng xu?', '12 500 coins go equally into 4 boxes. How many in each box?'), bucket: 'div', feedback: q('Chia đều, tìm một phần: phép chia.', 'Share equally, find one part: divide.') },
              { text: q('Có 12 500 đồng xu, mỗi túi 5 đồng xu. Có bao nhiêu túi?', '12 500 coins, 5 in each bag. How many bags?'), bucket: 'div', feedback: q('Biết mỗi phần, hỏi số phần: phép chia.', 'Know each part, how many parts: divide.') },
              { text: q('Tổ A trồng 15 000 cây. Tổ B trồng gấp 2 lần tổ A. Tổ B trồng bao nhiêu cây?', 'Team A plants 15 000 trees. Team B plants 2 times as many. How many does team B plant?'), bucket: 'mul', feedback: q('Gấp lên 2 lần: phép nhân.', '2 times as many: multiply.') },
              { text: q('Tổ A trồng 15 000 cây. Tổ B trồng bằng tổ A giảm đi 5 lần. Tổ B trồng bao nhiêu cây?', 'Team A plants 15 000 trees. Team B plants A\'s number made 5 times smaller. How many does B plant?'), bucket: 'div', feedback: q('Giảm đi 5 lần: phép chia.', '5 times smaller: divide.') },
              { text: q('Mỗi ngày làm 8 500 cái bánh. Hỏi 6 ngày làm bao nhiêu cái bánh?', '8 500 cakes a day. How many cakes in 6 days?'), bucket: 'mul', feedback: q('6 ngày như nhau, tìm cả: phép nhân.', '6 equal days, find the whole: multiply.') }
            ],
            explain: q('Tìm cả của nhiều phần bằng nhau, hay gấp lên: nhân. Tìm một phần, số phần, hay giảm đi: chia.', 'Whole of equal parts or “times as many”: multiply. One part, how many parts or “times smaller”: divide.') }
        ]
      },

      apply: {
        intro: q('Trang trại, nhà máy, kho hàng hằng ngày nhân, chia số có năm chữ số.', 'Farms, factories and stores multiply and divide five-digit numbers every day.'),
        figure: { svg: figEggs,
          alt: q('Bảng của trang trại: 10 250 quả trứng, mỗi vỉ 6 quả.', 'A farm board: 10 250 eggs, 6 per tray.'),
          caption: q('Bảng xếp trứng (số minh hoạ).', 'An egg packing board (made-up numbers).') },
        questions: [
          { id: 'a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 512\" role=\"img\" aria-label=\"Sơ đồ nối cách nhân số có 4 chữ số với nhân số có 5 chữ số cho số có 1 chữ số\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"222\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Nhân 4 chữ số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: 4-digit × 1-digit</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"107\" font-size=\"24\">1 427 × 3</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"141\" font-size=\"22\">Tính từ phải sang trái</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"164\" font-size=\"18\">Work from right to left</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"195\" font-size=\"22\">Bắt đầu từ hàng đơn vị</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"218\" font-size=\"18\">Start at the ones place</text></g><path d=\"M200,242 L200,270 M193,261 L200,270 L207,261\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"276\" width=\"372\" height=\"222\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"310\" font-size=\"22\">Nhân 5 chữ số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"333\" font-size=\"18\">5-digit × 1-digit</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"369\" font-size=\"24\">21 316 × 4</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"403\" font-size=\"22\">Giữ đúng thứ tự ấy</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"426\" font-size=\"18\">Keep the same order</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"457\" font-size=\"22\">Thêm 1 lượt ở hàng chục nghìn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"480\" font-size=\"18\">One extra step at ten-thousands</text></g></svg>", alt: {"vi":"Nhân số có năm chữ số dùng cùng thứ tự từ phải sang trái như bài bốn chữ số, chỉ thêm hàng chục nghìn.","en":"Multiplying a 5-digit number follows the same right-to-left order, adding one step for ten-thousands."} },
            prompt: q('Đặt tính 21 316 × 4. Lượt nhân đầu tiên, con viết chữ số nào vào tích?', 'Set out 21 316 × 4. In the first step, which digit do you write in the answer?'),
            options: [
              opt(['4 (nhớ 2)', '4 (carry 2)'], 'Đúng! Bắt đầu ở hàng đơn vị: 6 × 4 = 24, viết 4 nhớ 2.', 'Yes! Start at the ones: 6 × 4 = 24, write 4, carry 2.', true),
              opt(['8', '8'], '8 là 2 × 4 ở hàng chục nghìn. Nhân phải bắt đầu từ hàng đơn vị, bên phải.', '8 is 2 × 4 in the ten thousands. Multiplying starts at the ones, on the right.'),
              opt(['2 (nhớ 4)', '2 (carry 4)'], '24 gồm 2 chục và 4 đơn vị. Con viết chữ số hàng đơn vị, nhớ số chục nhé.', '24 has 2 tens and 4 ones. Write the ones digit and carry the tens.')
            ],
            explain: q('Nhân từ phải sang trái, chia từ trái sang phải, như bài đến 10 000.', 'Multiply from right to left, divide from left to right, just as up to 10 000.') },

          { id: 'a-eggs', type: 'numeric', kind: 'real-world',
            prompt: q('Trang trại có 10 250 quả trứng, xếp vào các vỉ, mỗi vỉ 6 quả. Xếp được nhiều nhất bao nhiêu vỉ đầy?', 'A farm has 10 250 eggs, packed 6 to a tray. At most how many full trays?'),
            answer: 1708, tolerance: 0,
            unit: q('vỉ', 'trays'),
            commonErrors: [
              { value: M.divNoZero(10250, 6), feedback: q('Con quên số 0 ở thương. Hạ 5 được 5, 5 bé hơn 6 nên viết 0.', 'You forgot the 0. Bring down 5: less than 6, so write 0.') },
              { value: 1709, feedback: q('Còn dư 2 quả không đủ một vỉ. Câu hỏi đếm vỉ đầy nên là 1 708.', '2 eggs are left, not enough for a tray. Count only full trays: 1 708.') },
              { value: 61500, feedback: q('Con làm phép nhân. Xếp mỗi vỉ 6 quả là chia cho 6.', 'You multiplied. Packing 6 to a tray means dividing by 6.') }
            ],
            wrongFeedback: q('Chia 10 250 cho 6. Thương là số vỉ đầy, số dư là số trứng còn lại.', 'Divide 10 250 by 6. The answer is the full trays; the remainder is the eggs left.'),
            explain: q('10 250 : 6 = 1 708 (dư 2). Xếp được 1 708 vỉ đầy, còn thừa 2 quả.', '10 250 ÷ 6 = 1 708 r 2: 1 708 full trays and 2 eggs left.') },

          { id: 'a-two-step', type: 'numeric', kind: 'real-world',
            prompt: q('Có 3 xe, mỗi xe chở 12 500 kg gạo. Đã dỡ xuống 8 000 kg. Trên xe còn bao nhiêu ki-lô-gam gạo?', '3 lorries each carry 12 500 kg of rice. 8 000 kg are unloaded. How much rice is still on the lorries?'),
            answer: 29500, tolerance: 0,
            unit: q('kg', 'kg'),
            commonErrors: [
              { value: 37500, feedback: q('Đó mới là số gạo lúc đầu. Đã dỡ xuống 8 000 kg nên phải trừ đi.', 'That is only the rice at first. 8 000 kg were unloaded, so subtract.') },
              { value: 4500, feedback: q('Con lấy một xe trừ 8 000. Có 3 xe nên tính cả ba xe trước: 12 500 × 3.', 'You used only one lorry. There are 3: work out 12 500 × 3 first.') },
              { value: 13500, feedback: q('Con trừ 8 000 ở mỗi xe rồi mới nhân. Chỉ dỡ 8 000 kg tất cả, nên tính cả ba xe trước rồi mới trừ.', 'You took 8 000 off each lorry, then multiplied. Only 8 000 kg were unloaded in all: find all three lorries first, then subtract.') }
            ],
            wrongFeedback: q('Bài toán hai bước: tìm số gạo cả ba xe trước, rồi trừ phần đã dỡ.', 'Two steps: find the rice on all three lorries, then subtract what was unloaded.'),
            explain: q('Cả ba xe: 12 500 × 3 = 37 500 (kg). Còn lại: 37 500 − 8 000 = 29 500 (kg).', 'All three: 12 500 × 3 = 37 500 kg. Left: 37 500 − 8 000 = 29 500 kg.') },

          { id: 'a-check', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ tính 29 843 : 7 = 4 263 (dư 2). Con thử lại thế nào?', 'Mum works out 29 843 ÷ 7 = 4 263 r 2. How do you check it?'),
            options: [
              opt(['4 263 × 7 + 2', '4 263 × 7 + 2'], 'Đúng! Thương nhân số chia rồi cộng số dư: 4 263 × 7 + 2 = 29 843.', 'Yes! Answer × divisor + remainder: 4 263 × 7 + 2 = 29 843.', true),
              opt(['4 263 × 7', '4 263 × 7'], 'Còn thiếu số dư. 4 263 × 7 = 29 841, con cần cộng thêm phần dư nữa.', 'The remainder is missing. 4 263 × 7 = 29 841, so you need to add the remainder too.'),
              opt(['4 263 + 7 + 2', '4 263 + 7 + 2'], 'Phép chia thử lại bằng phép nhân, không phải phép cộng.', 'Check a division with a multiplication, not an addition.')
            ],
            explain: q('Thử lại phép chia có dư: thương × số chia + số dư = số bị chia.', 'To check a division with a remainder: answer × divisor + remainder = the number.') }
        ],
        mission: q('Con chọn một số có năm chữ số trên hoá đơn hay công tơ điện. Nhân với 3, rồi chia kết quả cho 3 để thử lại.', 'Pick a five-digit number from a bill or the electricity meter. Multiply it by 3, then divide the answer by 3 to check.')
      },

      review: {
        cards: [
          { id: 'mul-carry', front: q('Nhân 3 × 7 = 21 ở hàng đơn vị thì viết gì?', 'In the ones, 3 × 7 = 21. What do you write?'),
            back: q('Viết 1, nhớ 2 sang hàng chục. Ở hàng chục nhân xong mới cộng 2.', 'Write 1, carry 2 to the tens. In the tens, multiply first, then add 2.'),
            figure: { svg: picMulOnes, alt: q('3 × 7 = 21, viết 1, nhớ 2.', '3 × 7 = 21, write 1, carry 2.') } },
          { id: 'carry-after', front: q('Có nhớ 2, hàng chục là 3 × 2. Viết mấy? Vì sao?', 'Carrying 2, the tens are 3 × 2. What do you write? Why?'),
            back: q('Viết 8 vì nhân trước được 6, rồi mới thêm 2. Không cộng 2 vào chữ số trước.', 'Write 8: multiply first to get 6, then add 2. Never add the carry first.') },
          { id: 'zero-quotient', front: q('Hạ một chữ số mà vẫn bé hơn số chia thì làm gì?', 'You bring down a digit and it is still less than the divisor. What then?'),
            back: q('Viết 0 vào thương, rồi hạ chữ số tiếp theo.', 'Write 0 in the answer, then bring down the next digit.'),
            figure: { svg: picDiv2, alt: q('Hạ 2, 2 bé hơn 4, viết 0.', 'Bring down 2, less than 4, write 0.') } },
          { id: 'remainder', front: q('Vì sao 25 619 : 6 không thể dư 11?', 'Why can 25 619 ÷ 6 not have a remainder of 11?'),
            back: q('Vì 11 lớn hơn 6, còn chia tiếp được. Số dư luôn bé hơn số chia.', 'Because 11 is more than 6, you can still divide. The remainder is always less than the divisor.') },
          { id: 'check-div', front: q('Thử lại 17 435 : 4 = 4 358 (dư 3) thế nào?', 'How do you check 17 435 ÷ 4 = 4 358 r 3?'),
            back: q('4 358 × 4 + 3 = 17 435, bằng số bị chia là đúng.', '4 358 × 4 + 3 = 17 435, the starting number. Right!'),
            figure: { svg: picRemCheck, alt: q('4 358 × 4 + 3 = 17 435.', '4 358 × 4 + 3 = 17 435.') } },
          { id: 'pick-op', front: q('“Chia đều cho 4 thư viện, mỗi thư viện bao nhiêu?” Nhân hay chia?', '“Shared among 4 libraries, how many each?” Multiply or divide?'),
            back: q('Chia. Biết cả, tìm một phần bằng nhau thì làm phép chia.', 'Divide. You know the whole and want one equal part.'),
            figure: { svg: picBarShare, alt: q('Cả đoạn chia 4 phần bằng nhau.', 'A whole in 4 equal parts.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-muldiv-100000", {
 "figures": {
  "p-mul": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"90\" y=\"26\" width=\"220\" height=\"168\" rx=\"14\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"246\" y=\"74\" text-anchor=\"end\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">24 507</text><text x=\"146\" y=\"114\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">×</text><text x=\"246\" y=\"114\" text-anchor=\"end\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">3</text><line x1=\"120\" y1=\"130\" x2=\"262\" y2=\"130\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Phép đặt tính dọc 24 507 × 3",
    "en": "Vertical multiplication 24 507 × 3"
   }
  },
  "p-div-zero": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"56\" y=\"30\" width=\"288\" height=\"158\" rx=\"14\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"150\" y=\"82\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">35 140</text><line x1=\"216\" y1=\"46\" x2=\"216\" y2=\"162\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"216\" y1=\"98\" x2=\"320\" y2=\"98\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"268\" y=\"82\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">7</text><text x=\"268\" y=\"142\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Đặt tính chia 35 140 : 7 hỏi lượt hạ 1",
    "en": "Long division 35 140 ÷ 7 highlighting bring-down 1"
   }
  },
  "p-div-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"34\" y=\"38\" width=\"286\" height=\"144\" rx=\"14\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"177\" y=\"94\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">42 168 : 6</text><text x=\"177\" y=\"146\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">= 728 ?</text><circle cx=\"350\" cy=\"74\" r=\"22\" fill=\"#ea580c\"/><text x=\"350\" y=\"82\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bài chia sai của Hà 42 168 : 6 = 728",
    "en": "Ha's wrong division 42 168 ÷ 6 = 728"
   }
  },
  "p-mental": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><text x=\"200\" y=\"52\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#16a34a\">90 000 : 3 = ?</text><rect x=\"28\" y=\"92\" width=\"102\" height=\"82\" rx=\"10\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><text x=\"79\" y=\"142\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"149\" y=\"92\" width=\"102\" height=\"82\" rx=\"10\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><text x=\"200\" y=\"142\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"270\" y=\"92\" width=\"102\" height=\"82\" rx=\"10\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><text x=\"321\" y=\"142\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "90 000 : 3 = ? chia đều vào 3 khung trống",
    "en": "90 000 ÷ 3 = ? shared into 3 empty boxes"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"140\" y=\"26\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Tổng 3 phần: 64 281</text><text class=\"en\" x=\"140\" y=\"45\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">3 parts total: 64 281</text></g><path d=\"M20,62 L20,52 L260,52 L260,62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><rect x=\"20\" y=\"70\" width=\"76\" height=\"52\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"58\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">21 427</text><rect x=\"102\" y=\"70\" width=\"76\" height=\"52\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"140\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">21 427</text><rect x=\"184\" y=\"70\" width=\"76\" height=\"52\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"222\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">21 427</text><rect x=\"274\" y=\"70\" width=\"106\" height=\"52\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/><text x=\"327\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">+ 21 427</text><path d=\"M20,130 L20,144 L380,144 L380,130\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Tổng 4 phần = ?</text><text class=\"en\" x=\"200\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">4 parts total = ?</text></g></svg>",
   "alt": {
    "vi": "3 đoạn 21 427 bằng 64 281, thêm 1 đoạn 21 427",
    "en": "3 bars of 21 427 equal 64 281 plus 1 more bar"
   }
  },
  "a-two-step": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"18\" width=\"120\" height=\"58\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"72\" y=\"53\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">12 500 kg</text><rect x=\"140\" y=\"18\" width=\"120\" height=\"58\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"53\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">12 500 kg</text><rect x=\"268\" y=\"18\" width=\"120\" height=\"58\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"328\" y=\"53\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">12 500 kg</text><line x1=\"200\" y1=\"82\" x2=\"200\" y2=\"112\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"200,120 194,110 206,110\" fill=\"#ea580c\"/><text x=\"292\" y=\"108\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">− 8 000 kg</text><rect x=\"76\" y=\"128\" width=\"248\" height=\"74\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Còn lại: ? kg</text><text class=\"en\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Remaining: ? kg</text></g></svg>",
   "alt": {
    "vi": "3 xe chở 12 500 kg gạo, dỡ xuống 8 000 kg",
    "en": "3 trucks with 12 500 kg rice minus 8 000 kg unloaded"
   }
  }
 },
 "prompts": {
  "p-div-error": "Nhìn bài chia 42 168 : 6 = 728 của Hà. Hà sai ở đâu?"
 },
 "optionPics": {
  "p-mental": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">30 000</text></svg>",
    "alt": {
     "vi": "Thẻ số 30 000",
     "en": "Card 30 000"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">3 000</text></svg>",
    "alt": {
     "vi": "Thẻ số 3 000",
     "en": "Card 3 000"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">45 000</text></svg>",
    "alt": {
     "vi": "Thẻ số 45 000",
     "en": "Card 45 000"
    }
   }
  ]
 },
 "cards": {
  "carry-after": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"26\" y=\"44\" width=\"146\" height=\"64\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"99\" y=\"84\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3 × 2 = 6</text><line x1=\"178\" y1=\"76\" x2=\"216\" y2=\"76\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"224,76 216,79.6 216,72.4\" fill=\"#ea580c\"/><rect x=\"230\" y=\"44\" width=\"146\" height=\"64\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"303\" y=\"84\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">6 + 2 = 8</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"158\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nhân rồi mới cộng nhớ</text><text class=\"en\" x=\"200\" y=\"179\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Multiply then add carry</text></g></svg>",
   "alt": {
    "vi": "Nhân trước 3×2=6 rồi cộng nhớ 2 thành 8",
    "en": "Multiply first 3 × 2 = 6, then add the carried 2: 8"
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-check-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp bốn bước đặt tính và thử lại phép chia 48 312 : 6 theo đúng thứ tự.",
     "en": "Order the four steps to divide 48 312 ÷ 6 and check the answer."
    },
    "explain": {
     "vi": "Chia từ trái sang phải, gặp lượt hạ bé hơn số chia phải viết 0 vào thương, rồi nhân lại để kiểm tra.",
     "en": "Divide left to right, write 0 when a brought-down digit is smaller than the divisor, then multiply to check."
    },
    "items": [
     {
      "text": {
       "vi": "48 : 6 = 8, viết 8",
       "en": "48 ÷ 6 = 8, write 8"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"4\" y=\"20\" width=\"192\" height=\"100\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">48 : 6 = 8</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#64748b\">48 − 48 = 0</text></svg>",
      "alt": {
       "vi": "48 : 6 = 8, 48 − 48 = 0",
       "en": "48 ÷ 6 = 8, 48 − 48 = 0"
      }
     },
     {
      "text": {
       "vi": "Hạ 3; 3 : 6 = 0, viết 0",
       "en": "Bring down 3; 3 ÷ 6 = 0, write 0"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"4\" y=\"20\" width=\"192\" height=\"100\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">3 : 6 = 0</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#64748b\">3 − 0 = 3</text></svg>",
      "alt": {
       "vi": "3 : 6 = 0, 3 − 0 = 3",
       "en": "3 ÷ 6 = 0, 3 − 0 = 3"
      }
     },
     {
      "text": {
       "vi": "Hạ 1; 31 : 6 = 5 dư 1",
       "en": "Bring down 1; 31 ÷ 6 = 5 r 1"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"4\" y=\"20\" width=\"192\" height=\"100\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">31 : 6 = 5</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#64748b\">31 − 30 = 1</text></svg>",
      "alt": {
       "vi": "31 : 6 = 5, 31 − 30 = 1",
       "en": "31 ÷ 6 = 5, 31 − 30 = 1"
      }
     },
     {
      "text": {
       "vi": "Hạ 2; 12 : 6 = 2. Thử 8 052 × 6",
       "en": "Bring down 2; 12 ÷ 6 = 2. Check 8 052 × 6"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"4\" y=\"20\" width=\"192\" height=\"100\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">12 : 6 = 2</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#64748b\">8 052 × 6</text></svg>",
      "alt": {
       "vi": "12 : 6 = 2, rồi thử 8 052 × 6",
       "en": "12 ÷ 6 = 2, then check 8 052 × 6"
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bắt đầu chia từ trái sang phải: lấy 48 chia 6 được 8 trước tiên.",
     "en": "Always start dividing from the left: 48 ÷ 6 = 8 comes first."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Bình chia 30 150 : 5 ra 630. Không cần đặt tính lại, con ước lượng thế nào để biết Bình sai?",
   "en": "Binh divides 30 150 ÷ 5 and gets 630. Without redoing long division, how can you estimate to spot his mistake?"
  },
  "points": [
   {
    "vi": "Ước lượng nhẩm 30 000 : 5 = 6 000.",
    "en": "Estimate mentally: 30 000 ÷ 5 = 6 000."
   },
   {
    "vi": "Kết quả thật phải hơn 6 000, nên 630 là quá bé (sai).",
    "en": "The real answer must exceed 6 000, so 630 is way too small."
   }
  ],
  "model": {
   "vi": "Con nhẩm 30 000 : 5 = 6 000. Vậy thương phải lớn hơn 6 000. Bình ra 630 là quá bé nên chắc chắn sai.",
   "en": "Mentally, 30 000 ÷ 5 = 6 000. So the quotient must be over 6 000. Binh got 630, which is far too small and wrong."
  },
  "explain": {
   "vi": "Ước lượng bằng số tròn chục nghìn giúp con phát hiện ngay lỗi quên viết chữ số 0 ở thương.",
   "en": "Estimating with round ten-thousands quickly catches a missing zero in the quotient."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"24\" y=\"34\" width=\"352\" height=\"64\" rx=\"12\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"200\" y=\"76\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">30 150 : 5 = 630 ?</text><rect x=\"24\" y=\"122\" width=\"352\" height=\"64\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"200\" y=\"164\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#16a34a\">30 000 : 5 = ?</text></svg>",
   "alt": {
    "vi": "Bài chia của Bình 30 150 : 5 = 630 cạnh ước lượng 30 000 : 5",
    "en": "Binh's 30 150 ÷ 5 = 630 beside the estimate 30 000 ÷ 5"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
