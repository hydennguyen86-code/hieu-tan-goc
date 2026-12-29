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
 *   the residue leaves as faeces through the anus; water: mostly from food and drink, absorbed along the gut (the book
 *   says the large intestine absorbs the most; in fact the small one does, and the lesson says so), into the vessels, to the cells; lost mainly as urine and sweat; urine forms by filtering
 *   the blood in the kidney -> ureter -> bladder -> urethra; a teenager needs about 40 mL of water per kg a day (Vien
 *   Dinh duong Quoc gia, 2012); an elephant drinks 160-300 L a day, a North American kangaroo rat drinks none; transport
 *   is the circulatory system: pulmonary loop heart -> lungs -> heart, body loop heart -> body -> heart; burning coal in
 *   a closed room is dangerous because the smoke is rich in CO2 and CO; hygiene (Bài 31 IV.2): bacteria and fungi in
 *   spoiled food, worms living in the gut harm the digestive tract; eat cooked food, drink boiled water, wash hands.
 * Not claimed: that the large intestine absorbs the most water. The book (trang in 132) says so, but the small intestine
 *   absorbs most of it; the text states the correct organ and notes what the book prints.
 * Drawing rules: O2 teal, CO2 slate, water blue, nutrients orange, residue brown, oxygen-poor blood violet, oxygen-rich
 *   blood crimson. Every arrow comes from KL.svg.arrow (one head, one direction). Where a substance goes both ways
 *   (air in / air out, blood to cells / blood back) TWO separate one-way arrows are drawn, never a double-headed one.
 * Vietnamese labels inside a 400 frame are size 22 and bX() keeps them inside their box; T() always gets an explicit size.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow, heap = KL.svg.heap;

  var INK = '#1e293b', MUTED = '#64748b', TEAL = '#0d9488', CO2 = '#475569', BLUE = '#2563eb', ORANGE = '#ea580c',
    CRIMSON = '#be123c', VIOLET = '#4f46e5', BROWN = '#92400e', GREEN = '#15803d';
  var BOX = '#e2e8f0', BOX_LINE = '#94a3b8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(t) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(t); }
  function T(x, y, vi, en, o) {
    o = o || {};
    var vs = Math.max(22, o.size || 22);
    var es = Math.max(18, Math.round(vs * 0.82));
    var gap = Math.round(vs * 1.14);
    var anc = o.anchor || 'middle';
    var w = o.weight ? ' font-weight="' + o.weight + '"' : '';
    var fill = o.fill || INK;
    /* same label in both languages (CO₂, O₂, ?): draw it once, without a language class */
    if (vi === en) return '<text x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '" text-anchor="' + anc + '" font-size="' + vs + '"' + w + ' fill="' + fill + '">' + vi + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '" text-anchor="' + anc + '" font-size="' + vs + '"' + w + ' fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + (+x).toFixed(1) + '" y="' + (+(y + gap)).toFixed(1) + '" text-anchor="' + anc + '" font-size="' + es + '" fill="' + fill + '">' + en + '</text></g>';
  }

  /* ---------- picture kit ---------- */
  /** width a label needs: 12.2 px per Vietnamese letter at size 22, 9.9 px per English letter at 18 */
  function wOf(vi, en) { return Math.min(380, Math.max(vi.length * 12.2, (en || vi).length * 9.9) + 16); }
  /** an organ chip: rounded box + bilingual name at size 22, centred on (cx, cy) */
  function bX(cx, cy, vi, en, color, w, h) {
    var bw = Math.max(w || wOf(vi, en), wOf(vi, en)), bh = h || 56;
    return '<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' + (cy - bh / 2).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh + '" rx="14" fill="' +
      (color || BOX) + '" stroke="' + (color ? color : BOX_LINE) + '" stroke-width="2.5"/>' +
      T(cx, cy - 4, vi, en, { size: 22, weight: 800, fill: color ? '#ffffff' : INK });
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
    T(200, 270, 'Tim đập nhanh, thở gấp', 'Heart races, breathing hard', { size: 22, weight: 800, fill: MUTED }), 306);

  /* 2. the general map of gas exchange (Bài 28, Hình 28.3): down the left = O2 in, up the right = CO2 out */
  var picGasMap = card(
    T(200, 28, 'Trao đổi khí ở động vật', 'Gas exchange in an animal', { size: 22, weight: 800, fill: MUTED }) +
    bX(200, 94, 'Môi trường', 'Surroundings', null, 140) +
    bX(200, 202, 'Cơ quan trao đổi khí', 'Gas-exchange organ', VIOLET, 250) +
    bX(200, 310, 'Tế bào cơ thể', 'Body cells', BLUE, 160) +
    aL(140, 124, 140, 172, TEAL, 'O₂', 'O₂', 120, 155, 'end') +
    aL(260, 172, 260, 124, CO2, 'CO₂', 'CO₂', 280, 155, 'start') +
    aL(140, 232, 140, 280, TEAL, 'O₂', 'O₂', 120, 263, 'end') +
    aL(260, 280, 260, 232, CO2, 'CO₂', 'CO₂', 280, 263, 'start'), 350);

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
      var y = 96 + i * 66;
      return glyph(r[0], 42, y) + bX(234, y, r[1], r[2], VIOLET, 250);
    }).join(''), 334);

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
    '<rect x="110" y="18" width="180" height="60" rx="14" fill="#f8fafc" stroke="' + BOX_LINE + '" stroke-width="2.5" stroke-dasharray="7 6"/>' +
    T(200, 44, 'Phổi (bỏ qua)', 'Lungs (skipped)', { size: 22, weight: 800, fill: MUTED }) +
    bX(200, 146, 'Tim', 'Heart', CRIMSON, 120) +
    aL(200, 178, 200, 220, CRIMSON, '', '', 0, 0) +
    bX(200, 252, 'Tế bào cơ: ?', 'Muscle cells: ?', BLUE, 200), 300);

  /* an earthworm on a dry concrete yard at noon: no lungs, no gills, no gas arrows drawn */
  var picWormYard = card(
    T(170, 36, 'Trưa nắng', 'Sunny noon', { size: 22, weight: 800, fill: INK }) +
    '<circle cx="346" cy="46" r="20" fill="#facc15" stroke="#f59e0b" stroke-width="2"/>' +
    [0, 45, 90, 135, 180, 225, 270, 315].map(function (d) { return '<path d="M346,18 L346,8" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round" transform="rotate(' + d + ' 346 46)"/>'; }).join('') +
    '<rect x="8" y="122" width="384" height="116" rx="10" fill="#d1d5db" stroke="#9ca3af" stroke-width="2"/>' +
    '<path d="M136,122 L112,238 M264,122 L288,238 M8,180 L392,180" stroke="#9ca3af" stroke-width="2.5" fill="none"/>' +
    '<path d="M330,196 l10,12 l-4,12 l12,10 M40,136 l12,8 l-2,12" stroke="#6b7280" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<g transform="translate(200 182) scale(2.4)">' + glyph('worm', 0, 0).replace('stroke="#b45309"', 'stroke="#db7793"') + '</g>' +
    T(200, 112, '?', '?', { size: 40, weight: 800, fill: ORANGE }), 252);

  /* 4. the airway in a human (Bài 28, Hình 28.4): the inhale runs down, the exhale comes back up */
  var AIR = [['Mũi', 'Nose'], ['Hầu', 'Pharynx'], ['Thanh quản', 'Larynx'], ['Khí quản', 'Trachea'], ['Phế quản', 'Bronchi'], ['Phổi', 'Lungs']];
  var picAirway = card(
    T(200, 26, 'Đường khí ở người', 'The airway in a human', { size: 22, weight: 800, fill: MUTED }) +
    AIR.map(function (a, i) { return bX(106, 90 + i * 78, a[0], a[1], i === 5 ? TEAL : null, 150); }).join('') +
    [0, 1, 2, 3, 4].map(function (i) { return arrow(106, 119 + i * 78, 106, 139 + i * 78, TEAL, 5); }).join('') +
    arrow(252, 74, 252, 440, TEAL, 5) + T(252, 470, 'hít vào', 'inhale', { size: 22, weight: 800, fill: TEAL }) +
    arrow(346, 440, 346, 74, ORANGE, 5) + T(346, 470, 'thở ra', 'exhale', { size: 22, weight: 800, fill: ORANGE }), 516);

  /* 5. alveolus -> blood -> cell (Bài 28, trang in 120): gas does not park in the lungs */
  var picAlveolus = card(
    '<circle cx="44" cy="48" r="14" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2"/><circle cx="76" cy="38" r="12" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2"/>' +
    bX(76, 100, 'Phế nang', 'Alveolus', TEAL, 124) + bX(200, 100, 'Máu', 'Blood', CRIMSON, 80) + bX(338, 100, 'Tế bào', 'Body cell', BLUE, 112) +
    aL(140, 84, 158, 84, TEAL, '', '', 0, 0) + aL(158, 116, 140, 116, CO2, '', '', 0, 0) +
    aL(242, 84, 280, 84, TEAL, '', '', 0, 0) + aL(280, 116, 242, 116, CO2, '', '', 0, 0) +
    T(149, 58, 'O₂', 'O₂', { size: 22, weight: 800, fill: TEAL }) + T(261, 58, 'O₂', 'O₂', { size: 22, weight: 800, fill: TEAL }) +
    T(149, 146, 'CO₂', 'CO₂', { size: 22, weight: 800, fill: CO2 }) + T(261, 146, 'CO₂', 'CO₂', { size: 22, weight: 800, fill: CO2 }) +
    T(200, 190, 'O₂ vào máu, rồi tới tế bào', 'O₂ into the blood, then the cells', { size: 22, weight: 800, fill: INK }) +
    T(200, 244, 'khí không dừng ở phổi', 'gas does not park in the lungs', { size: 22, weight: 700, fill: MUTED }), 282);

  /* 6. a meal on its way (Bài 31, Hình 31.1): nutrients turn right into the blood, residue goes down and out */
  var picGut = card(
    bX(92, 40, 'Miệng', 'Mouth', null, 108) + bX(92, 132, 'Ruột non', 'Small intestine', ORANGE) +
    bX(92, 224, 'Ruột già', 'Large intestine', null) + bX(92, 316, 'Hậu môn', 'Anus', BROWN, 118) +
    bX(306, 132, 'Máu', 'Blood', CRIMSON, 80) + bX(306, 224, 'Tế bào', 'Body cell', BLUE, 116) +
    arrow(92, 71, 92, 101, BROWN, 5) + arrow(92, 163, 92, 193, BROWN, 5) + arrow(92, 255, 92, 285, BROWN, 5) +
    aL(180, 132, 260, 132, ORANGE, '', '', 0, 0) + arrow(306, 163, 306, 193, ORANGE, 5) +
    arrow(92, 347, 92, 376, BROWN, 5) + T(120, 372, 'phân', 'faeces', { size: 22, weight: 800, fill: BROWN, anchor: 'start' }), 410);

  /* 7. digestion is not the same as exchange in the cells (myth 5) */
  var picCompare = card(
    '<line x1="200" y1="20" x2="200" y2="268" stroke="#cbd5e1" stroke-width="2"/>' +
    T(100, 32, 'Tiêu hoá', 'Digestion', { size: 22, weight: 800, fill: ORANGE }) +
    T(302, 32, 'Trao đổi chất', 'Cell exchange', { size: 22, weight: 800, fill: TEAL }) +
    bX(100, 100, 'Ruột non', 'Small intestine', ORANGE, 130) + bX(100, 192, 'Máu', 'Blood', CRIMSON, 80) +
    arrow(100, 131, 100, 161, ORANGE, 5) +
    T(100, 246, 'vào máu', 'into blood', { size: 22, weight: 700, fill: INK }) +
    bX(302, 100, 'Tế bào', 'Body cell', BLUE, 116) + bX(302, 192, 'Phổi, thận, da', 'Lung, kidney, skin', CO2, 170) +
    arrow(302, 131, 302, 161, CO2, 5) +
    T(302, 246, 'thải ra ngoài', 'thrown out', { size: 22, weight: 700, fill: INK }), 284);

  /* 8. water coming in (Bài 31, trang in 132): absorbed along the gut (the small intestine takes the most), into the
   *   vessels, on to the cells */
  var picWaterIn = card(
    bX(96, 50, 'Nước uống', 'Drinking water', null, 150) + bX(96, 148, 'Ống tiêu hoá', 'Gut', BLUE, 164) +
    bX(300, 148, 'Máu', 'Blood', CRIMSON, 90) + bX(300, 246, 'Tế bào', 'Body cells', BLUE, 120) +
    arrow(96, 78, 96, 118, BLUE, 5) + aL(182, 148, 251, 148, BLUE, '', '', 0, 0) + arrow(300, 176, 300, 216, BLUE, 5) +
    T(200, 312, 'hấp thụ dọc ống tiêu hoá', 'absorbed all along the gut', { size: 22, weight: 800, fill: BLUE }), 350);

  /* 9. water going out: the kidney filters the blood, the skin lets sweat out (Bài 31, Hình 31.3, 31.4) */
  var picUrinary = card(
    bX(150, 38, 'Máu', 'Blood', CRIMSON, 80) + bX(150, 154, 'Thận', 'Kidney', BLUE, 92) +
    bX(150, 270, 'Bàng quang', 'Bladder', null, 150) + bX(150, 386, 'Ống đái', 'Urethra', BLUE, 116) +
    aL(150, 69, 150, 123, BLUE, 'lọc máu', 'filters', 138, 92, 'end') +
    aL(150, 185, 150, 239, BLUE, 'ống dẫn', 'ureter', 138, 208, 'end') +
    aL(150, 301, 150, 355, BLUE, 'nước tiểu', 'urine', 138, 324, 'end') +
    bX(322, 154, 'Da', 'Skin', TEAL, 80) + bX(322, 270, 'Mồ hôi', 'Sweat', TEAL, 116) +
    arrow(194, 50, 296, 122, TEAL, 5) + arrow(322, 185, 322, 239, TEAL, 5), 426);

  /* 10. the two loops (Bài 31, Hình 31.5): up to the lungs and back, down to the body and back */
  var picCirc = card(
    bX(200, 42, 'Phổi', 'Lungs', TEAL, 92) + bX(200, 166, 'Tim', 'Heart', CRIMSON, 88) +
    bX(200, 290, 'Tế bào cả cơ thể', 'Cells of the whole body', BLUE, 216) +
    arrow(150, 136, 150, 73, VIOLET, 5) + arrow(250, 73, 250, 136, CRIMSON, 5) +
    arrow(150, 197, 150, 259, CRIMSON, 5) + arrow(250, 259, 250, 197, VIOLET, 5) +
    T(70, 100, 'vòng nhỏ', 'lung loop', { size: 22, weight: 800, fill: VIOLET }) +
    T(70, 220, 'vòng lớn', 'body loop', { size: 22, weight: 800, fill: CRIMSON }) +
    T(200, 350, 'tím: máu đỏ thẫm, nghèo O₂', 'violet: dark red blood, low in O₂', { size: 22, weight: 700, fill: VIOLET }) +
    T(200, 408, 'đỏ: máu đỏ tươi, giàu O₂', 'red: bright red blood, rich in O₂', { size: 22, weight: 700, fill: CRIMSON }), 446);

  /* 11. who carries the O2 inside the blood (the grade 8 detail, flagged as such) */
  var picBlood = card(
    '<rect x="20" y="66" width="360" height="112" rx="22" fill="#fee2e2" stroke="' + CRIMSON + '" stroke-width="2.5"/>' +
    [110, 200, 290].map(function (cx) {
      return '<circle cx="' + cx + '" cy="122" r="26" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' +
        heap(cx, 122, 3, function (x, y) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" fill="' + TEAL + '"/>'; }, 15);
    }).join('') +
    T(200, 28, 'Máu chảy trong mạch', 'Blood flowing in a vessel', { size: 22, weight: 800, fill: MUTED }) +
    lead(110, 150, 110, 200) + T(110, 222, 'hồng cầu', 'red cell', { size: 22, weight: 800, fill: INK }) +
    lead(332, 140, 300, 200) + T(290, 222, 'huyết tương', 'plasma', { size: 22, weight: 800, fill: INK }) +
    T(200, 282, 'O₂ bám vào hồng cầu để đi', 'the O₂ dots ride on red cells', { size: 22, weight: 800, fill: INK }), 322);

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
    for (i = 0; i < 3; i++) s += bX(COLS[i], y, L[i][0], L[i][1], i === 2 ? L[3] : null, ws[i]);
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
    LANES.map(function (L, i) { return lane(L, 92 + i * 77); }).join(''), 514);

  KL.registerLesson({
    id: 'b7-animal-exchange',
    version: 6,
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
          { text: q('Phổi chỉ chứa khí tạm cho đỡ mệt, còn cơ chân tự dùng năng lượng có sẵn', 'Lungs only hold air briefly while leg muscles run on stored energy alone') },
          { text: q('Máu phải chở nhiều oxygen từ phổi tới tế bào chân nên tim đập nhanh hơn', 'Blood must carry oxygen from the lungs to leg cells, so the heart beats faster') },
          { text: q('Khí đi thẳng từ phổi xuống cơ chân theo đường ống khí, không cần máu chở', 'Air travels straight from the lungs down to the leg via air tubes, without blood') }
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
            prompt: q('Trong nước, các lá mang của cá chép xoè rời nhau. Lên bờ, chúng dính bết lại. Vì sao cá vẫn ngạt dù không khí có nhiều O₂ hơn nước?', 'In water, a carp’s gill sheets spread apart. On land they stick together. Why does the fish still suffocate although air holds more O₂ than water?'),
            figure: { svg: picCarpBank, alt: q('Một con cá chép vừa kéo lưới nằm trên bờ đất cạnh mép ao kèm dấu hỏi phía trên.', 'A freshly netted carp lying on the bank beside a pond with a question mark above it.') },
            options: [
              { text: q('Chỉ còn ít bề mặt để O₂ đi từ không khí vào máu', 'Little surface is left for O₂ to pass into the blood'), correct: true,
                feedback: q('Đúng. Mang còn khô dần, nên O₂ càng khó khuếch tán vào máu.', 'Right. The gills also dry out, so it is even harder for O₂ to diffuse into the blood.') },
              { text: q('Trên bờ cá không có nước để uống nên thiếu O₂', 'On land the fish has no water to drink to get its O₂'),
                feedback: q('Cá không lấy O₂ bằng cách uống. O₂ vào máu ở mang.', 'Fish do not get O₂ by drinking. O₂ enters the blood at the gills.') },
              { text: q('Không khí có quá ít CO₂ nên cá không thở được', 'Air has too little CO₂, so the fish is unable to breathe'),
                feedback: q('Cá cần O₂ và thải CO₂, giống các động vật khác.', 'Fish need O₂ and give out CO₂, like other animals.') }
            ],
            explain: q('Có nhiều O₂ xung quanh chưa đủ, còn cần bề mặt rộng và ẩm để O₂ đi vào máu.', 'Plenty of O₂ nearby is not enough; a wide, moist surface is needed for it to enter the blood.') } },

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
            prompt: q('Không khí hít vào có khoảng 21% O₂ và 0,04% CO₂. Khí thở ra có khoảng 16% O₂ và 4% CO₂. Kết luận nào đúng?', 'Air breathed in has about 21% O₂ and 0.04% CO₂. Air breathed out has about 16% O₂ and 4% CO₂. Which conclusion is right?'),
            options: [
              { text: q('Cơ thể lấy hết O₂ có trong khí hít vào', 'The body takes all the O₂ from each breath'),
                feedback: q('Khí thở ra vẫn còn khoảng 16% O₂, nên không phải lấy hết.', 'Breathed-out air still has about 16% O₂, so not all of it is taken.') },
              { text: q('Cơ thể lấy một phần O₂ và thải ra CO₂', 'The body takes some O₂ and gives out CO₂'), correct: true,
                feedback: q('Đúng. O₂ giảm từ khoảng 21% còn 16%, CO₂ tăng từ 0,04% lên 4%.', 'Right. O₂ falls from about 21% to 16%, and CO₂ rises from 0.04% to 4%.') },
              { text: q('Cơ thể lấy CO₂ vào và thải bớt O₂ ra', 'The body takes in CO₂ and gives out some O₂'),
                feedback: q('Con so lại: khí nào nhiều lên khi thở ra?', 'Compare again: which gas goes up in breathed-out air?') }
            ],
            explain: q('Phần O₂ hụt đi đã vào máu tới tế bào. Phần CO₂ tăng thêm là do tế bào thải ra.', 'The missing O₂ went into the blood and on to the cells. The extra CO₂ came from the cells.') } },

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
            prompt: q('Sau bữa ngô luộc, có khi vỏ hạt ngô còn nguyên trong phân. Mảnh vỏ ấy đã đi qua đâu trong cơ thể?', 'After a meal of boiled corn, whole corn skins may appear in the faeces. Where in the body did those skins go?'),
            options: [
              { text: q('Đi suốt trong ống tiêu hoá, không vào máu', 'All the way along the gut, never into the blood'), correct: true,
                feedback: q('Đúng. Vỏ ngô không được tiêu hoá thành chất nhỏ nên không hấp thụ được.', 'Right. The skin was not broken into small substances, so it could not be absorbed.') },
              { text: q('Vào máu, rồi từ máu quay về ruột già', 'Into the blood, then back to the large intestine'),
                feedback: q('Chỉ chất đơn giản mới vào được máu. Mảnh vỏ còn nguyên thì quá lớn.', 'Only simple substances enter the blood. A whole piece of skin is far too big.') },
              { text: q('Theo máu tới tế bào rồi bị tế bào thải ra', 'With the blood to cells, which then threw them out'),
                feedback: q('Tế bào thải CO₂ và chất tan, không thải mảnh vỏ ngô.', 'Cells give out CO₂ and dissolved waste, not pieces of corn skin.') }
            ],
            explain: q('Phân chủ yếu là phần chưa được hấp thụ. Chất tế bào thải ra thì đi theo máu.', 'Faeces is mostly what was never absorbed. Cell waste travels in the blood.') } },

          { type: 'chain', title: q('Nước vào và nước ra', 'Water coming in and going out'), items: [
            { svg: picWaterIn,
              alt: q('Ô Nước uống có mũi tên xanh chỉ xuống ô Ống tiêu hoá, rồi mũi tên chỉ phải sang ô Máu, rồi mũi tên chỉ xuống ô Tế bào. Dưới hình ghi: hấp thụ dọc ống tiêu hoá.',
                'A Drinking water box with a blue arrow down to a Gut box, then an arrow right into Blood and an arrow down into Body cells. Under the boxes it says: absorbed all along the gut.'),
              text: q('Nước vào qua thức ăn, nước uống, được hấp thụ nhiều nhất ở ruột non, thêm một ít ở ruột già, rồi theo máu tới tế bào. (Sách giáo khoa ghi là ruột già.)',
                'Water comes in with food and drink; most is absorbed in the small intestine and a little more in the large one, then the blood takes it to the cells. (The textbook says the large intestine.)') },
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
            prompt: q('Một hồng cầu vừa nhận O₂ ở phổi. Xếp 4 chặng tiếp theo của nó khi Lan đang chạy tiếp sức.', 'A red blood cell has just picked up O₂ in the lungs. Order its next 4 stages while Lan runs a relay.'),
            items: [
              { text: q('Về tim cùng máu đỏ tươi', 'Returns to the heart in bright red blood') },
              { text: q('Theo vòng lớn tới bắp chân', 'Takes the body loop to the calf') },
              { text: q('Nhường O₂, nhận CO₂', 'Gives up O₂, picks up CO₂') },
              { text: q('Qua tim rồi trở lại phổi', 'Passes the heart, back to the lungs') }
            ],
            wrongFeedback: q('Máu ghé tim hai lần trong một lượt đi. Con tìm xem lần nào máu còn giàu O₂.', 'Blood visits the heart twice on one trip. Find the visit when it is still rich in O₂.'),
            explain: q('Vòng lớn đưa O₂ tới cơ, vòng nhỏ đưa máu lên phổi thải CO₂ và nhận O₂ mới.', 'The body loop takes O₂ to the muscles; the lung loop takes blood to drop off CO₂ and load new O₂.') },

          { id: 'p-flow', type: 'classify', kind: 'explain',
            prompt: q('Phân loại từng chất sau: đi vào hay đi ra khỏi cơ thể người?', 'Sort each substance: does it go into or out of the human body?'),
            buckets: [
              { id: 'in', label: q('Đi vào', 'Goes in') },
              { id: 'out', label: q('Đi ra', 'Goes out') }
            ],
            items: [
              { text: q('O₂ trong không khí', 'O₂ in the air'), bucket: 'in', feedback: q('Hít vào đưa O₂ từ môi trường vào cơ thể.', 'Breathing in brings O₂ from the surroundings into the body.') },
              { text: q('CO₂ do tế bào tạo ra', 'CO₂ made by the cells'), bucket: 'out', feedback: q('CO₂ do tế bào thải ra, máu chở về phổi rồi ra ngoài khi thở ra.', 'Cells make the CO₂, blood carries it back to the lungs and it leaves on the exhale.') },
              { text: q('Chất dinh dưỡng của bữa cơm', 'Nutrients in a rice meal'), bucket: 'in', feedback: q('Ruột non hấp thụ chất dinh dưỡng vào máu để nuôi tế bào.', 'The small intestine absorbs nutrients into the blood to feed the cells.') },
              { text: q('Phân qua hậu môn', 'Faeces through the anus'), bucket: 'out', feedback: q('Phân là chất cặn bã chưa từng được hấp thụ, thải ra qua hậu môn.', 'Faeces is residue that was never absorbed; it leaves through the anus.') },
              { text: q('Nước tiểu qua ống đái', 'Urine through the urethra'), bucket: 'out', feedback: q('Thận lọc máu tạo nước tiểu, rồi thải ra ngoài qua ống đái.', 'The kidney filters it out of the blood and it leaves through the urethra.') },
              { text: q('Nước uống qua miệng', 'Drinking water through the mouth'), bucket: 'in', feedback: q('Nước vào cơ thể chủ yếu qua thức ăn và nước uống.', 'Water comes in mainly with food and drink.') }
            ],
            explain: q('Ba đường vào: khí, chất dinh dưỡng, nước. Bốn đường ra: CO₂, phân, nước tiểu, mồ hôi.', 'Three ways in: air, nutrients, water. Four ways out: CO₂, faeces, urine, sweat.') },

          { id: 'p-fish', type: 'mcq', kind: 'find-error',
            prompt: q('Nước ấm chứa ít O₂ hơn. Bể cá rô phi từ 24 °C lên 32 °C, nắp mang đóng mở nhanh hơn. Nam nói: “Cá khát nên uống nhiều hơn.” Nam sai ở đâu?', 'Warm water holds less O₂. A tilapia tank goes from 24 °C to 32 °C and the gill covers beat faster. Nam says: “The fish is thirsty, so it drinks more.” Where is Nam wrong?'),
            options: [
              { text: q('Cá đẩy nhiều nước qua mang hơn để lấy đủ O₂', 'It moves more water over its gills to get enough O₂'), correct: true,
                feedback: q('Đúng. Mỗi phần nước có ít O₂ hơn nên cần nhiều nước chảy qua mang hơn.', 'Right. Each bit of water has less O₂, so more water must pass the gills.') },
              { text: q('Cá mở nắp mang liên tục để thải bớt O₂ thừa', 'It keeps opening its gills to give out the extra O₂'),
                feedback: q('Nước ấm có ít O₂ hơn, nên cá thiếu chứ không thừa.', 'Warm water has less O₂, so the fish is short of it and has none to spare.') },
              { text: q('Cá cho nước vào ruột nhanh hơn để lấy thêm O₂', 'It sends water to its gut faster to take in more O₂'),
                feedback: q('O₂ vào máu ở mang. Nước chảy qua mang rồi ra ngoài.', 'O₂ enters the blood at the gills. The water passes over them and out.') }
            ],
            explain: q('Thấy cá thở gấp ngày nóng, con báo người lớn để sục khí cho bể.', 'If fish breathe fast on a hot day, tell an adult so the tank can be aerated.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài, nguồn mở đợt 3 nhóm G; words and pictures our own) */
          { id: 'b7-ae-whatif-skip-lung-loop', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu máu từ tim đi thẳng tới các cơ quan mà không lên phổi (bỏ vòng nhỏ), tế bào cơ sẽ ra sao?', 'If blood went straight from the heart to body organs without visiting the lungs (skipping the lung loop), what would happen to muscle cells?'),
            figure: { svg: picSkipLungs, alt: q('Sơ đồ mạch máu bỏ qua hộp phổi ở trên, vẽ mũi tên từ tim đi thẳng xuống hộp tế bào cơ có dấu hỏi.', 'Circulation diagram skipping the lungs box at the top, with an arrow straight from the heart to muscle cells marked ?.') },
            options: [
              { text: q('Thiếu O₂, vì máu không được nhận O₂ ở phổi', 'Short of O₂, because blood never picks up O₂ in the lungs'), correct: true,
                feedback: q('Đúng. Vòng tuần hoàn nhỏ đưa máu lên phổi để nhận O₂ và thải CO₂; nếu bỏ vòng nhỏ, máu đi tới cơ quan sẽ không có thêm O₂ để cấp cho tế bào cơ.', 'Right. The lung loop sends blood to the lungs to pick up O₂ and release CO₂; without it, blood reaches organs lacking fresh O₂ for muscle cells.') },
              { text: q('Vẫn đủ O₂, vì máu tự tạo ra sẵn lượng O₂', 'Still enough O₂, because blood makes its own O₂ supply'),
                feedback: q('Máu chỉ là phương tiện vận chuyển, không tự tạo ra O₂. Máu phải đi qua phổi theo vòng nhỏ mới lấy thêm được O₂ từ không khí.', 'Blood only transports oxygen and cannot produce it. Blood must pass through the lungs in the lung loop to load fresh O₂ from air.') },
              { text: q('Đủ O₂ hơn, vì máu đi tắt tới tế bào cơ nhanh hơn', 'Even more O₂, because blood takes a shortcut to cells faster'),
                feedback: q('Đi đường ngắn hơn mà không ghé phổi thì máu vẫn nghèo O₂ và nhiều CO₂, nên tế bào cơ không nhận được đủ O₂.', 'Taking a shorter path without visiting the lungs leaves blood poor in O₂ and high in CO₂, so muscle cells run short of O₂.') }
            ],
            explain: q('Vòng nhỏ giúp máu lên phổi nhận O₂ và thải CO₂; nếu bỏ vòng nhỏ, máu không được nạp O₂ nên tế bào cơ sẽ thiếu O₂.', 'The lung loop loads O₂ and unloads CO₂ in the lungs; skipping it leaves blood without fresh O₂, starving muscle cells of oxygen.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3 "Metabolic Reactions", CC BY-NC 4.0, https://www.openscied.org/; words and pictures our own) */
          { id: 'b7-ae-err-earthworm-lungs', type: 'mcq', kind: 'find-error',
            prompt: q('Da giun đất có lớp nhầy ẩm để O₂ tan vào. Trưa nắng, giun lịm dần trên sân xi măng. Khoa nói: “Sân thoáng, nhiều không khí, giun không thể ngạt.” Khoa sai ở đâu?', 'An earthworm’s skin has a moist film where O₂ dissolves. At sunny noon one weakens on a concrete yard. Khoa says: “The yard is open and airy, so it cannot suffocate.” Where is Khoa wrong?'),
            figure: { svg: picWormYard, alt: q('Con giun đất trên sân xi măng khô dưới nắng, kèm dấu hỏi.', 'An earthworm on dry concrete in the sun with a question mark.') },
            options: [
              { text: q('Nắng làm da giun khô nên O₂ khó vào cơ thể', 'Sun dries its skin, so O₂ can hardly get into the body'), correct: true,
                feedback: q('Đúng. Không khí nhiều mà da khô thì O₂ vẫn khó đi qua.', 'Right. Even with plenty of air, O₂ can hardly cross dry skin.') },
              { text: q('Sân nắng có ít O₂ hơn hẳn trong lòng đất ẩm', 'A sunny yard has far less O₂ than the damp soil below'),
                feedback: q('Trên sân không thiếu O₂. Con xem da giun thay đổi ra sao.', 'The yard is not short of O₂. Look at what happens to the skin.') },
              { text: q('Giun cần ngập trong nước để thở được bằng mang', 'The worm must be under water to breathe with its gills'),
                feedback: q('Giun đất không có mang, giun trao đổi khí qua da.', 'Earthworms have no gills; they exchange gases through the skin.') }
            ],
            explain: q('Trao đổi khí qua da cần da ẩm. Gặp giun trên sân nắng, con nhờ người lớn đưa giun về đất ẩm rồi rửa tay.', 'Gas exchange through skin needs moist skin. If you find a worm on a hot yard, ask an adult to move it to damp soil, then wash your hands.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu ruột non ngừng hấp thụ chất dinh dưỡng vào máu thì điều gì xảy ra trước tiên?',
              'If the small intestine stopped absorbing nutrients into the blood, what would happen first?'),
            options: [
              { text: q('Tế bào thiếu chất dinh dưỡng dù cơ thể vẫn ăn đủ', 'Body cells run short of nutrients even though food is eaten'), correct: true,
                feedback: q('Đúng. Ăn và tiêu hoá vẫn xong, nhưng chất không qua được máu thì không tới tế bào.', 'Right. Eating and digestion still work, but if nothing crosses into the blood it never reaches the cells.') },
              { text: q('Phổi ngừng thải CO₂ vì khí CO₂ đi theo thức ăn', 'The lungs stop releasing CO₂ because CO₂ moves with food'),
                feedback: q('CO₂ do tế bào tạo ra và đi theo máu tới phổi, không đi theo thức ăn.', 'Cells make the CO₂ and the blood takes it to the lungs; it does not travel with food.') },
              { text: q('Thận tăng lọc máu để tự tạo thêm chất dinh dưỡng bù', 'The kidneys filter blood faster to make extra nutrients back'),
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
            prompt: q('Mức tham khảo: khoảng **40 mL nước/kg** mỗi ngày (Viện Dinh dưỡng Quốc gia, 2012). Một học sinh giả sử nặng 40 kg cần bao nhiêu mL nước một ngày, kể cả trong thức ăn?', 'Reference: about **40 mL of water per kg** a day (National Institute of Nutrition, 2012). How many mL of water does an assumed 40 kg student need a day, counting water in food?'),
            unit: q('mL', 'mL'),
            answer: 1600,
            wrongFeedback: q('Lấy số mL cho 1 kg nhân với số kg.', 'Multiply the mL for 1 kg by the number of kg.'),
            commonErrors: [
              { value: 80, feedback: q('Con cộng 40 + 40. Đây là 40 mL **cho mỗi** kg nên phải nhân.', 'You added 40 + 40. It is 40 mL **for each** kg, so multiply.') },
              { value: 400, feedback: q('Con xem lại số chữ số 0 khi nhân hai số tròn chục.', 'Check the zeros when multiplying two tens.') },
              { value: 16, feedback: q('Con thiếu hai chữ số 0. Nhân 4 × 4 rồi thêm số 0 của cả hai thừa số.', 'Two zeros are missing. Multiply 4 × 4, then add the zeros of both numbers.') }
            ],
            explain: q('40 × 40 = 1 600 mL, tức 1,6 L. Canh và trái cây cũng góp một phần. Trời nóng hay vận động nhiều thì cần thêm.', '40 × 40 = 1 600 mL, that is 1.6 L. Soup and fruit supply part of it. Hot days and exercise call for more.') }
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
            prompt: q('Than cháy trong phòng kín sinh ra khí CO không màu, không mùi. CO bám vào hồng cầu, chiếm chỗ của O₂. Vì sao người trong phòng có thể ngất dù vẫn đang thở?', 'Charcoal burning in a closed room makes CO, a gas with no colour or smell. CO sticks to red blood cells and takes the place of O₂. Why can people faint while still breathing?'),
            options: [
              { text: q('Máu chở được ít O₂ nên tế bào bị thiếu O₂', 'Blood carries little O₂, so the cells run short'), correct: true,
                feedback: q('Đúng. Phổi vẫn hít vào nhưng hồng cầu không còn đủ chỗ cho O₂.', 'Right. The lungs still draw in air, but the red cells have little room left for O₂.') },
              { text: q('Phòng chỉ còn toàn CO nên phổi hết O₂ để lấy', 'Only CO is left in the room, so lungs find no O₂'),
                feedback: q('Trong phòng vẫn còn O₂ và người đó vẫn hít vào. Trục trặc nằm ở máu.', 'There is still O₂ in the room and people still breathe it in. The trouble is in the blood.') },
              { text: q('Phòng quá ấm nên tế bào ngừng dùng O₂ lại', 'The room is too warm, so cells stop using O₂'),
                feedback: q('Tế bào lúc nào cũng cần O₂, kể cả khi ngủ trong phòng ấm.', 'Cells always need O₂, even asleep in a warm room.') }
            ],
            explain: q('Không bao giờ đốt than, củi trong phòng kín. Thấy chóng mặt, con ra ngay chỗ thoáng, gọi người lớn và 115; không một mình quay vào phòng để cứu.', 'Never burn charcoal or wood in a closed room. If you feel dizzy, get out into fresh air at once, call an adult and 115, and never go back in alone to rescue anyone.') },

          { id: 'a-sweat', type: 'mcq', kind: 'real-world',
            prompt: q('Sau buổi đá bóng, áo con ướt đẫm mồ hôi và con khát nước. Việc nào hợp lý nhất?',
              'After football your shirt is soaked with sweat and you are thirsty. What is the best thing to do?'),
            options: [
              { text: q('Uống nước từng ngụm, vì nước mất theo mồ hôi phải được bù vào máu', 'Drink water in sips, so water lost in sweat is replaced in the blood'), correct: true,
                feedback: q('Đúng. Nước vào miệng, được hấp thụ vào mạch máu rồi mới tới tế bào. Mồ hôi ra bao nhiêu thì bù bấy nhiêu.', 'Right. Water enters at the mouth, is absorbed into the vessels and only then reaches the cells. Sweat out means water back in.') },
              { text: q('Nhịn uống tới bữa sau, vì uống nhiều một lúc sẽ làm thận phải lọc mệt', 'Wait until the next meal, because drinking right away will tire the kidneys'),
                feedback: q('Thận cần nước để lọc máu. Nhịn uống thì nước tiểu đặc hơn và cơ thể thiếu nước.', 'The kidney needs water to filter blood. Without a drink the urine gets thicker and the body runs short.') },
              { text: q('Lau hết mồ hôi bằng khăn khô là cơ thể không còn mất nước', 'Wipe all the sweat off with a dry towel to stop water loss'),
                feedback: q('Lau mồ hôi chỉ làm mát bên ngoài. Nước đã ra khỏi cơ thể rồi, phải uống vào mới bù được.', 'Wiping sweat only cools the skin. That water is gone; only drinking puts it back.') }
            ],
            explain: q('Nước luôn có đường ra (nước tiểu, mồ hôi) nên phải có đường vào mỗi ngày.', 'Water always has a way out (urine, sweat), so it needs a way in every day.') },

          { id: 'a-hygiene', type: 'mcq', kind: 'real-world',
            prompt: q('Ở bếp ăn của trường, cô dặn: “Ăn chín, uống sôi, rửa tay trước khi ăn.” Thói quen này chủ yếu giúp tránh điều gì?',
              'In the school kitchen the cook says: "Eat cooked food, drink boiled water, wash your hands before eating." What do these habits mainly protect you from?'),
            options: [
              { text: q('Vi khuẩn, giun sán theo thức ăn và nước vào ống tiêu hoá', 'Bacteria and worms entering the gut with food and water'), correct: true,
                feedback: q('Đúng. Nấu chín, đun sôi diệt vi khuẩn và trứng giun sán; rửa tay bỏ mầm bệnh trước khi chúng theo thức ăn vào miệng.', 'Right. Cooking and boiling kill bacteria and worm eggs; washing hands removes germs before they ride the food into the mouth.') },
              { text: q('Giúp ruột non hấp thụ gấp đôi lượng chất dinh dưỡng bữa ăn', 'Helping the small intestine absorb twice the meal nutrients'),
                feedback: q('Nấu chín không làm ruột hấp thụ gấp đôi. Lợi ích chính là diệt mầm bệnh có trong thức ăn, nước uống.', 'Cooking does not double what the gut absorbs. The main gain is killing the germs in food and water.') },
              { text: q('Chỉ để tay sạch, vì mầm bệnh không qua miệng vào ruột', 'Only keeping hands tidy, as germs stay out of the gut'),
                feedback: q('Miệng chính là cửa vào của ống tiêu hoá: vi khuẩn, trứng giun trên tay hay trong nước lã theo thức ăn vào ruột.', 'The mouth is the very door of the gut: bacteria and worm eggs on hands or in unboiled water ride the food into the intestine.') }
            ],
            explain: q('Vi khuẩn trong thức ăn ôi thiu, giun sán kí sinh trong ruột gây hại cho ống tiêu hoá và lấy bớt chất dinh dưỡng; giữ vệ sinh là chặn chúng ngay từ cửa vào.',
              'Bacteria in spoiled food and worms living in the gut harm the digestive tract and steal some nutrients; hygiene stops them right at the door.') },

          { id: 'a-plasma', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn An có ít hồng cầu hơn bình thường, phổi vẫn khoẻ, chạy một chút là mệt. Hà nói: “An chỉ cần thở sâu hơn là tế bào đủ O₂.” Hà sai ở đâu?', 'An has fewer red blood cells than normal but healthy lungs, and tires after a short run. Ha says: “An only needs to breathe deeper for cells to get enough O₂.” Where is Ha wrong?'),
            options: [
              { text: q('Thở sâu thêm khí cho phổi, không thêm hồng cầu để chở', 'Deep breaths bring more air, not more red cells to carry O₂'), correct: true,
                feedback: q('Đúng. Khí vào phổi nhiều hơn, nhưng vẫn thiếu hồng cầu để chở O₂ đi.', 'Right. More air reaches the lungs, but there are still too few red cells to carry the O₂.') },
              { text: q('Ít hồng cầu thì phổi cũng không hút thêm được khí', 'With few red cells, the lungs cannot draw in more air'),
                feedback: q('Phổi của An vẫn khoẻ và hít vào bình thường.', 'An’s lungs are healthy and draw in air normally.') },
              { text: q('Thở sâu thì O₂ xuống dạ dày nhiều hơn là vào phổi', 'Deep breaths send more O₂ to the stomach than the lungs'),
                feedback: q('Khí hít vào theo khí quản xuống phổi, không xuống dạ dày.', 'Air goes down the trachea to the lungs, not to the stomach.') }
            ],
            explain: q('Hồng cầu chở phần lớn O₂ trong máu. Người hay mệt như An cần đi khám, không tự uống thuốc.', 'Red cells carry most of the O₂ in blood. Someone who tires like An should see a doctor, not take medicine on their own.') },

          { id: 'a-connect', type: 'mcq', kind: 'connect',
            figure: {
              svg: '<svg viewBox="0 0 400 268" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="268" rx="16" fill="#f8fafc"/><path d="M62,18 L70,86 L110,86 L118,18 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M65,40 L70,86 L110,86 L115,40 Z" fill="#7dd3fc"/><g class="bi-svg"><text class="vi" x="90" y="112" text-anchor="middle" font-size="22" font-weight="700" fill="#0369a1">Nước glucose</text><text class="en" x="90" y="137" text-anchor="middle" font-size="18" fill="#0369a1">Glucose drink</text></g><path d="M44,178 Q48,212 78,212 L102,212 Q132,212 136,178 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M44,178 Q66,150 90,154 Q116,150 136,178 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><g class="bi-svg"><text class="vi" x="90" y="234" text-anchor="middle" font-size="22" font-weight="700" fill="#c2410c">Cơm</text><text class="en" x="90" y="259" text-anchor="middle" font-size="18" fill="#c2410c">Rice</text></g><line x1="132" y1="58" x2="252.6" y2="102.5" stroke="#475569" stroke-width="4" stroke-linecap="round"/><polygon points="262,106 250.5,108.2 254.7,96.9" fill="#475569"/><line x1="148" y1="192" x2="252.3" y2="164.5" stroke="#475569" stroke-width="4" stroke-linecap="round"/><polygon points="262,162 253.9,170.3 250.8,158.7" fill="#475569"/><ellipse cx="324" cy="134" rx="68" ry="44" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><g class="bi-svg"><text class="vi" x="324" y="130" text-anchor="middle" font-size="22" font-weight="700" fill="#991b1b">Tế bào cơ</text><text class="en" x="324" y="155" text-anchor="middle" font-size="18" fill="#991b1b">Muscle cell</text></g><circle cx="324" cy="50" r="20" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/><text x="324" y="58" text-anchor="middle" font-size="24" font-weight="700" fill="#ea580c">?</text></svg>',
              alt: q('Cốc nước glucose và bát cơm cùng chỉ tới tế bào cơ, kèm dấu hỏi.', 'A glucose drink and a bowl of rice both pointing to a muscle cell, with a question mark.')
            },
            prompt: q('Ở bài Hô hấp tế bào, tế bào cần glucose và O₂. Giữa chặng đua, vận động viên uống nước có glucose thay vì ăn cơm. Vì sao glucose tới tế bào cơ nhanh hơn?', 'In the Cellular Respiration lesson, cells need glucose and O₂. Mid-race, an athlete drinks a glucose drink instead of eating rice. Why does the glucose reach muscle cells sooner?'),
            options: [
              { text: q('Glucose là chất đơn giản, vào máu ở ruột non được ngay', 'It is already simple and enters blood in the small intestine'), correct: true,
                feedback: q('Đúng. Cơm có tinh bột, phải tiêu hoá thành glucose rồi mới hấp thụ được.', 'Right. Rice has starch, which must be digested into glucose before it is absorbed.') },
              { text: q('Glucose đi thẳng từ dạ dày vào cơ, không qua máu', 'It goes straight from stomach to muscle, not via the blood'),
                feedback: q('Chất nào tới tế bào cơ cũng phải nhờ máu chở.', 'Anything that reaches muscle cells must be carried by the blood.') },
              { text: q('Glucose theo khí hít vào phổi nên tới cơ nhanh hơn', 'It travels with air into the lungs, so it arrives sooner'),
                feedback: q('Đồ uống xuống ống tiêu hoá, không vào phổi.', 'Drinks go down the gut, not into the lungs.') }
            ],
            explain: q('Tiêu hoá biến thức ăn thành chất đơn giản. Chất đã đơn giản sẵn thì bỏ qua được bước này.', 'Digestion turns food into simple substances. One that is already simple skips that step.') }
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
            back: q('Vào chủ yếu qua thức ăn và nước uống, được hấp thụ nhiều nhất ở ruột non, rồi vào mạch máu tới tế bào. Ra chủ yếu qua nước tiểu và mồ hôi. (Sách giáo khoa ghi ruột già hấp thụ nhiều nhất.)',
              'In mainly with food and drink; most is absorbed in the small intestine, then it enters the vessels and reaches the cells. Out mainly as urine and sweat. (The textbook says the large intestine takes the most.)') },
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
   "svg": "<svg viewBox=\"0 0 400 262\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"262\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"106\" cy=\"34\" r=\"15\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M102,54 L88,104\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M100,62 L124,82 L140,64 M98,62 L74,78 L62,98\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M88,106 L116,126 L106,162 M86,106 L68,136 L34,140\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"290\" cy=\"74\" r=\"50\" fill=\"#ef4444\" stroke=\"#7f1d1d\" stroke-width=\"3\"/><circle cx=\"290\" cy=\"74\" r=\"28\" fill=\"#f87171\"/><text x=\"290\" y=\"88\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" fill=\"#ffffff\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"90\" y=\"216\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Đang chạy</text><text class=\"en\" x=\"90\" y=\"241\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Running</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"290\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Hồng cầu</text><text class=\"en\" x=\"290\" y=\"181\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Red blood cell</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"290\" y=\"216\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0f766e\">vừa rời phổi</text><text class=\"en\" x=\"290\" y=\"241\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0f766e\">just left the lungs</text></g></svg>",
   "alt": {
    "vi": "Bóng một bạn đang chạy, một hồng cầu phóng to kèm dấu hỏi về đường đi tiếp.",
    "en": "A running child in outline with one enlarged red cell and a question mark about its route."
   }
  },
  "p-flow": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"200\" cy=\"116\" rx=\"62\" ry=\"46\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"68\" r=\"18\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"20\" y1=\"116\" x2=\"120\" y2=\"116\" stroke=\"#16a34a\" stroke-width=\"5\"/><polygon points=\"132,116 120,121 120,111.1\" fill=\"#16a34a\"/><line x1=\"268\" y1=\"116\" x2=\"368\" y2=\"116\" stroke=\"#ea580c\" stroke-width=\"5\"/><polygon points=\"380,116 368,121 368,111.1\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"76\" y=\"68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#15803d\">Đi vào</text><text class=\"en\" x=\"76\" y=\"93\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Input</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"324\" y=\"68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">Đi ra</text><text class=\"en\" x=\"324\" y=\"93\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Output</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e3a8a\">Cơ thể</text><text class=\"en\" x=\"200\" y=\"139\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e3a8a\">Human body</text></g><text x=\"76\" y=\"164\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#15803d\">?</text><text x=\"324\" y=\"164\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Cơ thể người ở giữa có mũi tên xanh đi vào và mũi tên cam đi ra.",
    "en": "A human body in the centre with a green input arrow on the left and an orange output arrow on the right."
   }
  },
  "p-fish": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"16\" width=\"178\" height=\"136\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><rect x=\"208\" y=\"16\" width=\"178\" height=\"136\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"103\" y=\"48\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#0369a1\">24 °C</text><text x=\"297\" y=\"48\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#c2410c\">32 °C</text><ellipse cx=\"96\" cy=\"104\" rx=\"40\" ry=\"19\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"2\"/><path d=\"M133,104 L156,89 L156,119 Z\" fill=\"#f97316\" stroke=\"#c2410c\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"72\" cy=\"99\" r=\"3.5\" fill=\"#1e293b\"/><path d=\"M86,93 Q93,104 86,115\" fill=\"none\" stroke=\"#9a3412\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"290\" cy=\"104\" rx=\"40\" ry=\"19\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"2\"/><path d=\"M327,104 L350,89 L350,119 Z\" fill=\"#f97316\" stroke=\"#c2410c\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"266\" cy=\"99\" r=\"3.5\" fill=\"#1e293b\"/><path d=\"M280,93 Q287,104 280,115\" fill=\"none\" stroke=\"#9a3412\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Nước mát</text><text class=\"en\" x=\"103\" y=\"209\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Cooler water</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">Nước ấm</text><text class=\"en\" x=\"297\" y=\"209\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Warmer water</text></g><text x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Hai bể cá rô phi, một bể 24 °C và một bể 32 °C, kèm dấu hỏi.",
    "en": "Two tilapia tanks, one at 24 °C and one at 32 °C, with a question mark."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"240\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"56\" width=\"110\" height=\"76\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><rect x=\"138\" y=\"56\" width=\"124\" height=\"76\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"282\" y=\"56\" width=\"110\" height=\"76\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"118\" y1=\"94\" x2=\"130\" y2=\"94\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"137,94 130,98 130,90\" fill=\"#64748b\"/><line x1=\"262\" y1=\"94\" x2=\"274\" y2=\"94\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"281,94 274,98 274,90\" fill=\"#64748b\"/><line x1=\"120\" y1=\"78\" x2=\"136\" y2=\"110\" stroke=\"#dc2626\" stroke-width=\"4\"/><line x1=\"136\" y1=\"78\" x2=\"120\" y2=\"110\" stroke=\"#dc2626\" stroke-width=\"4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"63\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">Ruột non</text><text class=\"en\" x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">Intestine</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Mạch máu</text><text class=\"en\" x=\"200\" y=\"113\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Blood</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"337\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Tế bào</text><text class=\"en\" x=\"337\" y=\"113\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Cell</text></g><circle cx=\"337\" cy=\"184\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"337\" y=\"192\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Sơ đồ ruột non sang máu tới tế bào, gạch chéo đỏ chỗ hấp thụ, dấu hỏi.",
    "en": "Diagram from small intestine to blood to cell with a red X at absorption and a question mark at the cell."
   }
  },
  "p-water": {
   "svg": "<svg viewBox=\"0 0 400 232\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"232\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"42\" width=\"46\" height=\"92\" rx=\"10\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><rect x=\"36\" y=\"28\" width=\"22\" height=\"14\" rx=\"3\" fill=\"#0284c7\"/><line x1=\"34\" y1=\"68\" x2=\"50\" y2=\"68\" stroke=\"#0369a1\" stroke-width=\"2\"/><line x1=\"34\" y1=\"92\" x2=\"56\" y2=\"92\" stroke=\"#0369a1\" stroke-width=\"2\"/><line x1=\"34\" y1=\"116\" x2=\"50\" y2=\"116\" stroke=\"#0369a1\" stroke-width=\"2\"/><rect x=\"84\" y=\"16\" width=\"190\" height=\"60\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"179\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">40 mL / 1 kg</text><rect x=\"122\" y=\"84\" width=\"114\" height=\"44\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"179\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">? mL</text><circle cx=\"330\" cy=\"44\" r=\"15\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"315\" y=\"63\" width=\"30\" height=\"40\" rx=\"8\" fill=\"#3b82f6\"/><line x1=\"323\" y1=\"103\" x2=\"323\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"337\" y1=\"103\" x2=\"337\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"296\" y=\"128\" width=\"68\" height=\"14\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"14\" y=\"158\" width=\"116\" height=\"60\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"72\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Miệng</text><text class=\"en\" x=\"72\" y=\"209\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Mouth</text></g><rect x=\"142\" y=\"158\" width=\"116\" height=\"60\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Ruột</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Intestine</text></g><rect x=\"270\" y=\"158\" width=\"116\" height=\"60\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Thận</text><text class=\"en\" x=\"328\" y=\"209\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Kidneys</text></g></svg>",
   "alt": {
    "vi": "Chai nước 40 mL trên 1 kg, học sinh trên cân kèm ? mL và ba cơ quan miệng, ruột, thận.",
    "en": "Water bottle at 40 mL per 1 kg, student on scale with ? mL, and mouth, intestine, kidneys chips."
   }
  },
  "a-coal": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"224\" height=\"204\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2.5\"/><rect x=\"30\" y=\"34\" width=\"52\" height=\"44\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"56\" y1=\"34\" x2=\"56\" y2=\"78\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"30\" y1=\"56\" x2=\"82\" y2=\"56\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"104,166 176,166 166,202 114,202\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"122\" cy=\"160\" r=\"8\" fill=\"#ef4444\"/><circle cx=\"140\" cy=\"156\" r=\"9\" fill=\"#f97316\"/><circle cx=\"158\" cy=\"160\" r=\"8\" fill=\"#ef4444\"/><path d=\"M128,144 Q120,122 134,104\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M148,140 Q158,120 144,100\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><polygon points=\"198,32 224,78 172,78\" fill=\"#fef08a\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"198\" y=\"71\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">!</text><g class=\"bi-svg\"><text class=\"vi\" x=\"67\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#334155\">Cửa kín</text><text class=\"en\" x=\"67\" y=\"143\" text-anchor=\"middle\" font-size=\"18\" fill=\"#334155\">Closed</text></g><circle cx=\"318\" cy=\"60\" r=\"26\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"318\" y=\"68\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"318\" y=\"132\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Vẫn thở</text><text class=\"en\" x=\"318\" y=\"157\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Still breathing</text></g></svg>",
   "alt": {
    "vi": "Phòng đóng kín có chậu than đang cháy kèm biển cảnh báo và dấu hỏi.",
    "en": "A closed room with a burning charcoal brazier, a warning sign and a question mark."
   }
  }
 },
 "cards": {
  "three-stages": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"50\" width=\"114\" height=\"120\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"138\" y=\"50\" width=\"124\" height=\"120\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"276\" y=\"50\" width=\"114\" height=\"120\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><line x1=\"124\" y1=\"110\" x2=\"132\" y2=\"110\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"138,110 131,114 131,106\" fill=\"#334155\"/><line x1=\"262\" y1=\"110\" x2=\"270\" y2=\"110\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"276,110 269,114 269,106\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"67\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Ăn vào</text><text class=\"en\" x=\"67\" y=\"127\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Eat</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Hấp thụ</text><text class=\"en\" x=\"200\" y=\"127\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Absorb</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"333\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">Thải ra</text><text class=\"en\" x=\"333\" y=\"127\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">Remove</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ 3 giai đoạn con đường thức ăn ở động vật: ăn vào, hấp thụ vào máu và thải cặn bã ra ngoài.",
    "en": "Three-stage food road diagram in animals: eat, absorb into blood, and excrete residue."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Ông của Bình có phổi khoẻ nhưng tim đập yếu, leo cầu thang là mệt. Bình hỏi: “Phổi vẫn tốt, sao ông vẫn mệt?” Con giải thích cho Bình.",
   "en": "Binh’s grandfather has healthy lungs but a weak heart, and climbing stairs tires him. Binh asks: “His lungs are fine, so why is he tired?” Explain it to Binh."
  },
  "points": [
   {
    "vi": "Ở phổi, O₂ khuếch tán từ phế nang vào máu.",
    "en": "In the lungs, O₂ diffuses from the alveoli into the blood."
   },
   {
    "vi": "Tim yếu bơm máu chậm nên O₂ tới tế bào cơ ít hơn mức cần.",
    "en": "A weak heart pumps blood slowly, so less O₂ reaches the muscle cells than they need."
   },
   {
    "vi": "Máu về phổi chậm nên CO₂ từ tế bào cũng được thải ra chậm.",
    "en": "Blood returns to the lungs slowly, so CO₂ from the cells also leaves slowly."
   }
  ],
  "model": {
   "vi": "Phổi của ông vẫn đưa O₂ vào máu, nhưng tim yếu nên máu chở O₂ tới cơ chân chậm. Khi leo cầu thang, cơ cần nhiều O₂ hơn mà không đủ. CO₂ cũng theo máu về phổi chậm hơn. Vì vậy ông mệt. Ông nên nghỉ và đi khám theo lời bác sĩ.",
   "en": "His lungs still pass O₂ into the blood, but the weak heart moves it slowly to the leg muscles. On the stairs the muscles need more O₂ than they get. CO₂ also returns to the lungs more slowly. So he gets tired. He should rest and follow the doctor’s advice."
  },
  "explain": {
   "vi": "Trao đổi khí cần cả phổi lẫn tim: phổi đưa O₂ vào máu, tim bơm máu tới tế bào. Một khâu yếu là tế bào thiếu O₂.",
   "en": "Gas exchange needs both lungs and heart: lungs pass O₂ into blood, the heart pumps it to the cells. One weak link leaves cells short of O₂."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M100,216 V194 H128 V170 H156 V146 H184 V122 H214 V216 Z\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"56\" cy=\"92\" r=\"15\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M42,88 Q46,74 58,76 Q70,78 70,88\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M56,116 L55,158\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M58,118 L82,144\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M52,166 L46,212 M58,166 L64,212\" fill=\"none\" stroke=\"#334155\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"83\" y1=\"142\" x2=\"86\" y2=\"214\" stroke=\"#92400e\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"150\" cy=\"56\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"150\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"236\" y=\"16\" width=\"150\" height=\"60\" rx=\"10\" fill=\"#ffffff\" stroke=\"#0d9488\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"311\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0f766e\">Phổi</text><text class=\"en\" x=\"311\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0f766e\">Lungs</text></g><rect x=\"236\" y=\"88\" width=\"150\" height=\"60\" rx=\"10\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"311\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Tim</text><text class=\"en\" x=\"311\" y=\"139\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Heart</text></g><rect x=\"236\" y=\"160\" width=\"150\" height=\"60\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"311\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Tế bào cơ</text><text class=\"en\" x=\"311\" y=\"211\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Muscle cells</text></g></svg>",
   "alt": {
    "vi": "Một ông cụ đứng ở chân cầu thang, ba thẻ phổi, tim, tế bào cơ và dấu hỏi.",
    "en": "An old man at the foot of some stairs with three cards, lungs, heart and muscle cells, and a question mark."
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
   "vi": "Một con cá bơi dưới nước, nhìn từ bên cạnh.",
   "en": "A fish swimming underwater, seen from the side."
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
