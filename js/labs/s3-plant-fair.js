/* Phòng thử · TNXH 3 · s3-plant-fair · bài s3-plant-parts · kỹ năng s3-pp-needs (Lô VD-2).
 * Fair test for plant needs (light & water): Pot A fixed (sun, watered). Pot B: light in ['sun','dark'], water in ['yes','no'] -> 4 combos.
 * Approx. results after 7 days: (sun,yes) healthy green; (dark,yes) tall thin pale yellow; (sun,no) wilted green; (dark,no) wilted yellow.
 * SVG viewBox 400x470, Vietnamese text >= 22, orange border on B conditions differing from A, exact data-leaf & data-state attributes.
 * Grade 3 rule (luật 43): no %, no decimals, no >= or <= anywhere in vi or en.
 * Question ids xp-pn-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Tự nhiên và Xã hội 3 Kết nối tri thức (chủ đề Thực vật và động vật), REPO-GOC commit 8f71218 (lessons/s3-plant-parts/lesson.js); lời và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', POT_C = '#c2410c', POT_RIM = '#ea580c';
  var GREEN = '#16a34a', GREEN_D = '#15803d', PALE = '#fde047', PALE_D = '#a16207';
  var DIFF_C = '#ea580c', SAME_C = '#94a3b8', BLUE = '#0284c7';

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function stateOf(light, water) {
    if (light === 'sun' && water === 'yes') return 'healthy';
    if (light === 'dark' && water === 'yes') return 'etiolated';
    if (light === 'sun' && water === 'no') return 'wilted_green';
    return 'wilted_yellow';
  }

  function drawSun(cx, cy) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="12" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      var x1 = (cx + 15 * Math.cos(a)).toFixed(1), y1 = (cy + 15 * Math.sin(a)).toFixed(1);
      var x2 = (cx + 21 * Math.cos(a)).toFixed(1), y2 = (cy + 21 * Math.sin(a)).toFixed(1);
      s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>';
    }
    return s;
  }

  function drawDrops(cx, cy) {
    var pts = [[cx - 10, cy], [cx + 8, cy + 8], [cx - 4, cy + 18]];
    var s = '';
    for (var i = 0; i < pts.length; i++) {
      var x = pts[i][0], y = pts[i][1];
      s += '<path d="M ' + x + ' ' + (y - 7) + ' C ' + (x + 5) + ' ' + (y - 1) + ' ' + (x + 5) + ' ' + (y + 5) + ' ' + x + ' ' + (y + 5) +
        ' C ' + (x - 5) + ' ' + (y + 5) + ' ' + (x - 5) + ' ' + (y - 1) + ' ' + x + ' ' + (y - 7) + ' Z" fill="#38bdf8" stroke="' + BLUE + '" stroke-width="1.5"/>';
    }
    return s;
  }

  function drawPlant(cx, soilY, tag, st) {
    var s = '';
    if (st === 'healthy') {
      // Sturdy green stem + 4 green leaves
      s += '<line x1="' + cx + '" y1="' + soilY + '" x2="' + cx + '" y2="' + (soilY - 62) + '" stroke="' + GREEN_D + '" stroke-width="6" stroke-linecap="round"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx - 17) + '" cy="' + (soilY - 34) + '" rx="14" ry="7" transform="rotate(-22 ' + (cx - 17) + ' ' + (soilY - 34) + ')" fill="' + GREEN + '" stroke="' + GREEN_D + '" stroke-width="1.8"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx + 17) + '" cy="' + (soilY - 34) + '" rx="14" ry="7" transform="rotate(22 ' + (cx + 17) + ' ' + (soilY - 34) + ')" fill="' + GREEN + '" stroke="' + GREEN_D + '" stroke-width="1.8"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx - 15) + '" cy="' + (soilY - 58) + '" rx="13" ry="6.5" transform="rotate(-18 ' + (cx - 15) + ' ' + (soilY - 58) + ')" fill="' + GREEN + '" stroke="' + GREEN_D + '" stroke-width="1.8"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx + 15) + '" cy="' + (soilY - 58) + '" rx="13" ry="6.5" transform="rotate(18 ' + (cx + 15) + ' ' + (soilY - 58) + ')" fill="' + GREEN + '" stroke="' + GREEN_D + '" stroke-width="1.8"/>';
    } else if (st === 'etiolated') {
      // Tall thin pale stem + 4 small pale yellow leaves
      s += '<path d="M ' + cx + ' ' + soilY + ' Q ' + (cx + 6) + ' ' + (soilY - 50) + ' ' + (cx - 2) + ' ' + (soilY - 96) + '" fill="none" stroke="#d9d36a" stroke-width="3.5" stroke-linecap="round"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx - 11) + '" cy="' + (soilY - 62) + '" rx="9" ry="4.5" transform="rotate(-15 ' + (cx - 11) + ' ' + (soilY - 62) + ')" fill="' + PALE + '" stroke="' + PALE_D + '" stroke-width="1.5"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx + 13) + '" cy="' + (soilY - 62) + '" rx="9" ry="4.5" transform="rotate(15 ' + (cx + 13) + ' ' + (soilY - 62) + ')" fill="' + PALE + '" stroke="' + PALE_D + '" stroke-width="1.5"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx - 13) + '" cy="' + (soilY - 94) + '" rx="8.5" ry="4.5" transform="rotate(-12 ' + (cx - 13) + ' ' + (soilY - 94) + ')" fill="' + PALE + '" stroke="' + PALE_D + '" stroke-width="1.5"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx + 9) + '" cy="' + (soilY - 94) + '" rx="8.5" ry="4.5" transform="rotate(12 ' + (cx + 9) + ' ' + (soilY - 94) + ')" fill="' + PALE + '" stroke="' + PALE_D + '" stroke-width="1.5"/>';
    } else if (st === 'wilted_green') {
      // Bent drooping stem + 4 green drooping leaves
      s += '<path d="M ' + cx + ' ' + soilY + ' Q ' + (cx + 6) + ' ' + (soilY - 38) + ' ' + (cx + 28) + ' ' + (soilY - 24) + '" fill="none" stroke="' + GREEN_D + '" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx - 8) + '" cy="' + (soilY - 22) + '" rx="11" ry="5.5" transform="rotate(-55 ' + (cx - 8) + ' ' + (soilY - 22) + ')" fill="' + GREEN + '" stroke="' + GREEN_D + '" stroke-width="1.6"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx + 12) + '" cy="' + (soilY - 20) + '" rx="11" ry="5.5" transform="rotate(55 ' + (cx + 12) + ' ' + (soilY - 20) + ')" fill="' + GREEN + '" stroke="' + GREEN_D + '" stroke-width="1.6"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx + 22) + '" cy="' + (soilY - 12) + '" rx="10" ry="5" transform="rotate(68 ' + (cx + 22) + ' ' + (soilY - 12) + ')" fill="' + GREEN + '" stroke="' + GREEN_D + '" stroke-width="1.6"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx + 34) + '" cy="' + (soilY - 12) + '" rx="10" ry="5" transform="rotate(75 ' + (cx + 34) + ' ' + (soilY - 12) + ')" fill="' + GREEN + '" stroke="' + GREEN_D + '" stroke-width="1.6"/>';
    } else {
      // wilted_yellow: drooping pale stem + 4 yellow drooping leaves
      s += '<path d="M ' + cx + ' ' + soilY + ' Q ' + (cx + 5) + ' ' + (soilY - 36) + ' ' + (cx + 28) + ' ' + (soilY - 20) + '" fill="none" stroke="' + PALE_D + '" stroke-width="4" stroke-linecap="round"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx - 8) + '" cy="' + (soilY - 20) + '" rx="10" ry="5" transform="rotate(-55 ' + (cx - 8) + ' ' + (soilY - 20) + ')" fill="' + PALE + '" stroke="' + PALE_D + '" stroke-width="1.5"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx + 12) + '" cy="' + (soilY - 18) + '" rx="10" ry="5" transform="rotate(55 ' + (cx + 12) + ' ' + (soilY - 18) + ')" fill="' + PALE + '" stroke="' + PALE_D + '" stroke-width="1.5"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx + 22) + '" cy="' + (soilY - 10) + '" rx="9.5" ry="4.8" transform="rotate(68 ' + (cx + 22) + ' ' + (soilY - 10) + ')" fill="' + PALE + '" stroke="' + PALE_D + '" stroke-width="1.5"/>';
      s += '<ellipse data-leaf="' + tag + '" cx="' + (cx + 34) + '" cy="' + (soilY - 10) + '" rx="9.5" ry="4.8" transform="rotate(75 ' + (cx + 34) + ' ' + (soilY - 10) + ')" fill="' + PALE + '" stroke="' + PALE_D + '" stroke-width="1.5"/>';
    }
    return s;
  }

  function stateShortVi(st) {
    if (st === 'healthy') return 'xanh tốt';
    if (st === 'etiolated') return 'cao, vàng';
    if (st === 'wilted_green') return 'héo, xanh';
    return 'héo, vàng';
  }
  function stateShortEn(st) {
    if (st === 'healthy') return 'green';
    if (st === 'etiolated') return 'tall, pale';
    if (st === 'wilted_green') return 'wilted green';
    return 'wilted pale';
  }

  function drawPotPanel(cx, tag, light, water, diffLight, diffWater) {
    var st = stateOf(light, water);
    var x0 = cx - 88, boxW = 176;
    var bgFill = light === 'dark' ? '#334155' : '#f0f9ff';
    var soilY = 212;
    var s = '<g data-pot="' + tag + '" data-light="' + light + '" data-water="' + water + '" data-state="' + st + '">';

    // Environment panel (sunlit window vs dark cupboard)
    s += '<rect x="' + x0 + '" y="76" width="' + boxW + '" height="186" rx="12" fill="' + bgFill + '" stroke="#94a3b8" stroke-width="2"/>';
    if (light === 'sun') {
      s += drawSun(cx - 52, 108);
    }
    if (water === 'yes') {
      s += drawDrops(cx + 52, 104);
    }

    // Plant + pot
    s += drawPlant(cx, soilY, tag, st);
    s += '<path d="M ' + (cx - 34) + ' ' + soilY + ' L ' + (cx + 34) + ' ' + soilY + ' L ' + (cx + 26) + ' ' + (soilY + 40) + ' L ' + (cx - 26) + ' ' + (soilY + 40) + ' Z" fill="' + POT_C + '" stroke="#7c2d12" stroke-width="2"/>';
    s += '<rect x="' + (cx - 38) + '" y="' + (soilY - 8) + '" width="76" height="10" rx="3" fill="' + POT_RIM + '" stroke="#7c2d12" stroke-width="2"/>';

    // Short state caption below panel
    var cap = tag === 'a' ? 'A' : 'B';
    s += T(cx, 288, cap + ': ' + stateShortVi(st), cap + ': ' + stateShortEn(st), { size: 22, weight: 700, fill: INK, anchor: 'middle' });

    // Badge 1: Light
    s += '<rect ' + (diffLight ? 'data-diff-light="1" ' : '') + 'x="' + x0 + '" y="336" width="' + boxW + '" height="54" rx="10" fill="' +
      (diffLight ? '#fff7ed' : '#f8fafc') + '" stroke="' + (diffLight ? DIFF_C : SAME_C) + '" stroke-width="' + (diffLight ? '3' : '1.5') + '"/>';
    s += T(cx, 360, light === 'sun' ? 'Chỗ sáng' : 'Chỗ tối', light === 'sun' ? 'In light' : 'In dark',
      { size: 22, weight: 700, fill: diffLight ? DIFF_C : INK, anchor: 'middle' });

    // Badge 2: Water
    s += '<rect ' + (diffWater ? 'data-diff-water="1" ' : '') + 'x="' + x0 + '" y="400" width="' + boxW + '" height="54" rx="10" fill="' +
      (diffWater ? '#fff7ed' : '#f8fafc') + '" stroke="' + (diffWater ? DIFF_C : SAME_C) + '" stroke-width="' + (diffWater ? '3' : '1.5') + '"/>';
    s += T(cx, 424, water === 'yes' ? 'Có tưới' : 'Không tưới', water === 'yes' ? 'Watered' : 'No water',
      { size: 22, weight: 700, fill: diffWater ? DIFF_C : INK, anchor: 'middle' });

    s += '</g>';
    return s;
  }

  function drawScene(lightB, waterB, showDiff) {
    var diffL = showDiff && (lightB !== 'sun');
    var diffW = showDiff && (waterB !== 'yes');
    var s = T(200, 26, 'Kết quả gần đúng sau 7 ngày', 'Approx. result after 7 days', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    s += drawPotPanel(104, 'a', 'sun', 'yes', false, false);
    s += drawPotPanel(296, 'b', lightB, waterB, diffL, diffW);
    return svg(400, 466, s);
  }

  KL.labs.define({
    id: 's3-plant-fair',
    lesson: 's3-plant-parts',
    skill: 's3-pp-needs',
    minutes: [1, 3, 2],
    use: B('Thử đổi ánh sáng và nước tưới cho chậu đậu B để nhận ra chỉ khi hai chậu khác đúng một điều kiện mới biết chắc nguyên nhân.',
      'Change light and water for bean pot B to see that only when two pots differ in one condition can we tell the cause.'),
    hero: {
      tag: B('So sánh công bằng', 'Fair comparison'),
      question: B('Cây đậu của Mai bị héo. Vì thiếu nước, hay vì thiếu ánh sáng?',
        'Mai’s bean plant wilted. Is it from lack of water, or lack of light?'),
      lead: B('Đổi chỗ đặt và việc tưới nước cho chậu B rồi xem cặp nào giúp con biết chắc nguyên nhân.',
        'Change where pot B sits and whether it gets water to see which pair reveals the real cause.')
    },
    base: {
      text: B('Mai trồng hai chậu đậu giống nhau, cùng loại đất. Chậu A để cạnh cửa sổ, tưới mỗi ngày. Chậu B để trong tủ tối, không tưới. Sau 7 ngày chậu A xanh tốt, chậu B héo và vàng. Mai kết luận: "Cây B héo vì thiếu nước."',
        'Mai plants two identical bean pots with the same soil. Pot A sits by a sunny window and is watered daily. Pot B sits in a dark cupboard with no water. After 7 days, pot A is green and healthy while pot B is wilted and yellow. Mai concludes: "Plant B wilted because it lacked water."'),
      draw: function () { return drawScene('dark', 'no', false); },
      alt: B('Hai chậu đậu sau 7 ngày (kết quả gần đúng): chậu A chỗ sáng, có tưới thì xanh tốt; chậu B chỗ tối, không tưới thì héo và vàng.',
        'Two bean pots after 7 days (approx. result): pot A in light with water is green; pot B in dark without water is wilted and yellow.')
    },
    predict: {
      question: B('Kết luận của Mai về nguyên nhân cây B héo như thế nào?',
        'What do you think of Mai’s conclusion about why plant B wilted?'),
      options: [
        B('Chưa đủ căn cứ', 'Not enough evidence'),
        B('Đúng rồi', 'Correct'),
        B('Sai, cây héo vì thiếu ánh sáng', 'Wrong, it wilted from lack of light')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi ánh sáng và nước tưới cho chậu B', 'Change light and water for pot B'),
      keep: B('Giữ nguyên chậu A (chỗ sáng, có tưới mỗi ngày), cùng giống đậu, cùng cỡ chậu và cùng loại đất.',
        'Keep pot A fixed (in light, watered daily), with the same bean seeds, pot size, and soil.'),
      controls: [
        {
          id: 'light', kind: 'choice',
          label: B('Ánh sáng của chậu B', 'Light for pot B'),
          values: ['sun', 'dark'], start: 'dark',
          text: function (v) { return v === 'sun' ? B('Chỗ sáng', 'In light') : B('Chỗ tối', 'In dark'); },
          spec: {
            change: B('nơi đặt chậu B có ánh sáng hay trong tối', 'whether pot B is in light or dark'),
            unit: B('chỗ đặt', 'placement'),
            range: B('chỗ sáng hoặc chỗ tối', 'in light or in dark'),
            keep: B('chậu A (chỗ sáng, có tưới), việc tưới của chậu B đang chọn, giống đậu và đất', 'pot A (in light, watered), selected watering of B, bean seeds, and soil'),
            rule: B('khi có tưới, chậu trong tối mọc cao vống, mảnh và lá vàng nhạt (kết quả gần đúng)', 'when watered, a plant in the dark grows tall, thin, and pale yellow (approx. result)')
          }
        },
        {
          id: 'water', kind: 'choice',
          label: B('Nước tưới của chậu B', 'Water for pot B'),
          values: ['yes', 'no'], start: 'no',
          text: function (v) { return v === 'yes' ? B('Có tưới', 'Watered') : B('Không tưới', 'No water'); },
          spec: {
            change: B('chậu B có được tưới nước mỗi ngày hay không', 'whether pot B is watered daily'),
            unit: B('việc tưới', 'watering'),
            range: B('có tưới hoặc không tưới', 'watered or no water'),
            keep: B('chậu A (chỗ sáng, có tưới), ánh sáng của chậu B đang chọn, giống đậu và đất', 'pot A (in light, watered), selected light of B, bean seeds, and soil'),
            rule: B('khi không tưới, cây bị héo rũ sau 7 ngày (kết quả gần đúng)', 'without water, the plant wilts after 7 days (approx. result)')
          }
        }
      ],
      draw: function (v) { return drawScene(v.light, v.water, true); },
      alt: function (v) {
        var st = stateOf(v.light, v.water);
        return B('Kết quả gần đúng sau 7 ngày: chậu A xanh tốt; chậu B (' + (v.light === 'sun' ? 'chỗ sáng' : 'chỗ tối') + ', ' +
          (v.water === 'yes' ? 'có tưới' : 'không tưới') + ') ' + stateShortVi(st) + '.',
          'Approx. result after 7 days: pot A is green; pot B (' + (v.light === 'sun' ? 'in light' : 'in dark') + ', ' +
          (v.water === 'yes' ? 'watered' : 'no water') + ') is ' + stateShortEn(st) + '.');
      },
      readout: function (v) {
        var st = stateOf(v.light, v.water);
        var line1, line2;
        if (st === 'healthy') {
          line1 = B('Kết quả gần đúng sau 7 ngày: chậu B xanh tốt, giống chậu A.',
            'Approx. result after 7 days: pot B is green and healthy, like pot A.');
          line2 = B('Giống hệt chậu A: chỉ để làm lại, chưa kiểm tra được riêng thứ nào.',
            'Identical to pot A: only repeats the setup without testing a separate need.');
        } else if (st === 'etiolated') {
          line1 = B('Kết quả gần đúng sau 7 ngày: chậu B thân cao vống, mảnh, lá vàng nhạt.',
            'Approx. result after 7 days: pot B has a tall thin stem and pale yellow leaves.');
          line2 = B('Chỉ khác ánh sáng: so sánh công bằng cho ánh sáng.',
            'Only light differs: a fair comparison for light.');
        } else if (st === 'wilted_green') {
          line1 = B('Kết quả gần đúng sau 7 ngày: chậu B héo rũ, lá còn xanh.',
            'Approx. result after 7 days: pot B is wilted with leaves still green.');
          line2 = B('Chỉ khác nước tưới: so sánh công bằng cho nước.',
            'Only water differs: a fair comparison for water.');
        } else {
          line1 = B('Kết quả gần đúng sau 7 ngày: chậu B héo và vàng.',
            'Approx. result after 7 days: pot B is wilted and yellow.');
          line2 = B('Khác cả hai điều kiện (ánh sáng và nước): chưa biết điều nào gây ra.',
            'Both conditions differ (light and water): cannot tell which one caused it.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Muốn biết cây có cần một thứ không, chỉ cho hai chậu khác đúng thứ đó', 'To test if a plant needs something, let the two pots differ in only that thing'),
      lines: [
        B('Chậu A và chậu B của Mai khác cả ánh sáng lẫn nước tưới, nên dù cây B héo và vàng vẫn chưa biết là do thiếu nước hay thiếu ánh sáng.',
          'Mai’s pots A and B differ in both light and water, so even though plant B wilted and yellowed, we cannot tell which lack caused it.'),
        B('Khi đặt cả hai chậu ở chỗ sáng và chỉ bỏ tưới chậu B, ta so sánh công bằng cho nước. Khi tưới cả hai chậu như nhau và chỉ đặt chậu B trong tối, ta so sánh công bằng cho ánh sáng.',
          'Putting both in light and withholding water from B tests water fairly. Watering both equally and putting only B in the dark tests light fairly.'),
        B('Ngoài ánh sáng và nước, hai chậu vẫn phải cùng loại cây, cùng cỡ chậu và cùng loại đất thì so sánh mới công bằng.',
          'Besides light and water, both pots must still have the same kind of plant, same pot size, and same soil for a fair comparison.')
      ],
      limit: B('Cây cần cả nước lẫn ánh sáng; cây trong tối cao vống là đang vươn tìm ánh sáng, không phải khỏe hơn. Một lần thử chưa chắc, nên trồng vài chậu mỗi loại để kiểm tra.',
        'Plants need both water and light; a tall plant in the dark is stretching for light, not healthier. One trial may vary, so growing a few pots of each kind helps check.')
    },
    transfer: [
      {
        id: 'xp-pn-test',
        question: B('Nam trồng hai chậu đậu giống nhau, cùng loại đất, cùng để chỗ sáng. Chậu 1 tưới mỗi ngày, chậu 2 không tưới. Nam đang kiểm tra điều gì?',
          'Nam grows two identical bean pots in the same soil and same sunny spot. Pot 1 is watered daily; pot 2 gets no water. What is Nam testing?'),
        options: [
          { text: B('Cây có cần nước không', 'Whether plants need water') },
          { text: B('Cây có cần ánh sáng không', 'Whether plants need light'),
            hint: B('Con xem lại chỗ đặt của cả hai chậu: ánh sáng của chậu 1 và chậu 2 có khác nhau không?',
              'Check where both pots are placed: does the light differ between pot 1 and pot 2?') },
          { text: B('Cây có cần đất không', 'Whether plants need soil'),
            hint: B('Cả hai chậu đều dùng cùng loại đất. Con hãy tìm điều kiện duy nhất khác nhau giữa chậu 1 và chậu 2.',
              'Both pots use the same soil. Look for the one condition that differs between pot 1 and pot 2.') },
          { text: B('Cây có cần cả nước lẫn ánh sáng không', 'Whether plants need both water and light'),
            hint: B('Đếm xem giữa chậu 1 và chậu 2 có mấy điều kiện khác nhau.',
              'Count how many conditions differ between pot 1 and pot 2.') }
        ],
        correct: 0,
        proof: B('Hai chậu giống nhau về cây, đất và ánh sáng; chỉ khác mỗi việc có tưới hay không tưới nên Nam đang kiểm tra cây có cần nước không.',
          'Both pots match in plant, soil, and light; only watering differs, so Nam is testing whether plants need water.')
      },
      {
        id: 'xp-pn-error',
        question: B('Lan để chậu C cạnh cửa sổ có bón phân, còn chậu D trong góc tối không bón phân (cùng cây, cùng đất, cùng tưới). Chậu C xanh tốt hơn, Lan nói: "Cây cần phân bón." Nhận xét nào đúng?',
          'Lan puts pot C by a window with fertiliser and pot D in a dark corner without fertiliser (same plant, soil, water). Pot C grows better and Lan says: "Plants need fertiliser." Which statement is right?'),
        options: [
          { text: B('Chậu C và D khác cả ánh sáng lẫn phân bón nên chưa biết', 'Pots C and D differ in both light and fertiliser, so we cannot tell') },
          { text: B('Lan nói đúng vì chậu C được bón phân và xanh tốt hơn', 'Lan is right because pot C got fertiliser and grew greener'),
            hint: B('Ngoài phân bón, con hãy so thêm chỗ đặt của chậu C và chậu D xem có giống nhau không.',
              'Besides fertiliser, compare where pot C and pot D are placed—are they the same?') },
          { text: B('Lan nói sai vì cây tốt hơn chắc chắn do có ánh sáng', 'Lan is wrong because the better growth is surely from light'),
            hint: B('Nếu hai chậu khác nhau cả hai điều kiện, con có khẳng định chắc chắn nguyên nhân là ánh sáng được không?',
              'When two pots differ in two conditions, can you be sure light alone caused the difference?') },
          { text: B('Chậu C và D chỉ khác mỗi phân bón nên so sánh công bằng', 'Pots C and D differ only in fertiliser, so the test is fair'),
            hint: B('Đọc lại đề bài: chậu C để cạnh cửa sổ còn chậu D để ở đâu?',
              'Re-read the setup: pot C is by the window, and where is pot D?') }
        ],
        correct: 0,
        proof: B('Chậu C và D khác cùng lúc hai điều kiện là ánh sáng (cửa sổ và góc tối) và phân bón (có bón và không bón), nên chưa thể kết luận riêng do phân bón.',
          'Pots C and D differ in two conditions at once—light (window vs dark corner) and fertiliser (with vs without)—so we cannot conclude it is fertiliser alone.')
      },
      {
        id: 'xp-pn-design',
        question: B('Từ chậu A (chỗ sáng, có tưới, có bón phân), muốn kiểm tra riêng ánh sáng thì chậu so sánh phải đặt thế nào?',
          'Starting from pot A (in light, watered, with fertiliser), how must the comparison pot be set up to test light alone?'),
        options: [
          { text: B('Chỗ tối, có tưới, có bón phân', 'In dark, watered, with fertiliser') },
          { text: B('Chỗ tối, không tưới, có bón phân', 'In dark, no water, with fertiliser'),
            hint: B('Chậu này khác chậu A ở những điều kiện nào? Nếu đổi thêm nước tưới thì còn kiểm tra riêng ánh sáng được không?',
              'Which conditions differ from pot A here? Can you isolate light if water also changes?') },
          { text: B('Chỗ sáng, có tưới, có bón phân', 'In light, watered, with fertiliser'),
            hint: B('Chậu này có điều kiện nào khác chậu A không? Làm vậy có kiểm tra được ánh sáng không?',
              'Does anything differ from pot A here? Can that test light?') },
          { text: B('Chỗ tối, có tưới, không bón phân', 'In dark, watered, no fertiliser'),
            hint: B('So từng điều kiện với chậu A: ngoài ánh sáng, chậu này còn đổi thêm thứ gì nữa?',
              'Compare each condition with pot A: besides light, what else changed?') }
        ],
        correct: 0,
        proof: B('Muốn kiểm tra riêng ánh sáng, chỉ đổi chỗ sáng thành chỗ tối và giữ nguyên có tưới, có bón phân giống chậu A.',
          'To test light alone, change only light to dark and keep watering and fertiliser the same as pot A.')
      }
    ],
    done: B('Muốn biết cây có cần một thứ không, so hai chậu chỉ khác đúng thứ đó và giữ nguyên mọi thứ còn lại như giống cây, cỡ chậu, đất, nước hay ánh sáng.',
      'To test if a plant needs something, compare two pots that differ in only that one thing while keeping plant type, pot size, soil, water, or light the same.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
