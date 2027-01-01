/* Lesson: m4-flag-gaps — Dây cờ ngày hội: số cờ, khoảng hở và độ dài dây
 * Liên môn: Toán 4 (Chương trình GDPT 2018: bài toán nhiều bước tính) × Thủ công.
 * Giới hạn visual-first YOUNG (lớp 3–5): chain <= 14 từ, callout <= 32 từ, check <= 22 từ, keyPoint <= 8 từ.
 * Luật 91: mọi SVG dùng viewBox rộng 400, cỡ chữ VI >= 21, EN >= 18, cách dòng >= 1.15 * fs.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function opt(vi, en, correct, feedback) {
    return { text: { vi: vi, en: en }, correct: !!correct, feedback: feedback };
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function T(x, y, vi, en, optObj) {
    optObj = optObj || {};
    var fs = Math.max(21, optObj.size || 21);
    var fill = optObj.fill || '#0f172a';
    var weight = optObj.weight || '700';
    var anchor = optObj.anchor || 'middle';
    var a = ' x="' + x + '" text-anchor="' + anchor + '" fill="' + fill + '" font-weight="' + weight + '"';
    if (!en || en === vi) {
      return '<text' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + gap) + '" font-size="' + enFs + '">' + esc(en) + '</text></g>';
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
      flags.push('<polygon class="flag" points="' + x1 + ',114 ' + x2 + ',114 ' + xm + ',162" fill="' + (i % 2 === 0 ? '#0ea5e9' : '#f59e0b') + '" stroke="#0f172a" stroke-width="1.5"/>');
      pos += 12;
      if (i < 3) {
        flags.push('<line class="gap" x1="' + x2 + '" y1="128" x2="' + xOf(pos + 5) + '" y2="128" stroke="#15803d" stroke-width="3"/>');
        pos += 5;
      }
    }
    return [
      '<svg viewBox="0 0 400 286" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="278" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>',
      T(200, 30, '4 cờ rộng 12 cm · hở 5 cm', '4 flags 12 cm wide · gap 5 cm', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<line x1="34" y1="114" x2="366" y2="114" stroke="#0f172a" stroke-width="3.5"/>',
      '<circle cx="34" cy="114" r="5" fill="#0f172a"/>',
      '<circle cx="366" cy="114" r="5" fill="#0f172a"/>',
      T(58, 82, 'Đầu 10', 'End 10', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      T(342, 82, 'Đầu 10', 'End 10', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      flags.join(''),
      T(200, 198, 'Có mấy khoảng hở ở giữa?', 'How many internal gaps?', { size: 21, anchor: 'middle', fill: '#15803d', weight: '700' }),
      T(200, 248, 'Tổng dây cần dài mấy cm?', 'Total rope needed (cm)?', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '</svg>'
    ].join('');
  }

  function whyCard1Svg() {
    return [
      '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="242" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 30, '1. Khoảng hở kém số cờ 1 đơn vị', '1. There is 1 fewer gap than flags', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="10" y="84" width="168" height="142" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(94, 120, 'Số lá cờ', 'Flag count', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(94, 180, '1 cờ → 0 khe', '1 flag → 0 gaps', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '<line x1="183" y1="154" x2="216" y2="154" stroke="#0284c7" stroke-width="3"/>',
      '<polygon points="216,147 228,154 216,161" fill="#0284c7"/>',
      T(205, 134, '− 1', '− 1', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '<rect x="232" y="84" width="152" height="142" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(308, 120, 'Khoảng hở', 'Gap count', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(308, 180, 'nằm ở giữa', 'inside only', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function whyCard2Svg() {
    return [
      '<svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="272" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 30, '2. Cộng đủ 3 phần của dây', '2. Add all 3 rope parts', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="12" y="84" width="100" height="118" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(62, 118, 'Các cờ', 'Flags', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(62, 168, 'rộng cờ', 'widths', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      T(126, 146, '+', '+', { size: 21, anchor: 'middle', fill: '#334155', weight: '700' }),
      '<rect x="140" y="84" width="106" height="118" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(193, 118, 'Các khe', 'Gaps', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      T(193, 168, 'ở giữa', 'inside', { size: 21, anchor: 'middle', fill: '#b45309', weight: '600' }),
      T(260, 146, '+', '+', { size: 21, anchor: 'middle', fill: '#334155', weight: '700' }),
      '<rect x="274" y="84" width="112" height="118" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(330, 118, '2 đầu', '2 ends', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(330, 168, 'buộc dây', 'to tie', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      T(200, 232, 'Đừng quên hai đầu buộc dây!', 'Do not forget both rope ends!', { size: 21, anchor: 'middle', fill: '#15803d', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function whyCard3Svg() {
    return [
      '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="242" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 30, '3. So với cuộn dây có sẵn', '3. Compare with available rope', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="84" width="146" height="142" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(89, 120, 'Dây cần', 'Needed', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(89, 180, 'tổng cm', 'total cm', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '<line x1="168" y1="154" x2="214" y2="154" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="214,147 226,154 214,161" fill="#15803d"/>',
      T(192, 118, 'So', 'vs', { size: 21, anchor: 'middle', fill: '#15803d', weight: '700' }),
      '<rect x="232" y="84" width="152" height="142" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(308, 120, 'Dây sẵn', 'On hand', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(308, 180, 'dư / thiếu', 'fit / short', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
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
      flags.push('<polygon class="flag" points="' + x1 + ',114 ' + x2 + ',114 ' + xm + ',160" fill="' + (i % 2 === 0 ? '#0ea5e9' : '#f59e0b') + '" stroke="#0f172a" stroke-width="1.5"/>');
      pos += 10;
      if (i < 4) {
        flags.push('<line class="gap" x1="' + x2 + '" y1="128" x2="' + xOf(pos + 4) + '" y2="128" stroke="#15803d" stroke-width="3"/>');
        pos += 4;
      }
    }
    return [
      '<svg viewBox="0 0 400 246" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="238" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 30, 'Sơ đồ dây 5 lá cờ', 'Diagram of 5 flags', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<line x1="32" y1="114" x2="368" y2="114" stroke="#0f172a" stroke-width="3.5"/>',
      '<circle cx="32" cy="114" r="5" fill="#0f172a"/>',
      '<circle cx="368" cy="114" r="5" fill="#0f172a"/>',
      T(50, 96, '7 cm', '7 cm', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      T(350, 96, '7 cm', '7 cm', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      flags.join(''),
      T(200, 198, 'Mỗi cờ 10 cm · hở 4 cm', 'Each flag 10 cm · gap 4 cm', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function summarySvg() {
    return [
      '<svg viewBox="0 0 400 278" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="270" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>',
      T(200, 30, 'Sơ đồ tính độ dài dây cờ', 'Bunting rope length map', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<rect x="14" y="84" width="102" height="118" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>',
      T(65, 118, 'Đếm khe', 'Count', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(65, 168, 'kém 1', '1 fewer', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      '<line x1="120" y1="140" x2="148" y2="140" stroke="#d97706" stroke-width="3"/>',
      '<polygon points="148,133 158,140 148,147" fill="#d97706"/>',
      '<rect x="162" y="84" width="102" height="118" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(213, 118, 'Cộng 3', 'Add 3', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      T(213, 168, 'phần', 'parts', { size: 21, anchor: 'middle', fill: '#b45309', weight: '600' }),
      '<line x1="268" y1="140" x2="288" y2="140" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="288,133 298,140 288,147" fill="#15803d"/>',
      '<rect x="302" y="84" width="86" height="118" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(345, 118, 'So dây', 'Check', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(345, 168, 'đủ?', 'fit?', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      T(200, 232, 'Đếm khoảng hở trước rồi mới cộng', 'Count gaps first, then add', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function kpSvg(titleVi, titleEn, subVi, subEn, bg, stroke) {
    return [
      '<svg viewBox="0 0 400 156" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="6" y="6" width="388" height="144" rx="12" fill="' + bg + '" stroke="' + stroke + '" stroke-width="2"/>',
      T(200, 44, titleVi, titleEn, { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      T(200, 108, subVi, subEn, { size: 21, anchor: 'middle', fill: '#334155', weight: '600' }),
      '</svg>'
    ].join('');
  }

  KL.registerLesson({
    id: 'm4-flag-gaps',
    version: 2,
    minutes: 20,
    grade: 4,
    subject: 'math',
    summary: q(
      'Tính chiều dài dây cờ ngày hội từ bề rộng cờ, số khoảng hở ở giữa (kém số cờ 1 đơn vị) và hai đầu dây buộc, kể cả khi chỉ treo 1 cờ.',
      'Calculate festival bunting rope length from flag width, internal gaps (one fewer than flags), and both tie-off ends, including just 1 flag.'
    ),
    terms: [
      { vi: 'khoảng hở bên trong', en: 'internal gap', note: q('đoạn dây trống nằm giữa hai lá cờ kề nhau; số khoảng hở kém số cờ 1 đơn vị', 'the empty rope span between two adjacent flags; there is 1 fewer gap than flags') },
      { vi: 'phần chừa hai đầu dây', en: 'rope end margins', note: q('hai đoạn dây trống ở đầu trái và đầu phải dùng để buộc dây cờ', 'the two spare rope ends on the left and right for tying') },
      { vi: 'chiều dài dây cần dùng', en: 'total rope needed', note: q('tổng 3 phần: bề rộng các lá cờ + các khoảng hở ở giữa + hai đầu dây buộc', 'sum of 3 parts: all flag widths + internal gaps + both end margins') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Số cây và số khoảng cách có giống nhau không?', 'Trees vs. gaps: the tree-planting problem (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Tr14V9CkB4E' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Fencepost problem gaps and intervals grade 4 math (tiếng Anh)', 'Fencepost problem gaps and intervals grade 4 math (English)'), url: search('fencepost problem gaps between objects grade 4 math') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giả sử con làm dây cờ ngày hội: mỗi lá cờ rộng 12 cm, khoảng hở giữa hai cờ là 5 cm, chừa mỗi đầu dây 10 cm để buộc.',
          'Suppose you make festival bunting: each flag is 12 cm wide, the gap between flags is 5 cm, and each end leaves 10 cm for tying.'
        ),
        prompt: q(
          'Treo 4 lá cờ như hình trên thì có mấy khoảng hở ở giữa và cần mấy cm dây?',
          'To hang 4 flags as shown, how many internal gaps are there and how many cm of rope are needed?'
        ),
        figure: {
          svg: hookSvg(),
          alt: q('Dây cờ gồm 4 lá cờ rộng 12 cm, giữa hai cờ hở 5 cm, mỗi đầu dây chừa 10 cm.', 'A rope with 4 flags 12 cm wide, 5 cm between flags and 10 cm at each end.')
        },
        options: [
          opt('4 khoảng hở, cần 88 cm dây', '4 gaps, need 88 cm of rope', false, q('4 lá cờ chỉ có 3 khoảng hở ở giữa, không phải 4.', '4 flags have only 3 internal gaps, not 4.')),
          opt('3 khoảng hở, cần 83 cm dây', '3 gaps, need 83 cm of rope', true, q('Đúng! 4 cờ có 3 khoảng hở: 4×12 + 3×5 + 2×10 = 48 + 15 + 20 = 83 cm.', 'Right! 4 flags have 3 gaps: 4×12 + 3×5 + 2×10 = 48 + 15 + 20 = 83 cm.')),
          opt('3 khoảng hở, cần 63 cm dây', '3 gaps, need 63 cm of rope', false, q('63 cm mới tính phần cờ và khoảng hở, còn thiếu hai đầu dây buộc.', '63 cm counts flags and gaps only, missing both rope ends.')),
          opt('3 khoảng hở, cần 73 cm dây', '3 gaps, need 73 cm of rope', false, q('Dây có hai đầu buộc ở trái và phải, không phải chỉ một đầu.', 'There are two rope ends (left and right), not just one.'))
        ],
        answer: 1,
        reveal: q(
          '4 lá cờ có 3 khoảng hở ở giữa (kém số cờ 1 đơn vị). Cộng đủ 3 phần: 4×12 + 3×5 + 2×10 = 48 + 15 + 20 = 83 cm.',
          '4 flags have 3 internal gaps (one fewer than flags). Adding all 3 parts: 4×12 + 3×5 + 2×10 = 48 + 15 + 20 = 83 cm.'
        )
      },

      explore: {
        intro: q(
          'Đi đủ 4 chặng: Dự đoán → Đổi số cờ (gồm cả 5 cờ và 1 cờ) và khoảng hở so với dây 100 cm → Giải thích → Tự giải bài mới.',
          'Complete all 4 stages: Predict → Vary flag count (including 5 and 1 flag) and gap vs a 100 cm rope → Explain → Solve a new case.'
        ),
        widget: 'm4-flag-gaps/bunting-string',
        tasks: [
          { id: 'predict', auto: true, text: q('Dự đoán dây 100 cm có đủ treo 5 cờ (cờ 15 cm, hở 5 cm, đầu 10 cm) không.', 'Predict whether a 100 cm rope fits 5 flags (15 cm flag, 5 cm gap, 10 cm ends).') },
          { id: 'try', auto: true, text: q('Thử cả 5 cờ (đối chiếu dự đoán) và 1 cờ (thấy 0 khoảng hở ở giữa).', 'Test both 5 flags (check prediction) and 1 flag (see 0 internal gaps).') },
          { id: 'explain', auto: true, text: q('Giải thích vì sao số khoảng hở kém số cờ 1 đơn vị (1 cờ có 0 khoảng hở).', 'Explain why there is 1 fewer gap than flags (1 flag has 0 gaps).') },
          { id: 'solve', auto: true, text: q('Tự tính dây cần cho 5 cờ (cờ 16 cm, hở 6 cm, đầu 12 cm) và so với dây 120 cm.', 'Compute rope needed for 5 flags (16 cm flag, 6 cm gap, 12 cm ends) vs 120 cm.') }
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
                alt: q('Số khoảng hở kém số cờ 1 đơn vị; 1 lá cờ có 0 khoảng hở.', 'There is 1 fewer gap than flags; 1 flag has 0 gaps.'),
                text: q('Số khoảng hở kém số cờ 1 đơn vị (1 cờ: 0 khoảng hở).', 'There is 1 fewer gap than flags (1 flag has 0).')
              },
              {
                svg: whyCard2Svg(),
                alt: q('Cộng đủ 3 phần: các lá cờ, các khoảng hở ở giữa và hai đầu dây.', 'Add all 3 parts: all flags, internal gaps, and both rope ends.'),
                text: q('Cộng đủ 3 phần: cờ, khoảng hở và hai đầu dây.', 'Add all 3 parts: flags, gaps, and both ends.')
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
              'Ghi chú: Số đo dây cờ là ví dụ giả sử, vận dụng bài toán nhiều bước tính (Chương trình GDPT 2018 lớp 4; bài Biểu thức chứa chữ).',
              'Note: Flag sizes are assumed examples using multi-step maths (2018 Grade 4 curriculum; Expressions lesson).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'm4fg-w1',
              type: 'mcq',
              prompt: q(
                'Trên một dây thẳng, con đếm được 6 khoảng hở giữa các lá cờ. Dây có mấy lá cờ?',
                'On a straight rope you count 6 gaps between the flags. How many flags are there?'
              ),
              options: [
                opt('6 lá cờ', '6 flags', false, q('Con vẽ thử 6 lá cờ rồi đếm khe giữa: chỉ có 5.', 'Draw 6 flags and count the spaces: there are only 5.')),
                opt('7 lá cờ', '7 flags', true, q('Đúng rồi. Lá cờ đầu tiên, rồi cứ mỗi khoảng hở lại thêm một lá: 1 + 6 = 7.', 'Yes. Start with one flag, then each gap adds one more: 1 + 6 = 7.')),
                opt('5 lá cờ', '5 flags', false, q('5 lá cờ chỉ có 4 khoảng hở ở giữa.', '5 flags have only 4 gaps between them.')),
                opt('8 lá cờ', '8 flags', false, q('8 lá cờ có tới 7 khoảng hở. Hai đầu dây không tính là khoảng hở.', '8 flags have 7 gaps. The two rope ends do not count as gaps.'))
              ],
              explain: q('Số khoảng hở kém số cờ 1 đơn vị, nên số cờ là 6 + 1 = 7.', 'There is 1 fewer gap than flags, so there are 6 + 1 = 7 flags.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm4fg-w2',
              type: 'mcq',
              prompt: q(
                'Chỉ treo 1 lá cờ rộng 18 cm, chừa mỗi đầu dây 9 cm thì cần mấy cm dây?',
                'Hanging 1 flag (18 cm wide) with 9 cm at each end needs how many cm of rope?'
              ),
              options: [
                opt('27 cm', '27 cm', false, q('Dây có hai đầu buộc ở trái và phải, không phải chỉ một đầu.', 'There are two ends (left and right), not just one.')),
                opt('36 cm', '36 cm', true, q('Chuẩn! 1 lá cờ có 0 khoảng hở, chỉ cộng cờ và hai đầu: 18 + 2×9 = 36 cm.', 'Spot on! 1 flag has 0 internal gaps, so total is 18 + 2×9 = 36 cm.')),
                opt('18 cm', '18 cm', false, q('Không có khoảng hở nhưng vẫn cần hai đầu dây buộc ở trái và phải.', 'Zero gaps still leaves both tie-off ends on the left and right.')),
                opt('45 cm', '45 cm', false, q('Chỉ có 1 lá cờ nên không có cặp cờ nào kề nhau, tức 0 khoảng hở.', 'With only 1 flag, there are no adjacent pairs, so 0 internal gaps.'))
              ],
              explain: q('1 lá cờ có 0 khoảng hở bên trong, nên dây cần là 18 + 0 + 2×9 = 36 cm.', '1 flag has 0 internal gaps, so rope needed is 18 + 0 + 2×9 = 36 cm.')
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: summarySvg(),
          alt: q('Sơ đồ tổng hợp: đếm khoảng hở kém số cờ 1 đơn vị, cộng 3 phần rồi so với dây sẵn.', 'Summary map: count 1 fewer gap than flags, add 3 parts, then check rope stock.')
        },
        keyPoints: [
          {
            svg: kpSvg('Khoảng hở kém số cờ 1 đơn vị', 'There is 1 fewer gap than flags', 'Nằm giữa hai cờ kề nhau', 'Sits between neighbouring flags', '#e0f2fe', '#0284c7'),
            alt: q('Số khoảng hở kém số cờ 1 đơn vị.', 'There is 1 fewer gap than flags.'),
            text: q('Khoảng hở kém số cờ 1 đơn vị.', 'There is 1 fewer gap than flags.')
          },
          {
            svg: kpSvg('Cộng đủ 3 phần của dây', 'Add all 3 rope parts', 'Cờ + khoảng hở + 2 đầu dây', 'Flags + gaps + both ends', '#fef3c7', '#d97706'),
            alt: q('Cộng đủ 3 phần: bề rộng cờ, khoảng hở và hai đầu dây.', 'Sum 3 parts: flags, gaps, and both ends.'),
            text: q('Cộng đủ cờ, khoảng hở và hai đầu.', 'Add flags, gaps, and both ends.')
          },
          {
            svg: kpSvg('So dây cần với dây có sẵn', 'Compare needed vs on hand', 'Biết ngay dây dư hay thiếu', 'Check spare or short rope', '#dcfce7', '#15803d'),
            alt: q('So dây cần dùng với dây có sẵn để kiểm đủ hay thiếu.', 'Compare needed rope with stock to check fit.'),
            text: q('So dây cần với dây sẵn để kiểm.', 'Compare needed rope with stock.')
          }
        ],
        links: [
          { lesson: 'm4-expressions', note: q('Ôn cách tính giá trị biểu thức ở bài Biểu thức chứa chữ.', 'Review evaluating expressions in the Expressions lesson.') },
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
              'Giả sử mỗi cờ rộng 14 cm, hở giữa hai cờ 4 cm, mỗi đầu dây 11 cm. Treo 6 lá cờ cần mấy cm dây?',
              'Suppose each flag is 14 cm wide, gaps are 4 cm, and each end leaves 11 cm. How many cm of rope for 6 flags?'
            ),
            answer: 126,
            unit: q('cm', 'cm'),
            tolerance: 0,
            wrongFeedback: q('Con đếm lại số khoảng hở, rồi cộng đủ cả 3 phần nhé.', 'Count the gaps again, then add all 3 parts.'),
            explain: q('6 cờ có 5 khoảng hở và 2 đầu dây: 6×14 + 5×4 + 2×11 = 84 + 20 + 22 = 126 cm.', '6 flags have 5 gaps and 2 ends: 6×14 + 5×4 + 2×11 = 84 + 20 + 22 = 126 cm.')
          },
          {
            id: 'm4fg-p2',
            kind: 'connect',
            type: 'mcq',
            skills: ['visual', 'compute'],
            figure: {
              svg: connectP2Svg(),
              alt: q('Sơ đồ dây 5 lá cờ rộng 10 cm, khoảng hở 4 cm và hai đầu dây mỗi đầu 7 cm.', 'Diagram of 5 flags 10 cm wide, 4 cm gaps, and two 7 cm rope ends.')
            },
            prompt: q(
              'Nhìn sơ đồ: nếu cắt bỏ cả hai đoạn dây buộc ở hai đầu thì phần còn lại dài mấy cm?',
              'Look at the diagram: if you cut off both tie ends, how many cm of rope are left?'
            ),
            options: [
              opt('70 cm', '70 cm', false, q('70 = 50 + 20, tức là con tính 5 khoảng hở. Con đếm lại các khe trên hình.', '70 = 50 + 20, which uses 5 gaps. Count the spaces in the diagram again.')),
              opt('66 cm', '66 cm', true, q('Đúng rồi. 5 cờ là 50 cm, 4 khoảng hở là 16 cm: 50 + 16 = 66 cm.', 'Yes. 5 flags are 50 cm and 4 gaps are 16 cm: 50 + 16 = 66 cm.')),
              opt('73 cm', '73 cm', false, q('73 cm vẫn còn một đoạn buộc dài 7 cm.', '73 cm still includes one 7 cm tie end.')),
              opt('50 cm', '50 cm', false, q('50 cm mới là 5 lá cờ. Giữa các lá cờ còn có dây.', '50 cm is only the 5 flags. There is rope between them too.'))
            ],
            explain: q('Còn lại 5 lá cờ và 4 khoảng hở: 5 × 10 + 4 × 4 = 66 cm.', 'What is left is 5 flags and 4 gaps: 5 × 10 + 4 × 4 = 66 cm.'),
            variants: [
              {
                prompt: q(
                  'Từ sơ đồ 5 cờ trên (cờ 10 cm, hở 4 cm, mỗi đầu 7 cm), nếu tháo bớt 1 lá cờ thì dây ngắn đi mấy cm?',
                  'From the 5-flag diagram (10 cm flag, 4 cm gap, 7 cm ends), removing 1 flag shortens the rope by how much?'
                ),
                options: [
                  opt('Ngắn đi 14 cm', '14 cm shorter', true, q('Chính xác! Bớt 1 cờ đồng thời bớt 1 khoảng hở (10 + 4 = 14 cm).', 'Exact! Dropping 1 flag also drops 1 gap (10 + 4 = 14 cm).')),
                  opt('Ngắn đi 10 cm', '10 cm shorter', false, q('Từ 5 cờ xuống 4 cờ, số khoảng hở cũng giảm từ 4 xuống 3 nên ngắn thêm 4 cm nữa.', 'Going from 5 to 4 flags also drops gaps from 4 to 3, saving 4 cm more.')),
                  opt('Ngắn đi 4 cm', '4 cm shorter', false, q('Khi tháo 1 lá cờ, ta bớt cả bề rộng lá cờ (10 cm) lẫn 1 khoảng hở (4 cm).', 'Removing 1 flag drops both the flag width (10 cm) and 1 gap (4 cm).')),
                  opt('Ngắn đi 17 cm', '17 cm shorter', false, q('Hai đầu dây buộc vẫn giữ nguyên, chỉ bớt 1 lá cờ và 1 khoảng hở.', 'Both tie-off ends stay the same; only 1 flag and 1 gap are removed.'))
                ],
                explain: q('Tháo 1 lá cờ sẽ bớt 1 bề rộng cờ (10 cm) và 1 khoảng hở (4 cm), tức ngắn đi 14 cm.', 'Removing 1 flag removes 1 flag width (10 cm) and 1 gap (4 cm), shortening by 14 cm.')
              }
            ]
          },
          {
            id: 'm4fg-p3',
            kind: 'find-error',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q(
              'Hà treo 7 lá cờ (rộng 10 cm, hở 5 cm, mỗi đầu 8 cm) rồi tính: 70 + 35 + 8 = 113 cm. Hà sai ở chỗ nào?',
              'Ha hangs 7 flags (10 cm wide, 5 cm gap, 8 cm each end) and writes: 70 + 35 + 8 = 113 cm. Where is Ha wrong?'
            ),
            options: [
              opt('Cộng nhầm số nên ra thiếu 10 cm', 'Added wrong and missed 10 cm', false, q('Phép cộng 70 + 35 + 8 = 113 đúng, nhưng Hà đếm nhầm số khoảng hở và số đầu dây.', 'The addition 70 + 35 + 8 = 113 is fine, but Ha miscounted gaps and rope ends.')),
              opt('Thừa một khoảng hở và thiếu một đầu', 'One extra gap and one missing end', true, q('Đúng! 7 cờ chỉ có 6 khoảng hở (30 cm) và có 2 đầu dây (16 cm), tổng đúng là 116 cm.', 'Right! 7 flags have 6 gaps (30 cm) and 2 ends (16 cm), giving 116 cm.')),
              opt('Chỉ thiếu một đầu dây, khoảng hở đúng', 'Only missed one end, gaps are right', false, q('7 lá cờ chỉ có 6 khoảng hở ở giữa (30 cm), không phải 7 khoảng hở (35 cm).', '7 flags have only 6 internal gaps (30 cm), not 7 gaps (35 cm).')),
              opt('Chỉ thừa một khoảng hở, đầu dây đủ', 'Only one extra gap, ends are right', false, q('Dây cờ cần chừa cả hai đầu ở trái và phải, không phải chỉ một đầu 8 cm.', 'The rope leaves margins on both ends, not just one 8 cm end.'))
            ],
            explain: q('7 cờ có 6 khoảng hở và 2 đầu dây: 7×10 + 6×5 + 2×8 = 70 + 30 + 16 = 116 cm.', '7 flags have 6 gaps and 2 ends: 7×10 + 6×5 + 2×8 = 70 + 30 + 16 = 116 cm.')
          },
          {
            id: 'm4fg-p4',
            kind: 'what-if',
            type: 'mcq',
            skills: ['reason', 'compute'],
            prompt: q(
              'Dây đang có 4 lá cờ. Nếu tăng mỗi khoảng hở thêm 7 cm (giữ nguyên cờ và hai đầu), dây dài thêm mấy cm?',
              'A bunting has 4 flags. If each internal gap grows by 7 cm (same flags and ends), how much longer is the rope?'
            ),
            options: [
              opt('28 cm', '28 cm', false, q('4 lá cờ chỉ có 3 khoảng hở ở giữa, nên không nhân với 4 lá cờ.', '4 flags have only 3 internal gaps, so do not multiply by 4.')),
              opt('21 cm', '21 cm', true, q('Đúng! 4 cờ có 3 khoảng hở; mỗi khoảng tăng 7 cm nên dây dài thêm 3×7 = 21 cm.', 'Right! 4 flags have 3 gaps; each grows by 7 cm, adding 3×7 = 21 cm.')),
              opt('7 cm', '7 cm', false, q('Có tới 3 khoảng hở cùng tăng 7 cm, không phải chỉ một khoảng.', 'All 3 gaps grow by 7 cm each, not just a single gap.')),
              opt('35 cm', '35 cm', false, q('Đề giữ nguyên phần chừa hai đầu dây, chỉ đổi khoảng hở ở giữa.', 'Both end margins stay unchanged; only the 3 internal gaps grow.'))
            ],
            explain: q('4 cờ có 3 khoảng hở; mỗi khoảng tăng 7 cm nên dây dài thêm 3×7 = 21 cm.', '4 flags have 3 gaps; each grows by 7 cm, adding 3×7 = 21 cm.')
          },
          {
            id: 'm4fg-p5',
            kind: 'what-if',
            type: 'mcq',
            skills: ['reason', 'compute'],
            prompt: q(
              'Lớp treo 8 lá cờ quanh một vòng dây khép kín. Giữa các lá cờ có mấy khoảng hở?',
              'The class hangs 8 flags around a closed loop of rope. How many gaps are there between the flags?'
            ),
            options: [
              opt('7 khoảng hở', '7 gaps', false, q('Quy tắc “kém 1 đơn vị” chỉ dùng cho dây thẳng có hai đầu. Vòng kín thì cờ cuối cũng kề cờ đầu.', 'The one-fewer rule is for a straight rope. In a closed loop the last and first flags are neighbours too.')),
              opt('8 khoảng hở', '8 gaps', true, q('Đúng! Trên vòng kín, sau mỗi lá cờ đều có một khoảng hở, nên 8 cờ có 8 khoảng hở.', 'Right! In a loop each flag has one gap after it, so 8 flags make 8 gaps.')),
              opt('9 khoảng hở', '9 gaps', false, q('Chỗ nối nằm giữa cờ cuối và cờ đầu chính là khoảng hở thứ 8, không thêm khoảng nào nữa.', 'The join sits between the last and first flags; it is the 8th gap, not an extra one.')),
              opt('16 khoảng hở', '16 gaps', false, q('Mỗi khoảng hở được hai lá cờ kề nhau dùng chung nên không được đếm hai lần.', 'Each gap is shared by two neighbouring flags, so do not count it twice.'))
            ],
            explain: q('Dây thẳng có số khoảng hở kém số cờ 1 đơn vị, còn vòng khép kín có cờ cuối kề cờ đầu nên 8 cờ có đúng 8 khoảng hở.', 'A straight rope has 1 fewer gap than flags, while a closed loop joins the ends so 8 flags have 8 gaps.')
          },
          {
            id: 'm4fg-p6',
            kind: 'compute',
            type: 'numeric',
            skills: ['compute', 'apply'],
            prompt: q(
              'Dây dài 240 cm, chừa mỗi đầu 10 cm. Mỗi cờ rộng 12 cm, hở giữa hai cờ 5 cm. Treo được nhiều nhất mấy lá cờ?',
              'A rope is 240 cm long, leaving 10 cm at each end. Each flag is 12 cm wide with 5 cm gaps. At most how many flags fit?'
            ),
            answer: 13,
            unit: q('lá cờ', 'flags'),
            tolerance: 0,
            wrongFeedback: q('Trừ hai đầu dây trước còn 220 cm, rồi thử tăng dần số cờ và nhớ số khoảng hở kém số cờ 1 đơn vị.', 'Subtract both ends first (220 cm left), then test flag counts: there is 1 fewer gap than flags.'),
            explain: q('Trừ hai đầu còn 240 − 20 = 220 cm. 13 cờ cần 13×12 + 12×5 = 216 cm (đủ); 14 cờ cần 233 cm (thiếu). Vậy tối đa 13 lá cờ.', 'Between ends: 240 − 20 = 220 cm. 13 flags need 216 cm (fits); 14 flags need 233 cm (too long). Max is 13 flags.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng cách chia dây cờ thành 3 phần để chỉnh dây và kiểm tra dữ kiện khi trang trí ngày hội.', 'Use the 3-part bunting method to adjust rope length and check data when decorating.'),
        questions: [
          {
            id: 'm4fg-a1',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'compute'],
            prompt: q(
              'Nhóm con làm dây 5 lá cờ nhưng đo lại thấy dài hơn cổng lớp 6 cm. Cách chỉnh nào giúp vừa khít mà vẫn đủ 5 cờ?',
              'Your team’s 5-flag bunting is 6 cm too long for the gate. Which fix makes it fit while keeping all 5 flags?'
            ),
            options: [
              opt('Cắt mỗi đầu dây 6 cm', 'Trim 6 cm off each end', false, q('Dây có hai đầu nên cắt mỗi đầu 6 cm sẽ ngắn đi tới 12 cm, bị hụt mất.', 'With two ends, trimming 6 cm off each shortens the rope by 12 cm, too much.')),
              opt('Cắt mỗi đầu dây 3 cm', 'Trim 3 cm off each end', true, q('Đúng! Cắt mỗi đầu 3 cm thì hai đầu ngắn đi 2×3 = 6 cm, vừa khít cổng lớp.', 'Right! Trimming 3 cm off each end removes 2×3 = 6 cm, an exact fit.')),
              opt('Thu mỗi khoảng hở 2 cm', 'Shrink each gap by 2 cm', false, q('5 lá cờ có 4 khoảng hở nên thu mỗi khoảng 2 cm sẽ ngắn đi 4×2 = 8 cm, không phải 6 cm.', '5 flags have 4 gaps, so shrinking each by 2 cm removes 4×2 = 8 cm, not 6 cm.')),
              opt('Thu mỗi khoảng hở 1 cm', 'Shrink each gap by 1 cm', false, q('5 lá cờ có 4 khoảng hở nên thu mỗi khoảng 1 cm chỉ ngắn đi 4 cm, vẫn dư 2 cm.', '5 flags have 4 gaps, so shrinking each by 1 cm removes only 4 cm, still 2 cm long.'))
            ],
            explain: q('Dây có 2 đầu nên cắt mỗi đầu 3 cm sẽ bớt đúng 6 cm; còn 4 khoảng hở bớt 1 cm hay 2 cm đều không ra đúng 6 cm.', 'Trimming 3 cm off each of the 2 ends removes 6 cm; changing the 4 gaps by 1 or 2 cm gives 4 or 8 cm.')
          },
          {
            id: 'm4fg-a2',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'reason'],
            prompt: q(
              'Nam nói dây cờ dài 90 cm và có 4 cờ rộng 15 cm. Có chắc mỗi đầu dây dài 15 cm không?',
              'Nam says a 90 cm bunting has 4 flags of 15 cm each. Can we be sure each end is 15 cm?'
            ),
            options: [
              opt('Chắc, vì còn 30 cm chia cho hai đầu', 'Yes, 30 cm is shared by the two ends', false, q('30 cm còn phải chia cho cả 3 khoảng hở bên trong chứ không chỉ hai đầu dây.', 'Those 30 cm cover both the 3 internal gaps and the 2 ends, not just the ends.')),
              opt('Chưa chắc, vì chưa biết khoảng hở', 'Not sure, the gap size is not given', true, q('Chính xác! Phải biết thêm khoảng hở giữa các cờ mới tính chắc được phần chừa mỗi đầu dây.', 'Exact! Without knowing the gap between flags, each end margin cannot be fixed.')),
              opt('Chắc, vì các lá cờ luôn treo sát nhau', 'Yes, flags always hang side by side', false, q('Dây cờ thường có khoảng hở giữa các lá cờ; đề chưa cho bằng 0 nên không được đoán.', 'Bunting usually has gaps; since zero gap is not stated, we cannot assume it.')),
              opt('Chưa chắc, vì chưa biết tổng bề rộng cờ', 'Not sure, the total flag width is unknown', false, q('Tổng bề rộng 4 cờ tính ngay được là 4×15 = 60 cm; dữ kiện thiếu là khoảng hở.', 'Total flag width is 4×15 = 60 cm; the missing information is the gap size.'))
            ],
            explain: q('Phần còn lại 90 − 4×15 = 30 cm gồm cả 3 khoảng hở và 2 đầu dây. Nếu hở 0 cm thì mỗi đầu 15 cm, nhưng nếu hở 4 cm thì mỗi đầu chỉ còn 9 cm.', 'The remaining 30 cm covers 3 gaps and 2 ends: a 0 cm gap gives 15 cm ends, while a 4 cm gap leaves 9 cm ends.')
          },
          {
            id: 'm4fg-a3',
            kind: 'explain',
            type: 'open',
            skills: ['apply', 'concept'],
            prompt: q(
              'Con hãy viết hướng dẫn ngắn giúp bạn tính chiều dài dây cờ (kể cả khi chỉ treo 1 cờ) và kiểm tra dây đủ hay thiếu.',
              'Write a short guide to find bunting rope length (including just 1 flag) and check whether a rope is enough or short.'
            ),
            points: [
              q('Cộng 3 phần: cờ, khoảng hở (kém số cờ 1 đơn vị; 1 cờ: 0 khoảng hở) và hai đầu dây.', 'Add 3 parts: all flags, internal gaps (1 fewer than flags; 0 for 1 flag), and both ends.'),
              q('So tổng dây cần với dây có sẵn để biết dư hay thiếu.', 'Compare needed rope to available rope for spare or short.')
            ],
            model: q(
              'Bước 1: Đếm khoảng hở bằng số cờ trừ 1 (1 cờ có 0 khoảng hở). Bước 2: Cộng đủ 3 phần gồm tổng bề rộng cờ, tổng khoảng hở và hai đầu dây buộc. Bước 3: So với cuộn dây sẵn có để biết dư hay thiếu.',
              'Step 1: Count gaps as 1 fewer than flags (0 for 1 flag). Step 2: Add all flag widths, all gaps, and both rope ends. Step 3: Compare with available rope to see spare or short.'
            ),
            explain: q('Tách rõ 3 phần (cờ, khoảng hở kém số cờ 1 đơn vị, hai đầu dây) giúp không nhầm số khoảng hở hay quên đầu buộc dây.', 'Separating flags, gaps (1 fewer than flags), and both ends prevents counting errors.')
          }
        ],
        mission: q(
          'Nhiệm vụ thực tế: Đặt 3–4 mảnh giấy hình cờ dọc một sợi dây trên bàn, đo bề rộng cờ, khoảng hở ở giữa và hai đầu dây rồi cộng đủ 3 phần để so với chiều dài sợi dây thật.',
          'Real-world mission: Lay 3–4 paper flags along a string on a desk, measure flag width, internal gaps, and both ends, then add all 3 parts and check against the real string.'
        )
      },

      review: {
        cards: [
          { id: 'm4fg-r1', front: q('Treo các lá cờ thẳng hàng thì số khoảng hở ở giữa tính thế nào?', 'How do you find the number of internal gaps for flags in a row?'), back: q('Số khoảng hở kém số cờ 1 đơn vị (nếu chỉ có 1 lá cờ thì có 0 khoảng hở).', 'There is 1 fewer gap than flags (1 flag has 0 gaps).') },
          { id: 'm4fg-r2', front: q('Muốn tính đủ chiều dài dây cờ, con cần cộng mấy phần?', 'What 3 parts do you add to find total bunting rope length?'), back: q('Cộng đủ 3 phần: tổng bề rộng các lá cờ, tổng các khoảng hở ở giữa và cả hai đầu dây buộc.', 'Add 3 parts: total flag widths, total internal gaps, and both tie-off rope ends.') },
          { id: 'm4fg-r3', front: q('Nếu tháo bớt 1 lá cờ trên dây (từ 5 cờ xuống 4 cờ), dây ngắn đi những phần nào?', 'If you remove 1 flag (from 5 to 4), which parts are removed from the rope?'), back: q('Ngắn đi đúng 1 bề rộng cờ cộng 1 khoảng hở ở giữa; hai đầu dây buộc vẫn giữ nguyên.', 'Shorter by 1 flag width plus 1 internal gap; both tie-off ends stay the same.') },
          { id: 'm4fg-r4', front: q('Làm sao biết cuộn dây sẵn có đủ treo dây cờ hay bị thiếu?', 'How do you check whether an existing rope is long enough?'), back: q('Cộng đủ 3 phần để ra dây cần dùng rồi so với cuộn dây sẵn có: nếu dây cần lớn hơn thì bị thiếu phần hiệu.', 'Add all 3 parts for needed length and compare with stock: if needed is larger, the difference is the shortfall.') },
          { id: 'm4fg-r5', front: q('Chỉ biết tổng chiều dài dây và bề rộng 4 lá cờ có đủ tìm phần chừa mỗi đầu dây không?', 'Is knowing total rope length and 4 flag widths enough to find each end margin?'), back: q('Không đủ: còn phải biết khoảng hở giữa các lá cờ thì mới tách riêng được hai đầu dây.', 'Not enough: you also need the internal gap between flags to find the two end margins.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
