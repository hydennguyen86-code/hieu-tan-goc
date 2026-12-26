/* KHTN 8: taking toxic metals out of wastewater. New lesson, 2026-12-26. Textbook used only for scope, terms and the solubility table; words, pictures and numbers are our own.
 * Sources, opened 2026-12-26 unless it says "search extract":
 * - Lead harms children's brain development, no known safe level, children absorb 4-5 times as much from the same swallowed dose, battery recycling: WHO, "Lead poisoning" (10 June 2026),
 *   https://www.who.int/news-room/fact-sheets/detail/lead-poisoning-and-health
 * - Boiling does not remove lead: US EPA, "Frequent Questions about Lead in Drinking Water", https://www.epa.gov/lead/frequent-questions-about-lead-drinking-water
 * - 207 of 317 tested children with lead poisoning in a battery-recycling village in Hung Yen, May 2015: Bao Thanh tra (4 June 2015),
 *   https://thanhtra.com.vn/y-te-8CCF74D5E/tich-cuc-xu-ly-hau-qua-o-lang-nghe-tai-che-chi-dong-mai-AD9138C6.html ; same village, 2011: Daniell et al. (2015), https://pmc.ncbi.nlm.nih.gov/articles/PMC4637436/
 * - 16.1% of craft villages have central wastewater treatment that meets the rules (national environment report 2016-2020): Bao Nhan Dan (30 July 2023),
 *   https://nhandan.vn/ocop/giam-o-nhiem-nuoc-thai-tai-lang-nghe-post764837.html
 * - Metals leave water as hydroxides after adding lime or NaOH; lime is the most common; the sludge must be handled: Weijma et al., "Established technologies for metal recovery from industrial
 *   wastewater streams", https://edepot.wur.nl/583439
 * - The best pH differs from metal to metal and some solids dissolve again when the pH moves: US EPA 832-F-00-018, "Chemical Precipitation" (2000), search extract only
 * - Sludge with hazardous substances above the limit is managed as hazardous waste: Vietnam Law on Environmental Protection 72/2020/QH14, section on wastewater,
 *   https://caselaw.vn/van-ban-phap-luat/372155-luat-bao-ve-moi-truong-72-2020-qh14-ngay-17-11-2020-cua-quoc-hoi ; electroplating sludge: 40 CFR 261.31, F006, https://www.law.cornell.edu/cfr/text/40/261.31
 * - Old batteries: US EPA, "Used Household Batteries", https://www.epa.gov/recycle/used-household-batteries ; burning gives toxic fumes, collection points in Hanoi: Bao Nhan Dan,
 *   https://nhandan.vn/bao-ve-moi-truong-tu-nhung-vien-pin-cu-post755765.html
 * The amounts in the games and the questions are made up and say so. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#475569', GREEN = '#15803d', RED = '#b91c1c', BLUE = '#1d4ed8';
  var WATER = '#bfdbfe', METAL = '#b45309', SLUDGE = '#d6b48c', WHITE = '#ffffff';
  /** no-break space inside big numbers, between a number and its unit, and after pH */
  function tie(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/pH (?=\d)/g, 'pH\u00a0').replace(/(\d) (?=(?:g|mg|mg\/L|L|m³)(?![\wÀ-ỹ]))/g, '$1\u00a0'); }
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function rect(x, y, w, h, fill, stroke, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>';
  }
  function line(d, color, w, fill, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dots(list, cls) { return list.map(function (p) { return '<circle class="' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="' + METAL + '" stroke="' + INK + '" stroke-width="1.5"/>'; }).join(''); }
  /** glass beaker 104 wide, top..top + 110 */
  function glass(cx, top) { return line('M' + (cx - 52) + ',' + top + ' v110 h104 v-110'); }
  /** funnel with filter paper over a cup; blue = colour of the water in the funnel */
  function funnel(water) {
    return '<path d="M56,24 L112,104 V126 h16 V104 L184,24 Z" fill="' + WHITE + '"/><path d="M77,54 L112,104 h16 L163,54 Z" fill="' + water + '"/>' + line('M56,24 L112,104 V126 h16 V104 L184,24');
  }
  function cup(fill) { return rect(70, 182, 100, 44, fill) + line('M68,144 V228 H172 V144'); }

  /* ---------- from dissolved to solid ---------- */
  var hookPic = card(funnel('#7dd3fc') + cup('#e2e8f0') + same(120, 213, '?', RED, null, 30) + lab(212, 62, 'Nước xanh', 'Blue water', INK, 'start') + lab(212, 198, 'Trong cốc?', 'In the cup?', INK, 'start'), 244);
  var ionPic = card(funnel(WATER) + cup(WATER) + dots([[104, 72], [120, 84], [136, 70]], 'ion') + dots([[92, 206], [120, 212], [148, 204]], 'ion') +
    lab(212, 62, 'Giấy lọc', 'Filter paper', INK, 'start') + lab(212, 198, 'Ion lọt qua', 'Ions pass', INK, 'start'), 244);
  function sub(x, y, fill, stroke, formula, vi, en) { return rect(x, y, 160, 88, fill, stroke) + same(x + 80, y + 28, formula) + lab(x + 80, y + 55, vi, en, MUTED); }
  var reactPic = card(sub(12, 14, WATER, BLUE, 'CuSO₄', 'đã tan', 'dissolved') + same(200, 66, '+', INK, null, 30) + sub(228, 14, WATER, BLUE, '2NaOH', 'đã tan', 'dissolved') + arrow(200, 112, 200, 142, GREEN) +
    sub(12, 150, SLUDGE, METAL, 'Cu(OH)₂', 'không tan', 'insoluble') + same(200, 202, '+', INK, null, 30) + sub(228, 150, WATER, BLUE, 'Na₂SO₄', 'vẫn tan', 'dissolved'), 252);
  var settlePic = card(rect(64, 44, 100, 94, '#dbeafe') + dots([[82, 62], [110, 74], [142, 60], [90, 100], [126, 108], [148, 92]], 'float') + glass(114, 30) + arrow(182, 90, 218, 90, GREEN) +
    rect(236, 44, 100, 60, WATER) + rect(236, 104, 100, 34, SLUDGE) + dots([[250, 128], [266, 116], [282, 128], [298, 116], [314, 128], [324, 114]], 'settled') + glass(286, 30) +
    lab(114, 172, 'Vẩn đục', 'Cloudy') + lab(286, 172, 'Lắng thành bùn', 'Settled sludge'), 206);

  /* ---------- pH ---------- */
  var phPic = card(rect(178, 86, 64, 94, '#dcfce7', GREEN) + line('M52,84 Q170,164 210,164 Q250,164 350,88', RED, 5, null, 'left') + line('M36,180 H370', INK, 3) + lab(200, 32, 'Kim loại còn tan', 'Metal still dissolved', RED) +
    lab(80, 212, 'pH thấp', 'low pH') + lab(210, 212, 'vừa', 'right', GREEN) + lab(330, 212, 'pH cao', 'high pH'), 246);
  var neutralPic = card(rect(12, 24, 130, 70, WATER, BLUE) + same(77, 67, 'pH 11') + arrow(156, 72, 244, 72, GREEN) + same(200, 52, 'H₂SO₄', GREEN) + rect(258, 24, 130, 70, '#dcfce7', GREEN) + same(323, 67, 'pH 7') +
    lab(77, 128, 'Đã lọc', 'Filtered') + lab(323, 128, 'Trung hoà', 'Neutral'), 162);

  /* ---------- where the poison goes ---------- */
  var sludgePic = card(rect(64, 44, 100, 94, WATER) + dots([[82, 62], [110, 74], [142, 60], [90, 100], [126, 108], [148, 92]], 'before') + glass(114, 30) + arrow(182, 90, 218, 90, GREEN) +
    rect(236, 44, 100, 60, WATER) + rect(236, 104, 100, 34, SLUDGE) + dots([[250, 128], [266, 116], [282, 128], [298, 116], [314, 128], [324, 114]], 'after') + glass(286, 30) +
    lab(104, 172, '6 trong nước', '6 in the water') + lab(296, 172, '6 trong bùn', '6 in the sludge'), 206);
  function bar(y, w, fill, cls) { return rect(20, y, w, 38, fill, INK, cls); }
  var villagePic = card(lab(20, 36, '16,1% làng nghề', '16.1% of craft villages', GREEN, 'start') + bar(72, 360, '#e2e8f0', 'all') + bar(72, 57.96, '#22c55e', 'part') + lab(20, 144, 'có xử lí nước thải đạt', 'treat wastewater properly', INK, 'start'), 178);
  var leadPic = card(lab(20, 36, '207 trong 317 trẻ', '207 of 317 children', RED, 'start') + bar(72, 360, '#e2e8f0', 'all') + bar(72, 360 * 207 / 317, '#f87171', 'part') + lab(20, 144, 'bị nhiễm độc chì', 'had lead poisoning', INK, 'start'), 178);
  var childPic = card(lab(20, 34, 'Người lớn', 'Adult', INK, 'start') + rect(20, 66, 60, 30, '#cbd5e1', INK, 'adult') + lab(20, 130, 'Trẻ nhỏ', 'Child', INK, 'start') + rect(20, 162, 240, 30, '#f87171', INK, 'child') +
    '<rect class="more" x="260" y="162" width="60" height="30" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 5"/>' + lab(20, 224, 'gấp 4 đến 5 lần', '4 to 5 times as much', RED, 'start'), 258);

  /* ---------- summary, questions ---------- */
  function box(y, h, fill, stroke, vi, en) { return rect(30, y, 340, h, fill, stroke) + lab(200, y + 28, vi, en); }
  var summaryPic = card(box(12, 62, WATER, BLUE, 'Nước có kim loại đã tan', 'Water with dissolved metal') + arrow(110, 78, 110, 124, GREEN) + lab(128, 98, 'thêm base, đúng pH', 'add base, right pH', GREEN, 'start') +
    box(130, 62, SLUDGE, METAL, 'Chất rắn không tan', 'Insoluble solid') + arrow(102, 198, 102, 250, BLUE) + arrow(298, 198, 298, 250, METAL) + lab(200, 218, 'lắng, lọc', 'settle, filter') +
    rect(12, 256, 180, 62, WATER, BLUE) + lab(102, 284, 'Nước trong', 'Clear water') + rect(208, 256, 180, 62, SLUDGE, METAL) + lab(298, 284, 'Bùn', 'Sludge') + arrow(102, 324, 102, 352, BLUE) + arrow(298, 324, 298, 352, METAL) +
    rect(12, 358, 180, 62, '#dcfce7', GREEN) + lab(102, 386, 'Trung hoà', 'Neutralise') + rect(208, 358, 180, 62, '#fee2e2', RED) + lab(298, 386, 'Rác nguy hại', 'Toxic waste'), 432);
  var SILVER = [['AgCl', 'không tan', 'insoluble'], ['Ag₂SO₄', 'ít tan', 'slightly soluble'], ['AgNO₃', 'tan', 'soluble']];
  var tablePic = card(SILVER.map(function (r, i) { var y = 12 + i * 62; return rect(12, y, 140, 62, '#e2e8f0', MUTED) + same(82, y + 38, r[0]) + rect(152, y, 236, 62, WHITE, MUTED) + lab(270, y + 26, r[1], r[2]); }).join(''), 210);
  /** 30 px for one gram */
  var massPic = card(lab(20, 34, 'Đồng trong nước: 6,4 g', 'Copper in water: 6.4 g', INK, 'start') + rect(20, 68, 6.4 * 30, 36, METAL, INK, 'copper') + lab(20, 140, 'Chất rắn khô: 9,8 g', 'Dry solid: 9.8 g', INK, 'start') +
    rect(20, 174, 9.8 * 30, 36, SLUDGE, INK, 'solid') + line('M212,174 v36', INK, 3) + same(263, 201, '?', RED, null, 26), 224);
  /** pH 6 at x = 40, 55 px a unit; 80 px for one step away from the best pH */
  function cx(v) { return 40 + (v - 6) * 55; }
  function vee(best, dash) { return '<path class="vee" data-best="' + best + '" d="M' + cx(best - 2) + ',76 L' + cx(best) + ',236 L' + cx(best + 2) + ',76" fill="none" stroke="' + (dash ? BLUE : RED) + '" stroke-width="5" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="10 7"' : '') + '/>'; }
  var twoPic = card(rect(40, 180, 330, 56, '#bbf7d0', null, 'ok') + vee(8) + vee(10, true) + line('M36,240 H374', INK, 3) + same(40, 54, 'A', RED) + same(370, 54, 'B', BLUE) + lab(75, 202, 'đạt', 'pass', GREEN) +
    [6, 7, 8, 9, 10, 11, 12].map(function (v) { return same(cx(v), 270, String(v)); }).join('') + same(205, 300, 'pH'), 314);
  var sandPic = card(rect(12, 20, 112, 60, WATER, BLUE) + same(68, 57, '50') + arrow(128, 50, 146, 50, MUTED) + rect(150, 20, 100, 60, '#fde68a', METAL) + lab(200, 46, 'Bể cát', 'Sand') + arrow(254, 50, 272, 50, MUTED) + rect(276, 20, 112, 60, WATER, BLUE) + same(332, 57, '49') + lab(200, 110, 'mg nickel trong 1 L nước', 'mg of nickel in 1 L of water'), 144);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }
  var ionAlt = q('Phễu lót giấy lọc. Các chấm kim loại theo nước lọt xuống cốc.', 'A funnel with filter paper. The metal dots go down into the cup with the water.');
  var reactAlt = q('CuSO₄ và 2NaOH đều đã tan. Phản ứng cho Cu(OH)₂ không tan và Na₂SO₄ vẫn tan.', 'CuSO₄ and 2NaOH are both dissolved. They give insoluble Cu(OH)₂ and dissolved Na₂SO₄.');
  var settleAlt = q('Cốc bên trái có hạt lơ lửng. Cốc bên phải, hạt đã lắng thành lớp bùn, nước ở trên trong.', 'On the left, grains float in the cup. On the right they have settled as sludge under clear water.');
  var phAlt = q('Đường cong cho lượng kim loại còn tan. Nó cao khi pH thấp, xuống thấp nhất ở khoảng giữa, rồi lại tăng khi pH cao.', 'A curve of the metal still dissolved. It is high at low pH, lowest in the middle, and rises again at high pH.');
  var sludgeAlt = q('Lúc đầu 6 chấm kim loại nằm trong nước. Về sau vẫn đủ 6 chấm, nhưng nằm trong lớp bùn.', 'At first 6 metal dots are in the water. Later there are still 6, but in the sludge.');
  var childAlt = q('Với cùng một lượng chì nuốt vào, trẻ nhỏ hấp thu gấp 4 đến 5 lần người lớn.', 'From the same amount of swallowed lead, a small child absorbs 4 to 5 times as much as an adult.');

  KL.registerLesson({
    id: 'c8-wastewater', version: 1, minutes: 25,
    summary: q('Kim loại đã tan thì giấy lọc không giữ được. Con học cách biến nó thành chất rắn để lọc, rồi tìm xem chất độc đi đâu.',
      'Filter paper cannot hold a dissolved metal. Learn how to turn it into a solid and filter it, then find out where the poison goes.'),
    terms: [q('nước thải', 'wastewater'), q('kim loại độc', 'toxic metal'), q('chất không tan', 'insoluble substance'), q('bùn thải', 'sludge'), q('trung hoà', 'neutralise')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nghiệm Lab', verified: '2026-12-26', title: q('CuSO₄ gặp NaOH, thí nghiệm ảo', 'CuSO₄ meets NaOH, a virtual experiment'), url: 'https://www.youtube.com/watch?v=UtpocIRMFT4' },
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-26', title: q('Vì sao đừng vứt pin vào thùng rác?', 'Why not to throw batteries in the bin'), url: 'https://www.youtube.com/watch?v=xkHUIZOqPz8' },
      { kind: 'video', lang: 'en', source: 'Dr. Robin Simiyu Explains', verified: '2026-12-26', title: q('Tách kim loại nặng khỏi nước bằng phản ứng hoá học', 'How chemical precipitation cleans heavy metals from water'), url: 'https://www.youtube.com/watch?v=4V_vfOmfBvg' }
    ],
    steps: {
      hook: {
        scenario: q('Xưởng mạ thải ra nước rửa màu xanh, vì trong đó có muối đồng đã tan. Minh nghĩ cách làm sạch là đổ nước ấy qua phễu lót giấy lọc thật dày.',
          'A plating shop lets out blue rinse water. It is blue because of a dissolved copper salt. Minh wants to clean it by pouring it through a funnel with thick filter paper.'),
        figure: { svg: hookPic, alt: q('Nước xanh trong phễu lót giấy lọc, bên dưới là cốc hứng có dấu hỏi.', 'Blue water in a funnel with filter paper; below it a cup with a question mark.') },
        prompt: q('Con đoán xem, nước chảy xuống cốc trông thế nào?', 'What do you think the water in the cup looks like?'),
        options: [{ text: q('Hết xanh, vì giấy giữ đồng lại', 'No longer blue; the paper holds the copper') }, { text: q('Vẫn xanh như lúc đầu', 'Just as blue as before') }, { text: q('Nhạt đi khoảng một nửa', 'About half as blue') }],
        answer: 1,
        reveal: q('Nước vẫn xanh. Đồng đã tan nằm ở dạng ion, nhỏ hơn lỗ giấy rất nhiều nên lọt hết. Muốn giấy giữ được đồng thì phải biến nó thành thứ khác trước đã. Biến thành gì, và bằng cách nào?',
          'The water is still blue. Dissolved copper is in the form of ions, far smaller than the holes in the paper, so it all passes. To catch the copper, you must first turn it into something else. Into what, and how?')
      },
      explore: {
        intro: q('Có hai trò, các số đều là giả sử. **Lọc thử**: đoán xem kim loại ở lại trên giấy hay theo nước xuống cốc. **Đọc số đo**: trong trò này, nước được xả khi pH từ 6 đến 9 và kim loại không quá 1 mg/L. Con đoán xem mỗi bể cần làm gì tiếp. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games with made-up numbers. **Filter it**: guess if the metal stays on the paper or goes into the cup. **Read the meters**: in this game water may go when the pH is 6 to 9 and the metal is at most 1 mg/L. Guess what each tank needs next. Only the first guess of each one counts.'),
        widget: 'c8-wastewater/water-lab',
        tasks: [
          { id: 'filter-four', auto: true, text: q('Lọc thử: đoán đúng ngay lần đầu 4 câu.', 'Filter it: guess 4 right the first time.') },
          { id: 'filter-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') },
          { id: 'tank-four', auto: true, text: q('Đọc số đo: đoán đúng ngay lần đầu 4 bể.', 'Read the meters: guess 4 tanks right the first time.') },
          { id: 'tank-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Biến chất tan thành chất rắn', 'Turn the dissolved metal into a solid'), items: [
            { svg: ionPic, alt: ionAlt, text: q('Kim loại đã tan ở dạng ion, nhỏ hơn lỗ giấy rất nhiều. Lọc thẳng thì nó theo nước đi hết.', 'Dissolved metal is in the form of ions, far smaller than the holes. If you just filter, it all goes with the water.') },
            { svg: reactPic, alt: reactAlt, text: q('Cho thêm base: CuSO₄ + 2NaOH → Cu(OH)₂ + Na₂SO₄. Cu(OH)₂ không tan nên tách ra. Nhiều muối carbonate cũng không tan.', 'Add a base: CuSO₄ + 2NaOH → Cu(OH)₂ + Na₂SO₄. Cu(OH)₂ is insoluble, so it separates. Many carbonates are insoluble too.') },
            { svg: settlePic, alt: settleAlt, text: q('Các hạt rắn dính vào nhau, lắng xuống thành bùn. Phần nước ở trên được lọc thêm cho hết hạt nhỏ.', 'The solid grains stick together and settle as sludge. The water above is filtered to catch the last small grains.') }
          ] },
          { type: 'check', question: mc('c8ww-c1', 'explain', 2, q('Nước có ZnCl₂ đã tan. Cô cho NaOH vừa đủ để phản ứng hết, rồi lọc bỏ chất rắn. Trong nước đã lọc còn chất gì tan?', 'Water has dissolved ZnCl₂. The teacher adds just enough NaOH to react with all of it, then filters off the solid. What is still dissolved in the filtered water?'),
            q('Còn NaCl', 'NaCl'), q('Ion Na và Cl không tạo chất rắn nào ở đây.', 'The Na and Cl ions form no solid here.'), [
              [q('Còn Zn(OH)₂', 'Zn(OH)₂'), q('Con tra bảng tính tan xem chất này nằm trong nước hay trên giấy lọc.', 'Check the solubility table: is this in the water or on the paper?')],
              [q('Không còn gì', 'Nothing at all'), q('Con viết phương trình xem có mấy sản phẩm. Có phải tất cả đều nằm trên giấy không?', 'Write the equation. How many products are there? Are they all on the paper?')]
            ], q('ZnCl₂ + 2NaOH → Zn(OH)₂ + 2NaCl. Kẽm nằm trên giấy, còn muối ăn ở lại trong nước. Cách này đổi kim loại độc lấy một muối ít hại hơn, chứ không làm ra nước tinh khiết.', 'ZnCl₂ + 2NaOH → Zn(OH)₂ + 2NaCl. The zinc is on the paper and table salt stays in the water. This swaps a toxic metal for a less harmful salt; it does not make pure water.')) },
          { type: 'chain', title: q('Vì sao phải canh pH?', 'Why watch the pH?'), items: [
            { svg: phPic, alt: phAlt, text: q('Nước còn chua thì hydroxide khó tách ra. Với một số kim loại, nhiều base quá cũng làm chất rắn tan lại.', 'In acidic water the hydroxide hardly forms. For some metals, too much base makes the solid dissolve again.') },
            { svg: neutralPic, alt: q('Nước đã lọc có pH 11. Thêm acid thì về pH 7.', 'The filtered water has pH 11. Adding acid brings it to pH 7.'), text: q('Lọc hết chất rắn rồi mới trung hoà phần base dư: 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O. Nước quá kiềm cũng hại cá.', 'Filter first, then neutralise the extra base: 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O. Water that is too basic harms fish too.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Pha loãng cho hết độc? Không. Mỗi lít có ít kim loại hơn, nhưng số lít lại nhiều lên. Lượng kim loại ra sông vẫn thế.', 'Does diluting remove the poison? No. Each litre holds less metal, but there are more litres. The same amount of metal reaches the river.') },
          { type: 'check', question: mc('c8ww-c2', 'explain', 0, q('Phòng thí nghiệm có nước thải chứa AgNO₃. Muốn tách bạc ra nhiều nhất, con cho thêm dung dịch nào? Xem bảng.', 'A lab has wastewater with AgNO₃. Which solution takes out the most silver? Use the table.'),
            q('Dung dịch NaCl', 'NaCl solution'), q('Bạc gặp gốc Cl thành AgCl không tan.', 'Silver meets Cl and becomes insoluble AgCl.'), [
              [q('Dung dịch Na₂SO₄', 'Na₂SO₄ solution'), q('Muối bạc tạo ra thuộc loại nào trong bảng? Loại ấy còn tan chút nào không?', 'Which kind of silver salt forms? Does the table say that some of it dissolves?')],
              [q('Dung dịch KNO₃', 'KNO₃ solution'), q('Bạc gặp gốc NO₃ thì thành muối nào? Con dò muối ấy trong bảng.', 'Which salt do silver and NO₃ make? Find it in the table.')]
            ], q('AgNO₃ + NaCl → AgCl + NaNO₃. “Ít tan” nghĩa là vẫn còn một phần nằm trong nước. Muốn tách được nhiều thì chọn chất tạo ra muối không tan.', 'AgNO₃ + NaCl → AgCl + NaNO₃. “Slightly soluble” means that some of it stays in the water. To take out the most, pick what gives an insoluble salt.'),
            { svg: tablePic, alt: q('Bảng: AgCl không tan, Ag₂SO₄ ít tan, AgNO₃ tan.', 'Table: AgCl is insoluble, Ag₂SO₄ is slightly soluble, AgNO₃ is soluble.') }) },
          { type: 'chain', title: q('Chất độc đi đâu?', 'Where does the poison go?'), items: [
            { svg: sludgePic, alt: sludgeAlt, text: q('Kim loại không mất đi, nó chuyển từ nước sang bùn. Bùn nhiều kim loại độc phải xử lí như chất thải nguy hại.', 'The metal is not destroyed. It moves from the water into the sludge. Sludge rich in toxic metal must be handled as hazardous waste.') },
            { svg: villagePic, alt: q('Thanh dài chỉ tất cả làng nghề. Phần xanh, 16,1%, là số làng có hệ thống xử lí nước thải tập trung đạt yêu cầu.', 'The bar is all craft villages. The green part, 16.1%, has a central wastewater system that meets the rules.'), text: q('Theo báo cáo môi trường 2016–2020, chỉ 16,1% làng nghề nước ta có hệ thống xử lí nước thải tập trung đạt yêu cầu.', 'A 2016–2020 environment report says only 16.1% of craft villages in Vietnam had a central wastewater system that met the rules.') },
            { svg: leadPic, alt: q('Thanh dài chỉ 317 trẻ. Phần đỏ là 207 trẻ bị nhiễm độc chì.', 'The bar is 317 children. The red part is the 207 with lead poisoning.'), text: q('Tháng 5/2015, ở một làng tái chế ắc quy tại Hưng Yên, 207 trong 317 trẻ được xét nghiệm bị nhiễm độc chì.', 'In May 2015, in a village in Hung Yen that recycled car batteries, 207 of 317 children with test results had lead poisoning.') },
            { svg: childPic, alt: childAlt, text: q('Nuốt cùng một lượng chì, trẻ nhỏ có thể hấp thu gấp 4–5 lần người lớn. Chì làm hại não đang lớn.', 'From the same swallowed amount, small children can absorb 4–5 times as much lead as adults. Lead harms a growing brain.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Đun sôi thì hết chì? Không. Đun sôi diệt được vi khuẩn, nhưng chì không bay đi theo hơi nước. Nó vẫn ở trong nồi.', 'Does boiling remove lead? No. Boiling kills germs, but lead does not leave with the steam. It stays in the pot.') },
          { type: 'callout', kind: 'warning', text: q('Đừng đốt, đập hay tháo pin và ắc quy. Trong đó có chất độc, ắc quy còn có acid. Nhờ người lớn mang đến điểm thu gom.', 'Never burn, smash or open batteries. They hold toxic substances, and car batteries hold acid. Ask an adult to take them to a collection point.') }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Nước có kim loại đã tan, thêm base đúng pH thì thành chất rắn không tan. Lắng và lọc cho hai phần: nước trong đem trung hoà, bùn xử lí như chất thải nguy hại.', 'Water with dissolved metal, plus base at the right pH, gives an insoluble solid. Settling and filtering gives two parts: clear water to neutralise, and sludge to handle as hazardous waste.') },
        keyPoints: [
          { svg: ionPic, alt: ionAlt, text: q('Kim loại đã tan lọt qua giấy lọc.', 'Dissolved metal passes through filter paper.') },
          { svg: reactPic, alt: reactAlt, text: q('Thêm chất phù hợp để tạo ra chất không tan.', 'Add the right substance to make an insoluble solid.') },
          { svg: phPic, alt: phAlt, text: q('pH phải vừa đúng thì kim loại mới tách ra nhiều.', 'The pH must be right for most of the metal to separate.') },
          { svg: sludgePic, alt: sludgeAlt, text: q('Chất độc chuyển vào bùn, không biến mất.', 'The poison moves into the sludge; it does not vanish.') },
          { svg: childPic, alt: childAlt, text: q('Trẻ nhỏ hấp thu chì nhiều hơn người lớn.', 'Small children absorb more lead than adults.') }
        ],
        links: [
          { lesson: 'c6-separation', note: q('Ở đó con lọc chất rắn khỏi nước. Ở đây phải tạo ra chất rắn rồi mới lọc được.', 'There you filtered solids out of water. Here you must make the solid before you can filter it.') },
          { lesson: 'c8-salts', note: q('Bảng tính tan ở bài đó cho con biết chất nào sẽ tách ra khỏi nước.', 'The solubility table in that lesson tells you what will come out of the water.') },
          { lesson: 'c8-acids-bases', note: q('Phản ứng trung hoà ở bài đó giúp đưa nước về pH an toàn trước khi xả.', 'Neutralisation from that lesson brings the water to a safe pH before it is let out.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ww-p1', 'connect', 1, q('Nối với định luật bảo toàn khối lượng: nước có 6,4 g đồng đã tan. Sau khi cho NaOH, lọc, rửa và sấy khô, cô cân được 9,8 g Cu(OH)₂ (giả sử). 3,4 g thêm ra từ đâu?', 'Linked to conservation of mass: water holds 6.4 g of dissolved copper. After adding NaOH, filtering, washing and drying, the teacher weighs 9.8 g of Cu(OH)₂ (made-up data). Where do the extra 3.4 g come from?'),
            q('Từ các nhóm OH của dung dịch NaOH', 'From the OH groups of the NaOH'), q('Mỗi nguyên tử Cu gắn thêm hai nhóm OH.', 'Each Cu atom has taken on two OH groups.'), [
              [q('Từ nước còn bám ở chất rắn', 'From water still in the solid'), q('Con đọc lại xem cô đã làm gì với chất rắn trước khi cân.', 'Read again what the teacher did to the solid before weighing.')],
              [q('Từ khối lượng mới sinh ra khi phản ứng', 'From new mass made in the reaction'), q('Tổng khối lượng trước và sau phản ứng có khác nhau không?', 'Is the total mass before and after a reaction any different?')]
            ], q('Trong 9,8 g Cu(OH)₂ chỉ có 6,4 g là đồng, còn 3,4 g là các nhóm OH. Vì thế khối lượng bùn khô lớn hơn khối lượng kim loại đã lấy ra.', 'Of the 9.8 g of Cu(OH)₂ only 6.4 g is copper; 3.4 g is OH groups. So dry sludge weighs more than the metal taken out.'),
            { svg: massPic, alt: q('Thanh đồng trong nước 6,4 g. Thanh chất rắn khô 9,8 g, dài hơn một đoạn có dấu hỏi.', 'A bar for copper in the water, 6.4 g. A longer bar for the dry solid, 9.8 g; the extra part has a question mark.') }),
          mc('c8ww-p2', 'find-error', 2, q('Nước thải có ZnSO₄. Hà cho dung dịch BaCl₂ vào thì thấy chất rắn trắng tách ra. Hà lọc bỏ rồi nói: “Kẽm nằm hết trên giấy lọc.” Hà sai ở đâu?', 'Wastewater has ZnSO₄. Ha adds BaCl₂ solution and a white solid appears. Ha filters it off and says: “All the zinc is on the paper.” What is wrong?'),
            q('Chất rắn là BaSO₄, còn kẽm vẫn tan', 'The solid is BaSO₄; the zinc is still dissolved'), q('ZnCl₂ tan nên theo nước đi qua giấy.', 'ZnCl₂ is soluble, so it passes through.'), [
              [q('Chất rắn là ZnCl₂, phải lọc thêm lần nữa', 'The solid is ZnCl₂, so it needs a second filtering'), q('Con tra xem ZnCl₂ có tan trong nước không.', 'Check whether ZnCl₂ dissolves in water.')],
              [q('Giấy lọc giữ được ít, phải để lắng trước', 'The paper holds little; let the solid settle first'), q('Để lắng giúp lọc nhanh hơn. Nhưng chất rắn này có chứa nguyên tố Zn không?', 'Settling makes filtering faster. But is there any Zn in this solid?')]
            ], q('ZnSO₄ + BaCl₂ → BaSO₄ + ZnCl₂. Thấy có chất rắn chưa đủ, phải viết phương trình xem kim loại cần tách nằm trong chất rắn hay còn ở trong nước.', 'ZnSO₄ + BaCl₂ → BaSO₄ + ZnCl₂. Seeing a solid is not enough. Write the equation to see whether the metal you want is in the solid or still in the water.')),
          { id: 'c8ww-p3', type: 'numeric', kind: 'compute',
            prompt: q('Lấy 2 L nước thải, cho NaOH dư rồi lọc, sấy khô, được 4,9 g Cu(OH)₂ (giả sử). Cho Cu = 64, O = 16, H = 1. Coi như đồng tách ra hết. Mỗi lít nước thải có bao nhiêu gam đồng?', 'Take 2 L of wastewater, add extra NaOH, filter and dry: 4.9 g of Cu(OH)₂ (made-up data). Use Cu = 64, O = 16, H = 1. Suppose all the copper came out. How many grams of copper are in each litre?'),
            answer: 1.6, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 3.2, feedback: q('Đây là lượng đồng trong cả 2 L nước.', 'That is the copper in all 2 L of water.') },
              { value: 2.45, feedback: q('Con đang chia khối lượng của cả Cu(OH)₂. Đề chỉ hỏi phần đồng.', 'You divided the mass of the whole Cu(OH)₂. The question asks only for the copper.') },
              { value: 4, feedback: q('Con đã tính ra khối lượng CuSO₄. Đề hỏi riêng đồng.', 'You found the mass of CuSO₄. The question asks for copper alone.') }
            ],
            wrongFeedback: q('Con đổi Cu(OH)₂ ra số mol, suy ra số mol và khối lượng Cu, rồi chia cho số lít.', 'Change Cu(OH)₂ into moles, find the moles and mass of Cu, then divide by the litres.'),
            explain: q('n = 4,9 : 98 = 0,05 mol Cu(OH)₂, nên có 0,05 mol Cu, nặng 0,05 · 64 = 3,2 g. Mỗi lít có 3,2 : 2 = 1,6 g.', 'n = 4.9 : 98 = 0.05 mol of Cu(OH)₂, so there is 0.05 mol of Cu, which is 0.05 · 64 = 3.2 g. Each litre has 3.2 : 2 = 1.6 g.') },
          mc('c8ww-p4', 'explain', 0, q('Cô cho NaOH vào nước có CuSO₄ rồi lọc. Nước lọc trong, gần như không màu. Cả lớp chưa biết NaOH đã đủ để tách hết đồng chưa. Thử cách nào?', 'The teacher adds NaOH to water with CuSO₄ and filters it. The filtered water is clear and almost colourless. The class is not sure there was enough NaOH for all the copper. Which test helps?'),
            q('Nhỏ thêm NaOH vào một ít nước lọc, xem có đục không', 'Add more NaOH to a little of it; does it turn cloudy?'), q('Còn CuSO₄ thì chất rắn lại xuất hiện.', 'Any CuSO₄ left would give solid again.'), [
              [q('Lọc nước ấy qua giấy mới, xem giấy có dính cặn không', 'Filter that water through new paper and look for bits on it'), q('Đồng chưa phản ứng ở dạng nào? Giấy mới có giữ được dạng ấy không?', 'In what form is copper that has not reacted? Can new paper hold it?')],
              [q('Đun cạn một ít nước lọc, xem có còn chất rắn không', 'Boil a little of it dry and look for a solid'), q('Ngoài muối đồng, phản ứng còn để lại chất tan nào trong nước? Đun cạn thì chất ấy ra sao?', 'Besides copper salt, what else does the reaction leave in the water? What happens to it when the water is gone?')]
            ], q('Đun cạn thì lúc nào cũng còn Na₂SO₄ nên không phân biệt được. Nhỏ thêm NaOH mà đục là còn đồng. Không đục vẫn chưa chắc sạch, vì lượng rất ít mắt không thấy, nên nhà máy phải đo bằng máy.', 'Boiling dry always leaves Na₂SO₄, so it tells you nothing. If more NaOH turns the water cloudy, copper is left. If not, a tiny amount could still hide from your eyes, so factories use instruments.')),
          mc('c8ww-p5', 'what-if', 1, q('Bùn chứa Cu(OH)₂ chất đống sau xưởng, chờ xe đến chở. Nếu có người đổ nhầm acid H₂SO₄ thừa lên đống bùn thì đồng sẽ ra sao?', 'Sludge with Cu(OH)₂ is piled behind a workshop, waiting for the truck. What happens to the copper if someone pours leftover H₂SO₄ on the pile by mistake?'),
            q('Đồng tan trở lại, chảy đi theo nước', 'It dissolves and runs off with the liquid'), q('Acid biến Cu(OH)₂ thành CuSO₄ tan được.', 'The acid turns Cu(OH)₂ into soluble CuSO₄.'), [
              [q('Đồng nằm yên, vì đã thành chất rắn', 'It stays put, since it is now a solid'), q('Chất rắn này là một base. Base không tan gặp acid thì có phản ứng không?', 'This solid is a base. Does an insoluble base react with acid?')],
              [q('Đồng bị acid phá huỷ, bùn hết độc', 'The acid destroys it, so the sludge is safe'), q('Phản ứng hoá học có làm mất nguyên tố Cu không?', 'Can a chemical reaction make the element Cu disappear?')]
            ], q('Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O. Bao công lọc thành uổng phí. Vì thế bùn phải để nơi khô, có mái che, nền không thấm, tránh xa acid.', 'Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O. All the filtering is undone. So sludge is kept dry, under a roof, on a floor that does not leak, and away from acid.')),
          mc('c8ww-p6', 'explain', 0, q('Nước thải có hai kim loại A và B. Hình cho biết mỗi kim loại còn tan nhiều hay ít theo pH (giả sử). Làm thế nào để cả hai đều xuống mức đạt?', 'Wastewater has two metals, A and B. The graph shows how much of each stays dissolved at each pH (made-up data). How can both get down to the pass level?'),
            q('Đưa về pH 8, lọc, rồi nâng lên pH 10, lọc lần nữa', 'Set pH 8 and filter, then raise to pH 10 and filter again'), q('Chất rắn của A đã bỏ đi thì không tan lại được.', 'Once the solid of A is gone, it cannot dissolve again.'), [
              [q('Giữ pH 9 cho đều cả hai, rồi lọc một lần cho nhanh gọn', 'Keep pH 9, halfway for both, then filter just once to save time'), q('Con dò pH 9 trên hình. Hai đường ở đó đã xuống tới vùng xanh chưa?', 'Find pH 9 on the graph. Are the two lines inside the green zone there?')],
              [q('Đưa thẳng lên pH 10, rồi lọc một lần', 'Go straight to pH 10, then filter once'), q('Ở pH 10, đường B rất thấp. Còn đường A thì sao?', 'At pH 10 line B is very low. What about line A?')]
            ], q('Mỗi kim loại có pH tốt nhất của mình. Tách A ở pH 8 và bỏ chất rắn ra trước, rồi mới nâng pH để tách B. Chọn mức ở giữa thì cả hai đều chưa đạt.', 'Each metal has its own best pH. Take out A at pH 8 and remove the solid, then raise the pH for B. In the middle, neither one passes.'),
            { svg: twoPic, alt: q('Hai đường hình chữ V theo pH từ 6 đến 12. Đường A thấp nhất ở pH 8, đường B thấp nhất ở pH 10. Vùng xanh ở đáy là mức đạt.', 'Two V-shaped lines over pH 6 to 12. Line A is lowest at pH 8, line B at pH 10. The green zone at the bottom is the pass level.') })
        ]
      },
      apply: {
        intro: q('Giờ con góp ý cho một xưởng mạ, tính lượng đồng ra sông và giúp một gia đình sống an toàn hơn.', 'Now advise a plating shop, work out how much copper reaches a river and help a family live more safely.'),
        questions: [
          mc('c8ww-a1', 'real-world', 1, q('Xưởng mạ cho nước thải chứa NiSO₄ đã tan chảy qua bể cát. Đo nickel trước và sau bể, được như hình (giả sử). Nên sửa hệ thống thế nào?', 'A plating shop runs wastewater with dissolved NiSO₄ through a sand bed. The picture shows nickel before and after (made-up data). How should the system be changed?'),
            q('Thêm một bể trộn base ở trước bể cát', 'Add a tank for mixing in base before the sand'), q('Nickel thành chất rắn thì cát mới giữ được.', 'Sand can hold the nickel once it is solid.'), [
              [q('Lắp thêm hai bể cát nữa ở phía sau', 'Add two more sand beds after this one'), q('Một bể bớt được 1 mg/L. Thêm hai bể như thế thì còn lại chừng bao nhiêu?', 'One bed takes away 1 mg/L. About how much is left after two more?')],
              [q('Thay cát bằng loại hạt mịn hơn nhiều', 'Replace the sand with sand of much finer grain'), q('Khe giữa các hạt cát mịn so với ion nickel thì cái nào to hơn?', 'Which is bigger, a gap between fine sand grains or a nickel ion?')]
            ], q('NiSO₄ + 2NaOH → Ni(OH)₂ + Na₂SO₄. Bể cát không hỏng, chỉ là đặt sai chỗ: nó giữ hạt rắn chứ không giữ ion. Sau đó vẫn phải trung hoà nước và thu bùn.', 'NiSO₄ + 2NaOH → Ni(OH)₂ + Na₂SO₄. The sand bed is not broken, it just comes too early: it holds grains, not ions. The water must still be neutralised and the sludge collected.'),
            { svg: sandPic, alt: q('Nước vào bể cát có 50 mg/L nickel, nước ra có 49 mg/L.', 'Water going into the sand bed has 50 mg/L of nickel; water coming out has 49 mg/L.') }),
          { id: 'c8ww-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Mỗi ngày xưởng có 10 m³ nước thải chứa đồng. Xưởng bơm thêm 90 m³ nước sạch rồi mới xả. Nước xả đo được 2 mg đồng mỗi lít (giả sử). Mỗi ngày bao nhiêu gam đồng ra sông?', 'A workshop has 10 m³ of wastewater with copper a day. It pumps in 90 m³ of clean water before letting it out. The outflow has 2 mg of copper per litre (made-up data). How many grams of copper reach the river each day?'),
            answer: 200, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 20, feedback: q('Con mới tính 10 m³. Thực ra có bao nhiêu mét khối nước chảy ra sông?', 'You used only 10 m³. How many cubic metres really flow into the river?') },
              { value: 180, feedback: q('Con mới tính phần nước bơm thêm. Phần nước thải lúc đầu đâu?', 'You used only the added water. Where is the wastewater itself?') },
              { value: 200000, feedback: q('Số này tính bằng miligam. Con đổi ra gam nhé.', 'This number is in milligrams. Change it into grams.') }
            ],
            wrongFeedback: q('Con tìm tổng số mét khối nước chảy ra, đổi ra lít, rồi nhân với lượng đồng trong một lít.', 'Find the total cubic metres flowing out, change them into litres, then multiply by the copper in one litre.'),
            explain: q('10 + 90 = 100 m³ = 100 000 L. 100 000 · 2 = 200 000 mg = 200 g. Trước khi pha, 200 g ấy nằm gọn trong 10 m³. Bơm thêm nước không bớt được gam nào.', '10 + 90 = 100 m³ = 100,000 L. 100,000 · 2 = 200,000 mg = 200 g. Before mixing, the same 200 g sat in 10 m³. The added water did not remove a single gram.') },
          { id: 'c8ww-a3', type: 'open', kind: 'real-world',
            prompt: q('Bác Tư kể: “Bác đập ắc quy cũ ngay giữa sân để lấy chì bán. Pin hỏng thì cho vào bếp đốt. Nước giếng bác đun sôi kĩ rồi, bọn trẻ cứ uống.” Con chỉ ra ba chỗ nguy hiểm và cách sửa.', 'Uncle Tu says: “I smash old car batteries in the yard and sell the lead. Dead batteries go into the stove. I boil the well water hard, so the children can drink it.” Point out three dangers and how to fix them.'),
            points: [
              q('Đập ắc quy làm bụi chì và acid vương ra sân. Để nguyên bình, mang đến nơi thu mua có phép.', 'Smashing batteries spreads lead dust and acid in the yard where children play. Keep them whole and take them to a licensed buyer.'),
              q('Đốt pin sinh khói độc. Gom pin vào hộp khô, mang đến điểm thu gom.', 'Burning batteries makes toxic smoke. Keep them in a dry box and take them to a collection point.'),
              q('Đun sôi không loại được chì. Ngừng uống nước giếng ấy, đem mẫu đi xét nghiệm.', 'Boiling does not remove lead. Stop drinking that well water and have a sample tested.')
            ],
            model: q('Bác để nguyên bình ắc quy, mang đến nơi thu mua có phép. Pin hỏng thì gom vào hộp khô, đem ra điểm thu gom, không đốt. Nước giếng đun sôi vẫn có thể còn chì, nên nhà mình dùng nguồn nước khác và gửi mẫu đi xét nghiệm. Các bạn nhỏ cần được khám và thử máu xem có nhiễm chì không.',
              'Please stop smashing batteries at home. Keep them whole and take them to a licensed buyer. Put dead batteries in a dry box and take them to a collection point; do not burn them. Boiled well water can still hold lead, so use another source and send a sample for testing. The children should see a doctor and have a blood test for lead.'),
            explain: q('Bài làm tốt nói được: không đập, không đốt, không trông vào đun sôi, và cho trẻ đi khám.', 'A good answer says: no smashing, no burning, do not rely on boiling, and take the children to a doctor.') }
        ],
        mission: q('Con cùng người lớn tìm xem gần nhà có điểm thu gom pin cũ nào, rồi viết địa chỉ và giờ mở cửa lên một tờ giấy dán ở bếp. Con trang trí một hộp giấy khô, ghi “Pin cũ, không đốt, không vứt thùng rác”. Người lớn cho pin vào hộp và để xa tầm tay trẻ nhỏ. Thấy pin phồng hay chảy nước thì con đừng chạm vào, gọi người lớn ngay.',
          'With an adult, find a collection point for old batteries near your home. Write its address and opening hours on a sheet for the kitchen. Decorate a dry cardboard box and write “Old batteries: do not burn, do not bin”. An adult puts the batteries in and keeps the box away from small children. If a battery is swollen or leaking, do not touch it; call an adult at once.')
      },
      review: {
        cards: [
          { id: 'c8ww-r1', front: q('Vì sao giấy lọc không giữ được muối kim loại đã tan?', 'Why can filter paper not hold a dissolved metal salt?'), back: q('Ion kim loại nhỏ hơn lỗ giấy rất nhiều.', 'Metal ions are far smaller than the holes in the paper.') },
          { id: 'c8ww-r2', front: q('Làm thế nào để lấy đồng đã tan ra khỏi nước?', 'How do you get dissolved copper out of water?'), back: q('Thêm base để có Cu(OH)₂ không tan, để lắng rồi lọc.', 'Add a base to make insoluble Cu(OH)₂, let it settle, then filter.') },
          { id: 'c8ww-r3', front: q('Có chất rắn tách ra rồi, còn phải kiểm tra điều gì?', 'A solid has formed. What else must you check?'), back: q('Kim loại cần tách có nằm trong chất rắn ấy không. Viết phương trình để biết.', 'Whether the metal you want is in that solid. Write the equation to find out.') },
          { id: 'c8ww-r4', front: q('Vì sao bùn thải của xưởng mạ phải xử lí riêng?', 'Why must sludge from a plating shop be handled separately?'), back: q('Kim loại độc đang nằm trong bùn. Gặp acid nó có thể tan ra lại.', 'The toxic metal is in the sludge. If acid gets in, it can dissolve again.') },
          { id: 'c8ww-r5', front: q('Pha loãng hay đun sôi có làm mất kim loại độc không?', 'Does diluting or boiling remove a toxic metal?'), back: q('Không. Lượng kim loại vẫn còn nguyên.', 'No. All of the metal is still there.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
