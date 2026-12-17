(function (root) {
  'use strict';
  var KL = root.KL;
  var q = function (vi, en) { return { vi: vi, en: en }; };
  var search = function (term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); };

  var PAPER = '#f8fafc';
  var INK = '#1e293b';
  var MUTED = '#64748b';
  var BLUE = '#2563eb';
  var GREEN = '#16a34a';
  var ORANGE = '#ea580c';
  var RED = '#dc2626';
  var PURPLE = '#7c3aed';
  var GRID = '#e2e8f0';

  function parabolaPoints(a, cx, cy, sx, sy, xMin, xMax, step) {
    var pts = [];
    for (var x = xMin; x <= xMax + 0.001; x += step) {
      var y = a * x * x;
      pts.push((cx + x * sx).toFixed(1) + ',' + (cy - y * sy).toFixed(1));
    }
    return pts.join(' ');
  }

  var FIG_HOOK = '<svg viewBox="0 0 360 220" width="100%">' +
    '<rect width="360" height="220" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="20" y="176" width="320" height="24" rx="4" fill="#e2e8f0"/>' +
    '<polyline fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round" points="' + parabolaPoints(-0.5, 180, 56, 48, 24, -2.2, 2.2, 0.1) + '"/>' +
    '<line x1="180" y1="36" x2="180" y2="188" stroke="' + BLUE + '" stroke-width="1.8" stroke-dasharray="5,4"/>' +
    '<circle cx="180" cy="56" r="5" fill="' + RED + '"/>' +
    '<line x1="84" y1="176" x2="276" y2="176" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="28" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Cổng vòm parabol đối xứng</text>' +
    '<text class="en en-swap" x="180" y="28" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Symmetric parabolic arch</text>' +
    '<text class="vi" x="192" y="54" font-size="15" font-weight="700" fill="' + RED + '">Đỉnh O(0; 0)</text>' +
    '<text class="en en-swap" x="192" y="54" font-size="15" font-weight="700" fill="' + RED + '">Vertex O(0, 0)</text>' +
    '<text class="vi" x="180" y="194" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Bề rộng chân cổng: 4 m</text>' +
    '<text class="en en-swap" x="180" y="194" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Arch base width: 4 m</text>' +
    '</g></svg>';

  var FIG_CHAIN_1 = '<svg viewBox="0 0 360 185" width="100%">' +
    '<rect width="360" height="185" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="24" y="42" width="312" height="120" rx="8" fill="#fff" stroke="' + GRID + '" stroke-width="1.5"/>' +
    '<line x1="24" y1="102" x2="336" y2="102" stroke="' + GRID + '" stroke-width="1.5"/>' +
    '<line x1="94" y1="42" x2="94" y2="162" stroke="' + GRID + '" stroke-width="1.5"/>' +
    '<line x1="142" y1="42" x2="142" y2="162" stroke="' + GRID + '" stroke-width="1.5"/>' +
    '<line x1="190" y1="42" x2="190" y2="162" stroke="' + GRID + '" stroke-width="1.5"/>' +
    '<line x1="238" y1="42" x2="238" y2="162" stroke="' + GRID + '" stroke-width="1.5"/>' +
    '<line x1="286" y1="42" x2="286" y2="162" stroke="' + GRID + '" stroke-width="1.5"/>' +
    '<text x="59" y="78" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">x</text>' +
    '<text x="118" y="78" text-anchor="middle" font-size="16" fill="' + INK + '">-2</text>' +
    '<text x="166" y="78" text-anchor="middle" font-size="16" fill="' + INK + '">-1</text>' +
    '<text x="214" y="78" text-anchor="middle" font-size="16" fill="' + INK + '">0</text>' +
    '<text x="262" y="78" text-anchor="middle" font-size="16" fill="' + INK + '">1</text>' +
    '<text x="311" y="78" text-anchor="middle" font-size="16" fill="' + INK + '">2</text>' +
    '<text x="59" y="138" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">y=x²</text>' +
    '<text x="118" y="138" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">4</text>' +
    '<text x="166" y="138" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">1</text>' +
    '<text x="214" y="138" text-anchor="middle" font-size="16" font-weight="700" fill="' + RED + '">0</text>' +
    '<text x="262" y="138" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">1</text>' +
    '<text x="311" y="138" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">4</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Giá trị y bằng nhau khi x đối nhau</text>' +
    '<text class="en en-swap" x="180" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Equal y-values for opposite x-values</text>' +
    '</g></svg>';

  var FIG_CHAIN_2 = '<svg viewBox="0 0 360 220" width="100%">' +
    '<rect width="360" height="220" rx="10" fill="' + PAPER + '"/>' +
    '<line x1="40" y1="184" x2="326" y2="184" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<line x1="180" y1="204" x2="180" y2="26" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<polyline fill="none" stroke="' + BLUE + '" stroke-width="3" points="' + parabolaPoints(1, 180, 184, 48, 32, -2, 2, 0.1) + '"/>' +
    '<line x1="84" y1="56" x2="276" y2="56" stroke="' + GREEN + '" stroke-width="1.5" stroke-dasharray="4,4"/>' +
    '<circle cx="84" cy="56" r="4.5" fill="' + GREEN + '"/>' +
    '<circle cx="132" cy="152" r="4.5" fill="' + BLUE + '"/>' +
    '<circle cx="180" cy="184" r="5" fill="' + RED + '"/>' +
    '<circle cx="228" cy="152" r="4.5" fill="' + BLUE + '"/>' +
    '<circle cx="276" cy="56" r="4.5" fill="' + GREEN + '"/>' +
    '<text x="58" y="48" font-size="15" font-weight="700" fill="' + GREEN + '">(-2;4)</text>' +
    '<text x="278" y="48" font-size="15" font-weight="700" fill="' + GREEN + '">(2;4)</text>' +
    '<text x="190" y="202" font-size="15" font-weight="700" fill="' + RED + '">O(0;0)</text>' +
    '<text x="330" y="189" font-size="15" font-weight="700" fill="' + INK + '">x</text>' +
    '<text x="188" y="34" font-size="15" font-weight="700" fill="' + INK + '">y</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="20" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Trục đối xứng Oy, đỉnh O(0; 0)</text>' +
    '<text class="en en-swap" x="180" y="20" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Axis of symmetry Oy, vertex O(0, 0)</text>' +
    '</g></svg>';

  var FIG_CHAIN_3 = '<svg viewBox="0 0 360 220" width="100%">' +
    '<rect width="360" height="220" rx="10" fill="' + PAPER + '"/>' +
    '<line x1="30" y1="114" x2="334" y2="114" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<line x1="180" y1="206" x2="180" y2="24" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<polyline fill="none" stroke="' + BLUE + '" stroke-width="3" points="' + parabolaPoints(0.5, 180, 114, 42, 34, -2.2, 2.2, 0.1) + '"/>' +
    '<polyline fill="none" stroke="' + ORANGE + '" stroke-width="3" points="' + parabolaPoints(-0.5, 180, 114, 42, 34, -2.2, 2.2, 0.1) + '"/>' +
    '<circle cx="180" cy="114" r="4.5" fill="' + RED + '"/>' +
    '<text x="338" y="119" font-size="15" font-weight="700" fill="' + INK + '">x</text>' +
    '<text x="188" y="34" font-size="15" font-weight="700" fill="' + INK + '">y</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="20" y="42" font-size="15" font-weight="700" fill="' + BLUE + '">a &gt; 0: trên Ox</text>' +
    '<text class="en en-swap" x="20" y="42" font-size="15" font-weight="700" fill="' + BLUE + '">a &gt; 0: above Ox</text>' +
    '<text class="vi" x="20" y="198" font-size="15" font-weight="700" fill="' + ORANGE + '">a &lt; 0: dưới Ox</text>' +
    '<text class="en en-swap" x="20" y="198" font-size="15" font-weight="700" fill="' + ORANGE + '">a &lt; 0: below Ox</text>' +
    '</g></svg>';

  var FIG_WIDTH = '<svg viewBox="0 0 360 220" width="100%">' +
    '<rect width="360" height="220" rx="10" fill="' + PAPER + '"/>' +
    '<line x1="30" y1="192" x2="334" y2="192" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<line x1="180" y1="208" x2="180" y2="24" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<polyline fill="none" stroke="' + PURPLE + '" stroke-width="3" points="' + parabolaPoints(2, 180, 192, 52, 28, -1.65, 1.65, 0.05) + '"/>' +
    '<polyline fill="none" stroke="' + GREEN + '" stroke-width="3" points="' + parabolaPoints(0.5, 180, 192, 52, 28, -2.6, 2.6, 0.1) + '"/>' +
    '<text x="192" y="54" font-size="15" font-weight="700" fill="' + PURPLE + '">y = 2x²</text>' +
    '<text x="274" y="114" font-size="15" font-weight="700" fill="' + GREEN + '">y = 0,5x²</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">|a| càng lớn, parabol càng hẹp</text>' +
    '<text class="en en-swap" x="180" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Larger |a| means narrower parabola</text>' +
    '</g></svg>';

  var FIG_CONNECT = '<svg viewBox="0 0 360 220" width="100%">' +
    '<rect width="360" height="220" rx="10" fill="' + PAPER + '"/>' +
    '<line x1="30" y1="184" x2="334" y2="184" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<line x1="180" y1="204" x2="180" y2="26" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<polyline fill="none" stroke="' + BLUE + '" stroke-width="3" points="' + parabolaPoints(1, 180, 184, 46, 30, -2.2, 2.2, 0.1) + '"/>' +
    '<line x1="46" y1="64" x2="314" y2="64" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="6,4"/>' +
    '<circle cx="88" cy="64" r="5" fill="' + RED + '"/>' +
    '<circle cx="272" cy="64" r="5" fill="' + RED + '"/>' +
    '<text x="48" y="56" font-size="15" font-weight="700" fill="' + RED + '">(-2;4)</text>' +
    '<text x="276" y="56" font-size="15" font-weight="700" fill="' + RED + '">(2;4)</text>' +
    '<text x="268" y="84" font-size="15" font-weight="700" fill="' + ORANGE + '">y = 4</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Giao điểm y = x² và y = 4</text>' +
    '<text class="en en-swap" x="180" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Intersection of y = x² and y = 4</text>' +
    '</g></svg>';

  var FIG_APPLY = '<svg viewBox="0 0 360 220" width="100%">' +
    '<rect width="360" height="220" rx="10" fill="' + PAPER + '"/>' +
    '<line x1="56" y1="188" x2="332" y2="188" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<line x1="56" y1="188" x2="56" y2="28" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<polyline fill="none" stroke="' + BLUE + '" stroke-width="3" points="' + parabolaPoints(0.49, 56, 188, 60, 14, 0, 4, 0.1) + '"/>' +
    '<circle cx="116" cy="181.1" r="4" fill="' + BLUE + '"/>' +
    '<circle cx="176" cy="160.6" r="4" fill="' + BLUE + '"/>' +
    '<circle cx="236" cy="126.3" r="4.5" fill="' + GREEN + '"/>' +
    '<circle cx="296" cy="78.2" r="4.5" fill="' + ORANGE + '"/>' +
    '<text x="170" y="150" font-size="15" fill="' + INK + '">(2; 19,6)</text>' +
    '<text x="236" y="118" font-size="15" font-weight="700" fill="' + GREEN + '">(3; 44,1)</text>' +
    '<text x="322" y="206" font-size="15" font-weight="700" fill="' + INK + '">t(s)</text>' +
    '<text x="64" y="42" font-size="15" font-weight="700" fill="' + INK + '">s(m)</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="194" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Rơi tự do: s = 4,9t² (t ≥ 0)</text>' +
    '<text class="en en-swap" x="194" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Free fall: s = 4.9t² (t ≥ 0)</text>' +
    '</g></svg>';

  KL.registerLesson({
    id: 'm9-parabola',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao đồ thị hàm số y = ax² (a ≠ 0) luôn đối xứng qua trục Oy và đổi chiều mở khi đổi dấu a?',
      'Why is the graph of y = ax² (a ≠ 0) always symmetric across Oy and flipped when a changes sign?'
    ),
    terms: [
      { vi: 'Hàm số y = ax² (a ≠ 0)', en: 'Quadratic function y = ax² (a ≠ 0)', note: q('Xác định với mọi số thực x; giá trị y tỉ lệ với bình phương của x.', 'Defined for all real x; y is proportional to x².') },
      { vi: 'Đường parabol', en: 'Parabola', note: q('Đường cong trơn đi qua gốc O(0; 0), nhận trục Oy làm trục đối xứng.', 'Smooth curve through O(0, 0) symmetric across the y-axis.') },
      { vi: 'Đỉnh của parabol', en: 'Vertex of the parabola', note: q('Điểm O(0; 0): thấp nhất khi a > 0 và cao nhất khi a < 0.', 'Origin O(0, 0): lowest point when a > 0, highest when a < 0.') },
      { vi: 'Trục đối xứng', en: 'Axis of symmetry', note: q('Trục Oy: hai điểm (x; y) và (−x; y) đối xứng nhau qua Oy.', 'The y-axis: points (x, y) and (−x, y) mirror across Oy.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hàm số y = ax²', en: 'The function y = ax²' }, url: 'https://www.youtube.com/watch?v=9FUaKhvfU50' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đồ thị parabol', en: 'The parabola graph' }, url: 'https://www.youtube.com/watch?v=W5_8gw5Ej-0' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 18 Chương VI', en: 'Lesson 18, Chapter VI' }, url: 'https://www.youtube.com/watch?v=q32eyAP--dY' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Graphing y = ax² parabolas (Khan Academy)', 'Graphing y = ax² parabolas (Khan Academy)'), url: search('Khan Academy graphing y = ax^2 parabola') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vertical stretch and reflection of parabolas', 'Vertical stretch and reflection of parabolas'), url: search('parabola y = ax^2 width reflection explanation') }
    ],
    steps: {
      hook: {
        scenario: q('Cổng chào một công viên có dạng đường cong parabol đối xứng, đặt gốc tọa độ O tại đỉnh cổng.', 'A park entrance arch is a symmetric parabola with the origin O placed at the top vertex.'),
        figure: { svg: FIG_HOOK, alt: q('Cổng vòm parabol có đỉnh O và bề rộng chân cổng 4 m', 'Parabolic arch with vertex O and 4 m base width') },
        text: q('Tại hai vị trí cách trục giữa 2 m về bên trái và bên phải, chiều cao của vòm cổng bằng nhau.', 'At 2 m left and 2 m right of the center axis, the arch has the exact same height.'),
        prompt: q('Theo em, vì sao vòm cổng mô tả bởi y = ax² luôn có hai bên đối xứng nhau?', 'Why does an arch modeled by y = ax² always have two symmetric sides?'),
        options: [
          { text: q('Vì với mọi x, (−x)² luôn bằng x² nên a(−x)² = ax².', 'Because for every x, (−x)² = x², so a(−x)² = ax².') },
          { text: q('Vì hệ số a luôn là số nguyên dương nên hai nhánh trùng nhau.', 'Because a is always a positive integer so both branches match.') },
          { text: q('Vì đồ thị y = ax² gồm hai đoạn thẳng cắt nhau tại gốc O.', 'Because the graph consists of two straight segments meeting at O.') }
        ],
        answer: 0,
        reveal: q('Chính xác! Do (−x)² = x², hai giá trị đối nhau x và −x luôn cho cùng một tung độ y, tạo nên tính đối xứng qua trục Oy.', 'Spot on! Since (−x)² = x², opposite inputs x and −x give the same y, creating symmetry across Oy.')
      },
      explore: {
        intro: q('Chọn các giá trị khác nhau của hệ số a để quan sát bảng giá trị và hình dạng đồ thị y = ax².', 'Pick different values of coefficient a to inspect the value table and graph shape of y = ax².'),
        widget: 'm9-parabola/drag-a',
        tasks: [
          { id: 'flip-sign', auto: true, text: q('Chọn một hệ số a < 0 (như −1 hoặc −2) để xem đồ thị đổi vị trí so với trục Ox.', 'Pick a negative a (such as −1 or −2) to see the graph flip relative to Ox.') },
          { id: 'compare-width', auto: true, text: q('So sánh độ rộng đồ thị khi a = 2 (hoặc −2) với khi a = 0,5 (hoặc −0,5).', 'Compare graph width for a = 2 (or −2) versus a = 0.5 (or −0.5).') },
          { id: 'check-symmetry', auto: true, text: q('Đọc bảng giá trị tại x = −2 và x = 2 để kiểm tra tính đối xứng qua Oy.', 'Compare table values at x = −2 and x = 2 to verify y-axis symmetry.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba tính chất cốt lõi của đồ thị y = ax² (a ≠ 0)', 'Three core properties of y = ax² (a ≠ 0)'),
            items: [
              { svg: FIG_CHAIN_1, alt: q('Bảng giá trị hàm số y = x² với x từ -2 đến 2', 'Value table of y = x² from x = -2 to 2'), text: q('Lập bảng 5 điểm đối xứng qua x = 0; cặp (−x; y) và (x; y) có cùng tung độ.', 'Build a 5-point table around x = 0; (−x, y) and (x, y) share the same y.') },
              { svg: FIG_CHAIN_2, alt: q('Đồ thị y = x² là đường cong trơn qua đỉnh O(0;0)', 'Smooth parabola y = x² through vertex O(0,0)'), text: q('Đồ thị là đường cong parabol trơn qua đỉnh O(0; 0), nhận trục Oy làm trục đối xứng.', 'The graph is a smooth parabola through vertex O(0, 0), symmetric across Oy.') },
              { svg: FIG_CHAIN_3, alt: q('So sánh vị trí parabol khi a > 0 và a < 0', 'Comparing parabola position for a > 0 and a < 0'), text: q('Khi a > 0 đồ thị nằm trên Ox (O thấp nhất); khi a < 0 đồ thị nằm dưới Ox (O cao nhất).', 'When a > 0 it lies above Ox (O lowest); when a < 0 it lies below Ox (O highest).') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Nhiều bạn tưởng |a| càng lớn thì parabol càng "mở rộng". Thực ra ngược lại: khi |a| lớn (ví dụ y = 2x²), y tăng nhanh hơn nên hai nhánh dốc và hẹp hơn hẳn so với y = 0,5x².', 'Many think larger |a| makes the parabola wider. The opposite is true: larger |a| makes y grow faster, producing steeper, narrower branches.')
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Đừng nối 5 điểm trong bảng bằng thước thẳng thành đường gấp khúc! Đồ thị y = ax² là đường cong trơn, uốn đều qua đỉnh O(0; 0).', 'Never connect the 5 plotted points with straight ruler segments! The graph of y = ax² is a smooth curve bending gently at O(0, 0).')
          },
          {
            type: 'check',
            question: {
              id: 'm9pb-chk-1',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Cho hàm số y = −3x². Đồ thị của hàm số nằm ở phía nào của trục hoành Ox?', 'For y = −3x², on which side of the x-axis does the graph lie?'),
              options: [
                { text: q('Phía trên trục Ox và O(0; 0) là điểm thấp nhất của đồ thị.', 'Above Ox with O(0, 0) as the lowest point.'), feedback: q('Sai dấu hệ số a: ở đây a = −3 < 0 nên y = −3x² ≤ 0 với mọi x.', 'Wrong sign of a: here a = −3 < 0 so y ≤ 0 for all x.') },
                { text: q('Phía dưới trục Ox và O là điểm cao nhất.', 'Below Ox with O as the highest point.'), correct: true, feedback: q('Đúng! Vì a = −3 < 0 nên y ≤ 0 với mọi x; đồ thị nằm phía dưới trục Ox.', 'Correct! Since a = −3 < 0, y ≤ 0 for all x, so the graph lies below Ox.') },
                { text: q('Một nhánh nằm phía trên trục Ox, nhánh còn lại nằm phía dưới trục Ox.', 'One branch lies above Ox and the other lies below Ox.'), feedback: q('x² luôn không âm với cả x > 0 lẫn x < 0, nên hai nhánh luôn cùng một phía của Ox.', 'x² is nonnegative for both positive and negative x, so both branches lie on the same side.') },
                { text: q('Chỉ nằm ở góc phần tư thứ nhất vì bình phương luôn không âm.', 'Only in the first quadrant since squares are nonnegative.'), feedback: q('Hàm số xác định với cả x < 0 và khi a < 0 thì y ≤ 0.', 'The function is defined for x < 0 too, and a < 0 makes y ≤ 0.') }
              ],
              explain: q('Với a < 0, y = ax² ≤ 0 với mọi x nên đồ thị nằm phía dưới trục hoành và nhận O(0; 0) là điểm cao nhất.', 'With a < 0, y = ax² ≤ 0 for all x, so the parabola lies below Ox with O(0, 0) as its highest point.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9pb-chk-2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Điểm M(−2; 6) thuộc đồ thị hàm số y = ax². Điểm nào sau đây cũng chắc chắn thuộc đồ thị đó?', 'Point M(−2, 6) lies on y = ax². Which point must also lie on the graph?'),
              options: [
                { text: q('Điểm N(2; −6) vì đổi dấu cả hoành độ và tung độ của điểm M.', 'Point N(2, −6) by negating both coordinates of M.'), feedback: q('Đồ thị đối xứng qua trục Oy, không phải qua gốc tọa độ O.', 'The parabola is symmetric across Oy, not the origin O.') },
                { text: q('Điểm P(2; 6).', 'Point P(2, 6).'), correct: true, feedback: q('Chuẩn xác! Parabol nhận Oy làm trục đối xứng nên (−2; 6) và (2; 6) cùng nằm trên đồ thị.', 'Exact! Symmetry across Oy guarantees that (−2, 6) and (2, 6) both lie on the graph.') },
                { text: q('Điểm Q(6; −2) vì hoán đổi hai tọa độ vẫn giữ nguyên parabol.', 'Point Q(6, −2) since swapping coordinates preserves the parabola.'), feedback: q('Hoán đổi x và y không giữ nguyên phương trình y = ax².', 'Swapping x and y does not preserve y = ax².') },
                { text: q('Điểm K(−2; −6) vì hai nhánh đối xứng nhau qua trục hoành Ox.', 'Point K(−2, −6) due to x-axis symmetry.'), feedback: q('Trục đối xứng của y = ax² là trục tung Oy, không phải trục hoành Ox.', 'The axis of symmetry is Oy, not Ox.') }
              ],
              explain: q('Vì f(−x) = f(x) nên nếu (−2; 6) thuộc đồ thị thì điểm đối xứng qua Oy là (2; 6) cũng thuộc đồ thị.', 'Since f(−x) = f(x), if (−2, 6) is on the graph then its y-axis mirror (2, 6) is too.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: FIG_WIDTH, alt: q('So sánh độ mở của y = 2x² và y = 0,5x²', 'Comparing width of y = 2x² and y = 0.5x²') },
        keyPoints: [
          { svg: FIG_CHAIN_1, alt: q('Bảng giá trị đối xứng', 'Symmetric value table'), text: q('Hàm số y = ax² (a ≠ 0) luôn có f(−x) = f(x).', 'Function y = ax² (a ≠ 0) always satisfies f(−x) = f(x).') },
          { svg: FIG_CHAIN_2, alt: q('Parabol qua gốc O', 'Parabola through O'), text: q('Đồ thị là parabol trơn qua đỉnh O(0; 0), đối xứng qua Oy.', 'Graph is a smooth parabola through O(0, 0), symmetric across Oy.') },
          { svg: FIG_CHAIN_3, alt: q('Dấu hệ số a', 'Sign of a'), text: q('a > 0 nằm trên Ox; a < 0 nằm dưới Ox.', 'a > 0 lies above Ox; a < 0 lies below Ox.') },
          { svg: FIG_WIDTH, alt: q('Độ rộng nhánh parabol', 'Parabola branch width'), text: q('|a| càng lớn thì hai nhánh parabol càng hẹp và dốc.', 'Larger |a| makes the parabola branches narrower and steeper.') }
        ],
        links: [
          { lesson: 'm9-quadratic', note: q('Hoành độ giao điểm của parabol y = ax² với đường thẳng dẫn tới phương trình bậc hai.', 'Intersections of y = ax² with a line lead directly to quadratic equations.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm9pb-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho hàm số y = 0,5x². Giá trị của y tại x = −4 là bao nhiêu?', 'For y = 0.5x², what is the value of y when x = −4?'),
            options: [
              { text: q('−8 vì thay x âm nên kết quả phải mang dấu trừ.', '−8 because substituting a negative x gives a negative result.'), feedback: q('Chú ý (−4)² = 16 > 0, không phải −16.', 'Note (−4)² = 16 > 0, not −16.') },
              { text: q('8.', '8.'), correct: true, feedback: q('Tốt lắm! y = 0,5 · (−4)² = 0,5 · 16 = 8.', 'Well done! y = 0.5 · (−4)² = 0.5 · 16 = 8.') },
              { text: q('4 vì chỉ nhân 0,5 với 4 rồi nhân đôi.', '4 by multiplying 0.5 by 4 and doubling.'), feedback: q('Cần tính bình phương (−4)² = 16 trước khi nhân 0,5.', 'Square (−4)² = 16 first before multiplying by 0.5.') },
              { text: q('16 vì quên nhân với hệ số a = 0,5.', '16 by forgetting to multiply by a = 0.5.'), feedback: q('16 mới là (−4)², còn phải nhân thêm 0,5.', '16 is only (−4)²; you still need to multiply by 0.5.') }
            ],
            explain: q('Thay x = −4 vào công thức: y = 0,5 · (−4)² = 0,5 · 16 = 8.', 'Substitute x = −4: y = 0.5 · (−4)² = 0.5 · 16 = 8.')
          },
          {
            id: 'm9pb-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Minh vẽ đồ thị y = x² qua 5 điểm (−2; 4), (−1; 1), (0; 0), (1; 1), (2; 4) rồi dùng thước kẻ nối các đoạn thẳng liên tiếp. Sai sót của Minh là gì?', 'Minh plotted 5 points of y = x² and connected consecutive points with straight ruler segments. What is Minh’s mistake?'),
            options: [
              { text: q('Tính sai tọa độ các điểm trong bảng giá trị của hàm số.', 'Miscalculated the coordinates in the value table.'), feedback: q('Cả 5 điểm Minh tính đều hoàn toàn đúng với y = x².', 'All 5 plotted points are completely accurate for y = x².') },
              { text: q('Nối thành đường gấp khúc thay vì vẽ đường cong trơn.', 'Connected them as a polyline instead of a smooth curve.'), correct: true, feedback: q('Phát hiện chính xác! Đồ thị y = ax² là đường cong parabol trơn, không gồm các đoạn thẳng.', 'Great catch! The graph of y = ax² is a smooth curve, not straight line segments.') },
              { text: q('Lấy thiếu điểm ở phía bên trái trục tung Oy nên đồ thị bị lệch.', 'Missed points on the left of Oy so the graph is skewed.'), feedback: q('Minh đã lấy đủ hai điểm x = −2 và x = −1 ở bên trái Oy.', 'Minh already included x = −2 and x = −1 on the left of Oy.') },
              { text: q('Đặt sai trục đối xứng vì parabol này phải đối xứng qua trục Ox.', 'Used the wrong symmetry axis since it should mirror across Ox.'), feedback: q('Parabol y = ax² luôn đối xứng qua trục tung Oy.', 'Parabola y = ax² is always symmetric across Oy.') }
            ],
            explain: q('Sau khi chấm 5 điểm đối xứng, phải vẽ một đường cong trơn liên tục đi qua cả 5 điểm và uốn mềm tại đỉnh O(0; 0).', 'After plotting 5 symmetric points, draw a single smooth curve through them bending gently at O(0, 0).')
          },
          {
            id: 'm9pb-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu thay hàm số y = 0,5x² bằng y = 2x², hình dạng đồ thị thay đổi thế nào?', 'If y = 0.5x² is replaced by y = 2x², how does the graph change?'),
            options: [
              { text: q('Parabol hẹp và dốc hơn.', 'The parabola becomes narrower and steeper.'), correct: true, feedback: q('Rất chuẩn! Vì |2| > |0,5|, cùng một giá trị x ≠ 0 thì tung độ tăng gấp 4 lần nên nhánh ép sát Oy hơn.', 'Spot on! Since |2| > |0.5|, y grows 4 times faster for any x ≠ 0, pulling branches closer to Oy.') },
              { text: q('Parabol mở rộng hơn ra hai phía vì hệ số a tăng từ 0,5 lên 2.', 'The parabola opens wider because a increased from 0.5 to 2.'), feedback: q('Ngược lại: hệ số |a| càng lớn thì đồ thị càng dốc và hẹp hơn.', 'The opposite happens: larger |a| makes the parabola steeper and narrower.') },
              { text: q('Parabol lật xuống phía dưới trục hoành Ox nhưng giữ nguyên độ mở.', 'The parabola flips below Ox while keeping the same width.'), feedback: q('Cả 0,5 và 2 đều dương nên đồ thị vẫn nằm phía trên trục Ox.', 'Both 0.5 and 2 are positive, so the graph stays above Ox.') },
              { text: q('Đỉnh parabol dịch chuyển lên trên trục tung đến điểm (0; 2).', 'The vertex shifts up along Oy to (0, 2).'), feedback: q('Với mọi a ≠ 0, đồ thị y = ax² luôn có đỉnh tại gốc O(0; 0).', 'For every a ≠ 0, y = ax² always has its vertex at O(0, 0).') }
            ],
            explain: q('Khi |a| tăng từ 0,5 lên 2, đồ thị vẫn ở trên Ox, vẫn có đỉnh O(0; 0), nhưng hai nhánh hẹp và dốc hơn.', 'As |a| grows from 0.5 to 2, the graph stays above Ox with vertex O(0, 0), but becomes narrower and steeper.')
          },
          {
            id: 'm9pb-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Đồ thị hàm số y = ax² đi qua điểm A(3; −18). Hệ số a bằng bao nhiêu?', 'The graph of y = ax² passes through A(3, −18). What is coefficient a?'),
            options: [
              { text: q('a = −6 vì lấy tung độ −18 chia cho hoành độ 3.', 'a = −6 by dividing −18 by 3.'), feedback: q('Phải chia cho x² = 3² = 9, không phải chia cho x = 3.', 'Divide by x² = 9, not by x = 3.') },
              { text: q('a = 2 vì bình phương làm mất dấu âm của tung độ.', 'a = 2 since squaring removes the minus sign.'), feedback: q('Tung độ y = −18 < 0 nên hệ số a phải mang dấu âm.', 'Since y = −18 < 0, a must be negative.') },
              { text: q('a = −2.', 'a = −2.'), correct: true, feedback: q('Chính xác! Thay x = 3, y = −18 vào y = ax²: −18 = 9a suy ra a = −2.', 'Correct! Substituting x = 3, y = −18 gives −18 = 9a, so a = −2.') },
              { text: q('a = −0,5 vì lấy 9 chia cho −18.', 'a = −0.5 by dividing 9 by −18.'), feedback: q('Ta có 9a = −18 nên a = −18 : 9 = −2, không phải 9 : (−18).', 'From 9a = −18 we get a = −18 / 9 = −2.') }
            ],
            explain: q('Thay x = 3 và y = −18 vào y = ax² ta được −18 = a · 3² = 9a, suy ra a = −2.', 'Substituting x = 3 and y = −18 gives −18 = 9a, hence a = −2.')
          },
          {
            id: 'm9pb-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: FIG_CONNECT, alt: q('Giao điểm của parabol y = x² và đường thẳng y = 4', 'Intersection of y = x² and y = 4') },
            prompt: q('Quan sát hình: tìm hoành độ giao điểm của parabol y = x² và đường thẳng y = 4 tương đương với giải phương trình bậc hai nào?', 'Looking at the figure, finding the x-coordinates where y = x² meets y = 4 is equivalent to solving which quadratic equation?'),
            options: [
              { text: q('Phương trình x² − 4 = 0, cho hai nghiệm x = −2 và x = 2.', 'Equation x² − 4 = 0, giving roots x = −2 and x = 2.'), correct: true, feedback: q('Liên kết rất tốt! Cho hai tung độ bằng nhau x² = 4 ⇔ x² − 4 = 0, được hai giao điểm (−2; 4) và (2; 4).', 'Great connection! Setting x² = 4 gives x² − 4 = 0 with intersections (−2, 4) and (2, 4).') },
              { text: q('Phương trình x² + 4 = 0, cho hai nghiệm đối xứng nhau.', 'Equation x² + 4 = 0, giving two symmetric roots.'), feedback: q('x² + 4 = 0 vô nghiệm; cần đặt x² = 4 nên chuyển vế thành x² − 4 = 0.', 'x² + 4 = 0 has no real roots; setting x² = 4 gives x² − 4 = 0.') },
              { text: q('Phương trình 4x² = 0, chỉ cho một nghiệm duy nhất tại gốc O.', 'Equation 4x² = 0, giving only one root at the origin O.'), feedback: q('Hình vẽ cho thấy đường thẳng y = 4 cắt parabol tại 2 điểm phân biệt.', 'The figure shows y = 4 intersecting the parabola at 2 distinct points.') },
              { text: q('Phương trình x − 4 = 0, chỉ cho một giao điểm bên phải Oy.', 'Equation x − 4 = 0, giving one intersection right of Oy.'), feedback: q('Hàm số là y = x² (bậc hai), không phải đường thẳng y = x.', 'The curve is y = x² (quadratic), not the line y = x.') }
            ],
            explain: q('Hoành độ giao điểm của y = x² và y = 4 là nghiệm của phương trình x² = 4 hay x² − 4 = 0, gồm x = −2 và x = 2.', 'The x-coordinates of intersection satisfy x² = 4, i.e., x² − 4 = 0, giving x = −2 and x = 2.')
          },
          {
            id: 'm9pb-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Diện tích hình tròn S = πr² (r > 0) là một ứng dụng của hàm số y = ax². Nếu bán kính r tăng gấp 3 lần thì diện tích S tăng gấp mấy lần?', 'Circle area S = πr² (r > 0) is an example of y = ax². If radius r triples, by what factor does area S increase?'),
            options: [
              { text: q('Tăng gấp 3 lần vì diện tích tỉ lệ thuận bậc nhất với bán kính.', 'Increases by 3 times since area is linear in radius.'), feedback: q('S phụ thuộc vào r², không phải r bậc nhất.', 'S depends on r², not linearly on r.') },
              { text: q('Tăng gấp 6 lần vì lấy 3 nhân với số mũ 2.', 'Increases by 6 times by multiplying 3 by exponent 2.'), feedback: q('Cần tính bình phương (3r)² = 9r², không phải 3 · 2.', 'Compute (3r)² = 9r², not 3 · 2.') },
              { text: q('Tăng gấp 9 lần.', 'Increases by 9 times.'), correct: true, feedback: q('Chính xác! Khi thay r bởi 3r thì S mới = π(3r)² = 9πr² = 9S.', 'Right! Replacing r with 3r gives π(3r)² = 9πr² = 9S.') },
              { text: q('Tăng gấp 3π lần vì phải nhân thêm hằng số π.', 'Increases by 3π times due to the constant π.'), feedback: q('Hằng số π đã có sẵn trong cả S cũ và S mới nên triệt tiêu khi lập tỉ số.', 'The constant π cancels out in the ratio S_new / S_old.') }
            ],
            explain: q('Vì S = πr², khi r tăng k lần thì S tăng k² lần; với k = 3 ta có 3² = 9 lần.', 'Since S = πr², scaling r by k scales S by k²; for k = 3, 3² = 9.')
          }
        ]
      },
      apply: {
        intro: q('Trong vật lí (SGK Toán 9 KNTT), quãng đường rơi tự do của một vật được mô tả gần đúng bởi công thức s = 4,9t² (s tính bằng mét, t ≥ 0 tính bằng giây).', 'In physics (SGK Math 9 KNTT), free-fall distance is modeled by s = 4.9t² (s in meters, t ≥ 0 in seconds).'),
        figure: { svg: FIG_APPLY, alt: q('Đồ thị quãng đường rơi tự do s = 4,9t² với t ≥ 0', 'Free-fall graph s = 4.9t² for t ≥ 0') },
        mission: q('Dùng mô hình s = 4,9t² để tính quãng đường rơi và xác định thời gian chạm đất.', 'Use s = 4.9t² to compute fall distance and time to reach the ground.'),
        questions: [
          {
            id: 'm9pb-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Theo công thức s = 4,9t², sau 3 giây rơi tự do vật đi được quãng đường bao nhiêu mét?', 'Using s = 4.9t², how many meters does an object fall in 3 seconds?'),
            options: [
              { text: q('14,7 m vì lấy 4,9 nhân với 3 giây.', '14.7 m by multiplying 4.9 by 3 seconds.'), feedback: q('Quên bình phương t: phải tính 3² = 9 trước khi nhân 4,9.', 'You forgot to square t: compute 3² = 9 first.') },
              { text: q('44,1 m.', '44.1 m.'), correct: true, feedback: q('Chuẩn! s = 4,9 · 3² = 4,9 · 9 = 44,1 m.', 'Spot on! s = 4.9 · 3² = 4.9 · 9 = 44.1 m.') },
              { text: q('29,4 m vì lấy 4,9 nhân với 6.', '29.4 m by multiplying 4.9 by 6.'), feedback: q('3² bằng 9, không phải 3 · 2 = 6.', '3² equals 9, not 3 · 2 = 6.') },
              { text: q('88,2 m vì tính nhầm theo t = 4 giây.', '88.2 m by mistaking t for 4 seconds.'), feedback: q('Đề bài cho t = 3 giây, ta có 4,9 · 9 = 44,1 m.', 'The problem gives t = 3 s, so 4.9 · 9 = 44.1 m.') }
            ],
            explain: q('Thay t = 3 vào s = 4,9t²: s = 4,9 · 9 = 44,1 (m).', 'Substitute t = 3 into s = 4.9t²: s = 4.9 · 9 = 44.1 m.')
          },
          {
            id: 'm9pb-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Một vật thả rơi tự do từ độ cao 19,6 m. Mất bao lâu vật chạm đất?', 'An object is dropped from 19.6 m. How long does it take to hit the ground?'),
            options: [
              { text: q('4 giây vì 19,6 chia cho 4,9 bằng 4.', '4 seconds because 19.6 / 4.9 = 4.'), feedback: q('4 là giá trị của t², cần lấy căn bậc hai dương của 4.', '4 is t²; take the positive square root of 4.') },
              { text: q('2 giây.', '2 seconds.'), correct: true, feedback: q('Chính xác! 4,9t² = 19,6 ⇒ t² = 4; vì t ≥ 0 nên t = 2 giây.', 'Correct! 4.9t² = 19.6 ⇒ t² = 4; since t ≥ 0, t = 2 s.') },
              { text: q('−2 giây hoặc 2 giây đều nhận được trong thực tế.', 'Both −2 s and 2 s are physically valid.'), feedback: q('Thời gian rơi t ≥ 0 nên phải loại nghiệm âm t = −2.', 'Time t ≥ 0, so discard the negative root t = −2.') },
              { text: q('1 giây vì quãng đường nhỏ hơn 20 m.', '1 second since the distance is under 20 m.'), feedback: q('Tại t = 1 s vật mới rơi được 4,9 m.', 'At t = 1 s the object has only fallen 4.9 m.') }
            ],
            explain: q('Giải 4,9t² = 19,6 ⇒ t² = 4. Do t ≥ 0 nên t = 2 giây.', 'Solving 4.9t² = 19.6 gives t² = 4. Since t ≥ 0, t = 2 seconds.')
          },
          {
            id: 'm9pb-a3',
            type: 'open',
            kind: 'explain',
            prompt: q('Giải thích vì sao đồ thị rơi tự do s = 4,9t² chỉ vẽ nhánh bên phải trục tung thay vì cả hai nhánh parabol.', 'Explain why the free-fall graph s = 4.9t² only shows the right branch instead of the full parabola.'),
            points: [
              q('Thời gian t không âm (t ≥ 0), không có giá trị t < 0.', 'Time t is nonnegative (t ≥ 0), with no negative values.'),
              q('Nhánh bên trái tương ứng t < 0 không có nghĩa vật lí.', 'The left branch corresponds to t < 0, which has no physical meaning.'),
              q('Khi t tăng từ 0, quãng đường s = 4,9t² tăng nhanh theo đường cong.', 'As t increases from 0, distance s = 4.9t² grows along a smooth curve.')
            ],
            model: q('Trong thực tế thời gian rơi t luôn không âm (t ≥ 0), nên ta chỉ lấy nửa nhánh parabol bên phải trục tung kể từ gốc O(0; 0).', 'In reality fall time t is nonnegative (t ≥ 0), so only the right half of the parabola starting at O(0, 0) applies.'),
            explain: q('Điều kiện thực tế t ≥ 0 giới hạn miền vẽ đồ thị về phía bên phải trục tung.', 'The physical domain t ≥ 0 restricts the graph to the right side of the vertical axis.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'r-pb-1', front: q('Đồ thị hàm số y = ax² (a ≠ 0) có dạng gì và đi qua điểm nào?', 'What shape is y = ax² (a ≠ 0) and which origin point does it pass through?'), back: q('Là một đường cong parabol trơn, nhận đỉnh tại gốc tọa độ O(0; 0).', 'A smooth parabola with vertex at the origin O(0, 0).'), figure: { svg: FIG_CHAIN_2, alt: q('Parabol qua gốc O', 'Parabola through O') } },
          { id: 'r-pb-2', front: q('Trục đối xứng của đồ thị y = ax² là đường nào?', 'What is the axis of symmetry of y = ax²?'), back: q('Trục tung Oy: mọi cặp điểm (−x; y) và (x; y) đều đối xứng nhau qua Oy.', 'The y-axis (Oy): every pair (−x, y) and (x, y) mirrors across Oy.'), figure: { svg: FIG_CHAIN_1, alt: q('Bảng giá trị đối xứng', 'Symmetric table') } },
          { id: 'r-pb-3', front: q('Dấu của hệ số a quyết định vị trí đồ thị ra sao?', 'How does the sign of a determine the graph position?'), back: q('a > 0: đồ thị nằm trên Ox (O thấp nhất). a < 0: nằm dưới Ox (O cao nhất).', 'a > 0: above Ox (O lowest). a < 0: below Ox (O highest).'), figure: { svg: FIG_CHAIN_3, alt: q('So sánh a > 0 và a < 0', 'a > 0 vs a < 0') } },
          { id: 'r-pb-4', front: q('Độ lớn |a| ảnh hưởng thế nào đến độ rộng của parabol?', 'How does |a| affect the width of a parabola?'), back: q('|a| càng lớn thì hai nhánh parabol càng hẹp và dốc; |a| càng nhỏ thì càng mở rộng.', 'Larger |a| makes branches narrower and steeper; smaller |a| makes them wider.'), figure: { svg: FIG_WIDTH, alt: q('So sánh độ rộng y = 2x² và y = 0,5x²', 'Width comparison') } },
          { id: 'r-pb-5', front: q('Lỗi sai thường gặp khi vẽ đồ thị y = ax² bằng tay?', 'Common mistake when sketching y = ax² by hand?'), back: q('Nối 5 điểm bằng thước thẳng thành đường gấp khúc; phải vẽ đường cong trơn.', 'Connecting 5 points with straight segments; always draw a smooth curve.'), figure: { svg: FIG_HOOK, alt: q('Vòm parabol cong trơn', 'Smooth parabolic arch') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
