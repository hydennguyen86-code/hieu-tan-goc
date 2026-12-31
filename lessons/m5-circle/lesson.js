/* CHỜ ĐỐI CHIẾU SGK
 * m5-circle — Hình tròn: chu vi và diện tích (Toán lớp 5)
 * Nguồn tham khảo ý tưởng: Chương trình GDPT 2018 môn Toán lớp 5 (Bộ GD&ĐT);
 * minh hoạ lăn bánh xe và cắt ghép hình quạt biên soạn mới 100%, không sao chép nguyên văn nguồn ngoài.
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
    var dy = o.dy || (sz + 4);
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

  /* ---- SVG figures ---- */

  // Hook: round tablecloth with lace edge
  var svgHook = svgWrap(224,
    '<g class="obj-cloth">' +
      '<circle cx="200" cy="94" r="64" fill="#fef3c7" stroke="#d97706" stroke-width="5" stroke-dasharray="9 6"/>' +
      '<circle cx="200" cy="94" r="56" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>' +
    '</g>' +
    biSvg(200, 184, 'Viền ren quanh mép khăn', 'Lace round the edge', { size: 22, fill: '#b45309' })
  );

  // Chain 1: centre O and radius r
  var svgChainR = svgWrap(190,
    '<g class="obj-circle">' +
      '<circle cx="200" cy="96" r="62" fill="#e0f2fe" stroke="#0284c7" stroke-width="3.5"/>' +
      '<line x1="200" y1="96" x2="262" y2="96" stroke="#dc2626" stroke-width="4"/>' +
      '<circle cx="200" cy="96" r="4.5" fill="#0f172a"/>' +
      '<circle cx="262" cy="96" r="4" fill="#dc2626"/>' +
    '</g>' +
    neutralText(186, 104, 'O', { size: 22, weight: 800 }) +
    neutralText(231, 86, 'r', { size: 24, weight: 800, fill: '#dc2626' })
  );

  // Chain 2: diameter d through O
  var svgChainD = svgWrap(190,
    '<g class="obj-circle">' +
      '<circle cx="200" cy="96" r="62" fill="#dcfce7" stroke="#16a34a" stroke-width="3.5"/>' +
      '<line x1="138" y1="96" x2="262" y2="96" stroke="#1d4ed8" stroke-width="4"/>' +
      '<circle cx="200" cy="96" r="4.5" fill="#0f172a"/>' +
      '<circle cx="138" cy="96" r="4" fill="#1d4ed8"/>' +
      '<circle cx="262" cy="96" r="4" fill="#1d4ed8"/>' +
    '</g>' +
    neutralText(200, 122, 'O', { size: 22, weight: 800 }) +
    neutralText(200, 84, 'd', { size: 24, weight: 800, fill: '#1d4ed8' })
  );

  // Chain 3: d = r + r = r x 2
  var svgChainDR = svgWrap(190,
    '<g class="obj-circle">' +
      '<circle cx="200" cy="96" r="62" fill="#ede9fe" stroke="#7c3aed" stroke-width="3.5"/>' +
      '<line x1="138" y1="96" x2="200" y2="96" stroke="#dc2626" stroke-width="4"/>' +
      '<line x1="200" y1="96" x2="262" y2="96" stroke="#ea580c" stroke-width="4"/>' +
      '<circle cx="200" cy="96" r="4.5" fill="#0f172a"/>' +
    '</g>' +
    neutralText(169, 84, 'r', { size: 24, weight: 800, fill: '#dc2626' }) +
    neutralText(231, 84, 'r', { size: 24, weight: 800, fill: '#ea580c' }) +
    neutralText(200, 182, 'd = r × 2', { size: 22, weight: 800, fill: '#5b21b6' })
  );

  // Check 1: identify diameter BC (OA = radius, BC = diameter through O, DE = chord not through O)
  var svgCheckRadDiam = svgWrap(215,
    '<g class="obj-circle">' +
      '<circle cx="200" cy="108" r="76" fill="#f0f9ff" stroke="#0284c7" stroke-width="3.5"/>' +
      '<line x1="124" y1="108" x2="276" y2="108" stroke="#16a34a" stroke-width="3.5"/>' +
      '<line x1="200" y1="108" x2="254" y2="54" stroke="#dc2626" stroke-width="3.5"/>' +
      '<line x1="146" y1="162" x2="254" y2="162" stroke="#9333ea" stroke-width="3.5"/>' +
      '<circle cx="200" cy="108" r="4.5" fill="#0f172a"/>' +
      '<circle cx="254" cy="54" r="4" fill="#dc2626"/>' +
      '<circle cx="124" cy="108" r="4" fill="#16a34a"/>' +
      '<circle cx="276" cy="108" r="4" fill="#16a34a"/>' +
      '<circle cx="146" cy="162" r="4" fill="#9333ea"/>' +
      '<circle cx="254" cy="162" r="4" fill="#9333ea"/>' +
    '</g>' +
    neutralText(190, 98, 'O', { size: 22, weight: 800 }) +
    neutralText(272, 48, 'A', { size: 22, weight: 800, fill: '#dc2626' }) +
    neutralText(104, 115, 'B', { size: 22, weight: 800, fill: '#15803d' }) +
    neutralText(296, 115, 'C', { size: 22, weight: 800, fill: '#15803d' }) +
    neutralText(128, 174, 'D', { size: 22, weight: 800, fill: '#7e22ce' }) +
    neutralText(272, 174, 'E', { size: 22, weight: 800, fill: '#7e22ce' })
  );

  // Why figure 1: Wheel rolling 1 full turn to exact scale (D = 80, r = 40, track = 251.2)
  var svgRollScale = svgWrap(215,
    '<line x1="24" y1="126" x2="378" y2="126" stroke="#334155" stroke-width="3"/>' +
    '<line x1="46" y1="118" x2="46" y2="136" stroke="#334155" stroke-width="2.5"/>' +
    '<line x1="126" y1="118" x2="126" y2="136" stroke="#334155" stroke-width="2.5"/>' +
    '<line x1="206" y1="118" x2="206" y2="136" stroke="#334155" stroke-width="2.5"/>' +
    '<line x1="286" y1="118" x2="286" y2="136" stroke="#334155" stroke-width="2.5"/>' +
    '<line class="roll-track" x1="46" y1="126" x2="297.2" y2="126" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="46" cy="86" r="40" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>' +
    '<g class="obj-wheel">' +
      '<circle cx="297.2" cy="86" r="40" fill="#ffedd5" stroke="#ea580c" stroke-width="3.5"/>' +
      '<line x1="257.2" y1="86" x2="337.2" y2="86" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="4 3"/>' +
      '<circle cx="297.2" cy="86" r="3.5" fill="#0f172a"/>' +
      '<circle cx="297.2" cy="126" r="4.5" fill="#dc2626"/>' +
    '</g>' +
    neutralText(297, 78, 'd', { size: 22, weight: 800, fill: '#c2410c' }) +
    neutralText(46, 158, '0', { size: 22, weight: 700 }) +
    neutralText(126, 158, '1d', { size: 22, weight: 700 }) +
    neutralText(206, 158, '2d', { size: 22, weight: 700 }) +
    neutralText(286, 158, '3d', { size: 22, weight: 700 }) +
    biSvg(200, 184, 'Gần đúng 3,14 lần d', 'Roughly 3.14 times d', { size: 22, enSize: 18, dy: 24, fill: '#b91c1c' })
  );

  // Check 2: circle d = 6 cm
  var svgCheckCirc = svgWrap(185,
    '<g class="obj-circle">' +
      '<circle cx="200" cy="92" r="64" fill="#fef3c7" stroke="#d97706" stroke-width="3.5"/>' +
      '<line x1="136" y1="92" x2="264" y2="92" stroke="#b45309" stroke-width="3.5"/>' +
      '<circle cx="200" cy="92" r="4" fill="#0f172a"/>' +
    '</g>' +
    neutralText(200, 80, 'd = 6 cm', { size: 22, weight: 800, fill: '#92400e' })
  );

  // Why figure 2: circle cut into 12 wedges rearranged into near-rectangle
  function buildWedgesSvg() {
    var parts = [];
    var cx = 84, cy = 96, r = 54, n = 12, i;
    for (i = 0; i < n; i++) {
      var a1 = (i * 2 * Math.PI) / n;
      var a2 = ((i + 1) * 2 * Math.PI) / n;
      var x1 = (cx + r * Math.cos(a1)).toFixed(1);
      var y1 = (cy + r * Math.sin(a1)).toFixed(1);
      var x2 = (cx + r * Math.cos(a2)).toFixed(1);
      var y2 = (cy + r * Math.sin(a2)).toFixed(1);
      var fill = i % 2 === 0 ? '#bfdbfe' : '#fde68a';
      parts.push('<path class="obj-wedge" d="M' + cx + ',' + cy + ' L' + x1 + ',' + y1 + ' A' + r + ',' + r + ' 0 0 1 ' + x2 + ',' + y2 + ' Z" fill="' + fill + '" stroke="#334155" stroke-width="1.5"/>');
    }
    parts.push('<path d="M148,96 L180,96 M172,89 L180,96 L172,103" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/>');
    var rx0 = 196, ryTop = 69, ryBot = 123, step = 26;
    for (i = 0; i < 6; i++) {
      var lx = rx0 + i * step;
      parts.push('<polygon class="obj-wedge-rect" points="' + lx + ',' + ryTop + ' ' + (lx + step) + ',' + ryTop + ' ' + (lx + step / 2) + ',' + ryBot + '" fill="#bfdbfe" stroke="#334155" stroke-width="1.5"/>');
      parts.push('<polygon class="obj-wedge-rect" points="' + (lx + step / 2) + ',' + ryBot + ' ' + (lx + step + step / 2) + ',' + ryBot + ' ' + (lx + step) + ',' + ryTop + '" fill="#fde68a" stroke="#334155" stroke-width="1.5"/>');
    }
    parts.push(neutralText(384, 104, 'r', { size: 22, weight: 800, fill: '#dc2626' }));
    parts.push(biSvg(280, 32, 'r × 3,14', 'r × 3.14', { size: 22, enSize: 18, dy: 24, fill: '#1d4ed8' }));
    parts.push(biSvg(200, 174, 'S = r × r × 3,14', 'S = r × r × 3.14', { size: 22, enSize: 18, dy: 24, fill: '#0f172a' }));
    return svgWrap(214, parts.join(''));
  }
  var svgWedges = buildWedgesSvg();

  // Summary figure: 3 clean boxes
  var svgSummary = svgWrap(210,
    '<g class="obj-box">' +
      '<rect x="8" y="22" width="122" height="162" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
      biSvg(69, 56, 'Đường kính', 'Diameter', { size: 20, enSize: 18, dy: 24, fill: '#0369a1' }) +
      neutralText(69, 138, 'd = r × 2', { size: 22, weight: 800, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="139" y="22" width="122" height="162" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>' +
      biSvg(200, 56, 'Chu vi', 'Way round', { size: 21, enSize: 18, dy: 24, fill: '#c2410c' }) +
      biSvg(200, 126, 'd × 3,14', 'd × 3.14', { size: 21, enSize: 18, dy: 24, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="270" y="22" width="122" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
      biSvg(331, 56, 'Diện tích', 'Area', { size: 21, enSize: 18, dy: 24, fill: '#15803d' }) +
      biSvg(331, 126, 'r×r×3,14', 'r×r×3.14', { size: 21, enSize: 18, dy: 24, fill: '#0f172a' }) +
    '</g>'
  );

  // Practice Q1: coaster r = 2,5 cm
  var svgCoaster = svgWrap(204,
    '<g class="obj-circle">' +
      '<circle cx="200" cy="90" r="56" fill="#ffedd5" stroke="#ea580c" stroke-width="3.5"/>' +
      '<line x1="200" y1="90" x2="256" y2="90" stroke="#dc2626" stroke-width="3.5"/>' +
      '<circle cx="200" cy="90" r="4" fill="#0f172a"/>' +
    '</g>' +
    biSvg(200, 172, 'r = 2,5 cm', 'r = 2.5 cm', { size: 22, enSize: 18, dy: 22, fill: '#c2410c' })
  );

  // Practice Q2: circle r = 3 cm
  var svgArea3 = svgWrap(185,
    '<g class="obj-circle">' +
      '<circle cx="200" cy="92" r="60" fill="#dcfce7" stroke="#16a34a" stroke-width="3.5"/>' +
      '<line x1="200" y1="92" x2="260" y2="92" stroke="#15803d" stroke-width="3.5"/>' +
      '<circle cx="200" cy="92" r="4" fill="#0f172a"/>' +
    '</g>' +
    neutralText(227, 82, '3 cm', { size: 20, weight: 800, fill: '#166534' })
  );

  // Practice Q4: r = 2 cm vs r = 4 cm
  var svgDoubleR = svgWrap(202,
    '<g class="obj-circle">' +
      '<circle cx="100" cy="96" r="32" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
      '<line x1="100" y1="96" x2="132" y2="96" stroke="#0369a1" stroke-width="3"/>' +
    '</g>' +
    '<g class="obj-circle">' +
      '<circle cx="272" cy="96" r="64" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
      '<line x1="272" y1="96" x2="336" y2="96" stroke="#1e40af" stroke-width="3"/>' +
    '</g>' +
    neutralText(100, 160, 'r = 2 cm', { size: 22, weight: 700, fill: '#0369a1' }) +
    neutralText(272, 188, 'r = 4 cm', { size: 22, weight: 700, fill: '#1e40af' })
  );

  // Practice: round flower bed (which job needs the area?)
  var svgBed = (function () {
    var out = '<circle cx="200" cy="96" r="76" fill="#bbf7d0" stroke="#b45309" stroke-width="9"/>';
    [[200, 96], [160, 74], [240, 74], [160, 122], [240, 122], [200, 48], [200, 144]].forEach(function (p, i) {
      var col = ['#f472b6', '#facc15', '#c084fc'][i % 3];
      for (var k = 0; k < 5; k++) {
        var a = k * 2 * Math.PI / 5 - Math.PI / 2;
        out += '<circle cx="' + (p[0] + 7 * Math.cos(a)).toFixed(1) + '" cy="' + (p[1] + 7 * Math.sin(a)).toFixed(1) + '" r="5" fill="' + col + '" stroke="#475569" stroke-width="1"/>';
      }
      out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#92400e"/>';
    });
    return svgWrap(192, out);
  })();

  // Apply Q1: one pizza 20 cm across or two pizzas 10 cm across, drawn to the same scale (7 px per cm)
  function pizza(cx, cy, r) {
    var out = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fcd34d" stroke="#b45309" stroke-width="5"/>';
    var spots = r > 50 ? [[-34, -26], [6, -42], [36, -14], [-8, -4], [-40, 16], [20, 26], [-12, 42]] : [[-12, -10], [12, -6], [0, 14]];
    spots.forEach(function (p) { out += '<circle cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="6.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>'; });
    return '<g class="obj-pizza">' + out + '</g>';
  }
  var svgPizza = svgWrap(214,
    pizza(100, 88, 70) + pizza(254, 88, 35) + pizza(342, 88, 35) +
    neutralText(100, 194, '20 cm', { size: 24, weight: 800, fill: '#92400e' }) +
    neutralText(254, 156, '10 cm', { size: 24, weight: 800, fill: '#92400e' }) +
    neutralText(342, 156, '10 cm', { size: 24, weight: 800, fill: '#92400e' })
  );

  // Apply Q2: bicycle wheel d = 60 cm
  var svgBike = svgWrap(190,
    '<g class="obj-wheel">' +
      '<circle cx="200" cy="92" r="62" fill="#f1f5f9" stroke="#334155" stroke-width="6"/>' +
      '<line x1="138" y1="92" x2="262" y2="92" stroke="#ea580c" stroke-width="3.5"/>' +
      '<circle cx="200" cy="92" r="5" fill="#0f172a"/>' +
    '</g>' +
    neutralText(200, 80, 'd = 60 cm', { size: 22, weight: 800, fill: '#c2410c' })
  );

  KL.registerLesson({
    id: 'm5-circle',
    version: 1,
    minutes: 25,
    summary: bi(
      'Lăn bánh xe một vòng để tìm chu vi hình tròn và cắt ghép hình quạt để hiểu công thức diện tích.',
      'Roll a wheel one full turn for circumference and cut wedges to see why the area formula works.'
    ),
    terms: [
      { vi: 'hình tròn', en: 'circle', note: bi('hình phẳng gồm tâm O và toàn bộ phần bên trong đường tròn', 'a flat round shape including its centre O and inside') },
      { vi: 'bán kính (r)', en: 'radius (r)', note: bi('đoạn thẳng nối tâm O với một điểm trên đường tròn', 'a segment from centre O to the edge') },
      { vi: 'đường kính (d)', en: 'diameter (d)', note: bi('đoạn thẳng đi qua tâm O, nối hai điểm trên đường tròn; d = r × 2', 'a segment through centre O across the circle; d = r × 2') },
      { vi: 'chu vi hình tròn (C)', en: 'circumference (C)', note: bi('độ dài đường viền quanh hình tròn, gần đúng d × 3,14', 'distance round the edge, roughly d × 3.14') },
      { vi: 'diện tích hình tròn (S)', en: 'area of a circle (S)', note: bi('phần mặt phẳng bên trong hình tròn, gần đúng r × r × 3,14', 'surface inside the circle, roughly r × r × 3.14') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Chu vi và diện tích hình tròn Toán lớp 5', 'Circle circumference and area Grade 5'),
        url: ytSearch('chu vi dien tich hinh tron toan lop 5')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Vì sao diện tích hình tròn bằng r × r × 3,14 (tiếng Anh)', 'Why circle area equals r × r × 3.14 (English)'),
        url: ytSearch('circle area wedges rectangle animation kids')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Tiệm may cần viền ren quanh mép một chiếc khăn bàn tròn.',
          'A tailor needs to sew lace right round the edge of a round tablecloth.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Chiếc khăn bàn tròn có đường viền ren quanh mép ngoài', 'A round tablecloth with lace along its outer edge')
        },
        prompt: bi(
          'Để biết cần bao nhiêu mét ren, tiệm may phải tính gì?',
          'To know how many metres of lace are needed, what should the tailor find?'
        ),
        options: [
          { text: bi('Chu vi hình tròn', 'The circumference') },
          { text: bi('Diện tích hình tròn', 'The circle area') },
          { text: bi('Bán kính hình tròn', 'The circle radius') }
        ],
        answer: 0,
        reveal: bi(
          'Dải ren chạy dọc theo mép ngoài chiếc khăn, nên cần tính chu vi hình tròn. Diện tích đo phần mặt vải bên trong.',
          'Lace runs along the outer edge, so the circumference is needed. Area measures the cloth inside.'
        )
      },

      explore: {
        intro: bi(
          'Con hãy lăn các đồ vật tròn một vòng trên thước để xem chu vi dài gấp khoảng mấy lần đường kính.',
          'Roll round objects one full turn along a ruler to see about how many diameters fit into the circumference.'
        ),
        widget: 'm5-circle/roll',
        tasks: [
          {
            id: 'roll-one',
            auto: true,
            text: bi('Chọn một đồ vật, bấm Lăn một vòng rồi chọn đúng chu vi của nó.', 'Pick an object, press Roll one turn, then choose its circumference.')
          },
          {
            id: 'roll-three',
            auto: true,
            text: bi('Lăn và chọn đúng chu vi của 3 đồ vật khác nhau.', 'Roll and find the right circumference for 3 different objects.')
          },
          {
            id: 'predict-double',
            auto: true,
            text: bi('Sang mục Đoán trước: đường kính gấp đôi thì vệt lăn dài gấp mấy lần? Đoán trước rồi bấm lăn kiểm tra.', 'Open Predict: if the diameter doubles, how many times longer is the track? Guess first, then roll to check.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Tâm, bán kính và đường kính', 'Centre, radius and diameter'),
            items: [
              {
                svg: svgChainR,
                alt: bi('Hình tròn tâm O với bán kính r', 'Circle with centre O and radius r'),
                text: bi('Tâm O ở giữa. Bán kính r nối tâm với mép hình tròn.', 'Centre O is in the middle. Radius r joins O to the edge.')
              },
              {
                svg: svgChainD,
                alt: bi('Hình tròn tâm O với đường kính d đi qua tâm', 'Circle with centre O and diameter d through O'),
                text: bi('Đường kính d đi qua tâm O, nối hai điểm trên đường tròn.', 'Diameter d goes through O and joins two points on the edge.')
              },
              {
                svg: svgChainDR,
                alt: bi('Đường kính d gồm hai bán kính r ghép lại', 'Diameter d equals two radii r joined'),
                text: bi('Mỗi đường kính luôn dài gấp đôi bán kính: d = r × 2.', 'Every diameter is twice the radius: d = r × 2.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c-rad-diam',
              type: 'mcq',
              prompt: bi('Nhìn hình tròn tâm O dưới đây. Đoạn thẳng nào là đường kính?', 'Look at the circle with centre O. Which segment is the diameter?'),
              figure: {
                svg: svgCheckRadDiam,
                alt: bi('Hình tròn tâm O có các đoạn thẳng OA, BC đi qua O và DE không đi qua O', 'Circle with centre O showing segments OA, BC through O, and DE not through O')
              },
              options: [
                {
                  text: bi('Đoạn thẳng OA', 'Segment OA'),
                  correct: false,
                  feedback: bi('OA chỉ nối tâm O với một điểm trên mép nên là bán kính.', 'OA only joins centre O to one edge point, so it is a radius.')
                },
                {
                  text: bi('Đoạn thẳng BC', 'Segment BC'),
                  correct: true,
                  feedback: bi('Đúng rồi! BC nối hai điểm trên đường tròn và đi qua đúng tâm O.', 'Correct! BC joins two edge points and passes right through centre O.')
                },
                {
                  text: bi('Đoạn thẳng DE', 'Segment DE'),
                  correct: false,
                  feedback: bi('DE nối hai điểm trên mép nhưng không đi qua tâm O nên không phải đường kính.', 'DE joins two edge points but misses centre O, so it is not a diameter.')
                }
              ],
              explain: bi('Đường kính phải nối hai điểm trên đường tròn và đi qua tâm O, đó là BC.', 'A diameter joins two edge points and passes through centre O, which is BC.')
            }
          },
          {
            type: 'figure',
            svg: svgRollScale,
            alt: bi('Bánh xe đường kính d lăn đúng 1 vòng, tạo vệt dài hơn 3 lần đường kính một chút', 'A wheel of diameter d rolling 1 full turn, making a track just over 3 diameters long'),
            caption: bi(
              'Lăn bánh xe đúng 1 vòng: vệt lăn dài hơn 3 đường kính một chút, gần đúng bằng d × 3,14.',
              'Roll a wheel 1 full turn: the track is just over 3 diameters, roughly d × 3.14.'
            )
          },
          {
            type: 'text',
            text: bi(
              'Chu vi hình tròn là độ dài đường viền: C = d × 3,14.',
              'Circumference is the distance round the edge: C = d × 3.14.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c-circ-1',
              type: 'mcq',
              prompt: bi('Hình tròn có đường kính 6 cm. Chu vi hình tròn đó gần đúng là bao nhiêu?', 'A circle has a diameter of 6 cm. Roughly what is its circumference?'),
              figure: {
                svg: svgCheckCirc,
                alt: bi('Hình tròn có đường kính 6 cm', 'Circle with diameter 6 cm')
              },
              options: [
                {
                  text: bi('9,42 cm', '9.42 cm'),
                  correct: false,
                  feedback: bi('Con mới lấy bán kính nhân 3,14. Con xem lại công thức chu vi dùng độ dài nào.', 'You multiplied the radius by 3.14. Check which length the circumference formula uses.')
                },
                {
                  text: bi('18 cm', '18 cm'),
                  correct: false,
                  feedback: bi('Con mới lấy đúng 3 lần đường kính. Vệt lăn còn dài hơn thế một chút.', 'That is exactly 3 diameters. The track is a little longer than that.')
                },
                {
                  text: bi('18,84 cm', '18.84 cm'),
                  correct: true,
                  feedback: bi('Đúng rồi! Chu vi là 6 × 3,14 = 18,84 cm.', 'Correct! The circumference is 6 × 3.14 = 18.84 cm.')
                }
              ],
              explain: bi('Chu vi hình tròn tính bằng đường kính nhân 3,14: 6 × 3,14 = 18,84 cm.', 'Multiply diameter by 3.14: 6 × 3.14 = 18.84 cm.')
            }
          },
          {
            type: 'figure',
            svg: svgWedges,
            alt: bi('Hình tròn cắt thành 12 miếng bằng nhau rồi xếp xen kẽ thành gần giống hình chữ nhật dài r × 3,14 và rộng r', 'A circle cut into 12 equal wedges arranged alternately into a near-rectangle of length r × 3.14 and width r'),
            caption: bi(
              'Cắt hình tròn thành 12 miếng đều rồi xếp xen kẽ: chiều dài gần bằng nửa chu vi (r × 3,14), chiều rộng là r.',
              'Cut a circle into 12 equal wedges and alternate them: length is about half the circumference (r × 3.14) and width is r.'
            )
          },
          {
            type: 'text',
            text: bi(
              'Diện tích là phần mặt bên trong: S = r × r × 3,14.',
              'Area is the surface inside: S = r × r × 3.14.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            title: bi('Đừng nhầm r × r với r × 2', 'Do not mix up r × r and r × 2'),
            text: bi(
              'Diện tích lấy r × r × 3,14, không lấy r × 2. Ví dụ 3 × 3 = 9, không phải 6.',
              'Area uses r × r × 3.14, not r × 2. For example 3 × 3 = 9, not 6.'
            )
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChainDR, alt: bi('Đường kính d bằng hai bán kính r ghép lại', 'Diameter d equals two radii r joined'), text: bi('Đường kính gấp đôi bán kính.', 'Diameter is twice the radius.') },
          { svg: svgRollScale, alt: bi('Bánh xe đường kính d lăn một vòng dài gần 3,14 lần d', 'A wheel of diameter d rolling one turn of roughly 3.14 d'), text: bi('Chu vi: d × 3,14', 'Circumference: d × 3.14') },
          { svg: svgWedges, alt: bi('Hình tròn cắt ghép thành hình gần chữ nhật có diện tích r × r × 3,14', 'Circle wedges forming a near-rectangle of area r × r × 3.14'), text: bi('Diện tích: r × r × 3,14', 'Area: r × r × 3.14') },
          { svg: svgHook, alt: bi('Khăn bàn tròn phân biệt viền ngoài và mặt vải bên trong', 'Round tablecloth showing outer edge versus inside cloth'), text: bi('Chu vi: cm; diện tích: cm².', 'Circumference: cm; area: cm².') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Ba thẻ tóm tắt công thức đường kính, chu vi và diện tích hình tròn', 'Three summary cards for diameter, circumference and area of a circle')
        },
        links: [
          {
            lesson: 'm5-area-units',
            note: bi('Ôn lại các đơn vị đo diện tích như cm², dm², m².', 'Review area units such as cm², dm² and m².')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-circ-r',
            type: 'mcq',
            kind: 'compute',
            prompt: bi(
              'Miếng lót ly hình tròn có bán kính 2,5 cm. Chu vi miếng lót ly gần đúng là bao nhiêu?',
              'A round coaster has a radius of 2.5 cm. Roughly what is its circumference?'
            ),
            figure: {
              svg: svgCoaster,
              alt: bi('Miếng lót ly hình tròn có bán kính 2,5 cm', 'Round coaster with radius 2.5 cm')
            },
            options: [
              {
                text: bi('15,7 cm', '15.7 cm'),
                correct: true,
                feedback: bi('Đúng rồi! Đường kính là 2,5 × 2 = 5 cm, nên chu vi là 5 × 3,14 = 15,7 cm.', 'Correct! Diameter is 2.5 × 2 = 5 cm, so circumference is 5 × 3.14 = 15.7 cm.')
              },
              {
                text: bi('7,85 cm', '7.85 cm'),
                correct: false,
                feedback: bi('Con quên nhân đôi bán kính thành đường kính trước khi nhân 3,14.', 'You forgot to double the radius into the diameter before multiplying by 3.14.')
              },
              {
                text: bi('19,625 cm', '19.625 cm'),
                correct: false,
                feedback: bi('Đây là số đo diện tích 2,5 × 2,5 × 3,14, không phải chu vi.', 'That is the area 2.5 × 2.5 × 3.14, not the circumference.')
              }
            ],
            explain: bi('Chu vi khi biết bán kính: C = r × 2 × 3,14 = 2,5 × 2 × 3,14 = 15,7 cm.', 'With radius r: C = r × 2 × 3.14 = 2.5 × 2 × 3.14 = 15.7 cm.')
          },
          {
            id: 'p-area-1',
            type: 'mcq',
            kind: 'compute',
            prompt: bi(
              'Hình tròn có bán kính 3 cm. Diện tích hình tròn đó gần đúng bằng bao nhiêu?',
              'A circle has a radius of 3 cm. Roughly what is its area?'
            ),
            figure: {
              svg: svgArea3,
              alt: bi('Hình tròn có bán kính 3 cm', 'Circle with radius 3 cm')
            },
            options: [
              {
                text: bi('18,84 cm²', '18.84 cm²'),
                correct: false,
                feedback: bi('3 × 2 × 3,14 là chu vi. Con xem lại công thức diện tích nhé.', '3 × 2 × 3.14 is the circumference. Look again at the area formula.')
              },
              {
                text: bi('28,26 cm²', '28.26 cm²'),
                correct: true,
                feedback: bi('Đúng rồi! Diện tích là 3 × 3 × 3,14 = 9 × 3,14 = 28,26 cm².', 'Correct! Area is 3 × 3 × 3.14 = 9 × 3.14 = 28.26 cm².')
              },
              {
                text: bi('9,42 cm²', '9.42 cm²'),
                correct: false,
                feedback: bi('Con mới nhân bán kính một lần. Công thức diện tích có mấy lần r?', 'You used the radius once. How many times does r appear in the area formula?')
              }
            ],
            explain: bi('Diện tích hình tròn là S = 3 × 3 × 3,14 = 28,26 cm².', 'Circle area is S = 3 × 3 × 3.14 = 28.26 cm².')
          },
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi(
              'Nam tính diện tích hình tròn có đường kính 8 cm là 8 × 8 × 3,14 = 200,96 cm². Nam sai ở đâu?',
              'Nam found the area of a circle with 8 cm diameter as 8 × 8 × 3.14 = 200.96 cm². What went wrong?'
            ),
            options: [
              {
                text: bi('Nam tính sai phép nhân 8 × 8', 'Nam multiplied 8 × 8 wrongly'),
                correct: false,
                feedback: bi('8 × 8 = 64 là đúng. Con xem lại 8 cm là độ dài nào của hình tròn.', '8 × 8 = 64 is right. Check which length of the circle 8 cm is.')
              },
              {
                text: bi('Nam ghi sai đơn vị diện tích', 'Nam wrote the wrong area unit'),
                correct: false,
                feedback: bi('cm² đúng là đơn vị diện tích. Con so lại công thức với phép tính của Nam.', 'cm² is a correct area unit. Compare the formula with Nam’s working.')
              },
              {
                text: bi('Nam lấy đường kính thay cho bán kính', 'Nam used the diameter, not the radius'),
                correct: true,
                feedback: bi('Chính xác! Phải tìm bán kính 8 : 2 = 4 cm trước, rồi tính 4 × 4 × 3,14 = 50,24 cm².', 'Spot on! Find the radius 8 ÷ 2 = 4 cm first, then 4 × 4 × 3.14 = 50.24 cm².')
              }
            ],
            explain: bi('Công thức diện tích dùng bán kính r = d : 2, không thay trực tiếp đường kính d.', 'The area formula uses radius r = d ÷ 2, not diameter d directly.')
          },
          {
            id: 'p-which-job',
            type: 'mcq',
            kind: 'connect',
            prompt: bi('Trường có một bồn hoa hình tròn. Việc nào cần tính diện tích của bồn?', 'A school has a round flower bed. Which job needs the area of the bed?'),
            figure: {
              svg: svgBed,
              alt: bi('Bồn hoa hình tròn có viền gạch và hoa mọc bên trong', 'A round flower bed with a brick rim and flowers growing inside')
            },
            options: [
              {
                text: bi('Rào quanh mép bồn', 'Fencing round the rim'),
                correct: false,
                feedback: bi('Hàng rào chạy dọc theo mép bồn. Đó là độ dài một vòng.', 'The fence follows the rim. That is a length all the way round.')
              },
              {
                text: bi('Trồng cỏ phủ kín bồn', 'Covering the bed with grass'),
                correct: true,
                feedback: bi('Đúng rồi! Cỏ phủ kín mặt bồn nên cần tính diện tích.', 'Correct! Grass covers the whole surface, so you need the area.')
              },
              {
                text: bi('Căng dây ngang qua tâm', 'A string across the centre'),
                correct: false,
                feedback: bi('Sợi dây ngang qua tâm chỉ là một đoạn thẳng. Đó là đường kính.', 'A string across the centre is just one segment. That is the diameter.')
              }
            ],
            explain: bi('Phủ kín bề mặt thì tính diện tích. Đi một vòng quanh mép thì tính chu vi.', 'Covering a surface needs area. Going once round the rim needs circumference.')
          },
          {
            id: 'p-whatif-double',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi(
              'Hình tròn có bán kính 2 cm. Nếu tăng bán kính lên gấp đôi thành 4 cm thì diện tích gấp lên mấy lần?',
              'A circle has a 2 cm radius. If the radius doubles to 4 cm, how many times bigger is the area?'
            ),
            figure: {
              svg: svgDoubleR,
              alt: bi('Hai hình tròn có bán kính 2 cm và 4 cm đặt cạnh nhau', 'Two circles with radii 2 cm and 4 cm side by side')
            },
            options: [
              {
                text: bi('Gấp 4 lần', '4 times'),
                correct: true,
                feedback: bi('Đúng rồi! Từ 2 × 2 × 3,14 = 12,56 cm² lên 4 × 4 × 3,14 = 50,24 cm², gấp đúng 4 lần.', 'Correct! From 2 × 2 × 3.14 = 12.56 cm² to 4 × 4 × 3.14 = 50.24 cm², exactly 4 times bigger.')
              },
              {
                text: bi('Gấp 2 lần', '2 times'),
                correct: false,
                feedback: bi('Chu vi mới gấp 2 lần. Con thử tính diện tích từng hình rồi so sánh.', 'It is the circumference that doubles. Work out both areas and compare them.')
              },
              {
                text: bi('Gấp 8 lần', '8 times'),
                correct: false,
                feedback: bi('Con đã nhân 2 ba lần. Công thức diện tích có mấy lần r?', 'You multiplied by 2 three times. How many times does r appear in the area formula?')
              }
            ],
            explain: bi('Khi bán kính gấp 2 lần thì r × r gấp 2 × 2 = 4 lần, nên diện tích gấp 4 lần.', 'Doubling r multiplies r × r by 2 × 2 = 4, so the area becomes 4 times bigger.')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con dùng chu vi và diện tích hình tròn cho hai việc ngoài đời.',
          'Now use circumference and area for two real-life jobs.'
        ),
        questions: [
          {
            id: 'a-pizza',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Cùng một giá: 1 bánh pizza đường kính 20 cm hoặc 2 bánh đường kính 10 cm. Bánh dày như nhau. Bên nào nhiều bánh hơn?', 'For the same price: 1 pizza 20 cm across or 2 pizzas 10 cm across, equally thick. Which gives more pizza?'),
            figure: {
              svg: svgPizza,
              alt: bi('Một bánh pizza đường kính 20 cm bên trái, hai bánh đường kính 10 cm bên phải', 'One pizza 20 cm across on the left and two pizzas 10 cm across on the right')
            },
            options: [
              {
                text: bi('1 bánh 20 cm', '1 pizza of 20 cm'),
                correct: true,
                feedback: bi('Đúng rồi! Bánh lớn có 10 × 10 × 3,14 = 314 cm², hai bánh nhỏ chỉ có 157 cm².', 'Correct! The big one has 10 × 10 × 3.14 = 314 cm²; the two small ones have only 157 cm².')
              },
              {
                text: bi('2 bánh 10 cm', '2 pizzas of 10 cm'),
                correct: false,
                feedback: bi('Hai bánh không có nghĩa là nhiều hơn. Con tính diện tích mặt bánh từng bên nhé.', 'Two pizzas are not always more. Work out the area on each side.')
              },
              {
                text: bi('Hai bên bằng nhau', 'Both are the same'),
                correct: false,
                feedback: bi('Cộng hai đường kính thì bằng nhau. Nhưng lượng bánh tính theo diện tích.', 'The diameters do add up to the same. But the amount of pizza depends on area.')
              }
            ],
            explain: bi('Bánh lớn: 10 × 10 × 3,14 = 314 cm². Hai bánh nhỏ: 5 × 5 × 3,14 × 2 = 157 cm².', 'Big pizza: 10 × 10 × 3.14 = 314 cm². Two small ones: 5 × 5 × 3.14 × 2 = 157 cm².')
          },
          {
            id: 'a-wheel-turns',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Bánh xe đạp có đường kính 60 cm lăn 10 vòng. Xe đi được khoảng bao nhiêu mét?', 'A bicycle wheel 60 cm across makes 10 full turns. About how many metres does the bike travel?'),
            figure: {
              svg: svgBike,
              alt: bi('Bánh xe đạp có đường kính 60 cm', 'Bicycle wheel with diameter 60 cm')
            },
            options: [
              {
                text: bi('1,884 m', '1.884 m'),
                correct: false,
                feedback: bi('Đó mới là quãng đường của một vòng. Con xem lại bánh xe lăn mấy vòng.', 'That is the distance for one turn. Check how many turns the wheel makes.')
              },
              {
                text: bi('9,42 m', '9.42 m'),
                correct: false,
                feedback: bi('Con đã lấy bán kính nhân 3,14. Một vòng lăn dài bằng cả chu vi.', 'You multiplied the radius by 3.14. One turn is as long as the whole circumference.')
              },
              {
                text: bi('18,84 m', '18.84 m'),
                correct: true,
                feedback: bi('Đúng rồi! Mười vòng dài 188,4 × 10 = 1 884 cm = 18,84 m.', 'Correct! Ten turns make 188.4 × 10 = 1 884 cm = 18.84 m.')
              }
            ],
            explain: bi('Một vòng: 60 × 3,14 = 188,4 cm. Mười vòng: 1 884 cm = 18,84 m.', 'One turn: 60 × 3.14 = 188.4 cm. Ten turns: 1 884 cm = 18.84 m.')
          }
        ],
        mission: bi(
          'Ở nhà, con quấn sợi dây quanh miệng một chiếc cốc tròn rồi đo độ dài sợi dây và đường kính miệng cốc. Chia hai số đo xem có gần 3,14 không nhé.',
          'At home, wrap string round a mug rim, then measure the string and the rim diameter. Divide them to see if the result is close to 3.14.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-rad-diam',
            front: bi('Đường kính dài gấp mấy lần bán kính?', 'How many times the radius is the diameter?'),
            back: bi('Đường kính luôn dài gấp đôi bán kính: d = r × 2.', 'The diameter is always twice the radius: d = r × 2.')
          },
          {
            id: 'r-circ',
            front: bi('Muốn tính chu vi hình tròn ta làm thế nào?', 'How do you find the circumference of a circle?'),
            back: bi('Lấy đường kính nhân 3,14: C = d × 3,14 = r × 2 × 3,14 (gần đúng).', 'Multiply the diameter by 3.14: C = d × 3.14 = r × 2 × 3.14 (roughly).')
          },
          {
            id: 'r-area',
            front: bi('Muốn tính diện tích hình tròn ta làm thế nào?', 'How do you find the area of a circle?'),
            back: bi('Lấy bán kính nhân bán kính rồi nhân 3,14: S = r × r × 3,14.', 'Multiply radius by radius, then by 3.14: S = r × r × 3.14.')
          },
          {
            id: 'r-units',
            front: bi('Chu vi và diện tích hình tròn khác nhau ở đơn vị nào?', 'How do the units of circumference and area differ?'),
            back: bi('Chu vi đo độ dài viền (cm, dm, m); diện tích đo phần mặt bên trong (cm², dm², m²).', 'Circumference measures edge length (cm, dm, m); area measures inside surface (cm², dm², m²).')
          },
          {
            id: 'r-double',
            front: bi('Bán kính gấp đôi thì chu vi và diện tích đổi thế nào?', 'If the radius doubles, how do circumference and area change?'),
            back: bi('Chu vi gấp 2 lần, còn diện tích gấp 2 × 2 = 4 lần.', 'Circumference doubles, while area becomes 2 × 2 = 4 times bigger.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
