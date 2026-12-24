/* b8-air-quality - Chỉ số AQI hôm nay: có nên chạy bộ ngoài trời? (Liên môn KHTN 8 Hô hấp, Môi trường x Toán 8 Biểu đồ đoạn thẳng).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT),
 * SGK Kết nối tri thức KHTN 8 (Chương VII–VIII) & Toán 8 Tập 1 (Chương V, tr. 95–102).
 * VN_AQI scale & health advisories: Quyết định 1459/QĐ-TCMT (12/11/2019), Tổng cục Môi trường Việt Nam.
 * PM2.5 24h limit 45 µg/m³ applying from 01/01/2026: QCVN 05:2023/BTNMT, Bảng 1, dòng 7 (Bộ Tài nguyên và Môi trường, 2023).
 * Classroom ventilation & indoor air: US EPA, https://www.epa.gov/iaq-schools/why-indoor-air-quality-important-schools
 * Child outdoor-time & mask guidance: Cục Quản lý Môi trường Y tế — Bộ Y tế (2019) & US EPA AirNow (2023).
 * Masks for children, opened 24/12/2026: US EPA, https://www.epa.gov/wildfires/reduce-your-smoke-exposure (17/07/2026)
 * & CDC, https://www.cdc.gov/wildfires/risk-factors/wildfire-smoke-and-children.html (24/08/2026).
 * All hourly Hanoi AQI charts and scenarios are assumed illustrative numbers (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#0f172a', SLATE = '#334155', RED = '#b91c1c', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';

  /* Labels: VI 23 / EN 18 for bilingual text, 21 or more for text shared by both languages (rule 91, width 400). */
  function B(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 23, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function N(x, y, text, color, size, anchor) { return T(x, y, text, text, { size: size || 22, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function path(d, fill, stroke, w, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function line(a, b, c, d, color, w, extra) { return path('M' + a + ',' + b + 'L' + c + ',' + d, 'none', color, w, extra); }
  function box(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function dot(x, y, r, fill, stroke, w, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + (extra ? ' ' + extra : '') + '/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + s + '</g>'; }
  function sun(r) {
    var s = '';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, c = Math.cos(a), d = Math.sin(a); s += line((c * (r + 3)).toFixed(1), (d * (r + 3)).toFixed(1), (c * (r + 8)).toFixed(1), (d * (r + 8)).toFixed(1), '#f59e0b', 3); }
    return s + dot(0, 0, r, '#facc15', '#d97706', 2);
  }
  function cloud(fill) { return path('M-34,10Q-44,-8 -24,-10Q-14,-28 6,-18Q28,-22 30,-4Q42,8 28,10Z', fill, SLATE, 1.8); }

  function rain() { return [-18, -4, 10, 24].map(function (x) { return line(x, 16, x - 5, 30, '#0284c7', 3); }).join(''); }
  function runner() {
    return dot(6, -52, 8, '#fcd9b6', '#9a3412', 1.5) + path('M4,-42L-2,-22', 'none', '#2563eb', 9) + path('M-2,-22L12,-12L8,2M-2,-22L-12,-10L-24,-10', 'none', SLATE, 5) +
      path('M3,-38L16,-30L24,-38M3,-38L-10,-34L-12,-24', 'none', '#fcd9b6', 4);
  }
  function house() { return box(-22, -28, 44, 28, '#fef3c7', '#92400e', 2) + path('M-28,-28L0,-50L28,-28Z', '#dc2626', '#7f1d1d', 2) + box(-6, -18, 12, 18, '#92400e', null, 1); }
  function lungs() {
    return line(0, -30, 0, -8, SLATE, 6) + path('M-6,-10C-40,-22 -50,26 -8,20Z', '#fda4af', '#9f1239', 2) + path('M6,-10C40,-22 50,26 8,20Z', '#fda4af', '#9f1239', 2) +
      dot(-24, 6, 3, INK) + dot(24, 8, 3, INK) + dot(18, -4, 3, INK);
  }
  /* The six VN_AQI bands, Decision 1459/QĐ-TCMT, table 1: range, name, colour name and RGB code of the decision */
  var BANDS = [
    { r: '0–50', vi: 'Tốt', en: 'Good', rgb: '#00e400', soft: '#dcfce7', ink: '#166534' },
    { r: '51–100', vi: 'Trung bình', en: 'Moderate', rgb: '#ffff00', soft: '#fef9c3', ink: '#854d0e' },
    { r: '101–150', vi: 'Kém', en: 'Poor', rgb: '#ff7e00', soft: '#ffedd5', ink: '#9a3412' },
    { r: '151–200', vi: 'Xấu', en: 'Bad', rgb: '#ff0000', soft: '#fee2e2', ink: '#b91c1c' },
    { r: '201–300', vi: 'Rất xấu', en: 'Very bad', rgb: '#8f3f97', soft: '#f3e8ff', ink: '#6b21a8' },
    { r: '301–500', vi: 'Nguy hại', en: 'Hazardous', rgb: '#7e0023', soft: '#f3dfe4', ink: '#7e0023' }
  ];
  function strip(x, y, w) { return BANDS.map(function (b, i) { return box(x + i * w, y, w, 28, b.rgb, SLATE, 0); }).join(''); }

  /* Hook: sunny yard beside a station board. The board gives the number only. */
  var figHook = card(box(8, 8, 188, 224, '#e0f2fe', BLUE) + at(48, 54, 1, sun(16)) + path('M10,146H194V178H10Z', '#fdba74') + line(16, 162, 188, 162, '#fff', 3, 'stroke-dasharray="12 9"') +
    at(122, 142, 1.1, runner()) + B(102, 196, 'Sân trường', 'School yard', BLUE) +
    box(204, 8, 188, 224, '#fff', SLATE) + box(224, 24, 148, 84, '#fee2e2', RED, 8) + N(298, 54, 'VN_AQI', RED) + N(298, 94, '168', RED, 34) + box(292, 109, 12, 60, '#64748b', null, 1) +
    line(270, 170, 326, 170, SLATE, 4) + B(298, 196, 'Giả sử', 'Assumed', SLATE), 240);

  /* Why 1: the official scale. The square at the left of each box has the exact RGB colour of the decision. */
  var picAqiScale = card(BANDS.map(function (b, i) {
    var x = 8 + (i % 2) * 196, y = 8 + Math.floor(i / 2) * 92;
    return box(x, y, 188, 84, b.soft, b.ink) + box(x + 10, y + 10, 24, 64, b.rgb, SLATE, 4) + N(x + 110, y + 28, b.r, b.ink) + B(x + 110, y + 53, b.vi, b.en, b.ink);
  }).join(''), 288);

  /* Why 2: one scale for all, 3 px = 1 µm: hair 70 µm = 210 px, coarse grain 30 µm = 90 px, PM2.5 dot 2.5 µm = 7.5 px */
  var UM = 3;
  var picPm25Lung = card(path('M8,14Q40,90 8,166H218Q250,90 218,14Z', '#a16207', SLATE, 2) + path('M50,14Q82,90 50,166M110,14Q142,90 110,166M170,14Q202,90 170,166', 'none', '#713f12', 3) +
    dot(300, 64, 30 * UM / 2, '#93c5fd', BLUE, 2.5) + dot(286, 144, 2.5 * UM / 2, RED) + B(112, 192, 'Sợi tóc', 'Hair', '#92400e') + N(112, 240, '≈ 70 µm', '#92400e') +
    B(330, 192, 'Bụi to', 'Coarse dust', BLUE) + N(330, 240, '30 µm', BLUE) + N(302, 151, 'PM2.5', RED, 21, 'start'), 250);

  /* p1: another day; both axes to scale: 22 px for one hour, 1 px for one AQI unit */
  var figConnect = (function () {
    var P = [[6, 155], [8, 170], [10, 125], [12, 90], [14, 80], [16, 95], [18, 140], [20, 165]];
    function X(h) { return +(62 + (h - 6) * 22).toFixed(1); }
    function Y(v) { return 226 - v; }
    return card([50, 100, 150].map(function (v) { return line(54, Y(v), 392, Y(v), v === 100 ? GREEN : '#cbd5e1', v === 100 ? 3 : 2, v === 100 ? 'stroke-dasharray="8 6" data-threshold="100"' : '') + N(48, Y(v) + 7, String(v), v === 100 ? GREEN : SLATE, 21, 'end'); }).join('') +
      path('M54,44V226H392', 'none', SLATE, 2.5) + path('M' + P.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join('L'), 'none', BLUE, 4) +
      P.map(function (p) { return dot(X(p[0]), Y(p[1]), 6, BLUE, '#fff', 2, 'data-aqi="' + p[1] + '" data-hour="' + p[0] + '"') + N(X(p[0]), 252, p[0] + 'h', INK, 21); }).join('') +
      B(224, 24, 'VN_AQI, một ngày khác', 'VN_AQI, another day', PURPLE), 264);
  })();

  /* Apply: three assumed readings, one for each row */
  function row(y, icon, vi, en, value) { return box(8, y, 384, 66, '#fff', SLATE) + icon + B(70, y + 28, vi, en, INK, 'start') + N(382, y + 43, value, INK, 30, 'end'); }
  var figApply = card(row(8, at(38, 46, 0.6, cloud('#cbd5e1')), 'Ngày 1, lặng gió', 'Day 1, calm', '192') + row(82, at(38, 108, 0.6, cloud('#94a3b8') + rain()), 'Ngày 2, sau mưa', 'Day 2, after rain', '48') +
    row(156, dot(38, 189, 17, '#fff', INK, 2.5) + path('M38,180L46,186L43,196H33L30,186Z', INK), 'Trận bóng 17 giờ', 'Match at 17:00', '125') + B(200, 250, 'VN_AQI (giả sử)', 'VN_AQI (assumed)', BLUE), 284);

  /* Summary: four cells; the key points use the same pictures */
  function curve(x, y) { return path('M' + [[-60, -6], [-30, 14], [0, 22], [30, 2], [60, -18]].map(function (p) { return (x + p[0]) + ',' + (y + p[1]); }).join('L'), 'none', BLUE, 5); }
  function cell(i, vi, en, stroke, fill, icon) { var x = 8 + (i % 2) * 196, y = 8 + Math.floor(i / 2) * 136; return box(x, y, 188, 128, fill, stroke) + icon(x + 94, y + 44) + B(x + 94, y + 96, vi, en, stroke); }
  var figMap = card(cell(0, 'Đọc theo giờ', 'Read by hour', BLUE, '#e0f2fe', curve) + cell(1, 'Tra mức', 'Find the band', ORANGE, '#fff7ed', function (x, y) { return strip(x - 72, y - 14, 24); }) +
    cell(2, 'Bụi vào phổi', 'Dust in lungs', RED, '#fee2e2', function (x, y) { return at(x, y, 1, lungs()); }) +
    cell(3, 'Chọn việc hợp', 'Choose wisely', GREEN, '#dcfce7', function (x, y) { return at(x - 34, y + 30, 0.95, house()) + at(x + 34, y + 24, 0.8, runner()); }), 280);
  var kpChart = card(path('M70,24V150H340', 'none', SLATE, 3) + path('M84,62L140,86L196,128L252,102L320,44', 'none', BLUE, 5) + [[84, 62], [140, 86], [196, 128], [252, 102], [320, 44]].map(function (p) { return dot(p[0], p[1], 7, BLUE, '#fff', 2); }).join('') +
    B(200, 184, 'So các giờ với nhau', 'Compare the hours', BLUE), 218);
  var kpScale = card(strip(50, 60, 50) + B(200, 144, 'Sáu mức VN_AQI', 'Six VN_AQI bands', ORANGE), 180);
  var kpLung = card(at(200, 66, 1.6, lungs()) + B(200, 144, 'Bụi mịn vào sâu', 'Fine dust goes deep', RED), 180);
  var kpAct = card(at(130, 116, 1.4, house()) + at(270, 104, 1.3, runner()) + B(200, 154, 'Đổi giờ, chọn chỗ', 'Change time or place', GREEN), 190);

  KL.registerLesson({
    id: 'b8-air-quality',
    version: 2,
    minutes: 20,
    summary: { vi: 'Đọc biểu đồ VN_AQI theo giờ và hiểu vì sao bụi mịn PM2.5 vào sâu trong phổi, để chọn giờ và cách vận động.', en: 'Read hourly VN_AQI charts and see why fine PM2.5 dust gets deep into the lungs, to choose when and how to exercise.' },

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
        scenario: { vi: 'Trời nắng ráo. Trạm đo gần trường báo VN_AQI = 168, mức Xấu (giả sử). Thầy thể dục có thể đổi tiết chạy sang giờ khác trong ngày.', en: 'It is bright and dry. The station near school reads VN_AQI 168, Bad (assumed). The PE teacher can move the running class to another hour today.' },
        figure: {
          svg: figHook,
          alt: { vi: 'Một bạn chạy trên sân trường nắng. Bên cạnh là bảng của trạm đo ghi VN_AQI 168 (giả sử).', en: 'A student runs in a sunny school yard. Beside it, a station board reads VN_AQI 168 (assumed).' }
        },
        prompt: { vi: 'Muốn chọn giờ chạy, lớp nên xem gì?', en: 'What should the class look at to choose a running hour?' },
        options: [
          { text: { vi: 'Màu trời: giờ nào trời xanh nhất thì chạy', en: 'The sky: run at whichever hour looks bluest' } },
          { text: { vi: 'VN_AQI theo từng giờ trong ngày hôm nay', en: 'Today’s VN_AQI for each hour of the day' } },
          { text: { vi: 'VN_AQI trung bình của cả tháng vừa rồi', en: 'The average VN_AQI over the whole of last month' } }
        ],
        answer: 1,
        reveal: { vi: 'VN_AQI đổi theo giờ. Con vào trò để đọc biểu đồ và chọn giờ nhé.', en: 'VN_AQI changes by the hour. Go to the chart and choose an hour.' }
      },

      explore: {
        intro: { vi: 'Biểu đồ cho biết VN_AQI theo giờ của một ngày (giả sử). Trên trục ngang, giờ cách nhau bao lâu thì vẽ xa bấy nhiêu. Mỗi ngày chỉ tính lần chọn đầu tiên.', en: 'The chart shows hourly VN_AQI for one day (assumed). On the horizontal axis, distance matches real time. Only your first choice of each day counts.' },
        widget: 'b8-air-quality/aqi-day-lab',
        tasks: [
          { id: 'pick-run', auto: true, text: { vi: 'Đọc biểu đồ, chọn giờ có VN_AQI thấp nhất để chạy bộ. Phải đúng ngay lần đầu của một ngày.', en: 'Read the chart and choose the hour with the lowest VN_AQI for a run. Get it right on the first try of a day.' } },
          { id: 'pick-peak', auto: true, text: { vi: 'Sang phần “Giờ cao nhất”: chọn giờ có VN_AQI cao nhất, rồi chọn mức của giờ đó.', en: 'Go to “Highest hour”: choose the hour with the highest VN_AQI, then choose its band.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: { vi: 'Đọc biểu đồ AQI và hiểu hệ hô hấp giúp chọn lúc không khí ít bẩn hơn để vận động.', en: 'Reading AQI charts and knowing the respiratory system helps us choose cleaner times to exercise.' } },
          { type: 'chain', title: { vi: 'Thang VN_AQI và kích thước hạt bụi PM2.5', en: 'VN_AQI scale and PM2.5 particle size' }, items: [
            { svg: picAqiScale, alt: { vi: 'Sáu mức VN_AQI: 0–50 Tốt, 51–100 Trung bình, 101–150 Kém, 151–200 Xấu, 201–300 Rất xấu, 301–500 Nguy hại.', en: 'Six VN_AQI bands: 0–50 Good, 51–100 Moderate, 101–150 Poor, 151–200 Bad, 201–300 Very bad, 301–500 Hazardous.' },
              text: { vi: 'Thang **VN_AQI** (QĐ 1459/QĐ-TCMT, 2019) chia không khí thành 6 mức. Đây là thang điểm, không phải phần trăm bụi.', en: '**VN_AQI** (1459/QD-TCMT, 2019) sorts air into 6 bands. It is a scale, not a percentage of dust.' } },
            { svg: picPm25Lung, alt: { vi: 'Vẽ cùng tỉ lệ: một đoạn sợi tóc rộng khoảng 70 µm, một hạt bụi to 30 µm và một chấm PM2.5 rất nhỏ.', en: 'Drawn to one scale: part of a hair about 70 µm wide, a coarse 30 µm grain and a tiny PM2.5 dot.' },
              text: { vi: '**PM2.5** là các hạt có đường kính từ 2,5 µm trở xuống, nhỏ hơn sợi tóc rất nhiều.', en: '**PM2.5** means particles 2.5 µm across or less, far thinner than a hair.' } }
          ] },
          { type: 'check', question: { id: 'b8aq-c1', type: 'mcq',
            prompt: { vi: 'Hít qua mũi một hạt bụi to cỡ 30 µm và một hạt PM2.5. Hai hạt thường dừng lại ở đâu?', en: 'You breathe in a coarse 30 µm grain and a PM2.5 particle through your nose. Where does each usually end up?' },
            options: [
              { text: { vi: 'Hạt to kẹt ở mũi, hạt mịn có thể vào tới phế nang', en: 'The big one stops in the nose; the fine one can reach alveoli' }, correct: true, feedback: { vi: 'Đúng! Lông mũi và chất nhầy giữ phần lớn hạt to. Hạt mịn dễ theo luồng khí vào sâu.', en: 'Right! Nose hairs and mucus catch most big grains. Fine ones ride the air deep inside.' } },
              { text: { vi: 'Hạt to rơi thẳng xuống phổi, hạt mịn kẹt ở lông mũi', en: 'The big one drops into the lungs; the fine one stays in the nose' }, feedback: { vi: 'Ngược lại. Hạt to dễ va vào lông mũi và chất nhầy, còn hạt mịn lọt qua dễ hơn.', en: 'The other way round. Big grains hit hairs and mucus, while fine ones slip past.' } },
              { text: { vi: 'Cả hai kẹt ở mũi, vì lông mũi lọc được mọi loại bụi', en: 'Both stop in the nose, as nose hairs filter every kind of dust' }, feedback: { vi: 'Lông mũi không giữ được hết hạt mịn cỡ PM2.5.', en: 'Nose hairs cannot hold back all PM2.5-sized particles.' } },
              { text: { vi: 'Cả hai vào tới phế nang, vì cùng bay theo hơi thở', en: 'Both reach the alveoli, as they travel in the same breath' }, feedback: { vi: 'Cùng một hơi thở, nhưng hạt to phần lớn đã bị giữ lại ở mũi và họng.', en: 'Same breath, but most big grains are caught in the nose and throat.' } }
            ],
            explain: { vi: 'Hạt càng nhỏ càng dễ qua hàng rào ở mũi. PM2.5 có đường kính từ 2,5 µm trở xuống nên có thể vào sâu tới phế nang.', en: 'The smaller the particle, the easier it passes the nose. PM2.5 is 2.5 µm across or less, so it can reach the alveoli.' } } },
          { type: 'callout', kind: 'tip', text: { vi: '**An toàn hô hấp:** Bạn bị hen, bệnh tim phổi làm theo kế hoạch của bác sĩ. **Khó thở, tức ngực:** dừng ngay, báo người lớn. Không nói hết câu, môi tím, thở rất nhanh: **gọi 115**.', en: '**Breathing safety:** Students with asthma or heart/lung conditions follow their doctor’s plan. **Short of breath, tight chest:** stop, tell an adult. Cannot finish a sentence, blue lips, very fast breathing: **call 115**.' } },
          { type: 'check', question: { id: 'b8aq-c2', type: 'mcq',
            prompt: { vi: 'Cùng đứng ở sân có AQI cao, vì sao người chạy bộ hít nhiều bụi mịn hơn người ngồi yên?', en: 'In the same high-AQI yard, why does a runner inhale far more PM2.5 than someone sitting still?' },
            options: [
              { text: { vi: 'Chạy nhanh thì gió đẩy hạt bụi thấm qua da mặt', en: 'Running makes wind that pushes dust through the skin' }, feedback: { vi: 'Bụi mịn vào phổi qua mũi và miệng, không qua da mặt.', en: 'Fine dust enters the lungs through the nose and mouth, not the skin.' } },
              { text: { vi: 'Thở nhanh và sâu hơn nên nhiều khí bẩn qua phổi', en: 'Faster, deeper breaths pass more dirty air through' }, correct: true, feedback: { vi: 'Chuẩn! Mỗi phút có nhiều không khí qua phổi hơn. Người chạy còn hay thở bằng miệng, bỏ qua lông mũi.', en: 'Spot on! More air goes through the lungs each minute. Runners also breathe through the mouth, skipping the nose filter.' } },
              { text: { vi: 'Người ngồi yên được lông mũi lọc sạch hết bụi', en: 'A seated person has all the dust filtered by the nose' }, feedback: { vi: 'Người ngồi yên vẫn hít bụi mịn, chỉ là ít hơn vì mỗi phút hít ít không khí hơn.', en: 'A seated person still inhales fine dust, just less, because they take in less air per minute.' } },
              { text: { vi: 'Người chạy làm chỉ số AQI ở quanh mình tăng cao', en: 'The runner makes the AQI around the body go up' }, feedback: { vi: 'Hai người ở cùng một sân, cùng AQI. Khác nhau là lượng không khí mỗi người hít vào.', en: 'Both are in the same yard with the same AQI. The difference is how much air each breathes in.' } }
            ],
            explain: { vi: 'Cùng một bầu không khí, ai hít nhiều không khí hơn thì hít nhiều bụi hơn. Vì vậy ngày bẩn nên bớt chạy nhảy mạnh.', en: 'In the same air, whoever breathes more air takes in more dust. So on dirty days, ease off hard exercise.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn ô: đọc biểu đồ theo giờ, sáu ô màu của VN_AQI, bụi trong phổi, ngôi nhà và bạn chạy bộ.', en: 'Four boxes: an hourly chart, the six VN_AQI colours, dust in the lungs, a house and a runner.' },
          caption: { vi: 'Đọc số đo theo giờ, tra mức, rồi chọn việc phù hợp.', en: 'Read the hourly values, find the band, then choose what to do.' }
        },
        keyPoints: [
          { svg: kpChart, alt: { vi: 'Biểu đồ đoạn thẳng có năm chấm cao thấp khác nhau.', en: 'A line chart with five points at different heights.' },
            text: { vi: 'So VN_AQI giữa các giờ trước khi ra ngoài.', en: 'Compare hourly VN_AQI before going out.' } },
          { svg: kpScale, alt: { vi: 'Sáu ô màu của VN_AQI: xanh, vàng, da cam, đỏ, tím, nâu.', en: 'The six VN_AQI colours: green, yellow, orange, red, purple, brown.' },
            text: { vi: 'Mỗi mức VN_AQI có lời khuyên riêng.', en: 'Each VN_AQI band has its own advice.' } },
          { svg: kpLung, alt: { vi: 'Hai lá phổi có vài hạt bụi mịn bên trong.', en: 'Two lungs with a few fine dust particles inside.' },
            text: { vi: 'Bụi càng mịn càng dễ vào sâu trong phổi.', en: 'Finer dust gets deeper into the lungs.' } },
          { svg: kpAct, alt: { vi: 'Một ngôi nhà và một bạn đang chạy.', en: 'A house and a runner.' },
            text: { vi: 'Không khí bẩn: đổi giờ, giảm vận động mạnh.', en: 'Dirty air: change time, ease off exercise.' } }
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
              alt: { vi: 'Biểu đồ VN_AQI của một ngày khác (giả sử): 6h 155, 8h 170, 10h 125, 12h 90, 14h 80, 16h 95, 18h 140, 20h 165.', en: 'VN_AQI for another day (assumed): 06:00 155, 08:00 170, 10:00 125, 12:00 90, 14:00 80, 16:00 95, 18:00 140, 20:00 165.' }
            },
            prompt: { vi: 'Biểu đồ trên ghi VN_AQI của một ngày khác (giả sử). Hai mốc giờ nào có VN_AQI cao nhất trong các giờ đã đo?', en: 'The chart above shows VN_AQI for another day (assumed). Which two of the measured hours have the highest VN_AQI?' },
            options: [
              { text: { vi: '8 giờ và 20 giờ', en: '08:00 and 20:00' }, correct: true, feedback: { vi: 'Đúng! Hai điểm này nằm cao nhất trên biểu đồ.', en: 'Right! These two points sit highest on the chart.' } },
              { text: { vi: '12 giờ và 14 giờ', en: '12:00 and 14:00' }, feedback: { vi: 'Hai điểm này nằm thấp nhất, dưới vạch 100.', en: 'These two points are the lowest, below the 100 line.' } },
              { text: { vi: '6 giờ và 18 giờ', en: '06:00 and 18:00' }, feedback: { vi: 'Đường đông xe chưa chắc là AQI cao nhất. Đọc độ cao từng điểm trên biểu đồ.', en: 'Rush hour is not always the highest AQI. Read the height of each point.' } },
              { text: { vi: '6 giờ và 8 giờ', en: '06:00 and 08:00' }, feedback: { vi: '8 giờ đúng rồi. So lại điểm 6 giờ với điểm cuối cùng bên phải.', en: '08:00 is right. Compare the 06:00 point with the last one on the right.' } }
            ],
            explain: { vi: 'Đọc độ cao từng điểm rồi so với nhau. Biểu đồ cho biết giờ nào cao, chưa cho biết vì sao. Xe cộ hay gió yếu chỉ là những lí do có thể.', en: 'Read each point and compare heights. The chart shows when AQI is high, not why. Traffic or weak wind are only possible reasons.' } },

          { id: 'b8aq-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Từ 01/01/2026, QCVN 05:2023/BTNMT đặt giới hạn PM2.5 trung bình 24 giờ là 45 µg/m³. Giả sử trạm đo được 90 µg/m³. Mức này vượt giới hạn bao nhiêu phần trăm?', en: 'From 1 Jan 2026, QCVN 05:2023/BTNMT sets the 24-hour PM2.5 limit at 45 µg/m³. Assume a station records 90 µg/m³. By what percentage is this over the limit?' },
            answer: 100, tolerance: 0, unit: { vi: '%', en: '%' },
            commonErrors: [
              { value: 200, feedback: { vi: 'Con đang so cả mức đo với giới hạn. Đề chỉ hỏi phần vượt lên trên giới hạn.', en: 'You compared the whole reading with the limit. The question asks only for the part above the limit.' } },
              { value: 45, feedback: { vi: 'Đó là phần vượt tính bằng µg/m³. Hãy đổi ra phần trăm của giới hạn.', en: 'That is the excess in µg/m³. Now turn it into a percentage of the limit.' } }
            ],
            wrongFeedback: { vi: 'Tìm phần vượt trước. Sau đó so phần vượt với giới hạn, không so với mức đo.', en: 'Find the excess first. Then compare it with the limit, not with the reading.' },
            explain: { vi: 'Phần vượt là 90 − 45 = 45 µg/m³, bằng đúng giới hạn, nên vượt 100%. Đây là nồng độ bụi, không phải chỉ số VN_AQI.', en: 'The excess is 90 − 45 = 45 µg/m³, equal to the limit itself, so it is 100% over. This is a dust concentration, not a VN_AQI value.' } },

          { id: 'b8aq-p3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một lớp học sát đường. Trạm gần trường (giả sử) ghi VN_AQI lúc 8 giờ là 185, lúc 14 giờ là 75. Lớp nên dùng cửa sổ thế nào?', en: 'A classroom faces a busy road. A nearby station (assumed) reads VN_AQI 185 at 08:00 and 75 at 14:00. How should the class use its windows?' },
            options: [
              { text: { vi: 'Mở rộng cửa phía đường lúc 8 giờ, tới 14 giờ thì khép lại', en: 'Open the road windows wide at 08:00 and close them at 14:00' }, feedback: { vi: 'Làm ngược rồi: 8 giờ là lúc không khí bẩn hơn.', en: 'That is backwards: 08:00 is the dirtier time.' } },
              { text: { vi: '8 giờ khép bớt cửa phía đường, chiều xem lại số đo rồi thông gió', en: 'Partly close road windows at 08:00; re-check later, then ventilate' }, correct: true, feedback: { vi: 'Đúng! 75 thấp hơn 185 nhiều. Nhưng AQI đổi theo giờ, nên xem lại số đo mới rồi hãy mở.', en: 'Right! 75 is much lower than 185. But AQI changes by the hour, so check the new reading before opening.' } },
              { text: { vi: 'Khép hết cửa cả ngày, vì thông gió lúc nào cũng đưa bụi vào', en: 'Keep all windows shut all day, as fresh air always brings in dust' }, feedback: { vi: 'Lớp đông người mà không thông gió thì CO₂ tăng, dễ ngột ngạt. Cần chọn lúc không khí sạch hơn.', en: 'A full classroom without fresh air builds up CO₂ and feels stuffy. Choose a cleaner time instead.' } },
              { text: { vi: 'Lúc nào cũng mở như nhau, vì bụi mịn không vào được trong nhà', en: 'Open them the same all day, as fine dust cannot get indoors' }, feedback: { vi: 'Bụi mịn theo không khí vào nhà qua cửa và khe hở.', en: 'Fine dust drifts indoors with the air through windows and gaps.' } }
            ],
            explain: { vi: 'So hai số đo để chọn lúc mở cửa. Lớp vẫn cần thông gió, và luôn xem số đo mới nhất trước khi quyết định.', en: 'Compare the readings to choose when to open. The class still needs fresh air, so check the latest reading before deciding.' } },

          { id: 'b8aq-p4', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh nhìn ra bầu trời nắng ráo, không thấy khói mù nên khẳng định: "Trời trong thế này thì không khí chắc chắn sạch, khỏi cần kiểm tra AQI." Minh sai ở đâu?', en: 'Seeing a bright sky with no visible fog, Minh says: "Clear weather guarantees clean air, no need to check AQI." What is his mistake?' },
            options: [
              { text: { vi: 'Bụi mịn và khí bẩn có thể nhiều mà mắt vẫn không thấy', en: 'Fine dust and gases can be high yet unseen by the eye' }, correct: true, feedback: { vi: 'Chuẩn! Trời sáng vẫn có thể có nhiều PM2.5 hoặc ozone. Phải xem số đo.', en: 'Spot on! A bright sky can still hold a lot of PM2.5 or ozone. Check the reading.' } },
              { text: { vi: 'AQI chỉ đo mùi khói, nên phải ngửi chứ không nhìn trời', en: 'AQI measures only smoke smell, so sniff instead of looking' }, feedback: { vi: 'AQI tính từ nồng độ bụi và khí đo bằng máy, không dựa vào mùi.', en: 'AQI comes from dust and gas levels measured by instruments, not from smell.' } },
              { text: { vi: 'Trời càng nắng thì bụi mịn lúc nào cũng càng nhiều hơn', en: 'The sunnier it is, the more fine dust there always is' }, feedback: { vi: 'Không phải lúc nào cũng vậy. Bụi còn tuỳ gió, mưa, xe cộ và khói đốt.', en: 'Not always. Dust also depends on wind, rain, traffic and smoke.' } },
              { text: { vi: 'Phải nhìn trời lúc trưa, vì buổi sáng mắt chưa thấy rõ', en: 'Look at noon instead, as eyes cannot see well in the morning' }, feedback: { vi: 'Nhìn giờ nào cũng vậy: mắt không đo được bụi mịn.', en: 'The time does not matter: eyes cannot measure fine dust.' } }
            ],
            explain: { vi: 'Bụi mịn PM2.5 siêu nhỏ và các khí ô nhiễm không thể đánh giá chính xác bằng mắt thường; cần xem số liệu quan trắc VN_AQI.', en: 'Microscopic PM2.5 and pollutant gases cannot be judged reliably by eye; always check VN_AQI readings.' } },

          { id: 'b8aq-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'VN_AQI đang là 175 (mức Xấu, giả sử). Hoa phải đi bộ 10 phút về nhà. Khẩu trang nào giúp bớt hít bụi mịn nhất?', en: 'VN_AQI is 175 (Bad, assumed). Hoa must walk home for 10 minutes. Which mask best cuts the fine dust she breathes in?' },
            options: [
              { text: { vi: 'Loại lọc được bụi mịn, đúng cỡ, ôm kín mũi và miệng', en: 'One made to filter fine dust, in her size, sealing nose and mouth' }, correct: true, feedback: { vi: 'Đúng! Phải vừa lọc được, vừa kín, như loại N95 hoặc KN95 cỡ nhỏ. Đi thẳng về nhà. Nếu khó thở thì tháo ra, dừng lại và báo người lớn.', en: 'Right! It must both filter and fit, such as a small N95 or KN95 type. Walk straight home. If breathing gets hard, take it off, stop and tell an adult.' } },
              { text: { vi: 'Hai khẩu trang vải mỏng đeo chồng lên nhau cho dày hơn', en: 'Two thin cloth masks worn together to make them thicker' }, feedback: { vi: 'Vải mỏng để lọt nhiều hạt mịn, thêm một lớp vẫn hở ở hai bên.', en: 'Thin cloth lets many fine particles through, and two layers still gap at the sides.' } },
              { text: { vi: 'Loại lọc bụi mịn cỡ người lớn, đeo còn hở ở hai bên má', en: 'An adult-size fine-dust mask that leaves gaps at the cheeks' }, feedback: { vi: 'Lọc tốt nhưng hở thì không khí bẩn đi qua kẽ hở mà vào.', en: 'A good filter with gaps lets dirty air in around the edges.' } },
              { text: { vi: 'Khẩu trang vải nhúng nước cho ướt để bụi dính lại hết', en: 'A cloth mask soaked in water so that all the dust sticks to it' }, feedback: { vi: 'CDC ghi thở qua vải ướt không ngăn được khói bụi. Vải ướt còn làm khó thở hơn.', en: 'The CDC says breathing through wet cloth does not protect from smoke. Wet cloth also makes breathing harder.' } }
            ],
            explain: { vi: 'US EPA và CDC (2026): khẩu trang lọc bụi mịn chỉ có ích khi ôm sát mặt, không hở. Khẩu trang không làm không khí sạch, nên vẫn cần ở ngoài trời ít đi. Bạn bị hen hỏi bác sĩ trước.', en: 'US EPA and CDC (2026): a fine-dust mask helps only when it fits snugly with no gaps. It does not clean the air, so still spend less time outdoors. Students with asthma should ask a doctor first.' } },

          { id: 'b8aq-p6', type: 'mcq', kind: 'explain',
            prompt: { vi: 'VN_AQI = 140 (mức Kém). Tuấn nói: "Mức này chỉ hại người già, lớp 8 cứ chạy hết sức." Vì sao Tuấn nói chưa đúng?', en: 'VN_AQI = 140 (Poor). Tuan says, "This only harms older people; Grade 8 can run flat out." Why is he not right?' },
            options: [
              { text: { vi: 'Trẻ em cũng thuộc nhóm nhạy cảm, không riêng gì người già', en: 'Children are in the sensitive group too, not only older people' }, correct: true, feedback: { vi: 'Chuẩn! QĐ 1459 kể cả người già, trẻ em, người có bệnh hô hấp hoặc tim mạch vào nhóm này.', en: 'Spot on! Decision 1459 lists older people, children and those with lung or heart disease in this group.' } },
              { text: { vi: 'Mức 140 đã là Nguy hại, mọi người phải ở yên trong nhà', en: '140 is already Hazardous, so everyone must stay indoors' }, feedback: { vi: 'Nguy hại bắt đầu từ 301. Mức Kém là 101–150, chưa phải ở yên trong nhà.', en: 'Hazardous starts at 301. Poor is 101–150 and does not mean staying in.' } },
              { text: { vi: 'Mức 140 chỉ hại người đang ốm, ai khoẻ thì không cần để ý', en: '140 harms only people who are ill; healthy ones can ignore it' }, feedback: { vi: 'Nhóm nhạy cảm còn có người già và trẻ em, kể cả khi đang khoẻ.', en: 'Sensitive groups also include older people and children, even healthy ones.' } },
              { text: { vi: 'Mức 140 chỉ có hại khi đứng yên, còn chạy thì không sao', en: '140 is harmful only when standing still, not when running' }, feedback: { vi: 'Ngược lại: chạy thì thở nhiều hơn nên hít nhiều bụi hơn.', en: 'The opposite: running means breathing more, so more dust goes in.' } }
            ],
            explain: { vi: 'Mức Kém (101–150) đã ảnh hưởng tới người già, trẻ em và người có bệnh hô hấp, tim mạch. Ai khó thở hoặc tức ngực thì dừng ngay và báo người lớn.', en: 'Poor (101–150) already affects older people, children and those with lung or heart disease. Anyone short of breath or with a tight chest should stop and tell an adult.' } }
        ]
      },

      apply: {
        intro: { vi: 'Dùng ba số đo của một trạm đo (giả sử) ở trên để trả lời các tình huống.', en: 'Use the three readings from a monitoring station (assumed) above for these situations.' },
        figure: {
          svg: figApply,
          alt: { vi: 'Ba số VN_AQI giả sử: ngày 1 lặng gió 192, ngày 2 sau mưa 48, lúc 17 giờ trước trận bóng 125.', en: 'Three assumed VN_AQI readings: calm Day 1 192, Day 2 after rain 48, and 125 at 17:00 before the match.' }
        },
        questions: [
          { id: 'b8aq-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cùng 8 giờ sáng (giả sử): Ngày 1 lặng gió, VN_AQI = 192; Ngày 2 sau mưa, VN_AQI = 48. So hai ngày thế nào là đúng?', en: 'At 08:00 (assumed): calm Day 1 has VN_AQI = 192; Day 2, after rain, has VN_AQI = 48. Which comparison is right?' },
            options: [
              { text: { vi: 'Bụi mịn Ngày 1 nhiều gấp đúng 4 lần Ngày 2', en: 'Day 1 has exactly 4 times the fine dust of Day 2' }, feedback: { vi: 'AQI không tỉ lệ thuận với lượng bụi, nên chia 192 cho 48 không nói lên lượng bụi.', en: 'AQI is not proportional to dust, so dividing 192 by 48 does not tell the amount of dust.' } },
              { text: { vi: 'Từ mức Xấu xuống mức Tốt, lời khuyên đổi hẳn', en: 'From Bad down to Good, so the advice changes' }, correct: true, feedback: { vi: 'Chuẩn! 192 thuộc 151–200, còn 48 thuộc 0–50. Đọc theo mức rồi theo lời khuyên của mức đó.', en: 'Spot on! 192 is in 151–200 and 48 is in 0–50. Read the band, then follow its advice.' } },
              { text: { vi: 'Hai ngày cùng mức Trung bình, lịch tập giữ nguyên', en: 'Both days are Moderate, so training stays the same' }, feedback: { vi: 'Trung bình là 51–100. Cả hai số đều không nằm trong khoảng này.', en: 'Moderate is 51–100. Neither number falls in that range.' } },
              { text: { vi: 'Ngày 2 được chạy lâu gấp 4 lần so với Ngày 1', en: 'On Day 2 you may run 4 times as long as on Day 1' }, feedback: { vi: 'Chỉ số không dùng để nhân thời gian chạy. Hãy xem lời khuyên của từng mức.', en: 'The index is not for multiplying running time. Look at the advice for each band.' } }
            ],
            explain: { vi: 'Ví dụ chỉ tính theo PM2.5 trong bảng của QĐ 1459: 192 ứng với khoảng 139 µg/m³, 48 ứng với 24 µg/m³, tức gần 6 lần chứ không phải 4.', en: 'For example, using only PM2.5 in the Decision 1459 table, 192 matches about 139 µg/m³ and 48 matches 24 µg/m³: nearly 6 times, not 4.' } },

          { id: 'b8aq-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: '17 giờ, VN_AQI là 125 (mức Kém, giả sử). Câu lạc bộ định đá bóng 45 phút, trong đội có một bạn bị hen. Cách nào hợp lí nhất?', en: 'At 17:00 VN_AQI is 125 (Poor, assumed). The club plans 45 minutes of football, and one player has asthma. What is the best plan?' },
            options: [
              { text: { vi: 'Đá đủ 45 phút như mọi hôm, vì chưa tới mức Xấu', en: 'Play the full 45 minutes as usual, since it is not Bad yet' }, feedback: { vi: 'Mức Kém đã nên bớt tập kéo dài, vì trẻ em thuộc nhóm nhạy cảm.', en: 'At Poor, long exercise should already be cut, as children are a sensitive group.' } },
              { text: { vi: 'Cả đội tập nhẹ, ngắn hơn; bạn hen theo lời bác sĩ', en: 'Train lighter and shorter; asthma plan as the doctor advised' }, correct: true, feedback: { vi: 'Chuẩn! Mức Kém vẫn có thể ra ngoài nhưng nên nhẹ và ngắn. Bạn bị hen không thấy khoẻ thì nghỉ và báo người lớn.', en: 'Spot on! At Poor you may still go out, but keep it light and short. If the player with asthma feels unwell, rest and tell an adult.' } },
              { text: { vi: 'Chỉ bạn bị hen nghỉ, những bạn khác vẫn đá hết sức', en: 'Only the one with asthma rests; the others still play flat out' }, feedback: { vi: 'Các bạn khác cũng là trẻ em, nên cũng cần bớt chạy mạnh và bớt thời gian.', en: 'The others are children too, so they also need less hard running and less time.' } },
              { text: { vi: 'Cứ đá, ai khó thở thì ra ngồi nghỉ một lúc rồi vào lại', en: 'Play on; anyone short of breath sits out briefly, then returns' }, feedback: { vi: 'Nguy hiểm. Khó thở là phải dừng hẳn và báo người lớn ngay, không vào sân lại.', en: 'That is dangerous. Shortness of breath means stopping for good and telling an adult at once, not going back on.' } }
            ],
            explain: { vi: 'QĐ 1459, mức Kém: học sinh vẫn có thể ra ngoài nhưng giảm vận động mạnh và kéo dài. Ai không nói hết câu, môi tím hoặc thở rất nhanh thì gọi 115 ngay.', en: 'Decision 1459, Poor: students may still go out but should cut hard and long exercise. If anyone cannot finish a sentence, has blue lips or breathes very fast, call 115 at once.' } },

          { id: 'b8aq-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Biểu đồ AQI đặt 6, 7, 12, 13 giờ cách đều nhau, dù khoảng cách thật là 1 giờ, 5 giờ, 1 giờ. Nhìn độ dốc có so được AQI tăng nhanh hay chậm không?', en: 'An AQI chart spaces 06:00, 07:00, 12:00 and 13:00 equally, though the real gaps are 1, 5 and 1 hours. Can you compare how fast AQI rises just from the slope?' },
            options: [
              { text: { vi: 'Không, vì trục ngang vẽ không đúng tỉ lệ thời gian', en: 'No, the x-axis is not to scale with time' }, correct: true, feedback: { vi: 'Đúng! Đoạn 5 giờ bị vẽ dài bằng đoạn 1 giờ, nên trông dốc hơn thật.', en: 'Right! The 5-hour gap is drawn as short as a 1-hour gap, so it looks steeper than it is.' } },
              { text: { vi: 'Có, đoạn nào dốc hơn thì AQI tăng nhanh hơn', en: 'Yes, a steeper segment means a faster rise' }, feedback: { vi: 'Chỉ đúng khi trục ngang đúng tỉ lệ. Ở đây đoạn 7–12 giờ kéo dài 5 giờ.', en: 'True only if the x-axis is to scale. Here the 07:00–12:00 segment lasts 5 hours.' } },
              { text: { vi: 'Có, miễn là đọc đúng AQI ở hai đầu mỗi đoạn', en: 'Yes, if you read the AQI at both ends correctly' }, feedback: { vi: 'Đọc đúng AQI mới được một nửa. Còn phải chia cho số giờ của đoạn đó.', en: 'Reading AQI is only half. You must also divide by the hours in that segment.' } },
              { text: { vi: 'Không, giờ đo không đều thì chẳng so được gì', en: 'No, uneven times mean nothing can be compared' }, feedback: { vi: 'Vẫn so được: chia mức tăng AQI cho số giờ, hoặc vẽ lại trục đúng tỉ lệ.', en: 'You still can: divide the AQI rise by the hours, or redraw the axis to scale.' } }
            ],
            explain: { vi: 'Nếu khoảng cách ngang tỉ lệ đúng với thời gian thì so độ dốc được. Ở đây phải tính mức đổi AQI mỗi giờ (ΔAQI/Δt) cho từng đoạn.', en: 'If horizontal spacing is to scale with time, slopes can be compared. Here you must work out the AQI change per hour (ΔAQI/Δt) for each segment.' } }
        ],
        mission: {
          vi: 'Chiều nay con xem VN_AQI nơi mình sống cùng người lớn. Nhớ xem trang đó có ghi **VN_AQI** không: ứng dụng nước ngoài có thể dùng thang khác, nên cùng không khí mà số khác nhau.',
          en: 'This afternoon, check your local VN_AQI with an adult. Make sure the page says **VN_AQI**: foreign apps may use another scale, so the same air can show a different number.'
        }
      },

      review: {
        cards: [
          { id: 'b8aq-r1', front: { vi: 'Theo QĐ 1459/QĐ-TCMT (2019), khoảng VN_AQI nào phù hợp cho hoạt động ngoài trời?', en: 'Under Decision 1459/QD-TCMT (2019), which VN_AQI range suits outdoor activities?' },
            back: { vi: 'Mức Tốt (0–50, xanh) và Trung bình (51–100, vàng). Ở mức Trung bình, người nhạy cảm (có trẻ em) nên để ý ho, khó thở. Từ 101 bắt đầu giảm vận động mạnh.', en: 'Good (0–50, green) and Moderate (51–100, yellow). At Moderate, sensitive people, including children, should watch for coughing or breathlessness. From 101, cut hard exercise.' } },
          { id: 'b8aq-r2', front: { vi: 'Vì sao bụi mịn PM2.5 nguy hiểm hơn bụi thô thông thường?', en: 'Why is PM2.5 more hazardous to lungs than coarse dust?' },
            back: { vi: 'Hạt có đường kính ≤ 2,5 µm nên vượt qua lông mũi, chất nhầy đi sâu tận phế nang.', en: 'Particles ≤ 2.5 µm slip past nasal hairs and mucus deep into the alveoli.' } },
          { id: 'b8aq-r3', front: { vi: 'Vì sao không được lấy hai số VN_AQI chia cho nhau (ví dụ 192 ÷ 48 = 4) để kết luận bụi gấp 4 lần?', en: 'Why can you not divide two VN_AQI numbers (like 192 ÷ 48) to say dust is 4 times higher?' },
            back: { vi: 'VN_AQI là thang điểm, không tỉ lệ thuận với nồng độ bụi (µg/m³). Hãy đọc theo mức rồi theo lời khuyên của mức đó.', en: 'VN_AQI is a scale, not proportional to dust concentration (µg/m³). Read the band, then follow its advice.' } },
          { id: 'b8aq-r4', front: { vi: 'Theo QĐ 1459, khi VN_AQI ở mức Xấu (151–200), trẻ em nên làm gì?', en: 'Under Decision 1459, what should children do when VN_AQI is Bad (151–200)?' },
            back: { vi: 'Ở trong nhà, giảm vận động mạnh; phải ra ngoài thì đeo khẩu trang lọc bụi mịn, ôm kín. Khó thở thì dừng ngay, báo người lớn, gọi 115 nếu không đỡ. Bạn bị hen theo kế hoạch của bác sĩ.', en: 'Stay indoors and cut hard exercise; if you must go out, wear a well-fitting fine-dust mask. If short of breath, stop, tell an adult and call 115 if it does not ease. With asthma, follow the doctor’s plan.' } },
          { id: 'b8aq-r5', front: { vi: 'Biểu đồ AQI vẽ 6h, 7h, 12h, 13h cách đều nhau trên trục ngang, dù các khoảng là 1, 5, 1 giờ. Cần lưu ý gì?', en: 'An AQI chart draws 06:00, 07:00, 12:00, 13:00 equally spaced though the gaps are 1, 5, 1 hours. What should you watch for?' },
            back: { vi: 'Độ dốc nhìn thấy gây hiểu lầm; hãy tính ΔAQI/Δt (mức đổi AQI mỗi giờ). Nếu trục ngang tỉ lệ đúng với thời gian thì vẫn so được độ dốc.', en: 'Visual slope misleads; compute ΔAQI/Δt (AQI change per hour). If the x-axis is to scale with time, slopes can still be compared.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
