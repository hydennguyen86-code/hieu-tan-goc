/* b8-herd-immunity — Bao nhiêu phần trăm cần tiêm sởi?
 * Liên môn: KHTN 8 (Miễn dịch, tiêm chủng — KNTT) × Toán 8 (Phân thức đại số).
 * Nguồn tham khảo (đã mở và đối chiếu ngày thật):
 *   - Guerra F.M. et al. (2017), Lancet Infect Dis 17(12): e420–e428, PMID 28757186 (https://pubmed.ncbi.nlm.nih.gov/28757186/): R₀ sởi thường được trích là 12–18; tổng quan Guerra 2017 thấy dải còn rộng hơn.
 *   - CDC, Measles Vaccination (https://www.cdc.gov/measles/vaccines/index.html, xuất bản 21/07/2024, cập nhật 10/12/2026): 1 mũi MMR ≈ 93%, 2 mũi MMR ≈ 97%.
 *   - WHO, Measles vaccines: WHO position paper – April 2017, WER 92(17): 205–227 (28/04/2017, https://iris.who.int/bitstreams/d6eb6000-f026-4a86-8fbb-879772642f55/download) & Strategic Framework 2021–2030: mục tiêu thực tế ≥ 95% với đủ 2 mũi MCV.
 *   - WHO / UNICEF / Gavi Joint Press Release (28/05/2025, https://www.unicef.org/vietnam/press-releases/resurgence-preventable-diseases-threatens-children-east-asia-and-pacific): 81 691 ca nghi sởi trong năm 2025 tại 63 tỉnh, thành Việt Nam.
 *   - Tuyên bố chung WHO & UNICEF (18/03/2025, https://www.who.int/vietnam/news/detail/18-03-2025-joint-statement-from-who-and-unicef-on-measles-prevention-efforts-in-viet-nam): chiến dịch tiêm phòng sởi cho trẻ 1–10 tuổi tại Việt Nam.
 * Luật 77: mọi SVG dùng viewBox 400, size 21 (17,85 px >= 17,5 px trên điện thoại 390 px).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#0f172a', PAPER = '#f8fafc';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  // Hình mở bài: cùng 80% miễn dịch, hai bệnh có R₀ khác nhau (không lộ kết quả, luật 51)
  var figHook =
    '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="6" y="6" width="388" height="218" rx="12" fill="' + PAPER + '" stroke="#cbd5e1" stroke-width="2"/>'
    + T(200, 32, 'Cùng 80% có miễn dịch, 20% chưa', 'Same 80% immune, 20% not yet', { size: 21, anchor: 'middle', fill: INK, weight: 800 })
    + '<rect x="20" y="76" width="170" height="86" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>'
    + T(105, 108, 'Bệnh A: R₀ ≈ 2', 'Disease A: R₀ ≈ 2', { size: 21, anchor: 'middle', fill: '#065f46', weight: 700 })
    + T(105, 148, 'Tắt dần', 'Dies out', { size: 21, anchor: 'middle', fill: '#047857' })
    + '<rect x="210" y="76" width="170" height="86" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="2"/>'
    + T(295, 108, 'Sởi: R₀ ≈ 15', 'Measles: R₀ ≈ 15', { size: 21, anchor: 'middle', fill: '#991b1b', weight: 700 })
    + T(295, 148, 'Vẫn bùng phát?', 'Still spreads?', { size: 21, anchor: 'middle', fill: '#b91c1c' })
    + T(200, 194, 'Vì sao 80% chưa chặn được sởi?', 'Why does 80% fail for measles?', { size: 21, anchor: 'middle', fill: '#334155', weight: 700 })
    + '</svg>';

  // Hình Vì sao 1: Ý nghĩa R₀ và điều kiện cắt chuỗi lây
  var figWhyR0 =
    '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="6" y="6" width="388" height="213" rx="12" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="2"/>'
    + T(200, 32, 'R₀: sức lây khi chưa miễn dịch', 'R₀: spread with zero immunity', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: 800 })
    + '<circle cx="64" cy="116" r="16" fill="#ef4444"/>'
    + '<line x1="84" y1="116" x2="146" y2="92" stroke="#94a3b8" stroke-width="3"/>'
    + '<line x1="84" y1="116" x2="146" y2="116" stroke="#94a3b8" stroke-width="3"/>'
    + '<line x1="84" y1="116" x2="146" y2="140" stroke="#94a3b8" stroke-width="3"/>'
    + '<circle cx="164" cy="92" r="11" fill="#10b981"/>'
    + '<circle cx="164" cy="116" r="11" fill="#10b981"/>'
    + '<circle cx="164" cy="140" r="11" fill="#10b981"/>'
    + T(282, 108, 'Chặn chuỗi lây:', 'Break the chain:', { size: 21, anchor: 'middle', fill: '#075985', weight: 700 })
    + T(282, 148, '1 ca → < 1 ca mới', '1 case → < 1 new', { size: 21, anchor: 'middle', fill: '#047857' })
    + T(200, 192, 'Miễn dịch cao chắn đường lây', 'High immunity blocks spread', { size: 21, anchor: 'middle', fill: '#334155', weight: 700 })
    + '</svg>';

  // Hình Vì sao 2: Phân thức (R₀ − 1)/R₀ và hiệu quả vaccine (trung tính, không lộ phép chia của p4 — luật 52)
  var figWhyFormula =
    '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="6" y="6" width="388" height="213" rx="12" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2"/>'
    + T(200, 32, 'Hai bước tính tỉ lệ cần tiêm', 'Two steps to target coverage', { size: 21, anchor: 'middle', fill: '#4c1d95', weight: 800 })
    + '<rect x="20" y="76" width="170" height="82" rx="10" fill="#ffffff" stroke="#8b5cf6" stroke-width="2"/>'
    + T(105, 106, '1. Ngưỡng p', '1. Cutoff p', { size: 21, anchor: 'middle', fill: '#5b21b6', weight: 700 })
    + T(105, 146, '(R₀ − 1) / R₀', '(R₀ − 1) / R₀', { size: 21, anchor: 'middle', fill: '#6d28d9' })
    + '<rect x="210" y="76" width="170" height="82" rx="10" fill="#ffffff" stroke="#0891b2" stroke-width="2"/>'
    + T(295, 106, '2. Hiệu quả E', '2. Eff. E', { size: 21, anchor: 'middle', fill: '#155e75', weight: 700 })
    + T(295, 146, '2 mũi ≈ 97%', '2 doses ≈ 97%', { size: 21, anchor: 'middle', fill: '#0e7490' })
    + T(200, 192, 'Mục tiêu WHO: ≥ 95% (2 mũi)', 'WHO goal: ≥ 95% (2 doses)', { size: 21, anchor: 'middle', fill: '#334155' })
    + '</svg>';

  // Hình câu connect p2: Bảng so sánh ngưỡng miễn dịch theo R₀ (ẩn số sởi để không lộ p3)
  var figConnectTable =
    '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="6" y="6" width="388" height="238" rx="12" fill="' + PAPER + '" stroke="#cbd5e1" stroke-width="2"/>'
    + T(200, 30, 'So sánh R₀ và (R₀ − 1)/R₀', 'Compare R₀ and (R₀ − 1)/R₀', { size: 21, anchor: 'middle', fill: INK, weight: 800 })
    + '<rect x="18" y="68" width="364" height="48" rx="6" fill="#ecfdf5" stroke="#10b981"/>'
    + T(28, 92, 'Cúm (R₀ ≈ 2)', 'Flu (R₀ ≈ 2)', { size: 21, anchor: 'start', fill: '#065f46', weight: 700 })
    + T(372, 92, '50%', '50%', { size: 21, anchor: 'end', fill: '#065f46', weight: 700 })
    + '<rect x="18" y="124" width="364" height="48" rx="6" fill="#fef3c7" stroke="#d97706"/>'
    + T(28, 148, 'Bại liệt (R₀ ≈ 6)', 'Polio (R₀ ≈ 6)', { size: 21, anchor: 'start', fill: '#92400e', weight: 700 })
    + T(372, 148, '83,3%', '83.3%', { size: 21, anchor: 'end', fill: '#92400e', weight: 700 })
    + '<rect x="18" y="180" width="364" height="48" rx="6" fill="#fee2e2" stroke="#dc2626"/>'
    + T(28, 204, 'Sởi (R₀ ≈ 15)', 'Measles (R₀ ≈ 15)', { size: 21, anchor: 'start', fill: '#991b1b', weight: 700 })
    + T(372, 204, '? %', '? %', { size: 21, anchor: 'end', fill: '#991b1b', weight: 700 })
    + '</svg>';

  // Khuôn riêng bài 3: figSummaryMap dạng dòng thời gian ngang 3 chặng (mũi tên chỉ SANG PHẢI, nhãn trung tính — luật 52)
  var figSummaryMap =
    '<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="6" y="6" width="388" height="193" rx="12" fill="' + PAPER + '" stroke="#cbd5e1" stroke-width="2"/>'
    + T(200, 30, 'Ba chặng lập mục tiêu tiêm', 'Three stages to set a goal', { size: 21, anchor: 'middle', fill: INK, weight: 800 })
    + '<rect x="16" y="76" width="110" height="86" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>'
    + T(71, 108, '1. Xét R₀', '1. Check R₀', { size: 21, anchor: 'middle', fill: '#075985', weight: 700 })
    + T(71, 146, 'Sức lây', 'Spread', { size: 21, anchor: 'middle', fill: '#0369a1' })
    + '<polygon points="130,112 140,119 130,126" fill="#64748b"/>'
    + '<rect x="145" y="76" width="110" height="86" rx="10" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>'
    + T(200, 108, '2. Tính p', '2. Find p', { size: 21, anchor: 'middle', fill: '#5b21b6', weight: 700 })
    + T(200, 146, '(R₀−1)/R₀', '(R₀−1)/R₀', { size: 21, anchor: 'middle', fill: '#6d28d9' })
    + '<polygon points="259,112 269,119 259,126" fill="#64748b"/>'
    + '<rect x="274" y="76" width="110" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>'
    + T(329, 108, '3. Xét E', '3. Check E', { size: 21, anchor: 'middle', fill: '#065f46', weight: 700 })
    + T(329, 146, 'E < 100%', 'E < 100%', { size: 21, anchor: 'middle', fill: '#047857' })
    + '</svg>';

  // Huy hiệu thẻ ý chính riêng bài 3: thanh màu đáy + hình thoi
  function figKpHerd(bg, accent, vi, en) {
    return '<svg viewBox="0 0 400 105" xmlns="http://www.w3.org/2000/svg">'
      + '<rect x="6" y="6" width="388" height="93" rx="10" fill="' + bg + '" stroke="' + accent + '" stroke-width="2"/>'
      + '<rect x="6" y="88" width="388" height="11" rx="4" fill="' + accent + '"/>'
      + '<polygon points="40,32 54,48 40,64 26,48" fill="' + accent + '"/>'
      + T(68, 46, vi, en, { size: 21, anchor: 'start', fill: INK, weight: 800 })
      + '</svg>';
  }

  KL.registerLesson({
    id: 'b8-herd-immunity',
    version: 1,
    minutes: 25,
    summary: q(
      'Vì sao độ bao phủ 80% chặn được nhiều bệnh nhưng vẫn chưa đủ để dập tắt một đợt bùng phát sởi?',
      'Why can 80% immunity stop many diseases yet still fail to halt a measles outbreak?'
    ),
    terms: [
      { vi: 'hệ số lây nhiễm cơ bản (R₀)', en: 'basic reproduction number (R₀)', note: q('số người trung bình một ca bệnh lây cho khi chưa ai trong cộng đồng có miễn dịch', 'average number of people one case infects when nobody in the community has immunity') },
      { vi: 'miễn dịch cộng đồng', en: 'herd immunity', note: q('trạng thái đủ nhiều người có miễn dịch làm cắt chuỗi lây, giúp che chắn cả người chưa thể tiêm', 'high community immunity that breaks spread chains and indirectly shields those who cannot be vaccinated') },
      { vi: 'hiệu quả vaccine (E)', en: 'vaccine effectiveness (E)', note: q('tỉ lệ phần trăm giảm nguy cơ mắc bệnh ở nhóm đã tiêm đủ mũi so với nhóm chưa tiêm', 'percentage reduction in disease risk among fully vaccinated people compared with unvaccinated') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('HCDC hỏi đáp về bệnh sởi: vì sao cần tiêm đủ mũi', 'Measles Q&A from HCMC CDC: why vaccinate (Vietnamese)'), url: 'https://www.youtube.com/watch?v=m0EmRg-NE88' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Herd immunity threshold and R0 math explained (tiếng Anh)', 'Herd immunity threshold and R0 math explained (English)'), url: search('herd immunity threshold R0 measles math explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Why measles requires 95 percent vaccination WHO (tiếng Anh)', 'Why measles requires 95 percent vaccination WHO (English)'), url: search('why measles needs 95 percent vaccination WHO') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Một khu phố có 80% người đã có miễn dịch. Trong mô hình dịch tễ, bệnh A (R₀ ≈ 2) tắt dần, còn bệnh sởi (R₀ ≈ 15) vẫn có thể bùng phát.',
          'A ward has 80% immunity. In a simple epidemiological model, disease A (R₀ ≈ 2) dies out, yet measles (R₀ ≈ 15) can still spread.'
        ),
        figure: {
          svg: figHook,
          alt: q('Cùng 80% miễn dịch: bệnh R₀ ≈ 2 tắt dần còn sởi R₀ ≈ 15 vẫn bùng phát.', 'At 80% immunity, an R₀ ≈ 2 disease fades while measles (R₀ ≈ 15) still spreads.')
        },
        prompt: q('Lý do khoa học đúng nhất cho sự khác biệt này là gì?', 'What is the best scientific reason for this difference?'),
        options: [
          { text: q('Vì virus sởi tồn tại mãi trong nước sinh hoạt của cả khu phố.', 'Because measles stays permanently in the tap water supply.') },
          { text: q('Vì 80% người đã tiêm vẫn không có chút miễn dịch nào hết.', 'Because the 80% vaccinated people gain zero immunity at all.') },
          { text: q('Vì sởi chỉ lây cho người lớn nên tiêm cho trẻ không ích gì.', 'Because measles only infects adults so child shots fail.') },
          { text: q('Vì sởi lây rất mạnh nên 20% chưa miễn dịch vẫn đủ nối chuỗi.', 'Because measles spreads so fast that 20% keeps chains going.') }
        ],
        answer: 3,
        reveal: q(
          'Đúng rồi! Với R₀ ≈ 15, một ca sởi tiếp xúc nhiều người đến mức ngay cả khi chỉ còn 20% chưa miễn dịch, trung bình nó vẫn lây thêm 15 × 0,2 = 3 người nữa!',
          'Exactly! With R₀ ≈ 15, even when only 20% remain susceptible, one measles case still infects 15 × 0.2 = 3 more people on average!'
        )
      },
      explore: {
        intro: q(
          'Con hãy chọn mức R₀ và kéo thanh trượt tỉ lệ miễn dịch (bước 2%) trên mô hình đơn giản 50 người để xem khi nào chuỗi lây tắt.',
          'Pick an R₀ value and slide the immune share (2% steps) on this simple 50-person model to see when transmission stops.'
        ),
        widget: 'b8-herd-immunity/herd-grid',
        tasks: [
          { id: 'herd-r6', auto: true, text: q('Giữ "R₀ ≈ 6 (bại liệt)" và kéo tỉ lệ miễn dịch lên 84% trở lên để xem chuỗi lây dừng lại.', 'Keep "R₀ ≈ 6 (polio)" and slide the immune share to 84% or higher to stop the chain.') },
          { id: 'herd-r15', auto: true, text: q('Chuyển sang "R₀ ≈ 15 (sởi)" và tìm mức thấp nhất làm chuỗi lây tắt.', 'Switch to "R₀ ≈ 15 (measles)" and find the lowest level that stops the chain.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ hệ số lây R₀ tới mục tiêu tiêm chủng của phường', 'From R₀ to a ward vaccination target'),
            items: [
              {
                svg: figWhyR0,
                alt: q('R₀ là số người trung bình 1 ca lây khi chưa ai miễn dịch; muốn dịch tắt thì 1 ca phải lây dưới 1 người.', 'R₀ is average spread with zero immunity; to stop an outbreak, 1 case must infect under 1 person.'),
                text: q('Muốn dịch tắt, số ca mới từ mỗi người bệnh phải giảm xuống dưới 1.', 'For an outbreak to fade, each case must infect fewer than 1 new person.')
              },
              {
                svg: figWhyFormula,
                alt: q('Bước 1 tính ngưỡng miễn dịch (R₀ − 1)/R₀; bước 2 tính đến hiệu quả 2 mũi MMR khoảng 97% (CDC); mục tiêu thực tế của WHO là ≥ 95% với 2 mũi.', 'Step 1 computes immunity cutoff (R₀ − 1)/R₀; step 2 accounts for ~97% two-dose MMR effectiveness (CDC); WHO sets a practical goal of ≥ 95% with 2 doses.'),
                text: q('Ngưỡng miễn dịch là (R₀ − 1)/R₀; cần tính thêm hiệu quả 2 mũi MMR (~97%, CDC) vì vaccine dưới 100%.', 'Immunity cutoff is (R₀ − 1)/R₀; we also account for 2-dose MMR effectiveness (~97%, CDC) since it is below 100%.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Nguồn: R₀ sởi thường được trích là 12–18; tổng quan Guerra 2017 thấy dải còn rộng hơn. CDC (cập nhật 10/12/2026: 2 mũi MMR ≈ 97%); WHO (2017 & 2021–2030: mục tiêu ≥ 95% với 2 mũi); WHO/UNICEF (18/03/2025) và WHO/UNICEF/Gavi (28/05/2025).',
              'Sources: measles R₀ is commonly cited as 12–18; Guerra et al. 2017 found an even wider range. CDC (updated Dec 10, 2026: 2 MMR doses ≈ 97%); WHO (2017 & 2021–2030: ≥ 95% 2-dose goal); WHO/UNICEF (Mar 18, 2025) and WHO/UNICEF/Gavi (May 28, 2025).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b8hi-w1',
              type: 'mcq',
              prompt: q('Con số "R₀ ≈ 15" của bệnh sởi có ý nghĩa khoa học nào?', 'What does "R₀ ≈ 15" for measles mean scientifically?'),
              options: [
                { text: q('Khi chưa ai miễn dịch, 1 ca sởi lây khoảng 15 người.', 'With zero immunity, 1 case infects about 15 people.'), correct: true, feedback: q('Chính xác! R₀ là hệ số lây nhiễm cơ bản trong cộng đồng chưa có miễn dịch — số càng lớn thì bệnh lây càng nhanh.', 'Right! R₀ is the basic reproduction number in an unimmunised community — the larger it is, the faster spread occurs.') },
                { text: q('Mỗi bệnh nhân mắc sởi chắc chắn bị sốt đúng 15 ngày.', 'Every measles patient always has fever for 15 days.'), feedback: q('R₀ không đo số ngày ốm hay ngày sốt; nó đo tốc độ lây trung bình từ 1 ca bệnh ban đầu.', 'R₀ does not measure illness duration; it measures average secondary infections from one case.') },
                { text: q('Một phường chỉ cần tiêm cho đúng 15 trẻ là hết dịch.', 'A ward only needs to vaccinate 15 kids to stop spread.'), feedback: q('Để chặn dịch sởi cần tiêm theo tỉ lệ phần trăm rất cao trên toàn nhóm trẻ, không phải con số cố định 15 em.', 'Halting measles requires a very high percentage of children vaccinated, not a fixed count of 15.') },
                { text: q('Virus sởi cần đi qua 15 người mới bắt đầu gây bệnh.', 'The virus must pass 15 people before causing illness.'), feedback: q('Virus sởi gây bệnh ngay ở người đầu tiên nhiễm; R₀ ≈ 15 là số người bị lây tiếp theo từ 1 ca.', 'Measles causes illness in the very first infected person; R₀ ≈ 15 is how many more people 1 case infects.') }
              ],
              explain: q('R₀ là số người trung bình mà 1 ca bệnh lây cho khi cộng đồng chưa có miễn dịch.', 'R₀ is the average number of people 1 case infects when nobody in the community has immunity.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap,
          alt: q('Ba chặng từ trái sang phải: xét sức lây R₀, tính phân thức ngưỡng (R₀ − 1)/R₀, xét hiệu quả vaccine E dưới 100%.', 'Three left-to-right stages: check spread R₀, compute (R₀ − 1)/R₀ cutoff, account for effectiveness E below 100%.')
        },
        keyPoints: [
          {
            svg: figKpHerd('#e0f2fe', '#0284c7', 'Hệ số lây cơ bản R₀', 'Basic spread R₀'),
            alt: q('R₀ đo tốc độ lây của bệnh khi cộng đồng chưa có miễn dịch.', 'R₀ measures how fast a disease spreads when nobody has immunity.'),
            text: q('R₀ đo tốc độ lây ban đầu khi cộng đồng chưa có miễn dịch.', 'R₀ measures base spread with zero immunity.')
          },
          {
            svg: figKpHerd('#f3e8ff', '#7c3aed', 'Ngưỡng miễn dịch theo R₀', 'Immunity cutoff by R₀'),
            alt: q('Mỗi giá trị R₀ ứng với một ngưỡng miễn dịch cộng đồng tính bằng phân thức đại số.', 'Each R₀ value sets a herd immunity threshold using an algebraic fraction.'),
            text: q('Mỗi giá trị R₀ đặt ra một ngưỡng miễn dịch riêng.', 'Each R₀ value sets its own immunity threshold.')
          },
          {
            svg: figKpHerd('#ecfdf5', '#059669', 'Hiệu quả E & lịch 2 mũi', 'Eff. E & 2-dose goal'),
            alt: q('Hiệu quả vaccine dưới 100% ảnh hưởng tới tỉ lệ cần tiêm; mục tiêu thực tế của WHO là ≥ 95% đủ 2 mũi.', 'Sub-100% effectiveness shapes target coverage; WHO sets a practical goal of ≥ 95% with 2 doses.'),
            text: q('Hiệu quả dưới 100% ảnh hưởng tỉ lệ tiêm; WHO: ≥ 95%.', 'Sub-100% eff. shapes coverage; WHO goal: ≥ 95%.')
          }
        ],
        links: [
          {
            lesson: 'b6-viruses',
            note: q('Ôn lại đặc điểm virus và vì sao không dùng kháng sinh trị bệnh do virus.', 'Review viruses and why antibiotics do not treat viral diseases.')
          },
          {
            lesson: 'm8-fractions-alg',
            note: q('Ôn lại cách tính và biến đổi phân thức đại số trong Toán 8.', 'Review calculating and manipulating algebraic fractions in Grade 8 Maths.')
          }
        ]
      },
      /* Luật 61: thứ tự practice riêng bài 3: explain -> connect -> compute -> find-error -> compute -> what-if */
      practice: {
        questions: [
          {
            id: 'b8hi-p1',
            kind: 'explain',
            type: 'mcq',
            prompt: q(
              'Toàn tỉnh đạt trung bình 95% trẻ tiêm đủ 2 mũi sởi, nhưng riêng xã X chỉ đạt 70%. Vì sao dịch sởi vẫn có thể bùng lên tại xã X dù số trung bình cả tỉnh rất cao?',
              'A province averages 95% two-dose measles coverage, yet commune X is only at 70%. Why can measles still break out in commune X despite the high provincial average?'
            ),
            options: [
              { text: q('Vì trẻ xã X tiếp xúc trực tiếp với nhau ở vùng trống 30%.', 'Because kids in X mix closely inside a 30% gap.'), correct: true, feedback: q('Chính xác! Miễn dịch cộng đồng hoạt động theo cụm tiếp xúc thực tế; trung bình cả tỉnh không che được ổ trống miễn dịch 30% ở ngay xã X.', 'Spot on! Herd immunity works across local contact clusters; a provincial average cannot shield a 30% immunity pocket right inside commune X.') },
              { text: q('Vì tỉ lệ 95% toàn tỉnh làm vaccine ở xã X mất tác dụng.', 'Because the 95% average cancels vaccine power in X.'), feedback: q('Vaccine của 70% trẻ đã tiêm ở xã X vẫn có tác dụng bảo vệ; vấn đề là 30% chưa có miễn dịch đủ để virus nối chuỗi lây.', 'Vaccines in X still work; the issue is that 30% susceptible children allow measles to chain locally.') },
              { text: q('Vì trung bình cộng của tỉnh luôn lớn hơn mọi xã bên trong.', 'Because a province average always exceeds every commune.'), feedback: q('Trung bình cộng nằm giữa mức cao và mức thấp; có xã cao trên 95% kéo trung bình lên dù xã X chỉ đạt 70%.', 'An average sits between high and low communes; higher communes pull the average up while X lags at 70%.') },
              { text: q('Vì virus sởi chỉ lây theo ranh giới bản đồ hành chính.', 'Because measles only spreads along map boundaries.'), feedback: q('Virus lây qua người tiếp xúc gần nhau tại trường học, chợ và khu dân cư, không phụ thuộc ranh giới hành chính.', 'Measles spreads through close contact at schools and markets, regardless of administrative lines.') }
            ],
            explain: q('Trẻ ở xã X tiếp xúc hàng ngày với nhau; khoảng trống 30% chưa có miễn dịch tại chỗ đủ để chuỗi lây bùng phát dù trung bình toàn tỉnh là 95%.', 'Children in commune X mix daily; a local 30% immunity gap lets transmission chains grow despite the 95% provincial average.')
          },
          {
            id: 'b8hi-p2',
            kind: 'connect',
            type: 'mcq',
            figure: {
              svg: figConnectTable,
              alt: q('Bảng so sánh phân thức (R₀ − 1)/R₀: cúm (R₀ ≈ 2) là 50%, bại liệt (R₀ ≈ 6) là 83,3%, sởi (R₀ ≈ 15) là ?%.', 'Table comparing (R₀ − 1)/R₀: flu (R₀ ≈ 2) 50%, polio (R₀ ≈ 6) 83.3%, measles (R₀ ≈ 15) ?%.')
            },
            prompt: q(
              'Quan sát bảng so sánh phân thức (R₀ − 1)/R₀ của cúm (R₀ ≈ 2), bại liệt (R₀ ≈ 6) và sởi (R₀ ≈ 15). Khi R₀ tăng mạnh, ngưỡng miễn dịch thay đổi thế nào?',
              'Look at the table comparing (R₀ − 1)/R₀ for flu (R₀ ≈ 2), polio (R₀ ≈ 6), and measles (R₀ ≈ 15). As R₀ climbs sharply, how does the threshold behave?'
            ),
            options: [
              { text: q('Tăng nhanh và áp sát 100%, cần tỉ lệ miễn dịch rất cao.', 'Rises fast toward 100%, needing very high immunity.'), correct: true, feedback: q('Đúng! Do (R₀ − 1)/R₀ = 1 − 1/R₀, khi R₀ càng lớn thì 1/R₀ càng nhỏ, nên ngưỡng miễn dịch càng áp sát 100%.', 'Correct! Since (R₀ − 1)/R₀ = 1 − 1/R₀, larger R₀ makes 1/R₀ tiny, pushing the threshold close to 100%.') },
              { text: q('Giảm dần về 0% vì bệnh dễ lây thì ít người cần tiêm.', 'Drops toward 0% since faster spread needs fewer shots.'), feedback: q('Nhìn từ cúm (50%) sang bại liệt (83,3%): R₀ tăng thì ngưỡng miễn dịch TĂNG mạnh chứ không giảm.', 'Look from flu (50%) to polio (83.3%): larger R₀ pushes the threshold UP, not down.') },
              { text: q('Giữ nguyên ở mức 50% bất kể bệnh lây mạnh hay yếu.', 'Stays fixed at 50% no matter how fast a disease spreads.'), feedback: q('Chỉ riêng bệnh có R₀ ≈ 2 mới có ngưỡng 50%; bại liệt đã cần 83,3% và sởi còn cao hơn nữa.', 'Only R₀ ≈ 2 has a 50% threshold; polio already needs 83.3% and measles needs even more.') },
              { text: q('Tăng gấp đôi mỗi khi R₀ tăng gấp đôi, có thể quá 100%.', 'Doubles whenever R₀ doubles, climbing past 100%.'), feedback: q('Vì R₀ − 1 luôn nhỏ hơn R₀ nên phân thức (R₀ − 1)/R₀ luôn nhỏ hơn 1 (không bao giờ vượt 100%).', 'Since R₀ − 1 < R₀, the fraction (R₀ − 1)/R₀ is always strictly below 1 (never past 100%).') }
            ],
            explain: q('Khi R₀ tăng, 1/R₀ giảm nên ngưỡng 1 − 1/R₀ tăng nhanh và tiến sát 100%.', 'As R₀ grows, 1/R₀ shrinks, so 1 − 1/R₀ rises rapidly toward 100%.')
          },
          {
            id: 'b8hi-p3',
            kind: 'compute',
            type: 'numeric',
            prompt: q(
              'R₀ của bệnh sởi thường được trích là 12–18; tổng quan Guerra 2017 thấy dải còn rộng hơn. Lấy giá trị minh hoạ R₀ = 15, tính ngưỡng miễn dịch (R₀ − 1)/R₀ × 100% (làm tròn 1 chữ số thập phân) để kiểm xem 80% đã đủ chưa.',
              'Measles R₀ is commonly cited as 12–18; Guerra et al. 2017 found an even wider range. Using R₀ = 15 as a sample value, compute (R₀ − 1)/R₀ × 100% (1 decimal place) to check if 80% is enough.'
            ),
            answer: 93.3,
            tolerance: 0.2,
            unit: q('%', '%'),
            wrongFeedback: q('Thay R₀ = 15 vào (R₀ − 1)/R₀ × 100%: 14 ÷ 15 × 100 ≈ 93,3%. Vì 80% < 93,3% nên 80% chưa đủ.', 'Plug R₀ = 15 into (R₀ − 1)/R₀ × 100%: 14 ÷ 15 × 100 ≈ 93.3%. Since 80% < 93.3%, 80% is not enough.'),
            explain: q('(15 − 1)/15 × 100% = 14/15 × 100% ≈ 93,3%, cao hơn hẳn mức 80% (với dải thường trích 12–18 thì ngưỡng từ 91,7% đến 94,4%).', '(15 − 1)/15 × 100% = 14/15 × 100% ≈ 93.3%, far above 80% (for the commonly cited 12–18 range, thresholds span 91.7%–94.4%).')
          },
          {
            id: 'b8hi-p4',
            kind: 'find-error',
            type: 'mcq',
            prompt: q(
              'Biết 2 mũi vaccine sởi (MMR) có hiệu quả khoảng 97% (CDC). Để đạt ngưỡng miễn dịch 93,3%, Lan tính tỉ lệ cần tiêm là 93,3% × 0,97 ≈ 90,5%. Lan đã sai ở điểm nào?',
              'Two MMR doses are ~97% effective (CDC). To reach 93.3% immunity, Lan multiplies 93.3% × 0.97 ≈ 90.5%. What is Lan\'s error?'
            ),
            options: [
              { text: q('Đáng lẽ phải chia 93,3% cho 0,97 để tăng tỉ lệ tiêm.', 'Should divide 93.3% by 0.97 to raise target coverage.'), correct: true, feedback: q('Chuẩn xác! Vì hiệu quả vaccine dưới 100% (0,97), tỉ lệ cần tiêm phải CAO HƠN ngưỡng miễn dịch: ta phải chia cho 0,97 chứ không nhân.', 'Spot on! Because effectiveness is below 100% (0.97), vaccination coverage must be HIGHER than the immunity threshold: divide by 0.97, not multiply.') },
              { text: q('Đáng lẽ phải dùng hiệu quả 0,50 vì 2 mũi chỉ bảo vệ nửa.', 'Should use 0.50 effectiveness since 2 doses protect half.'), feedback: q('Theo CDC, 2 mũi MMR đạt hiệu quả khoảng 97% (0,97), không phải 50%; lỗi của Lan là nhân thay vì chia.', 'Per CDC, 2 MMR doses are ~97% effective (0.97), not 50%; Lan\'s error is multiplying instead of dividing.') },
              { text: q('Quên cộng thêm R₀ = 15 vào kết quả sau khi nhân 0,97.', 'Forgot to add R₀ = 15 to the result after multiplying.'), feedback: q('R₀ đã được dùng để ra 93,3% và khác đơn vị phần trăm; không cộng R₀ vào tỉ lệ tiêm.', 'R₀ was already used to get 93.3% and is not a percentage; you never add R₀ to coverage.') },
              { text: q('Đáng lẽ phải chia 93,3% cho 97 thay vì dùng số 0,97.', 'Should divide 93.3% by 97 instead of using 0.97.'), feedback: q('Chia cho 97 sẽ ra chưa tới 1%, sai hàng trăm lần; phải đổi 97% thành 0,97 rồi chia.', 'Dividing by 97 gives under 1%, off by 100×; convert 97% to 0.97 before dividing.') }
            ],
            explain: q('Vì hiệu quả vaccine nhỏ hơn 1 (0,97), ta phải chia ngưỡng miễn dịch cho 0,97 để ra tỉ lệ bao phủ cần thiết.', 'Because vaccine effectiveness is below 1 (0.97), divide the immunity threshold by 0.97 to get needed coverage.')
          },
          {
            id: 'b8hi-p5',
            kind: 'compute',
            type: 'numeric',
            prompt: q(
              'Trong mô hình đơn giản với ngưỡng miễn dịch 93,3% (từ R₀ = 15) và hiệu quả 2 mũi MMR là 97% (0,97 — CDC), tỉ lệ cần tiêm tính ra là bao nhiêu phần trăm? (Tính 93,3 ÷ 0,97, làm tròn 1 chữ số thập phân.)',
              'In a simple model with a 93.3% immunity threshold (from R₀ = 15) and 97% two-dose MMR effectiveness (0.97 — CDC), what vaccination coverage does it give? (Compute 93.3 ÷ 0.97 to 1 decimal place.)'
            ),
            answer: 96.2,
            tolerance: 0.2,
            unit: q('%', '%'),
            wrongFeedback: q('Lấy 93,3 ÷ 0,97 ≈ 96,19% (hoặc dùng số gốc 14/15 ÷ 0,97 ≈ 96,22%), làm tròn 1 chữ số thập phân là 96,2%.', 'Compute 93.3 ÷ 0.97 ≈ 96.19% (or unrounded (14/15) ÷ 0.97 ≈ 96.22%), which rounds to 96.2%.'),
            explain: q('93,3 ÷ 0,97 ≈ 96,2% là ví dụ từ mô hình đơn giản (R₀ = 15, E = 97%); còn mục tiêu thực tế ≥ 95% với đủ 2 mũi là khuyến nghị chung của WHO, không suy trực tiếp từ phép chia này.', '93.3 ÷ 0.97 ≈ 96.2% is a simple-model example (R₀ = 15, E = 97%); WHO sets ≥ 95% two-dose coverage as a practical public-health goal, not derived directly from this single division.')
          },
          {
            id: 'b8hi-p6',
            kind: 'what-if',
            type: 'mcq',
            prompt: q(
              'Nếu nhiều gia đình trong cùng một khu dân cư đều nghĩ "trẻ quanh đây tiêm rồi nên con mình không cần tiêm", chuyện gì sẽ xảy ra với miễn dịch cộng đồng?',
              'If many families in the same neighborhood assume "other kids are vaccinated so ours can skip," what happens to herd immunity?'
            ),
            options: [
              { text: q('Độ bao phủ tụt dưới ngưỡng bảo vệ và sởi dễ bùng lại.', 'Coverage drops below the cutoff and measles can return.'), correct: true, feedback: q('Đúng rồi! Với R₀ ≈ 15, khoảng trống trên khoảng 7% (1/R₀) là đủ cho sởi lan lại khi có ca bệnh xâm nhập.', 'Right! With R₀ ≈ 15, an immunity gap above about 7% (1/R₀) is enough for measles to spread again when a case enters.') },
              { text: q('Ngưỡng miễn dịch tự hạ xuống theo số trẻ còn lại đã tiêm.', 'The herd cutoff lowers to match the remaining shots.'), feedback: q('Ngưỡng miễn dịch phụ thuộc vào R₀ của virus sởi, không bao giờ tự hạ xuống khi tỉ lệ tiêm giảm.', 'The herd threshold depends on measles\'s R₀ and never lowers when vaccination rates fall.') },
              { text: q('Hiệu quả 2 mũi vaccine của các trẻ đã tiêm tăng lên 100%.', 'Two-dose effectiveness in vaccinated kids jumps to 100%.'), feedback: q('Hiệu quả sinh học của vaccine ở mỗi người không tự tăng khi người khác bỏ tiêm.', 'Biological vaccine effectiveness does not rise when neighbours skip vaccination.') },
              { text: q('Hệ số R₀ của bệnh sởi giảm ngay về bằng 1 trong khu phố.', 'The R₀ of measles drops immediately to 1 in the ward.'), feedback: q('R₀ là đặc tính lây nhiễm của bệnh trong môi trường tiếp xúc, không tự giảm về 1 khi tỉ lệ tiêm tụt.', 'R₀ reflects inherent infectiousness and does not drop to 1 when coverage falls.') }
            ],
            explain: q('Khi nhiều gia đình cùng bỏ tiêm, khoảng trống miễn dịch vượt quá 1/R₀ (khoảng 7% với R₀ = 15) khiến sởi dễ lan lại.', 'When many families skip shots, the immunity gap exceeds 1/R₀ (about 7% at R₀ = 15), letting measles spread again.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức về R₀, ngưỡng miễn dịch và khuyến nghị y tế cộng đồng để đưa ra nhận định và hành động đúng.', 'Apply R₀, herd immunity thresholds, and public-health guidance to real-world decisions.'),
        questions: [
          {
            id: 'b8hi-a1',
            kind: 'real-world',
            type: 'mcq',
            prompt: q(
              'Trong lớp có một bạn đang điều trị suy giảm miễn dịch nên bác sĩ chỉ định tạm không tiêm vaccine sởi sống giảm độc lực. Điều gì giúp giảm nguy cơ lây sởi cho bạn ấy nhất khi đi học?',
              'A classmate undergoing immune-suppressing treatment is advised by doctors to skip live measles vaccine for now. What lowers their risk of catching measles at school most effectively?'
            ),
            options: [
              { text: q('Các bạn cùng lớp và trường tiêm đủ 2 mũi để chặn chuỗi lây.', 'Classmates and schoolmates get 2 doses to break spread.'), correct: true, feedback: q('Rất nhân văn và khoa học! Khi những người xung quanh đạt miễn dịch cộng đồng cao (WHO khuyến nghị ≥ 95% đủ 2 mũi), virus khó vào lớp nên người không thể tiêm được che chở gián tiếp.', 'Humane and scientific! High surrounding immunity (WHO recommends ≥ 95% with 2 doses) blocks chains of transmission, indirectly shielding medically exempt classmates.') },
              { text: q('Để bạn ấy nghỉ học hẳn nhiều năm vì không thể tự tiêm.', 'Keep them out of school for years since they cannot jab.'), feedback: q('Không cần tách biệt bạn học nếu cộng đồng trường lớp giữ độ bao phủ miễn dịch cao và báo y tế khi có ca nghi.', 'Exclusion is not the answer when high school-wide immunity and prompt health reporting shield vulnerable students.') },
              { text: q('Cả lớp chỉ cần tiêm 50% là đủ tạo vòng chắn an toàn.', 'Half the class vaccinated is enough to shield them safely.'), feedback: q('Mức 50% chỉ chặn được bệnh có R₀ ≈ 2; với sởi lây rất mạnh, cần độ bao phủ ≥ 95% đủ 2 mũi.', '50% only stops diseases with R₀ ≈ 2; highly contagious measles needs ≥ 95% two-dose coverage.') },
              { text: q('Cho bạn ấy uống kháng sinh mỗi tuần để thay thế vaccine.', 'Give them weekly antibiotics to replace the vaccine.'), feedback: q('Kháng sinh không diệt được virus sởi và tuyệt đối không dùng thay vaccine phòng bệnh.', 'Antibiotics cannot stop viral measles and never replace vaccination.') }
            ],
            explain: q('Khi học sinh và người xung quanh tiêm đủ 2 mũi đạt độ bao phủ cao (≥ 95%, WHO), chuỗi lây bị chặn giúp bảo vệ gián tiếp bạn học không thể tiêm vì lý do y tế.', 'High two-dose coverage (≥ 95%, WHO) among classmates blocks spread chains, indirectly protecting medically exempt students.')
          },
          {
            id: 'b8hi-a2',
            kind: 'real-world',
            type: 'mcq',
            prompt: q(
              'Việt Nam ghi nhận 81 691 ca nghi trong năm 2025 (WHO/UNICEF/Gavi, 28/05/2025) và triển khai chiến dịch tiêm cho trẻ 1–10 tuổi (tuyên bố chung WHO/UNICEF, 18/03/2025). Chiến dịch này giúp bảo vệ em bé dưới 9 tháng tuổi chưa tới lịch tiêm nhờ đâu?',
              'Viet Nam recorded 81,691 suspected measles cases in 2025 (WHO/UNICEF/Gavi, May 28, 2025) and ran a catch-up campaign for ages 1–10 (WHO/UNICEF joint statement, Mar 18, 2025). How does this also protect infants under 9 months who are too young for their first dose?'
            ),
            options: [
              { text: q('Trẻ lớn có miễn dịch sẽ cắt chuỗi lây, che chở em bé.', 'Immune older kids break spread chains, shielding babies.'), correct: true, feedback: q('Rất đúng! Miễn dịch cộng đồng tạo "vòng chắn" gián tiếp cho trẻ dưới 9 tháng tuổi chưa tới lịch tiêm đầu tiên.', 'Spot on! Herd immunity builds an indirect shield for infants under 9 months before their first scheduled dose.') },
              { text: q('Thuốc tiêm ở anh chị tự truyền qua không khí sang bé.', 'Vaccine from older siblings travels by air to infants.'), feedback: q('Vaccine không truyền qua không khí; lợi ích đến từ việc chặn virus không còn đường lây tới gần em bé.', 'Vaccines do not travel through air; protection comes from cutting off transmission routes before reaching infants.') },
              { text: q('Em bé dưới 9 tháng không thể mắc sởi ngay trong ổ dịch.', 'Infants under 9 months cannot catch measles in outbreaks.'), feedback: q('Trẻ dưới 9 tháng vẫn có nguy cơ mắc sởi rất nặng nếu tiếp xúc nguồn lây vì chưa đủ tuổi tiêm mũi đầu.', 'Infants under 9 months remain vulnerable to severe measles if exposed before reaching vaccination age.') },
              { text: q('Tiêm cho trẻ lớn làm biến đổi virus thành không lây nữa.', 'Vaccinating older kids turns measles non-contagious.'), feedback: q('Virus sởi không đổi tính chất; chỉ là khi xung quanh có miễn dịch cao thì chuỗi truyền bệnh bị chặn đứng.', 'The virus itself does not change; high surrounding immunity simply stops transmission chains.') }
            ],
            explain: q('Khi trẻ 1–10 tuổi đạt miễn dịch cao (WHO/UNICEF, 18/03/2025), chuỗi lây bị cắt nên virus khó tiếp cận em bé dưới 9 tháng tuổi.', 'High immunity among ages 1–10 (WHO/UNICEF, Mar 18, 2025) breaks transmission chains, indirectly protecting infants under 9 months.')
          },
          {
            id: 'b8hi-a3',
            kind: 'explain',
            type: 'mcq',
            prompt: q(
              'Có ý kiến cho rằng "sởi chỉ là bệnh nhẹ nổi ban vài ngày, không cần cố đạt ≥ 95% độ bao phủ". Nhận định này sai ở chỗ nào?',
              'Someone claims "measles is just a mild rash for a few days, so chasing ≥ 95% coverage is needless." Why is this claim wrong?'
            ),
            options: [
              { text: q('Sởi lây rất nhanh và có thể gây viêm phổi, viêm não nặng.', 'Measles spreads fast and can cause severe pneumonia.'), correct: true, feedback: q('Đúng! Sởi không phải bệnh nhẹ; biến chứng viêm phổi, tiêu chảy nặng, viêm não đặc biệt nguy hiểm với trẻ nhỏ và người chưa tiêm đủ mũi.', 'Right! Measles is not mild; pneumonia, severe diarrhoea, and encephalitis pose serious risks, especially to young children.') },
              { text: q('Sởi không nổi ban mà chỉ gây đau răng nhẹ một buổi chiều.', 'Measles causes no rash and only mild brief toothache.'), feedback: q('Sởi đặc trưng bởi sốt cao, phát ban toàn thân và có thể gây biến chứng nặng ở phổi và hệ thần kinh.', 'Measles causes high fever and body-wide rash and can lead to serious lung or brain complications.') },
              { text: q('Chỉ cần uống kháng sinh liều cao là khỏi virus sởi ngay.', 'A strong dose of antibiotics cures measles right away.'), feedback: q('Sởi do virus gây ra nên thuốc kháng sinh không diệt được virus sởi; phòng ngừa bằng vaccine là hiệu quả nhất.', 'Measles is viral so antibiotics cannot kill it; vaccination is the most effective protection.') },
              { text: q('Việt Nam đã hết sởi nên không cần lo đạt 95%.', 'Viet Nam is measles-free, so 95% is needless.'), feedback: q('Trong năm 2025 tại Việt Nam đã ghi nhận 81 691 ca nghi sởi ở 63 tỉnh, thành (WHO/UNICEF/Gavi, 28/05/2025).', 'In 2025 Viet Nam recorded 81,691 suspected measles cases across 63 provinces and cities (WHO/UNICEF/Gavi, May 28, 2025).') }
            ],
            explain: q('Sởi không phải bệnh nhẹ: nó lây cực nhanh và có thể gây biến chứng nặng như viêm phổi, tiêu chảy nặng, viêm não.', 'Measles is not mild: it spreads rapidly and can cause serious complications like pneumonia and encephalitis.')
          },
          {
            id: 'b8hi-a4',
            kind: 'real-world',
            type: 'mcq',
            prompt: q(
              'Khi cùng bố mẹ xem lại sổ tiêm chủng, một bạn phát hiện mình mới tiêm 1 mũi sởi và bị sót mũi 2 do trước đó bị ốm. Bước làm khoa học và thiết thực nhất là gì?',
              'Checking their vaccination record with parents, a student sees they got 1 measles dose and missed dose 2 while ill earlier. What is the best next step?'
            ),
            options: [
              { text: q('Mang sổ tiêm ra trạm y tế hỏi lịch tiêm bù mũi 2.', 'Bring the card to the health station for catch-up.'), correct: true, feedback: q('Rất đúng! Tiêm sót mũi vì bận hay ốm là chuyện có thể gặp; trạm y tế / y tế phường luôn sẵn sàng tra sổ và tư vấn lịch tiêm bù an toàn.', 'Great choice! Missing a dose due to illness happens; local health stations can review the card and advise safe catch-up timing.') },
              { text: q('Không cần hỏi ai vì 1 mũi đã bảo vệ 100% suốt đời.', 'Ask nobody since 1 dose gives 100% lifelong shield.'), feedback: q('Theo CDC, 1 mũi MMR đạt khoảng 93%, còn đủ 2 mũi nâng lên khoảng 97% và bảo vệ bền vững hơn.', 'Per CDC, 1 MMR dose is ~93% effective while 2 doses raise protection to ~97%.') },
              { text: q('Tự mua kháng sinh uống phòng một tuần cho yên tâm.', 'Buy antibiotics on your own for a week to stay safe.'), feedback: q('Kháng sinh không phòng được bệnh do virus như sởi và không được tự ý uống khi không có chỉ định bác sĩ.', 'Antibiotics cannot prevent viral measles and should never be taken without a doctor\'s prescription.') },
              { text: q('Giấu sổ tiêm đi vì sợ gia đình bị phê bình quên lịch.', 'Hide the card out of worry the family will be blamed.'), feedback: q('Sót mũi do ốm là bình thường; nhân viên y tế luôn hỗ trợ tiêm bù an toàn chứ không trách mắng ai.', 'Missing a dose due to illness is normal; health workers focus on safe catch-up, never blame.') }
            ],
            explain: q('Nên mang sổ tiêm chủng ra trạm y tế hoặc y tế phường để được tư vấn tiêm bù đủ 2 mũi an toàn.', 'Bring the vaccination card to the local health station for safe two-dose catch-up advice.')
          }
        ],
        mission: q(
          'Hôm nay con thử cùng bố mẹ mở sổ tiêm chủng hoặc ứng dụng Sổ sức khoẻ điện tử để kiểm tra xem mình đã đủ 2 mũi sởi chưa; nếu chưa rõ, hỏi thêm trạm y tế phường nhé.',
          'Today check your vaccination card with your parents to see if you have both measles doses; if unsure, ask your local health station.'
        )
      },
      review: {
        cards: [
          { id: 'b8hi-r1', front: q('Hệ số R₀ cho biết điều gì?', 'What does R₀ tell us?'), back: q('Số người trung bình mà 1 ca bệnh lây cho trong cộng đồng chưa có ai có miễn dịch. R₀ của sởi thường được trích là 12–18 (tổng quan Guerra 2017 thấy dải còn rộng hơn).', 'Average number of people 1 case infects when nobody has immunity. Measles R₀ is commonly cited as 12–18 (Guerra et al. 2017 found an even wider range).') },
          { id: 'b8hi-r2', front: q('Công thức ngưỡng miễn dịch cộng đồng theo R₀?', 'Formula for the herd immunity threshold from R₀?'), back: q('Phân thức (R₀ − 1)/R₀ (hay 1 − 1/R₀). Khoảng trống tới hạn là 1/R₀ (khoảng 7% với R₀ = 15).', 'The fraction (R₀ − 1)/R₀ (or 1 − 1/R₀). The critical immunity gap is 1/R₀ (about 7% at R₀ = 15).') },
          { id: 'b8hi-r3', front: q('Vì sao phải CHIA cho hiệu quả vaccine (0,97) chứ không nhân?', 'Why DIVIDE by vaccine effectiveness (0.97) instead of multiplying?'), back: q('Vì hiệu quả 2 mũi MMR là ~97% (< 100%), tỉ lệ tiêm trong mô hình phải cao hơn ngưỡng miễn dịch (p / E). Trong thực tế, WHO khuyến nghị đạt ≥ 95% với đủ 2 mũi.', 'Since 2-dose MMR effectiveness is ~97% (< 100%), model coverage must exceed the immunity threshold (p / E). In practice, WHO recommends ≥ 95% with 2 doses.') },
          { id: 'b8hi-r4', front: q('Vì sao một xã đạt 70% vẫn có thể bùng dịch dù cả tỉnh đạt 95%?', 'Why can a commune at 70% still have an outbreak when the province averages 95%?'), back: q('Miễn dịch cộng đồng hoạt động theo cụm tiếp xúc tại chỗ; khoảng trống 30% ở xã đó đủ để chuỗi lây sởi bùng phát.', 'Herd immunity works in local contact clusters; a 30% local gap lets measles chains grow inside that commune.') },
          { id: 'b8hi-r5', front: q('Cần làm gì nếu kiểm tra sổ tiêm thấy bị sót mũi sởi thứ 2?', 'What should you do if a vaccination card shows a missed 2nd dose?'), back: q('Mang sổ tiêm tới trạm y tế hoặc y tế phường để nhân viên y tế kiểm tra và tư vấn lịch tiêm bù phù hợp.', 'Bring the vaccination card to the local health station so health staff can check and advise a catch-up dose.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
