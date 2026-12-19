/* b8-air-quality - Chỉ số AQI hôm nay: có nên chạy bộ ngoài trời? (Liên môn KHTN 8 Hô hấp, Môi trường x Toán 8 Biểu đồ đoạn thẳng).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT),
 * SGK Kết nối tri thức KHTN 8 (Chương VII–VIII) & Toán 8 Tập 1 (Chương V, tr. 95–102).
 * VN_AQI scale & health advisories: Quyết định 1459/QĐ-TCMT (12/11/2019), Tổng cục Môi trường Việt Nam.
 * PM2.5 24h standard (50 µg/m³): QCVN 05:2023/BTNMT (Bộ Tài nguyên và Môi trường, 2023).
 * Child outdoor-time & mask guidance: Cục Quản lý Môi trường Y tế — Bộ Y tế (2019) & US EPA AirNow (2023).
 * All hourly Hanoi AQI charts and scenarios are assumed illustrative numbers (số liệu giả sử).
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

  /* Hook figure: BEFORE decision (Rule 51) */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="224" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(102, 40, 'Sân trường sáng nay', 'School yard today', 18, BLUE) +
    B(102, 104, 'Trời nắng khá sáng', 'Bright sunny sky', 18, INK) +
    B(102, 152, 'Lớp chuẩn bị chạy bộ', 'Class ready to jog', 18, GREEN) +
    B(102, 200, 'Có nên chạy ngay?', 'Safe to run now?', 18, RED) +
    '<rect x="208" y="12" width="180" height="224" rx="14" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(298, 40, 'Trạm đo VN_AQI', 'VN_AQI station', 18, RED) +
    F(298, 114, 'AQI = 168', RED, 22) +
    B(298, 156, 'Mức Đỏ · Xấu (giả sử)', 'Red · Unhealthy', 18, RED) +
    B(298, 200, 'PM2.5 vượt ngưỡng', 'High PM2.5 dust', 18, INK), 250);

  /* Why fig 1: VN_AQI official 6-level scale (QĐ 1459/QĐ-TCMT, 2019) — neutral bottom line (Rule 52) */
  var picAqiScale = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#f8fafc" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(200, 32, 'Thang VN_AQI (QĐ 1459/QĐ-TCMT, 2019)', 'VN_AQI scale (1459/QD-TCMT, 2019)', 18, BLUE) +
    '<rect x="20" y="56" width="175" height="38" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>' +
    B(107, 81, '0–50: Tốt', '0–50: Good', 18, '#15803d') +
    '<rect x="205" y="56" width="175" height="38" rx="6" fill="#fef9c3" stroke="#a16207" stroke-width="1.8"/>' +
    B(292, 81, '51–100: Trung bình', '51–100: Moderate', 18, '#a16207') +
    '<rect x="20" y="104" width="175" height="38" rx="6" fill="#ffedd5" stroke="#c2410c" stroke-width="1.8"/>' +
    B(107, 129, '101–150: Kém', '101–150: Poor', 18, '#c2410c') +
    '<rect x="205" y="104" width="175" height="38" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>' +
    B(292, 129, '151–200: Xấu', '151–200: Bad', 18, '#dc2626') +
    '<rect x="20" y="152" width="175" height="38" rx="6" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.8"/>' +
    B(107, 177, '201–300: Rất xấu', '201–300: Very bad', 18, '#7e22ce') +
    '<rect x="205" y="152" width="175" height="38" rx="6" fill="#fecdd3" stroke="#881337" stroke-width="1.8"/>' +
    B(292, 177, '301–500: Nguy hại', '301–500: Hazardous', 18, '#881337') +
    B(200, 224, 'Mỗi dải màu gắn khuyến cáo riêng', 'Each band carries its own advice', 18, INK), 256);

  /* Why fig 2: PM2.5 size comparison — does NOT leak c1/c2 answers (Rule 52) */
  var picPm25Lung = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#fffbeb" stroke="' + ORANGE + '" stroke-width="2"/>' +
    B(200, 34, 'So sánh kích thước hạt bụi không khí', 'Comparing airborne dust sizes', 18, ORANGE) +
    '<rect x="20" y="64" width="170" height="114" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    B(105, 96, 'Bụi thô (>10 µm)', 'Coarse (>10 µm)', 18, BLUE) +
    B(105, 142, 'Hạt lớn dễ lắng', 'Larger particles', 18, INK) +
    '<rect x="210" y="64" width="170" height="114" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="1.8"/>' +
    B(295, 96, 'PM2.5 (≤2,5 µm)', 'PM2.5 (≤2.5 µm)', 18, RED) +
    B(295, 142, 'Đường kính ≤ 2,5 µm', 'Width ≤ 2.5 µm', 18, RED) +
    B(200, 214, 'Phân loại hạt theo đường kính (µm)', 'Particles grouped by diameter (µm)', 18, INK), 256);

  /* Connect figure for p1 (links b8-breathing & b8-environment): proportional hourly AQI line chart */
  var figConnect = (function () {
    var pts = [
      { h: '6h', v: 155, x: 46 }, { h: '8h', v: 170, x: 90 }, { h: '10h', v: 125, x: 134 },
      { h: '12h', v: 90, x: 178 }, { h: '14h', v: 80, x: 222 }, { h: '16h', v: 95, x: 266 },
      { h: '18h', v: 140, x: 310 }, { h: '20h', v: 165, x: 354 }
    ];
    var yOf = function (v) { return Math.round(190 - v * 0.65); };
    var poly = pts.map(function (p) { return p.x + ',' + yOf(p.v); }).join(' ');
    var s = '<rect x="10" y="10" width="380" height="232" rx="12" fill="#f8fafc" stroke="' + PURPLE + '" stroke-width="2"/>';
    s += B(200, 32, 'Biểu đồ VN_AQI theo giờ (giả sử)', 'Hourly VN_AQI chart (assumed)', 18, PURPLE);
    s += '<line x1="34" y1="125" x2="366" y2="125" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="6,4" data-threshold="100"/>';
    s += F(342, 118, '100', GREEN, 18);
    s += '<polyline fill="none" stroke="' + BLUE + '" stroke-width="3" points="' + poly + '"/>';
    pts.forEach(function (p) {
      var y = yOf(p.v);
      s += '<circle cx="' + p.x + '" cy="' + y + '" r="5" fill="' + (p.v <= 100 ? GREEN : RED) + '" data-aqi="' + p.v + '"/>';
      s += F(p.x, 214, p.h, INK, 18);
    });
    return card(s, 252);
  })();

  /* Apply figure — neutral scenario facts (Rule 52) */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="222" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="54" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 34, 'Dữ liệu trạm quan trắc Hà Nội (giả sử)', 'Hanoi station data (assumed)', 18, BLUE) +
    B(200, 96, 'Ngày 1 (lặng gió): AQI = 192', 'Day 1 (calm wind): AQI = 192', 18, RED) +
    B(200, 146, 'Ngày 2 (sau mưa gió): AQI = 48', 'Day 2 (after rain): AQI = 48', 18, GREEN) +
    B(200, 194, 'Lịch đá bóng trường: 17 giờ chiều', 'School soccer match: 17:00', 18, ORANGE), 242);

  /* Summary concept map (480 x 620) — Rule 52: general only */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'BIỂU ĐỒ AQI & BẢO VỆ PHỔI', 'AQI CHARTS & LUNG PROTECTION', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, GREEN) + B(122, 142, 'Đọc biểu đồ giờ', 'Read hourly charts', 18, GREEN) +
      B(122, 200, 'Tìm khoảng an toàn', 'Spot safe windows', 18, INK) +
      B(122, 256, 'Kiểm trục thời gian', 'Check axis spacing', 18, GREEN);
    s += cell(245, 100, ORANGE) + B(357, 142, 'Thang VN_AQI', 'VN_AQI levels', 18, ORANGE) +
      B(357, 200, 'Tra màu và ngưỡng', 'Match color bands', 18, INK) +
      B(357, 256, 'Lưu ý nhóm nhạy cảm', 'Watch sensitive groups', 18, ORANGE);
    s += cell(10, 322, BLUE) + B(122, 364, 'Hệ hô hấp & bụi', 'Lungs & dust', 18, BLUE) +
      B(122, 422, 'Cỡ hạt & đường thở', 'Particle & airway', 18, INK) +
      B(122, 478, 'Cửa sổ & thông gió', 'Window timing', 18, BLUE);
    s += cell(245, 322, PURPLE) + B(357, 364, 'Quyết định thực tế', 'Daily decisions', 18, PURPLE) +
      B(357, 422, 'Biện pháp bảo vệ', 'Protection steps', 18, INK) +
      B(357, 478, 'Lịch tập ngoài trời', 'Outdoor plans', 18, PURPLE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
      B(240, 572, 'Tra số liệu trạm đo trước khi ra sân!', 'Check station data before heading out!', 18, BLUE);
    return s + '</svg>';
  })();

  var kpChart = card(B(200, 66, 'Đọc biểu đồ đoạn thẳng AQI theo giờ', 'Read hourly AQI line charts', 18, GREEN) +
    B(200, 136, 'Giúp tìm khung giờ tập ngoài trời', 'Helps time outdoor exercise', 18, INK), 210);
  var kpScale = card(B(200, 66, 'Tra thang màu VN_AQI (1459/QĐ-TCMT)', 'Use VN_AQI scale (1459/QD-TCMT)', 18, ORANGE) +
    B(200, 136, 'Biết mức ảnh hưởng tới sức khỏe', 'Know health risk by level', 18, INK), 210);
  var kpLung = card(B(200, 66, 'Kích thước hạt bụi và đường thở', 'Dust size and the airways', 18, BLUE) +
    B(200, 136, 'Thời điểm mở cửa sổ thông gió lớp', 'Timing classroom window ventilation', 18, INK), 210);
  var kpAct = card(B(200, 66, 'Điều chỉnh lịch tập theo trạm đo', 'Adjust plans using station data', 18, PURPLE) +
    B(200, 136, 'Chọn biện pháp bảo vệ phù hợp', 'Choose suitable protection steps', 18, INK), 210);

  KL.registerLesson({
    id: 'b8-air-quality',
    version: 1,
    minutes: 20,
    summary: {
      vi: 'Đọc biểu đồ VN_AQI theo giờ và hiểu cơ chế bụi mịn PM2.5 để quyết định giờ chạy bộ ngoài trời an toàn?',
      en: 'How do hourly VN_AQI charts and PM2.5 biology guide when it is safe to run outdoors?'
    },

    terms: [
      { vi: 'VN_AQI', en: 'VN_AQI', note: { vi: 'chỉ số chất lượng không khí Việt Nam (QĐ 1459/QĐ-TCMT, 2019) chia 6 mức màu từ 0 đến 500', en: 'Vietnam Air Quality Index (1459/QD-TCMT, 2019) with 6 color levels from 0 to 500' } },
      { vi: 'bụi mịn PM2.5', en: 'PM2.5 fine dust', note: { vi: 'nhóm hạt bụi lơ lửng trong không khí có đường kính từ 2,5 micromet trở xuống', en: 'airborne particulate matter with a diameter of 2.5 micrometres or less' } },
      { vi: 'biểu đồ đoạn thẳng', en: 'line chart', note: { vi: 'biểu đồ biểu diễn sự thay đổi của một đại lượng theo thời gian (Toán 8 Tập 1)', en: 'chart displaying how a quantity changes over time' } },
      { vi: 'nhóm nhạy cảm', en: 'sensitive groups', note: { vi: 'trẻ em, người cao tuổi, người mắc bệnh hô hấp hoặc tim mạch dễ bị ảnh hưởng sớm khi AQI tăng', en: 'children, older adults, and people with lung or heart conditions affected at lower AQI' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Cảnh báo ô nhiễm bụi mịn PM2.5', en: 'Fine dust PM2.5 pollution warning' },
        url: 'https://www.youtube.com/watch?v=xtEinMlx5XM' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Bụi mịn PM2.5 và chỉ số AQI là gì?', en: 'What are PM2.5 dust and AQI?' },
        url: 'https://www.youtube.com/watch?v=vNoRowRVIcc' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Bụi mịn PM2.5 ảnh hưởng sức khỏe đô thị', en: 'PM2.5 impact on city air quality' },
        url: 'https://www.youtube.com/watch?v=rX1QXK26ggE' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Bụi mịn PM2.5 đi vào phổi như thế nào (tiếng Anh)', en: 'How PM2.5 fine particulate matter enters lungs science' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how PM2.5 fine particulate matter enters lungs animation') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách đọc chỉ số chất lượng không khí AQI (tiếng Anh)', en: 'How to read Air Quality Index AQI chart explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how to read air quality index AQI chart explained') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Buổi sáng trời khá nắng ráo nhưng ứng dụng quan trắc không khí báo VN_AQI = 168 (mức Đỏ — Xấu, số giả sử) ngay trước tiết chạy bộ 1 500 m.',
          en: 'Morning skies look bright, yet the air-quality app reports VN_AQI = 168 (Red — Unhealthy, assumed) right before a 1,500 m run.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Sân trường nắng sáng nhưng trạm đo báo VN_AQI 168 mức Đỏ — Xấu (giả sử).', en: 'Sunny school yard beside a station reading VN_AQI 168 Red (assumed).' }
        },
        prompt: { vi: 'Cả lớp nên xử lí buổi chạy bộ thể dục thế nào cho an toàn?', en: 'How should the class handle the outdoor PE run safely?' },
        options: [
          { text: { vi: 'Cứ chạy ngoài trời vì trời nắng không thấy khói mù', en: 'Run outside anyway since the sky looks clear' } },
          { text: { vi: 'Chuyển sang tập trong nhà hoặc dời sang giờ AQI thấp hơn', en: 'Move exercise indoors or reschedule for lower AQI' } },
          { text: { vi: 'Chạy thật nhanh để xong sớm là không hít phải bụi', en: 'Sprint faster to finish early and inhale less dust' } }
        ],
        answer: 1,
        reveal: {
          vi: '**Phải tin vào số liệu quan trắc!** Biểu đồ AQI theo giờ giúp lớp chọn khung giờ sạch hơn.',
          en: '**Trust station measurements!** Hourly AQI charts help pick cleaner windows.'
        }
      },

      explore: {
        intro: {
          vi: 'Biểu đồ AQI theo giờ (giả sử) đang ẩn màu cảnh báo. Hãy dự đoán khung giờ chạy an toàn và mức cảnh báo đỉnh ô nhiễm.',
          en: 'The assumed hourly AQI chart hides its color bands. Pick the safest running hour and classify the peak level first.'
        },
        widget: 'b8-air-quality/aqi-day-lab',
        tasks: [
          { id: 'pick-run', auto: true, text: { vi: 'Chọn khung giờ có AQI thấp nhất để chạy bộ buổi chiều, rồi xem tô màu VN_AQI.', en: 'Pick the lowest-AQI afternoon hour for running to reveal VN_AQI colors.' } },
          { id: 'pick-peak', auto: true, text: { vi: 'Xếp loại mức cảnh báo VN_AQI tại thời điểm ô nhiễm cao nhất trong ngày (21 giờ).', en: 'Classify the VN_AQI alert level at the day’s worst hour (21:00).' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đọc biểu đồ AQI kết hợp kiến thức hệ hô hấp giúp quyết định lúc nào vận động ngoài trời an toàn.',
            en: 'Pairing AQI charts with respiratory biology tells us when outdoor exercise is safe.'
          } },
          { type: 'chain', title: { vi: 'Thang VN_AQI và kích thước hạt bụi PM2.5', en: 'VN_AQI scale and PM2.5 particle size' }, items: [
            { svg: picAqiScale, alt: { vi: '6 mức màu thang VN_AQI theo Quyết định 1459/QĐ-TCMT năm 2019 từ Tốt đến Nguy hại.', en: 'Six VN_AQI color bands (1459/QD-TCMT, 2019) from Good to Hazardous.' },
              text: { vi: 'Thang **VN_AQI** (QĐ 1459/QĐ-TCMT, 2019) chia 6 dải màu từ Tốt đến Nguy hại.', en: '**VN_AQI** (1459/QD-TCMT, 2019) divides air into 6 bands from Good to Hazardous.' } },
            { svg: picPm25Lung, alt: { vi: 'So sánh kích thước bụi thô trên 10 micromet với bụi mịn PM2.5 nhỏ hơn hoặc bằng 2,5 micromet.', en: 'Comparing coarse dust (>10 µm) with fine PM2.5 (≤2.5 µm).' },
              text: { vi: 'Không khí chứa nhiều cỡ hạt bụi khác nhau, được phân loại theo đường kính tính bằng **micromet (µm)**.', en: 'Airborne dust comes in different sizes classified by diameter in **micrometres (µm)**.' } }
          ] },
          { type: 'check', question: { id: 'b8aq-c1', type: 'mcq',
            prompt: { vi: 'Vì sao bụi mịn PM2.5 gây hại cho phổi nặng hơn bụi đất thô thông thường?', en: 'Why does fine dust PM2.5 harm lungs more deeply than coarse road dust?' },
            options: [
              { text: { vi: 'Vì hạt quá nhỏ, lọt qua lông mũi vào sâu tận phế nang', en: 'Too tiny for nasal filters, it penetrates deep into alveoli' }, correct: true, feedback: { vi: 'Đúng! Đường kính ≤ 2,5 µm giúp PM2.5 vượt qua hàng rào mũi, chất nhầy xuống tận phế nang.', en: 'Right! Being ≤ 2.5 µm lets PM2.5 bypass nasal hairs and mucus into alveoli.' } },
              { text: { vi: 'Vì hạt PM2.5 nặng và to gấp chục lần hạt cát mịn', en: 'Because PM2.5 particles are ten times larger than sand' }, feedback: { vi: 'Ngược lại, PM2.5 nhỏ hơn sợi tóc người tới hàng chục lần.', en: 'The opposite: PM2.5 is dozens of times thinner than a human hair.' } },
              { text: { vi: 'Vì bụi thô không bao giờ đi vào khoang mũi của người', en: 'Because coarse dust can never enter the nose at all' }, feedback: { vi: 'Bụi thô vẫn vào mũi nhưng phần lớn bị lông mũi và chất nhầy giữ lại.', en: 'Coarse dust enters the nose but is largely trapped by hairs and mucus.' } },
              { text: { vi: 'Vì PM2.5 chỉ xuất hiện duy nhất vào lúc trời đang mưa to', en: 'Because PM2.5 only appears during heavy rainstorms' }, feedback: { vi: 'Mưa lớn thường giúp rửa trôi và làm giảm nồng độ bụi mịn trong không khí.', en: 'Heavy rain usually washes out dust and lowers PM2.5 levels.' } }
            ],
            explain: { vi: 'Nhờ kích thước siêu nhỏ (≤ 2,5 µm), PM2.5 vượt qua lớp lọc tự nhiên ở đường dẫn khí trên và đi sâu tới phế nang.', en: 'Because PM2.5 is ≤ 2.5 µm wide, it slips past upper-airway defenses right into the alveoli.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Ghi nhớ:** Mỗi mức VN_AQI đi kèm một khuyến cáo sức khỏe riêng.',
            en: '**Remember:** Each VN_AQI band carries its own health advice.'
          } },
          { type: 'check', question: { id: 'b8aq-c2', type: 'mcq',
            prompt: { vi: 'Cùng đứng ở sân có AQI cao, vì sao người chạy bộ hít nhiều bụi mịn hơn người ngồi yên?', en: 'In the same high-AQI yard, why does a runner inhale far more PM2.5 than someone sitting still?' },
            options: [
              { text: { vi: 'Vì khi chạy bộ phổi thu nhỏ lại nên bụi bị nén đặc hơn', en: 'Because lungs shrink while running and compress dust' }, feedback: { vi: 'Khi chạy phổi thông khí mạnh hơn, không phải thu nhỏ lại.', en: 'Lungs ventilate much more air when running, not less.' } },
              { text: { vi: 'Vì thở nhanh, hít sâu hơn nhiều lần và hay thở bằng miệng', en: 'Faster, deeper breathing and mouth-breathing draw more dust' }, correct: true, feedback: { vi: 'Chuẩn! Lưu lượng khí qua phổi tăng nhiều lần và thở bằng miệng bỏ qua bước lọc của mũi.', en: 'Spot on! Total airflow multiplies and mouth-breathing skips nasal filtration.' } },
              { text: { vi: 'Vì người ngồi yên hoàn toàn ngừng trao đổi khí ở phổi', en: 'Because a seated person stops gas exchange completely' }, feedback: { vi: 'Người ngồi yên vẫn thở đều nhưng với lưu lượng khí thấp hơn nhiều.', en: 'Seated people still breathe, just at a much lower minute volume.' } },
              { text: { vi: 'Vì chạy bộ tạo ra từ trường hút hạt bụi bay về phía mặt', en: 'Because running creates a magnetic field pulling dust in' }, feedback: { vi: 'Lượng bụi tăng là do thể tích không khí hít vào mỗi phút tăng mạnh.', en: 'Extra dust intake comes from higher breathing volume per minute.' } }
            ],
            explain: { vi: 'Vận động mạnh làm tăng cả nhịp thở lẫn độ sâu mỗi nhịp và dễ chuyển sang thở miệng, khiến tổng lượng PM2.5 vào phổi tăng vọt.', en: 'Vigorous exercise raises breathing rate and depth and encourages mouth-breathing, multiplying PM2.5 intake.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đọc biểu đồ AQI theo giờ, thang màu VN_AQI, hệ hô hấp và thông gió, giảm thời gian ngoài trời.', en: 'Four-box map: hourly AQI charts, VN_AQI scale, lungs and ventilation, limiting outdoor time.' },
          caption: { vi: 'Kết hợp đọc biểu đồ đoạn thẳng AQI với kiến thức hô hấp để bảo vệ sức khỏe.', en: 'Combining hourly AQI line charts with respiratory biology to stay safe.' }
        },
        keyPoints: [
          { svg: kpChart, alt: { vi: 'Đọc biểu đồ đoạn thẳng AQI theo giờ để tìm khoảng thời gian sạch.', en: 'Read hourly AQI line charts to locate cleaner time windows.' },
            text: { vi: 'Đọc biểu đồ AQI theo giờ tìm khung an toàn.', en: 'Read hourly AQI charts for safe windows.' } },
          { svg: kpScale, alt: { vi: 'Tra thang màu VN_AQI theo Quyết định 1459/QĐ-TCMT năm 2019.', en: 'Use the VN_AQI color bands from Decision 1459/QD-TCMT (2019).' },
            text: { vi: 'Tra đúng mức cảnh báo thang VN_AQI.', en: 'Match readings to VN_AQI color bands.' } },
          { svg: kpLung, alt: { vi: 'Kích thước hạt bụi, hệ hô hấp và thời điểm thông gió lớp học.', en: 'Dust particle size, airways, and classroom ventilation timing.' },
            text: { vi: 'Cỡ hạt bụi, đường thở và thông gió lớp.', en: 'Dust size, airways, and ventilation.' } },
          { svg: kpAct, alt: { vi: 'Dựa vào số liệu trạm đo để điều chỉnh lịch tập và cách bảo vệ.', en: 'Use station data to adjust schedules and protection steps.' },
            text: { vi: 'Chỉnh lịch tập và cách bảo vệ theo dữ liệu.', en: 'Adjust plans and protection from data.' } }
        ],
        links: [
          { lesson: 'b8-breathing', note: { vi: 'Bài Hô hấp ôn lại cấu tạo đường dẫn khí, phế nang và vai trò lọc bụi của mũi.', en: 'Breathing reviews airways, alveoli, and how the nose filters air.' } },
          { lesson: 'b8-environment', note: { vi: 'Bài Môi trường ôn lại ô nhiễm không khí và biện pháp bảo vệ môi trường sống.', en: 'Environment reviews air pollution and environmental protection.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b8aq-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: figConnect,
              alt: { vi: 'Biểu đồ VN_AQI từ 6 giờ đến 20 giờ: từ 12 giờ đến 16 giờ các điểm nằm dưới đường ngưỡng 100.', en: 'VN_AQI chart from 06:00 to 20:00: points from 12:00 to 16:00 stay below the 100 line.' }
            },
            prompt: { vi: 'Nối bài Hô hấp và Môi trường: nhìn biểu đồ VN_AQI giả sử trên, hai thời điểm nào trong ngày ghi nhận hai đỉnh ô nhiễm cao nhất (thường trùng giờ cao điểm giao thông)?', en: 'Linking Breathing and Environment: on the assumed VN_AQI chart above, which two hours show the highest daily pollution peaks (often matching rush-hour traffic)?' },
            options: [
              { text: { vi: 'Khoảng 8 giờ sáng và 20 giờ tối', en: 'Around 08:00 and 20:00' }, correct: true, feedback: { vi: 'Đúng! Biểu đồ tạo hai đỉnh rõ rệt lúc 8 giờ sáng và 20 giờ tối — hai khung giờ xe cộ đông và khí ít khuếch tán.', en: 'Right! The chart peaks clearly at 08:00 and 20:00—busy traffic hours with weaker air mixing.' } },
              { text: { vi: 'Khoảng 12 giờ trưa và 14 giờ chiều', en: 'Around 12:00 noon and 14:00 afternoon' }, feedback: { vi: '12h–14h là đáy thấp nhất trên biểu đồ (dưới đường ngưỡng 100), không phải đỉnh ô nhiễm.', en: '12:00–14:00 is the lowest trough on the chart (below 100), not a pollution peak.' } },
              { text: { vi: 'Khoảng 10 giờ sáng và 16 giờ chiều', en: 'Around 10:00 morning and 16:00 afternoon' }, feedback: { vi: 'Đây là hai mốc chuyển tiếp đang giảm hoặc mới bắt đầu tăng lại, thấp hơn hai đỉnh chính.', en: 'Those are transition points dropping or just rising again, well below the two main peaks.' } },
              { text: { vi: 'Đường biểu đồ đi ngang không có đỉnh nào', en: 'The chart stays flat with no peaks at all' }, feedback: { vi: 'Biểu đồ dao động mạnh theo giờ trong ngày với hai đỉnh rõ rệt trên mức 150.', en: 'The chart swings sharply through the day with two clear peaks above 150.' } }
            ],
            explain: { vi: 'Biểu đồ đoạn thẳng cho thấy VN_AQI thường có hai đỉnh cao vào sáng sớm (8 giờ) và buổi tối (20 giờ) do giao thông giờ cao điểm và nghịch nhiệt tầng thấp.', en: 'The line chart shows two clear VN_AQI peaks at 08:00 and 20:00, reflecting rush-hour emissions and low-level temperature inversions.' } },

          { id: 'b8aq-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo Quy chuẩn Việt Nam QCVN 05:2023/BTNMT, giới hạn trung bình 24 giờ của bụi mịn PM2.5 là 50 µg/m³. Một ngày ô nhiễm (giả sử) trạm đo ghi trung bình 24 giờ đạt 125 µg/m³. Nồng độ PM2.5 thực tế đang vượt ngưỡng quy chuẩn bao nhiêu phần trăm (%) để đánh giá mức độ cảnh báo?', en: 'Vietnam standard QCVN 05:2023/BTNMT sets the 24-hour PM2.5 limit at 50 µg/m³. On an assumed polluted day, the 24-hour average hits 125 µg/m³. By what percentage (%) does actual PM2.5 exceed the legal limit?' },
            answer: 150, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 75, feedback: { vi: '75 µg/m³ là phần vượt theo khối lượng (125 − 50); hãy chia cho 50 rồi nhân 100 để ra phần trăm (%).', en: '75 µg/m³ is the mass excess (125 − 50); divide by 50 and multiply by 100 for %.' } },
              { value: 250, feedback: { vi: '250% là tỉ số 125/50; phần VƯỢT QUÁ ngưỡng là (125 − 50) ÷ 50 × 100% = 150%.', en: '250% is 125/50; the excess ABOVE the limit is (125 − 50) ÷ 50 × 100% = 150%.' } }
            ],
            wrongFeedback: { vi: 'Tính phần vượt (125 − 50 = 75), rồi tính (75 ÷ 50) × 100%.', en: 'Find the excess (125 − 50 = 75), then compute (75 ÷ 50) × 100%.' },
            explain: { vi: 'Nồng độ PM2.5 là đại lượng vật lí thật (µg/m³), vượt ngưỡng (125 − 50) ÷ 50 × 100% = 150%, cho thấy cần hạn chế hoạt động ngoài trời.', en: 'PM2.5 mass concentration (µg/m³) is a physical quantity exceeding the limit by (125 − 50) ÷ 50 × 100% = 150%, signaling strong outdoor limits.' } },

          { id: 'b8aq-p3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Buổi sáng VN_AQI ngoài đường đạt 185 (mức Xấu), dự báo tới 14 giờ chiều sẽ hạ còn 75 (giả sử). Lớp học mặt đường nên mở cửa sổ thông gió lúc nào để giữ không khí trong lớp sạch hơn?', en: 'Morning street VN_AQI is 185 (Bad), forecast to drop to 75 by 14:00 (assumed). How should a roadside classroom manage window ventilation?' },
            options: [
              { text: { vi: 'Mở toang toàn bộ cửa hướng ra đường suốt cả buổi sáng', en: 'Open all roadside windows wide all morning long' }, feedback: { vi: 'Mở cửa lúc AQI = 185 đưa thẳng bụi mịn PM2.5 ngoài đường vào phòng học.', en: 'Opening windows at AQI 185 pulls heavy street PM2.5 straight inside.' } },
              { text: { vi: 'Đóng kín cửa lúc sáng ô nhiễm, chỉ mở thông gió lúc 14 giờ', en: 'Keep windows closed in bad morning air; ventilate at 14:00' }, correct: true, feedback: { vi: 'Đúng! Theo khuyến cáo Bộ Y tế (2019), đóng cửa khi AQI cao và mở thông gió lúc chỉ số hạ về mức sạch hơn.', en: 'Right! Close windows during peak pollution and ventilate when AQI drops into a cleaner band.' } },
              { text: { vi: 'Đóng kín cửa suốt cả tuần không bao giờ mở thông gió nữa', en: 'Keep windows sealed all week and never ventilate again' }, feedback: { vi: 'Phòng kín lâu ngày tích tụ CO₂ gây ngột ngạt; cần tranh thủ thông gió ở khung giờ AQI thấp.', en: 'Sealing rooms all week traps CO₂; ventilate during cleaner AQI windows.' } },
              { text: { vi: 'Mở cửa sổ rồi bật quạt thổi mạnh hướng từ ngoài đường vào', en: 'Open windows and run fans blowing street air inward' }, feedback: { vi: 'Quạt hút từ ngoài vào lúc AQI 185 càng đẩy nhanh bụi mịn vào lớp.', en: 'Fans pulling in AQI-185 street air worsen indoor dust rapidly.' } }
            ],
            explain: { vi: 'Theo hướng dẫn Cục Quản lý Môi trường Y tế — Bộ Y tế (2019), nên đóng cửa sổ lúc ngoài trời ô nhiễm nặng và mở thông gió vào khung giờ AQI thấp hơn.', en: 'Per Vietnam MOH guidance (2019), keep windows shut during heavy outdoor pollution and open them to refresh indoor air during lower-AQI hours.' } },

          { id: 'b8aq-p4', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh nhìn ra bầu trời nắng ráo, không thấy khói mù nên khẳng định: "Trời trong thế này thì không khí chắc chắn sạch, khỏi cần kiểm tra AQI." Minh sai ở đâu?', en: 'Seeing a bright sky with no visible fog, Minh says: "Clear weather guarantees clean air, no need to check AQI." What is his mistake?' },
            options: [
              { text: { vi: 'Bụi mịn PM2.5 và khí ô nhiễm khó thấy bằng mắt', en: 'PM2.5 and gases rarely show clearly to eyes' }, correct: true, feedback: { vi: 'Chuẩn! Hạt PM2.5 siêu nhỏ và các khí như O₃, NO₂ có thể cao ngay cả khi trời nắng sáng.', en: 'Spot on! Tiny PM2.5 and gases like O₃ or NO₂ can be high even on sunny days.' } },
              { text: { vi: 'Chỉ số AQI chỉ được đo vào ban đêm khi không có nắng', en: 'AQI is only measured at night when the sun is down' }, feedback: { vi: 'Trạm quan trắc đo và công bố VN_AQI liên tục 24 giờ mỗi ngày.', en: 'Monitoring stations report VN_AQI continuously 24 hours a day.' } },
              { text: { vi: 'Trời càng nắng thì nồng độ bụi mịn lúc nào cũng càng cao', en: 'Sunny skies always mean higher fine-dust levels' }, feedback: { vi: 'AQI phụ thuộc gió, mưa, giao thông và nghịch nhiệt chứ không luôn tăng theo nắng.', en: 'AQI depends on wind, rain, traffic, and inversions, not sunshine alone.' } },
              { text: { vi: 'Bụi mịn PM2.5 có màu đen đậm nên nhìn xa là thấy ngay', en: 'PM2.5 looks jet black and is always obvious from afar' }, feedback: { vi: 'Ở mức Kém hoặc Xấu, bụi mịn không tạo khói đen đặc dễ nhận bằng mắt.', en: 'Even at Poor or Bad levels, PM2.5 does not appear as thick black smoke.' } }
            ],
            explain: { vi: 'Bụi mịn PM2.5 siêu nhỏ và các khí ô nhiễm không thể đánh giá chính xác bằng mắt thường; cần xem số liệu quan trắc VN_AQI.', en: 'Microscopic PM2.5 and pollutant gases cannot be judged reliably by eye; always check VN_AQI readings.' } },

          { id: 'b8aq-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Hôm nay VN_AQI đạt 175 (mức Xấu). Hoa định đeo chiếc khẩu trang vải mỏng rồi cứ ra sân chơi suốt 2 giờ vì nghĩ thế là đủ chặn PM2.5. Theo khuyến cáo Bộ Y tế (2019) và US EPA (2023), biện pháp chính nào đúng hơn cho học sinh?', en: 'Today VN_AQI is 175 (Bad). Hoa plans to wear a thin cloth mask and play outdoors for 2 hours thinking it blocks PM2.5. Per Vietnam MOH (2019) and US EPA (2023), what is the primary step for students?' },
            options: [
              { text: { vi: 'Giảm thời gian ngoài trời, chuyển vào trong nhà', en: 'Cut outdoor time and move activities indoors' }, correct: true, feedback: { vi: 'Đúng! Khẩu trang vải mỏng không lọc được PM2.5, còn N95 không có cỡ chuẩn cho trẻ em; ưu tiên hàng đầu là giảm thời gian ở ngoài trời.', en: 'Right! Thin cloth masks do not filter PM2.5 and standard N95s are not sized for kids; cutting outdoor time comes first.' } },
              { text: { vi: 'Đeo hai lớp khẩu trang vải mỏng rồi chạy nhảy ngoài sân 2 giờ', en: 'Wear two thin cloth masks and keep running outside 2 hours' }, feedback: { vi: 'Khẩu trang vải mỏng vẫn để lọt hạt PM2.5 siêu nhỏ qua khe sợi và kẽ hở quanh mặt.', en: 'Thin cloth weaves and side gaps still let microscopic PM2.5 pass through.' } },
              { text: { vi: 'Mượn khẩu trang N95 cỡ người lớn đeo rộng rồi chơi ngoài trời', en: 'Borrow a loose adult N95 mask and stay outside playing' }, feedback: { vi: 'Theo US EPA (2023), khẩu trang N95 không có cỡ chuẩn cho trẻ em; đeo hở không lọc hiệu quả.', en: 'Per US EPA (2023), N95 masks are not sized for children and loose fits leak dusty air.' } },
              { text: { vi: 'Chỉ cần đeo kính mát và đi thật nhanh là tránh được bụi mịn', en: 'Just wear sunglasses and walk fast to avoid fine dust' }, feedback: { vi: 'Kính chỉ chắn mắt, không lọc không khí hít qua mũi miệng.', en: 'Glasses protect eyes only, not the air you inhale.' } }
            ],
            explain: { vi: 'Theo Bộ Y tế (2019) và US EPA AirNow (2023), khẩu trang vải mỏng không chặn được PM2.5 và N95 không thiết kế cỡ cho trẻ em; biện pháp chính khi AQI Xấu là giảm thời gian ngoài trời và chuyển hoạt động vào trong nhà.', en: 'Per MOH (2019) and US EPA (2023), thin cloth masks miss PM2.5 and N95s are not sized for kids; the main protection at Bad AQI is reducing outdoor time and moving indoors.' } },

          { id: 'b8aq-p6', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khi trạm đo báo VN_AQI = 140 (mức Kém — màu Cam), Tuấn bảo: "Mức này chỉ hại người già thôi, học sinh lớp 8 cứ chạy hết sức thoải mái." Vì sao Tuấn nhận định sai?', en: 'At VN_AQI = 140 (Poor — Orange), Tuan says: "This only harms older adults; Grade 8 students can sprint freely." Why is he wrong?' },
            options: [
              { text: { vi: 'Mức Kém đã ảnh hưởng nhóm nhạy cảm gồm cả trẻ em và người hen', en: 'Poor level already affects kids and asthmatics' }, correct: true, feedback: { vi: 'Chuẩn! Theo QĐ 1459/QĐ-TCMT, trẻ em và người mắc bệnh hô hấp thuộc nhóm nhạy cảm cần giảm vận động mạnh ngoài trời.', en: 'Spot on! Under 1459/QD-TCMT, children and anyone with asthma are sensitive groups who should cut heavy outdoor exertion.' } },
              { text: { vi: 'Mức 140 nằm trong vùng Nguy hại khẩn cấp cho toàn bộ dân số', en: '140 is in the Hazardous emergency zone for everyone' }, feedback: { vi: 'Vùng Nguy hại là từ 301 đến 500; 101–150 là mức Kém.', en: 'Hazardous is 301–500; 101–150 is Poor.' } },
              { text: { vi: 'Học sinh lớp 8 có phổi không bao giờ hít phải bụi mịn', en: 'Grade 8 lungs can never inhale fine dust particles' }, feedback: { vi: 'Mọi lứa tuổi đều hít phải PM2.5 khi ở ngoài trời ô nhiễm.', en: 'Every age group inhales PM2.5 in polluted outdoor air.' } },
              { text: { vi: 'Người già và trẻ em đều hoàn toàn không chịu ảnh hưởng ở mức 140', en: 'Neither older adults nor children are affected at 140' }, feedback: { vi: 'Từ trên 100 (mức Kém), nhóm nhạy cảm đã bắt đầu chịu tác động sức khỏe.', en: 'Above 100 (Poor), sensitive groups already experience health impacts.' } }
            ],
            explain: { vi: 'Theo thang VN_AQI (1459/QĐ-TCMT), mức Kém (101–150) đã ảnh hưởng nhóm nhạy cảm, bao gồm trẻ em/học sinh và người có bệnh đường hô hấp.', en: 'Under VN_AQI (1459/QD-TCMT), Poor (101–150) affects sensitive groups, including children and students with asthma.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Dùng dữ liệu trạm quan trắc Hà Nội (giả sử) ở trên để trả lời 3 tình huống thực tế.',
          en: 'Use the assumed Hanoi station data above to solve 3 real-world questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'So sánh Ngày 1 lặng gió AQI 192 với Ngày 2 sau mưa gió AQI 48 và lịch đá bóng 17 giờ.', en: 'Comparing calm Day 1 (AQI 192) with rainy Day 2 (AQI 48) and a 17:00 soccer match.' }
        },
        questions: [
          { id: 'b8aq-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cùng 8 giờ sáng (giả sử), Ngày 1 lặng gió có VN_AQI = 192; Ngày 2 sau mưa gió hạ xuống VN_AQI = 48. Theo QĐ 1459/QĐ-TCMT (2019), cách đọc và so sánh hai chỉ số này thế nào cho đúng khoa học?', en: 'At 08:00 (assumed), calm Day 1 has VN_AQI = 192; rainy Day 2 drops to VN_AQI = 48. Under Decision 1459/QD-TCMT (2019), how should you interpret this change?' },
            options: [
              { text: { vi: 'Ngày 1 bụi mịn chắc chắn nặng gấp đúng 4 lần Ngày 2', en: 'Day 1 dust concentration is always exactly 4 times Day 2' }, feedback: { vi: 'VN_AQI là chỉ số theo dải mức, không tỉ lệ tuyến tính với nồng độ bụi nên không lấy 192 ÷ 48.', en: 'VN_AQI is a banded index, not proportional to dust mass, so dividing 192 by 48 is invalid.' } },
              { text: { vi: 'Chuyển từ mức Xấu (hại người bình thường) về mức Tốt (an toàn)', en: 'Shifts from Bad (harms everyone) to Good (safe outdoors)' }, correct: true, feedback: { vi: 'Chuẩn! AQI là thang theo dải mức: 192 thuộc mức Xấu (151–200) cần tránh ngoài trời, còn 48 thuộc mức Tốt (0–50) an toàn vận động.', en: 'Spot on! AQI is interpreted by bands: 192 is Bad (151–200) while 48 is Good (0–50), safe for sports.' } },
              { text: { vi: 'Cả hai ngày đều nằm trong mức Trung bình nên tập như nhau', en: 'Both days sit in Moderate so outdoor plans stay identical' }, feedback: { vi: '192 nằm ở mức Xấu (Đỏ), còn 48 nằm ở mức Tốt (Xanh) — hai khuyến cáo hoàn toàn khác nhau.', en: '192 is Bad (Red) while 48 is Good (Green)—very different health advice.' } },
              { text: { vi: 'Mưa gió không làm đổi mức cảnh báo vì vẫn trong cùng một tuần', en: 'Rain and wind never change the alert band within one week' }, feedback: { vi: 'Mưa và gió rửa trôi, khuếch tán bụi giúp AQI hạ hẳn từ mức Xấu về mức Tốt.', en: 'Rain and wind disperse dust, shifting air from Bad all the way to Good.' } }
            ],
            explain: { vi: 'VN_AQI là chỉ số theo dải mức (không chia hai số AQI cho nhau). Theo QĐ 1459/QĐ-TCMT (2019), 192 ở mức Xấu (hạn chế ngoài trời) còn 48 ở mức Tốt (tự do vận động).', en: 'VN_AQI is a banded index (do not divide two AQI numbers). Per 1459/QD-TCMT (2019), 192 is Bad (limit outdoors) while 48 is Good (safe for activity).' } },

          { id: 'b8aq-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Lúc 17 giờ chiều dự báo VN_AQI đạt 185 (mức Xấu) và đang tiếp tục tăng (giả sử). Quyết định nào hợp lí nhất cho trận đá bóng 45 phút của câu lạc bộ trường?', en: 'At 17:00, VN_AQI is forecast at 185 (Bad) and climbing (assumed). What is the best decision for a 45-minute school soccer match?' },
            options: [
              { text: { vi: 'Vẫn đá ngoài sân nhưng cắt ngắn còn 40 phút là an toàn', en: 'Play outdoors as planned for 40 minutes instead of 45' }, feedback: { vi: 'Ở mức Xấu (151–200), người bình thường cũng bắt đầu bị ảnh hưởng; đá bóng 40 phút vẫn hít rất nhiều bụi.', en: 'At Bad (151–200), even healthy people face impacts during 40 minutes of hard running.' } },
              { text: { vi: 'Dời trận đấu sang ngày sạch hơn hoặc tập nhẹ trong nhà', en: 'Reschedule to a cleaner day or move light drills indoors' }, correct: true, feedback: { vi: 'Chuẩn! Tránh vận động mạnh ngoài trời khi AQI ở mức Đỏ (151–200) bảo vệ phổi cho toàn đội.', en: 'Spot on! Avoiding vigorous outdoor sports at Red AQI (151–200) protects the whole team.' } },
              { text: { vi: 'Đá ngoài trời và dặn cả đội nín thở mỗi khi chạy nhanh', en: 'Play outdoors and tell players to hold their breath when sprinting' }, feedback: { vi: 'Không thể nín thở khi chạy đá bóng; cần chuyển lịch hoặc vào phòng kín.', en: 'You cannot hold your breath while playing soccer; reschedule or move indoors.' } },
              { text: { vi: 'Chờ tới 19 giờ tối lúc AQI cao hơn nữa mới ra sân đá', en: 'Wait until 19:00 when AQI climbs even higher to play' }, feedback: { vi: 'AQI đang tăng nên chờ muộn hơn càng ô nhiễm nặng hơn.', en: 'Since AQI is rising, waiting makes exposure even worse.' } }
            ],
            explain: { vi: 'Ở mức VN_AQI 185 (Xấu, 151–200), nên tránh vận động mạnh ngoài trời, dời trận đấu sang hôm AQI ≤ 100 hoặc tập nhẹ trong nhà.', en: 'At VN_AQI 185 (Bad, 151–200), avoid heavy outdoor sports—reschedule for AQI ≤ 100 or do light indoor drills.' } },

          { id: 'b8aq-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một tờ báo vẽ biểu đồ đoạn thẳng AQI với các mốc trên trục ngang cách nhau không đều: 6 giờ, 7 giờ, 12 giờ, 13 giờ (Toán 8 Tập 1). Có thể chỉ nhìn độ dốc đoạn thẳng để kết luận tốc độ tăng AQI không?', en: 'A news chart plots AQI with unevenly spaced times on the x-axis: 06:00, 07:00, 12:00, 13:00. Can you judge the speed of AQI rise purely from visual slope?' },
            options: [
              { text: { vi: 'Không thể, vì trục ngang chia khoảng thời gian không đều nhau', en: 'No, because the horizontal time intervals are unevenly spaced' }, correct: true, feedback: { vi: 'Đúng! Khi mốc thời gian không đều, đoạn dài 5 giờ bị nén bằng đoạn 1 giờ nên độ dốc trực quan gây hiểu lầm.', en: 'Right! Unequal time gaps distort visual slope, so you must compute change per hour.' } },
              { text: { vi: 'Có thể, đoạn thẳng nào nhìn dốc hơn chắc chắn tăng nhanh hơn', en: 'Yes, the steeper segment always means faster hourly rise' }, feedback: { vi: 'Đoạn nối 7 giờ đến 12 giờ kéo dài tới 5 giờ nên tốc độ theo giờ có thể chậm hơn đoạn 1 giờ.', en: 'The 07:00–12:00 segment spans 5 hours, so its hourly rate can be much slower.' } },
              { text: { vi: 'Có thể, miễn là các chấm tròn trên biểu đồ được tô cùng màu', en: 'Yes, as long as all data dots share the same color' }, feedback: { vi: 'Màu sắc không sửa được sai lệch tỉ lệ của trục thời gian.', en: 'Dot colors do not fix an uneven horizontal time scale.' } },
              { text: { vi: 'Biểu đồ đoạn thẳng không bao giờ dùng được cho dữ liệu theo giờ', en: 'Line charts can never be used for hourly data' }, feedback: { vi: 'Biểu đồ đoạn thẳng rất hợp dữ liệu theo thời gian, chỉ cần chia trục ngang đúng tỉ lệ.', en: 'Line charts work great for time data when the x-axis is scaled evenly.' } }
            ],
            explain: { vi: 'Theo SGK Toán 8 Tập 1 (tr. 102), khi các mốc trên trục ngang biểu đồ đoạn thẳng không đều nhau, không được chỉ nhìn độ dốc để kết luận tốc độ biến thiên.', en: 'When x-axis time points are unevenly spaced on a line chart, visual slope is misleading—always divide change by elapsed hours.' } }
        ],
        mission: {
          vi: 'Chiều nay con hãy mở ứng dụng thời tiết hoặc cổng quan trắc VN_AQI kiểm tra chỉ số AQI tại nơi mình sống, đối chiếu thang màu QĐ 1459/QĐ-TCMT xem có phù hợp chơi thể thao ngoài trời không nhé.',
          en: 'This afternoon check your local AQI on a weather or VN_AQI portal and match it to the 1459/QD-TCMT scale before heading out for sports.'
        }
      },

      review: {
        cards: [
          { id: 'b8aq-r1', front: { vi: 'Theo QĐ 1459/QĐ-TCMT (2019), khoảng VN_AQI nào phù hợp cho hoạt động ngoài trời?', en: 'Under Decision 1459/QD-TCMT (2019), which VN_AQI range suits outdoor activities?' },
            back: { vi: 'Mức Tốt (0–50, Xanh) và Trung bình (51–100, Vàng). Từ 101 trở lên bắt đầu cần hạn chế theo nhóm.', en: 'Good (0–50, Green) and Moderate (51–100, Yellow). Above 100 requires precautions.' } },
          { id: 'b8aq-r2', front: { vi: 'Vì sao bụi mịn PM2.5 nguy hiểm hơn bụi thô thông thường?', en: 'Why is PM2.5 more hazardous to lungs than coarse dust?' },
            back: { vi: 'Hạt có đường kính ≤ 2,5 µm nên vượt qua lông mũi, chất nhầy đi sâu tận phế nang.', en: 'Particles ≤ 2.5 µm slip past nasal hairs and mucus deep into the alveoli.' } },
          { id: 'b8aq-r3', front: { vi: 'Vì sao không được lấy hai số VN_AQI chia cho nhau (ví dụ 192 ÷ 48 = 4) để kết luận bụi gấp 4 lần?', en: 'Why can you not divide two VN_AQI numbers (like 192 ÷ 48) to say dust is 4 times higher?' },
            back: { vi: 'VN_AQI là chỉ số theo dải mức sức khỏe, không tỉ lệ thuận với nồng độ bụi thật (µg/m³); hãy đọc theo dải màu và khuyến cáo.', en: 'VN_AQI is a banded health index, not proportional to actual dust mass (µg/m³); interpret by color bands and advice.' } },
          { id: 'b8aq-r4', front: { vi: 'Khi VN_AQI ở mức Xấu (151–200), biện pháp chính để bảo vệ học sinh là gì (Bộ Y tế 2019 / US EPA 2023)?', en: 'When VN_AQI is Bad (151–200), what is the main protection for students (MOH 2019 / US EPA 2023)?' },
            back: { vi: 'Hạn chế ra ngoài trời, sinh hoạt trong phòng kín cửa hướng đường lớn; khẩu trang vải không lọc PM2.5 và N95 không có cỡ trẻ em.', en: 'Limit outdoor exposure, stay in closed rooms away from road dust; thin cloth masks miss PM2.5 and N95s lack child sizing.' } },
          { id: 'b8aq-r5', front: { vi: 'Khi đọc biểu đồ đoạn thẳng AQI có các mốc giờ chia không đều, cần lưu ý điều gì?', en: 'What must you watch out for on an AQI line chart with unevenly spaced hours?' },
            back: { vi: 'Không dựa vào độ dốc trực quan để đoán tốc độ tăng/giảm; phải tính mức thay đổi chia cho số giờ.', en: 'Do not judge rate of change from visual slope alone; divide AQI change by elapsed hours.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
