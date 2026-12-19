/* b8-uv-index - Chỉ số UV giữa trưa: ra nắng bao lâu thì da cần che? (Liên môn KHTN 8 Da x Toán 8 Đồ thị hàm số).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT),
 * SGK Kết nối tri thức KHTN 8 (Bài 37: Da và điều hòa thân nhiệt) & Toán 8 Tập 2 (Chương VII: Đồ thị hàm số).
 * UV Index scale, albedo & altitude rules: WHO / WMO / UNEP Global Solar UV Index: A Practical Guide (2002, updated 2022)
 * — WHO thresholds: 3+ protection required, 8+ extra protection.
 * US EPA UV Index Scale & Shadow Rule (https://www.epa.gov/sunsafety/uv-index-scale-0) — EPA High band 6–7.
 * Vitamin D guidance: WHO (2022) & NIH Office of Dietary Supplements (2024).
 * All hourly UV curves and trip scenarios are assumed illustrative numbers (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', red: '#fee2e2' };

  function F(x, y, text, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: school sports day slot choice (08:00 vs 12:00, UV=10 matches widget & apply per Rule 45, distinct from AQI per Rule 61) */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="224" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(102, 42, 'Khung 8 giờ sáng', '08:00 morning slot', 18, GREEN) +
    B(102, 98, 'Bóng dài 2,4 m', 'Shadow 2.4 m', 18, INK) +
    F(102, 148, 'UV = 2', GREEN, 22) +
    B(102, 198, '(số liệu giả sử)', '(assumed data)', 18, INK) +
    '<rect x="208" y="12" width="180" height="224" rx="14" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(298, 42, 'Khung 12 giờ trưa', '12:00 noon slot', 18, RED) +
    B(298, 98, 'Bóng ngắn 0,4 m', 'Shadow 0.4 m', 18, INK) +
    F(298, 148, 'UV = 10', RED, 22) +
    B(298, 198, 'Chọn giờ nào?', 'Which slot?', 18, RED), 250);

  /* Why fig 1: WHO / EPA Global Solar UV Index 5 bands (Rule 52: no threshold leak before c1) */
  var picUvScale = card(
    '<rect x="10" y="10" width="380" height="238" rx="12" fill="#f8fafc" stroke="' + PURPLE + '" stroke-width="2"/>' +
    B(200, 32, 'Thang Chỉ số UV (WHO / EPA)', 'Solar UV Index Scale (WHO / EPA)', 18, PURPLE) +
    '<rect x="20" y="54" width="175" height="40" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>' +
    B(107, 80, '1–2: Thấp', '1–2: Low', 18, '#15803d') +
    '<rect x="205" y="54" width="175" height="40" rx="6" fill="#fef9c3" stroke="#a16207" stroke-width="1.8"/>' +
    B(292, 80, '3–5: Trung bình', '3–5: Moderate', 18, '#a16207') +
    '<rect x="20" y="104" width="175" height="40" rx="6" fill="#ffedd5" stroke="#c2410c" stroke-width="1.8"/>' +
    B(107, 130, '6–7: Cao', '6–7: High', 18, '#c2410c') +
    '<rect x="205" y="104" width="175" height="40" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>' +
    B(292, 130, '8–10: Rất cao', '8–10: Very High', 18, '#dc2626') +
    '<rect x="92" y="154" width="216" height="40" rx="6" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.8"/>' +
    B(200, 180, '11+: Cực cao', '11+: Extreme', 18, '#7e22ce') +
    B(200, 224, 'Mức càng cao càng cần che chắn', 'Higher band needs stronger cover', 18, INK), 258);

  /* Why fig 2: Sun angle & shadow visual (Rule 52: neutral visual, does not state c2 rule text) */
  var picShadowRule = card(
    '<rect x="10" y="10" width="380" height="238" rx="12" fill="#fffbeb" stroke="' + ORANGE + '" stroke-width="2"/>' +
    B(200, 32, 'Góc Mặt Trời và bóng trên sân', 'Sun angle and ground shadow', 18, ORANGE) +
    '<line x1="28" y1="168" x2="184" y2="168" stroke="#94a3b8" stroke-width="2"/>' +
    '<line x1="56" y1="104" x2="56" y2="168" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="56" cy="94" r="8" fill="' + BLUE + '"/>' +
    '<line x1="56" y1="168" x2="152" y2="168" stroke="#475569" stroke-width="7" stroke-linecap="round" data-shadow="long"/>' +
    B(106, 200, 'Sáng sớm / chiều', 'Morning / late day', 18, GREEN) +
    B(106, 228, 'Mặt Trời thấp', 'Low sun angle', 18, GREEN) +
    '<line x1="214" y1="168" x2="372" y2="168" stroke="#94a3b8" stroke-width="2"/>' +
    '<line x1="274" y1="104" x2="274" y2="168" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="274" cy="94" r="8" fill="' + RED + '"/>' +
    '<line x1="274" y1="168" x2="302" y2="168" stroke="#1e293b" stroke-width="7" stroke-linecap="round" data-shadow="short"/>' +
    B(294, 200, 'Khoảng giữa trưa', 'Around midday', 18, RED) +
    B(294, 228, 'Mặt Trời lên cao', 'High sun angle', 18, RED), 258);

  /* Connect figure for p1 (links b8-skin-temperature & m8-functions-graphs): proportional hourly UV graph */
  var figConnect = (function () {
    var pts = [
      { h: '7h', v: 1, x: 54 }, { h: '9h', v: 4, x: 112 }, { h: '11h', v: 8, x: 170 },
      { h: '13h', v: 9, x: 228 }, { h: '15h', v: 5, x: 286 }, { h: '17h', v: 2, x: 344 }
    ];
    var yOf = function (v) { return Math.round(192 - v * 13); };
    var poly = pts.map(function (p) { return p.x + ',' + yOf(p.v); }).join(' ');
    var s = '<rect x="10" y="10" width="380" height="236" rx="12" fill="#f8fafc" stroke="' + PURPLE + '" stroke-width="2"/>';
    s += B(200, 32, 'Đồ thị UV(t) ngày hè (giả sử)', 'Summer UV(t) graph (assumed)', 18, PURPLE);
    s += '<line x1="34" y1="114" x2="366" y2="114" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6,4" data-threshold="6"/>';
    s += F(348, 108, 'UV 6', RED, 18);
    s += '<polyline fill="none" stroke="' + ORANGE + '" stroke-width="3" points="' + poly + '"/>';
    pts.forEach(function (p) {
      var y = yOf(p.v);
      s += '<circle cx="' + p.x + '" cy="' + y + '" r="5" fill="' + (p.v >= 6 ? RED : GREEN) + '" data-uv="' + p.v + '"/>';
      s += F(p.x, y - 10, String(p.v), p.v >= 6 ? RED : INK, 18);
      s += F(p.x, 218, p.h, INK, 18);
    });
    return card(s, 256);
  })();

  /* Apply figure — neutral scenario facts (Rule 45: clear noon UV = 10 consistent with hook & widget) */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="224" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="52" rx="10" fill="' + FILL.purple + '"/>' +
    B(200, 34, 'Hồ sơ chuyến đi cuối tuần (giả sử)', 'Weekend trip readings (assumed)', 18, PURPLE) +
    B(200, 94, 'Trời quang 12h: UV = 10', 'Clear noon: UV = 10', 18, RED) +
    B(200, 144, 'Mây mỏng 12h: UV = 7', 'Thin clouds noon: UV = 7', 18, ORANGE) +
    B(200, 194, 'Cao nguyên mát 22 °C: UV = 9', 'Cool highland 22°C: UV = 9', 18, BLUE), 244);

  /* Summary concept map (480 x 620) — Rule 52: general only */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 42, 'ĐỒ THỊ UV & BẢO VỆ DA', 'UV GRAPHS & SKIN SAFETY', { size: 19, weight: 800, fill: '#4c1d95' });
    s += cell(10, 100, ORANGE) + B(122, 142, 'Đồ thị UV(t)', 'UV(t) graphs', 18, ORANGE) +
      B(122, 200, 'Đỉnh cao buổi trưa', 'Peaks around noon', 18, INK) +
      B(122, 256, 'Tìm khung giờ dịu', 'Find safer hours', 18, ORANGE);
    s += cell(245, 100, PURPLE) + B(357, 142, 'Thang WHO / EPA', 'WHO / EPA scale', 18, PURPLE) +
      B(357, 200, 'WHO: 3+ và 8+', 'WHO: 3+ and 8+', 18, INK) +
      B(357, 256, 'EPA: Cao từ 6–7', 'EPA: High 6–7', 18, PURPLE);
    s += cell(10, 322, BLUE) + B(122, 364, 'Quy tắc bóng', 'Shadow Rule', 18, BLUE) +
      B(122, 422, 'So bóng với người', 'Compare shadow', 18, INK) +
      B(122, 478, 'Ước lượng nhanh UV', 'Quick UV check', 18, BLUE);
    s += cell(245, 322, GREEN) + B(357, 364, 'Môi trường & bảo vệ', 'Setting & care', 18, GREEN) +
      B(357, 422, 'Bề mặt & độ cao', 'Surface & height', 18, INK) +
      B(357, 478, 'Biện pháp che chắn', 'Protection habits', 18, GREEN);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
      B(240, 572, 'Xem chỉ số UV trước khi ra ngoài trời!', 'Check the UV Index before going outside!', 18, PURPLE);
    return s + '</svg>';
  })();

  var kpGraph = card(B(200, 66, 'Đọc đồ thị UV(t) theo giờ trong ngày', 'Read hourly UV(t) graphs', 18, ORANGE) +
    B(200, 136, 'Chọn khung giờ hoạt động ngoài trời', 'Time outdoor trips safely', 18, INK), 210);
  var kpScale = card(B(200, 66, 'WHO: bảo vệ từ 3+, tăng cường từ 8+', 'WHO: protect 3+, extra at 8+', 18, PURPLE) +
    B(200, 136, 'US EPA: mức Cao 6–7 hạn chế nắng trưa', 'US EPA: High 6–7 limit midday sun', 18, INK), 210);
  var kpShadow = card(B(200, 66, 'Quy tắc bóng (US EPA)', 'Shadow Rule (US EPA)', 18, BLUE) +
    B(200, 136, 'So độ dài bóng với chiều cao người', 'Compare shadow to your height', 18, INK), 210);
  var kpCare = card(B(200, 66, 'Bảo vệ da và mắt đúng cách', 'Protect skin and eyes properly', 18, GREEN) +
    B(200, 136, 'Chọn biện pháp che theo môi trường', 'Match protection to local settings', 18, INK), 210);

  KL.registerLesson({
    id: 'b8-uv-index',
    version: 1,
    minutes: 20,
    summary: {
      vi: 'Đọc đồ thị chỉ số UV theo giờ và áp dụng quy tắc bóng để bảo vệ da, mắt khỏi tia cực tím?',
      en: 'How do hourly UV graphs and the Shadow Rule guide safe sun protection for skin and eyes?'
    },

    terms: [
      { vi: 'chỉ số UV (UVI)', en: 'UV Index (UVI)', note: { vi: 'thang đo quốc tế của WHO/WMO/UNEP biểu thị cường độ tia cực tím gây cháy nắng ở mặt đất', en: 'WHO/WMO/UNEP scale measuring sunburn-producing ultraviolet radiation at ground level' } },
      { vi: 'tia cực tím (UV)', en: 'ultraviolet (UV) radiation', note: { vi: 'bức xạ không nhìn thấy trong ánh nắng gây hại tế bào da và mắt khi cường độ cao', en: 'invisible solar radiation that can damage skin cells and eyes when intense' } },
      { vi: 'quy tắc bóng', en: 'Shadow Rule', note: { vi: 'mẹo thực hành của US EPA dùng sự so sánh giữa độ dài bóng trên mặt đất với chiều cao cơ thể để ước lượng nhanh cường độ tia UV', en: 'US EPA practical guide comparing ground shadow length against body height to estimate UV strength' } },
      { vi: 'sắc tố melanin', en: 'melanin pigment', note: { vi: 'sắc tố tự nhiên trong biểu bì giúp hấp thụ một phần tia UV nhưng không chặn được hoàn toàn tổn thương da', en: 'skin pigment in the epidermis that absorbs some UV but cannot block all UV damage' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Cách bảo vệ da khi chỉ số UV cao', en: 'Protecting skin when UV index is high' },
        url: 'https://www.youtube.com/watch?v=kEKOP7jpTrs' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Cảnh báo chỉ số tia cực tím UV cao', en: 'High ultraviolet index warning' },
        url: 'https://www.youtube.com/watch?v=5DBa60uonLE' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Đọc dự báo chỉ số tia cực tím hằng ngày', en: 'Reading daily UV index forecasts' },
        url: 'https://www.youtube.com/watch?v=uv2tuXWBTQ8' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chỉ số UV hoạt động thế nào và quy tắc bóng (tiếng Anh)', en: 'What is the UV index and shadow rule explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('what is UV index and shadow rule sun safety science') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tia UV tác động lên da và kem chống nắng (tiếng Anh)', en: 'How UV rays affect skin and how sunscreen works' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how UV rays affect skin melanin sunscreen science') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Hội khỏe của trường cần chọn giờ chạy tiếp sức ngoài sân không mái che: khung 8 giờ sáng bóng dài 2,4 m (UV = 2) hay khung 12 giờ trưa bóng chỉ 0,4 m (UV = 10, số liệu giả sử)?',
          en: 'Your school sports day must schedule an outdoor relay: 08:00 with a 2.4 m shadow (UV = 2) or 12:00 with a 0.4 m shadow (UV = 10, assumed)?'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'So sánh hai khung giờ hội khỏe giả sử: 8 giờ sáng bóng dài 2,4 m và UV 2; 12 giờ trưa bóng ngắn 0,4 m và UV 10.', en: 'Comparison of two assumed sports-day slots: 08:00 shadow 2.4 m, UV 2 versus 12:00 shadow 0.4 m, UV 10.' }
        },
        prompt: { vi: 'Ban tổ chức nên chọn khung giờ nào để bảo vệ da và mắt học sinh tốt nhất?', en: 'Which slot should organizers pick to best protect students’ skin and eyes?' },
        options: [
          { text: { vi: 'Chọn khung 8 giờ sáng khi bóng còn dài và chỉ số UV ở mức Thấp', en: 'Pick 08:00 when shadows are long and UV is Low' } },
          { text: { vi: 'Chọn khung 12 giờ trưa để sân sáng rõ nhất dù UV đang ở mức 10', en: 'Pick 12:00 for the brightest track even at UV 10' } },
          { text: { vi: 'Khung nào cũng như nhau miễn là các bạn uống đủ nước mát trước khi chạy', en: 'Either slot is equal as long as runners drink cold water' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Lựa chọn đúng là 8 giờ sáng!** Đọc đồ thị UV(t) và so độ dài bóng giúp ta chọn giờ vận động an toàn và biết khi nào cần che chắn chặt.',
          en: '**08:00 is the safer slot!** Reading hourly UV(t) graphs and shadow length tells us when outdoor activity is safe and when strict cover is needed.'
        }
      },

      explore: {
        intro: {
          vi: 'Đồ thị UV(t) đối xứng quanh 12 giờ trưa và bóng người cao 1,6 m (giả sử) đang ẩn dải màu WHO. Hãy thực hiện 2 nhiệm vụ bên dưới.',
          en: 'The symmetric assumed UV(t) graph and 1.6 m student shadow hide WHO color bands. Complete both tasks below.'
        },
        widget: 'b8-uv-index/uv-shadow-lab',
        tasks: [
          { id: 'pick-shadow-warn', auto: true, text: { vi: 'Bấm các mốc giờ trên đồ thị để tìm giờ có bóng trên sân NGẮN NHẤT trong ngày, rồi xem dải màu UV hiện ra.', en: 'Click hours on the graph to find the hour with the SHORTEST ground shadow of the day to reveal UV bands.' } },
          { id: 'pick-cover', auto: true, text: { vi: 'Lúc 12 giờ trưa (UV = 10), chọn mức bảo vệ da phù hợp cho hoạt động ngoài trời.', en: 'At 12:00 (UV = 10), select the matching sun protection level for outdoor activity.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đồ thị hàm số UV(t) biểu diễn biến thiên tia cực tím theo giờ, còn thang phân mức và bóng nắng giúp ta quyết định cách che chắn.',
            en: 'A UV(t) graph tracks how ultraviolet intensity shifts through the day, while risk bands and shadows guide protection.'
          } },
          { type: 'chain', title: { vi: 'Thang Chỉ số UV và bóng nắng theo giờ', en: 'UV Index Scale and Hourly Shadows' }, items: [
            { svg: picUvScale, alt: { vi: '5 mức chỉ số UV của WHO và US EPA: 1 đến 2 Thấp, 3 đến 5 Trung bình, 6 đến 7 Cao, 8 đến 10 Rất cao, từ 11 trở lên Cực cao.', en: 'Five WHO/EPA UV Index bands: 1–2 Low, 3–5 Moderate, 6–7 High, 8–10 Very High, 11+ Extreme.' },
              text: { vi: 'Thang **Chỉ số UV** chia bức xạ cực tím thành **5 bậc màu** từ Thấp đến Cực cao theo cường độ.', en: 'The **UV Index** divides solar UV into **5 color bands** from Low to Extreme by intensity.' } },
            { svg: picShadowRule, alt: { vi: 'Hình minh họa góc Mặt Trời và bóng trên sân vào sáng chiều so với giữa trưa.', en: 'Diagram of sun angle and ground shadow in morning/late afternoon versus midday.' },
              text: { vi: 'Khi Mặt Trời đổi góc cao trong ngày, **độ dài bóng** trên sân thay đổi theo và phản ánh mức tia UV.', en: 'As sun elevation changes through the day, **ground shadow length** shifts and reflects UV strength.' } }
          ] },
          { type: 'check', question: { id: 'b8uv-c1', type: 'mcq',
            prompt: { vi: 'Theo hướng dẫn của WHO (2002, cập nhật 2022), hai mốc UV nào đánh dấu "cần bảo vệ" và "cần bảo vệ tăng cường"?', en: 'Under WHO guidelines (2002, updated 2022), which two UV thresholds mark "protection required" and "extra protection"?' },
            options: [
              { text: { vi: 'WHO dùng mốc 1+ (cần bảo vệ) và 5+ (bảo vệ tăng cường)', en: 'WHO sets 1+ (protection) and 5+ (extra protection)' }, feedback: { vi: 'Mức 1–2 là Thấp, phần lớn mọi người hoạt động bình thường ngoài trời.', en: 'UV 1–2 is Low and generally safe for most people outdoors.' } },
              { text: { vi: 'WHO: 3+ cần bảo vệ, 8+ tăng cường; EPA: 6–7 là Cao', en: 'WHO: 3+ protect, 8+ extra; EPA: 6–7 High' }, correct: true, feedback: { vi: 'Chuẩn! WHO đặt mốc bảo vệ từ UV 3+ và tăng cường từ UV 8+; còn US EPA khuyên che kỹ và hạn chế nắng trưa từ mức Cao (6–7).', en: 'Spot on! WHO sets protection at UV 3+ and extra protection at UV 8+; US EPA adds strong midday cover starting at High (6–7).' } },
              { text: { vi: 'Chỉ từ mốc 11+ (Cực cao) trở lên mới cần bắt đầu che nắng', en: 'Protection only begins at 11+ (Extreme)' }, feedback: { vi: 'Đợi tới mức 11 là quá muộn; da đã dễ tổn thương từ mức 3+ và đặc biệt từ 6–10.', en: 'Waiting for 11 is too late; UV already harms skin from 3+ and rapidly at 6–10.' } },
              { text: { vi: 'WHO không đặt ngưỡng số nào vì tia UV không ảnh hưởng tới da', en: 'WHO sets no numeric thresholds because UV does not affect skin' }, feedback: { vi: 'Tia UV tác động trực tiếp lên da và mắt nên WHO quy định rõ các ngưỡng bảo vệ.', en: 'UV directly affects skin and eyes, so WHO publishes explicit protection thresholds.' } }
            ],
            explain: { vi: 'Theo WHO (2002/2022), cần bảo vệ da từ UV 3+ và bảo vệ tăng cường (tránh nắng trưa) từ UV 8+; còn US EPA khuyến cáo che kín và giảm nắng 10h–16h từ mức Cao (6–7).', en: 'WHO (2002/2022) advises protection from UV 3+ and extra protection from UV 8+; US EPA advises strong midday cover starting at High (6–7).' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo ngoài trời:** Không có điện thoại tra chỉ số UV, hãy quan sát bóng của mình trên mặt đất trước khi ở ngoài sân lâu.',
            en: '**Outdoor tip:** Without a UV app, inspect your ground shadow before spending a long time out in the sun.'
          } },
          { type: 'check', question: { id: 'b8uv-c2', type: 'mcq',
            prompt: { vi: 'Áp dụng quy tắc bóng của US EPA, dấu hiệu nào cho biết tia UV ngoài sân đang mạnh và cần tìm bóng râm?', en: 'Using the US EPA Shadow Rule, which sign shows outdoor UV is strong and you should seek shade?' },
            options: [
              { text: { vi: 'Bóng người trên mặt đất dài gấp đôi chiều cao cơ thể', en: 'Your ground shadow is twice as long as your height' }, feedback: { vi: 'Bóng rất dài xảy ra lúc sáng sớm hoặc chiều muộn khi Mặt Trời thấp và UV dịu hơn.', en: 'Long shadows occur in early morning or late afternoon when UV is lower.' } },
              { text: { vi: 'Bóng người trên mặt đất có màu nhạt do nắng dịu', en: 'Your ground shadow looks faint under gentle light' }, feedback: { vi: 'Quy tắc bóng so sánh chiều dài bóng với chiều cao cơ thể, không xét độ đậm nhạt.', en: 'The Shadow Rule compares shadow length to height, not how dark it looks.' } },
              { text: { vi: 'Bóng người trên mặt đất ngắn hơn chiều cao cơ thể mình', en: 'Your ground shadow is shorter than your own height' }, correct: true, feedback: { vi: 'Đúng! Khi Mặt Trời cao hơn 45°, bóng ngắn hơn chiều cao người và tia UV đi qua ít khí quyển hơn. Đây là gợi ý nhanh; vẫn cần xem chỉ số UV.', en: 'Right! With the sun above 45°, your shadow is shorter than you and UV passes through less air. It is a quick hint; still check the UV Index.' } },
              { text: { vi: 'Bóng người chỉ ngắn hơn đúng chiều dài đôi giày đang đi', en: 'Your shadow only counts when shorter than your shoe' }, feedback: { vi: 'Chỉ cần bóng ngắn hơn chiều cao cơ thể là tia UV đã mạnh rồi, không phải đợi nhỏ bằng đôi giày.', en: 'UV is already strong as soon as your shadow is shorter than your height.' } }
            ],
            explain: { vi: 'Theo US EPA, bóng ngắn hơn chiều cao cơ thể (Mặt Trời > 45°) là gợi ý tia UV đang mạnh, nên tìm bóng râm. Quy tắc bóng chỉ là gợi ý: mây, độ cao và mặt phản xạ cũng làm đổi UV, nên vẫn cần xem chỉ số UV.', en: 'Per the US EPA Shadow Rule, a shadow shorter than your height (sun > 45°) hints that UV is strong, so seek shade. It is only a hint: clouds, altitude and reflective ground also change UV, so still check the UV Index.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đồ thị UV theo giờ, thang WHO và US EPA, quy tắc bóng và phản xạ bề mặt cùng độ cao.', en: 'Four-box map: hourly UV graphs, WHO/EPA thresholds, Shadow Rule, and surface reflection plus altitude.' },
          caption: { vi: 'Kết hợp đọc đồ thị hàm số UV(t) với kiến thức bảo vệ da để hoạt động ngoài trời an toàn.', en: 'Pairing UV(t) function graphs with skin biology for safe outdoor time.' }
        },
        keyPoints: [
          { svg: kpGraph, alt: { vi: 'Đọc đồ thị hàm số UV theo giờ để chọn khung hoạt động ngoài trời.', en: 'Read hourly UV(t) graphs to choose safer outdoor times.' },
            text: { vi: 'Đọc đồ thị UV(t) chọn khung giờ dịu nắng.', en: 'Read UV(t) graphs for safer hours.' } },
          { svg: kpScale, alt: { vi: 'WHO dùng mốc 3+ và 8+; US EPA xếp 6 đến 7 là mức Cao.', en: 'WHO uses 3+ and 8+; US EPA rates 6–7 High.' },
            text: { vi: 'WHO: bảo vệ từ 3+, tăng cường 8+; EPA Cao 6–7.', en: 'WHO: protect 3+, extra 8+; EPA High 6–7.' } },
          { svg: kpShadow, alt: { vi: 'Quy tắc bóng US EPA so sánh độ dài bóng với chiều cao người.', en: 'US EPA Shadow Rule compares shadow length to height.' },
            text: { vi: 'Bóng ngắn hơn người: gợi ý UV mạnh.', en: 'Shadow shorter than you hints at strong UV.' } },
          { svg: kpCare, alt: { vi: 'Chọn biện pháp bảo vệ da và mắt phù hợp theo điều kiện môi trường.', en: 'Match skin and eye protection to local outdoor conditions.' },
            text: { vi: 'Chọn cách che da, mắt theo môi trường.', en: 'Match skin and eye cover to settings.' } }
        ],
        links: [
          { lesson: 'b8-skin-temperature', note: { vi: 'Bài Da và điều hòa thân nhiệt ôn lại cấu tạo da và cách cơ thể tỏa nhiệt.', en: 'Skin and thermoregulation reviews skin layers and heat regulation.' } },
          { lesson: 'm8-functions-graphs', note: { vi: 'Bài Hàm số và đồ thị ôn lại cách đọc tọa độ điểm và khoảng giá trị trên đồ thị.', en: 'Functions and graphs reviews reading coordinates and intervals on a graph.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b8uv-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: figConnect,
              alt: { vi: 'Đồ thị UV(t) ngày hè giả sử: 7h là 1, 9h là 4, 11h là 8, 13h là 9, 15h là 5, 17h là 2; đường đứt nét ở mức UV 6.', en: 'Assumed summer UV(t) graph: 7h=1, 9h=4, 11h=8, 13h=9, 15h=5, 17h=2, with dashed line at UV 6.' }
            },
            prompt: { vi: 'Nối bài Da và Đồ thị hàm số: đọc đồ thị UV(t) giả sử trên, khung giờ nào phù hợp nhất để lớp ra sân tập thể dục ít hại da nhất?', en: 'Linking Skin and Function Graphs: reading the assumed UV(t) graph above, which time is safest for outdoor PE?' },
            options: [
              { text: { vi: 'Khoảng từ 11 giờ đến 13 giờ trưa', en: 'Between 11:00 and 13:00 around midday' }, feedback: { vi: 'Trên đồ thị, đây là đỉnh Rất cao (8–9), da và mắt rất dễ tổn thương.', en: 'On the graph, that is the Very High peak (8–9), risking fast skin and eye harm.' } },
              { text: { vi: 'Lúc 7 giờ sáng hoặc 17 giờ chiều', en: 'At 07:00 in the morning or 17:00' }, correct: true, feedback: { vi: 'Đúng! Trên đồ thị, 7h (UV = 1) và 17h (UV = 2) nằm trong mức Thấp, an toàn nhất để tập thể dục.', en: 'Right! On the graph, 07:00 (UV 1) and 17:00 (UV 2) sit in the Low band, safest for PE.' } },
              { text: { vi: 'Đúng 13 giờ trưa vì đồ thị đang đi xuống', en: 'Right at 13:00 because the curve drops there' }, feedback: { vi: 'Tại 13 giờ, đường đồ thị đang đạt điểm cao nhất trong ngày (UV = 9).', en: 'At 13:00 the curve hits its highest point of the day (UV 9).' } },
              { text: { vi: 'Mọi mốc giờ từ 9 giờ đến 15 giờ đều ở mức Thấp', en: 'All hours from 09:00 to 15:00 stay Low' }, feedback: { vi: 'Từ 9 giờ đến 15 giờ, các điểm đều từ mức Trung bình trở lên (4 đến 9).', en: 'From 09:00 to 15:00 every point sits at Moderate or higher (4 to 9).' } }
            ],
            explain: { vi: 'Đọc đồ thị thấy 7 giờ (UV = 1) và 17 giờ (UV = 2) là hai mốc duy nhất thuộc mức Thấp, phù hợp nhất cho giờ thể dục ngoài trời.', en: 'Reading the graph shows 07:00 (UV 1) and 17:00 (UV 2) are the only Low-band points, safest for outdoor PE.' } },

          { id: 'b8uv-p2', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Giữa trưa ở bãi biển (UV = 10, giả sử), bạn Minh ngồi dưới một chiếc dù nhỏ trên bãi cát trắng khô mà không mặc áo dài tay hay bôi kem chống nắng. Vì sao da Minh vẫn có thể bị cháy nắng (theo WHO 2002)?', en: 'At midday on a bright beach (UV = 10, assumed), Minh sits under a small umbrella on dry white sand without sleeves or sunscreen. Why can his skin still burn (WHO 2002)?' },
            options: [
              { text: { vi: 'Vì cát khô (~15%) và bọt sóng (~25%) vẫn phản xạ tia UV từ dưới lên', en: 'Dry sand (~15%) and sea foam (~25%) reflect UV upward' }, correct: true, feedback: { vi: 'Chuẩn! Theo WHO (2002), cát khô phản xạ khoảng 15% và bọt biển khoảng 25% tia UV, nên dù nhỏ không chắn hết tia chiếu xiên và phản xạ.', en: 'Spot on! Per WHO (2002), dry sand reflects ~15% and sea foam ~25% of UV, so a small umbrella cannot block reflected or slanted rays.' } },
              { text: { vi: 'Vì vải dù hấp thụ nước biển rồi tự phát ra tia cực tím xuống da', en: 'Umbrella cloth absorbs seawater and emits UV downward' }, feedback: { vi: 'Vải dù không phát ra tia UV; nguyên nhân là tia UV từ Mặt Trời bị cát và mặt nước phản xạ từ dưới lên.', en: 'Umbrellas do not emit UV; sunlight reflects upward off sand and water.' } },
              { text: { vi: 'Vì gió biển thổi mang theo muối làm biến đổi ánh sáng thường thành UV', en: 'Sea breeze salt turns visible light into UV rays' }, feedback: { vi: 'Muối trong gió biển không biến ánh sáng nhìn thấy thành tia UV.', en: 'Sea salt does not convert visible light into UV radiation.' } },
              { text: { vi: 'Vì ngồi dưới dù khiến da mất sạch lớp sắc tố melanin chỉ sau 5 phút', en: 'Sitting under shade erases skin melanin in 5 minutes' }, feedback: { vi: 'Bóng râm không làm mất melanin; da vẫn nhận tia UV tán xạ từ bầu trời và phản xạ từ cát.', en: 'Shade does not erase melanin; skin still gets scattered sky UV and sand reflection.' } }
            ],
            explain: { vi: 'Theo WHO (2002), cát trắng khô phản xạ khoảng 15% tia UV và bọt sóng khoảng 25% (tuyết mới tới 80%), nên ngồi dưới dù nhỏ ở bãi biển vẫn cần kết hợp quần áo, kính và kem chống nắng.', en: 'WHO (2002) notes dry sand reflects ~15% of UV and sea foam ~25% (fresh snow up to 80%), so beach shade still needs clothing, sunglasses, and sunscreen.' } },

          { id: 'b8uv-p3', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khi lên thị trấn cao nguyên cao 1 500 m (trạm đo báo UV = 9, giả sử), vì sao bức xạ cực tím ở vùng núi cao mạnh hơn ở vùng thấp có cùng góc nắng (WHO 2002)?', en: 'At a 1,500 m highland town (station reads UV = 9, assumed), why is solar UV stronger at higher altitude for the same sun angle (WHO 2002)?' },
            options: [
              { text: { vi: 'Khí quyển phía trên mỏng hơn nên hấp thụ ít tia UV hơn', en: 'Thinner air overhead absorbs less incoming UV' }, correct: true, feedback: { vi: 'Chuẩn! Theo WHO (2002), càng lên cao lớp khí quyển càng mỏng, lọc bớt ít tia UV hơn nên vùng cao nguyên dễ đạt UV = 9 (Rất cao).', en: 'Spot on! Per WHO (2002), thinner atmosphere at altitude filters out less UV, so highlands easily reach UV 9 (Very High).' } },
              { text: { vi: 'Đỉnh cao nguyên nằm gần Mặt Trời hơn tới một nửa khoảng cách', en: 'Highland peaks sit halfway closer to the Sun in space' }, feedback: { vi: '1 500 m là cực nhỏ so với 150 triệu km tới Mặt Trời; nguyên nhân là lớp khí quyển lọc tia UV mỏng hơn.', en: '1,500 m is tiny compared to 150 million km to the Sun; thinner filtering atmosphere is the real cause.' } },
              { text: { vi: 'Rừng thông trên cao nguyên tự phát ra thêm tia cực tím vào buổi trưa', en: 'Highland pine forests emit extra ultraviolet rays at midday' }, feedback: { vi: 'Cây xanh hấp thụ ánh sáng và tạo bóng râm, không phát ra tia UV.', en: 'Trees absorb sunlight and create shade; they do not emit UV.' } },
              { text: { vi: 'Gió núi thổi mạnh nén tia cực tím từ khắp nơi dồn xuống mặt đất', en: 'Strong mountain winds compress UV rays down to the ground' }, feedback: { vi: 'Gió không làm đổi đường truyền của bức xạ điện từ như tia cực tím.', en: 'Wind does not bend or compress electromagnetic UV radiation.' } }
            ],
            explain: { vi: 'Theo WHO (2002), lên cao không khí loãng hơn và lớp khí quyển phía trên mỏng hơn nên hấp thụ ít tia UV hơn, khiến vùng cao nguyên đạt mức UV = 9 (Rất cao) cần che chắn kỹ.', en: 'Per WHO (2002), thinner atmosphere at altitude absorbs less UV radiation, pushing highland midday UV to 9 (Very High) and requiring strong cover.' } },

          { id: 'b8uv-p4', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Đi biển giữa trưa, Lan mua kính râm nhựa màu thật đen nhưng không có nhãn lọc tia UV (UV400) vì nghĩ "kính càng tối màu thì chắn tia UV càng tốt". Lan hiểu sai ở điểm nào?', en: 'For a midday beach trip, Lan buys very dark plastic sunglasses with no UV400 label, thinking "darker lenses always block more UV." What is her mistake?' },
            options: [
              { text: { vi: 'Màu tối không tự chắn UV mà còn làm giãn đồng tử', en: 'Dark tint alone misses UV and dilates pupils' }, correct: true, feedback: { vi: 'Chuẩn! Khả năng chắn tia UV nằm ở lớp lọc UV (UV400), không phải độ tối; kính tối không lọc UV làm đồng tử mở rộng khiến mắt nhận thêm UV.', en: 'Spot on! UV protection comes from a UV400 filter, not lens darkness; dark non-UV lenses dilate pupils and let more UV into the eyes.' } },
              { text: { vi: 'Kính râm chỉ dùng để che bụi gió, hoàn toàn không liên quan tới tia UV', en: 'Sunglasses only block wind and dust and never affect UV rays' }, feedback: { vi: 'Kính đạt chuẩn lọc UV400 giúp bảo vệ giác mạc và thủy tinh thể khỏi tia cực tím.', en: 'Certified UV400 sunglasses protect the cornea and lens from ultraviolet rays.' } },
              { text: { vi: 'Kính càng trong suốt không màu thì luôn chặn được 100% tia cực tím', en: 'Completely clear lenses always block 100% of ultraviolet rays' }, feedback: { vi: 'Cần có lớp phủ/vật liệu lọc UV đạt chuẩn (UV400), không đoán chỉ qua độ trong hay độ tối.', en: 'UV blocking requires a certified UV400 filter—you cannot judge it by tint alone.' } },
              { text: { vi: 'Mắt người có lớp da dày bên ngoài nên tia UV không bao giờ vào được', en: 'Human eyes have thick outer skin that UV rays cannot enter' }, feedback: { vi: 'Giác mạc và thủy tinh thể rất nhạy cảm với tia UV nên cần kính đạt chuẩn UV400 khi ra nắng.', en: 'The cornea and lens are very sensitive to UV and need UV400 protection outdoors.' } }
            ],
            explain: { vi: 'Độ tối của tròng kính không tự chặn tia UV; kính tối không có màng lọc UV400 làm đồng tử giãn to hơn, dễ gây hại mắt hơn. Cần chọn kính có nhãn chặn 99–100% UV (UV400) (WHO 2002).', en: 'Lens darkness alone does not block UV; dark non-UV lenses dilate pupils and increase eye exposure. Choose sunglasses labeled UV400 (99–100% UV block) (WHO 2002).' } },

          { id: 'b8uv-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Để cơ thể đủ vitamin D mà vẫn hạn chế tổn thương da và mắt do tia UV (theo WHO 2022 & NIH ODS 2024), cách nào khoa học và an toàn nhất?', en: 'To maintain healthy vitamin D while shielding skin and eyes from UV harm (WHO 2022 & NIH ODS 2024), which approach is safest?' },
            options: [
              { text: { vi: 'Phơi nắng trực tiếp suốt 2 giờ giữa trưa lúc UV đạt mức 10', en: 'Sunbathe directly for 2 midday hours at UV 10' }, feedback: { vi: 'Phơi nắng lâu lúc UV = 10 dễ gây cháy nắng, hại DNA tế bào da và tổn thương mắt.', en: 'Long exposure at UV 10 risks sunburn, skin DNA damage, and eye injury.' } },
              { text: { vi: 'Chỉ dựa vào nắng sáng sớm UV 1–2 vì tia UVB lúc đó mạnh nhất', en: 'Rely only on early UV 1–2 sun because UVB is strongest then' }, feedback: { vi: 'Lúc sáng sớm UV 1–2, tia UVB rất yếu nên da tạo được rất ít vitamin D.', en: 'Early morning UV 1–2 has very weak UVB, producing very little vitamin D.' } },
              { text: { vi: 'Ăn thực phẩm giàu vitamin D, che chắn khi UV cao', en: 'Get vitamin D from food and cover at high UV' }, correct: true, feedback: { vi: 'Đúng! Thực phẩm giàu vitamin D (hoặc bổ sung theo tư vấn y tế) giúp cơ thể đủ chất mà không phải phơi mình dưới tia UV gây hại.', en: 'Right! Vitamin D-rich foods (or guided supplements) meet body needs safely without risking UV skin and eye damage.' } },
              { text: { vi: 'Nhìn thẳng lên Mặt Trời buổi trưa để mắt hấp thụ thêm vitamin D', en: 'Stare straight at the midday Sun so eyes absorb vitamin D' }, feedback: { vi: 'Nhìn thẳng Mặt Trời gây tổn thương võng mạc nghiêm trọng; mắt không tổng hợp vitamin D.', en: 'Staring at the Sun severely damages retinas; eyes do not make vitamin D.' } }
            ],
            explain: { vi: 'Nắng sáng sớm UV 1–2 có tia UVB rất yếu nên tạo rất ít vitamin D, còn nắng trưa UV cao dễ hại da. Cách an toàn là dùng thực phẩm giàu vitamin D (cá béo, trứng, sữa bổ sung) và che chắn kỹ khi UV cao (WHO 2022; NIH ODS 2024).', en: 'Early UV 1–2 sun has very weak UVB and makes little vitamin D, while high midday UV harms skin. Prioritize vitamin D foods (fatty fish, eggs, fortified milk) and protect against high UV (WHO 2022; NIH ODS 2024).' } },

          { id: 'b8uv-p6', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Hùng có làn da ngăm khỏe khoắn nên bảo: "Da mình nhiều melanin nên đứng nắng trưa UV = 10 cũng chẳng bao giờ bị hại da." Vì sao Hùng sai?', en: 'Hung has darker skin and says: "My melanin protects me completely, so UV 10 at noon can never harm my skin." Why is he wrong?' },
            options: [
              { text: { vi: 'Vì da ngăm hoàn toàn không chứa sắc tố melanin nào cả', en: 'Because darker skin contains no melanin pigment at all' }, feedback: { vi: 'Da ngăm thực tế có nhiều sắc tố melanin hơn da sáng, nhưng vẫn không chặn hết 100% UV.', en: 'Darker skin does have more melanin, just not enough to block 100% of UV.' } },
              { text: { vi: 'Vì melanin chỉ cản nắng buổi sáng chứ không cản buổi trưa', en: 'Because melanin only blocks morning rays, not midday rays' }, feedback: { vi: 'Melanin hấp thụ một phần tia UV mọi lúc, nhưng cường độ UV cao vẫn vượt khả năng tự bảo vệ.', en: 'Melanin absorbs some UV anytime, yet intense UV still overwhelms natural defense.' } },
              { text: { vi: 'Vì melanin chỉ giảm một phần tia UV, không chặn hết hại da', en: 'Melanin lowers UV slightly but cannot stop all harm' }, correct: true, feedback: { vi: 'Chuẩn! Mọi tông da đều có thể bị tổn thương tế bào da, lão hóa sớm và hại mắt khi UV ở mức Rất cao.', en: 'Spot on! All skin tones can suffer cellular UV damage and eye injury when UV is Very High.' } },
              { text: { vi: 'Vì tia UV chỉ gây hại cho tóc chứ không ảnh hưởng tới tế bào da', en: 'Because UV only affects hair and never harms skin cells' }, feedback: { vi: 'Tia UV tác động trực tiếp vào tế bào da và mắt, cần được bảo vệ đúng cách.', en: 'UV directly damages skin cells and eyes, requiring proper protection.' } }
            ],
            explain: { vi: 'Sắc tố melanin giúp giảm phần nào nguy cơ cháy nắng nhưng không chặn hoàn toàn tia UV; mọi tông da vẫn cần che chắn khi UV cao.', en: 'Melanin lowers sunburn speed somewhat but cannot block all UV—every skin tone needs protection when UV is high.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Dùng số liệu chuyến đi cuối tuần (giả sử) ở trên để xử lí 3 tình huống bảo vệ da ngoài trời.',
          en: 'Use the assumed weekend trip readings above to solve 3 outdoor sun-safety situations.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Số liệu giả sử: trưa trời quang UV 10, trưa mây mỏng UV 7, cao nguyên mát 22 độ C UV 9.', en: 'Assumed readings: clear noon UV 10, thin-cloud noon UV 7, cool 22 °C highland UV 9.' }
        },
        questions: [
          { id: 'b8uv-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Lúc 12 giờ trưa trời kéo lớp mây mỏng, trạm đo báo UV = 7 (giả sử, so với UV = 10 khi trời quang). Theo thang US EPA, mức UV = 7 thuộc bậc nào và lớp nên làm gì?', en: 'At 12:00 under thin clouds, the station reads UV = 7 (assumed, vs UV 10 clear sky). On the US EPA scale, what band is UV 7 and what should the class do?' },
            options: [
              { text: { vi: 'Mức Cao: giảm nắng 10h–16h, che mũ kính áo', en: 'High: limit 10–16h sun, wear cover & gear' }, correct: true, feedback: { vi: 'Chuẩn! UV = 7 thuộc mức Cao (6–7 theo US EPA); mây mỏng vẫn cho phần lớn UV đi qua nên cần che kín và hạn chế ra nắng gắt.', en: 'Spot on! UV 7 is High (6–7 per US EPA); thin clouds still pass strong UV, so cover up and limit midday exposure.' } },
              { text: { vi: 'Mức Thấp: cứ chơi ngoài sân không cần đội mũ hay che chắn', en: 'Low: play outdoors freely without hat, sleeves, or sunscreen' }, feedback: { vi: 'Mức Thấp chỉ từ 1 đến 2; UV = 7 đã ở mức Cao cần bảo vệ da và mắt rõ rệt.', en: 'Low is only 1–2; UV 7 is High and requires solid skin and eye protection.' } },
              { text: { vi: 'Mức Trung bình: chỉ cần tìm bóng râm khi nhiệt độ vượt 38 °C', en: 'Moderate: only seek shade if air temperature exceeds 38 °C' }, feedback: { vi: 'Mức Trung bình là 3–5, và quyết định che nắng dựa vào chỉ số UV chứ không đợi 38 °C.', en: 'Moderate is 3–5, and sun protection depends on UV rather than a 38 °C air threshold.' } },
              { text: { vi: 'Mức Cực cao: phải hủy mọi hoạt động dù ở trong phòng có mái', en: 'Extreme: must cancel all activities even inside roofed rooms' }, feedback: { vi: 'Cực cao là 11+, còn hoạt động trong phòng có mái che vẫn an toàn trước tia UV trực tiếp.', en: 'Extreme is 11+, and indoor roofed rooms stay safe from direct solar UV.' } }
            ],
            explain: { vi: 'Chỉ số UV được đọc theo dải mức (không chia hai số UV cho nhau): UV = 7 nằm ở mức Cao (6–7 theo US EPA), cần hạn chế nắng 10h–16h và che đủ áo, mũ, kính, kem chống nắng.', en: 'Read UV Index by risk bands (do not divide two UV values): UV 7 is High (6–7 per US EPA), calling for shade between 10:00–16:00 plus protective clothing, hat, sunglasses, and sunscreen.' } },

          { id: 'b8uv-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi đi dã ngoại bãi biển từ 9 giờ đến 15 giờ và có xuống tắm biển, bạn Mai bôi kem chống nắng 1 lần lúc 8 giờ 30 rồi không bôi thêm vì nghĩ thế là đủ cả ngày. Mai nên chỉnh lại thế nào?', en: 'On a 09:00–15:00 beach trip with swimming, Mai applies sunscreen once at 08:30 thinking it lasts all day. How should she adjust?' },
            options: [
              { text: { vi: 'Bôi lại mỗi 2 giờ và sau khi bơi, kèm áo mũ kính', en: 'Reapply every 2 hours and after swimming, plus gear' }, correct: true, feedback: { vi: 'Đúng! Nước biển, mồ hôi và ma sát làm trôi lớp kem; theo WHO (2002/2022) cần bôi nhắc lại mỗi 2 giờ và che chắn vật lí.', en: 'Right! Water, sweat, and towel-drying wear sunscreen off—per WHO (2002/2022) reapply every ~2 hours and add clothing/shade.' } },
              { text: { vi: 'Chỉ cần bôi một lớp thật dày lúc 8 giờ 30 thì bơi xong vẫn còn nguyên', en: 'One thick coat at 08:30 stays completely intact even after swimming' }, feedback: { vi: 'Không có kem chống nắng nào giữ nguyên cả ngày sau khi bơi và đổ mồ hôi.', en: 'No sunscreen stays fully intact all day after swimming and sweating.' } },
              { text: { vi: 'Bôi kem chống nắng xong thì không bao giờ cần tìm bóng râm hay đội mũ', en: 'Once sunscreen is on, hats and shade are never needed anymore' }, feedback: { vi: 'Kem chống nắng là lớp bổ trợ; WHO (2002/2022) khuyên kết hợp bóng râm, quần áo dài, mũ rộng vành và kính lọc UV.', en: 'Sunscreen works best alongside shade, long clothing, wide hats, and UV sunglasses (WHO 2002/2022).' } },
              { text: { vi: 'Chỉ bôi kem vào lúc 18 giờ tối sau khi mặt trời đã lặn hẳn', en: 'Wait until 18:00 after sunset to put on sunscreen safely' }, feedback: { vi: 'Sau khi Mặt Trời lặn thì không còn tia UV nữa, bôi lúc đó không bảo vệ được ban ngày.', en: 'After sunset UV is zero, so applying then offers no daytime protection.' } }
            ],
            explain: { vi: 'WHO (2002, cập nhật 2022) khuyến nghị bôi nhắc lại kem chống nắng khoảng mỗi 2 giờ và sau khi bơi/đổ mồ hôi, đồng thời kết hợp bóng râm, áo dài tay, mũ rộng vành và kính râm lọc UV.', en: 'WHO (2002, updated 2022) advises reapplying sunscreen every ~2 hours and after swimming or sweating, combined with shade, protective clothing, a wide hat, and UV sunglasses.' } },

          { id: 'b8uv-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở vùng cao nguyên giữa trưa, nhiệt độ không khí chỉ 22 °C rất mát nhưng trạm đo báo UV = 9 (giả sử). Vì sao trời mát mà chỉ số UV vẫn ở mức Rất cao?', en: 'At noon in the cool highlands, air temperature is just 22 °C yet UV reads 9 (assumed). Why can UV be Very High in cool weather?' },
            options: [
              { text: { vi: 'Vì nhiệt độ mát làm Mặt Trời chiếu gần mặt đất hơn', en: 'Because cool air pulls the Sun physically closer to Earth' }, feedback: { vi: 'Khoảng cách tới Mặt Trời không đổi do nhiệt độ không khí địa phương.', en: 'Local air temperature does not change the distance to the Sun.' } },
              { text: { vi: 'Vì nhiệt độ là độ nóng khí, còn UV do góc nắng và độ cao', en: 'Air temperature and UV differ; high altitude raises UV' }, correct: true, feedback: { vi: 'Chuẩn! Lên cao không khí loãng hơn, ít hấp thụ tia cực tím hơn nên dù trời mát 22 °C, UV giữa trưa vẫn rất mạnh.', en: 'Spot on! Thinner highland air absorbs less UV, so midday UV stays very strong even at a cool 22 °C.' } },
              { text: { vi: 'Vì trạm đo bị lỗi, trời dưới 25 °C thì UV luôn bằng 1', en: 'The station is broken; below 25 °C UV is always 1' }, feedback: { vi: 'UV và nhiệt độ là hai đại lượng độc lập; ngay cả vùng núi mát vẫn có thể đạt UV 9–11.', en: 'UV and air temperature are independent; cool mountain areas often reach UV 9–11.' } },
              { text: { vi: 'Vì gió lạnh trên núi tạo ra tia cực tím bay xuống mặt đất', en: 'Because cold mountain wind generates ultraviolet radiation' }, feedback: { vi: 'Gió không tạo ra tia UV; tia UV đến từ Mặt Trời xuyên qua lớp khí quyển mỏng hơn ở vùng cao.', en: 'Wind does not emit UV; sunlight travels through thinner atmosphere at higher elevation.' } }
            ],
            explain: { vi: 'Nhiệt độ không khí và chỉ số UV là hai đại lượng khác nhau: ở vùng cao không khí loãng hơn, tia UV giữa trưa ít bị hấp thụ nên vẫn rất mạnh dù trời mát.', en: 'Air temperature and UV index are distinct: thinner atmosphere at altitude absorbs less midday UV, so UV stays high even when air feels cool.' } }
        ],
        mission: {
          vi: 'Trưa mai trước khi ra sân trường, con hãy đứng ngoài nắng 10 giây so độ dài bóng mình với chiều cao (quy tắc bóng) rồi mở ứng dụng thời tiết kiểm tra chỉ số UV tại nơi mình sống nhé.',
          en: 'Tomorrow at midday, compare your shadow length to your height (Shadow Rule) and check your local UV index in a weather app.'
        }
      },

      review: {
        cards: [
          { id: 'b8uv-r1', front: { vi: 'WHO (2002/2022) và US EPA đặt ngưỡng bảo vệ da trên thang UV như thế nào?', en: 'What UV protection thresholds do WHO (2002/2022) and US EPA set?' },
            back: { vi: 'WHO: cần bảo vệ từ UV 3+, bảo vệ tăng cường từ UV 8+; US EPA: mức Cao (6–7) đã khuyên che kín và hạn chế nắng 10h–16h.', en: 'WHO: protection at UV 3+, extra protection at UV 8+; US EPA: High (6–7) already advises cover and limiting 10 a.m.–4 p.m. sun.' } },
          { id: 'b8uv-r2', front: { vi: 'Quy tắc bóng (US EPA) giúp ước lượng nhanh cường độ tia UV ngoài trời thế nào?', en: 'How does the US EPA Shadow Rule estimate outdoor UV quickly?' },
            back: { vi: 'Bóng người ngắn hơn chiều cao cơ thể là gợi ý tia UV đang mạnh, nên tìm bóng râm/che chắn. Đây chỉ là gợi ý nhanh; vẫn xem chỉ số UV.', en: 'A shadow shorter than your height hints that UV is strong, so seek shade or cover. It is only a quick hint; still check the UV Index.' } },
          { id: 'b8uv-r3', front: { vi: 'Bãi cát biển, kính tối không lọc UV hay vùng cao mát 22 °C ảnh hưởng thế nào tới bảo vệ UV?', en: 'How do beach sand, non-UV dark sunglasses, or cool 22 °C highlands affect UV safety?' },
            back: { vi: 'Cát/bọt sóng phản xạ thêm UV (~15–25%), kính tối thiếu UV400 làm giãn đồng tử, và vùng cao không khí loãng hơn vẫn có UV rất cao (WHO 2002).', en: 'Sand/sea foam reflect ~15–25% UV, non-UV400 dark lenses dilate pupils, and thinner highland air keeps UV very high even in cool weather (WHO 2002).' } },
          { id: 'b8uv-r4', front: { vi: 'Người có làn da ngăm nhiều melanin có cần bảo vệ da khi UV cao không?', en: 'Do people with darker, melanin-rich skin still need sun protection at high UV?' },
            back: { vi: 'Có; melanin giảm tốc độ cháy nắng phần nào nhưng không chặn hết tổn thương tế bào da và mắt.', en: 'Yes; melanin slows sunburn slightly but does not prevent all skin and eye UV damage.' } },
          { id: 'b8uv-r5', front: { vi: 'Làm sao vừa bảo vệ da khỏi UV cao vừa đảm bảo đủ vitamin D?', en: 'How do you protect against high UV while maintaining healthy vitamin D?' },
            back: { vi: 'Bôi lại kem chống nắng mỗi 2 giờ và sau khi bơi, che chắn khi UV cao, và bổ sung vitamin D an toàn qua thực phẩm (cá béo, trứng, sữa).', en: 'Reapply sunscreen every ~2 hours and after swimming, cover up at high UV, and get vitamin D safely from foods (fish, eggs, fortified milk).' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
