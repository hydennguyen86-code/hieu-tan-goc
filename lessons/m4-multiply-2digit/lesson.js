/* m4-multiply-2digit — Nhân với số có hai chữ số (Toán 4, Chương trình GDPT 2018 lớp 4).
 * Every area grid and vertical multiplication uses KL.widgets['m4-multiply-2digit/area-grid'].model.
 * Visual-first YOUNG limits (grade 4): chain <= 14 words, text <= 20, callout <= 32, check <= 22, keyPoints <= 8. */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-multiply-2digit/area-grid'].model;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function T(x, y, vi, en, o) {
    o = o || {};
    var fs = o.size || 22, ef = Math.max(18, Math.round(fs * 0.85)), gap = Math.ceil(fs * 1.15);
    var a = o.anchor || 'middle', w = o.weight ? ' font-weight="' + o.weight + '"' : '', f = ' fill="' + (o.fill || INK) + '"';
    if (vi === en) return '<text x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + fs + '"' + w + f + '>' + KL.svg.esc(vi) + '</text>';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + fs + '"' + w + f + '>' + KL.svg.esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + a + '" font-size="' + ef + '"' + w + f + '>' + KL.svg.esc(en) + '</text></g>';
  }
  function num(x, y, s, size, fill, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(String(s)) + '</text>';
  }
  function tick(x, y, k) { k = k || 0.75; return '<path d="M' + x + ',' + y + ' l' + (12 * k).toFixed(1) + ',' + (14 * k).toFixed(1) + ' l' + (24 * k).toFixed(1) + ',-' + (30 * k).toFixed(1) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 0.75; var d = +(26 * k).toFixed(1); return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>'; }

  /* ---------- hook: before-state only (no answer 384 shown) ---------- */
  var picHook = (function () {
    var s = '<g data-part="bus"><rect x="24" y="20" width="232" height="104" rx="16" fill="#fde68a" stroke="#ca8a04" stroke-width="3"/>', i;
    for (i = 0; i < 5; i++) s += '<rect x="' + (38 + i * 42) + '" y="30" width="34" height="26" rx="5" fill="#e0f2fe" stroke="#ca8a04" stroke-width="2"/>';
    s += '<circle cx="58" cy="126" r="15" fill="#334155"/><circle cx="58" cy="126" r="6" fill="#e2e8f0"/><circle cx="224" cy="126" r="15" fill="#334155"/><circle cx="224" cy="126" r="6" fill="#e2e8f0"/>' +
      '<rect x="84" y="63" width="112" height="56" rx="8" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/></g>' +
      T(140, 85, '32 chỗ', '32 seats', { size: 22, weight: 800, fill: BLUE }) + num(322, 92, '× 12', 40, INK);
    s += '<g data-part="students">';
    for (i = 0; i < 5; i++) s += '<circle cx="' + (42 + i * 32) + '" cy="164" r="10" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2"/><rect x="' + (31 + i * 32) + '" y="176" width="22" height="20" rx="8" fill="' + ['#86efac', '#93c5fd', '#fca5a5', '#fcd34d', '#c4b5fd'][i] + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '</g>' + T(106, 220, '350 bạn', '350 students', { size: 22, weight: 800, fill: INK });
    s += '<rect data-part="note" x="214" y="154" width="170" height="82" rx="6" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5"/>' + num(299, 180, 'Minh', 22, MUTED) + num(299, 218, '32 + 64 = 96', 22, INK);
    return card(s, 256);
  })();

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
    244
  );
  var picArea36x23 = M.areaSvg(36, 23, { h: 248 });

  /* ---------- chain 2: đặt tính dọc thẳng cột (36 × 23) ---------- */
  var picColP1 = card(
    M.columnMulSvg(36, 23, { xRight: 158, y0: 44, cell: 34, size: 26, showP2: false, showRes: false }) +
    T(292, 88, 'Tích riêng 1', '1st product', { size: 22, weight: 800, fill: BLUE }) +
    num(292, 152, '36 × 3 = 108', 22, BLUE),
    220
  );
  var picColP2 = card(
    M.columnMulSvg(36, 23, { xRight: 158, y0: 44, cell: 34, size: 26, showRes: false, hiP2: true, showShiftArrow: true }) +
    T(294, 72, 'Tích riêng 2', '2nd product', { size: 22, weight: 800, fill: ORANGE }) +
    num(294, 134, '36 × 2 = 72', 22, ORANGE) +
    T(294, 176, '72 chục = 720', '72 tens = 720', { size: 22, weight: 700, fill: INK }),
    236
  );
  var picColDone = card(
    M.columnMulSvg(36, 23, { xRight: 162, y0: 42, cell: 34, size: 26 }) +
    T(296, 98, 'Lùi 1 cột', 'Shift 1 left', { size: 22, weight: 800, fill: ORANGE }) +
    T(296, 174, 'Cộng: 828', 'Sum: 828', { size: 22, weight: 800, fill: GREEN }),
    244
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
    '<rect x="18" y="16" width="174" height="146" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    num(105, 52, '828', 30, GREEN) + tick(88, 86, 0.8) +
    T(105, 124, 'Gần 800', 'Near 800', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="208" y="16" width="174" height="146" rx="12" fill="#fff1f2" stroke="' + RED + '" stroke-width="2.5"/>' +
    num(295, 52, '180', 30, RED) + cross(282, 68, 0.7) +
    T(295, 124, 'Quá bé!', 'Too small!', { size: 22, weight: 800, fill: RED }) +
    T(200, 196, 'Ước lượng bắt ngay lỗi cột', 'Estimating catches shift errors', { size: 22, weight: 800, fill: INK }),
    244
  );

  /* ---------- standalone why figure (1 of max 2): right vs wrong shift for 36 × 23 ---------- */
  var picCompareShift = card(
    M.columnMulSvg(36, 23, { xRight: 146, y0: 44, cell: 32, size: 24, hiP2: true, wrongNoShift: true }) +
    cross(174, 168, 0.7) +
    M.columnMulSvg(36, 23, { xRight: 332, y0: 44, cell: 32, size: 24, hiP2: true }) +
    tick(354, 184, 0.7) +
    T(104, 240, 'Sai: không lùi', 'Wrong: no shift', { size: 22, weight: 800, fill: RED }) +
    T(296, 240, 'Đúng: lùi 1 cột', 'Right: shifted', { size: 22, weight: 800, fill: GREEN }),
    284
  );

  /* ---------- question figures ---------- */
  var picCheckC2 = card(
    M.columnMulSvg(28, 14, { xRight: 186, y0: 44, cell: 34, size: 26, showRes: false, hiP2: true }) +
    arrow(254, 154, 206, 154, ORANGE, 4) +
    T(324, 146, 'Giá trị = ?', 'Value = ?', { size: 22, weight: 800, fill: ORANGE }),
    210
  );
  var picErrNam = (function () {   // Nam's notebook page: every digit in one colour, nothing points at a row
    var s = '<rect data-part="page" x="46" y="12" width="308" height="228" rx="8" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5"/>', i;
    for (i = 0; i < 6; i++) s += '<circle cx="46" cy="' + (36 + i * 36) + '" r="6" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2"/>';
    return card(s + num(98, 50, 'Nam', 24, MUTED) + M.columnMulSvg(47, 13, { xRight: 274, y0: 48, cell: 36, size: 26, plain: true, wrongP1: 121 }), 252);
  })();
  var picConnectP5 = M.areaSvg(57, 19, { hidePart: 'to', showTotal: false, h: 224 });

  /* ---------- summary map: top banner + 2-column split + bottom estimation strip (400 x 590) ---------- */
  var figMap = (function () {
    var H = 590, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="20" y="12" width="360" height="66" rx="18" fill="#ede9fe" stroke="#7c3aed" stroke-width="3.5"/>';
    s += T(200, 38, 'Nhân với số có hai chữ số', 'Multiply by 2-digit numbers', { size: 22, weight: 800, fill: PURPLE });

    s += '<rect x="14" y="92" width="180" height="328" rx="16" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(104, 122, '1. Tách số', '1. Split', { size: 22, weight: 800, fill: BLUE });
    // small area grid, true to scale: 30 : 6 across (120 : 24) and 20 : 3 down (80 : 12); numbers that do not fit go outside
    [['tt', 30, 20, 28, 180, 120, 80, '#dbeafe', BLUE], ['ot', 6, 20, 148, 180, 24, 80, '#fef3c7', ORANGE],
      ['to', 30, 3, 28, 260, 120, 12, '#dcfce7', GREEN], ['oo', 6, 3, 148, 260, 24, 12, '#f3e8ff', PURPLE]].forEach(function (c) {
      s += '<rect class="area-cell" data-part="' + c[0] + '" data-w="' + c[1] + '" data-h="' + c[2] + '" data-value="' + c[1] * c[2] + '" x="' + c[3] + '" y="' + c[4] +
        '" width="' + c[5] + '" height="' + c[6] + '" fill="' + c[7] + '" stroke="' + c[8] + '" stroke-width="2"/>';
    });
    s += num(88, 228, '600', 22, BLUE) + num(160, 173, '120', 22, ORANGE) + num(88, 294, '90', 22, GREEN) + num(160, 294, '18', 22, PURPLE);
    s += num(104, 330, '36 × 20 = 720', 22, BLUE);
    s += num(104, 361, '36 × 3 = 108', 22, ORANGE);
    s += num(104, 402, '828', 26, GREEN);

    s += '<rect x="206" y="92" width="180" height="328" rx="16" fill="#fff" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += T(296, 122, '2. Đặt tính', '2. Columns', { size: 22, weight: 800, fill: ORANGE });
    s += M.columnMulSvg(36, 23, { xRight: 334, y0: 186, cell: 30, size: 24, hiP2: true });
    s += T(296, 376, 'Lùi sang trái', 'Shift 1 left', { size: 22, weight: 800, fill: ORANGE });

    s += '<rect x="14" y="434" width="372" height="142" rx="16" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(200, 464, '3. Ước lượng để kiểm tra', '3. Estimate to check', { size: 22, weight: 800, fill: GREEN });
    s += num(200, 515, '36 × 23 ≈ 40 × 20 = 800', 24, INK);
    s += T(200, 540, '828 gần 800 (hợp lý)', '828 is near 800', { size: 22, weight: 700, fill: GREEN });

    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-multiply-2digit',
    version: 2,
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
          'Mỗi xe buýt chở được 32 bạn. Trường thuê 12 xe để chở 350 bạn đi bảo tàng. Minh nhẩm 32 × 1 = 32 và 32 × 2 = 64, cộng thành 96 chỗ rồi lo thiếu xe.',
          'Each bus seats 32 students. The school rents 12 buses for 350 students. Minh calculates 32 × 1 = 32 and 32 × 2 = 64, adds 96 seats, and worries it is too few.'
        ),
        figure: {
          svg: picHook,
          alt: q('Xe buýt gắn biển 32 chỗ, bên cạnh ghi nhân 12; dưới là các bạn với chữ 350 bạn và giấy nháp của Minh ghi 32 cộng 64 bằng 96.', 'A bus with a sign “32 seats” and × 12 beside it; below, children labelled 350 students and Minh’s note: 32 + 64 = 96.')
        },
        prompt: q('Theo con, 12 xe có đủ chỗ cho 350 bạn không?', 'Are 12 buses enough for all 350 students?'),
        options: [
          { text: q('Thiếu, chỉ có 96 chỗ', 'Short, only 96 seats') },
          { text: q('Vừa khít 350 chỗ', 'Exact fit, 350 seats') },
          { text: q('Đủ, có tới 384 chỗ', 'Enough, 384 seats') }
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
              { text: q('42 × 1 + 42 × 5', '42 × 1 + 42 × 5'), feedback: q('Chữ số 1 trong 15 là 1 chục (= 10), không phải 1 đơn vị. Con sửa lại thừa số đầu tiên cho đúng nhé.', 'The digit 1 in 15 stands for 1 ten (10), not 1 one. Fix the first factor accordingly.') },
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
              { text: q('28', '28'), feedback: q('Nếu là 28 thì phải viết thẳng hàng đơn vị. Lùi sang trái một cột thì 28 chục có giá trị bao nhiêu?', '28 would sit under the ones column. Shifted one column left, what is the value of 28 tens?') },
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
            prompt: q('Mua 50 vé, mỗi vé 21 nghìn đồng, hết 1 050 nghìn đồng. Nếu chỉ mua 49 vé thì bớt được bao nhiêu tiền?', '50 tickets at 21 thousand dong each cost 1 050 thousand dong. How much less do 49 tickets cost?'),
            options: [
              { text: q('21 nghìn đồng', '21 thousand dong'), correct: true, feedback: q('Đúng rồi. Bớt 1 vé là bớt đúng giá một vé.', 'Yes. One ticket fewer saves the price of one ticket.') },
              { text: q('1 nghìn đồng', '1 thousand dong'), feedback: q('Bớt 1 vé chứ không phải 1 nghìn đồng. Mỗi vé giá bao nhiêu?', 'That is 1 ticket fewer, not 1 thousand dong. What does a ticket cost?') },
              { text: q('49 nghìn đồng', '49 thousand dong'), feedback: q('49 là số vé, không phải số tiền.', '49 is the number of tickets, not money.') },
              { text: q('50 nghìn đồng', '50 thousand dong'), feedback: q('50 là số vé lúc đầu, không phải giá vé.', '50 is the first number of tickets, not a price.') }
            ],
            explain: q('49 vé ít hơn 50 vé đúng 1 vé, nên bớt 21 nghìn đồng. Vậy 49 vé hết 1 050 − 21 = 1 029 nghìn đồng.', '49 is one ticket fewer than 50, so it costs 21 thousand dong less: 1 050 − 21 = 1 029 thousand dong.')
          },

          { id: 'm4x2-p2', type: 'mcq', kind: 'find-error',
            figure: { svg: picErrNam, alt: q('Bài đặt tính 47 nhân 13 của Nam: dòng thứ nhất ghi 121, dòng thứ hai ghi 47 với chữ số 7 ở cột chục, kết quả 591.', 'Nam’s 47 × 13: the first row says 121, the second row says 47 with the 7 in the tens column, and the result is 591.') },
            prompt: q('Nam đặt tính 47 × 13 và ra 591 như hình. Nam sai ở đâu?', 'Nam sets up 47 × 13 and gets 591 as shown. What is Nam’s mistake?'),
            options: [
              { text: q('Quên số nhớ khi tính 47 × 3', 'Forgot the carry in 47 × 3'), correct: true, feedback: q('Đúng rồi. 3 × 7 = 21, viết 1 nhớ 2. Tích riêng thứ nhất phải là 141.', 'Yes. 3 × 7 = 21: write 1, carry 2. The first partial product should be 141.') },
              { text: q('Quên lùi cột khi viết dòng 47', 'Forgot to shift the 47 row left'), feedback: q('Con nhìn chữ số 7 của dòng 47: nó nằm ở cột nào?', 'Look at the 7 in the 47 row. Which column is it in?') },
              { text: q('Cộng sai hai tích riêng', 'Added the two rows wrongly'), feedback: q('Con cộng lại 121 và 470 xem có ra 591 không.', 'Add 121 and 470 again. Do you get 591?') },
              { text: q('Phải viết 13 ở trên, 47 ở dưới', 'Should put 13 on top, 47 below'), feedback: q('Đổi chỗ hai thừa số thì tích vẫn không đổi.', 'Swapping the factors does not change the product.') }
            ],
            explain: q('47 × 3 = 141, Nam viết 121 vì quên nhớ 2. Kết quả đúng là 141 + 470 = 611.', '47 × 3 = 141, but Nam wrote 121 by forgetting the carry of 2. The right answer is 141 + 470 = 611.')
          },

          { id: 'm4x2-p3', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi quyển vở giá 16 nghìn đồng. Cô giáo mua 27 quyển làm phần thưởng. Cô phải trả bao nhiêu nghìn đồng?', 'Each notebook costs 16 thousand dong. The teacher buys 27 notebooks as prizes. How many thousand dong must she pay?'),
            answer: 432, tolerance: 0, unit: q('nghìn đồng', 'thousand dong'),
            commonErrors: [
              { value: 144, feedback: q('144 là 112 + 32, con quên lùi tích riêng thứ hai 32 sang trái một cột (320)!', '144 is 112 + 32 — you forgot to shift the second product 32 left to 320!') },
              { value: 392, feedback: q('392 là 72 + 320 do quên cộng 4 nhớ ở bước 16 × 7 (7 × 6 = 42 nhớ 4, 7 × 1 + 4 = 11 → 112).', '392 is 72 + 320 from forgetting to add carry 4 in 16 × 7 (7 × 6 = 42 carry 4, 7 × 1 + 4 = 11 → 112).') },
              { value: 332, feedback: q('Con quên cộng 1 trăm của 112 với 3 trăm của 320: 112 + 320 = 432.', 'Check the hundreds column: 112 + 320 = 432, not 332.') }
            ],
            wrongFeedback: q('Tính 16 × 7 = 112, rồi 16 × 20 = 320 (viết 32 lùi 1 cột), rồi cộng lại.', 'Compute 16 × 7 = 112, then 16 × 20 = 320 (32 shifted left), then add.'),
            explain: q('16 × 7 = 112; 16 × 20 = 320; cộng lại: 112 + 320 = 432 nghìn đồng.', '16 × 7 = 112; 16 × 20 = 320; total 112 + 320 = 432 thousand dong.')
          },

          { id: 'm4x2-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Mỗi hộp có 37 chiếc bánh, nên 2 hộp có 74 chiếc. Nếu đặt 22 hộp thì có bao nhiêu chiếc bánh?', 'Each box holds 37 biscuits, so 2 boxes hold 74. How many biscuits are in 22 boxes?'),
            options: [
              { text: q('814 chiếc', '814 biscuits'), correct: true, feedback: q('Đúng rồi. 20 hộp có 740 chiếc, thêm 2 hộp nữa là 74 chiếc.', 'Yes. 20 boxes hold 740, and 2 more boxes add 74.') },
              { text: q('148 chiếc', '148 biscuits'), feedback: q('Đây là 74 + 74, chỉ mới được 4 hộp.', 'That is 74 + 74, only 4 boxes.') },
              { text: q('740 chiếc', '740 biscuits'), feedback: q('Đây mới là 20 hộp. Còn thiếu mấy hộp nữa?', 'That is only 20 boxes. How many boxes are missing?') },
              { text: q('760 chiếc', '760 biscuits'), feedback: q('2 hộp thêm vào có 74 chiếc, không phải 20 chiếc.', 'The 2 extra boxes hold 74 biscuits, not 20.') }
            ],
            explain: q('37 × 20 = 740 và 37 × 2 = 74, nên 37 × 22 = 740 + 74 = 814 chiếc.', '37 × 20 = 740 and 37 × 2 = 74, so 37 × 22 = 740 + 74 = 814 biscuits.')
          },

          { id: 'm4x2-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picConnectP5, alt: q('Lưới diện tích 57 nhân 19 tách thành 50 cộng 7 và 10 cộng 9, hiện 500, 70, dấu hỏi chấm và 63.', 'Area grid for 57 × 19 split into 50 + 7 and 10 + 9, showing 500, 70, a question mark, and 63.') },
            prompt: q('Nối bài Hàng và lớp: trên lưới diện tích 57 × 19 = (50 + 7) × (10 + 9), ô có dấu ? bằng bao nhiêu?', 'Connecting to Place Value: on the area grid for 57 × 19 = (50 + 7) × (10 + 9), what number belongs in the ? cell?'),
            options: [
              { text: q('450', '450'), correct: true, feedback: q('Chuẩn xác! Ô đó có chiều ngang 50 và chiều dọc 9, nên 50 × 9 = 450.', 'Right! That cell has width 50 and height 9, so 50 × 9 = 450.') },
              { text: q('45', '45'), feedback: q('45 là 5 × 9. Nhưng chữ số 5 trong 57 là 5 chục (50), con tính lại 50 × 9 nhé.', '45 is 5 × 9. Since the 5 in 57 stands for 5 tens (50), recalculate 50 × 9.') },
              { text: q('4 500', '4 500'), feedback: q('4 500 là 50 × 90. Hàng dưới của 19 chỉ là 9 đơn vị, con tính lại 50 × 9 nhé.', '4 500 is 50 × 90. The bottom row of 19 is just 9 ones, so recalculate 50 × 9.') },
              { text: q('59', '59'), feedback: q('59 là 50 + 9. Mỗi ô trong lưới diện tích là phép nhân hai cạnh, con tính 50 × 9 nhé.', '59 is 50 + 9. Each cell in the area grid multiplies its two sides, so work out 50 × 9.') }
            ],
            explain: q('Ô góc dưới bên trái ứng với 5 chục (50) nhân 9 đơn vị: 50 × 9 = 450. Cộng cả 4 ô: 500 + 70 + 450 + 63 = 1 083.', 'The bottom-left cell multiplies 5 tens (50) by 9 ones: 50 × 9 = 450. Total of all 4 cells: 500 + 70 + 450 + 63 = 1 083.')
          }
        ]
      },

      apply: {
        intro: q('Phép nhân hai chữ số giúp con tính tiền vé cả lớp, đặt đủ thùng hàng và kiểm tra nhanh hoá đơn.', 'Two-digit multiplication helps you budget class tickets, order enough boxes, and check bills quickly.'),
        questions: [
          { id: 'm4x2-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Cô giáo mua 34 vé vườn thú, mỗi vé 45 nghìn đồng, và đưa 1 600 nghìn đồng. Cô được trả lại bao nhiêu?', 'A teacher buys 34 zoo tickets at 45 thousand dong each and pays 1 600 thousand dong. How much change does she get?'),
            options: [
              { text: q('70 nghìn đồng', '70 thousand dong'), correct: true, feedback: q('Đúng rồi. Tiền vé là 1 530 nghìn đồng, 1 600 − 1 530 = 70.', 'Yes. The tickets cost 1 530 thousand dong, and 1 600 − 1 530 = 70.') },
              { text: q('1 285 nghìn đồng', '1 285 thousand dong'), feedback: q('Tiền vé con tính ra 315 nghìn thì quá ít. Con xem lại chỗ đặt tích riêng thứ hai.', 'Your ticket total was 315, far too small. Check where the second partial product goes.') },
              { text: q('170 nghìn đồng', '170 thousand dong'), feedback: q('Tiền vé bị thiếu 100. Con xem lại số nhớ khi cộng.', 'Your ticket total is 100 too small. Check the carry when adding.') },
              { text: q('1 530 nghìn đồng', '1 530 thousand dong'), feedback: q('Đây là tiền vé. Đề hỏi tiền trả lại.', 'That is the ticket cost. The question asks for the change.') }
            ],
            explain: q('45 × 34 = 1 530 nghìn đồng tiền vé. Trả lại 1 600 − 1 530 = 70 nghìn đồng.', '45 × 34 = 1 530 thousand dong for tickets. Change: 1 600 − 1 530 = 70 thousand dong.')
          },

          { id: 'm4x2-a2', type: 'classify', kind: 'real-world',
            prompt: q('Không cần đặt tính, hãy dùng **ước lượng** để xếp 6 phép tính trên hoá đơn vào ô **Hợp lý** hoặc **Sai hẳn**.', 'Without full columns, use **estimation** to sort 6 invoice calculations into **Reasonable** or **Clearly wrong**.'),
            buckets: [
              { id: 'ok', label: q('Hợp lý (gần ước lượng)', 'Reasonable (near estimate)') },
              { id: 'bad', label: q('Sai hẳn (lệch quá xa)', 'Clearly wrong (way off)') }
            ],
            items: [
              { text: q('38 × 21 = 798', '38 × 21 = 798'), bucket: 'ok', feedback: q('Ước lượng 40 × 20 = 800, kết quả 798 rất sát.', 'Estimate 40 × 20 = 800; 798 is very close.') },
              { text: q('48 × 23 = 240', '48 × 23 = 240'), bucket: 'bad', feedback: q('Ước lượng 50 × 20 = 1 000, ra 240 bé quá xa (do quên lùi cột).', 'Estimate 50 × 20 = 1 000; 240 is way too small (forgot to shift).') },
              { text: q('52 × 19 = 988', '52 × 19 = 988'), bucket: 'ok', feedback: q('Ước lượng 50 × 20 = 1 000, kết quả 988 rất hợp lý.', 'Estimate 50 × 20 = 1 000; 988 fits well.') },
              { text: q('72 × 31 = 288', '72 × 31 = 288'), bucket: 'bad', feedback: q('Ước lượng 70 × 30 = 2 100, còn 288 thì bé hơn rất nhiều.', 'Estimate 70 × 30 = 2 100, but 288 is far smaller.') },
              { text: q('61 × 32 = 1 952', '61 × 32 = 1 952'), bucket: 'ok', feedback: q('Ước lượng 60 × 30 = 1 800, kết quả 1 952 hợp lý.', 'Estimate 60 × 30 = 1 800; 1 952 is reasonable.') },
              { text: q('29 × 41 = 11 890', '29 × 41 = 11 890'), bucket: 'bad', feedback: q('Ước lượng 30 × 40 = 1 200, ra 11 890 lớn gấp gần 10 lần (dư một số 0).', 'Estimate 30 × 40 = 1 200; 11 890 is nearly 10 times too big (extra 0).') }
            ],
            explain: q('Làm tròn hai thừa số về số tròn chục rồi nhẩm giúp phát hiện ngay lỗi quên lùi cột hoặc viết thừa số 0.', 'Rounding both factors to tens quickly catches a missing shift or an extra zero.')
          },

          { id: 'm4x2-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Cửa hàng A giao 17 thùng, mỗi thùng 24 chai nước. Cửa hàng B giao 19 thùng, mỗi thùng 22 chai. Cửa hàng nào giao nhiều hơn?', 'Store A delivers 17 cases of 24 bottles. Store B delivers 19 cases of 22 bottles. Which store delivers more?'),
            options: [
              { text: q('Cửa hàng B hơn 10 chai', 'Store B by 10 bottles'), correct: true, feedback: q('Chính xác! Cửa hàng A có 17 × 24 = 408 chai, cửa hàng B có 19 × 22 = 418 chai, nhiều hơn 10 chai.', 'Right! Store A has 17 × 24 = 408 bottles and Store B has 19 × 22 = 418, which is 10 more.') },
              { text: q('Cửa hàng A hơn 10 chai', 'Store A by 10 bottles'), feedback: q('Con so lại xem 17 × 24 và 19 × 22 bên nào lớn hơn rồi tính hiệu hai số nhé.', 'Compare 17 × 24 and 19 × 22 again to see which is greater, then find the difference.') },
              { text: q('Cửa hàng B hơn 20 chai', 'Store B by 20 bottles'), feedback: q('Con tính lại hiệu giữa số chai của cửa hàng B (418) và cửa hàng A (408) nhé.', 'Recalculate the difference between Shop B (418) and Shop A (408).') },
              { text: q('Hai cửa hàng giao bằng nhau', 'Both deliver the same'), feedback: q('Tổng số thùng cộng số chai mỗi thùng đều là 41, nhưng tích khác nhau: 408 và 418.', '17 + 24 and 19 + 22 both equal 41, yet the products differ: 408 vs 418.') }
            ],
            explain: q('17 × 24 = 408 chai và 19 × 22 = 418 chai, nên cửa hàng B giao nhiều hơn 10 chai.', '17 × 24 = 408 bottles and 19 × 22 = 418 bottles, so Store B delivers 10 more.')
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
            back: q('Bốn tích nhỏ: 20 × 10 = 200, 5 × 10 = 50, 20 × 2 = 40 và 5 × 2 = 10; cộng lại bằng 300.', 'Four parts: 20 × 10 = 200, 5 × 10 = 50, 20 × 2 = 40, and 5 × 2 = 10, totalling 300.') },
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
