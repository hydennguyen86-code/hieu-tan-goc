/* Bộ luyện Toán 6 ước lượng, thử lại và chọn cách làm, phần 1: 22 kĩ năng, mỗi kĩ năng 2 câu (tt7: kết quả này có hợp lí không; tt8: chọn cách làm đúng, chưa cần ra kết quả).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoa5-toan6-uoc-luong.test.js.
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
    'tranh': function (h) {
      var s = '', y = 62, X = 168, icon = function (x, yy, half) { return half ? '<path d="M' + x + ' ' + (yy - 11) + ' A11 11 0 0 0 ' + x + ' ' + (yy + 11) + ' Z" fill="#4ade80" stroke="#166534" stroke-width="2" data-part="half"/>' : '<circle cx="' + x + '" cy="' + yy + '" r="11" fill="#4ade80" stroke="#166534" stroke-width="2" data-part="icon"/>'; };
      s += icon(30, 30).replace('data-part="icon"', 'data-part="key"') + sw(50, 37, { vi: '= ' + String(h.moiHinh).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ' + two(h.vat).vi, en: '= ' + String(h.moiHinh).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ' + two(h.vat).en }, 'start') + ln(12, 52, 388, 52, LINE, 1.5);
      h.hang.forEach(function (r) {
        var m = rows(r.nhan, 13), H = Math.max(40, m * 23 + 10), i;
        s += label(16, y + H / 2 + 7 - (m - 1) * 11.5, r.nhan, 13, 'start');
        for (i = 0; i < Math.floor(r.soHinh); i++) s += icon(X + 14 + i * 27, y + H / 2);
        if (r.soHinh % 1) s += icon(X + 14 + i * 27, y + H / 2, true);
        y += H; s += ln(12, y, 388, y, '#cbd5e1', 1.5);
      });
      return [y + 14, s];
    },
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; }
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
  var GOAL = { vi: 'Con chưa cần tính hết. Hãy nghĩ xem kết quả có hợp lí không, hoặc cách làm nào đúng.', en: 'You need not work everything out. Decide if a result is reasonable, or which method is right.' };

  KL.toan6UocLuong1Drills = [
    {
      id: "toan6-ul-tap-hop-tu-nhien", title: {"vi":"Toán 6 · Ước lượng, thử lại: tập hợp và phép tính với số tự nhiên","en":"Maths 6 · Estimate and check: sets and operations with natural numbers"}, goal: GOAL,
      levels: [
        lv("m6-st-sets", "Dùng kí hiệu và hai cách viết tập hợp", "Set symbols and two ways to describe a set"),
        lv("m6-st-numbers", "Đọc số La Mã và giá trị các hàng", "Roman numerals and place value"),
        lv("m6-wo-props", "Dùng tính chất phép tính để tính nhanh", "Using properties to calculate quickly"),
        lv("m6-wo-divide", "Hiểu và dùng số dư của phép chia", "Understanding and using remainders")
      ],
      questions: [
        q("m6-st-sets-tt7", "m6-sets", 1,
          {"vi":"Cho tập hợp B = {x ∈ ℕ* | x bé hơn 5}. Hà liệt kê B = {0; 1; 2; 3; 4} rồi nói đã viết đủ mọi phần tử. Hà nói đúng hay sai?","en":"Given B = {x ∈ ℕ* | x is less than 5}, Ha lists B = {0, 1, 2, 3, 4} and says it is complete. Is Ha right or wrong?"},
          {"vi":"Sai, vì tập hợp ℕ* không có số 0 nên phải bỏ số 0","en":"Wrong, because ℕ* excludes 0 so 0 must be removed"},
          [{"vi":"Sai, vì tập hợp B phải liệt kê thêm cả số 5 nữa","en":"Wrong, because set B must also include the number 5","loi":{"vi":"Thử kiểm tra xem số 5 có bé hơn 5 không.","en":"Check whether 5 itself is less than 5."}},
            {"vi":"Đúng, vì số 0 là số tự nhiên nên thuộc cả ℕ và ℕ*","en":"Right, because 0 is a natural number in both ℕ and ℕ*","loi":{"vi":"Thử nhắc lại tập hợp ℕ và tập hợp ℕ* khác nhau đúng ở phần tử nào.","en":"Recall the exact single element that distinguishes ℕ from ℕ*."}},
            {"vi":"Đúng, vì mọi số từ 0 đến 4 đều bé hơn 5","en":"Right, because every number from 0 to 4 is less than 5","loi":{"vi":"Thử đọc lại kí hiệu tập hợp đứng sau chữ x.","en":"Re-read which set x must belong to."}}],
          {"vi":"Tập hợp ℕ* chỉ gồm các số tự nhiên khác 0, nên 0 ∉ ℕ*. Liệt kê đúng là B = {1; 2; 3; 4}.","en":"The set ℕ* contains only non-zero natural numbers, so 0 ∉ ℕ*. The correct list is B = {1, 2, 3, 4}."}),
        q("m6-st-sets-tt8", "m6-sets", 3,
          {"vi":"Cho A = {x ∈ ℕ | x chia hết cho 6 và x bé hơn 100}. Muốn biết 48 có thuộc A không, cần kiểm tra điều gì? Bảng ghi bốn cách.","en":"Let A = {x ∈ ℕ | x is divisible by 6 and x is less than 100}. To find out whether 48 belongs to A, what must you check? The table lists four ways."},
          {"vi":"Cách 3","en":"Way 3"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Số 50 cũng bé hơn 100. Số 50 có thuộc A không?","en":"50 is also less than 100. Does 50 belong to A?"}},
            {"vi":"Cách 2","en":"Way 2","loi":{"vi":"Số 120 cũng chia hết cho 6. Số 120 có thuộc A không?","en":"120 is also divisible by 6. Does 120 belong to A?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Đọc lại phần sau dấu gạch đứng: có điều nào nói về số chẵn không?","en":"Read the part after the bar again: does it mention even numbers?"}}],
          {"vi":"Phần tử của A phải thoả mãn cả hai điều kiện. 48 chia hết cho 6 và 48 bé hơn 100, nên 48 ∈ A. Không cần viết hết các phần tử của A.","en":"Elements of A must meet both conditions. 48 is divisible by 6 and less than 100, so 48 ∈ A. There is no need to list all of A."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Kiểm tra","en":"Check"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},{"vi":"bé hơn 100","en":"below 100"}],[{"vi":"Cách 2","en":"Way 2"},{"vi":"chia hết 6","en":"divides by 6"}],[{"vi":"Cách 3","en":"Way 3"},{"vi":"Cả 1 và 2","en":"Both 1 and 2"}],[{"vi":"Cách 4","en":"Way 4"},{"vi":"là số chẵn","en":"is even"}]],"alt":{"vi":"Bảng bốn cách. Cách 1: kiểm tra 48 bé hơn 100. Cách 2: kiểm tra 48 chia hết cho 6. Cách 3: kiểm tra cả hai điều đó. Cách 4: kiểm tra 48 là số chẵn.","en":"Table of four ways. Way 1: check 48 is less than 100. Way 2: check 48 is divisible by 6. Way 3: check both. Way 4: check 48 is even."}}),
        q("m6-st-numbers-tt7", "m6-sets", 0,
          {"vi":"Bảng ghi bốn thẻ số La Mã một bạn tự viết cho các số nhỏ hơn 30. Thẻ nào viết không hợp lệ?","en":"The table lists four Roman numeral cards a student wrote for numbers under 30. Which card is invalid?"},
          {"vi":"Thẻ C vì số 10 viết là X chứ không ghép hai chữ V","en":"Card C because 10 is written X, not two Vs"},
          [{"vi":"Thẻ A vì không được viết hai chữ I liền nhau","en":"Card A because two Is cannot be written in a row","loi":{"vi":"Thử kiểm tra chữ I được viết liền nhau tối đa mấy lần.","en":"Check how many Is may appear in a row."}},
            {"vi":"Thẻ B vì chữ I không được đứng giữa hai chữ X","en":"Card B because I cannot stand between two Xs","loi":{"vi":"Thử tách 19 thành 10 + 9 rồi viết từng phần.","en":"Split 19 into 10 + 9 and write each part."}},
            {"vi":"Thẻ D vì một số La Mã không thể có sáu kí tự","en":"Card D because a Roman numeral cannot have six symbols","loi":{"vi":"Thử tách 28 thành 20 + 8 rồi đếm xem có mấy kí tự.","en":"Split 28 into 20 + 8 and count its symbols."}}],
          {"vi":"XII = 12, XIX = 19 và XXVIII = 28 đều hợp lệ. Riêng VV sai vì số 10 viết là X, không ghép hai chữ V.","en":"XII = 12, XIX = 19, and XXVIII = 28 are valid. VV is invalid because 10 is written as X, never two Vs."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số La Mã","en":"Roman"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},"XII"],[{"vi":"Thẻ B","en":"Card B"},"XIX"],[{"vi":"Thẻ C","en":"Card C"},"VV"],[{"vi":"Thẻ D","en":"Card D"},"XXVIII"]],"alt":{"vi":"Bảng bốn thẻ số La Mã: Thẻ A XII, Thẻ B XIX, Thẻ C VV, Thẻ D XXVIII.","en":"Table of four Roman numeral cards: Card A XII, Card B XIX, Card C VV, Card D XXVIII."}}),
        q("m6-st-numbers-tt8", "m6-sets", 2,
          {"vi":"Muốn so sánh nhanh hai số tự nhiên 85 912 và 86 004 mà không cần đặt tính trừ, cách làm nào đúng?","en":"To compare 85 912 and 86 004 quickly without subtracting, which method is right?"},
          {"vi":"Đếm số chữ số rồi so từng hàng từ trái sang phải","en":"Count digits first, then compare place values from left to right"},
          [{"vi":"So chữ số hàng đơn vị từ phải sang trái trước tiên","en":"Compare the units digits from right to left first","loi":{"vi":"Thử so 29 với 31 xem chữ số hàng đơn vị nào lớn hơn và số nào lớn hơn.","en":"Compare 29 and 31 to see which units digit is larger versus which number is larger."}},
            {"vi":"Cộng tất cả chữ số của mỗi số rồi so hai tổng","en":"Add all digits of each number and compare the sums","loi":{"vi":"Thử tính tổng chữ số của 85 912 và 86 004 rồi đối chiếu xem số nào lớn hơn.","en":"Add the digits of 85 912 and 86 004 and see whether the larger sum matches the larger number."}},
            {"vi":"Tìm chữ số lớn nhất trong mỗi số rồi so sánh","en":"Find the single largest digit in each number and compare","loi":{"vi":"Thử so 19 với 20 theo cách này.","en":"Test this rule on 19 versus 20."}}],
          {"vi":"Hai số đều có 5 chữ số và cùng có 8 ở hàng chục nghìn. Sang hàng nghìn, 6 lớn hơn 5 nên 86 004 lớn hơn 85 912.","en":"Both numbers have 5 digits starting with 8. In the thousands place, 6 exceeds 5, so 86 004 is greater than 85 912."}),
        q("m6-wo-props-tt7", "m6-whole-ops", 2,
          {"vi":"Bảng ghi kết quả tính 39 · 51 của bốn bạn. Chỉ ước lượng, kết quả của bạn nào có thể đúng?","en":"The table shows four students’ answers to 39 · 51. Using only an estimate, whose answer could be right?"},
          {"vi":"Bình","en":"Binh"},
          [{"vi":"An","en":"An","loi":{"vi":"Lấy hai số tròn chục gần 39 và 51 rồi nhân thử.","en":"Take the multiples of ten nearest to 39 and 51 and multiply them."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Riêng 39 · 10 đã được bao nhiêu? So với số của Chi xem.","en":"What is 39 · 10 alone? Compare it with this answer."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"39 · 100 được bao nhiêu? 39 · 51 lớn hơn hay bé hơn số ấy?","en":"What is 39 · 100? Is 39 · 51 more or less than that?"}}],
          {"vi":"39 gần 40, 51 gần 50, nên tích gần 40 · 50 = 2 000. Chỉ 1 989 ở gần 2 000. Cả bốn số đều tận cùng là 9 nên xem chữ số cuối thì không loại được ai.","en":"39 is close to 40 and 51 to 50, so the product is close to 40 · 50 = 2 000. Only 1 989 is near it. All four end in 9, so the last digit rules nobody out."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Kết quả","en":"Answer"}],"hang":[["An","1 459"],[{"vi":"Bình","en":"Binh"},"1 989"],["Chi","239"],[{"vi":"Dũng","en":"Dung"},"5 989"]],"alt":{"vi":"Bảng kết quả: An 1 459, Bình 1 989, Chi 239, Dũng 5 989.","en":"Table of answers: An 1 459, Binh 1 989, Chi 239, Dung 5 989."}}),
        q("m6-wo-props-tt8", "m6-whole-ops", 0,
          {"vi":"Bảng ghi bốn cách biến đổi để tính nhẩm 48 · 25. Cách nào vừa dễ nhẩm vừa giữ đúng giá trị?","en":"The table shows four ways to rewrite 48 · 25 for mental maths. Which way is easy and keeps the same value?"},
          {"vi":"Cách 2","en":"Way 2"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Thử với số nhỏ: 12 · 3 có bằng (10 · 3) · (2 · 3) không?","en":"Try small numbers: does 12 · 3 equal (10 · 3) · (2 · 3)?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"25 bằng 20 cộng 5 hay 20 nhân 5?","en":"Is 25 equal to 20 plus 5 or 20 times 5?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Tính thử 100 : 5 xem có ra 25 không.","en":"Work out 100 : 5. Is it 25?"}}],
          {"vi":"48 = 12 · 4 nên 48 · 25 = 12 · (4 · 25) = 12 · 100 = 1 200. Tách 48 thành 40 + 8 cũng được, nhưng phải cộng hai tích chứ không nhân.","en":"48 = 12 · 4, so 48 · 25 = 12 · (4 · 25) = 12 · 100 = 1 200. Splitting 48 into 40 + 8 also works, but you add the two products, not multiply them."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Biến đổi","en":"Rewrite"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"(40·25)·(8·25)"],[{"vi":"Cách 2","en":"Way 2"},"12·(4·25)"],[{"vi":"Cách 3","en":"Way 3"},"(48·20)·5"],[{"vi":"Cách 4","en":"Way 4"},"48·(100:5)"]],"alt":{"vi":"Bảng bốn cách. Cách 1: (40 · 25) · (8 · 25). Cách 2: 12 · (4 · 25). Cách 3: (48 · 20) · 5. Cách 4: 48 · (100 : 5).","en":"Table of four ways. Way 1: (40 · 25) · (8 · 25). Way 2: 12 · (4 · 25). Way 3: (48 · 20) · 5. Way 4: 48 · (100 : 5)."}}),
        q("m6-wo-divide-tt7", "m6-whole-ops", 3,
          {"vi":"Biểu đồ ghi số dư tìm được của bốn bạn khi thực hiện các phép chia có cùng số chia là 12. Không cần biết số bị chia, bài của bạn nào chắc chắn sai?","en":"The chart shows remainders found by four students when dividing by 12. Without knowing the dividends, whose work is definitely wrong?"},
          {"vi":"Chi vì số dư 15 lớn hơn số chia 12","en":"Chi because remainder 15 is greater than divisor 12"},
          [{"vi":"An vì số dư 9 lớn hơn một nửa số chia 12","en":"An because remainder 9 is over half of divisor 12","loi":{"vi":"Thử chia 21 cho 12 xem thương bằng mấy và số dư bằng mấy.","en":"Divide 21 by 12 to see the quotient and remainder."}},
            {"vi":"Bình vì số dư 6 là ước của số chia 12","en":"Binh because remainder 6 is a divisor of 12","loi":{"vi":"Thử chia 18 cho 12 xem số dư là bao nhiêu.","en":"Divide 18 by 12 to check the remainder."}},
            {"vi":"Dũng vì số dư 3 là số lẻ còn 12 là số chẵn","en":"Dung because remainder 3 is odd while 12 is even","loi":{"vi":"Thử chia 15 cho 12 xem số dư là lẻ hay chẵn.","en":"Divide 15 by 12 to check."}}],
          {"vi":"Trong phép chia có dư, số dư luôn bé hơn số chia. Khi chia cho 12, số dư chỉ có thể từ 0 đến 11, nên số dư 15 của Chi chắc chắn sai.","en":"In division with remainder, the remainder must be less than the divisor. Dividing by 12 allows remainders 0 to 11 only, so Chi's 15 is impossible."},
          {"loai":"cot","donVi":{"vi":"số dư","en":"remainder"},"vach":3,"cot":[{"so":9,"nhan":{"vi":"An","en":"An"}},{"so":6,"nhan":{"vi":"Bình","en":"Binh"}},{"so":15,"nhan":{"vi":"Chi","en":"Chi"}},{"so":3,"nhan":{"vi":"Dũng","en":"Dung"}}],"alt":{"vi":"Biểu đồ cột số dư khi chia cho 12: An 9, Bình 6, Chi 15, Dũng 3.","en":"Bar chart of remainders when dividing by 12: An 9, Binh 6, Chi 15, Dung 3."}}),
        q("m6-wo-divide-tt8", "m6-whole-ops", 1,
          {"vi":"Đóng 158 quyển vở vào các bó 15 quyển, Khoa chia ra thương là 10 và số dư là 8. Cách nào thử lại đầy đủ và đúng nhất kết quả của Khoa?","en":"Packing 158 notebooks into bundles of 15, Khoa gets quotient 10 and remainder 8. Which check fully verifies Khoa's result?"},
          {"vi":"Kiểm tra 8 bé hơn 15 và 15 · 10 + 8 bằng 158","en":"Check 8 is less than 15 and 15 · 10 + 8 equals 158"},
          [{"vi":"Chỉ cần kiểm tra 15 · 10 + 8 bằng 158 là đủ","en":"Just check that 15 · 10 + 8 equals 158 and stop","loi":{"vi":"Thử xem 15 · 9 + 23 cũng bằng 158 nhưng thương 9, dư 23 có đúng không.","en":"Note 15 · 9 + 23 also equals 158, yet is remainder 23 valid?"}},
            {"vi":"Tính 15 · 8 + 10 xem có bằng 158 hay không","en":"Compute 15 · 8 + 10 to see if it equals 158","loi":{"vi":"Thử nhớ trong a = b·q + r thì b nhân với số nào.","en":"Recall whether the divisor b multiplies the quotient q or the remainder r."}},
            {"vi":"Lấy 158 − 10 rồi chia cho 8 xem có ra 15 không","en":"Take 158 − 10 and divide by 8 to check for 15","loi":{"vi":"Thử kiểm tra xem 158 bớt đi số quyển lẻ (số dư) thì chia hết cho số nào.","en":"Check which part must be subtracted from 158 to get a multiple of 15."}}],
          {"vi":"Cần kiểm tra đủ hai điều kiện: số dư bé hơn số chia (8 bé hơn 15) và 15·10 + 8 = 158.","en":"Verifying division with remainder requires both: remainder less than divisor (8 less than 15) and divisor · quotient + remainder = dividend (15 · 10 + 8 = 158)."})
      ]
    },
    {
      id: "toan6-ul-luy-thua-chia-het", title: {"vi":"Toán 6 · Ước lượng, thử lại: luỹ thừa và tính chia hết","en":"Maths 6 · Estimate and check: powers and divisibility"}, goal: GOAL,
      levels: [
        lv("m6-pw-def", "Phân biệt cơ số và số mũ", "Telling the base from the exponent"),
        lv("m6-pw-rules", "Tính với luỹ thừa đúng thứ tự", "Working with powers in the right order"),
        lv("m6-pw-apply", "Dùng luỹ thừa cho số lớn và việc lặp lại", "Powers for large numbers and repeated steps"),
        lv("m6-dv-rules", "Dùng dấu hiệu chia hết cho 2, 3, 5, 9", "Divisibility tests for 2, 3, 5 and 9"),
        lv("m6-dv-prop", "Xét tính chia hết của một tổng, một tích", "Divisibility of sums and products"),
        lv("m6-dv-apply", "Dùng chia hết để xếp hàng, đóng gói", "Divisibility in rows and packing")
      ],
      questions: [
        q("m6-pw-def-tt7", "m6-powers", 1,
          {"vi":"Biết 2¹⁰ gần bằng 1 000. Hải nói: “Vậy 2²⁰ gần bằng 2 000.” Hải nói đúng hay sai?","en":"You know 2¹⁰ is close to 1 000. Hai says, “So 2²⁰ is close to 2 000.” Is Hai right or wrong?"},
          {"vi":"Sai, vì 2²⁰ = 2¹⁰ · 2¹⁰ nên gần bằng 1 000 000","en":"Wrong, because 2²⁰ = 2¹⁰ · 2¹⁰, which is close to 1 000 000"},
          [{"vi":"Sai, vì 2²⁰ = 2¹⁰ + 10 nên chỉ gần bằng 1 010","en":"Wrong, because 2²⁰ = 2¹⁰ + 10, which is only close to 1 010","loi":{"vi":"Từ 2³ sang 2⁴, giá trị tăng thêm 1 hay gấp lên mấy lần?","en":"From 2³ to 2⁴, does the value go up by 1 or get multiplied?"}},
            {"vi":"Đúng, vì số mũ gấp đôi thì giá trị cũng gấp đôi","en":"Right, because doubling the exponent doubles the value","loi":{"vi":"Thử với số nhỏ: tính 2³ rồi tính 2⁶ và so sánh.","en":"Try small numbers: work out 2³, then 2⁶, and compare."}},
            {"vi":"Đúng, vì 2²⁰ bằng 2 nhân với 2¹⁰","en":"Right, because 2²⁰ equals 2 times 2¹⁰","loi":{"vi":"2 · 2¹⁰ có tất cả bao nhiêu thừa số 2?","en":"How many factors of 2 are there in 2 · 2¹⁰?"}}],
          {"vi":"2²⁰ = 2¹⁰ · 2¹⁰, gần bằng 1 000 · 1 000 = 1 000 000. Muốn gấp đôi 2¹⁰ thì số mũ chỉ tăng thêm 1: 2 · 2¹⁰ = 2¹¹.","en":"2²⁰ = 2¹⁰ · 2¹⁰, close to 1 000 · 1 000 = 1 000 000. To double 2¹⁰, the exponent only goes up by 1: 2 · 2¹⁰ = 2¹¹."}),
        q("m6-pw-def-tt8", "m6-powers", 3,
          {"vi":"Một mã tủ đồ gồm 4 ô, mỗi ô chọn 1 trong 6 chữ cái và được chọn trùng nhau. Cách viết nào biểu diễn đúng tổng số mã có thể tạo ra?","en":"A locker code has 4 slots, each picking 1 of 6 letters, repeats allowed. Which expression correctly shows the total number of possible codes?"},
          {"vi":"Viết luỹ thừa 6⁴ vì mỗi ô đều có 6 cách chọn","en":"Write the power 6⁴ because each slot has 6 choices"},
          [{"vi":"Viết phép nhân 6 · 4 vì có 4 ô và 6 chữ cái","en":"Write 6 · 4 because there are 4 slots and 6 letters","loi":{"vi":"Thử đếm riêng số mã khi chỉ có 2 ô xem là 6 · 2 hay 6 · 6.","en":"Count the codes for just 2 slots to see if it is 6 · 2 or 6 · 6."}},
            {"vi":"Viết luỹ thừa 4⁶ vì 4 ô lặp lại tới 6 lần","en":"Write the power 4⁶ because 4 slots repeat 6 times","loi":{"vi":"Thử kiểm tra khi chỉ có 1 ô thì số mã phải là 6 hay 4.","en":"Check whether 1 slot gives 6 possible codes or 4."}},
            {"vi":"Viết phép cộng 6 + 6 + 6 + 6 cho bốn ô mã","en":"Write 6 + 6 + 6 + 6 for the four code slots","loi":{"vi":"Thử ghép 2 chữ cái cho 2 ô trên giấy để đếm số cặp.","en":"Pair 2 letters across 2 slots on paper to count the pairs."}}],
          {"vi":"Mỗi trong 4 ô có 6 cách chọn nên số mã là tích của 4 thừa số 6: 6 · 6 · 6 · 6 = 6⁴.","en":"Each of the 4 slots has 6 choices, so the total is the product of four 6s: 6 · 6 · 6 · 6 = 6⁴."}),
        q("m6-pw-rules-tt7", "m6-powers", 0,
          {"vi":"Không cần tính ra đáp số, Vy nói: “21² + 3³ chắc chắn lớn hơn 400.” Vy nói đúng hay sai?","en":"Without finding the answer, Vy says, “21² + 3³ must be greater than 400.” Is Vy right or wrong?"},
          {"vi":"Đúng, vì riêng 21² đã lớn hơn 20² = 400","en":"Right, because 21² alone is greater than 20² = 400"},
          [{"vi":"Đúng, vì 21² + 3³ bằng 24⁵ nên rất lớn","en":"Right, because 21² + 3³ equals 24⁵, which is huge","loi":{"vi":"Thử với số nhỏ: 1² + 1³ có bằng 2⁵ không?","en":"Try small numbers: does 1² + 1³ equal 2⁵?"}},
            {"vi":"Sai, vì 21 · 2 + 3 · 3 chỉ bằng 51","en":"Wrong, because 21 · 2 + 3 · 3 is only 51","loi":{"vi":"Viết 21² thành phép nhân thì có những thừa số nào?","en":"Write 21² as a multiplication. What are the factors?"}},
            {"vi":"Sai, vì phải tính ra đáp số thì mới so sánh được","en":"Wrong, because you must work it out before comparing","loi":{"vi":"So 21² với bình phương của một số tròn chục ở gần nó xem sao.","en":"Compare 21² with the square of a nearby multiple of ten."}}],
          {"vi":"21 lớn hơn 20 nên 21² lớn hơn 20² = 400. Cộng thêm 3³ thì càng lớn hơn. Đáp số đúng là 441 + 27 = 468.","en":"21 is greater than 20, so 21² is greater than 20² = 400. Adding 3³ makes it greater still. The exact answer is 441 + 27 = 468."}),
        q("m6-pw-rules-tt8", "m6-powers", 2,
          {"vi":"Bảng ghi bốn cách rút gọn biểu thức 9⁶ : 9² · 9 thành một luỹ thừa. Cách nào thực hiện đúng thứ tự phép tính và quy tắc luỹ thừa?","en":"The table shows four ways to simplify 9⁶ : 9² · 9 into one power. Which way follows both order of operations and exponent rules?"},
          {"vi":"Cách 2 vì làm từ trái sang phải và 9 là 9¹","en":"Way 2 because it goes left to right and 9 equals 9¹"},
          [{"vi":"Cách 1 vì phải làm phép nhân trước rồi mới làm phép chia","en":"Way 1 because multiplication must be done before division","loi":{"vi":"Thử kiểm tra với số nhỏ 16 : 4 · 2 xem làm từ trái sang phải ra mấy.","en":"Test 16 : 4 · 2 from left to right to see what it equals."}},
            {"vi":"Cách 3 vì chia hai luỹ thừa cùng cơ số thì chia số mũ","en":"Way 3 because dividing like bases divides the exponents","loi":{"vi":"Thử viết 2⁶ : 2² thành tích các thừa số 2 rồi rút gọn.","en":"Write 2⁶ : 2² as factors of 2 and cancel."}},
            {"vi":"Cách 4 vì số 9 đứng một mình có số mũ bằng 0","en":"Way 4 because a standalone 9 has exponent 0","loi":{"vi":"Thử nhớ lại 9⁰ bằng mấy và 9¹ bằng mấy rồi đếm lại số thừa số 9.","en":"Recall what 9⁰ and 9¹ equal and recount the factors of 9."}}],
          {"vi":"Chia và nhân cùng mức nên làm từ trái sang phải: 9⁶ : 9² · 9 = 9⁴ · 9¹ = 9⁵ (Cách 2).","en":"Division and multiplication have equal priority, so work left to right: 9⁶ : 9² · 9 = 9⁴ · 9¹ = 9⁵ (Way 2)."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Rút gọn","en":"Work"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"9⁶ : 9³ = 9³"],[{"vi":"Cách 2","en":"Way 2"},"9⁴ · 9 = 9⁵"],[{"vi":"Cách 3","en":"Way 3"},"9³ · 9 = 9⁴"],[{"vi":"Cách 4","en":"Way 4"},"9⁴ · 9 = 9⁴"]],"alt":{"vi":"Bảng bốn cách rút gọn 9⁶ : 9² · 9: Cách 1: 9⁶ : 9³ = 9³; Cách 2: 9⁴ · 9 = 9⁵; Cách 3: 9³ · 9 = 9⁴; Cách 4: 9⁴ · 9 = 9⁴.","en":"Table of four ways to simplify 9⁶ : 9² · 9: Way 1: 9⁶ : 9³ = 9³; Way 2: 9⁴ · 9 = 9⁵; Way 3: 9³ · 9 = 9⁴; Way 4: 9⁴ · 9 = 9⁴."}}),
        q("m6-pw-apply-tt7", "m6-powers", 2,
          {"vi":"Biểu đồ ghi số sách bán trong năm của bốn nhà sách, đơn vị 10⁴ cuốn. Nga nói chỉ có duy nhất Hiệu B bán được từ 10⁵ cuốn trở lên. Nga nói đúng hay sai?","en":"The chart shows books sold in a year by four bookshops, in units of 10⁴ books. Nga says only Shop B sold at least 10⁵ books. Is she right?"},
          {"vi":"Đúng, vì 10 · 10⁴ bằng 10⁵, còn ba hiệu kia bé hơn","en":"Right, because 10 · 10⁴ equals 10⁵ and the others are less"},
          [{"vi":"Đúng, vì 10⁵ bằng 50 000 nên chỉ có Hiệu B vượt qua","en":"Right, because 10⁵ equals 50 000 so only Shop B passes it","loi":{"vi":"Thử viết chữ số 1 kèm 5 chữ số 0 xem ra bao nhiêu.","en":"Write 1 followed by 5 zeros to see its true value."}},
            {"vi":"Sai, vì 10⁵ bằng 10 000 nên cả bốn hiệu đều vượt qua","en":"Wrong, because 10⁵ equals 10 000 so all four shops pass it","loi":{"vi":"Thử đếm số chữ số 0 của 10 000 rồi so với số mũ 5.","en":"Count the zeros in 10 000 and compare with exponent 5."}},
            {"vi":"Sai, vì Hiệu B chỉ bán được 10 000 cuốn, chưa tới 10⁵","en":"Wrong, because Shop B sold only 10 000 books, below 10⁵","loi":{"vi":"Thử viết lại 10 · 10⁴ dưới dạng luỹ thừa của 10.","en":"Rewrite 10 · 10⁴ as a power of 10."}}],
          {"vi":"Hiệu B bán 10 · 10⁴ = 10⁵ = 100 000 cuốn. Ba hiệu còn lại bán 40 000, 60 000 và 80 000 cuốn, đều nhỏ hơn 10⁵.","en":"Shop B sold 10 · 10⁴ = 10⁵ = 100 000 books. The other three sold 40 000, 60 000, and 80 000 books, all less than 10⁵."},
          {"loai":"cot","donVi":{"vi":"10⁴ cuốn","en":"10⁴ books"},"vach":2,"cot":[{"so":4,"nhan":{"vi":"Hiệu A","en":"Shop A"}},{"so":10,"nhan":{"vi":"Hiệu B","en":"Shop B"}},{"so":6,"nhan":{"vi":"Hiệu C","en":"Shop C"}},{"so":8,"nhan":{"vi":"Hiệu D","en":"Shop D"}}],"alt":{"vi":"Biểu đồ cột số sách bán ra theo đơn vị 10⁴ cuốn: Hiệu A 4, Hiệu B 10, Hiệu C 6, Hiệu D 8.","en":"Bar chart of books sold in units of 10⁴: Shop A 4, Shop B 10, Shop C 6, Shop D 8."}}),
        q("m6-pw-apply-tt8", "m6-powers", 0,
          {"vi":"Một tỉnh có dân số khoảng 2 000 000 người. Để kiểm tra nhanh cách viết 2 · 10⁶ có đúng không mà không nhân dài, cách nào hợp lí nhất?","en":"A province has about 2 000 000 people. Which quick method checks whether 2 · 10⁶ is right without long multiplication?"},
          {"vi":"Đếm số chữ số 0 sau chữ số 2 rồi so mũ 6","en":"Count the zeros after digit 2 and match with exponent 6"},
          [{"vi":"Đếm tổng tất cả chữ số của 2 000 000 rồi so 6","en":"Count all digits in 2 000 000 and match with exponent 6","loi":{"vi":"Thử kiểm tra với số nhỏ 2 000 = 2 · 10³ xem tổng chữ số là 3 hay 4.","en":"Test 2 000 = 2 · 10³ to see whether it has 3 or 4 total digits."}},
            {"vi":"Lấy 2 · 10 · 6 xem có bằng 2 000 000 hay không","en":"Compute 2 · 10 · 6 to see if it equals 2 000 000","loi":{"vi":"Thử nhớ lại 10ⁿ là tích của bao nhiêu thừa số 10.","en":"Recall how many factors of 10 make up 10ⁿ."}},
            {"vi":"Đếm số khoảng trắng giữa các nhóm chữ số rồi nhân với 2","en":"Count the spaces between digit groups and multiply by 2","loi":{"vi":"Thử kiểm tra với 20 000 xem có mấy khoảng trắng và mấy chữ số 0.","en":"Test 20 000 to compare its number of spaces with its number of zeros."}}],
          {"vi":"10ⁿ gồm chữ số 1 theo sau bởi đúng n chữ số 0. Số 2 000 000 có 6 chữ số 0 sau chữ số 2 nên đúng bằng 2 · 10⁶.","en":"10ⁿ is digit 1 followed by n zeros. Since 2 000 000 has 6 zeros after 2, it equals 2 · 10⁶."}),
        q("m6-dv-rules-tt7", "m6-divisibility", 3,
          {"vi":"Nhìn số 4 215, Kiên nói nhanh: \"Tổng các chữ số là 12 chia hết cho 3, nên 4 215 chắc chắn cũng chia hết cho 9.\" Kiên nói đúng hay sai?","en":"Looking at 4 215, Kien says: \"Its digit sum is 12, divisible by 3, so 4 215 must also be divisible by 9.\" Is Kien right or wrong?"},
          {"vi":"Sai, vì 12 chia hết cho 3 nhưng không chia hết cho 9","en":"Wrong, because 12 is divisible by 3 but not by 9"},
          [{"vi":"Sai, vì 4 215 tận cùng là 5 nên không chia hết cho 3","en":"Wrong, because ending in 5 means it is not divisible by 3","loi":{"vi":"Thử chia số 15 cho 3 xem số tận cùng 5 có chia hết cho 3 không.","en":"Try dividing 15 by 3 to see if ending in 5 prevents it."}},
            {"vi":"Đúng, vì số nào chia hết cho 3 thì luôn chia hết cho 9","en":"Right, because every number divisible by 3 is divisible by 9","loi":{"vi":"Thử kiểm tra số 12 hoặc 15 xem có chia hết cho 9 không.","en":"Test whether 12 or 15 is divisible by 9."}},
            {"vi":"Đúng, vì hai chữ số đầu và cuối 4 + 5 bằng 9","en":"Right, because the first and last digits 4 + 5 equal 9","loi":{"vi":"Thử cộng đủ tất cả các chữ số của 4 215 rồi chia cho 9.","en":"Add all four digits of 4 215 together and test divisibility by 9."}}],
          {"vi":"Tổng các chữ số là 4 + 2 + 1 + 5 = 12. Vì 12 chia hết cho 3 nhưng không chia hết cho 9 nên 4 215 chia hết cho 3, không chia hết cho 9.","en":"The digit sum is 4 + 2 + 1 + 5 = 12. Since 12 is divisible by 3 but not 9, 4 215 is divisible by 3 only."}),
        q("m6-dv-rules-tt8", "m6-divisibility", 1,
          {"vi":"Cần kiểm tra số có bốn chữ số dạng ab3c có chia hết cho cả 2 và 5 hay không khi chưa biết a và b. Cách làm nào nhanh và đúng nhất?","en":"You need to test if a four-digit number ab3c is divisible by both 2 and 5 without knowing a or b. Which method is fastest and right?"},
          {"vi":"Chỉ cần kiểm tra chữ số tận cùng c có bằng 0 không","en":"Just check whether the last digit c is equal to 0"},
          [{"vi":"Cộng cả bốn chữ số a, b, 3, c xem tổng có chẵn không","en":"Add all four digits a, b, 3, c to check if even","loi":{"vi":"Thử với số 130 và số 121 xem dấu hiệu cho 2 và 5 nhìn vào đâu.","en":"Test 130 and 121 to see which digit decides divisibility by 2 and 5."}},
            {"vi":"Chỉ cần kiểm tra chữ số c có bằng 5 hay không","en":"Just check whether the last digit c is equal to 5","loi":{"vi":"Thử xem một số tận cùng là 5 có chia hết cho 2 không.","en":"Check whether a number ending in 5 is also divisible by 2."}},
            {"vi":"Phải biết thêm a và b mới xét chia hết cho 2, 5","en":"You must know a and b to test divisibility by 2 and 5","loi":{"vi":"Thử đổi chữ số đầu của 130 thành 730 xem kết quả có đổi không.","en":"Compare 130 and 730 to see if leading digits matter."}}],
          {"vi":"Dấu hiệu chia hết cho 2 và 5 chỉ phụ thuộc chữ số tận cùng. Để chia hết cho cả 2 và 5, chữ số tận cùng c phải là 0.","en":"Divisibility by 2 and 5 depends only on the last digit. To be divisible by both 2 and 5, c must be 0."}),
        q("m6-dv-prop-tt7", "m6-divisibility", 1,
          {"vi":"Không cần tính ra giá trị, Châu nói: \"Tổng 35 · 11 + 19 chắc chắn không chia hết cho 5.\" Châu nói đúng hay sai?","en":"Without computing the value, Chau says: \"The sum 35 · 11 + 19 is definitely not divisible by 5.\" Is Chau right or wrong?"},
          {"vi":"Đúng, vì 35 · 11 chia hết cho 5 còn 19 thì không","en":"Right, because 35 · 11 is divisible by 5 while 19 is not"},
          [{"vi":"Đúng, vì cả 11 và 19 đều không chia hết cho 5","en":"Right, because neither 11 nor 19 is divisible by 5","loi":{"vi":"Thử xem một tích chỉ cần mấy thừa số chia hết cho 5.","en":"Check how many factors of a product need to be divisible by 5."}},
            {"vi":"Sai, vì 35 chia hết cho 5 nên cả tổng vẫn chia hết","en":"Wrong, because 35 is divisible by 5 so the whole sum is","loi":{"vi":"Thử với tổng nhỏ 10 + 4 xem có chia hết cho 5 không.","en":"Test the smaller sum 10 + 4 to see if it is divisible by 5."}},
            {"vi":"Sai, vì chưa tính tổng nên chưa thể khẳng định được","en":"Wrong, because you cannot decide without finding the sum","loi":{"vi":"Thử nhớ khi chỉ có đúng một số hạng không chia hết cho 5 thì tổng ra sao.","en":"Recall what happens when exactly one term is not divisible by 5."}}],
          {"vi":"Vì 35 chia hết cho 5 nên tích 35 · 11 chia hết cho 5. Còn 19 không chia hết cho 5, nên tổng 35 · 11 + 19 không chia hết cho 5.","en":"Since 35 is divisible by 5, 35 · 11 is divisible by 5. Since 19 is not, the sum 35 · 11 + 19 is not divisible by 5."}),
        q("m6-dv-prop-tt8", "m6-divisibility", 3,
          {"vi":"Hai thùng vở đều không chia hết cho 5. Bảng ghi số dư khi chia riêng mỗi thùng cho 5 của bốn cặp. Cách nào tìm ra cặp gộp lại chia hết cho 5?","en":"Two boxes of notebooks are each not divisible by 5. The table gives each box's remainder when divided by 5. Which method finds a pair whose total is divisible by 5?"},
          {"vi":"Cộng hai số dư của từng cặp xem tổng có chia hết cho 5","en":"Add each pair's two remainders to check if divisible by 5"},
          [{"vi":"Lấy số dư lớn trừ số dư bé xem hiệu có bằng 1 không","en":"Subtract the smaller remainder from the larger to check for 1","loi":{"vi":"Thử lấy 11 quyển (dư 1) gộp với 12 quyển (dư 2) xem tổng 23 có chia hết cho 5 không.","en":"Try combining 11 (remainder 1) and 12 (remainder 2) to check if 23 divides by 5."}},
            {"vi":"Nhân hai số dư của từng cặp xem tích có là số chẵn không","en":"Multiply each pair's remainders to check if the product is even","loi":{"vi":"Thử gộp 8 (dư 3) với 9 (dư 4) xem 17 chia hết 5 không.","en":"Test 8 (rem 3) plus 9 (rem 4) to see if 17 divides by 5."}},
            {"vi":"Không cặp nào chia hết vì từng thùng riêng lẻ đều có dư","en":"No pair is divisible because every single box leaves a remainder","loi":{"vi":"Thử gộp 7 quyển (dư 2) với 8 quyển (dư 3).","en":"Test combining 7 (rem 2) and 8 (rem 3)."}}],
          {"vi":"Khi gộp hai thùng, phần chia hết cho 5 vẫn chia hết, chỉ cần hai phần dư cộng lại chia hết cho 5 (như Cặp B có 2 + 3 = 5).","en":"When combining two boxes, the parts divisible by 5 stay divisible; you only need the two remainders to sum to a multiple of 5 (like Pair B: 2 + 3 = 5)."},
          {"loai":"bang","cot":[{"vi":"Cặp","en":"Pair"},{"vi":"Dư 1","en":"Rem 1"},{"vi":"Dư 2","en":"Rem 2"}],"hang":[[{"vi":"Cặp A","en":"Pair A"},"1","2"],[{"vi":"Cặp B","en":"Pair B"},"2","3"],[{"vi":"Cặp C","en":"Pair C"},"3","4"],[{"vi":"Cặp D","en":"Pair D"},"1","3"]],"alt":{"vi":"Bảng số dư khi chia cho 5 của bốn cặp thùng: Cặp A (1 và 2), Cặp B (2 và 3), Cặp C (3 và 4), Cặp D (1 và 3).","en":"Table of remainders modulo 5 for four pairs: Pair A (1 and 2), Pair B (2 and 3), Pair C (3 and 4), Pair D (1 and 3)."}}),
        q("m6-dv-apply-tt7", "m6-divisibility", 0,
          {"vi":"Biểu đồ tranh ghi số cam hái ở bốn vườn (giả sử). Đóng cam của từng vườn vào các túi 9 quả, Mai nói: “Chỉ Vườn 3 còn thừa cam.” Mai nói đúng hay sai?","en":"The pictogram shows oranges picked in four orchards (made up). Each orchard packs its own into bags of 9. Mai says, “Only Orchard 3 has some left over.” Is Mai right or wrong?"},
          {"vi":"Đúng, vì trong bốn số chỉ có 30 không chia hết cho 9","en":"Right, because 30 is the only one of the four not divisible by 9"},
          [{"vi":"Đúng, vì trong bốn số chỉ có 30 tận cùng là 0","en":"Right, because 30 is the only one of the four ending in 0","loi":{"vi":"Số 90 cũng tận cùng là 0. Đóng 90 quả vào túi 9 quả có thừa không?","en":"90 also ends in 0. Do 90 oranges in bags of 9 leave any over?"}},
            {"vi":"Sai, vì Vườn 2 có nửa hình nên cũng còn thừa cam","en":"Wrong, because Orchard 2 has a half picture, so it has some left too","loi":{"vi":"Nửa hình là mấy quả? Tính số cam của Vườn 2 rồi chia cho 9.","en":"How many oranges is half a picture? Find the total for Orchard 2, then divide by 9."}},
            {"vi":"Sai, vì 18 không tận cùng là 9 nên Vườn 1 cũng thừa","en":"Wrong, because 18 does not end in 9, so Orchard 1 has some left too","loi":{"vi":"Lấy 18 quả đóng vào túi 9 quả thì được mấy túi?","en":"How many bags of 9 can you fill with 18 oranges?"}}],
          {"vi":"Số cam lần lượt là 18, 27, 30 và 36. Các số 18, 27, 36 có tổng chữ số bằng 9 nên chia hết cho 9. Riêng 30 chia 9 dư 3, nên Vườn 3 thừa 3 quả.","en":"The totals are 18, 27, 30 and 36. The digits of 18, 27 and 36 each add up to 9, so they are divisible by 9. 30 leaves remainder 3, so Orchard 3 has 3 left over."},
          {"loai":"tranh","moiHinh":6,"vat":{"vi":"quả cam","en":"oranges"},"hang":[{"soHinh":3,"nhan":{"vi":"Vườn 1","en":"Orchard 1"}},{"soHinh":4.5,"nhan":{"vi":"Vườn 2","en":"Orchard 2"}},{"soHinh":5,"nhan":{"vi":"Vườn 3","en":"Orchard 3"}},{"soHinh":6,"nhan":{"vi":"Vườn 4","en":"Orchard 4"}}],"alt":{"vi":"Biểu đồ tranh số quả cam, mỗi hình ứng với 6 quả: Vườn 1 có 3 hình (18), Vườn 2 có 4,5 hình (27), Vườn 3 có 5 hình (30), Vườn 4 có 6 hình (36).","en":"Pictogram of oranges, each icon equals 6 oranges: Orchard 1 has 3 icons (18), Orchard 2 has 4.5 (27), Orchard 3 has 5 (30), Orchard 4 has 6 (36)."}}),
        q("m6-dv-apply-tt8", "m6-divisibility", 2,
          {"vi":"Trại gà có 4 518 quả trứng, muốn xếp vào các khay 6 quả (giả sử). Không đặt tính chia, cách nào cho biết chắc chắn có xếp vừa hết hay không?","en":"A farm has 4 518 eggs to put into trays of 6 (made up). Without long division, which method tells for sure whether they fit exactly?"},
          {"vi":"Xét xem số đó có chia hết cho cả 2 và 3 không","en":"Check whether the number is divisible by both 2 and 3"},
          [{"vi":"Xét xem tổng các chữ số có chia hết cho 6 không","en":"Check whether the digit sum is divisible by 6","loi":{"vi":"Thử với số 33: tổng chữ số bằng mấy, và 33 có chia hết cho 6 không?","en":"Try 33: what is its digit sum, and is 33 divisible by 6?"}},
            {"vi":"Xét xem số đó có phải là số chẵn không","en":"Check whether the number is even","loi":{"vi":"Số 8 là số chẵn. 8 quả trứng có xếp vừa hết vào khay 6 quả không?","en":"8 is even. Do 8 eggs fit exactly into trays of 6?"}},
            {"vi":"Xét xem chữ số tận cùng có chia hết cho 6 không","en":"Check whether the last digit is divisible by 6","loi":{"vi":"Thử với số 16 và số 12 xem cách này có đúng không.","en":"Test this method on 16 and on 12."}}],
          {"vi":"Vì 6 = 2 · 3 nên số nào chia hết cho cả 2 và 3 thì chia hết cho 6. Số 4 518 chẵn, tổng chữ số 18 chia hết cho 3, nên xếp vừa hết.","en":"Since 6 = 2 · 3, a number divisible by both 2 and 3 is divisible by 6. 4 518 is even and its digit sum 18 is divisible by 3, so the eggs fit exactly."})
      ]
    },
    {
      id: "toan6-ul-nguyen-to-uoc-boi", title: {"vi":"Toán 6 · Ước lượng, thử lại: số nguyên tố, ước chung và bội chung","en":"Maths 6 · Estimate and check: primes, common divisors and common multiples"}, goal: GOAL,
      levels: [
        lv("m6-pr-def", "Nhận ra số nguyên tố và hợp số", "Recognising prime and composite numbers"),
        lv("m6-pr-factor", "Phân tích ra thừa số nguyên tố", "Prime factorisation"),
        lv("m6-pr-apply", "Dùng số nguyên tố vào xếp hình, mật mã", "Primes in rectangles and codes"),
        lv("m6-gl-gcd", "Tìm ước chung và ƯCLN", "Common divisors and the GCD"),
        lv("m6-gl-lcm", "Tìm bội chung và BCNN", "Common multiples and the LCM"),
        lv("m6-gl-apply", "Chọn ƯCLN hay BCNN cho bài toán thật", "Choosing the GCD or the LCM")
      ],
      questions: [
        q("m6-pr-def-tt7", "m6-primes", 2,
          {"vi":"Nhìn số 2 026, Tân nói: “Chưa tìm hết các ước nhưng con biết chắc 2 026 là hợp số.” Tân nói đúng hay sai?","en":"Looking at 2 026, Tan says, “I have not found all its divisors, but I am sure 2 026 is composite.” Is Tan right or wrong?"},
          {"vi":"Đúng, vì 2 026 là số chẵn lớn hơn 2","en":"Right, because 2 026 is an even number greater than 2"},
          [{"vi":"Đúng, vì số có bốn chữ số nào cũng là hợp số","en":"Right, because every four-digit number is composite","loi":{"vi":"Số nguyên tố có dừng lại ở số có ba chữ số không? Thử tìm hiểu số 1 009.","en":"Do prime numbers stop at three digits? Find out about 1 009."}},
            {"vi":"Sai, vì phải chia thử cho mọi số bé hơn mới biết","en":"Wrong, because you must try dividing by every smaller number","loi":{"vi":"Muốn chứng tỏ một số là hợp số thì cần tìm thêm mấy ước ngoài 1 và chính nó?","en":"To show a number is composite, how many divisors besides 1 and itself do you need?"}},
            {"vi":"Sai, vì tổng các chữ số là 10, không chia hết cho 3","en":"Wrong, because its digit sum is 10, not divisible by 3","loi":{"vi":"Ngoài 3 ra, còn số nguyên tố nhỏ nào có thể là ước của 2 026?","en":"Apart from 3, which other small primes could divide 2 026?"}}],
          {"vi":"2 026 tận cùng là 6 nên chia hết cho 2 (2 026 = 2 · 1 013). Mọi số chẵn lớn hơn 2 đều có thêm ước 2 nên chắc chắn là hợp số.","en":"2 026 ends in 6, so it is divisible by 2 (2 026 = 2 · 1 013). Every even number greater than 2 is composite."}),
        q("m6-pr-def-tt8", "m6-primes", 0,
          {"vi":"Muốn chứng tỏ số 117 là hợp số mà không cần liệt kê hết mọi ước của nó, cách làm nào ngắn gọn và đúng nhất?","en":"To prove that 117 is composite without listing all its divisors, which method is shortest and right?"},
          {"vi":"Cộng các chữ số được 9 chia hết cho 3 nên có ước 3","en":"Add the digits to get 9, divisible by 3, finding divisor 3"},
          [{"vi":"Nhìn chữ số tận cùng là 7 nên kết luận ngay là nguyên tố","en":"See the last digit 7 and conclude it is prime at once","loi":{"vi":"Thử kiểm tra số 27 xem tận cùng là 7 có phải số nguyên tố không.","en":"Test whether 27, which ends in 7, is prime."}},
            {"vi":"Thấy 117 không chia hết cho 2 và 5 nên kết luận nguyên tố","en":"See 117 is not divisible by 2 or 5 and call it prime","loi":{"vi":"Thử kiểm tra tổng các chữ số của 117.","en":"Check the sum of the digits of 117."}},
            {"vi":"Thấy 117 chia hết cho 1 và 117 nên kết luận là hợp số","en":"See 117 is divisible by 1 and 117 and call it composite","loi":{"vi":"Thử nhớ hợp số cần nhiều hơn mấy ước.","en":"Recall how many divisors a composite number needs."}}],
          {"vi":"Chỉ cần tìm được một ước khác 1 và 117 là đủ kết luận hợp số. Vì 1 + 1 + 7 = 9 chia hết cho 3 nên 117 có ước 3 (117 = 3 · 39).","en":"Finding one divisor other than 1 and 117 proves it is composite. Since 1 + 1 + 7 = 9 divides by 3, 117 has divisor 3 (117 = 3 · 39)."}),
        q("m6-pr-factor-tt7", "m6-primes", 3,
          {"vi":"Bạn cùng nhóm viết 405 = 2 · 3⁴ · 5. Quân nói: “Không cần nhân ra, nhìn là biết chưa đúng.” Quân nói đúng hay sai?","en":"A group mate writes 405 = 2 · 3⁴ · 5. Quan says, “No need to multiply; you can see it is not right.” Is Quan right or wrong?"},
          {"vi":"Đúng, vì có thừa số 2 thì tích phải là số chẵn","en":"Right, because a factor of 2 makes the product even"},
          [{"vi":"Đúng, vì kết quả phân tích không được có luỹ thừa","en":"Right, because a prime factorisation cannot contain powers","loi":{"vi":"Khi viết gọn 2 · 2 · 3, ta viết thế nào?","en":"How do you write 2 · 2 · 3 in a shorter way?"}},
            {"vi":"Sai, vì 2, 3 và 5 đều là số nguyên tố","en":"Wrong, because 2, 3 and 5 are all prime numbers","loi":{"vi":"Toàn thừa số nguyên tố thì đã chắc tích bằng 405 chưa?","en":"Do prime factors alone make sure the product is 405?"}},
            {"vi":"Sai, vì phải nhân ra hết rồi mới biết được","en":"Wrong, because you must multiply it all out first","loi":{"vi":"Thử xem 405 có những dấu hiệu chia hết nào.","en":"Check which divisibility rules 405 satisfies."}}],
          {"vi":"Tích có thừa số 2 thì là số chẵn, còn 405 là số lẻ. Phân tích đúng là 405 = 3⁴ · 5.","en":"A product with a factor of 2 is even, but 405 is odd. The correct factorisation is 405 = 3⁴ · 5."}),
        q("m6-pr-factor-tt8", "m6-primes", 1,
          {"vi":"Bảng ghi kết quả bốn bạn phân tích số 96 ra thừa số nguyên tố. Cách kiểm tra nào đủ để chọn ra bạn làm đúng?","en":"The table shows four students' prime factorisations of 96. Which check is enough to pick out the right result?"},
          {"vi":"Mọi cơ số đều là số nguyên tố và tích bằng 96","en":"Every base is prime and the product equals 96"},
          [{"vi":"Chỉ cần nhân lại các thừa số xem kết quả có bằng 96","en":"Just multiply the factors to check if they equal 96","loi":{"vi":"Thử xem trong bảng có những kết quả nào cùng bằng 96 mà vẫn còn hợp số.","en":"See which entries in the table equal 96 yet still include composite numbers."}},
            {"vi":"Chỉ cần mọi cơ số đều là số nguyên tố là chắc chắn đúng","en":"Just check that every base is prime and stop there","loi":{"vi":"Thử kiểm tra xem có dòng nào chỉ gồm cơ số 2 và 3 nhưng tích không bằng 96.","en":"Check if a row uses only prime bases 2 and 3 yet does not multiply to 96."}},
            {"vi":"Chỉ cần kết quả có dùng kí hiệu luỹ thừa là đã xong","en":"Just check that the expression includes a power notation","loi":{"vi":"Thử xem trong bảng có mấy dòng có luỹ thừa nhưng vẫn sai.","en":"See how many rows in the table use powers yet are still wrong."}}],
          {"vi":"An và Dũng có tích bằng 96 nhưng còn hợp số (6, 32); Chi toàn cơ số nguyên tố nhưng tích mới là 48. Chỉ Bình (2⁵ · 3 = 96) thoả mãn cả hai điều kiện.","en":"An and Dung equal 96 but include composite factors (6, 32); Chi uses prime bases but equals 48. Only Binh (2⁵ · 3 = 96) meets both conditions."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"An","en":"An"},"2⁴ · 6"],[{"vi":"Bình","en":"Binh"},"2⁵ · 3"],[{"vi":"Chi","en":"Chi"},"2⁴ · 3"],[{"vi":"Dũng","en":"Dung"},"32 · 3"]],"alt":{"vi":"Bảng kết quả phân tích 96 của bốn bạn: An: 2⁴ · 6; Bình: 2⁵ · 3; Chi: 2⁴ · 3; Dũng: 32 · 3.","en":"Table of four students' factorisations of 96: An: 2⁴ · 6; Binh: 2⁵ · 3; Chi: 2⁴ · 3; Dung: 32 · 3."}}),
        q("m6-pr-apply-tt7", "m6-primes", 1,
          {"vi":"Bảng ghi số bạn của hai nhóm múa. Huy nói: “17 và 23 đều là số nguyên tố, nên gộp hai nhóm cũng không xếp được thành nhiều hàng đều nhau, mỗi hàng nhiều hơn 1 bạn.” Huy nói đúng hay sai?","en":"The table shows two dance groups. Huy says, “17 and 23 are both prime, so even together they cannot form several equal rows with more than 1 student in each.” Is Huy right or wrong?"},
          {"vi":"Sai, vì gộp lại được 40 bạn, mà 40 là hợp số","en":"Wrong, because together there are 40 students, and 40 is composite"},
          [{"vi":"Sai, vì 17 và 23 đều không phải là số nguyên tố","en":"Wrong, because neither 17 nor 23 is a prime number","loi":{"vi":"Thử tìm một ước của 17 khác 1 và 17.","en":"Try to find a divisor of 17 other than 1 and 17."}},
            {"vi":"Đúng, vì tổng hai số nguyên tố luôn là số nguyên tố","en":"Right, because the sum of two primes is always prime","loi":{"vi":"Thử cộng 3 với 5 xem được số gì.","en":"Try adding 3 and 5. What kind of number do you get?"}},
            {"vi":"Đúng, vì 17 và 23 không có ước chung nào khác 1","en":"Right, because 17 and 23 have no common divisor other than 1","loi":{"vi":"Khi hai nhóm đã đứng chung, cần xét riêng từng số hay xét tổng số bạn?","en":"Once the groups are together, do you look at each number or at the total?"}}],
          {"vi":"17 + 23 = 40 và 40 = 5 · 8, nên xếp được 5 hàng, mỗi hàng 8 bạn. Tổng hai số nguyên tố không nhất thiết là số nguyên tố.","en":"17 + 23 = 40 and 40 = 5 · 8, so they can form 5 rows of 8. The sum of two primes need not be prime."},
          {"loai":"bang","cot":[{"vi":"Nhóm","en":"Group"},{"vi":"Số bạn","en":"Students"}],"hang":[[{"vi":"Nhóm 1","en":"Group 1"},"17"],[{"vi":"Nhóm 2","en":"Group 2"},"23"]],"alt":{"vi":"Bảng số bạn: Nhóm 1 có 17 bạn, Nhóm 2 có 23 bạn.","en":"Table of students: Group 1 has 17, Group 2 has 23."}}),
        q("m6-pr-apply-tt8", "m6-primes", 3,
          {"vi":"Để biết 97 có là số nguyên tố không, An chia thử cho 2, 3, 5, 7 và lần nào cũng còn dư. An nên làm gì tiếp để vừa gọn vừa chắc chắn?","en":"To find out whether 97 is prime, An tries dividing by 2, 3, 5 and 7, and there is always a remainder. What should An do next to be both quick and certain?"},
          {"vi":"Dừng lại, vì 97 bé hơn 10 · 10 nên không cần thử nữa","en":"Stop, because 97 is less than 10 · 10, so no more tests are needed"},
          [{"vi":"Thử tiếp 4, 6, 8 và 9 vì các số này chưa được thử","en":"Try 4, 6, 8 and 9 next, because they have not been tested","loi":{"vi":"Nếu 97 chia hết cho 4 thì nó có chia hết cho 2 không?","en":"If 97 were divisible by 4, would it be divisible by 2?"}},
            {"vi":"Thử tiếp mọi số từ 8 tới 96 thì mới chắc chắn được","en":"Try every number from 8 to 96, or else it is not certain","loi":{"vi":"Nếu 97 = a · b thì a và b có thể cùng lớn hơn 10 không?","en":"If 97 = a · b, could both a and b be greater than 10?"}},
            {"vi":"Dừng lại, vì số lẻ có hai chữ số đều là số nguyên tố","en":"Stop, because every two-digit odd number is prime","loi":{"vi":"Thử kiểm tra số 15 hoặc số 21.","en":"Check 15 or 21."}}],
          {"vi":"Nếu 97 là hợp số thì nó có ước nguyên tố bé hơn 10, tức là 2, 3, 5 hoặc 7. Cả bốn phép chia đều dư nên 97 là số nguyên tố.","en":"If 97 were composite, it would have a prime divisor less than 10: 2, 3, 5 or 7. All four leave a remainder, so 97 is prime."}),
        q("m6-gl-gcd-tt7", "m6-gcd-lcm", 0,
          {"vi":"Minh viết ƯCLN(24, 36) = 72 rồi nói: \"Đúng rồi vì 72 chia hết cho cả 24 và 36.\" Minh nói đúng hay sai?","en":"Minh writes GCD(24, 36) = 72 and says: \"Right, because 72 is divisible by both 24 and 36.\" Is Minh right or wrong?"},
          {"vi":"Sai, vì ước chung lớn nhất không thể lớn hơn 24","en":"Wrong, because the greatest common divisor cannot exceed 24"},
          [{"vi":"Sai, vì 72 không chia hết cho cả 24 và 36","en":"Wrong, because 72 is not divisible by 24 and 36","loi":{"vi":"Thử tính 24 · 3 và 36 · 2 xem 72 là ước hay là bội của 24 và 36.","en":"Check 24 · 3 and 36 · 2 to see if 72 is a divisor or a multiple."}},
            {"vi":"Đúng, vì 72 là số nhỏ nhất chia hết cho cả 24 và 36","en":"Right, because 72 is the least number divisible by 24 and 36","loi":{"vi":"Thử phân biệt số chia hết cho 24 với số mà 24 chia hết.","en":"Distinguish between numbers divisible by 24 and divisors of 24."}},
            {"vi":"Đúng, vì ước chung lớn nhất luôn lớn hơn hai số đã cho","en":"Right, because a greatest common divisor is always larger","loi":{"vi":"Thử liệt kê vài ước của 24 xem có ước nào lớn hơn 24 không.","en":"List divisors of 24 to see if any divisor can be larger than 24."}}],
          {"vi":"Ước chung của 24 và 36 không thể lớn hơn 24. Số 72 là BCNN(24, 36), còn ƯCLN(24, 36) = 12.","en":"A common divisor of 24 and 36 cannot exceed 24. Here 72 is LCM(24, 36), while GCD(24, 36) = 12."}),
        q("m6-gl-gcd-tt8", "m6-gcd-lcm", 2,
          {"vi":"Lan tìm ra ƯCLN(42, 70) = 7. Bảng ghi bốn cách thử lại. Cách nào giúp Lan thấy 7 chưa phải là ước chung lớn nhất?","en":"Lan finds GCD(42, 70) = 7. The table lists four ways to check. Which way shows Lan that 7 is not the greatest common divisor?"},
          {"vi":"Cách 3","en":"Way 3"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Phép chia hết này cho biết 7 là ước chung. Nó có nói gì về ước chung lớn hơn không?","en":"This shows 7 is a common divisor. Does it say anything about larger ones?"}},
            {"vi":"Cách 2","en":"Way 2","loi":{"vi":"Thử cách này với ƯCLN(4, 6) = 2 xem có rút ra được điều gì không.","en":"Try this way with GCD(4, 6) = 2. Does it tell you anything?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"So 7 với 42 và 70 cho biết 7 bé hơn. Ước chung nào mà chẳng bé như vậy?","en":"Comparing shows 7 is smaller. Is that not true of many common divisors?"}}],
          {"vi":"42 : 7 = 6 và 70 : 7 = 10. Hai thương 6 và 10 còn chia hết cho 2, nên ước chung lớn nhất là 7 · 2 = 14.","en":"42 : 7 = 6 and 70 : 7 = 10. The quotients 6 and 10 are both still divisible by 2, so the greatest common divisor is 7 · 2 = 14."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Việc làm","en":"What to do"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},{"vi":"42 và 70 chia 7","en":"42, 70 by 7"}],[{"vi":"Cách 2","en":"Way 2"},{"vi":"70 − 42 − 7","en":"70 − 42 − 7"}],[{"vi":"Cách 3","en":"Way 3"},{"vi":"Ước của 6, 10","en":"Factors 6, 10"}],[{"vi":"Cách 4","en":"Way 4"},{"vi":"So 7 với 42","en":"7 against 42"}]],"alt":{"vi":"Bảng bốn cách. Cách 1: chia 42 và 70 cho 7. Cách 2: tính 70 trừ 42 trừ 7. Cách 3: tìm ước chung của hai thương 6 và 10. Cách 4: so 7 với 42.","en":"Table of four ways. Way 1: divide 42 and 70 by 7. Way 2: work out 70 minus 42 minus 7. Way 3: find common factors of 6 and 10. Way 4: compare 7 with 42."}}),
        q("m6-gl-lcm-tt7", "m6-gcd-lcm", 2,
          {"vi":"Bảng ghi kết quả tìm BCNN của bốn bạn. Không cần phân tích ra thừa số nguyên tố, kết quả của bạn nào chắc chắn sai?","en":"Without prime factorising, look at the table of four students' LCM results. Whose answer is definitely wrong?"},
          {"vi":"An vì bội chung nhỏ nhất không thể bé hơn số 25","en":"An because the least common multiple cannot be less than 25"},
          [{"vi":"Bình vì 48 bé hơn tích 12 · 16 nên chưa đủ lớn","en":"Binh because 48 is less than 12 · 16","loi":{"vi":"Thử chia 48 cho 12 và cho 16 xem có chia hết không.","en":"Divide 48 by 12 and by 16 to check."}},
            {"vi":"Chi vì 40 không phải tích của 8 và 20","en":"Chi because 40 is not the product of 8 and 20","loi":{"vi":"Thử kiểm tra 40 chia cho 8 và chia cho 20.","en":"Divide 40 by 8 and by 20."}},
            {"vi":"Dũng vì 45 là số lẻ nên không thể là bội chung","en":"Dung because 45 is odd so it cannot be a common multiple","loi":{"vi":"Thử chia 45 cho 9 và cho 15 xem có chia hết không.","en":"Divide 45 by 9 and by 15 to check."}}],
          {"vi":"BCNN của hai số khác 0 không bao giờ bé hơn số lớn hơn. An ra 5 bé hơn 25 (đó là ƯCLN(15, 25)), còn BCNN(15, 25) = 75.","en":"The LCM of two non-zero numbers is never less than the larger number. An got 5 (the GCD), whereas LCM(15, 25) = 75."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Cặp số","en":"Pair"},{"vi":"Kết quả","en":"Answer"}],"hang":[[{"vi":"An","en":"An"},{"vi":"15 và 25","en":"15 and 25"},"5"],[{"vi":"Bình","en":"Binh"},{"vi":"12 và 16","en":"12 and 16"},"48"],[{"vi":"Chi","en":"Chi"},{"vi":"8 và 20","en":"8 and 20"},"40"],[{"vi":"Dũng","en":"Dung"},{"vi":"9 và 15","en":"9 and 15"},"45"]],"alt":{"vi":"Bảng kết quả tìm BCNN: An (15 và 25): 5; Bình (12 và 16): 48; Chi (8 và 20): 40; Dũng (9 và 15): 45.","en":"Table of LCM answers: An (15 and 25): 5; Binh (12 and 16): 48; Chi (8 and 20): 40; Dung (9 and 15): 45."}}),
        q("m6-gl-lcm-tt8", "m6-gcd-lcm", 0,
          {"vi":"Tú tìm BCNN(10, 14) và ra kết quả 70. Cách kiểm tra nào khẳng định chắc chắn 70 đúng là BCNN(10, 14)?","en":"Tu finds LCM(10, 14) = 70. Which check confirms for sure that 70 is truly LCM(10, 14)?"},
          {"vi":"Thử 70 chia hết cho 10, 14 và không có bội chung bé hơn","en":"Check 70 divides by 10 and 14 with no smaller common multiple"},
          [{"vi":"Chỉ cần thử 70 chia hết cho 10 và 14 là chắc chắn đúng","en":"Just check that 70 is divisible by both 10 and 14","loi":{"vi":"Thử xem 140 cũng chia hết cho 10 và 14 nhưng có phải BCNN không.","en":"Note 140 also divides by 10 and 14, yet is it the LCM?"}},
            {"vi":"Lấy 10 · 14 bằng 140 khác 70 nên kết luận 70 sai","en":"See 10 · 14 equals 140, not 70, so call 70 wrong","loi":{"vi":"Thử kiểm tra xem 10 và 14 có ước chung khác 1 không.","en":"Check whether 10 and 14 share a divisor other than 1."}},
            {"vi":"Lấy 10+14 bằng 24 rồi xem 70 có chia hết cho 24","en":"Add 10 + 14 = 24 and test if 70 divides by 24","loi":{"vi":"Thử với BCNN(4, 6) = 12 xem 12 có chia hết cho 4 + 6 = 10 không.","en":"Check if LCM(4, 6) = 12 divides by 4 + 6 = 10."}}],
          {"vi":"70 chia hết cho 10 và 14 (70:10 = 7, 70:14 = 5) và các bội bé hơn của 14 (14, 28, 42, 56) không chia hết cho 10.","en":"To be LCM(10, 14), 70 must divide by 10 and 14 (70 : 10 = 7, 70 : 14 = 5) and smaller multiples of 14 (14, 28, 42, 56) must not divide by 10."}),
        q("m6-gl-apply-tt7", "m6-gcd-lcm", 3,
          {"vi":"Đèn A cứ 18 giây bật xanh một lần, đèn B cứ 24 giây một lần. Hai đèn vừa cùng bật xanh. Sơn tính ra sau ít nhất 6 giây lại cùng bật xanh. Nhận xét nào đúng?","en":"Light A turns green every 18 seconds, Light B every 24 seconds. Both just turned green. Son says they next turn green together in 6 seconds. Which remark is right?"},
          {"vi":"Không hợp lí vì 6 giây nhỏ hơn chu kì của cả hai đèn","en":"Unreasonable because 6 seconds is shorter than both cycles"},
          [{"vi":"Hợp lí vì 6 là ước chung lớn nhất của 18 và 24","en":"Reasonable because 6 is the greatest common divisor of 18 and 24","loi":{"vi":"Thử xem ở giây thứ 6 đèn A đã kịp bật xanh lại chưa.","en":"Check whether Light A has even turned green again at 6 seconds."}},
            {"vi":"Không hợp lí vì phải cộng 18 + 24 thành 42 giây","en":"Unreasonable because you must add 18 + 24 to get 42 seconds","loi":{"vi":"Thử kiểm tra ở giây 42 xem 42 có chia hết cho 18 và 24 không.","en":"Check whether 42 is divisible by 18 and by 24."}},
            {"vi":"Hợp lí vì 18 và 24 đều chia hết cho 6 giây","en":"Reasonable because both 18 and 24 are divisible by 6 seconds","loi":{"vi":"Thử xem thời điểm gặp lại phải chia hết cho 18 và 24 hay ngược lại.","en":"Check whether the meeting time must be a multiple of 18 and 24 or a divisor."}}],
          {"vi":"Ở giây thứ 6 chưa đèn nào bật xanh lại. Lần gặp lại đầu tiên là BCNN(18, 24) = 72 giây, còn 6 giây chỉ là ƯCLN(18, 24).","en":"At 6 seconds neither light has turned green again. The next simultaneous green is LCM(18, 24) = 72 seconds, whereas 6 is GCD(18, 24)."}),
        q("m6-gl-apply-tt8", "m6-gcd-lcm", 1,
          {"vi":"Bảng ghi tóm tắt bốn bài toán thực tế. Bài toán nào cần tìm BCNN chứ không phải ƯCLN?","en":"The table summarises four real-life tasks. Which task requires finding the LCM rather than the GCD?"},
          {"vi":"Bài 3 vì cần tìm thời điểm chung lớn hơn chu kì mỗi xe","en":"Task 3 because it seeks a shared time beyond each bus cycle"},
          [{"vi":"Bài 1 vì cần chia đều hai loại đồ vào nhiều phần quà nhất","en":"Task 1 because it splits two items into the most equal packs","loi":{"vi":"Thử nghĩ xem số phần quà là ước chung hay bội chung của số đồ.","en":"Ask whether the number of packs is a common divisor or common multiple."}},
            {"vi":"Bài 2 vì cạnh ô vuông lớn nhất phải cắt vừa cả hai cạnh","en":"Task 2 because the largest square tile must fit both sides","loi":{"vi":"Thử xem cạnh ô vuông phải bé hơn hay lớn hơn cạnh tấm bìa.","en":"Ask whether tile side is smaller or larger than the board."}},
            {"vi":"Bài 4 vì rút gọn cần chia tử và mẫu cho ước chung","en":"Task 4 because simplifying divides numerator and denominator","loi":{"vi":"Thử nhớ rút gọn phân số dùng ƯCLN hay BCNN.","en":"Recall whether simplifying uses GCD or LCM."}}],
          {"vi":"Bài 1 (chia đều quà), Bài 2 (cắt ô vuông lớn nhất) và Bài 4 (rút gọn phân số) đều tìm ước chung lớn nhất. Chỉ Bài 3 (hai xe cùng xuất bến lại) cần tìm BCNN.","en":"Task 1 (sharing gifts), Task 2 (largest square tiles), and Task 4 (reducing a fraction) all use GCD. Only Task 3 (two buses departing together again) uses LCM."},
          {"loai":"bang","cot":[{"vi":"Bài","en":"Task"},{"vi":"Yêu cầu","en":"Goal"}],"hang":[[{"vi":"Bài 1","en":"Task 1"},{"vi":"Chia đều quà","en":"Share gifts"}],[{"vi":"Bài 2","en":"Task 2"},{"vi":"Cắt ô lớn nhất","en":"Cut big tiles"}],[{"vi":"Bài 3","en":"Task 3"},{"vi":"Hai xe cùng ra","en":"Two buses meet"}],[{"vi":"Bài 4","en":"Task 4"},{"vi":"Rút gọn 18/24","en":"Reduce 18/24"}]],"alt":{"vi":"Bảng bốn bài toán: Bài 1 Chia đều quà; Bài 2 Cắt ô lớn nhất; Bài 3 Hai xe cùng ra; Bài 4 Rút gọn 18/24.","en":"Table of four tasks: Task 1 Share gifts; Task 2 Cut big tiles; Task 3 Two buses meet; Task 4 Reduce 18/24."}})
      ]
    },
    {
      id: "toan6-ul-so-nguyen", title: {"vi":"Toán 6 · Ước lượng, thử lại: số nguyên","en":"Maths 6 · Estimate and check: integers"}, goal: GOAL,
      levels: [
        lv("m6-in-order", "So sánh số nguyên", "Comparing integers"),
        lv("m6-in-ops", "Cộng, trừ số nguyên", "Adding and subtracting integers"),
        lv("m6-in-apply", "Dùng số nguyên cho độ cao, điểm số", "Integers for heights and scores"),
        lv("m6-io-brackets", "Bỏ dấu ngoặc đúng quy tắc", "Removing brackets correctly"),
        lv("m6-io-multiply", "Xét dấu khi nhân số nguyên", "Signs when multiplying integers"),
        lv("m6-io-divisors", "Tìm ước và bội của số nguyên", "Divisors and multiples of integers")
      ],
      questions: [
        q("m6-in-order-tt7", "m6-integers", 1,
          {"vi":"Bảng ghi nhiệt độ buổi sáng của ba trạm đo. Vy nói: “Trạm A lạnh nhất, dù 5 lớn hơn 2 và lớn hơn 1.” Vy nói đúng hay sai?","en":"The table shows morning temperatures at three stations. Vy says: “Station A is coldest, even though 5 is greater than 2 and 1.” Is Vy right or wrong?"},
          {"vi":"Đúng, vì −5 nằm tận cùng bên trái trục số nên nhỏ nhất","en":"Right, because −5 lies farthest left on the number line"},
          [{"vi":"Đúng, vì số nào cách gốc 0 càng xa thì luôn càng nhỏ","en":"Right, because any number further from 0 is always smaller","loi":{"vi":"Thử so số 1 và số 5 xem bên phải gốc 0 số xa hơn thì lớn hơn hay nhỏ hơn.","en":"Compare 1 and 5 on the right of 0 to see which is greater."}},
            {"vi":"Sai, vì −5 cách gốc 0 tới 5 đơn vị nên lớn hơn −2","en":"Wrong, because −5 is 5 units from 0 so it exceeds −2","loi":{"vi":"Thử nghĩ nhiệt độ −5 °C lạnh hơn hay ấm hơn −2 °C.","en":"Ask whether −5 °C is colder or warmer than −2 °C."}},
            {"vi":"Sai, vì Trạm B ở −2 gần 0 hơn nên lạnh hơn Trạm A","en":"Wrong, because Station B at −2 is closer to 0 so colder","loi":{"vi":"Thử đặt ba số −5, −2, 1 lên trục số từ trái sang phải.","en":"Place −5, −2, and 1 on a number line from left to right."}}],
          {"vi":"Trên trục số, điểm nằm bên trái nhỏ hơn. Vì −5 nằm bên trái −2 và 1 nên Trạm A (−5 °C) lạnh nhất dù cách 0 tới 5 đơn vị.","en":"Further left means smaller. Since −5 lies left of −2 and 1, Station A (−5 °C) is coldest even though it is 5 units from 0."},
          {"loai":"bang","cot":[{"vi":"Trạm","en":"Station"},{"vi":"Nhiệt độ","en":"Temp"}],"hang":[[{"vi":"Trạm A","en":"Station A"},"−5 °C"],[{"vi":"Trạm B","en":"Station B"},"−2 °C"],[{"vi":"Trạm C","en":"Station C"},"1 °C"]],"alt":{"vi":"Bảng nhiệt độ ba trạm: Trạm A −5 °C, Trạm B −2 °C, Trạm C 1 °C.","en":"Table of temperatures: Station A −5 °C, Station B −2 °C, Station C 1 °C."}}),
        q("m6-in-order-tt8", "m6-integers", 3,
          {"vi":"Muốn so sánh hai số nguyên âm −47 và −39 mà không cần vẽ trục số dài, cách nghĩ nào đúng?","en":"To compare the two negative integers −47 and −39 without drawing a long number line, which rule is right?"},
          {"vi":"So hai phần tự nhiên: 47 lớn hơn 39 nên −47 bé hơn −39","en":"Compare natural parts: 47 exceeds 39 so −47 is less than −39"},
          [{"vi":"So hai phần tự nhiên: 47 lớn hơn 39 nên −47 lớn hơn −39","en":"Compare natural parts: 47 exceeds 39 so −47 exceeds −39","loi":{"vi":"Thử đặt −5 và −2 lên trục số xem số có phần tự nhiên lớn hơn nằm bên trái hay bên phải.","en":"Place −5 and −2 on a number line to see which lies further left."}},
            {"vi":"Cộng hai chữ số của mỗi số rồi so sánh hai tổng đó","en":"Add the two digits of each number and compare the sums","loi":{"vi":"Thử so −19 (tổng 10) với −30 (tổng 3) trên trục số.","en":"Compare −19 (sum 10) with −30 (sum 3) on a number line."}},
            {"vi":"Chỉ so hàng đơn vị: 7 bé hơn 9 nên −47 bé hơn","en":"Compare only the units digits: 7 is less than 9 so −47 is less","loi":{"vi":"Thử áp dụng cách đó với −49 và −31 xem có còn đúng không.","en":"Test that method on −49 and −31 to see if it still works."}}],
          {"vi":"Với hai số nguyên âm, số nào có phần số tự nhiên lớn hơn thì nằm bên trái trên trục số, nên nhỏ hơn. Vì 47 lớn hơn 39 nên −47 bé hơn −39.","en":"Between two negative integers, the one with the larger natural part lies further left and is smaller. Since 47 exceeds 39, −47 is less than −39."}),
        q("m6-in-ops-tt7", "m6-integers", 0,
          {"vi":"Chưa tính ra đáp số, Đạt nói: “(−63) + 28 lớn hơn −63 nhưng vẫn là số âm.” Đạt nói đúng hay sai?","en":"Before working it out, Dat says, “(−63) + 28 is greater than −63 but still negative.” Is Dat right or wrong?"},
          {"vi":"Đúng, vì từ −63 đi sang phải 28 bước thì chưa tới 0","en":"Right, because 28 steps to the right of −63 does not reach 0"},
          [{"vi":"Đúng, vì cộng với một số âm thì kết quả luôn là số âm","en":"Right, because adding with a negative number always gives a negative","loi":{"vi":"Thử tính (−2) + 5 xem được số gì.","en":"Work out (−2) + 5. What do you get?"}},
            {"vi":"Sai, vì 63 + 28 = 91 nên kết quả là −91","en":"Wrong, because 63 + 28 = 91, so the result is −91","loi":{"vi":"Đang nợ 63 nghìn, có thêm 28 nghìn thì nợ nhiều hơn hay ít đi?","en":"You owe 63 thousand and get 28 thousand. Do you owe more or less now?"}},
            {"vi":"Sai, vì cộng thêm số dương thì kết quả phải là số dương","en":"Wrong, because adding a positive number must give a positive","loi":{"vi":"Đang −10 °C, ấm thêm 3 °C thì đã trên 0 °C chưa?","en":"It is −10 °C and warms by 3 °C. Is it above 0 °C yet?"}}],
          {"vi":"Cộng thêm 28 là đi sang phải nên kết quả lớn hơn −63. Vì 28 bé hơn 63 nên chưa tới 0. Đáp số đúng: −35.","en":"Adding 28 moves right, so the result is greater than −63. Since 28 is less than 63, it does not reach 0. The exact answer is −35."}),
        q("m6-in-ops-tt8", "m6-integers", 2,
          {"vi":"Để tính nhanh tổng (−38) + 27 + 38 + (−17) bằng tính chất giao hoán và kết hợp, cách nhóm nào gọn và đúng nhất?","en":"To compute (−38) + 27 + 38 + (−17) quickly using commutative and associative properties, which grouping is neatest and right?"},
          {"vi":"Nhóm hai số đối [(−38) + 38] và nhóm [27 + (−17)]","en":"Group opposites [(−38) + 38] and pair [27 + (−17)]"},
          [{"vi":"Nhóm [(−38) + 27] trước rồi cộng lần lượt từng số sau","en":"Group [(−38) + 27] first and add the rest one by one","loi":{"vi":"Thử tìm trong tổng xem có hai số nào cộng lại bằng 0 ngay không.","en":"Look for two terms whose sum is 0 right away."}},
            {"vi":"Cộng 38+27+38+17 rồi đặt dấu trừ ở trước","en":"Add 38 + 27 + 38 + 17 and put a minus sign in front","loi":{"vi":"Thử kiểm tra dấu của từng số 27 và 38 trong biểu thức.","en":"Check the signs of 27 and 38 in the expression."}},
            {"vi":"Nhóm [(−38) + (−17)] rồi trừ đi tổng (27 + 38)","en":"Group [(−38) + (−17)] and subtract the sum (27 + 38)","loi":{"vi":"Thử kiểm tra dấu của 27 và 38 trước khi nhóm.","en":"Check the signs of 27 and 38 before grouping."}}],
          {"vi":"Nhóm [(−38) + 38] + [27 + (−17)] = 0 + 10 = 10. Ghép hai số đối cho tổng bằng 0 và cặp còn lại cho số tròn chục 10.","en":"Grouping [(−38) + 38] + [27 + (−17)] gives 0 + 10 = 10. Opposites cancel to 0 and the other pair gives 10."}),
        q("m6-in-apply-tt7", "m6-integers", 2,
          {"vi":"Biểu đồ ghi nhiệt độ một kho bảo quản từ 8h đến 11h. Nếu sau 11h nhiệt độ giảm thêm 5 °C, Nam tính nhiệt độ mới là 5 °C. Nhận xét nào đúng?","en":"The bar chart shows a cold room's temperature from 8h to 11h. If it drops another 5 °C after 11h, Nam says the new temperature is 5 °C. Which remark is right?"},
          {"vi":"Không hợp lí vì từ 0 °C giảm đi phải xuống dưới 0 °C","en":"Unreasonable because dropping from 0 °C must go below 0 °C"},
          [{"vi":"Hợp lí vì nhiệt độ giảm 5 °C nên kết quả là 5 °C","en":"Reasonable because dropping 5 °C gives a result of 5 °C","loi":{"vi":"Thử đọc nhiệt độ lúc 11h trên biểu đồ rồi đi xuống 5 vạch.","en":"Read the 11h value on the chart and count 5 degrees down."}},
            {"vi":"Không hợp lí vì 8h là 6 °C, giảm 5 °C còn 1 °C","en":"Unreasonable because 6 °C at 8h minus 5 °C leaves 1 °C","loi":{"vi":"Thử đọc lại đề xem nhiệt độ giảm thêm 5 °C tính từ mấy giờ.","en":"Re-read from which hour the extra 5 °C drop begins."}},
            {"vi":"Hợp lí vì trong thực tế nhiệt kế không có số âm","en":"Reasonable because real thermometers never show negative numbers","loi":{"vi":"Thử nhớ nhiệt độ ngăn đá tủ lạnh thường ghi dấu gì trước số độ.","en":"Recall what sign appears on freezer temperatures below 0 °C."}}],
          {"vi":"Lúc 11h nhiệt độ là 0 °C. Giảm thêm 5 °C nghĩa là 0 − 5 = −5 °C, thấp hơn 0 °C nên kết quả 5 °C là không hợp lí.","en":"At 11h the temperature is 0 °C. Dropping 5 °C gives 0 − 5 = −5 °C, below zero, so 5 °C cannot be right."},
          {"loai":"cot","donVi":{"vi":"°C","en":"°C"},"vach":2,"cot":[{"so":6,"nhan":{"vi":"8h","en":"8h"}},{"so":4,"nhan":{"vi":"9h","en":"9h"}},{"so":2,"nhan":{"vi":"10h","en":"10h"}},{"so":0,"nhan":{"vi":"11h","en":"11h"}}],"alt":{"vi":"Biểu đồ cột nhiệt độ kho lạnh theo °C: 8h là 6 °C, 9h là 4 °C, 10h là 2 °C, 11h là 0 °C.","en":"Bar chart of cold room temperature in °C: 8h is 6 °C, 9h is 4 °C, 10h is 2 °C, 11h is 0 °C."}}),
        q("m6-in-apply-tt8", "m6-integers", 0,
          {"vi":"Một tàu ngầm ở độ cao −120 m so với mực nước biển, còn một phao đo ở độ cao 5 m ngay phía trên. Phép tính nào tìm đúng khoảng cách giữa phao và tàu?","en":"A submarine is at −120 m relative to sea level and a buoy is at 5 m directly above it. Which calculation gives the distance between them?"},
          {"vi":"5 − (−120) để tính hiệu độ cao ở hai phía mực nước","en":"5 − (−120) to find the height difference across sea level"},
          [{"vi":"5 + (−120) vì độ sâu của tàu ngầm mang dấu âm","en":"5 + (−120) because the submarine's depth is negative","loi":{"vi":"Thử vẽ mực nước ở 0 rồi xem đoạn từ −120 lên 5 dài hơn 120 m không.","en":"Sketch sea level at 0 and see if −120 to 5 is longer or shorter than 120 m."}},
            {"vi":"(−120) − 5 vì lấy số có phần tự nhiên lớn trừ số nhỏ","en":"(−120) − 5 by subtracting the smaller number from −120","loi":{"vi":"Thử nhớ khoảng cách giữa hai vị trí luôn là số dương hay số âm.","en":"Recall whether a distance between two spots is positive or negative."}},
            {"vi":"120 − 5 vì lấy khoảng cách lớn trừ đi khoảng cách nhỏ","en":"120 − 5 by subtracting the smaller distance from the larger","loi":{"vi":"Thử xem từ −120 lên 0 đã là 120 m, lên tiếp tới 5 thì cộng hay trừ.","en":"From −120 to 0 is 120 m, so going up to 5 adds or subtracts?"}}],
          {"vi":"Khoảng cách theo chiều thẳng đứng bằng độ cao lớn trừ độ cao bé: 5 − (−120) = 5 + 120 = 125 m.","en":"Vertical distance equals the higher level minus the lower level: 5 − (−120) = 5 + 120 = 125 m."}),
        q("m6-io-brackets-tt7", "m6-integer-ops", 3,
          {"vi":"Không cần tính hết, nhìn biểu thức 75 − (75 + 19), Mai nói ngay: \"Kết quả chắc chắn là một số nguyên âm.\" Mai nói đúng hay sai?","en":"Without computing in full, looking at 75 − (75 + 19), Mai says: \"The answer must be a negative integer.\" Is Mai right or wrong?"},
          {"vi":"Đúng, vì bỏ ngoặc thành 75 − 75 − 19, còn lại −19","en":"Right, because removing brackets gives 75 − 75 − 19, leaving −19"},
          [{"vi":"Đúng, vì bên trong ngoặc có dấu cộng nên kết quả luôn âm","en":"Right, because a plus inside brackets always gives a negative","loi":{"vi":"Thử tính biểu thức tương tự 100 − (75 + 19) xem kết quả là âm hay dương.","en":"Try 100 − (75 + 19) to see whether a plus inside brackets always gives a negative."}},
            {"vi":"Sai, vì bỏ ngoặc thành 75 − 75 + 19 bằng 19","en":"Wrong, because removing brackets gives 75 − 75 + 19, which is 19","loi":{"vi":"Thử tính trong ngoặc 75 + 19 trước rồi lấy 75 trừ đi.","en":"Compute 75 + 19 first and subtract it from 75."}},
            {"vi":"Sai, vì 75 trừ 75 bằng 0 nên cả biểu thức bằng 0","en":"Wrong, because 75 minus 75 is 0 so the whole value is 0","loi":{"vi":"Thử viết đầy đủ các số hạng sau khi bỏ dấu ngoặc trước khi thu gọn.","en":"Write out every term after removing brackets before simplifying."}}],
          {"vi":"Trước ngoặc là dấu trừ nên khi bỏ ngoặc phải đổi dấu mọi số hạng bên trong: 75 − (75 + 19) = 75 − 75 − 19 = −19, là số nguyên âm.","en":"With a minus before the brackets, flip every sign inside: 75 − (75 + 19) = 75 − 75 − 19 = −19, a negative integer."}),
        q("m6-io-brackets-tt8", "m6-integer-ops", 1,
          {"vi":"Bảng ghi bốn cách tính nhanh 287 − (87 + 49). Cách nào cho đúng giá trị của biểu thức?","en":"The table shows four quick ways to work out 287 − (87 + 49). Which way gives the correct value?"},
          {"vi":"Cách 1","en":"Way 1"},
          [{"vi":"Cách 2","en":"Way 2","loi":{"vi":"Trong ngoặc là 87 + 49. Bớt đi cả ngoặc thì 49 được cộng thêm hay bị bớt đi?","en":"The bracket holds 87 + 49. When you take it all away, is 49 added or taken away?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"87 + 49 bằng bao nhiêu? So với số bị trừ đi ở cách này.","en":"What is 87 + 49? Compare it with the number taken away here."}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Bớt đi một số dương thì kết quả có thể lớn hơn 287 không?","en":"If you take away a positive number, can the result be more than 287?"}}],
          {"vi":"Bỏ ngoặc sau dấu trừ thì đổi dấu mọi số hạng: 287 − 87 − 49 = 200 − 49 = 151.","en":"Removing brackets after a minus sign changes every sign: 287 − 87 − 49 = 200 − 49 = 151."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Phép tính","en":"Working"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"200 − 49"],[{"vi":"Cách 2","en":"Way 2"},"200 + 49"],[{"vi":"Cách 3","en":"Way 3"},"287 − 38"],[{"vi":"Cách 4","en":"Way 4"},"374 + 49"]],"alt":{"vi":"Bảng bốn cách. Cách 1: 200 − 49. Cách 2: 200 + 49. Cách 3: 287 − 38. Cách 4: 374 + 49.","en":"Table of four ways. Way 1: 200 − 49. Way 2: 200 + 49. Way 3: 287 − 38. Way 4: 374 + 49."}}),
        q("m6-io-multiply-tt7", "m6-integer-ops", 1,
          {"vi":"Long tính (−19) · 21 và được −199. Không cần tính lại, nhận xét nào đúng về kết quả này?","en":"Long works out (−19) · 21 and gets −199. Without redoing it, which remark about this result is right?"},
          {"vi":"Không hợp lí, vì tích phải gần (−20) · 20 = −400","en":"Not reasonable, because it should be close to (−20) · 20 = −400"},
          [{"vi":"Không hợp lí, vì tích này phải là một số dương","en":"Not reasonable, because this product must be positive","loi":{"vi":"Tích này có mấy thừa số âm?","en":"How many negative factors does this product have?"}},
            {"vi":"Hợp lí, vì số âm nhân số dương thì ra số âm","en":"Reasonable, because negative times positive is negative","loi":{"vi":"Dấu thì đã xét rồi. Còn độ lớn thì sao: 19 · 21 vào khoảng bao nhiêu?","en":"That settles the sign. What about the size: roughly what is 19 · 21?"}},
            {"vi":"Hợp lí, vì 9 · 1 = 9 nên tận cùng là 9","en":"Reasonable, because 9 · 1 = 9, so the last digit is 9","loi":{"vi":"−9 cũng tận cùng là 9. Chỉ xem chữ số cuối thì đã đủ chưa?","en":"−9 also ends in 9. Is the last digit enough?"}}],
          {"vi":"Dấu âm và chữ số tận cùng 9 đều đúng, nhưng độ lớn thì sai. 19 · 21 gần bằng 20 · 20 = 400; đáp số đúng là −399.","en":"The minus sign and the last digit 9 are fine, but the size is wrong. 19 · 21 is close to 20 · 20 = 400; the exact answer is −399."}),
        q("m6-io-multiply-tt8", "m6-integer-ops", 3,
          {"vi":"Muốn biết ngay dấu của tích (−2) · 3 · (−5) · (−1) · 4 mà không cần nhân hết các số, cách làm nào đúng nhất?","en":"To find the sign of (−2) · 3 · (−5) · (−1) · 4 quickly without multiplying out, which method is right?"},
          {"vi":"Đếm số thừa số âm: có 3 số lẻ nên tích mang dấu âm","en":"Count negative factors: 3 is odd, so the product is negative"},
          [{"vi":"Đếm tổng số thừa số: có 5 số lẻ nên tích mang dấu âm","en":"Count all factors: 5 is odd, so the product is negative","loi":{"vi":"Thử kiểm tra tích (−2) · 3 · 4 (có 3 thừa số) và (−2) · (−3) · 4 (cũng 3 thừa số).","en":"Compare the signs of (−2) · 3 · 4 and (−2) · (−3) · 4, both with 3 factors."}},
            {"vi":"Xem số có phần tự nhiên lớn nhất là −5 nên lấy dấu âm","en":"Pick the sign of −5 since 5 is the largest natural part","loi":{"vi":"Thử tính (−2) · (−5) xem số có phần lớn nhất quyết định dấu không.","en":"Check (−2) · (−5) to see if the largest part sets the sign."}},
            {"vi":"Thấy có hai thừa số dương là 3 và 4 nên tích dương","en":"See two positive factors 3 and 4 so the product is positive","loi":{"vi":"Thử nhân (−1) · 3 · 4 xem có hai số dương nhưng tích mang dấu gì.","en":"Check the sign of (−1) · 3 · 4 despite two positives."}}],
          {"vi":"Tích các số nguyên khác 0 phụ thuộc số lượng thừa số âm: số chẵn thừa số âm ra dương, số lẻ thừa số âm ra âm. Ở đây có 3 thừa số âm nên tích âm.","en":"The sign of a non-zero integer product depends on the count of negative factors: even gives positive, odd gives negative. Here 3 negative factors give a negative product."}),
        q("m6-io-divisors-tt7", "m6-integer-ops", 0,
          {"vi":"Bảng ghi bốn thẻ số nguyên. Ngọc nói cả bốn số trong bảng đều là ước nguyên của −12. Nhận xét nào đúng?","en":"The table shows four integer cards. Ngoc says all four numbers are integer divisors of −12. Which remark is right?"},
          {"vi":"Chưa đúng vì số 0 không là ước của bất kì số nguyên nào","en":"Not right because 0 is not a divisor of any integer"},
          [{"vi":"Đúng vì số nào nhân với 0 cũng bằng 0","en":"Right because any number times 0 is 0","loi":{"vi":"Thử kiểm tra xem có số nguyên q nào để 0 · q = −12 hay không.","en":"Check whether any integer q satisfies 0 · q = −12."}},
            {"vi":"Chưa đúng vì −4 là số âm nên không là ước của −12","en":"Not right because −4 is negative so it cannot divide −12","loi":{"vi":"Thử tính (−4) · 3 xem có đúng bằng −12 không.","en":"Compute (−4) · 3 to check if it equals −12."}},
            {"vi":"Chưa đúng vì 3 và 6 dương nên không là ước của −12","en":"Not right because positive 3 and 6 cannot divide negative −12","loi":{"vi":"Thử tìm số nguyên q sao cho 3 · q = −12 và 6 · q = −12.","en":"Find integers q so 3 · q = −12 and 6 · q = −12."}}],
          {"vi":"Ta có −12 = (−4) · 3 = 6 · (−2) nên −4, 3, 6 đều là ước của −12. Riêng số 0 không là ước của số nào vì không có phép chia cho 0.","en":"Since −12 = (−4) · 3 = 6 · (−2), −4, 3, and 6 all divide −12. However, 0 divides no integer because division by 0 is undefined."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số","en":"Value"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},"−4"],[{"vi":"Thẻ B","en":"Card B"},"0"],[{"vi":"Thẻ C","en":"Card C"},"3"],[{"vi":"Thẻ D","en":"Card D"},"6"]],"alt":{"vi":"Bảng bốn thẻ số nguyên: Thẻ A −4, Thẻ B 0, Thẻ C 3, Thẻ D 6.","en":"Table of four integer cards: Card A −4, Card B 0, Card C 3, Card D 6."}}),
        q("m6-io-divisors-tt8", "m6-integer-ops", 2,
          {"vi":"Muốn liệt kê đầy đủ tất cả các ước nguyên của −14 mà không sót hay thừa số nào, cách làm nào đúng và gọn nhất?","en":"To list every integer divisor of −14 without missing or adding any extra numbers, which method is neatest and right?"},
          {"vi":"Tìm mọi ước tự nhiên của 14 rồi thêm các số đối của chúng","en":"Find all natural divisors of 14 and add their opposites"},
          [{"vi":"Chỉ liệt kê các số nguyên âm là −1, −2, −7, −14","en":"List only the negative integers −1, −2, −7, −14","loi":{"vi":"Thử tính 2 · (−7) xem số dương 2 có phải ước của −14 không.","en":"Compute 2 · (−7) to see if positive 2 is a divisor of −14."}},
            {"vi":"Tìm các ước tự nhiên của 14 rồi thêm số 0 vào danh sách","en":"Find the natural divisors of 14 and add 0 to the list","loi":{"vi":"Thử kiểm tra xem 0 có chia hết được −14 không.","en":"Check whether −14 can be divided by 0."}},
            {"vi":"Nhân −14 với 0, 1, 2, 3 rồi thêm các số đối","en":"Multiply −14 by 0, 1, 2, 3 and include their opposites","loi":{"vi":"Thử nhớ nhân với 0, 1, 2, 3 cho ta tập hợp ước hay tập hợp bội.","en":"Recall whether multiplying by 0, 1, 2, 3 gives divisors or multiples."}}],
          {"vi":"Các ước tự nhiên của 14 là 1; 2; 7; 14. Thêm các số đối −1; −2; −7; −14 ta được đủ 8 ước nguyên của −14.","en":"The natural divisors of 14 are 1, 2, 7, and 14. Adding their opposites −1, −2, −7, and −14 gives all 8 integer divisors of −14."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6UocLuong1Drills };
})(typeof window === 'undefined' ? globalThis : window);
