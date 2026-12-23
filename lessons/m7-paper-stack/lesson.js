/* Lesson: m7-paper-stack — Độ dày chồng giấy: tỉ lệ thuận và bìa cố định
 * Liên môn: Toán 7 (Chương 6 Bài 22 Đại lượng tỉ lệ thuận — KNTT) × Đo lường (KHTN 6 Bài 5 Đo chiều dài, thước mm).
 * Chủ đề: Xưởng sách mini — đo chồng giấy cùng loại để ước lượng 1 tờ, so sánh chồng không bìa (tỉ lệ thuận) với thêm 2 bìa dày cố định,
 * giữ mẫu gốc, hiện thước đúng đơn vị mm, xét thiếu dữ kiện và sai số đo.
 * Luật 91: mọi SVG dùng viewBox <= 400, cỡ chữ VI >= 21, EN >= 18, khoảng cách VI-EN >= 25; chồng giấy vẽ đúng tỉ lệ (data-h), chữ giống nhau ở hai tiếng thì không gắn lớp.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var sz = opts.size || 21, gap = 25;
    var common = ' x="' + x + '" text-anchor="' + (opts.anchor || 'middle') + '" font-weight="' + (opts.weight || '700') + '" fill="' + (opts.fill || '#0f172a') + '"';
    // same text in both languages: no vi/en class, so css/app.css never hides it
    if (vi === en) return '<g class="bi-svg bi-same"><text y="' + y + '" font-size="' + sz + '"' + common + '>' + vi + '</text></g>';
    return '<g class="bi-svg"><text class="vi" y="' + y + '" font-size="' + sz + '"' + common + '>' + vi + '</text>' +
      '<text class="en" y="' + (y + gap) + '" font-size="18"' + common + '>' + en + '</text></g>';
  }

  /* ---- drawing parts ---- */
  function r2(v) { return Math.round(v * 100) / 100; }
  function frame(h, fill, stroke, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="392" height="' + (h - 8) + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/>' + body.join('') + '</svg>';
  }
  /** Block of paper, bottom edge at y = base. Thin lines inside suggest sheets; data-h is the drawn height. */
  function paper(x, base, w, h, role) {
    var s = '<rect data-part="' + (role || 'paper') + '" data-h="' + r2(h) + '" x="' + x + '" y="' + r2(base - h) + '" width="' + w + '" height="' + r2(h) + '" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>';
    for (var y = base - 5; y > base - h + 3; y -= 5) s += '<line data-sheet="1" x1="' + (x + 3) + '" y1="' + r2(y) + '" x2="' + (x + w - 3) + '" y2="' + r2(y) + '" stroke="#7dd3fc" stroke-width="1"/>';
    return s;
  }
  function cover(x, bottom, w, h, role) {
    return '<rect data-part="' + role + '" data-h="' + r2(h) + '" x="' + x + '" y="' + r2(bottom - h) + '" width="' + w + '" height="' + r2(h) + '" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>';
  }
  /** Book: cover (c) + paper (h) + cover (c). */
  function book(x, base, w, h, c) {
    return cover(x, base, w, c, 'cover-bot') + paper(x, base - c, w, h, 'book-paper') + cover(x, base - c - h, w, c, 'cover-top');
  }
  function floor(x1, x2, y) { return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#64748b" stroke-width="2"/>'; }
  function dash(x1, x2, y, color) { return '<line data-dash="1" x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="' + color + '" stroke-width="2" stroke-dasharray="6 4"/>'; }
  function arrowRight(x1, x2, y, color) {
    return '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 10) + '" y2="' + y + '" stroke="' + color + '" stroke-width="3"/>' +
      '<polygon points="' + (x2 - 10) + ',' + (y - 7) + ' ' + x2 + ',' + y + ' ' + (x2 - 10) + ',' + (y + 7) + '" fill="' + color + '"/>';
  }
  /** Ruler with its scale edge at x, from 0 up to max mm. labels: the mm values that get a number. */
  function ruler(x, base, pxPerMm, max, labels) {
    var s = '<rect data-part="ruler" x="' + (x - 20) + '" y="' + (base - max * pxPerMm - 4) + '" width="20" height="' + (max * pxPerMm + 4) + '" fill="#fef9c3" stroke="#334155" stroke-width="1.5"/>';
    for (var mm = 0; mm <= max; mm++) {
      var big = mm % 5 === 0 || labels.indexOf(mm) >= 0, y = base - mm * pxPerMm;
      s += '<line data-tick="' + mm + '" x1="' + (x - (big ? 16 : 9)) + '" y1="' + y + '" x2="' + x + '" y2="' + y + '" stroke="#334155" stroke-width="' + (big ? 2 : 1.2) + '"/>';
    }
    return s + labels.map(function (v) { return T(x - 26, base - v * pxPerMm + 7, String(v), String(v), { anchor: 'end', fill: '#334155' }); }).join('');
  }
  var BLUE = '#0c4a6e', BROWN = '#92400e', GREEN = '#14532d', RED = '#b91c1c';

  function hookSvg() {
    var base = 210, px = 6;   // 6 px = 1 mm; one sheet is 0.12 mm thick
    return frame(302, '#f0f9ff', '#bae6fd', [
      T(200, 32, 'Đo vật nào để tính 1 tờ?', 'Which one to measure?', { fill: BLUE }),
      T(36, 72, 'mm', 'mm', { fill: '#334155' }),
      ruler(70, base, px, 20, [0, 5, 10, 15, 20]), floor(70, 388, base),
      '<rect data-part="one" data-h="' + r2(0.12 * px) + '" x="88" y="' + r2(base - 0.12 * px) + '" width="56" height="' + r2(0.12 * px) + '" fill="#0284c7"/>',
      '<rect data-part="ten" data-h="' + r2(1.2 * px) + '" x="160" y="' + r2(base - 1.2 * px) + '" width="60" height="' + r2(1.2 * px) + '" fill="#bae6fd" stroke="#0284c7" stroke-width="1"/>',
      paper(238, base, 60, 12 * px, 'hundred'),
      book(316, base, 60, 12 * px, 2 * px),
      '<circle cx="346" cy="162" r="16" fill="#ffffff" stroke="#b45309" stroke-width="1.5"/>', T(346, 169.5, '?', '?', { fill: BROWN }),
      T(114, 238, '1 tờ', '1 sheet'), T(190, 238, '10 tờ', '10'), T(268, 238, '100 tờ', '100'), T(346, 238, 'Vở', 'Book', { fill: BROWN })
    ]);
  }

  function whyCard1Svg() {
    var base = 200, h = 34;
    return frame(300, '#f8fafc', '#cbd5e1', [
      T(200, 32, '1. Không bìa: tỉ lệ thuận', '1. No covers: proportional'),
      paper(36, base, 88, h), paper(156, base, 88, 2 * h), paper(276, base, 88, 3 * h), floor(20, 380, base),
      T(80, base - h - 8, 'H', 'H', { fill: BLUE }), T(200, base - 2 * h - 8, '2H', '2H', { fill: BLUE }), T(320, base - 3 * h - 5, '3H', '3H', { fill: BLUE }),
      T(80, 226, 'n tờ', 'n sheets'), T(200, 226, '2n tờ', '2n sheets'), T(320, 226, '3n tờ', '3n sheets'),
      T(200, 280, 'H = t × n', 'H = t × n', { fill: BLUE })
    ]);
  }

  function whyCard2Svg() {
    var base = 210, h = 40, c = 11, one = h + 2 * c;
    return frame(306, '#f8fafc', '#cbd5e1', [
      T(200, 32, '2. Có 2 bìa: không tỉ lệ thuận', '2. With 2 covers: not proportional'),
      book(48, base, 104, h, c), book(212, base, 104, 2 * h, c), floor(20, 380, base),
      T(100, base - one - 8, 'H', 'H', { fill: BROWN }),
      dash(204, 324, base - 2 * one, RED), T(352, base - 2 * one + 7, '2H', '2H', { fill: RED }),
      T(100, 236, 'n tờ + bìa', 'n + covers'), T(264, 236, '2n tờ + bìa', '2n + covers'),
      T(200, 288, 'H = t × n + 2c', 'H = t × n + 2c', { fill: BROWN })
    ]);
  }

  function whyCard3Svg() {
    var base = 214;
    return frame(284, '#f8fafc', '#cbd5e1', [
      T(200, 32, '3. Sai số đọc chia đều cho n tờ', '3. n sheets share the reading error'),
      paper(40, base, 110, 96), '<rect data-part="err-stack" x="34" y="106" width="122" height="24" fill="#fca5a5" fill-opacity="0.75" stroke="#b91c1c" stroke-width="1.5"/>',
      arrowRight(168, 238, 166, GREEN), T(202, 150, '÷ n', '÷ n', { fill: GREEN }),
      '<rect data-part="one-sheet" x="250" y="' + (base - 3) + '" width="110" height="3" fill="#0284c7"/>',
      '<rect data-part="err-one" x="244" y="' + (base - 4) + '" width="122" height="2" fill="#fca5a5" stroke="#b91c1c" stroke-width="0.8"/>',
      floor(24, 376, base),
      T(95, 240, 'Cả chồng', 'Whole stack'), T(305, 240, 'Mỗi tờ', 'Each sheet')
    ]);
  }

  function connectP2Svg() {
    var base = 214, px = 7;   // 7 px = 1 mm: A = 7 mm, B = 12 mm = 2.5 + 7 + 2.5
    return frame(286, '#f8fafc', '#cbd5e1', [
      T(200, 32, 'Cùng một loại giấy', 'Same kind of paper'),
      T(44, 92, 'mm', 'mm', { fill: '#334155' }),
      ruler(78, base, px, 15, [0, 7, 12]), floor(78, 380, base),
      paper(104, base, 110, 7 * px, 'A'), book(250, base, 110, 7 * px, 2.5 * px),
      dash(78, 104, base - 7 * px, '#0284c7'), dash(78, 250, base - 12 * px, '#b45309'),
      T(159, 240, 'A: 100 tờ', 'A: 100 sheets', { fill: BLUE }), T(305, 240, 'B: có bìa', 'B: + covers', { fill: BROWN })
    ]);
  }

  function summarySvg() {
    var base = 170;
    return frame(284, '#f0f9ff', '#bae6fd', [
      T(92, 32, 'Không bìa', 'No covers', { fill: BLUE }), T(288, 32, 'Có 2 bìa', 'With 2 covers', { fill: BROWN }),
      '<line x1="180" y1="20" x2="180" y2="264" stroke="#94a3b8" stroke-width="1.5"/>',
      paper(48, base, 88, 80), book(244, base, 88, 60, 10), floor(18, 166, base), floor(206, 370, base),
      T(92, 202, 'H = t × n', 'H = t × n', { fill: BLUE }), T(288, 202, 'H = t × n + 2c', 'H = t × n + 2c', { fill: BROWN }),
      T(92, 236, 'Tỉ lệ thuận', 'Proportional'), T(288, 236, 'Không tỉ lệ thuận', 'Not proportional')
    ]);
  }

  function kpSvg(i) {
    var art = [
      paper(24, 122, 44, 36) + paper(80, 122, 44, 72) + floor(16, 132, 122),
      book(36, 122, 76, 56, 11) + floor(16, 132, 122),
      paper(24, 122, 54, 76) + '<rect x="19" y="38" width="64" height="16" fill="#fca5a5" fill-opacity="0.75" stroke="#b91c1c" stroke-width="1.5"/>' +
        '<rect x="94" y="119" width="36" height="3" fill="#0284c7"/>' + floor(14, 136, 122)
    ][i];
    var t = [['Không bìa: tỉ lệ thuận', 'No covers: proportional'], ['Không tỉ lệ thuận', 'Not proportional'], ['Nhiều tờ, sai số nhỏ', 'More sheets, less error']][i];
    var c = [['#e0f2fe', '#0284c7'], ['#fef3c7', '#d97706'], ['#dcfce7', '#15803d']][i];
    return frame(148, c[0], c[1], [art, T(262, i === 2 ? 70 : 54, t[0], t[1])].concat(i === 0 ? T(262, 118, 'H = t × n', 'H = t × n', { fill: BLUE }) : i === 1 ? T(262, 118, 'H = t × n + 2c', 'H = t × n + 2c', { fill: BROWN }) : ''));
  }

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function opt(vi, en, correct, feedback) {
    return { text: { vi: vi, en: en }, correct: !!correct, feedback: feedback };
  }

  KL.registerLesson({
    id: 'm7-paper-stack',
    version: 2,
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
          'Một tờ giấy in quá mỏng, không đọc trực tiếp bằng thước milimét (ĐCNN 1 mm). Trên bàn xưởng sách có 1 tờ lẻ, chồng 10 tờ, chồng 100 tờ (không bìa) và quyển vở bọc bìa cứng chưa biết độ dày bìa.',
          'One sheet of paper is too thin to read directly on a 1-mm ruler. On the workshop table sit 1 loose sheet, 10 sheets, 100 sheets (no covers), and a hardcover book with unknown cover thickness.'
        ),
        prompt: q(
          'Để ước lượng độ dày 1 tờ giấy (mm) chính xác nhất chỉ bằng một lần đo thước mm, em chọn đo vật nào?',
          'To estimate 1-sheet thickness (mm) most accurately with a single 1-mm ruler reading, which item should you measure?'
        ),
        figure: {
          svg: hookSvg(),
          alt: q('Bốn vật cạnh thước chia 1 mm: 1 tờ lẻ gần như không thấy bề dày, chồng 10 tờ hơn 1 mm, chồng 100 tờ cao 12 mm và quyển vở có 2 bìa, ghi dấu hỏi vì chưa biết bìa dày bao nhiêu.', 'Four items beside a 1-mm ruler: 1 loose sheet with almost no visible thickness, 10 sheets just over 1 mm, 100 sheets 12 mm high, and a book with 2 covers, marked ? because the cover thickness is unknown.')
        },
        options: [
          opt('Đo trực tiếp 1 tờ lẻ để khỏi phải chia cho số tờ', 'Measure 1 loose sheet directly to skip dividing', false, q('Một tờ (~0,1 mm) mỏng hơn nhiều so với ĐCNN 1 mm nên thước không đọc trực tiếp được.', 'One sheet (~0.1 mm) is far thinner than the 1-mm division, so the ruler cannot resolve it.')),
          opt('Đo chồng 10 tờ không bìa rồi chia kết quả cho 10', 'Measure 10 loose sheets and divide the reading by 10', false, q('Chồng 10 tờ chỉ hơn 1 mm một chút, nên đọc lệch một chút là kết quả đã sai nhiều.', 'Ten sheets are only just over 1 mm, so a small misreading already spoils the result.')),
          opt('Đo chồng 100 tờ không bìa rồi chia kết quả cho 100', 'Measure 100 loose sheets and divide the reading by 100', true, q('Đúng rồi! Chồng 100 tờ không bìa đọc rõ 12 mm (0,12 mm/tờ), không vướng bìa và chia nhỏ sai số đọc đi 100 lần.', 'Right! 100 sheets without covers read cleanly at 12 mm (0.12 mm/sheet), avoid unknown covers, and divide reading error by 100.')),
          opt('Đo quyển vở 100 tờ có bìa cứng để khỏi phải đếm tờ', 'Measure the 100-sheet hardcover book to skip counting', false, q('Chưa biết độ dày 2 bìa cứng nên đo cả quyển sẽ làm số ước lượng mỗi tờ bị lớn hơn thực tế.', 'Without knowing the 2 covers’ thickness, measuring the whole book overestimates each sheet.')),
        ],
        answer: 2,
        reveal: q(
          'Đo chồng lớn không bìa (100 tờ = 12 mm ⇒ 0,12 mm/tờ) vừa loại bỏ ảnh hưởng của bìa cứng vừa chia nhỏ sai số đọc thước 1 mm đi 100 lần.',
          'Measuring a large stack without covers (100 sheets = 12 mm ⇒ 0.12 mm/sheet) avoids unknown covers and divides 1-mm ruler error by 100.'
        )
      },

      explore: {
        intro: q(
          'Đi đủ 4 chặng: Dự đoán → Đo chồng 50, 100, 200 tờ cạnh mẫu gốc trên thước mm (có/không 2 bìa cứng) → Giải thích → So sánh hai loại giấy.',
          'Complete all 4 stages: Predict → Measure 50, 100, 200 sheets beside the base on a mm ruler (with/without 2 covers) → Explain → Compare two paper types.'
        ),
        widget: 'm7-paper-stack/stack-gauge',
        tasks: [
          { id: 'predict', auto: true, text: q('Dự đoán độ dày khi tăng từ 50 lên 100 tờ VÀ thêm 2 bìa cứng tổng 4,0 mm so với mẫu gốc 5,0 mm.', 'Predict thickness when going from 50 to 100 sheets PLUS 2 fixed covers (4.0 mm) vs the 5.0 mm base.') },
          { id: 'try', auto: true, text: q('Thử đổi số tờ (50, 100, 200) và bật chế độ thêm 2 bìa cứng (4,0 mm) để so H và thương H/n.', 'Switch sheet counts (50, 100, 200) and turn on 2 fixed covers (4.0 mm) to compare H and H/n.') },
          { id: 'explain', auto: true, text: q('Giải thích vì sao độ dày cả quyển có 2 bìa cứng cố định không tỉ lệ thuận với số tờ n.', 'Explain why total thickness with 2 fixed covers is not directly proportional to n.') },
          { id: 'solve', auto: true, text: q('So sánh độ dày 1 tờ của hai quyển 100 tờ cùng bộ 2 bìa 4,0 mm (13,0 mm so với 15,0 mm).', 'Compare 1-sheet thickness of two 100-sheet books sharing 4.0 mm covers (13.0 mm vs 15.0 mm).') }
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
                alt: q('Ba chồng giấy không bìa n tờ, 2n tờ, 3n tờ cao lần lượt H, 2H, 3H.', 'Three stacks without covers, n, 2n and 3n sheets, are H, 2H and 3H high.'),
                text: q('Chồng giấy không bìa: H = t × n tỉ lệ thuận với n, thương H/n không đổi.', 'Stack without covers: H = t × n is directly proportional to n; H/n stays constant.')
              },
              {
                svg: whyCard2Svg(),
                alt: q('Hai quyển cùng bộ bìa: quyển n tờ cao H, quyển 2n tờ thấp hơn vạch 2H.', 'Two books with the same covers: the n-sheet book is H high, the 2n-sheet book stays below the 2H line.'),
                text: q('Thêm 2 bìa cố định 2c: H = t × n + 2c không tỉ lệ thuận với n vì H/n đổi.', 'With 2 fixed covers 2c: H = t × n + 2c is not proportional to n because H/n varies.')
              },
              {
                svg: whyCard3Svg(),
                alt: q('Dải đỏ sai số đọc trên cả chồng giấy rộng; chia cho n tờ, dải đỏ của mỗi tờ rất hẹp.', 'The red error band on the whole stack is wide; shared by n sheets, the band for each sheet is very thin.'),
                text: q('Một tờ mỏng hơn vạch 1 mm. Đo chồng nhiều tờ thì sai số đọc chia đều cho các tờ.', 'One sheet is thinner than 1 mm. In a tall stack, all sheets share the reading error.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Toán 7 KNTT Bài 22, KHTN 6 Bài 5. Các số đo đều giả sử. Kết quả 1 tờ được làm tròn cho hợp với thước chia 1 mm.',
              'Maths 7 KNTT L22, Science 6 L5. All measurements are assumed. One-sheet results are rounded to suit a 1-mm ruler.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'm7pk-w1',
              type: 'mcq',
              prompt: q(
                'Chồng 200 tờ giấy cùng loại (không bìa) dày 18 mm. Nếu chỉ lấy 50 tờ giấy đó (không bìa), chồng dày bao nhiêu mm?',
                'A stack of 200 identical sheets without covers measures 18 mm. How thick is a stack of 50 of the same sheets?'
              ),
              options: [
                opt('9,0 mm vì giảm số tờ đi một nửa chồng', '9.0 mm from halving the stack height', false, q('50 tờ có phải là một nửa của 200 tờ không?', 'Is 50 sheets really half of 200 sheets?')),
                opt('4,5 mm vì 50 tờ bằng 1/4 của 200 tờ', '4.5 mm since 50 is 1/4 of 200 sheets', true, q('Đúng! Vì tỉ lệ thuận nên 50 tờ dày 18 : 4 = 4,5 mm (mỗi tờ 0,09 mm).', 'Right! By direct proportion, 50 sheets measure 18 ÷ 4 = 4.5 mm (0.09 mm/sheet).')),
                opt('3,6 mm vì lấy độ dày 18 mm chia cho 5', '3.6 mm from dividing 18 mm by five', false, q('200 tờ gấp mấy lần 50 tờ? Độ dày cũng gấp từng ấy lần.', 'How many times 50 is 200? The thickness scales by the same number.')),
                opt('6,0 mm vì trừ đi 12 mm giấy lấy bớt', '6.0 mm by subtracting 12 mm removed', false, q('Bớt tờ thì độ dày giảm theo số lần, không phải trừ một số tự chọn.', 'Fewer sheets shrink the thickness by a factor, not by a chosen amount.'))
              ],
              explain: q('Vì không có bìa nên độ dày tỉ lệ thuận với số tờ: 50 tờ bằng 1/4 của 200 tờ nên dày 18 : 4 = 4,5 mm.', 'Without covers, thickness is proportional to sheet count: 50 is 1/4 of 200, giving 18 ÷ 4 = 4.5 mm.')
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: summarySvg(),
          alt: q('Bên trái: chồng giấy không bìa, H = t × n, tỉ lệ thuận. Bên phải: quyển có 2 bìa, H = t × n + 2c, không tỉ lệ thuận.', 'Left: a stack without covers, H = t × n, proportional. Right: a book with 2 covers, H = t × n + 2c, not proportional.')
        },
        keyPoints: [
          {
            svg: kpSvg(0),
            alt: q('Hai chồng giấy không bìa: gấp đôi số tờ thì cao gấp đôi.', 'Two stacks without covers: twice the sheets, twice the height.'),
            text: q('Không bìa: H = tn tỉ lệ thuận với n.', 'No covers: H = tn is proportional to n.')
          },
          {
            svg: kpSvg(1),
            alt: q('Quyển sách gồm giấy ở giữa và hai bìa cứng trên, dưới.', 'A book: paper in the middle, a hard cover above and below.'),
            text: q('Có 2 bìa: H = tn + 2c, không tỉ lệ thuận.', '2 fixed covers: H = tn + 2c, not proportional.')
          },
          {
            svg: kpSvg(2),
            alt: q('Chồng giấy cao có dải sai số đọc ở mép trên, cạnh một tờ rất mỏng.', 'A tall stack with an error band at its top edge, next to one very thin sheet.'),
            text: q('Đo càng nhiều tờ, sai số tính cho mỗi tờ càng nhỏ.', 'The more sheets you measure, the smaller the error per sheet.')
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
              'Xưởng sách đo một chồng 300 tờ giấy cùng loại (không bìa) bằng thước ĐCNN 1 mm được 39 mm. Ước lượng độ dày trung bình 1 tờ (làm tròn tới 0,01 mm)?',
              'The workshop measures 300 identical sheets (no covers) on a 1-mm ruler as 39 mm. Estimate 1-sheet thickness in mm (to the nearest 0.01 mm).'
            ),
            answer: 0.13,
            unit: q('mm', 'mm'),
            tolerance: 0.001,
            wrongFeedback: q('Chồng này không có bìa. Mỗi tờ chiếm một phần bằng nhau của cả chồng.', 'This stack has no covers. Each sheet takes an equal share of it.'),
            explain: q('Chồng không có bìa nên mỗi tờ dày 39 : 300 = 0,13 mm. Thước chia 1 mm nên chỉ làm tròn tới 0,01 mm.', 'The stack has no covers, so one sheet is 39 ÷ 300 = 0.13 mm. With a 1-mm ruler, rounding to 0.01 mm is enough.')
          },
          {
            id: 'm7pk-p2',
            kind: 'connect',
            type: 'mcq',
            skills: ['visual', 'concept'],
            figure: {
              svg: connectP2Svg(),
              alt: q('Thước mm đúng tỉ lệ: Chồng A có 100 tờ không bìa, cao 7 mm; Sách B có 100 tờ cùng loại và 2 bìa cứng, cao 12 mm.', 'To-scale mm ruler: Stack A has 100 sheets without covers, 7 mm high; Book B has 100 sheets of the same paper and 2 hard covers, 12 mm high.')
            },
            prompt: q('Cùng một loại giấy: Chồng A có 100 tờ không bìa, dày 7 mm. Sách B có 100 tờ và 2 bìa cứng, dày 12 mm. Mỗi tờ và cả 2 bìa dày bao nhiêu?',
              'Same paper: Stack A has 100 sheets, no covers, 7 mm thick. Book B has 100 sheets plus 2 hard covers, 12 mm thick. How thick are one sheet and both covers?'),
            options: [
              opt('Mỗi tờ 0,12 mm; tổng 2 bìa dày 7 mm', '0.12 mm per sheet; both covers 7 mm', false, q('Độ dày của Sách B gồm cả bìa. Chồng nào chỉ có giấy?', 'Book B’s thickness includes covers. Which stack is paper only?')),
              opt('Mỗi tờ 0,07 mm; tổng 2 bìa dày 5 mm', '0.07 mm per sheet; both covers 5 mm', true, q('Đúng! Chồng A cho độ dày mỗi tờ, phần Sách B dày hơn là của 2 bìa.', 'Right! Stack A gives the sheet, and the extra in Book B is the covers.')),
              opt('Mỗi tờ 0,07 mm; tổng 2 bìa dày 12 mm', '0.07 mm per sheet; both covers 12 mm', false, q('Con số cho bìa đang là của cả quyển, gồm cả giấy.', 'The cover value is the whole book, paper included.')),
              opt('Mỗi tờ 0,05 mm; tổng 2 bìa dày 7 mm', '0.05 mm per sheet; both covers 7 mm', false, q('Hai phần bị đổi chỗ cho nhau: xem lại phần nào là giấy, phần nào là bìa.', 'The two parts are swapped: check which is paper and which is cover.'))
            ],
            explain: q('Chồng A: 7 : 100 = 0,07 mm mỗi tờ. Sách B dày hơn 12 − 7 = 5 mm, đó là 2 bìa.',
              'Stack A: 7 ÷ 100 = 0.07 mm per sheet. Book B is 12 − 7 = 5 mm thicker, which is the 2 covers.'),
            variants: [{
            prompt: q('Sách B có 100 tờ và 2 bìa cứng, dày 12 mm; riêng 100 tờ giấy dày 7 mm. Nếu ruột có 200 tờ cùng loại thì cả quyển dày bao nhiêu?',
              'Book B has 100 sheets plus 2 hard covers, 12 mm thick; the 100 sheets alone are 7 mm. With 200 such sheets inside, how thick is the book?'),
            options: [
              opt('19 mm, vì giấy dày gấp đôi, bìa giữ nguyên', '19 mm, as paper doubles and covers stay', true, q('Đúng! Chỉ phần giấy thay đổi theo số tờ.', 'Right! Only the paper part changes with the sheet count.')),
              opt('24 mm, vì số tờ gấp đôi thì sách dày gấp đôi', '24 mm, as twice the sheets doubles the book', false, q('Khi thêm giấy, sách có thêm bìa không?', 'When you add paper, does the book gain covers?')),
              opt('14 mm, vì chỉ cần tính phần giấy bên trong', '14 mm, as only the paper inside counts', false, q('Đề hỏi cả quyển, không chỉ phần ruột.', 'The question asks for the whole book, not only the inside.')),
              opt('17 mm, vì thêm giấy thì cộng thêm phần bìa', '17 mm, as adding paper adds the cover part', false, q('Phần thêm vào là 100 tờ giấy, không phải bìa.', 'What is added is 100 sheets of paper, not covers.'))
            ],
            explain: q('Giấy 200 × 0,07 = 14 mm, cộng 5 mm bìa được 19 mm.',
              'Paper is 200 × 0.07 = 14 mm; plus 5 mm of covers makes 19 mm.')
            }]
          },
          {
            id: 'm7pk-p3',
            kind: 'find-error',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q('Quyển vở vẽ 100 tờ dày 21 mm. Minh đo một tấm bìa được 2 mm rồi tính (21 − 2) : 100 = 0,19 mm mỗi tờ. Minh sai ở đâu?',
              'A 100-sheet drawing book is 21 mm thick. Minh measures one cover as 2 mm and computes (21 − 2) ÷ 100 = 0.19 mm per sheet. What is wrong?'),
            options: [
              opt('Không được trừ bìa, phải lấy 21 chia cho 100', 'Covers must stay in: divide 21 by 100 instead', false, q('21 mm có cả phần không phải giấy ruột, nên không chia thẳng được.', '21 mm includes parts that are not paper, so do not divide it directly.')),
              opt('Mới trừ một tấm bìa, trong khi sách có hai tấm', 'Only one cover was removed, but there are two', true, q('Đúng! Bìa trước và bìa sau đều nằm trong số đo 21 mm.', 'Right! Front and back covers are both inside the 21 mm.')),
              opt('Phải cộng thêm 2 mm bìa vào 21 mm rồi chia', 'Add the 2 mm cover to 21 mm before dividing', false, q('Số đo 21 mm đã gồm bìa rồi. Cộng thêm thì phần giấy càng dày sai.', 'The 21 mm already includes covers. Adding more makes the paper too thick.')),
              opt('Phải chia cho 200, vì mỗi tờ giấy có hai trang', 'Divide by 200, as each sheet has two pages', false, q('Đề hỏi độ dày mỗi tờ, không hỏi mỗi trang.', 'The question is about each sheet, not each page.'))
            ],
            explain: q('Bỏ cả hai bìa: 21 − 2 × 2 = 17 mm giấy, 17 : 100 = 0,17 mm mỗi tờ.',
              'Remove both covers: 21 − 2 × 2 = 17 mm of paper, and 17 ÷ 100 = 0.17 mm per sheet.'),
            variants: [
              {
                prompt: q(
                  'Lan dùng thước ĐCNN 1 mm đo trực tiếp 1 tờ giấy lẻ, thấy mép chưa tới vạch 1 mm nên ghi: "Độ dày 1 tờ bằng 0 mm." Lan sai ở đâu?',
                  'Lan measures 1 loose sheet directly on a 1-mm ruler, sees it under 1 mm, and writes: "1 sheet is 0 mm thick." Where is Lan wrong?'
                ),
                options: [
                  opt('1 tờ nhỏ hơn ĐCNN 1 mm; cần đo chồng nhiều tờ rồi chia', '1 sheet is under 1 mm; measure a large stack and divide', true, q('Chính xác! Thước ĐCNN 1 mm không đọc trực tiếp được vật dày khoảng 0,1 mm; phải đo chồng n tờ lớn rồi chia cho n.', 'Right! A 1-mm ruler cannot directly resolve ~0.1 mm; stack many sheets, measure, and divide by n.')),
                  opt('Đặt nhầm vạch 0; chỉ cần dịch sang vạch 1 cm là đọc được', 'Misplaced zero; shifting to 1 cm lets you read 1 sheet', false, q('Dịch vạch đầu không làm ĐCNN của thước nhỏ hơn 1 mm; vẫn cần xếp chồng nhiều tờ.', 'Shifting the starting tick does not shrink the 1-mm division; you still need a stack.')),
                  opt('Nên ghi 0,5 mm vì mép giấy nằm giữa vạch 0 và vạch 1 mm', 'Should write 0.5 mm as the edge lies between 0 and 1 mm', false, q('Một tờ chỉ dày khoảng 0,1 mm; thước 1 mm không đọc được độ dày đó.', 'A sheet is about 0.1 mm; a 1-mm ruler cannot resolve it.')),
                  opt('Cần ghi kết quả 1 mm vì vạch nhỏ nhất trên thước là 1 mm', 'Should write 1 mm since that is the smallest ruler tick', false, q('Ghi 1 mm cho 1 tờ giấy sẽ phóng đại độ dày thật lên gần 10 lần.', 'Recording 1 mm for 1 sheet overestimates its true thickness by nearly 10×.'))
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
            prompt: q('Thước chia 1 mm có sai số đọc ±0,5 mm. Muốn sai số tính cho mỗi tờ chỉ còn ±0,001 mm, cần xếp chồng khoảng bao nhiêu tờ?',
              'A 1-mm ruler has a reading error of ±0.5 mm. To bring the error per sheet down to ±0.001 mm, about how many sheets should you stack?'),
            options: [
              opt('Khoảng 50 tờ', 'About 50 sheets', false, q('Với chừng này tờ, sai số mỗi tờ vẫn còn lớn hơn mức cần.', 'With this many, the error per sheet is still above the target.')),
              opt('Khoảng 500 tờ', 'About 500 sheets', true, q('Đúng! Đó cũng là số tờ của một ram giấy in.', 'Right! That is also one ream of printer paper.')),
              opt('Khoảng 1 000 tờ', 'About 1,000 sheets', false, q('Nhiều hơn mức cần. Tính thử sai số của mỗi tờ khi xếp chừng này.', 'More than needed. Work out the error per sheet for this many.')),
              opt('Khoảng 5 000 tờ', 'About 5,000 sheets', false, q('Thừa rất nhiều. Tính thử sai số của mỗi tờ khi xếp chừng này.', 'Far more than needed. Work out the error per sheet for this many.'))
            ],
            explain: q('Sai số chia đều cho số tờ, nên số tờ là 0,5 : 0,001 = 500.',
              'The error is shared by all sheets, so the number needed is 0.5 ÷ 0.001 = 500.')
          },
          {
            id: 'm7pk-p5',
            kind: 'explain',
            type: 'mcq',
            skills: ['concept', 'reason'],
            prompt: q(
              'Dũng đo một quyển sách 100 tờ có 2 bìa cứng, dày 16 mm. Dũng không biết bìa dày bao nhiêu. Có tính chắc chắn được độ dày mỗi tờ không?',
              'Dung measures a 100-sheet book with 2 hard covers: 16 mm. The cover thickness is unknown. Can the thickness of one sheet be found for certain?'
            ),
            options: [
              opt('Có, chắc chắn mỗi tờ dày 0,16 mm bằng 16 : 100', 'Yes, each sheet is definitely 0.16 mm from 16 ÷ 100', false, q('16 mm gồm cả 2 bìa chưa biết độ dày nên không thể chia trực tiếp cho 100.', '16 mm includes both unknown covers, so dividing by 100 overestimates sheet thickness.')),
              opt('Không: thiếu độ dày bìa (4 mm → 0,12; 6 mm → 0,10)', 'No: covers unknown (4 mm → 0.12; 6 mm → 0.10 mm)', true, q('Đúng! Cùng tổng 16 mm cho 100 tờ nhưng nếu 2 bìa dày 4 mm thì t = 0,12 mm, còn 2 bìa dày 6 mm thì t = 0,10 mm.', 'Right! Both (4 mm covers, 0.12 mm/sheet) and (6 mm covers, 0.10 mm/sheet) give the exact same 16 mm total.')),
              opt('Có, chỉ cần tự trừ 2 mm mặc định cho mọi loại bìa', 'Yes, just subtract a default 2 mm for any covers', false, q('Các loại bìa cứng có độ dày rất khác nhau; không được tự bịa số đo khi thiếu dữ kiện.', 'Book covers vary widely in thickness; never invent an unmeasured cover value.')),
              opt('Không, vì không bao giờ tính được 1 tờ từ 100 tờ', 'No, because 1-sheet thickness never comes from 100', false, q('Nếu biết độ dày 2 bìa (hoặc đo thêm quyển thứ hai cùng loại), ta hoàn toàn tính được t.', 'If cover thickness is known (or a second matching book is measured), t can be found easily.'))
            ],
            explain: q('Thiếu dữ kiện độ dày 2 bìa (2c): từ 100t + 2c = 16 có nhiều cặp nghiệm khác nhau (ví dụ 2c = 4 mm ⇒ t = 0,12 mm; 2c = 6 mm ⇒ t = 0,10 mm).', 'Missing cover thickness (2c): 100t + 2c = 16 has multiple solutions (e.g. 2c = 4 mm ⇒ t = 0.12 mm; 2c = 6 mm ⇒ t = 0.10 mm).')
          },
          {
            id: 'm7pk-p6',
            kind: 'compute',
            type: 'numeric',
            skills: ['compute', 'concept'],
            prompt: q(
              'Hai quyển vở cùng loại giấy, cùng bộ bìa: quyển 60 tờ dày 9,8 mm, quyển 140 tờ dày 16,2 mm. Mỗi tờ giấy dày bao nhiêu mi-li-mét?',
              'Two notebooks share the same paper and covers: 60 sheets measure 9.8 mm, 140 sheets measure 16.2 mm. How thick is one sheet in millimetres?'
            ),
            answer: 0.08,
            unit: q('mm', 'mm'),
            tolerance: 0.001,
            wrongFeedback: q('Hai quyển giống nhau ở phần nào? Phần dày thêm là do đâu?', 'What do the two books share? What makes one thicker?'),
            explain: q('Hai quyển có cùng 2 bìa nên phần chênh lệch 16,2 − 9,8 = 6,4 mm đúng bằng độ dày của 140 − 60 = 80 tờ giấy ⇒ t = 6,4 : 80 = 0,08 mm/tờ (và 2 bìa dày 5,0 mm).', 'Subtracting cancels the identical covers: 16.2 − 9.8 = 6.4 mm equals 140 − 60 = 80 sheets ⇒ t = 6.4 ÷ 80 = 0.08 mm/sheet (covers = 5.0 mm).')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng tỉ lệ thuận, kiểm tra số đo bất hợp lý và làm tròn đúng ĐCNN 1 mm vào xưởng đóng sách.', 'Apply direct proportion, spot impossible readings, and round properly for a 1-mm ruler in bookbinding.'),
        questions: [
          {
            id: 'm7pk-a1',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'reason'],
            prompt: q('Bốn quyển vở cùng loại giấy, cùng bộ bìa: 50 tờ dày 10 mm, 100 tờ dày 17 mm, 150 tờ dày 24 mm, 200 tờ dày 34 mm. Số đo nào đáng ngờ?',
              'Four notebooks share the same paper and covers: 50 sheets 10 mm, 100 sheets 17 mm, 150 sheets 24 mm, 200 sheets 34 mm. Which reading looks wrong?'),
            options: [
              opt('50 tờ dày 10 mm, vì phải bằng nửa của 17 mm', '50 sheets at 10 mm, as it must be half of 17', false, q('Vở có bìa. Bớt nửa số tờ thì bìa có mỏng đi một nửa không?', 'These have covers. Do covers halve when the sheets halve?')),
              opt('200 tờ dày 34 mm, vì mỗi 50 tờ chỉ thêm 7 mm', '200 sheets at 34 mm, as 50 sheets add only 7', true, q('Đúng! Ba quyển đầu tăng đều 7 mm, quyển cuối lại nhảy 10 mm.', 'Right! The first three rise by 7 mm each, but the last jumps by 10 mm.')),
              opt('150 tờ dày 24 mm, vì phải gấp ba lần 10 mm', '150 sheets at 24 mm, as it must be triple 10', false, q('Gấp ba chỉ đúng khi không có bìa. So mức tăng giữa các quyển.', 'Tripling only works without covers. Compare the steps between books.')),
              opt('Không số nào sai, vì 34 mm gấp đôi 17 mm', 'None is wrong, as 34 mm is exactly twice 17', false, q('Có bìa thì gấp đôi số tờ có làm cả quyển dày gấp đôi không?', 'With covers, does doubling the sheets double the whole book?'))
            ],
            explain: q('Cùng bìa thì chỉ phần giấy tăng: cứ 50 tờ thêm 7 mm. Quyển 200 tờ phải dày khoảng 24 + 7 = 31 mm.',
              'With the same covers only paper grows: 7 mm per 50 sheets. The 200-sheet book should be about 24 + 7 = 31 mm.')
          },
          {
            id: 'm7pk-a2',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'compute'],
            prompt: q('Đo hai chồng giấy không bìa bằng thước chia 1 mm: 120 tờ loại A dày 18 mm, 250 tờ loại B dày 26 mm. Kết luận nào hợp lí nhất?',
              'Two stacks without covers are measured with a 1-mm ruler: 120 sheets of A are 18 mm, 250 sheets of B are 26 mm. Which conclusion is most sensible?'),
            options: [
              opt('Giấy A dày hơn: khoảng 0,15 so với 0,10 mm', 'A is thicker: about 0.15 against 0.10 mm', true, q('Đúng! So độ dày từng tờ, không so chiều cao cả chồng.', 'Right! Compare single sheets, not whole stacks.')),
              opt('Giấy B dày hơn: 26 mm so với chỉ có 18 mm', 'B is thicker: 26 mm against only 18 mm', false, q('Hai chồng có số tờ khác nhau, nên chưa so thẳng được.', 'The stacks have different sheet counts, so do not compare them directly.')),
              opt('Chưa so được, vì hai chồng khác số tờ nhau', 'No comparison, as the sheet counts differ', false, q('Khác số tờ vẫn so được, nếu so cùng một thứ. Đề đang hỏi về cái gì của mỗi loại giấy?', 'Different counts can still be compared if you compare like with like. What does the question ask about each paper?')),
              opt('Giấy B dày đúng 0,104 mm, tới từng 0,001 mm', 'B is exactly 0.104 mm, right to 0.001 mm', false, q('Thước chia 1 mm có cho phép chắc chắn tới mức ấy không?', 'Can a 1-mm ruler make you that certain?'))
            ],
            explain: q('A: 18 : 120 = 0,15 mm. B: 26 : 250 = 0,104, viết khoảng 0,10 mm. Giấy A dày hơn dù chồng A thấp hơn.',
              'A: 18 ÷ 120 = 0.15 mm. B: 26 ÷ 250 = 0.104, so about 0.10 mm. Paper A is thicker though its stack is shorter.')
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
