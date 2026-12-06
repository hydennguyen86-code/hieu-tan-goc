/* [Opus] m3-chance - Chắc chắn, có thể, không thể (Toán 3 KNTT, "Khả năng xảy ra của một sự kiện"; số bài theo exams/toan3-t5.js
 * là Bài 74, chờ đối chiếu SGK). Original text and figures.
 * Every box, spinner and number card is drawn by the widget model (M.boxSvg / M.spinnerSvg / M.cardsSvg), so the marbles counted
 * in a picture are the marbles the text names (tests count <circle class="marble" data-color>, <path class="sector">, <g class="ncard">).
 * The core is two questions: "Hộp có màu đó không?" (không: không thể) and "Còn màu khác không?" (không: chắc chắn; còn: có thể).
 * Practice is ordered by skill (IXL style): gọi tên khả năng (ch-kind) · đổi hộp để được khả năng cần có (ch-make).
 * Some mcq carry `variants`: after a wrong answer and the "why was it wrong?" gate, the retry asks a fresh event about the SAME
 * picture (js/components.js draws the figure once, so a variant never needs a new picture). */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var M = KL.widgets['m3-chance/marble-box'].model, make = M.make;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function opt(vi, en, fbVi, fbEn, correct) { var o = { text: q(vi, en), feedback: q(fbVi, fbEn) }; if (correct) o.correct = true; return o; }
  var CERT = ['Chắc chắn', 'Certain'], POSS = ['Có thể', 'Possible'], IMPO = ['Không thể', 'Impossible'];
  function k3(kind, fbVi, fbEn, correct) { return opt(kind[0], kind[1], fbVi, fbEn, correct); }
  /** a marble of colour c drawn alone, crossed out in red: "there is none of this colour" */
  function crossed(x, y, c) {
    var C = M.COLORS[c];
    return '<circle class="missing" data-color="' + c + '" cx="' + x + '" cy="' + y + '" r="20" fill="' + C.fill + '" opacity="0.45" stroke="' + C.ink + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
      '<path d="M' + (x - 24) + ',' + (y - 24) + ' L' + (x + 24) + ',' + (y + 24) + ' M' + (x + 24) + ',' + (y - 24) + ' L' + (x - 24) + ',' + (y + 24) + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>';
  }
  function small(markup, x, y, k) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (k || 0.6) + ')">' + markup + '</g>'; }

  /* ---------- the boxes ---------- */
  var ALL_RED = make({ red: 5 }), MIXED = make({ red: 3, blue: 2 }), FEW = make({ red: 4, blue: 1 }), THREE_ONE = make({ red: 3, blue: 1 }),
    TWO_THREE = make({ red: 2, blue: 3 }), FAIR = make({ red: 4, blue: 2 });

  var figHook = card(M.boxSvg(FEW), 220);
  var picCertain = card(M.boxSvg(ALL_RED, { ring: 'red' }), 220);
  var picPossible = card(M.boxSvg(MIXED, { ring: 'blue' }), 220);
  var picImpossible = card(M.boxSvg(MIXED, { cx: 170, cross: 'yellow' }), 220);
  var picFew = card(M.boxSvg(FEW, { ring: 'blue' }), 220);
  var picCheckKind = card(M.boxSvg(TWO_THREE), 220);
  /** a marble taken OUT of the box (drawn beside it; not a "marble" of any box) */
  function outside(x, y, c) { var C = M.COLORS[c]; return '<circle class="out" data-color="' + c + '" cx="' + x + '" cy="' + y + '" r="18" fill="' + C.fill + '" stroke="' + C.ink + '" stroke-width="2.5"/>'; }
  var picMakeCertain = card(small(M.boxSvg(MIXED, { cx: 120, top: 10 }), 6, 30) + KL.svg.arrow(166, 80, 226, 80, MUTED, 5) +
    small(M.boxSvg(make({ red: 3 }), { cx: 120, top: 10 }), 236, 30) +
    KL.svg.arrow(110, 134, 150, 172, RED, 4) + outside(176, 182, 'blue') + outside(220, 182, 'blue'), 220);
  var picSpinner = card(M.spinnerSvg(['red', 'blue', 'red', 'blue'], { cx: 160 }) + crossed(320, 118, 'yellow'), 220);
  var picCards = card(M.cardsSvg([2, 5, 8, 9], { y: 50 }) + '<rect x="' + (200 - 156 + 82 - 4) + '" y="44" width="74" height="102" rx="14" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-dasharray="8 5"/>', 200);
  var picSpinBlue = card(M.spinnerSvg(['blue', 'blue', 'blue', 'blue']), 220);
  var picSpin3 = card(M.spinnerSvg(['red', 'blue', 'yellow']), 220);
  var picCards4 = card(M.cardsSvg([2, 5, 8, 9], { y: 50 }), 200);
  var picThreeOne = card(M.boxSvg(THREE_ONE), 220);
  var picFourRed = card(M.boxSvg(make({ red: 4 })), 220);
  var picMixed = card(M.boxSvg(MIXED), 220);
  var picAllRed = card(M.boxSvg(ALL_RED), 220);
  var figFair = card(M.boxSvg(FAIR, { cx: 145 }) + '<circle class="key" cx="300" cy="82" r="16" fill="' + M.COLORS.red.fill + '" stroke="' + M.COLORS.red.ink + '" stroke-width="2.5"/>' +
    T(324, 90, 'kẹo', 'sweet', { size: 24, weight: 800, fill: INK, anchor: 'start' }) +
    '<circle class="key" cx="300" cy="150" r="16" fill="' + M.COLORS.blue.fill + '" stroke="' + M.COLORS.blue.ink + '" stroke-width="2.5"/>' +
    T(324, 158, 'bút chì', 'pencil', { size: 22, weight: 800, fill: INK, anchor: 'start' }), 220);

  /* the summary map: three rows, each = the event's marble, a small box, the word */
  var figMap = (function () {
    var s = T(200, 34, 'Không nhìn, lấy 1 viên', 'Take 1 without looking', { size: 24, weight: 900, fill: '#7c3aed' });
    var rows = [
      { c: 'red', box: ALL_RED, word: CERT, fill: GREEN },
      { c: 'blue', box: MIXED, word: POSS, fill: '#b45309' },
      { c: 'yellow', box: MIXED, word: IMPO, fill: RED }
    ];
    rows.forEach(function (r, i) {
      var y = 72 + i * 118, C = M.COLORS[r.c];
      s += '<rect x="8" y="' + y + '" width="384" height="108" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>';
      s += '<circle class="event" data-color="' + r.c + '" cx="40" cy="' + (y + 54) + '" r="18" fill="' + C.fill + '" stroke="' + C.ink + '" stroke-width="2.5"/>' +
        T(40, y + 96, '?', '', { size: 22, weight: 900, fill: INK });
      s += small(M.boxSvg(r.box, { cx: 120, top: 0 }), 70, y + 8, 0.6);
      s += T(300, y + 56, r.word[0], r.word[1], { size: 28, weight: 900, fill: r.fill });
    });
    return '<svg viewBox="0 0 400 430" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="430" rx="16" fill="#f8fafc"/>' + s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm3-chance',
    version: 2,
    minutes: 20,
    summary: q('Hộp có 4 bi đỏ, 1 bi xanh. Nhắm mắt lấy 1 viên thì có chắc chắn ra bi đỏ không? Cùng tìm hiểu chắc chắn, có thể, không thể.', 'A box has 4 red marbles and 1 blue. Eyes shut, take 1: is red certain? Learn certain, possible and impossible.'),

    terms: [
      { vi: 'chắc chắn', en: 'certain', note: q('lần nào cũng xảy ra', 'happens every time') },
      { vi: 'có thể', en: 'possible', note: q('lúc xảy ra, lúc không', 'may or may not happen') },
      { vi: 'không thể', en: 'impossible', note: q('không bao giờ xảy ra', 'never happens') },
      { vi: 'sự kiện', en: 'event' },
      { vi: 'lấy ngẫu nhiên (không nhìn)', en: 'pick at random (without looking)' },
      { vi: 'vòng quay', en: 'spinner' }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán 3: Khả năng xảy ra của một sự kiện', 'Maths 3: how likely is an event (Vietnamese)'),
        url: search('toán lớp 3 khả năng xảy ra của một sự kiện kết nối tri thức') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Chắc chắn, có thể, không thể lớp 3', 'Certain, possible, impossible, grade 3 (Vietnamese)'),
        url: search('chắc chắn có thể không thể toán lớp 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chắc chắn, có thể, không thể (tiếng Anh)', 'Certain, possible, impossible for kids'),
        url: search('certain possible impossible probability for kids grade 3') }
    ],

    steps: {
      hook: {
        scenario: q('Hộp có 4 bi đỏ và 1 bi xanh. Nam nói: “Nhắm mắt lấy 1 viên thì chắc chắn được bi đỏ, vì bi đỏ nhiều hơn.”',
          'A box has 4 red marbles and 1 blue. Nam says: “Take 1 with your eyes shut and you will certainly get red, because there are more reds.”'),
        figure: { svg: figHook, alt: q('Hộp có 4 bi đỏ và 1 bi xanh.', 'A box with 4 red marbles and 1 blue marble.') },
        prompt: q('Nam nói đúng không?', 'Is Nam right?'),
        options: [
          { text: q('Đúng, vì bi đỏ nhiều hơn', 'Yes, because there are more reds') },
          { text: q('Chưa đúng, vì có thể lấy phải bi xanh', 'No, because you might get the blue one') },
          { text: q('Sai, vì không thể lấy được bi đỏ', 'No, because red is impossible') }
        ],
        answer: 1,
        reveal: q('Trong hộp còn 1 bi xanh. Nhắm mắt thì có thể bốc trúng đúng viên đó.\nNên lấy được bi đỏ chỉ là **có thể**, chưa phải chắc chắn.',
          'There is still 1 blue marble. With your eyes shut you might pick exactly that one.\nSo getting red is only **possible**, not certain.')
      },

      explore: {
        intro: q('Có hai chế độ. Ở **Đoán rồi bốc**, con chọn hộp, chọn màu, đoán trước rồi bốc thử. Ở **Con tự xếp hộp**, con bấm + và − để hộp làm đúng yêu cầu.',
          'There are two views. **Guess, then pick**: choose a box and a colour, guess first, then test by picking. **Fill the box yourself**: use + and − so the box does the job.'),
        widget: 'm3-chance/marble-box',
        tasks: [
          { id: 'certain', auto: true, text: q('Chọn hộp A, bi đỏ. Đoán đúng khả năng.', 'Choose box A and red. Guess it right.') },
          { id: 'impossible', auto: true, text: q('Chọn một màu không có trong hộp. Đoán đúng khả năng.', 'Choose a colour that is not in the box. Guess it right.') },
          { id: 'possible', auto: true, text: q('Chọn hộp B hoặc C, bi xanh. Bi xanh ít hơn thì sao?', 'Choose box B or C and blue. There are fewer blues: so what?') },
          { id: 'draw', auto: true, text: q('Ở hộp B hoặc C, đoán trước rồi bấm “Bốc thử” 6 lần. Lần nào ra màu gì?', 'In box B or C, guess first, then press “Pick one” 6 times. Which colours come out?') },
          { id: 'self', auto: true, text: q('Chọn “Con tự xếp hộp”, làm xong cả ba yêu cầu.', 'Choose “Fill the box yourself” and do all three jobs.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Hai câu hỏi', 'Two questions'), items: [
            { svg: picImpossible, alt: q('Hộp có 3 bi đỏ và 2 bi xanh. Bên cạnh là một bi vàng bị gạch chéo đỏ, nghĩa là hộp không có bi vàng.', 'A box with 3 red and 2 blue marbles. Beside it, a yellow marble crossed out in red: there is no yellow.'),
              text: q('Hộp có bi vàng không? Không, nên lấy được bi vàng là **không thể**.', 'Is there a yellow? No: getting yellow is **impossible**.') },
            { svg: picCertain, alt: q('Hộp có 5 bi, cả 5 đều đỏ, viên nào cũng được khoanh.', 'A box of 5 marbles, all red, each one ringed.'),
              text: q('Toàn bi đỏ, không có màu khác, nên **chắc chắn** lấy được bi đỏ.', 'All red, no other colour: getting red is **certain**.') },
            { svg: picPossible, alt: q('Hộp có 3 bi đỏ và 2 bi xanh, hai bi xanh được khoanh.', 'A box with 3 red and 2 blue marbles; the 2 blue ones are ringed.'),
              text: q('Có bi xanh, còn bi đỏ, nên lấy được bi xanh là **có thể**.', 'Blue is there, red too: getting blue is **possible**.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Hỏi trước **hộp có màu đó không?** Không có thì không thể. Có thì hỏi tiếp **còn màu khác không?** Không còn thì chắc chắn. Còn thì có thể.',
            'First ask: **is that colour in the box?** If not: impossible. If yes, ask: **is any other colour there?** No: certain. Yes: possible.') },
          { type: 'check', question: { id: 'c-kind', type: 'mcq', kind: 'explain',
            figure: { svg: picCheckKind, alt: q('Hộp có 2 bi đỏ và 3 bi xanh.', 'A box with 2 red and 3 blue marbles.') },
            prompt: q('Hộp có 2 bi đỏ và 3 bi xanh. Không nhìn, lấy 1 viên. Lấy được bi đỏ là thế nào?', '2 red and 3 blue marbles. Without looking, take 1. Getting red is…'),
            options: [
              k3(POSS, 'Đúng rồi! Có 2 bi đỏ nên có thể lấy được, nhưng cũng có thể ra bi xanh.', 'Right! There are 2 reds, so you may get one, but you may get blue too.', true),
              k3(IMPO, 'Bi đỏ ít hơn bi xanh nhưng vẫn có 2 viên. Ít hơn không có nghĩa là không thể.', 'There are fewer reds, but still 2. Fewer does not mean impossible.'),
              k3(CERT, 'Hộp còn 3 bi xanh, có lúc lấy ra bi xanh. Nên không chắc chắn được bi đỏ.', 'There are 3 blues, so sometimes you get blue. Red is not certain.')
            ],
            explain: q('Có bi đỏ và còn bi xanh, nên lấy được bi đỏ là có thể.', 'Red is there and blue too, so getting red is possible.') } },
          { type: 'callout', kind: 'myth', text: q('**“Bi xanh ít quá nên không thể lấy được.”** Sai. Chỉ còn 1 bi xanh thì vẫn **có thể** bốc trúng viên đó.',
            '**“Too few blues, so blue is impossible.”** No. With even 1 blue left you **may** pick it.') },
          { type: 'callout', kind: 'myth', text: q('**“Bi đỏ nhiều hơn nên chắc chắn ra bi đỏ.”** Sai. Hộp còn màu khác thì chỉ là **có thể**.',
            '**“More reds, so red is certain.”** No. If another colour is there, it is only **possible**.') },
          { type: 'figure', svg: picMakeCertain, alt: q('Bên trái là hộp có 3 bi đỏ, 2 bi xanh. Mũi tên chỉ sang hộp bên phải, giờ chỉ còn 3 bi đỏ. Hai bi xanh đã được bỏ ra, nằm ngoài hộp.', 'Left, a box with 3 red and 2 blue. An arrow points to the box on the right, which now has only 3 red. The 2 blue marbles have been taken out and lie outside the box.'),
            caption: q('Bỏ hết bi xanh ra thì lấy được bi đỏ thành **chắc chắn**.', 'Take out every blue: getting red becomes **certain**.') },
          { type: 'check', question: { id: 'c-make', type: 'mcq', kind: 'what-if',
            figure: { svg: picMixed, alt: q('Hộp có 3 bi đỏ và 2 bi xanh.', 'A box with 3 red and 2 blue marbles.') },
            prompt: q('Hộp có 3 bi đỏ, 2 bi xanh. Làm thế nào để lấy được bi đỏ là chắc chắn?', '3 red and 2 blue. How do you make getting red certain?'),
            options: [
              opt('Bỏ hết 2 bi xanh ra', 'Take out both blues', 'Đúng rồi! Hộp chỉ còn bi đỏ, viên nào lấy ra cũng đỏ.', 'Right! Only reds are left, so every pick is red.', true),
              opt('Thêm 3 bi đỏ nữa', 'Add 3 more reds', 'Bi đỏ nhiều hơn nhưng vẫn còn bi xanh, nên vẫn chỉ là có thể.', 'More reds, but the blues are still there: only possible.'),
              opt('Bỏ 1 bi xanh ra', 'Take out 1 blue', 'Còn 1 bi xanh thì vẫn có thể bốc trúng nó. Phải bỏ hết bi xanh.', 'With 1 blue left you may still pick it. Take out every blue.')
            ],
            explain: q('Muốn chắc chắn thì trong hộp chỉ được có màu đó.', 'For certain, the box may hold only that colour.') } },
          { type: 'chain', title: q('Không chỉ hộp bi', 'Not only boxes of marbles'), items: [
            { svg: picSpinner, alt: q('Vòng quay chia 4 phần bằng nhau: đỏ, xanh, đỏ, xanh. Bên cạnh là một chấm vàng bị gạch chéo.', 'A spinner in 4 equal parts: red, blue, red, blue. Beside it, a yellow dot crossed out.'),
              text: q('Vòng quay chỉ có đỏ, xanh. Kim dừng ở màu vàng là **không thể**.', 'The spinner is only red and blue. Landing on yellow: **impossible**.') },
            { svg: picCards, alt: q('Bốn thẻ số 2, 5, 8, 9. Thẻ số 5 có khung xanh lá nét đứt.', 'Four cards: 2, 5, 8, 9. Card 5 has a dashed green frame.'),
              text: q('Úp bốn thẻ, rút 1 thẻ. Rút được thẻ số 5 là **có thể**.', 'Turn the four cards over, draw 1. Getting 5: **possible**.') }
          ] },
          { type: 'check', question: { id: 'c-spin', type: 'mcq', kind: 'explain',
            figure: { svg: picSpinBlue, alt: q('Vòng quay chia 4 phần, cả 4 phần đều màu xanh.', 'A spinner in 4 parts, all 4 blue.') },
            prompt: q('Vòng quay có 4 phần, đều màu xanh. Quay một lần. Kim dừng ở màu xanh là thế nào?', 'All 4 parts of the spinner are blue. Spin once. Landing on blue is…'),
            options: [
              k3(CERT, 'Đúng rồi! Phần nào cũng xanh, kim dừng đâu cũng là màu xanh.', 'Right! Every part is blue, so wherever it stops is blue.', true),
              k3(POSS, '“Có thể” là lúc được, lúc không. Ở đây lần nào cũng được màu xanh, nên là chắc chắn.', '“Possible” means sometimes. Here it is blue every time: certain.'),
              k3(IMPO, 'Vòng quay toàn màu xanh thì kim chỉ dừng được ở màu xanh. Đó là chắc chắn.', 'An all-blue spinner can only stop on blue: certain.')
            ],
            explain: q('Không có màu nào khác, nên kim dừng ở màu xanh là chắc chắn.', 'There is no other colour, so landing on blue is certain.') } },
          { type: 'callout', kind: 'model', text: q('**Chắc chắn** là lần nào cũng xảy ra. **Có thể** là lúc xảy ra, lúc không. **Không thể** là không bao giờ xảy ra.',
            '**Certain**: it happens every time. **Possible**: sometimes it happens, sometimes not. **Impossible**: it never happens.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ ba hàng, mỗi hàng một bi, một hộp và một chữ. Bi đỏ với hộp 5 bi đỏ là chắc chắn. Bi xanh với hộp 3 đỏ 2 xanh là có thể. Bi vàng với hộp 3 đỏ 2 xanh là không thể.',
            'A map in three rows: a marble, a box and a word. Red, a box of 5 red: certain. Blue, a box of 3 red and 2 blue: possible. Yellow, a box of 3 red and 2 blue: impossible.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-data-tables', note: q('Bốc thử nhiều lần rồi kẻ vạch kiểm đếm xem mỗi màu ra mấy lần, như bài Bảng số liệu.', 'Pick many times and tally how often each colour comes out, as in the data tables lesson.') }
        ],
        keyPoints: [
          { svg: picAllRed, alt: q('Hộp 5 bi đỏ.', 'A box of 5 red marbles.'), text: q('Chỉ có màu đó thì chắc chắn.', 'Only that colour: certain.') },
          { svg: picPossible, alt: q('Hộp 3 bi đỏ, 2 bi xanh, khoanh bi xanh.', '3 red and 2 blue, the blues ringed.'), text: q('Có thêm màu khác thì có thể.', 'That colour and others: possible.') },
          { svg: picImpossible, alt: q('Hộp không có bi vàng.', 'No yellow in the box.'), text: q('Không có màu đó thì không thể.', 'Colour not there: impossible.') },
          { svg: picFew, alt: q('Hộp 4 bi đỏ, 1 bi xanh, khoanh bi xanh.', '4 red and 1 blue, the blue ringed.'), text: q('Ít hơn vẫn là có thể.', 'Fewer is still possible.') }
        ]
      },

      practice: {
        questions: [
          /* skill 1 · ch-kind: gọi tên khả năng */
          { id: 'p-kind', type: 'mcq', kind: 'explain',
            figure: { svg: picThreeOne, alt: q('Hộp có 3 bi đỏ và 1 bi xanh.', 'A box with 3 red marbles and 1 blue marble.') },
            prompt: q('Không nhìn, lấy 1 viên trong hộp. Lấy được bi xanh là thế nào?', 'Without looking, take 1 from the box. Getting blue is…'),
            options: [
              k3(POSS, 'Đúng rồi! Có 1 bi xanh nên có thể lấy được, nhưng cũng có thể ra bi đỏ.', 'Right! There is 1 blue, so you may get it, but you may get red.', true),
              k3(IMPO, 'Bi xanh chỉ có 1 viên, ít hơn bi đỏ. Nhưng ít không phải là không có, nên vẫn có thể.', 'Only 1 blue, fewer than red. But few is not none: still possible.'),
              k3(CERT, 'Hộp còn 3 bi đỏ nên không chắc chắn ra bi xanh.', 'There are 3 reds too, so blue is not certain.')
            ],
            variants: [
              { prompt: q('Không nhìn, lấy 1 viên trong hộp. Lấy được bi vàng là thế nào?', 'Without looking, take 1 from the box. Getting yellow is…'),
                options: [
                  k3(IMPO, 'Đúng rồi! Hộp chỉ có bi đỏ và bi xanh, không có bi vàng.', 'Right! The box has only red and blue, no yellow.', true),
                  k3(POSS, 'Con nghĩ lấy ngẫu nhiên thì màu gì cũng có thể ra. Nhưng hộp không có bi vàng.', 'You thought any colour can come out at random. But there is no yellow.'),
                  k3(CERT, 'Hộp không có bi vàng nào, nên không bao giờ lấy được.', 'There is no yellow at all, so it never happens.')
                ],
                explain: q('Không có màu đó trong hộp thì không thể lấy được.', 'If the colour is not in the box, it is impossible.') },
              { prompt: q('Không nhìn, lấy 1 viên trong hộp. Lấy được bi đỏ hoặc bi xanh là thế nào?', 'Without looking, take 1. Getting red or blue is…'),
                options: [
                  k3(CERT, 'Đúng rồi! Viên nào trong hộp cũng đỏ hoặc xanh.', 'Right! Every marble is red or blue.', true),
                  k3(POSS, 'Hộp chỉ có bi đỏ và bi xanh. Lấy viên nào cũng là đỏ hoặc xanh, nên là chắc chắn.', 'The box has only red and blue. Any pick is red or blue: certain.'),
                  k3(IMPO, 'Hộp toàn bi đỏ và bi xanh, nên lấy viên nào cũng đúng.', 'The box is all red and blue, so any pick fits.')
                ],
                explain: q('Không còn màu nào khác ngoài đỏ và xanh, nên là chắc chắn.', 'No colour other than red and blue: certain.') }
            ],
            explain: q('Có bi xanh và còn bi đỏ, nên lấy được bi xanh là có thể.', 'Blue is there and red too, so getting blue is possible.') },

          { id: 'p-few', type: 'mcq', kind: 'find-error',
            figure: { svg: figHook, alt: q('Hộp có 4 bi đỏ và 1 bi xanh.', 'A box with 4 red marbles and 1 blue marble.') },
            prompt: q('Mai nói: “Bi xanh ít quá nên không thể lấy được bi xanh.” Mai sai ở đâu?', 'Mai says: “Too few blues, so getting blue is impossible.” What is wrong?'),
            options: [
              opt('Còn 1 bi xanh nên vẫn có thể lấy được', 'There is 1 blue, so it is still possible', 'Đúng rồi! Ít hơn không có nghĩa là không có. Có 1 viên là có thể.', 'Right! Fewer does not mean none. With 1 there, it is possible.', true),
              opt('Mai đúng, ít quá thì coi như không thể', 'Mai is right: too few counts as impossible', '“Không thể” là không bao giờ xảy ra. Có 1 bi xanh thì vẫn có lúc bốc trúng.', '“Impossible” means never. With 1 blue, sometimes you pick it.'),
              opt('Phải nói là chắc chắn lấy được bi xanh', 'She should say blue is certain', 'Hộp còn 4 bi đỏ, có lúc ra bi đỏ, nên không chắc chắn ra bi xanh.', 'There are 4 reds, so sometimes you get red. Blue is not certain.')
            ],
            variants: [
              { prompt: q('Tú nói: “Bi đỏ nhiều hơn nên chắc chắn lấy được bi đỏ.” Tú sai ở đâu?', 'Tu says: “More reds, so getting red is certain.” What is wrong?'),
                options: [
                  opt('Còn bi xanh nên chỉ là có thể', 'There is a blue, so it is only possible', 'Đúng rồi! Nhiều hơn chưa phải chắc chắn. Còn bi xanh thì có lúc ra bi xanh.', 'Right! More is not certain. With a blue there, sometimes you get blue.', true),
                  opt('Tú đúng, nhiều hơn là chắc chắn', 'Tu is right: more means certain', 'Chắc chắn là lần nào cũng ra bi đỏ. Hộp còn 1 bi xanh nên không phải lần nào cũng ra bi đỏ.', 'Certain means red every time. A blue is still there, so not every time.'),
                  opt('Phải nói là không thể lấy được bi đỏ', 'He should say red is impossible', 'Hộp có 4 bi đỏ, sao lại không thể? Lấy được bi đỏ là có thể.', 'There are 4 reds, so it is not impossible. Getting red is possible.')
                ],
                explain: q('Còn màu khác trong hộp thì chỉ là có thể, dù màu đó nhiều hơn.', 'If another colour is in the box, it is only possible, even if there are more.') }
            ],
            explain: q('Có màu đó (dù chỉ 1 viên) và còn màu khác thì là có thể.', 'That colour is there (even just 1) and others too: possible.') },

          { id: 'p-spin', type: 'mcq', kind: 'explain',
            figure: { svg: picSpin3, alt: q('Vòng quay chia 3 phần bằng nhau: đỏ, xanh, vàng.', 'A spinner in 3 equal parts: red, blue, yellow.') },
            prompt: q('Quay vòng quay một lần. Kim dừng ở màu vàng là thế nào?', 'Spin once. Landing on yellow is…'),
            options: [
              k3(POSS, 'Đúng rồi! Có phần màu vàng, nhưng còn đỏ và xanh nữa.', 'Right! There is a yellow part, but red and blue too.', true),
              k3(CERT, 'Còn phần đỏ và phần xanh, kim có thể dừng ở đó. Nên chưa chắc chắn.', 'There are red and blue parts too, so it may stop there. Not certain.'),
              k3(IMPO, 'Vòng quay có phần màu vàng, nên kim có thể dừng ở đó.', 'There is a yellow part, so it may stop there.')
            ],
            variants: [
              { prompt: q('Quay vòng quay một lần. Kim dừng ở màu tím là thế nào?', 'Spin once. Landing on purple is…'),
                options: [
                  k3(IMPO, 'Đúng rồi! Vòng quay không có phần màu tím.', 'Right! The spinner has no purple part.', true),
                  k3(POSS, 'Vòng quay chỉ có đỏ, xanh, vàng. Không có màu tím thì không thể dừng ở đó.', 'Only red, blue and yellow. No purple, so it can never stop there.'),
                  k3(CERT, 'Không có phần màu tím nào, nên không bao giờ dừng ở màu tím.', 'There is no purple part, so it never lands on purple.')
                ],
                explain: q('Màu không có trên vòng quay thì không thể.', 'A colour not on the spinner is impossible.') }
            ],
            explain: q('Vòng quay có màu vàng và còn màu khác, nên là có thể.', 'Yellow is there and other colours too: possible.') },

          { id: 'p-cards', type: 'mcq', kind: 'explain',
            figure: { svg: picCards4, alt: q('Bốn thẻ số: 2, 5, 8, 9.', 'Four number cards: 2, 5, 8, 9.') },
            prompt: q('Úp bốn thẻ xuống, rút 1 thẻ. Rút được thẻ có số bé hơn 10 là thế nào?', 'The cards are turned over. Draw 1. Getting a number less than 10 is…'),
            options: [
              k3(CERT, 'Đúng rồi! Cả bốn số đều bé hơn 10, rút thẻ nào cũng được.', 'Right! All four numbers are less than 10, so any card fits.', true),
              k3(POSS, 'Thẻ nào cũng bé hơn 10, nên lần nào cũng đúng. Đó là chắc chắn, không chỉ có thể.', 'Every card is less than 10, so it works every time: certain, not just possible.'),
              k3(IMPO, 'Con xem lại nhé, các số 2, 5, 8, 9 đều bé hơn 10.', 'Look again: 2, 5, 8 and 9 are all less than 10.')
            ],
            variants: [
              { prompt: q('Úp bốn thẻ xuống, rút 1 thẻ. Rút được thẻ số 7 là thế nào?', 'The cards are turned over. Draw 1. Getting 7 is…'),
                options: [
                  k3(IMPO, 'Đúng rồi! Không có thẻ số 7.', 'Right! There is no 7 card.', true),
                  k3(POSS, 'Chỉ có các thẻ 2, 5, 8, 9. Không có thẻ 7 thì không thể rút được.', 'Only 2, 5, 8 and 9. No 7, so you can never draw it.'),
                  k3(CERT, 'Không có thẻ số 7 nào, nên không bao giờ rút được.', 'There is no 7 card, so it never happens.')
                ],
                explain: q('Không có thẻ số 7 nên không thể rút được.', 'There is no 7, so it is impossible.') },
              { prompt: q('Úp bốn thẻ xuống, rút 1 thẻ. Rút được thẻ số 8 là thế nào?', 'The cards are turned over. Draw 1. Getting 8 is…'),
                options: [
                  k3(POSS, 'Đúng rồi! Có thẻ 8 nhưng còn 3 thẻ khác.', 'Right! There is an 8 but 3 other cards too.', true),
                  k3(CERT, 'Còn thẻ 2, 5, 9 nữa, nên không chắc chắn rút được thẻ 8.', 'There are 2, 5 and 9 too, so 8 is not certain.'),
                  k3(IMPO, 'Có thẻ số 8 trong bốn thẻ, nên có thể rút được.', 'There is an 8 among the cards, so it is possible.')
                ],
                explain: q('Có thẻ 8 và còn thẻ khác, nên là có thể.', 'There is an 8 and other cards: possible.') }
            ],
            explain: q('Thẻ nào cũng thoả mãn thì là chắc chắn.', 'If every card fits, it is certain.') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            figure: { svg: picMixed, alt: q('Hộp có 3 bi đỏ và 2 bi xanh.', 'A box with 3 red and 2 blue marbles.') },
            prompt: q('Không nhìn, lấy 1 viên trong hộp. Xếp mỗi sự kiện vào đúng ô.', 'Without looking, take 1 from the box. Sort each event.'),
            buckets: [{ id: 'certain', label: q('Chắc chắn', 'Certain') }, { id: 'possible', label: q('Có thể', 'Possible') }, { id: 'impossible', label: q('Không thể', 'Impossible') }],
            items: [
              { text: q('Lấy được bi đỏ', 'Getting red'), bucket: 'possible', feedback: q('Có bi đỏ và còn bi xanh, nên có thể.', 'Red is there and blue too: possible.') },
              { text: q('Lấy được bi xanh', 'Getting blue'), bucket: 'possible', feedback: q('Bi xanh ít hơn nhưng vẫn có, nên có thể.', 'Fewer blues, but they are there: possible.') },
              { text: q('Lấy được bi vàng', 'Getting yellow'), bucket: 'impossible', feedback: q('Hộp không có bi vàng nên không thể.', 'No yellow in the box: impossible.') },
              { text: q('Lấy được bi đỏ hoặc bi xanh', 'Getting red or blue'), bucket: 'certain', feedback: q('Viên nào cũng đỏ hoặc xanh, nên chắc chắn.', 'Every marble is red or blue: certain.') }
            ],
            explain: q('Hỏi hai câu. Có màu đó không? Còn màu khác không?', 'Ask: is that colour there, is any other colour there.') },

          /* skill 2 · ch-make: đổi hộp để được khả năng cần có */
          { id: 'p-make', type: 'mcq', kind: 'what-if',
            figure: { svg: picMixed, alt: q('Hộp có 3 bi đỏ và 2 bi xanh.', 'A box with 3 red and 2 blue marbles.') },
            prompt: q('Muốn lấy được bi vàng là có thể, con làm gì với hộp này?', 'You want getting yellow to be possible. What do you do?'),
            options: [
              opt('Thêm 1 bi vàng vào hộp', 'Put 1 yellow in', 'Đúng rồi! Có bi vàng thì có thể lấy được, còn bi đỏ và xanh nên chưa chắc chắn.', 'Right! With a yellow there it is possible; red and blue are there too, so not certain.', true),
              opt('Bỏ hết bi xanh ra', 'Take out every blue', 'Hộp vẫn không có bi vàng, nên vẫn là không thể.', 'There is still no yellow, so it is still impossible.'),
              opt('Lắc thật kĩ hộp', 'Shake the box well', 'Lắc kĩ không làm có thêm bi vàng. Không có bi vàng thì vẫn không thể.', 'Shaking does not add a yellow. With no yellow it stays impossible.')
            ],
            variants: [
              { prompt: q('Muốn lấy được bi xanh là không thể, con làm gì với hộp này?', 'You want getting blue to be impossible. What do you do?'),
                options: [
                  opt('Bỏ hết 2 bi xanh ra', 'Take out both blues', 'Đúng rồi! Không còn bi xanh thì không bao giờ lấy được.', 'Right! With no blue left, it never happens.', true),
                  opt('Bỏ 1 bi xanh ra', 'Take out 1 blue', 'Còn 1 bi xanh thì vẫn có thể bốc trúng. Phải bỏ hết.', 'With 1 blue left you may still pick it. Take them all out.'),
                  opt('Thêm thật nhiều bi đỏ', 'Add lots of reds', 'Bi xanh ít đi so với bi đỏ nhưng vẫn còn, nên vẫn có thể.', 'Blue becomes rarer but is still there: still possible.')
                ],
                explain: q('Muốn không thể thì trong hộp không được còn viên nào màu đó.', 'For impossible, not one marble of that colour may stay.') }
            ],
            explain: q('Muốn có thể thì phải có màu đó và còn màu khác.', 'For possible: that colour must be there, with other colours too.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            figure: { svg: picAllRed, alt: q('Hộp có 5 bi đỏ.', 'A box with 5 red marbles.') },
            prompt: q('Hộp có 5 bi đỏ. Bỏ thêm 1 bi xanh vào hộp. Lấy được bi đỏ đổi thế nào?', '5 red marbles. Put 1 blue in. How does getting red change?'),
            options: [
              opt('Từ chắc chắn thành có thể', 'From certain to possible', 'Đúng rồi! Giờ có lúc bốc trúng bi xanh, nên lấy được bi đỏ chỉ còn là có thể.', 'Right! Now you may pick the blue, so red is only possible.', true),
              opt('Vẫn chắc chắn, vì bi đỏ vẫn nhiều hơn', 'Still certain, because red is still more', 'Nhiều hơn chưa phải chắc chắn. Có 1 bi xanh là có lúc không ra bi đỏ.', 'More is not certain. With 1 blue, sometimes it is not red.'),
              opt('Từ chắc chắn thành không thể', 'From certain to impossible', 'Hộp vẫn có 5 bi đỏ, nên vẫn lấy được bi đỏ. Chỉ không còn chắc chắn nữa.', 'There are still 5 reds, so red can still come out. It is just not certain any more.')
            ],
            variants: [
              { prompt: q('Hộp có 5 bi đỏ. Lấy được bi xanh là không thể. Bỏ thêm 1 bi xanh vào thì sao?', '5 reds: blue is impossible. Put 1 blue in. Now?'),
                options: [
                  opt('Từ không thể thành có thể', 'From impossible to possible', 'Đúng rồi! Giờ có 1 bi xanh nên có thể lấy được.', 'Right! Now there is 1 blue, so it is possible.', true),
                  opt('Vẫn không thể, vì chỉ có 1 bi xanh', 'Still impossible: only 1 blue', 'Ít hơn không có nghĩa là không có. Có 1 bi xanh là có thể.', 'Fewer is not none. With 1 blue it is possible.'),
                  opt('Từ không thể thành chắc chắn', 'From impossible to certain', 'Hộp còn 5 bi đỏ nên không chắc chắn ra bi xanh.', 'There are 5 reds, so blue is not certain.')
                ],
                explain: q('Thêm 1 viên màu đó vào thì không thể thành có thể.', 'Add one of that colour: impossible becomes possible.') }
            ],
            explain: q('Thêm một màu khác vào hộp toàn đỏ thì chắc chắn thành có thể.', 'Adding another colour to an all-red box turns certain into possible.') },

          { id: 'p-remove', type: 'numeric', kind: 'compute',
            figure: { svg: picMixed, alt: q('Hộp có 3 bi đỏ và 2 bi xanh.', 'A box with 3 red and 2 blue marbles.') },
            prompt: q('Con được nhìn và chọn bi để bỏ ra khỏi hộp. Phải bỏ ra ít nhất mấy viên để lấy được bi đỏ là chắc chắn?', 'You may look and choose which marbles to take out of the box. At least how many must you take out so that getting red is certain?'),
            answer: 2, tolerance: 0, unit: q('viên', 'marbles'),
            commonErrors: [
              { value: 1, feedback: q('Bỏ ra 1 bi xanh thì còn 1 bi xanh, vẫn có thể bốc trúng. Phải bỏ hết bi xanh.', 'Take 1 blue out and 1 blue is left, so you may still pick it. Take all the blues out.') },
              { value: 3, feedback: q('Con nghĩ là bốc không nhìn cho tới khi chắc có bi đỏ. Ở đây con được chọn viên để bỏ, nên chỉ cần bỏ 2 bi xanh.', 'You thought of picking blind until you surely get a red. Here you choose which ones to take out, so taking out the 2 blues is enough.') },
              { value: 5, feedback: q('Bỏ ra cả 5 viên thì hộp trống, không lấy được viên nào. Chỉ cần bỏ 2 bi xanh.', 'Take out all 5 and the box is empty, so you cannot pick any. Taking out the 2 blues is enough.') },
              { value: 0, feedback: q('Hộp đang có bi xanh, nên lấy được bi đỏ mới là có thể. Phải bỏ bi xanh ra.', 'Blues are in the box, so red is only possible now. Take the blues out.') }
            ],
            wrongFeedback: q('Đếm số bi không phải màu đỏ. Đó là số viên phải bỏ ra.', 'Count the marbles that are not red. That is how many must go.'),
            explain: q('Bỏ hết 2 bi xanh ra thì hộp chỉ còn bi đỏ, nên lấy được bi đỏ là chắc chắn.', 'Take out the 2 blues and only reds are left, so getting red is certain.') }
        ]
      },

      apply: {
        intro: q('Hội chợ của lớp có hộp quà. Bốc được bóng đỏ thì nhận kẹo, bóng xanh thì nhận bút chì.', 'The class fair has a prize box. A red ball wins a sweet, a blue ball wins a pencil.'),
        figure: { svg: figFair,
          alt: q('Hộp có 4 bóng đỏ và 2 bóng xanh. Bên phải ghi bóng đỏ là kẹo, bóng xanh là bút chì.', 'A box with 4 red and 2 blue balls. On the right, red is a sweet and blue is a pencil.'),
          caption: q('Mỗi lần bốc xong, bóng được bỏ lại vào hộp.', 'After each pick, the ball goes back in.') },
        questions: [
          { id: 'a-prize', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 426\" role=\"img\" aria-label=\"Sơ đồ nối bảng số liệu trong hộp với khả năng xảy ra khi bốc bóng\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Đếm trong hộp</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Count in the box</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Xem số bóng mỗi màu</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Có cả màu thắng và màu khác</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Check winning and other colours</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"194\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Khả năng xảy ra</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Chance of winning</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">Chắc chắn / Có thể / Không</text><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"339\" font-size=\"24\">thể</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"371\" font-size=\"22\">So sánh số bóng để kết luận</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"394\" font-size=\"18\">Use the counts to decide</text></g></svg>", alt: {"vi":"Đếm số bóng mỗi màu trong hộp giúp xác định khả năng nhận kẹo là chắc chắn, có thể hay không thể.","en":"Counting each ball colour in the box tells whether winning a sweet is certain, possible or impossible."} },
            prompt: q('Hà nhắm mắt bốc 1 quả bóng. Hà nhận được kẹo là thế nào?', 'Ha picks 1 ball with her eyes shut. Winning a sweet is…'),
            options: [
              k3(POSS, 'Đúng rồi! Có 4 bóng đỏ nhưng còn 2 bóng xanh, Hà có thể nhận bút chì.', 'Right! 4 reds, but 2 blues too, so Ha may win a pencil.', true),
              k3(CERT, 'Bóng đỏ nhiều hơn nhưng vẫn còn bóng xanh. Nhiều hơn chưa phải chắc chắn.', 'More reds, but there are blues. More is not certain.'),
              k3(IMPO, 'Hộp có 4 bóng đỏ, nên Hà có thể nhận kẹo.', 'There are 4 reds, so Ha may win a sweet.')
            ],
            explain: q('Có bóng đỏ và còn bóng xanh, nên nhận kẹo là có thể.', 'Red is there and blue too: a sweet is possible.') },
          { id: 'a-yellow', type: 'mcq', kind: 'real-world',
            prompt: q('Bình bốc 1 quả bóng. Bình bốc được bóng vàng là thế nào?', 'Binh picks 1 ball. Getting a yellow ball is…'),
            options: [
              k3(IMPO, 'Đúng rồi! Hộp chỉ có bóng đỏ và bóng xanh.', 'Right! The box has only red and blue balls.', true),
              k3(POSS, 'Bốc ngẫu nhiên cũng không ra màu không có trong hộp. Không có bóng vàng.', 'A random pick cannot give a colour that is not there. No yellow.'),
              k3(CERT, 'Hộp không có bóng vàng nào, nên không bao giờ bốc được.', 'There is no yellow ball, so it never happens.')
            ],
            explain: q('Không có bóng vàng nên không thể.', 'No yellow ball: impossible.') },
          { id: 'a-fair', type: 'mcq', kind: 'real-world',
            prompt: q('Cô giáo muốn bạn nào bốc cũng chắc chắn nhận được kẹo. Cô làm gì với hộp?', 'The teacher wants every child to be certain of a sweet. What does she do with the box?'),
            options: [
              opt('Bỏ hết 2 bóng xanh ra', 'Take out both blue balls', 'Đúng rồi! Hộp chỉ còn bóng đỏ, ai bốc cũng được kẹo.', 'Right! Only red balls are left, so everyone wins a sweet.', true),
              opt('Thêm thật nhiều bóng đỏ', 'Add lots of red balls', 'Còn bóng xanh thì vẫn có bạn bốc trúng. Nhiều hơn chưa phải chắc chắn.', 'With blues left someone may still pick one. More is not certain.'),
              opt('Bỏ 1 bóng xanh ra', 'Take out 1 blue ball', 'Còn 1 bóng xanh thì vẫn có thể bốc trúng nó.', 'With 1 blue left someone may still pick it.')
            ],
            explain: q('Muốn chắc chắn thì hộp chỉ được có bóng đỏ.', 'For certain, the box may hold only red balls.') },
          { id: 'a-self', type: 'numeric', kind: 'real-world',
            figure: { svg: picFourRed, alt: q('Một hộp khác, chỉ có 4 bóng đỏ.', 'Another box, with only 4 red balls.') },
            prompt: q('Con tự xếp một hộp khác. Hộp này chỉ có 4 bóng đỏ như hình. Thêm ít nhất mấy bóng xanh để bốc được bóng xanh là có thể?', 'Your turn with another box. It has only 4 red balls, as in the picture. At least how many blue balls must you add so that getting blue is possible?'),
            answer: 1, tolerance: 0, unit: q('bóng', 'balls'),
            commonErrors: [
              { value: 0, feedback: q('Không có bóng xanh nào thì bốc được bóng xanh là không thể.', 'With no blue ball, getting blue is impossible.') },
              { value: 4, feedback: q('Không cần bằng số bóng đỏ. Chỉ cần có 1 bóng xanh là có thể bốc trúng.', 'It need not match the reds. Just 1 blue makes it possible.') },
              { value: 5, feedback: q('Không cần nhiều hơn bóng đỏ. Ít hơn vẫn là có thể, nên 1 bóng là đủ.', 'It need not be more than the reds. Fewer is still possible, so 1 is enough.') }
            ],
            wrongFeedback: q('Có thể nghĩa là có màu đó, dù chỉ 1 quả.', 'Possible means that colour is there, even just 1.'),
            explain: q('Thêm 1 bóng xanh thì có bóng xanh và còn bóng đỏ, nên có thể.', 'Add 1 blue: blue is there and red too, so it is possible.') }
        ],
        mission: q('Con bỏ 3 viên kẹo đỏ và 1 viên kẹo xanh vào túi. Nhắm mắt bốc 10 lần, mỗi lần bỏ lại vào túi, kẻ vạch kiểm đếm. Có lần nào ra kẹo xanh không?',
          'Put 3 red sweets and 1 blue sweet in a bag. Eyes shut, pick 10 times, putting it back each time, and tally. Did blue ever come out?')
      },

      review: {
        cards: [
          { id: 'r-certain', front: q('Khi nào lấy được bi đỏ là chắc chắn?', 'When is getting red certain?'),
            back: q('Khi hộp chỉ có bi đỏ, không còn màu nào khác.', 'When the box holds only red, no other colour.'),
            figure: { svg: picAllRed, alt: q('Hộp 5 bi đỏ.', 'A box of 5 red marbles.') } },
          { id: 'r-impossible', front: q('Khi nào lấy được bi vàng là không thể?', 'When is getting yellow impossible?'),
            back: q('Khi trong hộp không có viên bi vàng nào.', 'When there is not one yellow marble in the box.'),
            figure: { svg: picImpossible, alt: q('Hộp không có bi vàng.', 'No yellow in the box.') } },
          { id: 'r-possible', front: q('“Có thể” nghĩa là gì?', 'What does “possible” mean?'),
            back: q('Lúc xảy ra, lúc không. Đó là khi có màu đó và còn màu khác.', 'Sometimes yes, sometimes no: that colour is there, with others too.') },
          { id: 'r-few', front: q('Hộp có 4 bi đỏ, 1 bi xanh. Lấy được bi xanh là không thể, đúng không?', '4 red and 1 blue. Is getting blue impossible?'),
            back: q('Không. Còn 1 bi xanh nên vẫn có thể. Ít hơn vẫn là có thể.', 'No. There is 1 blue, so it is possible. Fewer is still possible.'),
            figure: { svg: picFew, alt: q('Hộp 4 bi đỏ, 1 bi xanh.', '4 red and 1 blue.') } },
          { id: 'r-many', front: q('Bi đỏ nhiều hơn thì có chắc chắn lấy được bi đỏ không?', 'If there are more reds, is red certain?'),
            back: q('Chưa. Còn màu khác thì chỉ là có thể.', 'No. If another colour is there, it is only possible.') },
          { id: 'r-make', front: q('Hộp 3 bi đỏ, 2 bi xanh. Làm sao cho bi đỏ chắc chắn?', '3 red, 2 blue. How do you make red certain?'),
            back: q('Bỏ hết 2 bi xanh ra.', 'Take out both blues.'),
            figure: { svg: picMakeCertain, alt: q('Bỏ 2 bi xanh ra, hộp chỉ còn bi đỏ.', 'The 2 blues taken out; only reds left.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
