/* ==========================================================================
   Đề ôn cuối học kỳ 1 · Toán 9 (Kết nối tri thức, Tập 1, Chương I–V)
   24 câu trắc nghiệm + 3 bài tự luận · khoảng 60 phút.
   Nguồn tham khảo: SGK Toán 9 Tập 1 — Bộ Kết nối tri thức với cuộc sống
   (NXB Giáo dục Việt Nam, CT GDPT 2018), đối chiếu trực tiếp từ SGK-OCR/t9a
   (trang 027–113) và các bài học m9-* trong lessons/.
   Khuôn mã theo js/semester-math7.js và js/semester-toan3.js.
   Bản quyền nội dung: 100% câu hỏi song ngữ, 3 bài tự luận và 5 hình SVG
   tự biên soạn mới cho lô LO-39, không sao chép từ bài học hay nguồn bên ngoài.
   ========================================================================== */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var item = {
      id: id,
      type: 'mcq',
      kind: kind,
      prompt: { vi: pVi, en: pEn },
      options: options,
      explain: { vi: eVi, en: eEn }
    };
    if (figure) item.figure = figure;
    return item;
  }
  function fig(svg, altVi, altEn) {
    return { svg: svg, alt: { vi: altVi, en: altEn } };
  }

  /* Hình 1 (m9-p4-1): Tam giác ABC vuông tại A, AB = 3, AC = 4, BC = 5 (tỉ lệ chính xác 3:4:5) */
  var figTri345 = fig(
    '<svg viewBox="0 0 360 184" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="176" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<polygon points="96,144 256,144 96,24" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<path d="M96,130 h14 v14" fill="none" stroke="#0f172a" stroke-width="2"/>' +
    '<text x="80" y="156" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">A</text>' +
    '<text x="272" y="156" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">C</text>' +
    '<text x="80" y="30" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">B</text>' +
    '<text x="72" y="92" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">3</text>' +
    '<text x="176" y="168" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">4</text>' +
    '<text x="194" y="76" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">5</text>' +
    '</svg>',
    'Tam giác ABC vuông tại A với AB = 3, AC = 4 và cạnh huyền BC = 5.',
    'Right triangle ABC right-angled at A with AB = 3, AC = 4, and hypotenuse BC = 5.'
  );

  /* Hình 2 (m9-p4-4): Tam giác ABC vuông tại A, BC = 10 cm, góc B = 30° */
  var figTri30 = fig(
    '<svg viewBox="0 0 360 184" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="176" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<polygon points="82,146 272,146 272,36" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
    '<path d="M258,146 v-14 h14" fill="none" stroke="#0f172a" stroke-width="2"/>' +
    '<text x="64" y="156" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">B</text>' +
    '<text x="288" y="156" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">A</text>' +
    '<text x="288" y="38" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">C</text>' +
    '<text x="148" y="138" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">30°</text>' +
    '<text x="156" y="78" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">10 cm</text>' +
    '<text x="312" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="#15803d">AC = ?</text>' +
    '</svg>',
    'Tam giác ABC vuông tại A có góc B bằng 30 độ, cạnh huyền BC bằng 10 cm, hỏi cạnh AC.',
    'Right triangle ABC at A with angle B = 30 degrees, hypotenuse BC = 10 cm, asking for AC.'
  );

  /* Hình 3 (m9-p4-5): Chiếc thang dài 6 m dựa vào tường tạo góc 60° với mặt đất */
  var figLadder = fig(
    '<svg viewBox="0 0 360 184" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="176" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<line x1="252" y1="24" x2="252" y2="146" stroke="#475569" stroke-width="4"/>' +
    '<line x1="76" y1="146" x2="296" y2="146" stroke="#475569" stroke-width="3"/>' +
    '<line x1="186" y1="146" x2="252" y2="32" stroke="#d97706" stroke-width="4.5"/>' +
    '<path d="M238,146 v-14 h14" fill="none" stroke="#0f172a" stroke-width="2"/>' +
    '<text x="184" y="84" text-anchor="middle" font-size="18" font-weight="700" fill="#b45309">6 m</text>' +
    '<text x="152" y="138" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">60°</text>' +
    '<text x="219" y="170" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">? m</text>' +
    '</svg>',
    'Chiếc thang dài 6 m dựa vào tường đứng tạo góc 60 độ với mặt đất ngang, hỏi khoảng cách từ chân thang tới tường.',
    'A 6 m ladder leaning against a vertical wall at 60 degrees to the ground, asking for the base distance.'
  );

  /* Hình 4 (m9-p5-2): Hình quạt tròn bán kính 6 cm, góc ở tâm 60° */
  var figSector = fig(
    '<svg viewBox="0 0 360 176" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="168" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<circle cx="180" cy="96" r="64" fill="#ffffff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>' +
    '<path d="M180,96 L244,96 A64,64 0 0 0 212,41 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
    '<circle cx="180" cy="96" r="4" fill="#0f172a"/>' +
    '<text x="164" y="102" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">O</text>' +
    '<text x="214" y="84" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">60°</text>' +
    '<text x="218" y="118" text-anchor="middle" font-size="18" font-weight="700" fill="#92400e">6 cm</text>' +
    '</svg>',
    'Đường tròn tâm O bán kính 6 cm với một hình quạt tròn tô vàng ứng với góc ở tâm 60 độ.',
    'Circle centered at O with radius 6 cm and a shaded 60-degree circular sector.'
  );

  /* Hình 5 (m9-p5-4): Hai đường tròn bán kính 5 cm và 3 cm, OO' = 8 cm */
  var figTwoCircles = fig(
    '<svg viewBox="0 0 360 172" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="164" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<circle cx="136" cy="86" r="56" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<circle cx="226" cy="86" r="34" fill="#dcfce7" fill-opacity="0.55" stroke="#15803d" stroke-width="2.5"/>' +
    '<line x1="136" y1="86" x2="226" y2="86" stroke="#0f172a" stroke-width="2"/>' +
    '<circle cx="136" cy="86" r="4" fill="#0f172a"/><circle cx="226" cy="86" r="4" fill="#0f172a"/>' +
    '<text x="122" y="80" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">O</text>' +
    '<text x="242" y="80" text-anchor="middle" font-size="18" font-weight="700" fill="#15803d">O\'</text>' +
    '<text x="180" y="158" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">R = 5 cm, r = 3 cm, OO\' = 8 cm</text>' +
    '</svg>',
    'Hai đường tròn tâm O bán kính 5 cm và tâm O phẩy bán kính 3 cm có khoảng cách hai tâm bằng 8 cm.',
    'Two circles of radii 5 cm and 3 cm whose centres are 8 cm apart.'
  );

  var groups = [
    /* ══════════════════════════════════════════════════════════════════
       PHẦN 1: HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN (5 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 1 · Hệ hai phương trình bậc nhất hai ẩn (Chương I)', en: 'Part 1 · Systems of two linear equations (Chapter I)' },
      recap: [
        { vi: 'Cặp số (x₀; y₀) là nghiệm của hệ nếu nó thoả mãn đồng thời cả hai phương trình.', en: 'Pair (x₀; y₀) solves a system if it satisfies both equations at once.' },
        { vi: 'Giải hệ bằng phương pháp thế hoặc cộng đại số (cẩn thận dấu khi trừ từng vế).', en: 'Solve by substitution or elimination (watch signs when subtracting equations).' }
      ],
      items: [
        {
          review: 'm9-linear-systems',
          question: q('m9-p1-1', 'explain',
            'Cặp số nào dưới đây là nghiệm của phương trình 2x − y = 3?',
            'Which ordered pair below is a solution of 2x − y = 3?',
            [
              o('(2; 1)', '(2; 1)', 'Thay x = 2, y = 1 vào vế trái: 2 · 2 − 1 = 3 (đúng).', 'Substitute x = 2, y = 1: 2 · 2 − 1 = 3.', true),
              o('(1; 2)', '(1; 2)', 'Thay vào được 2 · 1 − 2 = 0 ≠ 3; con đổi nhầm x và y.', 'Substituting gives 2 · 1 − 2 = 0 ≠ 3; x and y are swapped.'),
              o('(2; −1)', '(2; −1)', 'Thay vào được 2 · 2 − (−1) = 5 ≠ 3.', 'Substituting gives 4 − (−1) = 5 ≠ 3.'),
              o('(0; 3)', '(0; 3)', 'Thay vào được 2 · 0 − 3 = −3 ≠ 3.', 'Substituting gives −3 ≠ 3.')
            ],
            'Thay x = 2, y = 1 ta có 2 · 2 − 1 = 3 nên (2; 1) là nghiệm.',
            'Substituting (2; 1) yields 2 · 2 − 1 = 3.')
        },
        {
          review: 'm9-linear-systems',
          question: q('m9-p1-2', 'compute',
            'Nghiệm của hệ phương trình x + y = 7 và x − y = 1 là cặp số nào?',
            'What is the solution of the system x + y = 7 and x − y = 1?',
            [
              o('(4; 3)', '(4; 3)', 'Cộng hai phương trình được 2x = 8 ⇒ x = 4, từ đó y = 3.', 'Adding gives 2x = 8 ⇒ x = 4, then y = 3.', true),
              o('(3; 4)', '(3; 4)', 'Nếu x = 3, y = 4 thì x − y = −1 ≠ 1 con nhé.', 'If x = 3, y = 4 then x − y = −1 ≠ 1.'),
              o('(5; 2)', '(5; 2)', '5 − 2 = 3 ≠ 1 dù tổng bằng 7.', '5 − 2 = 3 ≠ 1 even though 5 + 2 = 7.'),
              o('(4; −3)', '(4; −3)', '4 + (−3) = 1 ≠ 7; kiểm tra lại tổng hai số.', '4 + (−3) = 1 ≠ 7.')
            ],
            'Cộng từng vế hai phương trình: 2x = 8 ⇒ x = 4 ⇒ y = 7 − 4 = 3.',
            'Add both equations: 2x = 8 ⇒ x = 4 and y = 3.')
        },
        {
          review: 'm9-linear-systems',
          question: q('m9-p1-3', 'compute',
            'Giải hệ phương trình 2x + y = 5 và 3x − y = 10. Nghiệm (x; y) là gì?',
            'Solve the system 2x + y = 5 and 3x − y = 10. What is (x; y)?',
            [
              o('(3; −1)', '(3; −1)', 'Cộng từng vế: 5x = 15 ⇒ x = 3; thay vào 2 · 3 + y = 5 ⇒ y = −1.', 'Adding gives 5x = 15 ⇒ x = 3, so y = 5 − 6 = −1.', true),
              o('(3; 1)', '(3; 1)', 'Thử lại: 2 · 3 + 1 = 7 ≠ 5; con sai dấu của y.', 'Check: 2 · 3 + 1 = 7 ≠ 5; y should be −1.'),
              o('(−3; 11)', '(−3; 11)', 'Thay vào phương trình thứ hai: 3(−3) − 11 = −20 ≠ 10.', 'Check second equation: −9 − 11 = −20 ≠ 10.'),
              o('(1; 3)', '(1; 3)', '3 · 1 − 3 = 0 ≠ 10 nên (1; 3) không thoả mãn hệ.', '3 · 1 − 3 = 0 ≠ 10.')
            ],
            'Cộng hai phương trình: 5x = 15 ⇒ x = 3; thay vào được y = 5 − 6 = −1.',
            'Adding gives 5x = 15 ⇒ x = 3, then y = −1.')
        },
        {
          review: 'm9-linear-systems',
          question: q('m9-p1-4', 'find-error',
            'Giải hệ x + 2y = 8 và x − y = 2, bạn Nam trừ từng vế được y = 6. Bạn Nam sai ở đâu?',
            'Solving x + 2y = 8 and x − y = 2, Nam subtracts them and gets y = 6. What is Nam\'s error?',
            [
              o('2y − (−y) = 3y nên 3y = 6 và y = 2', '2y − (−y) = 3y so 3y = 6, y = 2', 'Trừ (−y) thành cộng y, nên 2y − (−y) = 3y, suy ra y = 2.', 'Subtracting −y adds y, so 3y = 6 and y = 2.', true),
              o('Không được phép trừ hai phương trình theo từng vế', 'Cannot subtract two equations term by term', 'Hệ số của x bằng nhau nên trừ từng vế là cách khử x rất tốt.', 'Subtracting term by term is a valid way to eliminate x.'),
              o('Vế phải phải cộng 8 + 2 = 10 thay vì trừ 8 − 2', 'Must add 8 + 2 = 10 on the right instead', 'Đã trừ vế trái thì vế phải cũng phải trừ: 8 − 2 = 6.', 'Both sides must be subtracted consistently: 8 − 2 = 6.'),
              o('Bạn Nam giải hoàn toàn đúng và tìm được y = 6', 'Nam solved everything right and got y = 6', 'Nếu y = 6 thì x = 8, nhưng 8 + 2 · 6 = 20 ≠ 8.', 'If y = 6 then x = 8, giving 8 + 12 = 20 ≠ 8.')
            ],
            'Trừ từng vế: (x + 2y) − (x − y) = 8 − 2 ⇒ 3y = 6 ⇒ y = 2.',
            'Subtracting gives (x + 2y) − (x − y) = 6 ⇒ 3y = 6 ⇒ y = 2.')
        },
        {
          review: 'm9-linear-systems',
          question: q('m9-p1-5', 'real-world',
            'Mua 2 ly trà sữa và 1 bánh mì ở tiệm hết 75 nghìn đồng; mua 1 ly trà sữa và 1 bánh mì hết 45 nghìn đồng. Giá 1 ly trà sữa là bao nhiêu?',
            '2 milk teas and 1 banh mi cost 75k VND; 1 milk tea and 1 banh mi cost 45k VND. What is the price of 1 milk tea?',
            [
              o('30 nghìn đồng', '30k VND', 'Trừ hai hoá đơn còn đúng 1 ly trà sữa giá 75 − 45 = 30 nghìn đồng.', 'Subtracting the two bills leaves 1 milk tea = 75 − 45 = 30k VND.', true),
              o('15 nghìn đồng', '15k VND', '15 nghìn đồng là giá 1 chiếc bánh mì (45 − 30); đề hỏi ly trà sữa.', '15k VND is the price of 1 banh mi, not milk tea.'),
              o('45 nghìn đồng', '45k VND', '45 nghìn là giá của cả 1 ly trà sữa cộng 1 bánh mì.', '45k VND is both 1 milk tea and 1 banh mi together.'),
              o('25 nghìn đồng', '25k VND', 'Nếu trà sữa 25 nghìn thì bánh mì 20 nghìn, 2 ly + 1 bánh = 70 ≠ 75.', '2(25) + 20 = 70 ≠ 75.')
            ],
            'Hệ 2x + y = 75 và x + y = 45; trừ từng vế được x = 30 (nghìn đồng).',
            'From 2x + y = 75 and x + y = 45, subtracting gives x = 30k VND.')
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN 2: PHƯƠNG TRÌNH QUY VỀ BẬC NHẤT, BẤT PHƯƠNG TRÌNH (5 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 2 · Phương trình và bất phương trình bậc nhất (Chương II)', en: 'Part 2 · Reducible equations and inequalities (Chapter II)' },
      recap: [
        { vi: 'Phương trình tích A(x) · B(x) = 0 ⇔ A(x) = 0 hoặc B(x) = 0; phương trình chứa ẩn ở mẫu phải tìm ĐKXĐ trước.', en: 'A(x) · B(x) = 0 means A(x) = 0 or B(x) = 0; check domain first when x is in a denominator.' },
        { vi: 'Nhân hoặc chia hai vế bất đẳng thức với một số âm phải **đổi chiều** bất đẳng thức.', en: 'Multiplying or dividing an inequality by a negative number **reverses** the sign.' }
      ],
      items: [
        {
          review: 'm9-reducible-eq',
          question: q('m9-p2-1', 'compute',
            'Nghiệm của phương trình tích (x − 3)(2x + 4) = 0 là gì?',
            'What are the solutions of (x − 3)(2x + 4) = 0?',
            [
              o('x = 3 hoặc x = −2', 'x = 3 or x = −2', 'Giải x − 3 = 0 được x = 3; giải 2x + 4 = 0 được x = −2.', 'x − 3 = 0 gives x = 3; 2x + 4 = 0 gives x = −2.', true),
              o('x = −3 hoặc x = 2', 'x = −3 or x = 2', 'Con bị ngược dấu cả hai nghiệm khi chuyển vế.', 'Both signs are reversed when moving constants across.'),
              o('x = 3 hoặc x = 2', 'x = 3 or x = 2', 'Thay x = 2 vào 2x + 4 = 8 ≠ 0; phải là x = −2.', 'At x = 2, 2x + 4 = 8 ≠ 0; it must be x = −2.'),
              o('x = 3 hoặc x = −4', 'x = 3 or x = −4', 'Từ 2x = −4 còn phải chia cho 2 để được x = −2.', 'From 2x = −4, divide by 2 to get x = −2.')
            ],
            '(x − 3)(2x + 4) = 0 ⇔ x − 3 = 0 hoặc 2x + 4 = 0 ⇔ x = 3 hoặc x = −2.',
            'Either x − 3 = 0 (x = 3) or 2x + 4 = 0 (x = −2).')
        },
        {
          review: 'm9-reducible-eq',
          question: q('m9-p2-2', 'explain',
            'Điều kiện xác định của phương trình 1/(x − 2) + 3/(x + 1) = 2 là gì?',
            'What is the domain condition for 1/(x − 2) + 3/(x + 1) = 2?',
            [
              o('x ≠ 2 và x ≠ −1', 'x ≠ 2 and x ≠ −1', 'Hai mẫu x − 2 và x + 1 đều phải khác 0 nên x ≠ 2 và x ≠ −1.', 'Both denominators must be nonzero: x ≠ 2 and x ≠ −1.', true),
              o('x ≠ −2 và x ≠ 1', 'x ≠ −2 and x ≠ 1', 'Con đổi nhầm dấu khi giải x − 2 ≠ 0 và x + 1 ≠ 0.', 'Signs are flipped when solving x − 2 ≠ 0 and x + 1 ≠ 0.'),
              o('Chỉ cần x ≠ 2', 'Only x ≠ 2 is needed', 'Còn thiếu điều kiện mẫu thứ hai x + 1 ≠ 0 (tức x ≠ −1).', 'You also need x + 1 ≠ 0, so x ≠ −1.'),
              o('Chỉ cần x ≠ 0', 'Only x ≠ 0 is needed', 'Khi x = 0 hai mẫu là −2 và 1 đều khác 0; mẫu bằng 0 tại x = 2 và −1.', 'At x = 0 both denominators are nonzero.')
            ],
            'Cho hai mẫu khác 0: x − 2 ≠ 0 và x + 1 ≠ 0, nên x ≠ 2 và x ≠ −1.',
            'Set both denominators nonzero: x ≠ 2 and x ≠ −1.')
        },
        {
          review: 'm9-inequalities',
          question: q('m9-p2-3', 'explain',
            'Cho a < b. Bất đẳng thức nào dưới đây luôn đúng?',
            'Given a < b, which inequality below is always true?',
            [
              o('−3a > −3b', '−3a > −3b', 'Nhân hai vế của a < b với số âm −3 thì phải đổi chiều thành >.', 'Multiplying a < b by −3 reverses the inequality to >.', true),
              o('−3a < −3b', '−3a < −3b', 'Nhân với số âm −3 mà giữ nguyên chiều là sai quy tắc.', 'Multiplying by −3 must flip the sign, not keep it.'),
              o('a + 5 > b + 5', 'a + 5 > b + 5', 'Cộng cùng số 5 vào hai vế phải giữ nguyên chiều: a + 5 < b + 5.', 'Adding 5 keeps the same direction: a + 5 < b + 5.'),
              o('2a > 2b', '2a > 2b', 'Nhân với số dương 2 phải giữ nguyên chiều: 2a < 2b.', 'Multiplying by positive 2 keeps 2a < 2b.')
            ],
            'Khi nhân hai vế bất đẳng thức a < b với số âm −3, ta đổi chiều được −3a > −3b.',
            'Multiplying both sides of a < b by −3 flips the sign to −3a > −3b.')
        },
        {
          review: 'm9-inequalities',
          question: q('m9-p2-4', 'find-error',
            'Giải bất phương trình −2x + 6 ≤ 0, bạn Lan viết: −2x ≤ −6 ⇒ x ≤ 3. Bạn Lan sai ở đâu?',
            'Solving −2x + 6 ≤ 0, Lan writes −2x ≤ −6 ⇒ x ≤ 3. Where is Lan wrong?',
            [
              o('Chia cho −2 phải đổi chiều thành x ≥ 3', 'Dividing by −2 must flip to x ≥ 3', 'Chia hai vế cho số âm −2 phải đổi chiều ≤ thành ≥, nên x ≥ 3.', 'Dividing by negative −2 flips ≤ to ≥, giving x ≥ 3.', true),
              o('Chuyển +6 sang vế phải phải giữ nguyên dấu +6', 'Moving +6 to the right must keep it +6', 'Chuyển +6 sang vế phải đổi thành −6 là hoàn toàn đúng.', 'Moving +6 across as −6 is right; the error is in the next step.'),
              o('Chia −6 cho −2 phải ra kết quả là số âm −3', 'Dividing −6 by −2 must give negative −3', '(−6) : (−2) = +3 là đúng; lỗi của Lan là quên đổi chiều dấu.', '(−6) / (−2) = +3 is right; Lan forgot to flip the inequality.'),
              o('Bạn Lan giải hoàn toàn đúng, nghiệm là x ≤ 3', 'Lan solved it completely right as x ≤ 3', 'Thử x = 0 (nhỏ hơn 3): −2 · 0 + 6 = 6 không ≤ 0 nên x ≤ 3 sai.', 'Test x = 0: 6 is not ≤ 0, so x ≤ 3 is wrong.')
            ],
            'Từ −2x ≤ −6, chia hai vế cho −2 (số âm) và đổi chiều ta được x ≥ 3.',
            'Dividing −2x ≤ −6 by −2 reverses the inequality to x ≥ 3.')
        },
        {
          review: 'm9-inequalities',
          question: q('m9-p2-5', 'real-world',
            'Con có 100 nghìn đồng mua vở giá 12 nghìn/quyển và 1 hộp bút 25 nghìn. Con mua được nhiều nhất mấy quyển vở?',
            'You have 100k VND to buy notebooks at 12k VND each plus a 25k VND pencil case. At most how many notebooks can you buy?',
            [
              o('6 quyển', '6 notebooks', '12x + 25 ≤ 100 ⇒ 12x ≤ 75 ⇒ x ≤ 6,25; vậy mua tối đa 6 quyển.', '12x + 25 ≤ 100 ⇒ x ≤ 6.25, so at most 6 notebooks.', true),
              o('7 quyển', '7 notebooks', '7 quyển vở và hộp bút hết 7 · 12 + 25 = 109 nghìn > 100 nghìn.', '7 · 12 + 25 = 109k VND, which exceeds 100k VND.'),
              o('8 quyển', '8 notebooks', 'Con quên trừ 25 nghìn tiền hộp bút trước khi chia cho 12.', 'You forgot to subtract the 25k VND pencil case first.'),
              o('5 quyển', '5 notebooks', '5 quyển hết 85 nghìn, vẫn còn 15 nghìn đủ mua thêm 1 quyển nữa.', '5 notebooks leave 15k VND, enough for 1 more.')
            ],
            'Gọi x là số quyển vở (nguyên dương): 12x + 25 ≤ 100 ⇒ x ≤ 6,25, nên nhiều nhất 6 quyển.',
            '12x + 25 ≤ 100 ⇒ x ≤ 6.25, so the maximum whole number is 6.')
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN 3: CĂN BẬC HAI, CĂN BẬC BA (5 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 3 · Căn bậc hai và căn bậc ba (Chương III)', en: 'Part 3 · Square roots and cube roots (Chapter III)' },
      recap: [
        { vi: 'Căn thức √A xác định khi A ≥ 0; hằng đẳng thức √(A²) = |A|.', en: '√A is defined when A ≥ 0; identity √(A²) = |A|.' },
        { vi: 'Mọi số thực đều có đúng một căn bậc ba: ∛(a³) = a.', en: 'Every real number has a unique cube root: ∛(a³) = a.' }
      ],
      items: [
        {
          review: 'm9-square-roots',
          question: q('m9-p3-1', 'explain',
            'Điều kiện xác định của căn thức √(2x − 6) là gì?',
            'For what values of x is √(2x − 6) defined?',
            [
              o('x ≥ 3', 'x ≥ 3', '2x − 6 ≥ 0 ⇔ 2x ≥ 6 ⇔ x ≥ 3.', '2x − 6 ≥ 0 gives x ≥ 3.', true),
              o('x > 3', 'x > 3', 'Tại x = 3 thì √0 = 0 vẫn xác định, nên phải có dấu bằng ≥.', 'At x = 3, √0 = 0 is valid, so include equality: ≥ 3.'),
              o('x ≤ 3', 'x ≤ 3', 'Nếu x < 3 thì 2x − 6 < 0, căn bậc hai không xác định.', 'If x < 3 then 2x − 6 < 0, which is undefined.'),
              o('x ≥ −3', 'x ≥ −3', 'Chuyển −6 sang vế phải thành +6, nên 2x ≥ 6 ⇒ x ≥ 3.', 'Moving −6 gives 2x ≥ 6, so x ≥ 3, not −3.')
            ],
            '√(2x − 6) xác định khi 2x − 6 ≥ 0 ⇔ x ≥ 3.',
            '√(2x − 6) requires 2x − 6 ≥ 0, hence x ≥ 3.')
        },
        {
          review: 'm9-square-roots',
          question: q('m9-p3-2', 'compute',
            'Giá trị của ∛(−27) bằng bao nhiêu?',
            'What is the value of ∛(−27)?',
            [
              o('−3', '−3', 'Vì (−3)³ = −27 nên ∛(−27) = −3.', 'Since (−3)³ = −27, ∛(−27) = −3.', true),
              o('3', '3', '3³ = 27 chứ không bằng −27.', '3³ = +27, not −27.'),
              o('−9', '−9', 'Căn bậc ba không phải chia cho 3; (−9)³ = −729.', 'Cube root is not dividing by 3.'),
              o('Không tồn tại', 'Does not exist', 'Số âm vẫn có căn bậc ba (khác với căn bậc hai).', 'Unlike square roots, negative numbers do have cube roots.')
            ],
            'Ta có (−3)³ = −27 nên ∛(−27) = −3.',
            'Since (−3)³ = −27, ∛(−27) = −3.')
        },
        {
          review: 'm9-square-roots',
          question: q('m9-p3-3', 'compute',
            'Rút gọn biểu thức √18 + √8 ta được kết quả nào?',
            'Simplify √18 + √8.',
            [
              o('5√2', '5√2', '√18 = 3√2 và √8 = 2√2, nên tổng bằng 5√2.', '√18 = 3√2 and √8 = 2√2, summing to 5√2.', true),
              o('√26', '√26', 'Không được cộng hai số dưới dấu căn: √a + √b ≠ √(a + b).', 'You cannot add inside radicals: √a + √b ≠ √(a + b).'),
              o('6√2', '6√2', 'Kiểm tra hệ số: 3 + 2 = 5, không phải 6.', 'Check coefficients: 3 + 2 = 5, not 6.'),
              o('5√4', '5√4', 'Khi cộng căn đồng dạng ta giữ nguyên √2, không cộng thành √4.', 'Keep the common radical √2; do not add √2 + √2 into √4.')
            ],
            '√18 + √8 = √(9 · 2) + √(4 · 2) = 3√2 + 2√2 = 5√2.',
            '√18 + √8 = 3√2 + 2√2 = 5√2.')
        },
        {
          review: 'm9-square-roots',
          question: q('m9-p3-4', 'compute',
            'Với a < 0, rút gọn biểu thức √(9a²) ta được kết quả nào?',
            'For a < 0, simplify √(9a²).',
            [
              o('−3a', '−3a', '√(9a²) = |3a|; vì a < 0 nên 3a < 0, do đó |3a| = −3a.', '√(9a²) = |3a|; since a < 0, |3a| = −3a.', true),
              o('3a', '3a', 'Vì a < 0 nên 3a âm, còn √(9a²) luôn không âm nên phải là −3a.', 'Since a < 0, 3a is negative, whereas √(9a²) must be non-negative.'),
              o('9a', '9a', 'Con quên khai phương số 9 (√9 = 3) và quên xét dấu a < 0.', 'Take √9 = 3 and account for a < 0.'),
              o('−9a', '−9a', '√9 = 3 chứ không phải 9, nên kết quả là −3a.', '√9 = 3, not 9, so the answer is −3a.')
            ],
            '√(9a²) = |3a| = −3a (vì a < 0 nên −3a > 0).',
            '√(9a²) = |3a| = −3a since a < 0.')
        },
        {
          review: 'm9-square-roots',
          question: q('m9-p3-5', 'compute',
            'Trục căn thức ở mẫu của biểu thức 6 / √3 ta được kết quả nào?',
            'Rationalise the denominator of 6 / √3.',
            [
              o('2√3', '2√3', 'Nhân tử và mẫu với √3: (6√3) / 3 = 2√3.', 'Multiply top and bottom by √3: (6√3) / 3 = 2√3.', true),
              o('6√3', '6√3', 'Con quên chia 6 cho 3 sau khi nhân mẫu √3 · √3 = 3.', 'You forgot to divide 6 by 3 after √3 · √3 = 3.'),
              o('3√2', '3√2', 'Kiểm tra bình phương: (3√2)² = 18 khác (6/√3)² = 12.', 'Check squares: (3√2)² = 18 ≠ 12.'),
              o('√2', '√2', 'Không chia trực tiếp 6 cho 3 dưới dấu căn; 6 = √36 nên 6/√3 = √12 = 2√3.', '6 / √3 = √36 / √3 = √12 = 2√3, not √2.')
            ],
            '6 / √3 = (6√3) / (√3 · √3) = 6√3 / 3 = 2√3.',
            '6 / √3 = (6√3) / 3 = 2√3.')
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN 4: TỈ SỐ LƯỢNG GIÁC, HỆ THỨC TRONG TAM GIÁC VUÔNG (5 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 4 · Tỉ số lượng giác và tam giác vuông (Chương IV)', en: 'Part 4 · Trigonometry and right triangles (Chapter IV)' },
      recap: [
        { vi: 'Trong tam giác vuông: sin = đối/huyền, cos = kề/huyền, tan = đối/kề, cot = kề/đối.', en: 'In a right triangle: sin = opp/hyp, cos = adj/hyp, tan = opp/adj, cot = adj/opp.' },
        { vi: 'Hai góc nhọn phụ nhau thì sin góc này bằng cos góc kia; mỗi cạnh góc vuông = huyền · sin góc đối = huyền · cos góc kề.', en: 'For complementary acute angles, sin α = cos β; leg = hyp · sin(opp) = hyp · cos(adj).' }
      ],
      items: [
        {
          review: 'm9-trig-ratios',
          question: q('m9-p4-1', 'compute',
            'Quan sát ΔABC vuông tại A với AB = 3, AC = 4, BC = 5. Giá trị sin B bằng bao nhiêu?',
            'Look at right triangle ABC (at A) with AB = 3, AC = 4, BC = 5. What is sin B?',
            [
              o('4/5', '4/5', 'Cạnh đối góc B là AC = 4, cạnh huyền BC = 5, nên sin B = 4/5.', 'Opposite B is AC = 4 and hypotenuse is BC = 5, so sin B = 4/5.', true),
              o('3/5', '3/5', '3/5 là cos B (kề/huyền); sin B lấy cạnh đối AC chia cạnh huyền BC.', '3/5 is cos B (adj/hyp); sin B is opp/hyp = 4/5.'),
              o('4/3', '4/3', '4/3 là tan B (đối/kề); sin B phải chia cho cạnh huyền BC = 5.', '4/3 is tan B (opp/adj), not sin B.'),
              o('3/4', '3/4', '3/4 là cot B (kề/đối), không phải sin B.', '3/4 is cot B (adj/opp), not sin B.')
            ],
            'sin B = cạnh đối / cạnh huyền = AC / BC = 4/5.',
            'sin B = AC / BC = 4/5.',
            figTri345)
        },
        {
          review: 'm9-trig-ratios',
          question: q('m9-p4-2', 'explain',
            'Giá trị đúng của cos 60° là bao nhiêu?',
            'What is the exact value of cos 60°?',
            [
              o('1/2', '1/2', 'Góc 60° phụ với 30° nên cos 60° = sin 30° = 1/2.', 'cos 60° = sin 30° = 1/2.', true),
              o('√3 / 2', '√3 / 2', '√3 / 2 là giá trị của sin 60° (hoặc cos 30°), không phải cos 60°.', '√3 / 2 is sin 60° (or cos 30°), not cos 60°.'),
              o('√2 / 2', '√2 / 2', '√2 / 2 là giá trị của sin 45° và cos 45°.', '√2 / 2 is sin 45° and cos 45°.'),
              o('√3', '√3', '√3 là tan 60°; giá trị cos góc nhọn luôn nhỏ hơn 1.', '√3 is tan 60°; cosine of an acute angle is always less than 1.')
            ],
            'Theo bảng tỉ số lượng giác các góc đặc biệt, cos 60° = 1/2.',
            'From special angle values, cos 60° = 1/2.')
        },
        {
          review: 'm9-trig-ratios',
          question: q('m9-p4-3', 'explain',
            'Cho hai góc nhọn α và β phụ nhau (α + β = 90°). Khẳng định nào luôn đúng?',
            'Given two complementary acute angles α and β (α + β = 90°), which identity is always true?',
            [
              o('sin α = cos β', 'sin α = cos β', 'Hai góc phụ nhau thì sin góc này bằng cos góc kia.', 'For complementary angles, sine of one equals cosine of the other.', true),
              o('sin α = sin β', 'sin α = sin β', 'Chỉ đúng khi α = β = 45°, không đúng với mọi cặp góc phụ nhau.', 'Only true when α = β = 45°, not in general.'),
              o('tan α = tan β', 'tan α = tan β', 'Với hai góc phụ nhau thì tan α = cot β, không phải tan β.', 'For complementary angles, tan α = cot β.'),
              o('cos α = tan β', 'cos α = tan β', 'cos α = sin β chứ không bằng tan β.', 'cos α equals sin β, not tan β.')
            ],
            'Nếu α + β = 90° thì sin α = cos β, cos α = sin β, tan α = cot β.',
            'When α + β = 90°, sin α = cos β.')
        },
        {
          review: 'm9-right-triangle',
          question: q('m9-p4-4', 'compute',
            'Quan sát ΔABC vuông tại A có cạnh huyền BC = 10 cm và ∠B = 30°. Độ dài cạnh AC bằng bao nhiêu?',
            'In right triangle ABC (at A), BC = 10 cm and ∠B = 30°. What is the length of AC?',
            [
              o('5 cm', '5 cm', 'AC = BC · sin 30° = 10 · (1/2) = 5 cm.', 'AC = BC · sin 30° = 10 · 0.5 = 5 cm.', true),
              o('5√3 cm', '5√3 cm', '5√3 cm là cạnh kề AB = 10 · cos 30°; đề hỏi cạnh đối AC.', '5√3 cm is the adjacent side AB, not opposite side AC.'),
              o('20 cm', '20 cm', 'Cạnh góc vuông AC luôn ngắn hơn cạnh huyền BC = 10 cm.', 'A leg must be shorter than the 10 cm hypotenuse.'),
              o('10√3 cm', '10√3 cm', '10√3 > 10 nên không thể là cạnh góc vuông trong tam giác này.', '10√3 > 10 cannot be a leg of this right triangle.')
            ],
            'Trong ΔABC vuông tại A: AC = BC · sin B = 10 · sin 30° = 5 cm.',
            'AC = BC · sin 30° = 10 · (1/2) = 5 cm.',
            figTri30)
        },
        {
          review: 'm9-right-triangle',
          question: q('m9-p4-5', 'real-world',
            'Chiếc thang dài 6 m dựa vào tường nhà tạo với mặt đất phẳng góc 60°. Chân thang cách chân tường bao nhiêu mét?',
            'A 6 m ladder leans against a wall at 60° to the flat ground. How far is the foot of the ladder from the wall?',
            [
              o('3 m', '3 m', 'Khoảng cách là cạnh kề góc 60°: 6 · cos 60° = 6 · (1/2) = 3 m.', 'Base distance = 6 · cos 60° = 6 · 0.5 = 3 m.', true),
              o('3√3 m', '3√3 m', '3√3 m là độ cao đầu thang trên tường (6 · sin 60°), không phải khoảng cách chân thang.', '3√3 m is the height up the wall (6 · sin 60°), not the ground distance.'),
              o('12 m', '12 m', 'Chân thang không thể cách tường xa hơn chính chiều dài 6 m của thang.', 'The base distance cannot exceed the 6 m ladder length.'),
              o('6√3 m', '6√3 m', 'Con dùng nhầm tan 60° với cạnh huyền 6 m.', 'You used tan 60° with the hypotenuse instead of cos 60°.')
            ],
            'Khoảng cách từ chân thang tới chân tường là 6 · cos 60° = 6 · (1/2) = 3 m.',
            'Distance from wall: 6 · cos 60° = 3 m.',
            figLadder)
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN 5: ĐƯỜNG TRÒN (4 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 5 · Đường tròn (Chương V)', en: 'Part 5 · Circles (Chapter V)' },
      recap: [
        { vi: 'Độ dài cung n° là l = (n/180) · πR; diện tích hình quạt n° là S = (n/360) · πR².', en: 'Arc length l = (n/180) · πR; sector area S = (n/360) · πR².' },
        { vi: 'Đường thẳng tiếp xúc (O; R) khi d = R; hai đường tròn tiếp xúc ngoài khi OO\' = R + r.', en: 'Tangent line when d = R; externally tangent circles when OO\' = R + r.' }
      ],
      items: [
        {
          review: 'm9-circle-intro',
          question: q('m9-p5-1', 'explain',
            'Cho đường tròn (O; 5 cm) và điểm M có OM = 3 cm. Vị trí của điểm M so với đường tròn (O) là gì?',
            'Given circle (O; 5 cm) and point M with OM = 3 cm, where does M lie relative to (O)?',
            [
              o('M nằm trong (O)', 'M lies inside (O)', 'Vì OM = 3 cm < R = 5 cm nên điểm M nằm trong đường tròn.', 'Since OM = 3 cm < R = 5 cm, M lies inside the circle.', true),
              o('M nằm trên (O)', 'M lies on (O)', 'Điểm nằm trên đường tròn khi OM = R = 5 cm.', 'M lies on the circle only when OM = 5 cm.'),
              o('M nằm ngoài (O)', 'M lies outside (O)', 'Điểm nằm ngoài đường tròn khi OM > 5 cm.', 'M lies outside only when OM > 5 cm.'),
              o('M trùng tâm O', 'M coincides with O', 'M trùng O chỉ khi OM = 0 cm, ở đây OM = 3 cm.', 'M coincides with O only when OM = 0.')
            ],
            'So sánh OM = 3 cm < 5 cm = R, suy ra điểm M nằm trong đường tròn (O).',
            'Since OM = 3 cm < 5 cm, point M lies inside circle (O).')
        },
        {
          review: 'm9-arc-length',
          question: q('m9-p5-2', 'compute',
            'Tính diện tích hình quạt tròn bán kính R = 6 cm, ứng với cung 60°.',
            'Find the area of a circular sector of radius R = 6 cm and central angle 60°.',
            [
              o('6π cm²', '6π cm²', 'S = (60/360) · π · 6² = (1/6) · 36π = 6π cm².', 'S = (60/360) · π · 6² = 6π cm².', true),
              o('2π cm²', '2π cm²', '2π cm là độ dài cung 60°; diện tích hình quạt dùng R² nên bằng 6π cm².', '2π is the arc length; sector area uses R² and equals 6π cm².'),
              o('36π cm²', '36π cm²', '36π cm² là diện tích cả hình tròn (360°), còn quạt 60° chỉ bằng 1/6.', '36π cm² is the full circle; 60° is one-sixth of it.'),
              o('12π cm²', '12π cm²', '12π cm là chu vi cả đường tròn; diện tích hình quạt 60° là 6π cm².', '12π is the full circumference, not the sector area.')
            ],
            'Diện tích hình quạt tròn: S = (60/360) · π · 6² = 6π (cm²).',
            'Sector area: S = (60/360) · π · 36 = 6π cm².',
            figSector)
        },
        {
          review: 'm9-line-circle',
          question: q('m9-p5-3', 'explain',
            'Đường thẳng d cách tâm O của đường tròn (O; 4 cm) một khoảng OH = 4 cm. Vị trí tương đối của d và (O) là gì?',
            'Line d is at distance OH = 4 cm from the centre O of circle (O; 4 cm). How do d and (O) relate?',
            [
              o('d tiếp xúc (O)', 'd is tangent to (O)', 'Khoảng cách từ tâm đến đường thẳng đúng bằng bán kính (4 = 4) nên d tiếp xúc (O).', 'Distance equals radius (4 = 4), so d is tangent to (O).', true),
              o('d cắt (O) tại hai điểm', 'd intersects (O) at 2 points', 'd cắt (O) tại hai điểm khi khoảng cách OH < 4 cm.', 'd intersects at two points only when OH < 4 cm.'),
              o('d không giao nhau với (O)', 'd does not meet (O)', 'd và (O) không giao nhau khi OH > 4 cm.', 'd misses the circle only when OH > 4 cm.'),
              o('d đi qua tâm O của đường tròn', 'd passes through centre O', 'd đi qua tâm O chỉ khi OH = 0 cm.', 'd passes through O only when OH = 0 cm.')
            ],
            'Vì khoảng cách từ tâm O đến d là OH = R = 4 cm nên d tiếp xúc với (O) tại H.',
            'Since OH = R = 4 cm, line d is tangent to circle (O).')
        },
        {
          review: 'm9-two-circles',
          question: q('m9-p5-4', 'compute',
            'Cho hai đường tròn (O; 5 cm) và (O\'; 3 cm) có khoảng cách hai tâm OO\' = 8 cm. Vị trí tương đối của hai đường tròn là gì?',
            'Circles (O; 5 cm) and (O\'; 3 cm) have centre distance OO\' = 8 cm. What is their relative position?',
            [
              o('Tiếp xúc ngoài', 'Externally tangent', 'Vì OO\' = 8 = 5 + 3 = R + r nên hai đường tròn tiếp xúc ngoài.', 'Since OO\' = 8 = 5 + 3 = R + r, they are externally tangent.', true),
              o('Tiếp xúc trong', 'Internally tangent', 'Tiếp xúc trong xảy ra khi OO\' = R − r = 2 cm.', 'Internally tangent occurs when OO\' = R − r = 2 cm.'),
              o('Cắt nhau tại hai điểm', 'Intersecting at two points', 'Cắt nhau khi R − r < OO\' < R + r (tức 2 < OO\' < 8).', 'They intersect when 2 < OO\' < 8.'),
              o('Ở ngoài nhau hoàn toàn', 'Completely outside each other', 'Ở ngoài nhau khi OO\' > R + r = 8 cm.', 'They lie outside each other when OO\' > 8 cm.')
            ],
            'Ta có R + r = 5 + 3 = 8 cm = OO\', nên hai đường tròn tiếp xúc ngoài.',
            'Since R + r = 5 + 3 = 8 = OO\', the two circles are externally tangent.',
            figTwoCircles)
        }
      ]
    }
  ];

  var written = [
    {
      id: 'w1',
      prompt: {
        vi: '**Bài 1** (1 điểm). Hai tổ may áo dài ở Huế trong tháng đầu may được tất cả 500 chiếc. Sang tháng thứ hai, tổ I vượt mức 10%, tổ II vượt mức 15% nên cả hai tổ may được 560 chiếc. Hỏi tháng đầu mỗi tổ may được bao nhiêu chiếc áo dài?',
        en: '**Problem 1** (1 pt). Two ao dai tailoring teams in Hue made 500 dresses in total during the first month. In the second month, Team I exceeded its output by 10% and Team II by 15%, making 560 dresses in total. How many dresses did each team make in the first month?'
      },
      solution: {
        vi: '• Gọi x, y (chiếc; x, y ∈ ℕ*, x, y < 500) là số áo dài tổ I và tổ II may trong tháng đầu. Ta có: x + y = 500 (0,25 điểm)\n' +
            '• Số áo vượt mức tháng hai là 560 − 500 = 60 chiếc, nên 0,1x + 0,15y = 60 ⇔ 2x + 3y = 1 200 (0,25 điểm)\n' +
            '• Từ 2(x + y) = 1 000 và 2x + 3y = 1 200, trừ từng vế được y = 200 ⇒ x = 300 (thoả mãn) (0,25 điểm)\n' +
            '• Kết luận: tháng đầu tổ I may **300 chiếc**, tổ II may **200 chiếc**. Kiểm tra: 330 + 230 = 560 (0,25 điểm)',
        en: '• Let x, y be the first-month outputs of Teams I and II: x + y = 500 (0.25 pts)\n' +
            '• Extra dresses in month 2: 0.1x + 0.15y = 60 ⇔ 2x + 3y = 1,200 (0.25 pts)\n' +
            '• Subtract 2x + 2y = 1,000 from 2x + 3y = 1,200 to get y = 200 and x = 300 (0.25 pts)\n' +
            '• Conclusion: Team I made **300**, Team II made **200**. Check: 330 + 230 = 560 (0.25 pts)'
      }
    },
    {
      id: 'w2',
      prompt: {
        vi: '**Bài 2** (1 điểm). Rút gọn biểu thức A = [1/(√x − 1) − 1/(√x + 1)] · (x − 1)/2 với x ≥ 0 và x ≠ 1.',
        en: '**Problem 2** (1 pt). Simplify A = [1/(√x − 1) − 1/(√x + 1)] · (x − 1)/2 for x ≥ 0 and x ≠ 1.'
      },
      solution: {
        vi: '• Quy đồng trong ngoặc với mẫu chung (√x − 1)(√x + 1) = x − 1 (0,25 điểm)\n' +
            '• Tử số trong ngoặc: (√x + 1) − (√x − 1) = 2 (0,25 điểm)\n' +
            '• Thay vào A: A = [2 / (x − 1)] · [(x − 1) / 2] (0,25 điểm)\n' +
            '• Rút gọn với x ≠ 1 ta được **A = 1** (0,25 điểm)',
        en: '• Common denominator inside brackets is (√x − 1)(√x + 1) = x − 1 (0.25 pts)\n' +
            '• Numerator: (√x + 1) − (√x − 1) = 2 (0.25 pts)\n' +
            '• Substitute into A: [2 / (x − 1)] · [(x − 1) / 2] (0.25 pts)\n' +
            '• Cancel for x ≠ 1 to get **A = 1** (0.25 pts)'
      }
    },
    {
      id: 'w3',
      prompt: {
        vi: '**Bài 3** (1 điểm). Cho đường tròn (O; 5 cm) và điểm A nằm ngoài (O) sao cho OA = 10 cm. Kẻ tiếp tuyến AB với đường tròn (O) (B là tiếp điểm).\na) Tính độ dài đoạn thẳng AB và số đo góc AOB.\nb) Tính độ dài cung nhỏ của (O) ứng với góc ở tâm AOB.',
        en: '**Problem 3** (1 pt). Given circle (O; 5 cm) and point A outside (O) with OA = 10 cm, draw tangent AB to (O) at B.\na) Find segment AB and angle AOB.\nb) Find the arc length of (O) subtended by central angle AOB.'
      },
      solution: {
        vi: '• a) Vì AB là tiếp tuyến của (O) tại B nên OB ⊥ AB ⇒ ΔOBA vuông tại B. Theo định lí Pythagore: AB = √(OA² − OB²) = √(100 − 25) = √75 = **5√3 cm** (0,25 điểm)\n' +
            '• Trong ΔOBA vuông tại B: cos(∠AOB) = OB / OA = 5 / 10 = 1/2 ⇒ **∠AOB = 60°** (0,25 điểm)\n' +
            '• b) Độ dài cung nhỏ ứng với góc ở tâm 60° của (O; 5 cm): l = (60 / 180) · π · 5 = **5π / 3 cm** (0,5 điểm)',
        en: '• a) Tangent AB ⊥ OB at B, so ΔOBA is right-angled at B: AB = √(10² − 5²) = √75 = **5√3 cm** (0.25 pts)\n' +
            '• cos(∠AOB) = OB / OA = 5 / 10 = 1/2 ⇒ **∠AOB = 60°** (0.25 pts)\n' +
            '• b) Arc length for 60° on radius 5 cm: l = (60 / 180) · π · 5 = **5π / 3 cm** (0.5 pts)'
      }
    }
  ];

  KL.semesterExams = KL.semesterExams || {};
  KL.semesterExams.math9 = {
    id: 'math9',
    grade: 9,
    groups: groups,
    written: written,
    title: { vi: 'Đề ôn học kỳ 1 · Toán 9', en: 'Semester 1 practice · Grade 9 maths' },
    entry: { vi: 'Làm đề ôn · 24 câu', en: 'Start practice · 24 questions' },
    intro: [
      { vi: '24 câu trắc nghiệm + 3 bài tự luận · khoảng 60 phút. Theo sách Toán 9 Kết nối tri thức, tập một (Chương I–V).', en: '24 multiple-choice questions + 3 written problems · about 60 minutes. Grade 9 maths (KNTT), book 1 (Chapters I–V).' },
      { vi: 'Mỗi phần có mục **Ôn nhanh**, con đọc trước khi làm. Bài tự luận con làm ra giấy, nộp xong mới xem lời giải có điểm từng ý để tự chấm.', en: 'Read **Quick recap** before each part. Solve the written problems on paper and check the step-by-step solutions after submitting.' }
    ]
  };
})(typeof window === 'undefined' ? globalThis : window);
