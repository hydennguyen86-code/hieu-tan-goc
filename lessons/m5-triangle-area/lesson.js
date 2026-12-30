/* CHỜ ĐỐI CHIẾU SGK
 * m5-triangle-area — Diện tích hình tam giác và hình thang (Toán lớp 5)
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
      '" font-size="' + (o.size || 21) + '" font-weight="' + (o.weight || 700) +
      '" fill="' + (o.fill || '#0f172a') + '">' + s + '</text>';
  }

  /** Square grid background inside (x0, y0) with cols x rows of size `cell`. */
  function gridBg(x0, y0, cols, rows, cell) {
    var out = ['<g class="obj-grid">'];
    for (var c = 0; c <= cols; c++) {
      out.push('<line x1="' + (x0 + c * cell) + '" y1="' + y0 + '" x2="' + (x0 + c * cell) + '" y2="' + (y0 + rows * cell) + '" stroke="#e2e8f0" stroke-width="1.2"/>');
    }
    for (var r = 0; r <= rows; r++) {
      out.push('<line x1="' + x0 + '" y1="' + (y0 + r * cell) + '" x2="' + (x0 + cols * cell) + '" y2="' + (y0 + r * cell) + '" stroke="#e2e8f0" stroke-width="1.2"/>');
    }
    out.push('</g>');
    return out.join('');
  }

  function rightAngleMark(x, y, dx, dy) {
    return '<path d="M ' + x + ' ' + (y + dy) + ' L ' + (x + dx) + ' ' + (y + dy) + ' L ' + (x + dx) + ' ' + y + '" fill="none" stroke="#dc2626" stroke-width="2"/>';
  }

  /* ---- SVG figures ---- */

  /** Triangle on base (x..x+a), apex at x+k, drawn inside its rectangle; the two corners make a second equal triangle. */
  function boxTri(x, yTop, yBase, a, k, fillB) {
    var side = '" fill="' + fillB + '" stroke="#ea580c" stroke-width="2.2" stroke-dasharray="5 3"/>';
    return '<polygon class="obj-tri-copy" points="' + x + ',' + yBase + ' ' + (x + k) + ',' + yTop + ' ' + x + ',' + yTop + side +
      '<polygon class="obj-tri-copy" points="' + (x + a) + ',' + yBase + ' ' + (x + a) + ',' + yTop + ' ' + (x + k) + ',' + yTop + side +
      '<polygon class="obj-tri" points="' + x + ',' + yBase + ' ' + (x + a) + ',' + yBase + ' ' + (x + k) + ',' + yTop + '" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
      '<line x1="' + (x + k) + '" y1="' + yTop + '" x2="' + (x + k) + '" y2="' + yBase + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3"/>' + rightAngleMark(x + k, yBase, 8, -8);
  }

  // Hook: a triangle on a sheet of paper, apex off-centre on the top edge
  var svgHook = svgWrap(190,
    '<rect x="70" y="24" width="260" height="140" fill="#ffffff" stroke="#334155" stroke-width="2.6"/>' +
    '<polygon class="obj-tri" points="70,164 330,164 150,24" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.6"/>'
  );

  // Chain 1: acute + obtuse height (perpendicular to base / extended base) on grid
  var svgChain1 = (function () {
    var cell = 22, x0 = 24, y0 = 18;
    var g = gridBg(x0, y0, 16, 5, cell);
    // Acute triangle: (1,4)-(6,4)-(3,1)
    var t1 = '<polygon class="obj-tri" points="' + (x0 + 1 * cell) + ',' + (y0 + 4 * cell) + ' ' + (x0 + 6 * cell) + ',' + (y0 + 4 * cell) + ' ' + (x0 + 3 * cell) + ',' + (y0 + 1 * cell) + '" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/>';
    var h1 = '<line x1="' + (x0 + 3 * cell) + '" y1="' + (y0 + 1 * cell) + '" x2="' + (x0 + 3 * cell) + '" y2="' + (y0 + 4 * cell) + '" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="4 3"/>' + rightAngleMark(x0 + 3 * cell, y0 + 4 * cell, 8, -8);
    // Obtuse triangle: (9,4)-(13,4)-(15,1) with external height at x=15
    var t2 = '<polygon class="obj-tri" points="' + (x0 + 9 * cell) + ',' + (y0 + 4 * cell) + ' ' + (x0 + 13 * cell) + ',' + (y0 + 4 * cell) + ' ' + (x0 + 15 * cell) + ',' + (y0 + 1 * cell) + '" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.4"/>';
    var ext = '<line x1="' + (x0 + 13 * cell) + '" y1="' + (y0 + 4 * cell) + '" x2="' + (x0 + 15 * cell) + '" y2="' + (y0 + 4 * cell) + '" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>';
    var h2 = '<line x1="' + (x0 + 15 * cell) + '" y1="' + (y0 + 1 * cell) + '" x2="' + (x0 + 15 * cell) + '" y2="' + (y0 + 4 * cell) + '" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="4 3"/>' + rightAngleMark(x0 + 15 * cell, y0 + 4 * cell, -8, -8);
    return svgWrap(198, g + t1 + h1 + t2 + ext + h2 +
      biSvg(200, 162, 'Đường cao luôn vuông góc đáy', 'Height is perpendicular to base', { size: 20, enSize: 17, dy: 22, fill: '#b91c1c' }));
  })();

  // Chain 2: the second triangle, cut along its height, fills the two corners of the rectangle (same grid, same scale)
  var svgChain2 = (function () {
    var cell = 22, x0 = 24, y0 = 18, yT = y0 + cell, yB = y0 + 4 * cell, k;
    var out = gridBg(x0, y0, 16, 5, cell);
    [[0, '#bae6fd', '#0284c7'], [5, '#fed7aa', '#ea580c']].forEach(function (t) {
      k = x0 + t[0] * cell;
      out += '<polygon class="obj-tri" points="' + k + ',' + yB + ' ' + (k + 4 * cell) + ',' + yB + ' ' + (k + cell) + ',' + yT + '" fill="' + t[1] + '" stroke="' + t[2] + '" stroke-width="2.4"/>' +
        '<line x1="' + (k + cell) + '" y1="' + yT + '" x2="' + (k + cell) + '" y2="' + yB + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3"/>';
    });
    out += '<path d="M 228 74 L 252 74 M 244 66 L 252 74 L 244 82" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    return svgWrap(198, out + boxTri(x0 + 11 * cell, yT, yB, 4 * cell, cell, '#fed7aa') +
      biSvg(200, 162, 'Tam giác: S = a × h : 2', 'Triangle: S = a × h ÷ 2', { size: 21, enSize: 18, dy: 22, fill: '#0369a1' }));
  })();

  // Chain 3: a diagonal cuts a trapezium into two triangles of the same height, bases b (bottom) and a (top)
  var svgChain3 = svgWrap(218,
    '<polygon class="obj-tri" points="60,136 340,136 130,40" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.4"/>' +
    '<polygon class="obj-tri" points="130,40 270,40 340,136" fill="#fed7aa" stroke="#ea580c" stroke-width="2.4"/>' +
    '<line x1="130" y1="40" x2="130" y2="136" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="4 3"/>' + rightAngleMark(130, 136, 9, -9) +
    txt(200, 30, 'a', { size: 22, fill: '#c2410c' }) + txt(200, 160, 'b', { size: 22, fill: '#15803d' }) + txt(146, 100, 'h', { size: 22, fill: '#dc2626' }) +
    biSvg(200, 186, 'S = (a + b) × h : 2', 'S = (a + b) × h ÷ 2', { size: 21, enSize: 18, dy: 22, fill: '#334155' })
  );

  // Check 1: obtuse triangle with segments a (left side), b (right side), c (external perpendicular height) — same colour so no hint!
  var svgCheckHeight = svgWrap(196,
    '<polygon class="obj-tri" points="64,148 214,148 310,44" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.6"/>' +
    '<line x1="214" y1="148" x2="310" y2="148" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/>' +
    '<line x1="310" y1="44" x2="310" y2="148" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="5 3"/>' +
    rightAngleMark(310, 148, -10, -10) +
    txt(52, 168, 'A', { size: 20 }) + txt(214, 168, 'B', { size: 20 }) + txt(316, 36, 'C', { size: 20 }) +
    txt(166, 86, 'a', { size: 22, fill: '#0369a1' }) +
    txt(282, 116, 'b', { size: 22, fill: '#0369a1' }) +
    txt(328, 102, 'c', { size: 22, fill: '#0369a1' })
  );

  // Check 2: triangle base 8 cm, height 5 cm, slanted side 6 cm (distractor)
  var svgCheckTri = svgWrap(196,
    '<polygon class="obj-tri" points="70,152 310,152 160,42" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.6"/>' +
    '<line x1="160" y1="42" x2="160" y2="152" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>' +
    rightAngleMark(160, 152, 10, -10) +
    txt(190, 178, '8 cm', { size: 21, fill: '#0f172a' }) +
    txt(196, 104, '5 cm', { size: 21, fill: '#dc2626' }) +
    txt(94, 88, '6 cm', { size: 20, fill: '#475569' })
  );

  // Myth figure: a × h is the whole rectangle
  var svgMyth = svgWrap(200,
    boxTri(36, 40, 140, 190, 60, '#fecaca') +
    biSvg(312, 84, 'a × h: cả khung', 'a × h: whole box', { size: 19, enSize: 16, dy: 22, fill: '#b91c1c' }) +
    biSvg(200, 170, 'Tam giác chỉ bằng một nửa', 'The triangle is only half', { size: 20, enSize: 17, dy: 22, fill: '#0369a1' })
  );

  // Summary figure: 3 clean boxes
  var svgSummary = svgWrap(210,
    '<g class="obj-box">' +
      '<rect x="8" y="20" width="122" height="168" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
      biSvg(69, 62, 'Tam giác', 'Triangle', { size: 20, enSize: 17, dy: 24, fill: '#0369a1' }) +
      biSvg(69, 130, 'a × h : 2', 'a × h ÷ 2', { size: 19, enSize: 17, dy: 22, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="139" y="20" width="122" height="168" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
      biSvg(200, 62, 'Hình thang', 'Trapezium', { size: 20, enSize: 17, dy: 24, fill: '#15803d' }) +
      biSvg(200, 130, '(a+b)×h:2', '(a+b)×h÷2', { size: 18, enSize: 16, dy: 22, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="270" y="20" width="122" height="168" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>' +
      biSvg(331, 62, 'Lưu ý', 'Check', { size: 20, enSize: 17, dy: 24, fill: '#c2410c' }) +
      biSvg(331, 130, 'Cùng đơn vị', 'Same unit', { size: 18, enSize: 16, dy: 22, fill: '#0f172a' }) +
    '</g>'
  );

  // Practice Q2: trapezium a=5 cm, b=9 cm, h=4 cm
  var svgTrap = svgWrap(196,
    '<polygon class="obj-trap" points="64,148 334,148 274,48 124,48" fill="#dcfce7" stroke="#16a34a" stroke-width="2.6"/>' +
    '<line x1="124" y1="48" x2="124" y2="148" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>' +
    rightAngleMark(124, 148, 10, -10) +
    txt(199, 38, '5 cm', { size: 21, fill: '#15803d' }) +
    txt(199, 174, '9 cm', { size: 21, fill: '#15803d' }) +
    txt(158, 104, '4 cm', { size: 21, fill: '#dc2626' })
  );

  // Apply Q1: two pennant flags (base 24 cm, height 35 cm)
  var svgPennant = svgWrap(196,
    '<polygon class="obj-tri" points="48,41 48,135 184,88" fill="#fca5a5" stroke="#dc2626" stroke-width="2.4"/>' +
    '<line x1="48" y1="88" x2="184" y2="88" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 3"/>' +
    rightAngleMark(48, 88, 9, -9) +
    '<polygon class="obj-tri" points="218,41 218,135 354,88" fill="#fde047" stroke="#ca8a04" stroke-width="2.4"/>' +
    biSvg(200, 170, '2 lá cờ: đáy 24 cm, cao 35 cm', '2 flags: base 24 cm, h 35 cm', { size: 19, enSize: 16, dy: 20, fill: '#334155' })
  );

  // Apply Q2: trapezium rice field (18 m, 26 m, h 15 m)
  var svgField = svgWrap(196,
    '<polygon class="obj-trap" points="58,146 342,146 300,48 104,48" fill="#bbf7d0" stroke="#15803d" stroke-width="2.6"/>' +
    '<line x1="104" y1="48" x2="104" y2="146" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>' +
    rightAngleMark(104, 146, 10, -10) +
    txt(205, 38, '18 m', { size: 21, fill: '#15803d' }) +
    txt(200, 174, '26 m', { size: 21, fill: '#15803d' }) +
    txt(140, 104, '15 m', { size: 21, fill: '#dc2626' })
  );

  KL.registerLesson({
    id: 'm5-triangle-area',
    version: 1,
    minutes: 25,
    summary: bi(
      'Tam giác bằng một nửa hình chữ nhật cùng đáy, cùng chiều cao nên S = a × h : 2. Hình thang cắt thành hai tam giác nên S = (a + b) × h : 2.',
      'A triangle is half of the rectangle with the same base and height, so S = a × h ÷ 2. A trapezium cuts into two triangles, so S = (a + b) × h ÷ 2.'
    ),
    terms: [
      { vi: 'đường cao', en: 'height', note: bi('đoạn thẳng kẻ từ đỉnh vuông góc với đáy hoặc đường thẳng chứa đáy', 'segment from a vertex perpendicular to the base or its extension') },
      { vi: 'diện tích tam giác', en: 'triangle area', note: bi('đáy nhân chiều cao cùng đơn vị rồi chia cho 2: S = a × h : 2', 'base times height in the same unit, divided by 2: S = a × h ÷ 2') },
      { vi: 'diện tích hình thang', en: 'trapezium area', note: bi('tổng hai đáy nhân chiều cao cùng đơn vị rồi chia cho 2: S = (a + b) × h : 2', 'sum of both bases times height in the same unit, divided by 2') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Diện tích hình tam giác và hình thang Toán lớp 5', 'Area of triangles and trapeziums Grade 5'),
        url: ytSearch('dien tich hinh tam giac hinh thang toan lop 5')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Cách ghép đôi tính diện tích tam giác và hình thang (tiếng Anh)', 'Area of triangles and trapeziums visual proof (English)'),
        url: ytSearch('area of triangle and trapezium visual grid kids')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Trên tờ giấy hình chữ nhật, bạn Vy tô một tam giác. Đáy là cả cạnh dưới, đỉnh nằm trên cạnh trên và lệch về bên trái.',
          'On a rectangular sheet, Vy colours a triangle. Its base is the whole bottom edge and its tip is on the top edge, left of the middle.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Tờ giấy hình chữ nhật có tam giác tô xanh, đỉnh lệch về bên trái', 'A rectangular sheet with a blue triangle whose tip is left of the middle')
        },
        prompt: bi(
          'Tam giác chiếm bao nhiêu phần tờ giấy?',
          'How much of the sheet does the triangle cover?'
        ),
        options: [
          { text: bi('Ít hơn một nửa', 'Less than half') },
          { text: bi('Đúng một nửa', 'Exactly half') },
          { text: bi('Nhiều hơn một nửa', 'More than half') }
        ],
        answer: 1,
        reveal: bi(
          'Đúng một nửa! Kẻ từ đỉnh thẳng xuống đáy, con được hai hình chữ nhật nhỏ. Tam giác chiếm một nửa mỗi hình.',
          'Exactly half! Draw a line straight down from the tip to get two smaller rectangles. The triangle covers half of each.'
        )
      },

      explore: {
        intro: bi(
          'Con hãy chỉnh chiều cao, dời đỉnh trái phải, bấm Ghép đôi thành hình chữ nhật rồi tìm diện tích từng tam giác.',
          'Adjust the height, shift the apex left or right, press Double up to make a rectangle, and find each triangle’s area.'
        ),
        widget: 'm5-triangle-area/shear',
        tasks: [
          {
            id: 'double-one',
            auto: true,
            text: bi('Chỉnh đúng chiều cao, bấm Ghép đôi và chọn đúng diện tích cho 1 hình tam giác.', 'Set the target height, press Double up, and pick the right area for 1 triangle.')
          },
          {
            id: 'solve-four',
            auto: true,
            text: bi('Hoàn thành đúng cả 4 hình tam giác trên giấy kẻ ô.', 'Solve all 4 grid triangles correctly.')
          },
          {
            id: 'predict-shear',
            auto: true,
            text: bi('Sang mục Đoán trước: dời đỉnh sang phải 3 ô và giữ nguyên chiều cao, đoán diện tích rồi bấm kiểm tra.', 'Open Predict: shift the apex 3 units right at fixed height, guess the area change, then check.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Từ hình chữ nhật đến tam giác, hình thang', 'From rectangles to triangles and trapeziums'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Tam giác nhọn có đường cao bên trong và tam giác tù có đường cao vuông góc ở ngoài', 'Acute triangle with inner height and obtuse triangle with outer perpendicular height'),
                text: bi('Đường cao luôn kẻ từ đỉnh vuông góc với đường thẳng chứa đáy.', 'Height runs from the vertex perpendicular to the base line.')
              },
              {
                svg: svgChain2,
                alt: bi('Hai tam giác bằng nhau; cắt một hình theo đường cao rồi ghép thành hình chữ nhật', 'Two equal triangles; one is cut along its height and they fit into a rectangle'),
                text: bi('Hai tam giác bằng nhau ghép thành hình chữ nhật đáy a, cao h.', 'Two equal triangles fit into a rectangle with base a and height h.')
              },
              {
                svg: svgChain3,
                alt: bi('Hình thang cắt theo đường chéo thành tam giác đáy a và tam giác đáy b, cùng chiều cao h', 'A trapezium cut along a diagonal into triangles with bases a and b and the same height h'),
                text: bi('Cắt hình thang thành hai tam giác đáy a và b, cùng cao h.', 'Cut a trapezium into two triangles: bases a and b, same height h.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c-height',
              type: 'mcq',
              prompt: bi('Nhìn hình tam giác tù dưới đây. Đoạn thẳng nào là đường cao ứng với đáy AB?', 'Look at this obtuse triangle. Which segment is the height for base AB?'),
              figure: {
                svg: svgCheckHeight,
                alt: bi('Tam giác tù ABC có cạnh bên a, b và đoạn c kẻ từ C vuông góc xuống đường kéo dài đáy AB', 'Obtuse triangle ABC with slanted sides a, b and perpendicular outer segment c from C to extended AB')
              },
              options: [
                {
                  text: bi('Đoạn a', 'Segment a'),
                  correct: false,
                  feedback: bi('Đoạn a là cạnh nghiêng, không tạo góc vuông với đáy AB. Con tìm dấu góc vuông trên hình.', 'Segment a is a slanted side, not perpendicular to AB. Look for the right-angle mark.')
                },
                {
                  text: bi('Đoạn b', 'Segment b'),
                  correct: false,
                  feedback: bi('Đoạn b nằm nghiêng sang phải chứ không vuông góc đáy. Con nhìn vị trí dấu góc vuông.', 'Segment b slants to the right instead of meeting the base at a right angle.')
                },
                {
                  text: bi('Đoạn c', 'Segment c'),
                  correct: true,
                  feedback: bi('Đúng rồi! Với tam giác tù, đường cao nằm ngoài nhưng vẫn kẻ từ đỉnh vuông góc với đường thẳng chứa đáy.', 'Correct! In an obtuse triangle, the height lies outside yet stays perpendicular to the extended base.')
                }
              ],
              explain: bi('Đường cao luôn kẻ từ đỉnh vuông góc với đường thẳng chứa đáy; ở tam giác tù đó là đoạn c.', 'Height always meets the base line at a right angle; here that is segment c.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c-tri-area',
              type: 'mcq',
              prompt: bi('Tam giác đáy 8 cm, cao 5 cm, cạnh bên 6 cm. Diện tích là bao nhiêu?', 'A triangle has base 8 cm, height 5 cm, and slanted side 6 cm. What is its area?'),
              figure: {
                svg: svgCheckTri,
                alt: bi('Tam giác đáy 8 cm, đường cao vuông góc 5 cm và cạnh bên 6 cm', 'Triangle with base 8 cm, perpendicular height 5 cm, and side 6 cm')
              },
              options: [
                {
                  text: bi('40 cm²', '40 cm²'),
                  correct: false,
                  feedback: bi('40 cm² là diện tích hình chữ nhật cùng đáy, cùng chiều cao. Tam giác chiếm bao nhiêu phần hình đó?', '40 cm² is the rectangle with the same base and height. How much of it is the triangle?')
                },
                {
                  text: bi('20 cm²', '20 cm²'),
                  correct: true,
                  feedback: bi('Đúng rồi! Chỉ dùng đáy 8 cm và chiều cao vuông góc 5 cm, rồi chia đôi được 20 cm².', 'Correct! Use base 8 cm and perpendicular height 5 cm, then halve to get 20 cm².')
                },
                {
                  text: bi('24 cm²', '24 cm²'),
                  correct: false,
                  feedback: bi('Con vừa dùng cạnh bên 6 cm thay cho chiều cao vuông góc. Hãy xem lại đoạn có dấu góc vuông.', 'You used the slanted 6 cm side instead of the perpendicular height. Check the right-angle segment.')
                }
              ],
              explain: bi('Dùng đáy 8 cm và chiều cao vuông góc 5 cm (bỏ cạnh bên 6 cm): S = 8 × 5 : 2 = 20 cm².', 'Use base 8 cm and perpendicular height 5 cm (not slanted side 6 cm): S = 8 × 5 ÷ 2 = 20 cm².')
            }
          },
          {
            type: 'figure',
            svg: svgMyth,
            alt: bi('Tam giác nằm trong hình chữ nhật cùng đáy, cùng chiều cao; hai góc còn lại tô đỏ nhạt', 'A triangle inside the rectangle with the same base and height; the other two corners are pale red'),
            caption: bi(
              'Đáy nhân chiều cao là diện tích cả hình chữ nhật. Nhớ chia cho 2!',
              'Base times height gives the whole rectangle. Remember to divide by 2!'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            title: bi('Đừng quên chia 2 và đừng lấy cạnh bên làm chiều cao', 'Never skip dividing by 2 or use a slanted side as height'),
            text: bi(
              'Tam giác bằng nửa hình chữ nhật cùng đáy, cùng chiều cao nên phải chia 2. Chiều cao vuông góc với đáy và cùng đơn vị đo.',
              'A triangle is half of the rectangle with the same base and height, so divide by 2. Use the perpendicular height, in the same unit.'
            )
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChain1, alt: bi('Đường cao vuông góc với đường thẳng chứa đáy', 'Height perpendicular to the base line'), text: bi('Đường cao luôn vuông góc với đáy.', 'Height is perpendicular to base.') },
          { svg: svgChain2, alt: bi('Hai tam giác ghép thành hình chữ nhật', 'Two triangles fit into a rectangle'), text: bi('Tam giác: S = a×h:2.', 'Triangle: S = a×h÷2.') },
          { svg: svgChain3, alt: bi('Hình thang cắt thành hai tam giác', 'A trapezium cut into two triangles'), text: bi('Hình thang: S = (a+b)×h:2.', 'Trapezium: S = (a+b)×h÷2.') },
          { svg: svgMyth, alt: bi('Tam giác chỉ bằng một nửa hình chữ nhật', 'The triangle is only half of the rectangle'), text: bi('Đừng quên chia cho 2.', 'Do not forget to divide by 2.') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Ba thẻ tóm tắt: tam giác a × h : 2, hình thang (a + b) × h : 2, luôn cùng đơn vị', 'Three summary cards: triangle, trapezium, same unit')
        },
        links: [
          {
            lesson: 'm5-area-units',
            note: bi('Ôn lại cách đổi đơn vị đo diện tích cm², dm², m².', 'Review converting area units cm², dm², and m².')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-tri-units',
            type: 'mcq',
            kind: 'compute',
            prompt: bi('Một hình tam giác có đáy 1,2 dm và chiều cao 6 cm. Diện tích hình tam giác là bao nhiêu cm²?', 'A triangle has base 1.2 dm and height 6 cm. What is its area in cm²?'),
            options: [
              {
                text: bi('3,6 cm²', '3.6 cm²'),
                correct: false,
                feedback: bi('Con vừa nhân thẳng 1,2 dm với 6 cm mà chưa đổi về cùng đơn vị đo.', 'You multiplied 1.2 dm and 6 cm directly without converting to the same unit first.')
              },
              {
                text: bi('72 cm²', '72 cm²'),
                correct: false,
                feedback: bi('Con đổi đơn vị đúng rồi. Nhưng đây là diện tích cả hình chữ nhật cùng đáy, cùng chiều cao.', 'Your units are right. But this is the whole rectangle with the same base and height.')
              },
              {
                text: bi('36 cm²', '36 cm²'),
                correct: true,
                feedback: bi('Đúng rồi! Đổi 1,2 dm = 12 cm, rồi lấy 12 × 6 : 2 = 36 cm².', 'Correct! Convert 1.2 dm to 12 cm, then 12 × 6 ÷ 2 = 36 cm².')
              }
            ],
            explain: bi('Đổi 1,2 dm = 12 cm cho cùng đơn vị với 6 cm, rồi tính S = 12 × 6 : 2 = 36 cm².', 'Convert 1.2 dm = 12 cm to match 6 cm, then S = 12 × 6 ÷ 2 = 36 cm².')
          },
          {
            id: 'p-trap-area',
            type: 'mcq',
            kind: 'compute',
            prompt: bi('Hình thang có đáy bé 5 cm, đáy lớn 9 cm và chiều cao 4 cm. Diện tích hình thang là bao nhiêu?', 'A trapezium has bases 5 cm and 9 cm and height 4 cm. What is its area?'),
            figure: {
              svg: svgTrap,
              alt: bi('Hình thang đáy bé 5 cm, đáy lớn 9 cm, chiều cao vuông góc 4 cm', 'Trapezium with top base 5 cm, bottom base 9 cm, perpendicular height 4 cm')
            },
            options: [
              {
                text: bi('28 cm²', '28 cm²'),
                correct: true,
                feedback: bi('Đúng rồi! Tổng hai đáy là 14 cm, nhân chiều cao 4 cm rồi chia 2 được 28 cm².', 'Correct! Sum of bases is 14 cm; times height 4 cm, halved, gives 28 cm².')
              },
              {
                text: bi('56 cm²', '56 cm²'),
                correct: false,
                feedback: bi('Con mới lấy tổng hai đáy nhân chiều cao. Con xem lại còn thiếu bước nào.', 'You multiplied the sum of the bases by the height. Check which step is missing.')
              },
              {
                text: bi('18 cm²', '18 cm²'),
                correct: false,
                feedback: bi('Con mới dùng mỗi đáy lớn 9 cm mà bỏ quên đáy bé 5 cm ở phía trên hình thang.', 'You used only the 9 cm bottom base and left out the 5 cm top base.')
              }
            ],
            explain: bi('Diện tích hình thang là (5 + 9) × 4 : 2 = 14 × 4 : 2 = 28 cm².', 'Trapezium area is (5 + 9) × 4 ÷ 2 = 14 × 4 ÷ 2 = 28 cm².')
          },
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi('Bình tính diện tích hình thang (đáy bé 4 cm, đáy lớn 8 cm, cao 5 cm) bằng cách lấy 8 × 5 : 2 = 20 cm². Bình nhầm ở đâu?', 'Binh finds a trapezium’s area (bases 4 cm, 8 cm, height 5 cm) by doing 8 × 5 ÷ 2 = 20 cm². What is Binh’s mistake?'),
            options: [
              {
                text: bi('Bình tính 40 : 2 sai', 'Binh got 40 ÷ 2 wrong'),
                correct: false,
                feedback: bi('Phép chia 40 : 2 = 20 là đúng. Con xem Bình đã dùng những số đo nào.', '40 ÷ 2 = 20 is right. Check which measurements Binh used.')
              },
              {
                text: bi('Bình bỏ sót đáy bé 4 cm', 'Binh left out the 4 cm base'),
                correct: true,
                feedback: bi('Chính xác! Hình thang có hai đáy nên phải cộng cả đáy bé 4 cm và đáy lớn 8 cm trước khi nhân chiều cao.', 'Spot on! A trapezium has two bases, so add both 4 cm and 8 cm before multiplying by height.')
              },
              {
                text: bi('Bình không cần chia cho 2', 'Binh should not divide by 2'),
                correct: false,
                feedback: bi('Hình thang vẫn phải chia 2. Con so các số đo trong đề với phép tính của Bình.', 'A trapezium still needs ÷ 2. Compare the measurements given with the ones Binh used.')
              }
            ],
            explain: bi('Hình thang cần tính tổng hai đáy (4 + 8) rồi nhân chiều cao 5 và chia 2, được 30 cm² chứ không phải 20 cm².', 'A trapezium uses the sum of both bases (4 + 8), times height 5, divided by 2, giving 30 cm².')
          },
          {
            id: 'p-whatif-base',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi('Một tam giác có đáy tăng gấp đôi, còn chiều cao giảm đi một nửa. Diện tích thay đổi thế nào?', 'A triangle’s base doubles while its height is halved. What happens to its area?'),
            options: [
              {
                text: bi('Tăng gấp đôi', 'It doubles'),
                correct: false,
                feedback: bi('Con mới xét đáy. Chiều cao cũng thay đổi nữa.', 'You only looked at the base. The height changes too.')
              },
              {
                text: bi('Giảm một nửa', 'It halves'),
                correct: false,
                feedback: bi('Con mới xét chiều cao. Đáy cũng thay đổi nữa.', 'You only looked at the height. The base changes too.')
              },
              {
                text: bi('Không đổi', 'It stays the same'),
                correct: true,
                feedback: bi('Đúng rồi! Đáy nhân 2, chiều cao chia 2, nên tích a × h giữ nguyên.', 'Correct! The base is times 2 and the height is divided by 2, so a × h is unchanged.')
              }
            ],
            explain: bi('Thử đáy 6 cm, cao 4 cm: 6 × 4 : 2 = 12 cm². Đổi thành đáy 12 cm, cao 2 cm: 12 × 2 : 2 = 12 cm².', 'Try base 6 cm, height 4 cm: 6 × 4 ÷ 2 = 12 cm². Now base 12 cm, height 2 cm: 12 × 2 ÷ 2 = 12 cm².')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con áp dụng diện tích tam giác và hình thang vào hai việc thực tế: cắt lá cờ và đo thửa ruộng.',
          'Now apply triangle and trapezium areas to two real situations: pennant flags and a rice field.'
        ),
        questions: [
          {
            id: 'a-pennant',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Mỗi lá cờ đuôi nheo hình tam giác có đáy 24 cm, chiều cao 35 cm. Cắt 2 lá cờ giống hệt nhau hết bao nhiêu cm² vải?', 'Each triangular pennant flag has base 24 cm and height 35 cm. How many cm² of cloth do 2 identical flags need?'),
            figure: {
              svg: svgPennant,
              alt: bi('Hai lá cờ đuôi nheo hình tam giác giống hệt nhau, đáy 24 cm và chiều cao 35 cm', 'Two identical triangular pennant flags with base 24 cm and height 35 cm')
            },
            options: [
              {
                text: bi('840 cm²', '840 cm²'),
                correct: true,
                feedback: bi('Đúng rồi! Hai lá cờ tam giác bằng nhau ghép thành một hình chữ nhật 24 × 35 = 840 cm².', 'Correct! Two identical triangular flags fit together as 24 × 35 = 840 cm².')
              },
              {
                text: bi('420 cm²', '420 cm²'),
                correct: false,
                feedback: bi('420 cm² mới là diện tích của 1 lá cờ. Đọc kĩ đề xem cần cắt mấy lá cờ nhé.', '420 cm² is the area of just 1 flag. Check how many flags are needed.')
              },
              {
                text: bi('1680 cm²', '1680 cm²'),
                correct: false,
                feedback: bi('Con xem lại diện tích một lá cờ: 24 × 35 là hình gì, lá cờ chiếm mấy phần?', 'Check one flag again: what shape is 24 × 35, and how much of it is the flag?')
              }
            ],
            explain: bi('Mỗi lá cờ có diện tích 24 × 35 : 2 = 420 cm², nên 2 lá cờ cần 420 × 2 = 840 cm² vải.', 'One flag is 24 × 35 ÷ 2 = 420 cm², so 2 flags need 420 × 2 = 840 cm² of cloth.')
          },
          {
            id: 'a-rice-field',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Thửa ruộng hình thang có hai đáy 18 m và 26 m, chiều cao 15 m. Mỗi bao phân bón đủ cho 100 m². Cần mua ít nhất mấy bao?', 'A trapezium field has bases 18 m and 26 m and height 15 m. One bag of fertiliser covers 100 m². What is the fewest bags needed?'),
            figure: {
              svg: svgField,
              alt: bi('Thửa ruộng hình thang có đáy bé 18 m, đáy lớn 26 m và chiều cao 15 m', 'A trapezium field with bases 18 m and 26 m and height 15 m')
            },
            options: [
              {
                text: bi('3 bao', '3 bags'),
                correct: false,
                feedback: bi('Con tính xem 3 bao đủ cho bao nhiêu mét vuông, rồi so với cả thửa ruộng.', 'Work out how many square metres 3 bags cover, then compare with the whole field.')
              },
              {
                text: bi('4 bao', '4 bags'),
                correct: true,
                feedback: bi('Đúng rồi! Ruộng rộng 330 m². Ba bao chỉ đủ 300 m² nên cần 4 bao.', 'Correct! The field is 330 m². Three bags cover only 300 m², so 4 are needed.')
              },
              {
                text: bi('7 bao', '7 bags'),
                correct: false,
                feedback: bi('Con xem lại diện tích thửa ruộng. Công thức hình thang còn một bước nữa.', 'Check the area of the field again. The trapezium rule has one more step.')
              }
            ],
            explain: bi('Diện tích: (18 + 26) × 15 : 2 = 330 m². 330 : 100 = 3,3 nên phải mua 4 bao.', 'Area: (18 + 26) × 15 ÷ 2 = 330 m². 330 ÷ 100 = 3.3, so 4 bags are needed.')
          }
        ],
        mission: bi(
          'Con cắt hai tam giác giấy giống hệt nhau. Cắt đôi một hình theo đường cao rồi ghép với hình kia thành hình chữ nhật. Đo đáy, chiều cao và tính diện tích một tam giác.',
          'Cut out two identical paper triangles. Cut one along its height and fit the pieces around the other to make a rectangle. Measure the base and height, then find the area of one triangle.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-height',
            front: bi('Đường cao của hình tam giác được vẽ như thế nào?', 'How is the height of a triangle drawn?'),
            back: bi('Kẻ từ đỉnh vuông góc với cạnh đáy hoặc đường thẳng kéo dài của cạnh đáy (ở tam giác tù).', 'From the vertex perpendicular to the base or the extended base line (in an obtuse triangle).')
          },
          {
            id: 'r-tri-rule',
            front: bi('Vì sao diện tích hình tam giác lại phải chia cho 2?', 'Why do we divide by 2 when finding a triangle’s area?'),
            back: bi('Vì hai tam giác bằng nhau ghép thành một hình chữ nhật diện tích a × h, nên một tam giác là a × h : 2.', 'Because two equal triangles fit into a rectangle of area a × h, so one triangle is a × h ÷ 2.')
          },
          {
            id: 'r-trap-rule',
            front: bi('Muốn tính diện tích hình thang ta làm thế nào?', 'How do you find the area of a trapezium?'),
            back: bi('Lấy tổng độ dài hai đáy nhân với chiều cao (cùng đơn vị) rồi chia cho 2: S = (a + b) × h : 2.', 'Add both parallel bases, multiply by the height (same unit), and divide by 2: S = (a + b) × h ÷ 2.')
          },
          {
            id: 'r-shear',
            front: bi('Hai tam giác có cùng đáy và cùng chiều cao nhưng nghiêng khác nhau thì diện tích ra sao?', 'Two triangles share the same base and height but lean differently. How do their areas compare?'),
            back: bi('Diện tích hai hình bằng nhau vì đều bằng đáy × chiều cao : 2.', 'Their areas are equal because both equal base × height ÷ 2.')
          },
          {
            id: 'r-units',
            front: bi('Trước khi tính diện tích khi đáy đo bằng dm còn chiều cao đo bằng cm, cần làm gì?', 'What must you do first if the base is in dm and the height is in cm?'),
            back: bi('Đổi cả đáy và chiều cao về cùng một đơn vị đo rồi mới tính.', 'Convert both base and height to the same unit before calculating.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
