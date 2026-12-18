/* b7-fish-tank - Bể cá cần bao nhiêu nước và khí (Liên môn KHTN 7 Trao đổi khí ở động vật x Toán 7 Hình hộp chữ nhật).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Dissolved oxygen decreases as water temperature increases: USGS (Water Science School - Dissolved Oxygen and Water).
 * Fish-per-liter rule (5 L/fish) is an assumed illustrative classroom rule (giả sử), not a universal law.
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

  /* Hook figure: Two 36-L tanks with different surface areas (18 dm2 vs 9 dm2) */
  var figHook = card(
    '<rect x="12" y="12" width="182" height="220" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(103, 38, 'Bể 1: 36 lít', 'Tank 1: 36 L', 18, GREEN) +
    '<rect x="28" y="96" width="150" height="58" rx="6" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    F(103, 132, '6 × 3 × 2 dm', BLUE, 18) +
    B(103, 182, 'Mặt thoáng 18 dm²', 'Surface 18 dm²', 18, GREEN) +
    '<rect x="206" y="12" width="182" height="220" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(297, 38, 'Bể 2: 36 lít', 'Tank 2: 36 L', 18, ORANGE) +
    '<rect x="257" y="72" width="80" height="86" rx="6" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    F(297, 122, '3×3×4', BLUE, 18) +
    B(297, 182, 'Mặt thoáng 9 dm²', 'Surface 9 dm²', 18, ORANGE), 244);

  /* Why chain 1: Water volume uses water height h, not tank wall height H */
  var picVol = card(
    '<rect x="12" y="10" width="376" height="100" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Thể tích nước (1 dm³ = 1 lít):', 'Water volume (1 dm³ = 1 L):', 18, BLUE) +
    F(200, 92, 'V = dài × rộng × mực nước', INK, 19) +
    '<rect x="12" y="120" width="376" height="108" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 148, 'Ví dụ: 5 × 3 × 3 = 45 dm³', 'Example: 5 × 3 × 3 = 45 dm³', 18, PURPLE) +
    B(200, 198, 'Không lấy chiều cao thành bể!', 'Use water depth, not rim!', 18, RED), 242);

  /* Why chain 2: Gas exchange via gills & water surface area */
  var picAir = card(
    '<rect x="12" y="10" width="376" height="100" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 40, 'O₂ hoà tan qua mặt thoáng:', 'O₂ dissolves at surface:', 18, GREEN) +
    F(200, 92, 'S = dài × rộng (dm²)', GREEN, 20) +
    '<rect x="12" y="120" width="376" height="108" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 148, 'Cá lấy O₂ hoà tan qua mang', 'Fish take dissolved O₂ via gills', 18, ORANGE) +
    B(200, 198, 'Nước ấm → O₂ hoà tan giảm', 'Warmer water → less O₂', 18, RED), 242);

  /* Connect figure: Tank 50 cm x 30 cm, wall 40 cm, water 30 cm */
  var picTank = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="34" y="34" width="196" height="128" rx="6" fill="#f8fafc" stroke="' + INK + '" stroke-width="2.6"/>' +
    '<rect x="36" y="68" width="192" height="92" rx="4" fill="' + FILL.blue + '"/>' +
    seg(36, 68, 228, 68, BLUE, 2.4, '6,4') +
    F(132, 122, '50 cm × 30 cm', BLUE, 18) +
    B(310, 62, 'Thành: 40 cm', 'Rim: 40 cm', 18, MUTED) +
    B(310, 126, 'Nước: 30 cm', 'Water: 30 cm', 18, BLUE) +
    B(200, 194, 'Đổi sang dm: 5 dm · 3 dm · 3 dm', 'In dm: 5 dm · 3 dm · 3 dm', 18, GREEN), 248);

  /* Apply figure: Classroom tank 80 cm x 50 cm, rim 45 cm, water 35 cm */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.4"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Bể cá của lớp (giả sử)', 'Class fish tank (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(230, 70, 230, 234, '#cbd5e1', 1.8) +
    B(121, 92, 'Đáy bể (dài × rộng)', 'Base (L × W)', 18, BLUE) + F(309, 105, '80 × 50 cm', BLUE, 19) +
    B(121, 146, 'Chiều cao thành bể', 'Tank wall height', 18, MUTED) + F(309, 159, '45 cm', MUTED, 19) +
    B(121, 200, 'Mực nước đang đổ', 'Water depth', 18, GREEN) + F(309, 213, '35 cm', GREEN, 19), 248);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'BỂ CÁ: THỂ TÍCH & KHÍ O₂', 'FISH TANK: VOLUME & O₂', { size: 20, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, BLUE) + B(122, 140, 'Thể tích nước', 'Water volume', 18, BLUE) +
      F(122, 206, 'V = l × w × h', INK, 20) +
      B(122, 252, '1 dm³ = 1 lít', '1 dm³ = 1 L', 18, GREEN);
    s += cell(245, 100, GREEN) + B(357, 140, 'Mặt thoáng khí', 'Water surface', 18, GREEN) +
      F(357, 206, 'S = l × w', INK, 20) +
      B(357, 252, 'O₂ vào qua mặt', 'O₂ enters top', 18, BLUE);
    s += cell(10, 322, ORANGE) + B(122, 362, 'Mang cá trao đổi', 'Fish gills', 18, ORANGE) +
      B(122, 418, 'Lấy O₂ hoà tan', 'Take dissolved O₂', 18, INK) +
      B(122, 474, 'Cần máy sục khí', 'Aerator helps', 18, BLUE);
    s += cell(245, 322, RED) + B(357, 362, 'Tránh thiếu khí', 'Avoid low O₂', 18, RED) +
      B(357, 418, 'Không nuôi quá dày', 'Don\'t overcrowd', 18, INK) +
      B(357, 474, 'Nước ấm ít O₂ hơn', 'Warm = less O₂', 18, RED);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(40, 569) + B(258, 572, 'Tính V theo mực nước, không thành!', 'Use water depth, not tank rim!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: keyPoint <= 14 words) */
  var kpVol = card(F(200, 68, 'V = l × w × h (dm³ = lít)', BLUE, 20) +
    B(200, 134, 'Dùng mực nước h, không dùng thành bể', 'Use water depth h, not rim height', 18, INK), 210);
  var kpSurf = card(B(200, 62, 'O₂ hoà tan qua mặt thoáng S = l × w', 'O₂ enters via surface S = l × w', 18, GREEN) +
    B(200, 134, 'Bể rộng mặt thoáng trao đổi khí tốt', 'Wider surface exchanges air better', 18, INK), 210);
  var kpGill = card(B(200, 62, 'Cá lấy oxygen hoà tan qua mang', 'Fish take dissolved O₂ via gills', 18, ORANGE) +
    B(200, 134, 'Không phải thở bằng uống nước', 'Not by swallowing water', 18, INK), 210);
  var kpWarm = card(B(200, 62, 'Nước ấm chứa ít O₂ hoà tan hơn', 'Warm water holds less dissolved O₂', 18, RED) +
    B(200, 134, 'Không nuôi quá dày, nên sục khí', 'Avoid crowding; aerate the water', 18, BLUE), 210);

  KL.registerLesson({
    id: 'b7-fish-tank',
    version: 1,
    minutes: 22,
    summary: {
      vi: 'Hai bể cá đều chứa 36 lít nước nhưng khác hình dạng: tính thể tích nước thế nào và vì sao bể rộng mặt lại tốt cho cá hơn?',
      en: 'Two fish tanks both hold 36 liters in different shapes: how do you compute water volume and why does a wider surface help fish breathe?'
    },

    terms: [
      { vi: 'trao đổi khí qua mang', en: 'gas exchange via gills', note: { vi: 'cá lấy oxygen hoà tan trong nước và thải CO₂ qua các phiến mang giàu mao mạch', en: 'fish absorb dissolved oxygen from water and release CO₂ through gills' } },
      { vi: 'thể tích nước (lít)', en: 'water volume (liters)', note: { vi: 'V = dài × rộng × mực nước; 1 dm³ = 1 000 cm³ = 1 lít', en: 'V = length × width × water depth; 1 dm³ = 1,000 cm³ = 1 liter' } },
      { vi: 'diện tích mặt thoáng', en: 'water surface area', note: { vi: 'S = dài × rộng, là nơi khí oxygen từ không khí hoà tan vào nước', en: 'S = length × width, where atmospheric oxygen dissolves into water' } },
      { vi: 'oxygen hoà tan', en: 'dissolved oxygen', note: { vi: 'lượng O₂ tan trong nước; giảm khi nhiệt độ nước tăng (USGS)', en: 'O₂ dissolved in water; decreases as water temperature rises (USGS)' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Trao đổi khí qua mang cá KHTN 7 (Trạng)', en: 'Gas exchange in fish gills Science 7' },
        url: 'https://www.youtube.com/watch?v=wgEpMxem0HM' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Mô phỏng quá trình cá lấy oxygen qua mang', en: 'Simulation of how fish take oxygen via gills' },
        url: 'https://www.youtube.com/watch?v=nXbLWhq3OxY' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Bài 36 Hình hộp chữ nhật Toán 7 KNTT', en: 'Lesson 36 Rectangular prism Maths 7 KNTT' },
        url: 'https://www.youtube.com/watch?v=KjTq2mOwQNk' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cá hô hấp dưới nước qua mang thế nào? (tiếng Anh)', en: 'How do fish breathe underwater gills oxygen' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how do fish breathe underwater gills dissolved oxygen') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thể tích hình hộp chữ nhật đổi sang lít (tiếng Anh)', en: 'Volume of a rectangular prism fish tank liters Grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('volume of rectangular prism fish tank liters grade 7') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Hai bể cá đều chứa đúng 36 lít nước: Bể 1 rộng mặt (`6 dm × 3 dm`, mực nước `2 dm`, mặt thoáng `18 dm²`); Bể 2 hẹp nhưng sâu (`3 dm × 3 dm`, mực nước `4 dm`, mặt thoáng `9 dm²`).',
          en: 'Two tanks both hold 36 L: Tank 1 is wide (`6 × 3 dm`, depth `2 dm`, surface `18 dm²`); Tank 2 is narrow and deep (`3 × 3 dm`, depth `4 dm`, surface `9 dm²`).'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Bể 1 rộng mặt thoáng 18 dm² và Bể 2 sâu hẹp mặt thoáng 9 dm², cùng chứa 36 lít nước.', en: 'Tank 1 (18 dm² surface) and Tank 2 (9 dm² surface), both holding 36 L.' }
        },
        prompt: { vi: 'Khi chưa có máy sục khí, bể nào giúp oxygen từ không khí hoà tan vào nước tốt hơn?', en: 'Without an air pump, which tank lets atmospheric oxygen dissolve into the water better?' },
        options: [
          { text: { vi: 'Bể 1 vì mặt thoáng rộng gấp đôi', en: 'Tank 1 with twice the surface area' } },
          { text: { vi: 'Bể 2 vì mực nước sâu gấp đôi', en: 'Tank 2 because water is twice as deep' } },
          { text: { vi: 'Như nhau vì cùng chứa 36 lít nước', en: 'Same because both hold 36 liters' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Bể 1!** Oxygen từ không khí đi vào nước qua **mặt thoáng** (`S = dài × rộng`). Dù cùng 36 lít nước, Bể 1 có diện tích mặt thoáng `18 dm²` gấp đôi Bể 2 (`9 dm²`) nên trao đổi khí tốt hơn.',
          en: '**Tank 1!** Oxygen enters water across the **surface** (`S = length × width`). Even with the same 36 L, Tank 1 has double the surface area (`18` vs `9 dm²`).'
        }
      },

      explore: {
        intro: {
          vi: 'Chỉnh chiều dài, chiều rộng và mực nước (dm) để tính thể tích nước (lít), diện tích mặt thoáng (dm²) và số cá tối đa theo quy tắc giả sử 5 lít/con.',
          en: 'Adjust length, width, and water depth (dm) to compute liters, surface area (dm²), and max fish under the assumed 5 L/fish rule.'
        },
        widget: 'b7-fish-tank/tank-lab',
        tasks: [
          { id: 'set-45l', auto: true, text: { vi: 'Chỉnh bể dài 5 dm, rộng 3 dm, mực nước 3 dm để thấy 45 lít.', en: 'Set length 5 dm, width 3 dm, depth 3 dm to get 45 L.' } },
          { id: 'widen-surface', auto: true, text: { vi: 'Tăng chiều dài lên 6 dm để quan sát diện tích mặt thoáng tăng theo.', en: 'Increase length to 6 dm to watch surface area grow.' } },
          { id: 'check-vol', auto: true, text: { vi: 'Trả lời đúng thể tích nước của bể 5 × 3 × 3 dm.', en: 'Answer the water volume of a 5 × 3 × 3 dm tank.' } },
          { id: 'check-surf', auto: true, text: { vi: 'Chọn đúng bể 36 lít có mặt thoáng lớn hơn.', en: 'Pick the 36 L tank with the larger surface area.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Hình hộp chữ nhật cho ta **thể tích nước** (`V = l × w × h`) và **mặt thoáng** (`S = l × w`) cho cá.',
            en: 'Cuboid geometry gives **water volume** (`V = l × w × h`) and **surface area** (`S = l × w`) for fish.'
          } },
          { type: 'chain', title: { vi: 'Thể tích nước, mặt thoáng và mang cá', en: 'Water volume, surface area & fish gills' }, items: [
            { svg: picVol, alt: { vi: 'Thể tích nước V = dài × rộng × mực nước (1 dm³ = 1 lít), không dùng chiều cao thành bể.', en: 'Water volume V = length × width × water depth (1 dm³ = 1 L), not tank rim.' },
              text: { vi: 'Đổi kích thước sang `dm` (1 dm = 10 cm) rồi nhân với **mực nước** `h` để ra lít.', en: 'Convert dimensions to `dm` and multiply by **water depth** `h` to get liters.' } },
            { svg: picAir, alt: { vi: 'O₂ hoà tan qua mặt thoáng S = dài × rộng; cá lấy O₂ qua mang; nước ấm chứa ít O₂ hơn.', en: 'O₂ enters via surface S = l × w; fish breathe via gills; warm water holds less O₂.' },
              text: { vi: 'Cá lấy **oxygen hoà tan qua mang**; mặt thoáng rộng và máy sục khí giúp thêm O₂.', en: 'Fish absorb **dissolved O₂ via gills**; wider surface and aerators add O₂.' } }
          ] },
          { type: 'check', question: { id: 'b7ft-c1', type: 'mcq',
            prompt: { vi: 'Cá sống trong bể nước trao đổi khí oxygen bằng cơ chế nào?', en: 'How do fish in an aquarium obtain oxygen?' },
            options: [
              { text: { vi: 'Nước chảy qua mang lấy O₂ hoà tan', en: 'Water flows over gills for O₂' }, correct: true, feedback: { vi: 'Chuẩn! Nước vào miệng, đi qua các phiến mang giàu mao mạch để trao đổi O₂ và CO₂.', en: 'Right! Water enters the mouth and passes over gill filaments to exchange gases.' } },
              { text: { vi: 'Cá uống nước vào dạ dày để thở', en: 'Fish swallow water to breathe' }, feedback: { vi: 'Cá không thở bằng dạ dày; nước đi qua mang rồi thoát ra ngoài qua nắp mang.', en: 'Fish do not breathe with their stomach; water exits past the gills.' } },
              { text: { vi: 'Cá tự tách phân tử nước H₂O ra O₂', en: 'Fish split H₂O molecules into O₂' }, feedback: { vi: 'Mang cá chỉ hấp thụ khí oxygen hoà tan sẵn trong nước, không tách H₂O.', en: 'Gills absorb dissolved O₂ gas, they do not split H₂O molecules.' } },
              { text: { vi: 'Cá không cần khí oxygen để sống', en: 'Fish need no oxygen to survive' }, feedback: { vi: 'Mọi động vật như cá đều cần oxygen cho hô hấp tế bào.', en: 'Fish need dissolved oxygen for cellular respiration.' } }
            ],
            explain: { vi: 'Cá hô hấp bằng mang: lấy oxygen hoà tan từ dòng nước chảy qua các phiến mang.', en: 'Fish breathe via gills, taking dissolved oxygen from water flowing over them.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Nước ấm ít khí hơn:** Theo *USGS*, khi nhiệt độ nước tăng, lượng **oxygen hoà tan giảm**. Quy tắc "5 lít nước cho 1 con cá nhỏ" trong bài chỉ là **giả sử minh hoạ** để tính toán.',
            en: '**Warm water holds less O₂:** Per *USGS*, warmer water dissolves **less oxygen**. The "5 L per small fish" rule here is only an **assumed classroom rule**.'
          } },
          { type: 'check', question: { id: 'b7ft-c2', type: 'mcq',
            prompt: { vi: 'Khi trời nắng nóng làm nhiệt độ nước bể cá tăng lên, lượng oxygen hoà tan trong nước thay đổi thế nào?', en: 'When hot weather warms the fish tank water, what happens to its dissolved oxygen?' },
            options: [
              { text: { vi: 'Giảm xuống khi nước ấm lên', en: 'Decreases as water warms' }, correct: true, feedback: { vi: 'Đúng! Nước ấm hoà tan ít khí oxygen hơn nước mát (USGS), cá dễ thiếu khí.', en: 'Right! Warm water holds less dissolved O₂ than cool water (USGS).' } },
              { text: { vi: 'Tăng gấp đôi nhờ ánh nắng mặt trời', en: 'Doubles because of warm bright sunlight' }, feedback: { vi: 'Ngược lại, độ tan của khí oxygen trong nước giảm khi nhiệt độ tăng.', en: 'On the contrary, oxygen solubility drops as temperature rises.' } },
              { text: { vi: 'Giữ nguyên không đổi ở mọi nhiệt độ', en: 'Stays completely unchanged at any temp' }, feedback: { vi: 'Nhiệt độ ảnh hưởng trực tiếp tới lượng oxygen hoà tan trong nước.', en: 'Temperature directly affects how much oxygen dissolves in water.' } },
              { text: { vi: 'Biến mất hoàn toàn ở 30 °C', en: 'Vanishes completely at 30 °C' }, feedback: { vi: 'Lượng O₂ giảm chứ không bằng 0 ở 30 °C.', en: 'Dissolved O₂ decreases, it does not drop to zero at 30 °C.' } }
            ],
            explain: { vi: 'Khi nhiệt độ nước tăng, lượng oxygen hoà tan giảm xuống nên cần tránh nắng gắt và tăng sục khí.', en: 'Warmer water holds less dissolved oxygen, making aeration more important.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: thể tích nước V = l×w×h, mặt thoáng S = l×w, mang cá lấy O₂ hoà tan, tránh nuôi quá dày và nước nóng.', en: 'Four-box map: water volume V = l×w×h, surface S = l×w, fish gills take dissolved O₂, avoid crowding and overheating.' },
          caption: { vi: 'Tóm tắt thể tích bể cá hình hộp chữ nhật và trao đổi khí ở cá.', en: 'Summary of fish tank cuboid geometry and gas exchange.' }
        },
        keyPoints: [
          { svg: kpVol, alt: { vi: 'V = dài × rộng × mực nước (1 dm³ = 1 lít).', en: 'V = length × width × water depth (1 dm³ = 1 L).' },
            text: { vi: 'Dùng mực nước h tính V = l × w × h.', en: 'Use water depth h for V = l × w × h.' } },
          { svg: kpSurf, alt: { vi: 'Oxygen hoà tan qua mặt thoáng S = l × w.', en: 'Oxygen dissolves through surface area S = l × w.' },
            text: { vi: 'Oxygen hoà tan qua mặt thoáng S = l × w.', en: 'Oxygen enters via surface S = l × w.' } },
          { svg: kpGill, alt: { vi: 'Cá lấy oxygen hoà tan trong nước qua mang.', en: 'Fish absorb dissolved oxygen via gills.' },
            text: { vi: 'Cá lấy oxygen hoà tan trong nước qua mang.', en: 'Fish take dissolved oxygen via gills.' } },
          { svg: kpWarm, alt: { vi: 'Nước ấm chứa ít oxygen hơn; không nuôi cá quá dày.', en: 'Warm water holds less oxygen; avoid overcrowding.' },
            text: { vi: 'Nước ấm ít O₂ hơn; tránh nuôi quá dày.', en: 'Warm water holds less O₂; avoid crowding.' } }
        ],
        links: [
          { lesson: 'b7-animal-exchange', note: { vi: 'Bài Trao đổi khí ở động vật giải thích cấu tạo mang cá và cơ chế lấy O₂ hoà tan.', en: 'Gas exchange in animals explains how fish gills absorb dissolved oxygen.' } },
          { lesson: 'm7-prisms', note: { vi: 'Bài Hình hộp chữ nhật cung cấp công thức thể tích V = l × w × h và đổi đơn vị lít.', en: 'Cuboids provides volume V = l × w × h and dm³-to-liter conversion.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b7ft-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picTank,
              alt: { vi: 'Bể cá đáy 50 cm × 30 cm, thành cao 40 cm, mực nước cao 30 cm.', en: 'Fish tank base 50 cm × 30 cm, rim 40 cm, water depth 30 cm.' }
            },
            prompt: { vi: 'Nhìn bể cá trên hình (đáy 50 cm × 30 cm, thành cao 40 cm, mực nước 30 cm). Thể tích nước và diện tích mặt thoáng lần lượt là:', en: 'From the tank above (50 × 30 cm base, 40 cm rim, 30 cm water), what are water volume and surface area?' },
            options: [
              { text: { vi: '45 lít và 15 dm²', en: '45 L and 15 dm²' }, correct: true, feedback: { vi: 'Chuẩn! Đổi ra dm: 5 × 3 × 3 = 45 lít; mặt thoáng 5 × 3 = 15 dm².', en: 'Right! In dm: 5 × 3 × 3 = 45 L; surface 5 × 3 = 15 dm².' } },
              { text: { vi: '60 lít và 15 dm²', en: '60 L and 15 dm²' }, feedback: { vi: '60 lít là thể tích cả bể (nhân thành 4 dm); mực nước chỉ 3 dm nên V = 45 lít.', en: '60 L uses the 4 dm rim; water depth is 3 dm, so V = 45 L.' } },
              { text: { vi: '45 lít và 20 dm²', en: '45 L and 20 dm²' }, feedback: { vi: '20 dm² là 5 × 4 (mặt bên); mặt thoáng là đáy 5 × 3 = 15 dm².', en: '20 dm² is a side wall; top surface is 5 × 3 = 15 dm².' } },
              { text: { vi: '450 lít và 150 dm²', en: '450 L and 150 dm²' }, feedback: { vi: 'Đổi sai đơn vị: 50 cm = 5 dm, 30 cm = 3 dm.', en: 'Unit conversion error: 50 cm = 5 dm and 30 cm = 3 dm.' } }
            ],
            explain: { vi: 'Đổi sang dm: l = 5, w = 3, h = 3 → V = 5 × 3 × 3 = 45 lít; S = 5 × 3 = 15 dm².', en: 'In dm: V = 5 × 3 × 3 = 45 L and S = 5 × 3 = 15 dm².' } },

          { id: 'b7ft-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một bể cá hình hộp chữ nhật có đáy dài 60 cm, rộng 30 cm và mực nước cao 30 cm. Bể chứa bao nhiêu lít nước?', en: 'A rectangular fish tank has base 60 cm × 30 cm and water depth 30 cm. How many liters of water does it hold?' },
            answer: 54, tolerance: 0, unit: { vi: 'lít', en: 'L' },
            commonErrors: [
              { value: 54000, feedback: { vi: '54 000 là cm³; đổi sang lít (dm³) bằng cách chia 1 000 → 54 lít.', en: '54,000 is in cm³; divide by 1,000 to get 54 L.' } }
            ],
            wrongFeedback: { vi: 'Đổi sang dm: 6 × 3 × 3 = 54 dm³ = 54 lít.', en: 'Convert to dm: 6 × 3 × 3 = 54 L.' },
            explain: { vi: '6 dm × 3 dm × 3 dm = 54 dm³ = 54 lít.', en: '6 × 3 × 3 = 54 dm³ = 54 L.' } },

          { id: 'b7ft-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bể cá dài 5 dm, rộng 3 dm, thành bể cao 4 dm nhưng chỉ đổ nước cao 3 dm. Minh tính thể tích nước: V = 5 × 3 × 4 = 60 lít. Minh sai ở đâu?', en: 'A tank is 5 dm × 3 dm with a 4 dm rim, filled to 3 dm water depth. Minh writes V = 5 × 3 × 4 = 60 L. What is the mistake?' },
            options: [
              { text: { vi: 'Nhân thành bể thay mực nước', en: 'Used rim height, not water depth' }, correct: true, feedback: { vi: 'Chính xác! Phần 1 dm phía trên là không khí; thể tích nước là 5 × 3 × 3 = 45 lít.', en: 'Exact! The top 1 dm is air; water volume is 5 × 3 × 3 = 45 L.' } },
              { text: { vi: 'Thực hiện sai phép nhân 5 × 3 × 4', en: 'Made an error multiplying 5 × 3 × 4' }, feedback: { vi: '5 × 3 × 4 = 60 đúng phép nhân, nhưng dùng nhầm chiều cao thành bể.', en: '5 × 3 × 4 = 60 is fine arithmetic, just the wrong height.' } },
              { text: { vi: 'Quên chia kết quả thể tích cho 1 000', en: 'Forgot to divide the volume by 1,000' }, feedback: { vi: 'Kích thước đã cho sẵn bằng dm nên dm³ bằng đúng lít, không chia 1 000.', en: 'Dimensions are already in dm, so dm³ equals liters directly.' } },
              { text: { vi: 'Phải cộng 5 + 3 + 3 thay vì nhân', en: 'Should add 5 + 3 + 3 instead' }, feedback: { vi: 'Thể tích hình hộp chữ nhật là tích ba kích thước, không phải tổng.', en: 'Volume of a cuboid is the product of its three dimensions.' } }
            ],
            explain: { vi: 'Phải nhân với mực nước thực tế (3 dm), không nhân với chiều cao thành bể (4 dm): V = 45 lít.', en: 'Use actual water depth (3 dm) instead of tank height (4 dm): V = 45 L.' } },

          { id: 'b7ft-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo quy tắc giả sử của bài (mỗi con cá nhỏ cần 5 lít nước), bể chứa 45 lít nước nuôi tối đa mấy con cá?', en: 'Under the assumed rule (5 L per small fish), how many fish at most can a 45 L tank hold?' },
            answer: 9, tolerance: 0, unit: { vi: 'con', en: 'fish' },
            commonErrors: [
              { value: 225, feedback: { vi: 'Chia 45 ÷ 5 = 9 con cá, không nhân 45 × 5.', en: 'Divide 45 ÷ 5 = 9 fish, do not multiply.' } }
            ],
            wrongFeedback: { vi: 'Lấy 45 chia 5.', en: 'Divide 45 by 5.' },
            explain: { vi: '45 ÷ 5 = 9 (con cá, theo quy tắc giả sử 5 lít/con).', en: '45 ÷ 5 = 9 fish (under the assumed 5 L/fish rule).' } },

          { id: 'b7ft-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu thả quá nhiều cá (ví dụ 30 con) vào bể 45 lít và tắt máy sục khí, điều gì dễ xảy ra nhất?', en: 'If someone puts 30 fish into a 45 L tank and turns off the air pump, what is most likely?' },
            options: [
              { text: { vi: 'Thiếu O₂ hoà tan, cá ngoi đớp khí', en: 'Low dissolved O₂, fish gasp at top' }, correct: true, feedback: { vi: 'Đúng! Quá nhiều cá tiêu thụ O₂ nhanh hơn tốc độ hoà tan qua mặt thoáng.', en: 'Right! Too many fish use up O₂ faster than surface diffusion can replace it.' } },
              { text: { vi: 'Mặt thoáng bể tự mở rộng thêm', en: 'Water surface expands on its own' }, feedback: { vi: 'Kích thước bể cố định nên mặt thoáng không tự tăng được.', en: 'Tank dimensions are fixed, so surface area cannot grow.' } },
              { text: { vi: 'Cá ngừng hô hấp để tiết kiệm khí', en: 'Fish stop breathing to save oxygen' }, feedback: { vi: 'Cá phải hô hấp liên tục; thiếu O₂ kéo dài sẽ nguy hiểm cho cá.', en: 'Fish must breathe continuously; low oxygen endangers them.' } },
              { text: { vi: 'Nước tự sinh ra thêm nhiều oxygen', en: 'Water creates extra oxygen itself' }, feedback: { vi: 'Nước không tự sinh O₂; O₂ đến từ không khí qua mặt thoáng, sục khí hoặc cây thuỷ sinh có ánh sáng.', en: 'Water cannot create O₂; it comes from air diffusion, aerators, or lit aquatic plants.' } }
            ],
            explain: { vi: 'Nuôi quá dày và không sục khí làm O₂ hoà tan giảm nhanh, cá phải nổi đầu đớp khí và dễ ngạt.', en: 'Overcrowding without aeration depletes dissolved O₂, forcing fish to gasp at the surface.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát kích thước giả sử bể cá của lớp trên hình (đáy 80 cm × 50 cm, thành cao 45 cm, mực nước 35 cm) và trả lời 3 câu hỏi.',
          en: 'Read the assumed classroom fish tank specs above (80 × 50 cm base, 45 cm rim, 35 cm water) and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bể cá của lớp (giả sử): đáy 80 × 50 cm, thành bể 45 cm, mực nước 35 cm.', en: 'Assumed class tank: base 80 × 50 cm, rim 45 cm, water depth 35 cm.' }
        },
        questions: [
          { id: 'b7ft-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Tính thể tích nước (lít) trong bể cá của lớp theo kích thước trên hình.', en: 'Calculate the water volume (liters) in the classroom fish tank above.' },
            answer: 140, tolerance: 0, unit: { vi: 'lít', en: 'L' },
            commonErrors: [
              { value: 180, feedback: { vi: '180 lít là dùng chiều cao thành bể 4,5 dm; hãy dùng mực nước 3,5 dm: 8 × 5 × 3,5 = 140 lít.', en: '180 L uses the 4.5 dm rim; use 3.5 dm water depth: 8 × 5 × 3.5 = 140 L.' } },
              { value: 140000, feedback: { vi: '140 000 là cm³; chia 1 000 để đổi sang lít → 140 lít.', en: '140,000 is cm³; divide by 1,000 to get 140 L.' } }
            ],
            wrongFeedback: { vi: 'Đổi sang dm: 8 × 5 × 3,5 = 140 lít.', en: 'Convert to dm: 8 × 5 × 3.5 = 140 L.' },
            explain: { vi: '8 dm × 5 dm × 3,5 dm = 140 dm³ = 140 lít.', en: '8 × 5 × 3.5 = 140 L.' } },

          { id: 'b7ft-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Tính diện tích mặt thoáng của nước trong bể cá trên theo đơn vị dm².', en: 'Calculate the water surface area of this tank in dm².' },
            answer: 40, tolerance: 0, unit: { vi: 'dm²', en: 'dm²' },
            commonErrors: [
              { value: 4000, feedback: { vi: '4 000 là cm²; đổi sang dm² (chia 100) hoặc nhân 8 dm × 5 dm = 40 dm².', en: '4,000 is cm²; 8 dm × 5 dm = 40 dm².' } }
            ],
            wrongFeedback: { vi: 'Đổi 80 cm = 8 dm, 50 cm = 5 dm rồi tính 8 × 5.', en: 'Multiply 8 dm × 5 dm.' },
            explain: { vi: 'S = 8 dm × 5 dm = 40 dm².', en: 'S = 8 × 5 = 40 dm².' } },

          { id: 'b7ft-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao người nuôi cá thường lắp thêm máy sục khí tạo bọt liên tục trong bể?', en: 'Why do aquarium keepers often run an air pump that makes continuous bubbles?' },
            options: [
              { text: { vi: 'Tăng hoà tan khí O₂ vào nước', en: 'Boosts oxygen dissolving in water' }, correct: true, feedback: { vi: 'Chuẩn! Bọt khí làm mặt nước chuyển động liên tục, giúp oxygen từ không khí hoà tan nhanh hơn.', en: 'Right! Surface movement speeds up oxygen dissolving from the air.' } },
              { text: { vi: 'Để tăng thêm 10 lít nước cho bể cá', en: 'To add 10 extra liters into the tank' }, feedback: { vi: 'Máy sục khí bơm không khí chứ không thêm nước.', en: 'An air pump moves air, it does not add water.' } },
              { text: { vi: 'Để làm nước trong bể ấm nhanh hơn', en: 'To warm the aquarium water up faster' }, feedback: { vi: 'Nước nóng còn chứa ít oxygen hơn; máy sục khí dùng để trao đổi khí.', en: 'Warmer water holds less oxygen; aerators boost gas exchange.' } },
              { text: { vi: 'Để cá không cần dùng mang nữa', en: 'So fish no longer need their gills' }, feedback: { vi: 'Cá vẫn hô hấp bằng mang; máy sục khí giúp nước giàu O₂ hoà tan hơn.', en: 'Fish still use their gills; aeration supplies more dissolved O₂.' } }
            ],
            explain: { vi: 'Máy sục khí làm xáo trộn mặt nước và tăng tiếp xúc không khí – nước, giúp tăng lượng O₂ hoà tan.', en: 'Air pumps agitate the water surface, increasing dissolved oxygen transfer.' } }
        ],
        mission: {
          vi: 'Nếu nhà hoặc lớp có bể cá (hoặc một hộp chữ nhật đựng nước), con thử đo chiều dài, chiều rộng và mực nước bằng cm, đổi sang dm rồi tính xem đang chứa bao nhiêu lít nước.',
          en: 'Measure a fish tank or rectangular water container at home in cm, convert to dm, and calculate its water volume in liters.'
        }
      },

      review: {
        cards: [
          { id: 'b7ft-r1', front: { vi: 'Công thức tính thể tích nước trong bể hình hộp chữ nhật (theo lít) là gì?', en: 'How do you calculate water volume in liters for a rectangular tank?' },
            back: { vi: 'Đổi dài, rộng, mực nước sang dm rồi tính V = l × w × h (1 dm³ = 1 lít).', en: 'Convert length, width, and water depth to dm, then V = l × w × h.' } },
          { id: 'b7ft-r2', front: { vi: 'Cá sống dưới nước lấy khí oxygen bằng cơ quan nào?', en: 'Which organ do fish use to take oxygen from water?' },
            back: { vi: 'Mang cá — hấp thụ khí oxygen hoà tan trong dòng nước chảy qua mang.', en: 'Gills — absorbing dissolved oxygen from water flowing over them.' } },
          { id: 'b7ft-r3', front: { vi: 'Vì sao hai bể cùng 36 lít nhưng bể mặt thoáng rộng hơn lại trao đổi khí tốt hơn?', en: 'Why does a wider-surface 36 L tank exchange gas better than a tall narrow one?' },
            back: { vi: 'Vì oxygen từ không khí hoà tan vào nước chủ yếu qua diện tích mặt thoáng S = l × w.', en: 'Because oxygen dissolves from air across the top surface S = l × w.' } },
          { id: 'b7ft-r4', front: { vi: 'Nhiệt độ nước tăng làm lượng oxygen hoà tan thay đổi thế nào?', en: 'How does warmer water affect dissolved oxygen?' },
            back: { vi: 'Lượng oxygen hoà tan giảm xuống (USGS).', en: 'Dissolved oxygen decreases as water gets warmer (USGS).' } },
          { id: 'b7ft-r5', front: { vi: 'Lỗi hay gặp nhất khi tính thể tích nước bể cá là gì?', en: 'What is the most common mistake when computing fish tank water volume?' },
            back: { vi: 'Nhân với chiều cao thành bể thay vì mực nước thực tế (hoặc quên đổi cm³ sang lít).', en: 'Using rim height instead of water depth (or forgetting cm³ to L).' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
