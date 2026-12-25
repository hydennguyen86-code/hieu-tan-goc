/* Bài: c9-extraction-alloys — Tách kim loại và sử dụng hợp kim (Hoá 9). Lesson: extracting metals, alloys, iron and steel. */
/* Nâng cấp v2 (25/12/2026), đối chiếu Chương trình GDPT 2018 môn Khoa học tự nhiên lớp 9. Nguồn số liệu, đọc ngày 25/12/2026:
 *  - Al₂O₃ nóng chảy 2 072 °C; bể có cryolite chạy ở 940–980 °C; cực dương than bị ăn mòn, khí thoát ra chủ yếu là CO₂:
 *    Wikipedia, "Hall–Héroult process", https://en.wikipedia.org/wiki/Hall%E2%80%93H%C3%A9roult_process ;
 *    Chemguide, "Aluminium", https://www.chemguide.co.uk/inorganic/extraction/aluminium.html
 *  - Lò cao, đá vôi tạo xỉ, thổi oxygen luyện thép, inox: Chemguide, "Iron and steel", https://www.chemguide.co.uk/inorganic/extraction/iron.html
 *  - Gang trên 2% C, giòn: Wikipedia, "Cast iron", https://en.wikipedia.org/wiki/Cast_iron
 *  - Inox có ít nhất 10,5% Cr, lớp oxide tự liền: ASSDA, "What is stainless steel?", https://assda.asn.au/stainless-steel/what-is-stainless-steel
 *    Có loại inox hút nam châm, có loại không: Wikipedia, "Stainless steel", https://en.wikipedia.org/wiki/Stainless_steel
 *  - Đuy-ra (3,8–4,9% Cu) dễ bị ăn mòn hơn, vỏ máy bay được phủ nhôm tinh khiết: Wikipedia, "Duralumin", https://en.wikipedia.org/wiki/Duralumin
 *  - Kẽm: 2ZnS + 3O₂ → 2ZnO + 2SO₂: Wikipedia, "Zinc smelting", https://en.wikipedia.org/wiki/Zinc_smelting ; chì từ PbS: "Lead smelting", https://en.wikipedia.org/wiki/Lead_smelting
 *  - Nhôm nhiều nhất trong các kim loại ở vỏ Trái Đất, tìm ra năm 1825: Wikipedia, "Aluminium", https://en.wikipedia.org/wiki/Aluminium
 *    Luyện sắt bằng than củi, dùng rộng rãi từ khoảng 1200 TCN: "Bloomery", https://en.wikipedia.org/wiki/Bloomery ; "Iron Age", https://en.wikipedia.org/wiki/Iron_Age
 *  - Khí CO không màu, không mùi, gây chết người: CDC, https://www.cdc.gov/carbon-monoxide/about/index.html
 *  Hợp kim Wood: tài liệu ghi khoảng 70 °C, khác 55,5 °C ở bản cũ, nên bài không dùng số này nữa. */
(function (root) {
  'use strict';
  var S = root.KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, anchor, size) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function rect(x, y, w, h, fill, line, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (line || 'none') + '" stroke-width="2.5"/>'; }
  function poly(p, fill, line) { return '<polygon points="' + p + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function path(d, line, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + line + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function ball(x, y, r, fill, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="#334155" stroke-width="1.8"/>'; }
  function at(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>'; }

  /* small things, drawn around (0, 0) */
  function rock(fill, spot) { return poly('-38,18 -30,-10 -8,-24 18,-20 36,0 34,20 0,26', fill, '#475569') + ball(-14, 0, 6, spot) + ball(8, -6, 5, spot) + ball(16, 10, 6, spot) + ball(-6, 14, 4, spot); }
  var COAL = poly('-26,16 -18,-6 0,-12 8,2 4,18', '#334155', '#0f172a') + poly('2,18 10,-4 24,-2 30,16', '#475569', '#0f172a');
  var FLAME = path('M-14,14 Q-22,-4 -6,-18 Q-4,-8 4,-6 Q8,-14 6,-22 Q24,-4 14,14 Z', '#c2410c', 2.5, '#fb923c');
  var BOLT = poly('4,-28 -16,4 -3,4 -7,28 17,-7 3,-7', '#fde047', '#a16207');
  var KNIFE = path('M-34,2 H18 Q30,2 34,-14 H-34 Z', '#475569', 2.5, '#cbd5e1') + rect(-60, -14, 26, 16, '#a16207', '#713f12', 4);
  var CUP = path('M-20,-22 V20 Q-20,26 -14,26 H14 Q20,26 20,20 V-22', '#475569', 3, '#ffffff') + rect(-17, -4, 34, 26, '#bae6fd', '', 4) + rect(-4, -26, 9, 40, '#94a3b8', '#475569');

  /* Hook: iron ore and charcoal give an iron knife; aluminium ore and charcoal give ... ? The result is not drawn. */
  function hookRow(y, ore, spot, vi, en, out) {
    return at(80, y, rock(ore, spot)) + lab(80, y + 52, vi, en) + path('M130,' + y + ' h16 M138,' + (y - 8) + ' v16', INK, 3) + at(186, y, COAL) + lab(186, y + 52, 'Than', 'Charcoal') +
      at(244, y - 26, FLAME) + S.arrow(224, y + 6, 266, y + 6, '#64748b') + out;
  }
  var picHook = card(hookRow(54, '#b45309', '#7f1d1d', 'Quặng sắt', 'Iron ore', at(335, 54, KNIFE) + lab(330, 106, 'Dao sắt', 'Iron knife')) +
    path('M20,144 H380', '#cbd5e1', 2) + hookRow(204, '#fdba74', '#ea580c', 'Quặng nhôm', 'Al ore', rect(290, 170, 80, 70, '#ffffff', '#64748b', 12) + same(330, 220, '?', RED, 'middle', 44)), 296);

  /* Reactivity series in three groups, each with its method. */
  function group(k, icon, metals, vi, en, fill, line, ink) {
    var y = 10 + 98 * k;
    return rect(12, y, 376, 90, fill, line, 12) + at(56, y + 46, icon) + same(104, y + 28, metals, INK, 'start') + lab(104, y + 55, vi, en, ink, 'start');
  }
  var picSeries = card(group(0, BOLT, 'K  Na  Ca  Mg  Al', 'Điện phân nóng chảy', 'Molten electrolysis', '#eff6ff', '#2563eb', BLUE) +
    group(1, at(-4, 14, COAL) + at(0, -12, FLAME), 'Zn  Fe', 'Nhiệt luyện: C, CO', 'Smelting with C, CO', '#fef3c7', '#d97706', AMBER) +
    group(2, CUP, 'Ag  Au', 'Thuỷ luyện', 'Hydrometallurgy', '#ecfdf5', '#059669', GREEN), 306);

  /* Electrolysis cell: carbon anodes from above, molten mix, liquid Al under it, carbon floor as the cathode. */
  var bubbles = [[62, 134], [84, 142], [104, 132], [150, 134], [172, 142], [192, 132]].map(function (b) { return ball(b[0], b[1], 5, '#ffffff', 'gas'); }).join('');
  var picCell = card(rect(20, 76, 210, 184, '#334155', '#0f172a', 6) + rect(36, 80, 178, 88, '#fdba74', '#c2410c') + rect(36, 168, 178, 36, '#cbd5e1', '#475569', 0, 'metal') +
    rect(54, 22, 58, 100, '#475569', '#0f172a', 3) + rect(140, 22, 58, 100, '#475569', '#0f172a', 3) + bubbles + '<path d="M200,44 H238 M216,110 H238 M216,186 H238 M226,240 H238" stroke="#0f172a" stroke-width="2.5"/>' +
    lab(248, 52, 'Than (+)', 'Carbon (+)', RED, 'start') + lab(248, 118, 'Al₂O₃ lỏng', 'Molten Al₂O₃', AMBER, 'start') + lab(248, 186, 'Al lỏng', 'Molten Al', INK, 'start') + lab(248, 240, 'Than (−)', 'Carbon (−)', BLUE, 'start') +
    same(200, 300, '2Al₂O₃ → 4Al + 3O₂'), 318);

  /* Zinc in two steps, one ball for one atom, as many as in the equations. */
  var ZN = '#94a3b8', SU = '#fde047', OX = '#ef4444', CC = '#334155';
  function mol(x, y, atoms) { return atoms.map(function (a, i) { return ball(x + (i - (atoms.length - 1) / 2) * 19, y, 11, a[1], a[0]); }).join(''); }
  var Zn = ['zn', ZN], Su = ['s', SU], Ox = ['o', OX], Ca = ['c', CC];
  var picZinc = card('<g class="burn">' + mol(40, 32, [Zn, Su]) + mol(40, 64, [Zn, Su]) + path('M76,48 h16 M84,40 v16', INK, 3) + mol(126, 20, [Ox, Ox]) + mol(126, 48, [Ox, Ox]) + mol(126, 76, [Ox, Ox]) + S.arrow(164, 48, 206, 48) +
    mol(246, 32, [Zn, Ox]) + mol(246, 64, [Zn, Ox]) + path('M282,48 h16 M290,40 v16', INK, 3) + mol(344, 32, [Ox, Su, Ox]) + mol(344, 64, [Ox, Su, Ox]) + '</g>' + same(200, 120, '2ZnS + 3O₂ → 2ZnO + 2SO₂') + path('M20,138 H380', '#cbd5e1', 2) +
    '<g class="reduce">' + mol(70, 172, [Zn, Ox]) + path('M106,172 h16 M114,164 v16', INK, 3) + mol(146, 172, [Ca]) + S.arrow(174, 172, 216, 172) + mol(248, 172, [Zn]) + path('M276,172 h16 M284,164 v16', INK, 3) + mol(328, 172, [Ca, Ox]) + '</g>' + same(200, 222, 'ZnO + C → Zn + CO'), 240);

  /* Silver pushed out by zinc: before and after. */
  function beaker(x, water, inside) { return path('M' + x + ',54 V160 Q' + x + ',170 ' + (x + 10) + ',170 H' + (x + 110) + ' Q' + (x + 120) + ',170 ' + (x + 120) + ',160 V54', '#475569', 3.5, '#ffffff') + rect(x + 4, 76, 112, 88, water, '', 6) + inside; }
  var crumbs = ''; for (var i = 0; i < 6; i++) crumbs += ball(80 + 188 + (i % 2 ? 40 : 0), 88 + 13 * i, 8, '#e2e8f0', 'silver');
  var picSilver = card(beaker(30, '#e0f2fe', rect(78, 56, 24, 96, '#94a3b8', '#475569')) + S.arrow(172, 110, 218, 110) + beaker(238, '#f1f5f9', rect(276, 56, 24, 96, '#94a3b8', '#475569') + crumbs) +
    same(90, 34, 'Zn') + lab(298, 24, 'Ag bám vào Zn', 'Ag coats the Zn') + same(200, 206, 'Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag', INK, 'middle', 21), 224);

  /* Blast furnace. */
  var layers = ''; for (i = 0; i < 4; i++) layers += rect(66, 72 + 24 * i, 88, 12, i % 2 ? '#334155' : '#b45309', '', 3);
  var picFurnace = card(lab(200, 28, 'Quặng, than cốc, đá vôi', 'Ore, coke, limestone') + poly('60,62 160,62 184,190 160,250 60,250 36,190', '#fecaca', '#7f1d1d') + layers + rect(62, 222, 96, 26, '#f97316', '#c2410c', 4) +
    [[92, 182], [112, 196], [132, 180]].map(function (b) { return ball(b[0], b[1], 6, '#ffffff', 'gas'); }).join('') + S.arrow(110, 188, 110, 172, '#475569', 3) +
    path('M140,176 L210,150', '#475569') + lab(218, 154, 'CO đi lên', 'CO gas rises', RED, 'start') + S.arrow(214, 226, 178, 214, '#2563eb') + lab(224, 226, 'Gió nóng', 'Hot air', BLUE, 'start') +
    same(200, 292, 'C + O₂ → CO₂') + same(200, 324, 'C + CO₂ → 2CO') + same(200, 356, 'Fe₂O₃ + 3CO → 2Fe + 3CO₂'), 374);

  /* Bottom of the furnace: light slag over liquid iron, two outlets. */
  var picSlag = card(path('M40,20 V170 H210 V20', '#7f1d1d', 5, '#fee2e2') + rect(43, 62, 164, 44, '#d6d3d1', '#78716c', 0, 'slag') + rect(43, 106, 164, 61, '#f97316', '#c2410c', 0, 'iron') +
    S.arrow(212, 84, 246, 84, '#78716c') + S.arrow(212, 146, 246, 146, '#c2410c') + lab(256, 84, 'Xỉ nhẹ', 'Light slag', INK, 'start') + lab(256, 146, 'Sắt lỏng', 'Liquid iron', AMBER, 'start') +
    same(200, 206, 'CaCO₃ → CaO + CO₂') + same(200, 238, 'CaO + SiO₂ → CaSiO₃'), 256);

  /* Oxygen blown into liquid cast iron. */
  var picSteel = card(path('M60,70 L40,110 V200 Q40,236 80,236 H160 Q200,236 200,200 V110 L180,70', '#334155', 6, '#f1f5f9') + rect(46, 138, 148, 20, '#d6d3d1', '#78716c') + path('M44,158 H196 V200 Q196,232 160,232 H80 Q44,232 44,200 Z', '#c2410c', 2, '#f97316') +
    rect(113, 14, 14, 116, '#93c5fd', '#1d4ed8', 3) + S.arrow(120, 134, 120, 184, '#1d4ed8') + same(98, 40, 'O₂', BLUE, 'end') + [[76, 122], [92, 106], [150, 112], [166, 124]].map(function (b) { return ball(b[0], b[1], 6, '#ffffff', 'gas'); }).join('') +
    path('M172,118 L222,86', '#475569') + lab(230, 86, 'C → khí', 'C → gas', RED, 'start') + path('M186,148 H222', '#475569') + lab(230, 150, 'Si, Mn → xỉ', 'Si, Mn → slag', INK, 'start') + path('M186,208 H222', '#475569') + lab(230, 212, 'Còn thép', 'Steel is left', AMBER, 'start'), 252);

  /* Layers of atoms: they slide in a pure metal; larger strangers block them in an alloy. */
  function sheet(x, slide, odd) {
    var out = ''; for (var r = 0; r < 4; r++) for (var c = 0; c < 5; c++) { var big = odd.indexOf(r * 5 + c) >= 0; out += ball(x + 26 * c + (r % 2 ? 13 : 0) + (r < 2 ? slide : 0), 44 + 24 * r, big ? 15 : 11, big ? '#7c3aed' : '#bfdbfe', big ? 'guest' : 'host'); } return out;
  }
  var picAtoms = card(sheet(28, 26, []) + S.arrow(60, 18, 130, 18, '#b91c1c') + sheet(246, 0, [6, 13, 17]) + lab(100, 166, 'Nguyên chất', 'Pure metal') + lab(300, 166, 'Hợp kim', 'Alloy', '#5b21b6'), 206);

  /* Struck by a hammer: cast iron snaps, steel bends. */
  var HAMMER = rect(-20, -16, 40, 22, '#475569', '#0f172a', 4) + path('M0,-16 V-46', '#a16207', 7);
  function props(x) { return poly((x - 72) + ',138 ' + (x - 58) + ',112 ' + (x - 44) + ',138', '#94a3b8', '#475569') + poly((x + 44) + ',138 ' + (x + 58) + ',112 ' + (x + 72) + ',138', '#94a3b8', '#475569'); }
  var picCarbon = card(props(100) + poly('22,100 90,116 98,128 92,132 20,112', '#64748b', '#0f172a') + poly('180,112 108,132 104,122 112,114 178,100', '#64748b', '#0f172a') + at(100, 76, HAMMER) + props(300) +
    path('M222,106 Q300,142 378,106', '#64748b', 11) + at(300, 104, HAMMER) + lab(102, 172, 'Gang 2–5% C', 'Cast iron 2–5% C') + lab(300, 172, 'Thép < 2% C', 'Steel < 2% C', BLUE), 212);

  /* Two jobs, two alloys. */
  var SPOON = '<ellipse cx="-34" cy="0" rx="22" ry="14" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' + path('M-12,0 H52', '#94a3b8', 7);
  var PLANE = path('M-56,-4 Q-50,-12 -36,-12 H36 L52,-32 H60 L54,-2 Q50,8 30,8 H-40 Q-56,8 -56,-4 Z', '#475569', 2.5, '#e2e8f0') + poly('-6,2 12,2 34,30 20,30', '#93c5fd', '#475569');
  var picUses = card(at(80, 52, SPOON) + lab(166, 48, 'Inox: có Cr, Ni', 'Stainless: Cr, Ni', GREEN, 'start') + path('M20,96 H380', '#cbd5e1', 2) + at(84, 142, PLANE) + lab(166, 138, 'Đuy-ra: nền Al', 'Duralumin: mostly Al', BLUE, 'start'), 190);

  /* p3: the mixture and the series; nothing is dropped in yet. */
  var picMix = card(beaker(140, '#e0f2fe', '') + same(178, 128, 'Ag⁺') + same(215, 156, 'Zn²⁺', BLUE) + same(200, 208, 'Na > Mg > Zn > Cu > Ag > Au', INK, 'middle', 21) + lab(200, 242, 'Hoạt động giảm dần', 'Less and less reactive', AMBER), 278);

  /* a1: aircraft skin cut open, coats drawn thicker than real. */
  var picSkin = card(rect(20, 34, 190, 14, '#e2e8f0', '#475569', 0, 'coat') + rect(20, 48, 190, 70, '#64748b', '#334155', 0, 'core') + rect(20, 118, 190, 14, '#e2e8f0', '#475569', 0, 'coat') +
    path('M212,41 H238 M212,86 H238', '#475569') + lab(246, 48, 'Lớp nhôm', 'Aluminium', INK, 'start') + lab(246, 98, 'Lõi đuy-ra', 'Duralumin', BLUE, 'start'), 152);

  /* Summary: from ore to alloy. */
  var bits = ball(-16, 4, 9, '#7f1d1d') + ball(4, -6, 9, '#7f1d1d') + ball(16, 10, 9, '#7f1d1d'), bar = poly('-34,14 -24,-10 24,-10 34,14', '#cbd5e1', '#475569');
  function step(k, icon, vi, en) { var y = 10 + 72 * k; return rect(70, y, 260, 58, '#ffffff', '#94a3b8', 12) + at(118, y + 30, icon) + lab(172, y + 26, vi, en, INK, 'start') + (k ? path('M190,' + (y - 11) + ' l10,8 l10,-8', '#475569', 3.5) : ''); }
  var picFlow = card(step(0, rock('#b45309', '#7f1d1d'), 'Quặng', 'Ore') + step(1, bits, 'Làm giàu', 'Enriched ore') + step(2, bar, 'Kim loại', 'Metal') + step(3, bar.replace('#cbd5e1', '#c4b5fd') + ball(-6, 3, 5, '#7c3aed') + ball(10, 4, 5, '#7c3aed'), 'Hợp kim', 'Alloy'), 296);

  root.KL.registerLesson({
    id: 'c9-extraction-alloys',
    version: 2,
    minutes: 30,
    summary: q('Vì sao sắt có từ hàng nghìn năm trước mà nhôm mới có gần đây? Con chọn cách tách kim loại, rồi chọn hợp kim cho từng việc.', 'Why has iron been around for thousands of years but aluminium only recently? Choose how to extract each metal, then pick the alloy for each job.'),
    terms: [
      { vi: 'quặng', en: 'ore' },
      { vi: 'điện phân nóng chảy', en: 'molten electrolysis' },
      { vi: 'nhiệt luyện', en: 'pyrometallurgy' },
      { vi: 'thuỷ luyện', en: 'hydrometallurgy' },
      { vi: 'hợp kim', en: 'alloy' },
      { vi: 'gang và thép', en: 'cast iron and steel' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'vninfographic', verified: '2026-12-17', title: { vi: 'Tách kim loại, hợp kim', en: 'Extracting metals, alloys' }, url: 'https://www.youtube.com/watch?v=V419IaDyDGg' },
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-17', title: { vi: 'Gang, thép, hợp kim', en: 'Cast iron, steel, alloys' }, url: 'https://www.youtube.com/watch?v=3D1Kk-Cz4hc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Phương pháp tách kim loại', en: 'Methods of extracting metals' }, url: 'https://www.youtube.com/watch?v=XT0Ky7QWKi8' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tách kim loại theo dãy hoạt động (tiếng Anh)', 'Extracting metals using reactivity series (English)'), url: search('extracting metals reactivity series electrolysis reduction') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Hợp kim và luyện thép (tiếng Anh)', 'Alloys steel and blast furnace (English)'), url: search('alloys steel duralumin blast furnace chemistry') }
    ],
    steps: {
      hook: {
        scenario: q('Hơn 3 000 năm trước, người xưa đã nung quặng sắt với than củi để làm dao. Nhôm có nhiều trong vỏ Trái Đất hơn sắt, vậy mà đến năm 1825 mới có người tách được.', 'Over 3 000 years ago, people heated iron ore with charcoal to make knives. The Earth\'s crust holds more aluminium than iron, yet nobody extracted it until 1825.'),
        figure: { svg: picHook, alt: q('Quặng sắt nung với than thì được dao sắt. Quặng nhôm nung với than thì được gì, hình để dấu hỏi.', 'Iron ore heated with charcoal gives an iron knife. Aluminium ore heated with charcoal gives a question mark.') },
        prompt: q('Con đoán xem, vì sao nhôm đến muộn như vậy?', 'Why do you think aluminium came so late?'),
        options: [
          { text: q('Than củi không lấy được oxygen của nhôm', 'Charcoal cannot take the oxygen away from it') },
          { text: q('Quặng nhôm nằm quá sâu dưới lòng đất', 'Its ore lies too deep under the ground') },
          { text: q('Nhôm tách ra xong lại tan mất trong đất', 'Once extracted, it dissolves back into soil') }
        ],
        answer: 0,
        reveal: q('Quặng nhôm ở ngay gần mặt đất. Khó ở chỗ nhôm hoạt động mạnh hơn sắt nên giữ oxygen rất chặt. Nung với than thì sắt chịu rời oxygen, còn nhôm thì không. Vậy phải làm cách nào? Con thử ở phần tiếp theo.', 'Aluminium ore lies close to the surface. The trouble is that aluminium is more reactive than iron, so it holds oxygen very tightly. Heated with charcoal, iron lets go of its oxygen but aluminium does not. So what else can we do? Try the next part.')
      },

      explore: {
        intro: q('**Tách kim loại:** xem kim loại đứng ở đâu trong dãy hoạt động rồi đoán cách tách. **Thử vật liệu:** đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu tiên.', '**Extract a metal:** see where the metal stands in the reactivity series, then guess the method. **Test a material:** guess first, the result shows after. Only the first guess of each one counts.'),
        widget: 'c9-extraction-alloys/metal-extractor',
        tasks: [
          { id: 'c9ea-t1', auto: true, text: q('Mở Tách kim loại. Đoán đúng cách tách ngay lần đầu cho 3 kim loại khác nhau.', 'Open Extract a metal. Guess the right method the first time for 3 different metals.') },
          { id: 'c9ea-t2', auto: true, text: q('Mở Thử vật liệu. Đoán đúng ngay lần đầu ở 3 phép thử khác nhau.', 'Open Test a material. Guess right the first time in 3 different tests.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Quặng là đất đá chứa nhiều hợp chất của kim loại. Quặng đào lên phải loại bớt đất, cát, đá trước. Bước này gọi là **làm giàu quặng**.', 'An ore is rock rich in compounds of a metal. First, some of the soil, sand and stone is removed. This step is called **enriching the ore**.') },
          {
            type: 'chain',
            title: q('Tách kim loại ra khỏi hợp chất', 'Getting the metal out of its compound'),
            items: [
              { text: q('Kim loại càng hoạt động thì giữ nguyên tố khác càng chặt. Vì thế mỗi nhóm trong dãy cần một cách tách riêng.', 'The more reactive a metal is, the tighter it holds other elements. So each group in the series needs its own method.'),
                svg: picSeries, alt: q('Ba nhóm: K, Na, Ca, Mg, Al dùng điện phân nóng chảy; Zn, Fe dùng nhiệt luyện; Ag, Au dùng thuỷ luyện.', 'Three groups: K, Na, Ca, Mg, Al by molten electrolysis; Zn, Fe by smelting; Ag, Au by hydrometallurgy.') },
              { text: q('Al giữ oxygen quá chặt so với than. Người ta làm Al₂O₃ nóng chảy rồi dùng dòng điện tách ra Al và O₂.', 'Al holds oxygen too tightly for carbon. Al₂O₃ is melted, then an electric current splits it into Al and O₂.'),
                svg: picCell, alt: q('Bể điện phân: hai khối than ở trên là cực dương, có bọt khí; nhôm lỏng nằm ở đáy, trên cực âm.', 'Electrolysis cell: two carbon blocks above are the anode, with gas bubbles; liquid aluminium lies at the bottom, on the cathode.') },
              { text: q('Quặng kẽm chứa ZnS. Đốt trong không khí để đổi ZnS thành ZnO, rồi cho C lấy oxygen đi.', 'Zinc ore contains ZnS. Roast it in air to turn ZnS into ZnO, then let C take the oxygen away.'),
                svg: picZinc, alt: q('Hai bước tách kẽm vẽ bằng các nguyên tử: ZnS cháy thành ZnO, rồi ZnO gặp C thành Zn.', 'Two steps for zinc drawn with atoms: ZnS burns to ZnO, then ZnO and C give Zn.') },
              { text: q('Ag hoạt động yếu. Hoà hợp chất của Ag thành muối tan, rồi dùng Zn đẩy Ag ra. Đó là thuỷ luyện.', 'Ag is not very reactive. Turn its compound into a soluble salt, then use Zn to push Ag out. This is hydrometallurgy.'),
                svg: picSilver, alt: q('Thanh kẽm nhúng vào dung dịch muối bạc, sau đó có bạc bám trên thanh.', 'A zinc strip dipped in silver salt solution; afterwards silver coats the strip.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Al₂O₃ chỉ nóng chảy ở khoảng 2 070 °C. Trộn thêm cryolite, bể chỉ cần khoảng 950 °C nên đỡ tốn nhiều năng lượng.', 'Al₂O₃ only melts at about 2 070 °C. With cryolite added, the cell runs at about 950 °C, which saves a lot of energy.') },
          { type: 'callout', kind: 'myth', text: q('Quặng sắt không phải sắt lẫn đất. Sắt ở đó đã liên kết với oxygen, nghiền nhỏ cũng không ra sắt. Phải có phản ứng hoá học.', 'Iron ore is not iron mixed with soil. The iron is bonded to oxygen, so crushing and picking gives no iron. It takes a chemical reaction.') },
          {
            type: 'check',
            question: {
              id: 'c9ea-c1', type: 'mcq',
              prompt: q('Ở nhà máy nhôm, hai khối than làm cực dương cứ ngắn dần, vài tuần lại phải thay. Bể nóng khoảng 950 °C. Vì sao than hao đi?', 'In an aluminium plant, the carbon blocks used as the anode keep getting shorter and must be replaced every few weeks. The cell is at about 950 °C. Why does the carbon wear away?'),
              options: [
                { text: q('Than nóng bị khí sinh ra ở đó đốt cháy', 'The gas made there burns the hot carbon'), correct: true, feedback: q('Đúng. Than nóng đỏ gặp oxygen thì cháy.', 'Right. Red-hot carbon burns when it meets oxygen.') },
                { text: q('Dòng điện biến dần than thành nhôm', 'The current slowly turns carbon into aluminium'), feedback: q('Phản ứng hoá học có đổi được nguyên tố này thành nguyên tố khác không?', 'Can a chemical reaction change one element into another?') },
                { text: q('Than nóng chảy rồi chìm xuống đáy bể', 'The carbon melts and sinks to the bottom'), feedback: q('Đáy bể cũng làm bằng than và cũng nóng như vậy. Nó có chảy không?', 'The floor of the cell is also carbon and just as hot. Does it melt?') },
                { text: q('Nhôm lỏng bám vào và kéo than đi', 'Liquid aluminium sticks to it and pulls it off'), feedback: q('Con xem lại hình bể điện phân: nhôm lỏng nằm ở chỗ nào?', 'Look at the cell again: where is the liquid aluminium?') }
              ],
              explain: q('Oxygen sinh ra ở cực dương. Than ở đó rất nóng nên cháy, vì vậy khí bay lên chủ yếu là CO₂ chứ không phải O₂. Nhà máy phải thay than đều đặn.', 'Oxygen is made at the anode. The carbon there is so hot that it burns, so the gas rising is mostly CO₂, not O₂. The plant has to replace the carbon regularly.')
            }
          },
          {
            type: 'chain',
            title: q('Từ quặng sắt đến gang và thép', 'From iron ore to cast iron and steel'),
            items: [
              { text: q('Trong lò cao, than cốc cháy rồi tạo ra khí CO. CO lấy oxygen của Fe₂O₃, để lại sắt lỏng.', 'In a blast furnace, coke burns and ends up as CO gas. CO takes the oxygen from Fe₂O₃ and leaves liquid iron.'),
                svg: picFurnace, alt: q('Lò cao: quặng, than cốc, đá vôi vào từ trên; gió nóng thổi từ dưới; khí CO đi lên; ba phương trình.', 'Blast furnace: ore, coke and limestone go in at the top, hot air blows in below, CO rises; three equations.') },
              { text: q('Đá vôi bị nung thành CaO. CaO giữ lấy SiO₂ là cát lẫn trong quặng, tạo xỉ nhẹ nổi lên trên.', 'Limestone is heated into CaO. CaO grabs SiO₂, the sand in the ore, and makes light slag that floats on top.'),
                svg: picSlag, alt: q('Đáy lò: lớp xỉ nhẹ nằm trên lớp sắt lỏng, mỗi lớp có một cửa tháo riêng.', 'Bottom of the furnace: light slag above liquid iron, each with its own outlet.') },
              { text: q('Sắt lỏng hoà tan carbon thành gang. Thổi O₂ vào gang lỏng để đốt bớt C, Si, Mn thì được thép.', 'Liquid iron dissolves carbon and becomes cast iron. Blowing O₂ into it burns off some C, Si and Mn, giving steel.'),
                svg: picSteel, alt: q('Lò thổi: ống dẫn O₂ cắm từ trên xuống gang lỏng; carbon bay đi thành khí, Si và Mn vào xỉ.', 'Converter: an O₂ pipe reaches the liquid iron from above; carbon leaves as gas, Si and Mn go into the slag.') }
            ]
          },
          {
            type: 'chain',
            title: q('Vì sao dùng hợp kim?', 'Why use alloys?'),
            items: [
              { text: q('Hợp kim là kim loại chính trộn thêm chất khác. Nguyên tử lạ chặn các lớp trượt, nên hợp kim thường cứng hơn.', 'An alloy is a main metal mixed with something else. The added atoms stop the layers from sliding, so alloys are usually harder.'),
                svg: picAtoms, alt: q('Kim loại nguyên chất: các lớp nguyên tử đều nhau, trượt được. Hợp kim: vài nguyên tử lớn hơn chặn lại.', 'Pure metal: even layers of atoms that can slide. Alloy: a few larger atoms block them.') },
              { text: q('Gang và thép đều là sắt có thêm carbon. Gang nhiều carbon hơn nên cứng mà giòn. Thép chịu uốn, chịu kéo tốt hơn.', 'Cast iron and steel are both iron with carbon. Cast iron has more carbon, so it is hard but brittle. Steel takes bending and pulling better.'),
                svg: picCarbon, alt: q('Búa đập vào thanh gang thì thanh gãy đôi, đập vào thanh thép thì thanh cong xuống.', 'A hammer snaps the cast iron bar in two but only bends the steel bar.') },
              { text: q('Inox là thép có thêm Cr, Ni nên khó gỉ. Đuy-ra là nhôm có thêm Cu, Mn, Mg: vẫn nhẹ mà bền hơn nhiều.', 'Stainless steel is steel with Cr and Ni, so it hardly rusts. Duralumin is aluminium with Cu, Mn and Mg: still light but much stronger.'),
                svg: picUses, alt: q('Chiếc thìa inox và chiếc máy bay làm bằng đuy-ra.', 'A stainless steel spoon and an aeroplane made with duralumin.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hợp kim thường cứng và bền hơn, nhưng không phải hợp kim nào cũng khó gỉ. Cửa thép không sơn để ngoài mưa vẫn gỉ.', 'Alloys are usually harder and stronger, but not all of them resist rust. An unpainted steel gate left in the rain still rusts.') },
          { type: 'callout', kind: 'warning', text: q('Khí CO không màu, không mùi và rất độc. Con không đốt than, không nung kim loại, không thử acid ở nhà. Lò luyện chỉ xem qua video.', 'CO gas has no colour or smell and is very poisonous. Do not burn coal, heat metals or try acids at home. Only watch furnaces on video.') }
        ]
      },

      summary: {
        figure: { svg: picFlow, alt: q('Bốn bước từ trên xuống: quặng, làm giàu, kim loại, hợp kim.', 'Four steps from top to bottom: ore, enriched ore, metal, alloy.') },
        keyPoints: [
          { text: q('Kim loại càng hoạt động thì càng khó tách khỏi hợp chất.', 'The more reactive a metal is, the harder it is to extract.'), svg: picSeries, alt: q('Ba nhóm kim loại và ba cách tách', 'Three groups of metals and three methods') },
          { text: q('Tách Al: điện phân Al₂O₃ nóng chảy, có cryolite.', 'Al: electrolysis of molten Al₂O₃ with cryolite.'), svg: picCell, alt: q('Bể điện phân nhôm', 'Aluminium cell') },
          { text: q('Tách Zn, Fe: cho C hoặc CO lấy oxygen của oxide.', 'Zn and Fe: C or CO takes the oxygen from the oxide.'), svg: picZinc, alt: q('Hai bước tách kẽm', 'Two steps for zinc') },
          { text: q('Gang có 2–5% C, cứng mà giòn. Thép có dưới 2% C.', 'Cast iron: 2–5% C, hard but brittle. Steel: under 2% C.'), svg: picCarbon, alt: q('Gang gãy, thép cong', 'Cast iron snaps, steel bends') },
          { text: q('Hợp kim thường cứng và bền hơn kim loại nguyên chất.', 'Alloys are usually harder and stronger than pure metals.'), svg: picAtoms, alt: q('Nguyên tử lạ chặn các lớp trượt', 'Added atoms block the layers') }
        ],
        links: [
          { lesson: 'c9-metals', note: q('Dãy hoạt động hoá học con đã học giúp chọn cách tách từng kim loại.', 'The reactivity series you already know helps you choose how to extract each metal.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c9ea-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Minh muốn tách natri (Na) từ muối ăn. Kế hoạch: hoà NaCl vào nước, cho dòng điện chạy qua, rồi vớt Na ở cực âm. Kế hoạch sai ở đâu?', 'Minh wants to get sodium (Na) from table salt. The plan: dissolve NaCl in water, pass a current through it, then collect Na at the cathode. What is wrong with the plan?'),
            options: [
              { text: q('Phải làm NaCl nóng chảy chứ không hoà tan', 'NaCl should be melted, not dissolved in water'), correct: true, feedback: q('Đúng. Na không thể nằm yên trong nước.', 'Right. Na cannot sit quietly in water.') },
              { text: q('Phải nung NaCl với than chứ không dùng điện', 'NaCl should be heated with coal, not electricity'), feedback: q('Con xem Na đứng trước hay sau Al. Than có thắng nổi Al không?', 'Is Na before or after Al in the series? Could carbon beat Al?') },
              { text: q('Phải vớt Na ở cực dương chứ không ở cực âm', 'Na should be collected at the anode, not the cathode'), feedback: q('Ion Na⁺ mang điện dương. Nó bị cực nào hút?', 'The Na⁺ ion is positive. Which electrode attracts it?') },
              { text: q('Phải thả thêm thanh Fe vào để đẩy Na ra', 'An iron bar should be added to push Na out'), feedback: q('Kim loại đứng sau có đẩy được kim loại đứng trước không?', 'Can a metal lower in the series push out one above it?') }
            ],
            explain: q('Na gặp nước là phản ứng ngay, nên trong dung dịch không thu được Na. Ở cực âm chỉ thấy bọt khí hydrogen. Nhà máy cho dòng điện chạy qua NaCl nóng chảy, không có nước.', 'Na reacts with water at once, so you cannot collect it from a solution. At the cathode you only see hydrogen bubbles. Factories pass the current through melted NaCl, with no water.')
          },
          {
            id: 'c9ea-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Nhà máy kẽm đổi sang quặng chứa PbS để tách chì (Pb), vẫn làm hai bước như với ZnS. Khí nào chắc chắn sinh ra ở mỗi bước?', 'A zinc plant switches to ore containing PbS to extract lead (Pb), with the same two steps as for ZnS. Which gas must form in each step?'),
            options: [
              { text: q('Bước đầu có SO₂, bước sau có CO', 'SO₂ in the first step, CO in the second'), correct: true, feedback: q('Đúng. Con đã theo được S và C đi đâu.', 'Right. You followed where S and C go.') },
              { text: q('Bước đầu có CO₂, bước sau có SO₂', 'CO₂ in the first step, SO₂ in the second'), feedback: q('Than được cho vào ở bước nào? Lúc đó S còn trong quặng không?', 'In which step is carbon added? Is there any S left by then?') },
              { text: q('Bước đầu có SO₂, bước sau có O₂', 'SO₂ in the first step, O₂ in the second'), feedback: q('Bước đầu ổn. Ở bước sau, oxygen của PbO bị chất nào lấy?', 'The first step is fine. In the second, what takes the oxygen from PbO?') },
              { text: q('Bước đầu có H₂S, bước sau có CO', 'H₂S in the first step, CO in the second'), feedback: q('Trong PbS và O₂ có nguyên tố hydrogen không?', 'Is there any hydrogen in PbS or O₂?') }
            ],
            explain: q('Bước 1: 2PbS + 3O₂ → 2PbO + 2SO₂. Bước 2: PbO + C → Pb + CO. SO₂ gây mưa acid và CO rất độc, nên nhà máy phải thu và xử lí khí thải.', 'Step 1: 2PbS + 3O₂ → 2PbO + 2SO₂. Step 2: PbO + C → Pb + CO. SO₂ causes acid rain and CO is very poisonous, so the plant must capture and treat its gases.')
          },
          {
            id: 'c9ea-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picMix, alt: q('Cốc dung dịch chứa ion Ag⁺ và Zn²⁺. Bên dưới là dãy Na, Mg, Zn, Cu, Ag, Au, hoạt động giảm dần.', 'A beaker with Ag⁺ and Zn²⁺ ions. Below it, the series Na, Mg, Zn, Cu, Ag, Au, less and less reactive.') },
            prompt: q('Dung dịch thải có cả muối của Ag và muối của Zn. Người ta chỉ muốn Ag tách ra, còn Zn ở lại trong dung dịch. Nên nhúng kim loại nào vào?', 'Waste water contains both a silver salt and a zinc salt. Only Ag should come out, while Zn stays dissolved. Which metal should be dipped in?'),
            options: [
              { text: q('Thanh đồng (Cu)', 'A copper strip (Cu)'), correct: true, feedback: q('Đúng. Con đã so kim loại này với cả hai muối.', 'Right. You compared this metal with both salts.') },
              { text: q('Thanh magnesium (Mg)', 'A magnesium strip (Mg)'), feedback: q('Mg đứng trước Zn. Vậy muối của Zn có yên không?', 'Mg is above Zn. Will the zinc salt be left alone?') },
              { text: q('Lá vàng (Au)', 'A gold leaf (Au)'), feedback: q('Au đứng ở đâu so với Ag? Nó có đẩy được Ag không?', 'Where is Au compared with Ag? Can it push Ag out?') },
              { text: q('Mẩu natri (Na)', 'A piece of sodium (Na)'), feedback: q('Trong cốc còn có nước. Na gặp nước thì sao?', 'There is water in the beaker. What does Na do in water?') }
            ],
            explain: q('Cu đứng giữa Zn và Ag: đẩy được Ag nhưng không đẩy được Zn. Phản ứng là Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag.', 'Cu stands between Zn and Ag: it pushes out Ag but not Zn. The reaction is Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag.')
          },
          {
            id: 'c9ea-p4', type: 'mcq', kind: 'explain',
            prompt: q('Một mẻ quặng sắt lẫn nhiều cát hơn mọi khi. Người ta nên thay đổi gì khi nạp lò cao để cát không ở lại trong lò?', 'One load of iron ore has more sand than usual. What should be changed when filling the blast furnace so the sand does not stay inside?'),
            options: [
              { text: q('Tăng lượng đá vôi', 'Add more limestone'), correct: true, feedback: q('Đúng. Nhiều cát hơn thì cần nhiều CaO hơn.', 'Right. More sand needs more CaO.') },
              { text: q('Bớt lượng đá vôi', 'Add less limestone'), feedback: q('CaO từ đâu mà có, và nó làm gì với SiO₂?', 'Where does CaO come from, and what does it do with SiO₂?') },
              { text: q('Tăng than cốc để đốt cát', 'Add more coke to burn the sand'), feedback: q('Cát là SiO₂, tức là silicon đã kết hợp với oxygen. Nó có cháy nữa không?', 'Sand is SiO₂, silicon already joined with oxygen. Can it still burn?') },
              { text: q('Thổi gió mạnh cho cát bay ra', 'Blow harder so the sand flies out'), feedback: q('Cát nằm lẫn trong từng cục quặng. Gió có tách được không?', 'The sand is inside the lumps of ore. Can wind separate it?') }
            ],
            explain: q('Đá vôi cho CaO, CaO kết hợp với SiO₂ thành CaSiO₃ là xỉ lỏng, tháo ra ngoài được. Cát nhiều lên thì đá vôi cũng phải nhiều lên.', 'Limestone gives CaO, and CaO joins with SiO₂ to form CaSiO₃, a liquid slag that can be drained off. More sand needs more limestone.')
          },
          {
            id: 'c9ea-p5', type: 'mcq', kind: 'explain',
            prompt: q('Có hai thanh hợp kim của sắt: thanh A chứa 3,6% C, thanh B chứa 0,3% C. Cần uốn cong một thanh để làm tay nắm cửa. Con chọn thanh nào?', 'There are two iron alloy bars: bar A has 3.6% C and bar B has 0.3% C. One must be bent into a door handle. Which bar do you choose?'),
            options: [
              { text: q('Thanh B, vì A là gang nên uốn dễ gãy', 'Bar B, because A is cast iron and may snap'), correct: true, feedback: q('Đúng. Con đã đọc được loại hợp kim từ phần trăm carbon.', 'Right. You read the type of alloy from its carbon content.') },
              { text: q('Thanh A, vì A là gang nên dễ uốn cong', 'Bar A, because A is cast iron and bends easily'), feedback: q('Con nhớ lại hình búa đập: thanh nào gãy đôi?', 'Remember the hammer picture: which bar broke in two?') },
              { text: q('Thanh A, vì A là thép nên chịu lực tốt', 'Bar A, because A is steel and takes force well'), feedback: q('Con so 3,6% với mốc 2% để biết A là loại nào.', 'Compare 3.6% with the 2% mark to tell what A is.') },
              { text: q('Thanh B, vì B là gang nên dẻo hơn A nhiều', 'Bar B, because B is cast iron and softer than A'), feedback: q('Chọn thanh thì được, nhưng lí do chưa ổn. 0,3% C nằm ở bên nào của mốc 2%?', 'The bar is fine but the reason is not. On which side of 2% is 0.3% C?') }
            ],
            explain: q('A có 3,6% C, trên 2%, nên A là gang: cứng nhưng giòn. B có 0,3% C, dưới 2%, nên B là thép: uốn cong được mà không gãy.', 'A has 3.6% C, above 2%, so A is cast iron: hard but brittle. B has 0.3% C, below 2%, so B is steel: it can bend without breaking.')
          },
          {
            id: 'c9ea-p6', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cần tách đúng 336 g sắt theo phản ứng Fe₂O₃ + 3CO → 2Fe + 3CO₂. Biết khối lượng mol của Fe là 56 g/mol. Cần ít nhất bao nhiêu mol CO?', 'Suppose exactly 336 g of iron must be made by the reaction Fe₂O₃ + 3CO → 2Fe + 3CO₂. The molar mass of Fe is 56 g/mol. At least how many moles of CO are needed?'),
            answer: 9,
            unit: q('mol', 'mol'),
            hint: q('Trước hết con đổi gam sắt ra mol sắt.', 'First change grams of iron into moles of iron.'),
            wrongFeedback: q('Con làm hai bước: đổi khối lượng sắt ra số mol, rồi dùng hệ số của CO và Fe trong phương trình. Hai hệ số đó không bằng nhau.', 'Take two steps: change the mass of iron into moles, then use the coefficients of CO and Fe in the equation. They are not equal.'),
            explain: q('Số mol Fe: 336 : 56 = 6 mol. Cứ 3 mol CO cho 2 mol Fe, nên cần 6 · 3 : 2 = 9 mol CO.', 'Moles of Fe: 336 : 56 = 6 mol. Every 3 mol of CO gives 2 mol of Fe, so 6 · 3 : 2 = 9 mol of CO is needed.')
          }
        ]
      },

      apply: {
        intro: q('Giờ con làm người chọn vật liệu và người coi lò.', 'Now you choose the materials and run the furnace.'),
        questions: [
          {
            id: 'c9ea-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picSkin, alt: q('Mặt cắt tấm vỏ máy bay: lõi đuy-ra dày ở giữa, hai mặt có lớp nhôm mỏng (vẽ dày hơn thật).', 'Cut through an aircraft skin: a thick duralumin core with a thin aluminium coat on both sides (drawn thicker than real).') },
            prompt: q('Nhiều tấm vỏ máy bay có lõi đuy-ra, hai mặt phủ lớp nhôm gần như nguyên chất, rất mỏng. Lớp phủ đó dùng để làm gì?', 'Many aircraft skins have a duralumin core with a very thin coat of almost pure aluminium on both sides. What is the coat for?'),
            options: [
              { text: q('Giữ cho lõi khỏi bị ăn mòn', 'To keep the core from corroding'), correct: true, feedback: q('Đúng. Lõi lo chịu lực, lớp phủ lo việc khác.', 'Right. The core carries the load, the coat has another job.') },
              { text: q('Chịu lực thay cho phần lõi', 'To carry the load for the core'), feedback: q('Nhôm nguyên chất và đuy-ra, thứ nào mềm hơn?', 'Which is softer, pure aluminium or duralumin?') },
              { text: q('Làm tấm vỏ nhẹ đi một nửa', 'To make the skin half as heavy'), feedback: q('Lớp phủ rất mỏng, và đuy-ra vốn đã nhẹ gần bằng nhôm.', 'The coat is very thin, and duralumin is already almost as light as aluminium.') },
              { text: q('Để hút nam châm khi sửa chữa', 'To hold magnets during repairs'), feedback: q('Con thử nhớ xem nam châm có hút lon nhôm không.', 'Does a magnet stick to an aluminium can?') }
            ],
            explain: q('Đuy-ra có đồng nên bền hơn nhôm, nhưng lại dễ bị ăn mòn hơn. Lớp nhôm mỏng bên ngoài che cho lõi. Hợp kim được mặt này có thể kém mặt khác.', 'Duralumin contains copper, so it is stronger than aluminium but corrodes more easily. The thin aluminium coat shields the core. An alloy may gain in one way and lose in another.')
          },
          {
            id: 'c9ea-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà con cần móc treo chậu cây nặng ngoài ban công, hay bị mưa. Móc nhỏ, hình cong, không sơn. Con chọn loại nào?', 'Your family needs a hook to hang a heavy plant pot on a rainy balcony. The hook is thin, curved and unpainted. Which one do you choose?'),
            options: [
              { text: q('Móc thép có pha chromium và nickel', 'A steel hook with chromium and nickel'), correct: true, feedback: q('Đúng. Móc này qua được cả hai yêu cầu.', 'Right. This hook passes both tests.') },
              { text: q('Móc thép thường, vì thép chịu lực tốt', 'A plain steel hook, as steel is strong'), feedback: q('Chịu lực thì ổn. Sau vài tháng mưa, móc sẽ ra sao?', 'Strength is fine. What happens after months of rain?') },
              { text: q('Móc nhôm nguyên chất, vì nhôm khó gỉ', 'A pure aluminium hook, as it does not rust'), feedback: q('Mưa thì ổn. Treo chậu nặng lên móc nhỏ, kim loại mềm sẽ thế nào?', 'Rain is fine. What does a soft metal do under a heavy pot?') },
              { text: q('Móc gang, vì gang cứng nhất trong các loại', 'A cast iron hook, as it is the hardest here'), feedback: q('Cứng chưa đủ. Móc mảnh bằng gang mà bị giật mạnh thì sao?', 'Hard is not enough. What if a thin cast iron hook gets a jolt?') }
            ],
            explain: q('Móc phải vừa chịu được chậu nặng, vừa chịu được mưa. Thép pha Cr, Ni chính là inox: bền như thép mà khó gỉ. Ba loại kia mỗi loại hỏng một mặt.', 'The hook must hold a heavy pot and stand the rain. Steel with Cr and Ni is stainless steel: strong like steel and slow to rust. Each of the other three fails in one way.')
          },
          {
            id: 'c9ea-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Con coi lò thổi luyện thép. Lấy mẫu giữa chừng đo được 2,8% C, trong khi khách đặt thép 0,2% C. Việc tiếp theo là gì?', 'You are running a steel converter. A sample taken halfway shows 2.8% C, but the customer ordered steel with 0.2% C. What do you do next?'),
            options: [
              { text: q('Thổi thêm O₂ rồi lấy mẫu đo lại', 'Blow in more O₂, then test again'), correct: true, feedback: q('Đúng. Con so số đo với đơn hàng rồi mới quyết định.', 'Right. You compared the reading with the order before acting.') },
              { text: q('Đổ thêm than cốc rồi lấy mẫu đo lại', 'Add more coke, then test again'), feedback: q('Than cốc gần như toàn là carbon. Số đo sẽ tăng hay giảm?', 'Coke is almost all carbon. Will the reading go up or down?') },
              { text: q('Ngừng thổi, để nguội là thành thép', 'Stop now and let it cool into steel'), feedback: q('Để nguội thì carbon có tự bay đi không?', 'Does the carbon leave by itself as the metal cools?') },
              { text: q('Thêm đá vôi để xỉ lấy hết carbon', 'Add limestone so slag takes the carbon'), feedback: q('CaO giữ được SiO₂. Còn carbon rời khỏi lò ở dạng nào?', 'CaO grabs SiO₂. In what form does carbon leave the converter?') }
            ],
            explain: q('2,8% còn cao hơn 0,2% nhiều nên phải đốt bớt carbon tiếp. Oxygen biến C thành khí bay đi. Đo lại để dừng đúng lúc, vì thổi quá lâu thì sắt cũng bị cháy.', '2.8% is still far above 0.2%, so more carbon must be burned off. Oxygen turns C into gas that leaves. Test again so you stop in time, because blowing too long burns the iron too.')
          },
          {
            id: 'c9ea-a4', type: 'open', kind: 'explain',
            prompt: q('Thành phố cần nắp cống, lan can bên bờ biển và khung xe lăn thật nhẹ. Con chọn hợp kim nào cho mỗi thứ, vì sao? Vì sao không dùng sắt hay nhôm nguyên chất?', 'A city needs drain covers, railings by the sea and very light wheelchair frames. Which alloy would you choose for each, and why? Why not use pure iron or pure aluminium?'),
            points: [
              q('Mỗi thứ có một hợp kim phù hợp, kèm một lí do về tính chất.', 'Each item has a suitable alloy with one reason about its properties.'),
              q('Nói được vì sao kim loại nguyên chất không hợp: mềm, dễ biến dạng.', 'Says why pure metals do not suit: they are soft and bend out of shape easily.')
            ],
            model: q('Nắp cống: gang, vì cứng, dễ đúc và không phải uốn. Lan can bờ biển: inox, vì gió biển làm thép thường gỉ nhanh. Khung xe lăn: hợp kim nhôm như đuy-ra, vì nhẹ mà bền. Sắt và nhôm nguyên chất khá mềm, các lớp nguyên tử dễ trượt nên dễ cong, dễ móp.', 'Drain covers: cast iron, because it is hard, easy to cast and does not have to bend. Sea railings: stainless steel, because sea air makes plain steel rust fast. Wheelchair frames: an aluminium alloy such as duralumin, light but strong. Pure iron and aluminium are rather soft: their layers of atoms slide, so they bend and dent.'),
            explain: q('Không có hợp kim nào tốt cho mọi việc. Con nhìn xem đồ vật phải chịu gì rồi mới chọn.', 'No alloy is best for everything. First look at what the object has to stand, then choose.')
          }
        ],
        mission: q('Chọn 3 đồ kim loại trong nhà, ví dụ thìa, lon nước, chìa khoá. Đoán đồ nào có nền sắt, rồi thử bằng nam châm tủ lạnh. Inox có loại hút, có loại không. Không thử với đồ đang cắm điện hay điện thoại.', 'Pick 3 metal things at home, such as a spoon, a drink can and a key. Guess which are mostly iron, then test with a fridge magnet. Some stainless steel sticks, some does not. Do not test plugged-in devices or phones.')
      },

      review: {
        cards: [
          { id: 'c9ea-r1', front: q('Các bước cơ bản của quy trình tách kim loại từ quặng?', 'Basic steps in extracting metal from ore?'), back: q('Quặng → Làm giàu quặng → Hợp chất chứa kim loại → Phương pháp hoá học → Kim loại.', 'Ore → Ore enrichment → Metal compound → Chemical method → Metal.') },
          { id: 'c9ea-r2', front: q('Tách kim loại hoạt động mạnh (Na, Ca, Mg, Al) bằng cách nào?', 'Method for highly reactive metals (Na, Ca, Mg, Al)?'), back: q('Điện phân nóng chảy. Ví dụ: 2Al₂O₃ → 4Al + 3O₂ (có thêm cryolite).', 'Molten electrolysis. Example: 2Al₂O₃ → 4Al + 3O₂ (with cryolite).') },
          { id: 'c9ea-r3', front: q('Tách Fe từ Fe₂O₃ và Zn từ ZnS bằng cách nào? Viết phương trình.', 'How are Fe (from Fe₂O₃) and Zn (from ZnS) extracted? Give the equations.'), back: q('Nhiệt luyện: Fe₂O₃ + 3CO → 2Fe + 3CO₂; 2ZnS + 3O₂ → 2ZnO + 2SO₂ rồi ZnO + C → Zn + CO.', 'Pyrometallurgy: Fe₂O₃ + 3CO → 2Fe + 3CO₂; 2ZnS + 3O₂ → 2ZnO + 2SO₂, then ZnO + C → Zn + CO.') },
          { id: 'c9ea-r4', front: q('Hợp kim là gì và có ưu điểm gì?', 'What is an alloy and why is it useful?'), back: q('Vật liệu gồm một kim loại chính và kim loại hoặc phi kim khác. Hợp kim thường cứng và bền hơn; một số loại như inox còn khó gỉ.', 'A material with a main metal plus other metals or non-metals. Alloys are usually harder and stronger; some, like stainless steel, also resist rust.') },
          { id: 'c9ea-r5', front: q('Phân biệt gang, thép, inox và đuy-ra?', 'How do cast iron, steel, stainless steel and duralumin differ?'), back: q('Gang: Fe và 2–5% C, cứng giòn. Thép: Fe và dưới 2% C, chịu lực tốt. Inox: thép thêm Cr, Ni, khó gỉ. Đuy-ra: nền Al, nhẹ và bền.', 'Cast iron: Fe and 2–5% C, hard, brittle. Steel: Fe and under 2% C, strong. Stainless steel: steel with Cr, Ni, resists rust. Duralumin: mostly Al, light, strong.') },
          { id: 'c9ea-r6', front: q('Sự khác nhau chính giữa sản xuất gang và sản xuất thép?', 'Main difference between making cast iron and steel?'), back: q('Gang: khử Fe₂O₃ bằng CO trong lò cao, tạo xỉ CaSiO₃. Thép: thổi O₂ vào gang lỏng để giảm tạp chất C, Si, Mn.', 'Cast iron: reduce Fe₂O₃ with CO in blast furnace. Steel: blow O₂ into cast iron to cut C, Si, Mn.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
