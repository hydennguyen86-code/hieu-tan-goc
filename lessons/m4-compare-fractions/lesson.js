/* CHỜ ĐỐI CHIẾU SGK
 * m4-compare-fractions — Phân số nào lớn hơn? (Toán 4 · So sánh phân số).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function fracSvg(cx, cy, n, d, col, sz) {
    var s = sz || 20;
    return '<text x="' + cx + '" y="' + (cy - 5) + '" text-anchor="middle" font-size="' + s + '" font-weight="800" fill="' + col + '">' + n + '</text>'
      + '<line x1="' + (cx - 13) + '" y1="' + (cy + 1) + '" x2="' + (cx + 13) + '" y2="' + (cy + 1) + '" stroke="' + col + '" stroke-width="2.4"/>'
      + '<text x="' + cx + '" y="' + (cy + s - 1) + '" text-anchor="middle" font-size="' + s + '" font-weight="800" fill="' + col + '">' + d + '</text>';
  }

  function barSvg(x, y, w, h, num, den, fill, cls) {
    var out = '', pw = w / den;
    for (var i = 0; i < den; i++) {
      out += '<g class="' + (cls || 'obj-part') + '"><rect x="' + (x + i * pw).toFixed(2) + '" y="' + y + '" width="' + pw.toFixed(2) + '" height="' + h + '" fill="' + (i < num ? fill : '#f8fafc') + '" stroke="#334155" stroke-width="1.6"/></g>';
    }
    out += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#0f172a" stroke-width="2.2"/>';
    return out;
  }

  /* ---------- Hook figure: two equal chocolate bars cut into 7 and 10 pieces (unshaded so no leak) ---------- */
  var figHook = (function () {
    var s = '';
    s += barSvg(24, 24, 280, 32, 0, 7, '#60a5fa', 'obj-an');
    s += fracSvg(348, 40, '3', '7', BLUE, 22);
    s += barSvg(24, 78, 280, 32, 0, 10, '#f59e0b', 'obj-binh');
    s += fracSvg(348, 94, '3', '10', AMBER, 22);
    s += T(200, 146, 'Hai thanh bằng nhau', 'Two equal bars', { size: 22, weight: 800, fill: INK });
    return card(s, 188);
  })();

  /* ---------- Chain (4 visual cards with real fraction bars) ---------- */
  var picChain1 = (function () {
    var s = '';
    s += barSvg(24, 16, 280, 28, 1, 2, '#3b82f6', 'obj-c1a') + fracSvg(348, 30, '1', '2', BLUE, 20);
    s += barSvg(24, 72, 280, 28, 2, 4, '#16a34a', 'obj-c1b') + fracSvg(348, 86, '2', '4', GREEN, 20);
    s += T(200, 134, 'Nhân hay chia cả tử và mẫu', 'Multiply or divide top and bottom', { size: 21, weight: 800, fill: INK });
    return card(s, 174);
  })();

  var picChain2 = (function () {
    var s = '';
    s += barSvg(24, 16, 280, 28, 3, 8, '#93c5fd', 'obj-c2a') + fracSvg(348, 30, '3', '8', BLUE, 20);
    s += barSvg(24, 72, 280, 28, 7, 8, '#2563eb', 'obj-c2b') + fracSvg(348, 86, '7', '8', BLUE, 20);
    s += T(200, 134, 'Tử lớn hơn thì lớn hơn', 'The larger top wins', { size: 21, weight: 800, fill: INK });
    return card(s, 174);
  })();

  var picChain3 = (function () {
    var s = '';
    s += barSvg(24, 16, 280, 28, 1, 3, '#16a34a', 'obj-c3a') + fracSvg(348, 30, '1', '3', GREEN, 20);
    s += barSvg(24, 72, 280, 28, 1, 6, '#f59e0b', 'obj-c3b') + fracSvg(348, 86, '1', '6', AMBER, 20);
    s += T(200, 134, 'Mẫu lớn hơn thì bé hơn', 'A larger bottom means less', { size: 21, weight: 800, fill: INK });
    return card(s, 174);
  })();

  var picChain4 = (function () {
    var s = '';
    s += barSvg(24, 16, 280, 28, 3, 6, '#60a5fa', 'obj-c4a') + fracSvg(348, 30, '3', '6', BLUE, 20);
    s += barSvg(24, 72, 280, 28, 4, 6, '#16a34a', 'obj-c4b') + fracSvg(348, 86, '4', '6', GREEN, 20);
    s += T(200, 134, 'Khác mẫu: chia cùng cỡ phần', 'Different bottoms: match part size', { size: 21, weight: 800, fill: INK });
    return card(s, 174);
  })();

  /* ---------- Question figures (real visual diagrams, no leaked answers) ---------- */
  var figC1 = (function () {
    var s = '';
    s += barSvg(24, 28, 280, 38, 16, 20, '#3b82f6', 'obj-s20');
    s += fracSvg(348, 46, '16', '20', BLUE, 22);
    s += T(200, 114, 'Rút gọn phân số 16/20', 'Simplify the fraction 16/20', { size: 22, weight: 800, fill: INK });
    return card(s, 156);
  })();

  var figC2 = (function () {
    var s = barSvg(24, 18, 280, 30, 3, 5, '#16a34a', 'obj-f5') + fracSvg(348, 33, '3', '5', GREEN, 22);
    s += barSvg(24, 82, 280, 30, 0, 20, '#16a34a', 'obj-f20') + fracSvg(348, 97, '?', '20', RED, 22);
    s += T(200, 146, 'Tô mấy phần thì bằng nhau?', 'How many parts make them equal?', { size: 22, weight: 800, fill: INK });
    return card(s, 184);
  })();

  var figP1 = (function () {
    var s = '';
    s += '<line x1="200" y1="22" x2="200" y2="112" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 5"/>';
    s += barSvg(40, 28, 320, 26, 0, 9, '#3b82f6', 'obj-p9');
    s += barSvg(40, 74, 320, 26, 0, 8, '#f59e0b', 'obj-p8');
    s += T(200, 138, 'Vạch giữa 1/2: so 4/9 và 5/8', 'Halfway mark 1/2: 4/9 vs 5/8', { size: 21, weight: 800, fill: INK });
    return card(s, 178);
  })();

  var figP2 = (function () {
    var s = '';
    s += barSvg(24, 18, 260, 28, 1, 3, '#3b82f6', 'obj-e3') + fracSvg(338, 32, '1', '3', BLUE, 20);
    s += barSvg(24, 78, 260, 28, 3, 5, '#f59e0b', 'obj-e5') + fracSvg(338, 92, '3', '5', AMBER, 20);
    s += T(200, 148, 'Lan cộng 2 vào cả tử và mẫu', 'Lan added 2 to top and bottom', { size: 21, weight: 800, fill: INK });
    return card(s, 188);
  })();

  var figP3 = (function () {
    function cake(cx, r, col, edge) {
      return '<circle class="obj-cake" cx="' + cx + '" cy="84" r="' + r + '" fill="' + col + '" stroke="' + edge + '" stroke-width="3"/><circle cx="' + cx + '" cy="84" r="' + (r - 9) + '" fill="none" stroke="' + edge + '" stroke-width="1.5" stroke-dasharray="5 6"/>';
    }
    var s = cake(82, 34, '#dbeafe', BLUE) + fracSvg(150, 84, '4', '5', BLUE, 24) + cake(262, 66, '#fef3c7', AMBER) + fracSvg(360, 84, '3', '4', AMBER, 24);
    s += T(98, 174, 'Bánh của Hà', 'Ha’s cake', { size: 22, weight: 800, fill: BLUE }) + T(290, 174, 'Bánh của Minh', 'Minh’s cake', { size: 22, weight: 800, fill: AMBER });
    return card(s, 212);
  })();

  var figP4 = (function () {
    var s = '';
    [['8', '9', BLUE, '#dbeafe', 56], ['7', '6', AMBER, '#fef3c7', 224]].forEach(function (f) {
      s += '<rect x="' + f[4] + '" y="16" width="120" height="96" rx="12" fill="' + f[3] + '" stroke="' + f[2] + '" stroke-width="2.5"/>' + fracSvg(f[4] + 60, 62, f[0], f[1], f[2], 32);
    });
    s += T(200, 144, 'Phân số nào lớn hơn?', 'Which fraction is larger?', { size: 22, weight: 800, fill: INK });
    return card(s, 182);
  })();

  var figA1 = (function () {
    var s = '';
    [['5', '12', 12, BLUE, 'Nam', 24], ['1', '3', 3, GREEN, 'Chi', 92]].forEach(function (b, i) {
      s += T(46, b[5] + 24, b[4], b[4], { size: 24, weight: 800, fill: b[3] }) + barSvg(92, b[5], 230, 34, 0, b[2], '#ffffff', 'obj-book') + fracSvg(360, b[5] + 17, b[0], b[1], b[3], 22);
    });
    return card(s, 150);
  })();

  var figA2 = (function () {
    var s = '';
    [['5', '8', 'A', BLUE, '#dbeafe'], ['1', '2', 'B', AMBER, '#fef3c7'], ['3', '4', 'C', GREEN, '#dcfce7']].forEach(function (b, i) {
      var x = 32 + i * 126;
      s += '<g class="obj-bottle"><rect x="' + (x + 28) + '" y="12" width="28" height="14" rx="3" fill="#64748b"/><rect x="' + x + '" y="26" width="84" height="96" rx="12" fill="' + b[4] + '" stroke="' + b[3] + '" stroke-width="2.5"/></g>' + fracSvg(x + 42, 74, b[0], b[1], b[3], 28);
      s += T(x + 42, 154, 'Bình ' + b[2], 'Bottle ' + b[2], { size: 22, weight: 800, fill: b[3] });
    });
    return card(s, 192);
  })();

  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    // Box 1: equal bars 1/2 = 2/4
    s += '<rect x="10" y="12" width="186" height="190" rx="14" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += barSvg(28, 30, 150, 18, 1, 2, BLUE, 'obj-s1a');
    s += barSvg(28, 54, 150, 18, 2, 4, GREEN, 'obj-s1b');
    s += T(103, 108, '1. Bằng nhau', '1. Equal', { size: 20, weight: 800, fill: BLUE });
    s += T(103, 158, 'nhân cùng số', 'multiply both', { size: 20, weight: 700, fill: INK });

    // Box 2: same denominator
    s += '<rect x="204" y="12" width="186" height="190" rx="14" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += barSvg(222, 30, 150, 18, 3, 8, '#fbbf24', 'obj-s2a');
    s += barSvg(222, 54, 150, 18, 7, 8, AMBER, 'obj-s2b');
    s += T(297, 108, '2. Cùng mẫu', '2. Same bottom', { size: 20, weight: 800, fill: AMBER });
    s += T(297, 158, 'tử lớn thì lớn', 'bigger top wins', { size: 20, weight: 700, fill: INK });

    // Box 3: same numerator
    s += '<rect x="10" y="214" width="186" height="190" rx="14" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += barSvg(28, 232, 150, 18, 1, 3, GREEN, 'obj-s3a');
    s += barSvg(28, 256, 150, 18, 1, 6, '#f59e0b', 'obj-s3b');
    s += T(103, 310, '3. Cùng tử', '3. Same top', { size: 20, weight: 800, fill: GREEN });
    s += T(103, 360, 'mẫu lớn thì bé', 'bigger bottom, less', { size: 20, weight: 700, fill: INK });

    // Box 4: match parts or 1/2
    s += '<rect x="204" y="214" width="186" height="190" rx="14" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>';
    s += '<line x1="297" y1="228" x2="297" y2="278" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="4 4"/>';
    s += barSvg(222, 240, 150, 22, 3, 6, RED, 'obj-s4a');
    s += T(297, 310, '4. Khác mẫu', '4. Not the same', { size: 20, weight: 800, fill: RED });
    s += T(297, 360, 'cùng cỡ, hoặc 1/2', 'match, or use 1/2', { size: 20, weight: 700, fill: INK });

    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-compare-fractions',
    version: 1,
    minutes: 25,
    summary: q('Nhận biết phân số bằng nhau, rút gọn và so sánh hai phân số bằng cách chia cùng cỡ phần hoặc so với 1/2 và 1.',
      'Spot equal fractions, simplify them, and compare fractions by matching part sizes or comparing with 1/2 and 1.'),

    terms: [
      { vi: 'phân số bằng nhau', en: 'equivalent fractions', note: q('hai phân số tô đúng cùng một phần trên hai thanh bằng nhau', 'two fractions covering the exact same part of two equal bars') },
      { vi: 'rút gọn', en: 'simplify', note: q('chia cả tử số và mẫu số cho cùng một số lớn hơn 1', 'divide both top and bottom by the same number greater than 1') },
      { vi: 'quy đồng mẫu số', en: 'common denominator', note: q('chia lại hai thanh để có cùng cỡ phần rồi so sánh', 're-split two bars to the same part size before comparing') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán 4: So sánh phân số', 'Grade 4 Maths: Comparing fractions (Vietnamese)'),
        url: search('Toán lớp 4 so sánh phân số rút gọn quy đồng') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('So sánh phân số (tiếng Anh)', 'Comparing equivalent fractions (English)'),
        url: search('comparing fractions equivalent fraction bars primary maths') }
    ],

    steps: {
      hook: {
        scenario: q('An và Bình có hai thanh sô-cô-la to bằng nhau. An ăn 3/7 thanh, Bình ăn 3/10 thanh.',
          'An and Binh have two identical chocolate bars. An eats 3/7 of a bar and Binh eats 3/10 of a bar.'),
        figure: { svg: figHook, alt: q('Hai thanh sô-cô-la bằng nhau: thanh trên chia 7 phần (3/7), thanh dưới chia 10 phần (3/10).', 'Two equal chocolate bars: top split into 7 parts (3/7), bottom split into 10 parts (3/10).') },
        prompt: q('Theo con, bạn nào ăn được nhiều sô-cô-la hơn?',
          'Who do you think eats more chocolate?'),
        options: [
          { text: q('Bình ăn nhiều hơn', 'Binh eats more') },
          { text: q('An ăn nhiều hơn', 'An eats more') },
          { text: q('Hai bạn ăn bằng nhau', 'Both eat the same') }
        ],
        answer: 1,
        reveal: q('Hai thanh bằng nhau: chia 7 phần thì mỗi phần to hơn chia 10 phần. Cả hai cùng ăn 3 phần nên An ăn nhiều hơn.',
          'With equal bars, 7ths are bigger pieces than 10ths. Both eat 3 pieces, so An eats more.')
      },

      explore: {
        intro: q('**Thanh phân số:** cắt nhỏ và tô để tìm phân số bằng 2/3, so hai cặp thanh, rồi thử **Đoán trước**.',
          '**Fraction bars:** cut and shade to find fractions equal to 2/3, compare two pairs of bars, then try **Predict**.'),
        widget: 'm4-compare-fractions/bars',
        tasks: [
          { id: 't-equiv', auto: true, text: q('Cắt nhỏ thanh dưới rồi tô cho bằng **2/3**. Làm với **2 cách cắt** khác nhau.', 'Cut the bottom bar into smaller parts and shade it to match **2/3**. Do it with **2 different cuts**.') },
          { id: 't-compare', auto: true, text: q('Vào **So hai thanh**, chia lại cho cùng cỡ phần rồi chọn đúng thanh lớn hơn ở cả hai cặp.', 'Open **Compare bars**, match part sizes and pick the larger bar in both pairs.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán trước**, đoán giữa 3/4 và 5/6 rồi bấm **Xem hình**.', 'Open **Predict**, guess between 3/4 and 5/6, then tap **See bars**.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Bốn cách so sánh phân số nhanh', 'Four ways to compare fractions'), items: [
            { svg: picChain1, alt: q('Hai thanh bằng nhau tô 1/2 và 2/4 trùng khít nhau.', 'Two equal bars shading 1/2 and 2/4 match exactly.'),
              text: q('Nhân hay chia tử và mẫu với cùng số: giá trị không đổi.', 'Multiplying or dividing top and bottom by the same number keeps value.') },
            { svg: picChain2, alt: q('Hai thanh chia 8 phần: 3/8 ít hơn 7/8.', 'Two bars in 8ths: 3/8 is less than 7/8.'),
              text: q('Cùng mẫu số: tử số lớn hơn là phân số lớn hơn.', 'Same denominator: the larger numerator makes the larger fraction.') },
            { svg: picChain3, alt: q('Hai thanh bằng nhau: 1/3 dài hơn 1/6.', 'Two equal bars: 1/3 is longer than 1/6.'),
              text: q('Cùng tử số: mẫu càng lớn thì mỗi phần càng nhỏ.', 'Same numerator: a larger denominator means smaller pieces.') },
            { svg: picChain4, alt: q('Hai thanh cùng chia 6 phần: 3/6 và 4/6.', 'Two bars both split into 6ths: 3/6 and 4/6.'),
              text: q('Khác tử và mẫu: chia cùng cỡ phần, hoặc so với 1/2, 1.', 'Different parts: match part sizes, or compare with 1/2 and 1.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“4/8 lớn hơn 1/2 vì 4 và 8 là số to hơn.”** Không phải. 4/8 là 1/2 được chia nhỏ hơn, phần tô vẫn y như cũ.',
            '**“4/8 is larger than 1/2 because 4 and 8 are bigger numbers.”** Not so. 4/8 is 1/2 cut into smaller parts. The shaded part stays the same.') },

          { type: 'check', question: { id: 'm4cf-c1', type: 'mcq',
            prompt: q('Rút gọn 16/20 tới khi không rút gọn được nữa. Ta được phân số nào?', 'Simplify 16/20 until you cannot go any further. Which fraction do you get?'),
            figure: { svg: figC1, alt: q('Thanh chia 20 phần bằng nhau, đã tô 16 phần.', 'A bar cut into 20 equal parts with 16 shaded.') },
            options: [
              { text: q('4/5', '4/5'), correct: true, feedback: q('Đúng rồi. Chia cả 16 và 20 cho 4 được 4/5, không rút gọn được nữa.', 'Right. Divide 16 and 20 by 4 to get 4/5. It cannot be simplified further.') },
              { text: q('8/10', '8/10'), feedback: q('8/10 bằng 16/20. Nhưng 8 và 10 còn cùng chia hết cho số nào?', '8/10 equals 16/20. But which number still divides both 8 and 10?') },
              { text: q('6/10', '6/10'), feedback: q('Bớt 10 ở cả tử và mẫu thì phần tô có giữ nguyên không? Con thử dùng phép chia.', 'If you take 10 from top and bottom, does the shaded part stay the same? Try dividing.') }
            ],
            explain: q('16 : 4 = 4 và 20 : 4 = 5. Số 4 và 5 không cùng chia hết cho số nào lớn hơn 1, nên dừng ở 4/5.', '16 ÷ 4 = 4 and 20 ÷ 4 = 5. No number above 1 divides both 4 and 5, so stop at 4/5.') } },

          { type: 'check', question: { id: 'm4cf-c2', type: 'mcq',
            prompt: q('Hai thanh dài bằng nhau. Muốn 3/5 = ?/20 thì dấu hỏi là số nào?', 'The two bars are the same length. If 3/5 = ?/20, what is the missing number?'),
            figure: { svg: figC2, alt: q('Thanh trên tô 3/5; thanh dưới chia 20 phần, chưa tô.', 'The top bar shows 3/5; the bottom bar has 20 parts, none shaded.') },
            options: [
              { text: q('3', '3'), feedback: q('Mỗi phần ở thanh dưới nhỏ hơn. Tô 3 phần nhỏ có dài bằng 3 phần to không?', 'Parts in the bottom bar are smaller. Do 3 small parts reach as far as 3 large ones?') },
              { text: q('18', '18'), feedback: q('Con đang cộng 15 vào cả tử và mẫu. Thử xem 1/5 cắt được mấy phần 1/20.', 'You added 15 to top and bottom. How many twentieths fit in one fifth?') },
              { text: q('12', '12'), correct: true, feedback: q('Đúng rồi. Mẫu nhân 4 thành 20 thì tử cũng nhân 4: 3 × 4 = 12.', 'Right. The bottom is multiplied by 4 to make 20, so the top is too: 3 × 4 = 12.') }
            ],
            explain: q('Mỗi phần 1/5 cắt thành 4 phần 1/20, nên 3 phần 1/5 là 12 phần 1/20.', 'Each fifth is cut into 4 twentieths, so 3 fifths make 12 twentieths.') } }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô có thanh phân số: 1. Nhân chia cùng số; 2. Cùng mẫu so tử; 3. Cùng tử mẫu to bé hơn; 4. Khác mẫu quy đồng hay so 1/2.',
            '4-box summary with fraction bars: 1. Equal via ×/÷; 2. Same bottom; 3. Same top; 4. Match parts or 1/2.'),
          caption: q('Bốn quy tắc so sánh và rút gọn phân số.', 'Four rules for comparing and simplifying fractions.') },
        keyPoints: [
          { svg: picChain1, alt: q('Nhân, chia cùng số: phân số giữ nguyên.', 'Multiply or divide same number: equal.'),
            text: q('Nhân, chia cùng số: phân số giữ nguyên.', 'Same × or ÷ keeps value.') },
          { svg: picChain2, alt: q('Cùng mẫu: tử lớn hơn là lớn hơn.', 'Same bottom: bigger top wins.'),
            text: q('Cùng mẫu: tử lớn hơn thì lớn hơn.', 'Same bottom: larger top wins.') },
          { svg: picChain3, alt: q('Cùng tử: mẫu lớn hơn là bé hơn.', 'Same top: bigger bottom is smaller.'),
            text: q('Cùng tử: mẫu lớn hơn thì bé hơn.', 'Same top: larger bottom is smaller.') },
          { svg: picChain4, alt: q('Khác mẫu: quy đồng hoặc so 1/2.', 'Different: match parts or use 1/2.'),
            text: q('Khác mẫu: quy đồng hoặc so với 1/2.', 'Different: match parts or compare 1/2.') }
        ],
        links: [
          { lesson: 'm4-fractions', note: q('Ở bài Phân số, con đã biết ý nghĩa tử số, mẫu số và phân số bằng 1.', 'From Fractions, you already know numerators, denominators, and fractions equal to 1.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm4cf-p1', type: 'mcq', kind: 'compute',
            prompt: q('Không quy đồng, con dùng mốc 1/2 để so 4/9 và 5/8. Phân số nào lớn hơn?', 'Use 1/2 as a halfway mark, without matching the bottoms. Which is larger, 4/9 or 5/8?'),
            figure: { svg: figP1, alt: q('Hai thanh bằng nhau chia 9 phần và 8 phần, có vạch đứt ở chính giữa.', 'Two equal bars cut into 9 and 8 parts, with a dashed line in the middle.') },
            options: [
              { text: q('4/9 lớn hơn', '4/9 is larger'), feedback: q('Một nửa của 9 phần là 4 phần rưỡi. 4 phần đã tới vạch giữa chưa?', 'Half of 9 parts is 4 and a half. Do 4 parts reach the middle line?') },
              { text: q('5/8 lớn hơn', '5/8 is larger'), correct: true, feedback: q('Đúng rồi. 4/9 chưa tới 1/2, còn 5/8 đã vượt quá 4/8 = 1/2.', 'Right. 4/9 is below 1/2, while 5/8 is past 4/8 = 1/2.') },
              { text: q('Hai phân số bằng nhau', 'They are equal'), feedback: q('Con đếm từ trái sang: 4 phần ở thanh trên và 5 phần ở thanh dưới, bên nào qua vạch giữa?', 'Count from the left: 4 parts on the top bar, 5 on the bottom. Which one passes the middle line?') }
            ],
            explain: q('4/9 bé hơn 1/2, 5/8 lớn hơn 1/2, nên 5/8 > 4/9.', '4/9 is less than 1/2 and 5/8 is more than 1/2, so 5/8 > 4/9.') },

          { id: 'm4cf-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Lan viết 1/3 = 3/5 và giải thích: “Mình cộng 2 vào cả tử và mẫu.” Lan nhầm ở đâu?', 'Lan writes 1/3 = 3/5 and says: “I added 2 to the top and the bottom.” What is Lan’s mistake?'),
            figure: { svg: figP2, alt: q('Hai thanh bằng nhau: thanh trên tô 1/3, thanh dưới tô 3/5.', 'Two equal bars: the top shows 1/3, the bottom shows 3/5.') },
            options: [
              { text: q('Phải nhân hoặc chia với cùng một số', 'You must multiply or divide by the same number'), correct: true, feedback: q('Đúng rồi. Cộng cùng một số làm phần tô thay đổi: 3/5 dài hơn hẳn 1/3.', 'Right. Adding the same number changes the shaded part: 3/5 is much longer than 1/3.') },
              { text: q('Phải cộng 2 vào mẫu số thôi', 'You must add 2 to the bottom only'), feedback: q('Khi đó được 1/5. Con so 1/5 với 1/3: hai phần tô có dài bằng nhau không?', 'That gives 1/5. Compare 1/5 with 1/3: are the shaded parts the same length?') },
              { text: q('Phải cộng một số lớn hơn 2', 'You must add a number larger than 2'), feedback: q('Thử cộng 6: được 7/9, gần đầy cả thanh. Phần tô có còn bằng 1/3 không?', 'Try adding 6: you get 7/9, almost the whole bar. Is that still 1/3?') }
            ],
            explain: q('Cộng cùng một số vào tử và mẫu thường làm phân số đổi. Nhân cả hai với 2 mới giữ nguyên: 1/3 = 2/6.', 'Adding the same number to top and bottom usually changes the fraction. Multiplying both by 2 keeps it equal: 1/3 = 2/6.') },

          { id: 'm4cf-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Ta biết 4/5 > 3/4. Nếu Hà ăn 4/5 cái bánh nhỏ, Minh ăn 3/4 cái bánh to thì có chắc Hà ăn nhiều bánh hơn không?', 'We know 4/5 > 3/4. If Ha eats 4/5 of a small cake and Minh eats 3/4 of a big one, is it certain that Ha eats more cake?'),
            figure: { svg: figP3, alt: q('Bánh nhỏ của Hà ghi 4/5, bánh to của Minh ghi 3/4.', 'Ha’s small cake is marked 4/5 and Minh’s big cake is marked 3/4.') },
            options: [
              { text: q('Chắc, vì 4/5 lớn hơn 3/4', 'Yes, because 4/5 is larger than 3/4'), feedback: q('4/5 và 3/4 ở đây là của hai cái bánh thế nào?', 'What are the two cakes like here?') },
              { text: q('Chắc, vì Hà ăn 4 phần, Minh 3 phần', 'Yes, because Ha eats 4 parts and Minh 3'), feedback: q('Mỗi phần bánh của Hà và của Minh có to bằng nhau không?', 'Is each part of Ha’s cake as big as each part of Minh’s?') },
              { text: q('Không chắc, vì hai bánh to khác nhau', 'No, because the cakes are different sizes'), correct: true, feedback: q('Đúng rồi. Chỉ so thẳng 4/5 với 3/4 khi hai cái bánh to bằng nhau.', 'Right. You can only compare 4/5 with 3/4 directly when the cakes are the same size.') }
            ],
            explain: q('Phân số cho biết lấy mấy phần của một vật. Hai vật to nhỏ khác nhau thì 3/4 vật to có thể nhiều hơn 4/5 vật nhỏ.', 'A fraction tells you how much of one whole is taken. When the wholes differ, 3/4 of a big one can be more than 4/5 of a small one.') },

          { id: 'm4cf-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Phân số: tử số bằng mẫu số thì phân số bằng 1. Con so 8/9 với 7/6 thế nào cho nhanh?', 'Connecting to Fractions: when top and bottom are equal, the fraction is 1. What is a quick way to compare 8/9 and 7/6?'),
            figure: { svg: figP4, alt: q('Hai thẻ ghi phân số 8/9 và 7/6.', 'Two cards showing the fractions 8/9 and 7/6.') },
            options: [
              { text: q('8/9 lớn hơn, vì 8 và 9 đều lớn hơn', '8/9 is larger, as 8 and 9 are larger'), feedback: q('Nhìn từng số thì chưa đủ. 8/9 đã đủ cả một thanh chưa?', 'Looking at each number is not enough. Does 8/9 make a whole bar?') },
              { text: q('7/6 lớn hơn, vì 7/6 > 1 còn 8/9 < 1', '7/6 is larger, as 7/6 > 1 and 8/9 < 1'), correct: true, feedback: q('Đúng rồi. Dùng số 1 làm mốc, khỏi cần quy đồng.', 'Right. Use 1 as the mark, and there is no need to match the bottoms.') },
              { text: q('8/9 lớn hơn, vì chỉ thiếu 1 phần', '8/9 is larger, as it is only 1 part short'), feedback: q('8/9 thiếu 1 phần mới đủ 1. Còn 7/6 thì thiếu hay thừa?', '8/9 is 1 part short of 1. Is 7/6 short of 1 or over it?') }
            ],
            explain: q('7/6 có tử lớn hơn mẫu nên lớn hơn 1. 8/9 có tử bé hơn mẫu nên bé hơn 1. Vậy 7/6 > 8/9.', 'In 7/6 the top is larger than the bottom, so it is more than 1. In 8/9 the top is smaller, so it is less than 1. So 7/6 > 8/9.') }
        ]
      },

      apply: {
        intro: q('So sánh phân số giúp con biết ai đọc được nhiều hơn, bình nào còn nhiều nước hơn.',
          'Comparing fractions tells you who has read more, or which bottle has more water left.'),
        questions: [
          { id: 'm4cf-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Nam và Chi đọc cùng một cuốn truyện. Nam đọc được 5/12 cuốn, Chi đọc được 1/3 cuốn. Ai đọc được nhiều hơn?', 'Nam and Chi are reading the same storybook. Nam has read 5/12 of it and Chi has read 1/3. Who has read more?'),
            figure: { svg: figA1, alt: q('Hai thanh bằng nhau: thanh của Nam chia 12 phần, thanh của Chi chia 3 phần.', 'Two equal bars: Nam’s is cut into 12 parts, Chi’s into 3 parts.') },
            options: [
              { text: q('Nam đọc nhiều hơn', 'Nam has read more'), correct: true, feedback: q('Đúng rồi. 1/3 = 4/12, mà 5/12 > 4/12.', 'Right. 1/3 = 4/12, and 5/12 > 4/12.') },
              { text: q('Chi đọc nhiều hơn', 'Chi has read more'), feedback: q('Phần 1/3 to hơn phần 1/12, nhưng Nam đọc tới 5 phần. 1/3 bằng mấy phần 12?', 'A third is bigger than a twelfth, but Nam has 5 of them. How many twelfths make 1/3?') },
              { text: q('Hai bạn đọc bằng nhau', 'They have read the same'), feedback: q('Con cắt 1/3 thành các phần 1/12 rồi đếm xem có đủ 5 phần không.', 'Cut 1/3 into twelfths and count. Do you get 5?') }
            ],
            explain: q('Đổi 1/3 = 4/12 cho cùng cỡ phần. 5/12 > 4/12 nên Nam đọc nhiều hơn.', 'Write 1/3 as 4/12 so the parts match. 5/12 > 4/12, so Nam has read more.') },

          { id: 'm4cf-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Ba bình giống hệt nhau: bình A còn 5/8 bình nước, bình B còn 1/2, bình C còn 3/4. Bình nào còn nhiều nước nhất?', 'Three bottles are exactly alike. Bottle A is 5/8 full, bottle B is 1/2 full and bottle C is 3/4 full. Which has the most water?'),
            figure: { svg: figA2, alt: q('Ba bình giống nhau ghi 5/8, 1/2 và 3/4.', 'Three identical bottles marked 5/8, 1/2 and 3/4.') },
            options: [
              { text: q('Bình A', 'Bottle A'), feedback: q('5 và 8 là số lớn nhất ở đây, nhưng con đổi cả ba về mẫu 8 rồi so xem.', '5 and 8 are the biggest numbers here, but change all three to eighths and compare.') },
              { text: q('Bình B', 'Bottle B'), feedback: q('Chia 2 thì mỗi phần to, nhưng chỉ có 1 phần. 1/2 bằng mấy phần 8?', 'Halves are big parts, but there is only 1. How many eighths make 1/2?') },
              { text: q('Bình C', 'Bottle C'), correct: true, feedback: q('Đúng rồi. 3/4 = 6/8, 1/2 = 4/8, nên 6/8 là nhiều nhất.', 'Right. 3/4 = 6/8 and 1/2 = 4/8, so 6/8 is the most.') }
            ],
            explain: q('Đổi về mẫu 8: 5/8, 4/8 và 6/8. Lớn nhất là 6/8, tức bình C.', 'Change to eighths: 5/8, 4/8 and 6/8. The largest is 6/8, which is bottle C.') }
        ],
        mission: q('**Thử ở nhà:** cắt hai băng giấy dài bằng nhau, gấp một băng thành 4 phần, băng kia thành 8 phần để kiểm tra xem 3/4 và 6/8 có dài bằng nhau không.',
          '**Try at home:** cut two equal paper strips, fold one into 4ths and the other into 8ths, and check whether 3/4 and 6/8 match.')
      },

      review: {
        cards: [
          { id: 'r-eq', front: q('Làm sao tạo phân số mới bằng phân số đã cho?', 'How do you make an equal fraction?'),
            back: q('Nhân hoặc chia cả tử số và mẫu số với cùng một số tự nhiên lớn hơn 1.', 'Multiply or divide both top and bottom by the same whole number above 1.') },
          { id: 'r-same-d', front: q('Hai phân số cùng mẫu số thì so sánh thế nào?', 'How do you compare fractions with the same denominator?'),
            back: q('Phân số nào có tử số lớn hơn thì lớn hơn.', 'The fraction with the larger numerator is larger.') },
          { id: 'r-same-n', front: q('Hai phân số cùng tử số thì mẫu số lớn hơn nói lên điều gì?', 'With the same numerator, what does a larger denominator mean?'),
            back: q('Mẫu số càng lớn thì mỗi phần càng nhỏ nên phân số đó bé hơn.', 'A larger denominator means smaller pieces, so the fraction is smaller.') },
          { id: 'r-diff', front: q('Hai phân số khác cả tử và mẫu thì so bằng cách nào?', 'How can you compare fractions with different tops and bottoms?'),
            back: q('Chia lại cho cùng mẫu số (quy đồng), hoặc so cả hai với 1/2 hay 1.', 'Match their denominators, or compare both with 1/2 or 1.') },
          { id: 'r-whole', front: q('Khi nào mới so thẳng hai phân số ngoài đời được?', 'When can you compare two real-life fractions directly?'),
            back: q('Khi hai vật gốc (hai thanh, hai bánh, hai bình) to bằng nhau.', 'Only when the two wholes (bars, cakes, bottles) are the same size.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
