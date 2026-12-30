/* CHỜ ĐỐI CHIẾU SGK
 * m4-add-fractions — Cộng, trừ phân số (Toán lớp 4)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Toán lớp 4 (TT 32/2018/TT-BGDĐT).
 * Lời văn, hình băng phân số, widget và câu hỏi biên soạn mới 100%, không sao chép nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function bi(vi, en) { return { vi: vi, en: en }; }
  function ytSearch(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function svgWrap(h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ' + h + '" width="400" height="' + h + '">' +
      '<rect x="0" y="0" width="400" height="' + h + '" rx="12" fill="#f8fafc"/>' +
      body + '</svg>';
  }

  function biSvg(x, y, vi, en, opts) {
    var o = opts || {};
    var sz = o.size || 22;
    var esz = o.enSize || Math.max(18, sz - 4);
    var dy = o.dy || Math.ceil(sz * 1.15);
    var anc = o.anchor || 'middle';
    var fill = o.fill || '#0f172a';
    var efill = o.enFill || '#475569';
    var w = o.weight || 700;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + esz + '" font-weight="600" fill="' + efill + '">' + en + '</text>' +
      '</g>';
  }

  function neutralText(x, y, txt, opts) {
    var o = opts || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.anchor || 'middle') +
      '" font-size="' + (o.size || 22) + '" font-weight="' + (o.weight || 700) +
      '" fill="' + (o.fill || '#0f172a') + '">' + txt + '</text>';
  }

  /** Fraction written with horizontal bar (numerator above, denominator below). */
  function fracSvg(x, y, num, den, opts) {
    var o = opts || {};
    var sz = o.size || 22;
    var half = Math.round(sz * 0.7);
    var col = o.fill || '#0f172a';
    return '<g class="obj-frac">' +
      neutralText(x, y, String(num), { size: sz, weight: 800, fill: col }) +
      '<line x1="' + (x - half) + '" y1="' + (y + 6) + '" x2="' + (x + half) + '" y2="' + (y + 6) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>' +
      neutralText(x, y + sz + 5, String(den), { size: sz, weight: 800, fill: col }) +
      '</g>';
  }

  /** Shared strip generator: exact width `w`, `den` equal pieces, `num` shaded (each piece a separate <rect class="pc ...">). */
  function stripSvg(x, y, w, h, den, num, fillOn, cls) {
    var pw = w / den;
    var out = ['<g class="obj-strip ' + (cls || '') + '" data-num="' + num + '" data-den="' + den + '">'];
    for (var i = 0; i < den; i++) {
      var on = i < num;
      out.push('<rect class="pc' + (on ? ' on' : '') + '" x="' + +(x + i * pw).toFixed(1) +
        '" y="' + y + '" width="' + +pw.toFixed(1) + '" height="' + h +
        '" fill="' + (on ? fillOn : '#ffffff') + '" stroke="#334155" stroke-width="2"/>');
    }
    out.push('</g>');
    return out.join('');
  }

  /** Strip with two coloured segments (n1 in col1, then n2 in col2) out of `den` equal pieces. */
  function stripTwoSvg(x, y, w, h, den, n1, n2, col1, col2, cls) {
    var pw = w / den;
    var out = ['<g class="obj-strip ' + (cls || '') + '" data-num="' + (n1 + n2) + '" data-den="' + den + '">'];
    for (var i = 0; i < den; i++) {
      var fill = '#ffffff';
      var on = false;
      if (i < n1) { fill = col1; on = true; }
      else if (i < n1 + n2) { fill = col2; on = true; }
      out.push('<rect class="pc' + (on ? ' on' : '') + '" x="' + +(x + i * pw).toFixed(1) +
        '" y="' + y + '" width="' + +pw.toFixed(1) + '" height="' + h +
        '" fill="' + fill + '" stroke="#334155" stroke-width="2"/>');
    }
    out.push('</g>');
    return out.join('');
  }

  /* ---- SVG figures ---- */

  // Hook: two equal cake bars (2/5 and 3/10) — different piece sizes, aligned ticks!
  var svgHook = svgWrap(214,
    fracSvg(42, 46, 2, 5, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 34, 290, 38, 5, 2, '#38bdf8', 'hook-a') +
    fracSvg(42, 118, 3, 10, { size: 22, fill: '#c2410c' }) +
    stripSvg(84, 106, 290, 38, 10, 3, '#fb923c', 'hook-b') +
    biSvg(200, 178, 'Hai phần to nhỏ khác nhau', 'Different piece sizes', { size: 22, fill: '#334155' })
  );

  // Chain 1: same denominator 1/5 + 2/5 -> 3/5
  var svgChain1 = svgWrap(195,
    fracSvg(42, 42, 1, 5, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 30, 290, 36, 5, 1, '#38bdf8', 'ch1-a') +
    fracSvg(42, 100, 2, 5, { size: 22, fill: '#c2410c' }) +
    stripSvg(84, 88, 290, 36, 5, 2, '#fb923c', 'ch1-b') +
    fracSvg(42, 156, 3, 5, { size: 22, fill: '#15803d' }) +
    stripTwoSvg(84, 144, 290, 36, 5, 1, 2, '#38bdf8', '#fb923c', 'ch1-res')
  );

  // Chain 2 and 3: 1/3 = 3/9, then 3/9 + 1/9 = 4/9
  var svgChain2 = svgWrap(210,
    fracSvg(42, 42, 1, 3, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 30, 288, 36, 3, 1, '#38bdf8', 'ch2-a') +
    fracSvg(42, 104, 3, 9, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 92, 288, 36, 9, 3, '#38bdf8', 'ch2-b') +
    biSvg(200, 166, 'Chia lại: 1/3 bằng 3/9', 'Split: 1/3 equals 3/9', { size: 22, fill: '#0369a1' })
  );

  var svgChain3 = svgWrap(195,
    fracSvg(42, 42, 3, 9, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 30, 288, 36, 9, 3, '#38bdf8', 'ch3-a') +
    fracSvg(42, 100, 1, 9, { size: 22, fill: '#c2410c' }) +
    stripSvg(84, 88, 288, 36, 9, 1, '#fb923c', 'ch3-b') +
    fracSvg(42, 156, 4, 9, { size: 22, fill: '#15803d' }) +
    stripTwoSvg(84, 144, 288, 36, 9, 3, 1, '#38bdf8', '#fb923c', 'ch3-res')
  );

  // Check 1: 2/7 + 3/7 (two strips shown, result strip blank!)
  var svgCheckAdd = svgWrap(195,
    fracSvg(42, 42, 2, 7, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 30, 280, 36, 7, 2, '#38bdf8', 'ck1-a') +
    fracSvg(42, 100, 3, 7, { size: 22, fill: '#c2410c' }) +
    stripSvg(84, 88, 280, 36, 7, 3, '#fb923c', 'ck1-b') +
    neutralText(42, 168, '?', { size: 28, weight: 800, fill: '#15803d' }) +
    stripSvg(84, 144, 280, 36, 7, 0, '#4ade80', 'ck1-res')
  );

  // Check 2: 7/9 - 2/9
  var svgCheckSub = svgWrap(210,
    fracSvg(42, 46, 7, 9, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 34, 288, 38, 9, 7, '#38bdf8', 'ck2-a') +
    fracSvg(42, 116, 2, 9, { size: 22, fill: '#dc2626' }) +
    stripSvg(84, 104, 288, 38, 9, 2, '#fca5a5', 'ck2-b') +
    biSvg(228, 174, 'Bớt đi 2/9, còn mấy?', 'Take away 2/9. What is left?', { size: 21, enSize: 18, dy: 22, fill: '#334155' })
  );

  // Myth figure: 1/4 + 2/4 is NOT 3/8 (show 1/4 + 2/4 strip vs 3/8 strip: 3/8 is smaller than 2/4!)
  var svgMyth = svgWrap(210,
    fracSvg(42, 46, 3, 4, { size: 22, fill: '#15803d' }) +
    stripTwoSvg(84, 34, 288, 38, 4, 1, 2, '#38bdf8', '#fb923c', 'myth-ok') +
    fracSvg(42, 114, 3, 8, { size: 22, fill: '#dc2626' }) +
    stripSvg(84, 102, 288, 38, 8, 3, '#fca5a5', 'myth-bad') +
    biSvg(200, 174, 'Cộng mẫu làm miếng nhỏ đi!', 'Adding denominators shrinks parts!', { size: 21, enSize: 18, dy: 24, fill: '#b91c1c' })
  );

  // Summary figure: 3 clean boxes
  var svgSummary = svgWrap(214,
    '<g class="obj-box">' +
      '<rect x="8" y="20" width="122" height="170" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
      biSvg(69, 54, 'Cùng mẫu', 'Same size', { size: 21, enSize: 18, dy: 24, fill: '#0369a1' }) +
      biSvg(69, 128, 'Giữ mẫu số', 'Keep it', { size: 20, enSize: 18, dy: 24, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="139" y="20" width="122" height="170" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>' +
      biSvg(200, 54, 'Khác mẫu', 'Different', { size: 21, enSize: 18, dy: 24, fill: '#c2410c' }) +
      biSvg(200, 128, 'Chia lại', 'Split first', { size: 20, enSize: 18, dy: 24, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="270" y="20" width="122" height="170" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
      biSvg(331, 54, 'Ước lượng', 'Estimate', { size: 21, enSize: 18, dy: 24, fill: '#15803d' }) +
      biSvg(331, 128, 'So với 1', 'Check vs 1', { size: 20, enSize: 18, dy: 24, fill: '#0f172a' }) +
    '</g>'
  );

  // Practice Q1: 2/3 + 1/6 (aligned strips, 3 and 6)
  var svgDiffAdd = svgWrap(185,
    fracSvg(42, 46, 2, 3, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 34, 288, 38, 3, 2, '#38bdf8', 'p1-a') +
    fracSvg(42, 118, 1, 6, { size: 22, fill: '#c2410c' }) +
    stripSvg(84, 106, 288, 38, 6, 1, '#fb923c', 'p1-b')
  );

  // Practice Q2: 9/10 - 1/5 (aligned strips, 10 and 5)
  var svgDiffSub = svgWrap(185,
    fracSvg(42, 46, 9, 10, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 34, 290, 38, 10, 9, '#38bdf8', 'p2-a') +
    fracSvg(42, 118, 1, 5, { size: 22, fill: '#dc2626' }) +
    stripSvg(84, 106, 290, 38, 5, 1, '#fca5a5', 'p2-b')
  );

  // Practice Q4: 3/4 + 1/2 compared to 1 whole strip
  var svgEstOne = svgWrap(185,
    fracSvg(42, 46, 3, 4, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 34, 288, 38, 4, 3, '#38bdf8', 'p4-a') +
    fracSvg(42, 118, 1, 2, { size: 22, fill: '#c2410c' }) +
    stripSvg(84, 106, 288, 38, 2, 1, '#fb923c', 'p4-b')
  );

  // Apply Q1: a book read over two days, 1/2 then 3/10
  var svgBook = svgWrap(185,
    fracSvg(42, 46, 1, 2, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 34, 290, 38, 2, 1, '#38bdf8', 'a1-a') +
    fracSvg(42, 118, 3, 10, { size: 22, fill: '#c2410c' }) +
    stripSvg(84, 106, 290, 38, 10, 3, '#fb923c', 'a1-b')
  );

  // Apply Q2: 7/8 m of ribbon, 1/2 m cut off (each frame is 1 m long)
  var svgRibbon = svgWrap(185,
    fracSvg(42, 46, 7, 8, { size: 22, fill: '#be185d' }) +
    stripSvg(84, 34, 288, 38, 8, 7, '#f9a8d4', 'a2-a') +
    fracSvg(42, 118, 1, 2, { size: 22, fill: '#0369a1' }) +
    stripSvg(84, 106, 288, 38, 2, 1, '#38bdf8', 'a2-b')
  );

  KL.registerLesson({
    id: 'm4-add-fractions',
    version: 1,
    minutes: 25,
    summary: bi(
      'Chia lại hai băng giấy cho cùng cỡ phần rồi cộng hoặc trừ tử số, giữ nguyên mẫu số.',
      'Split strips into equal-sized parts, then add or subtract numerators and keep the denominator.'
    ),
    terms: [
      { vi: 'cùng mẫu số', en: 'same denominator', note: bi('các phần chia bằng nhau nên cộng, trừ thẳng tử số', 'equal-sized parts so you add or subtract numerators directly') },
      { vi: 'khác mẫu số', en: 'different denominators', note: bi('cỡ phần khác nhau, cần chia lại cho cùng cỡ trước khi tính', 'different piece sizes; split to match sizes before calculating') },
      { vi: 'quy đồng mẫu số', en: 'common denominator', note: bi('chia lại các phần để hai phân số có cùng mẫu số', 'splitting parts so both fractions share the same denominator') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Cộng, trừ phân số Toán lớp 4', 'Adding and subtracting fractions Grade 4'),
        url: ytSearch('cong tru phan so toan lop 4')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Cộng trừ phân số bằng băng giấy (tiếng Anh)', 'Adding fractions with fraction strips (English)'),
        url: ytSearch('adding subtracting fractions strips kids')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Mai ăn 2/5 thanh bánh, em ăn 3/10 thanh bánh giống hệt.',
          'Mai eats 2/5 of a cake bar and her sibling eats 3/10 of an identical bar.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Hai thanh bánh dài bằng nhau: thanh trên tô 2/5, thanh dưới tô 3/10', 'Two equal cake bars: top shaded 2/5, bottom shaded 3/10')
        },
        prompt: bi(
          'Muốn tính cả hai chị em ăn mấy phần thanh bánh, việc đầu tiên cần làm là gì?',
          'To find how much cake they ate in total, what must you do first?'
        ),
        options: [
          { text: bi('Cộng tử với tử, mẫu với mẫu', 'Add numerators, add denominators') },
          { text: bi('Chia lại cho các phần bằng nhau', 'Split into equal-sized parts') },
          { text: bi('Lấy mẫu số lớn trừ mẫu số bé', 'Subtract the two denominators') }
        ],
        answer: 1,
        reveal: bi(
          'Miếng 1/5 to gấp đôi miếng 1/10 nên chưa đếm gộp được. Cần chia lại thanh 5 phần thành 10 phần bằng nhau rồi mới cộng.',
          'A 1/5 piece is twice a 1/10 piece, so you cannot add them yet. Split the 5-part bar into 10 equal parts first.'
        )
      },

      explore: {
        intro: bi(
          'Con hãy chọn số phần chia lại để hai băng cùng cỡ phần, rồi ghép hoặc bớt để xem kết quả.',
          'Pick a number of parts so both strips match, then join or take away to see the result.'
        ),
        widget: 'm4-add-fractions/strips',
        tasks: [
          {
            id: 'split-and-join',
            auto: true,
            text: bi('Chia lại cho cùng cỡ phần, ghép hoặc bớt, rồi chọn đúng phân số cho 1 đề.', 'Split into equal parts, join or take away, then pick the right fraction for 1 problem.')
          },
          {
            id: 'solve-three',
            auto: true,
            text: bi('Hoàn thành đúng 3 đề khác nhau trong trò chơi.', 'Solve 3 different problems in the game.')
          },
          {
            id: 'predict-one',
            auto: true,
            text: bi('Sang mục Đoán trước: 1/2 + 1/4 nhiều hơn hay ít hơn 1 cả băng? Đoán rồi bấm Ghép kiểm tra.', 'Open Predict: is 1/2 + 1/4 more or less than 1 whole strip? Guess first, then press Join to check.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Cùng cỡ phần mới cộng, trừ được', 'Match piece sizes before adding'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Băng 1/5 ghép với băng 2/5 thành 3/5 trên băng 5 phần', 'Strip 1/5 joined with 2/5 makes 3/5 on a 5-part strip'),
                text: bi('Cùng mẫu số: cộng tử số, giữ nguyên mẫu số.', 'Same denominator: add numerators, keep the denominator.')
              },
              {
                svg: svgChain2,
                alt: bi('Băng 1/3 đặt thẳng hàng với băng 3/9 dài bằng nhau', 'Strip 1/3 aligned above an equal strip showing 3/9'),
                text: bi('Khác mẫu số: chia lại cho các phần bằng nhau.', 'Different denominators: split into equal-sized parts.')
              },
              {
                svg: svgChain3,
                alt: bi('Ghép 3/9 với 1/9 được 4/9 trên băng 9 phần', 'Joining 3/9 and 1/9 makes 4/9 on a 9-part strip'),
                text: bi('Khi đã cùng mẫu 9, cộng tử số: 3/9 + 1/9 = 4/9.', 'With matching ninths, add numerators: 3/9 + 1/9 = 4/9.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c-same-add',
              type: 'mcq',
              prompt: bi('Tính 2/7 + 3/7 bằng bao nhiêu?', 'What is 2/7 + 3/7?'),
              figure: {
                svg: svgCheckAdd,
                alt: bi('Hai băng 7 phần: băng trên tô 2 phần, băng dưới tô 3 phần, băng kết quả để trống', 'Two 7-part strips with 2 and 3 parts shaded, and a blank result strip')
              },
              options: [
                {
                  text: bi('5/14', '5/14'),
                  correct: false,
                  feedback: bi('Con đếm xem băng kết quả vẫn chia mấy phần. Không cộng hai mẫu số.', 'Count how many parts the result strip has. Do not add the denominators.')
                },
                {
                  text: bi('6/7', '6/7'),
                  correct: false,
                  feedback: bi('Con đếm lại số phần tô trên hai băng: 2 phần thêm 3 phần là mấy?', 'Recount the shaded parts on both strips: 2 parts plus 3 parts.')
                },
                {
                  text: bi('5/7', '5/7'),
                  correct: true,
                  feedback: bi('Đúng rồi! Cùng mẫu 7 nên lấy 2 + 3 = 5, giữ nguyên mẫu 7.', 'Correct! Keep denominator 7 and add 2 + 3 = 5.')
                }
              ],
              explain: bi('Cùng mẫu số thì cộng hai tử số và giữ nguyên mẫu số: 2/7 + 3/7 = 5/7.', 'With the same denominator, add numerators and keep the denominator: 2/7 + 3/7 = 5/7.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c-same-sub',
              type: 'mcq',
              prompt: bi('Tính 7/9 − 2/9 bằng bao nhiêu?', 'What is 7/9 − 2/9?'),
              figure: {
                svg: svgCheckSub,
                alt: bi('Băng 9 phần tô 7 phần, phía dưới là 2/9 cần bớt đi', 'A 9-part strip with 7 shaded, and 2/9 below to take away')
              },
              options: [
                {
                  text: bi('5/9', '5/9'),
                  correct: true,
                  feedback: bi('Đúng rồi! Cùng mẫu 9 nên trừ tử số 7 − 2 = 5, giữ nguyên mẫu 9.', 'Correct! Keep denominator 9 and subtract 7 − 2 = 5.')
                },
                {
                  text: bi('9/9', '9/9'),
                  correct: false,
                  feedback: bi('Đề bài là phép trừ (bớt đi), con đang cộng hai tử số rồi.', 'This is subtraction (taking away), not addition.')
                },
                {
                  text: bi('5/18', '5/18'),
                  correct: false,
                  feedback: bi('Con nhìn xem băng giấy vẫn chia 9 phần, không đổi mẫu sang 18.', 'Look at the strip: it still has 9 parts, not 18.')
                }
              ],
              explain: bi('Cùng mẫu số thì trừ hai tử số và giữ nguyên mẫu số: 7/9 − 2/9 = 5/9.', 'With the same denominator, subtract numerators and keep the denominator: 7/9 − 2/9 = 5/9.')
            }
          },
          {
            type: 'figure',
            svg: svgMyth,
            alt: bi('So sánh 1/4 ghép 2/4 trên băng 4 phần với 3/8 trên băng 8 phần nhỏ hơn nhiều', 'Comparing 1/4 joined with 2/4 on a 4-part strip against 3/8 on an 8-part strip'),
            caption: bi(
              'Nếu cộng cả mẫu (1/4 + 2/4 = 3/8) thì kết quả lại bé hơn cả 2/4 ban đầu!',
              'Adding denominators (1/4 + 2/4 = 3/8) makes the sum smaller than 2/4!'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            title: bi('Đừng cộng hay trừ hai mẫu số', 'Never add or subtract denominators'),
            text: bi(
              'Mẫu số cho biết băng được chia mấy phần bằng nhau. Ghép thêm phần không làm đổi cỡ phần, nên giữ nguyên mẫu số.',
              'The denominator tells how many equal parts a whole has. Joining parts does not change their size, so keep it.'
            )
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgHook, alt: bi('Hai băng khác cỡ phần cần chia lại cho bằng nhau', 'Two strips of different piece sizes need matching'), text: bi('Chỉ tính khi các phần cùng cỡ.', 'Make the parts the same size first.') },
          { svg: svgChain1, alt: bi('Băng 1/5 ghép với 2/5 được 3/5', 'Joining 1/5 and 2/5 gives 3/5'), text: bi('Cùng mẫu: tính tử, giữ mẫu.', 'Same denominator: add or subtract numerators.') },
          { svg: svgChain2, alt: bi('Chia lại 1/3 thành 3/9 thẳng hàng', 'Splitting 1/3 into 3/9 aligned'), text: bi('Khác mẫu: chia lại cho cùng mẫu.', 'Different denominators: split to match.') },
          { svg: svgMyth, alt: bi('Cộng cả hai mẫu số cho ra 3/8, ngắn hơn hẳn', 'Adding both denominators gives 3/8, which is far shorter'), text: bi('Không cộng hai mẫu số.', 'Never add the denominators.') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Ba thẻ tóm tắt: cùng mẫu giữ mẫu, khác mẫu chia cùng cỡ, ước lượng so với 1', 'Three summary cards: same denominator, different denominators, estimate against 1')
        },
        links: [
          {
            lesson: 'm4-fractions',
            note: bi('Ôn lại ý nghĩa tử số, mẫu số và phân số bằng 1.', 'Review numerator, denominator and fractions equal to 1.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-first-step',
            type: 'mcq',
            kind: 'explain',
            prompt: bi('Muốn cộng 2/3 + 1/6, con nên đổi thế nào trước?', 'To add 2/3 + 1/6, what should you change first?'),
            figure: {
              svg: svgDiffAdd,
              alt: bi('Băng trên tô 2/3, băng dưới tô 1/6, hai băng dài bằng nhau', 'Top strip shaded 2/3, bottom strip shaded 1/6, equal total length')
            },
            options: [
              {
                text: bi('Đổi 2/3 thành 2/6', 'Change 2/3 to 2/6'),
                correct: false,
                feedback: bi('Con nhìn thẳng từ băng trên xuống. Phần tô 2/3 dài hơn 2 ô của băng dưới.', 'Look straight down from the top strip. The shaded 2/3 is longer than 2 of the lower parts.')
              },
              {
                text: bi('Đổi 2/3 thành 4/6', 'Change 2/3 to 4/6'),
                correct: true,
                feedback: bi('Đúng rồi! Mỗi phần ba bằng 2 phần sáu. Rồi 4/6 + 1/6 = 5/6.', 'Correct! Each third equals 2 sixths. Then 4/6 + 1/6 = 5/6.')
              },
              {
                text: bi('Đổi 1/6 thành 1/3', 'Change 1/6 to 1/3'),
                correct: false,
                feedback: bi('Con nhìn hai băng: một ô phần sáu có dài bằng một ô phần ba không?', 'Look at the strips: is one sixth as long as one third?')
              }
            ],
            explain: bi('Chia đôi mỗi phần ba thì 2/3 thành 4/6. Hai băng cùng cỡ phần nên cộng được.', 'Halve each third and 2/3 becomes 4/6. Now the parts match and you can add.')
          },
          {
            id: 'p-diff-sub',
            type: 'mcq',
            kind: 'connect',
            prompt: bi('Tính 9/10 − 1/5 bằng bao nhiêu?', 'What is 9/10 − 1/5?'),
            figure: {
              svg: svgDiffSub,
              alt: bi('Băng trên tô 9/10, băng dưới tô 1/5, hai băng dài bằng nhau', 'Top strip shaded 9/10, bottom strip shaded 1/5, equal total length')
            },
            options: [
              {
                text: bi('8/5', '8/5'),
                correct: false,
                feedback: bi('Con đã trừ cả mẫu số 10 − 5. Con chia băng dưới thành 10 phần bằng nhau trước.', 'You subtracted the denominators 10 − 5. Split the bottom strip into 10 parts first.')
              },
              {
                text: bi('8/10', '8/10'),
                correct: false,
                feedback: bi('Con nhìn thẳng xuống hình: 1 phần của băng 5 bằng mấy phần của băng 10?', 'Look straight down the strips: how many tenths match 1 fifth?')
              },
              {
                text: bi('7/10', '7/10'),
                correct: true,
                feedback: bi('Đúng rồi! Đổi 1/5 = 2/10, rồi trừ 9/10 − 2/10 = 7/10.', 'Correct! Change 1/5 to 2/10, then subtract 9/10 − 2/10 = 7/10.')
              }
            ],
            explain: bi('Đổi 1/5 = 2/10 để cùng mẫu 10, sau đó tính 9/10 − 2/10 = 7/10.', 'Convert 1/5 to 2/10 for matching tenths, then 9/10 − 2/10 = 7/10.')
          },
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi('Nam viết: 1/4 + 5/12 = 1/12 + 5/12 = 6/12. Nam nhầm ở bước nào?', 'Nam wrote: 1/4 + 5/12 = 1/12 + 5/12 = 6/12. Which step is wrong?'),
            options: [
              {
                text: bi('Đổi 1/4 thành 1/12', 'Changing 1/4 to 1/12'),
                correct: true,
                feedback: bi('Đúng rồi! 1/4 = 3/12, nên tổng là 3/12 + 5/12 = 8/12.', 'Correct! 1/4 = 3/12, so the sum is 3/12 + 5/12 = 8/12.')
              },
              {
                text: bi('Lấy 1 + 5 = 6', 'Adding 1 + 5 = 6'),
                correct: false,
                feedback: bi('1 + 5 = 6 là đúng. Con xem lại các số trước khi cộng.', '1 + 5 = 6 is right. Check the numbers before the adding step.')
              },
              {
                text: bi('Giữ nguyên mẫu số 12', 'Keeping denominator 12'),
                correct: false,
                feedback: bi('Hai phân số cùng mẫu 12 thì giữ mẫu 12 là đúng. Con xem bước trước đó.', 'With matching twelfths, keeping 12 is right. Check the step before.')
              }
            ],
            explain: bi('Một phần tư dài bằng 3 phần mười hai: 1/4 = 3/12. Nam đổi mẫu mà quên đổi tử.', 'One quarter is as long as 3 twelfths: 1/4 = 3/12. Nam changed only the denominator.')
          },
          {
            id: 'p-whatif-one',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi('Có 3/4 băng giấy, ghép thêm 1/2 băng nữa. Kết quả so với 1 cả băng thế nào?', 'You have 3/4 of a strip and add 1/2 more. How does the total compare with 1 whole strip?'),
            figure: {
              svg: svgEstOne,
              alt: bi('Băng trên tô 3/4, băng dưới tô 1/2, hai băng dài bằng nhau', 'Top strip shaded 3/4, bottom strip shaded 1/2, equal total length')
            },
            options: [
              {
                text: bi('Ít hơn 1 băng', 'Less than 1 strip'),
                correct: false,
                feedback: bi('Con xem băng trên còn thiếu mấy phần là đầy. So phần thiếu đó với 1/2.', 'See how much the top strip still needs to be full. Compare that gap with 1/2.')
              },
              {
                text: bi('Nhiều hơn 1 băng', 'More than 1 strip'),
                correct: true,
                feedback: bi('Đúng rồi! 1/2 = 2/4, nên 3/4 + 2/4 = 5/4, lớn hơn 1.', 'Correct! 1/2 = 2/4, so 3/4 + 2/4 = 5/4, which is greater than 1.')
              },
              {
                text: bi('Vừa đúng 1 băng', 'Exactly 1 strip'),
                correct: false,
                feedback: bi('Vừa đúng khi phần ghép thêm bằng phần còn trắng. Con so hai phần đó xem.', 'It is exact only if the added part equals the white gap. Compare the two.')
              }
            ],
            explain: bi('3/4 chỉ thiếu 1/4 là đủ 1, mà 1/2 = 2/4 > 1/4 nên tổng 5/4 lớn hơn 1.', '3/4 only needs 1/4 to reach 1, and 1/2 = 2/4 > 1/4, so 5/4 > 1.')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con dùng cộng, trừ phân số cho hai việc quen thuộc.',
          'Now use adding and subtracting fractions in two everyday jobs.'
        ),
        questions: [
          {
            id: 'a-book',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Hôm qua An đọc 1/2 quyển truyện, hôm nay đọc 3/10 quyển. An còn mấy phần quyển truyện chưa đọc?', 'An read 1/2 of a book yesterday and 3/10 of it today. What fraction is left to read?'),
            figure: {
              svg: svgBook,
              alt: bi('Băng trên tô 1/2, băng dưới tô 3/10, mỗi băng là cả quyển truyện', 'Top strip shaded 1/2, bottom strip shaded 3/10, each strip is the whole book')
            },
            options: [
              {
                text: bi('8/10 quyển', '8/10 of the book'),
                correct: false,
                feedback: bi('Đó là phần An đã đọc. Con đọc lại xem đề hỏi phần nào.', 'That is the part An has read. Check which part the question asks for.')
              },
              {
                text: bi('8/12 quyển', '8/12 of the book'),
                correct: false,
                feedback: bi('Con đã cộng hai mẫu số 2 và 10. Con chia lại băng trên cho cùng cỡ phần đã.', 'You added the denominators 2 and 10. Split the top strip into matching parts first.')
              },
              {
                text: bi('2/10 quyển', '2/10 of the book'),
                correct: true,
                feedback: bi('Đúng rồi! Đã đọc 5/10 + 3/10 = 8/10, còn 10/10 − 8/10 = 2/10.', 'Correct! 5/10 + 3/10 = 8/10 is read, so 10/10 − 8/10 = 2/10 is left.')
              }
            ],
            explain: bi('Đã đọc: 1/2 + 3/10 = 5/10 + 3/10 = 8/10. Còn lại: 10/10 − 8/10 = 2/10.', 'Read: 1/2 + 3/10 = 5/10 + 3/10 = 8/10. Left: 10/10 − 8/10 = 2/10.')
          },
          {
            id: 'a-ribbon',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Cuộn ruy băng dài 7/8 m, chị cắt mất 1/2 m. Phần còn lại có đủ buộc hộp quà cần 1/4 m không?', 'A ribbon is 7/8 m long and 1/2 m is cut off. Is the rest enough for a gift that needs 1/4 m?'),
            figure: {
              svg: svgRibbon,
              alt: bi('Mỗi băng dài 1 m: băng trên tô 7/8, băng dưới tô 1/2', 'Each strip is 1 m: the top is shaded 7/8, the bottom 1/2')
            },
            options: [
              {
                text: bi('Đủ, còn thừa 1/8 m', 'Yes, with 1/8 m to spare'),
                correct: true,
                feedback: bi('Đúng rồi! Còn 7/8 − 4/8 = 3/8 m, mà hộp quà cần 1/4 = 2/8 m.', 'Correct! 7/8 − 4/8 = 3/8 m is left, and the gift needs 1/4 = 2/8 m.')
              },
              {
                text: bi('Vừa đủ, không thừa', 'Yes, with nothing to spare'),
                correct: false,
                feedback: bi('Con đổi 1/2 m và 1/4 m ra phần tám rồi so lại nhé.', 'Change 1/2 m and 1/4 m to eighths, then compare again.')
              },
              {
                text: bi('Không đủ, thiếu 1/8 m', 'No, it is 1/8 m short'),
                correct: false,
                feedback: bi('Con tìm xem sau khi cắt còn mấy phần tám mét. Rồi so với 1/4 m.', 'Find how many eighths of a metre are left after the cut. Then compare with 1/4 m.')
              }
            ],
            explain: bi('Còn lại: 7/8 − 4/8 = 3/8 m. Cần 1/4 = 2/8 m. Vậy đủ và thừa 1/8 m.', 'Left: 7/8 − 4/8 = 3/8 m. Needed: 1/4 = 2/8 m. So it is enough, with 1/8 m to spare.')
          }
        ],
        mission: bi(
          'Ở nhà, con gấp hai băng giấy dài bằng nhau: một băng gấp 2 phần tô 1/2, băng kia gấp 4 phần tô 1/4. Gấp tiếp băng 2 phần thành 4 phần rồi đếm tất cả số ô đã tô nhé.',
          'At home, fold two equal paper strips: one into 2 parts (shade 1/2) and one into 4 parts (shade 1/4). Fold the 2-part strip into 4 parts and count the total shaded parts.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-same-size',
            front: bi('Vì sao chưa thể cộng thẳng hai phân số khác mẫu số?', 'Why can you not add two fractions with different denominators directly?'),
            back: bi('Vì mỗi phần to nhỏ khác nhau; cần chia lại cho cùng cỡ phần trước.', 'Because the pieces are different sizes; split them to match sizes first.')
          },
          {
            id: 'r-same-rule',
            front: bi('Muốn cộng hoặc trừ hai phân số cùng mẫu số ta làm thế nào?', 'How do you add or subtract fractions with the same denominator?'),
            back: bi('Cộng hoặc trừ hai tử số với nhau và giữ nguyên mẫu số.', 'Add or subtract the numerators and keep the denominator the same.')
          },
          {
            id: 'r-diff-rule',
            front: bi('Muốn cộng hai phân số khác mẫu (như 1/2 và 3/8) ta làm sao?', 'How do you add fractions with different denominators like 1/2 and 3/8?'),
            back: bi('Chia lại phân số mẫu nhỏ cho cùng mẫu lớn (1/2 = 4/8) rồi cộng tử số.', 'Split the smaller denominator to match the larger one (1/2 = 4/8), then add numerators.')
          },
          {
            id: 'r-no-add-den',
            front: bi('Vì sao viết 1/4 + 2/4 = 3/8 là sai?', 'Why is 1/4 + 2/4 = 3/8 wrong?'),
            back: bi('Cộng hai mẫu số làm mỗi phần nhỏ đi nên 3/8 còn bé hơn cả 2/4.', 'Adding denominators shrinks each piece, making 3/8 even smaller than 2/4.')
          },
          {
            id: 'r-check-one',
            front: bi('Làm sao ước lượng nhanh 3/4 + 1/2 có lớn hơn 1 hay không?', 'How can you quickly check if 3/4 + 1/2 is more than 1?'),
            back: bi('3/4 chỉ thiếu 1/4 là đủ 1, mà 1/2 lớn hơn 1/4 nên tổng lớn hơn 1.', '3/4 only needs 1/4 to make 1, and 1/2 is bigger than 1/4, so the sum is more than 1.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
