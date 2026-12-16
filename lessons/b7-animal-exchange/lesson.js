/* [Qoder-dot10] b7-animal-exchange - Trao đổi khí, nước và chất dinh dưỡng ở động vật
 *   / Gas, water and nutrient exchange in animals
 * (KHTN 7 Kết nối tri thức: Bài 28 phần ĐỘNG VẬT - trang in 118-121 (PDF 119-122); Bài 31 - trang in 131-135 (PDF 132-136).)
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original.
 * Facts used (docs/spec-lop7/b7-animal-exchange.md §5): gas exchange = taking O2 (or CO2) in and giving CO2 (or O2) out,
 *   by diffusion; in animals it happens through respiration; the gas-exchange organ is skin (earthworm), the tracheal
 *   tube system (grasshopper), gills (fish) or lungs (cat, human); in a human, air goes nose -> pharynx -> larynx ->
 *   trachea -> bronchi -> lungs; in the lungs O2 diffuses from the alveoli into the blood and on to the cells, CO2 goes
 *   from the cells into the blood, to the lungs, into the alveoli and out on the exhale;
 *   food: mouth -> gut (carbohydrate, protein, lipid broken into simple things) -> absorbed into the blood -> cells, and
 *   the residue leaves as faeces through the anus; water: mostly from food and drink, absorbed along the gut (the large
 *   intestine absorbs the most), into the vessels, to the cells; lost mainly as urine and sweat; urine forms by filtering
 *   the blood in the kidney -> ureter -> bladder -> urethra; a teenager needs about 40 mL of water per kg a day (Vien
 *   Dinh duong Quoc gia, 2012); an elephant drinks 160-300 L a day, a North American kangaroo rat drinks none; transport
 *   is the circulatory system: pulmonary loop heart -> lungs -> heart, body loop heart -> body -> heart; burning coal in
 *   a closed room is dangerous because the smoke is rich in CO2 and CO; hygiene (Bài 31 IV.2): bacteria and fungi in
 *   spoiled food, worms living in the gut harm the digestive tract; eat cooked food, drink boiled water, wash hands.
 * Not claimed: that water enters the blood mainly in the large intestine (the book only says it absorbs the most).
 * Drawing rules: O2 teal, CO2 slate, water blue, nutrients orange, residue brown, oxygen-poor blood violet, oxygen-rich
 *   blood crimson. Every arrow comes from KL.svg.arrow (one head, one direction). Where a substance goes both ways
 *   (air in / air out, blood to cells / blood back) TWO separate one-way arrows are drawn, never a double-headed one.
 * Vietnamese labels inside a 400 frame are size 22 and bX() keeps them inside their box; T() always gets an explicit size.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, heap = KL.svg.heap;

  var INK = '#1e293b', MUTED = '#64748b', TEAL = '#0d9488', CO2 = '#475569', BLUE = '#2563eb', ORANGE = '#ea580c',
    CRIMSON = '#be123c', VIOLET = '#4f46e5', BROWN = '#92400e', GREEN = '#15803d';
  var BOX = '#e2e8f0', BOX_LINE = '#94a3b8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(t) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(t); }

  /* ---------- picture kit ---------- */
  /** width a label needs: 12.2 px per Vietnamese letter at size 22, 9.9 px per English letter at 17.6 */
  function wOf(vi, en) { return Math.min(380, Math.max(vi.length * 12.2, (en || vi).length * 9.9) + 16); }
  /** an organ chip: rounded box + bilingual name at size 22, centred on (cx, cy) */
  function bX(cx, cy, vi, en, color, w, h) {
    var bw = Math.max(w || wOf(vi, en), wOf(vi, en)), bh = h || 52;
    return '<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' + (cy - bh / 2).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh + '" rx="14" fill="' +
      (color || BOX) + '" stroke="' + (color ? color : BOX_LINE) + '" stroke-width="2.5"/>' +
      T(cx, cy + (bh >= 52 ? -3 : -2), vi, en, { size: 22, weight: 800, fill: color ? '#ffffff' : INK });
  }
  /** a one-way arrow; short word on it when there is room for one */
  function aL(x1, y1, x2, y2, color, vi, en, tx, ty, anchor) {
    var s = arrow(x1, y1, x2, y2, color, 5);
    if (vi) s += T(tx, ty, vi, en, { size: 22, weight: 800, fill: color, anchor: anchor || 'middle' });
    return s;
  }
  /** a thin leader line from a part of the drawing to its name (it carries no direction) */
  function lead(x1, y1, x2, y2) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + MUTED + '" stroke-width="2"/>';
  }

  /* 1. hook: air goes in, breakfast goes in, the leg is doing the work - the road between them is left as a "?"
   *   (no lungs, no blood drawn: that is the answer of the hook question) */
  var figHook = card(
    bX(78, 50, 'Không khí', 'Air', null, 132) + bX(78, 206, 'Bữa sáng', 'Breakfast', null, 132) +
    '<circle cx="200" cy="128" r="30" fill="#ffffff" stroke="' + BOX_LINE + '" stroke-width="3" stroke-dasharray="7 6"/>' +
    T(200, 143, '?', '?', { size: 40, weight: 800, fill: MUTED }) +
    bX(331, 128, 'Tế bào cơ', 'Muscle cells', BLUE) +
    aL(146, 70, 176, 104, TEAL, '', '', 0, 0) + aL(146, 186, 176, 152, ORANGE, '', '', 0, 0) +
    aL(234, 128, 258, 128, BLUE, '', '', 0, 0) +
    T(200, 270, 'Tim đập nhanh, thở gấp', 'Heart races, breathing hard', { size: 22, weight: 800, fill: MUTED }), 300);

  /* 2. the general map of gas exchange (Bài 28, Hình 28.3): down the left = O2 in, up the right = CO2 out */
  var picGasMap = card(
    T(200, 30, 'Trao đổi khí ở động vật', 'Gas exchange in an animal', { size: 22, weight: 800, fill: MUTED }) +
    bX(200, 78, 'Môi trường', 'Surroundings', null, 140) +
    bX(200, 178, 'Cơ quan trao đổi khí', 'Gas-exchange organ', VIOLET, 250) +
    bX(200, 278, 'Tế bào cơ thể', 'Body cells', BLUE, 150) +
    aL(140, 106, 140, 150, TEAL, 'O₂', 'O₂', 112, 132, 'end') +
    aL(260, 150, 260, 106, CO2, 'CO₂', 'CO₂', 288, 132, 'start') +
    aL(140, 206, 140, 250, TEAL, 'O₂', 'O₂', 112, 232, 'end') +
    aL(260, 250, 260, 206, CO2, 'CO₂', 'CO₂', 288, 232, 'start'), 322);

  /* 3. which animal, which organ (Bài 28, Hình 28.2) */
  function glyph(kind, cx, cy) {
    if (kind === 'worm') return '<path d="M' + (cx - 30) + ',' + cy + ' q10,-16 20,0 q10,16 20,0 q10,-16 20,0" fill="none" stroke="#b45309" stroke-width="7" stroke-linecap="round"/>';
    if (kind === 'hop') return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="22" ry="11" fill="#a3e635" stroke="' + GREEN + '" stroke-width="2"/>' +
      '<path d="M' + (cx - 6) + ',' + (cy + 8) + ' l-9,13 M' + (cx + 8) + ',' + (cy + 8) + ' l9,13 M' + (cx + 20) + ',' + cy + ' l13,-8" stroke="' + GREEN + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (kind === 'fish') return '<path d="M' + (cx - 26) + ',' + cy + ' q18,-15 36,0 q-18,15 -36,0 z" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2"/>' +
      '<path d="M' + (cx + 12) + ',' + cy + ' l13,-9 v18 z" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2"/>' +
      '<path d="M' + (cx - 13) + ',' + (cy - 5) + ' v10" stroke="' + BLUE + '" stroke-width="2.5"/>';
    return '<circle cx="' + cx + '" cy="' + (cy + 2) + '" r="14" fill="#fdba74" stroke="' + BROWN + '" stroke-width="2"/>' +
      '<path d="M' + (cx - 12) + ',' + (cy - 8) + ' l-5,-11 l11,4 z M' + (cx + 12) + ',' + (cy - 8) + ' l5,-11 l-11,4 z" fill="#fdba74" stroke="' + BROWN + '" stroke-width="2"/>';
  }
  var ROWS = [['worm', 'Giun đất: qua da', 'Earthworm: skin'], ['hop', 'Châu chấu: ống khí', 'Grasshopper: tubes'],
    ['fish', 'Cá: qua mang', 'Fish: gills'], ['cat', 'Mèo, người: phổi', 'Cat, human: lungs']];
  var picOrgans = card(T(200, 28, 'Bốn cơ quan trao đổi khí', 'Four gas-exchange organs', { size: 22, weight: 800, fill: MUTED }) +
    ROWS.map(function (r, i) {
      var y = 82 + i * 66;
      return glyph(r[0], 42, y) + bX(234, y, r[1], r[2], VIOLET, 250, 48);
    }).join(''), 312);

  /* Added 11/12/2026 (Tự soạn theo nội dung bài, nguồn mở đợt 3 nhóm G; the last picture: idea from OpenSciEd MS v2.0, CC BY-NC 4.0; words and pictures our own) */
  /* a carp on the bank beside the pond, on the net: only the situation and a "?" (no gills drawn, no gas arrows) */
  var picCarpBank = card(
    T(200, 36, 'Cá chép trên bờ', 'A carp on the bank', { size: 22, weight: 800, fill: INK }) +
    '<rect x="8" y="150" width="128" height="62" rx="10" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<path d="M136,150 L392,150 L392,212 L136,212 Z" fill="#d6b88a" stroke="' + BROWN + '" stroke-width="2"/>' +
    '<path d="M136,150 L392,150" stroke="' + GREEN + '" stroke-width="5"/>' +
    '<path d="M196,146 L346,146 M196,136 L346,136 M206,128 L206,150 M236,128 L236,150 M266,128 L266,150 M296,128 L296,150 M326,128 L326,150" stroke="' + MUTED + '" stroke-width="1.6" fill="none"/>' +
    '<g transform="translate(262 118) scale(2.2)"><path d="M-26,0 q18,-15 36,0 q-18,15 -36,0 z" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<path d="M12,0 l13,-9 v18 z" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2"/></g><circle cx="224.6" cy="111.4" r="4.4" fill="' + INK + '"/>' +
    T(358, 118, '?', '?', { size: 40, weight: 800, fill: ORANGE }), 226);
  /* the heart sends blood straight to the muscle cells; the lungs box is only a dashed outline: "skipped" */
  var picSkipLungs = card(
    '<rect x="110" y="24" width="180" height="52" rx="14" fill="#f8fafc" stroke="' + BOX_LINE + '" stroke-width="2.5" stroke-dasharray="7 6"/>' +
    T(200, 47, 'Phổi (bỏ qua)', 'Lungs (skipped)', { size: 22, weight: 800, fill: MUTED }) +
    bX(200, 150, 'Tim', 'Heart', CRIMSON, 120) +
    aL(200, 178, 200, 222, CRIMSON, '', '', 0, 0) +
    bX(200, 252, 'Tế bào cơ: ?', 'Muscle cells: ?', BLUE, 200), 300);
  /* an earthworm in loose damp soil: no lungs, no gills, no gas arrows drawn */
  var picWormSoil = card(
    T(200, 36, 'Giun đất trong đất ẩm', 'An earthworm in damp soil', { size: 22, weight: 800, fill: INK }) +
    '<rect x="8" y="112" width="384" height="126" rx="10" fill="#a16207" opacity="0.85"/>' +
    [[40, 136], [92, 222], [150, 128], [330, 132], [356, 216], [300, 226], [60, 186]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#78350f"/>'; }).join('') +
    [[120, 206], [250, 220], [372, 166]].map(function (p) { return '<path d="M' + p[0] + ',' + (p[1] - 8) + ' q5,7 0,11 q-5,-4 0,-11 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="1.5"/>'; }).join('') +
    '<g transform="translate(200 176) scale(2.4)">' + glyph('worm', 0, 0).replace('stroke="#b45309"', 'stroke="#f9a8d4"') + '</g>' +
    T(200, 102, '?', '?', { size: 40, weight: 800, fill: ORANGE }), 252);

  /* 4. the airway in a human (Bài 28, Hình 28.4): the inhale runs down, the exhale comes back up */
  var AIR = [['Mũi', 'Nose'], ['Hầu', 'Pharynx'], ['Thanh quản', 'Larynx'], ['Khí quản', 'Trachea'], ['Phế quản', 'Bronchi'], ['Phổi', 'Lungs']];
  var picAirway = card(
    T(200, 26, 'Đường khí ở người', 'The airway in a human', { size: 22, weight: 800, fill: MUTED }) +
    AIR.map(function (a, i) { return bX(106, 68 + i * 62, a[0], a[1], i === 5 ? TEAL : null, 132, 48); }).join('') +
    [0, 1, 2, 3, 4].map(function (i) { return arrow(106, 94 + i * 62, 106, 106 + i * 62, TEAL, 5); }).join('') +
    arrow(252, 74, 252, 360, TEAL, 5) + T(252, 392, 'hít vào', 'inhale', { size: 22, weight: 800, fill: TEAL }) +
    arrow(346, 360, 346, 74, ORANGE, 5) + T(346, 392, 'thở ra', 'exhale', { size: 22, weight: 800, fill: ORANGE }), 424);

  /* 5. alveolus -> blood -> cell (Bài 28, trang in 120): gas does not park in the lungs */
  var picAlveolus = card(
    '<circle cx="44" cy="48" r="14" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2"/><circle cx="76" cy="38" r="12" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2"/>' +
    bX(76, 100, 'Phế nang', 'Alveolus', TEAL, 124) + bX(200, 100, 'Máu', 'Blood', CRIMSON, 80) + bX(338, 100, 'Tế bào', 'Body cell', BLUE, 112) +
    aL(140, 84, 158, 84, TEAL, '', '', 0, 0) + aL(158, 116, 140, 116, CO2, '', '', 0, 0) +
    aL(242, 84, 280, 84, TEAL, '', '', 0, 0) + aL(280, 116, 242, 116, CO2, '', '', 0, 0) +
    T(149, 58, 'O₂', 'O₂', { size: 22, weight: 800, fill: TEAL }) + T(261, 58, 'O₂', 'O₂', { size: 22, weight: 800, fill: TEAL }) +
    T(149, 146, 'CO₂', 'CO₂', { size: 22, weight: 800, fill: CO2 }) + T(261, 146, 'CO₂', 'CO₂', { size: 22, weight: 800, fill: CO2 }) +
    T(200, 176, 'O₂ vào máu, rồi tới tế bào', 'O₂ into the blood, then the cells', { size: 22, weight: 800, fill: INK }) +
    T(200, 222, 'khí không dừng ở phổi', 'gas does not park in the lungs', { size: 22, weight: 700, fill: MUTED }), 254);

  /* 6. a meal on its way (Bài 31, Hình 31.1): nutrients turn right into the blood, residue goes down and out */
  var picGut = card(
    bX(86, 50, 'Miệng', 'Mouth', null, 108) + bX(86, 136, 'Ruột non', 'Small intestine', ORANGE) +
    bX(86, 222, 'Ruột già', 'Large intestine', null) + bX(86, 308, 'Hậu môn', 'Anus', BROWN, 118) +
    bX(300, 136, 'Máu', 'Blood', CRIMSON, 80) + bX(300, 240, 'Tế bào', 'Body cell', BLUE, 108) +
    arrow(86, 78, 86, 110, BROWN, 5) + arrow(86, 164, 86, 196, BROWN, 5) + arrow(86, 250, 86, 282, BROWN, 5) +
    aL(172, 136, 258, 136, ORANGE, '', '', 0, 0) + arrow(300, 164, 300, 214, ORANGE, 5) +
    arrow(86, 336, 86, 356, BROWN, 5) + T(128, 356, 'phân', 'faeces', { size: 22, weight: 800, fill: BROWN, anchor: 'start' }), 396);

  /* 7. digestion is not the same as exchange in the cells (myth 5) */
  var picCompare = card(
    '<line x1="200" y1="44" x2="200" y2="216" stroke="#cbd5e1" stroke-width="2"/>' +
    T(100, 32, 'Tiêu hoá', 'Digestion', { size: 22, weight: 800, fill: ORANGE }) +
    T(300, 32, 'Trao đổi chất', 'Cell exchange', { size: 22, weight: 800, fill: TEAL }) +
    bX(100, 90, 'Ruột non', 'Small intestine', ORANGE, 130) + bX(100, 176, 'Máu', 'Blood', CRIMSON, 80) +
    arrow(100, 116, 100, 148, ORANGE, 5) +
    T(100, 222, 'vào máu', 'into blood', { size: 22, weight: 700, fill: INK }) +
    bX(300, 90, 'Tế bào', 'Body cell', BLUE, 108) + bX(300, 176, 'Phổi, thận, da', 'Lungs, kidney, skin', CO2, 170) +
    arrow(300, 116, 300, 148, CO2, 5) +
    T(300, 222, 'thải ra ngoài', 'thrown out', { size: 22, weight: 700, fill: INK }), 254);

  /* 8. water coming in (Bài 31, trang in 132): absorbed along the gut (the large intestine takes the most), into the
   *   vessels, on to the cells */
  var picWaterIn = card(
    bX(96, 50, 'Nước uống', 'Drinking water', null, 150) + bX(96, 148, 'Ống tiêu hoá', 'Gut', BLUE, 164) +
    bX(300, 148, 'Máu', 'Blood', CRIMSON, 90) + bX(300, 246, 'Tế bào', 'Body cells', BLUE, 120) +
    arrow(96, 78, 96, 118, BLUE, 5) + aL(182, 148, 251, 148, BLUE, '', '', 0, 0) + arrow(300, 176, 300, 216, BLUE, 5) +
    T(200, 312, 'hấp thụ dọc ống tiêu hoá', 'absorbed all along the gut', { size: 22, weight: 800, fill: BLUE }), 350);

  /* 9. water going out: the kidney filters the blood, the skin lets sweat out (Bài 31, Hình 31.3, 31.4) */
  var picUrinary = card(
    bX(150, 56, 'Máu', 'Blood', CRIMSON, 80) + bX(150, 148, 'Thận', 'Kidney', BLUE, 92) +
    bX(150, 240, 'Bàng quang', 'Bladder', null, 150) + bX(150, 332, 'Ống đái', 'Urethra', BLUE, 116) +
    aL(150, 84, 150, 120, BLUE, 'lọc máu', 'filters', 140, 104, 'end') +
    aL(150, 176, 150, 212, BLUE, 'ống dẫn', 'ureter', 140, 196, 'end') +
    aL(150, 268, 150, 304, BLUE, 'nước tiểu', 'urine', 140, 288, 'end') +
    bX(322, 148, 'Da', 'Skin', TEAL, 80) + bX(322, 268, 'Mồ hôi', 'Sweat', TEAL, 116) +
    arrow(190, 70, 288, 124, TEAL, 5) + arrow(322, 176, 322, 238, TEAL, 5), 372);

  /* 10. the two loops (Bài 31, Hình 31.5): up to the lungs and back, down to the body and back */
  var picCirc = card(
    bX(200, 48, 'Phổi', 'Lungs', TEAL, 92) + bX(200, 168, 'Tim', 'Heart', CRIMSON, 88) +
    bX(200, 290, 'Tế bào cả cơ thể', 'Cells of the whole body', BLUE, 216) +
    arrow(150, 134, 150, 78, VIOLET, 5) + arrow(250, 78, 250, 134, CRIMSON, 5) +
    arrow(150, 202, 150, 258, CRIMSON, 5) + arrow(250, 258, 250, 202, VIOLET, 5) +
    T(68, 106, 'vòng nhỏ', 'lung loop', { size: 22, weight: 800, fill: VIOLET }) +
    T(68, 232, 'vòng lớn', 'body loop', { size: 22, weight: 800, fill: CRIMSON }) +
    T(200, 352, 'tím: máu đỏ thẫm, nghèo O₂', 'violet: dark red blood, low in O₂', { size: 22, weight: 700, fill: VIOLET }) +
    T(200, 410, 'đỏ: máu đỏ tươi, giàu O₂', 'red: bright red blood, rich in O₂', { size: 22, weight: 700, fill: CRIMSON }), 446);

  /* 11. who carries the O2 inside the blood (the grade 8 detail, flagged as such) */
  var picBlood = card(
    '<rect x="20" y="52" width="360" height="112" rx="22" fill="#fee2e2" stroke="' + CRIMSON + '" stroke-width="2.5"/>' +
    [110, 200, 290].map(function (cx) {
      return '<circle cx="' + cx + '" cy="108" r="26" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' +
        heap(cx, 108, 3, function (x, y) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" fill="' + TEAL + '"/>'; }, 15);
    }).join('') +
    T(200, 38, 'Máu chảy trong mạch', 'Blood flowing in a vessel', { size: 22, weight: 800, fill: MUTED }) +
    lead(110, 136, 110, 190) + T(110, 212, 'hồng cầu', 'red cell', { size: 22, weight: 800, fill: INK }) +
    lead(290, 140, 290, 190) + T(290, 212, 'huyết tương', 'plasma', { size: 22, weight: 800, fill: INK }) +
    T(200, 258, 'O₂ bám vào hồng cầu để đi', 'the O₂ dots ride on red cells', { size: 22, weight: 800, fill: INK }), 290);

  /* 12. the whole lesson in one picture: six one-way lanes, three stops each */
  var LANES = [
    [['Không khí', 'Air'], ['Phổi', 'Lungs'], ['Tế bào', 'Cells'], TEAL],
    [['Tế bào', 'Cells'], ['Phổi', 'Lungs'], ['Không khí', 'Air'], CO2],
    [['Thức ăn', 'Food'], ['Ruột non', 'Intestine'], ['Tế bào', 'Cells'], ORANGE],
    [['Ruột già', 'Colon'], ['Hậu môn', 'Anus'], ['Phân', 'Faeces'], BROWN],
    [['Máu', 'Blood'], ['Thận', 'Kidney'], ['Ống đái', 'Urethra'], BLUE],
    [['Máu', 'Blood'], ['Da', 'Skin'], ['Mồ hôi', 'Sweat'], TEAL]
  ];
  var COLS = [66, 200, 334];
  function lane(L, y) {
    var ws = L.slice(0, 3).map(function (n) { return wOf(n[0], n[1]); }), s = '', i;
    for (i = 0; i < 3; i++) s += bX(COLS[i], y, L[i][0], L[i][1], i === 2 ? L[3] : null, ws[i], 48);
    for (i = 0; i + 1 < 3; i++) {
      var from = COLS[i] + ws[i] / 2 + 4, to = COLS[i + 1] - ws[i + 1] / 2 - 4;
      assertRoom(from, to, L[i][0]);
      s += arrow(from, y, to, y, L[3], 5);
    }
    return s;
  }
  function assertRoom(from, to, name) { if (to - from < 16) throw new Error('no room for the arrow after ' + name); }
  var figMap = card(
    T(200, 26, 'Sáu đường đi trong cơ thể', 'Six one-way roads in the body', { size: 22, weight: 800, fill: INK }) +
    LANES.map(function (L, i) { return lane(L, 78 + i * 74); }).join(''), 492);

  KL.registerLesson({
    id: 'b7-animal-exchange',
    version: 5,
    minutes: 40,
    summary: q('Con ăn và thở mỗi ngày. Thức ăn vào miệng rồi đi đâu? Khí vào phổi có dừng ở phổi không? Bài này vẽ từng mũi tên.',
      'You eat and breathe every day. Where does food go after the mouth? Does air stop in the lungs? This lesson draws every arrow.'),

    terms: [
      { vi: 'trao đổi khí', en: 'gas exchange', note: q('lấy O₂ (hoặc CO₂) từ môi trường vào, đồng thời thải CO₂ (hoặc O₂) ra', 'taking O₂ (or CO₂) in from the surroundings and giving CO₂ (or O₂) out') },
      { vi: 'khuếch tán', en: 'diffusion', note: q('chất tự đi từ nơi nhiều hơn sang nơi ít hơn; trao đổi khí diễn ra theo cơ chế này', 'a substance moves from where there is more to where there is less; gas exchange works this way') },
      { vi: 'cơ quan trao đổi khí', en: 'gas-exchange organ', note: q('tuỳ loài: da, hệ thống ống khí, mang hoặc phổi', 'skin, the tracheal tube system, gills or lungs, depending on the animal') },
      { vi: 'hệ thống ống khí', en: 'tracheal system', note: q('mạng ống đem khí tới gần tế bào ở châu chấu', 'a network of tubes that brings air close to the cells of a grasshopper') },
      { vi: 'phế nang', en: 'alveolus', note: q('túi khí nhỏ ở phổi, nơi O₂ khuếch tán vào máu', 'a tiny air sac in the lung where O₂ diffuses into the blood') },
      { vi: 'đường dẫn khí', en: 'airway', note: q('mũi, hầu, thanh quản, khí quản, phế quản', 'nose, pharynx, larynx, trachea, bronchi') },
      { vi: 'tiêu hoá', en: 'digestion', note: q('biến thức ăn thành chất đơn giản để cơ thể hấp thụ được', 'breaking food into simple substances the body can absorb') },
      { vi: 'hấp thụ', en: 'absorption', note: q('chất đơn giản và nước đi từ ống tiêu hoá vào máu', 'simple substances and water passing from the gut into the blood') },
      { vi: 'chất cặn bã', en: 'leftover residue', note: q('phần thức ăn cơ thể không hấp thụ, thải ra thành phân qua hậu môn', 'what the body did not absorb; it leaves as faeces through the anus') },
      { vi: 'cơ quan bài tiết', en: 'excretory organ', note: q('cơ quan thải chất thừa ra khỏi cơ thể, như thận tạo nước tiểu, da tiết mồ hôi', 'an organ that throws waste out, like the kidney that makes urine or the skin that makes sweat') },
      { vi: 'hệ tuần hoàn', en: 'circulatory system', note: q('hệ vận chuyển các chất trong cơ thể động vật', 'the system that moves substances around an animal\'s body') },
      { vi: 'vòng tuần hoàn nhỏ', en: 'pulmonary circulation', note: q('vòng máu đi từ tim lên phổi rồi về tim', 'the loop of blood from the heart to the lungs and back') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Hai vòng tuần hoàn đưa chất dinh dưỡng đi khắp cơ thể', en: 'Two circulation loops carry nutrients round the body' },
        url: 'https://www.youtube.com/watch?v=IHFnjuHDCvA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Động vật lấy nước, tiêu hoá thức ăn ra sao', en: 'How animals take in water and digest food' },
        url: 'https://www.youtube.com/watch?v=9ypyTsEIbjo' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Tóm tắt: tiêu hoá, trao đổi nước, chế độ ăn hợp lí', en: 'Summary: digestion, water exchange and a sensible diet' },
        url: 'https://www.youtube.com/watch?v=duFP29g18c4' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Khí đi đâu sau khi vào phổi', 'Where air goes after it enters the lungs (English)'),
        url: search('where does oxygen go after the lungs gas exchange cells') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tiêu hoá, hấp thụ và bài tiết ở động vật', 'Digestion, absorption and excretion in animals (English)'),
        url: search('digestion absorption excretion in animals explained for students') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Giờ thể dục, con chạy một vòng sân. Tim đập nhanh, ngực phập phồng, chân thì mỏi. Không khí con hít vào xuống phổi, còn bữa sáng lại xuống bụng.',
          'In PE you run a lap of the yard. Your heart pounds, your chest heaves and your legs ache. The air you breathe goes down into your lungs, while breakfast went down into your belly.'),
        figure: { svg: figHook,
          alt: q('Ô Không khí ở trên trái, ô Bữa sáng ở dưới trái, ô Tế bào cơ ở bên phải. Ở giữa là một vòng tròn nét đứt có dấu hỏi: mũi tên xanh lá từ Không khí và mũi tên cam từ Bữa sáng cùng chỉ vào dấu hỏi, rồi một mũi tên xanh dương đi từ dấu hỏi sang Tế bào cơ.',
            'An Air box at the upper left, a Breakfast box at the lower left and a Muscle cells box on the right. In the middle sits a dashed circle with a question mark: a teal arrow from Air and an orange arrow from Breakfast both point into it, and a blue arrow runs from it to the Muscle cells.') },
        prompt: q('Vì sao lúc chạy con phải thở gấp và tim đập nhanh hơn?', 'Why do you breathe faster and your heart beat harder when you run?'),
        options: [
          { text: q('Không khí ở phổi chỉ làm ngực phập phồng cho vui', 'Air in the lungs only puffs the chest up and down') },
          { text: q('Máu phải chở oxygen từ phổi tới tế bào chân, nên tim đập nhanh hơn', 'Blood has to carry oxygen from the lungs to the leg cells, so the heart speeds up') },
          { text: q('Khí đi thẳng từ phổi xuống chân theo ống khí, không cần máu', 'Air travels straight from the lungs down the leg through air tubes, with no blood') }
        ],
        answer: 1,
        reveal: q('Cả oxygen lẫn chất dinh dưỡng đều phải **gặp nhau ở máu**. Máu chở oxygen từ phổi và chất dinh dưỡng từ ruột non tới tế bào cơ chân; tế bào dùng xong thì trả CO₂ và chất thừa cho máu mang đi bỏ. Chạy nhiều thì cần tiếp phẩm nhanh nên tim đập nhanh và con thở gấp.',
          'Oxygen and nutrients both have to **meet in the blood**. Blood carries oxygen from the lungs and nutrients from the small intestine to the leg cells; the cells then hand CO₂ and leftovers back to the blood to be thrown away. More work means more deliveries, so the heart speeds up and you breathe faster.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Bên trái là một đường đi thật trong cơ thể. Con bấm các ô cơ quan theo đúng thứ tự chất đi qua; mỗi lần bấm đúng, một mũi tên hiện ra **chỉ chiều chất đi**. Bấm sai thì mũi tên đỏ chỉ ngay chỗ sai.',
          'On the left is one real journey inside a body. Tap the organ boxes in the order the substance passes them; each right tap adds an arrow that **points the way the substance goes**. Tap wrong and a red arrow shows the place.'),
        widget: 'b7-animal-exchange/journey',
        tasks: [
          { id: 'oxygen', auto: true, text: q('Xếp đường đi của khí oxygen, từ không khí tới tế bào.', 'Build the road of oxygen, from the air to a cell.') },
          { id: 'carbon-dioxide', auto: true, text: q('Xếp đường đi của CO₂. Chiều mũi tên thế nào so với đường của O₂?', 'Build the road of CO₂. How do its arrows compare with the oxygen road?') },
          { id: 'glucose', auto: true, text: q('Chất dinh dưỡng từ bữa ăn đi tới tế bào qua những cơ quan nào?', 'Which organs does a nutrient pass on its way from a meal to a cell?') },
          { id: 'water', auto: true, text: q('Xếp đường của nước uống cho tới lúc bị thải ra ngoài.', 'Build the road of drinking water all the way to the exit.') },
          { id: 'fish-oxygen', auto: true, text: q('Cá lấy oxygen ở cơ quan nào? Nước ấy có xuống ruột không?', 'At which organ does a fish take in oxygen? Does that water go down into the gut?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở bước 2, con thấy mỗi chất đi một đường riêng nhưng đều qua máu. Bây giờ ta đọc từng mũi tên: nó bắt đầu ở đâu, đi qua cơ quan nào và kết thúc ở đâu.',
            'In step 2 you saw that each substance has its own road but all of them pass through the blood. Now let us read the arrows: where does each one start, which organs does it cross, and where does it end?') },

          { type: 'chain', title: q('Trao đổi khí là hai chiều ngược nhau', 'Gas exchange runs in two opposite directions'), items: [
            { svg: picGasMap,
              alt: q('Ba ô xếp dọc: Môi trường, Cơ quan trao đổi khí, Tế bào cơ thể. Cột trái có hai mũi tên xanh lá chỉ xuống, ghi O₂. Cột phải có hai mũi tên xám chỉ lên, ghi CO₂.',
                'Three boxes stacked: Surroundings, Gas-exchange organ, Body cells. On the left two teal arrows point downwards labelled O₂; on the right two slate arrows point upwards labelled CO₂.'),
              text: q('O₂ đi từ môi trường vào cơ quan trao đổi khí, tới tế bào; CO₂ đi ngược lại, từ tế bào ra ngoài.',
                'Oxygen goes from the surroundings into the gas-exchange organ and on to the cells; CO₂ runs the other way, out of the cells.') },
            { svg: picOrgans,
              alt: q('Bốn hàng, mỗi hàng một hình con vật bên trái và một ô tên cơ quan bên phải: giun đất - da, châu chấu - ống khí, cá - mang, mèo và người - phổi.',
                'Four rows, each with an animal drawing on the left and an organ box on the right: earthworm with skin, grasshopper with tubes, fish with gills, cat and human with lungs.'),
              text: q('Tuỳ loài, cơ quan trao đổi khí là da, hệ thống ống khí, mang hay phổi.',
                'Depending on the species that organ is skin, a system of tubes, gills or lungs.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Cá uống nước để hô hấp.”** Sai. Cá há miệng cho nước **chảy qua mang rồi thoát ra**; O₂ hoà tan trong nước khuếch tán vào mao mạch ở mang. Nước ấy không xuống bụng để uống.',
            '**"A fish drinks water to breathe."** Wrong. A fish opens its mouth so water **flows over the gills and out**; the O₂ dissolved in that water diffuses into the tiny vessels of the gill. The water is not being drunk.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài, nguồn mở đợt 3 nhóm G; words and pictures our own) */
          { type: 'check', question: { id: 'b7-ae-chk-gill-air', type: 'mcq', kind: 'explain',
            prompt: q('Kéo lưới, cá chép bị đưa lên bờ. Không khí có nhiều oxygen hơn nước, vậy mà chỉ ít phút sau cá đã ngạt. Vì sao?', 'Pulled up in a net, a carp is placed on land. Air holds more oxygen than water, yet the fish suffocates within minutes. Why?'),
            figure: { svg: picCarpBank, alt: q('Một con cá chép vừa kéo lưới nằm trên bờ đất cạnh mép ao kèm dấu hỏi phía trên.', 'A freshly netted carp lying on the bank beside a pond with a question mark above it.') },
            options: [
              { text: q('Mang chỉ lấy được oxygen hoà tan trong nước chảy qua mang', 'Gills can only absorb oxygen dissolved in water flowing over them'), correct: true,
                feedback: q('Đúng. Mang cá thích nghi để lấy khí oxygen hoà tan khi dòng nước liên tục chảy qua mang; lên bờ không có nước chảy qua nên cá bị ngạt.', 'Right. Fish gills are built to absorb dissolved oxygen as water flows past them; out on land with no water flow, the fish suffocates.') },
              { text: q('Trên cạn không có nước để cá uống vào lấy oxygen', 'On land there is no water for the fish to drink for oxygen'),
                feedback: q('Cá không uống nước xuống bụng để lấy oxygen. Cá há miệng để dòng nước chảy qua mang rồi thoát ra ngoài, giúp oxygen hoà tan đi vào máu.', 'Fish do not drink water into the stomach for oxygen. Water enters the mouth, flows over the gills, and exits so dissolved oxygen enters the blood.') },
              { text: q('Cá lấy CO₂ hoà tan trong nước để thở, trên cạn thiếu CO₂', 'Fish breathe dissolved CO₂ in water, and land lacks CO₂'),
                feedback: q('Cũng như các động vật khác, cá cần lấy khí oxygen để hô hấp tế bào và thải khí CO₂ ra ngoài, chứ không thở bằng CO₂.', 'Like other animals, fish need oxygen for cellular respiration and release carbon dioxide rather than breathing CO₂.') }
            ],
            explain: q('Mang cá chỉ trao đổi được oxygen hoà tan trong dòng nước chảy qua mang, nên lên cạn cá nhanh bị ngạt dù không khí giàu oxygen hơn nước.', 'Fish gills only take in dissolved oxygen from flowing water, so fish quickly suffocate on land even though air contains more oxygen.') } },

          { type: 'chain', title: q('Ở người, khí đi qua những cơ quan nào?', 'Which organs does air pass through in a human?'), items: [
            { svg: picAirway,
              alt: q('Sáu ô xếp dọc nối nhau bằng mũi tên chỉ xuống: Mũi, Hầu, Thanh quản, Khí quản, Phế quản, Phổi. Bên phải là một mũi tên xanh lá chỉ xuống ghi hít vào; xa hơn bên phải là một mũi tên cam chỉ lên ghi thở ra.',
                'Six boxes in a column joined by downward arrows: Nose, Pharynx, Larynx, Trachea, Bronchi, Lungs. To their right a long teal arrow points down labelled inhale, and further right an orange arrow points up labelled exhale.'),
              text: q('Hít vào: không khí qua mũi, hầu, thanh quản, khí quản, phế quản xuống phổi. Thở ra, khí đi ngược lại.',
                'Breathing in, air passes nose, pharynx, larynx, trachea, bronchi down to the lungs. Breathing out it runs back up.') },
            { svg: picAlveolus,
              alt: q('Ba ô nối ngang: Phế nang, Máu, Tế bào. Giữa Phế nang và Máu có mũi tên O₂ chỉ phải và mũi tên CO₂ chỉ trái. Giữa Máu và Tế bào cũng một cặp mũi tên ngược chiều như vậy.',
                'Three boxes in a row: Alveolus, Blood, Body cell. Between the alveolus and the blood a teal O₂ arrow points right and a slate CO₂ arrow points left; the same opposite pair sits between blood and cell.'),
              text: q('O₂ khuếch tán từ phế nang vào máu rồi tới tế bào. CO₂ đi ngược: tế bào vào máu, lên phổi, thở ra.',
                'O₂ diffuses from the alveolus into the blood and on to the cells. CO₂ runs back: cell to blood, blood to lungs, out on the breath.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Khí vào phổi rồi nằm ở phổi.”** Sai. Phổi chỉ là **nơi giao hàng**: O₂ phải qua phế nang vào máu, máu chở tới tế bào. O₂ mà dừng ở phổi thì tế bào chết đói khí.',
            '**"Air goes into the lungs and stays there."** Wrong. The lungs are only the **delivery point**: O₂ must cross from the alveolus into the blood, and the blood carries it to the cells. If O₂ parked in the lungs the cells would starve.') },
          { type: 'check', question: { id: 'c-o2', type: 'mcq',
            prompt: q('Chọn đường đi đúng của khí oxygen, tính từ lúc con hít vào.', 'Choose the correct road for oxygen, starting with the inhale.'),
            options: [
              { text: q('Không khí → phổi → tế bào → máu', 'Air → lungs → cells → blood'),
                feedback: q('Máu phải nhận O₂ ở phế nang trước khi đem tới tế bào. Tế bào không nhận khí trực tiếp từ phổi.', 'The blood picks O₂ up in the alveolus before the cells get it. Cells do not take air straight from the lungs.') },
              { text: q('Không khí → phổi → máu → tế bào', 'Air → lungs → blood → cells'), correct: true,
                feedback: q('Đúng. O₂ khuếch tán từ phế nang vào máu, máu chở tới tế bào.', 'Right. O₂ diffuses from the alveolus into the blood, and the blood carries it to the cells.') },
              { text: q('Không khí → máu → phổi → tế bào', 'Air → blood → lungs → cells'),
                feedback: q('Không khí chưa vào máu ngay ở mũi. Nó phải xuống tới phế nang của phổi trước đã.', 'Air does not enter the blood at the nose. It has to reach the alveoli of the lungs first.') }
            ],
            explain: q('Chiều của O₂ là: môi trường → cơ quan trao đổi khí → máu → tế bào.', 'The direction of O₂ is: surroundings → gas-exchange organ → blood → cell.') } },

          { type: 'chain', title: q('Từ bữa ăn tới tế bào, rồi chất cặn bã ra ngoài', 'From a meal to a cell, and the leftovers out'), items: [
            { svg: picGut,
              alt: q('Cột trái là ống tiêu hoá: Miệng, Ruột non, Ruột già, Hậu môn, nối bằng mũi tên nâu chỉ xuống; dưới Hậu môn có mũi tên nâu ghi phân. Từ Ruột non một mũi tên cam chỉ phải sang Máu, rồi từ Máu một mũi tên cam chỉ xuống Tế bào.',
                'A left column shows the gut: Mouth, Small intestine, Large intestine, Anus, joined by brown arrows pointing down, with an arrow labelled faeces under the anus. From the small intestine an orange arrow points right into Blood, and from Blood another orange arrow points down into a Body cell.'),
              text: q('Ba giai đoạn: ăn vào miệng, tiêu hoá và hấp thụ ở ruột non vào máu, chất cặn bã xuống hậu môn.',
                'Three stages: food in at the mouth, digested and absorbed in the small intestine into the blood, residue down to the anus.') },
            { svg: picCompare,
              alt: q('Bảng hai cột có vạch ngăn. Cột Tiêu hoá: ô Ruột non với mũi tên cam xuống ô Máu. Cột Trao đổi chất: ô Tế bào với mũi tên xám xuống ô Phổi, thận, da.',
                'A two-column panel split by a line. Digestion: Small intestine with an orange arrow down to Blood. Cell exchange: Body cell with a slate arrow down to Lungs, kidney, skin.'),
              text: q('Tiêu hoá biến thức ăn thành chất nhỏ để vào máu. Trao đổi chất là tế bào dùng chất và thải ra.',
                'Digestion makes food small enough to enter the blood. Exchange is what the cell does with it and what it throws out.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Động vật chỉ ăn nên chỉ lấy vào.”** Sai. Lấy vào là phải thải ra: CO₂ qua phổi, nước tiểu qua thận, mồ hôi qua da, phân qua hậu môn. Không thải thì cơ thể ngập chất thừa.',
            '**"Animals eat, so they only take things in."** Wrong. Taking in means giving out: CO₂ by the lungs, urine by the kidney, sweat by the skin, faeces by the anus. No exit and the body drowns in waste.') },
          { type: 'check', question: { id: 'c-faeces', type: 'mcq',
            prompt: q('Chất nào do **tế bào** tạo ra rồi được máu chở đi thải?', 'Which substance is **made by the cells** and then carried off by the blood?'),
            options: [
              { text: q('CO₂, vì tế bào tạo ra khi trao đổi chất', 'CO₂, because cells make it during exchange'), correct: true,
                feedback: q('Đúng. CO₂ là sản phẩm thải của tế bào, máu chở tới phổi rồi ra ngoài khi thở ra.', 'Right. CO₂ is cell waste; the blood takes it to the lungs and it leaves on the exhale.') },
              { text: q('Phân, vì phân sinh ra trong tế bào', 'Faeces, because faeces is made inside cells'),
                feedback: q('Phân là chất cặn bã **chưa từng vào tế bào**: nó nằm trong ống tiêu hoá rồi đi ra qua hậu môn.', 'Faeces is leftover residue that **never entered a cell**: it stays inside the gut tube and leaves through the anus.') },
              { text: q('Nước uống, vì tế bào thải ra nước uống qua ống đái', 'Drinking water, because cells throw out drinking water through the urethra'),
                feedback: q('Nước uống đi vào cơ thể qua miệng. Nước thải đi ra dưới dạng nước tiểu và mồ hôi.', 'Drinking water comes in through the mouth. Waste water leaves as urine and sweat.') }
            ],
            explain: q('Đừng lẫn hai chuyện: tiêu hoá đẩy chất cặn bã ra khỏi ống tiêu hoá; bài tiết đẩy chất thải do tế bào tạo ra ra khỏi cơ thể.', 'Do not mix the two: digestion pushes residue out of the gut, excretion pushes cell waste out of the body.') } },

          { type: 'chain', title: q('Nước vào và nước ra', 'Water coming in and going out'), items: [
            { svg: picWaterIn,
              alt: q('Ô Nước uống có mũi tên xanh chỉ xuống ô Ống tiêu hoá, rồi mũi tên chỉ phải sang ô Máu, rồi mũi tên chỉ xuống ô Tế bào. Dưới hình ghi: hấp thụ dọc ống tiêu hoá.',
                'A Drinking water box with a blue arrow down to a Gut box, then an arrow right into Blood and an arrow down into Body cells. Under the boxes it says: absorbed all along the gut.'),
              text: q('Nước vào qua thức ăn, nước uống, được hấp thụ dọc ống tiêu hoá (nhiều nhất ở ruột già), theo máu tới tế bào.',
                'Water comes in with food and drink; it is absorbed all along the gut, most of all in the large intestine, then the blood takes it to the cells.') },
            { svg: picUrinary,
              alt: q('Cột trái: Máu mũi tên xanh xuống Thận ghi lọc máu, xuống Bàng quang ghi ống dẫn, xuống Ống đái ghi nước tiểu. Bên phải: mũi tên từ Máu chéo xuống Da, rồi mũi tên xuống Mồ hôi.',
                'Left column: Blood with a blue arrow down to Kidney labelled filters, down to Bladder labelled ureter, down to Urethra labelled urine. On the right an arrow runs from Blood diagonally down to Skin and then down to Sweat.'),
              text: q('Thận lọc máu thành nước tiểu, xuống bàng quang qua ống dẫn, rồi ra qua ống đái. Da thải mồ hôi.',
                'The kidney filters blood into urine, which runs down the ureter to the bladder and out through the urethra. The skin sheds sweat.') }
          ] },
          { type: 'callout', kind: 'real', text: q('Voi uống **160 đến 300 lít** nước mỗi ngày. Chuột nhảy ở Bắc Mỹ **không uống chút nào**: nó lấy nước từ hạt. Mỗi loài một nhu cầu, và nước lúc nào cũng có đường ra.',
            'An elephant drinks **160 to 300 litres** of water a day. A kangaroo rat in North America drinks **none at all**: it takes water from seeds. Every species is different, and water always has a way out.') },

          { type: 'chain', title: q('Máu chở, và chở theo hai vòng', 'Blood carries, and it carries in two loops'), items: [
            { svg: picCirc,
              alt: q('Ba ô xếp dọc: Phổi ở trên, Tim ở giữa, Tế bào cả cơ thể ở dưới. Giữa Tim và Phổi có hai mũi tên ngược chiều: mũi tên tím từ Tim lên Phổi, mũi tên đỏ từ Phổi xuống Tim. Giữa Tim và Tế bào cũng hai mũi tên ngược chiều: đỏ xuống, tím lên. Chú thích dưới hình: tím là máu đỏ thẫm, nghèo O₂; đỏ là máu đỏ tươi, giàu O₂.',
                'Three boxes stacked: Lungs on top, Heart in the middle, Cells of the whole body at the bottom. Between heart and lungs two arrows run opposite ways: a violet one up from heart to lungs, a red one back down. Between heart and cells the same pair: red down, violet up. The key below: violet is dark red blood, low in O₂; red is bright red blood, rich in O₂.'),
              text: q('Vòng nhỏ đưa máu lên phổi nhận O₂ rồi về tim. Vòng lớn đưa máu giàu O₂ đi nuôi cả cơ thể.',
                'The lung loop sends blood up to the lungs to pick up O₂ and back to the heart. The body loop carries O₂-rich blood to the whole body.') },
            { svg: picBlood,
              alt: q('Một mạch máu nằm ngang, bên trong có ba ô tròn đỏ là hồng cầu, mỗi ô mang ba chấm xanh lá là O₂. Phần nước quanh ô nối dây ghi huyết tương.',
                'A blood vessel drawn across the frame with three round red cells inside, each carrying three green dots of O₂. A leader line marks the liquid around them as plasma.'),
              text: q('Trong máu, O₂ chủ yếu do **hồng cầu** chở; huyết tương là phần nước xung quanh. Chi tiết này lớp 8 học.',
                'In the blood, O₂ rides mainly on **red cells**; plasma is the liquid around them. Grade 8 studies this detail.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Sơ đồ ở bài này là **sơ đồ khái quát**: tim vẽ một ô, không tách bốn ngăn; ống tiêu hoá vẽ ba chặng; máu coi như một dòng. Chi tiết hơn, con học ở lớp 8.',
            'The diagrams here are **sketches**: the heart is one box, not four chambers; the gut shows three stages; blood is treated as one stream. Grade 8 opens all of that out.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sáu hàng ngang, mỗi hàng ba ô nối bằng hai mũi tên chỉ sang phải. Hàng 1 xanh lá: Không khí, Phổi, Tế bào. Hàng 2 xám: Tế bào, Phổi, Không khí. Hàng 3 cam: Thức ăn, Ruột non, Tế bào. Hàng 4 nâu: Ruột già, Hậu môn, Phân. Hàng 5 xanh dương: Máu, Thận, Ống đái. Hàng 6 xanh lá: Máu, Da, Mồ hôi.',
            'Six rows, each with three boxes joined by two arrows pointing right. Row 1 teal: Air, Lungs, Cells. Row 2 slate: Cells, Lungs, Air. Row 3 orange: Food, Intestine, Cells. Row 4 brown: Colon, Anus, Faeces. Row 5 blue: Blood, Kidney, Urethra. Row 6 teal: Blood, Skin, Sweat.'),
          caption: q('Sáu đường của cả bài, mỗi mũi tên chỉ một chiều: O₂ vào, CO₂ ra, chất dinh dưỡng vào, phân ra, nước tiểu ra, mồ hôi ra.',
            'The six roads of the lesson, every arrow one way: O₂ in, CO₂ out, nutrients in, faeces out, urine out, sweat out.') },
        keyPoints: [
          { svg: picGasMap, alt: q('Mũi tên O₂ chỉ xuống qua ba ô; mũi tên CO₂ chỉ lên.', 'O₂ arrows point down through three boxes; CO₂ arrows point back up.'),
            text: q('O₂ đi vào tới tế bào; CO₂ đi từ tế bào ra ngoài.', 'O₂ travels in to the cells; CO₂ travels out.') },
          { svg: picOrgans, alt: q('Bốn hàng con vật với ô cơ quan trao đổi khí.', 'Four animals, each with its gas-exchange organ box.'),
            text: q('Da, ống khí, mang, phổi: mỗi loài một cơ quan.', 'Skin, tubes, gills, lungs: each animal has its own organ.') },
          { svg: picAirway, alt: q('Sáu ô đường dẫn khí nối bằng mũi tên xuống, bên cạnh có mũi tên thở ra chỉ lên.', 'Six airway boxes joined by downward arrows, with a breath-out arrow pointing up beside them.'),
            text: q('Mũi, hầu, thanh quản, khí quản, phế quản, phổi.', 'Nose, pharynx, larynx, trachea, bronchi, lungs.') },
          { svg: picGut, alt: q('Ống tiêu hoá mũi tên nâu xuống tới hậu môn; nhánh cam từ ruột non sang máu rồi tế bào.', 'The gut with brown arrows down to the anus; an orange branch from the small intestine to blood and cell.'),
            text: q('Ăn, hấp thụ vào máu, rồi thải phân.', 'Eat, absorb into the blood, then pass faeces.') },
          { svg: picUrinary, alt: q('Máu xuống thận, bàng quang, ống đái; nhánh bên phải sang da thành mồ hôi.', 'Blood down to kidney, bladder and urethra; a branch on the right to the skin as sweat.'),
            text: q('Thận lọc máu thành nước tiểu; da thải mồ hôi.', 'The kidney filters blood into urine; skin sheds sweat.') },
          { svg: picCirc, alt: q('Tim ở giữa với hai vòng mũi tên ngược chiều nhau.', 'The heart in the middle with two loops of arrows running opposite.'),
            text: q('Máu chở theo vòng nhỏ và vòng lớn.', 'Blood moves in the lung loop and the body loop.') }
        ],
        links: [
          { lesson: 'b7-respiration', note: q('Bài Hô hấp tế bào nói ở mức tế bào: tế bào dùng O₂ phân giải chất hữu cơ để lấy năng lượng, rồi thải CO₂ và nước. Bài này cho thấy **ai giao hàng**: phổi nhận O₂, ruột non đưa chất dinh dưỡng vào máu, thận và da đem chất thải đi, hệ tuần hoàn nối hết lại.',
            'The Cell Respiration lesson works at cell level: a cell uses O₂ to break down food for energy, then gives off CO₂ and water. This lesson shows **who delivers**: lungs take in O₂, the small intestine hands nutrients to the blood, kidney and skin carry waste away, and the circulatory system links it all.') },
          { lesson: 'b7-plant-transport', note: q('Cây không có tim: nước lên theo mạch gỗ, khí ra vào qua khí khổng. Động vật có hệ tuần hoàn: các chất được máu chở đi khắp cơ thể.',
            'A plant has no heart: water climbs the xylem and gases use the stomata. An animal has a circulatory system: the blood carries substances all around the body.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-o2-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các chặng theo đúng thứ tự mà khí oxygen đi qua, từ lúc hít vào.', 'Put the stages in the order oxygen actually passes them, from the inhale.'),
            items: [
              { text: q('Mũi, hầu, thanh quản, khí quản, phế quản', 'Nose, pharynx, larynx, trachea, bronchi') },
              { text: q('Phế nang ở phổi', 'Alveoli in the lungs') },
              { text: q('Máu', 'Blood') },
              { text: q('Tế bào cơ thể', 'A body cell') }
            ],
            wrongFeedback: q('Không khí đi theo đường dẫn khí xuống phổi trước, rồi mới qua phế nang vào máu. Máu là chặng cuối trước khi tới tế bào.',
              'Air follows the airway down into the lungs first, then crosses from the alveolus into the blood. Blood is the last stop before the cell.'),
            explain: q('Chiều của O₂: đường dẫn khí → phế nang → máu → tế bào.', 'The way of O₂: airway → alveolus → blood → cell.') },

          { id: 'p-flow', type: 'classify', kind: 'explain',
            prompt: q('Mỗi thứ sau đây đi vào cơ thể hay đi ra khỏi cơ thể?', 'Does each of these go into the body or out of it?'),
            buckets: [
              { id: 'in', label: q('Đi vào', 'Goes in') },
              { id: 'out', label: q('Đi ra', 'Goes out') }
            ],
            items: [
              { text: q('O₂ qua phổi khi hít vào', 'O₂ entering the lungs on the inhale'), bucket: 'in', feedback: q('Hít vào đưa O₂ từ môi trường vào cơ thể.', 'Breathing in brings O₂ from the surroundings into the body.') },
              { text: q('CO₂ qua phổi khi thở ra', 'CO₂ leaving the lungs on the exhale'), bucket: 'out', feedback: q('CO₂ do tế bào thải ra, máu chở về phổi rồi ra ngoài khi thở ra.', 'Cells make the CO₂, blood carries it back to the lungs and it leaves on the exhale.') },
              { text: q('Chất dinh dưỡng từ ruột non vào máu', 'Nutrients from the small intestine into the blood'), bucket: 'in', feedback: q('Đó là hấp thụ: chất đi từ ống tiêu hoá vào máu.', 'That is absorption: the substance moves from the gut into the blood.') },
              { text: q('Phân qua hậu môn', 'Faeces through the anus'), bucket: 'out', feedback: q('Phân là chất cặn bã chưa từng được hấp thụ, thải ra qua hậu môn.', 'Faeces is residue that was never absorbed; it leaves through the anus.') },
              { text: q('Nước tiểu qua ống đái', 'Urine through the urethra'), bucket: 'out', feedback: q('Thận lọc máu tạo nước tiểu, rồi thải ra ngoài qua ống đái.', 'The kidney filters it out of the blood and it leaves through the urethra.') },
              { text: q('Nước uống qua miệng', 'Drinking water through the mouth'), bucket: 'in', feedback: q('Nước vào cơ thể chủ yếu qua thức ăn và nước uống.', 'Water comes in mainly with food and drink.') }
            ],
            explain: q('Ba đường vào: khí, chất dinh dưỡng, nước. Bốn đường ra: CO₂, phân, nước tiểu, mồ hôi.', 'Three ways in: air, nutrients, water. Four ways out: CO₂, faeces, urine, sweat.') },

          { id: 'p-fish', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Nam viết: “Cá sống dưới nước nên há miệng uống nước để lấy oxygen cho cơ thể.” Nam sai ở đâu?',
              'Nam wrote: "A fish lives in water, so it opens its mouth to drink water and get oxygen for its body." Where is Nam wrong?'),
            options: [
              { text: q('Sai ở chữ uống: nước chảy qua mang, O₂ hoà tan khuếch tán vào máu ở mang', 'Wrong about drinking: water flows past the gills and its dissolved O₂ diffuses into the blood there'), correct: true,
                feedback: q('Đúng. Cá trao đổi khí qua mang: nước vào miệng, chảy qua mang rồi thoát ra, O₂ sang máu.', 'Right. A fish exchanges gas at the gills: water enters the mouth, flows over the gills and leaves, and its O₂ passes into the blood.') },
              { text: q('Sai ở chữ oxygen: cá lấy CO₂ hoà tan trong nước để thở, rồi thải O₂ ra ngoài', 'Wrong about the gas: a fish takes CO₂ dissolved in the water to breathe and gives O₂ out'),
                feedback: q('Câu này cũng sai nhưng theo chiều ngược: động vật lấy O₂ vào và thải CO₂ ra, cá cũng vậy.', 'This is wrong too, but backwards: an animal takes O₂ in and gives CO₂ out, and so does a fish.') },
              { text: q('Không sai: cá uống nước rồi phổi lấy khí từ nước', 'Not wrong: a fish drinks and then its lungs take gas from the water'),
                feedback: q('Cá hô hấp bằng mang chứ không có phổi, và uống nước không phải đường lấy oxygen.', 'A fish breathes with gills, not lungs, and drinking is not its oxygen route.') }
            ],
            explain: q('Cơ quan trao đổi khí của cá là mang; miệng chỉ là cửa cho nước chảy vào.', 'The gas-exchange organ of a fish is the gill; the mouth is just the inlet for the water flow.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài, nguồn mở đợt 3 nhóm G; words and pictures our own) */
          { id: 'b7-ae-whatif-skip-lung-loop', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu máu từ tim đi thẳng tới các cơ quan mà không lên phổi (bỏ vòng nhỏ), tế bào cơ sẽ ra sao?', 'If blood went straight from the heart to body organs without visiting the lungs (skipping the lung loop), what would happen to muscle cells?'),
            figure: { svg: picSkipLungs, alt: q('Sơ đồ mạch máu bỏ qua hộp phổi ở trên, vẽ mũi tên từ tim đi thẳng xuống hộp tế bào cơ có dấu hỏi.', 'Circulation diagram skipping the lungs box at the top, with an arrow straight from the heart to muscle cells marked ?.') },
            options: [
              { text: q('Thiếu O₂, vì máu không được nhận O₂ ở phổi', 'Short of O₂, because blood never picks up O₂ in the lungs'), correct: true,
                feedback: q('Đúng. Vòng tuần hoàn nhỏ đưa máu lên phổi để nhận O₂ và thải CO₂; nếu bỏ vòng nhỏ, máu đi tới cơ quan sẽ không có thêm O₂ để cấp cho tế bào cơ.', 'Right. The lung loop sends blood to the lungs to pick up O₂ and release CO₂; without it, blood reaches organs lacking fresh O₂ for muscle cells.') },
              { text: q('Vẫn đủ O₂, vì máu tự có sẵn O₂', 'Still enough O₂, because blood makes its own O₂'),
                feedback: q('Máu chỉ là phương tiện vận chuyển, không tự tạo ra O₂. Máu phải đi qua phổi theo vòng nhỏ mới lấy thêm được O₂ từ không khí.', 'Blood only transports oxygen and cannot produce it. Blood must pass through the lungs in the lung loop to load fresh O₂ from air.') },
              { text: q('Đủ O₂ hơn, vì máu tới tế bào nhanh hơn', 'Even more O₂, because blood reaches cells faster'),
                feedback: q('Đi đường ngắn hơn mà không ghé phổi thì máu vẫn nghèo O₂ và nhiều CO₂, nên tế bào cơ không nhận được đủ O₂.', 'Taking a shorter path without visiting the lungs leaves blood poor in O₂ and high in CO₂, so muscle cells run short of O₂.') }
            ],
            explain: q('Vòng nhỏ giúp máu lên phổi nhận O₂ và thải CO₂; nếu bỏ vòng nhỏ, máu không được nạp O₂ nên tế bào cơ sẽ thiếu O₂.', 'The lung loop loads O₂ and unloads CO₂ in the lungs; skipping it leaves blood without fresh O₂, starving muscle cells of oxygen.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3 "Metabolic Reactions", CC BY-NC 4.0, https://www.openscied.org/; words and pictures our own) */
          { id: 'b7-ae-err-earthworm-lungs', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Khoa nói: “Giun đất sống trên cạn nên chắc chắn phải có hai lá phổi nhỏ giống người để hít thở.” Khoa sai ở đâu?', 'Khoa says: "Earthworms live on land, so they must have two tiny lungs like humans to breathe." Where is Khoa wrong?'),
            figure: { svg: picWormSoil, alt: q('Minh hoạ con giun đất nằm trong lớp đất tơi xốp ẩm kèm dấu hỏi phía trên.', 'Illustration of an earthworm in loose moist soil with a question mark above it.') },
            options: [
              { text: q('Giun đất không có phổi mà trao đổi khí trực tiếp qua lớp da ẩm', 'Earthworms have no lungs and exchange gases directly through moist skin'), correct: true,
                feedback: q('Đúng. Giun đất trao đổi khí O₂ và CO₂ trực tiếp qua lớp da mỏng luôn giữ ẩm, không có phổi như thú, chim hay bò sát.', 'Right. Earthworms exchange oxygen and carbon dioxide directly across their thin moist skin rather than using lungs.') },
              { text: q('Giun đất thở bằng mang giống cá vì đất vườn luôn có nước mưa', 'Earthworms breathe with gills like fish because garden soil holds rainwater'),
                feedback: q('Giun đất không có mang. Chúng lấy khí oxygen hoà tan trong lớp dịch mỏng trên bề mặt da ẩm của cơ thể.', 'Earthworms do not have gills. They absorb oxygen through the thin film of moisture covering their skin.') },
              { text: q('Giun đất sống dưới đất nên không cần lấy khí oxygen để hô hấp', 'Earthworms live underground so they need no oxygen to respire'),
                feedback: q('Mọi động vật đều cần oxygen cho hô hấp tế bào; giun đất lấy oxygen có trong các khe hở của đất ẩm qua da.', 'All animals need oxygen for cellular respiration; earthworms take oxygen from tiny air spaces in moist soil through their skin.') }
            ],
            explain: q('Không phải động vật trên cạn nào cũng thở bằng phổi: giun đất trao đổi khí qua da ẩm, còn côn trùng trao đổi khí qua hệ thống ống khí.', 'Not all land animals use lungs: earthworms exchange gases through moist skin, and insects use air tubes.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu ruột non ngừng hấp thụ chất dinh dưỡng vào máu thì điều gì xảy ra trước tiên?',
              'If the small intestine stopped absorbing nutrients into the blood, what would happen first?'),
            options: [
              { text: q('Tế bào thiếu nguyên liệu dù con vẫn ăn đủ', 'The cells run short of material even though the animal still eats'), correct: true,
                feedback: q('Đúng. Ăn và tiêu hoá vẫn xong, nhưng chất không qua được máu thì không tới tế bào.', 'Right. Eating and digestion still work, but if nothing crosses into the blood it never reaches the cells.') },
              { text: q('Phổi ngừng thải CO₂ vì CO₂ đi theo thức ăn', 'The lungs stop giving out CO₂ because CO₂ travels with the food'),
                feedback: q('CO₂ do tế bào tạo ra và đi theo máu tới phổi, không đi theo thức ăn.', 'Cells make the CO₂ and the blood takes it to the lungs; it does not travel with food.') },
              { text: q('Thận tăng lọc máu để bù chất dinh dưỡng', 'The kidney filters more blood to make up the nutrients'),
                feedback: q('Thận lọc để thải chất thừa, không tạo ra chất dinh dưỡng. Không hấp thụ thì cơ thể cứ thiếu.', 'The kidney filters to remove waste; it cannot build nutrients. Without absorption the body stays short.') }
            ],
            explain: q('Tiêu hoá tạo chất đơn giản; hấp thụ mới là cầu nối đưa chất vào máu để tới tế bào.', 'Digestion makes simple substances; absorption is the bridge that hands them to the blood and the cells.') },

          { id: 'p-multi', type: 'multi', kind: 'explain',
            prompt: q('Những phát biểu nào sau đây **đúng** về đường đi của các chất trong cơ thể động vật?', 'Which statements are **true** about the way substances travel in an animal body?'),
            options: [
              { text: q('Nước rời cơ thể chủ yếu qua nước tiểu và mồ hôi', 'Water leaves the body mainly as urine and sweat'), correct: true,
                feedback: q('Đúng. Đó là hai đường thải nước chính; vì nước luôn bị thải ra nên ngày nào cũng phải uống bù.', 'Right. Those are the two main ways out for water; since water always leaves, it must be topped up every day.') },
              { text: q('Máu chở O₂ tới tế bào và chở CO₂ từ tế bào về phổi', 'Blood carries O₂ to the cells and brings CO₂ back to the lungs'), correct: true,
                feedback: q('Đúng. Hai chiều ngược nhau ấy chạy trong cùng một dòng máu.', 'Right. Those two opposite directions run in the same stream of blood.') },
              { text: q('Nước tiểu tạo thành nhờ lọc máu ở thận', 'Urine is made by filtering the blood in the kidney'), correct: true,
                feedback: q('Đúng. Nước tiểu xuống bàng quang qua ống dẫn nước tiểu rồi ra ngoài qua ống đái.', 'Right. Urine runs down the ureter to the bladder and out through the urethra.') },
              { text: q('O₂ dừng lại trong phế nang, không vào máu', 'O₂ stays inside the alveolus and never enters the blood'),
                feedback: q('Sai. O₂ khuếch tán từ phế nang vào máu; dừng ở phế nang thì không tới được tế bào.', 'Wrong. O₂ diffuses from the alveolus into the blood; if it stayed there it could never reach a cell.') },
              { text: q('Phân là chất do tế bào thải ra, đi ra qua hậu môn', 'Faeces is waste the cells made, leaving through the anus'),
                feedback: q('Sai. Chất tế bào thải là CO₂ cùng phần tan trong nước tiểu và mồ hôi. Phân là cặn bã chưa hấp thụ trong ống tiêu hoá.', 'Wrong. Cell waste is CO₂ plus what dissolves in urine and sweat. Faeces is residue that was never absorbed.') }
            ],
            explain: q('Máu vừa là đường giao hàng vừa là đường chở rác; thận lọc máu, nước ra theo nước tiểu và mồ hôi.', 'Blood is both the delivery road and the rubbish road; the kidney filters blood, and water leaves as urine and sweat.') },

          { id: 'p-water', type: 'numeric', kind: 'compute',
            prompt: q('Viện Dinh dưỡng Quốc gia khuyên trẻ vị thành niên cần **40 mL nước cho mỗi 1 kg** thể trọng mỗi ngày. Bạn nặng 40 kg cần bao nhiêu mL nước mỗi ngày?',
              'The National Institute of Nutrition advises **40 mL of water per 1 kg** of body weight a day for a teenager. How many mL does a 40 kg teenager need a day?'),
            unit: q('mL', 'mL'),
            answer: 1600,
            wrongFeedback: q('Lấy 40 mL nhân với số ki-lô-gam: 40 × 40. Đổi ra lít thì được 1,6 L.', 'Multiply 40 mL by the kilograms: 40 × 40. In litres that is 1.6 L.'),
            commonErrors: [
              { value: 80, feedback: q('Con cộng 40 + 40. Đây là 40 mL **cho mỗi** kg nên phải nhân.', 'You added 40 + 40. It is 40 mL **for each** kg, so multiply.') },
              { value: 400, feedback: q('400 mL thì thiếu một chữ số 0: 40 × 40 = 1 600, không phải 40 × 10.', '400 is a missing zero: 40 × 40 = 1 600, not 40 × 10.') },
              { value: 16, feedback: q('Con chia rồi. Hãy nhân 40 mL với 40 kg.', 'You divided instead. Multiply 40 mL by the 40 kg.') }
            ],
            explain: q('40 × 40 = 1 600 mL, tức 1,6 L nước mỗi ngày, chưa kể nước có trong thức ăn.', '40 × 40 = 1 600 mL, that is 1.6 L of water a day, before the water inside food.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Biết chất đi đâu và ra bằng đường nào, con sẽ hiểu vì sao phải uống nước, ăn sạch và không đốt than trong phòng kín.',
          'Knowing where substances go and which way out explains why we drink water, eat clean food and never burn coal in a closed room.'),
        figure: { svg: picWaterIn,
          alt: q('Nước uống xuống ống tiêu hoá, sang máu, tới tế bào.', 'Drinking water down to the gut, across to the blood and on to the cells.') },
        questions: [
          { id: 'a-coal', type: 'mcq', kind: 'real-world',
            prompt: q('Mùa lạnh, một gia đình đốt chậu than củi trong phòng ngủ đóng kín cửa. Vì sao nguy hiểm?',
              'In cold weather a family leaves a bowl of burning coal in a closed bedroom. Why is that dangerous?'),
            options: [
              { text: q('Khí than chứa nhiều CO₂ và CO, làm giảm O₂ mà máu chở tới tế bào', 'Coal smoke is rich in CO₂ and CO, so less O₂ reaches the cells by blood'), correct: true,
                feedback: q('Đúng. Phòng kín thì O₂ cạn dần, khí độc tăng; tế bào cần O₂ liên tục nên con người có thể ngạt.', 'Right. In a closed room O₂ runs down and the poisonous gas builds up; cells need O₂ non-stop, so people can suffocate.') },
              { text: q('Chỉ nguy hiểm vì phòng tối, không nhìn thấy gì', 'It is dangerous only because the room is dark'),
                feedback: q('Cái đáng sợ là khí đốt than, không phải bóng tối. Mở cửa cho sáng thì bếp than vẫn phải tắt.', 'The danger is the smoke, not the dark. An open, bright room is still unsafe with a coal brazier in it.') },
              { text: q('Không nguy hiểm, vì người chỉ cần O₂ lúc hoạt động, còn lúc ngủ thì không cần', 'It is safe, since people only need O₂ while active and never while asleep'),
                feedback: q('Tế bào cần O₂ cả lúc ngủ. Trao đổi khí không bao giờ nghỉ.', 'Cells need O₂ even in sleep. Gas exchange never takes a break.') }
            ],
            explain: q('Giữ phòng thông thoáng, không đốt than, củi trong phòng kín để đường lấy O₂ không bị nghẽn.', 'Keep rooms ventilated and never burn coal or wood indoors so the oxygen road stays open.') },

          { id: 'a-sweat', type: 'mcq', kind: 'real-world',
            prompt: q('Sau buổi đá bóng, áo con ướt đẫm mồ hôi và con khát nước. Việc nào hợp lý nhất?',
              'After football your shirt is soaked with sweat and you are thirsty. What is the best thing to do?'),
            options: [
              { text: q('Uống nước từng ngụm, vì nước mất theo mồ hôi phải được bù vào máu', 'Drink water in sips, because the water lost in sweat has to go back into the blood'), correct: true,
                feedback: q('Đúng. Nước vào miệng, được hấp thụ vào mạch máu rồi mới tới tế bào. Mồ hôi ra bao nhiêu thì bù bấy nhiêu.', 'Right. Water enters at the mouth, is absorbed into the vessels and only then reaches the cells. Sweat out means water back in.') },
              { text: q('Nhịn uống tới bữa sau, vì uống nhiều một lúc sẽ làm thận phải lọc mệt', 'Drink nothing until the next meal, because drinking a lot at once will tire the kidney'),
                feedback: q('Thận cần nước để lọc máu. Nhịn uống thì nước tiểu đặc hơn và cơ thể thiếu nước.', 'The kidney needs water to filter blood. Without a drink the urine gets thicker and the body runs short.') },
              { text: q('Lau hết mồ hôi bằng khăn khô là cơ thể không còn mất nước', 'Wipe all the sweat off with a dry towel and the body stops losing water'),
                feedback: q('Lau mồ hôi chỉ làm mát bên ngoài. Nước đã ra khỏi cơ thể rồi, phải uống vào mới bù được.', 'Wiping sweat only cools the skin. That water is gone; only drinking puts it back.') }
            ],
            explain: q('Nước luôn có đường ra (nước tiểu, mồ hôi) nên phải có đường vào mỗi ngày.', 'Water always has a way out (urine, sweat), so it needs a way in every day.') },

          { id: 'a-hygiene', type: 'mcq', kind: 'real-world',
            prompt: q('Ở bếp ăn của trường, cô dặn: “Ăn chín, uống sôi, rửa tay trước khi ăn.” Thói quen này chủ yếu giúp tránh điều gì?',
              'In the school kitchen the cook says: "Eat cooked food, drink boiled water, wash your hands before eating." What do these habits mainly protect you from?'),
            options: [
              { text: q('Vi khuẩn, giun sán theo thức ăn và nước vào ống tiêu hoá', 'Bacteria and worms getting into the gut with food and water'), correct: true,
                feedback: q('Đúng. Nấu chín, đun sôi diệt vi khuẩn và trứng giun sán; rửa tay bỏ mầm bệnh trước khi chúng theo thức ăn vào miệng.', 'Right. Cooking and boiling kill bacteria and worm eggs; washing hands removes germs before they ride the food into the mouth.') },
              { text: q('Giúp ruột non hấp thụ gấp đôi chất dinh dưỡng từ thức ăn chín', 'They make the small intestine absorb twice the nutrients from cooked food'),
                feedback: q('Nấu chín không làm ruột hấp thụ gấp đôi. Lợi ích chính là diệt mầm bệnh có trong thức ăn, nước uống.', 'Cooking does not double what the gut absorbs. The main gain is killing the germs in food and water.') },
              { text: q('Chỉ để tay sạch đẹp, vì mầm bệnh không đi qua miệng vào ruột được', 'Only to keep hands looking clean, since germs cannot pass the mouth into the gut'),
                feedback: q('Miệng chính là cửa vào của ống tiêu hoá: vi khuẩn, trứng giun trên tay hay trong nước lã theo thức ăn vào ruột.', 'The mouth is the very door of the gut: bacteria and worm eggs on hands or in unboiled water ride the food into the intestine.') }
            ],
            explain: q('Vi khuẩn trong thức ăn ôi thiu, giun sán kí sinh trong ruột gây hại cho ống tiêu hoá và lấy bớt chất dinh dưỡng; giữ vệ sinh là chặn chúng ngay từ cửa vào.',
              'Bacteria in spoiled food and worms living in the gut harm the digestive tract and steal some nutrients; hygiene stops them right at the door.') },

          { id: 'a-plasma', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Hà viết: “Oxygen trong máu hoà tan hết trong huyết tương nên huyết tương chở đi.” Hà sai ở đâu?',
              'Ha wrote: "Oxygen dissolves completely in the plasma, so the plasma carries it around." Where is Ha wrong?'),
            options: [
              { text: q('Sai: oxygen chủ yếu bám vào **hồng cầu** để được chở đi', 'Wrong: oxygen rides mainly on the **red cells**'), correct: true,
                feedback: q('Đúng. Hồng cầu là đội chở O₂; huyết tương chở nhiều thứ khác như chất dinh dưỡng. Chi tiết này lớp 8 học kĩ.', 'Right. Red cells are the O₂ couriers; plasma carries other things, such as nutrients. Grade 8 studies this in detail.') },
              { text: q('Đúng: huyết tương là chất lỏng nên chở mọi thứ trong máu', 'Right: plasma is a liquid, so it carries everything in the blood'),
                feedback: q('Huyết tương chở nhiều chất thật, nhưng O₂ thì chủ yếu do hồng cầu đảm nhiệm.', 'Plasma does carry a lot of things, but O₂ is mostly the job of the red cells.') },
              { text: q('Sai: O₂ không đi trong máu mà đi trong khí quản tới tận tế bào', 'Wrong: O₂ does not travel in blood but inside the trachea all the way to the cells'),
                feedback: q('Khí quản chỉ dẫn khí tới phổi. Từ phế nang trở đi, O₂ phải đi trong máu.', 'The trachea only leads air to the lungs. From the alveolus onward, O₂ has to travel in the blood.') }
            ],
            explain: q('Máu là đội vận chuyển; trong máu, hồng cầu lo O₂. Lớp 7 chỉ cần nói “máu chở”.', 'Blood is the delivery team, and inside it the red cells handle O₂. Grade 7 only needs the words "the blood carries".') },

          { id: 'a-connect', type: 'mcq', kind: 'connect',
            figure: {
              svg: '<svg viewBox="0 0 400 356" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="356" rx="16" fill="#f8fafc"/>' +
                '<rect x="14" y="14" width="372" height="68" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
                KL.svg.t(200, 45, 'Phổi lấy O₂, ruột lấy thức ăn', 'Lungs take O₂, the gut takes food', { size: 22, weight: 700, fill: '#0369a1' }) +
                KL.svg.arrow(200, 86, 200, 108, '#dc2626', 4) +
                '<rect x="14" y="112" width="372" height="68" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>' +
                KL.svg.t(200, 143, 'Máu chở chất đến tế bào', 'Blood carries them to cells', { size: 22, weight: 700, fill: '#dc2626' }) +
                KL.svg.arrow(200, 184, 200, 206, '#c2410c', 4) +
                '<rect x="14" y="210" width="372" height="68" rx="14" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>' +
                KL.svg.t(200, 241, 'Tế bào hô hấp, thải CO₂', 'Cells respire and give off CO₂', { size: 22, weight: 700, fill: '#c2410c' }) +
                KL.svg.t(200, 316, 'Lấy chất vào, thải chất thừa ra', 'Supplies in, waste out', { size: 22, weight: 700, fill: '#1e293b' }) +
                '</svg>',
              alt: q('Sơ đồ nối bài Hô hấp tế bào: phổi và ruột lấy O2, chất dinh dưỡng; máu chở tới tế bào hô hấp rồi đưa chất thải ra ngoài.', 'Bridge diagram to Cellular respiration: lungs and gut take in O2 and food; blood delivers them to cells for respiration and removes waste.')
            },
            prompt: q('Bài Hô hấp tế bào nói tế bào dùng O₂ phân giải chất hữu cơ để lấy năng lượng, rồi thải CO₂ và nước. Bài này thêm điều gì?',
              'The Cell Respiration lesson says a cell uses O₂ to break down food for energy, then gives off CO₂ and water. What does this lesson add?'),
            options: [
              { text: q('Cơ quan nào lấy chất vào, cơ quan nào thải ra, và máu chở giữa chúng',
                'Which organs take things in, which ones give them out, and the blood carrying between them'), correct: true,
                feedback: q('Đúng. Tế bào là nơi trao đổi chất; bài này cho thấy phổi, ruột non đưa O₂ và chất dinh dưỡng vào máu, còn phổi, thận, da đem chất thải đi.', 'Right. The cell is where exchange happens; this lesson shows lungs and small intestine handing O₂ and nutrients to the blood, and lungs, kidney and skin taking waste away.') },
              { text: q('Công thức tính lượng năng lượng mà mỗi tế bào giải phóng ra trong một ngày', 'A formula for the amount of energy each cell releases in one day'),
                feedback: q('Bài này không tính năng lượng. Nó vẽ đường đi của khí, nước và chất dinh dưỡng giữa môi trường và tế bào.', 'This lesson does no energy sums. It draws the roads of gas, water and nutrients between the surroundings and the cells.') },
              { text: q('Vì sao cây cũng cần lấy khí carbon dioxide và thải khí oxygen', 'Why a plant also has to take in carbon dioxide and give out oxygen'),
                feedback: q('Chuyện đó ở bài Trao đổi khí, nước và chất dinh dưỡng ở thực vật. Ở đây ta chỉ đi trong cơ thể động vật.', 'That belongs to the plant exchange lesson. Here we travel inside an animal body only.') }
            ],
            explain: q('Để tế bào hô hấp, bốn hệ cơ quan phối hợp: hệ hô hấp lấy O₂, hệ tiêu hoá đưa chất dinh dưỡng, hệ tuần hoàn chở, hệ bài tiết thải ra.', 'For a cell to respire, four organ systems work together: breathing takes in O₂, digestion supplies nutrients, circulation carries, excretion throws out.') }
        ],
        mission: q('Con làm cùng bố mẹ nhé. Trong bữa cơm, đố mọi người: “Một phân tử oxygen đi từ không khí tới tế bào ngón chân qua những trạm nào?” Rồi tự trả lời: mũi, hầu, thanh quản, khí quản, phế quản, phế nang, máu, tế bào. Sau đó uống một cốc nước và đoán trạm cuối của nó trước khi ra khỏi cơ thể.',
          'Do this with a parent at dinner. Ask everyone: "Which stations does one oxygen molecule pass on its way from the air to a toe cell?" Then answer in order: nose, pharynx, larynx, trachea, bronchi, alveolus, blood, cell. After that drink a glass of water and guess its last station before it leaves the body.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'gas-def', front: q('Trao đổi khí là gì, và các khí đi qua bề mặt trao đổi theo cơ chế nào?', 'What is gas exchange, and by which mechanism do gases cross the surface?'),
            back: q('Là quá trình sinh vật lấy O₂ (hoặc CO₂) từ môi trường vào, đồng thời thải CO₂ (hoặc O₂) ra. Các khí đi theo cơ chế khuếch tán.',
              'An organism takes O₂ (or CO₂) from the surroundings in and gives CO₂ (or O₂) out. The gases move by diffusion.') },
          { id: 'organs', front: q('Giun đất, châu chấu, cá và mèo trao đổi khí qua cơ quan nào?', 'Which gas-exchange organ does an earthworm, a grasshopper, a fish and a cat use?'),
            back: q('Giun đất: da. Châu chấu: hệ thống ống khí. Cá: mang. Mèo và người: phổi.', 'Earthworm: skin. Grasshopper: the tracheal tube system. Fish: gills. Cat and human: lungs.'),
            figure: { svg: picOrgans, alt: q('Bốn hàng con vật với cơ quan trao đổi khí.', 'Four animals with their gas-exchange organs.') } },
          { id: 'airway', front: q('Khi hít vào, không khí đi qua những cơ quan nào ở người?', 'When you breathe in, which organs does the air pass through in a human?'),
            back: q('Khoang mũi, hầu, thanh quản, khí quản, phế quản rồi tới phổi. Khi thở ra, khí đi ngược lại chính đường đó.',
              'Nose, pharynx, larynx, trachea, bronchi, then the lungs. On the way out the air runs back along the same road.'),
            figure: { svg: picAirway, alt: q('Sáu ô nối bằng mũi tên xuống, bên cạnh có mũi tên thở ra chỉ lên.', 'Six boxes joined by downward arrows, with a breath-out arrow pointing up beside them.') } },
          { id: 'no-stop', front: q('O₂ có dừng lại ở phổi không? Nó đi tiếp thế nào?', 'Does O₂ stop in the lungs? Where does it go next?'),
            back: q('Không. O₂ khuếch tán từ phế nang vào máu, máu chở tới các tế bào. CO₂ đi ngược lại: tế bào vào máu, máu về phổi, ra ngoài khi thở ra.',
              'No. O₂ diffuses from the alveolus into the blood and the blood carries it to the cells. CO₂ runs the other way: cell to blood, blood to lungs, out on the exhale.') },
          { id: 'three-stages', front: q('Con đường thu nhận và tiêu hoá thức ăn ở động vật có mấy giai đoạn?', 'How many stages does the food road in an animal have?'),
            back: q('Ba giai đoạn: thức ăn vào miệng; biến đổi trong ống tiêu hoá thành chất đơn giản và hấp thụ vào máu; chất cặn bã thải ra thành phân qua hậu môn.',
              'Three: food in at the mouth; changed in the gut into simple substances and absorbed into the blood; residue passed out as faeces through the anus.') },
          { id: 'water-road', front: q('Nước vào và ra khỏi cơ thể theo đường nào?', 'Which roads does water use going in and coming out?'),
            back: q('Vào chủ yếu qua thức ăn và nước uống, được hấp thụ dọc ống tiêu hoá (ruột già hấp thụ nhiều nhất), rồi vào mạch máu tới tế bào. Ra chủ yếu qua nước tiểu và mồ hôi.',
              'In mainly with food and drink; it is absorbed all along the gut (the large intestine takes the most), then enters the vessels and reaches the cells. Out mainly as urine and sweat.') },
          { id: 'urine', front: q('Nước tiểu tạo thành như thế nào và ra ngoài bằng đường nào?', 'How is urine formed, and by which road does it leave?'),
            back: q('Nước tiểu tạo nhờ quá trình lọc máu ở thận, xuống bàng quang qua ống dẫn nước tiểu, rồi thải ra ngoài qua ống đái.',
              'It forms by filtering the blood in the kidney, runs down the ureter to the bladder and leaves through the urethra.'),
            figure: { svg: picUrinary, alt: q('Máu xuống thận, bàng quang, ống đái; nhánh sang da thành mồ hôi.', 'Blood down to kidney, bladder and urethra, with a branch to the skin as sweat.') } },
          { id: 'loops', front: q('Hai vòng tuần hoàn đưa máu đi đâu và về đâu?', 'Where do the two circulation loops send blood, and back from where?'),
            back: q('Vòng nhỏ: tim → phổi → tim, máu nhận O₂ và thải CO₂ ở phổi. Vòng lớn: tim → tế bào và cơ quan → tim, máu nhường O₂ cùng chất dinh dưỡng rồi mang CO₂ và chất thải về.',
              'Lung loop: heart to lungs and back, where blood picks up O₂ and drops CO₂. Body loop: heart to the cells and organs and back, giving O₂ and nutrients and bringing CO₂ and waste home.') },
          { id: 'myth-inout', front: q('Vì sao nói “động vật vừa lấy vào vừa thải ra” là bắt buộc?', 'Why must an animal both take in and give out?'),
            back: q('Vì tế bào dùng nguyên liệu và tạo sản phẩm thải. Không thải thì chất thừa ngập cơ thể; không lấy vào thì tế bào hết nguyên liệu.',
              'Because cells use material and make waste. Without excretion waste floods the body; without intake the cells run out of raw material.') },
          { id: 'link-metabolism', front: q('Bài này nối với bài Hô hấp tế bào thế nào?', 'How does this lesson join the Cell Respiration lesson?'),
            back: q('Bài Hô hấp tế bào: tế bào dùng O₂ phân giải chất hữu cơ lấy năng lượng, thải CO₂ và nước. Bài này chỉ ra cơ quan giao - nhận (phổi, ruột non, thận, da) và hệ tuần hoàn chở giữa các nơi.',
              'Cell Respiration: a cell uses O₂ to break down food for energy and gives off CO₂ and water. This lesson names the pickup and drop-off organs (lungs, small intestine, kidney, skin) and the circulation carrying between them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-animal-exchange", {
 "figures": {
  "p-o2-order": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"170\" cy=\"40\" r=\"18\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"142\" y=\"62\" width=\"56\" height=\"82\" rx=\"18\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"142\" y1=\"74\" x2=\"114\" y2=\"122\" stroke=\"#64748b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"198\" y1=\"74\" x2=\"226\" y2=\"122\" stroke=\"#64748b\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"156\" y1=\"144\" x2=\"152\" y2=\"200\" stroke=\"#64748b\" stroke-width=\"11\" stroke-linecap=\"round\"/><line x1=\"184\" y1=\"144\" x2=\"188\" y2=\"200\" stroke=\"#64748b\" stroke-width=\"11\" stroke-linecap=\"round\"/><circle cx=\"170\" cy=\"44\" r=\"5\" fill=\"#2563eb\"/><ellipse cx=\"158\" cy=\"88\" rx=\"9\" ry=\"13\" fill=\"#fca5a5\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><ellipse cx=\"182\" cy=\"88\" rx=\"9\" ry=\"13\" fill=\"#fca5a5\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><circle cx=\"170\" cy=\"108\" r=\"7\" fill=\"#dc2626\"/><circle cx=\"118\" cy=\"116\" r=\"6\" fill=\"#ea580c\"/><line x1=\"176\" y1=\"44\" x2=\"254\" y2=\"44\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><line x1=\"192\" y1=\"88\" x2=\"254\" y2=\"88\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><line x1=\"178\" y1=\"112\" x2=\"254\" y2=\"136\" stroke=\"#b91c1c\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><line x1=\"112\" y1=\"116\" x2=\"86\" y2=\"146\" stroke=\"#ea580c\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"310\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Mũi</text><text class=\"en\" x=\"310\" y=\"61\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Nose</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"310\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" fill=\"#b91c1c\">Phổi</text><text class=\"en\" x=\"310\" y=\"111\" text-anchor=\"middle\" font-size=\"14\" fill=\"#b91c1c\">Lungs</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Tim &amp; máu</text><text class=\"en\" x=\"316\" y=\"165\" text-anchor=\"middle\" font-size=\"14\" fill=\"#991b1b\">Heart &amp; blood</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"64\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Tế bào cơ</text><text class=\"en\" x=\"64\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Muscle cell</text></g></svg>",
   "alt": {
    "vi": "Hình bóng cơ thể người đánh dấu 4 vị trí: mũi, phổi, tim mạch và tế bào cơ.",
    "en": "Human body silhouette marking four sites: nose, lungs, heart-blood, and muscle cell."
   }
  },
  "p-flow": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"200\" cy=\"116\" rx=\"58\" ry=\"44\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"70\" r=\"18\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"24\" y1=\"116\" x2=\"123\" y2=\"116\" stroke=\"#16a34a\" stroke-width=\"5\"/><polygon points=\"134,116 123,121 123,111.1\" fill=\"#16a34a\"/><line x1=\"266\" y1=\"116\" x2=\"365\" y2=\"116\" stroke=\"#ea580c\" stroke-width=\"5\"/><polygon points=\"376,116 365,121 365,111.1\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"76\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Đi vào</text><text class=\"en\" x=\"76\" y=\"99\" text-anchor=\"middle\" font-size=\"14\" fill=\"#15803d\">Input</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"324\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Đi ra</text><text class=\"en\" x=\"324\" y=\"99\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Output</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e3a8a\">Động vật</text><text class=\"en\" x=\"200\" y=\"137\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e3a8a\">Animal</text></g><text x=\"76\" y=\"152\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#15803d\">?</text><text x=\"324\" y=\"152\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Cơ thể động vật ở giữa có mũi tên xanh đi vào và mũi tên cam đi ra.",
    "en": "Animal body in the centre with a blue input arrow on the left and an orange output arrow on the right."
   }
  },
  "p-fish": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"18\" width=\"286\" height=\"50\" rx=\"10\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"167\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">Uống nước lấy O₂?</text><text class=\"en\" x=\"167\" y=\"61\" text-anchor=\"middle\" font-size=\"16\" fill=\"#c2410c\">Drink water for O₂?</text></g><circle cx=\"348\" cy=\"43\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"348\" y=\"51\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><ellipse cx=\"206\" cy=\"112\" rx=\"58\" ry=\"26\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"2.2\"/><polygon points=\"260,112 298,88 298,136\" fill=\"#f97316\" stroke=\"#c2410c\" stroke-width=\"2\"/><circle cx=\"168\" cy=\"105\" r=\"4.5\" fill=\"#1e293b\"/><path d=\"M186,98 Q195,112 186,126\" fill=\"none\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M194,100 Q202,112 194,124\" fill=\"none\" stroke=\"#9a3412\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"114\" x2=\"136\" y2=\"114\" stroke=\"#0284c7\" stroke-width=\"3\"/><polygon points=\"144,114 136,118 136,110\" fill=\"#0284c7\"/><rect x=\"16\" y=\"152\" width=\"108\" height=\"50\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"70\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Miệng</text><text class=\"en\" x=\"70\" y=\"195\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">Mouth</text></g><rect x=\"132\" y=\"152\" width=\"102\" height=\"50\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"183\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Mang</text><text class=\"en\" x=\"183\" y=\"195\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">Gills</text></g><rect x=\"242\" y=\"152\" width=\"142\" height=\"50\" rx=\"8\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"313\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#b91c1c\">Mạch máu</text><text class=\"en\" x=\"313\" y=\"195\" text-anchor=\"middle\" font-size=\"16\" fill=\"#b91c1c\">Blood vessels</text></g></svg>",
   "alt": {
    "vi": "Con cá dưới nước có mũi tên qua miệng ra mang vào mạch máu, kèm câu hỏi uống nước lấy O2 của Nam.",
    "en": "Fish underwater with arrow through mouth, gills, and blood vessels, plus Nam asking about drinking water for O2."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"68\" width=\"102\" height=\"68\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><rect x=\"150\" y=\"68\" width=\"100\" height=\"68\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"280\" y=\"68\" width=\"102\" height=\"68\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"120\" y1=\"102\" x2=\"141\" y2=\"102\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"148,102 141,105.2 141,98.9\" fill=\"#64748b\"/><line x1=\"250\" y1=\"102\" x2=\"271\" y2=\"102\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"278,102 271,105.2 271,98.9\" fill=\"#64748b\"/><line x1=\"124\" y1=\"88\" x2=\"144\" y2=\"116\" stroke=\"#dc2626\" stroke-width=\"4\"/><line x1=\"144\" y1=\"88\" x2=\"124\" y2=\"116\" stroke=\"#dc2626\" stroke-width=\"4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"69\" y=\"98\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Ruột non</text><text class=\"en\" x=\"69\" y=\"117\" text-anchor=\"middle\" font-size=\"14\" fill=\"#92400e\">Intestine</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"98\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Mạch máu</text><text class=\"en\" x=\"200\" y=\"117\" text-anchor=\"middle\" font-size=\"14\" fill=\"#991b1b\">Blood</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"331\" y=\"98\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Tế bào</text><text class=\"en\" x=\"331\" y=\"117\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Cell</text></g><circle cx=\"331\" cy=\"172\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"331\" y=\"180\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Sơ đồ ruột non sang máu tới tế bào, gạch chéo đỏ chỗ hấp thu, dấu hỏi.",
    "en": "Diagram from small intestine to blood to cell with a red X at absorption and a question mark at the cell."
   }
  },
  "p-water": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"28\" y=\"42\" width=\"46\" height=\"92\" rx=\"10\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><rect x=\"40\" y=\"28\" width=\"22\" height=\"14\" rx=\"3\" fill=\"#0284c7\"/><line x1=\"38\" y1=\"68\" x2=\"54\" y2=\"68\" stroke=\"#0369a1\" stroke-width=\"2\"/><line x1=\"38\" y1=\"92\" x2=\"60\" y2=\"92\" stroke=\"#0369a1\" stroke-width=\"2\"/><line x1=\"38\" y1=\"116\" x2=\"54\" y2=\"116\" stroke=\"#0369a1\" stroke-width=\"2\"/><rect x=\"92\" y=\"22\" width=\"174\" height=\"52\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"179\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">40 mL / 1 kg</text><text class=\"en\" x=\"179\" y=\"66\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">40 mL / 1 kg day</text></g><rect x=\"122\" y=\"84\" width=\"114\" height=\"44\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"179\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">? mL</text><circle cx=\"326\" cy=\"44\" r=\"15\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"311\" y=\"63\" width=\"30\" height=\"40\" rx=\"8\" fill=\"#3b82f6\"/><line x1=\"319\" y1=\"103\" x2=\"319\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"333\" y1=\"103\" x2=\"333\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"292\" y=\"128\" width=\"68\" height=\"14\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"16\" y=\"156\" width=\"114\" height=\"50\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"73\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Miệng</text><text class=\"en\" x=\"73\" y=\"199\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">Mouth</text></g><rect x=\"142\" y=\"156\" width=\"116\" height=\"50\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Ruột</text><text class=\"en\" x=\"200\" y=\"199\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">Intestine</text></g><rect x=\"270\" y=\"156\" width=\"114\" height=\"50\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"327\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Thận</text><text class=\"en\" x=\"327\" y=\"199\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">Kidneys</text></g></svg>",
   "alt": {
    "vi": "Chai nước 40 mL trên 1 kg, học sinh trên cân kèm ? mL và ba cơ quan miệng, ruột, thận.",
    "en": "Water bottle at 40 mL per 1 kg, student on scale with ? mL, and mouth, intestine, kidneys chips."
   }
  },
  "a-coal": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"18\" width=\"224\" height=\"184\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2.5\"/><rect x=\"30\" y=\"34\" width=\"52\" height=\"44\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"56\" y1=\"34\" x2=\"56\" y2=\"78\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"30\" y1=\"56\" x2=\"82\" y2=\"56\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"104,154 176,154 166,190 114,190\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"122\" cy=\"148\" r=\"8\" fill=\"#ef4444\"/><circle cx=\"140\" cy=\"144\" r=\"9\" fill=\"#f97316\"/><circle cx=\"158\" cy=\"148\" r=\"8\" fill=\"#ef4444\"/><path d=\"M128,132 Q120,110 134,92\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M148,128 Q158,108 144,88\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><polygon points=\"198,32 224,78 172,78\" fill=\"#fef08a\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"198\" y=\"71\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">!</text><g class=\"bi-svg\"><text class=\"vi\" x=\"62\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#334155\">Cửa kín</text><text class=\"en\" x=\"62\" y=\"135\" text-anchor=\"middle\" font-size=\"16\" fill=\"#334155\">Closed</text></g><rect x=\"254\" y=\"18\" width=\"130\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"319\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Mũi</text><text class=\"en\" x=\"319\" y=\"64\" text-anchor=\"middle\" font-size=\"16\" fill=\"#991b1b\">Nose</text></g><rect x=\"254\" y=\"83\" width=\"130\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"319\" y=\"109\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Phổi</text><text class=\"en\" x=\"319\" y=\"129\" text-anchor=\"middle\" font-size=\"16\" fill=\"#991b1b\">Lungs</text></g><rect x=\"254\" y=\"148\" width=\"130\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"319\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Máu</text><text class=\"en\" x=\"319\" y=\"194\" text-anchor=\"middle\" font-size=\"16\" fill=\"#991b1b\">Blood</text></g></svg>",
   "alt": {
    "vi": "Phòng đóng kín có chậu than cháy toả khói kèm cảnh báo và ba thẻ cơ quan mũi, phổi, máu.",
    "en": "Closed room with burning charcoal brazier, warning sign, and nose, lungs, blood organ chips."
   }
  }
 },
 "cards": {
  "three-stages": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"54\" width=\"114\" height=\"112\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"138\" y=\"54\" width=\"124\" height=\"112\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"276\" y=\"54\" width=\"114\" height=\"112\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><line x1=\"124\" y1=\"110\" x2=\"132\" y2=\"110\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"138,110 131,114 131,106\" fill=\"#334155\"/><line x1=\"262\" y1=\"110\" x2=\"270\" y2=\"110\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"276,110 269,114 269,106\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"67\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">1. Lấy vào</text><text class=\"en\" x=\"67\" y=\"120\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">1. Intake</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">2. Vận</text><text class=\"en\" x=\"200\" y=\"108\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">2. Blood</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">chuyển</text><text class=\"en\" x=\"200\" y=\"144\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">transport</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"333\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">3. Thải ra</text><text class=\"en\" x=\"333\" y=\"120\" text-anchor=\"middle\" font-size=\"14\" fill=\"#9a3412\">3. Excrete</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ 3 bước trao đổi chất ở động vật: lấy vào, vận chuyển và thải ra.",
    "en": "Three-step animal exchange diagram: intake, transport by blood, and excretion."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Sau khi chạy 100 m, nhịp thở và nhịp tim của con đều tăng nhanh. Hai hệ cơ quan hô hấp và tuần hoàn phối hợp với nhau thế nào để tế bào cơ có đủ oxygen?",
   "en": "After sprinting 100 m, both your breathing and heartbeat speed up. How do the respiratory and circulatory systems work together to supply muscle cells with oxygen?"
  },
  "points": [
   {
    "vi": "Phổi thở nhanh và sâu hơn để lấy thêm nhiều khí oxygen từ không khí vào máu.",
    "en": "The lungs breathe faster and deeper to bring more oxygen into the blood."
   },
   {
    "vi": "Tim đập nhanh hơn để bơm máu giàu oxygen đến tế bào cơ kịp thời và chở CO₂ về phổi.",
    "en": "The heart beats faster to pump oxygen-rich blood to muscles and carry CO₂ back to lungs."
   }
  ],
  "model": {
   "vi": "Khi chạy, tế bào cơ cần nhiều oxygen để tạo năng lượng. Phổi thở nhanh hơn giúp nạp thêm oxygen vào máu, còn tim đập nhanh hơn để đẩy máu chở oxygen tới cơ và đưa khí carbon dioxide thải ra ngoài qua phổi.",
   "en": "While running, muscle cells need extra oxygen for energy. Faster breathing brings more oxygen into the blood, and a faster heartbeat pumps oxygen to muscles while carrying carbon dioxide back to the lungs."
  },
  "explain": {
   "vi": "Hô hấp lấy oxygen vào máu, còn tuần hoàn vận chuyển oxygen đến từng tế bào cơ thể.",
   "en": "Respiration brings oxygen into the blood, and circulation delivers it to every body cell."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"44\" cy=\"42\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"44\" y=\"50\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><circle cx=\"122\" cy=\"52\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"122\" y1=\"70\" x2=\"112\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"118\" y1=\"84\" x2=\"152\" y2=\"100\" stroke=\"#b45309\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"118\" y1=\"84\" x2=\"86\" y2=\"106\" stroke=\"#b45309\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"112\" y1=\"128\" x2=\"144\" y2=\"166\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"112\" y1=\"128\" x2=\"78\" y2=\"170\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"24\" y1=\"184\" x2=\"188\" y2=\"184\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"216\" y1=\"45\" x2=\"142\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\"/><line x1=\"216\" y1=\"110\" x2=\"132\" y2=\"104\" stroke=\"#94a3b8\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\"/><line x1=\"216\" y1=\"175\" x2=\"138\" y2=\"154\" stroke=\"#94a3b8\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\"/><rect x=\"218\" y=\"18\" width=\"166\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"301\" y=\"44\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Phổi</text><text class=\"en\" x=\"301\" y=\"64\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e40af\">Lungs</text></g><rect x=\"218\" y=\"83\" width=\"166\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"301\" y=\"109\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Tim</text><text class=\"en\" x=\"301\" y=\"129\" text-anchor=\"middle\" font-size=\"16\" fill=\"#991b1b\">Heart</text></g><rect x=\"218\" y=\"148\" width=\"166\" height=\"54\" rx=\"10\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"301\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#065f46\">Cơ bắp</text><text class=\"en\" x=\"301\" y=\"194\" text-anchor=\"middle\" font-size=\"16\" fill=\"#065f46\">Muscles</text></g></svg>",
   "alt": {
    "vi": "Bạn nhỏ đang chạy bộ với nét chỉ vào ba cơ quan phổi, tim, cơ bắp kèm dấu hỏi.",
    "en": "Running child with pointers to lungs, heart, and muscles organ chips plus a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-animal-exchange", [
 {
  "q": "p-fish",
  "img": "tilapia-breathing-underwater",
  "h": 225,
  "alt": {
   "vi": "Một con cá rô phi bơi dưới làn nước trong xanh, miệng hơi hé mở và nắp mang mở nhẹ.",
   "en": "A single tilapia fish swimming underwater with its mouth slightly open and gill cover parted."
  }
 },
 {
  "q": "p-water",
  "img": "student-glass-of-water",
  "h": 225,
  "alt": {
   "vi": "Một bạn học sinh trung học cơ sở ngồi ở bàn gỗ, tay cầm cốc nước lọc trong suốt.",
   "en": "A Vietnamese middle school student sitting at a wooden desk holding a clear glass of water."
  }
 },
 {
  "q": "a-coal",
  "img": "charcoal-brazier-closed-room",
  "h": 225,
  "alt": {
   "vi": "Một chậu than củi đang cháy hồng đặt trên nền gạch trong phòng ngủ đóng kín cửa sổ gỗ.",
   "en": "A small metal brazier with glowing charcoal resting on the floor inside a bedroom with closed wooden windows."
  }
 },
 {
  "q": "a-sweat",
  "img": "sweaty-football-player",
  "h": 225,
  "alt": {
   "vi": "Một bạn nam mặc áo thể thao hơi ướt mồ hôi đứng nghỉ trên sân bóng đá cỏ, bên cạnh có quả bóng.",
   "en": "A Vietnamese teenage boy in a damp blue sports jersey standing on a grassy football field with a soccer ball beside his shoes."
  }
 },
 {
  "q": "a-hygiene",
  "img": "washing-hands-before-lunch",
  "h": 225,
  "alt": {
   "vi": "Một bạn nữ rửa tay bằng xà phòng dưới vòi nước ở bồn rửa cạnh nhà ăn trường học.",
   "en": "A Vietnamese middle school girl washing her hands with soap under a running tap at a school sink."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
