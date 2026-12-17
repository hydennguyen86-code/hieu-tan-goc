/* ==========================================================================
   Ôn giữa học kỳ 2 — Toán 7 (Kết nối tri thức, Chương VI–VII, Bài 20–28)
   20 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm) · 60 phút.
   Nguồn tham khảo: SGK Toán 7 Tập 2 — Bộ Kết nối tri thức với cuộc sống
   (NXB Giáo dục Việt Nam), Chương VI (Bài 20–23) & Chương VII (Bài 24–28).
   Bản quyền nội dung: 100% câu hỏi và hình SVG tự biên soạn mới cho lô LO-38,
   không sao chép từ đề tháng, đề cuối năm hay bài học trong REPO-GOC.
   ========================================================================== */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;

  function b(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = {
      id: id,
      type: 'mcq',
      kind: kind,
      review: review,
      prompt: b(pVi, pEn),
      options: options,
      explain: b(eVi, eEn)
    };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: b(altVi, altEn) }; }

  function card360(inner, h) {
    return '<svg viewBox="0 0 360 ' + h + '" width="360" height="' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="348" height="' + (h - 12) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
      inner + '</svg>';
  }

  /* Hình 1 (Câu 3): Sơ đồ tỉ lệ pha nước chanh 2 phần nước cốt : 5 phần nước lọc */
  var figLemonade = fig((function () {
    var s = '';
    s += T(180, 30, 'Tỉ lệ pha nước chanh', 'Lemonade mixing ratio', { size: 18, weight: 800, fill: '#0f172a' });
    s += '<rect x="20" y="68" width="54" height="34" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>';
    s += '<rect x="78" y="68" width="54" height="34" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>';
    s += T(240, 91, '2 phần = 60 ml', '', { size: 18, weight: 700, fill: '#a16207' });
    for (var i = 0; i < 5; i++) {
      s += '<rect x="' + (20 + i * 44) + '" y="116" width="40" height="34" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>';
    }
    s += T(294, 139, '5 phần = ?', '', { size: 18, weight: 700, fill: '#0369a1' });
    s += T(180, 178, 'Vàng: nước cốt · Xanh: nước lọc', 'Yellow: juice · Blue: water', { size: 18, fill: '#334155' });
    return card360(s, 214);
  })(), 'Sơ đồ tỉ lệ pha nước chanh: 2 ô vàng ứng với 60 ml nước cốt chanh, 5 ô xanh là lượng nước lọc chưa biết.', 'Lemonade ratio diagram: 2 yellow blocks equal 60 ml lemon juice, 5 blue blocks represent unknown water.');

  /* Hình 2 (Câu 9): Bảng giá trị hai đại lượng tỉ lệ thuận */
  var figDirectTable = fig((function () {
    var s = '';
    s += T(180, 30, 'Bảng giá trị x, y tỉ lệ thuận', 'Direct proportion table', { size: 18, weight: 800, fill: '#0f172a' });
    var x0 = 24, y0 = 66, cw = 78, rh = 42;
    var rows = [['x', '2', '5', '8'], ['y', '6', '15', '?']];
    for (var r = 0; r < 2; r++) {
      for (var c = 0; c < 4; c++) {
        var fill = c === 0 ? '#e0f2fe' : (r === 1 && c === 3 ? '#fef3c7' : '#ffffff');
        s += '<rect x="' + (x0 + c * cw) + '" y="' + (y0 + r * rh) + '" width="' + cw + '" height="' + rh + '" fill="' + fill + '" stroke="#64748b" stroke-width="1.5"/>';
        s += T(x0 + c * cw + cw / 2, y0 + r * rh + 28, rows[r][c], '', {
          size: 19, weight: (c === 0 || (r === 1 && c === 3)) ? 800 : 600,
          fill: (r === 1 && c === 3) ? '#b45309' : '#0f172a'
        });
      }
    }
    s += T(180, 178, 'Tìm số thích hợp thay dấu ?', 'Find the missing value for ?', { size: 18, fill: '#334155' });
    return card360(s, 214);
  })(), 'Bảng hai hàng: x nhận giá trị 2, 5, 8; y tương ứng nhận giá trị 6, 15 và dấu hỏi.', 'Table of two rows: x takes values 2, 5, 8; y takes 6, 15, and a question mark.');

  /* Hình 3 (Câu 11): Sơ đồ quãng đường Cần Thơ – Mỹ Tho */
  var figMotorbike = fig((function () {
    var s = '';
    s += T(180, 30, 'Quãng đường Cần Thơ – Mỹ Tho', 'Can Tho to My Tho route', { size: 18, weight: 800, fill: '#0f172a' });
    s += '<line x1="56" y1="86" x2="304" y2="86" stroke="#0284c7" stroke-width="3.5"/>';
    s += '<circle cx="56" cy="86" r="7" fill="#0284c7"/><circle cx="304" cy="86" r="7" fill="#dc2626"/>';
    s += T(64, 114, 'Cần Thơ', '', { size: 18, weight: 700, fill: '#0369a1' });
    s += T(296, 114, 'Mỹ Tho', '', { size: 18, weight: 700, fill: '#b91c1c' });
    s += '<rect x="26" y="130" width="148" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>';
    s += T(100, 154, '40 km/h → 3 h', '', { size: 18, weight: 700, fill: '#0369a1' });
    s += '<rect x="186" y="130" width="148" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>';
    s += T(260, 154, '60 km/h → ? h', '', { size: 18, weight: 700, fill: '#b45309' });
    s += T(180, 194, 'Cùng một quãng đường cố định', 'Same fixed distance', { size: 18, fill: '#334155' });
    return card360(s, 230);
  })(), 'Sơ đồ quãng đường từ Cần Thơ đến Mỹ Tho: đi 40 km/h mất 3 giờ, hỏi đi 60 km/h mất mấy giờ.', 'Route diagram from Can Tho to My Tho: 40 km/h takes 3 hours; asks travel time at 60 km/h.');

  /* Hình 4 (Câu 19): Hình chữ nhật có chiều dài 2x + 5 và chiều rộng 3x */
  var figRectArea = fig((function () {
    var s = '';
    s += T(180, 30, 'Hình chữ nhật kích thước theo x', 'Rectangle with sides in x', { size: 18, weight: 800, fill: '#0f172a' });
    s += '<rect x="68" y="68" width="190" height="86" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>';
    s += T(163, 118, 'S = ?', '', { size: 20, weight: 800, fill: '#166534' });
    s += T(163, 178, '2x + 5', '', { size: 19, weight: 700, fill: '#0f172a' });
    s += T(292, 118, '3x', '', { size: 19, weight: 700, fill: '#0f172a' });
    s += T(180, 208, 'Điều kiện: x > 0', 'Condition: x > 0', { size: 18, fill: '#334155' });
    return card360(s, 244);
  })(), 'Hình chữ nhật màu xanh lá có chiều dài 2x + 5, chiều rộng 3x, bên trong ghi S = ?.', 'Green rectangle with length 2x + 5, width 3x, and S = ? inside.');

  var groups = [
    /* ══════════════════════════════════════════════════════════════════
       NHÓM 1: TỈ LỆ THỨC, DÃY TỈ SỐ BẰNG NHAU (6 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: b('Phần 1 · Tỉ lệ thức và dãy tỉ số bằng nhau', 'Part 1 · Proportions and equal ratios'),
      recap: [
        b('Nếu a/b = c/d (b, d ≠ 0) thì tích chéo bằng nhau: a · d = b · c.', 'If a/b = c/d (b, d ≠ 0), cross products are equal: a · d = b · c.'),
        b('Dãy tỉ số bằng nhau: a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d) khi mẫu khác 0.', 'Equal ratios: a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d) when denominators are nonzero.')
      ],
      items: [
        q('t7g2-1', 'explain', 'm7-proportion',
          'Từ đẳng thức 3 · 8 = 4 · 6, tỉ lệ thức nào dưới đây đúng?',
          'From 3 · 8 = 4 · 6, which proportion is correct?',
          [
            o('3/4 = 6/8', '3/4 = 6/8', 'Kiểm tra tích chéo: 3 · 8 = 24 và 4 · 6 = 24 nên tỉ lệ thức đúng.', 'Cross-check: 3 · 8 = 24 and 4 · 6 = 24, so this proportion holds.', true),
            o('3/8 = 4/6', '3/8 = 4/6', 'Con thử nhân chéo: 3 · 6 = 18 khác 8 · 4 = 32.', 'Cross-multiply: 3 · 6 = 18, which is not 8 · 4 = 32.'),
            o('3/6 = 8/4', '3/6 = 8/4', 'Nhân chéo được 3 · 4 = 12 khác 6 · 8 = 48 con nhé.', 'Cross-multiplying gives 3 · 4 = 12, not 6 · 8 = 48.'),
            o('4/8 = 6/3', '4/8 = 6/3', 'Ở đây 4 · 3 = 12 khác 8 · 6 = 48 nên không lập thành tỉ lệ thức.', 'Here 4 · 3 = 12 ≠ 8 · 6 = 48, so it is not a proportion.')
          ],
          'Muốn kiểm tra tỉ lệ thức a/b = c/d, con nhân chéo a · d và b · c xem có bằng nhau không.',
          'To verify a/b = c/d, check whether the cross products a · d and b · c match.'
        ),
        q('t7g2-2', 'compute', 'm7-proportion',
          'Tìm số x thoả mãn tỉ lệ thức x/10 = 3/5.',
          'Find x satisfying the proportion x/10 = 3/5.',
          [
            o('x = 6', 'x = 6', 'Từ x/10 = 3/5 suy ra x = (10 · 3) : 5 = 6.', 'From x/10 = 3/5 we get x = (10 · 3) / 5 = 6.', true),
            o('x = 15', 'x = 15', 'Con lấy 5 · 3 mà chưa chia cho 5 theo tích chéo 5x = 10 · 3.', 'You multiplied 5 · 3 instead of computing (10 · 3) / 5.'),
            o('x = 2', 'x = 2', 'Con mới tính 10 : 5 = 2 mà quên nhân thêm với 3 ở tử.', 'You computed 10 / 5 = 2 and forgot to multiply by 3.'),
            o('x = 8', 'x = 8', 'Tỉ lệ thức dùng tích chéo, không cộng trừ 10 − 5 + 3 con nhé.', 'Proportions use cross multiplication, not adding or subtracting terms.')
          ],
          'Từ x/10 = 3/5 suy ra 5x = 10 · 3 = 30, do đó x = 6.',
          'From x/10 = 3/5 we get 5x = 30, so x = 6.'
        ),
        q('t7g2-3', 'real-world', 'm7-proportion',
          'Con pha nước chanh theo tỉ lệ 2 phần nước cốt : 5 phần nước lọc. Dùng 60 ml nước cốt thì cần bao nhiêu ml nước lọc?',
          'Lemonade is mixed at 2 parts juice to 5 parts water. With 60 ml of juice, how much water is needed?',
          [
            o('150 ml', '150 ml', '1 phần bằng 60 : 2 = 30 ml, nên 5 phần nước lọc là 150 ml.', '1 part equals 60 / 2 = 30 ml, so 5 parts of water is 150 ml.', true),
            o('120 ml', '120 ml', 'Con nhân 60 · 2 = 120, chưa chia cho 2 phần nước cốt.', 'You multiplied 60 · 2 instead of finding 1 part first.'),
            o('24 ml', '24 ml', 'Con đảo ngược tỉ lệ thành 60 · 2 : 5 = 24, làm nước lọc ít hơn nước cốt.', 'You inverted the ratio to 60 · 2 / 5 = 24.'),
            o('300 ml', '300 ml', 'Con lấy 60 · 5 = 300 mà quên chia cho 2 phần nước cốt.', 'You computed 60 · 5 = 300 and forgot to divide by 2.')
          ],
          'Gọi y là lượng nước lọc: 60/y = 2/5, suy ra y = (60 · 5) : 2 = 150 ml.',
          'Let y be the water volume: 60/y = 2/5, giving y = (60 · 5) / 2 = 150 ml.',
          figLemonade
        ),
        q('t7g2-4', 'find-error', 'm7-proportion',
          'Tìm x, y biết x/4 = y/7 và y − x = 12. Bạn Nam viết: (y − x)/(7 + 4) = 12/11. Bạn Nam sai ở đâu?',
          'Find x, y given x/4 = y/7 and y − x = 12. Nam wrote (y − x)/(7 + 4) = 12/11. What is Nam\'s error?',
          [
            o('Mẫu phải trừ tương ứng: 7 − 4 = 3', 'Denominators must subtract: 7 − 4 = 3', 'Khi lấy y − x ở tử thì mẫu cũng phải là 7 − 4 = 3, cho tỉ số bằng 4.', 'Subtracting y − x on top requires 7 − 4 = 3 below, giving ratio 4.', true),
            o('Phải đổi tử thành tổng x + y trước', 'Must change the numerator to x + y first', 'Đề cho y − x = 12 nên dùng hiệu hoàn toàn đúng, chỉ cần mẫu cũng trừ.', 'Using the difference y − x = 12 is valid as long as denominators subtract too.'),
            o('Không được viết y đứng trước x khi trừ', 'Cannot put y before x when subtracting', 'Ta có y/7 = x/4 nên viết (y − x)/(7 − 4) hoàn toàn đúng thứ tự.', 'Since y/7 = x/4, writing (y − x)/(7 − 4) keeps the right order.'),
            o('Bạn Nam áp dụng đúng, không có lỗi sai', 'Nam applied it right with no error', 'Tử trừ nhau mà mẫu lại cộng nhau sẽ làm sai giá trị tỉ số chung.', 'Adding denominators while subtracting numerators breaks equality.')
          ],
          'Theo tính chất dãy tỉ số bằng nhau: x/4 = y/7 = (y − x)/(7 − 4) = 12/3 = 4.',
          'By equal ratios: x/4 = y/7 = (y − x)/(7 − 4) = 12/3 = 4.'
        ),
        q('t7g2-5', 'compute', 'm7-proportion',
          'Biết x/2 = y/5 và x + y = 28. Giá trị của x và y lần lượt là bao nhiêu?',
          'Given x/2 = y/5 and x + y = 28, what are the values of x and y?',
          [
            o('x = 8; y = 20', 'x = 8; y = 20', 'Tỉ số chung là 28 : (2 + 5) = 4, nên x = 8 và y = 20.', 'Common ratio is 28 / (2 + 5) = 4, so x = 8 and y = 20.', true),
            o('x = 20; y = 8', 'x = 20; y = 8', 'Con đổi nhầm x và y; x ứng với 2 phần nên x phải nhỏ hơn y.', 'You swapped x and y; x matches 2 parts so x must be smaller.'),
            o('x = 4; y = 10', 'x = 4; y = 10', 'Tổng 4 + 10 = 14, mới bằng một nửa tổng 28 con nhé.', 'The sum 4 + 10 = 14 is only half of 28.'),
            o('x = 14; y = 14', 'x = 14; y = 14', 'Con chia đôi 28 nhưng x và y tỉ lệ 2 : 5 chứ không bằng nhau.', 'You split 28 equally, but x and y are in the ratio 2 : 5.')
          ],
          'Áp dụng dãy tỉ số bằng nhau: x/2 = y/5 = (x + y)/(2 + 5) = 28/7 = 4, suy ra x = 8, y = 20.',
          'Using equal ratios: x/2 = y/5 = 28/7 = 4, so x = 8 and y = 20.'
        ),
        q('t7g2-6', 'real-world', 'm7-proportion',
          'Hai vườn bưởi ở Bến Tre thu hoạch chênh nhau 45 kg, sản lượng tỉ lệ với 7 và 4. Vườn nhiều hơn thu được bao nhiêu kg?',
          'Two pomelo orchards in Ben Tre differ by 45 kg, with yields in ratio 7 : 4. How many kg did the larger orchard yield?',
          [
            o('105 kg', '105 kg', 'Hiệu số phần là 7 − 4 = 3; 1 phần là 15 kg; 7 phần là 105 kg.', 'Difference is 7 − 4 = 3 parts; 1 part is 15 kg; 7 parts is 105 kg.', true),
            o('60 kg', '60 kg', '60 kg là sản lượng vườn ít hơn (4 · 15); đề hỏi vườn nhiều hơn con nhé.', '60 kg is the smaller orchard (4 · 15); the question asks for the larger one.'),
            o('165 kg', '165 kg', '165 kg là tổng sản lượng cả hai vườn (105 + 60), không phải một vườn.', '165 kg is the combined total of both orchards, not one orchard.'),
            o('315 kg', '315 kg', 'Con nhân 45 · 7 mà quên chia cho hiệu số phần 7 − 4 = 3.', 'You multiplied 45 · 7 and forgot to divide by 7 − 4 = 3.')
          ],
          'Gọi a, b là sản lượng hai vườn: a/7 = b/4 = (a − b)/(7 − 4) = 45/3 = 15, nên a = 7 · 15 = 105 kg.',
          'Let a, b be the yields: a/7 = b/4 = 45/3 = 15, so a = 7 · 15 = 105 kg.'
        )
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       NHÓM 2: ĐẠI LƯỢNG TỈ LỆ THUẬN, TỈ LỆ NGHỊCH (6 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: b('Phần 2 · Đại lượng tỉ lệ thuận và tỉ lệ nghịch', 'Part 2 · Direct and inverse proportionality'),
      recap: [
        b('Tỉ lệ thuận: y = k · x (k ≠ 0), thương y/x luôn không đổi bằng k.', 'Direct proportion: y = k · x (k ≠ 0), so the ratio y/x stays constant at k.'),
        b('Tỉ lệ nghịch: y = a/x (a ≠ 0), tích x · y luôn không đổi bằng a.', 'Inverse proportion: y = a/x (a ≠ 0), so the product x · y stays constant at a.')
      ],
      items: [
        q('t7g2-7', 'explain', 'm7-proportional',
          'Đại lượng y tỉ lệ thuận với x theo hệ số tỉ lệ k = 4. Công thức liên hệ đúng là gì?',
          'Quantity y is directly proportional to x with constant k = 4. Which formula is correct?',
          [
            o('y = 4x', 'y = 4x', 'Theo định nghĩa, y tỉ lệ thuận với x theo hệ số k thì y = kx.', 'By definition, y directly proportional to x with constant k means y = kx.', true),
            o('y = 4/x', 'y = 4/x', 'Đây là công thức đại lượng tỉ lệ nghịch, không phải tỉ lệ thuận.', 'That is the formula for inverse proportionality, not direct.'),
            o('x = 4y', 'x = 4y', 'Nếu x = 4y thì y = (1/4)x, hệ số tỉ lệ của y đối với x là 1/4.', 'If x = 4y then y = (1/4)x, giving constant 1/4 instead of 4.'),
            o('y = x + 4', 'y = x + 4', 'Cộng thêm hằng số không tạo ra hai đại lượng tỉ lệ thuận.', 'Adding a constant does not represent direct proportionality.')
          ],
          'Nếu y tỉ lệ thuận với x theo hệ số k = 4 thì y = 4x.',
          'If y is directly proportional to x with k = 4, then y = 4x.'
        ),
        q('t7g2-8', 'compute', 'm7-proportional',
          'Biết y tỉ lệ nghịch với x theo công thức y = 36/x. Khi x = 9 thì giá trị của y bằng bao nhiêu?',
          'Given y is inversely proportional to x by y = 36/x, what is y when x = 9?',
          [
            o('4', '4', 'Thay x = 9 vào công thức ta được y = 36 : 9 = 4.', 'Substituting x = 9 gives y = 36 / 9 = 4.', true),
            o('324', '324', 'Con đã nhân 36 · 9 thay vì chia 36 cho 9.', 'You multiplied 36 · 9 instead of dividing 36 by 9.'),
            o('27', '27', 'Con lấy 36 − 9; công thức là phép chia 36/x con nhé.', 'You subtracted 36 − 9; the formula uses division 36/x.'),
            o('1/4', '1/4', 'Con đã đảo ngược phép chia thành 9/36 = 1/4.', 'You reversed the division to 9/36 = 1/4.')
          ],
          'Thay x = 9 vào y = 36/x ta được y = 36/9 = 4.',
          'Substituting x = 9 into y = 36/x gives y = 36/9 = 4.'
        ),
        q('t7g2-9', 'compute', 'm7-proportional',
          'Quan sát bảng giá trị của hai đại lượng x và y tỉ lệ thuận. Số thích hợp điền vào ô ? là bao nhiêu?',
          'Look at the table for directly proportional quantities x and y. What number goes in the ? cell?',
          [
            o('24', '24', 'Hệ số tỉ lệ k = 6/2 = 3, nên khi x = 8 thì y = 3 · 8 = 24.', 'Constant k = 6/2 = 3, so when x = 8, y = 3 · 8 = 24.', true),
            o('18', '18', 'Con cộng thêm 3 vào 15 là chưa đúng; phải nhân x = 8 với k = 3.', 'Adding 3 to 15 is wrong; multiply x = 8 by k = 3.'),
            o('21', '21', 'Khi x tăng thêm 3 (từ 5 lên 8), y tăng thêm 3 · 3 = 9, nên 15 + 9 = 24.', 'When x rises by 3 (from 5 to 8), y rises by 9, giving 24.'),
            o('30', '30', 'Nếu y = 30 thì 30/8 khác hệ số tỉ lệ 6/2 = 3 con nhé.', 'If y = 30, then 30/8 does not match the constant ratio 6/2 = 3.')
          ],
          'Vì y tỉ lệ thuận với x nên k = 6/2 = 15/5 = 3; suy ra với x = 8 thì y = 3 · 8 = 24.',
          'Since y is directly proportional to x, k = 6/2 = 3; for x = 8, y = 3 · 8 = 24.',
          figDirectTable
        ),
        q('t7g2-10', 'real-world', 'm7-proportional',
          'Mua 4 quyển vở cùng loại ở nhà sách hết 32 000 đồng. Nếu con mua 7 quyển vở đó thì hết bao nhiêu tiền?',
          'Buying 4 identical notebooks costs 32,000 VND. How much do 7 of the same notebooks cost?',
          [
            o('56 000 đồng', '56,000 VND', 'Mỗi quyển giá 8 000 đồng, nên 7 quyển hết 56 000 đồng.', 'Each notebook costs 8,000 VND, so 7 cost 56,000 VND.', true),
            o('48 000 đồng', '48,000 VND', '48 000 đồng là tiền của 6 quyển vở, còn thiếu 1 quyển con nhé.', '48,000 VND is the price of 6 notebooks, one short of 7.'),
            o('64 000 đồng', '64,000 VND', '64 000 đồng là tiền của 8 quyển vở (gấp đôi 4 quyển).', '64,000 VND is for 8 notebooks, one more than 7.'),
            o('224 000 đồng', '224,000 VND', 'Con nhân 32 000 · 7 mà quên chia cho 4 quyển trước.', 'You multiplied 32,000 · 7 without dividing by 4 first.')
          ],
          'Số tiền tỉ lệ thuận với số quyển vở: giá 1 quyển là 32 000 : 4 = 8 000 đồng; 7 quyển là 56 000 đồng.',
          'Cost is directly proportional to quantity: 32,000 / 4 = 8,000 VND each; 7 cost 56,000 VND.'
        ),
        q('t7g2-11', 'real-world', 'm7-proportional',
          'Xe máy đi từ Cần Thơ về Mỹ Tho với vận tốc 40 km/h mất 3 giờ. Nếu đi với vận tốc 60 km/h thì mất mấy giờ?',
          'A motorbike rides from Can Tho to My Tho at 40 km/h in 3 hours. How long does it take at 60 km/h?',
          [
            o('2 giờ', '2 hours', 'Quãng đường dài 40 · 3 = 120 km, nên đi 60 km/h mất 2 giờ.', 'Distance is 40 · 3 = 120 km, so at 60 km/h it takes 2 hours.', true),
            o('4,5 giờ', '4.5 hours', 'Con tính nhầm như tỉ lệ thuận; đi nhanh hơn thì thời gian phải ngắn lại.', 'You used direct proportion; going faster must reduce travel time.'),
            o('1,5 giờ', '1.5 hours', 'Kiểm tra tích: 60 · 1,5 = 90 km, chưa đủ quãng đường 120 km.', 'Check the product: 60 · 1.5 = 90 km, less than 120 km.'),
            o('3 giờ', '3 hours', 'Vận tốc tăng từ 40 lên 60 km/h nên thời gian không thể giữ nguyên 3 giờ.', 'Speed increased from 40 to 60 km/h, so time cannot stay 3 hours.')
          ],
          'Trên cùng quãng đường, vận tốc và thời gian tỉ lệ nghịch: t = (40 · 3) : 60 = 2 giờ.',
          'For a fixed distance, speed and time are inversely proportional: t = (40 · 3) / 60 = 2 hours.',
          figMotorbike
        ),
        q('t7g2-12', 'real-world', 'm7-proportional',
          'Một tổ 8 công nhân ở Lâm Đồng hái xong đồi chè trong 6 ngày. Muốn xong trong 4 ngày cần thêm mấy công nhân (năng suất như nhau)?',
          '8 workers in Lam Dong pick a tea hill in 6 days. How many more workers are needed to finish in 4 days (same rate)?',
          [
            o('4 công nhân', '4 workers', 'Cần tất cả 8 · 6 : 4 = 12 người, vậy phải thêm 12 − 8 = 4 người.', 'Total needed is 8 · 6 / 4 = 12 workers, so 12 − 8 = 4 more.', true),
            o('12 công nhân', '12 workers', '12 là tổng số công nhân cần có; đề hỏi cần thêm bao nhiêu người con nhé.', '12 is the total workers needed; the question asks how many more to add.'),
            o('2 công nhân', '2 workers', 'Nếu chỉ thêm 2 thành 10 người thì 10 · 4 = 40 công, chưa đủ 48 công.', 'With 10 workers, 10 · 4 = 40 worker-days, short of 48.'),
            o('6 công nhân', '6 workers', 'Thêm 6 thành 14 người thì 14 · 4 = 56 công, nhiều hơn mức cần thiết.', 'Adding 6 gives 14 workers, and 14 · 4 = 56 exceeds 48 worker-days.')
          ],
          'Số công nhân và số ngày tỉ lệ nghịch: tổng cần 8 · 6 : 4 = 12 người, nên cần thêm 12 − 8 = 4 người.',
          'Workers and days are inversely proportional: total = 48 / 4 = 12 workers, so 4 more are needed.'
        )
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       NHÓM 3: BIỂU THỨC ĐẠI SỐ, ĐA THỨC MỘT BIẾN VÀ CÁC PHÉP TÍNH (8 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: b('Phần 3 · Biểu thức đại số và đa thức một biến', 'Part 3 · Algebraic expressions and polynomials'),
      recap: [
        b('Bậc của đa thức thu gọn (khác 0) là số mũ lớn nhất của biến; nghiệm là giá trị x làm P(x) = 0.', 'Polynomial degree is the highest exponent of x; a root is a value x where P(x) = 0.'),
        b('Khi bỏ dấu ngoặc có dấu "−" phía trước, phải đổi dấu mọi hạng tử bên trong ngoặc.', 'When removing parentheses after a minus sign, flip the sign of every term inside.')
      ],
      items: [
        q('t7g2-13', 'explain', 'm7-algebraic-expressions',
          'Biểu thức đại số biểu thị chu vi hình chữ nhật có chiều dài a và chiều rộng b là gì?',
          'Which algebraic expression represents the perimeter of a rectangle with length a and width b?',
          [
            o('2(a + b)', '2(a + b)', 'Chu vi hình chữ nhật bằng 2 lần tổng chiều dài và chiều rộng.', 'Rectangle perimeter is twice the sum of length and width.', true),
            o('a · b', 'a · b', 'a · b là diện tích hình chữ nhật, không phải chu vi con nhé.', 'a · b is the area of the rectangle, not the perimeter.'),
            o('a + b', 'a + b', 'a + b mới là nửa chu vi (một dài cộng một rộng).', 'a + b is only the semi-perimeter (one length plus one width).'),
            o('2a + b', '2a + b', 'Thiếu một cạnh chiều rộng b; cả dài và rộng đều phải nhân 2.', 'Missing one width b; both length and width must be doubled.')
          ],
          'Hình chữ nhật có 2 cạnh dài a và 2 cạnh rộng b nên chu vi là 2(a + b).',
          'A rectangle has two sides a and two sides b, so perimeter is 2(a + b).'
        ),
        q('t7g2-14', 'explain', 'm7-polynomial',
          'Bậc của đa thức P(x) = 3x² − 7x⁴ + 5x − 1 là bao nhiêu?',
          'What is the degree of the polynomial P(x) = 3x² − 7x⁴ + 5x − 1?',
          [
            o('4', '4', 'Hạng tử −7x⁴ có số mũ lớn nhất là 4, nên bậc của P(x) là 4.', 'The term −7x⁴ has the highest exponent 4, so the degree is 4.', true),
            o('2', '2', 'Con nhìn số mũ hạng tử đầu (3x²) mà chưa tìm số mũ lớn nhất.', 'You checked the first term (3x²) without scanning for the highest exponent.'),
            o('−7', '−7', '−7 là hệ số cao nhất, còn bậc của đa thức là số mũ 4 con nhé.', '−7 is the leading coefficient, while the degree is the exponent 4.'),
            o('7', '7', 'Bậc là số mũ lớn nhất của biến (4), không phải tổng các số mũ.', 'Degree is the highest exponent (4), not the sum of exponents.')
          ],
          'Đa thức P(x) đã thu gọn có số mũ lớn nhất của x là 4 (tại −7x⁴) nên bậc bằng 4.',
          'The simplified polynomial P(x) has highest exponent 4 (in −7x⁴), so its degree is 4.'
        ),
        q('t7g2-15', 'explain', 'm7-polynomial',
          'Hệ số tự do của đa thức Q(x) = 5x³ − 2x + 9 là số nào?',
          'What is the constant term of the polynomial Q(x) = 5x³ − 2x + 9?',
          [
            o('9', '9', '9 là hạng tử bậc 0 (không chứa biến x) nên là hệ số tự do.', '9 is the degree-0 term (without x), so it is the constant term.', true),
            o('5', '5', '5 là hệ số cao nhất (hệ số của x³), không phải hệ số tự do.', '5 is the leading coefficient (of x³), not the constant term.'),
            o('−2', '−2', '−2 là hệ số của hạng tử bậc 1 (x), không phải hệ số tự do.', '−2 is the coefficient of x, not the constant term.'),
            o('3', '3', '3 là bậc của đa thức Q(x), không phải hệ số tự do con nhé.', '3 is the degree of Q(x), not the constant term.')
          ],
          'Hệ số tự do là hệ số của hạng tử bậc 0 (không chứa x), ở đây là 9.',
          'The constant term is the coefficient of the x⁰ term, which is 9 here.'
        ),
        q('t7g2-16', 'compute', 'm7-polynomial',
          'Số nào dưới đây là nghiệm của đa thức H(x) = 3x − 12?',
          'Which number below is a root of the polynomial H(x) = 3x − 12?',
          [
            o('x = 4', 'x = 4', 'Thay x = 4 ta được H(4) = 3 · 4 − 12 = 0.', 'Plugging in x = 4 gives H(4) = 3 · 4 − 12 = 0.', true),
            o('x = −4', 'x = −4', 'Thay x = −4 được H(−4) = −12 − 12 = −24 ≠ 0.', 'Plugging in x = −4 gives H(−4) = −24 ≠ 0.'),
            o('x = 9', 'x = 9', 'Con lấy 12 − 3 = 9; phải chia 12 cho 3 để tìm x con nhé.', 'You did 12 − 3 = 9; divide 12 by 3 to solve 3x = 12.'),
            o('x = 12', 'x = 12', 'Thay x = 12 được H(12) = 36 − 12 = 24 ≠ 0.', 'Plugging in x = 12 gives H(12) = 24 ≠ 0.')
          ],
          'Giải H(x) = 0 ta có 3x − 12 = 0, suy ra 3x = 12 và x = 4.',
          'Solving H(x) = 0 gives 3x − 12 = 0, so 3x = 12 and x = 4.'
        ),
        q('t7g2-17', 'compute', 'm7-algebraic-expressions',
          'Giá trị của biểu thức 2x² − 3y + 1 tại x = −2 và y = 3 là bao nhiêu?',
          'What is the value of 2x² − 3y + 1 at x = −2 and y = 3?',
          [
            o('0', '0', 'Thay số: 2 · (−2)² − 3 · 3 + 1 = 2 · 4 − 9 + 1 = 0.', 'Substituting: 2 · (−2)² − 3 · 3 + 1 = 8 − 9 + 1 = 0.', true),
            o('−16', '−16', 'Con tính nhầm (−2)² thành −4; bình phương số âm luôn dương bằng 4.', 'You evaluated (−2)² as −4; squaring a negative number gives +4.'),
            o('18', '18', 'Con cộng +3 · 3 thay vì trừ −3 · 3 ở hạng tử giữa.', 'You added 3 · 3 instead of subtracting 3 · 3.'),
            o('2', '2', 'Kiểm tra lại: 8 − 9 = −1, cộng thêm 1 bằng 0 chứ không phải 2.', 'Recheck: 8 − 9 = −1, plus 1 equals 0, not 2.')
          ],
          'Thay x = −2, y = 3: 2 · (−2)² − 3 · 3 + 1 = 2 · 4 − 9 + 1 = 8 − 9 + 1 = 0.',
          'At x = −2, y = 3: 2 · (−2)² − 3 · 3 + 1 = 8 − 9 + 1 = 0.'
        ),
        q('t7g2-18', 'find-error', 'm7-polynomial-operations',
          'Bạn Lan tính: (3x² − 4x + 2) − (x² − 2x + 5) = 2x² − 6x + 7. Bạn Lan mắc lỗi sai nào?',
          'Lan computed (3x² − 4x + 2) − (x² − 2x + 5) = 2x² − 6x + 7. What mistake did Lan make?',
          [
            o('Quên đổi dấu −2x và +5 khi bỏ ngoặc sau dấu trừ', 'Forgot to flip signs of −2x and +5 after minus', 'Phải đổi thành −x² + 2x − 5, kết quả đúng là 2x² − 2x − 3.', 'Flipping signs gives −x² + 2x − 5, so the answer is 2x² − 2x − 3.', true),
            o('Trừ nhầm hệ số của hai hạng tử bậc hai 3x² − x²', 'Subtracted the quadratic terms 3x² − x² wrong', '3x² − x² = 2x² là hạng tử duy nhất bạn Lan tính đúng.', '3x² − x² = 2x² is actually the one term Lan got right.'),
            o('Không thể trừ hai đa thức có cùng bậc hai', 'Cannot subtract two degree-two polynomials', 'Hai đa thức bất kỳ đều trừ được bằng cách nhóm hạng tử đồng dạng.', 'Any two polynomials can be subtracted by grouping like terms.'),
            o('Bạn Lan tính hoàn toàn đúng không sai chỗ nào', 'Lan computed every term completely right', 'Kiểm tra hạng tử tự do: 2 − 5 = −3 chứ không phải +7 con nhé.', 'Check the constant term: 2 − 5 = −3, not +7.')
          ],
          'Bỏ ngoặc sau dấu trừ: 3x² − 4x + 2 − x² + 2x − 5 = 2x² − 2x − 3.',
          'Removing parentheses: 3x² − 4x + 2 − x² + 2x − 5 = 2x² − 2x − 3.'
        ),
        q('t7g2-19', 'compute', 'm7-polynomial-operations',
          'Hình chữ nhật có chiều dài 2x + 5 và chiều rộng 3x (x > 0). Đa thức biểu thị diện tích hình chữ nhật là gì?',
          'A rectangle has length 2x + 5 and width 3x (x > 0). Which polynomial represents its area?',
          [
            o('6x² + 15x', '6x² + 15x', 'Nhân chiều rộng với chiều dài: 3x(2x + 5) = 6x² + 15x.', 'Multiply width by length: 3x(2x + 5) = 6x² + 15x.', true),
            o('6x² + 5', '6x² + 5', 'Con quên nhân 3x với hạng tử 5 bên trong ngoặc.', 'You forgot to multiply 3x by 5 inside the parentheses.'),
            o('5x² + 15x', '5x² + 15x', 'Con cộng 3 + 2 = 5 thay vì nhân 3 · 2 = 6.', 'You added 3 + 2 = 5 instead of multiplying 3 · 2 = 6.'),
            o('6x + 15x', '6x + 15x', 'Nhân x với x phải ra x², nên 3x · 2x = 6x² con nhé.', 'Multiplying x by x gives x², so 3x · 2x = 6x².')
          ],
          'Diện tích bằng chiều rộng nhân chiều dài: 3x(2x + 5) = 6x² + 15x.',
          'Area equals width times length: 3x(2x + 5) = 6x² + 15x.',
          figRectArea
        ),
        q('t7g2-20', 'compute', 'm7-polynomial-division',
          'Thương của phép chia đa thức (8x³ − 12x² + 4x) : (4x) với x ≠ 0 là đa thức nào?',
          'What is the quotient of (8x³ − 12x² + 4x) : (4x) for x ≠ 0?',
          [
            o('2x² − 3x + 1', '2x² − 3x + 1', 'Chia từng hạng tử cho 4x ta được 2x² − 3x + 1.', 'Dividing each term by 4x gives 2x² − 3x + 1.', true),
            o('2x² − 3x', '2x² − 3x', 'Con quên hạng tử cuối: 4x : 4x = 1 chứ không phải 0.', 'You dropped the last term: 4x / 4x = 1, not 0.'),
            o('4x² − 8x + 1', '4x² − 8x + 1', 'Con trừ hệ số (8 − 4, 12 − 4) thay vì chia cho 4.', 'You subtracted coefficients by 4 instead of dividing by 4.'),
            o('2x³ − 3x² + x', '2x³ − 3x² + x', 'Con chia hệ số cho 4 nhưng quên giảm số mũ của x đi 1.', 'You divided coefficients by 4 but forgot to subtract 1 from each exponent.')
          ],
          'Chia từng hạng tử cho 4x: 8x³/(4x) − 12x²/(4x) + 4x/(4x) = 2x² − 3x + 1.',
          'Divide each term by 4x: 2x² − 3x + 1.'
        )
      ]
    }
  ];

  var written = [
    {
      id: 'tl1',
      points: 1,
      review: 'm7-proportion',
      prompt: b(
        '**Bài 1** (1 điểm). Ba hợp tác xã ở Đắk Lắk quyên góp được tất cả 240 kg cà phê tặng vùng lũ. Số ki-lô-gam cà phê của ba hợp tác xã tỉ lệ với 2; 3; 5. Tính số ki-lô-gam cà phê mỗi hợp tác xã đã góp.',
        '**Problem 1** (1 pt). Three cooperatives in Dak Lak donated a total of 240 kg of coffee in the ratio 2 : 3 : 5. Find how many kg of coffee each cooperative donated.'
      ),
      solution: b(
        '• Gọi số cà phê ba hợp tác xã góp lần lượt là a, b, c (kg; a, b, c > 0). Theo đề ta có a/2 = b/3 = c/5 và a + b + c = 240 (0,25 điểm)\n' +
        '• Áp dụng tính chất dãy tỉ số bằng nhau: a/2 = b/3 = c/5 = (a + b + c)/(2 + 3 + 5) = 240/10 = 24 (0,25 điểm)\n' +
        '• Suy ra a = 2 · 24 = 48; b = 3 · 24 = 72; c = 5 · 24 = 120 (0,25 điểm)\n' +
        '• Kết luận: ba hợp tác xã lần lượt góp 48 kg, 72 kg và 120 kg cà phê. Kiểm tra: 48 + 72 + 120 = 240 kg (0,25 điểm)',
        '• Let a, b, c (kg, positive) be the three donations. Then a/2 = b/3 = c/5 and a + b + c = 240 (0.25 pts)\n' +
        '• By equal ratios: a/2 = b/3 = c/5 = (a + b + c)/(2 + 3 + 5) = 240/10 = 24 (0.25 pts)\n' +
        '• Hence a = 48, b = 72, and c = 120 (0.25 pts)\n' +
        '• Conclusion: the three cooperatives donated 48 kg, 72 kg, and 120 kg of coffee. Check: 48 + 72 + 120 = 240 kg (0.25 pts)'
      )
    },
    {
      id: 'tl2',
      points: 1,
      review: 'm7-polynomial-operations',
      prompt: b(
        '**Bài 2** (1 điểm). Cho hai đa thức A(x) = x(2x − 3) + 5 và B(x) = 2x² − 5x + 11.\na) Rút gọn A(x) rồi tính M(x) = A(x) − B(x).\nb) Tìm nghiệm của đa thức M(x).',
        '**Problem 2** (1 pt). Given A(x) = x(2x − 3) + 5 and B(x) = 2x² − 5x + 11.\na) Expand A(x) and compute M(x) = A(x) − B(x).\nb) Find the root of M(x).'
      ),
      solution: b(
        '• a) Nhân đơn thức với đa thức: A(x) = 2x² − 3x + 5 (0,25 điểm)\n' +
        '• Tính M(x) = (2x² − 3x + 5) − (2x² − 5x + 11) = 2x² − 3x + 5 − 2x² + 5x − 11 = 2x − 6 (0,25 điểm)\n' +
        '• b) Đặt M(x) = 0 ta được 2x − 6 = 0 ⇒ 2x = 6 ⇒ x = 3 (0,25 điểm)\n' +
        '• Kết luận: M(x) = 2x − 6 có nghiệm là x = 3. Kiểm tra: M(3) = 2 · 3 − 6 = 0 (0,25 điểm)',
        '• a) Expand A(x): A(x) = 2x² − 3x + 5 (0.25 pts)\n' +
        '• Compute M(x) = (2x² − 3x + 5) − (2x² − 5x + 11) = 2x − 6 (0.25 pts)\n' +
        '• b) Set M(x) = 0: 2x − 6 = 0 ⇒ 2x = 6 ⇒ x = 3 (0.25 pts)\n' +
        '• Conclusion: M(x) = 2x − 6 has root x = 3. Check: M(3) = 0 (0.25 pts)'
      )
    },
    {
      id: 'tl3',
      points: 1,
      review: 'm7-polynomial-division',
      prompt: b(
        '**Bài 3** (1 điểm). Thực hiện phép chia đa thức (2x³ − 5x² + 4x − 1) : (x − 1) rồi kiểm tra lại kết quả bằng phép nhân.',
        '**Problem 3** (1 pt). Perform the polynomial division (2x³ − 5x² + 4x − 1) : (x − 1) and verify the result by multiplication.'
      ),
      solution: b(
        '• Bước 1: 2x³ : x = 2x². Nhân 2x²(x − 1) = 2x³ − 2x². Trừ đi còn −3x² + 4x − 1 (0,25 điểm)\n' +
        '• Bước 2: (−3x²) : x = −3x. Nhân −3x(x − 1) = −3x² + 3x. Trừ đi còn x − 1 (0,25 điểm)\n' +
        '• Bước 3: x : x = 1. Nhân 1 · (x − 1) = x − 1. Trừ đi dư 0. Vậy thương là 2x² − 3x + 1 (0,25 điểm)\n' +
        '• Kiểm tra: (x − 1)(2x² − 3x + 1) = 2x³ − 3x² + x − 2x² + 3x − 1 = 2x³ − 5x² + 4x − 1 (0,25 điểm)',
        '• Step 1: 2x³ / x = 2x². Subtract 2x²(x − 1) = 2x³ − 2x² to get −3x² + 4x − 1 (0.25 pts)\n' +
        '• Step 2: (−3x²) / x = −3x. Subtract −3x(x − 1) = −3x² + 3x to get x − 1 (0.25 pts)\n' +
        '• Step 3: x / x = 1. Subtract 1(x − 1) to get remainder 0. Quotient is 2x² − 3x + 1 (0.25 pts)\n' +
        '• Check: (x − 1)(2x² − 3x + 1) = 2x³ − 5x² + 4x − 1 (0.25 pts)'
      )
    }
  ];

  KL.mockExams.register({
    id: 'toan7-ghk2',
    course: 'toan7',
    grade: 7,
    month: 3,
    final: 'mid',
    minutes: 60,
    title: b('Ôn giữa học kỳ 2 · Toán 7', 'Mid-semester 2 review · Grade 7 Math'),
    scope: b('Nửa đầu học kỳ 2: Chương VI–VII (Bài 20–28)', 'First half of Semester 2: Chapters VI–VII (Lessons 20–28)'),
    intro: [
      b(
        'Đề ôn giữa học kỳ 2 Toán 7 gồm 20 câu trắc nghiệm (7 điểm) và 3 bài tự luận (3 điểm). Con làm bài tự luận ra giấy, nộp xong rồi tự chấm theo lời giải từng bước.',
        'Grade 7 Math mid-semester 2 review: 20 multiple-choice questions (7 pts) and 3 written problems (3 pts). Solve the written problems on paper and self-mark after submitting.'
      )
    ],
    groups: groups,
    written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
