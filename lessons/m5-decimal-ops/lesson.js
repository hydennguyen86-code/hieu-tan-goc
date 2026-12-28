/* CHỜ ĐỐI CHIẾU SGK
 * m5-decimal-ops — Cộng, trừ, nhân, chia số thập phân (Toán lớp 5)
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
    var dy = o.dy || 24;
    var anc = o.anchor || 'middle';
    var fill = o.fill || '#0f172a';
    var efill = o.enFill || '#475569';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + (o.weight || 700) + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + esz + '" font-weight="600" fill="' + efill + '">' + en + '</text>' +
      '</g>';
  }

  function txt(x, y, s, opts) {
    var o = opts || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.anchor || 'middle') +
      '" font-size="' + (o.size || 22) + '" font-weight="' + (o.weight || 700) +
      '" fill="' + (o.fill || '#0f172a') + '">' + s + '</text>';
  }

  /** Draw a 10-part bar (1 whole) with `filled` tenths coloured. */
  function tenthBar(x, y, w, h, filled, color) {
    var cw = w / 10;
    var out = ['<g class="obj-bar">'];
    for (var i = 0; i < 10; i++) {
      out.push('<rect x="' + (x + i * cw) + '" y="' + y + '" width="' + (cw - 1.5) + '" height="' + h + '" rx="2" fill="' +
        (i < filled ? color : '#e2e8f0') + '" stroke="#475569" stroke-width="1"/>');
    }
    out.push('</g>');
    return out.join('');
  }

  /* ---- SVG figures ---- */

  // Hook: two juice jugs (0,9 l and 0,6 l) shown as 10-part bars (no answer shown!)
  var svgHook = svgWrap(196,
    tenthBar(26, 40, 150, 44, 9, '#fb923c') +
    biSvg(101, 114, '0,9 lít cam', '0.9 L orange', { size: 22, enSize: 18, dy: 24, fill: '#c2410c' }) +
    txt(200, 72, '+', { size: 30, fill: '#0284c7' }) +
    tenthBar(224, 40, 150, 44, 6, '#facc15') +
    biSvg(299, 114, '0,6 lít dứa', '0.6 L pineapple', { size: 22, enSize: 18, dy: 24, fill: '#a16207' }) +
    biSvg(200, 162, 'Rót chung vào 1 bình lớn', 'Pour into 1 big jug', { size: 20, enSize: 17, dy: 22, fill: '#334155' })
  );

  // Chain 1: place-value alignment table (1,6 + 0,7 = 2,3) with 10 tenths -> 1 whole
  var svgChain1 = svgWrap(214,
    '<rect x="16" y="16" width="172" height="126" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>' +
    '<line x1="104" y1="20" x2="104" y2="138" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>' +
    biSvg(62, 40, 'Đơn vị', 'Ones', { size: 20, enSize: 16, dy: 19, fill: '#475569' }) +
    biSvg(146, 40, 'P.10', 'Tenths', { size: 20, enSize: 16, dy: 19, fill: '#475569' }) +
    txt(62, 88, '1', { size: 22 }) + txt(146, 88, '6', { size: 22 }) +
    txt(34, 118, '+', { size: 22, fill: '#0284c7' }) +
    txt(62, 118, '0', { size: 22 }) + txt(146, 118, '7', { size: 22 }) +
    '<line x1="28" y1="128" x2="176" y2="128" stroke="#0f172a" stroke-width="2"/>' +
    tenthBar(204, 24, 174, 28, 10, '#38bdf8') +
    tenthBar(204, 60, 174, 28, 10, '#38bdf8') +
    tenthBar(204, 96, 174, 28, 3, '#fb923c') +
    biSvg(200, 170, 'Thẳng dấu phẩy: 1,6 + 0,7 = 2,3', 'Align: 1.6 + 0.7 = 2.3', { size: 20, enSize: 17, dy: 24, fill: '#0369a1' })
  );

  // Chain 2: multiplication 0,2 x 4 = 0,8 using 4 groups of 2 tenths
  var svgChain2 = svgWrap(200,
    tenthBar(40, 30, 320, 44, 8, '#38bdf8') +
    '<line x1="104" y1="24" x2="104" y2="80" stroke="#0f172a" stroke-width="2.2"/>' +
    '<line x1="168" y1="24" x2="168" y2="80" stroke="#0f172a" stroke-width="2.2"/>' +
    '<line x1="232" y1="24" x2="232" y2="80" stroke="#0f172a" stroke-width="2.2"/>' +
    '<line x1="296" y1="24" x2="296" y2="80" stroke="#0f172a" stroke-width="2.2"/>' +
    biSvg(72, 108, '0,2', '0.2', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
    biSvg(136, 108, '0,2', '0.2', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
    biSvg(200, 108, '0,2', '0.2', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
    biSvg(264, 108, '0,2', '0.2', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
    biSvg(200, 160, '0,2 × 4 = 0,8 (8 phần mười)', '0.2 × 4 = 0.8 (8 tenths)', { size: 20, enSize: 17, dy: 22, fill: '#15803d' })
  );

  // Chain 3: division 6,4 : 2 = 3,2 (split whole then tenths)
  var svgChain3 = svgWrap(206,
    '<g class="obj-group">' +
      '<rect x="22" y="20" width="164" height="110" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      biSvg(104, 54, '3 đơn vị', '3 ones', { size: 20, enSize: 17, dy: 22, fill: '#15803d' }) +
      biSvg(104, 104, 'và 0,2', 'and 0.2', { size: 20, enSize: 16, dy: 19, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-group">' +
      '<rect x="214" y="20" width="164" height="110" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      biSvg(296, 54, '3 đơn vị', '3 ones', { size: 20, enSize: 17, dy: 22, fill: '#15803d' }) +
      biSvg(296, 104, 'và 0,2', 'and 0.2', { size: 20, enSize: 16, dy: 19, fill: '#0f172a' }) +
    '</g>' +
    biSvg(200, 164, 'Chia đều: 6,4 : 2 = 3,2', 'Share equally: 6.4 ÷ 2 = 3.2', { size: 20, enSize: 17, dy: 22, fill: '#0369a1' })
  );

  // Myth figure: 0,8 + 0,5 ≠ 0,13 (10 tenths trade into 1 whole)
  var svgMyth = svgWrap(200,
    tenthBar(24, 24, 166, 34, 10, '#fb923c') +
    tenthBar(24, 24, 166, 34, 8, '#38bdf8').split('<rect').slice(0, 9).join('<rect') + '</g>' +
    tenthBar(210, 24, 166, 34, 3, '#fb923c') +
    biSvg(107, 92, '10 phần mười = 1', '10 tenths = 1', { size: 20, enSize: 16, dy: 22, fill: '#0369a1' }) +
    biSvg(293, 92, 'dư 3 phần mười', '3 tenths left', { size: 20, enSize: 16, dy: 22, fill: '#c2410c' }) +
    biSvg(200, 154, '0,8 + 0,5 = 1,3 (không phải 0,13)', '0.8 + 0.5 = 1.3 (not 0.13)', { size: 20, enSize: 17, dy: 22, fill: '#b91c1c' })
  );

  // Summary figure: 4 compact boxes (2x2 grid)
  var svgSummary = svgWrap(238,
    '<g class="obj-box">' +
      '<rect x="12" y="12" width="182" height="100" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      biSvg(103, 44, 'Cộng, trừ', 'Add, subtract', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
      biSvg(103, 88, 'Thẳng dấu phẩy', 'Align points', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="12" width="182" height="100" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      biSvg(297, 44, 'Nhân', 'Multiply', { size: 20, enSize: 16, dy: 20, fill: '#15803d' }) +
      biSvg(297, 88, 'Đếm phần mười', 'Count tenths', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="12" y="124" width="182" height="100" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>' +
      biSvg(103, 156, 'Chia', 'Divide', { size: 20, enSize: 16, dy: 20, fill: '#c2410c' }) +
      biSvg(103, 200, 'Ghi dấu phẩy', 'Point after ones', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="124" width="182" height="100" rx="10" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>' +
      biSvg(297, 156, 'Ước lượng', 'Estimate first', { size: 20, enSize: 16, dy: 20, fill: '#7e22ce' }) +
      biSvg(297, 200, 'Soát dấu phẩy', 'Check point', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>'
  );

  // Practice find-error SVG: An's misaligned calculation 3,2 + 1,45 = 1,77 (neutral colour, no red X)
  var svgFindError = svgWrap(186,
    '<rect x="86" y="18" width="228" height="148" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
    txt(214, 62, '3', { size: 26 }) + txt(232, 62, ',', { size: 26 }) + txt(250, 62, '2', { size: 26 }) +
    txt(126, 102, '+', { size: 26 }) +
    txt(178, 102, '1', { size: 26 }) + txt(196, 102, ',', { size: 26 }) + txt(214, 102, '4', { size: 26 }) + txt(250, 102, '5', { size: 26 }) +
    '<line x1="118" y1="116" x2="274" y2="116" stroke="#0f172a" stroke-width="2.2"/>' +
    txt(178, 148, '1', { size: 26 }) + txt(196, 148, ',', { size: 26 }) + txt(214, 148, '7', { size: 26 }) + txt(250, 148, '7', { size: 26 })
  );

  // Check 2 SVG: 3 wooden strips of 0,4 m each (no answer!)
  var svgStrips = svgWrap(176,
    '<g class="obj-strip"><rect x="26" y="42" width="106" height="36" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
      biSvg(79, 106, '0,4 m', '0.4 m', { size: 20, enSize: 17, dy: 22, fill: '#92400e' }) + '</g>' +
    '<g class="obj-strip"><rect x="147" y="42" width="106" height="36" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
      biSvg(200, 106, '0,4 m', '0.4 m', { size: 20, enSize: 17, dy: 22, fill: '#92400e' }) + '</g>' +
    '<g class="obj-strip"><rect x="268" y="42" width="106" height="36" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
      biSvg(321, 106, '0,4 m', '0.4 m', { size: 20, enSize: 17, dy: 22, fill: '#92400e' }) + '</g>'
  );

  KL.registerLesson({
    id: 'm5-decimal-ops',
    version: 1,
    minutes: 25,
    summary: bi(
      'Cộng, trừ số thập phân phải đặt thẳng dấu phẩy; nhân, chia với số tự nhiên tính theo từng hàng và ước lượng để kiểm tra dấu phẩy.',
      'Align decimal points to add or subtract; multiply or divide by a whole number place by place and estimate to check the point.'
    ),
    terms: [
      { vi: 'đặt thẳng dấu phẩy', en: 'align decimal points', note: bi('xếp các số sao cho cùng hàng đơn vị, phần mười, phần trăm đứng thẳng cột', 'line up ones, tenths, and hundredths in the same columns') },
      { vi: 'phần mười', en: 'tenths', note: bi('một đơn vị chia thành 10 phần bằng nhau; 10 phần mười đổi lấy 1 đơn vị', 'one whole split into 10 equal parts; 10 tenths make 1 whole') },
      { vi: 'ước lượng', en: 'estimate', note: bi('làm tròn nhẩm nhanh để biết vị trí dấu phẩy có hợp lí không', 'round mentally to check whether the decimal point is in the right place') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Cộng, trừ, nhân, chia số thập phân Toán lớp 5', 'Adding, subtracting, multiplying and dividing decimals Grade 5'),
        url: ytSearch('cong tru nhan chia so thap phan toan lop 5')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Phép tính số thập phân trực quan bằng thanh phần mười (tiếng Anh)', 'Decimal operations with tenths bars (English)'),
        url: ytSearch('adding multiplying dividing decimals place value kids')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Rót 0,9 lít nước cam và 0,6 lít nước dứa vào chung một bình lớn.',
          'Pour 0.9 litres of orange juice and 0.6 litres of pineapple juice into one big jug.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Hai thanh chia 10 phần: một thanh tô 9 phần (0,9 lít cam) và một thanh tô 6 phần (0,6 lít dứa)', 'Two 10-part bars: 9 tenths (0.9 L orange) and 6 tenths (0.6 L pineapple)')
        },
        prompt: bi(
          'Trong bình lớn có tất cả bao nhiêu lít nước trái cây?',
          'How many litres of juice are in the big jug altogether?'
        ),
        options: [
          { text: bi('0,15 lít', '0.15 litres') },
          { text: bi('1,5 lít', '1.5 litres') },
          { text: bi('15 lít', '15 litres') }
        ],
        answer: 1,
        reveal: bi(
          '1,5 lít! Chín phần mười cộng sáu phần mười là 15 phần mười; đổi 10 phần mười thành 1 lít nguyên, còn 5 phần mười nên là 1,5 lít.',
          '1.5 litres! Nine tenths plus six tenths is 15 tenths; ten tenths trade for 1 whole litre, leaving 5 tenths, so 1.5 litres.'
        )
      },

      explore: {
        intro: bi(
          'Con dịch số ở dưới cho thẳng dấu phẩy, bấm Tính rồi chọn kết quả cho từng đề.',
          'Shift the bottom number to align the decimal points on the place board, press Compute, and pick each answer.'
        ),
        widget: 'm5-decimal-ops/align',
        tasks: [
          {
            id: 'align-one',
            auto: true,
            text: bi('Đặt thẳng dấu phẩy, bấm Tính và chọn đúng kết quả cho 1 đề trên bảng hàng.', 'Align the points, press Compute, and pick the right answer for 1 task.')
          },
          {
            id: 'solve-five',
            auto: true,
            text: bi('Hoàn thành đúng cả 5 đề cộng và trừ số thập phân.', 'Solve all 5 decimal addition and subtraction tasks correctly.')
          },
          {
            id: 'predict-times',
            auto: true,
            text: bi('Sang mục Đoán trước: đoán 0,3 × 5 lớn hơn hay bé hơn 1 rồi bấm Gộp thử.', 'Open Predict: guess if 0.3 × 5 is greater or less than 1, then press Combine.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Tính với số thập phân theo từng hàng', 'Working with decimals place by place'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Bảng đặt tính thẳng dấu phẩy cho 1,6 + 0,7 = 2,3 kèm thanh phần mười đổi 10 phần mười thành 1', 'Aligned column sum 1.6 + 0.7 = 2.3 with tenths bars regrouping 10 tenths into 1'),
                text: bi('Cộng, trừ phải đặt thẳng dấu phẩy để cùng hàng thẳng cột.', 'Align decimal points to add or subtract matching places.')
              },
              {
                svg: svgChain2,
                alt: bi('Thanh phần mười gồm 4 nhóm mỗi nhóm 0,2 gộp lại thành 0,8', 'Tenths bar showing 4 groups of 0.2 making 0.8'),
                text: bi('Nhân số thập phân: 2 phần mười lấy 4 lần được 8 phần mười.', 'Multiply tenths: 2 tenths taken 4 times makes 8 tenths.')
              },
              {
                svg: svgChain3,
                alt: bi('Chia đều 6,4 thành 2 phần, mỗi phần gồm 3 đơn vị và 0,2', 'Sharing 6.4 into 2 equal groups of 3 ones and 0.2 each'),
                text: bi('Hết phần nguyên thì viết dấu phẩy, rồi chia tiếp phần mười.', 'Write the decimal point after the ones, then share tenths.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c-sub-whole',
              type: 'mcq',
              prompt: bi('Tính 6 − 1,4 bằng bao nhiêu?', 'What is 6 − 1.4?'),
              options: [
                {
                  text: bi('4,6', '4.6'),
                  correct: true,
                  feedback: bi('Đúng rồi! Viết 6 thành 6,0 rồi trừ thẳng cột được 4,6.', 'Correct! Write 6 as 6.0 and subtract in columns to get 4.6.')
                },
                {
                  text: bi('5,4', '5.4'),
                  correct: false,
                  feedback: bi('Con nhìn lại hàng phần mười của 6 là 0 chứ không phải 4. Thử viết 6 thành 6,0 trước khi trừ.', 'Check the tenths place of 6: it is 0, not 4. Try writing 6 as 6.0 before subtracting.')
                },
                {
                  text: bi('4,4', '4.4'),
                  correct: false,
                  feedback: bi('Con xem lại hàng phần mười: 10 phần mười bớt 4 phần mười còn mấy? Rồi cộng ngược với 1,4 để thử lại.', 'Look at the tenths again: 10 tenths take away 4 tenths leaves how many? Then add 1.4 back to check.')
                }
              ],
              explain: bi('Viết 6 = 6,0 cho thẳng dấu phẩy với 1,4. Mượn 1 đơn vị thành 10 phần mười: 6,0 − 1,4 = 4,6.', 'Write 6 as 6.0 to align with 1.4. Borrow 1 whole as 10 tenths: 6.0 − 1.4 = 4.6.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c-times-int',
              type: 'mcq',
              prompt: bi('Mỗi thanh gỗ dài 0,4 m. Ghép nối 3 thanh như vậy dài bao nhiêu mét?', 'Each wooden strip is 0.4 m long. How long are 3 strips joined end to end?'),
              figure: {
                svg: svgStrips,
                alt: bi('Ba thanh gỗ rời nhau bằng nhau, mỗi thanh ghi 0,4 m', 'Three separate equal wooden strips, each labelled 0.4 m')
              },
              options: [
                {
                  text: bi('0,12 m', '0.12 m'),
                  correct: false,
                  feedback: bi('Kết quả này còn ngắn hơn cả 1 thanh gỗ 0,4 m! Con thử đếm xem 4 phần mười lấy 3 lần là mấy phần mười.', 'This is shorter than one 0.4 m strip! Count how many tenths 4 tenths taken 3 times makes.')
                },
                {
                  text: bi('12 m', '12 m'),
                  correct: false,
                  feedback: bi('Mỗi thanh gỗ chưa tới 1 m nên 3 thanh không thể dài tới 12 m. Con kiểm tra lại hàng phần mười.', 'Each strip is under 1 m, so 3 strips cannot reach 12 m. Check the tenths place.')
                },
                {
                  text: bi('1,2 m', '1.2 m'),
                  correct: true,
                  feedback: bi('Đúng rồi! 4 phần mười × 3 = 12 phần mười, đổi thành 1,2 m.', 'Correct! 4 tenths × 3 = 12 tenths, which equals 1.2 m.')
                }
              ],
              explain: bi('0,4 là 4 phần mười; lấy 3 lần được 12 phần mười = 1,2 m.', '0.4 is 4 tenths; taken 3 times gives 12 tenths = 1.2 m.')
            }
          },
          {
            type: 'figure',
            svg: svgMyth,
            alt: bi('Hai thanh phần mười: 10 phần mười đổi thành 1 nguyên và dư 3 phần mười, nên 0,8 + 0,5 = 1,3 chứ không phải 0,13', 'Tenths bars showing 10 tenths trading into 1 whole plus 3 tenths: 0.8 + 0.5 = 1.3, not 0.13'),
            caption: bi(
              '10 phần mười luôn đổi thành 1 đơn vị — đừng viết 0,8 + 0,5 thành 0,13!',
              '10 tenths always trade for 1 whole — never write 0.8 + 0.5 as 0.13!'
            )
          },
          {
            type: 'callout',
            kind: 'tip',
            title: bi('Ước lượng trước để không đặt nhầm dấu phẩy', 'Estimate first so the decimal point never slips'),
            text: bi(
              'Trước khi chốt đáp án, hãy nhẩm nhanh: 3,9 × 2 phải gần bằng 4 × 2 = 8, nên 0,78 hay 78 đều sai chỗ dấu phẩy.',
              'Before locking in an answer, estimate: 3.9 × 2 must be close to 4 × 2 = 8, so 0.78 and 78 both have the point in the wrong place.'
            )
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChain1, alt: bi('Đặt thẳng dấu phẩy khi cộng trừ', 'Align decimal points to add or subtract'), text: bi('Cộng, trừ: đặt thẳng dấu phẩy.', 'Add, subtract: align the points.') },
          { svg: svgChain2, alt: bi('Nhân theo từng phần mười', 'Multiply tenths by whole numbers'), text: bi('Nhân: đếm xem có mấy phần mười.', 'Multiply: count how many tenths.') },
          { svg: svgChain3, alt: bi('Chia từng hàng từ phần nguyên', 'Divide from the ones place'), text: bi('Chia hết phần nguyên thì viết dấu phẩy.', 'Divide the ones, then write the point.') },
          { svg: svgMyth, alt: bi('Ước lượng soát dấu phẩy', 'Estimate to check the point'), text: bi('Luôn ước lượng để soát dấu phẩy.', 'Estimate to check the point.') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Bốn thẻ tóm tắt: Cộng trừ thẳng dấu phẩy; Nhân đếm phần mười; Chia hết phần nguyên thì ghi dấu phẩy; Ước lượng soát dấu phẩy', 'Four summary cards for adding, multiplying, dividing, and estimating decimals')
        },
        links: [
          {
            lesson: 'm5-decimals',
            note: bi('Ôn lại cấu tạo hàng đơn vị, phần mười và phần trăm của số thập phân.', 'Review ones, tenths, and hundredths in decimal numbers.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-estimate',
            type: 'mcq',
            kind: 'connect',
            prompt: bi('Biết 42 × 6 = 252. Con ước lượng để chọn kết quả đúng của 4,2 × 6.', 'Given 42 × 6 = 252, estimate to choose the right result for 4.2 × 6.'),
            options: [
              {
                text: bi('2,52', '2.52'),
                correct: false,
                feedback: bi('4,2 lớn hơn 4 nên nhân 6 phải lớn hơn 24. Kết quả này nhỏ hơn nhiều.', '4.2 is over 4, so times 6 must be over 24. This is far too small.')
              },
              {
                text: bi('25,2', '25.2'),
                correct: true,
                feedback: bi('Đúng rồi! 4,2 gần 4 mà 4 × 6 = 24, nên dấu phẩy đặt để được 25,2.', 'Correct! 4.2 is near 4 and 4 × 6 = 24, so the point gives 25.2.')
              },
              {
                text: bi('252', '252'),
                correct: false,
                feedback: bi('252 là kết quả của 42 × 6, còn 4,2 nhỏ hơn 42 tới 10 lần. Hãy ước lượng lại phần nguyên.', '252 is for 42 × 6, while 4.2 is ten times smaller. Estimate the whole part again.')
              }
            ],
            explain: bi('Ước lượng: 4,2 gần 4, mà 4 × 6 = 24 nên 4,2 × 6 = 25,2.', 'Estimate: 4.2 is near 4 and 4 × 6 = 24, so 4.2 × 6 = 25.2.')
          },
          {
            id: 'p-share',
            type: 'mcq',
            kind: 'compute',
            prompt: bi('Chia đều 9,6 lít mật ong vào 4 chai giống nhau. Mỗi chai có bao nhiêu lít?', 'Share 9.6 litres of honey equally into 4 identical bottles. How much goes in each bottle?'),
            options: [
              {
                text: bi('2,4 lít', '2.4 litres'),
                correct: true,
                feedback: bi('Đúng rồi! Chia phần nguyên 9 : 4 = 2 dư 1, viết dấu phẩy rồi chia 16 phần mười cho 4 được 2,4 lít.', 'Correct! Share 9 ÷ 4 = 2 remainder 1, write the point, then 16 tenths ÷ 4 gives 2.4 litres.')
              },
              {
                text: bi('24 lít', '24 litres'),
                correct: false,
                feedback: bi('Mỗi chai không thể nhiều hơn tổng 9,6 lít mật ong ban đầu! Con kiểm tra lại chỗ đặt dấu phẩy.', 'One bottle cannot hold more than all 9.6 litres! Check where the decimal point belongs.')
              },
              {
                text: bi('0,24 lít', '0.24 litres'),
                correct: false,
                feedback: bi('Thử nhân ngược 4 chai với số này xem có đủ gần 9,6 lít không nhé.', 'Try multiplying 4 bottles by this amount to see if it gets near 9.6 litres.')
              }
            ],
            explain: bi('9,6 : 4 = 2,4 lít (thử lại: 2,4 × 4 = 9,6 lít).', '9.6 ÷ 4 = 2.4 litres (check: 2.4 × 4 = 9.6 litres).')
          },
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi('An đặt tính 3,2 + 1,45 như hình và ra 1,77. An đã nhầm ở đâu?', 'An set out 3.2 + 1.45 as shown and got 1.77. What is An’s mistake?'),
            figure: {
              svg: svgFindError,
              alt: bi('Phép tính dọc của An: số 3,2 đặt lệch sang phải thẳng lề với 1,45 nên ra 1,77', 'An’s vertical sum with 3.2 right-aligned over 1.45, giving 1.77')
            },
            options: [
              {
                text: bi('An cộng nhầm 2 với 5 ở cột cuối', 'An added 2 and 5 wrongly at the end'),
                correct: false,
                feedback: bi('Phép cộng 2 + 5 = 7 không sai. Con nhìn xem hai dấu phẩy trong hình có thẳng cột nhau không.', '2 + 5 = 7 is right. Look at whether the two decimal points line up in the picture.')
              },
              {
                text: bi('An quên nhớ 1 sang hàng đơn vị', 'An forgot to carry 1 to the ones'),
                correct: false,
                feedback: bi('Các cột cộng ở hình đều không vượt quá 9. Con xem lại vị trí các chữ số theo từng hàng.', 'None of the columns in An’s sum went past 9. Check which place each digit sits in.')
              },
              {
                text: bi('An đặt thẳng lề phải thay vì dấu phẩy', 'An aligned the right edge, not points'),
                correct: true,
                feedback: bi('Chính xác! An đặt lệch dấu phẩy nên cộng 3 đơn vị vào 4 phần mười. Phải đặt thẳng dấu phẩy để ra 4,65.', 'Spot on! An lined up the right edge, mixing 3 ones with 4 tenths. Align the points to get 4.65.')
              }
            ],
            explain: bi('Phải đặt thẳng dấu phẩy (3,20 + 1,45 = 4,65), không đặt thẳng lề phải.', 'Line up the decimal points (3.20 + 1.45 = 4.65), not the right edge.')
          },
          {
            id: 'p-whatif-ten',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi('Một hộp sữa nặng 0,35 kg. Nếu lấy 10 hộp như vậy thì cân nặng bao nhiêu kg?', 'One carton of milk weighs 0.35 kg. How much do 10 such cartons weigh?'),
            options: [
              {
                text: bi('0,350 kg', '0.350 kg'),
                correct: false,
                feedback: bi('Viết thêm chữ số 0 vào cuối số thập phân không làm số lớn lên; 0,350 vẫn bằng đúng 0,35!', 'Adding a 0 at the end of a decimal does not change its value; 0.350 still equals 0.35!')
              },
              {
                text: bi('3,5 kg', '3.5 kg'),
                correct: true,
                feedback: bi('Đúng rồi! Nhân với 10 làm mỗi hàng lớn gấp 10 lần, dấu phẩy chuyển sang phải một chữ số thành 3,5 kg.', 'Correct! Multiplying by 10 shifts the decimal point one place right to 3.5 kg.')
              },
              {
                text: bi('35 kg', '35 kg'),
                correct: false,
                feedback: bi('Mỗi hộp chưa tới nửa ki-lô-gam nên 10 hộp chưa tới 5 kg. Con kiểm tra số chữ số dịch dấu phẩy.', 'Each carton is under half a kilogram, so 10 cartons weigh under 5 kg. Check how far the point moves.')
              }
            ],
            explain: bi('Khi nhân số thập phân với 10, chuyển dấu phẩy sang phải một chữ số: 0,35 × 10 = 3,5 kg.', 'Multiplying a decimal by 10 moves the point one place right: 0.35 × 10 = 3.5 kg.')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con dùng phép tính số thập phân cho hai việc quen thuộc: cân trái cây và đo thời gian chạy.',
          'Now use decimal operations in two real situations: weighing fruit and timing a run.'
        ),
        questions: [
          {
            id: 'a-fruit',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Túi xoài nặng 2,35 kg và túi ổi nặng 1,8 kg. Cả hai túi trái cây nặng bao nhiêu kg?', 'A bag of mangoes weighs 2.35 kg and a bag of guavas weighs 1.8 kg. How heavy are both bags together?'),
            options: [
              {
                text: bi('2,53 kg', '2.53 kg'),
                correct: false,
                feedback: bi('Cả hai túi cộng lại phải nặng hơn 3 kg! Con kiểm tra xem 1,8 đã đặt thẳng dấu phẩy với 2,35 chưa.', 'Both bags together must exceed 3 kg! Check if 1.8 is aligned at the decimal point with 2.35.')
              },
              {
                text: bi('3,15 kg', '3.15 kg'),
                correct: false,
                feedback: bi('3 phần mười cộng 8 phần mười là 11 phần mười — con đã nhớ 1 sang hàng đơn vị chưa?', '3 tenths plus 8 tenths is 11 tenths — did you carry 1 over to the ones place?')
              },
              {
                text: bi('4,15 kg', '4.15 kg'),
                correct: true,
                feedback: bi('Đúng rồi! Đặt thẳng dấu phẩy 2,35 + 1,80 = 4,15 kg.', 'Correct! Aligning decimal points gives 2.35 + 1.80 = 4.15 kg.')
              }
            ],
            explain: bi('Đặt thẳng dấu phẩy và viết 1,8 thành 1,80: 2,35 + 1,80 = 4,15 kg.', 'Align the points and write 1.8 as 1.80: 2.35 + 1.80 = 4.15 kg.')
          },
          {
            id: 'a-run',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Minh chạy một vòng sân hết 14,5 giây, còn Tú chạy hết 12,8 giây. Tú về nhanh hơn Minh mấy giây?', 'Minh runs a lap in 14.5 seconds and Tu runs it in 12.8 seconds. How many seconds quicker is Tu?'),
            options: [
              {
                text: bi('1,7 giây', '1.7 seconds'),
                correct: true,
                feedback: bi('Đúng rồi! Mượn 1 giây thành 10 phần mười: 14,5 − 12,8 = 1,7 giây.', 'Correct! Borrow 1 second as 10 tenths: 14.5 − 12.8 = 1.7 seconds.')
              },
              {
                text: bi('2,3 giây', '2.3 seconds'),
                correct: false,
                feedback: bi('Con nhìn lại hàng phần mười: không lấy 8 trừ ngược 5. Thử cộng ngược kết quả với 12,8 xem có ra 14,5 không.', 'Check the tenths: do not subtract 5 from 8 backwards. Add 12.8 back to test if it reaches 14.5.')
              },
              {
                text: bi('2,7 giây', '2.7 seconds'),
                correct: false,
                feedback: bi('Khi mượn 1 đơn vị sang phần mười thì hàng đơn vị bớt đi 1. Con thử cộng ngược lại với 12,8.', 'Borrowing 1 into tenths reduces the ones digit by 1. Try adding 12.8 back to check.')
              }
            ],
            explain: bi('Hiệu thời gian chạy là 14,5 − 12,8 = 1,7 giây (thử lại: 12,8 + 1,7 = 14,5 giây).', 'The time difference is 14.5 − 12.8 = 1.7 seconds (check: 12.8 + 1.7 = 14.5 seconds).')
          }
        ],
        mission: bi(
          'Khi đi siêu thị cùng người lớn, con chọn 2 món đồ có giá hoặc khối lượng dạng số thập phân (như 1,25 kg và 0,8 kg), ước lượng tổng trước rồi mới cộng kiểm tra.',
          'At a shop with an adult, pick 2 items with decimal weights (such as 1.25 kg and 0.8 kg), estimate the total first, then add to check.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-align',
            front: bi('Khi đặt tính cộng hoặc trừ số thập phân, điều quan trọng nhất là gì?', 'What is the most important rule when setting out decimal addition or subtraction?'),
            back: bi('Đặt thẳng cột dấu phẩy để hàng đơn vị, phần mười, phần trăm thẳng hàng nhau.', 'Align the decimal points so ones, tenths, and hundredths line up in columns.')
          },
          {
            id: 'r-whole-sub',
            front: bi('Khi lấy số tự nhiên trừ số thập phân (như 6 − 1,4), ta viết thế nào cho khỏi nhầm?', 'How should you write a whole number minus a decimal (like 6 − 1.4) to avoid errors?'),
            back: bi('Viết thêm dấu phẩy và chữ số 0 vào số tự nhiên (6 thành 6,0) rồi trừ thẳng cột.', 'Write a decimal point and zero (6 as 6.0), then subtract in aligned columns.')
          },
          {
            id: 'r-times',
            front: bi('Vì sao 0,4 × 3 bằng 1,2 chứ không phải 0,12?', 'Why is 0.4 × 3 equal to 1.2 instead of 0.12?'),
            back: bi('Vì 0,4 là 4 phần mười; lấy 3 lần được 12 phần mười, đổi 10 phần mười thành 1 đơn vị nên là 1,2.', '0.4 is 4 tenths; taken 3 times makes 12 tenths, and 10 tenths trade for 1 whole, giving 1.2.')
          },
          {
            id: 'r-times-10',
            front: bi('Muốn nhân một số thập phân với 10 ta làm thế nào?', 'How do you multiply a decimal number by 10?'),
            back: bi('Chuyển dấu phẩy sang bên phải một chữ số (không viết thêm số 0 vào cuối).', 'Move the decimal point one place to the right (do not just append a 0 at the end).')
          },
          {
            id: 'r-div',
            front: bi('Khi chia số thập phân cho số tự nhiên, lúc nào ta viết dấu phẩy ở thương?', 'When dividing a decimal by a whole number, when do you write the decimal point in the quotient?'),
            back: bi('Ngay sau khi chia hết phần nguyên, trước khi hạ chữ số hàng phần mười xuống chia tiếp.', 'Right after dividing the whole-number part, before bringing down the tenths digit.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
