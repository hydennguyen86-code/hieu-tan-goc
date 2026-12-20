/* Lesson: m4-flag-gaps — Dây cờ ngày hội: số cờ, khoảng hở và độ dài dây
 * Liên môn: Toán 4 (Bài 4 & 5 — KNTT, biểu thức chứa chữ & bài toán nhiều bước tính) × Thủ công.
 * Giới hạn visual-first YOUNG (lớp 3–5): chain <= 14 từ, callout <= 32 từ, check <= 22 từ, keyPoint <= 8 từ.
 * Luật 77: mọi SVG dùng viewBox 400, size 21 (>= 18.8 px trên điện thoại 390 px).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function opt(vi, en, correct, feedback) {
    return { text: { vi: vi, en: en }, correct: !!correct, feedback: feedback };
  }

  function hookSvg() {
    // 4 flags (12 cm each), 3 gaps (5 cm each), 2 ends (10 cm each) -> total 83 cm
    // Scale 4 px/cm: 83 cm -> 332 px, x = 34..366
    var scale = 4, x0 = 34;
    function xOf(cm) { return +(x0 + cm * scale).toFixed(1); }
    var flags = [];
    var pos = 10;
    for (var i = 0; i < 4; i++) {
      var x1 = xOf(pos), x2 = xOf(pos + 12), xm = +((x1 + x2) / 2).toFixed(1);
      flags.push('<polygon points="' + x1 + ',94 ' + x2 + ',94 ' + xm + ',142" fill="' + (i % 2 === 0 ? '#0ea5e9' : '#f59e0b') + '" stroke="#0f172a" stroke-width="1.5"/>');
      pos += 12;
      if (i < 3) {
        flags.push('<line x1="' + x2 + '" y1="108" x2="' + xOf(pos + 5) + '" y2="108" stroke="#15803d" stroke-width="3"/>');
        pos += 5;
      }
    }
    return [
      '<svg viewBox="0 0 400 228" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="220" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>',
      T(200, 28, '4 cờ rộng 12 cm · hở 5 cm', '4 flags 12 cm wide · gap 5 cm', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<line x1="34" y1="94" x2="366" y2="94" stroke="#0f172a" stroke-width="3.5"/>',
      '<circle cx="34" cy="94" r="5" fill="#0f172a"/>',
      '<circle cx="366" cy="94" r="5" fill="#0f172a"/>',
      T(54, 74, 'Đầu 10', 'End 10', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      T(346, 74, 'Đầu 10', 'End 10', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      flags.join(''),
      T(200, 178, 'Có mấy khoảng hở ở giữa?', 'How many internal gaps?', { size: 21, anchor: 'middle', fill: '#15803d', weight: '700' }),
      T(200, 208, 'Tổng dây cần dài mấy cm?', 'Total rope needed (cm)?', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '</svg>'
    ].join('');
  }

  function whyCard1Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '1. n lá cờ có n − 1 khoảng hở', '1. n flags have n − 1 gaps', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="68" width="146" height="96" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(89, 106, 'n lá cờ', 'n flags', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(89, 142, '1 cờ → 0 hở', '1 flag → 0 gap', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '<line x1="168" y1="116" x2="214" y2="116" stroke="#0284c7" stroke-width="3"/>',
      '<polygon points="214,109 226,116 214,123" fill="#0284c7"/>',
      T(192, 92, '− 1', '− 1', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '<rect x="232" y="68" width="152" height="96" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(308, 106, 'n − 1 hở', 'n − 1 gaps', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(308, 142, 'nằm ở giữa', 'inside only', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function whyCard2Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '2. Cộng đủ 3 phần của dây', '2. Add all 3 rope parts', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="14" y="68" width="106" height="86" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(67, 102, 'n cờ', 'n flags', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(67, 134, 'n × w', 'n × w', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      T(134, 118, '+', '+', { size: 21, anchor: 'middle', fill: '#334155', weight: '700' }),
      '<rect x="148" y="68" width="110" height="86" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(203, 102, 'n − 1 hở', 'n − 1 gaps', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      T(203, 134, '(n−1) × g', '(n−1) × g', { size: 21, anchor: 'middle', fill: '#b45309', weight: '600' }),
      T(272, 118, '+', '+', { size: 21, anchor: 'middle', fill: '#334155', weight: '700' }),
      '<rect x="286" y="68" width="100" height="86" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(336, 102, '2 đầu', '2 ends', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(336, 134, '2 × e', '2 × e', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      T(200, 194, 'Đừng quên 2 đầu buộc dây!', 'Do not forget both ends!', { size: 21, anchor: 'middle', fill: '#15803d', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function whyCard3Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '3. So với cuộn dây có sẵn', '3. Compare with available rope', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="68" width="146" height="96" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(89, 106, 'Dây cần', 'Needed', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(89, 142, 'L (cm)', 'L (cm)', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '<line x1="168" y1="116" x2="214" y2="116" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="214,109 226,116 214,123" fill="#15803d"/>',
      T(192, 92, 'So', 'vs', { size: 21, anchor: 'middle', fill: '#15803d', weight: '700' }),
      '<rect x="232" y="68" width="152" height="96" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(308, 106, 'Dây có sẵn', 'Rope on hand', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(308, 142, 'dư hay thiếu', 'spare / short', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function connectP2Svg() {
    // 5 flags (10 cm), 4 gaps (4 cm), 2 ends (7 cm) -> total 80 cm
    // Scale 4.2 px/cm -> 336 px, x = 32..368
    var scale = 4.2, x0 = 32;
    function xOf(cm) { return +(x0 + cm * scale).toFixed(1); }
    var flags = [];
    var pos = 7;
    for (var i = 0; i < 5; i++) {
      var x1 = xOf(pos), x2 = xOf(pos + 10), xm = +((x1 + x2) / 2).toFixed(1);
      flags.push('<polygon points="' + x1 + ',94 ' + x2 + ',94 ' + xm + ',140" fill="' + (i % 2 === 0 ? '#0ea5e9' : '#f59e0b') + '" stroke="#0f172a" stroke-width="1.5"/>');
      pos += 10;
      if (i < 4) {
        flags.push('<line x1="' + x2 + '" y1="108" x2="' + xOf(pos + 4) + '" y2="108" stroke="#15803d" stroke-width="3"/>');
        pos += 4;
      }
    }
    return [
      '<svg viewBox="0 0 400 228" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="220" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '5 cờ (10 cm), hở 4 cm, đầu 7 cm', '5 flags (10 cm), gap 4, end 7', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<line x1="32" y1="94" x2="368" y2="94" stroke="#0f172a" stroke-width="3.5"/>',
      '<circle cx="32" cy="94" r="5" fill="#0f172a"/>',
      '<circle cx="368" cy="94" r="5" fill="#0f172a"/>',
      T(50, 74, '7 cm', '7 cm', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      T(350, 74, '7 cm', '7 cm', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      flags.join(''),
      T(200, 184, '5 cờ + 4 khoảng hở + 2 đầu', '5 flags + 4 gaps + 2 ends', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      T(200, 212, 'Tổng chiều dài dây là mấy cm?', 'What is the total rope length?', { size: 21, anchor: 'middle', fill: '#15803d', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function summarySvg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>',
      T(200, 28, 'Sơ đồ tính độ dài dây cờ', 'Bunting rope length map', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<rect x="14" y="68" width="102" height="84" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>',
      T(65, 100, 'Số cờ n', 'n flags', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(65, 134, 'n − 1 hở', 'n − 1 gaps', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      '<line x1="120" y1="110" x2="148" y2="110" stroke="#d97706" stroke-width="3"/>',
      '<polygon points="148,103 158,110 148,117" fill="#d97706"/>',
      '<rect x="162" y="68" width="102" height="84" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(213, 100, 'Cộng 3', 'Add 3', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      T(213, 134, 'phần', 'parts', { size: 21, anchor: 'middle', fill: '#b45309', weight: '600' }),
      '<line x1="268" y1="110" x2="294" y2="110" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="294,103 304,110 294,117" fill="#15803d"/>',
      '<rect x="308" y="68" width="80" height="84" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(348, 100, 'So dây', 'Check', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(348, 134, 'đủ?', 'fit?', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      T(200, 194, 'Đếm khoảng hở trước, rồi mới cộng', 'Count gaps first, then add', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function kpSvg(titleVi, titleEn, subVi, subEn, bg, stroke) {
    return [
      '<svg viewBox="0 0 400 130" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="6" y="6" width="388" height="118" rx="12" fill="' + bg + '" stroke="' + stroke + '" stroke-width="2"/>',
      T(200, 44, titleVi, titleEn, { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      T(200, 92, subVi, subEn, { size: 21, anchor: 'middle', fill: '#334155', weight: '600' }),
      '</svg>'
    ].join('');
  }

  KL.registerLesson({
    id: 'm4-flag-gaps',
    version: 1,
    minutes: 20,
    grade: 4,
    subject: 'math',
    summary: q(
      'Tính chiều dài dây cờ ngày hội từ bề rộng cờ, số khoảng hở bên trong (n − 1) và hai đầu dây buộc, kể cả trường hợp 1 lá cờ, rồi kiểm dây đủ hay thiếu.',
      'Calculate festival bunting rope length from flag width, internal gaps (n − 1), and both tie-off ends—including 1 flag—then check if your rope is enough or short.'
    ),
    terms: [
      { vi: 'khoảng hở bên trong', en: 'internal gap', note: q('đoạn dây trống nằm giữa hai lá cờ kề nhau; n lá cờ luôn có n − 1 khoảng hở', 'the empty rope span between two adjacent flags; n flags always have n − 1 gaps') },
      { vi: 'phần chừa hai đầu dây', en: 'rope end margins', note: q('hai đoạn dây trống ở đầu trái và đầu phải để buộc dây cờ (2 × e)', 'the two spare rope ends on the left and right for tying (2 × e)') },
      { vi: 'chiều dài dây cần dùng', en: 'total rope needed', note: q('tổng 3 phần: chiều rộng n lá cờ + (n − 1) khoảng hở + 2 đầu dây buộc', 'sum of 3 parts: n flag widths + (n − 1) gaps + 2 end margins') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Số cây và số khoảng cách có giống nhau không?', 'Trees vs. gaps: the tree-planting problem (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Tr14V9CkB4E' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Fencepost problem gaps and intervals grade 4 math (tiếng Anh)', 'Fencepost problem gaps and intervals grade 4 math (English)'), url: search('fencepost problem gaps between objects grade 4 math') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giả sử em làm dây cờ ngày hội: mỗi lá cờ rộng 12 cm, khoảng hở giữa hai cờ là 5 cm, và chừa mỗi đầu dây 10 cm để buộc.',
          'Suppose you make festival bunting: each flag is 12 cm wide, the gap between flags is 5 cm, and each end leaves 10 cm for tying.'
        ),
        prompt: q(
          'Để treo 4 lá cờ như hình trên, có mấy khoảng hở ở giữa và cần tất cả bao nhiêu cm dây?',
          'To hang 4 flags as shown, how many internal gaps are there and how many cm of rope are needed?'
        ),
        figure: {
          svg: hookSvg(),
          alt: q('Dây cờ gồm 4 lá cờ rộng 12 cm, 3 khoảng hở 5 cm và 2 đầu dây mỗi đầu 10 cm.', 'Bunting rope with 4 flags of 12 cm, 3 gaps of 5 cm, and 2 ends of 10 cm each.')
        },
        options: [
          opt('4 khoảng hở và cần 88 cm dây', '4 gaps and 88 cm of rope', false, q('4 lá cờ chỉ có 3 khoảng hở nằm giữa các cờ, nên dây là 48 + 15 + 20 = 83 cm.', '4 flags have only 3 internal gaps, giving 48 + 15 + 20 = 83 cm.')),
          opt('3 khoảng hở và cần 83 cm dây', '3 gaps and 83 cm of rope', true, q('Đúng! 4 cờ có 3 khoảng hở: 4×12 + 3×5 + 2×10 = 48 + 15 + 20 = 83 cm.', 'Right! 4 flags have 3 gaps: 4×12 + 3×5 + 2×10 = 48 + 15 + 20 = 83 cm.')),
          opt('3 khoảng hở và cần 63 cm dây', '3 gaps and 63 cm of rope', false, q('63 cm mới tính cờ và khoảng hở (48 + 15), còn thiếu 2 đầu dây buộc (2 × 10 = 20 cm).', '63 cm counts flags and gaps (48 + 15) but omits both 10 cm ends (20 cm).')),
          opt('3 khoảng hở và cần 73 cm dây', '3 gaps and 73 cm of rope', false, q('Dây có 2 đầu buộc (trái và phải): 2 × 10 = 20 cm, nên tổng là 63 + 20 = 83 cm.', 'There are 2 rope ends (left and right): 2 × 10 = 20 cm, totaling 83 cm.'))
        ],
        answer: 1,
        reveal: q(
          '4 lá cờ có 4 − 1 = 3 khoảng hở ở giữa. Cộng đủ 3 phần: 4×12 + 3×5 + 2×10 = 48 + 15 + 20 = 83 cm.',
          '4 flags have 4 − 1 = 3 internal gaps. Adding all 3 parts: 4×12 + 3×5 + 2×10 = 48 + 15 + 20 = 83 cm.'
        )
      },

      explore: {
        intro: q(
          'Đi đủ 4 chặng: Dự đoán → Đổi số cờ (gồm cả 5 cờ và 1 cờ) và khoảng hở so với dây 100 cm → Giải thích → Tự giải bài mới.',
          'Complete all 4 stages: Predict → Vary flag count (including 5 and 1 flag) and gap vs a 100 cm rope → Explain → Solve a new case.'
        ),
        widget: 'm4-flag-gaps/bunting-string',
        tasks: [
          { id: 'predict', auto: true, text: q('Dự đoán dây 100 cm có đủ treo 5 cờ (w = 15, g = 5, e = 10 cm) không.', 'Predict whether a 100 cm rope fits 5 flags (w = 15, g = 5, e = 10 cm).') },
          { id: 'try', auto: true, text: q('Thử cả 5 cờ (đối chiếu dự đoán) và 1 cờ (thấy 0 khoảng hở bên trong).', 'Test both 5 flags (check prediction) and 1 flag (see 0 internal gaps).') },
          { id: 'explain', auto: true, text: q('Giải thích vì sao n lá cờ luôn có n − 1 khoảng hở (1 cờ có 0 khoảng hở).', 'Explain why n flags always have n − 1 gaps (1 flag has 0 gaps).') },
          { id: 'solve', auto: true, text: q('Tự tính dây cần cho 5 cờ (w = 16, g = 6, e = 12) và kiểm với dây 120 cm.', 'Compute rope needed for 5 flags (w = 16, g = 6, e = 12) and test against 120 cm.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba bước tính chiều dài dây cờ ngày hội', 'Three steps to compute festival bunting length'),
            items: [
              {
                svg: whyCard1Svg(),
                alt: q('n lá cờ có n trừ 1 khoảng hở ở giữa; 1 lá cờ có 0 khoảng hở.', 'n flags have n minus 1 internal gaps; 1 flag has 0 gaps.'),
                text: q('n lá cờ có n − 1 khoảng hở (1 cờ: 0 hở).', 'n flags have n − 1 gaps (1 flag: 0 gaps).')
              },
              {
                svg: whyCard2Svg(),
                alt: q('Cộng đủ 3 phần: n cờ, n trừ 1 khoảng hở và 2 đầu dây.', 'Add all 3 parts: n flags, n minus 1 gaps, and 2 ends.'),
                text: q('Cộng đủ 3 phần: cờ, khoảng hở và 2 đầu dây.', 'Add all 3 parts: flags, gaps, and 2 ends.')
              },
              {
                svg: whyCard3Svg(),
                alt: q('So sánh tổng dây cần dùng với dây có sẵn để biết dư hay thiếu.', 'Compare total needed rope with available rope for spare or short.'),
                text: q('So dây cần với dây sẵn để biết dư hay thiếu.', 'Compare needed rope to stock to see spare or short.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Ghi chú: Số đo dây cờ là ví dụ giả sử, vận dụng biểu thức chứa chữ (Chương trình 2018, lớp 4; bài m4-expressions).',
              'Note: Flag sizes are assumed examples applying letter expressions (2018 curriculum, grade 4; see m4-expressions).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'm4fg-w1',
              type: 'mcq',
              prompt: q(
                'Treo 6 lá cờ thẳng hàng thì có bao nhiêu khoảng hở bên trong giữa các lá cờ?',
                'When 6 flags hang in a row, how many internal gaps sit between them?'
              ),
              options: [
                opt('6 khoảng hở bằng đúng số cờ', '6 gaps equal to the flags', false, q('Khoảng hở nằm giữa hai cờ kề nhau nên số khoảng hở ít hơn số cờ 1 đơn vị: 6 − 1 = 5.', 'Gaps sit between adjacent flags, so there is 1 fewer gap than flags: 6 − 1 = 5.')),
                opt('5 khoảng hở (lấy 6 trừ 1)', '5 gaps (6 minus 1)', true, q('Đúng! 6 lá cờ kề nhau tạo thành 6 − 1 = 5 khoảng hở ở giữa.', 'Correct! 6 flags in a row create 6 − 1 = 5 internal gaps.')),
                opt('7 khoảng hở vì thêm hai đầu', '7 gaps counting both ends', false, q('Hai đầu buộc dây tính riêng (2 × e), không gọi là khoảng hở bên trong.', 'The two tie-off ends are counted separately (2 × e), not as internal gaps.')),
                opt('4 khoảng hở (lấy 6 trừ 2)', '4 gaps (6 minus 2)', false, q('Đếm từ cờ 1 đến cờ 6 có đúng 5 khe giữa: 1–2, 2–3, 3–4, 4–5, 5–6.', 'Counting spaces between flags 1 to 6 gives 5 gaps: 1–2, 2–3, 3–4, 4–5, 5–6.'))
              ],
              explain: q('Mỗi khoảng hở nằm giữa 2 cờ kề nhau nên 6 cờ có 6 − 1 = 5 khoảng hở bên trong.', 'Each gap lies between two adjacent flags, so 6 flags have 6 − 1 = 5 internal gaps.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm4fg-w2',
              type: 'mcq',
              prompt: q(
                'Chỉ treo 1 lá cờ rộng 18 cm, chừa mỗi đầu dây 9 cm thì cần bao nhiêu cm dây?',
                'Hanging 1 flag (18 cm wide) with 9 cm at each end needs how many cm of rope?'
              ),
              options: [
                opt('27 cm vì chỉ cộng 1 đầu dây', '27 cm adding only one end', false, q('Dây có 2 đầu buộc (trái và phải): 2 × 9 = 18 cm, nên tổng là 18 + 18 = 36 cm.', 'There are 2 ends (left and right): 2 × 9 = 18 cm, so total is 18 + 18 = 36 cm.')),
                opt('36 cm (18 + 0 khoảng hở + 18)', '36 cm (18 + 0 gaps + 18)', true, q('Chuẩn! 1 lá cờ có 0 khoảng hở bên trong, chỉ cộng cờ và 2 đầu: 18 + 2 × 9 = 36 cm.', 'Spot on! 1 flag has 0 internal gaps, so total is 18 + 2 × 9 = 36 cm.')),
                opt('18 cm vì không có khoảng hở', '18 cm since there are no gaps', false, q('Không có khoảng hở nhưng vẫn cần 2 đầu dây buộc (2 × 9 = 18 cm), tổng 36 cm.', 'Zero gaps still leaves 2 tie-off ends (2 × 9 = 18 cm), totaling 36 cm.')),
                opt('45 cm vì cộng thêm 1 khoảng hở', '45 cm adding an extra gap', false, q('Chỉ có 1 lá cờ nên không có cặp cờ nào kề nhau → 0 khoảng hở bên trong.', 'With only 1 flag, there are no adjacent pairs → 0 internal gaps.'))
              ],
              explain: q('1 lá cờ có 1 − 1 = 0 khoảng hở bên trong, nên dây cần là 18 + 0 + 2 × 9 = 36 cm.', '1 flag has 1 − 1 = 0 internal gaps, so rope needed is 18 + 0 + 2 × 9 = 36 cm.')
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: summarySvg(),
          alt: q('Sơ đồ tổng hợp: n cờ có n − 1 khoảng hở, cộng 3 phần rồi so với dây có sẵn.', 'Summary map: n flags give n − 1 gaps, sum 3 parts, then check against rope stock.')
        },
        keyPoints: [
          {
            svg: kpSvg('n cờ → n − 1 khoảng hở', 'n flags → n − 1 gaps', 'Hở nằm giữa 2 cờ kề nhau', 'Gaps sit between neighbours', '#e0f2fe', '#0284c7'),
            alt: q('n lá cờ có n − 1 khoảng hở giữa các cờ kề nhau.', 'n flags have n − 1 gaps between neighbours.'),
            text: q('n lá cờ có (n−1) khoảng hở.', 'n flags have n − 1 gaps.')
          },
          {
            svg: kpSvg('L = n×w + (n−1)×g + 2×e', 'L = n×w + (n−1)×g + 2×e', 'Cộng đủ cờ, hở và 2 đầu', 'Add flags, gaps, and 2 ends', '#fef3c7', '#d97706'),
            alt: q('Công thức cộng đủ 3 phần: cờ, khoảng hở và 2 đầu dây.', 'Formula summing 3 parts: flags, gaps, and 2 ends.'),
            text: q('Cộng đủ cờ, khoảng hở và 2 đầu.', 'Add flags, gaps, and both ends.')
          },
          {
            svg: kpSvg('So dây cần với dây có sẵn', 'Compare needed vs available', 'Biết ngay dây dư hay thiếu', 'Check spare or short rope', '#dcfce7', '#15803d'),
            alt: q('So dây cần dùng với dây có sẵn để kiểm đủ hay thiếu.', 'Compare needed rope with stock to check fit.'),
            text: q('So dây cần với dây sẵn để kiểm.', 'Compare needed rope with stock.')
          }
        ],
        links: [
          { lesson: 'm4-expressions', note: q('Ôn cách tính giá trị biểu thức chứa chữ khi thay số.', 'Review evaluating expressions with letters by substitution.') },
          { lesson: 'm3-measure', note: q('Ôn đơn vị đo độ dài cm và cách ước lượng độ dài.', 'Review cm length units and length estimation.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm4fg-p1',
            kind: 'compute',
            type: 'numeric',
            skills: ['compute', 'concept'],
            prompt: q(
              'Giả sử mỗi lá cờ rộng 14 cm, khoảng hở giữa hai cờ là 4 cm và chừa mỗi đầu dây 11 cm. Để treo 6 lá cờ cần tất cả bao nhiêu cm dây?',
              'Suppose each flag is 14 cm wide, the gap is 4 cm, and each rope end leaves 11 cm. How many cm of rope are needed for 6 flags?'
            ),
            answer: 126,
            unit: q('cm', 'cm'),
            tolerance: 0,
            wrongFeedback: q('6 cờ có 5 khoảng hở và 2 đầu dây: 6×14 + 5×4 + 2×11 = 84 + 20 + 22 = 126 cm.', '6 flags have 5 gaps and 2 ends: 6×14 + 5×4 + 2×11 = 84 + 20 + 22 = 126 cm.'),
            explain: q('Tổng độ dài dây = 6×14 + (6 − 1)×4 + 2×11 = 84 + 20 + 22 = 126 cm.', 'Total rope = 6×14 + (6 − 1)×4 + 2×11 = 84 + 20 + 22 = 126 cm.')
          },
          {
            id: 'm4fg-p2',
            kind: 'connect',
            type: 'mcq',
            skills: ['visual', 'compute'],
            figure: {
              svg: connectP2Svg(),
              alt: q('Dây cờ gồm 5 lá cờ rộng 10 cm, 4 khoảng hở 4 cm và 2 đầu dây mỗi đầu 7 cm.', 'Bunting with 5 flags of 10 cm, 4 gaps of 4 cm, and 2 ends of 7 cm each.')
            },
            prompt: q(
              'Quan sát sơ đồ dây cờ ở trên (5 cờ rộng 10 cm, hở 4 cm, mỗi đầu 7 cm): tổng chiều dài dây là bao nhiêu cm?',
              'Look at the bunting diagram above (5 flags of 10 cm, 4 cm gap, 7 cm each end): what is the total rope length?'
            ),
            options: [
              opt('84 cm vì tính 5 khoảng hở thay vì 4', '84 cm counting 5 gaps instead of 4', false, q('5 lá cờ chỉ có 4 khoảng hở ở giữa: 50 + 16 + 14 = 80 cm.', '5 flags have only 4 internal gaps: 50 + 16 + 14 = 80 cm.')),
              opt('80 cm (5×10 + 4×4 + 2×7)', '80 cm (5×10 + 4×4 + 2×7)', true, q('Đúng! 5 cờ = 50 cm, 4 khoảng hở = 16 cm, 2 đầu = 14 cm → tổng 80 cm.', 'Right! 5 flags = 50 cm, 4 gaps = 16 cm, 2 ends = 14 cm → 80 cm total.')),
              opt('73 cm vì chỉ cộng 1 đầu dây 7 cm', '73 cm adding only one 7 cm end', false, q('Phải cộng cả hai đầu dây buộc (2 × 7 = 14 cm), nên tổng là 80 cm.', 'Both tie-off ends must be added (2 × 7 = 14 cm), giving 80 cm.')),
              opt('66 cm vì bỏ quên cả hai đầu dây', '66 cm omitting both rope ends', false, q('66 cm chỉ là phần cờ và khoảng hở; cộng thêm 2 đầu dây 14 cm ra 80 cm.', '66 cm is flags and gaps only; adding 14 cm for both ends gives 80 cm.'))
            ],
            explain: q('5 cờ có 4 khoảng hở: 5×10 + 4×4 + 2×7 = 50 + 16 + 14 = 80 cm.', '5 flags have 4 gaps: 5×10 + 4×4 + 2×7 = 50 + 16 + 14 = 80 cm.'),
            variants: [
              {
                prompt: q(
                  'Cũng với kích thước trên (w = 10 cm, g = 4 cm, e = 7 cm), nếu tháo bớt 1 lá cờ để còn 4 lá cờ thì dây ngắn đi mấy cm và còn dài bao nhiêu?',
                  'With the same sizes (w = 10 cm, g = 4 cm, e = 7 cm), removing 1 flag to leave 4 flags shortens the rope by how much and leaves what length?'
                ),
                options: [
                  opt('Ngắn đi 14 cm (1 cờ + 1 hở), còn 66 cm', 'Shortens by 14 cm (1 flag + 1 gap), leaving 66 cm', true, q('Chính xác! Bớt 1 cờ đồng thời bớt 1 khoảng hở (10 + 4 = 14 cm): 80 − 14 = 66 cm.', 'Exact! Dropping 1 flag also drops 1 gap (10 + 4 = 14 cm): 80 − 14 = 66 cm.')),
                  opt('Ngắn đi 10 cm (chỉ bớt 1 cờ), còn 70 cm', 'Shortens by 10 cm (1 flag only), leaving 70 cm', false, q('Từ 5 cờ xuống 4 cờ, số khoảng hở cũng giảm từ 4 xuống 3 (bớt thêm 4 cm).', 'Going from 5 to 4 flags also drops gaps from 4 to 3 (saving 4 cm more).')),
                  opt('Ngắn đi 4 cm (chỉ bớt 1 hở), còn 76 cm', 'Shortens by 4 cm (1 gap only), leaving 76 cm', false, q('Bớt đi cả bề rộng 1 lá cờ (10 cm) lẫn 1 khoảng hở (4 cm), tổng 14 cm.', 'Both 1 flag width (10 cm) and 1 gap (4 cm) are removed, totaling 14 cm.')),
                  opt('Ngắn đi 21 cm (1 cờ + 1 hở + 1 đầu), còn 59 cm', 'Shortens by 21 cm (flag + gap + end), leaving 59 cm', false, q('Hai đầu dây buộc vẫn giữ nguyên 2 × 7 = 14 cm, không bị mất đi.', 'Both tie-off ends remain 2 × 7 = 14 cm and are not removed.'))
                ],
                explain: q('4 cờ có 3 khoảng hở: 4×10 + 3×4 + 2×7 = 40 + 12 + 14 = 66 cm (ngắn đi 80 − 66 = 14 cm).', '4 flags have 3 gaps: 4×10 + 3×4 + 2×7 = 66 cm (shorter by 14 cm).')
              }
            ]
          },
          {
            id: 'm4fg-p3',
            kind: 'find-error',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q(
              'Bạn Hà treo 7 lá cờ (mỗi cờ 10 cm, hở 5 cm, chừa mỗi đầu 8 cm) rồi tính: 7×10 + 7×5 + 8 = 113 cm. Bạn Hà sai ở điểm nào?',
              'Ha hangs 7 flags (10 cm wide, 5 cm gap, 8 cm each end) and writes: 7×10 + 7×5 + 8 = 113 cm. Where is Ha wrong?'
            ),
            options: [
              opt('Hà tính nhầm 7×10 + 7×5 + 8; kết quả phải là 123 cm', 'Ha miscalculated the arithmetic; it should be 123 cm', false, q('Phép tính 70 + 35 + 8 = 113 đúng số học nhưng sai công thức: thừa 1 khoảng hở và thiếu 1 đầu dây.', '70 + 35 + 8 = 113 is fine arithmetically, but the formula has 1 extra gap and misses 1 end.')),
              opt('Sai 2 chỗ: 7 cờ chỉ có 6 hở và phải cộng 2 đầu (đúng 116 cm)', '2 errors: 7 flags have 6 gaps and 2 ends (true is 116 cm)', true, q('Đúng! Phải là 7×10 + 6×5 + 2×8 = 70 + 30 + 16 = 116 cm.', 'Right! It should be 7×10 + 6×5 + 2×8 = 70 + 30 + 16 = 116 cm.')),
              opt('Hà chỉ thiếu 1 đầu dây 8 cm, còn 7 khoảng hở là đúng', 'Ha only missed 1 end of 8 cm; 7 gaps is right', false, q('7 lá cờ chỉ có 7 − 1 = 6 khoảng hở bên trong, không phải 7.', '7 flags have only 7 − 1 = 6 internal gaps, not 7.')),
              opt('Hà chỉ thừa 1 khoảng hở 5 cm, còn 1 đầu dây 8 cm là đủ', 'Ha only added 1 extra gap; 1 end of 8 cm is enough', false, q('Dây cờ cần chừa cả hai đầu (trái và phải), tức là 2 × 8 = 16 cm.', 'The rope leaves margins on both ends (left and right), so 2 × 8 = 16 cm.'))
            ],
            explain: q('7 cờ có 6 khoảng hở và 2 đầu dây: 7×10 + 6×5 + 2×8 = 70 + 30 + 16 = 116 cm.', '7 flags have 6 gaps and 2 ends: 7×10 + 6×5 + 2×8 = 116 cm.')
          },
          {
            id: 'm4fg-p4',
            kind: 'what-if',
            type: 'mcq',
            skills: ['reason', 'compute'],
            prompt: q(
              'Dây cờ đang có 4 lá cờ (w = 15 cm, g = 5 cm, e = 12 cm, tổng 99 cm). Nếu tăng khoảng hở từ 5 cm lên 9 cm (giữ nguyên số cờ và 2 đầu), dây phải dài thêm mấy cm?',
              'A bunting has 4 flags (w = 15 cm, g = 5 cm, e = 12 cm, total 99 cm). If the gap increases from 5 cm to 9 cm (same flags and ends), how much longer must the rope be?'
            ),
            options: [
              opt('Dài thêm 16 cm vì có 4 lá cờ (4 × 4)', '16 cm longer for 4 flags (4 × 4)', false, q('4 lá cờ chỉ có 3 khoảng hở bên trong, nên dây chỉ tăng 3 × 4 = 12 cm.', '4 flags have only 3 internal gaps, so rope grows by 3 × 4 = 12 cm.')),
              opt('Dài thêm 12 cm vì 3 khoảng hở, mỗi hở tăng 4 cm', '12 cm longer since 3 gaps each grow by 4 cm', true, q('Đúng! 4 cờ có 3 khoảng hở; mỗi khoảng hở tăng 9 − 5 = 4 cm nên tăng 3 × 4 = 12 cm (thành 111 cm).', 'Right! 4 flags have 3 gaps; each grows by 4 cm, adding 3 × 4 = 12 cm (to 111 cm).')),
              opt('Dài thêm 4 cm vì khoảng hở tăng thêm 4 cm', '4 cm longer because the gap grew by 4 cm', false, q('Có tới 3 khoảng hở cùng tăng 4 cm, nên tổng tăng là 3 × 4 = 12 cm.', 'All 3 gaps grow by 4 cm each, so the total increase is 3 × 4 = 12 cm.')),
              opt('Dài thêm 20 cm vì tăng cả 3 khoảng hở và 2 đầu dây', '20 cm longer changing 3 gaps and 2 ends', false, q('Đề giữ nguyên phần chừa 2 đầu dây (12 cm mỗi đầu), chỉ đổi khoảng hở bên trong.', 'Both end margins stay fixed at 12 cm; only the 3 internal gaps change.'))
            ],
            explain: q('4 cờ có 3 khoảng hở; mỗi khoảng hở tăng 4 cm nên dây dài thêm 3 × 4 = 12 cm (99 + 12 = 111 cm).', '4 flags have 3 gaps; each grows by 4 cm, adding 3 × 4 = 12 cm (to 111 cm).')
          },
          {
            id: 'm4fg-p5',
            kind: 'what-if',
            type: 'mcq',
            skills: ['reason', 'compute'],
            prompt: q(
              'Lớp treo 8 lá cờ quanh một vòng dây khép kín (không có đầu dây, cờ cuối nối lại cờ đầu). Vòng dây có mấy khoảng hở giữa các cờ?',
              'The class hangs 8 flags around a closed loop of rope (no ends; the last flag meets the first). How many gaps are there between flags?'
            ),
            options: [
              opt('7 khoảng hở, vì n lá cờ có n − 1 khoảng hở', '7 gaps, because n flags have n − 1 gaps', false, q('Quy tắc n − 1 dùng cho dây thẳng có hai đầu. Vòng khép kín thì cờ cuối và cờ đầu cũng kề nhau.', 'The n − 1 rule is for a straight rope with two ends. In a closed loop the last and first flags are neighbours too.')),
              opt('8 khoảng hở, vì vòng kín thì cờ nào cũng có cờ kề phía sau', '8 gaps, because in a loop every flag has a neighbour after it', true, q('Đúng! Trên vòng kín, mỗi lá cờ có một khoảng hở ngay sau nó, nên 8 cờ có 8 khoảng hở.', 'Right! In a loop each flag has one gap after it, so 8 flags make 8 gaps.')),
              opt('9 khoảng hở, vì phải cộng thêm chỗ nối hai đầu dây', '9 gaps, adding one more where the rope ends join', false, q('Chỗ nối dây nằm giữa cờ cuối và cờ đầu, chính là khoảng hở thứ 8, không phải thêm một khoảng nữa.', 'The join sits between the last and first flags; it is the 8th gap, not an extra one.')),
              opt('16 khoảng hở, vì mỗi lá cờ có hở ở cả hai bên', '16 gaps, since each flag has a gap on both sides', false, q('Mỗi khoảng hở được hai lá cờ kề nhau dùng chung, nên không được đếm hai lần: 16 : 2 = 8.', 'Each gap is shared by two neighbouring flags, so do not count it twice: 16 ÷ 2 = 8.'))
            ],
            explain: q('Dây thẳng: n cờ có n − 1 khoảng hở. Vòng khép kín: cờ cuối kề cờ đầu nên có thêm 1 khoảng hở, thành n khoảng hở; 8 cờ có 8 khoảng hở.', 'Straight rope: n flags have n − 1 gaps. Closed loop: the last flag meets the first, adding 1 gap, so n gaps; 8 flags give 8 gaps.')
          },
          {
            id: 'm4fg-p6',
            kind: 'compute',
            type: 'numeric',
            skills: ['compute', 'apply'],
            prompt: q(
              'Cuộn dây dài 240 cm, chừa mỗi đầu dây 10 cm để buộc. Mỗi lá cờ rộng 12 cm và khoảng hở giữa hai cờ là 5 cm. Em treo được nhiều nhất bao nhiêu lá cờ?',
              'A rope is 240 cm long, leaving 10 cm at each end. Each flag is 12 cm wide with a 5 cm gap between flags. What is the maximum number of flags you can hang?'
            ),
            answer: 13,
            unit: q('lá cờ', 'flags'),
            tolerance: 0,
            wrongFeedback: q('Trừ 2 đầu còn 240 − 20 = 220 cm. Thử 13 cờ: 13×12 + 12×5 = 216 cm (đủ); 14 cờ cần 14×12 + 13×5 = 233 cm (thiếu).', 'After 2 ends, 220 cm remain. 13 flags need 13×12 + 12×5 = 216 cm (fits); 14 flags need 233 cm (too long).'),
            explain: q('Phần dây giữa hai đầu còn 240 − 2×10 = 220 cm. Với 13 cờ cần 13×12 + 12×5 = 216 cm (đủ, dư 4 cm); 14 cờ cần 233 cm (thiếu 13 cm). Vậy tối đa 13 lá cờ.', 'Between ends: 240 − 20 = 220 cm. 13 flags take 216 cm (fits); 14 flags take 233 cm (exceeds 220 cm). Max is 13 flags.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng công thức dây cờ 3 thành phần để kiểm tra đủ/thiếu dây khi trang trí ngày hội.', 'Apply the 3-part bunting formula to check rope length when decorating for a festival.'),
        questions: [
          {
            id: 'm4fg-a1',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'compute'],
            prompt: q(
              'Cổng lớp rộng đúng 200 cm. Nhóm em muốn treo 8 lá cờ (mỗi cờ rộng 18 cm, hở giữa hai cờ 6 cm, chừa mỗi đầu 10 cm). Dây dài 200 cm vừa đủ hay thiếu?',
              'The classroom gate is 200 cm wide. Your team wants 8 flags (18 cm wide, 6 cm gap, 10 cm each end). Is a 200 cm rope enough or short?'
            ),
            options: [
              opt('Dư 6 cm vì chỉ cần 194 cm dây', '6 cm spare since only 194 cm is needed', false, q('Kiểm lại: 8×18 = 144, 7×6 = 42, 2×10 = 20 → tổng 206 cm (lớn hơn 200 cm).', 'Recheck: 8×18 = 144, 7×6 = 42, 2×10 = 20 → 206 cm total (exceeds 200 cm).')),
              opt('Thiếu 6 cm vì cần tới 206 cm dây', 'Short by 6 cm since 206 cm is needed', true, q('Đúng! 8 cờ có 7 khoảng hở: 8×18 + 7×6 + 2×10 = 144 + 42 + 20 = 206 cm, nên dây 200 cm bị thiếu 6 cm.', 'Right! 8 flags have 7 gaps: 8×18 + 7×6 + 2×10 = 206 cm, so 200 cm is 6 cm short.')),
              opt('Thiếu 12 cm vì cần tới 212 cm dây', 'Short by 12 cm since 212 cm is needed', false, q('212 cm là do tính nhầm 8 khoảng hở; 8 cờ chỉ có 7 khoảng hở (206 cm).', '212 cm comes from counting 8 gaps; 8 flags have 7 gaps (206 cm).')),
              opt('Dư 14 cm vì chỉ cần 186 cm dây', '14 cm spare since only 186 cm is needed', false, q('186 cm đã bỏ quên 2 đầu dây buộc (20 cm); cộng đủ 3 phần là 206 cm.', '186 cm omits both 10 cm tie-off ends (20 cm); full total is 206 cm.'))
            ],
            explain: q('Tổng dây cần = 8×18 + 7×6 + 2×10 = 144 + 42 + 20 = 206 cm; so với 200 cm bị thiếu 6 cm.', 'Needed rope = 8×18 + 7×6 + 2×10 = 206 cm, which is 6 cm short of 200 cm.')
          },
          {
            id: 'm4fg-a2',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'reason'],
            prompt: q(
              'Bạn Nam chỉ nói: "Dây cờ dài 90 cm và có 4 lá cờ rộng 15 cm." Có kết luận chắc chắn mỗi đầu dây được chừa 15 cm không?',
              'Nam only says: "The bunting rope is 90 cm long with 4 flags of 15 cm each." Can we be sure each rope end leaves 15 cm?'
            ),
            options: [
              opt('Có, vì 90 − 60 = 30 cm chia đều hai đầu được 15 cm', 'Yes, because 90 − 60 = 30 cm split into 2 ends is 15 cm', false, q('30 cm còn phải chia cho cả 3 khoảng hở bên trong (nếu g > 0) chứ không chỉ 2 đầu dây.', 'Those 30 cm cover both the 3 internal gaps and the 2 ends, not just the 2 ends.')),
              opt('Không: nếu g = 0 thì đầu 15 cm, nhưng g = 4 cm thì đầu chỉ 9 cm', 'No: if g = 0 then end is 15 cm, but if g = 4 cm then end is 9 cm', true, q('Chính xác! Phải biết thêm khoảng hở g mới xác định được phần chừa mỗi đầu dây.', 'Exact! Without knowing gap g, the end margin cannot be uniquely determined.')),
              opt('Có, vì dây cờ ngày hội luôn treo sát nhau không có khoảng hở', 'Yes, because festival flags always touch with zero gap', false, q('Dây cờ thường có khoảng hở giữa các lá cờ; đề không cho g = 0 nên không được mặc định.', 'Bunting usually has gaps; since g = 0 is not stated, it cannot be assumed.')),
              opt('Không, vì không thể tính được tổng bề rộng 4 lá cờ', 'No, because the total width of 4 flags cannot be found', false, q('Tổng bề rộng 4 cờ tính ngay được là 4 × 15 = 60 cm; dữ kiện thiếu là khoảng hở g.', 'Total flag width is easily 4 × 15 = 60 cm; the missing datum is the gap g.'))
            ],
            explain: q('Phần còn lại 90 − 4×15 = 30 cm gồm cả 3 khoảng hở và 2 đầu dây. Nếu g = 0 thì mỗi đầu 15 cm, nhưng nếu g = 4 cm (3×4 = 12 cm) thì mỗi đầu chỉ là (30 − 12) : 2 = 9 cm.', 'The remaining 30 cm splits across 3 gaps and 2 ends: g = 0 gives 15 cm ends, while g = 4 cm leaves only 9 cm per end.')
          },
          {
            id: 'm4fg-a3',
            kind: 'explain',
            type: 'open',
            skills: ['apply', 'concept'],
            prompt: q(
              'Em hãy viết hướng dẫn ngắn giúp bạn tính độ dài dây cờ cho n lá cờ (kể cả khi chỉ treo 1 lá cờ) và cách kiểm tra cuộn dây sẵn có đủ hay thiếu.',
              'Write a short guide to compute rope length for n flags (including just 1 flag) and check whether an existing rope is enough or short.'
            ),
            points: [
              q('Cộng đủ 3 phần: n cờ, (n−1) khoảng hở (1 cờ: 0 hở) và 2 đầu dây.', 'Sum 3 parts: n flags, (n−1) gaps (0 for 1 flag), and 2 ends.'),
              q('So tổng dây cần với dây có sẵn để biết dư hay thiếu.', 'Compare needed rope to available rope for spare or short.')
            ],
            model: q(
              'Bước 1: Đếm khoảng hở bằng n − 1 (1 cờ có 0 khoảng hở). Bước 2: Cộng đủ 3 phần gồm n×w, (n−1)×g và 2×e. Bước 3: So tổng với cuộn dây sẵn có để biết dư hay thiếu bao nhiêu cm.',
              'Step 1: Count gaps as n − 1 (0 for 1 flag). Step 2: Add n×w, (n−1)×g, and 2×e. Step 3: Compare with available rope to see spare or short cm.'
            ),
            explain: q('Tách rõ 3 phần (cờ, n − 1 khoảng hở, 2 đầu dây) giúp không bao giờ nhầm số khoảng hở hay quên đầu buộc dây.', 'Separating flags, n − 1 gaps, and 2 ends prevents fencepost errors and forgotten tie-off margins.')
          }
        ],
        mission: q(
          'Nhiệm vụ thực tế: Dùng một sợi dây và 3–4 mảnh giấy hình cờ đặt trên mặt bàn, đo rộng cờ, khoảng hở và 2 đầu dây rồi kiểm tra bằng công thức L = n×w + (n−1)×g + 2×e.',
          'Real-world mission: Lay 3–4 paper flags along a string on a desk, measure flag width, gap, and both ends, and verify with L = n×w + (n−1)×g + 2×e.'
        )
      },

      review: {
        cards: [
          { id: 'm4fg-r1', front: q('Treo n lá cờ thẳng hàng thì có bao nhiêu khoảng hở bên trong?', 'How many internal gaps are there for n flags in a row?'), back: q('Có n − 1 khoảng hở bên trong (với 1 lá cờ thì có 0 khoảng hở).', 'There are n − 1 internal gaps (0 gaps when n = 1).') },
          { id: 'm4fg-r2', front: q('Công thức đầy đủ tính chiều dài dây cờ gồm những phần nào?', 'What 3 parts make up the full bunting rope length formula?'), back: q('L = n × w (cờ) + (n − 1) × g (khoảng hở) + 2 × e (hai đầu buộc dây).', 'L = n × w (flags) + (n − 1) × g (gaps) + 2 × e (both tie-off ends).') },
          { id: 'm4fg-r3', front: q('Nếu bớt 1 lá cờ trên dây (từ 5 cờ xuống 4 cờ), dây ngắn đi bao nhiêu?', 'If you remove 1 flag (from 5 to 4), how much shorter is the rope?'), back: q('Ngắn đi đúng 1 bề rộng cờ cộng 1 khoảng hở (w + g); 2 đầu dây giữ nguyên.', 'Shorter by 1 flag width plus 1 gap (w + g); both rope ends stay fixed.') },
          { id: 'm4fg-r4', front: q('Làm sao kiểm tra cuộn dây sẵn có đủ treo dây cờ không?', 'How do you check whether an existing rope is long enough?'), back: q('Tính tổng dây cần L rồi so với độ dài cuộn dây: nếu L lớn hơn thì bị thiếu phần hiệu.', 'Compute needed length L and compare with stock: if L is greater, the difference is the shortfall.') },
          { id: 'm4fg-r5', front: q('Chỉ biết tổng chiều dài dây và chiều rộng n lá cờ có đủ tìm phần chừa mỗi đầu dây không?', 'Is knowing total rope length and n flag widths enough to find each end margin?'), back: q('Không đủ: còn phải biết khoảng hở g giữa các cờ thì mới tách riêng được hai đầu dây.', 'Not enough: you also need the internal gap g to separate out the two end margins.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
