/* Phòng thử · Toán 3 · m3-chance · kỹ năng ch-make (Lô PT-3).
 * Bag with `red` in 0..4 and `blue` in 0..4 (25 combos). Fixed event: picking 1 red marble blindfolded.
 * Rules: (0,0) empty bag; red=0 & blue>0 -> Không thể; blue=0 & red>0 -> Chắc chắn; both>0 -> Có thể.
 * Grade 3 uses only three terms (chắc chắn / có thể / không thể), no fractions or percentages.
 * Question ids xp-ch-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (Khả năng xảy ra của một sự kiện); số, lời và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', RED = '#dc2626', BLUE = '#2563eb', BAG_BG = '#fef3c7', BAG_STROKE = '#b45309';
  var OK_C = '#0f766e', WARN_C = '#b45309', NO_C = '#b91c1c', MUTED = '#475569';

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function outcome(red, blue) {
    if (red === 0 && blue === 0) return { kind: 'empty', vi: 'Túi rỗng: chưa lấy được bi nào', en: 'Empty bag: no marbles to pick', color: MUTED };
    if (red === 0) return { kind: 'impossible', vi: 'Không thể lấy được bi đỏ', en: 'Impossible to pick red', color: NO_C };
    if (blue === 0) return { kind: 'certain', vi: 'Chắc chắn lấy được bi đỏ', en: 'Certain to pick red', color: OK_C };
    return { kind: 'possible', vi: 'Có thể lấy được bi đỏ', en: 'Possible to pick red', color: WARN_C };
  }

  function drawBag(red, blue, showStatus) {
    var out = outcome(red, blue);
    var s = '';
    if (showStatus) {
      s += T(200, 26, out.vi, out.en, { size: 22, weight: 700, fill: out.color, anchor: 'middle' });
    } else {
      s += T(200, 26, 'Túi có ' + red + ' bi đỏ và ' + blue + ' bi xanh', 'Bag: ' + red + ' red and ' + blue + ' blue', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    }

    // Bag neck & body
    s += '<path d="M150,76 L250,76 L236,92 L164,92 Z" fill="' + BAG_BG + '" stroke="' + BAG_STROKE + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<rect x="64" y="92" width="272" height="132" rx="22" fill="' + BAG_BG + '" stroke="' + BAG_STROKE + '" stroke-width="2.8"/>';

    var balls = [];
    for (var i = 0; i < red; i++) balls.push('red');
    for (var j = 0; j < blue; j++) balls.push('blue');

    if (balls.length === 0) {
      s += T(200, 154, 'Túi rỗng', 'Empty bag', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
    } else {
      var xs = [110, 170, 230, 290];
      var ys = [132, 184];
      for (var k = 0; k < balls.length; k++) {
        var row = k < 4 ? 0 : 1;
        var col = k % 4;
        var rowCount = row === 0 ? Math.min(4, balls.length) : balls.length - 4;
        var offset = (4 - rowCount) * 30;
        var bx = xs[col] + offset;
        var by = balls.length <= 4 ? 158 : ys[row];
        var fill = balls[k] === 'red' ? RED : BLUE;
        s += '<circle data-ball="' + balls[k] + '" cx="' + bx + '" cy="' + by + '" r="20" fill="' + fill + '" stroke="#ffffff" stroke-width="2.5"/>';
      }
    }

    s += T(200, 250, red + ' bi đỏ · ' + blue + ' bi xanh', red + ' red · ' + blue + ' blue', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    return svg(400, 286, s);
  }

  KL.labs.define({
    lesson: 'm3-chance',
    skill: 'ch-make',
    minutes: [1, 3, 2],
    use: B('Đổi số bi đỏ và bi xanh trong túi để thấy khi nào việc lấy được bi đỏ là chắc chắn, có thể hay không thể.',
      'Change the red and blue marbles in the bag to see when picking red is certain, possible, or impossible.'),
    hero: {
      tag: B('Chắc chắn · Có thể · Không thể', 'Certain · Possible · Impossible'),
      question: B('Túi có 3 bi đỏ và 1 bi xanh. Nhắm mắt lấy 1 bi: chắc chắn được bi đỏ không?',
        'A bag has 3 red and 1 blue marble. Pick 1 eyes closed: is red certain?'),
      lead: B('Con thử đổi số bi đỏ và bi xanh trong túi rồi xem kết luận thay đổi ra sao nhé!',
        'Try changing the red and blue marbles in the bag and see how the outcome changes!')
    },
    base: {
      text: B('Trong túi có 3 viên bi đỏ và 1 viên bi xanh. Con nhắm mắt thò tay lấy ra 1 viên bi.',
        'A bag holds 3 red marbles and 1 blue marble. You close your eyes and pick 1 marble.'),
      draw: function () { return drawBag(3, 1, false); },
      alt: B('Túi có 3 viên bi đỏ và 1 viên bi xanh.', 'A bag containing 3 red marbles and 1 blue marble.')
    },
    predict: {
      question: B('Nhắm mắt lấy 1 viên bi từ túi có 3 bi đỏ và 1 bi xanh. Nói thế nào là đúng?',
        'Pick 1 marble eyes closed from 3 red and 1 blue. Which statement is right?'),
      options: [
        B('Có thể lấy được bi đỏ', 'Possible to pick a red marble'),
        B('Chắc chắn lấy được bi đỏ vì bi đỏ nhiều hơn', 'Certain to pick red because there are more red marbles'),
        B('Không thể lấy được bi đỏ', 'Impossible to pick a red marble')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số bi đỏ và bi xanh trong túi', 'Change the red and blue marbles in the bag'),
      keep: B('Giữ nguyên cách lấy: nhắm mắt lấy 1 viên bi, sự kiện xét là "lấy được bi đỏ".',
        'Keep the rule: pick 1 marble eyes closed, checking the event "picking a red marble".'),
      controls: [
        {
          id: 'red', kind: 'range',
          label: B('Số bi đỏ trong túi', 'Red marbles in the bag'),
          values: [0, 1, 2, 3, 4], start: 3,
          text: function (r) { return B(r + ' bi đỏ', r + ' red'); },
          spec: {
            change: B('số viên bi đỏ trong túi', 'number of red marbles in the bag'),
            unit: B('viên bi', 'marbles'),
            range: B('0 đến 4 bi đỏ', '0 to 4 red marbles'),
            keep: B('cách lấy 1 bi nhắm mắt và sự kiện "lấy được bi đỏ"', 'picking 1 marble eyes closed and event "picking red"'),
            rule: B('có 0 bi đỏ (và có bi xanh) thì không thể; có bi đỏ và có bi xanh thì có thể; chỉ toàn bi đỏ thì chắc chắn', '0 red (with blue) is impossible; both colours is possible; only red is certain')
          }
        },
        {
          id: 'blue', kind: 'range',
          label: B('Số bi xanh trong túi', 'Blue marbles in the bag'),
          values: [0, 1, 2, 3, 4], start: 1,
          text: function (b) { return B(b + ' bi xanh', b + ' blue'); },
          spec: {
            change: B('số viên bi xanh trong túi', 'number of blue marbles in the bag'),
            unit: B('viên bi', 'marbles'),
            range: B('0 đến 4 bi xanh', '0 to 4 blue marbles'),
            keep: B('cách lấy 1 bi nhắm mắt và sự kiện "lấy được bi đỏ"', 'picking 1 marble eyes closed and event "picking red"'),
            rule: B('hễ còn ít nhất 1 bi xanh cùng bi đỏ thì chưa chắc chắn được bi đỏ; bỏ hết bi xanh (còn bi đỏ) mới chắc chắn', 'any blue marble with red means red is not certain; removing all blue (with red left) makes red certain')
          }
        }
      ],
      draw: function (v) { return drawBag(v.red, v.blue, true); },
      alt: function (v) {
        var out = outcome(v.red, v.blue);
        return B('Túi có ' + v.red + ' bi đỏ và ' + v.blue + ' bi xanh: ' + out.vi + '.',
          'Bag with ' + v.red + ' red and ' + v.blue + ' blue marbles: ' + out.en + '.');
      },
      readout: function (v) {
        var out = outcome(v.red, v.blue);
        if (out.kind === 'empty') {
          return [
            B('Túi rỗng: chưa lấy được bi nào.', 'Empty bag: no marbles to pick.'),
            B('Hãy thêm ít nhất 1 viên bi vào túi để thử nhé.', 'Add at least 1 marble to the bag to test.')
          ];
        }
        var why = out.kind === 'impossible'
          ? B('Trong túi không có viên bi đỏ nào cả.', 'There are no red marbles in the bag at all.')
          : (out.kind === 'certain'
            ? B('Mọi viên bi trong túi đều là bi đỏ, không còn màu nào khác.', 'Every marble in the bag is red, with no other colour.')
            : B('Trong túi có cả bi đỏ lẫn bi xanh, nên có thể trúng đỏ hoặc trúng xanh.', 'Both red and blue are in the bag, so you could get red or blue.'));
        return [B('Kết luận: ' + out.vi + '.', 'Result: ' + out.en + '.'), why];
      }
    },
    explain: {
      title: B('Nhiều hơn chưa phải là chắc chắn', 'More marbles does not mean certain'),
      lines: [
        B('Chỉ cần còn 1 viên bi xanh trong túi, con vẫn có thể nhắm mắt lấy trúng viên bi xanh đó.',
          'As long as even 1 blue marble is in the bag, you can still pick it with eyes closed.'),
        B('Muốn chắc chắn lấy được bi đỏ, trong túi phải có ít nhất 1 bi đỏ và không có viên bi màu nào khác.',
          'To be certain of picking red, the bag must have at least 1 red marble and no other colours.'),
        B('Chỉ khi trong túi có 0 bi đỏ (và có bi xanh) thì việc lấy được bi đỏ mới là không thể.',
          'Only when there are 0 red marbles (and some blue) is picking red impossible.')
      ],
      limit: B('Kết luận chỉ đúng khi con nhắm mắt lấy 1 viên bi và mọi viên bi trong túi đều có thể bị tay chạm tới.',
        'This rule holds only when picking 1 marble eyes closed and every marble in the bag can be reached.')
    },
    transfer: [
      {
        id: 'xp-ch-make-blue',
        question: B('Hộp có 2 bi đỏ và 3 bi xanh. Muốn nhắm mắt lấy 1 bi chắc chắn được bi xanh, con cần làm gì?',
          'A box has 2 red and 3 blue marbles. What must you do so picking 1 marble eyes closed is certain to be blue?'),
        options: [
          { text: B('Bỏ hết 2 bi đỏ ra khỏi hộp', 'Remove all 2 red marbles from the box') },
          { text: B('Thêm 3 bi xanh nữa vào hộp cho bi xanh thật nhiều', 'Add 3 more blue marbles so blue outnumbers red'),
            hint: B('Nếu vẫn còn 2 bi đỏ trong hộp thì nhắm mắt lấy 1 bi có thể trúng bi đỏ không?',
              'If 2 red marbles stay in the box, could you still pick a red one eyes closed?') },
          { text: B('Bỏ bớt 1 bi đỏ để trong hộp chỉ còn lại 1 bi đỏ', 'Remove 1 red marble so only 1 red marble remains'),
            hint: B('Trong hộp còn 1 bi đỏ thì tay nhắm mắt vẫn có thể chạm trúng viên đỏ đó đấy!',
              'With 1 red marble still inside, your hand could still pick that red marble!') },
          { text: B('Giữ nguyên hộp vì bi xanh đã nhiều hơn bi đỏ rồi', 'Leave the box as it is because blue already outnumbers red'),
            hint: B('Nhiều hơn chỉ giúp "có thể" lấy được bi xanh, chưa phải là "chắc chắn".',
              'Having more blue only makes blue possible, not certain.') }
        ],
        correct: 0,
        proof: B('Bước 1: Hiện hộp còn 2 bi đỏ nên vẫn có thể lấy trúng bi đỏ. Bước 2: Bỏ hết 2 bi đỏ đi, hộp chỉ còn 3 bi xanh nên lấy 1 bi chắc chắn được bi xanh.',
          'Step 1: With 2 red marbles inside, picking red is still possible. Step 2: Removing all 2 red marbles leaves only 3 blue marbles, so picking blue is certain.')
      },
      {
        id: 'xp-ch-error-rare',
        question: B('Hộp có 4 bi đỏ và 1 bi xanh. Nam nói: "Bi xanh ít quá nên không thể lấy được bi xanh." Nam sai ở đâu?',
          'A box has 4 red and 1 blue marble. Nam says: "There is so little blue that picking blue is impossible." Where is Nam wrong?'),
        options: [
          { text: B('Vẫn còn 1 bi xanh nên có thể lấy trúng bi xanh', 'There is still 1 blue marble, so picking blue is possible') },
          { text: B('Đáng lẽ phải nói chắc chắn lấy được bi xanh mới đúng', 'It should be called certain to pick a blue marble instead'),
            hint: B('Hộp còn tới 4 bi đỏ, vậy có chắc chắn lấy được bi xanh không?',
              'There are 4 red marbles in the box, so can picking blue be certain?') },
          { text: B('Nam nói đúng vì 1 bi xanh quá ít so với 4 bi đỏ', 'Nam is right because 1 blue is too few next to 4 red'),
            hint: B('"Không thể" chỉ dùng khi trong hộp có 0 bi xanh. Ở đây hộp có mấy bi xanh?',
              '"Impossible" only applies when there are 0 blue marbles. How many blue marbles are here?') },
          { text: B('Phải có ít nhất 2 bi xanh mới gọi là có thể lấy được', 'You need at least 2 blue marbles for it to be possible'),
            hint: B('Chỉ cần trong hộp có đúng 1 bi xanh, nhắm mắt lấy có thể trúng viên đó không?',
              'If even 1 blue marble is in the box, can you pick it eyes closed?') }
        ],
        correct: 0,
        proof: B('Bước 1: Hộp có 1 bi xanh (không phải 0 bi xanh). Bước 2: Vì có cả bi đỏ lẫn bi xanh nên việc lấy được bi xanh là có thể, không phải không thể.',
          'Step 1: The box has 1 blue marble (not 0). Step 2: Because both colours are present, picking blue is possible, not impossible.')
      },
      {
        id: 'xp-ch-pick-two',
        question: B('Hộp có 1 bi đỏ và 3 bi xanh. Nhắm mắt lấy cùng lúc 2 viên bi. Nói "chắc chắn có ít nhất 1 bi xanh" là đúng hay sai?',
          'A box has 1 red and 3 blue marbles. Pick 2 marbles at once eyes closed. Is "certain to get at least 1 blue" right or wrong?'),
        options: [
          { text: B('Đúng, vì chỉ có 1 bi đỏ nên viên còn lại phải là bi xanh', 'Right, since there is only 1 red, the other must be blue') },
          { text: B('Sai, vì nhắm mắt lấy có thể trúng cả 2 viên đều màu đỏ', 'Wrong, because you could pick 2 red marbles eyes closed'),
            hint: B('Nhìn kỹ số bi đỏ trong hộp: cả hộp có mấy viên bi đỏ mà lấy được 2 viên đỏ?',
              'Check how many red marbles exist in the box: can you pick 2 red marbles from 1?') },
          { text: B('Sai, chỉ gọi là có thể vì trong hộp vẫn còn 1 bi đỏ', 'Wrong, it is only possible because 1 red marble is inside'),
            hint: B('Giả sử viên thứ nhất trúng đúng 1 bi đỏ duy nhất. Vậy viên thứ hai lấy trong 3 viên còn lại là màu gì?',
              'Suppose the first marble is the only red one. What colour must the second marble be?') },
          { text: B('Sai, vì nhắm mắt lấy thì không bao giờ chắc chắn được', 'Wrong, because picking eyes closed can never be certain'),
            hint: B('Thử liệt kê hai kết quả có thể khi lấy 2 viên: (1 đỏ, 1 xanh) hoặc (2 xanh). Cả hai đều có bi xanh không?',
              'List the only outcomes for 2 marbles: (1 red, 1 blue) or (2 blue). Do both include blue?') }
        ],
        correct: 0,
        proof: B('Bước 1: Cả hộp chỉ có 1 bi đỏ nên không thể lấy ra 2 bi đỏ. Bước 2: Hai viên lấy ra chỉ có thể là (1 đỏ, 1 xanh) hoặc (2 xanh), cả hai đều có ít nhất 1 bi xanh nên là chắc chắn.',
          'Step 1: There is only 1 red marble, so 2 red marbles cannot be picked. Step 2: The 2 marbles must be (1 red, 1 blue) or (2 blue), so getting at least 1 blue is certain.')
      }
    ],
    done: B('Với 1 lần lấy nhắm mắt: không có màu đó là không thể, chỉ toàn màu đó là chắc chắn, có từ hai màu trở lên là có thể.',
      'For one blindfolded pick: none of that colour is impossible, only that colour is certain, and two or more colours is possible.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
