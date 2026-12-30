/* s3-breakfast-budget - Bữa sáng đủ chất với 30 000 đồng (TNXH 3 Cơ quan tiêu hoá x Toán 3 Tiền Việt Nam).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All canteen food prices are assumed illustrative prices (giả sử); no real brand names.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Two 30,000-dong breakfast trays (Tray A junk 20k vs Tray B balanced 25k) */
  var figHook = card(
    '<rect x="8" y="10" width="188" height="224" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(102, 38, 'Khay A: 20 000 đ', 'Tray A: 20,000 VND', 18, RED) +
    B(102, 100, 'Nước ngọt (10k)', 'Soda (10k)', 18, INK) +
    B(102, 152, 'Bim bim (10k)', 'Chips (10k)', 18, INK) +
    B(102, 202, 'Thiếu đạm, quả', 'Lacks protein, fruit', 18, RED) +
    '<rect x="204" y="10" width="188" height="224" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(298, 38, 'Khay B: 25 000 đ', 'Tray B: 25,000 VND', 18, GREEN) +
    B(298, 100, 'Xôi 12k + Sữa 8k', 'Rice + Milk (20k)', 18, INK) +
    B(298, 152, 'Chuối chín (5k)', 'Banana (5k)', 18, INK) +
    B(298, 202, 'Đủ chất, dư 5k', 'Balanced, 5k left', 18, GREEN), 246);

  /* Why chain 1: Food groups for healthy digestion */
  var picGroups = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 36, 'Bữa sáng đủ 3 nhóm chính:', 'Three key breakfast groups:', 18, GREEN) +
    B(200, 86, 'Bột đường · Đạm · Vitamin', 'Carbs · Protein · Vitamins', 18, INK) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 150, 'Nước ngọt không thay sữa', 'Soda cannot replace milk', 18, RED) +
    B(200, 200, 'Đắt hơn chưa chắc bổ hơn', 'Costlier is not healthier', 18, INK), 242);

  /* Why chain 2: Add prices & subtract for change */
  var picMoney = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 36, 'Bước 1: Cộng tổng tiền mua', 'Step 1: Add item prices', 18, BLUE) +
    F(200, 92, '12 000 + 8 000 + 5 000 = 25 000 đ', INK, 18) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 150, 'Bước 2: Lấy tiền đưa trừ tổng', 'Step 2: Subtract for change', 18, ORANGE) +
    F(200, 206, '30 000 − 25 000 = 5 000 đ', GREEN, 19), 242);

  /* Connect figure: Canteen board (assumed prices) */
  var picBoard = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.yellow + '"/>' +
    B(200, 36, 'Bảng giá căng tin (giả sử)', 'Canteen menu (assumed)', 18, ORANGE) +
    seg(12, 70, 388, 70, ORANGE, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(200, 70, 200, 234, '#cbd5e1', 1.8) +
    B(106, 92, 'Bánh mì: 15k', 'Bread: 15,000 VND', 18, INK) + B(294, 92, 'Xôi: 12k', 'Sticky rice: 12k', 18, INK) +
    B(106, 146, 'Sữa tươi: 8k', 'Milk: 8,000 VND', 18, BLUE) + B(294, 146, 'Chuối: 5k', 'Banana: 5,000 VND', 18, GREEN) +
    B(106, 200, 'Nước ngọt: 10k', 'Soda: 10,000 VND', 18, RED) + B(294, 200, 'Bim bim: 10k', 'Chips: 10,000 VND', 18, RED), 248);

  /* Apply figure: Weekend market breakfast menu (assumed prices) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Thực đơn sáng cuối tuần (giả sử)', 'Weekend menu (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(236, 70, 236, 234, '#cbd5e1', 1.8) +
    B(124, 92, 'Bún riêu nhỏ', 'Small noodle bowl', 18, INK) + F(312, 105, '18 000 đ', BLUE, 19) +
    B(124, 146, 'Sữa đậu nành', 'Soy milk', 18, GREEN) + F(312, 159, '6 000 đ', BLUE, 19) +
    B(124, 200, 'Quýt tươi (1 quả)', 'Fresh tangerine', 18, ORANGE) + F(312, 213, '5 000 đ', BLUE, 19), 248);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="24" y="10" width="432" height="76" rx="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
      T(240, 42, 'BỮA SÁNG ĐỦ CHẤT & TIỀN', 'HEALTHY BREAKFAST & MONEY', { size: 20, weight: 800, fill: '#14532d' });
    s += cell(10, 100, GREEN) + B(122, 140, 'Đủ nhóm chất', 'Balanced groups', 18, GREEN) +
      B(122, 196, 'Bột đường, đạm', 'Carbs & protein', 18, INK) +
      B(122, 252, 'Thêm trái cây', 'Plus fresh fruit', 18, GREEN);
    s += cell(245, 100, BLUE) + B(357, 140, 'Cộng giá tiền', 'Add prices', 18, BLUE) +
      B(357, 196, 'Không vượt ngân sách', 'Stay in budget', 18, INK) +
      B(357, 252, 'Không quá 30 000 đ', 'Up to 30,000 VND', 18, BLUE);
    s += cell(10, 322, ORANGE) + B(122, 362, 'Tính tiền thừa', 'Count change', 18, ORANGE) +
      B(122, 418, 'Tiền đưa − Tổng', 'Paid − Total', 18, INK) +
      B(122, 474, 'Kiểm lại tờ tiền', 'Check banknotes', 18, ORANGE);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Bảo vệ tiêu hoá', 'Healthy digestion', 18, PURPLE) +
      B(357, 418, 'Uống sữa, ăn quả', 'Milk & fruit', 18, INK) +
      B(357, 474, 'Bớt nước ngọt', 'Skip fizzy soda', 18, RED);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(40, 569) + B(258, 572, 'Đắt hơn không hẳn bổ hơn!', 'Pricier is not always healthier!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpBal = card(B(200, 62, 'Bữa sáng cần đủ nhóm chất', 'Breakfast needs balanced groups', 20, GREEN) +
    B(200, 134, 'Bột đường, đạm và trái cây', 'Carbs, protein, and fruit', 18, INK), 210);
  var kpAdd = card(B(200, 62, 'Cộng giá từng món trước', 'Add each item price first', 20, BLUE) +
    B(200, 134, 'Giữ tổng tiền không vượt 30 000 đ', 'Keep total within 30,000 VND', 18, INK), 210);
  var kpChg = card(B(200, 62, 'Tiền thừa = Tiền đưa − Tổng mua', 'Change = Paid − Total cost', 19, ORANGE) +
    B(200, 134, 'Nhớ đếm lại tiền cô trả lại', 'Always check your change', 18, INK), 210);
  var kpSoda = card(B(200, 62, 'Nước ngọt không thay được sữa', 'Soda cannot replace milk', 20, RED) +
    B(200, 134, 'Chọn món bổ, không chỉ món đắt', 'Pick nutritious, not just pricey', 18, INK), 210);

  KL.registerLesson({
    id: 's3-breakfast-budget',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Có 30 000 đồng ở căng tin, con chọn món nào để vừa đủ chất cho bụng khoẻ vừa tính đúng tiền thừa?',
      en: 'With 30,000 dong at the canteen, which breakfast gives balanced nutrition and how much change is left?'
    },

    terms: [
      { vi: 'nhóm chất dinh dưỡng', en: 'nutrient groups', note: { vi: 'bột đường, chất đạm, chất béo, vitamin và chất khoáng', en: 'carbohydrates, protein, fats, vitamins, and minerals' } },
      { vi: 'cơ quan tiêu hoá', en: 'digestive system', note: { vi: 'biến thức ăn thành chất bổ nuôi cơ thể; cần bữa sáng đủ chất', en: 'turns food into nutrients; works best with balanced meals' } },
      { vi: 'tổng tiền', en: 'total cost', note: { vi: 'cộng giá tất cả các món đã chọn mua', en: 'sum of the prices of all selected items' } },
      { vi: 'tiền thừa (trả lại)', en: 'change', note: { vi: 'lấy số tiền đưa cho người bán trừ đi tổng tiền mua', en: 'money paid minus total cost' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: '4 nhóm chất cho bữa ăn cân bằng', en: 'Four nutrient groups for a balanced meal' },
        url: 'https://www.youtube.com/watch?v=J2Fi2CemwvE' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Tiền Việt Nam và tính tiền trả lại (Toán 3)', en: 'Vietnamese money and change (Grade 3 Maths)' },
        url: 'https://www.youtube.com/watch?v=f7qxunZd0IM' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Thực hành cộng trừ tiền mua hàng lớp 3', en: 'Practising shopping money math (Grade 3)' },
        url: 'https://www.youtube.com/watch?v=1zdn97D0G1M' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Các nhóm thực phẩm tốt cho bữa sáng (tiếng Anh)', en: 'Healthy food groups balanced breakfast for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('healthy food groups balanced breakfast for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tính tổng tiền và tiền thừa lớp 3 (tiếng Anh)', en: 'Counting money and making change grade 3 math' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('counting money making change word problems grade 3') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Con có 30 000 đồng ở căng tin (giá giả sử). Khay A: nước ngọt (10 000 đ) + bim bim (10 000 đ). Khay B: xôi (12 000 đ) + sữa (8 000 đ) + chuối (5 000 đ).',
          en: 'You have 30,000 VND (assumed prices). Tray A: soda (10k) + chips (10k). Tray B: sticky rice (12k) + milk (8k) + banana (5k).'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Khay A gồm nước ngọt và bim bim (20 000 đ, thiếu chất); Khay B gồm xôi, sữa và chuối (25 000 đ, đủ chất, dư 5 000 đ).', en: 'Tray A: soda and chips (20k, unbalanced); Tray B: sticky rice, milk, banana (25k, balanced, 5k left).' }
        },
        prompt: { vi: 'Có bạn nói "cứ ăn no bụng là đủ, chọn Khay A cho rẻ hơn". Theo con, nên chọn khay nào?', en: 'A friend says "just feel full, pick Tray A because it costs less." Which tray should you choose?' },
        options: [
          { text: { vi: 'Khay B: đủ chất và vẫn dư tiền', en: 'Tray B: balanced and under budget' } },
          { text: { vi: 'Khay A vì rẻ hơn 5 000 đồng', en: 'Tray A because it is 5,000 VND cheaper' } },
          { text: { vi: 'Khay A vì nước ngọt thay sữa', en: 'Tray A because soda replaces milk' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Khay B!** Khay B có đủ bột đường (xôi), đạm và khoáng (sữa), vitamin (chuối), tổng chỉ `25 000 đ` nên vẫn dư `5 000 đ`. Khay A nhiều đường và dầu muối, thiếu chất bổ.',
          en: '**Tray B!** It provides carbs (rice), protein/minerals (milk), and vitamins (banana) for `25,000 VND`, leaving `5,000 VND` change.'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm chọn các món ăn sáng (giá giả sử) để ghép suất ăn đủ 3 nhóm chất trong ngân sách 30 000 đồng và xem tiền thừa.',
          en: 'Click breakfast items (assumed prices) to build a balanced meal within 30,000 VND and watch the change update.'
        },
        widget: 's3-breakfast-budget/tray-shop',
        tasks: [
          { id: 'pick-balanced', auto: true, text: { vi: 'Chọn một suất ăn đủ 3 nhóm chất và tổng không quá 30 000 đồng.', en: 'Build a meal covering all 3 nutrient groups within 30,000 VND.' } },
          { id: 'try-over', auto: true, text: { vi: 'Thử bấm thêm món để thấy tổng vượt quá 30 000 đồng.', en: 'Add extra items to see the total exceed 30,000 VND.' } },
          { id: 'check-total', auto: true, text: { vi: 'Tính đúng tổng tiền của xôi (12 000 đ) + sữa (8 000 đ) + chuối (5 000 đ).', en: 'Calculate the total of rice (12k) + milk (8k) + banana (5k).' } },
          { id: 'check-change', auto: true, text: { vi: 'Tính đúng tiền thừa khi đưa 30 000 đồng trả suất 25 000 đồng.', en: 'Calculate the change from 30,000 VND for a 25,000 VND meal.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Chọn bữa sáng tốt cần cả hai: đủ nhóm chất cho tiêu hoá và cộng trừ đúng tiền.',
            en: 'A smart breakfast combines balanced nutrients for digestion with accurate money maths.'
          } },
          { type: 'chain', title: { vi: 'Đủ nhóm chất và tính đúng tiền', en: 'Balanced nutrients & money maths' }, items: [
            { svg: picGroups, alt: { vi: 'Bữa sáng cần bột đường, đạm, vitamin; nước ngọt không thay được sữa.', en: 'Breakfast needs carbs, protein, vitamins; soda cannot replace milk.' },
              text: { vi: 'Kết hợp **bột đường, đạm và trái cây**; tránh thay sữa bằng nước ngọt.', en: 'Combine **carbs, protein, and fruit**; do not swap milk for soda.' } },
            { svg: picMoney, alt: { vi: 'Cộng tổng 12 000 + 8 000 + 5 000 = 25 000 đ; tiền thừa 30 000 - 25 000 = 5 000 đ.', en: 'Total 12k + 8k + 5k = 25k; change 30k - 25k = 5k.' },
              text: { vi: 'Cộng tổng tiền trước, rồi lấy **tiền đưa trừ tổng** để biết tiền thừa.', en: 'Add item prices first, then **subtract from paid money** for change.' } }
          ] },
          { type: 'check', question: { id: 's3bb-c1', type: 'mcq',
            prompt: { vi: 'Nhóm đồ uống nào cung cấp đạm và canxi tốt cho cơ thể hơn?', en: 'Which drink gives better protein and calcium for a growing body?' },
            options: [
              { text: { vi: 'Một hộp sữa tươi không đường', en: 'A carton of plain fresh milk' }, correct: true, feedback: { vi: 'Chuẩn! Sữa cung cấp đạm và canxi, tốt hơn nhiều so với nước ngọt có ga.', en: 'Right! Milk supplies protein and calcium.' } },
              { text: { vi: 'Nước ngọt có ga nhiều đường', en: 'Sugary carbonated soda drink' }, feedback: { vi: 'Nước ngọt chủ yếu là đường và ga, không thay được sữa.', en: 'Soda is mostly sugar and cannot replace milk.' } },
              { text: { vi: 'Hai loại bổ dưỡng như nhau', en: 'Both are equally nutritious' }, feedback: { vi: 'Sữa giàu dưỡng chất, còn nước ngọt có ga nên hạn chế.', en: 'Milk is rich in nutrients while soda should be limited.' } },
              { text: { vi: 'Nước ngọt đắt hơn nên bổ hơn', en: 'Pricier soda is healthier' }, feedback: { vi: 'Giá đắt hơn không có nghĩa là nhiều chất bổ hơn.', en: 'Higher price does not mean better nutrition.' } }
            ],
            explain: { vi: 'Sữa tươi giàu chất đạm và khoáng chất; nước ngọt có ga nhiều đường, không thay thế được sữa.', en: 'Milk supplies protein and minerals; sugary soda cannot replace milk.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo đi mua đồ:** Luôn kiểm tra tổng tiền trước khi đưa tiền, và nhẩm `Tiền đưa − Tổng tiền` để đếm đúng tiền cô trả lại.',
            en: '**Shopping tip:** Add the total before paying, then compute `Paid − Total` to check your change.'
          } },
          { type: 'check', question: { id: 's3bb-c2', type: 'mcq',
            prompt: { vi: 'An mua hết 24 000 đồng và đưa 30 000 đồng. Tiền thừa là mấy đồng?', en: 'An spends 24,000 VND and pays 30,000 VND. How much change should An get?' },
            options: [
              { text: { vi: '6 000 đồng', en: '6,000 dong' }, correct: true, feedback: { vi: 'Đúng! 30 000 − 24 000 = 6 000 đồng.', en: 'Right! 30,000 − 24,000 = 6,000 dong.' } },
              { text: { vi: '16 000 đồng', en: '16,000 dong' }, feedback: { vi: 'Đặt tính trừ có nhớ cẩn thận nhé. Con tính lại 30 − 24 xem.', en: 'Be careful when borrowing in subtraction. Work out 30 − 24 again.' } },
              { text: { vi: '54 000 đồng', en: '54,000 dong' }, feedback: { vi: 'Tìm tiền thừa phải trừ, không cộng 30 000 + 24 000.', en: 'Subtract to find change; do not add.' } },
              { text: { vi: '4 000 đồng', en: '4,000 dong' }, feedback: { vi: 'Thử lại: 24 000 + 4 000 chỉ bằng 28 000 đồng. Con tính lại nhé.', en: 'Check: 24 000 + 4 000 is only 28 000 dong. Work it out again.' } }
            ],
            explain: { vi: '30 000 − 24 000 = 6 000 đồng.', en: '30,000 − 24,000 = 6,000 dong.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đủ nhóm chất, cộng giá không vượt 30 000 đ, tính tiền thừa, bảo vệ tiêu hoá.', en: 'Four-box map: balanced groups, add prices within 30k, count change, protect digestion.' },
          caption: { vi: 'Tóm tắt cách chọn bữa sáng đủ chất và tính tiền đúng.', en: 'Summary of choosing a balanced breakfast and counting change.' }
        },
        keyPoints: [
          { svg: kpBal, alt: { vi: 'Bữa sáng cần đủ nhóm chất.', en: 'Breakfast needs balanced groups.' },
            text: { vi: 'Bữa sáng cần đủ nhóm chất.', en: 'Breakfast needs balanced groups.' } },
          { svg: kpAdd, alt: { vi: 'Cộng giá từng món trước.', en: 'Add item prices first.' },
            text: { vi: 'Cộng giá từng món trước.', en: 'Add item prices first.' } },
          { svg: kpChg, alt: { vi: 'Tiền thừa bằng tiền đưa trừ tổng.', en: 'Change equals paid minus total.' },
            text: { vi: 'Tiền thừa = tiền đưa − tổng.', en: 'Change = paid − total.' } },
          { svg: kpSoda, alt: { vi: 'Nước ngọt không thay được sữa.', en: 'Soda cannot replace milk.' },
            text: { vi: 'Nước ngọt không thay được sữa.', en: 'Soda cannot replace milk.' } }
        ],
        links: [
          { lesson: 's3-digestion', note: { vi: 'Bài Cơ quan tiêu hoá giúp con biết vì sao cần ăn uống đủ chất để cơ thể khoẻ.', en: 'Digestion explains why balanced food keeps the body healthy.' } },
          { lesson: 'm3-money', note: { vi: 'Bài Tiền Việt Nam giúp con nhận biết tờ tiền, cộng tổng và tính tiền trả lại.', en: 'Vietnamese money builds skill in adding prices and making change.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3bb-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picBoard,
              alt: { vi: 'Bảng giá giả sử: Bánh mì 15k, Xôi 12k, Sữa 8k, Chuối 5k, Nước ngọt 10k, Bim bim 10k.', en: 'Assumed prices: Bread 15k, Rice 12k, Milk 8k, Banana 5k, Soda 10k, Chips 10k.' }
            },
            prompt: { vi: 'Nhìn bảng giá giả sử trên. Suất ăn nào vừa đủ 3 nhóm chất vừa KHÔNG vượt quá 30 000 đồng?', en: 'From the assumed menu above, which meal covers all 3 nutrient groups within 30,000 VND?' },
            options: [
              { text: { vi: 'Bánh mì + Sữa tươi + Chuối', en: 'Bread + Fresh milk + Banana' }, correct: true, feedback: { vi: 'Chuẩn! Suất này đủ bột đường (bánh mì), đạm (sữa) và vitamin (chuối), tổng không quá 30 000 đ.', en: 'Right! It covers carbs, protein, and vitamins while staying under 30,000 VND.' } },
              { text: { vi: 'Bánh mì + Nước ngọt + Bim bim', en: 'Bread + Fizzy soda + Chips' }, feedback: { vi: 'Tổng vượt quá 30 000 đ và thiếu trái cây, sữa.', en: 'Over 30,000 VND and lacks fruit and milk.' } },
              { text: { vi: 'Hai gói bim bim + Nước ngọt', en: 'Two packs of chips + Soda' }, feedback: { vi: 'Đủ 30 000 đ nhưng toàn đồ nhiều đường, dầu muối, thiếu chất bổ.', en: '30,000 VND but lacks protein and vitamins.' } },
              { text: { vi: 'Bánh mì + Xôi + Nước ngọt', en: 'Bread + Sticky rice + Soda' }, feedback: { vi: 'Tổng vượt quá 30 000 đ và thiếu trái cây.', en: 'Over 30,000 VND and lacks fruit.' } }
            ],
            explain: { vi: 'Bánh mì, Sữa tươi và Chuối đủ cả 3 nhóm chất và tổng không quá 30 000 đ.', en: 'Bread, Fresh milk, and Banana cover all 3 groups and stay within 30,000 VND.' } },

          { id: 's3bb-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo bảng giá giả sử trên, suất gồm Bánh mì (15 000 đ), Sữa tươi (8 000 đ) và Chuối (5 000 đ) hết tất cả bao nhiêu đồng?', en: 'From the assumed menu, how much do Bread (15,000 VND), Milk (8,000 VND), and Banana (5,000 VND) cost together?' },
            answer: 28000, tolerance: 0, unit: { vi: 'đồng', en: 'dong' },
            commonErrors: [
              { value: 23000, feedback: { vi: '23 000 mới là Bánh mì + Sữa; nhớ cộng thêm 5 000 đ tiền Chuối → 28 000 đ.', en: '23,000 is Bread + Milk; add 5,000 for Banana → 28,000.' } }
            ],
            wrongFeedback: { vi: 'Cộng 15 000 + 8 000 + 5 000.', en: 'Add 15,000 + 8,000 + 5,000.' },
            explain: { vi: '15 000 + 8 000 + 5 000 = 28 000 (đồng).', en: '15,000 + 8,000 + 5,000 = 28,000 dong.' } },

          { id: 's3bb-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam mua Xôi (12 000 đ) và Sữa (8 000 đ), đưa tờ 20 000 đ và 10 000 đ, rồi bảo: "Tớ mua hết 20 000 đ nên không có tiền thừa." Nam sai ở đâu?', en: 'Nam buys rice (12k) and milk (8k), hands over a 20k and a 10k bill, and says "20k total, so no change." What is the mistake?' },
            options: [
              { text: { vi: 'Quên tính tờ 10 000 đ đã đưa', en: 'Forgot the extra 10,000 VND bill' }, correct: true, feedback: { vi: 'Chính xác! Nam đưa tất cả 30 000 đ mà mua 20 000 đ, nên được trả lại 10 000 đ.', en: 'Exact! Nam paid 30,000 VND for 20,000 VND, so change is 10,000 VND.' } },
              { text: { vi: 'Cộng sai phép tính 12 000 + 8 000', en: 'Added 12,000 + 8,000 incorrectly' }, feedback: { vi: '12 000 + 8 000 = 20 000 đúng rồi. Con xem lại tổng tiền Nam đưa nhé.', en: '12 000 + 8 000 = 20 000 is right. Check the total amount Nam handed over.' } },
              { text: { vi: 'Phải đưa thêm cho cô 10 000 đ nữa', en: 'Must pay 10,000 VND more to seller' }, feedback: { vi: 'Nam đã đưa 30 000 đ (> 20 000 đ) nên phải nhận lại tiền thừa.', en: 'Nam already paid 30,000 VND (> 20,000 VND).' } },
              { text: { vi: 'Cô bán hàng được giữ tiền dư', en: 'The seller may keep the extra' }, feedback: { vi: 'Khi đưa tiền nhiều hơn tổng mua, người mua nhận lại tiền thừa.', en: 'When you pay more than the total, you get change back.' } }
            ],
            explain: { vi: 'Tổng tiền đưa là 20 000 + 10 000 = 30 000 đ; tiền thừa là 30 000 − 20 000 = 10 000 đ.', en: 'Paid 30,000 VND minus 20,000 VND leaves 10,000 VND change.' } },

          { id: 's3bb-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Bình mua Bánh mì (15 000 đ) và Sữa tươi (8 000 đ). Bình đưa cô bán hàng 30 000 đồng. Cô trả lại Bình bao nhiêu đồng?', en: 'Binh buys Bread (15,000 VND) and Milk (8,000 VND), paying 30,000 VND. How much change does Binh receive?' },
            answer: 7000, tolerance: 0, unit: { vi: 'đồng', en: 'dong' },
            commonErrors: [
              { value: 23000, feedback: { vi: '23 000 đ là tổng tiền mua; tiền thừa là 30 000 − 23 000 = 7 000 đ.', en: '23,000 is the cost; change is 30,000 − 23,000 = 7,000.' } }
            ],
            wrongFeedback: { vi: 'Tính tổng 15 000 + 8 000 = 23 000, rồi lấy 30 000 − 23 000.', en: 'Compute 30,000 − (15,000 + 8,000).' },
            explain: { vi: 'Tổng mua 15 000 + 8 000 = 23 000 đ; tiền thừa 30 000 − 23 000 = 7 000 đ.', en: '30,000 − 23,000 = 7,000 dong.' } },

          { id: 's3bb-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu căng tin tăng giá Sữa tươi từ 8 000 đ lên 11 000 đ, con có 30 000 đ muốn mua đủ chất (Xôi 12 000 đ + Sữa 11 000 đ + Chuối 5 000 đ) thì có đủ tiền không?', en: 'If milk rises from 8,000 VND to 11,000 VND, is 30,000 VND enough for Rice (12k) + Milk (11k) + Banana (5k)?' },
            options: [
              { text: { vi: 'Đủ, tổng 28 000 đ, dư 2 000 đ', en: 'Yes, total 28k with 2k left' }, correct: true, feedback: { vi: 'Chuẩn! 12 000 + 11 000 + 5 000 = 28 000 đ, vẫn dư 2 000 đ.', en: 'Right! 12k + 11k + 5k = 28,000 VND, leaving 2,000 VND.' } },
              { text: { vi: 'Không đủ vì vượt quá 30 000 đồng', en: 'No, it goes over 30,000 dong' }, feedback: { vi: 'Con cộng lại 12 + 11 + 5 rồi so với 30 nghìn đồng nhé.', en: 'Add 12 + 11 + 5 again, then compare it with 30 thousand dong.' } },
              { text: { vi: 'Vừa hết 30 000 đ, không dư', en: 'Exactly 30k, nothing left over' }, feedback: { vi: 'Con cộng lại 12 + 11 + 5 xem có tới 30 nghìn đồng không nhé.', en: 'Add 12 + 11 + 5 again to see if it reaches 30 000 dong.' } },
              { text: { vi: 'Phải bỏ chuối đi mới đủ tiền mua', en: 'Must drop banana to afford it' }, feedback: { vi: 'Con cộng cả ba món xem đã vượt 30 000 đ chưa nhé.', en: 'Add all three items to see if they go over 30 000 dong.' } }
            ],
            explain: { vi: '12 000 + 11 000 + 5 000 = 28 000 đ, không quá 30 000 đ nên còn thừa 2 000 đ.', en: '12k + 11k + 5k = 28k, within 30k and leaving 2,000 VND change.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Cuối tuần con đi ăn sáng cùng bố mẹ theo thực đơn giả sử trên hình (Bún riêu nhỏ 18 000 đ, Sữa đậu nành 6 000 đ, Quýt 5 000 đ). Trả lời 3 câu hỏi.',
          en: 'Read the assumed weekend breakfast menu above (Noodle bowl 18k, Soy milk 6k, Tangerine 5k) and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Thực đơn giả sử: Bún riêu nhỏ 18 000 đ, Sữa đậu nành 6 000 đ, Quýt tươi 5 000 đ.', en: 'Assumed menu: Noodle bowl 18,000 VND, Soy milk 6,000 VND, Tangerine 5,000 VND.' }
        },
        questions: [
          { id: 's3bb-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Tính tổng tiền suất ăn sáng gồm Bún riêu nhỏ (18 000 đ), Sữa đậu nành (6 000 đ) và Quýt (5 000 đ).', en: 'Find the total cost of Small noodle bowl (18k), Soy milk (6k), and Tangerine (5k).' },
            answer: 29000, tolerance: 0, unit: { vi: 'đồng', en: 'dong' },
            commonErrors: [
              { value: 24000, feedback: { vi: '24 000 mới gồm bún và sữa; cộng thêm 5 000 đ quả quýt → 29 000 đ.', en: '24,000 misses the 5,000 VND tangerine → 29,000 VND.' } }
            ],
            wrongFeedback: { vi: 'Cộng 18 000 + 6 000 + 5 000.', en: 'Add 18,000 + 6,000 + 5,000.' },
            explain: { vi: '18 000 + 6 000 + 5 000 = 29 000 (đồng).', en: '18,000 + 6,000 + 5,000 = 29,000 dong.' } },

          { id: 's3bb-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Con đưa tờ 50 000 đồng để trả suất ăn 29 000 đồng đó. Cô bán hàng trả lại bao nhiêu đồng?', en: 'You pay with a 50,000 VND bill for that 29,000 VND meal. How much change do you get back?' },
            answer: 21000, tolerance: 0, unit: { vi: 'đồng', en: 'dong' },
            commonErrors: [
              { value: 31000, feedback: { vi: 'Đặt tính có nhớ: 50 000 − 29 000 = 21 000 đ, không phải 31 000 đ.', en: 'Borrow carefully: 50,000 − 29,000 = 21,000 VND.' } }
            ],
            wrongFeedback: { vi: 'Lấy 50 000 trừ 29 000.', en: 'Subtract 29,000 from 50,000.' },
            explain: { vi: '50 000 − 29 000 = 21 000 (đồng).', en: '50,000 − 29,000 = 21,000 dong.' } },

          { id: 's3bb-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao suất ăn Bún riêu nhỏ + Sữa đậu nành + Quýt tươi lại tốt cho buổi sáng đi học?', en: 'Why is Small noodle bowl + Soy milk + Tangerine a good breakfast for school?' },
            options: [
              { text: { vi: 'Đủ bột đường, đạm và vitamin', en: 'Has carbs, protein, and vitamins' }, correct: true, feedback: { vi: 'Đúng! Bún cho bột đường, thịt/đậu và sữa cho đạm, quýt cho vitamin và chất xơ.', en: 'Right! Noodles give carbs, broth/soy milk give protein, tangerine gives vitamins.' } },
              { text: { vi: 'Vì có giá gần đúng 30 000 đồng', en: 'Because it costs near 30,000' }, feedback: { vi: 'Đắt hay sát 30 000 đ không quyết định độ bổ; quan trọng là đủ nhóm chất.', en: 'Price alone does not make a meal healthy; balanced nutrients do.' } },
              { text: { vi: 'Vì không cần ăn bữa trưa', en: 'Because you can skip lunch' }, feedback: { vi: 'Cơ thể vẫn cần ăn đủ các bữa trong ngày.', en: 'You still need lunch and dinner.' } },
              { text: { vi: 'Vì ăn càng nhiều đường càng khoẻ', en: 'Because extra sugar gives health' }, feedback: { vi: 'Ăn nhiều đường không tốt cho răng và tiêu hoá.', en: 'Too much sugar is unhealthy for teeth and digestion.' } }
            ],
            explain: { vi: 'Suất ăn kết hợp đủ nhóm bột đường, chất đạm và vitamin giúp cơ thể khoẻ mạnh, học tốt.', en: 'It balances carbs, protein, and vitamins for energy and focus.' } }
        ],
        mission: {
          vi: 'Sáng mai con thử nhìn xem bữa sáng của mình có đủ nhóm bột đường, đạm và rau/trái cây chưa, và tập nhẩm tiền thừa khi đi mua đồ cùng bố mẹ nhé.',
          en: 'Tomorrow morning, check if your breakfast has carbs, protein, and fruit/veg, and practice counting change when shopping with family.'
        }
      },

      review: {
        cards: [
          { id: 's3bb-r1', front: { vi: 'Một bữa sáng đủ chất nên có những nhóm chất nào?', en: 'Which nutrient groups belong in a balanced breakfast?' },
            back: { vi: 'Bột đường, chất đạm (và chất béo vừa đủ), vitamin – chất khoáng từ rau quả.', en: 'Carbs, protein (with moderate fat), and vitamins/minerals from fruit or veg.' } },
          { id: 's3bb-r2', front: { vi: 'Món đắt tiền hơn có luôn bổ dưỡng hơn không?', en: 'Is a more expensive food always healthier?' },
            back: { vi: 'Không, cần xem nhóm chất dinh dưỡng thay vì chỉ nhìn giá tiền.', en: 'No, check the nutrient groups rather than only the price.' } },
          { id: 's3bb-r3', front: { vi: 'Nước ngọt có ga có thay thế được sữa tươi không?', en: 'Can fizzy soda replace milk?' },
            back: { vi: 'Không, nước ngọt nhiều đường và ít dưỡng chất hơn sữa rất nhiều.', en: 'No, soda is mostly sugar and lacks milk\'s protein and calcium.' } },
          { id: 's3bb-r4', front: { vi: 'Cách tính tiền thừa khi mua nhiều món là gì?', en: 'How do you calculate change when buying several items?' },
            back: { vi: 'Cộng tổng tiền tất cả các món, rồi lấy tiền đưa trừ đi tổng tiền đó.', en: 'Add all item prices, then subtract the total from the money paid.' } },
          { id: 's3bb-r5', front: { vi: 'Mua hết 25 000 đ, đưa 30 000 đ thì tiền thừa là bao nhiêu?', en: 'If you spend 25,000 VND and pay 30,000 VND, what is the change?' },
            back: { vi: '30 000 − 25 000 = 5 000 đồng.', en: '30,000 − 25,000 = 5,000 dong.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
