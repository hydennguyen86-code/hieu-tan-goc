/* Phòng thử · KHTN 7 · b7-photosynthesis-fair · bài b7-photosynthesis · kỹ năng b7-ps-factors (Lô VD-1).
 * Fair test & reading two-variable experiment data (simulated data clearly labeled "số giả sử").
 * Sprig A fixed (20 leaves, lamp 10 cm, 24 bubbles/min). Sprig B: leaves in [10, 20], lamp in [10, 30] cm -> 4 combos.
 * Bubbles for B: (20,10)->24; (20,30)->10; (10,10)->12; (10,30)->5.
 * SVG draws proportional lamp distance (1:3), exact countable leaves and bubbles, and colored border on differing conditions.
 * Question ids xp-pf-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 Kết nối tri thức (Chương VII Trao đổi chất và chuyển hóa năng lượng ở sinh vật, bài Quang hợp), REPO-GOC commit 8f71218 (lessons/b7-photosynthesis/lesson.js); lời, số giả sử và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', GLASS = '#64748b', WATER = '#bae6fd';
  var LEAF_C = '#16a34a', STEM_C = '#15803d', BUBBLE_C = '#0284c7', LAMP_C = '#f59e0b', DIFF_C = '#ea580c', SAME_C = '#94a3b8';

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function bubblesFor(leaves, lamp) {
    if (leaves === 20 && lamp === 10) return 24;
    if (leaves === 20 && lamp === 30) return 10;
    if (leaves === 10 && lamp === 10) return 12;
    return 5;
  }

  function drawCupScene(cx, tag, leaves, lamp, bubbles, diffLeaves, diffLamp) {
    var cupTop = 196, cupBot = 304, cupW = 124;
    var cupX = cx - cupW / 2;
    // Proportional lamp distance above cup rim: 10 cm -> 36 px, 30 cm -> 108 px (exact 1:3)
    var distPx = lamp === 10 ? 36 : 108;
    var lampY = cupTop - distPx;
    var s = '<g data-cup="' + tag + '" data-leaves="' + leaves + '" data-lamp="' + lamp + '" data-bubbles="' + bubbles + '">';

    // Lamp shade + bulb
    s += '<path d="M ' + (cx - 16) + ' ' + (lampY - 12) + ' L ' + (cx + 16) + ' ' + (lampY - 12) + ' L ' + (cx + 22) + ' ' + lampY + ' L ' + (cx - 22) + ' ' + lampY + ' Z" fill="#475569"/>';
    s += '<circle data-lamp-bulb="' + tag + '" cx="' + cx + '" cy="' + lampY + '" r="9" fill="' + LAMP_C + '" stroke="#b45309" stroke-width="1.5"/>';

    // Distance guide line on the left side of the lamp (never crosses text)
    var gx = cx - 54;
    s += '<line data-lamp-guide="' + tag + '" x1="' + gx + '" y1="' + lampY + '" x2="' + gx + '" y2="' + cupTop + '" stroke="' + (diffLamp ? DIFF_C : MUTED) + '" stroke-width="2" stroke-dasharray="4 3"/>';
    s += '<line x1="' + (gx - 5) + '" y1="' + lampY + '" x2="' + (gx + 5) + '" y2="' + lampY + '" stroke="' + (diffLamp ? DIFF_C : MUTED) + '" stroke-width="2"/>';
    s += '<line x1="' + (gx - 5) + '" y1="' + cupTop + '" x2="' + (gx + 5) + '" y2="' + cupTop + '" stroke="' + (diffLamp ? DIFF_C : MUTED) + '" stroke-width="2"/>';
    s += '<text x="' + (cx + 52) + '" y="' + (lampY + 6) + '" font-size="18" font-weight="700" fill="' + (diffLamp ? DIFF_C : INK) + '" text-anchor="middle">' + lamp + ' cm</text>';

    // Water fill inside cup
    s += '<rect x="' + (cupX + 3) + '" y="' + (cupTop + 14) + '" width="' + (cupW - 6) + '" height="' + (cupBot - cupTop - 17) + '" fill="' + WATER + '" opacity="0.45"/>';
    s += '<line x1="' + (cupX + 3) + '" y1="' + (cupTop + 14) + '" x2="' + (cupX + cupW - 3) + '" y2="' + (cupTop + 14) + '" stroke="#0284c7" stroke-width="1.8"/>';

    // Pondweed stem on left half of cup
    var stemX = cx - 24;
    s += '<line x1="' + stemX + '" y1="' + (cupBot - 6) + '" x2="' + stemX + '" y2="' + (cupTop + 26) + '" stroke="' + STEM_C + '" stroke-width="3" stroke-linecap="round"/>';

    // Exact countable leaves (pairs along stem)
    var pairs = leaves / 2;
    var topY = cupTop + 30;
    var spanY = 66;
    var stepY = spanY / pairs;
    var leafRx = leaves === 20 ? 7.5 : 10;
    var leafRy = leaves === 20 ? 2.4 : 3.8;
    for (var i = 0; i < pairs; i++) {
      var ly = topY + i * stepY;
      s += '<ellipse data-leaf="' + tag + '" cx="' + (stemX - 10) + '" cy="' + ly.toFixed(1) + '" rx="' + leafRx + '" ry="' + leafRy + '" fill="' + LEAF_C + '"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (stemX + 10) + '" cy="' + ly.toFixed(1) + '" rx="' + leafRx + '" ry="' + leafRy + '" fill="' + LEAF_C + '"/>';
    }

    // Exact countable bubbles on right half of cup (up to 24 in 4x6 grid)
    var cols = 4;
    var bStartX = cx + 10;
    var bStartY = cupTop + 26;
    for (var b = 0; b < bubbles; b++) {
      var row = Math.floor(b / cols);
      var col = b % cols;
      var bx = bStartX + col * 11;
      var by = bStartY + row * 12;
      s += '<circle data-bubble="' + tag + '" cx="' + bx + '" cy="' + by + '" r="3.6" fill="#ffffff" stroke="' + BUBBLE_C + '" stroke-width="1.5"/>';
    }

    // Cup glass walls
    s += '<path d="M ' + cupX + ' ' + cupTop + ' L ' + cupX + ' ' + cupBot + ' L ' + (cupX + cupW) + ' ' + cupBot + ' L ' + (cupX + cupW) + ' ' + cupTop +
      '" fill="none" stroke="' + GLASS + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';

    // Bubble count line below cup
    var labelCap = tag === 'a' ? 'A' : 'B';
    s += T(cx, 326, labelCap + ': ' + bubbles + ' bọt/phút', labelCap + ': ' + bubbles + ' bubbles/min', { size: 18, weight: 700, fill: INK, anchor: 'middle' });

    // Condition badge 1: leaves
    var boxX = cx - 86, boxW = 172;
    s += '<rect ' + (diffLeaves ? 'data-diff-leaves="1" ' : '') + 'x="' + boxX + '" y="356" width="' + boxW + '" height="44" rx="10" fill="' +
      (diffLeaves ? '#fff7ed' : '#f8fafc') + '" stroke="' + (diffLeaves ? DIFF_C : SAME_C) + '" stroke-width="' + (diffLeaves ? '2.5' : '1.5') + '"/>';
    s += T(cx, 376, leaves + ' lá', leaves + ' leaves', { size: 18, weight: 700, fill: diffLeaves ? DIFF_C : INK, anchor: 'middle' });

    // Condition badge 2: lamp
    s += '<rect ' + (diffLamp ? 'data-diff-lamp="1" ' : '') + 'x="' + boxX + '" y="408" width="' + boxW + '" height="44" rx="10" fill="' +
      (diffLamp ? '#fff7ed' : '#f8fafc') + '" stroke="' + (diffLamp ? DIFF_C : SAME_C) + '" stroke-width="' + (diffLamp ? '2.5' : '1.5') + '"/>';
    s += T(cx, 428, 'Đèn ' + lamp + ' cm', 'Lamp ' + lamp + ' cm', { size: 18, weight: 700, fill: diffLamp ? DIFF_C : INK, anchor: 'middle' });

    s += '</g>';
    return s;
  }

  function drawScene(leavesB, lampB, showDiff) {
    var bubB = bubblesFor(leavesB, lampB);
    var diffLeaves = showDiff && (leavesB !== 20);
    var diffLamp = showDiff && (lampB !== 10);
    var s = T(200, 22, 'Số giả sử: cành A và cành B', 'Simulated data: sprig A and B', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    s += drawCupScene(102, 'a', 20, 10, 24, false, false);
    s += drawCupScene(298, 'b', leavesB, lampB, bubB, diffLeaves, diffLamp);
    return svg(400, 464, s);
  }

  KL.labs.define({
    id: 'b7-photosynthesis-fair',
    lesson: 'b7-photosynthesis',
    skill: 'b7-ps-factors',
    minutes: [1, 3, 2],
    use: B('Đọc bảng dữ liệu có hai điều kiện cùng thay đổi rồi tự chỉnh cành rong B để tạo cặp so sánh công bằng cho từng yếu tố.',
      'Read two-variable experiment data and adjust sprig B to build a fair test isolating one factor at a time.'),
    hero: {
      tag: B('So sánh công bằng', 'Fair comparison'),
      question: B('Cành rong A nhả nhiều bọt hơn cành B. Vì đèn gần hơn, hay vì nhiều lá hơn?',
        'Pondweed A releases more bubbles than B. Is it because the lamp is closer, or because it has more leaves?'),
      lead: B('Đổi số lá và khoảng cách đèn của cành B rồi xem cặp nào tách riêng được đúng một điều kiện.',
        'Change the leaf count and lamp distance for sprig B to see which pair isolates a single condition.')
    },
    base: {
      text: B('Bảng số giả sử của bạn Minh (cùng cốc nước, cùng nhiệt độ phòng): cành A có 20 lá, đèn cách 10 cm, nhả 24 bọt khí mỗi phút; cành B có 10 lá, đèn cách 30 cm, nhả 5 bọt khí mỗi phút. Minh kết luận: "Đèn gần làm rong nhả bọt nhiều gấp gần 5 lần."',
        'Minh’s simulated table (same water cup, same room temperature): sprig A has 20 leaves, lamp at 10 cm, 24 bubbles/min; sprig B has 10 leaves, lamp at 30 cm, 5 bubbles/min. Minh concludes: "The closer lamp makes pondweed release almost 5 times as many bubbles."'),
      draw: function () { return drawScene(10, 30, false); },
      alt: B('Hai cốc thí nghiệm số giả sử: cành A 20 lá, đèn 10 cm, 24 bọt/phút; cành B 10 lá, đèn 30 cm, 5 bọt/phút.',
        'Two cups with simulated data: sprig A 20 leaves, lamp 10 cm, 24 bubbles/min; sprig B 10 leaves, lamp 30 cm, 5 bubbles/min.')
    },
    predict: {
      question: B('Kết luận của Minh về vai trò của khoảng cách đèn như thế nào?',
        'How is Minh’s conclusion about the lamp distance?'),
      options: [
        B('Chưa đủ căn cứ', 'Not enough evidence'),
        B('Đúng', 'Correct'),
        B('Sai, nguyên nhân là số lá', 'Wrong, the cause is the leaf count')
      ],
      answer: 0
    },
    model: {
      title: B('Chỉnh số lá và khoảng cách đèn của cành B', 'Adjust leaf count and lamp distance for sprig B'),
      keep: B('Giữ nguyên cành A (20 lá, đèn cách 10 cm, 24 bọt/phút), cùng loại cốc nước và cùng nhiệt độ phòng (số giả sử).',
        'Keep sprig A fixed (20 leaves, lamp 10 cm, 24 bubbles/min), same water cup, and same room temperature (simulated data).'),
      controls: [
        {
          id: 'leaves', kind: 'choice',
          label: B('Số lá cành B', 'Leaves on sprig B'),
          values: [10, 20], start: 10,
          text: function (n) { return B(n + ' lá', n + ' leaves'); },
          spec: {
            change: B('số lá của cành rong B', 'number of leaves on sprig B'),
            unit: B('lá', 'leaves'),
            range: B('10 lá hoặc 20 lá', '10 or 20 leaves'),
            keep: B('cành A (20 lá, đèn 10 cm), khoảng cách đèn của B đang chọn và nhiệt độ nước', 'sprig A (20 leaves, 10 cm), selected lamp distance of B, and water temperature'),
            rule: B('khi giữ đèn cùng khoảng cách, cành có 20 lá nhả nhiều bọt hơn cành 10 lá (số giả sử)', 'at the same lamp distance, 20 leaves release more bubbles than 10 leaves (simulated data)')
          }
        },
        {
          id: 'lamp', kind: 'choice',
          label: B('Khoảng cách đèn cành B', 'Lamp distance for B'),
          values: [10, 30], start: 30,
          text: function (d) { return B(d + ' cm', d + ' cm'); },
          spec: {
            change: B('khoảng cách từ đèn tới cốc rong B', 'distance from lamp to cup B'),
            unit: B('cm', 'cm'),
            range: B('10 cm hoặc 30 cm', '10 cm or 30 cm'),
            keep: B('cành A (20 lá, đèn 10 cm), số lá của B đang chọn và nhiệt độ nước', 'sprig A (20 leaves, 10 cm), selected leaf count of B, and water temperature'),
            rule: B('khi giữ cùng số lá, đèn gần 10 cm cho nhiều bọt hơn đèn xa 30 cm (số giả sử)', 'with equal leaves, a closer 10 cm lamp yields more bubbles than 30 cm (simulated data)')
          }
        }
      ],
      draw: function (v) { return drawScene(v.leaves, v.lamp, true); },
      alt: function (v) {
        var bubB = bubblesFor(v.leaves, v.lamp);
        return B('Số giả sử: cành A (20 lá, đèn 10 cm, 24 bọt/phút) và cành B (' + v.leaves + ' lá, đèn ' + v.lamp + ' cm, ' + bubB + ' bọt/phút).',
          'Simulated data: sprig A (20 leaves, 10 cm, 24 bubbles/min) and sprig B (' + v.leaves + ' leaves, ' + v.lamp + ' cm, ' + bubB + ' bubbles/min).');
      },
      readout: function (v) {
        var bubB = bubblesFor(v.leaves, v.lamp);
        var diffLeaves = v.leaves !== 20;
        var diffLamp = v.lamp !== 10;
        var line1 = B('Số giả sử — Cành A: 24 bọt/phút; cành B: ' + bubB + ' bọt/phút.',
          'Simulated data — Sprig A: 24 bubbles/min; sprig B: ' + bubB + ' bubbles/min.');
        var line2;
        if (!diffLeaves && !diffLamp) {
          line2 = B('Hai cành giống hệt nhau: chỉ để làm lại, kiểm số đo.',
            'Both sprigs are identical: useful only to repeat and check measurements.');
        } else if (diffLeaves && !diffLamp) {
          line2 = B('Chỉ khác số lá (đèn cùng 10 cm): so sánh công bằng cho số lá: 24 và 12.',
            'Only leaf count differs (both at 10 cm): fair comparison for leaf count: 24 vs 12.');
        } else if (!diffLeaves && diffLamp) {
          line2 = B('Chỉ khác khoảng cách đèn (cùng 20 lá): so sánh công bằng cho ánh sáng: 24 và 10.',
            'Only lamp distance differs (both 20 leaves): fair comparison for light: 24 vs 10.');
        } else {
          line2 = B('Khác hai điều kiện (cả số lá lẫn đèn): chưa biết điều nào gây ra chênh lệch.',
            'Two conditions differ (both leaves and lamp): cannot tell which caused the difference.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Muốn kết luận về một yếu tố, chỉ được cho yếu tố đó khác nhau', 'To test one factor, vary only that factor'),
      lines: [
        B('Ở bảng của Minh, cành A và B khác nhau cả số lá (20 và 10) lẫn khoảng cách đèn (10 cm và 30 cm), nên dù 24 và 5 chênh lệch rất lớn vẫn chưa biết yếu tố nào gây ra.',
          'In Minh’s table, sprigs A and B differ in both leaf count (20 vs 10) and lamp distance (10 cm vs 30 cm), so even a large gap (24 vs 5) cannot isolate the cause.'),
        B('Khi giữ cùng 20 lá và chỉ đổi đèn (10 cm và 30 cm), ta có so sánh công bằng cho ánh sáng (24 và 10 bọt/phút, số giả sử).',
          'Keeping 20 leaves fixed and changing only lamp distance (10 cm vs 30 cm) gives a fair test for light (24 vs 10 bubbles/min, simulated data).'),
        B('Khi giữ đèn cùng 10 cm và chỉ đổi số lá (20 lá và 10 lá), ta có so sánh công bằng cho số lá (24 và 12 bọt/phút, số giả sử).',
          'Keeping the lamp at 10 cm and changing only leaf count (20 vs 10 leaves) gives a fair test for leaf count (24 vs 12 bubbles/min, simulated data).')
      ],
      limit: B('Đèn đặt gần còn làm nước ấm lên, nên "chỉ khác khoảng cách đèn" chỉ thật sự công bằng khi giữ nhiệt độ nước như nhau (ví dụ đặt cốc nước chắn nhiệt giữa đèn và cốc rong). Một lần đo chưa chắc, cần làm lại vài lần; số bọt chỉ là cách đo gần đúng lượng oxygen.',
        'A closer lamp also warms the water, so "only lamp distance differs" is truly fair only when water temperature stays equal (e.g., placing a heat-shield beaker of water between the lamp and pondweed). One trial is not enough; repeat measurements, and note that bubble count only approximates oxygen volume.')
    },
    transfer: [
      {
        id: 'xp-pf-table',
        question: B('Bảng số giả sử (đèn cùng đặt cách 10 cm, cùng nhiệt độ nước): cành 10 lá nhả 12 bọt/phút; cành 20 lá nhả 24 bọt/phút; cành 30 lá nhả 36 bọt/phút. So sánh này công bằng cho điều kiện nào?',
          'Simulated table (all lamps at 10 cm, same water temperature): 10 leaves -> 12 bubbles/min; 20 leaves -> 24 bubbles/min; 30 leaves -> 36 bubbles/min. Which factor is fairly tested?'),
        options: [
          { text: B('Số lá của cành rong', 'Number of pondweed leaves') },
          { text: B('Khoảng cách đặt đèn', 'Distance to the lamp'),
            hint: B('Khoảng cách đèn ở cả ba cành đều là 10 cm. Một điều kiện giữ giống nhau ở mọi lần đo có đang được kiểm tra không?',
              'Lamp distance is 10 cm in all three trials. Can a factor held constant be the one tested?') },
          { text: B('Nhiệt độ của nước', 'Temperature of the water'),
            hint: B('Nhiệt độ nước được giữ như nhau ở cả ba cành; hãy tìm điều kiện duy nhất thay đổi trong bảng.',
              'Water temperature is kept the same across all three; look for the single condition that changes.') },
          { text: B('Cả số lá lẫn ánh sáng', 'Both leaf count and light'),
            hint: B('Trong bảng có mấy điều kiện thay đổi giữa ba cành rong? Đèn có đổi khoảng cách không?',
              'How many conditions change across the three sprigs? Does lamp distance change?') }
        ],
        correct: 0,
        proof: B('Khoảng cách đèn (10 cm) và nhiệt độ nước đều giữ nguyên; chỉ có số lá thay đổi (10, 20, 30 lá) nên đây là so sánh công bằng cho số lá.',
          'Lamp distance (10 cm) and water temperature stay fixed; only leaf count changes (10, 20, 30), so this is a fair test for leaf count.')
      },
      {
        id: 'xp-pf-temp',
        question: B('Bạn Hà đặt cốc C (20 lá, đèn 10 cm, nước 35 °C) cạnh cốc D (20 lá, đèn 30 cm, nước 25 °C), thấy cốc C nhiều bọt hơn rồi kết luận "ánh sáng mạnh làm quang hợp nhanh hơn". Thí nghiệm của Hà sai ở điểm nào?',
          'Ha compares cup C (20 leaves, lamp 10 cm, water 35 °C) with cup D (20 leaves, lamp 30 cm, water 25 °C), sees more bubbles in C, and concludes "stronger light speeds up photosynthesis." What is wrong with Ha’s test?'),
        options: [
          { text: B('Nhiệt độ nước cũng khác nhau nên chưa tách riêng được ánh sáng', 'Water temperature also differs, so light is not isolated') },
          { text: B('Số lá của hai cành rong khác nhau nên chưa tách riêng được ánh sáng', 'Leaf counts differ between sprigs, so light is not isolated'),
            hint: B('Kiểm tra lại dữ liệu của cốc C và cốc D: số lá của hai cành có khác nhau không?',
              'Check the data for cups C and D again: do their leaf counts differ?') },
          { text: B('Khoảng cách đèn giữa hai cốc giống nhau nên không thấy sự khác biệt', 'Lamp distances are the same, so no difference can appear'),
            hint: B('Cốc C đặt đèn cách 10 cm còn cốc D đặt đèn cách 30 cm. Hãy kiểm tra xem ngoài đèn còn điều kiện nào khác nữa không.',
              'Cup C has the lamp at 10 cm and cup D at 30 cm. Check whether any other condition also differs.') },
          { text: B('Kết luận của Hà hoàn toàn đúng mà không cần giữ thêm điều kiện nào', 'Ha’s conclusion is completely valid with no extra control needed'),
            hint: B('Con hãy so từng điều kiện của cốc C và cốc D (số lá, khoảng cách đèn, nhiệt độ nước) xem có mấy điều kiện khác nhau.',
              'Compare each condition of cup C and cup D (leaves, lamp distance, water temperature) to see how many differ.') }
        ],
        correct: 0,
        proof: B('Cốc C và cốc D khác nhau hai điều kiện cùng lúc: khoảng cách đèn (10 cm và 30 cm) và nhiệt độ nước (35 °C và 25 °C), nên chưa thể kết luận riêng về ánh sáng.',
          'Cups C and D differ in two conditions at once: lamp distance (10 cm vs 30 cm) and water temperature (35 °C vs 25 °C), so light cannot be isolated.')
      },
      {
        id: 'xp-pf-design',
        question: B('Từ cành A (20 lá, đèn 10 cm, nước 28 °C), muốn kiểm tra riêng ảnh hưởng của ánh sáng thì cần đặt cành so sánh như thế nào?',
          'Starting from sprig A (20 leaves, lamp 10 cm, water 28 °C), how should you set up the comparison sprig to test light alone?'),
        options: [
          { text: B('20 lá, đèn 30 cm, nước 28 °C', '20 leaves, lamp 30 cm, water 28 °C') },
          { text: B('10 lá, đèn 30 cm, nước 28 °C', '10 leaves, lamp 30 cm, water 28 °C'),
            hint: B('Cặp này thay đổi cả khoảng cách đèn lẫn số lá. Muốn kiểm tra riêng ánh sáng thì cần giữ nguyên những điều kiện nào?',
              'This pair changes both lamp distance and leaf count. Which conditions must stay fixed to test light alone?') },
          { text: B('20 lá, đèn 10 cm, nước 28 °C', '20 leaves, lamp 10 cm, water 28 °C'),
            hint: B('Cặp này giống hệt cành A ở mọi điều kiện; làm vậy có thay đổi được ánh sáng để so sánh không?',
              'This setup is identical to sprig A in every way; does it change light for comparison?') },
          { text: B('20 lá, đèn 30 cm, nước 35 °C', '20 leaves, lamp 30 cm, water 35 °C'),
            hint: B('Nhiệt độ nước đã đổi từ 28 °C sang 35 °C. Nếu đổi thêm nhiệt độ thì còn tách riêng được ánh sáng không?',
              'Water temperature changed from 28 °C to 35 °C. Can you isolate light if temperature also changes?') }
        ],
        correct: 0,
        proof: B('Giữ nguyên số lá (20 lá) và nhiệt độ nước (28 °C), chỉ thay đổi khoảng cách đèn (từ 10 cm sang 30 cm) để tách riêng ảnh hưởng của ánh sáng.',
          'Keep leaf count (20 leaves) and water temperature (28 °C) constant, varying only lamp distance (10 cm to 30 cm) to isolate light.')
      }
    ],
    done: B('So sánh công bằng chỉ thay đổi đúng một điều kiện cần kiểm tra và giữ nguyên mọi điều kiện khác; khi hai điều kiện cùng khác thì chưa thể kết luận nguyên nhân.',
      'A fair test changes only the one factor being tested while keeping all other conditions constant; when two factors change together, no causal conclusion can be drawn.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
