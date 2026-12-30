/* [Qoder-dot9] m3-roman — Số La Mã: I V X, đọc–viết 1–20, IV = 4, IX = 9,
 * mặt đồng hồ số La Mã, so sánh hai số La Mã (Toán 3). Hình trước, chữ sau (SPEC §21).
 * Bài tự viết, tự vẽ. Lớp 3 chỉ học I, V, X trong phạm vi 20 (Toán 3 KNTT Bài 47); L, C, D, M để lớp 6.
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
      p = ON(cx, cy, R - 32, i * 30);
      s += '<text x="' + p.x + '" y="' + (p.y + 8) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + (i === hot ? DPURPLE : INK) + '">' + FACE(i) + '</text>';
    }
    p = ON(cx, cy, R * 0.5, hour * 30);
    return s + '<line x1="' + cx + '" y1="' + cy + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + ORANGE + '" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="' + INK + '"/>';
  }
  /* mặt đồng hồ có cả hai kim: kim ngắn theo giờ và phút (h + m/60), kim dài theo phút. Góc tính bằng onCircle. */
  function clockAt(cx, cy, R, h, m) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 6) + '" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>', i, p;
    for (i = 1; i <= 12; i++) {
      p = ON(cx, cy, R - 30, i * 30);
      s += '<text x="' + p.x + '" y="' + (p.y + 7) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + FACE(i) + '</text>';
    }
    var hp = ON(cx, cy, R * 0.4, (h % 12 + m / 60) * 30), mp = ON(cx, cy, R * 0.56, m * 6);
    return s + '<line data-hand="minute" x1="' + cx + '" y1="' + cy + '" x2="' + mp.x + '" y2="' + mp.y + '" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
      '<line data-hand="hour" x1="' + cx + '" y1="' + cy + '" x2="' + hp.x + '" y2="' + hp.y + '" stroke="' + ORANGE + '" stroke-width="8" stroke-linecap="round"/>' +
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
    T(200, 184, '5 trừ 1 là 4', '5 minus 1 is 4', { size: 26, weight: 800, fill: DPURPLE }));

  /* 4) IX = 10 - 1 */
  var picIX = pic(sign(90, 100, 'IX', 62) + sticks(200, 20, 5) + sticks(200, 64, 4) +
    '<g opacity="0.35">' + sticks(280, 64, 1) + '</g>' +
    '<path d="M274,62 L296,100 M296,62 L274,100" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' +
    T(250, 130, 'bỏ 1 que', 'take 1 away', { size: 22, weight: 800, fill: RED }) +
    BIG(200, 204, '10 − 1 = 9', DPURPLE), 224);

  /* 5) XII = 10 + 2 */
  var picAdd = pic(sign(80, 96, 'X', 62, INK) + sticks(150, 60, 2) + AR(215, 82, 250, 82, MUTED) + sign(310, 96, '12', 48, GREEN) +
    BIG(200, 190, '10 + 2 = 12', GREEN));

  /* 6) đổi chỗ thì đổi số */
  var picOrder = pic(sign(95, 92, 'IX', 56, DPURPLE) + T(95, 130, 'là 9', 'is 9', { size: 24, weight: 800, fill: INK }) +
    sign(300, 92, 'XI', 56, BLUE) + T(300, 130, 'là 11', 'is 11', { size: 24, weight: 800, fill: INK }) +
    T(200, 94, 'khác', 'not', { size: 24, weight: 800, fill: RED }) +
    T(200, 184, 'IX khác XI', 'IX is not XI', { size: 26, weight: 800, fill: RED }));

  /* 7) XIX = 10 + 9 */
  var picXIX = pic(sign(96, 96, 'XIX', 58) + T(270, 74, 'X = 10', 'X = 10', { size: 24, weight: 800, fill: INK }) +
    T(270, 116, 'IX = 9', 'IX = 9', { size: 24, weight: 800, fill: INK }) +
    BIG(200, 190, '10 + 9 = 19', DPURPLE));

  /* 8) đồng hồ chỉ 7 giờ */
  var picClock = pic(dial(118, 120, 102, 7, 7) + sign(300, 96, 'VII', 46) +
    T(300, 150, '7 giờ', '7 o’clock', { size: 24, weight: 800, fill: GREEN }), 240);

  /* 9) số 4 trên đồng hồ ghi IIII */
  var picIIII = pic(dial(118, 120, 102, 4, 4) + sign(306, 92, 'IIII', 40) +
    T(306, 146, 'cũng là số IV', 'same as IV', { size: 24, weight: 800, fill: GREEN }), 240);

  /* 10) câu biến thể đọc giờ: 11 giờ đúng, 7 giờ 30 phút (dùng cho luyện và hỏi lại) */
  var picEleven = pic(clockAt(200, 120, 102, 11, 0), 240);
  var picHalfSeven = pic(clockAt(200, 120, 102, 7, 30), 240);
  var picEight = pic(clockAt(200, 120, 102, 8, 0), 240);

  /* 10) so sánh XIV và XIX */
  var picCompare = pic(sign(95, 84, 'XIV', 48, PURPLE) + T(95, 122, '14', '14', { size: 26, weight: 800, fill: INK }) +
    sign(300, 84, 'XIX', 48, PURPLE) + T(300, 122, '19', '19', { size: 26, weight: 800, fill: INK }) +
    '<text x="200" y="94" text-anchor="middle" font-size="44" font-weight="800" fill="' + BLUE + '">&lt;</text>' +
    BIG(200, 190, '14 < 19', BLUE));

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
    return '<rect x="' + x + '" y="' + y + '" width="368" height="176" rx="18" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<g transform="translate(' + (x + 59) + ' ' + y + ')">' + inner + '</g>' +
      T(x + 184, y + 144, title[0], title[1], { size: 22, weight: 800, fill: stroke });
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
    var s = '<svg viewBox="0 0 400 864" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="864" fill="#f8fafc"/>';
    s += '<rect x="64" y="16" width="272" height="68" rx="34" fill="' + PURPLE + '"/>' +
      T(200, 44, 'SỐ LA MÃ', 'ROMAN NUMERALS', { size: 24, weight: 800, fill: '#ffffff' });
    s += cell(16, 100, sticks(26, 40, 3) + BIG(160, 66, 'I  V  X', DPURPLE) + BIG(160, 106, '1  5  10', INK), ['ba dấu, số đến 20', 'three signs, up to 20'], '#eef2ff', DPURPLE);
    s += cell(16, 290, sign(78, 74, 'IV', 46) + T(78, 104, '4', '4', { size: 24, weight: 800, fill: INK }) +
      sign(178, 74, 'IX', 46) + T(178, 104, '9', '9', { size: 24, weight: 800, fill: INK }), ['nhỏ trước: trừ', 'small in front: minus'], '#fff7ed', ORANGE);
    s += cell(16, 480, sign(70, 92, 'XII', 44) + T(180, 92, '= 12', '= 12', { size: 28, weight: 800, fill: GREEN }), ['nhỏ sau: cộng', 'small behind: plus'], '#f0fdf4', GREEN);
    s += cell(16, 670, miniDial(72, 66, 50, 4) + '<path d="M112,92 L148,104" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="6 5"/>' +
      sign(196, 112, 'IIII', 34), ['đồng hồ hay ghi IIII', 'clocks often write IIII'], '#fef2f2', RED);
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
    version: 8,
    owner: 'Qoder-dot9',
    minutes: 20,
    summary: q('“Chương IV” là chương 4 chứ không phải 6. Con học đọc, viết và so sánh số La Mã, cả trên mặt đồng hồ.', '“Chapter IV” is chapter 4, not 6. Read, write and compare Roman numerals, even on a clock face.'),

    terms: [
      { vi: 'số La Mã', en: 'Roman numeral', note: q('cách viết số bằng chữ cái La Mã', 'writing numbers with Roman letters') },
      { vi: 'I, V, X', en: 'I, V, X', note: q('lần lượt là 1, 5, 10', 'they stand for 1, 5, 10') },
      { vi: 'đứng trước thì trừ', en: 'in front means take away', note: q('IV là 5 − 1 = 4', 'IV is 5 − 1 = 4') },
      { vi: 'đứng sau thì cộng', en: 'behind means add', note: q('VI là 5 + 1 = 6', 'VI is 5 + 1 = 6') },
      { vi: 'mặt đồng hồ số La Mã', en: 'Roman clock face', note: q('chỗ số 4 thường ghi IIII', 'the 4 is often written IIII') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Đọc số La Mã I đến XII trên mặt đồng hồ', en: 'Reading Roman numerals I to XII on a clock face' },
        url: 'https://www.youtube.com/watch?v=6VnQ8wXMyy0' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình: I, V, X và cách ghép cộng, trừ', en: 'Cartoon: I, V, X and adding or taking away' },
        url: 'https://www.youtube.com/watch?v=QW_SF3hO7rU' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Luyện đọc, viết số La Mã đến 20', en: 'Reading and writing Roman numerals to 20' },
        url: 'https://www.youtube.com/watch?v=4OyhPXRNBMI' },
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
          { id: 'nineteen', auto: true, text: q('Chọn số 19, xếp rồi kiểm tra. 19 là 10 và 9.', 'Pick 19, build it, then check. 19 is 10 and 9.') },
          { id: 'clock', auto: true, text: q('Sang bàn “Đồng hồ”, đọc đúng giờ ở hai chỗ khác nhau.', 'At the Clock bench, read two different hours correctly.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Lớp 3 dùng ba dấu La Mã: **I, V, X**. Ta đọc từ trái sang phải.', 'In grade 3 we use three Roman signs: **I, V, X**. Read them left to right.') },
          { type: 'chain', title: q('Vì sao IV là 4?', 'Why is IV four?'), items: [
            { svg: picSticks, alt: q('Một, hai, ba que đếm, bên cạnh là I, II, III.', 'One, two and three counting sticks, next to I, II, III.'),
              text: q('Người xưa đếm que: I, II, III.', 'People first counted sticks: I, II, III.') },
            { svg: picFive, alt: q('Năm que đếm, mũi tên chỉ sang chữ V lớn.', 'Five counting sticks, an arrow points to a big V.'),
              text: q('Năm que viết gọn lại thành V.', 'Five sticks get written short: V.') },
            { svg: picIV, alt: q('Chữ IV lớn bên cạnh 4 que đếm. 5 trừ 1 bằng 4.', 'A big IV beside four sticks. 5 minus 1 is 4.'),
              text: q('I trước V: lấy 5 trừ 1.', 'I before V: take 1 from 5.') },
            { svg: picIX, alt: q('Chữ IX lớn bên cạnh 10 que, một que bị gạch bỏ. 10 trừ 1 bằng 9.', 'A big IX beside ten sticks, one crossed out. 10 minus 1 is 9.'),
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
            { svg: picXIX, alt: q('Chữ XIX lớn, bên cạnh ghi X bằng 10 và IX bằng 9.', 'A big XIX beside X = 10 and IX = 9.'),
              text: q('XIX: X là 10, IX là 9, được 19.', 'XIX: X is 10, IX is 9, so 19.') }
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
          { type: 'callout', kind: 'model', text: q('Lớp 3 chỉ dùng I, V, X và các số từ 1 đến 20. Số La Mã còn có dấu khác cho số lớn hơn, lên lớp 6 con học tiếp.', 'Grade 3 uses only I, V, X and the numbers 1 to 20. Bigger numbers have other signs; you meet them in grade 6.') },
          { type: 'callout', kind: 'real', text: q('Nhiều mặt đồng hồ thật ghi IIII thay vì IV. Đó là thói quen của thợ làm đồng hồ, không phải cách viết thông thường.', 'Many real clock faces show IIII instead of IV. That is a watchmakers’ habit, not the usual way to write 4.') },
          { type: 'callout', kind: 'tip', text: q('Đọc chậm từ trái sang. Tìm dấu to nhất, rồi xem dấu nhỏ đứng **trước** hay **sau** để biết cộng hay trừ.', 'Read slowly from left to right. Find the biggest sign, then see whether a small sign sits **before** or **after** it.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ bốn ô: ba dấu I V X là 1, 5, 10; trừ ở IV và IX; cộng ở XII; đồng hồ ghi IIII ở vị trí số IV. Giữa sơ đồ là nhãn “Số La Mã”.', 'A four-cell map: the signs I V X are 1, 5, 10; subtracting in IV and IX; adding in XII; a clock showing IIII at the IV position. The middle pill says “Roman numerals”.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picFive, alt: q('Năm que đếm và chữ V lớn.', 'Five sticks and a big V.'), text: q('Ba dấu: I, V, X.', 'Three signs: I, V, X.') },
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
              choice(q('IIX cũng đúng, chỉ là cách khác', 'IIX is fine, just another way'), q('Chỉ được đặt một dấu I trước X, như IX là 9. IIX không phải cách viết số La Mã.', 'Only one I may stand before X, as in IX = 9. IIX is not a Roman numeral.')),
              choice(q('Phải viết VIIII, thêm que là được', 'It should be VIIII, just add a stick'), q('VIIII là 5 + 4 = 9, không phải 8. Con đếm lại số dấu I sau V nhé.', 'VIIII has four Is, making 5 + 4 = 9, not 8. Recount how many Is you need.'))
            ],
            explain: q('Viết số La Mã: lấy dấu to trước, rồi thêm dấu nhỏ phía sau.', 'Start with the big sign, then add small signs behind it.') }),

          question('p-whatif', 'mcq', 'what-if', q('Nếu đổi chỗ hai dấu trong IV thành VI thì số thay đổi thế nào?', 'If you swap the signs of IV to make VI, what happens?'), {
            options: [
              choice(q('Từ 4 thành 6', 'It becomes 6'), q('Đúng! I ra sau V thì thành cộng.', 'Yes! Once the I is after V, you add.'), true),
              choice(q('Vẫn là số 4', 'It stays 4'), q('Vị trí đổi nghĩa: trước thì trừ, sau thì cộng.', 'Position changes the meaning: before takes away, after adds.')),
              choice(q('Từ 4 thành 11', 'It becomes 11'), q('11 phải có dấu X: XI. Ở đây chỉ có I và V.', '11 needs an X: XI. Here there is only I and V.'))
            ],
            explain: q('Đổi chỗ dấu nhỏ là đổi phép tính.', 'Moving the small sign changes the sum.') }),

          question('p-yes', 'multi', 'real-world', q('Những câu nào đọc **đúng**?', 'Which statements are **correct**?'), {
            options: [
              choice(q('VII là 7', 'VII is 7'), q('Đúng: 5 + 2 = 7.', 'Right: 5 + 2 = 7.'), true),
              choice(q('IX là 9', 'IX is 9'), q('Đúng: 10 − 1 = 9.', 'Right: 10 − 1 = 9.'), true),
              choice(q('XIX là 19', 'XIX is 19'), q('Đúng: 10 + 9 = 19.', 'Right: 10 + 9 = 19.'), true),
              choice(q('IV là 6', 'IV is 6'), q('IV là 4. Số 6 viết là VI.', 'IV is 4. Six is written VI.')),
              choice(q('XI là 9', 'XI is 9'), q('XI là 11. Số 9 là IX.', 'XI is 11. Nine is IX.'))
            ],
            explain: q('Đọc số La Mã phải nhìn thứ tự dấu, không chỉ nhìn mặt chữ.', 'Reading needs the order of the signs, not just the letters.') }),

          question('p-sum', 'numeric', 'compute', q('Bảng A ghi XIV, bảng B ghi VI. Hai số đó cộng lại là bao nhiêu?', 'Sign A shows XIV and sign B shows VI. What is their total?'), {
            answer: 20, tolerance: 0,
            commonErrors: [
              { value: 22, feedback: q('22 là đọc XIV thành 10 + 1 + 5 = 16, rồi 16 + 6. I đứng trước V thì trừ: XIV là 14.', '22 reads XIV as 10 + 1 + 5 = 16, then 16 + 6. An I before V is taken away: XIV is 14.') },
              { value: 18, feedback: q('18 là đọc VI thành 4, rồi 14 + 4. I đứng sau V thì cộng: VI là 6.', '18 reads VI as 4, then 14 + 4. An I after V is added: VI is 6.') }
            ],
            wrongFeedback: q('Đổi XIV ra 14, VI ra 6, rồi cộng hai số.', 'Change XIV to 14 and VI to 6, then add.'),
            explain: q('14 + 6 = 20, viết La Mã là XX.', '14 + 6 = 20, in Roman numerals XX.') }),

          Object.assign(question('p-connect', 'mcq', 'connect', q('Bài xem đồng hồ: kim ngắn chỉ 7 giờ. Mặt đồng hồ La Mã ghi chỗ ấy là gì?', 'From the clock lesson: the short hand shows 7 o’clock. What does a Roman dial write there?'), {
            options: [
              choice(q('VII', 'VII'), q('Đúng: 5 + 2 = 7.', 'Right: 5 + 2 = 7.'), true),
              choice(q('IV', 'IV'), q('IV là 4. Chỗ 4 giờ ở bên phải mặt đồng hồ, còn 7 giờ ở dưới bên trái.', 'IV is 4. The 4 sits on the right of the dial; 7 is low on the left.')),
              choice(q('XVII', 'XVII'), q('XVII là 17, mặt đồng hồ chỉ có 12 số.', 'XVII is 17, and a dial only has 12 numbers.'))
            ],
            explain: q('Hai bài dùng cùng một mặt số, chỉ khác cách ghi.', 'Both lessons use the same dial, only the writing differs.') }), { kind: 'connect', figure: { svg: "<svg viewBox=\"0 0 400 398\" role=\"img\" aria-label=\"Sơ đồ nối mặt đồng hồ số thường với mặt đồng hồ số La Mã tại vị trí 7 giờ\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"166\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Mặt đồng hồ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Clock face</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Kim ngắn chỉ số 7</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Short hand points to 7</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">7 = 5 + 2</text><path d=\"M200,186 L200,214 M193,205 L200,214 L207,205\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"220\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"254\" font-size=\"22\">Số La Mã trên đồng hồ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"18\">Roman clock numeral</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"311\" font-size=\"24\">V + II = ?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"343\" font-size=\"22\">V là 5, II là 2</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"18\">V is 5, II is 2</text></g></svg>", alt: {"vi":"Kim ngắn chỉ số 7. 7 bằng 5 cộng 2. V là 5, II là 2, V cộng II viết là gì?","en":"The short hand points to 7. 7 is 5 plus 2. V is 5 and II is 2, so how is V plus II written?"} } }),

          question('p-clock-eleven', 'mcq', 'real-world', q('Đồng hồ chỉ mấy giờ?', 'What time does the clock show?'), {
            figure: { svg: picEleven, alt: q('Đồng hồ số La Mã, kim ngắn chỉ XI, kim dài chỉ XII.', 'A Roman numeral clock; the short hand points to XI, the long hand to XII.') },
            options: [
              choice(q('11 giờ', '11 o’clock'), q('Đúng! XI là 10 thêm 1, kim dài ở XII là giờ đúng.', 'Right! XI is 10 plus 1, and the long hand at XII means exactly on the hour.'), true),
              choice(q('9 giờ', '9 o’clock'), q('Con đọc nhầm XI thành IX rồi. I đứng sau X là phép cộng, con tính lại giờ nhé.', 'You read XI as IX. When I follows X you add, so work out the hour again.')),
              choice(q('12 giờ', '12 o’clock'), q('XII là chỗ kim dài. Giờ phải nhìn kim ngắn, kim ngắn chỉ XI.', 'XII is where the long hand is. The hour is read from the short hand, at XI.'))
            ],
            explain: q('Kim ngắn chỉ XI, tức 11. Kim dài chỉ XII nên là 11 giờ đúng.', 'The short hand is at XI, which is 11. The long hand is at XII, so it is 11 o’clock.') }),

          question('p-clock-half', 'mcq', 'real-world', q('Đồng hồ chỉ mấy giờ?', 'What time does the clock show?'), {
            figure: { svg: picHalfSeven, alt: q('Đồng hồ số La Mã, kim ngắn ở giữa VII và VIII, kim dài chỉ VI.', 'A Roman numeral clock; the short hand is between VII and VIII, the long hand at VI.') },
            options: [
              choice(q('7 giờ 30 phút', '7:30'), q('Đúng! Kim ngắn vừa qua VII, kim dài chỉ VI là 30 phút.', 'Right! The short hand has just passed VII; the long hand at VI means 30 minutes.'), true),
              choice(q('8 giờ 30 phút', '8:30'), q('Kim ngắn chưa tới VIII. Kim ngắn ở giữa hai số thì lấy số kim vừa đi qua: VII.', 'The short hand has not reached VIII. Between two numbers, take the one it has just passed: VII.')),
              choice(q('6 giờ 35 phút', '6:35'), q('Con đổi chỗ hai kim. Kim ngắn chỉ giờ, kim dài chỉ phút.', 'You swapped the hands. The short hand shows hours, the long hand minutes.'))
            ],
            explain: q('Kim ngắn ở giữa VII và VIII là 7 giờ. Kim dài chỉ VI là 30 phút.', 'Short hand between VII and VIII: 7. Long hand at VI: 30 minutes.') })
        ]
      },

      apply: {
        intro: q('Số La Mã sống ở những chỗ con gặp mỗi ngày: đồng hồ, mục lục sách, số chương.', 'Roman numerals live where you look every day: clocks, contents pages, chapter numbers.'),
        figure: { svg: picIIII, alt: q('Mặt đồng hồ La Mã ghi IIII thay cho IV.', 'A Roman clock face showing IIII instead of IV.') },
        questions: [
          question('a-clock', 'mcq', 'real-world', q('Đồng hồ nhà con chỉ IIII giờ. Lúc đó là mấy giờ?', 'Your clock shows IIII. What time is it?'), {
            options: [
              choice(q('4 giờ', '4 o’clock'), q('Đúng! Thợ đồng hồ ghi 4 là IIII.', 'Right! Watchmakers write 4 as IIII.'), true),
              choice(q('3 giờ', '3 o’clock'), q('Con đếm lại cả bốn vạch nhé, trên mặt đồng hồ mỗi vạch tính là 1.', 'Count all four strokes carefully; each stroke on the clock face stands for 1.')),
              choice(q('5 giờ', '5 o’clock'), q('Số 5 trên đồng hồ ghi V, không có vạch dọc.', 'The 5 on a dial is V, no straight sticks.'))
            ],
            explain: q('Trên mặt đồng hồ, IIII cũng là số 4.', 'On a clock face, IIII is still 4.') }),

          question('a-clock-later', 'mcq', 'real-world', q('Đồng hồ đang chỉ 8 giờ. Hai giờ nữa mẹ đón con. Lúc đó kim ngắn chỉ chữ số La Mã nào?', 'The clock shows 8 o’clock. Mum picks you up in two hours. Which Roman numeral will the short hand point to then?'), {
            figure: { svg: picEight, alt: q('Đồng hồ số La Mã chỉ 8 giờ: kim ngắn chỉ VIII, kim dài chỉ XII.', 'A Roman numeral clock at 8 o’clock: the short hand at VIII, the long hand at XII.') },
            options: [
              choice(q('X', 'X'), q('Đúng! 8 + 2 = 10, mặt đồng hồ ghi 10 là X.', 'Right! 8 + 2 = 10, and the dial writes 10 as X.'), true),
              choice(q('VI', 'VI'), q('VI là 6, tức lùi 2 giờ. Hai giờ nữa là đi tiếp: 8 + 2 = 10.', 'VI is 6, two hours earlier. Two hours later goes forward: 8 + 2 = 10.')),
              choice(q('XII', 'XII'), q('XII là chỗ kim dài lúc giờ đúng. Con tìm chữ số La Mã cho giờ mới của kim ngắn.', 'XII is where the minute hand points on the hour. Find the Roman numeral for the new hour.'))
            ],
            explain: q('8 giờ thêm 2 giờ là 10 giờ. Kim ngắn chỉ X.', '8 o’clock plus 2 hours is 10 o’clock. The short hand points to X.') }),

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
              { id: 'mid', label: q('từ 10 đến 15', '10 to 15') },
              { id: 'big', label: q('từ 16 đến 20', '16 to 20') }
            ],
            items: [
              { text: q('IV', 'IV'), bucket: 'small', feedback: q('IV là 4, bé hơn 10.', 'IV is 4, under 10.') },
              { text: q('XI', 'XI'), bucket: 'mid', feedback: q('XI là 11: 10 thêm 1.', 'XI is 11: 10 plus 1.') },
              { text: q('XIX', 'XIX'), bucket: 'big', feedback: q('XIX là 19: X rồi IX.', 'XIX is 19: X, then IX.') },
              { text: q('VIII', 'VIII'), bucket: 'small', feedback: q('VIII là 8.', 'VIII is 8.') },
              { text: q('XIV', 'XIV'), bucket: 'mid', feedback: q('XIV là 14: X rồi IV.', 'XIV is 14: X, then IV.') },
              { text: q('XX', 'XX'), bucket: 'big', feedback: q('XX là 20: hai chữ X.', 'XX is 20: two Xs.') }
            ],
            explain: q('Đổi ra số rồi mới biết số đó ở khoảng nào.', 'Translate first, then see which range the number is in.') })
        ],
        mission: q('Cùng người lớn tìm 3 chỗ ghi số La Mã trong nhà: mặt đồng hồ, mục lục sách, trang cuối quyển truyện. Chép lại rồi đổi ra số thường. Không tự tháo đồng hồ.', 'With a grown-up, find 3 Roman numerals at home: a clock face, a book’s contents page, the last page of a story. Copy them and write the ordinary number. Do not take a clock apart.')
      },

      review: {
        cards: [
          { id: 'r-signs', front: q('Ba dấu I, V, X chỉ những số nào?', 'Which numbers do I, V and X stand for?'), back: q('I = 1, V = 5, X = 10.', 'I = 1, V = 5, X = 10.') },
          { id: 'r-four', front: q('Vì sao IV là 4 mà không phải 6?', 'Why is IV 4 and not 6?'), back: q('I đứng trước V thì trừ: 5 − 1 = 4.', 'An I before a V is subtracted: 5 − 1 = 4.'), figure: { svg: picIV, alt: q('IV và bốn que đếm.', 'IV and four sticks.') } },
          { id: 'r-six', front: q('Số 6 viết thế nào? Vì sao khác IV?', 'How do you write 6? Why is it not like IV?'), back: q('VI. I đứng sau V thì cộng: 5 + 1 = 6.', 'VI. An I after a V is added: 5 + 1 = 6.') },
          { id: 'r-nine', front: q('Viết số 9 và giải thích.', 'Write 9 and explain it.'), back: q('IX, tức 10 trừ 1.', 'IX, which is 10 minus 1.') },
          { id: 'r-xix', front: q('XIX là bao nhiêu? Vì sao?', 'How much is XIX? Why?'), back: q('19: X là 10, IX là 9, 10 + 9 = 19.', '19: X is 10, IX is 9, 10 + 9 = 19.'), figure: { svg: picXIX, alt: q('XIX bằng 10 cộng 9.', 'XIX is 10 plus 9.') } },
          { id: 'r-order', front: q('IX và XI khác nhau thế nào?', 'How do IX and XI differ?'), back: q('IX là 9, XI là 11. Thứ tự dấu làm đổi số.', 'IX is 9, XI is 11. The order changes the number.'), figure: { svg: picOrder, alt: q('IX bằng 9, XI bằng 11.', 'IX is 9, XI is 11.') } },
          { id: 'r-clock', front: q('Vì sao nhiều đồng hồ ghi IIII?', 'Why do many clocks write IIII?'), back: q('Đó là thói quen của thợ đồng hồ. IIII vẫn là 4.', 'It is a watchmakers’ habit. IIII is still 4.'), figure: { svg: picIIII, alt: q('Mặt đồng hồ ghi IIII ở chỗ 4 giờ.', 'A clock face with IIII at the 4.') } },
          { id: 'r-compare', front: q('Muốn so sánh XIV và XIX, làm thế nào?', 'How do you compare XIV and XIX?'), back: q('Đổi ra số: 14 và 19, nên XIV bé hơn XIX.', 'Translate: 14 and 19, so XIV is smaller.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* Vị trí trong chương trình (rà 05/12/2026): Toán 3 KNTT tập hai, Bài 47 “Làm quen với chữ số La Mã” (I, V, X; số đến 20). */
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-roman", {
 "figures": {
  "p-read": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"44\" y=\"64\" width=\"112\" height=\"92\" rx=\"14\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#2563eb\">9</text><line x1=\"168\" y1=\"110\" x2=\"224\" y2=\"110\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"232,110 224,113.6 224,106.4\" fill=\"#ea580c\"/><rect x=\"244\" y=\"64\" width=\"112\" height=\"92\" rx=\"14\" fill=\"#fef3c7\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/><text x=\"300\" y=\"124\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Số 9 nối mũi tên sang khung số La Mã dấu hỏi",
    "en": "Number 9 arrow to Roman numeral question box"
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"38\" y=\"52\" width=\"276\" height=\"114\" rx=\"14\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"176\" y=\"122\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#dc2626\">8 = IIX ?</text><circle cx=\"348\" cy=\"66\" r=\"22\" fill=\"#ea580c\"/><text x=\"348\" y=\"74\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Thẻ bài Mai viết 8 = IIX ? kèm dấu chấm hỏi",
    "en": "Mai card 8 = IIX ? with question mark"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"34\" y=\"52\" width=\"124\" height=\"90\" rx=\"14\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"96\" y=\"110\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#2563eb\">IV</text><text x=\"96\" y=\"182\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text><line x1=\"168\" y1=\"96\" x2=\"224\" y2=\"96\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"232,96 224,99.6 224,92.4\" fill=\"#ea580c\"/><rect x=\"242\" y=\"52\" width=\"124\" height=\"90\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"304\" y=\"110\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#16a34a\">VI</text><text x=\"304\" y=\"182\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Đổi chỗ thẻ IV thành VI hỏi giá trị",
    "en": "Swapping IV to VI asking values"
   }
  },
  "a-clock": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"156\" cy=\"112\" r=\"88\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"156.0\" y=\"50.0\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">XII</text><text x=\"190.0\" y=\"59.1\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">I</text><text x=\"214.9\" y=\"84.0\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">II</text><text x=\"224.0\" y=\"118.0\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">III</text><text x=\"214.9\" y=\"152.0\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">IIII</text><text x=\"190.0\" y=\"176.9\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">V</text><text x=\"156.0\" y=\"186.0\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">VI</text><text x=\"122.0\" y=\"176.9\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">VII</text><text x=\"97.1\" y=\"152.0\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">VIII</text><text x=\"88.0\" y=\"118.0\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">IX</text><text x=\"97.1\" y=\"84.0\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">X</text><text x=\"122.0\" y=\"59.1\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">XI</text><line x1=\"156\" y1=\"112\" x2=\"156\" y2=\"56\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"156\" y1=\"112\" x2=\"192\" y2=\"133\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"156\" cy=\"112\" r=\"5\" fill=\"#1e293b\"/><rect x=\"266\" y=\"76\" width=\"116\" height=\"72\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"324\" y=\"110\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">? giờ</text><text class=\"en\" x=\"324\" y=\"135\" text-anchor=\"middle\" font-size=\"19\" fill=\"#ea580c\">? o'clock</text></g></svg>",
   "alt": {
    "vi": "Đồng hồ La Mã kim ngắn chỉ IIII, kim dài chỉ XII",
    "en": "Roman clock pointing to IIII and XII"
   }
  }
 },
 "prompts": {
  "p-error": "Mai viết số 8 bằng số La Mã là IIX. Mai sai ở đâu?"
 },
 "optionPics": {
  "p-read": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"30\" width=\"132\" height=\"80\" rx=\"12\" fill=\"#ffffff\" stroke=\"#92400e\" stroke-width=\"3\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e293b\">IX</text></svg>",
    "alt": {
     "vi": "Bảng gỗ khắc chữ IX",
     "en": "Wood plaque IX"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"30\" width=\"132\" height=\"80\" rx=\"12\" fill=\"#ffffff\" stroke=\"#92400e\" stroke-width=\"3\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e293b\">XI</text></svg>",
    "alt": {
     "vi": "Bảng gỗ khắc chữ XI",
     "en": "Wood plaque XI"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"30\" width=\"132\" height=\"80\" rx=\"12\" fill=\"#ffffff\" stroke=\"#92400e\" stroke-width=\"3\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e293b\">VII</text></svg>",
    "alt": {
     "vi": "Bảng gỗ khắc chữ VII",
     "en": "Wood plaque VII"
    }
   }
  ]
 },
 "cards": {
  "r-signs": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"20\" y=\"56\" width=\"108\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"74\" y=\"104\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">I</text><text x=\"74\" y=\"144\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">= 1</text><rect x=\"146\" y=\"56\" width=\"108\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"104\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">V</text><text x=\"200\" y=\"144\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">= 5</text><rect x=\"272\" y=\"56\" width=\"108\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"326\" y=\"104\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">X</text><text x=\"326\" y=\"144\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">= 10</text></svg>",
   "alt": {
    "vi": "Ba thẻ số La Mã cơ bản I = 1, V = 5, X = 10",
    "en": "Three Roman numeral cards I = 1, V = 5, X = 10"
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-roman-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp bốn số chương truyện bằng số La Mã theo thứ tự từ bé đến lớn.",
     "en": "Order these four Roman numeral book chapters from smallest to largest."
    },
    "explain": {
     "vi": "Đổi từng số La Mã ra số quen thuộc: IV = 4 < VI = 6 < IX = 9 < XI = 11.",
     "en": "Convert each numeral first: IV = 4 < VI = 6 < IX = 9 < XI = 11."
    },
    "items": [
     {
      "text": {
       "vi": "Chương IV",
       "en": "Chapter IV"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"20\" width=\"112\" height=\"100\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">IV</text></svg>",
      "alt": {
       "vi": "Bìa sách Chương IV",
       "en": "Book cover IV"
      }
     },
     {
      "text": {
       "vi": "Chương VI",
       "en": "Chapter VI"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"20\" width=\"112\" height=\"100\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">VI</text></svg>",
      "alt": {
       "vi": "Bìa sách Chương VI",
       "en": "Book cover VI"
      }
     },
     {
      "text": {
       "vi": "Chương IX",
       "en": "Chapter IX"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"20\" width=\"112\" height=\"100\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">IX</text></svg>",
      "alt": {
       "vi": "Bìa sách Chương IX",
       "en": "Book cover IX"
      }
     },
     {
      "text": {
       "vi": "Chương XI",
       "en": "Chapter XI"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"20\" width=\"112\" height=\"100\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">XI</text></svg>",
      "alt": {
       "vi": "Bìa sách Chương XI",
       "en": "Book cover XI"
      }
     }
    ],
    "wrongFeedback": {
     "vi": "I đứng trước V là trừ 1: IV = 5 − 1 = 4, là chương nhỏ nhất.",
     "en": "I before V subtracts 1: IV = 5 - 1 = 4, the smallest chapter."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "explain",
  "prompt": {
   "vi": "Vì sao IV là 4 còn VI lại là 6 dù cả hai đều dùng đúng hai chữ I và V?",
   "en": "Why does IV mean 4 while VI means 6 even though both use the exact same two letters I and V?"
  },
  "points": [
   {
    "vi": "Khi I đứng bên trái V thì lấy 5 trừ 1 được 4 (IV).",
    "en": "When I is on the left of V, subtract 1 from 5 to get 4."
   },
   {
    "vi": "Khi I đứng bên phải V thì lấy 5 cộng 1 được 6 (VI).",
    "en": "When I is on the right of V, add 1 to 5 to get 6."
   }
  ],
  "model": {
   "vi": "Trong số La Mã, vị trí rất quan trọng. I đứng trái V thì trừ (5 − 1 = 4). I đứng phải V thì cộng (5 + 1 = 6).",
   "en": "Position matters in Roman numerals. I to the left of V means subtract (5 - 1 = 4). I to the right of V means add (5 + 1 = 6)."
  },
  "explain": {
   "vi": "Chữ số nhỏ đứng trước chữ số lớn thì trừ đi, đứng sau chữ số lớn thì cộng thêm vào.",
   "en": "A smaller numeral before a larger one subtracts, while after a larger one it adds."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"26\" y=\"44\" width=\"144\" height=\"96\" rx=\"14\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"98\" y=\"104\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">IV = 4</text><circle cx=\"200\" cy=\"92\" r=\"20\" fill=\"#ea580c\"/><text x=\"200\" y=\"100\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\" fill=\"#fff\">?</text><rect x=\"230\" y=\"44\" width=\"144\" height=\"96\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"302\" y=\"104\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#16a34a\">VI = 6</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Vì sao khác?</text><text class=\"en\" x=\"200\" y=\"201\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Why different?</text></g></svg>",
   "alt": {
    "vi": "So sánh IV = 4 và VI = 6 kèm dấu hỏi",
    "en": "Comparing IV = 4 and VI = 6 with question mark"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
