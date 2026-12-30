/* b7-meal-energy - Bữa ăn cho bao nhiêu năng lượng (Liên môn KHTN 7 Chương VII x Toán 7 Biểu thức đại số).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Atwater factors (4/4/9 kcal/g): FAO (2003) Food Energy - Methods of Analysis and Conversion Factors; Viện Dinh dưỡng Quốc gia.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var size = Math.max(18, opts.size || 18);
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var a = ' x="' + x + '" text-anchor="' + (opts.anchor || 'middle') + '"' + (opts.fill ? ' fill="' + opts.fill + '"' : '') + (opts.weight ? ' font-weight="' + opts.weight + '"' : '');
    var two = !!en && en !== vi, enSize = Math.max(18, Math.round(size * 0.8));
    var lines = function (s, px) { return Array.isArray(s) ? s.map(function (line, i) { return '<tspan x="' + x + '"' + (i ? ' dy="' + Math.round(px * 1.15) + '"' : '') + '>' + esc(line) + '</tspan>'; }).join('') : esc(s); };
    var below = Array.isArray(vi) ? (vi.length - 1) * Math.round(size * 1.15) : 0;
    var out = '<g class="bi-svg"><text' + (two ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + lines(vi, size) + '</text>';
    if (two) out += '<text class="en"' + a + ' y="' + (y + below + Math.round(enSize * 1.18)) + '" font-size="' + enSize + '">' + lines(en, enSize) + '</text>';
    return out + '</g>';
  }
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Assumed school lunch tray (p=25g, c=80g, f=15g) -> E = ? kcal */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="58" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 36, 'Bữa trưa mẫu (giả sử)', 'Sample lunch (assumed)', 18, GREEN) +
    '<rect x="12" y="82" width="118" height="92" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(71, 108, 'Đạm (p)', 'Protein', 18, BLUE) + F(71, 160, '25 g', BLUE, 22) +
    '<rect x="141" y="82" width="118" height="92" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 108, 'Đường (c)', 'Carbs', 18, ORANGE) + F(200, 160, '80 g', ORANGE, 22) +
    '<rect x="270" y="82" width="118" height="92" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(329, 108, 'Béo (f)', 'Fat', 18, RED) + F(329, 160, '15 g', RED, 22) +
    '<rect x="12" y="186" width="376" height="56" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 210, 'Tổng năng lượng E = ? kcal', 'Total energy E = ? kcal', 18, PURPLE), 254);

  /* Why chain 1: Atwater coefficients 4 - 4 - 9 kcal/g */
  var picCoeff = card(
    '<rect x="12" y="12" width="376" height="66" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, '1 g đạm (p) → 4 kcal', '1 g protein → 4 kcal', 18, BLUE) +
    '<rect x="12" y="90" width="376" height="66" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 118, '1 g bột đường (c) → 4 kcal', '1 g carb → 4 kcal', 18, ORANGE) +
    '<rect x="12" y="168" width="376" height="66" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 196, '1 g chất béo (f) → 9 kcal', '1 g fat → 9 kcal', 18, RED), 248);

  /* Why chain 2: Substituting p=25, c=80, f=15 into E = 4p + 4c + 9f */
  var picSubst = card(
    '<rect x="12" y="12" width="376" height="56" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.4"/>' +
    F(200, 48, 'E = 4p + 4c + 9f', PURPLE, 22) +
    '<rect x="12" y="80" width="376" height="86" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2.2"/>' +
    F(200, 110, '= 4(25) + 4(80) + 9(15)', INK, 19) +
    F(200, 148, '= 100 + 320 + 135', BLUE, 20) +
    '<rect x="12" y="178" width="376" height="58" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.4"/>' +
    B(200, 202, 'Kết quả: E = 555 kcal', 'Result: E = 555 kcal', 18, GREEN), 248);

  /* Connect figure: Comparing two assumed lunch trays (p1) */
  var picCompare = card(
    '<rect x="12" y="12" width="376" height="106" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Khay 1 (tổng 110 g)', 'Tray 1 (total 110 g)', 18, BLUE) +
    F(200, 96, 'p = 25 g · c = 75 g · f = 10 g', INK, 18) +
    '<rect x="12" y="130" width="376" height="106" rx="12" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 156, 'Khay 2 (tổng 105 g)', 'Tray 2 (total 105 g)', 18, ORANGE) +
    F(200, 214, 'p = 15 g · c = 65 g · f = 25 g', INK, 18), 248);

  /* Apply figure: Fictional nutrition label (assumed snack box 100 g) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.4"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Nhãn hộp bánh 100 g (giả sử)', 'Snack label 100 g (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(258, 70, 258, 234, '#cbd5e1', 1.8) +
    B(135, 92, 'Chất đạm (p)', 'Protein (p)', 18, BLUE) + F(323, 105, '8 g', BLUE, 20) +
    B(135, 146, 'Bột đường (c)', 'Carbs (c)', 18, ORANGE) + F(323, 159, '60 g', ORANGE, 20) +
    B(135, 200, 'Chất béo (f)', 'Fat (f)', 18, RED) + F(323, 213, '16 g', RED, 20), 248);

  /* Summary concept map (400 x 650) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 650" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="650" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="188" height="218" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>'; }
    s += '<rect x="10" y="10" width="380" height="72" rx="16" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
      T(200, 38, 'NĂNG LƯỢNG BỮA ĂN', 'MEAL ENERGY FORMULA', { size: 19, weight: 800, fill: '#5b21b6' });
    s += cell(8, 94, PURPLE) + B(102, 126, 'Biểu thức đại số', 'Algebraic form', 18, PURPLE) +
      F(102, 198, 'E = 4p + 4c + 9f', INK, 18) +
      B(102, 248, 'Đơn vị: kcal', 'Unit: kcal', 18, MUTED);
    s += cell(204, 94, RED) + B(298, 126, 'Hệ số năng lượng', 'Energy factors', 18, RED) +
      B(298, 186, 'Đạm, đường: 4', 'Prot, carb: 4', 18, BLUE) +
      B(298, 248, 'Béo: 9 kcal/g', 'Fat: 9 kcal/g', 18, RED);
    s += cell(8, 324, GREEN) + B(102, 356, 'Tính ngược ẩn số', 'Solve for fat', 18, GREEN) +
      B(102, 416, 'Biết E, p, c → f', 'Given E,p,c → f', 18, INK) +
      F(102, 482, 'f=(E−4p−4c)/9', GREEN, 18);
    s += cell(204, 324, BLUE) + B(298, 356, 'Ăn đủ & cân đối', 'Balanced meal', 18, BLUE) +
      B(298, 416, 'Tuổi 12–13:', 'Ages 12–13:', 18, INK) +
      F(298, 482, '2000–2500 kcal', BLUE, 18);
    s += '<rect x="10" y="556" width="380" height="80" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
      cross(22, 588) + B(216, 586, 'Không cộng thẳng p+c+f', 'Never add p+c+f directly', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: keyPoint <= 14 words) */
  var kpForm = card(F(200, 68, 'E = 4p + 4c + 9f', PURPLE, 24) +
    B(200, 134, 'p: đạm, c: bột đường, f: béo (gam)', 'p: protein, c: carbs, f: fat (g)', 18, INK), 210);
  var kpFat = card(B(200, 62, '1 g béo (9 kcal) > 2 × 1 g đạm', '1 g fat (9 kcal) > 2 × 1 g protein', 18, RED) +
    B(200, 134, 'Đạm và bột đường đều 4 kcal/g', 'Protein & carbs are 4 kcal/g', 18, BLUE), 210);
  var kpSolve = card(B(200, 62, 'Thay số đúng biến rồi tính', 'Substitute values into variables', 18, GREEN) +
    B(200, 134, 'Có thể tìm ngược f từ E, p, c', 'Can solve backwards for f', 18, INK), 210);
  var kpBal = card(B(200, 62, 'Cần đủ năng lượng và cân đối', 'Need enough & balanced energy', 18, ORANGE) +
    B(200, 134, 'Không phải càng nhiều càng tốt', 'More kcal is not always better', 18, INK), 210);

  KL.registerLesson({
    id: 'b7-meal-energy',
    version: 2,
    minutes: 22,
    summary: {
      vi: 'Nhìn nhãn dinh dưỡng ghi số gam đạm, bột đường, chất béo, làm sao dùng một biểu thức đại số để tính ngay năng lượng bữa ăn?',
      en: 'From grams of protein, carbs, and fat on a label, how can one algebraic expression calculate a meal\'s total energy?'
    },

    terms: [
      { vi: 'biểu thức đại số', en: 'algebraic expression', note: { vi: 'biểu thức có chứa chữ (biến) và phép tính, như 4p + 4c + 9f', en: 'an expression with variables and operations, like 4p + 4c + 9f' } },
      { vi: 'giá trị của biểu thức', en: 'value of an expression', note: { vi: 'kết quả thu được khi thay số cụ thể vào các biến p, c, f', en: 'the number obtained by substituting values for p, c, and f' } },
      { vi: 'kilocalo (kcal)', en: 'kilocalorie (kcal)', note: { vi: 'đơn vị năng lượng thường dùng trên nhãn thực phẩm', en: 'common energy unit printed on food nutrition labels' } },
      { vi: 'nhóm chất sinh năng lượng', en: 'energy-yielding nutrients', note: { vi: 'chất đạm (4 kcal/g), chất bột đường (4 kcal/g), chất béo (9 kcal/g)', en: 'protein (4 kcal/g), carbohydrate (4 kcal/g), and fat (9 kcal/g)' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Cô Hiền Dinh Dưỡng', verified: '2026-12-17',
        title: { vi: '1 g đạm, bột đường, béo cho bao nhiêu kcal?', en: 'How many kcal per gram of protein, carb, fat?' },
        url: 'https://www.youtube.com/watch?v=XxCS9-IU8u4' },
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-17',
        title: { vi: 'Trao đổi chất và chuyển hoá năng lượng (KHTN 7)', en: 'Metabolism and energy conversion (Science 7)' },
        url: 'https://www.youtube.com/watch?v=MIOPfAnS2GA' },
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-17',
        title: { vi: 'Bài 31: Trao đổi nước và chất dinh dưỡng (KHTN 7)', en: 'Water and nutrient exchange in animals (Sci 7)' },
        url: 'https://www.youtube.com/watch?v=6LeuJ_tYa6Y' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Năng lượng từ thức ăn và 4-4-9 kcal/g (tiếng Anh)', en: 'How calories in food are calculated (4-4-9 rule)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how calories in food are calculated 4 4 9 science') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thay giá trị vào biểu thức đại số lớp 7 (tiếng Anh)', en: 'Evaluating algebraic expressions real world Grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('evaluating algebraic expressions word problems grade 7') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Một khay cơm trưa ở trường (giả sử) có 25 g chất đạm (`p`), 80 g chất bột đường (`c`) và 15 g chất béo (`f`).',
          en: 'An assumed school lunch tray contains 25 g protein (`p`), 80 g carbohydrates (`c`), and 15 g fat (`f`).'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Bữa trưa mẫu giả sử gồm 25 g đạm (p), 80 g bột đường (c), 15 g béo (f).', en: 'Sample assumed lunch with 25 g protein (p), 80 g carbs (c), 15 g fat (f).' }
        },
        prompt: { vi: 'Nếu chỉ cộng thẳng 25 + 80 + 15 = 120, ta có thu được đúng năng lượng (kcal) của bữa ăn không?', en: 'If you simply add 25 + 80 + 15 = 120, do you get the meal\'s energy in kcal?' },
        options: [
          { text: { vi: 'Không, mỗi chất có hệ số riêng', en: 'No, each nutrient has its own factor' } },
          { text: { vi: 'Có, tổng gam bằng đúng tổng kcal', en: 'Yes, total grams equals total kcal' } },
          { text: { vi: 'Chỉ cần nhân tổng đó với 9 là đúng', en: 'Just multiply the total by 9 instead' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Không!** 120 chỉ là tổng khối lượng (gam). Trong cơ thể, 1 g đạm hoặc bột đường cho khoảng **4 kcal**, còn 1 g chất béo cho **9 kcal** (hệ số Atwater, FAO 2003). Ta phải thay vào biểu thức `E = 4p + 4c + 9f = 555 kcal`.',
          en: '**No!** 120 is just mass in grams. Protein and carbs provide about **4 kcal/g**, while fat provides **9 kcal/g** (Atwater factors, FAO 2003). Substituting gives `E = 4p + 4c + 9f = 555 kcal`.'
        }
      },

      explore: {
        intro: {
          vi: 'Thay đổi số gam đạm (p), bột đường (c), chất béo (f) hoặc chọn bữa ăn mẫu để xem biểu thức 4p + 4c + 9f thay đổi ra sao.',
          en: 'Adjust grams of protein (p), carbs (c), and fat (f) or pick a preset meal to watch 4p + 4c + 9f update live.'
        },
        widget: 'b7-meal-energy/meal-calc',
        tasks: [
          { id: 'set-lunch', auto: true, text: { vi: 'Chỉnh hoặc chọn bữa trưa mẫu (p = 25, c = 80, f = 15) để thấy E = 555 kcal.', en: 'Set or pick the sample lunch (p = 25, c = 80, f = 15) to see E = 555 kcal.' } },
          { id: 'boost-fat', auto: true, text: { vi: 'Tăng chất béo f thêm ít nhất 10 g để quan sát năng lượng tăng nhanh hơn đạm.', en: 'Increase fat f by at least 10 g to see how fast energy rises.' } },
          { id: 'check-eval', auto: true, text: { vi: 'Giải đúng bài tính nhanh giá trị biểu thức 4p + 4c + 9f trong mô phỏng.', en: 'Pass the quick expression evaluation check in the simulator.' } },
          { id: 'check-solve', auto: true, text: { vi: 'Tìm ngược số gam chất béo f khi biết E, p và c.', en: 'Solve backwards for grams of fat f given E, p, and c.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Ba nhóm chất sinh năng lượng đóng góp khác nhau trên mỗi gam, nên biểu thức đại số `E = 4p + 4c + 9f` giúp tính nhanh năng lượng mọi bữa ăn.',
            en: 'Because the three energy-yielding nutrients provide different kcal per gram, the algebraic expression `E = 4p + 4c + 9f` models any meal.'
          } },
          { type: 'chain', title: { vi: 'Từ hệ số dinh dưỡng đến biểu thức đại số', en: 'From nutrition factors to an algebraic expression' }, items: [
            { svg: picCoeff, alt: { vi: '1 g đạm cho 4 kcal, 1 g bột đường cho 4 kcal, 1 g chất béo cho 9 kcal.', en: '1 g protein gives 4 kcal, 1 g carb gives 4 kcal, 1 g fat gives 9 kcal.' },
              text: { vi: 'Mỗi gam **chất béo** (9 kcal) cho năng lượng gấp hơn hai lần 1 g đạm hay bột đường (4 kcal).', en: 'Each gram of **fat** (9 kcal) gives more than twice the energy of protein or carbs (4 kcal).' } },
            { svg: picSubst, alt: { vi: 'Thay p = 25, c = 80, f = 15 vào E = 4p + 4c + 9f được 100 + 320 + 135 = 555 kcal.', en: 'Substituting p = 25, c = 80, f = 15 into E = 4p + 4c + 9f gives 555 kcal.' },
              text: { vi: 'Muốn tính giá trị của `E = 4p + 4c + 9f`, ta **thay đúng số** vào từng biến rồi nhân trước, cộng sau.', en: 'To evaluate `E = 4p + 4c + 9f`, **substitute each value**, multiply first, then add.' } }
          ] },
          { type: 'check', question: { id: 'b7me-c1', type: 'mcq',
            prompt: { vi: 'Nếu giữ nguyên p và c, nhưng tăng chất béo f thêm 6 g thì năng lượng E tăng thêm bao nhiêu?', en: 'If p and c stay fixed while fat f increases by 6 g, how much does E increase?' },
            options: [
              { text: { vi: '54 kcal', en: '54 kcal' }, correct: true, feedback: { vi: 'Đúng! Hệ số của f là 9, nên tăng 6 g béo làm E tăng 9 × 6 = 54 kcal.', en: 'Right! Fat has coefficient 9, so +6 g adds 9 × 6 = 54 kcal.' } },
              { text: { vi: '24 kcal', en: '24 kcal' }, feedback: { vi: '24 kcal là mức tăng của 6 g đạm hoặc bột đường (hệ số 4), không phải chất béo.', en: '24 kcal is for +6 g protein or carbs (factor 4), not fat.' } },
              { text: { vi: '6 kcal', en: '6 kcal' }, feedback: { vi: '6 là số gam tăng thêm; phải nhân với 9 kcal/g.', en: '6 is in grams; multiply by 9 kcal/g.' } },
              { text: { vi: '15 kcal', en: '15 kcal' }, feedback: { vi: 'Ta phải nhân với hệ số chất béo, không cộng 9 + 6.', en: 'Multiply by the fat coefficient rather than adding 9 + 6.' } }
            ],
            explain: { vi: 'Vì 1 g chất béo cung cấp 9 kcal nên tăng 6 g béo làm năng lượng tăng 9 × 6 = 54 kcal.', en: 'Since fat provides 9 kcal/g, adding 6 g adds 9 × 6 = 54 kcal.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Ăn đủ và cân đối:** Nhu cầu tham khảo tuổi 12–13 khoảng **2 000–2 500 kcal/ngày** tùy giới tính và vận động (Viện Dinh dưỡng / WHO–FAO). Bữa ăn cần cân đối đạm, bột đường, béo, vitamin và chất xơ.',
            en: '**Balanced nutrition:** Reference daily energy for ages 12–13 is roughly **2,000–2,500 kcal/day** depending on sex and activity (WHO–FAO / National Institute of Nutrition). More kcal is not always better; growing bodies need balanced nutrients, vitamins, and fibre.'
          } },
          { type: 'check', question: { id: 'b7me-c2', type: 'mcq',
            prompt: { vi: 'Vì sao không thể nói "bữa ăn càng nhiều kcal càng tốt cho sức khoẻ"?', en: 'Why is "the more kcal in a meal, the healthier" false?' },
            options: [
              { text: { vi: 'Cơ thể cần đủ và cân đối các chất', en: 'Bodies need balanced, right amounts' }, correct: true, feedback: { vi: 'Chính xác! Thừa năng lượng (nhất là từ đường, béo) hoặc thiếu đạm, vitamin đều không tốt.', en: 'Right! Excess energy or missing protein and vitamins is unhealthy.' } },
              { text: { vi: 'Chất béo không sinh ra năng lượng', en: 'Fat produces zero energy' }, feedback: { vi: 'Ngược lại, 1 g chất béo sinh tới 9 kcal.', en: 'On the contrary, 1 g of fat gives 9 kcal.' } },
              { text: { vi: 'Học sinh không cần năng lượng từ thức ăn', en: 'Students need no food energy' }, feedback: { vi: 'Học sinh đang lớn rất cần đủ năng lượng và dưỡng chất mỗi ngày.', en: 'Growing students need enough daily energy and nutrients.' } },
              { text: { vi: 'Biểu thức 4p + 4c + 9f chỉ đúng khi E nhỏ', en: '4p + 4c + 9f only works for small E' }, feedback: { vi: 'Công thức đúng với mọi giá trị p, c, f không âm; vấn đề là cân đối dinh dưỡng.', en: 'The formula works for all meals; the issue is nutritional balance.' } }
            ],
            explain: { vi: 'Cơ thể đang lớn cần lượng năng lượng phù hợp và cân đối giữa đạm, bột đường, béo, vitamin và chất xơ.', en: 'Growing bodies need appropriate energy balanced across protein, carbs, fat, vitamins, and fibre.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: biểu thức E = 4p + 4c + 9f, hệ số 4-4-9 kcal/g, tính ngược f, nhu cầu tham khảo 2000-2500 kcal/ngày.', en: 'Four-box map: E = 4p + 4c + 9f, 4-4-9 factors, solving for f, 2000-2500 kcal reference.' },
          caption: { vi: 'Tóm tắt cách tính năng lượng bữa ăn bằng biểu thức đại số.', en: 'Summary of meal energy with algebraic expressions.' }
        },
        keyPoints: [
          { svg: kpForm, alt: { vi: 'Công thức E = 4p + 4c + 9f (kcal).', en: 'Formula E = 4p + 4c + 9f (kcal).' },
            text: { vi: 'Biểu thức năng lượng: `E = 4p+4c+9f` (kcal).', en: 'Meal energy formula: `E = 4p+4c+9f` (kcal).' } },
          { svg: kpFat, alt: { vi: '1 g béo cho 9 kcal, hơn gấp đôi 1 g đạm hoặc bột đường.', en: '1 g fat gives 9 kcal, over double 1 g protein or carb.' },
            text: { vi: '1 g béo (9 kcal) hơn gấp đôi đạm và bột đường.', en: '1 g fat (9 kcal) doubles protein or carbs.' } },
          { svg: kpSolve, alt: { vi: 'Thay số đúng biến; có thể tìm ngược f từ E, p, c.', en: 'Substitute carefully; solve backwards for f from E, p, c.' },
            text: { vi: 'Thay đúng biến; biết `E, p, c` tìm ngược được `f`.', en: 'Substitute variables; solve backwards for `f` from `E, p, c`.' } },
          { svg: kpBal, alt: { vi: 'Cần ăn đủ năng lượng và cân đối dưỡng chất.', en: 'Need enough energy and balanced nutrients.' },
            text: { vi: 'Ăn đủ và cân đối, không phải càng nhiều kcal càng tốt.', en: 'Eat enough balanced nutrients, not just more kcal.' } }
        ],
        links: [
          { lesson: 'b7-water-nutrients', note: { vi: 'Bài Vai trò của nước và chất dinh dưỡng nêu rõ vai trò của đạm, bột đường, chất béo trong cơ thể.', en: 'Water and nutrients explains how protein, carbs, and fat support the body.' } },
          { lesson: 'm7-algebraic-expressions', note: { vi: 'Bài Biểu thức đại số rèn kĩ năng lập biểu thức và thay giá trị vào nhiều biến.', en: 'Algebraic expressions builds skill in writing and evaluating multi-variable formulas.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b7me-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picCompare,
              alt: { vi: 'Khay 1 (tổng 110 g): p=25, c=75, f=10. Khay 2 (tổng 105 g): p=15, c=65, f=25.', en: 'Tray 1 (110 g): p=25, c=75, f=10. Tray 2 (105 g): p=15, c=65, f=25.' }
            },
            prompt: { vi: 'Nhìn hai khay cơm giả sử trên. Dù Khay 1 nặng 110 g > Khay 2 (105 g), khay nào cho năng lượng cao hơn?', en: 'Look at both assumed trays. Although Tray 1 weighs more (110 g vs 105 g), which gives more energy?' },
            options: [
              { text: { vi: 'Khay 2 (545 kcal > 490 kcal)', en: 'Tray 2 (545 kcal > 490 kcal)' }, correct: true, feedback: { vi: 'Chuẩn! Khay 1: 4(25)+4(75)+9(10) = 490 kcal. Khay 2: 4(15)+4(65)+9(25) = 545 kcal do nhiều chất béo hơn.', en: 'Right! Tray 1 = 490 kcal; Tray 2 = 545 kcal because fat carries 9 kcal/g.' } },
              { text: { vi: 'Khay 1 (490 kcal > 445 kcal)', en: 'Tray 1 (490 kcal > 445 kcal)' }, feedback: { vi: 'Con tính lại Khay 2 với hệ số 9 cho 25 g chất béo rồi so với Khay 1 nhé.', en: 'Recalculate Tray 2 using the factor of 9 for 25 g of fat, then compare with Tray 1.' } },
              { text: { vi: 'Khay 1 vì tổng gam lớn hơn 5 g', en: 'Tray 1 because its mass is 5 g higher' }, feedback: { vi: 'Không so bằng tổng gam vì chất béo có hệ số 9 kcal/g, lớn hơn 4 kcal/g.', en: 'Total grams alone does not decide energy because fat is 9 kcal/g.' } },
              { text: { vi: 'Hai khay cho năng lượng bằng nhau', en: 'Both trays give equal energy' }, feedback: { vi: 'Con tính năng lượng từng khay theo 4p + 4c + 9f rồi so sánh lại nhé.', en: 'Calculate each tray\'s energy with 4p + 4c + 9f and compare them again.' } }
            ],
            explain: { vi: 'Khay 1: 4(25) + 4(75) + 9(10) = 490 kcal. Khay 2: 4(15) + 4(65) + 9(25) = 545 kcal. Khay 2 cao hơn.', en: 'Tray 1 = 490 kcal; Tray 2 = 545 kcal, so Tray 2 provides more energy.' } },

          { id: 'b7me-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính năng lượng E = 4p + 4c + 9f của một bữa ăn giả sử có p = 20 g, c = 90 g, f = 12 g.', en: 'Calculate E = 4p + 4c + 9f for an assumed meal with p = 20 g, c = 90 g, and f = 12 g.' },
            answer: 548, tolerance: 0, unit: { vi: 'kcal', en: 'kcal' },
            commonErrors: [
              { value: 122, feedback: { vi: '122 là tổng gam p + c + f; phải nhân hệ số: 4(20) + 4(90) + 9(12) = 548.', en: '122 is total grams; multiply by 4, 4, 9 to get 548.' } },
              { value: 488, feedback: { vi: 'Hệ số của chất béo là 9 kcal/g (9 × 12 = 108), nên 80 + 360 + 108 = 548.', en: 'Fat uses 9 kcal/g (9 × 12 = 108), so 80 + 360 + 108 = 548.' } }
            ],
            wrongFeedback: { vi: 'Tính từng số hạng: 4×20 = 80, 4×90 = 360, 9×12 = 108, rồi cộng lại.', en: 'Compute 4×20 = 80, 4×90 = 360, 9×12 = 108, then add.' },
            explain: { vi: 'E = 4(20) + 4(90) + 9(12) = 80 + 360 + 108 = 548 kcal.', en: 'E = 80 + 360 + 108 = 548 kcal.' } },

          { id: 'b7me-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Với p = 30 g, c = 70 g, f = 20 g, bạn Minh tính: E = 4(30 + 70 + 20) = 480 kcal. Minh sai ở đâu?', en: 'For p = 30 g, c = 70 g, f = 20 g, Minh wrote E = 4(30 + 70 + 20) = 480 kcal. What is the mistake?' },
            options: [
              { text: { vi: 'Nhân chất béo với 4 thay vì 9', en: 'Multiplied fat by 4 instead of 9' }, correct: true, feedback: { vi: 'Chuẩn! Chỉ p và c có hệ số 4; f phải nhân 9. Đúng là 4(30+70) + 9(20) = 580 kcal.', en: 'Right! Only p and c take factor 4; fat takes 9, giving 580 kcal.' } },
              { text: { vi: 'Quên chia kết quả cuối cho 3', en: 'Forgot to divide the total by 3' }, feedback: { vi: 'Tổng năng lượng là phép cộng ba phần, không chia 3.', en: 'Total energy is the sum of the three parts, not an average.' } },
              { text: { vi: 'Phải nhân cả ba biến p, c, f với 9', en: 'Should multiply all three by 9' }, feedback: { vi: 'Chỉ chất béo nhân 9; đạm và bột đường nhân 4.', en: 'Only fat takes 9; protein and carbs take 4.' } },
              { text: { vi: 'Tính đúng công thức nhưng nhân sai 4×120', en: 'Right formula, arithmetic error in 4×120' }, feedback: { vi: '4 × 120 = 480 đúng, nhưng đặt nhân tử chung 4 cho cả f là sai hệ số.', en: '4 × 120 = 480 is correct arithmetic, but factoring 4 out of 9f is wrong.' } }
            ],
            explain: { vi: '4p + 4c + 9f = 4(p + c) + 9f = 4(100) + 9(20) = 580 kcal. Không thể gộp 9f vào nhân tử chung 4.', en: '4(30 + 70) + 9(20) = 580 kcal; 9f cannot share factor 4.' } },

          { id: 'b7me-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một khẩu phần ăn giả sử cho E = 528 kcal, biết p = 25 g và c = 80 g. Khẩu phần này có bao nhiêu gam chất béo f?', en: 'An assumed meal provides E = 528 kcal with p = 25 g and c = 80 g. How many grams of fat f does it contain?' },
            answer: 12, tolerance: 0, unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 108, feedback: { vi: '108 là số kcal của chất béo (9f = 108); chia 9 để ra gam: 108 ÷ 9 = 12 g.', en: '108 is the kcal from fat (9f = 108); divide by 9 to get 12 g.' } },
              { value: 27, feedback: { vi: 'Bạn chia 108 cho 4 thay vì 9; chất béo là 9 kcal/g nên f = 108 ÷ 9 = 12 g.', en: 'Divide 108 by 9 (not 4) to get 12 g.' } }
            ],
            wrongFeedback: { vi: 'Tính 4p + 4c = 4(25) + 4(80) = 420, lấy 528 − 420 = 108 rồi chia 9.', en: 'Compute 4(25) + 4(80) = 420, then (528 − 420) ÷ 9.' },
            explain: { vi: '4(25) + 4(80) = 420 kcal. Phần chất béo: 9f = 528 − 420 = 108, suy ra f = 108 ÷ 9 = 12 g.', en: '9f = 528 − 420 = 108, so f = 12 g.' } },

          { id: 'b7me-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu thay 10 g chất bột đường bằng 10 g chất béo (giữ nguyên đạm p và tổng khối lượng), năng lượng E thay đổi thế nào?', en: 'If you replace 10 g of carbs with 10 g of fat (same p and total mass), how does E change?' },
            options: [
              { text: { vi: 'Tăng thêm 50 kcal', en: 'Increases by 50 kcal' }, correct: true, feedback: { vi: 'Chính xác! Giảm 10 g đường mất 40 kcal, thêm 10 g béo tăng 90 kcal: 90 − 40 = +50 kcal.', en: 'Exact! Losing 10 g carbs removes 40 kcal, adding 10 g fat adds 90 kcal: +50 kcal.' } },
              { text: { vi: 'Không đổi vì tổng gam vẫn thế', en: 'Unchanged since total mass is same' }, feedback: { vi: 'Tổng gam không đổi nhưng mỗi gam béo nhiều hơn mỗi gam đường 5 kcal.', en: 'Mass is unchanged, but each gram of fat adds 5 kcal more than carbs.' } },
              { text: { vi: 'Tăng thêm 90 kcal', en: 'Increases by 90 kcal' }, feedback: { vi: '90 kcal là khi chỉ thêm 10 g béo mà không bớt 10 g bột đường (−40 kcal).', en: '90 kcal ignores the 40 kcal removed from the 10 g of carbs.' } },
              { text: { vi: 'Giảm đi 50 kcal', en: 'Decreases by 50 kcal' }, feedback: { vi: 'Chất béo (9 kcal/g) giàu năng lượng hơn bột đường (4 kcal/g) nên E tăng.', en: 'Fat (9 kcal/g) has more energy than carbs (4 kcal/g), so E increases.' } }
            ],
            explain: { vi: 'Độ chênh mỗi gam là 9 − 4 = 5 kcal/g, nên đổi 10 g làm E tăng 10 × 5 = 50 kcal.', en: 'Each swapped gram adds 9 − 4 = 5 kcal, so 10 g adds +50 kcal.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát nhãn dinh dưỡng giả sử của 1 hộp bánh 100 g trên hình và trả lời 3 câu hỏi.',
          en: 'Inspect the assumed nutrition label of a 100 g snack box above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Nhãn hộp bánh 100 g giả sử: đạm p = 8 g, bột đường c = 60 g, béo f = 16 g.', en: 'Assumed 100 g snack label: protein p = 8 g, carbs c = 60 g, fat f = 16 g.' }
        },
        questions: [
          { id: 'b7me-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Tính tổng năng lượng E của 1 hộp bánh 100 g theo nhãn trên (kcal).', en: 'Calculate the total energy E of one 100 g snack box from the label above (kcal).' },
            answer: 416, tolerance: 0, unit: { vi: 'kcal', en: 'kcal' },
            commonErrors: [
              { value: 84, feedback: { vi: '84 là tổng gam (8 + 60 + 16); hãy dùng E = 4p + 4c + 9f.', en: '84 is total grams; use E = 4p + 4c + 9f.' } },
              { value: 336, feedback: { vi: 'Bạn nhân 16 g béo với 4 thay vì 9; tính lại 4(8) + 4(60) + 9(16) = 416 kcal.', en: 'Multiply 16 g fat by 9, not 4: 4(8) + 4(60) + 9(16) = 416 kcal.' } }
            ],
            wrongFeedback: { vi: 'Tính lần lượt 4(8) + 4(60) + 9(16) rồi cộng ba kết quả.', en: 'Compute 4(8) + 4(60) + 9(16) and add the three terms.' },
            explain: { vi: 'E = 4(8) + 4(60) + 9(16) = 416 kcal.', en: 'E = 4(8) + 4(60) + 9(16) = 416 kcal.' } },

          { id: 'b7me-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Nhà sản xuất giảm chất béo từ 16 g còn 12 g (giữ nguyên p, c). E mới bằng bao nhiêu kcal?', en: 'The maker cuts fat from 16 g to 12 g (p and c unchanged). What is the new E in kcal?' },
            answer: 380, tolerance: 0, unit: { vi: 'kcal', en: 'kcal' },
            commonErrors: [
              { value: 400, feedback: { vi: 'Bạn bớt 4 × 4 = 16 kcal; chất béo là 9 kcal/g nên phải bớt 9 × 4 = 36 kcal: 416 − 36 = 380.', en: 'You took off 4 × 4 = 16 kcal; fat is 9 kcal/g, so subtract 9 × 4 = 36: 416 − 36 = 380.' } },
              { value: 412, feedback: { vi: 'Bạn chỉ trừ 4; 4 g béo ứng với 9 × 4 = 36 kcal: 416 − 36 = 380.', en: 'You subtracted only 4; 4 g of fat is 9 × 4 = 36 kcal: 416 − 36 = 380.' } }
            ],
            wrongFeedback: { vi: 'Bớt 4 g béo thì E giảm 9 × 4 = 36 kcal.', en: 'Removing 4 g of fat lowers E by 9 × 4 = 36 kcal.' },
            explain: { vi: 'E mới = 416 − 9 × 4 = 416 − 36 = 380 kcal (hoặc 4(8) + 4(60) + 9(12) = 32 + 240 + 108 = 380).', en: 'New E = 416 − 9 × 4 = 416 − 36 = 380 kcal (or 32 + 240 + 108 = 380).' } },

          { id: 'b7me-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một bạn ăn 2 hộp bánh này (832 kcal) thay hẳn bữa trưa chính. Nhận xét nào đúng nhất?', en: 'A student eats 2 boxes of this snack (832 kcal) instead of lunch. Which comment is best?' },
            options: [
              { text: { vi: 'Mất cân đối: nhiều đường béo, thiếu đạm và rau', en: 'Unbalanced: high carb/fat, low protein & greens' }, correct: true, feedback: { vi: 'Chuẩn! Dù nhiều kcal nhưng thiếu đạm, vitamin, khoáng chất và chất xơ cần cho cơ thể đang lớn.', en: 'Right! High kcal cannot replace protein, vitamins, minerals, and fibre.' } },
              { text: { vi: 'Rất tốt vì 832 kcal cao hơn bữa cơm 555 kcal', en: 'Great because 832 kcal beats a 555 kcal lunch' }, feedback: { vi: 'Nhiều kcal hơn không có nghĩa là đủ chất; bữa chính cần cân đối nhóm chất.', en: 'More kcal does not mean better nutrition; meals must be balanced.' } },
              { text: { vi: 'Đủ năng lượng cả ngày cho học sinh lớp 7 rồi', en: 'Already meets a full day\'s energy for Grade 7' }, feedback: { vi: 'Nhu cầu tham khảo 12–13 tuổi khoảng 2 000–2 500 kcal/ngày, 832 kcal chưa tới một nửa.', en: 'Ages 12–13 reference is ~2,000–2,500 kcal/day; 832 kcal is less than half.' } },
              { text: { vi: 'Không có chút năng lượng nào từ chất đạm', en: 'Contains zero energy from protein' }, feedback: { vi: 'Vẫn có đạm (2 × 8 = 16 g, cho 64 kcal) nhưng tỉ lệ quá thấp so với đường và béo.', en: 'There is some protein (64 kcal), just too little relative to carbs and fat.' } }
            ],
            explain: { vi: 'Bữa ăn lành mạnh cần cân đối đạm, bột đường, chất béo, vitamin và chất xơ, không chỉ nhìn vào tổng kcal.', en: 'Healthy meals balance protein, carbs, fat, vitamins, and fibre rather than just total kcal.' } }
        ],
        mission: {
          vi: 'Xem nhãn dinh dưỡng trên 1 hộp sữa hoặc gói bánh ở nhà: đọc số gam đạm (p), bột đường (c), chất béo (f) rồi tự tính 4p + 4c + 9f và so với con số kcal in trên bao bì.',
          en: 'Check a milk carton or snack label at home: read protein (p), carbs (c), and fat (f), compute 4p + 4c + 9f, and compare with the printed kcal.'
        }
      },

      review: {
        cards: [
          { id: 'b7me-r1', front: { vi: 'Biểu thức tính năng lượng E (kcal) từ p gam đạm, c gam bột đường, f gam chất béo là gì?', en: 'What is the expression for meal energy E (kcal) from p g protein, c g carbs, f g fat?' },
            back: { vi: 'E = 4p + 4c + 9f (kcal).', en: 'E = 4p + 4c + 9f (kcal).' } },
          { id: 'b7me-r2', front: { vi: 'Trong 3 chất đạm, bột đường, béo, chất nào cho nhiều năng lượng nhất trên 1 gam?', en: 'Among protein, carbs, and fat, which provides the most energy per gram?' },
            back: { vi: 'Chất béo: 9 kcal/g (hơn gấp đôi đạm và bột đường, đều 4 kcal/g).', en: 'Fat: 9 kcal/g (more than double protein and carbs at 4 kcal/g).' } },
          { id: 'b7me-r3', front: { vi: 'Biết E, p và c, công thức tìm ngược số gam chất béo f là gì?', en: 'Given E, p, and c, how do you solve for grams of fat f?' },
            back: { vi: 'f = (E − 4p − 4c) ÷ 9.', en: 'f = (E − 4p − 4c) ÷ 9.' } },
          { id: 'b7me-r4', front: { vi: 'Nếu thay 1 g bột đường bằng 1 g chất béo, năng lượng đổi bao nhiêu kcal?', en: 'Replacing 1 g of carbs with 1 g of fat changes energy by how many kcal?' },
            back: { vi: 'Tăng thêm 5 kcal (vì 9 − 4 = 5).', en: 'Increases by 5 kcal (since 9 − 4 = 5).' } },
          { id: 'b7me-r5', front: { vi: 'Nhu cầu năng lượng tham khảo của học sinh 12–13 tuổi khoảng bao nhiêu?', en: 'What is the approximate reference daily energy range for ages 12–13?' },
            back: { vi: 'Khoảng 2 000–2 500 kcal/ngày tùy giới tính và vận động; cần ăn đủ và cân đối.', en: 'About 2,000–2,500 kcal/day depending on sex and activity; balance matters.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
