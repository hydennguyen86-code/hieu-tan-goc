/* s3-leaf-area - Lá nào to hơn? Đếm ô vuông xăng-ti-mét (Liên môn TNXH 3 Thực vật x Toán 3 Diện tích cm²).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All leaf grid counts and areas (cm²) are assumed illustrative data (số liệu giả sử).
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

  /* Hook figure: Wide tropical almond leaf (32 cm²) vs long narrow bamboo leaf (14 cm²) assumed */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="236" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(102, 38, 'Lá bàng (giả sử)', 'Almond leaf', 18, GREEN) +
    '<ellipse cx="102" cy="144" rx="52" ry="38" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    seg(50, 144, 154, 144, GREEN, 2) +
    F(102, 224, '32 cm²', GREEN, 21) +
    '<rect x="208" y="12" width="180" height="236" rx="14" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(298, 38, 'Lá tre (giả sử)', 'Bamboo leaf', 18, ORANGE) +
    '<ellipse cx="298" cy="144" rx="74" ry="14" fill="#fbbf24" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    seg(224, 144, 372, 144, ORANGE, 2) +
    F(298, 224, '14 cm²', ORANGE, 21), 262);

  /* Why figure 1: Grid counting rule (8 full + 4 half+ = 12 cm², skip 3 under half) */
  var picRule = card(
    '<rect x="12" y="12" width="376" height="114" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 40, 'Quy tắc đếm ô 1 cm² (gần đúng)', '1 cm² grid rule (approx)', 18, GREEN) +
    B(200, 92, 'Ô trọn + ô quá nửa · Bỏ ô dưới nửa', 'Full + half+ · Skip under half', 18, INK) +
    '<rect x="12" y="138" width="376" height="114" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 166, 'Ví dụ giả sử: 8 trọn + 4 quá nửa', 'Assumed: 8 full + 4 half+', 18, BLUE) +
    F(200, 228, '8 + 4 = 12 cm²', INK, 21), 266);

  /* Why figure 2: Shade plant (wide thin leaf 28 cm²) vs sun plant (11 cm²) assumed */
  var picShade = card(
    '<rect x="12" y="12" width="180" height="234" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(102, 38, 'Cây bóng râm', 'Shade plant', 18, GREEN) +
    '<ellipse cx="102" cy="134" rx="54" ry="34" fill="#86efac" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    B(102, 194, 'Lá to: 28 cm²', 'Wide: 28 cm²', 18, GREEN) +
    '<rect x="208" y="12" width="180" height="234" rx="14" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(298, 38, 'Ngoài nắng gắt', 'Full sun', 18, ORANGE) +
    '<ellipse cx="298" cy="134" rx="30" ry="20" fill="#fde047" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    B(298, 194, 'Lá nhỏ: 11 cm²', 'Small: 11 cm²', 18, ORANGE), 260);

  /* Connect figure: Pothos leaf on 1 cm² grid (11 full + 7 half+, 5 under half, assumed) */
  var picConnect = card(
    '<rect x="12" y="12" width="376" height="206" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 38, 'Lá trầu bà trên lưới 1 cm² (giả sử)', 'Pothos on 1 cm² grid (assumed)', 18, GREEN) +
    '<rect x="24" y="92" width="110" height="106" rx="10" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    B(79, 118, 'Ô trọn', 'Full', 18, GREEN) + F(79, 182, '11', GREEN, 24) +
    '<rect x="145" y="92" width="110" height="106" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(200, 118, 'Quá nửa', 'Half+', 18, BLUE) + F(200, 182, '7', BLUE, 24) +
    '<rect x="266" y="92" width="110" height="106" rx="10" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2"/>' +
    B(321, 118, 'Dưới nửa', 'Under', 18, ORANGE) + F(321, 182, '5', ORANGE, 24), 230);

  /* Apply figure: Assumed 3 school-garden leaves */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="218" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Đo lá vườn trường (giả sử)', 'School garden leaves (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 122, 388, 122, '#cbd5e1', 1.5) + seg(12, 174, 388, 174, '#cbd5e1', 1.5) +
    seg(254, 70, 254, 230, '#cbd5e1', 1.8) +
    B(132, 92, 'Lá môn (râm)', 'Taro (shade)', 18, GREEN) + F(320, 104, '36 cm²', GREEN, 20) +
    B(132, 144, 'Lá chanh', 'Lime leaf', 18, BLUE) + F(320, 156, '19 cm²', BLUE, 20) +
    B(132, 196, 'Lá hoa giấy', 'Paperflower', 18, ORANGE) + F(320, 208, '15 cm²', ORANGE, 20), 244);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
      T(240, 42, 'ĐO DIỆN TÍCH LÁ BẰNG Ô cm²', 'LEAF AREA WITH cm² GRID', { size: 19, weight: 800, fill: '#14532d' });
    s += cell(10, 100, GREEN) + B(122, 140, 'Quy tắc đếm ô', 'Counting rule', 18, GREEN) +
      B(122, 196, 'Tính trọn + quá nửa', 'Count full + half+', 18, INK) +
      B(122, 252, 'Bỏ ô dưới nửa', 'Skip under half', 18, ORANGE);
    s += cell(245, 100, BLUE) + B(357, 140, 'Đơn vị cm²', 'Unit cm²', 18, BLUE) +
      B(357, 196, 'Mỗi ô là 1 cm²', 'Each square 1 cm²', 18, INK) +
      B(357, 252, 'Trừ so độ chênh', 'Subtract to compare', 18, BLUE);
    s += cell(10, 322, ORANGE) + B(122, 362, 'Ánh sáng & lá', 'Light & leaves', 18, ORANGE) +
      B(122, 418, 'Lá làm thức ăn', 'Leaves make food', 18, INK) +
      B(122, 474, 'Râm: lá thường to', 'Shade: often wide', 18, GREEN);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Chu vi khác mặt', 'Rim is not area', 18, PURPLE) +
      B(357, 418, 'Chu vi là viền mép', 'Perimeter = rim', 18, INK) +
      B(357, 474, 'Diện tích là bề mặt', 'Area = surface', 18, PURPLE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Lá dài hơn KHÔNG chắc to hơn!', 'Longer leaf is NOT bigger!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpRule = card(B(200, 64, 'Đếm ô trọn và ô quá nửa', 'Count full and half+ squares', 18, GREEN) +
    B(200, 134, 'Bỏ qua ô chỉ che dưới nửa', 'Skip squares under half', 18, INK), 210);
  var kpUnit = card(B(200, 64, 'Diện tích lá đo bằng cm²', 'Leaf area uses cm²', 18, BLUE) +
    B(200, 134, 'Mỗi ô vuông cạnh 1 cm', 'Each square is 1 cm wide', 18, INK), 210);
  var kpLight = card(B(200, 64, 'Nhiều lá bóng râm to để hứng sáng', 'Many shade leaves grow wide', 18, ORANGE) +
    B(200, 134, 'Lá dùng ánh sáng làm thức ăn', 'Leaves use light to make food', 18, INK), 210);
  var kpLong = card(B(200, 64, 'Lá dài hơn chưa chắc to hơn', 'Longer is not always larger', 18, RED) +
    B(200, 134, 'Chu vi khác với diện tích', 'Perimeter differs from area', 18, INK), 210);

  KL.registerLesson({
    id: 's3-leaf-area',
    version: 1,
    minutes: 20,
    summary: {
      vi: 'Chiếc lá có viền cong không phải hình chữ nhật: làm sao đếm ô cm² để biết lá nào to hơn và hứng nhiều nắng hơn?',
      en: 'Leaves have curved edges, not rectangles: how do you count cm² squares to tell which leaf is bigger and catches more light?'
    },

    terms: [
      { vi: 'xăng-ti-mét vuông (cm²)', en: 'square centimetre (cm²)', note: { vi: 'diện tích một ô vuông có cạnh dài 1 cm', en: 'area of a 1 cm by 1 cm square' } },
      { vi: 'ước lượng diện tích', en: 'area estimate', note: { vi: 'đếm ô trọn cộng ô bị che quá nửa, bỏ ô dưới nửa', en: 'counting full squares plus those over half covered' } },
      { vi: 'phiến lá', en: 'leaf blade', note: { vi: 'phần mặt rộng của lá giúp hứng ánh sáng chế tạo thức ăn', en: 'the flat wide part of a leaf that catches light to make food' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 3 Bài 51: Diện tích, xăng-ti-mét vuông', en: 'Maths 3: area and square centimetres' },
        url: 'https://www.youtube.com/watch?v=sxHoL_dgOtg' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'TNXH 3 Bài 13: Bộ phận của thực vật', en: 'Nature & Society 3: parts of a plant' },
        url: 'https://www.youtube.com/watch?v=4J5vHuBsPig' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 3: Diện tích của một hình (tiết 3)', en: 'Maths 3: area of a shape (part 3)' },
        url: 'https://www.youtube.com/watch?v=C7bRA-be6lg' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đo diện tích lá bằng giấy ô vuông (tiếng Anh)', en: 'Measuring leaf area with grid paper kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('measuring leaf area with square grid paper for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ước lượng diện tích hình cong lớp 3 (tiếng Anh)', en: 'Estimating area of irregular shapes grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('estimating area of irregular shapes grid grade 3') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Lan đặt một chiếc lá bàng rộng (32 cm²) cạnh một chiếc lá tre dài nhọn (14 cm², giả sử). Em của Lan reo: "Lá tre dài hơn hẳn nên lá tre to hơn!"',
          en: 'Lan places a wide almond leaf (32 cm²) next to a longer bamboo leaf (14 cm², assumed). Her brother cheers: "The bamboo leaf is longer, so it is bigger!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Lá bàng rộng giả sử 32 cm² và lá tre dài hẹp giả sử 14 cm².', en: 'Assumed wide almond leaf 32 cm² and long narrow bamboo leaf 14 cm².' }
        },
        prompt: { vi: 'Theo con, nhận xét của em Lan đúng hay chưa đúng?', en: 'Is Lan’s brother right or not?' },
        options: [
          { text: { vi: 'Chưa đúng, lá bàng có diện tích lớn hơn', en: 'Not right, almond leaf has more area' } },
          { text: { vi: 'Đúng, lá dài hơn luôn có diện tích lớn hơn', en: 'Right, longer leaves always have more area' } },
          { text: { vi: 'Chưa đúng, hai lá có diện tích bằng nhau', en: 'Not right, both leaves have equal area' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Chưa đúng!** Lá tre tuy dài hơn nhưng rất hẹp nên chỉ phủ 14 cm², còn lá bàng rộng phủ tới **32 cm²**.',
          en: '**Not right!** The bamboo leaf is longer yet very narrow (14 cm²), while the wider almond leaf covers **32 cm²**.'
        }
      },

      explore: {
        intro: {
          vi: 'Xem hai chiếc lá trên lưới ô 1 cm² (giả sử), bấm chấm thử các ô rồi hoàn thành hai nhiệm vụ.',
          en: 'Inspect two leaves on the 1 cm² grid (assumed), tap squares to mark them, then complete both tasks.'
        },
        widget: 's3-leaf-area/leaf-grid',
        tasks: [
          { id: 'tap-leaf', auto: true, text: { vi: 'Mở xem cả Lá mít và Lá rau muống trên lưới.', en: 'View both the Jackfruit and Water spinach leaves.' } },
          { id: 'mark-cells', auto: true, text: { vi: 'Bấm đánh dấu ít nhất 3 ô vuông trên lưới.', en: 'Tap to mark at least 3 grid squares.' } },
          { id: 'check-count', auto: true, text: { vi: 'Ước lượng đúng diện tích Lá mít theo luật quá nửa.', en: 'Estimate the Jackfruit leaf area using the half+ rule.' } },
          { id: 'check-compare', auto: true, text: { vi: 'Chọn đúng chiếc lá có diện tích lớn hơn.', en: 'Pick the leaf with the larger area.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đặt lá lên lưới 1 cm² giúp ước lượng diện tích hình cong và hiểu cách lá hứng ánh sáng.',
            en: 'A 1 cm² grid estimates curved leaf area and shows how leaves catch sunlight.'
          } },
          { type: 'chain', title: { vi: 'Quy tắc đếm ô và lá ở bóng râm', en: 'Grid rule and shade leaves' }, items: [
            { svg: picRule, alt: { vi: 'Quy tắc đếm ô 1 cm²: 8 ô trọn cộng 4 ô quá nửa bằng 12 cm², bỏ 3 ô dưới nửa.', en: '1 cm² grid rule: 8 full plus 4 half+ equals 12 cm², skipping 3 under half.' },
              text: { vi: 'Tính **ô trọn + ô quá nửa**, bỏ ô dưới nửa để ước lượng.', en: 'Count **full + half+ squares**, skip under-half ones to estimate.' } },
            { svg: picShade, alt: { vi: 'Cây bóng râm lá to 28 cm² và cây nắng gắt lá nhỏ 11 cm² (giả sử).', en: 'Shade plant wide leaf 28 cm² vs full-sun small leaf 11 cm² (assumed).' },
              text: { vi: 'Cây ở **bóng râm** và cây **ngoài nắng** có cỡ lá khác nhau.', en: '**Shade plants** and **full-sun plants** grow different leaf sizes.' } }
          ] },
          { type: 'check', question: { id: 's3la-c1', type: 'mcq',
            prompt: { vi: 'Chiếc lá che 7 ô trọn, 6 ô quá nửa và 2 ô dưới nửa. Diện tích ước lượng là bao nhiêu?', en: 'A leaf covers 7 full, 6 half+, and 2 under-half squares. What is the estimated area?' },
            options: [
              { text: { vi: '13 cm²', en: '13 cm²' }, correct: true, feedback: { vi: 'Đúng! Cộng 7 ô trọn và 6 ô quá nửa được 13 cm², bỏ 2 ô dưới nửa.', en: 'Right! Add 7 full and 6 half+ to get 13 cm², skipping 2 under-half.' } },
              { text: { vi: '15 cm²', en: '15 cm²' }, feedback: { vi: '15 cm² là con đếm luôn cả 2 ô dưới nửa rồi.', en: '15 cm² counts the 2 under-half squares too.' } },
              { text: { vi: '7 cm²', en: '7 cm²' }, feedback: { vi: '7 cm² chỉ tính ô trọn, con quên cộng 6 ô quá nửa.', en: '7 cm² counts only full squares, skipping 6 half+ squares.' } },
              { text: { vi: '9 cm²', en: '9 cm²' }, feedback: { vi: '9 là 7 + 2; phải cộng 6 ô quá nửa chứ không cộng 2 ô dưới nửa.', en: '9 is 7 + 2; add the 6 half+ squares, not the 2 under-half.' } }
            ],
            explain: { vi: '7 + 6 = 13 (cm²), bỏ qua 2 ô bị che dưới nửa.', en: '7 + 6 = 13 cm², skipping 2 under-half squares.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Nhớ nhé:** Đếm ô trên lá cong cho kết quả **ước lượng gần đúng**, giúp so sánh công bằng hai chiếc lá khác dáng.',
            en: '**Remember:** Counting grid squares on a curved leaf gives an **approximate estimate** to compare leaf shapes fairly.'
          } },
          { type: 'check', question: { id: 's3la-c2', type: 'mcq',
            prompt: { vi: 'Vì sao nhiều cây mọc dưới tán râm thường có phiến lá to và mỏng hơn cây ngoài nắng gắt?', en: 'Why do many shade plants have wider, thinner leaves than plants in harsh sun?' },
            options: [
              { text: { vi: 'Để hứng nhiều ánh sáng làm thức ăn', en: 'To catch more light to make food' }, correct: true, feedback: { vi: 'Chính xác! Nơi râm ít nắng nên phiến lá rộng giúp đón nhiều ánh sáng hơn.', en: 'Exact! Shade has less sun, so a wider blade gathers more light.' } },
              { text: { vi: 'Để đựng được nhiều nước mưa trong lá', en: 'To store lots of rainwater inside' }, feedback: { vi: 'Lá nhận nước từ rễ đưa lên qua thân; lá rộng chủ yếu để đón ánh sáng.', en: 'Roots bring water up; wide leaves mainly gather light.' } },
              { text: { vi: 'Vì bóng râm làm mép lá tự kéo dài', en: 'Because shade stretches leaf edges' }, feedback: { vi: 'Phiến lá to là cách cây thích nghi để quang hợp đủ khi thiếu nắng.', en: 'Wide leaves are an adaptation to make enough food in low light.' } },
              { text: { vi: 'Để gió thổi rụng lá nhanh hơn', en: 'So wind blows leaves off faster' }, feedback: { vi: 'Cây cần giữ lá xanh để sống, không phải để rụng nhanh.', en: 'Plants keep green leaves to live, not to drop them fast.' } }
            ],
            explain: { vi: 'Lá dùng ánh sáng chế tạo thức ăn, nên cây ở bóng râm thường có lá to mỏng để hứng nhiều ánh sáng hơn.', en: 'Leaves use light to make food, so shade plants grow wider leaves to catch more light.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: quy tắc đếm ô trọn + quá nửa, đơn vị cm², lá chỗ râm thường to để hứng sáng, chu vi khác diện tích.', en: 'Four-box map: full + half+ rule, cm² unit, shade leaves are often wide, perimeter differs from area.' },
          caption: { vi: 'Tóm tắt cách ước lượng diện tích lá bằng lưới cm² và ý nghĩa sinh học.', en: 'Summary of estimating leaf area on a cm² grid and its plant role.' }
        },
        keyPoints: [
          { svg: kpRule, alt: { vi: 'Đếm ô trọn và ô quá nửa.', en: 'Count full and half+ squares.' },
            text: { vi: 'Đếm ô trọn và ô quá nửa.', en: 'Count full and half+ squares.' } },
          { svg: kpUnit, alt: { vi: 'Diện tích lá đo bằng cm².', en: 'Leaf area uses cm².' },
            text: { vi: 'Diện tích lá đo bằng cm².', en: 'Leaf area uses cm².' } },
          { svg: kpLight, alt: { vi: 'Nhiều lá bóng râm to để hứng sáng.', en: 'Many shade leaves grow wide for light.' },
            text: { vi: 'Nhiều lá bóng râm to để hứng sáng.', en: 'Many shade leaves grow wide for light.' } },
          { svg: kpLong, alt: { vi: 'Lá dài hơn chưa chắc to hơn.', en: 'Longer is not always larger.' },
            text: { vi: 'Lá dài hơn chưa chắc to hơn.', en: 'Longer is not always larger.' } }
        ],
        links: [
          { lesson: 's3-plant-parts', note: { vi: 'Bài Bộ phận của thực vật giải thích cách lá dùng ánh sáng, nước và khí để làm thức ăn.', en: 'Plant parts explains how leaves use light, water, and air to make food.' } },
          { lesson: 'm3-perimeter-area', note: { vi: 'Bài Chu vi và diện tích giúp con phân biệt viền mép (cm) với bề mặt phủ ô (cm²).', en: 'Perimeter and area helps separate edge length (cm) from surface coverage (cm²).' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3la-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Lá trầu bà trên lưới 1 cm² giả sử: 11 ô trọn, 7 ô quá nửa, 5 ô dưới nửa.', en: 'Assumed pothos leaf on 1 cm² grid: 11 full, 7 half+, 5 under half.' }
            },
            prompt: { vi: 'Nhìn hình nối bài Thực vật và Diện tích (giả sử). Diện tích ước lượng của lá trầu bà là bao nhiêu và phiến lá đó dùng để làm gì?', en: 'Look at the linked diagram (assumed). What is the pothos leaf area estimate and what does the leaf blade do?' },
            options: [
              { text: { vi: '18 cm² và hứng ánh sáng làm thức ăn', en: '18 cm² and catches light to make food' }, correct: true, feedback: { vi: 'Chuẩn! 11 + 7 = 18 cm² (bỏ 5 ô dưới nửa), và lá hứng ánh sáng chế tạo thức ăn.', en: 'Spot on! 11 + 7 = 18 cm² (skip 5 under-half), and leaves catch light to make food.' } },
              { text: { vi: '23 cm² và hút chất khoáng từ trong đất', en: '23 cm² and absorbs minerals from soil' }, feedback: { vi: '23 cm² đếm nhầm cả 5 ô dưới nửa, và hút khoáng là việc của rễ.', en: '23 cm² counts the 5 under-half cells, and roots absorb minerals.' } },
              { text: { vi: '11 cm² và giữ cây đứng thẳng trong gió', en: '11 cm² and holds the plant upright' }, feedback: { vi: '11 cm² bỏ sót 7 ô quá nửa, còn giữ cây đứng là việc của rễ và thân.', en: '11 cm² misses 7 half+ cells, and roots/stem hold the plant up.' } },
              { text: { vi: '16 cm² và tạo hạt giống cho cây con', en: '16 cm² and makes seeds for new plants' }, feedback: { vi: '11 + 7 = 18 (không phải 16), và tạo hạt là việc của hoa và quả.', en: '11 + 7 = 18 (not 16), and flowers/fruits make seeds.' } }
            ],
            explain: { vi: '11 ô trọn + 7 ô quá nửa = 18 cm²; lá dùng ánh sáng để chế tạo thức ăn cho cây.', en: '11 full + 7 half+ = 18 cm²; leaves use sunlight to make food.' } },

          { id: 's3la-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Giả sử một chiếc lá ổi đặt lên giấy kẻ ô 1 cm² che kín 14 ô trọn, 5 ô quá nửa và 4 ô dưới nửa. Diện tích ước lượng của lá ổi là bao nhiêu cm²?', en: 'Assume a guava leaf covers 14 full, 5 half+, and 4 under-half squares on a 1 cm² grid. What is its estimated area in cm²?' },
            answer: 19, tolerance: 0, unit: { vi: 'cm²', en: 'cm²' },
            commonErrors: [
              { value: 23, feedback: { vi: '23 là cộng luôn 4 ô dưới nửa rồi; chỉ tính 14 + 5.', en: '23 counts the 4 under-half cells too; add only 14 + 5.' } },
              { value: 14, feedback: { vi: '14 mới là ô trọn, con nhớ cộng thêm 5 ô quá nửa.', en: '14 is full squares only; add the 5 half+ squares.' } }
            ],
            wrongFeedback: { vi: 'Cộng số ô trọn (14) với số ô quá nửa (5), bỏ 4 ô dưới nửa.', en: 'Add full squares (14) and half+ squares (5), skipping 4 under-half.' },
            explain: { vi: '14 + 5 = 19 (cm²).', en: '14 + 5 = 19 cm².' } },

          { id: 's3la-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam dùng thước đo thấy lá sả dài 18 cm còn lá bàng dài 14 cm, nên kết luận lá sả có diện tích lớn hơn lá bàng. Nam sai ở đâu?', en: 'Nam measures a lemongrass leaf at 18 cm and an almond leaf at 14 cm, concluding lemongrass has larger area. What is Nam’s mistake?' },
            options: [
              { text: { vi: 'Chỉ đo chiều dài mà bỏ qua bề rộng lá', en: 'Measured length only and ignored width' }, correct: true, feedback: { vi: 'Đúng! Lá sả rất hẹp nên dù dài 18 cm vẫn có diện tích nhỏ hơn lá bàng rộng.', en: 'Right! Lemongrass is very narrow, so its area is smaller than a wide almond leaf.' } },
              { text: { vi: 'Thước kẻ không đo được chiều dài của lá', en: 'A ruler cannot measure a leaf length' }, feedback: { vi: 'Thước đo được chiều dài, nhưng chiều dài không đủ để biết diện tích.', en: 'A ruler measures length, yet length alone does not determine area.' } },
              { text: { vi: 'Nam phải đổi 18 cm ra mét trước khi so', en: 'Nam must convert 18 cm to metres first' }, feedback: { vi: 'Đổi đơn vị không giải quyết lỗi nhầm chiều dài với diện tích.', en: 'Changing units does not fix confusing length with area.' } },
              { text: { vi: 'Lá sả và lá bàng không so được diện tích', en: 'Leaves of two plants cannot be compared' }, feedback: { vi: 'Ta hoàn toàn so được diện tích bằng cách đặt cả hai lên lưới 1 cm².', en: 'Both leaves can easily be compared on a 1 cm² grid.' } }
            ],
            explain: { vi: 'Diện tích phụ thuộc cả chiều dài lẫn bề rộng (số ô cm² phủ được), không chỉ chiều dài.', en: 'Area depends on both length and width (cm² squares covered), not length alone.' } },

          { id: 's3la-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Giả sử trên giấy ô vuông, lá bàng có diện tích ước lượng 42 cm² và lá xoài có diện tích 25 cm². Diện tích lá bàng lớn hơn lá xoài bao nhiêu cm²?', en: 'Assume an almond leaf estimates 42 cm² and a mango leaf 25 cm². How many cm² larger is the almond leaf?' },
            answer: 17, tolerance: 0, unit: { vi: 'cm²', en: 'cm²' },
            commonErrors: [
              { value: 67, feedback: { vi: 'Tìm lớn hơn bao nhiêu thì trừ: 42 − 25 = 17 cm².', en: 'Subtract 42 − 25 = 17 cm², do not add.' } },
              { value: 27, feedback: { vi: 'Kiểm lại phép trừ có nhớ: 12 − 5 = 7, nhớ 1 nên 4 − 3 = 1.', en: 'Check the borrow: 12 − 5 = 7, borrow 1 so 4 − 3 = 1.' } }
            ],
            wrongFeedback: { vi: 'Lấy 42 trừ 25.', en: 'Subtract 25 from 42.' },
            explain: { vi: '42 − 25 = 17 (cm²).', en: '42 − 25 = 17 cm².' } },

          { id: 's3la-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu bạn đếm luôn cả 6 ô chỉ bị mép lá chạm một góc tí xíu (dưới nửa ô), thì kết quả thay đổi thế nào so với khi đếm đúng quy tắc?', en: 'If someone also counts 6 squares barely touched by the leaf edge (under half), how does the result change compared with the counting rule?' },
            options: [
              { text: { vi: 'Tăng thêm 6 ô so với quy tắc đếm', en: '6 more squares than the counting rule' }, correct: true, feedback: { vi: 'Chuẩn! Mỗi ô tính thêm là 1 cm², nên kết quả tăng thêm 6 cm² so với khi làm đúng quy tắc (bỏ ô dưới nửa).', en: 'Right! Each extra square adds 1 cm², so the result is 6 cm² more than with the rule (skip under-half squares).' } },
              { text: { vi: 'Giảm đi 6 ô so với quy tắc đếm', en: '6 fewer squares than the counting rule' }, feedback: { vi: 'Đếm thêm 6 ô thì kết quả tăng lên chứ không giảm đi.', en: 'Counting 6 extra squares makes the result go up, not down.' } },
              { text: { vi: 'Vẫn bằng kết quả theo quy tắc đếm', en: 'Same as the counting rule result' }, feedback: { vi: 'Có thêm 6 ô được cộng vào nên kết quả không thể giữ nguyên.', en: '6 extra squares are added, so the result cannot stay the same.' } },
              { text: { vi: 'Đơn vị sẽ đổi từ cm² sang cm', en: 'The unit changes from cm² to cm' }, feedback: { vi: 'Vẫn là đếm ô vuông nên đơn vị là cm²; chỉ có số ô tăng thêm 6.', en: 'You are still counting squares (cm²); only the count goes up by 6.' } }
            ],
            explain: { vi: 'Đếm luôn 6 ô dưới nửa thì kết quả nhiều hơn 6 ô (6 cm²) so với quy tắc đếm. Quy tắc bỏ ô dưới nửa để bù cho phần trống ở ô quá nửa, giúp mọi người đếm cùng một cách.', en: 'Counting the 6 under-half squares gives 6 squares (6 cm²) more than the counting rule. The rule skips under-half squares to balance the gaps in half+ squares, so everyone counts the same way.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng đo giả sử 3 chiếc lá trong vườn trường trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed school-garden leaf area table above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng đo giả sử: Lá môn góc râm 36 cm², Lá chanh 19 cm², Lá hoa giấy 15 cm².', en: 'Assumed table: Shade taro leaf 36 cm², Lime leaf 19 cm², Paperflower leaf 15 cm².' }
        },
        questions: [
          { id: 's3la-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng vườn trường trên, tổng diện tích của lá môn (36 cm²) và lá chanh (19 cm²) là bao nhiêu cm²?', en: 'From the garden table above, what is the total area of the taro leaf (36 cm²) and lime leaf (19 cm²)?' },
            answer: 55, tolerance: 0, unit: { vi: 'cm²', en: 'cm²' },
            commonErrors: [
              { value: 51, feedback: { vi: '36 + 15 = 51 là cộng với lá hoa giấy; lá chanh là 19 cm².', en: '36 + 15 = 51 used paperflower; lime leaf is 19 cm².' } },
              { value: 45, feedback: { vi: 'Kiểm lại phép cộng có nhớ: 6 + 9 = 15, viết 5 nhớ 1 → 3 + 1 + 1 = 5.', en: 'Check the carry: 6 + 9 = 15, carry 1 → 3 + 1 + 1 = 5.' } }
            ],
            wrongFeedback: { vi: 'Cộng 36 với 19.', en: 'Add 36 and 19.' },
            explain: { vi: '36 + 19 = 55 (cm²).', en: '36 + 19 = 55 cm².' } },

          { id: 's3la-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Vẫn theo bảng trên, lá môn ở góc râm (36 cm²) có diện tích lớn hơn lá hoa giấy ngoài nắng (15 cm²) bao nhiêu cm²?', en: 'From the same table, how many cm² larger is the shade taro leaf (36 cm²) than the paperflower leaf (15 cm²)?' },
            answer: 21, tolerance: 0, unit: { vi: 'cm²', en: 'cm²' },
            commonErrors: [
              { value: 51, feedback: { vi: 'So lớn hơn bao nhiêu thì trừ: 36 − 15 = 21 cm².', en: 'Subtract 36 − 15 = 21 cm², do not add.' } },
              { value: 17, feedback: { vi: '36 − 19 = 17 là so với lá chanh; lá hoa giấy là 15 cm².', en: '36 − 19 = 17 compared with lime; paperflower is 15 cm².' } }
            ],
            wrongFeedback: { vi: 'Lấy 36 trừ 15.', en: 'Subtract 15 from 36.' },
            explain: { vi: '36 − 15 = 21 (cm²).', en: '36 − 15 = 21 cm².' } },

          { id: 's3la-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trên cùng một cây bàng, Mai hái 1 lá ở cành râm phía dưới và 1 lá ở ngọn nhiều nắng. Đếm trên lưới 1 cm²: lá cành râm được 34 cm², lá ngọn nắng được 21 cm² (giả sử). Câu nào đúng với hai lá này?', en: 'On one almond tree, Mai picks 1 leaf from a shaded lower branch and 1 from the sunny top. On a 1 cm² grid: shade leaf 34 cm², sunny leaf 21 cm² (assumed). Which is true for these two leaves?' },
            options: [
              { text: { vi: 'Lá cành râm này phủ nhiều hơn 13 ô', en: 'This shade leaf covers 13 more squares' }, correct: true, feedback: { vi: 'Đúng! 34 − 21 = 13 ô. Đây mới là 2 chiếc lá; muốn nói chung cho cả cây phải đo thêm nhiều lá.', en: 'Right! 34 − 21 = 13 squares. That is just 2 leaves; to say it for the whole tree, measure many more leaves.' } },
              { text: { vi: 'Hai lá cùng cây nên phủ số ô bằng nhau', en: 'Leaves on one tree cover equal squares' }, feedback: { vi: 'Số đo là 34 cm² và 21 cm², không bằng nhau.', en: 'The measurements are 34 cm² and 21 cm², not equal.' } },
              { text: { vi: 'Mọi lá ở chỗ râm đều to hơn lá ngoài nắng', en: 'Every shade leaf is bigger than sunny ones' }, feedback: { vi: 'Mới đo 2 chiếc lá thì chưa nói được cho mọi lá. Nhiều cây có lá chỗ râm to hơn, nhưng không phải lá nào cũng vậy.', en: 'Two leaves cannot prove it for every leaf. Many plants have bigger shade leaves, but not every leaf.' } },
              { text: { vi: 'Lá ngọn nắng này phủ nhiều ô hơn', en: 'This sunny leaf covers more squares' }, feedback: { vi: 'Lá ngọn nắng chỉ 21 cm², ít hơn 34 cm² của lá cành râm.', en: 'The sunny leaf is only 21 cm², less than the shade leaf’s 34 cm².' } }
            ],
            explain: { vi: 'So hai số đo: 34 − 21 = 13 (cm²), nên lá cành râm này phủ nhiều hơn 13 ô. Kết luận chỉ đúng cho hai lá đã đo; nhiều cây có lá chỗ râm rộng hơn để hứng sáng, nhưng phải đo nhiều lá mới nói chung được.', en: 'Compare the two numbers: 34 − 21 = 13 cm², so this shade leaf covers 13 more squares. This is only true for the two leaves measured; many plants grow wider shade leaves to catch light, but you must measure many leaves to say it in general.' } }
        ],
        mission: {
          vi: 'Con hãy nhặt 2 chiếc lá rụng khác loại ngoài sân, đặt lên giấy kẻ ô li (hoặc lưới 1 cm²), đếm ô theo luật quá nửa rồi so xem lá nào lớn hơn bao nhiêu ô nhé.',
          en: 'Pick 2 fallen leaves of different shapes, trace them on grid paper, count using the half+ rule, and find the difference.'
        }
      },

      review: {
        cards: [
          { id: 's3la-r1', front: { vi: 'Khi đặt chiếc lá cong lên lưới ô 1 cm², ta đếm ô theo quy tắc nào?', en: 'What rule estimates a curved leaf on a 1 cm² grid?' },
            back: { vi: 'Đếm mọi ô nằm trọn trong lá cộng các ô bị che quá nửa, bỏ qua ô bị che dưới nửa.', en: 'Count all full squares plus squares over half covered; skip those under half.' } },
          { id: 's3la-r2', front: { vi: 'Vì sao chiếc lá dài hơn chưa chắc đã có diện tích lớn hơn?', en: 'Why is a longer leaf not always larger in area?' },
            back: { vi: 'Vì diện tích phụ thuộc cả chiều dài lẫn bề rộng; lá dài mà hẹp vẫn phủ ít ô cm² hơn lá rộng.', en: 'Area depends on both length and width; a long narrow leaf covers fewer cm² squares.' } },
          { id: 's3la-r3', front: { vi: 'Vì sao nhiều cây mọc trong bóng râm có phiến lá to và mỏng?', en: 'Why do many shade plants have wide, thin leaf blades?' },
            back: { vi: 'Để mở rộng bề mặt hứng ánh sáng giúp lá chế tạo đủ thức ăn cho cây.', en: 'To widen the surface catching sunlight so leaves can make enough food.' } },
          { id: 's3la-r4', front: { vi: 'Trên cùng một cây, lá mọc ở tầng cành râm và lá mọc trên ngọn nắng thường khác nhau thế nào về diện tích?', en: 'On the same tree, how do shaded lower leaves and sunny top leaves differ in area?' },
            back: { vi: 'Ở nhiều cây, lá chỗ râm rộng hơn để đón đủ ánh sáng, nhưng không phải lá nào cũng vậy. Phải đo từng lá, ví dụ 34 cm² và 21 cm² (giả sử), rồi mới so.', en: 'On many plants, shaded leaves are wider to catch enough light, but not every leaf. Measure each leaf, e.g. 34 cm² vs 21 cm² (assumed), before comparing.' } },
          { id: 's3la-r5', front: { vi: 'Lá sen nhỏ 48 cm² và lá khế 22 cm². Muốn biết lá sen lớn hơn bao nhiêu cm², ta tính sao?', en: 'A small lotus leaf is 48 cm² and a starfruit leaf is 22 cm². How do you find the difference?' },
            back: { vi: 'Lấy số lớn trừ số bé: 48 − 22 = 26 cm².', en: 'Subtract the smaller area from the larger: 48 − 22 = 26 cm².' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
