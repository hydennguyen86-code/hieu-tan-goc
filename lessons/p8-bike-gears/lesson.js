/* Lesson: p8-bike-gears — Lên dốc nên gạt xích sang đĩa nào?: đĩa và líp to nhỏ đổi lực đạp lấy quãng đường ra sao, chọn số cho hợp đường, an toàn quanh xích (mở rộng KHTN 8, Chương IV). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; tài liệu dài chỉ đọc phần liên quan; chỗ ghi [trích] là chỉ đọc đoạn trích từ kết quả tìm kiếm):
 * - Lực căng xích nhân bán kính líp làm quay bánh sau; lên dốc muốn ấn nhẹ thì dùng đĩa nhỏ nhất và líp to nhất; xích kéo ngược lại ở đĩa:
 *   University of Texas at Austin, PHY 302K, lời giải bài tập 9, https://web2.ph.utexas.edu/~vadim/Classes/2010s/sol09.pdf .
 * - Líp có bán kính gấp đôi thì cùng lực căng xích, moment gấp đôi nhưng chân phải quay nhanh gấp đôi:
 *   [trích] Peter Schwartz, lời giải bài tập PHYS 141, https://sharedcurriculum.peteschwartz.net/wp-content/uploads/sites/3/2018/12/PS11_141_F18_Solutions.pdf .
 * - Công vào bằng công ra (bỏ qua ma sát); nhẹ hơn thì phải quay nhiều vòng hơn: Physics LibreTexts 25.6 Gears,
 *   https://phys.libretexts.org/Courses/Prince_Georges_Community_College/General_Physics_I%3A_Classical_Mechanics/25%3A_Simple_Machines/25.06%3A_Gears .
 * - Số vòng bánh sau mỗi vòng đạp = răng đĩa : răng líp; số thấp cho dốc, số cao cho đường bằng, xuống dốc; tránh xích chéo:
 *   West Virginia University, Science Behind the Sport, https://sciencebehindthesport.wvu.edu/cycling/drivetrain ;
 *   Exploratorium, Science of Cycling, https://annex.exploratorium.edu/cycling/gears1.html .
 * - Gió ngược cũng dùng số thấp; gạt trước khi tới dốc; tránh gạt giật: Cycling UK, https://cyclinguk.org/article/beginners-guide-gears .
 * - Luôn đạp khi gạt số, nhẹ chân lại lúc gạt; xem phanh trước khi đi: Trek, https://www.trekbikes.com/gb/en_GB/owners-manual/riding-tips/ .
 * - Từ dùng ở Việt Nam (dĩa, líp, sên, xích, tay bấm), gạt từng líp một khi còn ở đường bằng, đạp nhấn lúc gạt dễ tuột xích, xích chéo dễ tuột:
 *   Giant Việt Nam, https://giant.vn/sang-lip-dia-nhung-dieu-co-ban-can-chu-y/ ; "Sên / Xích", "giò dĩa": [trích] Decathlon Việt Nam, https://www.decathlon.vn/blog/cac-bo-phan-cua-xe-dap/ .
 * - Dốc sỏi, đường trơn: đạp êm, đừng chồm người ra trước để bánh sau khỏi quay trượt: British Cycling,
 *   https://www.britishcycling.org.uk/knowledge/skills/sportives-ridesmart/article/izn20140625-Road-Tackling-Steep-Climbs-0 .
 * - Giữ cơ thể tránh răng đĩa, xích đang chạy, bánh đang quay; dây giày, quần áo rộng: Giant, Bicycle Owner's Manual 13.1,
 *   https://static.giant-bicycles.com/Manuals/Giant_Onlineversion_EnglishUnitedStates_1797237944.pdf ;
 *   xe lật ngửa đang quay, không đưa ngón tay vào giữa xích và đĩa, có thể dập hoặc đứt ngón: NS Bikes, https://nsbikes.com/2024/files/21/NS_Bikes_Manual_(bikes).pdf .
 * - Ống quần, dây giày, quai cặp dễ mắc vào xích, nan hoa: MedlinePlus (NIH), https://medlineplus.gov/ency/patientinstructions/000388.htm ;
 *   mũ bảo hiểm, nhét ống quần: Worksman, https://www.worksman.com/media/2020/safetymanualWCC-CYCLESAFETY-1220202.pdf .
 * Số răng, lực ấn, quãng đường, tên người và chuyện trong bài là giả sử. Phép tính bỏ qua ma sát. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-bike-gears/gear-lab'].model.draw;
  var path = D.path, dot = D.dot, disc = D.disc, pair = D.pair, turns = D.turns;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155', SKIN = '#f2c79b';
  function nb(s) { return s.replace(/(\d) (m|N|km)(?![a-zà-ỹ])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(d) { return path(d, '#78716c', 5, ' stroke-linejoin="round"'); }
  function ring(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#475569" stroke-width="5"/>'; }

  /** A bike facing right; (0, 0) is where the rear wheel touches the ground. o: shirt (with a rider), lean (degrees), front, rear (teeth) */
  function bike(x, y, k, o) {
    o = o || {};
    var s = ring(0, -46, 43) + ring(128, -46, 43) + path('M0,-46 L54,-44 L108,-90 L43,-90 Z M54,-44 L41,-104 M128,-46 L106,-104', '#0f766e', 6, ' stroke-linejoin="round" stroke-linecap="round"') +
      path('M106,-104 L104,-112 L118,-114', LINE, 5, ' stroke-linecap="round"') + path('M30,-106 H54', LINE, 8, ' stroke-linecap="round"') + pair(0, 54, -45, o.front || 38, o.rear || 16, 0.4) + path('M54,-45 L68,-26 M61,-24 H76', LINE, 5);
    if (o.shirt) s += path('M42,-116 L74,-84 L68,-32 H80', '#1e293b', 9, ' stroke-linejoin="round" stroke-linecap="round"') + path('M43,-120 L72,-158', o.shirt, 16, ' stroke-linecap="round"') +
      path('M72,-154 L92,-128 L114,-116', o.shirt, 7, ' stroke-linejoin="round" stroke-linecap="round"') + dot(86, -178, 12, SKIN) + '<path d="M72,-181 A14,14 0 0 1 100,-181 Z" fill="' + RED + '" stroke="' + LINE + '" stroke-width="2"/>';
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (-(o.lean || 0)) + ') scale(' + k + ')">' + s + '</g>';
  }
  /** One gear drawn small: rear sprocket left, chainring right, teeth written beside them when asked. */
  function gear(y, front, rear, o) {
    o = o || {}; var x = o.x || 0;
    return pair(x + 90, x + 200, y, front, rear, 0.8) + (o.bare ? '' : same(x + 36, y + 8, String(rear)) + same(x + 268, y + 8, String(front)));
  }
  function wind(x, y) { return path('M' + (x + 62) + ',' + y + ' H' + x + ' M' + (x + 12) + ',' + (y - 9) + ' L' + x + ',' + y + ' L' + (x + 12) + ',' + (y + 9), '#0284c7', 4, ' stroke-linecap="round"'); }
  function slope(x1, x2, y, deg) { return y - Math.tan(deg * Math.PI / 180) * (x2 - x1); }

  var figHook = card(ground('M8,226 H222 L392,' + slope(222, 392, 226, 24).toFixed(0)) + bike(50, 223, 0.86, { shirt: '#7c3aed' }) + disc(262, 50, 12, 0.95, '#fcd34d') + disc(326, 50, 30, 0.95, '#fcd34d') + same(378, 60, '?', RED, 34), 240);

  /* learning part 1: from the foot to the wheel */
  var figParts = card(ring(110, 118, 98) + pair(110, 288, 118, 36, 14, 1.1) + path('M288,118 L358,118', LINE, 9, ' stroke-linecap="round"') + path('M340,108 H374', LINE, 9) + go(358, 40, 358, 94, RED) + lab(110, 164, 'líp', 'sprocket') + lab(236, 38, 'xích', 'chain') + lab(290, 196, 'đĩa', 'chainring'), 236);
  function arc(x, y, r, a, b, c) { return path(S.arcPath(x, y, r, a, b), c, 7); }
  var figTeeth = card(disc(104, 112, 20, 2, '#fcd34d') + disc(264, 112, 40, 2, '#93c5fd') + D.chain(104, 264, 112, 44, 84, 4) + arc(104, 112, 34, 90, 270, RED) + arc(264, 112, 74, -45, 45, RED) + same(32, 120, '10', RED) + same(374, 120, '10', RED), 224);
  var figArm = card(disc(90, 150, 12, 2.2, '#fcd34d') + disc(266, 150, 28, 2.2, '#fcd34d') + path('M90,150 V124', RED, 6) + path('M266,150 V88', RED, 6) + go(90, 120, 160, 120) + go(266, 84, 336, 84) + lab(200, 34, 'cùng một lực xích kéo', 'the same pull of the chain', BLUE) + lab(94, 242, 'quay yếu', 'turns weakly') + lab(270, 242, 'quay mạnh', 'turns strongly'), 278);
  var figTurns = card(gear(58, 40, 10, { bare: true }) + turns(268, 58, 4) + gear(148, 40, 20, { bare: true }) + turns(268, 148, 2), 206);

  /* learning part 2: what you gain and what you give */
  var figRatio = card(pair(90, 230, 84, 40, 10, 1.3) + same(90, 126, '10') + same(330, 92, '40') + turns(56, 176, 4) + same(290, 184, '40 : 10 = 4'), 212);
  var figFront = card(gear(56, 24, 20, { bare: true }) + path('M270,56 H318', '#a16207', 9) + gear(150, 48, 20, { bare: true }) + path('M270,150 H366', '#a16207', 9), 210);
  var figTrade = card(ground('M8,132 L392,' + slope(8, 392, 132, 9).toFixed(0)) + bike(40, slope(8, 40, 130, 9), 0.42, { shirt: '#0d9488', lean: 9 }) + lab(66, 172, 'số nhẹ', 'easy gear') + go(136, 164, 166, 164, RED, 7) + turns(226, 164, 6) + lab(66, 222, 'số nặng', 'hard gear') + go(136, 214, 196, 214, RED, 7) + turns(226, 214, 3), 256);
  var figFlat = card(ground('M8,184 H392') + bike(60, 181, 0.78, { shirt: '#c2410c', front: 48, rear: 12 }) + go(60, 206, 352, 206, BLUE) + lab(304, 92, 'một vòng đạp', 'one pedal turn', BLUE), 226);

  /* learning part 3: on the road */
  var figBefore = card(ground('M8,216 H262 L392,' + slope(262, 392, 216, 22).toFixed(0)) + bike(44, 213, 0.72, { shirt: '#0d9488' }) + path('M226,214 V96', LINE, 4) + path('M226,98 L252,108 L226,118', GREEN, 6) + lab(250, 40, 'gạt ở đây', 'shift here', GREEN), 232);
  var figLight = card(pair(80, 210, 112, 42, 24, 1.1) + path('M210,112 L286,112', LINE, 9, ' stroke-linecap="round"') + path('M272,102 H306', LINE, 9) + path('M264,92 Q286,84 316,92', '#7c3aed', 16, ' stroke-linecap="round"') + go(290, 48, 290, 74, RED) + lab(340, 60, 'nhẹ', 'light', RED) + path('M186,44 A74,74 0 0 1 234,44', BLUE, 5), 206);
  function top(x, y, n, c) { return path('M' + (x - n * 1.25).toFixed(1) + ',' + y + ' H' + (x + n * 1.25).toFixed(1), c, 7, ' stroke-linecap="round"'); }
  function above() {   // seen from above: large sprocket and small chainring are nearest the frame
    return [28, 24, 20, 16, 12].map(function (n, i) { return top(84, 46 + 24 * i, n, '#eab308'); }).join('') + [24, 36, 48].map(function (n, i) { return top(270, 66 + 32 * i, n, '#60a5fa'); }).join('') +
      path('M84,46 L270,130', RED, 5, ' stroke-dasharray="8 5"') + path('M84,46 L270,66', GREEN, 5);
  }
  var figCross = card(above() + path('M352,118 L374,140 M374,118 L352,140', RED, 6) + path('M350,66 L360,76 L378,54', GREEN, 6) + lab(84, 184, 'các líp', 'sprockets') + lab(270, 184, 'các đĩa', 'chainrings'), 222);

  /* summary map */
  var figSummary = card(pair(56, 140, 74, 26, 28, 0.9) + pair(250, 330, 74, 46, 12, 0.9) + path('M200,14 V280', '#cbd5e1', 2) + lab(100, 150, 'lên dốc', 'uphill', GREEN) + lab(300, 150, 'đường bằng', 'flat road', GREEN) + lab(100, 200, 'ấn nhẹ', 'light push', RED) + lab(300, 200, 'ấn mạnh', 'hard push', RED) + lab(100, 250, 'đi ngắn', 'short way', BLUE) + lab(300, 250, 'đi xa', 'long way', BLUE), 292);

  /* questions */
  var figC1 = card(gear(58, 36, 12) + gear(150, 36, 24) + go(20, 86, 20, 122, BLUE, 5) + same(330, 110, '?', RED, 40), 206);
  var figC2 = card(ground('M8,216 H392') + bike(40, 213, 0.9, { shirt: '#0d9488' }) + wind(300, 60) + wind(270, 96) + wind(306, 132) + wind(276, 168), 230);
  var figP1 = card(ring(100, 100, 84) + pair(100, 248, 100, 36, 18, 1.1) + same(100, 152, '18') + same(320, 108, '36') + same(100, 214, '2 m', BLUE) + ground('M8,184 H392') + same(300, 214, '60 m', BLUE), 228);
  var figP2 = card(disc(64, 116, 28, 1.1, '#93c5fd') + path('M64,116 L150,116', LINE, 8, ' stroke-linecap="round"') + path('M136,107 H166', LINE, 8) + disc(260, 116, 46, 1.1, '#93c5fd') + path('M260,116 L346,116', LINE, 8, ' stroke-linecap="round"') + path('M332,107 H362', LINE, 8) + go(151, 54, 151, 96, RED) + go(347, 54, 347, 96, RED), 210);
  var figP3 = card(gear(58, 48, 24) + gear(150, 24, 12) + go(330, 56, 330, 146, BLUE), 206);
  var figP4 = card(gear(64, 42, 18, { bare: true }) + same(36, 72, '18') + same(330, 72, '300 N', RED) + D.chain(90, 200, 152, 24, 37.6) + '<circle cx="90" cy="152" r="21" fill="#fcd34d" stroke="' + LINE + '" stroke-width="2"/>' + disc(200, 152, 42, 0.8, '#93c5fd') + same(90, 160, '?') + same(330, 160, '200 N', RED), 212);
  function pebbles(x1, x2, y1, deg) { var s = ''; for (var x = x1, i = 0; x < x2; x += 17, i++) s += dot(x, slope(x1, x, y1, deg) - 1, 3 + i % 3, i % 2 ? '#a8a29e' : '#d6d3d1'); return s; }
  var figP5 = card(ground('M8,224 L392,' + slope(8, 392, 224, 13).toFixed(0)) + pebbles(20, 390, 224, 13) + bike(110, slope(8, 110, 219, 13), 0.86, { shirt: '#7c3aed', lean: 13, front: 24, rear: 30 }) + path(S.arcPath(78, 165, 52, 100, 220), RED, 5) + [28, 40, 54].map(function (x, i) { return dot(x, 176 - 12 * i, 4, '#a8a29e'); }).join(''), 238);
  function upside(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ' ' + (-k) + ')">' + ring(0, -46, 43) + ring(128, -46, 43) + path('M0,-46 L54,-44 L108,-90 L43,-90 Z M54,-44 L41,-104 M128,-46 L107,-104 H120', '#0f766e', 6, ' stroke-linejoin="round"') + path('M30,-106 H54', LINE, 8) + pair(0, 54, -45, 38, 16, 0.4) + path('M54,-45 L68,-64 M61,-66 H76', LINE, 5) + '</g>'; }
  function man(x, y, h, hx, hy, shirt) {
    var u = h / 100;
    return path('M' + (x - 10 * u) + ',' + y + ' L' + x + ',' + (y - 40 * u) + ' L' + (x + 10 * u) + ',' + y, '#1e293b', 8 * u, ' stroke-linejoin="round"') + path('M' + x + ',' + (y - 42 * u) + ' V' + (y - 70 * u), shirt, 18 * u, ' stroke-linecap="round"') +
      path('M' + x + ',' + (y - 68 * u) + ' L' + hx + ',' + hy, shirt, 7 * u, ' stroke-linecap="round"') + dot(hx, hy, 5, SKIN) + dot(x, y - 90 * u, 12 * u, SKIN);
  }
  var figP6 = card(ground('M8,224 H392') + upside(130, 118, 1) + man(314, 222, 160, 204, 186, '#1d4ed8') + man(62, 222, 92, 104, 164, '#f97316') + path(S.arcPath(130, 164, 58, 60, 130), BLUE, 5), 238);
  var figA1 = card(ground('M8,184 H392') + bike(24, 181, 0.72, { shirt: '#0d9488' }) + bike(224, 181, 0.72, { shirt: '#c2410c' }) + same(84, 218, 'An: 80', INK) + lab(286, 218, 'Bình: 40', 'Binh: 40'), 254);
  var figA2 = card(ground('M8,196 H128 L232,82 L322,196 H392') + bike(26, 194, 0.42, { shirt: '#0d9488' }) + lab(82, 80, 'đường bằng', 'flat road') + lab(306, 62, 'đèo', 'pass'), 214);
  var figA3 = card(ground('M8,190 H120 L200,110 H222 L302,190 H392') + bike(24, 188, 0.42, { shirt: '#7c3aed' }) + same(62, 226, '1') + same(150, 118, '2') + same(284, 128, '3') + '<path d="M326,150 L356,128 L386,150 V188 H326 Z" fill="#fecaca" stroke="' + LINE + '" stroke-width="3"/>', 240);

  var altArm = q('Líp nhỏ và líp to, mép trên cùng bị kéo bằng hai mũi tên dài như nhau. Đoạn đỏ từ trục tới mép ở líp to dài hơn.', 'A small and a large sprocket pulled at the top edge by equally long arrows. The red line from axle to edge is longer on the large one.');
  var altRatio = q('Đĩa 40 răng nối với líp 10 răng. Bên dưới có 4 bánh xe nhỏ và phép tính 40 : 10 = 4.', 'A chainring with 40 teeth and a sprocket with 10. Below are 4 small wheels and the sum 40 : 10 = 4.');
  var altTrade = q('Người đạp xe lên dốc. Số nhẹ có mũi tên ngắn và 6 vòng đạp, số nặng có mũi tên dài gấp đôi và 3 vòng.', 'A cyclist going uphill. The easy gear has a short arrow and 6 pedal turns, the hard gear an arrow twice as long and 3 turns.');
  var altBefore = q('Người đi xe còn ở đường bằng, có cờ xanh cắm trước chân dốc.', 'A cyclist still on the flat, with a green flag before the foot of the hill.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-bike-gears',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng của chương tác dụng làm quay của lực. Con xem vì sao xe đạp có nhiều đĩa, nhiều líp, đổi số thì được gì, mất gì, và gạt số sao cho an toàn.', 'An extension of the chapter on the turning effect of a force. See why a bike has several chainrings and sprockets, what you gain and lose by changing gear, and how to shift safely.'),
    terms: [q('đĩa (dĩa)', 'chainring'), q('líp', 'sprocket'), q('xích (sên)', 'chain'), q('gạt số', 'to change gear'), q('cánh tay đòn', 'arm of the force')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ô! Hiểu rồi', verified: '2026-12-26', title: q('Truyền chuyển động bằng đai và xích, Công nghệ 8', 'Passing on motion with belts and chains, Technology 8 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=RvUk8j7zJwo' },
      { kind: 'video', lang: 'vi', source: 'Xedapvn - Chuỗi siêu thị xe đạp cho cả gia đình', verified: '2026-12-26', title: q('Cách sang líp và sang đĩa cơ bản', 'How to shift sprockets and chainrings (Vietnamese)'), url: 'https://www.youtube.com/watch?v=PIEPvU3ezPk' },
      { kind: 'video', lang: 'en', source: 'Design Squad', verified: '2026-12-26', title: q('Số xe đạp hoạt động thế nào (tiếng Anh)', 'How do bike gears work?'), url: 'https://www.youtube.com/watch?v=oauDyIu_swM' }
    ],
    steps: {
      hook: {
        scenario: q('Xe của Vy có một chùm líp ở bánh sau. Líp là bánh răng gắn với bánh sau, có cái bé, có cái to. Trước mặt Vy là con dốc dài.', 'Vy’s bike has a stack of sprockets at the back. A sprocket is a toothed wheel fixed to the rear wheel. Some are small, some are large. A long hill lies ahead.'),
        prompt: q('Phía trước giữ nguyên. Vy nên gạt xích sang líp nào để đạp nhẹ chân hơn?', 'Nothing changes at the front. Which sprocket should Vy shift the chain to for easier pedalling?'),
        figure: { svg: figHook, alt: q('Vy đạp xe tới chân dốc. Phía trên vẽ một líp nhỏ, một líp to và dấu hỏi.', 'Vy rides towards the foot of a hill. Above are a small sprocket, a large sprocket and a question mark.') },
        options: [
          { text: q('Líp nhỏ nhất', 'The smallest one') },
          { text: q('Líp to nhất', 'The largest one') },
          { text: q('Líp nào cũng nặng như nhau', 'They all feel the same') }
        ],
        answer: 1,
        reveal: q('Líp to nhất cho đạp nhẹ nhất. Có người đoán ngược, vì bánh răng to trông nặng nề hơn. Vậy sao to hơn mà lại nhẹ chân? Và nếu nhẹ thế, sao không để líp to suốt cả đường?', 'The largest sprocket is the easiest. Some people guess the opposite, because a big toothed wheel looks heavier. So why does bigger feel lighter? And if it is so easy, why not stay on it all the way?')
      },
      explore: {
        intro: q('Đĩa là bánh răng gắn với bàn đạp, líp gắn với bánh sau. Số răng ở đây là giả sử, bỏ qua ma sát. Mỗi câu chỉ tính lần đoán đầu.', 'The chainring is fixed to the pedals, the sprocket to the rear wheel. The numbers of teeth are made up, and friction is ignored. Only the first guess of each case counts.'),
        widget: 'p8-bike-gears/gear-lab',
        tasks: [
          { id: 'p8ge-t1', auto: true, text: q('Mở Bánh quay mấy vòng? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many wheel turns? Get 4 cases right on the first guess.') },
          { id: 'p8ge-t2', auto: true, text: q('Mở Số nào nhẹ nhất? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which gear is easiest? Get 4 cases right on the first guess.') },
          { id: 'p8ge-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: số nào làm bánh quay nhiều vòng thì đạp nặng hay nhẹ?', 'Answer for yourself, then tick: if a gear turns the wheel many times, is it hard or easy to push?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ bàn chân tới bánh sau', 'From your foot to the rear wheel'),
            items: [
              { svg: figParts, alt: q('Bàn đạp gắn vào đĩa, xích nối đĩa với líp, líp nằm ở giữa bánh sau.', 'The pedal is fixed to the chainring, the chain joins the chainring to the sprocket in the middle of the rear wheel.'), text: q('Chân đạp làm **đĩa** quay. Đĩa kéo **xích**, xích kéo **líp**, líp làm bánh sau quay theo.', 'Your foot turns the **chainring**. It pulls the **chain**, the chain pulls the **sprocket**, and the rear wheel turns with it.') },
              { svg: figTeeth, alt: q('Đĩa 40 răng và líp 20 răng nối bằng xích. Cung đỏ dài 10 răng trên mỗi bên.', 'A chainring with 40 teeth and a sprocket with 20, joined by a chain. A red arc covers 10 teeth on each.'), text: q('Răng móc vào từng mắt xích. Đĩa đi qua 10 răng thì líp cũng bị kéo đi đúng 10 răng.', 'Each tooth hooks a link of the chain. When the chainring moves by 10 teeth, the sprocket is pulled by exactly 10 teeth.') },
              { svg: figArm, alt: altArm, text: q('Xích kéo ở mép líp. Líp to có cánh tay đòn dài hơn, nên cùng lực kéo ấy làm bánh quay mạnh hơn.', 'The chain pulls at the edge of the sprocket. A large one gives a longer arm, so the same pull turns the wheel more strongly.') },
              { svg: figTurns, alt: q('Cùng một đĩa, đạp một vòng. Líp nhỏ làm bánh sau quay 4 vòng, líp to làm bánh quay 2 vòng.', 'The same chainring, one pedal turn. The small sprocket turns the wheel 4 times, the large one twice.'), text: q('Líp to cũng nhiều răng hơn. Đạp một vòng, bánh sau quay được ít vòng hơn, xe đi ngắn hơn.', 'A large sprocket also has more teeth. For one pedal turn the rear wheel turns fewer times, so the bike goes less far.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Mỗi nơi gọi một kiểu. Đĩa còn gọi là dĩa, xích còn gọi là sên. Gạt số cũng là sang số, chuyển số.', 'In Vietnam people in different regions use different names for these parts. The parts are the same.') },
          { type: 'check', question: mc('p8ge-c1', 'predict',
            q('Xe Lan có một đĩa 36 răng. Lan gạt xích từ líp 12 răng sang líp 24 răng rồi vẫn đạp đúng một vòng. Đoạn xích chạy qua đĩa thay đổi thế nào?', 'Lan’s bike has one chainring with 36 teeth. Lan shifts from a 12-tooth sprocket to a 24-tooth one and again pedals exactly one turn. How does the length of chain that runs over the chainring change?'), [
              [q('Dài gấp đôi lúc trước', 'Twice as long as before'), q('Líp to gấp đôi thật. Nhưng xích chạy đi bao nhiêu là do bánh răng nào đẩy?', 'The sprocket is twice as big, yes. But which toothed wheel decides how much chain moves?')],
              [q('Chỉ còn một nửa', 'Only half as long'), q('Thứ giảm một nửa là số vòng của bánh sau. Con xem lại câu hỏi về đoạn xích.', 'What halves is the number of wheel turns. The question is about the chain.')],
              [q('Dài đúng như cũ', 'It keeps its length'), q('Một vòng đĩa luôn đẩy đi 36 răng xích.', 'One turn of the chainring always moves 36 teeth of chain.'), true]
            ], q('Đổi líp không đụng gì tới đĩa. Xích vẫn chạy 36 răng mỗi vòng đạp. Chỉ khác là 36 răng ấy làm líp 12 quay 3 vòng, còn líp 24 quay có 1 vòng rưỡi.', 'Changing the sprocket does nothing to the chainring. The chain still moves 36 teeth per pedal turn. But those 36 teeth turn the small sprocket 3 times and the large one only one and a half times.'),
            { svg: figC1, alt: q('Phía trên là đĩa 36 răng với líp 12 răng, phía dưới là đĩa 36 răng với líp 24 răng.', 'Above, a chainring with 36 teeth and a sprocket with 12. Below, the same chainring with a sprocket of 24.') }) },
          {
            type: 'chain',
            title: q('Được gì, mất gì', 'What you gain, what you give'),
            items: [
              { svg: figRatio, alt: altRatio, text: q('Lấy số răng đĩa chia cho số răng líp, con biết một vòng đạp làm bánh sau quay mấy vòng.', 'Divide the teeth of the chainring by the teeth of the sprocket to find how many times the rear wheel turns per pedal turn.') },
              { svg: figFront, alt: q('Cùng một líp. Đĩa 24 răng kéo một đoạn xích ngắn, đĩa 48 răng kéo đoạn dài gấp đôi.', 'The same sprocket. A 24-tooth chainring pulls a short piece of chain, a 48-tooth one a piece twice as long.'), text: q('Phía trước thì ngược lại. Mỗi vòng, đĩa nhỏ kéo ít xích hơn, nên chân ấn nhẹ hơn mà xe đi ngắn hơn.', 'The front works the other way round. A small chainring pulls less chain per turn, so you push less but the bike goes less far.') },
              { svg: figTrade, alt: altTrade, text: q('Lên cùng một con dốc, số nhẹ thì ấn nhẹ nhưng phải đạp nhiều vòng. Số nặng thì ấn mạnh mà ít vòng.', 'On the same hill, an easy gear means a light push but many turns. A hard gear means a strong push but few turns.') },
              { svg: figFlat, alt: q('Người đi xe trên đường bằng, một vòng đạp đi được một đoạn dài.', 'A cyclist on a flat road. One pedal turn covers a long stretch.'), text: q('Đường bằng, xe lăn dễ. Nhiều người chọn đĩa to với líp nhỏ để mỗi vòng đạp đi được xa.', 'A flat road is easy to roll on. Many people choose a large chainring and a small sprocket, so that each pedal turn goes far.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Số nhẹ là được lợi mà không mất gì? Không. Lực ấn giảm bao nhiêu lần thì số vòng đạp tăng bấy nhiêu lần.', 'Is an easy gear a gain for free? No. However many times smaller the push, you need that many times more pedal turns.') },
          { type: 'callout', kind: 'model', text: q('Các phép tính trong bài bỏ qua ma sát. Xe thật còn tốn thêm chút sức, nhất là khi xích khô hay bám bẩn.', 'The sums in this lesson ignore friction. A real bike costs a little more effort, above all with a dry or dirty chain.') },
          { type: 'check', question: mc('p8ge-c2', 'real-world',
            q('Đường đê bằng phẳng nhưng gió thổi ngược rất mạnh. Tú đang để líp nhỏ, đạp ì ạch, chân sắp mỏi rời. Tú nên làm gì với số xe?', 'The road on the dyke is flat, but a strong wind blows against Tu. Tu is on a small sprocket, pedalling slowly, with legs about to give up. What should Tu do with the gears?'), [
              [q('Gạt sang líp to hơn', 'Shift to a larger sprocket'), q('Gió đẩy ngược cũng bắt chân ấn mạnh, y như lên dốc.', 'A headwind makes you push hard, just like a hill.'), true],
              [q('Gạt sang líp nhỏ hơn nữa', 'Shift to an even smaller one'), q('Mỗi vòng đi xa hơn thật. Nhưng chân Tú có ấn nổi không?', 'Each turn would go farther. But can Tu’s legs push it?')],
              [q('Giữ nguyên líp cũ', 'Keep the old sprocket'), q('Đường bằng thì thường hợp líp nhỏ. Hôm nay có thứ gì khác đang cản xe?', 'A small sprocket often suits a flat road. What else is holding the bike back today?')],
              [q('Đổi sang chiếc đĩa to hơn', 'Change to a larger chainring'), q('Đĩa to kéo thêm nhiều xích mỗi vòng. Chân sẽ nhẹ đi hay nặng thêm?', 'A larger chainring pulls more chain per turn. Would that feel lighter or heavier?')]
            ], q('Chọn số theo sức chân đang phải bỏ ra, không chỉ nhìn đường dốc hay bằng. Gió ngược hay chở nặng đều có thể cần số nhẹ.', 'Choose a gear by how hard your legs are working, not only by whether the road is steep. A headwind or a heavy load may also call for an easy gear.'),
            { svg: figC2, alt: q('Người đạp xe trên đường bằng, bốn mũi tên gió thổi ngược vào mặt.', 'A cyclist on a flat road with four wind arrows blowing into their face.') }) },
          {
            type: 'chain',
            title: q('Gạt số trên đường', 'Shifting on the road'),
            items: [
              { svg: figBefore, alt: altBefore, text: q('Thấy dốc từ xa thì gạt sớm, lúc còn ở đường bằng. Gạt từng nấc một, đừng nhảy vọt.', 'When you see a hill ahead, shift early, while still on the flat. Go one step at a time.') },
              { svg: figLight, alt: q('Bàn chân đặt trên bàn đạp, mũi tên ấn xuống rất ngắn.', 'A foot on the pedal with a very short downward arrow.'), text: q('Lúc gạt, chân vẫn đạp tới, đều và nhẹ. Nhấn mạnh đúng lúc ấy thì xích dễ tuột.', 'While you shift, keep pedalling forward, evenly and lightly. A hard push at that moment can make the chain slip off.') },
              { svg: figCross, alt: q('Nhìn từ trên xuống. Đường xanh nối líp to nhất với đĩa nhỏ nhất gần như thẳng. Đường đỏ nối líp to nhất với đĩa to nhất bị chéo.', 'Seen from above. The green line from the largest sprocket to the smallest chainring is almost straight. The red line to the largest chainring is slanted.'), text: q('Tránh cặp đĩa to nhất với líp to nhất, hay nhỏ nhất với nhỏ nhất. Xích chạy chéo, mau mòn, dễ tuột.', 'Avoid the largest chainring with the largest sprocket, or smallest with smallest. The chain runs at a slant, wears fast and can slip off.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Không đưa tay lại gần xích, răng đĩa hay bánh xe đang quay. Xích tuột thì dừng hẳn, dắt xe vào lề rồi nhờ người lớn.', 'Keep your hands away from a moving chain, teeth or wheels. If the chain comes off, stop, walk the bike to the side and ask an adult.') },
          { type: 'callout', kind: 'warning', text: q('Trước khi đi, con nhét gọn ống quần, giấu đầu dây giày, thử cả hai phanh và đội mũ bảo hiểm.', 'Before you ride, tuck in your trouser legs and shoelaces, test both brakes and put on a helmet.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái đĩa nhỏ với líp to, hợp lên dốc, ấn nhẹ, đi ngắn. Bên phải đĩa to với líp nhỏ, hợp đường bằng, ấn mạnh, đi xa.', 'On the left a small chainring and large sprocket: uphill, light push, short way. On the right a large chainring and small sprocket: flat road, hard push, long way.') },
        keyPoints: [
          { svg: figArm, alt: altArm, text: q('Líp to cho lực xích một cánh tay đòn dài hơn.', 'A large sprocket gives the pull of the chain a longer arm.') },
          { svg: figRatio, alt: altRatio, text: q('Số vòng bánh quay bằng răng đĩa chia răng líp.', 'Wheel turns equal chainring teeth divided by sprocket teeth.') },
          { svg: figTrade, alt: altTrade, text: q('Ấn nhẹ hơn thì phải đạp nhiều vòng hơn.', 'A lighter push means more pedal turns.') },
          { svg: figBefore, alt: altBefore, text: q('Gạt số trước khi vào dốc, chân đạp nhẹ.', 'Shift before the hill, pedalling lightly.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Bài này mở rộng bài đòn bẩy. Líp và đĩa cũng quay quanh trục, và lực đặt xa trục thì làm quay mạnh hơn.', 'This lesson extends the lever lesson. Sprockets and chainrings turn about an axle too, and a force farther out turns them more strongly.') },
          { lesson: 'p7-friction', note: q('Bánh sau đẩy được xe đi là nhờ ma sát với mặt đường. Trong xích và ổ trục, ma sát lại làm con tốn sức.', 'The rear wheel can push the bike along thanks to friction with the road. In the chain and the axles, friction costs you effort.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8ge-p1', type: 'numeric', kind: 'compute',
            prompt: q('Bi để đĩa 36 răng, líp 18 răng. Bánh sau lăn một vòng, xe đi 2 m. Muốn đi 60 m mà chân đạp suốt, Bi phải đạp bao nhiêu vòng?', 'Bi uses a chainring with 36 teeth and a sprocket with 18. The bike moves 2 m for each turn of the rear wheel. How many pedal turns take Bi 60 m, pedalling all the way?'),
            figure: { svg: figP1, alt: q('Bánh sau có líp 18 răng nối với đĩa 36 răng. Một vòng bánh đi 2 m, quãng đường là 60 m.', 'A rear wheel with an 18-tooth sprocket joined to a 36-tooth chainring. One wheel turn is 2 m, the way is 60 m.') },
            answer: 15, tolerance: 0, unit: q('vòng', 'turns'),
            commonErrors: [
              { value: 30, feedback: q('Đó là số vòng của bánh sau. Chân và bánh sau có quay cùng nhịp không?', 'That is how many times the rear wheel turns. Do the pedals turn at the same rate as the wheel?') },
              { value: 60, feedback: q('Con thử nghĩ lại xem bên nào quay nhanh hơn, bánh sau hay bàn đạp?', 'Think again: which one turns faster, the rear wheel or the pedals?') },
              { value: 120, feedback: q('Con vừa nhân với 2 m. Đi hết 60 m thì bánh sau lăn mấy vòng?', 'You multiplied by 2 m. How many times does the wheel roll to cover 60 m?') }
            ],
            wrongFeedback: q('Con tìm xem một vòng đạp đưa xe đi được mấy mét trước đã.', 'First find how many metres one pedal turn moves the bike.'),
            hint: q('Một vòng đạp làm bánh sau quay mấy vòng? Con so số răng hai bên.', 'How many times does the wheel turn for one pedal turn? Compare the teeth.'),
            explain: q('Mỗi vòng đạp, bánh sau quay 36 : 18 = 2 vòng, xe đi 2 · 2 = 4 m. Quãng 60 m cần 60 : 4 = 15 vòng. Nếu gạt sang líp 36 răng, Bi phải đạp gấp đôi số vòng ấy.', 'For each pedal turn the wheel turns 36 : 18 = 2 times and the bike moves 2 · 2 = 4 m. For 60 m that makes 60 : 4 = 15 turns. On a 36-tooth sprocket Bi would need twice as many.')
          },
          mc('p8ge-p2', 'find-error',
            q('Nam nói: “Líp to có cánh tay đòn dài nên đạp nhẹ. Đĩa to cũng có cánh tay đòn dài, vậy lên dốc con gạt sang đĩa to nhất cho nhẹ.” Nam nhầm ở đâu?', 'Nam says, “A large sprocket gives a long arm, so it is easy to push. A large chainring gives a long arm too, so I will take the largest one uphill.” Where is the mistake?'), [
              [q('Đĩa to thật ra có cánh tay đòn ngắn hơn', 'A large chainring really gives a shorter arm'), q('Con nhìn hình. Từ trục tới mép, đĩa nào dài hơn?', 'Look at the picture. Which one is longer from axle to edge?')],
              [q('Đĩa to nặng nên chân phải nâng thêm sức nặng', 'A large chainring is heavy, so the foot lifts more'), q('Đĩa quay tròn quanh trục, một nửa đi lên thì nửa kia đi xuống. Chân có phải nâng nó không?', 'It spins about its axle: as one half rises, the other half sinks. Does the foot have to lift it?')],
              [q('Xích chỉ kéo líp chứ không hề kéo đĩa', 'The chain pulls the sprocket, never the chainring'), q('Xích căng giữa hai bánh răng. Một sợi dây căng có chỉ kéo một đầu không?', 'The chain is tight between two toothed wheels. Does a tight rope pull at only one end?')],
              [q('Ở đĩa, xích kéo ngược lại với bàn chân', 'At the chainring, the chain pulls against the foot'), q('Cánh tay đòn dài ra là dài cho phía cản lại.', 'The longer arm helps the side that holds you back.'), true]
            ], q('Ở líp, lực xích làm bánh quay tới, nên tay đòn dài là có lợi. Ở đĩa, chân mới là bên đẩy, còn xích ghì lại. Đĩa càng to, xích ghì càng mạnh, chân càng phải ấn nặng.', 'At the sprocket, the chain drives the wheel, so a long arm helps. At the chainring, the foot does the driving and the chain holds back. The larger the chainring, the more it holds back and the harder you push.'),
            { svg: figP2, alt: q('Một đĩa nhỏ và một đĩa to, tay quay bàn đạp dài như nhau, chân ấn xuống ở hai bàn đạp.', 'A small and a large chainring with equally long pedal arms. A foot pushes down on each pedal.') }),
          mc('p8ge-p3', 'what-if',
            q('An đang chạy đĩa 48 răng, líp 24 răng. Nếu An đổi cùng lúc sang đĩa 24 răng và líp 12 răng, xe vẫn trên con đường ấy, thì chân thấy thế nào?', 'An rides with a 48-tooth chainring and a 24-tooth sprocket. What if An changes both at once, to a 24-tooth chainring and a 12-tooth sprocket, on the same road? How will the pedals feel?'), [
              [q('Nặng gấp đôi lúc trước', 'Twice as hard as before'), q('Con mới tính chuyện líp nhỏ đi. Đĩa cũng đổi nữa mà.', 'You counted only the smaller sprocket. The chainring changed too.')],
              [q('Nặng nhẹ y như lúc trước', 'Just the same as before'), q('Một bên làm nhẹ đi, một bên làm nặng lên, vừa bằng nhau.', 'One change makes it easier, the other makes it harder, by the same amount.'), true],
              [q('Chỉ nặng bằng nửa lúc trước', 'Only half as hard as before'), q('Con mới tính chuyện đĩa nhỏ đi. Líp cũng đổi nữa mà.', 'You counted only the smaller chainring. The sprocket changed too.')]
            ], q('48 : 24 và 24 : 12 đều bằng 2. Mỗi vòng đạp xe vẫn đi xa như cũ nên chân ấn như cũ. Vì thế xe quảng cáo “21 số” có thể có vài số gần giống nhau.', '48 : 24 and 24 : 12 both equal 2. Each pedal turn still goes as far, so the push is the same. That is why a bike sold with “21 gears” may have some that feel almost alike.'),
            { svg: figP3, alt: q('Phía trên đĩa 48 với líp 24, mũi tên chỉ xuống dưới là đĩa 24 với líp 12.', 'Above, chainring 48 with sprocket 24. An arrow points down to chainring 24 with sprocket 12.') }),
          {
            id: 'p8ge-p4', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử ở líp 18 răng, Hà phải ấn bàn đạp 300 N mới lên đều một con dốc. Hà muốn chỉ ấn 200 N. Giữ nguyên đĩa, bỏ qua ma sát, Hà cần gạt sang líp bao nhiêu răng?', 'Suppose that on an 18-tooth sprocket Ha must push the pedal with 300 N to climb a hill steadily. Ha wants to push with only 200 N. With the same chainring and no friction, how many teeth should the new sprocket have?'),
            figure: { svg: figP4, alt: q('Cùng một đĩa. Líp 18 răng cần ấn 300 N. Líp chưa biết số răng cần ấn 200 N.', 'The same chainring. The 18-tooth sprocket needs 300 N. A sprocket with unknown teeth needs 200 N.') },
            answer: 27, tolerance: 0, unit: q('răng', 'teeth'),
            commonErrors: [
              { value: 12, feedback: q('Líp này ít răng hơn líp cũ. Chân sẽ nhẹ đi hay nặng thêm?', 'This one has fewer teeth than before. Will the push get lighter or heavier?') },
              { value: 36, feedback: q('Líp gấp đôi thì lực còn một nửa, tức là 150 N. Hà cần giảm ít hơn thế.', 'Twice the teeth means half the push, 150 N. Ha needs less of a change.') }
            ],
            wrongFeedback: q('Lực ấn giảm bao nhiêu lần thì số răng líp phải tăng bấy nhiêu lần.', 'However many times smaller the push, the sprocket needs that many times more teeth.'),
            hint: q('300 N gấp mấy lần 200 N?', 'How many times 200 N is 300 N?'),
            explain: q('Lực cần giảm 300 : 200 = 1,5 lần, nên líp cần 18 · 1,5 = 27 răng. Bù lại, Hà phải đạp nhiều vòng gấp 1,5 lần mới lên hết dốc.', 'The push must be 300 : 200 = 1.5 times smaller, so the sprocket needs 18 · 1.5 = 27 teeth. In return Ha needs 1.5 times as many pedal turns to reach the top.')
          },
          mc('p8ge-p5', 'connect',
            q('Nối với bài Lực ma sát. Trên con dốc ngắn phủ sỏi rời, Lan để số nhẹ nhất rồi nhấn thật mạnh. Bánh sau quay tít tại chỗ. Muốn bánh bám đường lại, Lan nên làm gì?', 'Link to the friction lesson. On a short hill covered with loose gravel, Lan takes the easiest gear and stamps on the pedals. The rear wheel spins on the spot. What should Lan do to get its grip back?'), [
              [q('Nhấn mạnh hơn nữa cho bánh cắm xuống', 'Stamp harder so that the wheel digs in'), q('Bánh đang trượt vì đẩy sỏi quá sức bám. Nhấn thêm thì lực đẩy ấy tăng hay giảm?', 'The wheel slips because it pushes the gravel harder than it can grip. Would stamping raise or lower that push?')],
              [q('Chồm hẳn người ra phía trước tay lái', 'Lean far forward over the handlebars'), q('Chồm ra trước thì bánh nào bị đè nặng hơn, bánh nào nhẹ bớt?', 'If you lean forward, which wheel is pressed more, and which one less?')],
              [q('Đạp êm và đều, đừng nhấn từng cú', 'Pedal smoothly, without hard jabs'), q('Lực đẩy nhỏ lại thì ma sát mới giữ nổi.', 'A smaller push is one that friction can match.'), true],
              [q('Đổi sang đĩa nhỏ hơn để bánh quay khoẻ', 'Take a smaller chainring for more turning force'), q('Bánh sau đang thiếu sức quay hay đang thiếu sức bám?', 'Is the rear wheel short of turning force, or short of grip?')]
            ], q('Số nhẹ làm bánh sau quay rất khoẻ. Trên sỏi, ma sát chỉ giữ được tới một mức. Ngồi vững trên yên, đạp êm thì đỡ trượt. Dốc quá trơn thì xuống dắt xe.', 'An easy gear turns the rear wheel very strongly. On gravel, friction can hold only so much. Stay on the saddle and pedal smoothly to slip less. If the hill is too slippery, get off and walk.'),
            { svg: figP5, alt: q('Người đạp xe trên dốc sỏi. Bánh sau quay tít làm sỏi bắn ra sau.', 'A cyclist on a gravel hill. The rear wheel spins and throws stones backwards.') }),
          mc('p8ge-p6', 'real-world',
            q('Bố lật ngửa xe, quay bàn đạp để xem xích chạy có êm không. Em bé 4 tuổi thích quá, chìa ngón tay về phía xích. Con đứng ngay đó. Việc đầu tiên con làm là gì?', 'Dad has turned the bike upside down and is spinning the pedals to check the chain. A 4-year-old is delighted and reaches a finger towards it. You are right there. What do you do first?'), [
              [q('Kéo em lùi xa và gọi bố ngừng quay', 'Pull the child back and call to Dad to stop'), q('Tay em xa chỗ nguy hiểm trước, rồi mọi thứ dừng lại.', 'The hand is away from danger first, then everything stops.'), true],
              [q('Dặn em chỉ được sờ vào phía líp nhỏ', 'Tell the child to touch only the small sprocket'), q('Xích chạy vào răng líp cũng kẹp tay y như ở đĩa.', 'The chain runs onto the sprocket teeth too, and can pinch there just as well.')],
              [q('Xin bố quay thật chậm cho em xem kĩ', 'Ask Dad to spin slowly so the child can look'), q('Quay chậm thì răng vẫn kéo ngón tay vào. Em 4 tuổi có rụt tay kịp không?', 'Even slowly, the teeth can drag a finger in. Would a 4-year-old pull back in time?')],
              [q('Đưa em cái giẻ để lót tay khi chạm', 'Give the child a rag to hold between'), q('Chuyện gì xảy ra với cái giẻ khi nó mắc vào răng đĩa đang quay?', 'What happens to a rag that catches on spinning teeth?')]
            ], q('Chỗ xích chạy vào răng có thể làm ngón tay dập nát, thậm chí đứt. Xe đang được sửa hay lật ngửa cũng nguy hiểm như đang chạy. Chỉ lại gần khi mọi thứ đã đứng yên.', 'Where the chain meets the teeth, a finger can be crushed or even cut off. A bike being repaired upside down is as dangerous as one being ridden. Go near only when everything has stopped.'),
            { svg: figP6, alt: q('Xe đạp lật ngửa, bánh sau đang quay. Bố đứng bên phải quay bàn đạp, em bé bên trái chìa tay về phía xích.', 'A bike upside down with its rear wheel spinning. Dad on the right turns the pedals, a small child on the left reaches towards the chain.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống trên đường. Các con số và tên người là giả sử.', 'Three situations on the road. The numbers and names are made up.'),
        questions: [
          mc('p8ge-a1', 'real-world',
            q('An và Bình nặng như nhau, đi hai chiếc xe giống nhau, chạy ngang nhau trên đường bằng. Mỗi phút chân An quay 80 vòng, chân Bình quay 40 vòng. Điều nào đúng?', 'An and Binh weigh the same, ride identical bikes and travel side by side on a flat road. Each minute An’s feet make 80 turns and Binh’s make 40. Which is true?'), [
              [q('An ấn mạnh hơn vì đạp nhiều vòng hơn', 'An pushes harder, having made more turns'), q('Đạp nhiều vòng mà xe chỉ nhanh bằng bạn. Vậy mỗi vòng của An đi xa hay ngắn?', 'More turns, yet no faster. So does each of An’s turns go far or not?')],
              [q('Hai bạn ấn như nhau vì xe nhanh như nhau', 'Both push the same, as the bikes go equally fast'), q('Hai xe cần lực đẩy như nhau. Nhưng hai bạn có dùng cùng một số không?', 'Both bikes need the same drive. But are they in the same gear?')],
              [q('Xe của Bình chắc ít bị cản hơn xe của An', 'Binh’s bike must meet less drag than An’s'), q('Xe giống nhau, đi cùng tốc độ trên cùng con đường. Lực cản có khác nhau nhiều không?', 'Same bikes, same speed, same road. Would the drag differ much?')],
              [q('Bình phải ấn mỗi vòng mạnh hơn An', 'Binh must push harder on each turn than An'), q('Ít vòng hơn thì mỗi vòng phải gánh nhiều hơn.', 'With fewer turns, each one has to do more.'), true]
            ], q('Bình để số nặng, một vòng đi xa gấp đôi An, nên phải ấn mạnh khoảng gấp đôi. Nhìn nhịp chân của một người so với tốc độ xe, con đoán được họ đang để số nào.', 'Binh is in a harder gear: one turn goes twice as far as An’s, so the push is about twice as strong. By comparing someone’s pedalling with their speed you can guess their gear.'),
            { svg: figA1, alt: q('An và Bình đi hai xe giống nhau trên đường bằng. Dưới An ghi 80, dưới Bình ghi 40.', 'An and Binh on identical bikes on a flat road. Below An it says 80, below Binh 40.') }),
          mc('p8ge-a2', 'real-world',
            q('Minh mua một xe để đi cả đường bằng lẫn qua đèo. Muốn lên đèo, cần có số mà mỗi vòng đạp bánh quay không quá 1 vòng. Muốn đi đường bằng, cần có số quay ít nhất 2,5 vòng. Xe nào hợp?', 'Minh wants one bike for both flat roads and a mountain pass. For the pass it needs a gear with at most 1 wheel turn per pedal turn. For the flat it needs one with at least 2.5 turns. Which bike fits?'), [
              [q('Đĩa 44 răng, líp từ 14 tới 28 răng', 'Chainring 44, sprockets from 14 to 28'), q('Đường bằng thì ổn. Con thử số nhẹ nhất, lấy 44 chia 28 xem.', 'Fine on the flat. Now try the easiest gear: divide 44 by 28.')],
              [q('Đĩa 32 răng, líp từ 11 tới 34 răng', 'Chainring 32, sprockets from 11 to 34'), q('Số nhẹ nhất được khoảng 0,94 vòng, số nặng nhất khoảng 2,9 vòng.', 'The easiest gear gives about 0.94 turns, the hardest about 2.9.'), true],
              [q('Đĩa 28 răng, líp từ 16 tới 32 răng', 'Chainring 28, sprockets from 16 to 32'), q('Lên đèo thì nhẹ. Con thử số nặng nhất, lấy 28 chia 16 xem.', 'Easy enough on the pass. Now try the hardest gear: divide 28 by 16.')],
              [q('Đĩa 48 răng, líp từ 12 tới 32 răng', 'Chainring 48, sprockets from 12 to 32'), q('Đi rất nhanh trên đường bằng. Còn 48 chia 32 thì được mấy vòng?', 'Very fast on the flat. But what does 48 divided by 32 give?')]
            ], q('Mỗi xe chỉ cần thử hai số ở hai đầu, là líp to nhất và líp nhỏ nhất. Mua xe đừng đếm xem có bao nhiêu số, hãy xem số nhẹ nhất và số nặng nhất có hợp đường mình đi không.', 'For each bike you need to test only the two ends: the largest and the smallest sprocket. When buying, do not count the gears. See whether the easiest and the hardest suit your roads.'),
            { svg: figA2, alt: q('Một đoạn đường bằng rồi tới một con đèo dốc.', 'A stretch of flat road, then a steep pass.') }),
          {
            id: 'p8ge-a3', type: 'open', kind: 'explain',
            prompt: q('Khánh mặc quần ống rộng, đạp xe ra chợ. Đường có đoạn 1 bằng, đoạn 2 lên cầu dốc, đoạn 3 xuống dốc rồi vào chợ đông. Con giúp Khánh lên kế hoạch: kiểm gì trước khi đi, gạt số lúc nào, vì sao?', 'Khanh, in wide trousers, is cycling to the market. Part 1 is flat, part 2 climbs a steep bridge, part 3 runs down into the crowded market. Help Khanh plan: what to check before leaving, when to shift and why?'),
            figure: { svg: figA3, alt: q('Đường đi gồm đoạn 1 bằng, đoạn 2 lên cầu, đoạn 3 xuống cầu tới một ngôi chợ.', 'The way: part 1 flat, part 2 up a bridge, part 3 down the bridge to a market.') },
            points: [
              q('Kiểm ống quần, dây giày, phanh, mũ trước khi đi. Xuống cầu thì giữ xe chậm bằng phanh.', 'Check trouser legs, laces, brakes and helmet before leaving. Go down the bridge slowly, using the brakes.'),
              q('Cuối đoạn 1, lúc còn đường bằng, gạt dần sang số nhẹ, chân đạp nhẹ.', 'At the end of part 1, still on the flat, shift step by step to an easy gear, pedalling lightly.'),
              q('Nói được vì sao số nhẹ giúp lên cầu và phải trả giá gì.', 'Say why an easy gear helps on the bridge and what it costs.')
            ],
            model: q('Trước khi đi, Khánh nhét gọn ống quần, giấu dây giày, thử hai phanh, đội mũ. Gần hết đoạn 1, Khánh vừa đạp nhẹ vừa gạt từng nấc sang líp to. Líp to cho lực xích cánh tay đòn dài nên ấn nhẹ, bù lại phải đạp nhiều vòng. Qua đỉnh cầu, Khánh bóp phanh từ từ để xuống chậm.', 'Before leaving, Khanh tucks in the trouser legs and laces, tests both brakes and puts on a helmet. Near the end of part 1, Khanh pedals lightly and shifts step by step to a large sprocket. It gives the pull of the chain a long arm, so the push is light, but it takes more turns. After the top, Khanh brakes gently and rides down slowly.'),
            explain: q('Có thể có nhiều kế hoạch tốt. Khánh đổi cả đĩa cũng được, miễn là gạt trước khi vào dốc và tránh để xích chéo. Ống quần rộng mắc vào xích có thể làm ngã, nên phải lo trước tiên.', 'There can be several good plans. Khanh may change the chainring too, as long as the shift comes before the climb and the chain is not slanted. A wide trouser leg caught in the chain can cause a fall, so deal with that first.')
          }
        ],
        mission: q('Để xe đứng yên, nhờ người lớn chụp ảnh đĩa và líp đang dùng. Con đếm răng trên ảnh, đừng chạm vào xích. Lấy răng đĩa chia răng líp rồi đoán xem một vòng đạp xe đi được mấy mét.', 'With the bike standing still, ask an adult to photograph the chainring and the sprocket in use. Count the teeth on the photo and do not touch the chain. Divide front by rear, then guess how many metres one pedal turn moves the bike.')
      },
      review: {
        cards: [
          { id: 'p8ge-r1', front: q('Vì sao líp to làm bánh sau quay khoẻ hơn?', 'Why does a large sprocket turn the rear wheel more strongly?'), back: q('Xích kéo ở mép líp. Líp to thì mép xa trục hơn, cánh tay đòn dài hơn, nên cùng lực kéo mà quay mạnh hơn.', 'The chain pulls at its edge. On a large sprocket the edge is farther from the axle, so the arm is longer and the same pull turns it more strongly.') },
          { id: 'p8ge-r2', front: q('Một vòng đạp làm bánh sau quay mấy vòng?', 'How many times does the rear wheel turn for one pedal turn?'), back: q('Lấy số răng đĩa chia cho số răng líp.', 'Divide the teeth of the chainring by the teeth of the sprocket.') },
          { id: 'p8ge-r3', front: q('Muốn số nhẹ nhất thì chọn đĩa nào, líp nào?', 'Which chainring and sprocket make the easiest gear?'), back: q('Đĩa nhỏ nhất với líp to nhất. Ấn nhẹ, nhưng phải đạp nhiều vòng hơn.', 'The smallest chainring with the largest sprocket. The push is light, but you need more turns.') },
          { id: 'p8ge-r4', front: q('Gạt số lúc nào và gạt thế nào khi sắp lên dốc?', 'When and how do you shift for a hill?'), back: q('Gạt trước khi vào dốc, từng nấc một, chân vẫn đạp tới nhưng nhẹ.', 'Before the hill, one step at a time, still pedalling forward but lightly.') },
          { id: 'p8ge-r5', front: q('Xích đang chạy hoặc bị tuột thì phải nhớ gì?', 'What must you remember about a moving or fallen chain?'), back: q('Không đưa tay lại gần khi còn thứ gì đang quay. Dừng hẳn, vào lề rồi nhờ người lớn.', 'Keep your hands away while anything is still turning. Stop, move to the side and ask an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
