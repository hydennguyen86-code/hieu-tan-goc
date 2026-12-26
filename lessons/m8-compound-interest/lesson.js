/* m8-compound-interest - Lãi kép: tiền lãi lại sinh ra lãi (Toán 8 KNTT tập 1, Hoạt động thực hành trải nghiệm).
 * Original text, numbers and figures; the textaccount (SGK Toán 8 KNTT tập 1, tr. 111-112) was used only for scope and terminology.
 * Every interest rate here is made up ("giả sử"). No bank is named and nothing advises saving or borrowing.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, arrow = S.arrow;
  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1d4ed8', TEAL = '#0f766e', ORANGE = '#c2410c', VIOLET = '#6d28d9', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, fvi, fen, ok) { var x = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) x.correct = true; return x; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(r1(x), r1(y), vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function rect(cls, x, y, w, h, fill, stroke, extra) { return '<rect class="' + cls + '" x="' + r1(x) + '" y="' + r1(y) + '" width="' + Math.round(w * 100) / 100 + '" height="' + Math.round(h * 100) / 100 + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"' + (extra || '') + '/>'; }
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || GREY) + '" stroke-width="' + (w || 2.5) + '"' + (extra || '') + '/>'; }

  /* Hook: 1.2 px for 1 million. Account B stays open on the right: its length is the question. */
  var picHook = card(
    lab(24, 34, 'Sổ A: 10 kì, lãi như nhau', 'Account A: 10 equal interests', BLUE, 23, 'start') +
    rect('principal', 24, 68, 120, 44, '#bfdbfe', BLUE) + rect('interest', 144, 68, 120, 44, '#fed7aa', ORANGE) + same(84, 98, '100') + same(204, 98, '+100') +
    lab(24, 146, 'Sổ B: lãi nhập vào vốn', 'Account B: interest is added in', TEAL, 23, 'start') +
    rect('principal', 24, 180, 120, 44, '#99f6e4', TEAL) + same(84, 210, '100') + line('M144,180 H376 M144,224 H376', ORANGE, 2.5, ' stroke-dasharray="7 6"') + same(260, 210, '?', RED, 26), 240);

  /* Growth of 400 million at 5%: 0.74 px for 1 million. */
  var K = 0.74, X0 = 20;
  function bar(y, parts) {
    var x = X0, s = '';
    parts.forEach(function (p) { s += rect(p[1], x, y, p[0] * K, 48, p[2], p[3]); x += p[0] * K; });
    return s;
  }
  var picOne = card(bar(66, [[400, 'principal', '#bfdbfe', BLUE], [20, 'interest', '#fb923c', ORANGE]]) + same(168, 98, '400') + same(X0 + 410 * K, 50, '+20', ORANGE) +
    lab(200, 150, '5% của 400 là 20', '5% of 400 is 20', INK), 192);
  var picTwo = card(bar(66, [[400, 'principal', '#bfdbfe', BLUE], [20, 'interest', '#fb923c', ORANGE], [21, 'interest', '#fdba74', ORANGE]]) + same(168, 98, '400') +
    same(X0 + 430.5 * K, 50, '+21', ORANGE) + line('M20,124 V134 H330.8 V124', TEAL, 2.5) + lab(176, 162, 'vốn mới: 420', 'new principal: 420', TEAL) + lab(200, 222, '5% của 420 là 21', '5% of 420 is 21', INK), 262);

  function box(x, y, w, stroke, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h || 48) + '" rx="12" fill="#ffffff" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  var picTimes = card([[56, '400', BLUE], [200, '420', TEAL], [344, '441', TEAL]].map(function (b) { return box(b[0] - 40, 72, 80, b[2]) + same(b[0], 104, b[1], b[2]); }).join('') +
    arrow(100, 96, 155, 96, GREY, 4) + arrow(244, 96, 299, 96, GREY, 4) + lab(128, 34, '· 1,05', '· 1.05', ORANGE) + lab(272, 34, '· 1,05', '· 1.05', ORANGE) +
    lab(200, 154, '100% + 5% = 105% = 1,05', '100% + 5% = 105% = 1.05', INK), 194);
  function step(y, vi, en, f, color) { return lab(20, y + 24, vi, en, GREY, 23, 'start') + box(152, y, 232, color, 50) + same(268, y + 33, f, color, 24); }
  var picFormula = card(step(14, 'hết kì 1', 'period 1', 'P · (1 + r)', BLUE) + step(78, 'hết kì 2', 'period 2', 'P · (1 + r)²', BLUE) + same(268, 152, '···', GREY) + step(172, 'hết kì N', 'period N', 'A = P(1 + r)ᴺ', VIOLET), 238);

  /* Interest of each single period, 20% per period, 4.1 px for 1% of the principal. */
  var picAdd = (function () {
    var s = lab(200, 32, 'Tiền lãi của từng kì', 'Interest in each period', INK) + line('M22,216 H378', INK, 3);
    for (var i = 0; i < 4; i++) {
      var a = 82, b = 82 * Math.pow(1.2, i);
      s += rect('add-simple', 34 + 36 * i, 216 - a, 30, a, '#bfdbfe', BLUE) + rect('add-compound', 226 + 36 * i, 216 - b, 30, b, '#fdba74', ORANGE);
    }
    return card(s + lab(103, 244, 'lãi đơn', 'simple', BLUE) + lab(295, 244, 'lãi kép', 'compound', ORANGE), 282);
  })();

  /* One year = 12 months, 28 px for a month; a 6-month term fits twice. */
  var picYear = (function () {
    var s = lab(200, 32, '6% cho cả năm', '6% for the whole year', INK) + rect('term', 32, 74, 168, 52, '#ddd6fe', VIOLET) + rect('term', 200, 74, 168, 52, '#ddd6fe', VIOLET) + same(116, 108, '3%', VIOLET) + same(284, 108, '3%', VIOLET), d = '';
    for (var m = 0; m <= 12; m++) d += 'M' + (32 + 28 * m) + ',134 V146 ';
    return card(s + '<g class="months">' + line(d.trim(), INK, 2.5) + '</g>' + lab(116, 174, '6 tháng', '6 months', GREY) + lab(284, 174, '6 tháng', '6 months', GREY), 210);
  })();

  /* p5: three rows of money. Under each number a bar, 64 px for the largest one. */
  var ROWS = [['A', [200, 300, 400, 500], BLUE], ['B', [200, 300, 450, 675], TEAL], ['C', [200, 300, 420, 560], VIOLET]];
  var picRows = (function () {
    var s = lab(12, 34, 'hết kì', 'period', GREY, 23, 'start');
    [0, 1, 2, 3].forEach(function (n, j) { s += same(130 + 75 * j, 34, String(n), GREY); });
    s += line('M12,66 H388', '#cbd5e1', 2);
    ROWS.forEach(function (r, i) {
      var y = 98 + 58 * i;
      s += same(36, y, r[0], r[2], 26);
      r[1].forEach(function (v, j) { s += same(130 + 75 * j, y, String(v)) + rect('money', 130 + 75 * j - 32 * v / 675, y + 9, 64 * v / 675, 9, r[2], r[2]); });
    });
    return card(s, 246);
  })();

  /* a3: a pond of 60 squares (10 by 6), 8 of them covered. */
  var picPond = (function () {
    var s = '', i, j;
    for (i = 0; i < 6; i++) for (j = 0; j < 10; j++) s += rect(i < 2 && j < 4 ? 'weed' : 'water', 50 + 30 * j, 14 + 30 * i, 30, 30, i < 2 && j < 4 ? '#4ade80' : '#e0f2fe', '#0369a1');
    return card(s + lab(200, 222, '1 ô là 1 m²', '1 square is 1 m²', INK), 258);
  })();

  /* Summary map. */
  var picMap = card(
    box(12, 20, 118, BLUE, 62) + lab(71, 46, 'vốn P', 'principal', BLUE, 22) +
    box(260, 20, 128, TEAL, 62) + lab(324, 46, 'hết 1 kì', '1 period', TEAL, 22) + arrow(138, 60, 251, 60, GREY, 4) + same(195, 44, '·(1 + r)', ORANGE, 22) +
    line('M325,86 V114 H71', GREY, 4) + arrow(71, 114, 71, 90, GREY, 4) + lab(198, 142, 'lãi nhập vốn, đủ N kì', 'interest joins in, N periods', GREY, 22) +
    box(76, 180, 248, VIOLET, 54) + same(200, 216, 'A = P(1 + r)ᴺ', VIOLET, 26) +
    lab(200, 268, 'r = lãi suất năm : số kì/năm', 'r = yearly rate : terms a year', ORANGE, 22), 308);

  KL.registerLesson({
    id: 'm8-compound-interest',
    version: 1,
    minutes: 30,
    summary: q('Không rút lãi ra thì kì sau tiền lãi cũng sinh ra lãi. Sau nhiều kì, số tiền lớn lên theo quy luật nào?',
      'If you leave the interest in, it earns interest too. After many periods, what rule does the money follow?'),
    terms: [
      { vi: 'tiền vốn (tiền gốc)', en: 'principal', note: q('số tiền gửi lúc đầu, kí hiệu P', 'the money put in at the start, written P') },
      { vi: 'lãi suất', en: 'interest rate', note: q('tiền lãi một kì bằng bao nhiêu phần của số tiền gửi, kí hiệu r', 'the interest for one period as a part of the money put in, written r') },
      { vi: 'kì hạn', en: 'term', note: q('khoảng thời gian của một lần tính lãi, ví dụ 6 tháng', 'the time between two interest payments, such as 6 months') },
      { vi: 'lãi đơn', en: 'simple interest', note: q('kì nào cũng chỉ tính lãi trên vốn ban đầu', 'every period pays interest on the first principal only') },
      { vi: 'lãi kép', en: 'compound interest', note: q('lãi nhập vào vốn, kì sau tính lãi trên cả hai', 'interest joins the principal, and the next period pays on both') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-26', title: { vi: 'Bài giảng công thức tính lãi kép, Toán 8', en: 'Lesson on the compound interest formula, Grade 8 (in Vietnamese)' }, url: 'https://www.youtube.com/watch?v=a-Y4ilXeP90' },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Công thức lãi kép Toán 8 Kết nối tri thức', 'Compound interest formula, Grade 8 (in Vietnamese)'), url: search('công thức lãi kép toán 8 kết nối tri thức hoạt động trải nghiệm') },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Phân biệt lãi đơn và lãi kép', 'Simple and compound interest compared (in Vietnamese)'), url: search('phân biệt lãi đơn và lãi kép toán học') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Lãi đơn và lãi kép (tiếng Anh)', 'Simple vs compound interest for middle school'), url: search('simple vs compound interest middle school math') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Công thức lãi kép từ đâu ra (tiếng Anh)', 'Where the compound interest formula comes from'), url: search('compound interest formula derivation repeated multiplication') }
    ],
    steps: {
      hook: {
        scenario: q('Giả sử có hai sổ tiết kiệm, mỗi sổ 100 triệu đồng, lãi suất 10% một kì. Sổ A kì nào cũng chỉ tính lãi trên 100 triệu, nên sau 10 kì có 200 triệu. Sổ B nhập lãi vào vốn rồi mới tính kì sau.',
          'Suppose there are two savings accounts with 100 million dong each, at 10% per period. Account A always pays interest on the first 100 million, so after 10 periods it holds 200 million. Account B adds each interest to the principal before the next period.'),
        figure: { svg: picHook, alt: q('Sổ A: đoạn vốn 100 và đoạn lãi 100 dài bằng nhau. Sổ B: đoạn vốn 100, phần sau vẽ nét đứt để ngỏ và ghi dấu hỏi.', 'Account A: a principal part of 100 and an equal interest part of 100. Account B: a principal part of 100, then an open dashed part with a question mark.') },
        prompt: q('Sau 10 kì, sổ B có khoảng bao nhiêu tiền?', 'About how much is in account B after 10 periods?'),
        options: [{ text: q('Khoảng 200 triệu đồng', 'About 200 million dong') }, { text: q('Khoảng 210 triệu đồng', 'About 210 million dong') }, { text: q('Khoảng 259 triệu đồng', 'About 259 million dong') }],
        answer: 2,
        reveal: q('Khoảng 259 triệu đồng, hơn sổ A gần 60 triệu dù lãi suất như nhau. Phần hơn đó là tiền lãi do chính tiền lãi cũ sinh ra. Con sang phần khám phá để xem nó lớn lên từng kì.',
          'About 259 million dong, nearly 60 million more than account A at the same rate. The extra is interest earned by the old interest. Go on to the activity and watch it grow period by period.')
      },

      explore: {
        intro: q('Mỗi chồng bắt đầu từ vốn 100 triệu. Hình chỉ vẽ phần lãi, đúng tỉ lệ. Con **đoán trước**, rồi mới bấm Thêm một kì.',
          'Each stack starts from a principal of 100 million. Only the interest is drawn, to scale. **Guess first**, then press Add a period.'),
        widget: 'm8-compound-interest/two-stacks',
        tasks: [
          { id: 'split', auto: true, text: q('Trò Khác từ kì nào: đoán đúng kì mà hai chồng bắt đầu cao khác nhau.', 'When do they differ: guess the period in which the stacks first differ in height.') },
          { id: 'next', auto: true, text: q('Trò Lãi kì 3: đoán đúng số tiền lãi mà riêng kì 3 thêm vào chồng lãi kép.', 'Interest of period 3: guess how much period 3 alone adds to the compound stack.') },
          { id: 'gap', auto: true, text: q('Trò Hơn 10 triệu: tìm rồi chốt đúng kì đầu tiên, với cả hai mức lãi suất.', '10 million ahead: find and lock the first such period, for both rates.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao lãi kép là phép nhân lặp?', 'Why is compound interest repeated multiplying?'), items: [
            { svg: picOne, alt: q('Thanh 400 nối thêm đoạn cam 20, bằng 5% của 400.', 'A bar of 400 with an orange part of 20, which is 5% of 400.'),
              text: q('Giả sử gửi 400 triệu đồng, lãi suất 5% một kì. Kì đầu được lãi 20 triệu.', 'Suppose you put in 400 million dong at 5% per period. The first period pays 20 million.') },
            { svg: picTwo, alt: q('Thanh 400 thêm 20 thành vốn mới 420, rồi thêm 21, bằng 5% của 420.', 'The bar of 400 plus 20 is the new principal 420; then 21 is added, 5% of 420.'),
              text: q('Không rút lãi thì vốn mới là 420 triệu. Kì hai được 21 triệu, vì 20 triệu tiền lãi cũ cũng sinh lãi.', 'Leave the interest in and the new principal is 420 million. Period two pays 21 million, because the old 20 million earns too.') },
            { svg: picTimes, alt: q('400 nhân 1,05 được 420, nhân tiếp 1,05 được 441.', '400 times 1.05 is 420, times 1.05 again is 441.'),
              text: q('Có 100% rồi thêm 5% là 105%. Vậy qua mỗi kì, cả số tiền được **nhân với 1,05**.', 'Start with 100%, add 5%, and you have 105%. So each period **multiplies the whole amount by 1.05**.') },
            { svg: picFormula, alt: q('Hết kì 1: P · (1 + r). Hết kì 2: P · (1 + r)². Hết kì N: A = P(1 + r)ᴺ.', 'After period 1: P · (1 + r). After period 2: P · (1 + r)². After period N: A = P(1 + r)ᴺ.'),
              text: q('Vốn P, mỗi kì lãi suất r (số thập phân). Sau N kì có tất cả **A = P(1 + r)ᴺ**.', 'Principal P, rate r per period (a decimal). After N periods the total is **A = P(1 + r)ᴺ**.') }
          ] },
          { type: 'check', question: { id: 'm8ci-c1', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử gửi 250 triệu đồng, lãi kép, lãi suất 4% một kì. Phép tính nào cho số tiền cả vốn lẫn lãi sau 5 kì?', 'Suppose 250 million dong earns compound interest at 4% per period. Which calculation gives principal and interest after 5 periods?'),
            options: [
              o('250 · 1,04 · 5', '250 · 1.04 · 5', 'Nhân với 5 nghĩa là có năm sổ như thế. Con viết ra từng kì xem mỗi kì nhân với số nào.', 'Times 5 means five such accounts. Write out each period and see what it multiplies by.'),
              o('250 · 0,04⁵', '250 · 0.04⁵', 'Chỉ giữ lại 4% thì vốn biến mất. Con nhớ kì sau vẫn còn đủ 100% của kì trước.', 'Keeping only 4% loses the principal. Remember the next period still holds 100% of the last one.'),
              o('250 · 1,04⁵', '250 · 1.04⁵', 'Đúng. Năm kì là năm lần nhân với cùng một số.', 'Right. Five periods mean multiplying by the same number five times.', true),
              o('250 · (1 + 0,04 · 5)', '250 · (1 + 0.04 · 5)', 'Đây là lãi đơn: năm lần lãi đều tính trên 250 triệu. Con tính lại kì 2 khi lãi đã nhập vốn.', 'This is simple interest: all five are paid on 250 million. Redo period 2 with the interest added in.')
            ],
            explain: q('Mỗi kì số tiền thành 100% + 4% = 104%, tức nhân với 1,04. Năm kì thì nhân năm lần.', 'Each period turns the money into 100% + 4% = 104%, so it multiplies by 1.04. Five periods do that five times.') } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ “lãi kép là lãi suất cứ tăng dần qua từng kì”. Nhầm ở chỗ lãi suất vẫn giữ nguyên. Tiền lãi nhiều lên vì vốn tính lãi lớn dần.',
            'Some think “compound interest means the rate keeps rising”. The slip: the rate stays the same. The interest grows because the money it is worked out on grows.') },
          { type: 'chain', title: q('So với lãi đơn, và đổi lãi suất năm', 'Compared with simple interest, and yearly rates'), items: [
            { svg: picAdd, alt: q('Bốn cột lãi đơn cao bằng nhau; bốn cột lãi kép, cột sau cao hơn cột trước.', 'Four simple-interest bars of equal height; four compound bars, each taller than the one before.'),
              text: q('Lãi đơn mỗi kì cộng thêm số tiền như nhau. Lãi kép kì sau cộng thêm nhiều hơn kì trước.', 'Simple interest adds the same amount each period. Compound interest adds more each time.') },
            { svg: picYear, alt: q('Một năm 12 tháng chia thành hai kì 6 tháng, mỗi kì 3%.', 'A year of 12 months split into two 6-month terms, 3% each.'),
              text: q('Lãi suất thường ghi theo năm. Giả sử 6%/năm, kì hạn 6 tháng: một năm có 2 kì, mỗi kì 3%.', 'Rates are often given per year. Suppose 6% a year with a 6-month term: 2 terms a year, 3% each.') }
          ] },
          { type: 'check', question: { id: 'm8ci-c2', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử lãi suất 8%/năm, kì hạn 3 tháng, lãi nhập vốn sau mỗi kì. Gửi đúng 2 năm thì số tiền được nhân với số nào, bao nhiêu lần?', 'Suppose the rate is 8% a year with a 3-month term, and interest joins the principal each term. Over exactly 2 years, what is the money multiplied by, and how many times?'),
            options: [
              o('Nhân 1,02, tất cả 8 lần', 'By 1.02, 8 times in all', 'Đúng. Con đã đổi cả lãi suất lẫn số kì theo kì hạn 3 tháng.', 'Right. You changed both the rate and the number of periods to match the 3-month term.', true),
              o('Nhân 1,08, tất cả 8 lần', 'By 1.08, 8 times in all', 'Số kì đúng rồi, nhưng 8% là lãi của cả năm. Con chia cho số kì trong một năm.', 'The number of terms is right, but 8% is for a whole year. Divide it by the terms in one year.'),
              o('Nhân 1,08, tất cả 2 lần', 'By 1.08, 2 times in all', 'Đó là kì hạn 12 tháng. Con đếm xem một năm có bao nhiêu kì 3 tháng.', 'That fits a 12-month term. Count how many 3-month terms make a year.'),
              o('Nhân 1,02, chỉ có 4 lần', 'By 1.02, only 4 times', 'Con mới đếm số kì của một năm. Đề cho gửi trong 2 năm.', 'You counted the terms of one year. The money stays for 2 years.')
            ],
            explain: q('Một năm có 12 : 3 = 4 kì, nên mỗi kì lãi 8% : 4 = 2%, tức nhân 1,02. Hai năm có 2 · 4 = 8 kì.', 'A year has 12 : 3 = 4 terms, so each pays 8% : 4 = 2%: multiply by 1.02. Two years have 2 · 4 = 8 terms.') } },
          { type: 'callout', kind: 'tip', text: q('Trên nhiều máy tính cầm tay có phím xʸ hoặc ^ để tính luỹ thừa. Con tính luỹ thừa trước, nhân với vốn sau, và chỉ làm tròn ở bước cuối.', 'Many calculators have an xʸ or ^ key for powers. Work out the power, then multiply by the principal, and round only at the end.') },
          { type: 'callout', kind: 'real', text: q('Mọi lãi suất trong bài là số giả sử để học tính. Lãi suất thật thay đổi theo từng lúc và từng kì hạn.', 'Every rate in this lesson is made up for practice. Real rates change over time and differ from term to term.') }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Vốn P nhân 1 + r thành số tiền hết 1 kì; lãi nhập vốn rồi lặp lại đủ N kì, được A = P(1 + r)ᴺ. Lãi suất năm thì chia cho số kì trong một năm.', 'Principal P times 1 + r is the money after 1 period; interest joins in and this repeats for N periods, giving A = P(1 + r)ᴺ. A yearly rate is divided by the periods in a year.'),
          caption: q('Mỗi vòng là một kì. Đi đủ N vòng thì nhân N lần.', 'Each loop is one period. N loops mean multiplying N times.') },
        keyPoints: [
          { svg: picTwo, alt: q('Vốn mới 420 gồm vốn cũ và lãi', 'The new principal 420: old principal and interest'), text: q('Không rút lãi thì kì sau tính lãi trên cả vốn lẫn lãi.', 'Leave interest in, and the next period pays on both.') },
          { svg: picTimes, alt: q('Mỗi kì nhân với 1,05', 'Each period multiplies by 1.05'), text: q('Mỗi kì, số tiền được nhân với cùng một số 1 + r.', 'Each period multiplies the money by the same number 1 + r.') },
          { svg: picFormula, alt: q('Công thức A = P(1 + r)ᴺ', 'The formula A = P(1 + r)ᴺ'), text: q('Sau N kì: A = P(1 + r)ᴺ, r là số thập phân.', 'After N periods: A = P(1 + r)ᴺ, r a decimal.') },
          { svg: picAdd, alt: q('Lãi đơn cộng đều, lãi kép cộng ngày càng nhiều', 'Simple adds equally, compound adds more and more'), text: q('Lãi đơn cộng đều, lãi kép mỗi kì cộng nhiều hơn.', 'Simple interest adds equally; compound adds more each period.') },
          { svg: picYear, alt: q('Lãi suất năm chia cho hai kì', 'A yearly rate shared by two terms'), text: q('Lãi suất năm thì chia cho số kì trong một năm.', 'Divide a yearly rate by the number of terms per year.') }
        ],
        links: [
          { lesson: 'm8-linear-eq', note: q('Với một kì, vốn cộng lãi là P + P · r. Đặt P ra ngoài được P(1 + r), rồi bài này lặp lại phép nhân đó.', 'For one period, principal plus interest is P + P · r. Take P out to get P(1 + r); this lesson repeats that multiplication.') },
          { lesson: 'm6-percent', note: q('Con đã biết tìm giá trị phần trăm của một số. Ở đây mỗi kì phần trăm tính trên một số mới.', 'You know how to find a percentage of a number. Here each period takes it of a new number.') },
          { lesson: 'm7-powers', note: q('Nhân nhiều lần với cùng một số thì viết gọn bằng luỹ thừa.', 'Multiplying by the same number many times is written as a power.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm8ci-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Giả sử gửi 500 triệu đồng, lãi kép 4% một kì, trong 2 kì. Tú viết: “4% + 4% = 8%, nên tiền lãi là 40 triệu.” Tú tính thiếu bao nhiêu?', 'Suppose 500 million dong earns compound interest at 4% per period for 2 periods. Tu writes: “4% + 4% = 8%, so the interest is 40 million.” How much is missing?'),
            options: [
              o('Không thiếu đồng nào', 'Nothing is missing', 'Tú tính cả hai kì trên 500 triệu. Con xem đầu kì 2 trong sổ có bao nhiêu.', 'Tu used 500 million for both periods. Look at how much is there when period 2 starts.'),
              o('1,6 triệu đồng', '1.6 million dong', 'Con lấy 4% của cả 40 triệu. Trong 40 triệu đó, phần nào có mặt từ đầu kì 2?', 'You took 4% of all 40 million. Which part of it was there when period 2 started?'),
              o('20 triệu đồng', '20 million dong', 'Đó là tiền lãi của riêng kì 1, và Tú đã tính rồi. Con tìm phần lãi do nó sinh ra.', 'That is the interest of period 1, which Tu did count. Find what it earns.'),
              o('0,8 triệu đồng', '0.8 million dong', 'Đúng. Tú bỏ quên phần lãi của tiền lãi kì 1.', 'Right. Tu forgot the interest on the first interest.', true)
            ],
            explain: q('Lãi kì 1 là 4% của 500, tức 20 triệu. Sang kì 2, 20 triệu này sinh thêm 4% của 20, tức 0,8 triệu. Lãi đúng là 40,8 triệu.', 'Period 1 pays 4% of 500, or 20 million. In period 2 that 20 million earns 4% of 20, or 0.8 million. The true interest is 40.8 million.') },
          { id: 'm8ci-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử gửi 700 triệu đồng, lãi kép 6% một kì, trong 2 kì. Cuối cùng có tất cả bao nhiêu triệu đồng?', 'Suppose 700 million dong earns compound interest at 6% per period for 2 periods. How many million dong are there in the end?'),
            answer: 786.52, tolerance: 0.005, unit: q('triệu đồng', 'million dong'),
            hint: q('Viết 6% thành số thập phân rồi xem mỗi kì nhân với số nào.', 'Write 6% as a decimal, then decide what each period multiplies by.'),
            wrongFeedback: q('Con tính số tiền hết kì 1, rồi dùng số đó làm vốn của kì 2.', 'Find the money after period 1, then use it as the principal of period 2.'),
            commonErrors: [
              { value: 784, feedback: q('Cả hai kì con đều tính lãi trên 700 triệu. Con xem lại vốn của kì 2.', 'You paid both periods on 700 million. Check the principal of period 2.') },
              { value: 742, feedback: q('Đây mới là số tiền hết kì 1. Còn một kì nữa.', 'This is the money after period 1. One more period to go.') },
              { value: 86.52, feedback: q('Đây chỉ là tiền lãi. Đề hỏi cả vốn lẫn lãi.', 'This is the interest only. The question asks for principal and interest.') },
              { value: 34300, feedback: q('Con đã thay r bằng 6. Hãy đổi 6% ra số thập phân trước.', 'You used r = 6. Change 6% to a decimal first.') }
            ],
            explain: q('700 · 1,06 = 742, rồi 742 · 1,06 = 786,52 triệu đồng. Viết gọn là 700 · 1,06² = 786,52.', '700 · 1.06 = 742, then 742 · 1.06 = 786.52 million dong. In short, 700 · 1.06² = 786.52.') },
          { id: 'm8ci-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử một sổ lãi kép, lãi suất không đổi, sau 5 kì có tiền lãi bằng 30% vốn. Nếu gửi 10 kì thay vì 5 kì, tiền lãi bằng bao nhiêu phần trăm vốn?', 'Suppose a compound-interest account with a fixed rate has interest equal to 30% of the principal after 5 periods. If it runs 10 periods instead of 5, what percentage of the principal is the interest?'),
            options: [
              o('60%', '60%', 'Con gấp đôi tiền lãi theo số kì, đó là cách của lãi đơn. Đầu kì 6, trong sổ có bao nhiêu phần trăm vốn?', 'You doubled the interest with the periods, which is simple interest. What percentage of the principal is there when period 6 starts?'),
              o('69%', '69%', 'Đúng. Năm kì sau lại nhân số tiền với cùng một số như năm kì đầu.', 'Right. The next five periods multiply the money by the same number as the first five.', true),
              o('39%', '39%', 'Con chỉ cộng thêm 30% của phần lãi. Phần vốn cũng tiếp tục sinh lãi.', 'You added only 30% of the interest. The principal keeps earning as well.'),
              o('90%', '90%', 'Con nhân 30% với 3. Con thử coi vốn là 100 rồi tính sau 5 kì, sau 10 kì.', 'You multiplied 30% by 3. Take the principal as 100 and work out 5 periods, then 10.')
            ],
            explain: q('Cứ 5 kì thì số tiền nhân với 1,3. Mười kì là 1,3 · 1,3 = 1,69, tức có 169% vốn. Bớt 100% vốn đi, tiền lãi là 69%.', 'Every 5 periods multiply the money by 1.3. Ten periods give 1.3 · 1.3 = 1.69, or 169% of the principal. Take away the 100% and the interest is 69%.') },
          { id: 'm8ci-p4', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử hai sổ cùng gửi 1 000 triệu đồng, lãi suất 4%/năm, lãi nhập vốn. Sổ I kì hạn 12 tháng, sổ II kì hạn 6 tháng. Sau 1 năm, sổ nào hơn?', 'Suppose two compound-interest accounts each hold 1 000 million dong at 4% a year. Account I has a 12-month term, account II a 6-month term. Which is ahead after 1 year?'),
            options: [
              o('Sổ II hơn 0,4 triệu', 'Account II is 0.4 million ahead', 'Đúng. Lãi nửa năm đầu của sổ II có thêm nửa năm để sinh lãi.', 'Right. The first half-year interest of account II has another half year to earn.', true),
              o('Hai sổ bằng nhau', 'The two accounts are equal', 'Hai lần 2% không cùng tính trên một số tiền. Con tính riêng từng nửa năm của sổ II.', 'The two lots of 2% are not taken of the same amount. Work out each half year of account II.'),
              o('Sổ I hơn 20 triệu', 'Account I is 20 million ahead', 'Con mới tính sổ II trong nửa năm. Một năm có đủ hai kì 6 tháng.', 'You gave account II only half a year. A year has two 6-month terms.'),
              o('Sổ II hơn 41,6 triệu', 'Account II is 41.6 million ahead', 'Con cho sổ II hưởng 4% mỗi nửa năm. 4% là lãi suất của cả năm.', 'You gave account II 4% every half year. 4% is the rate for the whole year.')
            ],
            explain: q('Sổ I: 1 000 · 1,04 = 1 040. Sổ II mỗi kì 2%: 1 000 · 1,02² = 1 040,4. Đây là khi lãi suất năm như nhau; ngoài đời kì hạn khác nhau thường có lãi suất khác nhau.', 'Account I: 1 000 · 1.04 = 1 040. Account II earns 2% per term: 1 000 · 1.02² = 1 040.4. This is for equal yearly rates; in real life different terms usually have different rates.') },
          { id: 'm8ci-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picRows, alt: q('Bảng số tiền hết kì 0, 1, 2, 3. Dãy A: 200, 300, 400, 500. Dãy B: 200, 300, 450, 675. Dãy C: 200, 300, 420, 560.', 'Money after periods 0, 1, 2, 3. Row A: 200, 300, 400, 500. Row B: 200, 300, 450, 675. Row C: 200, 300, 420, 560.') },
            prompt: q('Nối với luỹ thừa ở lớp 7: dãy nào viết được thành 200, 200k, 200k², 200k³ với cùng một số k, tức là tăng kiểu lãi kép?', 'Connecting to Grade 7 powers: which row can be written as 200, 200k, 200k², 200k³ with one number k, that is, grows like compound interest?'),
            options: [
              o('Chỉ có dãy A', 'Only row A', 'Dãy A cộng thêm 100 mỗi kì. Con chia số sau cho số trước xem thương có giữ nguyên không.', 'Row A adds 100 each period. Divide each number by the one before: is the quotient always the same?'),
              o('Chỉ có dãy B', 'Only row B', 'Đúng. Số nào trong dãy cũng gấp số liền trước cùng một số lần.', 'Right. Every number in the row is the same number of times the one before.', true),
              o('Chỉ có dãy C', 'Only row C', 'Dãy C cộng thêm ngày càng nhiều, nhưng thế chưa đủ. Con so 420 : 300 với 300 : 200.', 'Row C adds more each time, but that is not enough. Compare 420 : 300 with 300 : 200.'),
              o('Cả dãy B và dãy C', 'Both row B and row C', 'Hai dãy đều tăng nhanh dần, nhưng con cần các thương bằng nhau. Con thử chia ở từng dãy.', 'Both rows speed up, but you need equal quotients. Try dividing in each row.')
            ],
            explain: q('Dãy B: 300 : 200 = 450 : 300 = 675 : 450 = 1,5, nên k = 1,5. Dãy C có các thương 1,5; 1,4; khoảng 1,33. Dãy A cộng đều 100.', 'Row B: 300 : 200 = 450 : 300 = 675 : 450 = 1.5, so k = 1.5. Row C has quotients 1.5, 1.4 and about 1.33. Row A adds 100 each time.') },
          { id: 'm8ci-p6', type: 'classify', kind: 'explain',
            prompt: q('Mỗi đại lượng dưới đây lớn lên kiểu nào? Con xếp vào đúng nhóm.', 'How does each quantity grow? Put each one in the right group.'),
            buckets: [{ id: 'add', label: q('Cộng thêm như nhau', 'Adds the same amount') }, { id: 'mul', label: q('Nhân với cùng một số', 'Multiplies by the same number') }],
            items: [
              { text: q('Tổng tiền lãi đã nhận, khi kì nào cũng rút hết lãi ra', 'Total interest received, when all interest is taken out every period'), bucket: 'add', feedback: q('Rút lãi ra thì vốn vẫn như cũ, nên kì nào cũng được số tiền lãi bằng nhau.', 'With the interest taken out, the principal stays the same, so every period pays the same.') },
              { text: q('Học phí mỗi năm tăng 5% so với năm trước', 'A school fee rising 5% on the year before'), bucket: 'mul', feedback: q('5% tính trên học phí năm liền trước, và số đó mỗi năm một khác.', 'The 5% is taken of last year’s fee, which changes every year.') },
              { text: q('Tiền trong lợn đất, mỗi tuần bỏ vào 20 nghìn đồng', 'Money in a piggy bank, 20 thousand dong put in each week'), bucket: 'add', feedback: q('Tuần nào cũng bỏ vào đúng 20 nghìn đồng, dù trong lợn có nhiều hay ít.', 'Each week adds exactly 20 thousand dong, however much is inside.') },
              { text: q('Bề rộng bức ảnh, mỗi lần bấm phóng to thành 120% cỡ đang xem', 'The width of a photo, each click enlarging it to 120% of the current size'), bucket: 'mul', feedback: q('120% tính trên cỡ đang xem, nên mỗi lần bấm rộng thêm nhiều hơn lần trước.', 'The 120% is of the current size, so each click widens it more than the last.') },
              { text: q('Quãng đường của người đi bộ, mỗi giờ đi thêm 4 km', 'The distance walked, 4 km more each hour'), bucket: 'add', feedback: q('Đã đi xa bao nhiêu thì giờ sau vẫn thêm 4 km.', 'However far the walker has gone, the next hour adds 4 km.') }
            ],
            explain: q('Con hỏi: phần thêm vào có phụ thuộc số đang có không? Không phụ thuộc thì cộng đều. Bằng một tỉ lệ phần trăm cố định của số đang có thì nhân với cùng một số.', 'Ask: does the added part depend on what is there now? If not, it adds equally. If it is a fixed percentage of what is there, it multiplies by the same number.') }
        ]
      },

      apply: {
        intro: q('Phép nhân lặp không chỉ có ở tiền gửi. Con thử với số dân, giá trị của một chiếc máy và đám bèo trên ao.', 'Repeated multiplying is not only about savings. Try it on a population, the value of a machine and duckweed on a pond.'),
        questions: [
          { id: 'm8ci-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử một xã có 20 000 người, mỗi năm tăng 3% so với năm trước. Trạm nước phục vụ tối đa 21 200 người. Sau 2 năm, trạm còn đủ không?', 'Suppose a commune of 20 000 people grows each year by 3% on the year before. Its water station serves at most 21 200 people. Is that enough after 2 years?'),
            options: [
              o('Đủ, vừa khít số dân', 'Yes, it fits exactly', 'Con cộng 3% với 3%. Năm thứ hai, 3% tính trên số dân đã tăng.', 'You added 3% and 3%. In year two the 3% is taken of the larger population.'),
              o('Đủ, còn dư 600 chỗ', 'Yes, with 600 to spare', 'Con mới tính cho một năm. Đề hỏi sau 2 năm.', 'You worked out one year only. The question is about 2 years.'),
              o('Thiếu cho 18 người', 'No, it is 18 people short', 'Đúng. Phần tăng của năm đầu cũng tăng tiếp ở năm sau.', 'Right. The first year’s increase grows again in the second year.', true),
              o('Thiếu cho 1 218 người', 'No, 1 218 people short', 'Đó là số dân tăng thêm sau 2 năm. Con so tổng số dân với sức phục vụ của trạm.', 'That is how many people were added in 2 years. Compare the whole population with what the station can serve.')
            ],
            explain: q('20 000 · 1,03² = 20 000 · 1,0609 = 21 218 người. So với 21 200 thì thiếu cho 18 người.', '20 000 · 1.03² = 20 000 · 1.0609 = 21 218 people. That is 18 more than 21 200.') },
          { id: 'm8ci-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử một chiếc máy mua 40 triệu đồng, mỗi năm giá trị giảm 20% so với năm trước. Sau 3 năm, máy còn giá trị bao nhiêu?', 'Suppose a machine costs 40 million dong and each year loses 20% of its value of the year before. What is it worth after 3 years?'),
            options: [
              o('16 triệu đồng', '16 million dong', 'Con trừ ba lần 20% của giá mua. Từ năm thứ hai, 20% tính trên giá trị đã giảm.', 'You took off 20% of the buying price three times. From year two on, 20% is of the reduced value.'),
              o('19,52 triệu đồng', '19.52 million dong', 'Đây là phần giá trị đã mất. Đề hỏi phần còn lại.', 'This is the value lost. The question asks for what is left.'),
              o('25,6 triệu đồng', '25.6 million dong', 'Con đếm lại số năm: đây là giá trị khi mới qua 2 năm.', 'Count the years again: this is the value after only 2 years.'),
              o('20,48 triệu đồng', '20.48 million dong', 'Đúng. Mỗi năm máy còn lại 80% giá trị của năm trước.', 'Right. Each year keeps 80% of the value of the year before.', true)
            ],
            explain: q('Bớt 20% thì còn 80%, tức mỗi năm nhân với 0,8. Sau 3 năm: 40 · 0,8³ = 40 · 0,512 = 20,48 triệu đồng.', 'Losing 20% leaves 80%, so each year multiplies by 0.8. After 3 years: 40 · 0.8³ = 40 · 0.512 = 20.48 million dong.') },
          { id: 'm8ci-a3', type: 'mcq', kind: 'real-world',
            figure: { svg: picPond, alt: q('Mặt ao chia thành 60 ô vuông, 8 ô có bèo. Mỗi ô là 1 m².', 'A pond divided into 60 squares, 8 of them covered with duckweed. Each square is 1 m².') },
            prompt: q('Ao rộng 60 m², lúc đầu có 8 m² bèo. Giả sử mỗi tuần diện tích bèo tăng 50% so với tuần trước. Hết tuần thứ mấy thì bèo bắt đầu phủ quá nửa ao?', 'A 60 m² pond starts with 8 m² of duckweed. Suppose it grows each week by 50% on the week before. After which week does it first cover more than half the pond?'),
            options: [
              o('Hết tuần thứ 3', 'After week 3', 'Con tính diện tích bèo ở tuần này rồi so lại với nửa ao.', 'Work out the area for this week and compare it with half the pond.'),
              o('Hết tuần thứ 4', 'After week 4', 'Đúng. Con đã nhân lặp từng tuần rồi so với nửa ao.', 'Right. You multiplied week by week and compared with half the pond.', true),
              o('Hết tuần thứ 5', 'After week 5', 'Tới tuần này bèo đã kín cả ao. Đề chỉ hỏi quá nửa ao.', 'By this week the whole pond is covered. The question asks for more than half.'),
              o('Hết tuần thứ 6', 'After week 6', 'Con cộng đều 4 m² mỗi tuần. Từ tuần thứ hai, 50% tính trên diện tích đã lớn hơn.', 'You added 4 m² every week. From week two on, the 50% is of a larger area.')
            ],
            explain: q('Mỗi tuần nhân 1,5: 8 → 12 → 18 → 27 → 40,5 m². Nửa ao là 30 m². Hết tuần 3 mới có 27 m², hết tuần 4 là 40,5 m².', 'Each week multiplies by 1.5: 8 → 12 → 18 → 27 → 40.5 m². Half the pond is 30 m². Week 3 ends with 27 m², week 4 with 40.5 m².') },
          { id: 'm8ci-a4', type: 'open', kind: 'explain',
            prompt: q('Em của con nói: “Cùng lãi suất thì lãi đơn hay lãi kép cũng như nhau.” Con tự chọn số vốn, lãi suất giả sử và 3 kì, rồi giải thích cho em.', 'Your little brother or sister says: “With the same rate, simple and compound interest are the same.” Choose a principal, a made-up rate and 3 periods, and explain.'),
            points: [
              q('Tính đúng lãi đơn: ba kì đều tính trên vốn ban đầu.', 'Simple interest is right: all three periods use the first principal.'),
              q('Tính đúng lãi kép: mỗi kì nhân số tiền với 1 + r.', 'Compound interest is right: each period multiplies by 1 + r.'),
              q('Nói rõ phần hơn là lãi do tiền lãi cũ sinh ra.', 'Say that the extra is interest earned by earlier interest.')
            ],
            model: q('Giả sử vốn 10 triệu, lãi suất 30% một kì. Lãi đơn: mỗi kì thêm 3 triệu, sau 3 kì có 19 triệu. Lãi kép: 10 → 13 → 16,9 → 21,97 triệu. Kì đầu bằng nhau. Từ kì hai, lãi kép hơn vì tiền lãi cũ cũng sinh lãi.',
              'Suppose 10 million at 30% per period. Simple: 3 million each time, so 19 million after 3 periods. Compound: 10 → 13 → 16.9 → 21.97 million. Period one is equal. From period two compound is ahead, because the old interest earns too.'),
            explain: q('Lãi đơn luôn tính trên vốn ban đầu. Lãi kép tính trên cả vốn lẫn lãi đang có, nên từ kì thứ hai trở đi thì nhiều hơn.', 'Simple interest always uses the first principal. Compound interest uses all the money there, so from the second period on it is larger.') }
        ]
      },

      review: {
        cards: [
          { id: 'm8ci-r1', front: q('Lãi kép khác lãi đơn ở chỗ nào?', 'How does compound interest differ from simple interest?'), back: q('Lãi đơn kì nào cũng tính trên vốn ban đầu. Lãi kép nhập lãi vào vốn, kì sau tính trên cả hai.', 'Simple interest always uses the first principal. Compound interest joins the principal, and the next period uses both.') },
          { id: 'm8ci-r2', front: q('Công thức số tiền sau N kì lãi kép? Mỗi chữ là gì?', 'The formula after N compound periods? What does each letter mean?'), back: q('A = P(1 + r)ᴺ. P là vốn, r là lãi suất một kì viết dạng số thập phân, N là số kì, A là cả vốn lẫn lãi.', 'A = P(1 + r)ᴺ. P is the principal, r the rate per period as a decimal, N the number of periods, A the total.') },
          { id: 'm8ci-r3', front: q('Lãi suất ghi theo năm mà kì hạn 3 tháng thì tính thế nào?', 'The rate is per year but the term is 3 months. What do you do?'), back: q('Một năm có 4 kì, nên chia lãi suất năm cho 4. Số kì cũng đếm theo từng 3 tháng.', 'A year has 4 terms, so divide the yearly rate by 4. Count the periods in 3-month steps too.') },
          { id: 'm8ci-r4', front: q('Vì sao 2 kì, mỗi kì 5%, lãi kép lại hơn 10%?', 'Why do 2 periods at 5% give more than 10% with compound interest?'), back: q('Vì 1,05 · 1,05 = 1,1025, tức là thêm 10,25%. Phần 0,25% là 5% của 5% kì đầu.', 'Because 1.05 · 1.05 = 1.1025, which is 10.25% more. The 0.25% is 5% of the first 5%.') },
          { id: 'm8ci-r5', front: q('Một đại lượng mỗi năm giảm 20% so với năm trước thì nhân với số nào?', 'A quantity falls by 20% of the year before, every year. What does it multiply by?'), back: q('Nhân với 1 − 0,2 = 0,8, vì mỗi năm còn lại 80%. Sau N năm nhân với 0,8ᴺ.', 'By 1 − 0.2 = 0.8, because 80% is left each year. After N years, by 0.8ᴺ.') },
          { id: 'm8ci-r6', front: q('Nhìn một dãy số, làm sao biết nó tăng kiểu lãi kép?', 'How can you tell that a list of numbers grows like compound interest?'), back: q('Chia mỗi số cho số liền trước. Các thương bằng nhau thì dãy được nhân đều. Chỉ tăng nhanh dần thì chưa đủ.', 'Divide each number by the one before. Equal quotients mean it multiplies evenly. Just growing faster is not enough.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
