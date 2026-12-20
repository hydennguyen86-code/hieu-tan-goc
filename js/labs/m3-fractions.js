/* Phòng thử · Toán 3 · m3-fractions · kỹ năng fr-compare (Lô PT-1).
 * Two chocolate bars of equal length (320 px) from the same origin x = 40.
 * Top bar divided into m parts (2 or 3), bottom bar divided into n parts (2..9); 1 part shaded on each.
 * Question ids xp-fr-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (bài Một phần hai, một phần ba... một phần chín); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', CHOC = '#e6ccb2', SHADE_A = '#b07246', SHADE_B = '#2a7b6f', LINE = '#5c3d2e';
  var X0 = 40, BAR_W = 320, BAR_H = 38;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }

  function drawBar(y, parts, shadeColor, tag, labelVi, labelEn) {
    var segW = BAR_W / parts;
    var s = T(X0, y - 30, labelVi, labelEn, { size: 22, weight: 700, fill: INK, anchor: 'start' });
    for (var i = 0; i < parts; i++) {
      var x = X0 + i * segW;
      var shaded = i === 0;
      s += '<rect data-bar="' + tag + '"' + (shaded ? ' data-shaded="' + tag + '"' : '') +
        ' x="' + fmt(x) + '" y="' + y + '" width="' + fmt(segW) + '" height="' + BAR_H + '"' +
        ' fill="' + (shaded ? shadeColor : CHOC) + '" stroke="' + LINE + '" stroke-width="2"/>';
    }
    return s;
  }

  function cmpText(m, n) {
    if (m < n) return B('1/' + m + ' to hơn 1/' + n, '1/' + m + ' is bigger than 1/' + n);
    if (m > n) return B('1/' + m + ' nhỏ hơn 1/' + n, '1/' + m + ' is smaller than 1/' + n);
    return B('1/' + m + ' bằng 1/' + n, '1/' + m + ' equals 1/' + n);
  }

  KL.labs.define({
    lesson: 'm3-fractions',
    skill: 'fr-compare',
    minutes: [1, 3, 2],
    use: B('Thử chia thanh sô-cô-la thành nhiều phần bằng nhau để thấy vì sao càng chia nhiều bạn thì mỗi phần càng nhỏ.',
      'Split a chocolate bar into more equal parts to see why sharing among more friends makes each piece smaller.'),
    hero: {
      tag: B('Thanh sô-cô-la', 'The chocolate bar'),
      question: B('Chia thanh sô-cô-la cho nhiều bạn hơn, mỗi bạn được nhiều hơn hay ít hơn?',
        'Share a chocolate bar with more friends: does each friend get more or less?'),
      lead: B('Con thử đổi số phần bằng nhau trên hai thanh dài như nhau nhé!',
        'Try changing the number of equal parts on two bars of the same length!')
    },
    base: {
      text: B('Có hai thanh sô-cô-la dài bằng nhau. Thanh trên chia đều 2 phần, tô 1 phần (1/2). Thanh dưới chia đều 4 phần, tô 1 phần (1/4).',
        'Two chocolate bars have the same length. The top bar is split into 2 equal parts (1/2 shaded). The bottom bar is split into 4 equal parts (1/4 shaded).'),
      draw: function () {
        return svg(400, 232,
          drawBar(58, 2, SHADE_A, 'base-top', 'Thanh trên: 1/2 thanh', 'Top bar: 1/2 of bar') +
          drawBar(166, 4, SHADE_B, 'base-bot', 'Thanh dưới: 1/4 thanh', 'Bottom bar: 1/4 of bar'));
      },
      alt: B('Hai thanh sô-cô-la dài bằng nhau: thanh trên chia 2 phần tô 1 phần, thanh dưới chia 4 phần tô 1 phần.',
        'Two equal chocolate bars: top split in 2 with 1 shaded, bottom split in 4 with 1 shaded.')
    },
    predict: {
      question: B('Một phần ba và một phần tư của cùng một thanh: phần nào to hơn?',
        'One third and one quarter of the same bar: which piece is bigger?'),
      options: [
        B('Một phần ba to hơn', 'One third is bigger'),
        B('Một phần tư to hơn', 'One quarter is bigger'),
        B('Hai phần bằng nhau', 'Both pieces are equal')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số phần bằng nhau của hai thanh', 'Change the number of equal parts'),
      keep: B('Giữ nguyên chiều dài hai thanh bằng nhau và luôn tô đúng 1 phần ở mỗi thanh.',
        'Keep both bars the same total length and always shade 1 part on each bar.'),
      controls: [
        {
          id: 'n', kind: 'range',
          label: B('Số phần thanh dưới (n)', 'Parts in bottom bar (n)'),
          values: [2, 3, 4, 5, 6, 7, 8, 9], start: 4,
          text: function (n) { return B(n + ' phần (1/' + n + ')', n + ' parts (1/' + n + ')'); },
          spec: {
            change: B('số phần bằng nhau của thanh dưới', 'number of equal parts in the bottom bar'),
            unit: B('phần', 'parts'),
            range: B('số nguyên từ 2 đến 9', 'whole numbers 2 to 9'),
            keep: B('chiều dài thanh và tô đúng 1 phần', 'bar length and 1 shaded part'),
            rule: B('càng nhiều phần bằng nhau, mỗi phần 1/n càng nhỏ', 'more equal parts means a smaller 1/n piece')
          }
        },
        {
          id: 'm', kind: 'choice',
          label: B('Số phần thanh trên để so (m)', 'Parts in top bar to compare (m)'),
          values: [2, 3], start: 2,
          text: function (m) { return B(m + ' phần (1/' + m + ')', m + ' parts (1/' + m + ')'); },
          spec: {
            change: B('số phần bằng nhau của thanh trên', 'number of equal parts in the top bar'),
            unit: B('phần', 'parts'),
            range: B('2 hoặc 3 phần', '2 or 3 parts'),
            keep: B('cùng chiều dài với thanh dưới', 'same total length as the bottom bar'),
            rule: B('cùng thanh, số phần nhỏ hơn thì 1 phần to hơn', 'on equal bars, fewer parts gives a larger piece')
          }
        }
      ],
      draw: function (v) {
        return svg(400, 232,
          drawBar(58, v.m, SHADE_A, 'top', 'Thanh trên: 1/' + v.m + ' (' + v.m + ' phần)', 'Top bar: 1/' + v.m + ' (' + v.m + ' parts)') +
          drawBar(166, v.n, SHADE_B, 'bot', 'Thanh dưới: 1/' + v.n + ' (' + v.n + ' phần)', 'Bottom bar: 1/' + v.n + ' (' + v.n + ' parts)'));
      },
      alt: function (v) {
        var c = cmpText(v.m, v.n);
        return B('Hai thanh dài bằng nhau: thanh trên chia ' + v.m + ' phần tô 1 phần, thanh dưới chia ' + v.n + ' phần tô 1 phần. ' + c.vi + '.',
          'Two equal bars: top has ' + v.m + ' equal parts with 1 shaded, bottom has ' + v.n + ' equal parts with 1 shaded. ' + c.en + '.');
      },
      readout: function (v) {
        var c = cmpText(v.m, v.n);
        return [
          B('So 1/' + v.m + ' với 1/' + v.n + ': ' + c.vi + '.', 'Compare 1/' + v.m + ' and 1/' + v.n + ': ' + c.en + '.'),
          B('Thanh trên chia ' + v.m + ' phần đều, thanh dưới chia ' + v.n + ' phần đều trên cùng độ dài.',
            'Top bar has ' + v.m + ' equal parts and bottom has ' + v.n + ' equal parts on the same length.')
        ];
      }
    },
    explain: {
      title: B('Chia càng nhiều phần, mỗi phần càng nhỏ', 'More equal parts means smaller pieces'),
      lines: [
        B('Cùng một thanh sô-cô-la, chia cho 4 bạn thì mỗi bạn được miếng nhỏ hơn khi chia cho 3 bạn.',
          'On the same chocolate bar, sharing with 4 friends gives each friend a smaller piece than sharing with 3.'),
        B('Vì vậy 1/3 to hơn 1/4, dù số 3 bé hơn số 4.',
          'So 1/3 is bigger than 1/4, even though 3 is less than 4.'),
        B('Số phần bằng nhau càng lớn thì một phần (1/n) càng bé.',
          'The larger the number of equal parts, the smaller each single part (1/n) becomes.')
      ],
      limit: B('Chỉ so như vậy được khi hai thanh bằng nhau và mỗi thanh được chia thành các phần đều nhau.',
        'This comparison holds only when both bars are equal in size and split into equal parts.')
    },
    transfer: [
      {
        id: 'xp-fr-cake',
        question: B('Hai ổ bánh mì dài bằng nhau. Hùng ăn 1/6 ổ, Bình ăn 1/8 ổ. Ai ăn được nhiều bánh hơn?',
          'Two loaves of bread have the same length. Hung eats 1/6 of a loaf, and Binh eats 1/8 of a loaf. Who eats more bread?'),
        options: [
          { text: B('Hùng (1/6 ổ)', 'Hung (1/6 loaf)') },
          { text: B('Bình (1/8 ổ)', 'Binh (1/8 loaf)'),
            hint: B('Số 8 lớn hơn 6 nghĩa là ổ bánh phải cắt thành nhiều miếng hơn. Cắt nhiều miếng hơn thì mỗi miếng to lên hay nhỏ đi?',
              '8 is bigger than 6, so the loaf is cut into more pieces. Do more pieces make each piece bigger or smaller?') },
          { text: B('Hai bạn ăn bằng nhau (cùng 1 miếng)', 'Both eat the same (1 piece each)'),
            hint: B('Cả hai đều ăn 1 miếng, nhưng một ổ cắt 6 miếng đều và một ổ cắt 8 miếng đều. Hai miếng có bằng nhau không?',
              'Both eat 1 piece, but one loaf is cut into 6 equal pieces and the other into 8. Are the pieces the same size?') }
        ],
        correct: 0,
        proof: B('Hai ổ bánh bằng nhau, chia 6 phần thì mỗi phần to hơn chia 8 phần nên 1/6 lớn hơn 1/8.',
          'On equal loaves, splitting into 6 gives bigger pieces than splitting into 8, so 1/6 is greater than 1/8.')
      },
      {
        id: 'xp-fr-unequal',
        question: B('Chiếc bánh chưng được cắt thành 4 miếng to nhỏ khác nhau. Chi lấy 1 miếng rồi gọi đó là 1/4 chiếc bánh. Chi nói đúng không?',
          'A square rice cake is cut into 4 pieces of different sizes. Chi takes 1 piece and calls it 1/4 of the cake. Is Chi right?'),
        options: [
          { text: B('Sai, vì 4 miếng không bằng nhau', 'No, because the 4 pieces are unequal') },
          { text: B('Đúng, vì chiếc bánh đã cắt thành 4 miếng', 'Yes, because the cake was cut into 4 pieces'),
            hint: B('Muốn gọi một miếng là 1/4, cả 4 miếng cắt ra phải có kích thước thế nào với nhau?',
              'To call one piece 1/4, how must all 4 pieces compare in size?') },
          { text: B('Đúng, nếu Chi chọn miếng to nhất trong 4 miếng', 'Yes, if Chi picks the biggest of the 4 pieces'),
            hint: B('Dù chọn miếng to hay miếng nhỏ, khi 4 miếng không đều nhau thì mỗi miếng có đại diện cho một phần tư không?',
              'Whether you pick the biggest or smallest piece, if the 4 pieces are not equal, can any piece be called one quarter?') }
        ],
        correct: 0,
        proof: B('Một phần tư (1/4) chỉ đúng khi chiếc bánh được chia thành 4 phần bằng nhau.',
          'One quarter (1/4) only applies when the whole cake is divided into 4 equal parts.')
      },
      {
        id: 'xp-fr-whole',
        question: B('Mai lấy 1/4 cái bánh to, Nam lấy 1/2 cái bánh nhỏ. Phần bánh của Mai có chắc chắn ít hơn phần của Nam không?',
          'Mai takes 1/4 of a large cake, and Nam takes 1/2 of a small cake. Is Mai\'s piece surely smaller than Nam\'s?'),
        options: [
          { text: B('Chưa chắc, vì hai cái bánh to nhỏ khác nhau', 'Not surely, because the two cakes differ in size') },
          { text: B('Chắc chắn ít hơn, vì 1/4 luôn bé hơn 1/2', 'Surely smaller, because 1/4 is always less than 1/2'),
            hint: B('Thử tưởng tượng cái bánh to nặng gấp 4 lần cái bánh nhỏ: khi đó 1/4 bánh to so với 1/2 bánh nhỏ thế nào?',
              'Imagine the large cake is 4 times as heavy as the small cake: how would 1/4 of the large cake compare to 1/2 of the small one?') },
          { text: B('Chắc chắn nhiều hơn, vì bánh của Mai to hơn', 'Surely larger, because Mai\'s cake is bigger'),
            hint: B('Nếu cái bánh to chỉ nhỉnh hơn bánh nhỏ một chút xíu thì 1/4 bánh to có vượt được 1/2 bánh nhỏ không?',
              'If the large cake is only slightly bigger than the small one, would 1/4 of it still beat 1/2 of the small cake?') }
        ],
        correct: 0,
        proof: B('Không chắc chắn được vì thiếu điều kiện hai cái bánh bằng nhau: nếu bánh to 400 g và bánh nhỏ 100 g thì 1/4 bánh to (100 g) lại nhiều hơn 1/2 bánh nhỏ (50 g).',
          'Not surely, because the two cakes are not equal: if the large cake is 400 g and the small one is 100 g, 1/4 of 400 g (100 g) beats 1/2 of 100 g (50 g).')
      }
    ],
    done: B('Cùng một vật chia đều, chia càng nhiều phần thì mỗi phần càng nhỏ; cách so 1/m với 1/n này chỉ đúng khi hai vật bằng nhau.',
      'On equal wholes split evenly, more parts means smaller pieces; comparing 1/m and 1/n requires equal wholes.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
