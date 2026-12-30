/* c7-npk-label - Đọc bao phân bón: chữ N, P, K là nguyên tố gì? (Liên môn KHTN 7 Nguyên tố hoá học x Toán 7 Tỉ lệ thức, phần trăm).
 * Original text, problems and figures; aligned with KHTN 7 KNTT & Toán 7 KNTT.
 * Labelling convention follows Vietnam Decree 84/2019/ND-CP & QCVN 01-189:2019/BNNPTNT (Circular 09/2019/TT-BNNPTNT):
 * NPK numbers represent mass % of N, P2O5, and K2O. P and K are stated as P2O5 / K2O equivalents (quy đổi), not pure P or K.
 * The three numbers alone do not say what the rest of the bag is made of, and a total under 100% is not evidence of a short
 * or counterfeit bag. See Clemson Cooperative Extension, "Reading a Fertilizer Label":
 * https://hgic.clemson.edu/factsheet/reading-a-fertilizer-label/
 * All bag masses and crop amounts are assumed (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  /* label pair: VI line, EN line at least 18 and 1.15 x the VI size below it (KL.svg.t draws them closer and smaller) */
  function B(x, y, vi, en, size, color) {
    var vs = size || 22, two = en !== vi;
    return '<g class="bi-svg">' + F(x, y, vi, color, vs).replace('<text ', two ? '<text class="vi" ' : '<text ') +
      (two ? F(x, y + Math.round(vs * 1.15), en, color, Math.max(18, Math.round(vs * 0.8))).replace('<text ', '<text class="en" ') : '') + '</g>';
  }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l14,14 M' + (x + 14) + ',' + y + ' l-14,14" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Assumed 50 kg bag of NPK 16-16-8 */
  var figHook = card(
    '<rect x="10" y="10" width="380" height="238" rx="14" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Bao phân bón (giả sử)', 'Fertiliser bag (assumed)', 22, ORANGE) +
    '<rect x="34" y="74" width="332" height="158" rx="16" fill="' + FILL.yellow + '" stroke="#d97706" stroke-width="2.5"/>' +
    F(200, 114, 'NPK 16 - 16 - 8', '#92400e', 26) +
    B(200, 146, 'Khối lượng bao: 50 kg', 'Bag weight: 50 kg', 22, INK) +
    B(200, 200, 'N = 16 kg hay 16% bao?', 'Is N 16 kg or 16%?', 22, BLUE), 258);

  /* Why figure 1: Three macronutrient elements N, P, K and their roles */
  var picNPK = card(
    '<rect x="10" y="10" width="380" height="78" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 40, 'N (Nitrogen): thân, lá', 'N (Nitrogen): stems, leaves', 22, GREEN) +
    '<rect x="10" y="96" width="380" height="78" rx="12" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 126, 'P (P₂O₅): rễ và hoa', 'P (P₂O₅): roots, blooms', 22, ORANGE) +
    '<rect x="10" y="182" width="380" height="78" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 212, 'K (K₂O): quả và củ', 'K (K₂O): fruit, tubers', 22, BLUE), 270);

  /* Why figure 2: Mass percentage formula with illustrative example */
  var picPct = card(
    '<rect x="10" y="10" width="380" height="124" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 42, '3 số NPK là % cả bao', '3 NPK numbers = bag %', 22, BLUE) +
    B(200, 98, 'Số kg = (% / 100) × bao', 'Mass = (% / 100) × bag', 22, INK) +
    '<rect x="10" y="144" width="380" height="124" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 176, 'Ví dụ: bao 20 kg, 15% N', 'Example: 20 kg, 15% N', 22, PURPLE) +
    B(200, 232, 'Lượng N = 15% × 20 = 3 kg', 'N mass = 15% × 20 = 3 kg', 22, INK), 278);

  /* Connect figure: Element symbols N, P2O5, K2O + NPK 15-5-20 ratio */
  var picConnect = card(
    '<rect x="10" y="10" width="380" height="214" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Nhãn NPK 15-5-20 (giả sử)', 'NPK 15-5-20 (assumed)', 22, BLUE) +
    '<rect x="26" y="78" width="104" height="122" rx="10" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    F(78, 126, 'N', GREEN, 28) + F(78, 174, '15%', INK, 22) +
    '<rect x="148" y="78" width="104" height="122" rx="10" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2"/>' +
    F(200, 126, 'P₂O₅', ORANGE, 26) + F(200, 174, '5%', INK, 22) +
    '<rect x="270" y="78" width="104" height="122" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    F(322, 126, 'K₂O', BLUE, 26) + F(322, 174, '20%', INK, 22), 234);

  /* Apply figure: Comparing two assumed 50 kg bags: Type A (16-16-8) vs Type B (15-5-20) */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="64" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 38, 'So 2 bao 50 kg (giả sử)', 'Compare two 50 kg bags', 22, GREEN) +
    seg(10, 74, 390, 74, GREEN, 2) + seg(10, 160, 390, 160, '#cbd5e1', 1.5) +
    B(200, 108, 'Loại A: NPK 16-16-8', 'Type A: NPK 16-16-8', 22, ORANGE) +
    B(200, 194, 'Loại B: NPK 15-5-20', 'Type B: NPK 15-5-20', 22, BLUE), 256);

  /* Summary concept map (400 x 560) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="560" rx="16" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="184" height="186" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="12" y="10" width="376" height="68" rx="16" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3.5"/>' +
      B(200, 40, 'ĐỌC NHÃN PHÂN BÓN NPK', 'READING NPK LABELS', 22, '#14532d');
    s += cell(10, 90, GREEN) + B(102, 126, '3 nguyên tố', '3 elements', 22, GREEN) +
      B(102, 180, 'N: lá · P: rễ', 'N: leaf, P: root', 22, INK) +
      B(102, 234, 'K: quả và củ', 'K: fruit, tubers', 22, GREEN);
    s += cell(206, 90, ORANGE) + B(298, 126, 'Quy ước nhãn', 'Label rule', 22, ORANGE) +
      B(298, 180, '% cả bao phân', 'Bag mass %', 22, INK) +
      B(298, 234, 'N–P₂O₅–K₂O', 'N–P₂O₅–K₂O', 22, ORANGE);
    s += cell(10, 288, BLUE) + B(102, 324, 'Tính số kg', 'Find mass', 22, BLUE) +
      B(102, 378, '% × nặng bao', '% × bag kg', 22, INK) +
      B(102, 432, 'Đổi kg rồi so', 'Compare in kg', 22, BLUE);
    s += cell(206, 288, PURPLE) + B(298, 324, 'Bón an toàn', 'Safe dosing', 22, PURPLE) +
      B(298, 378, 'Đúng giai đoạn', 'Match stage', 22, GREEN) +
      B(298, 432, 'Bón thừa hại', 'Excess harms', 22, RED);
    s += '<rect x="10" y="486" width="380" height="64" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(22, 511) + B(216, 514, '16-16-8 là %, không là kg!', '16-16-8 is %, not kg!', 22, RED);
    return s + '</svg>';
  })();

  /* Key point cards */
  var kpElem = card(B(200, 66, 'N (đạm), P (lân), K (kali)', 'N, P, and K nutrients', 22, GREEN) +
    B(200, 140, 'Cây cần đủ cả ba', 'Plants need all three', 22, INK), 214);
  var kpLabel = card(B(200, 66, '3 số NPK là % cả bao phân', '3 NPK numbers = bag %', 22, ORANGE) +
    B(200, 140, 'Ghi theo N, P₂O₅, K₂O', 'Listed as N, P₂O₅, K₂O', 22, INK), 214);
  var kpCalc = card(B(200, 66, 'Số kg = % × nặng bao', 'Nutrient kg = % × bag', 22, BLUE) +
    B(200, 140, 'Đổi ra kg rồi mới so bao', 'Convert to kg to compare', 22, INK), 214);
  var kpSafe = card(B(200, 66, 'Bón thừa hại rễ và nước', 'Excess harms roots, water', 22, RED) +
    B(200, 140, 'Đeo găng, đọc nhãn kĩ', 'Wear gloves, read label', 22, INK), 214);

  KL.registerLesson({
    id: 'c7-npk-label',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Bao phân bón ghi NPK 16-16-8 nặng 50 kg: chữ N, P, K là nguyên tố gì và chứa bao nhiêu kg mỗi chất?',
      en: 'A 50 kg bag reads NPK 16-16-8: what elements are N, P, K, and how many kg of each are inside?'
    },

    terms: [
      { vi: 'phân bón NPK', en: 'NPK fertiliser', note: { vi: 'phân bón hỗn hợp cung cấp ba nguyên tố đa lượng Nitrogen (N), Phosphorus (P) và Potassium (K)', en: 'compound fertiliser supplying three macronutrients: Nitrogen (N), Phosphorus (P), and Potassium (K)' } },
      { vi: 'phần trăm khối lượng', en: 'mass percentage', note: { vi: 'tỉ số khối lượng chất dinh dưỡng trên tổng khối lượng bao phân tính theo 100 phần', en: 'ratio of nutrient mass to total bag mass expressed per 100 parts' } },
      { vi: 'lân hữu hiệu (P₂O₅) và kali hữu hiệu (K₂O)', en: 'available P₂O₅ and K₂O', note: { vi: 'dạng quy đổi dùng để công bố hàm lượng P và K trên nhãn phân bón ở Việt Nam (QCVN 01-189:2019/BNNPTNT)', en: 'equivalent (oxide) forms used to report P and K on Vietnamese fertiliser labels (QCVN 01-189:2019/BNNPTNT)' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Cách đọc chỉ số NPK trên bao bì phân bón', en: 'How to read NPK numbers on fertiliser bags' },
        url: 'https://www.youtube.com/watch?v=0haPHGKmdCw' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Vai trò của đạm (N), lân (P) và kali (K)', en: 'Roles of nitrogen, phosphorus, and potassium' },
        url: 'https://www.youtube.com/watch?v=Lm4DnUJ14hM' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Hiểu đúng chỉ số NPK 16-16-8 và 20-20-15', en: 'Understanding NPK 16-16-8 and 20-20-15' },
        url: 'https://www.youtube.com/watch?v=sv_CXx1c0PA' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ý nghĩa 3 con số N-P-K trên bao phân bón (tiếng Anh)', en: 'What do NPK numbers on fertiliser mean chemistry' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('what do NPK numbers on fertilizer mean chemistry') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Bài toán phần trăm khối lượng và tỉ lệ lớp 7 (tiếng Anh)', en: 'Percentage of a quantity word problems grade 7 math' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('percentage of a quantity word problems grade 7 math') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Ngoài vườn có bao phân bón nặng 50 kg (giả sử) in dòng chữ "NPK 16-16-8". Minh nhìn vào con số đầu tiên rồi bảo: "Trong bao này có đúng 16 kg đạm (N)!"',
          en: 'A 50 kg fertiliser bag (assumed) in the garden reads "NPK 16-16-8". Looking at the first number, Minh says: "This bag has exactly 16 kg of nitrogen (N)!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Bao phân bón giả sử nặng 50 kg ghi nhãn NPK 16-16-8.', en: 'Assumed 50 kg fertiliser bag labelled NPK 16-16-8.' }
        },
        prompt: { vi: 'Theo con, nhận xét của Minh đúng hay sai?', en: 'Is Minh’s statement right or wrong?' },
        options: [
          { text: { vi: 'Sai, 16 nghĩa là 16% khối lượng của bao', en: 'Wrong, 16 means 16% of the whole bag mass' } },
          { text: { vi: 'Đúng, con số 16 đầu tiên chính là 16 kg N', en: 'Right, the first 16 directly means 16 kg N' } },
          { text: { vi: 'Sai, 16 là tổng số kg cả ba chất N, P, K', en: 'Wrong, 16 is the combined kg of N, P and K' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai!** Ba số `16-16-8` là **phần trăm khối lượng**, không phải số kg. Chỉ khi có 100 kg phân mới có 16 kg N. Bao 50 kg có bao nhiêu kg N, con sẽ tự tính ở bước Khám phá.',
          en: '**Wrong!** The numbers `16-16-8` are **mass percentages**, not kilograms. Only 100 kg of fertiliser would hold 16 kg of N. You will work out the kg of N in the 50 kg bag in the Explore step.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn nhãn NPK, khối lượng bao (giả sử) và bấm vào các ô màu N, P₂O₅, K₂O trên thanh tỉ lệ để khám phá rồi giải hai nhiệm vụ.',
          en: 'Pick an NPK label, bag mass (assumed), and tap the N, P₂O₅, K₂O bar segments to explore, then solve both tasks.'
        },
        widget: 'c7-npk-label/npk-bag',
        tasks: [
          { id: 'try-label', auto: true, text: { vi: 'Đổi sang nhãn NPK 20-20-15 để thấy thanh tỉ lệ thay đổi.', en: 'Switch to NPK 20-20-15 to see the percentage bar shift.' } },
          { id: 'try-bag', auto: true, text: { vi: 'Đổi sang bao 25 kg để so với bao 50 kg.', en: 'Switch to a 25 kg bag to compare with 50 kg.' } },
          { id: 'check-n', auto: true, text: { vi: 'Tính khối lượng đạm (N) trong bao NPK 16-16-8 nặng 50 kg.', en: 'Calculate the kg of N in a 50 kg bag of NPK 16-16-8.' } },
          { id: 'check-k', auto: true, text: { vi: 'Tính khối lượng kali (K₂O) trong bao NPK 15-5-20 nặng 25 kg.', en: 'Calculate the kg of K₂O in a 25 kg bag of NPK 15-5-20.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Theo Nghị định 84/2019/NĐ-CP và QCVN 01-189:2019/BNNPTNT ở Việt Nam, ba chỉ số NPK ghi phần trăm khối lượng của N, P₂O₅ và K₂O.',
            en: 'Under Vietnam’s Decree 84/2019/ND-CP and QCVN 01-189:2019/BNNPTNT, the three NPK figures state mass percentages of N, P₂O₅, and K₂O.'
          } },
          { type: 'chain', title: { vi: 'Nguyên tố N–P–K và cách tính phần trăm khối lượng', en: 'N–P–K elements and mass percentage maths' }, items: [
            { svg: picNPK, alt: { vi: 'N (Nitrogen) giúp thân lá, P (Phosphorus, ghi P2O5) giúp rễ hoa, K (Potassium, ghi K2O) giúp quả củ.', en: 'N (Nitrogen) for stems/leaves, P (Phosphorus as P2O5) for roots/flowers, K (Potassium as K2O) for fruit/tubers.' },
              text: { vi: '**N** nuôi thân lá, **P** giúp rễ hoa, **K** giúp quả củ chắc khoẻ.', en: '**N** grows stems/leaves, **P** aids roots/flowers, **K** supports fruit/tubers.' } },
            { svg: picPct, alt: { vi: 'Ba chỉ số NPK là phần trăm khối lượng của N, P2O5, K2O; tính số kg bằng phần trăm nhân khối lượng bao.', en: 'The three NPK numbers are mass % of N, P2O5, K2O; multiply % by bag mass to get kg.' },
              text: { vi: 'Lấy **% × khối lượng bao** để tính ra số kg từng chất.', en: 'Multiply **% × bag mass** to find kg of each nutrient.' } }
          ] },
          { type: 'check', question: { id: 'c7npk-c1', type: 'mcq',
            prompt: { vi: 'Một bao phân bón ghi nhãn "46-0-0". Cách đọc nào đúng?', en: 'A fertiliser bag is labelled "46-0-0". Which reading is correct?' },
            options: [
              { text: { vi: '46% là đạm, không có lân và kali', en: '46% is nitrogen, with no P or K' }, correct: true, feedback: { vi: 'Đúng. Số đầu là % N, hai số 0 nghĩa là không có P₂O₅ và K₂O.', en: 'Right. The first number is % N; the two zeros mean no P₂O₅ and no K₂O.' } },
              { text: { vi: '46 kg là đạm, không có lân và kali', en: '46 kg is nitrogen, with no P or K' }, feedback: { vi: 'Số trên nhãn là phần trăm. Số kg còn tuỳ bao nặng bao nhiêu.', en: 'Label numbers are percentages. The kg depend on the bag’s mass.' } },
              { text: { vi: '46% là lân, không có đạm và kali', en: '46% is phosphorus, with no N or K' }, feedback: { vi: 'Lân (P₂O₅) là số thứ hai, ở đây bằng 0.', en: 'Phosphorus (P₂O₅) is the second number, which is 0 here.' } },
              { text: { vi: '46% là kali, không có đạm và lân', en: '46% is potassium, with no N or P' }, feedback: { vi: 'Kali (K₂O) là số thứ ba, ở đây bằng 0.', en: 'Potassium (K₂O) is the third number, which is 0 here.' } }
            ],
            explain: { vi: 'Đây là phân urê, chỉ bổ sung đạm. Cây cần thêm lân hay kali thì phải dùng loại khác.', en: 'This is urea, which only adds nitrogen. A crop that also needs P or K needs another fertiliser.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**An toàn:** Đeo găng tay khi chạm bao phân, rửa tay bằng xà phòng sau đó, để xa thức ăn và nước uống; học sinh không tự pha hay rải phân một mình.',
            en: '**Safety:** Wear gloves when touching fertiliser bags, wash hands with soap afterwards, keep away from food and water, and do not mix or spread alone.'
          } },
          { type: 'check', question: { id: 'c7npk-c2', type: 'mcq',
            prompt: { vi: 'Bao NPK 10-20-10 (giả sử) có 20% là P₂O₅. Tính riêng nguyên tố P thì chiếm bao nhiêu phần trăm khối lượng bao?', en: 'An assumed NPK 10-20-10 bag is 20% P₂O₅. Counting only the element P, what share of the bag mass is it?' },
            options: [
              { text: { vi: 'Ít hơn 20%, vì P₂O₅ có cả oxygen', en: 'Under 20%, as P₂O₅ also has oxygen' }, correct: true, feedback: { vi: 'Đúng. 20% là cho cả P lẫn O, nên riêng P phải ít hơn.', en: 'Right. The 20% covers both P and O, so P alone is less.' } },
              { text: { vi: 'Đúng 20%, vì P₂O₅ chỉ là tên của P', en: 'Exactly 20%, as P₂O₅ is a name for P' }, feedback: { vi: 'P₂O₅ là công thức có hai nguyên tố, không phải tên riêng của P.', en: 'P₂O₅ is a formula with two elements, not another name for P.' } },
              { text: { vi: 'Nhiều hơn 20%, vì P₂O₅ có hai P', en: 'Over 20%, as P₂O₅ has two P atoms' }, feedback: { vi: 'Hai nguyên tử P vẫn chỉ là một phần của P₂O₅.', en: 'Two P atoms are still only part of P₂O₅.' } },
              { text: { vi: 'Bằng 0%, vì trong P₂O₅ không có P', en: 'It is 0%, as there is no P in P₂O₅' }, feedback: { vi: 'Kí hiệu P có trong công thức, nên bao có phosphorus.', en: 'The symbol P is in the formula, so the bag has phosphorus.' } }
            ],
            explain: { vi: '20% P₂O₅ quy đổi ứng với khoảng 8,7% nguyên tố P. Số K₂O quy đổi cũng gồm cả oxygen như vậy.', en: '20% P₂O₅ equivalent is about 8.7% elemental P. The K₂O equivalent figure includes oxygen in the same way.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: 3 nguyên tố N–P–K, quy ước ghi nhãn % N–P2O5–K2O, cách tính kg theo %, bón an toàn đúng liều.', en: 'Four-box map: N–P–K elements, % N–P2O5–K2O label convention, kg calculation, and safe dosing.' },
          caption: { vi: 'Tóm tắt cách đọc nhãn NPK và tính toán khối lượng chất dinh dưỡng.', en: 'Summary of reading NPK labels and calculating nutrient masses.' }
        },
        keyPoints: [
          { svg: kpElem, alt: { vi: 'N (đạm), P (lân), K (kali): cây cần đủ cả ba.', en: 'N, P and K nutrients: plants need all three.' },
            text: { vi: 'N giúp thân lá, P giúp rễ hoa, K giúp nuôi quả củ.', en: 'N supports leaves, P aids roots/flowers, K nourishes fruit/tubers.' } },
          { svg: kpLabel, alt: { vi: '3 số NPK là % khối lượng N–P2O5–K2O.', en: '3 NPK numbers are mass % of N–P2O5–K2O.' },
            text: { vi: 'Ba chỉ số NPK là phần trăm khối lượng N, P₂O₅, K₂O.', en: 'The three NPK numbers give mass % of N, P₂O₅, K₂O.' } },
          { svg: kpCalc, alt: { vi: 'Khối lượng chất = % × khối lượng bao.', en: 'Nutrient mass = % × bag mass.' },
            text: { vi: 'Lấy phần trăm nhân khối lượng bao để tìm số kg chất.', en: 'Multiply % by bag mass to find kg of each nutrient.' } },
          { svg: kpSafe, alt: { vi: 'Bón đúng liều, đeo găng tay và đọc nhãn kĩ.', en: 'Dose safely, wear gloves, and read the label.' },
            text: { vi: 'Đeo găng tay, bón đúng liều để tránh cháy rễ và ô nhiễm nước.', en: 'Wear gloves and dose properly to avoid root burn and water pollution.' } }
        ],
        links: [
          { lesson: 'c7-elements', note: { vi: 'Bài Nguyên tố hoá học ôn lại kí hiệu hoá học của Nitrogen (N), Phosphorus (P) và Potassium (K).', en: 'Chemical elements reviews the symbols for Nitrogen (N), Phosphorus (P), and Potassium (K).' } },
          { lesson: 'm7-proportion', note: { vi: 'Bài Tỉ lệ thức luyện thêm cách rút gọn tỉ số và tìm đại lượng theo tỉ lệ.', en: 'Proportions practises simplifying ratios and scaling quantities proportionally.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'c7npk-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Nhãn NPK 15-5-20 (giả sử): N 15%, P₂O₅ 5%, K₂O 20%.', en: 'Assumed NPK 15-5-20 label: N 15%, P₂O₅ 5%, K₂O 20%.' }
            },
            prompt: { vi: 'Trên nhãn NPK 15-5-20 (giả sử), K là nguyên tố nào và tỉ số N : K₂O rút gọn là bao nhiêu?', en: 'On an NPK 15-5-20 label (assumed), which element is K, and what is the simplified ratio N : K₂O?' },
            options: [
              { text: { vi: 'Potassium và tỉ số 3 : 4', en: 'Potassium and ratio 3 : 4' }, correct: true, feedback: { vi: 'Chuẩn! K là Potassium (Kali), và 15 : 20 rút gọn cùng chia 5 được 3 : 4.', en: 'Spot on! K is Potassium, and 15 : 20 simplifies by 5 to 3 : 4.' } },
              { text: { vi: 'Potassium và tỉ số 4 : 3', en: 'Potassium and ratio 4 : 3' }, feedback: { vi: 'Nguyên tố Potassium đúng, nhưng N là 15% đứng trước K₂O 20%; con viết lại tỉ số đúng thứ tự.', en: 'Potassium is right, but N (15%) comes before K₂O (20%); write the ratio in the right order.' } },
              { text: { vi: 'Phosphorus và tỉ số 3 : 4', en: 'Phosphorus and ratio 3 : 4' }, feedback: { vi: 'Tỉ số 3 : 4 đúng, nhưng Phosphorus là P; xem lại tên của K.', en: 'The 3 : 4 ratio is right, but Phosphorus is P; check the name for K.' } },
              { text: { vi: 'Phosphorus và tỉ số 4 : 3', en: 'Phosphorus and ratio 4 : 3' }, feedback: { vi: 'Phosphorus kí hiệu là P. Tỉ số N : K₂O phải viết số của N trước.', en: 'Phosphorus has the symbol P. In N : K₂O, the N number comes first.' } }
            ],
            explain: { vi: 'K là kí hiệu của Potassium (Kali); tỉ số N : K₂O = 15 : 20 = 3 : 4.', en: 'K is Potassium; the N : K₂O ratio is 15 : 20 = 3 : 4.' } },

          { id: 'c7npk-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Vườn rau cần 8 kg đạm (N) để bón lót (giả sử). Một bao NPK 20-20-15 nặng 45 kg có bao nhiêu kg đạm, để biết một bao đã đủ chưa?', en: 'A vegetable plot needs 8 kg of nitrogen (N) before planting (assumed). How many kg of N does one 45 kg bag of NPK 20-20-15 hold, to see if one bag is enough?' },
            answer: 9, tolerance: 0, unit: { vi: 'kg', en: 'kg' },
            commonErrors: [
              { value: 20, feedback: { vi: '20 là phần trăm, không phải kg. Con lấy phần trăm đó của khối lượng bao.', en: '20 is a percentage, not kg. Take that percentage of the bag mass.' } },
              { value: 90, feedback: { vi: 'Con quên chia cho 100 khi tính phần trăm.', en: 'You forgot to divide by 100 for the percentage.' } }
            ],
            wrongFeedback: { vi: 'Tìm số nào trên nhãn là % N, rồi lấy phần trăm đó của khối lượng bao.', en: 'Find which label number is % N, then take that percentage of the bag mass.' },
            explain: { vi: '45 × 20% = 45 × 20 / 100 = 9 (kg) đạm N, nhiều hơn mức cần 8 kg nên 1 bao là đủ cho đợt bón.', en: '45 × 20% = 45 × 20 / 100 = 9 kg of N, exceeding the 8 kg target so one bag is enough.' } },

          { id: 'c7npk-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam cộng ba số trên nhãn 16-16-8 được 40%, rồi nói: “Bao này bị thiếu 60%.” Nam sai ở đâu?', en: 'Nam adds the three numbers on a 16-16-8 label, gets 40% and says: “This bag is missing 60%.” Where is Nam wrong?' },
            options: [
              { text: { vi: 'Ba số không đủ thông tin về phần còn lại', en: 'The numbers say too little about the rest' }, correct: true, feedback: { vi: 'Đúng. Nhãn chỉ nêu % N, P₂O₅ và K₂O, nên chưa thể nói bao thiếu gì.', en: 'Right. The label only gives % N, P₂O₅ and K₂O, so nothing shows that the bag is short.' } },
              { text: { vi: 'Ba số là kg nên bao thiếu tới 60 kg phân', en: 'The numbers are kg, so 60 kg is missing' }, feedback: { vi: 'Ba số là phần trăm khối lượng, không phải kg.', en: 'The numbers are mass percentages, not kg.' } },
              { text: { vi: 'Nam cộng sai, ba số phải có tổng là 100%', en: 'Nam added wrong; the total must be 100%' }, feedback: { vi: '16 + 16 + 8 đúng bằng 40, và không có quy định tổng phải là 100%.', en: '16 + 16 + 8 is 40, and no rule says the total must be 100%.' } },
              { text: { vi: 'Phần còn lại là đạm mà nhãn quên không ghi', en: 'The rest is nitrogen the label left out' }, feedback: { vi: 'Toàn bộ đạm đã nằm trong số đầu tiên.', en: 'All the nitrogen is already in the first number.' } }
            ],
            explain: { vi: 'Chỉ từ ba số thì không đủ thông tin để biết phần còn lại gồm gì hay bao có thiếu không.', en: 'From the three numbers alone, there is not enough information to know what the rest is or whether the bag is short.' } },

          { id: 'c7npk-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Cả ruộng cải cần đúng 6 kg đạm (N) (giả sử). Bác Lan dùng phân NPK 15-5-20, chứa 15% N. Bác cần cân ra bao nhiêu kg phân này?', en: 'A whole field of mustard greens needs exactly 6 kg of nitrogen (N) (assumed). Ms Lan uses NPK 15-5-20, which is 15% N. How many kg of this fertiliser must she weigh out?' },
            answer: 40, tolerance: 0, unit: { vi: 'kg', en: 'kg' },
            commonErrors: [
              { value: 0.9, feedback: { vi: 'Con đã tìm 15% của 6 kg. Ở đây 6 kg mới là 15% lượng phân, nên lượng phân phải lớn hơn 6 kg.', en: 'You found 15% of 6 kg. Here 6 kg is only 15% of the fertiliser, so the fertiliser must weigh more than 6 kg.' } },
              { value: 90, feedback: { vi: 'Con nhân 6 với 15. Ở đây 6 kg mới là 15% lượng phân, nên cần tìm cả lượng phân.', en: 'You multiplied 6 by 15. Here 6 kg is only 15% of the fertiliser, so find the whole amount.' } }
            ],
            wrongFeedback: { vi: '6 kg đạm là 15% lượng phân. Con tìm xem 1% là bao nhiêu kg, rồi tìm 100%.', en: '6 kg of N is 15% of the fertiliser. Find how many kg 1% is, then find 100%.' },
            explain: { vi: 'Khối lượng phân cần dùng = 6 : 15% = 6 × 100 / 15 = 40 (kg) để vừa đủ 6 kg đạm N.', en: 'Required fertiliser = 6 / 15% = 6 × 100 / 15 = 40 kg to supply exactly 6 kg of N.' } },

          { id: 'c7npk-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Lỡ bón gấp đôi liều cho chậu rau, hôm sau lá héo dù đất vẫn ẩm. Nên nhờ người lớn làm gì trước tiên?', en: 'A potted vegetable got twice the dose by mistake and wilts next day although the soil is moist. What should you ask an adult to do first?' },
            options: [
              { text: { vi: 'Tưới đẫm cho nước rửa bớt phân khỏi đất', en: 'Water well to wash extra fertiliser out' }, correct: true, feedback: { vi: 'Đúng. Rễ đang bị phân đậm đặc làm hại, cần giảm bớt phân trong đất.', en: 'Right. Strong fertiliser is hurting the roots, so the amount in the soil must come down.' } },
              { text: { vi: 'Bón thêm một lần nữa để lá xanh trở lại', en: 'Feed once more to turn the leaves green' }, feedback: { vi: 'Cây héo vì thừa phân, bón thêm sẽ hại rễ nặng hơn.', en: 'It wilts from too much fertiliser; more would hurt the roots further.' } },
              { text: { vi: 'Đổi sang phân có ba số cao hơn cho khoẻ', en: 'Switch to a fertiliser with higher numbers' }, feedback: { vi: 'Số càng cao thì phân càng đậm, rễ càng dễ hỏng.', en: 'Higher numbers mean stronger fertiliser and more root damage.' } },
              { text: { vi: 'Ngừng tưới vài ngày để đất khô hẳn ra', en: 'Stop watering until the soil is fully dry' }, feedback: { vi: 'Đất khô làm phân càng đậm quanh rễ.', en: 'Drying makes the fertiliser around the roots even stronger.' } }
            ],
            explain: { vi: 'Hứng nước chảy ra ở đáy chậu, không đổ xuống ao hay kênh. Lần sau, người lớn bón đúng liều ghi trên bao.', en: 'Catch the water that drains out and do not pour it into ponds or canals. Next time, an adult follows the dose on the bag.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát hai bao phân bón 50 kg giả sử trên hình rồi trả lời 3 câu hỏi.',
          en: 'Compare the two assumed 50 kg fertiliser bags above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Hai bao phân 50 kg giả sử: Loại A là NPK 16-16-8; Loại B là NPK 15-5-20.', en: 'Two assumed 50 kg bags: Type A is NPK 16-16-8; Type B is NPK 15-5-20.' }
        },
        questions: [
          { id: 'c7npk-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Vườn cây ăn trái cần 14 kg K₂O (giả sử) và đã có một bao 50 kg Loại A (16-16-8). Vườn còn thiếu bao nhiêu kg K₂O?', en: 'An orchard needs 14 kg of K₂O (assumed) and already has one 50 kg bag of Type A (16-16-8). How many more kg of K₂O does it need?' },
            answer: 10, tolerance: 0, unit: { vi: 'kg', en: 'kg' },
            commonErrors: [
              { value: 4, feedback: { vi: 'Đây là số kg K₂O bao Loại A đã có. Đề hỏi phần còn thiếu.', en: 'That is the K₂O already in the Type A bag. The question asks what is still missing.' } },
              { value: 6, feedback: { vi: 'Con đã lấy 14 trừ 8, nhưng 8 là phần trăm. Đổi ra kg trước.', en: 'You took 8 from 14, but 8 is a percentage. Change it to kg first.' } }
            ],
            wrongFeedback: { vi: 'Tìm số kg K₂O trong bao Loại A, rồi lấy số cần trừ đi.', en: 'Find the kg of K₂O in the Type A bag, then subtract it from what is needed.' },
            explain: { vi: 'Bao A có 8% × 50 = 4 kg K₂O. Còn thiếu 14 − 4 = 10 kg.', en: 'Bag A has 8% × 50 = 4 kg of K₂O. Still needed: 14 − 4 = 10 kg.' } },

          { id: 'c7npk-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Hai bao trên hình đều nặng 50 kg. Bao Loại A (16-16-8) chứa nhiều hơn bao Loại B (15-5-20) bao nhiêu kg lân quy đổi theo P₂O₅?', en: 'Both bags above weigh 50 kg. How many more kg of phosphorus (as P₂O₅) does Type A (16-16-8) hold than Type B (15-5-20)?' },
            answer: 5.5, tolerance: 0.01, unit: { vi: 'kg', en: 'kg' },
            commonErrors: [
              { value: 11, feedback: { vi: '11 là chênh lệch phần trăm. Con đổi ra kg với bao 50 kg.', en: '11 is the difference in percent. Change it to kg for a 50 kg bag.' } }
            ],
            wrongFeedback: { vi: 'Tính số kg P₂O₅ của từng bao rồi trừ.', en: 'Find the kg of P₂O₅ in each bag, then subtract.' },
            explain: { vi: 'Loại A: 16% × 50 = 8 kg; Loại B: 5% × 50 = 2,5 kg → hiệu = 8 − 2,5 = 5,5 (kg) P₂O₅ quy đổi.', en: 'Type A: 8 kg; Type B: 2.5 kg -> difference = 8 − 2.5 = 5.5 kg P₂O₅ equivalent.' } },

          { id: 'c7npk-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'So với Loại A (16-16-8), phân Loại B (15-5-20) hợp hơn với vườn nào?', en: 'Compared with Type A (16-16-8), which garden does Type B (15-5-20) suit better?' },
            options: [
              { text: { vi: 'Vườn ổi đang nuôi quả', en: 'Guava trees filling out fruit' }, correct: true, feedback: { vi: 'Đúng. K₂O của Loại B là 20%, cao hơn hẳn 8% của Loại A, mà kali giúp nuôi quả.', en: 'Right. Type B has 20% K₂O, far more than the 8% in Type A, and potassium supports fruit.' } },
              { text: { vi: 'Vườn cải đang ra lá mới', en: 'Greens growing new leaves' }, feedback: { vi: 'Lá cần nhiều đạm. Số đầu của Loại B là 15, không hơn 16 của Loại A.', en: 'Leaves need nitrogen. Type B’s first number is 15, no higher than Type A’s 16.' } },
              { text: { vi: 'Vườn hoa đang bén rễ', en: 'Young flowers making roots' }, feedback: { vi: 'Rễ và hoa cần lân. Số thứ hai của Loại B chỉ là 5, ít hơn Loại A.', en: 'Roots and flowers need phosphorus. Type B’s second number is only 5, less than Type A.' } },
              { text: { vi: 'Vườn nào cũng như nhau', en: 'Any garden, just the same' }, feedback: { vi: 'Tổng ba số bằng nhau, nhưng phần lân và phần kali rất khác nhau.', en: 'The three numbers add up the same, but the P and K shares are very different.' } }
            ],
            explain: { vi: 'Loại B hơn Loại A ở số thứ ba, tức là K₂O quy đổi. Kali giúp nuôi quả và củ.', en: 'Type B beats Type A only in the third number, K₂O equivalent. Potassium supports fruit and tubers.' } }
        ],
        mission: {
          vi: 'Nếu nhà con có trồng cây cảnh hay rau, cùng người lớn đọc nhãn trên gói phân bón (đeo găng tay nếu cầm bao, rửa tay bằng xà phòng sau đó, không để phân gần thức ăn và không tự pha hay rải phân một mình) để tìm ba con số NPK và tính nhanh số gam đạm nhé.',
          en: 'If your home has garden plants, read a fertiliser label with an adult (wear gloves if holding the pack, wash hands with soap afterwards, never store near food, and do not mix or spread alone) to spot the three NPK numbers and calculate the grams of N.'
        }
      },

      review: {
        cards: [
          { id: 'c7npk-r1', front: { vi: 'Bao 30 kg ghi NPK 10-20-10 (giả sử) chứa bao nhiêu kg lân (P₂O₅)?', en: 'An assumed 30 kg bag of NPK 10-20-10 contains how many kg of P₂O₅?' },
            back: { vi: '20% × 30 kg = 6 kg P₂O₅ quy đổi.', en: '20% × 30 kg = 6 kg P₂O₅ equivalent.' } },
          { id: 'c7npk-r2', front: { vi: 'Nêu nhanh vai trò chính của ba nguyên tố N, P, K với cây trồng.', en: 'Briefly state the main roles of N, P, and K for plants.' },
            back: { vi: 'N giúp phát triển thân lá; P hỗ trợ rễ và ra hoa; K giúp nuôi quả, củ và tăng sức chống chịu.', en: 'N grows stems/leaves; P supports roots/flowers; K nourishes fruit/tubers and strengthens plants.' } },
          { id: 'c7npk-r3', front: { vi: 'Bao NPK 20-10-10 có tổng ba số là 40%. Chỉ từ ba số đó, có biết 60% còn lại gồm gì, hay bao có bị thiếu không?', en: 'NPK 20-10-10 totals 40%. From those three numbers alone, can you tell what the other 60% is, or whether the bag is short?' },
            back: { vi: 'Không đủ thông tin. Ba số chỉ cho % N, % P₂O₅ quy đổi và % K₂O quy đổi; chúng không cho biết thành phần cụ thể của phần còn lại.', en: 'Not enough information. The numbers only give % N, % P₂O₅ equivalent and % K₂O equivalent; they do not say what the rest is made of.' } },
          { id: 'c7npk-r4', front: { vi: 'Con số 20 đầu tiên trong nhãn NPK 20-10-10 có nghĩa là 20 kg hay 20%?', en: 'Does the first 20 on an NPK 20-10-10 label mean 20 kg or 20%?' },
            back: { vi: 'Nghĩa là 20% khối lượng bao phân là đạm tổng số (N), không phải 20 kg.', en: 'It means 20% of the bag mass is total nitrogen (N), not 20 kg.' } },
          { id: 'c7npk-r5', front: { vi: 'Bón phân NPK vượt quá liều khuyến cáo gây ra tác hại nào?', en: 'What harm does applying excess NPK fertiliser cause?' },
            back: { vi: 'Làm cây dễ cháy rễ, héo lá, lãng phí và rửa trôi gây ô nhiễm đất, nguồn nước.', en: 'It can burn roots, waste resources, and leach into soil and waterways, causing pollution.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
