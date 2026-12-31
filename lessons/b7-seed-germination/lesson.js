/* b7-seed-germination - Hạt nào nảy mầm: thí nghiệm và xác suất (Liên môn KHTN 7 Chương IX x Toán 7 Biến cố và xác suất).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All seed counts are assumed illustrative experimental numbers (giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: 4 cups of 20 mung bean seeds (assumed conditions) */
  var figHook = card(
    '<rect x="12" y="12" width="182" height="106" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(103, 42, 'Cốc A: Đủ ẩm', 'Cup A: Moist', 21, GREEN) +
    B(103, 88, 'Thoáng, 28 °C', 'Airy, 28 °C', 21, INK) +
    '<rect x="206" y="12" width="182" height="106" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(297, 42, 'Cốc B: Khô', 'Cup B: Dry', 21, ORANGE) +
    B(297, 88, 'Không tưới', 'No water', 21, INK) +
    '<rect x="12" y="130" width="182" height="106" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(103, 160, 'Cốc C: Ngập', 'Cup C: Flooded', 21, BLUE) +
    B(103, 206, 'Đầy nước', 'Submerged', 21, INK) +
    '<rect x="206" y="130" width="182" height="106" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(297, 160, 'Cốc D: Lạnh', 'Cup D: Cold', 21, PURPLE) +
    B(297, 206, 'Tủ lạnh 4 °C', 'Fridge 4 °C', 21, INK), 248);

  /* Why chain 1: 3 conditions for germination (water + air + suitable temp) */
  var picCond = card(
    '<rect x="12" y="12" width="376" height="66" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, '1. Nước vừa đủ ẩm', '1. Enough moisture', 21, BLUE) +
    '<rect x="12" y="90" width="376" height="66" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 118, '2. Không khí (ô-xi)', '2. Air (oxygen)', 21, GREEN) +
    '<rect x="12" y="168" width="376" height="66" rx="12" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 196, '3. Nhiệt độ thích hợp', '3. Suitable temperature', 21, ORANGE), 248);

  /* Why chain 2: 3 event types (general definitions, no leaking 18/20 = 90% or boiled seed) */
  var picProb = card(
    '<rect x="12" y="12" width="376" height="66" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 40, 'Chắc chắn: luôn xảy ra', 'Certain: always happens', 21, GREEN) +
    '<rect x="12" y="90" width="376" height="66" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 118, 'Ngẫu nhiên: xảy ra hoặc không', 'Random: may or may not occur', 21, PURPLE) +
    '<rect x="12" y="168" width="376" height="66" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 196, 'Không thể: không xảy ra được', 'Impossible: can never happen', 21, RED), 248);

  /* Connect figure: Experimental results table for 4 cups (20 seeds each, assumed; fractions only so % is not leaked to p2) */
  var picCups = card(
    '<rect x="12" y="12" width="376" height="260" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="56" rx="10" fill="' + FILL.purple + '"/>' +
    seg(12, 68, 388, 68, PURPLE, 2) + seg(12, 119, 388, 119, '#cbd5e1', 1.5) +
    seg(12, 170, 388, 170, '#cbd5e1', 1.5) + seg(12, 221, 388, 221, '#cbd5e1', 1.5) +
    seg(240, 12, 240, 272, '#cbd5e1', 1.8) +
    B(126, 36, 'Cốc (20 hạt)', 'Cup (20 seeds)', 21, PURPLE) + B(314, 36, 'Nảy mầm', 'Sprouted', 21, BLUE) +
    B(126, 88, 'A (Đủ ẩm)', 'A (Moist)', 21, GREEN) + F(314, 102, '18/20', GREEN, 22) +
    B(126, 139, 'B (Khô)', 'B (Dry)', 21, ORANGE) + F(314, 153, '0/20', ORANGE, 22) +
    B(126, 190, 'C (Ngập)', 'C (Flood)', 21, BLUE) + F(314, 204, '2/20', BLUE, 22) +
    B(126, 241, 'D (Lạnh)', 'D (Cold)', 21, PURPLE) + F(314, 255, '3/20', PURPLE, 22), 286);

  /* Apply figure: Group 3 trays (25 seeds each, assumed) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.4"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Thí nghiệm tổ 3: 25 hạt/khay', 'Group 3: 25 seeds per tray', 21, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(270, 70, 270, 234, '#cbd5e1', 1.8) +
    B(141, 92, 'Khay 1: Ẩm, thoáng', 'Tray 1: Moist, air', 21, GREEN) + F(329, 105, '22/25', GREEN, 22) +
    B(141, 146, 'Khay 2: Ẩm, kín khí', 'Tray 2: Sealed', 21, BLUE) + F(329, 159, '4/25', BLUE, 22) +
    B(141, 200, 'Khay 3: Hạt luộc', 'Tray 3: Boiled', 21, RED) + F(329, 213, '0/25', RED, 22), 248);

  /* Summary concept map (400 x 620 so phone text stays >= 14 px) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="184" height="208" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="12" y="10" width="376" height="76" rx="16" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3.5"/>' +
      T(200, 42, 'NẢY MẦM & XÁC SUẤT', 'GERMINATION & PROBABILITY', { size: 21, weight: 800, fill: '#166534' });
    s += cell(10, 100, GREEN) + B(102, 138, '3 điều kiện', '3 conditions', 21, GREEN) +
      B(102, 196, 'Nước đủ ẩm', 'Enough water', 21, BLUE) +
      B(102, 254, 'Ô-xi, ấm vừa', 'Air & warmth', 21, ORANGE);
    s += cell(206, 100, PURPLE) + B(298, 138, 'Thực nghiệm', 'Experimental', 21, PURPLE) +
      B(298, 196, 'Nảy mầm / tổng', 'Sprout / total', 21, INK) +
      B(298, 254, 'vd 17/20 = 85%', 'e.g. 17/20=85%', 20, PURPLE);
    s += cell(10, 322, BLUE) + B(102, 360, 'Ngẫu nhiên', 'Random event', 21, BLUE) +
      B(102, 418, '18/20 rất cao', '18/20 is high', 21, INK) +
      B(102, 476, 'chưa chắc 100%', 'not guaranteed', 21, RED);
    s += cell(206, 322, RED) + B(298, 360, 'Loại biến cố', 'Event types', 21, RED) +
      B(298, 418, 'Luôn có → chắc', 'Always: certain', 21, GREEN) +
      B(298, 476, 'Luộc: không thể', 'Boiled: never', 20, RED);
    s += '<rect x="12" y="544" width="376" height="64" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(24, 568) + B(216, 572, 'Ngập nước làm hạt thiếu ô-xi!', 'Flooding starves seeds of air!', 20, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: keyPoint <= 14 words) */
  var kpCond = card(B(200, 62, 'Hạt cần ẩm, ô-xi và ấm', 'Seeds need water, air, warmth', 21, GREEN) +
    B(200, 134, 'Ngập nước làm thiếu ô-xi', 'Flooding blocks oxygen', 21, BLUE), 210);
  var kpRatio = card(B(200, 62, 'Tỉ lệ = nảy mầm ÷ tổng hạt', 'Ratio = sprouted ÷ total', 21, PURPLE) +
    B(200, 134, 'Dùng để so khả năng các cốc', 'Compares likelihood across cups', 21, INK), 210);
  var kpRand = card(B(200, 62, '18/20 vẫn là biến cố ngẫu nhiên', '18/20 is still a random event', 21, ORANGE) +
    B(200, 134, 'Không chắc chắn 100% hạt sau', 'Next seed is not guaranteed', 21, INK), 210);
  var kpImp = card(B(200, 62, 'Phân biệt 0/20 và không thể', '0/20 vs impossible event', 21, RED) +
    B(200, 134, 'Hạt luộc chín: không thể nảy mầm', 'Boiled seed: truly impossible', 21, RED), 210);

  KL.registerLesson({
    id: 'b7-seed-germination',
    version: 2,
    minutes: 22,
    summary: {
      vi: 'Gieo hạt đậu xanh trong 4 điều kiện khác nhau, làm sao dùng tỉ lệ thực nghiệm và biến cố để giải thích kết quả?',
      en: 'Planting mung beans under four conditions, how do experimental ratios and event types explain which seeds sprout?'
    },

    terms: [
      { vi: 'điều kiện nảy mầm', en: 'germination conditions', note: { vi: 'nước vừa đủ ẩm, không khí (ô-xi), nhiệt độ thích hợp và hạt còn sống', en: 'moisture, air (oxygen), suitable temperature, and a living embryo' } },
      { vi: 'tỉ lệ thực nghiệm', en: 'experimental ratio', note: { vi: 'số hạt nảy mầm chia cho tổng số hạt gieo trong thí nghiệm (khác xác suất lí thuyết)', en: 'sprouted seeds divided by total seeds planted in a trial' } },
      { vi: 'biến cố ngẫu nhiên', en: 'random event', note: { vi: 'biến cố có thể xảy ra hoặc không xảy ra (dù tỉ lệ cao như 18/20)', en: 'an event that may or may not occur (even at 18/20)' } },
      { vi: 'biến cố không thể', en: 'impossible event', note: { vi: 'biến cố chắc chắn không bao giờ xảy ra được (như hạt đã luộc chín nảy mầm)', en: 'an event that can never occur (such as a boiled seed sprouting)' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Sinh học Hoc24', verified: '2026-12-17',
        title: { vi: 'Thí nghiệm điều kiện cần cho hạt nảy mầm', en: 'Conditions needed for seed germination' },
        url: 'https://www.youtube.com/watch?v=XORh-lCdhfM' },
      { kind: 'video', lang: 'vi', source: 'FUNEX AT HOME - Thí nghiệm khoa học tại nhà', verified: '2026-12-17',
        title: { vi: 'Quá trình nảy mầm của hạt (thí nghiệm vui)', en: 'How a seed sprouts (home science)' },
        url: 'https://www.youtube.com/watch?v=LPVLJXpQTRc' },
      { kind: 'video', lang: 'vi', source: 'KHOA HỌC CÂY TRỒNG', verified: '2026-12-17',
        title: { vi: 'Nước, không khí và nhiệt độ khi hạt nảy mầm', en: 'Water, air and temperature in germination' },
        url: 'https://www.youtube.com/watch?v=3iUnMw3YIv0' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Điều kiện nảy mầm của hạt: nước, ô-xi, nhiệt độ (tiếng Anh)', en: 'Conditions needed for seed germination biology' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('conditions needed for seed germination experiment biology') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Biến cố chắc chắn, không thể, ngẫu nhiên Toán 7 (tiếng Anh)', en: 'Certain impossible and random events probability Grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('certain impossible likely unlikely probability grade 7') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Cả lớp gieo mỗi cốc 20 hạt đậu xanh khoẻ vào 4 điều kiện: A (bông ẩm, thoáng, 28 °C), B (khô), C (ngập đầy nước), D (bông ẩm trong tủ lạnh 4 °C).',
          en: 'A class plants 20 healthy mung beans in each of 4 cups: A (moist, airy, 28 °C), B (dry), C (submerged), D (moist in 4 °C fridge).'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Bốn cốc gieo hạt: A đủ ẩm thoáng 28 °C, B khô, C ngập nước, D tủ lạnh 4 °C.', en: 'Four cups: A moist airy 28 °C, B dry, C flooded, D 4 °C fridge.' }
        },
        prompt: { vi: 'Nhiều bạn đoán Cốc C (ngập đầy nước) sẽ có tỉ lệ nảy mầm cao nhất vì nhiều nước nhất. Dự đoán đó có đúng không?', en: 'Many students guess Cup C (submerged) will sprout best because it has the most water. Is that right?' },
        options: [
          { text: { vi: 'Sai, ngập nước làm hạt thiếu ô-xi', en: 'No, flooding starves seeds of oxygen' } },
          { text: { vi: 'Đúng, hạt càng nhiều nước càng nhanh', en: 'Yes, more water always sprouts faster' } },
          { text: { vi: 'Cả bốn cốc đều nảy mầm như nhau', en: 'All four cups sprout the exact same' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai!** Hạt đang nảy mầm hô hấp rất mạnh nên cần cả **nước vừa đủ ẩm** và **không khí (ô-xi)**. Ngập hoàn toàn trong nước làm hạt ngạt khí; Cốc A mới có tỉ lệ nảy mầm cao nhất.',
          en: '**No!** Germinating seeds respire actively and need both **moisture** and **oxygen**. Submerging blocks air, so Cup A sprouts best.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn từng điều kiện cốc gieo hạt (số liệu giả sử cố định sau 3 ngày) để quan sát tỉ lệ thực nghiệm, xếp hạng và phân loại biến cố.',
          en: 'Select each cup condition (fixed assumed counts after 3 days) to inspect experimental ratios, rank cups, and classify events.'
        },
        widget: 'b7-seed-germination/seed-lab',
        tasks: [
          { id: 'test-moist', auto: true, text: { vi: 'Thử điều kiện Đủ ẩm, thoáng, ấm (Cốc A) và xem số hạt nảy mầm trên 20 hạt.', en: 'Test the Moist, airy, warm cup (Cup A) and note how many of 20 seeds sprout.' } },
          { id: 'test-flood', auto: true, text: { vi: 'Thử điều kiện Ngập nước (Cốc C) và so sánh với Cốc A.', en: 'Test the Flooded cup (Cup C) and compare it with Cup A.' } },
          { id: 'check-rank', auto: true, text: { vi: 'Chọn đúng cốc có tỉ lệ thực nghiệm nảy mầm cao nhất.', en: 'Pick the cup with the highest experimental sprouting ratio.' } },
          { id: 'check-event', auto: true, text: { vi: 'Phân loại đúng biến cố "hạt luộc chín nảy mầm".', en: 'Classify the event "a boiled seed sprouts" correctly.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Kết hợp điều kiện sinh học với **tỉ lệ thực nghiệm** và **phân loại biến cố** giúp ta đọc thí nghiệm chính xác, không suy diễn quá đà.',
            en: 'Combining germination biology with **experimental ratios** and **event types** lets you interpret experiments accurately without overclaiming.'
          } },
          { type: 'chain', title: { vi: 'Điều kiện nảy mầm và loại biến cố', en: 'Germination needs and event types' }, items: [
            { svg: picCond, alt: { vi: 'Ba điều kiện cần cho hạt sống nảy mầm: nước đủ ẩm, không khí (ô-xi), nhiệt độ thích hợp.', en: 'Three needs for living seeds: moisture, oxygen, and suitable temperature.' },
              text: { vi: 'Hạt còn sống cần đủ **nước ẩm, không khí (ô-xi) và nhiệt độ thích hợp** để nảy mầm tốt.', en: 'Living seeds need **moisture, oxygen, and suitable warmth** to sprout well.' } },
            { svg: picProb, alt: { vi: 'Ba loại biến cố: chắc chắn luôn xảy ra; ngẫu nhiên có thể xảy ra hoặc không; không thể là không bao giờ xảy ra.', en: 'Three event types: certain always happens; random may or may not occur; impossible can never happen.' },
              text: { vi: '**Tỉ lệ thực nghiệm** = số nảy mầm ÷ tổng hạt. Việc có thể xảy ra hoặc không là biến cố **ngẫu nhiên**.', en: '**Experimental ratio** = sprouted ÷ total. An outcome that may or may not happen is **random**.' } }
          ] },
          { type: 'check', question: { id: 'b7sg-c1', type: 'mcq',
            prompt: { vi: 'Ở Cốc A (đủ ẩm, thoáng, ấm), có 18/20 hạt nảy mầm. Biến cố "gieo thêm hạt thứ 21 ở Cốc A sẽ nảy mầm" là loại nào?', en: 'In Cup A, 18/20 seeds sprouted. What type of event is "a 21st seed planted in Cup A will sprout"?' },
            options: [
              { text: { vi: 'Biến cố ngẫu nhiên', en: 'Random event' }, correct: true, feedback: { vi: 'Đúng! Tỉ lệ 18/20 rất cao nhưng vẫn có thể gặp hạt không nảy mầm, nên là biến cố ngẫu nhiên.', en: 'Right! 18/20 is very likely, yet not guaranteed, so it is a random event.' } },
              { text: { vi: 'Biến cố chắc chắn', en: 'Certain event' }, feedback: { vi: '18/20 không phải 100% chắc chắn; vẫn còn 2/20 hạt chưa nảy mầm.', en: '18/20 is not guaranteed; 2 of 20 seeds did not sprout.' } },
              { text: { vi: 'Biến cố không thể', en: 'Impossible event' }, feedback: { vi: 'Hạt có khả năng nảy mầm rất cao (18/20), hoàn toàn không phải biến cố không thể.', en: 'Sprouting is very likely (18/20), certainly not impossible.' } },
              { text: { vi: 'Biến cố đồng khả năng', en: 'Equally likely event' }, feedback: { vi: 'Hai kết quả nảy mầm và không nảy mầm ở Cốc A không đồng khả năng.', en: 'Sprouting and not sprouting are not equally likely in Cup A.' } }
            ],
            explain: { vi: 'Dù tỉ lệ thực nghiệm đạt 18/20, hạt tiếp theo vẫn có thể không nảy mầm nên đây là biến cố ngẫu nhiên.', en: 'Even at an experimental ratio of 18/20, the next seed might fail, making it a random event.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Cẩn thận với 0/20:** Thấy 0/20 trong một lần thử chỉ nghĩa là *chưa quan sát thấy*. **Biến cố không thể** là việc *không bao giờ xảy ra được* (ví dụ gieo 10 hạt nhưng có 12 hạt nảy mầm).',
            en: '**Careful with 0/20:** Observing 0/20 in one trial only means *not seen yet*. An **impossible event** can *never occur* (such as planting 10 seeds and getting 12 sprouts).'
          } },
          { type: 'check', question: { id: 'b7sg-c2', type: 'mcq',
            prompt: { vi: 'Trong các biến cố sau (mỗi cốc gieo 20 hạt), biến cố nào là biến cố không thể?', en: 'Among the following (20 seeds per cup), which is an impossible event?' },
            options: [
              { text: { vi: 'Hạt đã luộc chín vẫn nảy mầm', en: 'A boiled seed still sprouts' }, correct: true, feedback: { vi: 'Chuẩn! Luộc chín làm chết phôi hạt nên không bao giờ nảy mầm được.', en: 'Right! Boiling kills the embryo, so sprouting can never happen.' } },
              { text: { vi: 'Cốc lạnh 4 °C có hạt nảy mầm', en: 'A fridge cup seed sprouts' }, feedback: { vi: 'Ở 4 °C hạt vẫn có thể nảy mầm chậm (giả sử 3/20), nên là biến cố ngẫu nhiên.', en: 'At 4 °C some seeds can still sprout slowly, so it is random.' } },
              { text: { vi: 'Cốc ngập nước có hạt nảy mầm', en: 'A flooded cup seed sprouts' }, feedback: { vi: 'Ít ô-xi làm tỉ lệ rất thấp (2/20) nhưng vẫn có thể xảy ra ở vài hạt gần mặt nước.', en: 'Low oxygen makes it rare (2/20), not impossible.' } },
              { text: { vi: 'Số hạt nảy mầm không quá 20 hạt', en: 'At most 20 seeds can sprout' }, feedback: { vi: 'Gieo 20 hạt thì kết quả luôn ≤ 20 nên việc đó luôn xảy ra (chắc chắn), không phải không thể.', en: 'With 20 seeds planted, ≤ 20 always holds (certain), not impossible.' } }
            ],
            explain: { vi: 'Hạt đã luộc chín bị chết phôi nên chắc chắn không thể nảy mầm.', en: 'A boiled seed has a dead embryo and can never germinate.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: 3 điều kiện nảy mầm, tỉ lệ thực nghiệm, ngẫu nhiên vs chắc chắn và không thể, ngập nước thiếu ô-xi.', en: 'Four-box map: 3 germination needs, experimental ratio, random vs certain and impossible, flooding blocks oxygen.' },
          caption: { vi: 'Tóm tắt điều kiện hạt nảy mầm, tỉ lệ thực nghiệm và phân loại biến cố.', en: 'Summary of germination conditions, experimental ratios, and event types.' }
        },
        keyPoints: [
          { svg: kpCond, alt: { vi: 'Hạt sống cần nước đủ ẩm, ô-xi và nhiệt độ thích hợp.', en: 'Living seeds need moisture, oxygen, and suitable warmth.' },
            text: { vi: 'Hạt nảy mầm cần nước đủ ẩm, ô-xi và nhiệt độ thích hợp.', en: 'Germination needs moisture, oxygen, and suitable temperature.' } },
          { svg: kpRatio, alt: { vi: 'Tỉ lệ thực nghiệm = số hạt nảy mầm chia tổng số hạt gieo.', en: 'Experimental ratio = sprouted seeds divided by total planted.' },
            text: { vi: 'Tỉ lệ thực nghiệm bằng số hạt nảy mầm chia tổng số hạt gieo.', en: 'Experimental ratio equals sprouted seeds divided by total seeds.' } },
          { svg: kpRand, alt: { vi: '18/20 vẫn là biến cố ngẫu nhiên, không phải chắc chắn.', en: '18/20 is still a random event, not certain.' },
            text: { vi: 'Tỉ lệ 18/20 rất cao nhưng vẫn là biến cố ngẫu nhiên.', en: '18/20 is high likelihood, yet still a random event.' } },
          { svg: kpImp, alt: { vi: 'Phân biệt 0/20 quan sát được với biến cố không thể như hạt luộc chín.', en: 'Distinguish 0/20 observed from impossible events like boiled seeds.' },
            text: { vi: 'Phân biệt 0/20 trong một lần thử với biến cố không thể.', en: 'Distinguish 0/20 in one trial from an impossible event.' } }
        ],
        links: [
          { lesson: 'b7-growth', note: { vi: 'Bài Sinh trưởng và phát triển giải thích vì sao nước, ô-xi và nhiệt độ quyết định sự nảy mầm.', en: 'Growth explains why water, oxygen, and temperature drive germination.' } },
          { lesson: 'm7-probability', note: { vi: 'Bài Biến cố và xác suất giúp phân loại ba nhóm biến cố (chắc chắn, không thể, ngẫu nhiên) và so sánh khả năng.', en: 'Probability classifies events into certain, impossible, and random and compares likelihood.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b7sg-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picCups,
              alt: { vi: 'Bảng 4 cốc (mỗi cốc 20 hạt, giả sử): A 18/20, B 0/20, C 2/20, D 3/20.', en: '4-cup assumed table (20 seeds each): A 18/20, B 0/20, C 2/20, D 3/20.' }
            },
            prompt: { vi: 'Nhìn bảng thí nghiệm giả sử trên. Xếp 4 cốc theo tỉ lệ thực nghiệm nảy mầm từ CAO đến THẤP:', en: 'From the assumed table above, rank the 4 cups from HIGHEST to LOWEST sprouting ratio:' },
            options: [
              { text: { vi: 'A → D → C → B', en: 'A → D → C → B' }, correct: true, feedback: { vi: 'Chuẩn! So sánh số hạt nảy mầm trên 20 hạt: 18/20 (A) > 3/20 (D) > 2/20 (C) > 0/20 (B).', en: 'Right! Comparing out of 20 seeds: 18/20 (A) > 3/20 (D) > 2/20 (C) > 0/20 (B).' } },
              { text: { vi: 'A → C → D → B', en: 'A → C → D → B' }, feedback: { vi: 'Xem lại Cốc C (2/20) và Cốc D (3/20): D có nhiều hạt nảy mầm hơn C.', en: 'Check Cup C (2/20) vs Cup D (3/20): D is higher than C.' } },
              { text: { vi: 'C → A → D → B', en: 'C → A → D → B' }, feedback: { vi: 'Cốc C bị ngập nước thiếu ô-xi nên chỉ đạt 2/20, thấp hơn Cốc A (18/20) rất nhiều.', en: 'Cup C is flooded (2/20), far below Cup A (18/20).' } },
              { text: { vi: 'A → D → B → C', en: 'A → D → B → C' }, feedback: { vi: 'Cốc B khô hoàn toàn là 0/20, thấp nhất (dưới C 2/20).', en: 'Dry Cup B is 0/20, lower than Cup C (2/20).' } }
            ],
            explain: { vi: 'Cùng gieo 20 hạt, so tỉ lệ thực nghiệm: A (18/20) > D (3/20) > C (2/20) > B (0/20).', en: 'With 20 seeds each, comparing ratios: A (18/20) > D (3/20) > C (2/20) > B (0/20).' } },

          { id: 'b7sg-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Ở Cốc A có 18 trên 20 hạt nảy mầm (giả sử). Bao hạt giống ghi tỉ lệ theo %, vậy 18/20 bằng bao nhiêu phần trăm (%)?', en: 'In Cup A, 18 out of 20 seeds sprouted (assumed). To compare with the seed-bag standard, convert 18/20 to a percentage (%).' },
            answer: 90, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 18, feedback: { vi: '18 là số hạt nảy mầm trên 20 hạt; đổi sang %: (18 ÷ 20) × 100 = 90%.', en: '18 is the count out of 20; convert to %: (18 ÷ 20) × 100 = 90%.' } },
              { value: 0.9, feedback: { vi: '0,9 đúng là tỉ số thập phân, đề hỏi theo đơn vị phần trăm: 0,9 × 100 = 90%.', en: '0.9 is the decimal ratio; multiply by 100 for 90%.' } }
            ],
            wrongFeedback: { vi: 'Tính (18 ÷ 20) × 100.', en: 'Compute (18 ÷ 20) × 100.' },
            explain: { vi: '18 ÷ 20 = 0,9 = 90%.', en: '18 ÷ 20 = 0.9 = 90%.' } },

          { id: 'b7sg-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Thấy Cốc C (ngập nước) chỉ có 2/20 hạt nảy mầm, Nam nói: "Mỗi hạt chỉ có 2 khả năng (nảy mầm hoặc không), nên xác suất nảy mầm ở Cốc C là 1/2 = 50%." Nam sai ở đâu?', en: 'Seeing 2/20 sprout in flooded Cup C, Nam says: "Each seed either sprouts or does not, so the probability is 1/2 = 50%." What is Nam\'s mistake?' },
            options: [
              { text: { vi: 'Khả năng nảy mầm và không nảy mầm khác nhau', en: 'Sprouting and failing are not equally likely' }, correct: true, feedback: { vi: 'Chính xác! Chỉ dùng công thức 1/2 khi các kết quả đồng khả năng; ở Cốc C tỉ lệ thực nghiệm chỉ là 2/20 = 10%.', en: 'Exact! 1/2 only applies to equally likely outcomes; flooded Cup C is only 10%.' } },
              { text: { vi: 'Phải lấy 2 chia cho 18 hạt chưa nảy mầm', en: 'Divide 2 by the 18 seeds that did not sprout' }, feedback: { vi: 'Mẫu số phải là tổng số hạt gieo (20 hạt), không phải số hạt chưa nảy mầm (18 hạt).', en: 'The denominator must be total seeds planted (20), not the 18 unsprouted seeds.' } },
              { text: { vi: 'Nảy mầm ở cốc ngập là biến cố không thể', en: 'A flooded cup makes sprouting impossible' }, feedback: { vi: 'Vẫn có 2 hạt nảy mầm nên đây là biến cố ngẫu nhiên có khả năng thấp, không phải không thể.', en: '2 seeds did sprout, so it is unlikely, not impossible.' } },
              { text: { vi: 'Nam không sai, có hai khả năng nên luôn 50%', en: 'Nam is right: two outcomes always give 50%' }, feedback: { vi: 'Điều kiện thí nghiệm làm khả năng thay đổi hẳn (A: 90%, C: 10%).', en: 'Conditions strongly change likelihood (A: 90%, C: 10%).' } }
            ],
            explain: { vi: 'Công thức xác suất đồng khả năng không áp dụng cho hạt nảy mầm vì hai kết quả không ngang nhau; ta dùng tỉ lệ thực nghiệm 2/20 = 10%.', en: 'Sprouting and not sprouting are not equally likely, so 1/2 is invalid; use the experimental ratio 2/20 = 10%.' } },

          { id: 'b7sg-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'So sánh Cốc A giữ ấm 28 °C (90%) với Cốc D để tủ lạnh 4 °C (15%, giả sử), việc giữ ấm giúp tỉ lệ nảy mầm tăng thêm bao nhiêu điểm phần trăm?', en: 'Comparing warm Cup A (90%) with cold 4 °C Cup D (15%, assumed), by how many percentage points does warmth raise the ratio?' },
            answer: 75, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 15, feedback: { vi: '15 là chênh lệch số hạt (18 − 3 = 15 hạt); đề hỏi chênh lệch phần trăm: 90 − 15 = 75.', en: '15 is the seed count difference (18 − 3); the percentage difference is 90 − 15 = 75.' } }
            ],
            wrongFeedback: { vi: 'Lấy 90 trừ 15.', en: 'Subtract 15 from 90.' },
            explain: { vi: '90% − 15% = 75 (điểm phần trăm).', en: '90% − 15% = 75 percentage points.' } },

          { id: 'b7sg-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu sớm gạn bớt nước ở Cốc C (ngập nước) để bông chỉ còn ẩm vừa và thoáng khí, điều gì dễ xảy ra nhất với các hạt còn sống?', en: 'If you drain excess water from flooded Cup C early so the cotton is just moist and airy, what is most likely?' },
            options: [
              { text: { vi: 'Tỉ lệ nảy mầm tăng vì đủ ẩm và ô-xi', en: 'Sprouting rises with moisture and oxygen' }, correct: true, feedback: { vi: 'Đúng! Có lại không khí (ô-xi) cùng độ ẩm vừa đủ giúp phôi hạt hô hấp và nảy mầm tốt hơn.', en: 'Right! Restoring oxygen while keeping moisture lets living seeds germinate.' } },
              { text: { vi: 'Tỉ lệ giảm về 0% vì bị đổ bớt nước đi', en: 'Ratio drops to 0% after pouring water out' }, feedback: { vi: 'Bông vẫn còn ẩm vừa đủ nước, không phải khô cạn.', en: 'The cotton remains moist, not dry.' } },
              { text: { vi: 'Cả 20 hạt đều chắc chắn nảy mầm ngay', en: 'All 20 seeds are now guaranteed to sprout' }, feedback: { vi: 'Tỉ lệ tăng cao nhưng vẫn là biến cố ngẫu nhiên, không chắc chắn 100%.', en: 'Likelihood rises, yet germination remains a random event.' } },
              { text: { vi: 'Tỉ lệ không đổi vì hạt đã ngấm nước', en: 'Ratio stays unchanged since seeds soaked' }, feedback: { vi: 'Trước đó hạt thiếu ô-xi; khi thoáng khí lại, các hạt còn sống có thể hô hấp và nảy mầm nhiều hơn.', en: 'Earlier the seeds lacked oxygen; restoring air lets living embryos respire and sprout more.' } }
            ],
            explain: { vi: 'Gạn bớt nước giúp hạt vừa có độ ẩm vừa có ô-xi nên khả năng nảy mầm tăng lên rõ rệt.', en: 'Draining excess water restores oxygen while keeping moisture, increasing sprouting likelihood.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Tổ 3 thực hiện thí nghiệm giả sử với 3 khay, mỗi khay gieo 25 hạt đậu xanh (xem hình). Trả lời 3 câu hỏi sau.',
          en: 'Group 3 ran an assumed trial with 3 trays of 25 mung beans each (see figure). Answer the 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Thí nghiệm tổ 3 (25 hạt/khay, giả sử): Khay 1 ẩm thoáng 22/25; Khay 2 ẩm kín khí 4/25; Khay 3 hạt luộc 0/25.', en: 'Group 3 assumed trial (25 seeds/tray): Tray 1 moist airy 22/25; Tray 2 sealed 4/25; Tray 3 boiled 0/25.' }
        },
        questions: [
          { id: 'b7sg-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Tổ 3 cần tỉ lệ nảy mầm từ 80% trở lên để chọn lô hạt gieo vườn trường. Khay 1 có 22/25 hạt nảy mầm (giả sử), đạt bao nhiêu phần trăm (%)?', en: 'Group 3 needs at least 80% sprouting to pick seeds for the school garden. Tray 1 has 22/25 sprouts (assumed): what percentage (%) is that?' },
            answer: 88, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 22, feedback: { vi: '22 là số hạt; đổi sang %: (22 ÷ 25) × 100 = 22 × 4 = 88%.', en: '22 is the count; (22 ÷ 25) × 100 = 88%.' } }
            ],
            wrongFeedback: { vi: 'Nhân cả tử và mẫu 22/25 với 4 để được 88/100 = 88%.', en: 'Compute (22 ÷ 25) × 100 = 88%.' },
            explain: { vi: '22 ÷ 25 = 88/100 = 88% (đạt mức 80% nên chọn được lô hạt này).', en: '22 ÷ 25 = 0.88 = 88% (meets the 80% target, so the batch is suitable).' } },

          { id: 'b7sg-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Khay 2 đậy kín nắp nên thiếu không khí, chỉ có 4/25 hạt nảy mầm (giả sử). Tỉ lệ đó bằng bao nhiêu phần trăm (%)?', en: 'Tray 2 was sealed tight without air, so only 4/25 seeds sprouted (assumed). What percentage (%) is that?' },
            answer: 16, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 4, feedback: { vi: '4 là số hạt trên 25 hạt; (4 ÷ 25) × 100 = 16%.', en: '4 is the count; (4 ÷ 25) × 100 = 16%.' } }
            ],
            wrongFeedback: { vi: 'Tính (4 ÷ 25) × 100 = 4 × 4 = 16%.', en: 'Compute (4 ÷ 25) × 100 = 16%.' },
            explain: { vi: '4 ÷ 25 = 16/100 = 16% (thấp hơn nhiều so với Khay 1 do thiếu không khí).', en: '4 ÷ 25 = 16% (much lower than Tray 1 due to lack of air).' } },

          { id: 'b7sg-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Với Khay 1 gieo 25 hạt, biến cố "Số hạt nảy mầm không vượt quá 25 hạt" thuộc loại biến cố nào?', en: 'For Tray 1 with 25 seeds planted, what type of event is "At most 25 seeds sprout"?' },
            options: [
              { text: { vi: 'Biến cố chắc chắn', en: 'Certain event' }, correct: true, feedback: { vi: 'Chuẩn! Chỉ gieo 25 hạt thì số hạt nảy mầm luôn từ 0 đến 25, chắc chắn không vượt quá 25.', en: 'Right! With 25 seeds planted, at most 25 can ever sprout.' } },
              { text: { vi: 'Biến cố ngẫu nhiên', en: 'Random event' }, feedback: { vi: 'Không thể nảy mầm quá 25 hạt khi chỉ gieo 25 hạt, nên kết quả này không phải ngẫu nhiên mà luôn xảy ra.', en: 'More than 25 seeds cannot sprout when only 25 are sown, so this outcome is not random; it always happens.' } },
              { text: { vi: 'Biến cố không thể', en: 'Impossible event' }, feedback: { vi: '22 ≤ 25 đã xảy ra và luôn luôn đúng với mọi kết quả.', en: '22 ≤ 25 occurred and always holds for every possible outcome.' } },
              { text: { vi: 'Biến cố có tỉ lệ 88%', en: '88% likely event' }, feedback: { vi: '88% là tỉ lệ nảy mầm của Khay 1, còn mệnh đề "≤ 25 hạt" luôn đúng 100%.', en: '88% is Tray 1\'s sprouting ratio; "≤ 25 seeds" is always true.' } }
            ],
            explain: { vi: 'Vì chỉ gieo 25 hạt nên số hạt nảy mầm luôn ≤ 25: đây là biến cố chắc chắn.', en: 'Since only 25 seeds were planted, ≤ 25 sprouting is a certain event.' } }
        ],
        mission: {
          vi: 'Ở nhà, thử đặt 10 hạt đậu xanh lên giấy ăn ẩm thoáng khí và 10 hạt lên giấy ăn khô trong 3 ngày; đếm số hạt nảy mầm mỗi đĩa rồi tính tỉ lệ thực nghiệm (%) để so sánh.',
          en: 'At home, place 10 mung beans on damp airy paper and 10 on dry paper for 3 days; count sprouts in each dish and compute both experimental ratios (%).'
        }
      },

      review: {
        cards: [
          { id: 'b7sg-r1', front: { vi: 'Hạt còn sống cần 3 điều kiện môi trường nào để nảy mầm tốt?', en: 'What 3 environmental conditions do living seeds need to sprout well?' },
            back: { vi: 'Nước vừa đủ ẩm, không khí (ô-xi) và nhiệt độ thích hợp.', en: 'Enough moisture, air (oxygen), and a suitable temperature.' } },
          { id: 'b7sg-r2', front: { vi: 'Vì sao ngâm hạt ngập hoàn toàn trong nước lại khó nảy mầm?', en: 'Why do completely submerged seeds sprout poorly?' },
            back: { vi: 'Vì hạt bị thiếu không khí (ô-xi) cần cho hô hấp của phôi.', en: 'Submerging starves the embryo of oxygen needed for respiration.' } },
          { id: 'b7sg-r3', front: { vi: 'Tỉ lệ thực nghiệm nảy mầm tính bằng cách nào?', en: 'How is the experimental sprouting ratio calculated?' },
            back: { vi: 'Lấy số hạt nảy mầm chia cho tổng số hạt gieo (có thể nhân 100 để ra %).', en: 'Divide sprouted seeds by total seeds planted (multiply by 100 for %).' } },
          { id: 'b7sg-r4', front: { vi: '18/20 hạt nảy mầm có biến việc hạt thứ 21 nảy mầm thành biến cố chắc chắn không?', en: 'Does 18/20 sprouting make the 21st seed sprouting a certain event?' },
            back: { vi: 'Không! Đó vẫn là biến cố ngẫu nhiên (chỉ có khả năng rất cao).', en: 'No! It is still a random event (just very likely).' } },
          { id: 'b7sg-r5', front: { vi: 'Phân biệt kết quả 0/20 trong một lần thử với biến cố không thể.', en: 'How does 0/20 in one trial differ from an impossible event?' },
            back: { vi: '0/20 chỉ là chưa thấy xảy ra ở lần thử đó; biến cố không thể là không bao giờ xảy ra được (như hạt luộc chín).', en: '0/20 means not observed in that trial; impossible means it can never occur (e.g., boiled seeds).' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
