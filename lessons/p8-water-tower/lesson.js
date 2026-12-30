/* KHTN 8, Chương III, Bài 16: áp suất chất lỏng; bình thông nhau, bể nước trên cao, đài nước và nước yếu trong nhà.
 * Scope, terms and order checked against the grade-8 topic; no text, exercise or number set copied. All pictures are our own SVG.
 * The school book gives liquid pressure without a formula; p = d·h uses d (specific weight) as in lesson p8-buoyancy.
 * Sources, read 2026-12-26:
 * - P = hρg; it depends on depth and density, not on the shape of the container or the size of a lake: OpenStax, College Physics 2e, 11.4,
 *   https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid
 * - Equal pressure at equal height only within one connected body of the same still fluid; two liquids are worked out separately: Penn State (J. Cimbala),
 *   https://www.me.psu.edu/cimbala/Learning/Fluid/Hydrostatics/hydrostatics.htm
 * - Connected vessels settle to one level whatever their shape and volume: https://en.wikipedia.org/wiki/Communicating_vessels
 * - Water towers: about 40 m is a standard height, 30 m gives roughly 300 kPa, the level falls by day and pumps refill it at night, the tower keeps
 *   supplying in a power cut but not for long without refilling: https://en.wikipedia.org/wiki/Water_tower
 * - Pumps can run at night, pressure stays up when pumps are out of service, pressure can be too high for pipes and appliances at low places:
 *   Practical Engineering (G. Hillhouse, civil engineer), https://practical.engineering/blog/2019/3/9/how-water-towers-work
 * - Friction loss grows with pipe length and flow and is larger in narrow pipes: https://en.wikipedia.org/wiki/Friction_loss
 * - Builders' tube level: open both ends, no bubbles, no kinks, wait until the water settles: JLC,
 *   https://www.jlconline.com/tools/making-and-using-a-water-level_o
 * - The bend under a sink holds water that blocks sewer gas; it can dry out, then run water: South Davis Sewer District (US),
 *   https://www.sdsdut.gov/what-s-that-smell-understanding-sewer-odors-and-p-traps
 * - One weak fixture points to a local clog (aerator), weak everywhere to valves or supply; deposits narrow pipes: Bob Vila,
 *   https://www.bobvila.com/articles/what-causes-low-water-pressure/
 * - Cover all water containers so that mosquitoes cannot lay eggs: Dr Nguyễn Bá Đăng, Vietnam General Department of Preventive Medicine, quoted by VnExpress,
 *   https://vnexpress.net/nhung-dich-benh-mua-he-thuong-gap-3404799.html
 * - Controlling access to water, for example by covering wells, prevents drowning: WHO, https://www.who.int/news-room/fact-sheets/detail/drowning
 * All house heights, pressures and vessel sizes in the questions and the game are invented ("giả sử"). d of water = 10 000 N/m³ (g about 10 N/kg). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;
  var S = KL.svg, D = KL.widgets['p8-water-tower/water-lab'].model.draw;
  var line = D.line, rect = D.rect, water = D.water, dot = D.dot, lab = D.lab, dash = D.dash, valve = D.valve, tap = D.tap, joined = D.joined, arrow = S.arrow, card = S.card;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#0f766e', WATER = '#7dd3fc', WALL = '#fef3c7';
  function q(vi, en) { return { vi: vi, en: en }; }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function item(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function each(xs, f) { return xs.map(f).join(''); }
  function pipe(d) { return line(d, INK, 13) + line(d, WATER, 7); }
  function drops(x, y) { return each([0, 18, 36], function (k) { return line('M' + x + ',' + (y + k) + ' v6', BLUE, 5); }); }
  /** An open tank: (x, y) = top left, water starts 'gap' below the rim. */
  function tank(x, y, w, h, gap) { return water(x, y + gap, w, h - gap, 'water') + line('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, INK, 4); }

  /* ---------- hook ---------- */
  var figHook = card(rect(60, 92, 280, 160, WALL, INK, 4) + line('M60,146 H340 M60,200 H340', INK, 3) + pipe('M110,78 V112 H262') + rect(74, 34, 72, 44, WATER, INK, 5) + tap(262, 112) + drops(276, 126) +
    lab(236, 50, 'Bể trên mái', 'Roof tank') + '<g>' + dot(312, 118, 9, '#fcd9b6') + line('M312,128 V144', INK, 5) + '</g>' + same(90, 181, '2') + same(90, 235, '1') + line('M20,252 H380', GREY, 4), 268);

  /* ---------- connected vessels ---------- */
  var figPush = card(joined({ a: { x: 110, w: 60, up: 0, h: 120 }, b: { x: 290, w: 60, up: 0, h: 60 } }, false) + arrow(150, 190, 184, 190, RED, 6) + arrow(238, 190, 218, 190, BLUE, 4) + lab(110, 240, 'Sâu hơn', 'Deeper') + lab(290, 240, 'Nông hơn', 'Shallower'), 276);
  var figLevel = card('<rect x="60" y="176" width="290" height="20" fill="' + WATER + '"/>' + water(60, 84, 80, 92, 'water') + water(196, 84, 18, 92, 'water') + '<path class="slant" d="M268,176 L302,84 H352 L318,176 Z" fill="' + WATER + '"/>' +
    line('M60,40 V196 H350 V176 H318 L368,40 M140,40 V176 H196 V40 M214,40 V176 H268 L318,40', INK, 4) + dash('M20,84 H384', RED) + lab(200, 226, 'Cùng một mực nước', 'One water level'), 262);
  function utube(l, r, extra) { return water(110, l, 50, 190 - l, 'left') + water(240, r, 50, 190 - r, 'right') + '<rect x="110" y="160" width="180" height="40" fill="' + WATER + '"/>' + line('M110,40 V200 H290 V40 M160,40 V160 H240 V40', INK, 4) + (extra || ''); }
  var figRules = card(utube(96, 96) + dash('M84,96 H316', RED) + arrow(135, 34, 135, 84, GREY, 4) + arrow(265, 34, 265, 84, GREY, 4) + lab(200, 24, 'Không khí', 'Air') + lab(200, 230, 'Đứng yên, cùng chất lỏng', 'At rest, one liquid'), 264);

  /* ---------- uses ---------- */
  var figBuilder = card(rect(24, 64, 52, 142, '#fed7aa', INK, 3) + rect(324, 64, 52, 142, '#fed7aa', INK, 3) + line('M96,72 V150 C96,214 304,214 304,150 V72', INK, 15) + line('M96,75 V150 C96,214 304,214 304,150 V75', '#f8fafc', 10) + line('M96,96 V150 C96,214 304,214 304,150 V96', WATER, 10) +
    line('M30,96 H70 M330,96 H370', RED, 5) + dash('M112,96 H288', RED) + lab(200, 34, 'Hai vạch ngang nhau', 'Two level marks') + lab(200, 142, 'Ống trong', 'Clear tube'), 224);
  function trap(x, wet) {   // the bend: down, U, across to the wall
    var d = 'M' + x + ',66 V146 A32,32 0 0 0 ' + (x + 64) + ',146 V118 H' + (x + 150);
    return line(d, INK, 27) + line(d, '#f8fafc', 20) + (wet ? line('M' + x + ',128 V146 A32,32 0 0 0 ' + (x + 64) + ',146 V128', WATER, 20) : '');
  }
  var figTrap = card('<path d="M52,26 H188 L164,62 H76 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + trap(120, true) + each([258, 288, 318], function (x) { return line('M' + x + ',100 q-8,-7 0,-14 q8,-7 0,-14', '#65a30d', 4); }) + arrow(330, 118, 276, 118, '#65a30d', 4) + lab(300, 24, 'Mùi cống', 'Drain smell') + lab(152, 212, 'Nước chặn ở đây', 'Water blocks it here'), 248);

  /* ---------- pressure at a tap ---------- */
  var figRule = card(tank(40, 34, 90, 50, 10) + pipe('M85,84 V204 H182') + tap(182, 204) + dash('M136,44 H244') + dash('M208,204 H244') + arrow(230, 48, 230, 200, RED, 5) + same(250, 132, 'h', RED) + same(330, 132, 'p = d · h', BLUE) + lab(312, 54, 'Mặt nước', 'Water surface') + lab(300, 212, 'Vòi', 'Tap'), 246);
  var figThree = card(tank(30, 26, 70, 42, 8) + pipe('M65,68 V184 H122') + tap(122, 184) + arrow(154, 36, 154, 182, RED, 5) + dash('M104,34 H162') + same(190, 116, '3 m', RED) + lab(302, 90, '3 × 10 000', '3 × 10,000', BLUE) + lab(302, 150, '= 30 000 Pa', '= 30,000 Pa', BLUE), 226);

  /* ---------- from the pump to the tap ---------- */
  var figHome = card(rect(150, 84, 180, 130, WALL, INK, 4) + line('M150,150 H330', INK, 3) + tank(196, 30, 84, 44, 10) + line('M196,30 H280', INK, 6) + pipe('M90,180 V20 H214 V34') + dot(90, 206, 20, '#fecaca') + same(90, 214, 'M') + pipe('M250,74 V126 H290') + pipe('M250,126 V188 H290') + tap(290, 126) + tap(290, 188) + arrow(62, 176, 62, 96, RED, 5) + line('M20,230 H380', GREY, 4) + lab(90, 256, 'Bơm đẩy lên', 'Pump lifts') + lab(270, 256, 'Nước tự xuống', 'Water comes down'), 292);
  var figTower = card(line('M60,84 L44,206 M116,84 L132,206 M50,160 L124,120 M126,160 L52,120', INK, 4) + '<path d="M34,40 H142 V70 L112,86 H64 L34,70 Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="3"/>' + pipe('M88,86 V218 H352') + each([216, 296], function (x) { return '<path d="M' + x + ',206 V150 L' + (x + 32) + ',122 L' + (x + 64) + ',150 V206 Z" fill="' + WALL + '" stroke="' + INK + '" stroke-width="3"/>'; }) +
    lab(260, 40, 'Đài nước', 'Water tower') + lab(270, 90, 'cao chừng 40 m', 'about 40 m high') + lab(200, 248, 'Cả khu dùng chung', 'It serves the whole area'), 284);

  /* ---------- while the water runs ---------- */
  function tube(y, w, n) { return line('M30,' + y + ' H370', INK, w + 6) + line('M30,' + y + ' H370', WATER, w) + (n ? arrow(60, y, 60 + n, y, BLUE, 5) : ''); }
  var figWall = card(tube(86, 44, 250) + tube(164, 14, 80) + lab(200, 26, 'Ống rộng', 'Wide pipe') + lab(200, 206, 'Ống hẹp', 'Narrow pipe'), 242);
  var figShare = card(pipe('M28,110 H180') + pipe('M180,110 V52 H290') + pipe('M180,110 V190 H290') + tap(290, 52) + tap(290, 190) + drops(304, 68) + drops(304, 206) + arrow(40, 84, 128, 84, BLUE, 5) + lab(96, 146, 'Ống chung', 'Shared pipe') + lab(334, 136, 'Cùng mở', 'Both on'), 264);

  /* ---------- summary ---------- */
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  var figSummary = card(box(12, 12, 376, 62, '#e0f2fe', BLUE) + lab(200, 38, 'Mặt nước cao hơn vòi', 'Surface above the tap') + arrow(200, 78, 200, 104, INK, 4) + box(12, 110, 376, 62, '#fee2e2', RED) + lab(200, 136, 'Vòi khoá: p = d · h', 'Tap shut: p = d · h') + arrow(200, 176, 200, 202, INK, 4) +
    box(12, 208, 376, 62, '#fef3c7', '#d97706') + lab(200, 234, 'Vòi mở: ống làm mất bớt', 'Tap open: pipes lose some'), 282);

  /* ---------- questions ---------- */
  var figPot = card('<path d="M120,52 V200 H270 V52" fill="#f1f5f9" stroke="' + INK + '" stroke-width="4"/>' + line('M270,170 L336,112', INK, 22) + line('M272,168 L338,110', '#f1f5f9', 14) + line('M120,90 q-52,6 -52,48 q0,44 52,40', INK, 9) + dash('M20,200 H384') + arrow(28, 196, 28, 56, GREY, 4) + dash('M20,52 H112') + arrow(366, 196, 366, 114, GREY, 4) + dash('M346,111 H380') + same(64, 40, '20 cm') + same(350, 90, '12 cm') + same(195, 136, '?', RED), 216);
  var figFar = card('<path d="M14,84 H70 V54 H14 Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="3"/>' + line('M22,86 V194 M62,86 V194', INK, 4) + pipe('M42,86 V206 H372') + pipe('M132,206 V176') + pipe('M350,206 V176') + dot(132, 172, 10, '#fecaca') + dot(350, 172, 10, '#fecaca') + each([98, 316], function (x) { return '<path d="M' + x + ',146 V112 L' + (x + 34) + ',86 L' + (x + 68) + ',112 V146 Z" fill="' + WALL + '" stroke="' + INK + '" stroke-width="3"/>'; }) + same(132, 136, 'A') + same(350, 136, 'B') + same(132, 244, '200 m') + same(346, 244, '2 km') + lab(120, 40, 'Đài nước', 'Tower', null, 'start'), 262);
  var figTwo = card(water(50, 64, 120, 100, 'left') + line('M50,30 V164 H170 V30', INK, 4) + water(270, 124, 40, 40, 'right') + line('M270,30 V164 H310 V30', INK, 4) + line('M110,166 V190 H290 V166', INK, 13) + line('M110,164 V190 H290 V164', WATER, 7) + valve(200, 190, false) + same(110, 122, '20 cm') + same(350, 150, '8 cm') + same(110, 226, '30 cm²') + same(290, 226, '10 cm²'), 246);
  function plug(x, y) { return rect(x - 11, y - 12, 22, 20, '#dc2626', INK, 3); }
  var figPlug = card(rect(20, 34, 50, 160, '#fed7aa', INK, 3) + rect(330, 34, 50, 160, '#fed7aa', INK, 3) + rect(168, 96, 64, 98, '#e2e8f0', INK, 3) + line('M92,62 V170 C92,224 308,224 308,170 V62', INK, 15) + line('M92,62 V170 C92,224 308,224 308,170 V62', '#f8fafc', 10) + line('M92,88 V170 C92,224 308,224 308,170 V116', WATER, 10) + plug(92, 56) + plug(308, 56) + line('M28,88 H62 M338,116 H372', RED, 5) + lab(200, 46, 'Góc nhà', 'Corner'), 226);
  var figOil = card(utube(110, 110, dash('M84,110 H316', GREY)) + '<path d="M322,22 h48 v38 h-48 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + line('M320,44 Q284,44 268,72', '#ca8a04', 6) + lab(346, 92, 'Dầu ăn', 'Oil') + lab(200, 226, 'Nước', 'Water'), 262);
  var figFloor = card(rect(90, 50, 180, 182, WALL, INK, 4) + line('M90,110 H270 M90,170 H270', INK, 3) + water(140, 32.5, 80, 15.5, 'water') + line('M140,20 V48 H220 V20', INK, 4) + pipe('M180,54 V64 H226') + tap(226, 64) + dash('M250,64 H316') + arrow(306, 228, 306, 68, GREY, 4) + same(342, 152, '8 m') + line('M20,232 H384', GREY, 4) + same(64, 140, '?', RED) + arrow(40, 228, 40, 35, RED, 4) + dash('M36,32.5 H134', RED), 246);
  var figHalf = card(water(60, 32, 130, 15, 'water') + line('M60,22 V47 H190 V22', INK, 4) + pipe('M125,47 V212 H214') + tap(214, 212) + arrow(250, 210, 250, 51, GREY, 4) + dash('M196,47 H262') + dash('M196,32 H262') + line('M214,32 V47', BLUE, 5) + same(290, 138, '11 m') + same(292, 46, '1 m'), 238);
  var figHigh = card(rect(110, 54, 120, 178, '#e2e8f0', INK, 3) + each([80, 106, 132, 158, 184, 210], function (y) { return line('M126,' + y + ' H214', '#94a3b8', 6); }) + tank(140, 18, 60, 30, 7) + pipe('M250,30 V218') + line('M202,30 H250', INK, 6) + arrow(286, 226, 286, 30, GREY, 4) + same(338, 134, '100 m') + line('M20,232 H384', GREY, 4) + lab(54, 190, 'Tầng 1', 'Floor 1') + line('M250,218 H232', INK, 7), 262);
  var figGauge = card(rect(110, 40, 150, 150, '#64748b', INK, 8) + line('M262,150 H290 V46', INK, 13) + line('M262,150 H290 V46', '#f8fafc', 7) + line('M90,190 H384', GREY, 4) + arrow(330, 154, 330, 186, RED, 4) + arrow(330, 186, 330, 154, RED, 4) + dash('M300,150 H344') + same(330, 218, '20 cm') + lab(62, 100, 'Bể đục', 'Tank') + lab(345, 80, 'Ống', 'Tube'), 236);
  var figMeter = card(lab(188, 34, 'Khoá', 'Shut') + lab(318, 34, 'Mở', 'Open') + rect(12, 72, 376, 62, '#fef2f2', RED, 8) + lab(70, 98, 'Nhà Tú', 'Tu') + lab(188, 98, '60 000 Pa', '60,000 Pa') + lab(318, 98, '8 000 Pa', '8,000 Pa', RED) + rect(12, 146, 376, 62, '#f0fdf4', GREEN, 8) + lab(70, 172, 'Nhà bên', 'Next door') + lab(188, 172, '60 000 Pa', '60,000 Pa') + lab(318, 172, '45 000 Pa', '45,000 Pa', GREEN), 222);
  var figShower = card(pipe('M24,60 H330') + pipe('M110,60 V104') + pipe('M284,60 V104') + '<path d="M80,104 H140 L150,124 H70 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + tap(284, 104) + each([84, 110, 136], function (x) { return line('M' + x + ',134 v7', BLUE, 4); }) + line('M298,120 V176', WATER, 11) + rect(256, 178, 86, 18, '#e2e8f0', INK, 4) + lab(110, 192, 'Vòi sen: yếu', 'Shower: weak') + lab(296, 224, 'Vòi rửa: mạnh', 'Basin: strong') + lab(200, 26, 'Nước từ bể xuống', 'From the tank'), 262);

  function mc(id, kind, prompt, options, explain, figure) {   // the right option has a third item
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var x = { text: o[0], feedback: o[1] }; if (o[2]) x.correct = true; return x; }) };
    if (figure) out.figure = figure;
    return out;
  }
  var altLevel = q('Ba bình rộng, hẹp và nghiêng nối nhau ở đáy, mặt nước cùng nằm trên một đường ngang.', 'A wide, a narrow and a slanted vessel joined at the bottom, all with the water surface on one level line.');
  var altRules = q('Ống chữ U chứa nước, hai đầu hở ra không khí, hai mặt nước ngang nhau.', 'A U-shaped tube of water open to the air at both ends, with the two surfaces level.');
  var altRule = q('Bể nước nối xuống một vòi. Mũi tên h đi thẳng đứng từ mặt nước xuống ngang vòi.', 'A tank piped down to a tap. Arrow h runs straight down from the water surface to the height of the tap.');
  var altHome = q('Máy bơm dưới đất đẩy nước lên bể trên mái, từ bể nước chảy xuống các vòi trong nhà.', 'A pump on the ground lifts water to a roof tank; from the tank water comes down to the taps.');
  var altWall = q('Ống rộng có mũi tên nước dài, ống hẹp có mũi tên nước ngắn.', 'A wide pipe has a long water arrow, a narrow pipe a short one.');

  KL.registerLesson({
    id: 'p8-water-tower', version: 1, minutes: 28,
    summary: q('Nước từ bể trên mái xuống được mọi vòi mà không cần bơm. Cái gì đẩy nước đi, và vì sao có vòi vẫn chảy yếu?', 'Water from a roof tank reaches every tap without a pump. What pushes it, and why do some taps still run weakly?'),
    terms: [q('bình thông nhau', 'connected vessels'), q('áp suất chất lỏng', 'liquid pressure'), q('trọng lượng riêng (d)', 'specific weight (d)'), q('mặt thoáng', 'free surface'), q('đài nước', 'water tower')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Anh Bu Lông', verified: '2026-12-26', title: q('Vì sao nước từ tháp tự chảy về nhà?', 'Why does water from a tower reach homes by itself?'), url: 'https://www.youtube.com/watch?v=X2_rw3H_gew' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-26', title: q('Áp suất chất lỏng và bình thông nhau, bài giảng lớp 8', 'Liquid pressure and connected vessels, a grade 8 lesson'), url: 'https://www.youtube.com/watch?v=bPZJHpn6Tj0' },
      { kind: 'video', lang: 'en', source: 'Practical Engineering', verified: '2026-12-26', title: q('Đài nước hoạt động thế nào (tiếng Anh)', 'How Water Towers Work'), url: 'https://www.youtube.com/watch?v=yZwfcMSDBHs' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà bác Tám có bể nước 500 lít đặt ngay trên mái. Vòi sen tầng ba, sát dưới mái, chảy rất yếu dù bể luôn đầy và ống vẫn thông. Thợ đưa ra hai cách sửa.', 'Mr Tam has a 500 litre tank right on his roof. The shower on the third floor, just under the roof, runs very weakly although the tank is always full and the pipe is clear. The plumber offers two ways to fix it.'),
        figure: { svg: figHook, alt: q('Ngôi nhà ba tầng có bể trên mái, vòi sen tầng ba ở ngay dưới bể chỉ nhỏ giọt.', 'A three-storey house with a roof tank; the third-floor shower just below the tank only drips.') },
        prompt: q('Cách nào làm vòi sen chảy mạnh hơn?', 'Which one makes the shower run more strongly?'),
        options: [{ text: q('Đổi sang bể 1 000 lít, mặt nước vẫn cao như cũ', 'Change to a 1,000 litre tank with the surface at the same height') }, { text: q('Giữ bể cũ, kê cả bể cao thêm 2 m', 'Keep the old tank and raise it by 2 m') }, { text: q('Hai cách giúp như nhau', 'Both help equally') }],
        answer: 1,
        reveal: q('Kê bể cao thêm mới có ích. Nước ở vòi bị ép mạnh hay yếu là do mặt nước cao hơn vòi bao nhiêu. Bể to chứa được nhiều nước hơn, dùng lâu hết hơn, nhưng không ép mạnh hơn.', 'Raising the tank helps. How hard the water is pressed at the tap depends on how far the water surface is above it. A big tank holds more and lasts longer, but does not press harder.')
      },
      explore: {
        intro: q('Có hai trò, mọi số đều là giả sử. **Mở khoá, nước chảy đâu?**: con so hai mặt nước. **Vòi nào bị ép mạnh hơn?**: con đọc độ cao rồi so hai vòi. Mỗi câu chỉ tính lần đoán đầu tiên.', 'There are two games with made-up numbers. **Open the valve: which way?**: compare two water surfaces. **Which tap is pressed harder?**: read the heights, then compare two taps. Only the first guess of each one counts.'),
        widget: 'p8-water-tower/water-lab',
        tasks: [
          { id: 'p8wt-t1', auto: true, text: q('Trò Mở khoá, nước chảy đâu?: đoán đúng ngay lần đầu 4 cặp.', 'Open the valve: which way?: guess 4 pairs right the first time.') },
          { id: 'p8wt-t2', auto: true, text: q('Trò Vòi nào bị ép mạnh hơn?: đoán đúng ngay lần đầu 4 cặp.', 'Which tap is pressed harder?: guess 4 pairs right the first time.') },
          { id: 'p8wt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao chỉ nhìn bể to hay nhỏ thì chưa biết vòi nào bị ép mạnh?', 'Answer for yourself, then tick: why can the size of a tank alone not tell you which tap is pressed harder?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Nước trong bình thông nhau', 'Water in connected vessels'), items: [
          item(figPush, q('Hai bình nối nhau. Bên nước sâu có mũi tên đẩy lớn hơn bên nước nông.', 'Two joined vessels. The push arrow from the deep side is bigger than from the shallow side.'), q('**Bình thông nhau** là các bình nối nhau ở đáy. Bên có mặt nước cao hơn sẽ đẩy nước sang bên kia.', '**Connected vessels** are joined at the bottom. The side with the higher surface pushes water across.')),
          item(figLevel, altLevel, q('Khi hai mặt nước ngang nhau, hai bên đẩy bằng nhau nên nước đứng yên. Bình to, nhỏ hay nghiêng đều vậy.', 'When the surfaces are level, both sides push equally and the water rests. Wide, narrow or slanted makes no difference.')),
          item(figRules, altRules, q('Cần đủ ba điều: nước đã đứng yên, các nhánh chứa cùng một chất lỏng, mặt nước cùng thông với không khí.', 'Three things are needed: the water is at rest, all arms hold the same liquid, and the surfaces are open to the same air.'))
        ] },
        { type: 'check', question: mc('p8wt-c1', 'predict', q('Ấm cao 20 cm nhưng miệng vòi chỉ cao 12 cm. Con rót nước từ từ vào ấm. Mặt nước trong ấm lên cao nhất tới đâu?', 'A pot is 20 cm tall but its spout opens at 12 cm. You pour water in slowly. How high can the water in the pot get?'), [
          [q('Ngang miệng ấm', 'Level with the rim'), q('Lúc đó nước trong vòi sẽ ở đâu, mà miệng vòi thì hở?', 'Where would the water in the open spout be then?')],
          [q('Ngang miệng vòi', 'Level with the spout'), q('Ấm và vòi là hai bình thông nhau.', 'The pot and its spout are connected vessels.'), 1],
          [q('Ở giữa hai mức ấy', 'Between the two'), q('Con vẽ mực nước ấy sang phía vòi xem sao.', 'Draw that level across to the spout and see.')]
        ], q('Nước trong vòi luôn ngang với nước trong ấm. Tới miệng vòi, nước bắt đầu tràn ra. Vì vậy người ta làm vòi ấm cao gần bằng miệng ấm.', 'Water in the spout is always level with water in the pot. At the spout opening it starts to spill out. That is why spouts are made almost as high as the rim.'),
          { svg: figPot, alt: q('Cái ấm cao 20 cm, miệng vòi ở độ cao 12 cm, mặt nước bên trong chưa biết.', 'A pot 20 cm tall with the spout opening at 12 cm; the water level inside is unknown.') }) },
        { type: 'chain', title: q('Hai mẹo nhờ nước ngang nhau', 'Two tricks that use level water'), items: [
          item(figBuilder, q('Ống nhựa trong chứa nước, hai đầu hở áp vào hai cột. Hai vạch đỏ ngang nhau.', 'A clear tube of water with open ends held against two posts. The two red marks are level.'), q('Thợ xây đổ nước vào ống nhựa trong, đuổi hết bọt khí, để hở hai đầu. Nước lặng thì vạch hai dấu.', 'Builders fill a clear tube with water, remove the bubbles and keep both ends open. When the water is still, they mark two equal heights.')),
          item(figTrap, q('Ống cong dưới bồn rửa giữ lại nước, chặn mùi cống đi lên.', 'The bent pipe under a sink holds water that blocks drain smell.'), q('Ống dưới bồn rửa uốn cong để giữ lại ít nước chặn mùi cống. Lâu không dùng, nước khô đi thì có mùi.', 'The pipe under a sink is bent to keep some water, which blocks drain smell. Unused for long, it dries out and smells.'))
        ] },
        { type: 'chain', title: q('Áp suất ở một vòi đang khoá', 'Pressure at a shut tap'), items: [
          item(figRule, altRule, q('**p = d · h**. d là trọng lượng riêng, h đo **thẳng đứng** từ mặt nước xuống vòi, p tính bằng Pa.', '**p = d · h**. d is the specific weight, h goes **straight down** from the water surface to the tap, p is in Pa.')),
          item(figThree, q('Mặt nước cao hơn vòi 3 m thì áp suất là 30 000 Pa.', 'With the surface 3 m above the tap the pressure is 30,000 Pa.'), q('Nước có d khoảng 10 000 N/m³. Mặt nước cứ cao thêm 1 m thì vòi bị ép thêm khoảng 10 000 Pa.', 'Water has d of about 10,000 N/m³. Each metre of surface above the tap adds about 10,000 Pa at the tap.'))
        ] },
        { type: 'callout', kind: 'tip', text: q('Sách học của con có thể chỉ nói càng sâu áp suất càng lớn. Công thức này cho biết lớn bao nhiêu, chưa kể áp suất khí quyển.', 'Your school book may only say that pressure grows with depth. This formula tells how much, not counting air pressure.') },
        { type: 'check', question: mc('p8wt-c2', 'explain', q('Hai vòi nối cùng một đài nước, thấp như nhau. Đêm khuya mọi vòi đều khoá, nước đứng yên. Áp suất nước ở vòi nhà nào lớn hơn?', 'Two taps at the same height share one water tower. Late at night all taps are shut and the water rests. At which house is the pressure greater?'), [
          [q('Hai nhà bằng nhau', 'Both houses the same'), q('Cùng h và nước đang nghỉ thì xa gần không quan trọng.', 'Same h and water at rest, so distance does not matter.'), 1],
          [q('Nhà A, gần đài hơn', 'House A, nearer'), q('Con xem lại h đo theo chiều nào. Quãng đường ngang có nằm trong đó không?', 'Check which way h is measured. Is the sideways distance part of it?')],
          [q('Nhà B, ống dài hơn', 'House B, longer pipe'), q('Ống dài chứa nhiều nước hơn. Nhưng công thức có hỏi lượng nước không?', 'A longer pipe holds more water. But does the formula ask how much water there is?')]
        ], q('Khi nước đứng yên, chỉ độ cao từ mặt nước xuống vòi là đáng kể. Đến sáng, nhiều nhà cùng mở vòi thì chuyện sẽ khác.', 'While the water rests, only the height from the surface down to the tap counts. In the morning, when many homes open their taps, things change.'),
          { svg: figFar, alt: q('Đài nước nối bằng ống ngầm tới nhà A cách 200 m và nhà B cách 2 km, hai vòi ở cùng độ cao.', 'A water tower piped to house A 200 m away and house B 2 km away, with both taps at the same height.') }) },
        { type: 'chain', title: q('Bơm đưa lên, độ cao đưa xuống', 'The pump lifts, the height delivers'), items: [
          item(figHome, altHome, q('Bơm dùng điện đưa nước lên bể. Từ đó nước tự xuống vòi, kể cả lúc mất điện, tới khi bể cạn.', 'The electric pump fills the tank. From there water comes down by itself, even in a power cut, until the tank is empty.')),
          item(figTower, q('Đài nước cao chừng 40 m cấp nước cho cả khu nhà.', 'A water tower about 40 m high serves a whole area.'), q('Đài nước là bể chung. Ban đêm ít người dùng, bơm đổ đầy. Ban ngày nhiều nhà cùng dùng, nước vơi dần.', 'A water tower is a shared tank. At night few people use water and pumps fill it. By day its level falls.'))
        ] },
        { type: 'chain', title: q('Khi mở vòi, nước mất bớt áp suất', 'With the tap open, some pressure is lost'), items: [
          item(figWall, altWall, q('Nước chảy cọ vào thành ống nên áp suất giảm dần dọc đường. Ống càng dài, càng hẹp thì mất càng nhiều.', 'Running water rubs against the pipe wall, so pressure drops along the way. Longer and narrower pipes lose more.')),
          item(figShare, q('Hai vòi cùng mở lấy nước từ một ống chung.', 'Two open taps draw from one shared pipe.'), q('Nhiều vòi cùng mở thì nước trong ống chung phải chảy nhanh hơn, mất thêm áp suất, nên vòi nào cũng yếu đi.', 'With many taps open, water in the shared pipe must run faster and loses more pressure, so every tap gets weaker.'))
        ] },
        { type: 'callout', kind: 'myth', text: q('Bể cao thì vòi nào cũng mạnh? Chưa chắc. p = d · h chỉ đúng khi nước đứng yên. Lúc chảy còn tuỳ đường ống.', 'Does a high tank make every tap strong? Not always. p = d · h holds for water at rest. While it runs, the pipes matter too.') },
        { type: 'callout', kind: 'warning', text: q('Con không trèo lên mái, không mở nắp hay thò người vào bể nước vì có thể ngã, đuối nước. Việc ở bể để người lớn hoặc thợ làm.', 'Never climb onto the roof, open a tank or lean into it: you could fall or drown. Leave tank work to an adult or a plumber.') },
        { type: 'callout', kind: 'warning', text: q('Bể nước luôn phải đậy kín. Nắp kín còn giữ cho muỗi không vào đẻ trứng. Thấy nắp hở, con báo người lớn.', 'A water tank must always be covered. A tight lid also keeps mosquitoes from laying eggs. If you see it open, tell an adult.') }
      ] },
      summary: {
        figure: { svg: figSummary, alt: q('Mặt nước cao hơn vòi tạo áp suất. Vòi khoá thì p = d · h. Vòi mở thì đường ống làm mất bớt áp suất.', 'A water surface above the tap makes pressure. With the tap shut p = d · h. With the tap open the pipes lose some of it.') },
        keyPoints: [
          item(figLevel, altLevel, q('Bình thông nhau: nước đứng yên thì mặt nước ngang nhau.', 'Connected vessels: water at rest stands level.')),
          item(figRules, altRules, q('Phải cùng chất lỏng và cùng thông với không khí.', 'It needs one liquid, open to the same air.')),
          item(figRule, altRule, q('Vòi khoá: p = d · h, h đo thẳng đứng.', 'Tap shut: p = d · h, with h straight down.')),
          item(figHome, altHome, q('Bơm đưa nước lên, độ cao đẩy nước xuống vòi.', 'The pump lifts water; height pushes it to the taps.')),
          item(figWall, altWall, q('Nước chảy qua ống dài, hẹp thì mất bớt áp suất.', 'Water running through long, narrow pipes loses pressure.'))
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Con đã biết càng sâu áp suất càng lớn. Bài này tính ra con số và dùng nó cho đường nước trong nhà.', 'You know that pressure grows with depth. This lesson works out the number and uses it for water in a house.') },
          { lesson: 'p8-density', note: q('Mỗi chất lỏng nặng nhẹ khác nhau. Vì vậy các mặt chất lỏng chỉ chắc chắn ngang nhau khi cùng một chất.', 'Liquids differ in density. That is why surfaces are sure to be level only with one liquid.') }
        ]
      },
      practice: { questions: [
        { id: 'p8wt-p1', type: 'numeric', kind: 'compute',
          prompt: q('Hai bình thẳng đứng đặt ngang nhau, nối bằng ống nhỏ đang khoá. Bình trái đáy 30 cm², nước cao 20 cm. Bình phải đáy 10 cm², nước cao 8 cm. Mở khoá, đợi nước lặng. Mặt nước cao bao nhiêu xăng-ti-mét?', 'Two upright vessels are joined by a thin, shut pipe. Left: base 30 cm², water 20 cm high. Right: base 10 cm², water 8 cm high. Open the valve and wait. How many centimetres high is the water?'),
          figure: { svg: figTwo, alt: q('Bình trái rộng, nước cao 20 cm. Bình phải hẹp, nước cao 8 cm. Khoá ở giữa đang đóng.', 'A wide left vessel with water 20 cm high and a narrow right one with 8 cm. The valve between them is shut.') },
          answer: 17, tolerance: 0, unit: q('cm', 'cm'),
          wrongFeedback: q('Nước không mất đi đâu. Con tính tổng thể tích nước, rồi trải lượng nước ấy ra cả hai đáy.', 'No water is lost. Find the total volume, then spread it over both bases.'),
          commonErrors: [
            { value: 14, feedback: q('Con lấy trung bình hai độ cao. Hai bình có rộng bằng nhau không?', 'You took the average of the two heights. Are the two vessels equally wide?') },
            { value: 28, feedback: q('Cộng hai độ cao thì mặt nước lại cao hơn cả hai bên lúc đầu. Có thể thế không?', 'Adding the heights puts the water above both starting levels. Is that possible?') }
          ],
          explain: q('Tổng thể tích là 30 × 20 + 10 × 8 = 680 cm³. Hai mặt nước ngang nhau, nên coi như một bình có đáy 30 + 10 = 40 cm². Độ cao là 680 : 40 = 17 cm.', 'The total volume is 30 × 20 + 10 × 8 = 680 cm³. The surfaces are level, so treat it as one vessel with a base of 30 + 10 = 40 cm². The height is 680 ÷ 40 = 17 cm.') },
        mc('p8wt-p2', 'find-error', q('Hùng đánh dấu hai tường để đóng kệ ngang. Hùng đổ đầy ống nhựa trong, đuổi hết bọt, nút kín hai đầu rồi luồn qua góc nhà. Hùng áp hai đầu vào tường, chờ nước lặng rồi vạch. Kệ vẫn lệch. Sai ở đâu?', 'Hung marks two walls for a level shelf. He fills a clear tube, removes the bubbles, plugs both ends and leads it round a corner. He waits until the water is still, then marks. The shelf is tilted. What went wrong?'), [
          [q('Ống đi vòng qua góc nhà', 'The tube went round a corner'), q('Con nhớ lại ba bình to, hẹp và nghiêng. Hình dạng đường đi có làm lệch mặt nước không?', 'Recall the wide, narrow and slanted vessels. Does the shape of the path tilt the surface?')],
          [q('Hùng chờ nước lặng quá lâu', 'Hung waited too long'), q('Nước còn lay động mà vạch ngay thì có đúng hơn không?', 'Would marking while the water still moves be better?')],
          [q('Hai đầu ống vẫn còn bịt nút', 'Both ends were still plugged'), q('Khí bị nhốt ở hai đầu có thể ép xuống khác nhau.', 'Air trapped at the two ends may press differently.'), 1]
        ], q('Khi mang đi thì nút lại cho nước khỏi đổ. Lúc đo phải rút cả hai nút để hai mặt nước cùng chịu không khí bên ngoài ép xuống.', 'Plugs keep the water in while you carry the tube. To measure, both must come out so that the same outside air presses on both surfaces.'),
          { svg: figPlug, alt: q('Ống nước vòng qua một cột, hai đầu có nút đỏ. Hai vạch trên hai tường cao thấp khác nhau.', 'A water tube runs round a pillar with a red plug in each end. The marks on the two walls are at different heights.') }),
        mc('p8wt-p3', 'connect', q('Ở bài Khối lượng riêng, con biết cùng một thể tích thì dầu ăn nhẹ hơn nước. Ống chữ U đang có nước. Rót thêm dầu ăn vào nhánh phải rồi đợi lặng. Hai mặt trên cùng thế nào?', 'In the density lesson you learned that cooking oil is lighter than the same volume of water. A U-tube holds water. Pour oil into the right arm and wait. How do the two top surfaces compare?'), [
          [q('Hai bên ngang nhau', 'Both are level'), q('Con đếm xem trong ống bây giờ có mấy chất lỏng.', 'Count how many liquids are now in the tube.')],
          [q('Bên có dầu cao hơn', 'The oil side is higher'), q('Cột dầu phải cao hơn mới ép mạnh bằng cột nước.', 'A column of oil must be taller to press as hard as water.'), 1],
          [q('Bên có dầu thấp hơn', 'The oil side is lower'), q('Dầu nhẹ hơn. Cột dầu ngắn hơn có đủ sức giữ cột nước cao hơn không?', 'Oil is lighter. Could a shorter column of oil hold up a taller column of water?')]
        ], q('Xét chỗ dầu gặp nước. Dầu ăn có d khoảng 8 000 N/m³, nên 10 cm dầu chỉ ép bằng 8 cm nước. Dầu nổi trên nước và nhô cao hơn bên kia.', 'Look at where oil meets water. Oil has d of about 8,000 N/m³, so 10 cm of oil presses only as hard as 8 cm of water. The oil floats and stands higher than the other side.'),
          { svg: figOil, alt: q('Ống chữ U có nước ngang nhau ở hai nhánh, dầu ăn sắp được rót vào nhánh phải.', 'A U-tube with water level in both arms; oil is about to be poured into the right arm.') }),
        { id: 'p8wt-p4', type: 'numeric', kind: 'compute',
          prompt: q('Vòi sen tầng ba ở cao hơn mặt đất 8 m. Giả sử khi khoá vòi, áp suất nước ở đó cần đạt 15 000 Pa. Nước có d = 10 000 N/m³. Mặt nước trong bể phải cao hơn **mặt đất** bao nhiêu mét?', 'A third-floor shower is 8 m above the ground. Suppose the water pressure there must be 15,000 Pa with the tap shut. Water has d = 10,000 N/m³. How many metres above the **ground** must the water surface in the tank be?'),
          figure: { svg: figFloor, alt: q('Nhà ba tầng, vòi sen cao 8 m so với mặt đất, độ cao mặt nước trong bể chưa biết.', 'A three-storey house; the shower is 8 m above the ground and the height of the water surface is unknown.') },
          answer: 9.5, tolerance: 0, unit: q('m', 'm'),
          wrongFeedback: q('Từ p = d · h con tìm h trước. h này đo từ vòi lên mặt nước, còn đề hỏi từ mặt đất.', 'Use p = d · h to find h first. That h goes from the tap up to the surface, but the question asks from the ground.'),
          commonErrors: [
            { value: 1.5, feedback: q('Con đã tìm đúng h. Nhưng h đo từ đâu lên, có phải từ mặt đất không?', 'You found h. But where does h start? Is it the ground?') },
            { value: 6.5, feedback: q('Con đã trừ. Nếu thế mặt nước nằm thấp hơn cả vòi sen.', 'You subtracted. Then the water surface would be below the shower.') },
            { value: 23, feedback: q('Con xem lại phép chia 15 000 cho 10 000.', 'Check 15,000 divided by 10,000 again.') }
          ],
          explain: q('h = p : d = 15 000 : 10 000 = 1,5 m, tính từ vòi sen lên mặt nước. Vòi đã cao 8 m nên mặt nước cao 8 + 1,5 = 9,5 m so với mặt đất.', 'h = p ÷ d = 15,000 ÷ 10,000 = 1.5 m, from the shower up to the surface. The shower is already 8 m up, so the surface is 8 + 1.5 = 9.5 m above the ground.') },
        mc('p8wt-p5', 'what-if', q('Mất điện, bơm không chạy. Bể đang đầy, nước trong bể sâu 1 m, đáy bể cao hơn vòi 11 m. Nếu cả nhà dùng hết nửa bể thì áp suất ở vòi, lúc khoá lại, thay đổi thế nào?', 'The power is out and the pump is off. The tank is full with water 1 m deep, and its floor is 11 m above the tap. If the family uses half the tank, how does the pressure at the shut tap change?'), [
          [q('Giảm một chút', 'It drops a little'), q('h chỉ bớt nửa mét trong mười hai mét.', 'h loses only half a metre out of twelve.'), 1],
          [q('Giảm một nửa', 'It drops by half'), q('Lượng nước còn một nửa. Con thử tính h trước và sau.', 'Half the water is left. Work out h before and after.')],
          [q('Không thay đổi', 'It stays the same'), q('Mặt nước trong bể bây giờ có còn ở chỗ cũ không?', 'Is the water surface still where it was?')]
        ], q('Lúc đầu h = 11 + 1 = 12 m, áp suất 120 000 Pa. Còn nửa bể thì h = 11,5 m, áp suất 115 000 Pa. Vòi vẫn chảy khá mạnh cho tới lúc bể gần cạn, nên con đừng chờ vòi yếu mới tiết kiệm nước.', 'At first h = 11 + 1 = 12 m and the pressure is 120,000 Pa. With half a tank h = 11.5 m and it is 115,000 Pa. The tap keeps running well until the tank is nearly empty, so do not wait for a weak flow before saving water.'),
          { svg: figHalf, alt: q('Bể nước đầy, nước sâu 1 m. Đáy bể cao hơn vòi 11 m.', 'A full tank with water 1 m deep. Its floor is 11 m above the tap.') }),
        mc('p8wt-p6', 'real-world', q('Toà nhà cao 100 m dùng một bể trên mái cấp nước cho mọi tầng. Giả sử ống và vòi chỉ chịu được 600 000 Pa. Nên sửa thế nào để các tầng thấp an toàn?', 'A 100 m tall building feeds every floor from one roof tank. Suppose the pipes and taps can stand only 600,000 Pa. What change makes the low floors safe?'), [
          [q('Thay bể mái bằng một bể nhỏ hơn', 'Swap the roof tank for a smaller one'), q('Con tính áp suất ở tầng thấp nhất. Trong phép tính ấy có cỡ bể không?', 'Work out the pressure at the lowest floor. Is the tank size in it?')],
          [q('Kê bể mái cao thêm vài mét nữa', 'Raise the roof tank a few metres'), q('Các tầng thấp đang bị ép quá mạnh. Cách này làm h dài ra hay ngắn đi?', 'The low floors are pressed too hard. Does this make h longer or shorter?')],
          [q('Thêm một bể ở giữa cho nửa dưới', 'Add a middle tank for the lower half'), q('Cột nước ép lên nửa dưới ngắn lại còn một nửa.', 'The column pressing on the lower half becomes half as tall.'), 1]
        ], q('Từ mái xuống đất, h khoảng 100 m nên áp suất tới 1 000 000 Pa, vượt mức chịu được. Bể ở độ cao 50 m chỉ tạo khoảng 500 000 Pa ở dưới cùng. Áp suất lớn quá cũng hại như nhỏ quá.', 'From roof to ground h is about 100 m, giving 1,000,000 Pa, more than the limit. A tank at 50 m gives only about 500,000 Pa at the bottom. Too much pressure is as bad as too little.'),
          { svg: figHigh, alt: q('Toà nhà cao 100 m có một bể trên mái, một đường ống chạy thẳng xuống các vòi thấp.', 'A 100 m tall building with one roof tank and a pipe running straight down to the low taps.') })
      ] },
      apply: {
        intro: q('Giờ con làm người đi tìm lỗi: đọc mực nước, đọc số đo rồi chọn chỗ cần sửa.', 'Now play detective: read levels and measurements, then choose what needs fixing.'),
        questions: [
          mc('p8wt-a1', 'real-world', q('Bể nhựa đục có gắn ống trong bên ngoài để đứng dưới sân vẫn xem được mực nước. Ống nối vào thành bể, cao hơn đáy bể 20 cm, đầu trên hở. Hôm nay trong ống không có nước. Con kết luận được gì?', 'A clear tube outside an opaque tank shows the water level. It joins the wall 20 cm above the floor of the tank and is open at the top. Today the tube is empty. What can you conclude?'), [
            [q('Nước trong bể không cao quá 20 cm', 'The water is no higher than 20 cm'), q('Thấp hơn chỗ nối thì nước không vào ống được.', 'Below the joint, water cannot get into the tube.'), 1],
            [q('Bể đã cạn sạch, không còn giọt nào', 'The tank is completely empty now'), q('Nếu trong bể còn một lớp nước sâu 10 cm thì con thấy gì ở ống?', 'If the tank still held 10 cm of water, what would you see in the tube?')],
            [q('Ống hẹp quá nên nước không vào', 'The tube is too thin for water'), q('Con nhớ lại bình rộng nối với bình hẹp. Mặt nước hai bên thế nào?', 'Recall a wide vessel joined to a narrow one. How were the surfaces?')]
          ], q('Ống và bể là bình thông nhau, nhưng chỉ khi nước ngập tới chỗ nối. Muốn đọc được tới đáy, thợ phải nối ống ở sát đáy. Nhờ có ống, không ai phải trèo lên mở nắp bể.', 'The tube and tank are connected vessels only when water covers the joint. To read down to the floor, a plumber must join the tube near the bottom. With the tube nobody has to climb up and open the lid.'),
            { svg: figGauge, alt: q('Bể đục có ống trong gắn bên ngoài, chỗ nối cao hơn đáy bể 20 cm. Ống không có nước.', 'An opaque tank with a clear tube outside, joined 20 cm above the floor. The tube is empty.') }),
          mc('p8wt-a2', 'real-world', q('Bếp nhà Tú và nhà bên có cùng độ cao bể, đường ống giống nhau, vòi mở hết cỡ. Vòi nhà Tú chảy yếu. Thợ đo áp suất như trong bảng (số giả sử). Nên làm gì cho nhà Tú?', "Tu's kitchen and the one next door have tanks at the same height, the same piping and taps fully open. Tu's tap runs weakly. The plumber's readings are in the table (made-up numbers). What should be done for Tu?"), [
            [q('Kê bể lên cao gấp đôi', 'Raise the tank to twice the height'), q('Con so cột số lúc khoá của hai nhà. Độ cao của bể nhà Tú có thiếu không?', "Compare the two readings with taps shut. Is Tu's tank too low?")],
            [q('Tìm chỗ ống bị hẹp lại', 'Look for a narrowed pipe'), q('Khoá thì đủ, chảy mới hụt, vậy nước mất áp suất trên đường đi.', 'Fine when shut, short when running: the loss is on the way.'), 1],
            [q('Thay bể khác to hơn', 'Put in a bigger tank'), q('Bể to thì dùng lâu hết hơn. Số đo nào cho thấy nhà Tú thiếu nước?', 'A big tank lasts longer. Which reading shows that Tu is short of water?')]
          ], q('Lúc khoá, hai nhà cùng 60 000 Pa nên bể đủ cao. Lúc chảy, nhà Tú tụt còn 8 000 Pa, nhà bên còn 45 000 Pa. Có đoạn ống hay van nào đó đã hẹp lại, có thể vì cặn hoặc vì van chưa mở hết.', 'With taps shut both have 60,000 Pa, so the tank is high enough. With water running Tu drops to 8,000 Pa and next door to 45,000 Pa. Some pipe or valve is narrowed, perhaps by deposits or because a valve is not fully open.'),
            { svg: figMeter, alt: q('Bảng áp suất. Nhà Tú: khoá 60 000 Pa, mở 8 000 Pa. Nhà bên: khoá 60 000 Pa, mở 45 000 Pa.', 'A pressure table. Tu: shut 60,000 Pa, open 8,000 Pa. Next door: shut 60,000 Pa, open 45,000 Pa.') }),
          { id: 'p8wt-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà Lan chỉ có vòi sen chảy yếu. Vòi rửa ngay cạnh, chung đường ống và cao bằng vòi sen, vẫn mạnh. Bạn Bo rủ Lan trèo lên mái xem bể. Lỗi có ở bể không? Lan nên làm gì?', "At Lan's house only the shower is weak. The basin tap beside it, on the same pipe and equally high, runs strongly. Bo wants to climb onto the roof to check the tank. Is the tank to blame? What should Lan do?"),
            figure: { svg: figShower, alt: q('Một đường ống từ bể chia ra vòi sen chảy yếu và vòi rửa chảy mạnh, cao bằng nhau.', 'One pipe from the tank feeds a weak shower and a strong basin tap at the same height.') },
            points: [
              q('Bể không có lỗi, vì vòi bên cạnh cao bằng và chung đường ống mà vẫn mạnh.', 'The tank is not to blame: the tap beside it, equally high and on the same pipe, is strong.'),
              q('Chỗ hỏng nằm ở riêng vòi sen, ví dụ đầu vòi bám cặn hoặc van của nó chưa mở hết.', 'The fault is in the shower itself, such as a clogged head or a valve not fully open.'),
              q('Không trèo lên mái. Lan báo người lớn tháo rửa đầu vòi hoặc gọi thợ.', 'Do not climb onto the roof. Lan tells an adult, who can clean the head or call a plumber.')
            ],
            model: q('Hai vòi cao bằng nhau và chung ống, nên nếu bể thấp hay cạn thì cả hai cùng yếu. Chỉ vòi sen yếu thì nước bị cản ở đúng vòi ấy. Lan ngăn Bo trèo lên mái, báo bố mẹ xem đầu vòi sen có bám cặn không và van đã mở hết chưa.', 'The two taps are equally high on one pipe, so a low or empty tank would weaken both. Only the shower is weak, so something holds the water back right there. Lan stops Bo from climbing and asks her parents to check for deposits in the shower head and whether its valve is fully open.'),
            explain: q('Muốn tìm lỗi, con hỏi: chỉ một vòi yếu hay cả nhà yếu? Một vòi thì xem chính vòi đó. Cả nhà thì người lớn xem bể, van chính và ống chung.', 'To find a fault, ask: is one tap weak or all of them? If one, look at that tap. If all, an adult checks the tank, the main valve and the shared pipe.') }
        ],
        mission: q('Con xin một đoạn ống nhựa trong dài khoảng 2 m, đổ nước gần đầy rồi đuổi hết bọt. Để hở hai đầu, con áp hai đầu vào hai bên mặt bàn, chờ nước lặng và xem mặt bàn có ngang không. Sau đó nâng một đầu lên từ từ, con thấy hai mặt nước thế nào? Làm trong nhà tắm hoặc ngoài sân, xong thì lau khô sàn.', 'Ask for a clear plastic tube about 2 m long, fill it almost full and remove the bubbles. Keep both ends open, hold them at two sides of a table, wait until the water is still and see whether the table is level. Then slowly lift one end. What do the two surfaces do? Work in the bathroom or the yard and dry the floor afterwards.')
      },
      review: { cards: [
        { id: 'p8wt-r1', front: q('Khi nào mặt nước trong bình thông nhau ngang nhau?', 'When are the surfaces in connected vessels level?'), back: q('Khi nước đứng yên, các nhánh chứa cùng một chất lỏng và mặt nước cùng thông với không khí.', 'When the water is at rest, all arms hold the same liquid and the surfaces are open to the same air.') },
        { id: 'p8wt-r2', front: q('Áp suất nước ở một vòi đang khoá tính thế nào?', 'How do you work out the water pressure at a shut tap?'), back: q('p = d · h. h đo thẳng đứng từ mặt nước xuống vòi. Với nước, cứ 1 m thì thêm khoảng 10 000 Pa.', 'p = d · h, with h measured straight down from the water surface to the tap. For water each metre adds about 10,000 Pa.') },
        { id: 'p8wt-r3', front: q('Bể to hơn mà mặt nước cao như cũ thì nước ở vòi có bị ép mạnh hơn không?', 'Does a bigger tank with its surface at the same height press harder on the tap?'), back: q('Không. Bể to chỉ dùng được lâu hơn. Muốn ép mạnh hơn thì mặt nước phải cao hơn.', 'No. A bigger tank only lasts longer. To press harder, the water surface must be higher.') },
        { id: 'p8wt-r4', front: q('Mất điện, vì sao vòi vẫn có nước từ bể trên cao?', 'Why does a high tank still feed the taps in a power cut?'), back: q('Bơm đã đưa nước lên từ trước. Nước ở trên cao tự ép xuống vòi cho tới khi bể cạn.', 'The pump lifted the water earlier. High water presses down to the taps by itself until the tank is empty.') },
        { id: 'p8wt-r5', front: q('Bể đủ cao mà mở vòi nước vẫn yếu, con nghĩ tới điều gì?', 'The tank is high enough but the flow is weak. What do you think of?'), back: q('Nước đang chảy mất áp suất trong ống dài, ống hẹp hoặc bị bám cặn, van chưa mở hết, hay vì nhiều vòi cùng mở.', 'Running water loses pressure in long, narrow or clogged pipes, at valves not fully open, or when many taps are on.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
