/* KHTN 8: acid soil, measuring pH and treating it. New lesson, 2026-12-26. Textbook used only for scope, terms and order; words, pictures and numbers are our own.
 * Sources, read 2026-12-26 (page text or search extract of the page itself):
 * - Sampling: 10-15 places, root depth, mix in a clean plastic bucket, unusual or poor spots apart: Cornell Cooperative Extension, "How to Take a Soil Sample For pH Testing",
 *   https://ccecolumbiagreene.org/gardening/soils-climate/how-to-take-a-soil-sample-for-ph-testing ; lime or fertiliser left in the bucket changes the result:
 *   NC State Extension, "Soils & Plant Nutrients", https://content.ces.ncsu.edu/extension-gardener-handbook/1-soils-and-plant-nutrients
 * - Equal amounts of soil and distilled water, stir, wait 15 minutes, calibrate the meter with buffers, rinse the probe with distilled water, wait for a steady number:
 *   University of Maine Cooperative Extension, Bulletin 2074, https://extension.umaine.edu/publications/2074e/ ; pH strip dipped in the liquid above the settled soil: UMass Extension,
 *   Soil Health Test Kit and Guide (2023), https://www.umass.edu/agriculture-food-environment/sites/ag.umass.edu/files/fact-sheets/pdf/soil_health_kit_guidbook_-_feb._2024.pdf
 * - Aluminium dissolves as pH falls and stops root tips growing; clay needs more lime than sand; surface lime takes years to reach deep soil: DPIRD Western Australia,
 *   "Soil acidity: a guide for WA farmers and consultants", https://library.dpird.wa.gov.au/cgi/viewcontent.cgi?article=1031&context=bulletins
 * - pH tells whether lime is needed, not how much; acid held on clay and organic matter; ammonium fertilisers acidify: Cornell, "Lime Guidelines for Field Crops in New York" (2023),
 *   http://nmsp.cals.cornell.edu/publications/extension/LimeDoc2023.pdf
 * - Ground limestone acts in 2-6 months, quicklime is fast but burns: Can Tho University, College of Agriculture (Prof. Nguyen Bao Ve),
 *   https://coa.ctu.edu.vn/khuyen-nong-khct/540-bon-voi-giai-phap-canh-tac-ben-vung-cho-dong-bang-song-cuu-long.html
 * - Lime on a calm day, not together with ammonium fertiliser, at least 15 days apart, too much lime locks up iron and zinc: Quang Tri agricultural extension centre (4 June 2025),
 *   http://khuyennong.quangtri.gov.vn/trong-trot-30/vai-tro-cua-voi-trong-nong-nghiep-cach-su-dung-dat-hieu-qua-cao-1132.html ; nitrogen lost as gas: NSW DPI, "Fertilisers for Pastures",
 *   https://www.dpi.nsw.gov.au/__data/assets/pdf_file/0008/166562/Fertilisers-for-pastures.pdf
 * - Acid sulfate soils of the Mekong Delta, pyrite oxidised to sulfuric acid when drained, pineapple tolerates aluminium: Morton, Nguyen, Demyan, J. Soil and Water Conservation (2023),
 *   https://www.tandfonline.com/doi/full/10.2489/jswc.2023.0321A ; Dent, "Acid sulphate soils", https://edepot.wur.nl/61984
 * - Tea 4.5-5.5, worse above 5.5: Washington State University, https://vegetables.wsu.edu/tea-planting-and-establishment/ ; leaf mustard 5.5-6.5: FAO Ecocrop 548,
 *   https://ecocrop.apps.fao.org/ecocrop/srv/en/dataSheet?id=548
 * - Gypsum does not change pH: Iowa State University, https://crops.extension.iastate.edu/encyclopedia/gypsum-old-product-new-use ; sulfur makes sulfuric acid in soil, dolomite is a liming
 *   material: Colorado State University Extension, https://extension.colostate.edu/resource/changing-soil-ph/
 * - Hydrated lime burns skin and lungs, protective gear: Oregon State University Extension, https://extension.oregonstate.edu/ask-extension/featured/applying-hydrated-lime-my-garden
 * The lime dose, the garden sizes and the readings in the questions are made up and say so. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#475569', GREEN = '#15803d', RED = '#b91c1c', BLUE = '#1d4ed8';
  var WATER = '#bfdbfe', SOIL = '#d6a77a', DARK = '#b98a5e', LIME = '#ffffff';
  /** no-break space inside big numbers, between a number and its unit, and after pH */
  function tie(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/pH (?=\d)/g, 'pH\u00a0').replace(/(\d) (?=(?:g|mL|cm|m²|kg|ha)(?![\wÀ-ỹ]))/g, '$1\u00a0'); }
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function rect(x, y, w, h, fill, stroke, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>';
  }
  function line(d, color, w, fill, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dots(list, r, fill, stroke, cls) { return list.map(function (p) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || MUTED) + '" stroke-width="1.5"/>'; }).join(''); }
  /** leafy plant standing on the soil line y; roots reach down by len */
  function plant(cx, y, leaf, len) {
    return line('M' + cx + ',' + y + ' v-34', '#4d7c0f', 5) +
      [[-20, -40, -35], [20, -40, 35], [0, -52, 0]].map(function (p) { return '<ellipse cx="' + (cx + p[0]) + '" cy="' + (y + p[1]) + '" rx="11" ry="21" transform="rotate(' + p[2] + ' ' + (cx + p[0]) + ' ' + (y + p[1]) + ')" fill="' + leaf + '" stroke="#4d7c0f" stroke-width="2"/>'; }).join('') +
      line('M' + cx + ',' + y + ' v' + len + ' M' + cx + ',' + (y + 4) + ' q-14,4 -22,' + (len * 0.8) + ' M' + cx + ',' + (y + 4) + ' q14,4 22,' + (len * 0.8), '#fef3c7', 4, null, 'root');
  }
  /** water line: n waves, each w wide */
  function wave(x, y, n, w) { var d = 'M' + x + ',' + y; for (var k = 0; k < n; k++) d += ' q' + w / 4 + ',-6 ' + w / 2 + ',0 q' + w / 4 + ',6 ' + w / 2 + ',0'; return line(d, BLUE, 4); }
  /** glass beaker 104 wide, top..top + 110 */
  function glass(cx, top) { return line('M' + (cx - 52) + ',' + top + ' v110 h104 v-110'); }

  /* ---------- measuring ---------- */
  var SPOTS = [[42, 58], [92, 118], [130, 48], [172, 122], [206, 60]];
  var samplePic = card(rect(12, 14, 224, 144, SOIL, DARK) + dots(SPOTS, 11, '#7c4a21', INK, 'spot') + arrow(246, 86, 286, 86, GREEN) +
    line('M300,56 h76 l-9,80 h-58 Z', MUTED, 4, '#e2e8f0') + rect(311, 96, 54, 36, '#7c4a21') + lab(124, 188, 'Nhiều chỗ', 'Many spots') + lab(338, 188, 'Trộn đều', 'Mix well'), 222);
  var cupPic = card(rect(64, 104, 100, 34, SOIL, null, 'part') + rect(236, 104, 100, 34, WATER, null, 'part') + glass(114, 30) + glass(286, 30) + same(200, 98, '+', INK, null, 34) +
    lab(114, 172, 'Đất', 'Soil') + lab(286, 172, 'Nước cất', 'Distilled water'), 206);
  var readPic = card(rect(64, 62, 100, 44, WATER) + rect(64, 106, 100, 34, SOIL) + glass(114, 32) + '<rect class="strip" x="106" y="14" width="16" height="76" fill="#fde68a" stroke="' + INK + '" stroke-width="2"/>' +
    arrow(236, 78, 176, 82, BLUE) + lab(244, 74, 'Nước trong', 'Clear liquid', INK, 'start') + arrow(236, 130, 176, 126, MUTED) + lab(244, 136, 'Đất lắng', 'Settled soil', INK, 'start'), 176);

  /* ---------- what acid soil does ---------- */
  function half(x, body) { return rect(x, 92, 180, 94, SOIL, DARK) + body; }
  var rootPic = card(half(12, plant(102, 92, '#86efac', 74)) + half(208, plant(298, 92, '#fde047', 18) + dots([[232, 118], [252, 158], [282, 142], [322, 150], [344, 116], [366, 160], [312, 172]], 6, '#94a3b8', INK, 'al')) +
    lab(102, 214, 'pH 6', 'pH 6') + lab(298, 214, 'pH 4,5', 'pH 4.5') + dots([[110, 260]], 6, '#94a3b8', INK) + lab(126, 268, 'aluminium tan', 'dissolved aluminium', INK, 'start'), 304);
  var phenPic = card(rect(12, 12, 180, 60, SOIL, DARK) + rect(12, 72, 180, 78, '#94a3b8', MUTED) + wave(20, 64, 5, 32) + same(102, 118, 'FeS₂') + lab(102, 182, 'Ngập nước', 'Under water') +
    rect(208, 12, 180, 60, SOIL, DARK) + rect(208, 72, 180, 78, '#fca5a5', MUTED) + same(262, 50, 'O₂', BLUE) + arrow(298, 22, 298, 86, BLUE) + same(298, 124, 'H₂SO₄') + lab(298, 182, 'Khô, có khí', 'Dry, with air'), 216);
  function pineapple(cx, y) {
    return line('M' + cx + ',' + (y - 58) + ' v-26 M' + cx + ',' + (y - 58) + ' l-15,-19 M' + cx + ',' + (y - 58) + ' l15,-19', GREEN, 6) + '<ellipse cx="' + cx + '" cy="' + (y - 34) + '" rx="19" ry="26" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>' +
      line('M' + (cx - 46) + ',' + (y - 30) + ' L' + cx + ',' + y + ' L' + (cx + 46) + ',' + (y - 30) + ' M' + (cx - 50) + ',' + (y - 10) + ' L' + cx + ',' + y + ' L' + (cx + 50) + ',' + (y - 10), GREEN, 6);
  }
  var cropPic = card(half(12, pineapple(102, 92) + lab(102, 146, 'pH 4,5', 'pH 4.5')) + half(208, plant(298, 92, '#fde047', 14) + lab(298, 146, 'pH 4,5', 'pH 4.5')) + lab(102, 214, 'Dứa', 'Pineapple') + lab(298, 214, 'Cải canh', 'Leaf mustard'), 248);

  /* ---------- lime ---------- */
  var cropAlt = q('Hai cây trên đất pH 4,5. Cây dứa khoẻ, cây cải canh vàng lá và rễ cụt.', 'Two plants in soil at pH 4.5. The pineapple is healthy; the leaf mustard has yellow leaves and stubby roots.');
  var limePic = card(rect(12, 14, 160, 88, LIME, MUTED) + same(92, 42, 'CaCO₃') + lab(92, 69, 'bột đá vôi', 'limestone', MUTED) + same(200, 66, '+', INK, null, 30) + rect(228, 14, 160, 88, '#fecaca', RED) + same(308, 42, 'H₂SO₄') + lab(308, 69, 'trong đất', 'in the soil', MUTED) +
    arrow(200, 112, 200, 142, GREEN) + rect(40, 150, 320, 50, '#dcfce7', GREEN) + same(200, 183, 'CaSO₄ + CO₂ + H₂O'), 214);
  function grains(x, list, r) { return dots(list.map(function (p) { return [x + p[0], p[1]]; }), r, '#fde68a', DARK); }
  var CLAY = []; for (var i = 0; i < 24; i++) CLAY.push([20 + (i % 6) * 28, 32 + Math.floor(i / 6) * 28]);
  var storePic = card(rect(12, 14, 180, 122, '#fef9c3', DARK) + grains(12, [[36, 46], [90, 46], [144, 46], [36, 102], [90, 102], [144, 102]], 23) + dots([[75, 74], [129, 74]], 7, RED, INK, 'store') +
    rect(208, 14, 180, 122, '#e7c9a5', DARK) + dots(CLAY.map(function (p) { return [208 + p[0], p[1]]; }).filter(function (_, k) { return k % 2; }), 9, '#c08457', DARK) + dots(CLAY.map(function (p) { return [208 + p[0], p[1]]; }).filter(function (_, k) { return !(k % 2); }), 7, RED, INK, 'store') +
    lab(102, 166, 'Đất cát', 'Sandy soil') + lab(298, 166, 'Đất sét', 'Clay soil') + dots([[122, 212]], 7, RED, INK) + lab(142, 220, 'acid dự trữ', 'stored acid', INK, 'start'), 256);
  var waitPic = card(rect(12, 30, 112, 96, SOIL, DARK) + dots([[30, 28], [48, 22], [66, 28], [84, 21], [104, 28]], 7, LIME, MUTED) + arrow(134, 104, 266, 104, GREEN) + lab(200, 60, '2–6 tháng', '2–6 months', GREEN) +
    rect(276, 30, 112, 96, SOIL, DARK) + '<rect x="314" y="14" width="36" height="42" rx="5" fill="#1e293b"/><path d="M332,56 V104" stroke="#1e293b" stroke-width="5"/>' + lab(68, 158, 'Trộn vôi', 'Add lime') + lab(332, 158, 'Đo lại', 'Test again'), 190);

  /* ---------- summary, hook, questions ---------- */
  function box(y, h, fill, stroke, vi, en) { return rect(30, y, 340, h, fill, stroke) + lab(200, y + 28, vi, en); }
  var summaryPic = card(box(12, 62, WATER, BLUE, 'Lấy mẫu, đo pH của đất', 'Sample and measure soil pH') + arrow(200, 78, 200, 106, MUTED) + box(112, 62, '#fef9c3', DARK, 'So với pH mà cây cần', 'Compare with the crop’s range') +
    arrow(80, 180, 80, 246, GREEN) + lab(94, 208, 'hợp', 'fits', GREEN, 'start') + arrow(300, 180, 300, 246, RED) + lab(286, 208, 'quá chua', 'too acidic', RED, 'end') +
    rect(12, 254, 180, 62, '#dcfce7', GREEN) + lab(102, 282, 'Cứ trồng', 'Just plant') + rect(208, 254, 180, 62, LIME, MUTED) + lab(298, 282, 'Bón đủ vôi', 'Enough lime') +
    arrow(298, 322, 298, 350, MUTED) + rect(208, 358, 180, 62, WATER, BLUE) + lab(298, 386, 'Chờ, đo lại', 'Wait, retest'), 432);
  var hookPic = card(rect(12, 112, 376, 84, SOIL, DARK) + plant(130, 112, '#fde047', 14) + '<g>' + line('M234,108 l8,-66 h120 l8,66 Z', MUTED, 4, '#e2e8f0') + '</g>' + lab(302, 80, 'Phân bón', 'Plant food', INK) + lab(130, 162, 'Rễ cụt', 'Stubby roots') + same(302, 168, '?', RED, null, 34), 208);
  var MAP = [['A', 66, 52, 5.1], ['B', 186, 52, 5.0], ['C', 66, 140, 5.2], ['D', 186, 140, 5.1], ['E', 318, 140, 8.3]];
  var mapPic = card(rect(12, 14, 376, 200, SOIL, DARK) + '<path d="M254,98 q64,-136 128,0 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + lab(318, 64, 'Tro', 'Ash') +
    MAP.map(function (m) { var v = m[3].toFixed(1); return rect(m[1] - 48, m[2] - 27, 96, 60, '#ffffff', INK, 'spot') + lab(m[1], m[2], m[0] + ': ' + v.replace('.', ','), m[0] + ': ' + v); }).join(''), 228);
  /** pH 4..7 on one line: pH 4 at x = 60, 1 unit = 96 */
  function px(v) { return 60 + (v - 4) * 96; }
  function band(y, from, to, fill, stroke) { return rect(px(from), y, px(to) - px(from), 34, fill, stroke, 'band'); }
  var teaPic = card(lab(px(5), 32, 'Đất đồi: 5,0', 'Hill soil: 5.0', RED) + line('M' + px(5) + ',62 V226', RED, 4, null, 'soil') + band(72, 4.5, 5.5, '#bbf7d0', GREEN) + lab(px(5.5) + 14, 96, 'Chè', 'Tea', INK, 'start') +
    band(136, 5.5, 6.5, '#fde68a', '#a16207') + lab(px(6.5) + 12, 160, 'Cải', 'Mustard', INK, 'start') + line('M50,226 H372', INK, 3) + [4, 5, 6, 7].map(function (v) { return line('M' + px(v) + ',220 v12', INK, 3) + same(px(v), 258, String(v)); }).join(''), 270);
  var layerPic = card(rect(12, 14, 376, 96, SOIL, DARK) + rect(12, 110, 376, 84, '#94a3b8', MUTED) + lab(200, 58, 'Đất mặt, dày 80 cm', 'Topsoil, 80 cm deep') + lab(200, 142, 'Tầng pyrite, ngập nước', 'Pyrite layer, under water') + wave(20, 102, 10, 36), 208);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }
  var sampleAlt = q('Khu vườn nhìn từ trên xuống có năm chỗ lấy đất rải rác. Đất được dồn vào một cái xô và trộn đều.', 'A garden seen from above with five scattered sampling spots. The soil goes into one bucket and is mixed.');
  var readAlt = q('Cốc nước đất đã lắng: đất ở đáy, nước trong ở trên. Giấy pH nhúng vào phần nước trong.', 'A settled cup: soil at the bottom, clear liquid on top. The pH strip dips into the clear liquid.');
  var rootAlt = q('Đất pH 6 có cây xanh, rễ dài. Đất pH 4,5 có nhiều hạt aluminium tan, cây vàng lá, rễ ngắn.', 'At pH 6 the plant is green with long roots. At pH 4.5 there is a lot of dissolved aluminium; the leaves are yellow and the roots short.');
  var storeAlt = q('Đất cát hạt to, giữ ít acid dự trữ. Đất sét hạt nhỏ, giữ nhiều acid dự trữ.', 'Sandy soil has big grains and little stored acid. Clay soil has tiny grains and a lot of stored acid.');
  var waitAlt = q('Trộn vôi vào đất, chờ 2 đến 6 tháng rồi đo lại.', 'Lime is mixed into the soil; after 2 to 6 months the soil is tested again.');

  KL.registerLesson({
    id: 'c8-soil-ph', version: 1, minutes: 25,
    summary: q('Đất chua thì cây khó lớn. Con học cách lấy mẫu, đo pH cho đúng, rồi tính xem nên đổi cây hay bón bao nhiêu vôi.',
      'Plants struggle in acid soil. Learn to take a sample and measure its pH properly, then work out whether to change the crop or how much lime to add.'),
    terms: [q('đất chua', 'acid soil'), q('mẫu đất', 'soil sample'), q('nước cất', 'distilled water'), q('đất phèn', 'acid sulfate soil'), q('bột đá vôi', 'ground limestone')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'FUNOFarm Kiến thức nông nghiệp công nghệ cao', verified: '2026-12-26', title: q('Cách lấy mẫu đất để đo EC và pH', 'How to take a soil sample for EC and pH'), url: 'https://www.youtube.com/watch?v=KnOLBHho2Qo' },
      { kind: 'video', lang: 'vi', source: 'RADIO NÔNG NGHIỆP XANH', verified: '2026-12-26', title: q('Bón vôi cải tạo đất (việc của người lớn)', 'Liming to improve soil (a job for adults)'), url: 'https://www.youtube.com/watch?v=XpZ-FQQzCB0' },
      { kind: 'video', lang: 'en', source: 'JP DocFilm YT', verified: '2026-12-26', title: q('Đo pH của đất như thế nào?', 'How to measure soil pH'), url: 'https://www.youtube.com/watch?v=wJrcMHSUF50' }
    ],
    steps: {
      hook: {
        scenario: q('Luống cải nhà Lan được tưới đủ nước, đủ nắng, bón phân đều. Vậy mà lá cứ vàng, cây còi. Bố nhổ thử một cây thì thấy rễ ngắn và cụt.',
          'Lan’s mustard bed gets enough water, sun and regular fertiliser. Yet the leaves stay yellow and the plants stay small. Dad pulls one up and finds short, stubby roots.'),
        figure: { svg: hookPic, alt: q('Một cây cải lá vàng, rễ cụt, cạnh bao phân và một dấu hỏi.', 'A mustard plant with yellow leaves and stubby roots, next to a bag of plant food and a question mark.') },
        prompt: q('Con đoán xem, vì sao cây còi?', 'Why do you think the plants stay small?'),
        options: [{ text: q('Bón chưa đủ phân, cần bón thêm', 'Not enough fertiliser; it needs more') }, { text: q('Giống cải này vốn rễ ngắn', 'This kind of mustard just has short roots') }, { text: q('Trong đất có thứ làm hỏng rễ', 'Something in the soil harms the roots') }],
        answer: 2,
        reveal: q('Đất nhà Lan rất chua. Trong đất chua, aluminium tan ra và làm hỏng đầu rễ. Rễ hỏng thì bón thêm phân cũng khó hút. Nhưng làm sao biết chắc đất chua, và chữa thế nào cho vừa?',
          'Lan’s soil is very acidic. In acid soil, aluminium dissolves and damages the root tips. With damaged roots, extra fertiliser is hard to take up. But how can you be sure the soil is acidic, and how do you treat it just enough?')
      },
      explore: {
        intro: q('Có hai trò, các số đều là giả sử. **Đo đất**: đoán xem cách đo ấy cho số cao hơn, đúng, hay thấp hơn thật. **Trộn vào đất**: đoán xem pH tăng, giữ nguyên hay giảm. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games with made-up numbers. **Test the soil**: guess if that way of testing reads too high, right or too low. **Mix it in**: guess if the pH goes up, stays or goes down. Pick one, guess, then see the result. Only the first guess of each one counts.'),
        widget: 'c8-soil-ph/soil-lab',
        tasks: [
          { id: 'test-four', auto: true, text: q('Đo đất: đoán đúng ngay lần đầu 4 cách đo.', 'Test the soil: guess 4 ways right the first time.') },
          { id: 'test-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') },
          { id: 'mix-four', auto: true, text: q('Trộn vào đất: đoán đúng ngay lần đầu 4 chậu.', 'Mix it in: guess 4 pots right the first time.') },
          { id: 'mix-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đo pH của đất', 'Measuring soil pH'), items: [
            { svg: samplePic, alt: sampleAlt, text: q('Đất mỗi chỗ một khác. Con lấy ở nhiều chỗ, sâu ngang tầm rễ, rồi trộn đều thành một mẫu.', 'Soil differs from spot to spot. Take some from many spots, as deep as the roots, and mix it into one sample.') },
            { svg: cupPic, alt: q('Một cốc đựng đất và một cốc đựng nước cất nhiều bằng nhau.', 'One cup of soil and one cup with the same amount of distilled water.'), text: q('Pha đất với nước cất, nhiều bằng nhau, khuấy kĩ. Nước máy, nước giếng có sẵn pH riêng nên dễ làm lệch số đo.', 'Stir the soil well with an equal amount of distilled water. Tap or well water has a pH of its own and can shift the reading.') },
            { svg: readPic, alt: readAlt, text: q('Để lắng 15 phút. Nhúng giấy pH hoặc bút đo vào phần nước trong, rồi đọc số.', 'Let it settle for 15 minutes. Dip a pH strip or meter into the clear liquid, then read it.') }
          ] },
          { type: 'check', question: mc('c8sp-c1', 'explain', 1, q('Cùng một mẫu đất đã trộn đều. An pha với nước giếng, đo được pH 6,9. Bình pha với nước cất, đo được pH 5,2. An nghi tại nước giếng. Đo gì để kiểm tra?', 'The same mixed soil sample. An uses well water and reads pH 6.9. Binh uses distilled water and reads pH 5.2. An suspects the well water. What should be measured to check?'),
            q('Đo riêng nước giếng, không có đất', 'The well water alone, with no soil in it'), q('Nước giếng là thứ duy nhất khác nhau.', 'The well water is the only thing that differs.'), [
              [q('Đo lại cốc đất của An thêm ba lần', 'An’s cup of soil and water, three more times'), q('Đo lại chính cốc ấy thì vẫn là đất và nước lẫn vào nhau. Con có tách được phần của nước không?', 'That cup still has soil and water mixed together. Can you tell what the water does?')],
              [q('Đo cốc của Bình khi thêm đất', 'Binh’s cup with more soil in it'), q('Con đang nghi thứ gì? Cốc này có chứa thứ ấy không?', 'What do you suspect? Is it even in this cup?')]
            ], q('Muốn biết một thứ có gây lệch không, ta thử riêng thứ ấy. Nếu nước giếng có pH cao thì An nghi đúng, và số của Bình đáng tin hơn.', 'To see whether something shifts a result, test it by itself. If the well water has a high pH, An is right, and Binh’s number is the one to trust.')) },
          { type: 'chain', title: q('Đất chua hại cây ra sao?', 'How does acid soil harm plants?'), items: [
            { svg: rootPic, alt: rootAlt, text: q('Đất có sẵn aluminium. pH xuống thấp thì aluminium tan ra, làm đầu rễ ngừng dài.', 'Soil naturally contains aluminium. At low pH it dissolves and stops the root tips from growing.') },
            { svg: phenPic, alt: q('Tầng đất có pyrite FeS₂ ngập nước thì yên. Khi khô, khí oxygen lọt xuống và sinh ra H₂SO₄.', 'A soil layer with pyrite, FeS₂, is quiet under water. When it dries, oxygen gets in and H₂SO₄ forms.'), text: q('Đất phèn ở Đồng bằng sông Cửu Long chứa pyrite FeS₂. Gặp oxygen, pyrite sinh ra sulfuric acid, pH có thể xuống dưới 4.', 'Acid sulfate soils in the Mekong Delta contain pyrite, FeS₂. Meeting oxygen, it makes sulfuric acid, and the pH can fall below 4.') },
            { svg: cropPic, alt: cropAlt, text: q('Mỗi cây hợp một khoảng pH. Dứa chịu được aluminium. Cải canh thì cần đất pH khoảng 5,5 đến 6,5.', 'Each plant suits its own pH range. Pineapple tolerates aluminium. Leaf mustard needs soil at about pH 5.5 to 6.5.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Lá vàng là đất chua? Chưa chắc. Thiếu nước, thiếu đạm hay sâu bệnh cũng làm lá vàng. Phải đo mới biết.', 'Do yellow leaves mean acid soil? Not always. Lack of water or nitrogen, or pests, can do it too. You have to measure.') },
          { type: 'chain', title: q('Chữa bằng vôi, vừa đủ', 'Treat it with just enough lime'), items: [
            { svg: limePic, alt: q('Bột đá vôi CaCO₃ gặp H₂SO₄ trong đất, tạo thành CaSO₄, CO₂ và H₂O.', 'Ground limestone, CaCO₃, meets H₂SO₄ in the soil and makes CaSO₄, CO₂ and H₂O.'), text: q('Bột đá vôi phản ứng với acid trong đất: CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O. Acid bớt đi, pH tăng lên.', 'Ground limestone reacts with acid in the soil: CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O. There is less acid, so the pH goes up.') },
            { svg: storePic, alt: storeAlt, text: q('Số pH chỉ cho biết acid trong nước. Hạt đất còn giữ acid dự trữ, và đất sét giữ nhiều hơn đất cát.', 'The pH only shows acid in the water. Soil grains hold stored acid too, and clay holds more than sand.') },
            { svg: waitPic, alt: waitAlt, text: q('Trộn vôi vào lớp đất có rễ. Bột đá vôi tác dụng chậm, chờ 2–6 tháng rồi đo lại mới tính tiếp.', 'Mix the lime into the root layer. Ground limestone acts slowly: wait 2–6 months and test again before deciding more.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Càng nhiều vôi càng tốt? Không. pH quá cao thì rễ lại khó lấy sắt và kẽm. Người trồng tính theo số đo, loại đất và diện tích.', 'Is more lime better? No. If the pH is too high, roots struggle to get iron and zinc. Growers use the reading, the soil type and the area.') },
          { type: 'callout', kind: 'warning', text: q('Rải vôi là việc của người lớn, đeo kính, khẩu trang, găng tay, lúc lặng gió. Vôi sống, vôi tôi gây bỏng da và mắt. Con đo và tính giúp.', 'Spreading lime is for adults with goggles, mask and gloves, on a calm day. Quicklime and slaked lime burn skin and eyes. You measure and calculate.') },
          { type: 'check', question: mc('c8sp-c2', 'explain', 0, q('Thửa cát và thửa sét cùng pH 5, rộng bằng nhau, nhận cùng một lượng vôi. Sáu tháng sau, thửa cát lên pH 6,3, thửa sét mới 5,4 (giả sử). Cách hiểu nào hợp lí?', 'A sandy plot and a clay plot both start at pH 5, are the same size and get the same lime. Six months later the sand is at pH 6.3, the clay only 5.4 (made-up data). What makes sense?'),
            q('Vôi ở thửa sét còn phải khử acid dự trữ', 'In the clay, the lime also met stored acid'), q('Hạt sét nhả thêm acid ra nước.', 'Clay grains release more acid into the water.'), [
              [q('Vôi rải ở thửa sét là loại vôi để lâu đã hỏng', 'The lime spread on the clay was old and had gone bad'), q('Hai thửa dùng cùng một loại vôi, và pH thửa sét vẫn có tăng.', 'Both plots got the same lime, and the pH of the clay did rise.')],
              [q('Thửa cát vốn ít chua hơn từ đầu', 'The sand was less acidic at first'), q('Con xem lại số đo lúc chưa bón vôi của hai thửa.', 'Look again at the two readings before the lime.')]
            ], q('Cùng pH chưa chắc cần cùng lượng vôi. pH cho biết có cần vôi không. Muốn biết cần bao nhiêu thì phải xem thêm loại đất.', 'The same pH does not mean the same amount of lime. The pH tells you whether lime is needed. For how much, you must also look at the soil type.')) }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Lấy mẫu, đo pH, so với pH cây cần. Hợp thì cứ trồng. Quá chua thì bón đủ vôi, chờ rồi đo lại.', 'Sample, measure pH, compare with what the crop needs. If it fits, just plant. If it is too acidic, add enough lime, wait and test again.') },
        keyPoints: [
          { svg: samplePic, alt: sampleAlt, text: q('Lấy đất nhiều chỗ, trộn đều, pha với nước cất.', 'Take soil from many spots, mix, add distilled water.') },
          { svg: readPic, alt: readAlt, text: q('Để lắng rồi đo ở phần nước trong.', 'Let it settle, then test the clear liquid.') },
          { svg: rootPic, alt: rootAlt, text: q('Đất quá chua làm aluminium tan ra, hại rễ.', 'Very acid soil dissolves aluminium, which harms roots.') },
          { svg: cropPic, alt: cropAlt, text: q('Chọn cây hợp với pH của đất.', 'Choose a crop that suits the pH of the soil.') },
          { svg: storePic, alt: storeAlt, text: q('Đất sét giữ nhiều acid dự trữ hơn đất cát.', 'Clay soil holds more stored acid than sandy soil.') },
          { svg: waitPic, alt: waitAlt, text: q('Bón đủ vôi, chờ vài tháng, đo lại.', 'Add enough lime, wait some months, test again.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Ở đó con học thang pH. Ở đây con dùng thang pH để đo đất thật.', 'There you learned the pH scale. Here you use it on real soil.') },
          { lesson: 'c8-oxides', note: q('Vôi sống là oxide base nên khử được acid. Bột đá vôi cũng khử acid nhưng chậm và êm hơn.', 'Quicklime is a basic oxide, so it removes acid. Ground limestone does so too, but more slowly and gently.') },
          { lesson: 'c8-fertilizers', note: q('Rễ khoẻ thì mới hút được phân. Vì thế nên đo pH của đất trước khi bón thêm.', 'Only healthy roots can take up fertiliser. So test the soil pH before adding more.') }
        ]
      },
      practice: {
        questions: [
          mc('c8sp-p1', 'connect', 2, q('Nối với bài Acid, base: tro bếp tan trong nước cho dung dịch base. Cô đo riêng năm chỗ trong vườn, được hình này (giả sử). Muốn chữa chua cho vườn thì dùng số đo thế nào?', 'Linked to Acids and bases: wood ash in water gives a basic solution. A teacher tests five spots of a garden, as in the picture (made-up data). How should she use the readings to treat the garden?'),
            q('Tính theo A, B, C, D, còn E để riêng', 'Use A, B, C and D; keep E separate'), q('E khác hẳn vì nằm cạnh đống tro.', 'E is so different because of the ash heap.'), [
              [q('Lấy số trung bình của cả năm chỗ', 'Take the average of all five'), q('Số trung bình ấy có giống chỗ nào trong vườn không? Con xem cái gì nằm cạnh E.', 'Would that average match any spot in the garden? Look at what lies next to E.')],
              [q('Tính theo E, vì pH ở đó cao nhất vườn', 'Use E, because its pH is the highest'), q('Nếu tin E thì vườn có chua nữa không? Bốn chỗ kia nói gì?', 'If you trust E, is the garden acidic at all? What do the other four spots say?')]
            ], q('Chỗ bất thường như cạnh đống tro, đống phân thì đo riêng. Trộn nó vào sẽ kéo pH chung lên, và phần lớn vườn không nhận đủ vôi.', 'Test unusual spots, such as next to an ash or manure heap, on their own. Mixed in, they pull the overall pH up, and most of the garden would get too little lime.'),
            { svg: mapPic, alt: q('Sơ đồ vườn với năm số đo. A: 5,1; B: 5,0; C: 5,2; D: 5,1; E: 8,3. Có một đống tro nằm cạnh E.', 'Garden map with five readings. A: 5.1; B: 5.0; C: 5.2; D: 5.1; E: 8.3. There is an ash heap next to E.') }),
          mc('c8sp-p2', 'find-error', 1, q('Nam lấy đất ở mười chỗ, trộn trong xô, pha nước cất, để lắng, đo được pH 7,4. Hôm trước xô ấy đựng vôi bột, Nam chỉ giũ qua. Nam kết luận: “Vườn không chua.” Nam sai ở đâu?', 'Nam takes soil from ten spots, mixes it in a bucket, adds distilled water, lets it settle and reads pH 7.4. The day before, that bucket held lime powder; Nam only shook it out. Nam says: “The garden is not acidic.” What went wrong?'),
            q('Vôi còn dính trong xô đã đẩy pH lên', 'Lime left in the bucket pushed the pH up'), q('Một chút vôi cũng đủ làm lệch mẫu nhỏ.', 'A little lime is enough to shift a small sample.'), [
              [q('Trộn đất mười chỗ làm pH tăng', 'Mixing soil from ten spots raised the pH'), q('Trộn đều cho ra mức chung của các chỗ, chứ không thêm chất gì vào đất.', 'Mixing gives the overall level of the spots. It adds nothing to the soil.')],
              [q('Đất lắng xuống nên hết acid', 'The soil settled, so the acid was gone'), q('Acid đã tan thì nằm trong phần nước. Đất lắng xuống có kéo nó đi hết không?', 'Dissolved acid is in the liquid. Does it all leave when the soil settles?')]
            ], q('Dụng cụ lấy mẫu phải sạch vôi, sạch phân. Nam rửa xô rồi lấy mẫu lại, vì mẫu cũ đã lẫn vôi thì đo bao nhiêu lần cũng lệch.', 'Sampling tools must be free of lime and fertiliser. Nam should wash the bucket and take a new sample: the old one has lime in it and will read wrong every time.')),
          { id: 'c8sp-p3', type: 'order', kind: 'explain',
            prompt: q('Con đo hai mẫu đất bằng một bút đo pH. Dung dịch chuẩn là chất lỏng đã biết chắc pH bằng 7. Con xếp các việc theo thứ tự.', 'You test two soil samples with one pH meter. The standard solution is a liquid known to have pH 7. Put the jobs in order.'),
            items: [{ text: q('Nhúng bút vào dung dịch chuẩn, chỉnh cho hiện số 7', 'Dip the meter in the standard and set it to 7') }, { text: q('Dùng nước cất tráng hết dung dịch chuẩn khỏi đầu bút', 'Rinse the standard off the tip with distilled water') }, { text: q('Nhúng vào mẫu thứ nhất, chờ số đứng yên rồi ghi', 'Dip it in sample one, wait for a steady number, write it down') }, { text: q('Tráng hết nước đất của mẫu thứ nhất khỏi đầu bút', 'Rinse the liquid of sample one off the tip') }, { text: q('Nhúng vào mẫu thứ hai, chờ số đứng yên rồi ghi', 'Dip it in sample two, wait for a steady number, write it down') }],
            wrongFeedback: q('Bút phải chỉ đúng rồi mới đem đo. Mỗi lần tráng là để bỏ thứ vừa dính vào đầu bút.', 'The meter has to be right before you use it. Each rinse removes what has just stuck to the tip.'),
            explain: q('Chỉnh bút trước thì các số sau mới tin được. Tráng giữa hai lần đo để mẫu trước không lẫn sang mẫu sau.', 'Set the meter first, or none of the later numbers can be trusted. Rinse between tests so that one sample does not get into the next.') },
          { id: 'c8sp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đo đất xong, cán bộ khuyến nông khuyên bón 1 500 kg bột đá vôi cho mỗi héc-ta, chia đều làm hai lần (giả sử). Vườn nhà bà rộng 240 m². Mỗi lần người lớn rải bao nhiêu ki-lô-gam?', 'After a soil test, the farm adviser recommends 1,500 kg of ground limestone per hectare, in two equal doses (made-up data). Grandma’s garden is 240 m². How many kilograms do the adults spread each time?'),
            answer: 18, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 36, feedback: q('Đây là lượng vôi cho cả hai lần. Đề hỏi mỗi lần.', 'That is the lime for both doses. The question asks for each one.') },
              { value: 180, feedback: q('Con xem lại 1 ha bằng bao nhiêu mét vuông.', 'Check how many square metres there are in one hectare.') },
              { value: 750, feedback: q('Con mới chia đôi lượng vôi cho cả héc-ta. Vườn nhà bà rộng bao nhiêu?', 'You halved the lime for a whole hectare. How big is Grandma’s garden?') }
            ],
            wrongFeedback: q('Con đổi 1 ha ra mét vuông, tìm lượng vôi cho 240 m², rồi mới chia hai lần.', 'Change 1 ha into square metres, find the lime for 240 m², then split it into two doses.'),
            explain: q('1 ha = 10 000 m². Vườn cần 1 500 · 240 : 10 000 = 36 kg, mỗi lần 36 : 2 = 18 kg. Nhầm héc-ta với diện tích nhỏ hơn là bón quá liều nhiều lần.', '1 ha = 10,000 m². The garden needs 1,500 · 240 : 10,000 = 36 kg, so 36 : 2 = 18 kg each time. Mixing up a hectare with a smaller area means a huge overdose.') },
          mc('c8sp-p5', 'what-if', 0, q('Muối ammonium gặp base thì sinh ra khí NH₃. Chú vừa rải vôi tôi Ca(OH)₂ lên ruộng ẩm. Nếu chú rải luôn phân đạm NH₄Cl lên lớp vôi ấy thì sao?', 'Ammonium salts meeting a base give off NH₃ gas. Uncle has just spread slaked lime, Ca(OH)₂, on a damp field. What if he spreads the nitrogen fertiliser NH₄Cl right on top of it?'),
            q('Ruộng nhận được ít đạm hơn', 'The field gets less nitrogen'), q('NH₃ mang theo nitrogen bay đi.', 'The NH₃ carries nitrogen away.'), [
              [q('Ruộng nhận được nhiều đạm hơn', 'The field gets more nitrogen'), q('Trong Ca(OH)₂ có nguyên tố N không? Đạm thêm sẽ từ đâu ra?', 'Is there any N in Ca(OH)₂? Where would extra nitrogen come from?')],
              [q('Ruộng vẫn nhận đủ, chỉ có mùi khai', 'It gets it all, just with a bad smell'), q('Mùi khai là của chất nào? Nguyên tố N trong chất ấy từ đâu mà có?', 'Which substance smells? Where did the N in it come from?')]
            ], q('2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O. Vừa phí phân, vừa hít phải khí hăng. Khuyến nông khuyên bón vôi trước, ít nhất 15 ngày sau mới bón phân.', '2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O. It wastes fertiliser and the gas stings your nose. Farm advisers say: lime first, fertiliser at least 15 days later.')),
          mc('c8sp-p6', 'real-world', 2, q('Ruộng đất phèn có tầng pyrite như hình. Nhà chú Tư muốn đào mương, lấy đất đắp luống cao trồng dứa. Nên làm thế nào?', 'A field has a pyrite layer as in the picture. Uncle Tu wants to dig ditches and use the soil for raised pineapple beds. What should he do?'),
            q('Đào sâu 50 cm, giữ mương luôn có nước', 'Dig 50 cm deep and keep water in the ditch'), q('Tầng pyrite vẫn nằm yên dưới nước.', 'The pyrite layer stays undisturbed under water.'), [
              [q('Đào sâu 120 cm, phủ đất sâu lên luống', 'Dig 120 cm deep and put the deep soil on top'), q('Đất ở độ sâu 120 cm có chứa gì? Lên mặt luống, nó sẽ gặp chất gì trong không khí?', 'What is in the soil at 120 cm? On top of the bed, what in the air will it meet?')],
              [q('Đào sâu 50 cm, bơm cạn mương quanh năm', 'Dig 50 cm deep and pump the ditch dry all year'), q('Mực nước xuống thấp thì tầng sâu còn ngập không? Khi ấy khí nào lọt xuống được?', 'If the water level drops, is the deep layer still covered? Which gas can then get in?')]
            ], q('Pyrite chỉ sinh acid khi gặp oxygen. Không đào tới, không để khô thì đất đỡ chua thêm. Nếu tầng pyrite đã khô, vôi rải trên mặt khó chữa nổi.', 'Pyrite makes acid only when it meets oxygen. Do not dig into it or let it dry, and the soil gets less extra acid. Once that layer has dried out, lime on the surface can hardly fix it.'),
            { svg: layerPic, alt: q('Mặt cắt ruộng: đất mặt dày 80 cm, bên dưới là tầng pyrite đang ngập nước.', 'A field cut open: 80 cm of topsoil, and below it a pyrite layer that is under water.') })
        ]
      },
      apply: {
        intro: q('Giờ con dùng những gì vừa hiểu để đọc số đo và góp ý cho người trồng cây.', 'Now use what you know to read results and advise growers.'),
        questions: [
          mc('c8sp-a1', 'real-world', 2, q('Tháng Ba, cô lấy đất ở lớp 0 đến 20 cm, đo được pH 4,9, rồi bột đá vôi được rải trên mặt vườn, không xới. Tháng Chín, Phúc cạo lớp đất mặt dày 2 cm đem đo, được 6,7. Con kết luận gì?', 'In March a teacher samples the 0 to 20 cm layer and reads pH 4.9. Limestone is then spread on the surface, not dug in. In September Phuc scrapes off the top 2 cm and reads 6.7. What do you conclude?'),
            q('Chưa rõ, cần lấy lại lớp 0 đến 20 cm để đo', 'Not clear; test the 0 to 20 cm layer again'), q('Hai lần đo phải lấy cùng độ sâu mới so được.', 'You can only compare samples from the same depth.'), [
              [q('Vườn đã hết chua, trồng cải được rồi', 'The garden is cured; mustard can go in'), q('Vôi đang nằm ở đâu? Rễ cải mọc sâu tới đâu?', 'Where is the lime? How deep do the roots of mustard go?')],
              [q('Vôi chưa đủ, rải thêm một lần nữa', 'Not enough lime; spread some more now'), q('Số 6,7 đo ở lớp nào? Nó có cho con biết lớp dưới còn thiếu vôi không?', 'Which layer does the 6.7 come from? Does it tell you if the soil below lacks lime?')]
            ], q('Vôi rải trên mặt ngấm xuống rất chậm, nên lớp 2 cm trên cùng có thể tăng pH mà lớp có rễ vẫn chua. So trước và sau thì chỉ được đổi một thứ là thời gian.', 'Lime left on the surface moves down very slowly. The top 2 cm can rise while the root layer stays acidic. To compare before and after, only the date should change.')),
          mc('c8sp-a2', 'real-world', 1, q('Đồi chè nhà ông đo được pH 5,0, chè vẫn xanh tốt. Hàng xóm khuyên bón vôi lên pH 6,5 “cho đất khoẻ”. Nhìn hình, con góp ý gì?', 'Grandpa’s tea hill reads pH 5.0 and the tea is green and healthy. A neighbour says to lime it up to pH 6.5 “for healthy soil”. Use the picture: what is your advice?'),
            q('Không bón vôi, vài năm nữa đo lại', 'Add no lime; test again in a few years'), q('pH 5,0 nằm trong khoảng cây chè cần.', 'pH 5.0 is inside the range tea needs.'), [
              [q('Bón vôi lên 6,5 như hàng xóm khuyên', 'Lime it up to 6.5, as the neighbour says'), q('Con dò số 6,5 trên hình. Khoảng ấy là của cây nào?', 'Find 6.5 in the picture. Which plant does that range belong to?')],
              [q('Bón nửa lượng vôi, lên khoảng 6 thôi', 'Use half the lime, only up to about 6'), q('Bón ít hơn thì pH vẫn đi lên. Con xem số 6 nằm trong hay ngoài khoảng của chè.', 'Half the lime still raises the pH. Is 6 inside or outside the range for tea?')]
            ], q('Không có một mức pH tốt cho mọi cây. Chè hợp đất pH 4,5–5,5, trên 5,5 thì kém đi. Cây đang hợp đất thì vôi chỉ tốn tiền mà còn hại.', 'No single pH is best for every plant. Tea suits pH 4.5–5.5 and does worse above 5.5. When the crop already fits the soil, lime costs money and does harm.'),
            { svg: teaPic, alt: q('Trục pH từ 4 đến 7. Chè hợp khoảng 4,5 đến 5,5. Cải canh hợp khoảng 5,5 đến 6,5. Vạch đất đồi ở 5,0.', 'A pH line from 4 to 7. Tea suits 4.5 to 5.5. Leaf mustard suits 5.5 to 6.5. The hill soil is marked at 5.0.') }),
          { id: 'c8sp-a3', type: 'open', kind: 'real-world',
            prompt: q('Chú Sáu kể: “Rau còi, chắc đất chua. Chú rắc đại mấy xô vôi sống bằng tay trần, lúc gió to. Một tuần chưa đỡ, mai chú rắc thêm.” Con chỉ ra ba chỗ chưa ổn và cách sửa.', 'Uncle Sau says: “Small vegetables, so the soil must be acidic. I threw on some buckets of quicklime, bare hands, strong wind. No better after a week, so tomorrow I add more.” Point out three problems and fix them.'),
            points: [
              q('Mới đoán, chưa đo. Rau còi có nhiều lí do, phải lấy mẫu nhiều chỗ rồi đo pH.', 'It was a guess, not a test. Vegetables stay small for many reasons; sample many spots and measure the pH.'),
              q('Bón không tính liều, lại định rắc thêm khi chưa đo lại.', 'No dose was worked out, and more is planned without a new test.'),
              q('Vôi sống gây bỏng: phải có kính, khẩu trang, găng và chờ lúc lặng gió.', 'Quicklime burns: it takes goggles, a mask, gloves and a calm day.')
            ],
            model: q('Chú nên lấy đất nhiều chỗ, trộn đều, pha nước cất rồi đo pH. Nếu đất chua thật, chú hỏi khuyến nông liều vôi cho đúng loại đất và diện tích. Chú dùng bột đá vôi, đeo kính, khẩu trang, găng, rải lúc lặng gió rồi trộn vào đất. Vài tháng sau đo lại. Đừng rắc thêm khi chưa đo.',
              'Take soil from many spots, mix it, add distilled water and measure the pH. If it really is acidic, ask the farm adviser for the dose for your soil type and area. Use ground limestone, wear goggles, mask and gloves, spread it on a calm day and mix it in. Test again after some months. Do not add more before testing.'),
            explain: q('Bài làm tốt nói được phải đo trước, tính liều, giữ an toàn, và chờ rồi đo lại.', 'A good answer says: measure first, work out the dose, stay safe, then wait and test again.') }
        ],
        mission: q('Con vẽ sơ đồ mảnh vườn, sân trường hay bồn cây gần nhà. Chọn năm chỗ sẽ lấy đất và đánh dấu những chỗ phải đo riêng, như cạnh đống rác hay chân tường vôi. Nếu nhà có giấy pH, con cùng người lớn đeo găng, lấy đất, pha nước cất rồi đo. Đừng lấy đất chỗ vừa phun thuốc hay bón phân. Xong thì rửa tay bằng xà phòng.',
          'Draw a map of a garden, school yard or flower bed near you. Choose five spots to sample and mark any that need their own test, such as next to rubbish or at the foot of a limewashed wall. If you have pH paper, put on gloves with an adult, take the soil, add distilled water and test it. Keep away from soil that was just sprayed or fertilised. Wash your hands with soap afterwards.')
      },
      review: {
        cards: [
          { id: 'c8sp-r1', front: q('Lấy mẫu đất để đo pH thế nào?', 'How do you take a soil sample for a pH test?'), back: q('Lấy nhiều chỗ, sâu ngang tầm rễ, dụng cụ sạch, trộn đều. Chỗ bất thường thì đo riêng.', 'Many spots, root depth, clean tools, mix well. Test unusual spots separately.') },
          { id: 'c8sp-r2', front: q('Vì sao pha đất với nước cất, không dùng nước giếng?', 'Why mix soil with distilled water and not well water?'), back: q('Nước giếng có pH riêng, dễ làm lệch số đo.', 'Well water has a pH of its own, which can shift the reading.') },
          { id: 'c8sp-r3', front: q('Đất quá chua làm hại rễ bằng cách nào?', 'How does very acid soil harm roots?'), back: q('Aluminium trong đất tan ra, làm đầu rễ ngừng dài.', 'Aluminium in the soil dissolves and stops the root tips growing.') },
          { id: 'c8sp-r4', front: q('Cùng pH 5, vì sao đất sét cần nhiều vôi hơn đất cát?', 'At the same pH 5, why does clay need more lime than sand?'), back: q('Hạt sét giữ nhiều acid dự trữ hơn.', 'Clay grains hold more stored acid.') },
          { id: 'c8sp-r5', front: q('Vì sao không rải vôi cùng lúc với phân đạm ammonium?', 'Why not spread lime together with ammonium fertiliser?'), back: q('Sinh ra khí NH₃ bay đi, mất đạm. Bón cách nhau ít nhất 15 ngày.', 'NH₃ gas forms and escapes, so nitrogen is lost. Leave at least 15 days between them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
