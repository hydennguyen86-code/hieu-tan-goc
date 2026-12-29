/* KHTN 8, Chương VI, Bài 28: sự truyền nhiệt; nhiệt vào nhà bằng đường nào và cách giữ nhà mát mà bớt bật điều hoà.
 * Scope, terms and order checked against the grade-8 topic; no text, exercise or number set copied. All pictures are our own SVG.
 * Sources, read 2026-12-26:
 * - Open windows after dark when it is cooler outside; by day close windows and cover them with blinds or shutters; use electric fans only below 40 °C, above that
 *   they heat the body; air conditioner at 27 °C together with a fan; turn off as many electrical devices as possible:
 *   WHO, Heat and health, https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health
 * - Above 35 °C fans may not prevent heat-related illness; faint, dizzy, delirious or unconscious: dial emergency services first, then a cool place and cold, wet cloths:
 *   WHO, Heatwaves: how to stay cool, https://www.who.int/news-room/q-a-detail/heatwaves-how-to-stay-cool
 * - Vietnam's Ministry of Health advice as quoted by Znews (cool place, loosen clothes, small sips, call 115 for severe signs):
 *   https://znews.vn/nang-nong-gay-gat-bo-y-te-ra-khuyen-cao-moc-gio-nguy-hiem-nhat-post1654304.html
 * - External shading is about 50 % more effective than internal devices at blocking solar heat: S. Pisupati (Penn State), Energy Conservation, LibreTexts 10.4,
 *   https://eng.libretexts.org/Bookshelves/Environmental_Engineering_(Sustainability_and_Conservation)/Energy_Conservation_for_Environmental_Protection_(Pisupati)/10%3A_Windows/10.04%3A_New_Page
 * - Exterior shades stop solar heat before it reaches the glass: Green Building Advisor,
 *   https://www.greenbuildingadvisor.com/blogs/dept/energy-solutions/window-shades-blinds-and-awnings
 * - The underside of a sun-heated roof radiates heat down; foil needs an air space beside its shiny side, in contact it only conducts: https://en.wikipedia.org/wiki/Radiant_barrier
 * - A white roof reflecting 80 % of sunlight stays about 50 °F cooler than a grey one reflecting 20 %: ENERGY STAR, https://www.energystar.gov/products/cool-roofs
 * - In homes without air conditioning cool roofs lower the highest indoor temperature by 1.2 to 3.3 °C; roofs must be kept clean: US EPA (January 2025 copy),
 *   https://19january2025snapshot.epa.gov/heatislands/using-cool-roofs-reduce-heat-islands/index.html
 * - Warm air leaves through high openings, cooler air enters low ones; night cooling, closing by day, ceiling insulation, trees on the west side:
 *   Penn State EGEE 102, 10.8, https://courses.ems.psu.edu/egee102/node/2430
 * - The push grows with height and temperature difference and turns round when it is cooler inside: https://en.wikipedia.org/wiki/Stack_effect
 * - Light metal-roofed buildings gain much heat through the roof; cross ventilation needs openings on two sides: https://en.wikipedia.org/wiki/Passive_cooling
 * - Fans cool people, not rooms: Popular Science, which refers to the US Department of Energy, https://www.popsci.com/diy/home-energy-conservation-myths/
 * All temperatures, areas and amounts of heat in the questions and the game are invented ("giả sử"). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;
  var S = KL.svg, M = KL.widgets['p8-cool-house/heat-lab'].model, D = M.draw, q = M.q;
  var line = D.line, rect = D.rect, dot = D.dot, lab = D.lab, sun = D.sun, moon = D.moon, man = D.man, fan = D.fan, wave = D.wave, beads = D.beads, stream = D.stream, ground = D.ground, bricks = D.bricks, arrow = S.arrow, card = S.card;
  var INK = '#334155', RED = '#dc2626', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#15803d', TIN = '#94a3b8', GLASS = '#bae6fd', SUN = '#f59e0b', WALL = '#fef3c7';
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function item(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function each(xs, f) { return xs.map(f).join(''); }
  function half() { return line('M200,16 V200', '#cbd5e1', 2.5, ' stroke-dasharray="7 6"'); }
  function curtain(x, y, h) { return line('M' + x + ',' + y + ' q7,' + h / 8 + ' 0,' + h / 4 + ' q-7,' + h / 8 + ' 0,' + h / 4 + ' q7,' + h / 8 + ' 0,' + h / 4 + ' q-7,' + h / 8 + ' 0,' + h / 4, '#be185d', 6); }
  function screen(x, y, h) { return line('M' + x + ',' + y + ' v' + h, '#a16207', 5) + each([0.1, 0.3, 0.5, 0.7, 0.9], function (k) { return line('M' + (x - 6) + ',' + (y + h * k) + ' h12', '#a16207', 4); }); }
  function pane(x, y, h) { return rect(x - 4, y, 8, h, GLASS, BLUE, 1); }
  function thermo(x, y, k, color) { return rect(x - 7, y - 70, 14, 72, '#fff', INK, 7) + line('M' + x + ',' + (y - 2) + ' V' + (y - 60 * k), color, 6) + dot(x, y + 6, 12, color, INK); }
  function tree(x, y) { return line('M' + x + ',' + y + ' v-50', '#92400e', 9) + dot(x, y - 76, 32, '#86efac', GREEN); }
  function gable(l, r, y, top, color) { return line('M' + (l - 14) + ',' + (y + 6) + ' L' + (l + r) / 2 + ',' + top + ' L' + (r + 14) + ',' + (y + 6), color, 11); }

  /* ---------- hook ---------- */
  function windowPair(after) {
    return half() + each([0, 200], function (x) {
      return sun(x + 34, 40, 13) + rect(x + 112, 20, 16, 40, '#fdba74', INK, 1) + rect(x + 112, 150, 16, 46, '#fdba74', INK, 1) + pane(x + 120, 62, 86) + line('M' + (x + 14) + ',198 H' + (x + 186), GREY, 4);
    }) + curtain(146, 56, 96) + screen(296, 56, 96) + (after || '') + lab(100, 228, 'Rèm trong', 'Curtain inside') + lab(300, 228, 'Mành ngoài', 'Screen outside');
  }
  var figHook = card(windowPair(), 264);

  /* ---------- the roof ---------- */
  var figSunRoof = card(ground(214) + sun(200, 38, 17) + line('M116,146 V214 M284,146 V214', INK, 7) + gable(116, 284, 140, 104, TIN) + wave(160, 50, 140, 116) + wave(200, 74, 200, 96) + wave(240, 50, 260, 116) + lab(200, 176, 'Mái tôn', 'Tin roof') + lab(330, 60, 'Tia nắng', 'Sun rays'), 230);
  var figThrough = card(rect(24, 62, 352, 72, '#cbd5e1', INK, 2) + beads(130, 62, 130, 134) + lab(290, 32, 'Mặt trên', 'Top face') + lab(290, 164, 'Mặt dưới', 'Bottom face') + arrow(200, 72, 200, 126, RED, 5), 206);
  var figUnder = card(ground(222) + rect(40, 20, 320, 16, '#f87171', INK, 2) + line('M56,38 V222 M344,38 V222', INK, 6) + rect(62, 40, 276, 36, '#fecaca', null, 2) + lab(262, 98, 'Khí nóng', 'Hot air') + wave(110, 44, 110, 138) + wave(150, 44, 150, 138) + man(130, 156) + lab(262, 168, 'Tia nhiệt', 'Heat rays'), 238);

  /* ---------- walls, windows, doors ---------- */
  var figWest = card(ground(214) + sun(46, 120, 18) + bricks(184, 40, 26, 60) + bricks(184, 172, 26, 42) + pane(197, 102, 68) + line('M204,40 L340,40 V214', INK, 7) + wave(76, 78, 178, 78) + wave(76, 134, 300, 160) + lab(82, 34, 'Phía tây', 'West side') + lab(100, 182, 'Xế chiều', 'Late day'), 230);
  var figAir = card(ground(214) + rect(184, 16, 18, 74, '#fdba74', INK, 2) + line('M202,18 H376 V214', INK, 6) + sun(38, 48, 16) + stream(80, 146, 290, 146) + lab(122, 48, 'Ngoài', 'Outside') + lab(300, 48, 'Trong', 'Inside'), 230);

  /* ---------- keep heat out ---------- */
  var figShade = card(windowPair(wave(42, 66, 142, 106) + wave(154, 84, 190, 84) + wave(154, 124, 190, 124) + wave(242, 66, 290, 100)), 264);
  var figLight = card(half() + each([[0, '#f8fafc'], [200, '#475569']], function (p) { var x = p[0]; return sun(x + 34, 38, 13) + rect(x + 20, 118, 160, 18, p[1], INK, 2) + line('M' + (x + 36) + ',138 V196 M' + (x + 164) + ',138 V196', INK, 6) + wave(x + 48, 60, x + 90, 112); }) + wave(106, 108, 160, 44, SUN) + wave(300, 140, 300, 186) + wave(270, 140, 270, 186) + lab(100, 228, 'Mái sáng', 'Light roof') + lab(300, 228, 'Mái sẫm', 'Dark roof'), 264);
  var figCeil = card(ground(222) + rect(30, 24, 340, 14, '#f87171', INK, 2) + rect(44, 92, 312, 14, '#fde68a', INK, 2) + line('M46,40 V222 M354,40 V222', INK, 6) + wave(76, 42, 76, 88) + wave(110, 42, 110, 88) + lab(240, 60, 'Khe không khí', 'Air gap') + lab(240, 132, 'Trần', 'Ceiling') + man(110, 156), 238);

  /* ---------- let heat out ---------- */
  var figVent = card(ground(214) + line('M50,150 V30 H330 V44 M330,106 V214 M50,204 V214', INK, 8) + stream(18, 178, 120, 178, BLUE) + stream(196, 140, 372, 62) + lab(228, 184, 'Khí mát vào', 'Cool air in') + lab(170, 62, 'Khí nóng ra', 'Hot air out'), 236);
  var figWhen = card(half() + each([0, 200], function (x) { return line('M' + (x + 96) + ',24 V72 M' + (x + 96) + ',150 V196', INK, 8) + line('M' + (x + 14) + ',198 H' + (x + 186), GREY, 4); }) + line('M96,72 l-22,10 M96,150 l-22,-10', BLUE, 6) + line('M296,74 V148', BLUE, 8) + thermo(40, 160, 0.35, BLUE) + thermo(152, 160, 0.8, RED) + thermo(240, 160, 0.95, RED) + thermo(352, 160, 0.6, '#ea580c') + stream(66, 112, 120, 112, BLUE) + moon(36, 44) + sun(238, 44, 11) + lab(100, 228, 'Mở cửa', 'Open') + lab(300, 228, 'Đóng cửa', 'Shut'), 264);

  /* ---------- fan and air conditioner ---------- */
  var figFan = card(ground(196) + fan(90, 142) + stream(130, 128, 220, 128, BLUE) + man(262, 130) + wave(284, 134, 340, 106) + lab(200, 40, 'Người mát, phòng không mát', 'It cools you, not the room'), 214);
  var figAc = card(ground(222) + line('M30,26 V222 M370,26 V222', INK, 7) + rect(60, 32, 124, 46, '#f1f5f9', INK, 8) + same(122, 62, '27 °C', BLUE) + stream(130, 88, 172, 140, BLUE) + fan(300, 168) + man(212, 156) + lab(290, 60, 'Đóng kín', 'Shut tight') + arrow(268, 168, 236, 168, BLUE, 5), 238);

  /* ---------- summary ---------- */
  function box(y, fill, stroke, vi, en) { return rect(12, y, 376, 62, fill, stroke, 10) + lab(200, y + 26, vi, en); }
  var figSummary = card(box(12, '#fef3c7', '#d97706', '1. Chặn nắng từ bên ngoài', '1. Stop the sun outside') + arrow(200, 78, 200, 104, INK, 4) + box(110, '#fee2e2', RED, '2. Cản nhiệt ở mái, tường', '2. Slow heat at roof and walls') + arrow(200, 176, 200, 202, INK, 4) + box(208, '#e0f2fe', BLUE, '3. Ngoài mát hơn: mở cửa', '3. Cooler outside? Open up'), 282);

  /* ---------- questions ---------- */
  var figEast = card(rect(110, 40, 180, 120, WALL, INK, 3) + rect(284, 62, 12, 76, GLASS, BLUE, 1) + lab(200, 98, 'Phòng con', 'Your room') + lab(50, 98, 'Tây', 'West') + lab(350, 98, 'Đông', 'East') + lab(200, 190, 'Nhìn từ trên xuống', 'Seen from above'), 226);
  var figTrees = card(ground(222) + tree(40, 220) + tree(360, 220) + line('M112,130 V222 M288,130 V222', INK, 7) + gable(112, 288, 124, 80, '#475569') + sun(200, 34, 15) + rect(105, 160, 14, 34, GLASS, BLUE, 1) + rect(281, 160, 14, 34, GLASS, BLUE, 1) + lab(200, 176, 'Không trần', 'No ceiling'), 238);
  var figCount = card(ground(232) + rect(90, 122, 250, 110, WALL, INK, 1) + gable(90, 340, 118, 60, TIN) + line('M84,136 V228', '#c2410c', 10) + lab(86, 34, 'Mái: 50 m²', 'Roof: 50 m²') + same(316, 34, '800 J/m²', RED) + lab(216, 158, 'Tường: 25 m²', 'Wall: 25 m²') + same(216, 212, '160 J/m²', RED), 250);
  var figWallNight = card(ground(214) + bricks(142, 24, 120, 190) + dot(48, 196, 17, '#fdba74', '#c2410c') + lab(69, 96, 'Mặt ngoài', 'Outer face') + lab(331, 96, 'Mặt trong', 'Inner face') + same(70, 40, '18:00'), 236);
  var figFoil = card(rect(24, 24, 210, 62, TIN, INK, 1) + rect(24, 86, 210, 14, '#e0f2fe', INK, 1) + rect(24, 100, 210, 78, '#fde68a', INK, 1) + lab(316, 38, 'Tôn', 'Tin') + lab(316, 98, 'Tấm bạc', 'Foil') + lab(316, 158, 'Tấm trần', 'Ceiling') + line('M238,93 H256', GREY, 3), 202);
  /* the eave: rays of 70° and 33°, window top 6 below the eave and 84 high */
  function toward(x, y, deg, n) { var a = deg * Math.PI / 180; return arrow(x, y, +(x + n * Math.cos(a)).toFixed(1), +(y + n * Math.sin(a)).toFixed(1), SUN, 5); }
  var figEave = card(ground(222) + rect(206, 76, 134, 12, '#a16207', INK, 1) + line('M274,88 V96 M274,182 V222', INK, 10) + pane(274, 97, 84) + sun(150, 30, 13) + toward(158, 52, 70, 34) + sun(44, 78, 13) + toward(60, 92, 33, 34) + lab(330, 40, 'Mái hiên', 'Eave') + same(76, 34, '13:00') + same(50, 160, '16:00') + lab(336, 146, 'Trong', 'Inside'), 238);
  var HRS = [17, 18, 19, 20, 21, 22], OUT = [38, 37, 35, 32, 31, 30], IN = [34, 34, 34, 33, 33, 33];
  function gx(i) { return 70 + i * 58; } function gy(t) { return 224 - (t - 29) * 20; }
  function curve(v, color, square) { return line('M' + v.map(function (t, i) { return gx(i) + ',' + gy(t); }).join(' L'), color, 4) + v.map(function (t, i) { return square ? rect(gx(i) - 6, gy(t) - 6, 12, 12, color, null, 1) : dot(gx(i), gy(t), 6, color); }).join(''); }
  var figEvening = card(each([30, 32, 34, 36, 38], function (t) { return line('M54,' + gy(t) + ' H376', '#e2e8f0', 2) + same(28, gy(t) + 8, String(t)); }) + curve(OUT, RED) + curve(IN, BLUE, true) + each(HRS, function (h, i) { return same(gx(i), 252, String(h)); }) + rect(172, 12, 152, 54, '#f8fafc', null, 2) + lab(248, 34, 'Ngoài trời', 'Outside', RED) + rect(244, 60, 146, 58, '#f8fafc', null, 2) + lab(317, 86, 'Trong nhà', 'Inside', BLUE) + same(28, 24, '°C') + lab(200, 280, 'Giờ', 'Hour'), 310);
  var figClosed = card(ground(214) + line('M50,214 V30 H330 V44 M330,76 V214', INK, 8) + rect(44, 150, 12, 56, '#92400e', INK, 1) + rect(96, 178, 70, 34, '#fed7aa', INK, 3) + lab(236, 66, 'Ô cao mở', 'Vent open') + lab(150, 128, 'Cửa thấp đóng', 'Low door shut'), 236);
  function row(y, vi, en, a, b, fill) { return rect(10, y, 380, 58, fill, GREY, 6) + lab(24, y + 25, vi, en, null, 'start') + same(258, y + 36, a) + same(342, y + 36, b); }
  var figFaces = card(lab(258, 28, 'Ngoài', 'Out') + lab(342, 28, 'Trong', 'In') + row(60, 'Mái và trần', 'Roof, ceiling', '62 °C', '33 °C', '#fff') + row(124, 'Tường tây', 'West wall', '50 °C', '41 °C', '#fff') + row(188, 'Cửa sổ bắc', 'North window', '36 °C', '34 °C', '#fff'), 258);
  var figTwo = card(half() + each([[0, '#f8fafc', '38 °C', '34 °C'], [200, '#475569', '32 °C', '33 °C']], function (p) { var x = p[0]; return same(x + 100, 32, p[2]) + line('M' + (x + 52) + ',118 V198 M' + (x + 148) + ',118 V198', INK, 6) + gable(x + 52, x + 148, 112, 58, INK) + line('M' + (x + 39) + ',117 L' + (x + 100) + ',58 L' + (x + 161) + ',117', p[1], 5) + same(x + 100, 166, p[3]) + line('M' + (x + 14) + ',200 H' + (x + 186), GREY, 4); }) + lab(100, 230, 'Mái sáng', 'Light roof') + lab(300, 230, 'Mái sẫm', 'Dark roof'), 264);
  var figGrandpa = card(ground(222) + line('M130,60 V96 M130,170 V222 M370,60 V222', INK, 8) + line('M114,62 L250,22 L386,62', TIN, 10) + line('M130,96 l-22,10 M130,170 l-22,-10', BLUE, 6) + sun(52, 46, 16) + same(60, 120, '42 °C') + same(210, 104, '41 °C') + man(224, 156) + fan(320, 168), 238);

  function mc(id, kind, prompt, options, explain, figure) {   // the right option has a third item
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var x = { text: o[0], feedback: o[1] }; if (o[2]) x.correct = true; return x; }) };
    if (figure) out.figure = figure;
    return out;
  }
  var altUnder = q('Mái tôn nóng toả tia nhiệt xuống người đứng dưới, không khí nóng nằm sát mái.', 'A hot tin roof sends heat rays down to a person; hot air stays under the roof.');
  var altShade = q('Rèm trong để nắng qua kính rồi toả nhiệt vào phòng. Mành ngoài chặn nắng trước tấm kính.', 'With a curtain inside, sun passes the glass and heat spreads into the room. A screen outside stops the sun before the glass.');
  var altCeil = q('Dưới mái tôn có khe không khí rồi tới tấm trần, người ở dưới trần.', 'Under the tin roof there is an air gap, then a ceiling with a person below.');
  var altWhen = q('Bên trái ngoài trời mát hơn, cửa mở. Bên phải ngoài trời nóng hơn, cửa đóng.', 'Left: cooler outside, window open. Right: hotter outside, window shut.');
  var altFan = q('Quạt thổi vào người, nhiệt từ người toả ra, phòng không mát đi.', 'A fan blows on a person and heat leaves the person; the room does not cool.');

  KL.registerLesson({
    id: 'p8-cool-house', version: 1, minutes: 28,
    summary: q('Trưa hè, nhiệt vào nhà bằng những đường nào? Biết đường đi của nhiệt, con chọn được chỗ che, chỗ mở và lúc mở.', 'How does heat get into a house at a summer noon? Once you know its paths, you can choose where to shade, what to open and when.'),
    terms: [q('dẫn nhiệt', 'conduction'), q('đối lưu', 'convection'), q('bức xạ nhiệt', 'thermal radiation'), q('vật cách nhiệt', 'insulator'), q('thông gió', 'ventilation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-26', title: q('Sự truyền nhiệt, bài giảng lớp 8', 'Heat transfer, a grade 8 lesson'), url: 'https://www.youtube.com/watch?v=cV7Btk9PkeE' },
      { kind: 'video', lang: 'en', source: 'DW Planet A', verified: '2026-12-26', title: q('Làm mát nhà không cần điều hoà (tiếng Anh)', 'How to cool our homes (even without ACs)'), url: 'https://www.youtube.com/watch?v=sKbEOMCsqaI' }
    ],
    steps: {
      hook: {
        scenario: q('Hai phòng giống hệt nhau, cửa kính đóng kín, cùng bị nắng chiều rọi vào. Phòng An treo tấm vải dày bên trong cửa. Phòng Bình treo tấm mành dày bên ngoài cửa. Hai tấm che kín như nhau.', "Two identical rooms have shut glass windows facing the afternoon sun. An hangs a thick cloth inside the window. Binh hangs a thick screen outside the window. Both cover the glass equally well."),
        figure: { svg: figHook, alt: q('Hai cửa kính bị nắng rọi. Bên trái có rèm phía trong, bên phải có mành phía ngoài.', 'Two sunlit glass windows. The left one has a curtain inside, the right one a screen outside.') },
        prompt: q('Đến tối, phòng nào đỡ nóng hơn?', 'By evening, which room is less hot?'),
        options: [{ text: q('Phòng An, che bên trong', 'An’s room, covered inside') }, { text: q('Phòng Bình, che bên ngoài', 'Binh’s room, covered outside') }, { text: q('Hai phòng nóng như nhau', 'Both are equally hot') }],
        answer: 1,
        reveal: q('Phòng Bình đỡ nóng hơn. Mành ngoài chặn nắng trước khi nắng qua kính. Rèm trong thì chặn muộn mất rồi. Nắng đã vào phòng, làm rèm nóng lên, rèm lại toả nhiệt ra phòng.', 'Binh’s room is less hot. The outside screen stops the sun before the glass. The inside curtain is too late: the sun is already in, it heats the curtain, and the curtain heats the room.')
      },
      explore: {
        intro: q('Có hai trò, mọi số đều là giả sử. **Nhiệt đi bằng cách nào?**: con nhìn mũi tên đứt rồi chọn cách truyền. **Một giờ sau thì sao?**: con so nhiệt độ trong nhà và ngoài trời. Mỗi câu chỉ tính lần đoán đầu tiên.', 'There are two games with made-up numbers. **Which way does heat go?**: look at the dashed arrow and choose how heat travels. **What about an hour later?**: compare the temperatures inside and outside. Only the first guess of each one counts.'),
        widget: 'p8-cool-house/heat-lab',
        tasks: [
          { id: 'p8ma-t1', auto: true, text: q('Trò Nhiệt đi bằng cách nào?: đoán đúng ngay lần đầu 4 cảnh.', 'Which way does heat go?: guess 4 scenes right the first time.') },
          { id: 'p8ma-t2', auto: true, text: q('Trò Một giờ sau thì sao?: đoán đúng ngay lần đầu 4 lúc.', 'What about an hour later?: guess 4 times right the first time.') },
          { id: 'p8ma-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao có lúc mở cửa thì nhà mát, có lúc mở cửa lại nóng thêm?', 'Answer for yourself, then tick: why does opening a window sometimes cool the house and sometimes heat it?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Nhiệt qua mái tôn', 'Heat through a tin roof'), items: [
          item(figSunRoof, q('Tia nắng từ Mặt Trời chiếu xuống mái tôn.', 'Sun rays reach a tin roof.'), q('**Bức xạ nhiệt**: tia nắng mang năng lượng tới mái. Mái tôn hấp thụ tia nắng nên nóng lên rất nhanh.', '**Radiation**: sun rays carry energy to the roof. The tin absorbs them and heats up very fast.')),
          item(figThrough, q('Tấm tôn phóng to, nhiệt truyền từ mặt trên xuống mặt dưới.', 'A magnified tin sheet; heat passes from the top face to the bottom face.'), q('**Dẫn nhiệt**: tôn là kim loại mỏng, dẫn nhiệt tốt. Mặt trên nóng thì mặt dưới cũng nóng theo gần như ngay.', '**Conduction**: tin is a thin metal that conducts well. When the top gets hot, the bottom follows almost at once.')),
          item(figUnder, altUnder, q('Mặt dưới toả tia nhiệt thẳng xuống người và đồ đạc. Không khí nóng thì nhẹ hơn, nằm lại sát mái.', 'The bottom face sends heat rays straight down to people and furniture. Hot air is lighter and stays under the roof.'))
        ] },
        { type: 'chain', title: q('Nhiệt qua tường và cửa', 'Heat through walls and openings'), items: [
          item(figWest, q('Mặt Trời thấp ở phía tây chiếu ngang vào tường và cửa kính.', 'A low sun in the west shines sideways on a wall and a window.'), q('Giữa trưa nắng dội xuống mái. Xế chiều Mặt Trời xuống thấp ở phía tây, chiếu ngang vào tường và xuyên qua cửa kính.', 'At noon the sun beats on the roof. Late in the day it is low in the west and shines on walls and through glass.')),
          item(figAir, q('Không khí nóng ngoài trời theo cửa mở vào nhà.', 'Hot outdoor air comes in through an open door.'), q('**Đối lưu**: cửa mở mà ngoài trời nóng hơn thì dòng không khí nóng đi thẳng vào nhà.', '**Convection**: if a door is open and it is hotter outside, a stream of hot air comes straight in.'))
        ] },
        { type: 'check', question: mc('p8ma-c1', 'predict', q('Phòng con có một cửa kính lớn quay về hướng đông. Ngày nắng, tia nắng rọi thẳng qua kính vào sâu trong phòng nhất vào lúc nào?', 'Your room has one large glass window facing east. On a sunny day, when do sun rays reach deepest into the room through it?'), [
          [q('Giữa trưa', 'At midday'), q('Giữa trưa Mặt Trời ở gần trên đỉnh đầu. Lúc đó phần nào của nhà hứng nắng?', 'At midday the sun is nearly overhead. Which part of the house takes it then?')],
          [q('Đầu buổi sáng', 'Early morning'), q('Mặt Trời mới mọc còn thấp, lại ở đúng phía cửa sổ.', 'The rising sun is low and on the same side as the window.'), 1],
          [q('Cuối buổi chiều', 'Late afternoon'), q('Cuối chiều Mặt Trời ở phía nào của ngôi nhà?', 'On which side of the house is the sun late in the day?')]
        ], q('Mặt Trời mọc ở phía đông. Lúc còn thấp, tia nắng gần như nằm ngang nên vào sâu trong phòng. Phòng này cần che cửa từ sáng sớm.', 'The sun rises in the east. While it is low its rays are almost level and reach deep inside. This room needs its shade from early morning.'),
          { svg: figEast, alt: q('Căn phòng nhìn từ trên xuống, cửa kính nằm ở phía đông.', 'A room seen from above with a glass window on its east side.') }) },
        { type: 'chain', title: q('Chặn nhiệt trước khi vào', 'Stop heat before it gets in'), items: [
          item(figShade, altShade, q('Nên che nắng từ **bên ngoài**: mành, giàn cây, mái hiên. Rèm trong vẫn đỡ hơn để trống, nhưng nắng đã qua kính rồi.', 'Shade from the **outside**: screens, climbing plants, eaves. An inside curtain beats nothing, but the sun is already past the glass.')),
          item(figLight, q('Mái sáng hắt bớt tia nắng, mái sẫm nóng lên và toả nhiệt xuống dưới.', 'A light roof sends sun rays back; a dark roof heats up and sends heat down.'), q('Mái màu sáng phản xạ nhiều tia nắng nên bớt nóng. Mái bám bụi, xỉn màu thì phản xạ kém dần.', 'A light roof reflects much of the sun and stays cooler. As it gets dusty and dull, it reflects less.')),
          item(figCeil, altCeil, q('Trần chặn tia nhiệt từ mái. Khe không khí và tấm xốp dẫn nhiệt kém, nên nhiệt xuống phòng chậm và ít hơn.', 'A ceiling blocks heat rays from the roof. The air gap and foam conduct poorly, so less heat gets down, and more slowly.'))
        ] },
        { type: 'callout', kind: 'warning', text: q('Con không trèo lên mái để sơn, che hay tưới nước, vì có thể ngã hoặc bị điện giật. Việc trên mái là của thợ và người lớn.', 'Never climb on a roof to paint, cover or water it: you could fall or get an electric shock. Roof work is for builders and adults.') },
        { type: 'chain', title: q('Đưa nhiệt ra ngoài', 'Let heat out'), items: [
          item(figVent, q('Khí mát vào qua cửa thấp, khí nóng ra qua ô thoáng cao.', 'Cool air enters by a low door and hot air leaves by a high vent.'), q('Không khí nóng bay lên, ra ô thoáng ở trên cao. Không khí mát hơn theo cửa thấp vào thay chỗ.', 'Hot air rises and leaves through the high vent. Cooler air comes in through the low door to take its place.')),
          item(figWhen, altWhen, q('Ngoài trời mát hơn trong nhà thì mở cửa. Ngoài trời nóng hơn thì đóng cửa và che nắng.', 'Cooler outside than inside: open the windows. Hotter outside: shut them and block the sun.'))
        ] },
        { type: 'callout', kind: 'myth', text: q('Cứ có gió là mở cửa cho mát? Chưa chắc. Ngoài trời đang nóng hơn thì gió chỉ đưa thêm nhiệt vào nhà.', 'Windy, so open the windows? Not always. If it is hotter outside, the wind only brings more heat in.') },
        { type: 'check', question: mc('p8ma-c2', 'real-world', q('Nhà cô Hà như hình, giữa trưa nóng hầm hập. Tiền chỉ đủ làm một việc. Việc nào giúp được nhiều nhất?', 'Ms Ha’s house in the picture is stifling at midday. She can afford only one job. Which helps the most?'), [
          [q('Treo mành ở hai cửa sổ', 'Hang screens on both windows'), q('Con nhìn hai bên nhà xem cửa sổ có đang bị nắng rọi không.', 'Look at both sides of the house. Is the sun on the windows?')],
          [q('Mở hết cửa lúc giữa trưa', 'Open everything at midday'), q('Con tìm chỗ nắng đang dội thẳng vào. Mở cửa có làm chỗ ấy bớt nóng không?', 'Find the part the sun is beating on. Does opening windows cool that part?')],
          [q('Thuê thợ sơn mái màu sáng', 'Have the roof painted light'), q('Mái là chỗ duy nhất phơi nắng, lại sẫm màu.', 'The roof is the only part in the sun, and it is dark.'), 1]
        ], q('Cây đã che tường và cửa sổ. Nắng trưa dội xuống mái sẫm, nhà lại không có trần. Phải chữa đúng chỗ nhiệt đang vào.', 'Trees already shade the walls and windows. Noon sun beats on a dark roof and there is no ceiling. Fix the place where heat is getting in.'),
          { svg: figTrees, alt: q('Nhà mái tôn sẫm màu, không có trần, hai bên có cây lớn che cửa sổ.', 'A house with a dark tin roof and no ceiling; big trees shade the windows on both sides.') }) },
        { type: 'chain', title: q('Khi trong nhà vẫn nóng', 'When it is still hot inside'), items: [
          item(figFan, altFan, q('Quạt giúp da toả nhiệt và mồ hôi bay hơi nhanh hơn. Người thấy mát, còn không khí trong phòng không mát đi.', 'A fan helps skin lose heat and sweat dry faster. You feel cooler, but the air in the room does not cool down.')),
          item(figAc, q('Phòng đóng kín, điều hoà đặt 27 độ, có quạt chạy cùng.', 'A shut room with the air conditioner at 27 degrees and a fan running.'), q('Bật điều hoà thì đóng kín cửa, đặt 27 °C, thêm quạt. Máy đỡ chạy nhiều mà con vẫn dễ chịu.', 'If you need the air conditioner, shut the room, set 27 °C and add a fan. The machine works less and you still feel fine.'))
        ] },
        { type: 'callout', kind: 'warning', text: q('Trên 40 °C, quạt làm người nóng thêm. Phải tới chỗ mát và uống nước. Ai lả đi hoặc nói lẫn, gọi 115 ngay rồi làm mát cho họ.', 'Above 40 °C a fan heats the body. Go somewhere cool and drink water. If someone faints or is confused, call 115 at once, then cool them.') }
      ] },
      summary: {
        figure: { svg: figSummary, alt: q('Ba việc theo thứ tự: chặn nắng từ ngoài, cản nhiệt ở mái và tường, ngoài mát hơn thì mở cửa.', 'Three jobs in order: stop the sun outside, slow heat at the roof and walls, open up when it is cooler outside.') },
        keyPoints: [
          item(figUnder, altUnder, q('Mái nóng toả tia nhiệt thẳng xuống người.', 'A hot roof sends heat rays straight down.')),
          item(figShade, altShade, q('Che nắng bên ngoài tốt hơn che bên trong.', 'Shade outside beats shade inside.')),
          item(figCeil, altCeil, q('Trần và khe không khí làm nhiệt xuống chậm.', 'A ceiling and an air gap slow the heat.')),
          item(figWhen, altWhen, q('So nhiệt độ trong, ngoài rồi mới mở cửa.', 'Compare inside and outside before you open up.')),
          item(figFan, altFan, q('Quạt làm mát người, không làm mát phòng.', 'A fan cools people, not the room.'))
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Con đã biết ba cách truyền nhiệt. Bài này tìm từng cách ấy trong một ngôi nhà rồi chọn cách chặn.', 'You know three ways heat travels. This lesson finds each of them in a house and chooses how to stop it.') },
          { lesson: 'b8-skin-temperature', note: q('Da toả nhiệt nhờ gió và mồ hôi bay hơi. Vì vậy quạt làm con mát dù phòng vẫn nóng như cũ.', 'Skin loses heat through moving air and drying sweat. That is why a fan cools you although the room stays hot.') }
        ]
      },
      practice: { questions: [
        { id: 'p8ma-p1', type: 'numeric', kind: 'compute',
          prompt: q('Giữa trưa, giả sử mỗi giây một mét vuông mái nhận 800 J từ nắng, một mét vuông tường nhận 160 J. Mái rộng 50 m², tường rộng 25 m². Mỗi giây, cả mái nhận nhiệt gấp mấy lần cả tường?', 'At midday suppose each square metre of roof gets 800 J from the sun every second, and each square metre of wall 160 J. The roof is 50 m², the wall 25 m². How many times the wall’s heat does the roof get?'),
          figure: { svg: figCount, alt: q('Mái 50 mét vuông, mỗi mét vuông nhận 800 J. Tường 25 mét vuông, mỗi mét vuông nhận 160 J.', 'A roof of 50 square metres getting 800 J each, and a wall of 25 square metres getting 160 J each.') },
          answer: 10, tolerance: 0, unit: q('lần', 'times'),
          wrongFeedback: q('Con tính nhiệt cả mái nhận, rồi nhiệt cả tường nhận. Sau đó mới so hai số ấy.', 'Work out the heat for the whole roof, then for the whole wall. Only then compare them.'),
          commonErrors: [
            { value: 5, feedback: q('Con mới so một mét vuông mái với một mét vuông tường. Hai chỗ có rộng bằng nhau không?', 'You compared one square metre with one square metre. Are the two areas equal?') },
            { value: 2, feedback: q('Con mới so diện tích. Mỗi mét vuông mái và tường có nhận nhiệt như nhau không?', 'You compared only the areas. Does each square metre get the same heat?') }
          ],
          explain: q('Mái nhận 800 × 50 = 40 000 J. Tường nhận 160 × 25 = 4 000 J. Mái vừa rộng vừa hứng nắng thẳng, nên giữa trưa cần lo cho mái trước.', 'The roof gets 800 × 50 = 40,000 J and the wall 160 × 25 = 4,000 J. The roof is larger and faces the noon sun, so at midday it comes first.') },
        mc('p8ma-p2', 'find-error', q('Nhà Khoa có tường gạch dày ở phía tây, bị nắng chiếu cả chiều. Khoa nói: “18 giờ nắng tắt. Vậy từ lúc ấy, bức tường này thôi đưa nhiệt vào nhà.” Khoa sai ở đâu?', 'Khoa’s house has a thick brick west wall, in the sun all afternoon. He says: “At 18:00 the sun is gone, so from then on this wall brings no more heat in.” What is wrong?'), [
          [q('Nhiệt vẫn đang dẫn dần qua gạch', 'Heat is still moving through the brick'), q('Mặt ngoài nóng cả buổi, nhiệt cần thời gian mới tới mặt trong.', 'The outer face was hot all afternoon, and heat needs time to reach the inner one.'), 1],
          [q('Gạch tự sinh thêm nhiệt khi trời tối', 'Brick makes its own heat in the dark'), q('Nếu gạch tự sinh nhiệt, bức tường luôn ở trong râm có ấm lên khi trời tối không?', 'If so, would a wall that is always in the shade warm up at night?')],
          [q('Tia nắng còn đọng lại trong lớp gạch', 'Sun rays are still stored in the brick'), q('Gạch hấp thụ tia nắng rồi thì năng lượng ấy còn là tia nữa không?', 'Once brick has absorbed the rays, are they still rays?')]
        ], q('Tường dày nóng lên chậm và nguội cũng chậm. Vì thế phòng phía tây thường nóng tới tối. Che nắng cho tường từ đầu giờ chiều thì tối mới đỡ.', 'A thick wall heats slowly and cools slowly, so west rooms often stay hot into the evening. Shade the wall from early afternoon to have a better evening.'),
          { svg: figWallNight, alt: q('Bức tường gạch dày lúc 18 giờ, Mặt Trời vừa lặn ở phía mặt ngoài.', 'A thick brick wall at 18:00 with the sun just setting on the outer side.') }),
        mc('p8ma-p3', 'explain', q('Tấm bạc phản xạ tia nhiệt rất tốt. Thợ ép tấm bạc sát giữa mái tôn và tấm trần, không chừa khe nào. Trần vẫn nóng. Nhiệt đi từ tôn xuống trần chủ yếu bằng cách nào?', 'Foil reflects heat rays very well. A builder presses foil tightly between the tin roof and the ceiling board with no gap. The ceiling still gets hot. How does heat mainly get from the tin to the ceiling?'), [
          [q('Dẫn nhiệt', 'Conduction'), q('Ba lớp chạm nhau, mà bạc là kim loại.', 'The three layers touch, and foil is a metal.'), 1],
          [q('Đối lưu', 'Convection'), q('Đối lưu cần chất lỏng hoặc chất khí chảy thành dòng. Ở đây có chỗ nào cho không khí không?', 'Convection needs a liquid or gas that flows. Is there any room for air here?')],
          [q('Bức xạ nhiệt', 'Radiation'), q('Tia nhiệt cần một khoảng trống để đi qua. Con tìm khoảng trống ấy trong hình xem.', 'Heat rays need open space to cross. Look for that space in the picture.')]
        ], q('Tấm bạc chỉ có ích khi bên mặt sáng còn một khe không khí. Khi đó nhiệt phải đi qua khe bằng tia nhiệt, và mặt bạc giúp chặn các tia ấy.', 'Foil helps only with an air gap beside its shiny face. Then heat must cross the gap as rays, and the shiny face helps to stop them.'),
          { svg: figFoil, alt: q('Mặt cắt gồm ba lớp ép sát nhau: tôn, tấm bạc và tấm trần.', 'A section through three layers pressed together: tin, foil and ceiling board.') }),
        mc('p8ma-p4', 'connect', q('Lớp 7 con đã học ánh sáng truyền theo đường thẳng. Cửa sổ hướng tây có một mái hiên. Theo hướng hai tia nắng trong hình, mái hiên che được gần hết cửa sổ lúc nào?', 'In grade 7 you learned that light travels in straight lines. A west window has an eave. From the two sun rays in the picture, when does the eave shade nearly the whole window?'), [
          [q('Cả hai lúc', 'At both times'), q('Con đặt thước nghiêng như mũi tên thấp, rồi dời tới mép mái hiên. Tia ấy rơi vào đâu?', 'Tilt a ruler like the lower arrow, then slide it to the edge of the eave. Where does that ray land?')],
          [q('Chỉ lúc 16 giờ', 'Only at 16:00'), q('Tia nắng càng thấp thì càng dễ luồn xuống dưới mái hiên hay càng khó?', 'Is it easier or harder for a low ray to slip under the eave?')],
          [q('Chỉ lúc 13 giờ', 'Only at 13:00'), q('Tia dốc đi qua mép mái hiên rồi rơi xuống dưới cửa sổ.', 'A steep ray passing the edge lands below the window.'), 1]
        ], q('Nắng cao thì mái hiên che tốt. Nắng xế thấp nên luồn vào dưới mái hiên. Cửa hướng tây cần thêm mành buông thẳng xuống hoặc giàn cây.', 'An eave works well against a high sun. A low sun slips in under it. A west window also needs a hanging screen or climbing plants.'),
          { svg: figEave, alt: q('Mái hiên nhô ra trên cửa sổ. Lúc 13 giờ tia nắng dốc, lúc 16 giờ tia nắng thoai thoải.', 'An eave above a window. At 13:00 the ray is steep, at 16:00 it slopes gently.') }),
        { id: 'p8ma-p5', type: 'numeric', kind: 'real-world',
          prompt: q('Đồ thị ghi nhiệt độ một tối hè (số giả sử), mỗi giờ đo một lần. Nhà đang đóng kín cửa. Từ lần đo lúc mấy giờ thì nên mở cửa sổ?', 'The graph shows one summer evening (made-up numbers), measured once an hour. The house is shut. From which hour’s reading should the windows be opened?'),
          figure: { svg: figEvening, alt: q('Đồ thị nhiệt độ từ 17 đến 22 giờ. Đường ngoài trời giảm nhanh, đường trong nhà giảm chậm, hai đường cắt nhau.', 'Temperatures from 17:00 to 22:00. The outside line falls fast, the inside line slowly, and the two lines cross.') },
          answer: 20, tolerance: 0, unit: q('giờ', 'o’clock'),
          wrongFeedback: q('Ở mỗi giờ, con so chấm đỏ với ô xanh. Tìm lần đo đầu tiên mà ngoài trời thấp hơn trong nhà.', 'At each hour compare the red dot with the blue square. Find the first reading where outside is lower.'),
          commonErrors: [
            { value: 18, feedback: q('Lúc ấy nắng đã tắt nhưng ngoài trời là 37 °C. Trong nhà là bao nhiêu?', 'The sun is down, but it is 37 °C outside. What is it inside?') },
            { value: 19, feedback: q('Hai số đã gần nhau. Con đọc kĩ xem bên nào còn cao hơn.', 'The two are close. Read carefully which one is still higher.') },
            { value: 22, feedback: q('Lúc ấy mở cũng mát, nhưng đã có lần đo nào sớm hơn đủ điều kiện chưa?', 'Opening then helps too, but was there an earlier reading that already fits?') }
          ],
          explain: q('Lúc 19 giờ, ngoài trời 35 °C, trong nhà 34 °C nên chưa mở. Đến 20 giờ, ngoài trời 32 °C, trong nhà 33 °C. Con mở cửa từ lúc ấy, chứ không phải ngay khi nắng tắt.', 'At 19:00 it is 35 °C outside and 34 °C inside, so not yet. At 20:00 it is 32 °C outside and 33 °C inside. Open then, not as soon as the sun is gone.') },
        mc('p8ma-p6', 'what-if', q('Tối, trong nhà nóng hơn ngoài trời. Ô thoáng hẹp trên cao và cửa thấp đang mở, khí nóng thoát ra đều. Nếu đóng kín hết cửa thấp thì khí nóng thoát qua ô cao thế nào?', 'In the evening it is hotter inside than outside. A narrow high vent and a low door are open and hot air flows out steadily. What if every low opening is shut?'), [
          [q('Vẫn mạnh như trước', 'As strongly as before'), q('Khí nóng ra bao nhiêu thì cần bấy nhiêu khí khác vào thay. Khí ấy vào lối nào?', 'As much air must come in as goes out. Which way can it come in now?')],
          [q('Yếu đi nhiều', 'Much more weakly'), q('Không còn lối cho khí mát vào thay chỗ.', 'Cool air no longer has a way in to replace it.'), 1],
          [q('Mạnh hơn trước', 'More strongly than before'), q('Con thử nghĩ tới cái chai nước đầy đang dốc ngược. Nước chảy đều hay ọc ạch?', 'Think of a full bottle turned upside down. Does it pour smoothly?')]
        ], q('Muốn có dòng khí thì phải có lối vào và lối ra. Ở nhà ống chỉ có cửa trước, thợ thường mở thêm giếng trời hoặc ô thoáng phía sau.', 'A stream of air needs a way in and a way out. In a narrow house with only a front door, builders often add a light well or a vent at the back.'),
          { svg: figClosed, alt: q('Căn phòng có ô thoáng trên cao đang mở, cửa thấp đã đóng kín.', 'A room with an open high vent and its low door shut.') })
      ] },
      apply: {
        intro: q('Giờ con làm người tư vấn: đọc số đo, tìm chỗ nhiệt đang vào và chọn việc nên làm.', 'Now you are the adviser: read the measurements, find where heat gets in and choose what to do.'),
        questions: [
          mc('p8ma-a1', 'real-world', q('16 giờ, không khí trong phòng Nam là 32 °C. Bảng ghi nhiệt độ mặt ngoài và mặt trong của từng chỗ (số giả sử). Lúc này chỗ nào đưa nhiệt vào phòng mạnh nhất?', 'At 16:00 the air in Nam’s room is 32 °C. The table gives the outer and inner face temperatures of each part (made-up numbers). Which part is heating the room most now?'), [
            [q('Mái và trần nhà', 'The roof and ceiling'), q('Mặt ngoài mái rất nóng. Nhưng mặt nào mới chạm vào không khí trong phòng?', 'The outside of the roof is very hot. But which face touches the air in the room?')],
            [q('Bức tường phía tây', 'The west wall'), q('Mặt trong của tường nóng hơn không khí trong phòng tới 9 °C.', 'Its inner face is 9 °C hotter than the air in the room.'), 1],
            [q('Cửa sổ phía bắc', 'The north window'), q('Con so mặt trong của cửa sổ với không khí trong phòng, rồi so với hai chỗ kia.', 'Compare its inner face with the air in the room, then with the other two parts.')]
          ], q('Mái nóng 62 °C nhưng trần đã cản lại, mặt trong chỉ còn 33 °C. Muốn biết nhiệt vào từ đâu, con xem mặt phía trong. Việc nên làm trước là che nắng cho tường tây.', 'The roof is at 62 °C, but the ceiling holds the heat back and its inner face is only 33 °C. To see where heat comes in, look at the inner faces. Shade the west wall first.'),
            { svg: figFaces, alt: q('Bảng nhiệt độ ngoài và trong. Mái và trần 62 và 33. Tường tây 50 và 41. Cửa sổ bắc 36 và 34.', 'A table of outer and inner temperatures. Roof and ceiling 62 and 33. West wall 50 and 41. North window 36 and 34.') }),
          mc('p8ma-a2', 'real-world', q('Hai nhà giống nhau, chỉ khác màu mái, đo giữa trưa vào hai hôm khác nhau. Số trên mái là ngoài trời, số trong nhà ở dưới (giả sử). Theo các số này, nhà nào cản nóng tốt hơn?', 'Two houses differ only in roof colour and were measured at midday on two different days. The number above is outdoors, the one inside is indoors (made up). By these numbers, which keeps heat out better?'), [
            [q('Nhà mái sáng', 'The one with the light roof'), q('Hôm ngoài trời nóng hơn hẳn mà trong nhà vẫn thấp hơn bên ngoài 4 °C.', 'On a much hotter day it still stayed 4 °C below the outdoors.'), 1],
            [q('Nhà mái sẫm', 'The one with the dark roof'), q('Trong nhà ấy đúng là 33 °C. Nhưng hôm đó ngoài trời bao nhiêu độ?', 'It is 33 °C in there, true. But how hot was it outside that day?')],
            [q('Hai nhà như nhau', 'Both are the same'), q('Con thử lấy số trong nhà so với số ngoài trời của chính hôm đó.', 'Compare each indoor number with the outdoor number of the same day.')]
          ], q('Nhà mái sáng thấp hơn ngoài trời 4 °C, nhà mái sẫm lại cao hơn ngoài trời 1 °C. Muốn chắc hơn, con đo cả hai nhà cùng một lúc, trong nhiều ngày.', 'The light-roofed house was 4 °C below the outdoors, the dark-roofed one 1 °C above. To be surer, measure both at the same time, on several days.'),
            { svg: figTwo, alt: q('Bên trái mái sáng, ngoài trời 38 độ, trong nhà 34 độ. Bên phải mái sẫm, ngoài trời 32 độ, trong nhà 33 độ.', 'Left, light roof: 38 degrees outdoors, 34 indoors. Right, dark roof: 32 degrees outdoors, 33 indoors.') }),
          { id: 'p8ma-a3', type: 'open', kind: 'explain',
            prompt: q('Trưa đợt nắng nóng, con sang thăm ông. Phòng ông 41 °C, ngoài trời 42 °C, cửa sổ mở toang, quạt thổi thẳng vào người. Ông tỉnh táo, bảo: “Có gió là được rồi.” Con nên làm gì?', 'At noon in a heatwave you visit your grandfather. His room is 41 °C, it is 42 °C outside, the window is wide open and a fan blows on him. He is alert and says, “A breeze is enough.” What should you do?'),
            figure: { svg: figGrandpa, alt: q('Phòng ông 41 độ, ngoài trời 42 độ, cửa sổ mở, quạt thổi vào người.', 'Grandfather’s room at 41 degrees, 42 degrees outside, the window open and a fan blowing at him.') },
            points: [
              q('Đóng cửa sổ, che nắng, tắt quạt. Ngoài trời nóng hơn, còn quạt làm ông nóng thêm.', 'Shut and shade the window, turn off the fan. It is hotter outside, and the fan heats him.'),
              q('Báo người lớn, đưa ông tới chỗ mát hoặc phòng có điều hoà, cho ông uống nước.', 'Tell an adult, take him to a cool or air-conditioned place and give him water.'),
              q('Nếu ông lả đi hoặc nói lẫn thì gọi 115 ngay, rồi làm mát cho ông trong lúc chờ.', 'If he faints or gets confused, call 115 at once, then cool him while waiting.')
            ],
            model: q('Ngoài trời 42 °C, nóng hơn trong phòng, nên con đóng cửa sổ và kéo rèm. Phòng đã trên 40 °C nên con tắt quạt. Con gọi bố mẹ sang đưa ông tới phòng có điều hoà, rót nước cho ông. Con ở cạnh ông. Nếu ông chóng mặt, nói lẫn hay lả đi thì con gọi 115 ngay.', 'It is 42 °C outside, hotter than the room, so I shut the window and draw the curtain. The room is above 40 °C, so I turn the fan off. I call my parents to take him to an air-conditioned room and give him water. I stay with him. If he gets dizzy, confused or faint, I call 115 at once.'),
            explain: q('Che nắng và thông gió có giới hạn. Trong đợt nắng nóng gay gắt, bật điều hoà hoặc tới nơi mát là việc cần làm, không phải lãng phí. Người già và trẻ nhỏ cần được để ý nhiều hơn.', 'Shade and airflow have limits. In an extreme heatwave, using an air conditioner or going somewhere cool is necessary, not a waste. Older people and small children need extra care.') }
        ],
        mission: q('Con xin một nhiệt kế đo phòng. Trong một ngày nắng, con ghi nhiệt độ trong nhà và ở chỗ râm ngoài hiên vào 7 giờ, 13 giờ, 17 giờ và 20 giờ. Đánh dấu những lúc ngoài hiên mát hơn trong nhà, rồi rủ bố mẹ mở cửa vào các lúc ấy. Con không để nhiệt kế ngoài nắng và không trèo cao.', 'Ask for a room thermometer. On a sunny day, write down the temperature inside and in the shade outside at 7:00, 13:00, 17:00 and 20:00. Mark the times when it is cooler outside, and open the windows with your parents then. Do not leave the thermometer in the sun and do not climb.')
      },
      review: { cards: [
        { id: 'p8ma-r1', front: q('Nhiệt từ mái tôn nóng xuống tới người ở dưới chủ yếu bằng cách nào?', 'How does heat mainly get from a hot tin roof to a person below?'), back: q('Bằng bức xạ nhiệt. Tia nhiệt đi thẳng xuống, còn không khí nóng nhẹ hơn nên nằm lại sát mái.', 'By radiation. Heat rays go straight down, while hot air is lighter and stays under the roof.') },
        { id: 'p8ma-r2', front: q('Vì sao che nắng bên ngoài cửa kính tốt hơn che bên trong?', 'Why is shade outside a window better than inside?'), back: q('Che ngoài chặn nắng trước khi qua kính. Che trong thì nắng đã vào phòng, làm rèm nóng lên và toả nhiệt ra phòng.', 'Outside shade stops the sun before the glass. Inside, the sun has already come in; it heats the curtain, which heats the room.') },
        { id: 'p8ma-r3', front: q('Khi nào nên mở cửa sổ cho nhà mát?', 'When should you open windows to cool the house?'), back: q('Khi ngoài trời mát hơn trong nhà. Ngoài trời nóng hơn thì đóng cửa và che nắng.', 'When it is cooler outside than inside. If it is hotter outside, shut them and block the sun.') },
        { id: 'p8ma-r4', front: q('Vì sao phòng nên có cả cửa thấp và ô thoáng trên cao?', 'Why should a room have both a low opening and a high vent?'), back: q('Không khí nóng bay lên, ra ô cao. Không khí mát hơn vào cửa thấp thay chỗ. Cần đủ lối vào và lối ra.', 'Hot air rises and leaves by the high vent; cooler air comes in low to replace it. You need a way in and a way out.') },
        { id: 'p8ma-r5', front: q('Quạt làm mát gì, và khi nào không nên trông vào quạt?', 'What does a fan cool, and when should you not rely on it?'), back: q('Quạt làm mát người, không làm mát phòng. Trên 40 °C, quạt làm người nóng thêm, phải tới chỗ mát.', 'A fan cools people, not the room. Above 40 °C it heats the body, so go somewhere cool.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
