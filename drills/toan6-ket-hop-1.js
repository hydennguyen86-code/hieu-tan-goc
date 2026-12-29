/* Bộ luyện Toán 6 ghép hai bài, phần 1: 22 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop56-ket-hop.test.js.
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
    'truc': function (h) {
      var n = (h.den - h.tu) * h.chia, x0 = 30, u = 340 / n, y = 66, s = ln(14, y, 384, y, INK, 2.5) + poly([[382, y - 7], [382, y + 7], [394, y]], INK), i, big, v;
      for (i = 0; i <= n; i++) {
        big = i % h.chia === 0; s += ln(x0 + i * u, y - (big ? 11 : 6), x0 + i * u, y + (big ? 11 : 6), INK, big ? 3 : 1.5, ' data-tick="' + i + '"');
        if (big) { v = h.tu + i / h.chia; s += tx(x0 + i * u, y + 36, v < 0 ? '−' + (-v) : String(v)); }
      }
      h.diem.forEach(function (d) { s += dot(x0 + d.vach * u, y, 6, RED, ' data-part="point"') + sw(x0 + d.vach * u, y - 20, d.nhan); });
      return [120, s];
    },
    'gap': function (h) {
      var n = h.diem.length, top = Math.ceil(Math.max.apply(null, h.diem.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, pt = h.diem.map(function (c, i) { return [x0 + (i + 0.5) * w, y0 - c.so / h.vach * g]; });
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      s += '<polyline points="' + pt.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>';
      h.diem.forEach(function (c, i) { s += dot(pt[i][0], pt[i][1], 6, '#7dd3fc', ' data-part="point"') + sw(pt[i][0], y0 + 26, c.nhan); });
      return [y0 + 39, s];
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
  var GOAL = { vi: 'Mỗi câu cần kiến thức của hai bài. Con tìm xem phải dùng bài nào trước.', en: 'Each question needs two lessons. Work out which one to use first.' };

  KL.toan6KetHop1Drills = [
    {
      id: "toan6-kh-tap-hop-luy-thua", title: {"vi":"Toán 6 · Ghép hai bài: tập hợp, số tự nhiên và luỹ thừa","en":"Maths 6 · Two lessons in one: sets, whole numbers and powers"}, goal: GOAL,
      levels: [
        lv("m6-st-sets", "Dùng kí hiệu và hai cách viết tập hợp", "Set symbols and two ways to describe a set"),
        lv("m6-st-numbers", "Đọc số La Mã và giá trị các hàng", "Roman numerals and place value"),
        lv("m6-wo-props", "Dùng tính chất phép tính để tính nhanh", "Using properties to calculate quickly"),
        lv("m6-wo-divide", "Hiểu và dùng số dư của phép chia", "Understanding and using remainders"),
        lv("m6-pw-def", "Phân biệt cơ số và số mũ", "Telling the base from the exponent"),
        lv("m6-pw-rules", "Tính với luỹ thừa đúng thứ tự", "Working with powers in the right order"),
        lv("m6-pw-apply", "Dùng luỹ thừa cho số lớn và việc lặp lại", "Powers for large numbers and repeated steps")
      ],
      questions: [
        q("m6-st-sets-tt5", "m6-sets", 1,
          {"vi":"Gọi M là tập hợp các ước nguyên âm của 12 mà lớn hơn −5. Viết tập hợp M theo cách liệt kê là gì?","en":"Let M be the set of negative integer divisors of 12 that are greater than −5. How is M written by listing?"},
          {"vi":"M = {−4; −3; −2; −1}","en":"M = {−4, −3, −2, −1}"},
          [{"vi":"M = {−12; −6}","en":"M = {−12, −6}","loi":{"vi":"Trên trục số, −12 và −6 nằm bên trái −5 nên nhỏ hơn −5 chứ không lớn hơn.","en":"On the number line, −12 and −6 lie to the left of −5, so they are less than −5."}},
            {"vi":"M = {−4; −3; −2; −1; 1; 2; 3; 4}","en":"M = {−4, −3, −2, −1, 1, 2, 3, 4}","loi":{"vi":"Tập hợp này gồm cả ước nguyên dương, nhưng đề bài chỉ yêu cầu lấy ước nguyên âm.","en":"This includes positive divisors too, whereas the question asks only for negative divisors."}},
            {"vi":"M = {−6; −4; −3; −2; −1}","en":"M = {−6, −4, −3, −2, −1}","loi":{"vi":"Hãy so sánh vị trí của −6 và −5 trên trục số xem −6 có lớn hơn −5 không.","en":"Compare −6 and −5 on the number line to check whether −6 is greater than −5."}}],
          {"vi":"Các ước nguyên âm của 12 là −12; −6; −4; −3; −2; −1. Chọn các số lớn hơn −5 được M = {−4; −3; −2; −1}.","en":"Negative divisors of 12 are −12, −6, −4, −3, −2, −1. Keeping those greater than −5 gives M = {−4, −3, −2, −1}."}),
        q("m6-st-sets-tt6", "m6-sets", 3,
          {"vi":"Gọi S là tập hợp các số nguyên tố nhỏ hơn 10. Bình viết S = {1; 2; 3; 5; 7; 9}. Bình viết đúng hay sai?","en":"Let S be the set of prime numbers less than 10. Binh writes S = {1, 2, 3, 5, 7, 9}. Is Binh right or wrong?"},
          {"vi":"Sai, vì 1 không là số nguyên tố và 9 là hợp số","en":"Wrong, because 1 is not prime and 9 is composite"},
          [{"vi":"Đúng, vì số lẻ nào nhỏ hơn 10 cũng là số nguyên tố","en":"Right, because every odd number less than 10 is prime","loi":{"vi":"Hãy đếm số ước của từng số lẻ nhỏ hơn 10.","en":"Count the divisors of each odd number less than 10."}},
            {"vi":"Sai, vì phải bỏ số 2 do 2 là số chẵn","en":"Wrong, because 2 must be removed since it is even","loi":{"vi":"Số 2 có bao nhiêu ước tự nhiên? Số chẵn duy nhất là số nguyên tố chính là số mấy?","en":"How many natural divisors does 2 have? Remember 2 is the only even prime."}},
            {"vi":"Đúng, vì số nào trong đó cũng chia hết cho 1 và chính nó","en":"Right, because each of them is divisible by 1 and by itself","loi":{"vi":"Mọi số tự nhiên khác 0 đều như vậy. Số nguyên tố còn phải thoả mãn điều gì nữa?","en":"That is true of every natural number except 0. What else must a prime number satisfy?"}}],
          {"vi":"Số 1 không phải số nguyên tố và 9 = 3 · 3 là hợp số. Tập hợp đúng là S = {2; 3; 5; 7}, nên Bình viết sai.","en":"1 is not prime and 9 = 3 · 3 is composite. The right set is S = {2, 3, 5, 7}, so Binh is wrong."}),
        q("m6-st-numbers-tt5", "m6-sets", 0,
          {"vi":"Một cuốn truyện đánh số chương từ I đến XXX. Lan đọc trước những chương có số chia hết cho cả 4 và 6. Đó là những chương nào?","en":"The chapters of a book are numbered from I to XXX. Lan first reads the chapters whose numbers are divisible by both 4 and 6. Which chapters are they?"},
          {"vi":"XII và XXIV","en":"XII and XXIV"},
          [{"vi":"Chỉ chương XXIV","en":"Only chapter XXIV","loi":{"vi":"Cách này lấy 4 · 6 = 24. Hãy tìm xem có số nhỏ hơn cũng chia hết cho cả 4 và 6 không.","en":"This is 4 · 6 = 24. Is there a smaller number divisible by both 4 and 6?"}},
            {"vi":"XII, XVIII và XXIV","en":"XII, XVIII and XXIV","loi":{"vi":"Ba số này đều chia hết cho 6. Hãy thử chia từng số cho 4.","en":"All three are divisible by 6. Now try dividing each one by 4."}},
            {"vi":"XII và XXVI","en":"XII and XXVI","loi":{"vi":"Hãy đổi lại XXVI ra số tự nhiên: chữ số I đứng sau V thì cộng hay trừ?","en":"Change XXVI into an ordinary number again. When I comes after V, do you add or subtract?"}}],
          {"vi":"Số chia hết cho cả 4 và 6 là bội của BCNN(4, 6) = 12. Từ 1 đến 30 có 12 và 24, viết bằng số La Mã là XII và XXIV.","en":"Numbers divisible by both 4 and 6 are multiples of LCM(4, 6) = 12. From 1 to 30 these are 12 and 24, written XII and XXIV."}),
        q("m6-st-numbers-tt6", "m6-sets", 2,
          {"vi":"Bảng ghi số phòng bằng chữ số La Mã. Phòng nào có số thứ tự vừa chia hết cho 2 vừa chia hết cho 9?","en":"The table lists room numbers in Roman numerals. Which room number is divisible by both 2 and 9?"},
          {"vi":"Phòng 2","en":"Room 2"},
          [{"vi":"Phòng 1","en":"Room 1","loi":{"vi":"XIV bằng 14, chia hết cho 2 nhưng tổng các chữ số là 5 nên không chia hết cho 9.","en":"XIV is 14, divisible by 2, but its digit sum is 5 so it is not divisible by 9."}},
            {"vi":"Phòng 3","en":"Room 3","loi":{"vi":"XXIV bằng 24, chia hết cho 2 và cho 3 nhưng thử chia 24 cho 9 xem có hết không.","en":"XXIV is 24, divisible by 2 and 3, yet check whether 24 is divisible by 9."}},
            {"vi":"Phòng 4","en":"Room 4","loi":{"vi":"XXVII bằng 27, chia hết cho 9 nhưng là số lẻ nên không chia hết cho 2.","en":"XXVII is 27, divisible by 9, yet it is odd so it is not divisible by 2."}}],
          {"vi":"Đổi ra số tự nhiên: Phòng 1 là 14, Phòng 2 là 18, Phòng 3 là 24, Phòng 4 là 27. Chỉ 18 vừa chẵn vừa có tổng chữ số bằng 9. Chọn Phòng 2.","en":"Converting gives 14, 18, 24, and 27. Only 18 is both even and divisible by 9. Choose Room 2."},
          {"loai":"bang","cot":[{"vi":"Phòng","en":"Room"},{"vi":"Số La Mã","en":"Roman"}],"hang":[[{"vi":"Phòng 1","en":"Room 1"},"XIV"],[{"vi":"Phòng 2","en":"Room 2"},"XVIII"],[{"vi":"Phòng 3","en":"Room 3"},"XXIV"],[{"vi":"Phòng 4","en":"Room 4"},"XXVII"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Phòng 1 ghi XIV, Phòng 2 ghi XVIII, Phòng 3 ghi XXIV, Phòng 4 ghi XXVII.","en":"2-column 4-row table: Room 1 is XIV, Room 2 is XVIII, Room 3 is XXIV, Room 4 is XXVII."}}),
        q("m6-wo-props-tt5", "m6-whole-ops", 2,
          {"vi":"Tính nhanh giá trị biểu thức 25 · 3² · 4 bằng cách nhóm các thừa số hợp lí.","en":"Compute 25 · 3² · 4 quickly by grouping factors smartly."},
          {"vi":"900","en":"900"},
          [{"vi":"600","en":"600","loi":{"vi":"Cách này tính nhầm 3² thành 3 · 2 = 6 rồi nhân với 100.","en":"This evaluated 3² as 3 · 2 = 6 before multiplying by 100."}},
            {"vi":"109","en":"109","loi":{"vi":"Cách này nhóm 25 · 4 = 100 rồi cộng thêm 9 thay vì nhân với 9.","en":"This grouped 25 · 4 = 100 and then added 9 instead of multiplying by 9."}},
            {"vi":"3 600","en":"3 600","loi":{"vi":"Cách này đã nhân 25 · 4 = 100 rồi lại nhân thừa số 4 thêm một lần nữa với 9.","en":"This multiplied by 4 twice, once with 25 and again with 9."}}],
          {"vi":"Nhóm 25 · 4 = 100 và tính 3² = 9, nên 25 · 3² · 4 = (25 · 4) · 9 = 100 · 9 = 900.","en":"Group 25 · 4 = 100 and evaluate 3² = 9, giving 100 · 9 = 900."}),
        q("m6-wo-props-tt6", "m6-whole-ops", 0,
          {"vi":"Nam tính nhanh (−25) · 13 · (−4) theo sơ đồ ba bước. Nam sai ở bước nào?","en":"Nam computes (−25) · 13 · (−4) quickly using this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử đổi thứ tự nhân hai số nhỏ như (−2) · 5 và 5 · (−2) xem tích có đổi không.","en":"Try swapping two smaller factors like (−2) · 5 and 5 · (−2) to see if the product changes."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy lấy kết quả ghi ở ô trước rồi nhân lại với 13.","en":"Take the result in the box before it and multiply by 13 again."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy đếm xem tích ban đầu có mấy thừa số âm, rồi đoán dấu của kết quả trước khi nhìn sơ đồ.","en":"Count the negative factors in the original product and predict the sign of the answer before looking at the diagram."}}],
          {"vi":"Nhóm [(−25) · (−4)] · 13 là đúng, nhưng tích hai số nguyên âm phải là số dương: (−25) · (−4) = 100, nên kết quả là 1 300. Bước 2 sai.","en":"Grouping [(−25) · (−4)] · 13 is valid, but (−25) · (−4) = 100 (positive), giving 1 300. Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"1. [(−25) · (−4)] · 13","en":"1. [(−25) · (−4)] · 13"},{"vi":"2. = (−100) · 13","en":"2. = (−100) · 13"},{"vi":"3. = −1 300","en":"3. = −1 300"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 [(−25) · (−4)] · 13; Bước 2 = (−100) · 13; Bước 3 = −1 300.","en":"3-step arrow diagram: Step 1 [(−25) · (−4)] · 13; Step 2 = (−100) · 13; Step 3 = −1 300."}}),
        q("m6-wo-divide-tt5", "m6-whole-ops", 3,
          {"vi":"Biểu đồ cho biết số học sinh của bốn câu lạc bộ. Câu lạc bộ nào khi xếp hàng 12 hay hàng 15 đều dư đúng 10 bạn?","en":"The chart shows the student counts of four clubs. Which club leaves exactly 10 students over when lining up in rows of 12 or 15?"},
          {"vi":"CLB A","en":"Club A"},
          [{"vi":"CLB B","en":"Club B","loi":{"vi":"Cách này tính nhầm 60 − 10 = 50; hãy thử chia 50 cho 12 xem số dư bằng mấy.","en":"This computed 60 − 10 = 50; divide 50 by 12 to check the actual remainder."}},
            {"vi":"CLB C","en":"Club C","loi":{"vi":"Số 80 chia cho 12 dư 8 và chia cho 15 dư 5, không phải dư 10.","en":"80 leaves remainder 8 on division by 12 and 5 on division by 15, not 10."}},
            {"vi":"CLB D","en":"Club D","loi":{"vi":"Số 60 chia hết cho cả 12 và 15 nên khi xếp hàng không dư bạn nào.","en":"60 is divisible by both 12 and 15, leaving 0 students over."}}],
          {"vi":"Vì xếp hàng 12 hay 15 đều dư 10 nên bớt 10 bạn sẽ chia hết cho 12 và 15. BCNN(12, 15) = 60, cộng 10 được 70 bạn. Chọn CLB A.","en":"Subtracting 10 gives a multiple of 12 and 15. LCM(12, 15) = 60, and 60 + 10 = 70 students. Choose Club A."},
          {"loai":"cot","donVi":{"vi":"bạn","en":"students"},"vach":10,"cot":[{"so":70,"nhan":{"vi":"CLB A","en":"Club A"}},{"so":50,"nhan":{"vi":"CLB B","en":"Club B"}},{"so":80,"nhan":{"vi":"CLB C","en":"Club C"}},{"so":60,"nhan":{"vi":"CLB D","en":"Club D"}}],"alt":{"vi":"Biểu đồ cột số bạn của 4 câu lạc bộ: CLB A 70, CLB B 50, CLB C 80, CLB D 60.","en":"Bar chart of club sizes: Club A 70, Club B 50, Club C 80, Club D 60."}}),
        q("m6-wo-divide-tt6", "m6-whole-ops", 1,
          {"vi":"Bảng ghi bốn số tự nhiên. Thẻ nào ghi số chia cho 5 dư 2 và chia cho 9 cũng dư 2?","en":"The table lists four natural numbers. Which card shows a number leaving remainder 2 when divided by 5 and by 9?"},
          {"vi":"Thẻ A","en":"Card A"},
          [{"vi":"Thẻ B","en":"Card B","loi":{"vi":"Số 142 chia cho 5 dư 2, nhưng tổng chữ số là 7 nên chia cho 9 dư 7.","en":"142 leaves remainder 2 on division by 5, but its digit sum is 7, so division by 9 leaves 7."}},
            {"vi":"Thẻ C","en":"Card C","loi":{"vi":"Số 155 tận cùng bằng 5 nên chia hết cho 5, không dư 2.","en":"155 ends in 5, so it is divisible by 5 with remainder 0."}},
            {"vi":"Thẻ D","en":"Card D","loi":{"vi":"Số 162 có tổng chữ số bằng 9 nên chia hết cho 9, không dư 2.","en":"162 has digit sum 9, so it is divisible by 9 with remainder 0."}}],
          {"vi":"Bớt 2 ở số 137 được 135; số 135 tận cùng là 5 và tổng chữ số bằng 9 nên chia hết cho cả 5 và 9. Vậy 137 chia 5 và chia 9 đều dư 2. Chọn Thẻ A.","en":"137 − 2 = 135, which ends in 5 and has digit sum 9, so 135 is divisible by 5 and 9. Choose Card A."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},"137"],[{"vi":"Thẻ B","en":"Card B"},"142"],[{"vi":"Thẻ C","en":"Card C"},"155"],[{"vi":"Thẻ D","en":"Card D"},"162"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Thẻ A 137, Thẻ B 142, Thẻ C 155, Thẻ D 162.","en":"2-column 4-row table: Card A 137, Card B 142, Card C 155, Card D 162."}}),
        q("m6-pw-def-tt5", "m6-powers", 1,
          {"vi":"Gấp đôi một tờ giấy liên tiếp 5 lần rồi cắt theo nếp gấp thì được 2⁵ mảnh giấy. Xếp hết số mảnh giấy đó vào các phong bì, mỗi phong bì 6 mảnh thì còn thừa mấy mảnh?","en":"Folding a sheet of paper in half 5 times and cutting along creases gives 2⁵ pieces. Packing them into envelopes of 6 pieces each, how many pieces are left over?"},
          {"vi":"2 mảnh","en":"2 pieces"},
          [{"vi":"4 mảnh","en":"4 pieces","loi":{"vi":"Cách này tính nhầm 2⁵ thành 2 · 5 = 10 rồi chia cho 6; hãy viết đủ 5 thừa số 2 nhân với nhau.","en":"This wrongly took 2⁵ as 2 · 5 = 10 before dividing by 6; multiply five factors of 2 together."}},
            {"vi":"1 mảnh","en":"1 piece","loi":{"vi":"Cách này đổi nhầm cơ số và số mũ thành 5² = 25; hãy kiểm tra số nào là cơ số trong 2⁵.","en":"This swapped base and exponent into 5² = 25; check which number is the base in 2⁵."}},
            {"vi":"5 mảnh","en":"5 pieces","loi":{"vi":"Số 5 là số phong bì xếp đầy khi chia 32 cho 6, chưa phải số mảnh giấy thừa.","en":"5 is the number of full envelopes when dividing 32 by 6, not the leftover pieces."}}],
          {"vi":"Số mảnh giấy là 2⁵ = 2 · 2 · 2 · 2 · 2 = 32 mảnh. Phép chia có dư: 32 = 6 · 5 + 2, nên còn thừa 2 mảnh.","en":"Number of pieces = 2⁵ = 32. With remainder: 32 = 6 · 5 + 2, so 2 pieces remain."}),
        q("m6-pw-def-tt6", "m6-powers", 3,
          {"vi":"Hùng tính 3⁴ bằng 3 · 4 = 12, rồi cộng thêm 1 được 13 và kết luận giá trị biểu thức 3⁴ + 1 là số nguyên tố. Hùng nói đúng hay sai?","en":"Hung computes 3⁴ as 3 · 4 = 12, adds 1 to get 13, and concludes 3⁴ + 1 is a prime number. Is Hung right or wrong?"},
          {"vi":"Sai, vì 3⁴ + 1 bằng 82 là hợp số","en":"Wrong, because 3⁴ + 1 equals 82, which is composite"},
          [{"vi":"Đúng, vì 3 · 4 + 1 bằng 13 là số nguyên tố","en":"Right, because 3 · 4 + 1 equals 13, a prime","loi":{"vi":"Luỹ thừa 3⁴ là tích của bốn thừa số 3 chứ không phải phép nhân 3 · 4.","en":"The power 3⁴ is the product of four 3s, not 3 · 4."}},
            {"vi":"Sai, vì 3⁴ + 1 bằng 65 chia hết cho 5","en":"Wrong, because 3⁴ + 1 equals 65, divisible by 5","loi":{"vi":"Số 64 là giá trị của 4³ chứ không phải 3⁴; hãy tính lại tích 3 · 3 · 3 · 3.","en":"64 is 4³, not 3⁴; recompute 3 · 3 · 3 · 3."}},
            {"vi":"Đúng, vì 3⁴ là số lẻ nên cộng thêm 1 ra số nguyên tố","en":"Right, because 3⁴ is odd so adding 1 gives a prime","loi":{"vi":"Số lẻ cộng thêm 1 luôn ra số chẵn lớn hơn 2; số chẵn lớn hơn 2 có là số nguyên tố không?","en":"An odd number plus 1 is always an even number above 2; can that be prime?"}}],
          {"vi":"3⁴ = 3 · 3 · 3 · 3 = 81, nên 3⁴ + 1 = 82. Vì 82 là số chẵn lớn hơn 2 (chia hết cho 2) nên là hợp số; Hùng nói sai.","en":"3⁴ = 81, so 3⁴ + 1 = 82. Being even and greater than 2, 82 is composite; Hung is wrong."}),
        q("m6-pw-rules-tt5", "m6-powers", 0,
          {"vi":"Để tìm số dư khi chia giá trị biểu thức 2⁶ : 2² + 7 cho 5, Minh làm theo sơ đồ ba bước dưới đây. Minh sai ở bước nào?","en":"To find the remainder when 2⁶ : 2² + 7 is divided by 5, Minh follows this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy lấy kết quả ghi ở ô trước rồi cộng lại một lần.","en":"Take the result in the box before it and do the addition again."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy lấy kết quả ghi ở ô trước rồi thử chia lại cho 5.","en":"Take the result in the box before it and divide by 5 again."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy tính cả biểu thức theo cách khác: đổi hết luỹ thừa ra số tự nhiên rồi so kết quả cuối.","en":"Work out the whole expression another way: turn every power into a plain number, then compare the final result."}}],
          {"vi":"Chia hai luỹ thừa cùng cơ số phải trừ số mũ: 2⁶ : 2² = 2⁴ = 16 (không chia 6 : 2 = 3). Khi đó 16 + 7 = 23, chia 5 dư 3. Bước 1 sai.","en":"Dividing same-base powers subtracts exponents: 2⁶ : 2² = 2⁴ = 16 (not 2³). Then 16 + 7 = 23 gives remainder 3. Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"1. 2⁶ : 2² = 2³ = 8","en":"1. 2⁶ : 2² = 2³ = 8"},{"vi":"2. Tính 8 + 7 = 15","en":"2. Compute 8 + 7 = 15"},{"vi":"3. Chia 15 cho 5 được dư 0","en":"3. Divide 15 by 5: remainder 0"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 tính 2⁶ : 2² = 2³ = 8; Bước 2 tính 8 + 7 = 15; Bước 3 chia 15 cho 5 được dư 0.","en":"3-step arrow diagram: Step 1 2⁶ : 2² = 2³ = 8; Step 2 Compute 8 + 7 = 15; Step 3 Divide 15 by 5: remainder 0."}}),
        q("m6-pw-rules-tt6", "m6-powers", 2,
          {"vi":"Bảng ghi bốn biểu thức chứa luỹ thừa. Biểu thức nào có giá trị chia hết cho cả 5 và 9?","en":"The table shows four expressions with powers. Which expression has a value divisible by both 5 and 9?"},
          {"vi":"Biểu thức C","en":"Expr C"},
          [{"vi":"Biểu thức A","en":"Expr A","loi":{"vi":"Tính 3² · 3 = 27 rồi cộng 4 được 31; số tận cùng là 1 có chia hết cho 5 không?","en":"3² · 3 = 27 and 27 + 4 = 31; can a number ending in 1 be divisible by 5?"}},
            {"vi":"Biểu thức B","en":"Expr B","loi":{"vi":"Tính 2⁵ : 2² + 1 được 9, chia hết cho 9 nhưng có chia hết cho 5 không?","en":"2⁵ : 2² + 1 equals 9, divisible by 9, but is it divisible by 5?"}},
            {"vi":"Biểu thức D","en":"Expr D","loi":{"vi":"Tính 2³ · 5 + 10 được 50, chia hết cho 5 nhưng tổng các chữ số có chia hết cho 9 không?","en":"2³ · 5 + 10 equals 50, divisible by 5, but is its digit sum divisible by 9?"}}],
          {"vi":"Tính từng biểu thức: A = 31, B = 9, C = 25 + 20 = 45, D = 40 + 10 = 50. Chỉ 45 chia hết cho cả 5 và 9 (Biểu thức C).","en":"Values: A = 31, B = 9, C = 25 + 20 = 45, D = 40 + 10 = 50. Only 45 is divisible by both 5 and 9 (Expr C)."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Biểu thức","en":"Expression"}],"hang":[[{"vi":"Biểu thức A","en":"Expr A"},"3² · 3 + 4"],[{"vi":"Biểu thức B","en":"Expr B"},"2⁵ : 2² + 1"],[{"vi":"Biểu thức C","en":"Expr C"},"5² + 4 · 5"],[{"vi":"Biểu thức D","en":"Expr D"},"2³ · 5 + 10"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Biểu thức A là 3² · 3 + 4; Biểu thức B là 2⁵ : 2² + 1; Biểu thức C là 5² + 4 · 5; Biểu thức D là 2³ · 5 + 10.","en":"2-column 4-row table: Expr A 3² · 3 + 4; Expr B 2⁵ : 2² + 1; Expr C 5² + 4 · 5; Expr D 2³ · 5 + 10."}}),
        q("m6-pw-apply-tt5", "m6-powers", 2,
          {"vi":"Biểu đồ ghi số hộp sữa bốn phân xưởng sản xuất trong tuần, đơn vị là 10³ hộp. Gộp Xưởng A và Xưởng B rồi đóng vào các kiện lớn 125 hộp thì được bao nhiêu kiện?","en":"The bar chart shows weekly milk cartons by four sites, in units of 10³ cartons. Combining Site A and B into crates of 125 cartons, how many crates are filled?"},
          {"vi":"80 kiện","en":"80 crates"},
          [{"vi":"8 kiện","en":"8 crates","loi":{"vi":"Số 8 là số kiện của 1 000 hộp; tổng Xưởng A và Xưởng B bằng bao nhiêu lần 1 000 hộp?","en":"8 crates hold 1 000 cartons; how many thousands do Site A and B make together?"}},
            {"vi":"48 kiện","en":"48 crates","loi":{"vi":"Số này mới tính riêng Xưởng A (6 000 : 125); cần gộp thêm số hộp của Xưởng B.","en":"This covers only Site A (6 000 : 125); include Site B as well."}},
            {"vi":"160 kiện","en":"160 crates","loi":{"vi":"Số này là tổng kiện của cả bốn phân xưởng; đề bài chỉ gộp Xưởng A và Xưởng B.","en":"This counts all four sites; the question only combines Site A and B."}}],
          {"vi":"Tổng Xưởng A và B là (6 + 4) · 10³ = 10 · 1 000 = 10 000 hộp. Vì 1 000 = 125 · 8 nên 10 000 : 125 = 10 · 8 = 80 kiện.","en":"Sites A and B total (6 + 4) · 10³ = 10 000 cartons. Since 1 000 = 125 · 8, 10 000 : 125 = 80 crates."},
          {"loai":"cot","donVi":{"vi":"10³ hộp","en":"10³ cartons"},"vach":2,"cot":[{"so":6,"nhan":{"vi":"Xưởng A","en":"Site A"}},{"so":4,"nhan":{"vi":"Xưởng B","en":"Site B"}},{"so":8,"nhan":{"vi":"Xưởng C","en":"Site C"}},{"so":2,"nhan":{"vi":"Xưởng D","en":"Site D"}}],"alt":{"vi":"Biểu đồ cột số hộp sữa đơn vị 10³ hộp, mỗi vạch 2: Xưởng A là 6, Xưởng B là 4, Xưởng C là 8, Xưởng D là 2.","en":"Bar chart in 10³ cartons, 2 per tick: Site A 6, Site B 4, Site C 8, Site D 2."}}),
        q("m6-pw-apply-tt6", "m6-powers", 0,
          {"vi":"Một thư viện quận có 4 · 10⁴ + 2 · 10² + 7 cuốn sách. Mai viết số sách đó là 40 207 và nói chữ số hàng nghìn bằng 0. Mai nói đúng hay sai?","en":"A district library holds 4 · 10⁴ + 2 · 10² + 7 books. Mai writes this as 40 207 and says the thousands digit is 0. Is Mai right or wrong?"},
          {"vi":"Đúng, vì 4 · 10⁴ là 40 000 và hàng nghìn không có nên ghi 0","en":"Right, as 4 · 10⁴ is 40 000 and the missing thousands place is 0"},
          [{"vi":"Sai, vì số sách phải viết là 4 207 nên chữ số hàng nghìn là 4","en":"Wrong, because the number is 4 207 so the thousands digit is 4","loi":{"vi":"Hãy đếm số chữ số 0 của 10⁴ xem 4 · 10⁴ bằng 4 000 hay 40 000.","en":"Count the zeros in 10⁴ to see whether 4 · 10⁴ is 4 000 or 40 000."}},
            {"vi":"Sai, vì số sách phải viết là 427 do ghép ba chữ số 4, 2, 7","en":"Wrong, because putting 4, 2, 7 together gives 427","loi":{"vi":"Mỗi luỹ thừa của 10 ứng với một hàng riêng; hàng nào vắng mặt vẫn phải ghi chữ số 0 giữ chỗ.","en":"Each power of 10 marks a place value; any missing place needs a 0 placeholder."}},
            {"vi":"Đúng, vì 4 · 10⁴ bằng 400 000 nên chữ số hàng nghìn là 0","en":"Right, because 4 · 10⁴ equals 400 000 so the thousands digit is 0","loi":{"vi":"Số mũ của 10⁴ là 4, nên sau chữ số 4 chỉ có bốn chữ số 0 chứ không phải năm.","en":"The exponent in 10⁴ is 4, so there are four zeros after 4, not five."}}],
          {"vi":"4 · 10⁴ = 40 000, 2 · 10² = 200, cộng thêm 7 được 40 207. Cả hàng nghìn và hàng chục đều bằng 0, nên Mai nói đúng.","en":"4 · 10⁴ = 40 000 and 2 · 10² = 200, plus 7 gives 40 207. Its thousands digit is 0, so Mai is right."})
      ]
    },
    {
      id: "toan6-kh-chia-het-uoc-boi", title: {"vi":"Toán 6 · Ghép hai bài: chia hết, số nguyên tố, ƯCLN và BCNN","en":"Maths 6 · Two lessons in one: divisibility, primes, GCD and LCM"}, goal: GOAL,
      levels: [
        lv("m6-dv-rules", "Dùng dấu hiệu chia hết cho 2, 3, 5, 9", "Divisibility tests for 2, 3, 5 and 9"),
        lv("m6-dv-prop", "Xét tính chia hết của một tổng, một tích", "Divisibility of sums and products"),
        lv("m6-dv-apply", "Dùng chia hết để xếp hàng, đóng gói", "Divisibility in rows and packing"),
        lv("m6-pr-def", "Nhận ra số nguyên tố và hợp số", "Recognising prime and composite numbers"),
        lv("m6-pr-factor", "Phân tích ra thừa số nguyên tố", "Prime factorisation"),
        lv("m6-pr-apply", "Dùng số nguyên tố vào xếp hình, mật mã", "Primes in rectangles and codes"),
        lv("m6-gl-gcd", "Tìm ước chung và ƯCLN", "Common divisors and the GCD"),
        lv("m6-gl-lcm", "Tìm bội chung và BCNN", "Common multiples and the LCM"),
        lv("m6-gl-apply", "Chọn ƯCLN hay BCNN cho bài toán thật", "Choosing the GCD or the LCM")
      ],
      questions: [
        q("m6-dv-rules-tt5", "m6-divisibility", 3,
          {"vi":"Gọi M là tập hợp các số tự nhiên có dạng 5a5 (chữ số a ở hàng chục) chia hết cho 3 nhưng không chia hết cho 9. Viết tập hợp M theo cách liệt kê là gì?","en":"Let M be the set of natural numbers of the form 5a5 (digit a in the tens place) divisible by 3 but not by 9. How is M written by listing?"},
          {"vi":"M = {525; 555}","en":"M = {525, 555}"},
          [{"vi":"M = {525; 555; 585}","en":"M = {525, 555, 585}","loi":{"vi":"Hãy tính tổng các chữ số của 585 xem số này có chia hết cho 9 không.","en":"Find the sum of digits of 585 to check whether it is divisible by 9."}},
            {"vi":"M = {585}","en":"M = {585}","loi":{"vi":"Số 585 có tổng các chữ số bằng 18 nên chia hết cho 9, trái với điều kiện đề bài.","en":"585 has digit sum 18, so it is divisible by 9, breaking the condition."}},
            {"vi":"M = {505; 535; 565}","en":"M = {505, 535, 565}","loi":{"vi":"Hãy cộng ba chữ số của 505 xem tổng bằng 10 có chia hết cho 3 không.","en":"Add the digits of 505 to check whether 10 is divisible by 3."}}],
          {"vi":"Tổng chữ số là 5 + a + 5 = 10 + a chia hết cho 3 nên a ∈ {2; 5; 8}. Loại a = 8 vì 585 có tổng 18 chia hết cho 9. Vậy M = {525; 555}.","en":"Digit sum 10 + a is divisible by 3 for a in {2, 5, 8}. Drop 8 since 585 has digit sum 18 (divisible by 9). Thus M = {525, 555}."}),
        q("m6-dv-rules-tt6", "m6-divisibility", 1,
          {"vi":"Bảng ghi mã số bốn kho hàng. Dùng dấu hiệu chia hết để loại nhanh hợp số, kho nào có mã số là số nguyên tố?","en":"The table lists codes of four warehouses. Using divisibility rules to rule out composite numbers, which warehouse has a prime code?"},
          {"vi":"Kho C","en":"Depot C"},
          [{"vi":"Kho A","en":"Depot A","loi":{"vi":"Hãy cộng các chữ số của 213 xem số này có chia hết cho 3 không.","en":"Add the digits of 213 to check whether it is divisible by 3."}},
            {"vi":"Kho B","en":"Depot B","loi":{"vi":"Số 405 lớn hơn 5 và có chữ số tận cùng là 5 nên có thêm ước nào ngoài 1 và chính nó?","en":"405 is greater than 5 and ends in 5, so what extra divisor does it have?"}},
            {"vi":"Kho D","en":"Depot D","loi":{"vi":"Hãy tính tổng các chữ số của 117 để kiểm tra dấu hiệu chia hết cho 3 và 9.","en":"Compute the digit sum of 117 to test divisibility by 3 and 9."}}],
          {"vi":"213 chia hết cho 3, 405 chia hết cho 5, 117 chia hết cho 9 nên đều là hợp số. Chỉ 53 chỉ có hai ước 1 và 53 nên Kho C là số nguyên tố.","en":"213 is divisible by 3, 405 by 5, and 117 by 9, so all three are composite. Only 53 is prime (Depot C)."},
          {"loai":"bang","cot":[{"vi":"Kho","en":"Depot"},{"vi":"Mã số","en":"Code"}],"hang":[[{"vi":"Kho A","en":"Depot A"},"213"],[{"vi":"Kho B","en":"Depot B"},"405"],[{"vi":"Kho C","en":"Depot C"},"53"],[{"vi":"Kho D","en":"Depot D"},"117"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Kho A mã 213, Kho B mã 405, Kho C mã 53, Kho D mã 117.","en":"2-column 4-row table: Depot A 213, Depot B 405, Depot C 53, Depot D 117."}}),
        q("m6-dv-prop-tt5", "m6-divisibility", 1,
          {"vi":"Không cần tính ra giá trị cụ thể, tổng 2⁴ · 5 + 3³ · 2 chắc chắn chia hết cho số nào sau đây?","en":"Without computing the exact value, which number definitely divides the sum 2⁴ · 5 + 3³ · 2?"},
          {"vi":"2","en":"2"},
          [{"vi":"3","en":"3","loi":{"vi":"Hãy xem lần lượt từng số hạng có thừa số 3 không.","en":"Check each term in turn: does it have a factor of 3?"}},
            {"vi":"5","en":"5","loi":{"vi":"Hãy xem lần lượt từng số hạng có thừa số 5 không.","en":"Check each term in turn: does it have a factor of 5?"}},
            {"vi":"9","en":"9","loi":{"vi":"Hãy xem lần lượt từng số hạng có thừa số 9 không.","en":"Check each term in turn: does it have a factor of 9?"}}],
          {"vi":"2⁴ · 5 có thừa số 2 và 3³ · 2 cũng có thừa số 2 nên cả hai số hạng đều chia hết cho 2. Do đó tổng chia hết cho 2 (thử lại: 80 + 54 = 134 ⋮ 2).","en":"Both 2⁴ · 5 and 3³ · 2 have a factor of 2, so their sum is divisible by 2 (check: 80 + 54 = 134)."}),
        q("m6-dv-prop-tt6", "m6-divisibility", 3,
          {"vi":"Biết hai số nguyên −24 và 36 đều chia hết cho −6. Nam nói tổng (−24) + 36 chắc chắn chia hết cho −6 mà không cần cộng trước. Nam nói đúng hay sai?","en":"Both integers −24 and 36 are divisible by −6. Nam says the sum (−24) + 36 is definitely divisible by −6 without adding first. Is Nam right or wrong?"},
          {"vi":"Đúng, vì mỗi số hạng đều chia hết cho −6 nên tổng cũng chia hết","en":"Right, since both terms are divisible by −6, so is their sum"},
          [{"vi":"Sai, vì tính chất chia hết của tổng không áp dụng cho số âm","en":"Wrong, because the sum divisibility rule fails for negative numbers","loi":{"vi":"Hãy thử cộng (−24) + 36 = 12 rồi kiểm tra xem 12 có viết được thành (−6) · (−2) không.","en":"Add (−24) + 36 = 12 and check if 12 equals (−6) · (−2)."}},
            {"vi":"Sai, vì 36 là số dương nên không chia hết cho số âm −6","en":"Wrong, because positive 36 cannot be divisible by negative −6","loi":{"vi":"Trong tập số nguyên, hãy thử nhân (−6) · (−6) xem có bằng đúng 36 không.","en":"In integers, multiply (−6) · (−6) to see if it equals 36."}},
            {"vi":"Đúng, vì hai số nguyên nào cộng lại cũng chia hết cho −6","en":"Right, because any two integers added together divide by −6","loi":{"vi":"Thử ví dụ (−24) + 1 = −23 xem có chia hết cho −6 không; cần điều kiện ở từng số hạng.","en":"Try (−24) + 1 = −23; the rule requires each term to be divisible by −6."}}],
          {"vi":"Vì −24 = (−6) · 4 và 36 = (−6) · (−6) đều chia hết cho −6 nên tổng của chúng cũng chia hết cho −6 (12 = (−6) · (−2)). Nam nói đúng.","en":"Both −24 and 36 are multiples of −6, so their sum is too (12 = (−6) · (−2)). Nam is right."}),
        q("m6-dv-apply-tt5", "m6-divisibility", 0,
          {"vi":"Biểu đồ tranh ghi số quyển vở của ba lớp. Cô giáo chia đều vở của từng lớp thành các phần thưởng có số quyển như nhau và lớn nhất có thể. Mỗi phần thưởng có mấy quyển?","en":"The pictogram shows notebooks collected by three classes. The teacher splits each class's notebooks evenly into packs with the largest equal size possible. How many notebooks per pack?"},
          {"vi":"6 quyển","en":"6 notebooks"},
          [{"vi":"3 quyển","en":"3 notebooks","loi":{"vi":"3 chia hết cả 30, 42 và 24 nhưng chưa phải ước chung lớn nhất; hãy tìm ước chung lớn hơn 3.","en":"3 divides 30, 42, and 24, yet it is not the greatest common divisor; look for a larger one."}},
            {"vi":"12 quyển","en":"12 notebooks","loi":{"vi":"Thử chia 30 và 42 cho 12 xem có chia hết không.","en":"Try dividing 30 and 42 by 12 to see if both divide evenly."}},
            {"vi":"2 quyển","en":"2 notebooks","loi":{"vi":"2 là ước chung nhưng đề bài hỏi số quyển mỗi phần lớn nhất có thể.","en":"2 is a common divisor, but the question asks for the largest possible pack size."}}],
          {"vi":"Số vở ba lớp lần lượt là 30, 42 và 24 quyển. Số quyển mỗi phần lớn nhất là ƯCLN(30, 42, 24) = 6 quyển.","en":"The three classes have 30, 42, and 24 notebooks. The largest equal pack size is GCD(30, 42, 24) = 6 notebooks."},
          {"loai":"tranh","moiHinh":6,"vat":{"vi":"quyển","en":"notebooks"},"hang":[{"soHinh":5,"nhan":{"vi":"Lớp 6A","en":"Class 6A"}},{"soHinh":7,"nhan":{"vi":"Lớp 6B","en":"Class 6B"}},{"soHinh":4,"nhan":{"vi":"Lớp 6C","en":"Class 6C"}}],"alt":{"vi":"Biểu đồ tranh số quyển vở, mỗi hình 6 quyển: Lớp 6A 5 hình, Lớp 6B 7 hình, Lớp 6C 4 hình.","en":"Pictogram of notebooks, 6 per icon: Class 6A 5 icons, Class 6B 7 icons, Class 6C 4 icons."}}),
        q("m6-dv-apply-tt6", "m6-divisibility", 2,
          {"vi":"Bảng ghi số bánh của bốn lô hàng. Lô hàng nào đóng vừa hết vào các hộp 9 cái không thừa cái nào và được nhiều hơn 30 hộp?","en":"The table lists cakes in four batches. Which batch packs evenly into 9-cake boxes with none left over and yields more than 30 boxes?"},
          {"vi":"Lô 2","en":"Batch 2"},
          [{"vi":"Lô 1","en":"Batch 1","loi":{"vi":"Số 252 chia hết cho 9, nhưng hãy chia 252 : 9 xem có được nhiều hơn 30 hộp không.","en":"252 is divisible by 9, yet check whether 252 : 9 exceeds 30 boxes."}},
            {"vi":"Lô 3","en":"Batch 3","loi":{"vi":"Tổng các chữ số của 408 là 12 nên chia hết cho 3, nhưng có chia hết cho 9 không?","en":"408 has digit sum 12, divisible by 3, but is it divisible by 9?"}},
            {"vi":"Lô 4","en":"Batch 4","loi":{"vi":"Hãy cộng các chữ số của 346 xem có chia hết cho 9 không.","en":"Add the digits of 346 to test divisibility by 9."}}],
          {"vi":"252 : 9 = 28 hộp (chưa quá 30); 408 và 346 không chia hết cho 9. Chỉ Lô 2 có 324 : 9 = 36 hộp (chia hết cho 9 và lớn hơn 30).","en":"252 : 9 = 28 boxes (under 30); 408 and 346 are not divisible by 9. Only Batch 2 gives 324 : 9 = 36 boxes."},
          {"loai":"bang","cot":[{"vi":"Lô hàng","en":"Batch"},{"vi":"Số bánh","en":"Cakes"}],"hang":[[{"vi":"Lô 1","en":"Batch 1"},"252"],[{"vi":"Lô 2","en":"Batch 2"},"324"],[{"vi":"Lô 3","en":"Batch 3"},"408"],[{"vi":"Lô 4","en":"Batch 4"},"346"]],"alt":{"vi":"Bảng 2 cột 4 hàng số bánh: Lô 1 có 252, Lô 2 có 324, Lô 3 có 408, Lô 4 có 346.","en":"2-column 4-row table of cakes: Batch 1 has 252, Batch 2 has 324, Batch 3 has 408, Batch 4 has 346."}}),
        q("m6-pr-def-tt5", "m6-primes", 2,
          {"vi":"Gọi P là tập hợp các số nguyên tố lớn hơn 10 và nhỏ hơn 25. Tập hợp P có tất cả bao nhiêu phần tử?","en":"Let P be the set of prime numbers greater than 10 and less than 25. How many elements does set P have?"},
          {"vi":"5 phần tử","en":"5 elements"},
          [{"vi":"6 phần tử","en":"6 elements","loi":{"vi":"Hãy kiểm tra kĩ các số lẻ từ 11 đến 23 xem có số nào chia hết cho 3 hay 5 mà chưa loại không.","en":"Check all odd numbers from 11 to 23 to see if one divisible by 3 or 5 was kept."}},
            {"vi":"7 phần tử","en":"7 elements","loi":{"vi":"Từ 11 đến 23 có 7 số lẻ, nhưng 15 và 21 có phải số nguyên tố không?","en":"There are 7 odd numbers from 11 to 23, but are 15 and 21 prime?"}},
            {"vi":"4 phần tử","en":"4 elements","loi":{"vi":"Hãy liệt kê lại đủ các số nguyên tố từ 11 đến 24 xem có bỏ sót số nào không.","en":"List every prime between 11 and 24 again to make sure none was missed."}}],
          {"vi":"Các số nguyên tố lớn hơn 10 và nhỏ hơn 25 là P = {11; 13; 17; 19; 23} (loại 15 và 21 vì là hợp số). Vậy P có 5 phần tử.","en":"Primes between 10 and 25 are P = {11, 13, 17, 19, 23} (15 and 21 are composite). Thus P has 5 elements."}),
        q("m6-pr-def-tt6", "m6-primes", 0,
          {"vi":"Một hình chữ nhật có diện tích 37 cm². Số đo hai cạnh tính bằng xăng-ti-mét đều là số tự nhiên. Chu vi hình đó bằng bao nhiêu?","en":"A rectangle has an area of 37 cm². Both sides are whole numbers of centimetres. What is its perimeter?"},
          {"vi":"76 cm","en":"76 cm"},
          [{"vi":"38 cm","en":"38 cm","loi":{"vi":"Số này mới là tổng một chiều dài và một chiều rộng. Hình chữ nhật có mấy cạnh?","en":"This is only one length plus one width. How many sides does a rectangle have?"}},
            {"vi":"74 cm","en":"74 cm","loi":{"vi":"Cách này lấy 37 · 2, tức là mới tính hai cạnh dài.","en":"This is 37 · 2, so it counts only the two long sides."}},
            {"vi":"148 cm","en":"148 cm","loi":{"vi":"Cách này lấy 37 · 4 như thể hình vuông cạnh 37 cm. Khi đó diện tích còn là 37 cm² không?","en":"This is 37 · 4, as if it were a square with sides of 37 cm. Would its area still be 37 cm²?"}}],
          {"vi":"37 là số nguyên tố nên chỉ viết được 37 = 1 · 37. Hai cạnh là 1 cm và 37 cm, chu vi là (1 + 37) · 2 = 76 cm.","en":"37 is prime, so the only way is 37 = 1 · 37. The sides are 1 cm and 37 cm, and the perimeter is (1 + 37) · 2 = 76 cm."}),
        q("m6-pr-factor-tt5", "m6-primes", 3,
          {"vi":"Phân tích hai số 54 và 72 ra thừa số nguyên tố rồi tìm ƯCLN(54, 72). Kết quả đúng là bao nhiêu?","en":"Factor 54 and 72 into prime factors and then find GCD(54, 72). What is the result?"},
          {"vi":"18","en":"18"},
          [{"vi":"6","en":"6","loi":{"vi":"Cách này lấy 2 · 3. Hãy xem cả hai số còn chia hết cho số nào lớn hơn 6 nữa không.","en":"This is 2 · 3. Is there a number larger than 6 that divides both?"}},
            {"vi":"216","en":"216","loi":{"vi":"Số 216 lớn hơn cả 54 và 72, đó là bội chung nhỏ nhất chứ không phải ước chung lớn nhất.","en":"216 is larger than both 54 and 72; that is the LCM, not the GCD."}},
            {"vi":"9","en":"9","loi":{"vi":"Hãy thử chia cả hai số cho 9, rồi xem hai thương còn ước chung nào không.","en":"Divide both numbers by 9. Do the two results still share a divisor?"}}],
          {"vi":"Phân tích: 54 = 2 · 3³ và 72 = 2³ · 3². Chọn thừa số chung với số mũ nhỏ nhất: ƯCLN(54, 72) = 2 · 3² = 18.","en":"54 = 2 · 3³ and 72 = 2³ · 3². Common primes with smallest exponents give GCD(54, 72) = 2 · 3² = 18."}),
        q("m6-pr-factor-tt6", "m6-primes", 1,
          {"vi":"Tìm BCNN(20, 45) bằng cách phân tích ra thừa số nguyên tố, Nam làm theo sơ đồ ba bước dưới đây. Nam sai ở bước nào?","en":"To find LCM(20, 45) by prime factorisation, Nam follows this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy nhân lại 2² · 5 = 4 · 5 và kiểm tra xem 2 và 5 đã là số nguyên tố chưa.","en":"Multiply 2² · 5 = 4 · 5 and check whether both 2 and 5 are prime."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy nhớ lại quy tắc tìm BCNN: chọn những thừa số nào, với số mũ thế nào?","en":"Recall the rule for the LCM: which factors do you choose, and with which exponents?"}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy đọc lại yêu cầu của đề rồi xem mỗi ô đã làm đúng loại phân tích mà đề đòi chưa.","en":"Read the question again. Does each box do the kind of factoring it asks for?"}}],
          {"vi":"Trong phép phân tích 45 = 5 · 9, số 9 vẫn là hợp số (9 = 3²), chưa tách thành thừa số nguyên tố. Phải viết 45 = 3² · 5 để tìm BCNN = 180. Bước 2 sai.","en":"In 45 = 5 · 9, 9 is still composite (3²). It must be factored as 3² · 5 to find LCM = 180. Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"1. Phân tích 20 = 2² · 5","en":"1. Factor 20 = 2² · 5"},{"vi":"2. Phân tích 45 = 5 · 9","en":"2. Factor 45 = 5 · 9"},{"vi":"3. Chọn mũ lớn nhất nhân lại","en":"3. Multiply highest powers"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Phân tích 20 = 2² · 5; Bước 2 Phân tích 45 = 5 · 9; Bước 3 Chọn mũ lớn nhất nhân lại.","en":"3-step arrow diagram: Step 1 Factor 20 = 2² · 5; Step 2 Factor 45 = 5 · 9; Step 3 Multiply highest powers."}}),
        q("m6-pr-apply-tt5", "m6-primes", 1,
          {"vi":"Có 38 bút chì và 57 cục tẩy được chia đều vào số túi quà nhiều nhất có thể sao cho mỗi túi giống nhau. Nếu xếp toàn bộ số túi quà đó thành nhiều hàng đều nhau (mỗi hàng nhiều hơn 1 túi), có xếp được không?","en":"38 pencils and 57 erasers are split evenly into the greatest possible number of identical gift bags. Can all those bags be arranged into multiple equal rows with more than 1 bag per row?"},
          {"vi":"Không xếp được thành nhiều hàng đều","en":"Cannot form multiple equal rows"},
          [{"vi":"Xếp được 2 hàng đều nhau","en":"Can form 2 equal rows","loi":{"vi":"Số túi quà nhiều nhất là ƯCLN(38, 57) = 19; hãy thử chia 19 cho 2 xem có chia hết không.","en":"The maximum bags is GCD(38, 57) = 19; check whether 19 divides evenly by 2."}},
            {"vi":"Xếp được 3 hàng đều nhau","en":"Can form 3 equal rows","loi":{"vi":"Số 57 chia hết cho 3, nhưng số túi quà là ƯCLN(38, 57) = 19 có chia hết cho 3 không?","en":"57 is divisible by 3, but is the number of bags GCD(38, 57) = 19 divisible by 3?"}},
            {"vi":"Xếp được 5 hàng đều nhau","en":"Can form 5 equal rows","loi":{"vi":"Cách này cộng nhầm 38 + 57 = 95 rồi chia 5; số túi quà phải là ước chung lớn nhất của 38 và 57.","en":"This added 38 + 57 = 95 and divided by 5; the number of bags must be GCD(38, 57)."}}],
          {"vi":"Số túi nhiều nhất là ƯCLN(38, 57) = 19 túi (vì 38 = 2 · 19 và 57 = 3 · 19). Do 19 là số nguyên tố nên không xếp được thành nhiều hàng đều nhau.","en":"Max bags = GCD(38, 57) = 19 (38 = 2 · 19, 57 = 3 · 19). Since 19 is prime, it cannot form multiple equal rows."}),
        q("m6-pr-apply-tt6", "m6-primes", 3,
          {"vi":"Bảng ghi số thành viên bốn câu lạc bộ. Câu lạc bộ nào vừa không xếp được thành nhiều hàng đều (mỗi hàng hơn 1 bạn), vừa thừa 1 bạn khi xếp hàng 4?","en":"The table lists members in four clubs. Which club cannot form multiple equal rows (over 1 per row) and has 1 member left over when lined up in 4s?"},
          {"vi":"Cầu lông","en":"Badminton"},
          [{"vi":"Bóng rổ","en":"Basketball","loi":{"vi":"25 chia 4 dư 1, nhưng 25 có phải số nguyên tố không hay vẫn xếp được 5 hàng 5 bạn?","en":"25 leaves remainder 1 when divided by 4, but can 25 still form 5 rows of 5?"}},
            {"vi":"Bóng bàn","en":"Table tennis","loi":{"vi":"27 bằng 3 · 9 nên xếp được 3 hàng đều nhau, không thoả mãn điều kiện đầu.","en":"27 = 3 · 9 can form 3 equal rows, failing the first condition."}},
            {"vi":"Điền kinh","en":"Track","loi":{"vi":"31 là số nguyên tố, nhưng hãy thử chia 31 cho 4 xem số dư bằng mấy.","en":"31 is prime, but divide 31 by 4 to check its remainder."}}],
          {"vi":"Chỉ 29 và 31 là số nguyên tố (không xếp được nhiều hàng đều). Chia 4: 29 = 4 · 7 + 1 (dư 1), còn 31 = 4 · 7 + 3 (dư 3). Vậy chọn Cầu lông.","en":"Only 29 and 31 are prime. Dividing by 4: 29 = 4 · 7 + 1 (remainder 1), while 31 leaves 3. Choose Badminton."},
          {"loai":"bang","cot":[{"vi":"Câu lạc bộ","en":"Club"},{"vi":"Số bạn","en":"Members"}],"hang":[[{"vi":"Bóng rổ","en":"Basketball"},"25"],[{"vi":"Cầu lông","en":"Badminton"},"29"],[{"vi":"Bóng bàn","en":"Table tennis"},"27"],[{"vi":"Điền kinh","en":"Track"},"31"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Bóng rổ 25, Cầu lông 29, Bóng bàn 27, Điền kinh 31.","en":"2-column 4-row table: Basketball 25, Badminton 29, Table tennis 27, Track 31."}}),
        q("m6-gl-gcd-tt5", "m6-gcd-lcm", 0,
          {"vi":"Gọi U là tập hợp các ước chung của 32 và 48 lớn hơn 3. Viết tập hợp U theo cách liệt kê là gì?","en":"Let U be the set of common divisors of 32 and 48 greater than 3. How is U written by listing?"},
          {"vi":"U = {4; 8; 16}","en":"U = {4, 8, 16}"},
          [{"vi":"U = {1; 2; 4; 8; 16}","en":"U = {1, 2, 4, 8, 16}","loi":{"vi":"Tập hợp này là toàn bộ ƯC(32, 48), nhưng đề bài chỉ lấy các ước chung lớn hơn 3.","en":"This lists all common divisors, yet the question only asks for those greater than 3."}},
            {"vi":"U = {4; 8}","en":"U = {4, 8}","loi":{"vi":"Hãy kiểm tra xem chính ƯCLN(32, 48) có nằm trong tập hợp các ước chung không.","en":"Check whether GCD(32, 48) itself belongs in the set of common divisors."}},
            {"vi":"U = {4; 6; 8; 16}","en":"U = {4, 6, 8, 16}","loi":{"vi":"Số 6 là ước của 48, nhưng thử chia 32 cho 6 xem có chia hết không.","en":"6 divides 48, but check whether 32 is divisible by 6."}}],
          {"vi":"ƯCLN(32, 48) = 16, nên ƯC(32, 48) = {1; 2; 4; 8; 16}. Chọn các số lớn hơn 3 được U = {4; 8; 16}.","en":"GCD(32, 48) = 16, so common divisors are {1, 2, 4, 8, 16}. Keeping those above 3 gives U = {4, 8, 16}."}),
        q("m6-gl-gcd-tt6", "m6-gcd-lcm", 2,
          {"vi":"Bảng ghi bốn cặp số đã phân tích ra thừa số nguyên tố. Cặp nào có ƯCLN(a, b) bằng 12?","en":"The table lists four pairs of numbers in prime-factored form. Which pair has GCD(a, b) equal to 12?"},
          {"vi":"Cặp 2","en":"Pair 2"},
          [{"vi":"Cặp 1","en":"Pair 1","loi":{"vi":"Cặp này có thừa số chung 2 và 3 với số mũ nhỏ nhất đều bằng 1, nên tích bằng mấy?","en":"This pair has common primes 2 and 3 both with smallest exponent 1; what is their product?"}},
            {"vi":"Cặp 3","en":"Pair 3","loi":{"vi":"Ở cặp này, số 3 chỉ có ở b mà không có ở a nên chỉ lấy thừa số chung 2².","en":"Here 3 appears only in b, so the only common prime power is 2²."}},
            {"vi":"Cặp 4","en":"Pair 4","loi":{"vi":"Hãy tìm xem hai số của cặp này có cùng chia hết cho 2 không.","en":"Are both numbers in this pair divisible by 2?"}}],
          {"vi":"Tính ƯCLN từng cặp: Cặp 1 là 2 · 3 = 6; Cặp 2 là 2² · 3 = 12; Cặp 3 là 2² = 4; Cặp 4 là 3² = 9. Chọn Cặp 2.","en":"GCDs: Pair 1 is 6; Pair 2 is 2² · 3 = 12; Pair 3 is 4; Pair 4 is 9. Choose Pair 2."},
          {"loai":"bang","cot":[{"vi":"Cặp","en":"Pair"},{"vi":"Số a","en":"a"},{"vi":"Số b","en":"b"}],"hang":[[{"vi":"Cặp 1","en":"Pair 1"},"2³ · 3","2 · 3²"],[{"vi":"Cặp 2","en":"Pair 2"},"2² · 3","2³ · 3²"],[{"vi":"Cặp 3","en":"Pair 3"},"2² · 5","2³ · 3"],[{"vi":"Cặp 4","en":"Pair 4"},"2 · 3²","3² · 5"]],"alt":{"vi":"Bảng 3 cột 4 hàng: Cặp 1 có 2³ · 3 và 2 · 3²; Cặp 2 có 2² · 3 và 2³ · 3²; Cặp 3 có 2² · 5 và 2³ · 3; Cặp 4 có 2 · 3² và 3² · 5.","en":"3-column 4-row table: Pair 1 has 2³ · 3 and 2 · 3²; Pair 2 has 2² · 3 and 2³ · 3²; Pair 3 has 2² · 5 and 2³ · 3; Pair 4 has 2 · 3² and 3² · 5."}}),
        q("m6-gl-lcm-tt5", "m6-gcd-lcm", 2,
          {"vi":"Trong tháng 10 có 31 ngày, An tưới hoa 4 ngày một lần, Bình tưới cây 6 ngày một lần; ngày 1 cả hai cùng tưới. Tập hợp các ngày tiếp theo trong tháng 10 mà hai bạn lại cùng tưới là gì?","en":"In October (31 days), An waters flowers every 4 days and Binh every 6 days; both water on Oct 1. What is the set of later days in October when both water together?"},
          {"vi":"{13; 25}","en":"{13, 25}"},
          [{"vi":"{12; 24}","en":"{12, 24}","loi":{"vi":"12 là số ngày cách nhau giữa hai lần gặp, nhưng cần đếm tiếp từ ngày mùng 1.","en":"12 is the interval between meetings, so count forward starting from day 1."}},
            {"vi":"{1; 13; 25}","en":"{1, 13, 25}","loi":{"vi":"Đề bài hỏi các ngày tiếp theo sau ngày mùng 1, nên không ghi ngày 1 vào tập hợp.","en":"The question asks for later days after Oct 1, so exclude day 1 from the set."}},
            {"vi":"{25}","en":"{25}","loi":{"vi":"Cách này tính nhầm chu kì bằng 4 · 6 = 24 ngày; hãy tìm bội chung nhỏ nhất của 4 và 6.","en":"This used 4 · 6 = 24 days; find the least common multiple of 4 and 6 instead."}}],
          {"vi":"BCNN(4, 6) = 12, nên cứ sau 12 ngày hai bạn lại cùng tưới. Đếm từ ngày 1 được ngày 13 và ngày 25: tập hợp là {13; 25}.","en":"LCM(4, 6) = 12, so they meet every 12 days. Counting from day 1 gives {13, 25}."}),
        q("m6-gl-lcm-tt6", "m6-gcd-lcm", 0,
          {"vi":"Tìm số tự nhiên nhỏ nhất lớn hơn 10 chia cho 6 hay chia cho 8 đều dư 3. Lan tính BCNN(6, 8) = 24 rồi cộng 3 được 27 và khẳng định 27 là số cần tìm. Lan nói đúng hay sai?","en":"Find the smallest natural number greater than 10 that leaves remainder 3 when divided by 6 or 8. Lan finds LCM(6, 8) = 24, adds 3 to get 27, and says 27 is the answer. Is Lan right or wrong?"},
          {"vi":"Đúng, vì 27 − 3 = 24 là bội chung nhỏ nhất của 6 và 8","en":"Right, because 27 − 3 = 24 is the LCM of 6 and 8"},
          [{"vi":"Sai, vì số cần tìm phải là 24 − 3 = 21","en":"Wrong, because the number must be 24 − 3 = 21","loi":{"vi":"Hãy thử chia 21 cho 8 xem số dư có bằng 3 không.","en":"Divide 21 by 8 to check whether the remainder is 3."}},
            {"vi":"Sai, vì BCNN(6, 8) bằng 48 nên số cần tìm là 51","en":"Wrong, because LCM(6, 8) is 48 so the number is 51","loi":{"vi":"Số 48 là bội chung của 6 và 8, nhưng hãy thử kiểm tra xem 24 có chia hết cho cả 6 và 8 không.","en":"48 is a common multiple, yet check whether 24 is already divisible by both 6 and 8."}},
            {"vi":"Đúng, vì số nào chia 6 dư 3 thì chia 8 cũng dư 3","en":"Right, because any number leaving 3 when divided by 6 also leaves 3 when divided by 8","loi":{"vi":"Hãy thử với số 15: chia cho 6 rồi chia cho 8, số dư có như nhau không?","en":"Try 15: divide it by 6 and by 8. Are the remainders the same?"}}],
          {"vi":"Số lớn hơn 10 bớt đi 3 chia hết cho 6 và 8; số nhỏ nhất là BCNN(6, 8) + 3 = 24 + 3 = 27 (27 = 6 · 4 + 3 = 8 · 3 + 3). Lan đúng.","en":"Subtracting 3 from a number above 10 gives a multiple of 6 and 8; the least is LCM(6, 8) + 3 = 27. Lan is right."}),
        q("m6-gl-apply-tt5", "m6-gcd-lcm", 3,
          {"vi":"Bảng ghi số kẹo và bánh của lớp 6A viết dưới dạng tích luỹ thừa. Chia đều cả hai loại vào nhiều túi quà nhất sao cho túi nào cũng như nhau. Chia được nhiều nhất mấy túi?","en":"The table lists sweets and cakes for Class 6A in power form. Splitting both evenly into the greatest number of identical gift bags, how many bags can be made?"},
          {"vi":"24 túi","en":"24 bags"},
          [{"vi":"12 túi","en":"12 bags","loi":{"vi":"12 là ước chung của 48 và 72 nhưng chưa lớn nhất; hãy so số mũ của thừa số chung 2 trong hai số.","en":"12 is a common divisor of 48 and 72, not the greatest; compare the powers of 2."}},
            {"vi":"144 túi","en":"144 bags","loi":{"vi":"144 lớn hơn cả số kẹo và số bánh (đó là BCNN); số túi quà phải là ước của hai số đã cho.","en":"144 exceeds both counts (that is the LCM); the bag count must be a divisor."}},
            {"vi":"6 túi","en":"6 bags","loi":{"vi":"Cách này chỉ lấy 2 · 3. Hãy đổi hai số trong bảng ra số tự nhiên rồi thử một số túi lớn hơn.","en":"This is only 2 · 3. Turn both numbers in the table into plain numbers and try a larger number of bags."}}],
          {"vi":"Số túi nhiều nhất là ƯCLN(2⁴ · 3, 2³ · 3²) = 2³ · 3 = 8 · 3 = 24 túi (thử lại: 48 : 24 = 2 kẹo, 72 : 24 = 3 bánh).","en":"Max bags = GCD(2⁴ · 3, 2³ · 3²) = 2³ · 3 = 24 bags (2 sweets and 3 cakes each)."},
          {"loai":"bang","cot":[{"vi":"Loại","en":"Item"},{"vi":"Số lượng","en":"Count"}],"hang":[[{"vi":"Kẹo dâu","en":"Sweets"},"2⁴ · 3"],[{"vi":"Bánh sữa","en":"Cakes"},"2³ · 3²"]],"alt":{"vi":"Bảng 2 cột 2 hàng: Kẹo dâu 2⁴ · 3, Bánh sữa 2³ · 3².","en":"2-column 2-row table: Sweets 2⁴ · 3, Cakes 2³ · 3²."}}),
        q("m6-gl-apply-tt6", "m6-gcd-lcm", 1,
          {"vi":"Hai tuyến xe buýt cùng rời bến lúc 6 giờ. Tuyến A cứ 10 phút một chuyến, tuyến B cứ 15 phút một chuyến. Không kể chuyến 6 giờ, tới lần gặp lại đầu tiên tuyến A có mấy chuyến? Hùng tính theo ba bước. Hùng sai ở bước nào?","en":"Buses A and B leave together at 6:00. Bus A leaves every 10 minutes and Bus B every 15 minutes. Not counting 6:00, how many times does Bus A leave until they next leave together? Hung uses three steps. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy nhân lại 2 · 5 và 3 · 5 xem có ra đúng 10 và 15 với các thừa số nguyên tố không.","en":"Multiply 2 · 5 and 3 · 5 to check both prime factorisations."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy viết các bội của 10 và 15 để tự kiểm tra xem lần đầu gặp lại có đúng sau 30 phút không.","en":"List multiples of 10 and 15 to verify whether they first meet again at 30 minutes."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy viết giờ rời bến của từng tuyến ra giấy, bắt đầu từ 6 giờ, rồi so với từng ô.","en":"Write out the departure times of each bus from 6:00 onwards, then compare them with each box."}}],
          {"vi":"Hai tuyến gặp lại sau BCNN(10, 15) = 30 phút. Vì tuyến A chạy 10 phút một chuyến nên số chuyến là 30 : 10 = 3 chuyến, không chia cho 15. Bước 3 sai.","en":"They meet again after LCM(10, 15) = 30 minutes. Bus A runs every 10 minutes, so 30 : 10 = 3 trips, not 30 : 15. Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"1. 10 = 2·5 và 15 = 3·5","en":"1. 10 = 2·5, 15 = 3·5"},{"vi":"2. BCNN(10, 15) = 30 phút","en":"2. LCM(10, 15) = 30 min"},{"vi":"3. Tuyến A: 30:15 = 2","en":"3. Bus A: 30:15 = 2"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 phân tích 10 = 2 · 5 và 15 = 3 · 5; Bước 2 BCNN(10, 15) = 30 phút; Bước 3 Số chuyến A: 30 : 15 = 2.","en":"3-step arrow diagram: Step 1 10 = 2 · 5 and 15 = 3 · 5; Step 2 LCM(10, 15) = 30 min; Step 3 Bus A trips: 30 : 15 = 2."}})
      ]
    },
    {
      id: "toan6-kh-so-nguyen", title: {"vi":"Toán 6 · Ghép hai bài: số nguyên và phép tính số nguyên","en":"Maths 6 · Two lessons in one: integers and integer operations"}, goal: GOAL,
      levels: [
        lv("m6-in-order", "So sánh số nguyên", "Comparing integers"),
        lv("m6-in-ops", "Cộng, trừ số nguyên", "Adding and subtracting integers"),
        lv("m6-in-apply", "Dùng số nguyên cho độ cao, điểm số", "Integers for heights and scores"),
        lv("m6-io-brackets", "Bỏ dấu ngoặc đúng quy tắc", "Removing brackets correctly"),
        lv("m6-io-multiply", "Xét dấu khi nhân số nguyên", "Signs when multiplying integers"),
        lv("m6-io-divisors", "Tìm ước và bội của số nguyên", "Divisors and multiples of integers")
      ],
      questions: [
        q("m6-in-order-tt5", "m6-integers", 1,
          {"vi":"Gọi K là tập hợp các số nguyên âm nằm giữa điểm A và điểm B trên trục số. Viết tập hợp K theo cách liệt kê là gì?","en":"Let K be the set of negative integers strictly between points A and B on the number line. How is K written by listing?"},
          {"vi":"K = {−4; −3; −2; −1}","en":"K = {−4, −3, −2, −1}"},
          [{"vi":"K = {−4; −3; −2; −1; 0}","en":"K = {−4, −3, −2, −1, 0}","loi":{"vi":"Cách này ghi thêm số 0, nhưng số 0 không phải số nguyên âm cũng không phải số nguyên dương.","en":"This includes 0, yet 0 is neither a negative nor a positive integer."}},
            {"vi":"K = {−5; −4; −3; −2; −1}","en":"K = {−5, −4, −3, −2, −1}","loi":{"vi":"Cách này lấy luôn số ở điểm A, nhưng đề chỉ lấy các số nằm giữa hai điểm đó.","en":"This includes the number at point A, yet the question only asks for numbers strictly between them."}},
            {"vi":"K = {−4; −3; −2}","en":"K = {−4, −3, −2}","loi":{"vi":"Hãy đếm kĩ từng vạch nguyên âm từ điểm A sang phải tới trước số 0.","en":"Count every negative integer tick moving right from A up to 0."}}],
          {"vi":"Trên trục số, A ở −5 và B ở 1. Các số nguyên nằm giữa −5 và 1 là −4; −3; −2; −1; 0; chỉ lấy số nguyên âm được K = {−4; −3; −2; −1}.","en":"On the number line, A is at −5 and B is at 1. Keeping only the negative integers between them gives K = {−4, −3, −2, −1}."},
          {"loai":"truc","tu":-6,"den":3,"chia":1,"diem":[{"vach":1,"nhan":{"vi":"A","en":"A"}},{"vach":7,"nhan":{"vi":"B","en":"B"}}],"alt":{"vi":"Trục số từ −6 đến 3 chia từng đơn vị, điểm A ở vạch −5 và điểm B ở vạch 1.","en":"Number line from −6 to 3 in steps of 1, with point A at −5 and point B at 1."}}),
        q("m6-in-order-tt6", "m6-integers", 3,
          {"vi":"Bảng ghi bốn thẻ phép tính. Thẻ nào có giá trị nhỏ nhất trên trục số?","en":"The table shows four calculation cards. Which card has the least value on the number line?"},
          {"vi":"Thẻ C","en":"Card C"},
          [{"vi":"Thẻ A","en":"Card A","loi":{"vi":"Thẻ này có giá trị −12, nhưng hãy tính giá trị của tất cả bốn thẻ rồi so vị trí trên trục số.","en":"This card equals −12; evaluate all four cards and compare their positions on the number line."}},
            {"vi":"Thẻ B","en":"Card B","loi":{"vi":"Tích của hai số nguyên âm mang dấu gì? Hãy kiểm tra lại dấu của tích này.","en":"What is the sign of the product of two negative integers? Recheck this product."}},
            {"vi":"Thẻ D","en":"Card D","loi":{"vi":"Số −8 nằm gần số 0 hơn những số âm có phần tự nhiên lớn hơn, nên nó không phải số nhỏ nhất.","en":"−8 lies closer to 0 than negative numbers with larger magnitudes, so it is not the least."}}],
          {"vi":"Tính từng thẻ: A = −12, B = 14, C = −15, D = −8. Trên trục số, −15 nằm xa gốc 0 nhất về bên trái nên nhỏ nhất. Chọn Thẻ C.","en":"Evaluate each: A = −12, B = 14, C = −15, D = −8. −15 is farthest left on the number line, so choose Card C."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phép tính","en":"Expression"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},"(−3) · 4"],[{"vi":"Thẻ B","en":"Card B"},"(−2) · (−7)"],[{"vi":"Thẻ C","en":"Card C"},"3 · (−5)"],[{"vi":"Thẻ D","en":"Card D"},"(−4) · 2"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Thẻ A (−3) · 4; Thẻ B (−2) · (−7); Thẻ C 3 · (−5); Thẻ D (−4) · 2.","en":"2-column 4-row table: Card A (−3) · 4; Card B (−2) · (−7); Card C 3 · (−5); Card D (−4) · 2."}}),
        q("m6-in-ops-tt5", "m6-integers", 0,
          {"vi":"Tính giá trị biểu thức (−35) − (15 − 28).","en":"Find the value of (−35) − (15 − 28)."},
          {"vi":"−22","en":"−22"},
          [{"vi":"−78","en":"−78","loi":{"vi":"Cách này tính −35 − 15 − 28 vì quên đổi dấu số −28 khi bỏ ngoặc có dấu trừ đằng trước.","en":"This computed −35 − 15 − 28 without flipping the sign of −28 when removing the brackets."}},
            {"vi":"22","en":"22","loi":{"vi":"Cách này lấy 50 − 28 = 22 nhưng quên xét dấu của số có phần tự nhiên lớn hơn.","en":"This took 50 − 28 = 22 and missed the sign of the addend with the greater magnitude."}},
            {"vi":"8","en":"8","loi":{"vi":"Cách này đổi cả số 15 thành +15 khi bỏ ngoặc; hãy nhớ số 15 trong ngoặc mang dấu dương.","en":"This turned 15 into +15; remember 15 inside the brackets is positive before flipping."}}],
          {"vi":"Bỏ dấu ngoặc có dấu trừ phía trước: (−35) − (15 − 28) = −35 − 15 + 28 = −50 + 28 = −22.","en":"Removing brackets after a minus sign gives −35 − 15 + 28 = −50 + 28 = −22."}),
        q("m6-in-ops-tt6", "m6-integers", 2,
          {"vi":"An tính hiệu 2⁴ − 5² rồi bảo kết quả là một số nguyên dương. An nói đúng hay sai?","en":"An evaluates 2⁴ − 5² and claims the result is a positive integer. Is An right or wrong?"},
          {"vi":"Sai, vì 2⁴ − 5² = 16 − 25 = −9 là số nguyên âm","en":"Wrong, because 2⁴ − 5² = 16 − 25 = −9 is negative"},
          [{"vi":"Đúng, vì 2⁴ − 5² = 25 − 16 = 9 là số nguyên dương","en":"Right, because 2⁴ − 5² = 25 − 16 = 9 is positive","loi":{"vi":"Cách này đổi chỗ số bị trừ và số trừ; phép trừ không có tính chất giao hoán.","en":"This swapped the two terms; subtraction is not commutative."}},
            {"vi":"Đúng, vì 2⁴ − 5² = 16 − 10 = 6 là số nguyên dương","en":"Right, because 2⁴ − 5² = 16 − 10 = 6 is positive","loi":{"vi":"Số 10 là kết quả của 5 · 2; hãy nhớ 5² là tích của hai thừa số 5.","en":"10 is 5 · 2; remember 5² means two factors of 5 multiplied together."}},
            {"vi":"Sai, vì 2⁴ − 5² = 8 − 25 = −17 là số nguyên âm","en":"Wrong, because 2⁴ − 5² = 8 − 25 = −17 is negative","loi":{"vi":"Số 8 là 2 · 4; hãy nhân bốn thừa số 2 với nhau để tính lại 2⁴.","en":"8 is 2 · 4; multiply four factors of 2 together to re-evaluate 2⁴."}}],
          {"vi":"Ta có 2⁴ = 16 và 5² = 25, nên 2⁴ − 5² = 16 − 25 = −9, là số nguyên âm. Vậy An nói sai.","en":"2⁴ = 16 and 5² = 25, so 16 − 25 = −9, which is a negative integer. An is wrong."}),
        q("m6-in-apply-tt5", "m6-integers", 2,
          {"vi":"Biểu đồ ghi nhiệt độ ngoài trời từ 12h đến 15h. Nếu từ 15h nhiệt độ tiếp tục giảm đều 2 °C mỗi giờ, thì sau 5 giờ nữa nhiệt độ là bao nhiêu?","en":"The chart shows outdoor temperature from 12:00 to 15:00. If it keeps dropping by 2 °C each hour after 15:00, what is the temperature 5 hours later?"},
          {"vi":"−8 °C","en":"−8 °C"},
          [{"vi":"−10 °C","en":"−10 °C","loi":{"vi":"Số −10 °C chỉ là phần nhiệt độ giảm thêm trong 5 giờ, chưa cộng với nhiệt độ lúc 15h.","en":"−10 °C is only the total drop over 5 hours; add it to the 15:00 temperature."}},
            {"vi":"12 °C","en":"12 °C","loi":{"vi":"Cách này tính 2 + 5 · 2 = 12 như thể nhiệt độ tăng lên, trong khi đề cho nhiệt độ giảm.","en":"This computed 2 + 5 · 2 = 12 as if temperature rose, whereas it drops."}},
            {"vi":"−6 °C","en":"−6 °C","loi":{"vi":"Cách này tính 2 + 4 · (−2) = −6; hãy kiểm tra lại số giờ giảm thêm trong đề bài.","en":"This used 4 hours instead of 5; recheck how many hours later the question asks."}}],
          {"vi":"Lúc 15h nhiệt độ là 2 °C. Sau 5 giờ nữa nhiệt độ là 2 + 5 · (−2) = 2 + (−10) = −8 °C.","en":"At 15:00 it is 2 °C. Five hours later it is 2 + 5 · (−2) = 2 + (−10) = −8 °C."},
          {"loai":"gap","donVi":{"vi":"°C","en":"°C"},"vach":2,"diem":[{"so":8,"nhan":{"vi":"12h","en":"12h"}},{"so":6,"nhan":{"vi":"13h","en":"13h"}},{"so":4,"nhan":{"vi":"14h","en":"14h"}},{"so":2,"nhan":{"vi":"15h","en":"15h"}}],"alt":{"vi":"Biểu đồ đoạn thẳng nhiệt độ (°C) theo giờ: 12h là 8, 13h là 6, 14h là 4, 15h là 2.","en":"Line chart of temperature (°C): 12h is 8, 13h is 6, 14h is 4, 15h is 2."}}),
        q("m6-in-apply-tt6", "m6-integers", 0,
          {"vi":"Bảng ghi số độ thay đổi và số giờ làm lạnh ở bốn kho. Trong mỗi kho, nhiệt độ giảm đều. Kho nào lạnh đi nhanh nhất?","en":"The table shows the temperature change and the cooling time of four cold rooms. In each room the temperature falls steadily. Which room cools fastest?"},
          {"vi":"Kho C","en":"Room C"},
          [{"vi":"Kho B","en":"Room B","loi":{"vi":"Kho này giảm nhiều độ nhất. Nhưng nó mất bao nhiêu giờ để giảm chừng ấy?","en":"This room drops the most degrees. But how many hours did that take?"}},
            {"vi":"Kho A","en":"Room A","loi":{"vi":"Hãy tính xem mỗi giờ kho này giảm mấy độ, rồi làm như vậy với những kho còn lại.","en":"Work out how many degrees this room drops each hour, then do the same for the others."}},
            {"vi":"Kho D","en":"Room D","loi":{"vi":"Hãy lấy số độ chia cho số giờ của kho này rồi so với kho khác.","en":"Divide the degrees by the hours for this room, then compare it with another."}}],
          {"vi":"Chia để tìm mức đổi mỗi giờ: A −24 : 4 = −6; B −30 : 6 = −5; C −28 : 4 = −7; D −20 : 5 = −4 (°C). Kho C giảm nhiều nhất mỗi giờ nên lạnh đi nhanh nhất.","en":"Divide to find the change per hour: A −24 : 4 = −6; B −30 : 6 = −5; C −28 : 4 = −7; D −20 : 5 = −4 (°C). Room C drops most each hour, so it cools fastest."},
          {"loai":"bang","cot":[{"vi":"Kho","en":"Room"},{"vi":"Đổi °C","en":"Change °C"},{"vi":"Số giờ","en":"Hours"}],"hang":[[{"vi":"Kho A","en":"Room A"},"−24","4"],[{"vi":"Kho B","en":"Room B"},"−30","6"],[{"vi":"Kho C","en":"Room C"},"−28","4"],[{"vi":"Kho D","en":"Room D"},"−20","5"]],"alt":{"vi":"Bảng ba cột: Kho A đổi −24 °C trong 4 giờ; Kho B đổi −30 °C trong 6 giờ; Kho C đổi −28 °C trong 4 giờ; Kho D đổi −20 °C trong 5 giờ.","en":"Three-column table: Room A changes by −24 °C in 4 hours; Room B by −30 °C in 6 hours; Room C by −28 °C in 4 hours; Room D by −20 °C in 5 hours."}}),
        q("m6-io-brackets-tt5", "m6-integer-ops", 3,
          {"vi":"Bỏ dấu ngoặc rồi nhóm hợp lí để tính giá trị biểu thức (48 − 137) − (48 − 37).","en":"Remove the brackets and group smartly to evaluate (48 − 137) − (48 − 37)."},
          {"vi":"−100","en":"−100"},
          [{"vi":"−174","en":"−174","loi":{"vi":"Cách này tính 48 − 137 − 48 − 37 vì quên đổi dấu −37 khi bỏ ngoặc có dấu trừ đằng trước.","en":"This computed 48 − 137 − 48 − 37 without flipping the sign of −37 after the minus sign."}},
            {"vi":"100","en":"100","loi":{"vi":"Cách này tính −137 + 37 thành 100 mà quên giữ dấu của số có phần tự nhiên lớn hơn.","en":"This turned −137 + 37 into 100, forgetting the sign of the larger magnitude."}},
            {"vi":"−4","en":"−4","loi":{"vi":"Cách này viết 48 − 137 + 48 + 37 = −4 vì quên đổi dấu số 48 trong ngoặc thứ hai.","en":"This kept +48 in the second bracket; flip every sign inside brackets after a minus."}}],
          {"vi":"Bỏ ngoặc: 48 − 137 − 48 + 37 = (48 − 48) + (−137 + 37) = 0 + (−100) = −100.","en":"Removing brackets gives 48 − 137 − 48 + 37 = (48 − 48) + (−137 + 37) = −100."}),
        q("m6-io-brackets-tt6", "m6-integer-ops", 1,
          {"vi":"Cho A = 20 − (12 − 5) và B = 20 − 12 − 5. Chi bỏ ngoặc viết A = 20 − 12 − 5 nên kết luận A bằng B. Chi nói đúng hay sai?","en":"Let A = 20 − (12 − 5) and B = 20 − 12 − 5. Chi drops the brackets to write A = 20 − 12 − 5 and says A equals B. Is Chi right or wrong?"},
          {"vi":"Sai, vì bỏ ngoặc đúng thì A = 20 − 12 + 5 = 13","en":"Wrong, because A = 20 − 12 + 5 = 13 is greater than B"},
          [{"vi":"Đúng, vì bỏ ngoặc giữ nguyên dấu bên trong nên A = B = 3","en":"Right, because dropping brackets keeps all inner signs so A = B = 3","loi":{"vi":"Thử tính trong ngoặc trước: 12 − 5 = 7, rồi lấy 20 − 7 xem có bằng 3 không.","en":"Evaluate inside the brackets first: 12 − 5 = 7, then check 20 − 7 against 3."}},
            {"vi":"Sai, vì A bằng 3 còn B bằng 13 nên A nhỏ hơn B","en":"Wrong, because A is 3 while B is 13 so A is less than B","loi":{"vi":"Cách này gán ngược giá trị của A và B; hãy tính từng biểu thức từ trái sang phải.","en":"This swapped the values of A and B; evaluate each expression carefully."}},
            {"vi":"Đúng, vì cả hai biểu thức có cùng ba số 20, 12 và 5","en":"Right, because both expressions use the same numbers 20, 12, and 5","loi":{"vi":"Dấu ngoặc làm thay đổi thứ tự thực hiện phép tính nên kết quả có thể khác nhau.","en":"Brackets change the order of operations, so identical numbers can give different values."}}],
          {"vi":"Trước ngoặc có dấu trừ nên A = 20 − 12 + 5 = 13, còn B = 20 − 12 − 5 = 3. Vì 13 lớn hơn 3 nên A lớn hơn B; Chi nói sai.","en":"A minus before brackets flips inner signs: A = 20 − 12 + 5 = 13, while B = 3. Since 13 is greater than 3, Chi is wrong."}),
        q("m6-io-multiply-tt5", "m6-integer-ops", 1,
          {"vi":"Tính giá trị biểu thức (−3) · 2³ + 10.","en":"Find the value of (−3) · 2³ + 10."},
          {"vi":"−14","en":"−14"},
          [{"vi":"−8","en":"−8","loi":{"vi":"Cách này tính nhầm 2³ thành 2 · 3 = 6 nên ra (−3) · 6 + 10 = −8.","en":"This evaluated 2³ as 2 · 3 = 6, giving (−3) · 6 + 10 = −8."}},
            {"vi":"34","en":"34","loi":{"vi":"Cách này tính (−3) · 8 thành +24; hãy kiểm tra lại dấu của tích hai số trái dấu.","en":"This made (−3) · 8 positive; check the sign of a product with unlike signs."}},
            {"vi":"−34","en":"−34","loi":{"vi":"Cách này cộng 24 + 10 = 34 rồi đặt dấu trừ; với hai số trái dấu cần lấy hiệu phần tự nhiên.","en":"This added 24 + 10 = 34 with a minus; for opposite signs, subtract the magnitudes."}}],
          {"vi":"Tính luỹ thừa trước: 2³ = 8. Tiếp theo (−3) · 8 = −24, rồi −24 + 10 = −14.","en":"Evaluate the power first: 2³ = 8. Then (−3) · 8 = −24, and −24 + 10 = −14."}),
        q("m6-io-multiply-tt6", "m6-integer-ops", 3,
          {"vi":"Trục số ghi độ cao (m) so với mặt nước. Một thợ lặn đang ở điểm A, lặn xuống thêm 3 lần, mỗi lần 2 m. Người đó tới vị trí nào?","en":"The number line shows height (m) compared with the water surface. A diver is at point A and goes down 3 more times, 2 m each time. Where does the diver end up?"},
          {"vi":"−8 m","en":"−8 m"},
          [{"vi":"4 m","en":"4 m","loi":{"vi":"Cách này tính −2 + 3 · 2 = 4. Hãy nghĩ xem đi xuống thì số trên trục tăng hay giảm.","en":"This is −2 + 3 · 2 = 4. When the diver goes down, does the number go up or down?"}},
            {"vi":"−6 m","en":"−6 m","loi":{"vi":"Số này là 3 · (−2). Hãy nghĩ xem người thợ lặn bắt đầu từ đâu.","en":"This is 3 · (−2). Where did the diver start?"}},
            {"vi":"−7 m","en":"−7 m","loi":{"vi":"Cách này lấy 3 + 2 = 5 m. Hãy đếm lại từng lần lặn trên trục số.","en":"This uses 3 + 2 = 5 m. Count each dive along the number line."}}],
          {"vi":"Điểm A ở −2 m. Lặn sâu thêm 3 lần, mỗi lần −2 m, nên vị trí mới là −2 + 3 · (−2) = −2 + (−6) = −8 m.","en":"Point A is at −2 m. Diving 3 times by −2 m gives −2 + 3 · (−2) = −2 + (−6) = −8 m."},
          {"loai":"truc","tu":-8,"den":2,"chia":1,"diem":[{"vach":6,"nhan":{"vi":"A","en":"A"}}],"alt":{"vi":"Trục số từ −8 đến 2 chia từng đơn vị, điểm A nằm ở vạch −2.","en":"Number line from −8 to 2 in steps of 1, with point A at −2."}}),
        q("m6-io-divisors-tt5", "m6-integer-ops", 0,
          {"vi":"Tìm số nguyên âm nhỏ nhất là ước chung của −18 và 27.","en":"Find the least negative integer that is a common divisor of −18 and 27."},
          {"vi":"−9","en":"−9"},
          [{"vi":"−1","en":"−1","loi":{"vi":"Số −1 là ước chung nguyên âm lớn nhất, nhưng đề bài hỏi số nguyên âm nhỏ nhất.","en":"−1 is the greatest negative common divisor, whereas the question asks for the least."}},
            {"vi":"−3","en":"−3","loi":{"vi":"Số −3 là một ước chung nguyên âm, nhưng vẫn còn ước chung âm nằm xa số 0 hơn về bên trái.","en":"−3 is a negative common divisor, yet another negative common divisor lies further left."}},
            {"vi":"−54","en":"−54","loi":{"vi":"Số −54 là bội chung của −18 và 27, không phải ước chung của hai số này.","en":"−54 is a common multiple of −18 and 27, not a common divisor."}}],
          {"vi":"ƯCLN(18, 27) = 9, nên các ước chung nguyên của −18 và 27 là −9; −3; −1; 1; 3; 9. Số nguyên âm nhỏ nhất là −9.","en":"GCD(18, 27) = 9, so the integer common divisors are −9, −3, −1, 1, 3, 9. The least negative one is −9."}),
        q("m6-io-divisors-tt6", "m6-integer-ops", 2,
          {"vi":"Khoa bảo số −7 có đúng 4 ước nguyên là −7; −1; 1; 7 vì 7 là số nguyên tố nên có 2 ước tự nhiên, thêm 2 số đối nữa là 4. Khoa nói đúng hay sai?","en":"Khoa says −7 has exactly 4 integer divisors (−7, −1, 1, 7) because 7 is prime with 2 natural divisors, plus their 2 opposites makes 4. Is Khoa right or wrong?"},
          {"vi":"Đúng, vì 7 có hai ước tự nhiên, thêm hai số đối là bốn ước","en":"Right, because 7 has natural divisors 1 and 7, plus their opposites makes four"},
          [{"vi":"Sai, vì −7 là số nguyên âm nên chỉ có hai ước là −7 và −1","en":"Wrong, because −7 is negative so it only has −7 and −1 as divisors","loi":{"vi":"Hãy thử chia −7 cho 1 và cho 7 xem phép chia trong tập số nguyên có chia hết không.","en":"Try dividing −7 by 1 and by 7 to check if they divide −7 evenly."}},
            {"vi":"Sai, vì 0 cũng là ước của −7 nên phải có năm ước nguyên","en":"Wrong, because 0 is also a divisor of −7 so there are five","loi":{"vi":"Phép chia cho 0 không thực hiện được, nên 0 không thể là ước của bất kì số nguyên nào.","en":"Division by 0 is undefined, so 0 cannot be a divisor of any integer."}},
            {"vi":"Đúng, vì số nguyên khác 0 nào cũng có đúng bốn ước nguyên","en":"Right, because every non-zero integer has exactly four integer divisors","loi":{"vi":"Hãy thử viết hết các ước nguyên của 6.","en":"Try listing all the integer divisors of 6."}}],
          {"vi":"Vì 7 là số nguyên tố nên chỉ có 2 ước tự nhiên là 1 và 7. Trong tập hợp số nguyên, −7 chia hết cho −7; −1; 1; 7, gồm đúng 4 ước. Khoa đúng.","en":"Since 7 is prime, its natural divisors are 1 and 7. Including opposites gives exactly four integer divisors: −7, −1, 1, 7. Khoa is right."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);
