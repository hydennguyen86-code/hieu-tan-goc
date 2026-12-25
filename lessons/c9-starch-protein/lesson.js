/* Lesson: c9-starch-protein, v2. Sources read 2026-12-25:
 * - LibreTexts Chemistry, Starch and Iodine (iodine slips into the amylose coil; cellulose gives no colour):
 *   https://chem.libretexts.org/Bookshelves/Biological_Chemistry/Supplemental_Modules_%28Biological_Chemistry%29/Carbohydrates/Case_Studies/Starch_and_Iodine
 * - Microbe Notes, Iodine test (the blue colour fades on heating and returns on cooling): https://microbenotes.com/iodine-test
 * - Canadian Conservation Institute, Notes 13/18, The Identification of Natural Fibres (silk and wool smell of burning hair; cotton and flax of burning paper):
 *   https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/identification-natural-fibres.html
 * Read only as search abstracts:
 * - WHO, Healthy diet, fact sheet of 26 Jan 2026 (at least 25 g of fibre a day above 10 years of age): https://www.who.int/news-room/fact-sheets/detail/healthy-diet
 * - Evenepoel et al., J Nutr 1998 (cooked egg protein is digested better than raw, about 91% against 51%): https://pubmed.ncbi.nlm.nih.gov/9772141/
 * - Cleveland, Biol Bull 1924-25 (termites without their gut protozoa eat wood but starve in 3-4 weeks): https://www.journals.uchicago.edu/doi/reader/10.2307/1536599
 * - LibreTexts Human Nutrition, Cooking and Denaturation (heat, acid, alcohol; peptide bonds stay whole):
 *   https://med.libretexts.org/Bookshelves/Nutrition/Human_Nutrition_2020e_(Hawaii)/06%3A_Protein/6.03%3A_The_Role_of_Proteins_in_Foods-_Cooking_and_Denaturation
 * - Patent US 5922082 (proteases in detergents can damage wool and silk): https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5922082
 * - Science in School 44, Go bananas for biochemistry (iodine on green and ripe bananas): https://scienceinschool.org/?p=210690
 * - Wikipedia, Counterfeit banknote detection pen (iodine and the starch in ordinary paper): https://en.wikipedia.org/wiki/Counterfeit_banknote_detection_pen
 * - VnExpress, canh cua đóng tảng (low heat, stop stirring once the crab curds rise): https://vnexpress.net/doi-song-cooking-canh-cua-4462675.html
 * The 324 g of question p6 are invented ("giả sử").
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', VIOLET = '#5b21b6', AMBER = '#92400e', SKY = '#0369a1';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function box(x, y, w, h, fill, line) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
  function path(d, fill, line, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (line || '#334155') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function round(cx, cy, r, fill, line, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
  function poly(n, cx, cy, r, turn) {
    return Array.from({ length: n }, function (_, i) { var a = (turn + 360 * i / n) * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); }).join(' ');
  }
  /* glucose = yellow hexagon; amino acids = other shapes, one shape for each kind */
  function glu(cx, cy, r) { return '<polygon class="glu" points="' + poly(6, cx.toFixed(1) * 1, cy.toFixed(1) * 1, r, 0) + '" fill="#fde047" stroke="#854d0e" stroke-width="2.5"/>'; }
  var KIND = [[3, -90, '#fca5a5'], [4, 45, '#93c5fd'], [5, -90, '#86efac'], [24, 0, '#d8b4fe']];
  function amino(k, cx, cy, r) { return '<polygon class="amino" points="' + poly(KIND[k][0], cx, cy, r, KIND[k][1]) + '" fill="' + KIND[k][2] + '" stroke="#334155" stroke-width="2.5"/>'; }
  /* starch: a coil with six glucose units in each turn */
  function coil(x0, y0, turns, pitch, tall, r) {
    function at(deg) { var a = deg * Math.PI / 180; return [x0 + pitch * deg / 360 + 0.5 * pitch * Math.cos(a), y0 + tall * Math.sin(a)]; }
    var p = [], u = '';
    for (var d = 0; d <= 360 * turns; d += 10) p.push(at(d).map(function (v) { return v.toFixed(1); }).join(','));
    for (d = 0; d < 360 * turns; d += 60) u += glu(at(d)[0], at(d)[1], r);
    return '<polyline class="coil" points="' + p.join(' ') + '" fill="none" stroke="#854d0e" stroke-width="3"/>' + u;
  }
  /* cellulose: straight chains side by side */
  function rows(x0, y0, n, k, step, gap, r) {
    var s = '';
    for (var j = 0; j < k; j++) {
      s += '<line class="straight" x1="' + (x0 - 12) + '" y1="' + (y0 + gap * j) + '" x2="' + (x0 + step * (n - 1) + 12) + '" y2="' + (y0 + gap * j) + '" stroke="#854d0e" stroke-width="3"/>';
      for (var i = 0; i < n; i++) s += glu(x0 + step * i, y0 + gap * j, r);
    }
    return s;
  }
  function flame(x, y, k) { return path('M' + x + ',' + (y - 26 * k) + ' Q' + (x + 24 * k) + ',' + (y + 10 * k) + ' ' + x + ',' + (y + 26 * k) + ' Q' + (x - 24 * k) + ',' + (y + 10 * k) + ' ' + x + ',' + (y - 26 * k) + ' Z', '#fdba74', '#ea580c'); }
  function tube(x, y, fill) { return path('M' + (x - 28) + ',' + y + ' V' + (y + 92) + ' A28,28 0 0 0 ' + (x + 28) + ',' + (y + 92) + ' V' + y, '#ffffff') + '<path d="M' + (x - 26) + ',' + (y + 40) + ' V' + (y + 92) + ' A26,26 0 0 0 ' + (x + 26) + ',' + (y + 92) + ' V' + (y + 40) + ' Z" fill="' + fill + '"/>'; }

  /* ---------- pictures ---------- */
  function bowl(x, y) { return round(x - 24, y - 6, 16, '#ffffff', '#cbd5e1') + round(x + 24, y - 6, 16, '#ffffff', '#cbd5e1') + round(x, y - 16, 20, '#ffffff', '#cbd5e1') + path('M' + (x - 58) + ',' + y + ' H' + (x + 58) + ' Q' + (x + 50) + ',' + (y + 50) + ' ' + (x + 20) + ',' + (y + 54) + ' H' + (x - 20) + ' Q' + (x - 50) + ',' + (y + 50) + ' ' + (x - 58) + ',' + y + ' Z', '#bae6fd', '#0369a1'); }
  function cotton(x, y) { return path('M' + x + ',' + (y + 20) + ' V' + (y + 58), '', '#78350f', 5) + [[-20, 8], [20, 8], [-12, -14], [12, -14], [0, 4]].map(function (p) { return round(x + p[0], y + p[1], 19, '#ffffff', '#94a3b8'); }).join('') + path('M' + (x - 24) + ',' + (y + 24) + ' Q' + x + ',' + (y + 44) + ' ' + (x + 24) + ',' + (y + 24), '', '#78350f', 5); }
  var straw = [-40, -28, -16, -4, 8, 20, 32, 44].map(function (d, i) { return path('M' + (104 + d * 1.3) + ',' + (38 + (i % 3) * 8) + ' L' + (104 + d * 0.5) + ',98 L' + (104 + d * 1.4) + ',' + (158 - (i % 2) * 8), '', i % 2 ? '#ca8a04' : '#a16207', 5); }).join('') + path('M80,98 H130', '', '#7c2d12', 8);
  var picHook = card(straw + bowl(296, 98) + same(200, 112, '?', RED, 34) + lab(104, 190, 'Rơm khô', 'Dry straw', AMBER) + lab(296, 190, 'Cơm', 'Cooked rice', SKY), 226);

  var picWhere = card(box(10, 12, 184, 206, '#fefce8', '#a16207') + box(206, 12, 184, 206, '#f0fdf4', GREEN) + bowl(74, 74) + '<ellipse cx="152" cy="106" rx="28" ry="20" fill="#d6a15e" stroke="#78350f" stroke-width="3"/>' + cotton(256, 66) +
    '<rect x="306" y="80" width="54" height="40" fill="#b45309" stroke="#78350f" stroke-width="3"/><ellipse cx="306" cy="100" rx="11" ry="20" fill="#fde68a" stroke="#78350f" stroke-width="3"/>' + lab(102, 168, 'Tinh bột', 'Starch', AMBER) + lab(298, 168, 'Cellulose', 'Cellulose fibre', GREEN), 230);

  function cup(x, inner) { return '<path d="M' + (x - 58) + ',66 H' + (x + 58) + ' L' + (x + 48) + ',146 H' + (x - 48) + ' Z" fill="#e0f2fe"/>' + inner + path('M' + (x - 64) + ',26 L' + (x - 48) + ',146 H' + (x + 48) + ' L' + (x + 64) + ',26'); }
  var picPaste = card(cup(104, '<path d="M46,66 H162 L152,146 H56 Z" fill="#fef3c7"/>') + cup(296, [[256, 126, 300, 110], [280, 134, 336, 126], [262, 104, 318, 94], [300, 116, 334, 100]].map(function (l) { return path('M' + l[0] + ',' + l[1] + ' Q' + ((l[0] + l[2]) / 2) + ',' + (l[1] - 18) + ' ' + l[2] + ',' + l[3], '', '#64748b', 4); }).join('')) +
    lab(104, 182, 'Tinh bột: hồ', 'Starch: a paste', AMBER) + lab(296, 182, 'Vẫn là sợi', 'Still fibres', GREEN), 220);

  var picMade = card('<path d="M20,70 Q60,14 120,50 Q80,112 20,70 Z" fill="#4ade80" stroke="#166534" stroke-width="3"/>' + path('M20,70 Q66,62 112,50', '', '#166534') + S.arrow(128, 62, 164, 62, '#64748b') + glu(192, 62, 18) + lab(218, 58, 'Glucose', 'Glucose units', GREEN, 22, 'start') +
    S.arrow(180, 90, 116, 124, '#64748b') + S.arrow(204, 90, 280, 124, '#64748b') + coil(46, 160, 2, 58, 22, 7) + rows(236, 142, 6, 3, 27, 20, 7) + lab(100, 222, 'Để dự trữ', 'For storage', AMBER) + lab(300, 222, 'Để dựng cây', 'For building', GREEN), 256);

  var picShape = card(coil(44, 58, 3, 56, 28, 8) + lab(252, 54, 'Tinh bột', 'Starch', AMBER, 22, 'start') + rows(34, 132, 7, 3, 32, 24, 8) + lab(252, 146, 'Cellulose', 'In cellulose', GREEN, 22, 'start') + same(200, 220, '(C₆H₁₀O₅)ₙ', INK, 24), 236);

  var picIodine = card(coil(44, 62, 3, 56, 30, 8) + [58, 86, 114, 142, 170].map(function (x) { return round(x, 62, 9, '#4338ca', '#1e1b4b', 'iodine'); }).join('') + lab(254, 58, 'Xanh tím', 'Blue-violet', '#3730a3', 22, 'start') +
    rows(34, 144, 7, 3, 32, 24, 8) + [[50, 122], [146, 214], [210, 122]].map(function (p) { return round(p[0], p[1], 9, '#d97706', '#78350f', 'iodine'); }).join('') + lab(248, 158, 'Nâu vàng', 'Yellow-brown', AMBER, 22, 'start'), 232);

  function chain4(y) { return '<line x1="14" y1="' + y + '" x2="196" y2="' + y + '" stroke="#854d0e" stroke-width="4"/>' + [38, 82, 126, 170].map(function (x) { return glu(x, y, 17); }).join(''); }
  var picHydro = card(chain4(50) + S.arrow(210, 50, 242, 50, '#64748b') + [[268, 30], [316, 30], [268, 76], [316, 76]].map(function (p) { return glu(p[0], p[1], 17); }).join('') + lab(130, 108, 'Nước cắt chỗ nối', 'Water cuts the links', SKY) +
    same(200, 172, '(C₆H₁₀O₅)ₙ + nH₂O →') + same(200, 206, 'nC₆H₁₂O₆'), 222);

  var picBody = card('<rect x="10" y="14" width="380" height="104" fill="#ffedd5" stroke="#9a3412" stroke-width="3"/>' + coil(42, 46, 1, 50, 16, 7) + rows(34, 92, 5, 1, 24, 0, 7) + S.arrow(152, 92, 372, 92, GREEN, 4) + lab(166, 46, 'Ruột non', 'Small intestine', '#9a3412', 22, 'start') +
    S.arrow(56, 124, 56, 156, '#64748b') + lab(80, 146, 'Có enzyme cắt tinh bột', 'An enzyme cuts the starch', AMBER, 22, 'start') + '<rect x="10" y="180" width="380" height="58" fill="#fecaca" stroke="#b91c1c" stroke-width="3"/>' + [34, 64, 94].map(function (x) { return glu(x, 205, 9); }).join('') + lab(130, 202, 'Glucose vào máu', 'Glucose into the blood', RED, 22, 'start'), 250);

  var picUse = card('<rect x="30" y="50" width="76" height="58" rx="6" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' + path('M30,50 L48,30 H88 L106,50', '#fde68a', '#92400e') + lab(68, 142, 'Hồ dán', 'Glue', AMBER) +
    path('M170,30 H214 L232,48 V110 H170 Z', '#ffffff') + [58, 74, 90].map(function (y) { return path('M182,' + y + ' H220', '', '#94a3b8'); }).join('') + lab(200, 142, 'Giấy', 'Paper', GREEN) +
    path('M306,34 L282,56 L296,72 L306,64 V112 H358 V64 L368,72 L382,56 L358,34 Q332,54 306,34 Z', '#dbeafe', '#1d4ed8') + lab(332, 142, 'Vải bông', 'Cotton', GREEN), 178);

  var LINE = [0, 1, 2, 0, 3, 1];
  var picProt = card('<line x1="20" y1="52" x2="380" y2="52" stroke="#b91c1c" stroke-width="5"/>' + LINE.map(function (k, i) { return amino(k, 45 + 62 * i, 52, 19); }).join('') + S.arrow(76, 156, 76, 66, RED, 3) + lab(28, 180, 'Liên kết peptide', 'Peptide bond', RED, 22, 'start') + S.arrow(293, 98, 293, 76, '#475569', 3) + lab(293, 122, 'Amino acid', 'One amino acid'), 216);
  var picCut = card('<line x1="20" y1="44" x2="380" y2="44" stroke="#b91c1c" stroke-width="5"/>' + LINE.map(function (k, i) { return amino(k, 45 + 62 * i, 44, 17); }).join('') + S.arrow(60, 74, 60, 122, '#64748b') + lab(84, 94, 'Nước, có enzyme', 'Water, with an enzyme', SKY, 22, 'start') + LINE.map(function (k, i) { return amino(k, 45 + 62 * i, 152 + (i % 2) * 12, 17); }).join('') + lab(200, 210, 'Các amino acid rời nhau', 'Separate amino acids', GREEN), 244);

  function ball(x, y) { return path('M' + (x - 18) + ',' + (y + 6) + ' Q' + (x - 22) + ',' + (y - 18) + ' ' + x + ',' + (y - 16) + ' Q' + (x + 24) + ',' + (y - 12) + ' ' + (x + 14) + ',' + (y + 10) + ' Q' + x + ',' + (y + 22) + ' ' + (x - 8) + ',' + (y + 6) + ' Q' + (x - 10) + ',' + (y - 8) + ' ' + (x + 4) + ',' + (y - 4), '', '#7c3aed', 4); }
  var picCoag = card(box(10, 12, 160, 130, '#f0f9ff', SKY) + [[52, 46], [124, 52], [58, 106], [126, 110]].map(function (p) { return ball(p[0], p[1]); }).join('') + S.arrow(180, 78, 218, 78, RED) + box(230, 12, 160, 130, '#ffffff', '#64748b') +
    path('M242,40 Q290,20 300,70 Q310,110 376,60', '', '#7c3aed', 4) + path('M246,112 Q268,40 312,96 Q340,130 378,104', '', '#7c3aed', 4) + path('M262,26 Q250,90 304,84 Q350,80 356,128', '', '#7c3aed', 4) + path('M340,24 Q300,60 330,92 Q344,118 280,130', '', '#7c3aed', 4) + lab(90, 176, 'Cuộn riêng', 'Folded, apart', SKY) + lab(310, 176, 'Rối vào nhau', 'All tangled'), 212);

  var picBurn = card('<ellipse cx="70" cy="66" rx="42" ry="26" fill="#fefce8" stroke="#a16207" stroke-width="3"/>' + path('M44,60 Q70,42 96,62 M42,72 Q70,56 98,74', '', '#ca8a04', 2.5) + lab(70, 128, 'Kén tằm', 'Silk cocoon', AMBER) + round(200, 66, 36, '#fecdd3', '#9f1239') + path('M172,52 Q200,34 226,54 M166,70 Q200,50 234,70 M174,88 Q200,68 228,86', '', '#9f1239', 2.5) + lab(200, 128, 'Len', 'Wool', '#9f1239') +
    path('M330,32 Q310,60 330,98 M344,30 Q330,60 344,100 M316,36 Q296,60 314,94', '', '#1c1917', 4) + lab(330, 128, 'Tóc', 'Hair'), 164);

  var picRole = card(path('M22,86 Q34,34 78,38 Q112,42 104,72 Q92,98 22,86 Z', '#fca5a5', '#991b1b') + path('M36,80 Q60,52 94,58', '', '#991b1b', 2.5) + lab(66, 138, 'Cơ bắp', 'Muscle', RED) + '<path d="M182,64 L208,38 A37,37 0 1 0 208,90 Z" fill="#a7f3d0" stroke="#065f46" stroke-width="3"/>' + glu(222, 64, 11) + lab(182, 138, 'Enzyme', 'An enzyme', GREEN) +
    [[318, 48], [352, 48], [318, 82], [352, 82]].map(function (p) { return round(p[0], p[1], 19, '#f87171', '#7f1d1d'); }).join('') + lab(318, 138, 'Hemoglobin', 'hemoglobin', '#7f1d1d'), 174);

  var picFood = card('<ellipse cx="60" cy="62" rx="38" ry="20" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/>' + path('M96,62 L118,44 V80 Z', '#93c5fd', '#1e3a8a') + round(42, 57, 3, '#0f172a', '#0f172a') + lab(66, 124, 'Cá', 'Fish', '#1e3a8a') +
    '<ellipse cx="164" cy="60" rx="24" ry="32" fill="#fff7ed" stroke="#92400e" stroke-width="3"/>' + lab(164, 124, 'Trứng', 'Egg', AMBER) + path('M232,48 H280 V94 H232 Z M232,48 L244,26 H268 L280,48', '#ffffff', '#0369a1') + lab(256, 124, 'Sữa', 'Milk', SKY) +
    [[326, 48], [356, 44], [340, 76], [368, 72]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="13" ry="10" fill="#fde68a" stroke="#854d0e" stroke-width="3"/>'; }).join('') + lab(344, 124, 'Đậu', 'Beans', '#854d0e'), 160);

  /* p4: cotton in warm acid, then a clear liquid with a question mark */
  var picCotton = card(cup(100, [[82, 118], [112, 122], [98, 100]].map(function (p) { return round(p[0], p[1], 16, '#ffffff', '#94a3b8'); }).join('')) + S.arrow(178, 88, 230, 88, '#64748b') + tube(290, 26, '#e0f2fe') + same(336, 98, '?', RED, 30, 'start') + lab(100, 182, 'Bông, acid', 'Cotton, acid') + lab(290, 182, 'Dung dịch', 'Solution', SKY), 218);
  var picSoapBox = card(box(100, 14, 200, 192, '#dbeafe', '#1d4ed8') + lab(200, 48, 'BỘT GIẶT', 'LAUNDRY SOAP', '#1d4ed8') + '<rect x="112" y="88" width="176" height="106" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>' + lab(200, 114, 'Có enzyme', 'Has enzyme', RED) + lab(200, 162, 'cắt protein', 'cuts protein', RED), 218);

  var picSummary = card(box(10, 12, 380, 310, '#fefce8', '#a16207') + same(200, 46, '(C₆H₁₀O₅)ₙ', INK, 24) + coil(46, 88, 2, 56, 20, 6) + rows(238, 72, 6, 3, 25, 17, 6) + lab(100, 142, 'Tinh bột', 'Starch', AMBER) + lab(297, 142, 'Cellulose', 'Cellulose fibre', GREEN) +
    lab(200, 192, 'Khi nhỏ iodine:', 'With iodine:', INK) + lab(100, 238, 'lên xanh tím', 'blue-violet', '#3730a3') + lab(300, 238, 'vẫn nâu vàng', 'stays brown', AMBER) + lab(200, 290, 'Thuỷ phân: glucose', 'Hydrolysis: glucose', RED) +
    box(10, 338, 380, 214, '#faf5ff', VIOLET) + '<line x1="60" y1="370" x2="340" y2="370" stroke="#b91c1c" stroke-width="4"/>' + LINE.map(function (k, i) { return amino(k, 75 + 50 * i, 370, 14); }).join('') + lab(200, 416, 'Protein: chuỗi amino acid', 'Protein: amino acid chain', VIOLET) +
    lab(200, 466, 'Thuỷ phân: chuỗi bị cắt', 'Hydrolysis: the chain is cut', GREEN) + lab(200, 516, 'Đông tụ: chuỗi chỉ rối', 'Coagulation: it only tangles', RED), 564);

  KL.registerLesson({
    id: 'c9-starch-protein',
    version: 2,
    minutes: 30,
    terms: [{"vi":"tinh bột","en":"starch"},{"vi":"cellulose","en":"cellulose"},{"vi":"phản ứng màu với iodine","en":"iodine starch test"},{"vi":"protein","en":"protein"},{"vi":"amino acid","en":"amino acid"},{"vi":"sự đông tụ protein","en":"protein coagulation"}],
    summary: q('Cơm và sợi bông cùng ghép từ glucose, vì sao người chỉ tiêu hoá được cơm? Và vì sao trứng luộc rồi thì không lỏng lại được?', 'Rice and cotton are both built from glucose, so why can we digest only rice? And why does a boiled egg never turn runny again?'),
    steps: {
      hook: {
        scenario: q('Con bò ăn rơm khô suốt mùa đông mà vẫn khoẻ. Rơm cứng, dai, chủ yếu là cellulose. Cơm thì dẻo, chủ yếu là tinh bột.', 'A cow can eat dry straw all winter and stay strong. Straw is stiff and tough, mostly cellulose. Rice is soft, mostly starch.'),
        figure: { svg: picHook, alt: q('Bên trái là bó rơm khô, bên phải là bát cơm, ở giữa có dấu hỏi.', 'A bundle of dry straw on the left, a bowl of rice on the right and a question mark between them.') },
        prompt: q('Nếu cắt thật nhỏ các phân tử trong rơm và trong cơm, con nghĩ hai bên được ghép từ những mảnh nào?', 'Suppose we could cut the molecules in straw and in rice into tiny pieces. What do you think each is built from?'),
        options: [
          { text: q('Cả hai đều ghép từ glucose', 'Both are built from glucose') },
          { text: q('Cơm từ glucose, rơm từ chất khác hẳn', 'Rice from glucose, straw from something else') },
          { text: q('Cơm từ đường mía, rơm từ muối khoáng', 'Rice from cane sugar, straw from minerals') }
        ],
        answer: 0,
        reveal: q('Cả tinh bột lẫn cellulose đều ghép từ rất nhiều phân tử glucose. Chỉ khác cách nối và số lượng, vậy mà một bên thành hạt cơm dẻo, một bên thành sợi dai.', 'Starch and cellulose are both built from a great many glucose molecules. Only the way they are joined and their number differ, yet one makes soft rice and the other makes tough fibres.')
      },
      explore: {
        intro: q('**Thử iodine:** đoán màu của giọt iodine trên từng mẫu. **Thử protein:** đoán xem protein và vài thứ trông giống nó thay đổi ra sao. Mỗi câu chỉ tính lần đoán đầu. Đây là phòng thí nghiệm trên máy, con không làm thật ở nhà.', '**Test with iodine:** guess the colour of the drop on each sample. **Test proteins:** guess how proteins and look-alikes change. Only the first guess of each case counts. This is a lab on screen, not something to try at home.'),
        widget: 'c9-starch-protein/iodine-test',
        tasks: [
          { id: 'c9sp-t1', auto: true, text: q('Mở Thử iodine. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Test with iodine. Guess right the first time in 4 different cases.') },
          { id: 'c9sp-t2', auto: true, text: q('Mở Thử protein. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Test proteins. Guess right the first time in 4 different cases.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tinh bột và cellulose', 'Starch and cellulose'),
            items: [
              { svg: picWhere, alt: q('Bát cơm và củ khoai ở ô tinh bột. Quả bông và khúc gỗ ở ô cellulose.', 'A bowl of rice and a potato in the starch box. A cotton boll and a log in the cellulose box.'),
                text: q('Tinh bột có nhiều trong gạo, khoai, sắn. Cellulose có nhiều trong gỗ, tre, bông. Cả hai đều rắn và trắng.', 'Rice, potatoes and cassava are rich in starch. Wood, bamboo and cotton are rich in cellulose. Both are white solids.') },
              { svg: picPaste, alt: q('Hai cốc nước nóng. Cốc tinh bột thành hồ đục, cốc cellulose vẫn còn sợi.', 'Two cups of hot water. Starch has made a cloudy paste, cellulose is still fibres.'),
                text: q('Cả hai không tan trong nước lạnh. Nước nóng làm tinh bột tan một phần thành hồ, còn cellulose vẫn là sợi.', 'Neither dissolves in cold water. In hot water starch partly dissolves into a paste, while cellulose stays as fibres.') },
              { svg: picMade, alt: q('Chiếc lá tạo glucose. Glucose ghép thành chuỗi xoắn để dự trữ hoặc chuỗi thẳng để dựng cây.', 'A leaf makes glucose. Glucose is joined into coils for storage or straight chains to build the plant.'),
                text: q('Lá quang hợp tạo glucose. Cây ghép glucose thành tinh bột để dự trữ, thành cellulose để dựng thành tế bào.', 'Leaves make glucose by photosynthesis. The plant joins it into starch to store energy, or cellulose to build cell walls.') },
              { svg: picShape, alt: q('Tinh bột là chuỗi xoắn, mỗi vòng sáu glucose. Cellulose là các chuỗi thẳng xếp song song. Công thức cùng dạng (C₆H₁₀O₅)ₙ.', 'Starch is a coil with six glucose units a turn. Cellulose is straight chains side by side. The formula has the same form, (C₆H₁₀O₅)ₙ.'),
                text: q('Công thức cùng dạng (C₆H₁₀O₅)ₙ. Cách nối khác nhau nên tinh bột cuộn xoắn, cellulose duỗi thẳng, bó thành sợi.', 'Both formulas look like (C₆H₁₀O₅)ₙ. The links differ, so starch coils up while cellulose lies straight and bundles into fibres.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Cùng viết (C₆H₁₀O₅)ₙ nên là đồng phân của nhau.” Sai. Hai chất có n khác nhau, nên công thức phân tử thật ra khác nhau.', '“Both are (C₆H₁₀O₅)ₙ, so they are isomers.” Wrong. The number n differs, so their molecular formulas are really not the same.') },
          {
            type: 'chain',
            title: q('Hai chất này phản ứng ra sao?', 'How do the two react?'),
            items: [
              { svg: picIodine, alt: q('Iodine nằm trong vòng xoắn tinh bột có màu xanh tím. Iodine ở ngoài chuỗi cellulose vẫn nâu vàng.', 'Iodine inside the starch coil is blue-violet. Iodine outside the cellulose chains stays yellow-brown.'),
                text: q('Iodine chui vào vòng xoắn của tinh bột nên có màu xanh tím. Cellulose không có vòng xoắn, không lên màu này.', 'Iodine slips into the starch coil and turns blue-violet. Cellulose has no coil, so this colour does not appear.') },
              { svg: picHydro, alt: q('Một đoạn chuỗi bốn glucose bị nước cắt thành bốn glucose rời. (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆.', 'Water cuts a piece of chain with four glucose units into four loose ones. (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆.'),
                text: q('Đun với acid hoặc có enzyme, nước cắt các chỗ nối. Tinh bột và cellulose đều thuỷ phân thành glucose.', 'With hot acid or an enzyme, water cuts the links. Starch and cellulose are both hydrolysed into glucose.') },
              { svg: picBody, alt: q('Trong ruột non, chuỗi tinh bột bị cắt thành glucose rồi vào máu. Chuỗi cellulose đi thẳng qua.', 'In the small intestine the starch chain is cut into glucose, which enters the blood. The cellulose chain passes straight through.'),
                text: q('Người chỉ có enzyme cắt tinh bột. Cellulose đi qua ruột mà không cho glucose, nhưng là chất xơ giúp ruột làm việc tốt.', 'People have an enzyme for starch only. Cellulose passes through and gives no glucose, but as fibre it helps the bowel work well.') },
              { svg: picUse, alt: q('Lọ hồ dán, tờ giấy và chiếc áo vải bông.', 'A jar of glue, a sheet of paper and a cotton shirt.'),
                text: q('Tinh bột làm thức ăn, hồ dán, ethylic alcohol. Cellulose làm giấy, vải và đồ gỗ.', 'Starch is used for food, glue and ethanol. Cellulose is used for paper, cloth and wooden things.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Iodine hại mắt, dây màu ra da và vải, không được nếm. Đun, đốt, dùng acid chỉ làm ở trường, có thầy cô, đeo kính và găng tay.', 'Iodine harms eyes and stains skin and cloth. Never taste it. Heat, flames and acid are for school only, with a teacher, goggles and gloves.') },
          {
            type: 'check',
            question: {
              id: 'c9sp-chk1', type: 'mcq', kind: 'explain',
              prompt: q('Nhiều loài mối sống nhờ vi sinh vật trong ruột. Khi vi sinh vật ấy bị diệt hết, mối vẫn gặm gỗ nhưng chết đói sau vài tuần. Vì sao?', 'Many termites rely on microbes in their gut. When those microbes are all killed, the termites still eat wood but starve within weeks. Why?'),
              options: [
                { id: 'a', correct: true, text: q('Chúng thiếu enzyme để cắt cellulose', 'They lack the enzymes to cut cellulose'), feedback: q('Vi sinh vật cho enzyme. Mất chúng thì gỗ vào ruột mà không thành glucose.', 'The microbes supply enzymes. Without them, wood goes in but no glucose comes out.') },
                { id: 'b', text: q('Gỗ lúc này không còn chứa glucose', 'The wood no longer has any glucose in it'), feedback: q('Vẫn là khúc gỗ ấy. Vi sinh vật trong ruột mối có làm gỗ đổi chất được không?', 'It is the same piece of wood. Can microbes inside the gut change what it is made of?') },
                { id: 'c', text: q('Cellulose tan hết trước khi tới ruột', 'Cellulose dissolves before it reaches the gut'), feedback: q('Con nghĩ đến chiếc áo bông ngâm trong nước. Cellulose có tan không?', 'Think of a cotton shirt soaking in water. Does cellulose dissolve?') },
                { id: 'd', text: q('Mối chỉ tiêu hoá được tinh bột trong gỗ', 'Termites digest only the starch in the wood'), feedback: q('Nếu vậy, trước khi mất vi sinh vật chúng sống nhờ gỗ bằng cách nào?', 'Then how did they live on wood before they lost the microbes?') }
              ],
              explain: q('Cellulose ghép từ glucose, nhưng phải có enzyme phù hợp mới cắt ra được. Bò ăn rơm cũng nhờ vi sinh vật trong dạ cỏ.', 'Cellulose is built from glucose, but only the right enzyme can cut it free. Cows also live on straw thanks to microbes, in the first part of their stomach.')
            }
          },
          {
            type: 'chain',
            title: q('Protein', 'Proteins'),
            items: [
              { svg: picProt, alt: q('Chuỗi sáu mảnh hình khác nhau, mỗi hình là một loại amino acid, nối bằng liên kết peptide màu đỏ.', 'A chain of six pieces of different shapes. Each shape is a kind of amino acid, joined by red peptide bonds.'),
                text: q('Protein gồm rất nhiều amino acid nối nhau bằng liên kết peptide. Phân tử rất lớn, từ vài chục nghìn đến hàng triệu amu.', 'A protein is a great many amino acids joined by peptide bonds. It is huge, from tens of thousands to millions of amu.') },
              { svg: picCut, alt: q('Chuỗi protein bị nước cắt thành sáu amino acid rời.', 'Water cuts the protein chain into six separate amino acids.'),
                text: q('Khi có acid, base hoặc enzyme, nước cắt được liên kết peptide. Cắt hết thì còn lại các amino acid.', 'With an acid, a base or an enzyme, water can cut the peptide bonds. Cut them all and only amino acids are left.') },
              { svg: picCoag, alt: q('Trước: bốn chuỗi protein cuộn riêng. Sau: các chuỗi bung ra và rối vào nhau.', 'Before: four protein chains folded apart. After: the chains have opened up and tangled together.'),
                text: q('Nóng, acid, base hay cồn làm các chuỗi bung ra rồi rối vào nhau. Protein đông tụ, còn liên kết peptide vẫn nguyên.', 'Heat, acid, base or alcohol makes the chains open up and tangle. The protein coagulates, but its peptide bonds stay whole.') },
              { svg: picBurn, alt: q('Kén tằm, cuộn len và lọn tóc.', 'A silk cocoon, a ball of wool and a lock of hair.'),
                text: q('Đun khô ở nhiệt độ cao, protein phân huỷ, có mùi khét như tóc cháy. Len, tơ tằm, tóc đều là protein.', 'Heated dry and very hot, protein breaks down and smells of burnt hair. Wool, silk and hair are all protein.') },
              { svg: picRole, alt: q('Bắp cơ, một enzyme đang ngậm mảnh thức ăn và hemoglobin gồm bốn phần.', 'A muscle, an enzyme holding a bit of food, and hemoglobin with its four parts.'),
                text: q('Protein dựng nên cơ, da, tóc. Enzyme và hemoglobin cũng là protein, mỗi loại có hình dạng riêng để làm việc.', 'Proteins build muscle, skin and hair. Enzymes and hemoglobin are proteins too, each with its own shape for its job.') },
              { svg: picFood, alt: q('Cá, trứng, hộp sữa và hạt đậu.', 'Fish, an egg, a milk carton and beans.'),
                text: q('Thịt, cá, trứng, sữa và đậu đều giàu protein. Ăn thay đổi nhiều loại thì cơ thể có đủ các amino acid cần dùng.', 'Meat, fish, eggs, milk and beans are all rich in protein. Eating a variety gives your body all the amino acids it needs.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c9sp-chk2', type: 'mcq', kind: 'explain',
              prompt: q('Hai ống có lượng protein trứng như nhau. Ống 1 đun sôi, protein vón trắng. Ống 2 thêm enzyme cắt protein, giữ ấm lâu, vẫn trong. Ống nào nhiều amino acid hơn?', 'Two tubes hold equal egg protein. Tube 1 is boiled and forms white lumps. Tube 2 gets a protein-cutting enzyme, stays warm and clear. Which has more amino acids?'),
              options: [
                { id: 'a', correct: true, text: q('Ống 2, vì liên kết peptide đã bị cắt', 'Tube 2, as its peptide bonds have been cut'), feedback: q('Nhìn thấy vón hay không chưa cho biết chuỗi đã bị cắt hay chưa.', 'Seeing lumps or not does not tell you whether the chains were cut.') },
                { id: 'b', text: q('Ống 1, vì nước sôi cắt chuỗi nhanh hơn', 'Tube 1, as boiling water cuts chains faster'), feedback: q('Con xem lại hình chuỗi bung ra rồi rối. Có chỗ nào trên chuỗi bị đứt không?', 'Look back at the picture of the tangled chains. Is any chain broken?') },
                { id: 'c', text: q('Ống 1, vì cục trắng chính là amino acid', 'Tube 1, as the white lumps are amino acids'), feedback: q('Trứng luộc cũng trắng và đông. Khi ăn, cơ thể có còn phải tiêu hoá nó không?', 'A boiled egg is white and firm too. Does your body still have to digest it?') },
                { id: 'd', text: q('Hai ống bằng nhau, vì cùng là protein trứng', 'Equal, as both began with the same protein'), feedback: q('Lúc đầu giống nhau, nhưng con so xem trong mỗi ống đã xảy ra chuyện gì.', 'They began the same, but compare what has happened in each tube.') }
              ],
              explain: q('Ống 1 là đông tụ, chuỗi rối vào nhau nhưng còn nguyên. Ống 2 là thuỷ phân, chuỗi bị cắt thành những mảnh nhỏ tan được, nên ống vẫn trong.', 'Tube 1 shows coagulation: the chains tangle but stay whole. Tube 2 shows hydrolysis: they are cut into small pieces that dissolve, so it stays clear.')
            }
          },
          { type: 'callout', kind: 'myth', text: q('“Luộc trứng làm mất hết chất đạm.” Sai. Protein vẫn còn đó, chỉ đổi từ lỏng sang đông. Cơ thể tiêu hoá trứng chín còn tốt hơn trứng sống.', '“Boiling an egg destroys its protein.” Wrong. The protein is still there, only set firm. Your body digests cooked egg better than raw egg.') },
          { type: 'callout', kind: 'tip', text: q('WHO khuyên người trên 10 tuổi ăn ít nhất 25 g chất xơ mỗi ngày, lấy từ rau, quả, đậu và ngũ cốc nguyên hạt.', 'WHO advises everyone over 10 to eat at least 25 g of fibre a day, from vegetables, fruit, beans and whole grains.') }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Tinh bột dạng xoắn gặp iodine xanh tím, cellulose dạng thẳng thì không. Cả hai thuỷ phân thành glucose. Protein là chuỗi amino acid, thuỷ phân thì bị cắt, đông tụ thì chỉ rối.', 'Coiled starch turns blue-violet with iodine, straight cellulose does not. Both are hydrolysed into glucose. Protein is a chain of amino acids: hydrolysis cuts it, coagulation only tangles it.'),
          caption: q('Hình sáu cạnh là glucose. Mỗi hình khác nhau ở dưới là một loại amino acid.', 'Hexagons are glucose. Each different shape below is one kind of amino acid.')
        },
        keyPoints: [
          { svg: picMade, alt: q('Lá tạo glucose, ghép thành tinh bột và cellulose.', 'A leaf makes glucose, joined into starch and cellulose.'), text: q('Tinh bột để dự trữ năng lượng, cellulose dựng khung cho cây.', 'Starch stores energy. Cellulose builds the frame of the plant.') },
          { svg: picIodine, alt: q('Iodine trong vòng xoắn có màu xanh tím.', 'Iodine inside the coil is blue-violet.'), text: q('Hồ tinh bột gặp iodine thì xanh tím, cellulose thì không.', 'Starch paste turns blue-violet with iodine. Cellulose does not.') },
          { svg: picHydro, alt: q('Chuỗi bị nước cắt thành glucose.', 'Water cuts the chain into glucose.'), text: q('Tinh bột và cellulose đều thuỷ phân thành glucose.', 'Starch and cellulose are both hydrolysed into glucose.') },
          { svg: picProt, alt: q('Chuỗi amino acid.', 'A chain of amino acids.'), text: q('Protein gồm nhiều amino acid nối bằng liên kết peptide.', 'Proteins are many amino acids joined by peptide bonds.') },
          { svg: picCoag, alt: q('Chuỗi protein bung ra và rối vào nhau.', 'Protein chains opened up and tangled.'), text: q('Protein đông tụ khi gặp nóng, acid, base hoặc cồn.', 'Proteins coagulate with heat, acid, base or alcohol.') }
        ],
        links: [
          { lesson: 'c9-lipid-sugars', note: q('Glucose ở bài ấy chính là mảnh ghép của tinh bột và cellulose.', 'The glucose from that lesson is the building block of starch and cellulose.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9sp-p1', type: 'mcq', kind: 'explain',
            prompt: q('Protein trong trứng khác protein trong bắp tay của con. Vậy vì sao cơ thể vẫn dùng được trứng để xây cơ bắp?', 'The proteins in an egg are different from those in your arm muscles. So how can your body still use an egg to build muscle?'),
            options: [
              { id: 'a', correct: true, text: q('Nó cắt trứng ra amino acid rồi ghép theo kiểu khác', 'It cuts them into amino acids and joins these in a new order'), feedback: q('Giống tháo một mô hình lắp ghép để lấy mảnh lắp thành hình khác.', 'It is like taking a brick model apart to build something else.') },
              { id: 'b', text: q('Protein của trứng theo máu đến gắn thẳng vào cơ', 'Egg proteins travel in the blood and stick straight onto muscle'), feedback: q('Phân tử protein rất lớn. Con nghĩ xem ruột non phải làm gì trước khi hấp thụ.', 'Protein molecules are huge. What must the small intestine do before taking them in?') },
              { id: 'c', text: q('Khi luộc, sức nóng đã đổi protein trứng thành protein cơ', 'Boiling has already changed egg protein into muscle protein'), feedback: q('Sức nóng làm chuỗi bung ra và rối. Thứ tự các mảnh trên chuỗi có đổi không?', 'Heat makes the chains open and tangle. Does the order of the pieces change?') },
              { id: 'd', text: q('Cơ thể đổi tinh bột thành cơ, còn trứng thì thải ra hết', 'The body turns starch into muscle and gets rid of the egg'), feedback: q('Tinh bột chỉ cho glucose. Glucose có phải là mảnh ghép của protein không?', 'Starch gives only glucose. Is glucose a building block of protein?') }
            ],
            explain: q('Trứng, cá, đậu hay thịt đều bị cắt nhỏ thành amino acid khi tiêu hoá. Tế bào lấy các amino acid ấy ghép thành protein của riêng mình.', 'Egg, fish, beans and meat are all cut down to amino acids in digestion. Your cells then join those amino acids into their own proteins.')
          },
          {
            id: 'c9sp-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Minh viết: “Vải lanh dệt từ sợi của thân cây lanh. Sợi lanh và sợi tơ tằm đều là sợi tự nhiên, nên khi cháy đều có mùi tóc cháy.” Minh sai ở đâu?', 'Minh wrote: “Linen is woven from fibres in the stem of the flax plant. Flax and silk are both natural fibres, so both smell of burnt hair when they burn.” Where is the mistake?'),
            options: [
              { id: 'a', correct: true, text: q('Sợi tự nhiên không phải sợi nào cũng là protein', 'Not every natural fibre is made of protein'), feedback: q('Mùi tuỳ vào chất làm nên sợi, không tuỳ vào chữ “tự nhiên”.', 'The smell depends on what the fibre is made of, not on the word “natural”.') },
              { id: 'b', text: q('Tơ tằm do con người làm ra, không phải tự nhiên', 'Silk is made by people, so it is not natural'), feedback: q('Con nhớ lại chiếc kén. Con vật nào nhả ra sợi ấy?', 'Think of the cocoon. Which animal spins that thread?') },
              { id: 'c', text: q('Protein khi cháy thì không có mùi gì cả', 'Protein has no smell at all when it burns'), feedback: q('Tóc cũng là protein. Tóc cháy thì có mùi không?', 'Hair is protein too. Does burning hair smell?') },
              { id: 'd', text: q('Sợi lanh lấy từ thân cây nên không cháy được', 'Flax comes from a stem, so it cannot burn'), feedback: q('Củi cũng là thân cây. Con thấy củi có cháy không?', 'Firewood is a stem too. Does it burn?') }
            ],
            explain: q('Sợi lanh lấy từ thân cây, chủ yếu là cellulose, cháy có mùi giống giấy. Tơ tằm là protein. Muốn thử thì chỉ thầy cô đốt mẫu nhỏ trong phòng thí nghiệm.', 'Flax comes from a stem. It is mostly cellulose and smells like burning paper. Silk is protein. Only a teacher should burn a small sample, in the lab.')
          },
          {
            id: 'c9sp-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Cô định đun hồ tinh bột với dung dịch acid, nhưng quên cho acid nên chỉ đun với nước 10 phút. Để nguội hẳn rồi nhỏ iodine, cô sẽ thấy gì?', 'A teacher means to heat starch paste with acid but forgets the acid, so it is heated only with water for 10 minutes. It cools fully and she adds iodine. What does she see?'),
            options: [
              { id: 'a', correct: true, text: q('Xanh tím, vì phần lớn tinh bột vẫn còn', 'Blue-violet, as most of the starch is still there'), feedback: q('Thiếu acid và enzyme, nước nóng cắt tinh bột rất chậm.', 'Without acid or an enzyme, hot water cuts starch very slowly.') },
              { id: 'b', text: q('Nâu vàng, vì nước sôi đã cắt hết tinh bột', 'Yellow-brown, as boiling water cut all the starch'), feedback: q('Nồi cháo sôi cả giờ vẫn sánh. Vậy chỉ nước sôi thôi có cắt nhanh được không?', 'Rice porridge stays thick after an hour of boiling. So does hot water alone cut fast?') },
              { id: 'c', text: q('Nâu vàng, vì đun rồi thì vòng xoắn mất hẳn', 'Yellow-brown, as heating destroys the coil for good'), feedback: q('Con nhớ lại ống hồ tinh bột được đun nóng nhẹ rồi để nguội. Màu cuối cùng ra sao?', 'Think back to the paste that was warmed and then cooled. What was the colour in the end?') },
              { id: 'd', text: q('Lớp bạc sáng, vì tinh bột đã thành glucose', 'Shiny silver, as the starch has become glucose'), feedback: q('Trong ống không có AgNO₃. Vậy bạc ở đâu ra?', 'There is no AgNO₃ in the tube. Where would the silver come from?') }
            ],
            explain: q('Thuỷ phân tinh bột cần acid đun nóng hoặc enzyme. Ống chỉ có nước là ống đối chứng, cho thấy chính acid làm phản ứng nhanh lên.', 'Hydrolysing starch needs hot acid or an enzyme. A tube with water only is a control: it shows that the acid is what speeds the reaction up.')
          },
          {
            id: 'c9sp-p4', type: 'mcq', kind: 'connect',
            figure: { svg: picCotton, alt: q('Cốc bông ngâm trong acid. Mũi tên chỉ sang ống dung dịch trong suốt có dấu hỏi.', 'A beaker of cotton in acid. An arrow points to a tube of clear solution with a question mark.') },
            prompt: q('Cô đun bông với acid đến khi phản ứng xong, để nguội rồi trung hoà acid. Dựa vào bài Glucose và saccharose, cô làm gì để biết bông đã thành glucose?', 'A teacher heats cotton with acid until the reaction finishes, lets it cool and neutralises the acid. Using the lesson on glucose and sucrose, how can she show that glucose has formed?'),
            options: [
              { id: 'a', correct: true, text: q('Thêm AgNO₃ trong dung dịch NH₃, xem có lớp bạc', 'Add AgNO₃ in NH₃ solution and look for silver'), feedback: q('Glucose tráng bạc được, còn cellulose thì không.', 'Glucose gives a silver mirror and cellulose does not.') },
              { id: 'b', text: q('Nhỏ dung dịch iodine, xem có màu xanh tím', 'Add iodine solution and look for blue-violet'), feedback: q('Con xem màu ấy là dấu hiệu của chất nào. Glucose có vòng xoắn không?', 'Which substance does that colour point to? Does glucose have a coil?') },
              { id: 'c', text: q('Nếm thử một giọt nhỏ, xem đã có vị ngọt chưa', 'Taste one small drop and see whether it is sweet'), feedback: q('Trong ống vừa có acid. Ở phòng thí nghiệm có thứ gì được nếm không?', 'There was acid in that tube. Is anything in a lab safe to taste?') },
              { id: 'd', text: q('Thêm nước rồi lắc, xem có lớp dầu nổi lên', 'Add water, shake and look for an oily layer'), feedback: q('Lớp nổi trên nước là dấu hiệu của chất béo. Bông có phải chất béo không?', 'A floating layer points to fat. Is cotton a fat?') }
            ],
            explain: q('(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆. Sau đó C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag. Có lớp bạc nghĩa là đã có glucose.', '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆. Then C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag. A silver layer means glucose has formed.')
          },
          {
            id: 'c9sp-p5', type: 'mcq', kind: 'explain',
            prompt: q('Nước bọt làm tinh bột mất dần. Nhưng nếu đun sôi nước bọt, để nguội rồi mới trộn với hồ tinh bột thì tinh bột còn nguyên. Vì sao?', 'Saliva makes starch disappear little by little. But if the saliva is boiled and cooled before it is mixed with starch paste, the starch stays. Why?'),
            options: [
              { id: 'a', correct: true, text: q('Enzyme đã hỏng hình dạng nên không làm việc được', 'The enzyme has lost its shape and cannot work'), feedback: q('Enzyme là protein, gặp nóng thì chuỗi bung ra.', 'Enzymes are proteins, and heat makes their chains open up.') },
              { id: 'b', text: q('Enzyme đã bay hơi hết theo nước khi đun sôi', 'The enzyme has boiled away with the water'), feedback: q('Phân tử enzyme rất lớn. Luộc trứng thì protein có bay hơi mất không?', 'Enzyme molecules are huge. Does the protein fly off when you boil an egg?') },
              { id: 'c', text: q('Enzyme đã bị nước sôi cắt thành glucose', 'Boiling water has cut the enzyme into glucose'), feedback: q('Glucose là mảnh ghép của chất nào? Enzyme thuộc loại chất nào?', 'What is glucose a building block of? And what kind of substance is an enzyme?') },
              { id: 'd', text: q('Enzyme chỉ làm việc khi nước bọt đang sôi', 'The enzyme works only while the saliva is boiling'), feedback: q('Trong miệng con nóng khoảng 37 °C mà enzyme vẫn làm việc.', 'Your mouth is about 37 °C and the enzyme works there.') }
            ],
            explain: q('Mỗi enzyme cần đúng hình dạng để giữ và cắt được chất của nó. Đun sôi làm hình dạng ấy hỏng, để nguội cũng không trở lại.', 'Each enzyme needs its exact shape to hold and cut its substance. Boiling ruins that shape, and cooling does not bring it back.')
          },
          {
            id: 'c9sp-p6', type: 'mcq', kind: 'compute',
            prompt: q('Giả sử thuỷ phân hoàn toàn 324 g tinh bột (C₆H₁₀O₅)ₙ. Cho H = 1, C = 12, O = 16. Khối lượng glucose thu được là bao nhiêu?', 'Suppose 324 g of starch (C₆H₁₀O₅)ₙ is hydrolysed completely. Take H = 1, C = 12, O = 16. What mass of glucose forms?'),
            options: [
              { id: 'a', correct: true, text: q('360 g', '360 g'), feedback: q('Khối lượng tăng vì nước đã ghép vào mỗi chỗ bị cắt.', 'The mass goes up because water is added at every cut.') },
              { id: 'b', text: q('324 g', '324 g'), feedback: q('Vế trái phương trình còn một chất nữa cũng góp khối lượng. Đó là chất nào?', 'Another substance on the left side adds mass too. Which one?') },
              { id: 'c', text: q('291,6 g', '291.6 g'), feedback: q('Glucose lại nhẹ hơn tinh bột ban đầu. Con xem lại tỉ lệ 162 và 180 đặt đúng chỗ chưa.', 'Here the glucose is lighter than the starch. Check which way round you used 162 and 180.') },
              { id: 'd', text: q('180 g', '180 g'), feedback: q('Đó là khối lượng 1 mol glucose. 324 g tinh bột ứng với mấy mol mắt xích?', 'That is the mass of 1 mol of glucose. How many moles of units are in 324 g of starch?') }
            ],
            explain: q('Mỗi mắt xích C₆H₁₀O₅ (162) cho một C₆H₁₂O₆ (180). Khối lượng glucose = 324 · 180 : 162 = 360 g, trong đó nước góp 36 g.', 'Each C₆H₁₀O₅ unit (162) gives one C₆H₁₂O₆ (180). Mass of glucose = 324 · 180 : 162 = 360 g, of which water adds 36 g.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để chọn đồ giặt, nấu canh cua và trả lời một bạn không thích ăn rau.', 'Use what you have learned to sort the washing, cook crab soup and answer a friend who dislikes vegetables.'),
        questions: [
          {
            id: 'c9sp-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picSoapBox, alt: q('Hộp bột giặt ghi có enzyme cắt protein.', 'A box of washing powder that says it has an enzyme that cuts protein.') },
            prompt: q('Bột giặt này có enzyme cắt protein để tẩy vết máu, vết sữa. Món đồ nào con nên để riêng, không giặt bằng bột này?', 'This washing powder has an enzyme that cuts protein, to remove blood and milk stains. Which item should you keep out of this wash?'),
            options: [
              { id: 'a', correct: true, text: q('Khăn quàng len lông cừu', 'A lambswool scarf'), feedback: q('Enzyme không phân biệt được vết bẩn protein với sợi protein.', 'The enzyme cannot tell a protein stain from a protein fibre.') },
              { id: 'b', text: q('Áo đồng phục vải bông', 'A cotton shirt'), feedback: q('Con xem lại bông làm từ chất nào, enzyme này có cắt được chất ấy không.', 'What is cotton made of, and can this enzyme cut it?') },
              { id: 'c', text: q('Áo khoác gió vải nylon', 'A nylon jacket'), feedback: q('Nylon là tơ tổng hợp. Con nhớ lại khi đốt nó có mùi tóc cháy không.', 'Nylon is synthetic. Did it smell of burnt hair when it burned?') },
              { id: 'd', text: q('Khăn trải bàn vải lanh', 'A linen tablecloth'), feedback: q('Vải lanh dệt từ sợi của thân cây. Chất nào dựng nên thân cây?', 'Linen comes from a plant stem. What builds plant stems?') }
            ],
            explain: q('Len là protein nên enzyme có thể cắt cả sợi len, giặt nhiều lần sẽ mòn và hỏng. Đồ tơ tằm cũng vậy. Con xem nhãn, chọn nước giặt dành cho len và lụa.', 'Wool is protein, so the enzyme can cut the fibres too, and repeated washing wears them out. The same goes for silk. Check the label and use a wash made for wool and silk.')
          },
          {
            id: 'c9sp-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Con nấu canh cua cùng người lớn. Nước lọc cua nóng dần, thịt cua bắt đầu đông lại và nổi lên. Muốn riêu thành mảng to thì con làm gì tiếp?', 'You are cooking crab soup with an adult. As the strained crab water gets hot, the crab meat starts to set and rise. How do you get large curds?'),
            options: [
              { id: 'a', correct: true, text: q('Hạ nhỏ lửa và ngừng khuấy', 'Turn the heat down and stop stirring'), feedback: q('Các chuỗi protein có thời gian bám vào nhau mà không bị đánh vỡ.', 'The protein chains get time to cling together without being broken up.') },
              { id: 'b', text: q('Tăng to lửa và khuấy mạnh tay', 'Turn the heat up and stir hard'), feedback: q('Nước sôi sùng sục và đũa khuấy làm gì với những mảng vừa đông?', 'What do rolling water and a busy spoon do to curds that have just set?') },
              { id: 'c', text: q('Đổ thêm nước lạnh rồi khuấy đều', 'Pour in cold water and stir well'), feedback: q('Protein cua đang cần nóng để đông. Nước lạnh giúp hay cản?', 'Crab protein needs heat to set. Does cold water help or get in the way?') },
              { id: 'd', text: q('Tắt bếp ngay rồi đậy vung lại', 'Turn the stove off at once and cover it'), feedback: q('Thịt cua mới bắt đầu đông. Phần còn lại lấy gì để chín và đông nốt?', 'The meat has only begun to set. What will cook and set the rest?') }
            ],
            explain: q('Nóng làm protein cua đông tụ. Lửa nhỏ và để yên thì các phần đông dính thành mảng, sôi mạnh thì vỡ vụn. Nhớ nấu đến khi riêu chín hẳn.', 'Heat makes the crab protein coagulate. On low heat, left alone, the set parts join into large curds. Hard boiling breaks them. Keep cooking until it is done right through.')
          },
          {
            id: 'c9sp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Rau có nhiều cellulose. Người không lấy được glucose từ cellulose, nên ăn rau là phí.” Câu nào đúng, câu nào sai? Vì sao cơm cho ta glucose mà cellulose thì không, dù cả hai cùng ghép từ glucose?', 'Your friend says: “Vegetables have lots of cellulose. We get no glucose from it, so eating them is a waste.” What is right and what is wrong? Why does rice give us glucose but cellulose does not, though both are built from glucose?'),
            points: [
              q('Đúng: người không lấy được glucose từ cellulose', 'Right: people get no glucose from cellulose'),
              q('Vì cách nối glucose khác nhau, enzyme của người chỉ cắt được tinh bột', 'The glucose units are joined differently, and human enzymes cut only starch'),
              q('Sai: cellulose là chất xơ giúp ruột làm việc tốt, rau còn có vitamin và chất khoáng', 'Wrong: cellulose is fibre that helps the bowel, and vegetables also give vitamins and minerals')
            ],
            model: q('Bạn nói đúng là người không lấy được glucose từ cellulose. Tinh bột và cellulose cùng ghép từ glucose nhưng cách nối khác nhau, mà enzyme của người chỉ cắt được tinh bột. Nhưng ăn rau không phí. Cellulose là chất xơ giúp ruột làm việc tốt, rau còn cho vitamin và chất khoáng.', 'You are right that people get no glucose from cellulose. Starch and cellulose are both built from glucose, but the units are joined differently, and human enzymes cut only starch. Still, vegetables are not a waste. Cellulose is fibre that helps the bowel work, and vegetables also give vitamins and minerals.'),
            explain: q('Một chất có ích cho cơ thể không chỉ vì nó cho năng lượng. Nước và chất khoáng cũng không cho năng lượng mà ta vẫn cần.', 'A substance can be useful without giving energy. Water and minerals give none, and we still need them.')
          }
        ],
        mission: q('Cùng người lớn đọc nhãn vải trên 5 món quần áo, chăn khăn ở nhà. Con xếp thành ba nhóm: sợi từ cây, sợi từ con vật, sợi tổng hợp. Rồi đọc xem nhãn dặn giặt mỗi nhóm thế nào.', 'With an adult, read the fabric labels on 5 clothes, blankets or towels at home. Sort them into three groups: plant fibres, animal fibres and synthetic fibres. Then see how the labels tell you to wash each group.')
      },

      review: {
        cards: [
          {
            id: 'c9sp-r1',
            front: { vi: 'Công thức chung của tinh bột và cellulose?', en: 'General formula of starch and cellulose?' },
            back: { vi: '(C₆H₁₀O₅)ₙ (với n rất lớn, khác nhau giữa tinh bột và cellulose).', en: '(C₆H₁₀O₅)ₙ (with very large n, differing between starch and cellulose).' }
          },
          {
            id: 'c9sp-r2',
            front: { vi: 'Thuốc thử nhận biết hồ tinh bột?', en: 'Reagent to identify starch paste?' },
            back: { vi: 'Dung dịch iodine (I₂) → tạo hợp chất màu xanh tím đặc trưng.', en: 'Iodine solution (I₂) → forms a characteristic blue-violet color.' }
          },
          {
            id: 'c9sp-r3',
            front: { vi: 'Sản phẩm thuỷ phân tinh bột và cellulose?', en: 'Hydrolysis product of starch and cellulose?' },
            back: { vi: 'Đều tạo glucose: (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (acid hoặc enzyme).', en: 'Both yield glucose: (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (acid or enzyme).' }
          },
          {
            id: 'c9sp-r4',
            front: { vi: 'Cấu tạo phân tử của protein?', en: 'Molecular structure of proteins?' },
            back: { vi: 'Gồm nhiều đơn vị amino acid liên kết với nhau bằng liên kết peptide.', en: 'Many amino acid units joined together by peptide bonds.' }
          },
          {
            id: 'c9sp-r5',
            front: { vi: 'Tác nhân nào làm protein bị đông tụ?', en: 'What causes proteins to coagulate?' },
            back: { vi: 'Nhiệt độ, acid hoặc base (ví dụ luộc trứng, nhỏ HCl vào lòng trắng trứng).', en: 'Heat, acid, or base (e.g. boiling eggs or adding HCl to egg white).' }
          },
          {
            id: 'c9sp-r6',
            front: { vi: 'Cách phân biệt tơ tằm (protein) với tơ nylon?', en: 'How to tell silk (protein) from nylon?' },
            back: { vi: 'Thầy cô đốt mẫu nhỏ trong phòng thí nghiệm: tơ tằm có mùi khét giống tóc cháy, còn tơ nylon không có mùi này.', en: 'A teacher burns a small thread in the lab: silk smells like burnt hair; nylon does not.' }
          }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tinh bột và cellulose', en: 'Starch and cellulose' }, url: 'https://www.youtube.com/watch?v=acs2E3z7QIU' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Protein', en: 'Proteins' }, url: 'https://www.youtube.com/watch?v=oWFU377mZeY' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Thuỷ phân tinh bột', en: 'Hydrolysing starch' }, url: 'https://www.youtube.com/watch?v=qNTREHsJ_lM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem thí nghiệm tinh bột với iodine (EN)', en: 'Starch iodine test experiment (EN)' }, url: 'https://www.youtube.com/results?search_query=starch%20iodine%20test%20blue%20black%20chemistry%20experiment' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem giải thích sự đông tụ protein (EN)', en: 'Protein coagulation explained (EN)' }, url: 'https://www.youtube.com/results?search_query=protein%20denaturation%20coagulation%20egg%20white%20heat%20acid' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
