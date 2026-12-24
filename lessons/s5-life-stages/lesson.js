/* s5-life-stages — Em bé và ông bà cần con giúp khác nhau thế nào? (Khoa học 5 · CT GDPT 2018).
 * Original text and SVG drawings for Hiểu Tận Gốc.
 * Nguồn an toàn và mốc tuổi (đọc 24/12/2026):
 * - Hạt nguyên không cho trẻ dưới 5 tuổi: https://www.nhs.uk/baby/weaning-and-feeding/foods-to-avoid-giving-babies-and-young-children/
 *   (AAP: tránh hạt, nho nguyên quả, kẹo cứng tới 4 tuổi trở lên; bài dùng một mốc chặt hơn là dưới 5 tuổi: https://www.healthychildren.org/English/health-issues/injuries-emergencies/Pages/Choking-Prevention.aspx)
 * - Bị hóc, không móc họng mò mẫm: https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking/
 * - Pin cúc áo, không gây nôn, không cho ăn uống, pin hết điện vẫn nguy hiểm: https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/button-batteries-using-them-safely/ ; https://www.poison.org/battery/guideline
 * - Té ngã, không tự đỡ dậy, giữ ấm: https://www.nhs.uk/conditions/falls/
 * - Ống thử chi tiết nhỏ, trẻ dưới 3 tuổi: https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Small-Parts-for-Toys-and-Childrens-Products
 * - Mốc 10–19 tuổi theo WHO: https://www.who.int/health-topics/adolescent-health ; từ đủ 60 tuổi theo Luật Người cao tuổi 2009; 0–9 và 20–59 là phần còn lại do bài tự chia.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var D = KL.widgets['s5-life-stages/family-care'].model.draw;
  var rc = D.rc, ci = D.ci, el = D.el, pa = D.pa, person = D.person;

  var INK = '#1e293b', MUTED = '#475569', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#c2410c', RED = '#b91c1c', PURPLE = '#6d28d9', WOOD = '#78350f';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, anchor) { return { size: 23, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }; }

  /* Hook: whole grapes, nothing about what to do with them */
  var figHook = card(
    person(88, 204, 1.55, '#0ea5e9', 'be') +
    [[222, 122], [250, 118], [278, 122], [236, 102], [264, 102], [250, 84]].map(function (p) { return ci(p[0], p[1], 15, '#7c3aed', '#4c1d95', 2) + ci(p[0] - 5, p[1] - 5, 3, '#ddd6fe'); }).join('') +
    pa('M184 130H316Q306 178 250 178Q194 178 184 130Z', '#e2e8f0', MUTED, 3.5) + pa('M250 70Q254 58 266 56', 'none', '#3f6212', 4) + rc(160, 178, 220, 8, '#92400e', null, 3) +
    T(88, 232, 'Em 2 tuổi', 'Age 2', lbl(BLUE)) + T(270, 220, 'Nho nguyên quả', 'Whole grapes', lbl(PURPLE)), 270);

  function stageRow(y, color, bg, kind, k, vi, en, ageVi, ageEn) {
    return rc(12, y, 376, 82, bg, color) + person(46, y + 76, k, color, kind) + T(82, y + 34, vi, en, lbl(color, 'start')) + T(316, y + 34, ageVi, ageEn, lbl(INK));
  }
  var picFourStages = card(
    stageRow(10, BLUE, '#e0f2fe', 'be', 0.6, 'Ấu thơ', 'Childhood', '0–9 tuổi', 'ages 0–9') +
    stageRow(98, PURPLE, '#f3e8ff', 'teen', 0.68, 'Vị thành niên', 'Adolescence', '10–19 tuổi', 'ages 10–19') +
    stageRow(186, GREEN, '#dcfce7', 'lon', 0.72, 'Trưởng thành', 'Adulthood', '20–59 tuổi', 'ages 20–59') +
    stageRow(274, AMBER, '#fef3c7', 'gia', 0.74, 'Tuổi già', 'Older age', 'từ 60 tuổi', 'age 60 and up'), 366);

  var picTubeRule = card(
    T(92, 46, 'Ống 31,7 mm', '31.7 mm tube', lbl(BLUE)) + D.tube(92, 204, 106) + D.thing('button', 92, 180) +
    pa('M172 34H384V150H172L158 92Z', '#fef9c3', '#a16207', 2.5) +
    T(276, 68, 'Không dành cho', 'Not for children', lbl(RED)) + T(276, 118, 'trẻ dưới 3 tuổi', 'under 3 years', lbl(RED)) +
    T(276, 186, 'Cất xa em nhỏ', 'Keep out of reach', lbl(INK)), 226);

  /** A quarter of a grape cut lengthwise: skin on the outside, pale flesh on the cut side */
  function quarterGrape(x, y) { return pa('M' + (x - 19) + ' ' + (y - 8) + 'Q' + x + ' ' + (y + 24) + ' ' + (x + 19) + ' ' + (y - 8) + 'Q' + x + ' ' + (y - 14) + ' ' + (x - 19) + ' ' + (y - 8) + 'Z', '#d9f99d', '#a3b18a', 1.5) + pa('M' + (x - 19) + ' ' + (y - 8) + 'Q' + x + ' ' + (y + 24) + ' ' + (x + 19) + ' ' + (y - 8), 'none', '#6d28d9', 4.5); }
  function peanut(x, y) { return pa('M' + (x - 15) + ' ' + y + 'C' + (x - 15) + ' ' + (y - 12) + ' ' + (x + 6) + ' ' + (y - 12) + ' ' + (x + 17) + ' ' + y + 'C' + (x + 6) + ' ' + (y + 12) + ' ' + (x - 15) + ' ' + (y + 12) + ' ' + (x - 15) + ' ' + y + 'Z', '#c0623f', '#7c2d12', 2) + pa('M' + (x - 8) + ' ' + (y - 4) + 'Q' + (x - 2) + ' ' + (y - 7) + ' ' + (x + 5) + ' ' + (y - 4), 'none', '#f2b79f', 2); }
  function candy(x, y, color) { return pa('M' + (x - 14) + ' ' + y + 'L' + (x - 28) + ' ' + (y - 10) + 'V' + (y + 10) + 'ZM' + (x + 14) + ' ' + y + 'L' + (x + 28) + ' ' + (y - 10) + 'V' + (y + 10) + 'Z', color, INK, 2) + ci(x, y, 14, color, INK, 2); }
  var picFoodBaby = card(
    rc(10, 10, 184, 176, '#ecfdf5', GREEN) + rc(206, 10, 184, 176, '#fef2f2', RED) +
    el(102, 82, 74, 10, '#e2e8f0', MUTED, 2) + [[78, 44], [126, 44], [54, 70], [102, 70], [150, 70]].map(function (p) { return quarterGrape(p[0], p[1]); }).join('') +
    peanut(240, 40) + peanut(268, 62) + peanut(236, 80) + candy(340, 42, '#f472b6') + candy(338, 78, '#fb923c') +
    T(102, 118, 'Nho: cắt nhỏ', 'Grapes: cut up', lbl(GREEN)) + pa('M92 166L100 174L114 156', 'none', GREEN, 5) +
    T(298, 118, 'Hạt, kẹo cứng', 'Nuts, hard sweets', lbl(RED)) + pa('M289 157L307 175M307 157L289 175', 'none', RED, 5), 196);

  var picTeen = card(
    rc(10, 10, 380, 150, '#f5f3ff', PURPLE) + person(66, 150, 1.3, PURPLE, 'teen') +
    pa('M142 96V60M142 86H232V96M142 74H232V86', 'none', WOOD, 5) + rc(150, 62, 30, 12, '#fff', MUTED, 5, 2) + pa('M214 28a13 13 0 1 0 14 18a11 11 0 0 1 -14 -18Z', '#fbbf24') +
    pa('M282 70H366Q362 98 324 98Q286 98 282 70Z', '#fff', MUTED, 3) + pa('M290 70Q304 46 324 52Q346 44 358 70Z', '#f8fafc', MUTED, 2) + ci(338, 60, 7, '#22c55e') + ci(310, 60, 6, '#f97316') +
    T(186, 126, 'Ngủ đủ', 'Sleep well', lbl(PURPLE)) + T(324, 126, 'Ăn đủ', 'Eat well', lbl(GREEN)), 170);

  var picElder = card(
    rc(10, 10, 380, 158, '#fffbeb', AMBER) + pa('M200 10V26', 'none', MUTED, 3) + pa('M176 44Q200 16 224 44Z', '#fde047', '#a16207', 3) + pa('M168 60L156 72M200 62V78M232 60L244 72', 'none', '#eab308', 4) +
    person(126, 160, 1.2, AMBER, 'gia') + person(270, 160, 1.05, BLUE, 'teen') + pa('M214 90q-8 8 0 16M202 84q-13 14 0 28', 'none', '#1d4ed8', 4) + pa('M14 164H386', 'none', WOOD, 5) +
    T(104, 198, 'Sáng, khô, gọn', 'Bright, dry, clear', lbl(AMBER)) + T(296, 198, 'Nói chậm, rõ', 'Speak clearly', lbl(BLUE)), 238);

  function lifeLine(y, k) {
    return person(56, y, k * 1.05, BLUE, 'be') + arrow(86, y - 40, 122, y - 40, MUTED) + person(152, y, k * 0.9, PURPLE, 'teen') + arrow(182, y - 40, 218, y - 40, MUTED) +
      person(248, y, k, GREEN, 'lon') + arrow(278, y - 40, 314, y - 40, MUTED) + person(344, y, k * 0.95, AMBER, 'gia');
  }
  var picConnect = card(
    rc(14, 14, 372, 142, '#ecfdf5', GREEN) + ci(64, 66, 8, '#92400e') + arrow(82, 66, 114, 66, MUTED) +
    pa('M140 76V54Q152 44 156 56Q148 64 140 62', '#65a30d', '#3f6212', 2.5) + arrow(168, 66, 200, 66, MUTED) +
    ci(228, 54, 11, '#f9a8d4', '#be185d', 2) + pa('M228 65V82', 'none', '#3f6212', 3) + arrow(252, 66, 284, 66, MUTED) + ci(318, 64, 13, '#fde68a', '#ea580c', 2.5) +
    T(200, 124, 'Cây lớn lên qua từng chặng', 'Plants grow step by step', lbl(GREEN)) +
    rc(14, 170, 372, 162, '#eff6ff', BLUE) + lifeLine(272, 0.88) + T(200, 300, 'Con người có 4 giai đoạn', 'Humans have 4 life stages', lbl(BLUE)), 346);

  function helpColumn(x, color, vi, en, lines) {
    return rc(x - 92, 114, 184, 268, '#ffffff', color) + T(x, 144, vi, en, lbl(color)) +
      lines.map(function (r, i) { return T(x, 196 + i * 50, r[0], r[1], lbl(r[2] || INK)); }).join('');
  }
  var figSummary = card(
    lifeLine(100, 0.95) +
    helpColumn(104, BLUE, 'Giúp em nhỏ', 'Help toddlers', [['Nho cắt nhỏ', 'Cut grapes up'], ['Pin: cất kín', 'Lock up batteries'], ['Đồ nhỏ: để xa', 'Small items away'], ['Hóc: gọi 115', 'Choking: call 115', RED]]) +
    helpColumn(296, AMBER, 'Giúp ông bà', 'Help elders', [['Đèn đủ sáng', 'Bright lights'], ['Sàn khô, gọn', 'Dry, clear floor'], ['Nói chậm, rõ', 'Speak clearly'], ['Ngã: gọi 115', 'Fall: call 115', RED]]), 394);

  KL.registerLesson({
    id: 's5-life-stages',
    version: 2,
    minutes: 25,
    summary: q('Em bé 2 tuổi và ông bà ngoài 70 tuổi cần con giúp khác nhau thế nào? Cùng tìm hiểu bốn giai đoạn của con người.',
      'How do a 2-year-old and a 70-year-old grandparent need different help? Explore the four stages of human life.'),

    terms: [
      { vi: 'tuổi ấu thơ', en: 'childhood', note: q('trong bài này là từ mới sinh đến 9 tuổi; em nhỏ hay cho đồ vào miệng', 'in this lesson, birth to age 9; small children often put objects in their mouths') },
      { vi: 'tuổi vị thành niên', en: 'adolescence', note: q('từ 10 đến 19 tuổi (WHO); cơ thể lớn nhanh, cảm xúc hay thay đổi', 'ages 10 to 19 (WHO); rapid growth and changing feelings') },
      { vi: 'tuổi trưởng thành', en: 'adulthood', note: q('trong bài này là từ 20 đến 59 tuổi; cơ thể hoàn thiện, đảm nhận việc gia đình và xã hội', 'in this lesson, ages 20 to 59; full maturity, caring for family and work') },
      { vi: 'tuổi già (người cao tuổi)', en: 'older adulthood', note: q('từ đủ 60 tuổi trở lên (Luật Người cao tuổi 2009); nhiều người vẫn khoẻ mạnh nhưng mắt, tai có thể kém dần và cần phòng ngã', 'age 60 and up (Vietnam 2009 Law); many stay active, though sight or hearing may weaken and fall safety matters') },
      { vi: 'ống thử đồ nhỏ (31,7 mm)', en: 'small-parts cylinder (31.7 mm)', note: q('ống dùng để thử đồ chơi cho trẻ dưới 3 tuổi; vật lọt ống dễ gây hóc', 'tube used to test toys for children under 3; items that fit can cause choking') }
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
        figure: { svg: figHook, alt: q('Em 2 tuổi đứng cạnh một bát nho nguyên quả.', 'A 2-year-old next to a bowl of whole grapes.') },
        prompt: q('Con nên làm gì trước khi đưa nho cho em bé 2 tuổi?', 'What should you do before giving grapes to a 2-year-old?'),
        options: [
          { text: q('Đưa cả quả vì nho rất mềm và dễ nhai', 'Give whole grapes as they are soft') },
          { text: q('Chỉ bóc vỏ ngoài rồi để nguyên quả cho em', 'Peel the skin and leave each grape whole') },
          { text: q('Nhờ người lớn cắt nhỏ quả nho theo dọc', 'Ask an adult to cut grapes lengthwise') }
        ],
        answer: 2,
        reveal: q('Quả nho tròn, trơn, vừa cỡ đường thở của em nhỏ nên dễ gây hóc. Với em dưới 5 tuổi, con nhờ người lớn cắt nhỏ quả nho theo chiều dọc.',
          'Whole grapes are round, slippery and about the size of a small child’s airway, so they can cause choking. For children under 5, ask an adult to cut them lengthwise into small pieces.')
      },

      explore: {
        intro: q('**Thẻ 1:** đoán xem từng món có lọt **ống thử 31,7 mm** không. **Thẻ 2:** xem nhà bà vào buổi tối, đoán chỗ nào dễ ngã. Chỉ lần đoán đầu được tính.',
          '**Tab 1:** predict whether each item fits the **31.7 mm tube**. **Tab 2:** look at Grandma’s house in the evening and predict where it is easy to fall. Only the first prediction counts.'),
        widget: 's5-life-stages/family-care',
        tasks: [
          { id: 'test-small', auto: true, text: q('Ở thẻ 1, đoán đúng ngay lần đầu một món nhỏ hơn 31,7 mm.', 'In tab 1, get an item under 31.7 mm right at the first try.') },
          { id: 'test-large', auto: true, text: q('Ở thẻ 1, đoán đúng ngay lần đầu một món to hơn 31,7 mm.', 'In tab 1, get an item over 31.7 mm right at the first try.') },
          { id: 'fix-home', auto: true, text: q('Ở thẻ 2, đoán đúng ngay lần đầu ít nhất 2 chỗ dễ ngã và 1 chỗ không sao.', 'In tab 2, get at least 2 spots with a fall risk and 1 fine spot right at the first try.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Trong bài này, đời người chia thành bốn giai đoạn. Mỗi người lớn sớm hay muộn một chút.',
            'In this lesson, life has four stages. Everyone grows a little earlier or later.') },
          { type: 'chain', title: q('Bốn giai đoạn và cách giữ an toàn cho em dưới 5 tuổi', 'Four life stages and keeping children under 5 safe'), items: [
            { svg: picFourStages, alt: q('Trong bài này có bốn giai đoạn: ấu thơ 0–9 tuổi, vị thành niên 10–19 tuổi, trưởng thành 20–59 tuổi, tuổi già từ 60 tuổi.', 'In this lesson there are four stages: childhood 0–9, adolescence 10–19, adulthood 20–59, older age from 60.'),
              text: q('Bốn giai đoạn: **ấu thơ**, **vị thành niên**, **trưởng thành**, **tuổi già**.', 'Four stages: **childhood**, **adolescence**, **adulthood**, **older age**.') },
            { svg: picTubeRule, alt: q('Một chiếc cúc áo nằm trong ống thử rộng 31,7 mm. Bên cạnh là nhãn đồ chơi ghi: không dành cho trẻ dưới 3 tuổi.', 'A shirt button inside the 31.7 mm test tube. Beside it a toy label: not for children under 3 years.'),
              text: q('Đồ lọt **ống 31,7 mm** hoặc có **nhãn này**: cất xa em nhỏ.', 'Items that fit the **31.7 mm tube** or have **this label**: keep away.') },
            { svg: picFoodBaby, alt: q('Bên trái: nho cắt dọc thành miếng nhỏ. Bên phải: hạt nguyên và kẹo cứng, có dấu gạch chéo.', 'Left: grapes cut lengthwise into small pieces. Right: whole nuts and hard sweets with a cross.'),
              text: q('Nho, cà chua bi: cắt nhỏ. Hạt nguyên, kẹo cứng: không cho.', 'Grapes, cherry tomatoes: cut small. Whole nuts, hard sweets: none.') }
          ] },
          { type: 'check', question: { id: 's5ls-c1', type: 'mcq', kind: 'explain',
            prompt: q('Em 2 tuổi có thể vừa nuốt một viên pin cúc áo, nhưng em vẫn chơi vui. Con làm gì?', 'A 2-year-old may have just swallowed a button battery but is still playing happily. What do you do?'),
            options: [
              { text: q('Báo người lớn ngay để đưa em đi cấp cứu', 'Tell an adult at once to get emergency help'), correct: true,
                feedback: q('Đúng rồi. Báo ngay, dù chỉ nghi ngờ và em chưa kêu đau. Người lớn gọi 115 hoặc đưa em tới bệnh viện.', 'Right. Tell them at once, even if you are not sure and nothing hurts yet. The adult calls 115 or goes to hospital.') },
              { text: q('Chờ xem, khi nào em kêu đau rồi mới báo', 'Wait and speak up only if it starts to hurt'),
                feedback: q('Em chưa kêu đau không có nghĩa là không sao. Pin vẫn có thể gây hại bên trong.', 'No pain yet does not mean all is well. The battery can still do harm inside.') },
              { text: q('Yên tâm chơi tiếp nếu đó là pin cũ, hết điện', 'Relax if it was an old, flat battery anyway'),
                feedback: q('Pin hết điện vẫn có thể gây hại bên trong cơ thể, giống như pin mới.', 'A flat battery can still do harm inside the body, just like a new one.') }
            ],
            explain: q('Nghi em nuốt pin: báo người lớn ngay, gọi 115 hoặc tới bệnh viện, dù em chưa kêu đau. Không gây nôn, không tự cho ăn uống, làm theo lời nhân viên y tế. Pin mới hay pin cũ đều nguy hiểm, cất kín cả hai.', 'If a child may have swallowed a battery: tell an adult at once, call 115 or go to hospital, even if nothing hurts yet. Do not make the child sick or give food or drink on your own; follow medical staff. New and old batteries are both dangerous, so lock both away.') } },
          { type: 'chain', title: q('Tuổi vị thành niên và chăm sóc ông bà tuổi già', 'Adolescence and caring for older grandparents'), items: [
            { svg: picTeen, alt: q('Một bạn tuổi vị thành niên, bên cạnh là giường ngủ và bát cơm: ngủ đủ, ăn đủ.', 'A teenager beside a bed and a bowl of food: sleep well, eat well.'),
              text: q('Tuổi vị thành niên (10–19): lớn nhanh, cần ngủ đủ, ăn đủ.', 'Adolescence (10–19): fast growth; get enough sleep and food.') },
            { svg: picElder, alt: q('Dưới ngọn đèn sáng, trên sàn khô và gọn, một bạn đứng trước mặt bà để nói chậm và rõ.', 'Under a bright lamp, on a dry and clear floor, a child faces Grandma and speaks slowly and clearly.'),
              text: q('Tuổi già có thể giảm thị lực, thính lực: giữ sàn khô, nói rõ.', 'In older age, sight or hearing may dip: keep floors dry, speak clearly.') }
          ] },
          { type: 'check', question: { id: 's5ls-c2', type: 'mcq', kind: 'find-error',
            prompt: q('Bo đưa hạt lạc nguyên cho em 2 tuổi vì “em mọc răng rồi”. Bo nhầm ở đâu?', 'Bo gives whole peanuts to a 2-year-old because “they have teeth now”. What is Bo’s mistake?'),
            options: [
              { text: q('Có răng rồi nhưng em vẫn rất dễ bị hóc', 'Even with teeth, a toddler can easily choke'), correct: true,
                feedback: q('Đúng rồi. Em nhỏ chưa nhai nhỏ được hạt cứng. Trẻ dưới 5 tuổi không ăn hạt nguyên.', 'Right. Toddlers cannot chew hard nuts well. No whole nuts for children under 5.') },
              { text: q('Chỉ cần dặn em nhai thật kĩ là ăn được', 'Bo only had to say: chew it very well'),
                feedback: q('Em 2 tuổi chưa nhớ lời dặn lúc đang ăn, và chưa nhai nhỏ được hạt cứng.', 'A 2-year-old will not remember that while eating, and cannot chew hard nuts well.') },
              { text: q('Chỉ cần bóc sạch vỏ lụa là em ăn được', 'Bo only had to rub off the thin red skin'),
                feedback: q('Bóc vỏ rồi, hạt vẫn tròn, vẫn cứng.', 'Without the skin the nut is still round and hard.') }
            ],
            explain: q('Hạt nguyên tròn và cứng, dễ chặn đường thở của em dưới 5 tuổi. Người lớn có thể xay nhuyễn hạt cho em ăn.', 'Whole nuts are round and hard and can block the airway of a child under 5. An adult can grind them finely instead.') } },
          { type: 'callout', kind: 'tip', text: q('**Tuổi vị thành niên (10–19):** lớn nhanh, cảm xúc hay đổi là bình thường. Hãy ngủ đủ, ăn đủ và hỏi người lớn tin cậy.',
            '**Adolescence (ages 10–19):** rapid growth and shifting feelings are normal. Get enough sleep, eat well, and ask trusted adults when unsure.') },
          { type: 'callout', kind: 'warning', text: q('Sàn nhà tắm ướt rất trơn; lau khô ngay khi thấy nước đọng để mọi người, nhất là ông bà, không bị trượt ngã.',
            'Wet bathroom floors are slippery; wipe puddles dry at once so everyone, especially grandparents, avoids slipping.') }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Hàng trên là người ở bốn giai đoạn. Cột trái, giúp em nhỏ: nho cắt nhỏ, pin cất kín, đồ nhỏ để xa, bị hóc thì gọi 115. Cột phải, giúp ông bà: đèn đủ sáng, sàn khô gọn, nói chậm và rõ, bị ngã thì gọi 115.', 'Top row: people at the four stages. Left column, helping toddlers: grapes cut up, batteries locked up, small items away, choking means call 115. Right column, helping elders: bright lights, a dry clear floor, clear speech, a fall means call 115.'),
          caption: q('Em bị hóc, nghi nuốt pin (mới hay cũ), hoặc ông bà ngã đau: báo người lớn ngay, gọi 115. Không móc họng, không gây nôn, không tự cho ăn uống, không kéo ông bà dậy.', 'A child is choking or may have swallowed a battery (new or old), or a grandparent has a painful fall: tell an adult at once, call 115. Do not poke in the throat, make the child sick, give food or drink on your own, or pull a grandparent up.') },
        keyPoints: [
          { svg: picFourStages, alt: q('Bốn giai đoạn phát triển chính của con người.', 'The four main stages of human development.'),
            text: q('Bốn giai đoạn phát triển của người.', 'Four main human life stages.') },
          { svg: picTubeRule, alt: q('Ống thử 31,7 mm có chiếc cúc áo bên trong và một nhãn đồ chơi.', 'The 31.7 mm test tube with a shirt button inside, and a toy label.'),
            text: q('Đồ lọt ống 31,7 mm: cất ngay.', 'Fits 31.7 mm tube: keep away.') },
          { svg: picFoodBaby, alt: q('Nho cắt nhỏ; hạt nguyên và kẹo cứng có dấu gạch chéo.', 'Grapes cut small; whole nuts and hard sweets with a cross.'),
            text: q('Nho cắt nhỏ; hạt, kẹo cứng thì tránh.', 'Cut grapes small; avoid nuts and hard sweets.') },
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
            prompt: q('Xếp bốn giai đoạn phát triển của con người từ sớm đến muộn.', 'Put the four stages of human life in order, from earliest to latest.'),
            items: [
              { text: q('Tuổi ấu thơ', 'Childhood') },
              { text: q('Tuổi vị thành niên', 'Adolescence') },
              { text: q('Tuổi trưởng thành', 'Adulthood') },
              { text: q('Tuổi già', 'Older age') }
            ],
            wrongFeedback: q('Con nghĩ xem lúc mới sinh ra mình ở giai đoạn nào, rồi đi tiếp.', 'Think which stage you are in when you are born, then go on from there.'),
            explain: q('Con người đi qua tuổi ấu thơ, vị thành niên, trưởng thành rồi tuổi già. Mỗi người lớn sớm hay muộn một chút là bình thường.', 'People go through childhood, adolescence, adulthood and then older age. Growing a little earlier or later is normal.') },

          { id: 's5ls-p2', type: 'classify', kind: 'explain',
            prompt: q('Xếp từng đặc điểm vào đúng giai đoạn phát triển của con người.', 'Match each trait to the right stage of human life.'),
            buckets: [
              { id: 'child', label: q('Ấu thơ', 'Childhood') },
              { id: 'teen',  label: q('Vị thành niên', 'Adolescence') },
              { id: 'adult', label: q('Trưởng thành', 'Adulthood') },
              { id: 'elder', label: q('Tuổi già', 'Older age') }
            ],
            items: [
              { text: q('Hay cho đồ vào miệng để khám phá', 'Often puts things in the mouth to explore'), bucket: 'child', feedback: q('Đây là đặc điểm nổi bật của trẻ nhỏ trong tuổi ấu thơ.', 'This is a key trait of toddlers in childhood.') },
              { text: q('Tập nói, tập đi, thay răng sữa', 'Walks, talks, sheds baby teeth'), bucket: 'child', feedback: q('Các mốc này diễn ra trong tuổi ấu thơ.', 'These milestones happen during childhood.') },
              { text: q('Lớn nhanh, cảm xúc hay đổi', 'Fast growth, shifting feelings'), bucket: 'teen', feedback: q('Đây là điều nhiều bạn trải qua ở tuổi vị thành niên.', 'Many people go through this in adolescence.') },
              { text: q('Hoàn thiện cơ thể, chăm lo gia đình', 'Mature body, caring for family'), bucket: 'adult', feedback: q('Đây là vai trò chính của người ở tuổi trưởng thành.', 'This is typical of adulthood.') },
              { text: q('Nhiều người nghe kém hơn, cần nhà sáng', 'Many hear less well, need bright rooms'), bucket: 'elder', feedback: q('Nhiều người cao tuổi vẫn khoẻ mạnh nhưng cần nhà đủ sáng và sàn khô để phòng ngã.', 'Many older adults stay active yet benefit from bright lights and dry floors.') },
              { text: q('Từ đủ 60 tuổi theo Luật 2009', 'Age 60+ under Vietnam’s 2009 Law'), bucket: 'elder', feedback: q('Điều 2 Luật Người cao tuổi 2009 quy định mốc từ đủ 60 tuổi.', 'Article 2 of Vietnam’s 2009 Law sets older adulthood at age 60+.') }
            ],
            explain: q('Nhận đúng đặc điểm từng giai đoạn giúp con hiểu và giúp đỡ người thân phù hợp.', 'Knowing each stage’s traits helps you support family members appropriately.') },

          { id: 's5ls-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Em Na được 2 tuổi rưỡi, hộp xếp hình ghi “không dành cho trẻ dưới 36 tháng”. Con nên làm gì?',
              'Little Na is 2.5 years old and a block set says “not for children under 36 months.” What should you do?'),
            options: [
              { text: q('Cất đi vì 30 tháng vẫn dưới 36 tháng', 'Store it: 30 months is under 36 months'), correct: true,
                feedback: q('Chính xác! 2 năm = 24 tháng, thêm nửa năm là 6 tháng → 30 tháng < 36 tháng, chưa an toàn cho em Na.', 'Exact! 2 years = 24 months plus 6 = 30 months < 36 months, so not safe for Na yet.') },
              { text: q('Đưa em chơi vì em đã hơn 2 tuổi rồi', 'Let her play since she is over age 2'),
                feedback: q('Hơn 2 tuổi chưa chắc đã đủ 36 tháng. Con đổi tuổi của em ra tháng nhé.', 'Being over 2 does not mean 36 months. Change the age into months.') },
              { text: q('Đưa em chơi vì nhãn tuổi chỉ để tham khảo', 'Let her play as age labels are just a guide'),
                feedback: q('Nhãn này là lời cảnh báo: đồ chơi có thể có mảnh nhỏ gây hóc.', 'This label is a warning: the toy may have small parts that can choke a child.') }
            ],
            explain: q('1 năm = 12 tháng, nên 2 tuổi rưỡi = 30 tháng < 36 tháng; cần cất hộp đồ chơi khỏi tầm tay em.', '1 year = 12 months, so 2.5 years = 30 months < 36 months; keep the set out of reach.') },

          { id: 's5ls-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Minh gọi vọng từ bếp, ông nội 72 tuổi ở phòng khách không trả lời. Minh nghĩ ông không muốn nói chuyện. Minh nhầm ở đâu?', 'Minh calls from the kitchen, but Grandpa, 72, does not answer from the living room. Minh thinks Grandpa does not want to talk. What is wrong?'),
            options: [
              { text: q('Ông có thể chưa nghe thấy; Minh nên lại gần', 'Grandpa may not have heard; Minh could go closer'), correct: true,
                feedback: q('Đúng rồi. Lại gần, đứng trước mặt ông, nói chậm và rõ thì ông dễ nghe hơn.', 'Yes. Going up to Grandpa, facing him and speaking slowly and clearly makes it easier to hear.') },
              { text: q('Ông đã nghe rõ, chắc ông đang giận Minh thôi', 'Grandpa heard well and must be cross with Minh'),
                feedback: q('Chưa biết ông có nghe rõ hay không thì chưa thể đoán ông giận.', 'We do not know how well Grandpa heard, so we cannot guess at being cross.') },
              { text: q('Minh gọi chưa đủ to; đứng xa thì cứ hét lên', 'Minh was too quiet; from far away, just shout'),
                feedback: q('Ở phòng khác, tiếng hét to vẫn khó nghe rõ từng lời. Con nghĩ cách khác.', 'From another room even a shout is hard to make out. Think of another way.') }
            ],
            explain: q('Khi lớn tuổi, nhiều người nghe kém dần, nhất là khi có người gọi từ xa. Ông không trả lời không có nghĩa là ông không muốn nói chuyện.', 'As they get older many people hear less well, above all when called from far off. No answer does not mean Grandpa does not want to talk.') }
        ]
      },

      apply: {
        intro: q('Con dùng kiến thức bốn giai đoạn phát triển để xử lí bốn tình huống chăm sóc người thân nhé.',
          'Use what you know about human life stages to handle four family-care situations safely.'),
        questions: [
          { id: 's5ls-a1', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: q('Trên là cây lớn lên từ hạt đến cây con, ra hoa, tạo quả; dưới là con người qua bốn giai đoạn từ nhỏ đến lớn.', 'Top shows a plant growing from seed to sprout, flower and fruit; bottom shows humans through four life stages.') },
            prompt: q('Nhiều cây non cần che nắng, cây lớn thì không. Trong nhà con, việc nào giống như vậy?', 'Many seedlings need shade, but grown trees do not. What at home is like that?'),
            options: [
              { text: q('Nho cắt nhỏ cho em, còn con ăn được nguyên quả', 'Grapes cut up for a toddler, but whole for you'), correct: true,
                feedback: q('Chuẩn rồi. Cùng một thứ, mỗi giai đoạn cần cách chăm sóc khác nhau.', 'Right. The same thing needs different care at different stages.') },
              { text: q('Cả nhà cùng đeo khẩu trang khi ra đường nhiều bụi', 'The whole family wears masks on a dusty road'),
                feedback: q('Việc này ai cũng làm giống nhau, không khác theo tuổi.', 'Everyone does this the same way; age makes no difference.') },
              { text: q('Con và em mỗi người thích một màu áo khác nhau', 'You and a toddler like different shirt colours'),
                feedback: q('Đây là sở thích, không phải nhu cầu theo giai đoạn lớn lên.', 'That is a matter of taste, not a need of a growing stage.') }
            ],
            explain: q('Cây và người đều lớn lên qua từng giai đoạn, và mỗi giai đoạn cần được chăm sóc theo cách riêng.', 'Plants and people both grow through stages, and each stage needs its own kind of care.') },

          { id: 's5ls-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử một viên xúc xắc nhựa cạnh 32,0 mm, chỉ lớn hơn đường kính ống thử 31,7 mm đúng 0,3 mm. Nhà có em 2 tuổi, con chọn cách nào?',
              'Suppose a plastic die is 32.0 mm wide, only 0.3 mm wider than the 31.7 mm test tube. With a 2-year-old at home, what do you choose?'),
            options: [
              { text: q('Để em chơi vì 32,0 mm lớn hơn 31,7 mm', 'Let them play as 32.0 mm beats 31.7 mm'),
                feedback: q('Hai số chỉ chênh nhau 0,3 mm. Đo bằng tay rất dễ lệch chừng ấy.', 'They are only 0.3 mm apart. Measuring by hand can easily be off by that much.') },
              { text: q('Cất khỏi tầm em vì hai số quá sát nhau', 'Store it away since sizes are too close'), correct: true,
                feedback: q('Rất thông minh! Khi kích thước sát mốc 31,7 mm (chênh chưa tới 1 mm), luôn chọn phía an toàn là cất đi.', 'Very smart! When a size sits within 1 mm of 31.7 mm, always choose the safe side and put it away.') },
              { text: q('Đưa em chơi rồi dặn em không ngậm vào miệng', 'Give it and remind the toddler not to chew'),
                feedback: q('Trẻ 2 tuổi chưa nhớ được lời dặn suốt lúc chơi.', 'A 2-year-old cannot keep a warning in mind while playing.') }
            ],
            explain: q('Khi hai số đo sát mốc an toàn 31,7 mm (chênh 0,3 mm), luôn chọn phía an toàn là cất khỏi tầm em.', 'When a size is right on the 31.7 mm line (0.3 mm margin), pick the safe side and store it away.') },

          { id: 's5ls-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Bà ngoại 74 tuổi bị trượt ngã ở hành lang và kêu đau chân. Việc đầu tiên con cần làm là gì?',
              'Your 74-year-old grandma slips in the hallway and says her leg hurts. What should you do first?'),
            options: [
              { text: q('Kéo tay bà dậy ngay để bà vào giường nghỉ', 'Pull Grandma up at once so she can lie in bed'),
                feedback: q('Bà kêu đau chân, có thể đã bị thương. Kéo dậy có thể làm bà đau thêm.', 'Grandma’s leg hurts, so she may be injured. Pulling could make it hurt more.') },
              { text: q('Gọi người lớn và 115, để bà nằm yên tại chỗ', 'Call an adult and 115, and let her stay still'), correct: true,
                feedback: q('Đúng rồi. Con ở cạnh nói chuyện cho bà yên tâm, đắp thêm áo cho bà ấm.', 'Right. Stay beside Grandma, keep talking, and lay a coat over her for warmth.') },
              { text: q('Xoa dầu nóng lên chân rồi đỡ bà đứng dậy', 'Rub balm on her leg, then help her stand up'),
                feedback: q('Dầu nóng không chữa được chỗ bị thương bên trong. Đứng dậy khi đang đau có thể làm bà đau thêm.', 'Balm cannot mend an injury inside. Standing on a painful leg could make it hurt more.') }
            ],
            explain: q('Khi ông bà bị ngã đau, không tự kéo dậy; hãy gọi người lớn ngay và gọi cấp cứu y tế 115.', 'If a grandparent falls in pain, do not pull them up; call an adult right away and dial 115.') },

          { id: 's5ls-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Bác hàng xóm tặng hộp đồ chơi nhiều mảnh rời cho em 18 tháng, nhưng chỗ ghi độ tuổi trên vỏ hộp bị rách mất. Con làm gì?',
              'A neighbour gifts a multi-piece toy for your 18-month-old sibling, but the age label on the box is torn off. What do you do?'),
            options: [
              { text: q('Mở cho em chơi vì đồ mới đều an toàn', 'Open it since new store toys are safe'),
                feedback: q('Đồ chơi bán ở tiệm có nhiều mức tuổi; đồ cho trẻ lớn thường có mảnh nhỏ nguy hiểm cho em nhỏ.', 'Store toys target different ages; sets for older kids often have small parts unsafe for toddlers.') },
              { text: q('Cất lên cao, nhờ bố mẹ kiểm tra trước', 'Store it high and ask parents to check'), correct: true,
                feedback: q('Chính xác! Thiếu nhãn tuổi và có nhiều mảnh rời thì chưa đưa em chơi, hãy nhờ người lớn kiểm tra kĩ.', 'Exact! Without an age label and with loose pieces, hold it back until parents check it.') },
              { text: q('Tự chọn vài mảnh to đưa em chơi trước luôn', 'Pick out the biggest pieces for them myself'),
                feedback: q('Mảnh to vẫn có thể gãy, hoặc chỉ nhỉnh hơn ống thử một chút. Con chưa biết chắc được.', 'Big pieces can still break, or be only a little wider than the tube. You cannot be sure yet.') }
            ],
            explain: q('Khi nhãn độ tuổi bị rách và chưa rõ cỡ mảnh rời, đó là chưa đủ thông tin — hãy cất cao và hỏi người lớn.', 'A missing age label with loose pieces means not enough info—store it high and ask an adult.') }
        ],
        mission: q('**Kiểm tra an toàn trong nhà (cùng bố mẹ):**\n1. Nếu nhà có em dưới 5 tuổi: cùng bố mẹ tìm đồ chơi nhỏ, đồng xu, cúc áo, bóng bay chưa bơm, pin cúc áo mới và cũ, rồi cất kín, ngoài tầm tay em.\n2. Nếu nhà có ông bà: cùng kiểm tra hành lang, nhà tắm xem có chỗ nào trơn ướt, thiếu đèn hay vướng dây điện để dọn gọn.\n3. Nhớ số cấp cứu y tế **115**. Em bị hóc, nghi nuốt pin (mới hay cũ), hoặc ông bà ngã đau: báo người lớn ngay, gọi 115. Không móc họng, không gây nôn, không tự cho ăn uống, không kéo ông bà dậy.',
          '**Home safety check (with a parent):**\n1. With a child under 5: look for small toys, coins, buttons, uninflated balloons, new and old button batteries, and lock them away out of reach.\n2. With grandparents: check hallways and bathrooms for wet spots, dim lights or loose cords and clear them.\n3. Remember the medical emergency number **115**. A child is choking or may have swallowed a battery (new or old), or a grandparent has a painful fall: tell an adult at once, call 115. Do not poke in the throat, make the child sick, give food or drink on your own, or pull a grandparent up.')
      },

      review: {
        cards: [
          { id: 's5ls-r1', front: q('Trong bài này, đời người có bốn giai đoạn nào?', 'In this lesson, what are the four stages of human life?'),
            back: q('Tuổi ấu thơ (0–9 tuổi), tuổi vị thành niên (10–19 tuổi), tuổi trưởng thành (20–59 tuổi) và tuổi già (từ đủ 60 tuổi).', 'Childhood (0–9), adolescence (10–19), adulthood (20–59), and older adulthood (60+).') },
          { id: 's5ls-r2', front: q('Ống thử đồ nhỏ đường kính 31,7 mm dùng để làm gì?', 'What is the 31.7 mm small-parts test cylinder used for?'),
            back: q('Kiểm tra đồ chơi cho trẻ dưới 3 tuổi (36 tháng): vật lọt vào ống dễ gây hóc, phải cất xa em; vật không lọt vẫn cần kiểm tra độ an toàn khác.', 'To test toys for under-3s (36 months): parts that fit are choking hazards; larger items still need other safety checks.') },
          { id: 's5ls-r3', front: q('Em dưới 5 tuổi ăn nho, cà chua bi, hạt, kẹo cứng thế nào cho an toàn?', 'How can children under 5 stay safe with grapes, cherry tomatoes, nuts and hard sweets?'),
            back: q('Nho, cà chua bi thì người lớn cắt nhỏ; hạt nguyên, kẹo cứng thì không cho em nhỏ. Đồ tròn, trơn hoặc cứng dễ mắc vào đường thở gây hóc.', 'An adult cuts grapes and cherry tomatoes small; give no whole nuts or hard sweets. Round, slippery or hard foods can block a small airway.') },
          { id: 's5ls-r4', front: q('Con giúp ông bà phòng tránh té ngã trong nhà bằng cách nào?', 'How can you help grandparents prevent falls at home?'),
            back: q('Giữ nhà đủ sáng ban đêm, lau khô sàn ướt, cất đồ chơi khỏi lối đi, nhờ người lớn dọn dây điện.', 'Keep lights bright at night, wipe wet floors dry, put toys away, and ask an adult to move cords.') },
          { id: 's5ls-r5', front: q('Em bị hóc, nghi nuốt pin cúc áo, hoặc ông bà ngã đau: con làm gì?', 'A toddler is choking or may have swallowed a button battery, or a grandparent has a painful fall: what do you do?'),
            back: q('Báo người lớn ngay, gọi 115, dù em chưa kêu đau, dù là pin mới hay cũ. Không móc họng, không gây nôn, không tự cho ăn uống, không kéo ông bà dậy.', 'Tell an adult at once and call 115, even if the child feels no pain, whether the battery is new or old. Do not poke in the throat, make the child sick, give food or drink on your own, or pull a grandparent up.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
