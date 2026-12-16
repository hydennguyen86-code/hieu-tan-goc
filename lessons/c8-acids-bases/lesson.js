/* KHTN 8, Bài 8–9. The pH ruler shows the usual classroom range. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var RED = '#b91c1c', BLUE = '#1d4ed8', PURPLE = '#6d28d9', INK = '#1e293b', GREEN = '#0f766e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, fill, size) {
    return T(x, y, vi, en, { fill: fill || INK, size: size || 21, weight: 800 });
  }
  function rect(x, y, w, h, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + fill + '"/>';
  }
  function litmus(fill, vi, en, ions) {
    return card(rect(33, 66, 96, 46, PURPLE) + KL.svg.arrow(148, 89, 246, 89, INK) + rect(270, 66, 96, 46, fill) +
      label(200, 52, ions, ions, fill) + label(200, 152, vi, en, fill), 198);
  }
  function ruler(summary) {
    var s = '';
    for (var i = 0; i <= 14; i++) {
      s += '<rect data-ph="' + i + '" x="' + (20 + i * 24) + '" y="69" width="24" height="28" fill="' +
        (i < 7 ? RED : i > 7 ? BLUE : PURPLE) + '"/>';
    }
    return card(label(200, 38, 'Thang pH', 'pH scale', GREEN) + s +
      label(32, 122, '0', '0') + label(200, 122, '7', '7') + label(368, 122, '14', '14') +
      label(104, 153, 'Acid', 'Acidic', RED, 18) + label(200, 153, 'Trung tính', 'Neutral', PURPLE, 18) +
      label(296, 153, 'Base', 'Basic', BLUE, 18) +
      (summary ? rect(45, 192, 113, 59, '#fee2e2') + rect(244, 192, 113, 59, '#dbeafe') +
        label(101, 230, 'H⁺', 'H⁺', RED) + label(300, 230, 'OH⁻', 'OH⁻', BLUE) +
        KL.svg.arrow(145, 264, 181, 290, RED) + KL.svg.arrow(256, 264, 219, 290, BLUE) +
        label(200, 322, 'H₂O', 'H₂O', GREEN, 25) : ''), summary ? 349 : 193);
  }
  var figAcid = { svg: litmus(RED, 'Quỳ chuyển đỏ', 'Litmus turns red', 'H⁺'),
    alt: q('Mẩu quỳ tím chuyển đỏ trong dung dịch acid. Phía trên mũi tên là ion H⁺.',
      'Purple litmus turns red in an acid solution. The H⁺ ion is shown above the arrow.'),
    text: q('Acid tan trong nước tạo ion H⁺. Dung dịch acid rõ rệt làm quỳ tím ngả đỏ.', 'Acids form H⁺ ions in water. A clearly acidic solution shifts purple litmus towards red.') };
  var figBase = { svg: litmus(BLUE, 'Quỳ chuyển xanh', 'Litmus turns blue', 'OH⁻'),
    alt: q('Mẩu quỳ tím chuyển xanh trong dung dịch base. Phía trên mũi tên là ion OH⁻.',
      'Purple litmus turns blue in a base solution. The OH⁻ ion is shown above the arrow.'),
    text: q('Base tan trong nước tạo ion OH⁻. Dung dịch base rõ rệt làm quỳ tím ngả xanh.', 'Soluble bases form OH⁻ ions in water. A clearly basic solution shifts purple litmus towards blue.') };
  var figScale = { svg: ruler(), alt: q('Thước pH thường dùng từ 0 đến 14. Bên trái 7 là acid, bên phải là base.',
    'A common pH ruler from 0 to 14. Values below 7 are acidic; values above 7 are basic.'),
    text: q('pH dưới 7 là acid. pH trên 7 là base. Ở nhiệt độ phòng, pH 7 là trung tính.',
      'Below pH 7 is acidic. Above pH 7 is basic. At room temperature, pH 7 is neutral.') };
  var figNeutral = {
    svg: card(label(200, 56, 'H⁺ + OH⁻', 'H⁺ + OH⁻', INK, 27) + KL.svg.arrow(200, 73, 200, 119, GREEN) +
      label(200, 159, 'H₂O', 'H₂O', BLUE, 30), 195),
    alt: q('Mũi tên đi từ H⁺ cộng OH⁻ xuống H₂O.', 'An arrow points from H⁺ plus OH⁻ to H₂O.'),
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


  /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own) */
  /* What-if: a fresh purple strip held above a beaker of pure water. Only the strip before dipping is drawn, with "?",
   * so the result colour is not shown. Apply: two unlabelled cups, the wet end of the strip blue in cup 1 and red in cup 2. */
  var ORANGE = '#c2410c';
  function beaker(cx, top, bottom, half, level, water) {
    return '<path d="M' + (cx - half) + ',' + level + 'H' + (cx + half) + 'V' + bottom + 'H' + (cx - half) + 'Z" fill="' + water + '"/>' +
      '<path d="M' + (cx - half - 6) + ',' + top + 'H' + (cx - half) + 'V' + bottom + 'H' + (cx + half) + 'V' + top + 'H' + (cx + half + 6) + '" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
  }
  var figPureWaterQ = card(
    beaker(200, 100, 190, 60, 126, '#e0f2fe') + rect(192, 18, 16, 74, PURPLE) +
    KL.svg.arrow(222, 40, 222, 86, '#64748b') +
    label(310, 60, 'Quỳ tím: ?', 'Litmus: ?', ORANGE, 19) +
    label(200, 216, 'Nước tinh khiết (pH = 7)', 'Pure water (pH 7)', INK, 18), 246);
  function unlabelledCup(cx, tip) {
    return beaker(cx, 80, 190, 44, 112, '#f1f5f9') + rect(cx + 8, 36, 14, 76, PURPLE) + rect(cx + 8, 112, 14, 48, tip) +
      '<rect x="' + (cx - 34) + '" y="132" width="34" height="34" rx="5" fill="#fff" stroke="#475569" stroke-width="2"/>' +
      label(cx - 17, 158, '?', '?', ORANGE, 22);
  }
  var figUnlabelledQ = card(
    unlabelledCup(112, '#2563eb') + unlabelledCup(288, '#ef4444') +
    label(112, 216, 'Cốc 1: quỳ xanh', 'Cup 1: blue', BLUE, 19) + label(288, 216, 'Cốc 2: quỳ đỏ', 'Cup 2: red', RED, 19), 246);

  KL.registerLesson({
    id: 'c8-acids-bases', version: 8, minutes: 22,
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
          { type: 'text', text: q('Kiềm là base tan trong nước. Acid có thể phản ứng với magnesium hoặc kẽm, giải phóng hydrogen. Acid và base phản ứng tạo muối và nước.',
            'An alkali is a water-soluble base. Acids can react with magnesium or zinc and release hydrogen. An acid and a base react to form a salt and water.') },
          { type: 'callout', kind: 'myth', text: q('**Số pH càng lớn càng có tính acid.** Thật ra pH càng thấp, dung dịch càng có tính acid. pH cao hơn 7 cho biết dung dịch có tính base.',
            '**A bigger pH number means more acidic.** In fact a lower pH means a more acidic solution. A pH above 7 means the solution is basic.') },
          { type: 'callout', kind: 'myth', text: q('Màu quỳ cho biết dung dịch có tính acid hay base. Muốn ước lượng pH, con dùng giấy pH và bảng màu đi kèm.',
            'Litmus shows whether a solution is acidic or basic. To estimate pH, use pH paper and its matching colour chart.') },
          { type: 'callout', kind: 'warning', text: q('Con chỉ quan sát mô phỏng ở nhà. Thí nghiệm với acid hay kiềm phải làm cùng bố mẹ hoặc thầy cô. Không nếm hoặc tự pha chất tẩy rửa.',
            'Use the simulation at home. Do acid or alkali experiments with a parent or teacher. Do not taste or mix cleaning products.') },
          { type: 'callout', kind: 'model', text: q('pH trong mô phỏng là giá trị gần đúng. Nhãn hàng hoặc cách pha có thể làm kết quả khác đi. Màu quỳ gần pH 7 cũng khó phân biệt.',
            'Simulated pH values are approximate. Brands and dilutions can change the result. Litmus colours near pH 7 can be hard to distinguish.') },
          { type: 'check', question: mc('check-ph', 'explain', q('Dung dịch có pH 4 thuộc loại nào?', 'What type of solution has pH 4?'),
            q('Acid', 'Acidic'), [
              [q('Base', 'Basic'), q('Dung dịch base có pH trên 7.', 'A basic solution has pH above 7.')],
              [q('Trung tính', 'Neutral'), q('pH trung tính ở nhiệt độ phòng là 7.', 'Neutral pH at room temperature is 7.')]
            ], q('4 nhỏ hơn 7 nên dung dịch có tính acid.', '4 is below 7, so the solution is acidic.')) }
        ]
      },
      summary: {
        figure: { svg: ruler(true), alt: q('Thước pH chia acid, trung tính và base. Ion H⁺ ở nhánh acid và OH⁻ ở nhánh base, hai nhánh gặp nhau tạo nước.',
          'The pH ruler shows acidic, neutral and basic regions. H⁺ from the acid branch meets OH⁻ from the base branch to make water.') },
        keyPoints: [
          { svg: figAcid.svg, alt: figAcid.alt, text: q('Acid làm quỳ tím ngả đỏ.', 'Acids shift purple litmus towards red.') },
          { svg: figBase.svg, alt: figBase.alt, text: q('Base làm quỳ tím ngả xanh.', 'Bases shift purple litmus towards blue.') },
          { svg: figNeutral.svg, alt: figNeutral.alt, text: q('Acid phản ứng với base tạo muối và nước.', 'An acid reacts with a base to form a salt and water.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Phản ứng trung hoà là một phản ứng hoá học: acid và base biến đổi tạo thành hai chất mới là muối và nước.', 'Neutralisation is a chemical reaction: an acid and a base form two new substances, salt and water.') },
          { lesson: 'b8-digestion', note: q('Dịch vị dạ dày chứa acid HCl giúp tiêu hoá thức ăn; đó là ví dụ quen thuộc của dung dịch có pH thấp.', 'Stomach juice contains HCl acid to help digest food — a familiar example of a low-pH solution.') }
        ]
      },
      practice: {
        questions: [
          mc('p-ph-order', 'find-error', q('Một bạn nói dung dịch pH 3 ít acid hơn dung dịch pH 5. Con sửa lại thế nào?',
            'A friend says a pH 3 solution is less acidic than a pH 5 solution. How would you correct this?'),
            q('pH 3 có tính acid hơn', 'pH 3 is more acidic'), [
              [q('Cả hai có tính base', 'Both are basic'), q('Cả hai giá trị đều thấp hơn 7.', 'Both values are below 7.')],
              [q('Hai dung dịch có độ acid bằng nhau', 'Both are equally acidic'), q('Thang pH phân biệt được 3 và 5.', 'The pH scale distinguishes 3 from 5.')]
            ], q('Trong hai dung dịch này, mẫu có pH thấp hơn có tính acid rõ hơn.', 'Of these two solutions, lower pH means more acidic.')),
          mc('p-base', 'what-if', q('Nếu đổi nước chanh thành dung dịch base rõ rệt, màu quỳ sẽ ngả sang đâu?',
            'If you replace lemon juice with a clearly basic solution, which colour will litmus shift towards?'),
            q('Ngả xanh', 'Towards blue'), [
              [q('Vẫn ngả đỏ', 'Still towards red'), q('Quỳ ngả đỏ khi gặp acid.', 'Litmus shifts towards red in an acid.')],
              [q('Chuyển vàng', 'Turns yellow'), q('Giấy quỳ và giấy pH có bảng màu khác nhau.', 'Litmus and pH paper use different colour scales.')]
            ], q('Dung dịch base làm giấy quỳ tím ngả xanh.', 'A basic solution shifts purple litmus towards blue.')),
          mc('p-ions', 'explain', q('Khi sodium hydroxide tan trong nước, ion nào làm dung dịch có tính base?',
            'When sodium hydroxide dissolves in water, which ion makes the solution basic?'),
            q('Ion OH⁻', 'OH⁻ ion'), [
              [q('Ion H⁺', 'H⁺ ion'), q('Acid tạo ion H⁺ khi tan trong nước.', 'Acids form H⁺ ions in water.')],
              [q('Ion Na⁺', 'Na⁺ ion'), q('Na⁺ cũng có mặt. Ion OH⁻ là dấu hiệu của dung dịch base.', 'Na⁺ is present too. OH⁻ marks a basic solution.')]
            ], q('Dung dịch base có ion OH⁻.', 'A basic solution has hydroxide ions.')),
          Object.assign(mc('p-neutralise', 'connect', q('Acid phản ứng với base thường tạo những chất gì?', 'What substances usually form when an acid reacts with a base?'),
            q('Muối và nước', 'Salt and water'), [
              [q('Chỉ có khí hydrogen', 'Only hydrogen gas'), q('Hydrogen có thể sinh ra khi acid gặp một số kim loại.', 'Hydrogen can form when an acid meets some metals.')],
              [q('Một acid mới và oxygen', 'A new acid and oxygen'), q('Ion H⁺ và OH⁻ kết hợp tạo nước.', 'H⁺ and OH⁻ combine to make water.')]
            ], q('Phản ứng trung hoà giữa acid và base tạo muối và nước.', 'Neutralisation between an acid and a base produces salt and water.')), {
            figure: {
              svg: card(
                label(200, 34, 'Phản ứng hoá học → Trung hoà', 'Chemical reaction → Neutralisation', GREEN, 20) +
                rect(16, 74, 108, 80, '#fee2e2') + label(70, 106, 'Acid', 'Acid', RED, 22) + label(70, 138, '(H⁺)', '(H⁺)', RED, 20) +
                label(144, 122, '+', '+', INK, 26) +
                rect(164, 74, 108, 80, '#dbeafe') + label(218, 106, 'Base', 'Base', BLUE, 22) + label(218, 138, '(OH⁻)', '(OH⁻)', BLUE, 20) +
                KL.svg.arrow(280, 114, 314, 114, INK) +
                rect(322, 74, 64, 80, '#dcfce7') + label(354, 124, '?', '?', GREEN, 28) +
                label(200, 190, 'Chất phản ứng → Sản phẩm mới', 'Reactants → New products', INK, 20) +
                label(200, 240, 'không còn tính acid/base', 'no longer acidic/basic', INK, 20), 280),
              alt: q('Sơ đồ nối phản ứng hoá học với phản ứng trung hoà: Acid (H⁺) + Base (OH⁻) tạo sản phẩm mới.', 'Diagram linking chemical reactions to neutralisation: Acid (H⁺) + Base (OH⁻) forms new products.')
            }
          }),
          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own) */
          { id: 'c8-ab-whatif-pure-water', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu thay nước chanh bằng nước tinh khiết (pH = 7) rồi nhúng một mẩu giấy quỳ tím mới vào, màu giấy quỳ sẽ thế nào?', 'If you replace lemon juice with pure water (pH = 7) and dip a fresh litmus strip, what happens to its colour?'),
            figure: { svg: figPureWaterQ, alt: q('Mẩu giấy quỳ tím chuẩn bị nhúng vào cốc nước tinh khiết pH = 7 kèm dấu hỏi về màu giấy.', 'Purple litmus strip about to dip into pure water (pH 7) with a question mark for the colour.') },
            options: [
              { text: q('Giữ nguyên màu tím', 'Stays purple'), correct: true, feedback: q('Đúng! Nước tinh khiết có pH = 7 là môi trường trung tính, không có tính acid hay base nên giấy quỳ giữ nguyên màu tím.', 'Right! Pure water at pH = 7 is neutral, neither acidic nor basic, so litmus stays purple.') },
              { text: q('Chuyển sang màu xanh lam nhạt', 'Turns light blue'), feedback: q('Giấy quỳ chỉ hoá xanh khi gặp dung dịch base (pH > 7). Nước tinh khiết pH = 7 là trung tính nên không đổi màu quỳ.', 'Litmus turns blue only in bases (pH > 7). Pure water at pH = 7 is neutral and causes no colour change.') },
              { text: q('Ngả đỏ nhạt, vì nước làm ướt giấy', 'Turns light red, because water wets the paper'), feedback: q('Quỳ chỉ ngả đỏ khi gặp acid, pH dưới 7. Nước tinh khiết có pH 7 nên quỳ giữ màu tím.', 'Litmus turns red only in acids with pH below 7. Pure water has pH 7, so litmus stays purple.') }
            ],
            explain: q('Ở pH = 7 (môi trường trung tính như nước tinh khiết), giấy quỳ tím không đổi màu.', 'At pH = 7 (neutral, like pure water), purple litmus paper does not change colour.') }
        ]
      },
      apply: {
        intro: q('Con đọc kết quả đo để phân loại vài dung dịch quanh nhà.', 'Read measurements to classify some solutions around the home.'),
        questions: [
          mc('a-garden', 'real-world', q('Mẫu nước lấy từ đất có pH 6. Mẫu này có tính gì?', 'Water from a soil sample has pH 6. How do you classify it?'),
            q('Có tính acid', 'It is acidic'), [
              [q('Có tính base', 'It is basic'), q('Dung dịch base có pH lớn hơn 7.', 'A basic solution has a pH greater than 7.')],
              [q('Là dung dịch trung tính', 'It is a neutral solution'), q('Trung tính ứng với pH 7 ở nhiệt độ phòng.', 'Neutral pH is 7 at room temperature.')]
            ], q('6 nhỏ hơn 7 nên mẫu có tính acid.', '6 is below 7, so the sample is acidic.')),
          mc('a-paper', 'real-world', q('Con muốn biết dung dịch có pH gần 5 hay 7. Con chọn dụng cụ nào?',
            'You want to tell whether a solution is closer to pH 5 or pH 7. Which tool should you choose?'),
            q('Giấy pH và bảng màu', 'pH paper and its colour chart'), [
              [q('Giấy quỳ tím đơn lẻ', 'Purple litmus on its own'), q('Giấy quỳ cho biết tính acid hay base. Nhưng khó đọc ra số pH từ giấy quỳ.', 'Litmus indicates acidity or basicity, but it is hard to read a pH number from it.')],
              [q('Nhiệt kế để đo dung dịch', 'A thermometer to test the solution'), q('Nhiệt kế đo nhiệt độ.', 'A thermometer measures temperature.')]
            ], q('Giấy pH có bảng màu đối chiếu từng khoảng pH.', 'pH paper has a colour chart for different pH ranges.')),
          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own) */
          { id: 'c8-ab-apply-unlabeled', type: 'mcq', kind: 'real-world',
            prompt: q('Trong giờ thực hành có thầy cô, hai cốc giấm ăn và nước xà phòng loãng mất nhãn. Thử quỳ tím thấy cốc 1 hoá xanh, cốc 2 hoá đỏ. Kết luận nào đúng?', 'In a supervised lab, two cups (vinegar and dilute soap water) lost their labels. Litmus turns blue in cup 1 and red in cup 2. Which is right?'),
            figure: { svg: figUnlabelledQ, alt: q('Hai cốc mất nhãn có dấu hỏi: cốc 1 làm giấy quỳ hoá xanh bên trái, cốc 2 làm giấy quỳ hoá đỏ bên phải.', 'Two unlabeled cups with question marks: cup 1 turns litmus blue on the left, cup 2 turns litmus red on the right.') },
            options: [
              { text: q('Cốc 1 là nước xà phòng, cốc 2 là giấm ăn', 'Cup 1 is soap water, cup 2 is vinegar'), correct: true, feedback: q('Đúng! Nước xà phòng có tính base làm quỳ hoá xanh; giấm ăn có tính acid làm quỳ hoá đỏ.', 'Right! Soap water is basic (turns litmus blue), and vinegar is acidic (turns litmus red).') },
              { text: q('Cốc 1 là giấm ăn, cốc 2 là nước xà phòng', 'Cup 1 is vinegar, cup 2 is soap water'), feedback: q('Con đang nhớ ngược màu quỳ: acid (giấm) làm quỳ hoá đỏ, còn base (xà phòng) mới làm quỳ hoá xanh.', 'The colours are reversed: acids (vinegar) turn litmus red, while bases (soap) turn it blue.') },
              { text: q('Cả hai đều là acid, vì quỳ đều đổi màu', 'Both are acids, because litmus changes colour in both'), feedback: q('Quỳ đổi màu chưa đủ. Phải xem đổi sang màu gì: đỏ là acid, xanh là base.', 'A colour change alone is not enough. Check the exact colour: red means acid, blue means base.') }
            ],
            explain: q('Base làm quỳ tím hoá xanh (nước xà phòng), acid làm quỳ tím hoá đỏ (giấm ăn); không bao giờ nếm thử dung dịch.', 'Bases turn litmus blue (soap water) and acids turn it red (vinegar); never taste unknown liquids.') }
        ]
      },
      review: {
        cards: [
          { id: 'acid', front: q('Dung dịch acid làm quỳ tím đổi màu thế nào?', 'How do acid solutions change purple litmus?'), back: q('Quỳ ngả đỏ.', 'Litmus shifts towards red.') },
          { id: 'base', front: q('Dung dịch base làm quỳ tím đổi màu thế nào?', 'How do base solutions change purple litmus?'), back: q('Quỳ ngả xanh.', 'Litmus shifts towards blue.') },
          { id: 'neutral', front: q('pH nào là trung tính ở nhiệt độ phòng?', 'What pH is neutral at room temperature?'), back: q('pH bằng 7.', 'A pH of 7.') },
          { id: 'mix', front: q('Acid và base phản ứng tạo những gì?', 'What does an acid and a base reaction make?'), back: q('Muối và nước.', 'Salt and water.') },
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
   "vi": "Một cốc thuỷ tinh nhỏ đựng mẫu nước lấy từ đất vườn đặt cạnh một nắm đất đen trên chiếc bàn gỗ ngoài vườn.",
   "en": "A small clear glass beaker of water sampled from garden soil resting beside a small mound of dark dirt on a wooden outdoor table."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
