/* KHTN 8, Chương VI, Bài 26 và 28: năng lượng nhiệt, đối lưu; vì sao cát nóng nhanh hơn nước, gió biển và gió đất.
 * Scope, terms and order checked against the grade-8 topic; no text, exercise or number set copied. All pictures are our own SVG.
 * Sources, read 2026-12-26:
 * - Sunlight stays in the top few inches of soil but goes deep into clear, wind-mixed water; cooler, denser sea air spreads inland, undercuts the warm
 *   air and forces it to rise; return flow aloft; land breeze at night, weaker; strong large-scale winds can keep the sea breeze from forming;
 *   thunderstorms often develop along the sea-breeze front: NOAA JetStream, https://www.noaa.gov/jetstream/ocean/sea-breeze
 * - Water needs about five times the energy of land for the same mass and the same rise; warm surface water mixes down, land cannot; coastal places
 *   have smaller ranges: Ohio University, https://people.ohio.edu/dyer/TPE/tpe_3e/temperature/temperature_water_bodies_p_2.html
 * - Winds off the ocean keep coasts warmer in winter and cooler in summer: University of Hawaii,
 *   https://manoa.hawaii.edu/exploringourfluidearth/physical/atmospheric-effects/climate-and-atmosphere ;
 *   the same for San Francisco: Penn State, https://courses.ems.psu.edu/earth103/node/526
 * - Open ocean reflects about 6 % of the sunlight and absorbs the rest: NSIDC, https://nsidc.org/learn/parts-cryosphere/sea-ice/quick-facts-about-sea-ice
 * - Cloudy (turbid) water gets warmer because the particles absorb more heat: US EPA, https://archive.epa.gov/water/archive/web/html/vms55.html
 * - A strong opposing wind stops the sea breeze; the land breeze dies after sunrise: https://en.wikipedia.org/wiki/Sea_breeze
 * - Sailors leave at night with the land breeze and come back by day with the sea breeze (Java): Institut Teknologi Bandung, https://meteo.itb.ac.id/?p=4420
 * - Hot sand: footwear on very hot days, lifeguarded beaches: American Academy of Pediatrics,
 *   https://www.healthychildren.org/English/safety-prevention/at-play/Pages/Beach-Safety-for-Families-Safe-Fun-in-the-Sun-Sand-and-Sea.aspx
 * - Burns: cool running water at least 20 minutes, no ice; never bury hot coals in sand: Swansea Bay University Health Board (NHS Wales),
 *   https://sbuhb.nhs.wales/news/swansea-bay-health-news/barbecue-sand-burns-warning-after-beach-goers-taken-to-hospital/
 * - Rip current: stay calm, do not swim straight back, go sideways, or float and call and wave: US National Weather Service,
 *   https://www.weather.gov/safety/ripcurrent-surviving ; the same advice from the Vietnamese Department for Children (Cục Trẻ em), 28/04/2025:
 *   https://suckhoehocduong.edu.vn/?p=4129
 * - Thunder heard: leave the water, go into a solid building or a closed car, wait 30 minutes after the last thunder: US National Weather Service,
 *   https://www.weather.gov/safety/lightning-tips
 * All temperatures, masses and the graph in the questions and the game are invented ("giả sử"). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;
  var S = KL.svg, M = KL.widgets['p8-sea-breeze/breeze-lab'].model, D = M.draw;
  var line = D.line, rect = D.rect, dot = D.dot, lab = D.lab, coast = D.coast, pot = D.pot, therm = D.therm, pair = D.pair, wave = D.wave, sun = D.sun, moon = D.moon, arrow = S.arrow, card = S.card;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#0f766e', SAND = '#fcd9a0', SEA = '#bae6fd';
  function q(vi, en) { return { vi: vi, en: en }; }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function item(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function each(xs, f) { return xs.map(f).join(''); }
  function person(x, y, k) { return dot(x, y - 58, 11, '#fcd9b6') + line('M' + x + ',' + (y - 46) + ' V' + (y - 22) + ' M' + (x - 14) + ',' + (y - 34 - (k || 0)) + ' L' + x + ',' + (y - 40) + ' L' + (x + 14) + ',' + (y - 34 - (k || 0)), INK, 4); }

  /* ---------- hook ---------- */
  var figHook = card('<rect x="0" y="0" width="400" height="150" rx="16" fill="#e0f2fe"/>' + sun(200, 48, 22) + '<rect x="0" y="150" width="196" height="78" fill="' + SEA + '"/><rect x="196" y="142" width="204" height="86" fill="' + SAND + '"/>' + wave(4, 150, 8) +
    person(296, 142, 16) + line('M296,120 L282,130 L286,142 M296,120 L312,126 L318,112', INK, 4) + line('M262,132 q-6,-8 0,-16 q6,-8 0,-16 M344,132 q-6,-8 0,-16 q6,-8 0,-16', RED, 3) + person(90, 172) + wave(66, 166, 2) +
    lab(98, 194, 'Mát rượi', 'Pleasantly cool') + lab(298, 180, 'Bỏng rát', 'Burning hot'), 228);

  /* ---------- why sand gets hotter ---------- */
  var figPair = card(pair(['sand', 1, 20], ['water', 1, 20], false, true), 250);
  function ray(x, y1, y2) { return arrow(x, y1, x, y2, '#d97706', 4); }
  var figDepth = card(sun(200, 34, 13) + '<rect x="12" y="84" width="180" height="116" fill="' + SAND + '"/><rect class="hot" x="12" y="84" width="180" height="12" fill="#ef4444"/><rect x="208" y="84" width="180" height="116" fill="' + SEA + '"/>' +
    each([40, 80, 124, 164], function (x) { return ray(x, 58, 82); }) + each([236, 276, 320, 360], function (x) { return ray(x, 58, 172); }) + lab(102, 154, 'Chỉ lớp mặt', 'Only the top') + lab(298, 224, 'Xuống sâu', 'Goes deep'), 260);
  var figMix = card('<rect x="12" y="68" width="376" height="118" fill="' + SEA + '"/>' + line('M12,68' + new Array(9).join(' q23.5,-24 47,0'), BLUE, 4) +
    each([80, 200, 320], function (x) { return arrow(x - 22, 88, x - 22, 160, RED, 5) + arrow(x + 22, 160, x + 22, 88, BLUE, 5); }) + lab(200, 24, 'Sóng', 'Waves') + lab(110, 214, 'Nước ấm xuống', 'Warm goes down', RED) + lab(306, 214, 'Nước mát lên', 'Cool comes up', BLUE), 250);
  var figEvap = card('<rect x="12" y="136" width="376" height="66" fill="' + SEA + '"/>' + wave(16, 136, 15) + each([60, 130, 270, 340], function (x) { return line('M' + x + ',122 q-10,-12 0,-24 q10,-12 0,-24 q-8,-10 -2,-20', GREY, 4); }) + sun(200, 60, 18) +
    lab(200, 164, 'Nước bay hơi', 'Water evaporates'), 214);

  /* ---------- the breeze ---------- */
  var figWarm = card(coast({ sky: 'day', up: 'land' }), 236);
  var figPush = card(coast({ sky: 'day', up: 'land', low: 1 }), 236);
  var figLoop = card(coast({ sky: 'day', up: 'land', low: 1, high: -1, down: 'sea' }), 236);
  var figNight = card(coast({ sky: 'night', up: 'sea', low: -1, high: 1, down: 'land' }), 236);
  var figBig = card('<rect x="0" y="0" width="400" height="168" rx="16" fill="#e2e8f0"/><rect x="0" y="168" width="200" height="68" fill="' + SEA + '"/><rect x="200" y="160" width="200" height="76" fill="' + SAND + '"/>' + wave(4, 168, 8) + line('M200,160 H396', '#b45309', 3) +
    each([66, 100, 134], function (y) { return arrow(20, y, 380, y, INK, 7); }) + lab(200, 26, 'Gió mùa, gió bão', 'Monsoon, storm winds') + lab(100, 196, 'Biển', 'Sea') + lab(300, 196, 'Đất', 'Land'), 236);

  /* ---------- cooling down, coast, uses ---------- */
  var figCool = card(pair(['sand', 1, 100], ['water', 1, 100], true, true), 250);
  function range(x, lo, hi) { return rect(x - 11, 40, 22, 130, '#ffffff', GREY, 11) + '<rect class="range" x="' + (x - 6) + '" y="' + (164 - hi) + '" width="12" height="' + (hi - lo) + '" fill="' + RED + '"/>'; }
  var figRange = card(range(104, 50, 86) + range(296, 24, 112) + lab(104, 200, 'Ven biển', 'By the sea') + lab(296, 200, 'Xa biển', 'Far inland') + wave(26, 160, 2) + '<path d="M326,172 l24,-34 l14,18 l8,-10 l18,26 Z" fill="#a3b18a" stroke="' + INK + '" stroke-width="2.5"/>', 236);
  var figUse = card('<path d="M60,58 h60 v-20 h-60 Z" fill="#475569" stroke="' + INK + '" stroke-width="2.5"/>' + rect(40, 58, 100, 118, '#fecaca', RED, 22) + wave(54, 100, 3) + rect(232, 64, 128, 104, '#e2e8f0', INK, 8) + each([252, 274, 296, 318, 340], function (x) { return line('M' + x + ',78 V154', BLUE, 6); }) + rect(276, 46, 40, 18, '#94a3b8', INK, 4) +
    lab(90, 202, 'Túi chườm', 'Warm pack') + lab(296, 202, 'Két nước xe', 'Car radiator'), 238);

  /* ---------- summary ---------- */
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  var figSummary = card(box(12, 12, 182, 100, SAND, '#b45309') + lab(103, 36, 'Đất, cát', 'Land, sand') + lab(103, 82, 'Đổi nhanh', 'Changes fast') + box(206, 12, 182, 100, SEA, BLUE) + lab(297, 36, 'Nước', 'Water') + lab(297, 82, 'Đổi chậm', 'Changes slowly') + arrow(200, 116, 200, 144, INK, 4) +
    box(12, 150, 376, 62, '#fef3c7', '#d97706') + lab(200, 176, 'Ngày: gió từ biển vào', 'Day: wind from the sea') + box(12, 222, 376, 62, '#e0e7ff', '#4338ca') + lab(200, 248, 'Đêm: gió từ đất ra', 'Night: wind from the land'), 298);

  /* ---------- questions ---------- */
  var figPool = card(sun(330, 32, 12) + '<path d="M12,184 L112,176 L168,92 L240,108 q38,30 76,0 L388,88 V206 H12 Z" fill="' + SAND + '" stroke="#b45309" stroke-width="2.5"/><path d="M12,104 H160 L112,176 L12,184 Z" fill="' + SEA + '" stroke="' + BLUE + '" stroke-width="2.5"/><path d="M240,108 q38,30 76,0 Z" fill="' + SEA + '" stroke="' + BLUE + '" stroke-width="2.5"/>' + lab(64, 134, 'Biển', 'Sea') + lab(278, 160, 'Vũng nước', 'Pool'), 216);
  var figEnergy = card(pot(104, 'sand') + pot(296, 'water') + each([66, 104, 142, 258, 296, 334], function (x) { return arrow(x, 62, x, 106, RED, 5); }) + lab(200, 30, 'Cùng một lượng nhiệt', 'The same heat') + lab(104, 216, 'Khay cát', 'Sand box') + lab(296, 216, 'Khay nước', 'Water box'), 250);
  var figMud = card('<rect x="12" y="70" width="376" height="42" fill="#c8a27a"/><rect x="12" y="112" width="376" height="74" fill="' + SEA + '"/>' + each([30, 66, 102, 138, 174, 210, 246, 282, 318, 354], function (x, i) { return dot(x + 8, 84 + (i % 3) * 8, 3, '#78350f', 'none'); }) + line('M12,70 H388', '#78350f', 3) + sun(330, 34, 13) + lab(150, 32, 'Nước đục, lặng sóng', 'Muddy, no waves') + lab(200, 150, 'Nước biển trong', 'Clear sea water'), 200);
  function cx(h) { return 44 + h * 14; }
  function cy(c, h) { return 212 - (c[1] + c[2] * Math.cos((h - c[3]) * Math.PI / 12)); }
  var CURVES = [['A', 72, 26, 14, '#0369a1'], ['B', 92, 66, 13, '#b91c1c'], ['C', 60, 5, 17, '#0f766e']];
  function curve(c) { var s = '', h; for (h = 0; h <= 24; h++) s += (h ? ' L' : 'M') + cx(h) + ',' + cy(c, h).toFixed(1); return line(s, c[4], 4, ' class="curve" data-name="' + c[0] + '"' + (c[0] === 'A' ? ' stroke-dasharray="12 7"' : c[0] === 'C' ? ' stroke-dasharray="2 8"' : '')); }
  var figCurves = card(line('M44,20 V212 H384', INK, 3) + arrow(44, 212, 44, 18, INK, 3) + each([6, 12, 18], function (h) { return line('M' + cx(h) + ',212 v8', INK, 3) + same(cx(h), 242, h + 'h'); }) + each(CURVES, curve) + same(304, 72, 'B', '#b91c1c') + same(256, 104, 'A', '#0369a1') + same(66, 140, 'C', '#0f766e') + lab(122, 32, 'Nhiệt độ', 'Temperature'), 254);
  var figGrill = card('<rect x="0" y="150" width="130" height="72" fill="' + SEA + '"/><rect x="130" y="142" width="270" height="80" fill="' + SAND + '"/>' + wave(4, 150, 5) + person(246, 142) + person(286, 142) + line('M226,142 H306', '#a16207', 5) + rect(152, 116, 40, 18, '#475569', INK, 3) + line('M158,134 V142 M186,134 V142', INK, 4) + rect(342, 116, 40, 18, '#475569', INK, 3) + line('M348,134 V142 M376,134 V142', INK, 4) +
    same(172, 100, '?') + same(362, 100, '?') + lab(65, 178, 'Biển', 'Sea') + lab(266, 178, 'Khách ngồi', 'Guests sit here'), 222);
  var figBoat = card('<rect x="0" y="0" width="400" height="150" rx="16" fill="#e0f2fe"/><rect x="0" y="150" width="256" height="66" fill="' + SEA + '"/><rect x="256" y="142" width="144" height="74" fill="' + SAND + '"/>' + wave(4, 150, 10) + '<path d="M70,132 H162 L146,154 H86 Z" fill="#a16207" stroke="' + INK + '" stroke-width="2.5"/><path d="M116,34 V122 H66 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="2.5"/><path d="M124,48 L156,122 H124 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="2.5"/>' + line('M120,30 V132', INK, 4) +
    '<path d="M296,142 V104 L330,78 L364,104 V142 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>' + lab(116, 178, 'Ra khơi', 'Out to sea') + lab(328, 178, 'Làng chài', 'Village'), 216);

  function mc(id, kind, prompt, options, explain, figure) {   // the right option has a third item
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var x = { text: o[0], feedback: o[1] }; if (o[2]) x.correct = true; return x; }) };
    if (figure) out.figure = figure;
    return out;
  }
  var altPair = q('Một khay cát và một khay nước, mỗi khay 1 kg, nhận nhiệt như nhau. Cột đỏ ở khay cát dâng cao hơn nhiều.', 'A box of sand and a box of water, 1 kg each, take in the same heat. The red column in the sand rises much more.');
  var altPush = q('Bờ biển ban ngày: mũi tên xanh từ biển vào đất ở sát mặt, mũi tên đỏ đi lên trên đất.', 'A coast by day: a blue arrow near the surface from sea to land, a red arrow rising over the land.');
  var altNight = q('Bờ biển ban đêm có trăng: gió sát mặt đi từ đất ra biển, không khí dâng lên trên biển, phía trên quay vào đất.', 'A coast at night with a moon: the surface wind goes from land to sea, air rises over the sea and returns to the land above.');
  var altBig = q('Ba mũi tên lớn thổi thẳng qua cả biển và đất.', 'Three large arrows blow straight across both sea and land.');
  var altRange = q('Hai thanh nhiệt độ: thanh ven biển có đoạn đỏ ngắn, thanh xa biển có đoạn đỏ dài.', 'Two temperature bars: the red part is short by the sea and long far inland.');

  KL.registerLesson({
    id: 'p8-sea-breeze', version: 1, minutes: 28,
    summary: q('Cùng một trời nắng, vì sao cát bỏng chân mà nước vẫn mát? Chênh lệch ấy tạo ra ngọn gió nào ở bờ biển?', 'Under the same sun, why does sand burn your feet while the water stays cool? And what wind does that difference make on the coast?'),
    terms: [q('năng lượng nhiệt', 'thermal energy'), q('đối lưu', 'convection'), q('gió biển', 'sea breeze'), q('gió đất', 'land breeze'), q('gió mùa', 'monsoon wind'), q('khí hậu ven biển', 'coastal climate')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Địa lý Free', verified: '2026-12-26', title: q('Gió đất và gió biển', 'Land and sea breezes'), url: 'https://www.youtube.com/watch?v=V0qu43gjh14' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-26', title: q('Sự truyền nhiệt, bài giảng lớp 8', 'Heat transfer, a grade 8 lesson'), url: 'https://www.youtube.com/watch?v=cV7Btk9PkeE' },
      { kind: 'video', lang: 'en', source: 'Met Office - Learn About Weather', verified: '2026-12-26', title: q('Gió biển hình thành thế nào (tiếng Anh)', 'How does a sea breeze work?'), url: 'https://www.youtube.com/watch?v=X2Wfp2rPvMY' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa hè, Minh chạy chân trần trên cát khô. Nóng rát quá, Minh nhảy vội xuống biển thì nước mát rượi. Đêm ấy trời quang. Sáng hôm sau, trước lúc mặt trời mọc, Minh ra lại đúng chỗ đó.', 'On a summer noon Minh runs barefoot over dry sand. It burns, so he jumps into the sea, and the water is pleasantly cool. The night is clear. Next morning, before sunrise, he comes back to the same spot.'),
        figure: { svg: figHook, alt: q('Trưa nắng, một bạn nhảy lên vì cát bỏng chân, một bạn đứng dưới nước biển mát.', 'At noon one child hops on burning sand while another stands in the cool sea.') },
        prompt: q('Lúc này Minh chạm tay vào cát và vào nước biển. Bên nào ấm hơn?', 'Now Minh touches the sand and the sea. Which one is warmer?'),
        options: [{ text: q('Cát khô', 'The dry sand') }, { text: q('Nước biển', 'The sea water') }, { text: q('Hai bên như nhau', 'Both the same') }],
        answer: 1,
        reveal: q('Nước biển ấm hơn. Qua một đêm, cát đã nguội hẳn, còn biển gần như vẫn vậy. Cát nóng nhanh thì nguội cũng nhanh. Nước thì chậm cả hai chiều.', 'The sea is warmer. Overnight the sand has cooled right down, while the sea has hardly changed. Sand warms fast and cools fast. Water is slow both ways.')
      },
      explore: {
        intro: q('Có hai trò, các số đều là giả sử. **Bên nào đổi nhiều hơn?**: con so hai khay. **Gió thổi về đâu?**: con xem đất và biển bên nào ấm hơn rồi đoán gió. Mỗi câu chỉ tính lần đoán đầu tiên.', 'There are two games with made-up numbers. **Which one changes more?**: compare two boxes. **Which way does it blow?**: see whether land or sea is warmer, then guess the wind. Only the first guess of each one counts.'),
        widget: 'p8-sea-breeze/breeze-lab',
        tasks: [
          { id: 'p8sb-t1', auto: true, text: q('Trò Bên nào đổi nhiều hơn?: đoán đúng ngay lần đầu 4 cặp.', 'Which one changes more?: guess 4 pairs right the first time.') },
          { id: 'p8sb-t2', auto: true, text: q('Trò Gió thổi về đâu?: đoán đúng ngay lần đầu 4 lúc.', 'Which way does it blow?: guess 4 times right the first time.') },
          { id: 'p8sb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: muốn biết bên nào nóng nhanh hơn, con cần xem những gì ngoài lượng nhiệt?', 'Answer for yourself, then tick: besides the heat, what must you check to know which side warms faster?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Cùng nắng, vì sao cát nóng hơn nước?', 'Same sun, so why is sand hotter than water?'), items: [
          item(figPair, altPair, q('Cùng 1 kg, cùng nhận một lượng nhiệt, cát khô nóng thêm nhiều gấp khoảng 5 lần nước.', 'With 1 kg of each and the same heat, dry sand warms by about 5 times as many degrees as water.')),
          item(figDepth, q('Tia nắng dừng ở lớp mặt của cát nhưng đi sâu vào trong nước.', 'Sunlight stops at the top of the sand but goes deep into the water.'), q('Nắng chỉ làm nóng lớp cát mỏng trên mặt. Trong nước biển trong, nắng xuống sâu nhiều mét nên nhiệt trải ra.', 'Sunlight heats only a thin top layer of sand. In clear sea water it goes many metres down, so the heat spreads out.')),
          item(figMix, q('Dưới mặt sóng, nước ấm đi xuống và nước mát đi lên.', 'Under the waves, warm water moves down and cool water comes up.'), q('Sóng trộn nước ấm với nước mát bên dưới. Hạt cát thì nằm yên và dẫn nhiệt kém.', 'Waves mix warm water with cool water below. Grains of sand stay put and conduct heat poorly.')),
          item(figEvap, q('Hơi nước bốc lên từ mặt biển dưới nắng.', 'Water vapour rises from the sea in the sunshine.'), q('Nước biển bay hơi và mang bớt nhiệt đi. Cát khô không có cách làm mát này.', 'Sea water evaporates and takes some heat away. Dry sand cannot cool itself this way.'))
        ] },
        { type: 'check', question: mc('p8sb-c1', 'explain', q('Thuỷ triều rút, trên bãi còn một vũng nước biển nông. Giữa trưa, vũng nóng hơn hẳn biển. Lí do nào **không** giải thích được điều này?', 'The tide goes out and leaves a shallow pool of sea water. At noon it is much hotter than the sea. Which reason does **not** explain this?'), [
          [q('Vũng có ít nước để chia nhiệt', 'The pool has little water to share the heat'), q('Con nghĩ tới nồi canh to và bát canh nhỏ. Lí do này có dùng được không?', 'Think of a big pot and a small bowl of soup. Can this reason be used?')],
          [q('Vũng không được trộn với nước sâu', 'The pool is not mixed with deep water'), q('Con so vũng nước lặng với chỗ có sóng. Khác biệt ấy có đáng kể không?', 'Compare a still pool with a place that has waves. Does that difference matter?')],
          [q('Vũng chứa loại nước dễ nóng hơn', 'The pool holds water that heats more easily'), q('Cả hai đều là nước biển. Mỗi ki-lô-gam cần nhiệt như nhau.', 'Both are sea water. Each kilogram needs the same heat.'), 1]
        ], q('Vẫn là nước biển ấy. Vũng nóng nhanh vì nông, ít nước và không có nước mát ở dưới sâu trộn lên.', 'It is the same sea water. The pool heats fast because it is shallow, holds little water and has no cool deep water to mix in.'),
          { svg: figPool, alt: q('Mặt cắt bãi biển: biển sâu bên trái, một vũng nước nông nằm riêng trên cát bên phải.', 'A slice through a beach: the deep sea on the left, a shallow pool on its own in the sand on the right.') }) },
        { type: 'callout', kind: 'myth', text: q('Biển mát vì hắt gần hết nắng đi? Không. Mặt biển chỉ phản xạ khoảng 6% ánh nắng, phần còn lại đi vào nước.', 'Is the sea cool because it throws the sunlight back? No. It reflects only about 6% of the sunlight; the rest goes into the water.') },
        { type: 'callout', kind: 'tip', text: q('Lượng nhiệt để 1 kg một chất nóng thêm 1 °C có tên là nhiệt dung riêng. Bài này con chỉ cần hiểu ý, chưa cần công thức.', 'The heat that warms 1 kg of a substance by 1 °C is called its specific heat capacity. Here you only need the idea, not a formula.') },
        { type: 'callout', kind: 'warning', text: q('Trưa nắng nhớ đi dép trên cát. Bị bỏng thì xả nước mát sạch ít nhất 20 phút, không chườm đá, và báo người lớn ngay.', 'Wear sandals on sand at midday. For a burn, run cool clean water over it for at least 20 minutes, use no ice, and tell an adult at once.') },
        { type: 'chain', title: q('Gió biển ban ngày', 'The sea breeze by day'), items: [
          item(figWarm, q('Ban ngày, không khí trên đất ấm lên và đi lên.', 'By day the air over the land warms and rises.'), q('Đất nóng làm ấm không khí phía trên. Không khí ấm nở ra nên nhẹ hơn không khí mát cùng thể tích.', 'Hot land warms the air above it. Warm air expands, so it is lighter than the same volume of cool air.')),
          item(figPush, altPush, q('Không khí mát trên biển nặng hơn, tràn vào bên dưới và đẩy không khí ấm lên. Đó là **gió biển**.', 'The cooler air over the sea is heavier. It slides in underneath and pushes the warm air up. This is the **sea breeze**.'))
        ] },
        { type: 'check', question: mc('p8sb-c2', 'explain', q('Gió biển cứ đưa không khí vào đất. Không khí trên đất cứ dâng lên. Khi đã lên cao, tính chung không khí ấy đi về phía nào?', 'The sea breeze keeps bringing air to the land, and air over the land keeps rising. Once high up, where does that air go overall?'), [
          [q('Về phía biển, rồi hạ xuống', 'Back towards the sea, then down'), q('Có lối về thì vòng gió mới chạy tiếp được.', 'With a way back, the loop can keep running.'), 1],
          [q('Vào sâu trong đất liền mãi', 'Further and further inland'), q('Nếu vậy thì không khí trên biển vơi đi mãi. Lấy gì bù vào?', 'Then the air over the sea would keep running out. What would replace it?')],
          [q('Dừng lại ngay trên bãi cát', 'It stops right above the beach'), q('Bên dưới vẫn đẩy lên không ngừng. Chỗ ấy chứa mãi được không?', 'More keeps coming from below. Can that place hold it all?')]
        ], q('Không khí đi thành vòng, giống nước trong nồi đang đun. Đó là đối lưu. Vì ở trên cao nên đứng dưới bãi con không thấy luồng gió quay về.', 'The air goes round in a loop, like water in a heated pot. That is convection. The return wind is high up, so you do not feel it on the beach.')) },
        { type: 'chain', title: q('Khi nào gió đổi chiều, khi nào nó biến mất?', 'When does the breeze turn, and when does it vanish?'), items: [
          item(figLoop, q('Vòng gió ban ngày: vào đất ở dưới, dâng lên trên đất, ra biển ở trên cao, hạ xuống trên biển.', 'The daytime loop: inland near the surface, up over the land, out to sea high up, down over the sea.'), q('Còn nắng, đất còn nóng hơn biển thì vòng gió này còn chạy.', 'While the sun shines and the land stays hotter than the sea, this loop keeps going.')),
          item(figNight, altNight, q('Đêm trời quang, đất nguội hơn biển. Vòng gió đảo chiều, **gió đất** thổi ra biển, thường nhẹ hơn gió biển.', 'On a clear night the land gets cooler than the sea. The loop turns round and a **land breeze** blows out, usually more gently.')),
          item(figBig, altBig, q('Gió mùa hay gió bão mạnh hơn nhiều, có thể át hẳn gió biển và gió đất.', 'Monsoon or storm winds are much stronger and can hide sea and land breezes completely.'))
        ] },
        { type: 'chain', title: q('Nước là kho giữ nhiệt', 'Water is a store of heat'), items: [
          item(figCool, q('Khay cát và khay nước cùng nóng như nhau rồi cùng mất nhiệt. Cột đỏ ở cát tụt nhiều, ở nước tụt ít.', 'Sand and water start equally hot and lose the same heat. The red column drops a lot in sand and little in water.'), q('Nước nhận nhiều nhiệt mới ấm lên một chút, nên khi nguội đi một chút nó cũng nhả ra nhiều nhiệt.', 'Water takes a lot of heat to warm a little, so when it cools a little it also gives out a lot.')),
          item(figRange, altRange, q('Nhờ gió từ biển thổi vào, nhiệt độ ven biển thường ít dao động hơn nơi nằm sâu trong đất liền.', 'With wind from the sea, temperatures on the coast usually swing less than far inland.')),
          item(figUse, q('Túi chườm nước ấm và két nước làm mát của xe.', 'A warm-water pack and the cooling radiator of a car.'), q('Túi chườm dùng nước ấm để ấm lâu. Két nước ô tô dùng nước để chở nhiệt ra khỏi động cơ.', 'A warm pack uses water to stay warm for long. A car radiator uses water to carry heat away from the engine.'))
        ] },
        { type: 'callout', kind: 'warning', text: q('Bị dòng nước cuốn ra xa, con giữ bình tĩnh, đừng bơi ngược dòng. Hãy bơi ngang theo bờ, hoặc thả nổi, vẫy tay và gọi cứu hộ.', 'If a current pulls you out, stay calm and do not swim against it. Swim sideways along the shore, or float, wave and call the lifeguard.') },
        { type: 'callout', kind: 'warning', text: q('Nghe tiếng sấm là lên bờ ngay, vào nhà kiên cố hoặc ô tô đóng kín. Đợi 30 phút sau tiếng sấm cuối cùng mới ra lại.', 'When you hear thunder, leave the water at once and go into a solid building or a closed car. Wait 30 minutes after the last thunder.') }
      ] },
      summary: {
        figure: { svg: figSummary, alt: q('Đất và cát đổi nhiệt độ nhanh, nước đổi chậm. Ban ngày gió từ biển vào, ban đêm gió từ đất ra.', 'Land and sand change temperature fast, water slowly. By day the wind comes from the sea, by night from the land.') },
        keyPoints: [
          item(figPair, altPair, q('Cùng khối lượng, cùng lượng nhiệt, nước nóng lên ít hơn cát.', 'Same mass, same heat: water warms less than sand.')),
          item(figMix, q('Sóng trộn nước ấm với nước mát.', 'Waves mix warm and cool water.'), q('Biển còn trải nhiệt xuống sâu, trộn đều và bay hơi.', 'The sea also spreads heat deep, mixes and evaporates.')),
          item(figPush, altPush, q('Không khí mát tràn vào, đẩy không khí ấm lên.', 'Cool air slides in and pushes warm air up.')),
          item(figNight, altNight, q('Đất nguội hơn biển thì gió đổi chiều.', 'When land is cooler than sea, the breeze turns.')),
          item(figBig, altBig, q('Gió mùa mạnh có thể át gió biển và gió đất.', 'Strong monsoon winds can hide both breezes.'))
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Con đã biết đối lưu làm nước trong nồi chạy thành vòng. Ở bờ biển, vòng ấy rộng nhiều ki-lô-mét.', 'You know convection makes water go round in a pot. On a coast the loop is kilometres wide.') },
          { lesson: 'p8-thermal-energy', note: q('Vật nhận nhiệt thì nội năng tăng. Bài này cho thấy nhiệt độ của mỗi chất tăng nhiều ít khác nhau.', 'Taking in heat raises internal energy. This lesson shows that the temperature rise differs between materials.') }
        ]
      },
      practice: { questions: [
        { id: 'p8sb-p1', type: 'numeric', kind: 'compute',
          prompt: q('Muốn nóng thêm 1 °C, mỗi ki-lô-gam nước cần nhiệt gấp 5 lần mỗi ki-lô-gam cát. Giả sử 8 kg cát và 4 kg nước nhận nhiệt như nhau. Cát nóng thêm 15 °C. Nước nóng thêm bao nhiêu độ?', 'To warm by 1 °C, each kilogram of water needs 5 times the heat of sand. Suppose 8 kg of sand and 4 kg of water take in equal heat. The sand warms by 15 °C. How much does the water warm?'),
          answer: 6, tolerance: 0, unit: q('°C', '°C'),
          wrongFeedback: q('Con đổi 4 kg nước thành số ki-lô-gam cát cần cùng lượng nhiệt, rồi so với 8 kg cát.', 'Turn the 4 kg of water into the mass of sand that needs the same heat, then compare it with 8 kg of sand.'),
          commonErrors: [
            { value: 3, feedback: q('Con đã tính tới số 5. Khối lượng hai bên có bằng nhau không?', 'You have used the 5. Are the two masses equal?') },
            { value: 30, feedback: q('Con đã tính tới khối lượng. Còn điều khác nhau giữa nước và cát thì sao?', 'You have used the masses. What about the difference between water and sand?') },
            { value: 75, feedback: q('Nước cần nhiều nhiệt hơn thì nóng lên nhiều hơn hay ít hơn cát?', 'If water needs more heat, does it warm more or less than sand?') }
          ],
          explain: q('4 kg nước cần nhiệt như 4 × 5 = 20 kg cát. Lượng nhiệt làm 8 kg cát nóng thêm 15 °C chia cho 20 kg cát thì được 8 × 15 : 20 = 6 °C.', '4 kg of water needs as much heat as 4 × 5 = 20 kg of sand. The heat that warms 8 kg of sand by 15 °C would warm 20 kg by 8 × 15 ÷ 20 = 6 °C.') },
        mc('p8sb-p2', 'connect', q('Ở bài Năng lượng nhiệt, con biết vật nhận nhiệt thì nội năng tăng. Khay cát và khay nước trong hình nhận nhiệt như nhau, không mất đi đâu. Cát nóng lên nhiều hơn. Nội năng bên nào tăng nhiều hơn?', 'In the thermal energy lesson you learned that heat raises internal energy. The two boxes take in equal heat and lose none. The sand gets hotter. Whose internal energy rises more?'), [
          [q('Khay cát tăng nhiều hơn', 'The sand box, by more'), q('Con đang so nhiệt độ. Nội năng tăng thêm thì phải so lượng nào?', 'You are comparing temperatures. Which quantity tells how much internal energy was added?')],
          [q('Hai khay tăng bằng nhau', 'Both by the same amount'), q('Nhận vào bao nhiêu nhiệt thì nội năng tăng bấy nhiêu.', 'Internal energy rises by just the heat taken in.'), 1],
          [q('Khay nước tăng nhiều hơn', 'The water box, by more'), q('Nước cần nhiều nhiệt để nóng lên. Ở đây nó có được nhận nhiều hơn cát không?', 'Water needs a lot of heat to warm up. Did it get more than the sand here?')]
        ], q('Nhiệt độ tăng khác nhau nhưng năng lượng nhận vào như nhau. Nước nhận đủ phần của mình, chỉ là nhiệt kế nhích lên ít hơn.', 'The temperatures rise differently, yet the energy taken in is equal. The water got its full share; its thermometer just moved less.'),
          { svg: figEnergy, alt: q('Khay cát và khay nước, mỗi khay có ba mũi tên nhiệt giống nhau đi vào.', 'A box of sand and a box of water, each with three equal heat arrows going in.') }),
        mc('p8sb-p3', 'what-if', q('Sau mưa lớn, nước sông đục phù sa tràn ra phủ mặt vịnh. Trời nắng mà lặng sóng. So với hôm nước trong và có sóng, lớp nước trên mặt thế nào?', 'After heavy rain, muddy river water covers the bay. It is sunny and there are no waves. Compared with a day of clear water and waves, how is the top layer?'), [
          [q('Ấm lên nhiều hơn', 'It warms more'), q('Nắng bị giữ ở gần mặt, lại không có gì trộn xuống dưới.', 'The sunlight is caught near the top and nothing mixes it down.'), 1],
          [q('Ấm lên ít hơn', 'It warms less'), q('Hạt phù sa chặn nắng xuống sâu. Vậy phần nắng ấy dừng ở đâu?', 'Mud stops sunlight from going deep. So where does that sunlight end up?')],
          [q('Ấm lên như nhau', 'It warms the same'), q('Con xem lại hai việc trải nhiệt xuống dưới. Hôm nay cả hai có còn không?', 'Recall the two things that spread heat downwards. Are both still there today?')]
        ], q('Hạt phù sa hấp thụ nắng ngay lớp trên, còn sóng thì không có để trộn nước mát lên. Nhiệt dồn vào một lớp mỏng, gần giống ở mặt cát.', 'The mud absorbs the sunlight in the top layer, and no waves bring cool water up. The heat stays in a thin layer, rather like on sand.'),
          { svg: figMud, alt: q('Một lớp nước đục phẳng lặng nằm trên lớp nước biển trong, phía trên có nắng.', 'A flat layer of muddy water lies on clear sea water under the sun.') }),
        mc('p8sb-p4', 'find-error', q('Huy nói: “Mùa hè, biển làm thành phố ven biển mát hơn. Vậy mùa đông, biển cũng làm nơi ấy lạnh thêm.” Huy sai ở đâu?', 'Huy says, “In summer the sea cools a coastal city. So in winter the sea makes it colder too.” Where is he wrong?'), [
          [q('Mùa hè, biển làm nơi ấy nóng thêm', 'In summer the sea makes the city hotter'), q('Trưa hè, con ra gần biển thấy đỡ nóng hay nóng hơn?', 'On a summer noon, do you feel cooler or hotter near the sea?')],
          [q('Mùa đông, gió không qua mặt biển', 'In winter no wind blows across the sea'), q('Mùa nào trên biển cũng có gió. Con xét nhiệt độ của nước.', 'There is wind over the sea in every season. Think about the water temperature.')],
          [q('Mùa đông, biển thường ấm hơn đất', 'In winter the sea is often warmer'), q('Biển nguội chậm nên vẫn còn giữ nhiệt của mùa hè.', 'The sea cools slowly, so it still holds summer heat.'), 1]
        ], q('Biển còn giữ nhiệt nhận từ mùa hè và nhả ra dần. Nơi có gió từ biển thổi vào thường mát hơn vào mùa hè và đỡ lạnh hơn vào mùa đông.', 'The sea keeps the heat it took in during summer and gives it out slowly. Places with wind off the sea are usually cooler in summer and milder in winter.')),
        mc('p8sb-p5', 'real-world', q('Thuyền đánh cá ngày xưa chạy bằng buồm. Vào những ngày trời quang, không có gió mùa, lịch nào được gió đẩy giúp cả lượt đi lẫn lượt về?', 'Fishing boats once ran on sails. On clear days without monsoon winds, which timetable gets help from the wind both out and back?'), [
          [q('Đi lúc giữa trưa, về lúc nửa đêm', 'Leave at noon, return at midnight'), q('Con vẽ mũi tên gió lúc giữa trưa. Thuyền đi xuôi hay ngược mũi tên ấy?', 'Draw the wind arrow at noon. Does the boat go with it or against it?')],
          [q('Đi trước bình minh, về lúc xế chiều', 'Leave before dawn, return mid-afternoon'), q('Lượt đi có gió đất, lượt về có gió biển.', 'The land breeze helps on the way out, the sea breeze on the way back.'), 1],
          [q('Đi lúc giữa buổi sáng, về lúc xế chiều', 'Leave mid-morning, return mid-afternoon'), q('Lượt về ổn rồi. Giữa buổi sáng nắng đã lên, gió đang thổi từ đâu tới?', 'The way back is fine. By mid-morning the sun is up; where does the wind come from?')]
        ], q('Cuối đêm đất nguội hơn biển nên gió thổi ra khơi. Buổi chiều đất nóng nên gió thổi vào bờ. Thuyền ngày nay có máy, nhưng vẫn phải theo bản tin thời tiết biển.', 'Late at night the land is cooler, so the wind blows out. In the afternoon the land is hot, so it blows in. Boats now have engines but must still follow the marine forecast.'),
          { svg: figBoat, alt: q('Một chiếc thuyền buồm trên biển và ngôi nhà của làng chài trên bờ.', 'A sailing boat on the sea and a house of the fishing village on the shore.') }),
        { id: 'p8sb-p6', type: 'order', kind: 'explain',
          prompt: q('Bốn buổi chiều trời quang, không có gió mùa. Chỉ xét nhiệt độ (số giả sử), con xếp gió biển từ yếu nhất đến mạnh nhất.', 'Four clear afternoons without monsoon winds. Going by temperature only (assumed numbers), order the sea breezes from weakest to strongest.'),
          items: [
            { text: q('Đất 30 °C, biển 28 °C', 'Land 30 °C, sea 28 °C') },
            { text: q('Đất 40 °C, biển 35 °C', 'Land 40 °C, sea 35 °C') },
            { text: q('Đất 36 °C, biển 29 °C', 'Land 36 °C, sea 29 °C') },
            { text: q('Đất 33 °C, biển 22 °C', 'Land 33 °C, sea 22 °C') }
          ],
          wrongFeedback: q('Ngày nóng nhất chưa chắc có gió mạnh nhất. Gió này sinh ra từ sự khác nhau giữa hai bên.', 'The hottest day need not have the strongest wind. This breeze comes from the difference between the two sides.'),
          explain: q('Con lấy nhiệt độ đất trừ nhiệt độ biển, được 2, 5, 7 và 11 °C. Chênh lệch càng lớn, gió biển thường càng mạnh. Ngày đất nóng 40 °C lại chưa phải ngày gió mạnh nhất.', 'Subtract the sea from the land: 2, 5, 7 and 11 °C. The bigger the difference, the stronger the sea breeze tends to be. The day with land at 40 °C is not the windiest.') }
      ] },
      apply: {
        intro: q('Giờ con dùng hiểu biết về nước, đất và gió để đọc số liệu và chọn cách làm.', 'Now use what you know about water, land and wind to read data and choose what to do.'),
        questions: [
          mc('p8sb-a1', 'real-world', q('Ba máy đo đặt trên sân bê tông, trong chậu nước nhỏ và dưới hồ sâu, nhưng nhãn bị rơi mất. Hình là nhiệt độ một ngày nắng (số giả sử). Ghép thế nào cho hợp lí?', 'Three sensors sat on a concrete yard, in a small tub of water and in a deep lake, but their labels fell off. The graph shows one sunny day (made-up data). Which match makes sense?'), [
            [q('A là hồ, B là sân, C là chậu', 'A lake, B yard, C tub'), q('Sân thì hợp rồi. Hồ và chậu, bên nào nhiều nước hơn?', 'The yard fits. Lake or tub: which has more water?')],
            [q('A là sân, B là chậu, C là hồ', 'A yard, B tub, C lake'), q('Hồ thì hợp rồi. Bê tông và nước, bên nào đổi nhiệt độ nhanh hơn?', 'The lake fits. Concrete or water: which changes temperature faster?')],
            [q('A là chậu, B là sân, C là hồ', 'A tub, B yard, C lake'), q('Dao động nhiều nhất là sân, ít nhất là hồ.', 'The yard swings most, the lake least.'), 1]
          ], q('Bê tông nóng nhanh, nguội nhanh nên đường B lên xuống nhiều nhất. Hồ nhiều nước nên đường C gần như nằm ngang. Chậu cũng là nước nhưng ít nên ở giữa.', 'Concrete warms and cools fast, so B swings most. The lake holds a lot of water, so C is almost flat. The tub is water too, but only a little, so it lies between.'),
            { svg: figCurves, alt: q('Đồ thị nhiệt độ trong 24 giờ có ba đường. B lên xuống nhiều nhất, A lên xuống vừa, C gần như nằm ngang.', 'A 24-hour temperature graph with three lines. B swings most, A swings moderately, C is almost flat.') }),
          mc('p8sb-a2', 'real-world', q('Đêm trên núi lạnh, bác Tư đặt thùng trữ nhiệt trong nhà kính. Giả sử ban ngày thùng nào cũng ấm thêm 10 °C, đêm nguội lại như cũ. Thùng nào toả ra nhiều nhiệt nhất?', 'Mountain nights are cold, so Mr Tu puts a heat store in his greenhouse. Suppose each store warms by 10 °C by day and cools back at night. Which one gives out the most heat?'), [
            [q('100 kg nước', '100 kg of water'), q('Mỗi ki-lô-gam nước giữ nhiều nhiệt gấp khoảng năm lần cát.', 'Each kilogram of water holds about five times as much heat as sand.'), 1],
            [q('100 kg cát khô', '100 kg of dry sand'), q('Cát ấm lên nhanh vì cần ít nhiệt. Vậy đêm xuống nó có nhiều nhiệt để trả lại không?', 'Sand warms fast because it needs little heat. So has it much to give back at night?')],
            [q('200 kg cát khô', '200 kg of dry sand'), q('Nhiều cát hơn thì trữ được nhiều hơn thật. Con so tiếp gấp 2 với gấp 5.', 'More sand does store more. Now compare 2 times with 5 times.')]
          ], q('Tính theo cát, 100 kg nước trữ nhiệt như khoảng 500 kg cát khô, vẫn hơn 200 kg cát. Cùng trữ chừng ấy nhiệt, thùng nước nhẹ hơn thùng cát nhiều.', 'Counted in sand, 100 kg of water stores as much heat as about 500 kg of dry sand, still more than 200 kg. For the same store of heat, water weighs far less.')),
          { id: 'p8sb-a3', type: 'open', kind: 'explain',
            prompt: q('Cô Sáu nướng cá trên bãi biển lúc 2 giờ chiều nắng và lúc 4 giờ sáng trời quang. Mỗi lúc nên đặt bếp phía biển hay phía đất để khói không bay vào khách? Hôm có gió mùa mạnh thì sao?', 'Ms Sau grills fish on the beach at 2 on a sunny afternoon and at 4 on a clear morning. Each time, sea side or land side, to keep smoke off the guests? What about a day of strong monsoon wind?'),
            figure: { svg: figGrill, alt: q('Khách ngồi giữa bãi. Hai chỗ có thể đặt bếp: phía biển và phía đất, đều có dấu hỏi.', 'Guests sit in the middle of the beach. The grill can go on the sea side or the land side, both marked with a question mark.') },
            points: [
              q('2 giờ chiều gió từ biển thổi vào, nên đặt bếp phía đất.', 'At 2 p.m. the wind blows in from the sea, so the grill goes on the land side.'),
              q('4 giờ sáng gió từ đất thổi ra, nên đặt bếp phía biển.', 'At 4 a.m. the wind blows out from the land, so it goes on the sea side.'),
              q('Hôm gió mùa mạnh thì phải xem hướng gió thật rồi mới đặt.', 'With a strong monsoon wind, check the real wind direction first.')
            ],
            model: q('Buổi chiều đất nóng hơn biển, gió thổi vào, nên đặt bếp phía đất. Gần sáng đất nguội hơn biển, gió thổi ra, nên chuyển bếp sang phía biển. Hôm gió mùa mạnh thì quy luật này không còn dùng được, cô phải xem khói bay về đâu.', 'In the afternoon the land is hotter, the wind blows in, so the grill goes on the land side. Near dawn the land is cooler, the wind blows out, so move it to the sea side. With a strong monsoon this rule fails; watch where the smoke goes.'),
            explain: q('Khói phải bay khỏi khách. Người lớn lo việc bếp than. Than nóng không được vùi trong cát, vì cát giữ nóng rất lâu và người khác có thể giẫm phải.', 'The smoke must drift away from the guests. Adults handle the charcoal. Never bury hot coals in sand: it keeps them hot and someone may step there.') }
        ],
        mission: q('Con để một bát nước và một bát cát khô (hoặc đất khô) nặng bằng nhau ở chỗ nắng, cạnh nhau. Sau một giờ, con dùng nhiệt kế đo, hoặc chạm nhẹ tay bên cạnh người lớn. Con đo lại sau khi mặt trời lặn một giờ. Bên nào đổi nhiều hơn?', 'Put a bowl of water and a bowl of dry sand (or dry soil) of equal mass side by side in the sun. After an hour, measure with a thermometer, or touch lightly with an adult beside you. Measure again an hour after sunset. Which changed more?')
      },
      review: { cards: [
        { id: 'p8sb-r1', front: q('Vì sao biển nóng lên chậm hơn cát? Con kể ít nhất ba lí do.', 'Why does the sea warm more slowly than sand? Give at least three reasons.'), back: q('Mỗi ki-lô-gam nước cần nhiều nhiệt hơn, nắng xuống sâu, sóng trộn đều, nước bay hơi mang nhiệt đi.', 'Each kilogram of water needs more heat, sunlight goes deep, waves mix it, and evaporation takes heat away.') },
        { id: 'p8sb-r2', front: q('Gió biển thổi khi nào, về hướng nào?', 'When does a sea breeze blow, and which way?'), back: q('Ban ngày trời nắng, khi đất nóng hơn biển. Gió thổi từ biển vào đất.', 'On a sunny day, when the land is hotter than the sea. It blows from sea to land.') },
        { id: 'p8sb-r3', front: q('Vì sao ban đêm gió ở bờ biển đổi chiều?', 'Why does the coastal breeze turn at night?'), back: q('Đất nguội nhanh nên mát hơn biển. Không khí mát trên đất tràn ra biển, gọi là gió đất.', 'Land cools fast and becomes cooler than the sea. Cool air over the land slides out: the land breeze.') },
        { id: 'p8sb-r4', front: q('Không khí ấm trên đất đi lên nhờ đâu?', 'What makes the warm air over the land go up?'), back: q('Không khí mát nặng hơn tràn vào bên dưới và đẩy nó lên.', 'Cooler, heavier air slides in underneath and pushes it up.') },
        { id: 'p8sb-r5', front: q('Khi nào con không thấy gió biển dù trời nắng?', 'When might you notice no sea breeze even in sunshine?'), back: q('Khi đất và biển ấm gần bằng nhau, hoặc khi gió mùa, gió bão mạnh át mất.', 'When land and sea are about equally warm, or when strong monsoon or storm winds hide it.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
