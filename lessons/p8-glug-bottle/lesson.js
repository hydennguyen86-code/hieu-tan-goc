/* Lesson: p8-glug-bottle — Dốc ngược can nước: sao nước không chảy đều mà cứ ục ục từng đợt? /
 * Upside-down jug: why does the water glug out in bursts instead of flowing smoothly?
 * Ý chính vật lí (bài mở rộng phần Áp suất, KHTN 8):
 * (1) Khi dốc ngược can nước 5 lít, nước không chảy thành dòng đều mà tuôn từng đợt, kêu ục ục,
 *     từng bọt khí to nổi ngược từ miệng lên trong can. Chai nước, can dầu ăn, bình 20 lít úp trên máy cũng vậy.
 * (2) Một đợt ục: nước tuôn ra một ít làm khoảng không khí trong can rộng ra nên không khí loãng đi,
 *     áp suất giảm xuống thấp hơn áp suất khí quyển bên ngoài. Khi áp suất khí trong can cộng áp suất cột nước
 *     không còn thắng áp suất khí quyển ở miệng can, nước gần như ngừng lại. Không khí ngoài liền chen qua miệng
 *     thành bọt khí to nổi lên trên, làm áp suất trong can tăng lại để đợt chảy sau tiếp tục.
 * (3) Nước đi ra và không khí đi vào cùng tranh một miệng hẹp nên phải thay phiên nhau.
 * (4) Áp suất trong can chỉ giảm chút ít so với khí quyển (vài phần trăm), không phải chân không;
 *     không có "chân không hút nước lại" mà chính không khí bên ngoài đẩy vào mặt nước ở miệng can.
 * (5) Muốn rót chảy êm cần mở lối riêng cho không khí vào: quay miệng lệch lên phía trên rồi nghiêng từ từ;
 *     mở lỗ khí nhỏ trên nắp; hoặc xoay tròn chai tạo xoáy có đường rỗng ở giữa.
 *     Miệng quá nhỏ (lọ nhỏ giọt, ống hút bịt một đầu) thì không khí không chen vào được nên nước đứng hẳn.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Clanet và Searby 2004, Journal of Fluid Mechanics,
 *   https://doi.org/10.1017/S002211200400936X [trích]:
 *   tiếng ục ục là nước chảy ra theo từng nhịp; nhịp ấy có do không khí co giãn; miệng càng hẹp so với thân thì càng lâu cạn.
 * - Mayer 2019, Fluids,
 *   https://www.mdpi.com/2311-5521/4/4/183 [trích]:
 *   nước ra và không khí vào cùng một miệng; một chai cạn trong khoảng 10 giây, cũng chai ấy bỏ đáy chỉ khoảng 2 giây;
 *   đã đo 454 loại chai, thời gian phụ thuộc thể tích và miệng chai.
 * - Praud và cộng sự 2023,
 *   https://doi.org/10.1103/physreve.108.045107 [trích]:
 *   khi mở miệng, áp suất không khí phía trên giảm ngay xuống dưới áp suất khí quyển, lên xuống theo nhịp
 *   và chỉ trở lại bằng khí quyển lúc cạn; độ chênh trung bình cỡ bằng áp suất của cột nước.
 * - Đài Thiên văn Hồng Kông,
 *   https://www.weather.gov.hk/en/education/earth-science/physics-in-daily-life/00391-the-physics-of-gurgling.html [trích]:
 *   nước ra và không khí vào thay phiên nhau; nghiêng chai và xoay tròn thì chảy nhanh hơn dốc đứng.
 * - Kênh 14, 27/12/2025,
 *   https://kenh14.vn/vi-sao-mieng-chai-dau-an-thuong-co-phan-rang-cua-mang-cong-dung-dac-biet-nhung-nhieu-nguoi-khong-biet-215251227212757103.chn [trích]:
 *   thiếu lối cho không khí vào thì dầu chảy ục ục, lúc nhanh lúc chậm; khe ở miệng chai dẫn khí vào giúp chảy đều.
 * - VnExpress 30/9/2003,
 *   https://vnexpress.net/cai-pheu-cai-tien-1987389.html [trích]:
 *   phễu cắm khít thì không khí trong chai không có lối ra nên giữ nước lại; nhấc phễu lên thì chảy tiếp.
 * - Kiến thức chung: chai mềm hóp thân, giấy dính vào lỗ khí, bình nước úp trên máy,
 *   thùng có vòi đậy kín nắp, khe nứt làm tràn khay.
 *
 * Quy ước tính toán: mọi số đo trong câu hỏi, bảng so sánh, trò chơi và nhân vật đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-glug-bottle/lab'].model.draw;
  var path = D.path, shape = D.shape, rect = D.rect, dot = D.dot,
    jug = D.jug, tiltedJug = D.tiltedJug, cooler = D.cooler;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', WATER = '#38bdf8', WATER_DEEP = '#0284c7', GREY = '#cbd5e1', AIR = '#f8fafc';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kPa|Pa|N\/m³|mL|m|lít|giây|phút|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kPa|Pa|N\/m³|mL|m|L|s|min|minute|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 5); }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 11) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y) {
    return path('M' + (x - 8) + ',' + (y - 8) + ' L' + (x + 8) + ',' + (y + 8) + ' M' + (x + 8) + ',' + (y - 8) + ' L' + (x - 8) + ',' + (y + 8), RED, 4.2, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: straight upside down vs swirl before result ---------- */
  var figHook = card(
    lab(200, 26, 'cách nào cạn nhanh hơn?', 'which empties faster?', BLUE) +
    jug(100, 68, { w: 78, bodyH: 64, shoulderH: 14, neckH: 14, neckW: 22, airFrac: 0.25, stream: 'none' }) +
    same(200, 128, '?', RED, 36) +
    jug(300, 68, { w: 78, bodyH: 64, shoulderH: 14, neckH: 14, neckW: 22, airFrac: 0.25, swirl: true, stream: 'none' }) +
    path('M272,100 C272,114 328,114 328,100', ORANGE, 3, ' stroke-linecap="round"') +
    lab(100, 220, 'dốc thẳng', 'straight', INK) +
    lab(300, 220, 'xoay tròn', 'swirl first', BLUE),
    256
  );

  /* ---------- learning part 1: one glug cycle ---------- */
  var figDrop = card(
    lab(200, 26, 'nước vừa tuôn ra một ít', 'a little water pours out', BLUE) +
    jug(200, 64, { w: 96, bodyH: 70, shoulderH: 14, neckH: 14, neckW: 24, airFrac: 0.48, stream: 'glug' }) +
    go(180, 82, 166, 82, ORANGE, 3) +
    go(220, 82, 234, 82, ORANGE, 3) +
    lab(200, 220, 'khoảng khí rộng, ép yếu', 'air expands, pressure drops', ORANGE),
    256
  );

  var figPause = card(
    lab(200, 26, 'dòng nước gần như ngừng', 'water flow nearly pauses', RED) +
    jug(200, 64, { w: 96, bodyH: 70, shoulderH: 14, neckH: 14, neckW: 24, airFrac: 0.5, stream: 'pause', airArrow: 'hold' }) +
    lab(200, 220, 'khí ngoài ép lên miệng', 'outside air pushes mouth', ORANGE),
    256
  );

  var figBubble = card(
    lab(200, 26, 'bọt khí to nổi lên trên', 'big air bubble rises up', ORANGE) +
    jug(200, 64, { w: 96, bodyH: 70, shoulderH: 14, neckH: 14, neckW: 24, airFrac: 0.44, bubbles: true, stream: 'glug', airArrow: 'mouth' }) +
    lab(200, 220, 'áp suất tăng, nước chảy', 'pressure rises, flow resumes', BLUE),
    256
  );

  var figTwoWay = card(
    lab(200, 26, 'hai thứ tranh một miệng', 'two flows share one mouth', BLUE) +
    /* Zoomed narrow mouth showing blue water arrow down and orange air arrow up */
    path('M112,66 L156,106 V174 M288,66 L244,106 V174', INK, 3.2, ' stroke-linecap="round" stroke-linejoin="round"') +
    shape('M116,66 L156,106 V174 H244 V106 L284,66 Z', WATER, null) +
    go(178, 86, 178, 184, BLUE, 5.5) +
    go(222, 184, 222, 86, ORANGE, 5.5) +
    dot(222, 108, 10, '#ffffff', ORANGE, ' stroke-width="2.2"') +
    lab(200, 220, 'nước ra và khí vào', 'water out and air in', INK),
    256
  );

  /* ---------- learning part 2: small pressure drop, separate path, tiny mouth ---------- */
  var figSmallDrop = card(
    lab(200, 26, 'chênh áp suất chỉ vài %', 'only a few % pressure drop', BLUE) +
    path('M48,186 H352', LINE, 2.2) +
    rect(72, 72, 68, 114, '#fed7aa', ORANGE, 2.4, 6) +
    rect(260, 82, 68, 104, '#dbeafe', BLUE, 2.4, 6) +
    path('M144,72 H256', ORANGE, 2, ' stroke-dasharray="5 4"') +
    path('M244,72 V82', RED, 4) +
    lab(106, 220, 'khí quyển', 'outside air', ORANGE) +
    lab(294, 220, 'trong can', 'inside jug', BLUE),
    256
  );

  var figTwoPaths = card(
    lab(200, 26, 'mở lối riêng cho khí', 'give air its own path', GREEN) +
    jug(100, 68, { w: 72, bodyH: 58, shoulderH: 14, neckH: 14, neckW: 22, bubbles: true, stream: 'glug' }) +
    crossMark(164, 78) +
    path('M200,62 V192', GREY, 2) +
    jug(300, 76, { w: 72, bodyH: 56, shoulderH: 12, neckH: 12, neckW: 22, vent: true, stream: 'smooth', airArrow: 'top' }) +
    checkMark(364, 78) +
    lab(100, 220, 'tranh lối', 'one path', RED) +
    lab(300, 220, 'hai lối', 'two paths', GREEN),
    256
  );

  var figTinyMouth = card(
    lab(200, 26, 'miệng quá nhỏ: nước đứng', 'tiny mouth: water stops', RED) +
    /* Narrow straw plugged on top holding water inside */
    rect(188, 62, 24, 14, '#fca5a5', RED, 2, 4) +
    rect(192, 76, 16, 86, AIR, INK, 2.4, 0) +
    rect(193, 108, 14, 54, WATER, WATER_DEEP, 1.4, 0) +
    go(174, 188, 174, 166, ORANGE, 3.6) +
    go(226, 188, 226, 166, ORANGE, 3.6) +
    lab(200, 220, 'khí không chen vào được', 'air cannot squeeze in', ORANGE),
    256
  );

  /* ---------- learning part 3: offset mouth on top, vent & swirl, pressure balance ---------- */
  var figTiltTop = card(
    lab(200, 26, 'miệng lệch quay lên trên', 'off-centre mouth on top', GREEN) +
    tiltedJug(184, 128, { mouthTop: true }) +
    lab(200, 220, 'mặt nước luôn nằm ngang', 'water stays horizontal', BLUE),
    256
  );

  var figVentSwirl = card(
    lab(200, 26, 'lỗ khí và xoáy nước', 'air vent and vortex', BLUE) +
    jug(100, 76, { w: 74, bodyH: 56, shoulderH: 12, neckH: 12, neckW: 22, vent: true, stream: 'smooth', airArrow: 'top' }) +
    path('M200,62 V192', GREY, 2) +
    jug(300, 68, { w: 74, bodyH: 60, shoulderH: 14, neckH: 14, neckW: 24, swirl: true, stream: 'smooth', airArrow: 'mouth' }) +
    lab(100, 220, 'lỗ khí', 'air vent', GREEN) +
    lab(300, 220, 'xoáy nước', 'vortex', BLUE),
    256
  );

  var figBalanceEq = card(
    lab(200, 26, 'lúc nước vừa ngừng chảy', 'just as flow pauses', BLUE) +
    jug(168, 66, { w: 86, bodyH: 64, shoulderH: 14, neckH: 14, neckW: 24, airFrac: 0.42, stream: 'pause', airArrow: 'hold' }) +
    /* Height bracket on water column */
    path('M224,93 H236 V158 H224', BLUE, 3) +
    same(253, 134, 'h', BLUE, 26) +
    same(330, 134, 'p = d · h', INK, 22) +
    lab(200, 220, 'khí trong + nước = ngoài', 'inside air + water = air', INK),
    256
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    jug(100, 26, { w: 72, bodyH: 56, shoulderH: 12, neckH: 12, neckW: 22, bubbles: true, stream: 'glug' }) +
    crossMark(168, 36) +
    path('M200,14 V150', GREY, 2) +
    jug(300, 34, { w: 72, bodyH: 52, shoulderH: 12, neckH: 12, neckW: 22, vent: true, stream: 'smooth', airArrow: 'top' }) +
    checkMark(368, 36) +
    lab(100, 176, 'tranh lối', 'shared mouth', RED) +
    lab(300, 176, 'mở lối khí', 'own air path', GREEN) +
    lab(100, 228, 'chảy ục ục', 'jerky glugs', RED) +
    lab(300, 228, 'chảy êm hơn', 'smooth flow', BLUE),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(200, 26, 'hai can giống nhau', 'two identical jugs', BLUE) +
    jug(100, 68, { w: 74, bodyH: 58, shoulderH: 14, neckH: 14, neckW: 22, vent: true, stream: 'smooth' }) +
    same(200, 128, '?', RED, 36) +
    jug(300, 68, { w: 74, bodyH: 58, shoulderH: 14, neckH: 14, neckW: 22, bubbles: true, stream: 'glug' }) +
    lab(100, 220, 'có lỗ khí', 'with vent', GREEN) +
    lab(300, 220, 'không lỗ', 'no vent', RED),
    256
  );

  var figC2 = card(
    lab(200, 26, 'chọn cách cầm can rót', 'pick how to hold the jug', BLUE) +
    rect(14, 62, 178, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(103, 85, 'miệng trên', 'mouth on top', INK) +
    rect(208, 62, 178, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(297, 85, 'miệng dưới', 'mouth below', INK) +
    rect(14, 130, 178, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(103, 153, 'dốc thẳng', 'straight down', INK) +
    rect(208, 130, 178, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(297, 153, 'dốc và giật', 'shake & pour', INK) +
    lab(200, 220, 'cách nào ít giật, văng?', 'which pours smoothest?', RED),
    256
  );

  var figP1 = card(
    lab(200, 26, 'bọt khí đi ngược lên', 'bubble rises upward', BLUE) +
    jug(164, 64, { w: 92, bodyH: 68, shoulderH: 14, neckH: 14, neckW: 24, airFrac: 0.32, bubbles: true, stream: 'glug' }) +
    go(238, 150, 238, 96, ORANGE, 4) +
    same(332, 128, '?', RED, 36) +
    lab(200, 220, 'vì sao bọt nổi lên?', 'why does it rise?', RED),
    256
  );

  var figP2 = card(
    lab(200, 26, 'Tú: chân không hút?', 'Tu: vacuum sucks?', RED) +
    jug(160, 64, { w: 92, bodyH: 68, shoulderH: 14, neckH: 14, neckW: 24, airFrac: 0.48, stream: 'pause' }) +
    same(326, 128, '?', RED, 36) +
    lab(200, 220, 'Tú nhầm ở chỗ nào?', 'where is Tu wrong?', RED),
    256
  );

  var figP3 = card(
    lab(200, 26, 'bịt kín lỗ khí lại', 'seal the air vent', BLUE) +
    jug(160, 74, { w: 90, bodyH: 62, shoulderH: 14, neckH: 14, neckW: 24, airFrac: 0.36, vent: true, ventPlug: true, stream: 'none' }) +
    same(326, 128, '?', RED, 36) +
    lab(200, 220, 'dòng nước đổi thế nào?', 'how does flow change?', RED),
    256
  );

  /* figP4: numeric — prints ONLY givens (0,25 m, 100 kPa, 10 000 N/m³), NEVER 2 500, 2,5, 97,5, 102,5 or 75 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    jug(108, 66, { w: 84, bodyH: 64, shoulderH: 14, neckH: 14, neckW: 24, airFrac: 0.4, stream: 'pause' }) +
    path('M160,92 H172 V158 H160', BLUE, 3) +
    lab(294, 78, 'cao 0,25 m', 'h = 0.25 m', BLUE) +
    same(294, 134, '100 kPa', RED, 22) +
    lab(294, 168, '10 000 N/m³', '10,000 N/m³', INK) +
    lab(200, 220, 'khí trong can (? kPa)', 'inside air (? kPa)', RED),
    256
  );

  var figP5 = card(
    rect(14, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(41, 102, '1', BLUE, 26) +
    go(72, 93, 88, 93, LINE, 4) +
    rect(92, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(119, 102, '2', BLUE, 26) +
    go(150, 93, 166, 93, LINE, 4) +
    rect(170, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(197, 102, '3', BLUE, 26) +
    go(228, 93, 244, 93, LINE, 4) +
    rect(248, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(275, 102, '4', BLUE, 26) +
    go(306, 93, 322, 93, LINE, 4) +
    rect(326, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(353, 102, '5', BLUE, 26),
    190
  );

  /* figP6: neutral table of 4 assumed pouring ways (ZERO overlap with p4 numbers 0.25, 100, 10000, 2500, 2.5, 97.5, 102.5, 75) */
  var P6_ROWS = [
    ['A', 'dốc đứng', 'straight', '45', '300'],
    ['B', 'miệng dưới', 'mouth low', '38', '120'],
    ['C', 'miệng trên', 'mouth top', '34', '10'],
    ['D', 'nghiêng ít', 'slight tilt', '150', '5']
  ];
  var figP6 = card(
    lab(200, 26, 'bốn cách rót (giả sử)', 'four pours (assumed)', BLUE) +
    lab(115, 76, 'cách rót', 'method', INK) +
    lab(240, 76, 'giây', 'time (s)', INK) +
    lab(340, 76, 'văng', 'splash', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 116 + i * 64;
      return rect(10, y0, 380, 58, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-way="' + r[0] + '" data-sec="' + r[3] + '" data-splash="' + r[4] + '"') +
        same(28, y0 + 36, r[0], INK, 22) +
        lab(115, y0 + 24, r[1], r[2], BLUE) +
        same(240, y0 + 36, r[3] + ' s', BLUE, 22) +
        same(340, y0 + 36, r[4] + ' mL', BLUE, 22);
    }).join(''),
    382
  );

  var figA1 = card(
    lab(200, 26, 'thùng đầy mà nhỏ giọt', 'full tank only drips', RED) +
    /* Rigid hand-wash tank with tight lid on top, bottom tap dripping slowly */
    rect(82, 74, 118, 108, AIR, INK, 2.6, 8) +
    rect(84, 98, 114, 82, WATER, WATER_DEEP, 1.4, 4) +
    rect(76, 62, 130, 14, '#64748b', INK, 2.2, 4) +
    path('M200,160 H232 V170', LINE, 5, ' stroke-linecap="round"') +
    dot(232, 180, 3.5, WATER, WATER_DEEP) +
    dot(232, 190, 3, WATER, WATER_DEEP) +
    same(326, 128, '?', RED, 36) +
    lab(200, 220, 'nên làm gì ngay?', 'what should you do?', RED),
    256
  );

  var figA2 = card(
    lab(200, 26, 'bình 20 lít nứt ở trên', '20 L jug cracked on top', RED) +
    cooler(152, 156, { crack: true, overflow: true }) +
    same(326, 128, '?', RED, 36) +
    lab(200, 220, 'vì sao tràn, làm gì?', 'why overflow, what next?', RED),
    256
  );

  /* figA3: completely neutral drawing for open question (NO green, blue, purple, orange or brown answer cues!) */
  var figA3 = card(
    lab(200, 26, 'miệng to và lỗ bé', 'wide mouth and tiny hole', INK) +
    jug(164, 72, { w: 92, bodyH: 64, shoulderH: 14, neckH: 14, neckW: 28, vent: true, stream: 'none', neutral: true }) +
    dot(184, 72, 6, 'none', '#475569', ' stroke-width="2" stroke-dasharray="3 2"') +
    same(326, 128, '?', RED, 36) +
    lab(200, 220, 'lỗ nhỏ để làm gì?', 'what is the tiny hole for?', INK),
    256
  );

  var altDrop = q('Can nước dốc ngược vừa chảy ra một ít nước: khoảng không khí ở phía trên rộng ra nên áp suất yếu đi.',
    'An inverted jug after a little water leaves: the air space on top widens and its pressure drops.');
  var altTwoWay = q('Phóng to miệng can hẹp: mũi tên xanh chỉ dòng nước đi xuống và mũi tên cam chỉ không khí đi ngược lên cùng tranh một lối.',
    'Close-up of a narrow jug mouth: a blue downward water arrow and an orange upward air arrow fight over one opening.');
  var altVentSwirl = q('Bên trái là can có lỗ khí trên cao, mũi tên cam chỉ không khí đi vào và nước chảy êm. Bên phải là chai xoay tạo xoáy có đường rỗng giữa dòng cho khí đi lên.',
    'Left: jug with a top air vent, orange air arrow entering and smooth water flow. Right: swirled bottle with a hollow core letting air rise while water streams smoothly.');
  var altBalanceEq = q('Can dốc ngược khi nước vừa ngừng: cột nước cao h, không khí ngoài đẩy lên ở miệng, bên dưới ghi khí trong cộng nước bằng ngoài và công thức p = d · h.',
    'Inverted jug as flow pauses: water column of height h, outside air pushing up at the mouth, labelled inside air + water = air and p = d · h.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-glug-bottle',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất. Nước từ can dốc ngược cứ ngắt quãng kêu ục ục, làm sao cho chảy êm?',
      'An extension of Pressure. Water from an upside-down jug comes out in bursts—how can it flow smoothly?'),
    terms: [
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('áp suất chất lỏng', 'liquid pressure'),
      q('bọt khí', 'air bubble'),
      q('lỗ khí (lỗ thông khí)', 'air vent (vent hole)'),
      q('trọng lượng riêng', 'specific weight'),
      q('kilôpascal (1 kPa = 1 000 Pa)', 'kilopascal (1 kPa = 1,000 Pa)')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lời giải', verified: '2026-12-30', title: q('Áp suất khí quyển, Vật lí 8', 'Atmospheric pressure, Grade 8 physics (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=v_AuWZMcAa8' },
      { kind: 'video', lang: 'en', source: 'Matt Mignogna', verified: '2026-12-30', title: q('Vì sao rót nước lại kêu ục ục? (tiếng Anh)', 'Why Does Pouring Water “Gulp”?'), url: 'https://www.youtube.com/watch?v=UzDWHg7tqw4' }
    ],
    steps: {
      hook: {
        scenario: q('Khi dốc ngược một can nước 5 lít đầy, nước không chảy thành dòng đều mà tuôn từng đợt, kêu ục ục, còn từng bọt khí to cứ nổi ngược lên trong can. Chai nước, can dầu ăn hay bình nước 20 lít úp trên máy cũng có hiện tượng tương tự.',
          'When you flip a full 5 L water jug upside down, water does not flow smoothly—it bursts out glugging as big air bubbles rise inside. Water bottles, cooking oil jugs, and 20 L dispenser jugs behave the same way.'),
        prompt: q('Với hai chai nước đầy giống nhau, con đoán dốc thẳng đứng xuống hay xoay tròn tạo xoáy ở giữa rồi dốc sẽ cạn nước nhanh hơn?',
          'With two identical full water bottles, do you guess pouring straight upside down or swirling a vortex first will empty faster?'),
        figure: {
          svg: figHook,
          alt: q('Hai chai nước đầy dốc ngược: bên trái dốc thẳng đứng, bên phải xoay tròn tạo xoáy ở giữa, chính giữa có dấu hỏi đỏ.',
            'Two identical full inverted bottles: straight upside down on the left, swirled into a vortex on the right, with a red question mark between.')
        },
        options: [
          { text: q('Dốc thẳng đứng xuống luôn cạn nhanh nhất', 'Straight upside down always empties fastest') },
          { text: q('Xoay tròn tạo xoáy ở giữa rồi dốc sẽ cạn nhanh hơn', 'Swirling it first empties faster') },
          { text: q('Cả hai cách cạn cùng lúc vì cùng một lượng nước', 'Both empty at the same time for equal water') }
        ],
        answer: 1,
        reveal: q('Xoay tròn tạo xoáy lại cạn nhanh hơn. Dốc thẳng đứng làm nước bịt kín miệng nên cứ ục ục từng đợt, còn xoáy nước giữ cho dòng chảy đều và êm hơn hẳn. Điều gì đang giữ nước lại giữa hai tiếng ục, và xoáy nước đã đổi điều gì ở miệng chai?',
          'Swirling a vortex drains faster! Holding it straight upside down seals the mouth with water so it glugs in bursts, while a vortex keeps the stream steady and smooth. What holds the water back between glugs, and what did the vortex change at the mouth?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng can nước 5 lít giả sử để con đoán tốc độ chảy và đọc các dấu hiệu thật khi rót nước. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use an assumed 5 L water jug so you can predict draining time and read real pouring clues. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-glug-bottle/lab',
        tasks: [
          { id: 'p8gb-t1', auto: true, text: q('Mở Nước ra nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does water drain faster or slower? Get 4 cases right on the first guess.') },
          { id: 'p8gb-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8gb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao nước muốn chảy đều ra khỏi can lại cần có lối cho không khí đi vào?', 'Answer for yourself, then tick: why does water need a path for air to enter in order to pour smoothly?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một đợt ục diễn ra thế nào?', 'What happens during one glug?'),
            items: [
              {
                svg: figDrop,
                alt: altDrop,
                text: q('Nước vừa tuôn ra một ít thì khoảng không khí trong can rộng ra, nên áp suất khí ấy giảm xuống.',
                  'As a little water leaves, the air space inside widens, so its air pressure drops.')
              },
              {
                svg: figPause,
                alt: q('Can nước dốc ngược khi dòng nước ở miệng gần như ngừng, hai mũi tên cam chỉ không khí bên ngoài ép ngược lên miệng can.',
                  'An inverted jug as flow nearly pauses at the mouth, with two orange arrows showing outside air pushing upward on the mouth.'),
                text: q('Khi áp suất khí trong can cộng cột nước không thắng nổi khí quyển ngoài miệng, nước gần như ngừng.',
                  'When inside air plus water-column pressure no longer beats outside air at the mouth, flow nearly stops.')
              },
              {
                svg: figBubble,
                alt: q('Bọt khí to chen qua miệng can dốc ngược và nổi lên trong nước, kèm mũi tên cam đi vào miệng.',
                  'A big air bubble pushes through the mouth of an inverted jug and rises through the water, with an orange air arrow entering.'),
                text: q('Không khí ngoài liền chen qua miệng thành bọt to nổi lên; áp suất trong can tăng lại, nước lại chảy.',
                  'Outside air pushes in through the mouth as a big bubble; inside pressure rises and water flows again.')
              },
              {
                svg: figTwoWay,
                alt: altTwoWay,
                text: q('Nước đi ra và không khí đi vào cùng tranh một miệng hẹp, nên hai thứ cứ phải thay phiên nhau.',
                  'Water going out and air going in fight over one narrow mouth, so they must take turns.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Trong một thí nghiệm đo trên một chai nước, dốc đứng cạn mất khoảng 10 giây, còn cắt bỏ đáy chỉ mất khoảng 2 giây.',
              'In one bottle test, pouring straight down took about 10 seconds, while cutting off the bottom took only about 2 seconds.')
          },
          {
            type: 'check',
            question: mc('p8gb-c1', 'explain',
              q('Giả sử hai can giống hệt, cùng lượng nước, cùng dốc ngược. Can có nắp lỗ khí đang mở thì nước chảy êm, can kia kêu ục ục. Vì sao?',
                'Suppose two identical jugs hold the same water and flip upside down. The jug with an open air vent flows smoothly while the other glugs. Why?'),
              [
                [q('Lỗ khí cho nước chảy thêm từ phía trên nên đỡ chen ở miệng', 'The vent lets extra water pour out the top to ease crowding'),
                  q('Can đang dốc ngược, phía trên cùng là không khí chứ nước đâu chạm tới lỗ ấy.', 'With the jug inverted, air sits at the top, so water does not even reach that vent.')],
                [q('Không khí vào lối riêng phía trên, khỏi tranh miệng với nước', 'Air gets its own path into the top instead of sharing the mouth'),
                  q('Khí vào đều qua lỗ nên áp suất trong can giữ ổn định, nước tuôn liền mạch.', 'Steady air through the vent keeps inside pressure stable so water pours smoothly.'), true],
                [q('Lỗ khí đẩy phần không khí dư trong can thoát hết ra ngoài cho nhẹ', 'The vent pushes extra trapped air out of the jug to lighten it'),
                  q('Khi nước chảy ra, trong can đang dư không khí hay đang thiếu không khí thế chỗ?', 'As water leaves, does the jug have extra air inside or need air to replace water?')],
                [q('Nắp có lỗ khí nặng hơn nên ép dòng nước trong can tụt xuống đều hơn', 'A vented lid is heavier and presses the water downward more evenly'),
                  q('Khoét thêm một lỗ nhỏ làm nắp nhẹ đi chứ đâu nặng hơn, và lỗ đang nằm phía trên không khí.', 'Adding a small hole makes a lid lighter, not heavier—and the vent opens into the air space.')]
              ],
              q('Lỗ khí mở cho không khí một lối đi riêng vào phần trên của can, giữ áp suất trong can ổn định. Nhờ vậy không khí không phải chen ngược qua miệng can nên nước chảy êm một mạch.',
                'The open vent gives air its own path into the upper space, keeping inside pressure steady. Because air no longer has to fight through the mouth, water pours out smoothly.'),
              {
                svg: figC1,
                alt: q('Hai can giống hệt nhau cùng dốc ngược: bên trái có lỗ khí phía trên và chảy êm, bên phải không có lỗ và nổi bọt ục ục, ở giữa có dấu hỏi đỏ.',
                  'Two identical inverted jugs: left has a top air vent and pours smoothly, right has no vent and glugs with bubbles, with a red question mark between.')
              })
          },
          {
            type: 'chain',
            title: q('Chênh áp suất nhỏ nhưng đủ giữ nước', 'A small pressure drop holds water back'),
            items: [
              {
                svg: figSmallDrop,
                alt: q('Hai cột so sánh áp suất: cột khí quyển bên ngoài cao hơn cột trong can chỉ vài phần trăm.',
                  'Two pressure bars: outside atmospheric pressure stands only a few percent taller than inside jug pressure.'),
                text: q('Áp suất trong can chỉ tụt vài phần trăm so với khí quyển, nhưng đủ để không khí ngoài chặn miệng.',
                  'Inside pressure drops only a few percent below atmospheric, yet enough for outside air to block the mouth.')
              },
              {
                svg: figTwoPaths,
                alt: q('Bên trái là can chỉ có một miệng hẹp bị gạch đỏ. Bên phải là can có lỗ khí riêng giúp nước ra êm kèm dấu tích xanh.',
                  'Left: jug with only one narrow mouth marked with a red cross. Right: jug with a separate air vent flowing smoothly with a green check.'),
                text: q('Muốn dòng nước chảy êm, con cần mở một lối riêng cho không khí đi vào thế chỗ nước ra.',
                  'For a smooth pour, give air its own path to enter and take the place of leaving water.')
              },
              {
                svg: figTinyMouth,
                alt: q('Ống hút hẹp bịt kín đầu trên đang giữ cột nước bên trong đứng yên, bên dưới có hai mũi tên cam chỉ không khí đẩy lên.',
                  'A narrow straw sealed at the top holds water completely still inside, with two orange upward outside air arrows below.'),
                text: q('Miệng rất nhỏ như lọ nhỏ giọt hay ống hút bịt một đầu thì khí không chen vào được, nước đứng hẳn.',
                  'Through a tiny mouth like a dropper or plugged straw, air cannot squeeze in, so water stops completely.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8gb-c2', 'real-world',
              q('Giả sử con giúp mẹ rót can nước đầy có miệng lệch về một bên vào bình. Cầm can thế nào để nước chảy êm, ít giật và ít văng?',
                'Suppose you help Mum pour a full jug with an off-centre mouth into a pitcher. How should you hold it so water flows smoothly with little splash?'),
              [
                [q('Quay miệng can lên phía trên rồi nghiêng từ từ cho nước chảy', 'Hold the jug mouth on the top side and tilt slowly'),
                  q('Nước chảy ở nửa dưới miệng, còn không khí đi êm vào nửa trên nên không giật.', 'Water leaves through the lower half of the mouth while air enters smoothly through the upper half.'), true],
                [q('Quay miệng can xuống phía dưới, sát mặt bàn rồi nghiêng sang', 'Keep the jug mouth at the bottom near the table and tilt'),
                  q('Miệng ở phía dưới bị nước dồn ngập kín ngay. Lúc đó không khí có lối nào đi vào can không?', 'With the mouth at the bottom, water floods and seals it at once. Where can air enter the jug?')],
                [q('Dốc ngược can thẳng đứng xuống ngay trên miệng bình cho nhanh', 'Flip the jug straight upside down over the pitcher'),
                  q('Dốc thẳng đứng làm nước bịt kín toàn bộ miệng can, dễ gây tiếng ục và văng tung toé.', 'Flipping straight down seals the whole mouth with water, causing glugs and big splashes.')],
                [q('Vừa dốc đứng vừa giật lên giật xuống mạnh để nước tuôn ra đều', 'Hold it straight down and shake up and down to pour evenly'),
                  q('Giật mạnh không mở lối cho khí vào mà chỉ làm tia nước bắn toé ra ngoài miệng bình.', 'Shaking does not open an air path; it only splashes water around outside the pitcher.')]
              ],
              q('Cầm cho miệng lệch ở phía trên rồi nghiêng từ từ giúp nước chảy ra ở nửa dưới miệng còn không khí đi vào êm ái ở nửa trên. Nhờ có hai lối riêng ngay tại miệng can, dòng nước đều và rất ít văng.',
                'Holding the off-centre mouth on top and tilting gently lets water pour out the lower half while air enters smoothly through the upper half. Separate paths right at the mouth keep the stream steady with minimal splash.'),
              {
                svg: figC2,
                alt: q('Bốn ô trung tính ghi bốn cách cầm can miệng lệch: miệng trên, miệng dưới, dốc thẳng và dốc và giật.',
                  'Four neutral boxes listing four ways to hold an off-centre jug: mouth on top, mouth below, straight down, and shake and pour.')
              })
          },
          {
            type: 'chain',
            title: q('Ba cách mở lối riêng cho không khí', 'Three ways to give air its own path'),
            items: [
              {
                svg: figTiltTop,
                alt: q('Can miệng lệch quay miệng lên trên và nghiêng nhẹ, mặt nước bên trong vẫn nằm ngang, nước chảy ở nửa dưới và mũi tên cam chỉ khí vào nửa trên.',
                  'An off-centre jug tilted with its mouth on top: the water surface inside stays horizontal as water pours from the lower half and an orange arrow shows air entering above.'),
                text: q('Với can miệng lệch, quay miệng lên phía trên rồi nghiêng nhẹ: nước ra nửa dưới, khí vào nửa trên.',
                  'With an off-centre mouth, hold it on top and tilt gently: water leaves below, air enters above.')
              },
              {
                svg: figVentSwirl,
                alt: altVentSwirl,
                text: q('Nắp thêm lỗ khí nhỏ, hoặc xoay tròn tạo xoáy rỗng giữa chai, đều mở đường riêng cho không khí vào.',
                  'Adding a small lid vent, or swirling a hollow vortex inside, both open a separate path for air.')
              },
              {
                svg: figBalanceEq,
                alt: altBalanceEq,
                text: q('Lúc nước vừa khựng lại ở miệng, áp suất khí trong can cộng cột nước cân bằng áp suất khí quyển.',
                  'Just as water pauses at the mouth, inside air plus water-column pressure balances atmospheric pressure.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Dốc càng đứng nước chảy càng nhanh? Không hẳn. Miệng bịt kín phải đợi bọt khí; nghiêng hở khe hay xoay tròn chai thì nhanh hơn.',
              'Does holding straight upside down always drain fastest? Not so. A sealed mouth waits for bubbles; tilting or swirling flows faster.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nước kêu ục ục là vì nước quá nặng hay can sắp hết? Sai. Can đầy vẫn kêu ngay nếu miệng bịt kín, thiếu lối cho không khí vào.',
              'Does a jug glug because water is heavy or nearly empty? No. Even a full jug glugs whenever its sealed mouth blocks incoming air.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Số liệu trong câu hỏi, trò chơi và bảng so sánh đều là giả sử. Các phép tính dùng áp suất cột nước p = d · h.',
              'Numbers in questions, games, and tables are assumed. Calculations use liquid-column pressure p = d · h.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Chỉ thử với nước trong bồn rửa hay ngoài sân, lau khô sàn kẻo trượt; không tự rót dầu nóng, xăng, hoá chất; can to nhờ người lớn.',
              'Test only with water over a sink or outdoors, and wipe spills to avoid slips; never pour hot oil, petrol, or chemicals; ask an adult for heavy jugs.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là can dốc ngược bịt kín miệng, chảy ục ục kèm dấu gạch đỏ. Bên phải là can có lỗ khí mở lối riêng, chảy êm hơn kèm dấu tích xanh.',
            'Left: sealed-mouth inverted jug glugging with a red cross. Right: vented jug with its own air path flowing smoothly with a green check.')
        },
        keyPoints: [
          { svg: figDrop, alt: altDrop, text: q('Nước ra làm khoảng khí rộng hơn, áp suất giảm dưới khí quyển.', 'Leaving water widens inside air, dropping its pressure below outside air.') },
          { svg: figTwoWay, alt: altTwoWay, text: q('Nước ra và khí vào tranh một miệng hẹp nên chảy ục ục.', 'Water out and air in fight over one mouth, causing glugs.') },
          { svg: figVentSwirl, alt: altVentSwirl, text: q('Mở lối riêng cho khí vào giúp nước chảy êm và nhanh hơn.', 'Giving air its own path lets water flow smoothly and faster.') },
          { svg: figBalanceEq, alt: altBalanceEq, text: q('Nước ngừng khi khí trong can cộng cột nước cân bằng khí quyển.', 'Flow pauses when inside air plus water column balances outside air.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Áp suất chất lỏng tăng theo chiều cao cột nước và áp suất khí quyển ép vào miệng can giải thích vì sao dòng nước tạm ngừng.', 'Liquid pressure from the water column and atmospheric pressure at the mouth explain why the stream pauses.') },
          { lesson: 'p8-density', note: q('So sánh khối lượng riêng của không khí và nước giúp con giải thích đường đi của bọt khí bên trong can.', 'Comparing the densities of air and water helps explain how air bubbles move inside the jug.') }
        ]
      },
      practice: {
        questions: [
          mc('p8gb-p1', 'connect',
            q('Nối với bài Khối lượng riêng. Vì sao bọt khí vừa chui qua miệng can dốc ngược không nằm lại ở miệng mà chạy ngược lên đỉnh can?',
              'Link to Density. Why does an air bubble entering the mouth of an upside-down jug rise to the top instead of staying at the mouth?'),
            [
              [q('Bọt khí nóng hơn nước rất nhiều nên tự bay ngược lên phía trên', 'Air bubbles are much hotter than water so they rise upward'),
                q('Nước và không khí trong phòng có cùng nhiệt độ. Con so độ nặng của cùng một thể tích nước và không khí xem.', 'Water and room air share the same temperature. Compare how heavy equal volumes of air and water are.')],
              [q('Đáy can đang ở phía trên tạo lực hút kéo bọt khí đi thẳng lên', 'The jug base above creates a pull that drags the bubble up'),
                q('Đáy can chỉ là lớp nhựa đứng yên, không có lực nào tự kéo bọt khí. Cái gì bao quanh bọt khí trong nước?', 'The plastic base cannot pull on a bubble. What surrounds the bubble inside the jug?')],
              [q('Không khí có khối lượng riêng nhỏ hơn nước nhiều nên bị đẩy nổi lên', 'Air has a much smaller density than water so buoyancy lifts it up'),
                q('Bọt khí nhẹ hơn phần nước cùng thể tích rất nhiều nên lực đẩy của nước đưa bọt nổi ngược lên trên.', 'Air is far lighter than an equal volume of water, so water’s buoyant push lifts the bubble upward.'), true],
              [q('Thành can bên trong trơn bóng nên bọt khí không thể bám lại gần miệng', 'The smooth inner wall stops the bubble from sticking near the mouth'),
                q('Dù đựng trong bình thành nhám, bọt khí trong nước vẫn nổi lên trên. Yếu tố quyết định nằm ở bản thân khí và nước.', 'Even in a rough container, air bubbles still rise in water. Look at a property of air compared with water.')]
            ],
            q('Không khí có khối lượng riêng nhỏ hơn nước hàng trăm lần. Vì vậy bọt khí chịu lực đẩy của nước mạnh hơn trọng lượng của nó và luôn nổi ngược lên khoảng khí ở phía trên can.',
              'Air has a density hundreds of times smaller than water. The water’s buoyant push therefore beats the bubble’s weight, lifting it straight up into the top air space.'),
            {
              svg: figP1,
              alt: q('Can nước dốc ngược có bọt khí nổi lên từ miệng kèm mũi tên cam chỉ lên trên và dấu hỏi đỏ bên phải.',
                'An inverted jug with bubbles rising from the mouth, an orange upward arrow, and a red question mark on the right.')
            }),
          mc('p8gb-p2', 'find-error',
            q('Giả sử bạn Tú nói: “Nước ngừng chảy giữa hai tiếng ục vì trong can thành chân không, chân không hút giữ nước lại.” Tú nhầm ở chỗ nào?',
              'Suppose Tu says: “Water pauses between glugs because a vacuum forms inside the jug and sucks the water back.” Where is Tu wrong?'),
            [
              [q('Trong can chỉ thành chân không khi nước đã chảy hết sạch ra ngoài', 'A vacuum forms inside the jug only after all the water drains out'),
                q('Khi nước chảy hết, không khí đã tràn đầy vào can rồi. Lúc nước ngừng giữa hai tiếng ục, trong can có trống rỗng không?', 'Once empty, the jug is full of air. Between glugs, is the space inside completely empty of air?')],
              [q('Chân không chỉ hút được chất khí chứ không thể hút được chất lỏng', 'A vacuum can pull only on gases and never pulls on liquids'),
                q('Khoảng trống không có vật chất thì có kéo được bất kì vật nào, dù rắn, lỏng hay khí không?', 'Can empty space with nothing in it pull on anything at all—solid, liquid, or gas?')],
              [q('Trong can vẫn thành chân không thật, nhưng chân không chỉ hút rất yếu', 'A real vacuum does form inside, yet it pulls only very weakly'),
                q('Áp suất trong can chỉ giảm vài phần trăm so với khí quyển, và chỗ trống có tự sinh lực hút không?', 'Inside pressure drops by only a few percent below outside air, and can empty space pull at all?')],
              [q('Trong can còn khí áp suất thấp hơn chút, và khí ngoài đẩy giữ nước', 'Air stays inside at slightly lower pressure; outside air pushes water'),
                q('Áp suất trong can chỉ giảm vài phần trăm chứ không phải chân không, và chính khí quyển bên ngoài đẩy lên mặt nước.', 'Inside pressure falls only a few percent—never a vacuum—and outside atmospheric pressure pushes against the water.'), true]
            ],
            q('Trong can không hề thành chân không: vẫn còn không khí với áp suất chỉ thấp hơn khí quyển vài phần trăm. Chỗ trống cũng không biết hút; chính áp suất khí quyển bên ngoài đẩy vào mặt nước ở miệng can làm nước tạm ngừng.',
              'No vacuum forms inside: air remains at only a few percent below atmospheric pressure. Empty space cannot pull either; outside atmospheric pressure pushing up at the mouth is what briefly holds the water back.'),
            {
              svg: figP2,
              alt: q('Can nước dốc ngược lúc dòng nước tạm ngừng ở miệng, bên phải có dấu hỏi đỏ hỏi bạn Tú nhầm ở đâu.',
                'An inverted jug as flow pauses at the mouth, with a red question mark asking where Tu is wrong.')
            }),
          mc('p8gb-p3', 'what-if',
            q('Giả sử can nước dốc ngược đang chảy thành dòng êm nhờ lỗ khí mở ở phía trên. Con lấy ngón tay bịt kín lỗ khí ấy thì sao?',
              'Suppose an inverted water jug pours smoothly because its top air vent is open. What happens if you seal that vent tight with your finger?'),
            [
              [q('Nước phun mạnh hơn vì không khí bên ngoài không còn đè từ phía trên', 'Water shoots out faster since outside air no longer presses from above'),
                q('Không khí phía trên đang giúp đẩy nước xuống hay cản nước ra? Khi bịt lỗ lại, áp suất trên mặt nước đổi thế nào?', 'Was air entering the top helping push water out or blocking it? Once sealed, what happens to pressure above the water?')],
              [q('Dòng chảy mất êm, chuyển sang ngắt quãng kêu ục ục và nổi bọt ở miệng', 'The smooth stream breaks into glugging bursts with bubbles at the mouth'),
                q('Mất lối riêng ở trên, không khí buộc phải chen vào qua miệng can để thế chỗ nước nên dòng chảy lại giật từng đợt.', 'With the top path sealed, air must push in through the mouth to replace water, so flow turns jerky again.'), true],
              [q('Dòng nước vẫn chảy êm y như cũ vì đã có sẵn đà tuôn mạnh từ trước', 'The stream stays just as smooth because the water is already moving fast'),
                q('Nước chảy thêm một ít thì khoảng khí trên đỉnh can rộng ra ngay. Đà chảy có giữ áp suất trong can khỏi giảm không?', 'As more water leaves, the air pocket widens right away. Can momentum stop inside pressure from dropping?')],
              [q('Toàn bộ nước trong can bị kéo ngược trở lên đáy can ngay lập tức', 'All the water inside gets pulled straight back up to the jug base at once'),
                q('Trọng lượng vẫn kéo nước xuống, còn khí ngoài chỉ tạm cân bằng cột nước rồi chen vào thành bọt chứ không kéo ngược cả can.', 'Weight still pulls water down; outside air briefly balances the column and then enters as bubbles rather than lifting it all.')]
            ],
            q('Khi lỗ khí bị bịt kín, không khí không còn lối riêng đi vào phía trên nữa. Áp suất trong can tụt xuống, khiến không khí bên ngoài phải chen ngược qua miệng can thành từng bọt to làm nước chảy ục ục từng đợt.',
              'Sealing the vent blocks air’s separate top path. Inside pressure drops, forcing outside air to bubble back through the mouth so the smooth stream breaks into glugging bursts.'),
            {
              svg: figP3,
              alt: q('Can nước dốc ngược có lỗ khí phía trên bị nút đỏ bịt kín, bên phải có dấu hỏi đỏ hỏi dòng nước đổi thế nào.',
                'An inverted water jug whose top air vent is sealed by a red plug, with a red question mark asking how the flow changes.')
            }),
          {
            id: 'p8gb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử can cứng dốc ngược, mặt nước cao hơn miệng 0,25 m, khí quyển 100 kPa, trọng lượng riêng nước 10 000 N/m³. Lúc nước vừa ngừng, áp suất khí trong can bằng bao nhiêu kPa?',
              'Suppose a rigid inverted jug has water 0.25 m above its mouth, outside air at 100 kPa, and water specific weight 10,000 N/m³. When flow just stops, what is the air pressure inside, in kPa?'),
            figure: {
              svg: figP4,
              alt: q('Can nước cứng dốc ngược kèm số liệu giả sử: cột nước cao 0,25 m, khí quyển 100 kPa, trọng lượng riêng 10 000 N/m³, hỏi áp suất khí trong can theo kPa.',
                'An inverted rigid jug with assumed givens: water height 0.25 m, atmospheric pressure 100 kPa, specific weight 10,000 N/m³, asking for inside air pressure in kPa.')
            },
            answer: 97.5, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 102.5, feedback: q('Con đã cộng áp suất cột nước với áp suất khí quyển thay vì trừ. Trong can ép yếu hơn hay mạnh hơn ngoài?', 'You added water-column pressure to outside air instead of subtracting. Is inside pressure lower or higher than outside?') },
              { value: 2.5, feedback: q('Đây mới là áp suất của riêng cột nước theo kPa. Đề hỏi áp suất không khí ở phía trên trong can.', 'That is only the water column’s pressure in kPa. The question asks for the air pressure inside the jug.') },
              { value: 75, feedback: q('Con đổi nhầm đơn vị từ Pa sang kPa rồi. Nhớ 1 kPa = 1 000 Pa, con chia lại áp suất cột nước nhé.', 'You converted from Pa to kPa wrongly. Remember 1 kPa = 1,000 Pa, and convert the water-column pressure again.') }
            ],
            wrongFeedback: q('Lúc nước vừa ngừng, trong và ngoài miệng can đang cân bằng. Ở phía trong, những gì đang cùng ép xuống miệng can?', 'When flow just stops, the two sides of the mouth balance. On the inside, what things press down on the mouth together?'),
            hint: q('Khi nước vừa ngừng, tổng áp suất khí trong can và áp suất cột nước bằng áp suất nào bên ngoài?', 'When flow just stops, inside air pressure plus water-column pressure equals which outside pressure?'),
            explain: q('Áp suất cột nước là 10 000 · 0,25 = 2 500 Pa = 2,5 kPa. Khi nước vừa ngừng, áp suất khí trong can cộng cột nước bằng 100 kPa, nên áp suất khí trong can là 100 − 2,5 = 97,5 kPa.',
              'Water-column pressure is 10,000 · 0.25 = 2,500 Pa = 2.5 kPa. When flow pauses, inside air plus water column equals 100 kPa, so inside air is 100 − 2.5 = 97.5 kPa.')
          },
          {
            id: 'p8gb-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc xảy ra trong một đợt ục của can nước dốc ngược theo đúng thứ tự, bắt đầu từ lúc nước vừa tuôn ra.',
              'Put these five events of one glug in an upside-down jug in the right order, starting just as water pours out.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Một ít nước tuôn ra khỏi miệng can dốc ngược', 'A burst of water pours out of the upside-down jug mouth') },
              { text: q('Khoảng không khí trong can rộng ra khiến áp suất của nó giảm', 'The air pocket inside widens so its pressure drops') },
              { text: q('Dòng nước ở miệng can chậm hẳn lại rồi gần như ngừng chảy', 'The water stream at the mouth slows down and nearly stops') },
              { text: q('Không khí bên ngoài chen qua miệng can thành bọt to nổi lên', 'Outside air pushes in through the mouth as a big rising bubble') },
              { text: q('Áp suất khí trong can tăng trở lại, sẵn sàng cho đợt chảy sau', 'Air pressure inside rises again, ready for the next burst') }
            ],
            wrongFeedback: q('Con lần theo từng cặp việc kề nhau: việc trước vừa xong đã làm thay đổi gì để việc ngay sau xảy ra?', 'Check each neighbouring pair: what change does the earlier event cause so the next one happens?'),
            hint: q('Với mỗi việc, con hỏi: điều gì phải xảy ra trước thì việc này mới xảy ra được?', 'For each event, ask: what must happen first before this event can happen?'),
            explain: q('Nước tuôn ra làm khoảng khí trong can rộng ra và giảm áp suất, khiến dòng nước gần như ngừng. Không khí bên ngoài liền chen vào thành bọt to, làm áp suất trong can tăng lại để đợt sau tiếp tục.',
              'Leaving water widens the air space and drops its pressure until flow nearly stops. Outside air then bubbles in, raising inside pressure again for the next burst.')
          },
          mc('p8gb-p6', 'real-world',
            q('Bảng ghi kết quả giả sử bốn cách rót cùng một can nước 5 lít vào bình miệng nhỏ. Yêu cầu là rót xong trong 1 phút và văng không quá 50 mL. Con chọn cách nào?',
              'The table shows assumed results for four ways to pour one 5 L jug into a narrow pitcher. You must finish within 1 minute and splash at most 50 mL. Which way do you pick?'),
            [
              [q('Cách A vì dốc đứng mất 45 giây, kịp trong giới hạn 1 phút', 'Way A because upright takes 45 s, within the 1-minute limit'),
                q('Cách A xong trong 1 phút nhưng văng tới 300 mL. Con so với mức văng tối đa đề yêu cầu.', 'Way A finishes within 1 minute yet splashes 300 mL. Compare that with the splash limit.')],
              [q('Cách B vì nghiêng miệng ở dưới chỉ tốn 38 giây và ít văng hơn A', 'Way B because mouth-low takes 38 s and splashes less than A'),
                q('Cách B nhanh hơn A, nhưng lượng nước văng 120 mL vẫn vượt quá mức 50 mL cho phép.', 'Way B is faster than A, yet splashing 120 mL still exceeds the 50 mL limit.')],
              [q('Cách C vì xong trong 34 giây và chỉ văng 10 mL, đạt cả hai mức', 'Way C because it takes 34 s and splashes 10 mL, meeting both'),
                q('Rót nghiêng miệng ở trên vừa dưới 60 giây vừa văng rất ít nên đạt cả hai yêu cầu.', 'Tilting with the mouth on top finishes well under 60 s with tiny splash, meeting both rules.'), true],
              [q('Cách D vì nghiêng ít chảy mảnh, chỉ văng 5 mL là ít nhất bảng', 'Way D because a slight tilt splashes just 5 mL, lowest of all'),
                q('Cách D văng ít nhất nhưng mất tới 150 giây, lâu hơn giới hạn 1 phút rất nhiều.', 'Way D splashes least, yet takes 150 s—far longer than the 1-minute limit.')]
            ],
            q('Cần xong trong 60 giây (1 phút) và văng tối đa 50 mL. Cách A văng 300 mL, cách B văng 120 mL, cách D mất tới 150 giây; chỉ cách C (34 giây, văng 10 mL) đạt cả hai yêu cầu.',
              'You need at most 60 s (1 minute) and 50 mL of splash. Way A splashes 300 mL, B splashes 120 mL, and D takes 150 s; only way C (34 s, 10 mL splash) meets both limits.'),
            {
              svg: figP6,
              alt: q('Bảng bốn cách rót giả sử gồm thời gian và nước văng: A dốc đứng 45 s, 300 mL; B miệng dưới 38 s, 120 mL; C miệng trên 34 s, 10 mL; D nghiêng ít 150 s, 5 mL.',
                'Table of four assumed pouring methods with time and splash: A straight 45 s, 300 mL; B mouth low 38 s, 120 mL; C mouth top 34 s, 10 mL; D slight tilt 150 s, 5 mL.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống rót nước, bình uống và giải thích cho bạn ngoài đời. Mọi số liệu và nhân vật đều là giả sử.',
          'Three real-world situations with tanks, water dispensers, and explaining to a friend. All numbers and characters are made up.'),
        questions: [
          mc('p8gb-a1', 'real-world',
            q('Giả sử thùng nước rửa tay ở trường có vòi gần đáy, nắp trên đậy kín khít. Mở vòi thì lúc đầu chảy mạnh, lát sau chỉ nhỏ giọt dù thùng đầy, vòi không nghẹt. Nên làm gì?',
              'Suppose a school hand-wash tank has a bottom tap and a tight lid. Opened, it flows fast then slows to a drip though full and unclogged. What should you do?'),
            [
              [q('Nới lỏng nắp phía trên một chút để không khí vào thế chỗ nước', 'Loosen the top lid slightly so air can enter to replace water'),
                q('Khí vào từ phía trên giữ áp suất trên mặt nước bằng khí quyển nên vòi chảy mạnh đều trở lại.', 'Air entering at the top restores atmospheric pressure above the water so the tap flows strongly again.'), true],
              [q('Đóng vòi lại rồi mở thật mạnh tay cho dòng nước lấy đà tuôn ra', 'Shut the tap and yank it wide open so water gains a fresh rush'),
                q('Vòi đang mở sẵn và không bị nghẹt. Khi nắp vẫn kín, đóng mở vòi có đưa thêm không khí vào thùng không?', 'The tap is already open and unclogged. With the lid sealed, does turning the tap let air into the tank?')],
              [q('Đặt thêm vật nặng lên trên nắp kín để nén nước trong thùng ra', 'Stack a heavy weight onto the tight lid to press water out'),
                q('Thùng vỏ cứng không bẹp xuống khi đặt vật lên nắp, mà bên trong đang thiếu không khí vào thế chỗ nước.', 'A rigid tank does not crush under a weight on the lid; what the inside lacks is incoming air.')],
              [q('Thay chiếc vòi mới to gấp đôi nhưng vẫn giữ nắp trên vặn thật chặt', 'Fit a new tap twice as wide while keeping the top lid shut tight'),
                q('Nắp trên vẫn kín thì không khí vẫn phải tranh lối ngược qua vòi, nước sẽ giật ục ục chứ không chảy êm.', 'With the lid sealed, air must still fight back through the tap, causing glugs rather than smooth flow.')]
            ],
            q('Nắp đậy kín khiến không khí không vào được khi nước chảy ra, nên áp suất khí trên mặt nước giảm thấp hơn khí quyển và làm nước chỉ nhỏ giọt. Chỉ cần nới lỏng nắp trên một chút để không khí vào là vòi chảy mạnh trở lại.',
              'A tight lid blocks air as water drains, lowering air pressure above the water until flow slows to a drip. Loosening the top lid slightly lets air enter so the tap flows strongly again.'),
            {
              svg: figA1,
              alt: q('Thùng nước rửa tay đầy nước đậy nắp kín phía trên, vòi gần đáy chỉ nhỏ vài giọt nước, bên phải có dấu hỏi đỏ.',
                'A full hand-wash tank with a tight top lid and a bottom tap only dripping, with a red question mark on the right.')
            }),
          mc('p8gb-a2', 'real-world',
            q('Giả sử bình nước uống 20 lít úp trên máy bị nứt một khe nhỏ ở phía trên, khiến nước ở khay dưới dâng lên rồi tràn ra sàn. Vì sao và nên làm gì?',
              'Suppose a 20 L water jug inverted on a dispenser develops a small crack near its top, making the tray below rise and overflow. Why, and what should you do?'),
            [
              [q('Nước phun từ khe nứt phía trên; dán băng keo tạm rồi dùng tiếp', 'Water sprays from the top crack; tape over it and keep using it'),
                q('Phía trên cùng trong bình đang là không khí chứ không có nước. Khe nứt đó đang cho thứ gì đi vào bình?', 'Air—not water—sits at the top of the inverted jug. What is actually sneaking in through that crack?')],
              [q('Áp suất khí quyển quanh máy bỗng tăng mạnh; chuyển máy sang góc phòng khác', 'Room air pressure suddenly jumped; move the dispenser to another corner'),
                q('Áp suất không khí trong cùng một căn phòng là như nhau ở mọi góc. Dấu hiệu bất thường nằm ngay trên vỏ bình.', 'Air pressure is equal in every corner of the room. Look at the crack right on top of the jug.')],
              [q('Bình quá đầy nước nên nặng quá mức; xả bớt nửa bình rồi vẫn để bình nứt dùng', 'The jug is simply too heavy when full; drain half and keep the cracked jug'),
                q('Bình lành đầy 20 lít vẫn giữ nước yên trong khay. Nếu vẫn để khe nứt ở trên, nước có ngừng chảy tràn không?', 'An intact full 20 L jug never overflows the tray. With the top crack still open, will draining stop?')],
              [q('Khí lọt khe nứt làm áp suất bằng ngoài nên nước cứ chảy; thay bình lành', 'Air leaks in the crack so pressures match and water drains; swap the jug'),
                q('Khí vào tự do qua khe nứt khiến khay không giữ nổi mực nước; cần nhấc bình hỏng ra và thay bình kín lành.', 'Air entering freely through the crack stops the tray from holding the level; remove and replace the cracked jug.'), true]
            ],
            q('Bình lành giữ được mực nước trong khay vì phía trên kín khí nên áp suất trong bình nhỏ hơn khí quyển. Khi bị nứt phía trên, không khí ngoài lọt vào làm áp suất trong bằng ngoài, nước cứ chảy xuống làm tràn khay; cần nhờ người lớn thay bình lành và lau khô sàn.',
              'An intact jug holds tray level because its sealed top stays below atmospheric pressure. A top crack lets outside air in so pressures match and water keeps draining, overflowing the tray; ask an adult to swap in an intact jug and wipe the floor dry.'),
            {
              svg: figA2,
              alt: q('Bình nước uống 20 lít úp trên khay có vết nứt đỏ ở phía trên và nước tràn qua hai mép khay bên dưới, kèm dấu hỏi đỏ.',
                'An inverted 20 L dispenser jug with a red crack near its top and water overflowing both edges of the tray below, with a red question mark.')
            }),
          {
            id: 'p8gb-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nhìn nắp can nước rồi hỏi: “Can đã có miệng to rồi, sao người ta còn làm thêm một lỗ bé xíu trên nắp?” Con trả lời bạn thế nào?',
              'Your friend looks at a jug lid and asks: “The jug already has a wide mouth—why add a tiny extra hole on the lid?” How do you answer?'),
            figure: {
              svg: figA3,
              alt: q('Hình vẽ trung tính màu xám một chiếc can có miệng to và một lỗ nhỏ khoanh nét đứt trên đỉnh, bên phải có dấu hỏi đỏ.',
                'Neutral grey drawing of a jug with a wide mouth and a small dashed-ring hole on top, with a red question mark on the right.')
            },
            points: [
              q('Nước chảy ra làm không khí trong can loãng đi, áp suất thấp hơn bên ngoài.', 'Leaving water widens inside air, lowering its pressure below outside air.'),
              q('Không có lỗ nhỏ, nước ra và khí vào tranh cùng miệng nên chảy giật ục ục.', 'Without the hole, water and air fight over one mouth, causing jerky glugs.'),
              q('Lỗ nhỏ mở lối riêng cho khí vào thế chỗ nước, giúp dòng rót chảy êm, đỡ văng.', 'The tiny hole gives air its own entry path so pouring stays smooth and steady.')
            ],
            model: q('Lỗ bé ấy không phải để nước chảy thêm mà để mở lối riêng cho không khí vào can cậu ạ. Nước chảy ra làm áp suất trong can giảm; không có lỗ khí thì nước ra và khí vào tranh nhau một miệng nên kêu ục ục, dễ văng. Mở lỗ khí là rót êm ngay.',
              'That tiny hole isn’t for extra water—it gives air its own way in. As water leaves, inside pressure drops; without a vent, water leaving and air entering fight over one mouth, causing glugs and splashes. Opening the vent makes pouring smooth.'),
            explain: q('Lỗ nhỏ trên nắp là lỗ thông khí: không khí đi vào qua đó để giữ áp suất trong can thay vì phải chen ngược qua miệng rót, nhờ vậy nước chảy đều và ít văng.',
              'The tiny hole on the lid is an air vent: air enters through it to maintain inside pressure instead of pushing back through the spout, keeping the pour smooth with less splash.')
          }
        ],
        mission: q('Con làm ở bồn rửa hoặc ngoài sân, lau khô sàn kẻo trượt. Lấy một chai nhựa 1,5 lít đầy nước đổ hết vào chậu ba lần: dốc đứng thẳng; nghiêng chai để miệng hé một khe cho khí vào; xoay tròn tạo xoáy rồi dốc. Bấm giờ từng lần, lập bảng so sánh rồi viết 2 câu giải thích; nước đổ ra dùng lại để tưới cây.',
          'Work over a sink or outdoors and wipe spills dry to avoid slips. Fill one 1.5 L plastic bottle with water and empty it into a basin three times: straight upside down; tilted with a small air gap at the mouth; swirled into a vortex then inverted. Time each pour, record a table, and write 2 sentences explaining why; reuse the water for plants.')
      },
      review: {
        cards: [
          {
            id: 'p8gb-r1',
            front: q('Vì sao nước trong can dốc ngược chảy từng đợt kêu ục ục thay vì chảy đều?', 'Why does water from an inverted jug glug out in bursts instead of flowing smoothly?'),
            back: q('Nước chảy ra làm áp suất khí trong can giảm thấp hơn khí quyển; nước và không khí phải thay phiên nhau qua cùng một miệng hẹp nên chảy từng đợt ục ục.', 'Leaving water lowers inside air pressure below outside air; water out and air in must take turns through one narrow mouth, causing glugging bursts.')
          },
          {
            id: 'p8gb-r2',
            front: q('Lúc nước ngừng giữa hai tiếng ục, trong can có phải chân không hút nước lại không?', 'When water pauses between glugs, is there a vacuum inside sucking the water back?'),
            back: q('Không. Áp suất trong can chỉ giảm vài phần trăm so với khí quyển; chính áp suất khí quyển bên ngoài đẩy lên mặt nước ở miệng can.', 'No. Inside pressure drops only a few percent below outside air; outside atmospheric pressure pushing upward at the mouth holds the water back.')
          },
          {
            id: 'p8gb-r3',
            front: q('Nêu ba cách mở lối riêng cho không khí để rót nước chảy êm, ít văng.', 'Name three ways to give air its own path so water pours smoothly with less splash.'),
            back: q('Quay miệng lệch lên phía trên rồi nghiêng từ từ; mở thêm lỗ khí nhỏ trên nắp; hoặc xoay tròn chai tạo xoáy có đường rỗng ở giữa.', 'Hold an off-centre mouth on top and tilt slowly; open a small air vent on the lid; or swirl the bottle to form a hollow vortex core.')
          },
          {
            id: 'p8gb-r4',
            front: q('Vì sao bình nước 20 lít úp trên máy bị nứt khe nhỏ phía trên lại làm tràn khay?', 'Why does a small crack near the top of an inverted 20 L dispenser jug overflow the tray?'),
            back: q('Không khí bên ngoài lọt qua khe nứt làm áp suất trong bình bằng khí quyển, nên nước cứ chảy xuống tràn khay; cần thay bình kín lành.', 'Outside air leaks through the crack so inside pressure matches atmospheric pressure, letting water keep draining and overflow; replace the jug.')
          },
          {
            id: 'p8gb-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi làm thí nghiệm rót chất lỏng?', 'What safety rules apply when testing how liquids pour?'),
            back: q('Chỉ thử với nước trong bồn rửa hay ngoài sân và lau khô sàn kẻo trượt; không tự rót dầu nóng, xăng, hoá chất; can to thì nhờ người lớn.', 'Test only with water over a sink or outdoors and wipe spills dry; never pour hot oil, petrol, or chemicals; ask an adult to handle heavy jugs.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
