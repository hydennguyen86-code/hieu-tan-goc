/* KHTN 8, Bài 8–9. The pH ruler shows the usual classroom range. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var RED = '#b91c1c', BLUE = '#1d4ed8', PURPLE = '#6d28d9', INK = '#1e293b', GREEN = '#0f766e', WATER = '#eef2f7', GREY = '#334155';
  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, fill, size) {
    return T(x, y, vi, en, { fill: fill || INK, size: size || 23, weight: 800 });
  }
  function rect(x, y, w, h, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + fill + '"/>';
  }
  function beaker(cx, top, bottom, half, level, water) {
    return '<path d="M' + (cx - half) + ',' + level + 'H' + (cx + half) + 'V' + bottom + 'H' + (cx - half) + 'Z" fill="' + water + '"/>' +
      '<path d="M' + (cx - half - 6) + ',' + top + 'H' + (cx - half) + 'V' + bottom + 'H' + (cx + half) + 'V' + top + 'H' + (cx + half + 6) + '" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
  }
  function litmus(fill, vi, en, ions) {
    return card(
      beaker(90, 56, 134, 40, 98, WATER) +
      rect(83, 16, 14, 64, PURPLE) +
      KL.svg.arrow(146, 94, 244, 94, INK) +
      label(195, 48, ions, ions, fill, 24) +
      beaker(306, 56, 134, 40, 98, WATER) +
      rect(299, 58, 14, 40, PURPLE) +
      rect(299, 98, 14, 24, fill) +
      label(200, 166, vi, en, fill, 23), 214);
  }
  function ruler(summary) {
    var s = '';
    for (var i = 0; i <= 14; i++) {
      s += '<rect data-ph="' + i + '" x="' + (20 + i * 24) + '" y="68" width="24" height="28" fill="' +
        (i < 7 ? RED : i > 7 ? BLUE : PURPLE) + '"/>';
    }
    return card(label(200, 32, 'Thang pH (25 °C)', 'pH scale (25 °C)', GREEN, 23) + s +
      label(32, 126, '0', '0', INK, 23) + label(200, 126, '7', '7', INK, 23) + label(368, 126, '14', '14', INK, 23) +
      label(84, 174, 'Acid', 'Acidic', RED, 23) + label(200, 174, 'Trung tính', 'Neutral', PURPLE, 23) +
      label(318, 174, 'Base', 'Basic', BLUE, 23) +
      (summary ? rect(45, 226, 113, 56, '#fee2e2') + rect(244, 226, 113, 56, '#dbeafe') +
        label(101, 258, 'H⁺', 'H⁺', RED, 24) + label(300, 258, 'OH⁻', 'OH⁻', BLUE, 24) +
        KL.svg.arrow(145, 294, 181, 320, RED) + KL.svg.arrow(256, 294, 219, 320, BLUE) +
        label(200, 346, 'H₂O', 'H₂O', GREEN, 26) : ''), summary ? 396 : 224);
  }
  var figAcid = { svg: litmus(RED, 'Quỳ chuyển đỏ', 'Litmus turns red', 'H⁺'),
    alt: q('Mẩu quỳ tím ở trên cốc dung dịch acid; sau khi nhúng, phần chạm nước chuyển đỏ. Phía trên mũi tên là ion H⁺.',
      'A purple litmus strip above a beaker of acid solution; once dipped, its wet end turns red. The H⁺ ion is above the arrow.'),
    text: q('Acid tan trong nước tạo ion H⁺. Dung dịch acid rõ rệt làm quỳ tím ngả đỏ.', 'Acids form H⁺ ions in water. A clearly acidic solution shifts purple litmus towards red.') };
  var figBase = { svg: litmus(BLUE, 'Quỳ chuyển xanh', 'Litmus turns blue', 'OH⁻'),
    alt: q('Mẩu quỳ tím ở trên cốc dung dịch base; sau khi nhúng, phần chạm nước chuyển xanh. Phía trên mũi tên là ion OH⁻.',
      'A purple litmus strip above a beaker of basic solution; once dipped, its wet end turns blue. The OH⁻ ion is above the arrow.'),
    text: q('Kiềm là base tan trong nước, làm dung dịch đổi quỳ tím ngả xanh.', 'An alkali is a water-soluble base that shifts purple litmus towards blue.') };
  var figScale = { svg: ruler(), alt: q('Thước pH từ 0 đến 14 ở 25 độ C. Bên trái 7 là acid, bên phải là base.',
    'A pH ruler from 0 to 14 at 25 °C. Values below 7 are acidic; values above 7 are basic.'),
    text: q('pH dưới 7 là acid, trên 7 là base. Ở nhiệt độ phòng (25 °C), pH 7 là trung tính.',
      'Below pH 7 is acidic; above 7 is basic. At room temperature (25 °C), pH 7 is neutral.') };
  var figNeutral = {
    svg: card(
      beaker(96, 36, 108, 36, 62, WATER) +
      label(96, 94, 'H⁺', 'H⁺', RED, 24) +
      label(200, 82, '+', '+', INK, 26) +
      beaker(304, 36, 108, 36, 62, WATER) +
      label(304, 94, 'OH⁻', 'OH⁻', BLUE, 24) +
      KL.svg.arrow(200, 114, 200, 152, GREEN) +
      label(200, 182, 'H₂O', 'H₂O', BLUE, 28), 232),
    alt: q('Hai cốc chứa ion H⁺ và OH⁻ gặp nhau tạo thành phân tử nước H₂O.', 'Two beakers with H⁺ and OH⁻ ions combining to form water H₂O.'),
    text: q('Khi acid và base phản ứng, ion H⁺ và OH⁻ kết hợp tạo nước.', 'When an acid and a base react, H⁺ and OH⁻ combine to form water.')
  };

  function mc(id, kind, prompt, correct, distractors, explain) {
    return {
      id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain,
      options: [{ text: correct, correct: true, feedback: explain }].concat(distractors.map(function (option) {
        return { text: option[0], feedback: option[1] };
      }))
    };
  }

  /* p-neutralise: HCl and NaOH in just the right amounts, then the water evaporates; what stays in the dish is "?". */
  var figNeutraliseQ = card(
    beaker(72, 40, 136, 52, 76, WATER) + label(72, 164, 'HCl + NaOH', 'HCl + NaOH', GREY, 21) +
    KL.svg.arrow(146, 96, 250, 96, '#64748b', 4) +
    label(200, 40, 'Nước bay', 'Water', '#0369a1') + label(200, 130, 'hơi hết', 'evaporates', '#0369a1') +
    '<path d="M268,104 Q316,144 364,104" fill="#f8fafc" stroke="#475569" stroke-width="3"/>' +
    '<path d="M288,114 Q316,92 344,114 Q316,126 288,114 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
    label(316, 82, '?', '?', RED, 30) + label(316, 164, 'Chất rắn', 'Solid left', GREY), 198);

  /* Ideas for the next two pictures: OpenSciEd Middle School Science v2.0 (CC BY-NC 4.0), added 12/12/2026, words and pictures our own;
   * situations changed on 24/12/2026. What-if: diluting an acid of pH 3. Apply: two unlabelled cups, litmus red in both. */
  var figDiluteQ = card(
    beaker(74, 96, 166, 42, 132, WATER) + label(74, 192, 'pH 3', 'pH 3', GREY) +
    KL.svg.arrow(130, 130, 184, 130, '#64748b', 4) +
    '<path d="M158,50 Q184,82 158,82 Q132,82 158,50 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
    T(182, 58, '+ rất nhiều nước', '+ lots of water', { fill: '#0369a1', size: 23, weight: 800, anchor: 'start' }) +
    beaker(284, 96, 166, 90, 108, WATER) + label(284, 192, 'pH = ?', 'pH = ?', RED), 208);
  function unlabelledCup(cx, vi, en) {
    return beaker(cx, 48, 140, 55, 74, WATER) + rect(cx - 8, 26, 16, 48, PURPLE) + rect(cx - 8, 74, 16, 42, RED) + label(cx, 168, vi, en, GREY);
  }
  var figUnlabelledQ = card(unlabelledCup(110, 'Cốc 1: ?', 'Cup 1: ?') + unlabelledCup(290, 'Cốc 2: ?', 'Cup 2: ?'), 202);

  KL.registerLesson({
    id: 'c8-acids-bases', version: 9, minutes: 22,
    summary: q('Giấy quỳ đổi màu thế nào trong nước chanh? Con dùng màu và pH để phân loại dung dịch.',
      'How does litmus change in lemon juice? Use colour and pH to classify solutions.'),
    terms: [q('acid', 'acid'), q('base', 'base'), q('kiềm', 'alkali'), q('giấy quỳ tím', 'purple litmus paper'),
      q('trung hoà', 'neutralisation'), q('thang pH', 'pH scale')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Đo pH sữa chua, hồ bơi, dạ dày và ao nuôi tôm', en: 'Testing pH of yogurt, pool water, stomach, and ponds' },
        url: 'https://www.youtube.com/watch?v=NAPcRmrH1XI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm, tính chất hóa học và ứng dụng của acid', en: 'Definition, chemical properties, and uses of acids' },
        url: 'https://www.youtube.com/watch?v=pGvujfJRIZY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm, phân loại, gọi tên và tính chất của base', en: 'Definition, naming, types, and properties of bases' },
        url: 'https://www.youtube.com/watch?v=5zmePD6JMAc' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Giấy quỳ và pH', 'Litmus and pH'),
        url: 'https://www.youtube.com/results?search_query=acids+bases+litmus+pH+school' }
    ],
    steps: {
      hook: {
        scenario: q('Con có cốc nước chanh, cốc nước xà phòng và hai mẩu giấy quỳ tím giống nhau.',
          'You have lemon juice and soapy water. You also have two identical pieces of purple litmus.'),
        prompt: q('Mẩu quỳ trong nước chanh sẽ đổi sang màu gì?', 'What colour will the litmus in lemon juice turn?'),
        options: [{ text: q('Đỏ', 'Red') }, { text: q('Xanh', 'Blue') }, { text: q('Vẫn tím', 'Still purple') }],
        answer: 0,
        reveal: q('Nước chanh có tính acid nên làm quỳ tím chuyển đỏ.', 'Lemon juice is acidic, so it turns purple litmus red.')
      },
      explore: {
        intro: q('Con chọn một dung dịch để xem pH minh hoạ và màu giấy quỳ.', 'Select a solution to see its illustrative pH and litmus colour.'),
        widget: 'c8-acids-bases/ph-lab',
        tasks: [
          { id: 'acid', auto: true, text: q('Chọn nước chanh hoặc giấm. pH nằm phía nào của số 7?', 'Select lemon juice or vinegar. Which side of 7 is its pH on?') },
          { id: 'neutral', auto: true, text: q('Chọn nước tinh khiết. Quỳ tím đổi màu không?', 'Select pure water. Does purple litmus change colour?') },
          { id: 'base', auto: true, text: q('Chọn nước xà phòng. Con thấy màu quỳ nào?', 'Select soapy water. What colour does litmus show?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đọc màu quỳ', 'Read the litmus colours'), items: [figAcid, figBase] },
          { type: 'chain', title: q('Đọc pH và giải thích trung hoà', 'Read pH and explain neutralisation'), items: [figScale, figNeutral] },
          { type: 'text', text: q('Kiềm là base tan trong nước, tạo ion OH⁻. Acid có thể phản ứng với magnesium hoặc kẽm sinh khí hydrogen. Acid và base phản ứng thường tạo muối và nước.',
            'An alkali is a soluble base forming OH⁻ ions. Acids can react with magnesium or zinc to release hydrogen. An acid and a base usually react to form a salt and water.') },
          { type: 'callout', kind: 'myth', text: q('**Số pH càng lớn càng có tính acid.** Sai. pH càng thấp dung dịch càng có tính acid; pH cao hơn 7 cho biết dung dịch có tính base (ở 25 °C).',
            '**A bigger pH number means more acidic.** Wrong. Lower pH means more acidic; pH above 7 means basic (at 25 °C).') },
          { type: 'callout', kind: 'myth', text: q('**Giấy quỳ tím đo được chính xác con số pH.** Sai. Quỳ tím chỉ báo nhanh tính acid hay base chứ không đọc ra giá trị số pH cụ thể.',
            '**Purple litmus reads the exact pH number.** Wrong. Litmus only shows whether a liquid is acidic or basic, not a specific pH value.') },
          { type: 'callout', kind: 'warning', text: q('Ở nhà chỉ dùng mô phỏng; thử acid, base cùng thầy cô. Không nếm, ngửi hoá chất; không trộn chất tẩy rửa. Dính da: rửa ngay vòi nước nhiều phút, báo thầy cô. Vào mắt: mở mi, rửa ít nhất 15 phút, đi khám.',
            'Handle acids and bases only with a teacher; at home use the simulation. Never taste or sniff chemicals or mix cleaners. Skin: rinse at once under running water for many minutes, tell the teacher. Eyes: hold lids open, rinse at least 15 minutes, get medical help.') },
          { type: 'callout', kind: 'model', text: q('pH trong mô phỏng là giá trị gần đúng ở 25 °C. Nhãn hàng hoặc cách pha có thể làm kết quả khác đi; màu quỳ gần pH 7 cũng khó phân biệt.',
            'Simulated pH values are approximate at 25 °C. Brands and dilutions vary, and litmus colours near pH 7 are hard to tell apart.') },
          { type: 'check', question: { id: 'check-ph', type: 'mcq', kind: 'explain',
              prompt: q('Thầy cô thả ba mẩu magnesium giống nhau vào ba cốc dung dịch (25 °C). Chỉ một cốc sủi bọt khí hydrogen. Cốc đó có pH nào?', 'A teacher drops identical pieces of magnesium into three solutions (25 °C). Only one fizzes with hydrogen gas. What is the pH of that one?'),
              options: [
                { text: q('pH 1', 'pH 1'), correct: true, feedback: q('Đúng: acid phản ứng với magnesium sinh khí hydrogen, và pH 1 là acid.', 'Right: acids react with magnesium to give hydrogen, and pH 1 is acidic.') },
                { text: q('pH 13', 'pH 13'), feedback: q('pH 13 là dung dịch base. Chất phản ứng với magnesium sinh hydrogen ở đây là acid.', 'pH 13 is a basic solution. It is an acid that reacts with magnesium here to give hydrogen.') },
                { text: q('pH 7', 'pH 7'), feedback: q('pH 7 là trung tính, không đủ tính acid để magnesium sủi bọt như vậy.', 'pH 7 is neutral, not acidic enough to make magnesium fizz like that.') }
              ],
              explain: q('Acid phản ứng với magnesium sinh khí hydrogen. Trong ba cốc, chỉ pH 1 nhỏ hơn 7 nên đó là dung dịch acid.', 'Acids react with magnesium to give hydrogen. Of the three, only pH 1 is below 7, so that is the acid.') } }
        ]
      },
      summary: {
        figure: { svg: ruler(true), alt: q('Thước pH ở 25 độ C chia acid, trung tính và base. Ion H⁺ ở nhánh acid và OH⁻ ở nhánh base gặp nhau tạo nước.',
          'The pH ruler at 25 °C shows acidic, neutral and basic regions. H⁺ from the acid branch meets OH⁻ from the base branch to make water.') },
        keyPoints: [
          { svg: figAcid.svg, alt: figAcid.alt, text: q('Acid làm quỳ tím ngả đỏ.', 'Acids shift purple litmus towards red.') },
          { svg: figBase.svg, alt: figBase.alt, text: q('Base làm quỳ tím ngả xanh.', 'Bases shift purple litmus towards blue.') },
          { svg: figNeutral.svg, alt: figNeutral.alt, text: q('Acid và base phản ứng thường tạo muối và nước.', 'An acid and a base usually react to form salt and water.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Phản ứng trung hoà là một phản ứng hoá học: acid và base biến đổi thường tạo thành hai chất mới là muối và nước.', 'Neutralisation is a chemical reaction: an acid and a base usually form two new substances, salt and water.') },
          { lesson: 'b8-digestion', note: q('Dịch vị dạ dày chứa acid HCl giúp tiêu hoá thức ăn; đó là ví dụ quen thuộc của dung dịch có pH thấp.', 'Stomach juice contains HCl acid to help digest food — a familiar example of a low-pH solution.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-ph-order', type: 'mcq', kind: 'find-error',
            prompt: q('Một bạn xếp ba dung dịch theo tính acid giảm dần: pH 5, pH 3, pH 9 (25 °C). Con sửa thế nào?', 'A friend lists three solutions from most to least acidic: pH 5, pH 3, pH 9 (25 °C). How would you fix the list?'),
            options: [
              { text: q('Đưa pH 3 lên trước pH 5', 'Move pH 3 in front of pH 5'), correct: true, feedback: q('Đúng: pH 3 thấp nhất nên có tính acid mạnh nhất. Thứ tự đúng là 3, 5, 9.', 'Right: pH 3 is the lowest, so it is the most acidic. The correct order is 3, 5, 9.') },
              { text: q('Đưa pH 9 lên đầu danh sách', 'Move pH 9 to the very front'), feedback: q('pH 9 lớn hơn 7 nên là dung dịch base, phải đứng cuối.', 'pH 9 is above 7, so it is basic and belongs last.') },
              { text: q('Đổi chỗ pH 3 và pH 9', 'Swap pH 3 and pH 9'), feedback: q('Như vậy thành 5, 9, 3: dung dịch acid nhất lại đứng cuối.', 'That gives 5, 9, 3, which puts the most acidic one last.') }
            ],
            explain: q('pH càng thấp, tính acid càng mạnh. Xếp giảm dần tính acid là pH 3, pH 5, pH 9.', 'The lower the pH, the more acidic. From most to least acidic: pH 3, pH 5, pH 9.') },
          mc('p-base', 'what-if', q('Một cốc nước chanh đang làm quỳ tím chuyển đỏ. Nếu thầy cô cho dư nước vôi trong (base rõ rệt) vào cốc đó, màu quỳ sẽ chuyển hướng nào?',
            'A cup of lemon juice turns purple litmus red. If the teacher adds excess limewater (a clear base), which way will the litmus colour shift?'),
            q('Chuyển sang màu xanh', 'Shifts towards blue'), [
              [q('Giữ nguyên màu đỏ đậm', 'Keeps its deep red colour'), q('Khi base dư sau trung hoà, dung dịch mang tính base nên quỳ không còn đỏ.', 'With excess base after neutralisation, the solution is basic, not acidic.')],
              [q('Dừng lại ở màu tím', 'Stops at purple'), q('Màu tím chỉ có khi dung dịch gần trung tính. Ở đây cho dư nước vôi trong nên dung dịch đã có tính base rõ rệt.', 'Purple appears only when the liquid is close to neutral. Here there is excess limewater, so it has become clearly basic.')]
            ], q('Base dư trung hoà hết acid rồi làm dung dịch có tính base, khiến giấy quỳ chuyển sang màu xanh.', 'Excess base neutralises the acid and makes the solution basic, shifting litmus towards blue.')),
          { id: 'p-ions', type: 'mcq', kind: 'explain',
            prompt: q('Dung dịch NaOH (ion Na⁺, OH⁻) làm quỳ tím hoá xanh. Một bạn nghĩ do ion Na⁺. Kết quả thử nào của thầy cô cho thấy bạn nhầm?', 'NaOH solution (Na⁺, OH⁻ ions) turns litmus blue. A friend thinks the Na⁺ ion does it. Which of the teacher’s tests shows this is wrong?'),
            options: [
              { text: q('Nước muối (Na⁺, Cl⁻) không làm quỳ đổi màu', 'Salt water (Na⁺, Cl⁻) leaves litmus purple'), correct: true, feedback: q('Đúng: nước muối cũng có Na⁺ mà quỳ vẫn tím, nên ion làm quỳ hoá xanh phải là OH⁻.', 'Right: salt water has Na⁺ too, yet litmus stays purple, so the ion that turns it blue must be OH⁻.') },
              { text: q('Dung dịch HCl (H⁺, Cl⁻) làm quỳ hoá đỏ', 'HCl solution (H⁺, Cl⁻) turns litmus red'), feedback: q('Dung dịch HCl không có Na⁺ nên không cho biết Na⁺ có làm quỳ hoá xanh hay không.', 'HCl solution has no Na⁺, so it cannot tell whether Na⁺ turns litmus blue.') },
              { text: q('Nước tinh khiết không làm quỳ đổi màu', 'Pure water leaves the litmus purple'), feedback: q('Nước tinh khiết không có Na⁺. Muốn kiểm tra Na⁺ thì phải thử một chất có Na⁺ mà không phải base.', 'Pure water has no Na⁺. To check Na⁺, test something that has Na⁺ but is not a base.') }
            ],
            explain: q('Na⁺ có ở cả hai dung dịch, nhưng chỉ dung dịch NaOH làm quỳ hoá xanh. Điểm khác là OH⁻, ion có trong các dung dịch base.', 'Na⁺ is in both solutions, but only the NaOH solution turns litmus blue. The difference is OH⁻, the ion found in basic solutions.') },
          { id: 'p-neutralise', type: 'mcq', kind: 'connect',
            prompt: q('Nối với bài Dung dịch: thầy cô trộn HCl và NaOH vừa đủ để phản ứng hết, rồi cho nước bay hơi hết. Chất rắn trắng còn lại là gì?', 'Link to Solutions: a teacher mixes HCl and NaOH in just the right amounts to react fully, then evaporates all the water. What is the white solid left?'),
            figure: { svg: figNeutraliseQ, alt: q('Cốc HCl trộn NaOH, mũi tên ghi nước bay hơi hết, đĩa còn chất rắn trắng với dấu hỏi.', 'A beaker of HCl mixed with NaOH, an arrow showing the water evaporating, and a dish of white solid with a question mark.') },
            options: [
              { text: q('Muối NaCl', 'The salt NaCl'), correct: true, feedback: q('Đúng: H⁺ và OH⁻ tạo nước đã bay đi, còn Na⁺ và Cl⁻ kết tinh thành muối NaCl.', 'Right: H⁺ and OH⁻ formed water, which has gone; Na⁺ and Cl⁻ crystallise as the salt NaCl.') },
              { text: q('NaOH ban đầu', 'The original NaOH'), feedback: q('Trộn vừa đủ nên NaOH đã phản ứng hết với HCl.', 'The amounts were just right, so all the NaOH has reacted with the HCl.') },
              { text: q('HCl hoá rắn', 'HCl turned solid'), feedback: q('HCl đã phản ứng hết, và khi không có nước nó là chất khí ở nhiệt độ phòng.', 'All the HCl has reacted, and without water it is a gas at room temperature.') }
            ],
            explain: q('HCl + NaOH → NaCl + H₂O. Nước bay hơi hết nên chỉ còn muối NaCl. Không ai được nếm chất rắn này.', 'HCl + NaOH → NaCl + H₂O. The water evaporates, leaving only the salt NaCl. Nobody should ever taste this solid.') },
          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own). Situation changed 24/12/2026: diluting an acid. */
          { id: 'c8-ab-whatif-pure-water', type: 'mcq', kind: 'what-if',
            prompt: q('Thầy cô có một cốc dung dịch acid pH 3 (25 °C). Nếu thêm rất nhiều nước tinh khiết vào cốc thì pH thay đổi thế nào?', 'A teacher has a beaker of acid at pH 3 (25 °C). If a lot of pure water is added, what happens to the pH?'),
            figure: { svg: figDiluteQ, alt: q('Cốc acid pH 3, thêm rất nhiều nước thành cốc lớn, pH ghi dấu hỏi.', 'A beaker of acid at pH 3; lots of water is added to make a bigger beaker whose pH is a question mark.') },
            options: [
              { text: q('Tăng dần tới gần 7', 'Rises towards 7'), correct: true, feedback: q('Đúng: acid bị pha loãng nên bớt tính acid, nhưng vẫn không thành base.', 'Right: the acid is diluted and gets less acidic, but it never becomes a base.') },
              { text: q('Tăng vượt qua 7', 'Rises past 7'), feedback: q('Nước tinh khiết trung tính, không mang thêm base, nên pH không vượt quá 7.', 'Pure water is neutral and adds no base, so the pH cannot go past 7.') },
              { text: q('Giảm dần tới gần 0', 'Falls towards 0'), feedback: q('pH giảm nghĩa là tính acid tăng. Thêm nước thì tính acid giảm.', 'A falling pH means more acidic. Adding water makes the solution less acidic.') }
            ],
            explain: q('Thêm nước làm acid loãng ra nên pH tăng dần. Nước tinh khiết có pH 7 nên pH chỉ tới gần 7. Đây là acid đã loãng; với acid đặc, chỉ thầy cô rót từ từ acid vào nước, không làm ngược lại.', 'Adding water dilutes the acid, so its pH rises. Pure water is pH 7, so the pH only gets close to 7. This acid is already dilute; with concentrated acid, only a teacher pours the acid slowly into water, never the reverse.') }
        ]
      },
      apply: {
        intro: q('Con đọc kết quả đo để phân loại và xử lí vài dung dịch quanh nhà.', 'Read measurements to classify and handle everyday solutions.'),
        questions: [
          { id: 'a-garden', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử nước rút từ đất vườn có pH 6 (25 °C), còn giống rau cần đất trung tính (pH 7). Đất đang thế nào và nên xử lí ra sao?', 'Suppose water from garden soil has pH 6 (25 °C), while the vegetables need neutral soil (pH 7). What is the soil like, and what should be done?'),
            options: [
              { text: q('Đất hơi acid, người lớn bón ít vôi', 'Slightly acidic; an adult adds a little garden lime'), correct: true, feedback: q('Đúng: pH 6 nhỏ hơn 7 nên đất hơi acid; vôi có tính base, trung hoà bớt acid.', 'Right: pH 6 is below 7, so the soil is slightly acidic; garden lime is basic and neutralises some of the acid.') },
              { text: q('Đất hơi base, người lớn tưới ít giấm', 'Slightly basic; an adult waters in a little vinegar'), feedback: q('pH 6 nhỏ hơn 7 nên đất hơi acid. Tưới giấm sẽ làm đất chua thêm.', 'pH 6 is below 7, so the soil is slightly acidic. Vinegar would make it more acidic.') },
              { text: q('Đất đã trung tính, không cần điều chỉnh', 'Already neutral; no adjustment needed'), feedback: q('Trung tính ở 25 °C ứng với pH 7; pH 6 vẫn hơi có tính acid.', 'Neutral at 25 °C is pH 7; pH 6 is still slightly acidic.') }
            ],
            explain: q('pH 6 nhỏ hơn 7 nên đất hơi acid. Bón ít vôi (tính base) giúp trung hoà bớt acid. Vôi hại da và mắt nên chỉ người lớn bón.', 'pH 6 is below 7, so the soil is slightly acidic. A little garden lime (basic) neutralises some of the acid. Lime harms skin and eyes, so only adults spread it.') },
          { id: 'a-paper', type: 'mcq', kind: 'real-world',
            prompt: q('Quỳ tím cho biết một dung dịch là acid. Con cùng thầy cô muốn biết pH gần 2 hay gần 4. Nên dùng gì?', 'Litmus shows that a solution is acidic. You and your teacher want to know whether its pH is nearer 2 or 4. What should you use?'),
            options: [
              { text: q('Giấy pH và bảng màu', 'pH paper and its chart'), correct: true, feedback: q('Đúng: giấy pH có nhiều màu, mỗi màu ứng với một mức pH trên bảng.', 'Right: pH paper has many colours, each matching a pH level on the chart.') },
              { text: q('Hai mẩu quỳ tím', 'Two litmus strips'), feedback: q('Ở pH 2 hay pH 4 quỳ đều đỏ, nên thêm một mẩu nữa cũng không biết hơn.', 'Litmus is red at pH 2 and at pH 4, so a second strip tells you nothing new.') },
              { text: q('Quỳ tím nhúng thật lâu', 'Litmus dipped for longer'), feedback: q('Nhúng lâu hơn quỳ vẫn chỉ đỏ, không cho ra con số.', 'However long you dip it, litmus just stays red and gives no number.') }
            ],
            explain: q('Quỳ đỏ ở cả pH 2 và pH 4. Giấy pH có bảng màu đi kèm nên ước lượng được gần số nào hơn.', 'Litmus is red at both pH 2 and pH 4. pH paper comes with a colour chart, so you can tell which number is closer.') },
          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own). Situation changed 24/12/2026: litmus red in both cups. */
          { id: 'c8-ab-apply-unlabeled', type: 'mcq', kind: 'real-world',
            prompt: q('Hai cốc bị mất nhãn, một cốc là giấm, một cốc là nước chanh. Thầy cô thử thì quỳ tím ở cả hai cốc đều hoá đỏ. Kết luận nào đúng?', 'Two cups have lost their labels: one is vinegar, the other lemon juice. A teacher tests them and litmus turns red in both. Which conclusion is right?'),
            figure: { svg: figUnlabelledQ, alt: q('Hai cốc không nhãn; mẩu quỳ tím nhúng ở mỗi cốc đều đỏ phần dưới.', 'Two unlabelled cups; the dipped end of the litmus strip is red in each.') },
            options: [
              { text: q('Đều là acid, chưa biết cốc nào là giấm', 'Both are acidic; we cannot tell which is vinegar'), correct: true, feedback: q('Đúng: quỳ đỏ chỉ cho biết có tính acid, không cho biết tên chất.', 'Right: red litmus only shows that a liquid is acidic, not what it is.') },
              { text: q('Quỳ cùng màu nên hai cốc là một chất', 'Same colour, so both cups hold the same liquid'), feedback: q('Nhiều chất khác nhau đều có tính acid và đều làm quỳ đỏ.', 'Many different liquids are acidic, and all of them turn litmus red.') },
              { text: q('Quỳ đỏ là giấm, nên cả hai cốc đều là giấm', 'Red litmus means vinegar, so both are vinegar'), feedback: q('Quỳ đỏ báo tính acid chứ không báo riêng giấm; nước chanh cũng làm quỳ đỏ.', 'Red litmus signals an acid, not vinegar in particular; lemon juice turns it red too.') }
            ],
            explain: q('Giấm và nước chanh đều có tính acid nên quỳ đều đỏ. Quỳ không gọi được tên chất. Chất mất nhãn thì không nếm, không ngửi, để thầy cô xử lí.', 'Vinegar and lemon juice are both acidic, so litmus turns red in both. Litmus cannot name a liquid. Never taste or sniff anything unlabelled; leave it to the teacher.') }
        ]
      },
      review: {
        cards: [
          { id: 'acid', front: q('Dung dịch acid làm quỳ tím đổi màu thế nào?', 'How do acid solutions change purple litmus?'), back: q('Quỳ ngả đỏ.', 'Litmus shifts towards red.') },
          { id: 'base', front: q('Dung dịch base làm quỳ tím đổi màu thế nào?', 'How do base solutions change purple litmus?'), back: q('Quỳ ngả xanh.', 'Litmus shifts towards blue.') },
          { id: 'neutral', front: q('pH nào là trung tính ở nhiệt độ phòng (25 °C)?', 'What pH is neutral at room temperature (25 °C)?'), back: q('pH bằng 7.', 'A pH of 7.') },
          { id: 'mix', front: q('Acid và base phản ứng thường tạo những gì?', 'What does an acid and a base reaction usually make?'), back: q('Muối và nước.', 'Salt and water.') },
          { id: 'tool', front: q('Con ước lượng pH bằng cách nào?', 'How can you estimate pH?'), back: q('So màu giấy pH với bảng màu đi kèm.', 'Compare the pH paper colour to its chart.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c8-acids-bases", [
 {
  "q": "a-garden",
  "img": "garden-soil-water-sample",
  "h": 225,
  "alt": {
   "vi": "Một cốc thuỷ tinh có mỏ rót đựng nước, đặt cạnh một đống đất nâu sẫm trên mặt bàn gỗ.",
   "en": "A glass beaker of water beside a small heap of dark brown soil on a wooden table top."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
