/* Con thử làm thầy cô · Toán 3 · m3-fractions · kỹ năng fr-compare (Lô TC-2, Đợt A).
 * Thỏ Nâu says: "sharing the same cake equally among more friends always gives each friend a bigger piece, because 4 > 3".
 * Top bar stays fixed at 3 friends (12 cm : 3 = 4 cm); bottom bar lets the child pick n in {2, 3, 4, 6} friends on the same
 * 12 cm cake bar (4 settings; start n = 3 is not a counterexample). Counterexamples: n = 4 (3 cm < 4 cm) and n = 6 (2 cm < 4 cm).
 * No special case on the same cake: sharing the same whole among more friends never gives a larger piece.
 * Cách vẽ thanh bánh chép và chỉnh từ js/labs/m3-fractions.js (tỉ lệ 25 px/cm cho thanh 12 cm, thêm vạch so 1/3).
 * Question ids xp-tc-fr-* are new and appear in no lesson or existing lab.
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, 18/12/2026), khuôn mẫu REPO-GOC/js/labs/tc-m3-perimeter-area.js
 * (commit 8f71218), SGK Toán 3 Kết nối tri thức (bài Một phần hai, một phần ba... một phần chín); lời, số và câu hỏi tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', CAKE = '#f3dfc1', SHADE_A = '#b07246', SHADE_B = '#2a7b6f', LINE = '#5c3d2e', REF_C = '#7c3aed';
  var X0 = 50, TOTAL_CM = 12, PX_PER_CM = 25, BAR_W = TOTAL_CM * PX_PER_CM, BAR_H = 38, REF_N = 3;

  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function pieceCm(n) { return TOTAL_CM / n; }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function drawBar(y, parts, shadeColor, tag, labelVi, labelEn) {
    var segW = BAR_W / parts;
    var s = '<g data-bar="' + tag + '" data-parts="' + parts + '" data-cm="' + pieceCm(parts) + '">';
    s += T(X0, y - 34, labelVi, labelEn, { size: 22, weight: 700, fill: INK, anchor: 'start' });
    for (var i = 0; i < parts; i++) {
      var x = X0 + i * segW;
      var shaded = i === 0;
      s += '<rect data-seg="' + tag + '"' + (shaded ? ' data-shaded="' + tag + '"' : '') +
        ' x="' + fmt(x) + '" y="' + y + '" width="' + fmt(segW) + '" height="' + BAR_H + '"' +
        ' fill="' + (shaded ? shadeColor : CAKE) + '" stroke="' + LINE + '" stroke-width="2"/>';
    }
    return s + '</g>';
  }
  function scene(n) {
    var refX = X0 + BAR_W / REF_N;
    var s = drawBar(66, REF_N, SHADE_A, 'top', '3 bạn: 1/3 = 4 cm', '3 friends: 1/3 = 4 cm');
    s += drawBar(176, n, SHADE_B, 'bot', n + ' bạn: 1/' + n + ' = ' + pieceCm(n) + ' cm', n + ' friends: 1/' + n + ' = ' + pieceCm(n) + ' cm');
    /* The 1/3 mark spans each bar only, so it never runs through the bottom bar's label. */
    var refLine = function (y1, y2) {
      return '<line data-ref="third" x1="' + fmt(refX) + '" y1="' + y1 + '" x2="' + fmt(refX) + '" y2="' + y2 + '" stroke="' + REF_C + '" stroke-width="2.5" stroke-dasharray="6,4"/>';
    };
    s += refLine(60, 110) + refLine(170, 220);
    s += T(200, 240, 'Cả hai thanh đều dài 12 cm', 'Both cakes are 12 cm long', { size: 22, weight: 700, fill: INK });
    return svg(400, 272, s);
  }
  function cmp(a, b) {
    return a < b ? B('ngắn hơn', 'shorter than') : a > b ? B('dài hơn', 'longer than') : B('bằng', 'the same as');
  }

  KL.labs.define({
    id: 'tc-m3-fractions', kind: 'teacher',
    lesson: 'm3-fractions', skill: 'fr-compare', minutes: [1, 3, 2],
    use: B('Chia cùng một thanh bánh dài 12 cm cho nhiều bạn hơn rồi so chiều dài một miếng với khi chia 3 bạn.',
      'Share the same 12 cm cake bar among more friends and compare one piece with sharing among 3 friends.'),
    character: {
      name: B('Thỏ Nâu', 'Brown Rabbit'),
      says: B('“Chia cùng một cái bánh đều cho nhiều bạn hơn thì mỗi bạn luôn được miếng to hơn, vì 4 lớn hơn 3.”',
        '“Sharing the same cake equally among more friends always gives each friend a bigger piece, because 4 is greater than 3.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Thỏ Nâu nói chia cùng một cái bánh cho nhiều bạn hơn thì mỗi miếng luôn to hơn. Bạn ấy nói đúng không?',
        'Brown Rabbit says sharing the same cake among more friends always gives a bigger piece. Is that right?'),
      lead: B('Đổi số bạn ở thanh bánh dưới rồi so với thanh bánh chia 3 bạn nhé.',
        'Change the number of friends on the bottom bar and compare it with 3 friends.')
    },
    base: {
      text: B('Hai thanh bánh dài bằng nhau, mỗi thanh 12 cm. Thanh trên chia đều cho 3 bạn. Con tự chọn số bạn cho thanh dưới.',
        'Two cake bars have the same length of 12 cm. The top bar is shared equally among 3 friends. You choose the number of friends for the bottom bar.'),
      draw: function () { return scene(3); },
      alt: B('Hai thanh bánh dài bằng nhau 12 cm, cả hai đang chia đều thành 3 phần bằng nhau, mỗi phần 4 cm.',
        'Two equal 12 cm cake bars, both split into 3 equal parts of 4 cm each.')
    },
    predict: {
      question: B('Thỏ Nâu nói đúng không?', 'Is Brown Rabbit right?'),
      options: [
        B('Sai: chia cho nhiều bạn hơn thì mỗi miếng bé đi', 'Wrong: sharing among more friends makes each piece smaller'),
        B('Đúng: số bạn nhiều hơn thì mỗi miếng cũng to hơn', 'Right: more friends means each piece is bigger too'),
        B('Chỉ đúng khi cái bánh dài và cắt thẳng đều nhau', 'Only right when the cake is long and cut into equal pieces')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số bạn cùng chia thanh bánh dưới', 'Change the number of friends sharing the bottom cake'),
      keep: B('Giữ nguyên thanh bánh trên chia đều cho 3 bạn (mỗi miếng 1/3 dài 4 cm) và mỗi thanh đều dài 12 cm.',
        'Keep the top cake shared among 3 friends (each 1/3 piece is 4 cm) and keep both cakes 12 cm long.'),
      controls: [
        {
          id: 'n', kind: 'choice',
          label: B('Số bạn chia thanh bánh dưới', 'Friends sharing the bottom cake'),
          values: [2, 3, 4, 6], start: 3,
          text: function (n) { return B(n + ' bạn', n + ' friends'); },
          spec: {
            change: B('số bạn cùng chia thanh bánh dưới', 'the number of friends sharing the bottom cake'),
            unit: B('bạn', 'friends'),
            range: B('2, 3, 4 hoặc 6 bạn', '2, 3, 4, or 6 friends'),
            keep: B('chiều dài thanh bánh 12 cm và thanh trên chia 3 bạn', 'the 12 cm cake length and the top bar split for 3 friends'),
            rule: B('độ dài 1 miếng = 12 : số bạn (cùng cái bánh, chia càng nhiều bạn thì mỗi miếng càng ngắn)',
              'piece length = 12 ÷ friends (on the same cake, more friends means a shorter piece)')
          }
        }
      ],
      /** Counterexample: more friends than 3 on the same 12 cm cake gives a strictly shorter piece. */
      counter: function (v) { return v.n > REF_N && pieceCm(v.n) < pieceCm(REF_N); },
      example: { n: 4 },
      draw: function (v) { return scene(v.n); },
      alt: function (v) {
        var c = cmp(pieceCm(v.n), pieceCm(REF_N));
        return B('Thanh trên 12 cm chia 3 bạn được miếng 4 cm; thanh dưới 12 cm chia ' + v.n + ' bạn được miếng ' + pieceCm(v.n) + ' cm, ' + c.vi + ' 4 cm.',
          'Top 12 cm bar for 3 friends gives 4 cm; bottom 12 cm bar for ' + v.n + ' friends gives ' + pieceCm(v.n) + ' cm, ' + c.en + ' 4 cm.');
      },
      readout: function (v) {
        var len = pieceCm(v.n), c = cmp(len, 4);
        return [
          B('Thanh dưới: 12 : ' + v.n + ' = ' + len + ' cm (1/' + v.n + ' thanh). Thanh trên: 12 : 3 = 4 cm (1/3 thanh).',
            'Bottom bar: 12 ÷ ' + v.n + ' = ' + len + ' cm (1/' + v.n + ' of bar). Top bar: 12 ÷ 3 = 4 cm (1/3 of bar).'),
          B('So với thanh trên: số bạn là ' + v.n + ' so với 3, chiều dài 1 miếng ' + c.vi + ' 4 cm.',
            'Compared with the top bar: ' + v.n + ' friends vs 3, one piece is ' + c.en + ' 4 cm.')
        ];
      }
    },
    explain: {
      title: B('Cùng một cái bánh, chia cho nhiều bạn hơn thì mỗi miếng bé hơn', 'On the same cake, more friends means smaller pieces'),
      lines: [
        B('Thanh bánh dài 12 cm chia đều cho 3 bạn: mỗi bạn được 1/3 thanh, dài 12 : 3 = 4 cm.',
          'The 12 cm cake shared among 3 friends gives 1/3 of the bar, or 12 ÷ 3 = 4 cm.'),
        B('Cũng thanh bánh 12 cm đó chia đều cho 4 bạn: mỗi bạn được 1/4 thanh, dài 12 : 4 = 3 cm.',
          'The same 12 cm cake shared among 4 friends gives 1/4 of the bar, or 12 ÷ 4 = 3 cm.'),
        B('Dù 4 lớn hơn 3, miếng 1/4 dài 3 cm vẫn ngắn hơn miếng 1/3 dài 4 cm. Vậy câu của Thỏ Nâu sai.',
          'Even though 4 is greater than 3, the 3 cm piece (1/4) is shorter than the 4 cm piece (1/3). So Brown Rabbit is wrong.')
      ],
      limit: B('Với cùng một cái bánh (hoặc hai cái bánh bằng nhau), chia cho nhiều bạn hơn không bao giờ cho miếng to hơn. Miếng 1/4 chỉ có thể to hơn 1/3 nếu hai cái bánh ban đầu to nhỏ khác nhau.',
        'On the same cake (or two equal cakes), sharing among more friends never gives a bigger piece. A 1/4 piece can beat a 1/3 piece only if the two starting cakes differ in size.')
    },
    transfer: [
      {
        id: 'xp-tc-fr-explain',
        question: B('Con giải thích lại cho Thỏ Nâu thế nào là đúng?', 'Which explanation should you give Brown Rabbit?'),
        options: [
          { text: B('Cùng một cái bánh mà chia cho nhiều bạn hơn thì mỗi miếng sẽ bé đi.',
            'Sharing the same cake among more friends makes each piece smaller.') },
          { text: B('Chia cho nhiều bạn hơn thì miếng to hơn, chỉ riêng 4 bạn mới bé đi.',
            'Sharing among more friends gives bigger pieces, with 4 friends as the only exception.'),
            hint: B('Con thử chọn 6 bạn trên mô hình rồi so 1 miếng của 6 bạn với 1 miếng của 3 bạn xem miếng nào ngắn hơn.',
              'Try picking 6 friends on the model and compare 1 piece for 6 friends with 1 piece for 3 friends.') },
          { text: B('Khi cắt bánh thành các phần bằng nhau thì chia 3 bạn hay 4 bạn, mỗi miếng vẫn dài như nhau.',
            'When a cake is cut into equal parts, sharing with 3 or 4 friends gives pieces of the same length.'),
            hint: B('Con nhìn nét đứt dọc trên mô hình khi chọn 4 bạn: hai miếng tô màu ở thanh trên và thanh dưới có thẳng mép nhau không?',
              'Look at the dashed line on the model when 4 friends is picked: do the shaded pieces line up at the right edge?') }
        ],
        correct: 0,
        proof: B('Trên thanh bánh 12 cm, chia 3 bạn mỗi miếng 4 cm, chia 4 bạn mỗi miếng 3 cm, chia 6 bạn mỗi miếng 2 cm.',
          'On a 12 cm cake, 3 friends get 4 cm each, 4 friends get 3 cm each, and 6 friends get 2 cm each.')
      },
      {
        id: 'xp-tc-fr-when',
        question: B('Trong tình huống nào một miếng 1/4 bánh có thể to hơn một miếng 1/3 bánh?',
          'In which situation can a 1/4 piece of cake be bigger than a 1/3 piece of cake?'),
        options: [
          { text: B('Khi 1/4 cắt từ cái bánh to hơn hẳn cái bánh cắt 1/3',
            'When 1/4 comes from a much bigger cake than 1/3') },
          { text: B('Khi cả 1/4 và 1/3 đều cắt từ cùng một cái bánh',
            'When both 1/4 and 1/3 come from the exact same cake'),
            hint: B('Trên mô hình hai thanh cùng dài 12 cm, con thử so miếng 1/4 với miếng 1/3 xem miếng nào ngắn hơn.',
              'On the model where both bars are 12 cm long, compare the 1/4 piece with the 1/3 piece.') },
          { text: B('Khi cắt đều tay hơn thành 4 phần bằng nhau',
            'When the cake is cut neatly into 4 equal pieces'),
            hint: B('Cùng thanh bánh 12 cm, cắt thật đều thành 4 phần thì mỗi phần vẫn dài 12 : 4 = 3 cm. Có vượt qua 4 cm được không?',
              'On the same 12 cm bar, cutting neatly into 4 equal parts still gives 12 ÷ 4 = 3 cm. Can that beat 4 cm?') }
        ],
        correct: 0,
        proof: B('Chỉ khi hai cái bánh khác cỡ, ví dụ bánh to dài 20 cm (1/4 là 5 cm) và bánh nhỏ dài 12 cm (1/3 là 4 cm). Cùng một cái bánh thì 1/4 luôn bé hơn 1/3.',
          'Only when the cakes differ in size, e.g. a 20 cm cake (1/4 is 5 cm) vs a 12 cm cake (1/3 is 4 cm). On the same cake, 1/4 is always smaller than 1/3.')
      },
      {
        id: 'xp-tc-fr-ribbon',
        question: B('Hai sợi dây ruy-băng dài bằng nhau, mỗi sợi 30 cm. An cắt sợi thứ nhất thành 3 đoạn bằng nhau, Bình cắt sợi thứ hai thành 5 đoạn bằng nhau. Đoạn dây của ai dài hơn và dài hơn bao nhiêu?',
          'Two ribbons are both 30 cm long. An cuts the first into 3 equal pieces and Binh cuts the second into 5 equal pieces. Whose piece is longer, and by how much?'),
        options: [
          { text: B('Đoạn của An, dài hơn 4 cm', 'An\'s piece, 4 cm longer') },
          { text: B('Đoạn của Bình, dài hơn 2 cm', 'Binh\'s piece, 2 cm longer'),
            hint: B('5 lớn hơn 3 là số đoạn cắt ra, không phải độ dài mỗi đoạn. Con tính 30 : 3 và 30 : 5 rồi so hai kết quả.',
              '5 is greater than 3 for the number of pieces, not their length. Work out 30 ÷ 3 and 30 ÷ 5, then compare.') },
          { text: B('Đoạn của An, dài hơn 10 cm', 'An\'s piece, 10 cm longer'),
            hint: B('10 cm là độ dài một đoạn của An. Con cần trừ đi độ dài một đoạn của Bình (30 : 5).',
              '10 cm is the length of An\'s piece. You still need to subtract Binh\'s piece (30 ÷ 5).') },
          { text: B('Đoạn của Bình, dài hơn 6 cm', 'Binh\'s piece, 6 cm longer'),
            hint: B('6 cm là độ dài một đoạn của Bình. Con tính thêm độ dài một đoạn của An (30 : 3) rồi so xem ai dài hơn.',
              '6 cm is the length of Binh\'s piece. Work out An\'s piece (30 ÷ 3) too and compare.') }
        ],
        correct: 0,
        proof: B('Đoạn của An dài 30 : 3 = 10 cm, đoạn của Bình dài 30 : 5 = 6 cm. Đoạn của An dài hơn 10 − 6 = 4 cm.',
          'An\'s piece is 30 ÷ 3 = 10 cm, Binh\'s piece is 30 ÷ 5 = 6 cm. An\'s piece is 10 - 6 = 4 cm longer.')
      }
    ],
    done: B('Con đã chỉ cho Thỏ Nâu: cùng một cái bánh, chia cho nhiều bạn hơn thì mỗi miếng bé đi. Muốn so 1/3 với 1/4, hai cái bánh phải bằng nhau.',
      'You showed Brown Rabbit: on the same cake, more friends means smaller pieces. Comparing 1/3 and 1/4 requires equal cakes.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
