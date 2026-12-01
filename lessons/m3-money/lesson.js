/* [new-n1] m3-money - Tiền Việt Nam (lớp 3, phạm vi đến 100 000 đồng). Original text and figures.
 * Notes in figures are plain coloured rectangles with a big number: NOT copies of real banknotes. Prices are illustrative. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PURPLE = '#7c3aed', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d';
  var LOOK = {
    1000: { f: '#b9a0c4', s: '#5b3f6b', t: '#2e1a3a' }, 2000: { f: '#a9bbb0', s: '#3f5a4b', t: '#1b2c23' },
    5000: { f: '#2f5fb0', s: '#1a3a75', t: '#ffffff' }, 10000: { f: '#c9ae4a', s: '#7a621a', t: '#3a2f08' },
    20000: { f: '#5bbbe0', s: '#1f6f93', t: '#0b2f40' }, 50000: { f: '#e58aab', s: '#a03860', t: '#4a0f26' },
    100000: { f: '#6fb36f', s: '#2f6a2f', t: '#0f2e0f' }
  };
  function sp(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 14) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  /* a note: w x w/2 rectangle, inner frame, big number */
  function bill(x, y, w, den) {
    var l = LOOK[den], h = w / 2, size = Math.round(w * (sp(den).length > 6 ? 0.19 : 0.22));
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + l.f + '" stroke="' + l.s + '" stroke-width="3"/>' +
      '<rect x="' + (x + w * 0.07) + '" y="' + (y + h * 0.14) + '" width="' + (w * 0.86) + '" height="' + (h * 0.72) + '" rx="4" fill="none" stroke="' + l.t + '" stroke-width="1.5" opacity="0.45"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h * 0.65) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + l.t + '">' + sp(den) + '</text>';
  }

  /* hook: 5 notes of 1 000 vs one note of 50 000 */
  var figHook = (function () {
    var s = '<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="270" fill="#f8fafc"/>', i;
    for (i = 0; i < 5; i++) s += bill(24 + (i % 3) * 98, 46 + Math.floor(i / 3) * 62, 92, 1000);
    s += T(166, 202, 'Nam: 5 tờ', 'Nam: 5 notes', { size: 20, weight: 800, fill: INK });
    s += bill(380, 60, 220, 50000);
    s += T(490, 202, 'Mai: 1 tờ', 'Mai: 1 note', { size: 20, weight: 800, fill: INK });
    s += T(320, 252, 'Tờ nhiều hơn có phải là tiền nhiều hơn?', 'More notes: does it mean more money?', { size: 16, weight: 700, fill: MUTED });
    return s + '</svg>';
  })();

  /* the seven notes */
  var figDenoms = (function () {
    var names = { 1000: ['một nghìn', 'one thousand'], 2000: ['hai nghìn', 'two thousand'], 5000: ['năm nghìn', 'five thousand'], 10000: ['mười nghìn', 'ten thousand'],
      20000: ['hai mươi nghìn', 'twenty thousand'], 50000: ['năm mươi nghìn', 'fifty thousand'], 100000: ['một trăm nghìn', 'one hundred thousand'] };
    var s = '<svg viewBox="0 0 760 310" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="310" fill="#f8fafc"/>';
    [1000, 2000, 5000, 10000].forEach(function (d, i) { var x = 50 + i * 170; s += bill(x, 14, 150, d) + T(x + 75, 118, names[d][0], names[d][1], { size: 15, weight: 700, fill: INK }); });
    [20000, 50000, 100000].forEach(function (d, i) { var x = 135 + i * 170; s += bill(x, 166, 150, d) + T(x + 75, 270, names[d][0], names[d][1], { size: 15, weight: 700, fill: INK }); });
    return s + '</svg>';
  })();

  /* 50 000 given for 27 000 -> change 23 000 */
  var figChange = (function () {
    var s = '<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="300" fill="#f8fafc"/>';
    s += box(20, 34, 190, 96, '#fef3c7', '#b45309') + T(115, 66, 'Giá món hàng', 'Price of the item', { size: 16, weight: 700, fill: INK }) + '<text x="115" y="112" text-anchor="middle" font-size="30" font-weight="800" fill="#7c2d12">27 000</text>';
    s += bill(240, 44, 150, 50000) + T(315, 148, 'Con đưa', 'You give', { size: 16, weight: 800, fill: INK });
    s += '<text x="412" y="94" text-anchor="middle" font-size="40" font-weight="800" fill="' + MUTED + '">→</text>';
    s += bill(440, 44, 100, 20000) + bill(550, 44, 100, 2000) + bill(660, 44, 80, 1000);
    s += T(590, 148, 'Tiền thối: 20 000 + 2 000 + 1 000', 'Change: 20,000 + 2,000 + 1,000', { size: 16, weight: 800, fill: PURPLE });
    s += box(40, 186, 320, 86, '#ffffff', MUTED) + T(200, 218, 'Tiền thối = đã đưa − giá', 'Change = given − price', { size: 16, weight: 700, fill: INK }) + '<text x="200" y="258" text-anchor="middle" font-size="24" font-weight="800" fill="' + PURPLE + '">50 000 − 27 000 = 23 000</text>';
    s += box(400, 186, 320, 86, '#ffffff', MUTED) + T(560, 218, 'Kiểm tra bằng phép cộng', 'Check by adding', { size: 16, weight: 700, fill: INK }) + '<text x="560" y="258" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">27 000 + 23 000 = 50 000</text>';
    return s + '</svg>';
  })();

  /* summary map */
  var figMap = '<svg viewBox="0 0 760 520" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="520" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,225 L140,170"/><path d="M380,225 L620,170"/><path d="M380,295 L140,350"/><path d="M380,295 L620,350"/></g>' +
    box(250, 210, 260, 100, '#ede9fe', PURPLE) + T(380, 252, 'TIỀN VIỆT NAM', 'VIETNAMESE MONEY', { size: 22, weight: 800, fill: '#4c1d95' }) +
    box(20, 20, 240, 150, '#ffffff', MUTED) + T(140, 52, 'ĐỌC SỐ TRÊN TỜ', 'READ THE NUMBER', { size: 18, weight: 800, fill: INK }) + T(140, 100, 'không đếm số tờ', 'do not count notes', { size: 14.5, fill: INK }) + T(140, 142, '1 tờ 50 000 > 5 tờ 1 000', '1 × 50,000 > 5 × 1,000', { size: 14, weight: 700, fill: PURPLE }) +
    box(500, 20, 240, 150, '#ffffff', MUTED) + T(620, 52, 'ĐỔI TIỀN', 'EXCHANGE', { size: 18, weight: 800, fill: INK }) + T(620, 100, '1 tờ 10 000', '1 note of 10,000', { size: 15, fill: INK }) + T(620, 142, '= 10 tờ 1 000', '= 10 notes of 1,000', { size: 16, weight: 700, fill: PURPLE }) +
    box(20, 350, 240, 150, '#ffffff', MUTED) + T(140, 382, 'TRẢ ĐÚNG GIÁ', 'PAY THE PRICE', { size: 18, weight: 800, fill: INK }) + T(140, 430, 'có nhiều cách', 'many ways', { size: 14.5, fill: INK }) + T(140, 472, 'ít tờ: tờ to trước', 'fewest: big notes first', { size: 14.5, weight: 700, fill: PURPLE }) +
    box(500, 350, 240, 150, '#dcfce7', GREEN) + T(620, 382, 'TIỀN THỐI', 'CHANGE', { size: 18, weight: 800, fill: '#14532d' }) + T(620, 430, 'đã đưa − giá', 'given − price', { size: 16, weight: 800, fill: INK }) + T(620, 472, '50 000 − 27 000 = 23 000', '50,000 − 27,000 = 23,000', { size: 13, weight: 700, fill: INK }) +
    '</svg>';

  function q(s, en) { return { vi: s, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-money',
    version: 1,
    minutes: 20,
    summary: q('Một tờ 50 000 đồng nhiều tiền hơn năm tờ 1 000 đồng. Con học đọc tiền, trả đúng giá và tính tiền thối.', 'One 50,000 dong note is worth more than five 1,000 dong notes. Learn to read money, pay the price and work out change.'),

    terms: [
      { vi: 'đồng', en: 'dong (VND)', note: q('đơn vị tiền của Việt Nam', 'the money of Vietnam') },
      { vi: 'tờ tiền', en: 'banknote' },
      { vi: 'mệnh giá', en: 'denomination', note: q('số ghi trên tờ tiền, cho biết tờ ấy đáng bao nhiêu', 'the number on a note: how much it is worth') },
      { vi: 'nghìn', en: 'thousand', note: q('1 nghìn = 1 000', '1 thousand = 1,000') },
      { vi: 'giá', en: 'price' },
      { vi: 'trả đúng giá', en: 'pay the exact price' },
      { vi: 'tiền thối (tiền trả lại)', en: 'change', note: q('tiền người bán trả lại khi con đưa nhiều hơn giá', 'money the seller gives back when you pay more than the price') },
      { vi: 'đổi tiền', en: 'exchange money', note: q('đổi một tờ lấy nhiều tờ nhỏ cùng giá trị', 'swap one note for smaller notes of the same value') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Nhận biết tiền Việt Nam', en: 'Recognising Vietnamese banknotes' },
        url: 'https://www.youtube.com/watch?v=JIMdn9a90j8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Đổi tiền và tính với đơn vị đồng', en: 'Exchanging banknotes and calculating in dong' },
        url: 'https://www.youtube.com/watch?v=APH92ww1D6s' },
      { kind: 'video', lang: 'en', source: 'Math Mammoth', verified: '2026-11-30',
        title: { vi: 'Tính tiền trả lại', en: 'Making change' },
        url: 'https://www.youtube.com/watch?v=zWcCTA1bqGo' }
    ],

    steps: {
      hook: {
        scenario: q('Nam có 5 tờ 1 000 đồng. Mai chỉ có 1 tờ 50 000 đồng.', 'Nam has 5 notes of 1,000 dong. Mai has just 1 note of 50,000 dong.'),
        figure: { svg: figHook,
          alt: q('Bên trái 5 tờ tiền 1 000 đồng của Nam. Bên phải 1 tờ 50 000 đồng của Mai.', 'On the left, Nam\'s five 1,000 dong notes. On the right, Mai\'s single 50,000 dong note.') },
        prompt: q('Ai có nhiều tiền hơn?', 'Who has more money?'),
        options: [
          { text: q('Nam, vì bạn có nhiều tờ hơn', 'Nam, because he has more notes') },
          { text: q('Mai, dù chỉ có một tờ', 'Mai, even with only one note') },
          { text: q('Hai bạn có bằng nhau', 'They have the same') }
        ],
        answer: 1,
        reveal: q('Mai có nhiều tiền hơn. 5 tờ 1 000 chỉ là 5 000 đồng. Tờ 50 000 gấp 10 lần như thế. Muốn biết có nhiều hay ít tiền, con hãy đọc số ghi trên tờ tiền, đừng đếm số tờ.', 'Mai has more. Five 1,000 notes make only 5,000 dong. The 50,000 note is 10 times as much. To know how much money there is, read the NUMBER on each note. Do not count the notes.')
      },

      explore: {
        intro: q('Đây là quầy hàng của con. Con bấm các tờ tiền trong ví để trả. Có hai chế độ là **Quầy hàng** và **Đổi tiền**. Giá ở đây chỉ là ví dụ.', 'This is your own shop counter. Tap notes in your wallet to pay. There are two views: **Shop** and **Exchange**. The prices are only examples.'),
        widget: 'm3-money/shop',
        tasks: [
          { id: 'fewest', auto: true, text: q('Chọn “Hộp bút màu” (35 000 đồng). Trả đúng 35 000 đồng bằng ít tờ nhất. Con cần mấy tờ?', 'Choose “Box of colour pencils” (35,000 dong). Pay exactly 35,000 with the FEWEST notes. How many do you need?') },
          { id: 'two-ways', auto: true, text: q('Chọn một món. Trả đúng giá bằng hai cách khác nhau. Cách nào ít tờ hơn?', 'Choose any item. Pay the exact price in two DIFFERENT ways. Which way uses fewer notes?') },
          { id: 'change', auto: true, text: q('Chọn “Bánh mì và vở” (27 000 đồng). Đưa một tờ 50 000 đồng. Tiền thối là bao nhiêu? Quầy trả lại con những tờ nào?', 'Choose “Bread roll and notebook” (27,000 dong). Hand over one 50,000 note. How much is the change? Which notes does the shop give back?') },
          { id: 'exchange', auto: true, text: q('Chuyển sang “Đổi tiền”. Đổi tờ 10 000 ra tờ 1 000, rồi đổi tờ 50 000 ra tờ 10 000. Mỗi lần được mấy tờ?', 'Switch to “Exchange”. Swap a 10,000 note for 1,000 notes, then a 50,000 note for 10,000 notes. How many notes each time?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Mỗi tờ tiền có một con số lớn cho biết giá trị của tờ ấy. Con số này gọi là **mệnh giá**. Con cần biết 7 tờ tiền, gồm 1 000, 2 000, 5 000, 10 000, 20 000, 50 000 và 100 000 đồng. Ta đọc là “một nghìn”, “hai nghìn”...', 'Every note has a big number that tells its value. It is called the **denomination**. There are 7 notes to know: 1,000, 2,000, 5,000, 10,000, 20,000, 50,000 and 100,000 dong. We say “one thousand”, “two thousand”...') },
          { type: 'figure', svg: figDenoms,
            alt: q('Bảy tờ tiền vẽ bằng hình chữ nhật màu, mỗi tờ có số lớn: 1 000, 2 000, 5 000, 10 000, 20 000, 50 000, 100 000.', 'Seven notes drawn as coloured rectangles, each with a big number: 1,000, 2,000, 5,000, 10,000, 20,000, 50,000, 100,000.'),
            caption: q('Bảy tờ tiền, từ nhỏ đến lớn.', 'The seven notes, from smallest to biggest.') },
          { type: 'callout', kind: 'model', text: q('Các tờ tiền trong bài chỉ là hình chữ nhật có màu gần giống tiền thật. Tờ thật có hoa văn, và màu có thể khác một chút. Con đừng nhận ra tiền bằng màu, vì tờ 5 000 và tờ 20 000 đều hơi xanh. Hãy đọc **số** ghi trên tờ.', 'The notes here are just rectangles with roughly similar colours. Real notes have patterns and the colours can differ a little. Do not recognise money by colour: 5,000 and 20,000 are both bluish. Read the NUMBER.') },
          { type: 'chain', title: q('Vì sao 1 tờ 10 000 bằng 10 tờ 1 000?', 'Why is one 10,000 note worth ten 1,000 notes?'), items: [
            q('Một tờ 1 000 đồng đáng 1 000 đồng. Có 2 tờ thì được 1 000 + 1 000 = 2 000.', 'One 1,000 note is worth 1,000 dong. Two notes make 1,000 + 1,000 = 2,000.'),
            q('Cứ thêm một tờ 1 000 là thêm 1 000. Gom đủ 10 tờ thì được 10 × 1 000 = 10 000.', 'Each extra 1,000 note adds 1,000. Ten notes make 10 × 1,000 = 10,000.'),
            q('Cửa hàng không phân biệt gì cả. 10 tờ 1 000 mua được đúng thứ mà 1 tờ 10 000 mua được.', 'A shop does not mind: ten 1,000 notes buy exactly what one 10,000 note buys.'),
            q('Tờ 10 000 gom 10 tờ nhỏ vào một tờ cho dễ cầm. Tương tự, 1 tờ 50 000 bằng 5 tờ 10 000.', 'The 10,000 note packs ten small notes into one, so it is easy to carry. In the same way, one 50,000 note = five 10,000 notes.')
          ] },
          { type: 'check', question: { id: 'c-more', type: 'mcq',
            prompt: q('Nam có 4 tờ 2 000. Mai có 1 tờ 5 000. Ai có nhiều tiền hơn?', 'Nam has 4 notes of 2,000. Mai has 1 note of 5,000. Who has more money?'),
            options: [
              { text: q('Nam: 4 tờ 2 000 là 8 000', 'Nam: four 2,000 notes make 8,000'), correct: true, feedback: q('Đúng! 4 × 2 000 = 8 000, nhiều hơn 5 000.', 'Yes! 4 × 2,000 = 8,000, which is more than 5,000.') },
              { text: q('Mai: tờ 5 000 lớn hơn tờ 2 000', 'Mai: a 5,000 note is bigger than a 2,000 note'), feedback: q('Tờ 5 000 lớn hơn thật, nhưng Nam có tới 4 tờ. Con phải cộng giá trị của cả 4 tờ rồi mới so sánh.', 'A 5,000 note is bigger, but Nam has four notes. Add up all four notes before comparing.') },
              { text: q('Bằng nhau: 4 tờ 2 000 là 6 000', 'Equal: four 2,000 notes make 6,000'), feedback: q('Con cộng lại: 2 000 + 2 000 + 2 000 + 2 000 = 8 000, không phải 6 000. Và 8 000 vẫn không bằng 5 000.', 'Add again: 2,000 + 2,000 + 2,000 + 2,000 = 8,000, not 6,000. And 8,000 is still not equal to 5,000.') }
            ],
            explain: q('Muốn so sánh tiền, con cộng giá trị các tờ, đừng chỉ đếm số tờ hay nhìn tờ to nhất.', 'To compare money, add the values of the notes. Do not just count notes or look at the biggest one.') } },
          { type: 'callout', kind: 'myth', text: q('**“Nhiều tờ hơn là nhiều tiền hơn.”** Không đúng! 13 tờ 2 000 chỉ là 26 000 đồng. Một tờ 50 000 còn nhiều hơn. Số tờ cho biết có bao nhiêu mảnh giấy, còn số ghi trên tờ mới cho biết có bao nhiêu tiền.', '**“More notes means more money.”** Not true! Thirteen 2,000 notes are only 26,000 dong. One 50,000 note is worth more. The number of notes tells how many pieces of paper there are. The NUMBER on each note tells how much money.') },
          { type: 'text', text: q('Một số tiền có nhiều cách trả. 15 000 đồng có thể là 10 000 + 5 000 (2 tờ), hoặc 5 000 + 5 000 + 5 000 (3 tờ), hoặc 10 000 + 2 000 + 2 000 + 1 000 (4 tờ). Cả ba cách đều đủ 15 000, chỉ khác nhau ở số tờ.', 'One amount can be paid in many ways. 15,000 dong can be 10,000 + 5,000 (2 notes), or 5,000 + 5,000 + 5,000 (3 notes), or 10,000 + 2,000 + 2,000 + 1,000 (4 notes). All three make 15,000. They only differ in how many notes.') },
          { type: 'chain', title: q('Làm sao trả 35 000 bằng ít tờ nhất?', 'How can we pay 35,000 with the fewest notes?'), items: [
            q('Muốn dùng ít tờ thì lấy tờ to. Con chọn tờ lớn nhất không vượt quá 35 000, đó là tờ 20 000. Còn lại 35 000 − 20 000 = 15 000.', 'To use few notes, take big ones. Pick the biggest note that does not go over 35,000: the 20,000 note. Left: 35,000 − 20,000 = 15,000.'),
            q('Còn 15 000. Tờ lớn nhất không vượt quá 15 000 là tờ 10 000. Còn lại 15 000 − 10 000 = 5 000.', '15,000 is left. The biggest note not over 15,000 is the 10,000 note. Left: 15,000 − 10,000 = 5,000.'),
            q('Còn 5 000, vừa đúng một tờ 5 000. Vậy là trả đủ.', '5,000 is left: exactly one 5,000 note. Nothing is left to pay.'),
            q('Vậy 35 000 = 20 000 + 10 000 + 5 000, chỉ 3 tờ. Dùng 2 tờ thì không được, vì 20 000 + 20 000 đã là 40 000, còn 20 000 + 10 000 mới là 30 000.', 'So 35,000 = 20,000 + 10,000 + 5,000, only 3 notes. Two notes cannot do it: 20,000 + 20,000 is already 40,000, and 20,000 + 10,000 is only 30,000.')
          ] },
          { type: 'chain', title: q('Vì sao có tiền thối, và tính thế nào?', 'Why is there change, and how do we work it out?'), items: [
            q('Con mua cuốn vở 12 000 đồng. Con chỉ có tờ 20 000, không có tờ nào đúng 12 000 để đưa.', 'You buy a notebook for 12,000 dong. You only have a 20,000 note. No note is exactly 12,000.'),
            q('Con đưa tờ 20 000. Người bán nhận nhiều hơn giá cuốn vở, vì 20 000 lớn hơn 12 000.', 'You hand over the 20,000 note. The seller gets more than the price: 20,000 is bigger than 12,000.'),
            q('Người bán chỉ giữ đúng 12 000. Phần dư phải trả lại con, là 20 000 − 12 000 = 8 000. Đó là tiền thối.', 'The seller keeps only 12,000. The extra must go back to you: 20,000 − 12,000 = 8,000. That is the change.'),
            q('Tiền thối = tiền đã đưa − giá. Kiểm tra lại, giá cộng tiền thối bằng tiền đã đưa, tức là 12 000 + 8 000 = 20 000.', 'Change = money given − price. Check: price + change = money given, so 12,000 + 8,000 = 20,000.')
          ] },
          { type: 'figure', svg: figChange,
            alt: q('Món 27 000 đồng, con đưa tờ 50 000, nhận lại 20 000, 2 000 và 1 000. Phép trừ 50 000 − 27 000 = 23 000 và phép cộng kiểm tra 27 000 + 23 000 = 50 000.', 'An item costs 27,000 dong, you give a 50,000 note and get back 20,000, 2,000 and 1,000. The subtraction 50,000 − 27,000 = 23,000 and the check 27,000 + 23,000 = 50,000.'),
            caption: q('Đưa 50 000 đồng cho món 27 000 đồng thì được thối 23 000 đồng.', 'Give 50,000 for 27,000: change is 23,000.') },
          { type: 'check', question: { id: 'c-change', type: 'numeric',
            prompt: q('Con mua hộp sữa 8 000 đồng và đưa tờ 10 000. Tiền thối là bao nhiêu đồng?', 'You buy a carton of milk for 8,000 dong and hand over a 10,000 note. How many dong is the change?'),
            hint: q('Viết số, ví dụ 5000 hoặc 5 000.', 'Write the number, for example 5000.'),
            answer: 2000, unit: q('đồng', 'dong'),
            commonErrors: [{ value: 18000, feedback: q('18 000 là 10 000 + 8 000. Tiền thối là phần dư con phải nhận lại, nên ta trừ chứ không cộng.', '18,000 is 10,000 + 8,000. Change is the extra you get back, so we subtract, not add.') }, { value: 8000, feedback: q('8 000 là giá hộp sữa, người bán giữ số đó. Con nhận lại phần còn dư.', '8,000 is the price and the seller keeps it. You get back what is left over.') }],
            wrongFeedback: q('Lấy số đã đưa trừ đi giá: 10 000 − 8 000. Kiểm tra: giá cộng tiền thối phải bằng số đã đưa.', 'Take the money given and subtract the price: 10,000 − 8,000. Check: price plus change must equal the money given.'),
            explain: q('Tiền thối = đã đưa − giá: 10 000 − 8 000 = 2 000.', 'Change = given − price: 10,000 − 8,000 = 2,000.') } },
          { type: 'callout', kind: 'tip', text: q('Người bán thường nhẩm bằng cách đếm thêm từ giá lên đến số tiền đã đưa. Món 27 000, đưa 50 000. Từ 27 lên 30 là 3, từ 30 lên 50 là 20, vậy 3 + 20 = 23, tiền thối là 23 000. Hai cách tính đều ra cùng kết quả.', 'How a seller does it in their head: count up from the price to the money given. Item 27,000, given 50,000: from 27 up to 30 is 3, from 30 up to 50 is 20, so 3 + 20 = 23, change 23,000. Both ways give the same answer.') },
          { type: 'callout', kind: 'real', text: q('Con đi chợ thì đi cùng người lớn. Ở đâu con cũng nên đếm lại tiền thối ngay tại quầy, trước khi rời đi. Mang tiền lẻ (1 000, 2 000, 5 000, 10 000) giúp con trả đúng giá, người bán đỡ phải thối.', 'Go to the market with a grown-up. Wherever you shop, count your change at the counter before leaving. Carrying small notes (1,000, 2,000, 5,000, 10,000) helps you pay the exact price, so the seller has less change to give.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ có “Tiền Việt Nam” ở giữa. Nhánh đọc số trên tờ cho biết 1 tờ 50 000 lớn hơn 5 tờ 1 000. Nhánh đổi tiền cho biết 1 tờ 10 000 bằng 10 tờ 1 000. Nhánh trả đúng giá cho biết có nhiều cách, muốn ít tờ thì lấy tờ to trước. Nhánh tiền thối cho biết lấy tiền đã đưa trừ giá.', 'Diagram: Vietnamese money in the middle. Read-the-number branch: one 50,000 note is worth more than five 1,000 notes. Exchange branch: one 10,000 note equals ten 1,000 notes. Pay-the-price branch: many ways, take big notes first for the fewest. Change branch: money given minus price.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          q('Con đọc số ghi trên tờ tiền. Nhiều tờ chưa chắc là nhiều tiền, vì 1 tờ 50 000 hơn 5 tờ 1 000.', 'Read the NUMBER on the note. More notes is not always more money: one 50,000 note beats five 1,000 notes.'),
          q('Có 7 tờ tiền, là 1 000, 2 000, 5 000, 10 000, 20 000, 50 000 và 100 000 đồng. Màu chỉ giúp con nhớ.', 'There are 7 notes: 1,000, 2,000, 5,000, 10,000, 20,000, 50,000, 100,000 dong. Colour only helps memory.'),
          q('Đổi tiền thì số tiền không đổi. 1 tờ 10 000 bằng 10 tờ 1 000.', 'Exchanging does not change the amount: one 10,000 note = ten 1,000 notes.'),
          q('Một giá có nhiều cách trả. Muốn dùng ít tờ nhất, con lấy tờ to nhất không vượt quá số tiền còn lại.', 'One price can be paid many ways. For the fewest notes, take the biggest note not over what is left.'),
          q('Tiền thối = tiền đã đưa − giá. Kiểm tra: giá + tiền thối = tiền đã đưa.', 'Change = money given − price. Check: price + change = money given.')
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('10 tờ 1 000 là 10 nhóm bằng nhau, nên 10 × 1 000 = 10 000. Hỏi 50 000 đổi được mấy tờ 10 000 là phép chia, 50 : 10 = 5.', 'Ten 1,000 notes are 10 equal groups, so 10 × 1,000 = 10,000. Asking how many 10,000 notes make 50,000 is a division: 50 ÷ 10 = 5.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Con hãy xếp các cách này theo số tiền, từ ít nhất đến nhiều nhất.', 'Put these in order of money, LEAST first:'),
            items: [
              { text: q('1 tờ 5 000', 'one 5,000 note') },
              { text: q('4 tờ 2 000', 'four 2,000 notes') },
              { text: q('3 tờ 5 000', 'three 5,000 notes') },
              { text: q('1 tờ 20 000', 'one 20,000 note') }
            ],
            wrongFeedback: q('Con tính tiền của từng cách trước (ví dụ 4 tờ 2 000 là 4 × 2 000), rồi mới xếp. Đừng xếp theo số tờ.', 'Work out the money of each one first (for example four 2,000 notes is 4 × 2,000), then put them in order. Do not order by the number of notes.'),
            explain: q('5 000 < 8 000 < 15 000 < 20 000. Một tờ 20 000 còn nhiều tiền hơn 3 tờ 5 000.', '5,000 < 8,000 < 15,000 < 20,000. The single 20,000 note is worth more than three 5,000 notes.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam có 3 tờ 2 000. Mai có 1 tờ 10 000. Nam nói: “Mình nhiều tiền hơn vì có 3 tờ.” Nam sai ở đâu?', 'Nam has three 2,000 notes. Mai has one 10,000 note. Nam says: “I have more money because I have 3 notes.” What is wrong?'),
            options: [
              { text: q('Nam đếm số tờ, đáng ra phải cộng giá trị các tờ', 'Nam counts notes, but should add their values'), correct: true, feedback: q('Đúng! 3 × 2 000 = 6 000, còn Mai có 10 000. Phải cộng giá trị rồi mới so sánh.', 'Yes! 3 × 2,000 = 6,000, but Mai has 10,000. Add the values, then compare.') },
              { text: q('Nam cộng sai, 3 tờ 2 000 phải là 8 000', 'Nam adds wrongly: three 2,000 notes make 8,000'), feedback: q('Chưa đúng, vì 2 000 + 2 000 + 2 000 = 6 000. Và dù là 8 000 thì vẫn ít hơn 10 000. Lỗi nằm ở cách so sánh.', 'No: 2,000 + 2,000 + 2,000 = 6,000. Even 8,000 would be less than 10,000. The mistake is in how he compares.') },
              { text: q('Nam đúng, người có nhiều tờ hơn thì có nhiều tiền hơn', 'Nam is right: more notes means more money'), feedback: q('Con thử đổi nhé. Mai đổi tờ 10 000 lấy 5 tờ 2 000, thì Mai có 5 tờ, nhiều hơn 3 tờ của Nam, mà số tiền của Mai vẫn không đổi.', 'Try swapping: Mai exchanges her 10,000 note for five 2,000 notes. She now has 5 notes, more than Nam\'s 3, and her money is the same.') }
            ],
            explain: q('So sánh tiền bằng tổng giá trị, không bằng số tờ.', 'Compare money by total value, not by the number of notes.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Món hàng 15 000 đồng. Con định đưa tờ 20 000. Nếu con đưa tờ 50 000 thì sao?', 'An item costs 15,000 dong. You planned to give a 20,000 note. What if you give a 50,000 note?'),
            options: [
              { text: q('Vẫn mua được, tiền thối nhiều hơn', 'You can still buy it; the change is bigger'), correct: true, feedback: q('Đúng! Giá vẫn 15 000. Thối 50 000 − 15 000 = 35 000, thay vì 5 000.', 'Yes! The price is still 15,000. Change is 50,000 − 15,000 = 35,000, instead of 5,000.') },
              { text: q('Món hàng đắt lên vì con đưa tờ to hơn', 'The item costs more because the note is bigger'), feedback: q('Giá do món hàng quyết định, không đổi theo tờ con đưa. Con đưa nhiều hơn thì được thối nhiều hơn.', 'The item sets the price, not the note you hand over. If you give more, you get more change.') },
              { text: q('Tiền thối vẫn là 5 000 như cũ', 'The change is still 5,000, as before'), feedback: q('Tiền thối = đã đưa − giá. Đã đưa thay đổi thì tiền thối cũng đổi: 50 000 − 15 000 chứ không phải 20 000 − 15 000.', 'Change = given − price. If the money given changes, so does the change: 50,000 − 15,000, not 20,000 − 15,000.') }
            ],
            explain: q('Giá không đổi, nên đưa thêm bao nhiêu thì tiền thối tăng bấy nhiêu.', 'The price stays, so when you give more, the change grows by exactly that much.') },

          { id: 'p-enough', type: 'classify', kind: 'real-world',
            prompt: q('Con mua cuốn vở 27 000 đồng. Bộ tiền nào đủ để trả, bộ nào chưa đủ?', 'You buy a notebook for 27,000 dong. Which sets of notes are ENOUGH and which are NOT?'),
            buckets: [{ id: 'yes', label: q('Đủ tiền', 'Enough') }, { id: 'no', label: q('Chưa đủ', 'Not enough') }],
            items: [
              { text: q('1 tờ 20 000, 1 tờ 5 000 và 1 tờ 2 000', 'one 20,000, one 5,000 and one 2,000'), bucket: 'yes', feedback: q('20 000 + 5 000 + 2 000 = 27 000, vừa đủ.', '20,000 + 5,000 + 2,000 = 27,000: exactly enough.') },
              { text: q('13 tờ 2 000', 'thirteen 2,000 notes'), bucket: 'no', feedback: q('13 × 2 000 = 26 000, còn thiếu 1 000. Nhiều tờ mà vẫn chưa đủ.', '13 × 2,000 = 26,000, still 1,000 short. Many notes, but not enough.') },
              { text: q('1 tờ 50 000', 'one 50,000 note'), bucket: 'yes', feedback: q('50 000 lớn hơn 27 000, đủ trả và được thối.', '50,000 is more than 27,000: enough, and you get change.') },
              { text: q('5 tờ 5 000', 'five 5,000 notes'), bucket: 'no', feedback: q('5 × 5 000 = 25 000, thiếu 2 000.', '5 × 5,000 = 25,000, 2,000 short.') },
              { text: q('3 tờ 10 000', 'three 10,000 notes'), bucket: 'yes', feedback: q('3 × 10 000 = 30 000, đủ và thối 3 000.', '3 × 10,000 = 30,000: enough, with 3,000 change.') },
              { text: q('2 tờ 10 000 và 1 tờ 5 000', 'two 10,000 and one 5,000'), bucket: 'no', feedback: q('20 000 + 5 000 = 25 000, thiếu 2 000.', '20,000 + 5,000 = 25,000, 2,000 short.') }
            ],
            explain: q('Cộng giá trị các tờ rồi so với giá. Số tờ không quyết định.', 'Add up the values and compare with the price. The number of notes does not decide.') },

          { id: 'p-fewest', type: 'numeric', kind: 'compute',
            prompt: q('Trả đúng 65 000 đồng bằng ít tờ nhất. Cần mấy tờ?', 'Pay exactly 65,000 dong with the FEWEST notes. How many notes?'),
            answer: 3, unit: q('tờ', 'notes'),
            commonErrors: [
              { value: 2, feedback: q('Thử các cặp tờ lớn: 50 000 + 20 000 = 70 000, 50 000 + 10 000 = 60 000. Không cặp nào ra đúng 65 000.', 'Try the big pairs: 50,000 + 20,000 = 70,000, 50,000 + 10,000 = 60,000. No pair makes exactly 65,000.') },
              { value: 4, feedback: q('Có cách trả 4 tờ, nhưng còn cách ít hơn. Con thử lấy 50 000 trước, rồi lấy tờ lớn nhất không vượt quá 15 000.', 'Four notes works, but there is a way with fewer. Take 50,000 first, then the biggest note not over 15,000.') }
            ],
            wrongFeedback: q('Lấy tờ lớn nhất không vượt quá 65 000 (tờ 50 000), rồi làm tiếp với số còn lại.', 'Take the biggest note not over 65,000 (the 50,000 note), then carry on with what is left.'),
            explain: q('65 000 = 50 000 + 10 000 + 5 000, vậy là 3 tờ.', '65,000 = 50,000 + 10,000 + 5,000: 3 notes.') },

          { id: 'p-mul', type: 'mcq', kind: 'connect',
            prompt: q('Con có 6 tờ 5 000 đồng. Phép tính nào cho biết con có bao nhiêu tiền?', 'You have six 5,000 dong notes. Which calculation tells how much money you have?'),
            options: [
              { text: q('5 000 × 6 = 30 000', '5,000 × 6 = 30,000'), correct: true, feedback: q('Đúng! 6 nhóm bằng nhau, mỗi nhóm 5 000, nên là phép nhân.', 'Yes! Six equal groups of 5,000, so we multiply.') },
              { text: q('5 000 + 6 = 5 006', '5,000 + 6 = 5,006'), feedback: q('6 là số tờ, không phải số tiền. Ta không cộng số tờ với số tiền.', '6 is the number of notes, not money. We do not add notes to money.') },
              { text: q('5 000 × 6 = 3 000', '5,000 × 6 = 3,000'), feedback: q('Con chọn đúng phép nhân nhưng thiếu số 0. 5 × 6 = 30, nên 5 nghìn × 6 = 30 nghìn, tức là 30 000.', 'Right operation but a zero is missing: 5 × 6 = 30, so 5 thousand × 6 = 30 thousand, that is 30,000.') }
            ],
            explain: q('Nhiều tờ cùng loại là các nhóm bằng nhau, nên con dùng phép nhân như ở bài nhân chia.', 'Many notes of one kind are equal groups: use multiplication, as in the multiply-and-divide lesson.') }
        ]
      },

      apply: {
        intro: q('Giờ con làm người đi mua. Hãy tính **trước**, rồi kiểm tra lại bằng phép cộng.', 'Now you are the shopper. Work it out **first**, then check by adding.'),
        questions: [
          { id: 'a-change', type: 'numeric', kind: 'real-world',
            prompt: q('Con mua bánh mì và cuốn vở, hết 27 000 đồng. Con đưa 1 tờ 50 000. Tiền thối là bao nhiêu đồng?', 'You buy a bread roll and a notebook for 27,000 dong. You give one 50,000 note. How many dong is the change?'),
            hint: q('Viết số, ví dụ 5000 hoặc 5 000.', 'Write the number, for example 5000.'),
            answer: 23000, unit: q('đồng', 'dong'),
            commonErrors: [
              { value: 77000, feedback: q('77 000 là 50 000 + 27 000. Tiền thối là phần dư nên ta trừ.', '77,000 is 50,000 + 27,000. Change is the extra, so we subtract.') },
              { value: 27000, feedback: q('27 000 là giá món hàng. Người bán giữ số đó, con nhận lại phần còn lại.', '27,000 is the price. The seller keeps it and you get back the rest.') },
              { value: 13000, feedback: q('Con trừ lệch rồi. Kiểm tra: 27 000 + 13 000 = 40 000, chưa đủ 50 000.', 'The subtraction slipped. Check: 27,000 + 13,000 = 40,000, not 50,000.') }
            ],
            wrongFeedback: q('Lấy số đã đưa trừ đi giá: 50 000 − 27 000. Kiểm tra bằng cộng: giá + tiền thối phải ra 50 000.', 'Take the money given and subtract the price: 50,000 − 27,000. Check by adding: price + change must make 50,000.'),
            explain: q('50 000 − 27 000 = 23 000. Kiểm tra: 27 000 + 23 000 = 50 000.', '50,000 − 27,000 = 23,000. Check: 27,000 + 23,000 = 50,000.') },

          { id: 'a-canteen', type: 'numeric', kind: 'real-world',
            prompt: q('Ở căng tin, bánh mì 15 000 đồng và hộp sữa 8 000 đồng. Con mua cả hai và đưa 30 000. Tiền thối là bao nhiêu đồng?', 'At the canteen a bread roll is 15,000 dong and a carton of milk is 8,000 dong. You buy both and give 30,000. How many dong is the change?'),
            hint: q('Cộng giá hai món trước, rồi mới tính tiền thối.', 'Add the two prices first, then work out the change.'),
            answer: 7000, unit: q('đồng', 'dong'),
            commonErrors: [
              { value: 23000, feedback: q('23 000 là tổng giá hai món. Đó là số tiền người bán giữ, chưa phải tiền thối.', '23,000 is the total price of both. That is what the seller keeps, not yet the change.') },
              { value: 15000, feedback: q('15 000 là giá bánh mì. Con mới trừ giá bánh mì, quên hộp sữa.', '15,000 is the price of the bread roll. You subtracted only the bread roll and forgot the milk.') }
            ],
            wrongFeedback: q('Trước hết, 15 000 + 8 000 = 23 000. Sau đó, lấy 30 000 trừ tổng giá đó.', 'Step 1: 15,000 + 8,000 = 23,000. Step 2: subtract that total from 30,000.'),
            explain: q('Tổng giá là 23 000, nên tiền thối là 30 000 − 23 000 = 7 000.', 'Total price 23,000, change 30,000 − 23,000 = 7,000.') },

          { id: 'a-compare', type: 'mcq', kind: 'real-world',
            prompt: q('Bố cho con xem hai cách trả 40 000 đồng. Cách A là 2 tờ 20 000. Cách B là 8 tờ 5 000. Ý nào đúng?', 'Dad shows two ways to pay 40,000 dong: (A) two 20,000 notes; (B) eight 5,000 notes. Which is true?'),
            options: [
              { text: q('Bằng nhau, cách A chỉ gọn hơn', 'Equal; A is just neater'), correct: true, feedback: q('Đúng! 2 × 20 000 = 40 000 và 8 × 5 000 = 40 000. Cách A ít tờ nên gọn hơn.', 'Yes! 2 × 20,000 = 40,000 and 8 × 5,000 = 40,000. Way A uses fewer notes, so it is neater.') },
              { text: q('Cách B nhiều tiền hơn vì có 8 tờ', 'B is more money because it has 8 notes'), feedback: q('8 × 5 000 = 40 000, đúng bằng cách A. Số tờ nhiều không làm tiền nhiều hơn.', '8 × 5,000 = 40,000, exactly the same as A. More notes does not make more money.') },
              { text: q('Cách A nhiều tiền hơn vì tờ 20 000 to hơn', 'A is more money because 20,000 is a bigger note'), feedback: q('Tờ 20 000 to hơn, nhưng A chỉ có 2 tờ. Hãy nhân: 2 × 20 000 = 40 000, bằng cách B.', 'The 20,000 note is bigger, but A has only 2 of them. Multiply: 2 × 20,000 = 40,000, the same as B.') }
            ],
            explain: q('Hai cách trả có thể cùng số tiền. Chúng chỉ khác nhau ở số tờ.', 'Two ways to pay can be the same amount. They only differ in the number of notes.') }
        ],
        mission: q('Con cùng bố mẹ đi chợ hoặc tiệm tạp hoá. Con hỏi giá một món rồi nhẩm trước xem nếu đưa tờ này thì được thối bao nhiêu. Con tự đưa tiền cho người bán, rồi đếm lại tiền thối. Có đúng như con nhẩm không?', 'Go to the market or a corner shop with your parents. Ask the price of one item and work out first: if I give this note, how much change? Hand the money over yourself, then count the change. Is it what you worked out?')
      },

      review: {
        cards: [
          { id: 'read-number', front: q('Muốn biết tờ tiền đáng bao nhiêu, con nhìn gì?', 'How do you know what a note is worth?'),
            back: q('Con nhìn số lớn ghi trên tờ (mệnh giá). Màu chỉ giúp nhớ, vì có hai tờ cùng hơi xanh.', 'Look at the big NUMBER on it (the denomination). Colour only helps memory, since some notes are both bluish.'),
            figure: { svg: figDenoms, alt: q('Bảy tờ tiền với số lớn.', 'Seven notes with big numbers.') } },
          { id: 'myth-more', front: q('Nhiều tờ hơn thì có nhiều tiền hơn. Câu này đúng hay sai? Con cho ví dụ.', 'True or false: more notes means more money? Give an example.'),
            back: q('Sai. 13 tờ 2 000 chỉ là 26 000, còn 1 tờ 50 000 nhiều hơn. Phải cộng giá trị các tờ.', 'False. Thirteen 2,000 notes are only 26,000, but one 50,000 note is worth more. Add up the values.'),
            figure: { svg: figHook, alt: q('5 tờ 1 000 và 1 tờ 50 000.', 'Five 1,000 notes and one 50,000 note.') } },
          { id: 'ten-thousand', front: q('Một tờ 10 000 đổi được mấy tờ 1 000? Vì sao?', 'How many 1,000 notes equal one 10,000 note? Why?'),
            back: q('10 tờ, vì 10 × 1 000 = 10 000. Đổi tiền chỉ đổi số tờ, không đổi số tiền.', '10 notes, because 10 × 1,000 = 10,000. Exchanging changes the number of notes, not the amount.') },
          { id: 'fewest', front: q('Muốn trả 35 000 bằng ít tờ nhất, con bắt đầu từ tờ nào?', 'To pay 35,000 with the fewest notes, which note do you start with?'),
            back: q('Tờ lớn nhất không vượt quá 35 000, là 20 000. Rồi đến 10 000, rồi 5 000. Chỉ cần 3 tờ.', 'The biggest note not over 35,000: the 20,000 note. Then 10,000, then 5,000: only 3 notes.') },
          { id: 'change-rule', front: q('Tiền thối tính thế nào? Kiểm tra ra sao?', 'How do you work out change? How do you check it?'),
            back: q('Tiền thối = tiền đã đưa − giá. Kiểm tra: giá + tiền thối = tiền đã đưa.', 'Change = money given − price. Check: price + change = money given.') },
          { id: 'change-27', front: q('Con đưa 50 000 cho món 27 000. Thối bao nhiêu? Hãy nhẩm bằng cách đếm thêm.', 'Give 50,000 for a 27,000 item. What is the change? Count up in your head.'),
            back: q('Từ 27 lên 30 là 3, từ 30 lên 50 là 20, cộng lại 23. Thối 23 000.', 'From 27 to 30 is 3, from 30 to 50 is 20, together 23. Change: 23,000.'),
            figure: { svg: figChange, alt: q('Đưa 50 000, giá 27 000, thối 23 000.', 'Give 50,000, price 27,000, change 23,000.') } },
          { id: 'mul-link', front: q('Con có 6 tờ 5 000. Tổng là bao nhiêu? Vì sao dùng phép nhân?', 'You have six 5,000 notes. How much in total? Why multiply?'),
            back: q('6 × 5 000 = 30 000, vì là 6 nhóm bằng nhau, mỗi nhóm 5 000.', '6 × 5,000 = 30,000, because they are 6 equal groups of 5,000.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
