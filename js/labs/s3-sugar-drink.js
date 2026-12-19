/* Phòng thử · TNXH 3 · s3-sugar-drink · bài s3-breakfast-budget · kỹ năng s3-bb-groups (Lô VD-10).
 * Reading nutrition labels and converting grams of sugar to 4 g sugar cubes (no brand names).
 * Simulated label data ("nhãn giả sử"), grams of sugar per 1 item (4 g per cube):
 *   water   (nước lọc, 500 ml):           0 g ->  0 cubes
 *   tea     (trà xanh có thêm đường, 250 ml): 12 g ->  3 cubes
 *   orange  (nước cam có thêm đường, 250 ml): 24 g ->  6 cubes
 *   soda    (nước ngọt có ga, 330 ml):   36 g ->  9 cubes
 *   milktea (trà sữa, 500 ml):           40 g -> 10 cubes
 * Controls: drink (5 choices) x count (1 or 2) = 10 combos. Reference mark: 25 g/day (~6 cubes).
 * Equal case: 2 bottles of green tea with added sugar (24 g, 6 cubes) = 1 carton of orange drink with added sugar (24 g, 6 cubes).
 * Grade 3 rules: font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-sd-* are new and appear in no lesson.
 * Nguồn tham khảo: REPO-GOC commit 8f71218 (lessons/s3-breakfast-budget/lesson.js), khuyến cáo hạn chế đường thêm vào dưới 25 g mỗi ngày cho trẻ em của Hiệp hội Tim mạch Hoa Kỳ (AHA, 2016) và khuyến nghị giảm đường tự do của Tổ chức Y tế Thế giới (WHO, 2015) dùng làm mốc tham khảo (đọc ngày 19/12/2026, không sao chép nguyên văn); không nêu tên hãng; lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  var REF_GRAMS = 25;
  var CUBE_GRAMS = 4;

  var DRINKS = {
    water:   { name: B('Nước lọc', 'Plain water'),               unit: B('chai', 'bottle'), vol: 500, g: 0,  color: '#38bdf8', stroke: '#0284c7', kind: 'bottle' },
    tea:     { name: B('Trà xanh có thêm đường', 'Green tea with added sugar'), unit: B('chai', 'bottle'), vol: 250, g: 12, color: '#bbf7d0', stroke: '#15803d', kind: 'bottle' },
    orange:  { name: B('Nước cam có thêm đường', 'Orange drink with added sugar'), unit: B('hộp', 'carton'), vol: 250, g: 24, color: '#fdba74', stroke: '#c2410c', kind: 'carton' },
    soda:    { name: B('Nước ngọt có ga', 'Fizzy soda'),         unit: B('chai', 'bottle'), vol: 330, g: 36, color: '#fca5a5', stroke: '#b91c1c', kind: 'bottle' },
    milktea: { name: B('Trà sữa', 'Milk tea'),                   unit: B('ly',   'cup'),    vol: 500, g: 40, color: '#fcd34d', stroke: '#92400e', kind: 'cup' }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function drawOneContainer(d, cx, cy, scale) {
    var s = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + scale + ')">';
    if (d.kind === 'carton') {
      s += '<rect x="-22" y="-36" width="44" height="76" rx="6" fill="' + d.color + '" stroke="' + d.stroke + '" stroke-width="2.6"/>';
      s += '<polygon points="-22,-36 0,-52 22,-36" fill="' + d.color + '" stroke="' + d.stroke + '" stroke-width="2.4"/>';
      s += '<rect x="-14" y="-12" width="28" height="24" rx="4" fill="#ffffff" stroke="' + d.stroke + '" stroke-width="1.6"/>';
    } else if (d.kind === 'bottle') {
      s += '<rect x="-10" y="-54" width="20" height="16" rx="3" fill="' + d.stroke + '"/>';
      s += '<rect x="-20" y="-38" width="40" height="78" rx="12" fill="' + d.color + '" stroke="' + d.stroke + '" stroke-width="2.6"/>';
      s += '<rect x="-14" y="-12" width="28" height="24" rx="4" fill="#ffffff" stroke="' + d.stroke + '" stroke-width="1.6"/>';
    } else {
      // Milk tea cup with straw and tapioca dots
      s += '<line x1="6" y1="-62" x2="-4" y2="-36" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>';
      s += '<polygon points="-24,-36 24,-36 18,40 -18,40" fill="' + d.color + '" stroke="' + d.stroke + '" stroke-width="2.6"/>';
      s += '<ellipse cx="0" cy="-36" rx="24" ry="6" fill="#fef3c7" stroke="' + d.stroke + '" stroke-width="2"/>';
      s += '<circle cx="-8" cy="28" r="4" fill="#78350f"/><circle cx="2" cy="30" r="4" fill="#78350f"/><circle cx="10" cy="26" r="4" fill="#78350f"/>';
    }
    s += '</g>';
    return s;
  }

  function drawCubes(cubes) {
    var s = '<rect x="136" y="64" width="250" height="172" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    if (cubes === 0) {
      s += T(261, 146, '0 viên đường', '0 sugar cubes', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
      return s;
    }
    // 5 cubes per row, max 20 cubes (4 rows x 5 cols)
    var cols = 5;
    var pitchX = 38;
    var pitchY = 34;
    var startX = 172;
    var startY = 82;
    for (var i = 0; i < cubes; i++) {
      var col = i % cols;
      var row = Math.floor(i / cols);
      var x = startX + col * pitchX;
      var y = startY + row * pitchY;
      s += '<rect data-cube="' + (i + 1) + '" x="' + x + '" y="' + y + '" width="26" height="26" rx="4" fill="#fefce8" stroke="#b45309" stroke-width="2.2"/>';
      s += '<line x1="' + (x + 5) + '" y1="' + (y + 6) + '" x2="' + (x + 14) + '" y2="' + (y + 6) + '" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>';
    }
    return s;
  }

  function drawBase() {
    var d = DRINKS.orange;
    var s = '<rect width="400" height="412" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'Nước cam có thêm đường 250 ml', '250 ml orange drink, added sugar', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    s += '<rect x="14" y="64" width="114" height="172" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += drawOneContainer(d, 71, 152, 1.0);

    // Label panel showing 24 g on the right
    s += '<rect x="136" y="64" width="250" height="172" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(261, 100, 'Nhãn ghi: Đường 24 g', 'Label says: 24 g sugar', { size: 22, weight: 800, fill: ORANGE, anchor: 'middle' });
    s += T(261, 160, '1 viên đường ≈ 4 g', '1 sugar cube ≈ 4 g', { size: 22, weight: 700, fill: INK, anchor: 'middle' });

    s += '<rect x="14" y="252" width="372" height="142" rx="12" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 284, 'Bin: Nước trái cây chắc', 'Bin: Fruit juice must', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 338, 'không có đường đâu!', 'have no sugar at all!', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 412, s);
  }

  function drawModel(drinkId, count) {
    var d = DRINKS[drinkId];
    var grams = d.g * count;
    var cubes = grams / CUBE_GRAMS;
    var accent = grams === 0 ? GREEN : (grams < REF_GRAMS ? ORANGE : RED);

    var s = '<rect width="400" height="456" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, count + ' ' + d.unit.vi + ' ' + d.name.vi.toLowerCase() + ' (giả sử)',
      count + ' ' + d.name.en.toLowerCase() + ' (sim.)',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Left container box
    s += '<rect x="14" y="64" width="114" height="172" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    if (count === 1) {
      s += drawOneContainer(d, 71, 152, 1.0);
    } else {
      s += drawOneContainer(d, 48, 158, 0.78);
      s += drawOneContainer(d, 92, 150, 0.78);
    }

    // Right countable sugar cubes (5 per row)
    s += drawCubes(cubes);

    // Reference bar (0..80 g) with 25 g marker
    var trackW = 344;
    var barW = Math.round((grams / 80) * trackW);
    var refX = Math.round(28 + (REF_GRAMS / 80) * trackW); // 136
    s += '<rect x="14" y="246" width="372" height="80" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 272, grams + ' g · Mốc tham khảo 25 g', grams + ' g · 25 g reference',
      { size: 22, weight: 800, fill: accent, anchor: 'middle' });
    s += '<rect x="28" y="302" width="' + trackW + '" height="16" rx="6" fill="#f1f5f9"/>';
    s += '<rect data-bar-grams="' + grams + '" x="28" y="302" width="' + barW + '" height="16" rx="6" fill="' + accent + '"/>';
    s += '<line data-ref="25" x1="' + refX + '" y1="296" x2="' + refX + '" y2="322" stroke="#153b39" stroke-width="3" stroke-dasharray="4 2"/>';

    // Bottom readout card
    s += '<rect x="14" y="336" width="372" height="108" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 362, cubes + ' viên đường (4 g mỗi viên)', cubes + ' sugar cubes (4 g each)',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });
    if (grams < REF_GRAMS) {
      var under = REF_GRAMS - grams;
      s += T(200, 414, 'Ít hơn mốc 25 g là ' + under + ' g', under + ' g below 25 g reference',
        { size: 22, weight: 700, fill: GREEN, anchor: 'middle' });
    } else {
      var over = grams - REF_GRAMS;
      s += T(200, 414, 'Nhiều hơn mốc 25 g là ' + over + ' g', over + ' g above 25 g reference',
        { size: 22, weight: 700, fill: RED, anchor: 'middle' });
    }
    return svg(400, 456, s);
  }

  KL.labs.define({
    id: 's3-sugar-drink',
    lesson: 's3-breakfast-budget',
    skill: 's3-bb-groups',
    minutes: [1, 3, 2],
    use: B('Đọc nhãn giả sử của các loại đồ uống và đổi gam đường ra số viên đường 4 g để so với mốc tham khảo 25 g đường thêm vào mỗi ngày.',
      'Read simulated drink labels and convert grams of sugar into 4 g sugar cubes to compare with the 25 g daily added-sugar reference.'),
    hero: {
      tag: B('Đọc nhãn đồ uống', 'Reading drink labels'),
      question: B('Nước cam đóng hộp có ít đường không? Đọc nhãn rồi đếm viên đường.',
        'Is a boxed orange drink low in sugar? Read the label and count the sugar cubes.'),
      lead: B('Chọn loại đồ uống và số lượng (nhãn giả sử) rồi đếm số viên đường 4 g và so với mốc tham khảo 25 g đường thêm vào mỗi ngày.',
        'Choose a drink and serving count (simulated labels), count the 4 g sugar cubes, and compare to the 25 g daily added-sugar reference.')
    },
    base: {
      text: B('Mỗi viên đường vuông nặng khoảng 4 g. Bin cầm hộp nước cam 250 ml và nói: "Nước trái cây nên chắc không có đường." Trên nhãn giả sử ghi: có thêm đường, đường 24 g.',
        'Each sugar cube weighs about 4 g. Bin holds a 250 ml orange drink carton and says: "It is fruit juice, so it must have no sugar." The simulated label says: sugar added, 24 g sugar.'),
      draw: drawBase,
      alt: B('Hộp nước cam có thêm đường 250 ml có nhãn giả sử ghi đường 24 g, quy đổi 1 viên đường khoảng 4 g và câu nói của Bin.',
        'A 250 ml orange drink with added sugar carton with a simulated label reading 24 g sugar, 1 cube about 4 g, and Bin’s claim.')
    },
    predict: {
      question: B('Hộp nước cam có thêm đường có nhãn ghi 24 g đường ấy bằng khoảng mấy viên đường 4 g?',
        'About how many 4 g sugar cubes are in that 24 g orange drink with added sugar?'),
      options: [
        B('Khoảng 6 viên đường', 'About 6 sugar cubes'),
        B('Không có viên nào', 'Zero sugar cubes'),
        B('Khoảng 1 viên đường', 'About 1 sugar cube')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn loại đồ uống và số lượng', 'Choose drink type and number of servings'),
      keep: B('Giữ nguyên quy đổi mỗi viên đường khoảng 4 g và so tổng gam đường với mốc tham khảo 25 g đường thêm vào mỗi ngày (nhãn giả sử, không nêu tên hãng).',
        'Keep 4 g per sugar cube and compare total grams against the 25 g daily added-sugar reference (simulated labels, no brand names).'),
      controls: [
        {
          id: 'drink', kind: 'choice',
          label: B('Loại đồ uống', 'Drink type'),
          values: ['water', 'tea', 'orange', 'soda', 'milktea'], start: 'orange',
          text: function (id) { return DRINKS[id].name; },
          spec: {
            change: B('loại đồ uống và lượng đường ghi trên nhãn giả sử', 'drink type and sugar amount on the simulated label'),
            unit: B('loại đồ uống (g đường trên 1 phần)', 'drink type (g sugar per serving)'),
            range: B('nước lọc 0 g, trà xanh có thêm đường 12 g, nước cam có thêm đường 24 g, nước ngọt có ga 36 g, trà sữa 40 g',
              'water 0 g, green tea with added sugar 12 g, orange drink with added sugar 24 g, soda 36 g, milk tea 40 g'),
            keep: B('số phần uống đã chọn và quy đổi 4 g một viên đường', 'selected serving count and 4 g per sugar cube'),
            rule: B('cùng số phần trong bảng này, nước lọc có 0 g đường, còn nước cam có thêm đường, nước ngọt có ga và trà sữa có lượng đường nhiều hơn hẳn trà xanh có thêm đường',
              'for the same serving count in this table, water has 0 g sugar while orange drink with added sugar, soda, and milk tea have far more sugar than green tea with added sugar')
          }
        },
        {
          id: 'count', kind: 'choice',
          label: B('Số lượng', 'Quantity'),
          values: [1, 2], start: 1,
          text: function (n) { return B(n + ' phần', n + (n === 1 ? ' serving' : ' servings')); },
          spec: {
            change: B('số hộp, chai hoặc ly đã uống', 'number of cartons, bottles, or cups drunk'),
            unit: B('phần (hộp / chai / ly)', 'servings (cartons / bottles / cups)'),
            range: B('1 hoặc 2 phần', '1 or 2 servings'),
            keep: B('loại đồ uống đã chọn và quy đổi 4 g một viên đường', 'selected drink type and 4 g per sugar cube'),
            rule: B('với đồ uống có đường, uống 2 phần làm tổng gam đường và số viên đường gấp đôi so với uống 1 phần; riêng nước lọc vẫn là 0 g',
              'for sugary drinks, 2 servings double both grams and sugar cubes compared to 1 serving; water stays at 0 g')
          }
        }
      ],
      draw: function (v) { return drawModel(v.drink, v.count); },
      alt: function (v) {
        var d = DRINKS[v.drink];
        var grams = d.g * v.count;
        var cubes = grams / CUBE_GRAMS;
        return B(v.count + ' ' + d.unit.vi + ' ' + d.name.vi.toLowerCase() + ' có ' + grams + ' g đường, vẽ đúng ' + cubes + ' viên đường vuông đếm được và thanh so với mốc 25 g.',
          v.count + ' ' + d.name.en.toLowerCase() + ' with ' + grams + ' g sugar, showing ' + cubes + ' countable sugar cubes and a bar against the 25 g mark.');
      },
      readout: function (v) {
        var d = DRINKS[v.drink];
        var grams = d.g * v.count;
        var cubes = grams / CUBE_GRAMS;
        var lines = [
          B(v.count + ' ' + d.unit.vi + ' ' + d.name.vi.toLowerCase() + ' (' + d.vol + ' ml mỗi ' + d.unit.vi + '): tổng ' + grams + ' g đường, bằng khoảng ' + cubes + ' viên đường 4 g (nhãn giả sử).',
            v.count + ' ' + d.unit.en + (v.count > 1 ? 's' : '') + ' of ' + d.name.en.toLowerCase() + ' (' + d.vol + ' ml each): ' + grams + ' g sugar, about ' + cubes + ' sugar cubes of 4 g (simulated label).')
        ];
        if (grams === 0) {
          lines.push(B('Ít hơn mốc tham khảo 25 g đường thêm vào mỗi ngày là 25 g. Nước lọc không có đường, là lựa chọn tốt khi khát.',
            '25 g below the 25 g daily added-sugar reference. Plain water has no sugar and is a great choice when thirsty.'));
        } else if (grams < REF_GRAMS) {
          var under = REF_GRAMS - grams;
          var extraEq = grams === 24
            ? ' Ca bằng nhau: 2 chai trà xanh có thêm đường (24 g) bằng đúng 1 hộp nước cam có thêm đường (24 g), cùng khoảng 6 viên đường.'
            : '';
          var extraEqEn = grams === 24
            ? ' Equal case: 2 bottles of green tea with added sugar (24 g) equal 1 carton of orange drink with added sugar (24 g), both about 6 cubes.'
            : '';
          lines.push(B('Ít hơn mốc tham khảo 25 g đường thêm vào mỗi ngày là ' + under + ' g.' + extraEq,
            under + ' g below the 25 g daily added-sugar reference.' + extraEqEn));
        } else {
          var over = grams - REF_GRAMS;
          var note = (v.drink === 'orange' && v.count === 2)
            ? ' Mức 48 g gần gấp đôi mốc 25 g; nên uống ít, thay bằng nước lọc hoặc sữa không đường.'
            : ' Nên uống ít đồ uống nhiều đường, thay bằng nước lọc hoặc sữa không đường.';
          var noteEn = (v.drink === 'orange' && v.count === 2)
            ? ' 48 g is nearly double the 25 g mark; drink less and choose water or unsweetened milk.'
            : ' Drink fewer sugary beverages and choose plain water or unsweetened milk instead.';
          lines.push(B('Nhiều hơn mốc tham khảo 25 g đường thêm vào mỗi ngày là ' + over + ' g.' + note,
            over + ' g above the 25 g daily added-sugar reference.' + noteEn));
        }
        return lines;
      }
    },
    explain: {
      title: B('Đọc nhãn thành phần và đổi gam đường ra viên đường 4 g', 'Read the nutrition label and convert grams to 4 g sugar cubes'),
      lines: [
        B('Muốn biết đồ uống có bao nhiêu đường, cần đọc bảng "Thành phần dinh dưỡng" trên nhãn; không đoán qua tên như "nước trái cây" hay màu sắc của chai.',
          'To know how much sugar is in a drink, read the Nutrition Facts label instead of guessing from names like "fruit juice" or bottle color.'),
        B('Đổi gam đường ra số viên đường giúp dễ hình dung hơn: lấy số gam đường chia cho 4. Ví dụ 24 g đường bằng khoảng 6 viên đường.',
          'Converting grams to sugar cubes makes amounts easy to picture: divide grams by 4. For example, 24 g is about 6 cubes.'),
        B('Ngoài đời: khát nước thì ưu tiên uống nước lọc hoặc sữa không đường, hạn chế uống nhiều đồ uống có đường và nhớ đánh răng sạch sau khi ăn uống đồ ngọt.',
          'In real life: choose plain water or unsweetened milk when thirsty, limit sugary drinks, and brush teeth after sweet snacks or drinks.')
      ],
      limit: B('Số gam đường trong bài là số giả sử trên nhãn tưởng tượng, không nêu tên hãng; mỗi sản phẩm thật ngoài đời có số gam khác nhau. Mốc 25 g mỗi ngày (AHA) chỉ tính đường thêm vào và là mốc tham khảo cho trẻ em, không phải con số cố định cho mọi bạn; trong bài, đường của các đồ uống (trừ nước lọc) được giả sử gần hết là đường thêm vào (trà sữa có thêm một ít đường sữa). Nước ép trái cây nguyên chất không có đường thêm vào, nhưng WHO vẫn tính đường trong nước ép là đường tự do, nên cũng chỉ nên uống vừa phải. Sữa tươi không đường vẫn có một ít đường tự nhiên có sẵn trong sữa; bài này xét số gam đường ghi trên nhãn giả sử.',
        'Sugar values here are simulated with no brand names; real products vary. The 25 g daily mark (AHA) counts only added sugar and is a general reference for children, not an exact limit for every individual; here the sugar in every drink except water is assumed to be almost all added sugar (milk tea also has a little milk sugar). 100% fruit juice has no added sugar, but WHO still counts the sugar in juice as free sugar, so drink it in moderation too. Plain unsweetened milk still contains natural milk sugar; this lab examines the grams printed on the simulated labels.')
    },
    transfer: [
      {
        id: 'xp-sd-cubes',
        question: B('Một chai trà chanh trên nhãn giả sử ghi đường 32 g. Lượng đường đó bằng khoảng bao nhiêu viên đường 4 g?',
          'A bottle of lemon tea has a simulated label reading 32 g of sugar. About how many 4 g sugar cubes is that?'),
        options: [
          { text: B('8 viên', '8 cubes') },
          { text: B('36 viên', '36 cubes'),
            hint: B('Để đổi từ gam đường ra số viên đường, ta chia cho khối lượng mỗi viên, không cộng thêm 4.',
              'To convert grams to sugar cubes, divide by the weight of one cube rather than adding 4.') },
          { text: B('28 viên', '28 cubes'),
            hint: B('Mỗi viên đường nặng 4 g nên ta chia đều tổng số gam cho 4, không phải lấy phép trừ bớt 4.',
              'Each cube weighs 4 g, so divide the total grams by 4 instead of subtracting 4.') },
          { text: B('128 viên', '128 cubes'),
            hint: B('Số viên đường phải nhỏ hơn số gam vì mỗi viên nặng tới 4 g; con hãy dùng phép chia thay vì phép nhân.',
              'The number of cubes must be smaller than the grams since each cube is 4 g; divide instead of multiplying.') }
        ],
        correct: 0,
        proof: B('Mỗi viên đường nặng khoảng 4 g nên số viên đường là 32 : 4 = 8 viên.',
          'Each cube is about 4 g, so the number of cubes is 32 ÷ 4 = 8 cubes.')
      },
      {
        id: 'xp-sd-error',
        question: B('Tí cầm hộp nước cam và nói: "Đây là nước trái cây nên uống bao nhiêu cũng không có đường." Dựa vào nhãn giả sử trong bài, nhận xét nào đúng?',
          'Ti holds the orange drink carton and says: "This is fruit juice, so drinking any amount has no sugar." Based on the simulated label, which statement is right?'),
        options: [
          { text: B('Sai, cần đọc nhãn; hộp nước cam có thêm đường có 24 g, khoảng 6 viên đường',
            'Wrong; read the label—the orange drink with added sugar has 24 g, about 6 sugar cubes') },
          { text: B('Đúng, hộp nước cam có 0 g đường vì làm từ quả cam tươi',
            'Right; the orange drink has 0 g sugar because it comes from oranges'),
            hint: B('Không nên đoán lượng đường qua tên gọi "nước trái cây". Con xem lại bảng nhãn giả sử của hộp nước cam 250 ml nhé.',
              'Do not guess sugar from the name "fruit juice." Check the simulated label for the 250 ml orange juice.') },
          { text: B('Đúng, hộp nước cam có thêm đường chỉ có 1 viên đường nên uống mấy hộp cũng được',
            'Right; orange drink with added sugar has only 1 sugar cube so you can drink as many as you want'),
            hint: B('Hộp nước cam có thêm đường 250 ml trong bảng có 24 g đường, nhiều hơn hẳn 1 viên đường 4 g.',
              'The 250 ml orange drink with added sugar in the table has 24 g of sugar, far more than one 4 g cube.') },
          { text: B('Sai, đồ uống chỉ có đường khi có màu đỏ hoặc có ga như nước ngọt',
            'Wrong; a drink has sugar only when it is red or fizzy like soda'),
            hint: B('Màu sắc hay có ga hay không đều không cho biết chính xác lượng đường; cần đọc bảng thành phần dinh dưỡng trên nhãn.',
              'Color and fizz do not tell you the sugar content; check the nutrition label.') }
        ],
        correct: 0,
        proof: B('Không đoán đường qua tên gọi "nước trái cây"; đọc nhãn giả sử thấy 1 hộp nước cam có thêm đường 250 ml có 24 g đường, bằng khoảng 6 viên đường 4 g.',
          'Do not guess from the name "fruit juice"; the simulated label shows 24 g of sugar in one 250 ml carton, about 6 sugar cubes of 4 g.')
      },
      {
        id: 'xp-sd-choose',
        question: B('Sau giờ đá bóng, Na rất khát nước. Cách chọn đồ uống nào tốt nhất cho Na?',
          'After playing football, Na is very thirsty. Which drink choice is best for Na?'),
        options: [
          { text: B('Uống nước lọc', 'Drink plain water') },
          { text: B('Uống hai chai nước ngọt có ga cho đã khát', 'Drink two bottles of fizzy soda to quench thirst'),
            hint: B('Hai chai nước ngọt có ga chứa lượng đường vượt xa mốc tham khảo 25 g đường thêm vào mỗi ngày.',
              'Two bottles of fizzy soda contain far more sugar than the 25 g daily added-sugar reference.') },
          { text: B('Uống một ly trà sữa cỡ lớn', 'Drink a large cup of milk tea'),
            hint: B('Một ly trà sữa có lượng đường rất cao (40 g trên nhãn giả sử), vượt mốc tham khảo 25 g đường thêm vào mỗi ngày.',
              'A cup of milk tea has very high sugar (40 g on the simulated label), exceeding the 25 g daily added-sugar reference.') },
          { text: B('Không uống gì cả, chờ về tới nhà mới uống', 'Drink nothing at all and wait until getting home'),
            hint: B('Sau khi vận động ra nhiều mồ hôi, cơ thể cần được bù nước kịp thời bằng nước lọc.',
              'After sweating during exercise, the body needs plain water promptly to rehydrate.') }
        ],
        correct: 0,
        proof: B('Nước lọc không có đường (0 g), giúp bù nước nhanh và an toàn nhất sau khi vận động.',
          'Plain water has 0 g sugar and rehydrates quickly and safely after exercise.')
      }
    ],
    done: B('Muốn biết đồ uống có bao nhiêu đường, cần đọc nhãn thành phần dinh dưỡng rồi chia số gam đường cho 4 để hình dung ra số viên đường 4 g. Khi khát nên ưu tiên nước lọc hoặc sữa không đường, uống ít đồ uống nhiều đường và đánh răng sau khi ăn uống đồ ngọt.',
      'To know how much sugar is in a drink, read the nutrition label and divide grams by 4 to picture 4 g sugar cubes. Choose plain water or unsweetened milk when thirsty, limit sugary drinks, and brush teeth after sweet foods or drinks.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
