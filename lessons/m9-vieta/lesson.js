(function (root) {
  'use strict';
  var KL = root.KL;
  var q = function (vi, en) { return { vi: vi, en: en }; };
  var search = function (term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); };

  var PAPER = '#f8fafc';
  var INK = '#1e293b';
  var MUTED = '#64748b';
  var BLUE = '#2563eb';
  var GREEN = '#16a34a';
  var ORANGE = '#ea580c';
  var RED = '#dc2626';
  var PURPLE = '#7c3aed';

  var FIG_HOOK = '<svg viewBox="0 0 360 200" width="100%">' +
    '<rect width="360" height="200" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="44" y="54" width="272" height="96" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Mảnh đất hình chữ nhật</text>' +
    '<text class="en en-swap" x="180" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Rectangular plot</text>' +
    '<text class="vi" x="180" y="96" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">Diện tích P = 24 m²</text>' +
    '<text class="en en-swap" x="180" y="96" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">Area P = 24 m²</text>' +
    '<text class="vi" x="180" y="126" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Nửa chu vi S = 10 m</text>' +
    '<text class="en en-swap" x="180" y="126" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Half-perimeter S = 10 m</text>' +
    '<text class="vi" x="180" y="178" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">Tìm dài và rộng: u² − 10u + 24 = 0</text>' +
    '<text class="en en-swap" x="180" y="178" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">Find sides: u² − 10u + 24 = 0</text>' +
    '</g></svg>';

  var FIG_CHAIN_1 = '<svg viewBox="0 0 360 190" width="100%">' +
    '<rect width="360" height="190" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="20" y="20" width="320" height="44" rx="8" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="1.8"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="48" text-anchor="middle" font-size="16" font-weight="700" fill="' + ORANGE + '">Điều kiện bắt buộc: Δ = b² − 4ac ≥ 0</text>' +
    '<text class="en en-swap" x="180" y="48" text-anchor="middle" font-size="16" font-weight="700" fill="' + ORANGE + '">Required check: Δ = b² − 4ac ≥ 0</text>' +
    '</g>' +
    '<rect x="20" y="84" width="152" height="82" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    '<rect x="188" y="84" width="152" height="82" rx="8" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="1.8"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="96" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Tổng hai nghiệm</text>' +
    '<text class="en en-swap" x="96" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Sum of roots</text>' +
    '<text class="vi" x="264" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Tích hai nghiệm</text>' +
    '<text class="en en-swap" x="264" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Product of roots</text>' +
    '</g>' +
    '<text x="96" y="148" text-anchor="middle" font-size="18" font-weight="700" fill="' + BLUE + '">x₁ + x₂ = −b/a</text>' +
    '<text x="264" y="148" text-anchor="middle" font-size="18" font-weight="700" fill="' + GREEN + '">x₁ · x₂ = c/a</text>' +
    '</svg>';

  var FIG_CHAIN_2 = '<svg viewBox="0 0 360 190" width="100%">' +
    '<rect width="360" height="190" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="18" y="20" width="324" height="68" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    '<rect x="18" y="104" width="324" height="68" rx="8" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="1.8"/>' +
    '<text x="180" y="46" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">a + b + c = 0</text>' +
    '<text x="180" y="74" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">⇒ x₁ = 1 ;  x₂ = c/a</text>' +
    '<text x="180" y="130" text-anchor="middle" font-size="16" font-weight="700" fill="' + PURPLE + '">a − b + c = 0</text>' +
    '<text x="180" y="158" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">⇒ x₁ = −1 ;  x₂ = −c/a</text>' +
    '</svg>';

  var FIG_CHAIN_3 = '<svg viewBox="0 0 360 190" width="100%">' +
    '<rect width="360" height="190" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="20" y="18" width="320" height="50" rx="8" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="1.8"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="49" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">Hai số có tổng S, tích P</text>' +
    '<text class="en en-swap" x="180" y="49" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">Two numbers with sum S, prod P</text>' +
    '</g>' +
    '<text x="180" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="' + BLUE + '">u² − Su + P = 0</text>' +
    '<rect x="44" y="128" width="272" height="44" rx="8" fill="#fef2f2" stroke="' + RED + '" stroke-width="1.8"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="156" text-anchor="middle" font-size="16" font-weight="700" fill="' + RED + '">Tồn tại khi S² − 4P ≥ 0</text>' +
    '<text class="en en-swap" x="180" y="156" text-anchor="middle" font-size="16" font-weight="700" fill="' + RED + '">Exists iff S² − 4P ≥ 0</text>' +
    '</g></svg>';

  var FIG_CONNECT = '<svg viewBox="0 0 360 190" width="100%">' +
    '<rect width="360" height="190" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="18" y="26" width="142" height="134" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    '<rect x="200" y="26" width="142" height="134" rx="8" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="1.8"/>' +
    '<line x1="164" y1="93" x2="196" y2="93" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<polygon points="198,93 190,88 190,98" fill="' + INK + '"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="89" y="56" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Kiểm tra Δ</text>' +
    '<text class="en en-swap" x="89" y="56" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Check Δ</text>' +
    '<text class="vi" x="271" y="56" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Dùng Viète</text>' +
    '<text class="en en-swap" x="271" y="56" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Apply Vieta</text>' +
    '</g>' +
    '<text x="89" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Δ = b² − 4ac</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="89" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">Δ &lt; 0: Dừng!</text>' +
    '<text class="en en-swap" x="89" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">Δ &lt; 0: Stop!</text>' +
    '</g>' +
    '<text x="271" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">S = −b/a</text>' +
    '<text x="271" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">P = c/a</text>' +
    '</svg>';

  var FIG_APPLY = '<svg viewBox="0 0 360 195" width="100%">' +
    '<rect width="360" height="195" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="46" y="42" width="268" height="104" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="28" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Thiết kế sân vườn chữ nhật</text>' +
    '<text class="en en-swap" x="180" y="28" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Rectangular garden design</text>' +
    '<text class="vi" x="180" y="86" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">Chu vi = 26 m ⇒ S = 13 m</text>' +
    '<text class="en en-swap" x="180" y="86" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">Perimeter = 26 m ⇒ S = 13 m</text>' +
    '<text class="vi" x="180" y="118" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">Diện tích P = 40 m²</text>' +
    '<text class="en en-swap" x="180" y="118" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">Area P = 40 m²</text>' +
    '<text class="vi" x="180" y="176" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">Kiểm tra: S² − 4P = 169 − 160 = 9 ≥ 0</text>' +
    '<text class="en en-swap" x="180" y="176" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">Check: S² − 4P = 169 − 160 = 9 ≥ 0</text>' +
    '</g></svg>';

  KL.registerLesson({
    id: 'm9-vieta',
    version: 1,
    minutes: 30,
    summary: q(
      'Làm sao tính tổng, tích nghiệm hay nhẩm nghiệm phương trình bậc hai mà không cần công thức nghiệm?',
      'How can you find the sum, product, or mental roots of a quadratic without the quadratic formula?'
    ),
    terms: [
      { vi: 'Định lí Viète', en: 'Vieta’s theorem', note: q('Khi Δ ≥ 0, hai nghiệm x₁, x₂ thỏa mãn x₁ + x₂ = −b/a và x₁x₂ = c/a.', 'When Δ ≥ 0, roots satisfy x₁ + x₂ = −b/a and x₁x₂ = c/a.') },
      { vi: 'Nhẩm nghiệm đặc biệt', en: 'Mental root shortcut', note: q('a + b + c = 0 cho nghiệm 1 và c/a; a − b + c = 0 cho nghiệm −1 và −c/a.', 'a + b + c = 0 gives 1 and c/a; a − b + c = 0 gives −1 and −c/a.') },
      { vi: 'Tìm hai số biết tổng và tích', en: 'Find two numbers from sum and product', note: q('Hai số có tổng S, tích P là nghiệm của u² − Su + P = 0 (điều kiện S² ≥ 4P).', 'Two numbers with sum S and product P solve u² − Su + P = 0 (requires S² ≥ 4P).') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Định lí Viète', en: 'Vieta theorem' }, url: 'https://www.youtube.com/watch?v=jEjGpah-D9M' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Nhẩm nghiệm, tìm hai số', en: 'Quick roots, two numbers' }, url: 'https://www.youtube.com/watch?v=0mLihGlVYNg' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Bài 20 Chương VI', en: 'Lesson 20, Chapter VI' }, url: 'https://www.youtube.com/watch?v=KAJqkJsIvoE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vieta’s formulas for quadratics', 'Vieta’s formulas for quadratics'), url: search('Vieta formulas quadratic equations explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Sum and product of roots shortcuts', 'Sum and product of roots shortcuts'), url: search('sum and product of roots quadratic shortcut') }
    ],
    steps: {
      hook: {
        scenario: q('Bác An muốn rào một mảnh đất hình chữ nhật có nửa chu vi 10 m và diện tích 24 m².', 'Mr. An wants to fence a rectangular plot with half-perimeter 10 m and area 24 m².'),
        figure: { svg: FIG_HOOK, alt: q('Mảnh đất chữ nhật nửa chu vi 10 m, diện tích 24 m²', 'Rectangular plot with half-perimeter 10 m and area 24 m²') },
        text: q('Chiều dài và chiều rộng là hai số có tổng bằng 10 và tích bằng 24.', 'The length and width are two numbers whose sum is 10 and product is 24.'),
        prompt: q('Cặp kích thước nào thỏa mãn đồng thời tổng bằng 10 và tích bằng 24?', 'Which pair of dimensions has sum 10 and product 24?'),
        options: [
          { text: q('6 m và 4 m.', '6 m and 4 m.') },
          { text: q('8 m và 3 m vì tích của chúng bằng 24 m².', '8 m and 3 m since their product is 24 m².') },
          { text: q('7 m và 3 m vì tổng của chúng bằng 10 m.', '7 m and 3 m since their sum is 10 m.') }
        ],
        answer: 0,
        reveal: q('Đúng rồi! 6 + 4 = 10 và 6 · 4 = 24 — chính là hai nghiệm của phương trình u² − 10u + 24 = 0 theo định lí Viète.', 'Right! 6 + 4 = 10 and 6 · 4 = 24 — the exact roots of u² − 10u + 24 = 0 via Vieta’s theorem.')
      },
      explore: {
        intro: q('Kéo thanh trượt S (tổng) và P (tích) để xem khi nào tồn tại hai số thỏa mãn điều kiện S² − 4P ≥ 0.', 'Adjust sum S and product P to see when two real numbers exist under S² − 4P ≥ 0.'),
        widget: 'm9-vieta/two-numbers',
        tasks: [
          { id: 'find-no-solution', auto: true, text: q('Chọn một cặp S, P sao cho S² − 4P < 0 để thấy trường hợp không tồn tại hai số.', 'Pick S and P with S² − 4P < 0 to observe when no real pair exists.') },
          { id: 'find-double', auto: true, text: q('Chọn S = 6, P = 9 (hoặc cặp có S² = 4P) để nhận hai số bằng nhau.', 'Choose S = 6, P = 9 (or any S² = 4P) to get two equal numbers.') },
          { id: 'find-pair', auto: true, text: q('Thử một cặp S, P khác có Δ > 0 để đọc hai nghiệm u₁, u₂.', 'Try another pair with Δ > 0 to read the two roots u₁, u₂.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba ứng dụng cốt lõi của định lí Viète', 'Three core uses of Vieta’s theorem'),
            items: [
              { svg: FIG_CHAIN_1, alt: q('Công thức tổng và tích nghiệm kèm điều kiện Δ ≥ 0', 'Sum and product formulas with Δ ≥ 0 check'), text: q('Khi Δ ≥ 0, hai nghiệm thỏa mãn x₁+x₂ = −b/a và x₁x₂ = c/a.', 'When Δ ≥ 0, the roots satisfy x₁+x₂ = −b/a and x₁x₂ = c/a.') },
              { svg: FIG_CHAIN_2, alt: q('Hai quy tắc nhẩm nghiệm nhanh theo tổng hệ số', 'Two mental root rules from coefficients'), text: q('Nếu a+b+c=0 thì nghiệm 1 và c/a; nếu a−b+c=0 thì nghiệm −1 và −c/a.', 'If a+b+c=0 roots are 1 and c/a; if a−b+c=0 roots are −1 and −c/a.') },
              { svg: FIG_CHAIN_3, alt: q('Tìm hai số biết tổng S và tích P qua u² - Su + P = 0', 'Finding two numbers from S and P via u² - Su + P = 0'), text: q('Hai số có tổng S, tích P là nghiệm u² − Su + P = 0, chỉ tồn tại khi S² ≥ 4P.', 'Two numbers with sum S and product P solve u² − Su + P = 0 iff S² ≥ 4P.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Luôn kiểm tra Δ ≥ 0 trước khi viết x₁ + x₂ = −b/a! Ví dụ x² + x + 5 = 0 có Δ = 1 − 20 = −19 < 0 (vô nghiệm), nên không được dùng Viète.', 'Always check Δ ≥ 0 before writing x₁ + x₂ = −b/a! For x² + x + 5 = 0, Δ = −19 < 0 (no real roots), so Vieta does not apply.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Cẩn thận dấu trừ ở tổng nghiệm: x₁ + x₂ = −b/a (chứ không phải b/a). Ví dụ với 2x² − 7x + 3 = 0, b = −7 nên x₁ + x₂ = −(−7)/2 = 7/2.', 'Watch the minus sign in the sum: x₁ + x₂ = −b/a (not b/a). In 2x² − 7x + 3 = 0, b = −7 gives x₁ + x₂ = 7/2.')
          },
          {
            type: 'check',
            question: {
              id: 'm9vt-chk-1',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Phương trình 2x² − 5x + 2 = 0 có Δ = 9 > 0. Tổng và tích hai nghiệm lần lượt là bao nhiêu?', 'Equation 2x² − 5x + 2 = 0 has Δ = 9 > 0. What are the sum and product of its roots?'),
              options: [
                { text: q('Tổng bằng −5/2 và tích bằng 1 vì giữ nguyên dấu của b.', 'Sum −5/2 and product 1 by keeping the sign of b.'), feedback: q('Quên dấu trừ trong −b/a: ở đây b = −5 nên −b/a = 5/2.', 'Forgot the minus in −b/a: since b = −5, −b/a = 5/2.') },
                { text: q('Tổng bằng 5/2 và tích bằng 1.', 'Sum 5/2 and product 1.'), correct: true, feedback: q('Chính xác! x₁ + x₂ = −(−5)/2 = 5/2 và x₁x₂ = 2/2 = 1.', 'Correct! x₁ + x₂ = 5/2 and x₁x₂ = 2/2 = 1.') },
                { text: q('Tổng bằng 5 và tích bằng 2 vì quên chia cho hệ số a = 2.', 'Sum 5 and product 2 by forgetting to divide by a = 2.'), feedback: q('Cả tổng và tích đều phải chia cho a = 2.', 'Both sum and product must be divided by a = 2.') },
                { text: q('Tổng bằng 1 và tích bằng 5/2 do đảo ngược hai công thức.', 'Sum 1 and product 5/2 by swapping the formulas.'), feedback: q('Tổng là −b/a = 5/2, còn tích mới là c/a = 1.', 'Sum is −b/a = 5/2 and product is c/a = 1.') }
              ],
              explain: q('Với a = 2, b = −5, c = 2 và Δ = 9 > 0: x₁ + x₂ = −(−5)/2 = 5/2; x₁x₂ = 2/2 = 1.', 'With a = 2, b = −5, c = 2 and Δ = 9 > 0: sum = 5/2, product = 1.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9vt-chk-2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Có tồn tại hai số thực có tổng S = 4 và tích P = 5 hay không?', 'Do two real numbers exist with sum S = 4 and product P = 5?'),
              options: [
                { text: q('Có, đó là hai số 2 và 2 vì tổng của chúng bằng 4.', 'Yes, 2 and 2 since their sum is 4.'), feedback: q('2 · 2 = 4 ≠ 5; tích lớn nhất khi tổng bằng 4 chỉ là 4.', '2 · 2 = 4 ≠ 5; the maximum product for sum 4 is 4.') },
                { text: q('Không, vì S² − 4P = 16 − 20 = −4 < 0.', 'No, because S² − 4P = 16 − 20 = −4 < 0.'), correct: true, feedback: q('Chuẩn xác! Điều kiện tồn tại là S² ≥ 4P; ở đây 16 < 20 nên không có hai số thực nào.', 'Exact! Existence requires S² ≥ 4P; here 16 < 20 so no real pair exists.') },
                { text: q('Có, vì phương trình u² − 4u + 5 = 0 luôn có hai nghiệm trái dấu.', 'Yes, because u² − 4u + 5 = 0 always has two opposite-sign roots.'), feedback: q('P = 5 > 0 không tạo hai nghiệm trái dấu, mà Δ = −4 < 0 nên vô nghiệm.', 'P = 5 > 0 does not give opposite signs; Δ = −4 < 0 means no real roots.') },
                { text: q('Có, đó là 5 và −1 vì tổng bằng 4.', 'Yes, 5 and −1 since their sum is 4.'), feedback: q('Tích của 5 và −1 là −5, không phải +5.', 'The product of 5 and −1 is −5, not +5.') }
              ],
              explain: q('Kiểm tra S² − 4P = 4² − 4 · 5 = −4 < 0 nên không tồn tại hai số thực thỏa mãn.', 'Since S² − 4P = 16 − 20 = −4 < 0, no two real numbers satisfy this.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: FIG_CHAIN_1, alt: q('Tóm tắt định lí Viète và điều kiện Δ ≥ 0', 'Summary of Vieta’s theorem and Δ ≥ 0') },
        keyPoints: [
          { svg: FIG_CHAIN_1, alt: q('Tổng và tích nghiệm', 'Sum and product of roots'), text: q('Khi Δ ≥ 0: x₁ + x₂ = −b/a và x₁x₂ = c/a.', 'When Δ ≥ 0: x₁ + x₂ = −b/a and x₁x₂ = c/a.') },
          { svg: FIG_CHAIN_2, alt: q('Nhẩm nghiệm đặc biệt', 'Mental roots'), text: q('a+b+c=0 ⇒ x₁=1, x₂=c/a; a−b+c=0 ⇒ x₁=−1, x₂=−c/a.', 'a+b+c=0 ⇒ 1, c/a; a−b+c=0 ⇒ −1, −c/a.') },
          { svg: FIG_CHAIN_3, alt: q('Tìm hai số biết S và P', 'Find two numbers'), text: q('Tổng S, tích P ⇒ giải u²−Su+P=0 khi S² ≥ 4P.', 'Sum S, product P ⇒ solve u²−Su+P=0 if S² ≥ 4P.') },
          { svg: FIG_CONNECT, alt: q('Kiểm tra Δ trước', 'Check Δ first'), text: q('Luôn kiểm tra Δ ≥ 0 trước khi áp dụng định lí Viète.', 'Always verify Δ ≥ 0 before applying Vieta’s theorem.') }
        ],
        links: [
          { lesson: 'm9-quadratic', note: q('Biệt thức Δ trong bài Phương trình bậc hai quyết định điều kiện áp dụng định lí Viète.', 'The discriminant Δ from Quadratic Equations determines when Vieta applies.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm9vt-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Nhẩm nghiệm của phương trình 3x² − 7x + 4 = 0 bằng quy tắc hệ số:', 'Find the roots of 3x² − 7x + 4 = 0 mentally using the coefficient rule:'),
            options: [
              { text: q('x₁ = −1 và x₂ = −4/3 vì a − b + c = 0.', 'x₁ = −1 and x₂ = −4/3 because a − b + c = 0.'), feedback: q('Kiểm tra lại: a + b + c = 3 + (−7) + 4 = 0, không phải a − b + c.', 'Recheck: a + b + c = 3 − 7 + 4 = 0, not a − b + c.') },
              { text: q('x₁ = 1 và x₂ = 4/3.', 'x₁ = 1 and x₂ = 4/3.'), correct: true, feedback: q('Nhanh và chuẩn! Vì a + b + c = 3 − 7 + 4 = 0 nên x₁ = 1, x₂ = c/a = 4/3.', 'Fast and accurate! Since a + b + c = 0, x₁ = 1 and x₂ = c/a = 4/3.') },
              { text: q('x₁ = 1 và x₂ = −4/3 vì đổi dấu hệ số c.', 'x₁ = 1 and x₂ = −4/3 by flipping sign of c.'), feedback: q('Khi a + b + c = 0 thì nghiệm thứ hai là c/a = 4/3 (dương).', 'When a + b + c = 0, the second root is +c/a = 4/3.') },
              { text: q('x₁ = 1 và x₂ = 3/4 do lấy nhầm tỉ số a/c.', 'x₁ = 1 and x₂ = 3/4 by taking a/c.'), feedback: q('Nghiệm thứ hai là c/a = 4/3, không phải a/c.', 'The second root is c/a = 4/3, not a/c.') }
            ],
            explain: q('Ta có a + b + c = 3 + (−7) + 4 = 0 nên phương trình có hai nghiệm x₁ = 1 và x₂ = c/a = 4/3.', 'Since a + b + c = 3 − 7 + 4 = 0, the roots are x₁ = 1 and x₂ = c/a = 4/3.')
          },
          {
            id: 'm9vt-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Hùng viết: "Phương trình x² + 2x + 5 = 0 có tổng hai nghiệm x₁ + x₂ = −2 và tích x₁x₂ = 5." Hùng sai ở đâu?', 'Hung wrote: "x² + 2x + 5 = 0 has root sum −2 and product 5." Where is Hung wrong?'),
            options: [
              { text: q('Hùng tính sai dấu tổng nghiệm, phải là +2 mới đúng.', 'Hung got the sign of the sum wrong; it should be +2.'), feedback: q('Công thức −b/a cho −2 là đúng công thức, nhưng lỗi nằm ở điều kiện tồn tại nghiệm.', '−b/a = −2 matches the formula, but the error is forgetting the existence check.') },
              { text: q('Phương trình vô nghiệm (Δ = −16 < 0) nên không áp dụng được Viète.', 'The equation has no real roots (Δ = −16 < 0), so Vieta cannot be applied.'), correct: true, feedback: q('Phát hiện xuất sắc! Δ = 2² − 4·1·5 = −16 < 0 nên không có x₁, x₂ thực để tính tổng tích.', 'Great catch! Δ = 4 − 20 = −16 < 0, so no real roots exist.') },
              { text: q('Hùng quên chia cả hai vế cho hệ số a để rút gọn.', 'Hung forgot to divide both formulas by a.'), feedback: q('Ở đây a = 1 nên chia cho a không làm thay đổi kết quả.', 'Here a = 1, so dividing by a changes nothing.') },
              { text: q('Hùng nhầm hệ số c = 5 với hệ số b = 2.', 'Hung swapped c = 5 with b = 2.'), feedback: q('Hùng xác định đúng a = 1, b = 2, c = 5 nhưng bỏ qua bước kiểm tra Δ.', 'Hung read a, b, c correctly but skipped checking Δ.') }
            ],
            explain: q('Trước khi dùng Viète phải kiểm tra Δ = b² − 4ac ≥ 0. Với x² + 2x + 5 = 0, Δ = −16 < 0 nên phương trình vô nghiệm.', 'Always check Δ ≥ 0 first. Here Δ = −16 < 0 so there are no real roots.')
          },
          {
            id: 'm9vt-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Biết x₁, x₂ là hai nghiệm của x² − 6x + 5 = 0. Giá trị của biểu thức x₁² + x₂² là bao nhiêu?', 'Let x₁, x₂ be the roots of x² − 6x + 5 = 0. What is x₁² + x₂²?'),
            options: [
              { text: q('36 vì lấy bình phương của tổng x₁ + x₂ = 6.', '36 by squaring the sum x₁ + x₂ = 6.'), feedback: q('(x₁ + x₂)² = x₁² + 2x₁x₂ + x₂², còn phải trừ đi 2x₁x₂.', '(x₁ + x₂)² includes +2x₁x₂, so subtract 2x₁x₂.') },
              { text: q('26.', '26.'), correct: true, feedback: q('Chính xác! x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 6² − 2·5 = 36 − 10 = 26.', 'Right! x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 36 − 10 = 26.') },
              { text: q('46 vì cộng thêm 2x₁x₂ thay vì trừ đi.', '46 by adding 2x₁x₂ instead of subtracting.'), feedback: q('Cần trừ 2x₁x₂: 36 − 10 = 26.', 'Subtract 2x₁x₂: 36 − 10 = 26.') },
              { text: q('31 vì chỉ trừ một lần tích x₁x₂ = 5.', '31 by subtracting x₁x₂ only once.'), feedback: q('Hằng đẳng thức có hệ số 2 trước x₁x₂ nên phải trừ 2·5 = 10.', 'The identity has 2x₁x₂, so subtract 2·5 = 10.') }
            ],
            explain: q('Ta có Δ = 16 > 0, x₁ + x₂ = 6, x₁x₂ = 5. Do đó x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 36 − 10 = 26.', 'Δ = 16 > 0, S = 6, P = 5, so x₁² + x₂² = S² − 2P = 36 − 10 = 26.')
          },
          {
            id: 'm9vt-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu giữ nguyên tổng S = 8 và tăng dần tích P lên, giá trị lớn nhất của P để vẫn tồn tại hai số thực là bao nhiêu?', 'Keeping sum S = 8 fixed and increasing product P, what is the largest P for which two real numbers still exist?'),
            options: [
              { text: q('P = 16.', 'P = 16.'), correct: true, feedback: q('Chuẩn xác! S² − 4P ≥ 0 ⇔ 64 − 4P ≥ 0 ⇔ P ≤ 16 (khi đó hai số là 4 và 4).', 'Exact! S² − 4P ≥ 0 ⇒ 64 ≥ 4P ⇒ P ≤ 16 (both numbers equal 4).') },
              { text: q('P = 64 vì lấy bình phương của tổng S = 8.', 'P = 64 by squaring sum S = 8.'), feedback: q('Điều kiện là 4P ≤ S², tức P ≤ S²/4 = 16.', 'The bound is 4P ≤ S², so P ≤ 16.') },
              { text: q('P = 32 vì chia đôi bình phương của S.', 'P = 32 by halving S².'), feedback: q('Phải chia S² cho 4, không phải chia cho 2.', 'Divide S² by 4, not by 2.') },
              { text: q('Không có giới hạn trên vì P có thể lớn tùy ý.', 'No upper bound since P can be arbitrarily large.'), feedback: q('Khi P > 16 thì S² − 4P < 0 nên phương trình u² − 8u + P = 0 vô nghiệm.', 'For P > 16, S² − 4P < 0 so no real pair exists.') }
            ],
            explain: q('Điều kiện S² − 4P ≥ 0 cho 8² − 4P ≥ 0 ⇒ P ≤ 16. Dấu bằng đạt tại hai số bằng nhau 4 và 4.', 'S² − 4P ≥ 0 gives 64 − 4P ≥ 0 ⇒ P ≤ 16, achieved when both numbers are 4.')
          },
          {
            id: 'm9vt-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: FIG_CONNECT, alt: q('Quy trình kiểm tra biệt thức Δ trước khi dùng Viète', 'Flowchart: check discriminant Δ before applying Vieta') },
            prompt: q('Dựa vào sơ đồ nối với bài Phương trình bậc hai, điều kiện nào về hệ số a và c bảo đảm phương trình ax² + bx + c = 0 luôn có hai nghiệm trái dấu?', 'From the connection to Quadratic Equations, which condition on a and c guarantees two opposite-sign roots?'),
            options: [
              { text: q('a · c < 0 (a và c trái dấu).', 'a · c < 0 (a and c have opposite signs).'), correct: true, feedback: q('Rất sắc bén! Khi ac < 0 thì Δ = b² − 4ac > 0 và tích x₁x₂ = c/a < 0, nên chắc chắn có hai nghiệm trái dấu.', 'Sharp! When ac < 0, Δ = b² − 4ac > 0 and x₁x₂ = c/a < 0, guaranteeing opposite-sign roots.') },
              { text: q('a · c > 0 vì hai hệ số cùng dấu luôn làm Δ dương.', 'a · c > 0 since same-sign coefficients always make Δ positive.'), feedback: q('Khi ac > 0 thì tích x₁x₂ = c/a > 0 (cùng dấu) và Δ thậm chí có thể âm.', 'When ac > 0, roots have the same sign and Δ can even be negative.') },
              { text: q('b = 0 vì khi đó tổng hai nghiệm x₁ + x₂ luôn bằng 0.', 'b = 0 since the root sum is then zero.'), feedback: q('Nếu b = 0 và ac > 0 (như x² + 4 = 0) thì phương trình vô nghiệm.', 'If b = 0 and ac > 0 (like x² + 4 = 0), there are no real roots.') },
              { text: q('a + b + c = 0 vì chắc chắn có một nghiệm bằng 1.', 'a + b + c = 0 since one root is definitely 1.'), feedback: q('Nghiệm còn lại là c/a có thể dương (cùng dấu với 1).', 'The other root c/a can also be positive.') }
            ],
            explain: q('Khi ac < 0 thì −4ac > 0 kéo theo Δ = b² − 4ac > 0 (luôn có 2 nghiệm phân biệt), đồng thời x₁x₂ = c/a < 0 nên hai nghiệm trái dấu.', 'ac < 0 forces Δ > 0 and x₁x₂ = c/a < 0, guaranteeing two opposite-sign roots.')
          },
          {
            id: 'm9vt-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Phương trình 5x² + 8x + 3 = 0 thỏa mãn điều kiện nhẩm nghiệm nào?', 'Which mental-root rule applies to 5x² + 8x + 3 = 0?'),
            options: [
              { text: q('a + b + c = 0 nên một nghiệm là 1 và nghiệm kia là 3/5.', 'a + b + c = 0 so roots are 1 and 3/5.'), feedback: q('5 + 8 + 3 = 16 ≠ 0.', '5 + 8 + 3 = 16 ≠ 0.') },
              { text: q('a − b + c = 0 nên x₁ = −1 và x₂ = −3/5.', 'a − b + c = 0 so x₁ = −1 and x₂ = −3/5.'), correct: true, feedback: q('Đúng rồi! 5 − 8 + 3 = 0 suy ra x₁ = −1 và x₂ = −c/a = −3/5.', 'Right! 5 − 8 + 3 = 0 gives x₁ = −1 and x₂ = −c/a = −3/5.') },
              { text: q('a − b + c = 0 nên x₁ = −1 và x₂ = 3/5.', 'a − b + c = 0 so x₁ = −1 and x₂ = 3/5.'), feedback: q('Quên dấu trừ ở nghiệm thứ hai: x₂ = −c/a = −3/5.', 'Forgot the minus sign: x₂ = −c/a = −3/5.') },
              { text: q('Không thỏa mãn quy tắc nhẩm nào vì mọi hệ số đều dương.', 'Neither rule applies since all coefficients are positive.'), feedback: q('Vẫn kiểm tra a − b + c = 5 − 8 + 3 = 0 được!', 'Check a − b + c = 5 − 8 + 3 = 0 — it works!') }
            ],
            explain: q('Vì a − b + c = 5 − 8 + 3 = 0 nên phương trình có hai nghiệm x₁ = −1 và x₂ = −c/a = −3/5.', 'Since a − b + c = 5 − 8 + 3 = 0, the roots are x₁ = −1 and x₂ = −3/5.')
          }
        ]
      },
      apply: {
        intro: q('Một khu vườn hình chữ nhật cần thiết kế với chu vi 26 m và diện tích 40 m².', 'A rectangular garden must be designed with perimeter 26 m and area 40 m².'),
        figure: { svg: FIG_APPLY, alt: q('Sân vườn chữ nhật có nửa chu vi 13 m và diện tích 40 m²', 'Rectangular garden with half-perimeter 13 m and area 40 m²') },
        mission: q('Dùng ứng dụng tìm hai số khi biết tổng và tích để xác định kích thước khu vườn.', 'Use the sum-and-product theorem to determine the garden dimensions.'),
        questions: [
          {
            id: 'm9vt-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Chiều dài và chiều rộng khu vườn là nghiệm của phương trình nào?', 'The garden’s length and width are roots of which equation?'),
            options: [
              { text: q('u² − 26u + 40 = 0 vì chu vi bằng 26 m và diện tích 40 m².', 'u² − 26u + 40 = 0 using perimeter 26 m and area 40 m².'), feedback: q('Tổng chiều dài và chiều rộng là nửa chu vi 26 : 2 = 13 m, không phải 26 m.', 'Length + width is half the perimeter (13 m), not 26 m.') },
              { text: q('u² − 13u + 40 = 0.', 'u² − 13u + 40 = 0.'), correct: true, feedback: q('Chuẩn! Nửa chu vi S = 26 : 2 = 13 và diện tích P = 40 nên phương trình là u² − 13u + 40 = 0.', 'Correct! S = 13 and P = 40 give u² − 13u + 40 = 0.') },
              { text: q('u² + 13u + 40 = 0 vì tổng và tích đều là số dương.', 'u² + 13u + 40 = 0 since both sum and product are positive.'), feedback: q('Công thức là u² − Su + P = 0 (có dấu trừ trước Su).', 'The formula is u² − Su + P = 0 with a minus before Su.') },
              { text: q('u² − 40u + 13 = 0 vì diện tích lớn hơn nửa chu vi.', 'u² − 40u + 13 = 0 since area is larger than half-perimeter.'), feedback: q('Đừng đổi chỗ S và P: S = 13 đi với u, P = 40 là hằng số tự do.', 'Keep S = 13 on the u term and P = 40 as the constant.') }
            ],
            explain: q('Nửa chu vi S = 13 m, diện tích P = 40 m² nên hai cạnh là nghiệm của u² − 13u + 40 = 0.', 'Half-perimeter S = 13 and area P = 40 yield u² − 13u + 40 = 0.')
          },
          {
            id: 'm9vt-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giải phương trình trên, chiều dài và chiều rộng của khu vườn là bao nhiêu?', 'Solving that equation, what are the length and width of the garden?'),
            options: [
              { text: q('10 m và 4 m vì tích của chúng bằng 40 m².', '10 m and 4 m since their product is 40 m².'), feedback: q('10 + 4 = 14 ≠ 13.', '10 + 4 = 14 ≠ 13.') },
              { text: q('8 m và 5 m.', '8 m and 5 m.'), correct: true, feedback: q('Chính xác! Δ = 13² − 4·40 = 9, cho hai nghiệm (13 + 3)/2 = 8 m và (13 − 3)/2 = 5 m.', 'Spot on! Δ = 9 gives (13 + 3)/2 = 8 m and (13 − 3)/2 = 5 m.') },
              { text: q('9 m và 4 m vì tổng của chúng bằng 13 m.', '9 m and 4 m since their sum is 13 m.'), feedback: q('9 · 4 = 36 ≠ 40.', '9 · 4 = 36 ≠ 40.') },
              { text: q('Không thiết kế được vì diện tích 40 m² quá lớn.', 'Impossible because 40 m² is too large.'), feedback: q('S² − 4P = 169 − 160 = 9 ≥ 0 nên vẫn thiết kế được.', 'S² − 4P = 9 ≥ 0, so a valid design exists.') }
            ],
            explain: q('Từ u² − 13u + 40 = 0 có Δ = 9 ⇒ u₁ = 8, u₂ = 5. Vậy khu vườn dài 8 m, rộng 5 m.', 'From u² − 13u + 40 = 0, Δ = 9 gives u₁ = 8 m and u₂ = 5 m.')
          },
          {
            id: 'm9vt-a3',
            type: 'open',
            kind: 'explain',
            prompt: q('Nếu chủ nhà muốn giữ chu vi 26 m nhưng tăng diện tích lên 45 m², có làm được không? Giải thích bằng điều kiện S² ≥ 4P.', 'If the owner keeps perimeter 26 m but wants area 45 m², is it possible? Explain using S² ≥ 4P.'),
            points: [
              q('Nửa chu vi vẫn là S = 13 m, diện tích mới P = 45 m².', 'Half-perimeter stays S = 13 m, new area P = 45 m².'),
              q('Tính S² − 4P = 13² − 4 · 45 = 169 − 180 = −11 < 0.', 'Compute S² − 4P = 169 − 180 = −11 < 0.'),
              q('Kết luận không tồn tại hình chữ nhật thỏa mãn (diện tích tối đa chỉ là 42,25 m²).', 'Conclude no such rectangle exists (max area is 42.25 m²).')
            ],
            model: q('Không làm được. Với S = 13 và P = 45 ta có S² − 4P = 169 − 180 = −11 < 0 nên không tồn tại hai số thực thỏa mãn.', 'Not possible. With S = 13 and P = 45, S² − 4P = −11 < 0, so no real dimensions exist.'),
            explain: q('Điều kiện S² ≥ 4P đặt giới hạn diện tích tối đa là S²/4 = 42,25 m² khi khu vườn là hình vuông cạnh 6,5 m.', 'S² ≥ 4P caps the maximum area at S²/4 = 42.25 m² for a 6.5 m square.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'r-vt-1', front: q('Phát biểu định lí Viète cho ax² + bx + c = 0 (a ≠ 0)?', 'State Vieta’s theorem for ax² + bx + c = 0 (a ≠ 0).'), back: q('Nếu Δ ≥ 0 thì x₁ + x₂ = −b/a và x₁x₂ = c/a.', 'If Δ ≥ 0, then x₁ + x₂ = −b/a and x₁x₂ = c/a.'), figure: { svg: FIG_CHAIN_1, alt: q('Công thức Viète', 'Vieta formulas') } },
          { id: 'r-vt-2', front: q('Vì sao phải kiểm tra Δ ≥ 0 trước khi dùng Viète?', 'Why check Δ ≥ 0 before applying Vieta?'), back: q('Nếu Δ < 0 thì phương trình vô nghiệm thực, không tồn tại x₁, x₂.', 'If Δ < 0, no real roots x₁, x₂ exist.'), figure: { svg: FIG_CONNECT, alt: q('Kiểm tra Δ trước', 'Check Δ first') } },
          { id: 'r-vt-3', front: q('Nhẩm nghiệm nhanh khi a + b + c = 0?', 'Mental roots when a + b + c = 0?'), back: q('x₁ = 1 và x₂ = c/a.', 'x₁ = 1 and x₂ = c/a.'), figure: { svg: FIG_CHAIN_2, alt: q('Quy tắc nhẩm nghiệm', 'Mental root rules') } },
          { id: 'r-vt-4', front: q('Nhẩm nghiệm nhanh khi a − b + c = 0?', 'Mental roots when a − b + c = 0?'), back: q('x₁ = −1 và x₂ = −c/a.', 'x₁ = −1 and x₂ = −c/a.'), figure: { svg: FIG_CHAIN_2, alt: q('Quy tắc nhẩm nghiệm', 'Mental root rules') } },
          { id: 'r-vt-5', front: q('Tìm hai số biết tổng S và tích P bằng cách nào?', 'How to find two numbers with sum S and product P?'), back: q('Giải phương trình u² − Su + P = 0 với điều kiện tồn tại S² ≥ 4P.', 'Solve u² − Su + P = 0 provided S² ≥ 4P.'), figure: { svg: FIG_CHAIN_3, alt: q('Phương trình u² - Su + P = 0', 'Equation u² - Su + P = 0') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
