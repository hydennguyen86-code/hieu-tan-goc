/* Bộ luyện Toán 8 trong đời thực, phần 1: 18 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m8-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan8-ung-dung.test.js.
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng toán vào việc thật hằng ngày.', en: 'Two questions per skill: using maths in everyday life.' };

  KL.toan8UngDung1Drills = [
    {
      id: "toan8-ud-da-thuc", title: {"vi":"Toán 8 · Đa thức và hằng đẳng thức trong đời thực","en":"Maths 8 · Polynomials and identities in real life"}, goal: GOAL,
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
        q("m8-pl-terms-tt1", "m8-polynomials", 1,
          {"vi":"Bảng ghi số tiền mua vở và bút (nghìn đồng) của hai lớp 8A, 8B theo giá vở x và giá bút y. Đa thức thu gọn nào biểu thị tổng tiền cả hai lớp?","en":"The table lists notebook and pen costs (thousand VND) for classes 8A and 8B with prices x and y. Which simplified polynomial gives the combined total?"},
          {"vi":"9x + 10y","en":"9x + 10y"},
          [{"vi":"19xy","en":"19xy","loi":{"vi":"Hai đơn thức chứa x và chứa y không đồng dạng nên không gộp chung thành xy; thử x = 10, y = 5.","en":"Terms in x and y are unlike and cannot combine into xy; test x = 10, y = 5."}},
            {"vi":"9x² + 10y²","en":"9x² + 10y²","loi":{"vi":"Khi cộng các đơn thức đồng dạng, chỉ cộng hệ số và giữ nguyên phần biến.","en":"When adding like terms, add the coefficients and keep the variable part unchanged."}},
            {"vi":"11x + 8y","en":"11x + 8y","loi":{"vi":"Hãy cộng đúng các hạng tử cùng loại vở với vở và bút với bút theo từng cột.","en":"Add matching items column by column: notebooks with notebooks and pens with pens."}}],
          {"vi":"Tổng tiền là (5x + 6y) + (4x + 4y) = (5x + 4x) + (6y + 4y) = 9x + 10y. Thử x = 10, y = 5: 80 + 60 = 140 = 90 + 50.","en":"Total cost is (5x + 6y) + (4x + 4y) = 9x + 10y. Testing x = 10, y = 5 gives 80 + 60 = 140 = 90 + 50."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Vở","en":"Notebooks"},{"vi":"Bút","en":"Pens"}],"hang":[[{"vi":"8A","en":"8A"},{"vi":"5x","en":"5x"},{"vi":"6y","en":"6y"}],[{"vi":"8B","en":"8B"},{"vi":"4x","en":"4x"},{"vi":"4y","en":"4y"}]],"alt":{"vi":"Bảng tiền mua đồ dùng: Lớp 8A vở 5x bút 6y, Lớp 8B vở 4x bút 4y","en":"Supply cost table: Class 8A notebooks 5x pens 6y, Class 8B notebooks 4x pens 4y"}}),
        q("m8-pl-terms-tt2", "m8-polynomials", 3,
          {"vi":"Một tấm bạt ghép từ ba mảng có diện tích 4x², 3xy và 2x² (dm²). Nam thu gọn tổng diện tích như sơ đồ dưới đây. Nam sai ở đâu?","en":"A tarp joins three panels of areas 4x², 3xy, and 2x² (dm²). Nam simplified the total area below. Where is Nam wrong?"},
          {"vi":"Cộng hai đơn thức không đồng dạng 6x² và 3xy","en":"Added unlike terms 6x² and 3xy together"},
          [{"vi":"Cộng nhầm 4x² + 2x² thành 6x² thay vì 6x⁴","en":"Added 4x² + 2x² as 6x² instead of 6x⁴","loi":{"vi":"Hai hạng tử cùng phần biến x² nên cộng hệ số, giữ nguyên x². Con thay x = 2, y = 3 vào ô đầu và ô cuối rồi so.","en":"Both terms have x², so add the coefficients and keep x². Put x = 2, y = 3 into the first and last boxes and compare."}},
            {"vi":"Phải giữ nguyên 4x² và 2x² chứ không được gộp lại","en":"Must keep 4x² and 2x² separate without combining","loi":{"vi":"Hai hạng tử cùng phần biến thì gộp được. Con thay x = 2, y = 3 vào từng ô rồi so.","en":"Terms with the same variables can be combined. Put x = 2, y = 3 into each box and compare."}},
            {"vi":"Hệ số 6 + 3 phải ra 9xy thay vì 9x³y","en":"Adding 6 and 3 should give 9xy instead of 9x³y","loi":{"vi":"Con thử x = 2, y = 3: 9xy có bằng tổng ba mảng lúc đầu không?","en":"Try x = 2, y = 3: does 9xy equal the total of the three panels?"}}],
          {"vi":"Chỉ gộp được 4x² + 2x² = 6x². Còn 6x² và 3xy khác phần biến nên giữ nguyên là 6x² + 3xy. Thử x = 2, y = 3: tổng là 42, khác 9 · 8 · 3 = 216.","en":"Only 4x² + 2x² = 6x² combines. Since 6x² and 3xy are unlike, stop at 6x² + 3xy. Testing x = 2, y = 3 gives 42 vs. 216."},
          {"loai":"day","o":[{"vi":"4x² + 3xy + 2x²","en":"4x² + 3xy + 2x²"},{"vi":"6x² + 3xy","en":"6x² + 3xy"},{"vi":"9x³y","en":"9x³y"}],"alt":{"vi":"Sơ đồ thu gọn diện tích: 4x² + 3xy + 2x² → 6x² + 3xy → 9x³y","en":"Area simplification flow: 4x² + 3xy + 2x² → 6x² + 3xy → 9x³y"}}),
        q("m8-pl-degree-tt1", "m8-polynomials", 0,
          {"vi":"Khay đất nặn có đáy hình vuông cạnh x (cm), cao y (cm). Đại lượng nào của khay cho một đa thức bậc 3?","en":"A clay tray has a square base of side x (cm) and height y (cm). Which quantity gives a polynomial of degree 3?"},
          {"vi":"Thể tích khay","en":"The volume of the tray"},
          [{"vi":"Chu vi đáy khay","en":"The perimeter of the base","loi":{"vi":"Con viết chu vi đáy theo x rồi đọc số mũ của x.","en":"Write the perimeter using x, then read the exponent of x."}},
            {"vi":"Diện tích bốn mặt bên","en":"The area of the four side faces","loi":{"vi":"Mỗi mặt bên là hình chữ nhật có hai cạnh x và y. Con viết diện tích rồi cộng số mũ các biến.","en":"Each side is a rectangle with sides x and y. Write the area, then add the exponents."}},
            {"vi":"Tổng diện tích sáu mặt","en":"The total area of the six faces","loi":{"vi":"Biểu thức này nhiều hạng tử hơn, nhưng con xem bậc của từng hạng tử là mấy.","en":"This one has more terms, but what is the degree of each term?"}}],
          {"vi":"Thể tích là x²y, bậc 2 + 1 = 3. Chu vi đáy 4x bậc 1; bốn mặt bên 4xy và cả sáu mặt 2x² + 4xy đều bậc 2.","en":"The volume is x²y, with degree 2 + 1 = 3. The perimeter 4x has degree 1; the sides 4xy and all six faces 2x² + 4xy have degree 2."}),
        q("m8-pl-degree-tt2", "m8-polynomials", 2,
          {"vi":"Bốn bạn viết diện tích sân trường theo hai độ dài x và y (m). Các số trong biểu thức chỉ là số lần lặp lại. Bạn nào chắc chắn viết nhầm?","en":"Four students write the area of the school yard using two lengths x and y (m). The numbers only count repeats. Who has certainly made a mistake?"},
          {"vi":"Chi","en":"Chi"},
          [{"vi":"An","en":"An","loi":{"vi":"Diện tích là tích của hai độ dài. Con xem từng hạng tử của An có mấy độ dài nhân với nhau.","en":"Area is one length times another. How many lengths are multiplied in each of An’s terms?"}},
            {"vi":"Bình","en":"Binh","loi":{"vi":"Diện tích là tích của hai độ dài. Con xem từng hạng tử của Bình có mấy độ dài nhân với nhau.","en":"Area is one length times another. How many lengths are multiplied in each of Binh’s terms?"}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Hạng tử có hệ số 2 vẫn có thể là diện tích của hai mảnh như nhau. Con xem bậc của từng hạng tử.","en":"A term with 2 can still be the area of two equal pieces. Check the degree of each term."}}],
          {"vi":"Diện tích là tích của hai độ dài nên hạng tử nào cũng phải có bậc 2. Chi có x²y bậc 3, giống thể tích chứ không phải diện tích.","en":"Area is a product of two lengths, so every term must have degree 2. Chi has x²y with degree 3, which is like a volume."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Diện tích","en":"Area"}],"hang":[[{"vi":"An","en":"An"},{"vi":"x² + 2xy","en":"x² + 2xy"}],[{"vi":"Bình","en":"Binh"},{"vi":"3xy + y²","en":"3xy + y²"}],[{"vi":"Chi","en":"Chi"},{"vi":"x²y + xy","en":"x²y + xy"}],[{"vi":"Dũng","en":"Dung"},{"vi":"2x² + y²","en":"2x² + y²"}]],"alt":{"vi":"Bảng hai cột: An, x² + 2xy; Bình, 3xy + y²; Chi, x²y + xy; Dũng, 2x² + y².","en":"Two-column table: An, x² + 2xy; Binh, 3xy + y²; Chi, x²y + xy; Dung, 2x² + y²."}}),
        q("m8-pl-value-tt1", "m8-polynomials", 2,
          {"vi":"Sân nhỏ lát 20 viên gạch như lưới: mỗi viên tô đậm giá x nghìn đồng, mỗi viên trắng giá y nghìn đồng. Với x = 25 và y = 15, tổng tiền gạch là bao nhiêu?","en":"A patio uses 20 tiles as shown: each shaded tile costs x thousand VND and each white tile costs y thousand VND. For x = 25 and y = 15, what is the total cost?"},
          {"vi":"420 nghìn đồng","en":"420 thousand VND"},
          [{"vi":"380 nghìn đồng","en":"380 thousand VND","loi":{"vi":"Hãy đếm lại số viên tô đậm và số viên trắng trên lưới để ghép đúng với x và y.","en":"Recount the shaded and white tiles on the grid and match each count to x and y."}},
            {"vi":"800 nghìn đồng","en":"800 thousand VND","loi":{"vi":"Mỗi viên gạch chỉ có một loại giá, không phải nhân cả 20 viên với tổng x + y.","en":"Each tile has only one price rather than multiplying all 20 tiles by x + y."}},
            {"vi":"500 nghìn đồng","en":"500 thousand VND","loi":{"vi":"Không phải cả 20 viên đều là gạch tô đậm giá x; hãy tách riêng hai loại gạch.","en":"Not all 20 tiles are shaded at price x; separate the two tile types."}}],
          {"vi":"Lưới có 12 viên đậm và 8 viên trắng nên tổng tiền là 12x + 8y. Thay x = 25, y = 15 được 12 · 25 + 8 · 15 = 300 + 120 = 420 (nghìn đồng).","en":"The grid has 12 shaded and 8 white tiles, giving 12x + 8y. Substituting x = 25, y = 15 yields 300 + 120 = 420 thousand VND."},
          {"loai":"luoi","alt":{"vi":"Lưới 4 hàng 5 cột gồm 12 viên gạch tô đậm bên trái và 8 viên gạch trắng bên phải","en":"4 by 5 grid showing 12 shaded tiles on the left and 8 white tiles on the right"},"dong":["###..","###..","###..","###.."]}),
        q("m8-pl-value-tt2", "m8-polynomials", 0,
          {"vi":"Xưởng gửi gói hàng nặng 200 g gồm x túi trà và y hộp bánh. Tổng tiền (nghìn đồng) tính theo T = 25x + 60y + 15. Khi x = 4 và y = 2, tổng tiền là bao nhiêu?","en":"A 200 g parcel holds x tea bags and y cake boxes. Total cost (thousand VND) is T = 25x + 60y + 15. What is T when x = 4 and y = 2?"},
          {"vi":"235 nghìn đồng","en":"235 thousand VND"},
          [{"vi":"220 nghìn đồng","en":"220 thousand VND","loi":{"vi":"Hãy kiểm tra lại xem đã tính đủ cả ba hạng tử trong biểu thức T chưa.","en":"Check whether all three terms of T were included in the sum."}},
            {"vi":"305 nghìn đồng","en":"305 thousand VND","loi":{"vi":"Hãy kiểm tra lại giá trị của x và y xem có thay ngược chỗ cho nhau không.","en":"Check whether the values of x and y were swapped when substituting."}},
            {"vi":"435 nghìn đồng","en":"435 thousand VND","loi":{"vi":"Khối lượng 200 g không có mặt trong công thức T nên không cộng thêm vào tiền.","en":"The 200 g weight does not appear in T and should not be added to the cost."}}],
          {"vi":"Thay x = 4 và y = 2 vào T = 25x + 60y + 15 được 100 + 120 + 15 = 235 (nghìn đồng). Khối lượng 200 g là thông tin thừa.","en":"Substituting x = 4, y = 2 into T = 25x + 60y + 15 gives 100 + 120 + 15 = 235 thousand VND. The 200 g weight is extra."}),
        q("m8-id-square-tt1", "m8-identities", 3,
          {"vi":"Na có một tấm xốp hình vuông cạnh x (dm) và hai tấm hình chữ nhật dài x (dm), rộng 6 dm. Cần thêm tấm nào để ghép khít cả bốn thành một hình vuông lớn?","en":"Na has a square foam mat of side x (dm) and two rectangular mats x (dm) long and 6 dm wide. Which extra mat lets all four fit into one big square?"},
          {"vi":"Hình vuông cạnh 6 dm","en":"A square of side 6 dm"},
          [{"vi":"Hình vuông cạnh 3 dm","en":"A square of side 3 dm","loi":{"vi":"Con vẽ tấm vuông, đặt hai tấm dài ở hai cạnh kề nhau rồi đo góc còn trống.","en":"Draw the square, place the two long mats on neighbouring sides and look at the empty corner."}},
            {"vi":"Hình vuông cạnh 12 dm","en":"A square of side 12 dm","loi":{"vi":"Hai tấm dài đặt ở hai cạnh kề nhau, không xếp chồng bề rộng. Con vẽ ra để thấy góc còn trống.","en":"The two long mats go on neighbouring sides, not side by side. Draw it to see the empty corner."}},
            {"vi":"Hình chữ nhật dài x (dm), rộng 6 dm","en":"A rectangle x (dm) long and 6 dm wide","loi":{"vi":"Con vẽ hai tấm dài ở hai cạnh kề nhau của tấm vuông. Góc còn trống có dài tới x không?","en":"Draw the two long mats on neighbouring sides of the square. Is the empty corner as long as x?"}}],
          {"vi":"Hai tấm chữ nhật ghép vào hai cạnh kề nhau, còn trống một góc vuông cạnh 6 dm. Khi đó x² + 12x + 36 = (x + 6)².","en":"The two rectangles go on neighbouring sides, leaving a square corner of side 6 dm. Then x² + 12x + 36 = (x + 6)²."}),
        q("m8-id-square-tt2", "m8-identities", 1,
          {"vi":"Mảnh vải vuông cạnh x (dm) bị cắt bớt 4 dm ở cả hai chiều (x lớn hơn 4). Lan khai triển diện tích phần còn lại như sơ đồ dưới đây. Lan sai ở đâu?","en":"A square cloth of side x (dm) has 4 dm trimmed from both dimensions (x greater than 4). Lan expanded the remaining area below. Where is Lan wrong?"},
          {"vi":"Ghi dấu trừ trước 4² thay vì dấu cộng","en":"Put a minus sign before 4² instead of a plus"},
          [{"vi":"Nhân nhầm 2 · x · 4 thành 8x thay vì 4x","en":"Multiplied 2 · x · 4 as 8x instead of 4x","loi":{"vi":"Tích 2 · x · 4 đúng bằng 8x. Con thay x = 6 vào ô đầu và ô cuối rồi so hai kết quả.","en":"2 · x · 4 is indeed 8x. Put x = 6 into the first and last boxes and compare the results."}},
            {"vi":"Đặt dấu trừ ở hạng tử giữa thay vì dấu cộng","en":"Used a minus sign on the middle term instead of plus","loi":{"vi":"Bị cắt bớt nên dấu trừ trước 8x là hợp lí. Con thay x = 6 vào ô đầu và ô cuối rồi so hai kết quả.","en":"The cloth is trimmed, so a minus before 8x makes sense. Put x = 6 into the first and last boxes and compare the results."}},
            {"vi":"Tính nhầm 4² thành 16 thay vì 8","en":"Computed 4² as 16 instead of 8","loi":{"vi":"4² là 4 · 4, đúng bằng 16. Con thay x = 6 vào ô đầu và ô cuối rồi so hai kết quả.","en":"4² is 4 · 4, which is 16. Put x = 6 into the first and last boxes and compare the results."}}],
          {"vi":"Bình phương của một hiệu là (x − 4)² = x² − 8x + 16 vì (−4)² = +16. Thử x = 6: 2² = 4 = 36 − 48 + 16, còn kết quả của Lan ra −28.","en":"(x − 4)² = x² − 8x + 16 because (−4)² = +16. Testing x = 6 gives 4 = 36 − 48 + 16, whereas Lan's result gives −28."},
          {"loai":"day","o":[{"vi":"(x − 4)²","en":"(x − 4)²"},{"vi":"x² − 2·4x − 4²","en":"x² − 2·4x − 4²"},{"vi":"x² − 8x − 16","en":"x² − 8x − 16"}],"alt":{"vi":"Sơ đồ khai triển diện tích: (x − 4)² → x² − 2·4x − 4² → x² − 8x − 16","en":"Area expansion flow: (x − 4)² → x² − 2·4x − 4² → x² − 8x − 16"}}),
        q("m8-id-diff-tt1", "m8-identities", 1,
          {"vi":"Bảng ghi kích thước bốn kho hàng. Kho nào có diện tích tính nhẩm được ngay bằng hiệu hai bình phương, trong đó có bình phương của một số tròn chục?","en":"The table shows four storage rooms. Whose area can be found at once as a difference of two squares, one of them the square of a multiple of ten?"},
          {"vi":"Kho B","en":"Room B"},
          [{"vi":"Kho A","en":"Room A","loi":{"vi":"Con tìm số nằm chính giữa 59 và 62. Số đó có tròn chục không?","en":"Find the number exactly halfway between 59 and 62. Is it a multiple of ten?"}},
            {"vi":"Kho C","en":"Room C","loi":{"vi":"Con tìm số nằm chính giữa 34 và 36. Số đó có tròn chục không?","en":"Find the number exactly halfway between 34 and 36. Is it a multiple of ten?"}},
            {"vi":"Kho D","en":"Room D","loi":{"vi":"Con tìm số nằm chính giữa 71 và 79. Số đó có tròn chục không?","en":"Find the number exactly halfway between 71 and 79. Is it a multiple of ten?"}}],
          {"vi":"52 và 48 cùng cách 50 là 2, nên 52 · 48 = (50 + 2)(50 − 2) = 2 500 − 4 = 2 496 (m²).","en":"52 and 48 are both 2 away from 50, so 52 · 48 = (50 + 2)(50 − 2) = 2 500 − 4 = 2 496 (m²)."},
          {"loai":"bang","cot":[{"vi":"Kho","en":"Room"},{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"}],"hang":[[{"vi":"Kho A","en":"Room A"},{"vi":"62 m","en":"62 m"},{"vi":"59 m","en":"59 m"}],[{"vi":"Kho B","en":"Room B"},{"vi":"52 m","en":"52 m"},{"vi":"48 m","en":"48 m"}],[{"vi":"Kho C","en":"Room C"},{"vi":"36 m","en":"36 m"},{"vi":"34 m","en":"34 m"}],[{"vi":"Kho D","en":"Room D"},{"vi":"79 m","en":"79 m"},{"vi":"71 m","en":"71 m"}]],"alt":{"vi":"Bảng ba cột: kho A dài 62 m, rộng 59 m; kho B dài 52 m, rộng 48 m; kho C dài 36 m, rộng 34 m; kho D dài 79 m, rộng 71 m.","en":"Three-column table: room A 62 m by 59 m; room B 52 m by 48 m; room C 36 m by 34 m; room D 79 m by 71 m."}}),
        q("m8-id-diff-tt2", "m8-identities", 3,
          {"vi":"Hai sân hình vuông có cạnh hơn kém nhau 2 m, diện tích hơn kém nhau 40 m². Sân lớn có cạnh bao nhiêu mét?","en":"Two square yards have sides that differ by 2 m and areas that differ by 40 m². How long is the side of the larger yard?"},
          {"vi":"11 m","en":"11 m"},
          [{"vi":"9 m","en":"9 m","loi":{"vi":"Số này là cạnh của một trong hai sân. Con đọc lại xem đề hỏi sân nào.","en":"This is the side of one of the yards. Which yard does the question ask about?"}},
            {"vi":"20 m","en":"20 m","loi":{"vi":"Con lấy 20 m làm cạnh sân lớn, sân nhỏ là 18 m, rồi so hai diện tích.","en":"Take 20 m for the larger side and 18 m for the smaller, then compare the areas."}},
            {"vi":"21 m","en":"21 m","loi":{"vi":"Con lấy 21 m làm cạnh sân lớn, sân nhỏ là 19 m, rồi so hai diện tích.","en":"Take 21 m for the larger side and 19 m for the smaller, then compare the areas."}}],
          {"vi":"Gọi hai cạnh là a và b: (a − b)(a + b) = 40 mà a − b = 2 nên a + b = 20. Vậy a = 11, b = 9. Thử lại: 121 − 81 = 40.","en":"Let the sides be a and b: (a − b)(a + b) = 40 and a − b = 2, so a + b = 20. Then a = 11 and b = 9. Check: 121 − 81 = 40."}),
        q("m8-id-apply-tt1", "m8-identities", 0,
          {"vi":"Hai luống rau hình vuông có tổng hai cạnh là 12 m. Mảnh đất hình chữ nhật có hai cạnh bằng đúng hai cạnh ấy rộng 35 m². Tổng diện tích hai luống rau là bao nhiêu?","en":"Two square vegetable beds have sides that add up to 12 m. A rectangle with those same two sides has area 35 m². What is the total area of the two beds?"},
          {"vi":"74 m²","en":"74 m²"},
          [{"vi":"144 m²","en":"144 m²","loi":{"vi":"Số này là diện tích một hình vuông cạnh 12 m. Con vẽ hình vuông đó và xem trong nó còn mảnh nào khác.","en":"This is the area of one square of side 12 m. Draw it and see what other pieces are inside."}},
            {"vi":"109 m²","en":"109 m²","loi":{"vi":"Con vẽ hình vuông cạnh 12 m, chia theo hai cạnh luống rau, rồi đếm số mảnh chữ nhật.","en":"Draw a square of side 12 m, split it by the two bed sides, and count the rectangles."}},
            {"vi":"214 m²","en":"214 m²","loi":{"vi":"Hai luống rau nằm gọn trong hình vuông cạnh 12 m, nên con thử so số này với diện tích hình vuông ấy.","en":"Both beds fit inside a square of side 12 m. Compare this number with that square’s area."}}],
          {"vi":"(a + b)² = a² + 2ab + b² nên a² + b² = 12² − 2 · 35 = 144 − 70 = 74 (m²). Thử với 5 m và 7 m: 25 + 49 = 74.","en":"(a + b)² = a² + 2ab + b², so a² + b² = 12² − 2 · 35 = 144 − 70 = 74 (m²). Check with 5 m and 7 m: 25 + 49 = 74."}),
        q("m8-id-apply-tt2", "m8-identities", 2,
          {"vi":"Một sân gạch vuông cạnh 12 m được mở rộng đều cả bốn phía thêm một dải rộng d m (d dương). Với dữ kiện hiện có, có tính được diện tích phần mở rộng ra số cụ thể không?","en":"A 12 m square courtyard is widened equally on all four sides by a strip of width d m (d positive). Can its added area be found as a specific number?"},
          {"vi":"Chưa đủ dữ kiện vì chưa biết bề rộng d của dải mở rộng","en":"Not enough data because the strip width d is not given"},
          [{"vi":"Tính được ngay là 48 m² bằng cách lấy 4 nhân cạnh 12 m","en":"Yes, it is 48 m² by multiplying 4 by the 12 m side","loi":{"vi":"48 m chỉ là chu vi sân cũ; diện tích phần mở rộng còn phụ thuộc bề rộng d.","en":"48 m is only the old perimeter; the added area depends on the strip width d."}},
            {"vi":"Tính được ngay là 144 m² bằng diện tích sân vuông ban đầu","en":"Yes, it is 144 m² equal to the original square yard","loi":{"vi":"144 m² là diện tích sân ban đầu, không phải phần mở rộng khi d thay đổi.","en":"144 m² is the original courtyard area, not the added strip as d varies."}},
            {"vi":"Tính được ngay là 24 m² bằng hai lần cạnh sân 12 m","en":"Yes, it is 24 m² equal to twice the 12 m side","loi":{"vi":"Hãy thử hai giá trị khác nhau d = 1 m và d = 2 m để xem diện tích tăng thêm có đổi không.","en":"Try d = 1 m and d = 2 m to see whether the added area changes."}}],
          {"vi":"Sân mới có cạnh 12 + 2d, diện tích tăng thêm là (12 + 2d)² − 12² = 48d + 4d². Nếu d = 1 thì tăng 52 m²; nếu d = 2 thì tăng 112 m².","en":"The new side is 12 + 2d, adding (12 + 2d)² − 12² = 48d + 4d². Thus d = 1 gives 52 m², while d = 2 gives 112 m²."}),
        q("m8-po-addsub-tt1", "m8-poly-ops", 2,
          {"vi":"Bảng ghi doanh thu và chi phí (nghìn đồng) của tiệm bánh hai buổi sáng, chiều. Biểu thức nào cho biết tiền lãi buổi sáng (lấy doanh thu trừ chi phí)?","en":"The table lists a bakery's morning and afternoon revenue and cost (thousand VND). Which expression gives the morning profit (revenue minus cost)?"},
          {"vi":"3x + 4y","en":"3x + 4y"},
          [{"vi":"3x + 2y","en":"3x + 2y","loi":{"vi":"Khi bỏ dấu ngoặc có dấu trừ đằng trước, nhớ đổi dấu mọi hạng tử trong ngoặc; thử x = 10, y = 5.","en":"Flip every term's sign when removing parentheses after a minus; test x = 10, y = 5."}},
            {"vi":"7x + 2y","en":"7x + 2y","loi":{"vi":"Biểu thức này cộng doanh thu với chi phí thay vì tính tiền lãi buổi sáng.","en":"This adds revenue and cost instead of computing morning profit."}},
            {"vi":"6x + 5y","en":"6x + 5y","loi":{"vi":"Biểu thức này tính tiền lãi cả hai buổi; đề chỉ hỏi riêng buổi sáng.","en":"This totals profit for both shifts; the question asks only for the morning."}}],
          {"vi":"Tiền lãi buổi sáng: (5x + 3y) − (2x − y) = 3x + 4y. Hàng buổi chiều thừa. Thử x = 10, y = 5: 65 − 15 = 50.","en":"Morning profit is (5x + 3y) − (2x − y) = 3x + 4y. The afternoon row is extra. Testing x = 10, y = 5 gives 65 − 15 = 50."},
          {"loai":"bang","cot":[{"vi":"Buổi","en":"Shift"},{"vi":"Doanh thu","en":"Revenue"},{"vi":"Chi phí","en":"Cost"}],"hang":[[{"vi":"Sáng","en":"Morning"},{"vi":"5x + 3y","en":"5x + 3y"},{"vi":"2x − y","en":"2x − y"}],[{"vi":"Chiều","en":"Afternoon"},{"vi":"4x + 2y","en":"4x + 2y"},{"vi":"x + y","en":"x + y"}]],"alt":{"vi":"Bảng tiệm bánh: Buổi sáng doanh thu 5x + 3y chi phí 2x − y, Buổi chiều doanh thu 4x + 2y chi phí x + y","en":"Bakery table: Morning revenue 5x + 3y cost 2x − y, Afternoon revenue 4x + 2y cost x + y"}}),
        q("m8-po-addsub-tt2", "m8-poly-ops", 0,
          {"vi":"Cuộn ruy băng dài 6x + 5 (m), cắt đi một đoạn dài 2x − 3 (m). Để tính phần còn lại, Huy làm theo sơ đồ dưới đây. Huy sai ở đâu?","en":"A ribbon roll is 6x + 5 (m) long and a piece of 2x − 3 (m) is cut off. Huy computed the remaining length below. Where is Huy wrong?"},
          {"vi":"Bỏ ngoặc trước dấu trừ mà giữ nguyên dấu của −3","en":"Kept −3 negative when removing parentheses after a minus sign"},
          [{"vi":"Trừ nhầm 6x − 2x thành 4x thay vì 8x","en":"Subtracted 6x − 2x as 4x instead of 8x","loi":{"vi":"6x − 2x đúng bằng 4x. Con thay x = 5 vào ô đầu và ô cuối rồi so hai kết quả.","en":"6x − 2x is indeed 4x. Put x = 5 into the first and last boxes and compare the results."}},
            {"vi":"Phải giữ nguyên dấu ngoặc chứ không được thu gọn biểu thức","en":"Must keep parentheses and never simplify the expression","loi":{"vi":"Bỏ ngoặc và thu gọn là việc nên làm. Con thay x = 5 vào ô đầu và ô cuối rồi so hai kết quả.","en":"Removing brackets and simplifying is fine. Put x = 5 into the first and last boxes and compare the results."}},
            {"vi":"Tính nhầm 5 − 3 thành 2 ở phép thu gọn cuối","en":"Miscalculated 5 − 3 as 2 in the final simplification","loi":{"vi":"5 − 3 đúng bằng 2. Con thay x = 5 vào ô đầu và ô cuối rồi so hai kết quả.","en":"5 − 3 is indeed 2. Put x = 5 into the first and last boxes and compare the results."}}],
          {"vi":"Trước ngoặc có dấu trừ nên mọi hạng tử trong ngoặc phải đổi dấu: 6x + 5 − 2x + 3 = 4x + 8. Thử x = 5: 35 − 7 = 28 = 4 · 5 + 8.","en":"A minus before parentheses flips every sign inside: 6x + 5 − 2x + 3 = 4x + 8. Testing x = 5 gives 35 − 7 = 28."},
          {"loai":"day","o":[{"vi":"(6x + 5) − (2x − 3)","en":"(6x + 5) − (2x − 3)"},{"vi":"6x + 5 − 2x − 3","en":"6x + 5 − 2x − 3"},{"vi":"4x + 2","en":"4x + 2"}],"alt":{"vi":"Sơ đồ trừ đa thức: (6x + 5) − (2x − 3) → 6x + 5 − 2x − 3 → 4x + 2","en":"Subtraction flow: (6x + 5) − (2x − 3) → 6x + 5 − 2x − 3 → 4x + 2"}}),
        q("m8-po-mul-tt1", "m8-poly-ops", 3,
          {"vi":"Một luống hoa hình chữ nhật dài 2x + 3 (m) và rộng x + 4 (m), với x dương. Đa thức thu gọn nào biểu thị diện tích luống hoa (m²)?","en":"A rectangular flower bed is 2x + 3 (m) long and x + 4 (m) wide, with x positive. Which simplified polynomial gives its area (m²)?"},
          {"vi":"2x² + 11x + 12","en":"2x² + 11x + 12"},
          [{"vi":"2x² + 12","en":"2x² + 12","loi":{"vi":"Cách này chỉ nhân đầu với đầu, cuối với cuối nên sót hai tích chéo; thử thay x = 2.","en":"This multiplies only first and last terms, missing two cross products; test x = 2."}},
            {"vi":"2x² + 7x + 12","en":"2x² + 7x + 12","loi":{"vi":"Hãy kiểm tra lại cả bốn tích khi nhân từng hạng tử của chiều dài với từng hạng tử của chiều rộng.","en":"Recheck all four products when multiplying every term of length by every term of width."}},
            {"vi":"6x + 14","en":"6x + 14","loi":{"vi":"Biểu thức này tính chu vi luống hoa thay vì diện tích; đề hỏi diện tích theo m².","en":"This computes the perimeter instead of the area in m²."}}],
          {"vi":"Diện tích là (2x + 3)(x + 4) = 2x² + 8x + 3x + 12 = 2x² + 11x + 12 (m²). Thử x = 2: 7 · 6 = 42 và 8 + 22 + 12 = 42.","en":"Area is (2x + 3)(x + 4) = 2x² + 11x + 12 (m²). Testing x = 2 gives 7 · 6 = 42 and 8 + 22 + 12 = 42."}),
        q("m8-po-mul-tt2", "m8-poly-ops", 1,
          {"vi":"Tấm áp phích hình chữ nhật rộng x + 5 (dm), cao x − 2 (dm) (x lớn hơn 2). Mai tính diện tích theo sơ đồ dưới đây. Mai sai ở đâu?","en":"A rectangular poster is x + 5 (dm) wide and x − 2 (dm) tall (x greater than 2). Mai computed its area below. Where is Mai wrong?"},
          {"vi":"Thiếu hai tích chéo −2x và +5x khi nhân hai đa thức","en":"Missed the two cross products −2x and +5x"},
          [{"vi":"Tính nhầm 5 · (−2) thành −10 thay vì +10","en":"Multiplied 5 · (−2) as −10 instead of +10","loi":{"vi":"5 · (−2) đúng bằng −10. Con thay x = 5 vào ô đầu và ô cuối rồi so hai kết quả.","en":"5 · (−2) is indeed −10. Put x = 5 into the first and last boxes and compare the results."}},
            {"vi":"Tính nhầm x · x thành x² thay vì 2x","en":"Wrote x · x as x² instead of 2x","loi":{"vi":"x · x đúng bằng x². Con thay x = 5 vào ô đầu và ô cuối rồi so hai kết quả.","en":"x · x is indeed x². Put x = 5 into the first and last boxes and compare the results."}},
            {"vi":"Phải cộng hai cạnh rồi nhân 2 thay vì nhân hai cạnh","en":"Should add the two sides and double, not multiply them","loi":{"vi":"Cách ấy cho chu vi, còn Mai đang tính diện tích. Con thay x = 5 vào ô đầu và ô cuối rồi so.","en":"That gives the perimeter, but Mai wants the area. Put x = 5 into the first and last boxes and compare."}}],
          {"vi":"Nhân đủ bốn tích được x² + 3x − 10; Mai sót hai tích chéo −2x và +5x. Thử x = 5: 10 · 3 = 30, khác 15.","en":"All four products give x² + 3x − 10. Mai missed −2x and +5x. Testing x = 5 gives 10 · 3 = 30 vs. 15."},
          {"loai":"day","o":[{"vi":"(x + 5)(x − 2)","en":"(x + 5)(x − 2)"},{"vi":"x · x + 5 · (−2)","en":"x · x + 5 · (−2)"},{"vi":"x² − 10","en":"x² − 10"}],"alt":{"vi":"Sơ đồ nhân đa thức: (x + 5)(x − 2) → x · x + 5 · (−2) → x² − 10","en":"Multiplication flow: (x + 5)(x − 2) → x · x + 5 · (−2) → x² − 10"}}),
        q("m8-po-div-tt1", "m8-poly-ops", 1,
          {"vi":"Tấm ván có diện tích 6x² + 8x (dm²), rộng 2x (dm), x dương. Lâm tính ra chiều dài là 3x + 8 (dm). Cách nào giúp Lâm tự kiểm được kết quả?","en":"A board has area 6x² + 8x (dm²) and width 2x (dm), x positive. Lam says the length is 3x + 8 (dm). Which check really tests this answer?"},
          {"vi":"Nhân 3x + 8 với 2x rồi so với diện tích","en":"Multiply 3x + 8 by 2x and compare with the area"},
          [{"vi":"Cộng 3x + 8 với 2x rồi so với diện tích","en":"Add 3x + 8 and 2x and compare with the area","loi":{"vi":"Con nhớ lại diện tích hình chữ nhật tính từ hai cạnh thế nào.","en":"How do you get the area of a rectangle from its two sides?"}},
            {"vi":"Nhân diện tích với 2x rồi so với 3x + 8","en":"Multiply the area by 2x and compare with 3x + 8","loi":{"vi":"Con thử với tấm ván dễ: dài 5, rộng 2, diện tích 10. Cách này có ra đúng chiều dài không?","en":"Try an easy board: length 5, width 2, area 10. Does this give the length?"}},
            {"vi":"Thay x = 0 vào diện tích và vào tích hai cạnh","en":"Put x = 0 into the area and into the product of the sides","loi":{"vi":"Khi x = 0 thì rộng 2x cũng bằng 0. Con thử vài chiều dài khác nhau xem phép kiểm này có phân biệt được không.","en":"When x = 0 the width 2x is also 0. Try different lengths: can this check tell them apart?"}}],
          {"vi":"Dài nhân rộng phải ra diện tích: 2x(3x + 8) = 6x² + 16x, khác 6x² + 8x, nên Lâm sai. Chiều dài đúng là 3x + 4.","en":"Length times width must give the area: 2x(3x + 8) = 6x² + 16x, not 6x² + 8x, so Lam is wrong. The length is 3x + 4."}),
        q("m8-po-div-tt2", "m8-poly-ops", 3,
          {"vi":"Thợ mộc cần cắt bốn mảnh gỗ có diện tích như bảng thành các tấm đều có chiều rộng 2x² (dm), x dương. Mảnh nào có đa thức diện tích chia hết cho 2x²?","en":"A carpenter cuts four boards with areas below into strips of width 2x² (dm), x positive. Which board's area polynomial is divisible by 2x²?"},
          {"vi":"Mảnh 1","en":"Board 1"},
          [{"vi":"Mảnh 2","en":"Board 2","loi":{"vi":"Hạng tử −2x có số mũ của x nhỏ hơn 2 nên không chia hết cho 2x².","en":"The term −2x has an x-exponent smaller than 2, so it is not divisible by 2x²."}},
            {"vi":"Mảnh 3","en":"Board 3","loi":{"vi":"Hạng tử 5 không chứa biến x nên không chia hết cho đơn thức 2x².","en":"The constant 5 has no x factor, so it is not divisible by 2x²."}},
            {"vi":"Mảnh 4","en":"Board 4","loi":{"vi":"Mọi hạng tử đều phải chia hết cho 2x²; hãy kiểm tra hạng tử 3x.","en":"Every term must be divisible by 2x²; check the term 3x."}}],
          {"vi":"Đa thức chia hết cho 2x² khi mọi hạng tử đều chứa x với số mũ từ 2 trở lên. Chỉ mảnh 1 (6x³ + 4x²) chia hết, cho thương 3x + 2.","en":"A polynomial is divisible by 2x² when every term has x to at least power 2. Only Board 1 qualifies, giving 3x + 2."},
          {"loai":"bang","cot":[{"vi":"Mảnh gỗ","en":"Board"},{"vi":"Diện tích","en":"Area"}],"hang":[[{"vi":"Mảnh 1","en":"Board 1"},{"vi":"6x³ + 4x²","en":"6x³ + 4x²"}],[{"vi":"Mảnh 2","en":"Board 2"},{"vi":"8x⁴ − 2x","en":"8x⁴ − 2x"}],[{"vi":"Mảnh 3","en":"Board 3"},{"vi":"4x³ + 5","en":"4x³ + 5"}],[{"vi":"Mảnh 4","en":"Board 4"},{"vi":"10x² + 3x","en":"10x² + 3x"}]],"alt":{"vi":"Bảng diện tích bốn mảnh gỗ: Mảnh 1 là 6x³ + 4x², Mảnh 2 là 8x⁴ − 2x, Mảnh 3 là 4x³ + 5, Mảnh 4 là 10x² + 3x","en":"Table of four board areas: Board 1 is 6x³ + 4x², Board 2 is 8x⁴ − 2x, Board 3 is 4x³ + 5, Board 4 is 10x² + 3x"}})
      ]
    },
    {
      id: "toan8-ud-phan-tich", title: {"vi":"Toán 8 · Lập phương, nhân tử, phân thức trong đời thực","en":"Maths 8 · Cubes, factoring and fractions in real life"}, goal: GOAL,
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
        q("m8-cb-binom-tt1", "m8-cubes", 0,
          {"vi":"Một khối lập phương cạnh x + 2 (dm) được cưa theo cả ba chiều thành các mảnh như bảng, x khác 2. Tất cả có bao nhiêu mảnh?","en":"A cube of side x + 2 (dm) is cut in all three directions into the kinds of pieces shown, x not equal to 2. How many pieces are there in all?"},
          {"vi":"8 mảnh","en":"8 pieces"},
          [{"vi":"4 mảnh","en":"4 pieces","loi":{"vi":"Bảng có 4 loại mảnh, nhưng loại nào cũng chỉ có một mảnh sao? Con hình dung khối rubik 2 × 2 × 2.","en":"There are 4 kinds, but is there only one of each? Picture a 2 × 2 × 2 puzzle cube."}},
            {"vi":"6 mảnh","en":"6 pieces","loi":{"vi":"Mỗi cạnh bị chia làm 2 đoạn. Con đếm từng lớp: một lớp có mấy mảnh, có mấy lớp?","en":"Each side is split into 2 parts. Count by layers: how many pieces in a layer, and how many layers?"}},
            {"vi":"9 mảnh","en":"9 pieces","loi":{"vi":"Mỗi cạnh chỉ chia làm 2 đoạn, không phải 3. Con đếm số mảnh của một lớp trước.","en":"Each side is split into 2 parts, not 3. Count one layer first."}}],
          {"vi":"Mỗi cạnh chia làm 2 đoạn nên có 2 · 2 · 2 = 8 mảnh: 1 khối to, 3 tấm, 3 thanh, 1 khối nhỏ. Đó là x³ + 3·x²·2 + 3·x·2² + 2³.","en":"Each side is split into 2 parts, so there are 2 · 2 · 2 = 8 pieces: 1 big cube, 3 slabs, 3 bars, 1 small cube. That is x³ + 3·x²·2 + 3·x·2² + 2³."},
          {"loai":"bang","cot":[{"vi":"Loại mảnh","en":"Piece"},{"vi":"Ba cạnh (dm)","en":"Sides (dm)"}],"hang":[[{"vi":"Khối to","en":"Big cube"},{"vi":"x, x, x","en":"x, x, x"}],[{"vi":"Tấm","en":"Slab"},{"vi":"x, x, 2","en":"x, x, 2"}],[{"vi":"Thanh","en":"Bar"},{"vi":"x, 2, 2","en":"x, 2, 2"}],[{"vi":"Khối nhỏ","en":"Small cube"},{"vi":"2, 2, 2","en":"2, 2, 2"}]],"alt":{"vi":"Bảng hai cột: khối to có ba cạnh x, x, x; tấm x, x, 2; thanh x, 2, 2; khối nhỏ 2, 2, 2.","en":"Two-column table: big cube with sides x, x, x; slab x, x, 2; bar x, 2, 2; small cube 2, 2, 2."}}),
        q("m8-cb-binom-tt2", "m8-cubes", 2,
          {"vi":"Một hộp quà hình lập phương được phóng to, mỗi cạnh dài thêm 10%. Thể tích hộp tăng thêm bao nhiêu phần trăm?","en":"A cube-shaped gift box is enlarged so that each side is 10% longer. By what percent does its volume grow?"},
          {"vi":"33,1%","en":"33.1%"},
          [{"vi":"10%","en":"10%","loi":{"vi":"Cả ba chiều đều dài thêm. Con thử với hộp cạnh 10 cm rồi tính hai thể tích.","en":"All three dimensions grow. Try a box of side 10 cm and work out both volumes."}},
            {"vi":"30%","en":"30%","loi":{"vi":"Con thử với hộp cạnh 10 cm: hộp mới cạnh 11 cm. Con tính hai thể tích rồi so.","en":"Try a box of side 10 cm: the new side is 11 cm. Work out both volumes and compare."}},
            {"vi":"21%","en":"21%","loi":{"vi":"Số này là phần tăng của diện tích một mặt. Con đọc lại xem đề hỏi gì.","en":"This is the growth in the area of one face. Read again what is asked."}}],
          {"vi":"Coi cạnh cũ là 1 thì cạnh mới là 1 + 0,1. (1 + 0,1)³ = 1 + 0,3 + 0,03 + 0,001 = 1,331, tức tăng 33,1%.","en":"Take the old side as 1, so the new side is 1 + 0.1. (1 + 0.1)³ = 1 + 0.3 + 0.03 + 0.001 = 1.331, a growth of 33.1%."}),
        q("m8-cb-sumdiff-tt1", "m8-cubes", 2,
          {"vi":"Từ một khối xốp lập phương cạnh x (cm), với x lớn hơn 3, thợ khoét bỏ một khối lập phương nhỏ cạnh 3 cm. Dạng tích nào biểu thị thể tích xốp còn lại (cm³)?","en":"From a foam cube of edge x (cm), with x greater than 3, a smaller cube of edge 3 cm is carved out. Which factored form gives the remaining volume (cm³)?"},
          {"vi":"(x − 3)(x² + 3x + 9)","en":"(x − 3)(x² + 3x + 9)"},
          [{"vi":"(x − 3)(x² − 3x + 9)","en":"(x − 3)(x² − 3x + 9)","loi":{"vi":"Hãy kiểm tra dấu của hạng tử giữa trong ngoặc thứ hai bằng cách thử x = 5.","en":"Check the sign of the middle term in the second factor by testing x = 5."}},
            {"vi":"(x − 3)(x² + 6x + 9)","en":"(x − 3)(x² + 6x + 9)","loi":{"vi":"Trong hiệu hai lập phương, ngoặc thứ hai là bình phương thiếu chứ không có hệ số 2 ở giữa; thử x = 5.","en":"In a difference of cubes, the second factor has no factor of 2 in the middle; test x = 5."}},
            {"vi":"(x − 3)³","en":"(x − 3)³","loi":{"vi":"(x − 3)³ là thể tích một khối lập phương cạnh x − 3, nhỏ hơn nhiều so với x³ − 3³; thử x = 5.","en":"(x − 3)³ is a cube of edge x − 3, much smaller than x³ − 3³; test x = 5."}}],
          {"vi":"Thể tích còn lại là x³ − 3³ = (x − 3)(x² + 3x + 9). Thử x = 5: 125 − 27 = 98 và 2 · (25 + 15 + 9) = 2 · 49 = 98.","en":"Remaining volume is x³ − 3³ = (x − 3)(x² + 3x + 9). Testing x = 5 gives 125 − 27 = 98 and 2 · 49 = 98."}),
        q("m8-cb-sumdiff-tt2", "m8-cubes", 0,
          {"vi":"Tổng thể tích hai khối gỗ lập phương cạnh x (cm) và 4 cm là x³ + 64. Bốn bạn viết thành tích (x + 4) nhân với nhân tử thứ hai như bảng. Bạn nào viết đúng?","en":"The combined volume of two wooden cubes of edges x (cm) and 4 cm is x³ + 64. Four students wrote the second factor after (x + 4) below. Who is right?"},
          {"vi":"An","en":"An"},
          [{"vi":"Bình","en":"Binh","loi":{"vi":"Thử nhân lại với (x + 4) ở x = 2: 6 · (4 + 8 + 16) = 168, lớn hơn 2³ + 64 = 72.","en":"Testing x = 2 with (x + 4) gives 6 · 28 = 168, larger than 2³ + 64 = 72."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Hạng tử giữa ở đây là −8x như bình phương đủ; hãy thử x = 2 để đối chiếu với 72.","en":"The middle term −8x belongs to a full square; test x = 2 against 72."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"4 · (−16) = −64, ngược dấu với +64 trong đề bài.","en":"4 · (−16) = −64, which has the opposite sign of +64 in the prompt."}}],
          {"vi":"64 = 4³ nên x³ + 64 = (x + 4)(x² − 4x + 16). Chỉ An đúng. Thử x = 2: 8 + 64 = 72 = 6 · 12.","en":"Since 64 = 4³, x³ + 64 = (x + 4)(x² − 4x + 16). Only An is right. Testing x = 2 gives 72 = 6 · 12."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Nhân tử hai","en":"Second factor"}],"hang":[[{"vi":"An","en":"An"},{"vi":"x² − 4x + 16","en":"x² − 4x + 16"}],[{"vi":"Bình","en":"Binh"},{"vi":"x² + 4x + 16","en":"x² + 4x + 16"}],[{"vi":"Chi","en":"Chi"},{"vi":"x² − 8x + 16","en":"x² − 8x + 16"}],[{"vi":"Dũng","en":"Dung"},{"vi":"x² − 4x − 16","en":"x² − 4x − 16"}]],"alt":{"vi":"Bảng nhân tử thứ hai của x³ + 64: An là x² − 4x + 16, Bình là x² + 4x + 16, Chi là x² − 8x + 16, Dũng là x² − 4x − 16","en":"Table of second factors for x³ + 64: An x² − 4x + 16, Binh x² + 4x + 16, Chi x² − 8x + 16, Dung x² − 4x − 16"}}),
        q("m8-cb-apply-tt1", "m8-cubes", 3,
          {"vi":"Biểu đồ ghi thể tích hai bể hình lập phương cạnh 2 dm và 4 dm đang đầy nước. Đổ hết nước hai bể này sang một bể lập phương cạnh 6 dm thì có đầy không?","en":"The chart shows the volumes of two full cubic tanks of edges 2 dm and 4 dm. If poured into a 6 dm cubic tank, will it be full?"},
          {"vi":"Không đầy, còn thiếu 144 dm³ nước","en":"Not full, still short by 144 dm³"},
          [{"vi":"Vừa đầy đúng 216 dm³ vì 2 + 4 = 6","en":"Exactly full at 216 dm³ since 2 + 4 = 6","loi":{"vi":"Tổng hai lập phương 2³ + 4³ khác hẳn lập phương của tổng (2 + 4)³.","en":"The sum of cubes 2³ + 4³ is much smaller than the cube of the sum (2 + 4)³."}},
            {"vi":"Không đầy, còn thiếu 72 dm³ nước","en":"Not full, still short by 72 dm³","loi":{"vi":"72 dm³ là lượng nước hiện có của hai bể nhỏ; hãy tính thể tích bể cạnh 6 dm rồi lấy hiệu.","en":"72 dm³ is the water already available; compute the 6 dm tank's volume and subtract."}},
            {"vi":"Tràn ra ngoài vì hai bể ghép lại lớn hơn","en":"Overflows because two tanks together hold more","loi":{"vi":"Hãy so sánh tổng 8 + 64 trên biểu đồ với 6³ = 216 dm³.","en":"Compare the chart total 8 + 64 with 6³ = 216 dm³."}}],
          {"vi":"Hai bể nhỏ chứa 8 + 64 = 72 dm³. Bể cạnh 6 dm chứa 6³ = 216 dm³, nên đổ sang còn thiếu 216 − 72 = 144 dm³.","en":"The two small tanks hold 8 + 64 = 72 dm³. The 6 dm tank holds 6³ = 216 dm³, leaving 216 − 72 = 144 dm³ empty."},
          {"loai":"cot","vach":8,"donVi":{"vi":"dm³","en":"dm³"},"alt":{"vi":"Biểu đồ cột thể tích nước: Bể 2 dm là 8 dm³, Bể 4 dm là 64 dm³","en":"Bar chart of water volumes: 2 dm tank is 8 dm³, 4 dm tank is 64 dm³"},"cot":[{"nhan":{"vi":"Bể 2 dm","en":"2 dm tank"},"so":8},{"nhan":{"vi":"Bể 4 dm","en":"4 dm tank"},"so":64}]}),
        q("m8-cb-apply-tt2", "m8-cubes", 1,
          {"vi":"Minh ghép khít 27 khối gỗ lập phương cạnh x (cm) thành một khối lập phương lớn. Cạnh khối lớn dài bao nhiêu?","en":"Minh fits 27 wooden cubes of side x (cm) together into one large cube. How long is the side of the large cube?"},
          {"vi":"3x (cm)","en":"3x (cm)"},
          [{"vi":"27x (cm)","en":"27x (cm)","loi":{"vi":"Con thử x = 1: khối lớn cạnh 27 cm cần bao nhiêu khối nhỏ?","en":"Try x = 1: how many small cubes would a side of 27 cm need?"}},
            {"vi":"9x (cm)","en":"9x (cm)","loi":{"vi":"Con thử x = 1: khối lớn cạnh 9 cm cần bao nhiêu khối nhỏ?","en":"Try x = 1: how many small cubes would a side of 9 cm need?"}},
            {"vi":"x + 3 (cm)","en":"x + 3 (cm)","loi":{"vi":"Con thử x = 1: khối lớn cạnh 4 cm cần bao nhiêu khối nhỏ?","en":"Try x = 1: how many small cubes would a side of 4 cm need?"}}],
          {"vi":"Thể tích khối lớn là 27x³ = 3³ · x³ = (3x)³ nên cạnh dài 3x (cm). Dọc mỗi cạnh có 3 khối nhỏ.","en":"The volume is 27x³ = 3³ · x³ = (3x)³, so the side is 3x (cm). There are 3 small cubes along each side."}),
        q("m8-fc-common-tt1", "m8-factoring", 1,
          {"vi":"Trường đặt 15 bộ đồng phục, giá từng món trong một bộ ghi ở bảng sau. Đặt nhân tử chung 15 để tính nhanh, tổng tiền cả 15 bộ là bao nhiêu?","en":"A school orders 15 uniform sets, with per-set item prices listed below. Factoring out 15 to calculate quickly, what is the total cost?"},
          {"vi":"3 000 nghìn đồng","en":"3 000 thousand VND"},
          [{"vi":"2 700 nghìn đồng","en":"2 700 thousand VND","loi":{"vi":"Hãy kiểm tra lại xem đã cộng đủ cả ba món trong một bộ đồng phục chưa.","en":"Check whether all three items in one uniform set were added."}},
            {"vi":"3 300 nghìn đồng","en":"3 300 thousand VND","loi":{"vi":"Hãy cộng lại giá một bộ: 115 + 65 + 20 ra một số tròn trăm rất gọn.","en":"Re-add one set's price: 115 + 65 + 20 gives a clean round hundred."}},
            {"vi":"215 nghìn đồng","en":"215 thousand VND","loi":{"vi":"15 là số bộ đồng phục cần nhân với giá một bộ, không phải cộng thêm vào giá.","en":"15 is the number of sets to multiply by one set's price, not to add."}}],
          {"vi":"Tổng tiền là 15 · 115 + 15 · 65 + 15 · 20 = 15 · (115 + 65 + 20) = 15 · 200 = 3 000 (nghìn đồng).","en":"Total cost is 15 · (115 + 65 + 20) = 15 · 200 = 3 000 thousand VND."},
          {"loai":"bang","cot":[{"vi":"Món đồ","en":"Item"},{"vi":"Giá (nghìn)","en":"Price (k)"}],"hang":[[{"vi":"Áo sơ mi","en":"Shirt"},{"vi":"115","en":"115"}],[{"vi":"Quần dài","en":"Pants"},{"vi":"65","en":"65"}],[{"vi":"Cà vạt","en":"Tie"},{"vi":"20","en":"20"}]],"alt":{"vi":"Bảng giá một bộ đồng phục (nghìn đồng): Áo sơ mi 115, Quần dài 65, Cà vạt 20","en":"Uniform price table (thousand VND): Shirt 115, Pants 65, Tie 20"}}),
        q("m8-fc-common-tt2", "m8-factoring", 3,
          {"vi":"Một tấm bạt hình chữ nhật có diện tích 8x² + 4x (dm²). Minh phân tích đa thức thành nhân tử để tìm hai cạnh như sơ đồ dưới đây. Minh sai ở đâu?","en":"A rectangular tarp has area 8x² + 4x (dm²). Minh factored the polynomial below to find its two sides. Where is Minh wrong?"},
          {"vi":"Bỏ mất số 1 trong ngoặc khi đặt nhân tử chung 4x","en":"Dropped the 1 inside parentheses when factoring out 4x"},
          [{"vi":"Chọn nhân tử chung 4x thay vì chỉ đặt 2x","en":"Chose 4x as the common factor instead of 2x","loi":{"vi":"8x² và 4x đều chia hết cho 4x nên chọn 4x là được. Con thay x = 2 vào ô đầu và ô cuối rồi so hai kết quả.","en":"Both 8x² and 4x are divisible by 4x, so 4x is a good choice. Put x = 2 into the first and last boxes and compare the results."}},
            {"vi":"Tách nhầm 8x² thành 4x · 2x thay vì 4x · 4x","en":"Split 8x² as 4x · 2x instead of 4x · 4x","loi":{"vi":"4x · 2x đúng bằng 8x². Con thay x = 2 vào ô đầu và ô cuối rồi so hai kết quả.","en":"4x · 2x is indeed 8x². Put x = 2 into the first and last boxes and compare the results."}},
            {"vi":"Phải đổi dấu cộng thành dấu trừ trước 4x","en":"Must change the plus sign before 4x to a minus","loi":{"vi":"Hai hạng tử đều mang dấu cộng, không có lí do đổi dấu. Con thay x = 2 vào ô đầu và ô cuối rồi so hai kết quả.","en":"Both terms are positive, so there is no reason to change a sign. Put x = 2 into the first and last boxes and compare the results."}}],
          {"vi":"Vì 4x = 4x · 1 nên 8x² + 4x = 4x(2x + 1). Thử x = 2: 32 + 8 = 40 = 8 · 5, còn 4x(2x) chỉ bằng 32.","en":"Since 4x = 4x · 1, 8x² + 4x = 4x(2x + 1). Testing x = 2 gives 40 = 8 · 5, whereas 4x(2x) gives 32."},
          {"loai":"day","o":[{"vi":"8x² + 4x","en":"8x² + 4x"},{"vi":"4x · 2x + 4x","en":"4x · 2x + 4x"},{"vi":"4x(2x)","en":"4x(2x)"}],"alt":{"vi":"Sơ đồ đặt nhân tử chung: 8x² + 4x → 4x · 2x + 4x → 4x(2x)","en":"Factoring flow: 8x² + 4x → 4x · 2x + 4x → 4x(2x)"}}),
        q("m8-fc-group-tt1", "m8-factoring", 0,
          {"vi":"Một mảnh sân gồm bốn ô có tổng diện tích x² + 3x + xy + 3y (m²), với x và y dương. Dạng tích nào biểu thị hai kích thước dài và rộng của mảnh sân?","en":"A four-section yard has total area x² + 3x + xy + 3y (m²), with x and y positive. Which factored form shows its length and width?"},
          {"vi":"(x + 3)(x + y)","en":"(x + 3)(x + y)"},
          [{"vi":"(x + 3)(x − y)","en":"(x + 3)(x − y)","loi":{"vi":"Mọi hạng tử trong diện tích đều mang dấu cộng nên hai thừa số không thể chứa dấu trừ; thử x = 4, y = 2.","en":"All terms in the area are positive so neither factor has a minus; test x = 4, y = 2."}},
            {"vi":"(x + y)(x + 3y)","en":"(x + y)(x + 3y)","loi":{"vi":"Thử nhân ngược hai ngoặc sẽ xuất hiện 3y², không có trong đa thức đề bài.","en":"Expanding this product creates a 3y² term not present in the prompt."}},
            {"vi":"(x + 3)(x + 3y)","en":"(x + 3)(x + 3y)","loi":{"vi":"Khi nhóm xy + 3y và đặt y ra ngoài, trong ngoặc còn (x + 3); thử x = 4, y = 2.","en":"Factoring y from xy + 3y leaves (x + 3) inside; test x = 4, y = 2."}}],
          {"vi":"Nhóm hai cặp: x(x + 3) + y(x + 3) = (x + 3)(x + y). Thử x = 4, y = 2: 42 = 7 · 6.","en":"Grouping gives x(x + 3) + y(x + 3) = (x + 3)(x + y). Testing x = 4, y = 2 gives 42 = 7 · 6."}),
        q("m8-fc-group-tt2", "m8-factoring", 2,
          {"vi":"Một bảng quảng cáo có diện tích x² + 2x − 3x − 6 (dm²), với x lớn hơn 3. Bốn bạn nhóm hạng tử để viết về dạng tích như bảng. Bạn nào làm đúng?","en":"A billboard has area x² + 2x − 3x − 6 (dm²), with x greater than 3. Four students factored it by grouping below. Who is right?"},
          {"vi":"Hà","en":"Ha"},
          [{"vi":"Khánh","en":"Khanh","loi":{"vi":"Tích 2 · 3 = +6, ngược dấu với hạng tử −6 trong đa thức ban đầu.","en":"2 · 3 = +6, opposite in sign to −6 in the original polynomial."}},
            {"vi":"Linh","en":"Linh","loi":{"vi":"Tích (−2) · (−3) = +6, không khớp với −6; thử x = 5 để đối chiếu.","en":"(−2) · (−3) = +6, which does not match −6; test x = 5."}},
            {"vi":"Ngọc","en":"Ngoc","loi":{"vi":"Nhân ra cho x² + x − 6, còn đa thức ban đầu thu gọn là x² − x − 6; thử x = 5.","en":"Expanding gives x² + x − 6, whereas the original simplifies to x² − x − 6; test x = 5."}}],
          {"vi":"x(x + 2) − 3(x + 2) = (x + 2)(x − 3). Chỉ Hà làm đúng. Thử x = 5: 25 + 10 − 15 − 6 = 14 và 7 · 2 = 14.","en":"x(x + 2) − 3(x + 2) = (x + 2)(x − 3). Only Ha is right. Testing x = 5 gives 14 = 7 · 2."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Dạng tích","en":"Factored form"}],"hang":[[{"vi":"Hà","en":"Ha"},{"vi":"(x + 2)(x − 3)","en":"(x + 2)(x − 3)"}],[{"vi":"Khánh","en":"Khanh"},{"vi":"(x + 2)(x + 3)","en":"(x + 2)(x + 3)"}],[{"vi":"Linh","en":"Linh"},{"vi":"(x − 2)(x − 3)","en":"(x − 2)(x − 3)"}],[{"vi":"Ngọc","en":"Ngoc"},{"vi":"(x − 2)(x + 3)","en":"(x − 2)(x + 3)"}]],"alt":{"vi":"Bảng kết quả phân tích x² + 2x − 3x − 6: Hà (x + 2)(x − 3), Khánh (x + 2)(x + 3), Linh (x − 2)(x − 3), Ngọc (x − 2)(x + 3)","en":"Factoring table for x² + 2x − 3x − 6: Ha (x + 2)(x − 3), Khanh (x + 2)(x + 3), Linh (x − 2)(x − 3), Ngoc (x − 2)(x + 3)"}}),
        q("m8-fc-apply-tt1", "m8-factoring", 2,
          {"vi":"Giải cầu lông có n đội, hai đội bất kì gặp nhau hai trận, nên cả giải có n² − n trận. Ban tổ chức xếp đủ 30 trận. Giải có mấy đội?","en":"In a badminton league with n teams, every pair plays twice, so there are n² − n matches. The organisers schedule 30 matches. How many teams are there?"},
          {"vi":"6 đội","en":"6 teams"},
          [{"vi":"5 đội","en":"5 teams","loi":{"vi":"Con thay n = 5 vào n² − n rồi so với 30.","en":"Put n = 5 into n² − n and compare with 30."}},
            {"vi":"15 đội","en":"15 teams","loi":{"vi":"Con thay n = 15 vào n² − n: số trận có hợp với 30 không?","en":"Put n = 15 into n² − n: does the number of matches fit 30?"}},
            {"vi":"7 đội","en":"7 teams","loi":{"vi":"Con thay n = 7 vào n² − n rồi so với 30.","en":"Put n = 7 into n² − n and compare with 30."}}],
          {"vi":"n² − n = n(n − 1) là tích của hai số liền nhau. 30 = 6 · 5 nên n = 6. Thử lại: 36 − 6 = 30.","en":"n² − n = n(n − 1) is a product of two consecutive numbers. 30 = 6 · 5, so n = 6. Check: 36 − 6 = 30."}),
        q("m8-fc-apply-tt2", "m8-factoring", 0,
          {"vi":"Một sân hình vuông có diện tích x² + 10x + 25 (m²), x dương. Người ta căng dây quanh sân đúng một vòng. Cần bao nhiêu mét dây?","en":"A square yard has area x² + 10x + 25 (m²), x positive. A rope goes around it exactly once. How many metres of rope are needed?"},
          {"vi":"4x + 20 (m)","en":"4x + 20 (m)"},
          [{"vi":"x + 5 (m)","en":"x + 5 (m)","loi":{"vi":"Biểu thức này mới là một cạnh. Con đi một vòng quanh sân xem qua mấy cạnh.","en":"This is only one side. Walk around the yard: how many sides do you pass?"}},
            {"vi":"4x + 5 (m)","en":"4x + 5 (m)","loi":{"vi":"Con thử x = 5: sân rộng 100 m². Con tính độ dài một vòng rồi so.","en":"Try x = 5: the yard is 100 m². Find the distance around it and compare."}},
            {"vi":"2x + 10 (m)","en":"2x + 10 (m)","loi":{"vi":"Con thử x = 5: sân rộng 100 m². Con tính độ dài một vòng rồi so.","en":"Try x = 5: the yard is 100 m². Find the distance around it and compare."}}],
          {"vi":"x² + 10x + 25 = (x + 5)² nên cạnh sân là x + 5 (m). Một vòng dài 4(x + 5) = 4x + 20 (m). Thử x = 5: cạnh 10 m, một vòng 40 m.","en":"x² + 10x + 25 = (x + 5)², so the side is x + 5 (m). Once around is 4(x + 5) = 4x + 20 (m). Check x = 5: side 10 m, around 40 m."}),
        q("m8-fa-cond-tt1", "m8-fractions-alg", 3,
          {"vi":"Bảng ghi bốn phân thức tính thời gian đi (giờ) theo tốc độ v (km/h). Khi v = 5, phân thức nào không xác định?","en":"The table shows four fractions for travel time (hours) using the speed v (km/h). When v = 5, which fraction is undefined?"},
          {"vi":"Tuyến 1","en":"Route 1"},
          [{"vi":"Tuyến 2","en":"Route 2","loi":{"vi":"Tại v = 5, mẫu thức v + 5 bằng 10 khác 0 nên phân thức này vẫn xác định.","en":"At v = 5, the denominator v + 5 equals 10, so this fraction is defined."}},
            {"vi":"Tuyến 3","en":"Route 3","loi":{"vi":"Tại v = 5, tử thức bằng 0 nhưng mẫu thức là 10 khác 0 nên phân thức vẫn xác định và bằng 0.","en":"At v = 5, the numerator is 0 while the denominator is 10, so the fraction is defined and equals 0."}},
            {"vi":"Tuyến 4","en":"Route 4","loi":{"vi":"Tại v = 5, mẫu thức v² + 5 bằng 30 khác 0 nên phân thức vẫn xác định.","en":"At v = 5, the denominator v² + 5 equals 30, so this fraction is defined."}}],
          {"vi":"Phân thức không xác định khi mẫu bằng 0. Tại v = 5, chỉ mẫu của Tuyến 1 là 5 − 5 = 0, còn ba tuyến kia đều có mẫu khác 0.","en":"A fraction is undefined when its denominator is 0. At v = 5, only Route 1 has 5 − 5 = 0 in the denominator."},
          {"loai":"bang","cot":[{"vi":"Tuyến","en":"Route"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Tuyến 1","en":"Route 1"},{"vi":"120/(v − 5)","en":"120/(v − 5)"}],[{"vi":"Tuyến 2","en":"Route 2"},{"vi":"120/(v + 5)","en":"120/(v + 5)"}],[{"vi":"Tuyến 3","en":"Route 3"},{"vi":"(v − 5)/10","en":"(v − 5)/10"}],[{"vi":"Tuyến 4","en":"Route 4"},{"vi":"120/(v² + 5)","en":"120/(v² + 5)"}]],"alt":{"vi":"Bảng phân thức thời gian: Tuyến 1 là 120/(v − 5), Tuyến 2 là 120/(v + 5), Tuyến 3 là (v − 5)/10, Tuyến 4 là 120/(v² + 5)","en":"Table of time fractions: Route 1 is 120/(v − 5), Route 2 is 120/(v + 5), Route 3 is (v − 5)/10, Route 4 is 120/(v² + 5)"}}),
        q("m8-fa-cond-tt2", "m8-fractions-alg", 1,
          {"vi":"Quỹ dã ngoại 800 nghìn đồng chia đều cho (x − k) học sinh, với x là sĩ số và k là số bạn vắng. Biết x = 20 nhưng chưa biết k, phân thức 800/(x − k) có chắc chắn xác định không?","en":"An 800 thousand VND trip fund is split among (x − k) students, where x is class size and k is absent count. With x = 20 and k unknown, is 800/(x − k) definitely defined?"},
          {"vi":"Chưa đủ dữ kiện vì chưa biết k có khác 20 không","en":"Not enough data without knowing if k differs from 20"},
          [{"vi":"Chắc chắn xác định vì sĩ số 20 là số dương lớn hơn 0","en":"Definitely defined because class size 20 is positive","loi":{"vi":"Điều kiện xác định phụ thuộc toàn bộ mẫu (x − k), không chỉ riêng x; hãy thử k = 20.","en":"Being defined depends on the entire denominator (x − k), not x alone; try k = 20."}},
            {"vi":"Chắc chắn xác định vì tử số 800 khác 0","en":"Definitely defined because the numerator 800 is nonzero","loi":{"vi":"Phân thức xác định hay không phụ thuộc vào mẫu thức khác 0, không phụ thuộc tử thức.","en":"Whether a fraction is defined depends on its denominator being nonzero, not its numerator."}},
            {"vi":"Chắc chắn không xác định vì mẫu có chứa phép trừ","en":"Definitely undefined because the denominator has a minus","loi":{"vi":"Mẫu chứa phép trừ vẫn xác định bình thường khi hiệu khác 0; hãy thử k = 2.","en":"A denominator with subtraction is defined whenever the difference is nonzero; try k = 2."}}],
          {"vi":"Với x = 20, mẫu thức là 20 − k. Nếu k = 20 thì mẫu bằng 0 (không xác định); nếu k khác 20 (như k = 2) thì mẫu khác 0 (xác định).","en":"For x = 20, the denominator is 20 − k. It is 0 (undefined) if k = 20, and nonzero (defined) if k differs from 20."}),
        q("m8-fa-equal-tt1", "m8-fractions-alg", 1,
          {"vi":"Một ca nô đi quãng đường 48 km với tốc độ 2v (km/h), với v dương, hết 48/(2v) giờ. Phân thức nào dưới đây bằng 48/(2v)?","en":"A boat travels 48 km at speed 2v (km/h), with v positive, taking 48/(2v) hours. Which fraction below equals 48/(2v)?"},
          {"vi":"24/v","en":"24/v"},
          [{"vi":"46/v","en":"46/v","loi":{"vi":"Ta phải chia cả tử và mẫu cho cùng một nhân tử chung khác 0, không phải trừ đi 2; thử v = 6.","en":"Divide both numerator and denominator by a common nonzero factor, do not subtract 2; test v = 6."}},
            {"vi":"24/(2v)","en":"24/(2v)","loi":{"vi":"Cách này mới chia tử cho 2 mà giữ nguyên mẫu; thử thay v = 6 để so sánh.","en":"This divided only the numerator by 2 and left the denominator unchanged; test v = 6."}},
            {"vi":"96/v","en":"96/v","loi":{"vi":"Tử nhân 2 còn mẫu chia 2 khiến giá trị phân thức gấp 4 lần ban đầu; thử v = 6.","en":"Multiplying the numerator by 2 while dividing the denominator by 2 quadruples the value; test v = 6."}}],
          {"vi":"Chia cả tử và mẫu của 48/(2v) cho 2 ta được 24/v. Thử v = 6: 48/12 = 4 và 24/6 = 4.","en":"Dividing numerator and denominator of 48/(2v) by 2 gives 24/v. Testing v = 6 gives 48/12 = 4 = 24/6."}),
        q("m8-fa-equal-tt2", "m8-fractions-alg", 3,
          {"vi":"Hai bình nước chanh pha như bảng, x dương. Phần si-rô so với cả bình của hai bình thế nào?","en":"Two jugs of lemon drink are mixed as shown, x positive. How do the syrup shares of the whole jugs compare?"},
          {"vi":"Bằng nhau, đều là 1/4 bình","en":"Equal, both 1/4 of the jug"},
          [{"vi":"Bằng nhau, đều là 1/3 bình","en":"Equal, both 1/3 of the jug","loi":{"vi":"Con đọc lại: đề so si-rô với cả bình. Cả bình gồm những gì?","en":"Read again: syrup is compared with the whole jug. What is in the whole jug?"}},
            {"vi":"Bình 2 nhiều hơn vì có 5 cốc","en":"Jug 2 has more because it has 5 cups","loi":{"vi":"Đề hỏi phần của cả bình, không hỏi số cốc. Con thử x = 2 rồi viết phân số của mỗi bình.","en":"The question is about the share, not the number of cups. Try x = 2 and write a fraction for each jug."}},
            {"vi":"Chưa biết được vì chưa biết x","en":"Cannot tell without knowing x","loi":{"vi":"Con thử x = 1 rồi x = 2 cho bình 1. Phần si-rô có thay đổi không?","en":"Try x = 1, then x = 2 for jug 1. Does the syrup share change?"}}],
          {"vi":"Bình 1: x/(x + 3x) = x/(4x) = 1/4, với mọi x dương. Bình 2: 5/(5 + 15) = 5/20 = 1/4. Hai phần bằng nhau.","en":"Jug 1: x/(x + 3x) = x/(4x) = 1/4 for every positive x. Jug 2: 5/(5 + 15) = 5/20 = 1/4. The shares are equal."},
          {"loai":"bang","cot":[{"vi":"Bình","en":"Jug"},{"vi":"Si-rô","en":"Syrup"},{"vi":"Nước","en":"Water"}],"hang":[[{"vi":"Bình 1","en":"Jug 1"},{"vi":"x cốc","en":"x cups"},{"vi":"3x cốc","en":"3x cups"}],[{"vi":"Bình 2","en":"Jug 2"},{"vi":"5 cốc","en":"5 cups"},{"vi":"15 cốc","en":"15 cups"}]],"alt":{"vi":"Bảng ba cột: bình 1 có x cốc si-rô, 3x cốc nước; bình 2 có 5 cốc si-rô, 15 cốc nước.","en":"Three-column table: jug 1 has x cups of syrup and 3x cups of water; jug 2 has 5 cups of syrup and 15 cups of water."}}),
        q("m8-fa-apply-tt1", "m8-fractions-alg", 0,
          {"vi":"Sân hình chữ nhật có diện tích x² − 9 (m²), một cạnh dài x + 3 (m), x lớn hơn 3. Chi tính cạnh kia như sơ đồ. Chi sai ở đâu?","en":"A rectangular yard has area x² − 9 (m²) and one side x + 3 (m), x greater than 3. Chi finds the other side as shown. Where is Chi wrong?"},
          {"vi":"Rút gọn x khi tử và mẫu chưa viết thành dạng tích","en":"Canceled x before factoring the numerator and denominator"},
          [{"vi":"Không thể rút gọn phân thức khi tử thức có x²","en":"Cannot simplify a fraction when the numerator has x²","loi":{"vi":"Có x² ở tử thì phân thức vẫn có thể rút gọn được. Con thay x = 5 vào ô đầu và ô cuối rồi so hai kết quả.","en":"A fraction with x² on top can still be simplified. Put x = 5 into the first and last boxes and compare the results."}},
            {"vi":"Phải gạch thêm số 9 và số 3 để còn x","en":"Should also cancel 9 with 3 to leave x","loi":{"vi":"Gạch thêm số thì kết quả càng khác. Con thay x = 5 vào ô đầu và ô cuối rồi so hai kết quả.","en":"Crossing out more numbers only changes the value further. Put x = 5 into the first and last boxes and compare the results."}},
            {"vi":"Mẫu thức x + 3 không có nhân tử chung nào với tử thức","en":"The denominator x + 3 shares no factor with the numerator","loi":{"vi":"Con viết tử thành tích hai thừa số rồi so với mẫu xem có gì giống nhau.","en":"Write the numerator as a product of two factors and compare it with the denominator."}}],
          {"vi":"Chỉ được rút gọn nhân tử chung sau khi phân tích thành tích: (x − 3)(x + 3)/(x + 3) = x − 3. Thử x = 5: 16/8 = 2, khác −4/3.","en":"Only common factors cancel after factoring: (x − 3)(x + 3)/(x + 3) = x − 3. At x = 5, 16/8 = 2, not −4/3."},
          {"loai":"day","o":[{"vi":"(x² − 9)/(x + 3)","en":"(x² − 9)/(x + 3)"},{"vi":"Gạch x ở tử và mẫu","en":"Cross out x top and bottom"},{"vi":"(x − 9)/3","en":"(x − 9)/3"}],"alt":{"vi":"Sơ đồ rút gọn phân thức: (x² − 9)/(x + 3) → Gạch x ở tử và mẫu → (x − 9)/3","en":"Simplification flow: (x² − 9)/(x + 3) → Cross out x top and bottom → (x − 9)/3"}}),
        q("m8-fa-apply-tt2", "m8-fractions-alg", 2,
          {"vi":"Hộp có x² + 4x viên kẹo, chia đều vừa hết cho x bạn. Mỗi bạn được 15 viên. Có bao nhiêu bạn?","en":"A box has x² + 4x sweets, shared equally among x children with none left. Each child gets 15 sweets. How many children are there?"},
          {"vi":"11 bạn","en":"11 children"},
          [{"vi":"15 bạn","en":"15 children","loi":{"vi":"Con thử x = 15: hộp có bao nhiêu viên, mỗi bạn được mấy viên?","en":"Try x = 15: how many sweets are in the box, and how many does each child get?"}},
            {"vi":"19 bạn","en":"19 children","loi":{"vi":"Con thử x = 19: hộp có bao nhiêu viên, mỗi bạn được mấy viên?","en":"Try x = 19: how many sweets are in the box, and how many does each child get?"}},
            {"vi":"4 bạn","en":"4 children","loi":{"vi":"Con thử x = 4: hộp có bao nhiêu viên, mỗi bạn được mấy viên?","en":"Try x = 4: how many sweets are in the box, and how many does each child get?"}}],
          {"vi":"Mỗi bạn được (x² + 4x)/x = x(x + 4)/x = x + 4 viên. x + 4 = 15 nên x = 11. Thử lại: 121 + 44 = 165 và 165 : 11 = 15.","en":"Each child gets (x² + 4x)/x = x(x + 4)/x = x + 4 sweets. x + 4 = 15, so x = 11. Check: 121 + 44 = 165 and 165 : 11 = 15."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);
