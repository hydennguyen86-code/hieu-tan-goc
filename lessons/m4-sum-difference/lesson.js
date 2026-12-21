/* m4-sum-difference — Biết tổng và hiệu, tìm hai số thế nào? (Toán 4, CT GDPT 2018).
 * Every bar diagram and calculation uses KL.widgets['m4-sum-difference/two-bars'].model.
 * Visual-first YOUNG limits (grade 4): chain <= 14 words, text <= 20, callout <= 32, check <= 22, keyPoints <= 8.
 * Phone font rule 77: all SVGs viewBox width 400, size >= 22 (real VI >= 18.7 px, EN >= 15.3 px on 390 px screen). */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-sum-difference/two-bars'].model;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function num(x, y, s, size, fill, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(String(s)) + '</text>';
  }
  function tick(x, y, k) { k = k || 0.8; return '<path d="M' + x + ',' + y + ' l' + (12 * k).toFixed(1) + ',' + (14 * k).toFixed(1) + ' l' + (24 * k).toFixed(1) + ',-' + (30 * k).toFixed(1) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 0.8; var d = +(26 * k).toFixed(1); return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>'; }

  /* ---------- hook: before-state only (no answer 20 or 30 shown, Rule 51) ---------- */
  var picHook = card(
    '<rect x="18" y="14" width="364" height="58" rx="12" fill="#fdf2f8" stroke="#be185d" stroke-width="3"/>' +
    T(200, 38, 'Bó hoa: 50 nghìn đồng', 'Bouquet: 50 thousand dong', { size: 22, weight: 800, fill: '#9d174d' }) +
    '<rect x="18" y="86" width="174" height="72" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(105, 114, 'Chị góp hơn', 'Sister gives', { size: 22, weight: 800, fill: BLUE }) +
    T(105, 150, 'em 10 nghìn', '10k more', { size: 22, weight: 700, fill: INK }) +
    '<rect x="208" y="86" width="174" height="72" rx="12" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    T(295, 114, 'Ví em có sẵn', 'Younger has', { size: 22, weight: 800, fill: ORANGE }) +
    T(295, 150, '22 nghìn', '22 thousand', { size: 22, weight: 700, fill: INK }) +
    T(200, 198, 'Em có đủ góp phần mình?', 'Is 22k enough for her?', { size: 22, weight: 800, fill: PURPLE }),
    244
  );

  /* ---------- chain 1: bớt phần hơn, tìm số bé (34 và 6 -> 14 và 20) ---------- */
  var picC1Draw = M.diagramSvg(34, 6, {
    bigLabel: ['Hộp xanh', 'Blue box'], smallLabel: ['Hộp đỏ', 'Red box'],
    mode: 'ask', footer: ['Tổng 34 · Hơn 6', 'Sum 34 · Diff 6'], footerFill: PURPLE, h: 226
  });
  var picC1Cut = M.diagramSvg(34, 6, {
    bigLabel: ['Hộp xanh', 'Blue box'], smallLabel: ['Hộp đỏ', 'Red box'],
    mode: 'cut', footer: ['Bớt 6: còn 28', 'Take 6: 28 left'], footerFill: RED, h: 226
  });
  var picC1Half = card(
    '<rect class="bar-eq" data-value="14" x="40" y="34" width="144" height="44" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    num(112, 64, '14', 26, BLUE) +
    '<rect class="bar-eq" data-value="14" x="216" y="34" width="144" height="44" rx="8" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="3"/>' +
    num(288, 64, '14', 26, ORANGE) +
    num(200, 64, '=', 30, MUTED) +
    num(200, 128, '(34 − 6) : 2 = 14', 28, GREEN) +
    T(200, 178, 'Số bé = (Tổng − Hiệu) : 2', 'Smaller = (Sum − Diff) ÷ 2', { size: 22, weight: 800, fill: INK }),
    224
  );

  /* ---------- chain 2: thêm phần thiếu, tìm số lớn & thử lại (46 và 8 -> 27 và 19) ---------- */
  var picC2Add = M.diagramSvg(46, 8, {
    bigLabel: ['Bao to', 'Big bag'], smallLabel: ['Bao nhỏ', 'Small'],
    mode: 'add', footer: ['Thêm 8: thành 54', 'Add 8: makes 54'], footerFill: GREEN, h: 226
  });
  var picC2Big = card(
    '<rect class="bar-a" data-value="27" x="34" y="30" width="154" height="44" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    num(111, 60, '27 kg', 24, BLUE) +
    '<rect class="bar-a" data-value="27" x="212" y="30" width="154" height="44" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    num(289, 60, '27 kg', 24, GREEN) +
    num(200, 126, '(46 + 8) : 2 = 27', 28, BLUE) +
    T(200, 176, 'Số lớn = (Tổng + Hiệu) : 2', 'Bigger = (Sum + Diff) ÷ 2', { size: 22, weight: 800, fill: INK }),
    224
  );
  var picC2Check = card(
    '<rect x="26" y="24" width="348" height="62" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    num(170, 63, '27 + 19 = 46', 28, BLUE) + tick(320, 56) +
    '<rect x="26" y="102" width="348" height="62" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    num(170, 141, '27 − 19 = 8', 28, GREEN) + tick(320, 134) +
    T(200, 196, 'Đúng cả tổng lẫn hiệu', 'Both sum and diff match', { size: 22, weight: 800, fill: INK }),
    240
  );

  /* ---------- chain 3: chuyển nửa hiệu để hai bên bằng nhau (28 và 16, hiệu 12 -> chuyển 6 -> 22) ---------- */
  var picC3Start = M.diagramSvg(44, 12, {
    bigLabel: ['Chậu 1', 'Pot 1'], smallLabel: ['Chậu 2', 'Pot 2'],
    mode: 'show', footer: ['Hơn nhau 12 bông', 'Difference: 12'], footerFill: RED, h: 226
  });
  var picC3Half = M.diagramSvg(44, 12, {
    bigLabel: ['Chậu 1', 'Pot 1'], smallLabel: ['Chậu 2', 'Pot 2'],
    mode: 'transfer', footer: ['Chuyển nửa hiệu: 12 : 2 = 6', 'Move half: 12 ÷ 2 = 6'], footerFill: ORANGE, h: 226
  });
  var picC3Equal = card(
    '<rect class="bar-eq" data-value="22" x="48" y="32" width="136" height="44" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    num(116, 62, '22', 26, GREEN) +
    '<rect class="bar-eq" data-value="22" x="216" y="32" width="136" height="44" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    num(284, 62, '22', 26, GREEN) +
    num(200, 62, '=', 32, GREEN) +
    num(200, 126, '28 − 6 = 16 + 6 = 22', 24, INK) +
    T(200, 176, 'Chỉ chuyển một nửa hiệu', 'Move only half the diff', { size: 22, weight: 800, fill: GREEN }),
    224
  );

  /* ---------- standalone why figure (1 of max 2): why forgetting ÷ 2 fails (34 and 6) ---------- */
  var picMythDiv2 = card(
    '<rect x="18" y="20" width="174" height="126" rx="12" fill="#fff1f2" stroke="' + RED + '" stroke-width="2.5"/>' +
    num(105, 58, '34 + 6 = 40', 22, RED) + cross(86, 74, 0.75) +
    T(105, 130, 'Quên chia 2', 'Forgot ÷ 2', { size: 22, weight: 800, fill: RED }) +
    '<rect x="208" y="20" width="174" height="126" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    num(295, 58, '(34+6):2 = 20', 22, GREEN) + tick(276, 94, 0.8) +
    T(295, 130, 'Đúng số lớn', 'Right bigger', { size: 22, weight: 800, fill: GREEN }) +
    T(200, 184, '40 lớn hơn cả tổng 34!', '40 exceeds the sum 34!', { size: 22, weight: 800, fill: INK }),
    230
  );

  /* ---------- apply connect figure (m4sd-a2): perimeter 116 m -> half perimeter 58 m, diff 12 m ---------- */
  var picConnectGarden = card(
    '<rect x="18" y="14" width="364" height="80" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(200, 42, 'Chu vi: (a + b) × 2 = 116 m', 'Perimeter: (a + b) × 2 = 116 m', { size: 22, weight: 800, fill: BLUE }) +
    arrow(200, 98, 200, 126, MUTED, 4) +
    '<rect x="18" y="130" width="364" height="96" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    num(200, 162, 'a + b = 116 : 2 = 58 m', 22, GREEN) +
    T(200, 194, 'Dài hơn rộng 12 m · Rộng = ?', 'Length − width = 12 m · b = ?', { size: 22, weight: 800, fill: INK }),
    252
  );

  /* ---------- summary map: unique vertical 3-step flow + bottom check strip (viewBox 400 x 696) ---------- */
  var figMap = (function () {
    var H = 696, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="52" y="12" width="296" height="58" rx="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="3.5"/>';
    s += T(200, 38, 'Tìm hai số: Tổng & Hiệu', 'Sum & Difference', { size: 22, weight: 800, fill: PURPLE });

    // Step 1
    s += '<rect x="16" y="88" width="368" height="122" rx="16" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(200, 118, '1. Vẽ sơ đồ đoạn thẳng', '1. Draw two bars', { size: 22, weight: 800, fill: BLUE });
    s += '<rect x="46" y="156" width="210" height="20" rx="5" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<rect x="46" y="182" width="144" height="20" rx="5" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<rect x="190" y="182" width="66" height="20" rx="5" fill="none" stroke="' + RED + '" stroke-width="2" stroke-dasharray="5 3"/>';
    s += T(318, 180, 'Hiệu', 'Diff', { size: 22, weight: 800, fill: RED });

    s += arrow(200, 214, 200, 240, MUTED, 4);

    // Step 2: two formulas
    s += '<rect x="16" y="244" width="368" height="154" rx="16" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(200, 274, '2. Làm bằng nhau rồi chia 2', '2. Make equal, then ÷ 2', { size: 22, weight: 800, fill: GREEN });
    s += T(200, 324, 'Số bé = (Tổng − Hiệu) : 2', 'Small = (Sum − Diff) ÷ 2', { size: 22, weight: 800, fill: ORANGE });
    s += T(200, 372, 'Số lớn = (Tổng + Hiệu) : 2', 'Big = (Sum + Diff) ÷ 2', { size: 22, weight: 800, fill: BLUE });

    s += arrow(200, 402, 200, 428, MUTED, 4);

    // Step 3: transfer half diff
    s += '<rect x="16" y="432" width="368" height="114" rx="16" fill="#fff" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += T(200, 464, '3. Bằng nhau: chuyển nửa hiệu', '3. Move half diff to balance', { size: 22, weight: 800, fill: ORANGE });
    s += T(200, 514, 'Lượng chuyển = Hiệu : 2', 'Transfer = Diff ÷ 2', { size: 22, weight: 800, fill: INK });

    s += arrow(200, 550, 200, 576, MUTED, 4);

    // Step 4: check strip
    s += '<rect x="16" y="580" width="368" height="102" rx="16" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(200, 614, '4. Thử lại kết quả', '4. Check both answers', { size: 22, weight: 800, fill: GREEN });
    s += T(200, 658, 'Cộng ra Tổng · Trừ ra Hiệu', 'Add → Sum · Subtract → Diff', { size: 22, weight: 700, fill: INK });

    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-sum-difference',
    version: 1,
    minutes: 25,
    summary: q(
      'Biết hai chị em góp chung 50 nghìn và chị góp hơn em 10 nghìn, làm sao tìm phần mỗi người? Con dùng sơ đồ đoạn thẳng để giải.',
      'Two sisters pool 50 thousand dong and one gives 10 thousand more. How do we find each share? Use bar diagrams to solve it.'
    ),

    terms: [
      { vi: 'tổng', en: 'sum', note: q('kết quả khi cộng hai số lại với nhau', 'the result of adding two numbers together') },
      { vi: 'hiệu', en: 'difference', note: q('phần số lớn hơn số bé (số lớn trừ số bé)', 'how much bigger one number is than the other') },
      { vi: 'số lớn, số bé', en: 'bigger number, smaller number', note: q('hai số cần tìm từ tổng và hiệu', 'the two unknown numbers found from sum and difference') },
      { vi: 'sơ đồ đoạn thẳng', en: 'bar diagram', note: q('hai thanh dài ngắn theo đúng tỉ lệ để nhìn rõ phần hơn', 'two scaled bars showing the extra part clearly') },
      { vi: 'nửa hiệu', en: 'half the difference', note: q('lượng cần chuyển từ bên nhiều sang bên ít để hai bên bằng nhau', 'the amount moved from the bigger to the smaller to make them equal') },
      { vi: 'nửa chu vi', en: 'half-perimeter', note: q('tổng chiều dài và chiều rộng hình chữ nhật, bằng chu vi chia 2', 'length plus width of a rectangle, equal to perimeter divided by 2') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Tìm hai số biết tổng và hiệu của hai số đó (Thầy Liêm)', 'Finding two numbers from their sum and difference (Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=3ZMlHcL2ffQ' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Giải bài toán tổng và hiệu bằng sơ đồ thanh (EN)', 'Sum and difference word problems with bar models'),
        url: search('sum and difference word problems bar model grade 4') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Mô hình đoạn thẳng Singapore cho bài toán so sánh (EN)', 'Tape diagrams comparison word problems 4th grade'),
        url: search('tape diagram comparison word problems 4th grade math') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Giả sử hai chị em góp chung 50 nghìn đồng mua bó hoa tặng mẹ, chị góp hơn em 10 nghìn đồng. Trong ví em đang có sẵn 22 nghìn đồng.',
          'Suppose two sisters pool 50 thousand dong to buy flowers for Mum, and the older sister gives 10 thousand more. The younger sister has 22 thousand dong in her wallet.'
        ),
        figure: {
          svg: picHook,
          alt: q('Bó hoa giá 50 nghìn đồng, chị góp hơn em 10 nghìn đồng, ví em có sẵn 22 nghìn đồng.', 'Bouquet costs 50 thousand dong, older sister gives 10 thousand more, younger sister has 22 thousand.')
        },
        prompt: q('Theo con, em có đủ tiền góp phần mình không?', 'Does the younger sister have enough money for her share?'),
        options: [
          { text: q('Không đủ, vì em cần góp 25 nghìn đồng', 'Not enough, because she must give 25 thousand') },
          { text: q('Đủ tiền, vì em chỉ góp 20 nghìn đồng', 'Enough money, because she gives 20 thousand') },
          { text: q('Không đủ, vì em cần góp 30 nghìn đồng', 'Not enough, because she must give 30 thousand') }
        ],
        answer: 1,
        reveal: q(
          'Em đủ tiền! Nếu bớt 10 nghìn phần chị góp hơn thì còn 40 nghìn chia đôi, mỗi người 20 nghìn. Vậy em góp 20 nghìn (nhỏ hơn 22 nghìn), chị góp 30 nghìn.',
          'She has enough! Take away the extra 10 thousand to leave 40 thousand split in half: 20 thousand each. So she gives 20 thousand (under 22 thousand), and her sister gives 30 thousand.'
        )
      },

      explore: {
        intro: q(
          'Đây là **Hai thanh băng** có tổng không đổi. Con bấm ◀ hoặc ▶ để dịch vạch chia, quan sát độ dài hai thanh và hiệu thay đổi ra sao.',
          'Here are **Two bars** with a fixed sum. Tap ◀ or ▶ to slide the split mark and watch the two bars and their difference change.'
        ),
        widget: 'm4-sum-difference/two-bars',
        tasks: [
          { id: 't-diff-8', auto: true, text: q('Với băng Tổng 40, dịch vạch chia để hiệu hai thanh bằng 8.', 'On the Sum 40 tape, move the split until the difference is 8.') },
          { id: 't-diff-18', auto: true, text: q('Chọn băng Tổng 60 rồi dịch vạch chia để hiệu hai thanh bằng 18.', 'Switch to Sum 60 and move the split until the difference is 18.') },
          { id: 't-equal', auto: true, text: q('Chọn băng 24 và 12 (hiệu 12), dịch vạch để hai thanh bằng nhau.', 'Switch to 24 & 12 (difference 12) and slide until both bars match.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Vẽ hai thanh theo tỉ lệ giúp con biến hai số khác nhau thành hai phần **bằng nhau**.', 'Drawing two scaled bars helps turn two different numbers into two **equal** parts.') },
          { type: 'chain', title: q('Cách 1: Bớt phần hơn để tìm số bé', 'Way 1: Take away the extra to find the smaller'), items: [
            { svg: picC1Draw, alt: q('Sơ đồ hai hộp bút: tổng 34 chiếc, hộp xanh hơn hộp đỏ 6 chiếc.', 'Bar diagram of two pencil boxes: sum 34, blue has 6 more than red.'),
              text: q('Giả sử hai hộp có 34 bút, hộp xanh hơn hộp đỏ 6 bút.', 'Suppose two boxes hold 34 pens, blue has 6 more than red.') },
            { svg: picC1Cut, alt: q('Bớt đi phần hơn 6 chiếc trên thanh hộp xanh, phần còn lại tổng bằng 28.', 'Removing the extra 6 from the blue bar leaves two equal parts totaling 28.'),
              text: q('Bớt 6 bút phần hơn, hai hộp bằng nhau và còn 28 bút.', 'Take away the extra 6: both boxes match, totaling 28.') },
            { svg: picC1Half, alt: q('Chia đôi 28 được 14 mỗi hộp: (34 trừ 6) chia 2 bằng 14.', 'Splitting 28 in half gives 14 each: (34 minus 6) divided by 2 equals 14.'),
              text: q('Chia đôi 28 được 14. **Số bé = (Tổng − Hiệu) : 2**.', 'Halve 28 for 14. **Smaller = (Sum − Diff) ÷ 2**.') }
          ] },
          { type: 'check', question: {
            id: 'm4sd-c1', type: 'mcq',
            prompt: q('Giả sử hai tổ gom 48 quyển truyện, tổ Một hơn tổ Hai 14 quyển. Tổ Hai gom bao nhiêu quyển?', 'Suppose two teams collect 48 storybooks and Team 1 has 14 more than Team 2. How many did Team 2 collect?'),
            options: [
              { text: q('17 quyển', '17 books'), correct: true, feedback: q('Chính xác! Tổ Hai là số bé: (48 − 14) : 2 = 34 : 2 = 17 quyển.', 'Right! Team 2 is the smaller number: (48 − 14) ÷ 2 = 34 ÷ 2 = 17 books.') },
              { text: q('24 quyển', '24 books'), feedback: q('24 là 48 : 2, khi đó hai tổ bằng nhau chứ tổ Một không hơn 14 quyển.', '24 is 48 ÷ 2, which would make both teams equal instead of 14 apart.') },
              { text: q('34 quyển', '34 books'), feedback: q('34 mới là hai lần số truyện của tổ Hai (48 − 14). Con cần chia cho 2.', '34 is twice Team 2’s share (48 − 14). You still need to divide by 2.') },
              { text: q('31 quyển', '31 books'), feedback: q('31 là số truyện của tổ Một (số lớn). Đề hỏi tổ Hai là số bé hơn.', '31 is Team 1’s share (the bigger number). The question asks for Team 2.') }
            ],
            explain: q('Tổ Hai ít hơn nên là số bé: (48 − 14) : 2 = 17 quyển. Tổ Một có 17 + 14 = 31 quyển.', 'Team 2 is smaller: (48 − 14) ÷ 2 = 17 books. Team 1 has 17 + 14 = 31 books.')
          } },
          { type: 'chain', title: q('Cách 2: Thêm phần thiếu để tìm số lớn và thử lại', 'Way 2: Add the missing part for the bigger, then check'), items: [
            { svg: picC2Add, alt: q('Hai bao gạo tổng 46 kg, bao to hơn bao nhỏ 8 kg. Thêm 8 kg vào bao nhỏ thành 54 kg.', 'Two rice bags total 46 kg, 8 kg apart. Adding 8 kg to the small bag makes 54 kg.'),
              text: q('Giả sử tổng 46 kg, hiệu 8 kg. Thêm 8 thành 54 kg.', 'Suppose sum is 46 kg, diff 8 kg. Add 8 to make 54 kg.') },
            { svg: picC2Big, alt: q('Hai đoạn cùng bằng 27 kg: (46 cộng 8) chia 2 bằng 27.', 'Two equal bars of 27 kg: (46 plus 8) divided by 2 equals 27.'),
              text: q('Chia đôi 54 được 27. **Số lớn = (Tổng + Hiệu) : 2**.', 'Halve 54 for 27. **Bigger = (Sum + Diff) ÷ 2**.') },
            { svg: picC2Check, alt: q('Thử lại: 27 cộng 19 bằng 46 và 27 trừ 19 bằng 8.', 'Check: 27 plus 19 equals 46 and 27 minus 19 equals 8.'),
              text: q('Thử lại: 27 + 19 = 46 và 27 − 19 = 8.', 'Check: 27 + 19 = 46 and 27 − 19 = 8.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Số lớn bằng tổng cộng hiệu.”** Sai rồi! Tổng cộng hiệu là **hai lần** số lớn, nên lớn hơn cả tổng. Con luôn phải chia cho 2.', '**“Bigger equals sum plus difference.”** Wrong! Sum plus difference is **twice** the bigger number, even larger than the sum. Always divide by 2.') },
          { type: 'figure', svg: picMythDiv2, alt: q('So sánh sai 34 cộng 6 bằng 40 vì quên chia 2, với đúng mở ngoặc 34 cộng 6 đóng ngoặc chia 2 bằng 20.', 'Comparing wrong 34 plus 6 equals 40 (forgot divide by 2) with right (34 plus 6) divided by 2 equals 20.') },
          { type: 'chain', title: q('Muốn hai phần bằng nhau: chuyển nửa hiệu', 'To make two parts equal: move half the difference'), items: [
            { svg: picC3Start, alt: q('Hai chậu hoa có 28 và 16 bông, chậu 1 nhiều hơn chậu 2 là 12 bông.', 'Two flower pots have 28 and 16 flowers, 12 apart.'),
              text: q('Giả sử hai chậu có 28 và 16 bông (hơn nhau 12 bông).', 'Suppose two pots have 28 and 16 flowers (12 apart).') },
            { svg: picC3Half, alt: q('Chia phần hơn 12 bông làm hai nửa, mỗi nửa 6 bông, rồi chuyển một nửa xuống chậu 2.', 'Split the extra 12 flowers into two halves of 6, and move one half to Pot 2.'),
              text: q('Chia phần hơn 12 làm đôi, chuyển 6 bông sang chậu 2.', 'Split the extra 12 in half, move 6 flowers to Pot 2.') },
            { svg: picC3Equal, alt: q('Sau khi chuyển 6 bông, cả hai chậu đều có 22 bông bằng nhau.', 'After moving 6 flowers, both pots hold 22 flowers equally.'),
              text: q('Chậu 1 bớt 6, chậu 2 thêm 6: cùng có 22 bông.', 'Pot 1 loses 6, Pot 2 gains 6: both have 22 flowers.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Muốn hai thùng bằng nhau thì đổ đúng bằng hiệu.”** Không phải! Đổ cả hiệu làm thùng kia ngược lại nhiều hơn đúng bằng hiệu.', '**“Pour the full difference to make two tanks equal.”** No! Pouring the full difference flips which tank is fuller by the same amount.') },
          { type: 'check', question: {
            id: 'm4sd-c2', type: 'mcq',
            prompt: q('Giả sử bể A 45 lít, bể B 31 lít. Đổ mấy lít từ A sang B cho bằng nhau?', 'Suppose Tank A holds 45 L and Tank B holds 31 L. How many litres move from A to B to match?'),
            options: [
              { text: q('7 lít', '7 litres'), correct: true, feedback: q('Tuyệt vời! Hiệu là 45 − 31 = 14 lít, nên chỉ cần đổ nửa hiệu là 14 : 2 = 7 lít.', 'Great! The difference is 45 − 31 = 14 L, so move half: 14 ÷ 2 = 7 L.') },
              { text: q('14 lít', '14 litres'), feedback: q('Nếu đổ cả 14 lít, bể A còn 31 lít còn bể B lên 45 lít — hai bể chỉ đổi chỗ cho nhau thôi.', 'Moving all 14 L leaves A with 31 L and B with 45 L — they only swap amounts.') },
              { text: q('38 lít', '38 litres'), feedback: q('38 lít là lượng nước mỗi bể có sau khi bằng nhau, không phải lượng nước cần đổ sang.', '38 L is the final water in each tank, not the amount poured across.') },
              { text: q('10 lít', '10 litres'), feedback: q('Nếu đổ 10 lít, bể A còn 35 lít còn bể B thành 41 lít, chưa bằng nhau. Con lấy hiệu chia 2 nhé.', 'Moving 10 L makes A 35 L and B 41 L, still unequal. Divide the difference by 2.') }
            ],
            explain: q('Mỗi lít chuyển sang làm bể A giảm 1 và bể B tăng 1, nên hiệu giảm 2. Vì vậy chỉ chuyển (45 − 31) : 2 = 7 lít.', 'Each litre moved lowers A by 1 and raises B by 1, cutting the gap by 2. So move (45 − 31) ÷ 2 = 7 L.')
          } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ 4 bước giải bài toán Tổng và Hiệu: vẽ sơ đồ đoạn thẳng, tính số bé bằng tổng trừ hiệu chia 2 và số lớn bằng tổng cộng hiệu chia 2, chuyển nửa hiệu để bằng nhau, rồi thử lại.', '4-step map for Sum and Difference: draw two bars, find smaller and bigger using (sum ± diff) ÷ 2, move half the difference to balance, and check.'),
          caption: q('Bốn bước giải bài toán Tổng và Hiệu.', 'Four steps for Sum and Difference.')
        },
        keyPoints: [
          { svg: picC1Draw, alt: q('Vẽ hai đoạn thẳng theo tổng và hiệu.', 'Two bars showing sum and difference.'), text: q('Vẽ sơ đồ thấy rõ phần hơn.', 'Draw bars to see the gap.') },
          { svg: picC1Half, alt: q('Công thức số bé bằng tổng trừ hiệu chia 2.', 'Smaller = (Sum - Diff) ÷ 2.'), text: q('Số bé = (Tổng − Hiệu) : 2.', 'Smaller = (Sum − Diff) ÷ 2.') },
          { svg: picC2Big, alt: q('Công thức số lớn bằng tổng cộng hiệu chia 2.', 'Bigger = (Sum + Diff) ÷ 2.'), text: q('Số lớn = (Tổng + Hiệu) : 2.', 'Bigger = (Sum + Diff) ÷ 2.') },
          { svg: picC3Equal, alt: q('Chuyển nửa hiệu để hai phần bằng nhau.', 'Move half the difference to balance.'), text: q('Bằng nhau thì chuyển nửa hiệu.', 'Move half the gap to balance.') },
          { svg: picC2Check, alt: q('Thử lại cộng ra tổng và trừ ra hiệu.', 'Check both sum and difference.'), text: q('Thử lại cả tổng lẫn hiệu.', 'Check both sum and difference.') }
        ],
        links: [
          { lesson: 'm3-two-step', note: q('Ở lớp 3, con biết một số và phần hơn để tìm tổng. Lớp 4 đi chiều ngược lại: biết tổng và hiệu để tìm từng số.', 'In Grade 3 you knew one number and the extra to find the sum. Grade 4 goes backwards: from sum and difference to both numbers.') },
          { lesson: 'm4-expressions', note: q('Công thức chu vi P = (a + b) × 2 giúp con tìm nhanh tổng a + b của hình chữ nhật bằng cách lấy chu vi chia 2.', 'The perimeter formula P = (a + b) × 2 lets you find the sum a + b of a rectangle by dividing perimeter by 2.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm4sd-p1', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử lớp 4A có 35 bạn, số bạn nữ nhiều hơn số bạn nam 9 bạn. Cô cần chọn đội bóng nam 15 bạn, lớp có đủ bạn nam không?', 'Suppose Class 4A has 35 students, with 9 more girls than boys. The teacher needs a boys team of 15. Are there enough boys?'),
            options: [
              { text: q('Thiếu 2 bạn, vì lớp có 13 bạn nam', 'Short by 2, as there are 13 boys'), correct: true, feedback: q('Đúng rồi! Số bạn nam là số bé: (35 − 9) : 2 = 26 : 2 = 13 bạn, thiếu 2 bạn so với 15.', 'Yes! Boys are the smaller group: (35 − 9) ÷ 2 = 13, which is 2 short of 15.') },
              { text: q('Đủ người, vì lớp có 22 bạn nam', 'Enough, as there are 22 boys'), feedback: q('22 là số bạn nữ (số lớn), vì đề nói bạn nữ nhiều hơn bạn nam 9 bạn.', '22 is the number of girls (the bigger group), since there are 9 more girls than boys.') },
              { text: q('Đủ người, vì lớp có 26 bạn nam', 'Enough, as there are 26 boys'), feedback: q('26 mới là 35 − 9 (hai lần số bạn nam). Con cần chia 26 cho 2 để ra 13 bạn nam.', '26 is 35 − 9 (twice the boys). Divide 26 by 2 to get 13 boys.') },
              { text: q('Thiếu 6 bạn, vì lớp có 9 bạn nam', 'Short by 6, as there are 9 boys'), feedback: q('9 là hiệu số bạn nữ hơn bạn nam, không phải số bạn nam. Tìm số bạn nam: (35 − 9) : 2 = 13 bạn.', '9 is the difference between girls and boys, not the number of boys. Boys = (35 − 9) ÷ 2 = 13.') }
            ],
            explain: q('Số bạn nam ít hơn nên là số bé: (35 − 9) : 2 = 13 bạn. Vì 13 < 15 nên lớp thiếu 2 bạn nam.', 'Boys are fewer: (35 − 9) ÷ 2 = 13. Since 13 < 15, the class is 2 boys short.')
          },

          { id: 'm4sd-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Giả sử hai thùng sơn có tổng 52 lít, thùng đỏ nhiều hơn thùng trắng 10 lít. Bạn An tính thùng đỏ là 52 + 10 = 62 lít. An sai ở đâu?', 'Suppose two paint tins total 52 L, and red has 10 L more than white. An writes 52 + 10 = 62 L for red. What is An’s mistake?'),
            options: [
              { text: q('An cộng xong mà quên chia 2', 'An added but forgot to divide by 2'), correct: true, feedback: q('Chuẩn rồi! 52 + 10 = 62 là hai lần thùng đỏ. Phải chia 2: 62 : 2 = 31 lít.', 'Right! 52 + 10 = 62 is twice the red tin. Divide by 2 to get 31 L.') },
              { text: q('An phải lấy 52 : 2 rồi cộng 10', 'An should take 52 ÷ 2 and add 10'), feedback: q('Cách đó ra 26 + 10 = 36 lít, khi đó thùng trắng còn 16 lít và hiệu thành 20 lít, sai đề.', 'That gives 26 + 10 = 36 L, leaving 16 L for white and a 20 L difference, which is wrong.') },
              { text: q('An phải lấy 52 − 10 ra thùng đỏ', 'An should take 52 − 10 for red'), feedback: q('52 − 10 = 42 là hai lần thùng trắng, vẫn chưa chia 2 và cũng không phải thùng đỏ.', '52 − 10 = 42 is twice the white tin — still not divided by 2 and not the red tin.') }
            ],
            explain: q('Thùng đỏ là số lớn nên phải tính (52 + 10) : 2 = 31 lít. Tổng 52 lít thì một thùng không thể 62 lít.', 'The red tin is bigger: (52 + 10) ÷ 2 = 31 L. One tin cannot hold 62 L when both total 52 L.')
          },

          { id: 'm4sd-p3', type: 'classify', kind: 'explain',
            prompt: q('Xếp 6 bài toán (số giả sử) vào đúng nhóm: giải bằng **Tổng – hiệu** hay dạng **Hai bước khác**.', 'Sort these 6 made-up problems into **Sum & Difference** or **Other two-step**.'),
            buckets: [
              { id: 'sum-diff', label: q('Bài toán Tổng – hiệu', 'Sum & Difference') },
              { id: 'other', label: q('Bài toán hai bước khác', 'Other two-step') }
            ],
            items: [
              { text: q('Hai túi có tất cả 30 quả táo, túi lớn hơn túi nhỏ 4 quả. Mỗi túi có mấy quả?', 'Two bags have 30 apples in all; the big bag has 4 more. How many in each?'), bucket: 'sum-diff', feedback: q('Đã cho tổng 30 và hiệu 4, tìm hai số: đúng dạng Tổng – hiệu.', 'Gives sum 30 and difference 4 to find both numbers: Sum & Difference.') },
              { text: q('Túi một có 15 quả táo, túi hai hơn túi một 4 quả. Cả hai túi có mấy quả?', 'Bag 1 has 15 apples; Bag 2 has 4 more. How many apples in both bags?'), bucket: 'other', feedback: q('Đã biết sẵn túi một là 15 rồi tìm tổng — đây là bài hai bước chiều thuận lớp 3.', 'Bag 1 is already given and asks for the sum — a Grade 3 forward two-step problem.') },
              { text: q('Tổng số tuổi hai chị em là 23 tuổi, chị hơn em 5 tuổi. Tính tuổi mỗi người.', 'Two sisters’ ages add to 23, and the older is 5 years older. Find each age.'), bucket: 'sum-diff', feedback: q('Biết tổng 23 và hiệu 5 để tìm hai số: đúng dạng Tổng – hiệu.', 'Gives sum 23 and difference 5 to find each age: Sum & Difference.') },
              { text: q('Bố 36 tuổi, tuổi con bằng tuổi bố giảm đi 4 lần. Cả hai bố con bao nhiêu tuổi?', "Dad is 36; the child's age is Dad's age divided by 4. What is their total age?"), bucket: 'other', feedback: q('Biết số thứ nhất và phép chia giảm đi 4 lần, không phải biết tổng và hiệu.', 'Gives one number and “divided by 4”, not sum and difference.') },
              { text: q('Hai thùng chứa tổng 64 lít, thùng một ít hơn thùng hai 8 lít. Tìm mỗi thùng.', 'Two tanks hold 64 L in all; Tank 1 has 8 L less than Tank 2. Find each.'), bucket: 'sum-diff', feedback: q('Cho tổng 64 và hiệu 8 ("ít hơn" cũng là hiệu): đúng dạng Tổng – hiệu.', 'Gives sum 64 and difference 8 (“less than” gives the difference): Sum & Difference.') },
              { text: q('Có 4 hộp, mỗi hộp 12 chiếc bánh, đã ăn 5 chiếc. Còn lại bao nhiêu chiếc?', '4 boxes of 12 cakes each; 5 were eaten. How many cakes are left?'), bucket: 'other', feedback: q('Nhân 12 × 4 rồi trừ 5, không phải tìm hai số từ tổng và hiệu.', 'Multiply 12 × 4 then subtract 5 — not a Sum & Difference problem.') }
            ],
            explain: q('Bài toán Tổng – hiệu luôn cho biết tổng và hiệu của hai số chưa biết, rồi hỏi từng số.', 'Sum & Difference problems always give the sum and difference of two unknowns and ask for each.')
          },

          { id: 'm4sd-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử hai kệ sách có tổng 74 quyển, kệ trên nhiều hơn kệ dưới 16 quyển. Nếu chuyển 8 quyển từ kệ trên xuống kệ dưới thì hai kệ thế nào?', 'Suppose two shelves hold 74 books in all, with 16 more on top. If 8 books move from top to bottom, what happens?'),
            options: [
              { text: q('Bằng nhau, mỗi kệ có 37 quyển', 'Both equal, 37 books on each'), correct: true, feedback: q('Hay lắm! 8 đúng bằng nửa hiệu 16, nên hai kệ bằng nhau và mỗi kệ có 74 : 2 = 37 quyển.', 'Great! 8 is half the difference 16, so both shelves match at 74 ÷ 2 = 37 books.') },
              { text: q('Kệ trên vẫn hơn kệ dưới 8 quyển', 'Top shelf still has 8 more books'), feedback: q('Kệ trên giảm 8 nhưng kệ dưới đồng thời tăng 8, nên hiệu giảm hẳn 16 về 0.', 'Top loses 8 while bottom gains 8, so the gap drops by 16 all the way to 0.') },
              { text: q('Kệ dưới lại nhiều hơn kệ trên 8 quyển', 'Bottom shelf now has 8 more books'), feedback: q('Chỉ khi chuyển quá nửa hiệu (hơn 8 quyển) thì kệ dưới mới nhiều hơn kệ trên.', 'Bottom would beat top only if more than half the difference (over 8) moved.') }
            ],
            explain: q('Kệ trên có 45 quyển, kệ dưới có 29 quyển. Chuyển 8 quyển (= 16 : 2) thì 45 − 8 = 29 + 8 = 37 quyển.', 'Top has 45 and bottom has 29. Moving 8 (= 16 ÷ 2) gives 45 − 8 = 29 + 8 = 37 books each.')
          },

          { id: 'm4sd-p5', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử hai thùng nước có tổng 68 lít, thùng xanh nhiều hơn thùng vàng 18 lít. Để xem có đổ vừa can 45 lít không, con tính thùng xanh có mấy lít?', 'Suppose two tanks hold 68 L total, and the blue tank has 18 L more than the yellow one. To check if it fits a 45 L can, how many litres are in the blue tank?'),
            answer: 43, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 86, feedback: q('86 là 68 + 18, con quên chia cho 2! Một thùng không thể nhiều hơn tổng 68 lít.', '86 is 68 + 18 — you forgot to divide by 2! One tank cannot exceed the 68 L total.') },
              { value: 25, feedback: q('25 lít là thùng vàng (số bé). Đề hỏi thùng xanh là thùng nhiều nước hơn.', '25 L is the yellow tank (the smaller one). The question asks for the fuller blue tank.') },
              { value: 52, feedback: q('Con lấy (68 : 2) + 18 = 52 rồi. Phải cộng tổng và hiệu trước rồi mới chia 2: (68 + 18) : 2.', 'You did (68 ÷ 2) + 18 = 52. Add sum and difference first, then divide by 2: (68 + 18) ÷ 2.') }
            ],
            wrongFeedback: q('Thùng xanh là số lớn: lấy (tổng + hiệu) : 2, rồi thử lại bằng cộng và trừ.', 'Blue is the bigger number: compute (sum + difference) ÷ 2, then check.'),
            explain: q('Thùng xanh có (68 + 18) : 2 = 86 : 2 = 43 lít (43 < 45 nên đổ vừa can 45 lít). Thử lại: 43 + 25 = 68 và 43 − 25 = 18.', 'Blue has (68 + 18) ÷ 2 = 43 L (fits inside 45 L). Check: 43 + 25 = 68 and 43 − 25 = 18.')
          }
        ]
      },

      apply: {
        intro: q('Bài toán tổng và hiệu giúp con tính tiền góp chung, đo kích thước mảnh vườn và chia đều đồ dùng.', 'Sum and difference problems help you split shared costs, find garden dimensions, and balance supplies.'),
        questions: [
          { id: 'm4sd-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử hai anh em có tổng cộng 84 nghìn đồng. Nếu anh cho em 8 nghìn đồng thì số tiền của hai người bằng nhau. Hỏi lúc đầu mỗi người có bao nhiêu tiền?', 'Suppose two brothers have 84 thousand dong in all. If the older gives the younger 8 thousand dong, they have equal amounts. How much did each have at first?'),
            options: [
              { text: q('Anh 50 nghìn, em 34 nghìn', 'Older 50k, younger 34k'), correct: true, feedback: q('Chính xác! Anh cho em 8 nghìn thì bằng nhau nên hiệu là 2 × 8 = 16 nghìn. Anh có (84 + 16) : 2 = 50 nghìn, em có 34 nghìn.', 'Right! Giving 8k makes them equal, so the difference is 2 × 8 = 16k. Older has (84 + 16) ÷ 2 = 50k, younger has 34k.') },
              { text: q('Anh 46 nghìn, em 38 nghìn', 'Older 46k, younger 38k'), feedback: q('Con tính (84 + 8) : 2 = 46 vì quên hiệu là 2 × 8 = 16. Thử lại: 46 − 8 = 38 còn 38 + 8 = 46, vẫn chưa bằng nhau!', 'You computed (84 + 8) ÷ 2 = 46, forgetting the difference is 2 × 8 = 16. Check: 46 − 8 = 38 while 38 + 8 = 46, unequal!') },
              { text: q('Anh 58 nghìn, em 26 nghìn', 'Older 58k, younger 26k'), feedback: q('Con lấy (84 : 2) + 16 = 58 nên hiệu bị gấp đôi thành 32 nghìn. Phải cộng 84 + 16 trước rồi mới chia 2.', 'You did (84 ÷ 2) + 16 = 58, doubling the gap to 32k. Add 84 + 16 first, then divide by 2.') },
              { text: q('Anh 42 nghìn, em 42 nghìn', 'Older 42k, younger 42k'), feedback: q('42 nghìn là số tiền mỗi người sau khi cho nhau. Lúc đầu anh có 42 + 8 = 50 nghìn, em có 42 − 8 = 34 nghìn.', '42k is each share after giving 8k. At first the older had 42 + 8 = 50k and the younger had 42 − 8 = 34k.') }
            ],
            explain: q('Vì anh cho em 8 nghìn thì bằng nhau nên hiệu lúc đầu là 2 × 8 = 16 nghìn. Anh có (84 + 16) : 2 = 50 nghìn, em có 34 nghìn.', 'Since giving 8k makes them equal, the starting difference is 2 × 8 = 16k. Older = (84 + 16) ÷ 2 = 50k, younger = 34k.')
          },

          { id: 'm4sd-a2', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectGarden,
              alt: q('Chu vi mảnh vườn hình chữ nhật bằng 116 m suy ra nửa chu vi dài cộng rộng bằng 58 m, dài hơn rộng 12 m, hỏi chiều rộng.', 'Garden perimeter 116 m gives half-perimeter a + b = 58 m, length is 12 m more than width, find width.')
            },
            prompt: q('Nối bài Biểu thức chứa chữ: giả sử vườn chữ nhật có chu vi 116 m (nên tổng dài + rộng là 58 m), dài hơn rộng 12 m. Bạt rộng 25 m có đủ che chiều rộng vườn không?', 'Connecting to Expressions: suppose a rectangular garden has perimeter 116 m (so length + width = 58 m), length 12 m more than width. Does a 25 m tarp cover its width?'),
            options: [
              { text: q('Đủ phủ kín, vì chiều rộng là 23 m', 'Covers it, as width is 23 m'), correct: true, feedback: q('Chính xác! Chiều rộng là số bé: (58 − 12) : 2 = 23 m. Vì 25 m > 23 m nên bạt đủ phủ kín.', 'Right! Width is smaller: (58 − 12) ÷ 2 = 23 m. Since 25 m > 23 m, the tarp covers it.') },
              { text: q('Không đủ, vì chiều rộng là 35 m', 'Too narrow, as width is 35 m'), feedback: q('35 m là chiều dài (số lớn). Chiều rộng bé hơn chiều dài 12 m, bằng 23 m.', '35 m is the length (bigger). Width is 12 m less than length, so 23 m.') },
              { text: q('Không đủ, vì chiều rộng là 52 m', 'Too narrow, as width is 52 m'), feedback: q('Con lấy luôn chu vi 116 m làm tổng nên ra (116 − 12) : 2 = 52 m. Phải dùng nửa chu vi 58 m.', 'You used the full perimeter 116 m as the sum. Use the half-perimeter 58 m instead.') },
              { text: q('Không đủ, vì chiều rộng là 46 m', 'Too narrow, as width is 46 m'), feedback: q('46 m mới là 58 − 12 (hai lần chiều rộng). Con cần chia 46 cho 2.', '46 m is 58 − 12 (twice the width). Divide 46 by 2 to get 23 m.') }
            ],
            explain: q('Nửa chu vi là tổng dài và rộng: 116 : 2 = 58 m. Chiều rộng = (58 − 12) : 2 = 23 m < 25 m nên bạt phủ đủ.', 'Half-perimeter is length + width = 58 m. Width = (58 − 12) ÷ 2 = 23 m < 25 m, so the tarp fits.')
          },

          { id: 'm4sd-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử hai lớp 4A và 4B góp tổng cộng 106 quyển vở tặng thư viện, lớp 4A góp nhiều hơn lớp 4B 12 quyển. Có hai cỡ thùng: thùng nhỏ đựng tối đa 50 quyển, thùng lớn đựng tối đa 65 quyển. Nên chọn phương án xếp riêng từng lớp nào cho gọn nhất?', 'Suppose Classes 4A and 4B donate 106 notebooks in all, with 4A donating 12 more than 4B. Small boxes hold up to 50 notebooks and large boxes hold up to 65. Which packing plan fits each class most neatly?'),
            options: [
              { text: q('4A thùng lớn (59), 4B thùng nhỏ (47)', '4A large box (59), 4B small box (47)'), correct: true, feedback: q('Chính xác! 4A góp (106 + 12) : 2 = 59 quyển (vượt 50 nên cần thùng lớn), 4B góp (106 − 12) : 2 = 47 quyển (vừa thùng nhỏ 50).', 'Right! 4A gave (106 + 12) ÷ 2 = 59 notebooks (over 50, needs a large box), and 4B gave (106 − 12) ÷ 2 = 47 (fits a small box).') },
              { text: q('Cả hai lớp đều thùng lớn (53 và 53)', 'Both classes need large boxes (53 each)'), feedback: q('53 là 106 : 2 khi hai lớp góp bằng nhau. Vì 4B ít hơn 4A 12 quyển nên 4B chỉ có 47 quyển, vừa gọn thùng nhỏ.', '53 is 106 ÷ 2 for equal shares. Since 4B gave 12 fewer than 4A, 4B has only 47 notebooks and fits a small box.') },
              { text: q('4A thùng nhỏ (47), 4B thùng lớn (59)', '4A small box (47), 4B large box (59)'), feedback: q('Đề cho lớp 4A góp nhiều hơn lớp 4B 12 quyển, nên 4A là số lớn (59 quyển, thùng lớn) còn 4B là số bé (47 quyển, thùng nhỏ).', 'Class 4A donated 12 more than 4B, so 4A has the bigger share (59, large box) and 4B has the smaller share (47, small box).') },
              { text: q('4A vừa khít thùng lớn (65), 4B nhỏ (41)', '4A fills a large box (65), 4B small (41)'), feedback: q('Con tính (106 : 2) + 12 = 65 nên hiệu hai lớp thành 24 quyển thay vì 12. Phải cộng 106 + 12 trước rồi mới chia 2.', 'You used (106 ÷ 2) + 12 = 65, making the gap 24 instead of 12. Add 106 + 12 first, then divide by 2.') }
            ],
            explain: q('Lớp 4A góp (106 + 12) : 2 = 59 quyển (cần thùng lớn 65), lớp 4B góp (106 − 12) : 2 = 47 quyển (vừa thùng nhỏ 50).', 'Class 4A donated (106 + 12) ÷ 2 = 59 notebooks (large box 65), and 4B donated (106 − 12) ÷ 2 = 47 (small box 50).')
          }
        ],
        mission: q(
          'Con đếm hai hộp bút hoặc hai chồng truyện ở nhà, tính tổng và hiệu của chúng, rồi nhờ bố mẹ che hai số gốc để con tự giải ngược lại bằng công thức nhé.',
          'Count two boxes of pens or two stacks of books at home, find their sum and difference, then ask a parent to hide the two counts while you solve back for them.'
        )
      },

      review: {
        cards: [
          { id: 'm4sd-r1',
            front: q('Biết tổng và hiệu, công thức tìm số bé là gì? Vì sao phải trừ hiệu rồi chia 2?', 'Given sum and difference, what is the formula for the smaller number? Why subtract first?'),
            back: q('Số bé = (Tổng − Hiệu) : 2. Bớt phần hơn của số lớn thì còn hai đoạn bằng nhau, mỗi đoạn là số bé.', 'Smaller = (Sum − Diff) ÷ 2. Removing the extra leaves two equal bars, each equal to the smaller number.'),
            figure: { svg: picC1Cut, alt: q('Bớt phần hơn 6 của thanh trên còn hai đoạn bằng nhau.', 'Removing the extra 6 leaves two equal bars.') } },
          { id: 'm4sd-r2',
            front: q('Biết tổng và hiệu, công thức tìm số lớn là gì?', 'Given sum and difference, what is the formula for the bigger number?'),
            back: q('Số lớn = (Tổng + Hiệu) : 2. Thêm phần thiếu vào số bé thì được hai lần số lớn, rồi chia 2.', 'Bigger = (Sum + Diff) ÷ 2. Adding the gap to the smaller gives twice the bigger, then divide by 2.') },
          { id: 'm4sd-r3',
            front: q('Vì sao nói “Số lớn = (Tổng : 2) + Hiệu” là sai?', 'Why is “Bigger = (Sum ÷ 2) + Difference” wrong?'),
            back: q('Vì lấy một nửa tổng cộng cả hiệu sẽ làm hiệu giữa hai số bị gấp đôi. Đúng phải cộng hiệu trước rồi chia 2.', 'Adding the whole difference to half the sum doubles the gap. Add the difference first, then divide by 2.') },
          { id: 'm4sd-r4',
            front: q('Hai thùng nước hơn nhau 12 lít. Muốn hai thùng bằng nhau thì đổ sang mấy lít? Vì sao?', 'Two tanks differ by 12 L. How many litres must move to make them equal? Why?'),
            back: q('Đổ 6 lít (một nửa hiệu). Vì thùng nhiều bớt 6 và thùng ít thêm 6, khoảng cách giảm đúng 12 lít về 0.', 'Move 6 L (half the difference). One loses 6 and the other gains 6, closing the 12 L gap to 0.'),
            figure: { svg: picC3Half, alt: q('Chia phần hơn 12 thành hai nửa 6 để chuyển một nửa sang.', 'Splitting 12 into two halves of 6 and moving one half.') } },
          { id: 'm4sd-r5',
            front: q('Khi đề cho chu vi hình chữ nhật và hiệu dài – rộng, ta lấy số nào làm Tổng?', 'When given a rectangle’s perimeter and length − width, what is the Sum?'),
            back: q('Lấy nửa chu vi (chu vi : 2) làm tổng chiều dài và chiều rộng, không dùng cả chu vi.', 'Use the half-perimeter (perimeter ÷ 2) as length + width, never the whole perimeter.') },
          { id: 'm4sd-r6',
            front: q('Làm sao tự kiểm tra nhanh hai số vừa tìm được có đúng không?', 'How do you quickly check your two answers?'),
            back: q('Cộng hai số xem có ra đúng Tổng, rồi lấy số lớn trừ số bé xem có ra đúng Hiệu không.', 'Add them to verify the Sum, then subtract smaller from bigger to verify the Difference.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
