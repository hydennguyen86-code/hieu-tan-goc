/* m4-divide-2digit — Chia cho số có hai chữ số (Chương trình GDPT 2018 lớp 4).
 * Every division layout and calculation uses KL.widgets['m4-divide-2digit/trial-quotient'].model.
 * Visual-first YOUNG limits (grade 4): chain <= 14 words, text <= 20, callout <= 32, check <= 22, keyPoints <= 8.
 * Rule 91 SVG standard: viewBox width <= 400, VI font >= 22, EN font >= 18, gap >= 1.1 * vi.fs, zero overlap. */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-divide-2digit/trial-quotient'].model;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function f1(v) { return +(+v).toFixed(1); }
  function num(x, y, s, size, fill, anchor) {
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(String(s)) + '</text>';
  }
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 22;
    var anchor = opts.anchor || 'middle';
    var weight = opts.weight || 800;
    var fill = opts.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + KL.svg.esc(String(en)) + '</text>' +
      '</g>';
  }
  function tick(x, y, k) { k = k || 0.75; return '<path d="M' + x + ',' + y + ' l' + (12 * k).toFixed(1) + ',' + (14 * k).toFixed(1) + ' l' + (24 * k).toFixed(1) + ',-' + (30 * k).toFixed(1) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }

  /* ---------- hook: before-state only (no 196 or 19 shown, Rule 51) ---------- */
  var picHook = card(
    // a ticket with its price, an envelope with the class fund, Ha's scrap paper
    '<g data-part="ticket"><rect x="14" y="18" width="182" height="96" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<line x1="48" y1="26" x2="48" y2="106" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    '<circle cx="14" cy="66" r="9" fill="#f8fafc" stroke="' + BLUE + '" stroke-width="3"/><circle cx="196" cy="66" r="9" fill="#f8fafc" stroke="' + BLUE + '" stroke-width="3"/><rect x="0" y="50" width="12" height="32" fill="#f8fafc"/><rect x="198" y="50" width="12" height="32" fill="#f8fafc"/></g>' +
    T(118, 62, '28 nghìn', '28 thousand', { size: 22, weight: 800, fill: BLUE }) +
    '<g data-part="envelope"><rect x="216" y="18" width="170" height="96" rx="8" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="3"/>' +
    '<path d="M218,20 L301,50 L384,20" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-linejoin="round"/></g>' +
    T(301, 74, '215 nghìn', '215 thousand', { size: 22, weight: 800, fill: ORANGE }) +
    '<rect data-part="paper" x="70" y="130" width="260" height="114" rx="6" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    T(200, 156, 'Hà: 28 → 30', 'Ha: 28 → 30', { size: 22, weight: 800, fill: INK }) +
    T(200, 208, '210 : 30 = 7', '210 ÷ 30 = 7', { size: 22, weight: 800, fill: INK }),
    256
  );

  /* ---------- chain 1: ước lượng thương bằng làm tròn số chia ---------- */
  var picEstDown = card(
    '<rect x="24" y="16" width="352" height="68" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(200, 43, '176 : 22', '176 ÷ 22', { size: 26, fill: BLUE }) +
    arrow(200, 88, 200, 110, MUTED, 4) +
    '<rect x="24" y="114" width="352" height="66" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(200, 140, '22 ≈ 20 → 160 : 20 = 8', '22 ≈ 20 → 160 ÷ 20 = 8', { size: 22, weight: 800, fill: GREEN }) +
    num(200, 216, '22 × 8 = 176', 24, INK),
    236
  );
  var picEstUp = card(
    '<rect x="24" y="16" width="352" height="68" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    T(200, 43, '234 : 39', '234 ÷ 39', { size: 26, fill: ORANGE }) +
    arrow(200, 88, 200, 110, MUTED, 4) +
    '<rect x="24" y="114" width="352" height="66" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(200, 140, '39 ≈ 40 → 240 : 40 = 6', '39 ≈ 40 → 240 ÷ 40 = 6', { size: 22, weight: 800, fill: GREEN }) +
    num(200, 216, '39 × 6 = 234', 24, INK),
    236
  );

  /* ---------- chain 2: thử thương và chỉnh thương ---------- */
  var picTooBig = M.trialSvg(172, 24, 8);
  var picFixedDown = M.trialSvg(172, 24, 7);
  var picTooSmall = M.trialSvg(165, 29, 4);
  var picFixedUp = M.trialSvg(165, 29, 5);

  /* ---------- chain 3: hạ chữ số chưa chia được thì viết 0 & thử lại (4 896 : 24 = 204) ---------- */
  var picZeroStep = card(
    M.div2Svg(4896, 24, { x0: 20, y0: 22, cell: 32, size: 24, hiStep: 1 }) +
    T(316, 98, 'Hạ 9 < 24', '9 < 24', { size: 22, weight: 800, fill: RED }) +
    T(316, 158, 'Viết 0!', 'Write 0!', { size: 24, weight: 800, fill: RED }),
    214
  );
  var picCheckMul = card(
    '<rect x="22" y="18" width="356" height="72" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    num(178, 64, '204 × 24 = 4 896', 26, GREEN) + tick(328, 54) +
    '<rect x="22" y="108" width="356" height="122" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(200, 136, 'Thương × Số chia + Dư', 'Quotient × Divisor + Rem', { size: 22, weight: 800, fill: BLUE }) +
    T(200, 192, '= Số bị chia (dư < số chia)', '= Dividend (rem < divisor)', { size: 22, weight: 700, fill: INK }),
    248
  );

  /* ---------- standalone why figure (1 of max 2): full column 4 896 : 24 = 204 ---------- */
  var picFullDiv = card(
    M.div2Svg(4896, 24, { x0: 32, y0: 20, cell: 34, size: 26, hiStep: 1 }) +
    T(200, 212, 'Hạ 9 < 24 → viết 0, hạ 6', '9 < 24 → write 0, bring 6', { size: 22, weight: 800, fill: PURPLE }),
    256
  );

  /* ---------- question figures ---------- */
  var picCheckC2 = M.trialSvg(218, 36, 5, { hideVerdict: true });
  var picErrMinh = card(
    num(56, 36, 'Minh', 22, RED) +
    M.div2Svg(5185, 17, { x0: 96, y0: 44, cell: 34, size: 26, wrongQ: 35 }),
    166
  );
  /* a1: two notebooks drawn the same way (no tick, no rule: the child decides) */
  function notebook(x, name, vi, en) {
    var c = x + 90, s = '<g data-part="notebook"><rect x="' + x + '" y="16" width="180" height="184" rx="8" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5"/>', i;
    for (i = 0; i < 6; i++) s += '<circle cx="' + (x + 15 + i * 30) + '" cy="16" r="6" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2"/>';
    return s + '</g>' + num(c, 52, name, 24, MUTED) + T(c, 92, '835 : 25', '835 ÷ 25', { size: 22, fill: INK }) + T(c, 154, vi, en, { size: 24, fill: INK });
  }
  var picConnectA1 = card(notebook(14, 'Lan', '33 dư 10', '33 rem 10') + notebook(206, 'Huy', '32 dư 35', '32 rem 35'), 214);

  /* ---------- summary map: unique 4-stage loop layout (400 x 660) ---------- */
  var figMap = (function () {
    var H = 660, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="34" y="12" width="332" height="64" rx="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="3.5"/>';
    s += T(200, 38, 'Chia cho số có hai chữ số', 'Divide by 2-digit numbers', { size: 22, weight: 800, fill: PURPLE });

    s += '<rect x="18" y="92" width="364" height="104" rx="16" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(200, 120, '1. Làm tròn số chia', '1. Round divisor → estimate', { size: 22, weight: 800, fill: BLUE });
    s += num(200, 180, '22 → 20 · 38 → 40', 22, INK);

    s += arrow(200, 200, 200, 226, MUTED, 4);

    s += '<rect x="14" y="230" width="178" height="144" rx="16" fill="#fff1f2" stroke="' + RED + '" stroke-width="3"/>';
    s += T(103, 260, '2a. Quá to', '2a. Too big', { size: 22, weight: 800, fill: RED });
    s += T(103, 320, 'Giảm thương 1', 'Lower by 1', { size: 22, weight: 700, fill: INK });

    s += '<rect x="208" y="230" width="178" height="144" rx="16" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += T(297, 260, '2b. Dư nhiều', '2b. Rem ≥ div', { size: 22, weight: 800, fill: ORANGE });
    s += T(297, 320, 'Tăng thương 1', 'Raise by 1', { size: 22, weight: 700, fill: INK });

    s += arrow(103, 378, 160, 408, RED, 4);
    s += arrow(297, 378, 240, 408, ORANGE, 4);

    s += '<rect x="18" y="412" width="364" height="86" rx="16" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += T(200, 444, '3. Chưa chia được → viết 0', '3. Too small → write 0', { size: 22, weight: 800, fill: PURPLE });

    s += arrow(200, 502, 200, 524, MUTED, 4);

    s += '<rect x="18" y="528" width="364" height="118" rx="16" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(200, 558, '4. Thử lại & dư < số chia', '4. Check & rem < divisor', { size: 22, weight: 800, fill: GREEN });
    s += T(200, 610, 'Thương × Số chia + Dư', 'Quotient × Divisor + Rem', { size: 22, weight: 700, fill: INK });

    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-divide-2digit',
    version: 2,
    minutes: 25,
    summary: q(
      'Có 215 nghìn đồng, mỗi vé 28 nghìn thì mua được mấy vé? Con học cách làm tròn ước lượng, thử thương và thử lại.',
      'With 215 thousand dong and tickets at 28 thousand each, how many can you buy? Learn to round, test quotients, and check.'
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
          alt: q('Tấm vé ghi 28 nghìn, phong bì quỹ lớp ghi 215 nghìn; giấy nháp của Hà ghi 28 thành 30, 210 chia 30 bằng 7.', 'A ticket marked 28 thousand, the class envelope marked 215 thousand; Ha’s paper says 28 → 30 and 210 ÷ 30 = 7.')
        },
        prompt: q('Nếu nhân thử với số chia thật 28, lớp mua được mấy vé?', 'Checking with the real price 28, how many tickets can the class buy?'),
        options: [
          { text: q('7 vé, còn dư 19 nghìn', '7 tickets, 19 thousand left') },
          { text: q('8 vé, vừa đủ 215 nghìn', '8 tickets, exactly 215 thousand') },
          { text: q('6 vé, còn dư 47 nghìn', '6 tickets, 47 thousand left') }
        ],
        answer: 0,
        reveal: q(
          'Nhân thử: 28 × 7 = 196, còn thừa 215 − 196 = 19 nghìn (19 < 28 nên không mua thêm được). Còn 8 vé tốn 28 × 8 = 224 nghìn, vượt quá tiền quỹ. Làm tròn giúp ước lượng nhanh, nhưng luôn phải nhân thử lại!',
          'Check: 28 × 7 = 196, leaving 215 − 196 = 19 thousand (19 < 28, not enough for another). Eight tickets cost 224 thousand, over budget. Rounding gives a fast start, but always multiply back to check!'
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
            { svg: picEstDown, alt: q('Chia 176 cho 22: làm tròn 22 thành 20, nhẩm 160 chia 20 bằng 8, thử 22 nhân 8 bằng 176.', '176 ÷ 22: round 22 to 20, estimate 160 ÷ 20 = 8, check 22 × 8 = 176.'),
              text: q('Làm tròn 22 thành 20, ước lượng 8 rồi thử 22 × 8.', 'Round 22 to 20, estimate 8, then test 22 × 8.') },
            { svg: picEstUp, alt: q('Chia 234 cho 39: làm tròn 39 thành 40, nhẩm 240 chia 40 bằng 6, thử 39 nhân 6 bằng 234.', '234 ÷ 39: round 39 to 40, estimate 240 ÷ 40 = 6, check 39 × 6 = 234.'),
              text: q('Làm tròn 39 thành 40, ước lượng 6 rồi thử 39 × 6.', 'Round 39 to 40, estimate 6, then test 39 × 6.') }
          ] },
          { type: 'check', question: {
            id: 'm4d2-c1', type: 'mcq',
            prompt: q('Để ước lượng thương của 288 : 32, con làm tròn 32 thành số nào?', 'To estimate the quotient of 288 ÷ 32, what should you round 32 to?'),
            options: [
              { text: q('30', '30'), correct: true, feedback: q('Đúng rồi! 32 gần 30 nhất; nhẩm 270 : 30 = 9, và thử lại 32 × 9 = 288 vừa khít.', 'Yes! 32 is closest to 30; 270 ÷ 30 = 9, and 32 × 9 = 288 fits exactly.') },
              { text: q('40', '40'), feedback: q('32 cách 40 tới 8 đơn vị, chưa phải số tròn chục gần nhất. Con tìm số tròn chục gần 32 hơn nhé.', '32 is 8 away from 40, so 40 is not the nearest ten. Find the multiple of 10 closer to 32.') },
              { text: q('20', '20'), feedback: q('20 quá xa 32 nên thương ước lượng sẽ quá lớn. Con chọn số tròn chục gần 32 nhất nhé.', '20 is too far from 32, making the estimated quotient too large. Pick the nearest ten to 32.') }
            ],
            explain: q('Làm tròn số chia về số tròn chục gần nhất (32 → 30), nhẩm 270 : 30 = 9 rồi thử 32 × 9 = 288.', 'Round the divisor to the nearest ten (32 → 30), estimate 270 ÷ 30 = 9, then test 32 × 9 = 288.')
          } },
          { type: 'chain', title: q('Bước 2: Nhân thử và điều chỉnh thương', 'Step 2: Multiply to test and adjust'), items: [
            { svg: picTooBig, alt: q('Chia 172 cho 24: thử 8 được 192 vượt quá 172 là 20, cần giảm 1.', '172 ÷ 24: trying 8 gives 192, over 172 by 20, so lower by 1.'),
              text: q('Thử 8 ra 192 lớn hơn 172 (quá to): giảm thương 1.', 'Trying 8 gives 192 > 172 (too big): lower by 1.') },
            { svg: picFixedDown, alt: q('Giảm xuống 7: 24 nhân 7 bằng 168, dư 4 bé hơn 24, vừa đúng.', 'Lower to 7: 24 × 7 = 168, remainder 4 < 24, just right.'),
              text: q('Giảm xuống 7 được 168, còn dư 4 < 24. Vừa đúng!', 'Lower to 7 for 168, remainder 4 < 24. Just right!') },
            { svg: picTooSmall, alt: q('Chia 165 cho 29: thử 4 được 116, dư 49 lớn hơn 29, cần tăng 1.', '165 ÷ 29: trying 4 gives 116, remainder 49 ≥ 29, so raise by 1.'),
              text: q('Thử 4 cho 165 : 29 dư 49 ≥ 29: tăng 1.', 'Trying 4 for 165 ÷ 29 leaves 49 ≥ 29: raise 1.') },
            { svg: picFixedUp, alt: q('Tăng lên 5: 29 nhân 5 bằng 145, dư 20 bé hơn 29, vừa đúng.', 'Raise to 5: 29 × 5 = 145, remainder 20 < 29, just right.'),
              text: q('Tăng lên 5 được 145, dư 20 < 29. Vừa đúng!', 'Raise to 5 for 145, remainder 20 < 29. Just right!') }
          ] },
          { type: 'check', question: {
            id: 'm4d2-c2', type: 'mcq',
            figure: { svg: picCheckC2, alt: q('Đặt tính 218 chia 36, thử thương 5: tích 180, còn lại 38.', '218 ÷ 36 with trial quotient 5: product 180, 38 left.') },
            prompt: q('Chia 218 : 36, Bình thử 5 được 180 và dư 38. Bước tiếp theo là gì?', 'For 218 ÷ 36, Binh tries 5, gets 180, rem 38. What is the next step?'),
            options: [
              { text: q('Tăng thương lên 6', 'Raise quotient to 6'), correct: true, feedback: q('Đúng! Còn 38 thì đủ chia thêm 1 lần 36 nữa: 36 × 6 = 216, dư 2 (< 36).', 'Yes! 38 fits one more 36: 36 × 6 = 216, remainder 2 (< 36).') },
              { text: q('Giữ thương 5, dư 38', 'Keep 5, remainder 38'), feedback: q('Số dư không bao giờ được lớn hơn hoặc bằng số chia 36. Con cần điều chỉnh thương thế nào?', 'A remainder can never be greater than or equal to the divisor 36. How should you adjust the quotient?') },
              { text: q('Giảm thương xuống 4', 'Lower quotient to 4'), feedback: q('Giảm thương làm phần dư tăng vọt lên 74, càng sai hơn. Con xem cần đổi thương theo hướng nào nhé.', 'Lowering the quotient makes the remainder jump to 74, which is worse. Think which way to adjust the quotient.') }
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
            prompt: q('Xếp 6 phép thử thương vào đúng ô. Con nhân nhẩm để thử.', 'Sort these 6 trial quotients. Multiply to test each one.'),
            buckets: [
              { id: 'too-big', label: q('Quá to (giảm 1)', 'Too big (−1)') },
              { id: 'ok', label: q('Vừa đúng (dư < số chia)', 'Just right (rem < div)') },
              { id: 'too-small', label: q('Dư nhiều (tăng 1)', 'Too much left (+1)') }
            ],
            items: [
              { text: q('130 : 23, thử 6', '130 ÷ 23, try 6'), bucket: 'too-big', feedback: q('138 > 130, quá to nên phải giảm thương xuống 5.', '138 > 130: too big, so lower to 5.') },
              { text: q('150 : 24, thử 6', '150 ÷ 24, try 6'), bucket: 'ok', feedback: q('150 − 144 = 6 < 24, thương 6 vừa đúng!', '150 − 144 = 6 < 24: 6 is just right!') },
              { text: q('185 : 28, thử 5', '185 ÷ 28, try 5'), bucket: 'too-small', feedback: q('185 − 140 = 45 ≥ 28, còn dư nhiều nên tăng lên 6.', '185 − 140 = 45 ≥ 28: raise to 6.') },
              { text: q('260 : 45, thử 6', '260 ÷ 45, try 6'), bucket: 'too-big', feedback: q('270 > 260, quá to nên phải giảm xuống 5.', '270 > 260: too big, lower to 5.') },
              { text: q('205 : 33, thử 6', '205 ÷ 33, try 6'), bucket: 'ok', feedback: q('205 − 198 = 7 < 33, thương 6 vừa đúng!', '205 − 198 = 7 < 33: 6 is just right!') },
              { text: q('290 : 39, thử 6', '290 ÷ 39, try 6'), bucket: 'too-small', feedback: q('290 − 234 = 56 ≥ 39, còn chia thêm được nên tăng lên 7.', '290 − 234 = 56 ≥ 39: raise to 7.') }
            ],
            explain: q('Nhân thử rồi so với số bị chia: vượt quá thì giảm 1; trừ ra số dư ≥ số chia thì tăng 1; dư bé hơn số chia là đúng.', 'Multiply and compare: over the dividend → −1; remainder ≥ divisor → +1; remainder < divisor → right.')
          },

          { id: 'm4d2-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Biết 335 : 43 = 7 (dư 34). Nếu tăng số bị chia thêm 9 thành 344 thì 344 : 43 ra sao?', 'Given 335 ÷ 43 = 7 (rem 34). If the dividend grows by 9 to 344, what is 344 ÷ 43?'),
            options: [
              { text: q('Thương 8, chia hết', 'Quotient 8, no rem'), correct: true, feedback: q('Chính xác! Phần dư 34 cộng thêm 9 vừa đủ 43, tạo thêm 1 lần chia nữa: 43 × 8 = 344 (dư 0).', 'Right! Remainder 34 plus 9 makes 43, one full extra group: 43 × 8 = 344 (rem 0).') },
              { text: q('Thương 7, còn dư 43', 'Quotient 7, rem 43'), feedback: q('Số dư không được bằng số chia 43! Có 43 thì chia thêm được 1 lần nữa, con tính thương và số dư mới nhé.', 'A remainder cannot equal the divisor 43! With 43 you can divide one more time, so find the new quotient and remainder.') },
              { text: q('Thương 8, còn dư 9', 'Quotient 8, rem 9'), feedback: q('Số 9 thêm vào đã gộp với 34 thành đúng 43 để tăng thương lên 8, không còn dư 9 nữa.', 'The added 9 combined with 34 to make 43 for the 8th group, leaving 0, not 9.') },
              { text: q('Thương 7, còn dư 25', 'Quotient 7, rem 25'), feedback: q('Tăng số bị chia thêm 9 thì phần dư phải tăng thêm chứ không trừ bớt 9. 34 + 9 = 43 nên thương lên 8.', 'Adding 9 to the dividend increases the remainder rather than subtracting 9. 34 + 9 = 43 gives quotient 8.') }
            ],
            explain: q('Vì 34 + 9 = 43 vừa đủ thêm 1 lần số chia nên 344 : 43 = 8 (chia hết).', 'Since 34 + 9 = 43 makes one more full divisor, 344 ÷ 43 = 8 with remainder 0.')
          },

          { id: 'm4d2-p3', type: 'mcq', kind: 'find-error',
            figure: { svg: picErrMinh, alt: q('Bài đặt tính 5 185 chia 17 của Minh ghi thương là 35.', 'Minh’s vertical division 5 185 ÷ 17 writes quotient 35.') },
            prompt: q('Minh tính 5 185 chiếc bút đóng hộp 17 chiếc thì được 35 hộp. Không chia lại, điều nào cho thấy Minh sai?', 'Minh says 5 185 pens in boxes of 17 make 35 boxes. Without dividing again, what shows Minh is wrong?'),
            options: [
              { text: q('35 hộp chỉ chứa 595 chiếc bút', '35 boxes hold only 595 pens'), correct: true, feedback: q('Đúng rồi. 35 × 17 = 595, còn xa mới tới 5 185. Minh quên viết 0 ở thương: đúng là 305 hộp.', 'Yes. 35 × 17 = 595, far from 5 185. Minh left out a 0 in the quotient: it should be 305.') },
              { text: q('Số hộp 35 lớn hơn số chia 17', '35 is bigger than the divisor 17'), feedback: q('Thương lớn hơn số chia là chuyện bình thường, ví dụ 100 : 5 = 20.', 'A quotient can be bigger than the divisor, as in 100 ÷ 5 = 20.') },
              { text: q('Số bút 5 185 là số lẻ', '5 185 is an odd number'), feedback: q('Số lẻ vẫn chia được cho 17. Con thử nhân 35 với 17 xem.', 'An odd number can still be divided by 17. Try 35 times 17.') },
              { text: q('Thương phải có đủ 4 chữ số', 'The quotient must have 4 digits'), feedback: q('Lượt chia đầu lấy 51 chia cho 17, nên thương chỉ có 3 chữ số.', 'The first step divides 51 by 17, so the quotient has only 3 digits.') }
            ],
            explain: q('Nhân ngược để thử: 35 × 17 = 595, bé hơn 5 185 rất nhiều. Thương đúng là 305 vì 305 × 17 = 5 185.', 'Multiply back to check: 35 × 17 = 595, much less than 5 185. The right quotient is 305, since 305 × 17 = 5 185.')
          },

          { id: 'm4d2-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bác thợ đóng 713 bánh quy vào các hộp, mỗi hộp 23 bánh. Đóng được bao nhiêu hộp đầy?', 'A baker packs 713 biscuits into boxes of 23. How many full boxes are made?'),
            answer: 31, tolerance: 0, unit: q('hộp', 'boxes'),
            commonErrors: [
              { value: 30, feedback: q('71 − 69 = 2, hạ 3 được 23, rồi 23 : 23 = 1 nên thương là 31, không phải 30.', '71 − 69 = 2, bring down 3 → 23, and 23 ÷ 23 = 1, so the quotient is 31, not 30.') },
              { value: 32, feedback: q('Thử lại: 32 × 23 = 736 > 713 là quá số bánh có sẵn. Giảm thương xuống 31.', 'Check: 32 × 23 = 736 > 713, too big. Lower the quotient to 31.') },
              { value: 41, feedback: q('Lượt đầu 71 : 23: thử 4 thì 23 × 4 = 92 > 71 (quá to). Phải giảm xuống 3.', 'First step 71 ÷ 23: trying 4 gives 92 > 71 (too big). Lower to 3.') }
            ],
            wrongFeedback: q('Lượt 1: 71 : 23 được 3 (23 × 3 = 69, dư 2). Hạ 3 được 23 rồi chia tiếp cho 23.', 'Step 1: 71 ÷ 23 = 3 (69, rem 2). Bring down 3 to get 23, then divide by 23.'),
            explain: q('713 : 23 = 31 hộp (thử lại: 23 × 31 = 713).', '713 ÷ 23 = 31 boxes (check: 23 × 31 = 713).')
          },

          { id: 'm4d2-p5', type: 'order', kind: 'explain',
            prompt: q('Chia 331 : 47. Con xếp bốn việc theo thứ tự làm.', 'Divide 331 ÷ 47. Put the four steps in order.'),
            items: [
              { text: q('Làm tròn 47 thành 50', 'Round 47 to 50') },
              { text: q('Nhẩm thương thử là 6 rồi nhân 47 × 6', 'Try 6 and multiply 47 × 6') },
              { text: q('Lấy 331 trừ tích đó, còn 49', 'Take that product from 331: 49 is left') },
              { text: q('Tăng thương thêm 1 rồi thử lại', 'Raise the quotient by 1 and test again') }
            ],
            wrongFeedback: q('Ở mỗi việc, con tự hỏi: muốn làm việc này thì phải biết số nào trước?', 'For each step ask: which number must I already have?'),
            explain: q('47 gần 50, nhẩm được 6. 47 × 6 = 282, còn 49, vẫn lấy thêm được một lần 47. Tăng lên 7: 47 × 7 = 329, dư 2.', '47 is near 50, which suggests 6. 47 × 6 = 282 leaves 49, so one more 47 fits. Raise to 7: 47 × 7 = 329, remainder 2.')
          }
        ]
      },

      apply: {
        intro: q('Phép chia cho số có hai chữ số giúp con tính số vé mua được theo quỹ, số thùng hàng và lịch trình mỗi ngày.', 'Dividing by two-digit numbers helps you budget tickets, pack boxes, and plan daily schedules.'),
        questions: [
          { id: 'm4d2-a1', type: 'mcq', kind: 'connect',
            figure: { svg: picConnectA1, alt: q('Hai quyển vở: Lan ghi 33 dư 10, Huy ghi 32 dư 35.', 'Two notebooks: Lan writes 33 rem 10, Huy writes 32 rem 35.') },
            prompt: q('Lan ghi 835 : 25 = 33 (dư 10). Huy ghi 835 : 25 = 32 (dư 35). Thử lại cả hai đều ra 835. Ai đúng?', 'Lan writes 835 ÷ 25 = 33 (rem 10). Huy writes 835 ÷ 25 = 32 (rem 35). Both check to 835. Who is right?'),
            options: [
              { text: q('Lan', 'Lan'), correct: true, feedback: q('Đúng rồi. Số dư 10 bé hơn 25 nên không chia thêm được nữa.', 'Yes. The remainder 10 is less than 25, so no more 25s fit.') },
              { text: q('Huy', 'Huy'), feedback: q('Còn dư 35 thì có lấy thêm được một lần 25 không?', 'With 35 left, can you take out one more 25?') },
              { text: q('Cả hai bạn', 'Both of them'), feedback: q('Thử lại ra 835 là chưa đủ. Con xem thêm số dư của mỗi bạn.', 'Checking to 835 is not enough. Look at each remainder too.') },
              { text: q('Không bạn nào', 'Neither of them'), feedback: q('Con thử lại bài của Lan: 33 × 25 + 10 bằng bao nhiêu?', 'Check Lan’s work: what is 33 × 25 + 10?') }
            ],
            explain: q('Hai phép thử lại đều ra 835, nhưng số dư phải bé hơn số chia. 10 < 25 còn 35 > 25, nên chỉ Lan đúng.', 'Both check to 835, but the remainder must be less than the divisor. 10 < 25 while 35 > 25, so only Lan is right.')
          },

          { id: 'm4d2-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Khối 4 và 5 có 670 bạn đi tham quan, mỗi xe chở tối đa 46 bạn. Cần ít nhất mấy xe?', '670 students go on a trip, and each bus holds at most 46. What is the fewest buses needed?'),
            options: [
              { text: q('15 xe buýt', '15 buses'), correct: true, feedback: q('Chính xác! 670 : 46 = 14 (dư 26 bạn). Vì không thể bỏ lại 26 bạn nên phải thuê thêm 1 xe nữa, tổng cộng 15 xe.', 'Right! 670 ÷ 46 = 14 r 26. Those 26 students still need a bus, so round up by 1 to 15 buses.') },
              { text: q('14 xe buýt', '14 buses'), feedback: q('14 xe chỉ chở được 14 × 46 = 644 bạn, sẽ bị bỏ lại 26 bạn! Bài chở người luôn phải thêm 1 xe cho phần dư.', '14 buses carry only 14 × 46 = 644 students, leaving 26 behind! Carrying people always needs 1 extra bus for a remainder.') },
              { text: q('13 xe buýt', '13 buses'), feedback: q('13 xe chỉ chở 13 × 46 = 598 bạn, còn dư 72 bạn. Con tính xem cần thêm mấy xe nữa nhé.', '13 buses only carry 13 × 46 = 598 students, leaving 72 behind. Work out how many more buses are needed.') },
              { text: q('16 xe buýt', '16 buses'), feedback: q('Chia đúng 670 : 46 = 14 dư 26, chỉ cần thêm 1 xe cho 26 bạn dư thôi. Con cộng lại số xe nhé.', '670 ÷ 46 = 14 remainder 26, so you only need 1 extra bus for the remaining 26 students. Add the buses again.') }
            ],
            explain: q('670 : 46 = 14 (dư 26). Vì 26 bạn còn dư vẫn cần xe nên trường phải làm tròn lên: 14 + 1 = 15 xe.', '670 ÷ 46 = 14 r 26. Since the remaining 26 students need a bus, round up to 14 + 1 = 15 buses.')
          },

          { id: 'm4d2-a3', type: 'numeric', kind: 'real-world',
            prompt: q('Đoàn đạp xe đi đều 882 km trong 21 ngày để kịp lễ tổng kết. Mỗi ngày đoàn đi bao nhiêu km?', 'A cycling group rides 882 km evenly over 21 days. How many km do they ride each day?'),
            answer: 42, tolerance: 0, unit: q('km', 'km'),
            commonErrors: [
              { value: 40, feedback: q('21 × 40 = 840 km, còn dư 42 km ≥ 21 nên phải tăng thương thêm 2 thành 42 km/ngày.', '21 × 40 = 840 km leaves 42 km ≥ 21, so raise the quotient by 2 to 42 km/day.') },
              { value: 41, feedback: q('Thử lại: 21 × 41 = 861 km, vẫn còn thiếu 21 km (đủ chia thêm 1 km mỗi ngày).', 'Check: 21 × 41 = 861 km, still 21 km short (1 more km per day).') },
              { value: 402, feedback: q('88 : 21 = 4 dư 4, hạ 2 thành 42 chia ngay được 2 (không có lượt hạ nào bé hơn 21).', '88 ÷ 21 = 4 r 4; bring down 2 → 42 ÷ 21 = 2 right away, no 0 in the middle.') }
            ],
            wrongFeedback: q('Đặt tính 882 : 21: lấy 88 chia 21 được 4 (dư 4), hạ 2 được 42 rồi chia tiếp cho 21.', 'Compute 882 ÷ 21: 88 ÷ 21 = 4 (rem 4), bring down 2 → 42 ÷ 21.'),
            explain: q('882 : 21 = 42 km/ngày (thử lại: 42 × 21 = 882 km).', '882 ÷ 21 = 42 km/day (check: 42 × 21 = 882 km).')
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
