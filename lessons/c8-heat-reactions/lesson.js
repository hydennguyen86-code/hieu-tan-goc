/* KHTN 8: phản ứng toả nhiệt, phản ứng thu nhiệt: nhận biết bằng nhiệt kế, ứng dụng và an toàn.
 * Scope, terms and order checked against the grade-8 curriculum topic; no text, exercise or number set copied. All pictures are our own SVG.
 * Sources, read 2026-12-26 ([page] = page read, [extract] = search extract only):
 * - Quicklime + water gives corrosive calcium hydroxide and much heat; that heat has set fire to nearby wood and straw; burns skin; flush with water:
 *   CAMEO Chemicals (NOAA), Calcium oxide [page] https://cameochemicals.noaa.gov/chemical/311
 * - Citric acid + sodium hydrogencarbonate is endothermic: RSC Education, Cool it / Cold reactions [extract] https://edu.rsc.org/resources/cool-it/603.article
 * - Hydrated barium hydroxide + ammonium chloride, both solid: endothermic, about -20 °C, ammonia, fume cupboard: RSC Education [extract]
 *   https://edu.rsc.org/experiments/endothermic-solid-solid-reactions/739.article
 * - Instant cold pack: urea or an ammonium salt dissolving in water: https://en.wikipedia.org/wiki/Ice_pack [page]
 * - Iron hand warmer: iron, water, salt, carbon; iron is oxidised by air; warm for hours: https://en.wikipedia.org/wiki/Hand_warmer [page];
 *   not directly on skin, not during sleep: maker's safety data sheet (hand warmer, iron 50-70%) [page] https://pdf.lowes.com/productdocuments/ebe0f9ad-989c-4118-bdbc-9971a89af83b/13539466.pdf
 * - Self-heating food pack with quicklime and water: https://en.wikipedia.org/wiki/Self-heating_food_packaging [page]
 * - Linseed oil dries by oxidation and gives off heat; a pile of rags holds it in and can catch fire; dry them flat on concrete:
 *   Fire and Emergency New Zealand, Heads Up 23, 03/9/2015 [page] https://www.fireandemergency.nz/assets/Documents/Heads-up/Heads-Up-023-Hazards-of-Linseed-Oil.pdf ;
 *   single layer on concrete: US National Park Service, 01/12/2016 [page] https://nps.gov/articles/fire-prevention-52-spontaneous-combustion.htm
 * - Heat burn: cool running water for 20 minutes, no creams or oils: NHS, reviewed 31/3/2026 [page] https://www.nhs.uk/conditions/burns-and-scalds/treatment/
 * - Chemical burn: call the ambulance, brush off dry powder, then running water for about 1 hour, nothing else on it: NHS, reviewed 05/6/2024 [page]
 *   https://www.nhs.uk/conditions/acid-and-chemical-burns/ . Vietnamese pages say at least 20 minutes [extract]; the lesson says "at least 20 minutes and until help comes".
 * - Sprain: cold pack in a towel, up to 20 minutes; no heat in the first days; cannot put weight on it: get medical advice: NHS, reviewed 23/4/2024 [page]
 *   https://www.nhs.uk/conditions/sprains-and-strains/
 * Temperatures in the lesson are invented round numbers ("giả sử"). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, M = KL.widgets['c8-heat-reactions/heat-lab'].model, D = M.draw, q = M.q, card = S.card;
  var line = D.line, rect = D.rect, dot = D.dot, lab = D.lab, arrow = D.arrow, thermo = D.thermo, cup = D.cup, steam = D.steam, heat = D.heat, pack = D.pack;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#0f766e', ORANGE = '#c2410c';
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function item(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function flame(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' C' + (x - 20 * k) + ',' + (y - 14 * k) + ' ' + (x - 8 * k) + ',' + (y - 30 * k) + ' ' + x + ',' + (y - 44 * k) + ' C' + (x + 6 * k) + ',' + (y - 28 * k) + ' ' + (x + 22 * k) + ',' + (y - 16 * k) + ' ' + x + ',' + y + ' Z" fill="#fb923c" stroke="' + RED + '" stroke-width="2.5"/>'; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }

  /* ---------- hook ---------- */
  var figHook = card('<rect x="12" y="12" width="376" height="206" rx="12" fill="#1e3a5f"/><path d="M12,150 L90,70 L150,130 L230,50 L388,170 V206 Q388,218 376,218 H24 Q12,218 12,206 Z" fill="#cbd5e1"/>' +
    [[40, 40], [120, 34], [180, 60], [270, 36], [330, 66], [360, 110], [60, 90]].map(function (p) { return dot(p[0], p[1], 3, '#ffffff', '#ffffff'); }).join('') +
    line('M62,196 V176 Q62,150 92,150 H250', '#dc2626', 30) + '<path d="M236,132 H262 Q300,132 300,160 Q300,186 262,186 H236 Z" fill="#f5d0b0" stroke="' + INK + '" stroke-width="2.5"/>' + pack(272, 128) +
    rect(318, 168, 56, 38, '#94a3b8', INK, 4) + line('M322,168 l8,-7 l8,7 l8,-7 l8,7 l8,-7 l8,7', INK, 2.5), 230);

  /* ---------- which way does heat go ---------- */
  var figExo = card(cup(200, 40, 84, 96, '#fed7aa', 'bubbles') + heat(200, 74, 1) + thermo(360, 26, 60, RED) + lab(190, 172, 'Nhiệt đi ra', 'Heat goes out', RED), 206);
  var figEndo = card(cup(200, 40, 84, 96, '#bfdbfe', 'bubbles') + heat(200, 74, -1) + thermo(360, 26, 5, BLUE) + lab(190, 172, 'Nhiệt đi vào', 'Heat goes in', BLUE), 206);
  function parts(y, n, color) { var s = ''; for (var i = 0; i < n; i++) s += '<rect class="part" x="' + (232 + 27 * i) + '" y="' + y + '" width="22" height="30" fill="' + color + '"/>'; return s; }
  var figBonds = card(lab(14, 48, 'Phá liên kết', 'Break bonds', BLUE, 'start') + parts(28, 3, BLUE) + lab(14, 118, 'Tạo liên kết', 'Make bonds', RED, 'start') + parts(98, 5, RED), 166);
  var figMatch = card(rect(70, 92, 44, 100, '#fef3c7', '#b45309', 5) + line('M92,92 V78', INK, 3) + line('M206,58 L112,78', '#92703a', 7) + flame(104, 84, 0.7) +
    rect(280, 92, 44, 100, '#fef3c7', '#b45309', 5) + line('M302,92 V80', INK, 3) + flame(302, 82, 1.1) + arrow(338, 62, 374, 46, RED) + arrow(266, 62, 230, 46, RED) + S.arrow(150, 142, 236, 142, INK, 4), 206);

  /* ---------- measuring ---------- */
  var figMeasure = card(cup(80, 60, 84, 96, '#dbeafe', '') + thermo(80, 26, 25, GREY) + cup(250, 60, 84, 96, '#fed7aa', 'bubbles') + thermo(250, 26, 50, RED) + S.arrow(136, 100, 192, 100, INK, 4) +
    lab(80, 188, 'Trước', 'Before', GREY) + lab(250, 188, 'Sau', 'After', RED), 222);
  var figSweat = card('<path d="M12,130 H388 V166 Q388,176 378,176 H22 Q12,176 12,166 Z" fill="#f5d0b0"/>' + [70, 200, 330].map(function (x) { return '<path d="M' + x + ',98 C' + (x + 16) + ',116 ' + (x + 14) + ',130 ' + x + ',130 C' + (x - 14) + ',130 ' + (x - 16) + ',116 ' + x + ',98 Z" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2.5"/>'; }).join('') +
    steam([70, 200, 330], 88) + arrow(120, 170, 120, 138, RED) + arrow(270, 170, 270, 138, RED), 190);
  var figCold = card(rect(20, 30, 150, 90, '#e0f2fe', BLUE, 16) + rect(76, 48, 78, 54, '#7dd3fc', BLUE, 12) + [34, 46, 58, 40, 52, 34, 58].map(function (x, i) { return dot(x, 48 + 9 * i, 4, '#ffffff', GREY); }).join('') + S.arrow(182, 75, 222, 75, INK, 4) +
    rect(232, 30, 150, 90, '#7dd3fc', BLUE, 16) + thermo(307, 18, 5, BLUE) + lab(95, 158, 'Hạt và nước', 'Grains, water', INK) + lab(307, 158, 'Hạt tan', 'Dissolved', BLUE), 196);

  /* ---------- uses ---------- */
  var figFuel = card(rect(20, 120, 104, 40, '#cbd5e1') + flame(52, 118, 0.6) + flame(92, 118, 0.6) + rect(32, 52, 80, 38, '#e2e8f0') + steam([56, 88], 44) +
    '<path d="M150,140 V118 H172 L188,94 H226 L240,118 H254 V140 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="2.5"/>' + dot(176, 142, 12, '#1f2937') + dot(230, 142, 12, '#1f2937') +
    rect(290, 90, 92, 70, '#e2e8f0') + '<path d="M304,90 L310,40 H330 L336,90 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + '<path d="M362,98 L346,126 H358 L350,152 L374,120 H361 Z" fill="#fde047" stroke="' + INK + '" stroke-width="2"/>', 180);
  var figIron = card(pack(200, 88) + [[70, 40], [90, 130], [330, 44], [320, 134]].map(function (p) { return dot(p[0], p[1], 9, '#ef4444') + dot(p[0] + 15, p[1], 9, '#ef4444'); }).join('') + S.arrow(106, 48, 138, 62, GREY, 3) + S.arrow(122, 126, 142, 114, GREY, 3) + S.arrow(320, 50, 264, 66, GREY, 3) + S.arrow(312, 128, 262, 112, GREY, 3) +
    lab(200, 164, 'Oxygen gặp bột sắt', 'Oxygen meets iron', INK), 200);

  /* ---------- danger ---------- */
  var figLime = card(cup(200, 62, 120, 100, '#e2e8f0', 'solids') + [170, 190, 212, 230].map(function (x, i) { return dot(x, 100 + 6 * (i % 2), 6, '#ffffff', GREY); }).join('') + steam([172, 200, 228], 54) + arrow(272, 104, 318, 90, RED) + arrow(128, 104, 82, 90, RED) + lab(200, 194, 'Không có lửa', 'No fire under it', INK), 230);
  function bars(a, b) { return [['Sinh ra', 'Made', a, ORANGE], ['Thoát ra', 'Lost', b, BLUE]].map(function (z, i) { var y = 44 + 56 * i; return lab(14, y, z[0], z[1], INK, 'start') + '<rect class="bar" x="142" y="' + (y - 17) + '" width="' + 28 * z[2] + '" height="28" fill="' + z[3] + '"/>'; }).join(''); }
  var figTrap = card(bars(6, 2) + thermo(364, 18, 90, RED), 146);

  /* ---------- summary ---------- */
  var figSummary = card(
    box(12, 12, 376, 62, '#f1f5f9', INK) + lab(200, 38, 'Phản ứng tạo chất mới', 'A reaction makes something new') + S.arrow(103, 78, 103, 112, RED, 4) + S.arrow(297, 78, 297, 112, BLUE, 4) +
    box(12, 118, 182, 232, '#fee2e2', RED) + box(206, 118, 182, 232, '#dbeafe', BLUE) +
    lab(103, 146, 'Toả nhiệt', 'Exothermic', RED) + lab(297, 146, 'Thu nhiệt', 'Endothermic', BLUE) + lab(103, 202, 'Nhiệt đi ra', 'Heat goes out') + lab(297, 202, 'Nhiệt đi vào', 'Heat goes in') +
    lab(103, 258, 'Cốc ấm lên', 'Cup warms') + lab(297, 258, 'Cốc lạnh đi', 'Cup cools') + lab(103, 314, 'Đốt than', 'Burning coal', GREY) + lab(297, 314, 'Nung đá vôi', 'Making lime', GREY) +
    S.arrow(103, 354, 103, 402, RED, 4) + lab(256, 376, 'không thoát kịp', 'cannot escape', RED) + box(12, 408, 376, 62, '#ffedd5', ORANGE) + lab(200, 434, 'Nóng dần, bỏng hoặc cháy', 'Hotter, then burns or fire'), 484);

  /* ---------- questions ---------- */
  function axes(h) { return line('M46,20 V' + h + ' H386', INK, 3) + same(24, 36, '°C', INK) + lab(320, h + 26, 'Thời gian', 'Time', INK); }
  var PLATE = function (t) { return Math.round((190 - 0.34 * t) * 10) / 10; };
  var figPlate = card(axes(190) + line('M46,' + PLATE(300) + ' H386', GREY, 3, ' class="plate" stroke-dasharray="8 7"') +
    line('M46,' + PLATE(26) + ' C80,150 110,' + PLATE(300) + ' 150,' + PLATE(300) + ' C180,' + PLATE(300) + ' 178,' + PLATE(420) + ' 206,' + PLATE(420) + ' C238,' + PLATE(420) + ' 236,' + PLATE(300) + ' 280,' + PLATE(300) + ' H384', RED, 5, ' class="powder" data-peak="' + PLATE(420) + '"') +
    lab(330, 44, 'Bột', 'Powder', RED) + lab(272, 124, 'Đĩa nung 300 °C', 'Plate 300 °C', GREY), 250);
  var ROOM = 26, AT = function (t) { return Math.round((190 - (t - 20) * 5) * 10) / 10; };
  var cool = ''; for (var x = 130; x <= 384; x += 4) cool += ' L' + x + ',' + AT(ROOM + 22 * Math.exp(-(x - 130) / 55));
  var figCurve = card(axes(190) + line('M46,' + AT(ROOM) + ' H386', GREY, 3, ' class="room" stroke-dasharray="8 7"') + line('M46,' + AT(ROOM) + ' H62 C86,' + AT(ROOM) + ' 100,' + AT(48) + ' 130,' + AT(48) + cool, RED, 5, ' class="reading"') +
    lab(285, 40, 'Nhiệt độ phòng', 'Room temperature', GREY) + S.arrow(362, 72, 362, 150, GREY, 3), 250);
  var figLemon = card(cup(100, 40, 84, 90, '#dbeafe', 'grains') + cup(300, 40, 84, 90, '#fef9c3', 'bubbles') + lab(100, 164, 'Nước lọc', 'Plain water') + lab(300, 164, 'Nước chanh', 'Lemon juice') +
    same(100, 216, '28 → 27 °C', BLUE) + same(300, 216, '28 → 22 °C', BLUE), 236);
  var figMeal = card('<path d="M60,40 H340 L326,196 H74 Z" fill="#f8fafc" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M64,44 H336 L332,98 H68 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="2.5"/>' + [90, 110, 130, 268, 288, 308].map(function (v, i) { return dot(v, 82 - 4 * (i % 3), 6, '#ffffff', GREY); }).join('') + lab(200, 66, 'Cơm', 'Rice') +
    rect(96, 136, 208, 56, '#cbd5e1', INK, 8) + lab(200, 160, 'Gói vôi sống', 'Quicklime bag'), 210);
  var figShed = card('<rect x="50" y="86" width="300" height="118" fill="#fef9c3" stroke="' + INK + '" stroke-width="3"/>' + line('M30,92 L150,30 M184,30 L200,22 L370,92', INK, 7) + [[158, 44], [172, 60], [160, 78]].map(function (p) { return line('M' + p[0] + ',' + p[1] + ' l-3,10', BLUE, 4); }).join('') +
    rect(66, 128, 148, 72, '#e2e8f0', INK, 10) + lab(140, 160, 'Vôi sống', 'Quicklime') + [0, 1, 2, 3, 4, 5].map(function (i) { return line('M226,' + (166 + 7 * i) + ' q56,-14 112,0', '#ca8a04', 5); }).join('') + lab(284, 122, 'Rơm', 'Straw'), 220);
  var figRags = card(rect(30, 118, 340, 20, '#d6a26a', '#92703a', 4) + line('M60,138 V178 M340,138 V178', '#92703a', 10) + line('M20,40 Q70,60 100,92', '#2563eb', 24) + dot(108, 98, 13, '#f5d0b0') +
    '<path d="M84,116 q-4,-14 18,-12 q28,-6 48,4 q8,4 4,8 Z" fill="#fde68a" stroke="' + ORANGE + '" stroke-width="2.5"/>' + rect(196, 66, 34, 52, '#fbbf24', INK, 6) + rect(206, 48, 14, 18, '#94a3b8', INK, 3) + lab(306, 86, 'Dầu lanh', 'Linseed oil', INK), 192);
  var figThree = card([['A', '60 → 45'], ['B', '30 → 26'], ['C', '30 → 22']].map(function (c, i) { return same(70 + 130 * i, 28, c[0]) + same(70 + 130 * i, 184, c[1], BLUE); }).join('') +
    cup(70, 86, 72, 66, '#d6a26a', '') + steam([56, 84], 80) + cup(200, 74, 72, 76, '#fef9c3', 'bubbles') + rect(188, 134, 24, 11, '#fb923c', ORANGE, 4) +
    line('M330,48 V92', GREY, 9) + dot(330, 112, 21, '#ffffff', GREY) + line('M276,90 h26 M270,108 h28 M276,126 h26', '#94a3b8', 4), 200);
  var figFirstAid = card(pack(90, 62) + rect(222, 24, 136, 76, '#bfdbfe', BLUE, 16) + line('M290,40 V84 M271,51 L309,73 M309,51 L271,73', BLUE, 4) + lab(90, 134, 'Túi sưởi', 'Hand warmer', ORANGE) + lab(290, 134, 'Túi lạnh', 'Cold pack', BLUE), 172);
  var figPit = card('<path d="M12,110 H110 Q120,176 200,176 Q280,176 290,110 H388 V206 Q388,212 380,212 H20 Q12,212 12,206 Z" fill="#d6b98c"/><path d="M112,122 Q124,172 200,172 Q276,172 288,122 Z" fill="#f1f5f9" stroke="' + GREY + '" stroke-width="2.5"/>' +
    [150, 176, 204, 232, 254].map(function (v, i) { return dot(v, 134 + 7 * (i % 2), 8, '#ffffff', GREY); }).join('') + steam([150, 180, 214, 246], 112) + [[334, '#2563eb'], [366, '#16a34a']].map(function (p) { return line('M' + p[0] + ',72 V96', p[1], 18) + dot(p[0], 48, 11, '#f5d0b0'); }).join(''), 224);

  function mc(id, kind, prompt, options, explain, figure) {   // the right option has a third item
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var z = { text: o[0], feedback: o[1] }; if (o[2]) z.correct = true; return z; }) };
    if (figure) out.figure = figure;
    return out;
  }
  var altExo = q('Cốc đang sủi bọt, mũi tên đỏ đi từ cốc ra ngoài, nhiệt kế lên cao.', 'A fizzing cup with red arrows going outwards; the thermometer is high.');
  var altEndo = q('Cốc đang sủi bọt, mũi tên xanh đi từ ngoài vào cốc, nhiệt kế xuống thấp.', 'A fizzing cup with blue arrows going in; the thermometer is low.');
  var altMeasure = q('Nhiệt kế trong cốc trước khi trộn và sau khi trộn, số đo sau cao hơn.', 'A thermometer in the cup before and after mixing; the later reading is higher.');
  var altIron = q('Túi bột sắt, các phân tử oxygen từ không khí đi vào túi.', 'A bag of iron powder; oxygen molecules from the air go in.');
  var altTrap = q('Thanh nhiệt sinh ra dài hơn thanh nhiệt thoát ra, nhiệt kế lên cao.', 'The bar of heat made is longer than the bar of heat lost; the thermometer is high.');

  KL.registerLesson({
    id: 'c8-heat-reactions', version: 1, minutes: 28,
    summary: q('Vì sao có phản ứng làm cốc nóng lên, có phản ứng làm cốc lạnh đi? Người ta dùng nhiệt ấy vào việc gì, và giữ an toàn thế nào?', 'Why do some reactions warm a cup and others cool it? How do people use that heat, and how do they stay safe?'),
    terms: [q('phản ứng toả nhiệt', 'exothermic reaction'), q('phản ứng thu nhiệt', 'endothermic reaction'), q('nhiệt độ phòng', 'room temperature'), q('vôi sống', 'quicklime'), q('vôi tôi', 'slaked lime')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Cùng EduS', verified: '2026-12-26', title: q('Dấu hiệu của phản ứng hoá học, phản ứng toả nhiệt và thu nhiệt', 'Signs of a reaction; exothermic and endothermic reactions'), url: 'https://www.youtube.com/watch?v=F3RaPfGakqI' },
      { kind: 'video', lang: 'vi', source: 'Vũ Thị Lê', verified: '2026-12-26', title: q('Đo nhiệt độ khi vôi sống gặp nước (con chỉ xem, không làm theo)', 'Temperature when quicklime meets water (watch only, never copy)'), url: 'https://www.youtube.com/watch?v=pizHzhMOlLk' },
      { kind: 'video', lang: 'en', source: 'Periodic Videos', verified: '2026-12-26', title: q('Túi sưởi hoạt động thế nào, quay bằng máy ảnh nhiệt (tiếng Anh)', 'How hand warmers work, with a thermal camera'), url: 'https://www.youtube.com/watch?v=QfC9kifJyWI' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng rét ở Sa Pa, mẹ xé vỏ ni lông, lấy ra một túi vải nhỏ đựng bột màu đen. Không pin, không cắm điện, không lửa. Vậy mà một lúc sau túi ấm rực trong tay con.',
          'On a freezing morning in Sa Pa, Mum tears open a plastic wrapper and takes out a small cloth bag of black powder. No battery, no plug, no flame. Yet a while later it glows with warmth in your hand.'),
        figure: { svg: figHook, alt: q('Bàn tay cầm một túi nhỏ đựng bột đen giữa núi tuyết, bên cạnh là vỏ ni lông đã xé.', 'A hand holds a small bag of black powder in snowy mountains, next to a torn plastic wrapper.') },
        prompt: q('Nhiệt ấy từ đâu ra?', 'Where does the heat come from?'),
        options: [{ text: q('Mẹ đã hâm nóng túi từ trước ở nhà', 'Mum warmed the bag at home') }, { text: q('Tay con làm nóng lớp bột trong túi', 'Your hand warms the powder in the bag') }, { text: q('Bột sắt trong túi gặp không khí', 'Iron powder in the bag meets the air') }],
        answer: 2,
        reveal: q('Trong túi có bột sắt. Xé vỏ ra, oxygen trong không khí gặp sắt và tạo thành chất mới, giống như sắt gỉ nhưng nhanh hơn nhiều. Phản ứng ấy đưa nhiệt ra ngoài. Cũng có những phản ứng làm ngược lại, khiến cốc lạnh đi.',
          'The bag holds iron powder. Once the wrapper is open, oxygen from the air meets the iron and makes something new, like rusting but much faster. That reaction sends heat out. Some reactions do the opposite and make a cup colder.')
      },
      explore: {
        intro: q('Có hai trò. **Nhiệt kế**: con xem trong cốc có chất mới không, rồi xem số đo tăng hay giảm. **Túi sưởi**: con đoán túi nóng thêm hay nguội đi. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Thermometer**: check whether something new forms, then whether the reading goes up or down. **Hand warmer**: guess whether it gets hotter or cooler. Only the first guess of each one counts.'),
        widget: 'c8-heat-reactions/heat-lab',
        tasks: [
          { id: 'c8er-t1', auto: true, text: q('Trò Nhiệt kế: đoán đúng ngay lần đầu 4 cốc.', 'Thermometer: guess 4 cups right the first time.') },
          { id: 'c8er-t2', auto: true, text: q('Trò Túi sưởi: đoán đúng ngay lần đầu 4 lần thử.', 'Hand warmer: guess 4 tries right the first time.') },
          { id: 'c8er-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: một cốc ấm lên thì đã chắc có phản ứng chưa?', 'Answer for yourself, then tick: if a cup warms up, is that proof of a reaction?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Nhiệt đi ra hay đi vào?', 'Does heat go out or in?'), items: [
          item(figExo, altExo, q('Phản ứng **toả nhiệt** đưa nhiệt ra chung quanh. Nước, cốc và nhiệt kế nhận nhiệt nên ấm lên.', 'An **exothermic** reaction sends heat out. The water, the cup and the thermometer take it and warm up.')),
          item(figEndo, altEndo, q('Phản ứng **thu nhiệt** lấy nhiệt của chung quanh. Nước, cốc và nhiệt kế mất nhiệt nên lạnh đi.', 'An **endothermic** reaction takes heat from around it. The water, the cup and the thermometer lose heat and cool.')),
          item(figBonds, q('Phá liên kết cũ cần 3 phần năng lượng, tạo liên kết mới trả 5 phần.', 'Breaking old bonds needs 3 parts of energy; making new bonds gives back 5.'), q('Phá liên kết cũ tốn năng lượng, tạo liên kết mới trả năng lượng. Trả nhiều thì toả nhiệt, trả ít thì thu nhiệt.', 'Breaking bonds costs energy; making new ones pays it back. More back than spent: exothermic. Less: endothermic.')),
          item(figMatch, q('Que diêm châm vào cây nến. Sau đó nến tự cháy và đưa nhiệt ra ngoài.', 'A match lights a candle. Then the candle burns by itself and sends heat out.'), q('Nhiều phản ứng toả nhiệt vẫn phải mồi. Que diêm chỉ giúp nến bắt đầu, sau đó nhiệt của nến tự giữ lửa cháy.', 'Many exothermic reactions still need a start. The match only begins it; then the candle\'s own heat keeps the flame going.'))
        ] },
        { type: 'callout', kind: 'myth', text: q('Phải đun mới xảy ra thì là thu nhiệt? Chưa chắc. Gỗ, gas, nến đều phải mồi lửa, nhưng cháy rồi thì toả rất nhiều nhiệt.', 'If it needs heating to start, is it endothermic? Not always. Wood, gas and candles need lighting, yet once burning they give out much heat.') },
        { type: 'chain', title: q('Đo thế nào cho đúng?', 'How do we measure fairly?'), items: [
          item(figMeasure, altMeasure, q('Để các chất ở cùng nhiệt độ phòng, đo trước, trộn và khuấy, rồi đo lại. Số đo đổi là do chính chúng.', 'Let everything reach room temperature, measure, mix and stir, then measure again. Any change now comes from the substances themselves.')),
          item(figSweat, q('Mồ hôi trên da bay hơi, nhiệt từ da đi vào giọt nước.', 'Sweat on skin evaporates; heat goes from the skin into the drops.'), q('Mồ hôi bay hơi cũng làm da mát. Nhưng nước chỉ hoá thành hơi, không có chất mới, nên không phải phản ứng.', 'Evaporating sweat cools skin too. But water only turns from liquid to vapour. Nothing new forms, so it is not a reaction.')),
          item(figCold, q('Túi chườm lạnh loại bóp có hạt và một túi nước nhỏ. Bóp vỡ túi nước, hạt tan, nhiệt kế xuống thấp.', 'An instant cold pack holds grains and a small water bag. Break the bag, the grains dissolve and the thermometer drops.'), q('Trong túi chườm lạnh, hạt urea tan và lấy nhiệt. Ở lớp 8, hoà tan chưa gọi là phản ứng hoá học.', 'Instant cold pack: urea grains dissolve and take in heat. In grade 8 this dissolving is not called a chemical reaction.'))
        ] },
        { type: 'callout', kind: 'myth', text: q('Phản ứng thu nhiệt sinh ra hơi lạnh? Không. Nó lấy nhiệt của nước, của cốc và của tay con, nên con thấy lạnh.', 'Does an endothermic reaction make cold? No. It takes heat from the water, the cup and your hand, so you feel cold.') },
        { type: 'check', question: mc('c8er-c1', 'explain', q('Cô rải một ít bột lên đĩa nung luôn giữ 300 °C. Quanh đó không có nguồn nhiệt nào khác. Đồ thị ghi nhiệt độ của bột. Con kết luận gì?', 'The teacher spreads some powder on a plate kept at 300 °C. There is no other heat source. The graph shows the powder\'s temperature. What do you conclude?'), [
          [q('Bột chỉ đang nhận nhiệt từ đĩa', 'It only takes heat from the plate'), q('Nếu chỉ nhận nhiệt từ đĩa, bột có thể nóng hơn đĩa được không?', 'If it only took heat from the plate, could it become hotter than the plate?')],
          [q('Trong bột có phản ứng toả nhiệt', 'An exothermic reaction is going on'), q('Phần nóng hơn đĩa phải do chính bột sinh ra.', 'The extra heat must come from the powder itself.'), 1],
          [q('Trong bột có phản ứng thu nhiệt', 'An endothermic reaction is going on'), q('Con nhìn đoạn đường đỏ nằm trên vạch của đĩa. Lấy bớt nhiệt đi thì bột lên cao như vậy được không?', 'Look at the red line above the plate\'s line. Could taking heat away push it up there?')]
        ], q('Đĩa chỉ đưa bột lên tới 300 °C. Bột vọt cao hơn, nên nó tự sinh thêm nhiệt. Hết phản ứng, bột trở về bằng đĩa.', 'The plate can only bring the powder to 300 °C. It shoots higher, so it makes heat of its own. When the reaction ends, it returns to the plate\'s temperature.'),
          { svg: figPlate, alt: q('Đồ thị. Vạch đứt là đĩa nung 300 °C. Đường đỏ là bột, lên tới vạch, vọt cao hơn vạch một lúc rồi trở lại vạch.', 'Graph. The dashed line is the plate at 300 °C. The red line is the powder: it reaches the dashed line, rises above it for a while, then returns to it.') }) },
        { type: 'chain', title: q('Người ta dùng nhiệt ấy làm gì?', 'What is that heat used for?'), items: [
          item(figFuel, q('Bếp nấu ăn, xe chạy và nhà máy điện có ống khói.', 'A cooker, a car and a power station with a chimney.'), q('Than, xăng, dầu, gas cháy đều toả nhiệt. Nhiệt ấy nấu ăn, chạy động cơ và làm ra điện.', 'Burning coal, petrol, oil and gas is exothermic. The heat cooks food, runs engines and makes electricity.')),
          item(figIron, altIron, q('Túi sưởi: bột sắt gặp oxygen, có muối và nước giúp phản ứng nhanh hơn. Túi chỉ ấm khi còn cả sắt lẫn oxygen.', 'Hand warmer: iron powder meets oxygen; salt and water speed it up. It stays warm only while both iron and oxygen last.'))
        ] },
        { type: 'check', question: mc('c8er-c2', 'explain', q('Một túi sưởi bột sắt và một chai nước ấm nhỏ cùng ở 50 °C. Con đặt chúng vào hai túi áo khoác giống nhau. Ba giờ sau, cái nào ấm hơn?', 'An iron-powder warmer and a small bottle of warm water are both at 50 °C. You put them in two identical coat pockets. Three hours later, which is warmer?'), [
          [q('Túi sưởi, vì vẫn sinh thêm nhiệt', 'The warmer: it still makes heat'), q('Phản ứng bù lại phần nhiệt đã mất.', 'The reaction replaces the heat that is lost.'), 1],
          [q('Chai nước, vì nước giữ được nhiệt mãi', 'The bottle: water keeps its heat for ever'), q('Con để cốc nước ấm trên bàn cả buổi thì nó còn ấm không?', 'If you leave warm water on a table all morning, is it still warm?')],
          [q('Như nhau, vì lúc đầu nóng bằng nhau', 'The same: they started equally hot'), q('Hai vật đều mất nhiệt. Bên trong mỗi vật có gì bù lại không?', 'Both lose heat. Does anything inside each one make up for it?')]
        ], q('Nước chỉ có sẵn một lượng nhiệt nên nguội dần. Túi sưởi còn sắt và oxygen thì còn ấm. Vì nó nóng lâu như vậy, đừng áp thẳng lên da và đừng ôm túi khi ngủ, dễ bị bỏng.', 'Water only has the heat it started with, so it cools. The warmer stays warm while iron and oxygen last. Because it stays hot so long, never put it straight on skin or sleep with it: it can burn you.')) },
        { type: 'chain', title: q('Khi nào thành nguy hiểm?', 'When does it become dangerous?'), items: [
          item(figLime, q('Mẩu vôi sống trong nước, nước sủi bọt và bốc hơi dù bên dưới không có lửa.', 'Lumps of quicklime in water; the water bubbles and steams with no fire under it.'), q('Vôi sống gặp nước tạo thành vôi tôi, toả rất nhiều nhiệt, có khi làm nước sôi. Vôi còn ăn da và hại mắt.', 'Quicklime and water make slaked lime and very much heat, sometimes enough to boil the water. Lime also attacks skin and eyes.')),
          item(figTrap, altTrap, q('Nhiệt sinh ra nhanh hơn nhiệt thoát đi thì vật cứ nóng dần, dù lúc đầu chỉ hơi ấm.', 'When heat is made faster than it escapes, a thing keeps getting hotter, even if it was only warm at first.'))
        ] },
        { type: 'callout', kind: 'warning', text: q('Con không đụng vào vôi sống. Bị bỏng nhiệt: xả nước mát 20 phút, gọi người lớn, bỏng nặng gọi 115. Không bôi gì lên vết bỏng.', 'Never touch quicklime. Heat burn: cool running water for 20 minutes and an adult; for a bad burn call 115. Put nothing on it.') },
        { type: 'callout', kind: 'model', text: q('Số đo trong bài là số giả sử, đã làm tròn. Khi đo thật, một phần nhiệt đi vào cốc và không khí nên số có thể khác.', 'The readings here are invented round numbers. In a real test some heat goes into the cup and the air, so yours may differ.') }
      ] },
      summary: {
        figure: { svg: figSummary, alt: q('Phản ứng tạo chất mới chia hai nhánh. Toả nhiệt: nhiệt đi ra, cốc ấm lên, như đốt than. Thu nhiệt: nhiệt đi vào, cốc lạnh đi, như nung đá vôi. Từ nhánh toả nhiệt, nếu nhiệt không thoát kịp thì vật nóng dần, gây bỏng hoặc cháy.',
          'A reaction makes something new and has two branches. Exothermic: heat goes out, the cup warms, as in burning coal. Endothermic: heat goes in, the cup cools, as in making lime. From the exothermic branch: if heat cannot escape, things get hotter and may burn someone or catch fire.') },
        keyPoints: [
          item(figExo, altExo, q('Toả nhiệt: nhiệt đi ra, chung quanh ấm lên.', 'Exothermic: heat goes out, surroundings warm up.')),
          item(figEndo, altEndo, q('Thu nhiệt: nhiệt đi vào, chung quanh lạnh đi.', 'Endothermic: heat goes in, surroundings cool.')),
          item(figMeasure, altMeasure, q('Đo trước, đo sau, và xem có chất mới không.', 'Measure before and after; look for something new.')),
          item(figIron, altIron, q('Đốt nhiên liệu và túi sưởi dùng nhiệt của phản ứng.', 'Burning fuels and hand warmers use reaction heat.')),
          item(figTrap, altTrap, q('Nhiệt không thoát kịp thì vật nóng dần, dễ bỏng, cháy.', 'Trapped heat builds up and can burn or start fires.'))
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Con đã biết phản ứng hoá học tạo chất mới. Bài này thêm một việc, đo xem nhiệt đi ra hay đi vào.', 'You know that a chemical reaction makes something new. This lesson adds one step: measure whether heat goes out or in.') },
          { lesson: 'c6-oxygen-air', note: q('Muốn cháy phải có chất cháy, oxygen và đủ nóng. Phản ứng toả nhiệt có thể tự làm vật đủ nóng.', 'Fire needs fuel, oxygen and enough heat. An exothermic reaction can supply that heat by itself.') }
        ]
      },
      practice: { questions: [
        { id: 'c8er-p1', type: 'numeric', kind: 'compute',
          prompt: q('Con cho muối nở vào hai cốc nhiều như nhau. Nước lọc từ 28 °C xuống 27 °C vì muối nở tan. Nước chanh từ 28 °C xuống 22 °C (giả sử). Riêng phản ứng làm lạnh thêm mấy độ?', 'You put equal baking soda into two equal cups. Water goes from 28 °C to 27 °C as the soda dissolves. Lemon juice goes from 28 °C to 22 °C (made-up numbers). How many degrees come from the reaction alone?'),
          answer: 5, tolerance: 0, unit: q('°C', '°C'),
          wrongFeedback: q('Con xem cốc nước lọc trước. Ở đó không có phản ứng, vậy phần lạnh đi là do đâu?', 'Look at the plain water first. There is no reaction there, so what made it cooler?'),
          commonErrors: [
            { value: 6, feedback: q('Số này gồm cả phần lạnh do muối nở tan. Cốc nước lọc cho con biết phần đó.', 'This still includes the cooling from dissolving. The plain-water cup tells you how much that is.') },
            { value: 1, feedback: q('Đó là phần lạnh ở cốc nước lọc, nơi không có phản ứng.', 'That is the cooling in plain water, where there is no reaction.') }
          ],
          explain: q('Cốc nước chanh giảm 28 − 22 = 6, cốc nước lọc giảm 28 − 27 = 1. Lấy 6 − 1 = 5. Nhờ cốc nước lọc, con tách được phần do hoà tan.', 'The lemon cup falls 28 − 22 = 6 and the water cup 28 − 27 = 1. So 6 − 1 = 5. The plain-water cup lets you separate out the dissolving.'),
          figure: { svg: figLemon, alt: q('Hai cốc có muối nở. Nước lọc từ 28 xuống 27 °C, nước chanh sủi bọt từ 28 xuống 22 °C.', 'Two cups with baking soda. Plain water goes from 28 to 27 °C; lemon juice fizzes and goes from 28 to 22 °C.') } },
        mc('c8er-p2', 'find-error', q('Cô trộn hai dung dịch trong cốc để trên bàn. Nhìn đồ thị, An nói: “Phản ứng toả nhiệt trước, rồi đổi sang thu nhiệt.” An sai ở đâu?', 'The teacher mixes two solutions in a cup on the table. An looks at the graph and says, “The reaction gives out heat, then switches to taking it in.” Where is An wrong?'), [
          [q('Đoạn đi lên mới là lúc phản ứng thu nhiệt', 'The rising part is when it takes in heat'), q('Khi cốc mất nhiệt cho phản ứng, số đo đi lên hay đi xuống?', 'When the cup loses heat to a reaction, does the reading go up or down?')],
          [q('Phải xem màu của chất mới thì mới biết được', 'You need the colour of the new substance'), q('Màu cho biết có thể đã có chất mới. Nó có cho biết nhiệt đi hướng nào không?', 'Colour hints at a new substance. Does it tell you which way heat goes?')],
          [q('Đoạn đi xuống chỉ là cốc nguội dần ra phòng', 'The falling part is just the cup cooling'), q('Đường ấy dừng ở nhiệt độ phòng, không xuống thấp hơn.', 'The line stops at room temperature and goes no lower.'), 1]
        ], q('Phản ứng xong thì không sinh thêm nhiệt. Cốc nóng hơn phòng nên mất nhiệt cho phòng, tới khi bằng nhau thì dừng. Nếu là thu nhiệt, cốc phải xuống thấp hơn nhiệt độ phòng.', 'Once the reaction ends, no more heat is made. The cup is hotter than the room, so it loses heat until both are equal. An endothermic reaction would take it below room temperature.'),
          { svg: figCurve, alt: q('Đồ thị. Đường đỏ bắt đầu ở nhiệt độ phòng, lên cao nhanh, rồi xuống từ từ và nằm ngang ở nhiệt độ phòng.', 'Graph. The red line starts at room temperature, climbs fast, then falls slowly and levels off at room temperature.') }),
        mc('c8er-p3', 'what-if', q('Một phản ứng xảy ra trong 100 mL nước, nhiệt kế tăng 20 °C. Nếu cô dùng lượng chất y như vậy trong 1 lít nước thì nhiệt kế thế nào?', 'A reaction in 100 mL of water raises the thermometer by 20 °C. What if the teacher uses exactly the same amounts in 1 litre of water?'), [
          [q('Tăng ít hơn, vẫn là phản ứng toả nhiệt', 'It rises less; still exothermic'), q('Nhiệt sinh ra như cũ, nhưng chia cho nhiều nước hơn.', 'The same heat is shared by more water.'), 1],
          [q('Tăng đúng 20 °C, vì lượng chất như cũ', 'It rises 20 °C; the amounts are equal'), q('Nhiệt sinh ra đúng là như cũ. Lần này nó phải làm ấm bao nhiêu nước?', 'The heat made is indeed the same. How much water must it warm this time?')],
          [q('Giảm đi, vì nhiều nước thì thu nhiệt', 'It falls; more water makes it endothermic'), q('Thêm nước có đổi chất tham gia và chất tạo thành không?', 'Does adding water change what reacts and what forms?')]
        ], q('Lượng nước không đổi được loại phản ứng, chỉ làm số đo đổi ít đi. Vì vậy số đo nhích rất ít cũng phải xem kĩ, và khi so hai phản ứng thì dùng lượng nước bằng nhau.', 'The amount of water does not change the kind of reaction, only the size of the change. So look carefully at small changes, and use equal water when comparing two reactions.')),
        { id: 'c8er-p4', type: 'order', kind: 'explain',
          prompt: q('Hộp cơm tự nóng có gói vôi sống ở khoang dưới, khay cơm ở trên. Người lớn bắt đầu dùng hộp. Con xếp các việc theo thứ tự xảy ra.', 'A self-heating meal box has a quicklime bag in the lower part and a tray of rice above. An adult starts using it. Put the events in order.'),
          items: [
            { text: q('Nước lạnh được rót vào khoang dưới', 'Cold water is poured into the lower part') },
            { text: q('Vôi sống biến thành chất mới', 'The quicklime turns into something new') },
            { text: q('Nước ở khoang dưới sôi lên', 'The water in the lower part boils') },
            { text: q('Hơi nóng chạm vào đáy khay', 'Hot steam reaches the bottom of the tray') },
            { text: q('Cơm trong khay nóng lên', 'The rice in the tray heats up') }
          ],
          wrongFeedback: q('Với mỗi việc, con hỏi nhiệt của nó lấy từ việc nào trước đó.', 'For each event, ask which earlier event gave it its heat.'),
          explain: q('Phản ứng sinh nhiệt trước, nhiệt đi qua nước và hơi rồi mới tới cơm. Hơi rất nóng, nên người lớn phải để thoáng lỗ thoát hơi và không ai được mở gói vôi.', 'The reaction makes the heat first; it passes through water and steam before reaching the rice. The steam is very hot, so an adult keeps the vent clear and nobody opens the lime bag.'),
          figure: { svg: figMeal, alt: q('Hộp cắt đôi, phía trên là khay cơm, khoang dưới có gói vôi sống.', 'A box cut open: a tray of rice above, a quicklime bag in the lower part.') } },
        mc('c8er-p5', 'connect', q('Ở bài oxygen, con biết muốn cháy phải có chất cháy, oxygen và đủ nóng. Nhà kho như hình, không ai đốt lửa. Cái gì có thể làm rơm đủ nóng để cháy?', 'From the oxygen lesson you know that fire needs fuel, oxygen and enough heat. In this shed nobody lights a fire. What could make the straw hot enough to burn?'), [
          [q('Nước mưa thấm dần vào trong đống rơm', 'Rainwater soaking into the straw'), q('Nước mưa mát. Nó mang nhiệt tới cho rơm hay lấy bớt nhiệt đi?', 'Rain is cool. Does it bring heat to the straw or take some away?')],
          [q('Vôi sống gặp nước mưa từ mái dột', 'Quicklime meeting the dripping rain'), q('Phản ứng này toả đủ nhiệt để làm rơm bên cạnh cháy.', 'This reaction can give enough heat to light straw beside it.'), 1],
          [q('Oxygen có trong không khí', 'The oxygen in the air of the shed'), q('Oxygen giúp cháy. Nhưng nó có tự làm vật nóng lên không?', 'Oxygen helps things burn. But does it heat them by itself?')]
        ], q('Rơm là chất cháy, không khí có oxygen. Còn thiếu nhiệt thì vôi sống gặp nước lại sinh ra. Vì vậy vôi sống phải để nơi khô, xa rơm, củi và giấy.', 'Straw is the fuel and the air holds oxygen. The missing heat comes from quicklime and water. So quicklime must be kept dry and away from straw, wood and paper.'),
          { svg: figShed, alt: q('Nhà kho mái thủng, giọt mưa rơi xuống bao vôi sống. Bên cạnh là đống rơm.', 'A shed with a hole in its roof; raindrops fall on a sack of quicklime. Next to it is a pile of straw.') }),
        mc('c8er-p6', 'real-world', q('Bác thợ mộc lau bàn bằng giẻ thấm dầu lanh. Dầu này khô nhờ phản ứng với oxygen và có toả nhiệt. Xong việc, bác nên làm gì với mấy chiếc giẻ?', 'A carpenter wipes a table with rags soaked in linseed oil. This oil dries by reacting with oxygen, which gives out heat. What should the carpenter do with the rags afterwards?'), [
          [q('Vo lại, bỏ vào thùng giấy trong góc nhà', 'Ball them up in a cardboard box indoors'), q('Giẻ vo tròn thì nhiệt ở giữa thoát ra bằng đường nào?', 'In a balled-up rag, how does the heat in the middle get out?')],
          [q('Xếp chồng cho gọn trên kệ gỗ trong xưởng', 'Stack them neatly on a wooden shelf'), q('Con nghĩ tới chiếc giẻ nằm giữa chồng. Nhiệt của nó đi đâu?', 'Think of the rag in the middle of the stack. Where does its heat go?')],
          [q('Trải từng chiếc ra sân xi măng cho khô', 'Lay them out singly on concrete to dry'), q('Trải mỏng thì nhiệt thoát hết, không tích lại.', 'Spread thin, the heat escapes and does not build up.'), 1]
        ], q('Mỗi chiếc giẻ chỉ sinh chút nhiệt. Dồn thành đống, nhiệt bị giữ ở giữa, nóng dần tới mức tự cháy. Đã có vụ cháy nhà vì vậy. Việc này để người lớn làm, trải ở nơi xa đồ dễ cháy.', 'Each rag makes only a little heat. In a pile the heat stays in the middle and builds up until it catches fire by itself. This has caused real fires. Adults do this job, away from anything that burns.'),
          { svg: figRags, alt: q('Bác thợ mộc đang lau mặt bàn gỗ bằng giẻ, bên cạnh là chai dầu lanh.', 'A hand wipes a wooden table with a rag; a bottle of linseed oil stands beside it.') })
      ] },
      apply: {
        intro: q('Giờ con dùng nhiệt kế và hiểu biết của mình để quyết định.', 'Now use the thermometer and what you know to decide.'),
        questions: [
          mc('c8er-a1', 'real-world', q('Phòng đang 30 °C. Ba nhiệt kế đều giảm, số đo °C ghi trong hình. Trường hợp nào có phản ứng thu nhiệt?', 'The room is at 30 °C. All three thermometers fall; the readings in °C are in the picture. Which case has an endothermic reaction?'), [
            [q('A, tách trà nóng để trên bàn', 'A, hot tea left on a table'), q('Trà nóng hơn phòng. Không có phản ứng nào thì nó có nguội không?', 'The tea is hotter than the room. Would it cool even with no reaction?')],
            [q('B, viên sủi thả vào nước, có khí mới', 'B, a fizzy tablet making a new gas'), q('Có chất mới, và cốc lạnh hơn cả phòng.', 'Something new forms, and the cup gets colder than the room.'), 1],
            [q('C, bông thấm cồn đặt trước quạt', 'C, cotton with alcohol in front of a fan'), q('Số giảm nhiều nhất chưa đủ. Cồn bay hơi có tạo ra chất khác không?', 'The biggest fall is not enough. Does evaporating alcohol turn into something else?')]
          ], q('A chỉ nguội về nhiệt độ phòng. C lạnh do bay hơi, cồn vẫn là cồn. B có khí carbon dioxide mới sinh ra và lạnh hơn phòng. Một phần nhỏ độ lạnh ở B là do viên sủi tan.', 'A just cools towards room temperature. C is cooled by evaporation; alcohol stays alcohol. B makes new carbon dioxide and drops below the room. A small part of the cooling in B comes from dissolving.'),
            { svg: figThree, alt: q('A: tách trà bốc hơi, từ 60 xuống 45. B: viên sủi trong nước, từ 30 xuống 26. C: nhiệt kế bọc bông trước gió, từ 30 xuống 22.', 'A: a steaming cup of tea, 60 to 45. B: a fizzy tablet in water, 30 to 26. C: a thermometer wrapped in cotton in the wind, 30 to 22.') }),
          mc('c8er-a2', 'real-world', q('Nam vừa bị lật cổ chân, chỗ đau đang sưng lên. Túi y tế có hai loại như hình. Trong lúc chờ người lớn xem chân, nên làm gì?', 'Nam has just twisted an ankle and it is swelling. The first-aid bag has the two packs in the picture. While waiting for an adult to look at it, what is best?'), [
            [q('Bọc túi lạnh trong khăn rồi chườm', 'Wrap the cold pack in a cloth and apply it'), q('Lạnh giúp bớt sưng, còn khăn che cho da.', 'Cold eases the swelling and the cloth protects the skin.'), 1],
            [q('Áp thẳng túi lạnh vào da cho nhanh', 'Put the cold pack straight on the skin'), q('Túi rất lạnh nằm sát da lâu thì da có bị hại không?', 'If something very cold lies against skin for long, can it harm the skin?')],
            [q('Bọc túi sưởi trong khăn rồi chườm', 'Wrap the hand warmer in a cloth and apply it'), q('Nóng làm máu tới nhiều hơn. Chỗ đang sưng thì sao?', 'Heat brings more blood. What does that do to a fresh swelling?')]
          ], q('Mỗi lần chườm lạnh tối đa 20 phút. Vài ngày đầu không chườm nóng. Túi rách thì bỏ đi, rửa tay. Nếu Nam không đứng lên chân đó được thì phải đi khám.', 'Use cold for at most 20 minutes at a time. No heat for the first few days. If the pack leaks, throw it away and wash your hands. If Nam cannot stand on that foot, see a doctor.'),
            { svg: figFirstAid, alt: q('Bên trái là túi sưởi bột sắt, bên phải là túi chườm lạnh loại bóp.', 'On the left an iron-powder hand warmer, on the right an instant cold pack.') }),
          { id: 'c8er-a3', type: 'open', kind: 'explain',
            prompt: q('Cạnh công trường có hố vôi vừa đổ nước, đang sôi sùng sục mà không có lửa. Hai em nhỏ định lại gần ném đá xuống. Con giải thích vì sao hố sôi, nguy hiểm thế nào, và con làm gì.', 'By a building site, a lime pit has just been filled with water and is boiling with no fire. Two small children want to go near and throw stones in. Explain why it boils, what the danger is, and what you do.'),
            points: [
              q('Vôi sống phản ứng với nước, toả rất nhiều nhiệt nên nước sôi.', 'Quicklime reacts with water and gives out so much heat that the water boils.'),
              q('Vôi nóng bắn lên gây bỏng, lại ăn da và hại mắt. Ngã xuống có thể chết người.', 'Hot lime splashes, burns, and attacks skin and eyes. Falling in can kill.'),
              q('Gọi các em ra xa, báo người lớn rào hố. Con không lại gần miệng hố.', 'Call the children away and tell an adult to fence the pit. Do not go near the edge.')
            ],
            model: q('Hố sôi vì vôi sống gặp nước thì toả rất nhiều nhiệt. Ném đá làm vôi nóng bắn lên, bỏng da và mắt. Trượt chân xuống có thể chết người. Con đứng xa, gọi các em quay lại rồi báo người lớn rào hố.', 'The pit boils because quicklime and water give out very much heat. Stones make hot lime splash and burn skin and eyes. Slipping in can kill. I stay back, call the children away and tell an adult to fence the pit.'),
            explain: q('Vôi bắn vào người: báo người lớn gọi 115, phủi hết bột khô, cởi đồ dính vôi, xả nước chảy ít nhất 20 phút và xả tiếp tới khi có người cấp cứu. Vào mắt cũng xả nước ngay. Không bôi gì lên.', 'If lime hits someone: have an adult call 115, brush off dry powder, take off limed clothes, and use running water for at least 20 minutes and on until help comes. For eyes, rinse at once too. Put nothing on it.'),
            figure: { svg: figPit, alt: q('Hố vôi sủi bọt, bốc hơi. Hai em nhỏ đứng gần miệng hố.', 'A bubbling, steaming lime pit. Two small children stand near its edge.') } }
        ],
        mission: q('Nhờ bố mẹ lấy nhiệt kế nấu ăn. Đo nửa cốc nước chanh hoặc giấm, thêm một thìa cà phê muối nở, khuấy rồi đọc số thấp nhất. Dùng cốc hở, không đậy nắp, đừng để bắn vào mắt. Làm lại với nước lọc rồi so hai cốc.', 'Ask your parents for a kitchen thermometer. Measure half a cup of lemon juice or vinegar, add a teaspoon of baking soda, stir and read the lowest number. Use an open cup, never a lid, and keep it out of your eyes. Repeat with plain water and compare.')
      },
      review: { cards: [
        { id: 'c8er-r1', front: q('Phản ứng toả nhiệt và thu nhiệt khác nhau ở đâu?', 'How do exothermic and endothermic reactions differ?'), back: q('Toả nhiệt đưa nhiệt ra, chung quanh ấm lên. Thu nhiệt lấy nhiệt vào, chung quanh lạnh đi.', 'Exothermic sends heat out and warms the surroundings. Endothermic takes heat in and cools them.') },
        { id: 'c8er-r2', front: q('Cốc lạnh đi thì đã chắc có phản ứng thu nhiệt chưa?', 'If a cup cools, is it surely an endothermic reaction?'), back: q('Chưa. Phải có chất mới. Bay hơi, hoà tan hay để nguội cũng làm số đo giảm.', 'No. Something new must form. Evaporating, dissolving or just cooling down also lower the reading.') },
        { id: 'c8er-r3', front: q('Phải mồi lửa mới cháy thì có phải phản ứng thu nhiệt không?', 'If something must be lit before it burns, is it endothermic?'), back: q('Không. Mồi chỉ để bắt đầu. Cháy rồi thì phản ứng tự toả nhiệt và giữ lửa.', 'No. Lighting only starts it. Once burning, the reaction gives out heat and keeps itself going.') },
        { id: 'c8er-r4', front: q('Vì sao túi sưởi ấm được nhiều giờ?', 'Why does a hand warmer stay warm for hours?'), back: q('Bột sắt phản ứng dần với oxygen và luôn sinh thêm nhiệt. Hết sắt hoặc hết oxygen thì túi nguội.', 'Iron powder reacts slowly with oxygen and keeps making heat. Without iron or oxygen it cools.') },
        { id: 'c8er-r5', front: q('Vì sao phải để vôi sống nơi khô và tránh xa?', 'Why keep quicklime dry and stay away from it?'), back: q('Gặp nước, nó toả rất nhiều nhiệt, có thể gây bỏng và làm cháy đồ bên cạnh. Vôi còn ăn da, hại mắt.', 'With water it gives out very much heat, enough to burn people and light things nearby. Lime also attacks skin and eyes.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
