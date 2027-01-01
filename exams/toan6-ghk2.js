/* Ôn giữa học kỳ 2 · Toán 6 (Kết nối tri thức, tập hai): Chương VI · Phân số (Bài 23–27), Chương VII · Số thập phân (Bài 28–31).
 * 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước), 60 phút.
 * Phạm vi và thuật ngữ đối chiếu mục lục SGK Toán 6 tập hai và 4 bài m6-fractions, m6-fraction-ops, m6-decimals, m6-percent;
 * câu chữ, số liệu và hình đều tự soạn. Mỗi bài 6 câu, đủ 10 kĩ năng của 4 bài.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ cần xem lại, không đọc đáp số.
 * 9 hình (khung rộng 400, chữ cỡ 20 trở lên): q02, q04, q10, q12, q13, q19, q20, tl2 vẽ đúng tỉ lệ; tl3 là bảng số.
 * tests/exams-toan6-ghk2.test.js tính lại mọi đáp số, mọi phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', FILL = '#dbeafe', TINT = '#93c5fd';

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
    return '<line' + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '" stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, cls, fill, stroke) {
    return '<polygon class="' + cls + '" points="' + [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2" stroke-linejoin="round"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại P; en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(P, vi, opt, en) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(P[0]) + '" y="' + f(P[1] + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="20" font-weight="' + (opt.weight || 700) + '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en && en !== vi ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  function dot(P, color) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="6" fill="' + (color || INK) + '"/>'; }
  /** Vạch đo có hai đầu, nằm ngang hoặc thẳng đứng. */
  function span(A, B) {
    var up = A[0] === B[0], d = up ? [7, 0] : [0, 7], s = line(A, B, { color: SOFT, w: 2 });
    [A, B].forEach(function (P) { s += line([P[0] - d[0], P[1] - d[1]], [P[0] + d[0], P[1] + d[1]], { color: SOFT, w: 2 }); });
    return s;
  }
  /** Băng n ô bằng nhau, tô k ô đầu. */
  function strip(x, y, w, h, n, k) {
    var s = '', i;
    for (i = 0; i < n; i++) s += rect(x + i * w, y, w, h, i < k ? 'cell on' : 'cell', i < k ? TINT : '#fff', BLUE);
    return s;
  }
  /** Trục số có n khoảng bằng nhau từ x0 đến x1; major: { chỉ số vạch: nhãn }. */
  function axis(x0, x1, y, n, major) {
    var s = line([x0 - 22, y], [x1 + 22, y], { w: 2, cls: 'axis' }), i, x;
    for (i = 0; i <= n; i++) {
      x = x0 + (x1 - x0) * i / n;
      s += line([x, y - (major[i] ? 11 : 7)], [x, y + (major[i] ? 11 : 7)], { w: 2, cls: 'tick' });
      if (major[i]) s += label([x - (major[i].length > 1 ? 5 : 0), y + 30], major[i], { weight: 500, color: SOFT });
    }
    return s;
  }
  /** Bảng có dòng tiêu đề ở trên. rows: ô là chuỗi hoặc [vi, en]; ws: độ rộng các cột. */
  function table(x0, y0, ws, hgt, rows) {
    var i, x = x0, w = ws.reduce(function (a, b) { return a + b; }, 0), s = rect(x0, y0, w, hgt, 'head', FILL, SOFT);
    for (i = 0; i <= rows.length; i++) s += line([x0, y0 + i * hgt], [x0 + w, y0 + i * hgt], { color: SOFT, w: 2 });
    s += line([x0, y0], [x0, y0 + hgt * rows.length], { color: SOFT, w: 2 });
    ws.forEach(function (cw, c) {
      rows.forEach(function (r, k) { var v = r[c], two = typeof v !== 'string'; s += label([x + cw / 2, y0 + (k + 0.5) * hgt], two ? v[0] : v, { weight: k ? 500 : 700 }, two ? v[1] : ''); });
      x += cw;
      s += line([x, y0], [x, y0 + hgt * rows.length], { color: SOFT, w: 2 });
    });
    return s;
  }

  /* ---------- q02: trục số từ −1 đến 1, mỗi đơn vị 6 khoảng, K ở −4/6 ---------- */
  var figK = fig(110, axis(50, 350, 58, 12, { 0: '−1', 6: '0', 12: '1' }) + dot([200 - 150 * 4 / 6, 58], RED) + label([200 - 150 * 4 / 6, 30], 'K', { color: RED }),
    'Trục số từ −1 đến 1, mỗi đơn vị chia thành các khoảng bằng nhau. Điểm K nằm ở một vạch giữa −1 và 0.', 'A number line from −1 to 1, each unit split into equal steps. Point K is on a mark between −1 and 0.');
  /* ---------- q04: ba băng giấy, mỗi băng 6 ô, tô 6, 6, 5 ô ---------- */
  var figStrips = fig(176, strip(50, 18, 50, 36, 6, 6) + strip(50, 70, 50, 36, 6, 6) + strip(50, 122, 50, 36, 6, 5),
    'Ba băng giấy dài bằng nhau, mỗi băng chia thành các ô bằng nhau. Hai băng đầu được tô kín, băng thứ ba còn một ô trống.', 'Three paper strips of equal length, each split into equal cells. The first two are fully shaded; the third has one empty cell.');
  /* ---------- q10: mảnh vườn 96 m² vẽ thành 12 phần, 5 phần trồng rau ---------- */
  var figGarden = fig(150, label([200, 22], '96 m²') + span([32, 44], [368, 44]) + strip(32, 60, 28, 44, 12, 5) + label([102, 126], 'Rau', { color: BLUE }, 'Vegetables'),
    'Mảnh vườn 96 m² vẽ thành một băng chia các phần bằng nhau, vài phần đầu tô màu là đất trồng rau.', 'A 96 m² garden drawn as a strip of equal parts; the first few shaded parts are for vegetables.');
  /* ---------- q12: con đường 60 km, tuần 1 làm 2 trong 5 phần ---------- */
  var figRoad = fig(150, label([200, 22], '60 km') + span([50, 44], [350, 44]) + strip(50, 60, 60, 44, 5, 2) + label([110, 126], 'Tuần 1', { color: BLUE }, 'Week 1'),
    'Con đường 60 km vẽ thành băng 5 phần bằng nhau, 2 phần đầu tô màu là đoạn làm trong tuần 1.', 'A 60 km road drawn as a strip of 5 equal parts; the first 2 are the part done in week 1.');
  /* ---------- q13: trục số từ −2 đến −1, mỗi khoảng 0,1; M ở −1,35 ---------- */
  var figM = fig(110, axis(40, 360, 58, 10, { 0: '−2', 10: '−1' }) + dot([40 + 320 * 0.65, 58], RED) + label([40 + 320 * 0.65, 30], 'M', { color: RED }),
    'Đoạn trục số từ −2 đến −1 chia thành 10 khoảng bằng nhau. Điểm M nằm chính giữa hai vạch nhỏ.', 'Part of a number line from −2 to −1, split into 10 equal steps. Point M is halfway between two small marks.');
  /* ---------- q19: cây con 45 cm và cọc 1,2 m, 1 cm = 1,3 đơn vị ---------- */
  var figPlant = (function () {
    var k = 1.3, Y = 186, s = line([40, Y], [360, Y], { cls: 'ground' });
    s += line([140, Y], [140, Y - 45 * k], { color: GREEN, w: 4, cls: 'plant' });
    s += '<ellipse cx="127" cy="' + f(Y - 30) + '" rx="12" ry="5" fill="#86efac"/><ellipse cx="153" cy="' + f(Y - 42) + '" rx="12" ry="5" fill="#86efac"/>';
    s += rect(246, Y - 120 * k, 12, 120 * k, 'stake', '#fcd34d', '#b45309');
    s += span([100, Y], [100, Y - 45 * k]) + label([88, Y - 29], '45 cm', { anchor: 'end' }) + span([284, Y], [284, Y - 120 * k]) + label([298, Y - 78], '1,2 m', { anchor: 'start' }, '1.2 m');
    return fig(204, s, 'Một cây con cao 45 cm đứng cạnh một cái cọc cao 1,2 m.', 'A young plant 45 cm tall next to a stake 1.2 m tall.');
  })();
  /* ---------- q20: thanh pin 8 vạch, 5 vạch sáng ---------- */
  var figBattery = (function () {
    var s = rect(40, 24, 304, 76, 'case', '#f8fafc') + rect(344, 46, 16, 32, 'cap', INK), i;
    for (i = 0; i < 8; i++) s += rect(48 + i * 36.5, 32, 32.5, 60, i < 5 ? 'bar on' : 'bar', i < 5 ? '#4ade80' : '#fff', SOFT);
    return fig(124, s, 'Biểu tượng pin gồm các vạch bằng nhau, một số vạch màu xanh lá, các vạch còn lại màu trắng.', 'A battery icon made of equal bars; some bars are green and the rest are white.');
  })();
  /* ---------- tl2: 180 quyển sách, truyện chiếm 4 trong 9 phần ---------- */
  var figShelf = fig(150, label([200, 22], '180 quyển', {}, '180 books') + span([38, 44], [362, 44]) + strip(38, 60, 36, 44, 9, 4) + label([110, 126], 'Truyện', { color: BLUE }, 'Stories'),
    'Băng 9 phần bằng nhau là 180 quyển sách, 4 phần đầu tô màu là truyện.', 'A strip of 9 equal parts stands for 180 books; the first 4 shaded parts are stories.');
  /* ---------- tl3: bảng giá ---------- */
  var figBill = fig(176, table(35, 16, [90, 90, 150], 36, [[['Món', 'Item'], 'kg', ['Giá 1 kg', 'Price per kg']], [['Cá', 'Fish'], ['1,4', '1.4'], '85 000'], [['Ổi', 'Guava'], ['2,5', '2.5'], '32 000'], [['Rau', 'Greens'], ['0,8', '0.8'], '20 000']]),
    'Bảng: cá 1,4 kg, giá 85 000 đồng một kg; ổi 2,5 kg, giá 32 000 đồng một kg; rau 0,8 kg, giá 20 000 đồng một kg.', 'Table: fish 1.4 kg at 85 000 dong per kg; guava 2.5 kg at 32 000 dong per kg; greens 0.8 kg at 20 000 dong per kg.');

  var FR = 'm6-fractions', FO = 'm6-fraction-ops', DE = 'm6-decimals', PC = 'm6-percent';
  var groups = [
    { title: { vi: 'Phần 1 · Phân số bằng nhau, so sánh phân số, hỗn số dương (Bài 23, 24)', en: 'Part 1 · Equal fractions, comparing fractions, mixed numbers (Lessons 23, 24)' }, items: [
      // q01 · nhận biết · (−6) · (−5) = 10 · 3 = 30.
      q('q01', 'connect', FR, 'Phân số nào bằng −6/10?', 'Which fraction is equal to −6/10?', [
        o('−3/−5', '−3/−5', 'Tử và mẫu cùng âm thì phân số này là số dương hay số âm?', 'The top and bottom are both negative. Is this fraction positive or negative?'),   // lỗi: đổi dấu cả hai mà coi như chỉ đổi một
        o('3/−5', '3/−5', 'Chia cả tử và mẫu của −6/10 cho −2.', 'Divide the top and bottom of −6/10 by −2.', true),
        o('−16/20', '−16/20', 'Cách này thêm 10 đơn vị vào cả hai số. Con chỉ được nhân hoặc chia cả tử và mẫu với cùng một số khác 0.', 'This moves both numbers by 10. You may only multiply or divide the top and bottom by the same non-zero number.'),   // lỗi: thêm 10
        o('5/−3', '5/−3', 'Con so lại vị trí của tử và mẫu, rồi kiểm tra bằng nhân chéo.', 'Look at which number is on top, then check by cross-multiplying.')   // lỗi: đảo tử và mẫu
      ], 'Chia cả tử và mẫu cho −2: −6/10 = 3/−5. Nhân chéo cũng khớp: (−6) · (−5) = 10 · 3 = 30.', 'Divide the top and bottom by −2: −6/10 = 3/−5. Cross-multiplying agrees: (−6) · (−5) = 10 · 3 = 30.'),
      // q02 · đọc trục số · 4 khoảng 1/6 bên trái 0 ⇒ −4/6 = −2/3.
      q('q02', 'connect', FR, 'Điểm K trên trục số biểu diễn phân số tối giản nào?', 'Which fraction in lowest terms does point K show?', [
        o('−1/3', '−1/3', 'Số này đếm các khoảng từ −1. Con đếm từ số 0 sang trái đến K.', 'This counts the steps from −1. Count from 0 leftwards to K.'),   // lỗi: đếm từ −1
        o('2/3', '2/3', 'K nằm bên trái hay bên phải số 0? Con xem lại dấu.', 'Is K to the left or right of 0? Check the sign.'),   // lỗi: quên dấu
        o('−4/5', '−4/5', 'Số này đếm các vạch nhỏ bên trong. Từ 0 đến −1 có mấy **khoảng**?', 'This counts the small marks inside. How many **steps** are there from 0 to −1?'),   // lỗi: đếm vạch thay vì khoảng
        o('−2/3', '−2/3', 'K cách 0 bốn khoảng về bên trái, mỗi khoảng là 1/6.', 'K is four steps to the left of 0, and each step is 1/6.', true)
      ], 'Từ 0 đến −1 có 6 khoảng, mỗi khoảng là 1/6. K cách 0 bốn khoảng về bên trái nên là −4/6 = −2/3.', 'There are 6 steps from 0 to −1, so each is 1/6. K is four steps left of 0, which is −4/6 = −2/3.', figK),
      // q03 · thông hiểu · mẫu chung 12: −10 < −9 < −7.
      q('q03', 'explain', FR, 'Cách nào xếp đúng ba phân số −3/4, −5/6, −7/12 từ bé đến lớn?', 'Which line puts −3/4, −5/6 and −7/12 in order from smallest to largest?', [
        o('−5/6 < −3/4 < −7/12', '−5/6 < −3/4 < −7/12', 'Quy đồng mẫu 12 thì ba tử là −10, −9, −7.', 'With denominator 12 the tops are −10, −9 and −7.', true),
        o('−7/12 < −3/4 < −5/6', '−7/12 < −3/4 < −5/6', 'Thứ tự này đúng cho ba số dương 7/12, 3/4, 5/6. Với số âm thì sao?', 'This order works for the positive numbers 7/12, 3/4, 5/6. What about negative ones?'),   // lỗi: so như số dương
        o('−7/12 < −5/6 < −3/4', '−7/12 < −5/6 < −3/4', 'Cách này chỉ so ba tử −7, −5, −3. Muốn so tử, ba phân số phải có cùng mẫu dương.', 'This only compares the tops −7, −5, −3. To compare tops, the fractions need the same positive denominator.'),   // lỗi: so tử khi khác mẫu
        o('−3/4 < −5/6 < −7/12', '−3/4 < −5/6 < −7/12', 'Cách này xếp theo mẫu 4, 6, 12. Con quy đồng mẫu trước rồi mới so tử.', 'This follows the denominators 4, 6, 12. Find a common denominator first, then compare the tops.')   // lỗi: xếp theo mẫu
      ], 'Quy đồng: −3/4 = −9/12, −5/6 = −10/12. Vì −10 < −9 < −7 nên −5/6 < −3/4 < −7/12.', 'With a common denominator: −3/4 = −9/12 and −5/6 = −10/12. Since −10 < −9 < −7, we get −5/6 < −3/4 < −7/12.'),
      // q04 · đọc hình · 2 băng đầy + 5/6.
      q('q04', 'connect', FR, 'Mỗi băng giấy trong hình là 1 đơn vị. Phần tô màu của cả ba băng bằng bao nhiêu?', 'Each paper strip is 1 unit. How much is shaded in all three strips together?', [
        o('17/18', '17/18', 'Cách này coi cả ba băng là 1 đơn vị. Đề cho mỗi băng là 1 đơn vị.', 'This treats all three strips as 1 unit. Here each strip is 1 unit.'),   // lỗi: đổi đơn vị
        o('3 5/6', '3 5/6', 'Băng thứ ba chưa được tô kín. Con đếm lại số băng tô kín.', 'The third strip is not full. Count the full strips again.'),   // lỗi: tính băng chưa đầy là 1
        o('2 5/6', '2 5/6', 'Hai băng tô kín, băng thứ ba tô 5 trong 6 ô.', 'Two strips are full, and the third has 5 of 6 cells shaded.', true),
        o('2 1/6', '2 1/6', 'Phần phân số ở đây là ô trống của băng thứ ba. Đề hỏi phần được tô.', 'The fraction part here is the empty cell. The question asks for the shaded part.')   // lỗi: lấy ô trống
      ], 'Hai băng tô kín là 2 đơn vị, băng thứ ba tô 5/6. Cả thảy là 2 5/6, cũng bằng 17/6.', 'Two full strips are 2 units and the third is 5/6 shaded. Together that is 2 5/6, which is also 17/6.', figStrips),
      // q05 · tìm chỗ sai · 4 3/7 = 31/7.
      q('q05', 'find-error', FR, 'Bạn Khôi viết: 4 3/7 = (4 · 3 + 7)/7 = 19/7. Nhận xét nào đúng?', 'Khoi writes 4 3/7 = (4 · 3 + 7)/7 = 19/7. Which comment is right?', [
        o('Tử phải là 4 + 3, mẫu giữ nguyên', 'The top should be 4 + 3, same bottom', 'Mỗi đơn vị có bao nhiêu phần bảy? Số 4 ở đây là 4 đơn vị, không phải 4 phần bảy.', 'How many sevenths are in one unit? The 4 here means 4 units, not 4 sevenths.'),   // lỗi: cộng phần nguyên vào tử
        o('Tử phải là 4 · 7 + 3, mẫu giữ nguyên', 'The top should be 4 · 7 + 3, same bottom', 'Mỗi đơn vị là 7/7 nên 4 đơn vị là 28 phần bảy, thêm 3 phần bảy nữa.', 'One unit is 7/7, so 4 units are 28 sevenths, plus 3 more sevenths.', true),
        o('Tử phải là 43, mẫu giữ nguyên', 'The top should be 43, same bottom', 'Viết liền 4 và 3 là coi 4 như 40 phần bảy. Con đổi 4 đơn vị ra phần bảy.', 'Writing 4 and 3 together treats 4 as 40 sevenths. Change 4 units into sevenths.'),   // lỗi: viết liền
        o('Bạn Khôi viết đúng, không phải sửa', 'Khoi is right, nothing to change', 'Con thử ước lượng: 19/7 có lớn hơn 4 không?', 'Make a quick estimate: is 19/7 more than 4?')   // lỗi: không kiểm
      ], 'Bạn Khôi nhân phần nguyên với tử. Phải nhân với mẫu: 4 3/7 = (4 · 7 + 3)/7 = 31/7.', 'Khoi multiplied the whole part by the top. Multiply by the bottom instead: 4 3/7 = (4 · 7 + 3)/7 = 31/7.'),
      // q06 · đời sống · 100/60 = 5/3 = 1 2/3.
      q('q06', 'real-world', FR, 'Giả sử một buổi diễn xiếc dài 100 phút. Thời gian đó bằng bao nhiêu giờ?', 'Suppose a circus show lasts 100 minutes. How many hours is that?', [
        o('1 giờ', '1 hour', 'Cách này coi một giờ có 100 phút. Con nhớ lại một giờ có bao nhiêu phút.', 'This treats an hour as 100 minutes. How many minutes are in an hour?'),   // lỗi: 1 giờ = 100 phút
        o('1 2/5 giờ', '1 2/5 hours', 'Sau 1 giờ còn 40 phút là đúng. Nhưng 40 phút phải so với 60, không so với 100.', 'It is right that 40 minutes are left after 1 hour. But compare 40 with 60, not with 100.'),   // lỗi: 40/100
        o('1 1/3 giờ', '1 1/3 hours', 'Phần phân số này ứng với 20 phút, là số phút còn thiếu để đủ 2 giờ. Con xem sau 1 giờ còn bao nhiêu phút.', 'This fraction part stands for 20 minutes, the time missing to make 2 hours. How many minutes are left after 1 hour?'),   // lỗi: lấy phần thiếu
        o('1 2/3 giờ', '1 2/3 hours', '100 phút là 1 giờ và 40 phút, mà 40/60 = 2/3.', '100 minutes is 1 hour and 40 minutes, and 40/60 = 2/3.', true)
      ], '100 phút = 100/60 giờ = 5/3 giờ = 1 2/3 giờ.', '100 minutes = 100/60 hours = 5/3 hours = 1 2/3 hours.')
    ] },
    { title: { vi: 'Phần 2 · Các phép tính với phân số, hai bài toán về phân số (Bài 25–27)', en: 'Part 2 · Operations with fractions, two kinds of fraction problems (Lessons 25–27)' }, items: [
      // q07 · thông hiểu · 8/36 + 15/36.
      q('q07', 'compute', FO, 'Kết quả của phép tính 2/9 − (−5/12) là bao nhiêu?', 'What is 2/9 − (−5/12)?', [
        o('−7/36', '−7/36', 'Con xem lại dấu. Trừ một số âm là cộng với số đối của số đó.', 'Check the signs. Subtracting a negative number means adding its opposite.'),   // lỗi: 8 − 15
        o('1/3', '1/3', 'Cách này cộng tử với tử, mẫu với mẫu. Con quy đồng mẫu trước đã.', 'This adds the tops and adds the bottoms. Find a common denominator first.'),   // lỗi: 7/21
        o('23/36', '23/36', 'Trừ −5/12 là cộng 5/12, mẫu chung là 36.', 'Subtracting −5/12 is adding 5/12; the common denominator is 36.', true),
        o('23/108', '23/108', 'Các tử được quy đồng theo mẫu 36. Mẫu của kết quả có khớp với các tử ấy không?', 'The tops were changed to match denominator 36. Does the bottom of the result match them?')   // lỗi: tử theo mẫu 36, ghi mẫu 9 · 12
      ], '2/9 − (−5/12) = 2/9 + 5/12 = 8/36 + 15/36 = 23/36.', '2/9 − (−5/12) = 2/9 + 5/12 = 8/36 + 15/36 = 23/36.'),
      // q08 · tìm chỗ sai · 5/8 − 2/8 = 3/8.
      q('q08', 'find-error', FO, 'Bạn Phúc tính: 5/8 − 1/8 · 2 = 4/8 · 2 = 1. Nhận xét nào đúng?', 'Phuc works out 5/8 − 1/8 · 2 = 4/8 · 2 = 1. Which comment is right?', [
        o('Phải nhân 1/8 với 2 trước, rồi mới trừ', 'Multiply 1/8 by 2 first, then subtract', 'Không có ngoặc thì nhân trước, trừ sau, giống như với số nguyên.', 'With no brackets, multiply before subtracting, just as with integers.', true),
        o('Phải đổi 2 thành 2/8, rồi mới nhân', 'Change 2 into 2/8 first, then multiply', '2 có bằng 2/8 không? Con so 2/8 với 1.', 'Is 2 equal to 2/8? Compare 2/8 with 1.'),   // lỗi: coi 2 = 2/8
        o('Tính sai hiệu, vì 5/8 − 1/8 không bằng 4/8', 'The difference is wrong: 5/8 − 1/8 is not 4/8', 'Hai phân số cùng mẫu thì trừ tử, giữ mẫu. Con kiểm lại hiệu này rồi xem thứ tự tính.', 'With equal denominators, subtract the tops. Check this difference, then look at the order of operations.'),   // lỗi: nghi nhầm phép trừ
        o('Bạn Phúc tính đúng, vì phải làm từ trái sang phải', 'Phuc is right, because we work from left to right', 'Chỉ tính từ trái sang phải khi các phép tính cùng loại cộng trừ, hoặc cùng loại nhân chia. Ở đây có những phép nào?', 'Working left to right is for only adding and subtracting, or only multiplying and dividing. Which operations are here?')   // lỗi: luôn tính từ trái sang
      ], 'Nhân trước: 1/8 · 2 = 2/8. Sau đó trừ: 5/8 − 2/8 = 3/8.', 'Multiply first: 1/8 · 2 = 2/8. Then subtract: 5/8 − 2/8 = 3/8.'),
      // q09 · đời sống · 9/2 : 3/4 = 6.
      q('q09', 'real-world', FO, 'Bà có 4 1/2 lít mật ong, rót đầy vào các chai 3/4 lít. Bà rót được bao nhiêu chai?', 'Grandma has 4 1/2 litres of honey and fills bottles that hold 3/4 litre each. How many bottles can she fill?', [
        o('3 chai', '3 bottles', 'Cách này lấy 4 1/2 nhân 3/4 rồi bỏ phần lẻ. Muốn biết có bao nhiêu phần 3/4, con dùng phép tính nào?', 'This multiplies 4 1/2 by 3/4 and drops the fraction. Which operation tells how many lots of 3/4 there are?'),   // lỗi: 9/2 · 3/4 = 3 3/8
        o('5 chai', '5 bottles', 'Cách này chỉ rót 4 lít. Con đổi cả hỗn số 4 1/2 ra phân số.', 'This only uses 4 litres. Change the whole mixed number 4 1/2 into a fraction.'),   // lỗi: 4 : 3/4
        o('18 chai', '18 bottles', 'Số này đúng khi mỗi chai chỉ đựng 1/4 lít. Con đọc lại dung tích của chai.', 'This fits bottles that hold only 1/4 litre. Read the size of the bottle again.'),   // lỗi: chia cho 1/4
        o('6 chai', '6 bottles', '9/2 : 3/4 = 9/2 · 4/3.', '9/2 : 3/4 = 9/2 · 4/3.', true)
      ], '4 1/2 = 9/2. Số chai là 9/2 : 3/4 = 9/2 · 4/3 = 36/6 = 6.', '4 1/2 = 9/2. The number of bottles is 9/2 : 3/4 = 9/2 · 4/3 = 36/6 = 6.'),
      // q10 · thông hiểu · 96 · 5/12 = 40.
      q('q10', 'real-world', FO, 'Mảnh vườn của trường rộng 96 m², trong đó 5/12 diện tích trồng rau. Phần trồng rau rộng bao nhiêu mét vuông?', 'The school garden covers 96 m², and 5/12 of it is for vegetables. How many square metres is the vegetable part?', [
        o('8', '8', 'Số này mới là một phần trong 12 phần bằng nhau. Con xem có mấy phần trồng rau.', 'This is just one of the 12 equal parts. How many parts are for vegetables?'),   // lỗi: dừng ở 1/12
        o('40', '40', '96 · 5/12: mỗi phần 8 m², có 5 phần.', '96 · 5/12: each part is 8 m², and there are 5 parts.', true),
        o('56', '56', 'Số này là phần đất không trồng rau. Con xem lại đề hỏi phần nào.', 'This is the part without vegetables. Check which part is asked for.'),   // lỗi: lấy phần còn lại
        o('91', '91', 'Cách này lấy 96 trừ 5. 5/12 là 5 phần trong 12 phần, không phải 5 m².', 'This is 96 minus 5. 5/12 means 5 parts out of 12, not 5 m².')   // lỗi: 96 − 5
      ], 'Biết cả mảnh vườn, tìm một phần thì nhân: 96 · 5/12 = 40 (m²).', 'The whole is known and a part is wanted, so multiply: 96 · 5/12 = 40 (m²).', figGarden),
      // q11 · vận dụng · 36 : 4/9 = 81; 81 − 36 = 45.
      q('q11', 'real-world', FO, 'Ngân đã gấp 36 ngôi sao giấy, bằng 4/9 số sao Ngân định gấp. Ngân còn phải gấp bao nhiêu ngôi sao nữa?', 'Ngan has folded 36 paper stars, which is 4/9 of the number she plans to fold. How many more stars must she fold?', [
        o('45', '45', 'Mỗi phần có 36 : 4 = 9 ngôi sao, còn 5 phần chưa gấp.', 'Each part is 36 : 4 = 9 stars, and 5 parts are left.', true),
        o('81', '81', 'Số này là tất cả số sao Ngân định gấp. Con đọc lại câu hỏi.', 'This is the total number she plans to fold. Read the question again.'),   // lỗi: dừng ở cả số
        o('16', '16', 'Cách này lấy 4/9 của 36. Ở đây 36 đã là 4/9 của cả số sao rồi.', 'This takes 4/9 of 36. But 36 is already 4/9 of all the stars.'),   // lỗi: 36 · 4/9
        o('20', '20', 'Cách này lấy 5/9 của 36. Con tìm cả số sao định gấp trước.', 'This takes 5/9 of 36. First find the total number of stars planned.')   // lỗi: 36 · 5/9
      ], 'Số sao định gấp là 36 : 4/9 = 36 · 9/4 = 81. Còn phải gấp 81 − 36 = 45 ngôi sao.', 'The total planned is 36 : 4/9 = 36 · 9/4 = 81. She must still fold 81 − 36 = 45 stars.'),
      // q12 · vận dụng · 60 · 3/5 = 36; 36 · 2/3 = 24.
      q('q12', 'real-world', FO, 'Đội thợ sửa con đường dài 60 km. Tuần 1 đội sửa 2/5 con đường, tuần 2 sửa 1/3 **đoạn còn lại**. Sau hai tuần còn bao nhiêu ki-lô-mét chưa sửa?', 'A team repairs a 60 km road. In week 1 they repair 2/5 of the road; in week 2 they repair 1/3 of **what is left**. How many kilometres are still not repaired after two weeks?', [
        o('16', '16', 'Cách này lấy 1/3 của cả con đường. Đề nói 1/3 của đoạn nào?', 'This takes 1/3 of the whole road. The question says 1/3 of which part?'),   // lỗi: 60 − 24 − 20
        o('36', '36', 'Số này là đoạn còn lại sau tuần 1. Con tính tiếp tuần 2.', 'This is what is left after week 1. Go on to week 2.'),   // lỗi: dừng sau tuần 1
        o('24', '24', 'Sau tuần 1 còn 36 km, tuần 2 sửa 12 km.', 'After week 1, 36 km are left; week 2 repairs 12 km.', true),
        o('12', '12', 'Số này là đoạn sửa trong tuần 2. Con đọc lại câu hỏi.', 'This is the part repaired in week 2. Read the question again.')   // lỗi: lấy đoạn tuần 2
      ], 'Tuần 1 sửa 60 · 2/5 = 24 (km), còn 36 km. Tuần 2 sửa 36 · 1/3 = 12 (km). Còn lại 36 − 12 = 24 (km).', 'Week 1: 60 · 2/5 = 24 (km), leaving 36 km. Week 2: 36 · 1/3 = 12 (km). Still to do: 36 − 12 = 24 (km).', figRoad)
    ] },
    { title: { vi: 'Phần 3 · Số thập phân, làm tròn và ước lượng (Bài 28–30)', en: 'Part 3 · Decimals, rounding and estimating (Lessons 28–30)' }, items: [
      // q13 · đọc trục số · −1,35.
      q('q13', 'connect', DE, 'Điểm M trên trục số biểu diễn số nào?', 'Which number does point M show on the number line?', [
        o('−1,65', '−1.65', 'Cách này đếm từ −2 sang phải. Số âm có phần số đếm từ 0 sang trái, nên con đếm từ −1 sang trái.', 'This counts from −2 to the right. A negative number is counted from 0 to the left, so count from −1 leftwards.'),   // lỗi: đếm từ −2
        o('−1,35', '−1.35', 'Từ −1 sang trái 3 khoảng rưỡi, mỗi khoảng 0,1.', 'From −1, go left three and a half steps of 0.1.', true),
        o('1,35', '1.35', 'M nằm giữa −2 và −1. Con xem lại dấu của số.', 'M lies between −2 and −1. Check the sign.'),   // lỗi: quên dấu
        o('−1,305', '−1.305', 'Nửa của 0,1 là bao nhiêu? Con xem lại chữ số cuối nằm ở hàng nào.', 'What is half of 0.1? Check which place the last digit belongs in.')   // lỗi: viết nửa khoảng là 0,005
      ], 'Mỗi khoảng nhỏ là 0,1. Từ −1 sang trái 3 khoảng là −1,3, thêm nửa khoảng (0,05) là −1,35.', 'Each small step is 0.1. Three steps left of −1 is −1.3, and half a step (0.05) more is −1.35.', figM),
      // q14 · thông hiểu · 12,4 = 12,400 > 12,38 > 12,375 > 12,05.
      q('q14', 'explain', DE, 'Giả sử bốn máy đo đặt dưới hồ, độ cao so với mặt hồ lần lượt là −12,4 m; −12,38 m; −12,375 m; −12,05 m. Máy ở **sâu nhất** có độ cao nào?', 'Suppose four sensors sit in a lake at heights −12.4 m, −12.38 m, −12.375 m and −12.05 m compared with the surface. What is the height of the **deepest** one?', [
        o('−12,4 m', '−12.4 m', 'Viết thành 12,400 thì đây là phần số lớn nhất, nên máy này ở sâu nhất.', 'Written as 12.400, this is the largest without its minus sign, so this sensor is deepest.', true),
        o('−12,38 m', '−12.38 m', 'Cách này so 38 với 4. Con viết thêm chữ số 0 cho các số có cùng số chữ số sau dấu phẩy.', 'This compares 38 with 4. Add zeros so the numbers have the same number of decimal digits.'),   // lỗi: 38 > 4
        o('−12,375 m', '−12.375 m', 'Nhiều chữ số hơn chưa chắc là số lớn hơn. Con so từng hàng, bắt đầu từ hàng phần mười.', 'More digits do not make a larger number. Compare place by place, starting with tenths.'),   // lỗi: 375 lớn nhất
        o('−12,05 m', '−12.05 m', 'Đây là số lớn nhất trong bốn số. Máy ở độ cao lớn nhất thì gần hay xa mặt hồ?', 'This is the largest of the four numbers. Is the highest sensor near the surface or far from it?')   // lỗi: chọn số lớn nhất
      ], 'So phần số: 12,400 > 12,380 > 12,375 > 12,050. Phần số lớn nhất thì số âm bé nhất, nên máy sâu nhất ở −12,4 m.', 'Without the minus signs: 12.400 > 12.380 > 12.375 > 12.050. The largest of these gives the smallest negative number, so the deepest is at −12.4 m.'),
      // q15 · thông hiểu · −1,8 − 1,2 = −3.
      q('q15', 'compute', DE, 'Kết quả của phép tính (−3,6) · 0,5 − 1,2 là bao nhiêu?', 'What is (−3.6) · 0.5 − 1.2?', [
        o('−0,6', '−0.6', 'Con xem lại bước cuối: từ một số âm, trừ tiếp 1,2 thì đi sang trái hay sang phải trên trục số?', 'Look at the last step: starting from a negative number, does subtracting 1.2 go left or right on the number line?'),   // lỗi: −1,8 + 1,2
        o('2,52', '2.52', 'Cách này lấy 0,5 − 1,2 trước. Không có ngoặc thì phép nào làm trước?', 'This does 0.5 − 1.2 first. With no brackets, which operation comes first?'),   // lỗi: trừ trước
        o('−19,2', '−19.2', 'Con xem lại dấu phẩy của tích. Một nửa của 3,6 là bao nhiêu?', 'Check the decimal point in the product. What is half of 3.6?'),   // lỗi: tích −18
        o('−3', '−3', 'Tích là −1,8, rồi trừ tiếp 1,2.', 'The product is −1.8; then subtract 1.2.', true)
      ], '(−3,6) · 0,5 = −1,8. Sau đó −1,8 − 1,2 = −(1,8 + 1,2) = −3.', '(−3.6) · 0.5 = −1.8. Then −1.8 − 1.2 = −(1.8 + 1.2) = −3.'),
      // q16 · nếu… thì… · 1 + 2 = 3 chữ số sau dấu phẩy.
      q('q16', 'what-if', DE, 'Biết 36 · 17 = 612. Nếu đổi hai thừa số thành 3,6 và 0,17 thì tích bằng bao nhiêu?', 'We know 36 · 17 = 612. If the factors change to 3.6 and 0.17, what is the product?', [
        o('61,2', '61.2', 'Cách này mới tính chữ số sau dấu phẩy của 3,6. Con đếm cả thừa số kia.', 'This only uses the decimal digit of 3.6. Count the other factor too.'),   // lỗi: chỉ đếm thừa số thứ nhất
        o('6,12', '6.12', 'Cách này mới tính các chữ số sau dấu phẩy của 0,17. Con đếm cả thừa số kia.', 'This only uses the decimal digits of 0.17. Count the other factor too.'),   // lỗi: chỉ đếm thừa số thứ hai
        o('0,612', '0.612', 'Hai thừa số có tất cả 3 chữ số sau dấu phẩy.', 'The two factors have 3 decimal digits altogether.', true),
        o('0,0612', '0.0612', 'Chữ số 0 đứng trước dấu phẩy không được đếm. Con đếm lại các chữ số đứng **sau** dấu phẩy.', 'The 0 before the decimal point does not count. Count only the digits **after** it.')   // lỗi: đếm cả chữ số 0 ở phần nguyên
      ], 'Thừa số 3,6 có một chữ số sau dấu phẩy, 0,17 có hai. Tích có 1 + 2 = 3 chữ số sau dấu phẩy: 0,612.', '3.6 has one decimal digit and 0.17 has two. The product has 1 + 2 = 3 decimal digits: 0.612.'),
      // q17 · thông hiểu · chữ số bên phải hàng phần trăm là 4.
      q('q17', 'compute', DE, 'Làm tròn số −5,2749 đến hàng phần trăm thì được số nào?', 'Round −5.2749 to the nearest hundredth. What do you get?', [
        o('−5,27', '−5.27', 'Ngay bên phải hàng phần trăm là chữ số 4, bé hơn 5.', 'The digit just right of the hundredths place is 4, which is less than 5.', true),
        o('−5,28', '−5.28', 'Cách này làm tròn hai lần liền. Con chỉ nhìn **một** chữ số ngay bên phải hàng phần trăm của số ban đầu.', 'This rounds twice in a row. Look at just **one** digit, right of the hundredths place in the original number.'),   // lỗi: 5,2749 → 5,275 → 5,28
        o('−5,275', '−5.275', 'Số này được làm tròn đến hàng phần nghìn. Hàng phần trăm là chữ số thứ mấy sau dấu phẩy?', 'This is rounded to the nearest thousandth. Which digit after the point is the hundredths digit?'),   // lỗi: nhầm hàng
        o('−5,3', '−5.3', 'Số này được làm tròn đến hàng phần mười. Hàng phần trăm là chữ số thứ mấy sau dấu phẩy?', 'This is rounded to the nearest tenth. Which digit after the point is the hundredths digit?')   // lỗi: nhầm hàng
      ], 'Làm tròn phần số 5,2749: chữ số hàng phần trăm là 7, bên phải là 4 < 5 nên giữ nguyên, được 5,27. Viết lại dấu trừ: −5,27.', 'Round 5.2749: the hundredths digit is 7 and the next digit is 4 < 5, so keep it: 5.27. Put the minus sign back: −5.27.'),
      // q18 · đời sống · 50 · 7 000 = 350 000.
      q('q18', 'real-world', DE, 'Giả sử cô giáo mua 48 hộp sữa, mỗi hộp 6 900 đồng. Làm tròn 48 đến hàng chục và 6 900 đến hàng nghìn rồi nhân, cô ước lượng được bao nhiêu tiền?', 'Suppose a teacher buys 48 cartons of milk at 6 900 dong each. She rounds 48 to the nearest ten and 6 900 to the nearest thousand, then multiplies. What is her estimate?', [
        o('280 000 đồng', '280 000 dong', 'Con xem lại cách làm tròn 48: chữ số hàng đơn vị là 8, từ 5 trở lên thì hàng chục thế nào?', 'Check how 48 is rounded: the ones digit is 8. What happens to the tens digit when that is 5 or more?'),   // lỗi: 48 → 40
        o('300 000 đồng', '300 000 dong', 'Con xem lại cách làm tròn 6 900: chữ số hàng trăm là 9, vậy hàng nghìn thế nào?', 'Check how 6 900 is rounded: the hundreds digit is 9. What happens to the thousands digit?'),   // lỗi: 6 900 → 6 000
        o('331 200 đồng', '331 200 dong', 'Số này là kết quả tính đúng. Đề hỏi số tiền **ước lượng** sau khi làm tròn.', 'This is the exact cost. The question asks for the **estimate** after rounding.'),   // lỗi: tính đúng, không ước lượng
        o('350 000 đồng', '350 000 dong', '48 ≈ 50 và 6 900 ≈ 7 000.', '48 ≈ 50 and 6 900 ≈ 7 000.', true)
      ], '48 ≈ 50, 6 900 ≈ 7 000. Ước lượng: 50 · 7 000 = 350 000 (đồng). Cả hai số đều làm tròn lên nên số tiền thật ít hơn một chút.', '48 ≈ 50 and 6 900 ≈ 7 000. The estimate is 50 · 7 000 = 350 000 (dong). Both numbers were rounded up, so the real cost is a little less.')
    ] },
    { title: { vi: 'Phần 4 · Tỉ số và tỉ số phần trăm (Bài 31)', en: 'Part 4 · Ratios and percentages (Lesson 31)' }, items: [
      // q19 · thông hiểu · 45 : 120 = 3/8.
      q('q19', 'compute', PC, 'Tỉ số giữa chiều cao của cây con và chiều cao của cái cọc trong hình là bao nhiêu?', 'What is the ratio of the height of the young plant to the height of the stake?', [
        o('8/3', '8/3', 'Tỉ số này lớn hơn 1, tức là cây cao hơn cọc. Con xem lại thứ tự của phép chia.', 'This ratio is more than 1, so the plant would be taller than the stake. Check the order of the division.'),   // lỗi: đảo thứ tự
        o('3/8', '3/8', 'Đổi 1,2 m = 120 cm rồi rút gọn 45/120.', 'Change 1.2 m to 120 cm, then simplify 45/120.', true),
        o('37,5', '37.5', 'Cách này lấy 45 chia 1,2. Hai chiều cao đã cùng đơn vị chưa?', 'This divides 45 by 1.2. Are the two heights in the same unit?'),   // lỗi: chưa đổi đơn vị
        o('3/11', '3/11', 'Cách này so cây với tổng chiều cao của cây và cọc. Đề hỏi so với cái cọc.', 'This compares the plant with the total of both heights. The question compares it with the stake.')   // lỗi: 45/165
      ], '1,2 m = 120 cm. Tỉ số là 45 : 120 = 45/120 = 3/8.', '1.2 m = 120 cm. The ratio is 45 : 120 = 45/120 = 3/8.', figPlant),
      // q20 · đọc hình · 5/8 · 100% = 62,5%.
      q('q20', 'connect', PC, 'Giả sử mỗi vạch trên biểu tượng pin ứng với một lượng pin như nhau, vạch xanh là phần pin còn lại. Pin còn bao nhiêu phần trăm?', 'Suppose each bar on the battery icon stands for the same amount of charge, and the green bars show what is left. What percentage is left?', [
        o('5%', '5%', 'Số này đếm số vạch xanh. Con so số vạch xanh với tất cả số vạch rồi nhân với 100%.', 'This counts the green bars. Compare them with all the bars, then multiply by 100%.'),   // lỗi: đọc số vạch thành %
        o('37,5%', '37.5%', 'Số này là phần pin đã dùng, ứng với các vạch trắng. Con xem lại đề hỏi phần nào.', 'This is the charge already used, shown by the white bars. Check which part is asked for.'),   // lỗi: lấy vạch trắng
        o('62,5%', '62.5%', 'Có 5 vạch xanh trong 8 vạch: 5/8 · 100%.', 'There are 5 green bars out of 8: 5/8 · 100%.', true),
        o('160%', '160%', 'Pin còn lại có thể nhiều hơn cả viên pin đầy không? Con xem lại số nào chia cho số nào.', 'Can the charge left be more than a full battery? Check which number is divided by which.')   // lỗi: 8/5
      ], 'Có 5 vạch xanh trong tất cả 8 vạch. Pin còn 5/8 · 100% = 62,5%.', 'There are 5 green bars out of 8. The charge left is 5/8 · 100% = 62.5%.', figBattery),
      // q21 · thông hiểu · 260 · 35/100 = 91.
      q('q21', 'compute', PC, 'Một trại nuôi 260 con vịt, trong đó 35% là vịt trắng. Trại có bao nhiêu con vịt trắng?', 'A farm has 260 ducks, and 35% of them are white. How many white ducks are there?', [
        o('35', '35', 'Số này đọc luôn số phần trăm thành số vịt. 35% nghĩa là 35 con trong mỗi 100 con.', 'This reads the percentage as a number of ducks. 35% means 35 in every 100.'),   // lỗi: đọc % thành số con
        o('169', '169', 'Số này là số vịt không phải màu trắng. Con xem lại câu hỏi.', 'This is the number of ducks that are not white. Read the question again.'),   // lỗi: lấy 65%
        o('225', '225', 'Cách này lấy 260 trừ 35. Phần trăm của một số là phép nhân.', 'This is 260 minus 35. A percentage of a number is found by multiplying.'),   // lỗi: 260 − 35
        o('91', '91', '260 · 35/100.', '260 · 35/100.', true)
      ], 'Tìm 35% của 260: 260 · 35/100 = 91 (con).', 'Find 35% of 260: 260 · 35/100 = 91 (ducks).'),
      // q22 · vận dụng · 45 : 60/100 = 75.
      q('q22', 'real-world', PC, 'Nhà bà đã gói 45 chiếc bánh chưng, bằng 60% số bánh cần gói. Nhà bà cần gói tất cả bao nhiêu chiếc bánh?', 'Grandma’s family has wrapped 45 rice cakes, which is 60% of the number they need. How many cakes do they need in all?', [
        o('75', '75', '45 : 60/100 = 45 · 100/60.', '45 : 60/100 = 45 · 100/60.', true),
        o('27', '27', 'Cách này lấy 60% của 45. Ở đây 45 đã là 60% của cả số bánh rồi.', 'This takes 60% of 45. But 45 is already 60% of all the cakes.'),   // lỗi: 45 · 60/100
        o('30', '30', 'Số này là số bánh còn phải gói. Đề hỏi tất cả số bánh.', 'This is the number still to be wrapped. The question asks for all the cakes.'),   // lỗi: lấy phần còn lại
        o('105', '105', 'Cách này cộng số bánh với số phần trăm, là hai thứ khác loại. Con tìm xem 1% hoặc 20% ứng với mấy chiếc.', 'This adds a number of cakes to a percentage, two different things. Find how many cakes 1% or 20% stands for.')   // lỗi: 45 + 60
      ], '60% số bánh là 45 chiếc, nên cả số bánh là 45 : 60/100 = 75 (chiếc). Thử lại: 60% của 75 là 45.', '60% of the cakes is 45, so the total is 45 : 60/100 = 75. Check: 60% of 75 is 45.'),
      // q23 · đời sống · 480 000 · 85/100 = 408 000.
      q('q23', 'real-world', PC, 'Giả sử chiếc quạt máy giá 480 000 đồng đang được giảm giá 15%. Người mua phải trả bao nhiêu tiền?', 'Suppose a fan priced at 480 000 dong is 15% off. How much does the buyer pay?', [
        o('72 000 đồng', '72 000 dong', 'Số này là số tiền được giảm. Con tính tiếp số tiền phải trả.', 'This is the amount taken off. Go on to find what the buyer pays.'),   // lỗi: dừng ở tiền giảm
        o('465 000 đồng', '465 000 dong', 'Cách này trừ 15 000 đồng. 15% phải tính trên giá của chiếc quạt.', 'This takes off 15 000 dong. The 15% must be worked out from the price of the fan.'),   // lỗi: 15% = 15 000 đồng
        o('408 000 đồng', '408 000 dong', 'Được giảm 480 000 · 15/100 = 72 000 đồng.', 'The discount is 480 000 · 15/100 = 72 000 dong.', true),
        o('552 000 đồng', '552 000 dong', 'Số này lớn hơn giá ban đầu. Giảm giá thì cộng thêm hay trừ đi?', 'This is more than the first price. Does a discount add or take away?')   // lỗi: cộng thêm
      ], 'Số tiền được giảm là 480 000 · 15/100 = 72 000 (đồng). Người mua trả 480 000 − 72 000 = 408 000 (đồng).', 'The discount is 480 000 · 15/100 = 72 000 (dong). The buyer pays 480 000 − 72 000 = 408 000 (dong).'),
      // q24 · vận dụng · A: 180 000 · 70% = 126 000; B: 120 000.
      q('q24', 'real-world', PC, 'Giả sử một hộp màu vẽ giá 60 000 đồng ở cả hai cửa hàng. Cửa hàng A giảm 30% mỗi hộp. Cửa hàng B: mua 3 hộp chỉ trả tiền 2 hộp. Cần mua đúng 3 hộp thì nên mua ở đâu?', 'Suppose a paint set costs 60 000 dong in two shops. Shop A takes 30% off each set. Shop B: buy 3 sets, pay for only 2. If you need exactly 3 sets, where should you buy?', [
        o('Cửa hàng A, rẻ hơn 66 000 đồng', 'Shop A, 66 000 dong cheaper', 'Cách này lấy số tiền được giảm ở A làm số tiền phải trả. Con tính lại số tiền **phải trả** cho 3 hộp ở A.', 'This uses the discount at A as if it were the price. Work out what you **pay** for 3 sets at A.'),   // lỗi: A trả 54 000, B 120 000
        o('Cửa hàng B, rẻ hơn 6 000 đồng', 'Shop B, 6 000 dong cheaper', 'Ở A trả 126 000 đồng, ở B trả 120 000 đồng.', 'Shop A charges 126 000 dong and shop B 120 000 dong.', true),
        o('Cửa hàng B, rẻ hơn 42 000 đồng', 'Shop B, 42 000 dong cheaper', 'Cách này so tiền giảm của 1 hộp ở A với tiền giảm của 3 hộp ở B. Con tính cả hai nơi cho đủ 3 hộp.', 'This compares the discount on 1 set at A with the discount on 3 sets at B. Work out 3 sets for both shops.'),   // lỗi: 60 000 − 18 000
        o('Hai cửa hàng như nhau', 'The two shops cost the same', 'Bớt 1 trong 3 hộp là bớt 1/3 số tiền. 1/3 có đúng bằng 30% không?', 'One free set out of 3 is 1/3 off. Is 1/3 exactly 30%?')   // lỗi: coi 1/3 = 30%
      ], 'Ở A: 3 · 60 000 = 180 000, giảm 30% là 54 000, còn 126 000 đồng. Ở B: 2 · 60 000 = 120 000 đồng. Mua ở B rẻ hơn 6 000 đồng.', 'At A: 3 · 60 000 = 180 000, less 30% (54 000) leaves 126 000 dong. At B: 2 · 60 000 = 120 000 dong. Shop B is 6 000 dong cheaper.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · 3/4 − 1/4 = 1/2; 7/13 · (−1) + 20/13 = 1
    { id: 'tl1', points: 1, review: FO,
      prompt: { vi: '**Bài 1** (1 điểm). Tính:\na) 3/4 + (−5/6) · 3/10\nb) 7/13 · (−4/9) + 7/13 · (−5/9) + 20/13 (tính hợp lí)',
        en: '**Problem 1** (1 point). Work out:\na) 3/4 + (−5/6) · 3/10\nb) 7/13 · (−4/9) + 7/13 · (−5/9) + 20/13 (find a quick way)' },
      solution: { vi: '• a) Nhân trước: (−5/6) · 3/10 = −15/60 = −1/4 (0,25 điểm)\n• 3/4 + (−1/4) = 2/4 = 1/2 (0,25 điểm)\n• b) Đặt thừa số chung: 7/13 · (−4/9 + (−5/9)) + 20/13 = 7/13 · (−1) + 20/13 (0,25 điểm)\n• −7/13 + 20/13 = 13/13 = 1 (0,25 điểm)\n• Tự chấm: đúng cả hai câu là **Đúng hết**; đúng một câu, hoặc đúng cách làm mà tính nhầm một bước, là **Đúng một phần**; câu a cộng trước nhân sau và câu b chưa ra kết quả là **Chưa đúng**. Câu b con quy đồng rồi tính lần lượt mà ra đúng thì phần kết quả vẫn được điểm.',
        en: '• a) Multiply first: (−5/6) · 3/10 = −15/60 = −1/4 (0.25 pts)\n• 3/4 + (−1/4) = 2/4 = 1/2 (0.25 pts)\n• b) Take out the common factor: 7/13 · (−4/9 + (−5/9)) + 20/13 = 7/13 · (−1) + 20/13 (0.25 pts)\n• −7/13 + 20/13 = 13/13 = 1 (0.25 pts)\n• Mark yourself: both parts right is **All right**; one part right, or the right method with one slip, is **Partly right**; adding before multiplying in a and no result in b is **Not yet right**. If you did b step by step and got the right result, the result still earns its points.' } },
    // tl2 · 80; 48; 52; 52/180 ≈ 28,9%
    { id: 'tl2', points: 1, review: FO, figure: figShelf,
      prompt: { vi: '**Bài 2** (1 điểm). Giả sử tủ sách của lớp có 180 quyển, trong đó 4/9 là truyện. Số sách khoa học bằng 3/5 số truyện. Còn lại là sách tham khảo.\na) Tính số quyển truyện.\nb) Tính số quyển sách khoa học.\nc) Sách tham khảo chiếm bao nhiêu phần trăm số sách của tủ? Làm tròn kết quả đến hàng phần mười.',
        en: '**Problem 2** (1 point). Suppose a class bookcase has 180 books, and 4/9 of them are stories. The number of science books is 3/5 of the number of stories. The rest are reference books.\na) Find the number of stories.\nb) Find the number of science books.\nc) What percentage of the books are reference books? Round to the nearest tenth.' },
      solution: { vi: '• a) Số truyện: 180 · 4/9 = 80 (quyển) (0,25 điểm)\n• b) Số sách khoa học: 80 · 3/5 = 48 (quyển) (0,25 điểm)\n• c) Số sách tham khảo: 180 − 80 − 48 = 52 (quyển) (0,25 điểm)\n• Tỉ số phần trăm: 52/180 · 100% = 28,88…% ≈ 28,9% (0,25 điểm)\n• Tự chấm: đủ ba câu là **Đúng hết**; đúng câu a mà sai câu b hoặc câu c, hoặc làm tròn sai, là **Đúng một phần**; chưa tính được số truyện là **Chưa đúng**.',
        en: '• a) Stories: 180 · 4/9 = 80 (books) (0.25 pts)\n• b) Science books: 80 · 3/5 = 48 (books) (0.25 pts)\n• c) Reference books: 180 − 80 − 48 = 52 (books) (0.25 pts)\n• Percentage: 52/180 · 100% = 28.88…% ≈ 28.9% (0.25 pts)\n• Mark yourself: all three parts is **All right**; part a right but b or c wrong, or a rounding slip, is **Partly right**; the number of stories not found is **Not yet right**.' } },
    // tl3 · 119 000 + 80 000 + 16 000 = 215 000; giảm 8% = 17 200; còn 197 800; thừa 2 200
    { id: 'tl3', points: 1, review: PC, figure: figBill,
      prompt: { vi: '**Bài 3** (1 điểm). Giả sử mẹ mua ba món theo bảng, giá tính bằng đồng. Hôm nay cửa hàng giảm 8% trên tổng số tiền.\na) Khi chưa giảm, tổng số tiền là bao nhiêu?\nb) Mẹ phải trả bao nhiêu tiền?\nc) Mẹ mang 200 000 đồng. Mẹ có đủ tiền trả không? Thừa hay thiếu bao nhiêu?',
        en: '**Problem 3** (1 point). Suppose Mum buys the three items in the table; prices are in dong. Today the shop takes 8% off the total.\na) What is the total before the discount?\nb) How much does Mum pay?\nc) Mum has 200 000 dong. Is it enough? How much is left over or missing?' },
      solution: { vi: '• a) Tiền từng món: 1,4 · 85 000 = 119 000 (đồng); 2,5 · 32 000 = 80 000 (đồng); 0,8 · 20 000 = 16 000 (đồng) (0,25 điểm)\n• Tổng số tiền: 119 000 + 80 000 + 16 000 = 215 000 (đồng) (0,25 điểm)\n• b) Được giảm 215 000 · 8/100 = 17 200 (đồng), phải trả 215 000 − 17 200 = 197 800 (đồng) (0,25 điểm)\n• c) 200 000 > 197 800 nên mẹ đủ tiền, thừa 200 000 − 197 800 = 2 200 (đồng) (0,25 điểm)\n• Tự chấm: đủ ba câu là **Đúng hết**; tính được tổng nhưng sai phần giảm giá hoặc câu c là **Đúng một phần**; chưa tính được tiền của từng món là **Chưa đúng**.',
        en: '• a) Each item: 1.4 · 85 000 = 119 000 (dong); 2.5 · 32 000 = 80 000 (dong); 0.8 · 20 000 = 16 000 (dong) (0.25 pts)\n• Total: 119 000 + 80 000 + 16 000 = 215 000 (dong) (0.25 pts)\n• b) The discount is 215 000 · 8/100 = 17 200 (dong), so Mum pays 215 000 − 17 200 = 197 800 (dong) (0.25 pts)\n• c) 200 000 > 197 800, so it is enough, with 200 000 − 197 800 = 2 200 (dong) left over (0.25 pts)\n• Mark yourself: all three parts is **All right**; the total found but a slip in the discount or in part c is **Partly right**; the cost of each item not found is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'toan6-ghk2', course: 'toan6', grade: 6, month: 3, final: 'mid', minutes: 60,
    title: { vi: 'Ôn giữa học kỳ 2 · Toán 6', en: 'Mid-semester 2 review · Grade 6 maths' },
    scope: { vi: 'Nửa đầu học kỳ 2: Chương VI–VII (Bài 23–31)', en: 'First half of semester 2: Chapters VI–VII (Lessons 23–31)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
