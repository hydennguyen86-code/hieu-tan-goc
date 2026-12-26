/* KHTN 8: acid rain, where it comes from, what it harms, how to cut it. New lesson, 2026-12-26. Textbook used only for scope, terms and order; words, pictures and numbers are our own.
 * Sources, read 2026-12-26 (page text unless marked):
 * - Clean rain about pH 5.6 because of CO₂, acid rain, SO₂ and NOₓ carried far and across borders, coal and oil power stations the largest SO₂ source: US EPA, "What is Acid Rain?" (updated 13 Feb 2026),
 *   https://www.epa.gov/acidrain/what-acid-rain
 * - At pH 5 most fish eggs cannot hatch; aluminium washed from soil; soil loses nutrients; thin soils and bedrock matter; heavy downpours lower the pH for a short time; metal and stone wear;
 *   walking in acid rain no more dangerous than in normal rain, the gases and fine particles harm the lungs: US EPA, "Effects of Acid Rain", https://www.epa.gov/acidrain/effects-acid-rain
 * - pH 4 is ten times more acidic than pH 5: US EPA, https://epa.gov/goldkingmine/what-ph
 * - Lakes in calcium-rich rock neutralise acid, lakes in granite do not: NADP, University of Wisconsin, https://nadp2.slh.wisc.edu/educ/acidrain.aspx
 * - Marble and limestone are calcite: rain-washed parts lose carved detail, sheltered parts grow a black gypsum crust, gypsum dissolves in water: USGS, https://pubs.usgs.gov/gip/acidrain/5.html
 * - Limed lakes must be limed again every few years because the water is replaced: AirClim, https://www.airclim.org/working-areas/air-pollution/acidification/liming-countermeasure
 * - Burning hydrogen in very hot air still makes NOₓ: US Department of Energy, https://www.energy.gov/node/4840315
 * - Wet scrubbers remove more than 90% of SO₂, limestone is the usual cheap material: US EPA fact sheet EPA-452/F-03-034, https://www.epa.gov/sites/default/files/2020-08/documents/ffdg.pdf ;
 *   coal power stations in Vietnam use limestone slurry or sea water, some old ones were built without: Ministry of Industry and Trade (26 Dec 2023),
 *   https://moit.gov.vn/bao-ve-moi-truong/giai-phap-bao-ve-moi-truong-tai-cac-nha-may-nhiet-dien-than.html
 * - Air Convention of 1979; SO₂ in Europe down 80% or more since the peaks of about 1980-1990; the 1960s hope that tall stacks would solve it: Grennfelt et al., "Acid rain and air pollution: 50 years of
 *   progress", Ambio 49 (2020), https://pmc.ncbi.nlm.nih.gov/articles/PMC7028813
 * - Vietnam, 23 stations, 2005-2018: mean rain pH 5.83; rain below 5.6 at every station, 46.28% of rains in Hue, 16.99% at Lang (Hanoi); Ca²⁺ is the main neutraliser: Han Thi Ngan et al.,
 *   VNU Journal of Science: Earth and Environmental Sciences 37(2) (2021) 98-106, https://js.vnu.edu.vn/EES/article/view/4708
 * The two lakes of the opening and all readings in the games and questions are made up and say so. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#475569', GREEN = '#15803d', RED = '#b91c1c', BLUE = '#1d4ed8';
  var WATER = '#bfdbfe', SOUR = '#fecaca', ROCK = '#cbd5e1', LIME = '#fef3c7', CLOUD = '#e2e8f0', SKY = '#eff6ff';
  /** no-break space inside big numbers, between a number and its unit, and after pH */
  function tie(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/pH (?=\d)/g, 'pH\u00a0').replace(/(\d) (?=(?:km|m)(?![\wÀ-ỹ]))/g, '$1\u00a0'); }
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function rect(x, y, w, h, fill, stroke, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>';
  }
  function line(d, color, w, fill, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || MUTED) + '" stroke-width="1.5"/>'; }
  /** cloud with a flat base: centre cx, base at y, about 2w wide and 1.2w high */
  function cloud(cx, y, w, fill) {
    return '<path d="M' + (cx - w) + ',' + y + ' a' + w * 0.36 + ',' + w * 0.36 + ' 0 0 1 ' + w * 0.2 + ',' + -w * 0.62 + ' a' + w * 0.5 + ',' + w * 0.5 + ' 0 0 1 ' + w * 0.95 + ',' + -w * 0.2 + ' a' + w * 0.42 + ',' + w * 0.42 + ' 0 0 1 ' + w * 0.65 + ',' + w * 0.4 + ' a' + w * 0.24 + ',' + w * 0.24 + ' 0 0 1 ' + w * 0.2 + ',' + w * 0.42 + ' Z" fill="' + (fill || CLOUD) + '" stroke="' + MUTED + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function rain(x, y, n, step, len) { var d = ''; for (var i = 0; i < n; i++) d += 'M' + (x + i * step) + ',' + (y + (i % 2) * 8) + ' l-5,' + (len || 18) + ' '; return line(d, BLUE, 4); }
  /** factory 84 wide standing on y, chimney on the left */
  function factory(x, y) { return '<path d="M' + x + ',' + y + ' v-78 h20 v44 l20,-16 v16 l22,-16 v16 l22,-16 v50 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function car(x, y) { return '<path d="M' + x + ',' + (y - 10) + ' v-20 l16,-4 l14,-20 h32 l14,20 l14,4 v20 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + dot(x + 22, y - 9, 9, INK, INK) + dot(x + 68, y - 9, 9, INK, INK); }
  /** a lake cut open: bowl of water 170 wide in a block of rock */
  function lake(x, y, rock, water) { return rect(x, y, 182, 92, rock, MUTED) + '<path d="M' + (x + 14) + ',' + (y + 3) + ' q8,58 50,58 h54 q42,0 50,-58 Z" fill="' + water + '" stroke="' + BLUE + '" stroke-width="3"/>'; }
  function fish(x, y, fill) { return '<path d="M' + x + ',' + y + ' q14,-14 32,0 l12,-9 v18 l-12,-9 q-18,14 -32,0 Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>'; }
  /** bust on a base; worn = softened, no face lines */
  function bust(cx, y, worn) {
    return rect(cx - 38, y - 18, 76, 18, ROCK, MUTED) + '<path d="M' + (cx - 32) + ',' + (y - 20) + ' q2,-26 22,-30 v-10 q-14,-10 -10,-28 q6,-18 20,-18 q16,0 20,18 q4,18 -10,28 v10 q20,4 22,30 Z" fill="#f8fafc" stroke="' + INK + '" stroke-width="3"/>' +
      (worn ? '' : line('M' + (cx - 9) + ',' + (y - 88) + ' h7 M' + (cx + 5) + ',' + (y - 88) + ' h7 M' + (cx + 1) + ',' + (y - 84) + ' v8 M' + (cx - 5) + ',' + (y - 69) + ' q6,5 12,0 M' + (cx - 14) + ',' + (y - 36) + ' l14,12 l14,-12', INK, 3, null, 'detail'));
  }

  /* ---------- from the chimney to the drop ---------- */
  var cleanPic = card(cloud(96, 88, 78) + rain(52, 100, 5, 24) + same(258, 46, 'CO₂', INK) + arrow(224, 50, 186, 62, MUTED) + arrow(130, 152, 182, 168, BLUE) +
    rect(196, 146, 80, 40, WATER) + line('M192,112 V188 H280 V112') + lab(296, 174, 'pH 5,6', 'pH 5.6', INK, 'start'), 206);
  var sPic = card(factory(16, 180) + lab(80, 208, 'Đốt than', 'Burning coal') + arrow(46, 90, 88, 56, RED) + same(124, 52, 'SO₂', RED) + arrow(158, 46, 208, 46, MUTED) + cloud(300, 94, 76, SOUR) + same(300, 74, 'H₂SO₄') + rain(252, 108, 6, 20, 24), 242);
  var nPic = card(car(16, 180) + lab(94, 208, 'Máy rất nóng', 'Very hot engine') + same(68, 60, 'N₂ + O₂', BLUE) + arrow(68, 74, 68, 114, BLUE) + arrow(124, 144, 164, 116, RED) + same(200, 104, 'NOₓ', RED) + arrow(222, 78, 248, 62, MUTED) + cloud(324, 86, 64, SOUR) + same(324, 70, 'HNO₃') + rain(276, 100, 5, 20, 24), 242);
  var windPic = card(factory(14, 150) + same(140, 38, 'SO₂', RED) + same(214, 38, 'NOₓ', RED) + arrow(100, 58, 252, 58, BLUE) + '<path d="M120,150 l46,-62 l30,38 l22,-26 l36,50 Z" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3" stroke-linejoin="round"/>' +
    cloud(326, 74, 58, SOUR) + rain(292, 86, 5, 17) + '<path d="M270,132 h116 q-10,20 -58,20 q-48,0 -58,-20 Z" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="3"/>' + lab(72, 180, 'Nhà máy', 'Power plant') + lab(312, 184, 'Hồ ở rất xa', 'Lake far away'), 218);
  function crowd(x, y, n) { var s = ''; for (var i = 0; i < n; i++) s += dot(x + (i % 25) * 9.5, y + Math.floor(i / 25) * 10, 3.4, RED, RED, 'h' + n); return s; }
  var tenPic = card([[14, 'pH 6', 1, 40], [64, 'pH 5', 10, 40], [114, 'pH 4', 100, 60]].map(function (r) { return rect(12, r[0], 376, r[3], '#ffffff', MUTED) + same(60, r[0] + r[3] / 2 + 8, r[1]) + crowd(126, r[0] + (r[2] === 100 ? 15 : 20), r[2]); }).join('') +
    dot(110, 200, 5, RED, RED) + lab(126, 208, 'acid trong nước', 'acid in the water', INK, 'start'), 242);

  /** pH 4 at x = 50, one unit = 100 */
  var limitPic = card(rect(20, 60, 190, 36, SOUR, RED) + rect(210, 60, 170, 36, WATER, BLUE) + line('M210,60 V110', INK, 5, null, 'limit') + lab(210, 24, '5,6', '5.6') + [4, 5, 6, 7].map(function (v) { return line('M' + (50 + (v - 4) * 100) + ',96 v12', INK, 3) + same(50 + (v - 4) * 100, 132, String(v)); }).join('') +
    lab(110, 164, 'Mưa acid', 'Acid rain', RED) + lab(300, 164, 'Không phải', 'Not acid rain', BLUE), 200);

  /* ---------- what it harms ---------- */
  var lakesPic = card(rain(40, 12, 7, 22) + rain(236, 12, 7, 22) + lake(12, 48, LIME, WATER) + lake(206, 48, ROCK, SOUR) + same(103, 84, 'pH 7') + same(297, 84, 'pH 5') + lab(103, 166, 'Đá vôi', 'Limestone') + lab(297, 166, 'Đá granite', 'Granite'), 204);
  var eggs = ''; [[210, 96], [228, 104], [246, 96], [264, 104], [282, 96], [300, 104]].forEach(function (p) { eggs += dot(p[0], p[1], 8, '#fde68a', '#92400e', 'egg'); });
  var fishPic = card('<path d="M12,12 h120 q20,110 60,130 h-180 Z" fill="#d6a77a" stroke="#92400e" stroke-width="3"/><path d="M148,54 h240 v88 h-196 q-26,-20 -44,-88 Z" fill="' + SOUR + '" stroke="' + BLUE + '" stroke-width="3"/>' +
    lab(68, 48, 'Đất', 'Soil') + dot(60, 92, 7, '#94a3b8', INK) + dot(88, 108, 7, '#94a3b8', INK) + arrow(102, 100, 178, 118, MUTED) + eggs + same(344, 106, 'pH 5') + dot(24, 172, 7, '#94a3b8', INK) + lab(38, 180, 'aluminium', 'Aluminium', INK, 'start') + dot(190, 172, 8, '#fde68a', '#92400e') + lab(206, 180, 'trứng cá chết', 'dead fish eggs', INK, 'start'), 214);
  var stonePic = card(bust(80, 150) + arrow(140, 92, 256, 92, MUTED) + same(198, 72, 'H₂SO₄', RED) + bust(320, 150, true) + lab(80, 180, 'CaCO₃ mới', 'New CaCO₃') + lab(300, 180, 'Sau nhiều năm', 'Years later'), 214);

  /* ---------- cutting it ---------- */
  var washPic = card(line('M20,120 H140', MUTED, 26) + same(72, 92, 'SO₂', RED) + rect(142, 14, 116, 150, '#ffffff', INK) + lab(200, 44, 'Đá vôi', 'Limestone') + line('M168,82 l-6,14 M200,82 v14 M232,82 l6,14 M168,110 l-6,14 M200,110 v14 M232,110 l6,14', '#a16207', 5) +
    arrow(260, 60, 322, 40, GREEN) + lab(386, 82, 'Bớt SO₂', 'Less SO₂', GREEN, 'end') + arrow(260, 142, 300, 142, MUTED) + same(346, 150, 'CaSO₄'), 178);
  function turbine(x, y) { return line('M' + x + ',' + y + ' V' + (y - 92), MUTED, 6) + line('M' + x + ',' + (y - 92) + ' v-38 M' + x + ',' + (y - 92) + ' l33,19 M' + x + ',' + (y - 92) + ' l-33,19', '#0ea5e9', 7) + dot(x, y - 92, 5, INK, INK); }
  var energyPic = card(turbine(70, 150) + '<path d="M156,142 l20,-58 h78 l-20,58 Z" fill="#1d4ed8" stroke="' + INK + '" stroke-width="3"/>' + line('M182,142 l20,-58 M208,142 l20,-58 M166,113 h78', '#ffffff', 2) + dot(236, 40, 18, '#fde047', '#a16207') +
    dot(336, 82, 26, '#ffffff', INK) + rect(325, 107, 22, 20, '#94a3b8', INK) + lab(70, 180, 'Gió', 'Wind') + lab(202, 180, 'Mặt trời', 'Sun') + lab(336, 180, 'Tắt bớt', 'Switch off'), 214);

  /* ---------- summary, hook, questions ---------- */
  function box(x, y, w, h, fill, stroke, vi, en) { return rect(x, y, w, h, fill, stroke) + (vi === en ? same(x + w / 2, y + h / 2 + 8, vi) : lab(x + w / 2, y + 27, vi, en)); }
  var summaryPic = card(box(30, 12, 340, 60, ROCK, MUTED, 'Đốt than, dầu; máy nóng', 'Burning coal, oil; engines') + arrow(200, 76, 200, 104, MUTED) + box(30, 110, 340, 44, SOUR, RED, 'SO₂, NOₓ', 'SO₂, NOₓ') + arrow(200, 158, 200, 186, MUTED) + box(30, 192, 340, 44, SOUR, RED, 'H₂SO₄, HNO₃', 'H₂SO₄, HNO₃') +
    arrow(200, 240, 200, 268, BLUE) + box(30, 274, 340, 60, WATER, BLUE, 'Mưa pH dưới 5,6', 'Rain below pH 5.6') + arrow(110, 338, 110, 364, MUTED) + arrow(290, 338, 290, 364, MUTED) + box(12, 370, 182, 60, '#ffffff', MUTED, 'Hại hồ, đất', 'Harms lakes') + box(206, 370, 182, 60, '#ffffff', MUTED, 'Mòn đá, thép', 'Wears stone'), 442);
  var hookPic = card(cloud(200, 78, 62) + rain(40, 88, 7, 22) + rain(230, 88, 7, 22) +
    '<path d="M14,132 h176 q-14,44 -88,44 q-74,0 -88,-44 Z" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="3"/><path d="M210,132 h176 q-14,44 -88,44 q-74,0 -88,-44 Z" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="3"/>' + fish(52, 152, '#fb923c') + fish(108, 152, '#fb923c') +
    same(298, 164, '?', RED, null, 32) + lab(102, 202, 'Hồ Đông', 'East lake') + lab(298, 202, 'Hồ Tây', 'West lake'), 236);
  function town(x, ph, en) { return factory(x, 136) + arrow(x + 24, 48, x + 52, 34, RED) + rect(x - 12, 136, 182, 10, '#94a3b8') + lab(x + 133, 48, ph, en, BLUE) + rain(x + 110, 84, 4, 16, 12); }
  var DUST = [[240, 72], [254, 84], [268, 70], [282, 82], [306, 112], [318, 126], [332, 116], [346, 127], [358, 114], [372, 126], [380, 108], [310, 96]];
  var townPic = card(town(24, 'pH 4,6', 'pH 4.6') + town(214, 'pH 5,9', 'pH 5.9') + DUST.map(function (p) { return dot(p[0], p[1], 4, '#fef3c7', '#92400e', 'dust'); }).join('') +
    lab(103, 172, 'Phố A', 'Town A') + lab(293, 172, 'Phố B', 'Town B') + dot(116, 212, 4, '#fef3c7', '#92400e') + lab(130, 220, 'bụi đá vôi', 'limestone dust', INK, 'start'), 256);
  /** pH through the year: pH 7 at y = 40, one unit = 44; month m at x = 60 + (m - 1) * 28 */
  function py(v) { return 40 + (7 - v) * 44; }
  function mx(m) { return 60 + (m - 1) * 28; }
  var YEAR = [6.4, 6.4, 6.3, 6.3, 4.8, 6.0, 6.2, 6.3, 6.4, 6.4, 6.4, 6.4];
  var yearPic = card(rect(mx(4.5), 26, mx(5.5) - mx(4.5), py(4) - 26, '#fde68a', '#a16207', 'spawn') + [4, 5, 6, 7].map(function (v) { return line('M60,' + py(v) + ' H376', '#cbd5e1', 2) + same(44, py(v) + 8, String(v), INK, 'end'); }).join('') +
    line('M' + YEAR.map(function (v, i) { return mx(i + 1) + ',' + py(v); }).join(' L'), BLUE, 5, null, 'curve') + lab(mx(5), py(4) + 30, 'Cá đẻ', 'Spawning', '#92400e') + lab(300, py(4) + 30, 'Các tháng', 'Months'), 244);
  var crustPic = card('<path d="M16,30 H214 V52 H16 Z" fill="#c2410c" stroke="' + INK + '" stroke-width="3"/>' + rect(28, 52, 12, 122, '#94a3b8', INK) + bust(124, 174) + line('M96,150 q4,-18 20,-22 M108,92 q-6,14 4,24 M140,92 q8,12 -2,24 M152,150 q-4,-18 -18,-22', '#0f172a', 8, null, 'black') +
    bust(310, 174, true) + rain(262, 24, 6, 20) + lab(120, 202, 'Dưới mái', 'Under a roof') + lab(310, 202, 'Ngoài mưa', 'In the rain'), 236);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }
  var cleanAlt = q('Khí CO₂ tan vào giọt mưa. Cốc nước mưa sạch có pH 5,6.', 'CO₂ gas dissolves in the raindrops. The glass of clean rain has pH 5.6.');
  var sAlt = q('Nhà máy đốt than thả khí SO₂. Trong mây có H₂SO₄ rồi mưa rơi xuống.', 'A coal plant gives off SO₂. There is H₂SO₄ in the cloud, and rain falls.');
  var windAlt = q('Gió đưa SO₂ và NOₓ từ nhà máy qua dãy núi. Mưa rơi xuống một cái hồ ở rất xa.', 'Wind carries SO₂ and NOₓ from a power plant over the mountains. Rain falls on a lake far away.');
  var tenAlt = q('Ba hàng chấm đỏ chỉ lượng acid: pH 6 có 1 chấm, pH 5 có 10 chấm, pH 4 có 100 chấm.', 'Three rows of red dots show the acid: 1 dot at pH 6, 10 dots at pH 5, 100 dots at pH 4.');
  var lakesAlt = q('Mưa rơi xuống hai hồ. Hồ trên đá vôi có pH 7. Hồ trên đá granite có pH 5.', 'Rain falls on two lakes. The lake on limestone has pH 7. The lake on granite has pH 5.');
  var stoneAlt = q('Tượng mới bằng CaCO₃ còn rõ nét. Sau nhiều năm gặp H₂SO₄, nét khắc đã mờ hết.', 'A new CaCO₃ statue has clear details. After years of H₂SO₄ the carving is gone.');
  var washAlt = q('Khói có SO₂ đi vào tháp phun đá vôi. Khói ra còn ít SO₂, dưới đáy lấy được CaSO₄.', 'Smoke with SO₂ enters a tower sprayed with limestone. The smoke leaving has less SO₂, and CaSO₄ comes out below.');

  KL.registerLesson({
    id: 'c8-acid-rain', version: 1, minutes: 25,
    summary: q('Khí từ ống khói và ống xả biến thành acid trong mưa. Con học đọc pH của mưa, xem mưa acid hại những gì, và chặn nó ở đâu thì được việc.',
      'Gases from chimneys and exhaust pipes turn into acid in the rain. Learn to read the pH of rain, see what acid rain harms, and find where to stop it.'),
    terms: [q('mưa acid', 'acid rain'), q('sulfur dioxide', 'sulfur dioxide'), q('đá vôi', 'limestone'), q('đá cẩm thạch', 'marble'), q('nguồn thải', 'source of pollution')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ủa Tại Sao', verified: '2026-12-26', title: q('Mưa acid hình thành như thế nào?', 'How does acid rain form?'), url: 'https://www.youtube.com/watch?v=yYbCOTH6lBs' },
      { kind: 'video', lang: 'vi', source: 'Môi Trường Hợp Nhất', verified: '2026-12-26', title: q('Mưa acid là gì? (hơn 1 phút)', 'What is acid rain? (just over a minute)'), url: 'https://www.youtube.com/watch?v=lu_l0W6eINo' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Chuyện gì đã xảy ra với mưa acid?', 'Whatever happened to acid rain?'), url: 'https://www.youtube.com/watch?v=WIdWjqZsGgg' }
    ],
    steps: {
      hook: {
        scenario: q('Hồ Đông và hồ Tây cách nhau vài cây số (chuyện giả sử). Nhiều năm nay hai hồ hứng cùng những cơn mưa acid. Hồ Đông vẫn đầy cá. Hồ Tây thì gần như không còn con nào.',
          'East lake and West lake are a few kilometres apart (a made-up story). For years the same acid rain has fallen on both. East lake is still full of fish. West lake has almost none.'),
        figure: { svg: hookPic, alt: q('Một đám mây mưa xuống hai hồ. Hồ Đông có cá, hồ Tây có dấu hỏi.', 'One cloud rains on two lakes. East lake has fish; West lake has a question mark.') },
        prompt: q('Con đoán xem, vì sao chỉ hồ Tây mất cá?', 'Why do you think only West lake lost its fish?'),
        options: [{ text: q('Hồ Tây nằm gần nhà máy hơn một chút', 'West lake is a little nearer the factory') }, { text: q('Đá ở lòng hai hồ khác nhau', 'The rock under the two lakes is different') }, { text: q('Cá hồ Tây là loài yếu hơn', 'West lake had a weaker kind of fish') }],
        answer: 1,
        reveal: q('Lòng hồ Đông là đá vôi, khử bớt acid trong nước mưa. Lòng hồ Tây là đá granite, gần như không khử được gì, nên nước chua dần. Vậy acid trong mưa từ đâu ra, và làm sao cho bớt đi?',
          'East lake lies on limestone, which removes some acid from the rain water. West lake lies on granite, which removes almost none, so its water slowly turned acidic. So where does the acid come from, and how can we cut it?')
      },
      explore: {
        intro: q('Có hai trò. **Khí từ đâu**: đoán xem mỗi nguồn thả thêm khí nào. **Mưa rơi vào đâu**: đoán xem cơn mưa pH 4,4 (giả sử) làm gì vật đó sau nhiều năm. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Where from**: guess which gas each source adds. **Where it lands**: guess what rain of pH 4.4 (made up) does to each thing over many years. Pick one, guess, then see the result. Only the first guess of each one counts.'),
        widget: 'c8-acid-rain/rain-lab',
        tasks: [
          { id: 'gas-four', auto: true, text: q('Khí từ đâu: đoán đúng ngay lần đầu 4 nguồn.', 'Where from: guess 4 sources right the first time.') },
          { id: 'gas-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') },
          { id: 'land-four', auto: true, text: q('Mưa rơi vào đâu: đoán đúng ngay lần đầu 4 vật.', 'Where it lands: guess 4 things right the first time.') },
          { id: 'land-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ ống khói tới giọt mưa', 'From the chimney to the raindrop'), items: [
            { svg: cleanPic, alt: cleanAlt, text: q('Mưa sạch cũng hơi chua. Khí CO₂ trong không khí tan vào giọt nước, tạo acid yếu, nên pH khoảng 5,6.', 'Even clean rain is slightly acidic. CO₂ from the air dissolves in the drops and makes a weak acid, so the pH is about 5.6.') },
            { svg: sPic, alt: sAlt, text: q('Than và dầu có lẫn lưu huỳnh, đốt lên sinh ra SO₂. Vào không khí: 2SO₂ + O₂ + 2H₂O → 2H₂SO₄.', 'Coal and oil contain some sulfur, and burning it makes SO₂. In the air: 2SO₂ + O₂ + 2H₂O → 2H₂SO₄.') },
            { svg: nPic, alt: q('Trong máy xe rất nóng, N₂ và O₂ tạo ra NOₓ. Trong mây có HNO₃ rồi mưa rơi xuống.', 'In a very hot car engine, N₂ and O₂ make NOₓ. There is HNO₃ in the cloud, and rain falls.'), text: q('Trong máy rất nóng, N₂ và O₂ của không khí tạo ra NO, NO₂, gọi chung là NOₓ. NOₓ thành nitric acid HNO₃.', 'In a very hot engine, N₂ and O₂ from the air make NO and NO₂, together called NOₓ. These gases turn into nitric acid, HNO₃.') },
            { svg: windPic, alt: windAlt, text: q('Gió đưa các khí ấy đi rất xa, qua cả biên giới. Nơi không có nhà máy vẫn có thể có mưa acid.', 'Wind carries these gases very far, even across borders. A place with no factories can still get acid rain.') }
          ] },
          { type: 'check', question: mc('c8ar-c1', 'explain', 1, q('Có loại động cơ đốt khí hydrogen H₂ với không khí, bên trong rất nóng. H₂ không có lưu huỳnh, cũng không có carbon. Khí thải của nó có thể góp vào mưa acid không?', 'Some engines burn hydrogen gas, H₂, with air and get very hot inside. H₂ has no sulfur and no carbon. Can their exhaust add to acid rain?'),
            q('Có, vì khí thải vẫn có thể có NOₓ', 'Yes, the exhaust can still contain NOₓ'), q('Nguyên liệu tạo NOₓ nằm sẵn trong không khí.', 'What NOₓ is made of is already in the air.'), [
              [q('Không, vì khí thải chỉ toàn hơi nước', 'No, the exhaust is only water vapour'), q('Con xem thứ gì cùng đi vào động cơ với H₂. Ngoài oxygen, trong đó còn khí nào?', 'Look at what enters the engine with the H₂. Apart from oxygen, which other gas is in it?')],
              [q('Có, vì khí thải vẫn có thể có SO₂', 'Yes, the exhaust can still contain SO₂'), q('Muốn có SO₂ thì phải có nguyên tố S. Con tìm xem S ở đâu ra.', 'SO₂ needs the element S. Where would the S come from?')]
            ], q('Lò và động cơ thật nóng làm N₂ và O₂ của không khí kết hợp thành NOₓ, dù đốt nhiên liệu nào. Vì thế người ta phải hạ nhiệt ngọn lửa hoặc lọc khí thải.', 'Very hot furnaces and engines make N₂ and O₂ from the air combine into NOₓ, whatever the fuel. So engineers cool the flame or clean the exhaust.')) },
          { type: 'chain', title: q('Đọc pH của nước mưa', 'Reading the pH of rain'), items: [
            { svg: tenPic, alt: tenAlt, text: q('pH giảm 1 đơn vị là acid trong nước nhiều gấp 10 lần. Giảm thêm 1 đơn vị nữa là gấp 100 lần.', 'When the pH drops by 1, there is 10 times more acid in the water. Drop by 1 more and it is 100 times.') },
            { svg: limitPic, alt: q('Trục pH từ 4 đến 7. Vạch mốc ở 5,6. Bên trái mốc là mưa acid.', 'A pH line from 4 to 7 with a mark at 5.6. Acid rain is on the left of the mark.'), text: q('Mưa sạch đã có pH khoảng 5,6, nên người ta thường lấy mốc này: mưa có pH dưới 5,6 gọi là mưa acid.', 'Clean rain is already at about pH 5.6, so that is the usual limit: rain with a pH below 5.6 is called acid rain.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Mưa ở phố nào cũng là mưa acid? Không. Cùng một nơi, trận này chua, trận khác không. Phải đo mới biết.', 'Is all rain in town acid rain? No. In the same place one rain is acidic and the next is not. You have to measure it.') },
          { type: 'callout', kind: 'real', text: q('Ở Việt Nam, 2005–2018, 23 trạm đo được pH mưa trung bình 5,83. Trạm nào cũng có trận dưới 5,6: Huế 46%, Láng (Hà Nội) 17%.', 'In Vietnam, 2005–2018, rain at 23 stations had a mean pH of 5.83. Every station had some rain below 5.6: Hue 46%, Lang (Hanoi) 17%.') },
          { type: 'chain', title: q('Mưa acid hại những gì?', 'What does acid rain harm?'), items: [
            { svg: lakesPic, alt: lakesAlt, text: q('Đá vôi khử bớt acid của nước mưa. Đá granite gần như không khử được, nên hồ trên đá này chua dần.', 'Limestone removes some of the acid in rain water. Granite removes almost none, so a lake on granite slowly turns acidic.') },
            { svg: fishPic, alt: q('Aluminium từ đất trôi xuống hồ. Nước hồ có pH 5, trứng cá không nở.', 'Aluminium moves from the soil into the lake. The lake is at pH 5 and the fish eggs do not hatch.'), text: q('Ở pH 5, phần lớn trứng cá không nở. Mưa acid kéo aluminium từ đất xuống hồ và làm đất mất chất nuôi cây.', 'At pH 5 most fish eggs do not hatch. Acid rain washes aluminium into lakes and strips the soil of nutrients that trees need.') },
            { svg: stonePic, alt: stoneAlt, text: q('Đá vôi, đá cẩm thạch bị mòn: CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O. Kim loại cũng mòn nhanh hơn.', 'Limestone and marble wear away: CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O. Metal corrodes faster too.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Mưa acid làm bỏng da? Không. Đi dưới mưa ấy không nguy hiểm hơn mưa thường. Hại phổi là khí SO₂, NOₓ và bụi mịn ta hít vào.', 'Does acid rain burn skin? No. Walking in it is no more dangerous than normal rain. What harms lungs is SO₂, NOₓ and the fine dust we breathe in.') },
          { type: 'check', question: mc('c8ar-c2', 'explain', 0, q('Một hồ trên đá granite có pH 5,0. Người ta rải bột đá vôi, pH lên 6,7. Bốn năm sau đo lại chỉ còn 5,2 (giả sử). Cách hiểu nào hợp lí?', 'A lake on granite has pH 5.0. People spread ground limestone and the pH rises to 6.7. Four years later it is only 5.2 (made-up data). What makes sense?'),
            q('Đá vôi đã hết, nước chua vẫn đổ về', 'The limestone is gone, acid water still flows in'), q('Nước trong hồ được thay dần bằng nước mới.', 'New water keeps replacing the old water in the lake.'), [
              [q('Đá vôi nằm lâu ngày biến thành acid', 'The limestone slowly turned into an acid'), q('CaCO₃ gặp acid thì tạo ra muối. Muối ấy có sinh thêm acid không?', 'CaCO₃ and acid make a salt. Does that salt make more acid?')],
              [q('Đá granite dưới đáy đã tan ra acid', 'The granite on the bottom gave off acid'), q('Granite gần như không phản ứng. Con xem lại thứ gì vẫn rơi xuống hồ mỗi năm.', 'Granite hardly reacts. What still falls on the lake every year?')]
            ], q('Rải đá vôi chỉ đỡ được vài năm rồi phải rải lại. Muốn hồ khoẻ lâu dài thì mưa phải bớt acid.', 'Liming helps for only a few years, then it must be done again. For a healthy lake in the long run, the rain itself must become less acidic.')) },
          { type: 'chain', title: q('Chặn ngay từ nguồn', 'Stop it at the source'), items: [
            { svg: washPic, alt: washAlt, text: q('Rửa khói bằng nước lẫn bột đá vôi: 2CaCO₃ + 2SO₂ + O₂ → 2CaSO₄ + 2CO₂. Hệ thống tốt giữ hơn 90% SO₂.', 'Water with limestone powder washes the smoke: 2CaCO₃ + 2SO₂ + O₂ → 2CaSO₄ + 2CO₂. A good system removes over 90% of the SO₂.') },
            { svg: energyPic, alt: q('Tua-bin gió, tấm pin mặt trời và một bóng đèn đã tắt.', 'A wind turbine, a solar panel and a light bulb that is switched off.'), text: q('Dùng than, dầu ít lưu huỳnh, thêm điện gió, điện mặt trời. Bớt phí điện thì nhà máy bớt phải đốt than.', 'Use coal and oil with little sulfur, and more wind and solar power. Waste less electricity and power plants burn less coal.') }
          ] },
          { type: 'callout', kind: 'real', text: q('Năm 1979, nhiều nước kí công ước chung về không khí. SO₂ ở châu Âu nay đã giảm từ 80% trở lên so với đỉnh khoảng 1980–1990.', 'In 1979 many countries signed a shared agreement on clean air. SO₂ in Europe has fallen by 80% or more from its peak around 1980–1990.') },
          { type: 'callout', kind: 'warning', text: q('Con không tự pha acid để làm “mưa acid”, không đốt lưu huỳnh, không đứng gần ống xả. SO₂ và NO₂ làm rát mũi, khó thở.', 'Never mix acids to make “acid rain”, never burn sulfur, and keep away from exhaust pipes. SO₂ and NO₂ sting your nose and make breathing hard.') }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Đốt than, dầu và máy nóng thả SO₂, NOₓ. Chúng thành H₂SO₄, HNO₃, làm mưa có pH dưới 5,6, hại hồ, đất, đá và thép.', 'Burning coal and oil and hot engines give off SO₂ and NOₓ. They become H₂SO₄ and HNO₃, bring rain below pH 5.6 and harm lakes, soil, stone and steel.') },
        keyPoints: [
          { svg: cleanPic, alt: cleanAlt, text: q('Mưa sạch có pH khoảng 5,6 vì có CO₂ tan vào.', 'Clean rain has pH 5.6 because CO₂ dissolves in it.') },
          { svg: sPic, alt: sAlt, text: q('SO₂ và NOₓ thành sulfuric acid và nitric acid.', 'SO₂ and NOₓ turn into sulfuric acid and nitric acid.') },
          { svg: tenPic, alt: tenAlt, text: q('pH giảm 1 đơn vị, acid nhiều gấp 10 lần.', 'One pH unit lower means 10 times more acid.') },
          { svg: lakesPic, alt: lakesAlt, text: q('Lòng hồ đá vôi khử bớt acid, đá granite thì không.', 'A limestone lake bed removes acid; granite does not.') },
          { svg: stonePic, alt: stoneAlt, text: q('Đá vôi, đá cẩm thạch và kim loại bị mòn.', 'Limestone, marble and metal wear away.') },
          { svg: washPic, alt: washAlt, text: q('Chặn từ nguồn: rửa khói, nhiên liệu sạch, bớt phí điện.', 'Stop it at the source: wash smoke, cleaner fuel, less waste.') }
        ],
        links: [
          { lesson: 'c8-oxides', note: q('SO₂ là oxide acid nên phản ứng được với đá vôi trong tháp rửa khói.', 'SO₂ is an acidic oxide, so it reacts with limestone in the smoke washer.') },
          { lesson: 'c8-acids-bases', note: q('Ở đó con học thang pH. Ở đây con biết thêm mỗi đơn vị là 10 lần.', 'There you learned the pH scale. Here you add that each unit means 10 times.') },
          { lesson: 'b8-air-quality', note: q('Khí và bụi làm mưa chua cũng là thứ làm không khí xấu cho phổi.', 'The gases and dust that make rain acidic also make the air bad for your lungs.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ar-p1', 'connect', 2, q('Nối với bài Acid, base. Hai phố đo mưa cùng ngày (giả sử). Không khí phố B nhiều bụi đá vôi. Một bạn nói: “Mưa phố B ít chua hơn, vậy phố B thải ít SO₂ hơn.” Con nghĩ sao?', 'Linked to Acids and bases. Two towns test their rain on one day (made-up data). The air in B is full of limestone dust. A friend says: “Rain in B is less acidic, so B gives off less SO₂.” What do you think?'),
            q('Chưa chắc, phải đo riêng SO₂ mới biết', 'Not certain; measure SO₂ itself'), q('Bụi ấy có thể đã khử bớt acid trong mưa.', 'That dust may have removed some of the acid.'), [
              [q('Đúng, pH cao hơn là SO₂ ít hơn', 'True; a higher pH means less SO₂'), q('Trong không khí phố B còn có gì? Thứ ấy gặp acid thì sao?', 'What else is in the air of town B? What happens when it meets acid?')],
              [q('Sai, pH cao hơn là SO₂ nhiều hơn', 'False; a higher pH means more SO₂'), q('Nếu chỉ thêm SO₂ mà không có gì khác, pH của mưa đi lên hay đi xuống?', 'If you add only SO₂ and nothing else, does the pH of rain go up or down?')]
            ], q('pH của mưa là kết quả của cả acid lẫn chất khử acid. Ở Việt Nam, các nhà khoa học thấy ion Ca²⁺ góp phần chính làm mưa bớt chua. Mưa ít chua chưa chắc không khí sạch.', 'The pH of rain depends on both the acid and what removes it. In Vietnam, scientists found that Ca²⁺ ions do most to make rain less acidic. Less acidic rain does not always mean clean air.'),
            { svg: townPic, alt: q('Mỗi phố có một nhà máy. Mưa phố A có pH 4,6. Mưa phố B có pH 5,9, trong không khí có nhiều bụi đá vôi.', 'Each town has a factory. Rain in town A has pH 4.6. Rain in town B has pH 5.9, with limestone dust in the air.') }),
          { id: 'c8ar-p2', type: 'numeric', kind: 'compute',
            prompt: q('Sương mù cũng có thể bị acid. Giả sử trên núi, mưa sạch có pH 5,6, còn sương mù sáng nay có pH 2,6. Trong cùng một lít nước, acid của sương mù nhiều gấp mấy lần của mưa sạch?', 'Fog can be acidic too. Suppose clean rain on a mountain has pH 5.6 and this morning’s fog has pH 2.6. In one litre of water, how many times more acid does the fog have than the clean rain?'),
            answer: 1000, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 3, feedback: q('3 là số đơn vị pH chênh nhau. Mỗi đơn vị ứng với gấp mấy lần?', '3 is the difference in pH units. How many times does each unit stand for?') },
              { value: 30, feedback: q('Con đã lấy 10 cộng ba lần. Mỗi bậc lại gấp 10 lần bậc trước, nên phải nhân.', 'You added 10 three times. Each step is 10 times the one before, so multiply.') },
              { value: 100, feedback: q('Con đếm lại số bậc từ 5,6 xuống 2,6.', 'Count the steps from 5.6 down to 2.6 again.') }
            ],
            wrongFeedback: q('Con đi từng bậc: 5,6 rồi 4,6 rồi cứ thế xuống. Mỗi bậc nhân thêm 10.', 'Go step by step: 5.6, then 4.6, and so on. Multiply by 10 at each step.'),
            explain: q('Từ 5,6 xuống 2,6 là ba đơn vị: 10 · 10 · 10 = 1 000 lần. Nhìn hai số pH thấy gần nhau, mà lượng acid khác nhau rất xa.', 'From 5.6 down to 2.6 is three units: 10 · 10 · 10 = 1,000 times. The two pH numbers look close, but the amounts of acid are far apart.') },
          { id: 'c8ar-p3', type: 'order', kind: 'explain',
            prompt: q('Đèo núi này không có nhà máy. Vậy mà suối ở phía bên kia núi vẫn chua dần vì xe tải. Con xếp các việc theo thứ tự.', 'There are no factories near this mountain pass. Still, the stream on the far side slowly turns acidic because of lorries. Put the events in order.'),
            items: [{ text: q('Xăng dầu cháy làm bên trong máy xe rất nóng', 'Burning fuel makes the engine very hot inside') }, { text: q('N₂ và O₂ của không khí kết hợp thành NOₓ', 'N₂ and O₂ from the air combine into NOₓ') }, { text: q('Khói xe ra khỏi ống xả, theo gió qua núi', 'Exhaust leaves the pipe and drifts over the mountain') }, { text: q('Khí biến thành HNO₃, tan vào giọt nước trong mây', 'The gas becomes HNO₃ and dissolves in cloud drops') }, { text: q('Mưa rơi xuống suối, pH của suối giảm', 'Rain falls in the stream and its pH goes down') }],
            wrongFeedback: q('Con tìm xem khí được sinh ra ở đâu, rồi đi theo nó. Phải thành acid rồi mới tan vào giọt nước và rơi xuống.', 'Find where the gas is made, then follow it. It becomes an acid before it falls in the drops.'),
            explain: q('NOₓ sinh ra ngay trong máy nóng, rồi mới theo gió đi xa. Vì thế nơi thải khí và nơi bị hại có thể cách nhau cả dãy núi.', 'NOₓ is made inside the hot engine and then travels with the wind. So the place that gives off the gas and the place that is harmed can be a whole mountain range apart.') },
          mc('c8ar-p4', 'find-error', 1, q('Hình là pH của một hồ trong năm (giả sử). Khoa viết: “Trung bình cả năm là 6,2. Trứng cá chỉ hỏng khi pH xuống khoảng 5. Vậy lứa cá năm nay an toàn.” Khoa sai ở đâu?', 'The picture shows the pH of a lake through the year (made-up data). Khoa writes: “The mean for the year is 6.2. Fish eggs fail only near pH 5. So the young fish are safe.” What is wrong?'),
            q('Khoa chưa xem pH đúng lúc cá đẻ', 'Khoa did not check the pH at spawning time'), q('Trứng chỉ ở trong nước vào đúng mùa ấy.', 'The eggs are in the water only in that season.'), [
              [q('Khoa tính trung bình cả năm bị nhầm', 'Khoa worked out the yearly mean wrongly'), q('Con nhìn đường xanh: phần lớn các tháng nằm quanh số nào?', 'Look at the blue line: which number are most months close to?')],
              [q('Khoa lấy sai mức pH làm hỏng trứng', 'Khoa used the wrong pH limit for eggs'), q('Mức khoảng 5 là đúng. Con dò xem có lúc nào hồ xuống tới đó không.', 'The limit of about 5 is right. Does the lake ever get down to it?')]
            ], q('Mưa lớn có thể làm hồ chua hẳn trong một thời gian ngắn. Số trung bình che mất lúc ấy. Gặp vài ngày xấu đúng mùa đẻ, cá có thể mất cả lứa trứng.', 'Heavy rain can make a lake very acidic for a short time, and the mean hides it. A few bad days in the spawning season may cost the fish all their eggs.'),
            { svg: yearPic, alt: q('Đường pH của hồ qua 12 tháng, phần lớn trên 6. Mùa cá đẻ được tô vàng, ở đó đường tụt xuống dưới 5.', 'The pH of the lake over 12 months, mostly above 6. The spawning season is shaded yellow; there the line drops below 5.') }),
          mc('c8ar-p5', 'what-if', 0, q('Một thành phố đổi hết xe xăng sang xe điện. Điện lấy từ một nhà máy đốt than chưa rửa khói, nay phải chạy nhiều hơn. Khí gây mưa acid sẽ thế nào?', 'A city changes all its petrol cars to electric ones. The electricity comes from a coal plant that does not wash its smoke and now has to run more. What happens to the gases behind acid rain?'),
            q('NOₓ trên phố giảm, SO₂ ở nhà máy tăng', 'Less NOₓ in the streets, more SO₂ at the plant'), q('Ống xả bớt đi, nhưng than bị đốt nhiều hơn.', 'Fewer exhaust pipes, but more coal is burned.'), [
              [q('NOₓ trên phố giảm, SO₂ cũng hết hẳn', 'Less NOₓ in the streets, and no SO₂ left'), q('Điện sạc xe từ đâu tới? Ở nơi đó người ta đốt gì?', 'Where does the electricity come from? What is burned there?')],
              [q('NOₓ trên phố tăng, SO₂ ở nhà máy giảm', 'More NOₓ in the streets, less SO₂ at the plant'), q('Xe điện có động cơ đốt xăng nóng rực bên trong không?', 'Does an electric car have a hot engine burning petrol?')]
            ], q('Đổi xe mới xong một nửa việc. Nhà máy rửa khói, hoặc điện lấy từ gió và mặt trời, thì cả hai khí mới cùng giảm.', 'Changing the cars is half the job. When the plant washes its smoke, or the power comes from wind and sun, both gases go down.')),
          mc('c8ar-p6', 'explain', 2, q('Hai pho tượng cẩm thạch cùng tuổi. Tượng dưới mái có vỏ đen chứa CaSO₄. Tượng ngoài mưa trắng nhưng mờ hết nét. CaSO₄ tan được một ít trong nước. Vì sao tượng ngoài mưa không có vỏ đen?', 'Two marble statues are the same age. The one under a roof has a black crust containing CaSO₄. The one in the rain is white but worn smooth. CaSO₄ dissolves a little in water. Why has it no black crust?'),
            q('CaSO₄ vừa sinh ra đã bị mưa cuốn trôi', 'The rain washes the new CaSO₄ away'), q('Mỗi trận mưa lấy đi một lớp đá mỏng.', 'Each rain takes away a thin layer of stone.'), [
              [q('Mưa rửa sạch nên đá không phản ứng', 'The rain keeps it clean, so nothing reacts'), q('Nếu đá không phản ứng thì nét khắc trên tượng biến đi đâu?', 'If nothing reacts, where did the carved details go?')],
              [q('Tượng ấy không có CaCO₃ như tượng kia', 'That statue has no CaCO₃, unlike the other'), q('Con đọc lại xem hai pho tượng làm bằng đá gì.', 'Read again what both statues are made of.')]
            ], q('Cả hai đều phản ứng với acid. Chỗ khuất mưa, CaSO₄ đọng lại, bám bụi thành vỏ đen. Chỗ hở, CaSO₄ trôi đi, đá mới lộ ra lại bị ăn mòn tiếp. Trắng chưa chắc là còn tốt.', 'Both react with acid. Where rain does not reach, CaSO₄ stays and traps dirt as a black crust. In the open it washes away, and the fresh stone below is attacked next. White does not mean undamaged.'),
            { svg: crustPic, alt: q('Tượng dưới mái còn rõ nét nhưng có mảng đen. Tượng ngoài mưa trắng và mờ hết nét.', 'The statue under a roof has clear details but black patches. The one in the rain is white with no details.') })
        ]
      },
      apply: {
        intro: q('Giờ con dùng những gì vừa hiểu để đọc số đo thật kĩ và góp ý cho người lớn.', 'Now use what you know to read results carefully and advise adults.'),
        questions: [
          { id: 'c8ar-a1', type: 'numeric', kind: 'real-world',
            prompt: q('Trạm đo gần nhà con ghi pH của tám trận mưa (giả sử): 6,2; 5,1; 5,8; 4,7; 5,6; 6,0; 5,9; 6,4. Con viết bản tin cho xóm. Bao nhiêu phần trăm số trận là mưa acid?', 'A station near you records the pH of eight rains (made-up data): 6.2; 5.1; 5.8; 4.7; 5.6; 6.0; 5.9; 6.4. You are writing the local news. What percentage of these rains were acid rain?'),
            answer: 25, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 100, feedback: q('Con đã lấy mốc 7. Mưa sạch có pH bằng 7 không?', 'You used 7 as the limit. Does clean rain have pH 7?') },
              { value: 37.5, feedback: q('Con xem lại trận 5,6. Nó có thấp hơn mốc không?', 'Look at the 5.6 rain again. Is it below the limit?') },
              { value: 2, feedback: q('Đây là số trận. Đề hỏi phần trăm.', 'That is the number of rains. The question asks for a percentage.') }
            ],
            wrongFeedback: q('Con khoanh những trận có pH thấp hơn mốc của mưa acid, rồi chia cho 8.', 'Circle the rains with a pH below the acid rain limit, then divide by 8.'),
            explain: q('Chỉ 5,1 và 4,7 thấp hơn 5,6, tức là 2 : 8 = 25%. Cả tám trận đều dưới 7, nhưng mưa sạch vốn đã hơi chua. Viết “trận nào cũng là mưa acid” là làm cả xóm lo oan.', 'Only 5.1 and 4.7 are below 5.6, so 2 : 8 = 25%. All eight are below 7, but clean rain is slightly acidic anyway. Writing “it was acid rain every time” would worry people for nothing.') },
          mc('c8ar-a2', 'real-world', 1, q('Một nhà máy đốt than nói: “Khói của chúng tôi trắng tinh, nên không góp vào mưa acid.” Khí SO₂ không có màu. Muốn biết họ nói đúng không, con xin xem thứ gì?', 'A coal-burning factory says: “Our smoke is pure white, so we do not add to acid rain.” SO₂ gas has no colour. To check, what do you ask to see?'),
            q('Số đo SO₂ và NOₓ ở miệng ống khói', 'SO₂ and NOₓ readings at the chimney top'), q('Đó chính là hai loại khí sinh ra acid.', 'Those are the very gases that make the acid.'), [
              [q('Ảnh chụp màu khói vào mỗi buổi sáng', 'Photos of the smoke every morning'), q('Ảnh có cho con thấy một khí không màu không?', 'Can a photo show you a gas with no colour?')],
              [q('pH của một trận mưa ngay cổng nhà máy', 'The pH of one rain at the factory gate'), q('Gió đưa khói đi đâu trước khi thành mưa? Mưa ở cổng còn chịu ảnh hưởng của ai nữa?', 'Where does the wind take the smoke before it rains? Who else affects the rain at the gate?')]
            ], q('Muốn biết nguồn thải bao nhiêu thì đo ngay tại nguồn. Màu khói không cho thấy SO₂. Còn một trận mưa ở cổng lẫn khí từ nhiều nơi, trong khi khói nhà máy đã bay đi xa.', 'To learn how much a source gives off, measure at the source. The colour of smoke does not show SO₂. One rain at the gate mixes gases from many places, while the factory’s own smoke has blown far away.')),
          { id: 'c8ar-a3', type: 'open', kind: 'real-world',
            prompt: q('Xã con có hồ nuôi cá trên nền đá granite. Người ta sắp xây nhà máy điện than cách đó 60 km và bảo: “Xa thế, ống khói lại rất cao, khỏi lo.” Con viết ba ý góp với xã.', 'Your commune has a fish lake on granite. A coal power plant will be built 60 km away. The builders say: “It is so far, and the chimney is very tall. Don’t worry.” Write three points for your commune.'),
            points: [
              q('Xa và ống khói cao chưa phải là an toàn: khí không mất đi, gió đưa nó xa hơn.', 'Far away and a tall chimney do not mean safe: the gas is not gone, the wind just carries it farther.'),
              q('Đá granite khó khử acid nên hồ dễ chua. Phải đo pH từ bây giờ, rồi đo đều.', 'Granite hardly removes acid, so the lake is at risk. Measure its pH from now on.'),
              q('Chặn tại nguồn: rửa khói bằng đá vôi, dùng than ít lưu huỳnh, công khai số đo khí.', 'Act at the source: wash the smoke, use low-sulfur coal, publish the gas readings.')
            ],
            model: q('Thưa các bác, ống khói cao không làm mất SO₂, chỉ để gió đưa đi xa, nên 60 km vẫn có thể tới xã mình. Đá granite khó khử acid nên hồ dễ chua. Cháu đề nghị nhà máy rửa khói bằng đá vôi, dùng than ít lưu huỳnh và công khai số đo. Xã mình đo pH hồ từ bây giờ.',
              'Dear neighbours, a tall chimney does not remove SO₂. It only lets the wind take it farther, so it can still reach us 60 km away. Granite hardly removes acid, so our lake is at risk. I suggest that the plant washes its smoke with limestone, uses low-sulfur coal and publishes its readings. Let us measure the pH of our lake from now on.'),
            explain: q('Bài làm tốt nói được vì sao xa vẫn có thể bị, vì sao hồ này dễ chua, và xin một việc làm ngay tại nguồn.', 'A good answer says why far away is not safe, why this lake is at risk, and asks for something to be done at the source.') }
        ],
        mission: q('Khi trời mưa không có sấm sét, con cùng người lớn đặt một cốc nhựa thật sạch ở chỗ trống, xa mái nhà và tán cây. Tạnh mưa, nhúng giấy pH mua ở cửa hàng, so bảng màu, ghi ngày giờ. Một lần đo chưa chứng minh được gì: giấy pH chỉ cho số gần đúng, bụi dễ lẫn vào cốc, mỗi trận mưa lại một khác. Con đo thêm vài trận rồi so. Đừng uống nước mưa ấy, xong thì rửa tay.',
          'When it rains without thunder, place a very clean plastic cup in the open with an adult, away from roofs and trees. After the rain, dip in shop-bought pH paper, compare the colours and note the date and time. One reading proves nothing: pH paper is only approximate, dust gets into the cup, and every rain is different. Test a few more rains and compare. Do not drink the water, and wash your hands afterwards.')
      },
      review: {
        cards: [
          { id: 'c8ar-r1', front: q('Vì sao mưa sạch cũng hơi chua?', 'Why is even clean rain slightly acidic?'), back: q('Khí CO₂ tan vào giọt nước, tạo acid yếu. pH khoảng 5,6.', 'CO₂ dissolves in the drops and makes a weak acid. The pH is about 5.6.') },
          { id: 'c8ar-r2', front: q('Hai nhóm khí nào gây mưa acid, và chúng thành acid gì?', 'Which two gases cause acid rain, and which acids do they become?'), back: q('SO₂ thành sulfuric acid H₂SO₄. NOₓ thành nitric acid HNO₃.', 'SO₂ becomes sulfuric acid, H₂SO₄. NOₓ becomes nitric acid, HNO₃.') },
          { id: 'c8ar-r3', front: q('Nước pH 4 có nhiều acid gấp mấy lần nước pH 5?', 'How many times more acid does water at pH 4 have than water at pH 5?'), back: q('10 lần. Cứ giảm 1 đơn vị pH là gấp 10 lần.', '10 times. Each pH unit lower means 10 times more.') },
          { id: 'c8ar-r4', front: q('Cùng một cơn mưa acid, vì sao hồ này chua mà hồ kia không?', 'With the same acid rain, why does one lake turn acidic and another not?'), back: q('Lòng hồ đá vôi khử bớt acid. Đá granite gần như không khử được.', 'A limestone bed removes some of the acid. Granite removes almost none.') },
          { id: 'c8ar-r5', front: q('Nhà máy rửa SO₂ khỏi khói bằng gì?', 'What do power plants use to wash SO₂ out of smoke?'), back: q('Nước lẫn bột đá vôi CaCO₃. SO₂ bị giữ lại, tạo thành CaSO₄.', 'Water with limestone powder, CaCO₃. The SO₂ is held back and becomes CaSO₄.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
