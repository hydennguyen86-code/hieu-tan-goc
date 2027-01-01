/* m4-sum-difference — Biết tổng và hiệu, tìm hai số thế nào? (Toán 4, Chương trình GDPT 2018 lớp 4).
 * Every bar diagram and calculation uses KL.widgets['m4-sum-difference/two-bars'].model.
 * Visual-first YOUNG limits (grade 4): chain <= 14 words, text <= 20, callout <= 32, check <= 22, keyPoints <= 8. */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-sum-difference/two-bars'].model;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function T(x, y, vi, en, o) {
    o = o || {};
    var fs = o.size || 22, ef = Math.max(18, Math.round(fs * 0.85)), gap = Math.ceil(fs * 1.15);
    var a = o.anchor || 'middle', w = o.weight ? ' font-weight="' + o.weight + '"' : '', f = ' fill="' + (o.fill || INK) + '"';
    if (vi === en) return '<text x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + fs + '"' + w + f + '>' + KL.svg.esc(vi) + '</text>';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + fs + '"' + w + f + '>' + KL.svg.esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + a + '" font-size="' + ef + '"' + w + f + '>' + KL.svg.esc(en) + '</text></g>';
  }
  function num(x, y, s, size, fill, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(String(s)) + '</text>';
  }
  function tick(x, y, k) { k = k || 0.8; return '<path d="M' + x + ',' + y + ' l' + (12 * k).toFixed(1) + ',' + (14 * k).toFixed(1) + ' l' + (24 * k).toFixed(1) + ',-' + (30 * k).toFixed(1) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 0.8; var d = +(26 * k).toFixed(1); return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>'; }

  /* ---------- hook: a bouquet with its price tag, a banknote, a wallet (no answer 20 or 30 shown) ---------- */
  function flower(x, y, colour) {
    var s = '';
    for (var i = 0; i < 5; i++) s += '<circle cx="' + (x + 11 * Math.cos(i * 1.2566 - 1.5708)).toFixed(1) + '" cy="' + (y + 11 * Math.sin(i * 1.2566 - 1.5708)).toFixed(1) + '" r="8.5" fill="' + colour + '" stroke="#9d174d" stroke-width="1.5"/>';
    return s + '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>';
  }
  function line(x1, y1, x2, y2, colour, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + colour + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
  var picHook = card(
    line(60, 60, 98, 150, '#16a34a', 4) + line(100, 44, 100, 150, '#16a34a', 4) + line(140, 60, 102, 150, '#16a34a', 4) +
    '<path d="M46,96 L154,96 L112,176 L88,176 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="3" stroke-linejoin="round"/>' +
    flower(60, 60, '#f472b6') + flower(100, 40, '#fb7185') + flower(140, 60, '#f472b6') + flower(82, 80, '#fda4af') + flower(118, 80, '#fda4af') +
    line(100, 176, 100, 192, '#be185d', 3) +
    '<rect class="price-tag" x="26" y="192" width="148" height="62" rx="10" fill="#fff" stroke="#be185d" stroke-width="3"/>' +
    T(100, 218, '50 nghìn', '50 thousand', { weight: 800, fill: '#9d174d' }) +
    T(290, 32, 'Chị góp hơn', 'Older gives extra', { weight: 800, fill: BLUE }) +
    '<rect class="banknote" x="202" y="68" width="176" height="62" rx="6" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<circle cx="214" cy="80" r="5" fill="#86efac"/><circle cx="366" cy="80" r="5" fill="#86efac"/><circle cx="214" cy="118" r="5" fill="#86efac"/><circle cx="366" cy="118" r="5" fill="#86efac"/>' +
    T(290, 94, '+10 nghìn', '+10 thousand', { weight: 800, fill: GREEN }) +
    T(290, 158, 'Ví em có', 'Younger one has', { weight: 800, fill: ORANGE }) +
    '<path d="M214,204 L222,192 L350,192 L358,204 Z" fill="#fdba74" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect class="wallet" x="202" y="202" width="176" height="64" rx="12" fill="#ffedd5" stroke="#9a3412" stroke-width="3"/>' +
    '<rect x="358" y="222" width="30" height="24" rx="7" fill="#fdba74" stroke="#9a3412" stroke-width="3"/><circle cx="370" cy="234" r="4" fill="#9a3412"/>' +
    T(280, 228, '22 nghìn', '22 thousand', { weight: 800, fill: INK }),
    282
  );

  /* ---------- chain 1: bớt phần hơn, tìm số bé (34 và 6 -> 14 và 20) ---------- */
  var picC1Draw = M.diagramSvg(34, 6, {
    bigLabel: ['Hộp xanh', 'Blue box'], smallLabel: ['Hộp cam', 'Orange box'],
    mode: 'ask', footer: ['Tổng 34 · Hơn 6', 'Sum 34 · Diff 6'], footerFill: PURPLE, h: 236
  });
  var picC1Cut = M.diagramSvg(34, 6, {
    bigLabel: ['Hộp xanh', 'Blue box'], smallLabel: ['Hộp cam', 'Orange box'],
    mode: 'cut', footer: ['Bớt 6: còn 28', 'Take 6: 28 left'], footerFill: RED, h: 236
  });
  var picC1Half = card(
    '<rect class="bar-eq" data-value="14" x="40" y="30" width="144" height="44" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    num(112, 60, '14', 26, BLUE) +
    '<rect class="bar-eq" data-value="14" x="216" y="30" width="144" height="44" rx="8" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="3"/>' +
    num(288, 60, '14', 26, ORANGE) +
    num(200, 60, '=', 30, MUTED) +
    T(200, 116, '(34 − 6) : 2 = 14', '(34 − 6) ÷ 2 = 14', { size: 28, weight: 800, fill: GREEN }) +
    T(200, 186, 'Số bé = (Tổng − Hiệu) : 2', 'Smaller = (Sum − Diff) ÷ 2', { size: 22, weight: 800, fill: INK }),
    230
  );

  /* ---------- chain 2: thêm phần thiếu, tìm số lớn & thử lại (46 và 8 -> 27 và 19) ---------- */
  var picC2Add = M.diagramSvg(46, 8, {
    bigLabel: ['Bao to', 'Big bag'], smallLabel: ['Bao nhỏ', 'Small bag'],
    mode: 'add', footer: ['Thêm 8: thành 54', 'Add 8: makes 54'], footerFill: GREEN, h: 236
  });
  var picC2Big = card(
    '<rect class="bar-a" data-value="27" x="34" y="28" width="154" height="44" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    num(111, 58, '27 kg', 24, BLUE) +
    '<rect class="bar-a" data-value="27" x="212" y="28" width="154" height="44" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    num(289, 58, '27 kg', 24, GREEN) +
    T(200, 116, '(46 + 8) : 2 = 27', '(46 + 8) ÷ 2 = 27', { size: 28, weight: 800, fill: BLUE }) +
    T(200, 186, 'Số lớn = (Tổng + Hiệu) : 2', 'Bigger = (Sum + Diff) ÷ 2', { size: 22, weight: 800, fill: INK }),
    230
  );
  var picC2Check = card(
    '<rect x="26" y="20" width="348" height="60" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    num(170, 59, '27 + 19 = 46', 28, BLUE) + tick(320, 52) +
    '<rect x="26" y="96" width="348" height="60" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    num(170, 135, '27 − 19 = 8', 28, GREEN) + tick(320, 128) +
    T(200, 190, 'Đúng cả tổng lẫn hiệu', 'Both sum and diff match', { size: 22, weight: 800, fill: INK }),
    236
  );

  /* ---------- chain 3: chuyển nửa hiệu để hai bên bằng nhau (28 và 16, hiệu 12 -> chuyển 6 -> 22) ---------- */
  var picC3Start = M.diagramSvg(44, 12, {
    bigLabel: ['Chậu 1', 'Pot 1'], smallLabel: ['Chậu 2', 'Pot 2'],
    mode: 'show', footer: ['Hơn nhau 12 bông', 'Difference: 12'], footerFill: RED, h: 236
  });
  var picC3Half = M.diagramSvg(44, 12, {
    bigLabel: ['Chậu 1', 'Pot 1'], smallLabel: ['Chậu 2', 'Pot 2'],
    mode: 'transfer', footer: ['Chuyển nửa hiệu: 12 : 2 = 6', 'Move half: 12 ÷ 2 = 6'], footerFill: ORANGE, h: 236
  });
  var picC3Equal = card(
    '<rect class="bar-eq" data-value="22" x="48" y="30" width="136" height="44" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    num(116, 60, '22', 26, GREEN) +
    '<rect class="bar-eq" data-value="22" x="216" y="30" width="136" height="44" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    num(284, 60, '22', 26, GREEN) +
    num(200, 60, '=', 32, GREEN) +
    num(116, 122, '28 − 6 = 22', 24, INK) + num(284, 122, '16 + 6 = 22', 24, INK) +
    T(200, 172, 'Chỉ chuyển một nửa hiệu', 'Move only half the diff', { size: 22, weight: 800, fill: GREEN }),
    220
  );

  /* ---------- standalone why figure (1 of max 2): forgetting ÷ 2 gives a bar longer than the whole sum (34 and 6; 7 px = 1) ---------- */
  var picMythDiv2 = card(
    '<rect class="bar-a" data-value="34" x="24" y="20" width="238" height="38" rx="6" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    num(143, 47, '34', 22, PURPLE) + T(330, 40, 'Tổng', 'Sum', { size: 22, weight: 800, fill: PURPLE }) +
    '<rect class="bar-a" data-value="40" x="24" y="82" width="280" height="38" rx="6" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
    num(164, 109, '34 + 6 = 40', 22, RED) + cross(320, 90, 0.85) +
    T(200, 148, 'Quên chia 2: dài hơn cả tổng', 'No ÷ 2: longer than the sum', { size: 22, weight: 800, fill: RED }) +
    '<rect x="24" y="190" width="352" height="66" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(180, 218, '(34 + 6) : 2 = 20', '(34 + 6) ÷ 2 = 20', { size: 22, weight: 800, fill: GREEN }) + tick(338, 224, 0.8),
    270
  );

  /* ---------- apply connect figure (m4sd-a2): the garden, sides drawn 35 : 23 (no 58 m given!) ---------- */
  function sprout(x, y) {
    return '<path d="M' + x + ',' + y + ' v-14 M' + x + ',' + (y - 6) + ' q-10,-2 -11,-12 q10,0 11,12 M' + x + ',' + (y - 6) + ' q10,-2 11,-12 q-10,0 -11,12" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2" stroke-linejoin="round"/>';
  }
  var picConnectGarden = card((function () {
    var s = '<rect class="garden" x="90" y="42" width="186" height="122" fill="#dcfce7" stroke="#92400e" stroke-width="5" stroke-linejoin="round"/>';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 6; c++) s += sprout(113 + 28 * c, 78 + 35 * r);
    return s + num(183, 32, 'a', 24, BLUE) + num(330, 111, 'b = ?', 24, ORANGE) +
      T(200, 196, 'Chu vi 116 m', 'Perimeter 116 m', { size: 22, weight: 800, fill: '#92400e' }) +
      T(200, 252, 'Dài hơn rộng 12 m', 'Length − width = 12 m', { size: 22, weight: 800, fill: INK });
  })(), 292);

  /* ---------- summary map: unique vertical 4-step flow (viewBox 400 x 736) ---------- */
  var figMap = (function () {
    var H = 736, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="44" y="12" width="312" height="64" rx="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="3.5"/>';
    s += T(200, 38, 'Tìm hai số: Tổng & Hiệu', 'Sum & Difference', { size: 22, weight: 800, fill: PURPLE });

    // Step 1
    s += '<rect x="16" y="92" width="368" height="122" rx="16" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(200, 120, '1. Vẽ sơ đồ đoạn thẳng', '1. Draw two bars', { size: 22, weight: 800, fill: BLUE });
    s += '<rect x="40" y="158" width="210" height="20" rx="5" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<rect x="40" y="184" width="144" height="20" rx="5" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<rect x="184" y="184" width="66" height="20" rx="5" fill="none" stroke="' + RED + '" stroke-width="2" stroke-dasharray="5 3"/>';
    s += T(318, 174, 'Hiệu', 'Diff', { size: 22, weight: 800, fill: RED });

    s += arrow(200, 218, 200, 244, MUTED, 4);

    // Step 2: two formulas
    s += '<rect x="16" y="248" width="368" height="174" rx="16" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(200, 276, '2. Làm bằng nhau rồi chia 2', '2. Make equal, then ÷ 2', { size: 22, weight: 800, fill: GREEN });
    s += T(200, 332, 'Số bé = (Tổng − Hiệu) : 2', 'Small = (Sum − Diff) ÷ 2', { size: 22, weight: 800, fill: ORANGE });
    s += T(200, 388, 'Số lớn = (Tổng + Hiệu) : 2', 'Big = (Sum + Diff) ÷ 2', { size: 22, weight: 800, fill: BLUE });

    s += arrow(200, 426, 200, 452, MUTED, 4);

    // Step 3: transfer half diff
    s += '<rect x="16" y="456" width="368" height="118" rx="16" fill="#fff" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += T(200, 486, '3. Bằng nhau: chuyển nửa hiệu', '3. Move half diff to balance', { size: 22, weight: 800, fill: ORANGE });
    s += T(200, 540, 'Lượng chuyển = Hiệu : 2', 'Transfer = Diff ÷ 2', { size: 22, weight: 800, fill: INK });

    s += arrow(200, 578, 200, 604, MUTED, 4);

    // Step 4: check strip
    s += '<rect x="16" y="608" width="368" height="114" rx="16" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(200, 636, '4. Thử lại kết quả', '4. Check both answers', { size: 22, weight: 800, fill: GREEN });
    s += T(200, 684, 'Cộng ra Tổng · Trừ ra Hiệu', 'Add → Sum · Subtract → Diff', { size: 22, weight: 700, fill: INK });

    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-sum-difference',
    version: 2,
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
          'Hai chị em góp chung 50 nghìn đồng mua bó hoa tặng mẹ, chị góp hơn em 10 nghìn đồng. Trong ví em đang có sẵn 22 nghìn đồng.',
          'Two sisters pool 50 thousand dong to buy flowers for Mum, and the older sister gives 10 thousand more. The younger sister has 22 thousand dong in her wallet.'
        ),
        figure: {
          svg: picHook,
          alt: q('Bó hoa gắn nhãn giá 50 nghìn đồng. Tờ tiền ghi chị góp hơn em 10 nghìn đồng. Ví của em có 22 nghìn đồng.', 'A bouquet with a price tag of 50 thousand dong. A banknote shows the older sister gives 10 thousand more. The younger sister’s wallet holds 22 thousand.')
        },
        prompt: q('Theo con, em có đủ tiền góp phần mình không?', 'Does the younger sister have enough money for her share?'),
        options: [
          { text: q('Thiếu, em góp 25 nghìn', 'Short, she pays 25k') },
          { text: q('Đủ, em góp 20 nghìn', 'Enough, she pays 20k') },
          { text: q('Thiếu, em góp 30 nghìn', 'Short, she pays 30k') }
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
            { svg: picC1Draw, alt: q('Sơ đồ hai hộp bút: tổng 34 chiếc, hộp xanh hơn hộp cam 6 chiếc.', 'Bar diagram of two pencil boxes: sum 34, blue has 6 more than orange.'),
              text: q('Hai hộp có 34 bút, hộp xanh hơn hộp cam 6 bút.', 'Two boxes hold 34 pens, blue has 6 more than orange.') },
            { svg: picC1Cut, alt: q('Bớt đi phần hơn 6 chiếc trên thanh hộp xanh, phần còn lại tổng bằng 28.', 'Removing the extra 6 from the blue bar leaves two equal parts totalling 28.'),
              text: q('Bớt 6 bút phần hơn, hai hộp bằng nhau và còn 28 bút.', 'Take away the extra 6: both boxes match, totalling 28.') },
            { svg: picC1Half, alt: q('Chia đôi 28 được 14 mỗi hộp: (34 trừ 6) chia 2 bằng 14.', 'Splitting 28 in half gives 14 each: (34 minus 6) divided by 2 equals 14.'),
              text: q('Chia đôi 28 được 14. **Số bé = (Tổng − Hiệu) : 2**.', 'Halve 28 for 14. **Smaller = (Sum − Diff) ÷ 2**.') }
          ] },
          { type: 'check', question: {
            id: 'm4sd-c1', type: 'mcq',
            prompt: q('Hai tổ gom 48 quyển truyện, tổ Một hơn tổ Hai 14 quyển. Tổ Hai gom bao nhiêu quyển?', 'Two teams collect 48 storybooks and Team 1 has 14 more than Team 2. How many did Team 2 collect?'),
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
              text: q('Tổng 46 kg, hiệu 8 kg. Thêm 8 thành 54 kg.', 'Sum is 46 kg, diff 8 kg. Add 8 to make 54 kg.') },
            { svg: picC2Big, alt: q('Hai đoạn cùng bằng 27 kg: (46 cộng 8) chia 2 bằng 27.', 'Two equal bars of 27 kg: (46 plus 8) divided by 2 equals 27.'),
              text: q('Chia đôi 54 được 27. **Số lớn = (Tổng + Hiệu) : 2**.', 'Halve 54 for 27. **Bigger = (Sum + Diff) ÷ 2**.') },
            { svg: picC2Check, alt: q('Thử lại: 27 cộng 19 bằng 46 và 27 trừ 19 bằng 8.', 'Check: 27 plus 19 equals 46 and 27 minus 19 equals 8.'),
              text: q('Thử lại: 27 + 19 = 46 và 27 − 19 = 8.', 'Check: 27 + 19 = 46 and 27 − 19 = 8.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Số lớn bằng tổng cộng hiệu.”** Sai rồi! Tổng cộng hiệu là **hai lần** số lớn, nên lớn hơn cả tổng. Con luôn phải chia cho 2.', '**“Bigger equals sum plus difference.”** Wrong! Sum plus difference is **twice** the bigger number, even larger than the sum. Always divide by 2.') },
          { type: 'figure', svg: picMythDiv2, alt: q('Thanh tổng ghi 34. Thanh 34 cộng 6 bằng 40 quên chia 2, dài hơn cả thanh tổng nên bị gạch. Cách đúng: cộng xong rồi chia 2, được 20.', 'The sum bar shows 34. The bar 34 plus 6 equals 40, not divided by 2, is longer than the sum, so it is crossed out. The right way: add, then divide by 2, which gives 20.') },
          { type: 'chain', title: q('Muốn hai phần bằng nhau: chuyển nửa hiệu', 'To make two parts equal: move half the difference'), items: [
            { svg: picC3Start, alt: q('Hai chậu hoa có 28 và 16 bông, chậu 1 nhiều hơn chậu 2 là 12 bông.', 'Two flower pots have 28 and 16 flowers, 12 apart.'),
              text: q('Hai chậu có 28 và 16 bông (hơn nhau 12 bông).', 'Two pots have 28 and 16 flowers (12 apart).') },
            { svg: picC3Half, alt: q('Chia phần hơn 12 bông làm hai nửa, mỗi nửa 6 bông, rồi chuyển một nửa xuống chậu 2.', 'Split the extra 12 flowers into two halves of 6, and move one half to Pot 2.'),
              text: q('Chia phần hơn 12 làm đôi, chuyển 6 bông sang chậu 2.', 'Split the extra 12 in half, move 6 flowers to Pot 2.') },
            { svg: picC3Equal, alt: q('Sau khi chuyển 6 bông, cả hai chậu đều có 22 bông bằng nhau.', 'After moving 6 flowers, both pots hold 22 flowers equally.'),
              text: q('Chậu 1 bớt 6, chậu 2 thêm 6: cùng có 22 bông.', 'Pot 1 loses 6, Pot 2 gains 6: both have 22 flowers.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Muốn hai thùng bằng nhau thì đổ đúng bằng hiệu.”** Không phải! Đổ cả hiệu làm thùng kia ngược lại nhiều hơn đúng bằng hiệu.', '**“Pour the full difference to make two tanks equal.”** No! Pouring the full difference flips which tank is fuller by the same amount.') },
          { type: 'check', question: {
            id: 'm4sd-c2', type: 'mcq',
            prompt: q('Bể A 45 lít, bể B 31 lít. Đổ mấy lít từ A sang B cho bằng nhau?', 'Tank A holds 45 L and Tank B holds 31 L. How many litres move from A to B to match?'),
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
          { lesson: 'm4-expressions', note: q('Bài này dùng lại công thức chu vi P = (a + b) × 2.', 'This lesson reuses the perimeter rule P = (a + b) × 2.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm4sd-p1', type: 'mcq', kind: 'explain',
            prompt: q('Lớp 4A có 35 bạn, nữ nhiều hơn nam 9 bạn. Con thử lại từng cặp số: cặp nào đúng cả hai điều?', 'Class 4A has 35 students, with 9 more girls than boys. Test each pair: which fits both facts?'),
            options: [
              { text: q('13 nam và 22 nữ', '13 boys, 22 girls'), correct: true, feedback: q('Đúng rồi. 13 + 22 = 35 và 22 − 13 = 9.', 'Yes. 13 + 22 = 35 and 22 − 13 = 9.') },
              { text: q('22 nam và 13 nữ', '22 boys, 13 girls'), feedback: q('Tổng và hiệu đều khớp, nhưng đề nói bạn nào nhiều hơn?', 'The sum and difference fit, but who does the problem say there are more of?') },
              { text: q('12 nam và 21 nữ', '12 boys, 21 girls'), feedback: q('Hiệu là 9, nhưng con cộng lại xem có đủ 35 bạn không.', 'The difference is 9, but add them: do you get 35?') },
              { text: q('15 nam và 20 nữ', '15 boys, 20 girls'), feedback: q('Tổng là 35, nhưng con trừ xem nữ hơn nam mấy bạn.', 'The sum is 35, but subtract: how many more girls are there?') }
            ],
            explain: q('Phải thử cả hai điều. Chỉ 13 nam và 22 nữ có tổng 35 và nữ hơn nam 9 bạn.', 'Test both facts. Only 13 boys and 22 girls add to 35 with 9 more girls.')
          },

          { id: 'm4sd-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Hai thùng sơn có 52 lít, đỏ hơn trắng 10 lít. An tính đỏ 36 lít, trắng 16 lít. Thử lại thấy sai ở đâu?', 'Two paint tins hold 52 L, red 10 L more than white. An gets red 36 L, white 16 L. What does checking show?'),
            options: [
              { text: q('Hiệu là 20 lít, không phải 10', 'Difference is 20 L, not 10'), correct: true, feedback: q('Đúng rồi. An lấy 52 : 2 rồi cộng cả 10 lít, nên phần hơn bị gấp đôi.', 'Yes. An did 52 ÷ 2 and then added all 10 L, so the gap doubled.') },
              { text: q('Tổng là 62 lít, không phải 52', 'The sum is 62 L, not 52'), feedback: q('Con cộng lại 36 + 16 nhé.', 'Add 36 + 16 again.') },
              { text: q('Không sai, cả hai đều khớp', 'Nothing, both facts fit'), feedback: q('Tổng khớp rồi. Con trừ thêm 36 − 16 xem sao.', 'The sum fits. Now subtract 36 − 16.') }
            ],
            explain: q('36 + 16 = 52 nhưng 36 − 16 = 20. Đúng phải là: đỏ (52 + 10) : 2 = 31 lít, trắng 21 lít.', '36 + 16 = 52 but 36 − 16 = 20. The right answer: red (52 + 10) ÷ 2 = 31 L, white 21 L.')
          },

          { id: 'm4sd-p3', type: 'classify', kind: 'explain',
            prompt: q('Xếp 6 bài toán vào đúng nhóm: giải bằng **Tổng – hiệu** hay dạng **Hai bước khác**.', 'Sort these 6 problems into **Sum & Difference** or **Other two-step**.'),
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
            prompt: q('Hai kệ có 74 quyển, kệ trên hơn kệ dưới 16 quyển. Thêm 6 quyển vào mỗi kệ thì kệ trên hơn bao nhiêu quyển?', 'Two shelves hold 74 books, with 16 more on top. Add 6 books to each shelf. How many more are on top now?'),
            options: [
              { text: q('16 quyển', '16 books'), correct: true, feedback: q('Hay lắm! Cả hai kệ cùng tăng 6 quyển nên phần hơn giữa hai kệ không đổi, vẫn là 16 quyển.', 'Great! Both shelves grow by 6 books, so the gap between them stays unchanged at 16 books.') },
              { text: q('22 quyển', '22 books'), feedback: q('Hiệu chỉ tăng 6 nếu chỉ thêm vào kệ trên. Ở đây cả hai kệ đều được thêm 6 quyển.', 'The gap would grow by 6 only if top alone got 6 more. Here both shelves gain 6.') },
              { text: q('28 quyển', '28 books'), feedback: q('12 là phần tăng của tổng hai kệ (6 + 6), còn hiệu giữa hai kệ có thay đổi khi cùng thêm 6 không?', '12 is how much the sum rises (6 + 6), but does the difference change when both shelves get 6 more?') }
            ],
            explain: q('Cùng thêm một số như nhau vào cả hai số thì hiệu không đổi: (45 + 6) − (29 + 6) = 16 quyển.', 'Adding the same amount to both numbers keeps the difference unchanged: (45 + 6) − (29 + 6) = 16 books.')
          },

          { id: 'm4sd-p5', type: 'numeric', kind: 'compute',
            prompt: q('Hai thùng nước có tổng 68 lít, thùng xanh hơn thùng vàng 18 lít. Thùng xanh có bao nhiêu lít?', 'Two tanks hold 68 L total, and the blue tank has 18 L more than the yellow one. How many litres are in the blue tank?'),
            answer: 43, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 86, feedback: q('86 là 68 + 18, con quên chia cho 2! Một thùng không thể nhiều hơn tổng 68 lít.', '86 is 68 + 18 — you forgot to divide by 2! One tank cannot exceed the 68 L total.') },
              { value: 25, feedback: q('25 lít là thùng vàng (số bé). Đề hỏi thùng xanh là thùng nhiều nước hơn.', '25 L is the yellow tank (the smaller one). The question asks for the fuller blue tank.') },
              { value: 52, feedback: q('Con lấy (68 : 2) + 18 = 52 rồi. Phải cộng tổng và hiệu trước rồi mới chia 2: (68 + 18) : 2.', 'You did (68 ÷ 2) + 18 = 52. Add sum and difference first, then divide by 2: (68 + 18) ÷ 2.') }
            ],
            wrongFeedback: q('Thùng xanh là số lớn: lấy (tổng + hiệu) : 2, rồi thử lại bằng cộng và trừ.', 'Blue is the bigger number: compute (sum + difference) ÷ 2, then check.'),
            explain: q('Thùng xanh có (68 + 18) : 2 = 86 : 2 = 43 lít. Thử lại: 43 + 25 = 68 và 43 − 25 = 18.', 'Blue has (68 + 18) ÷ 2 = 43 L. Check: 43 + 25 = 68 and 43 − 25 = 18.')
          }
        ]
      },

      apply: {
        intro: q('Bài toán tổng và hiệu giúp con tính tiền góp chung, đo kích thước mảnh vườn và chia đều đồ dùng.', 'Sum and difference problems help you split shared costs, find garden dimensions, and balance supplies.'),
        questions: [
          { id: 'm4sd-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Hai anh em có 84 nghìn đồng. Nếu anh cho em 8 nghìn đồng thì tiền hai người bằng nhau. Lúc đầu mỗi người có bao nhiêu?', 'Two brothers have 84 thousand dong in all. If the older gives the younger 8 thousand dong, they match. How much did each have at first?'),
            options: [
              { text: q('Anh 50 nghìn, em 34 nghìn', 'Older 50k, younger 34k'), correct: true, feedback: q('Chính xác! Anh cho em 8 nghìn thì bằng nhau nên hiệu là 2 × 8 = 16 nghìn. Anh có (84 + 16) : 2 = 50 nghìn, em có 34 nghìn.', 'Right! Giving 8k makes them equal, so the difference is 2 × 8 = 16k. Older has (84 + 16) ÷ 2 = 50k, younger has 34k.') },
              { text: q('Anh 46 nghìn, em 38 nghìn', 'Older 46k, younger 38k'), feedback: q('Con tính (84 + 8) : 2 = 46 vì quên hiệu là 2 × 8 = 16. Thử lại: 46 − 8 = 38 còn 38 + 8 = 46, vẫn chưa bằng nhau!', 'You computed (84 + 8) ÷ 2 = 46, forgetting the difference is 2 × 8 = 16. Check: 46 − 8 = 38 while 38 + 8 = 46, unequal!') },
              { text: q('Anh 58 nghìn, em 26 nghìn', 'Older 58k, younger 26k'), feedback: q('Con lấy (84 : 2) + 16 = 58 nên hiệu bị gấp đôi thành 32 nghìn. Phải cộng 84 + 16 trước rồi mới chia 2.', 'You did (84 ÷ 2) + 16 = 58, doubling the gap to 32k. Add 84 + 16 first, then divide by 2.') },
              { text: q('Anh 42 nghìn, em 42 nghìn', 'Older 42k, younger 42k'), feedback: q('42 nghìn là số tiền mỗi người sau khi cho nhau. Con tính lại số tiền lúc đầu của anh và em nhé.', '42 thousand is what each has after the gift. Work backwards to find how much each started with.') }
            ],
            explain: q('Vì anh cho em 8 nghìn thì bằng nhau nên hiệu lúc đầu là 2 × 8 = 16 nghìn. Anh có (84 + 16) : 2 = 50 nghìn, em có 34 nghìn.', 'Since giving 8k makes them equal, the starting difference is 2 × 8 = 16k. Older = (84 + 16) ÷ 2 = 50k, younger = 34k.')
          },

          { id: 'm4sd-a2', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectGarden,
              alt: q('Mảnh vườn hình chữ nhật có chu vi 116 m, chiều dài a, chiều rộng b chưa biết, dài hơn rộng 12 m.', 'Rectangular garden with perimeter 116 m, length a, unknown width b, length 12 m more than width.')
            },
            prompt: q('Vườn hình chữ nhật có chu vi 116 m, chiều dài hơn chiều rộng 12 m. Chiều rộng mảnh vườn là bao nhiêu?', 'A rectangular garden has perimeter 116 m, with length 12 m more than width. What is its width?'),
            options: [
              { text: q('23 m', '23 m'), correct: true, feedback: q('Chính xác! Nửa chu vi là 116 : 2 = 58 m, nên chiều rộng là (58 − 12) : 2 = 23 m.', 'Right! Half-perimeter is 116 ÷ 2 = 58 m, so width is (58 − 12) ÷ 2 = 23 m.') },
              { text: q('35 m', '35 m'), feedback: q('35 m là chiều dài (số lớn). Chiều rộng bé hơn chiều dài 12 m, con trừ lại nhé.', '35 m is the length (the larger number). The width is 12 m less than the length, so subtract 12.') },
              { text: q('52 m', '52 m'), feedback: q('Con lấy luôn chu vi 116 m làm tổng nên ra (116 − 12) : 2 = 52 m. Phải dùng nửa chu vi 58 m.', 'You used the full perimeter 116 m as the sum. Use the half-perimeter 58 m instead.') },
              { text: q('46 m', '46 m'), feedback: q('46 m mới là 58 − 12 (hai lần chiều rộng). Con cần chia 46 cho 2.', '46 m is 58 − 12 (twice the width). Divide 46 by 2 to get 23 m.') }
            ],
            explain: q('Nửa chu vi là tổng dài và rộng: 116 : 2 = 58 m. Chiều rộng = (58 − 12) : 2 = 23 m.', 'Half-perimeter is length + width = 58 m. Width = (58 − 12) ÷ 2 = 23 m.')
          },

          { id: 'm4sd-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Hai lớp góp 106 quyển vở, 4A hơn 4B 12 quyển. Mỗi lớp xếp riêng, một thùng chứa 50 quyển. Lớp nào cần 2 thùng?', 'Two classes give 106 notebooks, 4A 12 more than 4B. They pack separately, 50 to a box. Which class needs 2 boxes?'),
            options: [
              { text: q('Chỉ lớp 4A', 'Only 4A'), correct: true, feedback: q('Đúng rồi. 4A có 59 quyển, 4B có 47 quyển.', 'Yes. 4A has 59 and 4B has 47.') },
              { text: q('Cả hai lớp', 'Both classes'), feedback: q('Con tính số vở của 4B rồi so với 50.', 'Work out 4B’s notebooks and compare with 50.') },
              { text: q('Không lớp nào', 'Neither class'), feedback: q('Con tính số vở của 4A rồi so với 50.', 'Work out 4A’s notebooks and compare with 50.') },
              { text: q('Chỉ lớp 4B', 'Only 4B'), feedback: q('Con đọc lại đề xem lớp nào góp nhiều hơn.', 'Read again: which class gave more?') }
            ],
            explain: q('4A: (106 + 12) : 2 = 59 quyển, hơn 50 nên cần 2 thùng. 4B: 59 − 12 = 47 quyển, 1 thùng là đủ.', '4A: (106 + 12) ÷ 2 = 59, over 50, so 2 boxes. 4B: 59 − 12 = 47, so 1 box is enough.')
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
