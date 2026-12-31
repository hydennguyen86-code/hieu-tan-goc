/* Lesson c8-banana-blossom — "Hoa chuối bào ra là thâm đen: sao thả ngay vào nước chanh thì vẫn trắng?"
 * Extension lesson on reaction rate and catalysts (Grade 8 Chemistry).
 *
 * Sources (read 2026-12-31):
 * - Kaewjumpol et al. 2021, Horticulturae, https://www.mdpi.com/2311-7524/7/10/373 [trích]:
 *   cut banana blossom browns via enzyme; phenol and enzyme sit in separate cell compartments
 *   until cut; enzyme peaks near pH 7 and weakens sharply below pH 3; acids cut enzyme activity
 *   by 75–90%; tamarind water is also used.
 * - Moon et al. 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7355983/ [trích]:
 *   cutting or bruising lets phenol and enzyme meet oxygen; heating, blocking oxygen, chilling
 *   and adding acid all slow browning; black tea, raisins and cocoa rely on browning.
 * - Shrestha et al. 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7022590/ [trích]:
 *   vitamin C turns the colourless intermediate back, temporarily as vitamin C is used up;
 *   apple cultivars differ in browning speed.
 * - Wakayama 1995, https://doi.org/10.1021/bk-1995-0600.ch020 [trích]:
 *   apple enzyme peaks around 30 °C and drops steeply below 10 °C and above 50 °C; cultivars
 *   carry different enzyme levels.
 * - VnExpress 25/8/2023, https://vnexpress.net/doi-song-cooking-meo-thai-ngam-hoa-chuoi-khong-bi-tham-4646072.html [trích]:
 *   slicing straight into water with repeated rinses, or cold water with lemon juice; shreds still
 *   yellow slightly if left long.
 * - General kitchen knowledge: boiled potato browns slower than raw, tight cling wrap slows
 *   browning, bruised apple browns under intact skin, orange slices barely brown.
 * - Numbers marked "giả sử" (suppose) are constructed practice figures, not measurements.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|g|phút|giờ|ngày|câu|lát|cách|ngăn)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|g|min|minutes?|hours?|days?|cases?|slices?|ways?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var S = KL.svg, card = S.card, D = KL.widgets['c8-banana-blossom/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706',
    LEMON = '#facc15', LEMON_RING = '#ca8a04', FLESH = '#fef9c3', BROWN = '#92400e', BROWN_DARK = '#451a03';

  function lab(x, y, vi, en, opts) {
    var o = opts || {};
    return S.t(x, y, nbVi(vi), nbEn(en), {
      size: o.size || 22, weight: o.weight || 700, fill: o.fill || INK, anchor: o.anchor || 'middle'
    });
  }
  function same(x, y, s, opts) { return lab(x, y, s, s, opts); }

  /* ---------- Lesson figures (Rule 91: labels strictly OUTSIDE rects, card height >= y + 40) ---------- */
  function figHook() {
    return card(
      D.rect(16, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.blossomBud(56, 84, 0.72) + D.blossomShreds(134, 90, 1.0, true) +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.waterBasin(301, 90, 1.2, { lemon: true, shreds: true }) +
      same(200, 96, '?', { size: 32, weight: 800, fill: RED }) +
      lab(100, 194, 'để rổ khô', 'dry basket', { fill: BROWN_DARK }) +
      lab(300, 194, 'nước chanh', 'lemon water', { fill: BLUE }),
      236
    );
  }

  function figCells() {
    return card(
      D.rect(16, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.cellBox(38, 46, 122, 76, false) +
      S.arrow(188, 86, 212, 86, RED, 3.6) +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.cellBox(240, 46, 122, 76, true) +
      lab(100, 194, 'ngăn riêng', 'two rooms', { fill: INK }) +
      lab(300, 194, 'rách: trộn', 'torn: mixed', { fill: RED }),
      236
    );
  }

  function figBlade() {
    return card(
      D.rect(16, 18, 368, 136, '#ffffff', LINE, 2, 10) +
      D.cellBox(42, 62, 118, 76, false) +
      D.poly('164,26 228,20 228,42 174,42', '#cbd5e1', LINE, 1.6) +
      S.arrow(196, 46, 196, 74, RED, 3.6) +
      D.cellBox(236, 62, 118, 76, true) +
      lab(200, 194, 'dao rạch tế bào', 'blade tears cells', { fill: RED }),
      236
    );
  }

  function figReaction() {
    return card(
      D.rect(16, 20, 108, 116, '#f3e8ff', '#7c3aed', 2, 10) +
      D.dot(54, 78, 11, '#7c3aed') + D.dot(86, 78, 11, SURF) +
      S.arrow(130, 78, 160, 78, '#0d9488', 4.2) +
      D.rect(166, 20, 76, 116, '#fef9c3', AMBER, 2, 10) +
      D.dot(204, 78, 12, AMBER) +
      S.arrow(248, 78, 278, 78, BROWN, 4.2) +
      D.rect(284, 20, 100, 116, '#fef2f2', BROWN, 2, 10) +
      D.dot(334, 78, 16, BROWN) +
      lab(200, 186, 'phenol + khí → chất nâu', 'phenol + air → brown', { fill: BROWN_DARK }),
      228
    );
  }

  function figPhDrop() {
    return card(
      D.rect(16, 18, 166, 136, '#dcfce7', GREEN, 2, 10) +
      D.appleSlice(99, 76, 1.05, 2) +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.lemonSlice(301, 86, 1.45) +
      lab(100, 194, 'pH 7: mạnh', 'pH 7: peak', { fill: BROWN_DARK }) +
      lab(300, 194, 'pH < 3: yếu', 'pH < 3: weak', { fill: BLUE }),
      236
    );
  }

  function figAcidDrop() {
    return card(
      D.rect(16, 18, 368, 136, '#ffffff', LINE, 2, 10) +
      D.waterBasin(136, 90, 1.3, { lemon: true, shreds: true }) +
      S.arrow(236, 86, 272, 86, BLUE, 4.2) +
      D.appleSlice(324, 78, 1.0, 0) +
      lab(200, 194, 'acid giảm 75–90%', 'acid cuts 75–90%', { fill: BLUE }),
      236
    );
  }

  function figVitC() {
    return card(
      D.rect(16, 18, 166, 136, '#fef9c3', AMBER, 2, 10) +
      D.lemonSlice(99, 86, 1.35) +
      S.arrow(188, 86, 212, 86, SLATE, 3.6) +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.appleSlice(301, 76, 1.0, 1) +
      lab(100, 194, 'có vitamin C', 'vitamin C', { fill: AMBER }) +
      lab(300, 194, 'dùng hết dần', 'runs out', { fill: SLATE }),
      236
    );
  }

  function figWater() {
    return card(
      D.rect(16, 18, 368, 136, '#ffffff', LINE, 2, 10) +
      D.waterBasin(200, 96, 1.45, { shreds: true }) +
      D.dot(166, 40, 5, SURF) + D.dot(200, 34, 5, SURF) + D.dot(234, 40, 5, SURF) +
      D.path('M138,56 H262', BLUE, 2.5, ' stroke-dasharray="5 4"') +
      lab(200, 194, 'ngập nước: ít khí', 'in water: less air', { fill: BLUE }),
      236
    );
  }

  function figTemp() {
    return card(
      D.rect(16, 18, 114, 132, SKY, SURF, 2, 10) +
      D.path('M73,54 V106 M47,80 H99 M55,62 L91,98 M91,62 L55,98', BLUE, 3, ' stroke-linecap="round"') +
      D.rect(143, 18, 114, 132, '#fef9c3', AMBER, 2, 10) +
      D.appleSlice(200, 74, 0.9, 2) +
      D.rect(270, 18, 114, 132, '#fef2f2', RED, 2, 10) +
      D.path('M312,106 Q306,80 316,56 M327,106 Q321,80 331,56 M342,106 Q336,80 346,56', RED, 3, ' stroke-linecap="round"') +
      lab(73, 192, '< 10 °C', '< 10 °C', { fill: BLUE }) +
      lab(200, 192, '30 °C', '30 °C', { fill: BROWN_DARK }) +
      lab(327, 192, '> 50 °C', '> 50 °C', { fill: RED }),
      234
    );
  }

  function figThin() {
    return card(
      D.rect(16, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.blossomBud(99, 84, 0.95) +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.blossomShreds(301, 86, 1.15, true) +
      lab(100, 194, 'miếng dày', 'thick piece', { fill: INK }) +
      lab(300, 194, 'bào mỏng', 'thin shreds', { fill: BROWN_DARK }),
      236
    );
  }

  function figUseful() {
    return card(
      D.rect(16, 18, 114, 132, '#ffffff', LINE, 2, 10) +
      D.oval(73, 78, 22, 12, BROWN_DARK, LINE, -20) + D.oval(82, 90, 18, 10, BROWN, LINE, 15) +
      D.rect(143, 18, 114, 132, '#ffffff', LINE, 2, 10) +
      D.dot(186, 76, 9, '#581c87', LINE) + D.dot(208, 74, 9, '#581c87', LINE) + D.dot(198, 92, 9, '#581c87', LINE) +
      D.rect(270, 18, 114, 132, '#ffffff', LINE, 2, 10) +
      D.oval(327, 82, 24, 15, BROWN, BROWN_DARK, -12) +
      lab(73, 192, 'chè đen', 'black tea', { fill: BROWN_DARK }) +
      lab(200, 192, 'nho khô', 'raisins', { fill: '#581c87' }) +
      lab(327, 192, 'ca cao', 'cocoa', { fill: BROWN_DARK }),
      234
    );
  }

  function figSummary() {
    return card(
      D.rect(16, 18, 168, 114, '#ffffff', LINE, 2, 10) +
      D.cellBox(38, 38, 124, 74, true) +
      D.rect(216, 18, 168, 114, '#ffffff', LINE, 2, 10) +
      D.waterBasin(300, 80, 1.05, { lemon: true, shreds: true }) +
      lab(100, 174, 'rách: gặp khí', 'torn: meets air', { fill: RED }) +
      lab(300, 174, 'chanh: chậm', 'lemon: slows', { fill: BLUE }) +
      lab(200, 226, 'nước, lạnh, độ mỏng', 'water, cold, area', { fill: INK }),
      268
    );
  }

  function figC1() {
    return card(
      D.rect(16, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.path('M34,92 L104,70 L112,96 L46,104 Z', '#94a3b8', 2, ' fill="#f8fafc" stroke-linejoin="round"') +
      D.rect(106, 72, 62, 22, '#334155', LINE, 2, 8) +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.plate(301, 106, 48, 14, '#f8fafc') + D.appleSlice(301, 88, 0.95, 2) +
      same(200, 96, '?', { size: 32, weight: 800, fill: RED }) +
      lab(100, 194, 'dao gốm', 'ceramic knife', { fill: INK }) +
      lab(300, 194, 'vẫn thâm', 'still browns', { fill: BROWN_DARK }),
      236
    );
  }

  function figC2() {
    return card(
      D.rect(16, 18, 164, 136, '#ffffff', LINE, 2, 10) +
      D.blossomBud(98, 86, 0.95) +
      S.arrow(186, 86, 214, 86, SURF, 4.2) +
      D.rect(220, 18, 164, 136, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
      same(302, 98, '?', { size: 38, weight: 800, fill: RED }) +
      lab(100, 194, 'sắp bào', 'to slice', { fill: INK }) +
      lab(300, 194, 'làm cách nào?', 'which way?', { fill: BLUE }),
      236
    );
  }

  function figP1() {
    return card(
      D.rect(16, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.blossomBud(60, 84, 0.62) + S.arrow(88, 86, 108, 86, SLATE, 3) +
      D.blossomShreds(142, 86, 0.85, false) +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.blossomShreds(262, 86, 0.85, false) + S.arrow(292, 86, 312, 86, BROWN, 3) +
      D.blossomShreds(346, 86, 0.85, true) +
      same(200, 96, '?', { size: 30, weight: 800, fill: RED }) +
      lab(100, 194, 'bào sợi', 'slicing', { fill: INK }) +
      lab(300, 194, 'ngả nâu', 'browning', { fill: BROWN_DARK }),
      236
    );
  }

  function figP2() {
    return card(
      D.rect(16, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.plate(99, 106, 48, 14, '#f8fafc') + D.appleSlice(99, 88, 0.95, 2) +
      S.arrow(188, 86, 212, 86, LEMON_RING, 4) +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.lemonSlice(268, 86, 1.05) +
      same(336, 98, '?', { size: 36, weight: 800, fill: RED }) +
      lab(100, 194, 'đã nâu rồi', 'already brown', { fill: BROWN_DARK }) +
      lab(300, 194, 'trắng lại?', 'turns pale?', { fill: RED }),
      236
    );
  }

  function figP3() {
    return card(
      D.rect(16, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.oval(99, 86, 36, 22, '#fef3c7', '#a16207') +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.oval(301, 94, 36, 22, '#fde68a', '#a16207') +
      D.path('M288,62 Q284,52 288,42 M301,62 Q297,52 301,42 M314,62 Q310,52 314,42', SLATE, 2.2) +
      same(200, 96, '?', { size: 32, weight: 800, fill: RED }) +
      lab(100, 194, 'khoai sống', 'raw potato', { fill: INK }) +
      lab(300, 194, 'đã luộc chín', 'boiled well', { fill: INK }),
      236
    );
  }

  function figP4() {
    return card(
      D.rect(8, 14, 186, 66, '#fef9c3', AMBER, 2, 10, ' class="p4-tile"') +
      lab(101, 40, 'cốt chanh 6%', '6% juice', { fill: AMBER }) +
      D.rect(206, 14, 186, 66, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
      lab(299, 40, '1 200 g thau', '1 200 g mix', { fill: BLUE }) +
      D.rect(8, 90, 186, 66, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
      lab(101, 116, 'acid 0,5%', '0.5% acid', { fill: SLATE }) +
      D.rect(206, 90, 186, 66, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
      same(299, 134, '?', { size: 34, weight: 800, fill: RED }) +
      lab(200, 204, 'cần bao nhiêu gam cốt chanh?', 'how many grams of juice?', { fill: RED }),
      246
    );
  }

  function figP5() {
    /* Strictly 5 empty numbered boxes only, zero hints */
    var xs = [44, 122, 200, 278, 356], b = '';
    xs.forEach(function (cx, i) {
      b += D.rect(cx - 27, 64, 54, 62, '#dbeafe', BLUE, 2.5, 10) +
        same(cx, 104, String(i + 1), { size: 26, weight: 800, fill: BLUE });
      if (i < 4) b += S.arrow(cx + 30, 95, xs[i + 1] - 30, 95, LINE, 3.5);
    });
    return card(b, 170);
  }

  function figP6() {
    /* Neutral 4-row table (same pattern as b8-mud-wasp figP6). No numbers from p4! */
    var rows = [
      ['A', 'rổ khô', 'dry', '4 phút', '4 min', '0'],
      ['B', 'nước lã', 'water', '25 phút', '25 min', '0'],
      ['C', 'chanh vừa', 'mild', '70 phút', '70 min', '2'],
      ['D', 'chanh đặc', 'strong', '130 phút', '130 min', '8']
    ];
    var s = lab(36, 28, 'Cách', 'Way', { fill: INK }) +
      lab(124, 28, 'Ngâm', 'Soak', { fill: BLUE }) +
      lab(260, 28, 'Trắng', 'Pale', { fill: AMBER }) +
      lab(358, 28, 'Chua', 'Sour', { fill: INK }) +
      D.path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += '<g class="way-row">' + D.rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(36, y0 + 37, r[0], { fill: BLUE, weight: 800 }) +
        lab(124, y0 + 24, r[1], r[2], { fill: INK }) +
        lab(260, y0 + 24, r[3], r[4], { fill: INK }) +
        same(358, y0 + 37, r[5], { fill: INK }) + '</g>';
    });
    return card(s + lab(200, 340, '≥ 45 phút, chua ≤ 3: ?', '≥ 45 min, sour ≤ 3: ?', { fill: RED }), 382);
  }

  function figA1() {
    return card(
      D.rect(16, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.plate(99, 104, 48, 14, '#f8fafc') + D.appleSlice(99, 86, 0.95, 2) +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.plate(301, 104, 48, 14, '#f8fafc') + D.appleSlice(301, 86, 0.95, 0) +
      D.oval(301, 90, 44, 24, 'none', SURF) +
      same(200, 96, '?', { size: 32, weight: 800, fill: RED }) +
      lab(100, 194, 'trần: 30 phút', 'bare: 30 min', { fill: BROWN_DARK }) +
      lab(300, 194, 'bọc màng kín', 'wrapped tight', { fill: BLUE }),
      236
    );
  }

  function figA2() {
    return card(
      D.rect(16, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.dot(99, 90, 28, RED, LINE) + S.arrow(99, 34, 99, 54, SLATE, 3) +
      S.arrow(188, 86, 212, 86, SLATE, 3.6) +
      D.rect(218, 18, 166, 136, '#ffffff', LINE, 2, 10) +
      D.appleSlice(301, 84, 1.05, 0, { bruised: true }) +
      lab(100, 194, 'rơi, vỏ kín', 'fell, intact', { fill: INK }) +
      lab(300, 194, 'vệt nâu: sao?', 'bruise: why?', { fill: RED }),
      236
    );
  }

  function figA3() {
    /* Neutral picture of a lightly browned slice at 20 min with "?" — no answer leaked */
    return card(
      D.rect(20, 18, 210, 136, '#ffffff', LINE, 2, 10) +
      D.plate(125, 104, 56, 16, '#f8fafc') +
      D.appleSlice(125, 86, 1.05, 1) +
      D.rect(246, 26, 136, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(314, 100, '?', { size: 38, weight: 800, fill: RED }) +
      lab(200, 194, 'nâu sau 20 phút: sao?', 'brown at 20 min: why?', { fill: BROWN_DARK }),
      236
    );
  }

  function figKP1() {
    return card(
      D.cellBox(36, 36, 136, 78, false) +
      S.arrow(180, 75, 216, 75, RED, 4) +
      D.cellBox(224, 36, 136, 78, true) +
      lab(200, 166, 'rách tế bào mới trộn', 'torn cells mix', { fill: INK }),
      210
    );
  }

  function figKP2() {
    return card(
      D.waterBasin(122, 82, 1.05, { lemon: true, shreds: true }) +
      D.lemonSlice(290, 76, 1.25) +
      lab(200, 166, 'chanh chỉ làm chậm', 'lemon slows only', { fill: BLUE }),
      210
    );
  }

  function figKP3() {
    return card(
      D.waterBasin(76, 82, 0.78, {}) +
      D.path('M200,50 V100 M175,75 H225 M183,58 L217,92 M217,58 L183,92', BLUE, 3, ' stroke-linecap="round"') +
      D.blossomShreds(326, 80, 0.9, false) +
      lab(200, 166, 'khí, nhiệt, bề mặt', 'air, heat, area', { fill: INK }),
      210
    );
  }

  function figKP4() {
    return card(
      D.rect(24, 24, 152, 100, '#ffffff', LINE, 2, 10) +
      D.blossomShreds(100, 74, 0.92, false) +
      D.rect(224, 24, 152, 100, '#ffffff', LINE, 2, 10) +
      D.blossomShreds(300, 74, 0.92, true) +
      lab(100, 166, 'bào: vật lí', 'slice: phys.', { fill: BLUE }) +
      lab(300, 166, 'nâu: hoá học', 'brown: chem.', { fill: BROWN_DARK }),
      210
    );
  }

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'c8-banana-blossom',
    version: 1,
    minutes: 30,
    subject: 'chemistry',
    grade: 8,
    title: q(
      'Hoa chuối bào ra là thâm đen: sao thả ngay vào nước chanh thì vẫn trắng?',
      'Sliced banana blossom turns dark: why does it stay pale if dropped straight into lemon water?'
    ),
    summary: q(
      'Bài mở rộng tốc độ phản ứng: vì sao hoa chuối vừa cắt đã nâu và chanh làm chậm?',
      'Reaction rate extension: why cut banana blossom browns and how lemon slows it.'
    ),
    terms: [
      q('phenol', 'phenol'),
      q('enzyme', 'enzyme'),
      q('chất xúc tác', 'catalyst'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('diện tích tiếp xúc', 'surface area'),
      q('acid', 'acid'),
      q('pH', 'pH'),
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Góc nhìn 360', verified: '2026-12-31',
        title: q('Vì sao táo cắt ra bị thâm? Bí mật trong vài giọt chanh', 'Why does cut apple turn brown? The secret in a few drops of lemon (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=qbkgvyYnjnk'
      },
      {
        kind: 'video', lang: 'en', source: 'The Why Bench', verified: '2026-12-31',
        title: q('Vì sao táo cắt ra thâm nhanh đến thế? (tiếng Anh)', 'Why Cut Apples Turn Brown So Fast'),
        url: 'https://www.youtube.com/watch?v=LApHAlFnMUo'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Bào hoa chuối làm gỏi hay ăn bún, sợi để rổ khô vừa rơi ra đã ngả nâu rồi thâm đen. Bà luôn để sẵn thau nước vắt chanh, bào tới đâu thả tới đó thì sợi vẫn trắng. Táo, khoai tây, chuối xanh hay quả bơ cũng đổi màu khi cắt.',
          'When slicing banana blossom for salad or noodles, shreds in a dry basket darken quickly. Dropping them straight into lemon water keeps them pale. Apples, potatoes, green bananas and avocados also darken when cut.'
        ),
        prompt: q(
          'Theo con, vì sao thả ngay sợi hoa chuối vào thau nước chanh lại giữ sợi vẫn trắng?',
          'Why do you think dropping sliced banana blossom straight into lemon water keeps it pale?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Bên trái sợi hoa chuối để trong rổ khô ngả nâu, bên phải sợi hoa chuối ngâm trong thau nước có lát chanh vẫn trắng.',
            'On the left, banana blossom shreds in a dry basket turn dark; on the right, shreds in lemon water stay pale.')
        },
        options: [
          { text: q('Nước chanh rửa sạch bụi bẩn dính trên lưỡi bàn bào.', 'Lemon water washes dust and dirt off the slicer blade.') },
          { text: q('Nước chanh làm chậm phản ứng hoá nâu xảy ra ở mặt cắt.', 'Lemon water slows down the browning reaction at the cut.') },
          { text: q('Nước chanh phủ lớp sơn trắng che lên sợi hoa chuối vốn đen.', 'Lemon water coats a white layer over naturally dark shreds.') }
        ],
        answer: 1,
        reveal: q(
          'Sợi hoa chuối, táo, khoai tây hay bơ đổi màu do một phản ứng hoá học ngay tại mặt cắt gặp không khí. Nước chanh không tẩy hay sơn phủ; nó làm phản ứng ấy chậm hẳn lại.',
          'Banana blossom, apple, potato and avocado darken through a chemical reaction where the cut meets air. Lemon water neither bleaches nor paints them; it slows that reaction down.'
        )
      },

      explore: {
        intro: q(
          'Hai trò dưới đây dùng một lát táo mẫu giả sử và các dấu hiệu quen thuộc trong bếp. Con đoán trước rồi mới xem kết quả.',
          'These two games use a supposed sample apple slice and everyday kitchen clues. Guess first, then see the result.'
        ),
        widget: 'c8-banana-blossom/lab',
        tasks: [
          {
            id: 'c8bb-t1', auto: true,
            text: q('Mở Thâm nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.',
              'Open Faster or slower browning? Get 4 cases right on the first guess.')
          },
          {
            id: 'c8bb-t2', auto: true,
            text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.',
              'Open What does this clue say? Get 4 cases right on the first guess.')
          },
          {
            id: 'c8bb-t3', auto: false,
            text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm lát táo thâm nhanh hơn, chậm hơn hay gần như không đổi?',
              'Answer for yourself, then tick: in game 1, which changes make browning faster, slower or about the same?')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chuyện gì diễn ra ngay khi lưỡi dao cắt qua?', 'What happens the moment a blade cuts through?'),
            items: [
              {
                svg: figCells(),
                alt: q('Tế bào nguyên vẹn có chấm phenol và chấm enzyme nằm ở hai ngăn riêng; tế bào bị rách thì hai loại chấm lẫn vào nhau.',
                  'An intact cell keeps phenol and enzyme in separate compartments; a torn cell lets them mix.'),
                text: q('Trong tế bào hoa chuối hay táo có hai thứ ở hai ngăn riêng: chất phenol không màu và enzyme.', 'Inside banana blossom or apple cells, colourless phenol and an enzyme sit in two separate compartments.')
              },
              {
                svg: figBlade(),
                alt: q('Lưỡi dao rạch qua làm rách thành tế bào khiến hai loại chấm bên trong lẫn vào nhau.',
                  'A knife blade tears through the cell wall so both inside substances mix together.'),
                text: q('Lưỡi dao làm rách thành tế bào nên hai thứ thoát ra và lẫn vào nhau.', 'A blade tears the cell walls, letting both escape and mix together.')
              },
              {
                svg: figReaction(),
                alt: q('Sơ đồ chữ: phenol cộng oxygen có enzyme xúc tác tạo chất trung gian rồi thành chất màu nâu.',
                  'Word scheme: phenol plus oxygen with enzyme catalyst forms intermediates and then brown pigment.'),
                text: q('Có thêm oxygen từ không khí, enzyme xúc tác cho phenol tạo chất trung gian rồi thành chất nâu.', 'With oxygen from air, the enzyme catalyses phenol into intermediates that link into brown pigment.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'real',
            text: q('Viết bằng chữ: phenol + oxygen → chất màu nâu (qua chất trung gian), có enzyme xúc tác.',
              'Word scheme: phenol + oxygen → brown pigment (via intermediates), catalysed by an enzyme.')
          },
          {
            type: 'check',
            question: {
              id: 'c8bb-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Giả sử nhà bạn Lan thấy táo cắt hay thâm nên đổi dao thép sang dao gốm. Táo cắt bằng dao gốm vẫn thâm như cũ. Vì sao?',
                'Suppose Lan’s family swaps a steel knife for a ceramic one because cut apple keeps browning. It still browns just the same. Why?'
              ),
              figure: {
                svg: figC1(),
                alt: q('Trái: con dao gốm lưỡi trắng. Phải: lát táo trên đĩa có mặt cắt ngả nâu. Ở giữa là dấu hỏi.',
                  'Left: a ceramic knife with a white blade. Right: an apple slice on a plate with a browned face. A question mark sits between.')
              },
              options: [
                {
                  text: q('Dao gốm nhả bột trắng, bột ấy gặp nước táo thì hoá nâu.', 'Ceramic sheds white powder that turns brown in apple juice.'),
                  correct: false,
                  feedback: q('Bẻ đôi quả táo bằng tay, không dùng dao, chỗ bẻ có thâm không?', 'If you snap an apple by hand with no knife, does the broken face still brown?')
                },
                {
                  text: q('Dao gốm cắt chậm hơn dao thép nên lưỡi nóng dần lên, làm sém mặt táo.', 'A ceramic knife cuts slower, so it heats up and scorches the apple.'),
                  correct: false,
                  feedback: q('Sờ vào lát táo vừa cắt có thấy nóng không?', 'Does a freshly cut slice feel hot to the touch?')
                },
                {
                  text: q('Dao nào cũng làm rách tế bào, chất nâu do chính quả táo tạo ra.', 'Any blade tears cells; the apple itself makes the brown pigment.'),
                  correct: true,
                  feedback: q('Phenol và enzyme đều có sẵn trong táo, chỉ cần tế bào rách và có không khí.', 'Phenol and enzyme are already in the apple; torn cells and air are all it takes.')
                },
                {
                  text: q('Dao gốm chưa rửa sạch gỉ sắt của con dao thép dùng lần trước.', 'The ceramic knife still carries rust from the old steel knife.'),
                  correct: false,
                  feedback: q('Dao gốm mới mua, chưa chạm dao thép lần nào, cắt táo có hết thâm không?', 'Would a brand-new ceramic knife that never touched steel stop the browning?')
                }
              ],
              explain: q('Màu nâu không đến từ con dao. Phenol và enzyme có sẵn trong táo, lưỡi dao nào cũng làm rách tế bào cho chúng lẫn vào nhau và gặp oxygen. Muốn chậm thâm thì phải cản phản ứng, không phải đổi dao.',
                'The brown does not come from the knife. Phenol and enzyme are already in the apple, and any blade tears cells so they mix and meet oxygen. To slow browning, hinder the reaction instead of changing knives.')
            }
          },
          {
            type: 'chain',
            title: q('Nước chanh làm chậm phản ứng bằng hai cách', 'Lemon water slows the reaction in two ways'),
            items: [
              {
                svg: figPhDrop(),
                alt: q('Bên trái: ở pH 7 enzyme mạnh nhất; bên phải: lát chanh làm pH dưới 3 khiến enzyme yếu đi.',
                  'Left: enzyme peaks at pH 7; right: lemon lowers pH below 3 so the enzyme weakens.'),
                text: q('Đo trên hoa chuối thật: enzyme mạnh nhất quanh pH 7, rất yếu khi pH dưới 3.', 'Measured in real banana blossom: the enzyme peaks near pH 7 and turns very weak below pH 3.')
              },
              {
                svg: figAcidDrop(),
                alt: q('Thau nước chanh có sợi hoa chuối kèm mũi tên chỉ mức giảm 75 đến 90 phần trăm hoạt tính enzyme.',
                  'Lemon-water basin with banana blossom shreds and an arrow showing 75 to 90 percent lower enzyme activity.'),
                text: q('Nước chanh giàu acid hạ pH xuống nên enzyme yếu hẳn; nhiều acid giảm hoạt tính 75–90%.', 'Acidic lemon water drops the pH so the enzyme works poorly; acids cut activity by 75–90%.')
              },
              {
                svg: figVitC(),
                alt: q('Vitamin C trả chất trung gian về không màu, nhưng dùng hết dần nên lát cắt vẫn hơi ngả nâu về sau.',
                  'Vitamin C reverses intermediates back to colourless, yet runs out so the cut still darkens later.'),
                text: q('Vitamin C đưa chất trung gian trở lại không màu, nhưng bị dùng hết dần nên chỉ chậm tạm thời.', 'Vitamin C turns intermediates colourless again, yet it is used up so the effect is only temporary.')
              }
            ]
          },
          {
            type: 'chain',
            title: q('Nước lã, nhiệt độ và độ mỏng ảnh hưởng ra sao?', 'How do plain water, temperature and slice thickness matter?'),
            items: [
              {
                svg: figWater(),
                alt: q('Thau nước lã ngập sợi hoa chuối ngăn bớt hạt oxygen từ không khí và rửa trôi bớt nhựa.',
                  'A basin of plain water covering shreds limits oxygen from air and rinses away sap.'),
                text: q('Nước lã chỉ hoà tan rất ít oxygen, nên mặt cắt nằm dưới nước gặp ít oxygen hơn hẳn.', 'Water dissolves only a little oxygen, so a cut face under water meets far less of it.')
              },
              {
                svg: figTemp(),
                alt: q('Ba ô nhiệt độ: dưới 10 độ C chậm lại, quanh 30 độ C mạnh nhất, trên 50 độ C enzyme hỏng.',
                  'Three temperature panels: below 10 °C slows down, around 30 °C peaks, above 50 °C breaks down.'),
                text: q('Trên táo thật, enzyme mạnh quanh 30 °C, giảm dưới 10 °C và hỏng hẳn khi nóng trên 50 °C.', 'In apples, the enzyme peaks near 30 °C, drops below 10 °C and breaks down when heated above 50 °C.')
              },
              {
                svg: figThin(),
                alt: q('So sánh miếng dày ít mặt cắt bên trái và sợi bào mỏng nhiều mặt cắt bên phải.',
                  'Comparing a thick piece with less cut surface on the left and thin shreds with large cut area on the right.'),
                text: q('Bào càng mỏng, diện tích tiếp xúc với không khí càng lớn và nhiều tế bào rách nên thâm nhanh hơn.', 'Thinner slices expose more surface area to air and tear more cells, so browning runs faster.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Hoa chuối thâm vì dao bẩn hay nhựa vốn đen”? Không. Nhựa mới chảy vốn trong hay trắng đục; vết thâm là sản phẩm mới với oxygen.',
              '“Darkening comes from a dirty knife or dark sap”? No. Fresh sap starts clear or milky; browning is a new product with oxygen.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Nước chanh là lớp sơn trắng che màu”? Không. Nước chanh hạ pH làm enzyme yếu đi; nó chỉ làm chậm chứ không giữ trắng mãi.',
              '“Lemon water paints a white coat”? No. Its acid lowers pH to weaken the enzyme and only slows browning temporarily.')
          },
          {
            type: 'callout',
            kind: 'real',
            text: q('Có lúc người ta lại cần phản ứng hoá nâu: làm chè đen, nho khô hay ca cao đều tận dụng nó để tạo màu sẫm và mùi thơm.',
              'Sometimes browning is wanted: making black tea, raisins and cocoa relies on this reaction for dark colour and aroma.')
          },
          {
            type: 'figure',
            svg: figUseful(),
            alt: q('Ba thực phẩm tận dụng phản ứng hoá nâu: lá chè đen, nho khô và hạt ca cao.',
              'Three foods that use browning: black tea leaves, raisins and cocoa beans.'),
            caption: q('Cùng một phản ứng: có lúc ta muốn làm chậm, có lúc lại cần để tạo màu và hương.',
              'The same reaction: sometimes we slow it down, other times we want its colour and aroma.')
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Dao và bàn bào rất sắc, để người lớn cắt; vắt chanh coi chừng bắn vào mắt; lát thử nghiệm để lâu thì bỏ, không ăn.',
              'Knives and slicers are sharp—let an adult cut; watch out for lemon spray in your eyes; discard test slices left out, do not eat them.')
          },
          {
            type: 'check',
            question: {
              id: 'c8bb-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: q(
                'Giả sử nhà sắp bào một hoa chuối to và cần sợi trắng tới lúc dọn cơm. Nên làm theo cách nào dưới đây?',
                'Suppose your family is slicing a large banana blossom and wants pale shreds by dinner. Which method should you use?'
              ),
              figure: {
                svg: figC2(),
                alt: q('Bắp hoa chuối sắp bào và khung dấu hỏi bên cạnh.',
                  'A whole banana blossom ready to slice beside a question mark box.')
              },
              options: [
                {
                  text: q('Pha sẵn thau nước chanh trước, bào tới đâu thả ngập ngay sợi tới đó.', 'Mix a basin of lemon water first, then drop shreds in as you slice.'),
                  correct: true,
                  feedback: q('Thả ngập ngay giúp giảm oxygen và hạ pH kịp lúc trước khi sợi kịp nâu.', 'Dropping shreds straight in limits oxygen and lowers pH before browning starts.')
                },
                {
                  text: q('Bào hết cả hoa chuối ra rổ khô rồi mới thong thả đi pha nước chanh.', 'Slice the whole blossom into a dry basket, then mix lemon water later.'),
                  correct: false,
                  feedback: q('Lúc bào xong cả bắp to, những sợi đầu tiên đã gặp không khí bao lâu rồi?', 'By the time the whole bud is sliced, how long have the first shreds sat in air?')
                },
                {
                  text: q('Bào thật mỏng rồi trải đều ra rổ, bật quạt thổi thẳng cho ráo nhựa.', 'Slice very thin into a basket and blow a fan across to dry the sap.'),
                  correct: false,
                  feedback: q('Bào mỏng và quạt gió đem thêm nhiều không khí tới mặt cắt thì sợi thâm nhanh hay chậm?', 'Does slicing thin and blowing more air over the cuts speed up or slow browning?')
                },
                {
                  text: q('Bào hết ra rổ khô rồi đậy kín nắp rổ lại cho khỏi bụi bay vào.', 'Slice everything into a dry basket and cover it with a lid against dust.'),
                  correct: false,
                  feedback: q('Trong rổ đậy nắp vẫn còn đầy không khí chứa oxygen phải không?', 'Does a covered dry basket still hold plenty of air and oxygen around the shreds?')
                }
              ],
              explain: q('Phản ứng bắt đầu ngay khi dao rạch tế bào. Chuẩn bị sẵn thau nước chanh và thả ngập ngay vừa cản bớt oxygen vừa hạ pH làm enzyme yếu đi.',
                'Browning starts the instant cells tear. Preparing lemon water first and submerging shreds right away limits oxygen and weakens the enzyme.')
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c8bb-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: q(
              'Nối với bài Phản ứng hoá học: trong hai việc bào hoa chuối thành sợi và sợi ngả màu nâu, việc nào là biến đổi vật lí, việc nào là biến đổi hoá học?',
              'Link to Chemical Reactions: between slicing banana blossom into shreds and the shreds turning brown, which is a physical change and which is a chemical change?'
            ),
            figure: {
              svg: figP1(),
              alt: q('Trái: bắp hoa chuối bào thành sợi trắng. Phải: sợi trắng ngả sang màu nâu.',
                'Left: banana blossom sliced into pale shreds. Right: pale shreds turning brown.')
            },
            options: [
              {
                text: q('Cả hai đều là biến đổi vật lí vì chỉ thay đổi hình dáng và sắc độ.', 'Both are physical changes because only shape and shade change.'),
                correct: false,
                feedback: q('Màu nâu xuất hiện trên mặt cắt có phải do chất mới sinh ra không?', 'Does the brown colour on the cut come from a newly formed substance?')
              },
              {
                text: q('Bào sợi là biến đổi vật lí vì chỉ đổi hình dạng; ngả nâu là hoá học vì tạo chất mới.', 'Slicing is a physical change; browning is chemical as new pigment forms.'),
                correct: true,
                feedback: q('Bào chỉ đổi hình dạng sợi, còn ngả nâu tạo chất màu mới từ phenol và oxygen.', 'Slicing only changes shape, while browning makes a new pigment from phenol and oxygen.')
              },
              {
                text: q('Bào thành sợi là biến đổi hoá học; ngả nâu là biến đổi vật lí vì tự khô.', 'Slicing is chemical; turning brown is physical because it simply dries.'),
                correct: false,
                feedback: q('Khi bào một miếng gỗ hay rau thành lát nhỏ, bản chất chất bên trong có đổi thành chất khác không?', 'When you slice a plant into strips, does the substance itself turn into a new chemical?')
              },
              {
                text: q('Cả hai đều là biến đổi hoá học vì đều có sự tham gia của lưỡi dao.', 'Both are chemical changes because a metal blade is used in both.'),
                correct: false,
                feedback: q('Lưỡi dao làm đứt nhỏ vật ra có tạo ra chất mới không?', 'Does cutting an object into smaller pieces create a new substance?')
              }
            ],
            explain: q('Bào hoa chuối chỉ làm nhỏ kích thước nên là biến đổi vật lí. Sợi ngả nâu là biến đổi hoá học vì phenol phản ứng với oxygen tạo chất màu nâu mới.',
              'Slicing only changes size and shape, a physical change. Turning brown is a chemical change because phenol reacts with oxygen to form a new brown pigment.')
          },
          {
            id: 'c8bb-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Phúc nói: “Miếng táo đã thâm nâu rồi thì cứ vắt thật nhiều chanh lên là chanh tẩy trắng lại như cũ.” Chỗ sai trong câu của Phúc là gì?',
              'Phuc says: "Once an apple slice is already brown, just squeeze plenty of lemon on it to bleach it white again." What is wrong with this claim?'
            ),
            figure: {
              svg: figP2(),
              alt: q('Miếng táo đã nâu sẫm kèm mũi tên tới lát chanh và dấu hỏi.',
                'An already brown apple slice with an arrow to a lemon slice and a question mark.')
            },
            options: [
              {
                text: q('Chanh chỉ có tác dụng với hoa chuối chứ không tác dụng với quả táo.', 'Lemon works only on banana blossom and has no effect on apples.'),
                correct: false,
                feedback: q('Phản ứng hoá nâu ở táo và hoa chuối có cùng dùng phenol và enzyme không?', 'Do apples and banana blossom brown through the same phenol and enzyme reaction?')
              },
              {
                text: q('Chanh tẩy trắng được ngay nhưng phải ngâm ngập nước nóng mới trắng.', 'Lemon bleaches it white right away, but only when soaked in hot water.'),
                correct: false,
                feedback: q('Nước nóng hay nước chanh có phá vỡ được chất màu nâu đã hình thành không?', 'Can hot water or lemon break down brown pigment that has already formed?')
              },
              {
                text: q('Chanh làm miếng táo nâu đen nhanh hơn nữa vì acid phá rách thêm nhiều tế bào.', 'Lemon makes the apple turn brown faster because acid tears more cells.'),
                correct: false,
                feedback: q('Acid trong nước chanh làm enzyme hoạt động mạnh hơn hay yếu hẳn đi?', 'Does lemon acid make the enzyme work faster or much weaker?')
              },
              {
                text: q('Nước chanh chỉ làm chậm khi mới cắt, không tẩy trắng lại được chỗ đã nâu.', 'Lemon only slows fresh browning; it cannot turn brown spots pale again.'),
                correct: true,
                feedback: q('Khi chất màu nâu đã nối bền, vitamin C và acid không đảo ngược lại màu trắng được.', 'Once the brown pigment has formed, acid and vitamin C cannot turn it pale again.')
              }
            ],
            explain: q('Nước chanh hạ pH làm enzyme yếu đi và vitamin C chỉ trả chất trung gian chưa thành màu về dạng ban đầu. Chỗ đã hoá nâu không thể tẩy trắng lại bằng chanh.',
              'Lemon acid weakens the enzyme and vitamin C only reverses colourless intermediates. Already formed brown pigment cannot be bleached pale again with lemon.')
          },
          {
            id: 'c8bb-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Giả sử có hai củ khoai tây giống nhau: củ A còn sống, củ B đã luộc chín kĩ rồi để nguội. Cắt đôi cả hai đặt trên đĩa, củ nào thâm chậm hơn và vì sao?',
              'Suppose two identical potatoes are used: potato A is raw, potato B is boiled thoroughly and cooled. Both are halved on a plate. Which browns slower and why?'
            ),
            figure: {
              svg: figP3(),
              alt: q('Trái: củ khoai tây sống. Phải: củ khoai tây đã luộc chín. Ở giữa có dấu hỏi.',
                'Left: raw potato. Right: thoroughly boiled potato. Question mark between them.')
            },
            options: [
              {
                text: q('Củ B chậm hơn vì luộc nóng đã làm hỏng enzyme xúc tác.', 'Potato B browns slower because boiling destroyed the enzyme.'),
                correct: true,
                feedback: q('Không còn enzyme hoạt động mạnh thì phản ứng hoá nâu gần như không tiến triển.', 'Without an active enzyme, the browning reaction barely moves forward.')
              },
              {
                text: q('Củ A thâm chậm hơn vì khoai sống còn nhiều nước cản bớt không khí.', 'Potato A browns slower because raw potato holds more water blocking air.'),
                correct: false,
                feedback: q('Trong củ khoai sống, enzyme có còn nguyên vẹn và sẵn sàng hoạt động khi cắt không?', 'In a raw potato, is the enzyme still intact and ready to work once cut?')
              },
              {
                text: q('Cả hai thâm nhanh như nhau vì cùng để nguội ở nhiệt độ phòng và gặp khí.', 'Both brown equally fast because both sit cooled at room temperature in air.'),
                correct: false,
                feedback: q('Sau khi bị luộc chín trên 50 °C, enzyme nguội lại có phục hồi hoạt động được không?', 'After boiling well above 50 °C, does a damaged enzyme recover once cooled?')
              },
              {
                text: q('Củ B thâm nhanh hơn vì luộc chín làm củ khoai mềm nên dễ dính màu nâu.', 'Potato B browns faster because boiling softens the flesh so colour sticks.'),
                correct: false,
                feedback: q('Nhiệt độ cao trên 50 °C làm enzyme mạnh lên hay bị hỏng hẳn?', 'Does heating above 50 °C make the enzyme stronger or destroy it?')
              }
            ],
            explain: q('Khi luộc chín kĩ, nhiệt độ cao làm hỏng hẳn enzyme trong khoai tây. Dù để nguội và cắt ra gặp oxygen, củ B vẫn thâm chậm hơn rất nhiều so với củ A.',
              'Thorough boiling destroys the enzyme inside potato B. Even after cooling and cutting in air, it browns far slower than raw potato A.')
          },
          {
            id: 'c8bb-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử cần pha 1 200 g nước ngâm có nồng độ acid 0,5% từ nước cốt chanh chứa 6% acid và nước lã. Cần bao nhiêu gam nước cốt chanh?',
              'Suppose you need 1 200 g of soaking water at 0.5% acid using lemon juice with 6% acid and plain water. How many grams of lemon juice are needed?'
            ),
            figure: {
              svg: figP4(),
              alt: q('Bốn ô số liệu giả sử: nước cốt chanh 6%, tổng 1 200 g nước ngâm, nồng độ 0,5% acid và ô dấu hỏi gam cốt chanh.',
                'Four supposed data tiles: 6% lemon juice, 1 200 g total soaking water, 0.5% acid and a question mark for grams of juice.')
            },
            answer: 100,
            tolerance: 0,
            unit: q('g', 'g'),
            commonErrors: [
              {
                value: 6,
                feedback: q('Số đó mới là khối lượng acid nguyên chất cần có. Nước cốt chanh có phải 100% là acid đâu?',
                  'That is only the mass of pure acid needed. Is lemon juice pure acid, or only a fraction of it?')
              },
              {
                value: 72,
                feedback: q('Con đang lấy tỉ lệ phần trăm của nước cốt chanh nhân thẳng với khối lượng cả thau nước ngâm phải không?',
                  'Did you multiply the lemon juice percentage straight by the mass of the whole basin?')
              },
              {
                value: 600,
                feedback: q('0,5% là nửa phần trăm hay là một nửa cả thau nước?',
                  'Does 0.5% mean half of one percent, or half of the whole basin?')
              }
            ],
            wrongFeedback: q('Con thử tính trước cần bao nhiêu gam acid trong cả thau, rồi hỏi lượng acid đó nằm trong bao nhiêu gam nước cốt chanh nhé?',
              'Can you first find how many grams of acid the basin needs, then find how many grams of lemon juice hold that acid?'),
            hint: q('Bước một: lấy khối lượng cả thau nhân với nồng độ phần trăm cần pha để ra gam acid. Bước hai: chia gam acid ấy cho tỉ lệ acid trong nước cốt chanh là ra chưa?',
              'Step one: multiply total basin mass by the target percentage to get grams of acid. Step two: divide by the acid percentage in lemon juice?'),
            explain: q('Lượng acid cần trong thau là 1 200 · 0,5% = 6 g. Vì nước cốt chanh chứa 6% acid nên khối lượng nước cốt chanh cần dùng là 6 : 6% = 100 g.',
              'The acid needed in the basin is 1 200 · 0.5% = 6 g. Since lemon juice has 6% acid, the juice needed is 6 / 6% = 100 g.')
          },
          {
            id: 'c8bb-p5',
            type: 'order',
            kind: 'explain',
            prompt: q(
              'Sắp xếp năm chặng theo đúng thứ tự từ lúc lưỡi dao chạm hoa chuối tới lúc mắt thấy mặt cắt ngả nâu.',
              'Put the five stages in order from the blade touching the banana blossom to seeing the cut turn brown.'
            ),
            figure: {
              svg: figP5(),
              alt: q('Năm ô số trống đánh số từ 1 đến 5 nối nhau bằng mũi tên.',
                'Five empty numbered boxes from 1 to 5 linked by arrows.')
            },
            items: [
              { text: q('Lưỡi dao làm rách các tế bào ở mặt cắt.', 'The blade tears open cells along the cut surface.') },
              { text: q('Phenol và enzyme thoát khỏi hai ngăn riêng, lẫn vào nhau.', 'Phenol and enzyme leave separate compartments and mix.') },
              { text: q('Enzyme giúp phenol phản ứng với oxygen, sinh chất trung gian.', 'The enzyme helps phenol react with oxygen into intermediates.') },
              { text: q('Các chất trung gian nối với nhau thành chất màu nâu.', 'The intermediates link together into brown pigment.') },
              { text: q('Mắt ta thấy mặt cắt sẫm màu dần.', 'Our eyes see the cut surface grow darker.') }
            ],
            wrongFeedback: q('Con thử lần theo nguyên nhân và kết quả: chuyện gì phải xảy ra ở tế bào trước khi phenol gặp được oxygen, và chất màu có sẵn ngay hay tạo qua chất trung gian?',
              'Trace cause and effect: what must happen to the cells before phenol meets oxygen, and does brown pigment appear straight away or via intermediates?'),
            hint: q('Hỏi xem chuyện gì mở đầu từ lưỡi dao và kết quả nào mắt ta mới nhìn thấy ở chặng cuối?',
              'Ask which event starts at the blade and which visible change comes at the very end?'),
            explain: q('Dao rạch rách tế bào → phenol và enzyme lẫn nhau → phản ứng với oxygen sinh chất trung gian → nối thành chất màu nâu → mắt thấy mặt cắt sẫm dần.',
              'Blade tears cells → phenol and enzyme mix → react with oxygen into intermediates → link into brown pigment → cut visibly darkens.')
          },
          {
            id: 'c8bb-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Bảng giả sử ghi bốn cách giữ sợi hoa chuối: số phút còn trắng và độ chua khi nếm (từ 0 tới 10). Cần giữ trắng ít nhất 45 phút và độ chua không quá 3. Chọn cách nào?',
              'This supposed table shows four ways to keep shreds pale: minutes pale and sourness when tasted (0 to 10). You need at least 45 minutes pale and sourness at most 3. Which way?'
            ),
            figure: {
              svg: figP6(),
              alt: q('Bảng 4 cách A, B, C, D ghi số phút còn trắng và độ chua từ 0 đến 10.',
                'Table of four ways A, B, C, D listing minutes pale and sourness from 0 to 10.')
            },
            options: [
              {
                text: q('Cách A vì độ chua bằng 0 nên sợi hoa chuối giữ nguyên được vị tự nhiên nhất.', 'Way A because sourness is 0 so shreds keep their natural taste.'),
                correct: false,
                feedback: q('Cách A giữ trắng được 4 phút có đủ yêu cầu ít nhất 45 phút không?', 'Does keeping pale for 4 minutes meet the 45-minute requirement?')
              },
              {
                text: q('Cách B vì ngâm nước lã hoàn toàn không chua và không cần pha chanh.', 'Way B because plain water is not sour and needs no lemon.'),
                correct: false,
                feedback: q('25 phút của cách B có đạt ít nhất 45 phút như đề yêu cầu chưa?', 'Does 25 minutes in Way B reach the required 45 minutes?')
              },
              {
                text: q('Cách C vì giữ trắng được 70 phút và độ chua chỉ 2, đạt cả hai điều kiện.', 'Way C because it stays pale 70 minutes and keeps sourness at 2.'),
                correct: true,
                feedback: q('Cách C là lựa chọn duy nhất đạt đồng thời cả hai yêu cầu thời gian và độ chua.', 'Way C is the only option meeting both the time and sourness limits.')
              },
              {
                text: q('Cách D vì giữ sợi trắng tới 130 phút, lâu nhất trong cả bốn cách.', 'Way D because it stays pale for 130 minutes, the longest of all four.'),
                correct: false,
                feedback: q('Độ chua 8 của cách D có vượt quá mức tối đa 3 hay không?', 'Does sourness 8 in Way D exceed the maximum allowed level of 3?')
              }
            ],
            explain: q('A (4 phút) và B (25 phút) đều chưa tới 45 phút. D giữ trắng 130 phút nhưng độ chua 8 vượt quá 3. Chỉ cách C (70 phút, độ chua 2) đạt cả hai điều kiện.',
              'A (4 min) and B (25 min) fall short of 45 min. D lasts 130 min but sourness 8 exceeds 3. Only Way C (70 min, sourness 2) meets both limits.')
          }
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống quen thuộc ở quán ăn và ở nhà, đều dùng số liệu giả sử để con vận dụng điều vừa học.',
          'Three everyday situations at a shop and at home, using supposed figures to apply what you learned.'
        ),
        questions: [
          {
            id: 'c8bb-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử một quán cắt sẵn táo: đĩa để trần thâm sau 30 phút, còn đĩa bọc màng mỏng ép sát mặt cắt thì giữ trắng lâu hơn nhiều dù không dùng chanh. Vì sao?',
              'Suppose a shop pre-slices apples: an uncovered plate browns in 30 minutes, while a plate wrapped tightly against the cut stays pale much longer without lemon. Why?'
            ),
            figure: {
              svg: figA1(),
              alt: q('Trái: đĩa táo để trần thâm sau 30 phút. Phải: đĩa táo bọc màng ép sát còn trắng.',
                'Left: bare apple plate browning in 30 minutes. Right: tightly wrapped plate staying pale.')
            },
            options: [
              {
                text: q('Vì màng bọc có tẩm sẵn acid làm hạ pH của mặt cắt quả táo.', 'Because the cling wrap holds acid that lowers the apple pH.'),
                correct: false,
                feedback: q('Màng bọc thực phẩm bằng nhựa thông thường có chứa chất chua không?', 'Does ordinary plastic food wrap contain acid?')
              },
              {
                text: q('Vì màng ép sát mặt cắt cản oxygen trong không khí tiếp xúc mặt táo.', 'Because tight wrap blocks oxygen in the air from reaching the cut face.'),
                correct: true,
                feedback: q('Thiếu oxygen là chất tham gia nên phản ứng hoá nâu diễn ra rất chậm.', 'Without oxygen as a reactant, the browning reaction slows sharply.')
              },
              {
                text: q('Vì màng bọc giữ kín nhiệt làm enzyme bên trong lát táo bị hỏng hẳn.', 'Because the wrap traps heat that destroys the enzyme inside the slice.'),
                correct: false,
                feedback: q('Đĩa táo bọc màng đặt trên bàn có nóng vượt 50 °C không?', 'Does a wrapped apple plate on a counter heat above 50 °C?')
              },
              {
                text: q('Vì màng bọc trong suốt chắn ánh sáng nên lát táo không đổi sang màu nâu.', 'Because clear wrap blocks light so the apple slice cannot turn brown.'),
                correct: false,
                feedback: q('Ánh sáng có phải chất tham gia trong phản ứng hoá nâu của phenol không?', 'Is light a reactant in the browning reaction of phenol?')
              }
            ],
            explain: q('Phản ứng hoá nâu cần oxygen của không khí. Ép màng bọc sát mặt cắt đẩy bớt không khí ra ngoài nên ít oxygen tới gặp phenol và enzyme.',
              'Browning needs oxygen from air. Pressing wrap tightly against the cut keeps air out, limiting oxygen reaching phenol and enzyme.')
          },
          {
            id: 'c8bb-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử quả táo rơi xuống sàn nhưng vỏ không rách. Hôm sau gọt vỏ ra thấy đúng chỗ va có vệt nâu bên trong. Vì sao?',
              'Suppose an apple drops onto the floor without breaking its skin. Next day, peeling reveals a brown bruise right at the impact spot. Why?'
            ),
            figure: {
              svg: figA2(),
              alt: q('Quả táo rơi vỏ còn nguyên, mũi tên sang lát táo gọt ra có vết nâu chỗ va đập.',
                'An intact dropped apple with an arrow to a peeled slice showing an internal brown bruise.')
            },
            options: [
              {
                text: q('Vì bụi bẩn từ sàn nhà thấm xuyên qua lớp vỏ nguyên vào trong thịt táo.', 'Because floor dirt soaked right through the unbroken skin into the flesh.'),
                correct: false,
                feedback: q('Vỏ táo còn nguyên vẹn có để hạt bụi từ sàn chui qua dễ dàng không?', 'Can solid dirt from the floor pass right through unbroken apple skin?')
              },
              {
                text: q('Vì cú va tạo nhiệt cao làm chín cục bộ chỗ thịt táo tiếp xúc mặt sàn.', 'Because the drop created high heat that cooked the flesh at that spot.'),
                correct: false,
                feedback: q('Quả táo rơi từ trên bàn có nóng tới mức nấu chín được ruột táo không?', 'Does dropping an apple heat it enough to cook the flesh?')
              },
              {
                text: q('Vì va đập làm nước táo dồn lại một chỗ nên chỗ đó đổi màu sẫm hơn.', 'Because impact squeezed juice into one spot, making that spot look darker.'),
                correct: false,
                feedback: q('Nước táo ép ra ban đầu có màu nâu sẵn hay phải có phản ứng mới nâu?', 'Is fresh apple juice already brown, or does a reaction turn it brown?')
              },
              {
                text: q('Tế bào bị dập làm phenol, enzyme trộn nhau gặp oxygen sẵn trong quả.', 'Crushed cells let phenol and enzyme mix with inner oxygen.'),
                correct: true,
                feedback: q('Không cần rách vỏ, chỉ cần tế bào bị dập vỡ ngăn bên trong là phản ứng vẫn xảy ra.', 'Even with intact skin, crushed cells break the inner wall so the reaction starts.')
              }
            ],
            explain: q('Cú rơi làm dập rách các tế bào dưới vỏ. Phenol và enzyme thoát khỏi ngăn riêng, lẫn vào nhau và phản ứng với lượng nhỏ oxygen sẵn có trong khe hở của quả.',
              'The impact crushes cells beneath the skin. Phenol and enzyme mix and react with small amounts of oxygen already inside the fruit tissue.')
          },
          {
            id: 'c8bb-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Giả sử em nhỏ thấy lát táo mới cắt ngả nâu sau 20 phút liền nói: “Táo có thuốc rồi, vứt đi!” Con sẽ trả lời em thế nào cho đúng và an toàn?',
              'Suppose a younger sibling sees a cut apple slice brown after 20 minutes and says: "This apple has chemicals, throw it away!" How would you reply accurately and safely?'
            ),
            figure: {
              svg: figA3(),
              alt: q('Lát táo đặt trên đĩa hơi ngả nâu sau 20 phút kèm dấu hỏi.',
                'An apple slice on a plate lightly browned after 20 minutes with a question mark.')
            },
            points: [
              q('Giải thích lát táo mới cắt ngả nâu là phản ứng tự nhiên khi tế bào rách gặp oxygen.', 'Explain browning after cutting is a natural reaction when torn cells meet oxygen.'),
              q('Nhấn mạnh vết nâu mới cắt không có nghĩa là táo bị tẩm thuốc.', 'Clarify fresh browning at a cut does not mean the apple was sprayed with chemicals.'),
              q('Lưu ý: nếu mốc, nhũn, có mùi lạ hay để quá lâu thì bỏ đi, hỏi người lớn.', 'Note: if mouldy, mushy, smelly or left out too long, discard and ask an adult.')
            ],
            model: q(
              'Táo vừa cắt 20 phút mà ngả nâu là phản ứng tự nhiên khi mặt cắt gặp không khí, không phải táo có thuốc đâu em. Tuy vậy, nếu miếng táo bị mốc, nhũn, có mùi lạ hoặc đã để quá lâu thì mình không ăn mà hỏi người lớn trước nhé.',
              'An apple browning 20 minutes after cutting is a natural reaction with air, not chemicals. Still, if a slice looks mouldy, feels mushy, smells odd or sat out too long, we do not eat it and ask an adult first.'
            ),
            explain: q('Cần phân biệt vết hoá nâu tự nhiên ở mặt cắt mới với dấu hiệu thực phẩm hư hỏng (mốc, nhũn, mùi lạ, để quá lâu).',
              'Distinguish natural browning on a fresh cut from spoilage signs such as mould, mushiness, odd smell or sitting out too long.')
          }
        ],
        mission: q(
          'Nhờ người lớn cắt ba lát táo hoặc chuối dày bằng nhau: một lát để trần, một lát quét nước lã, một lát quét nước chanh bằng thìa khác. Đặt cạnh nhau, chụp hoặc vẽ lúc 0, 15 và 30 phút, rồi viết 2 câu nói lát quét nước lã giúp con biết thêm điều gì.',
          'Ask an adult to cut three equal slices of apple or banana: leave one bare, brush one with plain water, and brush one with lemon water using a separate spoon. Set them side by side, photograph or sketch at 0, 15 and 30 minutes, then write 2 sentences on what the plain-water slice adds.'
        )
      },

      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Hình tóm tắt: tế bào rách gặp không khí, thau nước chanh làm chậm và các yếu tố ảnh hưởng tốc độ thâm.',
            'Summary figure: torn cells meeting air, lemon-water basin slowing browning and factors affecting browning speed.')
        },
        keyPoints: [
          {
            svg: figKP1(),
            alt: q('Tế bào nguyên sang tế bào rách.', 'Intact cell to torn cell.'),
            text: q('Dao rạch rách tế bào làm phenol, enzyme lẫn nhau và gặp oxygen.', 'Cutting tears cells so phenol and enzyme mix and meet oxygen.')
          },
          {
            svg: figKP2(),
            alt: q('Thau nước chanh và lát chanh.', 'Lemon-water basin and lemon slice.'),
            text: q('Nước chanh hạ pH và có vitamin C nên chỉ làm chậm phản ứng.', 'Lemon water lowers pH and adds vitamin C, only slowing browning.')
          },
          {
            svg: figKP3(),
            alt: q('Ngâm nước, lạnh và bào mỏng.', 'Water, cold and thin slices.'),
            text: q('Ngập nước, lạnh, đun chín hay độ mỏng đều đổi tốc độ thâm.', 'Water, cold, boiling and slice thickness all change browning speed.')
          },
          {
            svg: figKP4(),
            alt: q('So sánh bào sợi và ngả nâu.', 'Slicing versus turning brown.'),
            text: q('Bào sợi là biến đổi vật lí; ngả nâu là biến đổi hoá học.', 'Slicing is a physical change; turning brown is a chemical change.')
          }
        ],
        links: [
          { lesson: 'c8-reaction-rate', note: q('Ôn các yếu tố làm tăng hoặc giảm tốc độ phản ứng hoá học.', 'Review factors that speed up or slow down chemical reactions.') },
          { lesson: 'c8-acids-bases', note: q('Ôn về acid và thang pH giải thích vì sao nước chanh chua.', 'Review acids and the pH scale behind sour lemon water.') }
        ]
      },

      review: {
        cards: [
          {
            id: 'c8bb-r1',
            front: q('Vì sao quả táo nguyên không nâu ruột, còn mặt vừa cắt lại ngả nâu?', 'Why does a whole apple stay pale inside while a cut face browns?'),
            back: q('Khi còn nguyên, phenol và enzyme nằm ở hai ngăn riêng. Dao cắt làm rách tế bào nên hai thứ lẫn nhau và gặp oxygen.', 'In whole fruit, phenol and enzyme stay separated. Cutting tears cells so they mix and meet oxygen.')
          },
          {
            id: 'c8bb-r2',
            front: q('Nước chanh làm chậm phản ứng hoá nâu bằng hai việc gì?', 'What two things does lemon water do to slow browning?'),
            back: q('Acid hạ pH làm enzyme yếu hẳn; vitamin C đưa chất trung gian trở lại không màu nhưng bị dùng hết dần.', 'Acid drops pH to weaken the enzyme; vitamin C reverses intermediates but gets used up.')
          },
          {
            id: 'c8bb-r3',
            front: q('Ngoài nước chanh, ba cách nào khác làm chậm vết thâm ở mặt cắt?', 'Besides lemon water, what three other ways slow cut-surface browning?'),
            back: q('Ngâm ngập nước hoặc bọc kín cản oxygen; giữ lạnh làm chậm enzyme; đun chín phá hỏng hẳn enzyme.', 'Submerging or wrapping blocks oxygen; chilling slows the enzyme; cooking destroys the enzyme.')
          },
          {
            id: 'c8bb-r4',
            front: q('Phản ứng hoá nâu có ích trong những thực phẩm quen thuộc nào?', 'Which familiar foods rely on this browning reaction?'),
            back: q('Chè đen, nho khô và ca cao đều cần phản ứng hoá nâu để tạo màu sẫm và mùi thơm đặc trưng.', 'Black tea, raisins and cocoa all use browning for their dark colour and aroma.')
          },
          {
            id: 'c8bb-r5',
            front: q('Nước chanh có tẩy trắng lại miếng táo đã thâm nâu không?', 'Can lemon water bleach an already brown apple slice white again?'),
            back: q('Không. Nước chanh chỉ làm chậm khi mới cắt; chất màu nâu đã hình thành không quay lại màu trắng được.', 'No. Lemon water only slows fresh cuts; formed brown pigment cannot turn pale again.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
