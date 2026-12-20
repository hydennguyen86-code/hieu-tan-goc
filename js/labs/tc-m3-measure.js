/* Con thử làm thầy cô · Toán 3 · m3-measure · kỹ năng ms-unit (Lô TC-2, Đợt B).
 * Mèo Mun says: "A heavier object is always bigger and takes up more space."
 * Predict answer is "Sai: có vật nặng hơn mà lại nhỏ hơn" (same solid material is sufficient, not necessary).
 * Two-pan balance: left pan holds a fixed small iron weight (500 g, sizeRank 1).
 * Right pan holds item in ['foam_s', 'foam_l', 'pillow', 'water', 'iron_l'] (5 settings; start = 'iron_l' is special:
 * same material iron, heavier 1 000 g AND bigger sizeRank 2, not a counterexample).
 * Counterexamples: 'foam_s' (10 g, same size as 500 g iron), 'foam_l' (100 g, bigger yet lighter),
 * 'pillow' (200 g, much bigger yet lighter, model.example).
 * Question ids xp-tc-ms-* are new and appear in no lesson or existing lab (m3-measure.js is about 1-liter bottles).
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, mẫu 6, 18/12/2026) và TC-1/RA-SOAT-CLAUDE.md,
 * khuôn mẫu REPO-GOC/js/labs/tc-m3-perimeter-area.js (commit 8f71218), SGK Toán 3 Kết nối tri thức (bài Gam, Ki-lô-gam);
 * đồ hoạ cân đĩa, lời và câu hỏi tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', BEAM = '#475569', IRON = '#334155';
  var LEFT_MASS = 500, LEFT_RANK = 1;

  var ITEMS = {
    foam_s: { vi: 'Khối xốp nhỏ', en: 'Small foam block', massG: 10,   sizeRank: 1, w: 26, h: 26, fill: '#fef3c7', stroke: '#d97706' },
    foam_l: { vi: 'Thùng xốp to', en: 'Large foam box',   massG: 100,  sizeRank: 3, w: 58, h: 42, fill: '#fef3c7', stroke: '#d97706' },
    pillow: { vi: 'Gối bông to',  en: 'Large pillow',     massG: 200,  sizeRank: 4, w: 76, h: 44, fill: '#fce7f3', stroke: '#db2777' },
    water:  { vi: 'Chai nước đầy', en: 'Full water bottle', massG: 500, sizeRank: 2, w: 30, h: 52, fill: '#bae6fd', stroke: '#0284c7' },
    iron_l: { vi: 'Khối sắt to',  en: 'Large iron block', massG: 1000, sizeRank: 2, w: 38, h: 38, fill: '#475569', stroke: '#0f172a' }
  };

  function fmtG(g) { return g === 1000 ? '1 000 g' : (g + ' g'); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function scene(key) {
    var it = ITEMS[key];
    var dy = it.massG > LEFT_MASS ? 14 : (it.massG < LEFT_MASS ? -14 : 0);
    var ly = 166 - dy, ry = 166 + dy;
    var lx = 104, rx = 296;
    var s = '';

    // Stand and beam
    s += '<polygon points="184,220 216,220 200,152" fill="#94a3b8" stroke="' + BEAM + '" stroke-width="2"/>';
    s += '<line data-beam="true" x1="' + lx + '" y1="' + ly + '" x2="' + rx + '" y2="' + ry + '" stroke="' + BEAM + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<circle cx="200" cy="166" r="6" fill="' + INK + '"/>';

    // Pans
    s += '<line x1="' + (lx - 42) + '" y1="' + ly + '" x2="' + (lx + 42) + '" y2="' + ly + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<line x1="' + (rx - 48) + '" y1="' + ry + '" x2="' + (rx + 48) + '" y2="' + ry + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';

    // Left fixed 500 g iron weight (26x26)
    s += '<rect data-obj="left" data-mass="' + LEFT_MASS + '" data-size-rank="' + LEFT_RANK + '" x="' + (lx - 13) + '" y="' + (ly - 28) + '" width="26" height="26" rx="4" fill="' + IRON + '" stroke="#0f172a" stroke-width="2"/>';
    s += T(lx, 32, 'Quả cân sắt', 'Iron weight', { size: 20, weight: 700, fill: INK, anchor: 'middle' });
    s += T(lx, 76, '500 g', '500 g', { size: 20, weight: 700, fill: MUTED, anchor: 'middle' });

    // Right chosen item
    var rx0 = rx - it.w / 2, ry0 = ry - it.h - 2;
    var rxRadius = key === 'pillow' ? '14' : '4';
    s += '<rect data-obj="right" data-item="' + key + '" data-mass="' + it.massG + '" data-size-rank="' + it.sizeRank + '" x="' + rx0 + '" y="' + ry0 + '" width="' + it.w + '" height="' + it.h + '" rx="' + rxRadius + '" fill="' + it.fill + '" stroke="' + it.stroke + '" stroke-width="2"/>';
    s += T(rx, 32, it.vi, it.en, { size: 20, weight: 700, fill: INK, anchor: 'middle' });
    s += T(rx, 76, fmtG(it.massG), fmtG(it.massG), { size: 20, weight: 700, fill: MUTED, anchor: 'middle' });

    var tiltVi = dy > 0 ? 'Đĩa phải nặng hơn' : (dy < 0 ? 'Đĩa trái nặng hơn' : 'Hai đĩa thăng bằng');
    var tiltEn = dy > 0 ? 'Right pan is heavier' : (dy < 0 ? 'Left pan is heavier' : 'Both pans balance');
    s += T(200, 248, tiltVi, tiltEn, { size: 20, weight: 700, fill: INK, anchor: 'middle' });
    return svg(400, 286, s);
  }

  KL.labs.define({
    id: 'tc-m3-measure', kind: 'teacher',
    lesson: 'm3-measure', skill: 'ms-unit', minutes: [1, 3, 2],
    use: B('Đặt lần lượt các vật khác chất liệu lên đĩa cân bên phải để so độ to và khối lượng với quả cân sắt 500 g.',
      'Place objects of different materials on the right pan to compare size and mass with a 500 g iron weight.'),
    character: {
      name: B('Mèo Mun', 'Black Cat'),
      says: B('“Vật nào nặng hơn thì to hơn và chiếm chỗ nhiều hơn.”',
        '“A heavier object is always bigger and takes up more space.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Mèo Mun nói vật nào nặng hơn thì to hơn và chiếm chỗ nhiều hơn. Bạn ấy nói đúng không?',
        'Black Cat says a heavier object is always bigger and takes up more space. Is that right?'),
      lead: B('Đổi vật trên đĩa cân bên phải rồi so độ to với khối lượng của quả cân sắt 500 g nhé.',
        'Switch the object on the right pan and compare its size and mass with the 500 g iron weight.')
    },
    base: {
      text: B('Đĩa trái giữ nguyên quả cân sắt nhỏ nặng 500 g. Đĩa phải đang đặt khối sắt to nặng 1 000 g. Con thử đổi sang vật làm từ chất liệu khác.',
        'The left pan holds a small 500 g iron weight. The right pan starts with a large 1 000 g iron block. Try switching to other materials.'),
      draw: function () { return scene('iron_l'); },
      alt: B('Cân hai đĩa: đĩa trái có quả cân sắt nhỏ 500 g, đĩa phải có khối sắt to 1 000 g nên đĩa phải nghiêng xuống.',
        'Two-pan balance: small 500 g iron weight on the left, large 1 000 g iron block on the right tilting downward.')
    },
    predict: {
      question: B('Mèo Mun nói đúng không?', 'Is Black Cat right?'),
      options: [
        B('Sai: có vật nặng hơn mà lại nhỏ hơn', 'Wrong: a heavier object can still be smaller'),
        B('Đúng: vật càng nặng thì kích thước bên ngoài càng to', 'Right: the heavier an object is, the bigger it looks outside'),
        B('Chỉ đúng khi hai vật đặt trên cùng một chiếc cân hai đĩa', 'Only right when both objects sit on the same two-pan balance')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi vật trên đĩa cân bên phải', 'Change the object on the right pan'),
      keep: B('Giữ nguyên đĩa cân bên trái đặt quả cân sắt nhỏ nặng 500 g.',
        'Keep the small 500 g iron weight fixed on the left pan.'),
      controls: [
        {
          id: 'item', kind: 'choice',
          label: B('Vật đặt lên đĩa phải', 'Object on the right pan'),
          values: ['foam_s', 'foam_l', 'pillow', 'water', 'iron_l'], start: 'iron_l',
          text: function (k) { return B(ITEMS[k].vi, ITEMS[k].en); },
          spec: {
            change: B('vật đặt lên đĩa cân bên phải (khác chất liệu và kích cỡ)', 'the object on the right pan (varying material and size)'),
            unit: B('gam (g)', 'grams (g)'),
            range: B('khối xốp nhỏ, thùng xốp to, gối bông to, chai nước đầy, khối sắt to', 'small foam block, large foam box, large pillow, full water bottle, large iron block'),
            keep: B('quả cân sắt nhỏ 500 g ở đĩa trái', 'the small 500 g iron weight on the left pan'),
            rule: B('cân nghiêng về phía vật có khối lượng (g) lớn hơn, không phụ thuộc kích thước bên ngoài',
              'the balance tips toward the larger mass (g), regardless of outer size')
          }
        }
      ],
      /** Counterexample: left 500 g iron weight is heavier than right item, yet NOT bigger (same size or smaller). */
      counter: function (v) {
        var it = ITEMS[v.item];
        return LEFT_MASS > it.massG && LEFT_RANK <= it.sizeRank;
      },
      /** Special case: same solid material (iron), heavier AND bigger. */
      special: function (v) { return v.item === 'iron_l'; },
      example: { item: 'pillow' },
      draw: function (v) { return scene(v.item); },
      alt: function (v) {
        var it = ITEMS[v.item];
        return B('Cân hai đĩa so quả cân sắt nhỏ 500 g bên trái với ' + it.vi.toLowerCase() + ' ' + fmtG(it.massG) + ' bên phải.',
          'Two-pan balance comparing a small 500 g iron weight on the left with a ' + fmtG(it.massG) + ' ' + it.en.toLowerCase() + ' on the right.');
      },
      readout: function (v) {
        var it = ITEMS[v.item];
        var line1 = B('Đĩa trái: quả cân sắt 500 g · Đĩa phải: ' + it.vi.toLowerCase() + ' ' + fmtG(it.massG) + '.',
          'Left pan: iron weight 500 g · Right pan: ' + it.en.toLowerCase() + ' ' + fmtG(it.massG) + '.');
        if (v.item === 'iron_l') {
          return [line1, B('Khối sắt to hơn quả cân sắt và cũng nặng hơn.', 'The large iron block is bigger than the iron weight and also heavier.')];
        }
        var sizeVi = it.sizeRank > LEFT_RANK ? 'to hơn quả cân sắt' : 'bằng cỡ quả cân sắt';
        var sizeEn = it.sizeRank > LEFT_RANK ? 'bigger than the iron weight' : 'the same size as the iron weight';
        var massVi = it.massG < LEFT_MASS ? 'nhẹ hơn' : 'nặng bằng';
        var massEn = it.massG < LEFT_MASS ? 'lighter than' : 'the same mass as';
        return [line1, B(it.vi + ' ' + sizeVi + ' nhưng ' + massVi + ' quả cân sắt 500 g.', it.en + ' is ' + sizeEn + ' yet ' + massEn + ' the 500 g iron weight.')];
      }
    },
    explain: {
      title: B('Nặng hay nhẹ còn phụ thuộc vào chất liệu làm vật', 'Mass also depends on what material an object is made of'),
      lines: [
        B('Gối bông to hơn quả cân sắt rất nhiều, nhưng chỉ nặng 200 g, nhẹ hơn quả cân sắt nhỏ 500 g.',
          'The large pillow is much bigger than the iron weight, yet at 200 g it is lighter than the 500 g iron weight.'),
        B('Khối xốp nhỏ bằng hệt cỡ quả cân sắt nhưng chỉ nặng 10 g, nhẹ hơn tới 50 lần.',
          'The small foam block matches the iron weight in size, yet weighs only 10 g—50 times lighter.'),
        B('Vậy vật to hơn không chắc đã nặng hơn; cần xem cả chất liệu bên trong.',
          'So a bigger object is not necessarily heavier; material matters too.')
      ],
      limit: B('Khi hai vật cùng một chất liệu đặc (như hai khối sắt đặc), vật nặng hơn chắc chắn to hơn; còn khi khác chất liệu thì có lúc đúng (chai nước 500 g nặng hơn và to hơn khối xốp 10 g), có lúc sai (quả cân sắt 500 g nặng hơn nhưng nhỏ hơn gối bông 200 g).',
        'When two objects share the same solid material (like two solid iron blocks), the heavier one is guaranteed bigger; with different materials it can be true (500 g water vs 10 g foam) or false (500 g iron vs 200 g pillow).')
    },
    transfer: [
      {
        id: 'xp-tc-ms-explain',
        question: B('Trường hợp nào câu của Mèo Mun chắc chắn đúng?',
          'In which case is Black Cat\'s statement guaranteed to be true?'),
        options: [
          { text: B('Khi hai vật làm từ cùng một chất liệu đặc như nhau.',
            'When both objects are made of the same solid material.') },
          { text: B('Khi cả hai vật đều đặt trên cùng một chiếc cân hai đĩa.',
            'When both objects are placed on the same two-pan balance.'),
            hint: B('Gối bông 200 g và quả cân sắt 500 g cũng đặt trên cùng chiếc cân đó, nhưng vật nào to hơn?',
              'The 200 g pillow and 500 g iron weight sit on the same balance, yet which one is bigger?') },
          { text: B('Khi một vật làm bằng xốp còn vật kia làm bằng bông mềm.',
            'When one object is made of foam and the other of soft cotton.'),
            hint: B('Xốp và bông là hai chất liệu khác nhau, nên độ nặng của mỗi phần thể tích khác nhau.',
              'Foam and cotton are different materials, so equal sizes can still have different masses.') }
        ],
        correct: 0,
        proof: B('Cùng một chất liệu đặc (như hai khối sắt), vật nặng hơn sẽ cần nhiều chất liệu hơn nên to hơn.',
          'For the same solid material (like two iron blocks), more mass requires more volume, so the heavier one is bigger.')
      },
      {
        id: 'xp-tc-ms-same-size',
        question: B('Có hai khối hình lập phương kích thước bằng hệt nhau: một khối bằng sắt đặc và một khối bằng xốp. Nhận xét nào đúng?',
          'Two cubes have the exact same size: one is solid iron and one is foam. Which statement is true?'),
        options: [
          { text: B('Khối sắt nặng hơn nhiều dù kích thước hai khối bằng nhau.',
            'The iron cube is much heavier even though both cubes are the same size.') },
          { text: B('Hai khối có khối lượng bằng nhau tương ứng với thể tích bằng nhau.',
            'Both cubes have equal mass matching their equal volume.'),
            hint: B('Con thử chọn «Khối xốp nhỏ» trên mô hình: nó bằng cỡ quả cân sắt 500 g nhưng cân nặng bao nhiêu gam?',
              'Pick "Small foam block" on the model: it matches the 500 g iron weight in size, yet how many grams is it?') },
          { text: B('Khối xốp nặng hơn khối sắt ở cùng kích thước đó.',
            'The foam cube weighs more than the iron cube at that same size.'),
            hint: B('Con thử đặt khối xốp nhỏ lên mô hình và xem chiếc cân nghiêng về phía vật nào.',
              'Place the small foam block on the model and check which side the balance tips toward.') }
        ],
        correct: 0,
        proof: B('Trên mô hình, khối xốp nhỏ cùng cỡ quả cân sắt 500 g nhưng chỉ nặng 10 g.',
          'On the model, the small foam block matches the 500 g iron weight in size yet weighs only 10 g.')
      },
      {
        id: 'xp-tc-ms-compare',
        question: B('Một túi bông gòn to cân nặng 150 g, còn một viên sỏi nhỏ cân nặng 420 g. Vật nào nặng hơn và nặng hơn bao nhiêu gam?',
          'A large bag of cotton weighs 150 g, while a small pebble weighs 420 g. Which is heavier, and by how many grams?'),
        options: [
          { text: B('Viên sỏi nhỏ, nặng hơn 270 g', 'The small pebble, by 270 g') },
          { text: B('Túi bông gòn to, nặng hơn 270 g', 'The large cotton bag, by 270 g'),
            hint: B('Túi bông to hơn nhưng chỉ nặng 150 g, còn viên sỏi nặng 420 g. Số nào lớn hơn?',
              'The cotton bag is bigger but weighs only 150 g, while the pebble is 420 g. Which number is greater?') },
          { text: B('Viên sỏi nhỏ, nặng hơn 370 g', 'The small pebble, by 370 g'),
            hint: B('Con tính lại phép trừ 420 − 150 cẩn thận (nhớ mượn 1 ở hàng trăm).',
              'Recheck 420 - 150 carefully (remember to borrow from the hundreds).') },
          { text: B('Hai vật nặng bằng nhau, đều nhỏ hơn 500 g', 'Both weigh the same, both under 500 g'),
            hint: B('So trực tiếp hai số gam: 420 g và 150 g chênh nhau bao nhiêu?',
              'Compare the grams directly: what is the difference between 420 g and 150 g?') }
        ],
        correct: 0,
        proof: B('420 g > 150 g nên viên sỏi nhỏ nặng hơn, và nặng hơn 420 − 150 = 270 g.',
          '420 g > 150 g so the small pebble is heavier by 420 - 150 = 270 g.')
      }
    ],
    done: B('Con đã giúp Mèo Mun hiểu rõ: cùng chất liệu đặc thì vật nặng hơn chắc chắn to hơn, còn khác chất liệu thì có lúc đúng có lúc sai.',
      'You helped Black Cat see: with the same solid material a heavier object is guaranteed bigger, while with different materials it can go either way.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
