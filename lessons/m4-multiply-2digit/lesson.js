/* m4-multiply-2digit — Nhân với số có hai chữ số (Toán 4, CT GDPT 2018).
 * Every area grid and vertical multiplication uses KL.widgets['m4-multiply-2digit/area-grid'].model.
 * Visual-first YOUNG limits (grade 4): chain <= 14 words, text <= 20, callout <= 32, check <= 22, keyPoints <= 8.
 * Phone font rule 77: all SVGs viewBox width 400, size >= 22 (real VI >= 18.7 px, EN >= 15.3 px on 390 px screen). */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-multiply-2digit/area-grid'].model;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function num(x, y, s, size, fill, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(String(s)) + '</text>';
  }
  function tick(x, y, k) { k = k || 0.75; return '<path d="M' + x + ',' + y + ' l' + (12 * k).toFixed(1) + ',' + (14 * k).toFixed(1) + ' l' + (24 * k).toFixed(1) + ',-' + (30 * k).toFixed(1) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 0.75; var d = +(26 * k).toFixed(1); return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>'; }

  /* ---------- hook: before-state only (no answer 384 shown, Rule 51) ---------- */
  var picHook = card(
    '<rect x="18" y="14" width="364" height="60" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(200, 38, '12 xe buýt · mỗi xe 32 chỗ', '12 buses · 32 seats each', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="18" y="88" width="174" height="84" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(105, 118, 'Cần chở', 'Need seats', { size: 22, weight: 800, fill: GREEN }) +
    T(105, 156, '350 bạn', '350 kids', { size: 22, weight: 800, fill: INK }) +
    '<rect x="208" y="88" width="174" height="84" rx="12" fill="#fff1f2" stroke="' + RED + '" stroke-width="2.5"/>' +
    T(295, 118, 'Minh nhẩm', 'Minh adds', { size: 22, weight: 800, fill: RED }) +
    num(295, 156, '32+64 = 96 ?', 22, RED) +
    T(200, 204, '12 xe có đủ cho 350 bạn?', 'Are 12 buses enough?', { size: 22, weight: 800, fill: PURPLE }),
    248
  );

  /* ---------- chain 1: tách chục và đơn vị (36 × 23 = 828) ---------- */
  var picSplit = card(
    '<rect x="24" y="18" width="352" height="58" rx="12" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="3"/>' +
    num(200, 56, '36 × 23', 32, PURPLE) +
    arrow(150, 80, 108, 114, BLUE, 4) + arrow(250, 80, 292, 114, ORANGE, 4) +
    '<rect x="18" y="118" width="172" height="68" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    num(104, 148, '36 × 20', 24, BLUE) + num(104, 178, '= 720', 24, BLUE) +
    '<rect x="210" y="118" width="172" height="68" rx="12" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    num(296, 148, '36 × 3', 24, ORANGE) + num(296, 178, '= 108', 24, ORANGE) +
    num(200, 224, '720 + 108 = 828', 26, GREEN),
    240
  );
  var picArea36x23 = M.areaSvg(36, 23, { h: 248 });

  /* ---------- chain 2: đặt tính dọc thẳng cột (36 × 23) ---------- */
  var picColP1 = card(
    M.columnMulSvg(36, 23, { xRight: 158, y0: 44, cell: 34, size: 26, showP2: false, showRes: false }) +
    T(292, 92, 'Tích riêng 1', '1st product', { size: 22, weight: 800, fill: BLUE }) +
    num(292, 150, '36 × 3 = 108', 22, BLUE),
    220
  );
  var picColP2 = card(
    M.columnMulSvg(36, 23, { xRight: 158, y0: 44, cell: 34, size: 26, showRes: false, hiP2: true, showShiftArrow: true }) +
    T(294, 88, 'Tích riêng 2', '2nd product', { size: 22, weight: 800, fill: ORANGE }) +
    num(294, 146, '36 × 2 = 72', 22, ORANGE) +
    T(294, 180, '72 chục = 720', '72 tens = 720', { size: 22, weight: 700, fill: INK }),
    236
  );
  var picColDone = card(
    M.columnMulSvg(36, 23, { xRight: 162, y0: 42, cell: 34, size: 26 }) +
    T(296, 108, 'Lùi 1 cột', 'Shift 1 left', { size: 22, weight: 800, fill: ORANGE }) +
    T(296, 178, 'Cộng: 828', 'Sum: 828', { size: 24, weight: 800, fill: GREEN }),
    242
  );

  /* ---------- chain 3: ước lượng để kiểm kết quả ---------- */
  var picEstRound = card(
    num(200, 48, '36 × 23', 30, INK) +
    arrow(160, 58, 120, 96, BLUE, 4) + arrow(240, 58, 280, 96, ORANGE, 4) +
    '<rect x="34" y="102" width="144" height="52" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    num(106, 137, '≈ 40', 26, BLUE) +
    '<rect x="222" y="102" width="144" height="52" rx="10" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    num(294, 137, '≈ 20', 26, ORANGE) +
    num(200, 200, '40 × 20 = 800', 28, GREEN),
    224
  );
  var picEstCheck = card(
    '<rect x="18" y="22" width="174" height="120" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    num(105, 62, '828', 30, GREEN) + tick(88, 92, 0.8) +
    T(105, 126, 'Gần 800', 'Near 800', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="208" y="22" width="174" height="120" rx="12" fill="#fff1f2" stroke="' + RED + '" stroke-width="2.5"/>' +
    num(295, 62, '180', 30, RED) + cross(282, 74, 0.7) +
    T(295, 126, 'Quá bé!', 'Too small!', { size: 22, weight: 800, fill: RED }) +
    T(200, 182, 'Ước lượng bắt ngay lỗi cột', 'Estimating catches shifts', { size: 22, weight: 800, fill: INK }),
    228
  );

  /* ---------- standalone why figure (1 of max 2): right vs wrong shift for 36 × 23 ---------- */
  var picCompareShift = card(
    M.columnMulSvg(36, 23, { xRight: 146, y0: 44, cell: 32, size: 24, hiP2: true, wrongNoShift: true }) +
    cross(162, 168, 0.7) +
    M.columnMulSvg(36, 23, { xRight: 332, y0: 44, cell: 32, size: 24, hiP2: true }) +
    tick(354, 184, 0.7) +
    T(104, 240, 'Sai: không lùi', 'Wrong: no shift', { size: 22, weight: 800, fill: RED }) +
    T(294, 240, 'Đúng: lùi 1 cột', 'Right: shifted', { size: 22, weight: 800, fill: GREEN }),
    280
  );

  /* ---------- question figures (only where reading column/diagram is needed) ---------- */
  var picCheckC2 = card(
    M.columnMulSvg(28, 14, { xRight: 186, y0: 44, cell: 34, size: 26, showRes: false, hiP2: true }) +
    arrow(254, 134, 206, 134, ORANGE, 4) +
    T(316, 132, 'Giá trị = ?', 'Value = ?', { size: 22, weight: 800, fill: ORANGE }),
    210
  );
  var picErrNam = card(
    T(62, 42, 'Nam', 'Nam', { size: 24, weight: 800, fill: RED }) +
    M.columnMulSvg(47, 13, { xRight: 274, y0: 46, cell: 36, size: 26, hiP2: true, wrongNoShift: true }),
    236
  );
  var picConnectP5 = M.areaSvg(39, 17, { hidePart: 'to', showTotal: false, h: 224 });

  /* ---------- summary map: unique top banner + 2-column split + bottom estimation strip (400 x 564) ---------- */
  var figMap = (function () {
    var H = 564, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    // Top central formula banner
    s += '<rect x="20" y="12" width="360" height="64" rx="18" fill="#ede9fe" stroke="#7c3aed" stroke-width="3.5"/>';
    s += T(200, 40, 'Nhân với số có hai chữ số', 'Multiply by 2-digit numbers', { size: 22, weight: 800, fill: PURPLE });

    // Left column: Area model / Split
    s += '<rect x="14" y="92" width="180" height="316" rx="16" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(104, 124, '1. Tách số', '1. Split', { size: 22, weight: 800, fill: BLUE });
    s += '<rect x="34" y="168" width="88" height="58" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>' + num(78, 204, '600', 22, BLUE);
    s += '<rect x="122" y="168" width="56" height="58" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2"/>' + num(150, 204, '120', 22, ORANGE);
    s += '<rect x="34" y="226" width="88" height="36" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' + num(78, 252, '90', 22, GREEN);
    s += '<rect x="122" y="226" width="56" height="36" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2"/>' + num(150, 252, '18', 22, PURPLE);
    s += num(104, 304, '36 × 20 = 720', 22, BLUE);
    s += num(104, 340, '36 × 3 = 108', 22, ORANGE);
    s += num(104, 384, 'Tổng = 828', 22, GREEN);

    // Right column: Column method with shift
    s += '<rect x="206" y="92" width="180" height="316" rx="16" fill="#fff" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += T(296, 124, '2. Đặt tính', '2. Columns', { size: 22, weight: 800, fill: ORANGE });
    s += M.columnMulSvg(36, 23, { xRight: 334, y0: 186, cell: 30, size: 24, hiP2: true });
    s += T(296, 366, 'Lùi sang trái', 'Shift 1 left', { size: 22, weight: 800, fill: ORANGE });

    // Bottom estimation strip
    s += '<rect x="14" y="424" width="372" height="126" rx="16" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(200, 458, '3. Ước lượng để kiểm tra', '3. Estimate to check', { size: 22, weight: 800, fill: GREEN });
    s += num(200, 508, '36 × 23 ≈ 40 × 20 = 800', 24, INK);
    s += T(200, 536, '828 gần 800 (hợp lý)', '828 is near 800', { size: 22, weight: 700, fill: GREEN });

    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-multiply-2digit',
    version: 1,
    minutes: 25,
    summary: q(
      '12 xe buýt mỗi xe 32 chỗ có chở đủ 350 bạn không? Con sẽ học tách chục–đơn vị, đặt tính lùi cột và ước lượng.',
      'Can 12 buses of 32 seats carry 350 kids? Learn to split tens and ones, shift the second column, and estimate.'
    ),

    terms: [
      { vi: 'tích riêng thứ nhất', en: 'first partial product', note: q('kết quả khi nhân với chữ số hàng đơn vị', 'the result of multiplying by the ones digit') },
      { vi: 'tích riêng thứ hai', en: 'second partial product', note: q('kết quả khi nhân với chữ số hàng chục, viết lùi sang trái một cột', 'the result of multiplying by the tens digit, shifted one column left') },
      { vi: 'lùi sang trái một cột', en: 'shift one column left', note: q('vì tích riêng thứ hai tính theo hàng chục (nhân với 10)', 'because the second partial product counts tens (times 10)') },
      { vi: 'mô hình diện tích', en: 'area model', note: q('hình chữ nhật chia 4 ô theo chục và đơn vị để cộng 4 tích nhỏ', 'a rectangle split into 4 parts by tens and ones') },
      { vi: 'ước lượng tích', en: 'estimate a product', note: q('làm tròn hai thừa số về số tròn chục rồi nhẩm nhanh để bắt lỗi lớn', 'round both factors to the nearest ten to spot big errors') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Nhân với số có hai chữ số (Thầy Liêm)', 'Multiplying by a two-digit number (Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=awDL55FNITo' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Mô hình diện tích cho phép nhân 2 chữ số (EN)', 'Area model 2-digit by 2-digit multiplication'),
        url: search('area model 2 digit by 2 digit multiplication 4th grade') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đặt tính nhân với số có hai chữ số (EN)', 'Standard algorithm 2-digit multiplication for kids'),
        url: search('multiplying by 2 digit numbers standard algorithm 4th grade') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Giả sử mỗi xe buýt chở được 32 bạn. Trường thuê 12 xe để chở 350 bạn đi bảo tàng. Minh nhẩm 32 × 1 = 32 và 32 × 2 = 64, cộng thành 96 chỗ rồi lo thiếu xe.',
          'Suppose each bus seats 32 students. The school rents 12 buses for 350 students. Minh calculates 32 × 1 = 32 and 32 × 2 = 64, adds 96 seats, and worries it is too few.'
        ),
        figure: {
          svg: picHook,
          alt: q('12 xe buýt mỗi xe 32 chỗ, cần chở 350 bạn, giấy nháp của Minh ghi 32 cộng 64 bằng 96.', '12 buses with 32 seats each for 350 kids; Minh’s note says 32 + 64 = 96.')
        },
        prompt: q('Theo con, 12 xe có đủ chỗ cho 350 bạn không?', 'Are 12 buses enough for all 350 students?'),
        options: [
          { text: q('Không đủ chỗ, vì 12 xe chỉ có 96 chỗ', 'Not enough, because 12 buses have 96 seats') },
          { text: q('Vừa khít, vì 12 xe có đúng 350 chỗ', 'Exact fit, because 12 buses have 350 seats') },
          { text: q('Đủ chỗ, vì 12 xe có tới 384 chỗ', 'Enough, because 12 buses have 384 seats') }
        ],
        answer: 2,
        reveal: q(
          '12 xe có tới 384 chỗ nên đủ cho 350 bạn! Chữ số 1 trong số 12 là 1 chục (10), nên 32 × 10 = 320, thêm 32 × 2 = 64 là 384. Minh đã coi 1 chục như 1 đơn vị.',
          '12 buses hold 384 seats, plenty for 350 students! The digit 1 in 12 means 1 ten (10), so 32 × 10 = 320, plus 32 × 2 = 64 gives 384. Minh treated 1 ten as 1 one.'
        )
      },

      explore: {
        intro: q(
          'Đây là **Lưới diện tích**. Con bấm +1, −1 hoặc +10, −10 để đổi hai thừa số a và b, rồi xem 4 ô tích nhỏ cộng lại ra kết quả thế nào.',
          'This is the **Area grid**. Tap +1, −1 or +10, −10 to change factors a and b and watch the 4 partial products add up.'
        ),
        widget: 'm4-multiply-2digit/area-grid',
        tasks: [
          { id: 't-25-14', auto: true, text: q('Từ 24 × 13, bấm nút +1 để dựng phép nhân 25 × 14 rồi xem 4 ô tích.', 'From 24 × 13, use +1 buttons to build 25 × 14 and check all 4 parts.') },
          { id: 't-34-13', auto: true, text: q('Về 24 × 13 rồi bấm +10 cho a thành 34 × 13. Tích tăng thêm bao nhiêu?', 'Reset to 24 × 13 and tap +10 on a to get 34 × 13. How much did the product grow?') },
          { id: 't-24-23', auto: true, text: q('Về 24 × 13 rồi bấm +10 cho b thành 24 × 23. Tích tăng thêm bao nhiêu?', 'Reset to 24 × 13 and tap +10 on b to get 24 × 23. How much did the product grow?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Ta tách số hai chữ số thành **chục** và **đơn vị**, nhân từng phần rồi cộng lại.', 'Split the 2-digit number into **tens** and **ones**, multiply each part, and add.') },
          { type: 'chain', title: q('Tách số và lưới diện tích 4 phần', 'Splitting numbers and the 4-part area grid'), items: [
            { svg: picSplit, alt: q('Tách 36 nhân 23 thành 36 nhân 20 bằng 720 cộng 36 nhân 3 bằng 108, tổng 828.', 'Splitting 36 × 23 into 36 × 20 = 720 plus 36 × 3 = 108, total 828.'),
              text: q('Tách 23 thành 20 và 3, nhân từng phần với 36 rồi cộng.', 'Split 23 into 20 and 3, multiply each by 36, then add.') },
            { svg: picArea36x23, alt: q('Lưới diện tích 36 nhân 23 chia 4 ô đúng tỉ lệ: 600, 120, 90 và 18, tổng 828.', 'Proportional 36 × 23 area grid with 4 cells: 600, 120, 90 and 18, total 828.'),
              text: q('Trên lưới 4 phần: 600 + 120 + 90 + 18 = 828.', 'On the 4-part grid: 600 + 120 + 90 + 18 = 828.') }
          ] },
          { type: 'check', question: {
            id: 'm4x2-c1', type: 'mcq',
            prompt: q('Để tính 42 × 15 bằng cách tách số, cách viết nào đúng?', 'To work out 42 × 15 by splitting, which way is right?'),
            options: [
              { text: q('42 × 10 + 42 × 5', '42 × 10 + 42 × 5'), correct: true, feedback: q('Chính xác! Tách 15 = 10 + 5, lấy 42 nhân lần lượt với 10 và 5 rồi cộng lại.', 'Right! Split 15 = 10 + 5, multiply 42 by 10 and by 5, then add.') },
              { text: q('42 × 1 + 42 × 5', '42 × 1 + 42 × 5'), feedback: q('Chữ số 1 trong 15 là 1 chục (= 10), không phải 1 đơn vị. Phải là 42 × 10 + 42 × 5.', 'The 1 in 15 is 1 ten (10), not 1 one. Use 42 × 10 + 42 × 5.') },
              { text: q('40 × 10 + 2 × 5', '40 × 10 + 2 × 5'), feedback: q('Cách này bỏ sót hai ô chéo trên lưới diện tích là 40 × 5 và 2 × 10.', 'That misses two diagonal cells on the area grid: 40 × 5 and 2 × 10.') },
              { text: q('40 × 15 + 2 × 5', '40 × 15 + 2 × 5'), feedback: q('2 đơn vị cũng phải nhân đủ với 15 (tức 2 × 15), không chỉ nhân với 5.', 'The 2 ones must also be multiplied by all of 15 (2 × 15), not just 5.') }
            ],
            explain: q('15 gồm 1 chục (10) và 5 đơn vị, nên 42 × 15 = 42 × 10 + 42 × 5.', '15 is 1 ten (10) and 5 ones, so 42 × 15 = 42 × 10 + 42 × 5.')
          } },
          { type: 'chain', title: q('Đặt tính dọc: tích riêng thứ hai lùi sang trái', 'Column method: shift the second product left'), items: [
            { svg: picColP1, alt: q('Đặt tính 36 nhân 23, dòng tích riêng thứ nhất 36 nhân 3 bằng 108 thẳng cột đơn vị.', '36 × 23 in columns: first partial product 36 × 3 = 108 aligned at ones.'),
              text: q('Bước 1: tính tích riêng thứ nhất 36 × 3 = 108.', 'Step 1: find the first partial product 36 × 3 = 108.') },
            { svg: picColP2, alt: q('Dòng tích riêng thứ hai viết 72 lùi sang trái một cột vì là 72 chục bằng 720.', 'Second partial product 72 shifted one column left because it means 72 tens = 720.'),
              text: q('Tích riêng hai: 36 × 2 = 72 chục, lùi trái một cột.', '2nd product: 36 × 2 = 72 tens, shifted one column left.') },
            { svg: picColDone, alt: q('Cộng hai tích riêng theo từng cột thẳng hàng ra kết quả 828.', 'Adding both partial products down the columns gives 828.'),
              text: q('Bước 3: cộng hai tích riêng theo đúng cột, được 828.', 'Step 3: add the two partial products down the columns: 828.') }
          ] },
          { type: 'check', question: {
            id: 'm4x2-c2', type: 'mcq',
            figure: { svg: picCheckC2, alt: q('Đặt tính 28 nhân 14, tích riêng thứ nhất 112, tích riêng thứ hai 28 viết lùi sang trái một cột được tô vàng.', '28 × 14 in columns: first partial product 112, second partial product 28 shifted left highlighted.') },
            prompt: q('Trong 28 × 14, tích riêng thứ hai viết 28 lùi trái một cột. Dòng đó có giá trị mấy?', 'In 28 × 14, the second partial product is 28 shifted one column left. What is its real value?'),
            options: [
              { text: q('280', '280'), correct: true, feedback: q('Đúng rồi! Lùi sang trái một cột nghĩa là 28 chục, tức 28 × 10 = 280.', 'Yes! Shifted one column left means 28 tens, which is 28 × 10 = 280.') },
              { text: q('28', '28'), feedback: q('Nếu là 28 thì phải viết thẳng hàng đơn vị. Vì lùi trái một cột nên chữ số 8 ở hàng chục (280).', '28 would sit in the ones column. Shifted left, the 8 is in the tens place (280).') },
              { text: q('2 800', '2 800'), feedback: q('2 800 là lùi sang trái hai cột (nhân với 100). Ở đây chỉ nhân với 1 chục (10).', '2 800 would be shifted two columns left (times 100). Here we multiply by 1 ten (10).') },
              { text: q('112', '112'), feedback: q('112 là tích riêng thứ nhất (28 × 4). Câu hỏi đang chỉ vào dòng thứ hai (28 × 10).', '112 is the first partial product (28 × 4). The arrow points to the second row (28 × 10).') }
            ],
            explain: q('Viết 28 lùi sang trái một cột có nghĩa là 28 chục = 280.', 'Writing 28 shifted one column left stands for 28 tens = 280.')
          } },
          { type: 'callout', kind: 'myth', text: q('**“Hai tích riêng cứ viết thẳng cột bên phải.”** Sai! Không lùi cột sẽ biến 720 thành 72, kết quả sai mất hàng trăm.', '**“Line both partial products up on the right.”** Wrong! Skipping the shift turns 720 into 72 and makes the answer way too small.') },
          { type: 'figure', svg: picCompareShift, alt: q('So sánh đặt tính 36 nhân 23: bên trái không lùi cột ra 180 là sai, bên phải lùi một cột ra 828 là đúng.', 'Comparing 36 × 23: left without shift gives 180 (wrong), right shifted left gives 828 (right).') },
          { type: 'chain', title: q('Ước lượng để kiểm kết quả có hợp lý không', 'Estimate to check if your answer makes sense'), items: [
            { svg: picEstRound, alt: q('Làm tròn 36 gần 40 và 23 gần 20, nhẩm 40 nhân 20 bằng 800.', 'Rounding 36 to 40 and 23 to 20 gives 40 × 20 = 800.'),
              text: q('Làm tròn hai thừa số rồi nhẩm nhanh: 40 × 20 = 800.', 'Round both factors and estimate quickly: 40 × 20 = 800.') },
            { svg: picEstCheck, alt: q('Kết quả 828 gần 800 nên hợp lý, còn 180 quá bé nên biết ngay bị sai.', '828 is near 800 (reasonable), while 180 is far too small (clearly wrong).'),
              text: q('828 gần 800 nên hợp lý; 180 quá bé, biết ngay sai cột.', '828 is near 800; 180 is way too small, showing a shift error.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Nhân với 20 chỉ cần nhân với 2.”** Thiếu một chữ số 0! Nhân với 20 là nhân với 2 rồi nhân thêm 10 (viết thêm một chữ số 0).', '**“To multiply by 20, just multiply by 2.”** Missing a zero! Multiply by 2 and then by 10 (add one 0 at the end).') }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ Nhân với số có hai chữ số gồm hai cột: bên trái tách số trên lưới diện tích 4 phần, bên phải đặt tính dọc lùi tích riêng thứ hai sang trái một cột, bên dưới ước lượng 40 nhân 20 bằng 800.', 'Map of 2-digit multiplication: left splits on a 4-part area grid, right uses columns shifting the 2nd partial product left, bottom estimates 40 × 20 = 800.'),
          caption: q('Tách số, đặt tính lùi cột và ước lượng.', 'Split, shift in columns, and estimate.')
        },
        keyPoints: [
          { svg: picSplit, alt: q('Tách số có hai chữ số thành chục và đơn vị.', 'Split a 2-digit number into tens and ones.'), text: q('Tách thừa số thành chục và đơn vị.', 'Split into tens and ones.') },
          { svg: picArea36x23, alt: q('Lưới diện tích 4 ô cho 36 nhân 23.', '4-part area grid for 36 × 23.'), text: q('Lưới 4 phần cộng lại ra tích.', 'Add all 4 area parts.') },
          { svg: picColP2, alt: q('Tích riêng thứ hai viết lùi sang trái một cột.', 'Second partial product shifted one column left.'), text: q('Tích riêng thứ hai lùi 1 cột.', 'Shift the second row left.') },
          { svg: picCompareShift, alt: q('Không lùi cột ra 180 là sai, lùi cột ra 828 là đúng.', 'Unshifted 180 is wrong; shifted 828 is right.'), text: q('Viết thẳng cột sẽ sai hàng chục.', 'Right-aligning breaks the tens.') },
          { svg: picEstRound, alt: q('Ước lượng bằng làm tròn số chục.', 'Estimate by rounding to tens.'), text: q('Ước lượng để bắt lỗi lớn.', 'Estimate to catch big errors.') }
        ],
        links: [
          { lesson: 'm3-muldiv-100000', note: q('Mỗi tích riêng trong phép nhân hai chữ số đều dùng chính cách nhân có nhớ với số một chữ số con đã học ở lớp 3.', 'Each partial product uses the exact same multiply-with-carrying by one digit that you learned in Grade 3.') },
          { lesson: 'm4-big-numbers', note: q('Hiểu giá trị chữ số theo hàng giúp con biết vì sao nhân với chữ số hàng chục phải viết lùi sang trái một cột.', 'Knowing place value explains why multiplying by the tens digit shifts the row one column to the left.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm4x2-p1', type: 'mcq', kind: 'predict',
            prompt: q('Minh tính 52 × 38 = 1 976. Trước khi nộp, Minh làm tròn hai thừa số để ước lượng xem kết quả có hợp lý không. Ước lượng nào đúng?', 'Minh works out 52 × 38 = 1,976. Before handing it in, Minh rounds both factors to check the answer is sensible. Which estimate is right?'),
            options: [
              { text: q('50 × 40 = 2 000, nên 1 976 hợp lý', '50 × 40 = 2,000, so 1,976 is sensible'), correct: true, feedback: q('Đúng! 52 ≈ 50, 38 ≈ 40; 50 × 40 = 2 000, gần 1 976.', 'Right! 52 ≈ 50, 38 ≈ 40; 50 × 40 = 2,000, close to 1,976.') },
              { text: q('5 × 4 = 20, nên phải khoảng 200', '5 × 4 = 20, so it should be near 200'), feedback: q('50 × 40 có hai chữ số 0: 5 × 4 = 20 rồi thêm hai chữ số 0 là 2 000, không phải 200.', '50 × 40 has two zeros: 5 × 4 = 20, then add two zeros to get 2,000, not 200.') },
              { text: q('50 × 40 = 20 000, nên 1 976 quá bé', '50 × 40 = 20,000, so 1,976 is too small'), feedback: q('Chỉ thêm đúng hai chữ số 0 (một của 50, một của 40): 2 000.', 'Add exactly two zeros (one from 50, one from 40): 2,000.') },
              { text: q('50 + 40 = 90, nên kết quả sai', '50 + 40 = 90, so the answer is wrong'), feedback: q('Ước lượng tích thì nhân các số đã làm tròn, không cộng.', 'To estimate a product, multiply the rounded numbers; do not add them.') }
            ],
            explain: q('Làm tròn 52 ≈ 50 và 38 ≈ 40; 50 × 40 = 2 000. Kết quả 1 976 gần 2 000 nên hợp lý.', 'Round 52 ≈ 50 and 38 ≈ 40; 50 × 40 = 2,000. The result 1,976 is close to 2,000, so it is sensible.')
          },

          { id: 'm4x2-p2', type: 'mcq', kind: 'find-error',
            figure: { svg: picErrNam, alt: q('Bài đặt tính 47 nhân 13 của Nam viết 141 cộng 47 thẳng cột bên phải ra 188.', 'Nam’s 47 × 13 writes 141 and 47 right-aligned, summing to 188.') },
            prompt: q('Giả sử Nam tính tổng số hộp sữa trong 13 thùng, mỗi thùng 47 hộp, và đặt tính ra 188 hộp như hình. Nam sai ở đâu?', 'Suppose Nam finds the milk cartons in 13 crates of 47 cartons and gets 188 as shown. What is Nam’s mistake?'),
            options: [
              { text: q('Viết tích riêng 47 thẳng cột, không lùi trái', 'Wrote 47 right-aligned instead of shifting'), correct: true, feedback: q('Chính xác! Tích riêng 47 là 47 chục (= 470), phải lùi trái một cột để ra 141 + 470 = 611 hộp.', 'Right! 47 means 47 tens (= 470), so shift it left to get 141 + 470 = 611 cartons.') },
              { text: q('Tính sai tích riêng thứ nhất 47 × 3 không ra 141', 'Got the first partial product 47 × 3 wrong'), feedback: q('7 × 3 = 21 viết 1 nhớ 2; 4 × 3 = 12 thêm 2 là 14, nên 141 là đúng. Lỗi ở vị trí dòng 47.', '47 × 3 = 141 is right. The error is the position of the second row 47.') },
              { text: q('Phải đặt 13 lên trên, 47 xuống dưới mới đúng', 'Should put 13 on top and 47 below instead'), feedback: q('Phép nhân có tính chất giao hoán (47 × 13 = 13 × 47), đặt số nào ở trên cũng đúng. Nam chỉ sai vì quên lùi cột dòng 47.', 'Multiplication is commutative (47 × 13 = 13 × 47), so either factor can go on top. Nam’s mistake is not shifting row 47.') },
              { text: q('Cộng sai hai dòng 141 + 47 vì kết quả phải là 198', 'Added 141 + 47 wrongly instead of 198'), feedback: q('141 + 47 đúng bằng 188, nhưng đáng lẽ phải cộng 141 + 470 = 611.', '141 + 47 really is 188, yet Nam should have added 141 + 470 = 611.') }
            ],
            explain: q('Nhân với chữ số 1 ở hàng chục phải viết 47 lùi sang trái một cột (470), nên 47 × 13 = 611 hộp.', 'Multiplying by the tens digit 1 shifts 47 one column left (470), so 47 × 13 = 611 cartons.')
          },

          { id: 'm4x2-p3', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi quyển vở giá 16 nghìn đồng. Cô giáo đặt mua 27 quyển làm phần thưởng. Cô phải trả bao nhiêu nghìn đồng? Tờ 500 nghìn có đủ không?', 'Suppose each notebook costs 16 thousand dong. The teacher buys 27 notebooks as prizes. How many thousand dong must she pay? Is a 500k note enough?'),
            answer: 432, tolerance: 0, unit: q('nghìn đồng', 'thousand dong'),
            commonErrors: [
              { value: 144, feedback: q('144 là 112 + 32, con quên lùi tích riêng thứ hai 32 sang trái một cột (320)!', '144 is 112 + 32 — you forgot to shift the second product 32 left to 320!') },
              { value: 392, feedback: q('392 là 72 + 320 do quên cộng 4 nhớ ở bước 16 × 7 (7 × 6 = 42 nhớ 4, 7 × 1 + 4 = 11 → 112).', '392 is 72 + 320 from forgetting to add carry 4 in 16 × 7 (7 × 6 = 42 carry 4, 7 × 1 + 4 = 11 → 112).') },
              { value: 332, feedback: q('Con quên cộng 1 trăm của 112 với 3 trăm của 320: 112 + 320 = 432.', 'Check the hundreds column: 112 + 320 = 432, not 332.') }
            ],
            wrongFeedback: q('Tính 16 × 7 = 112, rồi 16 × 20 = 320 (viết 32 lùi 1 cột), rồi cộng lại.', 'Compute 16 × 7 = 112, then 16 × 20 = 320 (32 shifted left), then add.'),
            explain: q('16 × 7 = 112; 16 × 20 = 320; cộng lại: 112 + 320 = 432 nghìn đồng (< 500 nghìn nên tờ 500 nghìn đủ trả).', '16 × 7 = 112; 16 × 20 = 320; total 112 + 320 = 432 thousand dong (< 500k, so a 500k note is enough).')
          },

          { id: 'm4x2-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử mỗi hộp bánh có 37 chiếc, nên 2 hộp có 37 × 2 = 74 chiếc. Nếu trường đặt 20 hộp thay vì 2 hộp thì có bao nhiêu chiếc bánh?', 'Suppose each biscuit box holds 37 biscuits, so 2 boxes hold 37 × 2 = 74. If the school orders 20 boxes instead of 2, how many biscuits are there?'),
            options: [
              { text: q('740 chiếc (nhân 2 rồi nhân 10)', '740 biscuits (× 2, then × 10)'), correct: true, feedback: q('Chính xác! 20 gấp 10 lần 2, nên 37 × 20 = (37 × 2) × 10 = 74 × 10 = 740 chiếc bánh.', 'Right! 20 is 10 times 2, so 37 × 20 = (37 × 2) × 10 = 74 × 10 = 740 biscuits.') },
              { text: q('74 chiếc (vẫn chỉ nhân với 2)', '74 biscuits (just times 2)'), feedback: q('74 mới là số bánh của 2 hộp (37 × 2). Đặt 20 hộp thì phải nhân thêm 10 thành 740 chiếc.', '74 is only 2 boxes (37 × 2). For 20 boxes, multiply by 10 as well to get 740.') },
              { text: q('94 chiếc (cộng thêm 20 vào 74)', '94 biscuits (adding 20 to 74)'), feedback: q('Từ 2 hộp lên 20 hộp là gấp 10 lần số hộp chứ không phải thêm 20 chiếc bánh. Phải lấy 74 × 10 = 740.', 'Going from 2 to 20 boxes is 10 times as many boxes, not 20 more biscuits. Multiply 74 × 10 = 740.') },
              { text: q('7 400 chiếc (viết thêm hai số 0)', '7 400 biscuits (adding two 0s)'), feedback: q('7 400 là 37 × 200 (gấp 100 lần). Số 20 chỉ có một chữ số 0 nên viết thêm một chữ số 0: 740.', '7 400 is 37 × 200 (times 100). Since 20 has one zero, add just one 0 to get 740.') }
            ],
            explain: q('Vì 20 = 2 × 10 nên 37 × 20 = 37 × 2 × 10 = 74 × 10 = 740 chiếc bánh.', 'Since 20 = 2 × 10, 37 × 20 = 37 × 2 × 10 = 74 × 10 = 740 biscuits.')
          },

          { id: 'm4x2-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picConnectP5, alt: q('Lưới diện tích 39 nhân 17 tách thành 30 cộng 9 và 10 cộng 7, hiện 300, 90, dấu hỏi chấm và 63.', 'Area grid for 39 × 17 split into 30 + 9 and 10 + 7, showing 300, 90, a question mark, and 63.') },
            prompt: q('Nối bài Hàng và lớp: chữ số 3 trong 39 là 3 chục (30). Trên lưới diện tích của phép nhân 39 × 17 = (30 + 9) × (10 + 7), ô có dấu ? bằng bao nhiêu?', 'Connecting to Place Value: the 3 in 39 means 3 tens (30). On the area grid for 39 × 17 = (30 + 9) × (10 + 7), what number belongs in the ? cell?'),
            options: [
              { text: q('210', '210'), correct: true, feedback: q('Chuẩn xác! Ô đó có chiều ngang 30 và chiều dọc 7, nên 30 × 7 = 210.', 'Right! That cell has width 30 and height 7, so 30 × 7 = 210.') },
              { text: q('21', '21'), feedback: q('21 là 3 × 7. Nhưng chữ số 3 trong 39 là 3 chục (30), nên phải lấy 30 × 7 = 210.', '21 is 3 × 7. The 3 in 39 is 3 tens (30), so compute 30 × 7 = 210.') },
              { text: q('2 100', '2 100'), feedback: q('2 100 là 30 × 70. Hàng dưới của 17 chỉ là 7 đơn vị, nên 30 × 7 = 210.', '2 100 is 30 × 70. The bottom row of 17 is only 7 ones, so 30 × 7 = 210.') },
              { text: q('37', '37'), feedback: q('37 là 30 + 7. Mỗi ô trong lưới diện tích là phép nhân hai cạnh: 30 × 7 = 210.', '37 is 30 + 7. Each cell in an area grid is a product of its sides: 30 × 7 = 210.') }
            ],
            explain: q('Ô góc dưới bên trái ứng với 3 chục (30) nhân 7 đơn vị: 30 × 7 = 210. Cộng cả 4 ô: 300 + 90 + 210 + 63 = 663.', 'The bottom-left cell multiplies 3 tens (30) by 7 ones: 30 × 7 = 210. Total of all 4 cells: 300 + 90 + 210 + 63 = 663.')
          }
        ]
      },

      apply: {
        intro: q('Phép nhân hai chữ số giúp con tính tiền vé cả lớp, đặt đủ thùng hàng và kiểm tra nhanh hoá đơn.', 'Two-digit multiplication helps you budget class tickets, order enough boxes, and check bills quickly.'),
        questions: [
          { id: 'm4x2-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử vé vào vườn thú giá 45 nghìn đồng mỗi bạn. Lớp 4B có 34 bạn đi tham quan và quỹ lớp có 1 500 nghìn đồng. Quỹ lớp có đủ mua vé không?', 'Suppose zoo tickets cost 45 thousand dong each. Class 4B has 34 students and a 1 500 thousand dong fund. Is the fund enough?'),
            options: [
              { text: q('Thiếu 30 nghìn, vì cần 1 530 nghìn', 'Short 30k, as 1 530k is needed'), correct: true, feedback: q('Đúng rồi! 45 × 4 = 180 và 45 × 30 = 1 350, tổng 1 530 nghìn đồng, vượt 1 500 nghìn đúng 30 nghìn.', 'Yes! 45 × 4 = 180 and 45 × 30 = 1 350, totaling 1 530k — 30k over 1 500k.') },
              { text: q('Đủ tiền, vì chỉ cần 315 nghìn đồng', 'Enough, as only 315k is needed'), feedback: q('315 là 180 + 135 do quên lùi cột tích riêng thứ hai. Ước lượng 45 × 34 ≈ 50 × 30 = 1 500!', '315 is 180 + 135 from skipping the shift. Estimate: 50 × 30 = 1 500, nowhere near 315!') },
              { text: q('Đủ tiền, vì chỉ cần 1 430 nghìn đồng', 'Enough, as only 1 430k is needed'), feedback: q('Con quên cộng nhớ 1 sang hàng trăm khi cộng 180 + 1 350: 8 + 5 = 13 viết 3 nhớ 1, 1 + 3 + 1 = 5.', 'Check carrying in 180 + 1 350: 8 + 5 = 13 carry 1, so 1 + 3 + 1 = 5 → 1 530.') },
              { text: q('Thiếu 130 nghìn, vì cần 1 630 nghìn', 'Short 130k, as 1 630k is needed'), feedback: q('Con nhớ thừa 1 ở hàng trăm rồi. 180 + 1 350 = 1 530 nghìn đồng.', 'You carried an extra hundred. 180 + 1 350 = 1 530 thousand dong.') }
            ],
            explain: q('45 × 34 = 180 + 1 350 = 1 530 nghìn đồng. Vì 1 530 > 1 500 nên quỹ lớp thiếu 30 nghìn đồng.', '45 × 34 = 180 + 1 350 = 1 530 thousand dong. Since 1 530 > 1 500, the fund is 30k short.')
          },

          { id: 'm4x2-a2', type: 'classify', kind: 'real-world',
            prompt: q('Không cần đặt tính, hãy dùng **ước lượng** để xếp 6 phép tính trên hoá đơn (số giả sử) vào ô **Hợp lý** hoặc **Sai hẳn**.', 'Without full columns, use **estimation** to sort 6 made-up invoice calculations into **Reasonable** or **Clearly wrong**.'),
            buckets: [
              { id: 'ok', label: q('Hợp lý (gần ước lượng)', 'Reasonable (near estimate)') },
              { id: 'bad', label: q('Sai hẳn (lệch quá xa)', 'Clearly wrong (way off)') }
            ],
            items: [
              { text: q('38 × 21 = 798', '38 × 21 = 798'), bucket: 'ok', feedback: q('Ước lượng 40 × 20 = 800, kết quả 798 rất sát.', 'Estimate 40 × 20 = 800; 798 is very close.') },
              { text: q('48 × 23 = 240', '48 × 23 = 240'), bucket: 'bad', feedback: q('Ước lượng 50 × 20 = 1 000, ra 240 bé quá xa (do quên lùi cột).', 'Estimate 50 × 20 = 1 000; 240 is way too small (forgot to shift).') },
              { text: q('52 × 19 = 988', '52 × 19 = 988'), bucket: 'ok', feedback: q('Ước lượng 50 × 20 = 1 000, kết quả 988 rất hợp lý.', 'Estimate 50 × 20 = 1 000; 988 fits well.') },
              { text: q('72 × 31 = 292', '72 × 31 = 292'), bucket: 'bad', feedback: q('Ước lượng 70 × 30 = 2 100, ra 292 nhỏ gấp nhiều lần.', 'Estimate 70 × 30 = 2 100; 292 is far too small.') },
              { text: q('61 × 32 = 1 952', '61 × 32 = 1 952'), bucket: 'ok', feedback: q('Ước lượng 60 × 30 = 1 800, kết quả 1 952 hợp lý.', 'Estimate 60 × 30 = 1 800; 1 952 is reasonable.') },
              { text: q('29 × 41 = 11 890', '29 × 41 = 11 890'), bucket: 'bad', feedback: q('Ước lượng 30 × 40 = 1 200, ra 11 890 lớn gấp gần 10 lần (dư một số 0).', 'Estimate 30 × 40 = 1 200; 11 890 is nearly 10 times too big (extra 0).') }
            ],
            explain: q('Làm tròn hai thừa số về số tròn chục rồi nhẩm giúp phát hiện ngay lỗi quên lùi cột hoặc viết thừa số 0.', 'Rounding both factors to tens quickly catches a missing shift or an extra zero.')
          },

          { id: 'm4x2-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử ban tổ chức đặt 17 thùng nước khoáng, mỗi thùng 24 chai, để phát cho 420 vận động viên (mỗi người 1 chai). Số nước đã đặt có đủ không?', 'Suppose organisers order 17 cases of 24 water bottles for 420 runners (1 bottle each). Is that enough?'),
            options: [
              { text: q('Thiếu 12 chai (có 408), cần thêm 1 thùng', 'Short 12 bottles (408), need 1 more case'), correct: true, feedback: q('Chính xác! 17 × 4 = 68 và 17 × 20 = 340, tổng 408 chai < 420, thiếu 12 chai nên cần thêm 1 thùng.', 'Right! 17 × 4 = 68 and 17 × 20 = 340 give 408 < 420, short 12 bottles so 1 extra case is needed.') },
              { text: q('Đủ phát hết, vì có tới 428 chai nước khoáng', 'Enough for all, with 428 bottles in total'), feedback: q('Con cộng nhầm 68 + 340 thành 428 rồi: 6 chục + 4 chục = 10 chục (viết 0 nhớ 1), ra 408 chai.', 'Check 68 + 340: 6 tens + 4 tens = 10 tens (write 0 carry 1), giving 408 bottles.') },
              { text: q('Thiếu rất nhiều, vì chỉ có 102 chai tất cả', 'Way too few, with only 102 bottles total'), feedback: q('102 là 68 + 34 do không lùi tích riêng thứ hai sang trái một cột.', '102 is 68 + 34 from forgetting to shift the second partial product left.') },
              { text: q('Đủ, vì ước lượng 20 × 24 = 480 chai', 'Enough, as 20 × 24 estimates 480 bottles'), feedback: q('Khi hai số sát nhau, làm tròn 17 lên 20 làm ước lượng lớn hơn thật nên không đủ để quyết định. Tính đúng: 17 × 24 = 408 < 420.', 'When numbers are close, rounding 17 up to 20 overestimates and cannot decide. Exact count: 17 × 24 = 408 < 420.') }
            ],
            explain: q('17 × 24 = 68 + 340 = 408 chai. Vì 408 < 420 (thiếu 12 chai) nên ban tổ chức cần đặt thêm 1 thùng.', '17 × 24 = 68 + 340 = 408 bottles. Since 408 < 420 (12 short), organisers must add 1 case.')
          }
        ],
        mission: q(
          'Con tìm một thùng sữa hoặc vỉ nước ở nhà, xem số hộp trong 1 thùng, rồi đặt tính xem 15 thùng như thế có bao nhiêu hộp và dùng ước lượng để tự kiểm tra lại.',
          'Check how many cartons fit in one case at home, work out how many are in 15 cases using columns, and estimate to check your answer.'
        )
      },

      review: {
        cards: [
          { id: 'm4x2-r1',
            front: q('Vì sao khi đặt tính nhân với số có hai chữ số, tích riêng thứ hai phải viết lùi sang trái một cột?', 'Why must the second partial product be shifted one column to the left?'),
            back: q('Vì tích riêng thứ hai là kết quả nhân với chữ số hàng chục (tức nhân với số chục), nên chữ số cuối của nó ở hàng chục.', 'Because it multiplies by the tens digit, so its last digit belongs in the tens place.'),
            figure: { svg: picColP2, alt: q('Tích riêng thứ hai 72 viết lùi sang trái một cột nghĩa là 72 chục.', 'Second partial product 72 shifted left means 72 tens.') } },
          { id: 'm4x2-r2',
            front: q('Mô hình diện tích giúp tính 25 × 12 bằng cách cộng mấy tích nhỏ?', 'How many smaller products does the area model add for 25 × 12?'),
            back: q('Bốn tích nhỏ: 20 × 10 = 200, 5 × 10 = 50, 20 × 2 = 40 và 5 × 2 = 10; cộng lại bằng 300.', 'Four parts: 20 × 10 = 200, 5 × 10 = 50, 20 × 2 = 40, and 5 × 2 = 10, totaling 300.') },
          { id: 'm4x2-r3',
            front: q('Nếu viết nhầm 36 × 23 = 36 × 2 + 36 × 3 thì sai ở đâu?', 'What is wrong with writing 36 × 23 = 36 × 2 + 36 × 3?'),
            back: q('Chữ số 2 trong 23 là 2 chục (20) chứ không phải 2 đơn vị. Đúng phải là 36 × 20 + 36 × 3.', 'The 2 in 23 stands for 2 tens (20), not 2 ones. It must be 36 × 20 + 36 × 3.') },
          { id: 'm4x2-r4',
            front: q('Nhân một số với 20 khác gì với nhân số đó với 2?', 'How does multiplying by 20 differ from multiplying by 2?'),
            back: q('Nhân với 20 bằng nhân với 2 rồi nhân thêm 10 (viết thêm một chữ số 0 vào bên phải).', 'Multiplying by 20 means multiplying by 2 and then by 10 (adding a 0 on the right).') },
          { id: 'm4x2-r5',
            front: q('Làm sao ước lượng nhanh để biết 51 × 29 = 357 là đúng hay sai?', 'How can you quickly estimate whether 51 × 29 = 357 makes sense?'),
            back: q('Làm tròn 51 ≈ 50 và 29 ≈ 30: 50 × 30 = 1 500. Kết quả 357 quá bé so với 1 500 nên chắc chắn sai.', 'Round 51 ≈ 50 and 29 ≈ 30: 50 × 30 = 1 500. 357 is way too small, so it is definitely wrong.'),
            figure: { svg: picEstRound, alt: q('Ước lượng bằng làm tròn về số tròn chục.', 'Estimating by rounding to the nearest ten.') } },
          { id: 'm4x2-r6',
            front: q('Khi đặt tính 19 × 11, nếu quên lùi tích riêng thứ hai thì kết quả sai thành mấy?', 'In 19 × 11, what wrong answer do you get if you forget to shift the second row?'),
            back: q('Cộng nhầm 19 + 19 = 38 thay vì 19 + 190 = 209.', 'You wrongly add 19 + 19 = 38 instead of 19 + 190 = 209.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
