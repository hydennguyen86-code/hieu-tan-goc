/* [Qoder-dot9] m3-roman — Số La Mã: I V X L C, đọc–viết 1–20, IV = 4, IX = 9, XL = 40,
 * mặt đồng hồ số La Mã, so sánh hai số La Mã (Toán 3). Hình trước, chữ sau (SPEC §21).
 * Bài tự viết, tự vẽ. Không dạy M, không dạy quy tắc lặp quá 3 dấu.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, ON = KL.svg.onCircle, AR = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', DPURPLE = '#6d28d9', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626', BLUE = '#1d4ed8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function BIG(x, y, s, fill) { return T(x, y, s, s, { size: 28, weight: 800, fill: fill || DPURPLE }); }
  /* k gậy đếm, hàng trên ở y, mỗi gậy rộng 9 cao 34 */
  function sticks(x, y, k) {
    var s = '', i;
    for (i = 0; i < k; i++) s += '<rect x="' + (x + i * 20) + '" y="' + y + '" width="9" height="34" rx="4" fill="' + PURPLE + '"/>';
    return s;
  }
  /* mặt đồng hồ số La Mã. FACE giống quy ước thợ đồng hồ: số 4 ghi IIII. */
  function FACE(i) { return i === 4 ? 'IIII' : ['', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i]; }
  function dial(cx, cy, R, hour, hot) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 6) + '" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>', i, p;
    for (i = 1; i <= 12; i++) {
      p = ON(cx, cy, R - 27, i * 30);
      s += '<text x="' + p.x + '" y="' + (p.y + 8) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + (i === hot ? DPURPLE : INK) + '">' + FACE(i) + '</text>';
    }
    p = ON(cx, cy, R * 0.5, hour * 30);
    return s + '<line x1="' + cx + '" y1="' + cy + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + ORANGE + '" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="' + INK + '"/>';
  }
  function sign(x, y, s, size, fill) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 56) + '" font-weight="800" fill="' + (fill || DPURPLE) + '">' + s + '</text>';
  }

  /* ---------- thẻ hình cho bước 3 ---------- */
  /* 1) đếm que -> I, II, III */
  var picSticks = pic(sticks(60, 26, 1) + BIG(250, 52, 'I = 1', INK) +
    sticks(60, 86, 2) + BIG(250, 112, 'II = 2', INK) +
    sticks(60, 146, 3) + BIG(250, 172, 'III = 3', INK));

  /* 2) năm que thành V */
  var picFive = pic(sticks(36, 40, 5) + T(85, 108, '5 que', '5 sticks', { size: 22, weight: 800, fill: INK }) +
    AR(150, 62, 205, 62, MUTED) + sign(270, 96, 'V', 70, PURPLE) +
    BIG(200, 196, 'V = 5', GREEN));

  /* 3) IV = 5 - 1 */
  var picIV = pic(sign(90, 100, 'IV', 62) + sticks(200, 44, 4) + T(265, 100, '4 que', '4 sticks', { size: 22, weight: 800, fill: INK }) +
    BIG(200, 190, '5 − 1 = 4', DPURPLE));

  /* 4) IX = 10 - 1 */
  var picIX = pic(sign(90, 100, 'IX', 62) + sticks(190, 34, 5) + '<g opacity="0.35">' + sticks(190, 84, 4) + '</g>' +
    T(245, 152, 'mất 1 que', 'one stick gone', { size: 22, weight: 800, fill: RED }) +
    BIG(200, 196, '10 − 1 = 9', DPURPLE));

  /* 5) XII = 10 + 2 */
  var picAdd = pic(sign(80, 96, 'X', 62, INK) + sticks(150, 60, 2) + AR(215, 82, 250, 82, MUTED) + sign(310, 96, '12', 48, GREEN) +
    BIG(200, 190, '10 + 2 = 12', GREEN));

  /* 6) đổi chỗ thì đổi số */
  var picOrder = pic(sign(95, 92, 'IX', 56, DPURPLE) + T(95, 130, '= 9', '= 9', { size: 26, weight: 800, fill: INK }) +
    sign(300, 92, 'XI', 56, BLUE) + T(300, 130, '= 11', '= 11', { size: 26, weight: 800, fill: INK }) +
    '<text x="200" y="100" text-anchor="middle" font-size="46" font-weight="800" fill="' + RED + '">≠</text>' +
    BIG(200, 196, 'IX ≠ XI', RED));

  /* 7) XL = 50 - 10 */
  var picXL = pic(sign(80, 96, 'XL', 58) + T(210, 74, 'L = 50', 'L = 50', { size: 24, weight: 800, fill: INK }) +
    T(210, 116, 'X = 10', 'X = 10', { size: 24, weight: 800, fill: INK }) +
    BIG(200, 190, '50 − 10 = 40', DPURPLE));

  /* 8) đồng hồ chỉ 7 giờ */
  var picClock = pic(dial(105, 110, 88, 7, 7) + sign(290, 92, 'VII', 46) +
    T(290, 150, '7 giờ', '7 o’clock', { size: 24, weight: 800, fill: GREEN }));

  /* 9) số 4 trên đồng hồ ghi IIII */
  var picIIII = pic(dial(105, 110, 88, 4, 4) + sign(290, 88, 'IIII', 40) +
    T(290, 146, 'vẫn là 4 giờ', 'still 4 o’clock', { size: 24, weight: 800, fill: GREEN }));

  /* 10) so sánh XIV và XIX */
  var picCompare = pic(sign(95, 84, 'XIV', 48, PURPLE) + T(95, 122, '14', '14', { size: 26, weight: 800, fill: INK }) +
    sign(300, 84, 'XIX', 48, PURPLE) + T(300, 122, '19', '19', { size: 26, weight: 800, fill: INK }) +
    '<text x="200" y="94" text-anchor="middle" font-size="44" font-weight="800" fill="' + BLUE + '">&lt;</text>' +
    BIG(200, 190, '14 &lt; 19', BLUE));

  /* sách ghi "Chương IV" (hình mở đầu) */
  var figBook = pic('<path d="M60,42 L200,30 L340,42 L340,186 L200,198 L60,186 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
    '<line x1="200" y1="30" x2="200" y2="198" stroke="' + INK + '" stroke-width="3"/>' +
    '<line x1="90" y1="80" x2="180" y2="72" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>' +
    '<line x1="90" y1="112" x2="180" y2="106" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>' +
    '<line x1="90" y1="144" x2="180" y2="140" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>' +
    sign(268, 96, 'IV', 52) + T(268, 140, 'Chương …', 'Chapter …', { size: 22, weight: 800, fill: MUTED }));

  /* ---------- sơ đồ tổng kết: một hình chứa cả bài ---------- */
  /* ô hình 250×170; inner vẽ theo toạ độ trong ô; nhãn dưới ô size 22 */
  function cell(x, y, inner, title, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="250" height="170" rx="18" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<g transform="translate(' + x + ' ' + y + ')">' + inner + '</g>' +
      T(x + 125, y + 142, title[0], title[1], { size: 22, weight: 800, fill: stroke });
  }
  /* mặt đồng hồ nhỏ chỉ vạch, không ghi số (ô hình hẹp) */
  function miniDial(cx, cy, R, hour) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>', i, p, r;
    for (i = 0; i < 12; i++) {
      r = i % 3 === 0 ? R - 12 : R - 7;
      p = ON(cx, cy, r, i * 30);
      s += '<line x1="' + ON(cx, cy, R - 3, i * 30).x + '" y1="' + ON(cx, cy, R - 3, i * 30).y + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + MUTED + '" stroke-width="3" stroke-linecap="round"/>';
    }
    p = ON(cx, cy, R * 0.55, hour * 30);
    return s + '<line x1="' + cx + '" y1="' + cy + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + ORANGE + '" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + INK + '"/>';
  }
  var figMap = (function () {
    var s = '<svg viewBox="0 0 660 440" xmlns="http://www.w3.org/2000/svg"><rect width="660" height="440" fill="#f8fafc"/>';
    s += cell(20, 16, sticks(26, 46, 3) + BIG(150, 66, 'I V X', DPURPLE) + BIG(152, 106, 'L C', INK), ['1 5 10 50 100', '1 5 10 50 100'], '#eef2ff', DPURPLE);
    s += cell(390, 16, sign(78, 92, 'IV', 46) + T(78, 124, '= 4', '= 4', { size: 22, weight: 800, fill: INK }) +
      sign(178, 92, 'IX', 46) + T(178, 124, '= 9', '= 9', { size: 22, weight: 800, fill: INK }), ['nhỏ trước: trừ', 'small in front: minus'], '#fff7ed', ORANGE);
    s += cell(20, 254, sign(70, 92, 'XII', 44) + T(180, 92, '= 12', '= 12', { size: 28, weight: 800, fill: GREEN }), ['nhỏ sau: cộng', 'small behind: plus'], '#f0fdf4', GREEN);
    s += cell(390, 254, miniDial(72, 66, 50, 4) + '<path d="M112,92 L148,104" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="6 5"/>' +
      sign(196, 112, 'IIII', 34), ['đồng hồ hay ghi IIII', 'clocks often write IIII'], '#fef2f2', RED);
    s += '<rect x="205" y="188" width="250" height="66" rx="33" fill="' + PURPLE + '"/>' +
      T(330, 216, 'SỐ LA MÃ', 'ROMAN NUMERALS', { size: 24, weight: 800, fill: '#ffffff' }) +
      T(330, 246, 'đọc trái sang', 'read left to right', { size: 22, weight: 700, fill: '#ede9fe' });
    return s + '</svg>';
  })();

  function choice(text, feedback, correct) { return { text: text, feedback: feedback, correct: !!correct }; }
  function question(id, type, kind, prompt, rest) {
    var o = { id: id, type: type, kind: kind, prompt: prompt };
    Object.keys(rest).forEach(function (k) { o[k] = rest[k]; });
    return o;
  }
  function search(term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); }

  KL.registerLesson({
    id: 'm3-roman',
    version: 1,
    owner: 'Qoder-dot9',
    minutes: 20,
    summary: q('“Chương IV” là chương 4 chứ không phải 6. Con học đọc, viết và so sánh số La Mã, cả trên mặt đồng hồ.', '“Chapter IV” is chapter 4, not 6. Read, write and compare Roman numerals, even on a clock face.'),

    terms: [
      { vi: 'số La Mã', en: 'Roman numeral', note: q('cách viết số bằng chữ cái La Mã', 'writing numbers with Roman letters') },
      { vi: 'I, V, X, L, C', en: 'I, V, X, L, C', note: q('lần lượt là 1, 5, 10, 50, 100', 'they stand for 1, 5, 10, 50, 100') },
      { vi: 'đứng trước thì trừ', en: 'in front means take away', note: q('IV là 5 − 1 = 4', 'IV is 5 − 1 = 4') },
      { vi: 'đứng sau thì cộng', en: 'behind means add', note: q('VI là 5 + 1 = 6', 'VI is 5 + 1 = 6') },
      { vi: 'mặt đồng hồ số La Mã', en: 'Roman clock face', note: q('chỗ số 4 thường ghi IIII', 'the 4 is often written IIII') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Số La Mã Toán 3 (tiếng Việt)', 'Roman numerals, Maths 3 (Vietnamese)'), url: search('Toán lớp 3 Số La Mã I V X L C') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Số La Mã từ 1 đến 20 (có hình)', 'Roman numerals 1 to 20 (with pictures)'), url: search('Roman numerals for kids 1 to 20') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đọc mặt đồng hồ số La Mã', 'Reading a Roman numeral clock face'), url: search('how to read a roman numeral clock face for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Cuốn truyện của con chia chương. Trang đang đọc đề “Chương IV”. Mặt đồng hồ nhà con cũng có chỗ ghi IV.', 'Your story book has chapters. The page you read says “Chapter IV”. Your clock at home has an IV on it too.'),
        figure: { svg: figBook, alt: q('Trang sách có dòng chữ lớn “Chương IV”.', 'A book page with the big words “Chapter IV”.'), caption: q('Chữ I đứng trước chữ V.', 'The I stands in front of the V.') },
        prompt: q('“Chương IV” là chương mấy?', 'Which chapter is “Chapter IV”?'),
        options: [
          { text: q('Chương 4', 'Chapter 4') },
          { text: q('Chương 5', 'Chapter 5') },
          { text: q('Chương 6, vì 1 + 5 = 6', 'Chapter 6, as 1 + 5 = 6') }
        ],
        answer: 0,
        reveal: q('Là chương 4. I đứng **trước** V thì trừ: 5 − 1 = 4. Muốn có 6 thì I đứng **sau**: VI.', 'It is chapter 4. An I **before** a V is subtracted: 5 − 1 = 4. For 6 the I goes **after**: VI.')
      },

      explore: {
        intro: q('Bàn thứ nhất cho con xếp dấu thành số. Bàn thứ hai là mặt đồng hồ số La Mã.', 'Bench one lets you build numbers from signs. Bench two is a Roman clock face.'),
        widget: 'm3-roman/numeral-desk',
        tasks: [
          { id: 'four', auto: true, text: q('Ở bàn “Xếp dấu”, chọn số 4 rồi xếp dấu cho đúng, bấm “Kiểm tra”.', 'At the Build bench, pick 4, place the signs, press “Check”.') },
          { id: 'nine', auto: true, text: q('Chọn số 9, xếp rồi kiểm tra. Số 9 không phải là XI đâu.', 'Pick 9, build it, then check. Nine is not XI.') },
          { id: 'fourteen', auto: true, text: q('Chọn số 14, xếp rồi kiểm tra.', 'Pick 14, build it, then check.') },
          { id: 'forty', auto: true, text: q('Chọn số 40, xếp rồi kiểm tra. Cần dấu L.', 'Pick 40, build it, then check. You need the sign L.') },
          { id: 'clock', auto: true, text: q('Sang bàn “Đồng hồ”, đọc đúng giờ ở hai chỗ khác nhau.', 'At the Clock bench, read two different hours correctly.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Số La Mã dùng năm dấu: **I, V, X, L, C**. Ta đọc từ trái sang phải.', 'Roman numerals use five signs: **I, V, X, L, C**. Read them left to right.') },
          { type: 'chain', title: q('Vì sao IV là 4?', 'Why is IV four?'), items: [
            { svg: picSticks, alt: q('Một, hai, ba que đếm, bên cạnh là I, II, III.', 'One, two and three counting sticks, next to I, II, III.'),
              text: q('Người xưa đếm que: I, II, III.', 'People first counted sticks: I, II, III.') },
            { svg: picFive, alt: q('Năm que đếm, mũi tên chỉ sang chữ V lớn.', 'Five counting sticks, an arrow points to a big V.'),
              text: q('Năm que viết gọn lại thành V.', 'Five sticks get written short: V.') },
            { svg: picIV, alt: q('Chữ IV lớn bên cạnh 4 que đếm. 5 trừ 1 bằng 4.', 'A big IV beside four sticks. 5 minus 1 is 4.'),
              text: q('I trước V: lấy 5 trừ 1.', 'I before V: take 1 from 5.') },
            { svg: picIX, alt: q('Chữ IX lớn bên cạnh 10 que, một que mờ đi. 10 trừ 1 bằng 9.', 'A big IX beside ten sticks, one faded. 10 minus 1 is 9.'),
              text: q('I trước X: 10 trừ 1 được 9.', 'I before X: 10 minus 1 is 9.') }
          ] },
          { type: 'check', question: question('c-four', 'mcq', 'explain', q('Số 4 viết bằng số La Mã là gì?', 'Which Roman numeral is 4?'), {
            options: [
              choice(q('IV', 'IV'), q('Đúng! 5 trừ 1 bằng 4.', 'Yes! 5 minus 1 is 4.'), true),
              choice(q('VI', 'VI'), q('VI là 6, vì I đứng sau V thì cộng.', 'VI is 6: an I after a V is added.')),
              choice(q('IX', 'IX'), q('IX là 9: 10 trừ 1.', 'IX is 9: 10 minus 1.'))
            ],
            explain: q('Dấu nhỏ đứng trước dấu to thì trừ đi.', 'A small sign before a big one is subtracted.') }) },
          { type: 'chain', title: q('Số lớn hơn thì đọc sao?', 'How do we read bigger numbers?'), items: [
            { svg: picAdd, alt: q('Chữ X, hai que đếm, mũi tên sang số 12.', 'The sign X, two sticks, an arrow to the number 12.'),
              text: q('XII là 10 cộng 2, được 12.', 'XII is 10 plus 2, which is 12.') },
            { svg: picOrder, alt: q('IX bằng 9 và XI bằng 11, ở giữa là dấu khác nhau.', 'IX equals 9 and XI equals 11, with a “not equal” mark between them.'),
              text: q('Đổi chỗ là đổi số: IX khác XI.', 'Swap the signs, change the number: IX is not XI.') },
            { svg: picXL, alt: q('Chữ XL lớn, bên cạnh ghi L bằng 50 và X bằng 10.', 'A big XL beside L = 50 and X = 10.'),
              text: q('X trước L: 50 trừ 10 là 40.', 'X before L: 50 minus 10 is 40.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Cứ thấy dấu là cộng.”** Không đúng. I đứng **trước** V hoặc X thì trừ. IV là 4, còn VI mới là 6.', '“**Always add the signs**.” Wrong. An I **before** V or X is subtracted. IV is 4, while VI is 6.') },
          { type: 'callout', kind: 'myth', text: q('**“Viết ngược cũng được.”** Sai. IX là 9 còn XI là 11. Dấu nhỏ đứng trước hay sau làm đổi số.', '“**The order does not matter**.” It does. IX is 9 but XI is 11. The small sign in front or behind changes the number.') },
          { type: 'chain', title: q('Số La Mã trên mặt đồng hồ', 'Roman numerals on a clock'), items: [
            { svg: picClock, alt: q('Mặt đồng hồ ghi I đến XII bằng số La Mã, kim ngắn chỉ chỗ VII.', 'A clock dial labelled I to XII in Roman numerals; the short hand points at VII.'),
              text: q('Kim ngắn chỉ VII, tức 7 giờ.', 'The short hand is at VII, so it is 7 o’clock.') },
            { svg: picIIII, alt: q('Mặt đồng hồ La Mã, số 4 ghi IIII, kim ngắn chỉ chỗ đó.', 'A Roman clock face where the 4 is written IIII; the short hand points there.'),
              text: q('Đồng hồ thường ghi IIII, không ghi IV.', 'Clocks often write IIII, not IV.') },
            { svg: picCompare, alt: q('XIV bằng 14 và XIX bằng 19, dấu nhỏ hơn ở giữa.', 'XIV is 14 and XIX is 19, with a smaller-than sign between them.'),
              text: q('So sánh: đổi ra số, XIV bé hơn XIX.', 'To compare, translate: XIV is less than XIX.') }
          ] },
          { type: 'check', question: question('c-order', 'order', 'explain', q('Xếp ba số La Mã từ bé đến lớn.', 'Sort the three Roman numerals, smallest first.'), {
            items: [ { text: q('IV', 'IV') }, { text: q('VII', 'VII') }, { text: q('IX', 'IX') } ],
            wrongFeedback: q('Con đổi ra số trước đã: IV là 4, VII là 7, IX là 9.', 'Translate first: IV is 4, VII is 7, IX is 9.'),
            explain: q('4, 7, 9 nên thứ tự là IV, VII, IX.', '4, 7, 9, so the order is IV, VII, IX.') }) },
          { type: 'callout', kind: 'model', text: q('Bài này chỉ dùng I, V, X, L, C và các số đến 20 cùng vài số tròn chục. Số La Mã thật còn thêm vài dấu nữa.', 'Here we use only I, V, X, L, C, numbers up to 20 and a few tens. Real Roman numerals have a few more signs.') },
          { type: 'callout', kind: 'real', text: q('Nhiều mặt đồng hồ thật ghi IIII thay vì IV. Đó là thói quen của thợ làm đồng hồ, không phải cách viết thông thường.', 'Many real clock faces show IIII instead of IV. That is a watchmakers’ habit, not the usual way to write 4.') },
          { type: 'callout', kind: 'tip', text: q('Đọc chậm từ trái sang. Tìm dấu to nhất, rồi xem dấu nhỏ đứng **trước** hay **sau** để biết cộng hay trừ.', 'Read slowly from left to right. Find the biggest sign, then see whether a small sign sits **before** or **after** it.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ bốn ô: năm dấu I V X L C; trừ ở IV và IX; cộng ở XII; đồng hồ chỉ 4 giờ ghi IIII. Giữa sơ đồ là nhãn “Số La Mã”.', 'A four-cell map: the signs I V X L C; subtracting in IV and IX; adding in XII; a clock at 4 written IIII. The middle pill says “Roman numerals”.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picFive, alt: q('Năm que đếm và chữ V lớn.', 'Five sticks and a big V.'), text: q('Năm dấu cần nhớ.', 'Five signs to remember.') },
          { svg: picIV, alt: q('IV bên cạnh bốn que.', 'IV beside four sticks.'), text: q('Dấu nhỏ trước là trừ.', 'Small sign first: subtract.') },
          { svg: picAdd, alt: q('X và hai que, mũi tên sang 12.', 'X plus two sticks, arrow to 12.'), text: q('Dấu nhỏ sau là cộng.', 'Small sign after: add.') },
          { svg: picClock, alt: q('Mặt đồng hồ La Mã chỉ 7 giờ.', 'A Roman clock face showing 7 o’clock.'), text: q('Đồng hồ ghi I đến XII.', 'Clocks use I to XII.') },
          { svg: picCompare, alt: q('XIV và XIX, dấu nhỏ hơn ở giữa.', 'XIV and XIX with a less-than sign.'), text: q('Đổi ra số rồi so sánh.', 'Translate, then compare.') }
        ],
        links: [
          { lesson: 'm3-clock', note: q('Cùng mặt đồng hồ ấy: chỗ kim ngắn chỉ 7 giờ nay đọc là VII.', 'The same dial: the hour that was 7 is now read as VII.') },
          { lesson: 'm3-numbers-10000', note: q('Số La Mã và số thường cùng chỉ một số, chỉ khác kí hiệu.', 'Roman and ordinary numerals name the same number with different signs.') }
        ]
      },

      practice: {
        questions: [
          question('p-read', 'mcq', 'explain', q('Số 9 viết bằng số La Mã là gì?', 'How do you write 9 in Roman numerals?'), {
            options: [
              choice(q('IX', 'IX'), q('Đúng! 10 trừ 1 bằng 9.', 'Yes! 10 minus 1 is 9.'), true),
              choice(q('XI', 'XI'), q('XI là 11: 10 rồi thêm 1.', 'XI is 11: ten, then one more.')),
              choice(q('VII', 'VII'), q('VII là 7: 5 thêm 2.', 'VII is 7: five plus two.'))
            ],
            explain: q('Muốn có số liền trước một số tròn, đặt I trước số đó.', 'For the number just below, put I in front of it.') }),

          question('p-error', 'mcq', 'find-error', q('Mai viết số 8 là “IIX”. Mai sai chỗ nào?', 'Mai writes 8 as “IIX”. What is wrong?'), {
            options: [
              choice(q('Phải viết VIII, đặt III sau V', 'It should be VIII, with III after V'), q('Đúng! 5 rồi thêm 3 que nữa.', 'Right! Five, then three more sticks.'), true),
              choice(q('IIX cũng đúng, chỉ là cách khác', 'IIX is fine, just another way'), q('Hai dấu I ôm lấy V không phải cách viết thông thường.', 'Two Is around a V is not the usual writing.')),
              choice(q('Phải viết VIIII, thêm que là được', 'It should be VIIII, just add a stick'), q('Cách đó cũng ra 8 nhưng dài. Người ta viết VIII.', 'That also makes 8 but it is long. People write VIII.'))
            ],
            explain: q('Viết số La Mã: lấy dấu to trước, rồi thêm dấu nhỏ phía sau.', 'Start with the big sign, then add small signs behind it.') }),

          question('p-whatif', 'mcq', 'what-if', q('Nếu đổi chỗ hai dấu trong IV thành VI thì số thay đổi thế nào?', 'If you swap the signs of IV to make VI, what happens?'), {
            options: [
              choice(q('Từ 4 thành 6', '4 becomes 6'), q('Đúng! I ra sau V thì thành cộng.', 'Yes! Once the I is after V, you add.'), true),
              choice(q('Vẫn là 4', 'Still 4'), q('Vị trí đổi nghĩa: trước thì trừ, sau thì cộng.', 'Position changes the meaning: before takes away, after adds.')),
              choice(q('Thành 11', 'It becomes 11'), q('11 phải có dấu X: XI. Ở đây chỉ có I và V.', '11 needs an X: XI. Here there is only I and V.'))
            ],
            explain: q('Đổi chỗ dấu nhỏ là đổi phép tính.', 'Moving the small sign changes the sum.') }),

          question('p-yes', 'multi', 'real-world', q('Những câu nào đọc **đúng**?', 'Which statements are **correct**?'), {
            options: [
              choice(q('VII là 7', 'VII is 7'), q('Đúng: 5 + 2 = 7.', 'Right: 5 + 2 = 7.'), true),
              choice(q('IX là 9', 'IX is 9'), q('Đúng: 10 − 1 = 9.', 'Right: 10 − 1 = 9.'), true),
              choice(q('XL là 40', 'XL is 40'), q('Đúng: 50 − 10 = 40.', 'Right: 50 − 10 = 40.'), true),
              choice(q('IV là 6', 'IV is 6'), q('IV là 4. Số 6 viết là VI.', 'IV is 4. Six is written VI.')),
              choice(q('XI là 9', 'XI is 9'), q('XI là 11. Số 9 là IX.', 'XI is 11. Nine is IX.'))
            ],
            explain: q('Đọc số La Mã phải nhìn thứ tự dấu, không chỉ nhìn mặt chữ.', 'Reading needs the order of the signs, not just the letters.') }),

          question('p-sum', 'numeric', 'compute', q('Bảng A ghi XL, bảng B ghi VI. Hai số đó cộng lại là bao nhiêu?', 'Sign A shows XL and sign B shows VI. What is their total?'), {
            answer: 46, tolerance: 0,
            commonErrors: [
              { value: 10, feedback: q('10 là 4 + 6. Con phải đổi từng bảng ra số trước: XL là 40.', '10 is 4 + 6. Translate each sign first: XL is 40.') },
              { value: 64, feedback: q('64 là ghép 6 rồi 4. XL = 40 và VI = 6 nên cộng, không ghép.', '64 glues 6 and 4 together. XL = 40 and VI = 6, so add them.') }
            ],
            wrongFeedback: q('Đổi XL ra 40, VI ra 6, rồi cộng hai số.', 'Change XL to 40 and VI to 6, then add.'),
            explain: q('40 + 6 = 46.', '40 + 6 = 46.') }),

          question('p-connect', 'mcq', 'connect', q('Bài xem đồng hồ: kim ngắn chỉ 7 giờ. Mặt đồng hồ La Mã ghi chỗ ấy là gì?', 'From the clock lesson: the short hand shows 7 o’clock. What does a Roman dial write there?'), {
            options: [
              choice(q('VII', 'VII'), q('Đúng: 5 + 2 = 7.', 'Right: 5 + 2 = 7.'), true),
              choice(q('IV', 'IV'), q('IV ở chỗ 4 giờ, bên trái mặt đồng hồ.', 'IV sits at 4 o’clock, on the left of that spot.')),
              choice(q('XVII', 'XVII'), q('XVII là 17, mặt đồng hồ chỉ có 12 số.', 'XVII is 17, and a dial only has 12 numbers.'))
            ],
            explain: q('Hai bài dùng cùng một mặt số, chỉ khác cách ghi.', 'Both lessons use the same dial, only the writing differs.') })
        ]
      },

      apply: {
        intro: q('Số La Mã sống ở những chỗ con gặp mỗi ngày: đồng hồ, mục lục sách, số chương.', 'Roman numerals live where you look every day: clocks, contents pages, chapter numbers.'),
        figure: { svg: picIIII, alt: q('Mặt đồng hồ La Mã chỉ 4 giờ, số 4 ghi IIII.', 'A Roman clock face at 4 o’clock, the 4 written IIII.') },
        questions: [
          question('a-clock', 'mcq', 'real-world', q('Đồng hồ nhà con chỉ IIII giờ. Lúc đó là mấy giờ?', 'Your clock shows IIII. What time is it?'), {
            options: [
              choice(q('4 giờ', '4 o’clock'), q('Đúng! Thợ đồng hồ ghi 4 là IIII.', 'Right! Watchmakers write 4 as IIII.'), true),
              choice(q('3 giờ', '3 o’clock'), q('Đếm cả bốn vạch, con nhé. IIII là 4.', 'Count all four marks. IIII is 4.')),
              choice(q('5 giờ', '5 o’clock'), q('Số 5 trên đồng hồ ghi V, không có vạch dọc.', 'The 5 on a dial is V, no straight sticks.'))
            ],
            explain: q('Trên mặt đồng hồ, IIII cũng là số 4.', 'On a clock face, IIII is still 4.') }),

          question('a-next', 'mcq', 'real-world', q('Mục lục ghi chương con đang đọc là X. Chương sau là chương mấy?', 'The contents page says your chapter is X. What is the next chapter?'), {
            options: [
              choice(q('11', '11'), q('Đúng! X là 10, chương sau thêm I: XI.', 'Yes! X is 10; the next chapter adds I: XI.'), true),
              choice(q('9', '9'), q('9 là chương trước, viết IX.', '9 is the chapter before it, written IX.')),
              choice(q('20', '20'), q('20 là XX, tức hai chữ X cạnh nhau.', '20 is XX, two X signs side by side.'))
            ],
            explain: q('Sau X một số là XI, tức 11.', 'One after X is XI, which is 11.') }),

          question('a-sort', 'classify', 'real-world', q('Ghép mỗi số La Mã vào ô đúng.', 'Put each Roman numeral in the right box.'), {
            buckets: [
              { id: 'small', label: q('bé hơn 10', 'under 10') },
              { id: 'mid', label: q('từ 10 đến 20', '10 to 20') },
              { id: 'big', label: q('lớn hơn 20', 'over 20') }
            ],
            items: [
              { text: q('IV', 'IV'), bucket: 'small', feedback: q('IV là 4, bé hơn 10.', 'IV is 4, under 10.') },
              { text: q('XI', 'XI'), bucket: 'mid', feedback: q('XI là 11, nằm trong 10 đến 20.', 'XI is 11, inside 10 to 20.') },
              { text: q('XL', 'XL'), bucket: 'big', feedback: q('XL là 40, lớn hơn 20.', 'XL is 40, over 20.') },
              { text: q('VIII', 'VIII'), bucket: 'small', feedback: q('VIII là 8.', 'VIII is 8.') },
              { text: q('XVII', 'XVII'), bucket: 'mid', feedback: q('XVII là 17.', 'XVII is 17.') },
              { text: q('LX', 'LX'), bucket: 'big', feedback: q('LX là 60: 50 thêm 10.', 'LX is 60: 50 plus 10.') }
            ],
            explain: q('Đổi ra số rồi mới biết số đó ở khoảng nào.', 'Translate first, then see which range the number is in.') })
        ],
        mission: q('Cùng người lớn tìm 3 chỗ ghi số La Mã trong nhà: mặt đồng hồ, mục lục sách, trang cuối quyển truyện. Chép lại rồi đổi ra số thường. Không tự tháo đồng hồ.', 'With a grown-up, find 3 Roman numerals at home: a clock face, a book’s contents page, the last page of a story. Copy them and write the ordinary number. Do not take a clock apart.')
      },

      review: {
        cards: [
          { id: 'r-signs', front: q('Bốn dấu I, V, X, L chỉ những số nào?', 'Which numbers do I, V, X and L stand for?'), back: q('I = 1, V = 5, X = 10, L = 50. Thêm C = 100.', 'I = 1, V = 5, X = 10, L = 50. And C = 100.') },
          { id: 'r-four', front: q('Vì sao IV là 4 mà không phải 6?', 'Why is IV 4 and not 6?'), back: q('I đứng trước V thì trừ: 5 − 1 = 4.', 'An I before a V is subtracted: 5 − 1 = 4.'), figure: { svg: picIV, alt: q('IV và bốn que đếm.', 'IV and four sticks.') } },
          { id: 'r-six', front: q('Số 6 viết thế nào? Vì sao khác IV?', 'How do you write 6? Why is it not like IV?'), back: q('VI. I đứng sau V thì cộng: 5 + 1 = 6.', 'VI. An I after a V is added: 5 + 1 = 6.') },
          { id: 'r-nine', front: q('Viết số 9 và giải thích.', 'Write 9 and explain it.'), back: q('IX, tức 10 trừ 1.', 'IX, which is 10 minus 1.') },
          { id: 'r-xl', front: q('XL là bao nhiêu? Vì sao?', 'How much is XL? Why?'), back: q('40, vì X đứng trước L: 50 − 10.', '40, because X sits before L: 50 − 10.') },
          { id: 'r-order', front: q('IX và XI khác nhau thế nào?', 'How do IX and XI differ?'), back: q('IX là 9, XI là 11. Thứ tự dấu làm đổi số.', 'IX is 9, XI is 11. The order changes the number.'), figure: { svg: picOrder, alt: q('IX bằng 9, XI bằng 11.', 'IX is 9, XI is 11.') } },
          { id: 'r-clock', front: q('Vì sao nhiều đồng hồ ghi IIII?', 'Why do many clocks write IIII?'), back: q('Đó là thói quen của thợ đồng hồ. IIII vẫn là 4.', 'It is a watchmakers’ habit. IIII is still 4.'), figure: { svg: picIIII, alt: q('Mặt đồng hồ ghi IIII ở chỗ 4 giờ.', 'A clock face with IIII at the 4.') } },
          { id: 'r-compare', front: q('Muốn so sánh XIV và XIX, làm thế nào?', 'How do you compare XIV and XIX?'), back: q('Đổi ra số: 14 và 19, nên XIV bé hơn XIX.', 'Translate: 14 and 19, so XIV is smaller.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* TODO: đối chiếu SGK Toán 3 (không có trong máy) */
