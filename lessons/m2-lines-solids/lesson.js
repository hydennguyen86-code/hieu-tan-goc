/* [Gemini] m2-lines-solids · Đường gấp khúc, tứ giác, khối trụ, khối cầu (grade 2, Toán 2).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), mạch Hình học và Đo lường lớp 2.
 * Tên bài, số bài và thuật ngữ chi tiết chưa đối chiếu với sách giáo khoa Toán 2 (Kết nối tri thức với cuộc sống).
 * Học sinh 7–8 tuổi mới đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 3 thẻ đáp án có hình.
 * Độ dài các đoạn thẳng vẽ tỉ lệ đúng theo tọa độ; hình tứ giác khép kín thật; khối trụ có hai đáy tròn bằng nhau.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', ORANGE = '#c2410c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function badge(vi, en, stroke) {
    return pic('<rect x="14" y="20" width="132" height="80" rx="14" fill="#ffffff" stroke="' + (stroke || '#64748b') + '" stroke-width="3"/>' +
      T(80, 68, vi, en || vi, { size: 28, weight: 800, fill: INK }));
  }

  /* Reusable accurate solid drawings (cylinder always has two equal ellipses) */
  function drawCylinder(cx, cy, rx, ry, h, fill, stroke) {
    var topY = cy - h / 2, botY = cy + h / 2;
    return '<g class="obj-cylinder" data-rx="' + rx + '" data-ry="' + ry + '">' +
      '<rect x="' + (cx - rx) + '" y="' + topY + '" width="' + (rx * 2) + '" height="' + h + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
      '<ellipse cx="' + cx + '" cy="' + botY + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
      '<ellipse cx="' + cx + '" cy="' + topY + '" rx="' + rx + '" ry="' + ry + '" fill="#dbeafe" stroke="' + stroke + '" stroke-width="2.5"/></g>';
  }
  function drawSphere(cx, cy, r, fill, stroke) {
    return '<g class="obj-sphere"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + Math.round(r * 0.3) + '" fill="none" stroke="' + stroke + '" stroke-width="2" stroke-dasharray="5 4"/></g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: drink can (cylinder) next to a ball (sphere) with '?'
  var figHook = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    drawCylinder(126, 112, 34, 11, 86, '#93c5fd', BLUE) +
    drawSphere(278, 112, 42, '#fb923c', ORANGE) +
    T(126, 40, '?', '?', { size: 36, weight: 800, fill: BLUE }), 206);

  // Chain 1 item 1: straight segment vs curved line
  var figChainLine = card(
    '<rect width="400" height="196" fill="#f8fafc"/>' +
    '<line x1="48" y1="68" x2="176" y2="68" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="48" cy="68" r="6" fill="' + BLUE + '"/><circle cx="176" cy="68" r="6" fill="' + BLUE + '"/>' +
    T(112, 134, 'Đoạn thẳng', 'Straight', { size: 22, weight: 800, fill: BLUE }) +
    '<path d="M226,82 Q264,28 300,78 T366,58" fill="none" stroke="' + AMBER + '" stroke-width="5" stroke-linecap="round"/>' +
    T(296, 134, 'Đường cong', 'Curved', { size: 22, weight: 800, fill: AMBER }), 196);

  // Chain 1 item 2: 3-segment bent line (proportional: 3, 4, 3 -> 72, 96, 72 px)
  var figChainBent = card(
    '<rect width="400" height="200" fill="#f8fafc"/>' +
    '<line class="obj-seg" x1="60" y1="138" x2="120" y2="98" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line class="obj-seg" x1="120" y1="98" x2="216" y2="98" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line class="obj-seg" x1="216" y1="98" x2="276" y2="138" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="60" cy="138" r="7" fill="' + BLUE + '"/><circle cx="120" cy="98" r="7" fill="' + BLUE + '"/>' +
    '<circle cx="216" cy="98" r="7" fill="' + BLUE + '"/><circle cx="276" cy="138" r="7" fill="' + BLUE + '"/>' +
    T(200, 50, '3 đoạn thẳng', '3 segments', { size: 26, weight: 800, fill: INK }), 200);

  // Chain 1 item 3: closed irregular quadrilateral (4 straight sides, 4 vertices)
  var figChainQuad = card(
    '<rect width="400" height="200" fill="#f8fafc"/>' +
    '<polygon class="obj-quad" points="118,52 282,42 308,148 92,158" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4.5" stroke-linejoin="round"/>' +
    '<circle class="obj-vertex" cx="118" cy="52" r="7" fill="' + GREEN + '"/><circle class="obj-vertex" cx="282" cy="42" r="7" fill="' + GREEN + '"/>' +
    '<circle class="obj-vertex" cx="308" cy="148" r="7" fill="' + GREEN + '"/><circle class="obj-vertex" cx="92" cy="158" r="7" fill="' + GREEN + '"/>' +
    T(200, 112, '4 cạnh, 4 đỉnh', '4 sides, 4 corners', { size: 22, weight: 800, fill: '#14532d' }), 200);

  // Check 1 (w-quad-pick): A = open 3-side U, B = closed trapezoid (4 sides), C = triangle (3 sides)
  var figQuadPick = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    '<path d="M36,54 V126 H112 V54" fill="none" stroke="' + AMBER + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    T(74, 168, 'A', 'A', { size: 28, weight: 800, fill: INK }) +
    '<polygon class="obj-quad" points="168,54 232,54 248,126 152,126" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4.5" stroke-linejoin="round"/>' +
    T(200, 168, 'B', 'B', { size: 28, weight: 800, fill: INK }) +
    '<polygon points="326,54 370,126 282,126" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="4.5" stroke-linejoin="round"/>' +
    T(326, 168, 'C', 'C', { size: 28, weight: 800, fill: INK }), 206);

  // Chain 2: cylinder, sphere, bent-line sum
  var figChainCyl = card(
    '<rect width="400" height="204" fill="#f8fafc"/>' +
    drawCylinder(144, 102, 38, 12, 86, '#93c5fd', BLUE) +
    T(292, 92, '2 đáy tròn', '2 flat ends', { size: 22, weight: 800, fill: BLUE }), 204);

  var figChainSph = card(
    '<rect width="400" height="204" fill="#f8fafc"/>' +
    drawSphere(144, 102, 44, '#fb923c', ORANGE) +
    T(294, 92, 'Tròn đều', 'Round all over', { size: 22, weight: 800, fill: ORANGE }), 204);

  var figChainSum = card(
    '<rect width="400" height="196" fill="#f8fafc"/>' +
    '<line class="obj-seg" x1="56" y1="126" x2="176" y2="76" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line class="obj-seg" x1="176" y1="76" x2="250" y2="121" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="56" cy="126" r="6" fill="' + BLUE + '"/><circle cx="176" cy="76" r="6" fill="' + BLUE + '"/><circle cx="250" cy="121" r="6" fill="' + BLUE + '"/>' +
    '<text x="104" y="84" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">6 cm</text>' +
    '<text x="234" y="84" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">4 cm</text>' +
    T(200, 168, '6 + 4 = 10 cm', '6 + 4 = 10 cm', { size: 24, weight: 800, fill: GREEN }), 196);

  // Check 2 (w-solid-ball): football (sphere) with '?'
  var figBall = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    drawSphere(164, 106, 52, '#fed7aa', ORANGE) +
    T(306, 118, '?', '?', { size: 48, weight: 800, fill: BLUE }), 206);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="154" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + '<polyline points="42,96 92,48 138,84 168,54" fill="none" stroke="' + BLUE + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' + T(104, 134, 'Gấp khúc', 'Bent line', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + '<polygon points="256,42 336,42 350,96 242,96" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3.5"/>' + T(296, 134, 'Tứ giác', '4-sided', { size: 22, weight: 800, fill: INK });
    s += b(14, 180) + drawCylinder(104, 238, 26, 8, 52, '#93c5fd', BLUE) + T(104, 304, 'Khối trụ', 'Cylinder', { size: 22, weight: 800, fill: INK });
    s += b(206, 180) + drawSphere(296, 238, 30, '#fb923c', ORANGE) + T(296, 304, 'Khối cầu', 'Sphere', { size: 22, weight: 800, fill: INK });
    return card(s, 348);
  })();

  var kpBent = card('<polyline points="80,104 166,46 244,96 320,46" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + T(200, 138, 'Cộng các đoạn', 'Add segments', { size: 24, weight: 800, fill: INK }), 180);
  var kpQuad = card('<polygon points="140,36 260,36 280,106 120,106" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' + T(200, 138, '4 cạnh khép kín', '4 closed sides', { size: 24, weight: 800, fill: INK }), 180);
  var kpCyl = card(drawCylinder(200, 68, 30, 10, 60, '#93c5fd', BLUE) + T(200, 138, '2 đáy tròn phẳng', '2 flat circular ends', { size: 24, weight: 800, fill: INK }), 180);
  var kpSph = card(drawSphere(200, 66, 34, '#fb923c', ORANGE) + T(200, 138, 'Tròn đều, không mặt phẳng', 'Round, no flat face', { size: 24, weight: 800, fill: INK }), 180);

  // Practice 1 (find-error): 3-segment bent line with 4 clear dots
  var figPointsErr = card(
    '<rect width="400" height="200" fill="#f8fafc"/>' +
    '<line class="obj-seg" x1="56" y1="138" x2="148" y2="74" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line class="obj-seg" x1="148" y1="74" x2="248" y2="138" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line class="obj-seg" x1="248" y1="138" x2="344" y2="74" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<g class="obj-pt"><circle cx="56" cy="138" r="9" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/></g>' +
    '<g class="obj-pt"><circle cx="148" cy="74" r="9" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/></g>' +
    '<g class="obj-pt"><circle cx="248" cy="138" r="9" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/></g>' +
    '<g class="obj-pt"><circle cx="344" cy="74" r="9" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/></g>', 200);

  // Practice 2 (what-if): 14 cm bent line (6 + 8) + dashed 5 cm segment
  var figAddSeg = card(
    '<rect width="400" height="200" fill="#f8fafc"/>' +
    '<line class="obj-seg" x1="48" y1="132" x2="120" y2="72" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line class="obj-seg" x1="120" y1="72" x2="244" y2="112" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line x1="244" y1="112" x2="315" y2="75" stroke="' + GREEN + '" stroke-width="5" stroke-dasharray="7 5" stroke-linecap="round"/>' +
    '<text x="148" y="156" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">14 cm</text>' +
    '<text x="310" y="132" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">+ 5 cm</text>', 200);

  // Practice 3 (compute): 3 proportional segments 12 cm (96px), 15 cm (120px), 10 cm (80px)
  // Exact lengths: (44,140)->(124,86.7): dx=80,dy=-53.3, L=96; (124,86.7)->(244,86.7): dx=120,dy=0, L=120; (244,86.7)->(308,134.7): dx=64,dy=48, L=80
  var figPathSum = card(
    '<rect width="400" height="204" fill="#f8fafc"/>' +
    '<line class="obj-seg" data-cm="12" x1="44" y1="140" x2="124" y2="86.7" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line class="obj-seg" data-cm="15" x1="124" y1="86.7" x2="244" y2="86.7" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line class="obj-seg" data-cm="10" x1="244" y1="86.7" x2="308" y2="134.7" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="44" cy="140" r="6" fill="' + BLUE + '"/><circle cx="124" cy="86.7" r="6" fill="' + BLUE + '"/>' +
    '<circle cx="244" cy="86.7" r="6" fill="' + BLUE + '"/><circle cx="308" cy="134.7" r="6" fill="' + BLUE + '"/>' +
    '<text x="64" y="96" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">12 cm</text>' +
    '<text x="184" y="66" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">15 cm</text>' +
    '<text x="320" y="98" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">10 cm</text>', 204);

  // Practice 4 (connect): closed square with 4 dots
  var figSquareQuad = card(
    '<rect width="400" height="204" fill="#f8fafc"/>' +
    '<polygon class="obj-quad" points="122,46 234,46 234,158 122,158" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="4.5" stroke-linejoin="round"/>' +
    '<circle class="obj-vertex" cx="122" cy="46" r="7" fill="' + AMBER + '"/><circle class="obj-vertex" cx="234" cy="46" r="7" fill="' + AMBER + '"/>' +
    '<circle class="obj-vertex" cx="234" cy="158" r="7" fill="' + AMBER + '"/><circle class="obj-vertex" cx="122" cy="158" r="7" fill="' + AMBER + '"/>' +
    T(316, 114, '?', '?', { size: 48, weight: 800, fill: BLUE }), 204);

  // Apply 1 (real-world): proportional 2-segment school path 24 m (144px) + 18 m (108px)
  // (52,148)->(196,148): L=144; (196,148)->(282.4,83.2): dx=86.4, dy=-64.8, L=108
  var figWalkPath = card(
    '<rect width="400" height="204" fill="#f8fafc"/>' +
    '<line class="obj-seg" data-m="24" x1="52" y1="148" x2="196" y2="148" stroke="' + GREEN + '" stroke-width="5.5" stroke-linecap="round"/>' +
    '<line class="obj-seg" data-m="18" x1="196" y1="148" x2="282.4" y2="83.2" stroke="' + GREEN + '" stroke-width="5.5" stroke-linecap="round"/>' +
    '<circle cx="52" cy="148" r="7" fill="' + GREEN + '"/><circle cx="196" cy="148" r="7" fill="' + GREEN + '"/><circle cx="282.4" cy="83.2" r="7" fill="' + GREEN + '"/>' +
    '<text x="124" y="132" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">24 m</text>' +
    '<text x="276" y="144" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">18 m</text>', 204);

  // Apply 2 (real-world): cylindrical milk tin held at a slant above a flat table
  var figCanStand = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    '<rect x="34" y="152" width="332" height="16" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' +
    '<g transform="rotate(35 168 84)">' + drawCylinder(168, 84, 30, 10, 66, '#93c5fd', BLUE) + '</g>' +
    T(302, 112, '?', '?', { size: 48, weight: 800, fill: BLUE }), 206);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optCyl = pic(drawCylinder(80, 62, 24, 8, 52, '#93c5fd', BLUE));
  var optSph = pic(drawSphere(80, 60, 30, '#fb923c', ORANGE));
  var optCircle = pic('<circle cx="80" cy="60" r="30" fill="#e2e8f0" stroke="#475569" stroke-width="3.5"/>');
  var optOpenU = pic('<path d="M44,32 V88 H116 V32" fill="none" stroke="' + AMBER + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>');
  var optTrap = pic('<polygon points="52,32 108,32 122,88 38,88" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4" stroke-linejoin="round"/>');
  var optTri = pic('<polygon points="80,28 120,90 40,90" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="4" stroke-linejoin="round"/>');
  var optSq = pic('<polygon points="48,28 112,28 112,92 48,92" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="4"/>');
  var optSqEq = pic('<polygon points="48,28 112,28 112,92 48,92" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="4"/><path d="M80,20 V36 M80,84 V100 M40,60 H56 M104,60 H120" stroke="' + INK + '" stroke-width="4"/>');
  var optSqTilt = pic('<polygon points="80,16 124,60 80,104 36,60" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="4"/>');
  var optAlways = pic('<path d="M22,60 H138" stroke="' + ORANGE + '" stroke-width="4"/><polygon points="12,60 26,52 26,68" fill="' + ORANGE + '"/><polygon points="148,60 134,52 134,68" fill="' + ORANGE + '"/><circle cx="80" cy="60" r="28" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>');
  var optStand = pic('<rect x="24" y="88" width="112" height="10" rx="3" fill="#cbd5e1"/>' + drawCylinder(80, 60, 20, 7, 46, '#93c5fd', BLUE));
  var optRollSide = pic('<rect x="24" y="88" width="112" height="10" rx="3" fill="#cbd5e1"/><g transform="rotate(90 80 67)">' + drawCylinder(80, 67, 20, 7, 50, '#93c5fd', BLUE) + '</g>');

  var lesson = {
    id: 'm2-lines-solids',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết đường gấp khúc, hình tứ giác, khối trụ và khối cầu.', 'Meet bent lines, quadrilaterals, cylinders and spheres.'),
    terms: [
      { vi: 'đường gấp khúc', en: 'bent line', note: q('Nhiều đoạn thẳng nối tiếp nhau, tổng độ dài các đoạn là độ dài của nó.', 'Straight segments joined end to end; its length is their sum.') },
      { vi: 'hình tứ giác', en: 'quadrilateral', note: q('Hình phẳng khép kín gồm 4 cạnh thẳng và 4 đỉnh.', 'A closed flat shape with 4 straight sides and 4 corners.') },
      { vi: 'khối trụ', en: 'cylinder', note: q('Hình khối có hai mặt đáy tròn phẳng bằng nhau.', 'A 3D solid with two equal flat circular ends.') },
      { vi: 'khối cầu', en: 'sphere', note: q('Hình khối tròn đều, không có mặt phẳng nào, lăn mọi hướng.', 'A round 3D solid with no flat faces that rolls every way.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Đường gấp khúc, tứ giác, khối trụ, khối cầu lớp 2', 'Bent lines, quadrilaterals, cylinders and spheres Grade 2'), url: searchUrl('toán lớp 2 đường gấp khúc hình tứ giác khối trụ khối cầu') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Khối trụ và khối cầu cho học sinh (tiếng Anh)', 'Cylinders, spheres and quadrilaterals for kids'), url: searchUrl('cylinders spheres quadrilaterals grade 2 kids') }
    ],
    steps: {
      hook: {
        scenario: q('Lon nước có thân cong tròn nhìn hơi giống quả bóng.', 'A drink can has a round side a bit like a ball.'),
        figure: { svg: figHook, alt: q('Lon nước hình khối trụ có hai đáy phẳng cạnh quả bóng khối cầu và dấu hỏi.', 'A cylindrical drink can with two flat ends beside a spherical ball and a question mark.') },
        prompt: q('Lon nước là khối trụ hay khối cầu?', 'Is the drink can a cylinder or a sphere?'),
        options: [
          { text: q('Khối trụ', 'A cylinder'), svg: optCyl, alt: q('Hình khối trụ.', 'A cylinder.') },
          { text: q('Khối cầu', 'A sphere'), svg: optSph, alt: q('Hình khối cầu.', 'A sphere.') },
          { text: q('Hình tròn', 'A circle'), svg: optCircle, alt: q('Hình tròn phẳng.', 'A flat circle.') }
        ],
        answer: 0,
        reveal: q('Lon nước có hai mặt đáy tròn phẳng bằng nhau nên là khối trụ.', 'A drink can has two equal flat circular ends, so it is a cylinder.')
      },
      explore: {
        intro: q('Con nối đường gấp khúc, khép kín hình tứ giác rồi đoán xem khối nào lăn mọi hướng.', 'Build a bent line, close a quadrilateral, then guess which solid rolls every way.'),
        widget: 'm2-lines-solids/path',
        tasks: [
          { id: 'build-path', text: q('Mục Đường gấp khúc: chạm lần lượt A, B, C, D.', 'Bent line tab: tap A, B, C, D in order.'), auto: true },
          { id: 'close-quad', text: q('Mục Khép tứ giác: bấm Nối khép kín để tạo hình tứ giác.', 'Close quad tab: tap Close shape to make a quadrilateral.'), auto: true },
          { id: 'roll-solid', text: q('Mục Lăn thử: chọn dự đoán rồi bấm Lăn thử.', 'Roll test tab: pick a guess, then tap Roll test.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đường gấp khúc và hình tứ giác', 'Bent lines and quadrilaterals'), items: [
            { text: q('Đoạn thẳng nối hai điểm; đường cong không thẳng.', 'A segment joins two points; a curve is not straight.'), svg: figChainLine, alt: q('Đoạn thẳng màu xanh bên cạnh đường cong màu cam.', 'A blue straight segment beside an orange curved line.') },
            { text: q('Đường gấp khúc gồm nhiều đoạn thẳng nối tiếp nhau.', 'A bent line joins straight segments end to end.'), svg: figChainBent, alt: q('Đường gấp khúc gồm 3 đoạn thẳng nối qua 4 điểm.', 'A bent line of 3 straight segments through 4 points.') },
            { text: q('Tứ giác khép kín, có 4 cạnh, 4 đỉnh.', 'A quadrilateral has 4 closed straight sides.'), svg: figChainQuad, alt: q('Hình tứ giác khép kín có 4 cạnh thẳng và 4 đỉnh.', 'A closed quadrilateral with 4 straight sides and 4 corners.') }
          ] },
          { type: 'check', question: {
            id: 'w-quad-pick', type: 'mcq',
            prompt: q('Trong ba hình sau, hình nào là hình tứ giác?', 'Which of these three shapes is a quadrilateral?'),
            figure: { svg: figQuadPick, alt: q('Ba hình: A là hình hở 3 đoạn, B là hình khép kín 4 cạnh, C là hình tam giác 3 cạnh.', 'Three shapes: A is open, B is closed with 4 sides, C is a 3-sided triangle.') },
            options: [
              { text: q('Hình A', 'Shape A'), svg: optOpenU, alt: q('Hình hở chữ U.', 'Open U shape.'), feedback: q('Con nhìn xem hình này đã khép kín và đủ 4 cạnh thẳng chưa nhé.', 'Check whether this shape is closed and has 4 straight sides.') },
              { text: q('Hình B', 'Shape B'), svg: optTrap, alt: q('Hình tứ giác khép kín.', 'Closed four-sided shape.'), correct: true, feedback: q('Đúng rồi. Hình B khép kín, có đủ 4 cạnh thẳng và 4 đỉnh.', 'Right. Shape B is closed with 4 straight sides and 4 corners.') },
              { text: q('Hình C', 'Shape C'), svg: optTri, alt: q('Hình tam giác.', 'Triangle.'), feedback: q('Con đếm xem hình này có mấy cạnh thẳng nhé. Tứ giác cần mấy cạnh?', 'Count the straight sides on this shape. How many sides does a quadrilateral need?') }
            ],
            explain: q('Hình tứ giác phải khép kín và có đúng 4 cạnh thẳng, nên là Hình B.', 'A quadrilateral must be closed with 4 straight sides, so Shape B fits.')
          } },
          { type: 'callout', kind: 'myth', text: q('Hình vuông và hình chữ nhật đều có 4 cạnh thẳng khép kín, nên chúng cũng là hình tứ giác.', 'Squares and rectangles both have 4 closed straight sides, so they are quadrilaterals too.') },
          { type: 'chain', title: q('Khối trụ, khối cầu và độ dài đường gấp khúc', 'Cylinders, spheres and bent-line length'), items: [
            { text: q('Khối trụ có hai mặt đáy tròn phẳng bằng nhau.', 'A cylinder has two equal flat circular ends.'), svg: figChainCyl, alt: q('Khối trụ màu xanh có hai mặt đáy tròn phẳng bằng nhau.', 'Blue cylinder with two equal flat circular ends.') },
            { text: q('Khối cầu tròn đều, không có mặt phẳng nào.', 'A sphere is round all over with no flat faces.'), svg: figChainSph, alt: q('Khối cầu màu cam tròn đều.', 'Orange sphere round all over.') },
            { text: q('Độ dài đường gấp khúc là tổng các đoạn thẳng.', 'Bent-line length is the sum of its segments.'), svg: figChainSum, alt: q('Đường gấp khúc hai đoạn 6 cm và 4 cm cộng lại bằng 10 cm.', 'Bent line with 6 cm and 4 cm segments totalling 10 cm.') }
          ] },
          { type: 'check', question: {
            id: 'w-solid-ball', type: 'mcq',
            prompt: q('Quả bóng đá tròn đều, không có mặt phẳng. Bóng có dạng hình gì?', 'A football is round all over with no flat faces. What shape is it?'),
            figure: { svg: figBall, alt: q('Quả bóng tròn đều kèm dấu hỏi.', 'A round ball with a question mark.') },
            options: [
              { text: q('Hình tròn', 'A circle'), svg: optCircle, alt: q('Hình tròn phẳng.', 'Flat circle.'), feedback: q('Hình tròn phẳng dẹt như tờ giấy. Quả bóng cầm nắm được là hình khối gì?', 'A circle is flat like paper. Which 3D solid can you hold like a ball?') },
              { text: q('Khối trụ', 'A cylinder'), svg: optCyl, alt: q('Khối trụ.', 'Cylinder.'), feedback: q('Khối trụ có hai mặt đáy phẳng để đặt đứng. Quả bóng có mặt phẳng không?', 'A cylinder has two flat ends to stand on. Does a ball have flat faces?') },
              { text: q('Khối cầu', 'A sphere'), svg: optSph, alt: q('Khối cầu.', 'Sphere.'), correct: true, feedback: q('Đúng rồi. Quả bóng tròn đều, không có mặt phẳng nên là khối cầu.', 'Right. A ball is round all over with no flat faces, so it is a sphere.') }
            ],
            explain: q('Quả bóng có dạng khối cầu vì tròn đều và không có mặt phẳng nào.', 'A ball is a sphere because it is round all over with no flat faces.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: đường gấp khúc, hình tứ giác, khối trụ, khối cầu.', 'Four boxes: bent line, quadrilateral, cylinder, sphere.') },
        keyPoints: [
          { text: q('Độ dài là tổng các đoạn.', 'Length is the segment sum.'), svg: kpBent, alt: q('Đường gấp khúc.', 'Bent line.') },
          { text: q('Tứ giác có 4 cạnh kín.', 'Quadrilaterals have 4 closed sides.'), svg: kpQuad, alt: q('Hình tứ giác.', 'Quadrilateral.') },
          { text: q('Khối trụ có 2 đáy phẳng.', 'Cylinders have 2 flat ends.'), svg: kpCyl, alt: q('Khối trụ.', 'Cylinder.') },
          { text: q('Khối cầu không có mặt phẳng.', 'Spheres have no flat faces.'), svg: kpSph, alt: q('Khối cầu.', 'Sphere.') }
        ],
        links: [
          { lesson: 'm2-add-sub-100', note: q('Dùng phép cộng trong phạm vi 100 để tính tổng độ dài đường gấp khúc.', 'Use addition up to 100 to add the segments of a bent line.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-points-err', type: 'mcq', kind: 'find-error',
            prompt: q('An đếm đường gấp khúc 3 đoạn rồi nói có 3 điểm. Đúng không?', 'An sees 3 segments and says there are 3 points. Is An right?'),
            figure: { svg: figPointsErr, alt: q('Đường gấp khúc gồm 3 đoạn thẳng nối qua 4 chấm tròn đỏ.', 'A bent line of 3 straight segments connecting 4 red dots.') },
            options: [
              { text: q('Đúng, 3 điểm', 'Yes, 3 points'), svg: badge('3', '3', BLUE), alt: q('Thẻ số 3.', 'Card 3.'), feedback: q('Con chỉ tay đếm từng chấm đỏ từ trái sang phải trên hình xem có mấy điểm.', 'Point and count every red dot from left to right in the picture.') },
              { text: q('Sai, 4 điểm', 'No, 4 points'), svg: badge('4', '4', GREEN), alt: q('Thẻ số 4.', 'Card 4.'), correct: true, feedback: q('Đúng rồi. Đường gấp khúc 3 đoạn nối tiếp nhau có tất cả 4 điểm.', 'Right. A 3-segment bent line connects 4 points in all.') },
              { text: q('Sai, 2 điểm', 'No, 2 points'), svg: badge('2', '2', AMBER), alt: q('Thẻ số 2.', 'Card 2.'), feedback: q('2 điểm chỉ nối được 1 đoạn thẳng. Con đếm cả hai đầu và các góc gấp nhé.', '2 points make only 1 segment. Count both ends and every corner dot.') }
            ],
            explain: q('Đường gấp khúc gồm 3 đoạn thẳng nối tiếp nhau có 4 điểm, nên An nói sai.', 'A bent line with 3 joined segments has 4 points, so An is wrong.') },
          { id: 'p-add-seg-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Đường gấp khúc dài 14 cm. Nối thêm đoạn 5 cm thì dài mấy?', 'A bent line is 14 cm long. Add a 5 cm segment; how long now?'),
            figure: { svg: figAddSeg, alt: q('Đường gấp khúc dài 14 cm có thêm một đoạn nét đứt 5 cm nối tiếp.', 'A 14 cm bent line with a dashed 5 cm segment added on.') },
            options: [
              { text: q('9 cm', '9 cm'), svg: badge('9 cm'), alt: q('Thẻ 9 cm.', 'Card 9 cm.'), feedback: q('Nối thêm một đoạn thì đường gấp khúc dài thêm hay ngắn đi nhỉ?', 'When you add another segment, does the bent line get longer or shorter?') },
              { text: q('14 cm', '14 cm'), svg: badge('14 cm'), alt: q('Thẻ 14 cm.', 'Card 14 cm.'), feedback: q('Đoạn mới nối thêm cũng tính vào tổng độ dài. Con cộng thêm 5 cm nhé.', 'The added segment counts in the total too. Add 5 cm to the length.') },
              { text: q('19 cm', '19 cm'), svg: badge('19 cm'), alt: q('Thẻ 19 cm.', 'Card 19 cm.'), correct: true, feedback: q('Đúng rồi. Nối thêm 5 cm thì độ dài mới là 14 cộng 5 bằng 19 cm.', 'Right. Adding 5 cm gives 14 plus 5, which is 19 cm.') }
            ],
            explain: q('Nối thêm một đoạn 5 cm thì tổng độ dài là 14 cộng 5 bằng 19 cm.', 'Adding a 5 cm segment makes the total 14 plus 5, or 19 cm.') },
          { id: 'p-path-sum', type: 'mcq', kind: 'compute',
            prompt: q('Tính độ dài đường gấp khúc gồm ba đoạn: 12 cm, 15 cm, 10 cm.', 'Find the length of the bent line: 12 cm, 15 cm and 10 cm.'),
            figure: { svg: figPathSum, alt: q('Đường gấp khúc ba đoạn nối tiếp nhau dài 12 cm, 15 cm và 10 cm.', 'Bent line with three joined segments of 12 cm, 15 cm and 10 cm.') },
            options: [
              { text: q('27 cm', '27 cm'), svg: badge('27 cm'), alt: q('Thẻ 27 cm.', 'Card 27 cm.'), feedback: q('Con xem lại xem đã cộng đủ cả ba đoạn trong hình hay còn sót đoạn nào.', 'Check whether you added all three segments or missed one.') },
              { text: q('37 cm', '37 cm'), svg: badge('37 cm'), alt: q('Thẻ 37 cm.', 'Card 37 cm.'), correct: true, feedback: q('Đúng rồi. 12 cộng 15 bằng 27, cộng thêm 10 bằng 37 cm.', 'Right. 12 plus 15 is 27, plus 10 makes 37 cm.') },
              { text: q('35 cm', '35 cm'), svg: badge('35 cm'), alt: q('Thẻ 35 cm.', 'Card 35 cm.'), feedback: q('Con cộng lại hàng đơn vị của 12 và 15 rồi cộng thêm 10 nhé.', 'Re-add the ones of 12 and 15, then add 10.') }
            ],
            explain: q('Cộng đủ ba đoạn: 12 cộng 15 cộng 10 bằng 37 cm.', 'Adding all three segments: 12 plus 15 plus 10 equals 37 cm.') },
          { id: 'p-square-quad', type: 'mcq', kind: 'connect',
            prompt: q('Tấm bìa hình vuông có phải là hình tứ giác không?', 'Is a square card also a quadrilateral?'),
            figure: { svg: figSquareQuad, alt: q('Tấm bìa hình vuông khép kín có 4 đỉnh và dấu hỏi.', 'A closed square card with 4 corners and a question mark.') },
            options: [
              { text: q('Phải, có 4 cạnh', 'Yes, 4 sides'), svg: optSq, alt: q('Hình vuông 4 cạnh.', 'Square with 4 sides.'), correct: true, feedback: q('Đúng rồi. Hình vuông khép kín, có 4 cạnh thẳng và 4 đỉnh nên là tứ giác.', 'Right. A square is closed with 4 straight sides and 4 corners, so it is a quadrilateral.') },
              { text: q('Không, 4 cạnh bằng nhau', 'No, sides are equal'), svg: optSqEq, alt: q('Hình vuông có dấu bốn cạnh bằng nhau.', 'Square with marks showing equal sides.'), feedback: q('Hình tứ giác chỉ cần 4 cạnh thẳng khép kín. Các cạnh có bắt buộc phải khác nhau không?', 'A quadrilateral only needs 4 closed straight sides. Must the sides be different?') },
              { text: q('Chỉ khi xoay nghiêng', 'Only when tilted'), svg: optSqTilt, alt: q('Hình vuông xoay nghiêng.', 'A tilted square.'), feedback: q('Xoay tấm bìa thì số cạnh của nó có thay đổi không? Con đếm thử nhé.', 'Does turning the card change its number of sides? Count and see.') }
            ],
            explain: q('Hình vuông có 4 cạnh thẳng và 4 đỉnh khép kín nên cũng là hình tứ giác.', 'A square has 4 closed straight sides and 4 corners, so it is a quadrilateral.') }
        ]
      },
      apply: {
        intro: q('Dùng đường gấp khúc và khối trụ trong đời sống quanh con.', 'Use bent lines and cylinders in everyday life.'),
        questions: [
          { id: 'a-walk-path', type: 'mcq', kind: 'real-world',
            prompt: q('Lối đi gồm hai đoạn 24 m và 18 m. Tổng dài mấy mét?', 'A path has two parts: 24 m and 18 m. Total length?'),
            figure: { svg: figWalkPath, alt: q('Đường gấp khúc hai đoạn dài 24 m và 18 m.', 'A two-segment path of 24 m and 18 m.') },
            options: [
              { text: q('32 m', '32 m'), svg: badge('32 m'), alt: q('Thẻ 32 m.', 'Card 32 m.'), feedback: q('4 cộng 8 bằng 12, nhớ 1 sang hàng chục. Con cộng lại hàng chục nhé.', '4 plus 8 is 12, so carry 1 to the tens. Add the tens again.') },
              { text: q('42 m', '42 m'), svg: badge('42 m'), alt: q('Thẻ 42 m.', 'Card 42 m.'), correct: true, feedback: q('Đúng rồi. 24 cộng 18 bằng 42 m.', 'Right. 24 plus 18 equals 42 m.') },
              { text: q('44 m', '44 m'), svg: badge('44 m'), alt: q('Thẻ 44 m.', 'Card 44 m.'), feedback: q('Con nhẩm lại hàng đơn vị: 4 cộng 8 bằng mấy nhỉ?', 'Check the ones again: what is 4 plus 8?') }
            ],
            explain: q('Tổng độ dài lối đi là 24 cộng 18 bằng 42 m.', 'The total path length is 24 plus 18, which is 42 m.') },
          { id: 'a-can-roll', type: 'mcq', kind: 'real-world',
            prompt: q('Đặt lon sữa lên bàn phẳng thế nào để lon không lăn?', 'How do you put a milk tin on a flat table so it will not roll?'),
            figure: { svg: figCanStand, alt: q('Lon sữa hình khối trụ đang cầm nghiêng phía trên mặt bàn phẳng và dấu hỏi.', 'Cylindrical milk tin held at a slant above a flat table with a question mark.') },
            options: [
              { text: q('Đặt đứng', 'Stand it up'), svg: optStand, alt: q('Lon sữa đứng trên bàn.', 'Tin standing on table.'), correct: true, feedback: q('Đúng rồi. Lon sữa là khối trụ, đặt lên đáy phẳng thì lon đứng yên.', 'Right. A milk tin is a cylinder, so it stays still on its flat end.') },
              { text: q('Cách nào cũng lăn', 'It always rolls'), svg: optAlways, alt: q('Lon lăn sang trái, sang phải.', 'Tin rolling left and right.'), feedback: q('Quả bóng thì cách nào cũng lăn. Con xem đáy lon sữa phẳng hay cong?', 'A ball rolls however you place it. Is the end of a tin flat or round?') },
              { text: q('Đặt nằm ngang', 'Lay it down'), svg: optRollSide, alt: q('Lon sữa đặt nằm ngang.', 'Tin lying on its side.'), feedback: q('Đặt nằm ngang thì phần thân cong lại dễ lăn đi. Đặt trên mặt đáy thì sao?', 'Lying on its curved side lets it roll. What happens on its flat base?') }
            ],
            explain: q('Đáy lon phẳng nên đặt đứng thì không lăn; thân lon cong nên nằm ngang dễ lăn.', 'Its flat end keeps it still; on its curved side it rolls easily.') }
        ],
        mission: q('Con tìm quanh nhà một đồ vật dạng khối trụ và một đồ vật dạng khối cầu nhé.', 'Find one cylinder object and one sphere object around your home.')
      },
      review: {
        cards: [
          { id: 'c-bent', front: q('Tính độ dài đường gấp khúc thế nào?', 'How do you find a bent line length?'), back: q('Cộng độ dài tất cả các đoạn thẳng của nó.', 'Add the lengths of all its straight segments.'), figure: { svg: kpBent, alt: q('Đường gấp khúc.', 'Bent line.') } },
          { id: 'c-points', front: q('Đường gấp khúc 3 đoạn có mấy điểm?', 'How many points does a 3-segment bent line have?'), back: q('Có 4 điểm nối 3 đoạn thẳng liên tiếp.', 'It has 4 points joining 3 segments.') },
          { id: 'c-quad', front: q('Hình tứ giác có mấy cạnh và mấy đỉnh?', 'How many sides and corners does a quadrilateral have?'), back: q('Có 4 cạnh thẳng, 4 đỉnh và khép kín.', '4 straight sides, 4 corners, and closed.'), figure: { svg: kpQuad, alt: q('Hình tứ giác.', 'Quadrilateral.') } },
          { id: 'c-cyl', front: q('Khối trụ có điểm gì giúp đặt đứng được?', 'What lets a cylinder stand still?'), back: q('Khối trụ có hai mặt đáy tròn phẳng bằng nhau.', 'It has two equal flat circular ends.'), figure: { svg: kpCyl, alt: q('Khối trụ.', 'Cylinder.') } },
          { id: 'c-sph', front: q('Khối cầu khác khối trụ ở điểm nào?', 'How is a sphere different from a cylinder?'), back: q('Khối cầu không có mặt phẳng và lăn mọi hướng.', 'A sphere has no flat faces and rolls every way.'), figure: { svg: kpSph, alt: q('Khối cầu.', 'Sphere.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
