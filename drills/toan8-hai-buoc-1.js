/* Bộ luyện Toán 8 hai bước, phần 1: 18 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m8-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan8-hai-buoc.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="20" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
  /** Nhãn: tiếng Anh cùng chỗ với tiếng Việt, chỉ hiện ở chế độ EN. */
  function sw(x, y, v, a) { v = two(v); return v.vi === v.en ? tx(x, y, v.vi, a) : '<g class="bi-svg">' + tx(x, y, v.vi, a, 'vi') + tx(x, y, v.en, a, 'en en-swap') + '</g>'; }
  /** Ngắt một chuỗi thành các dòng tối đa n kí tự; phần trong ngoặc luôn sang dòng mới khi phải ngắt. */
  function cut(s, n) {
    if (s.length <= n) return [s];
    var i = s.indexOf(' ('), out = [];
    if (i > 0) return cut(s.slice(0, i), n).concat(cut(s.slice(i + 1), n));
    s.split(' ').forEach(function (w) { var k = out.length - 1; if (k >= 0 && (out[k] + ' ' + w).length <= n) out[k] += ' ' + w; else out.push(w); });
    return out;
  }
  function rows(v, n) { v = two(v); return Math.max(cut(v.vi, n).length, cut(v.en, n).length); }
  function label(x, y, v, n, a) {
    v = two(v);
    var p = cut(v.vi, n), e = cut(v.en, n), s = '', i;
    for (i = 0; i < Math.max(p.length, e.length); i++) s += sw(x, y + i * 23, { vi: p[i] || '', en: e[i] || '' }, a);
    return s;
  }
  function ln(x1, y1, x2, y2, c, w, ex) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx, ex) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function dot(x, y, r, fill, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"' + (ex || '') + '/>'; }
  function poly(pts, fill, ex) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"' + (ex || '') + '/>'; }
  var DRAW = {
    'bang': function (h) {
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 11 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
    },
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
    },
    'hop': function (h) {
      var kx = 0.5 * Math.cos(Math.PI / 5), ky = 0.5 * Math.sin(Math.PI / 5), f = Math.min(230 / (h.dai + h.rong * kx), 150 / (h.cao + h.rong * ky)), a = h.dai * f, c = h.cao * f, dx = h.rong * f * kx, dy = h.rong * f * ky, x = 200 - (a + dx) / 2, y = 18 + dy, u = two(h.donVi), t = function (v) { return { vi: String(v).replace('.', ',') + ' ' + u.vi, en: v + ' ' + u.en }; }, s;
      s = poly([[x, y], [x + a, y], [x + a, y + c], [x, y + c]], '#bae6fd', ' data-part="front"') + poly([[x, y], [x + dx, y - dy], [x + a + dx, y - dy], [x + a, y]], '#e0f2fe') + poly([[x + a, y], [x + a + dx, y - dy], [x + a + dx, y + c - dy], [x + a, y + c]], '#7dd3fc');
      s += ln(x, y + c, x + dx, y + c - dy, LINE, 1.5, ' stroke-dasharray="5 5"') + ln(x + dx, y + c - dy, x + dx, y - dy, LINE, 1.5, ' stroke-dasharray="5 5"') + ln(x + dx, y + c - dy, x + a + dx, y + c - dy, LINE, 1.5, ' stroke-dasharray="5 5"');
      s += sw(x + a / 2, y + c + 26, t(h.dai)) + sw(x - 10, y + c / 2 + 7, t(h.cao), 'end') + sw(x + a + dx / 2 + 10, y + c - dy / 2 + 18, t(h.rong), 'start');
      return [y + c + 42, s];
    },
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; },
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
    }
  };
  function fig(h) {
    var d = DRAW[h.loai](h);
    return { svg: '<svg viewBox="0 0 400 ' + r1(d[0]) + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + r1(d[0] - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + d[1] + '</svg>', alt: h.alt };
  }

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.toan8HaiBuoc1Drills = [
    {
      id: "toan8-hb-da-thuc", title: {"vi":"Toán 8 · Hai bước: đa thức và phép tính","en":"Maths 8 · Two steps: polynomials and operations"}, goal: GOAL,
      levels: [
        lv("m8-pl-terms", "Đơn thức: hệ số, phần biến, đồng dạng", "Monomials: coefficient, variable part, like terms"),
        lv("m8-pl-degree", "Thu gọn đa thức và tìm bậc", "Simplifying polynomials and finding the degree"),
        lv("m8-pl-value", "Tính giá trị của đa thức", "Evaluating polynomials"),
        lv("m8-id-square", "Bình phương của một tổng, một hiệu", "Square of a sum and of a difference"),
        lv("m8-id-diff", "Hiệu hai bình phương và tính nhẩm", "Difference of squares and mental maths"),
        lv("m8-id-apply", "Vận dụng hằng đẳng thức bậc hai", "Using the quadratic identities"),
        lv("m8-po-addsub", "Cộng và trừ đa thức", "Adding and subtracting polynomials"),
        lv("m8-po-mul", "Nhân đa thức", "Multiplying polynomials"),
        lv("m8-po-div", "Chia đa thức cho đơn thức", "Dividing a polynomial by a monomial")
      ],
      questions: [
        q("m8-pl-terms-tt3", "m8-polynomials", 1,
          {"vi":"Tổng của đơn thức M và đơn thức −3x²y bằng 5x²y với mọi x, y. Hệ số và phần biến của đơn thức M là gì?","en":"The sum of monomial M and −3x²y equals 5x²y for all x and y. What are the coefficient and variable part of M?"},
          {"vi":"Hệ số 8, phần biến x²y","en":"Coefficient 8, variable part x²y"},
          [{"vi":"Hệ số 2, phần biến x²y","en":"Coefficient 2, variable part x²y","loi":{"vi":"Thử thay x = 1, y = 1 rồi cộng 2x²y với −3x²y xem tổng có ra 5 không.","en":"Try substituting x = 1, y = 1 and adding 2x²y to −3x²y to see if the sum is 5."}},
            {"vi":"Hệ số −8, phần biến x²y","en":"Coefficient −8, variable part x²y","loi":{"vi":"Thử thay x = 1, y = 1 rồi cộng −8x²y với −3x²y xem kết quả mang dấu gì.","en":"Try substituting x = 1, y = 1 and adding −8x²y to −3x²y to check the sign."}},
            {"vi":"Hệ số 8, phần biến xy²","en":"Coefficient 8, variable part xy²","loi":{"vi":"Thử thay x = 2, y = 1 xem hai đơn thức khác phần biến có cộng gộp lại thành một đơn thức không.","en":"Try x = 2, y = 1 to check whether monomials with different variable parts combine into one."}}],
          {"vi":"Để cộng gộp thành 5x²y, M phải đồng dạng với x²y và có hệ số bằng 5 − (−3) = 8. Vậy M = 8x²y.","en":"To combine into 5x²y, M must be like x²y with coefficient 5 − (−3) = 8, so M = 8x²y."}),
        q("m8-pl-terms-tt4", "m8-polynomials", 3,
          {"vi":"Bảng ghi bốn cặp đơn thức. Cặp nào gồm hai đơn thức đồng dạng và có tổng bằng 2x²y?","en":"The table lists four pairs of monomials. Which pair consists of like terms whose sum is 2x²y?"},
          {"vi":"Cặp B","en":"Pair B"},
          [{"vi":"Cặp A","en":"Pair A","loi":{"vi":"Thử thay x = 2, y = 1 vào hai đơn thức này để kiểm tra xem phần biến có giống nhau không.","en":"Substitute x = 2, y = 1 into both terms to see if their variable parts match."}},
            {"vi":"Cặp C","en":"Pair C","loi":{"vi":"So sánh số mũ của y ở hai đơn thức; muốn đồng dạng thì từng biến phải có cùng số mũ.","en":"Compare the exponent of y in both terms; like terms must match on every exponent."}},
            {"vi":"Cặp D","en":"Pair D","loi":{"vi":"Thử cộng hai hệ số −6 và 4 xem dấu của tổng có khớp với 2x²y không.","en":"Add the coefficients −6 and 4 to check whether the sign matches 2x²y."}}],
          {"vi":"Hai đơn thức đồng dạng phải có cùng phần biến x²y (loại A và C). Cặp B có tổng 7x²y + (−5x²y) = 2x²y, còn cặp D cho −2x²y.","en":"Like terms must share x²y (ruling out A and C). Pair B sums to 7x²y − 5x²y = 2x²y, whereas Pair D gives −2x²y."},
          {"loai":"bang","cot":[{"vi":"Cặp","en":"Pair"},{"vi":"Thứ 1","en":"First"},{"vi":"Thứ 2","en":"Second"}],"hang":[[{"vi":"Cặp A","en":"Pair A"},"5x²y","−3xy²"],[{"vi":"Cặp B","en":"Pair B"},"7x²y","−5x²y"],[{"vi":"Cặp C","en":"Pair C"},"4x²y","−2x²y²"],[{"vi":"Cặp D","en":"Pair D"},"−6x²y","4x²y"]],"alt":{"vi":"Bảng bốn cặp đơn thức: A (5x²y, −3xy²), B (7x²y, −5x²y), C (4x²y, −2x²y²), D (−6x²y, 4x²y).","en":"Table of four pairs: A (5x²y, −3xy²), B (7x²y, −5x²y), C (4x²y, −2x²y²), D (−6x²y, 4x²y)."}}),
        q("m8-pl-degree-tt3", "m8-polynomials", 0,
          {"vi":"Đa thức P = 2xⁿy² + xy³ − 5 có bậc 6, trong đó n là số tự nhiên. Số n bằng bao nhiêu?","en":"The polynomial P = 2xⁿy² + xy³ − 5 has degree 6, where n is a natural number. What is n?"},
          {"vi":"n = 4","en":"n = 4"},
          [{"vi":"n = 6","en":"n = 6","loi":{"vi":"Thử viết hạng tử đầu với số mũ này rồi tìm bậc của nó.","en":"Write the first term with this exponent and find its degree."}},
            {"vi":"n = 3","en":"n = 3","loi":{"vi":"Thử thay n này vào rồi so bậc của từng hạng tử với 6.","en":"Put this n in and compare the degree of each term with 6."}},
            {"vi":"n = 8","en":"n = 8","loi":{"vi":"Thử thay n này vào: bậc của P lớn hơn hay nhỏ hơn 6?","en":"Put this n in. Is the degree of P more or less than 6?"}}],
          {"vi":"Hạng tử xy³ chỉ có bậc 1 + 3 = 4, nên hạng tử 2xⁿy² phải có bậc 6. Từ n + 2 = 6 suy ra n = 4.","en":"The term xy³ has degree only 1 + 3 = 4, so 2xⁿy² must have degree 6. From n + 2 = 6 we get n = 4."}),
        q("m8-pl-degree-tt4", "m8-polynomials", 2,
          {"vi":"An nói: cộng hai đa thức cùng có bậc 3 thì tổng luôn có bậc 3. An nói đúng hay sai?","en":"An says: adding two polynomials of degree 3 always gives a polynomial of degree 3. Is An right or wrong?"},
          {"vi":"Sai, vì các hạng tử bậc 3 có thể triệt tiêu nhau","en":"Wrong, because the degree 3 terms may cancel out"},
          [{"vi":"Đúng, vì phép cộng không làm thay đổi số mũ","en":"Right, because adding does not change exponents","loi":{"vi":"Thử cộng x³ + x với −x³ + 2 rồi tìm bậc của tổng.","en":"Add x³ + x and −x³ + 2, then find the degree of the sum."}},
            {"vi":"Sai, vì bậc của tổng phải là 3 + 3 = 6","en":"Wrong, because the degree of the sum must be 3 + 3 = 6","loi":{"vi":"Thử cộng x³ với 2x³ xem có xuất hiện số mũ 6 không.","en":"Add x³ and 2x³. Does an exponent of 6 appear?"}},
            {"vi":"Đúng, vì cả hai đa thức đều có hạng tử bậc 3","en":"Right, because both polynomials have a degree 3 term","loi":{"vi":"Thử chọn hai đa thức có hệ số của x³ là hai số đối nhau.","en":"Choose two polynomials whose x³ coefficients are opposite numbers."}}],
          {"vi":"Ví dụ (x³ + x) + (−x³ + 2) = x + 2 chỉ có bậc 1. Khi hai hạng tử bậc 3 triệt tiêu, bậc của tổng nhỏ hơn 3, nên An nói sai.","en":"For example, (x³ + x) + (−x³ + 2) = x + 2 has degree 1. When the degree 3 terms cancel, the degree of the sum is below 3, so An is wrong."}),
        q("m8-pl-value-tt3", "m8-polynomials", 2,
          {"vi":"Đa thức P = 2x² − xy + k, trong đó k là một số. Tại x = 3, y = −2 thì P bằng 30. Số k bằng bao nhiêu?","en":"In the polynomial P = 2x² − xy + k, k is a number. At x = 3, y = −2, P equals 30. What is k?"},
          {"vi":"k = 6","en":"k = 6"},
          [{"vi":"k = 18","en":"k = 18","loi":{"vi":"Thử tính riêng −xy khi y là số âm, chú ý dấu của kết quả.","en":"Work out −xy on its own when y is negative, and watch the sign."}},
            {"vi":"k = −12","en":"k = −12","loi":{"vi":"Thử hỏi: trong 2x², số mũ 2 áp dụng cho cả số 2 hay chỉ cho x?","en":"In 2x², does the exponent apply to the number 2 as well, or only to x?"}},
            {"vi":"k = 54","en":"k = 54","loi":{"vi":"Thử thay k này vào P xem giá trị có đúng bằng 30 không.","en":"Put this k into P. Is the value 30?"}}],
          {"vi":"Tại x = 3, y = −2: 2x² = 18 và −xy = 6, nên P = 24 + k. Từ 24 + k = 30 suy ra k = 6.","en":"At x = 3, y = −2: 2x² = 18 and −xy = 6, so P = 24 + k. From 24 + k = 30 we get k = 6."}),
        q("m8-pl-value-tt4", "m8-polynomials", 0,
          {"vi":"Chi phí thuê sân cầu lông (nghìn đồng) của bốn sân khi chơi x giờ ghi trong bảng. Với x = 3 giờ, sân nào có tổng tiền thấp nhất?","en":"The table gives badminton court rental costs (thousand dong) for x hours at four venues. For x = 3 hours, which court has the lowest total cost?"},
          {"vi":"Sân 3","en":"Court 3"},
          [{"vi":"Sân 1","en":"Court 1","loi":{"vi":"Thay x = 3 vào biểu thức của từng sân rồi so sánh đủ cả bốn giá trị thu được.","en":"Substitute x = 3 into every court's formula and compare all four totals."}},
            {"vi":"Sân 2","en":"Court 2","loi":{"vi":"Tính lại 70 · 3 + 15 rồi đối chiếu với tổng tiền của sân có hệ số x nhỏ nhất.","en":"Recalculate 70 · 3 + 15 and compare it with the court that has the smallest x coefficient."}},
            {"vi":"Sân 4","en":"Court 4","loi":{"vi":"Không có phụ phí cố định không có nghĩa là rẻ nhất khi x = 3; thử tính 80 · 3 rồi so với các sân kia.","en":"Having no fixed fee does not guarantee the lowest cost at x = 3; calculate 80 · 3 and compare."}}],
          {"vi":"Thay x = 3: Sân 1 hết 220 nghìn, Sân 2 hết 225 nghìn, Sân 3 hết 50 · 3 + 65 = 215 nghìn, Sân 4 hết 240 nghìn. Sân 3 thấp nhất.","en":"At x = 3: Court 1 costs 220, Court 2 costs 225, Court 3 costs 50 · 3 + 65 = 215, and Court 4 costs 240. Court 3 is lowest."},
          {"loai":"bang","cot":[{"vi":"Sân","en":"Court"},{"vi":"Tiền thuê","en":"Cost"}],"hang":[[{"vi":"Sân 1","en":"Court 1"},"60x + 40"],[{"vi":"Sân 2","en":"Court 2"},"70x + 15"],[{"vi":"Sân 3","en":"Court 3"},"50x + 65"],[{"vi":"Sân 4","en":"Court 4"},"80x"]],"alt":{"vi":"Bảng tiền thuê sân theo x giờ: Sân 1 là 60x + 40, Sân 2 là 70x + 15, Sân 3 là 50x + 65, Sân 4 là 80x.","en":"Table of court costs for x hours: Court 1 is 60x + 40, Court 2 is 70x + 15, Court 3 is 50x + 65, Court 4 is 80x."}}),
        q("m8-id-square-tt3", "m8-identities", 3,
          {"vi":"Biết khai triển (x + k)² bằng x² + 14x + 49 với mọi số x. Giá trị của số k là bao nhiêu?","en":"Expanding (x + k)² gives x² + 14x + 49 for every number x. What is the value of k?"},
          {"vi":"k = 7","en":"k = 7"},
          [{"vi":"k = 14","en":"k = 14","loi":{"vi":"Thử thay x = 1 và k = 14 vào (x + k)² xem kết quả có bằng 1 + 14 + 49 không.","en":"Test x = 1 and k = 14 in (x + k)² to see whether it equals 1 + 14 + 49."}},
            {"vi":"k = −7","en":"k = −7","loi":{"vi":"Thử thay x = 1 và k = −7 vào (x + k)² rồi so sánh với giá trị 64 của vế phải.","en":"Test x = 1 and k = −7 in (x + k)² and compare with 64 on the right-hand side."}},
            {"vi":"k = 49","en":"k = 49","loi":{"vi":"Thử thay x = 0 và k = 49 vào hai vế rồi so sánh.","en":"Put x = 0 and k = 49 into both sides and compare."}}],
          {"vi":"Ta có (x + k)² = x² + 2kx + k². So với x² + 14x + 49, ta cần 2k = 14 và k² = 49, suy ra k = 7.","en":"Since (x + k)² = x² + 2kx + k², matching x² + 14x + 49 requires 2k = 14 and k² = 49, giving k = 7."}),
        q("m8-id-square-tt4", "m8-identities", 1,
          {"vi":"Đa thức nào trong bảng vừa viết được thành bình phương của một hiệu, vừa bằng 0 tại x = 3?","en":"Which polynomial in the table can be written as the square of a difference and also equals 0 at x = 3?"},
          {"vi":"Đa thức N","en":"Polynomial N"},
          [{"vi":"Đa thức M","en":"Polynomial M","loi":{"vi":"Đa thức này bằng 0 tại x = 3. Thử xem nó có đủ ba hạng tử của một bình phương không.","en":"This one is 0 at x = 3. Does it have all three terms of a square?"}},
            {"vi":"Đa thức P","en":"Polynomial P","loi":{"vi":"Đa thức này là một bình phương. Thử tính giá trị của nó tại x = 3.","en":"This one is a square. Work out its value at x = 3."}},
            {"vi":"Đa thức Q","en":"Polynomial Q","loi":{"vi":"Đa thức này bằng 0 tại x = 3. Thử hỏi số cuối có phải bình phương của một số không.","en":"This one is 0 at x = 3. Is its last number the square of a number?"}}],
          {"vi":"x² − 6x + 9 = (x − 3)², tại x = 3 bằng 0. Còn x² − 8x + 16 = (x − 4)² tại x = 3 bằng 1. Hai đa thức kia không phải bình phương của một hiệu.","en":"x² − 6x + 9 = (x − 3)², which is 0 at x = 3. But x² − 8x + 16 = (x − 4)² is 1 at x = 3. The other two are not squares of a difference."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Đa thức","en":"Polynomial"}],"hang":[[{"vi":"M","en":"M"},{"vi":"x² − 9","en":"x² − 9"}],[{"vi":"N","en":"N"},{"vi":"x² − 6x + 9","en":"x² − 6x + 9"}],[{"vi":"P","en":"P"},{"vi":"x² − 8x + 16","en":"x² − 8x + 16"}],[{"vi":"Q","en":"Q"},{"vi":"x² − 2x − 3","en":"x² − 2x − 3"}]],"alt":{"vi":"Bảng bốn đa thức: M là x² − 9; N là x² − 6x + 9; P là x² − 8x + 16; Q là x² − 2x − 3.","en":"Table of four polynomials: M is x² − 9; N is x² − 6x + 9; P is x² − 8x + 16; Q is x² − 2x − 3."}}),
        q("m8-id-diff-tt3", "m8-identities", 1,
          {"vi":"Một mảnh sân hình vuông cạnh a (m) được cắt bớt một góc hình vuông cạnh 5 m, phần diện tích còn lại là 39 m². Cạnh a ban đầu dài bao nhiêu mét?","en":"A square yard of side a (m) has a 5 m square corner removed, leaving 39 m². How long was the original side a?"},
          {"vi":"8 m","en":"8 m"},
          [{"vi":"14 m","en":"14 m","loi":{"vi":"Thử tính 14² − 5² xem phần diện tích còn lại có bằng 39 m² hay lớn hơn nhiều.","en":"Calculate 14² − 5² to check whether the remaining area is 39 m² or much larger."}},
            {"vi":"9 m","en":"9 m","loi":{"vi":"Thử thay a = 9 vào a² − 5² rồi đối chiếu với diện tích 39 m² của đề bài.","en":"Plug a = 9 into a² − 5² and compare with the given 39 m²."}},
            {"vi":"64 m","en":"64 m","loi":{"vi":"Thử xem số này là độ dài cạnh hay là diện tích của cả mảnh sân.","en":"Is this number the side length or the area of the whole yard?"}}],
          {"vi":"Phần còn lại có diện tích a² − 5² = 39, suy ra a² = 39 + 25 = 64. Vì a dương nên a = 8 m.","en":"The remaining area satisfies a² − 5² = 39, so a² = 64. Since a is positive, a = 8 m."}),
        q("m8-id-diff-tt4", "m8-identities", 3,
          {"vi":"So với một sân hình vuông cạnh x (m) (x lớn hơn 9), mảnh vườn hình chữ nhật nào trong bảng có diện tích nhỏ hơn đúng 9 m²?","en":"Compared to a square yard of side x (m) (with x greater than 9), which rectangular garden in the table has an area exactly 9 m² smaller?"},
          {"vi":"Vườn 1","en":"Plot 1"},
          [{"vi":"Vườn 2","en":"Plot 2","loi":{"vi":"Thử thay x = 10 vào diện tích vườn này rồi so với sân vuông 100 m² xem chênh bao nhiêu.","en":"Substitute x = 10 into this plot's area and compare with 100 m² to see the difference."}},
            {"vi":"Vườn 3","en":"Plot 3","loi":{"vi":"Thử thay x = 10 vào (x − 3)² rồi lấy 100 trừ đi xem hiệu có bằng 9 không.","en":"Try x = 10 in (x − 3)² and subtract from 100 to see if the difference is 9."}},
            {"vi":"Vườn 4","en":"Plot 4","loi":{"vi":"Dùng hiệu hai bình phương với 4: phần hụt đi là 4² chứ không phải 9.","en":"Using the difference of squares with 4 gives a drop of 4² rather than 9."}}],
          {"vi":"Vườn 1 có diện tích (x + 3)(x − 3) = x² − 9, nhỏ hơn diện tích x² của sân vuông đúng 9 m² với mọi x.","en":"Plot 1 has area (x + 3)(x − 3) = x² − 9, which is exactly 9 m² less than x²."},
          {"loai":"bang","cot":[{"vi":"Vườn","en":"Plot"},{"vi":"Dài (m)","en":"Length"},{"vi":"Rộng (m)","en":"Width"}],"hang":[[{"vi":"Vườn 1","en":"Plot 1"},"x + 3","x − 3"],[{"vi":"Vườn 2","en":"Plot 2"},"x + 9","x − 9"],[{"vi":"Vườn 3","en":"Plot 3"},"x − 3","x − 3"],[{"vi":"Vườn 4","en":"Plot 4"},"x + 4","x − 4"]],"alt":{"vi":"Bảng bốn vườn: Vườn 1 dài x+3 rộng x−3; Vườn 2 x+9 và x−9; Vườn 3 x−3 và x−3; Vườn 4 x+4 và x−4.","en":"Table of four plots: Plot 1 is x+3 by x−3; Plot 2 x+9 by x−9; Plot 3 x−3 by x−3; Plot 4 x+4 by x−4."}}),
        q("m8-id-apply-tt3", "m8-identities", 0,
          {"vi":"Lưới mô tả lối đi lát gạch (phần tô đậm) quanh bồn hoa vuông ở giữa (phần trắng). Biết mỗi cạnh ô vuông dài x (m) và diện tích lối đi là 180 m², cạnh x dài bao nhiêu mét?","en":"The grid shows a paved path (shaded) around a central square flowerbed (white). If each small square has side x (m) and the path area is 180 m², what is x?"},
          {"vi":"3 m","en":"3 m"},
          [{"vi":"9 m","en":"9 m","loi":{"vi":"Thử thay x = 9 vào diện tích 20 ô vuông lối đi xem kết quả có đúng 180 m² không.","en":"Test x = 9 for the area of 20 path squares to see if it equals 180 m²."}},
            {"vi":"5 m","en":"5 m","loi":{"vi":"Mỗi ô vuông có diện tích x²; thử tính diện tích lối đi khi x = 5 rồi so với 180 m².","en":"Each small square has area x²; calculate the path area at x = 5 and compare with 180 m²."}},
            {"vi":"6 m","en":"6 m","loi":{"vi":"Tính diện tích phần viền bằng hiệu hai hình vuông (6x)² − (4x)² rồi thử lại với x = 6.","en":"Find the border area using (6x)² − (4x)² and check what it gives at x = 6."}}],
          {"vi":"Diện tích lối đi là (6x)² − (4x)² = (6x + 4x)(6x − 4x) = 20x². Từ 20x² = 180 suy ra x² = 9, nên x = 3 m.","en":"The path area is (6x)² − (4x)² = (10x)(2x) = 20x². Setting 20x² = 180 gives x² = 9, so x = 3 m."},
          {"loai":"luoi","dong":["######","#....#","#....#","#....#","#....#","######"],"alt":{"vi":"Lưới vuông 6 hàng 6 cột có viền ngoài rộng 1 ô tô đậm bao quanh hình vuông trắng 4 × 4 ở giữa.","en":"A 6-by-6 square grid with a 1-square shaded border around a 4-by-4 white centre."}}),
        q("m8-id-apply-tt4", "m8-identities", 2,
          {"vi":"Bình nói: với mọi số tự nhiên x lớn hơn 3, hiệu diện tích hai hình vuông cạnh x + 3 và cạnh x − 3 luôn chia hết cho 12. Bình nói đúng hay sai?","en":"Binh says that for any natural number x greater than 3, the area difference between squares of side x + 3 and side x − 3 is always divisible by 12. Is Binh right or wrong?"},
          {"vi":"Đúng, vì hiệu thu gọn thành 12x luôn chia hết cho 12","en":"Right, because the difference simplifies to 12x, divisible by 12"},
          [{"vi":"Sai, vì hiệu thu gọn chỉ còn 6x nên không luôn chia hết","en":"Wrong, because it simplifies to 6x, not always divisible by 12","loi":{"vi":"Thử thay x = 5 vào (x + 3)² − (x − 3)² rồi kiểm tra xem kết quả là 30 hay 60.","en":"Test x = 5 in (x + 3)² − (x − 3)² to check whether you get 30 or 60."}},
            {"vi":"Sai, vì hiệu còn chứa x nên không có ước chung cố định","en":"Wrong, because it depends on x so it lacks a fixed divisor","loi":{"vi":"Thử tính với x = 4, x = 5 và x = 7 xem các kết quả có cùng chia hết cho 12 không.","en":"Try x = 4, x = 5 and x = 7 to check whether all results are divisible by 12."}},
            {"vi":"Đúng, vì hiệu hai diện tích luôn bằng đúng 12 với mọi x","en":"Right, because the area difference always equals 12 for any x","loi":{"vi":"Thử thay x = 4 và x = 5 vào (x + 3)² − (x − 3)² xem kết quả có giữ nguyên là 12 không.","en":"Plug x = 4 and x = 5 into (x + 3)² − (x − 3)² to see if the answer stays 12."}}],
          {"vi":"Ta có (x + 3)² − (x − 3)² = (x² + 6x + 9) − (x² − 6x + 9) = 12x. Với mọi số tự nhiên x, 12x luôn chia hết cho 12 nên Bình nói đúng.","en":"Expanding gives (x² + 6x + 9) − (x² − 6x + 9) = 12x, which is always divisible by 12 for any natural number x, so Binh is right."}),
        q("m8-po-addsub-tt3", "m8-poly-ops", 2,
          {"vi":"Đề bài yêu cầu lấy đa thức A trừ đi 2x² − 3x + 1. Hoa viết nhầm thành phép cộng như hình. Kết quả đúng của đề bài là gì?","en":"The task is to subtract 2x² − 3x + 1 from polynomial A. Hoa added by mistake, as shown. What is the correct result of the task?"},
          {"vi":"x² + 7x − 6","en":"x² + 7x − 6"},
          [{"vi":"3x² + 4x − 5","en":"3x² + 4x − 5","loi":{"vi":"Đây mới là đa thức A. Thử đọc lại đề xem còn việc gì chưa làm.","en":"This is polynomial A itself. Read the task again: what is left to do?"}},
            {"vi":"x² + x − 4","en":"x² + x − 4","loi":{"vi":"Thử thay x = 1 vào A và vào đa thức bị trừ đi, rồi so với kết quả này.","en":"Put x = 1 into A and into the polynomial subtracted, then compare with this result."}},
            {"vi":"7x² − 2x − 3","en":"7x² − 2x − 3","loi":{"vi":"Cách này cộng thêm một lần nữa. Thử nghĩ muốn tìm lại A thì phải làm gì.","en":"This adds once more. What must be done to get back to A?"}}],
          {"vi":"A = (5x² + x − 4) − (2x² − 3x + 1) = 3x² + 4x − 5. Vậy A − (2x² − 3x + 1) = x² + 7x − 6.","en":"A = (5x² + x − 4) − (2x² − 3x + 1) = 3x² + 4x − 5. So A − (2x² − 3x + 1) = x² + 7x − 6."},
          {"loai":"day","o":[{"vi":"Đa thức A","en":"Polynomial A"},{"vi":"+ (2x² − 3x + 1)","en":"+ (2x² − 3x + 1)"},{"vi":"5x² + x − 4","en":"5x² + x − 4"}],"alt":{"vi":"Cách Hoa làm: lấy đa thức A, cộng với 2x² − 3x + 1, được 5x² + x − 4.","en":"What Hoa did: polynomial A, plus 2x² − 3x + 1, gives 5x² + x − 4."}}),
        q("m8-po-addsub-tt4", "m8-poly-ops", 0,
          {"vi":"Cặp đa thức P, Q nào trong bảng có tổng P + Q không còn x², nhưng hiệu P − Q vẫn có bậc 2?","en":"For which pair P, Q in the table does the sum P + Q have no x² term, while the difference P − Q still has degree 2?"},
          {"vi":"Cặp 3","en":"Pair 3"},
          [{"vi":"Cặp 1","en":"Pair 1","loi":{"vi":"Thử cộng hai hệ số của x² ở cặp này.","en":"Add the two coefficients of x² in this pair."}},
            {"vi":"Cặp 2","en":"Pair 2","loi":{"vi":"Hiệu của cặp này có bậc 2. Thử tính thêm tổng của nó.","en":"The difference has degree 2 here. Now work out the sum as well."}},
            {"vi":"Cặp 4","en":"Pair 4","loi":{"vi":"Tổng của cặp này không có x². Thử tính thêm hiệu của nó.","en":"The sum has no x² here. Now work out the difference as well."}}],
          {"vi":"Cặp 3 có tổng x + 3 và hiệu 4x² + x − 3. Cặp 1 có tổng chứa 4x², cặp 2 có tổng chứa x², còn cặp 4 có hiệu −x + 4 bậc 1.","en":"Pair 3 has sum x + 3 and difference 4x² + x − 3. The sum in pair 1 contains 4x², the sum in pair 2 contains x², and pair 4 has difference −x + 4 of degree 1."},
          {"loai":"bang","cot":[{"vi":"Cặp","en":"Pair"},{"vi":"P","en":"P"},{"vi":"Q","en":"Q"}],"hang":[[{"vi":"Cặp 1","en":"Pair 1"},{"vi":"2x² + x","en":"2x² + x"},{"vi":"2x² + 3","en":"2x² + 3"}],[{"vi":"Cặp 2","en":"Pair 2"},{"vi":"3x² + 1","en":"3x² + 1"},{"vi":"−2x² + x","en":"−2x² + x"}],[{"vi":"Cặp 3","en":"Pair 3"},{"vi":"2x² + x","en":"2x² + x"},{"vi":"−2x² + 3","en":"−2x² + 3"}],[{"vi":"Cặp 4","en":"Pair 4"},{"vi":"x + 5","en":"x + 5"},{"vi":"2x + 1","en":"2x + 1"}]],"alt":{"vi":"Bảng bốn cặp đa thức. Cặp 1: 2x² + x và 2x² + 3. Cặp 2: 3x² + 1 và −2x² + x. Cặp 3: 2x² + x và −2x² + 3. Cặp 4: x + 5 và 2x + 1.","en":"Table of four pairs. Pair 1: 2x² + x and 2x² + 3. Pair 2: 3x² + 1 and −2x² + x. Pair 3: 2x² + x and −2x² + 3. Pair 4: x + 5 and 2x + 1."}}),
        q("m8-po-mul-tt3", "m8-poly-ops", 3,
          {"vi":"Biết tích (x + 4)(x − c) sau khi thu gọn bằng x² − 2x − 24 với mọi số x. Số c bằng bao nhiêu?","en":"Expanding (x + 4)(x − c) gives x² − 2x − 24 for every number x. What is the number c?"},
          {"vi":"c = 6","en":"c = 6"},
          [{"vi":"c = −6","en":"c = −6","loi":{"vi":"Thử thay c = −6 và x = 1 vào (x + 4)(x − c) xem kết quả có bằng −25 không.","en":"Plug c = −6 and x = 1 into (x + 4)(x − c) to see if you get −25."}},
            {"vi":"c = 2","en":"c = 2","loi":{"vi":"Thử nhân (x + 4)(x − 2) rồi kiểm tra cả hệ số của x lẫn số tự do cuối cùng.","en":"Expand (x + 4)(x − 2) and check both the x coefficient and the constant term."}},
            {"vi":"c = 8","en":"c = 8","loi":{"vi":"Thử nhân 4 với −8 xem tích hai số tự do có bằng −24 không.","en":"Multiply 4 by −8 to see whether the constant product equals −24."}}],
          {"vi":"Khai triển (x + 4)(x − c) = x² + (4 − c)x − 4c. So với x² − 2x − 24, ta có −4c = −24 và 4 − c = −2, suy ra c = 6.","en":"Expanding gives x² + (4 − c)x − 4c. Matching x² − 2x − 24 yields −4c = −24 and 4 − c = −2, so c = 6."}),
        q("m8-po-mul-tt4", "m8-poly-ops", 1,
          {"vi":"Tích nào trong bảng khi khai triển có số hạng tự do bằng 12 và hệ số của x là số âm?","en":"Which product in the table, when expanded, has constant term 12 and a negative coefficient of x?"},
          {"vi":"Tích 4","en":"Product 4"},
          [{"vi":"Tích 1","en":"Product 1","loi":{"vi":"Số hạng tự do đã đúng. Thử tính thêm hệ số của x.","en":"The constant term is right. Now work out the coefficient of x."}},
            {"vi":"Tích 2","en":"Product 2","loi":{"vi":"Thử thay x = 0 vào tích này để tìm số hạng tự do.","en":"Put x = 0 into this product to find the constant term."}},
            {"vi":"Tích 3","en":"Product 3","loi":{"vi":"Hệ số của x là số âm rồi. Thử thay x = 0 để tìm số hạng tự do.","en":"The coefficient of x is negative. Put x = 0 to find the constant term."}}],
          {"vi":"(x − 3)(x − 4) = x² − 7x + 12 đạt cả hai. Tích 1 cho x² + 7x + 12, tích 2 cho x² + 4x − 12, tích 3 cho x² − 11x − 12.","en":"(x − 3)(x − 4) = x² − 7x + 12 meets both. Product 1 gives x² + 7x + 12, product 2 gives x² + 4x − 12 and product 3 gives x² − 11x − 12."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Tích","en":"Product"}],"hang":[[{"vi":"Tích 1","en":"Product 1"},{"vi":"(x + 3)(x + 4)","en":"(x + 3)(x + 4)"}],[{"vi":"Tích 2","en":"Product 2"},{"vi":"(x − 2)(x + 6)","en":"(x − 2)(x + 6)"}],[{"vi":"Tích 3","en":"Product 3"},{"vi":"(x − 12)(x + 1)","en":"(x − 12)(x + 1)"}],[{"vi":"Tích 4","en":"Product 4"},{"vi":"(x − 3)(x − 4)","en":"(x − 3)(x − 4)"}]],"alt":{"vi":"Bảng bốn tích. Tích 1: (x + 3)(x + 4). Tích 2: (x − 2)(x + 6). Tích 3: (x − 12)(x + 1). Tích 4: (x − 3)(x − 4).","en":"Table of four products. Product 1: (x + 3)(x + 4). Product 2: (x − 2)(x + 6). Product 3: (x − 12)(x + 1). Product 4: (x − 3)(x − 4)."}}),
        q("m8-po-div-tt3", "m8-poly-ops", 1,
          {"vi":"Chia đa thức M cho đơn thức 4x² (với x khác 0) được thương đúng bằng 3x − 2. Đa thức M là biểu thức nào?","en":"Dividing polynomial M by the monomial 4x² (with x non-zero) gives the exact quotient 3x − 2. What is polynomial M?"},
          {"vi":"12x³ − 8x²","en":"12x³ − 8x²"},
          [{"vi":"12x³ − 2","en":"12x³ − 2","loi":{"vi":"Thử chia từng hạng tử của 12x³ − 2 cho 4x² xem hạng tử −2 có chia hết cho 4x² không.","en":"Try dividing each term of 12x³ − 2 by 4x² to check whether −2 is divisible by 4x²."}},
            {"vi":"12x² − 8x²","en":"12x² − 8x²","loi":{"vi":"Thử nhân ngược 4x² với 3x và kiểm tra lại quy tắc cộng số mũ của biến x.","en":"Multiply 4x² by 3x and check the rule for adding exponents of x."}},
            {"vi":"7x³ − 6x²","en":"7x³ − 6x²","loi":{"vi":"Thử thay x = 1 vào 7x³ − 6x² rồi chia cho 4 xem có bằng 3 · 1 − 2 = 1 không.","en":"Plug x = 1 into 7x³ − 6x² and divide by 4 to see if you get 3 · 1 − 2 = 1."}}],
          {"vi":"Đa thức bị chia bằng thương nhân với đơn thức chia: M = 4x²(3x − 2) = 12x³ − 8x².","en":"The dividend equals the divisor times the quotient: M = 4x²(3x − 2) = 12x³ − 8x²."}),
        q("m8-po-div-tt4", "m8-poly-ops", 3,
          {"vi":"Trong bảng dưới đây (với x, y khác 0), đa thức nào vừa chia hết cho 3xy vừa cho thương là đa thức bậc 2?","en":"In the table below (with x and y non-zero), which polynomial is divisible by 3xy and gives a quotient of degree 2?"},
          {"vi":"Đa thức A","en":"Polynomial A"},
          [{"vi":"Đa thức B","en":"Polynomial B","loi":{"vi":"Kiểm tra xem hạng tử 3x có chứa biến y để chia hết cho 3xy hay không.","en":"Check whether the term 3x contains y so that it can be divided by 3xy."}},
            {"vi":"Đa thức C","en":"Polynomial C","loi":{"vi":"Thử chia đa thức này cho 3xy rồi kiểm tra xem thương 3x − 1 có bậc mấy.","en":"Divide this polynomial by 3xy and check the degree of the quotient 3x − 1."}},
            {"vi":"Đa thức D","en":"Polynomial D","loi":{"vi":"Thử chia 12x³y² cho 3xy rồi tính tổng số mũ của các biến trong thương đó.","en":"Divide 12x³y² by 3xy and find the sum of exponents in that quotient term."}}],
          {"vi":"Đa thức B không chia hết cho 3xy vì 3x thiếu biến y. Đa thức C cho thương 3x − 1 (bậc 1). Đa thức D cho thương 4x²y + 2 (bậc 3). Chỉ Đa thức A cho thương 2x² − 3y có bậc 2.","en":"Poly B is not divisible by 3xy as 3x lacks y. Poly C gives 3x − 1 (degree 1) and Poly D gives 4x²y + 2 (degree 3). Only Poly A gives 2x² − 3y of degree 2."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Đa thức","en":"Polynomial"}],"hang":[[{"vi":"Đa thức A","en":"Polynomial A"},"6x³y − 9xy²"],[{"vi":"Đa thức B","en":"Polynomial B"},"6x²y + 3x"],[{"vi":"Đa thức C","en":"Polynomial C"},"9x²y − 3xy"],[{"vi":"Đa thức D","en":"Polynomial D"},"12x³y² + 6xy"]],"alt":{"vi":"Bảng bốn đa thức: A là 6x³y − 9xy², B là 6x²y + 3x, C là 9x²y − 3xy, D là 12x³y² + 6xy.","en":"Table of four polynomials: A is 6x³y − 9xy², B is 6x²y + 3x, C is 9x²y − 3xy, D is 12x³y² + 6xy."}})
      ]
    },
    {
      id: "toan8-hb-nhan-tu-phan-thuc", title: {"vi":"Toán 8 · Hai bước: nhân tử và phân thức","en":"Maths 8 · Two steps: factors and algebraic fractions"}, goal: GOAL,
      levels: [
        lv("m8-cb-binom", "Lập phương của một tổng, một hiệu", "Cube of a sum and of a difference"),
        lv("m8-cb-sumdiff", "Tổng và hiệu hai lập phương", "Sum and difference of two cubes"),
        lv("m8-cb-apply", "Hằng đẳng thức lập phương và thể tích", "Cubic identities and volume"),
        lv("m8-fc-common", "Đặt nhân tử chung", "Taking out a common factor"),
        lv("m8-fc-group", "Nhóm hạng tử và dùng hằng đẳng thức", "Grouping terms and using identities"),
        lv("m8-fc-apply", "Dùng phân tích nhân tử để tìm x, tính nhanh", "Using factoring to find x and compute quickly"),
        lv("m8-fa-cond", "Điều kiện xác định của phân thức", "When a fraction is defined"),
        lv("m8-fa-equal", "Hai phân thức bằng nhau, tính chất cơ bản", "Equal fractions and the basic property"),
        lv("m8-fa-apply", "Rút gọn và tính giá trị phân thức", "Reducing and evaluating fractions")
      ],
      questions: [
        q("m8-cb-binom-tt3", "m8-cubes", 0,
          {"vi":"Biết khai triển (x − m)³ bằng x³ − 9x² + 27x − 27 với mọi số x. Số m bằng bao nhiêu?","en":"Expanding (x − m)³ gives x³ − 9x² + 27x − 27 for every number x. What is the number m?"},
          {"vi":"m = 3","en":"m = 3"},
          [{"vi":"m = −3","en":"m = −3","loi":{"vi":"Thử thay x = 4 và m = −3 vào (x − m)³ xem kết quả có bằng 4³ − 9·4² + 27·4 − 27 = 1 không.","en":"Plug x = 4 and m = −3 into (x − m)³ to see if it equals 4³ − 9·4² + 27·4 − 27 = 1."}},
            {"vi":"m = 9","en":"m = 9","loi":{"vi":"Thử thay x = 0 và m = 9 vào hai vế rồi so sánh.","en":"Put x = 0 and m = 9 into both sides and compare."}},
            {"vi":"m = 27","en":"m = 27","loi":{"vi":"Thử thay x = 0 và m = 27 vào hai vế rồi so sánh.","en":"Put x = 0 and m = 27 into both sides and compare."}}],
          {"vi":"Ta có (x − m)³ = x³ − 3mx² + 3m²x − m³. So với x³ − 9x² + 27x − 27, ta cần m³ = 27 và 3m = 9, nên m = 3.","en":"Since (x − m)³ = x³ − 3mx² + 3m²x − m³, matching gives m³ = 27 and 3m = 9, so m = 3."}),
        q("m8-cb-binom-tt4", "m8-cubes", 2,
          {"vi":"Kiên khai triển (x − 4)³ theo dãy ba bước bên dưới nhưng ra kết quả sai. Kiên đã làm sai ở bước nào?","en":"Kien expands (x − 4)³ using the three steps below and gets the wrong result. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Kiểm tra lại xem trong (x − 4)³, đặt a = x và b = 4 đã đúng với mẫu lập phương của một hiệu chưa.","en":"Check whether setting a = x and b = 4 matches the cube of a difference (a − b)³."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử thay x = 5 vào (x − 4)³ và vào biểu thức ở ô giữa xem hai giá trị có cùng bằng 1 không.","en":"Substitute x = 5 into (x − 4)³ and into the middle box to see if both equal 1."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử thay x = 5 vào (x − 4)³ và vào kết quả cuối cùng xem hai số có bằng nhau không.","en":"Plug x = 5 into (x − 4)³ and into the final expression to check if both give the same number."}}],
          {"vi":"Hai bước đầu đúng, nhưng ở bước 3, 3 · 4² = 3 · 16 = 48 chứ không phải 24. Kết quả đúng là x³ − 12x² + 48x − 64.","en":"The first two steps are right, but in Step 3, 3 · 4² = 3 · 16 = 48 rather than 24. The right answer is x³ − 12x² + 48x − 64."},
          {"loai":"day","o":[{"vi":"Đặt a=x, b=4","en":"Set a=x, b=4"},{"vi":"x³ − 3·x²·4 + 3·x·4² − 4³","en":"x³ − 3·x²·4 + 3·x·4² − 4³"},{"vi":"x³ − 12x² + 24x − 64","en":"x³ − 12x² + 24x − 64"}],"alt":{"vi":"Ba bước khai triển (x − 4)³: dùng (a − b)³ với a = x, b = 4; viết x³ − 3 · x² · 4 + 3 · x · 4² − 4³; thu gọn x³ − 12x² + 24x − 64.","en":"Three steps expanding (x − 4)³: use (a − b)³ with a = x, b = 4; write x³ − 3 · x² · 4 + 3 · x · 4² − 4³; simplify to x³ − 12x² + 24x − 64."}}),
        q("m8-cb-sumdiff-tt3", "m8-cubes", 2,
          {"vi":"Biết đẳng thức x³ − k = (x − 5)(x² + 5x + 25) đúng với mọi số x. Giá trị của số k bằng bao nhiêu?","en":"The identity x³ − k = (x − 5)(x² + 5x + 25) holds for every number x. What is the value of k?"},
          {"vi":"125","en":"125"},
          [{"vi":"25","en":"25","loi":{"vi":"Thử thay x = 6 vào vế phải (6 − 5)(36 + 30 + 25) rồi so sánh với 6³ − 25.","en":"Evaluate the right side at x = 6 and compare with 6³ − 25."}},
            {"vi":"15","en":"15","loi":{"vi":"Thử thay x = 0 vào hai vế rồi so sánh.","en":"Put x = 0 into both sides and compare."}},
            {"vi":"−125","en":"−125","loi":{"vi":"Thử thay x = 5 cùng giá trị k này vào hai vế xem vế trái có bằng 0 như vế phải không.","en":"Substitute x = 5 with this k into both sides to check whether the left side equals 0."}}],
          {"vi":"Theo hiệu hai lập phương, (x − 5)(x² + 5x + 25) = x³ − 5³ = x³ − 125, nên k = 125.","en":"By the difference of cubes, (x − 5)(x² + 5x + 25) = x³ − 5³ = x³ − 125, so k = 125."}),
        q("m8-cb-sumdiff-tt4", "m8-cubes", 0,
          {"vi":"Từ bảng, Chi nói: với mọi số tự nhiên n lớn hơn 1, số n³ + 1 luôn chia hết cho n + 1. Chi nói đúng hay sai?","en":"From the table, Chi says: for every natural number n greater than 1, n³ + 1 is always divisible by n + 1. Is Chi right or wrong?"},
          {"vi":"Đúng, vì n³ + 1 = (n + 1)(n² − n + 1)","en":"Right, because n³ + 1 = (n + 1)(n² − n + 1)"},
          [{"vi":"Đúng, vì n³ + 1 = (n + 1)³","en":"Right, because n³ + 1 = (n + 1)³","loi":{"vi":"Thử thay n = 2 vào n³ + 1 và vào (n + 1)³ xem có bằng nhau không.","en":"Put n = 2 into n³ + 1 and into (n + 1)³. Are they equal?"}},
            {"vi":"Sai, vì n³ + 1 không viết được thành tích","en":"Wrong, because n³ + 1 cannot be written as a product","loi":{"vi":"Thử viết số 1 dưới dạng lập phương rồi nhìn lại tổng.","en":"Write 1 as a cube, then look at the sum again."}},
            {"vi":"Sai, vì điều đó chỉ đúng khi n là số lẻ","en":"Wrong, because it is true only for odd n","loi":{"vi":"Thử với n = 2 và n = 4 xem phép chia có dư không.","en":"Try n = 2 and n = 4. Is there a remainder?"}}],
          {"vi":"Tổng hai lập phương: n³ + 1³ = (n + 1)(n² − n + 1), nên n³ + 1 chia hết cho n + 1. Ví dụ n = 4: 65 : 5 = 13. Chi nói đúng.","en":"Sum of two cubes: n³ + 1³ = (n + 1)(n² − n + 1), so n³ + 1 is divisible by n + 1. For n = 4: 65 : 5 = 13. Chi is right."},
          {"loai":"bang","cot":[{"vi":"n","en":"n"},{"vi":"n + 1","en":"n + 1"},{"vi":"n³ + 1","en":"n³ + 1"}],"hang":[[{"vi":"2","en":"2"},{"vi":"3","en":"3"},{"vi":"9","en":"9"}],[{"vi":"3","en":"3"},{"vi":"4","en":"4"},{"vi":"28","en":"28"}],[{"vi":"4","en":"4"},{"vi":"5","en":"5"},{"vi":"65","en":"65"}]],"alt":{"vi":"Bảng: n = 2 thì n + 1 = 3, n³ + 1 = 9; n = 3 thì 4 và 28; n = 4 thì 5 và 65.","en":"Table: n = 2 gives n + 1 = 3 and n³ + 1 = 9; n = 3 gives 4 and 28; n = 4 gives 5 and 65."}}),
        q("m8-cb-apply-tt3", "m8-cubes", 3,
          {"vi":"Một bể cá hình lập phương có kích thước như hình. Người ta muốn làm một bể lập phương mới lớn hơn sao cho thể tích tăng thêm đúng 91 dm³. Cạnh bể mới dài thêm bao nhiêu đề-xi-mét?","en":"A cubic fish tank has the dimensions shown. A larger cubic tank is built so its volume increases by exactly 91 dm³. By how many decimetres is each edge increased?"},
          {"vi":"1 dm","en":"1 dm"},
          [{"vi":"6 dm","en":"6 dm","loi":{"vi":"6 dm là toàn bộ độ dài cạnh bể mới; đề bài hỏi cạnh bể mới dài thêm bao nhiêu so với cạnh cũ.","en":"6 dm is the full edge of the new tank; the question asks how much longer the edge became."}},
            {"vi":"2 dm","en":"2 dm","loi":{"vi":"Thử tính 7³ − 5³ xem phần thể tích tăng thêm có khớp với đề bài hay lớn hơn nhiều.","en":"Calculate 7³ − 5³ to check whether the added volume matches the problem or is much bigger."}},
            {"vi":"3 dm","en":"3 dm","loi":{"vi":"Nếu tăng thêm 3 dm thì cạnh mới là 8 dm; thử tính 8³ − 5³ rồi đối chiếu với đề.","en":"Adding 3 dm makes the new edge 8 dm; check 8³ − 5³ against the problem."}}],
          {"vi":"Thể tích bể cũ là 5³ = 125 dm³. Thể tích bể mới là 125 + 91 = 216 dm³ = 6³. Cạnh bể mới dài 6 dm, tăng thêm 6 − 5 = 1 dm.","en":"The old volume is 5³ = 125 dm³, so the new volume is 125 + 91 = 216 dm³ = 6³. Each edge grows by 6 − 5 = 1 dm."},
          {"loai":"hop","dai":5,"rong":5,"cao":5,"donVi":{"vi":"dm","en":"dm"},"alt":{"vi":"Hình lập phương có chiều dài 5 dm, chiều rộng 5 dm và chiều cao 5 dm.","en":"A cube measuring 5 dm long, 5 dm wide and 5 dm high."}}),
        q("m8-cb-apply-tt4", "m8-cubes", 1,
          {"vi":"Dũng nói: nếu tăng gấp đôi độ dài mỗi cạnh của một khối rubik hình lập phương thì thể tích của khối rubik đó cũng tăng gấp đôi. Dũng nói đúng hay sai?","en":"Dung says that doubling every edge of a cubic puzzle doubles its volume. Is Dung right or wrong?"},
          {"vi":"Sai, vì (2a)³ = 8a³ nên thể tích tăng gấp 8 lần","en":"Wrong, because (2a)³ = 8a³, so the volume increases 8 times"},
          [{"vi":"Đúng, vì độ dài cạnh gấp đôi thì mọi kích thước đều gấp đôi","en":"Right, because doubling the edge doubles everything about the cube","loi":{"vi":"Thử lấy cạnh cũ a = 2 cm rồi tính thể tích cũ 2³ và thể tích mới 4³ để so sánh.","en":"Take an old edge a = 2 cm and compare the old volume 2³ with the new volume 4³."}},
            {"vi":"Sai, vì thể tích chỉ tăng gấp 4 lần giống như diện tích mặt đáy","en":"Wrong, because the volume increases 4 times, just like the base area","loi":{"vi":"Diện tích nhân hai chiều nên gấp 4, còn thể tích hình lập phương nhân mấy chiều?","en":"Area multiplies two dimensions to grow 4 times; how many dimensions does volume multiply?"}},
            {"vi":"Sai, vì thể tích tăng gấp 6 lần do khối lập phương có 6 mặt","en":"Wrong, because the volume increases 6 times as a cube has 6 faces","loi":{"vi":"Thử tính tỉ số 4³ : 2³ xem kết quả bằng 6 hay bằng bao nhiêu.","en":"Calculate the ratio 4³ : 2³ to see whether it equals 6 or another number."}}],
          {"vi":"Khối cũ cạnh a có thể tích a³. Khi cạnh gấp đôi thành 2a, thể tích mới là (2a)³ = 8a³, gấp 8 lần thể tích cũ. Dũng nói sai.","en":"An edge of 2a gives volume (2a)³ = 8a³, which is 8 times the original volume a³, so Dung is wrong."}),
        q("m8-fc-common-tt3", "m8-factoring", 1,
          {"vi":"Biết đa thức 18x³y − 12x²y² phân tích thành tích M(3x − 2y) với mọi x, y. Đơn thức M là gì?","en":"The polynomial 18x³y − 12x²y² factors as M(3x − 2y) for all x and y. What is the monomial M?"},
          {"vi":"6x²y","en":"6x²y"},
          [{"vi":"6xy","en":"6xy","loi":{"vi":"Thử nhân ngược 6xy với (3x − 2y) rồi so sánh số mũ của biến x với 18x³y.","en":"Multiply 6xy by (3x − 2y) and compare the exponent of x with 18x³y."}},
            {"vi":"3x²y","en":"3x²y","loi":{"vi":"Thử thay x = 2, y = 1 vào 3x²y(3x − 2y) rồi so sánh với giá trị 96 của đa thức ban đầu.","en":"Plug x = 2, y = 1 into 3x²y(3x − 2y) and compare with 96 from the original polynomial."}},
            {"vi":"6x²y²","en":"6x²y²","loi":{"vi":"Thử nhân đơn thức này với 3x xem số mũ của y có khớp với hạng tử 18x³y không.","en":"Multiply this monomial by 3x to see whether the exponent of y matches 18x³y."}}],
          {"vi":"Lấy hạng tử đầu 18x³y chia cho 3x được 6x²y. Kiểm tra: 6x²y(3x − 2y) = 18x³y − 12x²y², khớp hoàn toàn.","en":"Dividing 18x³y by 3x gives 6x²y. Checking: 6x²y(3x − 2y) = 18x³y − 12x²y²."}),
        q("m8-fc-common-tt4", "m8-factoring", 3,
          {"vi":"Nga nói: lấy một số tự nhiên bất kì cộng với bình phương của nó thì luôn được số chẵn. Nga nói đúng hay sai?","en":"Nga says: add any natural number to its square and the result is always even. Is Nga right or wrong?"},
          {"vi":"Đúng, vì n² + n = n(n + 1) là tích hai số liên tiếp","en":"Right, because n² + n = n(n + 1), a product of consecutive numbers"},
          [{"vi":"Đúng, vì bình phương của số nào cũng là số chẵn","en":"Right, because the square of any number is even","loi":{"vi":"Thử tính 3² rồi xem số đó chẵn hay lẻ.","en":"Work out 3². Is it even or odd?"}},
            {"vi":"Sai, vì khi n là số lẻ thì tổng cũng là số lẻ","en":"Wrong, because when n is odd the sum is odd too","loi":{"vi":"Thử với n = 3 và n = 5.","en":"Try n = 3 and n = 5."}},
            {"vi":"Đúng, vì n² + n gộp lại được 2n²","en":"Right, because n² + n adds up to 2n²","loi":{"vi":"Thử thay n = 3 vào n² + n và vào 2n² rồi so sánh.","en":"Put n = 3 into n² + n and into 2n², then compare."}}],
          {"vi":"Đặt n làm nhân tử chung: n² + n = n(n + 1). Trong hai số tự nhiên liên tiếp luôn có một số chẵn nên tích là số chẵn. Nga nói đúng.","en":"Take out the common factor n: n² + n = n(n + 1). One of two consecutive natural numbers is always even, so the product is even. Nga is right."}),
        q("m8-fc-group-tt3", "m8-factoring", 0,
          {"vi":"Thay dấu ? bằng số nào thì đa thức 2x² − 6x + 5x + ? nhóm được thành tích có thừa số x − 3?","en":"Which number replaces ? so that 2x² − 6x + 5x + ? can be grouped into a product with factor x − 3?"},
          {"vi":"−15","en":"−15"},
          [{"vi":"15","en":"15","loi":{"vi":"Thử thay x = 3 vào 2x² − 6x + 5x + 15 xem giá trị có bằng 0 không.","en":"Substitute x = 3 into 2x² − 6x + 5x + 15 to check whether the value equals 0."}},
            {"vi":"−3","en":"−3","loi":{"vi":"Thử đặt 5 làm nhân tử chung của 5x − 3 xem trong ngoặc còn gì.","en":"Take 5 out of 5x − 3 and see what is left in the brackets."}},
            {"vi":"−5","en":"−5","loi":{"vi":"Thử đặt 5 làm nhân tử chung của 5x − 5 xem trong ngoặc còn x − 3 hay x − 1.","en":"Factor 5 out of 5x − 5 to see whether the bracket leaves x − 3 or x − 1."}}],
          {"vi":"Cặp đầu rút được 2x(x − 3). Để cặp sau cũng có (x − 3) thì cặp sau phải là 5(x − 3) = 5x − 15, nên dấu ? là −15.","en":"The first pair gives 2x(x − 3). To match (x − 3), the second pair must be 5(x − 3) = 5x − 15, so ? is −15."}),
        q("m8-fc-group-tt4", "m8-factoring", 2,
          {"vi":"Hà nói: đa thức x² + 9 phân tích được thành (x + 3)² vì 9 = 3². Hà nói đúng hay sai?","en":"Ha says that x² + 9 factors into (x + 3)² because 9 = 3². Is Ha right or wrong?"},
          {"vi":"Sai, vì (x + 3)² khai triển ra x² + 6x + 9 khác đề","en":"Wrong, because (x + 3)² expands to x² + 6x + 9, not x² + 9"},
          [{"vi":"Đúng, vì bình phương của một tổng bằng tổng hai bình phương","en":"Right, because the square of a sum equals the sum of two squares","loi":{"vi":"Thử thay x = 1 vào x² + 9 và vào (x + 3)² xem hai kết quả có bằng nhau không.","en":"Substitute x = 1 into x² + 9 and into (x + 3)² to check if both give the same number."}},
            {"vi":"Sai, vì x² + 9 phải phân tích thành (x − 3)(x + 3)","en":"Wrong, because x² + 9 factors into (x − 3)(x + 3)","loi":{"vi":"Thử thay x = 3 vào x² + 9 và vào (x − 3)(x + 3) để so sánh hai kết quả.","en":"Test x = 3 in x² + 9 and in (x − 3)(x + 3) to compare their values."}},
            {"vi":"Đúng, vì khi x = 0 thì cả hai biểu thức đều bằng 9","en":"Right, because when x = 0 both expressions equal 9","loi":{"vi":"Hai đa thức bằng nhau phải cho cùng giá trị với mọi x; thử kiểm tra thêm tại x = 2.","en":"Equal polynomials must match for every x; try testing x = 2 as well."}}],
          {"vi":"Khai triển (x + 3)² = x² + 6x + 9, dư thêm hạng tử 6x so với x² + 9. Thử x = 1: 10 khác 16. Hà nói sai.","en":"Expanding gives (x + 3)² = x² + 6x + 9, which has an extra 6x term. At x = 1, 10 ≠ 16, so Ha is wrong."}),
        q("m8-fc-apply-tt3", "m8-factoring", 2,
          {"vi":"Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng 6 m. Nếu vườn rộng thêm 9 m² thì diện tích vừa bằng một hình vuông cạnh 11 m. Chiều rộng của vườn là bao nhiêu mét?","en":"A rectangular garden is 6 m longer than it is wide. If its area were 9 m² larger, it would equal the area of a square of side 11 m. How wide is the garden, in metres?"},
          {"vi":"8 m","en":"8 m"},
          [{"vi":"11 m","en":"11 m","loi":{"vi":"Đây là cạnh hình vuông. Thử tính diện tích vườn nếu chiều rộng là 11 m.","en":"This is the side of the square. Find the garden’s area if it were 11 m wide."}},
            {"vi":"14 m","en":"14 m","loi":{"vi":"Thử xem số này là chiều rộng hay chiều dài của vườn.","en":"Is this the width or the length of the garden?"}},
            {"vi":"5 m","en":"5 m","loi":{"vi":"Cách này lấy 11 trừ 6. Thử tính diện tích vườn rộng 5 m rồi thêm 9 m².","en":"This subtracts 6 from 11. Find the area of a garden 5 m wide, then add 9 m²."}}],
          {"vi":"Gọi chiều rộng là x: x(x + 6) + 9 = x² + 6x + 9 = (x + 3)². Vì (x + 3)² = 11² và x dương nên x + 3 = 11, x = 8.","en":"Let the width be x: x(x + 6) + 9 = x² + 6x + 9 = (x + 3)². Since (x + 3)² = 11² and x is positive, x + 3 = 11 and x = 8."}),
        q("m8-fc-apply-tt4", "m8-factoring", 0,
          {"vi":"Minh giải phương trình x² − 7x = 0 và kết luận phương trình có đúng hai nghiệm là x = 0 và x = 7. Minh kết luận đúng hay sai?","en":"Minh solves x² − 7x = 0 and concludes it has exactly two solutions, x = 0 and x = 7. Is Minh right or wrong?"},
          {"vi":"Đúng, vì x(x − 7) = 0 chỉ cho x = 0 hoặc x = 7","en":"Right, because x(x − 7) = 0 gives only x = 0 or x = 7"},
          [{"vi":"Sai, vì chia hai vế cho x chỉ còn đúng một nghiệm là x = 7","en":"Wrong, because dividing both sides by x leaves only x = 7","loi":{"vi":"Thử thay x = 0 trực tiếp vào vế trái x² − 7x xem có thoả mãn bằng 0 không.","en":"Substitute x = 0 directly into x² − 7x to check whether it satisfies the equation."}},
            {"vi":"Sai, vì phương trình có hai nghiệm là x = 0 và x = −7","en":"Wrong, because the two solutions are x = 0 and x = −7","loi":{"vi":"Thử thay x = −7 vào x² − 7x xem kết quả có bằng 0 hay bằng 98.","en":"Substitute x = −7 into x² − 7x to check whether you get 0 or 98."}},
            {"vi":"Sai, vì còn thiếu nghiệm x = 1 khi đặt nhân tử chung x","en":"Wrong, because x = 1 is missing after factoring out x","loi":{"vi":"Thử thay x = 1 vào x² − 7x xem có bằng 0 không.","en":"Substitute x = 1 into x² − 7x to see if it equals 0."}}],
          {"vi":"Đặt nhân tử chung: x² − 7x = x(x − 7) = 0. Một tích bằng 0 khi x = 0 hoặc x − 7 = 0 (tức x = 7). Minh kết luận đúng.","en":"Factoring gives x(x − 7) = 0, which holds only when x = 0 or x = 7. Minh is right."}),
        q("m8-fa-cond-tt3", "m8-fractions-alg", 3,
          {"vi":"Phân thức 5/(2x − a) xác định với mọi x, trừ x = 3. Số a bằng bao nhiêu?","en":"The algebraic fraction 5/(2x − a) is defined for every x except x = 3. What is a?"},
          {"vi":"a = 6","en":"a = 6"},
          [{"vi":"a = 3","en":"a = 3","loi":{"vi":"Thử thay a = 3 và x = 3 vào mẫu xem mẫu có bằng 0 không.","en":"Put a = 3 and x = 3 into the denominator. Is it 0?"}},
            {"vi":"a = −6","en":"a = −6","loi":{"vi":"Thử thay a = −6 và x = 3 vào mẫu, chú ý hai dấu trừ liền nhau.","en":"Put a = −6 and x = 3 into the denominator. Watch the two minus signs."}},
            {"vi":"a = 5","en":"a = 5","loi":{"vi":"Thử hỏi: phân thức mất nghĩa là do tử hay do mẫu?","en":"Is a fraction undefined because of its numerator or its denominator?"}}],
          {"vi":"Phân thức không xác định khi mẫu bằng 0. Tại x = 3: 2 · 3 − a = 0 nên a = 6.","en":"An algebraic fraction is undefined when its denominator is 0. At x = 3: 2 · 3 − a = 0, so a = 6."}),
        q("m8-fa-cond-tt4", "m8-fractions-alg", 1,
          {"vi":"Phân thức nào trong bảng vừa xác định tại x = 2 vừa không xác định tại x = −3?","en":"Which algebraic fraction in the table is defined at x = 2 and undefined at x = −3?"},
          {"vi":"Phân thức R","en":"Fraction R"},
          [{"vi":"Phân thức P","en":"Fraction P","loi":{"vi":"Thử thay x = 2 vào mẫu thức của P xem phân thức này có xác định tại x = 2 không.","en":"Substitute x = 2 into P's denominator to check whether P is defined at x = 2."}},
            {"vi":"Phân thức Q","en":"Fraction Q","loi":{"vi":"Thử thay x = −3 vào mẫu x − 3 xem kết quả có bằng 0 hay bằng −6.","en":"Substitute x = −3 into x − 3 to check whether it gives 0 or −6."}},
            {"vi":"Phân thức S","en":"Fraction S","loi":{"vi":"Thử thay x = −3 vào mẫu x² + 9 xem tổng hai số dương có thể bằng 0 không.","en":"Plug x = −3 into x² + 9 to see whether it can ever equal 0."}}],
          {"vi":"Với R = (x − 2)/(x + 3), tại x = 2 mẫu bằng 5 khác 0 nên xác định (tử bằng 0 vẫn xác định); tại x = −3 mẫu bằng 0 nên không xác định.","en":"For R = (x − 2)/(x + 3), at x = 2 the denominator is 5 (defined, even though numerator is 0); at x = −3 the denominator is 0 (undefined)."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Phân thức","en":"Fraction"}],"hang":[["P","1/(x − 2)"],["Q","4/(x − 3)"],["R","(x − 2)/(x + 3)"],["S","5/(x² + 9)"]],"alt":{"vi":"Bảng bốn phân thức: P là 1/(x − 2), Q là 4/(x − 3), R là (x − 2)/(x + 3), S là 5/(x² + 9).","en":"Table of four fractions: P is 1/(x − 2), Q is 4/(x − 3), R is (x − 2)/(x + 3), S is 5/(x² + 9)."}}),
        q("m8-fa-equal-tt3", "m8-fractions-alg", 1,
          {"vi":"Với x khác 3 và x khác −3, biết hai phân thức (x − 3)/(x + 3) và (x² − 9)/M bằng nhau. Đa thức M là biểu thức nào?","en":"For x ≠ 3 and x ≠ −3, the fractions (x − 3)/(x + 3) and (x² − 9)/M are equal. What is the polynomial M?"},
          {"vi":"x² + 6x + 9","en":"x² + 6x + 9"},
          [{"vi":"x² + 9","en":"x² + 9","loi":{"vi":"Thử thay x = 5 vào (x − 3)/(x + 3) và vào (x² − 9)/(x² + 9) xem hai phân số có bằng nhau không.","en":"Substitute x = 5 into (x − 3)/(x + 3) and (x² − 9)/(x² + 9) to see if both fractions match."}},
            {"vi":"x² − 6x + 9","en":"x² − 6x + 9","loi":{"vi":"Thử thay x = 5 vào (x² − 9)/(x² − 6x + 9) xem kết quả có bằng 1/4 như vế trái không.","en":"Test x = 5 in (x² − 9)/(x² − 6x + 9) to see if it matches 1/4 from the left side."}},
            {"vi":"x² − 9","en":"x² − 9","loi":{"vi":"Nếu M = x² − 9 thì vế phải luôn bằng 1, còn vế trái tại x = 5 có bằng 1 không?","en":"If M = x² − 9 the right side is always 1; does the left side equal 1 at x = 5?"}}],
          {"vi":"Vì x² − 9 = (x − 3)(x + 3), ta đã nhân tử của vế trái với (x + 3). Nhân mẫu với (x + 3) được M = (x + 3)² = x² + 6x + 9.","en":"Since x² − 9 = (x − 3)(x + 3), the numerator was multiplied by (x + 3), so M = (x + 3)² = x² + 6x + 9."}),
        q("m8-fa-equal-tt4", "m8-fractions-alg", 3,
          {"vi":"Bảng ghi bốn cặp phân thức (với các mẫu đều khác 0). Cặp nào là hai phân thức bằng nhau?","en":"The table lists four pairs of algebraic fractions (all denominators non-zero). Which pair is equal?"},
          {"vi":"Cặp 3","en":"Pair 3"},
          [{"vi":"Cặp 1","en":"Pair 1","loi":{"vi":"Thử thay x = 2 vào cả hai phân thức này xem 2/3 có bằng 4/5 không.","en":"Substitute x = 2 into both fractions to see if 2/3 equals 4/5."}},
            {"vi":"Cặp 2","en":"Pair 2","loi":{"vi":"Thử thay x = 2 vào (x + 2)/2 và vào x + 1 để so sánh hai giá trị.","en":"Plug x = 2 into (x + 2)/2 and into x + 1 to compare both values."}},
            {"vi":"Cặp 4","en":"Pair 4","loi":{"vi":"Thử thay x = 2 vào cả hai phân thức này xem 1/2 có bằng 0 không.","en":"Substitute x = 2 into both fractions to check whether 1/2 equals 0."}}],
          {"vi":"Nhân cả tử và mẫu của 2/(x − 3) với −1 ta được −2/(3 − x). Kiểm tra tích chéo: 2(3 − x) = −2(x − 3) = 6 − 2x. Cặp 3 bằng nhau.","en":"Multiplying numerator and denominator of 2/(x − 3) by −1 gives −2/(3 − x), with equal cross-products 6 − 2x. Pair 3 is equal."},
          {"loai":"bang","cot":[{"vi":"Cặp","en":"Pair"},{"vi":"Thứ 1","en":"First"},{"vi":"Thứ 2","en":"Second"}],"hang":[[{"vi":"Cặp 1","en":"Pair 1"},"x/(x + 1)","x²/(x² + 1)"],[{"vi":"Cặp 2","en":"Pair 2"},"(x + 2)/2","x + 1"],[{"vi":"Cặp 3","en":"Pair 3"},"2/(x − 3)","−2/(3 − x)"],[{"vi":"Cặp 4","en":"Pair 4"},"(x − 1)/x","(x − 2)/(x − 1)"]],"alt":{"vi":"Bảng bốn cặp phân thức: Cặp 1 x/(x + 1) và x²/(x² + 1); Cặp 2 (x + 2)/2 và x + 1; Cặp 3 2/(x − 3) và −2/(3 − x); Cặp 4 (x − 1)/x và (x − 2)/(x − 1).","en":"Table of four pairs: Pair 1 x/(x + 1) and x²/(x² + 1); Pair 2 (x + 2)/2 and x + 1; Pair 3 2/(x − 3) and −2/(3 − x); Pair 4 (x − 1)/x and (x − 2)/(x − 1)."}}),
        q("m8-fa-apply-tt3", "m8-fractions-alg", 0,
          {"vi":"Khi rút gọn phân thức (3x² − 12)/M (với x khác −2), ta được đa thức x − 2. Biết M là đa thức bậc 1, đa thức M là gì?","en":"Simplifying the fraction (3x² − 12)/M (with x ≠ −2) gives x − 2. Knowing M is a degree-1 polynomial, what is M?"},
          {"vi":"3x + 6","en":"3x + 6"},
          [{"vi":"x + 2","en":"x + 2","loi":{"vi":"Thử thay x = 4 vào (3x² − 12)/(x + 2) xem kết quả có bằng 4 − 2 = 2 không.","en":"Substitute x = 4 into (3x² − 12)/(x + 2) to see if you get 4 − 2 = 2."}},
            {"vi":"3x − 6","en":"3x − 6","loi":{"vi":"Thử thay x = 4 vào (3x² − 12)/(3x − 6) xem kết quả là 2 hay 6.","en":"Substitute x = 4 into (3x² − 12)/(3x − 6) to see whether it gives 2 or 6."}},
            {"vi":"3x + 2","en":"3x + 2","loi":{"vi":"Thử nhân ngược (3x + 2) với (x − 2) xem có ra đúng 3x² − 12 không.","en":"Multiply (3x + 2) by (x − 2) to check whether you recover 3x² − 12."}}],
          {"vi":"Phân tích tử thức: 3x² − 12 = 3(x² − 4) = 3(x − 2)(x + 2). Để rút gọn còn x − 2, mẫu M phải bằng 3(x + 2) = 3x + 6.","en":"Factor the numerator: 3x² − 12 = 3(x − 2)(x + 2). To simplify to x − 2, M must be 3(x + 2) = 3x + 6."}),
        q("m8-fa-apply-tt4", "m8-fractions-alg", 2,
          {"vi":"Với x khác −4, Mai rút gọn phân thức (x² − 16)/(2x + 8) theo dãy ba bước bên dưới. Mai đã làm sai ở bước nào?","en":"For x ≠ −4, Mai simplifies (x² − 16)/(2x + 8) using the three steps below. Which step is wrong?"},
          {"vi":"Không sai bước nào","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử thay x = 6 vào x² − 16 và vào (x − 4)(x + 4) xem hai kết quả có bằng nhau không.","en":"Substitute x = 6 into x² − 16 and into (x − 4)(x + 4) to check if both match."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử nhân ngược 2(x + 4) xem có trả về đúng 2x + 8 không.","en":"Expand 2(x + 4) to verify whether it returns 2x + 8."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử thay x = 6 vào phân thức ban đầu và vào (x − 4)/2 xem cả hai có cùng bằng 1 không.","en":"Plug x = 6 into the original fraction and into (x − 4)/2 to see if both equal 1."}}],
          {"vi":"Cả ba bước đều đúng: phân tích đúng tử và mẫu thành tích, rồi chia cả tử lẫn mẫu cho nhân tử chung (x + 4) (khác 0 vì x khác −4) để được (x − 4)/2.","en":"All three steps are correct: both numerator and denominator are factored properly, and dividing by the common factor (x + 4) gives (x − 4)/2."},
          {"loai":"day","o":[{"vi":"Tử: (x−4)(x+4)","en":"Top: (x−4)(x+4)"},{"vi":"Mẫu: 2(x+4)","en":"Bottom: 2(x+4)"},{"vi":"Rút gọn còn (x−4)/2","en":"Cancel to (x−4)/2"}],"alt":{"vi":"Ba bước rút gọn (x² − 16)/(2x + 8): tử thành (x − 4)(x + 4), mẫu thành 2(x + 4), rút gọn (x + 4) còn (x − 4)/2.","en":"Three steps simplifying (x² − 16)/(2x + 8): numerator (x − 4)(x + 4), denominator 2(x + 4), cancel (x + 4) to get (x − 4)/2."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);
