/* b7-fish-tank - Bể cá cần bao nhiêu nước và khí (Liên môn KHTN 7 Trao đổi khí ở động vật x Toán 7 Hình hộp chữ nhật).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Dissolved oxygen decreases as water temperature increases: USGS (Water Science School - Dissolved Oxygen and Water).
 * Fish-per-liter rule (5 L/fish) is an assumed illustrative classroom rule (giả sử), not a universal law.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21;
    var enFs = opts.enSize || Math.max(18, Math.round(fs * 0.86));
    var gap = opts.gap || Math.max(25, Math.ceil(fs * 1.15));
    var a = opts.anchor || 'middle';
    var w = opts.weight || 800;
    var f = opts.fill || INK;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + a + '" font-size="' + fs + '" font-weight="' + w + '" fill="' + f + '">' + vi + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + gap) + '" text-anchor="' + a + '" font-size="' + enFs + '" font-weight="600" fill="' + f + '" opacity="0.72">' + en + '</text>' +
      '</g>';
  }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 21) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 21, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }

  /* EN-only twin of a label that differs only in number format or unit name (2,5 / 2.5): same place, hidden in VI+EN mode */
  function N(x, y, vi, en, color, anchor) {
    function t(cls, s) {
      return '<text class="' + cls + '" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="21" font-weight="800" fill="' + (color || INK) + '">' + s + '</text>';
    }
    return '<g class="bi-svg">' + t('vi', vi) + t('en en-swap', en) + '</g>';
  }
  function arrow(x1, y1, x2, y2, color, both) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    function head(x, y, b) {
      return '<path d="M' + r1(x) + ',' + r1(y) + ' L' + r1(x - 11 * Math.cos(b - 0.45)) + ',' + r1(y - 11 * Math.sin(b - 0.45)) +
        ' L' + r1(x - 11 * Math.cos(b + 0.45)) + ',' + r1(y - 11 * Math.sin(b + 0.45)) + ' Z" fill="' + color + '"/>';
    }
    return seg(x1 + (both ? 6 * Math.cos(a) : 0), y1 + (both ? 6 * Math.sin(a) : 0), x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a), color, 3) + head(x2, y2, a) + (both ? head(x1, y1, a + Math.PI) : '');
  }

  /* Glass tank drawn to scale. (x, y) = front bottom-left corner, s = px per unit; l, w = base, H = wall, h = water depth.
   * The width runs backwards at 45 degrees and half length: offset = w * s * 0.3536 both ways. The test recomputes every size. */
  function tank(x, y, s, l, w, H, h, top) {
    var L = l * s, D = w * s * 0.3536, W = H * s, Q = h * s;
    function poly(p, extra) { return '<polygon points="' + p.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') + '" ' + extra + '/>'; }
    return '<g data-tank="' + [l, w, H, h, s].join(' ') + '">' +
      '<path d="M' + r1(x) + ',' + r1(y) + ' l' + r1(D) + ',' + r1(-D) + ' h' + r1(L) + ' M' + r1(x + D) + ',' + r1(y - D) + ' v' + r1(-W) + '" fill="none" stroke="#94a3b8" stroke-width="1.6"/>' +
      '<rect data-part="water" x="' + r1(x) + '" y="' + r1(y - Q) + '" width="' + r1(L) + '" height="' + r1(Q) + '" fill="#93c5fd" opacity="0.75"/>' +
      poly([[x + L, y], [x + L + D, y - D], [x + L + D, y - D - Q], [x + L, y - Q]], 'fill="#60a5fa" opacity="0.75"') +
      poly([[x, y - Q], [x + L, y - Q], [x + L + D, y - Q - D], [x + D, y - Q - D]], 'data-part="surface" fill="' + (top || '#dbeafe') + '" stroke="' + BLUE + '" stroke-width="2"') +
      '<rect data-part="wall" x="' + r1(x) + '" y="' + r1(y - W) + '" width="' + r1(L) + '" height="' + r1(W) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M' + r1(x) + ',' + r1(y - W) + ' l' + r1(D) + ',' + r1(-D) + ' h' + r1(L) + ' l' + r1(-D) + ',' + r1(D) + ' M' + r1(x + L) + ',' + r1(y) + ' l' + r1(D) + ',' + r1(-D) + ' v' + r1(-W) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/></g>';
  }

  /* Fish seen from the side, head on the left. (x, y) = centre of the body, k = size. The red arc is the gill cover. */
  function fish(x, y, k, color) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' +
      '<path d="M54,0 L92,-28 Q80,0 92,28 Z" fill="' + color + '" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M-14,-25 Q14,-52 40,-17 Z" fill="' + color + '" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M-60,2 C-42,-36 26,-36 62,-5 L62,5 C26,36 -42,36 -60,2 Z" fill="' + color + '" stroke="#9a3412" stroke-width="2.4"/>' +
      '<path d="M4,6 Q24,4 26,20 Q10,20 4,6 Z" fill="#fed7aa" stroke="#9a3412" stroke-width="1.6"/>' +
      '<path d="M-20,-22 Q-6,0 -20,23" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="-40" cy="-7" r="5.5" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/><circle cx="-41" cy="-7" r="2.4" fill="' + INK + '"/></g>';
  }
  /* n oxygen dots spread on a fixed grid inside a w-wide box, 5 to a row */
  function dots(x, y, n, dx, dy, r) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<circle data-o2="1" cx="' + r1(x + (i % 5) * dx + (Math.floor(i / 5) % 2 ? dx / 3 : 0)) + '" cy="' + r1(y + Math.floor(i / 5) * dy) + '" r="' + (r || 5) + '" fill="#fff" stroke="' + BLUE + '" stroke-width="' + (r ? 1.8 : 2.4) + '"/>';
    return s;
  }

  /* Hook figure: two 36-L tanks, same scale (18 px per dm): 8 x 3 x 1.5 dm (24 dm2) and 4 x 3 x 3 dm (12 dm2) */
  var figHook = card(
    '<rect x="8" y="8" width="188" height="256" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(102, 36, 'Bể 1: 36 lít', 'Tank 1: 36 L', 21, GREEN) +
    N(102, 94, '8 × 3 × 1,5 dm', '8 × 3 × 1.5 dm', BLUE) +
    tank(20, 200, 18, 8, 3, 2.5, 1.5) +
    B(102, 228, 'Mặt: 24 dm²', 'Top: 24 dm²', 21, GREEN) +
    '<rect x="204" y="8" width="188" height="256" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(298, 36, 'Bể 2: 36 lít', 'Tank 2: 36 L', 21, ORANGE) +
    F(298, 94, '4 × 3 × 3 dm', BLUE, 21) +
    tank(252, 200, 18, 4, 3, 4, 3) +
    B(298, 228, 'Mặt: 12 dm²', 'Top: 12 dm²', 21, ORANGE), 272);

  /* Why chain 1: water volume uses the water depth, not the wall (4 x 2.5 x 2 = 20 L, not used in any question) */
  var picVol = card(
    tank(86, 186, 40, 4, 2.5, 3, 2) +
    arrow(72, 186, 72, 106, BLUE, true) + F(60, 153, '2 dm', BLUE, 21, 'end') +
    F(166, 212, '4 dm', INK, 21) +
    N(274, 184, '2,5 dm', '2.5 dm', INK, 'start') +
    seg(292, 84, 252, 84, MUTED, 2, '5,4') + B(342, 76, 'Thành bể', 'Tank wall', 21, MUTED) +
    B(200, 250, 'V = dài × rộng × mực nước', 'V = length × width × depth', 21, BLUE) +
    B(200, 306, '4 × 2,5 × 2 = 20 dm³ = 20 lít', '4 × 2.5 × 2 = 20 dm³ = 20 L', 21, PURPLE), 342);

  /* Why chain 2: oxygen goes from the air into the water at the surface; water goes in at the mouth and out at the gills */
  var picAir = card(
    '<rect x="16" y="104" width="368" height="170" fill="#bfdbfe"/>' +
    seg(16, 104, 384, 104, BLUE, 3) +
    '<path d="M16,78 V274 H384 V78" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    B(68, 36, 'Không khí', 'Air', 21, MUTED) +
    F(150, 58, 'O₂', RED, 21) + arrow(150, 68, 150, 128, RED) +
    F(196, 58, 'O₂', RED, 21) + arrow(196, 68, 196, 128, RED) +
    F(242, 58, 'O₂', RED, 21) + arrow(242, 68, 242, 128, RED) +
    B(322, 36, 'Mặt thoáng', 'Water surface', 21, GREEN) + seg(322, 68, 322, 101, GREEN, 2.4) +
    fish(226, 180, 1.05, '#fdba74') +
    arrow(76, 182, 156, 182, BLUE) + B(76, 214, 'Nước vào', 'Water in', 21, BLUE) +
    '<path d="M212,196 Q222,222 246,228" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' + arrow(240, 226, 258, 230, BLUE) +
    B(317, 236, 'Ra ở mang', 'Out at gills', 21, BLUE), 284);

  /* Tank with its three measurements in cm beside it (questions p1 and a1, a2); s = px per cm */
  function measured(y, s, l, w, H, h) {
    return tank(34, y, s, l, w, H, h) +
      arrow(20, y, 20, y - H * s, MUTED, true) + arrow(48, y, 48, y - h * s, BLUE, true) +
      seg(34, y, 34 + l * s, y, PURPLE, 4) + seg(34 + l * s, y, 34 + l * s + w * s * 0.3536, y - w * s * 0.3536, PURPLE, 4) +
      B(301, y - 104, 'Đáy: ' + l + ' × ' + w + ' cm', 'Base: ' + l + ' × ' + w + ' cm', 21, PURPLE) +
      B(301, y - 50, 'Thành: ' + H + ' cm', 'Wall: ' + H + ' cm', 21, MUTED) +
      B(301, y + 4, 'Nước: ' + h + ' cm', 'Water: ' + h + ' cm', 21, BLUE);
  }
  /* Connect figure: base 70 x 40 cm, wall 35 cm, water 25 cm, 2 px per cm */
  var picTank = card(measured(142, 2, 70, 40, 35, 25), 184);

  /* Apply figure: classroom tank, base 80 × 50 cm, wall 45 cm, water 35 cm, 1.8 px per cm */
  var figApply = card(
    '<rect x="8" y="8" width="384" height="64" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 34, 'Bể cá của lớp (giả sử)', 'Class fish tank (assumed)', 21, GREEN) +
    measured(214, 1.8, 80, 50, 45, 35) + fish(104, 184, 0.3, '#fdba74') + fish(146, 196, 0.3, '#fca5a5'), 254);

  /* Summary concept map (400 x 704, Rule 91): one small drawing in each cell */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 704" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="704" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="186" height="254" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="10" y="10" width="380" height="76" rx="16" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3.5"/>' +
      T(200, 40, 'BỂ CÁ: THỂ TÍCH, KHÍ O₂', 'FISH TANK: VOLUME, O₂', { size: 21, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 96, BLUE) + B(103, 126, 'Thể tích nước', 'Water volume', 21, BLUE) +
      tank(58, 219, 15, 5, 3, 2.6, 1.6) +
      '<g class="bi-svg"><text class="vi" x="103" y="242" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '">V = dài × rộng</text>' +
      '<text class="vi" x="103" y="266" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '">× mực nước</text>' +
      '<text class="en" x="103" y="291" text-anchor="middle" font-size="18" font-weight="600" fill="' + INK + '" opacity="0.72">V = l × w × h</text></g>' +
      N(103, 326, '1 dm³ = 1 lít', '1 dm³ = 1 L', GREEN);
    s += cell(204, 96, GREEN) + B(297, 126, 'Mặt thoáng', 'Water surface', 21, GREEN) +
      tank(252, 230, 16, 5, 3, 1.8, 1.4, '#86efac') + arrow(290, 166, 290, 196, RED) + arrow(316, 166, 316, 196, RED) +
      B(297, 260, 'S = dài × rộng', 'S = l × w', 21, INK) +
      B(297, 312, 'O₂ vào từ mặt', 'O₂ enters top', 21, RED);
    s += cell(10, 362, ORANGE) + B(103, 392, 'Mang cá', 'Fish gills', 21, ORANGE) +
      fish(98, 460, 0.8, '#fdba74') +
      B(103, 526, 'Lấy O₂ hoà tan', 'Take O₂ in water', 21, INK) +
      B(103, 578, 'Nên sục khí', 'Aerator helps', 21, BLUE);
    s += cell(204, 362, RED) + B(297, 392, 'Tránh thiếu O₂', 'Avoid low O₂', 21, RED) +
      '<rect x="222" y="430" width="70" height="66" rx="6" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2"/>' + dots(231, 443, 15, 12, 20, 3.4) +
      '<rect x="302" y="430" width="70" height="66" rx="6" fill="#fecaca" stroke="' + RED + '" stroke-width="2"/>' + dots(313, 463, 5, 12, 20, 3.4) +
      B(297, 526, 'Nước ấm ít O₂', 'Warm = less O₂', 21, RED) +
      B(297, 578, 'Không nuôi dày', 'Avoid crowding', 21, INK);
    s += '<rect x="10" y="626" width="380" height="70" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      B(200, 654, 'Đo mực nước, không đo thành bể', 'Use water depth, not wall height!', 21, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: keyPoint <= 14 words): a drawing with a few words */
  var kpVol = card(
    tank(128, 142, 36, 4, 2.5, 2.8, 1.8) + arrow(114, 142, 114, 142 - 1.8 * 36, BLUE, true) +
    B(70, 106, 'sâu', 'depth', 21, BLUE) + B(200, 166, 'dài', 'length', 21, INK) + B(330, 134, 'rộng', 'width', 21, INK) +
    B(200, 222, 'V = dài × rộng × sâu (lít)', 'V = l × w × h (dm³ = L)', 21, BLUE), 258);
  var kpSurf = card(
    tank(112, 148, 34, 4.5, 3, 1.9, 1.5, '#86efac') +
    [170, 214, 258].map(function (x) { return F(x, 34, 'O₂', RED, 21) + arrow(x, 42, x, 80, RED); }).join('') +
    B(200, 180, 'S = dài × rộng', 'S = length × width', 21, GREEN), 216);
  var kpGill = card(
    '<rect x="8" y="8" width="384" height="124" rx="14" fill="#bfdbfe"/>' + fish(196, 68, 1.2, '#fdba74') +
    dots(28, 58, 5, 18, 18) + arrow(28, 80, 114, 80, BLUE) +
    '<path d="M182,86 Q190,112 214,118" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' + arrow(208, 116, 228, 120, BLUE) +
    B(200, 162, 'Mang lấy O₂ hoà tan trong nước', 'Gills take dissolved O₂ from water', 21, ORANGE), 198);
  var kpWarm = card(
    '<rect x="28" y="16" width="156" height="104" rx="8" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.6"/>' + dots(48, 34, 20, 26, 22) +
    '<rect x="216" y="16" width="156" height="104" rx="8" fill="#fecaca" stroke="' + RED + '" stroke-width="2.6"/>' + dots(236, 46, 5, 26, 22) + dots(244, 88, 3, 26, 22) +
    B(106, 148, 'Nước mát', 'Cool water', 21, BLUE) + B(294, 148, 'Nước ấm', 'Warm water', 21, RED) +
    '<circle cx="118" cy="202" r="5" fill="#fff" stroke="' + BLUE + '" stroke-width="2.4"/>' + B(204, 208, 'là O₂ hoà tan', 'is dissolved O₂', 21, INK), 244);

  KL.registerLesson({
    id: 'b7-fish-tank',
    version: 2,
    minutes: 22,
    summary: {
      vi: 'Hai bể cá đều chứa 36 lít nước nhưng khác hình dạng: tính thể tích nước thế nào và vì sao bể rộng mặt lại tốt cho cá hơn?',
      en: 'Two fish tanks both hold 36 liters in different shapes: how do you compute water volume and why does a wider surface help fish breathe?'
    },

    terms: [
      { vi: 'trao đổi khí qua mang', en: 'gas exchange via gills', note: { vi: 'cá lấy oxygen hoà tan trong nước và thải CO₂ qua các phiến mang giàu mao mạch', en: 'fish absorb dissolved oxygen from water and release CO₂ through gills' } },
      { vi: 'thể tích nước (lít)', en: 'water volume (liters)', note: { vi: 'V = dài × rộng × mực nước; 1 dm³ = 1 000 cm³ = 1 lít', en: 'V = length × width × water depth; 1 dm³ = 1,000 cm³ = 1 liter' } },
      { vi: 'diện tích mặt thoáng', en: 'water surface area', note: { vi: 'S = dài × rộng, là nơi khí oxygen từ không khí hoà tan vào nước', en: 'S = length × width, where atmospheric oxygen dissolves into water' } },
      { vi: 'oxygen hoà tan', en: 'dissolved oxygen', note: { vi: 'lượng O₂ tan trong nước; giảm khi nhiệt độ nước tăng (USGS)', en: 'O₂ dissolved in water; decreases as water temperature rises (USGS)' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Trao đổi khí qua mang cá KHTN 7 (Trạng)', en: 'Gas exchange in fish gills Science 7' },
        url: 'https://www.youtube.com/watch?v=wgEpMxem0HM' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Mô phỏng quá trình cá lấy oxygen qua mang', en: 'Simulation of how fish take oxygen via gills' },
        url: 'https://www.youtube.com/watch?v=nXbLWhq3OxY' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Bài 36 Hình hộp chữ nhật Toán 7 KNTT', en: 'Lesson 36 Rectangular prism Maths 7 KNTT' },
        url: 'https://www.youtube.com/watch?v=KjTq2mOwQNk' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cá hô hấp dưới nước qua mang thế nào? (tiếng Anh)', en: 'How do fish breathe underwater gills oxygen' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how do fish breathe underwater gills dissolved oxygen') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thể tích hình hộp chữ nhật đổi sang lít (tiếng Anh)', en: 'Volume of a rectangular prism fish tank liters Grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('volume of rectangular prism fish tank liters grade 7') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Hai bể cá đều chứa đúng 36 lít nước: Bể 1 rộng mặt (`8 dm × 3 dm`, mực nước `1,5 dm`, mặt thoáng `24 dm²`); Bể 2 hẹp nhưng sâu (`4 dm × 3 dm`, mực nước `3 dm`, mặt thoáng `12 dm²`).',
          en: 'Two tanks both hold 36 L: Tank 1 is wide (`8 × 3 dm`, depth `1.5 dm`, surface `24 dm²`); Tank 2 is narrow and deep (`4 × 3 dm`, depth `3 dm`, surface `12 dm²`).'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Bể 1 rộng mặt thoáng 24 dm² và Bể 2 sâu hẹp mặt thoáng 12 dm², vẽ đúng tỉ lệ, cùng chứa 36 lít nước.', en: 'Tank 1 (24 dm² surface) and Tank 2 (12 dm² surface), drawn to scale, both holding 36 L.' }
        },
        prompt: { vi: 'Khi chưa có máy sục khí, bể nào giúp oxygen từ không khí hoà tan vào nước tốt hơn?', en: 'Without an air pump, which tank lets atmospheric oxygen dissolve into the water better?' },
        options: [
          { text: { vi: 'Bể 1 vì mặt thoáng rộng gấp đôi', en: 'Tank 1 because its surface is double' } },
          { text: { vi: 'Bể 2 vì mực nước sâu gấp đôi', en: 'Tank 2 because water is twice as deep' } },
          { text: { vi: 'Như nhau vì cùng chứa 36 lít nước', en: 'The same because both hold 36 liters' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Bể 1!** Oxygen từ không khí đi vào nước qua **mặt thoáng** (`S = dài × rộng`). Dù cùng 36 lít nước, Bể 1 có diện tích mặt thoáng `24 dm²` gấp đôi Bể 2 (`12 dm²`) nên trao đổi khí tốt hơn.',
          en: '**Tank 1!** Oxygen enters water across the **surface** (`S = length × width`). Even with the same 36 L, Tank 1 has double the surface area (`24` vs `12 dm²`).'
        }
      },

      explore: {
        intro: {
          vi: 'Chỉnh chiều dài, chiều rộng và mực nước (dm) để tính thể tích nước (lít), diện tích mặt thoáng (dm²) và số cá tối đa theo quy tắc giả sử 5 lít/con.',
          en: 'Adjust length, width, and water depth (dm) to compute liters, surface area (dm²), and max fish under the assumed 5 L/fish rule.'
        },
        widget: 'b7-fish-tank/tank-lab',
        tasks: [
          { id: 'set-45l', auto: true, text: { vi: 'Chỉnh bể dài 5 dm, rộng 3 dm, mực nước 3 dm để thấy 45 lít.', en: 'Set length 5 dm, width 3 dm, depth 3 dm to get 45 L.' } },
          { id: 'widen-surface', auto: true, text: { vi: 'Tăng chiều dài lên 6 dm để quan sát diện tích mặt thoáng tăng theo.', en: 'Increase length to 6 dm to watch surface area grow.' } },
          { id: 'check-vol', auto: true, text: { vi: 'Trả lời đúng thể tích nước của bể 5 × 3 × 3 dm.', en: 'Answer the water volume of a 5 × 3 × 3 dm tank.' } },
          { id: 'check-surf', auto: true, text: { vi: 'Chọn đúng bể 36 lít có mặt thoáng lớn hơn.', en: 'Pick the 36 L tank with the larger surface area.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Hình hộp chữ nhật cho ta **thể tích nước** (`V = dài × rộng × mực nước`) và **mặt thoáng** (`S = dài × rộng`) của bể cá.',
            en: 'Cuboid geometry gives **water volume** (`V = l × w × h`) and **surface area** (`S = l × w`) of a fish tank.'
          } },
          { type: 'chain', title: { vi: 'Thể tích nước, mặt thoáng và mang cá', en: 'Water volume, surface area & fish gills' }, items: [
            { svg: picVol, alt: { vi: 'Bể dài 4 dm, rộng 2,5 dm, nước sâu 2 dm: V = dài × rộng × mực nước = 20 dm³ = 20 lít; thành bể cao hơn mực nước.', en: 'Tank 4 dm long, 2.5 dm wide, water 2 dm deep: V = length × width × depth = 20 dm³ = 20 L; the wall is higher than the water.' },
              text: { vi: 'Đổi kích thước sang `dm` (1 dm = 10 cm) rồi nhân dài, rộng với **mực nước** để ra lít.', en: 'Convert to `dm` (1 dm = 10 cm), then multiply length and width by the **water depth** to get liters.' } },
            { svg: picAir, alt: { vi: 'O₂ từ không khí vào nước qua mặt thoáng; nước vào miệng cá rồi ra ở mang.', en: 'O₂ passes from the air into the water at the surface; water enters the fish mouth and leaves at the gills.' },
              text: { vi: 'Cá lấy **oxygen hoà tan qua mang**; mặt thoáng rộng và máy sục khí giúp thêm O₂.', en: 'Fish absorb **dissolved O₂ via gills**; wider surface and aerators add O₂.' } }
          ] },
          { type: 'check', question: { id: 'b7ft-c1', type: 'mcq',
            prompt: { vi: 'Máy sục khí thổi ra hàng nghìn bọt khí nhỏ trong bể. Oxygen trong bọt khí tới được máu cá bằng cách nào?', en: 'An air pump blows thousands of tiny bubbles into the tank. How does oxygen from the bubbles reach the blood of the fish?' },
            options: [
              { text: { vi: 'Oxygen tan vào nước, rồi nước chảy qua mang', en: 'It dissolves in water, which flows over gills' }, correct: true, feedback: { vi: 'Chuẩn! Cá không dùng thẳng bọt khí. Oxygen phải tan vào nước thì mang mới lấy được.', en: 'Right! Fish do not use bubbles directly. Oxygen must dissolve before gills can take it.' } },
              { text: { vi: 'Cá đớp từng bọt khí rồi nuốt vào dạ dày', en: 'Fish gulp each bubble down to the stomach' }, feedback: { vi: 'Dạ dày tiêu hoá thức ăn, không phải nơi cá trao đổi khí.', en: 'The stomach digests food; it is not where fish exchange gases.' } },
              { text: { vi: 'Bọt khí bám vào vảy rồi thấm thẳng vào máu', en: 'Bubbles stick to scales and soak into blood' }, feedback: { vi: 'Vảy che kín thân cá. Nơi trao đổi khí là mang, có rất nhiều mạch máu nhỏ.', en: 'Scales cover the body. Gas exchange happens at the gills, rich in tiny blood vessels.' } },
              { text: { vi: 'Bọt khí tách nước ra thành oxygen cho cá thở', en: 'Bubbles split the water into oxygen for fish' }, feedback: { vi: 'Bọt khí không tách được nước. Oxygen có sẵn trong không khí mà máy thổi vào.', en: 'Bubbles cannot split water. The oxygen is already in the air the pump blows in.' } }
            ],
            explain: { vi: 'Bọt khí nhỏ tiếp xúc nhiều với nước nên oxygen tan vào nước nhanh hơn. Mang lấy oxygen đã tan đó.', en: 'Tiny bubbles touch a lot of water, so oxygen dissolves faster. Gills take up that dissolved oxygen.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Nước ấm ít khí hơn (USGS):** Khi nước ấm lên, **oxygen hoà tan giảm**. Quy tắc 5 lít/con trong bài chỉ là **giả sử** minh hoạ — thực tế tuỳ loài và cỡ cá.',
            en: '**Warm water holds less O₂ (USGS):** Warmer water dissolves **less oxygen**. The 5 L/fish rule here is **assumed** — real needs vary by species and fish size.'
          } },
          { type: 'check', question: { id: 'b7ft-c2', type: 'mcq',
            prompt: { vi: 'Bốn bể giống hệt nhau, cùng số cá, chỉ khác nhiệt độ nước. Lớp chỉ có một máy sục khí. Nên ưu tiên bể nào?', en: 'Four identical tanks have the same number of fish; only the water temperature differs. The class has one air pump. Which tank should get it?' },
            options: [
              { text: { vi: 'Bể 31 °C', en: 'The 31 °C tank' }, correct: true, feedback: { vi: 'Đúng! Đây là bể ấm nhất nên nước giữ được ít oxygen hoà tan nhất (USGS).', en: 'Right! It is the warmest, so its water holds the least dissolved oxygen (USGS).' } },
              { text: { vi: 'Bể 18 °C', en: 'The 18 °C tank' }, feedback: { vi: 'Đây là bể mát nhất, nước giữ được nhiều oxygen nhất trong bốn bể.', en: 'This is the coolest tank; its water holds the most oxygen of the four.' } },
              { text: { vi: 'Bể 24 °C', en: 'The 24 °C tank' }, feedback: { vi: 'Còn hai bể ấm hơn bể này, nên chúng cần máy sục hơn.', en: 'Two tanks are warmer than this one, so they need the pump more.' } },
              { text: { vi: 'Bể 27 °C', en: 'The 27 °C tank' }, feedback: { vi: 'Gần đúng, nhưng vẫn còn một bể ấm hơn nữa.', en: 'Close, but one tank is warmer still.' } }
            ],
            explain: { vi: 'Bể càng ấm, nước càng giữ được ít oxygen hoà tan. Các điều kiện khác như nhau nên bể ấm nhất cần sục khí nhất.', en: 'The warmer the tank, the less dissolved oxygen it holds. Everything else is equal, so the warmest tank needs the pump most.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: thể tích nước V = dài × rộng × mực nước, mặt thoáng S = dài × rộng, mang cá lấy O₂ hoà tan, tránh nuôi quá dày và nước nóng.', en: 'Four-box map: water volume V = l × w × h, surface S = l × w, fish gills take dissolved O₂, avoid crowding and overheating.' },
          caption: { vi: 'Tóm tắt thể tích bể cá hình hộp chữ nhật và trao đổi khí ở cá.', en: 'Summary of fish tank cuboid geometry and gas exchange.' }
        },
        keyPoints: [
          { svg: kpVol, alt: { vi: 'Bể nước có ba kích thước dài, rộng, sâu: V = dài × rộng × sâu (lít).', en: 'A tank with length, width and depth marked: V = l × w × h (dm³ = L).' },
            text: { vi: 'Thể tích nước = dài × rộng × mực nước.', en: 'Water volume = length × width × water depth.' } },
          { svg: kpSurf, alt: { vi: 'Bể nước có mặt thoáng tô xanh, mũi tên O₂ đi xuống mặt thoáng: S = dài × rộng.', en: 'A tank with its surface in green and O₂ arrows going down into it: S = length × width.' },
            text: { vi: 'Oxygen vào nước qua mặt thoáng S = dài × rộng.', en: 'Oxygen enters through the surface S = length × width.' } },
          { svg: kpGill, alt: { vi: 'Con cá nhìn nghiêng: nước có O₂ hoà tan vào miệng rồi ra ở mang.', en: 'Side view of a fish: water with dissolved O₂ enters the mouth and leaves at the gills.' },
            text: { vi: 'Cá lấy oxygen hoà tan trong nước qua mang.', en: 'Fish take dissolved oxygen via gills.' } },
          { svg: kpWarm, alt: { vi: 'Hai bình nước cùng cỡ: bình nước mát có nhiều chấm O₂ hoà tan, bình nước ấm có ít hơn (minh hoạ).', en: 'Two equal boxes of water: the cool one has many dots of dissolved O₂, the warm one has fewer (illustration).' },
            text: { vi: 'Nước ấm ít O₂ hơn; tránh nuôi quá dày.', en: 'Warm water holds less O₂; avoid crowding.' } }
        ],
        links: [
          { lesson: 'b7-animal-exchange', note: { vi: 'Bài Trao đổi khí ở động vật giải thích cấu tạo mang cá và cơ chế lấy O₂ hoà tan.', en: 'Gas exchange in animals explains how fish gills absorb dissolved oxygen.' } },
          { lesson: 'm7-prisms', note: { vi: 'Bài Hình hộp chữ nhật cung cấp công thức thể tích V = dài × rộng × cao và đổi đơn vị lít.', en: 'Cuboids provides volume V = l × w × h and dm³-to-liter conversion.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b7ft-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picTank,
              alt: { vi: 'Bể cá đáy 70 cm × 40 cm, thành cao 35 cm, mực nước 25 cm, vẽ đúng tỉ lệ.', en: 'Fish tank with a 70 cm × 40 cm base, 35 cm wall and 25 cm of water, drawn to scale.' }
            },
            prompt: { vi: 'Bể cá trên hình có đáy 70 cm × 40 cm, thành cao 35 cm, mực nước 25 cm. Thể tích nước và diện tích mặt thoáng là bao nhiêu?', en: 'The tank in the picture has a 70 cm × 40 cm base, a 35 cm wall and water 25 cm deep. What are the water volume and the surface area?' },
            options: [
              { text: { vi: '70 lít và 28 dm²', en: '70 L and 28 dm²' }, correct: true, feedback: { vi: 'Chuẩn! 7 × 4 × 2,5 = 70 lít; mặt thoáng 7 × 4 = 28 dm².', en: 'Right! 7 × 4 × 2.5 = 70 L; surface 7 × 4 = 28 dm².' } },
              { text: { vi: '98 lít và 28 dm²', en: '98 L and 28 dm²' }, feedback: { vi: '98 lít là khi nước đầy tới miệng bể. Con xem lại độ sâu của nước trên hình.', en: '98 L is for a tank filled to the top. Check the water depth in the picture.' } },
              { text: { vi: '70 lít và 17,5 dm²', en: '70 L and 17.5 dm²' }, feedback: { vi: '17,5 dm² là 7 × 2,5, tức phần kính trước chạm nước. Mặt thoáng nhìn từ trên xuống.', en: '17.5 dm² is 7 × 2.5, the wet part of the front glass. The surface is what you see from above.' } },
              { text: { vi: '700 lít và 280 dm²', en: '700 L and 280 dm²' }, feedback: { vi: 'Con đổi đơn vị lại: 70 cm bằng mấy dm?', en: 'Check the units: how many dm is 70 cm?' } }
            ],
            explain: { vi: 'Đổi ra dm: 7; 4 và 2,5. V = 7 × 4 × 2,5 = 70 dm³ = 70 lít. S = 7 × 4 = 28 dm².', en: 'In dm: 7, 4 and 2.5. V = 7 × 4 × 2.5 = 70 dm³ = 70 L. S = 7 × 4 = 28 dm².' } },

          { id: 'b7ft-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Lớp cần biết lượng nước để đong đúng thuốc khử clo. Bể dài 90 cm, rộng 40 cm, nước sâu 15 cm. Trong bể có bao nhiêu lít nước?', en: 'The class must know the water volume to measure out dechlorinator. The tank is 90 cm long, 40 cm wide, with water 15 cm deep. How many liters is that?' },
            answer: 54, tolerance: 0, unit: { vi: 'lít', en: 'L' },
            commonErrors: [
              { value: 54000, feedback: { vi: 'Con đang có số cm³. Bao nhiêu cm³ thì bằng 1 lít?', en: 'You have the number of cm³. How many cm³ make 1 liter?' } },
              { value: 540, feedback: { vi: 'Con xem lại số đo đổi ra dm: 15 cm chưa tới 2 dm.', en: 'Check the dm values: 15 cm is less than 2 dm.' } }
            ],
            wrongFeedback: { vi: 'Đổi các kích thước sang dm rồi nhân dài × rộng × mực nước.', en: 'Convert dimensions to dm, then multiply length × width × water depth.' },
            explain: { vi: '9 × 4 × 1,5 = 54 dm³ = 54 lít.', en: '9 × 4 × 1.5 = 54 dm³ = 54 L.' } },

          { id: 'b7ft-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bể đang có nước sâu 2 dm. Minh đổ thêm cho sâu 4 dm rồi nói: "Nước gấp đôi, nên mặt thoáng cũng gấp đôi." Minh sai ở đâu?', en: 'A tank has water 2 dm deep. Minh fills it to 4 dm and says: "The water doubled, so the surface area doubled too." Where is Minh wrong?' },
            options: [
              { text: { vi: 'Mặt thoáng vẫn như cũ, chỉ thể tích gấp đôi', en: 'The surface is the same; only volume doubles' }, correct: true, feedback: { vi: 'Chính xác! Mặt thoáng = dài × rộng. Đổ thêm nước không làm bể dài hay rộng ra.', en: 'Exactly! Surface = length × width. Adding water does not make the tank longer or wider.' } },
              { text: { vi: 'Mặt thoáng giảm một nửa vì nước đã sâu hơn', en: 'The surface halves because water is deeper' }, feedback: { vi: 'Độ sâu không có trong công thức tính mặt thoáng, nên mặt thoáng không giảm.', en: 'Depth is not part of the surface formula, so the surface does not shrink.' } },
              { text: { vi: 'Cả thể tích lẫn mặt thoáng phải gấp bốn lần', en: 'Both volume and surface must be four times' }, feedback: { vi: 'Chỉ một kích thước (độ sâu) gấp đôi nên thể tích gấp đôi, không gấp bốn.', en: 'Only one dimension (depth) doubles, so the volume doubles, not quadruples.' } },
              { text: { vi: 'Thể tích giữ nguyên, chỉ mặt thoáng gấp đôi', en: 'Volume is the same; only the surface doubles' }, feedback: { vi: 'Đổ thêm nước thì thể tích phải tăng. Con xem kích thước nào của bể đã đổi.', en: 'Adding water must raise the volume. Check which dimension changed.' } }
            ],
            explain: { vi: 'V = dài × rộng × mực nước nên mực nước gấp đôi thì V gấp đôi. S = dài × rộng không phụ thuộc mực nước. Đổ sâu thêm không làm rộng chỗ oxygen đi vào nước.', en: 'V = length × width × depth, so doubling the depth doubles V. S = length × width does not depend on depth. Deeper water does not widen the place where oxygen enters.' } },

          { id: 'b7ft-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Bể có 65 lít nước. Giả sử mỗi con cá nhỏ cần 5 lít (thực tế tuỳ loài). Trong bể đã có 4 con. Thả thêm được nhiều nhất mấy con?', en: 'A tank holds 65 L of water. Suppose each small fish needs 5 L (really it varies by species). There are already 4 fish. At most how many more can be added?' },
            answer: 9, tolerance: 0, unit: { vi: 'con', en: 'fish' },
            commonErrors: [
              { value: 13, feedback: { vi: 'Đây là tổng số cá bể nuôi được. Trong bể đã có sẵn vài con rồi.', en: 'That is the total the tank can hold. Some fish are already in it.' } },
              { value: 17, feedback: { vi: 'Số cá đã có phải bớt đi, không cộng thêm.', en: 'Take away the fish already there; do not add them.' } }
            ],
            wrongFeedback: { vi: 'Tìm số cá nhiều nhất cả bể nuôi được, rồi bớt số cá đã có.', en: 'Find the most fish the whole tank can hold, then take away those already there.' },
            explain: { vi: '65 : 5 = 13 con; 13 − 4 = 9 con. Quy tắc 5 lít/con chỉ là giả sử, cá lớn cần nhiều nước hơn.', en: '65 ÷ 5 = 13 fish; 13 − 4 = 9 fish. The 5 L rule is only assumed; bigger fish need more water.' } },

          { id: 'b7ft-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Bể trồng nhiều rong, ban ngày cá bơi khoẻ. Nếu tắt máy sục qua đêm, sáng sớm cá ngoi lên đớp khí. Vì sao?', en: 'A tank is full of waterweed and the fish swim well by day. If the pump is off all night, they gasp at the surface at dawn. Why?' },
            options: [
              { text: { vi: 'Ban đêm rong cũng hô hấp, cùng cá dùng oxygen', en: 'At night the weed respires too, using up oxygen' }, correct: true, feedback: { vi: 'Đúng! Không có ánh sáng, rong ngừng quang hợp nhưng vẫn hô hấp, nên oxygen hoà tan cạn dần.', en: 'Right! Without light the weed stops photosynthesis but still respires, so dissolved oxygen runs low.' } },
              { text: { vi: 'Ban đêm rong nhả quá nhiều oxygen làm cá ngạt', en: 'At night the weed gives off too much oxygen' }, feedback: { vi: 'Rong nhả oxygen khi quang hợp, mà quang hợp cần ánh sáng.', en: 'Waterweed releases oxygen by photosynthesis, which needs light.' } },
              { text: { vi: 'Sáng sớm nước mát nên giữ được ít oxygen nhất', en: 'Cool dawn water holds the least oxygen of all' }, feedback: { vi: 'Ngược lại, nước mát giữ được nhiều oxygen hơn nước ấm.', en: 'The opposite is true: cool water holds more oxygen than warm water.' } },
              { text: { vi: 'Ban đêm mặt thoáng hẹp lại nên khí khó vào hơn', en: 'The surface shrinks at night, letting in less air' }, feedback: { vi: 'Mặt thoáng = dài × rộng, đêm hay ngày đều như nhau.', en: 'Surface = length × width; it is the same day and night.' } }
            ],
            explain: { vi: 'Cả cá và rong đều hô hấp suốt ngày đêm. Ban ngày rong quang hợp bù oxygen, ban đêm thì không, nên bể nhiều rong vẫn cần sục khí ban đêm.', en: 'Fish and weed both respire day and night. By day photosynthesis makes up the oxygen, at night it does not, so a weedy tank still needs air at night.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát kích thước giả sử bể cá của lớp trên hình (đáy 80 cm × 50 cm, thành cao 45 cm, mực nước 35 cm) rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed classroom fish tank specs above (80 × 50 cm base, 45 cm rim, 35 cm water) and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bể cá của lớp (giả sử): đáy 80 × 50 cm, thành bể 45 cm, mực nước 35 cm.', en: 'Assumed class tank: base 80 × 50 cm, rim 45 cm, water depth 35 cm.' }
        },
        questions: [
          { id: 'b7ft-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Tính thể tích nước (lít) trong bể cá của lớp theo kích thước trên hình.', en: 'Calculate the water volume (liters) in the classroom fish tank above.' },
            answer: 140, tolerance: 0, unit: { vi: 'lít', en: 'L' },
            commonErrors: [
              { value: 180, feedback: { vi: 'Con đã dùng chiều cao thành bể. Nước chỉ sâu tới đâu trên hình?', en: 'You used the wall height. How deep is the water in the picture?' } },
              { value: 140000, feedback: { vi: 'Con đang có số cm³. Bao nhiêu cm³ thì bằng 1 lít?', en: 'You have the number of cm³. How many cm³ make 1 liter?' } }
            ],
            wrongFeedback: { vi: 'Đổi chiều dài, chiều rộng và mực nước sang dm rồi nhân ba số.', en: 'Convert the length, width and water depth to dm, then multiply the three.' },
            explain: { vi: '8 dm × 5 dm × 3,5 dm = 140 dm³ = 140 lít.', en: '8 dm × 5 dm × 3.5 dm = 140 dm³ = 140 L.' } },

          { id: 'b7ft-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Tính diện tích mặt thoáng của nước trong bể cá trên theo đơn vị dm².', en: 'Calculate the water surface area of this tank in dm².' },
            answer: 40, tolerance: 0, unit: { vi: 'dm²', en: 'dm²' },
            commonErrors: [
              { value: 4000, feedback: { vi: 'Con đang có số cm². 1 dm² bằng bao nhiêu cm²?', en: 'You have the number of cm². How many cm² make 1 dm²?' } },
              { value: 28, feedback: { vi: 'Con đã nhân với mực nước. Mặt thoáng nhìn từ trên xuống, chỉ có dài và rộng.', en: 'You used the water depth. The surface seen from above has only length and width.' } }
            ],
            wrongFeedback: { vi: 'Đổi hai cạnh đáy sang dm rồi nhân với nhau.', en: 'Convert the two base sides to dm, then multiply them.' },
            explain: { vi: 'S = 8 dm × 5 dm = 40 dm².', en: 'S = 8 dm × 5 dm = 40 dm².' } },

          { id: 'b7ft-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mất điện, máy sục khí của bể cá lớp ngừng chạy. Trong lúc chờ có điện, cách nào giúp thêm oxygen vào nước?', en: 'The power is out and the class tank\'s air pump has stopped. While waiting, which step helps more oxygen get into the water?' },
            options: [
              { text: { vi: 'Múc nước trong bể rồi rót lại từ trên cao, nhiều lần', en: 'Scoop out tank water and pour it back from high up' }, correct: true, feedback: { vi: 'Chuẩn! Dòng nước rơi làm mặt nước xao động và cuốn theo không khí, nên oxygen tan vào nhanh hơn.', en: 'Right! Falling water stirs the surface and carries air in, so oxygen dissolves faster.' } },
              { text: { vi: 'Đậy thật kín nắp bể để oxygen khỏi bay ra bên ngoài', en: 'Close the lid tightly so that no oxygen can escape' }, feedback: { vi: 'Oxygen vào nước từ không khí phía trên. Đậy kín thì không khí mới không vào được.', en: 'Oxygen enters from the air above. A tight lid keeps fresh air out.' } },
              { text: { vi: 'Đặt bể ra chỗ nắng cho nước ấm lên, cá sẽ khoẻ hơn', en: 'Move the tank into the sun so warm water helps fish' }, feedback: { vi: 'Nước ấm lên giữ được ít oxygen hoà tan hơn (USGS), cá càng dễ thiếu khí.', en: 'Warmer water holds less dissolved oxygen (USGS), so the fish are worse off.' } },
              { text: { vi: 'Thả thêm vài con cá khoẻ để chúng khuấy động nước', en: 'Add a few strong fish so that they stir up the water' }, feedback: { vi: 'Thêm cá là thêm nơi tiêu thụ oxygen, nước càng nhanh cạn khí.', en: 'More fish use more oxygen, so the water runs out sooner.' } }
            ],
            explain: { vi: 'Oxygen từ không khí vào nước qua chỗ nước chạm không khí. Rót nước từ trên cao làm tăng chỗ tiếp xúc đó. Nhớ nhờ người lớn rút phích máy sục trước khi thò tay vào bể.', en: 'Oxygen enters where water meets air. Pouring from high up increases that contact. Ask an adult to unplug the pump before you put a hand in the tank.' } }
        ],
        mission: {
          vi: 'Nếu nhà hoặc lớp có bể cá (hoặc một hộp chữ nhật đựng nước), con thử đo chiều dài, chiều rộng và mực nước bằng cm, đổi sang dm rồi tính xem đang chứa bao nhiêu lít nước.',
          en: 'Measure a fish tank or rectangular water container at home in cm, convert to dm, and calculate its water volume in liters.'
        }
      },

      review: {
        cards: [
          { id: 'b7ft-r1', front: { vi: 'Công thức tính thể tích nước trong bể hình hộp chữ nhật (theo lít) là gì?', en: 'How do you calculate water volume in liters for a rectangular tank?' },
            back: { vi: 'Đổi dài, rộng, mực nước sang dm rồi tính V = dài × rộng × mực nước (1 dm³ = 1 lít).', en: 'Convert length, width, and water depth to dm, then V = l × w × h (1 dm³ = 1 L).' } },
          { id: 'b7ft-r2', front: { vi: 'Cá sống dưới nước lấy khí oxygen bằng cơ quan nào?', en: 'Which organ do fish use to take oxygen from water?' },
            back: { vi: 'Mang cá — hấp thụ khí oxygen hoà tan trong dòng nước chảy qua mang.', en: 'Gills — absorbing dissolved oxygen from water flowing over them.' } },
          { id: 'b7ft-r3', front: { vi: 'Vì sao hai bể cùng 36 lít nhưng bể mặt thoáng rộng hơn lại trao đổi khí tốt hơn?', en: 'Why does a wider-surface 36 L tank exchange gas better than a tall narrow one?' },
            back: { vi: 'Vì oxygen từ không khí hoà tan vào nước chủ yếu qua mặt thoáng S = dài × rộng.', en: 'Because oxygen dissolves from air across the top surface S = l × w.' } },
          { id: 'b7ft-r4', front: { vi: 'Nhiệt độ nước tăng làm lượng oxygen hoà tan thay đổi thế nào?', en: 'How does warmer water affect dissolved oxygen?' },
            back: { vi: 'Lượng oxygen hoà tan giảm xuống (USGS).', en: 'Dissolved oxygen decreases as water gets warmer (USGS).' } },
          { id: 'b7ft-r5', front: { vi: 'Lỗi hay gặp nhất khi tính thể tích nước bể cá là gì?', en: 'What is the most common mistake when computing fish tank water volume?' },
            back: { vi: 'Nhân với chiều cao thành bể thay vì mực nước thực tế (hoặc quên đổi cm³ sang lít).', en: 'Using rim height instead of water depth (or forgetting cm³ to L).' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
