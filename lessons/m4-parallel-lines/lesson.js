/* CHỜ ĐỐI CHIẾU SGK
 * m4-parallel-lines — Hai đường thẳng vuông góc, song song; hình bình hành, hình thoi (Toán lớp 4)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Toán lớp 4 (TT 32/2018/TT-BGDĐT).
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
    var sz = o.size || 20;
    var esz = o.enSize || Math.max(16, sz - 4);
    var dy = o.dy || 22;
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
      '" font-size="' + (o.size || 20) + '" font-weight="' + (o.weight || 700) +
      '" fill="' + (o.fill || '#0f172a') + '">' + s + '</text>';
  }

  function miniGrid(ox, oy, cols, rows, cell) {
    var out = ['<rect x="' + ox + '" y="' + oy + '" width="' + (cols * cell) + '" height="' + (rows * cell) + '" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>'];
    for (var i = 1; i < cols; i++) {
      out.push('<line x1="' + (ox + i * cell) + '" y1="' + oy + '" x2="' + (ox + i * cell) + '" y2="' + (oy + rows * cell) + '" stroke="#e2e8f0" stroke-width="1"/>');
    }
    for (var j = 1; j < rows; j++) {
      out.push('<line x1="' + ox + '" y1="' + (oy + j * cell) + '" x2="' + (ox + cols * cell) + '" y2="' + (oy + j * cell) + '" stroke="#e2e8f0" stroke-width="1"/>');
    }
    return out.join('');
  }

  /* ---- SVG figures ---- */

  // Hook: two diagonal perpendicular wooden sticks on grid paper (45 deg rotated X, no answer text)
  var svgHook = svgWrap(204,
    miniGrid(104, 16, 8, 5, 24) +
    '<g class="obj-stick"><line x1="152" y1="112" x2="248" y2="16" stroke="#b45309" stroke-width="6" stroke-linecap="round"/></g>' +
    '<g class="obj-stick"><line x1="152" y1="16" x2="248" y2="112" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/></g>' +
    biSvg(200, 162, 'Hai thanh gỗ xếp chéo trên lưới', 'Two wooden sticks crossed on grid', { size: 20, enSize: 16, dy: 22, fill: '#334155' })
  );

  // Chain 1: Perpendicular lines checked with a set square
  var svgChain1 = svgWrap(202,
    miniGrid(32, 18, 6, 4, 24) +
    '<line x1="56" y1="90" x2="152" y2="90" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="104" y1="26" x2="104" y2="110" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="104" y="74" width="16" height="16" fill="none" stroke="#16a34a" stroke-width="2.2"/>' +
    // Tilted perpendicular example on right
    miniGrid(224, 18, 6, 4, 24) +
    '<line x1="256" y1="98" x2="328" y2="26" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="256" y1="26" x2="328" y2="98" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>' +
    '<polygon points="292,62 303,51 314,62 303,73" fill="none" stroke="#16a34a" stroke-width="2"/>' +
    biSvg(200, 154, 'Vuông góc: đặt ê ke khớp góc vuông', 'Perpendicular: fits a set square', { size: 20, enSize: 16, dy: 22, fill: '#0369a1' })
  );

  // Chain 2: Parallel lines never meet, equal distance everywhere
  var svgChain2 = svgWrap(202,
    miniGrid(44, 18, 13, 4, 24) +
    '<line x1="68" y1="42" x2="332" y2="42" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="68" y1="90" x2="332" y2="90" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="140" y1="42" x2="140" y2="90" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="4 3"/>' +
    '<line x1="260" y1="42" x2="260" y2="90" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="4 3"/>' +
    biSvg(200, 154, 'Song song: luôn cách đều, không cắt', 'Parallel: equal gap, never meet', { size: 20, enSize: 16, dy: 22, fill: '#15803d' })
  );

  // Chain 3: Parallelogram (2 pairs opposite parallel & equal) vs Rhombus (all 4 sides equal, resting on a flat base!)
  var svgChain3 = svgWrap(210,
    '<g class="obj-shape">' +
      '<polygon points="40,104 148,104 176,34 68,34" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
      biSvg(108, 134, 'Hình bình hành', 'Parallelogram', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
    '</g>' +
    '<g class="obj-shape">' +
      '<polygon points="234,104 310,104 338,34 262,34" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>' +
      biSvg(286, 134, 'Hình thoi', 'Rhombus', { size: 20, enSize: 16, dy: 20, fill: '#15803d' }) +
    '</g>' +
    biSvg(200, 182, 'Hình thoi có 4 cạnh bằng nhau', 'A rhombus has 4 equal sides', { size: 20, enSize: 16, dy: 20, fill: '#0f172a' })
  );

  // Check 1 SVG: two tilted parallel segments of DIFFERENT lengths on grid (slope 1/2)
  var svgTiltedParallel = svgWrap(198,
    miniGrid(68, 16, 11, 5, 24) +
    '<line x1="92" y1="136" x2="188" y2="88" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>' +
    '<line x1="92" y1="88" x2="236" y2="16" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/>' +
    biSvg(200, 166, 'Đoạn xanh ngắn hơn đoạn cam', 'Blue segment is shorter than orange', { size: 20, enSize: 16, dy: 22, fill: '#334155' })
  );

  // Check 2 SVG: 20 px per cm, every side labelled. A: 5 and 3 cm; B: four sides of 4 cm, resting on a flat side
  var svgCompareShapes = svgWrap(214,
    '<g class="obj-shape">' +
      '<polygon points="50,120 150,120 170,63 70,63" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
      txt(120, 54, '5 cm', { fill: '#334155' }) + txt(100, 144, '5 cm', { fill: '#334155' }) +
      txt(54, 96, '3 cm', { anchor: 'end', fill: '#334155' }) + txt(166, 102, '3 cm', { anchor: 'start', fill: '#334155' }) +
      biSvg(110, 176, 'Hình A', 'Shape A', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
    '</g>' +
    '<g class="obj-shape">' +
      '<polygon points="258,120 338,120 366,45 286,45" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
      txt(326, 36, '4 cm', { fill: '#334155' }) + txt(298, 144, '4 cm', { fill: '#334155' }) +
      txt(266, 86, '4 cm', { anchor: 'end', fill: '#334155' }) + txt(354, 100, '4 cm', { anchor: 'start', fill: '#334155' }) +
      biSvg(306, 176, 'Hình B', 'Shape B', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
    '</g>'
  );

  // Practice 1 (find-error): two lines that cross, but not at a right angle
  var svgCrossing = svgWrap(192,
    miniGrid(68, 16, 11, 5, 24) +
    '<line x1="104" y1="88" x2="308" y2="88" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
    '<line x1="140" y1="124" x2="248" y2="16" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
    biSvg(200, 162, 'Hai đường thẳng trên giấy kẻ ô', 'Two lines on grid paper', { size: 20, enSize: 16, dy: 20, fill: '#334155' })
  );

  // Practice 2 (4th vertex): grid with A(1,4), B(5,4), D(2,1) — find C so ABCD is a parallelogram!
  var svgFourthVertex = svgWrap(202,
    miniGrid(68, 16, 11, 5, 24) +
    '<line x1="92" y1="40" x2="188" y2="40" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="92" y1="40" x2="116" y2="112" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="92" cy="40" r="5" fill="#0f172a"/>' + txt(80, 34, 'A', { size: 18 }) +
    '<circle cx="188" cy="40" r="5" fill="#0f172a"/>' + txt(200, 34, 'B', { size: 18 }) +
    '<circle cx="116" cy="112" r="5" fill="#0f172a"/>' + txt(102, 126, 'D', { size: 18 }) +
    biSvg(200, 164, 'Điểm C nằm ở đâu?', 'Where does point C go?', { size: 20, enSize: 16, dy: 22, fill: '#334155' })
  );

  // Apply 1 (ladder): 2 vertical side rails + 4 horizontal rungs
  var svgLadder = svgWrap(200,
    '<g class="obj-rail"><line x1="146" y1="18" x2="146" y2="140" stroke="#92400e" stroke-width="8" stroke-linecap="round"/></g>' +
    '<g class="obj-rail"><line x1="254" y1="18" x2="254" y2="140" stroke="#92400e" stroke-width="8" stroke-linecap="round"/></g>' +
    '<g class="obj-rung"><line x1="146" y1="40" x2="254" y2="40" stroke="#d97706" stroke-width="6"/></g>' +
    '<g class="obj-rung"><line x1="146" y1="68" x2="254" y2="68" stroke="#d97706" stroke-width="6"/></g>' +
    '<g class="obj-rung"><line x1="146" y1="96" x2="254" y2="96" stroke="#d97706" stroke-width="6"/></g>' +
    '<g class="obj-rung"><line x1="146" y1="124" x2="254" y2="124" stroke="#d97706" stroke-width="6"/></g>' +
    biSvg(200, 166, 'Hai thanh dọc và các bậc ngang', 'Side rails and horizontal rungs', { size: 20, enSize: 16, dy: 22, fill: '#334155' })
  );

  // Summary figure: 4 boxes (2x2 grid)
  var svgSummary = svgWrap(238,
    '<g class="obj-box">' +
      '<rect x="12" y="12" width="182" height="100" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      biSvg(103, 44, 'Vuông góc', 'Perpendicular', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
      biSvg(103, 88, 'Tạo góc vuông', 'Right angle', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="12" width="182" height="100" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      biSvg(297, 44, 'Song song', 'Parallel', { size: 20, enSize: 16, dy: 20, fill: '#15803d' }) +
      biSvg(297, 88, 'Không cắt nhau', 'Never meet', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="12" y="124" width="182" height="100" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      biSvg(103, 156, 'Hình bình hành', 'Parallelogram', { size: 20, enSize: 15, dy: 20, fill: '#92400e' }) +
      biSvg(103, 200, '2 cặp cạnh đối', '2 opposite pairs', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="124" width="182" height="100" rx="10" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>' +
      biSvg(297, 156, 'Hình thoi', 'Rhombus', { size: 20, enSize: 16, dy: 20, fill: '#7e22ce' }) +
      biSvg(297, 200, '4 cạnh bằng nhau', '4 equal sides', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>'
  );

  KL.registerLesson({
    id: 'm4-parallel-lines',
    version: 1,
    minutes: 25,
    summary: bi(
      'Hai đường thẳng vuông góc tạo góc vuông; hai đường thẳng song song mãi không cắt nhau; hình thoi có 4 cạnh bằng nhau và 2 cặp cạnh đối song song.',
      'Perpendicular lines meet at a right angle; parallel lines never meet; a rhombus has 4 equal sides and 2 pairs of opposite parallel sides.'
    ),
    terms: [
      { vi: 'vuông góc', en: 'perpendicular', note: bi('hai đường thẳng cắt nhau tạo thành góc vuông, kiểm tra bằng ê ke', 'two lines that meet at a right angle, checked with a set square') },
      { vi: 'song song', en: 'parallel', note: bi('hai đường thẳng không bao giờ cắt nhau dù kéo dài mãi, luôn cách đều nhau', 'two lines that never meet even when extended, keeping the same gap') },
      { vi: 'hình thoi', en: 'rhombus', note: bi('hình có bốn cạnh, với hai cặp cạnh đối diện song song và bốn cạnh bằng nhau', 'a four-sided shape with two pairs of parallel sides and all sides equal') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Hai đường thẳng vuông góc, song song, hình bình hành, hình thoi Toán lớp 4', 'Perpendicular, parallel lines, parallelogram and rhombus Grade 4'),
        url: ytSearch('hai duong thang vuong goc song song hinh binh hanh hinh thoi toan lop 4')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Đường thẳng song song, vuông góc và hình bình hành, hình thoi (tiếng Anh)', 'Parallel and perpendicular lines, parallelograms and rhombuses for kids'),
        url: ytSearch('parallel perpendicular lines parallelogram rhombus grade 4 kids')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Hai thanh gỗ đặt chéo nhau trên giấy kẻ ô như hình vẽ.',
          'Two wooden sticks cross diagonally on grid paper as shown.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Hai thanh gỗ đặt chéo, cắt nhau ở giữa trên giấy kẻ ô', 'Two wooden sticks laid diagonally, crossing in the middle on grid paper')
        },
        prompt: bi(
          'Theo con, hai thanh gỗ này có vuông góc với nhau không?',
          'Are these two wooden sticks perpendicular to each other?'
        ),
        options: [
          { text: bi('Có, chúng tạo góc vuông', 'Yes, they form a right angle') },
          { text: bi('Không, vì không nằm ngang', 'No, neither is horizontal') },
          { text: bi('Không, vì cả hai đặt chéo', 'No, both sticks are tilted') }
        ],
        answer: 0,
        reveal: bi(
          'Có! Dù cả hai thanh đều đặt chéo, góc ở chỗ cắt vẫn là góc vuông — xoay giấy hay đặt ê ke vào sẽ thấy vừa khít.',
          'Yes! Even though both sticks are tilted, the corner where they cross is still a right angle — a set square fits cleanly.'
        )
      },

      explore: {
        intro: bi(
          'Con dùng các nút Kéo dài, Đặt ê ke và Đo khoảng cách trên giấy kẻ ô để kiểm tra từng cặp đường thẳng rồi phân loại.',
          'Use Extend, Set square, and Measure gap on the grid to inspect each line pair and classify it.'
        ),
        widget: 'm4-parallel-lines/extend',
        tasks: [
          {
            id: 'check-one',
            auto: true,
            text: bi('Dùng nút kiểm tra rồi chọn đúng loại cho 1 cặp đường thẳng.', 'Use an inspection tool and classify 1 pair of lines correctly.')
          },
          {
            id: 'solve-four',
            auto: true,
            text: bi('Phân loại đúng ít nhất 4 cặp đường thẳng trên giấy kẻ ô.', 'Classify at least 4 pairs of lines correctly on the grid.')
          },
          {
            id: 'predict-extend',
            auto: true,
            text: bi('Sang mục Đoán trước: đoán hai đoạn chưa chạm nhau có gặp không rồi bấm Kéo dài.', 'Open Predict: guess if two non-touching segments will meet, then press Extend.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Nhận ra vuông góc, song song, hình bình hành và hình thoi', 'Spotting perpendicular, parallel, parallelograms and rhombuses'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Hai đường thẳng cắt nhau tạo góc vuông dù đặt ngang dọc hay nghiêng', 'Perpendicular lines forming right angles both straight and tilted'),
                text: bi('Hai đường vuông góc cắt nhau tạo góc vuông, thử bằng ê ke.', 'Perpendicular lines meet at a right angle, checked with a set square.')
              },
              {
                svg: svgChain2,
                alt: bi('Hai đường thẳng song song cách đều nhau ở mọi chỗ', 'Two parallel lines keeping an equal gap everywhere'),
                text: bi('Hai đường song song cách đều nhau và không bao giờ cắt nhau.', 'Parallel lines keep the same gap and never meet.')
              },
              {
                svg: svgChain3,
                alt: bi('Hình bình hành có hai cặp cạnh đối song song bằng nhau; hình thoi có bốn cạnh bằng nhau', 'Parallelogram with two pairs of equal parallel sides and rhombus with four equal sides'),
                text: bi('Hình thoi có hai cặp cạnh song song và bốn cạnh bằng nhau.', 'A rhombus has two pairs of parallel sides and four equal sides.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c-tilted-parallel',
              type: 'mcq',
              prompt: bi('Hai đoạn nghiêng trên lưới có độ dài khác nhau. Kéo dài mãi chúng có song song không?', 'These slanted grid segments have different lengths. Extended forever, are they parallel?'),
              figure: {
                svg: svgTiltedParallel,
                alt: bi('Hai đoạn thẳng nghiêng cùng hướng trên giấy kẻ ô, đoạn xanh ngắn hơn đoạn cam', 'Two slanted segments with the same slope on grid paper, blue shorter than orange')
              },
              options: [
                {
                  text: bi('Không, hai đoạn dài ngắn khác nhau', 'No, their lengths are different'),
                  correct: false,
                  feedback: bi('Độ dài hai đoạn vẽ ngắn hay dài không đổi hướng của đường thẳng. Con đếm xem mỗi đoạn đi sang phải 2 ô thì lên mấy ô.', 'Segment length does not change a line’s direction. Count how many squares up each goes for 2 across.')
                },
                {
                  text: bi('Có, hai đường luôn cách đều nhau', 'Yes, both keep the same gap'),
                  correct: true,
                  feedback: bi('Đúng rồi! Cả hai đoạn đều cùng hướng nghiêng và cách đều nhau 2 ô theo chiều dọc nên mãi song song.', 'Correct! Both follow the exact same slant and stay 2 squares apart vertically, so they are parallel.')
                },
                {
                  text: bi('Không, vì cả hai đều đặt nghiêng', 'No, because both lines are tilted'),
                  correct: false,
                  feedback: bi('Hai đường song song có thể nằm ngang, đứng dọc hoặc đặt nghiêng. Con kiểm tra khoảng cách giữa chúng ở hai chỗ.', 'Parallel lines can be horizontal, vertical, or tilted. Check the gap between them in two places.')
                }
              ],
              explain: bi('Hai đường thẳng song song không phụ thuộc độ dài đoạn vẽ hay hướng nghiêng — chỉ cần chúng luôn cách đều nhau.', 'Parallel lines do not depend on segment length or tilt — they simply stay the same distance apart.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c-para-vs-rhom',
              type: 'mcq',
              prompt: bi('Quan sát độ dài các cạnh của Hình A và Hình B. Hình nào là hình thoi?', 'Look at the side lengths of Shape A and Shape B. Which one is a rhombus?'),
              figure: {
                svg: svgCompareShapes,
                alt: bi('Hình A có cạnh 5 cm và 3 cm; Hình B đặt nằm ngang có bốn cạnh đều bằng 4 cm', 'Shape A has sides 5 cm and 3 cm; Shape B rests flat with all four sides 4 cm')
              },
              options: [
                {
                  text: bi('Hình A vì hai cạnh đối bằng nhau', 'Shape A, opposite sides are equal'),
                  correct: false,
                  feedback: bi('Con nhìn số đo hai cạnh kề của Hình A: 5 cm và 3 cm có bằng nhau không?', 'Look at the two adjacent sides of Shape A: are 5 cm and 3 cm equal?')
                },
                {
                  text: bi('Không hình nào vì không đứng bằng đỉnh', 'Neither, since none stands on a tip'),
                  correct: false,
                  feedback: bi('Hình xoay nằm trên một cạnh vẫn giữ nguyên tính chất của nó! Con kiểm tra độ dài bốn cạnh của từng hình.', 'Rotating a shape onto a flat edge keeps its properties! Check the four side lengths of each shape.')
                },
                {
                  text: bi('Hình B vì có bốn cạnh đều 4 cm', 'Shape B, all four sides are 4 cm'),
                  correct: true,
                  feedback: bi('Chính xác! Hình B có hai cặp cạnh đối song song và cả bốn cạnh đều dài 4 cm nên là hình thoi.', 'Spot on! Shape B has two pairs of parallel sides and all four sides measure 4 cm, so it is a rhombus.')
                }
              ],
              explain: bi('Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau, dù đặt đứng bằng đỉnh hay nằm trên cạnh.', 'A rhombus has opposite parallel sides and four equal sides, whether standing on a tip or resting on a base.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            title: bi('Đừng để mắt đánh lừa bởi hướng xoay hay đoạn ngắn', 'Do not be fooled by rotation or short segments'),
            text: bi(
              'Hai đoạn chưa chạm nhau vẫn có thể cắt nhau khi kéo dài. Hình thoi đặt nằm trên cạnh vẫn là hình thoi miễn bốn cạnh bằng nhau.',
              'Two non-touching segments may still meet when extended. A rhombus resting on a base is still a rhombus as long as all four sides are equal.'
            )
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChain1, alt: bi('Vuông góc tạo góc vuông', 'Perpendicular forms a right angle'), text: bi('Vuông góc: cắt tạo góc vuông.', 'Perpendicular: they meet at a right angle.') },
          { svg: svgChain2, alt: bi('Song song mãi không cắt', 'Parallel never meets'), text: bi('Song song: mãi không cắt nhau.', 'Parallel: they never meet.') },
          { svg: svgChain3, alt: bi('Hình bình hành 2 cặp cạnh đối', 'Parallelogram 2 pairs opposite'), text: bi('Hình bình hành: cạnh đối bằng nhau.', 'Parallelogram: opposite sides are equal.') },
          { svg: svgCompareShapes, alt: bi('Hình thoi có 4 cạnh bằng nhau', 'Rhombus has 4 equal sides'), text: bi('Hình thoi: cả 4 cạnh bằng nhau.', 'Rhombus: all 4 sides equal.') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Bốn thẻ tóm tắt: vuông góc, song song, hình bình hành, hình thoi', 'Four summary cards for perpendicular, parallel, parallelogram, and rhombus')
        },
        links: [
          {
            lesson: 'm4-angles',
            note: bi('Ôn lại cách nhận biết góc vuông bằng ê ke từ bài góc.', 'Review checking right angles with a set square from the angles lesson.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi('Minh nói: “Hai đường này cắt nhau nên chúng vuông góc.” Minh nhầm ở đâu?', 'Minh says: “These two lines cross, so they are perpendicular.” What is Minh’s mistake?'),
            figure: {
              svg: svgCrossing,
              alt: bi('Một đường nằm ngang và một đường xiên cắt nhau trên giấy kẻ ô', 'A horizontal line and a slanted line crossing on grid paper')
            },
            options: [
              {
                text: bi('Hai đường vuông góc thì không cắt nhau', 'Perpendicular lines never cross'),
                correct: false,
                feedback: bi('Con nhớ lại hai thanh gỗ ở đầu bài: chúng vuông góc, vậy chúng có cắt nhau không?', 'Think of the two sticks at the start: they were perpendicular. Did they cross?')
              },
              {
                text: bi('Cắt nhau nhưng góc có thể không vuông', 'Lines can cross without a right angle'),
                correct: true,
                feedback: bi('Đúng rồi! Đặt ê ke vào chỗ cắt, cạnh ê ke không khớp. Cắt nhau thôi thì chưa đủ để gọi là vuông góc.', 'Correct! A set square does not fit where they cross. Crossing alone is not enough to be perpendicular.')
              },
              {
                text: bi('Hai đường vuông góc phải dài bằng nhau', 'Perpendicular lines must be equally long'),
                correct: false,
                feedback: bi('Kéo dài thêm một đường thì góc ở chỗ cắt có thay đổi không? Con thử nhìn vào góc ấy.', 'If one line is made longer, does the corner where they cross change? Look at that corner.')
              }
            ],
            explain: bi('Hai đường thẳng chỉ vuông góc khi chúng cắt nhau và tạo thành góc vuông.', 'Two lines are perpendicular only when they cross and make a right angle.')
          },
          {
            id: 'p-fourth-vertex',
            type: 'mcq',
            kind: 'connect',
            prompt: bi('Trên lưới đã có ba điểm A, B, D. Đặt điểm C ở đâu để ABCD là hình bình hành?', 'Points A, B and D are on the grid. Where must C go to make parallelogram ABCD?'),
            figure: {
              svg: svgFourthVertex,
              alt: bi('Giấy kẻ ô có đoạn ngang AB và đoạn xiên AD đi xuống', 'Grid paper with horizontal segment AB and slanted segment AD going down')
            },
            options: [
              {
                text: bi('Từ D đếm sang phải đúng 4 ô', 'From D, count 4 squares right'),
                correct: true,
                feedback: bi('Chính xác! Cạnh đối diện DC phải song song và bằng AB nên dài đúng 4 ô nằm ngang sang phải từ D.', 'Spot on! Opposite side DC must be parallel and equal to AB, so count 4 horizontal squares right from D.')
              },
              {
                text: bi('Từ D đếm sang phải đúng 3 ô', 'From D, count 3 squares right'),
                correct: false,
                feedback: bi('Trong hình bình hành, hai cạnh đối diện dài bằng nhau. Con đếm lại xem cạnh AB ở trên dài mấy ô nhé.', 'In a parallelogram, opposite sides have equal length. Recount how many squares long AB is at the top.')
              },
              {
                text: bi('Từ D đếm thẳng lên trên 4 ô', 'From D, count 4 squares straight up'),
                correct: false,
                feedback: bi('Cạnh DC phải song song với cạnh nào? Con nhìn xem cạnh ấy nằm ngang hay đứng dọc.', 'Which side must DC be parallel to? Look whether that side goes across or up.')
              }
            ],
            explain: bi('Hình bình hành ABCD có cạnh DC song song và bằng cạnh AB (4 ô ngang), nên C nằm cách D 4 ô về bên phải.', 'Parallelogram ABCD needs side DC parallel and equal to AB (4 horizontal squares), placing C 4 squares right of D.')
          },
          {
            id: 'p-whatif-equal',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi('Một hình bình hành nghiêng có cạnh 6 cm và 4 cm. Rút cạnh 6 cm còn 4 cm thì được hình gì?', 'A slanted parallelogram has sides of 6 cm and 4 cm. Shrink the 6 cm sides to 4 cm. What shape is it now?'),
            options: [
              {
                text: bi('Hình vuông có cạnh 4 cm', 'A square with 4 cm sides'),
                correct: false,
                feedback: bi('Bốn góc của hình vuông phải thế nào? Hình trong đề đang nghiêng, con xem lại các góc nhé.', 'What must the four corners of a square be like? The shape here is slanted, so check its corners.')
              },
              {
                text: bi('Hình chữ nhật cạnh 4 cm', 'A rectangle with 4 cm sides'),
                correct: false,
                feedback: bi('Hình chữ nhật cần bốn góc vuông. Hình nghiêng này có góc vuông nào không?', 'A rectangle needs four right angles. Does this slanted shape have any?')
              },
              {
                text: bi('Hình thoi có cạnh 4 cm', 'A rhombus with 4 cm sides'),
                correct: true,
                feedback: bi('Đúng rồi! Các cạnh đối vẫn song song, và giờ cả bốn cạnh đều dài 4 cm.', 'Correct! Opposite sides are still parallel, and now all four sides are 4 cm.')
              }
            ],
            explain: bi('Hình bình hành có bốn cạnh bằng nhau là hình thoi. Hình này nghiêng nên không có góc vuông.', 'A parallelogram with four equal sides is a rhombus. This one is slanted, so it has no right angles.')
          },
          {
            id: 'p-rhombus-sticks',
            type: 'mcq',
            kind: 'compute',
            prompt: bi('Con có 12 que bằng nhau và xếp một hình thoi dùng hết số que. Mỗi cạnh có mấy que?', 'You have 12 equal sticks and make one rhombus with all of them. How many sticks are on each side?'),
            options: [
              {
                text: bi('4 que, vì hình thoi có 4 cạnh', '4 sticks, as a rhombus has 4 sides'),
                correct: false,
                feedback: bi('Con thử đếm lại: nếu mỗi cạnh 4 que thì bốn cạnh dùng hết bao nhiêu que?', 'Count again: with 4 sticks on each side, how many sticks do the four sides use?')
              },
              {
                text: bi('3 que, vì chia đều cho 4 cạnh', '3 sticks, shared equally by 4 sides'),
                correct: true,
                feedback: bi('Đúng rồi! Bốn cạnh của hình thoi bằng nhau nên 12 que chia đều cho 4 cạnh, mỗi cạnh 3 que.', 'Correct! The four sides of a rhombus are equal, so 12 sticks shared by 4 sides gives 3 each.')
              },
              {
                text: bi('6 que, vì có 2 cặp cạnh đối', '6 sticks, as there are 2 opposite pairs'),
                correct: false,
                feedback: bi('Mỗi cặp cạnh đối có 6 que, nhưng một cặp gồm mấy cạnh nhỉ?', 'Each opposite pair uses 6 sticks, but how many sides are in one pair?')
              }
            ],
            explain: bi('Hình thoi có 4 cạnh bằng nhau: 12 : 4 = 3 (que).', 'A rhombus has 4 equal sides: 12 ÷ 4 = 3 (sticks).')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con tìm đường vuông góc và đường song song trên chiếc thang gỗ và hai tấm kệ sách.',
          'Now spot perpendicular and parallel lines on a wooden ladder and a pair of bookshelves.'
        ),
        questions: [
          {
            id: 'a-ladder',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Nhìn chiếc thang gỗ trong hình. Mối quan hệ giữa các bậc ngang và thanh dọc bên cạnh là gì?', 'Look at the wooden ladder shown. How do the horizontal rungs and vertical side rails relate?'),
            figure: {
              svg: svgLadder,
              alt: bi('Chiếc thang gỗ gồm hai thanh dọc và bốn bậc ngang', 'A wooden ladder with two side rails and four rungs')
            },
            options: [
              {
                text: bi('Bậc ngang song song nhau, vuông góc thanh dọc', 'Rungs are parallel, perpendicular to rails'),
                correct: true,
                feedback: bi('Đúng rồi! Các bậc ngang cách đều nên song song nhau, và mỗi bậc gắn vuông góc với hai thanh dọc.', 'Correct! The rungs stay equally spaced (parallel) and meet each vertical rail at a right angle.')
              },
              {
                text: bi('Bậc ngang và thanh dọc song song với nhau', 'Rungs and side rails are parallel'),
                correct: false,
                feedback: bi('Con nhìn chỗ bậc ngang gắn vào thanh dọc: chúng có cắt nhau tại góc vuông không?', 'Look where each rung joins the side rail: do they stay apart or cross at a right angle?')
              },
              {
                text: bi('Hai thanh dọc hai bên cắt nhau vuông góc', 'Both side rails cross at a right angle'),
                correct: false,
                feedback: bi('Hai thanh dọc hai bên đi thẳng lên và luôn cách đều nhau. Chúng có cắt nhau không?', 'The two side rails go straight up and keep the same distance apart. Do they ever cross?')
              }
            ],
            explain: bi('Các bậc ngang song song nhau, hai thanh dọc song song nhau, còn bậc ngang và thanh dọc vuông góc nhau.', 'The rungs are parallel to each other, the rails are parallel to each other, and rungs meet rails perpendicularly.')
          },
          {
            id: 'a-shelves',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Nhà con vừa treo hai tấm kệ sách dài. Làm thế nào để biết hai tấm kệ có song song không?', 'Your family has just put up two long bookshelves. How can you tell whether they are parallel?'),
            options: [
              {
                text: bi('Đo xem hai tấm kệ có dài bằng nhau không', 'Measure whether both shelves are equally long'),
                correct: false,
                feedback: bi('Kệ ngắn và kệ dài vẫn có thể song song. Con nghĩ xem khoảng cách giữa hai kệ thì sao?', 'A short shelf and a long one can still be parallel. What about the gap between them?')
              },
              {
                text: bi('Nhìn xem hai tấm kệ có chạm nhau không', 'Look whether the two shelves touch each other'),
                correct: false,
                feedback: bi('Hai tấm kệ chưa chạm nhau, nhưng nếu một tấm bị nghiêng thì kéo dài ra sẽ thế nào?', 'The shelves may not touch, but if one is tilted, what happens when you extend them?')
              },
              {
                text: bi('Đo khoảng cách hai kệ ở đầu trái và đầu phải', 'Measure the gap at the left and right ends'),
                correct: true,
                feedback: bi('Đúng rồi! Khoảng cách ở hai đầu bằng nhau thì hai tấm kệ song song; lệch nhau thì có tấm bị nghiêng.', 'Correct! Equal gaps at both ends mean parallel shelves; different gaps mean one is tilted.')
              }
            ],
            explain: bi('Hai đường thẳng song song luôn cách đều nhau, nên đo khoảng cách ở hai chỗ là kiểm tra được.', 'Parallel lines always stay the same distance apart, so measuring the gap in two places is a good check.')
          }
        ],
        mission: bi(
          'Đi quanh nhà hoặc lớp học và tìm 1 cặp cạnh song song (như song cửa sổ, mép quyển vở) cùng 1 cặp cạnh vuông góc (như góc khung tranh, góc bàn), rồi đặt góc vuông của tờ giấy vào kiểm tra.',
          'Walk around home or class to find 1 pair of parallel edges (such as window bars or book edges) and 1 pair of perpendicular edges (a frame or table corner), then check with the square corner of a sheet of paper.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-perp',
            front: bi('Hai đường thẳng vuông góc là hai đường thẳng như thế nào?', 'What makes two lines perpendicular?'),
            back: bi('Hai đường thẳng cắt nhau tạo thành góc vuông (kiểm tra khớp góc vuông của ê ke, dù nằm ngang hay đặt nghiêng).', 'Two lines that meet to form a right angle (checked with a set square, whether straight or tilted).')
          },
          {
            id: 'r-para',
            front: bi('Vì sao hai đoạn thẳng chưa chạm nhau trên giấy vẫn có thể không song song?', 'Why might two segments that do not touch on paper still fail to be parallel?'),
            back: bi('Vì khi kéo dài mãi, nếu khoảng cách giữa chúng hẹp dần thì hai đường sẽ cắt nhau.', 'Because when extended, if the gap between them narrows, the two lines will eventually cross.')
          },
          {
            id: 'r-para-shape',
            front: bi('Hình bình hành có đặc điểm gì về các cạnh?', 'What are the side properties of a parallelogram?'),
            back: bi('Có hai cặp cạnh đối diện song song và bằng nhau.', 'It has two pairs of opposite sides that are parallel and equal in length.')
          },
          {
            id: 'r-rhombus',
            front: bi('Hình thoi khác hình bình hành thường ở điểm nào?', 'How does a rhombus differ from a general parallelogram?'),
            back: bi('Hình thoi có hai cặp cạnh đối diện song song và cả bốn cạnh đều dài bằng nhau.', 'A rhombus has two pairs of opposite parallel sides and all four sides equal in length.')
          },
          {
            id: 'r-rotate',
            front: bi('Nếu xoay một hình thoi nằm trên cạnh ngang thay vì đứng bằng đỉnh, nó có còn là hình thoi không?', 'If you turn a rhombus to rest on a flat side instead of a tip, is it still a rhombus?'),
            back: bi('Vẫn là hình thoi! Xoay hình không làm thay đổi độ dài bốn cạnh hay tính song song của các cặp cạnh đối.', 'Yes! Turning a shape never changes its four equal sides or its parallel opposite pairs.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
