/* s3-plant-needs - Bốn chậu đậu: cây cần gì để lớn? (Liên môn TNXH 3 Thực vật x Toán 3 Bảng số liệu).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All plant height measurements (cm) are assumed illustrative data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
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
    F(102, 46, '19 cm', GREEN, 20) +
    B(102, 192, 'Chậu A: Đủ nắng', 'Pot A: Sunlight', 18, GREEN) +
    '<rect x="208" y="12" width="180" height="226" rx="14" fill="' + FILL.grey + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<polygon points="268,140 328,140 320,166 276,166" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/>' +
    '<line x1="298" y1="140" x2="298" y2="52" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round"/>' +
    '<ellipse cx="284" cy="58" rx="12" ry="6" fill="#eab308"/><ellipse cx="312" cy="58" rx="12" ry="6" fill="#eab308"/>' +
    F(298, 38, '22 cm', ORANGE, 20) +
    B(298, 192, 'Chậu C: Tủ tối', 'Pot C: Dark box', 18, ORANGE), 252);

  /* Why figure 1 (different from hook): Fair test = change only 1 condition */
  var picFair = card(
    '<rect x="12" y="12" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 42, 'So A và C: chỉ đổi nắng/tối', 'Compare A & C: only light', 18, GREEN) +
    B(200, 90, 'Giữ nguyên nước và đất', 'Keep water & soil same', 18, INK) +
    '<rect x="12" y="128" width="376" height="104" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 158, 'Đổi 2 điều kiện cùng lúc', 'Change 2 things at once', 18, RED) +
    B(200, 206, 'Không biết do yếu tố nào', 'Cannot tell which caused it', 18, INK), 246);

  /* Why figure 2: Reading the 4-pot height table (assumed cm) */
  var picTable = card(
    '<rect x="10" y="10" width="380" height="256" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="54" rx="10" fill="' + FILL.blue + '"/>' +
    seg(10, 64, 390, 64, BLUE, 2) + seg(10, 114, 390, 114, '#cbd5e1', 1.5) +
    seg(10, 164, 390, 164, '#cbd5e1', 1.5) + seg(10, 214, 390, 214, '#cbd5e1', 1.5) +
    seg(154, 10, 154, 266, '#cbd5e1', 1.8) + seg(232, 10, 232, 266, '#cbd5e1', 1.8) + seg(310, 10, 310, 266, '#cbd5e1', 1.8) +
    B(82, 32, 'Chậu (cm)', 'Pot (cm)', 18, BLUE) + F(193, 44, 'N3', BLUE, 18) + F(271, 44, 'N6', BLUE, 18) + F(350, 44, 'N9', BLUE, 18) +
    B(82, 84, 'A (Đủ)', 'A (Full)', 18, GREEN) + F(193, 96, '4', INK, 19) + F(271, 96, '11', INK, 19) + F(350, 96, '19', GREEN, 19) +
    B(82, 134, 'B (Khô)', 'B (Dry)', 18, RED) + F(193, 146, '2', INK, 19) + F(271, 146, '4', INK, 19) + F(350, 146, '5', RED, 19) +
    B(82, 184, 'C (Tối)', 'C (Dark)', 18, ORANGE) + F(193, 196, '5', INK, 19) + F(271, 196, '14', INK, 19) + F(350, 196, '22', ORANGE, 19) +
    B(82, 234, 'D (Giấy)', 'D (Paper)', 18, PURPLE) + F(193, 246, '4', INK, 19) + F(271, 246, '9', INK, 19) + F(350, 246, '12', PURPLE, 19), 278);

  /* Connect figure: Pot A (soil) vs Pot D (wet paper) height table */
  var picConnectAD = card(
    '<rect x="12" y="12" width="376" height="196" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="56" rx="10" fill="' + FILL.green + '"/>' +
    seg(12, 68, 388, 68, GREEN, 2) + seg(12, 138, 388, 138, '#cbd5e1', 1.5) +
    seg(168, 12, 168, 208, '#cbd5e1', 1.8) + seg(240, 12, 240, 208, '#cbd5e1', 1.8) + seg(314, 12, 314, 208, '#cbd5e1', 1.8) +
    B(90, 34, 'Chậu (cm)', 'Pot (cm)', 18, GREEN) + F(204, 46, 'N3', INK, 18) + F(277, 46, 'N6', INK, 18) + F(351, 46, 'N9', INK, 18) +
    B(90, 96, 'A: Có đất', 'A: In soil', 18, GREEN) + F(204, 110, '4', INK, 20) + F(277, 110, '11', INK, 20) + F(351, 110, '19', GREEN, 20) +
    B(90, 166, 'D: Giấy ướt', 'D: Paper', 18, PURPLE) + F(204, 180, '4', INK, 20) + F(277, 180, '9', INK, 20) + F(351, 180, '12', PURPLE, 20), 222);

  /* Apply figure: 3 mustard green pots (assumed cm after 14 days) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Bảng đo 3 chậu rau cải (giả sử)', '3 mustard pots (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(268, 70, 268, 234, '#cbd5e1', 1.8) +
    B(140, 92, 'Chậu 1: Nắng + đủ ẩm', 'Pot 1: Sun + moist', 18, GREEN) + F(328, 105, '18 cm', GREEN, 20) +
    B(140, 146, 'Chậu 2: Nắng + ít nước', 'Pot 2: Sun + dry', 18, RED) + F(328, 159, '7 cm', RED, 20) +
    B(140, 200, 'Chậu 3: Râm + đủ ẩm', 'Pot 3: Shade + moist', 18, BLUE) + F(328, 213, '13 cm', BLUE, 20), 248);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
      T(240, 42, 'CÂY CẦN GÌ & BẢNG SỐ LIỆU', 'PLANT NEEDS & DATA TABLE', { size: 20, weight: 800, fill: '#166534' });
    s += cell(10, 100, GREEN) + B(122, 140, '4 thứ cây cần', '4 plant needs', 18, GREEN) +
      B(122, 196, 'Nước và ánh sáng', 'Water and light', 18, BLUE) +
      B(122, 252, 'Không khí, khoáng', 'Air and minerals', 18, PURPLE);
    s += cell(245, 100, BLUE) + B(357, 140, 'Thử công bằng', 'Fair test', 18, BLUE) +
      B(357, 196, 'Chỉ đổi 1 điều kiện', 'Change 1 factor', 18, INK) +
      B(357, 252, 'Giữ nguyên phần kia', 'Keep others same', 18, GREEN);
    s += cell(10, 322, ORANGE) + B(122, 362, 'Đọc bảng số liệu', 'Read the table', 18, ORANGE) +
      B(122, 418, 'So giữa các chậu', 'Compare pots', 18, INK) +
      B(122, 474, 'Trừ để tìm tăng', 'Subtract growth', 18, BLUE);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Nhìn cả màu lá', 'Check leaf colour', 18, PURPLE) +
      B(357, 418, 'Cao vống chưa khoẻ', 'Tall is not healthy', 18, RED) +
      B(357, 474, 'Xanh, mập mới tốt', 'Green & sturdy', 18, GREEN);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(40, 569) + B(258, 572, 'Không đổi 2 điều kiện cùng lúc!', 'Never change 2 factors at once!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpNeeds = card(B(200, 64, 'Cây cần nước, nắng, khí, khoáng', 'Plants need water, light, air, minerals', 18, GREEN) +
    B(200, 134, 'Thiếu một thứ cây kém lớn', 'Missing one slows growth', 18, INK), 210);
  var kpFair = card(B(200, 64, 'Mỗi lần chỉ đổi một điều kiện', 'Change only one condition', 18, BLUE) +
    B(200, 134, 'Giữ nguyên các thứ còn lại', 'Keep everything else the same', 18, INK), 210);
  var kpTable = card(B(200, 64, 'Trừ hai mốc để tìm tăng', 'Subtract days to find growth', 18, ORANGE) +
    B(200, 134, 'Ngày sau trừ ngày trước', 'Later day minus earlier day', 18, INK), 210);
  var kpLeaf = card(B(200, 64, 'Cây vống trong tối không khoẻ', 'Tall dark plants are weak', 18, RED) +
    B(200, 134, 'Xem cả số đo và màu lá', 'Check both height and leaves', 18, INK), 210);

  KL.registerLesson({
    id: 's3-plant-needs',
    version: 1,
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
            { svg: picFair, alt: { vi: 'So Chậu A và C chỉ đổi nắng/tối, giữ nguyên nước và đất. Đổi 2 thứ cùng lúc thì không biết nguyên nhân.', en: 'Compare A and C changing only light. Changing 2 factors hides the cause.' },
              text: { vi: 'Mỗi lần thử chỉ đổi **một** điều kiện, giữ nguyên phần còn lại.', en: 'Change only **one** condition each test; keep the rest the same.' } },
            { svg: picTable, alt: { vi: 'Bảng 4 chậu đậu giả sử (cm) ngày 3, 6, 9: A 4-11-19; B 2-4-5; C 5-14-22; D 4-9-12.', en: 'Assumed 4-pot table (cm) days 3, 6, 9: A 4-11-19; B 2-4-5; C 5-14-22; D 4-9-12.' },
              text: { vi: 'Đọc **bảng số liệu** rồi trừ hai ngày để biết cây cao thêm.', en: 'Read the **table** and subtract two days to find the growth.' } }
          ] },
          { type: 'check', question: { id: 's3pn-c1', type: 'mcq',
            prompt: { vi: 'Muốn kiểm tra ánh sáng có cần cho cây đậu không, con chọn so cặp chậu nào?', en: 'To test whether bean plants need sunlight, which two pots should you compare?' },
            options: [
              { text: { vi: 'Chậu A và Chậu C', en: 'Pot A and Pot C' }, correct: true, feedback: { vi: 'Đúng! Chậu A và C cùng đủ nước, cùng có đất, chỉ khác mỗi ánh sáng.', en: 'Right! Pots A and C share water and soil, changing only sunlight.' } },
              { text: { vi: 'Chậu B và Chậu C đều thiếu thứ gì đó', en: 'Pot B and Pot C both miss a need' }, feedback: { vi: 'Chậu B thiếu nước còn Chậu C thiếu nắng — đổi hai điều kiện nên không so được.', en: 'Pot B lacks water while Pot C lacks light — two changes at once.' } },
              { text: { vi: 'Chậu A và Chậu B để thử ánh sáng', en: 'Pot A and Pot B to test light' }, feedback: { vi: 'Chậu A và B cùng có nắng, chỉ khác nhau về nước.', en: 'Pots A and B both have sunlight; they test water instead.' } },
              { text: { vi: 'Chậu C và Chậu D không giống nhau', en: 'Pot C and Pot D are both different' }, feedback: { vi: 'Chậu C và D khác cả ánh sáng lẫn đất trồng nên không công bằng.', en: 'Pots C and D differ in both light and soil.' } }
            ],
            explain: { vi: 'Chậu A (nắng) và Chậu C (tối) chỉ khác đúng một điều kiện là ánh sáng.', en: 'Pot A (sun) and Pot C (dark) differ in only one condition: sunlight.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Nhớ nhé:** Cây cần đủ **nước, ánh sáng, không khí và chất khoáng**. Không phải tưới càng nhiều càng tốt: đất ngập nước sẽ làm rễ thiếu không khí.',
            en: '**Remember:** Plants need **water, light, air, and minerals**. More water is not always better: flooded soil blocks air from the roots.'
          } },
          { type: 'check', question: { id: 's3pn-c2', type: 'mcq',
            prompt: { vi: 'Nhìn bảng 4 chậu, chậu nào cao thêm ít nhất từ ngày 3 đến ngày 9?', en: 'From the 4-pot table, which pot grew the least from Day 3 to Day 9?' },
            options: [
              { text: { vi: 'Chậu B (thiếu nước)', en: 'Pot B (lacks water)' }, correct: true, feedback: { vi: 'Đúng! Chậu B chỉ tăng 5 − 2 = 3 cm trong 6 ngày vì thiếu nước.', en: 'Right! Pot B grew only 5 − 2 = 3 cm because it lacked water.' } },
              { text: { vi: 'Chậu D vì đặt trên giấy ướt', en: 'Pot D grown on wet paper' }, feedback: { vi: 'Chậu D tăng 12 − 4 = 8 cm, vẫn nhiều hơn Chậu B (3 cm).', en: 'Pot D grew 12 − 4 = 8 cm, more than Pot B (3 cm).' } },
              { text: { vi: 'Chậu A vì không cao bằng C', en: 'Pot A since shorter than C' }, feedback: { vi: 'Chậu A tăng 19 − 4 = 15 cm, lớn khoẻ và xanh đậm.', en: 'Pot A grew 19 − 4 = 15 cm and stayed healthy.' } },
              { text: { vi: 'Chậu C vì đặt trong tủ tối', en: 'Pot C kept inside dark box' }, feedback: { vi: 'Chậu C tăng vống 22 − 5 = 17 cm nhưng yếu và vàng lá.', en: 'Pot C stretched 22 − 5 = 17 cm, though weak and yellow.' } }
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
          { svg: kpTable, alt: { vi: 'Trừ hai mốc để tìm phần tăng.', en: 'Subtract days to find growth.' },
            text: { vi: 'Trừ hai mốc để tìm phần tăng.', en: 'Subtract days to find growth.' } },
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
            prompt: { vi: 'Nhìn bảng Chậu A (N3: 4 cm, N6: 11 cm, N9: 19 cm). Trong hai khoảng 3 ngày, khoảng nào Chậu A cao thêm nhiều hơn?', en: 'Look at Pot A (D3: 4 cm, D6: 11 cm, D9: 19 cm). In which 3-day span did Pot A grow more?' },
            options: [
              { text: { vi: 'Từ ngày 6 đến ngày 9 (tăng 8 cm)', en: 'Day 6 to Day 9 (grew 8 cm)' }, correct: true, feedback: { vi: 'Chuẩn! N3→N6 tăng 11 − 4 = 7 cm; N6→N9 tăng 19 − 11 = 8 cm nên khoảng sau nhanh hơn.', en: 'Right! D3→D6 grew 7 cm; D6→D9 grew 8 cm, so the later span was faster.' } },
              { text: { vi: 'Từ ngày 3 đến ngày 6 (tăng 11 cm)', en: 'Day 3 to Day 6 (grew 11 cm)' }, feedback: { vi: '11 cm là chiều cao ở ngày 6, không phải phần tăng; tăng là 11 − 4 = 7 cm.', en: '11 cm is total height on Day 6; growth is 11 − 4 = 7 cm.' } },
              { text: { vi: 'Hai khoảng cao thêm bằng nhau hết', en: 'Both spans had the exact same growth' }, feedback: { vi: 'N3→N6 tăng 7 cm còn N6→N9 tăng 8 cm, không bằng nhau.', en: 'D3→D6 grew 7 cm while D6→D9 grew 8 cm.' } },
              { text: { vi: 'Không tính được vì thiếu ngày 1', en: 'Cannot tell without Day 1 height' }, feedback: { vi: 'Đã có đủ mốc N3, N6, N9 nên trừ hai mốc liên tiếp là tính được ngay.', en: 'D3, D6, and D9 are enough to subtract each 3-day span.' } }
            ],
            explain: { vi: 'Đọc bảng rồi trừ từng khoảng: N3→N6 tăng 11 − 4 = 7 cm, N6→N9 tăng 19 − 11 = 8 cm.', en: 'Subtract each interval on the table: D3→D6 is 7 cm, D6→D9 is 8 cm.' } },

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
              { text: { vi: 'Đổi cả nắng lẫn nước cùng lúc', en: 'Changed both light and water' }, correct: true, feedback: { vi: 'Chính xác! Đổi hai điều kiện một lúc sẽ không biết Chậu 2 kém lớn là do thiếu nắng hay thiếu nước.', en: 'Exact! Changing two factors hides whether light or water caused the difference.' } },
              { text: { vi: 'Quên bỏ thêm nhiều sỏi vào Chậu 1', en: 'Forgot to add extra pebbles to Pot 1' }, feedback: { vi: 'Vấn đề không phải sỏi mà là Lan đã đổi cùng lúc hai điều kiện.', en: 'The issue is changing two conditions at once, not pebbles.' } },
              { text: { vi: 'Không được tưới nước cho Chậu 1', en: 'Should not water Pot 1 at all' }, feedback: { vi: 'Cả hai chậu đều cần được tưới nước giống nhau khi đang thử ánh sáng.', en: 'Both pots should receive the same water when testing light.' } },
              { text: { vi: 'Lan làm đúng, đổi nhiều càng rõ', en: 'Lan is right, more changes help' }, feedback: { vi: 'Thí nghiệm công bằng chỉ được đổi đúng một điều kiện.', en: 'A fair test changes only one condition.' } }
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
              { text: { vi: 'Không, vì khác cả nước lẫn đất', en: 'No, both water and soil differ' }, correct: true, feedback: { vi: 'Đúng! Hai chậu này khác cùng lúc hai điều kiện nên không phải cặp thử công bằng.', en: 'Right! Two conditions differ at once, so they cannot form a fair pair.' } },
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
          alt: { vi: 'Bảng 3 chậu rau cải giả sử: Chậu 1 nắng + đủ ẩm 18 cm; Chậu 2 nắng + ít nước 7 cm; Chậu 3 râm + đủ ẩm 13 cm.', en: 'Assumed 3 mustard pots: Pot 1 sun + moist 18 cm; Pot 2 sun + dry 7 cm; Pot 3 shade + moist 13 cm.' }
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
            prompt: { vi: 'Muốn biết rau cải cần nắng hay bóng râm, con so hai chậu nào trong bảng trên?', en: 'To test whether mustard greens prefer sun or shade, which two pots do you compare?' },
            options: [
              { text: { vi: 'Chậu 1 và Chậu 3', en: 'Pot 1 and Pot 3' }, correct: true, feedback: { vi: 'Đúng! Chậu 1 và Chậu 3 cùng đủ ẩm, chỉ khác nhau ở nắng và râm.', en: 'Right! Pots 1 and 3 are both moist, differing only in sun vs shade.' } },
              { text: { vi: 'Chậu 1 và Chậu 2 cùng có nắng', en: 'Pot 1 and Pot 2 both have sun' }, feedback: { vi: 'Chậu 1 và 2 cùng có nắng, chỉ khác lượng nước.', en: 'Pots 1 and 2 both have sun; they test water.' } },
              { text: { vi: 'Chậu 2 và Chậu 3 khác hai thứ', en: 'Pot 2 and Pot 3 differ twice' }, feedback: { vi: 'Chậu 2 và 3 khác cả nắng/râm lẫn lượng nước nên không công bằng.', en: 'Pots 2 and 3 differ in both light and water.' } },
              { text: { vi: 'Chỉ cần nhìn mỗi Chậu 3 là đủ', en: 'Looking at Pot 3 alone suffices' }, feedback: { vi: 'Muốn so sánh cần ít nhất hai chậu chỉ khác đúng một điều kiện.', en: 'Comparison needs two pots differing in one condition.' } }
            ],
            explain: { vi: 'Chậu 1 (nắng, đủ ẩm) và Chậu 3 (râm, đủ ẩm) chỉ khác nhau về ánh sáng.', en: 'Pot 1 and Pot 3 share moisture and differ only in sunlight.' } },

          { id: 's3pn-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi ghi bảng theo dõi cây, vì sao nên ghi thêm màu lá và độ cứng của thân bên cạnh chiều cao?', en: 'When recording plant growth in a table, why note leaf colour and stem strength alongside height?' },
            options: [
              { text: { vi: 'Tránh nhầm cây vống là cây khoẻ', en: 'Avoid mistaking spindly for healthy' }, correct: true, feedback: { vi: 'Chuẩn! Cây thiếu nắng có thể cao vọt nhưng thân mảnh, lá vàng nên không khoẻ.', en: 'Right! Shade-starved plants can stretch tall yet stay weak and yellow.' } },
              { text: { vi: 'Vì bảng càng nhiều chữ càng đẹp', en: 'Because tables look nicer with words' }, feedback: { vi: 'Ghi thêm màu lá để đánh giá đúng sức khoẻ cây, không phải để trang trí.', en: 'Leaf colour helps judge plant health, not just decoration.' } },
              { text: { vi: 'Vì thước kẻ không đo được xăng-ti-mét', en: 'Because rulers cannot measure cm' }, feedback: { vi: 'Thước kẻ đo được chiều cao, nhưng không cho biết lá xanh hay vàng.', en: 'Rulers measure height well, just not leaf colour.' } },
              { text: { vi: 'Để không cần làm phép trừ nữa', en: 'So you never need to subtract again' }, feedback: { vi: 'Con vẫn cần phép trừ để biết cây cao thêm bao nhiêu cm.', en: 'You still subtract heights to find growth.' } }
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
            back: { vi: 'Tính hiệu chiều cao của từng khoảng (N6 − N3 và N9 − N6) rồi so sánh hai kết quả.', en: 'Subtract heights for each span (D6 − D3 and D9 − D6) and compare the gains.' } },
          { id: 's3pn-r5', front: { vi: 'Ngoài cột số đo chiều cao (cm), vì sao bảng theo dõi cây nên ghi thêm màu lá và độ mập thân?', en: 'Besides height (cm), why should a plant table also note leaf colour and stem thickness?' },
            back: { vi: 'Để biết cây cao khoẻ thật hay chỉ mảnh yếu, không kết luận sai chỉ từ một con số.', en: 'To tell healthy growth from a weak stem instead of judging by one number alone.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
