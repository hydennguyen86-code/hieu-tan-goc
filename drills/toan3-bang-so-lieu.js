/* Luyện thêm Toán 3 · Nhận xét về số liệu trong bảng: 3 câu của bài m3-data-compare.
 * Ba câu này trước định đặt vào đề tháng 5 (exams/toan3-t5.js), nhưng đề đã đủ 20 câu (trần lớp 3), nên chuyển sang bộ luyện riêng.
 * Gemini soạn, Claude rà: "Gemini sua tieng Viet/bai-thieu-cau-de/m3-data-compare.md", mục "Câu đề thi" (ngoài repo).
 * Tệp riêng để không đụng drills/toan-ky-nang-them.js. Nạp SAU tệp đó và TRƯỚC js/drills.js: nối thêm vào KL.toan3SkillDrills.
 * Gắn kỹ năng: js/skill-map.js, tag 'luyen-bang-so-lieu' (dt-calc theo quyết định gộp dc-compare vào dt-calc; dc-conclude).
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8';
  var LBL = { size: 22, weight: 800, fill: INK };
  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: 'm3-data-compare', prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }

  /* bảng bút màu (câu t3-dc-fewest): 2 cột, hàng cao 52; không tô, không khoanh hàng nào để khỏi lộ đáp án */
  var CRAYONS = [['Đỏ', 'Red', 12], ['Xanh', 'Blue', 17], ['Vàng', 'Yellow', 9], ['Tím', 'Purple', 14]];
  var figCrayons = (function () {
    var x0 = 60, w = 280, sp = 214, top = 6, rh = 52, n = CRAYONS.length + 1, s = '';
    s += '<rect x="' + x0 + '" y="' + top + '" width="' + w + '" height="' + (n * rh) + '" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
    s += '<rect x="' + (x0 + 1) + '" y="' + (top + 1) + '" width="' + (w - 2) + '" height="' + (rh - 1) + '" rx="9" fill="#dbeafe"/>';
    var d = 'M' + sp + ' ' + top + 'V' + (top + n * rh);
    for (var i = 1; i < n; i++) d += ' M' + x0 + ' ' + (top + i * rh) + 'H' + (x0 + w);
    s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="1.5" fill="none"/>';
    s += T(137, top + 25, 'Màu', 'Colour', { size: 22, weight: 800, fill: BLUE }) + T(277, top + 25, 'Số bút', 'Crayons', { size: 22, weight: 800, fill: BLUE });
    CRAYONS.forEach(function (r, k) {
      var y = top + (k + 1) * rh;
      s += T(137, y + 25, r[0], r[1], LBL) + T(277, y + 35, String(r[2]), '', { size: 26, weight: 800, fill: INK });
    });
    return card(s, 12 + n * rh);
  })();

  KL.toan3SkillDrills = (KL.toan3SkillDrills || []).concat([
    { id: 'bang-so-lieu', title: { vi: 'Luyện thêm · Nhận xét về số liệu trong bảng', en: 'Extra practice · Reading conclusions from a table' },
      goal: { vi: 'So sánh, tính tổng và chỉ ra điều bảng số liệu nói được, điều bảng không nói.', en: 'Compare, add up, and tell what a table shows and what it does not.' },
      reviews: ['m3-data-compare'],
      levels: [
        { key: 'dt-calc', title: { vi: 'So sánh và tính với số liệu', en: 'Comparing and adding data' }, count: 2 },
        { key: 'dc-conclude', title: { vi: 'Điều bảng nói được', en: 'What the table tells us' }, count: 1 }],
      questions: [
      q('t3-dc-fewest', 'compute', 'dt-calc', 'Bảng số bút màu: Đỏ 12, Xanh 17, Vàng 9, Tím 14. Màu nào có ít bút nhất?', 'Crayons: Red 12, Blue 17, Yellow 9, Purple 14. Which colour has the fewest crayons?', [
        o('Xanh', 'Blue', 'Xanh có 17 cây, là màu nhiều nhất, không phải ít nhất.', 'Blue has 17 crayons, which is the most, not the fewest.'),
        o('Vàng', 'Yellow', 'Đúng rồi. 9 là số bé nhất.', 'Right. 9 is the smallest.', true),
        o('Đỏ', 'Red', 'Đỏ có 12 cây. Con so 12 với ba số còn lại xem có số nào bé hơn không.', "Red has 12. Compare 12 with the other three numbers: is any of them smaller?"),
        o('Tím', 'Purple', 'Tím có 14 cây. Con so 14 với ba số còn lại xem có số nào bé hơn không.', "Purple has 14. Compare 14 with the other three numbers: is any of them smaller?")
      ], 'So các số 9 < 12 < 14 < 17, nên màu Vàng ít nhất với 9 cây bút.', 'Comparing 9 < 12 < 14 < 17 shows Yellow has the fewest with 9 crayons.',
        fig(figCrayons, 'Bảng số bút màu: Đỏ 12, Xanh 17, Vàng 9, Tím 14.', 'Crayons: Red 12, Blue 17, Yellow 9, Purple 14.')),
      q('t3-dc-conclude', 'explain', 'dc-conclude', 'Ba tổ gom 18, 22 và 16 chai nhựa. Câu nào không suy ra từ bảng?', 'Plastic bottles collected: Group 1 got 18, Group 2 got 22, Group 3 got 16. Which cannot be concluded?', [
        o('Tổ 2 thu được nhiều nhất', 'Group 2 collected the most', '22 lớn nhất nên câu này suy ra được từ bảng.', '22 is the highest, so this comes directly from the table.'),
        o('Tổ 2 hơn Tổ 3 là 6 chai', 'Group 2 beat Group 3 by 6', '22 − 16 = 6, nên câu này suy ra được từ bảng.', '22 − 16 = 6, so this is supported by the table.'),
        o('Tổ 2 có nhiều học sinh nhất', 'Group 2 has the most students', 'Đúng rồi. Bảng không ghi số học sinh.', 'Right. The table does not show students.', true),
        o('Cả ba tổ thu được 56 chai', 'All three collected 56 bottles', '18 + 22 + 16 = 56, nên câu này suy ra được từ bảng.', '18 + 22 + 16 = 56, so this comes from the table.')
      ], 'Bảng chỉ ghi số chai nhựa, không ghi số học sinh mỗi tổ.', 'The table only lists bottles collected, not how many students are in each group.'),
      q('t3-dc-savings', 'real-world', 'dt-calc', 'Hoa tiết kiệm ba tuần là 15 000 đ, 20 000 đ và 25 000 đ. Tổng mấy đồng?', "Hoa's savings: Week 1 is 15,000 d, Week 2 is 20,000 d, Week 3 is 25,000 d. What is the total?", [
        o('35 000 đồng', '35,000 dong', '15 000 + 20 000 = 35 000 mới là hai tuần đầu. Con cộng thêm 25 000 nữa.', "35,000 is only the first two weeks. Add Week 3's 25,000 dong."),
        o('50 000 đồng', '50,000 dong', 'Con cộng thiếu 10 000 đồng. Tính lại 15 + 20 + 25 rồi thêm ba chữ số 0.', 'This is 10,000 dong short. Add 15 + 20 + 25 again, then put back the three zeros.'),
        o('10 000 đồng', '10,000 dong', '25 000 − 15 000 là phần hơn kém. Hỏi tổng thì con cộng cả ba tuần.', 'Subtracting gives the difference. Add all three weeks for the total.'),
        o('60 000 đồng', '60,000 dong', 'Đúng rồi. 15 000 + 20 000 + 25 000 = 60 000.', 'Right. 15,000 + 20,000 + 25,000 = 60,000.', true)
      ], 'Cả ba tuần Hoa tiết kiệm 15 000 + 20 000 + 25 000 = 60 000 đồng.', 'In all three weeks Hoa saved 15,000 + 20,000 + 25,000 = 60,000 dong.')
      ] }
  ]);
})(typeof window === 'undefined' ? globalThis : window);
