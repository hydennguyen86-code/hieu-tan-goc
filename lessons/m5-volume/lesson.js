/* CHỜ ĐỐI CHIẾU SGK
 * m5-volume — Thể tích: đếm khối lập phương 1 cm³ (Toán lớp 5)
 * Nguồn tham khảo ý tưởng: Chương trình GDPT 2018 môn Toán lớp 5 (Bộ GD&ĐT);
 * hình vẽ khối lập phương oblique, sơ đồ lớp và câu hỏi biên soạn mới 100%, không sao chép nguồn ngoài.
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
    var dy = o.dy || (sz + 3);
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

  /** Shared oblique cuboid face generator: draws exactly a*b + a*c + b*c exposed faces. */
  function cuboidFaces(a, b, c, x0, y0, u, cols) {
    var dx = u * 0.52;
    var dy = u * 0.36;
    var out = ['<g class="obj-cuboid" data-a="' + a + '" data-b="' + b + '" data-c="' + c + '">'];
    var ix, iy, iz, x, y, pts;
    for (iy = b - 1; iy >= 0; iy--) {
      for (ix = 0; ix < a; ix++) {
        x = +(x0 + ix * u + iy * dx).toFixed(1);
        y = +(y0 - c * u - iy * dy).toFixed(1);
        pts = x + ',' + y + ' ' + +(x + u).toFixed(1) + ',' + y + ' ' + +(x + u + dx).toFixed(1) + ',' + +(y - dy).toFixed(1) + ' ' + +(x + dx).toFixed(1) + ',' + +(y - dy).toFixed(1);
        out.push('<polygon class="face-top" points="' + pts + '" fill="' + cols.top + '" stroke="' + cols.stroke + '" stroke-width="1.6"/>');
      }
    }
    for (iz = 0; iz < c; iz++) {
      for (ix = 0; ix < a; ix++) {
        x = +(x0 + ix * u).toFixed(1);
        y = +(y0 - iz * u).toFixed(1);
        pts = x + ',' + y + ' ' + +(x + u).toFixed(1) + ',' + y + ' ' + +(x + u).toFixed(1) + ',' + +(y - u).toFixed(1) + ' ' + x + ',' + +(y - u).toFixed(1);
        out.push('<polygon class="face-front" points="' + pts + '" fill="' + cols.front + '" stroke="' + cols.stroke + '" stroke-width="1.6"/>');
      }
    }
    for (iz = 0; iz < c; iz++) {
      for (iy = b - 1; iy >= 0; iy--) {
        x = +(x0 + a * u + iy * dx).toFixed(1);
        y = +(y0 - iz * u - iy * dy).toFixed(1);
        pts = x + ',' + y + ' ' + +(x + dx).toFixed(1) + ',' + +(y - dy).toFixed(1) + ' ' + +(x + dx).toFixed(1) + ',' + +(y - u - dy).toFixed(1) + ' ' + x + ',' + +(y - u).toFixed(1);
        out.push('<polygon class="face-right" points="' + pts + '" fill="' + cols.right + '" stroke="' + cols.stroke + '" stroke-width="1.6"/>');
      }
    }
    out.push('</g>');
    return out.join('');
  }

  /** Draw a single cube at (ix, iy, iz) in painter's order for composite shapes. */
  function singleCube(ix, iy, iz, x0, y0, u, cols) {
    var dx = u * 0.52;
    var dy = u * 0.36;
    var x = +(x0 + ix * u + iy * dx).toFixed(1);
    var y = +(y0 - iz * u - iy * dy).toFixed(1);
    var pTop = x + ',' + +(y - u).toFixed(1) + ' ' + +(x + u).toFixed(1) + ',' + +(y - u).toFixed(1) + ' ' + +(x + u + dx).toFixed(1) + ',' + +(y - u - dy).toFixed(1) + ' ' + +(x + dx).toFixed(1) + ',' + +(y - u - dy).toFixed(1);
    var pFront = x + ',' + y + ' ' + +(x + u).toFixed(1) + ',' + y + ' ' + +(x + u).toFixed(1) + ',' + +(y - u).toFixed(1) + ' ' + x + ',' + +(y - u).toFixed(1);
    var pRight = +(x + u).toFixed(1) + ',' + y + ' ' + +(x + u + dx).toFixed(1) + ',' + +(y - dy).toFixed(1) + ' ' + +(x + u + dx).toFixed(1) + ',' + +(y - u - dy).toFixed(1) + ' ' + +(x + u).toFixed(1) + ',' + +(y - u).toFixed(1);
    return '<g class="obj-cube">' +
      '<polygon points="' + pTop + '" fill="' + cols.top + '" stroke="' + cols.stroke + '" stroke-width="1.5"/>' +
      '<polygon points="' + pFront + '" fill="' + cols.front + '" stroke="' + cols.stroke + '" stroke-width="1.5"/>' +
      '<polygon points="' + pRight + '" fill="' + cols.right + '" stroke="' + cols.stroke + '" stroke-width="1.5"/>' +
      '</g>';
  }

  var BLUE = { top: '#bae6fd', front: '#38bdf8', right: '#0284c7', stroke: '#0c4a6e' };
  var GREEN = { top: '#bbf7d0', front: '#4ade80', right: '#16a34a', stroke: '#14532d' };
  var AMBER = { top: '#fde68a', front: '#fbbf24', right: '#d97706', stroke: '#78350f' };
  var PURPLE = { top: '#ddd6fe', front: '#a78bfa', right: '#7c3aed', stroke: '#4c1d95' };

  /* ---- SVG figures ---- */

  // Hook: 2 x 2 x 2 cube (8 cubes, 1 hidden at back-bottom-left)
  var svgHook = svgWrap(210,
    cuboidFaces(2, 2, 2, 146, 152, 42, BLUE) +
    neutralText(188, 182, '2 cm', { size: 22, weight: 800, fill: '#0369a1' }) +
    neutralText(298, 148, '2 cm', { size: 22, weight: 800, fill: '#0369a1' }) +
    neutralText(106, 114, '2 cm', { size: 22, weight: 800, fill: '#0369a1' })
  );

  // Chain 1: 1 unit cube (1 cm³)
  var svgChain1 = svgWrap(185,
    cuboidFaces(1, 1, 1, 162, 134, 52, AMBER) +
    neutralText(188, 166, '1 cm', { size: 22, weight: 800, fill: '#92400e' }) +
    neutralText(276, 130, '1 cm', { size: 22, weight: 800, fill: '#92400e' }) +
    neutralText(122, 112, '1 cm', { size: 22, weight: 800, fill: '#92400e' })
  );

  // Chain 2: 1 layer of 4 x 3 = 12 cubes
  var svgChain2 = svgWrap(190,
    cuboidFaces(4, 3, 1, 98, 148, 34, GREEN) +
    neutralText(166, 178, '4 cm', { size: 22, weight: 800, fill: '#15803d' }) +
    neutralText(312, 136, '3 cm', { size: 22, weight: 800, fill: '#15803d' })
  );

  // Chain 3: 2 layers of 4 x 3 x 2 = 24 cubes
  var svgChain3 = svgWrap(200,
    cuboidFaces(4, 3, 2, 98, 162, 34, BLUE) +
    neutralText(166, 190, '4 cm', { size: 22, weight: 800, fill: '#0369a1' }) +
    neutralText(312, 148, '3 cm', { size: 22, weight: 800, fill: '#0369a1' }) +
    neutralText(58, 132, '2 cm', { size: 22, weight: 800, fill: '#0369a1' })
  );

  // Check 1: cuboid 5 x 2 x 2 (20 cm³)
  var svgCheckCuboid = svgWrap(195,
    cuboidFaces(5, 2, 2, 82, 152, 34, AMBER) +
    neutralText(167, 182, '5 cm', { size: 22, weight: 800, fill: '#b45309' }) +
    neutralText(326, 146, '2 cm', { size: 22, weight: 800, fill: '#b45309' }) +
    neutralText(44, 122, '2 cm', { size: 22, weight: 800, fill: '#b45309' })
  );

  // Why figure: 1 dm³ = 10 x 10 x 10 = 1 000 cm³ = 1 lít
  var svgDm3 = svgWrap(215,
    '<g class="obj-dm3">' +
      '<polygon points="48,74 148,74 190,44 90,44" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5"/>' +
      '<polygon points="48,174 148,174 148,74 48,74" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>' +
      '<polygon points="148,174 190,144 190,44 148,74" fill="#0284c7" stroke="#0369a1" stroke-width="2.5"/>' +
      '<rect x="48" y="164" width="10" height="10" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/>' +
    '</g>' +
    neutralText(98, 202, '1 dm = 10 cm', { size: 21, weight: 800, fill: '#0369a1' }) +
    neutralText(296, 84, '1 dm³', { size: 24, weight: 800, fill: '#0f172a' }) +
    neutralText(296, 118, '= 1 000 cm³', { size: 22, weight: 800, fill: '#0369a1' }) +
    biSvg(296, 154, '= 1 lít nước', '= 1 litre water', { size: 21, enSize: 18, dy: 23, fill: '#15803d' })
  );

  // Summary figure: 3 boxes
  var svgSummary = svgWrap(210,
    '<g class="obj-box">' +
      '<rect x="8" y="22" width="122" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
      biSvg(73, 56, 'Đơn vị', 'Unit', { size: 21, enSize: 18, dy: 24, fill: '#b45309' }) +
      neutralText(73, 136, '1 cm³', { size: 22, weight: 800, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="139" y="22" width="122" height="162" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
      biSvg(200, 56, 'Hình hộp', 'Cuboid', { size: 21, enSize: 18, dy: 24, fill: '#0369a1' }) +
      neutralText(200, 136, 'a × b × c', { size: 22, weight: 800, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="270" y="22" width="122" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
      biSvg(331, 56, 'Đổi đơn vị', 'Convert', { size: 20, enSize: 18, dy: 24, fill: '#15803d' }) +
      neutralText(331, 136, '1 000 cm³', { size: 20, weight: 800, fill: '#0f172a' }) +
    '</g>'
  );

  // Practice Q1: only the bottom layer 5 x 3 is shown; the height is the question
  var svgBase = svgWrap(180,
    cuboidFaces(5, 3, 1, 84, 124, 34, GREEN) +
    neutralText(169, 156, '5 cm', { size: 24, weight: 800, fill: '#15803d' }) +
    neutralText(330, 116, '3 cm', { size: 24, weight: 800, fill: '#15803d' })
  );

  // Practice Q2: 2-layer composite shape (8 bottom + 3 top = 11 cm³) + top-down layer count map
  function buildCompositeSvg() {
    var parts = [];
    var cubes = [
      [0, 1, 0], [1, 1, 0], [2, 1, 0], [3, 1, 0],
      [0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0],
      [0, 1, 1], [1, 1, 1], [2, 1, 1]
    ];
    for (var i = 0; i < cubes.length; i++) {
      var c = cubes[i];
      parts.push(singleCube(c[0], c[1], c[2], 24, 166, 32, c[2] === 1 ? AMBER : BLUE));
    }
    var gx = 236, gy = 78, cell = 36;
    var map = [[2, 2, 2, 1], [1, 1, 1, 1]];
    parts.push(biSvg(308, 32, 'Số tầng mỗi ô', 'Cubes per stack', { size: 21, enSize: 18, dy: 22, fill: '#334155' }));
    for (var r = 0; r < 2; r++) {
      for (var col = 0; col < 4; col++) {
        var rx = gx + col * cell;
        var ry = gy + r * cell;
        var hVal = map[r][col];
        parts.push('<rect x="' + rx + '" y="' + ry + '" width="' + cell + '" height="' + cell + '" fill="' + (hVal === 2 ? '#fef3c7' : '#e0f2fe') + '" stroke="#334155" stroke-width="2"/>');
        parts.push(neutralText(rx + cell / 2, ry + 26, String(hVal), { size: 22, weight: 800, fill: '#0f172a' }));
      }
    }
    return svgWrap(195, parts.join(''));
  }
  var svgComposite = buildCompositeSvg();

  // Practice Q4: 4 x 3 x 2 cuboid (adding 1 more layer -> 3 layers)
  var svgAddLayer = svgWrap(200,
    cuboidFaces(4, 3, 2, 98, 162, 34, PURPLE) +
    neutralText(166, 190, '4 cm', { size: 22, weight: 800, fill: '#5b21b6' }) +
    neutralText(312, 148, '3 cm', { size: 22, weight: 800, fill: '#5b21b6' }) +
    neutralText(58, 132, '2 cm', { size: 22, weight: 800, fill: '#5b21b6' })
  );

  // Apply Q1: fish tank 5 dm x 3 dm x 4 dm (24 px per dm of height), water 3 dm deep
  var svgFishTank = svgWrap(216,
    '<g class="obj-tank">' +
      '<polygon points="94,100 244,100 290,70 140,70" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>' +
      '<polygon points="94,172 244,172 244,100 94,100" fill="#38bdf8" fill-opacity="0.55" stroke="#0284c7" stroke-width="2"/>' +
      '<polygon points="244,172 290,142 290,70 244,100" fill="#0ea5e9" fill-opacity="0.55" stroke="#0284c7" stroke-width="2"/>' +
      '<path d="M94,172 V76 H244 V172 Z M94,76 L140,46 H290 L244,76 M290,46 V142 L244,172" fill="none" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>' +
    '</g>' +
    biSvg(169, 132, 'nước 3 dm', 'water 3 dm', { size: 22, enSize: 18, dy: 24, weight: 800, fill: '#0c4a6e', enFill: '#0c4a6e' }) +
    neutralText(169, 202, '5 dm', { size: 24, weight: 800, fill: '#334155' }) +
    neutralText(326, 172, '3 dm', { size: 24, weight: 800, fill: '#334155' }) +
    neutralText(56, 132, '4 dm', { size: 24, weight: 800, fill: '#334155' })
  );

  // Apply Q2: carton box 6 dm x 4 dm x 2 dm
  var svgCarton = svgWrap(200,
    '<g class="obj-carton">' +
      '<polygon points="72,102 252,102 308,64 128,64" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
      '<polygon points="72,162 252,162 252,102 72,102" fill="#fcd34d" stroke="#92400e" stroke-width="2.5"/>' +
      '<polygon points="252,162 308,124 308,64 252,102" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>' +
    '</g>' +
    neutralText(162, 190, '6 dm', { size: 22, weight: 800, fill: '#92400e' }) +
    neutralText(346, 150, '4 dm', { size: 22, weight: 800, fill: '#92400e' }) +
    neutralText(38, 138, '2 dm', { size: 22, weight: 800, fill: '#92400e' })
  );

  KL.registerLesson({
    id: 'm5-volume',
    version: 1,
    minutes: 25,
    summary: bi(
      'Xếp các khối lập phương 1 cm³ theo từng lớp để tìm thể tích hình hộp chữ nhật và đổi 1 dm³ = 1 000 cm³ = 1 lít.',
      'Pack 1 cm³ unit cubes layer by layer to find cuboid volume and link 1 dm³ = 1 000 cm³ = 1 litre.'
    ),
    terms: [
      { vi: 'thể tích (V)', en: 'volume (V)', note: bi('khoảng không gian bên trong hoặc phần không gian vật chiếm', 'the 3D space an object takes up or holds') },
      { vi: 'xăng-ti-mét khối (cm³)', en: 'cubic centimetre (cm³)', note: bi('thể tích của một khối lập phương cạnh 1 cm', 'the volume of a 1 cm cube') },
      { vi: 'đề-xi-mét khối (dm³)', en: 'cubic decimetre (dm³)', note: bi('thể tích khối lập phương cạnh 1 dm; 1 dm³ = 1 000 cm³ = 1 lít', 'the volume of a 1 dm cube; 1 dm³ = 1 000 cm³ = 1 litre') },
      { vi: 'hình hộp chữ nhật', en: 'cuboid', note: bi('khối hộp có chiều dài a, chiều rộng b, chiều cao c; V = a × b × c', 'a box with length a, width b, height c; V = a × b × c') },
      { vi: 'hình lập phương', en: 'cube', note: bi('hình hộp chữ nhật có ba kích thước bằng nhau', 'a cuboid whose length, width and height are all equal') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Thể tích hình hộp chữ nhật Toán lớp 5', 'Cuboid volume Grade 5 maths'),
        url: ytSearch('the tich hinh hop chu nhat toan lop 5')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Đếm khối lập phương 1 cm³ tìm thể tích (tiếng Anh)', 'Counting unit cubes for volume (English)'),
        url: ytSearch('counting unit cubes volume grade 5')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Minh xếp các khối lập phương 1 cm³ khít nhau thành một khối lớn cạnh 2 cm như hình.',
          'Minh stacks 1 cm³ unit cubes tightly into a bigger cube with 2 cm edges.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Khối lập phương lớn cạnh 2 cm ghép từ các khối lập phương nhỏ 1 cm³', 'A 2 cm cube built from 1 cm³ unit cubes')
        },
        prompt: bi(
          'Khối lớn trong hình gồm tất cả bao nhiêu khối 1 cm³ (kể cả khối bị khuất phía sau)?',
          'How many 1 cm³ cubes make up the whole block, including hidden ones at the back?'
        ),
        options: [
          { text: bi('7 khối', '7 cubes') },
          { text: bi('8 khối', '8 cubes') },
          { text: bi('6 khối', '6 cubes') }
        ],
        answer: 1,
        reveal: bi(
          'Lớp dưới có 2 × 2 = 4 khối (1 khối bị khuất ở góc sau), lớp trên có thêm 4 khối nữa. Tất cả có 4 × 2 = 8 khối 1 cm³.',
          'The bottom layer holds 2 × 2 = 4 cubes (one hidden at the back corner) and the top layer holds 4 more: 4 × 2 = 8 cubes in all.'
        )
      },

      explore: {
        intro: bi(
          'Con hãy chọn số khối mỗi hàng, số hàng mỗi lớp và số lớp rồi bấm Xếp để lấp đầy từng chiếc hộp.',
          'Choose cubes per row, rows per layer, and layers, then press Pack to fill each box.'
        ),
        widget: 'm5-volume/pack',
        tasks: [
          {
            id: 'pack-one',
            auto: true,
            text: bi('Xếp vừa khít một chiếc hộp rồi chọn đúng thể tích của nó.', 'Pack one box to an exact fit and choose its volume.')
          },
          {
            id: 'pack-three',
            auto: true,
            text: bi('Xếp vừa khít và chọn đúng thể tích của 3 chiếc hộp khác nhau.', 'Pack and find the right volume for 3 different boxes.')
          },
          {
            id: 'predict-cube',
            auto: true,
            text: bi('Sang mục Đoán trước: cạnh hình lập phương tăng từ 2 cm lên 4 cm thì cần gấp mấy lần số khối nhỏ? Đoán trước rồi bấm Xếp kiểm tra.', 'Open Predict: if a cube edge grows from 2 cm to 4 cm, how many times as many small cubes fit inside? Guess first, then pack to check.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Đếm khối theo từng lớp', 'Count cubes layer by layer'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Một khối lập phương nhỏ cạnh 1 cm có thể tích 1 cm³', 'One small 1 cm cube with a volume of 1 cm³'),
                text: bi('Một khối lập phương cạnh 1 cm có thể tích là 1 cm³.', 'One cube with 1 cm edges has a volume of 1 cm³.')
              },
              {
                svg: svgChain2,
                alt: bi('Một lớp gồm 3 hàng, mỗi hàng 4 khối 1 cm³', 'One layer of 3 rows with 4 cubes per row'),
                text: bi('Một lớp gồm 3 hàng, mỗi hàng 4 khối: 12 khối.', 'One layer has 3 rows of 4 cubes: 12 cubes.')
              },
              {
                svg: svgChain3,
                alt: bi('Hai lớp xếp chồng lên nhau tạo thành khối hộp 4 × 3 × 2', 'Two stacked layers making a 4 × 3 × 2 cuboid'),
                text: bi('Chồng 2 lớp như vậy lên nhau: 12 × 2 = 24 cm³.', 'Stack 2 layers like that: 12 × 2 = 24 cm³.')
              }
            ]
          },
          {
            type: 'text',
            text: bi(
              'Thể tích là khoảng không gian vật chiếm. Hình hộp chữ nhật: V = a × b × c.',
              'Volume is the space an object takes up. Cuboid volume: V = a × b × c.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c-cuboid-1',
              type: 'mcq',
              prompt: bi('Hình hộp chữ nhật dài 5 cm, rộng 2 cm, cao 2 cm có thể tích bao nhiêu?', 'What is the volume of a cuboid 5 cm long, 2 cm wide, and 2 cm high?'),
              figure: {
                svg: svgCheckCuboid,
                alt: bi('Hình hộp chữ nhật dài 5 cm, rộng 2 cm, cao 2 cm', 'Cuboid 5 cm by 2 cm by 2 cm')
              },
              options: [
                {
                  text: bi('9 cm³', '9 cm³'),
                  correct: false,
                  feedback: bi('Con đã cộng ba cạnh. Con thử đếm số khối của một lớp trước nhé.', 'You added the three edges. Try counting the cubes in one layer first.')
                },
                {
                  text: bi('10 cm³', '10 cm³'),
                  correct: false,
                  feedback: bi('5 × 2 = 10 mới là một lớp. Con xem lại hộp cao mấy lớp.', '5 × 2 = 10 is only one layer. Check how many layers high it is.')
                },
                {
                  text: bi('20 cm³', '20 cm³'),
                  correct: true,
                  feedback: bi('Đúng rồi! Mỗi lớp 5 × 2 = 10 khối, có 2 lớp nên 10 × 2 = 20 cm³.', 'Correct! Each layer has 5 × 2 = 10 cubes, and 2 layers give 20 cm³.')
                }
              ],
              explain: bi('Thể tích hình hộp chữ nhật: 5 × 2 × 2 = 20 cm³.', 'Cuboid volume: 5 × 2 × 2 = 20 cm³.')
            }
          },
          {
            type: 'figure',
            svg: svgDm3,
            alt: bi('Khối lập phương cạnh 1 dm bằng 10 cm chứa 1 000 khối 1 cm³ và bằng 1 lít nước', 'A 1 dm cube (10 cm edge) holds 1 000 unit cubes of 1 cm³ and equals 1 litre of water'),
            caption: bi(
              'Khối lập phương cạnh 1 dm = 10 cm gồm 10 hàng × 10 khối × 10 lớp = 1 000 khối 1 cm³ và chứa vừa đúng 1 lít nước.',
              'A 1 dm = 10 cm cube holds 10 × 10 × 10 = 1 000 cubes of 1 cm³ and fits exactly 1 litre of water.'
            )
          },
          {
            type: 'text',
            text: bi(
              'Mỗi khối 1 dm³ chứa 1 000 khối 1 cm³ và bằng 1 lít.',
              'Each 1 dm³ cube holds 1 000 cm³ and equals 1 litre.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c-unit-cm2-cm3',
              type: 'mcq',
              prompt: bi('Đo khoảng không gian trong hộp bút và mặt giấy dán nắp hộp. Dùng đơn vị nào?', 'You measure the space inside a pencil box and the paper on its lid. Which units fit?'),
              options: [
                {
                  text: bi('Thể tích dùng cm³, diện tích dùng cm²', 'Use cm³ for volume, cm² for area'),
                  correct: true,
                  feedback: bi('Đúng rồi! Khoảng không gian bên trong đo bằng cm³, còn mặt phẳng tờ giấy đo bằng cm².', 'Correct! Space inside uses cm³, while a flat paper surface uses cm².')
                },
                {
                  text: bi('Thể tích dùng cm², diện tích dùng cm³', 'Use cm² for volume, cm³ for area'),
                  correct: false,
                  feedback: bi('Con đang đổi ngược hai đơn vị rồi. Hãy nhớ lại đơn vị nào đo mặt phẳng, đơn vị nào đo không gian.', 'You have swapped the two units. Remember which unit measures flat surfaces and which measures space.')
                },
                {
                  text: bi('Cả hai đều đo bằng đơn vị cm³', 'Use cm³ for both measurements'),
                  correct: false,
                  feedback: bi('Tờ giấy bọc nắp là mặt phẳng chứ không phải khoảng không gian, nên không dùng cm³.', 'The paper covering the lid is a flat surface, not a space, so do not use cm³.')
                }
              ],
              explain: bi('Diện tích mặt phẳng dùng cm², còn thể tích không gian dùng cm³.', 'Flat area uses cm², while 3D volume uses cm³.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            title: bi('Đừng nghĩ 1 dm³ bằng 10 cm³', 'Do not think 1 dm³ equals 10 cm³'),
            text: bi(
              'Khi đổi từ dm sang cm ta nhân 10 cho mỗi cạnh. Có 3 chiều dài, rộng, cao nên 1 dm³ = 10 × 10 × 10 = 1 000 cm³.',
              'Converting dm to cm multiplies each edge by 10. With length, width, and height, 1 dm³ = 10 × 10 × 10 = 1 000 cm³.'
            )
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChain1, alt: bi('Một khối lập phương cạnh 1 cm có thể tích 1 cm³', 'A 1 cm cube has a volume of 1 cm³'), text: bi('Khối cạnh 1 cm là 1 cm³.', 'A 1 cm cube is 1 cm³.') },
          { svg: svgChain2, alt: bi('Một lớp gồm 4 × 3 = 12 khối lập phương 1 cm³', 'One layer of 4 × 3 = 12 unit cubes'), text: bi('Đếm một lớp rồi nhân số lớp.', 'Count one layer, multiply by layers.') },
          { svg: svgChain3, alt: bi('Hình hộp chữ nhật 4 × 3 × 2 gồm 24 khối 1 cm³', 'A 4 × 3 × 2 cuboid holding 24 unit cubes'), text: bi('V = a × b × c', 'V = a × b × c') },
          { svg: svgDm3, alt: bi('Khối lập phương cạnh 1 dm bằng 1 000 cm³ và 1 lít nước', 'A 1 dm cube equals 1 000 cm³ and 1 litre'), text: bi('1 dm³ = 1 000 cm³ (1 lít)', '1 dm³ = 1 000 cm³ (1 litre)') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Ba thẻ tóm tắt đơn vị 1 cm³, công thức thể tích hình hộp chữ nhật và đổi 1 dm³ = 1 000 cm³', 'Three summary cards for 1 cm³, cuboid volume formula, and 1 dm³ = 1 000 cm³')
        },
        links: [
          {
            lesson: 'm5-area-units',
            note: bi('Phân biệt rõ đơn vị đo diện tích (cm², dm²) với đơn vị thể tích (cm³, dm³).', 'Contrast area units (cm², dm²) with volume units (cm³, dm³).')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-height',
            type: 'mcq',
            kind: 'compute',
            prompt: bi('Đáy hộp dài 5 cm, rộng 3 cm. Hộp chứa vừa khít 60 khối 1 cm³. Hộp cao bao nhiêu?', 'The base of a box is 5 cm by 3 cm. Exactly 60 cubes of 1 cm³ fill it. How tall is the box?'),
            figure: {
              svg: svgBase,
              alt: bi('Lớp đáy gồm 3 hàng, mỗi hàng 5 khối, dài 5 cm và rộng 3 cm', 'The bottom layer: 3 rows of 5 cubes, 5 cm long and 3 cm wide')
            },
            options: [
              {
                text: bi('4 cm', '4 cm'),
                correct: true,
                feedback: bi('Đúng rồi! Mỗi lớp có 5 × 3 = 15 khối, 60 : 15 = 4 lớp nên hộp cao 4 cm.', 'Correct! Each layer has 5 × 3 = 15 cubes, and 60 ÷ 15 = 4 layers, so it is 4 cm tall.')
              },
              {
                text: bi('12 cm', '12 cm'),
                correct: false,
                feedback: bi('Con mới chia cho 5, tức là một hàng. Một lớp có mấy hàng?', 'You divided by 5, which is one row. How many rows are in a layer?')
              },
              {
                text: bi('20 cm', '20 cm'),
                correct: false,
                feedback: bi('Con mới chia cho 3, tức là số hàng. Mỗi hàng có mấy khối?', 'You divided by 3, the number of rows. How many cubes are in each row?')
              }
            ],
            explain: bi('Một lớp có 5 × 3 = 15 khối. Số lớp là 60 : 15 = 4, nên hộp cao 4 cm.', 'One layer has 5 × 3 = 15 cubes. There are 60 ÷ 15 = 4 layers, so the box is 4 cm tall.')
          },
          {
            id: 'p-composite',
            type: 'mcq',
            kind: 'compute',
            prompt: bi(
              'Hình ghép bên trái được tạo từ các khối 1 cm³ (số tầng mỗi ô ghi ở bảng bên phải). Thể tích cả hình là bao nhiêu?',
              'The block on the left is built from 1 cm³ cubes (stack heights shown on the right). What is its total volume?'
            ),
            figure: {
              svg: svgComposite,
              alt: bi('Hình ghép 2 lớp gồm 8 khối ở lớp dưới và 3 khối ở lớp trên kèm sơ đồ số tầng mỗi ô', 'Two-layer block with 8 cubes on the bottom and 3 on top, plus a top-down stack height map')
            },
            options: [
              {
                text: bi('8 cm³', '8 cm³'),
                correct: false,
                feedback: bi('Con mới đếm lớp dưới. Con đếm cả các khối ở lớp trên nhé.', 'You counted only the bottom layer. Count the cubes on top too.')
              },
              {
                text: bi('11 cm³', '11 cm³'),
                correct: true,
                feedback: bi('Đúng rồi! Lớp dưới có 8 khối, lớp trên có 3 khối: 8 + 3 = 11 cm³.', 'Correct! Bottom layer has 8 cubes and top layer has 3: 8 + 3 = 11 cm³.')
              },
              {
                text: bi('14 cm³', '14 cm³'),
                correct: false,
                feedback: bi('Con cộng lại các số trong bảng bên phải nhé.', 'Add up the numbers in the map on the right again.')
              }
            ],
            explain: bi('Cộng số khối ở hai lớp: 8 + 3 = 11 cm³.', 'Add the cubes in both layers: 8 + 3 = 11 cm³.')
          },
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi(
              'Lan tính thể tích chiếc hộp dài 4 cm, rộng 3 cm, cao 2 cm như sau: 4 + 3 + 2 = 9 cm³. Lan sai ở đâu?',
              'Lan found the volume of a 4 cm × 3 cm × 2 cm box as 4 + 3 + 2 = 9 cm³. What went wrong?'
            ),
            options: [
              {
                text: bi('Lan ghi sai đơn vị thể tích', 'Lan wrote the wrong volume unit'),
                correct: false,
                feedback: bi('Đơn vị thể tích là cm³ đã đúng. Lỗi nằm ở phép tính Lan dùng.', 'cm³ is the right volume unit. Check the operation Lan used.')
              },
              {
                text: bi('Lan tính thiếu mất một lớp khối', 'Lan missed one layer of cubes'),
                correct: false,
                feedback: bi('Lan có dùng cả ba số 4, 3, 2 nhưng lại chọn sai phép tính giữa chúng.', 'Lan used 4, 3, and 2, but chose the wrong operation between them.')
              },
              {
                text: bi('Lan cộng ba cạnh thay vì nhân', 'Lan added the edges instead of multiplying'),
                correct: true,
                feedback: bi('Chính xác! Phải nhân ba kích thước: 4 × 3 × 2 = 24 cm³.', 'Spot on! Multiply the three dimensions: 4 × 3 × 2 = 24 cm³.')
              }
            ],
            explain: bi('Muốn tính thể tích hình hộp chữ nhật phải nhân dài × rộng × cao, không cộng.', 'To find cuboid volume, multiply length × width × height instead of adding.')
          },
          {
            id: 'p-whatif-layer',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi(
              'Khối hộp dài 4 cm, rộng 3 cm, cao 2 lớp có thể tích 24 cm³. Nếu xếp thêm đúng 1 lớp nữa lên trên thì thể tích mới là bao nhiêu?',
              'A 4 cm × 3 cm cuboid with 2 layers has volume 24 cm³. If you add 1 more layer on top, what is the new volume?'
            ),
            figure: {
              svg: svgAddLayer,
              alt: bi('Khối hộp dài 4 cm, rộng 3 cm, cao 2 cm', 'Cuboid 4 cm by 3 cm by 2 cm')
            },
            options: [
              {
                text: bi('25 cm³', '25 cm³'),
                correct: false,
                feedback: bi('Con mới thêm 1 khối. Một lớp đầy có bao nhiêu khối?', 'You added just 1 cube. How many cubes are in a full layer?')
              },
              {
                text: bi('36 cm³', '36 cm³'),
                correct: true,
                feedback: bi('Đúng rồi! Mỗi lớp có 12 khối, thêm 1 lớp thành 3 lớp: 24 + 12 = 36 cm³.', 'Correct! Each layer has 12 cubes, so 3 layers give 24 + 12 = 36 cm³.')
              },
              {
                text: bi('48 cm³', '48 cm³'),
                correct: false,
                feedback: bi('Con đã gấp đôi cả khối hộp. Đề bài chỉ xếp thêm một lớp.', 'You doubled the whole block. Only one more layer is added.')
              }
            ],
            explain: bi('Thêm 1 lớp 4 × 3 = 12 khối vào 24 cm³ được 36 cm³.', 'Adding one 4 × 3 = 12 layer to 24 cm³ gives 36 cm³.')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con áp dụng cách tính thể tích và 1 dm³ = 1 lít vào hai tình huống thực tế.',
          'Now apply cuboid volume and 1 dm³ = 1 litre to two everyday problems.'
        ),
        questions: [
          {
            id: 'a-fish-tank',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Bể cá dài 5 dm, rộng 3 dm, cao 4 dm. Nước trong bể cao 3 dm. Bể đang có bao nhiêu lít nước?', 'A fish tank is 5 dm long, 3 dm wide and 4 dm high. The water is 3 dm deep. How many litres are in it?'),
            figure: {
              svg: svgFishTank,
              alt: bi('Bể cá dài 5 dm, rộng 3 dm, cao 4 dm, nước cao 3 dm', 'Fish tank 5 dm by 3 dm by 4 dm with water 3 dm deep')
            },
            options: [
              {
                text: bi('60 lít', '60 litres'),
                correct: false,
                feedback: bi('60 lít là khi bể đầy tới miệng. Con xem lại mực nước nhé.', '60 litres is a tank full to the brim. Check the water level again.')
              },
              {
                text: bi('45 lít', '45 litres'),
                correct: true,
                feedback: bi('Đúng rồi! Phần nước có 5 × 3 × 3 = 45 dm³, tức là 45 lít.', 'Correct! The water takes up 5 × 3 × 3 = 45 dm³, which is 45 litres.')
              },
              {
                text: bi('15 lít', '15 litres'),
                correct: false,
                feedback: bi('15 lít là lớp nước cao 1 dm. Con xem lại nước cao mấy dm.', '15 litres is a layer of water 1 dm deep. Check how deep the water is.')
              }
            ],
            explain: bi('Tính theo mực nước: 5 × 3 × 3 = 45 dm³. Mỗi dm³ là 1 lít nên có 45 lít.', 'Use the water depth: 5 × 3 × 3 = 45 dm³. Each dm³ is 1 litre, so 45 litres.')
          },
          {
            id: 'a-carton-pack',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Thùng giấy dài 6 dm, rộng 4 dm, cao 2 dm. Xếp vừa khít được mấy hộp quà hình lập phương cạnh 2 dm?', 'A carton is 6 dm long, 4 dm wide and 2 dm high. How many cube gift boxes with 2 dm edges fill it exactly?'),
            figure: {
              svg: svgCarton,
              alt: bi('Thùng giấy hình hộp chữ nhật dài 6 dm, rộng 4 dm, cao 2 dm', 'Cardboard carton 6 dm by 4 dm by 2 dm')
            },
            options: [
              {
                text: bi('48 hộp', '48 boxes'),
                correct: false,
                feedback: bi('48 là số khối cạnh 1 dm. Hộp quà này có cạnh 2 dm.', '48 is the number of 1 dm cubes. These gift boxes have 2 dm edges.')
              },
              {
                text: bi('24 hộp', '24 boxes'),
                correct: false,
                feedback: bi('Con mới chia 48 cho 2. Hộp quà to gấp đôi theo cả ba chiều.', 'You only halved 48. The gift box is twice as big in all three directions.')
              },
              {
                text: bi('6 hộp', '6 boxes'),
                correct: true,
                feedback: bi('Đúng rồi! Dọc thùng xếp 3 hộp, ngang 2 hộp, chỉ một lớp: 3 × 2 = 6 hộp.', 'Correct! 3 boxes along, 2 across, just one layer: 3 × 2 = 6 boxes.')
              }
            ],
            explain: bi('Dài 6 : 2 = 3 hộp, rộng 4 : 2 = 2 hộp, cao 2 : 2 = 1 lớp. Có 3 × 2 × 1 = 6 hộp.', 'Length 6 ÷ 2 = 3 boxes, width 4 ÷ 2 = 2 boxes, height 2 ÷ 2 = 1 layer: 3 × 2 × 1 = 6 boxes.')
          }
        ],
        mission: bi(
          'Ở nhà, con tìm một vỏ hộp sữa 1 lít (tức 1 dm³) và đo dài, rộng, cao bằng thước cm rồi nhân thử xem tích có gần 1 000 cm³ không nhé.',
          'At home, find a 1-litre milk carton (1 dm³), measure its length, width, and height in cm, and multiply them to see if the product is close to 1 000 cm³.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-unit-cm3',
            front: bi('1 cm³ là thể tích của hình nào?', 'What shape has a volume of 1 cm³?'),
            back: bi('Là thể tích của một khối lập phương có cạnh dài 1 cm.', 'It is the volume of a cube with 1 cm edges.')
          },
          {
            id: 'r-cuboid-formula',
            front: bi('Muốn tính thể tích hình hộp chữ nhật ta làm thế nào?', 'How do you find the volume of a cuboid?'),
            back: bi('Lấy chiều dài nhân chiều rộng rồi nhân chiều cao (cùng đơn vị): V = a × b × c.', 'Multiply length by width by height (same unit): V = a × b × c.')
          },
          {
            id: 'r-hidden-cubes',
            front: bi('Khi đếm khối 1 cm³ xếp thành hộp, vì sao không nên chỉ đếm mặt nhìn thấy?', 'Why should you not count only visible cubes in a solid block?'),
            back: bi('Vì có những khối bị khuất phía sau hoặc ở dưới; hãy đếm 1 lớp rồi nhân số lớp.', 'Some cubes are hidden behind or underneath; count 1 layer and multiply by layers.')
          },
          {
            id: 'r-dm3-cm3',
            front: bi('1 dm³ bằng bao nhiêu cm³ và bằng mấy lít?', 'How many cm³ and how many litres equal 1 dm³?'),
            back: bi('1 dm³ = 10 × 10 × 10 = 1 000 cm³ = 1 lít.', '1 dm³ = 10 × 10 × 10 = 1 000 cm³ = 1 litre.')
          },
          {
            id: 'r-cm2-cm3',
            front: bi('Đơn vị cm² và cm³ dùng để đo những đại lượng nào?', 'What do cm² and cm³ measure?'),
            back: bi('cm² đo diện tích mặt phẳng; cm³ đo thể tích (khoảng không gian vật chiếm).', 'cm² measures flat surface area; cm³ measures 3D volume (space taken up).')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
