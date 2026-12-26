/* KHTN 8: tính chất và ứng dụng của acid. Written new on 2026-12-26; words, pictures and numbers are our own (scope and terms follow the grade-8 curriculum).
 * Sources, read 2026-12-26:
 * - Chemical splash: NHS, "Acid and chemical burns", https://www.nhs.uk/conditions/acid-and-chemical-burns (reviewed 05 June 2024): call for help, take off
 *   clothing with the chemical on it, running water for about 1 hour, no creams. Healthdirect Australia, "Chemical burns", https://www.healthdirect.gov.au/chemical-burns
 *   (reviewed July 2026): at least 20 minutes, go on even when the chemical seems gone; the same for eyes. The lesson says "at least 20 minutes, go on until help
 *   takes over", which is safe under both. No Vietnam Ministry of Health page with a time was found. 115 is the ambulance number in Vietnam.
 * - Bleach + acid gives chlorine; leave at once, fresh air: National Capital Poison Center, "Chlorine gas", https://www.poison.org/articles/chlorine-gas (a case with a
 *   hydrochloric acid toilet cleaner). New Jersey Department of Health, "Hazard Alert: Mixing Cleaners" (also: keep the original, labelled container),
 *   https://www.nj.gov/health/workplacehealthandsafety/occupational-health-surveillance/Hazard_Alert-Mixing-Cleaners.pdf
 * - HCl attacks many metals and releases hydrogen: New Jersey Department of Health, Hazardous Substance Fact Sheet "Hydrogen chloride" (rev. May 2016),
 *   https://nj.gov/health/eoh/rtkweb/documents/fs/1012.pdf
 * - Steel tank, acid diluted with water and shut for two days, hydrogen, sparks of a grinder, 5 May 2010, Germany (that acid was hydrofluoric; the question says only
 *   "acid"): European HIAD database, https://knowledge.clean-hydrogen.europa.eu/hiad/incidents/explosion-cold-rolling-plant
 * - Acidic food and uncoated aluminium; drink cans are coated inside: BfR (German Federal Institute for Risk Assessment), FAQ of 20 July 2020,
 *   https://www.bfr.bund.de/en/service/frequently-asked-questions/topic/faqs-about-aluminium-in-food-and-products-intended-for-consumers/
 *   (search extract only, page not opened)
 * - Dry HCl gas and dry litmus: search extract only, https://byjus.com/question-answer/why-does-dry-hcl-gas-not-change-the-colour-of-dry-litmus-paper (weak source, please recheck)
 * - Uses: HCl in steel pickling, US EPA, Hydrochloric Acid Supply Chain Profile (December 2022); H₂SO₄ mostly for phosphate fertilizer, US EPA, Sulfuric Acid Supply
 *   Chain Profile, https://www.epa.gov/system/files/documents/2023-03/Sulfuric%20Acid%20Supply%20Chain%20Profile.pdf (search extract); lead batteries: US NTP, Report on
 *   Carcinogens, strong inorganic acid mists; stomach acid: https://en.wikipedia.org/wiki/Gastric_acid
 * - Metal + acid gives salt + hydrogen, lit splint and "squeaky pop": Oak National Academy, https://www.thenational.academy/teachers/lessons/chemical-reactions-acid-and-metal */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card, arrow = S.arrow;
  var INK = '#1e293b', RED = '#b91c1c', BLUE = '#1d4ed8', GREEN = '#0f766e', MUTED = '#475569', COPPER = '#9a3412', WATER = '#e0f2fe';
  var FILL = { Zn: '#94a3b8', Cu: '#c2410c', Fe: '#64748b' };
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return T(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function rect(x, y, w, h, fill, stroke, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>'; }
  function line(d, color, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function disc(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  /** glass 128 wide: liquid from top + 32 to top + 94 */
  function glass(cx, top) { return rect(cx - 62, top + 32, 124, 62, WATER) + line('M' + (cx - 64) + ',' + top + ' V' + (top + 96) + ' H' + (cx + 64) + ' V' + top, MUTED, 4); }
  function bubbles(cx, list) { return list.map(function (p) { return disc(cx + p[0], p[1], 5, '#ffffff', BLUE, 'bubble'); }).join(''); }
  /* small particles without letters: H⁺ has a plus, the acid's own part is a square with a minus, a metal ion has two pluses */
  function hIon(x, y) { return disc(x, y, 10, '#fecaca', RED, 'h-ion') + line('M' + (x - 5) + ',' + y + ' H' + (x + 5) + ' M' + x + ',' + (y - 5) + ' V' + (y + 5), RED, 2); }
  function anion(x, y) { return rect(x - 12, y - 12, 24, 24, '#dbeafe', BLUE, 'anion') + line('M' + (x - 6) + ',' + y + ' H' + (x + 6), BLUE, 2.5); }
  function zinc(x, y) { return disc(x, y, 13, FILL.Zn, INK, 'zn'); }
  function zincIon(x, y) { return disc(x, y, 15, '#cbd5e1', INK, 'zn-ion') + [-6, 6].map(function (d) { return line('M' + (x + d - 4) + ',' + y + ' H' + (x + d + 4) + ' M' + (x + d) + ',' + (y - 4) + ' V' + (y + 4), INK, 2); }).join(''); }
  function h2(x, y) { return '<g class="h2">' + disc(x - 7, y, 9, '#ffffff', BLUE) + disc(x + 7, y, 9, '#ffffff', BLUE) + '</g>'; }
  function big(x, y, s, r, fill, stroke) { return disc(x, y, r, fill, stroke) + same(x, y + 8, s, stroke); }

  /* ---------- hook ---------- */
  function nailWire(open) {
    return glass(105, 56) + glass(295, 56) + line('M95,72 H115 M105,72 V138', FILL.Fe, 8) + line('M295,64 V96 Q270,102 295,110 Q320,116 295,124 Q270,130 295,138', FILL.Cu, 6) +
      lab(105, 182, 'Đinh sắt', 'Iron nail') + lab(295, 182, 'Dây đồng', 'Copper wire', COPPER) + (open ? '' : same(200, 34, 'HCl', BLUE));
  }
  var hookPic = card(nailWire(false), 214);

  /* ---------- what an acid is ---------- */
  var splitPic = card(big(62, 104, 'H', 24, '#fecaca', RED) + big(108, 104, 'Cl', 30, '#dbeafe', BLUE) + arrow(152, 104, 192, 104, GREEN) + rect(210, 62, 176, 92, WATER) + line('M208,40 V156 H388 V40', MUTED, 4) +
    big(250, 108, 'H⁺', 27, '#fecaca', RED) + big(334, 108, 'Cl⁻', 34, '#dbeafe', BLUE) + lab(298, 186, 'Trong nước', 'In water', GREEN), 218);
  function acidRow(y, name, n, part) {
    var s = same(14, y + 8, name, INK, 'start') + arrow(134, y, 158, y, GREEN);
    for (var i = 0; i < n; i++) s += big(188 + i * 51, y, 'H⁺', 24, '#fecaca', RED);
    return s + rect(276, y - 24, 116, 48, '#dbeafe', BLUE) + same(334, y + 8, part, BLUE);
  }
  var threePic = card(acidRow(44, 'HCl', 1, 'Cl⁻') + acidRow(108, 'H₂SO₄', 2, 'SO₄²⁻') + acidRow(172, 'CH₃COOH', 1, 'CH₃COO⁻') + lab(318, 224, 'gốc acid', 'acid radical', BLUE), 256);
  var litmusPic = card(['HCl', 'H₂SO₄', 'CH₃COOH'].map(function (s, i) {
    var x = 70 + i * 130;
    return rect(x - 45, 92, 90, 54, WATER) + line('M' + (x - 47) + ',64 V148 H' + (x + 47) + ' V64', MUTED, 4) + rect(x - 9, 40, 18, 52, '#a78bfa', INK) + rect(x - 9, 92, 18, 40, '#ef4444', INK) + same(x, 184, s);
  }).join(''), 208);

  /* ---------- acid + metal, 6 Zn and 4 H⁺ before; 4 Zn, 2 Zn²⁺ and 2 H₂ after ---------- */
  var TANK = rect(62, 62, 276, 130, WATER) + line('M60,24 V194 H340 V24', MUTED, 4), LOW = [[161, 178], [187, 178], [213, 178], [239, 178]], TOP = [[187, 154], [213, 154]];
  function put(f, list) { return list.map(function (p) { return f(p[0], p[1]); }).join(''); }
  var ANIONS = [[88, 90], [88, 172], [312, 90], [312, 172]];
  var beforePic = card(TANK + put(zinc, LOW.concat(TOP)) + put(hIon, [[130, 112], [168, 128], [232, 128], [270, 112]]) + put(anion, ANIONS) +
    hIon(48, 220) + same(70, 228, 'H⁺', RED, 'start') + anion(152, 220) + same(174, 228, 'Cl⁻', BLUE, 'start') + zinc(260, 220) + same(284, 228, 'Zn', INK, 'start'), 248);
  var afterPic = card(TANK + put(zinc, LOW) + put(zincIon, [[126, 128], [274, 128]]) + put(h2, [[178, 100], [222, 46]]) + put(anion, ANIONS) +
    h2(56, 220) + same(82, 228, 'H₂', BLUE, 'start') + zincIon(234, 220) + same(260, 228, 'Zn²⁺', INK, 'start'), 248);
  var formulaPic = card(rect(14, 24, 372, 62, '#ccfbf1', GREEN) + same(200, 62, 'Zn + 2HCl → ZnCl₂ + H₂') + lab(113, 122, 'kim loại + acid', 'metal + acid') + arrow(226, 116, 250, 116, GREEN) + lab(322, 122, 'muối + H₂', 'salt + H₂', GREEN), 162);
  /* the teacher's test: tube mouth down, because hydrogen is lighter than air */
  var popPic = card(line('M98,150 V52 Q98,34 116,34 Q134,34 134,52 V150', MUTED, 4) + h2(116, 66) + h2(116, 98) + h2(116, 130) + line('M200,186 L150,168', '#a16207', 5) + '<path d="M146,170 Q128,160 144,140 Q160,156 146,170 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
    line('M168,128 L186,116 M172,146 L194,144', RED, 4) + lab(286, 84, '“Pốp!”', '“Pop!”', RED) + same(60, 98, 'H₂', BLUE), 208);
  var openPic = card(line('M78,108 L58,146 H142 L122,108 Z', WATER, 1, WATER) + line('M88,44 V90 L58,146 H142 L112,90 V44', MUTED, 4) + rect(80, 130, 40, 14, FILL.Zn, INK) + bubbles(100, [[-10, 118], [8, 108], [-2, 92], [6, 62], [-6, 30]]) + rect(34, 150, 132, 14, '#cbd5e1', INK) + rect(44, 164, 112, 64, '#fef9c3', INK) +
    lab(100, 192, '−0,02 g', '−0.02 g') + arrow(170, 60, 208, 38, BLUE) + lab(296, 60, 'H₂ bay đi', 'H₂ escapes', BLUE), 240);
  var stillPic = card([['Cu', FILL.Cu], ['Ag', '#e2e8f0'], ['Au', '#eab308']].map(function (m, i) {
    var x = 70 + i * 130;
    return rect(x - 45, 92, 90, 74, WATER) + line('M' + (x - 47) + ',66 V168 H' + (x + 47) + ' V66', MUTED, 4) + rect(x - 22, 148, 44, 16, m[1], INK) + same(x, 202, m[0]);
  }).join('') + lab(200, 30, 'Không có bọt khí', 'No bubbles', RED), 226);

  /* ---------- three acids at work ---------- */
  var sulfuricPic = card(rect(38, 60, 130, 84, '#334155', INK) + rect(54, 46, 24, 14, RED) + rect(128, 46, 24, 14, BLUE) + line('M56,84 H76 M66,74 V94 M130,84 H150', '#ffffff', 4) + lab(103, 176, 'Ắc quy', 'Battery') +
    line('M242,52 Q295,66 348,52 L356,146 H234 Z', '#92400e', 3, '#fef3c7') + line('M295,132 V96 M295,110 Q272,106 270,88 M295,104 Q318,100 320,84', '#15803d', 5) + lab(295, 176, 'Phân bón', 'Fertilizer') + same(200, 32, 'H₂SO₄', RED), 210);
  var hclPic = card(line('M34,134 L72,74 H172 L134,134 Z', INK, 2, FILL.Zn) + line('M70,120 L94,86 M104,120 L126,86', '#e2e8f0', 6) + lab(103, 176, 'Làm sạch thép', 'Cleaning steel') +
    line('M280,40 V74 Q254,84 254,110 Q256,146 298,146 Q344,144 344,96 Q342,62 306,70 V40', '#9f1239', 4, '#fda4af') + lab(298, 176, 'Dạ dày', 'Stomach') + same(200, 32, 'HCl', RED), 210);
  var vinegarPic = card(line('M86,50 V72 Q66,82 66,102 V146 H140 V102 Q140,82 120,72 V50 Z', INK, 3, '#fef9c3') + rect(84, 36, 38, 14, '#a16207', INK) + lab(103, 176, 'Giấm ăn', 'Vinegar') +
    line('M250,146 L258,78 H334 L342,146 Z', INK, 3, '#cbd5e1') + line('M258,90 L230,76 M336,88 Q372,96 342,132 M282,66 H310', INK, 5) + lab(296, 176, 'Tẩy cặn ấm', 'Descaling') + same(200, 32, 'CH₃COOH', RED), 210);

  /* ---------- summary ---------- */
  function box(x, y, w, h, fill, stroke) { return rect(x, y, w, h, fill, stroke); }
  var summaryPic = card(box(36, 112, 328, 66, '#fecaca', RED) + lab(200, 140, 'Acid trong nước có H⁺', 'Acid in water gives H⁺', RED) + arrow(200, 110, 200, 84, GREEN) +
    box(70, 14, 260, 66, '#ede9fe', '#6d28d9') + lab(200, 42, 'Quỳ tím hoá đỏ', 'Litmus turns red', '#6d28d9') + arrow(104, 180, 104, 206, GREEN) + arrow(296, 180, 296, 206, GREEN) +
    box(14, 210, 180, 104, '#ccfbf1', GREEN) + same(104, 242, 'Mg, Zn, Fe') + lab(104, 274, 'muối + H₂', 'salt + H₂', GREEN) +
    box(206, 210, 180, 104, '#ffedd5', COPPER) + same(296, 242, 'Cu, Ag, Au') + lab(296, 274, 'đứng yên', 'no reaction', COPPER) +
    box(14, 332, 372, 66, '#fef3c7', '#b45309') + lab(200, 360, 'Không đựng đồ kim loại', 'No metal containers', '#92400e') + box(14, 408, 372, 66, '#fef3c7', '#b45309') + lab(200, 436, 'Không trộn với Javel', 'Never mix with bleach', '#92400e'), 490);
  var storePic = card(line('M70,66 V84 Q48,92 48,112 V156 H130 V112 Q130,92 108,84 V66 Z', INK, 3, '#ffffff') + rect(66, 50, 46, 16, BLUE, INK) + rect(56, 112, 66, 36, '#fecaca', RED) + same(89, 138, 'HCl', RED) + line('M150,104 L164,120 L190,86', GREEN, 7) +
    line('M250,64 V156 H340 V64', INK, 3, '#cbd5e1') + line('M250,64 Q295,78 340,64 Q295,50 250,64', INK, 3, '#94a3b8') + line('M262,84 L328,146 M328,84 L262,146', RED, 7) + lab(89, 188, 'Chai gốc', 'Own bottle', GREEN) + lab(295, 188, 'Lon kim loại', 'Metal can', RED), 222);

  /* ---------- question pictures ---------- */
  function flask(cx, name, vi, en, lid) {
    return line('M' + (cx - 22) + ',112 L' + (cx - 42) + ',146 H' + (cx + 42) + ' L' + (cx + 22) + ',112 Z', WATER, 1, WATER) + line('M' + (cx - 12) + ',60 V96 L' + (cx - 42) + ',146 H' + (cx + 42) + ' L' + (cx + 12) + ',96 V60', MUTED, 4) + (lid ? rect(cx - 18, 46, 36, 16, INK, INK, 'lid') : '') + same(cx, 34, name) +
      rect(cx - 50, 150, 100, 12, '#cbd5e1', INK) + rect(cx - 63, 162, 126, 64, '#fef9c3', INK) + lab(cx, 190, vi, en);
  }
  var scalesPic = card(flask(68, 'X', '149,98 g', '149.98 g') + flask(200, 'Y', '150,00 g', '150.00 g') + flask(332, 'Z', '150,00 g', '150.00 g', true), 240);
  var tankPic = card(rect(70, 86, 190, 98, '#94a3b8', INK) + rect(140, 72, 50, 14, INK, INK) + rect(78, 166, 174, 14, WATER) + line('M192,66 L232,40', MUTED, 12) + disc(188, 66, 13, '#e2e8f0', INK) + line('M172,58 L156,46 M170,68 L150,66 M180,48 L172,32', '#f59e0b', 4) +
    lab(304, 52, 'Máy mài', 'Grinder') + lab(326, 136, 'Bể thép', 'Steel tank'), 204);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, correct?]
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var x = { text: o[0], feedback: o[1] }; if (o[2]) x.correct = true; return x; }) };
    if (figure) out.figure = figure;
    return out;
  }

  var splitAlt = q('Phân tử HCl vào nước thì tách thành ion H⁺ và ion Cl⁻.', 'An HCl molecule goes into water and splits into an H⁺ ion and a Cl⁻ ion.');
  var litmusAlt = q('Ba cốc HCl, H₂SO₄, CH₃COOH. Phần quỳ tím nhúng trong cốc nào cũng thành đỏ.', 'Three beakers: HCl, H₂SO₄, CH₃COOH. The dipped part of the litmus is red in every one.');
  var formulaAlt = q('Phương trình Zn + 2HCl → ZnCl₂ + H₂. Bên dưới ghi kim loại + acid thành muối + H₂.', 'Equation Zn + 2HCl → ZnCl₂ + H₂. Below: metal + acid gives salt + H₂.');
  var stillAlt = q('Ba cốc acid loãng chứa Cu, Ag, Au. Không cốc nào có bọt khí.', 'Three beakers of dilute acid holding Cu, Ag and Au. None has any bubbles.');
  var storeAlt = q('Chai nhựa gốc có nhãn HCl được đánh dấu đúng. Lon kim loại bị gạch chéo.', 'The original plastic bottle labelled HCl has a tick. A metal can is crossed out.');

  KL.registerLesson({
    id: 'c8-acid-properties', version: 1, minutes: 25,
    summary: q('Vì sao các acid khác nhau lại giống tính nhau, gặp kim loại nào thì sủi bọt, và cất giữ, dùng acid thế nào cho an toàn?', 'Why do different acids behave alike, which metals make them fizz, and how do we store and use acids safely?'),
    terms: [q('ion H⁺', 'H⁺ ion'), q('gốc acid', 'acid radical'), q('muối', 'salt'), q('khí hydrogen', 'hydrogen gas'), q('acid loãng', 'dilute acid')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-26', title: q('Acid, Khoa học tự nhiên 8', 'Acids, grade 8 science'), url: 'https://www.youtube.com/watch?v=QDVGQwxU8XA' },
      { kind: 'video', lang: 'vi', source: 'Sci - aholic', verified: '2026-12-26', title: q('Thí nghiệm acid tác dụng với kim loại', 'Experiment: acid and metals'), url: 'https://www.youtube.com/watch?v=hK9AgOYGGO4' },
      { kind: 'video', lang: 'en', source: 'Advisory Science', verified: '2026-12-26', title: q('Kim loại, acid và phép thử khí hydrogen', 'Metals, acids and the pop test for hydrogen'), url: 'https://www.youtube.com/watch?v=fTWAkyyc-kc' }
    ],
    steps: {
      hook: {
        scenario: q('Trong phim, acid ăn thủng mọi thứ. Ở phòng thí nghiệm, cô giáo thả một đinh sắt sạch và một đoạn dây đồng sạch vào hai cốc HCl loãng giống nhau.', 'In films, acid eats through everything. In the school lab, a teacher drops a clean iron nail and a clean copper wire into two equal beakers of dilute HCl.'),
        figure: { svg: hookPic, alt: q('Hai cốc HCl loãng vừa được thả đinh sắt và dây đồng.', 'Two beakers of dilute HCl, one with an iron nail and one with a copper wire just dropped in.') },
        prompt: q('Con đoán xem, vật nào sẽ sủi bọt và mòn dần?', 'Which one do you think will fizz and slowly wear away?'),
        options: [{ text: q('Cả hai', 'Both') }, { text: q('Chỉ đinh sắt', 'Only the iron nail') }, { text: q('Chỉ dây đồng', 'Only the copper wire') }],
        answer: 1,
        reveal: q('Chỉ đinh sắt sủi bọt và mòn dần. Dây đồng vẫn y nguyên. Acid không phá được mọi thứ. Vậy acid gặp gì thì mới phản ứng?', 'Only the iron nail fizzes and wears away. The copper wire stays as it was. Acid does not destroy everything. So what does it react with?')
      },
      explore: {
        intro: q('Có hai trò, thử trên màn hình thôi. **Kim loại gặp acid**: đoán xem được gì. **Tìm acid qua muối**: muối giữ lại gốc acid, con nhìn gốc để tìm ra acid. Mỗi câu chỉ tính lần đoán đầu tiên.', 'There are two games, on screen only. **Metal meets acid**: guess what you get. **Find the acid from its salt**: the salt keeps the acid\'s own part, so read that part to find the acid. Only the first guess of each one counts.'),
        widget: 'c8-acid-properties/acid-bench',
        tasks: [
          { id: 'c8ac-t1', auto: true, text: q('Kim loại gặp acid: đoán đúng ngay lần đầu ở 4 cặp.', 'Metal meets acid: get 4 pairs right on the first guess.') },
          { id: 'c8ac-t2', auto: true, text: q('Tìm acid qua muối: đoán đúng ngay lần đầu ở 4 nơi.', 'Find the acid from its salt: get 4 places right on the first guess.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Các acid giống nhau ở đâu?', 'What do acids share?'), items: [
            { svg: splitPic, alt: splitAlt, text: q('HCl tan vào nước thì tách ra thành ion H⁺ và ion Cl⁻.', 'When HCl dissolves in water it splits into H⁺ and Cl⁻ ions.') },
            { svg: threePic, alt: q('HCl cho một H⁺ và Cl⁻. H₂SO₄ cho hai H⁺ và SO₄²⁻. CH₃COOH cho một H⁺ và CH₃COO⁻.', 'HCl gives one H⁺ and Cl⁻. H₂SO₄ gives two H⁺ and SO₄²⁻. CH₃COOH gives one H⁺ and CH₃COO⁻.'),
              text: q('Acid nào vào nước cũng cho ion H⁺. Phần còn lại là gốc acid, mỗi acid một khác.', 'Every acid gives H⁺ ions in water. What is left is the acid radical, different for each acid.') },
            { svg: litmusPic, alt: litmusAlt, text: q('Chính ion H⁺ làm quỳ tím hoá đỏ. Có chung H⁺ nên các acid giống tính nhau.', 'It is the H⁺ ion that turns litmus red. Acids share H⁺, so they behave alike.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Cứ có H trong công thức là acid? Không. Methane CH₄ có tới bốn H, nhưng không H nào tách ra thành ion H⁺.', 'Does an H in the formula make an acid? No. Methane CH₄ has four H atoms, but none of them comes off as an H⁺ ion.') },
          { type: 'check', question: mc('c8ac-c1', 'explain', q('Cô giáo cho khí HCl khô gặp giấy quỳ tím khô thì giấy vẫn tím. Giấy quỳ ẩm thì đỏ ngay. Vì sao khác nhau?', 'A teacher lets dry HCl gas touch dry litmus paper: it stays purple. Damp litmus turns red at once. Why the difference?'), [
            [q('Nước tự làm cho giấy quỳ hoá đỏ', 'Water itself turns litmus paper red'), q('Con nhúng giấy quỳ vào nước tinh khiết thì giấy có đỏ không?', 'Does litmus turn red when you dip it in pure water?')],
            [q('Phải có nước thì mới sinh ra ion H⁺', 'H⁺ ions only form once there is water'), q('Khí khô còn nguyên phân tử, chưa có H⁺.', 'The dry gas is still whole molecules, with no H⁺.'), true],
            [q('Giấy khô không cho khí HCl chạm vào', 'Dry paper keeps the HCl gas from touching'), q('Khí HCl bao quanh cả hai mẩu giấy. Hai mẩu chỉ khác nhau ở điểm nào?', 'HCl gas surrounds both papers. What is the only thing that differs?')]
          ], q('Trên giấy ẩm, HCl tan vào nước rồi tách ra ion H⁺, nên quỳ đỏ. Vì vậy người ta nói acid cho H⁺ khi tan trong nước.', 'On damp paper HCl dissolves and splits, giving H⁺ ions, so the litmus turns red. That is why we say acids give H⁺ when dissolved in water.')) },
          { type: 'chain', title: q('Acid loãng gặp kim loại', 'Dilute acid meets a metal'), items: [
            { svg: beforePic, alt: q('Cốc HCl có sáu nguyên tử Zn, bốn ion H⁺ và bốn ion Cl⁻.', 'A beaker of HCl with six Zn atoms, four H⁺ ions and four Cl⁻ ions.'), text: q('Ion H⁺ chạm vào miếng kẽm. Nguyên tử Zn sẽ vào thay chỗ cho H.', 'H⁺ ions touch the zinc. Zn atoms will take the place of H.') },
            { svg: afterPic, alt: q('Còn bốn nguyên tử Zn, có hai ion Zn²⁺, bốn ion Cl⁻ và hai phân tử H₂ đang nổi lên.', 'Four Zn atoms are left, with two Zn²⁺ ions, four Cl⁻ ions and two H₂ molecules rising.'), text: q('Zn đi vào dung dịch. Cứ hai H ghép lại thành một phân tử H₂, nổi lên thành bọt khí.', 'Zn goes into the solution. Every two H join into one H₂ molecule, which rises as a bubble.') },
            { svg: formulaPic, alt: formulaAlt, text: q('Viết gọn điều vừa thấy thì được phương trình. Mg và Fe cũng phản ứng theo cách này.', 'Write down what you just saw and you get the equation. Mg and Fe react in the same way.') },
            { svg: popPic, alt: q('Ống nghiệm úp ngược chứa khí H₂, que lửa đưa tới miệng ống thì có tiếng “pốp”.', 'A test tube held mouth down is full of H₂; a burning splint at its mouth gives a “pop”.'), text: q('Thầy cô thu khí vào ống rồi đưa que lửa tới miệng ống. Có tiếng “pốp” nhỏ thì đó là hydrogen.', 'The teacher collects the gas and holds a burning splint at the mouth of the tube. A small “pop” means hydrogen.') },
            { svg: openPic, alt: q('Bình hở có kẽm và acid đặt trên cân. Khí H₂ bay ra, số trên cân giảm 0,02 g.', 'An open flask of zinc and acid on a balance. H₂ escapes and the reading drops by 0.02 g.'), text: q('Bình để hở thì H₂ bay mất, nên số trên cân giảm đi một chút.', 'In an open flask H₂ escapes, so the reading drops a little.') },
            { svg: stillPic, alt: stillAlt, text: q('Đồng, bạc, vàng không thay được chỗ của H. Thả vào acid loãng thì không có phản ứng.', 'Copper, silver and gold cannot take the place of H. In dilute acid nothing happens.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Quy tắc này dành cho HCl và H₂SO₄ loãng. HNO₃ và H₂SO₄ đặc phản ứng với kim loại theo cách khác, lên lớp trên con sẽ học.', 'This rule is for HCl and dilute H₂SO₄. HNO₃ and concentrated H₂SO₄ react with metals in other ways, which you will learn later.') },
          { type: 'chain', title: q('Ba acid quen thuộc', 'Three well-known acids'), items: [
            { svg: sulfuricPic, alt: q('Bình ắc quy và bao phân bón, hai nơi dùng H₂SO₄.', 'A battery and a bag of fertilizer, two uses of H₂SO₄.'), text: q('Sulfuric acid H₂SO₄ dùng nhiều nhất để làm phân bón, và có trong ắc quy chì.', 'Sulfuric acid H₂SO₄ is used most for making fertilizer, and is found in lead batteries.') },
            { svg: hclPic, alt: q('Tấm thép được làm sạch và dạ dày, hai nơi có HCl.', 'A sheet of steel being cleaned and a stomach, two places with HCl.'), text: q('Hydrochloric acid HCl làm sạch gỉ thép. Dạ dày con cũng tự tiết ra HCl loãng để tiêu hoá.', 'Hydrochloric acid HCl cleans rust off steel. Your stomach also makes dilute HCl for digestion.') },
            { svg: vinegarPic, alt: q('Chai giấm ăn và ấm đun nước được tẩy cặn, hai việc dùng CH₃COOH.', 'A bottle of vinegar and a kettle being descaled, two uses of CH₃COOH.'), text: q('Acetic acid CH₃COOH có trong giấm ăn. Giấm làm món ăn chua và tẩy được cặn ấm.', 'Acetic acid CH₃COOH is in vinegar. It makes food sour and removes kettle scale.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Không đựng acid trong đồ kim loại, giữ chai gốc còn nhãn. Tuyệt đối không trộn chất tẩy có acid với nước Javel: sinh khí chlorine rất độc.', 'Never keep acid in metal; keep the original labelled bottle. Never mix an acid cleaner with bleach: it makes chlorine, a very poisonous gas.') },
          { type: 'callout', kind: 'warning', text: q('Acid dính da hay mắt: xả nước chảy ngay, ít nhất 20 phút, cởi đồ dính acid, nhờ người gọi 115. Cứ xả tới khi có người cấp cứu.', 'Acid on skin or in eyes: running water at once, at least 20 minutes, take off splashed clothes, have someone call 115. Rinse until help takes over.') },
          { type: 'callout', kind: 'warning', text: q('Thí nghiệm với acid là việc của thầy cô, trong phòng thí nghiệm. Ở nhà con chỉ dùng giấm hoặc chanh với vỏ trứng.', 'Experiments with acids are done by the teacher, in the lab. At home use only vinegar or lemon with an eggshell.') },
          { type: 'check', question: mc('c8ac-c2', 'explain', q('Nước ngọt có vị chua vì chứa acid, vậy mà đựng trong lon nhôm. Vì sao để nhiều tháng lon vẫn không thủng?', 'Fizzy drinks taste sour because they contain acid, yet they come in aluminium cans. Why does a can last for months without a hole?'), [
            [q('Đường trong nước ngọt làm mất hết ion H⁺', 'Sugar in the drink removes all H⁺ ions'), q('Nếu hết H⁺ thì nước ngọt có còn chua không?', 'With no H⁺ left, would the drink still taste sour?')],
            [q('Nhôm là kim loại không phản ứng với acid', 'Aluminium is a metal that ignores acids'), q('Nhôm trần vẫn bị acid ăn mòn. Con nghĩ xem nước ngọt có chạm vào nhôm trần không.', 'Bare aluminium is attacked by acids. Does the drink really touch bare aluminium?')],
            [q('Mặt trong lon có một lớp phủ ngăn cách', 'The inside of the can has a coating'), q('Acid không chạm được vào nhôm.', 'The acid cannot reach the aluminium.'), true]
          ], q('Lớp phủ mỏng ngăn nước ngọt với nhôm. Lon móp méo, phồng hay rỉ nước thì lớp này có thể đã hỏng, con đừng uống.', 'A thin coating keeps the drink off the aluminium. If a can is badly dented, swollen or leaking, the coating may be damaged, so do not drink it.')) }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Acid trong nước có ion H⁺, làm quỳ tím hoá đỏ. Mg, Zn, Fe gặp acid loãng cho muối và H₂. Cu, Ag, Au không phản ứng. Không đựng acid trong đồ kim loại, không trộn với Javel.',
          'Acids in water give H⁺ ions, which turn litmus red. Mg, Zn and Fe with dilute acid give a salt and H₂. Cu, Ag and Au do not react. No metal containers, never mix with bleach.') },
        keyPoints: [
          { svg: splitPic, alt: splitAlt, text: q('Acid tan trong nước cho ion H⁺.', 'Acids dissolved in water give H⁺ ions.') },
          { svg: litmusPic, alt: litmusAlt, text: q('Ion H⁺ làm quỳ tím hoá đỏ.', 'H⁺ ions turn litmus red.') },
          { svg: formulaPic, alt: formulaAlt, text: q('Mg, Zn, Fe gặp acid loãng cho muối và khí H₂.', 'Mg, Zn, Fe with dilute acid give a salt and H₂.') },
          { svg: stillPic, alt: stillAlt, text: q('Cu, Ag, Au không phản ứng với acid loãng.', 'Cu, Ag, Au do not react with dilute acids.') },
          { svg: storePic, alt: storeAlt, text: q('Giữ acid trong chai gốc còn nhãn, không dùng đồ kim loại.', 'Keep acid in its own labelled bottle, never in metal.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Con đã dùng quỳ tím và pH để nhận ra acid. Bài này cho biết acid phản ứng với kim loại nào và tạo ra gì.', 'You used litmus and pH to spot acids. This lesson shows which metals they react with and what forms.') },
          { lesson: 'c8-lab-safety', note: q('Đọc nhãn và rót hoá chất đúng cách là việc phải biết trước khi thầy cô cho con xem acid.', 'Reading labels and pouring safely come before any work with acids.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ac-p1', 'connect', q('Nối với bài Định luật bảo toàn khối lượng. Ba bình đều có HCl loãng, một bình thả Cu, hai bình thả Zn. Lúc đầu cân nào cũng chỉ 150,00 g. Hình là số cân sau đó. Bình nào chứa Cu?', 'Linked to conservation of mass. Three flasks hold dilute HCl; one got Cu, two got Zn. Every balance first read 150.00 g. The picture shows the readings later. Which flask holds Cu?'), [
            [q('Bình X', 'Flask X'), q('Bình này nhẹ đi, tức là có thứ gì đó đã bay ra. Cu có tạo ra khí không?', 'This one got lighter, so something escaped. Does Cu make a gas?')],
            [q('Bình Y', 'Flask Y'), q('Miệng hở mà không nhẹ đi, nghĩa là không có khí sinh ra.', 'It is open yet not lighter, so no gas was made.'), true],
            [q('Bình Z', 'Flask Z'), q('Số cân không đổi, nhưng con nhìn miệng bình xem. Nếu có khí thì khí đi đâu?', 'The reading is the same, but look at the top. If gas formed, where would it go?')]
          ], q('X mất 0,02 g khí H₂ nên có Zn. Z cũng có Zn, nhưng nút kín giữ khí lại nên khối lượng không đổi. Y để hở mà vẫn 150,00 g nên không có khí.', 'X lost 0.02 g of H₂, so it has Zn. Z has Zn too, but the stopper keeps the gas in, so the mass stays. Y is open and still 150.00 g, so no gas formed.'),
            { svg: scalesPic, alt: q('Bình X hở, cân chỉ 149,98 g. Bình thứ hai hở, cân chỉ 150,00 g. Bình Z đậy nút kín, cân chỉ 150,00 g.', 'Flask X is open and reads 149.98 g. The second flask is open and reads 150.00 g. Flask Z is stoppered and reads 150.00 g.') }),
          { id: 'c8ac-p2', type: 'numeric', kind: 'compute', prompt: q('Trong mô hình hạt, cốc A hoà tan 10 phân tử HCl, cốc B hoà tan 10 phân tử H₂SO₄. Cô thả Zn dư vào cả hai, chờ phản ứng xong. Cốc B cho nhiều hơn cốc A bao nhiêu phân tử H₂?', 'In a particle model, beaker A has 10 dissolved HCl molecules and beaker B has 10 of H₂SO₄. Extra Zn goes into both until the reaction ends. How many more H₂ molecules does B give than A?'),
            answer: 5, tolerance: 0, unit: q('phân tử', 'molecules'),
            commonErrors: [{ value: 0, feedback: q('Số phân tử acid bằng nhau, nhưng mỗi phân tử có bao nhiêu H?', 'The numbers of acid molecules are equal, but how many H does each one carry?') }, { value: 10, feedback: q('Con xem đây là số của riêng cốc B, hay là số H chênh nhau. Đề hỏi chênh nhau bao nhiêu phân tử H₂.', 'Is this the number for B alone, or the difference in H atoms? The question asks for the difference in H₂ molecules.') }],
            wrongFeedback: q('Con đếm số H trong từng cốc trước, rồi ghép từng đôi H thành phân tử H₂.', 'Count the H in each beaker first, then join them in pairs to make H₂.'),
            explain: q('Cốc A có 10 H, ghép được 5 phân tử H₂. Cốc B có 20 H, ghép được 10 phân tử H₂. Chênh nhau 10 − 5 = 5.', 'A has 10 H, which make 5 H₂. B has 20 H, which make 10 H₂. The difference is 10 − 5 = 5.') },
          mc('c8ac-p3', 'find-error', q('Lan viết Cu + H₂SO₄ → CuSO₄ + H₂ rồi nói: “Hai vế bằng nhau từng nguyên tử, nên thả dây đồng vào H₂SO₄ loãng sẽ có bọt khí.” Lan sai ở đâu?', 'Lan writes Cu + H₂SO₄ → CuSO₄ + H₂ and says: “Every atom balances, so a copper wire will fizz in dilute H₂SO₄.” Where is the mistake?'), [
            [q('Viết cân bằng được chưa chắc phản ứng xảy ra', 'A balanced equation may never really happen'), q('Trên giấy viết gì cũng được, phải hỏi thí nghiệm.', 'Paper accepts anything; experiments decide.'), true],
            [q('Lan đếm nhầm, số nguyên tử H hai vế lệch nhau', 'Lan miscounted, the H atoms do not balance'), q('Con đếm lại H ở từng vế xem có lệch không.', 'Count the H on each side again. Do they differ?')],
            [q('Lan viết nhầm muối, không có chất nào là CuSO₄', 'Lan wrote a wrong salt, CuSO₄ does not exist'), q('Dung dịch xanh lam người làm vườn dùng trừ nấm chính là muối này.', 'The blue solution gardeners use against fungus is this very salt.')]
          ], q('Phương trình chỉ ghi lại phản ứng có thật. Đồng không thay được chỗ của H trong acid loãng, nên dây đồng nằm yên.', 'An equation only records a reaction that really happens. Copper cannot take the place of H in dilute acid, so the wire just sits there.')),
          mc('c8ac-p4', 'explain', q('Một bể thép từng chứa acid được tráng qua bằng chút nước rồi bịt kín. Hai ngày sau, thợ định dùng máy mài để mở nắp. Vì sao rất nguy hiểm?', 'A steel tank that once held acid is rinsed with a little water and shut tight. Two days later a worker wants to open the lid with a grinder. Why is this so dangerous?'), [
            [q('Acid còn sót lại tự bốc cháy khi gặp gió', 'The leftover acid catches fire in the open air'), q('Bản thân HCl hay H₂SO₄ loãng không cháy được. Trong bể còn có gì nữa?', 'Dilute HCl or H₂SO₄ does not burn. What else is in the tank?')],
            [q('Nước trong bể đã sôi lên, hơi đẩy bật nắp', 'The water has boiled and steam lifts the lid'), q('Hai ngày để yên thì nước nguội. Con nghĩ xem acid loãng gặp thành bể bằng thép thì sao.', 'After two days the water is cool. What does dilute acid do to a steel wall?')],
            [q('Khí hydrogen tích lại, gặp tia lửa thì nổ', 'Hydrogen has built up and sparks can set it off'), q('Thép là sắt, mà sắt gặp acid loãng sinh khí này.', 'Steel is iron, and iron with dilute acid makes this gas.'), true]
          ], q('Chút acid còn lại phản ứng với sắt suốt hai ngày, H₂ không thoát ra được. Một vụ nổ như vậy từng xảy ra ở Đức năm 2010. Trước khi mở, người ta phải rửa sạch và hút hết khí.', 'The leftover acid reacted with iron for two days and the H₂ could not get out. Such an explosion happened in Germany in 2010. The tank must be cleaned and the gas drawn out first.'),
            { svg: tankPic, alt: q('Bể thép kín, dưới đáy còn chút chất lỏng. Máy mài toé tia lửa ngay trên nắp.', 'A closed steel tank with a little liquid at the bottom. A grinder throws sparks right on the lid.') }),
          mc('c8ac-p5', 'what-if', q('Nhà con vẫn ngâm hành với giấm trong hũ thuỷ tinh. Nếu lần này ngâm trong nồi nhôm không có lớp phủ, để qua đêm, thì sao?', 'Your family pickles onions with vinegar in a glass jar. What if this time you use an uncoated aluminium pot and leave it overnight?'), [
            [q('Một ít nhôm tan ra, lẫn vào món hành', 'Some aluminium dissolves into the onions'), q('Giấm cũng là acid, có ion H⁺.', 'Vinegar is an acid too, with H⁺ ions.'), true],
            [q('Không sao, giấm ăn được thì không hại nồi', 'Nothing, a food acid cannot harm a pot'), q('Ăn được và phản ứng với kim loại là hai chuyện khác nhau. Trong giấm có ion gì?', 'Safe to eat and reacting with metal are two different things. Which ion is in vinegar?')],
            [q('Hành mau chua hơn, vì nhôm sinh thêm acid', 'It sours faster, as aluminium makes more acid'), q('Kim loại gặp acid thì dùng bớt H⁺ hay tạo thêm H⁺?', 'When a metal meets an acid, is H⁺ used up or made?')]
          ], q('Acid ăn mòn mặt nồi, nhôm đi vào thức ăn. Cơ quan đánh giá rủi ro của Đức khuyên không để đồ chua, đồ mặn trong nhôm trần. Hũ thuỷ tinh hay sành sứ thì hợp hơn.', 'The acid eats at the pot and aluminium goes into the food. Germany\'s risk agency advises against sour or salty food in bare aluminium. A glass or ceramic jar is better.')),
          mc('c8ac-p6', 'real-world', q('Trong giờ thực hành, acid loãng bắn vào cánh tay bạn con. Xả nước được 5 phút, bạn bảo hết rát rồi. Con làm gì?', 'In a lab class, dilute acid splashes your friend\'s arm. After 5 minutes under the tap your friend says it no longer stings. What do you do?'), [
            [q('Khoá vòi, rắc muối nở cho hết acid còn lại', 'Turn the tap off and add baking soda'), q('Trung hoà nghe hợp lí, nhưng con không được bôi hay rắc gì lên vết bỏng.', 'Neutralising sounds sensible, but nothing should be put on a burn.')],
            [q('Báo thầy cô ngay, vẫn để bạn xả nước tiếp', 'Tell the teacher at once and keep rinsing'), q('Hết rát chưa có nghĩa là hết acid.', 'No sting does not mean no acid.'), true],
            [q('Khoá vòi, lau khô rồi bôi kem trị bỏng', 'Turn the tap off, dry it and add burn cream'), q('Acid có thể còn trên da. Kem phủ lên thì giữ nó lại ở đâu?', 'Acid may still be on the skin. Where would a cream trap it?')]
          ], q('Acid còn sót vẫn có thể làm hỏng da dù con không thấy rát. Vì vậy phải xả đủ thời gian đã học, rồi để người lớn đưa đi khám.', 'Acid that is left can go on harming the skin even without a sting. So rinse for the full time you learned, then let an adult take your friend to a doctor.'))
        ]
      },
      apply: {
        intro: q('Giờ con dùng điều đã học để kiểm một chiếc vòng và giữ an toàn trong nhà.', 'Now use what you know to check a bracelet and keep a home safe.'),
        questions: [
          mc('c8ac-a1', 'real-world', q('Một chiếc vòng được bán là bạc nguyên chất. Cô giáo cắt mẩu nhỏ thả vào HCl loãng thì thấy sủi bọt, khí đó cháy kêu “pốp”. Kết luận nào đúng?', 'A bracelet is sold as pure silver. A teacher drops a small piece into dilute HCl. It fizzes, and the gas burns with a “pop”. Which conclusion is right?'), [
            [q('Vòng là bạc thật, bọt khí là do bạc đang tan', 'It is real silver, fizzing as it dissolves'), q('Con nhớ lại ba cốc Cu, Ag, Au. Cốc bạc có bọt không?', 'Think back to the three beakers of Cu, Ag and Au. Did the silver one fizz?')],
            [q('Chưa biết gì, vì kim loại nào cũng sủi bọt', 'Nothing is known, as every metal fizzes'), q('Có những kim loại nằm yên trong acid loãng. Con kể tên được không?', 'Some metals do nothing in dilute acid. Can you name them?')],
            [q('Vòng có lẫn kim loại khác, như kẽm hay sắt', 'It contains another metal, like zinc or iron'), q('Tiếng “pốp” là của H₂, mà bạc không tạo ra H₂.', 'The “pop” is H₂, and silver does not make H₂.'), true]
          ], q('Có H₂ thì phải có kim loại đẩy được H. Nhưng nếu không sủi bọt thì cũng chưa chắc là bạc, vì đồng mạ bạc cũng nằm yên như vậy.', 'H₂ means some metal pushed H out. But no fizz would not prove it is silver, because silver-plated copper also does nothing.')),
          mc('c8ac-a2', 'real-world', q('Ai đó vừa dùng nước tẩy bồn cầu rồi đổ thêm nước Javel. Con bước vào nhà tắm thì ngửi thấy mùi hắc, cay cả mắt. Việc đầu tiên con làm là gì?', 'Someone used toilet cleaner and then poured in bleach. You walk into the bathroom, smell something sharp and your eyes sting. What do you do first?'), [
            [q('Ra ngay chỗ thoáng khí rồi gọi người lớn', 'Get out to fresh air, then call an adult'), q('Càng ở lâu càng hít nhiều khí độc.', 'The longer you stay, the more gas you breathe.'), true],
            [q('Đổ thật nhiều nước vào bồn cho loãng bớt', 'Pour in lots of water to thin it out'), q('Trong lúc đổ nước, con đang hít thở thứ gì?', 'While you pour, what are you breathing in?')],
            [q('Đứng lại đọc nhãn hai chai để biết là khí gì', 'Stay and read both labels to name the gas'), q('Đọc nhãn là việc nên làm trước khi dùng. Lúc này mắt con đang báo điều gì?', 'Labels are for reading before use. What are your eyes telling you now?')]
          ], q('Acid trong nước tẩy gặp Javel sinh khí chlorine. Ra ngoài trước, người lớn mở cửa cho thoáng. Ai khó thở, ho nhiều thì gọi 115 ngay.', 'Acid in the cleaner and bleach make chlorine gas. Get out first; an adult airs the room. If anyone has trouble breathing or coughs a lot, call 115 at once.')),
          { id: 'c8ac-a3', type: 'open', kind: 'real-world', prompt: q('Chú rót nước tẩy bồn cầu có HCl sang một lon sắt cho gọn, không ghi gì, rồi cất cạnh chai Javel dưới gầm bếp. Con chỉ ra những chỗ nguy hiểm và cách sửa.', 'Uncle pours toilet cleaner with HCl into a steel tin to save space, writes nothing on it, and puts it beside the bleach under the sink. Point out the dangers and how to fix them.'),
            points: [q('HCl ăn mòn sắt, sinh khí H₂, lon sẽ rò. Để acid trong chai nhựa gốc.', 'HCl eats iron, makes H₂, and the tin leaks. Keep acid in its plastic bottle.'), q('Không nhãn thì có người dùng hay uống nhầm. Giữ chai còn nhãn, xa tầm tay trẻ.', 'With no label someone may misuse or drink it. Keep the label, out of reach.'), q('Rò ra gặp Javel thì sinh khí chlorine độc. Cất hai thứ xa nhau.', 'If it leaks onto bleach, poisonous chlorine forms. Store them apart.')],
            model: q('Chú ơi, HCl ăn mòn sắt: Fe + 2HCl → FeCl₂ + H₂, lon sẽ thủng. Không có nhãn thì dễ dùng nhầm. Acid chảy ra gặp Javel là có khí độc. Chú giữ chai nhựa gốc còn nhãn, để xa chai Javel và xa tầm tay trẻ nhỏ nhé.', 'Uncle, HCl eats iron: Fe + 2HCl → FeCl₂ + H₂, so the tin will leak. With no label it is easy to misuse. Acid meeting bleach makes a toxic gas. Please keep the original labelled plastic bottle, far from the bleach and from small children.'),
            explain: q('Ba lỗi, mỗi lỗi có một cách sửa. Con chỉ cần nói với người lớn, đừng tự rót lại chất tẩy.', 'Three mistakes, each with its own fix. Just tell an adult; do not pour the cleaner back yourself.') }
        ],
        mission: q('Lấy hai mẩu vỏ trứng đã rửa sạch. Thả một mẩu vào giấm, một mẩu vào nước cốt chanh. Con nhìn xem hai cốc có gì giống nhau, rồi giải thích bằng ion H⁺. Bọt ở đây là khí CO₂, không phải H₂. Xong thì đổ đi, không nếm, rửa tay.', 'Take two pieces of washed eggshell. Put one in vinegar and one in lemon juice. See what the two cups have in common, then explain it with H⁺ ions. The bubbles here are CO₂, not H₂. Pour it all away afterwards, do not taste it, and wash your hands.')
      },
      review: {
        cards: [
          { id: 'c8ac-r1', front: q('Vì sao các acid khác nhau lại giống tính nhau?', 'Why do different acids behave alike?'), back: q('Vì khi tan trong nước, acid nào cũng cho ion H⁺.', 'Because every acid gives H⁺ ions when dissolved in water.') },
          { id: 'c8ac-r2', front: q('Zn, Mg, Fe gặp HCl loãng tạo ra gì?', 'What do Zn, Mg and Fe give with dilute HCl?'), back: q('Muối và khí hydrogen. Ví dụ Zn + 2HCl → ZnCl₂ + H₂.', 'A salt and hydrogen gas. For example Zn + 2HCl → ZnCl₂ + H₂.') },
          { id: 'c8ac-r3', front: q('Kim loại nào không phản ứng với HCl loãng?', 'Which metals do not react with dilute HCl?'), back: q('Đồng, bạc, vàng. Chúng không thay được chỗ của H trong acid.', 'Copper, silver and gold. They cannot take the place of H in the acid.') },
          { id: 'c8ac-r4', front: q('Nước tẩy có acid trộn với nước Javel thì sao?', 'What if an acid cleaner is mixed with bleach?'), back: q('Sinh khí chlorine rất độc. Lỡ gặp thì ra ngay chỗ thoáng và gọi người lớn.', 'Very poisonous chlorine gas forms. If it happens, get to fresh air at once and call an adult.') },
          { id: 'c8ac-r5', front: q('Vì sao không đựng acid trong lon sắt?', 'Why not keep acid in a steel tin?'), back: q('Acid ăn mòn sắt làm lon thủng, lại sinh khí H₂ dễ cháy nổ. Giữ acid trong chai gốc còn nhãn.', 'Acid eats the steel until the tin leaks, and makes H₂, which can burn or explode. Keep acid in its own labelled bottle.'), figure: { svg: storePic, alt: storeAlt } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
