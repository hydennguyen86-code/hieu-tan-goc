/* c9-fish-sauce-grade - Đọc độ đạm trên chai nước mắm (Liên môn KHTN 9 Protein x Toán 9 Hệ phương trình bậc nhất hai ẩn).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT),
 * SGK Kết nối tri thức KHTN 9 (Chương IX, Bài 31: Protein) & Toán 9 Tập 1 (Chương I: Hệ hai phương trình bậc nhất hai ẩn).
 * Note: TCVN 5107:2018 original full text was NOT directly verified (unverified), so no official grade thresholds are cited;
 * all bottle grades, volumes, and prices are assumed illustrative values (số liệu giả sử). Rule 66 & 72 strictly observed.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0369a1', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#e0f2fe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', amber: '#fef3c7' };

  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }

  /* Hook figure: BEFORE decision — assumed fish sauce bottle label 30°N (Rule 51) */
  var figHook = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#f8fafc" stroke="' + ORANGE + '" stroke-width="2"/>' +
    B(200, 34, 'Trên nhãn chai nước mắm (giả sử)', 'On a fish sauce label (assumed)', 18, ORANGE) +
    '<rect x="116" y="56" width="168" height="148" rx="14" fill="' + FILL.amber + '" stroke="' + ORANGE + '" stroke-width="2.4"/>' +
    B(200, 92, 'Nước mắm', 'Fish sauce', 18, INK) +
    B(200, 138, '30°N', '30°N', 28, RED) +
    B(200, 182, 'Thể tích: 500 mL', 'Volume: 500 mL', 18, BLUE) +
    B(200, 232, 'Kí hiệu 30°N có nghĩa là gì?', 'What does 30°N actually mean?', 18, PURPLE), 256);

  /* Why fig 1: Protein hydrolysis & meaning of °N (Rule 52 neutral) */
  var picHydrolysis = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#f8fafc" stroke="' + PURPLE + '" stroke-width="2"/>' +
    B(200, 34, 'Đạm trong nước mắm đến từ đâu?', 'Where does fish sauce nitrogen come from?', 18, PURPLE) +
    '<rect x="24" y="56" width="352" height="48" rx="8" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="1.6"/>' +
    B(200, 86, 'Protein cá + enzyme (ủ chượp)', 'Fish protein + enzymes (fermentation)', 18, BLUE) +
    '<path d="M200 106 V126 M193 118 L200 126 L207 118" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="24" y="130" width="352" height="48" rx="8" fill="' + FILL.amber + '" stroke="' + ORANGE + '" stroke-width="1.6"/>' +
    B(200, 160, 'Thuỷ phân → amino acid chứa nitơ', 'Hydrolysis → nitrogen amino acids', 18, ORANGE) +
    B(200, 218, '°N = số gam nitơ toàn phần / 1 lít', '°N = grams of total nitrogen per 1 L', 18, GREEN), 256);

  /* Why fig 2: Neutral unit & label reading reminders (Rule 52 — no leaks of c2, p4, p6, a3) */
  var picLabelLimit = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#f8fafc" stroke="' + GREEN + '" stroke-width="2"/>' +
    B(200, 34, 'Hai bước trước khi tính và chọn mua', 'Two steps before calculating or buying', 18, GREEN) +
    '<rect x="24" y="60" width="352" height="72" rx="8" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="1.6"/>' +
    B(200, 88, 'Tổng gam nitơ: m_N = °N × V (lít)', 'Total nitrogen: m_N = °N × V (L)', 18, GREEN) +
    B(200, 120, 'Đổi mL sang L trước khi nhân', 'Convert mL to L before multiplying', 18, INK) +
    '<rect x="24" y="148" width="352" height="76" rx="8" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="1.6"/>' +
    B(200, 178, 'Đọc kĩ tên chỉ tiêu và đơn vị', 'Read exact metric names and units', 18, PURPLE) +
    B(200, 210, 'So sánh đầy đủ giá và dung tích', 'Compare both price and bottle size', 18, INK), 256);

  /* Connect figure (Rule 61 distinct 3-step equation-flow template, 400x240) */
  var figConnect = '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="400" height="240" rx="14" fill="#f8fafc"/>' +
    '<rect x="14" y="12" width="174" height="84" rx="10" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2"/>' +
    B(101, 40, 'Bình 1: 35°N', 'Flask 1: 35°N', 18, ORANGE) +
    B(101, 76, 'Thể tích x (L)', 'Volume x (L)', 18, INK) +
    '<rect x="212" y="12" width="174" height="84" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(299, 40, 'Bình 2: 15°N', 'Flask 2: 15°N', 18, BLUE) +
    B(299, 76, 'Thể tích y (L)', 'Volume y (L)', 18, INK) +
    '<path d="M101 98 L175 130 M299 98 L225 130" fill="none" stroke="#64748b" stroke-width="2.8" stroke-linecap="round"/>' +
    '<rect x="24" y="132" width="352" height="94" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 164, 'Mục tiêu: 1 L nước mắm 21°N', 'Target: 1 L of 21°N sauce', 18, PURPLE) +
    B(200, 204, 'Lập hệ: thể tích & tổng gam N', 'System: volume & total g N', 18, INK) +
    '</svg>';

  /* Apply figure — assumed market comparison Bottle X vs Bottle Y (Rule 52 & 69) */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="48" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 34, 'Hai chai nước mắm ở chợ (giả sử)', 'Two market bottles (assumed)', 18, BLUE) +
    '<rect x="22" y="72" width="168" height="156" rx="10" fill="' + FILL.amber + '" stroke="' + ORANGE + '" stroke-width="1.8"/>' +
    B(106, 102, 'Chai X', 'Bottle X', 18, ORANGE) +
    B(106, 140, '32°N · 0,5 L', '32°N · 0.5 L', 18, INK) +
    B(106, 184, '48 000 đ', '48,000 VND', 18, ORANGE) +
    '<rect x="210" y="72" width="168" height="156" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    B(294, 102, 'Chai Y', 'Bottle Y', 18, BLUE) +
    B(294, 140, '20°N · 0,5 L', '20°N · 0.5 L', 18, INK) +
    B(294, 184, '35 000 đ', '35,000 VND', 18, BLUE), 256);

  /* Summary concept map (480 x 580) — Distinct ladder layout (Rule 61) & neutral (Rule 52) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 580" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="580" fill="#f8fafc"/>';
    s += '<rect x="18" y="12" width="444" height="66" rx="14" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="3.5"/>' +
      T(240, 40, 'ĐỌC ĐỘ ĐẠM NƯỚC MẮM', 'FISH SAUCE NITROGEN GRADE', { size: 20, weight: 800, fill: '#9a3412' });
    s += '<rect x="18" y="94" width="444" height="106" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.4"/>' +
      B(240, 126, 'KHTN 9: Thuỷ phân protein cá', 'Science 9: Fish protein hydrolysis', 20, PURPLE) +
      B(240, 170, '°N = gam nitơ toàn phần / 1 L', '°N = g total nitrogen / 1 L', 20, INK);
    s += '<rect x="18" y="214" width="444" height="106" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.4"/>' +
      B(240, 246, 'Toán 9: Hệ phương trình pha trộn', 'Math 9: Blending linear systems', 20, BLUE) +
      B(240, 290, 'Bảo toàn thể tích & tổng gam N', 'Conserve volume and total g N', 20, INK);
    s += '<rect x="18" y="334" width="444" height="106" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.4"/>' +
      B(240, 366, 'Chọn mua & pha nước chấm', 'Smart buying & dilution', 20, GREEN) +
      B(240, 410, 'So giá mỗi gam N & thể tích chai', 'Compare cost/g N & bottle size', 20, INK);
    s += '<rect x="18" y="458" width="444" height="106" rx="12" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.4"/>' +
      B(240, 492, 'Đọc nhãn khoa học', 'Reading labels scientifically', 20, PURPLE) +
      B(240, 536, 'Đối chiếu đúng chỉ tiêu và đơn vị', 'Verify exact metrics and units', 20, INK);
    return s + '</svg>';
  })();

  /* Distinct keyPoint top-banner card (Rule 61, different from p7-truck-blindspot strip; neutral per Rule 52) */
  function kpBanner(tagVi, tagEn, st, bg, vi, en) {
    return '<svg viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="348" height="118" rx="14" fill="#ffffff" stroke="' + st + '" stroke-width="2.2"/>' +
      '<rect x="6" y="6" width="348" height="44" rx="12" fill="' + bg + '"/>' +
      T(180, 28, tagVi, tagEn, { size: 16, weight: 800, fill: st }) +
      T(180, 84, vi, en, { size: 16, weight: 700, fill: INK }) +
      '</svg>';
  }

  var kpUnit = kpBanner('Đơn vị °N', 'Unit °N', ORANGE, FILL.amber, 'Số gam nitơ toàn phần trong 1 L', 'Grams of total nitrogen per 1 L');
  var kpSystem = kpBanner('Hệ pha trộn', 'Blending system', BLUE, FILL.blue, '1 pt thể tích & 1 pt tổng N', '1 volume eq & 1 nitrogen eq');
  var kpCost = kpBanner('Tính tổng đạm', 'Total nitrogen', GREEN, FILL.green, 'm_N = °N × V (L); so giá mỗi g N', 'm_N = °N × V (L); compare cost/g N');
  var kpLabel = kpBanner('Đọc nhãn chai', 'Label reading', PURPLE, FILL.purple, 'Kiểm tra đúng tên chỉ tiêu in sẵn', 'Verify the exact printed metric');

  KL.registerLesson({
    id: 'c9-fish-sauce-grade',
    version: 2,
    minutes: 24,
    summary: {
      vi: 'Con số 30°N trên chai nước mắm đo đại lượng nào, và làm sao pha chuẩn độ đạm cần dùng?',
      en: 'What does 30°N on a fish sauce bottle measure, and how do you blend an exact target grade?'
    },

    terms: [
      { vi: 'độ đạm (°N)', en: 'nitrogen grade (°N)', note: { vi: 'số gam nitơ toàn phần có trong 1 lít nước mắm (g N/L), tạo ra từ quá trình thuỷ phân protein cá', en: 'grams of total nitrogen per 1 liter of fish sauce (g N/L), produced by fish protein hydrolysis' } },
      { vi: 'thuỷ phân protein', en: 'protein hydrolysis', note: { vi: 'phản ứng cắt mạch đại phân tử protein thành các amino acid nhờ enzyme trong quá trình ủ chượp cá', en: 'breaking large protein chains into amino acids via enzymes during fish fermentation' } },
      { vi: 'bảo toàn lượng nitơ', en: 'nitrogen conservation', note: { vi: 'so sánh tổng số gam nitơ trước và sau khi pha', en: 'comparing total grams of nitrogen before and after mixing' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Độ đạm của nước mắm: hiểu sao cho đúng? (VTC14)', en: 'Fish-sauce nitrogen degree explained (VTC14)' }, url: 'https://www.youtube.com/watch?v=j8vmg0w_hAU' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Cách làm nước mắm truyền thống từ cá và muối', en: 'How traditional fish sauce is made from fish and salt' }, url: 'https://www.youtube.com/watch?v=XXHNj-4BVsk' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Quá trình thuỷ phân protein làm nước mắm (tiếng Anh)', en: 'How fish sauce is made protein hydrolysis science' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how fish sauce is made protein hydrolysis fermentation science') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hệ phương trình bài toán pha trộn dung dịch (tiếng Anh)', en: 'Mixture word problems systems of linear equations' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('mixture word problems systems of linear equations algebra') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Đi chợ cùng mẹ, con thấy trên nhãn một chai nước mắm ghi rõ "30°N · 500 mL" (số liệu giả sử). Trước khi so giá với chai khác, con hiểu kí hiệu "30°N" là gì?',
          en: 'At the market, you see a fish sauce bottle labeled "30°N · 500 mL" (assumed). Before comparing prices, what does "30°N" mean?'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Chai nước mắm giả sử có nhãn ghi 30 độ đạm và thể tích 500 mL kèm câu hỏi ý nghĩa 30 độ đạm.', en: 'Assumed fish sauce bottle labeled 30°N and 500 mL asking what 30°N means.' }
        },
        prompt: { vi: 'Kí hiệu "30°N" in trên nhãn chai nước mắm cho biết điều gì?', en: 'What does the symbol "30°N" printed on a fish sauce label tell you?' },
        options: [
          { text: { vi: 'Trong 1 lít nước mắm có 30 gam nitơ toàn phần', en: '1 liter of fish sauce holds 30 g of total nitrogen' } },
          { text: { vi: 'Nước mắm có 30% muối ăn nên vị mặn hơn loại 15°N', en: 'The sauce holds 30% salt so it tastes saltier than 15°N' } },
          { text: { vi: 'Nước mắm có 30% khối lượng là protein nguyên chất', en: 'The sauce contains 30% pure fish protein by mass' } }
        ],
        answer: 0,
        reveal: {
          vi: '**30 gam nitơ toàn phần trong mỗi lít!** `°N` là đơn vị đo hàm lượng nitơ (g N/L) sinh ra từ thuỷ phân protein cá, không phải `%` protein và không phải độ mặn.',
          en: '**30 grams of total nitrogen per liter!** `°N` measures total nitrogen concentration (g N/L) from hydrolyzed fish protein—not a protein percentage and not saltiness.'
        }
      },

      explore: {
        intro: {
          vi: 'Hãy thử phòng pha mẫu gồm hai bình 40°N và 15°N (giả sử): dự đoán lượng rót cho bình 1 L đạt 30°N trước khi mở khóa thanh rót để tự pha 25°N.',
          en: 'Try the blending lab with 40°N and 15°N flasks (assumed): predict the pour for 1 L of 30°N before unlocking the slider to blend 25°N.'
        },
        widget: 'c9-fish-sauce-grade/blend-grade-lab',
        tasks: [
          { id: 'predict-blend', auto: true, text: { vi: 'Dự đoán lượng nước mắm 40°N cần rót vào bình 1 L để đạt đúng 30°N rồi mở khóa thanh rót.', en: 'Predict how much 40°N sauce is needed in 1 L to reach 30°N, unlocking the pour slider.' } },
          { id: 'pour-target', auto: true, text: { vi: 'Chỉnh thanh rót để pha được đúng 1 L nước mắm 25°N và quan sát tổng gam nitơ.', en: 'Adjust the pour slider to blend exactly 1 L of 25°N fish sauce and check total nitrogen.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Protein cá thuỷ phân thành amino acid chứa nitơ (KHTN 9). Ghép với hệ phương trình bậc nhất (Toán 9), ta pha đúng độ đạm và so giá chuẩn xác.',
            en: 'Fish protein hydrolyzes into nitrogen amino acids (Science 9). Paired with linear systems (Math 9), we can blend exact grades and compare value.'
          } },
          { type: 'chain', title: { vi: 'Bản chất hóa học của độ đạm và cách tính lượng nitơ', en: 'Chemistry of nitrogen grade and computing total N' }, items: [
            { svg: picHydrolysis, alt: { vi: 'Protein cá được enzyme thuỷ phân thành amino acid chứa nitơ; độ đạm là số gam nitơ toàn phần trong 1 lít.', en: 'Fish protein hydrolyzes into nitrogen amino acids; °N equals grams of total nitrogen per liter.' },
              text: { vi: 'Thuỷ phân **protein cá** tạo amino acid chứa nitơ; **°N** là số gam nitơ toàn phần trong 1 L.', en: 'Hydrolyzing **fish protein** yields nitrogen amino acids; **°N** is grams of total nitrogen per 1 L.' } },
            { svg: picLabelLimit, alt: { vi: 'Công thức tổng nitơ bằng độ đạm nhân thể tích theo lít và cần đổi mL sang L trước khi tính.', en: 'Total nitrogen equals °N times volume in liters; convert mL to L before multiplying.' },
              text: { vi: 'Đổi thể tích sang lít để tính **m_N = °N × V (L)** và đọc đúng tên chỉ tiêu trên nhãn.', en: 'Convert volume to liters for **m_N = °N × V (L)** and read exact metric names on labels.' } }
          ] },
          { type: 'check', question: { id: 'c9fs-c1', type: 'mcq',
            prompt: { vi: 'Vì sao các phân tử tạo nên "độ đạm" (°N) trong nước mắm lại có nguồn gốc trực tiếp từ protein của cá (KHTN 9)?', en: 'Why do the molecules behind "nitrogen grade" (°N) in fish sauce come directly from fish protein (Science 9)?' },
            options: [
              { text: { vi: 'Vì thuỷ phân protein cá tạo các amino acid chứa nitơ hòa tan', en: 'Hydrolyzing fish protein forms soluble nitrogen amino acids' }, correct: true, feedback: { vi: 'Chuẩn! Khi ủ chượp, enzyme cắt mạch protein cá thành các amino acid và hợp chất nitơ hòa tan trong nước mắm.', en: 'Spot on! During fermentation, enzymes hydrolyze fish protein into soluble amino acids and nitrogen compounds.' } },
              { text: { vi: 'Vì muối ăn hòa tan trong nước mắm tạo trực tiếp ra nguyên tố nitơ', en: 'Dissolved table salt in fish sauce directly produces nitrogen' }, feedback: { vi: 'Muối ăn NaCl chỉ gồm Na và Cl, không có nguyên tố N; muối giúp ức chế vi khuẩn thối trong quá trình ủ.', en: 'Salt (NaCl) contains no nitrogen; it inhibits spoilage bacteria during fermentation.' } },
              { text: { vi: 'Vì chất béo trong cá phân huỷ hoàn toàn thành nitơ khi ủ lâu', en: 'Fish fats break down completely into nitrogen during aging' }, feedback: { vi: 'Chất béo chủ yếu gồm C, H, O chứ không cung cấp nitơ; nitơ đến từ protein cá.', en: 'Fats contain C, H, and O rather than nitrogen; nitrogen comes from fish protein.' } },
              { text: { vi: 'Vì độ đạm đo phần trăm muối ăn nên tỉ lệ thuận với vị mặn', en: 'Nitrogen grade measures salt percentage so it tracks saltiness' }, feedback: { vi: 'Độ đạm đo gam nitơ toàn phần trên 1 lít từ protein cá, không đo phần trăm muối.', en: 'Nitrogen grade measures grams of total nitrogen per liter from protein, not salt percent.' } }
            ],
            explain: { vi: 'Protein là đại phân tử chứa nguyên tố nitơ; quá trình ủ chượp cá thuỷ phân protein thành các amino acid hòa tan tạo vị ngọt đạm và chỉ số °N.', en: 'Proteins contain nitrogen; fermentation hydrolyzes fish protein into soluble amino acids that create umami taste and the °N reading.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Đổi đơn vị trước khi tính:** Vì `°N` tính theo gam nitơ trên **1 lít**, hãy đổi `mL` sang `L` (`÷ 1 000`) trước khi nhân `m_N = °N × V`.',
            en: '**Convert units first:** Since `°N` is grams of nitrogen per **1 liter**, convert `mL` to `L` (`÷ 1,000`) before computing `m_N = °N × V`.'
          } },
          { type: 'check', question: { id: 'c9fs-c2', type: 'mcq',
            prompt: { vi: 'Một chai nước mắm nhỏ ghi nhãn "30°N · 200 mL" (giả sử). Cả chai chứa bao nhiêu gam nitơ toàn phần?', en: 'A small bottle is labeled "30°N · 200 mL" (assumed). How many grams of total nitrogen does the whole bottle hold?' },
            options: [
              { text: { vi: '30 g nitơ vì con số 30°N là lượng đạm của cả chai bất kể cỡ', en: '30 g nitrogen since 30°N is the whole bottle’s total amount' }, feedback: { vi: '30°N là cho 1 L (1 000 mL); chai 200 mL = 0,2 L nên chỉ chứa 30 × 0,2 = 6 g nitơ.', en: '30°N is per 1 L (1,000 mL); a 200 mL = 0.2 L bottle holds 30 × 0.2 = 6 g nitrogen.' } },
              { text: { vi: '6 g nitơ vì đổi 200 mL = 0,2 L rồi tính 30 × 0,2 = 6 g', en: '6 g nitrogen since 200 mL = 0.2 L and 30 × 0.2 = 6 g' }, correct: true, feedback: { vi: 'Đúng! Luôn đổi 200 mL = 0,2 L trước khi nhân với 30 g N/L để ra 6 g nitơ toàn phần.', en: 'Right! Always convert 200 mL = 0.2 L before multiplying by 30 g N/L to get 6 g total nitrogen.' } },
              { text: { vi: '60 g nitơ vì lấy 30% nhân với thể tích 200 mL của chai nước mắm', en: '60 g nitrogen from taking 30% of the 200 mL bottle volume' }, feedback: { vi: '30°N KHÔNG phải 30%; đó là 30 g N trên 1 000 mL (tức 3 g trên 100 mL), nên 200 mL có 6 g N.', en: '30°N is NOT 30%; it is 30 g N per 1,000 mL, so 200 mL holds 6 g N.' } },
              { text: { vi: '150 g nitơ vì lấy 30°N chia cho thể tích 0,2 L của cả chai', en: '150 g nitrogen from dividing 30°N by the 0.2 L bottle volume' }, feedback: { vi: 'Chai nhỏ hơn 1 L thì tổng lượng nitơ phải ít hơn 30 g: nhân 30 × 0,2 = 6 g, không chia.', en: 'A bottle smaller than 1 L holds less than 30 g N: multiply 30 × 0.2 = 6 g, do not divide.' } }
            ],
            explain: { vi: 'Đổi 200 mL = 0,2 L rồi áp dụng m_N = °N × V = 30 × 0,2 = 6 g nitơ toàn phần.', en: 'Convert 200 mL = 0.2 L, then apply m_N = °N × V = 30 × 0.2 = 6 g total nitrogen.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 bậc: bản chất hóa học độ đạm, hệ phương trình pha trộn, chọn mua theo giá mỗi gam nitơ và đọc nhãn khoa học.', en: 'Four-tier ladder: chemistry of °N, blending linear systems, value per gram N, and scientific label reading.' },
          caption: { vi: 'Kết hợp hóa học protein với hệ phương trình bậc nhất để đọc nhãn, pha chế và chọn mua khoa học.', en: 'Combining protein chemistry with linear systems to read labels, blend accurately, and buy smart.' }
        },
        keyPoints: [
          { svg: kpUnit, alt: { vi: 'Độ đạm là số gam nitơ toàn phần trong 1 lít.', en: 'Grade °N is grams of total nitrogen per liter.' },
            text: { vi: '°N là số gam nitơ toàn phần có trong 1 lít.', en: '°N is grams of total nitrogen per 1 liter.' } },
          { svg: kpSystem, alt: { vi: 'Pha trộn hai loại lập hệ thể tích và tổng nitơ.', en: 'Blending two grades uses volume and nitrogen equations.' },
            text: { vi: 'Pha trộn lập hệ bảo toàn thể tích và tổng N.', en: 'Blending uses volume and total N conservation.' } },
          { svg: kpCost, alt: { vi: 'Tính tổng gam nitơ để so giá từng gam đạm.', en: 'Compute total nitrogen to compare cost per gram.' },
            text: { vi: 'Dùng m_N = °N × V (L) để so giá mỗi gam N.', en: 'Use m_N = °N × V (L) to compare cost per g N.' } },
          { svg: kpLabel, alt: { vi: 'Đọc đúng tên chỉ tiêu và đơn vị in trên nhãn.', en: 'Read exact metric names and units on labels.' },
            text: { vi: 'Đọc đúng tên chỉ tiêu và đơn vị in trên nhãn.', en: 'Verify exact metric names and units on labels.' } }
        ],
        links: [
          { lesson: 'c9-starch-protein', note: { vi: 'Ôn lại cấu tạo protein và phản ứng thuỷ phân protein thành amino acid (KHTN 9).', en: 'Reviews protein structure and hydrolysis into amino acids (Science 9).' } },
          { lesson: 'm9-linear-systems', note: { vi: 'Ôn lại cách lập và giải hệ hai phương trình bậc nhất hai ẩn bằng thế hoặc cộng đại số (Toán 9).', en: 'Reviews setting up and solving systems of two linear equations (Math 9).' } }
        ]
      },

      practice: {
        questions: [
          { id: 'c9fs-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: figConnect,
              alt: { vi: 'Sơ đồ 3 bước lập hệ phương trình pha bình 35 độ đạm và bình 15 độ đạm thành 1 lít 21 độ đạm.', en: 'Three-step flow diagram setting up a linear system to blend 35°N and 15°N flasks into 1 L of 21°N.' }
            },
            prompt: { vi: 'Nối KHTN 9 và Toán 9: gọi x (L) là thể tích nước mắm 35°N và y (L) là thể tích nước mắm 15°N cần trộn để thu được đúng 1 L nước mắm 21°N (giả sử). Hệ phương trình nào đúng?', en: 'Linking Science 9 and Math 9: let x (L) of 35°N sauce and y (L) of 15°N sauce be mixed to make 1 L of 21°N sauce (assumed). Which system of equations is correct?' },
            options: [
              { text: { vi: 'x + y = 1 và 35x + 15y = 21 (bảo toàn thể tích và tổng N)', en: 'x + y = 1 and 35x + 15y = 21 (conserving volume and total N)' }, correct: true, feedback: { vi: 'Chuẩn! Phương trình 1 bảo toàn thể tích (x + y = 1 L), phương trình 2 bảo toàn tổng gam nitơ (35x + 15y = 21 × 1).', en: 'Spot on! Equation 1 conserves volume (x + y = 1 L) and equation 2 conserves total nitrogen (35x + 15y = 21 × 1).' } },
              { text: { vi: 'x + y = 21 và 35x + 15y = 1 (đảo tổng độ đạm với thể tích)', en: 'x + y = 21 and 35x + 15y = 1 (swapping grade and volume)' }, feedback: { vi: 'Bị đảo vế phải: tổng thể tích là 1 L còn tổng gam nitơ là 21 × 1 = 21 g.', en: 'Right-hand sides are swapped: total volume is 1 L while total nitrogen is 21 g.' } },
              { text: { vi: 'x + y = 1 và 35x + 15y = 50 (cộng hai độ đạm ban đầu 35 + 15)', en: 'x + y = 1 and 35x + 15y = 50 (summing initial grades 35 + 15)' }, feedback: { vi: 'Tổng gam nitơ trong 1 L hỗn hợp 21°N là 21 × 1 = 21 g, không phải 35 + 15 = 50 g.', en: 'Total nitrogen in 1 L of 21°N blend is 21 g, not 35 + 15 = 50 g.' } },
              { text: { vi: 'x + y = 1 và (35x + 15y)/2 = 21 (lấy trung bình cộng hai bình)', en: 'x + y = 1 and (35x + 15y)/2 = 21 (averaging the two flasks)' }, feedback: { vi: 'Chỉ chia 2 khi tổng thể tích là 2 L; ở đây tổng thể tích là 1 L nên tổng N là 35x + 15y = 21.', en: 'You only divide by 2 for a 2 L mix; for 1 L total, total N is simply 35x + 15y = 21.' } }
            ],
            explain: { vi: 'Bảo toàn thể tích cho x + y = 1; bảo toàn tổng gam nitơ (m_N = °N × V) cho 35x + 15y = 21 × 1 = 21.', en: 'Volume conservation gives x + y = 1; nitrogen conservation (m_N = °N × V) gives 35x + 15y = 21 × 1 = 21.' } },

          { id: 'c9fs-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Giải hệ phương trình pha trộn ở trên (x L loại 35°N và y L loại 15°N để được 1 L loại 21°N, giả sử). Cần rót bao nhiêu mililít (mL) nước mắm loại 35°N?', en: 'Solve the blending system above (x L of 35°N and y L of 15°N to make 1 L of 21°N, assumed). How many milliliters (mL) of 35°N fish sauce are needed?' },
            answer: 300, tolerance: 0, unit: { vi: 'mL', en: 'mL' },
            commonErrors: [
              { value: 0.3, feedback: { vi: '0,3 là tính theo lít! Đề hỏi theo mililít (mL): 0,3 × 1 000 = 300 mL.', en: '0.3 is in liters! The question asks in milliliters (mL): 0.3 × 1,000 = 300 mL.' } },
              { value: 700, feedback: { vi: '700 mL (0,7 L) là lượng nước mắm 15°N (y); đề hỏi lượng loại 35°N (x = 0,3 L = 300 mL).', en: '700 mL (0.7 L) is the 15°N volume (y); the question asks for 35°N (x = 0.3 L = 300 mL).' } }
            ],
            wrongFeedback: { vi: 'Thế y = 1 − x vào 35x + 15(1 − x) = 21 để tìm x (L), rồi nhân 1 000 ra mL.', en: 'Substitute y = 1 − x into 35x + 15(1 − x) = 21 to get x (L), then multiply by 1,000 for mL.' },
            explain: { vi: '35x + 15(1 − x) = 21 ⇒ 20x = 6 ⇒ x = 0,3 L = 300 mL (và y = 700 mL loại 15°N).', en: '35x + 15(1 − x) = 21 ⇒ 20x = 6 ⇒ x = 0.3 L = 300 mL (plus 700 mL of 15°N).' } },

          { id: 'c9fs-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bình cầm chai nước mắm 40°N rồi bảo: "Chai này 40°N tức là chứa 40% muối, chắc chắn mặn gấp hơn hai lần chai 15°N!" Bình nhầm ở đâu?', en: 'Holding a 40°N bottle, Binh says: "40°N means 40% salt, so it must be more than twice as salty as a 15°N bottle!" Where is Binh wrong?' },
            options: [
              { text: { vi: '°N đo số gam nitơ toàn phần/L chứ không phải % hay độ mặn muối', en: '°N measures g total nitrogen/L rather than % or saltiness' }, correct: true, feedback: { vi: 'Chính xác! Độ đạm đo hàm lượng nitơ từ protein cá; vị mặn phụ thuộc hàm lượng muối NaCl, không tỉ lệ với °N.', en: 'Exact! °N measures nitrogen from fish protein; saltiness depends on NaCl content, not °N.' } },
              { text: { vi: '°N là phần trăm khối lượng protein cá nên chai 40°N chứa 40% protein', en: '°N is fish protein percentage so 40°N holds 40% pure protein' }, feedback: { vi: '40°N là 40 g nitơ toàn phần trong 1 L (chỉ khoảng 4% nitơ), không phải 40% protein.', en: '40°N is 40 g total nitrogen per 1 L, not 40% protein by mass.' } },
              { text: { vi: 'Chai 40°N mặn gấp hơn hai lần thật nhưng chỉ là muối biển tự nhiên', en: '40°N really is over twice as salty, just from natural sea salt' }, feedback: { vi: 'Độ đạm cao hơn không làm nước mắm mặn gấp đôi; ngược lại đạm cao thường cho vị ngọt hậu dịu hơn.', en: 'Higher °N does not double saltiness; rich amino acids actually soften the salty taste.' } },
              { text: { vi: 'Nước mắm độ đạm cao như 40°N hoàn toàn không chứa muối ăn NaCl', en: 'High-grade 40°N fish sauce contains zero table salt NaCl' }, feedback: { vi: 'Nước mắm vẫn có muối ăn NaCl để bảo quản khi ủ cá, chỉ là chỉ số °N không đo lượng muối.', en: 'Fish sauce still uses NaCl for preservation; °N simply does not measure salt.' } }
            ],
            explain: { vi: '°N là số gam nitơ toàn phần trong 1 lít (từ thuỷ phân protein cá), không phải phần trăm (%) và không đo độ mặn của muối NaCl.', en: '°N is grams of total nitrogen per liter (from hydrolyzed fish protein), neither a percentage nor a measure of saltiness.' } },

          { id: 'c9fs-p4', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Thấy một chai nước mắm trên kệ ghi nhãn "15°N" (giả sử), Mai lập tức kết luận: "Độ đạm thấp thế này chắc chắn là hàng giả!" Kết luận của Mai sai ở chỗ nào?', en: 'Seeing a shelf bottle labeled "15°N" (assumed), Mai immediately concludes: "With such a low grade, this must be counterfeit!" Why is Mai’s conclusion invalid?' },
            options: [
              { text: { vi: 'Nhãn chỉ cho biết độ đạm công bố, không thể dựa vào đó kết luận giả', en: 'A label only states declared grade and cannot prove a fake bottle' }, correct: true, feedback: { vi: 'Chuẩn! Sản phẩm thật vẫn có nhiều phân khúc độ đạm khác nhau; chỉ nhìn một con số trên nhãn không thể quy chụp là hàng giả.', en: 'Spot on! Genuine products come in multiple grade tiers; a single number on a label cannot prove counterfeit goods.' } },
              { text: { vi: 'Chai 15°N có độ đạm thấp nên chắc chắn là nước mắm bị pha thêm nước', en: 'A 15°N bottle has low grade so it must have been watered down' }, feedback: { vi: 'Nước mắm có thể ở mức 15°N theo quy trình sản xuất hoặc loại rút nước sau; không thể suy luận pha nước hay hàng giả chỉ từ nhãn.', en: 'A 15°N grade can come from normal production tiers or later extractions; a label alone never proves tampering.' } },
              { text: { vi: 'Độ đạm 15°N chỉ dùng cho nước chấm nên không bao giờ được bán thật', en: '15°N is only for dipping sauce so it is never sold genuinely' }, feedback: { vi: 'Nhiều dòng nước mắm thật có độ đạm vừa phải phù hợp kho nấu hằng ngày và được bán hợp pháp.', en: 'Many genuine cooking fish sauces have moderate grades and are sold legally.' } },
              { text: { vi: 'Số 15°N thấp hơn 30°N nên chai đó bị mất một nửa lượng muối ăn chuẩn', en: '15°N is lower than 30°N so it must lack half the normal salt' }, feedback: { vi: '°N không đo lượng muối; và độ đạm thấp hơn không đồng nghĩa là hàng giả.', en: '°N does not measure salt, and lower nitrogen grade does not imply counterfeit.' } }
            ],
            explain: { vi: 'Nhãn sản phẩm chỉ cung cấp thông tin nhà sản xuất công bố (15 g N/L); nhiều dòng nước mắm thật có mức độ đạm vừa phải để nấu ăn, không thể dùng một nhãn để kết luận hàng giả.', en: 'A label only reports the declared grade (15 g N/L); genuine cooking sauces come in lower grades, so a label alone never proves a product is fake.' } },

          { id: 'c9fs-p5', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Mẹ dùng 150 mL nước mắm cốt 40°N (giả sử) và muốn pha thêm nước lọc để thu được bát nước chấm có độ đạm 15°N. Hỏi cần rót thêm bao nhiêu mililít (mL) nước lọc?', en: 'Mom starts with 150 mL of 40°N fish sauce (assumed) and adds plain water to dilute it to 15°N for dipping sauce. How many milliliters (mL) of water must be added?' },
            answer: 250, tolerance: 0, unit: { vi: 'mL', en: 'mL' },
            commonErrors: [
              { value: 400, feedback: { vi: '400 mL là TỔNG thể tích sau khi pha; vì đã có sẵn 150 mL nước mắm nên nước thêm là 400 − 150 = 250 mL.', en: '400 mL is the FINAL total volume; subtracting the initial 150 mL gives 400 − 150 = 250 mL of water.' } },
              { value: 150, feedback: { vi: 'Thêm 150 mL nước chỉ hạ độ đạm xuống một nửa là 20°N, chưa xuống tới 15°N.', en: 'Adding 150 mL of water only halves the grade to 20°N, not 15°N.' } }
            ],
            wrongFeedback: { vi: 'Tính tổng N = 40 × 0,15 = 6 g; thể tích sau V = 6 ÷ 15 = 0,4 L = 400 mL; trừ đi 150 mL ban đầu.', en: 'Find total N = 40 × 0.15 = 6 g; final volume V = 6 ÷ 15 = 0.4 L = 400 mL; subtract 150 mL.' },
            explain: { vi: 'Lượng nitơ bảo toàn: m_N = 40 × 0,15 = 6 g. Để đạt 15°N cần tổng thể tích 6 ÷ 15 = 0,4 L = 400 mL, tức phải thêm 400 − 150 = 250 mL nước lọc.', en: 'Conserved nitrogen: m_N = 40 × 0.15 = 6 g. Reaching 15°N requires 6 ÷ 15 = 0.4 L = 400 mL total, so add 400 − 150 = 250 mL of water.' } },

          { id: 'c9fs-p6', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu rót thêm nước lọc vào 100 mL nước mắm 40°N để thể tích dung dịch tăng gấp đôi (thành 200 mL), tổng số gam nitơ trong dung dịch thay đổi thế nào?', en: 'If you add plain water to 100 mL of 40°N fish sauce to double the total volume (to 200 mL), how does the total grams of nitrogen in the solution change?' },
            options: [
              { text: { vi: 'Tổng gam nitơ giữ nguyên (4 g), chỉ độ đạm giảm một nửa còn 20°N', en: 'Total nitrogen stays unchanged (4 g); only the grade halves to 20°N' }, correct: true, feedback: { vi: 'Chính xác! Nước lọc không chứa nitơ nên tổng 4 g N vẫn ở nguyên trong bát; thể tích tăng gấp đôi chỉ làm nồng độ giảm từ 40°N xuống 20°N.', en: 'Exact! Plain water adds no nitrogen so all 4 g N remains; doubling volume only cuts concentration from 40°N to 20°N.' } },
              { text: { vi: 'Tổng gam nitơ giảm đi một nửa còn 2 g vì nước làm mất bớt đạm', en: 'Total nitrogen drops by half to 2 g because water reduces nitrogen' }, feedback: { vi: 'Pha loãng làm giảm nồng độ (°N trên 1 L), KHÔNG làm mất tổng số gam nitơ có sẵn trong dung dịch.', en: 'Dilution lowers concentration (°N per L), NOT the total grams of nitrogen already present.' } },
              { text: { vi: 'Tổng gam nitơ tăng gấp đôi lên 8 g vì thể tích dung dịch gấp đôi', en: 'Total nitrogen doubles to 8 g because the liquid volume doubled' }, feedback: { vi: 'Nước lọc không bổ sung nitơ nên tổng lượng nitơ không thể tăng lên 8 g.', en: 'Plain water adds no nitrogen, so total nitrogen cannot increase to 8 g.' } },
              { text: { vi: 'Cả tổng gam nitơ lẫn độ đạm đều giữ nguyên 40°N như ban đầu', en: 'Both total nitrogen grams and the 40°N grade stay unchanged' }, feedback: { vi: 'Tổng gam nitơ giữ nguyên (4 g), nhưng độ đạm (°N = g N/L) giảm một nửa xuống 20°N vì thể tích tăng gấp đôi.', en: 'Total nitrogen stays fixed (4 g), yet °N (g N/L) halves to 20°N because volume doubled.' } }
            ],
            explain: { vi: 'Khi pha thêm nước lọc, tổng số gam nitơ bảo toàn (m_N = 40 × 0,1 = 4 g không đổi); thể tích tăng gấp đôi (0,2 L) làm độ đạm giảm còn 4 ÷ 0,2 = 20°N.', en: 'Adding plain water conserves total nitrogen (m_N = 40 × 0.1 = 4 g unchanged); doubling volume (0.2 L) lowers the grade to 4 ÷ 0.2 = 20°N.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Đối chiếu thông số hai chai nước mắm giả sử (Chai X và Chai Y) ở trên để tính tổng đạm, đơn giá mỗi gam nitơ và phạm vi thông tin trên nhãn.',
          en: 'Compare the two assumed bottles (Bottle X and Bottle Y) above to compute total nitrogen, cost per gram N, and what a label can tell you.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Hai chai nước mắm giả sử: Chai X 32 độ đạm, 0,5 lít giá 48 000 đồng; Chai Y 20 độ đạm, 0,5 lít giá 35 000 đồng.', en: 'Two assumed bottles: Bottle X 32°N, 0.5 L for 48,000 VND; Bottle Y 20°N, 0.5 L for 35,000 VND.' }
        },
        questions: [
          { id: 'c9fs-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Chai X (giả sử) ghi 32°N và có thể tích 0,5 L. Hỏi cả Chai X chứa bao nhiêu gam nitơ toàn phần?', en: 'Assumed Bottle X is labeled 32°N with a volume of 0.5 L. How many grams of total nitrogen does the entire Bottle X contain?' },
            answer: 16, tolerance: 0, unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 32, feedback: { vi: '32 g là lượng nitơ trong 1 L đầy; Chai X chỉ có 0,5 L nên chứa 32 × 0,5 = 16 g.', en: '32 g is for a full 1 L; Bottle X holds 0.5 L, so 32 × 0.5 = 16 g.' } },
              { value: 64, feedback: { vi: 'Hãy nhân 32 × 0,5 = 16 g (không chia cho 0,5).', en: 'Multiply 32 × 0.5 = 16 g (do not divide by 0.5).' } }
            ],
            wrongFeedback: { vi: 'Áp dụng m_N = °N × V (L) = 32 × 0,5.', en: 'Apply m_N = °N × V (L) = 32 × 0.5.' },
            explain: { vi: 'Số gam nitơ toàn phần trong Chai X là m_N = 32 × 0,5 = 16 g.', en: 'Total nitrogen in Bottle X is m_N = 32 × 0.5 = 16 g.' } },

          { id: 'c9fs-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'So sánh Chai X (32°N · 0,5 L · 48 000 đ) và Chai Y (20°N · 0,5 L · 35 000 đ, đều giả sử). Nếu xét riêng chi phí cho mỗi gam nitơ toàn phần, chai nào đáng tiền hơn?', en: 'Compare Bottle X (32°N · 0.5 L · 48,000 VND) and Bottle Y (20°N · 0.5 L · 35,000 VND, both assumed). Looking strictly at cost per gram of total nitrogen, which bottle is better value?' },
            options: [
              { text: { vi: 'Chai Y vì cùng 0,5 L nhưng giá niêm yết 35 000 đ rẻ hơn 13 000 đ', en: 'Bottle Y since both hold 0.5 L and 35,000 VND costs 13,000 VND less' }, feedback: { vi: 'Chai Y rẻ hơn nhưng chỉ có 20 × 0,5 = 10 g N → 3 500 đ/g N, đắt hơn Chai X (3 000 đ/g N)!', en: 'Bottle Y costs less upfront but holds only 10 g N → 3,500 VND/g N, pricier than Bottle X (3,000 VND/g N)!' } },
              { text: { vi: 'Chai X vì chỉ tốn 3 000 đ/g N (so với 3 500 đ/g N của Chai Y)', en: 'Bottle X at 3,000 VND/g N (compared to 3,500 VND/g N for Bottle Y)' }, correct: true, feedback: { vi: 'Chuẩn! Chai X có 16 g N → 48 000 ÷ 16 = 3 000 đ/g N; Chai Y có 10 g N → 35 000 ÷ 10 = 3 500 đ/g N.', en: 'Spot on! Bottle X has 16 g N → 3,000 VND/g N; Bottle Y has 10 g N → 3,500 VND/g N.' } },
              { text: { vi: 'Hai chai đáng tiền bằng nhau vì cả hai đều có dung tích đúng 0,5 L', en: 'Both bottles give equal value because both hold the same 0.5 L' }, feedback: { vi: 'Cùng thể tích 0,5 L nhưng hàm lượng nitơ và giá bán khác nhau hẳn.', en: 'Same 0.5 L volume, yet nitrogen content and cost per gram differ.' } },
              { text: { vi: 'Chai Y vì 20°N nhạt hơn nên dùng được nhiều bữa hơn Chai X', en: 'Bottle Y since 20°N is milder, so it lasts more meals than X' }, feedback: { vi: '°N không đo độ mặn; tính theo gam N thì X 3 000 đ/g, Y 3 500 đ/g.', en: '°N does not measure saltiness; per gram N, X costs 3,000 VND and Y 3,500 VND.' } }
            ],
            explain: { vi: 'Chai X: 16 g N với 48 000 đ ⇒ 3 000 đ/g N. Chai Y: 20 × 0,5 = 10 g N với 35 000 đ ⇒ 3 500 đ/g N. Tính theo gam nitơ thì Chai X tiết kiệm hơn.', en: 'Bottle X: 48,000 ÷ 16 = 3,000 VND/g N. Bottle Y: 35,000 ÷ 10 = 3,500 VND/g N. Per gram of nitrogen, Bottle X is better value.' } },

          { id: 'c9fs-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mặt trước một chai nước mắm chỉ in duy nhất chỉ số "32°N" (nitơ toàn phần) mà không in thêm chỉ tiêu nào khác. Từ con số "32°N" đó, có xác định được bao nhiêu phần trăm là đạm amino acid hay không?', en: 'The front of a bottle prints only "32°N" (total nitrogen) with no other specs. From "32°N" alone, can you determine what percentage is amino-acid nitrogen?' },
            options: [
              { text: { vi: 'Chưa đủ thông tin vì 32°N chỉ là tổng nitơ, không tách riêng từng dạng', en: 'Not enough info since 32°N is total nitrogen without a detailed breakdown' }, correct: true, feedback: { vi: 'Chính xác! Nhãn chỉ ghi nitơ toàn phần thì không cho biết tỉ lệ từng dạng nitơ (như nitơ amino acid hay nitơ amoniac) nếu không có thông số bổ sung hoặc kiểm nghiệm.', en: 'Exact! Total nitrogen alone does not reveal the split between amino-acid nitrogen and other forms without extra label data or lab testing.' } },
              { text: { vi: 'Xác định được: 100% của 32 g nitơ đó chắc chắn là đạm amino acid hết', en: 'Yes: 100% of those 32 g of nitrogen is guaranteed to be amino acids' }, feedback: { vi: 'Nitơ toàn phần trong nước mắm gồm nhiều dạng hợp chất chứa nitơ, không phải lúc nào cũng 100% là amino acid.', en: 'Total nitrogen includes multiple nitrogen compounds, never guaranteed to be 100% amino-acid nitrogen.' } },
              { text: { vi: 'Xác định được: vì là 32°N nên tỉ lệ đạm amino acid luôn bằng đúng 32%', en: 'Yes: because the grade is 32°N, amino-acid share is always exactly 32%' }, feedback: { vi: '32°N là 32 g nitơ toàn phần trên 1 L, không phải tỉ lệ 32% đạm amino acid.', en: '32°N means 32 g total nitrogen per 1 L, not a 32% amino-acid share.' } },
              { text: { vi: 'Xác định được: nếu không ghi tỉ lệ đạm amino acid thì chắc là hàng giả', en: 'Yes: omitting the amino-acid share proves the bottle is counterfeit' }, feedback: { vi: 'Thiếu một chỉ số phụ ở mặt trước nhãn không đủ cơ sở kết luận hàng giả (luật đọc nhãn khoa học).', en: 'An omitted secondary metric on the front label never proves counterfeit goods.' } }
            ],
            explain: { vi: '32°N chỉ cho biết tổng gam nitơ toàn phần trong 1 L; muốn biết thành phần từng dạng nitơ (như đạm amino acid) cần đọc thông số chi tiết khác hoặc kết quả phân tích phòng thí nghiệm.', en: '32°N reports only total nitrogen per liter; knowing the share of amino-acid nitrogen requires additional specifications or lab analysis.' } }
        ],
        mission: {
          vi: 'Ở bếp nhà con, hãy đọc nhãn chai nước mắm gia đình đang dùng: ghi lại độ đạm (°N), thể tích (mL), đổi sang lít và tính xem cả chai chứa bao nhiêu gam nitơ toàn phần nhé!',
          en: 'In your kitchen, read your family’s fish sauce label: note its °N grade and volume (mL), convert to liters, and calculate the total grams of nitrogen in the bottle!'
        }
      },

      review: {
        cards: [
          { id: 'c9fs-r1', front: { vi: 'Độ đạm (°N) in trên chai nước mắm đo đại lượng nào và có nguồn gốc từ chất gì?', en: 'What does nitrogen grade (°N) on a fish sauce bottle measure, and where does it come from?' },
            back: { vi: '°N là số gam nitơ toàn phần trong 1 lít (g N/L), sinh ra từ quá trình thuỷ phân protein cá thành amino acid.', en: '°N is grams of total nitrogen per liter (g N/L), formed by hydrolyzing fish protein into amino acids.' } },
          { id: 'c9fs-r2', front: { vi: 'Tính tổng số gam nitơ toàn phần trong một chai nước mắm và đơn giá mỗi gam nitơ như thế nào?', en: 'How do you calculate total nitrogen in a bottle and its cost per gram of nitrogen?' },
            back: { vi: 'Đổi thể tích sang lít rồi tính m_N = °N × V (L); sau đó lấy giá chai chia cho m_N.', en: 'Convert volume to liters, compute m_N = °N × V (L), then divide bottle price by m_N.' } },
          { id: 'c9fs-r3', front: { vi: 'Khi pha trộn hai loại nước mắm có độ đạm khác nhau thành 1 lít, ta lập hệ hai phương trình dựa vào hai định luật bảo toàn nào?', en: 'When blending two fish sauces of different grades into 1 liter, what two conservation laws form the linear system?' },
            back: { vi: 'Bảo toàn thể tích (x + y = 1) và bảo toàn tổng gam nitơ (a·x + b·y = c·1).', en: 'Volume conservation (x + y = 1) and total nitrogen conservation (a·x + b·y = c·1).' } },
          { id: 'c9fs-r4', front: { vi: 'Khi thêm nước lọc vào nước mắm 40°N để pha nước chấm, tổng gam nitơ và độ đạm thay đổi ra sao?', en: 'When diluting 40°N fish sauce with plain water, how do total nitrogen grams and °N grade change?' },
            back: { vi: 'Tổng gam nitơ không đổi vì nước lọc không chứa nitơ, còn độ đạm (°N) giảm tỉ lệ nghịch với tổng thể tích.', en: 'Total nitrogen stays constant because water has no nitrogen, while °N drops inversely with total volume.' } },
          { id: 'c9fs-r5', front: { vi: 'Vì sao không được dùng duy nhất chỉ số °N trên nhãn để suy tỉ lệ đạm amino acid hay kết luận hàng giả?', en: 'Why can you not use a single °N number on a label to infer amino-acid share or claim a fake?' },
            back: { vi: 'Nhãn chỉ cho biết đúng chỉ tiêu được in (tổng nitơ); không suy vượt dữ liệu và không quy chụp hàng giả chỉ từ một nhãn.', en: 'A label only tells what is printed (total nitrogen); never infer beyond the data or claim counterfeit from a label alone.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
