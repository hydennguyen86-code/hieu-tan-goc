/* Thi thử tháng 3 · Toán 8 (Kết nối tri thức, tập hai): Chương VIII · Xác suất (Bài 31–32) và Chương IX · Tam giác đồng dạng (Bài 33–34).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ đối chiếu SGK và hai bài m8-probability, m8-similar; câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 9 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo toạ độ thật): q01, q06, q07, q10, q13, q16, q19, q22, tl2.
 * tests/exams-toan8-t3.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', BLUE = '#1d4ed8', RED = '#dc2626', FILL = '#dbeafe', AMBER = '#b45309', CREAM = '#fef3c7';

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
  function poly(pts, cls, fill, stroke) {
    return '<polygon class="' + cls + '" points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="3" stroke-linejoin="round"/>';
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
  function toward(P, Q, d) { var l = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + (Q[0] - P[0]) * d / l, P[1] + (Q[1] - P[1]) * d / l]; }
  /** Điểm giữa cạnh PQ, lùi ra phía xa R một đoạn d. */
  function outside(P, Q, R, d) {
    var m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], n = [-(Q[1] - P[1]), Q[0] - P[0]], l = Math.hypot(n[0], n[1]), side = (R[0] - m[0]) * n[0] + (R[1] - m[1]) * n[1] > 0 ? -1 : 1;
    return [m[0] + side * n[0] / l * d, m[1] + side * n[1] / l * d];
  }
  /** Tam giác biết ba cạnh: đáy BC nằm ngang từ (x, y), A ở trên. */
  function triangle(ab, bc, ca, k, x, y) {
    var px = (ab * ab + bc * bc - ca * ca) / (2 * bc), h = Math.sqrt(ab * ab - px * px);
    return [[x + px * k, y - h * k], [x, y], [x + bc * k, y]];
  }
  /** Cung đánh dấu góc PVQ. */
  function arc(V, P, Q, r) {
    var a = toward(V, P, r), b = toward(V, Q, r), cross = (a[0] - V[0]) * (b[1] - V[1]) - (a[1] - V[1]) * (b[0] - V[0]);
    return '<path class="angle" d="M' + f(a[0]) + ',' + f(a[1]) + ' A' + r + ',' + r + ' 0 0 ' + (cross > 0 ? 1 : 0) + ' ' + f(b[0]) + ',' + f(b[1]) + '" fill="none" stroke="' + RED + '" stroke-width="3"/>';
  }
  /** Bảng: x, y là các vạch kẻ; ô số in to, ô chữ là [vi, en]. */
  function table(x, y, cells) {
    var s = '';
    cells.forEach(function (row, r) {
      row.forEach(function (v, c) {
        var P = [(x[c] + x[c + 1]) / 2, (y[r] + y[r + 1]) / 2], num = typeof v === 'number';
        s += '<rect x="' + x[c] + '" y="' + y[r] + '" width="' + (x[c + 1] - x[c]) + '" height="' + (y[r + 1] - y[r]) + '" fill="' + (num ? '#fff' : FILL) + '" stroke="' + SOFT + '" stroke-width="2"/>';
        if (num) s += '<g class="count" data-row="' + r + '" data-col="' + c + '">' + label(P, String(v), { size: 24 }) + '</g>';
        else if (v) s += v[1] ? label(P, v[0], {}, v[1]) : label(P, v[0]);
      });
    });
    return s;
  }

  /* ---------- q01: vòng quay 9 phần bằng nhau, mũi tên cố định ở trên ---------- */
  var figWheel = (function () {
    var C = [200, 136], R = 104, nums = [4, 7, 9, 11, 12, 1, 2, 15, 21], s = '';
    function at(deg, r) { var a = deg * Math.PI / 180; return [C[0] + r * Math.sin(a), C[1] - r * Math.cos(a)]; }
    nums.forEach(function (n, i) {
      var a = at(i * 40 - 20, R), b = at(i * 40 + 20, R), m = at(i * 40, 74);
      s += '<path class="sector" d="M' + C.join(',') + ' L' + f(a[0]) + ',' + f(a[1]) + ' A' + R + ',' + R + ' 0 0 1 ' + f(b[0]) + ',' + f(b[1]) + ' Z" fill="' + ['#fde68a', '#bfdbfe', '#bbf7d0'][i % 3] + '" stroke="' + INK + '" stroke-width="2"/>';
      s += '<g class="num">' + label(m, String(n), { size: 24 }) + '</g>';
    });
    s += '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="9" fill="' + INK + '"/>' + poly([[200, 46], [189, 16], [211, 16]], 'pointer', RED);
    return fig(256, s, 'Vòng quay chia thành 9 phần bằng nhau, ghi các số 4, 7, 9, 11, 12, 1, 2, 15, 21. Mũi tên cố định ở phía trên.',
      'A spinner with 9 equal sectors numbered 4, 7, 9, 11, 12, 1, 2, 15 and 21. A fixed arrow points at it from above.');
  })();

  /* ---------- q06: thời gian chờ xe buýt của 50 lượt khách, 1 lượt = 9 đơn vị ---------- */
  var figBars = (function () {
    var X = 160, s = label([16, 24], 'Thời gian chờ (phút) và số lượt khách', { anchor: 'start', size: 20, weight: 600, color: SOFT }, 'Waiting time (min) and passengers');
    [['dưới 5', 'under 5', 14], ['5 – dưới 10', '5 – under 10', 21], ['10 – dưới 15', '10 – under 15', 9], ['từ 15 trở lên', '15 or more', 6]].forEach(function (r, i) {
      var y = 48 + i * 42;
      s += label([X - 10, y + 15], r[0], { anchor: 'end', weight: 600 }, r[1]) + '<rect class="bar" x="' + X + '" y="' + y + '" width="' + r[2] * 9 + '" height="30" fill="#60a5fa"/>' + label([X + r[2] * 9 + 8, y + 15], String(r[2]), { anchor: 'start', size: 22 });
    });
    s += line([X, 42], [X, 210], { w: 2 });
    return fig(224, s, 'Biểu đồ thanh ngang. Chờ dưới 5 phút: 14 lượt. Từ 5 đến dưới 10 phút: 21 lượt. Từ 10 đến dưới 15 phút: 9 lượt. Từ 15 phút trở lên: 6 lượt.',
      'A horizontal bar chart. Under 5 minutes: 14 passengers. From 5 to under 10 minutes: 21. From 10 to under 15 minutes: 9. 15 minutes or more: 6.');
  })();

  /* ---------- q07: ba bạn tung cùng một nắp chai ---------- */
  var figCaps = fig(212, table([14, 134, 260, 386], [16, 61, 106, 151, 196], [
    [['Bạn', 'Name'], ['Số lần tung', 'Tosses'], ['Số lần ngửa', 'Face up']],
    [['Mai'], 20, 14], [['Bình', 'Binh'], 50, 29], [['Chi'], 400, 236]]),
  'Bảng kết quả tung nắp chai. Mai tung 20 lần, ngửa 14 lần. Bình tung 50 lần, ngửa 29 lần. Chi tung 400 lần, ngửa 236 lần.',
  'A table of bottle-cap tosses. Mai: 20 tosses, 14 face up. Binh: 50 tosses, 29 face up. Chi: 400 tosses, 236 face up.');

  /* ---------- q10: 200 ngày, mưa hay khô, tắc đường hay không ---------- */
  var figTraffic = fig(180, table([14, 134, 260, 386], [18, 66, 114, 162], [
    [null, ['Tắc đường', 'Jam'], ['Không tắc', 'No jam']], [['Ngày mưa', 'Rainy'], 28, 12], [['Ngày khô', 'Dry'], 42, 118]]),
  'Bảng số ngày. Ngày mưa: 28 ngày tắc đường, 12 ngày không tắc. Ngày khô: 42 ngày tắc đường, 118 ngày không tắc.',
  'A table of days. Rainy days: 28 with a jam, 12 without. Dry days: 42 with a jam, 118 without.');

  /* ---------- q13: △ABC có A = 65°, AB = 4, AC = 7; △DEF có E = 65°, EF = 6, ED = 10,5; 1 cm = 17 đơn vị ---------- */
  var figCgc = (function () {
    var k = 17, rad = 65 * Math.PI / 180, y = 140, A = [36, y], C = [36 + 7 * k, y], B = [36 + 4 * k * Math.cos(rad), y - 4 * k * Math.sin(rad)];
    var E = [374, y], D = [374 - 10.5 * k, y], F = [374 - 6 * k * Math.cos(rad), y - 6 * k * Math.sin(rad)], s = '';
    s += poly([A, B, C], 'tri', FILL, BLUE) + poly([D, E, F], 'tri', CREAM, AMBER) + arc(A, B, C, 17) + arc(E, D, F, 17);
    s += label([A[0] - 6, y + 19], 'A') + label([B[0], B[1] - 16], 'B') + label([C[0] + 4, y + 19], 'C') + label([D[0] - 4, y + 19], 'D') + label([E[0] + 6, y + 19], 'E') + label([F[0], F[1] - 16], 'F');
    s += label([A[0] + 41, y - 15], '65°') + label([E[0] - 41, y - 15], '65°');
    s += label([B[0] - 27, y - 38], '4') + label([(A[0] + C[0]) / 2, y + 19], '7') + label([(D[0] + E[0]) / 2, y + 19], '10,5', {}, '10.5') + label([E[0] - 6, y - 58], '6');
    return fig(176, s, 'Hai tam giác. Tam giác ABC có góc A = 65°, AB = 4, AC = 7. Tam giác DEF có góc E = 65°, EF = 6, ED = 10,5. Số đo cạnh tính bằng xăng-ti-mét.',
      'Two triangles. Triangle ABC has angle A = 65°, AB = 4, AC = 7. Triangle DEF has angle E = 65°, EF = 6, ED = 10.5. Side lengths are in centimetres.');
  })();

  /* ---------- q16: D trên AB (AD = 2/5 AB), DE ∥ BC, EF ∥ AB ---------- */
  var figParallel = (function () {
    var A = [150, 36], B = [50, 206], C = [350, 206], t = 0.4, s = '';
    function mix(P, Q, u) { return [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u]; }
    var D = mix(A, B, t), E = mix(A, C, t), F = mix(B, C, t);
    s += poly([A, B, C], 'tri', FILL, BLUE) + line(D, E, { color: RED, w: 4, cls: 'de' }) + line(E, F, { color: RED, w: 4, cls: 'ef' });
    s += label([150, 19], 'A') + label([38, 218], 'B') + label([364, 218], 'C') + label([D[0] - 16, D[1] - 3], 'D') + label([E[0] + 16, E[1] - 5], 'E') + label([F[0], 226], 'F');
    return fig(246, s, 'Tam giác ABC có điểm D trên cạnh AB, điểm E trên cạnh AC, điểm F trên cạnh BC. Hai đoạn DE và EF tô màu đỏ.',
      'Triangle ABC with D on side AB, E on side AC and F on side BC. Segments DE and EF are red.');
  })();

  /* ---------- q19: △ABC có AC = 20, BC = 25; AN = 8, MN ∥ BC; 1 cm = 12 đơn vị ---------- */
  var figTent = (function () {
    var p = triangle(17, 25, 20, 12, 42, 204), A = p[0], B = p[1], C = p[2], t = 8 / 20, s = '';
    var M = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], N = [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t];
    s += poly(p, 'tri', FILL, BLUE) + line(M, N, { color: RED, w: 4, cls: 'mn' });
    s += label([A[0], A[1] - 17], 'A') + label([28, 214], 'B') + label([356, 214], 'C') + label([M[0] - 16, M[1] - 4], 'M') + label([N[0] + 14, N[1] - 10], 'N');
    var a = outside(A, N, B, 12), b = outside(N, C, B, 12);
    s += label([a[0], a[1] - 4], '8 cm', { anchor: 'start' }) + label([b[0], b[1] - 4], '12 cm', { anchor: 'start' }) + label([(M[0] + N[0]) / 2, M[1] + 19], '10 cm', { color: RED }) + label([192, 224], '?', { size: 24, color: RED });
    return fig(246, s, 'Tam giác ABC có M trên cạnh AB, N trên cạnh AC. AN = 8 cm, NC = 12 cm, MN = 10 cm, cạnh BC ghi dấu hỏi.',
      'Triangle ABC with M on side AB and N on side AC. AN = 8 cm, NC = 12 cm, MN = 10 cm; side BC is marked with a question mark.');
  })();

  /* ---------- q22: bàn gấp chân chữ X, OA = OB = 36, OC = OD = 60, AB = 48; 1 cm = 3 đơn vị ---------- */
  var figTable = (function () {
    var k = 3, y = 34, up = Math.sqrt(36 * 36 - 24 * 24) * k, dn = up * 60 / 36, O = [200, y + up], w = 24 * k, A = [200 - w, y], B = [200 + w, y], v = w * 60 / 36, C = [200 - v, O[1] + dn], D = [200 + v, O[1] + dn], s = '';
    s += line([20, D[1]], [380, D[1]], { color: SOFT, w: 3 }) + line(A, B, { color: AMBER, w: 7, cls: 'top' }) + line(A, D, { color: BLUE, w: 5, cls: 'leg' }) + line(B, C, { color: BLUE, w: 5, cls: 'leg' });
    s += '<circle cx="200" cy="' + f(O[1]) + '" r="6" fill="' + INK + '"/>';
    s += label([A[0] - 18, y], 'A') + label([B[0] + 18, y], 'B') + label([C[0] - 6, C[1] + 19], 'C') + label([D[0] + 6, D[1] + 19], 'D') + label([222, O[1] - 2], 'O');
    s += label([200, y + 20], '48 cm') + label([148, (y + O[1]) / 2 + 10], '36 cm', { anchor: 'end' }) + label([286, (O[1] + D[1]) / 2 - 6], '60 cm', { anchor: 'start' }) + label([200, D[1] + 19], '?', { size: 24, color: RED });
    return fig(284, s, 'Bàn gấp nhìn từ bên cạnh. Mặt bàn AB = 48 cm. Hai chân AD và BC bắt chéo tại O, OA = 36 cm, OD = 60 cm. Khoảng cách CD trên sàn ghi dấu hỏi.',
      'A folding table seen from the side. The top AB is 48 cm. Legs AD and BC cross at O, with OA = 36 cm and OD = 60 cm. The distance CD on the floor is marked with a question mark.');
  })();

  /* ---------- tl2: △MNP có MN = 6, MP = 9, NP = 7,5; K trên MP, MK = 4; 1 cm = 34 đơn vị ---------- */
  var figWritten2 = (function () {
    var k = 34, t = triangle(6, 9, 7.5, k, 46, 216), N = t[0], M = t[1], P = t[2], K = [M[0] + 4 * k, 216], s = '';
    s += poly([M, N, P], 'tri', FILL, BLUE) + line(N, K, { color: RED, w: 4, cls: 'nk' }) + arc(N, M, K, 30) + arc(P, M, N, 30);
    var a = outside(N, P, M, 12);
    s += label([32, 226], 'M') + label([N[0], N[1] - 17], 'N') + label([366, 226], 'P') + label([K[0], 236], 'K') + label([M[0] + 2 * k, 236], '4 cm') + label([K[0] + 2.5 * k, 236], '5 cm') + label([a[0], a[1] - 4], '7,5 cm', { anchor: 'start' }, '7.5 cm');
    return fig(258, s, 'Tam giác MNP, điểm K trên cạnh MP. Góc MNK và góc P được đánh dấu bằng nhau. MK = 4 cm, KP = 5 cm, NP = 7,5 cm.',
      'Triangle MNP with K on side MP. Angle MNK and angle P are marked equal. MK = 4 cm, KP = 5 cm, NP = 7.5 cm.');
  })();

  var PR = 'm8-probability', SM = 'm8-similar';
  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Tính xác suất bằng tỉ số (Bài 31)', en: 'Part 1 · Probability as a ratio (Lesson 31)' }, items: [
      // q01 · nhận biết · số nguyên tố: 2, 7, 11 ⇒ 3/9 = 1/3.
      q('q01', 'compute', PR, 'Quay vòng quay trong hình, 9 phần bằng nhau. Xác suất mũi tên chỉ vào phần ghi số nguyên tố là bao nhiêu?', 'Spin the wheel in the picture; its 9 sectors are equal. What is the probability that the arrow points to a prime number?', [
        o('2/9', '2/9', 'Có một số nguyên tố dễ bị bỏ sót vì đó là số chẵn. Con rà lại từng phần.', 'One prime is easy to miss because it is even. Check every sector again.'),   // lỗi: bỏ sót số 2
        o('4/9', '4/9', 'Con đếm lại nhé. Số nguyên tố phải lớn hơn 1 và chỉ có đúng hai ước.', 'Count again. A prime must be greater than 1 and have exactly two factors.'),   // lỗi: coi 1 là số nguyên tố
        o('1/3', '1/3', 'Có 3 kết quả thuận lợi là 2, 7, 11 trong 9 kết quả đồng khả năng.', 'There are 3 favourable outcomes, 2, 7 and 11, among 9 equally likely ones.', true),
        o('2/3', '2/3', 'Tỉ số này ứng với các số lẻ. Số lẻ như 9 hay 15 có phải số nguyên tố không?', 'This ratio fits the odd numbers. Are odd numbers like 9 or 15 prime?')   // lỗi: nhầm số nguyên tố với số lẻ
      ], 'Các số nguyên tố trên vòng quay là 2, 7 và 11. Xác suất là 3/9 = 1/3. Số 1 không phải số nguyên tố.', 'The primes on the wheel are 2, 7 and 11. The probability is 3/9 = 1/3. The number 1 is not prime.', figWheel),
      // q02 · thông hiểu · 38 − 15 + 1 = 24 thẻ; bội của 6: 18, 24, 30, 36 ⇒ 4/24 = 1/6.
      q('q02', 'compute', PR, 'Hộp có các thẻ cùng loại ghi các số từ 15 đến 38, mỗi số một thẻ. Rút ngẫu nhiên một thẻ. Xác suất rút được số chia hết cho 6 là bao nhiêu?', 'A box holds identical cards numbered from 15 to 38, one card per number. One card is drawn at random. What is the probability that its number is divisible by 6?', [
        o('1/6', '1/6', 'Có 24 thẻ, trong đó 4 thẻ ghi 18, 24, 30, 36.', 'There are 24 cards, and 4 of them show 18, 24, 30, 36.', true),
        o('4/23', '4/23', 'Lấy 38 − 15 thì thiếu một thẻ. Con thử đếm số thẻ từ 15 đến 17 để thấy vì sao.', '38 − 15 misses one card. Count the cards from 15 to 17 to see why.'),   // lỗi: đếm số thẻ thiếu 1
        o('2/19', '2/19', 'Mẫu số ở đây tính cả các số từ 1 đến 14. Trong hộp có những thẻ đó không?', 'This denominator includes the numbers 1 to 14. Are those cards in the box?'),   // lỗi: 4/38, lấy tổng 38 thẻ
        o('1/4', '1/4', 'Tử số ở đây tính cả 6 và 12. Hai số ấy có trong hộp không?', 'This numerator includes 6 and 12. Are those two numbers in the box?')   // lỗi: 6/24, đếm cả 6 và 12
      ], 'Số thẻ là 38 − 15 + 1 = 24. Các số chia hết cho 6 là 18, 24, 30, 36, có 4 số. Xác suất là 4/24 = 1/6.', 'There are 38 − 15 + 1 = 24 cards. The numbers divisible by 6 are 18, 24, 30, 36, so 4 of them. The probability is 4/24 = 1/6.'),
      // q03 · tìm lỗi · SS, SN, NS, NN: đúng một mặt sấp có 2/4 = 1/2.
      q('q03', 'find-error', PR, 'Gieo một đồng xu cân đối hai lần. Tú nói: “Số lần ra mặt sấp có thể là 0, 1 hoặc 2, nên xác suất ra đúng 1 lần sấp là 1/3.” Nhận xét nào đúng?', 'A fair coin is tossed twice. Tu says, “The number of heads can be 0, 1 or 2, so the probability of exactly 1 head is 1/3.” Which comment is right?', [
        o('Tú đúng, vì đã kể đủ ba kết quả', 'Tu is right: all three results are listed', 'Kể đủ vẫn chưa xong. Con viết kết quả lần một rồi lần hai, xem mỗi trường hợp có mấy cách xảy ra.', 'Listing them is not enough. Write the first toss, then the second, and count the ways each case can happen.'),   // lỗi: tin rằng kể đủ là chia đều được
        o('Tú sai, xác suất phải gấp đôi vì gieo hai lần', 'Tu is wrong: two tosses double the probability', 'Gieo thêm lần không làm xác suất nhân lên như thế. Con liệt kê các kết quả của hai lần gieo.', 'More tosses do not multiply the probability like that. List the results of the two tosses.'),   // lỗi: nhân xác suất với số lần gieo
        o('Tú sai, phải gieo thật nhiều lần mới tính được', 'Tu is wrong: only many tosses can give the answer', 'Đồng xu cân đối thì có thể tính bằng cách đếm kết quả, chưa cần gieo thử.', 'With a fair coin you can count outcomes; no real tosses are needed.'),   // lỗi: nghĩ chỉ có xác suất thực nghiệm
        o('Tú sai, vì ba kết quả ấy không đồng khả năng', 'Tu is wrong: those three are not equally likely', 'Ra đúng 1 lần sấp có hai cách, còn 0 lần hay 2 lần sấp chỉ có một cách.', 'Exactly 1 head can happen in two ways, but 0 heads or 2 heads in only one way each.', true)
      ], 'Gọi S là sấp, N là ngửa. Có 4 kết quả đồng khả năng là SS, SN, NS, NN. Hai kết quả SN, NS có đúng 1 lần sấp, nên xác suất là 2/4 = 1/2.', 'Write H for heads and T for tails. The 4 equally likely outcomes are HH, HT, TH, TT. HT and TH have exactly 1 head, so the probability is 2/4 = 1/2.'),
      // q04 · vận dụng · có thẻ quà: 24 · 3/8 = 9; trống: 15.
      q('q04', 'compute', PR, 'Có 24 phong bì giống hệt nhau, một số có thẻ quà, số còn lại trống. Xác suất bốc ngẫu nhiên được phong bì có thẻ quà là 3/8. Có bao nhiêu phong bì trống?', 'There are 24 identical envelopes; some hold a gift card and the rest are empty. The probability of picking one with a gift card is 3/8. How many envelopes are empty?', [
        o('9 phong bì', '9 envelopes', 'Đây là số phong bì có thẻ quà. Đề hỏi loại còn lại.', 'This is how many hold a gift card. The question asks about the other kind.'),   // lỗi: dừng ở số phong bì có quà
        o('21 phong bì', '21 envelopes', 'Con xem lại phân số 3/8. Số 3 là 3 phần trong 8 phần, chưa phải 3 phong bì.', 'Look again at 3/8. The 3 means 3 parts out of 8, not 3 envelopes.'),   // lỗi: 24 − 3
        o('15 phong bì', '15 envelopes', 'Xác suất bốc được phong bì trống là 5/8, và 5/8 của 24 là 15.', 'The probability of an empty one is 5/8, and 5/8 of 24 is 15.', true),
        o('5 phong bì', '5 envelopes', 'Số 5 là 8 − 3, tức là số phần. Con tìm xem mỗi phần có mấy phong bì.', 'The 5 is 8 − 3, a number of parts. Find how many envelopes are in each part.')   // lỗi: dừng ở số phần
      ], 'Số phong bì có thẻ quà là 24 · 3/8 = 9. Số phong bì trống là 24 − 9 = 15.', '24 · 3/8 = 9 envelopes hold a gift card. The empty ones are 24 − 9 = 15.'),
      // q05 · thiếu dữ kiện · trắng = 2 · vàng ⇒ 2/3; ba điều còn lại chưa đủ.
      q('q05', 'explain', PR, 'Hộp chỉ có bóng trắng và bóng vàng cùng kích thước. Lấy ngẫu nhiên một quả. Biết điều nào là đủ để tính xác suất lấy được bóng trắng?', 'A box holds only white balls and yellow balls of the same size. One ball is taken at random. Which fact is enough to find the probability of a white ball?', [
        o('Có tất cả 20 quả bóng trong hộp', 'There are 20 balls in the box', 'Đã có mẫu số rồi, nhưng tử số thì sao? Con chưa biết có mấy quả trắng.', 'That gives the denominator, but what about the numerator? You do not know how many are white.'),   // lỗi: chỉ biết tổng
        o('Số bóng trắng gấp đôi số bóng vàng', 'There are twice as many white as yellow', 'Cứ 3 quả thì có 2 quả trắng, nên xác suất là 2/3 dù hộp có bao nhiêu quả.', 'In every 3 balls, 2 are white, so the probability is 2/3 whatever the total is.', true),
        o('Có đúng 12 quả bóng trắng', 'Exactly 12 balls are white', 'Đây mới là tử số. Con thử hai trường hợp có 3 quả vàng và có 12 quả vàng xem xác suất có đổi không.', 'This is only the numerator. Try 3 yellow balls and then 12: does the probability change?'),   // lỗi: chỉ biết số thuận lợi
        o('Bóng trắng nhiều hơn bóng vàng 4 quả', 'There are 4 more white than yellow', 'Con thử 5 trắng, 1 vàng rồi 6 trắng, 2 vàng. Hai xác suất có bằng nhau không?', 'Try 5 white and 1 yellow, then 6 white and 2 yellow. Are the two probabilities equal?')   // lỗi: biết hiệu mà tưởng biết tỉ số
      ], 'Xác suất là tỉ số giữa số bóng trắng và tổng số bóng. Nếu có x quả vàng thì có 2x quả trắng, tổng là 3x, xác suất bằng 2x/(3x) = 2/3. Biết riêng tổng, riêng số bóng trắng hoặc hiệu thì chưa đủ.', 'The probability is white balls divided by all balls. With x yellow there are 2x white, 3x in all, so it is 2x/(3x) = 2/3. The total alone, the white count alone or the difference alone is not enough.')
    ] },
    { title: { vi: 'Phần 2 · Xác suất thực nghiệm và ứng dụng (Bài 32)', en: 'Part 2 · Experimental probability and its uses (Lesson 32)' }, items: [
      // q06 · nhận biết · (9 + 6)/50 = 0,3.
      q('q06', 'real-world', PR, 'Giả sử biểu đồ ghi thời gian chờ xe buýt của 50 lượt khách. Xác suất thực nghiệm của biến cố “Khách chờ từ 10 phút trở lên” là bao nhiêu?', 'Suppose the chart shows how long 50 passengers waited for a bus. What is the experimental probability of the event “A passenger waits 10 minutes or more”?', [
        o('0,18', '0.18', 'Con xem thêm nhóm cuối cùng. Chờ 20 phút thì có thuộc biến cố này không?', 'Look at the last group too. Does a 20-minute wait belong to this event?'),   // lỗi: chỉ lấy nhóm 10 đến dưới 15
        o('0,12', '0.12', 'Đây chỉ là nhóm chờ lâu nhất. Người chờ 12 phút có thuộc biến cố này không?', 'This is only the longest-waiting group. Does a 12-minute wait belong to this event?'),   // lỗi: chỉ lấy nhóm từ 15
        o('0,72', '0.72', 'Số này tính cả nhóm chờ từ 5 đến dưới 10 phút. Con đọc lại mốc thời gian trong biến cố.', 'This includes the group from 5 to under 10 minutes. Read the time limit in the event again.'),   // lỗi: lấy từ 5 phút
        o('0,3', '0.3', 'Hai nhóm cuối có 9 + 6 = 15 lượt khách trong 50 lượt.', 'The last two groups have 9 + 6 = 15 passengers out of 50.', true)
      ], 'Biến cố gồm hai nhóm cuối: 9 + 6 = 15 lượt. Xác suất thực nghiệm là 15/50 = 0,3.', 'The event covers the last two groups: 9 + 6 = 15 passengers. The experimental probability is 15/50 = 0.3.', figBars),
      // q07 · thông hiểu · 236/400 = 0,59; 14/20 = 0,7; (0,7 + 0,58 + 0,59)/3 ≈ 0,62.
      q('q07', 'explain', PR, 'Giả sử ba bạn tung cùng một chiếc nắp chai và ghi kết quả như bảng. Cách ước lượng xác suất nắp chai rơi ngửa nào hợp lí nhất?', 'Suppose three friends toss the same bottle cap and record the results in the table. Which estimate of the probability that it lands face up is the most sensible?', [
        o('0,59 vì Chi tung nhiều lần nhất', '0.59, since Chi made the most tosses', 'Lấy 236/400 = 0,59. Tung càng nhiều thì xác suất thực nghiệm thường càng gần xác suất.', '236/400 = 0.59. With more tosses, the experimental probability is usually closer to the probability.', true),
        o('0,7 vì Mai có tỉ số lớn nhất', '0.7, since Mai has the highest ratio', 'Tỉ số lớn không có nghĩa là đáng tin. Mai chỉ tung ít lần nên kết quả dễ lệch.', 'A high ratio is not a reliable one. Mai made few tosses, so the result can easily be off.'),   // lỗi: chọn tỉ số lớn nhất
        o('0,5 vì nắp chỉ có ngửa hoặc sấp', '0.5, since it lands face up or face down', 'Có hai kết quả nhưng nắp chai không cân đối như đồng xu. Con dựa vào bảng số liệu.', 'There are two outcomes, but a cap is not balanced like a coin. Use the data in the table.'),   // lỗi: coi hai kết quả đồng khả năng
        o('0,62 vì đó là trung bình của ba tỉ số', '0.62, since it averages the three ratios', 'Lấy trung bình như vậy là coi 20 lần tung quan trọng bằng 400 lần tung. Con so số lần tung của ba bạn.', 'That average gives 20 tosses the same weight as 400. Compare how many tosses each friend made.')   // lỗi: trung bình cộng các tỉ số không kể cỡ mẫu
      ], 'Chi tung 400 lần, nhiều hơn hẳn hai bạn kia, nên 236/400 = 0,59 là ước lượng hợp lí nhất. Gộp cả ba bạn cũng được 279/470, khoảng 0,59.', 'Chi made 400 tosses, far more than the others, so 236/400 = 0.59 is the most sensible estimate. Putting all the tosses together also gives 279/470, about 0.59.', figCaps),
      // q08 · vận dụng · 56/80 = 0,7; 350/0,7 = 500.
      q('q08', 'real-world', PR, 'Giả sử Phong ném bóng rổ 80 lần thì vào 56 lần. Nếu vẫn giữ phong độ ấy, Phong cần ném khoảng bao nhiêu lần để có 350 lần vào?', 'Suppose Phong throws a basketball 80 times and scores 56 times. At the same level of play, about how many throws are needed for 350 scores?', [
        o('Khoảng 245 lần', 'About 245', 'Ném ít hơn 350 lần thì sao vào được 350 lần? Con xem lại nên nhân hay chia cho xác suất thực nghiệm.', 'Can fewer than 350 throws give 350 scores? Check whether to multiply or divide by the experimental probability.'),   // lỗi: 350 · 0,7
        o('Khoảng 500 lần', 'About 500', 'Xác suất thực nghiệm là 56/80 = 0,7, và 350 : 0,7 = 500.', 'The experimental probability is 56/80 = 0.7, and 350 : 0.7 = 500.', true),
        o('Khoảng 374 lần', 'About 374', 'Cách này cộng thêm 24 lần ném trượt cũ. Ném nhiều hơn thì số lần trượt cũng tăng theo.', 'This adds the 24 old misses. With more throws, the number of misses grows too.'),   // lỗi: 350 + (80 − 56)
        o('Khoảng 455 lần', 'About 455', 'Cách này lấy thêm 30% của 350. Tỉ lệ ném trượt 30% phải tính trên tổng số lần ném.', 'This adds 30% of 350. The 30% of misses must be taken from the total number of throws.')   // lỗi: 350 + 30% · 350
      ], 'Xác suất thực nghiệm ném vào là 56/80 = 0,7. Gọi n là số lần ném thì 0,7 · n = 350, nên n = 500.', 'The experimental probability of scoring is 56/80 = 0.7. If n is the number of throws, 0.7 · n = 350, so n = 500.'),
      // q09 · thông hiểu · 15/60 = 1/4; xác suất vẫn 1/6.
      q('q09', 'explain', PR, 'Gieo một con xúc xắc cân đối 60 lần thì có 15 lần ra mặt 6 chấm. Câu nào đúng về mặt 6 chấm?', 'A fair dice is rolled 60 times and shows a six 15 times. Which statement about the six is right?', [
        o('Lần gieo thứ 61 khó ra mặt này hơn, vì đã ra quá nhiều', 'It is less likely on roll 61, since it came up too often', 'Xúc xắc không nhớ các lần gieo trước. Với lần gieo mới, sáu mặt có còn đồng khả năng không?', 'A dice does not remember earlier rolls. On a new roll, are the six faces still equally likely?'),   // lỗi: ngộ nhận “bù lại”
        o('Từ nay xác suất ra mặt này đổi thành 1/4', 'Its probability has now changed to 1/4', 'Số 1/4 là kết quả của 60 lần gieo này. Con xúc xắc có thay đổi sau khi gieo không?', 'The 1/4 comes from these 60 rolls. Did the dice itself change after rolling?'),   // lỗi: lẫn xác suất thực nghiệm với xác suất
        o('Xác suất thực nghiệm là 1/4, còn xác suất vẫn là 1/6', 'Its experimental probability is 1/4; its probability is still 1/6', 'Con số 15/60 = 1/4 mô tả các lần đã gieo, còn 1/6 là của con xúc xắc cân đối.', '15/60 = 1/4 describes the rolls made, while 1/6 belongs to the fair dice.', true),
        o('Phép gieo này bị sai, vì đáng lẽ phải ra đúng 10 lần', 'The rolls went wrong: there should be exactly 10', 'Số 10 chỉ là dự đoán. Kết quả thật có thể lệch một ít, con gieo thử là thấy.', 'The 10 is only a prediction. Real results can differ a bit; try rolling and see.')   // lỗi: nghĩ kết quả phải đúng bằng dự đoán
      ], 'Xác suất thực nghiệm là 15/60 = 1/4. Xúc xắc cân đối nên xác suất ra mặt 6 chấm vẫn là 1/6. Hai số này không nhất thiết bằng nhau.', 'The experimental probability is 15/60 = 1/4. The dice is fair, so the probability of a six is still 1/6. The two numbers need not be equal.'),
      // q10 · vận dụng · 28/(28 + 12) = 0,7.
      q('q10', 'real-world', PR, 'Giả sử bảng ghi lại một con đường lúc tan tầm trong 200 ngày. Hãy ước lượng xác suất tắc đường vào một **ngày mưa**.', 'Suppose the table records a street at rush hour over 200 days. Estimate the probability of a jam on a **rainy day**.', [
        o('0,7', '0.7', 'Có 28 + 12 = 40 ngày mưa, trong đó 28 ngày tắc đường.', 'There are 28 + 12 = 40 rainy days, and 28 of them had a jam.', true),
        o('0,14', '0.14', 'Mẫu số ở đây gồm cả ngày khô. Đề chỉ xét những ngày nào?', 'This denominator includes the dry days. Which days does the question look at?'),   // lỗi: 28/200
        o('0,35', '0.35', 'Số này là khả năng tắc đường tính chung mọi ngày. Con chỉ dùng hàng ghi ngày mưa.', 'This is the chance of a jam over all days. Use only the row for rainy days.'),   // lỗi: 70/200
        o('0,4', '0.4', 'Tỉ số này cho biết trong các ngày tắc đường có bao nhiêu phần là ngày mưa. Con đổi lại nhóm ngày ở mẫu số.', 'This tells what part of the jam days were rainy. Change the group of days in the denominator.')   // lỗi: 28/70, đổi chỗ điều kiện
      ], 'Chỉ xét 28 + 12 = 40 ngày mưa. Có 28 ngày tắc đường, nên xác suất được ước lượng là 28/40 = 0,7.', 'Look only at the 28 + 12 = 40 rainy days. 28 of them had a jam, so the estimate is 28/40 = 0.7.', figTraffic)
    ] },
    { title: { vi: 'Phần 3 · Hai tam giác đồng dạng và ba trường hợp đồng dạng (Bài 33–34)', en: 'Part 3 · Similar triangles and the three similarity cases (Lessons 33–34)' }, items: [
      // q11 · nhận biết · I = S = 77°, K = 180° − 48° − 77° = 55°.
      q('q11', 'compute', SM, 'Biết △HIK ∽ △RST, góc H = 48°, góc S = 77°. Góc K bằng bao nhiêu độ?', 'Given △HIK ∽ △RST, angle H = 48° and angle S = 77°. How many degrees is angle K?', [
        o('77°', '77°', 'Con xem thứ tự đỉnh trong cách viết △HIK ∽ △RST. Góc S ứng với góc nào của △HIK?', 'Look at the vertex order in △HIK ∽ △RST. Which angle of △HIK matches angle S?'),   // lỗi: ghép K với S
        o('55°', '55°', 'Góc I ứng với góc S nên bằng 77°, rồi lấy 180° trừ hai góc.', 'Angle I matches angle S, so it is 77°; then subtract both angles from 180°.', true),
        o('125°', '125°', 'Đây là tổng hai góc đã biết. Con còn dùng tổng ba góc của tam giác nữa.', 'This is the sum of the two known angles. Now use the angle sum of a triangle.'),   // lỗi: dừng ở 48 + 77
        o('48°', '48°', 'Góc này là góc H, cũng là góc R. Góc K ở vị trí thứ ba, vậy ứng với đỉnh nào?', 'That is angle H, and also angle R. K is in third place, so which vertex does it match?')   // lỗi: ghép K với H hoặc R
      ], '△HIK ∽ △RST nên góc I = góc S = 77°. Góc K = 180° − 48° − 77° = 55°.', '△HIK ∽ △RST, so angle I = angle S = 77°. Angle K = 180° − 48° − 77° = 55°.'),
      // q12 · thông hiểu · 8/6 = 12/9 = 16/12.
      q('q12', 'explain', SM, 'Tam giác có ba cạnh nào dưới đây đồng dạng với tam giác có ba cạnh 6 cm, 9 cm, 12 cm?', 'Which triangle is similar to a triangle with sides 6 cm, 9 cm and 12 cm?', [
        o('9 cm, 12 cm, 15 cm', '9 cm, 12 cm, 15 cm', 'Mỗi cạnh ở đây dài thêm 3 cm. Con lập ba tỉ số xem có bằng nhau không.', 'Each side here is 3 cm longer. Write the three ratios and see if they are equal.'),   // lỗi: cộng cùng một số
        o('6 cm, 9 cm, 10 cm', '6 cm, 9 cm, 10 cm', 'Hai cạnh đầu trùng nhau, còn cạnh thứ ba thì sao? Cả ba tỉ số phải bằng nhau.', 'Two sides match, but what about the third? All three ratios must be equal.'),   // lỗi: chỉ cần hai cạnh bằng nhau
        o('4 cm, 6 cm, 9 cm', '4 cm, 6 cm, 9 cm', 'Hai cặp cạnh ngắn cho cùng tỉ số 2/3. Con thử nốt cặp cạnh dài nhất.', 'The two shorter pairs give the ratio 2/3. Now test the longest pair.'),   // lỗi: chỉ kiểm hai tỉ số
        o('8 cm, 12 cm, 16 cm', '8 cm, 12 cm, 16 cm', 'Ba tỉ số 8/6, 12/9 và 16/12 đều bằng 4/3.', 'The ratios 8/6, 12/9 and 16/12 all equal 4/3.', true)
      ], 'Xếp các cạnh từ ngắn đến dài rồi chia: 8/6 = 12/9 = 16/12 = 4/3. Ba cạnh tỉ lệ nên hai tam giác đồng dạng (c.c.c).', 'Put the sides in order and divide: 8/6 = 12/9 = 16/12 = 4/3. All three sides are proportional, so the triangles are similar (SSS).'),
      // q13 · thông hiểu · AB/EF = 4/6, AC/ED = 7/10,5 = 2/3, góc A = góc E.
      q('q13', 'connect', SM, 'Hai tam giác trong hình có số đo cạnh tính bằng xăng-ti-mét. Cách viết nào đúng?', 'The side lengths of the two triangles in the picture are in centimetres. Which statement is right?', [
        o('△ABC ∽ △DEF', '△ABC ∽ △DEF', 'Viết thế này thì góc A ứng với góc D. Con tìm xem góc 65° của △DEF nằm ở đỉnh nào.', 'This matches angle A with angle D. Which vertex of △DEF has the 65° angle?'),   // lỗi: viết theo thứ tự chữ cái
        o('△ABC ∽ △EDF', '△ABC ∽ △EDF', 'Đỉnh E đã đặt đúng chỗ. Con lập tỉ số AB : ED và AC : EF xem có bằng nhau không.', 'E is in the right place. Work out AB : ED and AC : EF: are they equal?'),   // lỗi: ghép cạnh ngắn với cạnh dài
        o('△ABC ∽ △EFD', '△ABC ∽ △EFD', 'Góc A = góc E, và AB : EF = AC : ED = 2/3, nên đồng dạng theo trường hợp c.g.c.', 'Angle A = angle E and AB : EF = AC : ED = 2/3, so they are similar by SAS.', true),
        o('△ABC ∽ △FED', '△ABC ∽ △FED', 'Viết thế này thì góc A ứng với góc F. Hai góc bằng nhau phải đứng cùng vị trí.', 'This matches angle A with angle F. Equal angles must be in the same position.')   // lỗi: đặt sai đỉnh của góc bằng nhau
      ], 'Góc 65° nằm xen giữa hai cạnh tỉ lệ: 4/6 = 7/10,5 = 2/3. A ứng với E, B ứng với F, C ứng với D, nên △ABC ∽ △EFD.', 'The 65° angle lies between the proportional sides: 4/6 = 7/10.5 = 2/3. A matches E, B matches F and C matches D, so △ABC ∽ △EFD.', figCgc),
      // q14 · thông hiểu · AB và BC cùng có đầu mút B; DE và EF cùng có đầu mút E.
      q('q14', 'explain', SM, 'Cho △ABC có AB = 8 cm, BC = 12 cm và △DEF có DE = 6 cm, EF = 9 cm. Thêm điều kiện nào thì hai tam giác đồng dạng theo trường hợp **c.g.c**?', '△ABC has AB = 8 cm and BC = 12 cm; △DEF has DE = 6 cm and EF = 9 cm. Which extra condition makes them similar by the **SAS** case?', [
        o('Góc A = góc D', 'Angle A = angle D', 'Góc A nằm giữa AB và AC. Con cần góc nằm giữa hai cạnh đã biết độ dài.', 'Angle A lies between AB and AC. You need the angle between the two sides with known lengths.'),   // lỗi: lấy góc không xen giữa
        o('Góc C = góc F', 'Angle C = angle F', 'Góc C nằm giữa AC và BC, mà đề chưa cho độ dài AC. Con vẽ phác hình để tìm góc xen giữa.', 'Angle C lies between AC and BC, but AC is not given. Sketch the triangle to find the included angle.'),   // lỗi: lấy góc không xen giữa
        o('Góc B = góc E', 'Angle B = angle E', 'Đỉnh B chung của AB và BC, đỉnh E chung của DE và EF, mà 8/6 = 12/9.', 'B is shared by AB and BC, E is shared by DE and EF, and 8/6 = 12/9.', true),
        o('Góc B = góc F', 'Angle B = angle F', 'Góc B thì đúng rồi. Còn ở △DEF, DE và EF gặp nhau tại đỉnh nào?', 'Angle B is right. In △DEF, at which vertex do DE and EF meet?')   // lỗi: chọn sai đỉnh ở tam giác thứ hai
      ], 'AB/DE = 8/6 = 4/3 và BC/EF = 12/9 = 4/3. Góc xen giữa AB và BC là góc B, góc xen giữa DE và EF là góc E. Vậy cần góc B = góc E.', 'AB/DE = 8/6 = 4/3 and BC/EF = 12/9 = 4/3. The angle between AB and BC is B; the angle between DE and EF is E. So angle B = angle E is needed.'),
      // q15 · vận dụng · CA = 18 − 5 − 6 = 7; PM = 36 − 10 − 14 = 12; AB/NM = BC/MP = CA/PN = 1/2.
      q('q15', 'connect', SM, '△ABC có AB = 5 cm, BC = 6 cm, chu vi 18 cm. △MNP có MN = 10 cm, NP = 14 cm, chu vi 36 cm. Kết luận nào đúng?', '△ABC has AB = 5 cm, BC = 6 cm and perimeter 18 cm. △MNP has MN = 10 cm, NP = 14 cm and perimeter 36 cm. Which conclusion is right?', [
        o('△ABC ∽ △NMP', '△ABC ∽ △NMP', 'Tính nốt CA = 7 cm, PM = 12 cm thì ba tỉ số 5/10, 6/12, 7/14 bằng nhau.', 'Work out CA = 7 cm and PM = 12 cm; then 5/10, 6/12 and 7/14 are equal.', true),
        o('△ABC ∽ △MNP', '△ABC ∽ △MNP', 'Viết thế này thì BC ứng với NP. Con thử chia 6 cho 14 rồi so với 5 : 10.', 'This matches BC with NP. Divide 6 by 14 and compare it with 5 : 10.'),   // lỗi: viết theo thứ tự chữ cái
        o('Hai tam giác không đồng dạng', 'The triangles are not similar', 'Có thể con mới ghép cạnh theo thứ tự đề bài cho. Con tìm cạnh còn lại, xếp cạnh từ ngắn đến dài rồi so.', 'Do not pair sides in the order they are given. Find the missing sides, sort them and compare.'),   // lỗi: 5/10 ≠ 6/14 rồi kết luận ngay
        o('Chưa đủ dữ kiện để kết luận', 'There is not enough information', 'Đề cho cả chu vi. Từ chu vi và hai cạnh, con tìm được điều gì?', 'The perimeters are given. What can you find from a perimeter and two sides?')   // lỗi: bỏ qua dữ kiện chu vi
      ], 'CA = 18 − 5 − 6 = 7 (cm), PM = 36 − 10 − 14 = 12 (cm). AB/NM = 5/10, BC/MP = 6/12, CA/PN = 7/14, đều bằng 1/2. Vậy △ABC ∽ △NMP (c.c.c).', 'CA = 18 − 5 − 6 = 7 cm and PM = 36 − 10 − 14 = 12 cm. AB/NM = 5/10, BC/MP = 6/12 and CA/PN = 7/14 all equal 1/2. So △ABC ∽ △NMP (SSS).'),
      // q16 · thông hiểu · DE ∥ BC ⇒ △ADE ∽ △ABC; EF ∥ AB ⇒ △EFC ∽ △ABC; suy ra △ADE ∽ △EFC.
      q('q16', 'explain', SM, 'Trong hình, DE ∥ BC và EF ∥ AB. Trong ba tam giác ADE, EFC, ABC, những tam giác nào đồng dạng với nhau?', 'In the picture, DE ∥ BC and EF ∥ AB. Among triangles ADE, EFC and ABC, which ones are similar to each other?', [
        o('Chỉ có △ADE và △ABC', 'Only △ADE and △ABC', 'Con đã có DE ∥ BC rồi, còn EF ∥ AB cho thêm điều gì?', 'That uses DE ∥ BC. What does EF ∥ AB tell you?'),   // lỗi: chỉ dùng một cặp song song
        o('Chỉ có △EFC và △ABC', 'Only △EFC and △ABC', 'Con đã có EF ∥ AB rồi, còn DE ∥ BC cho thêm điều gì?', 'That uses EF ∥ AB. What does DE ∥ BC tell you?'),   // lỗi: chỉ dùng cặp song song kia
        o('Không có, vì ba tam giác to nhỏ khác nhau', 'None: they all have different sizes', 'Đồng dạng là cùng hình dạng, không cần cùng cỡ. Con so các góc của ba tam giác.', 'Similar means the same shape, not the same size. Compare the angles of the triangles.'),   // lỗi: lẫn đồng dạng với bằng nhau
        o('Cả ba tam giác', 'All three triangles', 'Hai tam giác nhỏ cùng đồng dạng với △ABC nên cũng đồng dạng với nhau.', 'Both small triangles are similar to △ABC, so they are similar to each other too.', true)
      ], 'DE ∥ BC nên △ADE ∽ △ABC. EF ∥ AB nên △EFC ∽ △ABC. Do đó △ADE ∽ △EFC, cả ba tam giác đồng dạng với nhau.', 'DE ∥ BC gives △ADE ∽ △ABC. EF ∥ AB gives △EFC ∽ △ABC. So △ADE ∽ △EFC, and all three are similar.', figParallel)
    ] },
    { title: { vi: 'Phần 4 · Tỉ số đồng dạng và tính độ dài (Bài 33–34)', en: 'Part 4 · The similarity ratio and finding lengths (Lessons 33–34)' }, items: [
      // q17 · nhận biết · góc giữ nguyên; cạnh, chu vi gấp 3; diện tích gấp 9.
      q('q17', 'what-if', SM, 'Vẽ một tam giác mới đồng dạng với tam giác cũ, mỗi cạnh dài gấp 3 lần. Đại lượng nào giữ nguyên?', 'Draw a new triangle similar to an old one, with every side 3 times as long. What stays the same?', [
        o('Chu vi của tam giác', 'The perimeter', 'Chu vi là tổng ba cạnh. Ba cạnh cùng dài ra thì tổng có giữ nguyên không?', 'The perimeter is the sum of the sides. If all three grow, can the sum stay the same?'),   // lỗi: nghĩ chu vi không đổi
        o('Số đo ba góc', 'The three angles', 'Hình to lên nhưng hình dạng không đổi, nên các góc tương ứng bằng nhau.', 'The shape grows but keeps its form, so matching angles are equal.', true),
        o('Diện tích của tam giác', 'The area', 'Con thử vẽ hai tam giác ấy. Tam giác nào chiếm nhiều chỗ hơn trên giấy?', 'Try drawing both triangles. Which one takes up more paper?'),   // lỗi: nghĩ diện tích không đổi
        o('Hiệu độ dài hai cạnh', 'The difference between two sides', 'Con thử hai cạnh 2 cm và 5 cm, gấp cả hai lên 3 lần rồi tính lại hiệu.', 'Try sides of 2 cm and 5 cm. Multiply both by 3, then find the difference again.')   // lỗi: tư duy cộng
      ], 'Hai tam giác đồng dạng có các góc tương ứng bằng nhau. Cạnh và chu vi gấp 3 lần, hiệu hai cạnh cũng gấp 3 lần, diện tích thì tăng theo.', 'Similar triangles have equal matching angles. The sides, the perimeter and the difference of two sides are all 3 times as big, and the area grows too.'),
      // q18 · vận dụng · 2/3 · 3/4 = 1/2.
      q('q18', 'connect', SM, 'Biết △ABC ∽ △MNP với AB/MN = 2/3 và △MNP ∽ △DEF với MN/DE = 3/4. Vậy △ABC ∽ △DEF với tỉ số AB/DE bằng bao nhiêu?', 'Given △ABC ∽ △MNP with AB/MN = 2/3, and △MNP ∽ △DEF with MN/DE = 3/4. Then △ABC ∽ △DEF; what is the ratio AB/DE?', [
        o('1/2', '1/2', 'AB/DE = AB/MN · MN/DE = 2/3 · 3/4.', 'AB/DE = AB/MN · MN/DE = 2/3 · 3/4.', true),
        o('17/12', '17/12', 'Số này là tổng hai tỉ số. Con thử lấy DE = 12 cm rồi tính MN, sau đó tính AB.', 'This is the sum of the ratios. Try DE = 12 cm, find MN, then find AB.'),   // lỗi: cộng hai tỉ số
        o('8/9', '8/9', 'Số này là thương của hai tỉ số. Con viết AB/MN và MN/DE cạnh nhau xem phép tính nào làm mất MN.', 'This is one ratio divided by the other. Write AB/MN and MN/DE side by side: which operation removes MN?'),   // lỗi: chia hai tỉ số
        o('2', '2', 'AB ngắn hơn MN, MN lại ngắn hơn DE. Tỉ số AB/DE có thể lớn hơn 1 không?', 'AB is shorter than MN, and MN is shorter than DE. Can AB/DE be more than 1?')   // lỗi: lật ngược tỉ số
      ], 'AB/DE = AB/MN · MN/DE = 2/3 · 3/4 = 1/2. Thử với DE = 12 cm: MN = 9 cm, AB = 6 cm, đúng bằng một nửa DE.', 'AB/DE = AB/MN · MN/DE = 2/3 · 3/4 = 1/2. Test it with DE = 12 cm: MN = 9 cm and AB = 6 cm, half of DE.'),
      // q19 · thông hiểu · BC = 10 · 20/8 = 25.
      q('q19', 'compute', SM, 'Trong hình, MN ∥ BC. Cạnh BC dài bao nhiêu?', 'In the picture, MN ∥ BC. How long is BC?', [
        o('15 cm', '15 cm', 'Tỉ số ở đây là NC : AN. Cạnh của tam giác lớn ứng với AN là đoạn nào?', 'The ratio used here is NC : AN. Which side of the big triangle matches AN?'),   // lỗi: 10 · 12/8
        o('22 cm', '22 cm', 'Số này lấy 10 cm cộng thêm 12 cm. Hai tam giác đồng dạng thì cạnh tương ứng tỉ lệ, con lập tỉ số nhé.', 'This adds 12 cm to 10 cm. Matching sides of similar triangles are proportional, so set up a ratio.'),   // lỗi: 10 + 12
        o('4 cm', '4 cm', 'Trên hình BC dài hơn hay ngắn hơn MN? Con kiểm tra xem tỉ số có bị lật ngược không.', 'In the picture, is BC longer or shorter than MN? Check whether the ratio is upside down.'),   // lỗi: 10 · 8/20
        o('25 cm', '25 cm', 'AC = 20 cm gấp 2,5 lần AN, nên BC cũng gấp 2,5 lần MN.', 'AC = 20 cm is 2.5 times AN, so BC is also 2.5 times MN.', true)
      ], 'MN ∥ BC nên △AMN ∽ △ABC, suy ra MN/BC = AN/AC = 8/(8 + 12) = 2/5. Vậy BC = 10 · 5 : 2 = 25 (cm).', 'MN ∥ BC gives △AMN ∽ △ABC, so MN/BC = AN/AC = 8/(8 + 12) = 2/5. Thus BC = 10 · 5 : 2 = 25 cm.', figTent),
      // q20 · thiếu dữ kiện · EF = 9 · 8/6 = 12; CA chưa biết nên DF chưa tính được.
      q('q20', 'explain', SM, 'Biết △ABC ∽ △DEF, AB = 6 cm, BC = 9 cm, DE = 8 cm. Chỉ từ các số này, con tính được cạnh nào của △DEF?', 'Given △ABC ∽ △DEF, AB = 6 cm, BC = 9 cm and DE = 8 cm. From these numbers alone, which other side of △DEF can you find?', [
        o('Cả EF và DF', 'Both EF and DF', 'Muốn tìm DF thì phải biết cạnh tương ứng của △ABC. Đề đã cho cạnh ấy chưa?', 'To find DF you need its matching side in △ABC. Is that side given?'),   // lỗi: tưởng biết tỉ số là tính được mọi cạnh
        o('Chỉ tính được EF', 'Only EF', 'EF ứng với BC đã biết, nên EF = 9 · 8/6. Cạnh DF ứng với CA thì chưa biết.', 'EF matches BC, which is known, so EF = 9 · 8/6. DF matches CA, which is unknown.', true),
        o('Chỉ tính được DF', 'Only DF', 'Con xem lại thứ tự đỉnh. Cạnh BC ứng với cạnh nào của △DEF?', 'Check the vertex order. Which side of △DEF matches BC?'),   // lỗi: ghép BC với DF
        o('Không tính được cạnh nào', 'Neither of them', 'Đề cho AB và DE, đó là một cặp cạnh tương ứng. Từ đó con có tỉ số đồng dạng.', 'AB and DE are given, and they are a matching pair. That gives you the similarity ratio.')   // lỗi: không thấy tỉ số từ cặp AB, DE
      ], 'AB/DE = BC/EF nên 6/8 = 9/EF, EF = 12 cm. Muốn tính DF phải biết CA, mà hai cạnh AB, BC chưa xác định được CA.', 'AB/DE = BC/EF, so 6/8 = 9/EF and EF = 12 cm. DF needs CA, and AB and BC alone do not fix CA.'),
      // q21 · vận dụng · A′M′ = 8 · 9/6 = 12.
      q('q21', 'connect', SM, 'Cho △ABC ∽ △DEF, AB = 6 cm, DE = 9 cm. AM là đường trung tuyến của △ABC, DN là đường trung tuyến của △DEF. Biết AM = 8 cm, DN dài bao nhiêu?', 'Given △ABC ∽ △DEF, AB = 6 cm and DE = 9 cm. AM is a median of △ABC and DN is a median of △DEF. If AM = 8 cm, how long is DN?', [
        o('12 cm', '12 cm', 'Hai trung tuyến tương ứng cũng có tỉ số bằng tỉ số đồng dạng 9/6.', 'Matching medians have the same ratio as the sides, 9/6.', true),
        o('11 cm', '11 cm', 'Số này cộng thêm 3 cm vì 9 hơn 6 là 3. Khi phóng to, mọi độ dài cùng được nhân với một số.', 'This adds 3 cm because 9 is 3 more than 6. Enlarging multiplies every length by the same number.'),   // lỗi: cộng hiệu
        o('16/3 cm', '16/3 cm', 'Số này nhỏ hơn 8 cm. Trong hai tam giác, tam giác nào lớn hơn?', 'This is less than 8 cm. Which of the two triangles is larger?'),   // lỗi: lật ngược tỉ số
        o('18 cm', '18 cm', 'Số này gấp đôi DE, chứ chưa dùng đến AM. Con lập tỉ số DN : AM theo tỉ số đồng dạng.', 'This doubles DE and does not use AM. Set DN : AM equal to the similarity ratio.')   // lỗi: suy từ “trung điểm” thành nhân đôi cạnh DE
      ], 'BM = BC : 2, EN = EF : 2 và góc B = góc E nên △ABM ∽ △DEN (c.g.c). Do đó DN/AM = DE/AB = 9/6 = 3/2, DN = 8 · 3/2 = 12 (cm).', 'BM = BC : 2, EN = EF : 2 and angle B = angle E, so △ABM ∽ △DEN (SAS). Then DN/AM = DE/AB = 9/6 = 3/2 and DN = 8 · 3/2 = 12 cm.'),
      // q22 · vận dụng · CD = 48 · 60/36 = 80.
      q('q22', 'real-world', SM, 'Giả sử một chiếc bàn gấp có hai chân bắt chéo tại O, mặt bàn AB song song với sàn. Khoảng cách CD giữa hai chân bàn trên sàn là bao nhiêu?', 'Suppose a folding table has two legs crossing at O, and its top AB is parallel to the floor. How far apart are the feet C and D on the floor?', [
        o('72 cm', '72 cm', 'Số này cộng thêm 24 cm vì 60 hơn 36 là 24. Con thử lập tỉ số OD : OA.', 'This adds 24 cm because 60 is 24 more than 36. Try the ratio OD : OA instead.'),   // lỗi: cộng hiệu
        o('80 cm', '80 cm', '△ODC ∽ △OAB với tỉ số 60/36 = 5/3, nên CD = 48 · 5/3.', '△ODC ∽ △OAB with ratio 60/36 = 5/3, so CD = 48 · 5/3.', true),
        o('128 cm', '128 cm', 'Tỉ số ở đây dùng cả chiều dài chân bàn AD. Trong △ODC, cạnh ứng với OA là đoạn nào?', 'This ratio uses the whole leg AD. In △ODC, which side matches OA?'),   // lỗi: 48 · 96/36
        o('28,8 cm', '28.8 cm', 'Trên hình, CD dài hơn hay ngắn hơn AB? Con kiểm tra xem tỉ số có bị lật ngược không.', 'In the picture, is CD longer or shorter than AB? Check whether the ratio is upside down.')   // lỗi: 48 · 36/60
      ], 'AB ∥ CD nên △OAB ∽ △ODC, suy ra AB/DC = OA/OD = 36/60. Vậy CD = 48 · 60 : 36 = 80 (cm).', 'AB ∥ CD gives △OAB ∽ △ODC, so AB/DC = OA/OD = 36/60. Thus CD = 48 · 60 : 36 = 80 cm.', figTable)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · Chương VIII · 7 đỏ, 14 vàng; P(vàng) = 7/15; 27/50 = 0,54; dự đoán 240 · 7/15 = 112
    { id: 'tl1', points: 1.5, review: PR,
      prompt: { vi: '**Bài 1** (1,5 điểm). Một hộp có 30 quả bóng cùng kích thước, gồm 9 quả xanh, còn lại là đỏ và vàng. Số bóng vàng gấp đôi số bóng đỏ.\na) Tính số bóng đỏ, số bóng vàng.\nb) Lấy ngẫu nhiên một quả. Tính xác suất của các biến cố E: “Lấy được bóng vàng” và F: “Không lấy được bóng vàng”.\nc) Giả sử Lan lấy một quả, ghi màu rồi trả lại hộp. Lan làm như vậy 50 lần, có 27 lần được bóng vàng. Tính xác suất thực nghiệm của E. Nếu Lan lấy 240 lần thì nên dự đoán có khoảng bao nhiêu lần được bóng vàng? Vì sao?',
        en: '**Problem 1** (1.5 points). A box holds 30 balls of the same size: 9 are blue and the rest are red or yellow. There are twice as many yellow balls as red ones.\na) Find the number of red balls and of yellow balls.\nb) One ball is taken at random. Find the probabilities of the events E: “The ball is yellow” and F: “The ball is not yellow”.\nc) Suppose Lan takes a ball, notes its colour and puts it back. Lan does this 50 times and gets yellow 27 times. Find the experimental probability of E. For 240 draws, about how many yellow results should Lan predict? Why?' },
      solution: { vi: '• a) Gọi số bóng đỏ là x thì số bóng vàng là 2x. Ta có x + 2x = 30 − 9 = 21 (0,25 điểm)\n• Suy ra x = 7. Hộp có 7 quả đỏ và 14 quả vàng (0,25 điểm)\n• b) Có 30 kết quả đồng khả năng, 14 kết quả thuận lợi cho E: P(E) = 14/30 = 7/15 (0,25 điểm)\n• Có 9 + 7 = 16 kết quả thuận lợi cho F: P(F) = 16/30 = 8/15 (0,25 điểm)\n• c) Xác suất thực nghiệm của E là 27/50 = 0,54 (0,25 điểm)\n• Đã tính được xác suất P(E) = 7/15 từ số bóng trong hộp thì nên dùng số đó, vì 27/50 chỉ là kết quả của 50 lần lấy. Dự đoán khoảng 240 · 7/15 = 112 lần (0,25 điểm)\n• Tự chấm: làm đủ ba câu là **Đúng hết**; đúng câu a, b nhưng câu c dùng 0,54 để dự đoán, hoặc sai một phép tính, là **Đúng một phần**; chưa tìm được số bóng mỗi màu là **Chưa đúng**.',
        en: '• a) Let x be the number of red balls; then there are 2x yellow ones. So x + 2x = 30 − 9 = 21 (0.25 pts)\n• This gives x = 7: there are 7 red and 14 yellow balls (0.25 pts)\n• b) There are 30 equally likely outcomes and 14 are favourable to E: P(E) = 14/30 = 7/15 (0.25 pts)\n• 9 + 7 = 16 outcomes are favourable to F: P(F) = 16/30 = 8/15 (0.25 pts)\n• c) The experimental probability of E is 27/50 = 0.54 (0.25 pts)\n• The probability P(E) = 7/15 is known from the balls in the box, so use it; 27/50 only describes 50 draws. Predict about 240 · 7/15 = 112 yellow results (0.25 pts)\n• Mark yourself: all three parts done is **All right**; parts a and b right but 0.54 used to predict in part c, or one slip, is **Partly right**; the numbers of balls not found is **Not yet right**.' } },
    // tl2 · Chương IX · MP = 9; MN² = 4 · 9 = 36, MN = 6; NK = 7,5 · 6/9 = 5
    { id: 'tl2', points: 1.5, review: SM,
      prompt: { vi: '**Bài 2** (1,5 điểm). Cho tam giác MNP. Điểm K nằm trên cạnh MP sao cho góc MNK bằng góc P (xem hình). Biết MK = 4 cm, KP = 5 cm, NP = 7,5 cm.\na) Chứng minh △MNK ∽ △MPN.\nb) Tính độ dài MN.\nc) Tính độ dài NK.',
        en: '**Problem 2** (1.5 points). In triangle MNP, point K lies on side MP so that angle MNK equals angle P (see the picture). MK = 4 cm, KP = 5 cm and NP = 7.5 cm.\na) Prove that △MNK ∽ △MPN.\nb) Find the length MN.\nc) Find the length NK.' },
      solution: { vi: '• a) Hai tam giác MNK và MPN có chung góc M (0,25 điểm)\n• Góc MNK = góc MPN (theo đề bài). Vậy △MNK ∽ △MPN (g.g) (0,25 điểm)\n• b) Từ câu a suy ra MN/MP = MK/MN, nên MN² = MK · MP (0,25 điểm)\n• MP = MK + KP = 4 + 5 = 9 (cm). MN² = 4 · 9 = 36, vậy MN = 6 cm (0,25 điểm)\n• c) Cũng từ câu a, NK/PN = MN/MP = 6/9 = 2/3 (0,25 điểm)\n• NK = 7,5 · 2/3 = 5 (cm) (0,25 điểm)\n• Tự chấm: chứng minh đủ hai cặp góc và tính đúng hai độ dài là **Đúng hết**; chứng minh đúng nhưng ghép nhầm cạnh tương ứng, hoặc chỉ xong câu a, b, là **Đúng một phần**; chưa chứng minh được đồng dạng là **Chưa đúng**.',
        en: '• a) Triangles MNK and MPN share angle M (0.25 pts)\n• Angle MNK = angle MPN (given). So △MNK ∽ △MPN (AA) (0.25 pts)\n• b) From part a, MN/MP = MK/MN, so MN² = MK · MP (0.25 pts)\n• MP = MK + KP = 4 + 5 = 9 cm. MN² = 4 · 9 = 36, so MN = 6 cm (0.25 pts)\n• c) Also from part a, NK/PN = MN/MP = 6/9 = 2/3 (0.25 pts)\n• NK = 7.5 · 2/3 = 5 cm (0.25 pts)\n• Mark yourself: both pairs of angles and two correct lengths is **All right**; a right proof but wrongly matched sides, or only parts a and b, is **Partly right**; similarity not proved is **Not yet right**.' },
      figure: figWritten2 }
  ];

  KL.mockExams.register({
    id: 'toan8-t3', course: 'toan8', grade: 8, month: 3, minutes: 45,
    title: { vi: 'Thi thử tháng 3 · Toán 8', en: 'March practice test · Grade 8 maths' },
    scope: { vi: 'Chương VIII · Mở đầu về tính xác suất của biến cố (Bài 30–32); Chương IX · Tam giác đồng dạng (Bài 33–34)', en: 'Chapter VIII · Introduction to probability (Lessons 30–32); Chapter IX · Similar triangles (Lessons 33–34)' },
    intro: [{ vi: 'Con làm 22 câu trắc nghiệm trước, rồi làm 2 bài tự luận ra giấy nháp. Nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Do the 22 multiple-choice questions first, then the 2 written problems on paper. After submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
