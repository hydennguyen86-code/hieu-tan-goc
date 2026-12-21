/* s5-life-stages — Em bé và ông bà cần con giúp khác nhau thế nào? (Khoa học 5 · CT GDPT 2018).
 * Original text and SVG drawings for Hiểu Tận Gốc.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  function tubeWidthPx() { return Math.round(31.7 * 2); }

  var INK = '#1e293b', MUTED = '#475569', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626', PURPLE = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 22, weight: 700, fill: fill || INK }; }

  var figHook = (function () {
    var s = '<rect width="400" height="236" rx="16" fill="#fffbeb"/>';
    // Plate with whole grapes on left
    s += '<ellipse cx="110" cy="144" rx="64" ry="18" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>';
    s += '<circle cx="94" cy="126" r="14" fill="#7c3aed" stroke="#4c1d95" stroke-width="2"/>';
    s += '<circle cx="122" cy="126" r="14" fill="#7c3aed" stroke="#4c1d95" stroke-width="2"/>';
    s += '<circle cx="108" cy="108" r="14" fill="#8b5cf6" stroke="#4c1d95" stroke-width="2"/>';
    // Plate with quartered grapes on right
    s += '<ellipse cx="290" cy="144" rx="64" ry="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>';
    s += '<path d="M270,134 L286,118 L286,134 Z" fill="#8b5cf6"/>';
    s += '<path d="M294,134 L310,118 L310,134 Z" fill="#8b5cf6"/>';
    s += '<path d="M282,118 L298,104 L298,118 Z" fill="#7c3aed"/>';
    s += T(200, 44, 'Em bé 2 tuổi muốn ăn nho', 'A 2-year-old wants grapes', lbl(INK, 22));
    s += T(110, 198, 'Nguyên quả', 'Whole grapes', lbl(PURPLE, 22));
    s += T(290, 198, 'Cắt nhỏ dọc', 'Cut lengthwise', lbl(GREEN, 22));
    return '<svg viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  })();

  var picFourStages = card(
    '<rect x="14" y="14" width="176" height="84" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(102, 48, 'Ấu thơ', 'Childhood', lbl(BLUE, 22)) +
    T(102, 82, '0 – 9 tuổi', '0 – 9 yrs', lbl(MUTED, 22)) +
    '<rect x="210" y="14" width="176" height="84" rx="10" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2"/>' +
    T(298, 48, 'Vị thành niên', 'Adolescence', lbl(PURPLE, 22)) +
    T(298, 82, '10 – 19 tuổi', '10 – 19 yrs', lbl(MUTED, 22)) +
    '<rect x="14" y="112" width="176" height="84" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(102, 146, 'Trưởng thành', 'Adulthood', lbl(GREEN, 22)) +
    T(102, 180, '20 – 59 tuổi', '20 – 59 yrs', lbl(MUTED, 22)) +
    '<rect x="210" y="112" width="176" height="84" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>' +
    T(298, 146, 'Tuổi già', 'Older age', lbl(AMBER, 22)) +
    T(298, 180, 'Từ 60 tuổi', '60+ yrs', lbl(MUTED, 22)), 212);

  var picTubeRule = (function () {
    var tw = tubeWidthPx();
    var s = '<rect x="14" y="14" width="372" height="196" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>';
    s += '<rect x="' + (100 - Math.round(tw / 2)) + '" y="78" width="' + tw + '" height="96" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="3"/>';
    s += '<circle cx="100" cy="126" r="14" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>';
    s += T(100, 42, '31,7 mm', '31.7 mm', lbl(RED, 22));
    s += T(262, 86, 'Nhãn 0–3 / 36 tháng', '0–3 / 36-mo label', lbl(RED, 22));
    s += T(262, 134, 'Lọt ống → cất cao', 'Fits tube → keep up', lbl(INK, 22));
    s += T(262, 178, 'Tránh hóc dị vật', 'Prevents choking', lbl(MUTED, 22));
    return card(s, 224);
  })();

  var picFoodBaby = card(
    '<rect x="14" y="14" width="176" height="172" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>' +
    '<circle cx="80" cy="72" r="14" fill="#7c3aed"/>' +
    '<circle cx="122" cy="72" r="12" fill="#d97706"/>' +
    T(102, 132, 'Tròn, chắc', 'Round, firm', lbl(RED, 22)) +
    T(102, 168, 'Nho, lạc tròn', 'Grapes, nuts', lbl(MUTED, 22)) +
    '<rect x="210" y="14" width="176" height="172" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<rect x="272" y="58" width="52" height="28" rx="6" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(298, 132, 'Cắt nhỏ dọc', 'Cut lengthwise', lbl(GREEN, 22)) +
    T(298, 168, 'Ăn ngồi yên', 'Sit while eating', lbl(MUTED, 22)), 200);

  var picTeen = card(
    '<rect x="14" y="14" width="176" height="164" rx="12" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2"/>' +
    T(102, 54, 'Vị thành niên', 'Adolescence', lbl(PURPLE, 22)) +
    T(102, 102, '10 – 19 tuổi', '10 – 19 yrs', lbl(INK, 22)) +
    T(102, 146, 'Lớn rất nhanh', 'Growing fast', lbl(MUTED, 22)) +
    '<rect x="210" y="14" width="176" height="164" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(298, 54, 'Tự chăm sóc', 'Self-care', lbl(GREEN, 22)) +
    T(298, 102, 'Ngủ đủ, ăn đủ', 'Sleep, eat well', lbl(INK, 22)) +
    T(298, 146, 'Hỏi người lớn', 'Ask adults', lbl(MUTED, 22)), 192);

  var picElder = card(
    '<rect x="14" y="14" width="176" height="172" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(102, 56, 'Phòng té ngã', 'Prevent falls', lbl(BLUE, 22)) +
    T(102, 108, 'Nhà đủ sáng', 'Bright lights', lbl(INK, 22)) +
    T(102, 154, 'Sàn khô, gọn', 'Dry, clear floor', lbl(MUTED, 22)) +
    '<rect x="210" y="14" width="176" height="172" rx="12" fill="#fefce8" stroke="' + AMBER + '" stroke-width="2"/>' +
    T(298, 56, 'Trò chuyện', 'Talking clearly', lbl(AMBER, 22)) +
    T(298, 108, 'Nhìn vào mặt', 'Face them', lbl(INK, 22)) +
    T(298, 154, 'Nói chậm, rõ', 'Slow and clear', lbl(MUTED, 22)), 200);

  var picConnect = (function () {
    var s = '<rect x="14" y="14" width="372" height="140" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(200, 48, 'Bài Cây có hoa (lớp 5)', 'Flowering plants (Grade 5)', lbl(GREEN, 22));
    s += T(200, 96, 'Hạt → Cây con → Ra hoa → Già', 'Seed → Sprout → Flower → Old', lbl(INK, 22));
    s += T(200, 134, 'Cây lớn lên qua từng chặng', 'Plants grow step by step', lbl(MUTED, 22));
    s += arrow(200, 160, 200, 194, MUTED);
    s += '<rect x="14" y="202" width="372" height="140" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(200, 236, 'Các giai đoạn của con người', 'Human life stages', lbl(BLUE, 22));
    s += T(200, 284, 'Ấu thơ → Vị thành niên →', 'Child → Teen →', lbl(INK, 22));
    s += T(200, 322, 'Trưởng thành → Tuổi già', 'Adult → Older age', lbl(INK, 22));
    return card(s, 358);
  })();

  /* Summary figure: 2x2 stages grid on top + 2 care columns below (distinct from grade 4 summaries) */
  var figSummary = (function () {
    var s = '<svg viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="460" rx="16" fill="#f8fafc"/>';
    // Top 2x2 stages
    s += '<rect x="12" y="12" width="182" height="76" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(103, 44, 'Ấu thơ (0–9)', 'Childhood (0–9)', lbl(BLUE, 22));
    s += T(103, 76, 'Lớn nhanh', 'Growing fast', lbl(MUTED, 22));
    s += '<rect x="206" y="12" width="182" height="76" rx="10" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2"/>';
    s += T(297, 44, 'Vị thành niên', 'Adolescence', lbl(PURPLE, 22));
    s += T(297, 76, '10–19 tuổi', '10–19 yrs', lbl(MUTED, 22));
    s += '<rect x="12" y="98" width="182" height="76" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(103, 130, 'Trưởng thành', 'Adulthood', lbl(GREEN, 22));
    s += T(103, 162, '20–59 tuổi', '20–59 yrs', lbl(MUTED, 22));
    s += '<rect x="206" y="98" width="182" height="76" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>';
    s += T(297, 130, 'Tuổi già 60+', 'Older 60+', lbl(AMBER, 22));
    s += T(297, 162, 'Mắt, tai yếu', 'Extra care', lbl(MUTED, 22));
    // Bottom 2 care columns
    s += '<rect x="12" y="190" width="182" height="258" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(103, 224, 'Giúp em nhỏ', 'Help toddlers', lbl(BLUE, 22));
    s += T(103, 272, 'Ống 31,7 mm', '31.7 mm tube', lbl(RED, 22));
    s += T(103, 320, 'Nhãn 36 tháng', '36-mo label', lbl(INK, 22));
    s += T(103, 368, 'Cắt nhỏ nho', 'Cut grapes', lbl(INK, 22));
    s += T(103, 416, 'Hóc → gọi 115', 'Choke → 115', lbl(RED, 22));
    s += '<rect x="206" y="190" width="182" height="258" rx="12" fill="#ffffff" stroke="' + AMBER + '" stroke-width="2"/>';
    s += T(297, 224, 'Giúp ông bà', 'Help elders', lbl(AMBER, 22));
    s += T(297, 272, 'Đèn đủ sáng', 'Bright lights', lbl(INK, 22));
    s += T(297, 320, 'Sàn khô, gọn', 'Dry, clear', lbl(INK, 22));
    s += T(297, 368, 'Nói chậm, rõ', 'Speak clearly', lbl(INK, 22));
    s += T(297, 416, 'Dọn dây điện', 'Tidy cords', lbl(RED, 22));
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's5-life-stages',
    version: 1,
    minutes: 25,
    summary: q('Em bé 2 tuổi và ông bà ngoài 70 tuổi cần con giúp khác nhau thế nào? Cùng tìm hiểu bốn giai đoạn của con người.',
      'How do a 2-year-old and a 70-year-old grandparent need different help? Explore the four stages of human life.'),

    terms: [
      { vi: 'tuổi ấu thơ', en: 'childhood', note: q('từ lúc mới sinh đến 9 tuổi; trẻ dưới 3 tuổi hay cho đồ vào miệng', 'birth to age 9; children under 3 often put objects in their mouths') },
      { vi: 'tuổi vị thành niên', en: 'adolescence', note: q('từ 10 đến 19 tuổi (WHO); cơ thể lớn nhanh, cảm xúc hay thay đổi', 'ages 10 to 19 (WHO); rapid growth and changing feelings') },
      { vi: 'tuổi trưởng thành', en: 'adulthood', note: q('từ 20 đến 59 tuổi; cơ thể hoàn thiện, đảm nhận việc gia đình và xã hội', 'ages 20 to 59; full maturity, caring for family and work') },
      { vi: 'tuổi già (người cao tuổi)', en: 'older adulthood', note: q('từ đủ 60 tuổi trở lên (Luật Người cao tuổi 2009); mắt, tai kém dần, dễ ngã', 'age 60 and up (Vietnam 2009 Law); weaker sight/hearing, higher fall risk') },
      { vi: 'ống thử đồ nhỏ (31,7 mm)', en: 'small-parts cylinder (31.7 mm)', note: q('ống đo chuẩn theo QCVN 3:2019/BKHCN; vật lọt ống dễ gây hóc cho trẻ dưới 3 tuổi', 'standard 31.7 mm test tube; items that fit are choking hazards for under-3s') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-21',
        title: q('Khoa học 5: Các giai đoạn phát triển chính của con người (OLM)', 'Grade 5 Science: Main stages of human development (OLM, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=DIXcEyYK3RY' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Các giai đoạn vòng đời con người (tiếng Anh)', 'Human life cycle stages for kids'),
        url: search('human life cycle stages science for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('An toàn phòng hóc dị vật và té ngã trong nhà (tiếng Anh)', 'Home safety for toddlers and grandparents for kids'),
        url: search('home safety preventing falls and choking hazards for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Cả nhà ăn tráng miệng có chùm nho tươi. Em bé 2 tuổi với tay đòi ăn ngay một quả nho nguyên.',
          'The family is having fresh grapes for dessert. Your 2-year-old sibling reaches for a whole grape.'),
        figure: { svg: figHook, alt: q('Đĩa bên trái có nho nguyên quả, đĩa bên phải có nho đã cắt nhỏ theo chiều dọc cho em 2 tuổi.', 'Left plate has whole grapes; right plate has grapes cut lengthwise for a 2-year-old.') },
        prompt: q('Con nên làm gì trước khi đưa nho cho em bé 2 tuổi?', 'What should you do before giving grapes to a 2-year-old?'),
        options: [
          { text: q('Đưa cả quả vì nho rất mềm, em nhai chút là hết', 'Give a whole grape since grapes are soft to chew') },
          { text: q('Bóc vỏ thôi rồi để nguyên quả cho em tự cắn', 'Just peel the skin and leave the grape whole') },
          { text: q('Nhờ người lớn cắt nhỏ quả nho theo chiều dọc', 'Ask an adult to cut the grape lengthwise into pieces') }
        ],
        answer: 2,
        reveal: q('Quả nho tròn, trơn và cỡ vừa đường thở của trẻ nhỏ nên rất dễ gây hóc nếu nuốt nguyên quả. Cần cắt nhỏ quả nho theo chiều dọc trước khi cho em ăn.',
          'Whole grapes are round, slippery and just the size of a toddler’s airway, so they are a choking risk. Always cut them lengthwise into small pieces.')
      },

      explore: {
        intro: q('**Thẻ 1:** bấm từng món đồ thả vào **ống thử 31,7 mm** xem món nào phải cất khỏi em nhỏ. **Thẻ 2:** bấm sửa 4 chỗ nguy hiểm trong nhà cho ông bà.',
          '**Tab 1:** tap each item to test in the **31.7 mm tube** for under-3 safety. **Tab 2:** tap to fix 4 home hazards for grandparents.'),
        widget: 's5-life-stages/family-care',
        tasks: [
          { id: 'test-small', auto: true, text: q('Ở thẻ 1, bấm thử một món nhỏ hơn 31,7 mm (viên bi, cúc áo hoặc nắp chai).', 'In tab 1, test an item smaller than 31.7 mm (marble, button or cap).') },
          { id: 'test-large', auto: true, text: q('Ở thẻ 1, bấm thử một món to hơn 31,7 mm (khối gỗ hoặc bóng mềm).', 'In tab 1, test an item wider than 31.7 mm (block or soft ball).') },
          { id: 'fix-home', auto: true, text: q('Chuyển sang thẻ 2 “Nhà an toàn cho bà” và bấm sửa ít nhất 2 chỗ.', 'Switch to tab 2 “Safe home for Grandma” and fix at least 2 spots.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Con người lớn lên qua bốn giai đoạn chính. Mỗi giai đoạn có gì đặc biệt?',
            'People grow through four main stages. What is special about each?') },
          { type: 'chain', title: q('Bốn giai đoạn và cách bảo vệ em nhỏ dưới 3 tuổi', 'Four life stages and protecting under-3 toddlers'), items: [
            { svg: picFourStages, alt: q('Bốn giai đoạn: tuổi ấu thơ 0-9, tuổi vị thành niên 10-19, tuổi trưởng thành 20-59, tuổi già từ 60 tuổi.', 'Four stages: childhood 0-9, adolescence 10-19, adulthood 20-59, older age 60+.'),
              text: q('Bốn giai đoạn: **ấu thơ**, **vị thành niên**, **trưởng thành**, **tuổi già**.', 'Four stages: **childhood**, **adolescence**, **adulthood**, **older age**.') },
            { svg: picTubeRule, alt: q('Ống thử đồ nhỏ đường kính 31,7 mm và nhãn cảnh báo không dành cho trẻ dưới 36 tháng.', '31.7 mm small-parts cylinder and warning label not for children under 36 months.'),
              text: q('Đồ lọt **ống 31,7 mm** hoặc nhãn **dưới 36 tháng**: cất khỏi em.', 'Keep **31.7 mm** items or **under-36-month** toys away.') },
            { svg: picFoodBaby, alt: q('Thức ăn tròn chắc như nho, lạc nguyên dễ hóc; cần cắt nhỏ dọc và ngồi yên khi ăn.', 'Round firm foods like grapes and nuts risk choking; cut lengthwise and eat seated.'),
              text: q('Nho, hạt lạc tròn chắc: cắt nhỏ hoặc tránh cho em.', 'Cut grapes lengthwise; skip whole nuts for toddlers.') }
          ] },
          { type: 'check', question: { id: 's5ls-c1', type: 'mcq', kind: 'explain',
            prompt: q('Pin cúc áo rất nhỏ và dẹt. Nếu trẻ nhỏ lỡ nuốt phải, vì sao cần đi bệnh viện ngay?',
              'Button batteries are tiny and flat. If a toddler swallows one, why go to hospital at once?'),
            options: [
              { text: q('Pin dễ gây bỏng, loét thực quản rất nhanh; không gây nôn', 'It can burn the food pipe within hours; never induce vomiting'), correct: true,
                feedback: q('Đúng rồi! Theo Bệnh viện Nhi Trung ương, pin cúc áo mắc ở thực quản tạo phản ứng điện hoá gây bỏng mô rất nhanh; cần đưa đi cấp cứu ngay, không móc họng hay gây nôn.', 'Right! Per Vietnam National Children’s Hospital, a lodged button battery causes fast electrical burns; seek emergency care at once and never induce vomiting.') },
              { text: q('Cho em uống nhiều nước ấm rồi chờ ở nhà xem pin có tự ra không', 'Give warm water, then wait at home to see if the battery passes'),
                feedback: q('Rất nguy hiểm! Không chờ ở nhà vì pin cúc áo có thể gây bỏng nặng thực quản chỉ sau khoảng 2 giờ.', 'Very dangerous! Never wait at home—a button battery can severely burn the food pipe in about 2 hours.') },
              { text: q('Pin đã hết điện thì em lỡ nuốt phải cũng không còn nguy hiểm', 'A dead battery is no longer dangerous if a toddler swallows it'),
                feedback: q('Pin đã hết vẫn còn điện tích đủ gây bỏng mô khi ướt, nên phải cất cả pin mới lẫn pin cũ ngoài tầm tay trẻ.', 'Even used batteries hold enough charge to burn moist tissue, so store all new and old batteries out of reach.') }
            ],
            explain: q('Theo Bệnh viện Nhi Trung ương, pin cúc áo có thể gây bỏng thực quản rất nhanh; luôn cất kín cả pin mới lẫn pin cũ ngoài tầm tay trẻ nhỏ.', 'Per Vietnam National Children’s Hospital, swallowed button batteries can burn the food pipe rapidly; store all new and old batteries out of reach.') } },
          { type: 'chain', title: q('Tuổi vị thành niên và chăm sóc ông bà tuổi già', 'Adolescence and caring for older grandparents'), items: [
            { svg: picTeen, alt: q('Tuổi vị thành niên từ 10 đến 19 tuổi: cơ thể lớn nhanh, cần ngủ đủ, ăn đủ và hỏi người lớn.', 'Adolescence ages 10 to 19: fast growth, get enough sleep and food, ask trusted adults.'),
              text: q('Tuổi vị thành niên (10–19): lớn nhanh, cần ngủ đủ, ăn đủ.', 'Adolescence (10–19): fast growth; get enough sleep and food.') },
            { svg: picElder, alt: q('Giúp ông bà: bật đèn đủ sáng, giữ sàn khô gọn để phòng ngã; đứng trước mặt nói chậm rõ.', 'Help elders: bright lights, dry clear floors to prevent falls; face them and speak clearly.'),
              text: q('Tuổi già dễ ngã, nghe kém: giữ nhà sáng, sàn khô, nói rõ.', 'In older age: keep lights bright, floors dry, and speak clearly.') }
          ] },
          { type: 'check', question: { id: 's5ls-c2', type: 'mcq', kind: 'find-error',
            prompt: q('Bo đưa hạt lạc nguyên cho em 2 tuổi vì “em mọc răng rồi”. Bo nhầm ở đâu?',
              'Bo wants to give whole roasted peanuts to a 2-year-old and says: “They have teeth now.” What is Bo’s mistake?'),
            options: [
              { text: q('Hạt lạc tròn và cứng, trẻ dưới 4 tuổi dễ nuốt chửng gây hóc', 'Whole peanuts are round and hard; young children easily choke'), correct: true,
                feedback: q('Chính xác! Trẻ nhỏ chưa nhai nghiền kĩ được hạt cứng, nên theo AAP cần tránh hạt nguyên cho trẻ dưới 4 tuổi.', 'Right! Toddlers cannot grind hard nuts well; AAP advises avoiding whole nuts under age 4.') },
              { text: q('Hạt lạc quá mặn nên không tốt cho răng sữa của em bé 2 tuổi', 'Peanuts are too salty for a 2-year-old’s baby teeth'),
                feedback: q('Nguy cơ lớn nhất trước mắt là hóc đường thở vì hạt tròn và cứng, kể cả lạc không muối.', 'The biggest immediate risk is airway choking from round, hard nuts—even unsalted.') },
              { text: q('Trẻ 2 tuổi chưa mọc chiếc răng nào nên chỉ uống được sữa', 'Two-year-olds have no teeth at all and only drink milk'),
                feedback: q('Trẻ 2 tuổi đã mọc nhiều răng sữa và ăn cơm, cháo được, nhưng vẫn rất dễ hóc hạt tròn, cứng.', 'Two-year-olds have baby teeth and eat meals, yet still easily choke on round, hard nuts.') }
            ],
            explain: q('Hạt lạc nguyên và thức ăn tròn, cứng rất dễ gây hóc cho em nhỏ dù em đã mọc răng.', 'Whole nuts and round, firm foods easily cause choking even when a toddler has teeth.') } },
          { type: 'callout', kind: 'tip', text: q('**Tuổi vị thành niên (10–19):** lớn nhanh, cảm xúc hay đổi là bình thường. Hãy ngủ đủ, ăn đủ và hỏi người lớn tin cậy.',
            '**Adolescence (ages 10–19):** rapid growth and shifting feelings are normal. Get enough sleep, eat well, and ask trusted adults when unsure.') },
          { type: 'callout', kind: 'warning', text: q('Sàn nhà tắm ướt rất trơn; lau khô ngay khi thấy nước đọng để ông bà không bị ngã.',
            'Wet bathroom floors are slippery; wipe up puddles at once so grandparents do not fall.') }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Lưới 4 giai đoạn ở trên và 2 cột chăm sóc em nhỏ (ống 31,7 mm, nhãn 36 tháng, cắt nhỏ nho) và ông bà (đèn sáng, sàn khô, nói rõ) ở dưới.', 'Top 2x2 grid of four life stages; bottom two columns for helping toddlers (31.7 mm tube, 36-month label, cut grapes) and grandparents (bright lights, dry floor, clear speech).'),
          caption: q('Bốn giai đoạn phát triển và hai cách chăm sóc trong nhà.', 'Four life stages and two ways to care at home.') },
        keyPoints: [
          { svg: picFourStages, alt: q('Bốn giai đoạn phát triển chính của con người.', 'The four main stages of human development.'),
            text: q('Bốn giai đoạn phát triển của người.', 'Four main human life stages.') },
          { svg: picTubeRule, alt: q('Ống thử 31,7 mm và nhãn dưới 36 tháng.', '31.7 mm test tube and under-36-month label.'),
            text: q('Đồ lọt ống 31,7 mm: cất ngay.', 'Fits 31.7 mm tube: keep away.') },
          { svg: picFoodBaby, alt: q('Cắt nhỏ dọc nho, tránh hạt nguyên cho em nhỏ.', 'Cut grapes lengthwise, skip whole nuts.'),
            text: q('Thức ăn tròn, chắc: cắt nhỏ.', 'Cut round, firm foods small.') },
          { svg: picElder, alt: q('Nhà sáng, sàn khô và nói chậm rõ với ông bà.', 'Bright lights, dry floors, clear speech for elders.'),
            text: q('Nhà sáng, sàn khô, nói chậm rõ.', 'Bright lights, dry floors, clear speech.') }
        ],
        links: [
          { lesson: 's5-flowers', note: q('Học bài Cây có hoa trước vì cây đi qua các giai đoạn hạt, cây con, cây ra hoa, cây già; con người cũng lớn lên qua từng giai đoạn.', 'Study Flowering plants first because plants pass through seed, sprout, flower and old stages; humans also grow through stages.') },
          { lesson: 's3-family-relatives', note: q('Ở lớp 3 con đã biết cách xưng hô với họ nội, họ ngoại; bài này giúp con biết cách chăm sóc em nhỏ và ông bà an toàn.', 'Grade 3 covered family relatives; this lesson shows how to care safely for toddlers and grandparents.') },
          { lesson: 'b7-growth', note: q('Lên lớp 7 con sẽ học sâu hơn về sinh trưởng và phát triển ở sinh vật.', 'In grade 7 you will study growth and development across living things in more depth.') }
        ]
      },

      practice: {
        questions: [
          { id: 's5ls-p1', type: 'order', kind: 'explain',
            prompt: q('Xếp bốn giai đoạn phát triển chính của con người theo đúng thứ tự từ nhỏ đến lớn.',
              'Put the four main stages of human development in order from youngest to oldest.'),
            items: [
              { text: q('Tuổi ấu thơ (mới sinh đến 9 tuổi)', 'Childhood (birth to age 9)') },
              { text: q('Tuổi vị thành niên (10 đến 19 tuổi)', 'Adolescence (ages 10 to 19)') },
              { text: q('Tuổi trưởng thành (20 đến 59 tuổi)', 'Adulthood (ages 20 to 59)') },
              { text: q('Tuổi già (từ đủ 60 tuổi trở lên)', 'Older adulthood (age 60 and up)') }
            ],
            wrongFeedback: q('Thứ tự đúng bắt đầu từ tuổi ấu thơ, đến tuổi vị thành niên, tuổi trưởng thành rồi mới đến tuổi già.', 'Start with childhood, then adolescence, then adulthood, and finally older adulthood.'),
            explain: q('Con người phát triển lần lượt qua: tuổi ấu thơ, tuổi vị thành niên, tuổi trưởng thành và tuổi già.', 'Humans develop in order through childhood, adolescence, adulthood, and older adulthood.') },

          { id: 's5ls-p2', type: 'classify', kind: 'explain',
            prompt: q('Xếp từng đặc điểm vào đúng giai đoạn phát triển của con người.', 'Match each trait to the right stage of human life.'),
            buckets: [
              { id: 'child', label: q('Ấu thơ', 'Childhood') },
              { id: 'teen',  label: q('Vị thành niên', 'Adolescence') },
              { id: 'adult', label: q('Trưởng thành', 'Adulthood') },
              { id: 'elder', label: q('Tuổi già', 'Older age') }
            ],
            items: [
              { text: q('Dưới 3 tuổi hay cho đồ vật vào miệng khám phá', 'Under age 3, often puts objects in the mouth'), bucket: 'child', feedback: q('Đây là đặc điểm nổi bật của trẻ nhỏ trong tuổi ấu thơ.', 'This is a key trait of toddlers in childhood.') },
              { text: q('Học nói, tập đi, thay răng sữa bằng răng vĩnh viễn', 'Learns to talk and walk; baby teeth change'), bucket: 'child', feedback: q('Các mốc này diễn ra trong tuổi ấu thơ (0–9 tuổi).', 'These milestones happen during childhood (0–9).') },
              { text: q('Cơ thể lớn nhanh, cảm xúc hay thay đổi (10–19 tuổi)', 'Grows fast with changing feelings (ages 10–19)'), bucket: 'teen', feedback: q('Theo WHO, tuổi vị thành niên từ 10 đến 19 tuổi.', 'WHO defines adolescence as ages 10 to 19.') },
              { text: q('Cơ thể hoàn thiện, đi làm và chăm sóc gia đình', 'Fully mature, working and caring for family'), bucket: 'adult', feedback: q('Đây là vai trò chính của người ở tuổi trưởng thành.', 'This is typical of adulthood.') },
              { text: q('Mắt kém, tai kém dần, xương dễ gãy khi bị ngã', 'Weaker sight and hearing; bones break more easily'), bucket: 'elder', feedback: q('Người cao tuổi cần nhà đủ sáng và sàn khô để phòng ngã.', 'Older adults need bright lights and dry floors to prevent falls.') },
              { text: q('Từ đủ 60 tuổi trở lên theo Luật Người cao tuổi 2009', 'Age 60 and up under Vietnam’s 2009 Law'), bucket: 'elder', feedback: q('Điều 2 Luật Người cao tuổi 2009 quy định mốc từ đủ 60 tuổi.', 'Article 2 of Vietnam’s 2009 Law sets older adulthood at age 60+.') }
            ],
            explain: q('Nhận đúng đặc điểm từng giai đoạn giúp con hiểu và giúp đỡ người thân phù hợp.', 'Knowing each stage’s traits helps you support family members appropriately.') },

          { id: 's5ls-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu em Na được 2 tuổi rưỡi và hộp xếp hình ghi “không dành cho trẻ dưới 36 tháng”, con nên làm gì?',
              'If little Na is 2.5 years old and a block set says “not for children under 36 months,” what should you do?'),
            options: [
              { text: q('Cất đi vì 2 tuổi rưỡi bằng 30 tháng, vẫn nhỏ hơn 36 tháng', 'Put it away: 2.5 years is 30 months, still under 36 months'), correct: true,
                feedback: q('Chính xác! 2 năm = 24 tháng, thêm nửa năm là 6 tháng → 30 tháng < 36 tháng, chưa an toàn cho em Na.', 'Exact! 2 years = 24 months plus 6 = 30 months < 36 months, so not safe for Na yet.') },
              { text: q('Đưa em chơi vì em đã hơn 2 tuổi, gần 3 tuổi rồi', 'Let her play because she is past 2 and close to 3'),
                feedback: q('30 tháng vẫn nhỏ hơn mốc 36 tháng tới 6 tháng, đồ chơi có thể chứa mảnh nhỏ lọt ống 31,7 mm.', '30 months is still 6 months below 36 months; the set may contain small parts.') },
              { text: q('Đưa em chơi vì nhãn độ tuổi trên hộp chỉ để tham khảo', 'Let her play because age labels on boxes are only rough tips'),
                feedback: q('Không phải chỉ để tham khảo! Nhãn 0–3 / dưới 36 tháng cảnh báo nguy cơ hóc mảnh nhỏ theo quy chuẩn an toàn.', 'Not just rough tips! The 0–3 / under-36-month label warns of real small-parts choking hazards.') }
            ],
            explain: q('1 năm = 12 tháng, nên 2 tuổi rưỡi = 30 tháng < 36 tháng; cần cất hộp đồ chơi khỏi tầm tay em.', '1 year = 12 months, so 2.5 years = 30 months < 36 months; keep the set out of reach.') },

          { id: 's5ls-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Minh đứng ở phòng bếp gọi vọng sang phòng khách, ông nội 72 tuổi không trả lời. Minh nghĩ: “Ông không muốn nói chuyện.” Minh nhầm ở đâu?',
              'Minh calls from the kitchen to the living room and his 72-year-old grandpa does not reply. Minh thinks: “Grandpa doesn’t want to talk.” What is wrong?'),
            options: [
              { text: q('Ông có thể nghe kém hơn; cần đến trước mặt ông, nói chậm rõ', 'Grandpa may hear less well; walk up, face him, speak clearly'), correct: true,
                feedback: q('Đúng rồi! Ở tuổi già thính lực thường giảm; đứng trước mặt ông, nói chậm và rõ ràng giúp ông nghe dễ hơn.', 'Yes! Hearing often weakens in older age; facing Grandpa and speaking slowly helps him hear.') },
              { text: q('Người trên 70 tuổi không thể nghe được bất kì âm thanh nào nữa', 'Anyone over 70 cannot hear any sounds at all anymore'),
                feedback: q('Không phải mất hoàn toàn! Ông chỉ nghe kém hơn khi gọi từ xa, đến gần nói rõ ông vẫn nghe được.', 'Not total loss! Calling from far away is hard; speaking clearly nearby helps.') },
              { text: q('Cần hét thật to từ phòng bếp để ông nghe thấy mà không phải đi', 'Just shout very loudly from the kitchen without walking over'),
                feedback: q('Hét từ xa vừa khó nghe rõ tiếng vừa thiếu lễ phép; hãy bước lại gần, đứng trước mặt ông và nói rõ.', 'Shouting from afar is unclear and impolite; walk over, face him, and speak clearly.') }
            ],
            explain: q('Khi trò chuyện với ông bà lớn tuổi, hãy đứng trước mặt, nói chậm và rõ ràng.', 'When talking with older grandparents, face them and speak slowly and clearly.') }
        ]
      },

      apply: {
        intro: q('Con dùng kiến thức bốn giai đoạn phát triển để xử lí bốn tình huống chăm sóc người thân nhé.',
          'Use what you know about human life stages to handle four family-care situations safely.'),
        questions: [
          { id: 's5ls-a1', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: q('Sơ đồ nối bài Cây có hoa với bài Các giai đoạn phát triển của con người: so sánh các chặng lớn lên.', 'Diagram linking Flowering plants with Human life stages: comparing growth steps.') },
            prompt: q('Nối bài Cây có hoa: cây đi qua hạt, cây con, ra hoa, cây già; con người đi qua bốn giai đoạn. Điểm giống nhau khi chăm sóc là gì?',
              'Link to Flowering plants: plants go from seed to sprout, flower and old plant; humans pass four stages. What is similar about caring for them?'),
            options: [
              { text: q('Mỗi giai đoạn có đặc điểm riêng nên cần cách chăm sóc riêng', 'Each stage has its own traits and needs different care'), correct: true,
                feedback: q('Chuẩn rồi! Như cây non khác cây già, em nhỏ dưới 3 tuổi cần tránh hóc còn ông bà tuổi già cần phòng ngã.', 'Spot on! Like young vs old plants, toddlers need choking safety while elders need fall safety.') },
              { text: q('Mọi giai đoạn đều dùng chung đúng một cách chăm sóc là đủ', 'One single care routine works the same for every stage'),
                feedback: q('Không giống nhau! Món đồ chơi hay thức ăn hợp với anh chị lớp 5 có thể gây hóc cho em 2 tuổi.', 'Not the same! Toys or foods safe for a 5th grader can be choking hazards for a 2-year-old.') },
              { text: q('Chỉ giai đoạn đầu đời mới cần chăm sóc, lớn lên thì không cần', 'Only the very first stage ever needs care, never later'),
                feedback: q('Mỗi giai đoạn đều cần chăm sóc phù hợp, đặc biệt là tuổi ấu thơ và tuổi già.', 'Every stage needs fitting care, especially early childhood and older adulthood.') }
            ],
            explain: q('Cũng như cây có hoa, mỗi giai đoạn của con người có đặc điểm riêng và cần cách chăm sóc riêng.', 'Just like flowering plants, each human stage has its own traits and care needs.') },

          { id: 's5ls-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử một viên xúc xắc nhựa cạnh 32,0 mm, chỉ lớn hơn đường kính ống thử 31,7 mm đúng 0,3 mm. Nhà có em 2 tuổi, con chọn cách nào?',
              'Suppose a plastic die is 32.0 mm wide, only 0.3 mm wider than the 31.7 mm test tube. With a 2-year-old at home, what do you choose?'),
            options: [
              { text: q('Để em chơi vì 32,0 mm lớn hơn 31,7 mm nên chắc chắn an toàn', 'Let the toddler play since 32.0 mm beats 31.7 mm'),
                feedback: q('Hai số chênh nhau chỉ 0,3 mm — rất sát ranh giới, đo tay dễ sai lệch nên không nên mạo hiểm!', 'Only 0.3 mm apart—right on the borderline where hand measurement can err, so do not risk it!') },
              { text: q('Chọn phía an toàn: cất khỏi tầm tay em vì hai số quá sát nhau', 'Pick the safe side: store it away, sizes too close'), correct: true,
                feedback: q('Rất thông minh! Khi kích thước sát mốc 31,7 mm (chênh chưa tới 1 mm), luôn chọn phía an toàn là cất đi.', 'Very smart! When a size sits within 1 mm of 31.7 mm, always choose the safe side and put it away.') },
              { text: q('Đưa em chơi nhưng dặn em 2 tuổi không được cho vào miệng', 'Give it to the toddler and remind them not to chew it'),
                feedback: q('Trẻ 2 tuổi chưa thể nhớ và làm theo lời dặn suốt lúc chơi; cách an toàn là cất đồ ra xa.', 'A 2-year-old cannot reliably remember warnings; storing the item away is the safe fix.') }
            ],
            explain: q('Khi hai số đo sát mốc an toàn 31,7 mm (chênh 0,3 mm), luôn chọn phía an toàn là cất khỏi tầm em.', 'When a size is right on the 31.7 mm line (0.3 mm margin), pick the safe side and store it away.') },

          { id: 's5ls-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Bà ngoại 74 tuổi bị trượt ngã ở hành lang và kêu đau chân. Việc đầu tiên con cần làm là gì?',
              'Your 74-year-old grandma slips in the hallway and says her leg hurts. What should you do first?'),
            options: [
              { text: q('Tự mình kéo thật mạnh tay bà dậy để bà đi vào giường nghỉ', 'Pull Grandma up firmly yourself so she can walk to bed'),
                feedback: q('Không tự kéo dậy! Xương người cao tuổi dễ gãy, tự kéo có thể làm chấn thương nặng hơn.', 'Never pull her up! Older bones break easily, and pulling can worsen an injury.') },
              { text: q('Gọi người lớn ngay và gọi cấp cứu 115 hoặc tổng đài 112', 'Call an adult right away and dial 115 or 112 for help'), correct: true,
                feedback: q('Đúng rồi! Giữ bình tĩnh, gọi người lớn ngay và báo 115 (cấp cứu y tế) hoặc 112 (miễn phí).', 'Right! Stay calm, alert an adult at once, and call 115 (medical) or 112 (free national line).') },
              { text: q('Để bà tự nằm đó một lát rồi tự đứng lên vì ngã là chuyện thường', 'Leave her alone to get up later since falls are normal'),
                feedback: q('Theo WHO, té ngã ở người cao tuổi có thể gây chấn thương nghiêm trọng, không bao giờ xem nhẹ.', 'Per WHO, falls in older adults can cause serious injury and must never be brushed off.') }
            ],
            explain: q('Khi ông bà bị ngã, không tự kéo dậy; hãy gọi người lớn ngay và báo 115 hoặc 112.', 'If a grandparent falls, do not pull them up; call an adult at once and dial 115 or 112.') },

          { id: 's5ls-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Bác hàng xóm tặng hộp đồ chơi nhiều mảnh rời cho em 18 tháng, nhưng chỗ ghi độ tuổi trên vỏ hộp bị rách mất. Con làm gì?',
              'A neighbour gifts a multi-piece toy for your 18-month-old sibling, but the age label on the box is torn off. What do you do?'),
            options: [
              { text: q('Mở ra cho em chơi ngay vì đồ chơi bán ở tiệm đều an toàn', 'Open it right away since store-bought toys are all safe'),
                feedback: q('Đồ chơi bán ở tiệm có nhiều mức tuổi; đồ cho trẻ lớn thường có mảnh nhỏ nguy hiểm cho trẻ dưới 3 tuổi.', 'Store toys target different ages; sets for older kids often have small parts unsafe for under-3s.') },
              { text: q('Chưa đủ thông tin an toàn: cất lên cao và nhờ bố mẹ kiểm tra trước', 'Not enough safety info: keep it high and ask parents to check first'), correct: true,
                feedback: q('Chính xác! Thiếu nhãn tuổi và có nhiều mảnh rời thì chưa đưa em chơi, hãy nhờ người lớn kiểm tra kĩ.', 'Exact! Without an age label and with loose pieces, hold it back until parents check it.') },
              { text: q('Vứt cả hộp đồ chơi đi ngay mà không cần hỏi ý kiến bố mẹ', 'Throw the whole toy box in the trash without asking parents'),
                feedback: q('Không cần vứt vội! Có thể cất cao nhờ bố mẹ kiểm tra xem món nào hợp tuổi hoặc để dành khi em lớn.', 'No need to bin it! Store it high for parents to check or save for when your sibling is older.') }
            ],
            explain: q('Khi nhãn độ tuổi bị rách và chưa rõ cỡ mảnh rời, đó là chưa đủ thông tin — hãy cất cao và hỏi người lớn.', 'A missing age label with loose pieces means not enough info—store it high and ask an adult.') }
        ],
        mission: q('**Kiểm tra an toàn trong nhà (cùng bố mẹ):**\n1. Nếu nhà có em dưới 3 tuổi: cùng bố mẹ rà đồ chơi nhỏ, cúc áo, pin cúc và cất lên cao ngoài tầm tay em.\n2. Nếu nhà có ông bà: cùng kiểm tra hành lang, nhà tắm xem có chỗ nào trơn ướt, thiếu đèn hay vướng dây điện để dọn gọn.\n3. Nhớ hai số khẩn cấp: **115** (cấp cứu y tế) và **112** (tổng đài chung miễn phí).',
          '**Home safety check (with a parent):**\n1. With a child under 3: check for small toys, buttons or coin batteries and store them high out of reach.\n2. With grandparents: check hallways and bathrooms for wet spots, dim lights or loose cords and clear them.\n3. Remember emergency lines: **115** (medical) and **112** (free national emergency).')
      },

      review: {
        cards: [
          { id: 's5ls-r1', front: q('Con người có bốn giai đoạn phát triển chính nào?', 'What are the four main stages of human development?'),
            back: q('Tuổi ấu thơ (0–9 tuổi), tuổi vị thành niên (10–19 tuổi), tuổi trưởng thành (20–59 tuổi) và tuổi già (từ đủ 60 tuổi).', 'Childhood (0–9), adolescence (10–19), adulthood (20–59), and older adulthood (60+).') },
          { id: 's5ls-r2', front: q('Ống thử đồ nhỏ đường kính 31,7 mm dùng để làm gì?', 'What is the 31.7 mm small-parts test cylinder used for?'),
            back: q('Kiểm tra đồ chơi cho trẻ dưới 3 tuổi (36 tháng): vật nào lọt vào ống đều có nguy cơ gây hóc, phải cất khỏi tầm tay em.', 'To test toys for under-3s (36 months): any part that fits inside is a choking hazard and must be kept away.') },
          { id: 's5ls-r3', front: q('Vì sao cần cắt nhỏ quả nho theo chiều dọc cho em dưới 3 tuổi?', 'Why should grapes be cut lengthwise for children under 3?'),
            back: q('Vì quả nho nguyên tròn, trơn, dễ mắc vào đường thở gây hóc; hạt lạc nguyên cũng cần tránh cho trẻ nhỏ.', 'Whole grapes are round and slippery and can block a small airway; whole nuts should also be avoided.') },
          { id: 's5ls-r4', front: q('Con giúp ông bà phòng tránh té ngã trong nhà bằng cách nào?', 'How can you help grandparents prevent falls at home?'),
            back: q('Giữ nhà đủ sáng ban đêm, lau khô sàn ướt, dọn gọn dây điện và đồ chơi trên lối đi.', 'Keep lights bright at night, wipe wet floors dry, and clear cords and toys from walkways.') },
          { id: 's5ls-r5', front: q('Nếu em bị hóc hoặc ông bà bị ngã, con cần làm gì?', 'What should you do if a toddler chokes or a grandparent falls?'),
            back: q('Gọi người lớn ngay và gọi 115 hoặc 112; không tự móc họng em và không tự kéo ông bà dậy.', 'Call an adult right away and dial 115 or 112; never reach into a throat or pull an elder up alone.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
