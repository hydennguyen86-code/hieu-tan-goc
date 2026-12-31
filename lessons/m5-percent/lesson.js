/* CHỜ ĐỐI CHIẾU SGK
 * m5-percent — Phần trăm: mấy phần của 100? (Toán lớp 5)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Toán lớp 5 (TT 32/2018/TT-BGDĐT).
 * Lời văn, hình SVG, widget và câu hỏi biên soạn mới 100%, không sao chép nguồn ngoài.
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
    var dy = o.dy || Math.ceil(sz * 1.12);
    var anc = o.anchor || 'middle';
    var fill = o.fill || '#0f172a';
    var efill = o.enFill || '#475569';
    var w = o.weight || 700;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + esz + '" font-weight="600" fill="' + efill + '">' + en + '</text>' +
      '</g>';
  }

  function txt(x, y, s, opts) {
    var o = opts || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.anchor || 'middle') +
      '" font-size="' + (o.size || 22) + '" font-weight="' + (o.weight || 700) +
      '" fill="' + (o.fill || '#0f172a') + '">' + s + '</text>';
  }

  /** 10x10 grid with `k` shaded cells; each cell has class="pc-cell on" or "pc-cell". */
  function grid100Svg(x0, y0, cell, k, fillOn, strokeOn) {
    var out = ['<g class="obj-grid" data-shaded="' + k + '">'];
    for (var i = 0; i < 100; i++) {
      var r = Math.floor(i / 10);
      var c = i % 10;
      var on = i < k;
      out.push('<rect class="pc-cell' + (on ? ' on' : '') + '" x="' + (x0 + c * cell) + '" y="' + (y0 + r * cell) +
        '" width="' + cell + '" height="' + cell + '" fill="' + (on ? fillOn : '#ffffff') +
        '" stroke="' + (on ? strokeOn : '#cbd5e1') + '" stroke-width="1.2"/>');
    }
    out.push('<rect x="' + x0 + '" y="' + y0 + '" width="' + (cell * 10) + '" height="' + (cell * 10) +
      '" fill="none" stroke="#334155" stroke-width="2.2"/>');
    out.push('</g>');
    return out.join('');
  }

  /* ---- SVG figures ---- */

  // Hook: two cake boxes (20 vs 40 pieces), both 25% eaten (drawn proportionally!)
  var svgHook = svgWrap(214,
    '<g class="obj-box">' +
      '<rect x="24" y="42" width="140" height="44" rx="6" fill="#ffffff" stroke="#0369a1" stroke-width="2.5"/>' +
      '<rect x="24" y="42" width="35" height="44" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      txt(94, 71, '25%', { size: 20, fill: '#0369a1' }) +
      biSvg(94, 114, 'Hộp nhỏ: 20 cái', 'Small: 20 pcs', { size: 20, enSize: 17, dy: 22, fill: '#0369a1' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="24" y="152" width="280" height="44" rx="6" fill="#ffffff" stroke="#c2410c" stroke-width="2.5"/>' +
      '<rect x="24" y="152" width="70" height="44" rx="4" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>' +
      txt(164, 181, '25%', { size: 20, fill: '#c2410c' }) +
      biSvg(348, 168, '40 cái', '40 pcs', { size: 20, enSize: 17, dy: 22, fill: '#c2410c' }) +
    '</g>'
  );

  // Chain 1: 100-cell grid with 38 shaded -> 38% = 38/100 = 0,38 (0.38)
  var svgChain1 = svgWrap(206,
    grid100Svg(24, 18, 17, 38, '#38bdf8', '#0284c7') +
    biSvg(300, 62, '38 ô / 100 ô', '38 of 100 cells', { size: 21, enSize: 18, dy: 24, fill: '#0369a1' }) +
    biSvg(300, 128, '38% = 0,38', '38% = 0.38', { size: 22, enSize: 19, dy: 24, fill: '#15803d' })
  );

  // Chain 2: 10-part bar (each 10%) aligned with 60 and 200
  var svgChain2 = (function () {
    var x0 = 20, w = 360, pw = 36;
    var segs = '<g class="obj-tenbar">';
    for (var i = 0; i < 10; i++) {
      segs += '<rect class="ten-seg" x="' + (x0 + i * pw) + '" y="22" width="' + pw + '" height="30" fill="' + (i === 0 ? '#38bdf8' : '#ffffff') + '" stroke="#334155" stroke-width="1.8"/>';
    }
    segs += '</g>';
    segs += txt(38, 72, '10%', { size: 18, fill: '#0369a1' }) + txt(376, 72, '100%', { size: 18, anchor: 'end', fill: '#334155' });
    // Bar for 60
    segs += '<rect x="20" y="88" width="360" height="24" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>';
    segs += '<rect x="20" y="88" width="36" height="24" fill="#4ade80" stroke="#15803d" stroke-width="2"/>';
    segs += biSvg(208, 106, '10% của 60: 60 : 100 × 10 = 6', '10% of 60: 60 ÷ 100 × 10 = 6', { size: 18, enSize: 15, dy: 22, fill: '#166534' });
    // Bar for 200
    segs += '<rect x="20" y="144" width="360" height="24" rx="4" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>';
    segs += '<rect x="20" y="144" width="36" height="24" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>';
    segs += biSvg(208, 162, '10% của 200: 200 : 100 × 10 = 20', '10% of 200: 200 ÷ 100 × 10 = 20', { size: 18, enSize: 15, dy: 22, fill: '#9a3412' });
    return svgWrap(204, segs);
  })();

  // Chain: 3 of 5 parts is the same length as 60 of 100
  var svgFind = (function () {
    var i, out = '<g class="obj-find">';
    for (i = 0; i < 5; i++) out += '<rect x="' + (20 + i * 72) + '" y="20" width="72" height="32" fill="' + (i < 3 ? '#fb923c' : '#ffffff') + '" stroke="#9a3412" stroke-width="2"/>';
    for (i = 0; i < 10; i++) out += '<rect x="' + (20 + i * 36) + '" y="110" width="36" height="32" fill="' + (i < 6 ? '#38bdf8' : '#ffffff') + '" stroke="#0369a1" stroke-width="2"/>';
    out += '</g><line x1="236" y1="14" x2="236" y2="148" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="5 4"/>';
    return svgWrap(204, out +
      biSvg(120, 74, 'Tô 3 trong 5 phần', '3 of 5 parts', { size: 20, enSize: 17, dy: 22, fill: '#9a3412' }) +
      biSvg(200, 168, '3 : 5 × 100% = 60%', '3 ÷ 5 × 100% = 60%', { size: 22, enSize: 18, dy: 24, fill: '#0369a1' }));
  })();

  // Benchmarks: 100%, 50%, 25%, 10%
  var svgChain3 = svgWrap(224,
    '<g class="obj-bench">' +
      '<rect x="20" y="20" width="360" height="26" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      txt(200, 39, '100%', { size: 18, fill: '#0369a1' }) +
      '<rect x="20" y="60" width="180" height="26" rx="4" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>' +
      txt(292, 79, '50% = 1/2', { size: 20, fill: '#15803d' }) +
      '<rect x="20" y="100" width="90" height="26" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>' +
      txt(214, 119, '25% = 1/4', { size: 20, fill: '#c2410c' }) +
      '<rect x="20" y="140" width="36" height="26" rx="4" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>' +
      txt(164, 159, '10% = 1/10', { size: 20, fill: '#be185d' }) +
    '</g>' +
    biSvg(200, 192, 'Các mốc phần trăm hay dùng', 'Handy percent benchmarks', { size: 20, enSize: 17, dy: 20, fill: '#334155' })
  );

  // Check 1: 100-cell grid with 37 shaded (no answer text!)
  var svgCheckGrid = svgWrap(204,
    grid100Svg(115, 16, 17, 37, '#38bdf8', '#0284c7')
  );

  // Myth figure: 5% = 5/100 = 0,05 vs 50% = 50/100 = 0,5
  var svgMyth = svgWrap(214,
    grid100Svg(34, 20, 12, 5, '#f87171', '#dc2626') +
    biSvg(94, 172, '5 ô: 5% = 0,05', '5 cells: 5% = 0.05', { size: 19, enSize: 16, dy: 22, fill: '#b91c1c' }) +
    grid100Svg(246, 20, 12, 50, '#38bdf8', '#0284c7') +
    biSvg(306, 172, '50 ô: 50% = 0,5', '50 cells: 50% = 0.5', { size: 19, enSize: 16, dy: 22, fill: '#0369a1' })
  );

  // Summary figure: 3 clean boxes
  var svgSummary = svgWrap(210,
    '<g class="obj-box">' +
      '<rect x="8" y="20" width="122" height="168" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
      biSvg(69, 62, '1% là gì', 'What is 1%', { size: 20, enSize: 17, dy: 24, fill: '#0369a1' }) +
      biSvg(69, 130, '1/100 = 0,01', '1/100 = 0.01', { size: 18, enSize: 16, dy: 22, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="139" y="20" width="122" height="168" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>' +
      biSvg(200, 62, 'Tìm %', 'Find %', { size: 20, enSize: 17, dy: 24, fill: '#c2410c' }) +
      biSvg(200, 130, 'Phần : Cả', 'Part : Whole', { size: 18, enSize: 16, dy: 22, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="270" y="20" width="122" height="168" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
      biSvg(331, 62, 'Tìm a%', 'Find a%', { size: 20, enSize: 17, dy: 24, fill: '#15803d' }) +
      biSvg(331, 130, 'Số : 100 × a', 'No. ÷ 100 × a', { size: 18, enSize: 16, dy: 22, fill: '#0f172a' }) +
    '</g>'
  );

  // Apply Q1: a 240-thousand backpack in two shops
  var svgBackpack = svgWrap(196,
    '<rect x="44" y="42" width="106" height="114" rx="22" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>' +
    '<rect x="64" y="96" width="66" height="44" rx="10" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>' +
    '<path d="M 74 42 Q 97 18 120 42" fill="none" stroke="#0369a1" stroke-width="4"/>' +
    '<rect x="190" y="54" width="176" height="112" rx="12" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>' +
    biSvg(278, 84, 'A: giảm 25%', 'A: 25% off', { size: 20, enSize: 17, dy: 22, fill: '#dc2626' }) +
    biSvg(278, 134, 'B: bớt 50 nghìn', 'B: 50 thousand off', { size: 20, enSize: 17, dy: 22, fill: '#0369a1' })
  );

  // Apply Q2: tablet battery 8-hour bar, 2 hours used
  var svgBattery = (function () {
    var out = '<g class="obj-bat">';
    out += '<rect x="34" y="54" width="320" height="64" rx="10" fill="#ffffff" stroke="#334155" stroke-width="3"/>';
    out += '<rect x="354" y="72" width="14" height="28" rx="4" fill="#334155"/>';
    for (var i = 0; i < 8; i++) {
      var used = i < 2;
      out += '<rect class="bat-hr' + (used ? ' used' : ' left') + '" x="' + (42 + i * 38) + '" y="62" width="34" height="48" rx="4" fill="' +
        (used ? '#e2e8f0' : '#4ade80') + '" stroke="' + (used ? '#94a3b8' : '#15803d') + '" stroke-width="1.8"/>';
    }
    out += '</g>';
    out += biSvg(200, 152, 'Đã chạy 2 giờ trong 8 giờ', 'Used 2 hours out of 8', { size: 20, enSize: 17, dy: 22, fill: '#334155' });
    return svgWrap(196, out);
  })();

  KL.registerLesson({
    id: 'm5-percent',
    version: 1,
    minutes: 25,
    summary: bi(
      '1% là 1 phần của 100 phần bằng nhau; phần trăm giúp so sánh hai nhóm khác cỡ và tính nhanh theo mốc 10%, 25%, 50%.',
      '1% is 1 part of 100 equal parts; percentages help compare unequal totals and calculate with 10%, 25%, 50% benchmarks.'
    ),
    terms: [
      { vi: 'phần trăm (%)', en: 'per cent (%)', note: bi('1% là 1 phần trong 100 phần bằng nhau: 1% = 1/100 = 0,01', '1% is 1 part out of 100 equal parts: 1% = 1/100 = 0.01') },
      { vi: 'tỉ số phần trăm', en: 'percentage', note: bi('tỉ số của phần và cả, viết trên nền 100 phần bằng nhau', 'the ratio of a part to a whole, expressed out of 100 equal parts') },
      { vi: 'mốc phần trăm', en: 'benchmark percentage', note: bi('100% là tất cả, 50% là một nửa, 25% là một phần tư, 10% là một phần mười', '100% is all, 50% is half, 25% is a quarter, 10% is a tenth') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Tỉ số phần trăm Toán lớp 5', 'Percentages Maths Grade 5'),
        url: ytSearch('ti so phan tram toan lop 5')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Phần trăm trên lưới 100 ô (tiếng Anh)', 'Understanding percentages on a 100 grid (English)'),
        url: ytSearch('percentages hundred grid kids maths')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Hai hộp bánh khác cỡ: hộp nhỏ có 20 cái, hộp lớn có 40 cái. Cả hai hộp đều đã ăn hết 25% số bánh.',
          'Two cake boxes differ in size: the small box holds 20 cakes, the large holds 40. Both have 25% eaten.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Hộp nhỏ 20 cái và hộp lớn 40 cái dài gấp đôi, mỗi hộp đều tô 25%', 'Small box of 20 and twice-as-long box of 40, each with 25% shaded')
        },
        prompt: bi(
          'Hai hộp có mất cùng số cái bánh không?',
          'Did both boxes lose the same number of cakes?'
        ),
        options: [
          { text: bi('Hộp lớn mất nhiều cái hơn', 'The large box lost more') },
          { text: bi('Bằng nhau, đều mất 25 cái', 'Equal, both lost 25 cakes') },
          { text: bi('Hộp nhỏ mất nhiều cái hơn', 'The small box lost more') }
        ],
        answer: 0,
        reveal: bi(
          '25% không phải là 25 cái mà là một phần tư của mỗi hộp. Hộp nhỏ mất 5 cái, còn hộp lớn mất 10 cái.',
          '25% is not 25 cakes; it is one quarter of each box. The small box lost 5 cakes, while the large box lost 10.'
        )
      },

      explore: {
        intro: bi(
          'Con hãy đổi từng túi bi sang lưới 100 ô bằng cách chọn số ô cho mỗi viên bi, rồi so hai túi ở mục Đoán trước.',
          'Convert each marble bag to a 100-cell grid by choosing cells per marble, then compare two bags in Predict.'
        ),
        widget: 'm5-percent/grid',
        tasks: [
          {
            id: 'fill-one',
            auto: true,
            text: bi('Đổi đúng 1 túi bi sang lưới 100 ô và chọn đúng tỉ số phần trăm.', 'Convert 1 marble bag to a 100-cell grid and pick the right percentage.')
          },
          {
            id: 'fill-three',
            auto: true,
            text: bi('Hoàn thành đúng 3 túi bi khác nhau trên lưới 100 ô.', 'Complete 3 different marble bags on the 100-cell grid.')
          },
          {
            id: 'predict-compare',
            auto: true,
            text: bi('Sang mục Đoán trước: so phần trăm bi đỏ của túi B với túi A, đoán rồi bấm Tô cả hai lưới.', 'Open Predict: compare Bag B’s red percentage with Bag A’s, guess first, then press Fill both grids.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Phần trăm luôn so trên 100 phần bằng nhau', 'Per cent always compares against 100 equal parts'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Lưới 100 ô vuông tô 38 ô, ghi 38% = 0,38', 'A 100-cell grid with 38 shaded, labelled 38% = 0.38'),
                text: bi('1% là 1/100 = 0,01; tô 38 ô trong 100 ô là 38%.', '1% is 1/100 = 0.01; 38 shaded cells of 100 is 38%.')
              },
              {
                svg: svgFind,
                alt: bi('Băng 5 phần tô 3 dài bằng băng 100% tô tới 60%', '3 of 5 parts lines up with 60% on a 100% bar'),
                text: bi('Tìm tỉ số phần trăm: lấy phần chia cho cả, rồi nhân 100.', 'To find a percentage, divide the part by the whole, then multiply by 100.')
              },
              {
                svg: svgChain2,
                alt: bi('Thanh 10 phần, mỗi phần 10%, đặt thẳng hàng với thanh 60 và thanh 200', 'A bar of ten 10% parts lined up with a bar of 60 and a bar of 200'),
                text: bi('Tìm a% của một số: chia số đó cho 100 rồi nhân a.', 'To find a% of a number, divide it by 100 and multiply by a.')
              },
              {
                svg: svgChain3,
                alt: bi('Các thanh tỉ lệ 100%, 50% bằng 1/2, 25% bằng 1/4 và 10% bằng 1/10', 'Proportional bars showing 100%, 50% as 1/2, 25% as 1/4, and 10% as 1/10'),
                text: bi('Mốc quen thuộc: 50% là nửa, 25% là phần tư, 10% là phần mười.', 'Benchmarks: 50% is half, 25% is a quarter, 10% is a tenth.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c-read-grid',
              type: 'mcq',
              prompt: bi('Lưới 100 ô vuông bằng nhau có phần tô xanh như hình. Phần chưa tô chiếm bao nhiêu phần trăm?', 'Part of this 100-cell grid is blue. What percentage is not shaded?'),
              figure: {
                svg: svgCheckGrid,
                alt: bi('Lưới 10 hàng 10 cột có 3 hàng đầy và thêm 7 ô lẻ tô màu xanh', 'A 10 by 10 grid with 3 full rows and 7 extra squares shaded blue')
              },
              options: [
                {
                  text: bi('73%', '73%'),
                  correct: false,
                  feedback: bi('Con đếm lại số hàng trắng nguyên vẹn, rồi đếm thêm các ô trắng lẻ nhé.', 'Count the full white rows again, then add the extra white cells.')
                },
                {
                  text: bi('63%', '63%'),
                  correct: true,
                  feedback: bi('Đúng rồi! Tô 37 ô thì còn 100 − 37 = 63 ô trắng, tức 63%.', 'Correct! 37 cells are blue, so 100 − 37 = 63 are white: 63%.')
                },
                {
                  text: bi('37%', '37%'),
                  correct: false,
                  feedback: bi('Đó là phần tô xanh. Con đọc lại xem đề hỏi phần nào.', 'That is the blue part. Check which part the question asks about.')
                }
              ],
              explain: bi('Cả lưới là 100%. Tô 37% thì phần chưa tô là 100% − 37% = 63%.', 'The whole grid is 100%. With 37% shaded, 100% − 37% = 63% is not.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c-dec-pct',
              type: 'mcq',
              prompt: bi('Viết tỉ số phần trăm 5% dưới dạng số thập phân là số nào?', 'Which decimal equals 5%?'),
              options: [
                {
                  text: bi('0,5', '0.5'),
                  correct: false,
                  feedback: bi('Số 0,5 bằng 5 phần mười, tức nửa lưới 100 ô. Con kiểm tra lại 5 phần trăm ứng với mấy ô.', '0.5 is 5 tenths, or half of a 100-grid. Check how many cells 5 per cent fills.')
                },
                {
                  text: bi('5,0', '5.0'),
                  correct: false,
                  feedback: bi('Số 5,0 là 5 lưới nguyên, lớn hơn 100% rất nhiều. 5% bé hơn 1 lưới nhiều.', '5.0 is 5 whole grids, far over 100%. 5% is much less than one grid.')
                },
                {
                  text: bi('0,05', '0.05'),
                  correct: true,
                  feedback: bi('Đúng rồi! 5% là 5 phần trăm (5/100), viết thành số thập phân là 0,05.', 'Correct! 5% is 5 hundredths (5/100), written as 0.05.')
                }
              ],
              explain: bi('5% = 5/100 = 0,05; còn 0,5 bằng 50/100 = 50%.', '5% = 5/100 = 0.05, whereas 0.5 equals 50/100 = 50%.')
            }
          },
          {
            type: 'figure',
            svg: svgMyth,
            alt: bi('So sánh lưới 100 ô tô 5 ô (5% = 0,05) với lưới tô 50 ô (50% = 0,5)', 'Comparing a 100-grid with 5 cells shaded (5% = 0.05) against 50 cells shaded (50% = 0.5)'),
            caption: bi(
              '5% chỉ có 5 ô (0,05), khác hẳn 50% là nửa lưới (0,5).',
              '5% is just 5 cells (0.05), very different from 50% which is half the grid (0.5).'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            title: bi('Đừng nhầm 5% với 0,5 hay 25% với 25 cái', 'Do not mix up 5% with 0.5, or 25% with 25 items'),
            text: bi(
              'Kí hiệu % luôn có nghĩa là chia cho 100. Vì vậy 5% là 0,05, còn 25% của hai nhóm khác cỡ cho hai số lượng khác nhau.',
              'The % sign always means out of 100. So 5% is 0.05, and 25% of two different totals gives two different counts.'
            )
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChain1, alt: bi('Lưới 100 ô tô 38 ô là 38%', '38 shaded of 100 cells is 38%'), text: bi('1% là 1/100 = 0,01.', '1% equals 1/100 = 0.01.') },
          { svg: svgFind, alt: bi('3 trong 5 phần dài bằng 60%', '3 of 5 parts is as long as 60%'), text: bi('Tìm %: phần chia cả rồi nhân 100.', 'Find %: part over whole times 100.') },
          { svg: svgChain2, alt: bi('Thanh 10% so với 60 và 200', '10% bar aligned with 60 and 200'), text: bi('Tìm a%: chia 100 rồi nhân a.', 'Find a%: divide by 100, times a.') },
          { svg: svgChain3, alt: bi('Các mốc 100%, 50%, 25%, 10%', 'Benchmarks 100%, 50%, 25%, 10%'), text: bi('50% là nửa, 25% là phần tư.', '50% is half, 25% is a quarter.') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Ba thẻ tóm tắt: 1% = 0,01, tìm tỉ số phần trăm, tìm a% của một số', 'Three summary cards: 1% = 0.01, find percentage, find a% of a number')
        },
        links: [
          {
            lesson: 'm5-decimals',
            note: bi('Ôn lại số thập phân phần mười và phần trăm.', 'Review tenths and hundredths in decimals.')
          },
          {
            lesson: 'm6-percent',
            note: bi('Lên lớp 6 con học thêm cách tìm cả tổng khi biết phần trăm.', 'In Grade 6 you also find the whole from a percentage.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-pct-ratio',
            type: 'mcq',
            kind: 'compute',
            prompt: bi('Vườn có 18 cây xoài và 32 cây ổi. Số cây xoài chiếm bao nhiêu phần trăm tổng số cây trong vườn?', 'A garden has 18 mango trees and 32 guava trees. What percentage of all trees are mango trees?'),
            options: [
              {
                text: bi('36%', '36%'),
                correct: true,
                feedback: bi('Đúng rồi! Cả vườn có 50 cây; 18 trên 50 cây ứng với 36 trên 100, tức 36%.', 'Correct! The garden has 50 trees in all; 18 of 50 matches 36 of 100, or 36%.')
              },
              {
                text: bi('18%', '18%'),
                correct: false,
                feedback: bi('18 là số cây xoài, còn tổng số cây trong vườn chưa phải 100. Con tính tổng số cây trước nhé.', '18 is the tree count, and the garden does not have 100 trees. Find the total tree count first.')
              },
              {
                text: bi('64%', '64%'),
                correct: false,
                feedback: bi('Con đang tính phần trăm của số cây ổi. Đọc kĩ đề xem đề hỏi loại cây nào nhé.', 'That is the percentage of guava trees. Check which fruit tree the question asks about.')
              }
            ],
            explain: bi('Tổng số cây là 18 + 32 = 50 cây; tỉ số phần trăm cây xoài là 18 : 50 × 100% = 36%.', 'Total trees: 18 + 32 = 50; mango percentage: 18 ÷ 50 × 100% = 36%.')
          },
          {
            id: 'p-pct-of',
            type: 'mcq',
            kind: 'compute',
            prompt: bi('Thư viện lớp có 120 quyển truyện, trong đó 35% là truyện tranh. Lớp có bao nhiêu quyển truyện tranh?', 'A class library has 120 books, and 35% are comics. How many comic books are there?'),
            options: [
              {
                text: bi('35 quyển', '35 books'),
                correct: false,
                feedback: bi('35% không phải là 35 quyển vì thư viện có tới 120 quyển, nhiều hơn 100 quyển.', '35% is not 35 books because the library has 120 books, more than 100.')
              },
              {
                text: bi('42 quyển', '42 books'),
                correct: true,
                feedback: bi('Đúng rồi! 10% của 120 là 12 quyển, nên 35% là 42 quyển truyện tranh.', 'Correct! 10% of 120 is 12 books, so 35% is 42 comic books.')
              },
              {
                text: bi('85 quyển', '85 books'),
                correct: false,
                feedback: bi('Con vừa lấy 120 trừ thẳng 35. Phần trăm không trừ trực tiếp vào số quyển sách được.', 'You subtracted 35 directly from 120. A percentage cannot be subtracted from a book count.')
              }
            ],
            explain: bi('35% của 120 quyển là 120 : 100 × 35 = 42 quyển.', '35% of 120 books is 120 ÷ 100 × 35 = 42 books.')
          },
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi('Khánh thấy mũ giá 80 nghìn đồng ghi «Giảm 15%» liền tính 80 − 15 = 65 nghìn đồng. Khánh nhầm ở đâu?', 'Khanh sees an 80-thousand-dong cap marked "15% off" and works out 80 − 15 = 65 thousand. What is Khanh’s mistake?'),
            options: [
              {
                text: bi('Khánh tính 80 − 15 sai', 'Khanh got 80 − 15 wrong'),
                correct: false,
                feedback: bi('Phép trừ 80 − 15 = 65 tính không sai. Con xem lại ý nghĩa con số 15% trên nhãn.', 'The subtraction 80 − 15 = 65 is right. Check what 15% on the tag actually means.')
              },
              {
                text: bi('Khánh phải lấy 15% của 100 nghìn', 'Khanh should take 15% of 100 thousand'),
                correct: false,
                feedback: bi('Con xem lại: nhãn giảm giá này dán trên món đồ giá bao nhiêu?', 'Look again: what is the price of the item this tag is on?')
              },
              {
                text: bi('Khánh coi 15% là 15 nghìn đồng', 'Khanh took 15% as 15 thousand'),
                correct: true,
                feedback: bi('Chính xác! 15% là 15 phần trăm của giá chiếc mũ (80 nghìn), không phải bớt thẳng 15 nghìn đồng.', 'Spot on! 15% means 15 per cent of the 80-thousand price, not 15 thousand dong off.')
              }
            ],
            explain: bi('Giảm 15% nghĩa là giảm 15% của 80 nghìn đồng (12 nghìn đồng), không phải trừ thẳng 15 nghìn đồng.', '15% off means taking off 15% of 80 thousand dong (12 thousand), not subtracting 15 thousand directly.')
          },
          {
            id: 'p-whatif-club',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi('Câu lạc bộ cờ có 40 bạn, trong đó 10 bạn lớp 5. Nếu thêm 10 bạn lớp 4 vào, tỉ số phần trăm bạn lớp 5 thế nào?', 'A chess club has 40 pupils, 10 of them in Grade 5. If 10 Grade 4 pupils join, what happens to the Grade 5 percentage?'),
            options: [
              {
                text: bi('Giảm từ 25% xuống 20%', 'It falls from 25% to 20%'),
                correct: true,
                feedback: bi('Đúng rồi! Vẫn 10 bạn lớp 5, nhưng cả câu lạc bộ giờ có 50 bạn.', 'Correct! There are still 10 Grade 5 pupils, but the club now has 50.')
              },
              {
                text: bi('Vẫn là 25%', 'It stays at 25%'),
                correct: false,
                feedback: bi('Số bạn lớp 5 không đổi. Con xem tổng số bạn có đổi không.', 'The Grade 5 count is the same. Check whether the total has changed.')
              },
              {
                text: bi('Tăng từ 25% lên 50%', 'It rises from 25% to 50%'),
                correct: false,
                feedback: bi('Các bạn mới vào học lớp mấy? Con đọc lại đề nhé.', 'Which grade are the new pupils in? Read the question again.')
              }
            ],
            explain: bi('Lúc đầu: 10 : 40 × 100% = 25%. Lúc sau: 10 : 50 × 100% = 20%.', 'Before: 10 ÷ 40 × 100% = 25%. After: 10 ÷ 50 × 100% = 20%.')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con dùng phần trăm cho hai tình huống quen thuộc: nhãn giảm giá và vạch pin máy tính bảng.',
          'Now use percentages in two everyday situations: a sale tag and a tablet battery bar.'
        ),
        questions: [
          {
            id: 'a-two-shops',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Cùng một ba lô giá 240 nghìn đồng. Cửa hàng A giảm 25%, cửa hàng B bớt 50 nghìn đồng. Mua ở đâu rẻ hơn?', 'The same backpack costs 240 thousand dong. Shop A gives 25% off; shop B takes off 50 thousand. Which is cheaper?'),
            figure: {
              svg: svgBackpack,
              alt: bi('Ba lô và hai cách giảm giá: A giảm 25%, B bớt 50 nghìn đồng', 'A backpack and two offers: A gives 25% off, B takes off 50 thousand')
            },
            options: [
              {
                text: bi('Cửa hàng B, rẻ hơn 25 nghìn', 'Shop B, by 25 thousand'),
                correct: false,
                feedback: bi('Con đã coi 25% là 25 nghìn. Con tìm 25% của 240 nghìn trước nhé.', 'You read 25% as 25 thousand. Find 25% of 240 thousand first.')
              },
              {
                text: bi('Cửa hàng A, rẻ hơn 10 nghìn', 'Shop A, by 10 thousand'),
                correct: true,
                feedback: bi('Đúng rồi! 25% của 240 nghìn là 60 nghìn, nhiều hơn 50 nghìn.', 'Correct! 25% of 240 thousand is 60 thousand, more than 50 thousand.')
              },
              {
                text: bi('Hai nơi giá bằng nhau', 'Both cost the same'),
                correct: false,
                feedback: bi('Con tính xem cửa hàng A bớt được bao nhiêu tiền, rồi so với 50 nghìn.', 'Work out how much shop A takes off, then compare it with 50 thousand.')
              }
            ],
            explain: bi('A bớt 240 : 100 × 25 = 60 nghìn, còn 180 nghìn. B còn 240 − 50 = 190 nghìn.', 'A takes off 240 ÷ 100 × 25 = 60 thousand, leaving 180. B leaves 240 − 50 = 190 thousand.')
          },
          {
            id: 'a-battery',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Pin máy tính bảng dùng được tối đa 8 giờ. Máy đã chạy hết 2 giờ liên tục. Pin còn lại bao nhiêu phần trăm?', 'A tablet battery lasts up to 8 hours. After 2 hours of use, what percentage of battery is left?'),
            figure: {
              svg: svgBattery,
              alt: bi('Thanh pin chia 8 vạch bằng nhau: 2 vạch xám đã dùng và 6 vạch xanh còn lại', 'Battery bar split into 8 equal bars: 2 grey used and 6 green remaining')
            },
            options: [
              {
                text: bi('25%', '25%'),
                correct: false,
                feedback: bi('25% là phần pin đã dùng hết (2 trong 8 vạch). Đề hỏi phần pin còn lại nhé.', '25% is the part already used (2 of 8 bars). Check how much is left.')
              },
              {
                text: bi('60%', '60%'),
                correct: false,
                feedback: bi('Con đang thấy 6 vạch xanh rồi viết 60%, nhưng pin chỉ có 8 vạch chứ không phải 10 vạch.', 'There are 6 green bars, but the battery has 8 bars in total, not 10.')
              },
              {
                text: bi('75%', '75%'),
                correct: true,
                feedback: bi('Đúng rồi! Còn lại 6 trong 8 vạch (ba phần tư thanh pin), tức 75%.', 'Correct! 6 of 8 bars remain (three quarters of the battery), which is 75%.')
              }
            ],
            explain: bi('Còn lại 8 − 2 = 6 giờ trong 8 giờ; tỉ số phần trăm còn lại là 6 : 8 × 100% = 75%.', '6 of 8 hours remain; the remaining percentage is 6 ÷ 8 × 100% = 75%.')
          }
        ],
        mission: bi(
          'Khi xem vỏ hộp sữa, chai nước trái cây hoặc vạch pin điện thoại ở nhà, con ghi lại 2 con số có dấu % rồi nói với người thân xem con số đó nghĩa là bao nhiêu phần trên 100.',
          'Check a milk carton, juice bottle, or phone battery at home, note 2 numbers with a % sign, and explain to someone what each means out of 100.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-meaning',
            front: bi('1% có nghĩa là gì và viết thành số thập phân như thế nào?', 'What does 1% mean and how is it written as a decimal?'),
            back: bi('1% là 1 phần trong 100 phần bằng nhau: 1% = 1/100 = 0,01.', '1% is 1 part out of 100 equal parts: 1% = 1/100 = 0.01.')
          },
          {
            id: 'r-find-pct',
            front: bi('Muốn tìm tỉ số phần trăm của hai số ta làm thế nào?', 'How do you find the percentage of one number out of another?'),
            back: bi('Lấy số thứ nhất chia cho số thứ hai (tổng) rồi nhân với 100 và viết thêm kí hiệu %.', 'Divide the part by the whole, multiply by 100, and add the % sign.')
          },
          {
            id: 'r-find-val',
            front: bi('Muốn tìm a% của một số ta tính như thế nào?', 'How do you find a% of a number?'),
            back: bi('Chia số đó cho 100 để tìm 1%, rồi nhân với a.', 'Divide the number by 100 to find 1%, then multiply by a.')
          },
          {
            id: 'r-benchmarks',
            front: bi('100%, 50%, 25% và 10% lần lượt là mấy phần của cả tổng?', 'What fractions of the whole are 100%, 50%, 25%, and 10%?'),
            back: bi('100% là tất cả, 50% là một nửa, 25% là một phần tư, 10% là một phần mười.', '100% is all, 50% is half, 25% is a quarter, and 10% is a tenth.')
          },
          {
            id: 'r-same-pct',
            front: bi('Vì sao 25% của hộp 20 cái khác 25% của hộp 40 cái?', 'Why is 25% of a 20-cake box different from 25% of a 40-cake box?'),
            back: bi('Vì 25% là một phần tư của từng hộp: một phần tư của 20 là 5, còn của 40 là 10.', 'Because 25% is a quarter of each box: a quarter of 20 is 5, while a quarter of 40 is 10.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
