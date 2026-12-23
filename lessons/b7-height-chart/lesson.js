/* b7-height-chart - Biểu đồ chiều cao: tuổi nào con lớn nhanh nhất? (Liên môn KHTN 7 Sinh trưởng và phát triển ở động vật x Toán 7 Biểu đồ đoạn thẳng).
 * Original text, problems and SVG figures; aligned with KHTN 7 KNTT (Chương IX Sinh trưởng và phát triển) & Toán 7 KNTT (Bài 19 Biểu đồ đoạn thẳng).
 * All student height records (Lan, Minh, An, Chi, Hà, Vy, Vân, Tú, Thu, Khôi) are assumed illustrative data (số liệu giả sử hợp lí).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', red: '#fee2e2' };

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
  function arrow(x1, y1, x2, y2, color, both) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    function head(x, y, b) {
      return '<path d="M' + r1(x) + ',' + r1(y) + ' L' + r1(x - 11 * Math.cos(b - 0.45)) + ',' + r1(y - 11 * Math.sin(b - 0.45)) +
        ' L' + r1(x - 11 * Math.cos(b + 0.45)) + ',' + r1(y - 11 * Math.sin(b + 0.45)) + ' Z" fill="' + color + '"/>';
    }
    return seg(x1 + (both ? 6 * Math.cos(a) : 0), y1 + (both ? 6 * Math.sin(a) : 0), x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a), color, 3) + head(x2, y2, a) + (both ? head(x1, y1, a + Math.PI) : '');
  }
  function dash(x1, y1, x2, y2, color) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="2" stroke-dasharray="5,4"/>'; }
  function line(pts, color, w) { return '<polyline points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function dot(p, color, name) { return '<circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="6" fill="' + color + '"' + (name ? ' data-dot="' + name + '"' : '') + '/>'; }
  function axes(x0, x1, y0, y1) { return seg(x0, y0, x0, y1, '#475569', 2.4) + seg(x0, y1, x1, y1, '#475569', 2.4); }

  /* Hook figure: a real graph with only the four measured dots; age 55 px per year, 3.6 px per cm from 130 cm. No gain printed. */
  var figHook = (function () {
    function p(age, cm) { return [82 + (age - 10) * 55, 218 - (cm - 130) * 3.6]; }
    var s = B(200, 32, 'Chiều cao của Lan (cm, giả sử)', 'Lan’s height (cm, assumed)', 21, BLUE) + axes(60, 384, 84, 218);
    [130, 160].forEach(function (cm) { s += seg(60, p(10, cm)[1], 384, p(10, cm)[1], '#cbd5e1', 1.4) + F(53, p(10, cm)[1] + 7, String(cm), INK, 21, 'end'); });
    for (var a = 10; a <= 15; a++) s += F(p(a, 0)[0], 243, String(a), INK, 21);
    s += axes(60, 384, 84, 218) + line([p(10, 134), p(11, 145)], GREEN) + line([p(14, 158), p(15, 160)], ORANGE);
    [[10, 134, GREEN], [11, 145, GREEN], [14, 158, ORANGE], [15, 160, ORANGE]].forEach(function (d) {
      var q = p(d[0], d[1]);
      s += dot(q, d[2], 'lan') + (d[0] === 10 ? F(q[0] + 11, 213, '134', d[2], 21, 'start') : F(q[0], q[1] - 13, String(d[1]), d[2], 21));
    });
    return card(s + B(222, 270, 'Tuổi', 'Age', 21, INK), 304);
  })();

  /* Why figure 1: slope and dot height on one graph (131, 141, 144 cm at 11, 12, 13); the steps show each yearly gain, 8 px per cm */
  var picSlope = (function () {
    function p(age, cm) { return [92 + (age - 11) * 110, 214 - (cm - 130) * 8]; }
    var a = p(11, 131), b = p(12, 141), c = p(13, 144);
    var s = axes(64, 384, 70, 214) + F(57, p(11, 130)[1] + 7, '130', INK, 21, 'end') + F(57, p(11, 140)[1] + 7, '140', INK, 21, 'end') + F(40, 84, 'cm', INK, 21);
    s += dash(a[0], a[1], b[0], a[1], GREEN) + dash(b[0], a[1], b[0], b[1], GREEN) + dash(b[0], b[1], c[0], b[1], ORANGE) + dash(c[0], b[1], c[0], c[1], ORANGE);
    s += line([a, b], GREEN, 5) + line([b, c], ORANGE, 5) + dot(a, BLUE, 'slope') + dot(b, BLUE, 'slope') + dot(c, BLUE, 'slope');
    s += F(210, 202, '+10 cm', GREEN, 21, 'start') + F(319, 121, '+3 cm', ORANGE, 21, 'start');
    s += B(122, 110, 'Dốc nhiều', 'Steep', 21, GREEN) + B(262, 151, 'Ít dốc', 'Gentle', 21, ORANGE);
    s += B(302, 30, 'Chấm cao nhất', 'Highest dot', 21, BLUE) + seg(312, 62, 312, 90, BLUE, 2.4);
    [11, 12, 13].forEach(function (g) { s += F(p(g, 0)[0], 240, String(g), INK, 21); });
    return card(s + B(364, 240, 'Tuổi', 'Age', 21, INK), 274);
  })();

  /* Why figure 2: how to read the axis: 1-cm ticks from 130, a break mark under 130, one year between two dots (133 and 141 cm), 6.5 px per cm */
  var picAxisScale = (function () {
    function y(cm) { return 176 - (cm - 130) * 6.5; }
    var s = seg(76, 36, 76, 180, '#475569', 2.4) + '<path d="M76,180 l-8,5 l16,8 l-16,8 l8,5 V216 H384" fill="none" stroke="#475569" stroke-width="2.4" stroke-linejoin="round"/>';
    for (var c = 130; c <= 150; c++) s += seg(76, y(c), c % 10 ? 82 : 88, y(c), '#475569', c % 10 ? 1.4 : 2.4);
    [130, 140, 150].forEach(function (v) { s += F(64, y(v) + 7, String(v), INK, 21, 'end'); });
    s += F(106, 34, 'cm', INK, 21);
    s += dash(150, y(133), 150, 216, PURPLE) + dash(300, y(141), 300, 216, PURPLE) + dash(88, y(133), 150, y(133), PURPLE) + dash(88, y(141), 300, y(141), PURPLE);
    s += line([[150, y(133)], [300, y(141)]], PURPLE) + dot([150, y(133)], PURPLE, 'axis') + dot([300, y(141)], PURPLE, 'axis');
    s += F(162, y(133) + 22, '133', PURPLE, 21, 'start') + F(312, y(141) + 7, '141', PURPLE, 21, 'start');
    s += F(150, 242, '10', INK, 21) + F(300, 242, '11', INK, 21) + arrow(168, 235, 282, 235, PURPLE, true) + B(225, 262, '1 năm', '1 year', 21, PURPLE);
    return card(s + B(200, 324, 'Trục có thể không bắt đầu từ 0', 'The axis may not start at 0', 21, ORANGE), 358);
  })();

  /* Connect figure: Two-line growth graph An vs Chi (ages 10-14 assumed; exact scale verified by test) */
  var AN_ROWS = [136, 141, 148, 158, 163];
  var CHI_ROWS = [138, 146, 151, 154, 156];
  var picConnect = (function () {
    function cx(i) { return 80 + i * 68; }
    function cy(cm) { return r1(216 - (cm - 130) * 3.5); }
    var anPts = AN_ROWS.map(function (v, i) { return cx(i) + ',' + cy(v); }).join(' ');
    var chiPts = CHI_ROWS.map(function (v, i) { return cx(i) + ',' + cy(v); }).join(' ');
    var dots = '';
    for (var i = 0; i < 5; i++) {
      dots += '<circle cx="' + cx(i) + '" cy="' + cy(AN_ROWS[i]) + '" r="5" fill="' + BLUE + '" data-dot="an"/>';
      dots += '<circle cx="' + cx(i) + '" cy="' + cy(CHI_ROWS[i]) + '" r="5" fill="' + PURPLE + '" data-dot="chi"/>';
      dots += B(cx(i), 244, (10 + i) + 't', (10 + i) + 'y', 21, INK);
    }
    return card(
      '<rect x="8" y="8" width="384" height="274" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
      B(200, 34, 'An (xanh) và Chi (tím) 10–14t', 'An (blue) vs Chi (purple) 10–14y', 21, BLUE) +
      seg(62, 86, 62, 216, '#475569', 2) + seg(62, 216, 372, 216, '#475569', 2) +
      F(56, 222, '130', INK, 21, 'end') + F(56, 100, '165', INK, 21, 'end') +
      '<polyline points="' + anPts + '" fill="none" stroke="' + BLUE + '" stroke-width="3.5"/>' +
      '<polyline points="' + chiPts + '" fill="none" stroke="' + PURPLE + '" stroke-width="3.5"/>' +
      dots, 290);
  })();

  /* Find-the-error figure: same plot height (120 px), different y-axes: Van 130-170 (3 px per cm), Tu 140-150 (12 px per cm) */
  var picTwoAxes = (function () {
    function panel(x, vi, en, lo, hi, a, b, color, name) {
      var k = 120 / (hi - lo);
      function y(cm) { return 204 - (cm - lo) * k; }
      var p = [x + 74, y(a)], q = [x + 164, y(b)];
      return '<rect x="' + x + '" y="8" width="190" height="284" rx="12" fill="#fff" stroke="' + color + '" stroke-width="2.2"/>' +
        B(x + 95, 34, vi, en, 21, color) + axes(x + 52, x + 182, 80, 204) +
        F(x + 46, 211, String(lo), INK, 21, 'end') + F(x + 46, 91, String(hi), INK, 21, 'end') + seg(x + 47, 84, x + 57, 84, '#475569', 2.4) +
        line([p, q], color) + dot(p, color, name) + dot(q, color, name) +
        F(p[0], p[1] - 18, String(a), color, 21) + F(q[0], q[1] - 13, String(b), color, 21) +
        F(p[0], 230, '12', INK, 21) + F(q[0], 230, '13', INK, 21) + B(x + 119, 256, 'Tuổi', 'Age', 21, INK);
    }
    return card(panel(6, 'Vân (cm)', 'Van (cm)', 130, 170, 148, 155, BLUE, 'van') + panel(204, 'Tú (cm)', 'Tu (cm)', 140, 150, 141, 145, ORANGE, 'tu'), 300);
  })();

  /* Child standing straight, feet at (x, y), k = size (about 150 px tall at k = 1): 1 head, 2 arms, 2 legs */
  function child(x, y, k, shirt) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><g stroke="#7c2d12" stroke-width="1.6">' +
      '<rect x="-17" y="-52" width="13" height="46" rx="4" fill="#fcd5b5"/><rect x="4" y="-52" width="13" height="46" rx="4" fill="#fcd5b5"/>' +
      '<path d="M-20,0 q0,-8 9,-8 h7 v8 Z M20,0 q0,-8 -9,-8 h-7 v8 Z" fill="#334155"/>' +
      '<rect x="-31" y="-101" width="11" height="44" rx="5" fill="#fcd5b5"/><rect x="20" y="-101" width="11" height="44" rx="5" fill="#fcd5b5"/>' +
      '<path d="M-20,-62 H20 V-34 H3 L0,-48 L-3,-34 H-20 Z" fill="#1e3a8a"/><path d="M-20,-106 Q0,-112 20,-106 L32,-88 L20,-82 V-56 H-20 V-82 L-32,-88 Z" fill="' + shirt + '"/>' +
      '<rect x="-6" y="-114" width="12" height="9" fill="#fcd5b5"/><circle cx="0" cy="-130" r="19" fill="#fcd5b5"/>' +
      '<path d="M-19,-129 Q-20,-150 0,-150 Q20,-150 19,-129 Q8,-141 -4,-139 Q-13,-138 -19,-129 Z" fill="#1f2937"/></g>' +
      '<circle cx="-7" cy="-128" r="2.2" fill="#1f2937"/><circle cx="7" cy="-128" r="2.2" fill="#1f2937"/><path d="M-6,-120 Q0,-115 6,-120" fill="none" stroke="#7c2d12" stroke-width="1.8" stroke-linecap="round"/></g>';
  }

  /* Apply figure: Khôi’s log (assumed): 11t 141, 12t 147, 13t 156, 14t 162, 15t 169, beside a height ruler */
  var KHOI_ROWS = [[11, 141], [12, 147], [13, 156], [14, 162], [15, 169]];
  var figApply = card(
    '<rect x="8" y="8" width="384" height="66" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Sổ sức khoẻ của Khôi (giả sử)', 'Khoi’s height record (assumed)', 21, GREEN) +
    '<rect x="14" y="84" width="224" height="240" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<rect x="15" y="85" width="222" height="58" rx="7" fill="' + FILL.blue + '"/>' + seg(94, 85, 94, 323, '#94a3b8', 2) +
    B(54, 110, 'Tuổi', 'Age', 21, INK) + B(166, 110, 'Cao (cm)', 'Height (cm)', 21, INK) +
    KHOI_ROWS.map(function (r, i) {
      return seg(15, 143 + i * 36, 237, 143 + i * 36, '#94a3b8', 1.6) + F(54, 169 + i * 36, String(r[0]), INK, 21) + F(166, 169 + i * 36, String(r[1]), BLUE, 21);
    }).join('') +
    '<rect x="352" y="96" width="18" height="228" fill="#fde68a" stroke="' + INK + '" stroke-width="2"/>' +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return seg(352, 313 - i * 20, i % 5 ? 359 : 364, 313 - i * 20, INK, 1.6); }).join('') +
    child(302, 324, 1.3, '#4ade80') + '<rect x="280" y="121" width="74" height="7" rx="2" fill="' + RED + '"/>' + seg(250, 325, 388, 325, INK, 3), 334);

  /* Growth-spurt bars: each person has the bar at a different place on the age line (x, y = top left, w = width, one bar every dy) */
  function spurts(x, y, w, dy, bars) {
    return bars.map(function (b, i) {
      var yy = y + i * dy;
      return seg(x, yy + 7, x + w, yy + 7, '#cbd5e1', 3) + '<circle cx="' + r1(x - 13) + '" cy="' + r1(yy + 2) + '" r="5" fill="' + b[2] + '"/><path d="M' + r1(x - 21) + ',' + r1(yy + 17) + ' q0,-9 8,-9 q8,0 8,9 Z" fill="' + b[2] + '"/>' +
        '<rect data-spurt="1" x="' + r1(x + b[0] * w) + '" y="' + r1(yy) + '" width="' + r1(b[1] * w) + '" height="14" rx="7" fill="' + b[2] + '"/>';
    }).join('');
  }
  var SPURTS = [[0.08, 0.3, GREEN], [0.36, 0.3, BLUE], [0.62, 0.3, ORANGE]];

  /* Summary concept map (400 x 700, Rule 91): one small drawing in each cell */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 700" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="700" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="186" height="252" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="10" y="10" width="380" height="76" rx="16" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3.5"/>' +
      B(200, 40, 'BIỂU ĐỒ CHIỀU CAO TUỔI DẬY THÌ', 'PUBERTY HEIGHT LINE GRAPH', 21, '#1e3a8a');
    s += cell(10, 96, GREEN) + B(103, 126, 'Sinh trưởng', 'Growth', 21, GREEN) +
      child(62, 234, 0.3, '#4ade80') + child(103, 234, 0.38, '#4ade80') + child(148, 234, 0.46, '#4ade80') + seg(36, 236, 172, 236, INK, 2) +
      B(103, 264, 'Tăng kích cỡ', 'Body grows', 21, INK) +
      B(103, 314, 'Có lúc lớn vọt', 'Growth spurt', 21, GREEN);
    s += cell(204, 96, BLUE) + B(297, 126, 'Độ dốc đoạn', 'Segment slope', 21, BLUE) +
      axes(232, 366, 168, 236) + line([[244, 228], [296, 188]], GREEN) + line([[296, 188], [350, 178]], ORANGE) + dot([244, 228], BLUE) + dot([296, 188], BLUE) + dot([350, 178], BLUE) +
      B(297, 264, 'Dốc = nhanh', 'Steep = fast', 21, GREEN) +
      B(297, 314, 'Cao ≠ nhanh', 'High ≠ fast', 21, BLUE);
    s += cell(10, 358, ORANGE) + B(103, 388, 'So hai đường', 'Two lines', 21, ORANGE) +
      axes(38, 172, 430, 498) + line([[46, 484], [84, 474], [122, 450], [160, 436]], BLUE) + line([[46, 474], [84, 458], [122, 454], [160, 450]], PURPLE) +
      B(103, 526, 'Có thể cắt nhau', 'Lines can cross', 21, INK) +
      B(103, 576, 'Đọc số thật', 'Read real cm', 21, ORANGE);
    s += cell(204, 358, PURPLE) + B(297, 388, 'Nhịp riêng', 'Own pace', 21, PURPLE) +
      spurts(246, 432, 124, 23, SPURTS) +
      B(297, 526, 'Sớm muộn khác', 'Own timing', 21, INK) +
      B(297, 576, 'Không so vội', 'No rush to judge', 21, PURPLE);
    s += '<rect x="10" y="620" width="380" height="70" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<path d="M28,656 l9,10 l17,-22" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      B(214, 648, 'Xem độ dốc và số đo thật!', 'Check slope and real cm!', 21, GREEN);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: <= 14 words): a drawing with a few words, no numbers used in a question */
  var kpSlope = card(axes(40, 372, 40, 176) + line([[62, 160], [140, 146], [218, 82], [296, 66], [350, 60]], BLUE) + line([[140, 146], [218, 82]], RED, 6) +
    [[62, 160], [140, 146], [218, 82], [296, 66]].map(function (p) { return dot(p, BLUE); }).join('') + dot([350, 60], GREEN) + '<circle cx="350" cy="60" r="12" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' +
    B(122, 72, 'Dốc nhất', 'Steepest', 21, RED) + B(322, 108, 'Cao nhất', 'Highest', 21, GREEN), 188);
  var kpAxis = (function () {
    var s = seg(110, 14, 110, 142, '#475569', 2.6) + '<path d="M110,142 l-8,5 l16,8 l-16,8 l8,5 V178 H384" fill="none" stroke="#475569" stroke-width="2.6" stroke-linejoin="round"/>';
    for (var i = 0; i <= 10; i++) s += seg(110, 136 - i * 11, i % 5 ? 118 : 126, 136 - i * 11, '#475569', i % 5 ? 1.6 : 2.6);
    return card(s + F(98, 143, '120', INK, 21, 'end') + F(98, 33, '130', INK, 21, 'end') +
      '<circle cx="112" cy="81" r="33" fill="#fff" fill-opacity="0.25" stroke="' + RED + '" stroke-width="5"/>' + seg(136, 105, 160, 129, RED, 8) +
      B(272, 84, '1 vạch = ? cm', '1 mark = ? cm', 21, RED), 188);
  })();
  var kpPace = card(spurts(66, 22, 306, 34, SPURTS) + arrow(62, 124, 380, 124, '#475569') + B(200, 150, 'Tuổi lớn vọt mỗi người một khác', 'Each person’s spurt has its own age', 21, PURPLE), 188);
  var kpHabit = (function () {
    var rows = [[7, 119], [8, 125], [9, 130]];
    var s = '<rect x="24" y="16" width="126" height="108" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>' + seg(72, 16, 72, 124, '#94a3b8', 2) + axes(238, 374, 14, 124);
    rows.forEach(function (r, i) {
      if (i) s += seg(24, 16 + i * 36, 150, 16 + i * 36, '#94a3b8', 1.6);
      s += F(48, 42 + i * 36, String(r[0]), INK, 21) + F(111, 42 + i * 36, String(r[1]), BLUE, 21);
    });
    var pts = rows.map(function (r, i) { return [262 + i * 44, 124 - (r[1] - 115) * 6.4]; });
    s += arrow(166, 70, 214, 70, GREEN) + line(pts, BLUE) + pts.map(function (p) { return dot(p, BLUE, 'habit'); }).join('');
    return card(s + B(90, 154, 'Đọc bảng', 'Read the table', 21, INK) + B(306, 154, 'Rồi vẽ chấm', 'Then plot dots', 21, GREEN), 188);
  })();

  KL.registerLesson({
    id: 'b7-height-chart',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Nhìn sổ chiều cao từ 10 đến 15 tuổi vẽ bằng biểu đồ đoạn thẳng: làm sao biết năm nào con lớn nhanh nhất và đọc đúng nhịp lớn tuổi dậy thì?',
      en: 'From a line graph of height from age 10 to 15: how do you spot the fastest growth year and read puberty growth patterns?'
    },

    terms: [
      { vi: 'sinh trưởng', en: 'growth', note: { vi: 'sự tăng lên về kích thước và khối lượng của cơ thể sinh vật theo thời gian', en: 'increase in body size and mass of an organism over time' } },
      { vi: 'độ dốc đoạn thẳng', en: 'segment slope', note: { vi: 'mức nghiêng của đoạn nối hai mốc tuổi, cho biết tốc độ tăng nhanh hay chậm', en: 'steepness of the line between two ages, showing how fast height rose' } },
      { vi: 'trục tung bị cắt', en: 'truncated y-axis', note: { vi: 'trục dọc không bắt đầu từ 0 khiến mức tăng nhỏ trông có vẻ dốc đứng', en: 'vertical axis not starting at 0, making small gains look dramatic' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7: Sinh trưởng và phát triển', en: 'Science 7: Growth and development' },
        url: 'https://www.youtube.com/watch?v=bIbVVlXWDPo' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7: Nhân tố ảnh hưởng sinh trưởng', en: 'Science 7: Factors affecting growth' },
        url: 'https://www.youtube.com/watch?v=bYSAKFTawgs' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 7 Bài 19: Biểu đồ đoạn thẳng', en: 'Maths 7 Lesson 19: Line graphs' },
        url: 'https://www.youtube.com/watch?v=u9pZfgW0bd4' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc độ dốc biểu đồ đoạn thẳng lớp 7 (tiếng Anh)', en: 'Line graphs rate of change steepest slope grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('line graph steepest slope rate of change grade 7') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Bẫy trục tung không bắt đầu từ 0 (tiếng Anh)', en: 'Misleading graphs truncated y axis explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('misleading line graphs truncated y axis math') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Nhìn sổ đo chiều cao của Lan (giả sử): năm 10 tuổi Lan cao 134 cm, năm 11 tuổi cao 145 cm; năm 14 tuổi cao 158 cm, năm 15 tuổi cao 160 cm. Bình chỉ chấm 15 tuổi (160 cm) nói: "Năm 14 → 15 Lan lớn nhanh nhất vì chấm cao nhất!"',
          en: 'On Lan’s height record (assumed), she is 134 cm at age 10, 145 cm at 11, 158 cm at 14, and 160 cm at 15. Binh points at 160 cm and says: "Age 14 → 15 was fastest since the dot is highest!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Biểu đồ chiều cao của Lan có bốn chấm: 10 tuổi 134 cm, 11 tuổi 145 cm, 14 tuổi 158 cm, 15 tuổi 160 cm.', en: 'Graph of Lan’s height with four dots: age 10, 134 cm; age 11, 145 cm; age 14, 158 cm; age 15, 160 cm.' }
        },
        prompt: { vi: 'Theo con, nhận xét của Bình có đúng không?', en: 'Is Binh’s statement right?' },
        options: [
          { text: { vi: 'Đúng, chấm nằm cao nhất luôn là năm lớn nhanh nhất', en: 'Yes, the highest dot is always the fastest growth year' } },
          { text: { vi: 'Sai, vì phải lấy 160 cm trừ 134 cm mới biết năm đó', en: 'No, you must do 160 − 134 cm to know that year' } },
          { text: { vi: 'Sai, chấm cao nhất là chiều cao lớn nhất đã đo', en: 'No, the highest dot is the greatest height measured' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Sai rồi!** Chấm `160 cm` cho biết **chiều cao lớn nhất đã đo** (lúc 15 tuổi), nhưng năm 14 → 15 chỉ tăng `+2 cm`. "Cao nhất" khác "tăng nhanh nhất": muốn biết năm nào lớn nhanh nhất phải nhìn **đoạn dốc nhất** (`10 → 11 tuổi`, tăng tới `+11 cm`)!',
          en: '**Not right!** The `160 cm` dot shows the **greatest height measured** (at age 15), but age 14 → 15 adds only `+2 cm`. "Highest" is not "fastest growth": the fastest year is the **steepest segment** (`age 10 → 11`, `+11 cm`)!'
        }
      },

      explore: {
        intro: {
          vi: 'Chỉnh điểm chiều cao tuổi 13 của bạn Minh khớp bảng số liệu (giả sử), rồi tìm đoạn dốc nhất và mức tăng tương ứng.',
          en: 'Adjust Minh’s age-13 point to match the assumed table, then identify the steepest segment and yearly gain.'
        },
        widget: 'b7-height-chart/height-line',
        tasks: [
          { id: 'plot-point', auto: true, text: { vi: 'Chỉnh điểm 13 tuổi lên đúng 159 cm theo bảng.', en: 'Set the age-13 point to 159 cm from the table.' } },
          { id: 'check-steepest', auto: true, text: { vi: 'Chọn đúng khoảng tuổi có đoạn thẳng dốc nhất.', en: 'Pick the age interval with the steepest segment.' } },
          { id: 'check-gain', auto: true, text: { vi: 'Tìm đúng mức tăng chiều cao (cm) trong năm đó.', en: 'Find the height gain (cm) during that year.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Biểu đồ chiều cao theo tuổi cho thấy năm nào lớn nhanh, năm nào lớn chậm. Muốn đọc đúng, con phân biệt độ dốc của đoạn với vị trí của chấm.',
            en: 'A height-by-age graph shows which years growth was fast or slow. To read it well, tell the slope of a segment apart from the position of a dot.'
          } },
          { type: 'chain', title: { vi: 'Độ dốc đoạn thẳng và cách đọc trục biểu đồ', en: 'Segment slope and reading graph axes' }, items: [
            { svg: picSlope, alt: { vi: 'Biểu đồ ba chấm 11, 12, 13 tuổi: đoạn đầu dốc nhiều, tăng 10 cm; đoạn sau ít dốc, tăng 3 cm; chấm cuối cao nhất.', en: 'Graph with three dots at ages 11, 12, 13: the first segment is steep, +10 cm; the next is gentle, +3 cm; the last dot is highest.' },
              text: { vi: 'Mỗi mốc cách nhau 1 năm nên đoạn nghiêng dốc hơn nghĩa là năm đó **sinh trưởng nhanh hơn**.', en: 'With 1-year steps, a steeper segment means **faster growth** that year.' } },
            { svg: picAxisScale, alt: { vi: 'Trục tung chia từng 1 cm, có dấu ngắt vì không bắt đầu từ 0; hai chấm 133 cm và 141 cm cách nhau 1 năm.', en: 'The y-axis has 1-cm marks and a break because it does not start at 0; two dots, 133 cm and 141 cm, are 1 year apart.' },
              text: { vi: 'Luôn kiểm tra thang chia trục tung và đọc hiệu số cm thật trước khi nhận xét độ dốc.', en: 'Always check the y-axis scale and compute real cm gaps before judging slope.' } }
          ] },
          { type: 'check', question: { id: 'b7hc-c1', type: 'mcq',
            prompt: { vi: 'Sổ của Hà (giả sử): 11t: 140; 12t: 147; 14t: 158 cm, quên đo lúc 13t. Hà nói: "12 → 14 tăng 11 cm, nhanh hơn 11 → 12." Có đúng không?', en: 'Ha’s assumed log: age 11, 140 cm; age 12, 147 cm; age 14, 158 cm; age 13 was missed. Ha says: "12 → 14 adds 11 cm, faster than 11 → 12." Is that right?' },
            options: [
              { text: { vi: 'Chưa đúng: 11 cm là của 2 năm, mỗi năm chỉ 5,5 cm', en: 'Not right: 11 cm took 2 years, so only 5.5 cm a year' }, correct: true, feedback: { vi: 'Chuẩn! 11 : 2 = 5,5 cm mỗi năm, ít hơn 7 cm của năm 11 → 12.', en: 'Spot on! 11 ÷ 2 = 5.5 cm a year, less than the 7 cm gained from 11 to 12.' } },
              { text: { vi: 'Đúng: 11 cm lớn hơn 7 cm nên giai đoạn sau nhanh hơn', en: 'Right: 11 cm beats 7 cm, so the later part is faster' }, feedback: { vi: 'Con xem lại hai khoảng: một khoảng dài 1 năm, khoảng kia dài mấy năm?', en: 'Look at the two intervals: one lasts 1 year; how long is the other?' } },
              { text: { vi: 'Đúng: chấm 14 tuổi nằm cao nhất nên lúc đó lớn nhanh', en: 'Right: the age-14 dot is highest, so growth was fast' }, feedback: { vi: 'Chấm cao cho biết chiều cao lúc đo, không cho biết lớn nhanh hay chậm.', en: 'A high dot shows the height then, not how fast it changed.' } },
              { text: { vi: 'Chưa đúng: thiếu số đo 13 tuổi thì không tính được gì', en: 'Not right: without age 13, nothing can be worked out' }, feedback: { vi: 'Vẫn tính được mức tăng trung bình mỗi năm, vì biết hai đầu cách nhau 2 năm.', en: 'You can still find the average yearly gain, since the ends are 2 years apart.' } }
            ],
            explain: { vi: 'So tốc độ thì phải so trên cùng một khoảng thời gian: 11 → 12 tăng 7 cm trong 1 năm; 12 → 14 tăng 11 cm trong 2 năm, trung bình 5,5 cm mỗi năm.', en: 'To compare speed, use the same length of time: 11 → 12 adds 7 cm in 1 year; 12 → 14 adds 11 cm in 2 years, or 5.5 cm a year on average.' } } },
          { type: 'check', question: { id: 'b7hc-c2', type: 'mcq',
            prompt: { vi: 'Năm 12 tuổi, Hùng thấp hơn Nam 4 cm. Vì sao không thể kết luận chắc chắn rằng năm 16 tuổi Hùng vẫn thấp hơn Nam?', en: 'At age 12, Hung is 4 cm shorter than Nam. Why can we not conclude Hung will still be shorter at age 16?' },
            options: [
              { text: { vi: 'Mỗi bạn bước vào giai đoạn dậy thì ở tuổi khác nhau', en: 'Each teen enters the puberty spurt at a different age' }, correct: true, feedback: { vi: 'Đúng! Nam có thể lớn vọt sớm ở tuổi 11–12, còn Hùng lớn vọt muộn hơn ở tuổi 13–15.', en: 'Right! Nam may spurt early at 11–12 while Hung spurts later at 13–15.' } },
              { text: { vi: 'Bạn thấp hơn thì năm nào cũng lớn nhanh hơn bạn cao', en: 'The shorter teen always grows faster than the taller one' }, feedback: { vi: 'Không có quy luật đó. Có bạn thấp hơn mà vẫn lớn chậm hơn trong nhiều năm.', en: 'There is no such rule. A shorter teen may also grow more slowly for years.' } },
              { text: { vi: 'Từ 12 tuổi trở đi, bạn nào cũng cao thêm bằng nhau', en: 'From age 12 on, everyone gains the same number of cm' }, feedback: { vi: 'Nếu cao thêm bằng nhau thì Hùng vẫn thấp hơn 4 cm. Thực tế mức tăng mỗi người một khác.', en: 'With equal gains Hung would stay 4 cm shorter. In fact gains differ from person to person.' } },
              { text: { vi: 'Chênh nhau 4 cm quá ít, chắc là do đo nhầm mà thôi', en: 'A 4 cm gap is so small that it must be a measuring slip' }, feedback: { vi: 'Đo cẩn thận thì sai chưa tới 1 cm. 4 cm là chênh lệch thật ở tuổi 12.', en: 'Careful measuring is within 1 cm. A 4 cm gap at age 12 is real.' } }
            ],
            explain: { vi: 'Nhịp sinh trưởng và thời điểm dậy thì khác nhau ở từng người nên thứ tự chiều cao ở tuổi 12 có thể thay đổi sau vài năm.', en: 'Growth timing differs per individual, so height order at age 12 can shift in later years.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Lưu ý sinh học:** Mỗi bạn có nhịp lớn riêng; không so sánh hay chê chiều cao. Nếu lo lắng về sự phát triển của mình, con hãy hỏi bác sĩ hoặc y tế trường học.',
            en: '**Biology note:** Everyone grows at their own pace; avoid comparing or judging height. If you have concerns about your growth, ask a doctor or school nurse.'
          } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: sinh trưởng tuổi dậy thì, độ dốc đoạn thẳng khác vị trí chấm, so hai đường biểu diễn và nhịp lớn riêng của mỗi bạn.', en: 'Four-box map: puberty growth, segment slope vs dot height, comparing two lines, and each person’s unique pace.' },
          caption: { vi: 'Tóm tắt đọc biểu đồ chiều cao theo tuổi và đặc điểm sinh trưởng tuổi dậy thì.', en: 'Summary of height line graphs and puberty growth patterns.' }
        },
        keyPoints: [
          { svg: kpSlope, alt: { vi: 'Biểu đồ có đoạn dốc nhất tô đỏ ở giữa và chấm cao nhất khoanh xanh ở cuối.', en: 'A graph with its steepest segment in red in the middle and its highest dot circled in green at the end.' },
            text: { vi: 'Chấm cao nhất: chiều cao lớn nhất; đoạn dốc nhất: năm lớn nhanh nhất.', en: 'Highest dot: greatest height measured; steepest segment: fastest-growth year.' } },
          { svg: kpAxis, alt: { vi: 'Kính lúp soi vạch chia trên trục tung từ 120 đến 130 cm, dưới 120 có dấu ngắt.', en: 'A magnifying glass over the marks of a y-axis from 120 to 130 cm, with a break below 120.' },
            text: { vi: 'Luôn kiểm tra thang trục tung và đọc đúng số cm thật.', en: 'Always check the y-axis scale and read actual cm values.' } },
          { svg: kpPace, alt: { vi: 'Ba người, mỗi người có một thanh màu chỉ lúc lớn vọt nằm ở chỗ khác nhau trên trục tuổi.', en: 'Three people, each with a coloured bar for the growth spurt at a different place on the age line.' },
            text: { vi: 'Mỗi người có nhịp dậy thì riêng, không so sánh chiều cao với bạn.', en: 'Everyone has a unique growth pace; do not compare height with peers.' } },
          { svg: kpHabit, alt: { vi: 'Bảng số đo ba tuổi bên trái, mũi tên sang biểu đồ có ba chấm tương ứng bên phải.', en: 'A table for three ages on the left, an arrow to a graph with the three matching dots on the right.' },
            text: { vi: 'Đọc đúng bảng số đo rồi mới vẽ chấm.', en: 'Read the measurement table carefully before plotting.' } }
        ],
        links: [
          { lesson: 'b7-growth', note: { vi: 'Bài Sinh trưởng và phát triển ôn lại khái niệm sinh trưởng và các nhân tố ảnh hưởng.', en: 'Growth & development reviews core growth concepts and environmental factors.' } },
          { lesson: 'm7-data', note: { vi: 'Bài Dữ liệu và biểu đồ ôn lại cách lập và đọc biểu đồ đoạn thẳng.', en: 'Data & charts reviews building and reading line graphs.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b7hc-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Biểu đồ chiều cao giả sử 10–14 tuổi: An (xanh: 136, 141, 148, 158, 163 cm) và Chi (tím: 138, 146, 151, 154, 156 cm).', en: 'Assumed height graph age 10–14: An (blue: 136, 141, 148, 158, 163) and Chi (purple: 138, 146, 151, 154, 156 cm).' }
            },
            prompt: { vi: 'Nhìn biểu đồ 2 đường của An (136, 141, 148, 158, 163 cm) và Chi (138, 146, 151, 154, 156 cm) nối KHTN 7 × Toán 7. Nhận xét nào đúng?', en: 'Look at the two-line graph for An (136, 141, 148, 158, 163) and Chi (138, 146, 151, 154, 156 cm). Which conclusion is right?' },
            options: [
              { text: { vi: 'Chi lớn vọt sớm (10–11t), An vọt sau (12–13t)', en: 'Chi spurts early (10–11y), An later (12–13y)' }, correct: true, feedback: { vi: 'Chuẩn! Chi tăng mạnh nhất ở 10 → 11t (+8 cm), còn An tăng mạnh nhất ở 12 → 13t (+10 cm) và vượt lên ở tuổi 13.', en: 'Spot on! Chi peaks at 10 → 11 (+8 cm), while An peaks at 12 → 13 (+10 cm) and passes Chi.' } },
              { text: { vi: 'Hai bạn cùng lớn vọt ở đúng năm 12–13 tuổi', en: 'Both spurt during the exact same year (12–13y)' }, feedback: { vi: 'Ở tuổi 12 → 13, Chi chỉ tăng +3 cm (151 lên 154), còn An mới tăng mạnh nhất (+10 cm).', en: 'At 12 → 13 Chi only adds +3 cm, while An has the steepest climb (+10 cm).' } },
              { text: { vi: 'Vì 10 tuổi Chi cao hơn nên Chi luôn cao hơn An', en: 'Since Chi is taller at 10, Chi stays taller' }, feedback: { vi: 'Từ năm 13 tuổi trở đi, đường xanh của An (158, 163) đã vượt lên trên đường tím của Chi (154, 156).', en: 'From age 13 onward, An’s blue line (158, 163) passes Chi’s purple line (154, 156).' } },
              { text: { vi: 'Năm 14 tuổi cả hai bạn đều tăng mạnh nhất', en: 'Both students grow fastest at age 14 overall' }, feedback: { vi: 'Đoạn 13 → 14 tuổi của Chi gần như phẳng (+2 cm), còn của An (+5 cm) kém hơn đoạn 12 → 13 (+10 cm).', en: 'At 13 → 14 Chi adds only +2 cm and An adds +5 cm, less than 12 → 13 (+10 cm).' } }
            ],
            explain: { vi: 'Chi đạt đoạn dốc nhất ở 10 → 11 tuổi (+8 cm), còn An lớn vọt muộn hơn ở 12 → 13 tuổi (+10 cm) và vượt lên trên Chi.', en: 'Chi’s steepest segment is 10 → 11 (+8 cm), while An spurts later at 12 → 13 (+10 cm) and overtakes Chi.' } },

          { id: 'b7hc-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Sổ của An từ 10 đến 14 tuổi ghi 136; 141; 148; 158; 163 cm. Trong 4 năm đó An cao thêm bao nhiêu cm?', en: 'An’s log from age 10 to 14 reads 136, 141, 148, 158, 163 cm. How many cm did An gain over those 4 years?' },
            answer: 27, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 22, feedback: { vi: 'Con đã bắt đầu từ lúc 11 tuổi. Bốn năm tính từ số đo đầu tiên.', en: 'You started at age 11. The four years begin at the first reading.' } },
              { value: 10, feedback: { vi: 'Đây là mức tăng của một năm lớn nhanh nhất, chưa phải cả 4 năm.', en: 'That is the gain of the single fastest year, not of all 4 years.' } }
            ],
            wrongFeedback: { vi: 'Lấy số đo cuối trừ số đo đầu.', en: 'Subtract the first reading from the last one.' },
            explain: { vi: '163 − 136 = 27 cm. Cộng từng năm cũng ra: 5 + 7 + 10 + 5 = 27.', en: '163 − 136 = 27 cm. Adding year by year agrees: 5 + 7 + 10 + 5 = 27.' } },

          { id: 'b7hc-p3', type: 'mcq', kind: 'find-error',
            figure: {
              svg: picTwoAxes,
              alt: { vi: 'Hai biểu đồ từ 12 đến 13 tuổi. Vân: 148 lên 155 cm, trục 130–170. Tú: 141 lên 145 cm, trục 140–150, đường trông dốc hơn.', en: 'Two graphs from age 12 to 13. Van: 148 to 155 cm, axis 130–170. Tu: 141 to 145 cm, axis 140–150, the line looks steeper.' }
            },
            prompt: { vi: 'Linh nhìn hai biểu đồ (giả sử) rồi nói: "Đường của Tú dốc hơn nên năm đó Tú lớn nhanh hơn Vân." Linh sai ở đâu?', en: 'Linh looks at two graphs (assumed) and says: "Tu’s line is steeper, so Tu grew faster than Van that year." Where is Linh wrong?' },
            options: [
              { text: { vi: 'Hai trục tung chia khác nhau; số thật thì Vân tăng nhiều hơn', en: 'The two y-axes differ; in real cm, Van has gained more' }, correct: true, feedback: { vi: 'Đúng! Vân: 155 − 148 = 7 cm. Tú: 145 − 141 = 4 cm. Trục của Tú kéo giãn nên trông dốc hơn.', en: 'Right! Van: 155 − 148 = 7 cm. Tu: 145 − 141 = 4 cm. Tu’s stretched axis makes the line look steeper.' } },
              { text: { vi: 'Phải so chấm cuối: ai có chấm cao hơn thì lớn nhanh hơn', en: 'Compare last dots: the higher dot means faster growth' }, feedback: { vi: 'Chấm cao cho biết chiều cao, không cho biết mức tăng trong năm.', en: 'A high dot shows height, not the gain during the year.' } },
              { text: { vi: 'Đường dốc hơn phải là bạn lớn chậm hơn, Linh đọc ngược', en: 'A steeper line means slower growth; Linh read it backward' }, feedback: { vi: 'Trên cùng một thang chia, dốc hơn là lớn nhanh hơn. Vấn đề nằm ở thang chia.', en: 'On the same scale, steeper means faster. The trouble is the scale.' } },
              { text: { vi: 'Hai bạn khác nhau thì không thể so mức tăng với nhau', en: 'Gains of two different people can never be compared' }, feedback: { vi: 'So mức tăng tính bằng cm vẫn được. Con đọc số ở hai đầu mỗi đường.', en: 'Gains in cm can be compared. Read the numbers at both ends of each line.' } }
            ],
            explain: { vi: 'Chỉ so độ dốc bằng mắt khi hai trục chia giống nhau. Khác thang thì đọc số rồi trừ: Vân tăng 7 cm, Tú tăng 4 cm.', en: 'Compare slopes by eye only when the axes match. If they differ, read the numbers and subtract: Van gained 7 cm, Tu gained 4 cm.' } },

          { id: 'b7hc-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Sổ của Vy (giả sử), 10 đến 14 tuổi: 137; 142; 149; 160; 168 cm. Năm lớn nhanh nhất hơn năm lớn chậm nhất bao nhiêu cm?', en: 'Vy’s assumed log, age 10 to 14: 137, 142, 149, 160, 168 cm. How many cm more did Vy gain in the fastest year than in the slowest?' },
            answer: 6, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 11, feedback: { vi: 'Đây là mức tăng của năm nhanh nhất. Con còn phải so với năm chậm nhất.', en: 'That is the fastest year’s gain. Now compare it with the slowest year.' } },
              { value: 16, feedback: { vi: 'Con đã cộng hai mức tăng. "Hơn bao nhiêu" thì phải trừ.', en: 'You added the two gains. "How many more" means subtract.' } }
            ],
            wrongFeedback: { vi: 'Tính mức tăng của từng năm trước, rồi so mức lớn nhất với mức nhỏ nhất.', en: 'Work out each year’s gain first, then compare the largest with the smallest.' },
            explain: { vi: 'Các mức tăng là 5; 7; 11; 8 cm. 11 − 5 = 6 cm.', en: 'The gains are 5, 7, 11 and 8 cm. 11 − 5 = 6 cm.' } },

          { id: 'b7hc-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Sổ của Thu (giả sử): 12t: 150 cm, 13t: 195 cm, 14t: 160 cm. Nếu vẽ đúng các số này, biểu đồ trông thế nào và con nên làm gì?', en: 'Thu’s assumed log: 12y: 150 cm, 13y: 195 cm, 14y: 160 cm. Plotted as written, what does the graph show and what should you do?' },
            options: [
              { text: { vi: 'Đường biểu diễn đi lên đều đặn nên không cần kiểm lại', en: 'The line rises steadily so no check is needed' }, feedback: { vi: 'Từ 195 cm xuống 160 cm là tụt mạnh, không phải đi lên đều.', en: 'Dropping from 195 cm to 160 cm is a sharp fall, not a steady rise.' } },
              { text: { vi: 'Thu lớn vọt 45 cm trong một năm là bình thường', en: 'Growing 45 cm in one year is normal at puberty' }, feedback: { vi: 'Chiều cao không giảm được 35 cm năm sau, nên 195 cm khó là số thật.', en: 'Height cannot drop 35 cm the next year, so 195 cm is unlikely to be real.' } },
              { text: { vi: 'Chấm 13 tuổi vọt lên rồi tụt nên cần kiểm lại sổ', en: 'Dot 13 spikes then drops, so recheck the log' }, correct: true, feedback: { vi: 'Đúng! Chiều cao không giảm, nên chấm vọt lên rồi tụt xuống báo ghi nhầm (có thể 159 viết thành 195).', en: 'Right! Height does not shrink, so a jump then a fall signals a recording slip (maybe 159 written as 195).' } },
              { text: { vi: 'Sửa số tuổi 14 thành 200 cm cho đường đi lên', en: 'Change age 14 to 200 cm to keep it rising' }, feedback: { vi: 'Số tuổi 14 hợp lí; số lạ là 195 cm ở tuổi 13.', en: 'The age-14 value is reasonable; the odd one is 195 cm at age 13.' } }
            ],
            explain: { vi: 'Chiều cao chỉ tăng hoặc giữ nguyên. Một chấm vọt lên rồi tụt xuống là dấu hiệu ghi nhầm: kiểm lại sổ trước khi kết luận.', en: 'Height only rises or holds. A dot that jumps up then drops signals a recording error: recheck before concluding.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng sổ khám sức khoẻ giả sử của bạn Khôi từ 11 đến 15 tuổi trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read Khoi’s assumed health record from age 11 to 15 above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Sổ sức khoẻ bạn Khôi giả sử: 11t 141 cm, 12t 147 cm, 13t 156 cm, 14t 162 cm, 15t 169 cm.', en: 'Khoi’s assumed record: 11y 141, 12y 147, 13y 156, 14y 162, 15y 169 cm.' }
        },
        questions: [
          { id: 'b7hc-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Vẽ biểu đồ theo sổ trên hình, Khôi lỡ chấm tuổi 13 ngang với chấm tuổi 12. Phải dời chấm lên thêm bao nhiêu cm trên trục tung cho đúng sổ?', en: 'Plotting the log in the picture, Khoi put the age-13 dot level with the age-12 dot. How many cm up the y-axis scale must it move to match the log?' },
            answer: 9, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 15, feedback: { vi: 'Con đã so với số đo lúc 11 tuổi. Chấm đang nằm ngang tuổi 12.', en: 'You compared with age 11. The dot is level with age 12.' } },
              { value: 6, feedback: { vi: 'Con kiểm lại hai số đo cần dùng: tuổi 12 và tuổi 13.', en: 'Check which two readings you need: age 12 and age 13.' } }
            ],
            wrongFeedback: { vi: 'Chấm đang ở số đo tuổi 12, cần tới số đo tuổi 13. Hai số cách nhau bao nhiêu?', en: 'The dot sits at the age-12 reading and must reach the age-13 one. How far apart are they?' },
            explain: { vi: '156 − 147 = 9 cm.', en: '156 − 147 = 9 cm.' } },

          { id: 'b7hc-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Khôi vẽ trục tung bắt đầu từ 140 cm, cứ 1 cm chiều cao vẽ dài 4 mm. Chấm tuổi 12 cách trục ngang bao nhiêu mm?', en: 'Khoi’s y-axis starts at 140 cm, and each 1 cm of height is drawn 4 mm long. How many mm above the x-axis is the age-12 dot?' },
            answer: 28, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 7, feedback: { vi: 'Đây là số cm chiều cao tính từ gốc trục. Mỗi cm vẽ dài 4 mm.', en: 'That is the height in cm above the start of the axis. Each cm is drawn 4 mm long.' } },
              { value: 588, feedback: { vi: 'Con đã tính từ 0. Trục của Khôi bắt đầu từ 140 cm.', en: 'You measured from 0. Khoi’s axis starts at 140 cm.' } }
            ],
            wrongFeedback: { vi: 'Chiều cao tuổi 12 hơn 140 cm bao nhiêu? Đổi phần hơn đó ra mm trên hình.', en: 'How far above 140 cm is the age-12 height? Turn that part into mm on the drawing.' },
            explain: { vi: '147 − 140 = 7 cm; 7 × 4 = 28 mm.', en: '147 − 140 = 7 cm; 7 × 4 = 28 mm.' } },

          { id: 'b7hc-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Quảng cáo viết: "Bạn 13 tuổi uống sữa X, một năm cao thêm 8 cm!" Vì sao chưa thể kết luận là nhờ sữa X?', en: 'An ad says: "A 13-year-old drank milk X and grew 8 cm in a year!" Why can we not conclude that milk X was the cause?' },
            options: [
              { text: { vi: 'Tuổi 13 có thể đang lớn vọt, không uống cũng tăng', en: 'Age 13 may be a growth spurt even without milk' }, correct: true, feedback: { vi: 'Chuẩn! Phải so với các bạn cùng tuổi không uống sữa X mới biết sữa có tác dụng hay không.', en: 'Spot on! You would need to compare with teens of the same age who did not drink milk X.' } },
              { text: { vi: 'Cao thêm 8 cm là quá ít, uống sữa phải tăng hơn', en: '8 cm is too little; milk should add even more' }, feedback: { vi: '8 cm một năm là mức tăng lớn. Không có món ăn nào hứa chắc được số cm.', en: '8 cm a year is a large gain. No food can promise a set number of cm.' } },
              { text: { vi: 'Sữa chỉ có ích cho các bạn nhỏ dưới 10 tuổi thôi', en: 'Milk only helps children who are under age 10' }, feedback: { vi: 'Sữa là thức ăn tốt ở nhiều lứa tuổi, nhưng một món không quyết định chiều cao.', en: 'Milk is good food at many ages, but no single food decides height.' } },
              { text: { vi: 'Chiều cao chỉ do bố mẹ truyền lại, ăn gì cũng vậy', en: 'Height comes only from parents, whatever you eat' }, feedback: { vi: 'Di truyền quan trọng, nhưng ăn uống, giấc ngủ và vận động cũng ảnh hưởng.', en: 'Genes matter, but food, sleep and exercise play a part too.' } }
            ],
            explain: { vi: 'Một bạn cao thêm trong lúc dậy thì chưa chứng minh được điều gì về sữa. Ăn cân đối, ngủ đủ, vận động đều tốt cho sức khoẻ, không hứa số cm. Nếu lo về chiều cao, con hỏi bác sĩ hoặc y tế trường.', en: 'One teen growing during puberty proves nothing about the milk. Balanced meals, sleep and exercise are good for health, with no promised cm. If height worries you, ask a doctor or the school nurse.' } }
        ],
        mission: {
          vi: 'Nếu có sổ khám sức khoẻ qua các năm, con thử vẽ biểu đồ chiều cao của chính mình để thấy nhịp lớn riêng (không cần so với bạn; nếu băn khoăn về tăng trưởng, hãy hỏi bố mẹ hoặc bác sĩ).',
          en: 'If you have past health records, sketch your own height graph to see your personal growth pace (no need to compare with peers; ask parents or a doctor if you have growth concerns).'
        }
      },

      review: {
        cards: [
          { id: 'b7hc-r1', front: { vi: 'Trên biểu đồ chiều cao theo từng năm, "chấm cao nhất" và "đoạn dốc nhất" khác nhau thế nào?', en: 'On a yearly height graph, how do the "highest dot" and "steepest segment" differ?' },
            back: { vi: 'Chấm cao nhất cho biết chiều cao lớn nhất đã đo; đoạn dốc nhất là năm có mức tăng chiều cao (cm) lớn nhất, tức tăng nhanh nhất.', en: 'The highest dot shows the greatest height measured; the steepest segment is the year with the largest cm gain, i.e. the fastest growth.' } },
          { id: 'b7hc-r2', front: { vi: 'Trên biểu đồ 2 đường chiều cao, hai đường cắt nhau cho ta biết điều gì?', en: 'On a two-line height graph, what does it mean when the two lines cross?' },
            back: { vi: 'Tại tuổi đó hai bạn cao bằng nhau, và sau đó bạn vốn thấp hơn đã vượt lên cao hơn.', en: 'At that age both students are the same height, and the shorter one overtakes the other.' } },
          { id: 'b7hc-r3', front: { vi: 'Nếu một bạn 11 tuổi thấp hơn bạn cùng lớp thì sau tuổi dậy thì có chắc chắn vẫn thấp hơn không?', en: 'If a student is shorter at age 11, will they definitely stay shorter after puberty?' },
            back: { vi: 'Không chắc. Mỗi người có thời điểm bước vào giai đoạn lớn vọt dậy thì sớm muộn khác nhau.', en: 'Not necessarily. Each person enters the puberty growth spurt at a different age.' } },
          { id: 'b7hc-r4', front: { vi: 'Trên biểu đồ chiều cao, một chấm vọt lên rồi đoạn sau tụt xuống. Con nghĩ gì?', en: 'On a height graph, one dot jumps up and the next segment falls. What do you think?' },
            back: { vi: 'Chiều cao không giảm, nên đó thường là số ghi nhầm. Kiểm lại sổ đo trước khi kết luận.', en: 'Height does not shrink, so it is usually a recording slip. Recheck the log before concluding.' } },
          { id: 'b7hc-r5', front: { vi: 'Khi bạn tuổi dậy thì lo lắng về chiều cao của mình, điều gì là hợp lí và an toàn nhất?', en: 'When a teen feels worried about their height during puberty, what is the safest, healthiest approach?' },
            back: { vi: 'Nhớ mỗi người có nhịp dậy thì riêng, không so sánh hay tự ti; giữ ngủ đủ, ăn cân đối, vận động đều và hỏi bác sĩ nếu còn lo lắng.', en: 'Remember everyone has their own puberty pace without comparing; keep steady sleep, balanced food, and exercise, and ask a doctor if concerned.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
