/* p9-rooftop-solar — Mấy tấm pin cho mái nhà?
 * Liên môn: KHTN 9 (năng lượng tái tạo, công suất và năng lượng điện) × Toán 9 (bất phương trình bậc nhất).
 * Nguồn (đọc ngày 2026-12-25; hình tự vẽ, không chép chữ hay hình):
 * - EVN, văn bản 364/EVN-KDMBD ngày 20/01/2026, bảng "Theoretical monthly PVout coefficients for 2026" (kWh/kWp, theo tháng, 34 tỉnh thành). Đọc trực tiếp ảnh bảng trên trang EVN:
 *   https://en.evn.com.vn/d/en-US/news/Announcement-of-PVout-coefficient-for-2026-to-be-used-in-calculating-self-produced-and-self-consumed-rooftop-solar-power-output-60-206-501258
 *   Mọi số theo tháng trong bài và trong trò lấy từ bảng này. Cộng 12 tháng: Lâm Đồng 1 583, Điện Biên 1 431, TP.HCM 1 426, Cần Thơ 1 277, Bắc Ninh 916, Hà Nội 912. Đây là số LÍ THUYẾT.
 * - VietNamNet Global, 05/09/2026: cùng các tổng năm; PVout không phải thước đo hoàn vốn; phát mạnh nhất khoảng 10–14 giờ.
 *   https://vietnamnet.vn/en/rooftop-solar-lam-dong-leads-vietnam-in-power-output-hanoi-trails-2552213.html
 * - PVEducation, giờ nắng đỉnh = bức xạ trung bình ngày tính bằng kWh/m² (chỉ đọc trích đoạn): https://pveducation.org/node/61
 *   Vì vậy PVout / 365 KHÔNG phải giờ nắng đỉnh; bài gọi là "sản lượng riêng mỗi ngày" (kWh/kWp/ngày).
 * - PVEducation, Nominal Operating Cell Temperature: tấm pin gắn liền mái, không thoáng mặt sau, thường nóng thêm 10 °C hoặc hơn.
 *   https://www.pveducation.org/pvcdrom/modules-and-arrays/nominal-operating-cell-temperature
 * - PVEducation, Bypass Diodes: https://www.pveducation.org/pvcdrom/modules-and-arrays/bypass-diodes
 * - Penn State AE 868: tấm 60 tế bào chia 3 nhóm 20, mỗi nhóm một diode bắc cầu; che một tế bào mất khoảng 30% công suất.
 *   https://courses.ems.psu.edu/ae868/book/export/html/875
 * - NREL, PVWatts V5 (−0,47 và −0,35 %/°C) và bản sửa 2019 (−0,38 và −0,30 %/°C): hệ số nhiệt độ công suất; chỉ đọc trích đoạn. https://www.osti.gov/biblio/1158421
 * - Ohio State University Extension, On-Farm Solar Electric System Safety (2015): còn nắng thì không tắt được tấm pin. https://ohioline.osu.edu/factsheet/CDFS-4105
 * Giả sử: công suất tấm pin, nhu cầu điện, hệ số −0,35 %/°C của câu p2. Bài không nêu giá điện hay mức bán điện dư vì các số này hay đổi.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', LINE = '#334155', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', SUN = '#facc15';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function L(x, y, vi, en, fill, anchor) { return T(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function rect(x, y, w, h, fill, stroke, rx, more) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx == null ? 10 : rx) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"' + (more || '') + '/>'; }
  function path(d, stroke, width, fill, more) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + (width || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function tick(cx, cy) { return path('M' + (cx - 11) + ',' + cy + ' l8,9 l15,-18', GREEN, 6); }
  function cross(cx, cy) { return path('M' + (cx - 10) + ',' + (cy - 10) + ' l20,20 M' + (cx + 10) + ',' + (cy - 10) + ' l-20,20', RED, 6); }
  function sun(x, y, r) {
    var s = '<circle class="sun" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + SUN + '" stroke="' + AMBER + '" stroke-width="2.5"/>', d = '';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; d += 'M' + r1(x + (r + 5) * Math.cos(a)) + ',' + r1(y + (r + 5) * Math.sin(a)) + ' L' + r1(x + (r + 12) * Math.cos(a)) + ',' + r1(y + (r + 12) * Math.sin(a)) + ' '; }
    return s + path(d.trim(), AMBER, 3);
  }
  /** A solar panel seen from the front, with a frame of cells along its top and bottom edges; a label fits in the middle. */
  function panel(x, y, w, h) {
    var s = rect(x, y, w, h, '#dbeafe', BLUE, 6, ' class="panel"'), n = Math.round(w / 22), c = (w - 8) / n;
    for (var i = 0; i < n; i++) s += [y + 4, y + h - 14].map(function (z) { return '<rect x="' + r1(x + 4 + i * c + 1) + '" y="' + z + '" width="' + r1(c - 2) + '" height="10" fill="' + BLUE + '"/>'; }).join('');
    return s;
  }
  function cell(x, y, a, dark) { return '<rect class="' + (dark ? 'cell dark' : 'cell') + '" x="' + x + '" y="' + y + '" width="' + a + '" height="' + a + '" rx="4" fill="' + (dark ? '#475569' : '#93c5fd') + '" stroke="' + (dark ? INK : BLUE) + '" stroke-width="2"/>'; }
  function leaf(x, y, k) { return '<path class="leaf" d="M' + (x - 13 * k) + ',' + (y + 9 * k) + ' Q' + (x - 10 * k) + ',' + (y - 12 * k) + ' ' + (x + 13 * k) + ',' + (y - 10 * k) + ' Q' + (x + 10 * k) + ',' + (y + 12 * k) + ' ' + (x - 13 * k) + ',' + (y + 9 * k) + ' Z" fill="#ca8a04" stroke="#713f12" stroke-width="2"/>'; }

  /* ---------- Hook: the day of one panel ---------- */
  function figHook() {
    return card(path('M52,170 Q200,-70 348,170', AMBER, 3, null, ' stroke-dasharray="8 8"') + sun(66, 150, 15) + sun(200, 50, 15) + sun(334, 150, 15) +
      path('M20,204 H380', LINE, 4) + rect(142, 140, 116, 62, '#fef3c7', LINE, 0) + path('M128,140 L200,94 L272,140 Z', LINE, 3, '#fca5a5') + path('M212,98 L260,129', BLUE, 9) +
      L(200, 180, '550 Wp', '550 Wp') + L(66, 234, '6 giờ', '6:00') + L(334, 234, '18 giờ', '18:00'), 270);
  }

  /* ---------- Why ---------- */
  function rays(xs, a, b) { return xs.map(function (x) { return arrow(x, a, x, b, AMBER, 4); }).join(''); }
  function figRating() {
    return card(L(110, 30, '1 000 W/m²', '1,000 W/m²', AMBER) + rays([65, 110, 155], 64, 92) + panel(40, 100, 140, 84) + L(110, 150, '25 °C', '25 °C') + arrow(194, 142, 246, 142) +
      rect(258, 108, 124, 68, '#ffedd5', AMBER) + L(320, 140, '0,5 kW', '0.5 kW'), 202);
  }
  /* Power through one day, 6 h to 18 h: x = 50 + 296 (t − 6) / 12; the label value is the dashed line, 110 above the axis. A cloud passes at 14:30. */
  function dayPower(t) { return 0.86 * Math.pow(Math.max(0, Math.sin(Math.PI * (t - 6) / 12)), 1.3) * (1 - 0.6 * Math.exp(-Math.pow((t - 14.5) / 0.45, 2))); }
  function figDay() {
    var p = [], t;
    for (t = 6; t <= 18.001; t += 0.25) p.push(r1(50 + 296 * (t - 6) / 12) + ',' + r1(186 - 110 * dayPower(t)));
    var cloud = [[-14, 4, 11], [0, -2, 14], [14, 4, 11]].map(function (c) { return '<circle class="cloud" cx="' + (260 + c[0]) + '" cy="' + (112 + c[1]) + '" r="' + c[2] + '" fill="#cbd5e1"/>'; }).join('');
    return card(L(198, 30, 'mức ghi trên nhãn', 'value on the label', RED) + path('M50,76 H346', RED, 3, null, ' stroke-dasharray="8 6" class="rated"') +
      '<polyline class="power" points="' + p.join(' ') + '" fill="#fde68a" stroke="' + AMBER + '" stroke-width="4" stroke-linejoin="round"/>' + cloud + path('M50,186 H356', LINE, 3) +
      L(52, 216, '6 giờ', '6:00') + L(198, 216, '12 giờ', '12:00') + L(342, 216, '18 giờ', '18:00'), 250);
  }
  function figYield() {
    return card(panel(16, 28, 126, 88) + L(79, 80, '1 kWp', '1 kWp') + L(79, 150, 'Cần Thơ', 'Can Tho') + arrow(148, 70, 172, 70) + rect(180, 34, 206, 70, '#ffedd5', AMBER) + L(283, 66, '1 277 kWh/năm', '1,277 kWh/year') +
      arrow(270, 114, 270, 160) + L(286, 136, ': 365', '÷ 365', INK, 'start') + rect(180, 170, 206, 70, '#dcfce7', GREEN) + L(283, 202, '3,5 kWh/ngày', '3.5 kWh/day'), 256);
  }
  function figEnergy() {
    function one(x) { return panel(x, 18, 130, 76) + L(x + 65, 64, '1 kWp', '1 kWp') + arrow(x + 65, 102, x + 65, 132) + L(x + 65, 160, '3,5 kWh', '3.5 kWh', AMBER); }
    return card(one(40) + one(230) + rect(80, 194, 240, 64, '#dcfce7', GREEN) + L(200, 220, '2 · 3,5 = 7 kWh', '2 · 3.5 = 7 kWh'), 272);
  }
  /* 20 px for 1 kWh from x = 50; each panel gives 2 kWh; the need is 13 kWh */
  function figCount() {
    function row(y, n) {
      var s = L(26, y + 31, String(n), String(n));
      for (var i = 0; i < n; i++) s += '<rect class="unit" x="' + (50 + 40 * i) + '" y="' + y + '" width="40" height="46" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
      return s + (n * 2 >= 13 ? tick(358, y + 23) : cross(358, y + 23));
    }
    return card(L(310, 30, '13 kWh', '13 kWh', RED) + row(50, 6) + row(110, 7) + path('M310,40 V166', RED, 4, null, ' stroke-dasharray="8 6" class="need"') + L(200, 200, 'n ≥ 6,5 nên n = 7', 'n ≥ 6.5 so n = 7'), 238);
  }
  /* bars: power at 25 °C and at 55 °C with −0,35 % for 1 °C */
  function figHeat() {
    function one(x, c, fill, stroke) { var h = 100 * (1 - 0.0035 * (c - 25)); return panel(x, 66, 104, 94) + L(x + 52, 121, c + ' °C', c + ' °C', stroke) + rect(x + 120, 160 - h, 34, h, fill, stroke, 3, ' class="watt"'); }
    return card(L(200, 28, 'nắng như nhau', 'same sunlight', AMBER) + one(26, 25, '#bbf7d0', GREEN) + one(214, 55, '#fecaca', RED), 178);
  }
  function figSeries() {
    var s = path('M12,66 H388', LINE, 4);
    for (var i = 0; i < 5; i++) s += cell(32 + 72 * i, 40, 52, i === 2);
    return card(s + leaf(202, 66, 1.5) + L(200, 134, 'dòng điện bị cản', 'current held back', RED), 170);
  }
  function figBypass() {
    function grp(x, dark) { var s = rect(x, 24, 156, 72, '#ffffff', dark ? RED : GREEN, 8); for (var i = 0; i < 3; i++) s += cell(x + 10 + 48 * i, 40, 40, dark && i === 1); return s; }
    return card(path('M6,60 H394', LINE, 4) + grp(30, true) + leaf(108, 60, 1.1) + grp(222, false) + path('M16,60 V130 H204 V60', AMBER, 6) + path('M98,116 L122,130 L98,144 Z M122,116 V144', AMBER, 3, AMBER) +
      L(110, 176, 'đi vòng qua', 'goes around', AMBER) + L(300, 128, 'vẫn phát', 'still works', GREEN), 214);
  }

  /* ---------- Summary ---------- */
  function figSummary() {
    return card(panel(16, 18, 120, 76) + L(76, 64, 'kWp', 'kWp') + '<circle cx="152" cy="56" r="4" fill="' + INK + '"/>' + rect(168, 18, 216, 76, '#fef3c7', AMBER) + L(276, 54, 'kWh/kWp/ngày', 'kWh/kWp/day') + arrow(200, 102, 200, 132) +
      rect(90, 142, 220, 66, '#ffedd5', AMBER) + L(200, 169, 'kWh mỗi ngày', 'kWh per day') + arrow(200, 216, 200, 246) + L(200, 274, 'số tấm: làm tròn lên', 'panels: round up', BLUE) +
      L(200, 332, 'nóng, bóng che: bớt điện', 'heat, shade: less power', RED), 370);
  }

  /* ---------- Figures of questions ---------- */
  function figP2() { return card(L(110, 30, '1 000 W/m²', '1,000 W/m²', AMBER) + rays([65, 110, 155], 64, 92) + panel(40, 100, 140, 84) + L(110, 150, '65 °C', '65 °C', RED) + L(296, 150, '400 Wp', '400 Wp'), 202); }
  function figP3() {
    var rows = [['Lâm Đồng', 'Lam Dong', 139, 118], ['Điện Biên', 'Dien Bien', 112, 123], ['TP.HCM', 'HCMC', 110, 115], ['Hà Nội', 'Hanoi', 33, 110]];
    return card(L(226, 30, 'Tháng 2', 'February') + L(340, 30, 'Tháng 7', 'July') + rows.map(function (r, i) {
      var y = 68 + 60 * i;
      return rect(12, y, 376, 56, i % 2 ? '#ffffff' : '#e0f2fe', '#94a3b8', 8) + L(24, y + 23, r[0], r[1], INK, 'start') + L(226, y + 35, String(r[2]), String(r[2])) + L(340, y + 35, String(r[3]), String(r[3]));
    }).join(''), 316);
  }
  /* 60 cells in 3 groups of 20, each group two rows of 10; one leaf */
  function figP5() {
    var s = '';
    for (var g = 0; g < 3; g++) {
      s += rect(34, 12 + 74 * g, 332, 68, '#ffffff', LINE, 6, ' class="group"');
      for (var i = 0; i < 20; i++) s += cell(40 + 32 * (i % 10) + 1, 15 + 74 * g + 32 * Math.floor(i / 10), 29, g === 1 && i === 6);
    }
    return card(s + leaf(248, 104, 1), 240);
  }
  /* x = 56 + 26 (t − 6) */
  function figA2() {
    function day(y, name, dark) {
      return L(28, y + 31, name, name) + rect(56, y, 312, 46, '#fde68a', AMBER, 0, ' class="day"') + dark.map(function (d) { return rect(56 + 26 * (d[0] - 6), y, 26 * (d[1] - d[0]), 46, '#475569', INK, 0, ' class="shade"'); }).join('');
    }
    return card(day(16, 'A', [[6, 7], [17, 18]]) + day(84, 'B', [[11, 13]]) + L(56, 162, '6 giờ', '6:00') + L(212, 162, '12 giờ', '12:00') + L(346, 162, '18 giờ', '18:00'), 198);
  }

  KL.registerLesson({
    id: 'p9-rooftop-solar',
    version: 2,
    minutes: 25,
    summary: q(
      'Cùng dùng 300 kWh mỗi tháng, vì sao mái nhà ở Hà Nội cần nhiều tấm pin mặt trời hơn mái nhà ở TP.HCM?',
      'With the same 300 kWh of monthly use, why does a roof in Hanoi need more solar panels than one in Ho Chi Minh City?'
    ),
    terms: [
      { vi: 'công suất đỉnh (kWp)', en: 'peak capacity (kWp)', note: q('công suất của tấm pin đo trong điều kiện chuẩn: nắng 1 000 W/m², mặt pin 25 °C', 'the power of a panel in standard test conditions: 1,000 W/m² of sunlight, cells at 25 °C') },
      { vi: 'sản lượng riêng (PVout)', en: 'specific yield (PVout)', note: q('số kWh điện mà mỗi kWp pin cho trong một ngày, một tháng hoặc một năm', 'the kWh of electricity each kWp of panels gives in a day, a month or a year') },
      { vi: 'hệ số nhiệt độ công suất', en: 'power temperature coefficient', note: q('số phần trăm công suất thay đổi khi mặt pin nóng thêm 1 °C', 'the percent change in power when the cells get 1 °C hotter') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('VTV24: Điện mặt trời mái nhà giúp tiết kiệm tiền điện thế nào?', 'VTV24: How rooftop solar cuts the power bill (Vietnamese)'), url: 'https://www.youtube.com/watch?v=I-nslTMUxCs' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How peak sun hours determine solar panel count (tiếng Anh)', 'How peak sun hours determine solar panel count (English)'), url: search('peak sun hours calculate how many solar panels needed') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How partial shading and heat affect solar panels (tiếng Anh)', 'How partial shading and heat affect solar panels (English)'), url: search('partial shading bypass diode temperature coefficient solar panel') }
    ],
    steps: {
      hook: {
        scenario: q('Nhãn một tấm pin mặt trời ghi 550 Wp, tức là 0,55 kWp. Trời sáng từ 6 giờ đến 18 giờ. Có bạn nhẩm luôn: 0,55 · 12 = 6,6 kWh mỗi ngày.', 'A solar panel is labelled 550 Wp, which is 0.55 kWp. It is light from 6:00 to 18:00. A friend quickly works out 0.55 · 12 = 6.6 kWh a day.'),
        figure: { svg: figHook(), alt: q('Mái nhà có tấm pin 550 Wp; Mặt Trời ở ba vị trí lúc sáng, trưa và chiều.', 'A roof with a 550 Wp panel; the Sun at three places: morning, noon and evening.') },
        prompt: q('Ở TP.HCM, tính trung bình cả năm, mỗi ngày tấm pin này cho khoảng bao nhiêu điện?', 'In Ho Chi Minh City, on average over a year, about how much electricity does this panel give each day?'),
        options: [
          { text: q('Đúng 6,6 kWh', 'Exactly 6.6 kWh') },
          { text: q('Khoảng 8 kWh', 'About 8 kWh') },
          { text: q('Chưa tới 3 kWh', 'Less than 3 kWh') },
          { text: q('Khoảng 5 kWh', 'About 5 kWh') }
        ],
        answer: 2,
        reveal: q('Chưa tới 3 kWh, không được một nửa số bạn ấy nhẩm. Nắng sáng sớm và chiều muộn rất yếu, có hôm lại mây mưa. Tấm pin chỉ lên gần mức 550 W trong ít giờ quanh trưa. Vậy tính số kWh bằng cách nào cho đúng?', 'Less than 3 kWh, not even half of that quick guess. Sunlight is weak early and late in the day, and some days are cloudy or rainy. The panel gets near 550 W only for a few hours around noon. So how do we work out the kWh?')
      },

      explore: {
        intro: q('Con chọn trò, chọn một câu rồi tính nhẩm và đoán. Đoán xong hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.', 'Pick a game and a question, work it out in your head, then guess. The picture shows the result after your guess. Only the first guess of each question counts.'),
        widget: 'p9-rooftop-solar/roof-sizer',
        tasks: [
          { id: 'size-lam-dong', auto: true, text: q('Trò **Cần mấy tấm:** đoán đúng ngay lần đầu ở 4 câu.', 'Game **How many panels:** guess right the first time in 4 questions.') },
          { id: 'size-hcm', auto: true, text: q('Trò **So hai dàn pin:** đoán đúng ngay lần đầu ở 4 câu.', 'Game **Compare two arrays:** guess right the first time in 4 questions.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ số trên nhãn đến số tấm pin', 'From the label to the number of panels'),
            items: [
              { text: q('Tấm pin 0,5 kWp phát 0,5 kW trong điều kiện chuẩn: nắng 1 000 W/m², mặt pin 25 °C.', 'A 0.5 kWp panel gives 0.5 kW in standard conditions: 1,000 W/m² of light, cells at 25 °C.'),
                svg: figRating(), alt: q('Ánh sáng 1 000 W/m² chiếu vào tấm pin 25 °C, tấm pin phát 0,5 kW.', 'Light of 1,000 W/m² falls on a panel at 25 °C, and the panel gives 0.5 kW.') },
              { text: q('Nắng yếu lúc sáng sớm, chiều muộn và khi có mây; ban đêm thì không có. Công suất của pin đổi theo.', 'Real sunlight changes all day: weak in the morning and evening, lower under clouds, none at night. The panel’s power follows it.'),
                svg: figDay(), alt: q('Đường công suất từ 6 giờ đến 18 giờ, cao nhất quanh trưa, tụt xuống khi có mây, luôn dưới mức ghi trên nhãn.', 'The power curve from 6:00 to 18:00: highest around noon, a dip under a cloud, always below the value on the label.') },
              { text: q('Ở Cần Thơ, mỗi kWp cho khoảng 1 277 kWh một năm. Chia cho 365 ngày được sản lượng riêng 3,5 kWh mỗi ngày.', 'In Can Tho each kWp gives about 1,277 kWh a year. Divide by 365 days: a specific yield of 3.5 kWh a day.'),
                svg: figYield(), alt: q('1 kWp pin ở Cần Thơ cho 1 277 kWh một năm, chia 365 được 3,5 kWh một ngày.', 'In Can Tho 1 kWp gives 1,277 kWh a year; divided by 365 that is 3.5 kWh a day.') },
              { text: q('Nhân số kWp với sản lượng riêng thì ra điện năng. Dàn 2 kWp cho 2 · 3,5 = 7 kWh mỗi ngày.', 'Multiply the kWp by the specific yield to get the energy. A 2 kWp array there gives 2 · 3.5 = 7 kWh a day.'),
                svg: figEnergy(), alt: q('Hai khối pin 1 kWp, mỗi khối cho 3,5 kWh, cộng lại được 7 kWh.', 'Two 1 kWp blocks, each giving 3.5 kWh, make 7 kWh together.') },
              { text: q('Cần ít nhất 13 kWh, mỗi tấm cho 2 kWh: n · 2 ≥ 13, n ≥ 6,5. Phải lắp 7 tấm.', 'You need at least 13 kWh and each panel gives 2 kWh: n · 2 ≥ 13, n ≥ 6.5. Fit 7 panels.'),
                svg: figCount(), alt: q('6 tấm chưa tới vạch 13 kWh, 7 tấm vượt vạch.', '6 panels stop short of the 13 kWh line; 7 panels pass it.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Số theo tỉnh là hệ số lí thuyết năm 2026 của EVN. Mái thật còn tuỳ hướng mái, bụi, nóng và bóng che.', 'The figures by province are EVN’s theoretical values for 2026. A real roof also depends on its direction, dust, heat and shade.') },
          { type: 'callout', kind: 'tip', text: q('Giờ nắng đỉnh đo ánh sáng tới mái. Sản lượng riêng đo điện phát ra, nên nhỏ hơn vì đã trừ hao hụt. Đừng lẫn hai số này.', 'Peak sun hours measure the light reaching the roof. Specific yield measures the electricity made, so it is smaller: losses are taken off.') },
          {
            type: 'check',
            question: {
              id: 'p9rs-w1',
              type: 'mcq',
              prompt: q('Ở Thanh Hoá, mỗi kWp pin cho khoảng 129 kWh trong tháng Sáu nhưng chỉ 45 kWh trong tháng Hai. Lí do chính là gì?', 'In Thanh Hoa, each kWp of panels gives about 129 kWh in June but only 45 kWh in February. What is the main reason?'),
              options: [
                { text: q('Trời tháng Hai lạnh nên tấm pin thiếu nhiệt để phát điện', 'February is cold, so the panels lack heat to make power'), feedback: q('Có những nơi rất lạnh mà pin vẫn phát mạnh vào hôm nắng to. Con xem lại tấm pin nhận gì để làm ra điện.', 'In some very cold places panels work strongly on sunny days. Check again what a panel takes in to make electricity.') },
                { text: q('Tháng Hai ngày ngắn và nhiều mây nên ánh sáng tới pin ít hơn', 'February has short, cloudy days, so less light gets to them'), correct: true, feedback: q('Pin làm ra điện từ ánh sáng nhận được.', 'Panels make electricity from the light they receive.') },
                { text: q('Số kWp ghi trên nhãn tấm pin giảm đi khi sang tháng Hai', 'The kWp value on the panel label goes down in February'), feedback: q('Số trên nhãn đo trong phòng thử. Nó có đổi theo tháng không?', 'The label value is measured in a lab. Does it change with the month?') },
                { text: q('Tháng Hai thiếu hai, ba ngày nên tổng số kWh thấp hẳn đi', 'February is two or three days short, so the total is far lower'), feedback: q('Con thử chia mỗi số cho số ngày của tháng đó. Hai kết quả có gần bằng nhau không?', 'Divide each number by the days in that month. Are the two results close?') }
              ],
              explain: q('Chia theo ngày: tháng Sáu là 129 : 30 = 4,3 kWh, tháng Hai là 45 : 28 ≈ 1,6 kWh. Vậy không phải do thiếu ngày. Tháng Hai ở đó trời hay âm u, mưa phùn và ngày ngắn hơn.', 'Per day: June 129 ÷ 30 = 4.3 kWh, February 45 ÷ 28 ≈ 1.6 kWh. So missing days are not the cause. February there is often grey and drizzly, and the days are shorter.')
            }
          },
          {
            type: 'chain',
            title: q('Vì sao có lúc pin yếu hẳn đi', 'Why a panel sometimes gets much weaker'),
            items: [
              { text: q('Mặt pin càng nóng thì công suất càng giảm. Từ 25 °C trở lên, cứ thêm 1 °C thường mất khoảng 0,3 đến 0,4%.', 'The hotter the cells, the lower the power. Above 25 °C, each extra 1 °C usually costs about 0.3 to 0.4%.'),
                svg: figHeat(), alt: q('Cùng nắng, tấm pin 55 °C có cột công suất thấp hơn tấm pin 25 °C.', 'In the same sunlight, the 55 °C panel has a lower power bar than the 25 °C one.') },
              { text: q('Các tế bào pin mắc nối tiếp nên dòng điện qua lần lượt từng ô. Một ô bị che kín sẽ cản cả nhóm.', 'The cells are wired in series, so the current passes through them one by one. One covered cell holds back its whole group.'),
                svg: figSeries(), alt: q('Năm tế bào nối tiếp, ô ở giữa bị lá che nên dòng điện bị cản.', 'Five cells in series; a leaf covers the middle one and the current is held back.') },
              { text: q('Diode bắc cầu mở đường cho dòng điện đi vòng qua nhóm ấy. Nhóm có ô bị che tạm nghỉ, nhóm khác vẫn phát.', 'A bypass diode opens a path around that group. The group with the covered cell rests; the others still work.'),
                svg: figBypass(), alt: q('Hai nhóm tế bào; dòng điện đi vòng qua nhóm có ô bị lá che, nhóm kia vẫn phát.', 'Two groups of cells; the current goes around the group with a covered cell while the other still works.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Còn nắng là tấm pin còn điện, kể cả khi đã ngắt cầu dao trong nhà. Đừng trèo mái, đừng chạm dây. Lắp và sửa là việc của thợ.', 'While there is light, a panel is live, even with the house switch off. Do not climb the roof or touch the wires. Leave fitting and repairs to trained workers.') },
          { type: 'callout', kind: 'myth', text: q('“Trời càng nóng, pin càng khoẻ.” Sai. Pin cần ánh sáng, còn nóng quá thì yếu đi.', '“The hotter the day, the better the panel.” False. Panels need light; too much heat makes them weaker.') },
          { type: 'callout', kind: 'myth', text: q('“Nhà có pin là khỏi cần điện lưới.” Chưa chắc. Ban đêm pin không phát, phải có điện lưới hoặc bộ lưu trữ.', '“With panels you no longer need the grid.” Not always. Panels give nothing at night, so you need the grid or a storage battery.') }
        ]
      },

      summary: {
        figure: { svg: figSummary(), alt: q('Lấy kWp nhân sản lượng riêng ra kWh mỗi ngày, tìm số tấm rồi làm tròn lên; nóng và bóng che làm bớt điện.', 'kWp times specific yield gives kWh per day; find the number of panels and round up; heat and shade cut the power.') },
        keyPoints: [
          { svg: figEnergy(), alt: q('2 kWp nhân 3,5 được 7 kWh mỗi ngày.', '2 kWp times 3.5 gives 7 kWh a day.'), text: q('Điện năng = số kWp · sản lượng riêng của nơi lắp.', 'Energy = kWp · specific yield of the place.') },
          { svg: figCount(), alt: q('6 tấm chưa đủ 13 kWh, 7 tấm thì đủ.', '6 panels fall short of 13 kWh; 7 are enough.'), text: q('Cần “ít nhất” thì làm tròn số tấm lên.', 'When you need “at least”, round the panels up.') },
          { svg: figHeat(), alt: q('Tấm pin nóng có cột công suất thấp hơn.', 'The hot panel has a lower power bar.'), text: q('Mặt pin nóng hoặc bị che thì công suất giảm.', 'Hot or shaded panels give less power.') }
        ],
        links: [
          { lesson: 'p9-electric-power', note: q('Ôn lại công suất (W, kW) và năng lượng điện (kWh).', 'Review electric power (W, kW) and electric energy (kWh).') },
          { lesson: 'm9-inequalities', note: q('Ôn lại cách giải bất phương trình bậc nhất một ẩn.', 'Review how to solve a linear inequality.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p9rs-p1', type: 'numeric', kind: 'compute',
            prompt: q('Năm 2026, mỗi kWp pin ở TP.HCM cho khoảng 1 426 kWh cả năm (hệ số lí thuyết của EVN). Sản lượng riêng trung bình mỗi ngày là bao nhiêu? Làm tròn đến một chữ số thập phân.', 'In 2026, each kWp of panels in Ho Chi Minh City gives about 1,426 kWh over the year (EVN’s theoretical value). What is the average specific yield per day? Round to one decimal place.'),
            answer: 3.9, tolerance: 0.05, unit: q('kWh/kWp/ngày', 'kWh/kWp/day'),
            wrongFeedback: q('Con có số kWh của cả một năm. Hãy chia đều cho số ngày trong năm rồi mới làm tròn.', 'You have the kWh for a whole year. Share it equally among the days of the year, then round.'),
            explain: q('1 426 : 365 ≈ 3,91, làm tròn thành 3,9 kWh/kWp/ngày. Đây là số trung bình, ngày nắng cao hơn, ngày mưa thấp hơn.', '1,426 ÷ 365 ≈ 3.91, which rounds to 3.9 kWh/kWp/day. It is an average: sunny days give more, rainy days less.')
          },
          {
            id: 'p9rs-p2', type: 'mcq', kind: 'connect',
            figure: { svg: figP2(), alt: q('Tấm pin 400 Wp, mặt pin 65 °C, nắng 1 000 W/m².', 'A 400 Wp panel, cells at 65 °C, in 1,000 W/m² sunlight.') },
            prompt: q('Giả sử công suất của tấm pin 400 Wp giảm 0,35% mỗi khi mặt pin nóng hơn mức 25 °C thêm 1 °C. Nắng 1 000 W/m², mặt pin 65 °C. Tấm pin phát khoảng bao nhiêu?', 'Suppose a 400 Wp panel loses 0.35% of its power for each 1 °C its cells are above 25 °C. In 1,000 W/m² sunlight the cells are at 65 °C. About how much power does it give?'),
            options: [
              { text: q('Khoảng 456 W', 'About 456 W'), feedback: q('Con đã cộng thêm phần trăm. Đề nói nóng lên thì công suất tăng hay giảm?', 'You added the percentage. Does the question say heat raises or lowers the power?') },
              { text: q('Khoảng 344 W', 'About 344 W'), correct: true, feedback: q('Con đã đổi độ chênh nhiệt độ thành phần trăm của 400 W.', 'You turned the temperature gap into a percentage of 400 W.') },
              { text: q('Khoảng 400 W', 'About 400 W'), feedback: q('Nắng đúng mức chuẩn, nhưng mặt pin có đúng nhiệt độ chuẩn không?', 'The sunlight is at the standard level, but are the cells at the standard temperature?') },
              { text: q('Khoảng 386 W', 'About 386 W'), feedback: q('Số 14 con trừ đi là oát hay là phần trăm?', 'Is the 14 you subtracted in watts or in percent?') }
            ],
            explain: q('Nóng hơn 65 − 25 = 40 °C, giảm 40 · 0,35 = 14%. Còn 86% của 400 W, tức là 344 W.', 'It is 65 − 25 = 40 °C hotter, so it loses 40 · 0.35 = 14%. That leaves 86% of 400 W, which is 344 W.')
          },
          {
            id: 'p9rs-p3', type: 'mcq', kind: 'real-world',
            figure: { svg: figP3(), alt: q('Bảng số kWh mỗi kWp trong tháng 2 và tháng 7: Lâm Đồng 139 và 118, Điện Biên 112 và 123, TP.HCM 110 và 115, Hà Nội 33 và 110.', 'Table of kWh per kWp in February and July: Lam Dong 139 and 118, Dien Bien 112 and 123, HCMC 110 and 115, Hanoi 33 and 110.') },
            prompt: q('Bảng cho biết mỗi kWp pin cho bao nhiêu kWh trong hai tháng (EVN). Câu nào đúng với bảng?', 'The table shows how many kWh each kWp gives in two months (EVN). Which sentence fits the table?'),
            options: [
              { text: q('Ở cả bốn nơi, tháng Bảy cho nhiều điện hơn tháng Hai', 'In all four places, July gives more than February'), feedback: q('Con so hai số trên hàng Lâm Đồng.', 'Compare the two numbers in the Lam Dong row.') },
              { text: q('Hà Nội có mức chênh giữa hai tháng lớn nhất bảng', 'Hanoi has the biggest gap between the two months'), correct: true, feedback: q('Con đã so cả hai cột chứ không nhìn một tháng.', 'You compared both columns, not just one month.') },
              { text: q('Tháng Hai, nơi nào ở miền Bắc cũng cho rất ít điện', 'In February, every place in the north gives very little'), feedback: q('Điện Biên cũng ở miền Bắc. Con xem số tháng Hai của tỉnh này.', 'Dien Bien is in the north too. Look at its February number.') },
              { text: q('Tháng Hai, Hà Nội cho khoảng một nửa so với Lâm Đồng', 'In February, Hanoi gives about half as much as Lam Dong'), feedback: q('Con nhân đôi số của Hà Nội rồi so với số của Lâm Đồng.', 'Double the Hanoi number and compare it with Lam Dong’s.') }
            ],
            explain: q('Mức chênh: Hà Nội 110 − 33 = 77, Lâm Đồng 139 − 118 = 21, Điện Biên 11, TP.HCM 5. Chỉ nhìn tổng cả năm thì không biết tháng nào thiếu điện.', 'The gaps: Hanoi 110 − 33 = 77, Lam Dong 139 − 118 = 21, Dien Bien 11, HCMC 5. A yearly total does not show which month runs short.')
          },
          {
            id: 'p9rs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một tấm pin 500 Wp đặt ở nơi có sản lượng riêng trung bình 4,3 kWh/kWp/ngày. Ban ngày ở đó dài khoảng 12 giờ. Trung bình mỗi ngày tấm pin cho bao nhiêu kWh?', 'A 500 Wp panel is in a place with an average specific yield of 4.3 kWh/kWp/day. Daylight there lasts about 12 hours. How many kWh does the panel give on an average day?'),
            answer: 2.15, tolerance: 0.02, unit: q('kWh/ngày', 'kWh/day'),
            wrongFeedback: q('Sản lượng riêng tính cho 1 kWp, con đổi 500 Wp ra kWp trước. Rồi xem số giờ ban ngày có cần dùng không.', 'The specific yield is for 1 kWp, so change 500 Wp to kWp first. Then ask whether you need the hours of daylight at all.'),
            explain: q('500 Wp = 0,5 kWp nên mỗi ngày được 0,5 · 4,3 = 2,15 kWh. Không nhân với 12 giờ, vì 4,3 đã là số của cả ngày.', '500 Wp = 0.5 kWp, so each day gives 0.5 · 4.3 = 2.15 kWh. Do not multiply by 12 hours: 4.3 already covers the whole day.')
          },
          {
            id: 'p9rs-p5', type: 'mcq', kind: 'what-if',
            figure: { svg: figP5(), alt: q('Tấm pin có 3 nhóm, mỗi nhóm 20 tế bào; một chiếc lá che kín một tế bào.', 'A panel with 3 groups of 20 cells; a leaf covers one cell completely.') },
            prompt: q('Tấm pin có 60 tế bào nối tiếp, chia thành 3 nhóm bằng nhau, mỗi nhóm có một diode bắc cầu. Trời nắng to, một chiếc lá che kín 1 tế bào. Công suất tấm pin còn khoảng bao nhiêu?', 'A panel has 60 cells in series, in 3 equal groups, each with a bypass diode. In bright sun a leaf covers 1 cell completely. About how much of the panel’s power is left?'),
            options: [
              { text: q('Còn khoảng 59/60', 'About 59/60 is left'), feedback: q('Con đang coi mỗi ô phát điện riêng. Những ô nối tiếp với ô bị che thì sao?', 'You treat each cell as if it worked alone. What about the cells in series with the covered one?') },
              { text: q('Còn khoảng 2/3', 'About 2/3 is left'), correct: true, feedback: q('Một chiếc lá nhỏ làm cả một nhóm phải nghỉ.', 'One small leaf puts a whole group out of work.') },
              { text: q('Còn khoảng 1/3', 'About 1/3 is left'), feedback: q('Con đếm lại: mấy nhóm có ô bị che, mấy nhóm không?', 'Count again: how many groups have a covered cell, and how many do not?') },
              { text: q('Không còn chút nào', 'None of it is left'), feedback: q('Nếu không có diode thì gần như vậy. Dòng điện có thể đi đường nào khác?', 'Without diodes that would be nearly true. Which other way can the current go?') }
            ],
            explain: q('Dòng điện đi vòng qua nhóm có chiếc lá, nên 1 trong 3 nhóm không góp điện. Còn khoảng 2/3 công suất, dù chỉ 1/60 tấm pin bị che.', 'The current goes around the group with the leaf, so 1 of the 3 groups adds nothing. About 2/3 of the power is left, though only 1/60 of the panel is covered.')
          },
          {
            id: 'p9rs-p6', type: 'mcq', kind: 'find-error',
            prompt: q('Nhà Bình cần ít nhất 10,5 kWh mỗi ngày, mỗi tấm pin cho 2,5 kWh. Bình viết: “n · 2,5 ≥ 10,5 nên n ≥ 4,2. Lắp 4 tấm.” Bình sai ở đâu?', 'Binh’s home needs at least 10.5 kWh a day, and each panel gives 2.5 kWh. Binh writes: “n · 2.5 ≥ 10.5, so n ≥ 4.2. Fit 4 panels.” Where is the mistake?'),
            options: [
              { text: q('Dấu bất đẳng thức phải là ≤ chứ không phải ≥', 'The inequality sign should be ≤, not ≥'), feedback: q('Nhà Bình cần ít nhất chừng ấy điện. Lượng điện làm ra phải lớn hơn hay nhỏ hơn nhu cầu?', 'Binh needs at least that much. Should the energy made be more or less than the need?') },
              { text: q('Số tấm Bình chọn không thoả điều kiện n ≥ 4,2', 'The number Binh chose does not satisfy n ≥ 4.2'), correct: true, feedback: q('Làm tròn theo thói quen thì hụt điện.', 'Rounding by habit leaves the home short.') },
              { text: q('Phép chia 10,5 cho 2,5 không ra được số 4,2', 'Dividing 10.5 by 2.5 does not give 4.2'), feedback: q('Con nhân ngược lại 4,2 với 2,5 để thử.', 'Multiply 4.2 by 2.5 to check.') },
              { text: q('Bình quên nhân với số giờ có nắng trong một ngày', 'Binh forgot to multiply by the hours of sunlight in a day'), feedback: q('Số 2,5 kWh là điện của một giờ hay của cả ngày?', 'Is 2.5 kWh the energy of one hour or of the whole day?') }
            ],
            explain: q('4 tấm chỉ cho 4 · 2,5 = 10 kWh, thiếu 0,5 kWh. Số nguyên nhỏ nhất thoả n ≥ 4,2 là 5, cho 12,5 kWh.', '4 panels give only 4 · 2.5 = 10 kWh, which is 0.5 kWh short. The smallest whole number with n ≥ 4.2 is 5, giving 12.5 kWh.')
          }
        ]
      },

      apply: {
        intro: q('Bây giờ con làm người tư vấn: chọn số liệu, chọn chỗ đặt, chọn cách lắp.', 'Now you are the adviser: choose the data, the place and the way to fit the panels.'),
        questions: [
          {
            id: 'p9rs-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Một trạm đo mưa ở Bắc Ninh không nối điện lưới, tháng nào cũng cần 150 kWh. Mỗi kWp ở đó cho 35 kWh vào tháng Hai (thấp nhất), 108 kWh vào tháng Bảy, trung bình 76 kWh. Cần ít nhất mấy tấm 0,5 kWp?', 'A rain station in Bac Ninh is off the grid and needs 150 kWh every month. Each kWp there gives 35 kWh in February (the lowest), 108 kWh in July, 76 kWh on average. At least how many 0.5 kWp panels?'),
            options: [
              { text: q('4 tấm', '4 panels'), feedback: q('Con dùng số trung bình. Thử tính xem trong tháng Hai chừng ấy tấm cho bao nhiêu kWh.', 'You used the average. Work out how many kWh that many panels give in February.') },
              { text: q('3 tấm', '3 panels'), feedback: q('Con dùng số của tháng Bảy. Các tháng khác trạm có đủ điện không?', 'You used the July number. Does the station have enough in the other months?') },
              { text: q('9 tấm', '9 panels'), correct: true, feedback: q('Tháng yếu nhất đủ thì tháng nào cũng đủ.', 'If the weakest month is covered, every month is.') },
              { text: q('8 tấm', '8 panels'), feedback: q('Con chọn đúng tháng để tính rồi. Nhân lại xem đã tới 150 kWh chưa.', 'You picked the right month. Multiply back: does it reach 150 kWh?') }
            ],
            explain: q('Tháng Hai mỗi tấm cho 0,5 · 35 = 17,5 kWh. Từ n · 17,5 ≥ 150 suy ra n ≥ 8,57 nên cần 9 tấm. Trạm thật còn cần bộ lưu trữ cho ban đêm và ngày mưa.', 'In February each panel gives 0.5 · 35 = 17.5 kWh. From n · 17.5 ≥ 150 we get n ≥ 8.57, so 9 panels. A real station also needs a battery for nights and rainy days.')
          },
          {
            id: 'p9rs-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: figA2(), alt: q('Hai dải thời gian từ 6 giờ đến 18 giờ. Dải A tối ở giờ đầu và giờ cuối. Dải B tối từ 11 giờ đến 13 giờ.', 'Two time bars from 6:00 to 18:00. Bar A is dark in the first and last hour. Bar B is dark from 11:00 to 13:00.') },
            prompt: q('Mái nhà có hai chỗ đặt cùng một dàn pin, cùng hướng. Phần tô tối là lúc bóng che kín cả dàn. Nên chọn chỗ nào để được nhiều điện hơn?', 'A roof has two places for the same array, facing the same way. The dark parts show when shade covers the whole array. Which place gives more electricity?'),
            options: [
              { text: q('Chỗ A, vì bóng rơi vào lúc nắng yếu', 'Place A, as its shade comes when the light is weak'), correct: true, feedback: q('Con đã xét bóng rơi vào giờ nào, không chỉ đếm giờ.', 'You looked at when the shade falls, not just how long.') },
              { text: q('Chỗ B, vì bóng mát giữa trưa làm pin bớt nóng', 'Place B, as the midday shade keeps the panels cooler'), feedback: q('Mát hơn vài chục độ thì thêm được khoảng mấy phần trăm? Bị che kín thì mất bao nhiêu?', 'Being some tens of degrees cooler adds what percentage? And how much is lost when fully covered?') },
              { text: q('Chỗ nào cũng được, vì đều mất 2 giờ nắng', 'Either place, as both lose 2 hours of sunlight'), feedback: q('Con xem lại đường công suất trong ngày. Giờ nào cũng cho lượng điện như nhau à?', 'Look at the power curve of a day again. Does every hour give the same energy?') },
              { text: q('Chỗ B, vì được nắng từ sáng sớm tới chiều muộn', 'Place B, as it has light from early morning to evening'), feedback: q('Những giờ B hơn A là giờ nào trong ngày? Lúc đó nắng mạnh hay yếu?', 'In which hours does B do better than A? Is the light strong or weak then?') }
            ],
            explain: q('Cả hai chỗ đều mất 2 giờ. Chỗ A mất giờ đầu và giờ cuối ngày, khi pin gần như chưa phát. Chỗ B mất đúng quãng pin phát mạnh nhất.', 'Both places lose 2 hours. A loses the first and last hour, when the panels hardly work. B loses the very time when they work hardest.')
          },
          {
            id: 'p9rs-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Mái tôn nhà bác Tư trưa nào cũng nóng rẫy. Thợ đưa ra bốn cách lắp. Cách nào giúp tấm pin bớt nóng mà vẫn nhận đủ nắng?', 'The metal roof of Tu’s house gets burning hot every noon. The workers suggest four ways to fit the panels. Which keeps the panels cooler and still in full sunlight?'),
            options: [
              { text: q('Kê khung cao để gió lùa dưới tấm pin', 'Raise them on a frame so air flows underneath'), correct: true, feedback: q('Gió mang bớt nhiệt đi mà không chắn nắng.', 'The air carries heat away and blocks no light.') },
              { text: q('Dán tấm pin sát mặt tôn cho nhiệt truyền đi', 'Glue them flat on the metal to pass the heat on'), feedback: q('Mặt tôn đang nóng rẫy. Nhiệt sẽ truyền từ đâu sang đâu?', 'The metal is burning hot. Which way will the heat go?') },
              { text: q('Căng lưới phía trên để che bớt nắng gắt', 'Hang a net above them to soften the strong sun'), feedback: q('Cách này có mát hơn. Nhưng tấm pin còn nhận đủ ánh sáng không?', 'That is cooler. But do the panels still get all the light?') },
              { text: q('Bịt kín khe quanh tấm để chặn khí nóng vào', 'Seal the gaps around them to keep hot air out'), feedback: q('Tấm pin phơi nắng tự nóng lên. Bịt kín rồi thì nhiệt đó thoát ra đường nào?', 'A panel in the sun heats up by itself. With the gaps sealed, how does that heat get out?') }
            ],
            explain: q('Mặt sau thoáng thì không khí cuốn nhiệt đi. Tấm pin gắn liền mái, không có khe gió, thường nóng thêm 10 °C hoặc hơn.', 'With an open back, moving air carries heat away. Panels built into a roof with no air gap often run 10 °C hotter or more.')
          },
          {
            id: 'p9rs-a4', type: 'mcq', kind: 'find-error',
            prompt: q('Hùng đọc thấy mỗi kWp pin ở Lâm Đồng cho 1 583 kWh một năm, cao nhất nước. Hùng nói: “Vậy lắp ở đó chắc chắn lấy lại vốn nhanh nhất.” Lập luận này hổng ở đâu?', 'Hung reads that each kWp of panels in Lam Dong gives 1,583 kWh a year, the most in the country. Hung says: “So panels there surely pay back their cost fastest.” Where is the gap in this reasoning?'),
            options: [
              { text: q('Số này chưa nói gì về tiền lắp và tiền điện đỡ được', 'It says nothing about the cost or the money saved'), correct: true, feedback: q('Số kWh chỉ là một phần của bài toán tiền.', 'The kWh are only one part of the money question.') },
              { text: q('Số này chỉ là công suất của pin vào lúc giữa trưa', 'It is only the power of the panels at noon'), feedback: q('Con xem đơn vị: kWh một năm là công suất hay điện năng?', 'Look at the unit: is kWh a year a power or an energy?') },
              { text: q('Số này là của cả miền Nam, không riêng Lâm Đồng', 'It belongs to the whole south, not just Lam Dong'), feedback: q('Con đọc lại đề: Hùng đang nói số của nơi nào?', 'Read the question again: which place is the number for?') },
              { text: q('Số này không giúp so nơi nào pin cho nhiều điện hơn', 'It cannot tell us where panels give more electricity'), feedback: q('Cùng 1 kWp mà nơi này được nhiều kWh hơn nơi kia. Vậy có so được không?', 'With the same 1 kWp, one place gets more kWh than another. So can we compare?') }
            ],
            explain: q('Muốn biết bao lâu lấy lại vốn còn phải biết giá lắp, giá điện, nhà tự dùng được bao nhiêu và mái có bị che không. Giá và quy định hay đổi, phải tra số mới.', 'To find the payback time you also need the fitting cost, the electricity price, how much the home uses itself, and whether the roof is shaded. Prices and rules change, so look up new figures.')
          }
        ],
        mission: q('Hôm nào nắng, lúc 10 giờ và 14 giờ con đứng dưới đất xem bóng cây, bóng nhà đổ lên chỗ nào của mái rồi vẽ lại. Không trèo mái, không nhìn thẳng vào Mặt Trời.', 'On a sunny day, at 10:00 and 14:00, stand on the ground and see where trees and houses cast shade on your roof, then sketch it. Do not climb the roof or look straight at the Sun.')
      },

      review: {
        cards: [
          { id: 'p9rs-r1', front: q('Công suất đỉnh kWp trên tấm pin khác gì với điện năng thực tế (kWh) mỗi ngày?', 'How does peak capacity (kWp) differ from actual daily energy (kWh)?'), back: q('kWp là công suất đo ở điều kiện chuẩn (1 000 W/m², 25 °C). Điện năng mỗi ngày ≈ số kWp · sản lượng riêng mỗi ngày của nơi lắp.', 'kWp is the power in standard conditions (1,000 W/m², 25 °C). Daily energy ≈ kWp · daily specific yield of the place.') },
          { id: 'p9rs-r2', front: q('Đổi PVout năm (kWh/kWp/năm) sang sản lượng riêng mỗi ngày bằng cách nào?', 'How do you turn a yearly PVout (kWh/kWp/year) into a daily specific yield?'), back: q('Chia cho 365 ngày. Ví dụ Lâm Đồng 1 583 : 365 ≈ 4,3 kWh/kWp/ngày, Hà Nội 912 : 365 ≈ 2,5 kWh/kWp/ngày.', 'Divide by 365 days. For example Lam Dong 1,583 ÷ 365 ≈ 4.3 kWh/kWp/day, Hanoi 912 ÷ 365 ≈ 2.5 kWh/kWp/day.') },
          { id: 'p9rs-r3', front: q('Giải n · P · h ≥ W để tìm số tấm pin đủ dùng (P là số kWp mỗi tấm, h là sản lượng riêng mỗi ngày). Làm tròn n thế nào?', 'You solve n · P · h ≥ W to find enough panels (P is the kWp of one panel, h the daily specific yield). How do you round n?'), back: q('Làm tròn lên số nguyên tiếp theo. Ví dụ n ≥ 6,2 thì chọn 7 tấm, vì 6 tấm còn thiếu điện.', 'Round up to the next whole number. For example n ≥ 6.2 means 7 panels, because 6 fall short.') },
          { id: 'p9rs-r4', front: q('Cùng một nắng, vì sao mặt pin 60 °C cho công suất thấp hơn mặt pin 30 °C?', 'In the same sunlight, why does a panel at 60 °C give less power than one at 30 °C?'), back: q('Pin càng nóng thì công suất càng giảm, thường khoảng 0,3 đến 0,4% cho mỗi 1 °C. Chênh 30 °C là mất khoảng 10%.', 'The hotter the cells, the lower the power: usually about 0.3 to 0.4% for each 1 °C. A 30 °C gap costs about 10%.') },
          { id: 'p9rs-r5', front: q('Vì sao bóng che một góc nhỏ có thể làm tấm pin mất công suất nhiều hơn phần bị che?', 'Why can shade on a small corner cost a panel more power than the shaded part?'), back: q('Các tế bào mắc nối tiếp nên ô bị che cản cả nhóm. Diode bắc cầu cho dòng điện đi vòng, và cả nhóm ấy không góp điện.', 'The cells are in series, so a covered cell holds back its group. The bypass diode sends the current around it, and that whole group adds nothing.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
