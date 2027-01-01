/* s3-plant-needs - Bốn chậu đậu: cây cần gì để lớn? (Liên môn TNXH 3 Thực vật x Toán 3 Bảng số liệu).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All plant height measurements (cm) are assumed illustrative data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function esc(t) { return t.replace(/&/g, '&amp;'); }
  /* VI size (22) with EN 18 below, line gap 1.1 x size or more (KL.svg.t gives only 1.05) */
  function B(x, y, vi, en, size, color) {
    var fs = size || 22, a = ' x="' + r1(x) + '" text-anchor="middle" font-weight="800" fill="' + (color || INK) + '"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + r1(y) + '" font-size="' + fs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + r1(y + Math.ceil(fs * 1.1)) + '" font-size="' + Math.max(18, Math.round(fs * 0.8)) + '">' + esc(en) + '</text></g>';
  }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Pot A (19 cm, sturdy green) vs Pot C (22 cm, tall pale yellow in dark) at Day 9 */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="226" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<polygon points="72,140 132,140 124,166 80,166" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/>' +
    '<line x1="102" y1="140" x2="102" y2="66" stroke="#15803d" stroke-width="7" stroke-linecap="round"/>' +
    '<ellipse cx="86" cy="74" rx="14" ry="7" fill="#16a34a"/><ellipse cx="118" cy="74" rx="14" ry="7" fill="#16a34a"/>' +
    F(102, 46, '19 cm', GREEN, 22) +
    B(102, 192, 'Chậu A: Nắng', 'Pot A: Sun', 22, GREEN) +
    '<rect x="208" y="12" width="180" height="226" rx="14" fill="' + FILL.grey + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<polygon points="268,140 328,140 320,166 276,166" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/>' +
    '<line x1="298" y1="140" x2="298" y2="52" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round"/>' +
    '<ellipse cx="284" cy="58" rx="12" ry="6" fill="#eab308"/><ellipse cx="312" cy="58" rx="12" ry="6" fill="#eab308"/>' +
    F(298, 38, '22 cm', ORANGE, 22) +
    B(298, 192, 'Chậu C: Tủ tối', 'Pot C: Dark', 22, ORANGE), 252);

  /* Why figure 1 (different from hook): Fair test = change only 1 condition */
  var picFair = card(
    '<rect x="12" y="12" width="376" height="124" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 40, 'Chỉ đổi 1 điều kiện', 'Change only 1 thing', 22, GREEN) +
    B(200, 99, 'Giữ nguyên thứ còn lại', 'Keep the rest the same', 22, INK) +
    '<rect x="12" y="148" width="376" height="124" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 176, 'Đổi 2 điều kiện cùng lúc', 'Change 2 things at once', 22, RED) +
    B(200, 235, 'Không biết do yếu tố nào', 'Cannot tell which caused it', 22, INK), 284);

  /* Height table: title row, header (days 3, 6, 9), one row per pot. rows: [vi, en, colour, [h3, h6, h9]] */
  function heightTable(rows, color, fill) {
    var X = [10, 124, 213, 301, 390], bottom = 128 + rows.length * 60;
    var out = '<rect x="10" y="10" width="380" height="' + (bottom - 10) + '" rx="12" fill="#fff" stroke="' + color + '" stroke-width="2.2"/>' +
      '<rect x="10" y="10" width="380" height="58" rx="10" fill="' + fill + '"/>' +
      B(200, 35, 'Chiều cao (cm, giả sử)', 'Height (cm, assumed)', 22, color) + seg(10, 68, 390, 68, color, 2);
    [124, 213, 301].forEach(function (x) { out += seg(x, 68, x, bottom, '#cbd5e1', 1.8); });
    out += B(67, 94, 'Chậu', 'Pot', 22, color);
    [3, 6, 9].forEach(function (d, i) { out += B((X[i + 1] + X[i + 2]) / 2, 94, 'Ngày ' + d, 'Day ' + d, 22, color); });
    rows.forEach(function (r, k) {
      var y = 128 + k * 60;
      out += seg(10, y, 390, y, '#cbd5e1', 1.5) + B(67, y + 26, r[0], r[1], 22, r[2]);
      r[3].forEach(function (h, i) { out += F((X[i + 1] + X[i + 2]) / 2, y + 38, String(h), i === 2 ? r[2] : INK, 22); });
    });
    return card(out, bottom + 12);
  }

  /* Why figure 2: Reading the 4-pot height table (assumed cm) */
  var picTable = heightTable([
    ['A (Đủ)', 'A (Full)', GREEN, [4, 11, 19]],
    ['B (Khô)', 'B (Dry)', RED, [2, 4, 5]],
    ['C (Tối)', 'C (Dark)', ORANGE, [5, 14, 22]],
    ['D (Giấy)', 'D (Paper)', PURPLE, [4, 9, 12]]
  ], BLUE, FILL.blue);

  /* Connect figure: Pot A (soil) vs Pot D (wet paper) height table */
  var picConnectAD = heightTable([
    ['A (Đất)', 'A (Soil)', GREEN, [4, 11, 19]],
    ['D (Giấy)', 'D (Paper)', PURPLE, [4, 9, 12]]
  ], GREEN, FILL.green);

  /* Apply figure: 3 mustard green pots (assumed cm after 14 days) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="234" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="60" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, '3 chậu rau cải (số đo giả sử)', '3 mustard pots (assumed)', 22, GREEN) +
    seg(12, 72, 388, 72, GREEN, 2) + seg(12, 130, 388, 130, '#cbd5e1', 1.5) + seg(12, 188, 388, 188, '#cbd5e1', 1.5) +
    seg(268, 72, 268, 246, '#cbd5e1', 1.8) +
    B(140, 95, 'Chậu 1: Nắng + ẩm', 'Pot 1: Sun + moist', 22, GREEN) + F(328, 108, '18 cm', GREEN, 22) +
    B(140, 153, 'Chậu 2: Nắng + khô', 'Pot 2: Sun + dry', 22, RED) + F(328, 166, '7 cm', RED, 22) +
    B(140, 211, 'Chậu 3: Râm + ẩm', 'Pot 3: Shade + moist', 22, BLUE) + F(328, 224, '13 cm', BLUE, 22), 260);

  /* Summary concept map (400 x 616) */
  var figMap = card(
    '<rect x="10" y="10" width="380" height="74" rx="14" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    B(200, 38, 'CÂY CẦN GÌ & BẢNG SỐ LIỆU', 'PLANT NEEDS & DATA TABLE', 22, '#166534') +
    '<rect x="10" y="96" width="184" height="204" rx="14" fill="#fff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    B(102, 132, '4 thứ cây cần', '4 plant needs', 22, GREEN) +
    B(102, 192, 'Nước và nắng', 'Water & light', 22, BLUE) +
    B(102, 252, 'Khí và khoáng', 'Air & minerals', 22, PURPLE) +
    '<rect x="206" y="96" width="184" height="204" rx="14" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    B(298, 132, 'Thử công bằng', 'Fair test', 22, BLUE) +
    B(298, 192, 'Chỉ đổi 1 thứ', 'Change 1 thing', 22, INK) +
    B(298, 252, 'Còn lại như cũ', 'Rest unchanged', 22, GREEN) +
    '<rect x="10" y="312" width="184" height="204" rx="14" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    B(102, 348, 'Đọc bảng số', 'Read the table', 22, ORANGE) +
    B(102, 408, 'So các chậu', 'Compare pots', 22, INK) +
    B(102, 468, 'Tính phần tăng', 'Find the growth', 22, BLUE) +
    '<rect x="206" y="312" width="184" height="204" rx="14" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    B(298, 348, 'Nhìn màu lá', 'Check leaves', 22, PURPLE) +
    B(298, 408, 'Cây vống: yếu', 'Spindly: weak', 22, RED) +
    B(298, 468, 'Xanh mập: tốt', 'Green and sturdy', 22, GREEN) +
    '<rect x="10" y="528" width="380" height="74" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
    cross(22, 557) + B(216, 556, 'Không đổi 2 thứ cùng lúc!', 'Never change 2 at once!', 22, RED), 616);

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpNeeds = card(B(200, 64, 'Nước, nắng, khí, chất khoáng', 'Water, light, air, minerals', 22, GREEN) +
    B(200, 134, 'Thiếu một thứ cây kém lớn', 'Missing one slows growth', 22, INK), 210);
  var kpFair = card(B(200, 64, 'Mỗi lần chỉ đổi một điều kiện', 'Change only one condition', 22, BLUE) +
    B(200, 134, 'Giữ nguyên các thứ còn lại', 'Keep everything else the same', 22, INK), 210);
  var kpTable = card(B(200, 64, 'Trừ hai số đo để tìm phần tăng', 'Subtract heights to find growth', 22, ORANGE) +
    B(200, 134, 'Số sau trừ số trước', 'Later height minus earlier one', 22, INK), 210);
  var kpLeaf = card(B(200, 64, 'Cây vống trong tối không khoẻ', 'Tall dark plants are weak', 22, RED) +
    B(200, 134, 'Xem cả số đo và màu lá', 'Check both height and leaves', 22, INK), 210);

  KL.registerLesson({
    id: 's3-plant-needs',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Cây đậu trong tủ tối lại cao hơn cây ngoài nắng: đọc bảng số liệu thế nào để biết cây thật sự cần gì?',
      en: 'A bean plant in the dark grows taller than one in sunlight: how do we read the table to see what plants need?'
    },

    terms: [
      { vi: 'bảng số liệu', en: 'data table', note: { vi: 'bảng ghi chiều cao của từng chậu theo từng ngày để dễ so sánh', en: 'table showing each pot height across days for easy comparison' } },
      { vi: 'điều kiện thí nghiệm', en: 'test condition', note: { vi: 'thứ ta giữ giống hoặc thay đổi như nước, ánh sáng, đất', en: 'a factor kept same or changed such as water, light, or soil' } },
      { vi: 'chất khoáng', en: 'minerals', note: { vi: 'chất dinh dưỡng có trong đất giúp cây xanh tốt, cứng cáp', en: 'nutrients in soil that help plants grow strong and green' } },
      { vi: 'cây vống', en: 'spindly plant', note: { vi: 'cây thiếu nắng nên vươn cao nhanh nhưng thân mảnh và lá vàng', en: 'a plant lacking light that stretches tall with a weak yellow stem' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Cây xanh cần gì để lớn?', en: 'What do plants need to grow?' },
        url: 'https://www.youtube.com/watch?v=iHonKnXWVHc' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Thực vật cần gì để sống', en: 'What plants need to live' },
        url: 'https://www.youtube.com/watch?v=dBSJSc6FZYk' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Ôn tập bảng số liệu (Toán 3)', en: 'Reviewing data tables (Maths 3)' },
        url: 'https://www.youtube.com/watch?v=-CzdonuYAt4' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cây cần gì để lớn lên (tiếng Anh)', en: 'What do plants need to grow science for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('what do plants need to grow experiment kids science') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc bảng số liệu Toán lớp 3 (tiếng Anh)', en: 'Reading data tables grade 3 math' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('reading data tables compare numbers grade 3 math') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Sau 9 ngày gieo đậu (số đo giả sử), Chậu A ngoài nắng cao 19 cm, lá xanh đậm. Chậu C trong tủ tối cao 22 cm nhưng thân mảnh, lá vàng nhạt.',
          en: 'After 9 days (assumed data), Pot A in sunlight is 19 cm tall with dark green leaves. Pot C in a dark box is 22 cm tall with a thin pale yellow stem.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Chậu A ngoài nắng cao 19 cm, thân mập, lá xanh đậm. Chậu C trong tủ tối cao 22 cm, thân mảnh, lá vàng.', en: 'Pot A in sunlight: 19 cm, sturdy green. Pot C in dark: 22 cm, thin pale yellow.' }
        },
        prompt: { vi: 'Chỉ nhìn số 22 cm lớn nhất, có thể kết luận Chậu C là cây khoẻ nhất không?', en: 'Seeing 22 cm is the biggest number, can you say Pot C is the healthiest?' },
        options: [
          { text: { vi: 'Không, cây vống và vàng là cây yếu', en: 'No, spindly yellow stems are weak' } },
          { text: { vi: 'Có, cây càng cao thì luôn càng khoẻ', en: 'Yes, taller always means healthier' } },
          { text: { vi: 'Không, vì 19 cm lớn hơn 22 cm', en: 'No, because 19 cm is taller than 22' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Không!** Chậu C thiếu nắng nên vươn cao vống để tìm sáng, nhưng thân yếu và lá vàng. Chậu A (19 cm, thân mập, lá xanh) mới là cây khoẻ.',
          en: '**No!** Pot C stretched tall searching for light, leaving a weak yellow stem. Pot A (19 cm, sturdy, green) is the healthy plant.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn từng chậu đậu và ngày đo (số liệu giả sử) để xem cây lớn lên, rồi trả lời hai câu hỏi nhỏ.',
          en: 'Pick each bean pot and day (assumed data) to watch the plant grow, then answer two quick questions.'
        },
        widget: 's3-plant-needs/bean-pots',
        tasks: [
          { id: 'try-pot-a', auto: true, text: { vi: 'Xem Chậu A (đủ nước, nắng, đất) ở ngày 9.', en: 'Check Pot A (water, sun, soil) on Day 9.' } },
          { id: 'try-pot-c', auto: true, text: { vi: 'Xem Chậu C (tủ tối) ở ngày 9 để so màu lá và thân.', en: 'Check Pot C (dark) on Day 9 to compare leaves and stem.' } },
          { id: 'check-grow', auto: true, text: { vi: 'Tính đúng Chậu A cao thêm bao nhiêu cm từ ngày 3 đến ngày 9.', en: 'Find how many cm Pot A grew from Day 3 to Day 9.' } },
          { id: 'check-fair', auto: true, text: { vi: 'Chọn đúng số điều kiện cần thay đổi khi làm thí nghiệm công bằng.', en: 'Pick how many conditions to change in a fair test.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đọc bảng số liệu cùng phép thử công bằng giúp con biết đúng thứ cây cần để lớn khoẻ.',
            en: 'Reading the data table with a fair test shows what plants truly need to grow strong.'
          } },
          { type: 'chain', title: { vi: 'Thử công bằng và đọc bảng số liệu', en: 'Fair test and reading the table' }, items: [
            { svg: picFair, alt: { vi: 'Chỉ đổi một điều kiện, giữ nguyên thứ còn lại. Đổi 2 điều kiện cùng lúc thì không biết nguyên nhân.', en: 'Change only one thing and keep the rest the same. Changing 2 things at once hides the cause.' },
              text: { vi: 'Mỗi lần thử chỉ đổi **một** điều kiện, giữ nguyên phần còn lại.', en: 'Change only **one** condition each test; keep the rest the same.' } },
            { svg: picTable, alt: { vi: 'Bảng 4 chậu đậu giả sử (cm) ngày 3, 6, 9: A 4-11-19; B 2-4-5; C 5-14-22; D 4-9-12.', en: 'Assumed 4-pot table (cm) days 3, 6, 9: A 4-11-19; B 2-4-5; C 5-14-22; D 4-9-12.' },
              text: { vi: 'Đọc **bảng số liệu** rồi trừ hai ngày để biết cây cao thêm.', en: 'Read the **table** and subtract two days to find the growth.' } }
          ] },
          { type: 'check', question: { id: 's3pn-c1', type: 'mcq',
            prompt: { vi: 'Muốn kiểm tra ánh sáng có cần cho cây đậu không, con chọn so cặp chậu nào?', en: 'To test whether bean plants need sunlight, which two pots should you compare?' },
            options: [
              { text: { vi: 'Chậu A và Chậu C', en: 'Pot A and Pot C' }, correct: true, feedback: { vi: 'Đúng! Chậu A và C cùng đủ nước, cùng có đất, chỉ khác mỗi ánh sáng.', en: 'Right! Pots A and C share water and soil, changing only sunlight.' } },
              { text: { vi: 'Chậu B và Chậu C', en: 'Pot B and Pot C' }, feedback: { vi: 'Chậu B được tưới quá ít còn Chậu C nằm trong tủ tối — đổi hai điều kiện nên không so được.', en: 'Pot B gets too little water while Pot C sits in the dark — two changes at once, so they cannot be compared.' } },
              { text: { vi: 'Chậu A và Chậu B', en: 'Pot A and Pot B' }, feedback: { vi: 'Chậu A và B cùng có nắng, chỉ khác nhau về nước.', en: 'Pots A and B both have sunlight; they test water instead.' } },
              { text: { vi: 'Chậu C và Chậu D', en: 'Pot C and Pot D' }, feedback: { vi: 'Chậu C và D khác cả ánh sáng lẫn đất trồng nên không công bằng.', en: 'Pots C and D differ in both light and soil.' } }
            ],
            explain: { vi: 'Chậu A (nắng) và Chậu C (tối) chỉ khác đúng một điều kiện là ánh sáng.', en: 'Pot A (sun) and Pot C (dark) differ in only one condition: sunlight.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Nhớ nhé:** Cây cần đủ **nước, ánh sáng, không khí và chất khoáng**. Không phải tưới càng nhiều càng tốt: đất ngập nước sẽ làm rễ thiếu không khí.',
            en: '**Remember:** Plants need **water, light, air, and minerals**. More water is not always better: flooded soil blocks air from the roots.'
          } },
          { type: 'check', question: { id: 's3pn-c2', type: 'mcq',
            prompt: { vi: 'Nhìn bảng 4 chậu, chậu nào cao thêm ít nhất từ ngày 3 đến ngày 9?', en: 'From the 4-pot table, which pot grew the least from Day 3 to Day 9?' },
            options: [
              { text: { vi: 'Chậu B (thiếu nước)', en: 'Pot B (short of water)' }, correct: true, feedback: { vi: 'Đúng! Chậu B chỉ tăng 5 − 2 = 3 cm trong 6 ngày vì thiếu nước.', en: 'Right! Pot B grew only 5 − 2 = 3 cm because it lacked water.' } },
              { text: { vi: 'Chậu D (trên giấy ướt)', en: 'Pot D (on wet paper)' }, feedback: { vi: 'Chậu D tăng 12 − 4 = 8 cm, chưa phải mức tăng ít nhất. Con so lại nhé.', en: 'Pot D grew 12 − 4 = 8 cm, not the least. Compare all four pots again.' } },
              { text: { vi: 'Chậu A (đủ mọi thứ)', en: 'Pot A (has everything)' }, feedback: { vi: 'Chậu A tăng 19 − 4 = 15 cm, lớn khoẻ và xanh đậm.', en: 'Pot A grew 19 − 4 = 15 cm and stayed healthy.' } },
              { text: { vi: 'Chậu C (ở trong tối)', en: 'Pot C (kept in the dark)' }, feedback: { vi: 'Chậu C tăng vống 22 − 5 = 17 cm nhưng yếu và vàng lá.', en: 'Pot C stretched 22 − 5 = 17 cm, though weak and yellow.' } }
            ],
            explain: { vi: 'Chậu B tăng 5 − 2 = 3 cm, thấp nhất trong 4 chậu vì thiếu nước.', en: 'Pot B grew only 5 − 2 = 3 cm, the least of all four pots.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: 4 thứ cây cần, phép thử công bằng chỉ đổi 1 điều kiện, đọc bảng số liệu trừ tìm tăng, nhìn cả màu lá.', en: 'Four-box map: 4 plant needs, fair test changing 1 factor, reading table growth, checking leaf colour.' },
          caption: { vi: 'Tóm tắt nhu cầu của cây, phép thử công bằng và cách đọc bảng số liệu.', en: 'Summary of plant needs, fair tests, and reading data tables.' }
        },
        keyPoints: [
          { svg: kpNeeds, alt: { vi: 'Cây cần nước, nắng, khí, khoáng.', en: 'Plants need water, light, air, minerals.' },
            text: { vi: 'Cây cần nước, nắng, khí, khoáng.', en: 'Plants need water, light, air, minerals.' } },
          { svg: kpFair, alt: { vi: 'Mỗi lần chỉ đổi một điều kiện.', en: 'Change only one condition.' },
            text: { vi: 'Mỗi lần chỉ đổi một điều kiện.', en: 'Change only one condition.' } },
          { svg: kpTable, alt: { vi: 'Trừ hai số đo để tìm phần tăng.', en: 'Subtract heights to find growth.' },
            text: { vi: 'Trừ hai số đo để tìm phần tăng.', en: 'Subtract heights to find growth.' } },
          { svg: kpLeaf, alt: { vi: 'Cây vống trong tối không khoẻ.', en: 'Tall dark plants are weak.' },
            text: { vi: 'Cây vống trong tối không khoẻ.', en: 'Tall dark plants are weak.' } }
        ],
        links: [
          { lesson: 's3-plant-parts', note: { vi: 'Bài Bộ phận của thực vật giải thích rễ hút nước khoáng, lá đón nắng tạo thức ăn.', en: 'Plant parts explains how roots absorb water and minerals and leaves use sunlight.' } },
          { lesson: 'm3-data-tables', note: { vi: 'Bài Bảng số liệu giúp con đọc đúng ô giao giữa hàng (chậu) và cột (ngày).', en: 'Data tables helps you read the cell where a pot row meets a day column.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3pn-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectAD,
              alt: { vi: 'Bảng so Chậu A (có đất: 4, 11, 19 cm) và Chậu D (giấy ướt: 4, 9, 12 cm) ở ngày 3, 6, 9.', en: 'Table comparing Pot A (soil: 4, 11, 19 cm) and Pot D (wet paper: 4, 9, 12 cm) on days 3, 6, 9.' }
            },
            prompt: { vi: 'Nhìn bảng Chậu A. Trong hai khoảng 3 ngày, khoảng nào Chậu A cao thêm nhiều hơn?', en: 'Look at Pot A in the table. In which 3-day span did it grow more?' },
            options: [
              { text: { vi: 'Từ ngày 6 đến ngày 9', en: 'From Day 6 to Day 9' }, correct: true, feedback: { vi: 'Chuẩn! Từ ngày 3 đến ngày 6 tăng 11 − 4 = 7 cm; từ ngày 6 đến ngày 9 tăng 19 − 11 = 8 cm.', en: 'Right! Day 3 to Day 6 is 11 − 4 = 7 cm; Day 6 to Day 9 is 19 − 11 = 8 cm.' } },
              { text: { vi: 'Từ ngày 3 đến ngày 6', en: 'From Day 3 to Day 6' }, feedback: { vi: 'Từ 4 lên 11 là tăng 7 cm. Từ 11 lên 19 tăng nhiều hơn.', en: 'From 4 to 11 is 7 cm. From 11 to 19 is more.' } },
              { text: { vi: 'Hai khoảng bằng nhau', en: 'Both spans are equal' }, feedback: { vi: 'Khoảng đầu tăng 7 cm còn khoảng sau tăng 8 cm, không bằng nhau.', en: 'The first span is 7 cm and the second is 8 cm, not equal.' } },
              { text: { vi: 'Không đủ số để tính', en: 'Not enough numbers' }, feedback: { vi: 'Bảng có đủ số đo ngày 3, 6 và 9. Lấy số đo sau trừ số đo trước là tính được.', en: 'The table has Days 3, 6 and 9. Subtract the earlier height from the later one.' } }
            ],
            explain: { vi: 'Đọc bảng rồi trừ từng khoảng: 11 − 4 = 7 cm, sau đó 19 − 11 = 8 cm. Khoảng sau tăng nhiều hơn.', en: 'Read the table and subtract for each span: 11 − 4 = 7 cm, then 19 − 11 = 8 cm. The later span grew more.' } },

          { id: 's3pn-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một cây đậu khác trồng ngoài nắng: ngày 3 cao 3 cm, ngày 9 cao 16 cm (giả sử). Trong 6 ngày đó, cây cao thêm bao nhiêu xăng-ti-mét?', en: 'Another bean plant in the sun is 3 cm tall on Day 3 and 16 cm on Day 9 (assumed). How many centimetres did it grow in those 6 days?' },
            answer: 13, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 19, feedback: { vi: 'Tìm phần cao thêm thì lấy chiều cao sau trừ chiều cao trước, không cộng.', en: 'To find the growth, subtract the earlier height from the later one; do not add.' } },
              { value: 6, feedback: { vi: '6 là số ngày (9 − 3), không phải chiều cao tăng thêm.', en: '6 is the number of days, not the height growth.' } }
            ],
            wrongFeedback: { vi: 'Lấy chiều cao ngày 9 trừ chiều cao ngày 3: 16 − 3.', en: 'Subtract Day 3 height from Day 9 height: 16 − 3.' },
            explain: { vi: '16 − 3 = 13 (cm).', en: '16 − 3 = 13 cm.' } },

          { id: 's3pn-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan muốn thử xem cây có cần ánh sáng không. Lan để Chậu 1 ngoài nắng và tưới nước, còn Chậu 2 vừa cất tủ tối vừa không tưới nước. Lan làm sai ở đâu?', en: 'Lan wants to test if plants need light. Pot 1 gets sun and water; Pot 2 is in the dark with no water. What is Lan\'s mistake?' },
            options: [
              { text: { vi: 'Đổi cả ánh sáng lẫn nước cùng lúc', en: 'Changed both light and water at once' }, correct: true, feedback: { vi: 'Chính xác! Đổi hai điều kiện một lúc sẽ không biết Chậu 2 kém lớn là do thiếu nắng hay thiếu nước.', en: 'Exact! Changing two factors hides whether light or water caused the difference.' } },
              { text: { vi: 'Tưới Chậu 1 nhưng lại để ngoài nắng', en: 'Watered Pot 1 but left it in the sun' }, feedback: { vi: 'Chậu 1 đủ nắng, đủ nước là đúng, để làm chậu so sánh.', en: 'Pot 1 with sun and water is right: it is the pot to compare with.' } },
              { text: { vi: 'Chỉ dùng có hai chậu nên quá ít', en: 'Used only two pots, which is too few' }, feedback: { vi: 'Hai chậu là so được, miễn chỉ khác nhau một điều kiện.', en: 'Two pots are enough if only one condition differs.' } },
              { text: { vi: 'Lan làm đúng, đổi càng nhiều càng rõ', en: 'Lan is right: more changes, clearer test' }, feedback: { vi: 'Thí nghiệm công bằng chỉ được đổi đúng một điều kiện.', en: 'A fair test changes only one condition.' } }
            ],
            explain: { vi: 'Muốn kiểm tra ánh sáng, hai chậu phải được tưới nước như nhau, chỉ khác nhau ở nắng và tối.', en: 'To test sunlight, both pots need equal water so only light differs.' } },

          { id: 's3pn-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Ở ngày 6, Chậu C cao 14 cm còn Chậu D cao 9 cm. Chậu C cao hơn Chậu D bao nhiêu xăng-ti-mét?', en: 'On Day 6, Pot C is 14 cm tall and Pot D is 9 cm. How many centimetres taller is Pot C than Pot D?' },
            answer: 5, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 23, feedback: { vi: 'Tìm cao hơn bao nhiêu thì trừ: 14 − 9 = 5 cm.', en: 'Subtract 14 − 9 = 5 cm, do not add.' } }
            ],
            wrongFeedback: { vi: 'Lấy 14 trừ 9.', en: 'Subtract 9 from 14.' },
            explain: { vi: '14 − 9 = 5 (cm).', en: '14 − 9 = 5 cm.' } },

          { id: 's3pn-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu chỉ nhìn hai dòng Chậu B (thiếu nước, có đất) và Chậu D (đủ nước, giấy ướt) trong bảng, con có kết luận được nước hay đất quan trọng hơn không?', en: 'Comparing only Pot B (dry, soil) and Pot D (wet, paper) in the table, can you conclude whether water or soil matters more?' },
            options: [
              { text: { vi: 'Không, vì hai chậu khác cả nước lẫn đất', en: 'No, because both water and soil differ' }, correct: true, feedback: { vi: 'Đúng! Hai chậu này khác cùng lúc hai điều kiện nên không phải cặp thử công bằng.', en: 'Right! Two conditions differ at once, so they cannot form a fair pair.' } },
              { text: { vi: 'Có, cứ chậu nào cao hơn là yếu tố đó thắng', en: 'Yes, the taller pot proves its factor wins' }, feedback: { vi: 'Đổi cùng lúc nước và đất thì không tách riêng được tác dụng của từng thứ.', en: 'Changing water and soil together mixes both effects.' } },
              { text: { vi: 'Có, vì cả hai chậu đều đo ở ngày 9', en: 'Yes, because both were measured on Day 9' }, feedback: { vi: 'Đo cùng ngày là đúng, nhưng hai chậu vẫn khác tới hai điều kiện chăm sóc.', en: 'Same measurement day helps, but two growing conditions still differ.' } },
              { text: { vi: 'Không, vì bảng chỉ đọc được mỗi một hàng', en: 'No, tables only let you read one row' }, feedback: { vi: 'Ta so được hai hàng trên bảng miễn là hai chậu chỉ khác đúng một điều kiện.', en: 'You can compare two rows whenever only one condition differs.' } }
            ],
            explain: { vi: 'Chậu B và Chậu D khác nhau ở cả nước lẫn đất nên không thể kết luận riêng một điều kiện.', en: 'Pots B and D differ in both water and soil, so they are not a fair comparison.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng đo giả sử của 3 chậu rau cải sau 14 ngày trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed 14-day table of 3 mustard green pots above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng 3 chậu rau cải giả sử: Chậu 1 nắng + ẩm 18 cm; Chậu 2 nắng + khô 7 cm; Chậu 3 râm + ẩm 13 cm.', en: 'Assumed 3 mustard pots: Pot 1 sun + moist 18 cm; Pot 2 sun + dry 7 cm; Pot 3 shade + moist 13 cm.' }
        },
        questions: [
          { id: 's3pn-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng rau cải trên, Chậu 1 (18 cm) cao hơn Chậu 2 (7 cm) bao nhiêu xăng-ti-mét?', en: 'From the table, how many centimetres taller is Pot 1 (18 cm) than Pot 2 (7 cm)?' },
            answer: 11, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 25, feedback: { vi: 'Hỏi cao hơn bao nhiêu thì trừ: 18 − 7 = 11 cm.', en: 'Subtract 18 − 7 = 11 cm.' } }
            ],
            wrongFeedback: { vi: 'Lấy 18 trừ 7.', en: 'Subtract 7 from 18.' },
            explain: { vi: '18 − 7 = 11 (cm).', en: '18 − 7 = 11 cm.' } },

          { id: 's3pn-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Muốn biết rau cải cần nắng hay bóng râm, con so hai chậu nào trong bảng trên?', en: 'To find out whether mustard greens need sun or shade, which two pots do you compare?' },
            options: [
              { text: { vi: 'Chậu 1 và Chậu 3', en: 'Pot 1 and Pot 3' }, correct: true, feedback: { vi: 'Đúng! Chậu 1 và Chậu 3 cùng đủ ẩm, chỉ khác nhau ở nắng và râm.', en: 'Right! Pots 1 and 3 are both moist, differing only in sun vs shade.' } },
              { text: { vi: 'Chậu 1 và Chậu 2', en: 'Pot 1 and Pot 2' }, feedback: { vi: 'Chậu 1 và 2 cùng có nắng, chỉ khác lượng nước.', en: 'Pots 1 and 2 both have sun; they test water.' } },
              { text: { vi: 'Chậu 2 và Chậu 3', en: 'Pot 2 and Pot 3' }, feedback: { vi: 'Chậu 2 và 3 khác cả nắng/râm lẫn lượng nước nên không công bằng.', en: 'Pots 2 and 3 differ in both light and water.' } },
              { text: { vi: 'Chỉ xem Chậu 3', en: 'Pot 3 on its own' }, feedback: { vi: 'Muốn so sánh cần ít nhất hai chậu chỉ khác đúng một điều kiện.', en: 'Comparison needs two pots differing in one condition.' } }
            ],
            explain: { vi: 'Chậu 1 (nắng, đủ ẩm) và Chậu 3 (râm, đủ ẩm) chỉ khác nhau về ánh sáng.', en: 'Pot 1 and Pot 3 share moisture and differ only in sunlight.' } },

          { id: 's3pn-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi ghi bảng theo dõi cây, vì sao nên ghi thêm màu lá và độ cứng của thân bên cạnh chiều cao?', en: 'When recording plant growth in a table, why note leaf colour and stem strength alongside height?' },
            options: [
              { text: { vi: 'Để tránh nhầm cây vống là cây khoẻ', en: 'To avoid mistaking spindly for healthy' }, correct: true, feedback: { vi: 'Chuẩn! Cây thiếu nắng có thể cao vọt nhưng thân mảnh, lá vàng nên không khoẻ.', en: 'Right! Shade-starved plants can stretch tall yet stay weak and yellow.' } },
              { text: { vi: 'Vì lá càng vàng thì cây càng cao', en: 'Because yellow leaves mean a taller plant' }, feedback: { vi: 'Lá vàng cho biết cây yếu, không cho biết cây cao bao nhiêu.', en: 'Yellow leaves show a weak plant, not how tall it is.' } },
              { text: { vi: 'Vì cây cao nhất luôn có lá xanh nhất', en: 'Because the tallest is always greenest' }, feedback: { vi: 'Chậu C cao nhất mà lá lại vàng nhạt.', en: 'Pot C is the tallest, yet its leaves are pale yellow.' } },
              { text: { vi: 'Để biết hôm đó đã tưới nước chưa', en: 'To know if it was watered that day' }, feedback: { vi: 'Màu lá và thân cho biết cây khoẻ hay yếu, không cho biết hôm đó đã tưới chưa.', en: 'Leaf colour and stem show if a plant is strong or weak, not if it was watered that day.' } }
            ],
            explain: { vi: 'Số đo chiều cao kết hợp với quan sát màu lá, độ mập của thân mới đánh giá đúng cây khoẻ hay yếu.', en: 'Combining height numbers with leaf colour and stem strength tells if a plant is truly healthy.' } }
        ],
        mission: {
          vi: 'Ở nhà, con có thể gieo 2 cốc đậu xanh giống nhau, chỉ đổi một điều kiện (ví dụ một cốc gần cửa sổ, một cốc chỗ râm), đo chiều cao sau 3 ngày và 6 ngày rồi ghi bảng so sánh nhé.',
          en: 'At home, plant 2 identical mung bean cups changing only one condition (e.g., sunny window vs shade), measure heights on Day 3 and Day 6, and compare in a table.'
        }
      },

      review: {
        cards: [
          { id: 's3pn-r1', front: { vi: 'Trong bảng đo nhiều chậu theo nhiều ngày, làm sao đọc đúng chiều cao của một chậu ở một ngày?', en: 'In a multi-pot, multi-day table, how do you read one pot\'s height on a given day?' },
            back: { vi: 'Dóng theo hàng của chậu đó và cột của ngày đo để đọc số ở ô giao nhau.', en: 'Follow the pot\'s row and the day\'s column to the cell where they meet.' } },
          { id: 's3pn-r2', front: { vi: 'Trên bảng 4 chậu, cặp chậu nào mới so sánh công bằng với nhau được?', en: 'On a 4-pot table, which pair of pots can be compared fairly?' },
            back: { vi: 'Cặp chậu chỉ khác nhau đúng một điều kiện (ví dụ A và C chỉ khác nắng/tối).', en: 'Two pots differing in only one condition (e.g. A and C differ only in light).' } },
          { id: 's3pn-r3', front: { vi: 'Muốn biết cây cao thêm bao nhiêu cm từ ngày 3 đến ngày 9, ta làm phép tính gì?', en: 'How do you find how many cm a plant grew from Day 3 to Day 9?' },
            back: { vi: 'Lấy chiều cao ngày 9 trừ đi chiều cao ngày 3.', en: 'Subtract the Day 3 height from the Day 9 height.' } },
          { id: 's3pn-r4', front: { vi: 'Làm thế nào để tìm khoảng 3 ngày cây lớn nhanh nhất trên bảng số liệu?', en: 'How do you find which 3-day span a plant grew fastest from a table?' },
            back: { vi: 'Tính hiệu chiều cao của từng khoảng (ngày 6 trừ ngày 3, ngày 9 trừ ngày 6) rồi so sánh hai kết quả.', en: 'Subtract heights for each span (Day 6 minus Day 3, Day 9 minus Day 6) and compare the gains.' } },
          { id: 's3pn-r5', front: { vi: 'Ngoài cột số đo chiều cao (cm), vì sao bảng theo dõi cây nên ghi thêm màu lá và độ mập thân?', en: 'Besides height (cm), why should a plant table also note leaf colour and stem thickness?' },
            back: { vi: 'Để biết cây cao khoẻ thật hay chỉ mảnh yếu, không kết luận sai chỉ từ một con số.', en: 'To tell healthy growth from a weak stem instead of judging by one number alone.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
