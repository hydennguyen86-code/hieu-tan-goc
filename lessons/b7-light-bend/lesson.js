/* b7-light-bend - Cây nghiêng về cửa sổ bao nhiêu độ? (Liên môn KHTN 7 Cảm ứng ở thực vật x Toán 7 Góc).
 * Original text, problems and figures; aligned with KHTN 7 KNTT (Bài 33-35 Cảm ứng) & Toán 7 KNTT (Góc ở vị trí đặc biệt).
 * All stem tilt angles across days are assumed illustrative data (số liệu giả sử), unified as Day 0: 0°, Day 2: 12°, Day 4: 24°, Day 6: 35°.
 * Assumptions stated to learners: the ground is horizontal (nền nằm ngang) and the plant always leans to the same side (toward the light).
 * Grade-7 wording: "hai góc có tổng 90°" is used for complementary angles.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, vi, en, opts) {
    var o = opts || {};
    var fs = o.size || 21;
    var enFs = o.enSize || Math.max(18, fs - 3);
    var gap = Math.max(25, Math.ceil(fs * 1.15));
    var anc = o.anchor || 'middle';
    var w = o.weight || 800;
    var fill = o.fill || INK;
    return '<g class="bi-svg"><text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + gap) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="700" fill="' + fill + '" opacity="0.85">' + en + '</text></g>';
  }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 21) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 21, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* ---------- drawing kit: every angle is measured from the vertical (degrees, + = to the right) and drawn to scale ---------- */
  function polar(x, y, r, deg) { var a = deg * Math.PI / 180; return { x: x + r * Math.sin(a), y: y - r * Math.cos(a) }; }
  function leafAt(p, deg, s) {
    return '<path d="M0,0 C-7,-5 -8,-16 0,-24 C8,-16 7,-5 0,0 Z" transform="translate(' + r1(p.x) + ' ' + r1(p.y) + ') rotate(' + r1(deg) + ') scale(' + (s || 1) + ')" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>';
  }
  /** straight stem leaning deg from the vertical, base at (x, y) */
  function stem(x, y, len, deg, leaf) {
    var t = polar(x, y, len, deg);
    return leafAt(t, deg - 48, leaf) + leafAt(t, deg + 48, leaf) + seg(x, y, t.x, t.y, GREEN, 6);
  }
  function upright(x, y, len) { return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y - len) + '" stroke="#64748b" stroke-width="2" stroke-dasharray="6,5"/>'; }
  function ground(x1, x2, y) { return seg(x1, y, x2, y, '#475569', 3); }
  function arc(x, y, r, a, b, color) {
    var p = polar(x, y, r, a), q = polar(x, y, r, b);
    return '<path d="M' + r1(p.x) + ',' + r1(p.y) + ' A' + r + ',' + r + ' 0 0 1 ' + r1(q.x) + ',' + r1(q.y) + '" fill="none" stroke="' + color + '" stroke-width="3"/>';
  }
  function sun(x, y, r) {
    var s = '';
    for (var k = 0; k < 8; k++) { var a = polar(x, y, r + 5, k * 45), b = polar(x, y, r + 12, k * 45); s += seg(a.x, a.y, b.x, b.y, '#f59e0b', 3); }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>';
  }
  function arrow(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 11;
    return '<path d="M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2) + ' M' + r1(x2 - h * Math.cos(a - 0.5)) + ',' + r1(y2 - h * Math.sin(a - 0.5)) + ' L' + r1(x2) + ',' + r1(y2) +
      ' L' + r1(x2 - h * Math.cos(a + 0.5)) + ',' + r1(y2 - h * Math.sin(a + 0.5)) + '" fill="none" stroke="' + color + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function windowAt(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + FILL.yellow + '" stroke="#b45309" stroke-width="3"/>' + sun(x + w / 2, y + h * 0.27, 9) +
      seg(x + w / 2, y + h / 2, x + w / 2, y + h, '#b45309', 3) + seg(x, y + h / 2, x + w, y + h / 2, '#b45309', 3);
  }
  /** a bean shoot whose shaded (left) side is drawn as a longer red edge, bending to a light on the right */
  function bentShoot(x, y, k) {
    var tip = { x: x + 34 * k, y: y - 84 * k };
    return leafAt(tip, 0, k) + leafAt(tip, 84, k) +
      '<path d="M' + x + ',' + y + ' Q' + x + ',' + r1(y - 52 * k) + ' ' + r1(tip.x) + ',' + r1(tip.y) + '" fill="none" stroke="' + GREEN + '" stroke-width="' + r1(9 * k) + '" stroke-linecap="round"/>' +
      '<path d="M' + r1(x - 6 * k) + ',' + y + ' Q' + r1(x - 6 * k) + ',' + r1(y - 57 * k) + ' ' + r1(tip.x - 5 * k) + ',' + r1(tip.y - 5 * k) + '" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>';
  }
  /** half protractor, centre at (x, y): a tick every 15 degrees, long ticks at 0, 45 and 90 */
  function protractor(x, y, r) {
    var s = '<path d="M' + (x - r) + ',' + y + ' A' + r + ',' + r + ' 0 0 1 ' + (x + r) + ',' + y + ' Z" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    for (var a = -90; a <= 90; a += 15) { var p = polar(x, y, r, a), q = polar(x, y, r - (a % 45 ? 7 : 13), a); s += seg(p.x, p.y, q.x, q.y, BLUE, 2); }
    return s;
  }
  function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + RED + '"/>'; }
  function panel(y, h, fill, stroke) { return '<rect x="10" y="' + y + '" width="380" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>'; }

  /* Hook figure: Day 6, 35 deg from the vertical, 55 deg with the ground on the window side */
  var figHook = card(panel(10, 280, '#fff', GREEN) +
    B(200, 38, 'Đậu ngày 6 bên cửa sổ (giả sử)', 'Day 6 bean by a window (assumed)', 21, GREEN) +
    windowAt(306, 104, 72, 86) + ground(30, 370, 226) + upright(150, 226, 128) +
    arc(150, 226, 52, 0, 35, BLUE) + arc(150, 226, 34, 35, 90, ORANGE) + stem(150, 226, 120, 35) +
    F(174, 126, '35°', BLUE, 21) + F(209, 212, '55°', ORANGE, 21) +
    T(200, 250, 'Nền nằm ngang', 'Level ground', { size: 21, weight: 700, fill: '#475569' }), 300);

  /* Why figure 1: the shaded side grows faster; protractor centre at the stem base, 0 deg along the vertical */
  var picPhototropism = card(panel(10, 184, FILL.green, GREEN) +
    B(200, 38, 'Phía tối dài nhanh hơn nên cong', 'The shaded side grows faster', 21, GREEN) +
    sun(344, 108, 15) + arrow(316, 112, 262, 122, '#d97706') + arrow(318, 134, 262, 148, '#d97706') +
    ground(40, 360, 182) + bentShoot(200, 182, 1) +
    B(92, 112, 'Phía tối', 'Shaded side', 21, RED) + arrow(152, 128, 184, 134, RED) +
    panel(206, 212, FILL.yellow, ORANGE) +
    B(200, 234, 'Tâm ở gốc, 0° theo thẳng đứng', 'Centre at the base, 0° vertical', 21, ORANGE) +
    protractor(200, 404, 104) + upright(200, 404, 110) + stem(200, 404, 82, 25, 0.8) + ground(60, 340, 404) + dot(200, 404) +
    F(200, 288, '0°', BLUE, 21), 428);

  /* Why figure 2: one stem 20 deg from the vertical -> 20 + 70 = 90 and 70 + 110 = 180 */
  var picAngles = card(panel(10, 204, FILL.blue, BLUE) +
    B(200, 38, 'Hai góc có tổng 90° (phụ nhau)', 'Two angles summing to 90°', 21, BLUE) +
    ground(30, 180, 202) + upright(76, 202, 104) + arc(76, 202, 66, 0, 20, BLUE) + arc(76, 202, 34, 20, 90, ORANGE) + stem(76, 202, 88, 20, 0.7) +
    F(102, 90, '20°', BLUE, 21) + F(136, 186, '70°', ORANGE, 21) + F(281, 150, '20° + 70° = 90°', INK, 21) +
    panel(226, 204, FILL.purple, PURPLE) +
    B(200, 254, 'Hai góc kề bù (tổng 180°)', 'Supplementary angles (180°)', 21, PURPLE) +
    ground(24, 180, 418) + arc(92, 418, 34, 20, 90, ORANGE) + arc(92, 418, 26, -90, 20, PURPLE) + stem(92, 418, 100, 20, 0.7) +
    F(152, 402, '70°', ORANGE, 21) + F(58, 384, '110°', PURPLE, 21) + F(281, 366, '70° + 110° = 180°', INK, 21), 440);

  /* Connect figure: desk lamp on the left, stem 34 deg from the vertical toward it */
  var picConnect = card(panel(10, 262, '#fff', BLUE) +
    B(200, 38, 'Đèn bên trái (giả sử)', 'Lamp on the left (assumed)', 21, BLUE) +
    '<path d="M66,128 L46,196 L112,164 Z" fill="' + FILL.yellow + '"/>' + ground(24, 376, 208) +
    '<path d="M40,206 L40,132 L62,116" fill="none" stroke="#334155" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect x="22" y="200" width="36" height="8" rx="3" fill="#334155"/><path d="M52,122 L70,96 L94,128 L66,140 Z" fill="' + BLUE + '" stroke="#1e3a8a" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="82" cy="138" r="8" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' + arrow(104, 142, 146, 152, '#d97706') +
    upright(232, 208, 120) + arc(232, 208, 54, -34, 0, BLUE) + stem(232, 208, 105, -34) +
    F(210, 146, '34°', BLUE, 21) +
    T(200, 232, 'Nền nằm ngang', 'Level ground', { size: 21, weight: 700, fill: '#475569' }), 282);

  /* Apply figure: the 6-day log (assumed): 0, 12, 24, 35 deg, every stem drawn to scale */
  var figApply = (function () {
    function cell(x, y, day, deg, color) {
      return B(x, y + 28, 'Ngày ' + day + ': ' + deg + '°', 'Day ' + day + ': ' + deg + '°', 21, color) +
        ground(x - 62, x + 74, y + 142) + upright(x - 16, y + 142, 78) + stem(x - 16, y + 142, 68, deg, 0.7);
    }
    return card(panel(10, 372, '#fff', GREEN) + '<rect x="10" y="10" width="380" height="62" rx="12" fill="' + FILL.green + '"/>' +
      B(200, 36, 'Góc nghiêng đậu non (giả sử)', 'Bean tilt from vertical (assumed)', 21, GREEN) +
      seg(10, 72, 390, 72, GREEN, 2) + seg(10, 226, 390, 226, '#cbd5e1', 1.5) + seg(200, 72, 200, 382, '#cbd5e1', 1.5) +
      cell(105, 74, 0, 0, INK) + cell(295, 74, 2, 12, BLUE) + cell(105, 228, 4, 24, ORANGE) + cell(295, 228, 6, 35, GREEN), 392);
  })();

  /* Summary concept map (400 x 650, Rule 91) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 650" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="650" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="186" height="222" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="10" y="10" width="380" height="76" rx="16" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3.5"/>' +
      B(200, 40, 'HƯỚNG SÁNG VÀ GÓC NGHIÊNG', 'PHOTOTROPISM AND TILT', 21, '#14532d');
    s += cell(10, 98, GREEN) + B(103, 128, 'Hướng sáng', 'Phototropism', 21, GREEN) +
      sun(158, 196, 11) + arrow(138, 200, 122, 206, '#d97706') + ground(34, 172, 258) + bentShoot(76, 258, 0.9) +
      B(103, 284, 'Cong về sáng', 'Bends to light', 21, INK);
    s += cell(204, 98, BLUE) + B(297, 128, 'Tổng bằng 90°', 'Sum is 90°', 21, BLUE) +
      ground(240, 360, 258) + upright(268, 258, 90) + arc(268, 258, 50, 0, 25, BLUE) + arc(268, 258, 34, 25, 90, ORANGE) + stem(268, 258, 74, 25, 0.8) +
      B(297, 284, 'Nghiêng + đất', 'Tilt + ground', 21, INK);
    s += cell(10, 332, PURPLE) + B(103, 362, 'Tổng bằng 180°', 'Sum is 180°', 21, PURPLE) +
      ground(34, 172, 492) + arc(100, 492, 34, 25, 90, ORANGE) + arc(100, 492, 26, -90, 25, PURPLE) + stem(100, 492, 82, 25, 0.8) +
      B(103, 518, 'Hai góc kề bù', 'Supplementary', 21, INK);
    s += cell(204, 332, ORANGE) + B(297, 362, 'Đặt thước đo', 'Protractor', 21, ORANGE) +
      protractor(297, 492, 78) + upright(297, 492, 84) + stem(297, 492, 60, 25, 0.7) + dot(297, 492) +
      B(297, 518, '0° thẳng đứng', '0° on vertical', 21, INK);
    s += '<rect x="10" y="566" width="380" height="72" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(24, 594) + B(218, 594, 'Nghiêng + đất: KHÔNG là 180°', 'Tilt + ground is NOT 180°', 21, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Rule 91): one drawing and one short label each */
  function kpLabel(vi, en, color) { return B(200, 164, vi, en, 21, color); }
  var kpPhoto = card(sun(318, 46, 15) + arrow(290, 54, 250, 66, '#d97706') + arrow(296, 78, 250, 90, '#d97706') + ground(70, 330, 134) + bentShoot(190, 134, 1.15) +
    kpLabel('Ngọn cong về phía sáng', 'Shoots bend toward light', GREEN), 202);
  var kpComp = card(ground(90, 310, 134) + upright(180, 134, 118) + arc(180, 134, 62, 0, 28, BLUE) + arc(180, 134, 40, 28, 90, ORANGE) + stem(180, 134, 100, 28) +
    kpLabel('Góc nghiêng + góc đất = 90°', 'Tilt + ground angle = 90°', BLUE), 202);
  var kpSupp = card(ground(70, 330, 134) + arc(190, 134, 46, 28, 90, ORANGE) + arc(190, 134, 36, -90, 28, PURPLE) + stem(190, 134, 104, 28) +
    kpLabel('Hai góc hai phía = 180°', 'Both ground sides = 180°', PURPLE), 202);
  var kpTurn = card(protractor(200, 134, 112) + upright(200, 134, 116) + '<g opacity="0.35">' + stem(200, 134, 84, 12, 0.7) + stem(200, 134, 84, 24, 0.7) + '</g>' + stem(200, 134, 84, 35, 0.7) + dot(200, 134) +
    kpLabel('Đo từ 0° thẳng đứng', 'Measure from 0° vertical', ORANGE), 202);

  KL.registerLesson({
    id: 'b7-light-bend',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Đặt chậu cây cạnh cửa sổ trên nền nằm ngang: đo góc nghiêng thân cây theo ngày và tính góc với mặt đất (hai góc có tổng 90°, hai góc kề bù) thế nào?',
      en: 'Place a potted plant by a window on level ground: how do you track its tilt by day and work out its angles with the ground (two angles summing to 90°, and a supplementary pair)?'
    },

    terms: [
      { vi: 'tính hướng sáng dương', en: 'positive phototropism', note: { vi: 'phản ứng sinh trưởng làm ngọn cây uốn cong về phía nguồn ánh sáng', en: 'growth response bending a plant shoot toward a light source' } },
      { vi: 'hai góc phụ nhau', en: 'complementary angles', note: { vi: 'hai góc có tổng số đo bằng 90°, như góc với phương thẳng đứng và góc với mặt đất nằm ngang', en: 'two angles whose sum is 90°, such as the tilt from vertical and the angle with level ground' } },
      { vi: 'hai góc kề bù', en: 'supplementary adjacent angles', note: { vi: 'hai góc chung cạnh và hai cạnh ngoài thẳng hàng, có tổng số đo bằng 180°', en: 'two adjacent angles along a straight line summing to 180°' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Thí nghiệm KHTN 7 chứng minh tính hướng sáng', en: 'Grade 7 phototropism experiment in plants' },
        url: 'https://www.youtube.com/watch?v=HAPj18PPY3s' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7 Bài 35: Thực hành cảm ứng ở thực vật', en: 'Grade 7 Science: Plant response lab' },
        url: 'https://www.youtube.com/watch?v=DmEgji4sOT8' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7 Bài 34: Ứng dụng tính hướng sáng ở cây', en: 'Grade 7 Science: Applying plant phototropism' },
        url: 'https://www.youtube.com/watch?v=y1YGGyKNETI' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thí nghiệm cây hướng về ánh sáng (tiếng Anh)', en: 'Phototropism plant bending toward light time lapse' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('phototropism plant bending toward light time lapse') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hai góc phụ nhau và kề bù lớp 7 (tiếng Anh)', en: 'Complementary and supplementary angles grade 7 math' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('complementary and supplementary angles grade 7 math') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Đặt chậu cây đậu trên nền nằm ngang, cạnh cửa sổ kín gió (giả sử). Sau 6 ngày thân cây nghiêng về phía cửa sổ 35° so với phương thẳng đứng và tạo góc 55° với mặt đất. Bình nhận xét: "Góc với phương thẳng đứng và góc với mặt đất lúc nào cũng bằng nhau!"',
          en: 'A potted bean sits on level ground by a closed window (assumed). After 6 days it leans toward the window, 35° from vertical, making 55° with the ground. Binh says: "The angle with vertical and the angle with the ground are always equal!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Chậu đậu ngày 6 trên nền nằm ngang, cạnh cửa sổ bên phải (giả sử): nghiêng về phía cửa sổ 35° so với phương thẳng đứng, tạo góc 55° với mặt đất.', en: 'Day 6 potted bean on level ground by a right-hand window (assumed): leans toward the window 35° from vertical, 55° with the ground.' }
        },
        prompt: { vi: 'Theo con, nhận xét của Bình đúng hay sai?', en: 'Is Binh’s claim right or wrong?' },
        options: [
          { text: { vi: 'Đúng, vì thân cây thẳng nên chia đều mọi góc quanh gốc', en: 'Right, a straight stem always splits angles equally' } },
          { text: { vi: 'Sai, hai góc này có tổng 90°, chỉ bằng nhau ở 45°', en: 'Wrong, the two angles sum to 90°, equal only at 45°' } },
          { text: { vi: 'Sai, hai góc này kề bù nên tổng luôn bằng 180°', en: 'Wrong, they are supplementary and always sum to 180°' } }
        ],
        answer: 1,
        reveal: {
          vi: '**Sai!** Mặt đất nằm ngang nên phương thẳng đứng vuông góc với nó (**90°**). Vì vậy đây là hai góc có tổng 90° (hai góc phụ nhau): 35° + 55° = 90°. Chúng chỉ bằng nhau khi cây nghiêng đúng 45°.',
          en: '**Wrong!** The ground is level, so the vertical is perpendicular to it (**90°**). The two angles therefore sum to 90° (complementary): 35° + 55° = 90°, equal only at 45°.'
        }
      },

      explore: {
        intro: {
          vi: 'Đổi vị trí cửa sổ và chọn số ngày (số liệu giả sử) để quan sát ngọn cây nghiêng trên thước đo góc rồi giải hai nhiệm vụ.',
          en: 'Switch window sides and days (assumed data) to watch the shoot bend across the protractor, then solve both tasks.'
        },
        widget: 'b7-light-bend/phototropism-angle',
        tasks: [
          { id: 'try-side', auto: true, text: { vi: 'Đổi cửa sổ sang bên trái để thấy cây đổi chiều nghiêng.', en: 'Move the window to the left to reverse the bend.' } },
          { id: 'try-days', auto: true, text: { vi: 'Chọn ngày thứ 6 để quan sát độ nghiêng tăng dần.', en: 'Select Day 6 to see the tilt grow over time.' } },
          { id: 'check-comp', auto: true, text: { vi: 'Tính góc giữa thân cây và mặt đất ở ngày thứ 5 (góc này và góc 30° có tổng 90°).', en: 'Find the ground angle on Day 5 (it and the 30° tilt sum to 90°).' } },
          { id: 'check-supp', auto: true, text: { vi: 'Tính góc kề bù phía đối diện trên mặt đất ở ngày thứ 6 (kề bù với 55°).', en: 'Find the opposite ground angle on Day 6 (supplement of 55°).' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Cảm ứng hướng sáng làm thân cây cong về cửa sổ, còn hình học góc giúp ta đo chính xác độ nghiêng và tính các góc liên quan theo từng ngày.',
            en: 'Phototropism bends shoots toward a window, while angle geometry lets us measure the tilt and compute related angles day by day.'
          } },
          { type: 'chain', title: { vi: 'Đo độ nghiêng hướng sáng và quan hệ góc 90°, 180°', en: 'Measuring phototropism tilt and 90° / 180° angle pairs' }, items: [
            { svg: picPhototropism, alt: { vi: 'Trên: mặt trời ở bên phải, phía tối bên trái của thân dài hơn nên ngọn cong sang phải. Dưới: thước đo góc có tâm ở gốc cây, vạch 0° theo phương thẳng đứng.', en: 'Top: the sun is on the right; the shaded left side of the stem is longer, so the shoot bends right. Bottom: a protractor centred at the stem base with 0° along the vertical.' },
              text: { vi: 'Đặt tâm thước ở gốc, **0° theo phương thẳng đứng** để đo góc nghiêng.', en: 'Place the protractor centre at the base with **0° on vertical** to read tilt.' } },
            { svg: picAngles, alt: { vi: 'Thân cây nghiêng 20° trên nền nằm ngang. Trên: góc 20° và góc 70° có tổng 90° (phụ nhau). Dưới: góc 70° và góc 110° ở hai phía thân cây kề bù, tổng 180°.', en: 'A stem leaning 20° on level ground. Top: the 20° and 70° angles sum to 90° (complementary). Bottom: the 70° and 110° angles on the two sides are supplementary, 180° in total.' },
              text: { vi: 'Nền nằm ngang: góc nghiêng và góc với mặt đất có **tổng 90°**; hai góc hai phía mặt đất **kề bù (tổng 180°)**.', en: 'Level ground: the tilt and the ground angle **sum to 90°**; the two angles on either side along the ground are **supplementary (sum 180°)**.' } }
          ] },
          { type: 'check', question: { id: 'b7lb-c1', type: 'mcq',
            prompt: { vi: 'Lan đặt tâm thước ở gốc cây nhưng căn vạch 0° theo mặt đất nằm ngang phía cửa sổ, đọc được 52°. Cây nghiêng bao nhiêu độ so với phương thẳng đứng?', en: 'Lan centres the protractor at the stem base but lines 0° up with the level ground on the window side and reads 52°. How far does the stem lean from vertical?' },
            options: [
              { text: { vi: 'Nghiêng 38°', en: 'A 38° lean' }, correct: true, feedback: { vi: 'Đúng! Số 52° là góc với mặt đất. Góc này và góc nghiêng ghép thành một góc vuông.', en: 'Right! 52° is the angle with the ground. It and the lean together make one right angle.' } },
              { text: { vi: 'Nghiêng 52°', en: 'A 52° lean' }, feedback: { vi: 'Vạch 0° của Lan nằm dọc mặt đất, nên 52° chưa phải góc so với phương thẳng đứng.', en: 'Lan’s 0° line runs along the ground, so 52° is not yet the angle from vertical.' } },
              { text: { vi: 'Nghiêng 128°', en: 'A 128° lean' }, feedback: { vi: '128° là góc với mặt đất ở phía bên kia thân cây.', en: '128° is the ground angle on the other side of the stem.' } },
              { text: { vi: 'Nghiêng 142°', en: 'A 142° lean' }, feedback: { vi: 'Cây đang nghiêng thì góc so với phương thẳng đứng phải nhỏ hơn 90°.', en: 'For a leaning stem, the angle from vertical must be less than 90°.' } }
            ],
            explain: { vi: 'Đổi vạch 0° là đổi góc đang đo. Lan đo góc với mặt đất, nên góc nghiêng là 90° − 52° = 38°.', en: 'Moving the 0° line changes which angle is read. Lan measured the ground angle, so the lean is 90° − 52° = 38°.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo tránh nhầm 90° và 180°:** Nền nằm ngang nên góc nghiêng và góc với mặt đất có tổng **90°**; hai phía trên cùng mặt đất có tổng **180°** (kề bù). Các bài dưới coi cây nghiêng về cùng một phía.',
            en: '**Avoid mixing 90° and 180°:** The ground is level, so the tilt and the ground angle sum to **90°**; the two sides along the same ground sum to **180°** (supplementary). The questions below assume the plant leans to one same side.'
          } },
          { type: 'check', question: { id: 'b7lb-c2', type: 'mcq',
            prompt: { vi: 'Cùng một thân cây trên nền nằm ngang, Nam ghi góc với mặt đất phía cửa sổ là 64°, phía đối diện là 126°. Bản ghi này có hợp lí không?', en: 'For one stem on level ground, Nam records 64° with the ground on the window side and 126° on the opposite side. Does this record make sense?' },
            options: [
              { text: { vi: 'Không, vì hai góc này cộng lại thành 190°', en: 'No, because these two angles add up to 190°' }, correct: true, feedback: { vi: 'Đúng! Hai góc hai phía ghép thành góc bẹt, nên tổng phải là 180°. Nam cần đo lại.', en: 'Right! The two sides together make a straight angle, so the sum must be 180°. Nam should measure again.' } },
              { text: { vi: 'Có, vì một góc nhọn đi kèm một góc tù', en: 'Yes, because one is acute and one is obtuse' }, feedback: { vi: 'Một nhọn, một tù là chưa đủ. Phải xem hai góc cộng lại bằng bao nhiêu.', en: 'One acute and one obtuse is not enough. Check what the two angles add up to.' } },
              { text: { vi: 'Không, vì hai góc này phải bằng hệt nhau', en: 'No, because these two angles must be equal' }, feedback: { vi: 'Hai góc hai phía chỉ bằng nhau khi cây đứng thẳng. Cây này đang nghiêng.', en: 'The two sides are equal only when the stem is upright. This one is leaning.' } },
              { text: { vi: 'Có, vì cây nghiêng thì tổng nào cũng được', en: 'Yes, because a leaning stem allows any sum' }, feedback: { vi: 'Cây nghiêng bao nhiêu thì hai góc hai phía vẫn ghép thành một góc bẹt.', en: 'However much the stem leans, the two sides still make a straight angle.' } }
            ],
            explain: { vi: 'Hai góc ở hai phía thân cây, cùng trên mặt đất, là hai góc kề bù. 64° + 126° = 190°, khác 180°, nên có ít nhất một số đo sai.', en: 'The two angles on either side of the stem along the ground are supplementary. 64° + 126° = 190°, not 180°, so at least one reading is wrong.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô có hình: ngọn cong về phía sáng; góc nghiêng và góc với mặt đất có tổng 90° (phụ nhau); hai góc kề bù có tổng 180°; thước đo góc đặt tâm ở gốc, 0° thẳng đứng.', en: 'Four picture boxes: a shoot bending to light; the tilt and the ground angle sum to 90° (complementary); supplementary angles sum to 180°; a protractor centred at the base with 0° vertical.' },
          caption: { vi: 'Tóm tắt cách đo độ nghiêng hướng sáng và các quan hệ góc liên quan.', en: 'Summary of measuring phototropism tilt and related angle pairs.' }
        },
        keyPoints: [
          { svg: kpPhoto, alt: { vi: 'Ngọn cây cong về phía mặt trời ở bên phải.', en: 'A shoot bending toward the sun on the right.' },
            text: { vi: 'Ngọn cây hướng sáng dương nhờ tế bào phía tối giãn dài nhanh hơn.', en: 'Shoots bend toward light as shaded-side cells elongate faster.' } },
          { svg: kpComp, alt: { vi: 'Thân cây nghiêng: góc với phương thẳng đứng và góc với mặt đất có tổng 90°.', en: 'A leaning stem: its angle from vertical and its ground angle sum to 90°.' },
            text: { vi: 'Nền nằm ngang: góc nghiêng và góc với mặt đất có tổng 90°.', en: 'Level ground: the tilt and the ground angle sum to 90°.' } },
          { svg: kpSupp, alt: { vi: 'Hai góc giữa thân cây và mặt đất ở hai phía có tổng 180°.', en: 'The two angles between the stem and the ground sum to 180°.' },
            text: { vi: 'Hai góc hai phía thân cây trên mặt đất kề bù nhau (tổng 180°).', en: 'The two ground angles on either side of the stem are supplementary (180°).' } },
          { svg: kpTurn, alt: { vi: 'Thước đo góc đặt tâm ở gốc cây, 0° thẳng đứng, thân cây nghiêng dần qua các ngày.', en: 'A protractor centred at the stem base, 0° vertical, with the stem leaning more day by day.' },
            text: { vi: 'Đo góc theo ngày từ mốc 0° thẳng đứng để so tốc độ nghiêng.', en: 'Measure daily angles from 0° vertical to track bending speed.' } }
        ],
        links: [
          { lesson: 'b7-responses', note: { vi: 'Bài Cảm ứng ở sinh vật giới thiệu đầy đủ hướng sáng, hướng nước, hướng tiếp xúc và tập tính.', en: 'Responses covers phototropism, hydrotropism, thigmotropism, and animal behaviour.' } },
          { lesson: 'm7-angles', note: { vi: 'Bài Góc ở vị trí đặc biệt luyện thêm hai góc kề bù, đối đỉnh và tia phân giác.', en: 'Special angles practises supplementary, vertical angles, and angle bisectors.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b7lb-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Đèn bàn bên trái, nền nằm ngang (giả sử): thân cây nghiêng 34° so với phương thẳng đứng, về phía đèn.', en: 'Desk lamp on the left, level ground (assumed): the stem leans 34° from vertical toward the lamp.' }
            },
            prompt: { vi: 'Nền nằm ngang. Dời đèn bàn từ bên trái sang bên phải chậu rồi chờ vài ngày. Ngọn cây và góc với mặt đất bên trái đổi thế nào?', en: 'The ground is level. The desk lamp is moved from the left to the right of the pot for several days. How do the shoot and the left-side ground angle change?' },
            options: [
              { text: { vi: 'Ngọn chuyển hướng sang phải, góc mặt đất bên trái lớn hơn', en: 'Shoot bends toward the right; left ground angle increases' }, correct: true, feedback: { vi: 'Chuẩn! Ngọn hướng sáng chuyển dần sang phía đèn bên phải, nên góc với mặt đất bên trái mở rộng từ nhọn sang tù.', en: 'Spot on! Phototropism turns the shoot toward the right lamp, so the left-side ground angle widens from acute to obtuse.' } },
              { text: { vi: 'Ngọn vẫn nghiêng sang trái, góc mặt đất bên trái giữ nguyên', en: 'Shoot stays leaning left; the left ground angle stays fixed' }, feedback: { vi: 'Khi nguồn sáng đổi phía, tế bào phía tối mới dài nhanh hơn nên ngọn không giữ hướng cũ.', en: 'When the light moves, the newly shaded side elongates faster, so the shoot does not keep its old lean.' } },
              { text: { vi: 'Ngọn chuyển hướng sang phải, góc mặt đất bên trái nhỏ đi', en: 'Shoot bends toward the right; left ground angle shrinks' }, feedback: { vi: 'Ngọn chuyển sang phải là đúng, nhưng khi thân rời xa mặt đất bên trái thì góc bên trái mở ra hay khép lại?', en: 'The shoot turning right is correct, but as the stem moves away from the left side of the ground, does that angle open up or close?' } },
              { text: { vi: 'Ngọn mọc thẳng đứng lên, góc mặt đất bên trái thành 34°', en: 'Shoot grows straight up; the left ground angle becomes 34°' }, feedback: { vi: 'Đèn chiếu một phía bên phải làm ngọn tiếp tục cong sang phải, và nếu thẳng đứng thì góc với mặt đất là 90°.', en: 'Side lighting from the right bends the shoot right; even a vertical stem makes 90° with the ground, not 34°.' } }
            ],
            explain: { vi: 'Nhờ tính hướng sáng dương, ngọn cây quay dần về phía đèn bên phải, làm góc với mặt đất bên trái mở rộng (vượt 90°).', en: 'Positive phototropism turns the shoot toward the right-hand lamp, widening the left-side ground angle past 90°.' } },

          { id: 'b7lb-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trên nền nằm ngang, cây luôn nghiêng về cùng một phía: ngày 2 nghiêng 12°, ngày 6 nghiêng 35° (giả sử). Góc nghiêng đã tăng bao nhiêu độ?', en: 'On level ground, a plant always leans to the same side: 12° on Day 2 and 35° on Day 6 (assumed). By how many degrees did the lean grow?' },
            answer: 23, tolerance: 0, unit: { vi: 'độ', en: '°' },
            commonErrors: [
              { value: 47, feedback: { vi: 'Đó là tổng hai góc. Đề hỏi phần tăng thêm từ ngày 2 đến ngày 6.', en: 'That is the sum of the two angles. The question asks how much was added from Day 2 to Day 6.' } }
            ],
            wrongFeedback: { vi: 'So góc ngày sau với góc ngày trước: hơn nhau bao nhiêu?', en: 'Compare the later angle with the earlier one: how much bigger is it?' },
            explain: { vi: '35° − 12° = 23°.', en: '35° − 12° = 23°.' } },

          { id: 'b7lb-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Trên nền nằm ngang, Khoa căn vạch 0° thẳng đứng, đặt tâm thước ở mép chậu phía cửa sổ rồi đo lúc giữa trưa. Số đọc được nhỏ hơn góc thật. Vì sao?', en: 'On level ground, Khoa sets 0° vertical, puts the protractor centre at the pot rim on the window side and measures at noon. The reading is smaller than the true angle. Why?' },
            options: [
              { text: { vi: 'Tâm thước không nằm ở đỉnh của góc cần đo', en: 'The centre is not at the vertex of the angle' }, correct: true, feedback: { vi: 'Đúng! Đỉnh góc là gốc cây. Tâm thước ở chỗ khác thì thân cây cắt thước ở vạch khác.', en: 'Right! The vertex is the stem base. With the centre elsewhere, the stem crosses the scale at another mark.' } },
              { text: { vi: 'Vạch 0° phải nằm dọc theo mặt đất nằm ngang', en: 'The 0° mark should lie along the level ground' }, feedback: { vi: 'Muốn đọc thẳng góc nghiêng thì căn 0° theo phương thẳng đứng là đúng.', en: 'To read the lean directly, setting 0° vertical is correct.' } },
              { text: { vi: 'Khoa quên cộng thêm 90° vào số vừa đọc được', en: 'Khoa forgot to add 90° to that first reading' }, feedback: { vi: 'Góc nghiêng của thân cây là góc nhọn, không cộng thêm 90°.', en: 'The lean of the stem is an acute angle, so 90° is not added.' } },
              { text: { vi: 'Giữa trưa thân cây tạm đứng thẳng lên một lúc', en: 'At noon the stem stands upright for a while' }, feedback: { vi: 'Thân cây cong dần qua nhiều ngày, không tự đứng thẳng rồi cong lại trong một buổi.', en: 'A stem bends over days. It does not straighten and bend again within hours.' } }
            ],
            explain: { vi: 'Đo góc thì tâm thước phải trùng đỉnh của góc, ở đây là gốc cây.', en: 'When measuring an angle, the protractor centre must sit on the vertex, here the stem base.' } },

          { id: 'b7lb-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trên nền nằm ngang, thân cây tạo góc 63° với mặt đất phía cửa sổ (giả sử). Góc giữa thân cây và mặt đất ở phía đối diện là bao nhiêu độ?', en: 'On level ground, a stem makes a 63° angle with the ground on the window side (assumed). What is the angle between the stem and the ground on the opposite side?' },
            answer: 117, tolerance: 0, unit: { vi: 'độ', en: '°' },
            commonErrors: [
              { value: 27, feedback: { vi: '27° là góc nghiêng so với phương thẳng đứng, chưa phải góc với mặt đất ở phía đối diện.', en: '27° is the lean from vertical, not the ground angle on the opposite side.' } }
            ],
            wrongFeedback: { vi: 'Hai góc ở hai phía thân cây ghép thành một góc bẹt.', en: 'The two angles on either side of the stem make a straight angle.' },
            explain: { vi: '180° − 63° = 117°.', en: '180° − 63° = 117°.' } },

          { id: 'b7lb-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nền vẫn nằm ngang, cây vẫn nghiêng về phía cửa sổ. Nếu góc nghiêng so với phương thẳng đứng tăng 8°, góc với mặt đất phía cửa sổ đổi thế nào?', en: 'The ground is still level and the plant still leans toward the window. If the lean from vertical grows by 8°, how does the window-side ground angle change?' },
            options: [
              { text: { vi: 'Giảm đi đúng 8° để giữ tổng luôn 90°', en: 'Decreases by 8° to keep the 90° sum' }, correct: true, feedback: { vi: 'Đúng! Hai góc này luôn có tổng 90°, nên góc này tăng 8° thì góc kia giảm 8°.', en: 'Right! The two angles always sum to 90°, so adding 8° to one takes 8° from the other.' } },
              { text: { vi: 'Tăng thêm đúng 8° cùng chiều với thân', en: 'Increases by 8° in step with the tilt' }, feedback: { vi: 'Nếu cả hai góc cùng tăng 8° thì tổng sẽ vượt quá 90°.', en: 'If both angles increased by 8°, their sum would exceed 90°.' } },
              { text: { vi: 'Giữ nguyên như cũ, không thay đổi', en: 'Stays the same without any change' }, feedback: { vi: 'Thân cây nghiêng thấp xuống gần mặt đất hơn nên góc với mặt đất phải nhỏ lại.', en: 'Leaning closer to the ground makes the ground angle smaller.' } },
              { text: { vi: 'Giảm đi đúng 16°, gấp đôi độ tăng', en: 'Decreases by 16°, twice the change' }, feedback: { vi: 'Tổng luôn bằng 90° nên mức giảm bằng đúng mức tăng, không gấp đôi.', en: 'The sum stays 90°, so the decrease equals the increase, not double it.' } }
            ],
            explain: { vi: 'Góc nghiêng và góc với mặt đất luôn có tổng 90°, nên góc nghiêng tăng 8° thì góc với mặt đất giảm 8°.', en: 'The tilt and the ground angle always sum to 90°, so an 8° tilt increase causes an 8° ground-angle decrease.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng theo dõi góc nghiêng giả sử của chậu đậu non trong 6 ngày trên hình rồi trả lời 3 câu hỏi. Chậu đặt trên nền nằm ngang và cây luôn nghiêng về cùng một phía (phía cửa sổ).',
          en: 'Read the assumed 6-day tilt log of a bean seedling above and answer 3 questions. The pot stands on level ground and the plant always leans to the same side (toward the window).'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng đo góc nghiêng đậu non so với phương thẳng đứng (giả sử, nền nằm ngang, cây nghiêng về cùng một phía): Ngày 0: 0°, Ngày 2: 12°, Ngày 4: 24°, Ngày 6: 35°.', en: 'Assumed bean tilt from vertical: Day 0: 0°, Day 2: 12°, Day 4: 24°, Day 6: 35°.' }
        },
        questions: [
          { id: 'b7lb-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng trên, ở ngày thứ 2 thân cây nghiêng 12° so với phương thẳng đứng. Góc giữa thân cây và mặt đất phía cửa sổ là bao nhiêu độ?', en: 'From the table above, on Day 2 the stem tilts 12° from vertical. What is the angle between the stem and the ground on the window side?' },
            answer: 78, tolerance: 0, unit: { vi: 'độ', en: '°' },
            commonErrors: [
              { value: 168, feedback: { vi: 'Con đã trừ từ góc bẹt. Phương thẳng đứng và mặt đất phía cửa sổ tạo thành góc gì?', en: 'You subtracted from a straight angle. What kind of angle do the vertical and the window-side ground make?' } }
            ],
            wrongFeedback: { vi: 'Góc nghiêng và góc cần tìm nằm trong cùng một góc vuông.', en: 'The lean and the angle you want sit inside one right angle.' },
            explain: { vi: '90° − 12° = 78°.', en: '90° − 12° = 78°.' } },

          { id: 'b7lb-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ở ngày thứ 4, bảng ghi thân cây nghiêng 24° so với phương thẳng đứng. Tính góc tù giữa thân cây và mặt đất ở phía đối diện cửa sổ (đơn vị độ).', en: 'On Day 4, the table shows a 24° tilt from vertical. Find the obtuse angle between the stem and the ground on the side away from the window (in degrees).' },
            answer: 114, tolerance: 0, unit: { vi: 'độ', en: '°' },
            commonErrors: [
              { value: 66, feedback: { vi: '66° là góc nhọn ở phía cửa sổ. Đề hỏi góc tù ở phía bên kia.', en: '66° is the acute angle on the window side. The question asks for the obtuse angle on the other side.' } }
            ],
            wrongFeedback: { vi: 'Tìm góc với mặt đất phía cửa sổ trước, rồi nghĩ tới hai góc kề bù.', en: 'Find the window-side ground angle first, then think of supplementary angles.' },
            explain: { vi: 'Góc phía cửa sổ = 90° − 24° = 66° → góc kề bù phía đối diện = 180° − 66° = 114° (cũng bằng 90° + 24°).', en: 'Window-side angle = 90° − 24° = 66° -> opposite angle = 180° − 66° = 114° (also 90° + 24°).' } },

          { id: 'b7lb-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'So sánh mức tăng góc nghiêng giữa các khoảng 2 ngày liên tiếp trong bảng trên, khoảng nào thân cây tăng góc ít nhất?', en: 'Comparing the tilt gain across each 2-day interval in the table above, which interval had the smallest increase?' },
            options: [
              { text: { vi: 'Khoảng từ ngày 4 đến ngày 6 là ít nhất', en: 'The Days 4 to 6 interval is smallest' }, correct: true, feedback: { vi: 'Chính xác! Ngày 0→2 tăng 12°, ngày 2→4 tăng 12°, còn ngày 4→6 tăng 11° (ít nhất).', en: 'Exact! Days 0→2 gained 12°, Days 2→4 gained 12°, while Days 4→6 gained 11° (smallest).' } },
              { text: { vi: 'Khoảng từ ngày 0 đến ngày 2 là ít nhất', en: 'The Days 0 to 2 interval is smallest' }, feedback: { vi: 'Ngày 0→2 tăng 12° − 0° = 12°. Con tính tiếp hiệu hai khoảng còn lại để so sánh.', en: 'Days 0 to 2 increase by 12° − 0° = 12°. Calculate the other two intervals to compare.' } },
              { text: { vi: 'Khoảng từ ngày 2 đến ngày 4 là ít nhất', en: 'The Days 2 to 4 interval is smallest' }, feedback: { vi: 'Ngày 2→4 tăng 24° − 12° = 12°. Con tính tiếp hiệu hai khoảng còn lại để so sánh.', en: 'Days 2 to 4 increase by 24° − 12° = 12°. Calculate the other two intervals to compare.' } },
              { text: { vi: 'Cả ba khoảng hai ngày tăng bằng nhau', en: 'All three 2-day intervals match equally' }, feedback: { vi: 'Kiểm lại hiệu từng đợt: 12°, 12° và 11° không hoàn toàn bằng nhau.', en: 'Check the differences: 12°, 12°, and 11° are not all equal.' } }
            ],
            explain: { vi: 'Mức tăng lần lượt là 12° (ngày 0→2), 12° (ngày 2→4) và 11° (ngày 4→6), nên khoảng ngày 4→6 ít nhất.', en: 'The gains are 12° (Days 0→2), 12° (Days 2→4), and 11° (Days 4→6), so Days 4→6 is smallest.' } }
        ],
        mission: {
          vi: 'Con hãy thử đặt một chậu đậu xanh nhỏ cạnh cửa sổ, dùng thước đo góc giấy đặt tâm ở gốc (0° thẳng đứng) để ghi góc nghiêng ngày 2, ngày 4 và ngày 6 nhé.',
          en: 'Try placing a small mung-bean pot by a window, centre a paper protractor at the base (0° vertical), and log its tilt on Days 2, 4, and 6.'
        }
      },

      review: {
        cards: [
          { id: 'b7lb-r1', front: { vi: 'Khi thân cây mọc thẳng đứng (góc nghiêng 0°), góc giữa thân cây và mặt đất hai bên bằng bao nhiêu?', en: 'When a stem stands straight up (0° tilt), what angle does it make with the ground on each side?' },
            back: { vi: 'Cả hai bên đều tạo góc vuông 90° với mặt đất.', en: 'Both sides form a 90° right angle with the ground.' } },
          { id: 'b7lb-r2', front: { vi: 'Thân cây nghiêng 18° so với phương thẳng đứng thì tạo với mặt đất phía nghiêng góc bao nhiêu?', en: 'If a stem tilts 18° from vertical, what angle does it make with the ground on that side?' },
            back: { vi: 'Với nền nằm ngang, hai góc này có tổng 90° nên góc với mặt đất là 90° − 18° = 72°.', en: 'On level ground the two angles sum to 90°, so the ground angle is 90° − 18° = 72°.' } },
          { id: 'b7lb-r3', front: { vi: 'Góc giữa thân cây và mặt đất phía cửa sổ là 72°. Góc kề bù phía đối diện là bao nhiêu?', en: 'If the window-side ground angle is 72°, what is the opposite supplementary angle?' },
            back: { vi: 'Hai góc kề bù cộng bằng 180° nên 180° − 72° = 108°.', en: 'Supplementary angles sum to 180°, so 180° − 72° = 108°.' } },
          { id: 'b7lb-r4', front: { vi: 'Biết góc nghiêng so với phương thẳng đứng là 20°, tính nhanh góc tù phía đối diện trên mặt đất thế nào?', en: 'Given a 20° tilt from vertical, how do you quickly find the opposite obtuse ground angle?' },
            back: { vi: 'Lấy 90° + 20° = 110° (hoặc tính góc phía nghiêng 90° − 20° = 70° rồi lấy 180° − 70° = 110°).', en: 'Compute 90° + 20° = 110° (or the tilted-side angle 90° − 20° = 70°, then 180° − 70° = 110°).' } },
          { id: 'b7lb-r5', front: { vi: 'Cây nghiêng về cùng một phía: ngày 1 nghiêng 10°, ngày 5 nghiêng 29° so với phương thẳng đứng (giả sử). Độ nghiêng tăng thêm bao nhiêu độ?', en: 'A stem leans to the same side: 10° from vertical on Day 1 and 29° on Day 5 (assumed). By how many degrees did the tilt grow?' },
            back: { vi: '29° − 10° = 19°.', en: '29° − 10° = 19°.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
