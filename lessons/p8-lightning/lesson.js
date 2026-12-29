/* KHTN 8, nhiễm điện: mở rộng phần hiện tượng sét, giữ an toàn khi có dông, tia lửa tĩnh điện.
 * Scope, terms and order checked against the grade-8 topic; no text, exercise or number set copied. All pictures are our own SVG.
 * Sources, read 2026-12-26:
 * - Vietnam, Cục Quản lý đê điều và Phòng, chống thiên tai, “Quy tắc chống sét bảo vệ con người” (house, no tree, nothing metal, do not lie down, closed
 *   metal car, unplug BEFORE the storm, 30 minutes after the last thunder, start first aid at once):
 *   http://phongchongthientai.mard.gov.vn/Pages/quy-tac-chong-set-bao-ve-con-nguoi.aspx
 * - US National Weather Service (NOAA), Lightning Safety: https://www.weather.gov/safety/lightning-myths (crouching does not help, lying flat is worse, metal
 *   and phones do not attract lightning, tall buildings are struck again and again), /lightning-struck (direct strike, side flash, ground current,
 *   conduction), /lightning-indoors (no plumbing, no plugged-in equipment, no unplugging during the storm, mobile phones are safe), /lightning-outdoors
 *   (open shelters are not safe, 30 minutes), /lightning-cars (metal shell, not the rubber tyres), /lightning-rods (intercepts, conductor, grounding)
 * - NWS, how it starts: /lightning-science-electrification (ice crystals +, graupel −, ground below becomes +), /lightning-science-initiation-stepped-leader
 *   (air insulates until it breaks down), /lightning-science-thunder (air 5 times hotter than the Sun's surface)
 * - NOAA National Severe Storms Laboratory, lightning types: https://www.nssl.noaa.gov/education/svrwx101/lightning/types/
 * - CDC, Lightning safety: https://www.cdc.gov/lightning/safety/index.html (motorcycles and open shelters do not protect; mobile phones are safe)
 * - Person struck carries no charge, call 115, chest compressions if not breathing, hospital even after waking: Assoc. Prof. Hoàng Bùi Hải, Hanoi Medical University
 *   Hospital, in Sức khỏe & Đời sống (Ministry of Health), https://suckhoedoisong.vn/ …-169260708143347121.htm ; same in NWS lightning-myths
 * - Rescue device must touch water or ground before anyone touches it: US Navy training manual 14218, https://navyaviation.tpub.com/14218/css/Survivors-Sling-117.htm
 * - Tank trucks: bond before closures are opened, keep it until they are closed: California Code of Regulations, title 8, section 6775,
 *   https://www.dir.ca.gov/title8/6775.html
 * Where advice differs: Vietnamese pages add “crouch with feet together” when no shelter exists, NWS says crouching does not help. The lesson never calls
 * crouching safe, says not to lie down, and sends the child on to a real shelter. Portions of charge in the game and in p2 are invented (“giả sử”). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, D = KL.widgets['p8-lightning/storm-lab'].model.draw;
  var line = D.line, rect = D.rect, dot = D.dot, lab = D.lab, puff = D.puff, cloud = D.cloud, sign = D.sign, signs = D.signs, bolt = D.bolt, person = D.person, tree = D.tree, ground = D.ground, house = D.house, arrow = S.arrow, card = S.card;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#0f766e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function item(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function flow(d) { return line(d, '#dc2626', 5, ' stroke-dasharray="9 7"'); }

  /* ---------- hook ---------- */
  function tower(x, y, w, h) { var s = rect(x, y - h, w, h, '#cbd5e1', INK, 2), i, j; for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) s += '<rect x="' + (x + 12 + 24 * j) + '" y="' + (y - h + 14 + 32 * i) + '" width="14" height="18" fill="#fef08a"/>'; return s; }
  var figHook = card('<rect x="0" y="0" width="400" height="236" rx="16" fill="#cbd5e1"/>' + cloud(70, 44, 62, '#64748b') + rect(20, 156, 70, 60, '#94a3b8', INK, 2) + rect(286, 140, 84, 76, '#94a3b8', INK, 2) + tower(110, 216, 86, 140) + line('M153,76 V26', INK, 6) + arrow(216, 44, 164, 44, RED, 4) + lab(308, 50, 'Cây kim loại', 'Metal rod', RED) + line('M0,216 H400', INK, 4), 236);

  /* ---------- how the cloud gets its charge ---------- */
  function crystal(x, y, r) { return line('M' + (x - r) + ',' + y + ' H' + (x + r) + ' M' + (x - r / 2) + ',' + (y - r * 0.87) + ' L' + (x + r / 2) + ',' + (y + r * 0.87) + ' M' + (x + r / 2) + ',' + (y - r * 0.87) + ' L' + (x - r / 2) + ',' + (y + r * 0.87), '#0284c7', 4); }
  function graupel(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="30" ry="27" fill="#ffffff" stroke="' + GREY + '" stroke-width="3"/>'; }
  var figCollide = card(crystal(96, 78, 20) + sign(134, 64, true) + arrow(96, 48, 96, 16, RED, 4) + graupel(292, 74) + sign(292, 74, false) + arrow(292, 108, 292, 146, BLUE, 4) + arrow(166, 84, 252, 84, GREY, 3) + arrow(252, 84, 166, 84, GREY, 3) +
    lab(96, 176, 'Tinh thể băng', 'Ice crystal', RED) + lab(292, 176, 'Mưa đá mềm', 'Soft hail', BLUE), 212);
  function tall(x) { return puff(x, 46, 92, 30, '#cbd5e1') + puff(x, 92, 64, 52, '#cbd5e1') + puff(x, 146, 100, 36, '#94a3b8'); }
  var figCloud = card(tall(124) + signs([70, 106, 142, 178], 42, true) + signs([60, 92, 124, 156, 188], 152, false) + lab(306, 44, 'Đỉnh mây: +', 'Top: +', RED) + lab(306, 148, 'Đáy mây: −', 'Bottom: −', BLUE), 196);
  function air(y) { var s = ''; for (var i = 0; i < 6; i++) s += '<rect x="' + (50 + 50 * i) + '" y="' + y + '" width="50" height="26" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; return s; }
  var figHold = card(cloud(200, 50, 150) + signs([110, 140, 170, 200, 230, 260, 290], 62, false) + air(100) + lab(200, 156, 'Không khí cản lại', 'The air holds it back', INK) + ground(192, 20), 212);

  /* ---------- from cloud to ground ---------- */
  var figGround = card(cloud(200, 46, 150) + signs([110, 140, 170, 200, 230, 260, 290], 60, false) + arrow(200, 88, 200, 150, GREY, 3) + arrow(200, 150, 200, 88, GREY, 3) + lab(292, 116, 'Hút nhau', 'Attract', INK) + ground(168, 44) + signs([125, 155, 185, 215, 245, 275], 184, true), 212);
  var figStrike = card(cloud(200, 46, 150) + signs([110, 140, 260, 290], 60, false) + bolt(200, 60, 200, 176, 6, 7) + lab(306, 126, 'Phóng điện', 'Discharge', RED) + ground(176, 36), 212);
  function arcs(x, y, side) { return [30, 48, 66].map(function (r) { return line('M' + (x + side * r) + ',' + (y - r * 0.8) + ' Q' + (x + side * r * 1.5) + ',' + y + ' ' + (x + side * r) + ',' + (y + r * 0.8), RED, 3.5); }).join(''); }
  var figThunder = card(bolt(200, 14, 200, 142, 6, 8) + arcs(200, 78, 1) + arcs(200, 78, -1) + arrow(306, 78, 356, 78, RED, 4) + arrow(94, 78, 44, 78, RED, 4) + lab(200, 176, 'Không khí nở bung ra', 'The air bursts outward', RED), 212);
  var figFinger = card(line('M24,92 H132', '#fdba74', 34) + line('M24,92 H20', '#fdba74', 34) + bolt(152, 92, 214, 92, 5, 4) + rect(268, 38, 74, 108, '#e2e8f0', GREY, 6) + dot(246, 92, 28, '#cbd5e1', GREY) + lab(82, 146, 'Ngón tay', 'Finger', INK) + lab(284, 176, 'Tay nắm cửa', 'Door handle', INK), 212);

  /* ---------- how lightning hurts ---------- */
  var figSide = card(ground(176, 36) + cloud(110, 34, 90) + tree(110, 176, 124) + bolt(110, 50, 110, 74, 3) + person(172, 176) + flow('M114,86 V124 L166,132') + line('M308,176 V60', GREY, 7) + bolt(308, 14, 308, 58, 3) + flow('M308,72 V130 L342,136') + person(350, 176), 212);
  var figSoil = card(cloud(70, 34, 70) + bolt(70, 50, 70, 150, 6) + ground(150, 62) + D.cow(180, 150) + person(318, 150) + flow('M74,166 H356') + line('M128,158 q8,12 0,24 M232,158 q8,12 0,24 M344,158 q8,12 0,24', '#dc2626', 3), 212);
  var figWire = card(ground(176, 36) + house(150, 176, 220, 110) + line('M40,176 V60 M22,72 H58', INK, 7) + line('M40,74 Q100,110 150,92 V140', GREY, 4) + bolt(40, 12, 40, 56, 3) + rect(140, 134, 22, 28, '#ffffff', INK, 4) + line('M162,148 H214', INK, 4) + rect(214, 134, 40, 26, '#bfdbfe', INK, 3) + line('M204,160 H266 M212,160 V176 M258,160 V176', '#92400e', 4) + person(300, 176, BLUE, '256,146') + flow('M46,78 Q100,114 150,96 V148 H256 L298,140'), 212);
  var figShell = card(ground(176, 36) + cloud(200, 26, 80) + house(110, 176, 180, 92) + person(200, 176) + bolt(200, 34, 124, 72, 4) + flow('M112,88 V198 M288,88 V198 M112,88 H288'), 212);

  /* ---------- real shelter ---------- */
  function wheel(x, y) { return dot(x, y, 15, '#1f2937') + dot(x, y, 5, '#cbd5e1'); }
  function car(x, y, s) {
    return '<path d="M' + (x - 82) + ',' + (y - 16) + ' V' + (y - 44) + ' L' + (x - 50) + ',' + (y - 50) + ' L' + (x - 30) + ',' + (y - 84) + ' H' + (x + 34) + ' L' + (x + 56) + ',' + (y - 50) + ' L' + (x + 82) + ',' + (y - 42) + ' V' + (y - 16) + ' Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' +
      '<polygon points="' + (x - 38) + ',' + (y - 50) + ' ' + (x - 23) + ',' + (y - 77) + ' ' + (x - 2) + ',' + (y - 77) + ' ' + (x - 2) + ',' + (y - 50) + '" fill="#f8fafc" stroke="' + INK + '" stroke-width="2"/><polygon points="' + (x + 6) + ',' + (y - 50) + ' ' + (x + 6) + ',' + (y - 77) + ' ' + (x + 29) + ',' + (y - 77) + ' ' + (x + 45) + ',' + (y - 50) + '" fill="#f8fafc" stroke="' + INK + '" stroke-width="2"/>' + wheel(x - 48, y - 15) + wheel(x + 50, y - 15) + (s || '');
  }
  var figCar = card(ground(176, 36) + cloud(200, 26, 90) + car(200, 176) + bolt(200, 44, 200, 90, 3) + flow('M196,92 H170 L150,126 L118,132 V160 M204,92 H234 L256,126 L282,134 V160'), 212);
  var figRod = card(ground(176, 36) + cloud(180, 24, 80) + house(110, 176, 140, 78) + line('M180,54 V34', INK, 5) + line('M180,54 L96,98 V198 M76,198 H116', GREEN, 6) + bolt(222, 30, 182, 34, 3, 5) + lab(322, 92, 'Dây dẫn', 'Cable', GREEN) + arrow(278, 118, 106, 146, GREEN, 3), 212);
  function cross(x, y) { return line('M' + (x - 13) + ',' + (y - 13) + ' l26,26 M' + (x + 13) + ',' + (y - 13) + ' l-26,26', RED, 6); }
  var figRoom = card(rect(20, 20, 360, 170, '#fff7ed', INK, 4) + rect(36, 44, 66, 76, '#bae6fd', INK, 3) + line('M69,44 V120 M36,82 H102', INK, 2.5) + cross(69, 82) + line('M330,60 H304 V74', GREY, 8) + rect(278, 100, 74, 24, '#ffffff', GREY, 8) + cross(312, 82) + rect(286, 148, 30, 26, '#ffffff', INK, 4) + dot(296, 161, 2, INK) + dot(306, 161, 2, INK) + cross(301, 161) + line('M150,190 V160 H232 V190 M150,160 V126', '#92400e', 6) + person(192, 188), 212);

  /* ---------- summary ---------- */
  function box(y, vi, en, fill, stroke) { return '<rect x="12" y="' + y + '" width="376" height="58" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' + lab(200, y + 24, vi, en); }
  function link(y, vi, en, color) { return arrow(70, y, 70, y + 40, color, 4) + lab(228, y + 18, vi, en, color); }
  var figSummary = card(box(12, 'Băng va nhau trong mây', 'Ice collides in a storm cloud', '#dbeafe', BLUE) + link(74, 'làm tách ra', 'separates', BLUE) +
    box(120, 'Đáy mây âm, mặt đất dương', 'Cloud base −, ground +', '#dbeafe', BLUE) + link(182, 'khi không khí hết cản', 'once the air gives way', RED) +
    box(228, 'Sét, tia phóng điện lớn', 'Lightning, a huge discharge', '#fee2e2', RED) + link(290, 'làm không khí nổ ra', 'heats the air and makes', RED) +
    box(336, 'Tiếng sấm', 'Thunder', '#ffedd5', '#c2410c') + link(398, 'nghe thấy là phải', 'once heard, you must', GREEN) +
    box(444, 'Vào nhà hoặc ô tô đóng kín', 'Go into a house or closed car', '#dcfce7', GREEN), 514);

  /* ---------- question pictures ---------- */
  var figField = card(cloud(200, 46, 150) + signs([110, 140, 170, 200, 230, 260, 290], 60, false) + ground(160, 52) + lab(200, 134, '?', '?'), 212);
  function motorbike(x, y) { return wheel(x - 30, y - 15) + wheel(x + 30, y - 15) + line('M' + (x - 30) + ',' + (y - 15) + ' L' + (x - 12) + ',' + (y - 38) + ' H' + (x + 12) + ' L' + (x + 24) + ',' + (y - 54) + ' L' + (x + 30) + ',' + (y - 15) + ' M' + (x + 16) + ',' + (y - 58) + ' h14', RED, 5) + '<polygon points="' + (x - 24) + ',' + (y - 40) + ' ' + (x - 6) + ',' + (y - 76) + ' ' + (x + 8) + ',' + (y - 76) + ' ' + (x + 18) + ',' + (y - 40) + '" fill="#a7f3d0" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x, y - 86, 10, '#fde68a'); }
  function hut(x, y) { return line('M' + (x - 40) + ',' + y + ' v-66 M' + (x + 40) + ',' + y + ' v-66', '#92400e', 6) + '<polygon points="' + (x - 58) + ',' + (y - 64) + ' ' + x + ',' + (y - 104) + ' ' + (x + 58) + ',' + (y - 64) + '" fill="#fcd34d" stroke="#92400e" stroke-width="3"/>'; }
  var figShelter = card('<rect x="0" y="0" width="400" height="212" rx="16" fill="#e2e8f0"/>' + cloud(200, 36, 110, '#64748b') + ground(176, 36) + hut(72, 176) + '<g transform="translate(178 176) scale(0.85)">' + motorbike(0, 0) + '</g>' + car(306, 176), 212);
  function pair(y, n, a, b) { return lab(24, y + 8, n, n, GREY) + puff(122, y, 66, 26, '#cbd5e1') + puff(312, y, 66, 26, '#cbd5e1') + signs([84, 114, 144], y, a) + signs([288, 318, 348], y, b) + line('M192,' + y + ' H242', GREY, 3, ' stroke-dasharray="6 6"'); }
  var figPairs = card(pair(40, '1', false, true) + pair(108, '2', false, false) + pair(176, '3', true, true), 216);
  var figBadRod = card(ground(176, 36) + house(150, 176, 170, 78) + line('M235,54 V28', INK, 5) + line('M235,54 L138,98 V112', GREEN, 6) + rect(116, 112, 40, 14, '#cbd5e1', INK, 3) + lab(72, 74, 'Máng nước', 'Gutter', INK), 212);
  var figTruck = card(ground(166, 46) + rect(34, 72, 220, 70, '#e2e8f0', INK, 32) + rect(126, 58, 34, 14, '#94a3b8', INK, 3) + rect(262, 88, 62, 58, '#93c5fd', INK, 6) + rect(288, 96, 28, 22, '#f8fafc', INK, 3) + line('M40,148 H324', INK, 6) + wheel(80, 152) + wheel(206, 152) + wheel(294, 152) + line('M364,166 V120', GREEN, 6) + lab(314, 40, 'Cọc nối đất', 'Earth post', GREEN) + arrow(364, 72, 364, 112, GREEN, 3), 212);
  var figCopter = card('<rect x="0" y="0" width="400" height="236" rx="16" fill="#e0f2fe"/><rect x="0" y="196" width="400" height="40" fill="#60a5fa"/>' + line('M96,22 H290 M194,22 V38', INK, 5) + '<ellipse cx="194" cy="58" rx="50" ry="22" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>' + line('M242,54 H320 M320,40 V68', '#c2410c', 8) + line('M194,82 V128', INK, 3) + line('M174,128 H214 V152 H174 Z M174,140 H214', INK, 4) + dot(120, 184, 11, '#fde68a') + line('M108,196 L96,172 M132,196 L144,172', BLUE, 5), 236);

  function mc(id, kind, prompt, options, explain, figure) {   // the right option has a third item
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var x = { text: o[0], feedback: o[1] }; if (o[2]) x.correct = true; return x; }) };
    if (figure) out.figure = figure;
    return out;
  }
  var altCloud = q('Đám mây cao. Phần đỉnh có 4 dấu cộng, phần đáy có 5 dấu trừ.', 'A tall cloud. There are 4 plus signs at the top and 5 minus signs at the bottom.');
  var altStrike = q('Tia sét vàng ngoằn ngoèo nối đáy mây mang điện âm với mặt đất.', 'A yellow zigzag bolt joins the negative cloud base to the ground.');
  var altThunder = q('Hai bên tia sét có các vòng cung và mũi tên hướng ra xa.', 'On both sides of a bolt, arcs and arrows point outward.');
  var altShell = q('Sét đánh vào ngôi nhà. Đường màu đỏ đi trong tường hai bên xuống đất, người ở giữa phòng.', 'Lightning hits a house. The red path runs inside both walls to the ground; a person stands in the middle of the room.');
  var altRod = q('Kim kim loại trên nóc nhà nối với dây dẫn đi bên ngoài tường, cắm sâu xuống đất.', 'A metal rod on the roof is joined to a cable that runs outside the wall and deep into the ground.');

  KL.registerLesson({
    id: 'p8-lightning', version: 1, minutes: 28,
    summary: q('Điện trong mây dông ở đâu ra, vì sao thành sét, và con làm gì để an toàn khi nghe sấm?', 'Where does the charge in a storm cloud come from, why does it become lightning, and what keeps you safe when you hear thunder?'),
    terms: [q('phóng điện', 'discharge'), q('mây dông', 'storm cloud'), q('mưa đá mềm', 'soft hail (graupel)'), q('cột thu lôi (kim thu sét)', 'lightning rod'), q('nối đất', 'earthing (grounding)'), q('tĩnh điện', 'static electricity')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vì Sao Nhỉ?', verified: '2026-12-26', title: q('Vì sao sét đánh lại có sấm', 'Why lightning comes with thunder'), url: 'https://www.youtube.com/watch?v=_DvF4QuaATQ' },
      { kind: 'video', lang: 'vi', source: 'KÊNH VTC14', verified: '2026-12-26', title: q('Tránh sét khi đang ở trong nhà', 'Staying safe from lightning indoors'), url: 'https://www.youtube.com/watch?v=v7Ozi5W9mOM' },
      { kind: 'video', lang: 'en', source: 'Met Office - Learn About Weather', verified: '2026-12-26', title: q('Sét hình thành thế nào (tiếng Anh)', 'How does lightning form?'), url: 'https://www.youtube.com/watch?v=lQGFvKAujb8' }
    ],
    steps: {
      hook: {
        scenario: q('Một toà nhà chọc trời ở Mỹ bị sét đánh trung bình hơn 20 lần mỗi năm. Vậy mà trên nóc các nhà cao, người ta vẫn dựng thêm một cây kim loại.',
          'One skyscraper in the USA is hit by lightning more than 20 times a year on average. Yet on top of tall buildings people still put up a metal rod.'),
        figure: { svg: figHook, alt: q('Thành phố dưới mây đen. Toà nhà cao nhất có một cây kim loại nhọn trên nóc.', 'A city under a dark cloud. The tallest building has a pointed metal rod on its roof.') },
        prompt: q('Cây kim loại ấy để làm gì?', 'What is that metal rod for?'),
        options: [{ text: q('Để đẩy sét ra xa toà nhà', 'To push lightning away from the building') }, { text: q('Để sét đánh vào chính cây ấy', 'To let lightning hit the rod itself') }, { text: q('Để hút hết điện của đám mây', 'To drain all the charge from the cloud') }],
        answer: 1,
        reveal: q('Không ai cản được sét. Cây kim loại đứng cao nhất để đón sét, rồi một sợi dây to đưa dòng điện xuống đất theo lối riêng. Sét vẫn đánh, nhưng toà nhà khó bị cháy.',
          'Nobody can stop lightning. The rod stands highest to catch it, and a thick cable takes the current to the ground by its own route. Lightning still strikes, but the building is unlikely to burn.')
      },
      explore: {
        intro: q('Có hai trò. **Tia lửa**: con đếm ô không khí, so với số phần điện trên quả cầu, rồi đoán hàng nào có tia lửa. **Lối đi của sét**: con nhìn cảnh rồi đoán điện tới người bằng lối nào. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Spark**: count the squares of air, compare them with the charge on the ball, and guess which row sparks. **The way in**: look at the scene and guess how the current reaches the person. Only the first guess of each one counts.'),
        widget: 'p8-lightning/storm-lab',
        tasks: [
          { id: 'p8li-t1', auto: true, text: q('Trò Tia lửa: đoán đúng ngay lần đầu 4 bảng.', 'Spark: guess 4 boards right the first time.') },
          { id: 'p8li-t2', auto: true, text: q('Trò Lối đi của sét: đoán đúng ngay lần đầu 4 cảnh.', 'The way in: guess 4 scenes right the first time.') },
          { id: 'p8li-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao quả cầu nhiều điện nhất có khi vẫn không phóng tia lửa?', 'Answer for yourself, then tick: why does the ball with the most charge sometimes give no spark?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Điện trong mây ở đâu ra?', 'Where does the charge in a cloud come from?'), items: [
          item(figCollide, q('Tinh thể băng nhỏ mang dấu cộng bay lên. Hạt mưa đá mềm to hơn mang dấu trừ rơi xuống.', 'A small ice crystal with a plus sign rises. A larger soft hail grain with a minus sign falls.'),
            q('Trên cao rất lạnh, tinh thể băng va vào hạt mưa đá mềm. Băng thành điện dương, hạt mưa đá mềm thành điện âm.', 'High up it is freezing. Ice crystals bump into soft hail. The crystals become positive, the soft hail negative.')),
          item(figCloud, altCloud, q('Gió đưa tinh thể băng nhẹ lên đỉnh mây. Hạt nặng mang điện âm ở lại phần dưới.', 'Rising air carries the light crystals to the top. The heavy negative grains stay in the lower part.')),
          item(figHold, q('Giữa đáy mây mang điện âm và mặt đất có một lớp không khí ngăn lại.', 'A layer of air stands between the negative cloud base and the ground.'), q('Không khí thường cách điện. Điện tích bị giữ lại trong mây và dồn mỗi lúc một nhiều.', 'Air normally insulates. The charge is held in the cloud and keeps building up.'))
        ] },
        { type: 'callout', kind: 'tip', text: q('Sách học của con có thể ghi giọt nước cọ xát nhau. Tài liệu khí tượng mới ghi chủ yếu là băng và mưa đá mềm va nhau.', 'Your school book may say water drops rub together. Newer weather sources say it is mainly ice and soft hail colliding.') },
        { type: 'check', question: mc('p8li-c1', 'explain', q('Đáy mây mang nhiều điện âm bay qua cánh đồng. Điện tích âm trong lớp đất mặt di chuyển được. Lớp đất ngay dưới mây sẽ thế nào?', 'A very negative cloud base drifts over a field. Negative charge in the top soil can move. What happens to the soil right below the cloud?'), [
          [q('Dư điện tích âm', 'It has extra negative charge'), q('Hai điện tích âm gặp nhau thì hút hay đẩy?', 'Do two negative charges attract or repel?')],
          [q('Dư điện tích dương', 'It has extra positive charge'), q('Điện âm trong đất bị đẩy đi chỗ khác.', 'The negative charge in the soil is pushed elsewhere.'), 1],
          [q('Không dư điện tích nào', 'It has no extra charge'), q('Đúng nếu điện tích trong đất đứng yên. Đề cho biết gì về chúng?', 'That would be so if charge in the soil stayed still. What does the question say about it?')]
        ], q('Cùng dấu thì đẩy nhau, nên điện âm trong đất bị đáy mây đẩy ra xa. Chỗ đất dưới mây còn lại nhiều điện dương hơn.', 'Like charges repel, so the cloud base pushes negative charge in the soil away. The soil below the cloud is left with more positive charge.'),
          { svg: figField, alt: q('Đám mây có 7 dấu trừ ở đáy bay trên cánh đồng. Khoảng giữa có dấu hỏi.', 'A cloud with 7 minus signs at its base above a field. There is a question mark in between.') }) },
        { type: 'chain', title: q('Từ mây xuống đất', 'From cloud to ground'), items: [
          item(figGround, q('Đáy mây có 7 dấu trừ, mặt đất bên dưới có 6 dấu cộng, hai bên hút nhau.', 'The cloud base has 7 minus signs, the ground below 6 plus signs; the two sides attract.'), q('Đáy mây âm, mặt đất bên dưới dương. Hai bên hút nhau mỗi lúc một mạnh.', 'The cloud base is negative and the ground below positive. The two sides attract more and more strongly.')),
          item(figStrike, altStrike, q('Tới lúc không khí không cản nổi nữa, một đường dẫn mở ra và điện tích lao qua. Đó là sét.', 'At some point the air can hold no longer. A path opens and charge rushes through. That is lightning.')),
          item(figThunder, altThunder, q('Không khí quanh tia sét nóng gấp khoảng 5 lần bề mặt Mặt Trời. Nó nở bung ra, thành tiếng sấm.', 'Air around the bolt gets about 5 times hotter than the surface of the Sun. It bursts outward, making thunder.')),
          item(figFinger, q('Một tia lửa nhỏ nhảy giữa ngón tay và tay nắm cửa kim loại.', 'A tiny spark jumps between a finger and a metal door handle.'), q('Tia lửa “tách” ở tay nắm cửa cũng là phóng điện, chỉ nhỏ hơn rất nhiều. Phóng xong, hai bên bớt chênh lệch.', 'The “snap” at a door handle is a discharge too, only far smaller. Afterwards the two sides differ less.'))
        ] },
        { type: 'chain', title: q('Sét làm hại người bằng lối nào?', 'How does lightning hurt people?'), items: [
          item(figSide, q('Sét đánh vào cây và vào cột. Đường đỏ nhảy ngang từ thân cây, thân cột sang người đứng sát bên.', 'Lightning hits a tree and a pole. A red path jumps sideways to the people standing close to them.'), q('Sét hay đánh vật cao đứng một mình. Ai đứng sát bên cũng bị điện nhảy sang.', 'Lightning often hits tall, lone things. The current can leap to anyone close by.')),
          item(figSoil, q('Sét đánh xuống đất. Đường đỏ lan trong đất tới chân con bò và chân người ở xa.', 'Lightning hits the ground. A red path spreads through the soil to a cow and to a person farther away.'), q('Tới đất, điện lan ra xung quanh. Lối này làm nhiều người bị thương nhất.', 'At the ground the current spreads out. This way injures the most people.')),
          item(figWire, q('Sét đánh vào cột điện. Đường đỏ theo dây vào nhà, qua máy tính đang cắm điện tới tay người.', 'Lightning hits a power pole. A red path follows the wire into a house, through a plugged-in computer to a hand.'), q('Dây điện, ống nước, hàng rào kim loại dẫn điện đi rất xa, vào cả trong nhà.', 'Wires, metal pipes and fences carry the current a long way, even indoors.')),
          item(figShell, altShell, q('Vậy chỗ trú tốt phải bao kín quanh người và có lối dẫn điện vòng bên ngoài xuống đất.', 'So a good shelter closes all around you and leads the current past you to the ground.'))
        ] },
        { type: 'check', question: mc('p8li-c2', 'real-world', q('Ngoài đồng bỗng có sấm, gần đó không có nhà. Lán lá ở ngay cạnh, ô tô cách một phút chạy bộ. Con theo người lớn tới chỗ nào?', 'Thunder starts while you are in the fields, with no house nearby. A leaf hut is right beside you, a car one minute\'s run away. Where do you go with the adults?'), [
          [q('Ngồi trong lán lá cho gần', 'Sit in the leaf hut, it is close'), q('Lán che được mưa. Nếu sét đánh vào mái, điện xuống đất bằng lối nào?', 'The hut keeps off rain. If lightning hits its roof, which way does the current go down?')],
          [q('Trùm áo mưa ngồi trên xe máy', 'Sit on the motorbike in a raincoat'), q('Xe máy có kim loại, nhưng kim loại ấy có bao quanh người không?', 'A motorbike has metal, but does that metal surround you?')],
          [q('Ngồi trong ô tô, đóng kín cửa', 'Sit in the car, windows closed'), q('Vỏ kim loại bao quanh người, đưa điện vòng bên ngoài.', 'The metal shell surrounds you and leads the current around the outside.'), 1]
        ], q('Lán hở và xe máy không đưa điện vòng qua người được. Trong ô tô mui kim loại, con đóng cửa kính và không chạm phần kim loại.', 'An open hut or a motorbike cannot lead the current around you. In a metal-roofed car, close the windows and do not touch metal parts.'),
          { svg: figShelter, alt: q('Dưới mây đen có ba chỗ: lán lá hở bốn phía, người trùm áo mưa trên xe máy, ô tô mui kín.', 'Under a dark cloud there are three places: an open leaf hut, a person in a raincoat on a motorbike, and a hard-top car.') }) },
        { type: 'callout', kind: 'myth', text: q('Ô tô an toàn nhờ lốp cao su? Không. Sét đã phóng qua cả cây số không khí thì lốp không cản nổi. Vỏ kim loại mới bảo vệ con.', 'Is a car safe because of its rubber tyres? No. A bolt that crossed a kilometre of air is not stopped by tyres. The metal shell protects you.') },
        { type: 'chain', title: q('Chỗ trú thật và người gác trên mái', 'Real shelter and the guard on the roof'), items: [
          item(figCar, q('Sét đánh vào nóc ô tô. Đường đỏ chạy theo vỏ xe ra hai bên rồi xuống đất.', 'Lightning hits a car roof. The red path follows the body on both sides, then goes to the ground.'), q('Nhà xây có tường kín và ô tô mui kim loại đóng kín cửa là hai chỗ trú tốt.', 'A solid house with walls and a metal-roofed car with closed windows are the two good shelters.')),
          item(figRoom, q('Trong phòng, dấu gạch đỏ ở cửa sổ, vòi nước và ổ điện. Người ở giữa phòng.', 'In a room, red crosses mark the window, the tap and the socket. The person is in the middle of the room.'), q('Trong nhà, tránh xa cửa sổ, vòi nước, đồ đang cắm điện. Rút phích trước cơn dông, đừng rút lúc đang có sét.', 'Indoors, keep away from windows, taps and plugged-in things. Unplug before the storm, not during it.')),
          item(figRod, altRod, q('Kim thu sét đón tia sét. Dây dẫn to đưa dòng điện đi ngoài tường, xuống tận trong đất.', 'A lightning rod catches the bolt. A thick cable leads the current outside the wall and deep into the earth.'))
        ] },
        { type: 'callout', kind: 'myth', text: q('Ngồi xổm hay nằm xuống là an toàn? Không. Nằm còn nguy hiểm hơn, vì điện lan trong đất. Tránh cây cao, đi tiếp tới chỗ trú thật.', 'Is it safe to crouch or lie down? No. Lying is even worse, as current spreads in the ground. Avoid tall trees and keep going to real shelter.') },
        { type: 'callout', kind: 'myth', text: q('Điện thoại di động hút sét? Không. Nhưng đừng dùng khi đang cắm sạc, đừng dùng máy có dây. Cần gọi 115 thì cứ gọi.', 'Do mobile phones attract lightning? No. But do not use one while it charges, nor a corded phone. If you need 115, do call.') },
        { type: 'callout', kind: 'warning', text: q('Nghe sấm là vào chỗ trú ngay, đợi đủ 30 phút sau tiếng sấm cuối cùng mới ra. Không bao giờ làm thí nghiệm với sét hay điện trong nhà.', 'When you hear thunder, take shelter at once and wait a full 30 minutes after the last thunder. Never experiment with lightning or mains electricity.') },
        { type: 'callout', kind: 'model', text: q('Số phần điện và ô không khí trong trò chơi là giả sử. Mây thật phức tạp hơn, và không ai đoán chắc được sét đánh chỗ nào.', 'The portions and squares in the game are invented. Real clouds are more complex, and nobody can be sure where lightning will strike.') }
      ] },
      summary: {
        figure: { svg: figSummary, alt: q('Băng va nhau trong mây dông làm tách điện, đáy mây âm, mặt đất dương. Khi không khí hết cản nổi thì có sét. Sét nung nóng không khí gây ra tiếng sấm. Nghe sấm là phải vào nhà hoặc ô tô đóng kín.',
          'Ice colliding in a storm cloud separates charge: cloud base negative, ground positive. Once the air gives way there is lightning. It heats the air and makes thunder. Once you hear thunder, go into a house or closed car.') },
        keyPoints: [
          item(figCloud, altCloud, q('Băng va nhau, mây dông tách thành hai phần trái dấu.', 'Colliding ice splits a storm cloud into opposite charges.')),
          item(figStrike, altStrike, q('Sét là tia phóng điện khi không khí hết cản nổi.', 'Lightning is a discharge once the air gives way.')),
          item(figThunder, altThunder, q('Sấm là không khí rất nóng nở bung ra.', 'Thunder is very hot air bursting outward.')),
          item(figShell, altShell, q('Chỗ trú tốt bao kín, dẫn điện vòng qua người.', 'Good shelter closes around you and leads current past you.')),
          item(figRod, altRod, q('Kim thu sét đón sét và đưa điện xuống đất.', 'A lightning rod catches lightning and leads it to earth.'))
        ],
        links: [
          { lesson: 'p8-charges', note: q('Con đã biết vật nhiễm điện hút, đẩy nhau thế nào. Mây dông cũng theo đúng quy tắc ấy, chỉ là lớn hơn rất nhiều.', 'You know how charged objects attract and repel. Storm clouds follow the same rule on a huge scale.') },
          { lesson: 'p7-sound', note: q('Âm thanh là dao động lan đi trong không khí. Không khí nở bung quanh tia sét tạo ra dao động rất mạnh, đó là tiếng sấm.', 'Sound is a vibration travelling through air. Air bursting outward around a bolt makes a very strong one, which is thunder.') }
        ]
      },
      practice: { questions: [
        mc('p8li-p1', 'connect', q('Ba cặp vùng mây trong hình mang điện nhiều như nhau, cách nhau như nhau. Nhớ lại bài nhiễm điện, con đoán sét dễ nhảy qua khoảng trống nào nhất?', 'The three pairs of cloud parts in the picture carry equal amounts of charge at equal distances. Think of the lesson on charging. Which gap is lightning most likely to cross?'), [
          [q('Khoảng trống số 1', 'Gap number 1'), q('Hai bên trái dấu nên hút nhau và chênh lệch nhiều nhất.', 'The two sides are opposite, so they attract and differ most.'), 1],
          [q('Khoảng trống số 2', 'Gap number 2'), q('Con xem dấu ở hai bên. Chúng kéo nhau lại hay đẩy nhau ra?', 'Look at the signs on both sides. Do they pull together or push apart?')],
          [q('Khoảng trống số 3', 'Gap number 3'), q('Nhiều điện chưa đủ. Hai bên ở đây khác nhau hay giống nhau?', 'Having much charge is not enough. Are these two sides different or alike?')]
        ], q('Phóng điện xảy ra giữa hai nơi chênh lệch điện tích. Vì thế nhiều tia sét chỉ nhảy bên trong đám mây hoặc sang mây khác, không chạm đất.', 'A discharge happens between places that differ in charge. That is why many bolts stay inside a cloud or cross to another one and never touch the ground.'),
          { svg: figPairs, alt: q('Hàng 1: vùng mây mang dấu trừ và vùng mây mang dấu cộng. Hàng 2: hai vùng đều mang dấu trừ. Hàng 3: hai vùng đều mang dấu cộng.', 'Row 1: a cloud part with minus signs and one with plus signs. Row 2: both parts have minus signs. Row 3: both have plus signs.') }),
        { id: 'p8li-p2', type: 'numeric', kind: 'compute',
          prompt: q('Giả sử đáy mây dồn tới 90 phần điện thì sét đánh, mỗi tia mang đi 40 phần. Sau đó mây dồn thêm 5 phần mỗi phút. Mấy phút sau thì tới tia kế tiếp?', 'Suppose lightning strikes when a cloud base reaches 90 portions of charge, and each bolt takes away 40. The cloud then gains 5 portions a minute. How many minutes until the next bolt?'),
          answer: 8, tolerance: 0, unit: q('phút', 'min'),
          wrongFeedback: q('Ngay sau tia sét, trong mây còn bao nhiêu phần điện? Từ đó phải dồn thêm bao nhiêu nữa?', 'How much charge is left just after the bolt? How much more must build up from there?'),
          commonErrors: [
            { value: 18, feedback: q('Con đang tính như thể tia sét lấy hết điện của mây. Đề cho mỗi tia lấy bao nhiêu?', 'You are treating the bolt as if it emptied the cloud. How much does each bolt take?') },
            { value: 10, feedback: q('Đó là thời gian dồn lại phần còn trong mây. Phần cần bù là phần nào?', 'That is the time to build up what is still in the cloud. Which part must be made up?') }
          ],
          explain: q('Sau tia sét còn 90 − 40 = 50 phần. Muốn lên lại 90 thì cần thêm 40 phần, tức là 40 : 5 = 8 phút. Dông còn dồn điện thì còn sét.', 'After the bolt 90 − 40 = 50 portions remain. To reach 90 again it needs 40 more, so 40 : 5 = 8 minutes. As long as a storm builds charge, it can strike again.') },
        mc('p8li-p3', 'what-if', q('Giả sử không khí dẫn điện tốt như đồng, còn băng trong mây vẫn va nhau như cũ. Sét sẽ ra sao?', 'Suppose air conducted as well as copper, while ice in the clouds went on colliding. What would happen to lightning?'), [
          [q('Có nhiều tia sét mạnh hơn', 'There would be more, stronger bolts'), q('Tia sét mạnh cần nhiều điện dồn lại. Lúc này điện có dồn được không?', 'A strong bolt needs a lot of stored charge. Could charge be stored now?')],
          [q('Sét vẫn y như bây giờ', 'Lightning would stay the same'), q('Con thử nghĩ điện vừa tách ra thì đi đâu, khi quanh nó toàn là vật dẫn.', 'Where does freshly separated charge go when everything around it conducts?')],
          [q('Gần như không còn sét', 'There would be almost no lightning'), q('Điện vừa tách ra đã chảy về với nhau.', 'Separated charge would flow back together at once.'), 1]
        ], q('Có sét vì không khí giữ điện tích lại cho tới khi dồn rất nhiều. Nếu không khí dẫn điện, điện tích trái dấu gặp lại nhau ngay, không dồn được.', 'Lightning exists because air holds charge back until a great deal builds up. If air conducted, opposite charges would meet again at once and nothing would build up.')),
        { id: 'p8li-p4', type: 'numeric', kind: 'compute',
          prompt: q('Hội thao phải dừng vì dông. Thầy ghi các tiếng sấm lúc 15:05, 15:20 và 15:36. Bây giờ là 15:50, trời đã tạnh. Cả lớp còn phải ở trong nhà ít nhất mấy phút nữa?', 'Sports day stops for a storm. The teacher notes thunder at 15:05, 15:20 and 15:36. It is now 15:50 and the rain has stopped. For at least how many more minutes must the class stay indoors?'),
          answer: 16, tolerance: 0, unit: q('phút', 'min'),
          wrongFeedback: q('Con bắt đầu đếm từ tiếng sấm nào? Đếm đủ thời gian an toàn thì tới mấy giờ?', 'From which thunder do you start counting? What time is it after the full safe wait?'),
          commonErrors: [
            { value: 0, feedback: q('Tạnh mưa chưa có nghĩa là hết sét. Con xem lại tiếng sấm nào là tiếng cuối cùng.', 'No rain does not mean no lightning. Check which thunder was the last one.') },
            { value: 30, feedback: q('Con đang đếm từ bây giờ. Cả lớp đã ở trong nhà được một lúc rồi.', 'You are counting from now. The class has already waited for a while.') }
          ],
          explain: q('Tiếng sấm cuối lúc 15:36, thêm 30 phút là 16:06. Từ 15:50 tới 16:06 còn 16 phút. Nếu lại có sấm thì phải đếm lại từ đầu.', 'The last thunder was at 15:36; 30 minutes later is 16:06. From 15:50 to 16:06 is 16 minutes. If it thunders again, start counting afresh.') },
        mc('p8li-p5', 'find-error', q('Chú Ba gắn kim thu sét lên nóc. Dây từ kim chạy xuống rồi dừng ở máng nước, như hình. Chú bảo: “Có kim rồi, yên tâm.” Chú sai ở đâu?', 'Mr Ba fixes a lightning rod to his roof. Its cable runs down and stops at the gutter, as shown. He says, “We have a rod, so no worries.” Where is he wrong?'), [
          [q('Kim bằng kim loại sẽ gọi thêm sét tới', 'A metal rod calls more lightning'), q('Sét chọn vật cao, đứng một mình, nhọn. Thay kim bằng cây gỗ cao như thế thì khác gì?', 'Lightning picks tall, lone, pointed things. What changes if the rod is wood of the same height?')],
          [q('Dây chưa đi tới đất nên điện bị nghẽn', 'The cable never reaches the earth'), q('Tới máng nước, dòng điện phải tự tìm lối đi tiếp.', 'At the gutter the current must find its own way on.'), 1],
          [q('Kim đặt cao quá, phải thấp hơn mái', 'The rod is too high; it should sit below the roof'), q('Nếu kim thấp hơn mái, sét sẽ chạm vào cái gì trước?', 'If the rod were lower than the roof, what would the bolt meet first?')]
        ], q('Kim chỉ là một nửa. Dây dừng giữa chừng thì điện có thể nhảy từ máng sang tường, vào nhà. Hệ thống chống sét phải do thợ chuyên môn lắp và kiểm tra.', 'The rod is only half of it. If the cable stops short, the current may leap from the gutter to the wall and into the house. Trained people must fit and check such a system.'),
          { svg: figBadRod, alt: q('Ngôi nhà có kim trên nóc. Dây xanh đi theo mái rồi dừng ở máng nước bên tường, phía dưới máng không có dây.', 'A house with a rod on the roof. A green cable follows the roof and stops at the gutter on the wall; there is no cable below it.') }),
        { id: 'p8li-p6', type: 'order', kind: 'explain',
          prompt: q('Xăng chảy trong ống làm xe bồn nhiễm điện, mà hơi xăng gặp tia lửa là cháy. Xếp việc của chú thợ theo thứ tự an toàn.', 'Petrol flowing through a hose charges the tanker, and petrol vapour burns at a single spark. Put the worker\'s steps in a safe order.'),
          items: [
            { text: q('Kẹp dây kim loại nối xe với cọc đất', 'Clip a metal wire from the truck to the earth post') },
            { text: q('Mở nắp bồn', 'Open the tank lid') },
            { text: q('Bơm xăng', 'Pump the petrol') },
            { text: q('Đóng nắp bồn', 'Close the tank lid') },
            { text: q('Tháo dây kim loại', 'Take off the metal wire') }
          ],
          wrongFeedback: q('Lúc kẹp dây và lúc tháo dây đều có thể có tia lửa nhỏ. Khi ấy hơi xăng nên ở trong bồn kín hay ở ngoài?', 'A tiny spark may appear when the wire is clipped on or taken off. Should the vapour be sealed in or out in the open then?'),
          explain: q('Dây nối đất cho điện tích thoát dần, không dồn thành tia lửa. Dây phải có trước khi hơi xăng bay ra và chỉ tháo khi nắp đã đóng.', 'The earth wire lets charge drain away instead of building up to a spark. It must be on before vapour escapes and come off only once the lid is closed.'),
          figure: { svg: figTruck, alt: q('Xe bồn đỗ cạnh một cọc kim loại cắm xuống đất, chưa có dây nối.', 'A tanker parked next to a metal post in the ground, with no wire between them yet.') } }
      ] },
      apply: {
        intro: q('Giờ con dùng những điều vừa học để quyết định trong đời thật.', 'Now use what you have learnt to decide in real life.'),
        questions: [
          mc('p8li-a1', 'real-world', q('Trực thăng thả giỏ cứu người dưới biển. Khi bay, máy bay và chiếc giỏ bị nhiễm điện. Người dưới nước được dặn chờ giỏ chạm nước rồi mới nắm. Vì sao?', 'A helicopter lowers a basket to a person in the sea. In flight, the aircraft and basket become charged. The person is told to wait until the basket touches the water. Why?'), [
            [q('Để điện trên giỏ phóng xuống biển', 'So the charge goes into the sea'), q('Tia lửa nhảy xuống nước thay vì nhảy vào tay người.', 'The spark jumps to the water, not to a hand.'), 1],
            [q('Để giỏ ướt, bám tay chắc hơn', 'So the wet basket is easier to grip'), q('Đồ ướt thường trơn hơn. Con để ý chi tiết giỏ bị nhiễm điện.', 'Wet things are usually more slippery. Notice that the basket is charged.')],
            [q('Để giỏ nặng thêm, đỡ đung đưa', 'So the heavier basket swings less'), q('Giỏ có thể bớt lắc, nhưng ai nắm sớm một giây thì gặp chuyện gì?', 'It may swing less, but what happens to someone who grabs it a second too early?')]
          ], q('Giỏ giống ngón tay nhiễm điện sắp chạm tay nắm cửa. Thứ gì chạm vào trước sẽ nhận tia phóng điện, nên để nước nhận thay người.', 'The basket is like a charged finger about to touch a door handle. Whatever touches it first takes the discharge, so let the water take it.'),
            { svg: figCopter, alt: q('Trực thăng thả chiếc giỏ bằng dây cáp. Giỏ còn ở trên mặt nước, một người đang nổi gần đó.', 'A helicopter lowers a basket on a cable. The basket is still above the water, with a person floating nearby.') }),
          mc('p8li-a2', 'real-world', q('Sét đánh gần cổng trường. Chú bảo vệ nằm im, quanh chú không có dây điện nào. Có bạn hét: “Đừng chạm, người chú còn điện!” Con làm gì?', 'Lightning strikes near the school gate. The guard lies still; there is no electric wire near him. A friend shouts, “Don\'t touch him, he is still charged!” What do you do?'), [
            [q('Chờ mươi phút cho người chú hết điện', 'Wait ten minutes for the charge to go'), q('Nếu tim chú đã ngừng, mười phút ấy gây ra chuyện gì?', 'If his heart has stopped, what do those ten minutes cost?')],
            [q('Báo người lớn cứu ngay và gọi 115', 'Get an adult to help now and call 115'), q('Cơ thể người không giữ điện của sét, chạm vào không bị giật.', 'A body does not store the charge of lightning; touching is safe.'), 1],
            [q('Tìm gậy gỗ khô đẩy chú ra chỗ khác', 'Find a dry stick and push him away'), q('Cách ấy dành cho người còn vướng dây điện. Ở đây có dây nào không?', 'That is meant for someone still touching a live wire. Is there a wire here?')]
          ], q('Tia sét qua rồi là hết. Người lớn đưa chú vào chỗ trú, xem chú có thở không và ép tim nếu cần. Con ở trong nhà gọi 115. Chú tỉnh lại vẫn phải đi viện.', 'Once the bolt has passed, it is over. Adults bring him to shelter, check his breathing and give chest compressions if needed. You call 115 from indoors. Even if he wakes, he must go to hospital.')),
          { id: 'p8li-a3', type: 'open', kind: 'explain',
            prompt: q('Chiều mai lớp con định đi bộ lên đồi, dự báo chiều có dông. Dọc đường có một lán lá, một cây đa cao, một trường học và bãi đỗ xe khách. Con sửa kế hoạch thế nào?', 'Tomorrow afternoon your class plans to walk up a hill, but afternoon storms are forecast. On the way there are a leaf hut, a tall banyan tree, a school and a coach park. How would you change the plan?'),
            points: [
              q('Đi buổi sáng và xuống sớm, hoặc dời sang ngày khác.', 'Go in the morning and be down early, or pick another day.'),
              q('Chọn trường học hoặc xe khách đóng kín cửa làm chỗ trú, tính trước mất bao lâu để tới.', 'Choose the school or a closed coach as shelter and work out how long it takes to get there.'),
              q('Tránh lán và cây đa. Nghe sấm là đi trú, đủ 30 phút sau tiếng cuối mới đi tiếp.', 'Do not shelter in the hut or under the banyan. Leave at the first thunder; go on only 30 minutes after the last.')
            ],
            model: q('Lớp nên đi buổi sáng và xuống đồi trước trưa, hoặc dời ngày. Chỗ trú là trường học hoặc xe khách đóng kín, không phải lán hay cây đa. Mọi người biết trước mất mấy phút để tới. Vừa nghe sấm là đi ngay, đợi 30 phút sau tiếng sấm cuối.', 'The class should go in the morning and be down before noon, or change the day. Shelter means the school or a closed coach, not the hut or the banyan. Everyone knows how many minutes it takes. At the first thunder they go, and wait 30 minutes after the last.'),
            explain: q('An toàn nhất là không ở trên đồi lúc có dông. Có chỗ trú rồi mà để tới lúc sét đánh mới chạy thì có thể không kịp.', 'The safest plan is not to be on the hill during a storm. Even with a shelter chosen, running only once lightning strikes may be too late.') }
        ],
        mission: q('Chọn một ngày trời đẹp, con cùng bố mẹ đi quanh nhà. Tìm một chỗ ngồi xa cửa sổ, vòi nước và ổ điện để cả nhà ở khi có dông. Hỏi bố mẹ nên rút phích cắm nào trước khi dông tới.', 'On a fine day, walk around your home with your parents. Find a place away from windows, taps and sockets where the family can sit during a storm. Ask your parents which plugs should be pulled out before a storm arrives.')
      },
      review: { cards: [
        { id: 'p8li-r1', front: q('Điện trong mây dông ở đâu ra?', 'Where does the charge in a storm cloud come from?'), back: q('Tinh thể băng và hạt mưa đá mềm va nhau. Đỉnh mây thành dương, phần dưới thành âm.', 'Ice crystals and soft hail collide. The top of the cloud becomes positive, the lower part negative.') },
        { id: 'p8li-r2', front: q('Vì sao điện dồn lại rồi mới thành sét?', 'Why does charge build up before lightning strikes?'), back: q('Không khí cách điện nên giữ điện tích lại. Dồn quá nhiều thì không khí không cản nổi, điện phóng qua.', 'Air insulates and holds the charge back. When too much builds up, the air gives way and it discharges.') },
        { id: 'p8li-r3', front: q('Nghe sấm thì trú ở đâu, trong bao lâu?', 'You hear thunder. Where do you shelter, and for how long?'), back: q('Trong nhà xây kín hoặc ô tô mui kim loại đóng cửa. Đủ 30 phút sau tiếng sấm cuối cùng mới ra.', 'In a solid house or a metal-roofed car with closed windows. Wait 30 minutes after the last thunder.') },
        { id: 'p8li-r4', front: q('Cột thu lôi bảo vệ ngôi nhà bằng cách nào?', 'How does a lightning rod protect a house?'), back: q('Nó đón sét, rồi dây dẫn đưa dòng điện xuống đất. Nó không ngăn sét đánh.', 'It catches the bolt and its cable leads the current to earth. It does not stop lightning from striking.') },
        { id: 'p8li-r5', front: q('Có người bị sét đánh, chạm vào có bị giật không?', 'Someone was struck by lightning. Will touching them shock you?'), back: q('Không. Cơ thể không giữ điện của sét. Gọi người lớn và 115 ngay.', 'No. The body does not hold the charge. Get an adult and call 115 at once.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
