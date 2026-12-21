/* m4-divide-2digit — Chia cho số có hai chữ số (Toán 4, CT GDPT 2018).
 * Every division layout and calculation uses KL.widgets['m4-divide-2digit/trial-quotient'].model.
 * Visual-first YOUNG limits (grade 4): chain <= 14 words, text <= 20, callout <= 32, check <= 22, keyPoints <= 8.
 * Phone font rule 77: all SVGs viewBox width 400, size >= 22 (real VI >= 18.7 px, EN >= 15.3 px on 390 px screen). */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-divide-2digit/trial-quotient'].model;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function num(x, y, s, size, fill, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(String(s)) + '</text>';
  }
  function tick(x, y, k) { k = k || 0.75; return '<path d="M' + x + ',' + y + ' l' + (12 * k).toFixed(1) + ',' + (14 * k).toFixed(1) + ' l' + (24 * k).toFixed(1) + ',-' + (30 * k).toFixed(1) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }

  /* ---------- hook: before-state only (no 196 or 19 shown, Rule 51) ---------- */
  var picHook = card(
    '<rect x="18" y="14" width="364" height="58" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(200, 38, 'Quỹ 215 nghìn · Vé 28 nghìn', 'Fund: 215k · Ticket: 28k', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="18" y="86" width="364" height="86" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2.5"/>' +
    T(200, 114, 'Hà làm tròn 28 → 30', 'Ha rounds 28 → 30', { size: 22, weight: 800, fill: ORANGE }) +
    num(200, 158, '210 : 30 = 7', 26, INK) +
    T(200, 204, 'Nhân thử 28 × 7: mua mấy vé?', 'Check 28 × 7: how many?', { size: 22, weight: 800, fill: PURPLE }),
    248
  );

  /* ---------- chain 1: ước lượng thương bằng làm tròn số chia ---------- */
  var picEstDown = card(
    '<rect x="24" y="18" width="352" height="58" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    num(200, 56, '176 : 22', 30, BLUE) +
    arrow(200, 80, 200, 108, MUTED, 4) +
    '<rect x="24" y="112" width="352" height="58" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(200, 136, '22 ≈ 20 → nhẩm 170 : 20 ≈ 8', '22 ≈ 20 → try 170 ÷ 20 ≈ 8', { size: 22, weight: 800, fill: GREEN }) +
    num(200, 210, 'Thử: 22 × 8 = 176', 24, INK),
    230
  );
  var picEstUp = card(
    '<rect x="24" y="18" width="352" height="58" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    num(200, 56, '234 : 39', 30, ORANGE) +
    arrow(200, 80, 200, 108, MUTED, 4) +
    '<rect x="24" y="112" width="352" height="58" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(200, 136, '39 ≈ 40 → nhẩm 240 : 40 = 6', '39 ≈ 40 → try 240 ÷ 40 = 6', { size: 22, weight: 800, fill: GREEN }) +
    num(200, 210, 'Thử: 39 × 6 = 234', 24, INK),
    230
  );

  /* ---------- chain 2: thử thương và chỉnh thương ---------- */
  var picTooBig = M.trialSvg(172, 24, 8);
  var picFixedDown = M.trialSvg(172, 24, 7);
  var picTooSmall = M.trialSvg(165, 29, 4);
  var picFixedUp = M.trialSvg(165, 29, 5);

  /* ---------- chain 3: hạ chữ số chưa chia được thì viết 0 & thử lại (4 896 : 24 = 204) ---------- */
  var picZeroStep = card(
    M.div2Svg(4896, 24, { x0: 20, y0: 22, cell: 32, size: 24, hiStep: 1 }) +
    T(316, 102, 'Hạ 9 < 24', '9 < 24', { size: 22, weight: 800, fill: RED }) +
    T(316, 160, 'Viết 0!', 'Write 0!', { size: 24, weight: 800, fill: RED }),
    210
  );
  var picCheckMul = card(
    '<rect x="22" y="20" width="356" height="72" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    num(178, 66, '204 × 24 = 4 896', 26, GREEN) + tick(328, 56) +
    '<rect x="22" y="112" width="356" height="84" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(200, 144, 'Thương × Số chia + Số dư', 'Quotient × Divisor + Rem', { size: 22, weight: 800, fill: BLUE }) +
    T(200, 188, '= Số bị chia (dư < số chia)', '= Dividend (rem < divisor)', { size: 22, weight: 700, fill: INK }),
    220
  );

  /* ---------- standalone why figure (1 of max 2): full column 4 896 : 24 = 204 ---------- */
  var picFullDiv = card(
    M.div2Svg(4896, 24, { x0: 32, y0: 20, cell: 34, size: 26, hiStep: 1 }) +
    T(200, 212, 'Hạ 9 < 24 → viết 0 rồi hạ 6', 'Bring 9 < 24 → write 0, bring 6', { size: 22, weight: 800, fill: PURPLE }),
    252
  );

  /* ---------- question figures ---------- */
  var picCheckC2 = M.trialSvg(218, 36, 5);
  var picErrMinh = card(
    T(56, 36, 'Minh', 'Minh', { size: 22, weight: 800, fill: RED }) +
    M.div2Svg(5185, 17, { x0: 96, y0: 44, cell: 34, size: 26, wrongQ: 35 }),
    166
  );
  var picConnectA1 = card(
    '<rect x="18" y="14" width="364" height="82" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(200, 42, 'Lớp 3: Thương × Số chia + Dư', 'Gr 3: Quotient × Divisor + Rem', { size: 22, weight: 800, fill: BLUE }) +
    arrow(200, 100, 200, 128, MUTED, 4) +
    '<rect x="18" y="132" width="364" height="96" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(200, 162, 'Lan ghi: 835 : 25 = 33 dư 10', 'Lan writes: 835 ÷ 25 = 33 r 10', { size: 22, weight: 800, fill: GREEN }) +
    num(200, 214, '33 × 25 + 10 = ?', 24, INK),
    244
  );

  /* ---------- summary map: unique 4-stage loop layout (400 x 636) ---------- */
  var figMap = (function () {
    var H = 636, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="34" y="12" width="332" height="58" rx="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="3.5"/>';
    s += T(200, 38, 'Chia cho số có hai chữ số', 'Divide by 2-digit numbers', { size: 22, weight: 800, fill: PURPLE });

    // Stage 1: Round & estimate (top box)
    s += '<rect x="18" y="88" width="364" height="104" rx="16" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(200, 118, '1. Làm tròn số chia', '1. Round divisor → estimate', { size: 22, weight: 800, fill: BLUE });
    s += num(200, 174, '22 → 20 · 38 → 40', 22, INK);

    s += arrow(200, 196, 200, 224, MUTED, 4);

    // Stage 2: Split branch (left too big / right too small)
    s += '<rect x="14" y="228" width="178" height="140" rx="16" fill="#fff1f2" stroke="' + RED + '" stroke-width="3"/>';
    s += T(103, 260, '2a. Quá to', '2a. Too big', { size: 22, weight: 800, fill: RED });
    s += T(103, 314, 'Giảm thương 1', 'Lower by 1', { size: 22, weight: 700, fill: INK });

    s += '<rect x="208" y="228" width="178" height="140" rx="16" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += T(297, 260, '2b. Dư nhiều', '2b. Rem ≥ div', { size: 22, weight: 800, fill: ORANGE });
    s += T(297, 314, 'Tăng thương 1', 'Raise by 1', { size: 22, weight: 700, fill: INK });

    s += arrow(103, 372, 160, 404, RED, 4);
    s += arrow(297, 372, 240, 404, ORANGE, 4);

    // Stage 3: Zero rule
    s += '<rect x="18" y="408" width="364" height="92" rx="16" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += T(200, 440, '3. Chưa chia được → viết 0', '3. Too small to divide → write 0', { size: 22, weight: 800, fill: PURPLE });

    s += arrow(200, 504, 200, 526, MUTED, 4);

    // Stage 4: Check
    s += '<rect x="18" y="530" width="364" height="92" rx="16" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(200, 560, '4. Thử lại & dư < số chia', '4. Check & rem < divisor', { size: 22, weight: 800, fill: GREEN });
    s += T(200, 604, 'Thương × Số chia + Dư', 'Quotient × Divisor + Rem', { size: 22, weight: 700, fill: INK });

    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-divide-2digit',
    version: 1,
    minutes: 25,
    summary: q(
      'Có 215 nghìn đồng, mỗi vé 28 nghìn thì mua được mấy vé? Con học cách làm tròn ước lượng, thử thương và thử lại.',
      'With 215 thousand dong and 28k tickets, how many can you buy? Learn to round, test quotients, and check.'
    ),

    terms: [
      { vi: 'ước lượng thương', en: 'estimate the quotient', note: q('làm tròn số chia về số tròn chục gần nhất rồi chia nhẩm', 'round the divisor to the nearest ten and divide mentally') },
      { vi: 'thử thương', en: 'test a quotient', note: q('nhân thương thử với số chia thật rồi so với phần đang chia', 'multiply the trial digit by the real divisor and compare') },
      { vi: 'điều chỉnh thương', en: 'adjust the quotient', note: q('tích quá to thì giảm 1; số dư lớn hơn hoặc bằng số chia thì tăng 1', 'lower by 1 if product is too big; raise by 1 if remainder is too big') },
      { vi: 'chữ số 0 ở thương', en: 'zero in the quotient', note: q('hạ chữ số mới xuống mà vẫn bé hơn số chia thì viết 0 ở thương', 'write 0 in the quotient when the brought-down number is smaller than the divisor') },
      { vi: 'thử lại phép chia', en: 'check division', note: q('thương × số chia + số dư = số bị chia (với số dư bé hơn số chia)', 'quotient × divisor + remainder = dividend (remainder < divisor)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Chia cho số có hai chữ số (Thầy Liêm)', 'Dividing by a two-digit number (Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=bychZaeEx3M' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Ước lượng và thử thương khi chia 2 chữ số (EN)', 'Long division with 2-digit divisors for kids'),
        url: search('long division with 2 digit divisors 4th grade') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Điều chỉnh thương thử trong phép chia dài (EN)', 'Estimating and adjusting quotients 2-digit divisor'),
        url: search('estimating and adjusting quotients 2 digit divisor') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Giả sử lớp 4C có 215 nghìn đồng mua vé khu trải nghiệm, mỗi vé giá 28 nghìn đồng. Hà làm tròn 28 → 30, nhẩm 210 : 30 = 7.',
          'Suppose Class 4C has 215 thousand dong for tickets at 28 thousand dong each. Ha rounds 28 → 30 and estimates 210 ÷ 30 = 7.'
        ),
        figure: {
          svg: picHook,
          alt: q('Quỹ 215 nghìn đồng, mỗi vé 28 nghìn, Hà làm tròn 28 thành 30 và nhẩm 210 chia 30 bằng 7.', '215k fund, 28k per ticket; Ha rounds 28 to 30 and estimates 210 ÷ 30 = 7.')
        },
        prompt: q('Nếu nhân thử lại với số chia thật 28, lớp mua được mấy vé?', 'When you check with the real price 28, how many tickets can the class buy?'),
        options: [
          { text: q('Đúng 7 vé, còn thừa 19 nghìn đồng', 'Exactly 7 tickets, 19k left over') },
          { text: q('Mua được 8 vé, vừa hết 215 nghìn đồng', 'Can buy 8 tickets, using all 215k') },
          { text: q('Chỉ mua được 6 vé, vì 28 gần số 30', 'Only 6 tickets, as 28 is near 30') }
        ],
        answer: 0,
        reveal: q(
          'Nhân thử: 28 × 7 = 196, còn thừa 215 − 196 = 19 nghìn (19 < 28 nên không mua thêm được). Còn 8 vé tốn 28 × 8 = 224 nghìn, vượt quá tiền quỹ. Làm tròn giúp ước lượng nhanh, nhưng luôn phải nhân thử lại!',
          'Check: 28 × 7 = 196, leaving 215 − 196 = 19k (19 < 28, not enough for another). Eight tickets cost 224k, over budget. Rounding gives a fast start, but always multiply back to check!'
        )
      },

      explore: {
        intro: q(
          'Đây là máy **Thử thương**. Con chọn phép chia, bấm +1 hoặc −1 để chỉnh thương thử cho đến khi đèn chuyển xanh lá (tích không vượt quá và số dư bé hơn số chia).',
          'This is the **Trial quotient** board. Pick a division and tap +1 or −1 to adjust the trial digit until it turns green (product fits and remainder < divisor).'
        ),
        widget: 'm4-divide-2digit/trial-quotient',
        tasks: [
          { id: 't-162-27', auto: true, text: q('Với 162 : 27, thương thử 5 còn dư 27. Bấm +1 để tìm thương đúng.', 'For 162 ÷ 27, trying 5 leaves 27. Tap +1 to find the right quotient.') },
          { id: 't-192-34', auto: true, text: q('Chọn 192 : 34, thấy thương thử 6 bị quá to rồi bấm −1 để sửa.', 'Choose 192 ÷ 34, see that 6 is too big, then tap −1 to fix it.') },
          { id: 't-315-38', auto: true, text: q('Chọn 315 : 38, tăng thương từ 7 để số dư bé hơn 38.', 'Choose 315 ÷ 38 and raise the quotient from 7 so the remainder is under 38.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Ta **làm tròn số chia** để ước lượng thương, rồi **nhân thử** và chỉnh lại cho đúng.', 'We **round the divisor** to estimate the quotient, then **multiply to test** and adjust.') },
          { type: 'chain', title: q('Bước 1: Làm tròn số chia để ước lượng thương', 'Step 1: Round the divisor to estimate'), items: [
            { svg: picEstDown, alt: q('Chia 176 cho 22: làm tròn 22 thành 20, nhẩm 170 chia 20 khoảng 8, thử 22 nhân 8 bằng 176.', '176 ÷ 22: round 22 to 20, estimate 170 ÷ 20 ≈ 8, check 22 × 8 = 176.'),
              text: q('Làm tròn 22 thành 20, ước lượng 8 rồi thử 22 × 8.', 'Round 22 to 20, estimate 8, then test 22 × 8.') },
            { svg: picEstUp, alt: q('Chia 234 cho 39: làm tròn 39 thành 40, nhẩm 240 chia 40 bằng 6, thử 39 nhân 6 bằng 234.', '234 ÷ 39: round 39 to 40, estimate 240 ÷ 40 = 6, check 39 × 6 = 234.'),
              text: q('Làm tròn 39 thành 40, ước lượng 6 rồi thử 39 × 6.', 'Round 39 to 40, estimate 6, then test 39 × 6.') }
          ] },
          { type: 'check', question: {
            id: 'm4d2-c1', type: 'mcq',
            prompt: q('Để ước lượng thương của 288 : 32, con nên làm tròn số chia 32 thành số nào?', 'To estimate the quotient of 288 ÷ 32, what should you round the divisor 32 to?'),
            options: [
              { text: q('30, rồi nhẩm 280 : 30 khoảng 9', '30, then estimate 280 ÷ 30 ≈ 9'), correct: true, feedback: q('Đúng rồi! 32 gần 30 nhất; 280 : 30 ≈ 9, và thử lại 32 × 9 = 288 vừa khít.', 'Yes! 32 is closest to 30; 280 ÷ 30 ≈ 9, and 32 × 9 = 288 fits exactly.') },
              { text: q('40, vì làm tròn lên số chục 40', '40, by rounding up to the next ten'), feedback: q('32 cách 30 chỉ 2 đơn vị nhưng cách 40 tới 8 đơn vị. Làm tròn về chục gần nhất là 30.', '32 is only 2 away from 30 but 8 away from 40. Round to the nearest ten: 30.') },
              { text: q('20, vì làm tròn xuống cho dễ chia', '20, rounding down to make it easier'), feedback: q('20 quá xa 32 nên thương ước lượng sẽ quá lớn. Số tròn chục gần 32 nhất là 30.', '20 is too far from 32 and makes the estimate too big. Nearest ten is 30.') }
            ],
            explain: q('Làm tròn số chia về số tròn chục gần nhất (32 → 30) giúp thương thử gần đáp số nhất.', 'Rounding the divisor to the nearest ten (32 → 30) gives the closest trial quotient.')
          } },
          { type: 'chain', title: q('Bước 2: Nhân thử và điều chỉnh thương', 'Step 2: Multiply to test and adjust'), items: [
            { svg: picTooBig, alt: q('Chia 172 cho 24: thử 8 được 192 vượt quá 172 là 20, cần giảm 1.', '172 ÷ 24: trying 8 gives 192, over 172 by 20, so lower by 1.'),
              text: q('Thử 8 ra 192 lớn hơn 172 (quá to): giảm thương 1.', 'Trying 8 gives 192 > 172 (too big): lower by 1.') },
            { svg: picFixedDown, alt: q('Giảm xuống 7: 24 nhân 7 bằng 168, dư 4 bé hơn 24, vừa khít.', 'Lower to 7: 24 × 7 = 168, remainder 4 < 24, just right.'),
              text: q('Giảm xuống 7 được 168, còn dư 4 < 24. Vừa khít!', 'Lower to 7 for 168, remainder 4 < 24. Just right!') },
            { svg: picTooSmall, alt: q('Chia 165 cho 29: thử 4 được 116, dư 49 lớn hơn 29, cần tăng 1.', '165 ÷ 29: trying 4 gives 116, remainder 49 ≥ 29, so raise by 1.'),
              text: q('Thử 4 cho 165 : 29 dư 49 ≥ 29: tăng 1.', 'Trying 4 for 165 ÷ 29 leaves 49 ≥ 29: raise 1.') },
            { svg: picFixedUp, alt: q('Tăng lên 5: 29 nhân 5 bằng 145, dư 20 bé hơn 29, vừa khít.', 'Raise to 5: 29 × 5 = 145, remainder 20 < 29, just right.'),
              text: q('Tăng lên 5 được 145, dư 20 < 29. Số dư bé hơn.', 'Raise to 5 for 145, remainder 20 < 29. Smaller remainder.') }
          ] },
          { type: 'check', question: {
            id: 'm4d2-c2', type: 'mcq',
            figure: { svg: picCheckC2, alt: q('Đặt tính thử thương 218 chia 36 với thương thử 5 ra tích 180 và số dư 38 lớn hơn 36.', '218 ÷ 36 with trial 5 gives product 180 and remainder 38 ≥ 36.') },
            prompt: q('Khi chia 218 : 36, Bình thử thương 5 được 180 và còn dư 38. Bình cần làm gì tiếp?', 'For 218 ÷ 36, Binh tries 5, gets 180, and has 38 left. What must Binh do next?'),
            options: [
              { text: q('Tăng thương lên 6, vì dư 38 lớn hơn 36', 'Raise to 6, because rem 38 exceeds 36'), correct: true, feedback: q('Đúng! Còn 38 thì đủ chia thêm 1 lần 36 nữa: 36 × 6 = 216, dư 2 (< 36).', 'Yes! 38 fits one more 36: 36 × 6 = 216, remainder 2 (< 36).') },
              { text: q('Dừng lại ngay, ghi thương 5 và số dư 38', 'Stop now and write 5 with remainder 38'), feedback: q('Số dư không bao giờ được lớn hơn hoặc bằng số chia 36. Con phải tăng thương lên 6.', 'A remainder can never be 36 or bigger. Raise the quotient to 6.') },
              { text: q('Giảm thương xuống 4 để bớt phần số dư', 'Lower to 4 to make the remainder smaller'), feedback: q('Giảm thương làm phần dư tăng vọt lên 74, càng sai hơn. Phải tăng thương.', 'Lowering the quotient makes the remainder grow to 74. Raise it instead.') }
            ],
            explain: q('Khi số dư lớn hơn hoặc bằng số chia, con tăng thương thêm 1 rồi thử lại.', 'When the remainder is at least the divisor, raise the quotient by 1 and test again.')
          } },
          { type: 'callout', kind: 'myth', text: q('**“Thương ước lượng lúc nào cũng là đáp số.”** Không đâu! Làm tròn chỉ cho điểm bắt đầu; luôn phải nhân thử để chỉnh nếu quá to hoặc dư nhiều.', '**“The rounded estimate is always the final answer.”** No! Rounding only gives a start; always multiply to check and adjust if needed.') },
          { type: 'chain', title: q('Bước 3: Chữ số 0 ở thương và thử lại', 'Step 3: Zero in the quotient and checking'), items: [
            { svg: picZeroStep, alt: q('Đặt tính 4 896 chia 24: hạ 9 bé hơn 24 nên viết chữ số 0 màu đỏ vào thương.', '4 896 ÷ 24: bringing down 9 (< 24) puts a red 0 in the quotient.'),
              text: q('Hạ 9 nhưng 9 < 24 nên viết **0** vào thương ngay.', 'Bring down 9 (< 24), so write **0** in the quotient.') },
            { svg: picCheckMul, alt: q('Thử lại 204 nhân 24 bằng 4 896 và quy tắc thương nhân số chia cộng số dư bằng số bị chia.', 'Check 204 × 24 = 4 896 and rule: quotient × divisor + remainder = dividend.'),
              text: q('Thử lại: 204 × 24 = 4 896. Quên số 0 lộ ngay.', 'Check: 204 × 24 = 4 896. Missing 0 shows up at once.') }
          ] },
          { type: 'figure', svg: picFullDiv, alt: q('Phép chia dọc đầy đủ 4 896 chia 24 bằng 204 dư 0, tô nổi bước hạ 9 viết 0 rồi hạ 6 thành 96.', 'Complete column division 4 896 ÷ 24 = 204 r 0, highlighting bring down 9 → 0 then 96.') },
          { type: 'callout', kind: 'myth', text: q('**“Chia cho 20 chỉ cần chia cho 2.”** Sai! Chia cho 20 phải chia cho 10 rồi chia cho 2: 80 : 20 = 4, không phải 40.', '**“To divide by 20, just divide by 2.”** Wrong! Divide by 10 and then by 2: 80 ÷ 20 = 4, not 40.') }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ 4 giai đoạn chia cho số có hai chữ số: 1 làm tròn số chia để ước lượng, 2a quá to thì giảm 1 hoặc 2b dư lớn hơn hay bằng số chia thì tăng 1, 3 hạ chưa chia được viết 0, 4 thử lại thương nhân số chia cộng dư.', '4-stage loop for 2-digit division: 1 round divisor to estimate, 2a too big lower by 1 or 2b rem >= divisor raise by 1, 3 too small write 0, 4 check quotient × divisor + rem.'),
          caption: q('Quy trình 4 bước chia cho số có hai chữ số.', '4-stage loop for dividing by 2-digit numbers.')
        },
        keyPoints: [
          { svg: picEstDown, alt: q('Làm tròn số chia về số chục gần nhất để ước lượng.', 'Round divisor to nearest ten to estimate.'), text: q('Làm tròn số chia để ước lượng.', 'Round the divisor to estimate.') },
          { svg: picTooBig, alt: q('Tích thử quá to thì giảm thương đi 1.', 'If trial product is too big, lower by 1.'), text: q('Tích thử quá to: giảm thương 1.', 'Product too big: lower by 1.') },
          { svg: picTooSmall, alt: q('Số dư lớn hơn hoặc bằng số chia thì tăng thương 1.', 'If remainder >= divisor, raise by 1.'), text: q('Dư từ số chia trở lên: tăng 1.', 'Remainder too big: raise by 1.') },
          { svg: picZeroStep, alt: q('Hạ chữ số mà chưa chia được thì viết 0.', 'Bring down smaller than divisor: write 0.'), text: q('Hạ chưa chia được thì viết 0.', 'Too small to divide: write 0.') },
          { svg: picCheckMul, alt: q('Thử lại bằng thương nhân số chia cộng số dư.', 'Check with quotient × divisor + remainder.'), text: q('Thử lại: thương × số chia + dư.', 'Check: quotient × divisor + rem.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('Quy tắc số dư luôn bé hơn số chia và thử lại bằng phép nhân từ lớp 3 vẫn giữ nguyên khi số chia có hai chữ số.', 'The Grade 3 rules that remainder < divisor and multiplication checks division still hold for 2-digit divisors.') },
          { lesson: 'm3-muldiv-100000', note: q('Cách chia từng lượt từ trái sang phải và viết 0 khi hạ chữ số chưa chia được được mở rộng thêm bước ước lượng và thử thương.', 'Dividing left to right and writing 0 in the quotient now adds estimating and testing with 2-digit divisors.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm4d2-p1', type: 'classify', kind: 'explain',
            prompt: q('Xếp 6 phép thử thương sau vào đúng ô: **Quá to (giảm 1)**, **Vừa đúng**, hay **Dư nhiều (tăng 1)**.', 'Sort these 6 trial quotients into **Too big (−1)**, **Just right**, or **Too much left (+1)**.'),
            buckets: [
              { id: 'too-big', label: q('Quá to (giảm 1)', 'Too big (−1)') },
              { id: 'ok', label: q('Vừa đúng (dư < số chia)', 'Just right (rem < div)') },
              { id: 'too-small', label: q('Dư nhiều (tăng 1)', 'Too much left (+1)') }
            ],
            items: [
              { text: q('130 : 23, thử 6 (23 × 6 = 138)', '130 ÷ 23, try 6 (23 × 6 = 138)'), bucket: 'too-big', feedback: q('138 > 130, quá to nên phải giảm thương xuống 5.', '138 > 130: too big, so lower to 5.') },
              { text: q('150 : 24, thử 6 (24 × 6 = 144)', '150 ÷ 24, try 6 (24 × 6 = 144)'), bucket: 'ok', feedback: q('150 − 144 = 6 < 24, thương 6 vừa đúng!', '150 − 144 = 6 < 24: 6 is just right!') },
              { text: q('185 : 28, thử 5 (28 × 5 = 140)', '185 ÷ 28, try 5 (28 × 5 = 140)'), bucket: 'too-small', feedback: q('185 − 140 = 45 ≥ 28, còn dư nhiều nên tăng lên 6.', '185 − 140 = 45 ≥ 28: raise to 6.') },
              { text: q('260 : 45, thử 6 (45 × 6 = 270)', '260 ÷ 45, try 6 (45 × 6 = 270)'), bucket: 'too-big', feedback: q('270 > 260, quá to nên phải giảm xuống 5.', '270 > 260: too big, lower to 5.') },
              { text: q('205 : 33, thử 6 (33 × 6 = 198)', '205 ÷ 33, try 6 (33 × 6 = 198)'), bucket: 'ok', feedback: q('205 − 198 = 7 < 33, thương 6 vừa đúng!', '205 − 198 = 7 < 33: 6 is just right!') },
              { text: q('290 : 39, thử 6 (39 × 6 = 234)', '290 ÷ 39, try 6 (39 × 6 = 234)'), bucket: 'too-small', feedback: q('290 − 234 = 56 ≥ 39, còn chia thêm được nên tăng lên 7.', '290 − 234 = 56 ≥ 39: raise to 7.') }
            ],
            explain: q('Nhân thử rồi so với số bị chia: vượt quá thì giảm 1; trừ ra số dư ≥ số chia thì tăng 1; dư bé hơn số chia là đúng.', 'Multiply and compare: over the dividend → −1; remainder ≥ divisor → +1; remainder < divisor → right.')
          },

          { id: 'm4d2-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Khi chia 335 : 43, An làm tròn 43 thành 40 rồi ước lượng thương là 8. Khi nhân thử 43 × 8 = 344, nếu An đổi thương thử thì phải chọn thế nào?', 'For 335 ÷ 43, An rounds 43 to 40 and estimates 8. After multiplying 43 × 8 = 344, how should An change the trial quotient?'),
            options: [
              { text: q('Giảm thương xuống 7, vì 344 lớn hơn 335', 'Lower to 7, because 344 is over 335'), correct: true, feedback: q('Chính xác! Tích 43 × 8 = 344 vượt quá số bị chia 335 nên phải giảm xuống 7: 43 × 7 = 301, dư 34 (< 43).', 'Right! Since 43 × 8 = 344 exceeds 335, lower to 7: 43 × 7 = 301, remainder 34 (< 43).') },
              { text: q('Tăng thương lên 9, vì 344 lớn hơn 335', 'Raise to 9, because 344 is over 335'), feedback: q('Tăng lên 9 làm tích vọt lên 43 × 9 = 387, càng vượt xa 335 hơn. Quá to thì phải giảm xuống 7.', 'Raising to 9 makes 43 × 9 = 387, even farther over 335. Too big means lower to 7.') },
              { text: q('Giữ nguyên thương 8, vì 40 × 8 = 320 < 335', 'Keep 8, because 40 × 8 = 320 is under 335'), feedback: q('Số chia thật là 43 chứ không phải 40! Nhân thử 43 × 8 = 344 > 335 nên thương 8 quá to, phải giảm xuống 7.', 'The real divisor is 43, not 40! Since 43 × 8 = 344 > 335, 8 is too big and must drop to 7.') },
              { text: q('Giảm hẳn xuống 6, để số dư nhỏ hơn 43', 'Drop all the way to 6 for a small rem'), feedback: q('Nếu giảm xuống 6 thì 43 × 6 = 258, dư tới 77 (lớn hơn 43). Chỉ giảm 1 xuống 7 là vừa đúng.', 'Dropping to 6 gives 43 × 6 = 258, leaving 77 (≥ 43). Lowering by 1 to 7 fits cleanly.') }
            ],
            explain: q('Vì 43 × 8 = 344 > 335 (quá to) nên giảm thương xuống 7: 43 × 7 = 301, dư 34 < 43.', 'Since 43 × 8 = 344 > 335 (too big), lower to 7: 43 × 7 = 301, remainder 34 < 43.')
          },

          { id: 'm4d2-p3', type: 'mcq', kind: 'find-error',
            figure: { svg: picErrMinh, alt: q('Bài đặt tính 5 185 chia 17 của Minh ghi thương là 35.', 'Minh’s vertical division 5 185 ÷ 17 writes quotient 35.') },
            prompt: q('Giả sử xưởng đóng 5 185 chiếc bút vào các hộp 17 chiếc. Minh ghi thương là 35 hộp như hình. Nếu làm tròn 5 185 và 17 để đoán thương có mấy chữ số, ta thấy kết quả của Minh thế nào?', 'Suppose a workshop packs 5 185 pens into boxes of 17. Minh writes a quotient of 35 boxes as shown. If you round 5 185 and 17 to see how many digits the quotient has, what does that tell you?'),
            options: [
              { text: q('5 000 : 20 = 250 (3 chữ số), nên 35 quá bé', '5 000 ÷ 20 = 250 (3 digits), so 35 is tiny'), correct: true, feedback: q('Chuẩn rồi! Làm tròn 5 185 ≈ 5 000 và 17 ≈ 20, nhẩm 5 000 : 20 = 250 (3 chữ số). Thương 35 quá bé vì thiếu 0 ở giữa (đúng là 305).', 'Right! Rounding 5 185 ≈ 5 000 and 17 ≈ 20 gives 250 (3 digits). Quotient 35 is way too small — the middle 0 was missed (true answer 305).') },
              { text: q('5 000 : 2 = 2 500 (4 chữ số), nên 35 quá bé', '5 000 ÷ 2 = 2 500 (4 digits), so 35 is tiny'), feedback: q('Số chia 17 làm tròn thành 20 chứ không phải 2! Chia cho 20 phải chia cho 10 rồi chia cho 2: 5 000 : 20 = 250 (3 chữ số).', '17 rounds to 20, not 2! Dividing by 20 means dividing by 10 then by 2: 5 000 ÷ 20 = 250 (3 digits).') },
              { text: q('Vì Minh quên hạ chữ số 5 ở cuối nên mới thiếu', 'Minh forgot to bring down the final digit 5'), feedback: q('Minh có hạ cả 8 và 5 (để chia 85 : 17 = 5), chỉ quên viết chữ số 0 khi hạ 8 < 17, làm thương mất hàng trăm (35 thay vì 305).', 'Minh did bring down 8 and 5 (for 85 ÷ 17 = 5), but skipped writing 0 when 8 < 17, turning 305 into 35.') },
              { text: q('Thương 35 hợp lý rồi, vì 35 lớn hơn số chia 17', 'Quotient 35 looks fine, since 35 exceeds 17'), feedback: q('So với 17 không đủ kiểm cỡ lớn của thương. Nhân nhẩm 35 × 20 = 700, quá nhỏ so với 5 185!', 'Comparing 35 to 17 does not check the size. Even 35 × 20 = 700 is nowhere near 5 185!') }
            ],
            explain: q('Ước lượng 5 185 : 17 ≈ 5 000 : 20 = 250 (thương có 3 chữ số), nên 35 là quá bé. Minh quên viết 0 ở hàng chục (đúng là 305).', 'Estimating 5 185 ÷ 17 ≈ 5 000 ÷ 20 = 250 (a 3-digit quotient) shows 35 is far too small. Minh missed the tens 0 (true answer 305).')
          },

          { id: 'm4d2-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bác thợ bánh đóng 713 chiếc bánh quy vào các hộp, mỗi hộp 23 chiếc. Đóng được mấy hộp đầy? Có đủ đơn 35 hộp không?', 'Suppose a baker packs 713 cookies into boxes of 23. How many full boxes are made? Is that enough for an order of 35 boxes?'),
            answer: 31, tolerance: 0, unit: q('hộp', 'boxes'),
            commonErrors: [
              { value: 30, feedback: q('71 − 69 = 2, hạ 3 được 23, rồi 23 : 23 = 1 nên thương là 31, không phải 30.', '71 − 69 = 2, bring down 3 → 23, and 23 ÷ 23 = 1, so the quotient is 31, not 30.') },
              { value: 32, feedback: q('Thử lại: 32 × 23 = 736 > 713 là quá số bánh có sẵn. Giảm thương xuống 31.', 'Check: 32 × 23 = 736 > 713, too big. Lower the quotient to 31.') },
              { value: 41, feedback: q('Lượt đầu 71 : 23: thử 4 thì 23 × 4 = 92 > 71 (quá to). Phải giảm xuống 3.', 'First step 71 ÷ 23: trying 4 gives 92 > 71 (too big). Lower to 3.') }
            ],
            wrongFeedback: q('Lượt 1: 71 : 23 được 3 (23 × 3 = 69, dư 2). Hạ 3 được 23 rồi chia tiếp cho 23.', 'Step 1: 71 ÷ 23 = 3 (69, rem 2). Bring down 3 to get 23, then divide by 23.'),
            explain: q('713 : 23 = 31 hộp (vì 23 × 31 = 713). Vì 31 < 35 nên còn thiếu 4 hộp so với đơn hàng.', '713 ÷ 23 = 31 boxes (23 × 31 = 713). Since 31 < 35, it is 4 boxes short of the order.')
          },

          { id: 'm4d2-p5', type: 'order', kind: 'explain',
            prompt: q('Khi ước lượng và điều chỉnh thương cho 247 : 33, con làm bốn việc sau theo thứ tự nào?', 'When estimating and adjusting the quotient for 247 ÷ 33, in what order do you do these four actions?'),
            items: [
              { text: q('Làm tròn số chia 33 thành 30 rồi nhẩm 240 : 30 khoảng 8', 'Round divisor 33 to 30 and estimate 240 ÷ 30 ≈ 8') },
              { text: q('Nhân thử 33 × 8 = 264 và thấy 264 lớn hơn 247 (quá to)', 'Multiply 33 × 8 = 264 and see 264 > 247 (too big)') },
              { text: q('Giảm thương thử xuống 7 rồi tính 33 × 7 = 231', 'Lower the trial quotient to 7 and compute 33 × 7 = 231') },
              { text: q('Lấy 247 − 231 = 16 và kiểm thấy số dư 16 bé hơn 33', 'Subtract 247 − 231 = 16 and verify remainder 16 < 33') }
            ],
            wrongFeedback: q('Bắt đầu bằng làm tròn số chia 33 về 30 để ước lượng 8, rồi nhân thử thấy quá to nên giảm xuống 7 và tìm số dư.', 'Start by rounding 33 to 30 to estimate 8, test to see it is too big, lower to 7, then find the remainder.'),
            explain: q('Ước lượng 240 : 30 = 8, thử 33 × 8 = 264 > 247 (quá to) → giảm xuống 7: 33 × 7 = 231, dư 16 < 33.', 'Estimate 240 ÷ 30 = 8, test 33 × 8 = 264 > 247 (too big) → lower to 7: 33 × 7 = 231, rem 16 < 33.')
          }
        ]
      },

      apply: {
        intro: q('Phép chia cho số có hai chữ số giúp con tính số vé mua được theo quỹ, số thùng hàng và lịch trình mỗi ngày.', 'Dividing by two-digit numbers helps you budget tickets, pack boxes, and plan daily schedules.'),
        questions: [
          { id: 'm4d2-a1', type: 'mcq', kind: 'connect',
            figure: { svg: picConnectA1, alt: q('Nối cách thử lại phép chia có dư lớp 3 với bài của Lan: 835 chia 25 bằng 33 dư 10, tính 33 nhân 25 cộng 10.', 'Connecting Grade 3 division check to Lan’s work: 835 ÷ 25 = 33 r 10, compute 33 × 25 + 10.') },
            prompt: q('Nối bài lớp 3: thử lại bằng thương × số chia + số dư. Giả sử Lan chia 835 quyển vở vào thùng 25 quyển và ghi 835 : 25 = 33 (dư 10). Lan làm đúng hay sai?', 'Connecting to Grade 3: check with quotient × divisor + remainder. Suppose Lan writes 835 ÷ 25 = 33 (rem 10). Is Lan right?'),
            options: [
              { text: q('Đúng, vì 33 × 25 + 10 = 835 và 10 < 25', 'Right, as 33 × 25 + 10 = 835 and 10 < 25'), correct: true, feedback: q('Chính xác! 33 × 25 = 825, cộng số dư 10 bằng đúng 835, và số dư 10 bé hơn số chia 25.', 'Yes! 33 × 25 = 825, plus remainder 10 equals 835, and 10 < 25.') },
              { text: q('Sai, vì 33 × 25 chỉ ra 825, chưa đủ 835', 'Wrong, as 33 × 25 is 825, short of 835'), feedback: q('Trong phép chia có dư, con phải cộng thêm số dư 10 nữa: 825 + 10 = 835.', 'For division with a remainder, add the remainder 10 as well: 825 + 10 = 835.') },
              { text: q('Sai, vì số dư 10 lớn hơn chữ số 5 ở cuối', 'Wrong, as rem 10 is bigger than digit 5'), feedback: q('Ta so số dư với cả số chia 25 chứ không so với một chữ số. 10 < 25 là hoàn toàn hợp lệ.', 'Compare the remainder with the whole divisor 25, not one digit. 10 < 25 is valid.') },
              { text: q('Sai, vì 835 : 25 chỉ ra thương 30 (dư 85)', 'Wrong, as 835 ÷ 25 gives 30 (rem 85)'), feedback: q('Số dư 85 lớn hơn 25 nên còn chia thêm được 3 lần 25 nữa (85 = 25 × 3 + 10), đúng là thương 33 dư 10.', 'Remainder 85 is larger than 25, fitting 3 more 25s (85 = 25 × 3 + 10), so the quotient is 33 r 10.') }
            ],
            explain: q('Kiểm đủ hai điều kiện: 33 × 25 + 10 = 835 và số dư 10 < 25 nên phép chia của Lan đúng.', 'Both conditions hold: 33 × 25 + 10 = 835 and 10 < 25, so Lan’s division is right.')
          },

          { id: 'm4d2-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử khối 4 và 5 có 670 bạn đi tham quan, mỗi xe buýt chở tối đa 46 bạn. Để chở hết không bỏ lại bạn nào, trường cần thuê ít nhất mấy chiếc xe?', 'Suppose 670 students go on a field trip, and each bus seats at most 46 students. To carry everyone with nobody left behind, what is the fewest buses needed?'),
            options: [
              { text: q('15 xe, vì 14 xe chở 644 bạn còn dư 26 bạn', '15 buses, as 14 carry 644 with 26 left'), correct: true, feedback: q('Chính xác! 670 : 46 = 14 (dư 26 bạn). Vì không thể bỏ lại 26 bạn nên phải thuê thêm 1 xe nữa, tổng cộng 15 xe.', 'Right! 670 ÷ 46 = 14 r 26. Those 26 students still need a bus, so round up by 1 to 15 buses.') },
              { text: q('14 xe, vì 670 : 46 được thương 14 và bỏ dư', '14 buses, since 670 ÷ 46 gives 14 (drop rem)'), feedback: q('14 xe chỉ chở được 14 × 46 = 644 bạn, sẽ bị bỏ lại 26 bạn! Bài chở người luôn phải thêm 1 xe cho phần dư.', '14 buses carry only 14 × 46 = 644 students, leaving 26 behind! Carrying people always needs 1 extra bus for a remainder.') },
              { text: q('13 xe, vì 13 × 46 = 598 còn dư 72 bạn lẻ', '13 buses, as 13 × 46 = 598 leaves 72 kids'), feedback: q('Dư 72 lớn hơn 46 nên chưa chia hết lượt: 72 bạn cần thêm 2 xe nữa (46 và 26 bạn), tổng 15 xe.', '72 left is bigger than 46: those 72 students need 2 more buses (46 + 26), making 15 buses in all.') },
              { text: q('16 xe, vì làm tròn 46 → 40 nhẩm 670 : 40', '16 buses, by rounding 46 → 40 for 670 ÷ 40'), feedback: q('Làm tròn 46 xuống 40 làm thương ước lượng lớn hơn thật. Chia đúng 670 : 46 = 14 dư 26, chỉ cần 15 xe là chở hết.', 'Rounding 46 down to 40 overestimates the buses. Exact division gives 14 r 26, so 15 buses are enough.') }
            ],
            explain: q('670 : 46 = 14 (dư 26). Vì 26 bạn còn dư vẫn cần xe nên trường phải làm tròn lên: 14 + 1 = 15 xe.', '670 ÷ 46 = 14 r 26. Since the remaining 26 students need a bus, round up to 14 + 1 = 15 buses.')
          },

          { id: 'm4d2-a3', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử đoàn đạp xe từ thiện đi tổng cộng 882 km trong 21 ngày (mỗi ngày đi đều nhau) để kịp lễ tổng kết. Nếu đi 40 km mỗi ngày thì chưa kịp; hỏi mỗi ngày đoàn cần đi bao nhiêu km?', 'Suppose a charity cycling group covers 882 km evenly over 21 days to finish on time. Riding 40 km a day is too slow; how many km must they ride each day?'),
            answer: 42, tolerance: 0, unit: q('km', 'km'),
            commonErrors: [
              { value: 40, feedback: q('21 × 40 = 840 km, còn dư 42 km ≥ 21 nên phải tăng thương thêm 2 thành 42 km/ngày.', '21 × 40 = 840 km leaves 42 km ≥ 21, so raise the quotient by 2 to 42 km/day.') },
              { value: 41, feedback: q('Thử lại: 21 × 41 = 861 km, vẫn còn thiếu 21 km (đủ chia thêm 1 km mỗi ngày).', 'Check: 21 × 41 = 861 km, still 21 km short (1 more km per day).') },
              { value: 402, feedback: q('88 : 21 = 4 dư 4, hạ 2 thành 42 chia ngay được 2 (không có lượt hạ nào bé hơn 21).', '88 ÷ 21 = 4 r 4; bring down 2 → 42 ÷ 21 = 2 right away, no 0 in the middle.') }
            ],
            wrongFeedback: q('Đặt tính 882 : 21: lấy 88 chia 21 được 4 (dư 4), hạ 2 được 42 rồi chia tiếp cho 21.', 'Compute 882 ÷ 21: 88 ÷ 21 = 4 (rem 4), bring down 2 → 42 ÷ 21.'),
            explain: q('882 : 21 = 42 km/ngày. Thử lại: 42 × 21 = 882 km. Mỗi ngày cần tăng thêm 2 km so với mức 40 km.', '882 ÷ 21 = 42 km/day. Check: 42 × 21 = 882 km — 2 km more each day than 40 km.')
          }
        ],
        mission: q(
          'Con chọn một cuốn truyện dày hơn 150 trang ở nhà, chia số trang cho 14 ngày để xem mỗi ngày cần đọc mấy trang và còn dư mấy trang nhé.',
          'Pick a storybook with over 150 pages at home, divide the page count by 14 days to see how many pages to read daily and what remainder is left.'
        )
      },

      review: {
        cards: [
          { id: 'm4d2-r1',
            front: q('Khi chia cho số có hai chữ số như 28 hay 41, bước đầu tiên để ước lượng thương là gì?', 'When dividing by a 2-digit number like 28 or 41, what is the first step to estimate the quotient?'),
            back: q('Làm tròn số chia về số tròn chục gần nhất (28 → 30, 41 → 40) rồi chia nhẩm.', 'Round the divisor to the nearest ten (28 → 30, 41 → 40) and divide mentally.'),
            figure: { svg: picEstUp, alt: q('Làm tròn 39 thành 40 để ước lượng thương của 234 chia 39.', 'Rounding 39 to 40 to estimate 234 ÷ 39.') } },
          { id: 'm4d2-r2',
            front: q('Nhân thương thử với số chia mà tích lớn hơn phần đang chia thì làm gì?', 'What do you do if the trial quotient times the divisor is bigger than the part being divided?'),
            back: q('Giảm thương thử đi 1 rồi nhân thử lại cho đến khi tích không vượt quá phần đang chia.', 'Lower the trial quotient by 1 and test again until the product fits.') },
          { id: 'm4d2-r3',
            front: q('Trừ xong mà thấy số dư bằng hoặc lớn hơn số chia thì làm gì?', 'What do you do if the remainder is equal to or larger than the divisor?'),
            back: q('Tăng thương thử thêm 1 rồi tính lại, vì số dư luôn phải bé hơn số chia.', 'Raise the trial quotient by 1 and recalculate, because remainder must be less than divisor.') },
          { id: 'm4d2-r4',
            front: q('Khi hạ một chữ số mới xuống mà số tạo thành vẫn bé hơn số chia thì viết gì ở thương?', 'When you bring down a digit and the new number is still smaller than the divisor, what do you write?'),
            back: q('Viết chữ số 0 vào thương rồi mới hạ tiếp chữ số kế sau.', 'Write 0 in the quotient before bringing down the next digit.'),
            figure: { svg: picZeroStep, alt: q('Hạ 9 bé hơn 24 nên viết chữ số 0 vào thương.', 'Bringing down 9 (< 24) puts 0 in the quotient.') } },
          { id: 'm4d2-r5',
            front: q('Vì sao nói “Chia cho 20 chỉ cần chia cho 2” là sai?', 'Why is “To divide by 20, just divide by 2” wrong?'),
            back: q('Vì 20 = 10 × 2. Muốn chia cho 20 phải chia cho 10 rồi chia cho 2, ví dụ 140 : 20 = 7 (không phải 70).', 'Because 20 = 10 × 2. Divide by 10 and then by 2, e.g. 140 ÷ 20 = 7 (not 70).') },
          { id: 'm4d2-r6',
            front: q('Cách thử lại phép chia 144 : 18 = 8 hoặc 250 : 32 = 7 (dư 26) là gì?', 'How do you check 144 ÷ 18 = 8 or 250 ÷ 32 = 7 (rem 26)?'),
            back: q('Kiểm thương × số chia + số dư = số bị chia (7 × 32 + 26 = 250) và số dư bé hơn số chia (26 < 32).', 'Verify quotient × divisor + remainder = dividend (7 × 32 + 26 = 250) and remainder < divisor (26 < 32).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
