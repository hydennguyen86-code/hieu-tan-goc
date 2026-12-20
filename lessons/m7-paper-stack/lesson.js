/* Lesson: m7-paper-stack — Độ dày chồng giấy: tỉ lệ thuận và bìa cố định
 * Liên môn: Toán 7 (Chương 6 Bài 22 Đại lượng tỉ lệ thuận — KNTT) × Đo lường (KHTN 6 Bài 5 Đo chiều dài, thước mm).
 * Chủ đề: Xưởng sách mini — đo chồng giấy cùng loại để ước lượng 1 tờ, so sánh tỉ lệ thuận thuần với thêm 2 bìa dày cố định,
 * giữ mẫu gốc, hiện thước đúng đơn vị mm, xét thiếu dữ kiện và sai số đo.
 * Luật 77: mọi SVG dùng viewBox 400, size 21 (>= 17.5 px trên điện thoại 390 px).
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
    return [
      '<svg viewBox="0 0 400 232" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="224" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>',
      T(200, 28, 'Đo chồng 100 tờ giấy (không bìa)', 'Measuring 100 sheets (no cover)', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<line x1="88" y1="68" x2="88" y2="168" stroke="#334155" stroke-width="2.5"/>',
      '<line x1="78" y1="168" x2="96" y2="168" stroke="#334155" stroke-width="2"/>',
      '<line x1="78" y1="96" x2="96" y2="96" stroke="#0284c7" stroke-width="2.5"/>',
      T(68, 174, '0', '0', { size: 21, anchor: 'end', fill: '#334155', weight: '600' }),
      T(68, 102, '12', '12', { size: 21, anchor: 'end', fill: '#0369a1', weight: '700' }),
      T(58, 66, 'mm', 'mm', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '<rect x="112" y="96" width="128" height="72" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>',
      T(176, 138, '100 tờ', '100 sh', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<line x1="250" y1="132" x2="282" y2="132" stroke="#d97706" stroke-width="3"/>',
      '<polygon points="282,125 294,132 282,139" fill="#d97706"/>',
      '<rect x="300" y="96" width="84" height="72" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(342, 126, '1 tờ', '1 sh', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      T(342, 156, '? mm', '? mm', { size: 21, anchor: 'middle', fill: '#b45309', weight: '700' }),
      T(200, 206, 'Mỗi tờ giấy dày khoảng mấy mm?', 'About how thick is 1 sheet (mm)?', { size: 21, anchor: 'middle', fill: '#15803d', weight: '700' }),
      '</svg>'
    ].join('');
  }

  function whyCard1Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '1. Chồng giấy thuần: tỉ lệ thuận', '1. Pure stack: direct proportion', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="68" width="144" height="96" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(88, 106, 'H = t × n', 'H = t × n', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(88, 142, 'không bìa', 'no covers', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '<line x1="166" y1="116" x2="216" y2="116" stroke="#0284c7" stroke-width="3"/>',
      '<polygon points="216,109 228,116 216,123" fill="#0284c7"/>',
      T(192, 92, 'Nên', 'So', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '<rect x="234" y="68" width="150" height="96" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(309, 106, 'H / n = t', 'H / n = t', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(309, 142, 'không đổi', 'constant', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function whyCard2Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '2. Thêm 2 bìa dày cố định (2c)', '2. Adding 2 fixed covers (2c)', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="68" width="144" height="96" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(88, 106, 'H = tn + 2c', 'H = tn + 2c', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      T(88, 142, '2c cố định', '2c fixed', { size: 21, anchor: 'middle', fill: '#b45309', weight: '600' }),
      '<line x1="166" y1="116" x2="216" y2="116" stroke="#d97706" stroke-width="3"/>',
      '<polygon points="216,109 228,116 216,123" fill="#d97706"/>',
      T(192, 92, 'Nên', 'So', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      '<rect x="234" y="68" width="150" height="96" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>',
      T(309, 106, 'Không TL thuận', 'Not prop.', { size: 21, anchor: 'middle', fill: '#991b1b', weight: '700' }),
      T(309, 142, 'H/n thay đổi', 'H/n varies', { size: 21, anchor: 'middle', fill: '#b91c1c', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function whyCard3Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '3. Đo nhiều tờ giảm sai số chia', '3. More sheets shrink unit error', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="68" width="144" height="96" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(88, 106, 'Đo n lớn', 'Large n', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(88, 142, 'trừ bìa 2c', 'minus 2c', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '<line x1="166" y1="116" x2="216" y2="116" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="216,109 228,116 216,123" fill="#15803d"/>',
      T(192, 92, 'Giúp', 'Gives', { size: 21, anchor: 'middle', fill: '#15803d', weight: '700' }),
      '<rect x="234" y="68" width="150" height="96" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(309, 106, 'Sai số ÷ n', 'Error ÷ n', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(309, 142, 'ước lượng tốt', 'better est.', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function connectP2Svg() {
    // Ruler 0..16 mm (y=176 is 0 mm, 6 px/mm -> 10 mm at y=116, 14 mm at y=92)
    return [
      '<svg viewBox="0 0 400 228" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="220" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, 'So Chồng A (không bìa) và Sách B', 'Stack A (no cover) vs Book B', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<line x1="70" y1="68" x2="70" y2="176" stroke="#334155" stroke-width="2.5"/>',
      '<line x1="60" y1="176" x2="78" y2="176" stroke="#334155" stroke-width="2"/>',
      '<line x1="60" y1="116" x2="78" y2="116" stroke="#0284c7" stroke-width="2"/>',
      '<line x1="60" y1="92" x2="78" y2="92" stroke="#b45309" stroke-width="2"/>',
      T(54, 182, '0', '0', { size: 21, anchor: 'end', fill: '#334155', weight: '600' }),
      T(54, 122, '10', '10', { size: 21, anchor: 'end', fill: '#0369a1', weight: '700' }),
      T(54, 98, '14', '14', { size: 21, anchor: 'end', fill: '#b45309', weight: '700' }),
      T(44, 66, 'mm', 'mm', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '<rect x="104" y="116" width="104" height="60" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>',
      T(156, 152, 'A: 100 tờ', 'A: 100 sh', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<rect x="242" y="164" width="114" height="12" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>',
      '<rect x="242" y="104" width="114" height="60" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>',
      '<rect x="242" y="92" width="114" height="12" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>',
      T(299, 140, 'B: 100+2b', 'B: 100+2c', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(200, 208, 'Tìm độ dày 1 tờ và tổng 2 bìa', 'Find 1 sheet & total 2 covers', { size: 21, anchor: 'middle', fill: '#15803d', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function summarySvg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>',
      T(200, 28, 'Tỉ lệ thuận thuần vs thêm 2 bìa', 'Pure proportion vs 2 fixed covers', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<rect x="14" y="68" width="112" height="84" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>',
      T(70, 100, 'Thuần', 'Pure', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(70, 134, 'H = tn', 'H = tn', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      '<line x1="130" y1="110" x2="156" y2="110" stroke="#0284c7" stroke-width="3"/>',
      '<polygon points="156,103 166,110 156,117" fill="#0284c7"/>',
      '<rect x="170" y="68" width="102" height="84" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(221, 100, 'Có bìa', 'Covers', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      T(221, 134, 'tn + 2c', 'tn + 2c', { size: 21, anchor: 'middle', fill: '#b45309', weight: '600' }),
      '<line x1="276" y1="110" x2="298" y2="110" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="298,103 308,110 298,117" fill="#15803d"/>',
      '<rect x="312" y="68" width="76" height="84" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(350, 100, 'Tìm t', 'Find t', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(350, 134, 'trừ 2c', 'sub 2c', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      T(200, 194, 'Đo n lớn giúp chia nhỏ sai số đọc', 'Large n divides reading error', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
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
    id: 'm7-paper-stack',
    version: 1,
    minutes: 25,
    grade: 7,
    subject: 'math',
    summary: q(
      'Đo độ dày chồng giấy cùng loại để ước lượng 1 tờ, so tỉ lệ thuận với trường hợp thêm 2 bìa dày cố định, xét thiếu dữ kiện và sai số đo.',
      'Measure a stack of identical sheets to estimate 1 sheet, compare direct proportion against 2 fixed covers, and check missing data and ruler error.'
    ),
    terms: [
      { vi: 'độ dày trung bình 1 tờ (t)', en: 'average sheet thickness (t)', note: q('thương giữa độ dày phần giấy ruột (đã trừ bìa nếu có) và số tờ giấy cùng loại', 'ratio of paper-body thickness (excluding covers) to the number of identical sheets') },
      { vi: 'đại lượng tỉ lệ thuận', en: 'directly proportional quantities', note: q('hai đại lượng liên hệ theo H = t × n (t ≠ 0): khi n = 0 thì H = 0 và tỉ số H/n luôn không đổi', 'quantities linked by H = t × n (t ≠ 0): H = 0 at n = 0 and H/n stays constant') },
      { vi: 'bìa dày cố định (2c)', en: 'fixed cover thickness (2c)', note: q('độ dày không đổi của 2 bìa cứng khiến tổng độ dày H = t × n + 2c không tỉ lệ thuận với n', 'constant thickness of 2 covers making total H = t × n + 2c not directly proportional to n') },
      { vi: 'độ chia nhỏ nhất (ĐCNN)', en: 'smallest scale division', note: q('khoảng cách giữa hai vạch chia liên tiếp trên thước (ví dụ 1 mm); đo nhiều tờ giúp chia nhỏ sai số đọc', 'distance between adjacent ruler ticks (e.g. 1 mm); measuring many sheets divides reading error by n') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Đại lượng tỉ lệ thuận – Toán 7 Kết nối tri thức', 'Directly proportional quantities (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9Bf9S75BO5E' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Measuring thickness of a sheet of paper ruler physics math (tiếng Anh)', 'Measuring thickness of a sheet of paper ruler physics math (English)'), url: search('measure thickness of one sheet of paper stack ruler error') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giả sử trong xưởng sách mini, một tờ giấy quá mỏng không đọc trực tiếp bằng thước milimét (ĐCNN 1 mm). Em xếp phẳng 100 tờ giấy cùng loại (không bìa) rồi đo cả chồng được đúng 12 mm.',
          'Suppose in our mini-book workshop, one sheet is too thin to read directly on a 1-mm ruler. You stack 100 identical sheets (no covers) and measure 12 mm.'
        ),
        prompt: q(
          'Ước lượng độ dày trung bình của 1 tờ giấy bằng bao nhiêu milimét?',
          'What is the estimated average thickness of 1 sheet in millimeters?'
        ),
        figure: {
          svg: hookSvg(),
          alt: q('Chồng 100 tờ giấy không bìa đặt cạnh thước mm chỉ vạch 12 mm, hỏi độ dày 1 tờ.', 'Stack of 100 sheets (no cover) beside a mm ruler reading 12 mm, asking for 1 sheet thickness.')
        },
        options: [
          opt('1,2 mm vì lấy 12 chia cho 10', '1.2 mm from dividing 12 by 10', false, q('Chồng có 100 tờ chứ không phải 10 tờ; 12 : 100 = 0,12 mm.', 'The stack has 100 sheets, not 10; 12 ÷ 100 = 0.12 mm.')),
          opt('0,012 mm vì chia nhầm cho 1 000 tờ', '0.012 mm from dividing by 1,000', false, q('Chỉ chia cho 100 tờ: 12 : 100 = 0,12 mm.', 'Divide by 100 sheets, not 1,000: 12 ÷ 100 = 0.12 mm.')),
          opt('0,12 mm vì lấy 12 mm chia đều cho 100 tờ', '0.12 mm from dividing 12 mm by 100 sheets', true, q('Đúng rồi! Vì chồng giấy cùng loại không bìa nên H = t × n ⇒ t = 12 : 100 = 0,12 mm/tờ.', 'Right! For a pure stack of identical sheets, H = t × n ⇒ t = 12 ÷ 100 = 0.12 mm/sheet.')),
          opt('1 200 mm vì lấy 12 nhân với 100 tờ', '1,200 mm from multiplying 12 by 100 sheets', false, q('Phải chia chứ không nhân: 12 : 100 = 0,12 mm.', 'Divide, do not multiply: 12 ÷ 100 = 0.12 mm.'))
        ],
        answer: 2,
        reveal: q(
          'Với chồng giấy thuần cùng loại (không bìa), độ dày tỉ lệ thuận với số tờ: t = 12 mm : 100 = 0,12 mm/tờ.',
          'For a pure stack of identical sheets (no covers), thickness is directly proportional to sheets: t = 12 mm ÷ 100 = 0.12 mm/sheet.'
        )
      },

      explore: {
        intro: q(
          'Đi đủ 4 chặng: Dự đoán → Đo chồng 50, 100, 200 tờ cạnh mẫu gốc trên thước mm (có/không 2 bìa cứng) → Giải thích → Tự giải câu mới.',
          'Complete all 4 stages: Predict → Measure 50, 100, 200 sheets beside the base on a mm ruler (with/without 2 covers) → Explain → Solve a new case.'
        ),
        widget: 'm7-paper-stack/stack-gauge',
        tasks: [
          { id: 'predict', auto: true, text: q('Dự đoán độ dày khi tăng từ 50 lên 100 tờ VÀ thêm 2 bìa cứng tổng 4,0 mm so với mẫu gốc 5,0 mm.', 'Predict thickness when going from 50 to 100 sheets PLUS 2 fixed covers (4.0 mm) vs the 5.0 mm base.') },
          { id: 'try', auto: true, text: q('Thử đổi số tờ (50, 100, 200) và bật chế độ thêm 2 bìa cứng (4,0 mm) để so H và thương H/n.', 'Switch sheet counts (50, 100, 200) and turn on 2 fixed covers (4.0 mm) to compare H and H/n.') },
          { id: 'explain', auto: true, text: q('Giải thích vì sao độ dày cả quyển có 2 bìa cứng cố định không tỉ lệ thuận với số tờ n.', 'Explain why total thickness with 2 fixed covers is not directly proportional to n.') },
          { id: 'solve', auto: true, text: q('Tự tính độ dày 1 tờ của quyển sổ 80 tờ + 2 bìa (3,0 mm) đo được 11,0 mm.', 'Compute 1-sheet thickness for an 80-sheet book + 2 covers (3.0 mm) measuring 11.0 mm.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba quy luật đo độ dày chồng giấy và sai số đo', 'Three rules for paper-stack thickness and measurement error'),
            items: [
              {
                svg: whyCard1Svg(),
                alt: q('Chồng giấy thuần không bìa có H = t nhân n tỉ lệ thuận với n, thương H/n không đổi.', 'Pure stack without covers follows H = t times n, directly proportional with constant H/n.'),
                text: q('Chồng giấy thuần không bìa: H = t × n tỉ lệ thuận với n, thương H/n không đổi.', 'Pure stack (no covers): H = t × n is directly proportional to n with constant H/n.')
              },
              {
                svg: whyCard2Svg(),
                alt: q('Thêm hai bìa dày cố định 2c làm H = t nhân n cộng 2c không tỉ lệ thuận với n.', 'Adding 2 fixed covers 2c gives H = t times n plus 2c, not directly proportional to n.'),
                text: q('Thêm 2 bìa cố định 2c: H = t × n + 2c không tỉ lệ thuận với n vì H/n đổi.', 'With 2 fixed covers 2c: H = t × n + 2c is not proportional to n because H/n varies.')
              },
              {
                svg: whyCard3Svg(),
                alt: q('Một tờ giấy mỏng hơn nhiều so với ĐCNN 1 mm của thước.', 'One sheet is far thinner than the ruler’s 1 mm division.'),
                text: q('Một tờ giấy mỏng hơn nhiều so với ĐCNN 1 mm của thước kẻ.', 'One sheet is much thinner than the ruler’s 1 mm smallest division.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Nguồn & mô hình: Toán 7 KNTT Bài 22 (Đại lượng tỉ lệ thuận) và KHTN 6 KNTT Bài 5 (Đo chiều dài, ĐCNN thước mm — tra mục lục web). Mọi số đo mm trong bài là số giả sử.',
              'Source & model note: Maths 7 KNTT Lesson 22 (Direct Proportion) and Science 6 Lesson 5 (Length measurement, mm ruler — web TOC). All mm values are assumed.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'm7pk-w1',
              type: 'mcq',
              prompt: q(
                'Chồng 200 tờ giấy cùng loại (không bìa) dày 18 mm. Nếu chỉ lấy 50 tờ giấy đó (không bìa), chồng dày bao nhiêu mm?',
                'A pure stack of 200 identical sheets measures 18 mm. How thick is a pure stack of 50 of the same sheets?'
              ),
              options: [
                opt('9 mm vì giảm số tờ đi một nửa', '9 mm from halving the stack', false, q('50 tờ bằng 1/4 của 200 tờ (không phải 1/2), nên độ dày là 18 : 4 = 4,5 mm.', '50 is 1/4 of 200 (not 1/2), so thickness is 18 ÷ 4 = 4.5 mm.')),
                opt('4,5 mm (bằng 1/4 của 18 mm)', '4.5 mm (1/4 of 200 sheets)', true, q('Đúng! Vì tỉ lệ thuận nên 50 tờ dày 18 : 4 = 4,5 mm (mỗi tờ 0,09 mm).', 'Correct! By direct proportion, 50 sheets measure 18 ÷ 4 = 4.5 mm (0.09 mm/sheet).')),
                opt('3,6 mm vì lấy 18 chia cho 5', '3.6 mm from dividing 18 by 5', false, q('200 : 50 = 4 lần nên phải chia 18 cho 4 được 4,5 mm.', '200 ÷ 50 = 4, so divide 18 by 4 to get 4.5 mm.')),
                opt('6 mm vì trừ đi 12 mm giấy thừa', '6 mm by subtracting 12 mm', false, q('Độ dày tỉ lệ thuận theo thương số (18 : 4 = 4,5 mm), không trừ cố định.', 'Thickness scales proportionally (18 ÷ 4 = 4.5 mm), not by subtracting a fixed number.'))
              ],
              explain: q('Vì không có bìa nên độ dày tỉ lệ thuận với số tờ: 50 tờ bằng 1/4 của 200 tờ nên dày 18 : 4 = 4,5 mm.', 'Without covers, thickness is proportional to sheet count: 50 is 1/4 of 200, giving 18 ÷ 4 = 4.5 mm.')
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: summarySvg(),
          alt: q('Sơ đồ tổng hợp: chồng thuần H = tn tỉ lệ thuận; có 2 bìa H = tn + 2c cần trừ 2c để tìm t; đo n lớn chia nhỏ sai số.', 'Summary diagram: pure stack H = tn; with 2 covers H = tn + 2c (subtract 2c to find t); large n shrinks error.')
        },
        keyPoints: [
          {
            svg: kpSvg('Không bìa: H = t × n', 'No covers: H = t × n', 'Tỉ lệ thuận, H/n không đổi', 'Proportional, constant H/n', '#e0f2fe', '#0284c7'),
            alt: q('Không bìa thì H = t nhân n tỉ lệ thuận với số tờ n.', 'Without covers, H = t times n is directly proportional to n.'),
            text: q('Không bìa: H = tn tỉ lệ thuận với n.', 'No covers: H = tn is proportional to n.')
          },
          {
            svg: kpSvg('Có 2 bìa: H = t × n + 2c', 'With 2 covers: H = t × n + 2c', 'Không tỉ lệ thuận, trừ 2c trước', 'Not proportional; subtract 2c', '#fef3c7', '#d97706'),
            alt: q('Có 2 bìa cố định thì H = t nhân n cộng 2c, không tỉ lệ thuận.', 'With 2 fixed covers, H = t times n plus 2c is not proportional.'),
            text: q('Có 2 bìa: H = tn + 2c, không tỉ lệ thuận.', '2 fixed covers: H = tn + 2c, not proportional.')
          },
          {
            svg: kpSvg('Đo n lớn & đủ dữ kiện', 'Large n & complete data', 'Sai số ÷ n; thiếu 2c chưa tìm t', 'Error ÷ n; missing 2c blocks t', '#dcfce7', '#15803d'),
            alt: q('Trước khi tính, xem chồng giấy có bìa hay không.', 'Before calculating, check whether the stack has covers.'),
            text: q('Tính trước: chồng có bìa hay không?', 'First check: covers or no covers?')
          }
        ],
        links: [
          { lesson: 'm7-proportional', note: q('Ôn định nghĩa và tính chất đại lượng tỉ lệ thuận.', 'Review definition and properties of direct proportion.') },
          { lesson: 'p6-measuring', note: q('Ôn cách đọc thước thẳng, GHĐ và ĐCNN theo đơn vị mm.', 'Review reading a ruler, range, and smallest division in mm.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm7pk-p1',
            kind: 'compute',
            type: 'numeric',
            skills: ['compute', 'concept'],
            prompt: q(
              'Giả sử xưởng sách mini đo một chồng 300 tờ giấy cùng loại (không bìa) bằng thước mm được đúng 39 mm. Ước lượng độ dày trung bình của 1 tờ giấy bằng bao nhiêu mm?',
              'Suppose the workshop measures a pure stack of 300 identical sheets (no covers) as 39 mm. What is the estimated average thickness of 1 sheet in mm?'
            ),
            answer: 0.13,
            unit: q('mm', 'mm'),
            tolerance: 0.001,
            wrongFeedback: q('Lấy độ dày cả chồng chia cho số tờ: 39 : 300 = 0,13 mm.', 'Divide total stack thickness by sheet count: 39 ÷ 300 = 0.13 mm.'),
            explain: q('Vì chồng giấy thuần cùng loại nên độ dày 1 tờ là t = 39 : 300 = 0,13 mm.', 'For a pure stack of identical sheets, 1-sheet thickness is t = 39 ÷ 300 = 0.13 mm.')
          },
          {
            id: 'm7pk-p2',
            kind: 'connect',
            type: 'mcq',
            skills: ['visual', 'concept'],
            figure: {
              svg: connectP2Svg(),
              alt: q('Thước mm so Chồng A (100 tờ không bìa, 10 mm) với Sách B (100 tờ cùng loại + 2 bìa cứng, 14 mm).', 'mm ruler comparing Stack A (100 sheets no cover, 10 mm) with Book B (100 same sheets + 2 covers, 14 mm).')
            },
            prompt: q(
              'Quan sát thước mm ở trên (Chồng A và Sách B dùng cùng loại giấy): độ dày 1 tờ giấy và tổng độ dày 2 bìa cứng của Sách B là bao nhiêu?',
              'Look at the mm ruler above (Stack A and Book B use the same paper): what is 1-sheet thickness and total thickness of both covers in Book B?'
            ),
            options: [
              opt('Mỗi tờ 0,14 mm; hai bìa cộng lại dày 10 mm', '0.14 mm per sheet; both covers total 10 mm', false, q('10 mm là phần giấy ruột 100 tờ (0,10 mm/tờ), còn hiệu 14 − 10 = 4 mm là tổng 2 bìa.', '10 mm is the 100 paper sheets (0.10 mm/sheet); 14 − 10 = 4 mm is both covers.')),
              opt('Mỗi tờ 0,10 mm; hai bìa cộng lại dày 4 mm', '0.10 mm per sheet; both covers total 4 mm', true, q('Đúng! Từ Chồng A: 10 : 100 = 0,10 mm/tờ. Hiệu Sách B − Chồng A = 14 − 10 = 4 mm cho cả 2 bìa.', 'Correct! From Stack A: 10 ÷ 100 = 0.10 mm/sheet; Book B − Stack A = 14 − 10 = 4 mm for both covers.')),
              opt('Mỗi tờ 0,10 mm; hai bìa cộng lại dày 14 mm', '0.10 mm per sheet; both covers total 14 mm', false, q('14 mm là cả quyển gồm 100 tờ giấy cộng 2 bìa; riêng 2 bìa dày 14 − 10 = 4 mm.', '14 mm is the whole book; both covers alone are 14 − 10 = 4 mm.')),
              opt('Mỗi tờ 0,04 mm; hai bìa cộng lại dày 10 mm', '0.04 mm per sheet; both covers total 10 mm', false, q('Em đã đổi ngược phần giấy ruột (10 mm cho 100 tờ) với phần 2 bìa (4 mm).', 'That swapped the 100 paper sheets (10 mm) with the 2 covers (4 mm).'))
            ],
            explain: q('Chồng A (100 tờ thuần = 10 mm) cho t = 0,10 mm/tờ; Sách B (14 mm) hơn Chồng A đúng 14 − 10 = 4 mm là tổng độ dày 2 bìa.', 'Stack A (100 pure sheets = 10 mm) gives t = 0.10 mm/sheet; Book B (14 mm) exceeds A by 4 mm for both covers.'),
            variants: [
              {
                prompt: q(
                  'Cũng với loại giấy và bộ 2 bìa cứng của Sách B ở trên (100 tờ + 2 bìa = 14 mm), nếu tăng ruột lên 200 tờ thì cả quyển dày bao nhiêu mm?',
                  'Using the same paper and 2 covers as Book B above (100 sheets + 2 covers = 14 mm), if the book has 200 sheets, how thick is it?'
                ),
                options: [
                  opt('24 mm (200 tờ dày 20 mm cộng 4 mm của 2 bìa)', '24 mm (200 sheets = 20 mm plus 4 mm covers)', true, q('Chính xác! Chỉ phần giấy ruột nhân đôi thành 20 mm, còn 2 bìa giữ 4 mm → 24 mm.', 'Exact! Only the paper doubles to 20 mm while covers stay 4 mm → 24 mm.')),
                  opt('28 mm vì số tờ gấp đôi nên độ dày cả quyển gấp đôi', '28 mm because doubling sheets doubles total height', false, q('Nhân đôi 14 mm thành 28 mm là nhân nhầm cả 2 bìa lên thành 4 bìa! Đúng là 20 + 4 = 24 mm.', 'Doubling 14 mm to 28 mm wrongly doubles the covers too! Correct total is 20 + 4 = 24 mm.')),
                  opt('20 mm vì chỉ tính riêng độ dày 200 tờ giấy', '20 mm counting only the 200 paper sheets', false, q('Đừng quên cộng thêm 4 mm của 2 bìa cứng: 20 + 4 = 24 mm.', 'Do not forget to add the 4 mm covers: 20 + 4 = 24 mm.')),
                  opt('18 mm vì cộng thêm 4 mm vào độ dày 14 mm cũ', '18 mm by adding 4 mm to the old 14 mm', false, q('Thêm 100 tờ giấy là thêm 10 mm (không phải 4 mm), nên 14 + 10 = 24 mm.', 'Adding 100 sheets adds 10 mm (not 4 mm), so 14 + 10 = 24 mm.'))
                ],
                explain: q('Khi tăng từ 100 lên 200 tờ, phần giấy tăng gấp đôi từ 10 mm lên 20 mm, còn 2 bìa giữ nguyên 4 mm nên cả quyển dày 20 + 4 = 24 mm.', 'Doubling sheets from 100 to 200 doubles paper from 10 to 20 mm while covers stay 4 mm, giving 24 mm.')
              }
            ]
          },
          {
            id: 'm7pk-p3',
            kind: 'find-error',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q(
              'Quyển vở gồm 100 tờ giấy cùng loại và 2 bìa cứng tổng dày 3 mm. Bạn Minh đo cả quyển được 15 mm rồi tính độ dày 1 tờ là 15 : 100 = 0,15 mm. Minh sai ở điểm nào?',
              'A notebook has 100 identical sheets plus 2 covers totaling 3 mm. Minh measures the whole book as 15 mm and computes 15 ÷ 100 = 0.15 mm per sheet. Where is Minh wrong?'
            ),
            options: [
              opt('Minh chia sai phép tính; 15 chia 100 phải ra 1,5 mm', 'Minh divided wrongly; 15 ÷ 100 equals 1.5 mm', false, q('15 : 100 = 0,15 là phép chia đúng; lỗi là Minh chưa trừ độ dày 2 bìa (3 mm) trước khi chia.', '15 ÷ 100 = 0.15 is arithmetically right; the error is not subtracting the 3 mm covers first.')),
              opt('Chưa trừ 3 mm bìa trước khi chia (đúng 0,12 mm)', 'Forgot to subtract 3 mm covers first (0.12 mm)', true, q('Đúng! Phần giấy ruột chỉ dày 15 − 3 = 12 mm, nên mỗi tờ dày 12 : 100 = 0,12 mm.', 'Right! The paper body is 15 − 3 = 12 mm, giving 12 ÷ 100 = 0.12 mm per sheet.')),
              opt('Minh phải cộng thêm 3 mm bìa thành 18 mm rồi mới chia 100', 'Minh should add 3 mm covers to get 18 mm before dividing', false, q('15 mm đã bao gồm cả 2 bìa nên phải trừ 3 mm chứ không cộng thêm.', '15 mm already includes both covers, so subtract 3 mm instead of adding.')),
              opt('Minh cần chia cho 200 trang thay vì 100 tờ để ra 0,075 mm', 'Minh should divide by 200 pages instead of 100 sheets', false, q('Một tờ giấy gồm 2 trang; muốn tìm độ dày 1 tờ phải chia độ dày phần giấy (12 mm) cho 100 tờ.', 'One sheet has 2 pages; to find 1-sheet thickness, divide paper thickness (12 mm) by 100 sheets.'))
            ],
            explain: q('Phải trừ tổng độ dày 2 bìa (3 mm) khỏi 15 mm để lấy độ dày 100 tờ giấy ruột (12 mm), rồi chia 100 được 0,12 mm/tờ.', 'Subtract total cover thickness (3 mm) from 15 mm to get 12 mm of paper, then divide by 100 for 0.12 mm/sheet.'),
            variants: [
              {
                prompt: q(
                  'Bạn Lan dùng thước thẳng có ĐCNN 1 mm đo trực tiếp 1 tờ giấy lẻ, thấy mép giấy chưa tới vạch 1 mm nên ghi: "Độ dày 1 tờ giấy bằng 0 mm." Lan sai ở điểm nào?',
                  'Lan uses a 1-mm ruler directly on 1 loose sheet, sees it is well under 1 mm, and writes: "1 sheet is 0 mm thick." Where is Lan wrong?'
                ),
                options: [
                  opt('Độ dày 1 tờ nhỏ hơn ĐCNN 1 mm; cần đo chồng nhiều tờ rồi chia', '1 sheet is thinner than the 1 mm division; measure a stack and divide', true, q('Chính xác! Thước ĐCNN 1 mm không đọc trực tiếp được vật dày khoảng 0,1 mm; phải đo chồng n tờ lớn rồi chia cho n.', 'Exact! A 1-mm ruler cannot directly resolve ~0.1 mm; stack many sheets, measure, and divide by n.')),
                  opt('Lan đặt nhầm đầu vạch 0; chỉ cần dịch sang vạch 1 cm là đọc được', 'Lan misplaced the 0 mark; shifting to 1 cm lets her read 1 sheet', false, q('Dịch vạch đầu không làm ĐCNN của thước nhỏ hơn 1 mm; vẫn cần xếp chồng nhiều tờ.', 'Shifting the starting tick does not shrink the 1-mm division; you still need a stack.')),
                  opt('Lan nên ghi 0,5 mm vì mép giấy ở giữa vạch 0 và 1', 'Lan should record 0.5 mm as the edge is midway between 0 and 1', false, q('Một tờ chỉ dày khoảng 0,1 mm; thước 1 mm không đọc được độ dày đó.', 'A sheet is about 0.1 mm; a 1-mm ruler cannot resolve it.')),
                  opt('Lan cần ghi kết quả là 1 mm vì thước có vạch nhỏ nhất là 1 mm', 'Lan should record 1 mm since that is the smallest ruler tick', false, q('Ghi 1 mm cho 1 tờ giấy sẽ phóng đại độ dày thật lên gần 10 lần.', 'Recording 1 mm for 1 sheet overestimates its true thickness by nearly 10×.'))
                ],
                explain: q('Vì độ dày 1 tờ nhỏ hơn nhiều so với ĐCNN 1 mm của thước thẳng, ta phải đo gián tiếp cả chồng nhiều tờ cùng loại rồi chia cho số tờ.', 'Because 1 sheet is far thinner than a 1-mm ruler division, measure a large stack of identical sheets and divide by n.')
              }
            ]
          },
          {
            id: 'm7pk-p4',
            kind: 'what-if',
            type: 'mcq',
            skills: ['reason', 'compute'],
            prompt: q(
              'Giả sử sai số đọc trên thước mm là ±0,5 mm khi đo một chồng giấy thuần (không bìa). Nếu em tăng số tờ đem đo từ 20 tờ lên 200 tờ, sai số ước lượng trên mỗi tờ thay đổi thế nào?',
              'Suppose a mm ruler has a ±0.5 mm reading uncertainty on a pure stack (no covers). If you measure 200 sheets instead of 20 sheets, how does the per-sheet uncertainty change?'
            ),
            options: [
              opt('Tăng gấp 10 lần vì số tờ đem đo tăng gấp 10 lần', 'Increases 10× because 10× more sheets are measured', false, q('Sai số đọc ±0,5 mm được chia đều cho số tờ n nên n càng lớn, sai số mỗi tờ càng nhỏ.', 'The ±0.5 mm reading error is divided by n, so a larger n shrinks per-sheet error.')),
              opt('Giảm 10 lần (từ ±0,025 mm xuống ±0,0025 mm mỗi tờ)', 'Decreases 10× (from ±0.025 mm down to ±0.0025 mm/sheet)', true, q('Đúng! Sai số mỗi tờ là ±0,5 / n: với n = 20 là ±0,025 mm, với n = 200 chỉ còn ±0,0025 mm (giảm 10 lần).', 'Right! Per-sheet error is ±0.5 / n: ±0.025 mm at n = 20 drops 10× to ±0.0025 mm at n = 200.')),
              opt('Giữ nguyên ±0,5 mm vì em vẫn dùng đúng cây thước đó', 'Stays at ±0.5 mm since the same ruler is used', false, q('±0,5 mm là sai số cho cả chồng; khi chia cho n tờ, sai số trên 1 tờ nhỏ đi n lần.', '±0.5 mm is the error on the whole stack; dividing by n shrinks the per-sheet error by n.')),
              opt('Giảm 180 lần vì đo thêm 180 tờ', 'Shrinks 180× because 180 more sheets are measured', false, q('Sai số mỗi tờ là ±0,5 : n; n gấp 200 : 20 = 10 lần, không tính theo hiệu 180.', 'Per-sheet error is ±0.5/n; n grows 10×, not by the difference 180.'))
            ],
            explain: q('Khi chia độ dày đo được cho n tờ, sai số đọc ±0,5 mm cũng chia cho n: tăng n từ 20 lên 200 (gấp 10 lần) làm sai số mỗi tờ giảm 10 lần.', 'Dividing stack thickness by n also divides the ±0.5 mm reading error by n: increasing n from 20 to 200 cuts per-sheet error by 10×.')
          },
          {
            id: 'm7pk-p5',
            kind: 'explain',
            type: 'mcq',
            skills: ['concept', 'reason'],
            prompt: q(
              'Bạn Dũng đo một quyển sách đóng bìa (100 tờ giấy cùng loại + 2 bìa cứng) dày đúng 16 mm, nhưng không biết độ dày 2 bìa và không có quyển thứ hai. Dũng có tính chắc chắn độ dày 1 tờ giấy được không?',
              'Dung measures one bound book (100 identical sheets + 2 covers) as 16 mm, without knowing cover thickness or having a second book. Can Dung uniquely determine 1-sheet thickness?'
            ),
            options: [
              opt('Có, chắc chắn mỗi tờ dày 0,16 mm bằng 16 : 100', 'Yes, each sheet is definitely 0.16 mm from 16 ÷ 100', false, q('16 mm gồm cả 2 bìa chưa biết độ dày nên không thể chia trực tiếp cho 100.', '16 mm includes both unknown covers, so dividing by 100 overestimates sheet thickness.')),
              opt('Không: thiếu độ dày bìa (4 mm → 0,12; 6 mm → 0,10)', 'No: covers missing (4 mm → 0.12; 6 mm → 0.10 mm)', true, q('Chuẩn! Cùng tổng 16 mm cho 100 tờ nhưng nếu 2 bìa dày 4 mm thì t = 0,12 mm, còn 2 bìa dày 6 mm thì t = 0,10 mm.', 'Spot on! Both (4 mm covers, 0.12 mm/sheet) and (6 mm covers, 0.10 mm/sheet) give the exact same 16 mm total.')),
              opt('Có, chỉ cần tự trừ đi 2 mm mặc định cho mọi loại bìa', 'Yes, just subtract a default 2 mm for any cover', false, q('Các loại bìa cứng có độ dày rất khác nhau; không được tự bịa số đo khi thiếu dữ kiện.', 'Book covers vary widely in thickness; never invent an unmeasured cover value.')),
              opt('Không, vì không bao giờ tính được độ dày 1 tờ từ 100 tờ', 'No, because 1-sheet thickness can never come from 100 sheets', false, q('Nếu biết độ dày 2 bìa (hoặc đo thêm quyển thứ hai cùng loại), ta hoàn toàn tính được t.', 'If cover thickness is known (or a second matching book is measured), t can be found easily.'))
            ],
            explain: q('Thiếu dữ kiện độ dày 2 bìa (2c): từ 100t + 2c = 16 có nhiều cặp nghiệm khác nhau (ví dụ 2c = 4 mm ⇒ t = 0,12 mm; 2c = 6 mm ⇒ t = 0,10 mm).', 'Missing cover thickness (2c): 100t + 2c = 16 has multiple solutions (e.g. 2c = 4 mm ⇒ t = 0.12 mm; 2c = 6 mm ⇒ t = 0.10 mm).')
          },
          {
            id: 'm7pk-p6',
            kind: 'compute',
            type: 'numeric',
            skills: ['compute', 'concept'],
            prompt: q(
              'Giả sử hai quyển vở dùng cùng một loại giấy và cùng một bộ 2 bìa cứng giống hệt nhau: quyển 60 tờ dày 9,8 mm, quyển 140 tờ dày 16,2 mm. Tính độ dày trung bình của 1 tờ giấy (mm)?',
              'Suppose two notebooks use identical paper and the exact same pair of covers: a 60-sheet book is 9.8 mm thick and a 140-sheet book is 16.2 mm thick. Find the thickness of 1 sheet (mm).'
            ),
            answer: 0.08,
            unit: q('mm', 'mm'),
            tolerance: 0.001,
            wrongFeedback: q('Lấy hiệu độ dày hai quyển để triệt tiêu 2 bìa: (16,2 − 9,8) : (140 − 60) = 6,4 : 80 = 0,08 mm.', 'Subtract the two books to cancel the identical covers: (16.2 − 9.8) ÷ (140 − 60) = 6.4 ÷ 80 = 0.08 mm.'),
            explain: q('Hai quyển có cùng 2 bìa nên phần chênh lệch 16,2 − 9,8 = 6,4 mm đúng bằng độ dày của 140 − 60 = 80 tờ giấy ⇒ t = 6,4 : 80 = 0,08 mm/tờ (và 2 bìa dày 5,0 mm).', 'Subtracting cancels the identical covers: 16.2 − 9.8 = 6.4 mm equals 140 − 60 = 80 sheets ⇒ t = 6.4 ÷ 80 = 0.08 mm/sheet (covers = 5.0 mm).')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng mô hình chồng giấy thuần, bìa dày cố định và sai số thước mm vào xưởng đóng sách thực tế.', 'Apply pure stacks, fixed covers, and mm-ruler uncertainty to real bookbinding situations.'),
        questions: [
          {
            id: 'm7pk-a1',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'compute'],
            prompt: q(
              'Xưởng sách mini đo một tập 500 tờ giấy (không bìa) dày 55 mm. Nếu đóng một cuốn sách gồm 120 tờ giấy đó kèm 2 bìa cứng tổng dày 3,2 mm, thì 1 tờ dày mấy mm và cả cuốn sách dày mấy mm?',
              'The workshop measures a pure ream of 500 sheets as 55 mm. For a bound book of 120 of those sheets plus 2 covers totaling 3.2 mm, what are 1-sheet thickness and total book thickness?'
            ),
            options: [
              opt('0,11 mm/tờ và cả cuốn dày 13,2 mm', '0.11 mm/sheet and 13.2 mm total', false, q('13,2 mm mới là phần 120 tờ giấy ruột; nhớ cộng thêm 3,2 mm của 2 bìa để ra 16,4 mm.', '13.2 mm is only the 120 sheets; add the 3.2 mm covers to get 16.4 mm.')),
              opt('0,11 mm/tờ và cả cuốn dày 16,4 mm', '0.11 mm/sheet and 16.4 mm total', true, q('Đúng! 1 tờ dày 55 : 500 = 0,11 mm; 120 tờ dày 13,2 mm, cộng 3,2 mm bìa được 16,4 mm.', 'Right! 1 sheet is 55 ÷ 500 = 0.11 mm; 120 sheets = 13.2 mm plus 3.2 mm covers = 16.4 mm.')),
              opt('0,09 mm/tờ và cả cuốn dày 14,0 mm', '0.09 mm/sheet and 14.0 mm total', false, q('55 : 500 = 0,11 mm/tờ (không phải 0,09 mm/tờ).', '55 ÷ 500 = 0.11 mm/sheet (not 0.09 mm/sheet).')),
              opt('0,11 mm/tờ và cả cuốn dày 19,6 mm', '0.11 mm/sheet and 19.6 mm total', false, q('Em đã cộng 2 lần độ dày tổng 2 bìa (3,2 mm đã là tổng cả hai bìa rồi).', '3.2 mm is already the total of both covers, so add 3.2 mm once to get 16.4 mm.'))
            ],
            explain: q('Độ dày 1 tờ là 55 : 500 = 0,11 mm. Cuốn sách 120 tờ + 2 bìa dày 120 × 0,11 + 3,2 = 13,2 + 3,2 = 16,4 mm.', '1 sheet = 55 ÷ 500 = 0.11 mm. Bound book = 120 × 0.11 + 3.2 = 13.2 + 3.2 = 16.4 mm.')
          },
          {
            id: 'm7pk-a2',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'reason'],
            prompt: q(
              'Em đo chồng 100 tờ giấy (không bìa) bằng thước mm (ĐCNN 1 mm), thấy mép chồng nằm giữa vạch 11 mm và 12 mm (giả sử ghi 11,5 ± 0,5 mm). Kết luận nào hợp lý nhất về độ dày 1 tờ?',
              'You measure 100 sheets (no covers) on a 1-mm ruler between 11 mm and 12 mm (recorded as 11.5 ± 0.5 mm). Which conclusion about 1-sheet thickness is most reasonable?'
            ),
            options: [
              opt('Độ dày 1 tờ ước lượng khoảng 0,115 ± 0,005 mm (từ 0,110 đến 0,120 mm)', 'Estimated at about 0.115 ± 0.005 mm (between 0.110 and 0.120 mm)', true, q('Chính xác! Chia cả giá trị đo lẫn sai số cho 100 tờ ta được khoảng 0,110–0,120 mm (0,115 ± 0,005 mm).', 'Exact! Dividing both reading and uncertainty by 100 gives 0.110–0.120 mm (0.115 ± 0.005 mm).')),
              opt('Khoảng 0,12 ± 0,01 mm vì làm tròn số đo lên 12 mm', 'About 0.12 ± 0.01 mm after rounding the reading up to 12 mm', false, q('Ghi 11,5 ± 0,5 mm rồi chia 100 được 0,115 ± 0,005 mm.', 'Record 11.5 ± 0.5 mm and divide by 100: 0.115 ± 0.005 mm.')),
              opt('Độ dày 1 tờ nằm trong khoảng 0,115 ± 0,5 mm (lớn tới 0,615 mm)', 'Lies within 0.115 ± 0.5 mm (up to 0.615 mm per sheet)', false, q('Sai số ±0,5 mm là cho cả chồng 100 tờ; khi chia 100 thì sai số mỗi tờ giảm xuống ±0,005 mm.', '±0.5 mm applies to all 100 sheets; dividing by 100 reduces per-sheet error to ±0.005 mm.')),
              opt('Không ước lượng được vì thước chỉ đọc được số nguyên milimét', 'Cannot be estimated because the ruler only marks whole millimeters', false, q('Chính nhờ đo 100 tờ rồi chia 100, ta ước lượng được tới phần nghìn mm (0,110–0,120 mm).', 'Measuring 100 sheets and dividing by 100 lets us estimate to thousandths of a mm (0.110–0.120 mm).'))
            ],
            explain: q('Chia cả độ dày đo (11,5 mm) và sai số đọc (±0,5 mm) cho 100 tờ ta được ước lượng 0,115 ± 0,005 mm (từ 0,110 đến 0,120 mm).', 'Dividing both 11.5 mm and ±0.5 mm by 100 sheets yields 0.115 ± 0.005 mm (0.110 to 0.120 mm).')
          },
          {
            id: 'm7pk-a3',
            kind: 'explain',
            type: 'open',
            skills: ['apply', 'concept'],
            prompt: q(
              'Nêu một cách đo hợp lý để ước lượng độ dày 1 tờ giấy của một quyển sách đã đóng bìa cứng khi em chỉ có thước mm và không được tháo bìa.',
              'Describe a practical way to estimate the thickness of 1 paper sheet in a hardcover book using only a mm ruler without removing the covers.'
            ),
            points: [
              q('Cách 1: mở 2 bìa ra, đo riêng phần ruột gồm n tờ rồi lấy H chia cho n.', 'Method 1: open both covers, measure only the n-sheet block, and divide H by n.'),
              q('Cách 2: đo 2 quyển cùng giấy và cùng bìa rồi tính (H2 − H1) / (n2 − n1).', 'Method 2: measure 2 books with matching paper & covers, compute (H2 − H1)/(n2 − n1).')
            ],
            model: q(
              'Lật mở 2 bìa cứng ra ngoài, ép phẳng phần giấy ruột gồm n tờ (n = số trang ruột chia 2), đo độ dày H (mm) rồi tính t = H / n. Hoặc dùng 2 quyển cùng giấy và cùng bộ bìa nhưng khác số tờ, lấy hiệu độ dày chia hiệu số tờ để triệt tiêu độ dày bìa.',
              'Open both covers aside, press the n-sheet paper block flat (n = body pages ÷ 2), measure H in mm, and compute t = H / n. Or use two books with identical paper and covers but different sheet counts, dividing thickness difference by sheet-count difference.'
            ),
            explain: q('Mục tiêu cốt lõi là loại bỏ phần 2 bìa dày cố định (bằng cách đo riêng ruột hoặc lấy hiệu hai quyển cùng loại) và đo trên n đủ lớn để giảm sai số thước mm.', 'The key is eliminating the fixed cover thickness (measuring only the body or taking a difference of two matching books) while using a large n to shrink ruler error.')
          }
        ],
        mission: q(
          'Nhiệm vụ thực tế: Lấy một quyển vở ở nhà, lật bỏ 2 bìa, dùng thước kẻ mm đo độ dày phần giấy ruột rồi chia cho số tờ (nhớ: 1 tờ = 2 trang) để tự ước lượng độ dày 1 tờ giấy.',
          'Real-world mission: Take a notebook at home, flip both covers aside, measure the paper block with a mm ruler, and divide by the number of sheets (remember: 1 sheet = 2 pages) to estimate 1-sheet thickness.'
        )
      },

      review: {
        cards: [
          { id: 'm7pk-r1', front: q('Vì sao muốn ước lượng độ dày 1 tờ giấy bằng thước mm ta nên đo chồng nhiều tờ rồi chia?', 'Why should we measure a large stack of sheets and divide when using a mm ruler?'), back: q('Vì 1 tờ giấy mỏng hơn ĐCNN 1 mm; đo n tờ giúp chia nhỏ sai số đọc của thước đi n lần.', 'Because 1 sheet is thinner than the 1-mm ruler division; measuring n sheets divides reading error by n.') },
          { id: 'm7pk-r2', front: q('Khi nào độ dày chồng giấy H tỉ lệ thuận với số tờ n?', 'When is stack thickness H directly proportional to sheet count n?'), back: q('Khi tất cả các tờ cùng loại và không có bìa dày cố định: H = t × n (thương H/n = t không đổi).', 'When all sheets are identical with no fixed covers: H = t × n (constant ratio H/n = t).') },
          { id: 'm7pk-r3', front: q('Vì sao sách gồm n tờ giấy giống nhau và 2 bìa cứng cố định 2c KHÔNG tỉ lệ thuận với n?', 'Why is a book of n identical sheets plus 2 fixed covers 2c NOT directly proportional to n?'), back: q('Vì H = t × n + 2c có hằng số 2c ≠ 0; khi n tăng gấp đôi thì phần 2 bìa không nhân đôi nên H/n thay đổi.', 'Because H = t × n + 2c has nonzero fixed term 2c; doubling n does not double covers, so H/n varies.') },
          { id: 'm7pk-r4', front: q('Nếu chỉ đo một quyển sách đóng bìa mà không biết độ dày 2 bìa thì có tính chắc chắn được độ dày 1 tờ không?', 'If you measure one bound book without knowing cover thickness, can you find 1-sheet thickness uniquely?'), back: q('Không: thiếu dữ kiện độ dày bìa 2c nên có nhiều cặp (t, 2c) cho cùng một tổng độ dày H.', 'No: missing cover thickness 2c allows multiple (t, 2c) pairs to produce the same total H.') },
          { id: 'm7pk-r5', front: q('Làm sao tìm độ dày 1 tờ từ hai quyển vở dùng cùng loại giấy và cùng bộ 2 bìa cứng?', 'How can you find 1-sheet thickness from two notebooks with identical paper and covers?'), back: q('Lấy hiệu độ dày hai quyển chia cho hiệu số tờ: t = (H2 − H1) / (n2 − n1) để triệt tiêu độ dày 2 bìa.', 'Divide the difference in thickness by the difference in sheet counts: t = (H2 − H1) / (n2 − n1), canceling the covers.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
