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
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Assumed 50 kg bag of NPK 16-16-8 */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="226" rx="14" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Bao phân bón vườn nhà (giả sử)', 'Garden fertiliser bag (assumed)', 18, ORANGE) +
    '<rect x="76" y="72" width="248" height="146" rx="16" fill="' + FILL.yellow + '" stroke="#d97706" stroke-width="2.5"/>' +
    F(200, 114, 'NPK 16 - 16 - 8', '#92400e', 24) +
    B(200, 150, 'Khối lượng bao: 50 kg', 'Bag weight: 50 kg', 18, INK) +
    B(200, 192, 'N = 16 kg hay 16% bao?', 'Is N 16 kg or 16% of bag?', 18, BLUE), 252);

  /* Why figure 1: Three macronutrient elements N, P, K and their roles */
  var picNPK = card(
    '<rect x="12" y="12" width="376" height="76" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 38, 'N (Nitrogen): giúp phát triển thân, lá', 'N (Nitrogen): grows stems & leaves', 18, GREEN) +
    '<rect x="12" y="96" width="376" height="76" rx="12" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 122, 'P (Phosphorus, P₂O₅): giúp rễ, ra hoa', 'P (Phosphorus, P₂O₅): roots & blooms', 18, ORANGE) +
    '<rect x="12" y="180" width="376" height="76" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 206, 'K (Potassium, K₂O): nuôi quả, củ', 'K (Potassium, K₂O): fruit & tubers', 18, BLUE), 268);

  /* Why figure 2: Mass percentage formula with illustrative example */
  var picPct = card(
    '<rect x="12" y="12" width="376" height="110" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, '3 số NPK là % khối lượng bao', '3 NPK numbers are bag mass %', 18, BLUE) +
    B(200, 90, 'Số kg chất = (% / 100) × bao', 'Mass (kg) = (% / 100) × bag', 18, INK) +
    '<rect x="12" y="134" width="376" height="110" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 162, 'Ví dụ giả sử: bao 20 kg có 15% N', 'Assumed example: 20 kg with 15% N', 18, PURPLE) +
    B(200, 212, 'Khối lượng N = 15% × 20 = 3 kg', 'Nitrogen = 15% × 20 = 3 kg', 18, INK), 258);

  /* Connect figure: Element symbols N, P2O5, K2O + NPK 15-5-20 ratio */
  var picConnect = card(
    '<rect x="12" y="12" width="376" height="206" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Nhãn NPK 15-5-20 (giả sử)', 'NPK 15-5-20 label (assumed)', 18, BLUE) +
    '<rect x="34" y="74" width="96" height="116" rx="10" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    F(82, 118, 'N', GREEN, 26) + F(82, 164, '15%', INK, 20) +
    '<rect x="152" y="74" width="96" height="116" rx="10" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2"/>' +
    F(200, 118, 'P₂O₅', ORANGE, 24) + F(200, 164, '5%', INK, 20) +
    '<rect x="270" y="74" width="96" height="116" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    F(318, 118, 'K₂O', BLUE, 24) + F(318, 164, '20%', INK, 20), 230);

  /* Apply figure: Comparing two assumed 50 kg bags: Type A (16-16-8) vs Type B (15-5-20) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="226" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'So sánh 2 bao phân 50 kg (giả sử)', 'Compare two 50 kg bags (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 154, 388, 154, '#cbd5e1', 1.5) +
    B(200, 96, 'Loại A: NPK 16-16-8 (bao 50 kg)', 'Type A: NPK 16-16-8 (50 kg bag)', 18, ORANGE) +
    B(200, 180, 'Loại B: NPK 15-5-20 (bao 50 kg)', 'Type B: NPK 15-5-20 (50 kg bag)', 18, BLUE), 252);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
      T(240, 42, 'ĐỌC NHÃN PHÂN BÓN NPK & PHẦN TRĂM', 'READING NPK LABELS & PERCENTAGES', { size: 19, weight: 800, fill: '#14532d' });
    s += cell(10, 100, GREEN) + B(122, 140, '3 nguyên tố chính', '3 key elements', 18, GREEN) +
      B(122, 196, 'N: thân lá · P: rễ hoa', 'N: leaf · P: root', 18, INK) +
      B(122, 252, 'K: quả, củ chắc khoẻ', 'K: fruit & tubers', 18, GREEN);
    s += cell(245, 100, ORANGE) + B(357, 140, 'Quy ước ghi nhãn', 'Label standard', 18, ORANGE) +
      B(357, 196, '% khối lượng bao', 'Mass % of bag', 18, INK) +
      B(357, 252, 'Ghi N – P₂O₅ – K₂O', 'Listed N–P₂O₅–K₂O', 18, ORANGE);
    s += cell(10, 322, BLUE) + B(122, 362, 'Tính khối lượng kg', 'Mass in kg', 18, BLUE) +
      B(122, 418, 'Lấy % × khối lượng', 'Multiply % × mass', 18, INK) +
      B(122, 474, 'Đổi tỉ lệ hai chất', 'Compare ratios', 18, BLUE);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Bón đúng liều lượng', 'Safe dosing', 18, PURPLE) +
      B(357, 418, 'Chọn theo giai đoạn', 'Match growth stage', 18, GREEN) +
      B(357, 474, 'Bón thừa hại đất, nước', 'Overuse harms soil', 18, RED);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, '16-16-8 là %, KHÔNG phải 16 kg N!', '16-16-8 is %, NOT 16 kg of N!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards */
  var kpElem = card(B(200, 64, 'N (đạm), P (lân), K (kali)', 'N (nitrogen), P (phosphorus), K', 18, GREEN) +
    B(200, 134, 'Lá – rễ hoa – quả củ cần cả ba', 'Leaves, roots, and fruit need all 3', 18, INK), 210);
  var kpLabel = card(B(200, 64, '3 số NPK là % khối lượng bao', '3 NPK numbers are bag mass %', 18, ORANGE) +
    B(200, 134, 'N, P₂O₅ và K₂O (P, K ghi quy đổi)', 'N, P₂O₅, K₂O (P, K as equivalents)', 18, INK), 210);
  var kpCalc = card(B(200, 64, 'Khối lượng chất = % × khối lượng bao', 'Nutrient kg = % × bag mass', 18, BLUE) +
    B(200, 134, 'Đổi ra kg rồi mới so hai bao', 'Convert to kg before comparing bags', 18, INK), 210);
  var kpSafe = card(B(200, 64, 'Bón thừa dễ cháy rễ, ô nhiễm nước', 'Excess burns roots, pollutes water', 18, RED) +
    B(200, 134, 'Chọn đúng tỉ lệ cho từng giai đoạn', 'Match NPK ratio to crop stage', 18, INK), 210);

  KL.registerLesson({
    id: 'c7-npk-label',
    version: 1,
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
        title: { vi: 'Ý nghĩa 3 con số N-P-K trên bao phân bón (tiếng Anh)', en: 'What do NPK numbers on fertilizer mean chemistry' },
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
          { text: { vi: 'Sai, 16 là 16% khối lượng bao, nên chỉ có 8 kg N', en: 'Wrong, 16 means 16% of bag mass, so only 8 kg N' } },
          { text: { vi: 'Đúng, số 16 đầu tiên chính là 16 kg đạm N', en: 'Right, the first 16 directly means 16 kg N' } },
          { text: { vi: 'Sai, 16 là số kg cả ba chất N, P, K cộng lại', en: 'Wrong, 16 is the combined kg of N, P, and K' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai!** Ba số `16-16-8` là **phần trăm khối lượng**, không phải số kg. Trong bao 50 kg, lượng đạm N là `16% × 50 = 8 kg` (chỉ khi là 100 kg phân mới có 16 kg N).',
          en: '**Wrong!** The numbers `16-16-8` are **mass percentages**, not kilograms. In a 50 kg bag, nitrogen is `16% × 50 = 8 kg` (only 100 kg would hold 16 kg N).'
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
          { type: 'chain', title: { vi: 'Nguyên tố N–P–K và cách tính phần trăm khối lượng', en: 'N–P–K elements and mass percentage math' }, items: [
            { svg: picNPK, alt: { vi: 'N (Nitrogen) giúp thân lá, P (Phosphorus, ghi P2O5) giúp rễ hoa, K (Potassium, ghi K2O) giúp quả củ.', en: 'N (Nitrogen) for stems/leaves, P (Phosphorus as P2O5) for roots/flowers, K (Potassium as K2O) for fruit/tubers.' },
              text: { vi: '**N** nuôi thân lá, **P** giúp rễ hoa, **K** giúp quả củ chắc khoẻ.', en: '**N** grows stems/leaves, **P** aids roots/flowers, **K** supports fruit/tubers.' } },
            { svg: picPct, alt: { vi: 'Ba chỉ số NPK là phần trăm khối lượng của N, P2O5, K2O; tính số kg bằng phần trăm nhân khối lượng bao.', en: 'The three NPK numbers are mass % of N, P2O5, K2O; multiply % by bag mass to get kg.' },
              text: { vi: 'Lấy **% × khối lượng bao** để tính ra số kg từng chất.', en: 'Multiply **% × bag mass** to find kg of each nutrient.' } }
          ] },
          { type: 'check', question: { id: 'c7npk-c1', type: 'mcq',
            prompt: { vi: 'Trên bao phân bón ở Việt Nam ghi "NPK 16-16-8". Con số 16 thứ hai biểu thị phần trăm khối lượng của chất nào?', en: 'A Vietnamese fertiliser bag reads "NPK 16-16-8". What does the second 16 represent as a mass percentage?' },
            options: [
              { text: { vi: 'Lân hữu hiệu quy đổi theo P₂O₅', en: 'Available phosphorus expressed as P₂O₅' }, correct: true, feedback: { vi: 'Chính xác! Theo quy chuẩn ghi nhãn, chỉ số thứ hai là % P₂O₅ quy đổi (không phải % nguyên tố P nguyên chất).', en: 'Exact! By labelling standard, the second number is the % of P₂O₅ equivalent (not elemental P).' } },
              { text: { vi: 'Nguyên tố phosphorus (P) nguyên chất', en: 'Pure elemental phosphorus (P) atoms' }, feedback: { vi: 'Nhãn không ghi theo P nguyên chất mà quy đổi theo P₂O₅ (chỉ số thứ hai).', en: 'Labels report phosphorus as P₂O₅ rather than pure elemental P.' } },
              { text: { vi: 'Đạm tổng số (N) có trong bao phân', en: 'Total nitrogen (N) inside the bag' }, feedback: { vi: 'Đạm tổng số (N) là con số đầu tiên, không phải con số thứ hai.', en: 'Nitrogen (N) is the first number, not the second.' } },
              { text: { vi: 'Kali hữu hiệu quy đổi theo K₂O', en: 'Available potassium expressed as K₂O' }, feedback: { vi: 'Kali hữu hiệu (K₂O) là con số thứ ba (8%), không phải số thứ hai.', en: 'Potassium (K₂O) is the third number (8%), not the second.' } }
            ],
            explain: { vi: 'Thứ tự trên nhãn NPK là N – P₂O₅ – K₂O, nên số thứ hai biểu thị % khối lượng P₂O₅.', en: 'The NPK order is N – P₂O₅ – K₂O, so the second number is mass % of P₂O₅.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Lưu ý bảo vệ môi trường:** Đọc kĩ liều bón ghi trên bao; phân rơi vãi bị nước mưa rửa trôi xuống ao hồ.',
            en: '**Environmental note:** Read the dose printed on the bag; spilt fertiliser is washed by rain into ponds and lakes.'
          } },
          { type: 'check', question: { id: 'c7npk-c2', type: 'mcq',
            prompt: { vi: 'Bao NPK 16-16-8 có tổng ba chỉ số bằng 40%. Chỉ dựa vào ba số này, nhận xét nào đúng?', en: 'NPK 16-16-8 totals 40% across its three numbers. Using only these three numbers, which statement is right?' },
            options: [
              { text: { vi: 'Không đủ thông tin để biết 60% còn lại gồm gì', en: 'Not enough information to tell what the other 60% is' }, correct: true, feedback: { vi: 'Đúng! 16-16-8 chỉ cho biết 16% N, 16% P₂O₅ quy đổi và 8% K₂O quy đổi. Chỉ từ ba số này không biết được thành phần cụ thể của phần còn lại.', en: 'Right! 16-16-8 only gives 16% N, 16% P₂O₅ equivalent and 8% K₂O equivalent. These three numbers alone cannot tell what the rest is made of.' } },
              { text: { vi: '60% còn lại chắc chắn là chất độn vô ích', en: 'The other 60% is surely useless filler' }, feedback: { vi: 'Ba số không nói gì về phần còn lại, nên không thể khẳng định đó là chất gì.', en: 'The three numbers say nothing about the rest, so you cannot claim what it is.' } },
              { text: { vi: 'Bao bị cân thiếu 60% so với khối lượng ghi', en: 'The bag is 60% short of its stated weight' }, feedback: { vi: 'Ba số là % của khối lượng cả bao; tổng 40% không cho biết bao bị cân thiếu.', en: 'The numbers are % of the whole bag mass; a 40% total does not show the bag is short.' } },
              { text: { vi: 'Số 16 thứ hai là % nguyên tố P nguyên chất', en: 'The second 16 is the % of pure elemental P' }, feedback: { vi: 'Số thứ hai là % P₂O₅ quy đổi, không phải % P nguyên chất; số thứ ba cũng là % K₂O quy đổi.', en: 'The second number is % P₂O₅ equivalent, not pure P; the third is likewise % K₂O equivalent.' } }
            ],
            explain: { vi: 'Ba số 16-16-8 là % N, % P₂O₅ quy đổi và % K₂O quy đổi theo khối lượng bao. Chúng không cho biết phần còn lại gồm chất gì, cũng không cho thấy bao bị thiếu.', en: 'The numbers 16-16-8 are % N, % P₂O₅ equivalent and % K₂O equivalent by bag mass. They do not tell what the rest is, nor show that the bag is short.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: 3 nguyên tố N–P–K, quy ước ghi nhãn % N–P2O5–K2O, cách tính kg theo %, bón đúng liều bảo vệ môi trường.', en: 'Four-box map: N–P–K elements, % N–P2O5–K2O label convention, kg calculation, and safe dosing.' },
          caption: { vi: 'Tóm tắt cách đọc nhãn NPK và tính toán khối lượng chất dinh dưỡng.', en: 'Summary of reading NPK labels and calculating nutrient masses.' }
        },
        keyPoints: [
          { svg: kpElem, alt: { vi: 'N (đạm), P (lân), K (kali).', en: 'N (nitrogen), P (phosphorus), K (potassium).' },
            text: { vi: 'N giúp thân lá, P giúp rễ hoa, K giúp nuôi quả củ.', en: 'N supports leaves, P aids roots/flowers, K nourishes fruit/tubers.' } },
          { svg: kpLabel, alt: { vi: '3 số NPK là % khối lượng N–P2O5–K2O.', en: '3 NPK numbers are mass % of N–P2O5–K2O.' },
            text: { vi: 'Ba chỉ số NPK là phần trăm khối lượng N, P₂O₅, K₂O.', en: 'The three NPK numbers give mass % of N, P₂O₅, K₂O.' } },
          { svg: kpCalc, alt: { vi: 'Khối lượng chất = % × khối lượng bao.', en: 'Nutrient mass = % × bag mass.' },
            text: { vi: 'Lấy phần trăm nhân khối lượng bao để tìm số kg chất.', en: 'Multiply % by bag mass to find kg of each nutrient.' } },
          { svg: kpSafe, alt: { vi: 'Bón thừa hại đất và nước.', en: 'Over-fertilising harms soil and water.' },
            text: { vi: 'Bón đúng liều để tránh cháy rễ và ô nhiễm nước.', en: 'Dose properly to avoid root burn and water pollution.' } }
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
            prompt: { vi: 'Nhìn nhãn nối bài Nguyên tố và Tỉ lệ thức (giả sử). K là kí hiệu của nguyên tố nào, và tỉ số phần trăm N : K₂O rút gọn bằng bao nhiêu?', en: 'Look at the linked label (assumed). Which element has symbol K, and what is the simplified ratio of N : K₂O?' },
            options: [
              { text: { vi: 'Potassium và tỉ số 3 : 4', en: 'Potassium and ratio 3 : 4' }, correct: true, feedback: { vi: 'Chuẩn! K là Potassium (Kali), và 15 : 20 rút gọn cùng chia 5 được 3 : 4.', en: 'Spot on! K is Potassium, and 15 : 20 simplifies by 5 to 3 : 4.' } },
              { text: { vi: 'Potassium và tỉ số 4 : 3', en: 'Potassium and ratio 4 : 3' }, feedback: { vi: 'Nguyên tố Potassium đúng, nhưng N là 15% đứng trước K₂O 20% nên phải là 3 : 4.', en: 'Potassium is right, but N (15%) comes before K₂O (20%), giving 3 : 4.' } },
              { text: { vi: 'Phosphorus và tỉ số 3 : 4', en: 'Phosphorus and ratio 3 : 4' }, feedback: { vi: 'Tỉ số 3 : 4 đúng, nhưng Phosphorus kí hiệu là P; K là Potassium.', en: 'Ratio 3 : 4 is right, but Phosphorus is P; K is Potassium.' } },
              { text: { vi: 'Krypton và tỉ số 1 : 4', en: 'Krypton and ratio 1 : 4' }, feedback: { vi: 'Krypton kí hiệu là Kr (khí hiếm), còn 1 : 4 là tỉ số P₂O₅ : K₂O (5 : 20).', en: 'Krypton is Kr (a noble gas), and 1 : 4 is P₂O₅ : K₂O (5 : 20).' } }
            ],
            explain: { vi: 'K là kí hiệu của Potassium (Kali); tỉ số N : K₂O = 15 : 20 = 3 : 4.', en: 'K is Potassium; the N : K₂O ratio is 15 : 20 = 3 : 4.' } },

          { id: 'c7npk-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một bao phân NPK 20-20-15 nặng 45 kg (giả sử). Khối lượng đạm (N) trong bao đó là bao nhiêu kg?', en: 'An assumed 45 kg bag is labelled NPK 20-20-15. How many kg of nitrogen (N) does it contain?' },
            answer: 9, tolerance: 0, unit: { vi: 'kg', en: 'kg' },
            commonErrors: [
              { value: 20, feedback: { vi: '20 là 20% khối lượng bao, không phải 20 kg; tính 20% × 45 kg.', en: '20 means 20% of bag mass, not 20 kg; compute 20% × 45 kg.' } },
              { value: 90, feedback: { vi: 'Con quên chia cho 100 khi tính phần trăm: 45 × 20 / 100 = 9 kg.', en: 'Remember to divide by 100 for percent: 45 × 20 / 100 = 9 kg.' } }
            ],
            wrongFeedback: { vi: 'Tính 20% của 45 kg bằng cách lấy 45 × 20 : 100.', en: 'Find 20% of 45 kg using 45 × 20 / 100.' },
            explain: { vi: '45 × 20% = 45 × 20 / 100 = 9 (kg).', en: '45 × 20% = 45 × 20 / 100 = 9 kg.' } },

          { id: 'c7npk-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam cộng ba số trên bao NPK 16-16-8: 16 + 16 + 8 = 40%. Nam nói: "Bao này thiếu 60%, và mình biết 60% đó gồm gì." Chỉ từ ba số này, có kết luận được bao thiếu 60% hay biết 60% đó gồm gì không?', en: 'Nam adds the numbers on NPK 16-16-8: 16 + 16 + 8 = 40%. Nam says: "This bag is missing 60%, and I know what that 60% is." From these three numbers alone, can you conclude the bag is missing 60%, or know what that 60% is?' },
            options: [
              { text: { vi: 'Không, ba số này không đủ thông tin', en: 'No, these three numbers are not enough information' }, correct: true, feedback: { vi: 'Chính xác! 16-16-8 chỉ cho biết % N, % P₂O₅ quy đổi và % K₂O quy đổi. Tổng 40% không cho thấy bao bị thiếu, và ba số không nói phần còn lại gồm gì.', en: 'Exact! 16-16-8 only gives % N, % P₂O₅ equivalent and % K₂O equivalent. A 40% total does not show the bag is short, and the numbers do not say what the rest is.' } },
              { text: { vi: 'Có, bao chắc chắn thiếu 60% khối lượng', en: 'Yes, the bag is surely missing 60% of its mass' }, feedback: { vi: 'Ba số là % của khối lượng cả bao; tổng 40% không cho biết bao bị thiếu.', en: 'The numbers are % of the whole bag mass; a 40% total does not show anything is missing.' } },
              { text: { vi: 'Có, phần 60% chắc chắn là nước', en: 'Yes, the 60% is surely water' }, feedback: { vi: 'Ba số không nói gì về nước hay chất nào khác, nên không thể khẳng định như vậy.', en: 'The numbers say nothing about water or any other substance, so you cannot claim that.' } },
              { text: { vi: 'Nam cộng sai, 16 + 16 + 8 phải bằng 100%', en: 'Nam added wrong; 16 + 16 + 8 makes 100%' }, feedback: { vi: 'Phép cộng đúng là 40; lỗi của Nam là kết luận vượt quá điều ba số cho biết.', en: 'The sum really is 40; Nam’s mistake is concluding more than the three numbers tell.' } }
            ],
            explain: { vi: 'Ba số trên nhãn chỉ cho % N, % P₂O₅ quy đổi và % K₂O quy đổi. Chỉ từ chúng không kết luận được bao thiếu 60%, cũng không biết 60% đó gồm gì: không đủ thông tin.', en: 'The label numbers only give % N, % P₂O₅ equivalent and % K₂O equivalent. From them alone you cannot conclude the bag is missing 60% or know what that 60% is: not enough information.' } },

          { id: 'c7npk-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Để bón đủ 6 kg đạm (N) cho vườn rau (giả sử) bằng loại NPK 15-5-20 (chứa 15% N), cần dùng bao nhiêu kg phân bón loại này?', en: 'To supply 6 kg of nitrogen (N) to a garden (assumed) using NPK 15-5-20 (15% N), how many kg of this fertiliser are needed?' },
            answer: 40, tolerance: 0, unit: { vi: 'kg', en: 'kg' },
            commonErrors: [
              { value: 0.9, feedback: { vi: '6 × 15% = 0,9 là tìm 15% của 6 kg; ở đây 6 kg chiếm 15% tổng lượng phân nên lấy 6 : 0,15.', en: '6 × 15% = 0.9 finds 15% of 6 kg; here 6 kg is 15% of the total, so compute 6 / 0.15.' } },
              { value: 90, feedback: { vi: '6 × 15 = 90 là nhân ngược; vì 15% lượng phân bằng 6 kg nên tính 6 × 100 : 15 = 40 kg.', en: '6 × 15 = 90 multiplies instead of dividing; since 15% equals 6 kg, compute 6 × 100 / 15 = 40 kg.' } }
            ],
            wrongFeedback: { vi: 'Vì 15% khối lượng phân là 6 kg, tính tổng khối lượng phân bằng 6 × 100 : 15.', en: 'Since 15% of the fertiliser mass is 6 kg, compute 6 × 100 / 15.' },
            explain: { vi: 'Khối lượng phân cần dùng = 6 : 15% = 6 × 100 / 15 = 40 (kg).', en: 'Required fertiliser = 6 / 15% = 6 × 100 / 15 = 40 kg.' } },

          { id: 'c7npk-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu bón gấp đôi lượng phân NPK khuyến cáo với mong muốn cây lớn nhanh gấp đôi, điều gì dễ xảy ra nhất?', en: 'If a grower applies twice the recommended NPK dose hoping plants grow twice as fast, what is most likely to happen?' },
            options: [
              { text: { vi: 'Cây dễ cháy rễ, phân dư làm ô nhiễm đất nước', en: 'Roots can burn and runoff pollutes soil and water' }, correct: true, feedback: { vi: 'Đúng! Nồng độ muối khoáng quá cao làm cây héo/cháy rễ, còn phần dư rửa trôi gây ô nhiễm ao hồ.', en: 'Right! Excess mineral salts damage roots, while runoff pollutes streams and ponds.' } },
              { text: { vi: 'Cây chắc chắn cao và cho quả gấp đôi ngay', en: 'Plants are guaranteed to grow twice as fast' }, feedback: { vi: 'Cây chỉ hấp thụ được một lượng dinh dưỡng nhất định; bón vượt ngưỡng sẽ gây hại cho cây.', en: 'Plants absorb only what they need; excess fertiliser harms rather than doubles growth.' } },
              { text: { vi: 'Phân dư tự bay hơi hết không ảnh hưởng gì', en: 'Extra fertiliser harmlessly evaporates away' }, feedback: { vi: 'Phân dư không biến mất vô hại mà tồn đọng làm chai đất hoặc rửa trôi ra nguồn nước.', en: 'Excess fertiliser degrades soil or leaches into groundwater and rivers.' } },
              { text: { vi: 'Chỉ số N, P, K trên nhãn tự động giảm một nửa', en: 'The NPK percentages on the label drop in half' }, feedback: { vi: 'Hàm lượng phần trăm của phân không đổi; chính lượng muối khoáng đưa vào đất bị quá tải.', en: 'The fertiliser percentage stays the same; the soil receives an overload.' } }
            ],
            explain: { vi: 'Bón quá liều làm rễ cây bị tổn thương (cháy rễ), tốn chi phí và gây ô nhiễm đất, nguồn nước.', en: 'Over-fertilising burns roots, wastes money, and causes soil and water pollution.' } }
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
            prompt: { vi: 'Theo hình trên, một bao 50 kg Loại B (NPK 15-5-20) chứa bao nhiêu kg kali quy đổi theo K₂O?', en: 'From the chart above, how many kg of potassium (as K₂O) are in a 50 kg bag of Type B (NPK 15-5-20)?' },
            answer: 10, tolerance: 0, unit: { vi: 'kg', en: 'kg' },
            commonErrors: [
              { value: 20, feedback: { vi: '20 là 20% khối lượng bao 50 kg, không phải 20 kg; tính 20% × 50.', en: '20 means 20% of 50 kg, not 20 kg; compute 20% × 50.' } }
            ],
            wrongFeedback: { vi: 'Lấy 20% nhân với 50 kg.', en: 'Multiply 20% by 50 kg.' },
            explain: { vi: '50 × 20% = 50 × 20 / 100 = 10 (kg).', en: '50 × 20% = 50 × 20 / 100 = 10 kg.' } },

          { id: 'c7npk-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Bao 50 kg Loại A (16-16-8) chứa nhiều hơn bao 50 kg Loại B (15-5-20) bao nhiêu kg lân (quy đổi theo P₂O₅)?', en: 'How many more kg of phosphorus (as P₂O₅) does a 50 kg bag of Type A (16-16-8) hold than Type B (15-5-20)?' },
            answer: 5.5, tolerance: 0.01, unit: { vi: 'kg', en: 'kg' },
            commonErrors: [
              { value: 11, feedback: { vi: '16 − 5 = 11 là chênh lệch phần trăm (11% của 50 kg), chưa đổi ra kg: 11% × 50 = 5,5 kg.', en: '16 − 5 = 11 is the percentage difference (11% of 50 kg), not kg: 11% × 50 = 5.5 kg.' } }
            ],
            wrongFeedback: { vi: 'Tính P₂O₅ của Loại A (16% × 50 = 8 kg) trừ Loại B (5% × 50 = 2,5 kg).', en: 'Subtract Type B P₂O₅ (5% × 50 = 2.5 kg) from Type A (16% × 50 = 8 kg).' },
            explain: { vi: 'Loại A: 16% × 50 = 8 kg; Loại B: 5% × 50 = 2,5 kg → hiệu = 8 − 2,5 = 5,5 (kg).', en: 'Type A: 8 kg; Type B: 2.5 kg -> difference = 8 − 2.5 = 5.5 kg.' } },

          { id: 'c7npk-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vườn cây ăn trái đang vào giai đoạn nuôi quả cần nhiều kali (K) để quả chắc và ngọt. Nên chọn Loại A (16-16-8) hay Loại B (15-5-20)?', en: 'An orchard is in the fruiting stage and needs higher potassium (K) for firm, sweet fruit. Should they choose Type A (16-16-8) or Type B (15-5-20)?' },
            options: [
              { text: { vi: 'Loại B, vì tỉ lệ K₂O cao hơn hẳn', en: 'Type B, since its K₂O percentage is much higher' }, correct: true, feedback: { vi: 'Chính xác! Giai đoạn nuôi quả cần nhiều kali nên công thức 15-5-20 (20% K₂O) phù hợp hơn 16-16-8 (8% K₂O).', en: 'Exact! Fruiting stages need more potassium, so 15-5-20 (20% K₂O) fits much better than 16-16-8 (8% K₂O).' } },
              { text: { vi: 'Loại A, vì chỉ số đạm đầu tiên cao hơn', en: 'Type A, since its first nitrogen number is higher' }, feedback: { vi: 'Số đầu tiên là đạm (N) thiên về lá; nuôi quả cần ưu tiên số thứ ba là kali (K₂O).', en: 'The first number is nitrogen (N) for leaves; fruiting needs the third number, K₂O.' } },
              { text: { vi: 'Loại A, vì có tổng ba chỉ số bằng nhau hết', en: 'Type A, because all three numbers are equal' }, feedback: { vi: 'Hai loại cùng tổng 40% nhưng tỉ lệ lân và kali rất khác nhau.', en: 'Both sum to 40%, yet their phosphorus and potassium shares differ sharply.' } },
              { text: { vi: 'Chọn loại nào cũng giống hệt nhau với cây quả', en: 'Either type works identically for fruiting trees' }, feedback: { vi: 'Mỗi giai đoạn sinh trưởng cần tỉ lệ N–P–K khác nhau để cây đạt năng suất tốt.', en: 'Different growth stages require different N–P–K ratios.' } }
            ],
            explain: { vi: 'Loại B (15-5-20) có hàm lượng K₂O đạt 20%, cao hơn hẳn Loại A (8%), phù hợp giai đoạn nuôi quả.', en: 'Type B (15-5-20) has 20% K₂O versus 8% in Type A, making it better suited for fruiting.' } }
        ],
        mission: {
          vi: 'Nếu nhà con có trồng cây cảnh hay rau, thử đọc nhãn trên gói phân bón (nhờ người lớn giữ hộ, không chạm trực tiếp tay trần) để tìm ba con số NPK và tính nhanh số gam đạm nhé.',
          en: 'If your home has garden plants, read a fertiliser label with an adult (without touching the granules bare-handed) to spot the three NPK numbers and calculate the grams of N.'
        }
      },

      review: {
        cards: [
          { id: 'c7npk-r1', front: { vi: 'Bao 30 kg ghi NPK 10-20-10 (giả sử) chứa bao nhiêu kg lân (P₂O₅)?', en: 'An assumed 30 kg bag of NPK 10-20-10 contains how many kg of P₂O₅?' },
            back: { vi: '20% × 30 kg = 6 kg P₂O₅.', en: '20% × 30 kg = 6 kg P₂O₅.' } },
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
