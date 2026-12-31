/* CHỜ ĐỐI CHIẾU SGK
 * m4-bar-charts — Biểu đồ cột: đọc nhanh, so nhanh (Toán 4 · Thống kê).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#b45309', PURPLE = '#7c3aed', RED = '#dc2626';
  var BAR_COLORS = ['#0284c7', '#16a34a', '#d97706', '#7c3aed'];

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 23, weight: 800, fill: fill || INK }; }

  /** Reusable vertical bar chart renderer (viewBox width 400). Bars are strictly proportional to value. */
  function barChartSvg(cfg) {
    var H = cfg.height || 268;
    var axisX = cfg.axisX || 68, baseY = cfg.baseY || 198, topY = cfg.topY || 44;
    var plotH = baseY - topY;
    var maxV = cfg.max, step = cfg.step;
    var ticks = cfg.ticks || (function () {
      var arr = [];
      for (var v = 0; v <= maxV; v += step) arr.push(v);
      return arr;
    })();
    var s = '';
    if (cfg.titleVi && cfg.titleEn) {
      s += T(226, 26, cfg.titleVi, cfg.titleEn, { size: 23, weight: 800, fill: INK, enSize: 18 });
    }
    ticks.forEach(function (v) {
      var y = +(baseY - v * plotH / maxV).toFixed(1);
      s += '<line class="grid-line" x1="' + axisX + '" y1="' + y + '" x2="386" y2="' + y + '" stroke="' + (v === 0 ? '#334155' : '#cbd5e1') + '" stroke-width="' + (v === 0 ? 2.5 : 1.5) + '"' + (v === 0 ? '' : ' stroke-dasharray="4 4"') + '/>';
      s += '<text class="axis-num" x="' + (axisX - 8) + '" y="' + (+(y + 8).toFixed(1)) + '" text-anchor="end" font-size="23" font-weight="700" fill="' + INK + '">' + v + '</text>';
    });
    s += '<line x1="' + axisX + '" y1="' + (topY - 6) + '" x2="' + axisX + '" y2="' + baseY + '" stroke="#334155" stroke-width="2.5"/>';

    var n = cfg.bars.length;
    var plotW = 380 - (axisX + 16);
    var slot = plotW / n;
    var barW = Math.min(46, Math.floor(slot * 0.54));
    cfg.bars.forEach(function (b, i) {
      var bh = +(b.v * plotH / maxV).toFixed(1);
      var bx = +(axisX + 16 + i * slot + (slot - barW) / 2).toFixed(1);
      var by = +(baseY - bh).toFixed(1);
      s += '<g class="obj-bar"><rect class="bar-rect" x="' + bx + '" y="' + by + '" width="' + barW + '" height="' + bh + '" rx="4" fill="' + (b.color || BAR_COLORS[i % BAR_COLORS.length]) + '"/></g>';
      if (b.guide) {
        s += '<line class="guide-line" x1="' + axisX + '" y1="' + by + '" x2="' + bx + '" y2="' + by + '" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="5 3"/>';
      }
      var cx = +(bx + barW / 2).toFixed(1);
      if (b.vi === b.en) {
        s += '<text x="' + cx + '" y="' + (baseY + 28) + '" text-anchor="middle" font-size="23" font-weight="700" fill="' + INK + '">' + b.vi + '</text>';
      } else {
        s += T(cx, baseY + 26, b.vi, b.en, { size: 23, weight: 700, fill: INK, enSize: 18 });
      }
    });
    return card(s, H);
  }

  /* ---------- Hook: Chậu sen đá (step 10, Tổ 2 = 30) ---------- */
  var figHook = barChartSvg({
    height: 274, topY: 66, baseY: 202, max: 40, step: 10,
    titleVi: 'Chậu sen đá', titleEn: 'Succulent pots',
    bars: [
      { vi: 'Tổ 1', en: 'Team 1', v: 20 },
      { vi: 'Tổ 2', en: 'Team 2', v: 30, color: '#ea580c' },
      { vi: 'Tổ 3', en: 'Team 3', v: 10 }
    ]
  });

  /* ---------- Chain (4 items): Bóng bàn (step 10: 20, 35, 40) ---------- */
  var picParts = barChartSvg({
    height: 274, topY: 66, baseY: 202, max: 40, step: 10,
    titleVi: 'Quả bóng bàn', titleEn: 'Ping-pong balls',
    bars: [
      { vi: 'Hộp A', en: 'Box A', v: 20 },
      { vi: 'Hộp B', en: 'Box B', v: 40 },
      { vi: 'Hộp C', en: 'Box C', v: 10 }
    ]
  });

  var picGuide = barChartSvg({
    height: 274, topY: 66, baseY: 202, max: 40, step: 10,
    titleVi: 'Gióng ngang sang trục', titleEn: 'Read across to axis',
    bars: [
      { vi: 'Hộp A', en: 'Box A', v: 20, guide: true },
      { vi: 'Hộp B', en: 'Box B', v: 40 },
      { vi: 'Hộp C', en: 'Box C', v: 10 }
    ]
  });

  var picMidway = barChartSvg({
    height: 274, topY: 66, baseY: 202, max: 40, step: 10,
    titleVi: 'Đỉnh giữa hai vạch', titleEn: 'Between two ticks',
    bars: [
      { vi: 'Hộp A', en: 'Box A', v: 20 },
      { vi: 'Hộp B', en: 'Box B', v: 35, guide: true, color: '#ea580c' },
      { vi: 'Hộp C', en: 'Box C', v: 10 }
    ]
  });

  /** Trục nhỏ có một cột cao đúng 3 vạch: cùng chiều cao, khác vạch chia. */
  function threeTicks(x, step, col) {
    var s = '';
    for (var k = 0; k <= 3; k++) {
      s += '<line x1="' + x + '" y1="' + (166 - k * 32) + '" x2="' + (x + 106) + '" y2="' + (166 - k * 32) + '" stroke="' + (k ? '#cbd5e1' : '#334155') + '" stroke-width="' + (k ? 1.5 : 2.5) + '"/>' +
        '<text x="' + (x - 8) + '" y="' + (174 - k * 32) + '" text-anchor="end" font-size="23" font-weight="700" fill="' + INK + '">' + k * step + '</text>';
    }
    return s + '<line x1="' + x + '" y1="64" x2="' + x + '" y2="166" stroke="#334155" stroke-width="2.5"/><rect x="' + (x + 32) + '" y="70" width="44" height="96" rx="4" fill="' + col + '"/>';
  }
  var picScale = card(T(118, 28, 'Mỗi vạch 2', 'Step of 2', { size: 23, weight: 800, fill: BLUE, enSize: 18 }) + threeTicks(66, 2, BLUE) +
    T(308, 28, 'Mỗi vạch 10', 'Step of 10', { size: 23, weight: 800, fill: AMBER, enSize: 18 }) + threeTicks(256, 10, AMBER), 188);

  /* ---------- Question figures ---------- */
  // c1: Chậu hoa mười giờ (step 20, Tổ 2 = 90, midway 80–100)
  var figC1 = barChartSvg({
    height: 274, topY: 66, baseY: 202, max: 100, step: 20,
    titleVi: 'Chậu hoa mười giờ', titleEn: 'Moss rose pots',
    bars: [
      { vi: 'Tổ 1', en: 'Team 1', v: 40 },
      { vi: 'Tổ 2', en: 'Team 2', v: 90, color: '#ea580c' },
      { vi: 'Tổ 3', en: 'Team 3', v: 80 },
      { vi: 'Tổ 4', en: 'Team 4', v: 60 }
    ]
  });

  // c2: Bánh ít lá gai (mỗi vạch 50; Trưa 250, Sáng 50)
  var figC2 = barChartSvg({
    height: 278, topY: 66, baseY: 206, max: 250, step: 50,
    titleVi: 'Bánh ít lá gai', titleEn: 'Rice cakes sold',
    bars: [
      { vi: 'Sáng', en: 'AM', v: 50 },
      { vi: 'Trưa', en: 'Noon', v: 250, color: '#16a34a' },
      { vi: 'Chiều', en: 'PM', v: 150 },
      { vi: 'Tối', en: 'Eve', v: 100 }
    ]
  });

  // p1: Lượt mượn sách thư viện (step 20, max 120: T2=60, T3=40, T4=120, T5=80 -> T2+T4 = 180)
  var figP1 = barChartSvg({
    height: 278, topY: 66, baseY: 206, max: 120, step: 20,
    titleVi: 'Lượt mượn sách', titleEn: 'Book loans',
    bars: [
      { vi: 'T2', en: 'Mon', v: 60 },
      { vi: 'T3', en: 'Tue', v: 40 },
      { vi: 'T4', en: 'Wed', v: 120 },
      { vi: 'T5', en: 'Thu', v: 80 }
    ]
  });

  // p2: Find-error — two side-by-side charts of Thiệp chúc mừng: 4A (step 10, max 50, val 40) vs 4B (step 20, max 100, val 60)
  var figP2 = (function () {
    var s = '';
    var baseY = 190, topY = 66, plotH = baseY - topY;
    // Left chart: 4A (step 10, max 50)
    s += T(106, 28, 'Lớp 4A', 'Class 4A', { size: 23, weight: 800, fill: BLUE, enSize: 18 });
    [0, 10, 20, 30, 40, 50].forEach(function (v) {
      var y = +(baseY - v * plotH / 50).toFixed(1);
      s += '<line x1="48" y1="' + y + '" x2="176" y2="' + y + '" stroke="' + (v === 0 ? '#334155' : '#cbd5e1') + '" stroke-width="' + (v === 0 ? 2 : 1.2) + '"/>';
      if (v % 20 === 0) s += '<text x="42" y="' + (+(y + 8).toFixed(1)) + '" text-anchor="end" font-size="23" font-weight="700" fill="' + INK + '">' + v + '</text>';
    });
    s += '<line x1="48" y1="62" x2="48" y2="' + baseY + '" stroke="#334155" stroke-width="2"/>';
    var hA = +(40 * plotH / 50).toFixed(1);
    s += '<g class="obj-bar"><rect x="92" y="' + (+(baseY - hA).toFixed(1)) + '" width="44" height="' + hA + '" rx="4" fill="' + BLUE + '"/></g>';
    s += T(114, 218, 'Thiệp', 'Cards', { size: 23, weight: 700, fill: INK, enSize: 18 });

    // Right chart: 4B (step 20, max 100)
    s += T(306, 28, 'Lớp 4B', 'Class 4B', { size: 23, weight: 800, fill: AMBER, enSize: 18 });
    [0, 20, 40, 60, 80, 100].forEach(function (v) {
      var y = +(baseY - v * plotH / 100).toFixed(1);
      s += '<line x1="248" y1="' + y + '" x2="380" y2="' + y + '" stroke="' + (v === 0 ? '#334155' : '#cbd5e1') + '" stroke-width="' + (v === 0 ? 2 : 1.2) + '"/>';
      if (v % 40 === 0) s += '<text x="242" y="' + (+(y + 8).toFixed(1)) + '" text-anchor="end" font-size="23" font-weight="700" fill="' + INK + '">' + v + '</text>';
    });
    s += '<line x1="248" y1="62" x2="248" y2="' + baseY + '" stroke="#334155" stroke-width="2"/>';
    var hB = +(60 * plotH / 100).toFixed(1);
    s += '<g class="obj-bar"><rect x="292" y="' + (+(baseY - hB).toFixed(1)) + '" width="44" height="' + hB + '" rx="4" fill="' + AMBER + '"/></g>';
    s += T(314, 218, 'Thiệp', 'Cards', { size: 23, weight: 700, fill: INK, enSize: 18 });
    return card(s, 260);
  })();

  // p3: What-if — Cây xanh ở trường (step 5, max 25: Phượng 15, Sấu 25, Bàng 20)
  var figP3 = barChartSvg({
    height: 274, topY: 66, baseY: 202, max: 25, step: 5,
    titleVi: 'Cây xanh ở trường', titleEn: 'School trees',
    bars: [
      { vi: 'Phượng', en: 'Flame', v: 15 },
      { vi: 'Sấu', en: 'Sau', v: 25 },
      { vi: 'Bàng', en: 'Bang', v: 20 }
    ]
  });

  // p4: What chart does NOT tell — Chai nhựa thu gom (step 50, max 250: 4A=150, 4B=100, 4C=250, 4D=200)
  var figP4 = barChartSvg({
    height: 274, topY: 66, baseY: 202, max: 250, step: 50,
    titleVi: 'Chai nhựa thu gom', titleEn: 'Plastic bottles',
    bars: [
      { vi: '4A', en: '4A', v: 150 },
      { vi: '4B', en: '4B', v: 100 },
      { vi: '4C', en: '4C', v: 250 },
      { vi: '4D', en: '4D', v: 200 }
    ]
  });

  // a1: Connect to Grade 3 data tables — Lượng mưa (mm)
  var figA1 = (function () {
    var s = T(200, 28, 'Lượng mưa (mm)', 'Rainfall (mm)', { size: 23, weight: 800, fill: INK, enSize: 18 });
    s += '<rect x="16" y="64" width="368" height="162" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>';
    s += '<line x1="16" y1="142" x2="384" y2="142" stroke="#334155" stroke-width="2"/>';
    [108, 200, 292].forEach(function (x) {
      s += '<line x1="' + x + '" y1="64" x2="' + x + '" y2="226" stroke="#94a3b8" stroke-width="1.5"/>';
    });
    var cols = [['T5', 'May', '100'], ['T6', 'Jun', '250'], ['T7', 'Jul', '450'], ['T8', 'Aug', '200']];
    cols.forEach(function (c, i) {
      var cx = 62 + i * 92;
      s += T(cx, 96, c[0], c[1], { size: 23, weight: 700, fill: BLUE, enSize: 18 });
      s += '<text x="' + cx + '" y="194" text-anchor="middle" font-size="23" font-weight="800" fill="' + INK + '">' + c[2] + '</text>';
    });
    return card(s, 244);
  })();

  // a2: Real-world decision — Lượt khách tham quan nhà truyền thống (step 100, max 500: T6=150, T7=450, CN=350, T2=50 -> T7 - T2 = 400)
  var figA2 = barChartSvg({
    height: 278, topY: 66, baseY: 206, max: 500, step: 100,
    titleVi: 'Khách tham quan', titleEn: 'Museum visitors',
    bars: [
      { vi: 'T6', en: 'Fri', v: 150 },
      { vi: 'T7', en: 'Sat', v: 450, color: '#16a34a' },
      { vi: 'CN', en: 'Sun', v: 350 },
      { vi: 'T2', en: 'Mon', v: 50 }
    ]
  });

  /* ---------- Summary 4-box map & 4 key-point drawings ---------- */
  function miniBar(x, y, w, h, col) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + col + '"/>';
  }
  var kp1Svg = card('<line x1="60" y1="128" x2="340" y2="128" stroke="#334155" stroke-width="3"/><line x1="60" y1="30" x2="60" y2="128" stroke="#334155" stroke-width="3"/>' +
    miniBar(90, 78, 44, 50, '#0284c7') + miniBar(174, 42, 44, 86, '#16a34a') + miniBar(258, 92, 44, 36, '#d97706') +
    T(200, 160, 'Cột cao hơn → số lớn hơn', 'Taller bar → bigger number', { size: 23, weight: 700, fill: INK, enSize: 18 }), 200);

  var kp2Svg = card('<line x1="80" y1="128" x2="320" y2="128" stroke="#334155" stroke-width="3"/><line x1="80" y1="32" x2="80" y2="128" stroke="#334155" stroke-width="3"/>' +
    '<line x1="80" y1="68" x2="176" y2="68" stroke="' + RED + '" stroke-width="3" stroke-dasharray="5 3"/>' +
    miniBar(176, 68, 56, 60, '#ea580c') +
    '<text x="68" y="76" text-anchor="end" font-size="23" font-weight="800" fill="' + RED + '">15</text>' +
    T(200, 160, 'Gióng ngang sang trục', 'Read across to axis', { size: 23, weight: 700, fill: INK, enSize: 18 }), 200);

  var kp3Svg = card(T(118, 28, 'Mỗi vạch 5', 'Step of 5', { size: 23, weight: 800, fill: BLUE, enSize: 18 }) + threeTicks(66, 5, BLUE) +
    T(308, 28, 'Mỗi vạch 20', 'Step of 20', { size: 23, weight: 800, fill: AMBER, enSize: 18 }) + threeTicks(256, 20, AMBER), 188);

  var kp4Svg = card('<line x1="34" y1="120" x2="186" y2="120" stroke="#334155" stroke-width="3"/>' + miniBar(50, 70, 34, 50, '#0284c7') + miniBar(94, 36, 34, 84, '#16a34a') + miniBar(138, 88, 34, 32, '#d97706') +
    '<circle cx="300" cy="76" r="42" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/><text x="300" y="96" text-anchor="middle" font-size="56" font-weight="800" fill="' + RED + '">?</text>' +
    T(110, 152, 'Có ghi số', 'Shows numbers', { size: 23, weight: 700, fill: GREEN, enSize: 18 }) +
    T(300, 152, 'Không ghi lí do', 'No reasons', { size: 23, weight: 700, fill: RED, enSize: 18 }), 196);

  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10, y: 12, col: BLUE, bg: '#e0f2fe', vi: '1. Cột cao', en: '1. Taller bar', v2: 'số lớn hơn', e2: 'bigger number' },
      { x: 204, y: 12, col: AMBER, bg: '#fef3c7', vi: '2. Xem vạch', en: '2. Check scale', v2: '2, 5, 10, 20', e2: '2, 5, 10, 20' },
      { x: 10, y: 214, col: GREEN, bg: '#dcfce7', vi: '3. Gióng trục', en: '3. Read across', v2: 'tới trục số', e2: 'to the axis' },
      { x: 204, y: 214, col: PURPLE, bg: '#f3e8ff', vi: '4. So và tính', en: '4. Compare', v2: 'chỉ đọc số', e2: 'read data only' }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 52, b.vi, b.en, { size: 22, weight: 800, fill: b.col, enSize: 18 });
      if (b.v2 === b.e2) {
        s += '<text x="' + (b.x + 93) + '" y="' + (b.y + 144) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + b.v2 + '</text>';
      } else {
        s += T(b.x + 93, b.y + 132, b.v2, b.e2, { size: 22, weight: 700, fill: INK, enSize: 18 });
      }
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-bar-charts',
    version: 1,
    minutes: 25,
    summary: q('Đọc nhanh, so nhanh các số liệu bằng biểu đồ cột và chú ý vạch chia trên trục.',
      'Read and compare data quickly with bar charts, always checking the axis scale.'),

    terms: [
      { vi: 'biểu đồ cột', en: 'bar chart', note: q('biểu đồ dùng các cột cao thấp để biểu diễn số liệu', 'a chart using bars of different heights to show data') },
      { vi: 'trục ghi số', en: 'number axis', note: q('đường thẳng có các vạch và số để đọc chiều cao cột', 'the line with ticks and numbers for reading bar heights') },
      { vi: 'vạch chia', en: 'scale step', note: q('giá trị ứng với mỗi khoảng giữa hai vạch liền nhau', 'the value that each tick interval stands for') },
      { vi: 'nhãn cột', en: 'bar label', note: q('tên ghi dưới mỗi cột cho biết cột đó nói về đối tượng nào', 'the name under each bar showing what it stands for') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Biểu đồ cột Toán 4 (tiếng Việt)', 'Grade 4 bar charts (Vietnamese)'),
        url: search('Biểu đồ cột Toán lớp 4 Kết nối tri thức') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đọc biểu đồ cột (tiếng Anh)', 'Reading bar charts for kids (English)'),
        url: search('reading bar charts scale for kids primary maths') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Lớp 4A vẽ biểu đồ số chậu sen đá của ba tổ. Bạn thấy cột Tổ 2 cao đúng 3 vạch nên đoán là 3 chậu.',
          'Class 4A draws a bar chart of succulent pots for three teams. A friend counts 3 ticks on Team 2 and guesses 3 pots.'),
        figure: { svg: figHook, alt: q('Biểu đồ cột Chậu sen đá. Trục dọc chia mỗi vạch 10 từ 0 đến 40. Cột Tổ 1 tới vạch 20, cột Tổ 2 tới vạch 30, cột Tổ 3 tới vạch 10.', 'Bar chart of succulent pots. Vertical axis goes from 0 to 40 in steps of 10. Team 1 reaches 20, Team 2 reaches 30, Team 3 reaches 10.') },
        prompt: q('Theo biểu đồ, Tổ 2 trồng bao nhiêu chậu sen đá?', 'From the chart, how many succulent pots did Team 2 grow?'),
        options: [
          { text: q('3 chậu sen đá', '3 succulent pots') },
          { text: q('30 chậu sen đá', '30 succulent pots') },
          { text: q('10 chậu sen đá', '10 succulent pots') }
        ],
        answer: 1,
        reveal: q('Mỗi vạch trên trục ứng với 10 chậu chứ không phải 1 chậu. Đỉnh cột Tổ 2 ngang số 30, nên Tổ 2 trồng 30 chậu sen đá.',
          'Each tick on the axis stands for 10 pots, not 1. Team 2 reaches the 30 line, so Team 2 grew 30 pots.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Xưởng dựng cột:** chỉnh chiều cao các cột cho khớp bảng số liệu, rồi sang **Đoán trước** để so hai cách chia vạch.',
          '**Bar builder:** match each bar height to the table, then switch to **Predict** to compare two different scales.'),
        widget: 'm4-bar-charts/build',
        tasks: [
          { id: 't-build-small', auto: true, text: q('Dựng đúng biểu đồ ở bảng **Vạch 2** hoặc **Vạch 5** rồi bấm **Kiểm tra**.', 'Build the chart for **Step 2** or **Step 5** and press **Check**.') },
          { id: 't-build-large', auto: true, text: q('Dựng đúng biểu đồ ở bảng **Vạch 10** hoặc **Vạch 20** rồi bấm **Kiểm tra**.', 'Build the chart for **Step 10** or **Step 20** and press **Check**.') },
          { id: 't-predict', auto: true, text: q('Mở **Đoán trước**: đoán xem hai biểu đồ vạch 5 và vạch 20 trông thế nào, rồi xem hình.', 'Open **Predict**: guess how the step 5 and step 20 charts will look, then check.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Cách đọc đúng một biểu đồ cột', 'How to read a bar chart properly'), items: [
            { svg: picParts, alt: q('Biểu đồ cột Quả bóng bàn gồm tên biểu đồ, trục dọc từ 0 đến 40 mỗi vạch 10, và nhãn Hộp A, Hộp B, Hộp C.', 'Bar chart of ping-pong balls showing title, vertical axis from 0 to 40 in steps of 10, and labels Box A, Box B, Box C.'),
              text: q('Có tên, trục số và nhãn cột. Cột cao hơn là số lớn hơn.', 'A chart has a title, number axis and labels. Taller means larger.') },
            { svg: picGuide, alt: q('Đường nét đứt ngang từ đỉnh cột Hộp A gióng sang số 20 trên trục dọc.', 'A dashed horizontal line runs from the top of Box A to 20 on the axis.'),
              text: q('Muốn đọc số, gióng ngang từ đỉnh cột sang trục số.', 'To read a bar, trace horizontally from its top to the axis.') },
            { svg: picMidway, alt: q('Đỉnh cột Hộp B nằm chính giữa vạch 30 và vạch 40 trên trục dọc.', 'The top of Box B sits midway between the 30 and 40 ticks.'),
              text: q('Đỉnh nằm giữa hai vạch thì ứng với số ở giữa hai vạch đó.', 'A bar top midway between two ticks stands for the number between them.') },
            { svg: picScale, alt: q('Hai cột cao bằng nhau, cùng 3 vạch. Trục mỗi vạch 2 thì cột tới 6, trục mỗi vạch 10 thì cột tới 30.', 'Two bars of equal height, both 3 ticks. With a step of 2 the bar reaches 6; with a step of 10 it reaches 30.'),
              text: q('Trước khi đọc, luôn xem mỗi vạch trên trục ứng với bao nhiêu.', 'Before reading, always check how much each tick stands for.') }
          ] },

          { type: 'text', text: q('Mỗi biểu đồ có cách chia riêng: mỗi vạch là 2, 5, 10, 20 hay 50.',
            'Each chart has its own step: one tick may be 2, 5, 10, 20 or 50.') },

          { type: 'check', question: { id: 'm4bc-c1', type: 'mcq',
            prompt: q('Nhìn biểu đồ chậu hoa mười giờ, Tổ 2 trồng được bao nhiêu chậu?',
              'Looking at the moss rose pots chart, how many pots did Team 2 grow?'),
            figure: { svg: figC1, alt: q('Biểu đồ cột Chậu hoa mười giờ. Trục dọc từ 0 đến 100, mỗi vạch 20. Cột Tổ 1 ngang 40, cột Tổ 2 nằm giữa 80 và 100, cột Tổ 3 ngang 80, cột Tổ 4 ngang 60.', 'Bar chart of moss rose pots. Axis 0 to 100 in steps of 20. Team 1 is at 40, Team 2 is midway between 80 and 100, Team 3 is at 80, Team 4 is at 60.') },
            options: [
              { text: q('85 chậu hoa', '85 flower pots'), feedback: q('Con xem lại khoảng giữa hai vạch liền nhau trên trục ứng với bao nhiêu chậu.', 'Check how many pots sit between two neighbouring ticks on the axis.') },
              { text: q('90 chậu hoa', '90 flower pots'), correct: true, feedback: q('Đúng rồi. Mỗi vạch ứng với 20, nên giữa 80 và 100 là 90 chậu.', 'Right. Each tick is 20, so halfway between 80 and 100 is 90 pots.') },
              { text: q('80 chậu hoa', '80 flower pots'), feedback: q('Con gióng ngang từ đỉnh cột Tổ 2 sang trục: đỉnh cột cao hơn vạch 80 một chút.', 'Trace across from Team 2: the bar top sits higher than the 80 tick.') }
            ],
            explain: q('Trục chia mỗi vạch 20. Đỉnh cột Tổ 2 nằm chính giữa vạch 80 và 100, nên số chậu là 90.',
              'The axis uses steps of 20. Team 2 sits halfway between 80 and 100, which is 90 pots.') } },

          { type: 'callout', kind: 'myth', text: q('**“Cứ đếm vạch là ra số.”** Sai rồi! Cùng 3 vạch, nếu mỗi vạch là 5 thì ứng với 15, còn mỗi vạch là 20 thì ứng với 60.',
            '**“Just count the ticks to get the number.”** Wrong! Three ticks high means 15 when the step is 5, but 60 when the step is 20.') },

          { type: 'check', question: { id: 'm4bc-c2', type: 'mcq',
            prompt: q('Theo biểu đồ bán bánh ít lá gai, buổi trưa bán nhiều hơn buổi sáng bao nhiêu chiếc?',
              'From the rice cakes chart, how many more cakes were sold at noon than in the morning?'),
            figure: { svg: figC2, alt: q('Biểu đồ cột Bánh ít lá gai. Trục dọc từ 0 đến 250, mỗi vạch 50. Sáng ngang 50, Trưa ngang 250, Chiều ngang 150, Tối ngang 100.', 'Bar chart of rice cakes sold. Axis 0 to 250 in steps of 50. Morning 50, Noon 250, Afternoon 150, Evening 100.') },
            options: [
              { text: q('200 chiếc bánh', '200 rice cakes'), correct: true, feedback: q('Chính xác. Buổi trưa bán 250 chiếc, buổi sáng bán 50 chiếc; 250 − 50 = 200 chiếc.', 'Exactly. Noon sold 250 and morning sold 50; 250 − 50 = 200 cakes.') },
              { text: q('4 chiếc bánh', '4 rice cakes'), feedback: q('Con đếm số khoảng vạch rồi. Hãy xem mỗi vạch trên trục ứng với mấy chiếc bánh.', 'You counted the tick spaces. Check how many cakes each tick represents.') },
              { text: q('300 chiếc bánh', '300 rice cakes'), feedback: q('Đề hỏi nhiều hơn bao nhiêu, không phải cộng cả hai buổi lại với nhau.', 'The question asks how many more, not the total of both times.') }
            ],
            explain: q('Buổi trưa bán 250 chiếc, buổi sáng bán 50 chiếc. Buổi trưa bán nhiều hơn 250 − 50 = 200 chiếc.',
              'Noon sold 250 and morning sold 50. Noon sold 250 − 50 = 200 more cakes.') } },

          { type: 'callout', kind: 'tip', text: q('Biểu đồ cột giúp ta so nhanh, tìm hơn kém và tính tổng. Nhưng biểu đồ chỉ nói điều nó ghi, không tự giải thích vì sao.',
            'Bar charts help you compare, find differences and add totals fast. Yet a chart only shows recorded numbers, not the reason why.') }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô tóm tắt bài: 1. Cột cao hơn là số lớn hơn; 2. Xem vạch chia 2, 5, 10, 20 trước khi đọc; 3. Gióng ngang từ đỉnh cột tới trục số; 4. So sánh và tính toán, không đoán lí do biểu đồ không ghi.',
            '4-box summary: 1. Taller bar means bigger number; 2. Check the scale (2, 5, 10, 20) first; 3. Read horizontally to the axis; 4. Compare and calculate, do not guess reasons not shown.'),
          caption: q('Bốn điều cần nhớ khi đọc biểu đồ cột.', 'Four key points for reading bar charts.') },
        keyPoints: [
          { svg: kp1Svg, alt: q('Ba cột cao thấp khác nhau trên cùng trục số.', 'Three bars of different heights on the same axis.'),
            text: q('Cột cao hơn ứng với số lớn hơn.', 'A taller bar shows a bigger number.') },
          { svg: kp2Svg, alt: q('Gióng ngang từ đỉnh cột sang trục số.', 'Tracing horizontally from bar top to the axis.'),
            text: q('Gióng ngang đỉnh cột sang trục số.', 'Trace from the bar top to the axis.') },
          { svg: kp3Svg, alt: q('Hai cột cao bằng nhau nhưng một cột là 15, một cột là 60 vì vạch chia khác nhau.', 'Two equal bars, but one means 15 and the other 60 because the steps differ.'),
            text: q('Luôn xem vạch chia trước khi đọc.', 'Always check the scale before reading.') },
          { svg: kp4Svg, alt: q('Bên trái là ba cột cho đọc số. Bên phải là dấu hỏi: biểu đồ không ghi lí do.', 'Left: three bars that show numbers. Right: a question mark, as a chart gives no reasons.'),
            text: q('Biểu đồ không tự nói lí do.', 'A chart does not state reasons why.') }
        ],
        links: [
          { lesson: 'm3-data-tables', note: q('Lớp 3 con đã đọc bảng số liệu. Biểu đồ cột biến chính bảng đó thành các cột cao thấp để so nhanh bằng mắt.', 'In grade 3 you read data tables. A bar chart turns that table into bars so you can compare at a glance.') },
          { lesson: 'm4-average', note: q('Đọc đúng số của từng cột giúp con tính tổng hoặc tìm số trung bình ở bài sau.', 'Reading each bar accurately helps you find totals or averages later.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions, 3 options each) */
      practice: {
        questions: [
          { id: 'm4bc-p1', type: 'mcq', kind: 'compute',
            prompt: q('Biểu đồ ghi số lượt mượn sách ở thư viện. Thứ 2 và Thứ 4 có tất cả bao nhiêu lượt mượn?', 'The chart shows library book loans. How many loans were there on Monday and Wednesday altogether?'),
            figure: { svg: figP1, alt: q('Biểu đồ cột Lượt mượn sách, mỗi vạch 20. Thứ 2 tới 60, Thứ 3 tới 40, Thứ 4 tới 120, Thứ 5 tới 80.', 'Bar chart of book loans in steps of 20. Mon reaches 60, Tue 40, Wed 120, Thu 80.') },
            options: [
              { text: q('120 lượt mượn', '120 book loans'), feedback: q('Đó mới là số lượt của một ngày. Đề hỏi cả hai ngày.', 'That is one day only. The question asks about two days.') },
              { text: q('160 lượt mượn', '160 book loans'), feedback: q('Con xem lại tên ngày dưới từng cột: đề hỏi Thứ 2 và Thứ 4.', 'Check the day under each bar: the question asks about Monday and Wednesday.') },
              { text: q('180 lượt mượn', '180 book loans'), correct: true, feedback: q('Đúng rồi! Con đọc đúng hai cột rồi cộng lại.', 'Right! You read both bars and added them.') }
            ],
            explain: q('Thứ 2 có 60 lượt, Thứ 4 có 120 lượt. Tất cả là 60 + 120 = 180 lượt.', 'Monday had 60 and Wednesday had 120. Together: 60 + 120 = 180 loans.') },

          { id: 'm4bc-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Nhìn hai biểu đồ số thiệp, Nam nói lớp 4A làm nhiều thiệp hơn lớp 4B. Nam nhầm ở đâu?', 'Looking at both card charts, Nam says Class 4A made more cards than Class 4B. What is the mistake?'),
            figure: { svg: figP2, alt: q('Hai biểu đồ cạnh nhau. Lớp 4A mỗi vạch 10, cột cao 4 vạch. Lớp 4B mỗi vạch 20, cột cao 3 vạch.', 'Two charts side by side. Class 4A uses steps of 10 and its bar is 4 ticks high. Class 4B uses steps of 20 and its bar is 3 ticks high.') },
            options: [
              { text: q('Chỉ so chiều cao, quên xem vạch chia', 'Only compared heights, not the scales'), correct: true, feedback: q('Chính xác! Đọc theo trục thì 4A có 40 thiệp, 4B có 60 thiệp.', 'Exactly! Read from the axes, 4A has 40 cards and 4B has 60.') },
              { text: q('Đọc sai, cột lớp 4A thấp hơn', 'Misread 4A, whose bar is shorter'), feedback: q('Con nhìn lại: cột 4A đúng là cao hơn trên hình. Con xem tiếp hai trục số.', 'Look again: the 4A bar really is taller in the picture. Now check the two axes.') },
              { text: q('Phải cộng thiệp của hai lớp rồi mới so', 'Should add both classes before comparing'), feedback: q('Muốn biết lớp nào nhiều hơn thì so hai số, không cần cộng. Con đọc từng số xem.', 'To see which class has more, compare the two numbers. Read each one first.') }
            ],
            explain: q('Mỗi vạch của 4A là 10 thiệp, của 4B là 20 thiệp. Lớp 4A có 40 thiệp, ít hơn 60 thiệp của lớp 4B.', 'Each tick is 10 cards for 4A and 20 for 4B. Class 4A made 40 cards, fewer than the 60 of Class 4B.') },

          { id: 'm4bc-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu trường trồng thêm 10 cây bàng, biểu đồ cây xanh thay đổi thế nào?', 'If the school plants 10 more bang trees, how does the chart change?'),
            figure: { svg: figP3, alt: q('Biểu đồ cột Cây xanh ở trường, mỗi vạch 5. Phượng tới 15, Sấu tới 25, Bàng tới 20.', 'Bar chart of school trees in steps of 5. Flame reaches 15, Sau 25, Bang 20.') },
            options: [
              { text: q('Cột Bàng cao thêm 10 vạch', 'The Bang bar grows by 10 ticks'), feedback: q('Con xem lại trục số: mỗi vạch ở đây là mấy cây?', 'Look at the axis again: how many trees is one tick here?') },
              { text: q('Cột Bàng cao thêm 2 vạch', 'The Bang bar grows by 2 ticks'), correct: true, feedback: q('Đúng rồi! Mỗi vạch là 5 cây nên 10 cây là 2 vạch.', 'Right! One tick is 5 trees, so 10 trees make 2 ticks.') },
              { text: q('Cả ba cột cùng cao thêm', 'All three bars grow'), feedback: q('Trường chỉ trồng thêm một loại cây. Con nghĩ xem hai cột kia có đổi không.', 'Only one kind of tree was added. Would the other two bars change?') }
            ],
            explain: q('Mỗi vạch là 5 cây nên 10 cây ứng với 2 vạch. Cột Bàng lên tới 30, cao nhất; hai cột kia giữ nguyên.', 'One tick is 5 trees, so 10 trees make 2 ticks. The Bang bar reaches 30, the tallest; the other two stay the same.') },

          { id: 'm4bc-p4', type: 'mcq', kind: 'explain',
            prompt: q('Nhìn biểu đồ số chai nhựa thu gom của bốn lớp, điều nào biểu đồ không cho biết?',
              'Looking at the plastic bottles chart for four classes, what does the chart not tell us?'),
            figure: { svg: figP4, alt: q('Biểu đồ cột Chai nhựa thu gom. Trục từ 0 đến 250, mỗi vạch 50. Lớp 4A là 150, 4B là 100, 4C là 250, 4D là 200.', 'Bar chart of plastic bottles. Axis 0 to 250 in steps of 50. 4A is 150, 4B is 100, 4C is 250, 4D is 200.') },
            options: [
              { text: q('Lớp nào gom được nhiều chai nhựa nhất', 'Which class collected the most plastic bottles'), feedback: q('Nhìn cột cao nhất là biết ngay lớp nào gom nhiều nhất. Đề hỏi điều biểu đồ không ghi.', 'The tallest bar shows that straight away. The question asks what is not shown.') },
              { text: q('Lớp 4D gom nhiều hơn lớp 4B mấy chai', 'How many more bottles 4D collected than 4B'), feedback: q('Ta đọc được số của 4D và 4B trên trục rồi trừ cho nhau. Hãy tìm điều không có số liệu.', 'You can read 4D and 4B from the axis and subtract. Find what has no data here.') },
              { text: q('Vì sao lớp 4C gom được nhiều chai nhất', 'Why Class 4C collected the most bottles'), correct: true, feedback: q('Chuẩn rồi. Biểu đồ chỉ ghi số chai mỗi lớp, không ghi nguyên nhân vì sao.', 'Spot on. The chart only records bottle counts, not the reason behind them.') }
            ],
            explain: q('Biểu đồ cho thấy số lượng từng lớp và phần hơn kém, nhưng không ghi lí do vì sao lớp 4C gom được nhiều nhất.',
              'The chart shows each class total and differences, but never gives the reason why Class 4C collected the most.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Biểu đồ cột xuất hiện trên báo thời tiết, ở thư viện, trường học và bảo tàng để mọi người nắm thông tin thật nhanh.',
          'Bar charts appear in weather reports, libraries, schools and museums so people can grasp data at a glance.'),
        questions: [
          { id: 'm4bc-a1', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Bảng số liệu lớp 3: khi đổi bảng lượng mưa này sang biểu đồ cột, lợi ích lớn nhất là gì?',
              'Connecting to grade 3 data tables: when turning this rainfall table into a bar chart, what is the biggest gain?'),
            figure: { svg: figA1, alt: q('Bảng số liệu Lượng mưa (mm): Tháng 5 là 100, Tháng 6 là 250, Tháng 7 là 450, Tháng 8 là 200.', 'Rainfall table (mm): May 100, June 250, July 450, August 200.') },
            options: [
              { text: q('Nhìn ngay tháng mưa nhiều nhất qua cột', 'Spotting the wettest month by height'), correct: true, feedback: q('Đúng rồi. Bảng ghi gọn từng số, còn biểu đồ cột giúp mắt so sánh cao thấp ngay lập tức.', 'Right. Tables list exact numbers, while bar charts let your eyes compare heights immediately.') },
              { text: q('Biết chắc tháng 9 sắp tới mưa bao nhiêu', 'Knowing for sure how much September rains'), feedback: q('Biểu đồ chỉ vẽ lại số liệu đã đo từ tháng 5 đến tháng 8, không dự báo được tháng sau.', 'A chart only displays recorded May to August data; it cannot predict the next month.') },
              { text: q('Làm tổng lượng mưa bốn tháng tăng lên', 'Making the four-month rainfall total grow'), feedback: q('Đổi từ bảng sang biểu đồ chỉ thay đổi cách trình bày, số liệu lượng mưa vẫn y như cũ.', 'Turning a table into a chart only changes the display; the rainfall numbers stay identical.') }
            ],
            explain: q('Cùng một số liệu từ bảng lớp 3, vẽ thành biểu đồ cột giúp người xem nhận ra ngay cột cao nhất, thấp nhất và sự chênh lệch.',
              'Using the same table data, a bar chart lets viewers spot the highest, lowest and gaps at a glance.') },

          { id: 'm4bc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà truyền thống muốn bố trí thêm người hướng dẫn vào ngày đông nhất. Đó là ngày nào và hơn ngày vắng nhất bao nhiêu lượt?',
              'The local museum wants extra guides on its busiest day. Which day is it, and how many more visitors than the quietest day?'),
            figure: { svg: figA2, alt: q('Biểu đồ cột Khách tham quan. Trục dọc từ 0 đến 500, mỗi vạch 100. Thứ 6 giữa 100 và 200, Thứ 7 giữa 400 và 500, Chủ nhật giữa 300 và 400, Thứ 2 giữa 0 và 100.', 'Bar chart of museum visitors. Axis 0 to 500 in steps of 100. Fri midway 100-200, Sat midway 400-500, Sun midway 300-400, Mon midway 0-100.') },
            options: [
              { text: q('Thứ 7, nhiều hơn 350 lượt khách', 'Saturday, 350 more visitors'), feedback: q('Con gióng lại đỉnh cột Thứ 7 và cột Thứ 2 xem hai số ở giữa hai vạch là bao nhiêu.', 'Re-check the midway heights of Saturday and Monday on the axis.') },
              { text: q('Thứ 7, nhiều hơn 400 lượt khách', 'Saturday, 400 more visitors'), correct: true, feedback: q('Chính xác. Thứ 7 đông nhất với 450 lượt, Thứ 2 vắng nhất với 50 lượt; 450 − 50 = 400 lượt.', 'Exactly. Saturday is busiest at 450 and Monday quietest at 50; 450 − 50 = 400 visitors.') },
              { text: q('Chủ nhật, nhiều hơn 300 lượt khách', 'Sunday, 300 more visitors'), feedback: q('Con so lại chiều cao cột Thứ 7 và cột Chủ nhật xem ngày nào có cột cao hơn.', 'Compare the bar heights of Saturday and Sunday to see which day is taller.') }
            ],
            explain: q('Trục chia mỗi vạch 100. Thứ 7 cao nhất (450 lượt), Thứ 2 thấp nhất (50 lượt), hơn nhau 450 − 50 = 400 lượt.',
              'The axis uses steps of 100. Saturday is highest (450) and Monday lowest (50), a gap of 450 − 50 = 400 visitors.') }
        ],
        mission: q('**Thử ở nhà:** ghi lại số phút con đọc sách trong 4 ngày, chọn vạch chia 5 hoặc 10 phút rồi tự vẽ một biểu đồ cột trên giấy ô li.',
          '**Try at home:** record how many minutes you read over 4 days, pick a step of 5 or 10 minutes, and draw a bar chart on squared paper.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-parts', front: q('Một biểu đồ cột gồm những phần chính nào?', 'What are the main parts of a bar chart?'),
            back: q('Tên biểu đồ, trục ghi số, nhãn từng cột và các cột cao thấp tương ứng với số liệu.', 'The title, number axis, bar labels, and bars whose heights match the data.') },
          { id: 'r-scale', front: q('Trước khi đọc số của một cột, việc đầu tiên cần làm là gì?', 'Before reading a bar, what should you check first?'),
            back: q('Xem trục số bắt đầu từ 0 và mỗi vạch chia ứng với bao nhiêu đơn vị.', 'Check that the axis starts at 0 and see how much each tick stands for.') },
          { id: 'r-mid', front: q('Khi đỉnh cột nằm chính giữa hai vạch 20 và 40, cột đó ứng với số nào?', 'If a bar top sits halfway between 20 and 40, what number is it?'),
            back: q('Ứng với số ở giữa 20 và 40, tức là 30.', 'The number halfway between 20 and 40, which is 30.') },
          { id: 'r-two', front: q('Có nên so chiều cao cột của hai biểu đồ khác vạch chia không?', 'Should you compare bar heights across two charts with different scales?'),
            back: q('Không. Phải đọc đúng số liệu từ trục của từng biểu đồ rồi mới so sánh.', 'No. Read the actual numbers from each chart axis first before comparing.') },
          { id: 'r-limit', front: q('Biểu đồ cột có tự cho biết vì sao một cột lại cao nhất không?', 'Does a bar chart tell you why one bar is the tallest?'),
            back: q('Không. Biểu đồ chỉ cho biết số liệu nó ghi, không tự nói lí do.', 'No. A bar chart only shows the recorded numbers, not the reason why.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
