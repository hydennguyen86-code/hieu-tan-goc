/* Ôn cuối năm · Toán 3 (Kết nối tri thức, tập hai): ôn cả học kỳ 2, Chủ đề 8–15 (Bài 45–75).
 * 20 câu trắc nghiệm, 35 phút. Đề "Ôn cuối năm" (final: true) hiện sau Tháng 5 trên trang môn, mở cùng ngày với đề tháng 5.
 * Chữ chép y nguyên từ tệp Gemini đã kiểm (Gemini sua tieng Viet/de-on-hk2/gemini-de-hk2-v2.md), chỉ bỏ "Đúng rồi!",
 * "Chính xác!", "Correct!" ở đầu phản hồi của lựa chọn đúng (app đã có tiêu đề "Đúng rồi!"). Tệp này sinh bằng script, sửa chữ thì sửa ở nguồn.
 * Hình (7): 5 hình theo mô tả "hình:" của nguồn, thêm hình hộp sữa (q14) và hộp bi (q20) cho đủ 1/3 số câu có hình
 * (đề lớp 3 học bằng hình). Số đo vẽ đúng tỉ lệ; tests/exams-hk2.test.js đo lại kim đồng hồ, cạnh hình, ô bảng, đếm bi.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8';
  var LBL = { size: 22, weight: 800, fill: INK };

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  /** review: bài học mở bằng link "Xem lại bài" (dòng "xem lại" của nguồn). */
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  /** Nhãn số đo có nền sáng để không lẫn vào lưới hay nét vẽ. */
  function tag(x, y, label, w) {
    return '<rect x="' + (x - w / 2) + '" y="' + (y - 22) + '" width="' + w + '" height="30" rx="6" fill="#f8fafc" opacity="0.92"/>' + T(x, y, label, '', LBL);
  }

  /* ---------- hình q03: hình chữ nhật 9 cm × 5 cm trên lưới mờ (1 ô = 1 cm = 28 đơn vị) ---------- */
  var CM = 28;
  var figRect = (function () {
    var gx = 18, gy = 22, s = '<g class="grid" stroke="#cbd5e1" stroke-width="1">';
    for (var i = 0; i <= 13; i++) s += '<line x1="' + (gx + i * CM) + '" y1="' + gy + '" x2="' + (gx + i * CM) + '" y2="' + (gy + 7 * CM) + '"/>';
    for (var j = 0; j <= 7; j++) s += '<line x1="' + gx + '" y1="' + (gy + j * CM) + '" x2="' + (gx + 13 * CM) + '" y2="' + (gy + j * CM) + '"/>';
    s += '</g>';
    var x = gx + CM, y = gy + CM, w = 9 * CM, h = 5 * CM;
    s += '<rect class="shape" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#dcfce7" fill-opacity="0.75" stroke="' + BLUE + '" stroke-width="4"/>';
    s += tag(x + w / 2, y - 4, '9 cm', 64) + tag(x + w + 38, y + h / 2 + 8, '5 cm', 64);
    return card(s, 240);
  })();
  var rectFig = fig(figRect, 'Hình chữ nhật vẽ trên lưới ô vuông mờ. Cạnh trên ghi 9 cm, cạnh bên phải ghi 5 cm.', 'A rectangle drawn on a faint square grid. The top side is labelled 9 cm and the right side 5 cm.');

  /* ---------- hình q05: tấm bìa 12 cm × 7 cm, góc dưới phải cắt hình vuông 4 cm (1 cm = 24 đơn vị) ---------- */
  var figCut = (function () {
    var u = 24, x = 56, y = 40, W = 12 * u, H = 7 * u, a = 4 * u, sx = x + W - a, sy = y + H - a;
    var pts = [[x, y], [x + W, y], [x + W, sy], [sx, sy], [sx, y + H], [x, y + H]];
    var s = '<polygon class="card-left" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="3.5"/>';
    s += '<rect class="cut" x="' + sx + '" y="' + sy + '" width="' + a + '" height="' + a + '" fill="#fff" stroke="#64748b" stroke-width="3" stroke-dasharray="8 6"/>';
    s += T(x + W / 2, y - 12, '12 cm', '', LBL) + T(x - 28, y + H / 2 + 8, '7 cm', '', LBL) + T(sx + a / 2, sy + a / 2 + 8, '4 cm', '', LBL);
    return card(s, 228);
  })();
  var cutFig = fig(figCut, 'Tấm bìa hình chữ nhật màu xanh nhạt, chiều dài 12 cm, chiều rộng 7 cm. Ở góc dưới bên phải có một hình vuông cạnh 4 cm bị cắt đi, vẽ màu trắng, nét đứt.', 'A light blue rectangular card 12 cm long and 7 cm wide. A square of side 4 cm is cut out of the bottom right corner, drawn white with a dashed outline.');

  /* ---------- hình q12: đồng hồ chỉ 8 giờ 45 phút ---------- */
  /** Mặt đồng hồ tâm (cx, cy), bán kính r, chỉ h giờ m phút. Kim giờ: (h mod 12)·30 + m·0,5 độ; kim phút: m·6 độ. */
  function clock(cx, cy, r, h, m) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    for (var i = 0; i < 60; i++) {
      var a = onCircle(cx, cy, r - 3, i * 6), b = onCircle(cx, cy, r - (i % 5 ? 8 : 14), i * 6);
      s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1.5 : 3) + '"/>';
    }
    [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach(function (n) {   // số vẽ trước, kim vẽ sau nên không che kim
      var p = onCircle(cx, cy, r - 30, n * 30);
      s += T(p.x, p.y + 8, String(n), '', { size: 22, weight: 800, fill: INK });
    });
    var hp = onCircle(cx, cy, r * 0.5, (h % 12) * 30 + m * 0.5), mp = onCircle(cx, cy, r - 12, m * 6);
    s += '<line class="hand-hour" x1="' + cx + '" y1="' + cy + '" x2="' + hp.x + '" y2="' + hp.y + '" stroke="' + BLUE + '" stroke-width="8" stroke-linecap="round"/>';
    s += '<line class="hand-minute" x1="' + cx + '" y1="' + cy + '" x2="' + mp.x + '" y2="' + mp.y + '" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + INK + '"/>';
  }
  var clockFig = fig(card(clock(200, 116, 100, 8, 45), 232), 'Mặt đồng hồ có đủ các số từ 1 đến 12. Kim ngắn màu xanh nằm giữa số 8 và số 9, gần số 9. Kim dài màu đỏ chỉ đúng số 9.', 'A clock face with all the numbers 1 to 12. The blue short hand is between 8 and 9, close to 9. The red long hand points exactly at 9.');

  /* ---------- hình q14: hộp sữa giá 36 000 đồng và tờ 50 000 đồng (thêm cho đề lớp 3 học bằng hình) ---------- */
  function note(x, y, value) {
    return '<rect class="note" x="' + x + '" y="' + y + '" width="116" height="62" rx="6" fill="#f9a8d4" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="104" height="50" rx="4" fill="none" stroke="#fff" stroke-width="2"/>' +
      T(x + 58, y + 40, value, '', { size: 22, weight: 900, fill: INK });
  }
  var figMilk = card('<path d="M56,74 L80,40 H132 L156,74 Z" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="56" y="74" width="100" height="104" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' + T(106, 120, 'Sữa', 'Milk', { size: 24, weight: 900, fill: BLUE }) +
    '<rect x="50" y="184" width="112" height="34" rx="6" fill="#fff" stroke="' + RED + '" stroke-width="3"/>' + T(106, 209, '36 000', '', { size: 22, weight: 900, fill: RED }) +
    arrow(178, 118, 228, 118, '#64748b', 5) + note(242, 88, '50 000'), 232);
  var milkFig = fig(figMilk, 'Hộp sữa gắn nhãn giá 36 000. Mũi tên chỉ sang tờ tiền 50 000 đồng.', 'A box of milk with a price tag of 36,000. An arrow points to a 50,000 dong note.');

  /* ---------- hình q18, q19: bảng số liệu 2 hàng, 5 cột ---------- */
  function table(rowVi, rowEn, values) {
    var x0 = 6, c0 = 136, cw = 63, y0 = 14, rh = 70, s = '', W = c0 + cw * 4;
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + W + '" height="' + (rh * 2) + '" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + W + '" height="' + rh + '" fill="#dbeafe" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var i = 0; i <= 3; i++) s += '<line x1="' + (x0 + c0 + cw * i) + '" y1="' + y0 + '" x2="' + (x0 + c0 + cw * i) + '" y2="' + (y0 + rh * 2) + '" stroke="' + INK + '" stroke-width="2.5"/>';
    var head = { size: 18, weight: 800, fill: INK };
    s += T(x0 + c0 / 2, y0 + 32, 'Tổ', 'Group', head) + T(x0 + c0 / 2, y0 + rh + 32, rowVi, rowEn, { size: 17, weight: 800, fill: INK });
    values.forEach(function (v, i) {
      var cx = x0 + c0 + cw * i + cw / 2;
      s += T(cx, y0 + 32, 'Tổ ' + (i + 1), 'Group ' + (i + 1), head) + '<g class="cell" data-col="' + (i + 1) + '">' + T(cx, y0 + rh + 44, String(v), '', { size: 26, weight: 900, fill: INK }) + '</g>';
    });
    return card(s, y0 + rh * 2 + 14);
  }
  var TREES = [18, 25, 21, 16], BOOKS = [24, 30, 19, 22];
  var treesFig = fig(table('Số cây', 'Trees', TREES), 'Bảng số liệu hai hàng. Hàng trên: Tổ 1, Tổ 2, Tổ 3, Tổ 4. Hàng dưới, số cây: 18, 25, 21, 16.', 'A table with two rows. Top row: Group 1, Group 2, Group 3, Group 4. Bottom row, trees: 18, 25, 21, 16.');
  var booksFig = fig(table('Số quyển sách', 'Books', BOOKS), 'Bảng số liệu hai hàng. Hàng trên: Tổ 1, Tổ 2, Tổ 3, Tổ 4. Hàng dưới, số quyển sách: 24, 30, 19, 22.', 'A table with two rows. Top row: Group 1, Group 2, Group 3, Group 4. Bottom row, books: 24, 30, 19, 22.');

  /* ---------- hình q20: hộp chỉ có 5 viên bi đỏ (thêm cho đề lớp 3 học bằng hình) ---------- */
  var figBox = (function () {
    var s = '<path d="M90,50 V190 H310 V50" fill="#fef3c7" stroke="#92400e" stroke-width="5" stroke-linejoin="round"/>';
    for (var i = 0; i < 5; i++) {
      var x = 116 + i * 42, y = 166;
      s += '<circle class="marble" data-color="red" cx="' + x + '" cy="' + y + '" r="19" fill="#ef4444" stroke="' + INK + '" stroke-width="2.5"/><circle cx="' + (x - 6) + '" cy="' + (y - 6) + '" r="5" fill="#fff" opacity="0.7"/>';
    }
    return card(s, 210);
  })();
  var boxFig = fig(figBox, 'Hộp có 5 viên bi, cả 5 viên đều màu đỏ.', 'A box with 5 marbles, all of them red.');

  /* ---------- câu hỏi (chép y nguyên từ tệp nguồn; "lỗi" của từng phương án sai và lời giải từng bước để ở chú thích) ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Các số đến 10 000 (Chủ đề 8)', en: 'Part 1 · Numbers to 10,000 (Topic 8)' }, items: [
      // q01 · từng bước: X = 10, IV = 5 − 1 = 4. Vậy XIV = 10 + 4 = 14.
      q('q01', 'compute', 'm3-roman', 'Số La Mã XIV biểu diễn số nào?', 'What number does the Roman numeral XIV show?', [
        o('14', '14', 'X là 10, IV là 4, ghép lại là 10 + 4 = 14.', 'X is 10 and IV is 4, so together they make 14.', true),
        o('16', '16', 'VI mới là 6 (16 viết là XVI). Chữ I đứng trước V thì trừ đi: 5 − 1 = 4.', 'VI is 6 (16 is XVI). When I comes before V, subtract: 5 − 1 = 4.'),   // lỗi: nhầm IV với VI
        o('15', '15', '15 viết là XV. Ở đây có chữ I đứng trước V nên nhỏ hơn 15 một đơn vị, là 14.', '15 is XV. With I before V, it is 1 less than 15, which is 14.'),   // lỗi: bỏ qua chữ I trong IV
        o('4', '4', 'Con quên chữ X đứng đầu. X là 10, IV là 4, nên XIV là 14.', 'You missed the X at the front. X is 10 and IV is 4, so XIV is 14.')   // lỗi: quên giá trị của chữ X ở đầu
      ], 'Trong số La Mã XIV, X bằng 10 và IV bằng 4, nên XIV là 14.', 'In XIV, X is 10 and IV is 4, so XIV is 14.'),
      // q02 · từng bước: Hàng chục là 6 ≥ 5 ⇒ tăng hàng trăm 7 lên 8, các hàng sau thành 0: 4800.
      q('q02', 'compute', 'm3-numbers-10000', 'Làm tròn số 4760 đến hàng trăm ta được số nào?', 'What do you get when you round 4760 to the nearest hundred?', [
        o('4800', '4800', 'Chữ số hàng chục là 6, lớn hơn 5, nên làm tròn lên thành 4800.', 'The tens digit is 6, which is 5 or more, so round up to 4800.', true),
        o('4700', '4700', 'Hàng chục là 6 (từ 5 trở lên) thì phải tăng hàng trăm thêm 1, được 4800.', 'The tens digit is 6 (5 or more), so round the hundreds up to 4800.'),   // lỗi: làm tròn xuống dù chữ số hàng chục là 6
        o('5000', '5000', '5000 là làm tròn đến hàng nghìn. Đề yêu cầu làm tròn đến hàng trăm, được 4800.', '5000 rounds to the nearest thousand. Round to the nearest hundred to get 4800.'),   // lỗi: làm tròn nhầm đến hàng nghìn
        o('4760', '4760', 'Làm tròn đến hàng trăm thì chữ số hàng chục và đơn vị phải thành 0: 4800.', 'Rounding to hundreds makes the tens and ones digits 0, giving 4800.')   // lỗi: giữ nguyên số mà không làm tròn
      ], 'Số 4760 có chữ số hàng chục là 6 (từ 5 trở lên) nên làm tròn đến hàng trăm được 4800.', 'In 4760, the tens digit is 6 (5 or more), so rounding to hundreds gives 4800.')
    ] },
    { title: { vi: 'Phần 2 · Chu vi, diện tích (Chủ đề 9)', en: 'Part 2 · Perimeter and area (Topic 9)' }, items: [
      // q03 · từng bước: Chu vi hình chữ nhật: (9 + 5) × 2 = 14 × 2 = 28 (cm).
      q('q03', 'compute', 'm3-perimeter-area', 'Tính chu vi hình chữ nhật trên hình.', 'Find the perimeter of the rectangle in the picture.', [
        o('28 cm', '28 cm', 'Chu vi hình chữ nhật là (9 + 5) × 2 = 28 cm.', 'The perimeter of the rectangle is (9 + 5) × 2 = 28 cm.', true),
        o('14 cm', '14 cm', '9 + 5 = 14 cm mới là nửa chu vi (hai cạnh). Hình chữ nhật có 4 cạnh nên phải nhân 2.', '9 + 5 = 14 cm is only half the perimeter (two sides). A rectangle has 4 sides, so multiply by 2.'),   // lỗi: chỉ cộng dài với rộng mà quên nhân 2
        o('45 cm', '45 cm', '9 × 5 = 45 là diện tích (cm²). Chu vi là tổng bốn cạnh: (9 + 5) × 2 = 28 cm.', '9 × 5 = 45 is the area (cm²). Perimeter is (9 + 5) × 2 = 28 cm.'),   // lỗi: tính nhầm sang diện tích thay vì chu vi
        o('23 cm', '23 cm', 'Hình chữ nhật có hai chiều dài và hai chiều rộng: 9 + 9 + 5 + 5 = 28 cm.', 'A rectangle has two lengths and two widths: 9 + 9 + 5 + 5 = 28 cm.')   // lỗi: chỉ nhân 2 chiều dài mà quên nhân 2 chiều rộng
      ], 'Chu vi hình chữ nhật bằng chiều dài cộng chiều rộng rồi nhân 2: (9 + 5) × 2 = 28 (cm).', 'Rectangle perimeter is length plus width, times 2: (9 + 5) × 2 = 28 cm.',
        rectFig),
      // q04 · từng bước: Chu vi là 6 × 4 = 24 (cm). Diện tích đúng là 6 × 6 = 36 (cm²).
      q('q04', 'find-error', 'm3-perimeter-area', 'Hình vuông có cạnh 6 cm. An tính diện tích: 6 × 4 = 24 cm². An sai ở đâu?', 'A square has 6 cm sides. An finds its area as 6 × 4 = 24 cm². Where is An\'s mistake?', [
        o('An tính chu vi, còn diện tích phải lấy 6 × 6', 'An found the perimeter; area must be 6 × 6', '6 × 4 là chu vi hình vuông. Diện tích hình vuông là cạnh nhân cạnh: 6 × 6 = 36 cm².', '6 × 4 is the perimeter. Square area is side times side: 6 × 6 = 36 cm².', true),
        o('An nhân nhầm 6 × 4, phải ra 28 cm²', 'An multiplied 6 × 4 wrongly; it should be 28 cm²', '6 × 4 đúng bằng 24, nhưng đây là công thức chu vi, không phải diện tích.', '6 × 4 is 24, but that is the perimeter formula, not area.'),   // lỗi: nghĩ công thức đúng nhưng nhân nhầm
        o('Diện tích hình vuông là 6 + 6 = 12 cm²', 'The square\'s area is 6 + 6 = 12 cm²', 'Muốn tính diện tích hình vuông, con nhân cạnh với chính nó (6 × 6 = 36 cm²), không cộng.', 'To find square area, multiply side by itself (6 × 6 = 36 cm²), do not add.'),   // lỗi: cộng hai cạnh thay vì nhân cạnh với cạnh
        o('An làm đúng vì hình vuông có 4 cạnh', 'An is right because a square has 4 sides', 'Nhân 4 chỉ tính đường viền quanh hình (chu vi). Diện tích đếm số ô vuông bên trong: 6 × 6 = 36 cm².', 'Multiplying by 4 gives the edge around (perimeter). Area counts inside squares: 6 × 6 = 36 cm².')   // lỗi: nhầm công thức chu vi sang diện tích
      ], 'Diện tích hình vuông bằng độ dài một cạnh nhân với chính nó: 6 × 6 = 36 (cm²).', 'The area of a square is side times side: 6 × 6 = 36 cm².'),
      // q05 · từng bước: S ban đầu = 12 × 7 = 84 (cm²); S cắt đi = 4 × 4 = 16 (cm²); S còn lại = 84 − 16 = 68 (cm²).
      q('q05', 'real-world', 'm3-perimeter-area', 'Tấm bìa hình chữ nhật bị cắt đi hình vuông như hình. Diện tích phần còn lại là mấy cm²?', 'A rectangular card has a square cut out as shown. What is the remaining area in cm²?', [
        o('68 cm²', '68 cm²', 'Giỏi lắm! Bìa ban đầu 12 × 7 = 84 cm², phần cắt đi 4 × 4 = 16 cm², còn 84 − 16 = 68 cm².', 'Great! Whole card: 12 × 7 = 84 cm²; cut square: 4 × 4 = 16 cm²; left: 84 − 16 = 68 cm².', true),
        o('84 cm²', '84 cm²', '84 cm² là diện tích cả tấm bìa lúc chưa cắt. Con cần trừ đi 16 cm² bị cắt bỏ.', '84 cm² is the whole card before cutting. Subtract the 16 cm² cut-out square.'),   // lỗi: mới tính diện tích tấm bìa ban đầu, quên trừ phần cắt đi
        o('76 cm²', '76 cm²', 'Hình vuông cạnh 4 cm có diện tích là 4 × 4 = 16 cm², không phải 8 cm².', 'A 4 cm square has area 4 × 4 = 16 cm², not 8 cm².'),   // lỗi: trừ nhầm 4 × 2 thay vì 4 × 4
        o('100 cm²', '100 cm²', 'Phần bị cắt bỏ phải trừ đi: 84 − 16 = 68 cm².', 'Subtract the cut-out square instead of adding: 84 − 16 = 68 cm².')   // lỗi: cộng phần cắt đi thay vì trừ
      ], 'Diện tích bìa lúc đầu là 12 × 7 = 84 (cm²). Cắt đi 4 × 4 = 16 (cm²), còn lại 68 (cm²).', 'Original area: 12 × 7 = 84 cm². Cut-out area: 4 × 4 = 16 cm². Remaining: 68 cm².',
        cutFig)
    ] },
    { title: { vi: 'Phần 3 · Cộng, trừ, nhân, chia trong phạm vi 10 000 (Chủ đề 10)', en: 'Part 3 · Operations within 10,000 (Topic 10)' }, items: [
      // q06 · từng bước: 3450 + 2780 = 6230.
      q('q06', 'compute', 'm3-ops-10000', 'Kết quả của phép cộng 3450 + 2780 là bao nhiêu?', 'What is the sum of 3450 + 2780?', [
        o('6230', '6230', 'Cộng từ phải sang trái có nhớ ở hàng trăm và hàng nghìn, được 6230.', 'Adding right to left with carries to hundreds and thousands gives 6230.', true),
        o('5230', '5230', 'Hàng trăm 4 + 7 + 1 = 12 viết 2 nhớ 1 sang hàng nghìn: 3 + 2 + 1 = 6.', 'Hundreds give 12, so carry 1 to the thousands: 3 + 2 + 1 = 6.'),   // lỗi: quên nhớ 1 từ hàng trăm sang hàng nghìn
        o('6130', '6130', 'Hàng chục 5 + 8 = 13 viết 3 nhớ 1 sang hàng trăm: 4 + 7 + 1 = 12.', 'Tens give 5 + 8 = 13, carrying 1 to hundreds: 4 + 7 + 1 = 12.'),   // lỗi: quên nhớ 1 từ hàng chục sang hàng trăm
        o('6220', '6220', 'Hàng chục là 5 + 8 = 13, không phải 12. Viết 3 nhớ 1 để được 6230.', 'In the tens place, 5 + 8 = 13, not 12. Write 3 and carry 1 to get 6230.')   // lỗi: tính nhầm 5 + 8 = 12 ở hàng chục
      ], 'Đặt tính cộng thẳng cột từ phải sang trái, nhớ 1 ở hàng trăm và hàng nghìn, được 6230.', 'Line up the digits and add right to left, carrying 1 to hundreds and thousands, to get 6230.'),
      // q07 · từng bước: 6318 : 3 = 2106. Thử lại: 2106 × 3 = 6318.
      q('q07', 'compute', 'm3-ops-10000', 'Kết quả của phép chia 6318 : 3 là bao nhiêu?', 'What is 6318 : 3?', [
        o('2106', '2106', 'Khi hạ 1 chia 3 được 0, con viết 0 ở hàng chục rồi hạ tiếp 8 được 18 : 3 = 6.', '1 : 3 is 0, so write 0 in the tens place, then bring down 8: 18 : 3 = 6.', true),
        o('216', '216', 'Hạ 1 không chia đủ cho 3 thì phải viết 0 vào thương trước khi hạ 8. 216 × 3 chỉ bằng 648.', 'Write 0 in the quotient when 1 cannot divide by 3. 216 × 3 is only 648.'),   // lỗi: quên viết chữ số 0 ở thương khi chữ số hạ xuống bé hơn số chia
        o('2160', '2160', 'Thử lại: 2160 × 3 = 6480, lớn hơn 6318. Chữ số 0 nằm ở hàng chục: 2106.', 'Check: 2160 × 3 = 6480, not 6318. The 0 belongs in the tens place: 2106.'),   // lỗi: đặt sai vị trí chữ số 0 ở cuối thương
        o('2006', '2006', 'Hàng trăm là 3 : 3 = 1, không phải 0. Kết quả đúng là 2106.', 'In the hundreds place, 3 : 3 = 1, not 0. The right quotient is 2106.')   // lỗi: tính nhầm 3 : 3 = 0 ở hàng trăm
      ], '6 : 3 = 2; 3 : 3 = 1; hạ 1 chia 3 được 0; hạ 8 được 18 : 3 = 6. Kết quả là 2106.', '6 : 3 = 2; 3 : 3 = 1; 1 : 3 = 0; bring down 8 for 18 : 3 = 6. Result: 2106.')
    ] },
    { title: { vi: 'Phần 4 · Các số đến 100 000 (Chủ đề 11)', en: 'Part 4 · Numbers to 100,000 (Topic 11)' }, items: [
      // q08 · từng bước: 75 408 = 70 000 + 5000 + 400 + 8 ⇒ chữ số 5 ở hàng nghìn, giá trị 5000.
      q('q08', 'explain', 'm3-numbers-100000', 'Trong số 75 408, chữ số 5 thuộc hàng nào và có giá trị bao nhiêu?', 'In 75 408, what place is the digit 5 in and what is its value?', [
        o('Hàng nghìn, giá trị 5000', 'Thousands place, value 5000', 'Đếm từ phải sang: đơn vị (8), chục (0), trăm (4), nghìn (5), nên giá trị là 5000.', 'Counting from the right: ones (8), tens (0), hundreds (4), thousands (5), so 5000.', true),
        o('Hàng chục nghìn, giá trị 50 000', 'Ten-thousands place, value 50 000', 'Hàng chục nghìn là chữ số 7 đứng đầu. Chữ số 5 ở hàng nghìn nên có giá trị 5000.', '7 is in the ten-thousands place. The digit 5 is in the thousands place, worth 5000.'),   // lỗi: nhầm sang hàng của chữ số đứng đầu
        o('Hàng trăm, giá trị 500', 'Hundreds place, value 500', 'Chữ số 4 mới ở hàng trăm. Chữ số 5 đứng bên trái hàng trăm nên ở hàng nghìn (5000).', '4 is in the hundreds place. 5 sits to its left in the thousands place (5000).'),   // lỗi: đếm lệch hàng sang bên phải
        o('Hàng nghìn, giá trị 5', 'Thousands place, value 5', 'Đúng là hàng nghìn, nhưng 5 nghìn có giá trị là 5000 chứ không phải 5 đơn vị.', 'Thousands is right, but 5 thousands has a value of 5000, not 5.')   // lỗi: nhầm chữ số với giá trị theo hàng
      ], 'Số 75 408 gồm 7 chục nghìn, 5 nghìn, 4 trăm, 8 đơn vị, nên chữ số 5 ở hàng nghìn và bằng 5000.', '75 408 has 7 ten-thousands, 5 thousands, 4 hundreds, and 8 ones, so 5 is worth 5000.'),
      // q09 · từng bước: Hàng chục nghìn đều là 4; hàng nghìn 9 > 8 (xét 49 015 và 49 102); hàng trăm 1 > 0 ⇒ 49 102 lớn nhất.
      q('q09', 'compute', 'm3-numbers-100000', 'Số lớn nhất trong các số 48 920, 49 015, 48 999, 49 102 là số nào?', 'Which number is greatest among 48 920, 49 015, 48 999, and 49 102?', [
        o('49 102', '49 102', 'So từ trái sang: hàng nghìn là 9 lớn hơn 8; so tiếp hàng trăm thì 1 > 0 nên 49 102 lớn nhất.', 'Comparing left to right: 9 thousands beats 8, and 1 hundred beats 0, so 49 102 is greatest.', true),
        o('48 999', '48 999', 'Phải so từ hàng cao nhất trước. 48 999 có 8 nghìn, nhỏ hơn 49 102 có 9 nghìn.', 'Compare the highest place first. 48 999 has 8 thousands, less than 49 102\'s 9 thousands.'),   // lỗi: nhìn nhiều chữ số 9 ở cuối mà quên so sánh hàng nghìn
        o('49 015', '49 015', 'Cả 49 015 và 49 102 đều có 49 nghìn, nhưng 49 102 có 1 trăm lớn hơn 0 trăm.', 'Both have 49 thousands, but 49 102 has 1 hundred while 49 015 has 0 hundreds.'),   // lỗi: so đến hàng nghìn rồi dừng, không so hàng trăm
        o('48 920', '48 920', '48 920 là số bé nhất trong bốn số này. Con so từng hàng từ trái sang phải nhé.', '48 920 is actually the smallest here. Compare place by place from left to right.')   // lỗi: chọn nhầm số đứng đầu dãy
      ], 'Bốn số đều có 5 chữ số. So từ trái sang phải: 49 102 > 49 015 > 48 999 > 48 920.', 'All four have 5 digits. From left to right: 49 102 > 49 015 > 48 999 > 48 920.')
    ] },
    { title: { vi: 'Phần 5 · Cộng, trừ trong phạm vi 100 000 (Chủ đề 12)', en: 'Part 5 · Adding and subtracting within 100,000 (Topic 12)' }, items: [
      // q10 · từng bước: 52 400 − 18 700 = 33 700. Thử lại: 33 700 + 18 700 = 52 400.
      q('q10', 'compute', 'm3-ops-100000', 'Kết quả của phép trừ 52 400 − 18 700 là bao nhiêu?', 'What is 52 400 − 18 700?', [
        o('33 700', '33 700', 'Trừ có nhớ ở hàng trăm và hàng nghìn, kiểm tra lại: 33 700 + 18 700 = 52 400.', 'Borrowing at hundreds and thousands gives 33 700; check: 33 700 + 18 700 = 52 400.', true),
        o('43 700', '43 700', 'Hàng nghìn mượn 1 nên hàng chục nghìn phải trừ 1 + 1 = 2: 5 − 2 = 3, được 33 700.', 'After borrowing for thousands, subtract 2 from 5 in ten-thousands: 5 − 2 = 3, giving 33 700.'),   // lỗi: quên trả nhớ 1 ở hàng chục nghìn
        o('34 700', '34 700', 'Hàng trăm 14 − 7 = 7 nhớ 1 sang hàng nghìn: 12 − (8 + 1) = 3, không phải 4.', 'Hundreds borrowed 1, so thousands is 12 − 9 = 3, not 4.'),   // lỗi: quên trả nhớ 1 ở hàng nghìn
        o('46 300', '46 300', 'Không trừ ngược 7 − 4 hay 8 − 2. Phải đặt tính trừ có nhớ từ phải sang trái.', 'Do not flip digits like 7 − 4 or 8 − 2. Borrow from the left place instead.')   // lỗi: lấy chữ số lớn trừ chữ số nhỏ ở từng cột
      ], 'Đặt tính trừ từ phải sang trái: 14 − 7 = 7 (nhớ 1), 12 − 9 = 3 (nhớ 1), 5 − 2 = 3. Được 33 700.', 'Subtract right to left with borrowing: 14 − 7 = 7, 12 − 9 = 3, 5 − 2 = 3, giving 33 700.'),
      // q11 · từng bước: Tháng này: 24 500 − 3800 = 20 700 (áo). Cả hai tháng: 24 500 + 20 700 = 45 200 (áo).
      q('q11', 'real-world', 'm3-ops-100000', 'Tháng trước xưởng may làm 24 500 áo. Tháng này làm ít hơn 3800 áo. Cả hai tháng làm mấy áo?', 'Last month a factory made 24 500 shirts. This month it made 3800 fewer. How many shirts in both months?', [
        o('45 200 áo', '45 200 shirts', 'Xuất sắc! Tháng này làm 24 500 − 3800 = 20 700 áo; cả hai tháng làm 24 500 + 20 700 = 45 200 áo.', 'Great! This month: 24 500 − 3800 = 20 700; both months: 24 500 + 20 700 = 45 200 shirts.', true),
        o('20 700 áo', '20 700 shirts', '20 700 áo mới là số áo tháng này. Đề hỏi tổng cả hai tháng, con cộng thêm 24 500 áo.', '20 700 is only this month. Add last month\'s 24 500 shirts for the total.'),   // lỗi: mới tính tháng này, quên cộng thêm tháng trước
        o('52 800 áo', '52 800 shirts', 'Tháng này làm ít hơn nên phải trừ 3800, không cộng thêm 3800.', 'This month made fewer shirts, so subtract 3800 instead of adding it.'),   // lỗi: cộng 3800 thay vì trừ khi tìm số áo tháng này
        o('28 300 áo', '28 300 shirts', '3800 là phần ít hơn, không phải số áo tháng này. Cần tính tháng này trước rồi mới cộng.', '3800 is how many fewer, not this month\'s count. Find this month first, then add.')   // lỗi: cộng hai số trong đề bài mà không giải hai bước
      ], 'Số áo tháng này là 24 500 − 3800 = 20 700 (áo). Tổng hai tháng là 24 500 + 20 700 = 45 200 (áo).', 'This month: 24 500 − 3800 = 20 700 shirts. Both months: 24 500 + 20 700 = 45 200 shirts.')
    ] },
    { title: { vi: 'Phần 6 · Xem đồng hồ. Tháng – năm. Tiền Việt Nam (Chủ đề 13)', en: 'Part 6 · Clocks, months and years, Vietnamese money (Topic 13)' }, items: [
      // q12 · từng bước: Kim giờ chưa qua 9 ⇒ 8 giờ; kim phút ở số 9 ⇒ 5 × 9 = 45 phút. Đồng hồ chỉ 8 giờ 45 phút.
      q('q12', 'compute', 'm3-clock', 'Đồng hồ trên hình đang chỉ mấy giờ?', 'What time does the clock show?', [
        o('8 giờ 45 phút', '8:45', 'Kim giờ chưa tới số 9 nên vẫn là 8 giờ; kim phút ở số 9 là 45 phút.', 'The hour hand has not reached 9 yet, so it is 8; the minute hand at 9 is 45 minutes.', true),
        o('9 giờ 45 phút', '9:45', 'Kim giờ mới đi gần đến số 9, chưa qua số 9. Đây là 8 giờ 45 phút (hay 9 giờ kém 15).', 'The hour hand is near 9, not past 9. It is 8:45 (quarter to 9).'),   // lỗi: thấy kim giờ gần số 9 nên đọc nhầm thành 9 giờ
        o('8 giờ 9 phút', '8:09', 'Mỗi khoảng số trên mặt đồng hồ là 5 phút. Kim phút ở số 9 là 5 × 9 = 45 phút.', 'Each number stands for 5 minutes. At 9, the minutes are 5 × 9 = 45.'),   // lỗi: đọc thẳng số 9 trên mặt đồng hồ thành 9 phút
        o('9 giờ 15 phút', '9:15', 'Kim phút ở số 9 là 9 giờ kém 15 phút, tức 8 giờ 45 phút, không phải 9 giờ 15 phút.', 'With the minute hand at 9, it is quarter to 9 (8:45), not 9:15.')   // lỗi: nhầm "9 giờ kém 15" thành "9 giờ 15 phút"
      ], 'Kim giờ nằm giữa 8 và 9 (chưa qua 9) là 8 giờ; kim phút chỉ số 9 là 45 phút.', 'The hour hand is between 8 and 9 (so 8 o\'clock), and the minute hand at 9 shows 45 minutes.',
        clockFig),
      // q13 · từng bước: 28/5 thứ Ba ⇒ 29/5 thứ Tư ⇒ 30/5 thứ Năm ⇒ 31/5 thứ Sáu ⇒ 1/6 thứ Bảy.
      q('q13', 'real-world', 'm3-clock', 'Ngày 28 tháng 5 là thứ Ba. Ngày 1 tháng 6 cùng năm là thứ mấy?', 'May 28 is a Tuesday. What day of the week is June 1 in the same year?', [
        o('Thứ Bảy', 'Saturday', 'Tháng 5 có 31 ngày: 29 thứ Tư, 30 thứ Năm, 31 thứ Sáu, nên 1 tháng 6 là thứ Bảy.', 'May has 31 days: 29 Wed, 30 Thu, 31 Fri, so June 1 is Saturday.', true),
        o('Thứ Sáu', 'Friday', 'Tháng 5 có 31 ngày, không phải 30 ngày. Sau ngày 31 (thứ Sáu) mới tới ngày 1 tháng 6 (thứ Bảy).', 'May has 31 days, not 30. June 1 comes after May 31 (Friday), so it is Saturday.'),   // lỗi: nhầm tháng 5 chỉ có 30 ngày
        o('Chủ nhật', 'Sunday', 'Từ 28 tháng 5 đến 1 tháng 6 cách đúng 4 ngày (29, 30, 31, 1), thứ Ba thêm 4 ngày là thứ Bảy.', 'From May 28 to June 1 is 4 days (29, 30, 31, 1); 4 days after Tuesday is Saturday.'),   // lỗi: đếm dư 1 ngày
        o('Thứ Tư', 'Wednesday', 'Sau ngày 28 còn các ngày 29, 30, 31 tháng 5 rồi mới tới 1 tháng 6 là thứ Bảy.', 'May 29, 30, and 31 come after May 28, so June 1 is Saturday, not Wednesday.')   // lỗi: nghĩ hết tháng 5 là sang ngay thứ tiếp theo sau 28/5
      ], 'Tháng 5 có 31 ngày. Đếm tiếp từ thứ Ba (28/5): 29 Tư, 30 Năm, 31 Sáu, 1/6 là thứ Bảy.', 'May has 31 days. Counting on from Tuesday (May 28): 29 Wed, 30 Thu, 31 Fri, June 1 is Saturday.'),
      // q14 · từng bước: 50 000 − 36 000 = 14 000 (đồng). Thử lại: 36 000 + 14 000 = 50 000.
      q('q14', 'real-world', 'm3-money', 'Mẹ mua hộp sữa giá 36 000 đồng, đưa tờ 50 000 đồng. Cô bán hàng trả lại bao nhiêu tiền?', 'Mum buys a box of milk for 36 000 dong and pays with a 50 000 dong note. How much change does she get?', [
        o('14 000 đồng', '14 000 dong', 'Tiền trả lại là 50 000 − 36 000 = 14 000 đồng.', 'The change is 50 000 − 36 000 = 14 000 dong.', true),
        o('24 000 đồng', '24 000 dong', 'Thử lại: 36 000 + 24 000 = 60 000 đồng, nhiều hơn 50 000 đồng. Đúng là 14 000 đồng.', 'Check: 36 000 + 24 000 = 60 000 dong, over 50 000. The right change is 14 000 dong.'),   // lỗi: quên nhớ 1 khi trừ hàng chục nghìn
        o('26 000 đồng', '26 000 dong', 'Không trừ ngược 6 − 0 ở hàng nghìn. Mượn 1 chục nghìn để lấy 10 − 6 = 4, ra 14 000 đồng.', 'Do not flip 6 − 0 in the thousands place. Borrow 1 ten-thousand for 10 − 6 = 4, giving 14 000 dong.'),   // lỗi: hàng nghìn lấy 6 − 0 thay vì 10 − 6
        o('86 000 đồng', '86 000 dong', 'Tìm tiền trả lại phải lấy tiền đưa trừ giá hàng, không cộng 50 000 + 36 000.', 'To find change, subtract the price from the money paid instead of adding.')   // lỗi: cộng hai số tiền thay vì trừ
      ], 'Số tiền cô bán hàng trả lại là 50 000 − 36 000 = 14 000 (đồng).', 'The change is 50 000 − 36 000 = 14 000 dong.',
        milkFig)
    ] },
    { title: { vi: 'Phần 7 · Nhân, chia trong phạm vi 100 000 (Chủ đề 14)', en: 'Part 7 · Multiplying and dividing within 100,000 (Topic 14)' }, items: [
      // q15 · từng bước: 15 020 : 5 = 3004. Thử lại: 3004 × 5 = 15 020.
      q('q15', 'find-error', 'm3-muldiv-100000', 'Huy tính 15 020 : 5 = 304. Huy sai ở chỗ nào?', 'Huy writes 15 020 : 5 = 304. Where is Huy\'s mistake?', [
        o('Huy bỏ sót một chữ số 0 ở thương, kết quả đúng là 3004', 'Huy dropped a 0 in the quotient; the right answer is 3004', 'Hạ 0 được 0, hạ 2 chia 5 được 0 nữa, rồi hạ 0 thành 20 : 5 = 4, nên thương là 3004.', 'Both 0 : 5 and 2 : 5 give 0 in the quotient, then 20 : 5 = 4, so 3004.', true),
        o('Thương đúng phải là 3040', 'The right quotient should be 3040', 'Thử lại: 3040 × 5 = 15 200, không bằng 15 020. Kết quả đúng là 3004.', 'Check: 3040 × 5 = 15 200, not 15 020. The right quotient is 3004.'),   // lỗi: đặt sai vị trí chữ số 0 ở cuối thương
        o('Phép chia này có dư 2', 'This division has a remainder of 2', 'Còn chữ số 0 ở hàng đơn vị để hạ xuống thành 20. 20 : 5 = 4 (dư 0).', 'Bring down the last 0 to make 20. 20 : 5 = 4 with no remainder.'),   // lỗi: thấy 2 không chia hết cho 5 nên dừng sớm
        o('Huy tính đúng vì 15 : 5 = 3 và 20 : 5 = 4', 'Huy is right since 15 : 5 = 3 and 20 : 5 = 4', 'Thử lại: 304 × 5 = 1520, thiếu hẳn một hàng so với 15 020. Phải là 3004.', 'Check: 304 × 5 = 1520, missing a place compared to 15 020. It is 3004.')   // lỗi: chia tách từng cặp mà quên giữ đủ hàng
      ], '15 : 5 = 3; hạ 0 chia 5 được 0; hạ 2 chia 5 được 0; hạ 0 được 20 : 5 = 4. Vậy thương là 3004.', '15 : 5 = 3; 0 : 5 = 0; 2 : 5 = 0; 20 : 5 = 4. So the quotient is 3004.'),
      // q16 · từng bước: 12 405 × 4 = 48 000 + 1600 + 20 = 49 620.
      q('q16', 'compute', 'm3-muldiv-100000', 'Kết quả của phép nhân 12 405 × 4 là bao nhiêu?', 'What is 12 405 × 4?', [
        o('49 620', '49 620', 'Nhân từng hàng từ phải sang trái, nhớ 2 ở hàng chục và nhớ 1 ở hàng nghìn, được 49 620.', 'Multiply right to left, carrying 2 to the tens and 1 to the thousands, giving 49 620.', true),
        o('48 620', '48 620', 'Hàng trăm 4 × 4 = 16 phải nhớ 1 sang hàng nghìn: 4 × 2 + 1 = 9, được 49 620.', 'Hundreds 4 × 4 = 16 carries 1 to thousands: 4 × 2 + 1 = 9, giving 49 620.'),   // lỗi: quên nhớ 1 từ hàng trăm sang hàng nghìn
        o('49 600', '49 600', '4 × 5 = 20 viết 0 nhớ 2; hàng chục 4 × 0 + 2 = 2, nên hai số cuối là 20.', '4 × 5 = 20 writes 0 and carries 2; tens is 4 × 0 + 2 = 2, ending in 20.'),   // lỗi: quên cộng số nhớ 2 vào 4 × 0 ở hàng chục
        o('49 220', '49 220', '4 × 4 = 16 nên chữ số hàng trăm là 6, không phải 2. Kết quả là 49 620.', '4 × 4 = 16, so the hundreds digit is 6, not 2. The product is 49 620.')   // lỗi: nhân nhầm 4 × 4 ở hàng trăm
      ], 'Nhân từng hàng từ phải sang trái: 12 405 × 4 = 49 620.', 'Multiply digit by digit from right to left: 12 405 × 4 = 49 620.'),
      // q17 · từng bước: 1 thùng: 14 400 : 6 = 2400 (cái). 2 thùng: 2400 × 2 = 4800 (cái).
      q('q17', 'real-world', 'm3-muldiv-100000', 'Cô Lan đóng đều 14 400 cái bánh vào 6 thùng rồi bán 2 thùng. Cô đã bán mấy cái bánh?', 'Ms Lan packs 14 400 cakes equally into 6 boxes and sells 2 boxes. How many cakes did she sell?', [
        o('4800 cái bánh', '4800 cakes', 'Tuyệt vời! Mỗi thùng có 14 400 : 6 = 2400 cái bánh. 2 thùng có 2400 × 2 = 4800 cái bánh.', 'Great! Each box holds 14 400 : 6 = 2400 cakes. Two boxes hold 2400 × 2 = 4800 cakes.', true),
        o('2400 cái bánh', '2400 cakes', '2400 cái là số bánh trong 1 thùng. Cô Lan bán 2 thùng nên cần nhân 2 được 4800 cái.', '2400 cakes is 1 box. She sold 2 boxes, so multiply by 2 to get 4800 cakes.'),   // lỗi: mới tìm số bánh 1 thùng, quên nhân 2
        o('7200 cái bánh', '7200 cakes', 'Chia cho 2 là số bánh của 3 thùng, không phải 2 thùng. Phải chia 6 trước rồi nhân 2.', 'Dividing by 2 gives 3 boxes, not 2 boxes. Divide by 6 first, then multiply by 2.'),   // lỗi: lấy 14 400 chia thẳng cho 2
        o('9600 cái bánh', '9600 cakes', '9600 cái là số bánh còn lại trong 4 thùng. Đề hỏi số bánh đã bán (2 thùng): 4800 cái.', '9600 is the 4 boxes left. The question asks for the 2 boxes sold: 4800 cakes.')   // lỗi: tính nhầm sang 4 thùng còn lại
      ], 'Số bánh 1 thùng là 14 400 : 6 = 2400 (cái). Số bánh đã bán là 2400 × 2 = 4800 (cái).', 'One box has 14 400 : 6 = 2400 cakes. Two boxes have 2400 × 2 = 4800 cakes.')
    ] },
    { title: { vi: 'Phần 8 · Thống kê, xác suất (Chủ đề 15)', en: 'Part 8 · Data and chance (Topic 15)' }, items: [
      // q18 · từng bước: So sánh 18, 25, 21, 16 ⇒ 25 lớn nhất ⇒ Tổ 2.
      q('q18', 'compute', 'm3-data-tables', 'Quan sát bảng số cây trồng của lớp 3A trên hình. Tổ nào trồng nhiều cây nhất?', 'Look at the table of trees planted by Class 3A. Which group planted the most trees?', [
        o('Tổ 2', 'Group 2', 'Trong các số 18, 25, 21, 16 thì 25 lớn nhất, ứng với Tổ 2.', 'Among 18, 25, 21, and 16, 25 is greatest, which belongs to Group 2.', true),
        o('Tổ 3', 'Group 3', 'Tổ 3 trồng 21 cây, vẫn ít hơn Tổ 2 trồng 25 cây.', 'Group 3 planted 21 trees, still fewer than Group 2\'s 25 trees.'),   // lỗi: nhìn nhầm số lớn thứ hai
        o('Tổ 4', 'Group 4', 'Tổ 4 chỉ trồng 16 cây (ít nhất). Con nhìn dòng "Số cây" ở bên dưới nhé.', 'Group 4 planted only 16 trees (the fewest). Read the "Trees" row below.'),   // lỗi: nhầm số thứ tự tổ lớn nhất thành số cây nhiều nhất
        o('Tổ 1', 'Group 1', 'Tổ 1 trồng 18 cây, ít hơn Tổ 2 (25 cây) và Tổ 3 (21 cây).', 'Group 1 planted 18 trees, fewer than Group 2 (25) and Group 3 (21).')   // lỗi: chọn nhầm cột đầu tiên trong bảng
      ], 'Đọc dòng số cây trong bảng: 25 > 21 > 18 > 16, nên Tổ 2 trồng nhiều cây nhất.', 'From the table: 25 > 21 > 18 > 16, so Group 2 planted the most trees.',
        treesFig),
      // q19 · từng bước: Tổ 1 + Tổ 3 = 24 + 19 = 43 (quyển). Hiệu: 43 − 30 = 13 (quyển).
      q('q19', 'compute', 'm3-data-tables', 'Tổ 1 và Tổ 3 góp được tất cả nhiều hơn Tổ 2 mấy quyển sách?', 'How many more books did Groups 1 and 3 donate in all than Group 2?', [
        o('13 quyển', '13 books', 'Tổ 1 và Tổ 3 góp 24 + 19 = 43 quyển, nhiều hơn Tổ 2 là 43 − 30 = 13 quyển.', 'Groups 1 and 3 gave 24 + 19 = 43 books, which is 43 − 30 = 13 more than Group 2.', true),
        o('43 quyển', '43 books', '43 quyển là tổng của Tổ 1 và Tổ 3. Con cần trừ đi 30 quyển của Tổ 2.', '43 is Groups 1 and 3 together. Subtract Group 2\'s 30 books to find the difference.'),   // lỗi: mới cộng Tổ 1 và Tổ 3, quên trừ số sách của Tổ 2
        o('73 quyển', '73 books', 'Đề hỏi nhiều hơn Tổ 2 mấy quyển nên phải trừ 30, không cộng thêm 30.', 'To find how many more than Group 2, subtract 30 instead of adding it.'),   // lỗi: cộng cả ba tổ thay vì trừ Tổ 2
        o('11 quyển', '11 books', '24 + 19 = 43, không phải 41. Lấy 43 − 30 = 13 quyển.', '24 + 19 is 43, not 41. Then 43 − 30 = 13 books.')   // lỗi: cộng nhầm 24 + 19
      ], 'Tổng Tổ 1 và Tổ 3 là 24 + 19 = 43 (quyển). Nhiều hơn Tổ 2 là 43 − 30 = 13 (quyển).', 'Groups 1 and 3 total 24 + 19 = 43 books. Difference from Group 2: 43 − 30 = 13 books.',
        booksFig),
      // q20 · từng bước: Trong hộp có 0 viên bi xanh ⇒ không thể lấy được bi xanh.
      q('q20', 'explain', 'm3-chance', 'Hộp chỉ có 5 bi đỏ, lấy 1 viên. Việc lấy được viên bi xanh là sự kiện như thế nào?', 'A box has only 5 red marbles and you pick 1. What kind of event is picking a blue marble?', [
        o('Không thể xảy ra', 'Impossible', 'Trong hộp không có viên bi xanh nào nên không thể lấy ra bi xanh.', 'There are no blue marbles in the box, so picking one is impossible.', true),
        o('Có thể xảy ra', 'Possible', 'Chỉ có thể xảy ra nếu trong hộp có ít nhất 1 viên bi xanh. Ở đây toàn bi đỏ.', 'It would only be possible if there were at least 1 blue marble inside.'),   // lỗi: nghĩ lấy ngẫu nhiên thì màu gì cũng có thể ra
        o('Chắc chắn xảy ra', 'Certain', 'Lấy được bi đỏ mới là chắc chắn xảy ra, còn bi xanh thì không thể xảy ra.', 'Picking a red marble is certain, while picking a blue marble is impossible.'),   // lỗi: nhầm khả năng lấy bi xanh với lấy bi đỏ
        o('Lúc có thể, lúc không thể', 'Sometimes possible, sometimes not', 'Hộp chỉ có 5 viên bi đỏ nên dù lấy bao nhiêu lần cũng không bao giờ ra bi xanh.', 'Since the box only holds red marbles, you can never draw a blue one.')   // lỗi: không căn cứ vào số bi thật có trong hộp
      ], 'Hộp chỉ có 5 viên bi đỏ và không có bi xanh, nên việc lấy được bi xanh không thể xảy ra.', 'The box contains only 5 red marbles and no blue ones, so picking a blue marble is impossible.',
        boxFig)
    ] }
  ];

  KL.mockExams.register({
    id: 'toan3-hk2', course: 'toan3', grade: 3, month: 5, final: true, minutes: 35,
    title: { vi: 'Ôn cuối năm · Toán 3', en: 'End-of-year review · Grade 3 maths' },
    scope: { vi: 'Ôn cả học kỳ 2: Chủ đề 8–15 (Bài 45–75)', en: 'All of semester 2: Topics 8–15 (Lessons 45–75)' },
    intro: [{ vi: 'Đề ôn cả học kỳ 2, giống đề kiểm tra cuối năm. Con nhìn kĩ hình, tính ra giấy nháp rồi mới chọn.', en: 'A review of all of semester 2, like the end-of-year test. Look carefully at the pictures, work it out on paper, then choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
