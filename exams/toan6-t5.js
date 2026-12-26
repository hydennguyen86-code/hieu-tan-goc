/* Thi thử tháng 5 · Toán 6 (Kết nối tri thức, tập hai): Chương IX · Kết quả có thể, sự kiện, xác suất thực nghiệm (Bài 42–43) và ôn Chương VI–IX.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * q01–q15 và tl1 theo bài m6-chance; q16–q22 và tl2 ôn các bài khác của Chương VI–IX, số liệu không lặp đề tháng 1–4, ghk2, hk2.
 * Câu chữ, số liệu và hình đều tự soạn; số Bài đối chiếu mục lục SGK.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 10 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ đúng tỉ lệ): q03, q04, q07, q09, q12, q17, q20, q21, q22, tl1.
 * tests/exams-toan6-t5.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', BLUE = '#1d4ed8', RED = '#dc2626', FILL = '#dbeafe', MID = '#60a5fa', AMBER = '#b45309', CREAM = '#fef3c7';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  /** review: bài học mở bằng link "Xem lại bài". */
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- bộ vẽ ---------- */
  function f(n) { return String(Math.round(n * 100) / 100); }
  function fig(h, body, altVi, altEn) { return { svg: card(body, h), alt: { vi: altVi, en: altEn } }; }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line' + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, fill, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + fill + '" stroke="' + SOFT + '" stroke-width="2"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại P; en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(P, vi, opt, en) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(P[0]) + '" y="' + f(P[1] + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) +
        '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  function dot(P, color, name) { return '<circle' + (name ? ' class="pt" data-name="' + name + '"' : '') + ' cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  /** Đường ghi kích thước nằm ngang từ x1 đến x2. */
  function span(x1, x2, y) {
    return line([x1, y], [x2, y], { color: SOFT, w: 2, cls: 'span' }) + line([x1, y - 7], [x1, y + 7], { color: SOFT, w: 2 }) + line([x2, y - 7], [x2, y + 7], { color: SOFT, w: 2 });
  }
  /** Bảng: x, y là các vạch kẻ; mỗi ô là [vi, en] hoặc [chung]; hàng đầu và cột đầu tô nền. */
  function table(x, y, cells) {
    return cells.map(function (row, r) {
      return row.map(function (v, c) {
        return rect(x[c], y[r], x[c + 1] - x[c], y[r + 1] - y[r], r && c ? '#fff' : FILL, 'cell') + label([(x[c] + x[c + 1]) / 2, (y[r] + y[r + 1]) / 2], v[0], { size: r && c ? 22 : 20 }, v[1]);
      }).join('');
    }).join('');
  }
  /** Điểm trên đường tròn tâm O, bán kính r, góc a độ (ngược chiều kim đồng hồ, 0° chỉ sang phải). */
  function pol(O, r, a) { a = a * Math.PI / 180; return [O[0] + r * Math.cos(a), O[1] - r * Math.sin(a)]; }
  function path(d, fill, color, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || SOFT) + '" stroke-width="' + (w || 2) + '"/>'; }
  /** Cung nhỏ đánh dấu góc từ a1 đến a2 độ (dưới 180°). */
  function arc(O, r, a1, a2, color) {
    var A = pol(O, r, a1), B = pol(O, r, a2);
    return path('M' + f(A[0]) + ' ' + f(A[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + f(B[0]) + ' ' + f(B[1]), 'none', color || RED, 3);
  }
  /** Khung biểu đồ cột: x0 là trục đứng, y0 là đáy; vạch từ min đến max cách nhau step, mỗi vạch cao u đơn vị. */
  function frame(x0, y0, x1, min, max, step, u) {
    var s = '';
    for (var v = min, i = 0; v <= max; v += step, i++) s += line([x0, y0 - i * u], [x1, y0 - i * u], { color: i ? '#cbd5e1' : INK, w: i ? 1.5 : 3, cls: 'mark' }) + label([x0 - 8, y0 - i * u], String(v), { anchor: 'end' });
    return s + line([x0, y0], [x0, y0 - (max - min) / step * u - 10], { cls: 'axis' });
  }
  /** Biểu đồ cột đơn: items = [[vi, en], giá trị]. */
  function bars(items, min, max, step, u, title, w) {
    var x0 = 62, y0 = 46 + (max - min) / step * u + 6, gap = (384 - x0) / items.length, s = frame(x0, y0, 384, min, max, step, u);
    items.forEach(function (it, i) { var X = x0 + gap * (i + 0.5), h = (it[1] - min) / step * u; s += rect(X - w / 2, y0 - h, w, h, MID, 'bar') + label([X, y0 + 20], it[0][0], {}, it[0][1]); });
    return { h: y0 + 40, s: s + label([12, 20], title[0], { anchor: 'start', color: SOFT }, title[1]) };
  }
  /* ---------- q03: năm thẻ số ---------- */
  var figCards = (function () {
    var s = [4, 9, 12, 14, 21].map(function (n, i) { return '<rect class="cell" x="' + (20 + i * 74) + '" y="16" width="64" height="84" rx="8" fill="' + CREAM + '" stroke="' + AMBER + '" stroke-width="2"/>' + label([52 + i * 74, 58], String(n), { size: 28 }); }).join('');
    return fig(116, s, 'Năm tấm thẻ ghi các số 4, 9, 12, 14, 21.', 'Five cards with the numbers 4, 9, 12, 14 and 21.');
  })();
  /* ---------- q04: đĩa quay 6 phần bằng nhau, phần thứ nhất ở trên cùng ---------- */
  var figWheel = (function () {
    var O = [200, 138], R = 104, s = '';
    [2, 8, 5, 10, 4, 6].forEach(function (n, i) {
      var a = 120 - 60 * i, A = pol(O, R, a), B = pol(O, R, a - 60);
      s += path('M' + O[0] + ' ' + O[1] + ' L' + f(A[0]) + ' ' + f(A[1]) + ' A' + R + ' ' + R + ' 0 0 1 ' + f(B[0]) + ' ' + f(B[1]) + ' Z', i % 2 ? '#fff' : FILL, SOFT, 2) + label(pol(O, 70, a - 30), String(n), { size: 26 });
    });
    s += path('M190 12 L210 12 L200 40 Z', RED, RED, 1) + dot(O);
    return fig(256, s, 'Đĩa quay chia thành 6 phần bằng nhau, ghi các số 2, 8, 5, 10, 4, 6. Mũi tên đỏ ở phía trên đĩa.', 'A spinner with 6 equal parts numbered 2, 8, 5, 10, 4 and 6. A red arrow is at the top.');
  })();
  /* ---------- q07: dải ô 5–12, quân ở ô 5, sao ở ô 7, 10, 12 ---------- */
  var figBoard = (function () {
    var s = '', w = 46;
    for (var n = 5; n <= 12; n++) {
      var x = 16 + (n - 5) * w, c = x + w / 2, star = n === 7 || n === 10 || n === 12;
      s += rect(x, 20, w, 84, star ? CREAM : '#fff', star ? 'star' : 'box') + label([c, 40], String(n));
      if (star) { var P = []; for (var k = 0; k < 10; k++) P.push(pol([c, 80], k % 2 ? 6.5 : 16, 90 + 36 * k).map(f).join(',')); s += '<polygon points="' + P.join(' ') + '" fill="#f59e0b" stroke="' + AMBER + '" stroke-width="1.5"/>'; }
    }
    s += '<circle class="piece" cx="' + (16 + w / 2) + '" cy="80" r="14" fill="' + BLUE + '"/>';
    return fig(124, s, 'Dải ô đánh số từ 5 đến 12. Quân cờ ở ô 5. Các ô có hình sao là ô 7, ô 10 và ô 12.', 'A strip of squares numbered 5 to 12. The counter is on square 5. Squares 7, 10 and 12 have a star.');
  })();
  /* ---------- q09 ---------- */
  var figSongs = (function () {
    var b = bars([[['Thiếu nhi', 'Children'], 15], [['Dân ca', 'Folk'], 25], [['Nhạc phim', 'Film'], 10]], 0, 30, 10, 42, ['Số bài đã phát', 'Songs played'], 48);
    return fig(b.h, b.s, 'Biểu đồ cột số bài đã phát, các vạch 0, 10, 20, 30. Thiếu nhi ở chính giữa vạch 10 và 20, dân ca ở chính giữa vạch 20 và 30, nhạc phim ở vạch 10.',
      'Bar chart of songs played, marks at 0, 10, 20, 30. Children’s songs are halfway between 10 and 20, folk songs halfway between 20 and 30, film songs at 10.');
  })();
  /* ---------- q12 ---------- */
  var figRings = fig(244, table([20, 130, 255, 380], [12, 56, 100, 144, 188, 232], [[['Bạn', 'Player'], ['Số lần ném', 'Throws'], ['Trúng cọc', 'Hits']], [['An'], ['20'], ['9']], [['Bách', 'Bach'], ['25'], ['14']], [['Chi'], ['40'], ['18']], [['Dung'], ['35'], ['14']]]),
    'Bảng ném vòng: An ném 20 lần, trúng 9; Bách ném 25 lần, trúng 14; Chi ném 40 lần, trúng 18; Dung ném 35 lần, trúng 14.', 'Ring toss table: An 20 throws, 9 hits; Bach 25 throws, 14 hits; Chi 40 throws, 18 hits; Dung 35 throws, 14 hits.');
  /* ---------- q17: 9 phần bằng nhau, tô 4 phần ---------- */
  var figSeats = (function () {
    var s = '', w = 40;
    for (var i = 0; i < 9; i++) s += rect(20 + i * w, 46, w, 44, i < 4 ? MID : '#fff', 'part');
    s += label([20 + 2 * w, 26], '72 ghế có người', {}, '72 seats taken') + label([20 + 6.5 * w, 26], '? ghế trống', { color: RED }, '? seats empty');
    return fig(106, s, 'Thanh chia thành 9 phần bằng nhau, tô xanh 4 phần. Phần tô xanh ghi 72 ghế có người, phần còn lại ghi dấu hỏi.', 'A bar in 9 equal parts with 4 shaded. The shaded part says 72 seats taken; the rest has a question mark.');
  })();
  /* ---------- q20: OA = 4, OB = 10, 1 cm = 30 đơn vị ---------- */
  var figRay = (function () {
    var X = 30, k = 30, y = 46, s = line([X, y], [388, y], { color: BLUE, cls: 'Ot' });
    [['O', 0], ['A', 4], ['B', 10]].forEach(function (p) { s += dot([X + p[1] * k, y], INK, p[0]) + label([X + p[1] * k, y - 24], p[0]); });
    return fig(150, s + label([380, y + 24], 't', { size: 24 }) + span(X, X + 4 * k, y + 28) + label([X + 2 * k, y + 48], '4 cm') + span(X, X + 10 * k, y + 68) + label([X + 5 * k, y + 88], '10 cm'),
      'Tia Ot có hai điểm A và B, A gần O hơn. OA dài 4 cm, OB dài 10 cm.', 'Ray Ot has points A and B, with A nearer to O. OA is 4 cm and OB is 10 cm.');
  })();
  /* ---------- q21: Om 0°, Ok 35°, On 90° ---------- */
  var figSquare = (function () {
    var O = [130, 182], s = '';
    [['m', 0, 190, 18, 0], ['k', 35, 190, 16, -6], ['n', 90, 150, -18, 4]].forEach(function (r) { var E = pol(O, r[2], r[1]); s += line(O, E, { color: BLUE, cls: 'ray ' + r[0] }) + label([E[0] + r[3], E[1] + r[4]], r[0], { size: 24 }); });
    s += path('M130 164 H148 V182', 'none', RED, 2.5) + dot(O) + label([116, 200], 'O');
    return fig(218, s, 'Góc vuông mOn, tia Ok nằm giữa hai tia Om và On, gần tia Om hơn.', 'Right angle mOn with ray Ok between rays Om and On, nearer to Om.');
  })();
  /* ---------- q22 ---------- */
  var figBatteries = (function () {
    var b = bars([[['Tuần 1', 'Week 1'], 45], [['Tuần 2', 'Week 2'], 60], [['Tuần 3', 'Week 3'], 75]], 0, 90, 30, 42, ['Số viên pin', 'Batteries'], 48);
    return fig(b.h, b.s, 'Biểu đồ cột số viên pin, các vạch 0, 30, 60, 90. Tuần 1 ở chính giữa vạch 30 và 60, tuần 2 ở vạch 60, tuần 3 ở chính giữa vạch 60 và 90.',
      'Bar chart of batteries, marks at 0, 30, 60, 90. Week 1 is halfway between 30 and 60, week 2 at 60, week 3 halfway between 60 and 90.');
  })();
  /* ---------- tl1 ---------- */
  var figWritten1 = fig(120, table([12, 98, 200, 264, 324, 388], [16, 60, 104], [[['Hình', 'Picture'], ['Mặt trời', 'Sun'], ['Mây', 'Cloud'], ['Lá', 'Leaf'], ['Sao', 'Star']], [['Số lần', 'Times'], ['14'], ['9'], ['11'], ['6']]]),
    'Bảng số lần lấy được từng hình: mặt trời 14, mây 9, lá 11, sao 6.', 'Table of how many times each picture came up: sun 14, cloud 9, leaf 11, star 6.');

  var CH = 'm6-chance';
  var groups = [
    { title: { vi: 'Kết quả có thể và sự kiện', en: 'Possible outcomes and events' }, items: [
      // q01 · nhận biết · kết quả ghi lại là chẵn hoặc lẻ.
      q('q01', 'explain', CH, 'Gieo một con xúc xắc rồi **chỉ ghi** số chấm là chẵn hay lẻ. Có mấy kết quả có thể?', 'Roll a dice and write **only** whether the number is even or odd. How many possible outcomes are there?', [
        o('6 kết quả', '6 outcomes', 'Đây là số mặt của xúc xắc. Con xem trên giấy ghi điều gì.', 'This is the number of faces. Look at what is written down.'),   // lỗi: đếm số mặt
        o('3 kết quả', '3 outcomes', 'Đây là số mặt chẵn. Câu hỏi là có mấy điều khác nhau có thể ghi.', 'This counts the even faces. How many different things could be written?'),   // lỗi: đếm số mặt chẵn
        o('2 kết quả', '2 outcomes', 'Trên giấy chỉ có thể ghi “chẵn” hoặc “lẻ”.', 'Only “even” or “odd” can be written.', true),
        o('1 kết quả', '1 outcome', 'Mỗi lần gieo ra một kết quả, nhưng câu hỏi là có thể ra những kết quả nào.', 'Each roll gives one outcome, but the question asks which ones are possible.')   // lỗi: lẫn một lần gieo với các kết quả có thể
      ], 'Kết quả có thể tuỳ vào điều được ghi lại. Ở đây chỉ ghi chẵn hoặc lẻ nên có 2 kết quả có thể.', 'Possible outcomes depend on what is recorded. Here it is only even or odd, so there are 2.'),
      // q02 · vận dụng · số cặp trong 4 màu: 3 + 2 + 1 = 6.
      q('q02', 'compute', CH, 'Hộp có 4 bút chì màu: tím, cam, nâu, hồng. Nhắm mắt lấy **cùng lúc** hai bút rồi ghi hai màu. Có mấy kết quả có thể?', 'A box has 4 coloured pencils: purple, orange, brown and pink. With eyes closed, take two **at the same time** and write the two colours. How many possible outcomes are there?', [
        o('4 kết quả', '4 outcomes', 'Đây là số bút. Mỗi kết quả là một cặp màu, con ghép từng cặp ra giấy.', 'This is the number of pencils. Each outcome is a pair of colours, so list the pairs.'),   // lỗi: đếm số bút
        o('6 kết quả', '6 outcomes', 'Tím ghép được 3 màu, cam thêm 2 cặp mới, nâu thêm 1 cặp.', 'Purple pairs with 3 colours, orange adds 2 new pairs and brown adds 1.', true),
        o('12 kết quả', '12 outcomes', 'Cách này đếm mỗi cặp hai lần. Lấy cùng lúc thì tím và cam cũng là cam và tím.', 'This counts each pair twice. Taken together, purple and orange is the same as orange and purple.'),   // lỗi: 4 · 3, tính cả thứ tự
        o('2 kết quả', '2 outcomes', 'Cách này chia 4 bút thành 2 đôi. Một bút có thể đi với nhiều bút khác nhau.', 'This splits 4 pencils into 2 pairs. One pencil can go with several others.')   // lỗi: 4 : 2
      ], 'Các cặp: tím–cam, tím–nâu, tím–hồng, cam–nâu, cam–hồng, nâu–hồng. Có 6 kết quả có thể.', 'The pairs: purple–orange, purple–brown, purple–pink, orange–brown, orange–pink, brown–pink. There are 6.'),
      // q03 · nhận biết, đọc hình · chia hết cho 3: 9, 12, 21.
      q('q03', 'connect', CH, 'Rút một thẻ trong hình. Sự kiện “số trên thẻ chia hết cho 3” xảy ra khi rút được thẻ nào?', 'Take one of the cards in the picture. The event “the number is a multiple of 3” happens with which cards?', [
        o('Thẻ 9, 12 hoặc 21', 'Card 9, 12 or 21', 'Cả ba số chia cho 3 đều không còn dư.', 'All three numbers divide by 3 with no remainder.', true),
        o('Thẻ 9 hoặc 21', 'Card 9 or 21', 'Còn thiếu một thẻ. Số chẵn cũng có thể chia hết cho 3, con thử lại từng số.', 'One card is missing. Even numbers can be multiples of 3 too, so test each one.'),   // lỗi: chỉ xét số lẻ
        o('Thẻ 4 hoặc 14', 'Card 4 or 14', 'Hai thẻ này làm sự kiện không xảy ra. Con thử lấy 4 chia cho 3.', 'With these cards the event does not happen. Try dividing 4 by 3.'),   // lỗi: lấy các thẻ làm sự kiện không xảy ra
        o('Thẻ 9, 12, 14 hoặc 21', 'Card 9, 12, 14 or 21', 'Có một thẻ thừa. Con cộng các chữ số của từng số rồi xem tổng.', 'There is one card too many. Add the digits of each number and check the sum.')   // lỗi: cho rằng 14 chia hết cho 3
      ], '9 = 3 · 3, 12 = 3 · 4, 21 = 3 · 7. Số 4 và số 14 chia cho 3 còn dư.', '9 = 3 · 3, 12 = 3 · 4, 21 = 3 · 7. The numbers 4 and 14 leave remainders.', figCards),
      // q04 · thông hiểu, đọc hình · không số nào chia hết cho 7.
      q('q04', 'explain', CH, 'Quay đĩa một lần rồi xem mũi tên chỉ số nào. Sự kiện nào **không thể** xảy ra?', 'Spin once and read the number at the arrow. Which event **cannot** happen?', [
        o('Mũi tên chỉ một số lẻ', 'The arrow points to an odd number', 'Trên đĩa có một số lẻ. Con đọc lại đủ 6 số.', 'There is one odd number on the spinner. Read all 6 numbers again.'),   // lỗi: bỏ sót số 5
        o('Mũi tên chỉ số nhỏ hơn 3', 'The arrow points below 3', 'Con tìm số bé nhất trên đĩa rồi so với 3.', 'Find the smallest number on the spinner and compare it with 3.'),   // lỗi: bỏ sót số 2
        o('Mũi tên chỉ số lớn hơn 8', 'The arrow points above 8', 'Con tìm số lớn nhất trên đĩa rồi so với 8.', 'Find the largest number on the spinner and compare it with 8.'),   // lỗi: bỏ sót số 10
        o('Mũi tên chỉ bội của 7', 'The arrow points to a multiple of 7', 'Trên đĩa không có số nào chia hết cho 7.', 'No number on the spinner is a multiple of 7.', true)
      ], 'Đĩa ghi 2, 8, 5, 10, 4, 6. Số lẻ có 5, nhỏ hơn 3 có 2, lớn hơn 8 có 10. Không số nào chia hết cho 7.', 'The spinner has 2, 8, 5, 10, 4 and 6. 5 is odd, 2 is below 3 and 10 is above 8. None is a multiple of 7.', figWheel),
      // q05 · tìm chỗ sai · lần sau không phụ thuộc các lần trước.
      q('q05', 'find-error', CH, 'Mỗi sáng lớp rút một trong 4 thăm ghi tổ 1, 2, 3, 4 để chọn tổ trực nhật, rồi trả thăm lại hộp. Ba sáng liền đều ra tổ 2. Khoa nói: “Sáng mai chắc chắn không phải tổ 2.” Nhận xét nào đúng?', 'Each morning a class draws one of 4 slips marked group 1, 2, 3, 4 to pick the cleaning group, then puts it back. Group 2 comes up three mornings in a row. Khoa says: “Tomorrow it certainly won’t be group 2.” Which is right?', [
        o('Khoa đúng, vì tổ 2 đã ra quá nhiều lần', 'Khoa is right: group 2 has come up too often', 'Hộp thăm không nhớ các sáng trước. Con xem sáng mai trong hộp có những thăm nào.', 'The box does not remember earlier mornings. Which slips will be in it tomorrow?'),   // lỗi: nghĩ ra nhiều rồi thì thôi
        o('Khoa sai, vì trong hộp vẫn có thăm tổ 2', 'Khoa is wrong: the group 2 slip is still in the box', 'Thăm đã được trả lại nên sáng mai vẫn có thể ra tổ 2.', 'The slip was put back, so group 2 can still come up.', true),
        o('Khoa sai, vì sáng mai chắc chắn lại ra tổ 2', 'Khoa is wrong: it will certainly be group 2 again', 'Trong hộp còn ba thăm khác. Có biết trước được sẽ ra thăm nào không?', 'There are three other slips. Can anyone know in advance which one comes up?'),   // lỗi: nghĩ kết quả sẽ lặp lại
        o('Khoa đúng, vì phải đến lượt tổ khác', 'Khoa is right: it is another group’s turn', 'Rút thăm không chia lượt. Con kể các kết quả có thể của sáng mai.', 'Drawing slips does not take turns. List tomorrow’s possible outcomes.')   // lỗi: nghĩ kết quả phải chia đều
      ], 'Sáng nào trong hộp cũng đủ 4 thăm. Kết quả có thể của sáng mai vẫn là tổ 1, tổ 2, tổ 3 hoặc tổ 4.', 'Every morning the box holds all 4 slips. Tomorrow it can still be group 1, 2, 3 or 4.'),
      // q06 · nếu… thì… · thẻ 1–10, lớn hơn 5: 6, 7, 8, 9, 10.
      q('q06', 'what-if', CH, 'Hộp có 8 thẻ ghi các số từ 1 đến 8. Bỏ thêm vào thẻ số 9 và thẻ số 10. Lúc này có mấy thẻ làm cho sự kiện “rút được số lớn hơn 5” xảy ra?', 'A box has 8 cards numbered 1 to 8. Cards 9 and 10 are added. How many cards now make the event “the number is greater than 5” happen?', [
        o('3 thẻ', '3 cards', 'Đây là lúc chưa bỏ thêm thẻ. Hai thẻ mới có lớn hơn 5 không?', 'This is before the new cards. Are the two new numbers greater than 5?'),   // lỗi: quên hai thẻ mới
        o('2 thẻ', '2 cards', 'Đây mới là hai thẻ bỏ thêm. Trong hộp cũ đã có thẻ nào lớn hơn 5 chưa?', 'These are only the new cards. Were there already cards above 5?'),   // lỗi: chỉ đếm thẻ mới
        o('5 thẻ', '5 cards', 'Đó là các thẻ 6, 7, 8, 9, 10.', 'They are cards 6, 7, 8, 9 and 10.', true),
        o('6 thẻ', '6 cards', 'Cách này tính cả thẻ số 5. Số 5 có lớn hơn 5 không?', 'This counts card 5 as well. Is 5 greater than 5?')   // lỗi: tính cả thẻ số 5
      ], 'Trong hộp cũ có thẻ 6, 7, 8. Hai thẻ mới 9 và 10 cũng lớn hơn 5. Có tất cả 3 + 2 = 5 thẻ.', 'The old box had 6, 7 and 8. The new cards 9 and 10 are above 5 too. That makes 3 + 2 = 5 cards.'),
      // q07 · đời sống, đọc hình · cần 2, 5 hoặc 7 chấm; không có mặt 7.
      q('q07', 'real-world', CH, 'Quân cờ đang ở ô 5. Gieo một con xúc xắc, ra bao nhiêu chấm thì tiến bấy nhiêu ô. Có mấy mặt xúc xắc giúp quân cờ dừng đúng ở ô có hình sao?', 'The counter is on square 5. Roll one dice and move forward that many squares. How many faces of the dice make the counter stop exactly on a star?', [
        o('2 mặt', '2 faces', 'Cần 2 chấm để đến ô 7 và 5 chấm để đến ô 10.', 'You need a 2 to reach square 7 and a 5 to reach square 10.', true),
        o('3 mặt', '3 faces', 'Đây là số ô có sao. Từ ô 5 đến từng ô sao cần mấy chấm, xúc xắc có mặt ấy không?', 'This is the number of stars. How many dots does each star need, and does the dice have that face?'),   // lỗi: đếm số ô có sao
        o('1 mặt', '1 face', 'Ngoài ô sao gần nhất còn ô sao khác có thể đến được. Con đếm tiếp.', 'Besides the nearest star, another one can be reached. Keep counting.'),   // lỗi: chỉ xét ô sao gần nhất
        o('5 mặt', '5 faces', 'Cách này tính cả lúc quân cờ đi qua ô sao. Đề cần quân dừng đúng ô.', 'This includes passing over a star. The counter must stop on it.')   // lỗi: tính cả khi đi qua ô sao (2, 3, 4, 5, 6 chấm)
      ], 'Từ ô 5 đến ô 7 cần 2 chấm, đến ô 10 cần 5 chấm, đến ô 12 cần 7 chấm. Xúc xắc không có mặt 7 chấm nên chỉ có 2 mặt.', 'From square 5, square 7 needs 2, square 10 needs 5 and square 12 needs 7. A dice has no 7, so only 2 faces work.', figBoard)
    ] },
    { title: { vi: 'Xác suất thực nghiệm', en: 'Experimental probability' }, items: [
      // q08 · nhận biết · 13 : 20 = 0,65.
      q('q08', 'compute', CH, 'Hải sút bóng 20 lần, vào lưới 13 lần (giả sử). Xác suất thực nghiệm của sự kiện “bóng vào lưới” là bao nhiêu?', 'Hai takes 20 shots and scores 13 (made-up data). What is the experimental probability of “the ball goes in”?', [
        o('0,35', '0.35', 'Đây là của sự kiện “không vào lưới”. Con đọc lại tên sự kiện.', 'This is for “the ball does not go in”. Read the event again.'),   // lỗi: 7 : 20
        o('0,13', '0.13', 'Cách này coi 13 lần là 13 phần trăm. Hải sút tất cả bao nhiêu lần?', 'This takes 13 times as 13 per cent. How many shots were there in all?'),   // lỗi: 13 : 100
        o('0,07', '0.07', 'Cách này lấy số lần trượt chia cho 100. Con cần số lần vào và tổng số lần sút.', 'This divides the misses by 100. You need the goals and the total shots.'),   // lỗi: 7 : 100
        o('0,65', '0.65', 'Lấy số lần vào chia cho số lần sút: 13 : 20.', 'Divide the goals by the shots: 13 : 20.', true)
      ], 'Xác suất thực nghiệm = số lần sự kiện xảy ra : số lần thử = 13 : 20 = 0,65.', 'Experimental probability = times it happens : number of trials = 13 : 20 = 0.65.'),
      // q09 · đọc biểu đồ · 15 : (15 + 25 + 10) = 0,3.
      q('q09', 'connect', CH, 'Ứng dụng nghe nhạc chọn bài ngẫu nhiên. Biểu đồ ghi loại của các bài đã phát (giả sử). Xác suất thực nghiệm của sự kiện “phát bài thiếu nhi” là bao nhiêu?', 'A music app picks songs at random. The chart shows the kinds of songs played (made-up data). What is the experimental probability of “a children’s song is played”?', [
        o('0,15', '0.15', 'Cách này coi như phát 100 bài. Con cộng cả ba cột để biết đã phát bao nhiêu bài.', 'This assumes 100 songs. Add the three bars to find how many were played.'),   // lỗi: 15 : 100
        o('0,6', '0.6', 'Cách này so bài thiếu nhi với bài dân ca. Số chia phải là tổng số bài đã phát.', 'This compares children’s songs with folk songs. Divide by the total number of songs.'),   // lỗi: 15 : 25
        o('0,3', '0.3', 'Có 15 bài thiếu nhi trong 50 bài đã phát.', '15 of the 50 songs played were children’s songs.', true),
        o('1/3', '1/3', 'Cách này chỉ đếm có ba loại nhạc. Xác suất thực nghiệm phải dựa vào số lần phát.', 'This only counts three kinds of songs. Use how many times each was played.')   // lỗi: 1 trong 3 loại
      ], 'Đọc biểu đồ: 15, 25, 10. Tổng số bài đã phát là 50. Vậy 15 : 50 = 0,3.', 'Read the chart: 15, 25, 10. That is 50 songs in all, so 15 : 50 = 0.3.', figSongs),
      // q10 · vận dụng · 80 − 0,15 · 80 = 68.
      q('q10', 'compute', CH, 'Thả một chiếc cốc giấy 80 lần. Xác suất thực nghiệm của sự kiện “cốc đứng thẳng” là 0,15 (giả sử). Có bao nhiêu lần cốc **không** đứng thẳng?', 'A paper cup is dropped 80 times. The experimental probability of “the cup lands upright” is 0.15 (made-up data). How many times did it **not** land upright?', [
        o('12 lần', '12 times', 'Đây là số lần cốc đứng thẳng. Con đọc lại chữ in đậm.', 'This is how often it landed upright. Read the bold word again.'),   // lỗi: 0,15 · 80
        o('68 lần', '68 times', 'Cốc đứng thẳng 0,15 · 80 = 12 lần, còn lại là không đứng.', 'It landed upright 0.15 · 80 = 12 times; the rest did not.', true),
        o('65 lần', '65 times', 'Cách này lấy 80 trừ 15. Số 0,15 là tỉ số, chưa phải số lần.', 'This does 80 minus 15. The 0.15 is a ratio, not a number of times.'),   // lỗi: 80 − 15
        o('85 lần', '85 times', 'Số này nhiều hơn cả số lần thả. Con tính số lần đứng thẳng trước.', 'This is more than the number of drops. Find the upright ones first.')   // lỗi: 100 − 15
      ], 'Số lần cốc đứng thẳng: 80 · 0,15 = 12. Số lần không đứng thẳng: 80 − 12 = 68.', 'Upright: 80 · 0.15 = 12 times. Not upright: 80 − 12 = 68 times.'),
      // q11 · nếu… thì… · (12 + 10) : (30 + 10) = 0,55.
      q('q11', 'what-if', CH, 'Một rô-bốt đồ chơi gắp bóng 30 lần thì được 12 lần. Nó gắp thêm 10 lần nữa và lần nào cũng được (giả sử). Tính cả 40 lần, xác suất thực nghiệm “gắp được bóng” là bao nhiêu?', 'A toy robot tries to pick up a ball 30 times and succeeds 12 times. It tries 10 more times and succeeds every time (made-up data). Over all 40 tries, what is the experimental probability of “picks up the ball”?', [
        o('0,55', '0.55', 'Gắp được 12 + 10 = 22 lần trong 40 lần.', 'It succeeds 12 + 10 = 22 times out of 40.', true),
        o('0,4', '0.4', 'Đây là của 30 lần đầu. Con tính thêm 10 lần sau vào cả hai số.', 'This is for the first 30 tries. Add the next 10 to both numbers.'),   // lỗi: 12 : 30
        o('0,7', '0.7', 'Cách này lấy số ở chính giữa hai tỉ số. Hai đợt có số lần thử bằng nhau không?', 'This takes the number halfway between two ratios. Did both rounds have the same number of tries?'),   // lỗi: (0,4 + 1) : 2
        o('0,3', '0.3', 'Số lần thử đã tính đủ 40, nhưng số lần gắp được còn thiếu đợt sau.', 'The 40 tries are right, but the successes from the second round are missing.')   // lỗi: 12 : 40
      ], 'Tổng số lần gắp được: 12 + 10 = 22. Tổng số lần thử: 30 + 10 = 40. Vậy 22 : 40 = 0,55.', 'Successes: 12 + 10 = 22. Tries: 30 + 10 = 40. So 22 : 40 = 0.55.'),
      // q12 · so sánh từ bảng · An 0,45; Bách 0,56; Chi 0,45; Dung 0,4.
      q('q12', 'compute', CH, 'Bốn bạn chơi ném vòng (giả sử). Hai bạn nào có xác suất thực nghiệm “ném trúng cọc” bằng nhau?', 'Four friends play ring toss (made-up data). Which two have the same experimental probability of “hitting the peg”?', [
        o('An và Bách', 'An and Bach', 'Hai bạn này trượt số lần bằng nhau. Con chia số lần trúng cho số lần ném của từng bạn.', 'These two have equal misses. Divide hits by throws for each player.'),   // lỗi: so số lần trượt: 11 và 11
        o('Bách và Dung', 'Bach and Dung', 'Hai bạn này trúng số lần bằng nhau, nhưng số lần ném có bằng nhau không?', 'These two have equal hits, but did they throw the same number of times?'),   // lỗi: so số lần trúng: 14 và 14
        o('Chi và Dung', 'Chi and Dung', 'Số lần ném của hai bạn gần nhau, nhưng tỉ số thì khác. Con tính từng phép chia.', 'Their numbers of throws are close, but the ratios differ. Work out each division.'),   // lỗi: so số lần ném gần bằng nhau
        o('An và Chi', 'An and Chi', '9 : 20 và 18 : 40 cùng bằng 0,45.', '9 : 20 and 18 : 40 are both 0.45.', true)
      ], 'An: 9 : 20 = 0,45. Bách: 14 : 25 = 0,56. Chi: 18 : 40 = 0,45. Dung: 14 : 35 = 0,4.', 'An: 9 : 20 = 0.45. Bach: 14 : 25 = 0.56. Chi: 18 : 40 = 0.45. Dung: 14 : 35 = 0.4.', figRings),
      // q13 · tìm chỗ sai · hai đợt thử có thể cho hai tỉ số khác nhau.
      q('q13', 'find-error', CH, 'Hiếu gieo xúc xắc 60 lần, ra mặt 5 chấm 9 lần. Gieo 60 lần nữa thì ra 12 lần. Hiếu tính được 0,15 và 0,2 rồi nói: “Hai số khác nhau nên phải có một số tính sai.” Nhận xét nào đúng?', 'Hieu rolls a dice 60 times and gets a five 9 times. In 60 more rolls a five comes up 12 times. Hieu works out 0.15 and 0.2 and says: “They differ, so one must be wrong.” Which is right?', [
        o('Đúng, vì cùng một xúc xắc thì hai số phải bằng nhau', 'True: the same dice must give equal numbers', 'Con thử gieo hai đợt, mỗi đợt 10 lần. Số lần ra mặt 5 có luôn bằng nhau không?', 'Try two rounds of 10 rolls. Is the number of fives always the same?'),   // lỗi: nghĩ xác suất thực nghiệm không đổi
        o('Sai, vì mỗi đợt gieo có thể cho một tỉ số khác', 'False: each round can give a different ratio', 'Hai phép chia đều đúng, chỉ là số lần ra mặt 5 của hai đợt khác nhau.', 'Both divisions are correct; the two rounds just had different numbers of fives.', true),
        o('Đúng, vì 60 lần gieo thì mặt 5 phải ra 10 lần', 'True: 60 rolls must give exactly 10 fives', 'Không có gì bắt mặt 5 phải ra đúng ngần ấy lần. Con nhìn lại số lần Hiếu ghi được.', 'Nothing forces that exact number of fives. Look again at what Hieu recorded.'),   // lỗi: nghĩ các mặt phải ra đều nhau
        o('Sai, vì hai số 0,15 và 0,2 thật ra bằng nhau', 'False: 0.15 and 0.2 are really equal', 'Con viết 0,2 thành 0,20 rồi so với 0,15.', 'Write 0.2 as 0.20 and compare it with 0.15.')   // lỗi: so sai hai số thập phân
      ], '9 : 60 = 0,15 và 12 : 60 = 0,2 đều tính đúng. Xác suất thực nghiệm dựa vào kết quả đã ra nên mỗi đợt có thể khác nhau.', '9 : 60 = 0.15 and 12 : 60 = 0.2 are both right. Experimental probability depends on the results, so each round can differ.'),
      // q14 · nhận biết · tỉ số nằm từ 0 đến 1.
      q('q14', 'explain', CH, 'Số nào **không thể** là xác suất thực nghiệm của một sự kiện?', 'Which number **cannot** be an experimental probability?', [
        o('0', '0', 'Khi sự kiện không xảy ra lần nào thì được số này. Con xét số khác.', 'You get this when the event never happens. Check the others.'),   // lỗi: nghĩ phải lớn hơn 0
        o('1', '1', 'Khi lần nào sự kiện cũng xảy ra thì được số này. Con xét số khác.', 'You get this when the event happens every time. Check the others.'),   // lỗi: nghĩ phải nhỏ hơn 1
        o('5/4', '5/4', 'Số này lớn hơn 1, mà số lần xảy ra không thể nhiều hơn số lần thử.', 'It is above 1, but an event cannot happen more often than it is tried.', true),
        o('37%', '37%', 'Số phần trăm vẫn là một tỉ số. Con đổi ra số thập phân rồi so với 1.', 'A percentage is a ratio too. Change it to a decimal and compare with 1.')   // lỗi: nghĩ không được viết dạng phần trăm
      ], 'Số lần xảy ra ít nhất là 0, nhiều nhất bằng số lần thử. Vì vậy tỉ số nằm từ 0 đến 1, mà 5/4 > 1.', 'An event happens at least 0 times and at most as often as it is tried. So the ratio is from 0 to 1, and 5/4 > 1.'),
      // q15 · đời sống · (150 − 6) : 150 = 96%.
      q('q15', 'real-world', CH, 'Kiểm tra 150 bóng đèn thì có 6 bóng không sáng (giả sử). Xác suất thực nghiệm của sự kiện “bóng đèn sáng” là bao nhiêu phần trăm?', 'Of 150 light bulbs tested, 6 do not light up (made-up data). What is the experimental probability of “the bulb lights up”, as a percentage?', [
        o('96%', '96%', 'Có 144 bóng sáng trong 150 bóng.', '144 of the 150 bulbs light up.', true),
        o('4%', '4%', 'Đây là của sự kiện “bóng không sáng”. Con đọc lại tên sự kiện.', 'This is for “the bulb does not light up”. Read the event again.'),   // lỗi: 6 : 150
        o('94%', '94%', 'Cách này lấy 100 trừ 6. Số bóng kiểm tra có phải 100 không?', 'This does 100 minus 6. Were 100 bulbs tested?'),   // lỗi: 100 − 6
        o('144%', '144%', 'Đây là số bóng sáng, chưa phải tỉ số. Con chia cho số bóng đã kiểm tra.', 'This is the number of working bulbs, not a ratio. Divide by the number tested.')   // lỗi: viết số bóng thành phần trăm
      ], 'Số bóng sáng: 150 − 6 = 144. Tỉ số: 144 : 150 = 0,96 = 96%.', 'Bulbs that light up: 150 − 6 = 144. Ratio: 144 : 150 = 0.96 = 96%.')
    ] },
    { title: { vi: 'Ôn tập Chương VI đến Chương IX', en: 'Review of Chapters VI to IX' }, items: [
      // q16 · Chương VI · 6/18 < 7/18 < 9/18.
      q('q16', 'compute', 'm6-fractions', 'Phân số nào lớn hơn 1/3 và nhỏ hơn 1/2?', 'Which fraction is greater than 1/3 and less than 1/2?', [
        o('5/18', '5/18', 'Con viết 1/3 thành phân số có mẫu 18 rồi so tử số.', 'Write 1/3 with denominator 18 and compare the numerators.'),   // lỗi: 5/18 < 6/18
        o('11/18', '11/18', 'Con viết 1/2 thành phân số có mẫu 18 rồi so tử số.', 'Write 1/2 with denominator 18 and compare the numerators.'),   // lỗi: 11/18 > 9/18
        o('2/9', '2/9', 'Con viết 1/3 thành phân số có mẫu 9 rồi so tử số.', 'Write 1/3 with denominator 9 and compare the numerators.'),   // lỗi: 2/9 < 3/9
        o('7/18', '7/18', 'Khi mẫu là 18, tử số phải lớn hơn 6 và nhỏ hơn 9.', 'With denominator 18, the numerator must be above 6 and below 9.', true)
      ], '1/3 = 6/18 và 1/2 = 9/18. Trong bốn phân số chỉ có 7/18 nằm giữa hai số này; 2/9 = 4/18.', '1/3 = 6/18 and 1/2 = 9/18. Of the four, only 7/18 lies between them; 2/9 = 4/18.'),
      // q17 · Chương VI · 72 : 4/9 = 162; 162 − 72 = 90.
      q('q17', 'real-world', 'm6-fraction-ops', 'Trong phòng chiếu phim, 4/9 số ghế đã có người ngồi, đó là 72 ghế (giả sử). Còn bao nhiêu ghế trống?', 'In a cinema, 4/9 of the seats are taken, which is 72 seats (made-up data). How many seats are empty?', [
        o('162 ghế', '162 seats', 'Đây là tất cả số ghế trong phòng. Con bớt đi số ghế đã có người.', 'This is every seat in the room. Take away the seats already used.'),   // lỗi: dừng ở tổng số ghế
        o('90 ghế', '90 seats', 'Bốn phần là 72 ghế nên mỗi phần 18 ghế, còn trống 5 phần.', 'Four parts are 72 seats, so each part is 18 and 5 parts are empty.', true),
        o('32 ghế', '32 seats', 'Cách này lấy 4/9 của 72. Trong đề, 72 ghế là cả phòng hay chỉ một phần?', 'This takes 4/9 of 72. Is 72 the whole room or just part of it?'),   // lỗi: 72 · 4/9
        o('40 ghế', '40 seats', 'Cách này coi cả phòng có 72 ghế. Con nhìn phần tô xanh trong hình.', 'This takes 72 as the whole room. Look at the shaded part in the picture.')   // lỗi: 72 · 5/9
      ], 'Một phần: 72 : 4 = 18 (ghế). Còn trống 9 − 4 = 5 phần: 18 · 5 = 90 (ghế).', 'One part: 72 : 4 = 18 seats. The empty parts are 9 − 4 = 5: 18 · 5 = 90 seats.', figSeats),
      // q18 · Chương VII · 1,45 · 4 + 0,8 = 6,6.
      q('q18', 'compute', 'm6-decimals', 'Đường quanh hồ dài 1,45 km. Chị Lan đi bộ 4 vòng quanh hồ rồi đi thêm 0,8 km về nhà. Chị đi tất cả bao nhiêu ki-lô-mét?', 'The path around a lake is 1.45 km long. Lan walks around it 4 times, then 0.8 km home. How many kilometres is that in total?', [
        o('5,88 km', '5.88 km', 'Phép cộng cuối bị lệch hàng. Con đặt phần mười thẳng cột với phần mười.', 'The last addition is out of line. Put tenths under tenths.'),   // lỗi: 5,8 + 0,08
        o('9 km', '9 km', 'Cách này tính đường về nhà 4 lần. Con đọc lại: đoạn 0,8 km đi mấy lần?', 'This counts the way home 4 times. How many times is the 0.8 km walked?'),   // lỗi: (1,45 + 0,8) · 4
        o('6,6 km', '6.6 km', 'Đi quanh hồ 5,8 km rồi thêm 0,8 km.', 'It is 5.8 km around the lake plus 0.8 km.', true),
        o('5,8 km', '5.8 km', 'Đây mới là đường quanh hồ. Còn đoạn về nhà nữa.', 'This is only the way around the lake. Add the way home.')   // lỗi: quên cộng 0,8
      ], 'Bốn vòng quanh hồ: 1,45 · 4 = 5,8 (km). Cả quãng đường: 5,8 + 0,8 = 6,6 (km).', 'Four times around: 1.45 · 4 = 5.8 km. In total: 5.8 + 0.8 = 6.6 km.'),
      // q19 · Chương VII · 12,5 · (1 − 0,16) = 10,5.
      q('q19', 'real-world', 'm6-percent', 'Một quả bí ngô nặng 12,5 kg. Vỏ và ruột bỏ đi chiếm 16% khối lượng quả bí (giả sử). Phần còn lại nặng bao nhiêu ki-lô-gam?', 'A pumpkin weighs 12.5 kg. The skin and core thrown away are 16% of its mass (made-up data). How many kilograms are left?', [
        o('10,5 kg', '10.5 kg', 'Bỏ đi 2 kg thì còn lại chừng này.', 'This is what is left after 2 kg are thrown away.', true),
        o('2 kg', '2 kg', 'Đây là phần bỏ đi. Đề hỏi phần còn lại.', 'This is the part thrown away. The question asks what is left.'),   // lỗi: 12,5 · 16%
        o('12,34 kg', '12.34 kg', 'Cách này trừ thẳng 0,16. Con tính 16% của 12,5 kg là mấy ki-lô-gam trước.', 'This just subtracts 0.16. First find how many kilograms 16% of 12.5 kg is.'),   // lỗi: 12,5 − 0,16
        o('14,5 kg', '14.5 kg', 'Số này nặng hơn cả quả bí. Bỏ bớt đi thì cộng hay trừ?', 'This is heavier than the whole pumpkin. Do you add or subtract what is thrown away?')   // lỗi: 12,5 + 2
      ], 'Phần bỏ đi: 12,5 · 16% = 12,5 · 0,16 = 2 (kg). Còn lại: 12,5 − 2 = 10,5 (kg).', 'Thrown away: 12.5 · 16% = 12.5 · 0.16 = 2 kg. Left: 12.5 − 2 = 10.5 kg.'),
      // q20 · Chương VIII · OI = 4 + (10 − 4) : 2 = 7.
      q('q20', 'connect', 'm6-lines', 'Trên tia Ot có OA = 4 cm, OB = 10 cm. Điểm I là trung điểm của đoạn thẳng AB. OI dài bao nhiêu?', 'On ray Ot, OA = 4 cm and OB = 10 cm. Point I is the midpoint of segment AB. How long is OI?', [
        o('3 cm', '3 cm', 'Đây là độ dài AI. Con đi từ O, qua A, rồi mới đến I.', 'This is the length of AI. Go from O, past A, and then to I.'),   // lỗi: dừng ở AI
        o('5 cm', '5 cm', 'Đây là một nửa của OB. Điểm I là trung điểm của đoạn nào?', 'This is half of OB. Which segment has I as its midpoint?'),   // lỗi: 10 : 2
        o('7 cm', '7 cm', 'AB dài 6 cm nên AI dài 3 cm, rồi cộng OA.', 'AB is 6 cm, so AI is 3 cm; then add OA.', true),
        o('14 cm', '14 cm', 'Cách này cộng OA với OB. Điểm I có nằm ngoài B không?', 'This adds OA and OB. Is point I beyond B?')   // lỗi: 4 + 10
      ], 'AB = 10 − 4 = 6 (cm), AI = 6 : 2 = 3 (cm). A nằm giữa O và I nên OI = 4 + 3 = 7 (cm).', 'AB = 10 − 4 = 6 cm and AI = 6 : 2 = 3 cm. A is between O and I, so OI = 4 + 3 = 7 cm.', figRay),
      // q21 · Chương VIII · (90 + 20) : 2 = 55.
      q('q21', 'compute', 'm6-angles', 'Góc mOn là góc vuông, tia Ok nằm giữa hai tia Om và On. Góc kOn lớn hơn góc mOk 20°. Góc kOn bằng bao nhiêu độ?', 'Angle mOn is a right angle and ray Ok is between rays Om and On. Angle kOn is 20° bigger than angle mOk. How many degrees is angle kOn?', [
        o('35°', '35°', 'Đây là góc nhỏ hơn, góc mOk. Con đọc lại tên góc cần tìm.', 'This is the smaller angle, mOk. Read again which angle is asked for.'),   // lỗi: lấy góc bé
        o('45°', '45°', 'Cách này chia đôi góc vuông. Hai góc có bằng nhau không?', 'This halves the right angle. Are the two angles equal?'),   // lỗi: 90 : 2
        o('70°', '70°', 'Cách này lấy 90 trừ 20. Con cộng thử hai góc xem có được góc vuông và hơn nhau 20° không.', 'This does 90 minus 20. Check: do the two angles make a right angle and differ by 20°?'),   // lỗi: 90 − 20
        o('55°', '55°', 'Hai góc cộng lại bằng 90° và hơn kém nhau 20°.', 'The two angles add up to 90° and differ by 20°.', true)
      ], 'Hai góc có tổng 90°, hiệu 20°. Góc lớn là (90° + 20°) : 2 = 55°. Thử lại: 55° + 35° = 90°.', 'The angles add to 90° and differ by 20°. The bigger one is (90° + 20°) : 2 = 55°. Check: 55° + 35° = 90°.', figSquare),
      // q22 · Chương IX · 45 : (45 + 60 + 75) = 25%.
      q('q22', 'connect', 'm6-data', 'Biểu đồ ghi số viên pin cũ lớp 6E gom được trong ba tuần (giả sử). Số pin tuần 1 chiếm bao nhiêu phần trăm số pin của cả ba tuần?', 'The chart shows used batteries collected by class 6E in three weeks (made-up data). What percentage of the three-week total was collected in week 1?', [
        o('45%', '45%', 'Đây là số viên pin tuần 1. Con còn phải chia cho tổng ba tuần.', 'This is the number of batteries in week 1. Divide it by the three-week total.'),   // lỗi: viết số viên thành phần trăm
        o('25%', '25%', 'Tuần 1 có 45 viên trong 180 viên.', 'Week 1 had 45 of the 180 batteries.', true),
        o('60%', '60%', 'Cách này so tuần 1 với riêng tuần 3. Con cộng đủ cả ba cột.', 'This compares week 1 with week 3 only. Add all three bars.'),   // lỗi: 45 : 75
        o('75%', '75%', 'Đây là phần của hai tuần còn lại. Đề hỏi tuần nào?', 'This is the share of the other two weeks. Which week is asked about?')   // lỗi: (60 + 75) : 180
      ], 'Đọc biểu đồ: 45, 60, 75. Tổng 180 viên. Tuần 1 chiếm 45 : 180 = 0,25 = 25%.', 'Read the chart: 45, 60, 75. The total is 180. Week 1 is 45 : 180 = 0.25 = 25%.', figBatteries)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · 14 + 9 + 11 + 6 = 40; 11 : 40 = 0,275; 34 : 40 = 0,85
    { id: 'tl1', points: 1.5, review: CH,
      prompt: { vi: '**Bài 1** (1,5 điểm). Túi có 4 nhãn dán hình mặt trời, đám mây, chiếc lá và ngôi sao. Ngân nhắm mắt lấy một nhãn, ghi hình rồi trả lại túi, làm nhiều lần như thế. Kết quả ở trong bảng (giả sử).\na) Viết các kết quả có thể của một lần lấy. Ngân đã lấy tất cả bao nhiêu lần?\nb) Tính xác suất thực nghiệm của sự kiện “lấy được hình chiếc lá”.\nc) Tính xác suất thực nghiệm của sự kiện “không lấy được hình ngôi sao”.\nd) Ngân nói: “Lần tới chắc chắn ra mặt trời, vì hình này ra nhiều nhất.” Ngân nói có đúng không? Vì sao?',
        en: '**Problem 1** (1.5 points). A bag holds 4 stickers: a sun, a cloud, a leaf and a star. With eyes closed, Ngan takes one, writes down its picture and puts it back, many times over. The table shows the results (made-up data).\na) Write the possible outcomes of one try. How many tries were there in total?\nb) Find the experimental probability of “a leaf”.\nc) Find the experimental probability of “not a star”.\nd) Ngan says: “Next time it will certainly be the sun, because it came up most.” Is that right? Why?' },
      solution: { vi: '• a) Các kết quả có thể: mặt trời, đám mây, chiếc lá, ngôi sao (0,25 điểm)\n• Số lần lấy: 14 + 9 + 11 + 6 = 40 (lần) (0,25 điểm)\n• b) Xác suất thực nghiệm lấy được hình chiếc lá: 11 : 40 = 0,275 (0,25 điểm)\n• c) Số lần không ra ngôi sao: 40 − 6 = 34 (lần) (0,25 điểm)\n• Xác suất thực nghiệm: 34 : 40 = 0,85 (0,25 điểm)\n• d) Ngân nói không đúng. Trong túi vẫn đủ 4 nhãn nên lần tới có thể ra hình nào cũng được (0,25 điểm)\n• Tự chấm: đúng cả bốn câu là **Đúng hết**; sai một phép chia, hoặc câu d thiếu lí do là **Đúng một phần**; chưa tính được tổng số lần lấy là **Chưa đúng**.',
        en: '• a) Possible outcomes: sun, cloud, leaf, star (0.25 pts)\n• Number of tries: 14 + 9 + 11 + 6 = 40 (0.25 pts)\n• b) Experimental probability of a leaf: 11 : 40 = 0.275 (0.25 pts)\n• c) Tries without a star: 40 − 6 = 34 (0.25 pts)\n• Experimental probability: 34 : 40 = 0.85 (0.25 pts)\n• d) Ngan is not right. All 4 stickers are still in the bag, so any picture can come up next (0.25 pts)\n• Mark yourself: all four parts right is **All right**; one wrong division, or no reason in part d, is **Partly right**; the total number of tries not found is **Not yet right**.' },
      figure: figWritten1 },
    // tl2 · 200 · 7/25 = 56; 200 · 46% = 92; 200 − 148 = 52; 52 : 200 = 26%
    { id: 'tl2', points: 1.5, review: 'm6-percent',
      prompt: { vi: '**Bài 2** (1,5 điểm). Giả sử lớp 6G gấp 200 con hạc giấy gồm ba màu. Hạc đỏ chiếm 7/25 tổng số, hạc vàng chiếm 46% tổng số, còn lại là hạc xanh.\na) Tính số hạc đỏ và số hạc vàng.\nb) Tính số hạc xanh.\nc) Hạc xanh chiếm bao nhiêu phần trăm tổng số hạc?',
        en: '**Problem 2** (1.5 points). Suppose class 6G folds 200 paper cranes in three colours. Red cranes are 7/25 of the total, yellow cranes are 46% of the total, and the rest are blue.\na) Find the number of red cranes and of yellow cranes.\nb) Find the number of blue cranes.\nc) What percentage of all the cranes are blue?' },
      solution: { vi: '• a) Số hạc đỏ: 200 · 7/25 = 56 (con) (0,25 điểm)\n• Số hạc vàng: 200 · 46% = 200 · 0,46 = 92 (con) (0,25 điểm)\n• b) Hạc đỏ và hạc vàng: 56 + 92 = 148 (con) (0,25 điểm)\n• Số hạc xanh: 200 − 148 = 52 (con) (0,25 điểm)\n• c) Tỉ số của số hạc xanh và tổng số hạc: 52 : 200 = 0,26 (0,25 điểm)\n• 0,26 = 26%. Hạc xanh chiếm 26% tổng số hạc (0,25 điểm)\n• Tự chấm: đúng cả ba câu là **Đúng hết**; đúng câu a nhưng sai câu b hoặc c là **Đúng một phần**; sai cả hai số ở câu a là **Chưa đúng**.',
        en: '• a) Red cranes: 200 · 7/25 = 56 (0.25 pts)\n• Yellow cranes: 200 · 46% = 200 · 0.46 = 92 (0.25 pts)\n• b) Red and yellow together: 56 + 92 = 148 (0.25 pts)\n• Blue cranes: 200 − 148 = 52 (0.25 pts)\n• c) Ratio of blue cranes to all cranes: 52 : 200 = 0.26 (0.25 pts)\n• 0.26 = 26%. Blue cranes are 26% of the total (0.25 pts)\n• Mark yourself: all three parts right is **All right**; part a right but b or c wrong is **Partly right**; both numbers in part a wrong is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'toan6-t5', course: 'toan6', grade: 6, month: 5, minutes: 45,
    title: { vi: 'Thi thử tháng 5 · Toán 6', en: 'May practice test · Grade 6 maths' },
    scope: { vi: 'Chương IX · Kết quả có thể, sự kiện, xác suất thực nghiệm (Bài 42–43) và ôn học kỳ 2 (Chương VI–IX)', en: 'Chapter IX · Outcomes, events, experimental probability (Lessons 42–43), and a review of semester 2 (Chapters VI–IX)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
