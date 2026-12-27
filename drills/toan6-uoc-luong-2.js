/* Bộ luyện Toán 6 ước lượng, thử lại và chọn cách làm, phần 2: 23 kĩ năng, mỗi kĩ năng 2 câu (tt7: kết quả này có hợp lí không; tt8: chọn cách làm đúng, chưa cần ra kết quả).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan6-hoa6-uoc-luong.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
  var GOAL = { vi: 'Con chưa cần tính hết. Hãy nghĩ xem kết quả có hợp lí không, hoặc cách làm nào đúng.', en: 'You need not work everything out. Decide if a result is reasonable, or which method is right.' };

  KL.toan6UocLuong2Drills = [
    {
      id: "toan6-ul-phan-so", title: {"vi":"Toán 6 · Ước lượng, thử lại: phân số và phép tính phân số","en":"Maths 6 · Estimate and check: fractions and fraction operations"}, goal: GOAL,
      levels: [
        lv("m6-fr-cmp", "Rút gọn và so sánh phân số", "Simplifying and comparing fractions"),
        lv("m6-fr-mixed", "Hỗn số và dấu của phân số", "Mixed numbers and signs of fractions"),
        lv("m6-fr-apply", "Dùng phân số để chia phần và tính giờ", "Fractions for sharing and time"),
        lv("m6-fo-calc", "Cộng, trừ, nhân, chia phân số", "The four operations with fractions"),
        lv("m6-fo-problems", "Hai bài toán về phân số", "The two kinds of fraction problems")
      ],
      questions: [
        q("m6-fr-cmp-tt7", "m6-fractions", 1,
          {"vi":"Không quy đồng, Bình nói ngay: “8/17 bé hơn 6/11.” Bình nói đúng hay sai?","en":"Without finding a common denominator, Binh says at once, “8/17 is less than 6/11.” Is Binh right or wrong?"},
          {"vi":"Đúng, vì 8/17 chưa tới nửa, 6/11 quá nửa","en":"Right, because 8/17 is under one half and 6/11 is over one half"},
          [{"vi":"Đúng, vì mẫu 17 lớn hơn mẫu 11 nên phân số bé hơn","en":"Right, because denominator 17 is larger than 11, so it is smaller","loi":{"vi":"Thử với 16/17 và 1/11: mẫu lớn hơn thì phân số có bé hơn không?","en":"Try 16/17 and 1/11: does the larger denominator give the smaller fraction?"}},
            {"vi":"Sai, vì tử 8 lớn hơn tử 6 nên phân số lớn hơn","en":"Wrong, because numerator 8 is larger than 6, so it is larger","loi":{"vi":"Thử với 8/100 và 6/7: tử lớn hơn thì phân số có lớn hơn không?","en":"Try 8/100 and 6/7: does the larger numerator give the larger fraction?"}},
            {"vi":"Sai, vì chưa quy đồng thì không thể so sánh được","en":"Wrong, because you cannot compare without a common denominator","loi":{"vi":"So 1/9 với 8/9 xem có cần quy đồng không. Còn 1/9 với 6/7 thì sao?","en":"Do you need a common denominator for 1/9 and 8/9? What about 1/9 and 6/7?"}}],
          {"vi":"Một nửa của 17 là 8,5 nên 8/17 bé hơn 1/2. Một nửa của 11 là 5,5 nên 6/11 lớn hơn 1/2. Vậy 8/17 bé hơn 6/11.","en":"Half of 17 is 8.5, so 8/17 is less than 1/2. Half of 11 is 5.5, so 6/11 is more than 1/2. So 8/17 is less than 6/11."}),
        q("m6-fr-cmp-tt8", "m6-fractions", 3,
          {"vi":"Muốn so sánh −5/6 và −7/9, bốn bạn viết lại hai phân số như bảng. Cách nào giữ nguyên giá trị của cả hai phân số?","en":"To compare −5/6 and −7/9, four pupils rewrite the two fractions as in the table. Which way keeps the value of both fractions?"},
          {"vi":"Cách 2","en":"Way 2"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Lấy 5/18 so với 5/6: hai phân số có cùng tử, chúng có bằng nhau không?","en":"Compare 5/18 with 5/6: they have the same numerator. Are they equal?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"Thử với 1/2: cộng 4 vào cả tử và mẫu được 5/6. Giá trị có giữ nguyên không?","en":"Try 1/2: add 4 to the top and the bottom to get 5/6. Is the value the same?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Hai phân số mới có cùng mẫu rồi. Rút gọn chúng xem có về đúng −5/6 và −7/9 không?","en":"The new pair has a common denominator. Simplify them: do you get −5/6 and −7/9 back?"}}],
          {"vi":"Nhân cả tử và mẫu với cùng một số: −5/6 = −15/18 (nhân 3), −7/9 = −14/18 (nhân 2). Lúc này mới so sánh hai tử được.","en":"Multiply top and bottom by the same number: −5/6 = −15/18 (times 3) and −7/9 = −14/18 (times 2). Now you can compare the numerators."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Viết lại","en":"Rewrite"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"−5/18; −7/18"],[{"vi":"Cách 2","en":"Way 2"},"−15/18; −14/18"],[{"vi":"Cách 3","en":"Way 3"},"−17/18; −16/18"],[{"vi":"Cách 4","en":"Way 4"},"−30/54; −21/54"]],"alt":{"vi":"Bảng bốn cách. Cách 1: −5/18 và −7/18. Cách 2: −15/18 và −14/18. Cách 3: −17/18 và −16/18. Cách 4: −30/54 và −21/54.","en":"Table of four ways. Way 1: −5/18 and −7/18. Way 2: −15/18 and −14/18. Way 3: −17/18 and −16/18. Way 4: −30/54 and −21/54."}}),
        q("m6-fr-mixed-tt7", "m6-fractions", 0,
          {"vi":"Nam đổi 3 5/8 ra phân số và được 23/8. Không tính lại, kết quả này có hợp lí không?","en":"Nam changes 3 5/8 into a fraction and gets 23/8. Without redoing it, is this result reasonable?"},
          {"vi":"Không hợp lí, vì riêng 3 đơn vị đã là 24/8","en":"Not reasonable, because 3 wholes alone are already 24/8"},
          [{"vi":"Không hợp lí, vì 3 + 5 = 8 nên kết quả là 8/8","en":"Not reasonable, because 3 + 5 = 8, so it should be 8/8","loi":{"vi":"8/8 bằng mấy đơn vị? So với 3 5/8 xem sao.","en":"How many wholes is 8/8? Compare that with 3 5/8."}},
            {"vi":"Hợp lí, vì 3 · 5 + 8 = 23, mẫu là 8","en":"Reasonable, because 3 · 5 + 8 = 23 and the denominator stays 8","loi":{"vi":"Thử cách ấy với 1 1/2. Kết quả có đúng bằng một rưỡi không?","en":"Try that rule on 1 1/2. Does it give one and a half?"}},
            {"vi":"Hợp lí, vì 23/8 lớn hơn 1 giống như 3 5/8","en":"Reasonable, because 23/8 is greater than 1, just like 3 5/8","loi":{"vi":"9/8 cũng lớn hơn 1. Nó có bằng 3 5/8 không?","en":"9/8 is greater than 1 too. Is it equal to 3 5/8?"}}],
          {"vi":"Mỗi đơn vị là 8/8 nên 3 đơn vị là 24/8. Còn thêm 5/8 nữa, kết quả phải là 29/8, lớn hơn 24/8.","en":"Each whole is 8/8, so 3 wholes are 24/8. With 5/8 more, the answer must be 29/8, which is above 24/8."}),
        q("m6-fr-mixed-tt8", "m6-fractions", 2,
          {"vi":"Trước khi chấm 23/6 lên trục số, con cần biết nó nằm giữa hai số tự nhiên liền nhau nào. Cách tìm nào đúng?","en":"Before marking 23/6 on a number line, you need to know which two whole numbers in a row it lies between. Which way is right?"},
          {"vi":"Chia 23 cho 6, được 3 nên giữa 3 và 4","en":"Divide 23 by 6; the quotient is 3, so it is between 3 and 4"},
          [{"vi":"Chia 23 cho 6, dư 5 nên nó nằm giữa 5 và 6","en":"Divide 23 by 6; the remainder is 5, so it is between 5 and 6","loi":{"vi":"Viết 5 dưới dạng phân số có mẫu 6 rồi so với 23/6.","en":"Write 5 as a fraction with denominator 6 and compare it with 23/6."}},
            {"vi":"Lấy 23 trừ 6 được 17 nên nó nằm giữa 17 và 18","en":"Take 6 from 23 to get 17, so it is between 17 and 18","loi":{"vi":"6/6 là một đơn vị. 23 phần sáu có đủ 17 đơn vị không?","en":"6/6 is one whole. Do 23 sixths make 17 wholes?"}},
            {"vi":"Tử lớn hơn mẫu nên nó nằm giữa 1 và 2","en":"The numerator is larger, so it is between 1 and 2","loi":{"vi":"2 đơn vị là bao nhiêu phần sáu? 23 phần sáu đã qua đó chưa?","en":"How many sixths are 2 wholes? Have 23 sixths passed that?"}}],
          {"vi":"23 : 6 = 3 dư 5 nên 23/6 = 3 5/6. Phần nguyên 3 cho biết điểm ấy nằm giữa 3 và 4, gần 4 hơn.","en":"23 : 6 = 3 remainder 5, so 23/6 = 3 5/6. The whole part 3 tells you the point is between 3 and 4, closer to 4."}),
        q("m6-fr-apply-tt7", "m6-fractions", 2,
          {"vi":"Nhìn bảng thời gian tập đàn của hai bạn, Huy nói: “Linh tập lâu hơn Đức vì 45 lớn hơn 3/4.” Huy nói đúng hay sai?","en":"Looking at the practice-time table, Huy says: “Linh practised longer than Duc because 45 is greater than 3/4.” Is Huy right or wrong?"},
          {"vi":"Sai, vì 45 phút bằng 45/60 giờ, tức 3/4 giờ","en":"Wrong, because 45 minutes is 45/60, or 3/4, of an hour"},
          [{"vi":"Đúng, vì 45 là số nguyên lớn hơn phân số 3/4 nhiều lần","en":"Right, because whole number 45 is much larger than fraction 3/4","loi":{"vi":"Hai số trong bảng có cùng đơn vị đo không?","en":"Do the two numbers in the table have the same unit?"}},
            {"vi":"Sai, vì 3/4 giờ bằng 75 phút nên Đức tập lâu hơn","en":"Wrong, because 3/4 hour is 75 minutes, so Duc practised longer","loi":{"vi":"3/4 giờ có thể dài hơn cả một giờ không?","en":"Can 3/4 of an hour be longer than a whole hour?"}},
            {"vi":"Đúng, vì 3/4 giờ chỉ bằng 34 phút","en":"Right, because 3/4 hour is only 34 minutes","loi":{"vi":"Chia mặt đồng hồ thành 4 phần bằng nhau. Ba phần ấy là bao nhiêu phút?","en":"Split a clock face into 4 equal parts. How many minutes are three parts?"}}],
          {"vi":"Hai số đo đang khác đơn vị (phút và giờ). Đổi 45 phút = 45/60 giờ = 3/4 giờ, nên Linh và Đức tập thời gian bằng nhau.","en":"The two times use different units (minutes and hours). Converting 45 minutes = 45/60 hour = 3/4 hour shows Linh and Duc practised equally long."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Linh","en":"Linh"},{"vi":"45 phút","en":"45 min"}],[{"vi":"Đức","en":"Duc"},{"vi":"3/4 giờ","en":"3/4 h"}]],"alt":{"vi":"Bảng thời gian tập đàn: Linh 45 phút, Đức 3/4 giờ.","en":"Table of music practice time: Linh 45 min, Duc 3/4 h."}}),
        q("m6-fr-apply-tt8", "m6-fractions", 0,
          {"vi":"Mai cần đúng 3/8 sợi ruy băng nhưng không có thước. Cách làm nào đúng?","en":"Mai needs exactly 3/8 of a ribbon but has no ruler. Which way works?"},
          {"vi":"Gấp đôi 3 lần, mở ra rồi lấy 3 phần liền nhau","en":"Fold in half 3 times, open it and take 3 parts in a row"},
          [{"vi":"Gấp đôi 8 lần, mở ra rồi lấy 3 phần liền nhau","en":"Fold in half 8 times, open it and take 3 parts in a row","loi":{"vi":"Gấp đôi 2 lần thì sợi dây chia thành mấy phần?","en":"After folding in half twice, how many parts are there?"}},
            {"vi":"Gấp đôi 4 lần, mở ra rồi lấy 3 phần liền nhau","en":"Fold in half 4 times, open it and take 3 parts in a row","loi":{"vi":"Lấy một mảnh giấy dài gấp thử rồi đếm số phần sau mỗi lần gấp.","en":"Fold a long strip of paper and count the parts after each fold."}},
            {"vi":"Gấp làm ba phần bằng nhau rồi lấy 1 phần","en":"Fold it into three equal parts and take 1 part","loi":{"vi":"Một phần ba với ba phần tám có bằng nhau không?","en":"Is one third equal to three eighths?"}}],
          {"vi":"Mỗi lần gấp đôi, số phần nhân lên 2: 2, 4 rồi 8 phần bằng nhau. Lấy 3 trong 8 phần là 3/8 sợi dây.","en":"Each fold in half doubles the number of parts: 2, 4, then 8 equal parts. Taking 3 of the 8 parts gives 3/8 of the ribbon."}),
        q("m6-fo-calc-tt7", "m6-fraction-ops", 3,
          {"vi":"Một bạn tính 7/8 + 8/9 được 15/17. Chưa quy đồng, Mai nói: “Không thể, tổng phải gần 2.” Mai nói đúng hay sai?","en":"A classmate works out 7/8 + 8/9 and gets 15/17. Without a common denominator, Mai says, “Impossible, the sum must be close to 2.” Is Mai right or wrong?"},
          {"vi":"Đúng, vì 7/8 và 8/9 đều gần bằng 1","en":"Right, because 7/8 and 8/9 are both close to 1"},
          [{"vi":"Đúng, vì phân số nào cộng lại cũng gần bằng 2","en":"Right, because any two fractions add up to about 2","loi":{"vi":"Thử 1/8 + 1/9 xem tổng gần số nào.","en":"Try 1/8 + 1/9. What number is the sum close to?"}},
            {"vi":"Sai, vì 7 + 8 = 15 và 8 + 9 = 17","en":"Wrong, because 7 + 8 = 15 and 8 + 9 = 17","loi":{"vi":"Thử cách ấy với 1/2 + 1/2. Có được 1 không?","en":"Try that way on 1/2 + 1/2. Do you get 1?"}},
            {"vi":"Sai, vì cộng hai phân số bé hơn 1 thì tổng bé hơn 1","en":"Wrong, because two fractions below 1 add up to less than 1","loi":{"vi":"3/4 cái bánh thêm 3/4 cái bánh nữa thì có quá một cái không?","en":"Is 3/4 of a cake plus 3/4 of a cake more than one cake?"}}],
          {"vi":"7/8 và 8/9 mỗi số chỉ thiếu một chút là đủ 1, nên tổng gần 2. Tính đúng: 63/72 + 64/72 = 127/72. Còn 15/17 bé hơn 1.","en":"7/8 and 8/9 are each just under 1, so the sum is close to 2. Exactly: 63/72 + 64/72 = 127/72. But 15/17 is less than 1."}),
        q("m6-fo-calc-tt8", "m6-fraction-ops", 1,
          {"vi":"Muốn tính 18/25 · 35/27 mà không phải nhân số lớn, bốn bạn viết lại như bảng. Cách nào không làm đổi kết quả?","en":"To find 18/25 · 35/27 without multiplying large numbers, four pupils rewrite it as in the table. Which way does not change the result?"},
          {"vi":"Cách 1","en":"Way 1"},
          [{"vi":"Cách 2","en":"Way 2","loi":{"vi":"Lật ngược phân số thứ hai là việc của phép tính nào?","en":"Which operation needs the second fraction turned upside down?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"35 và 25 cùng chia cho 5 thì được những số nào?","en":"If you divide both 35 and 25 by 5, what do you get?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Ở đề bài, 25 đang ở tử hay ở mẫu? Còn ở cách này thì sao?","en":"In the question, is 25 on the top or the bottom? What about here?"}}],
          {"vi":"Chia 18 và 27 cho 9 được 2 và 3; chia 35 và 25 cho 5 được 7 và 5. Còn lại 2/5 · 7/3 = 14/15.","en":"Divide 18 and 27 by 9 to get 2 and 3; divide 35 and 25 by 5 to get 7 and 5. That leaves 2/5 · 7/3 = 14/15."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Viết lại","en":"Rewrite"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"2/5 · 7/3"],[{"vi":"Cách 2","en":"Way 2"},"18/25 · 27/35"],[{"vi":"Cách 3","en":"Way 3"},"2/5 · 5/3"],[{"vi":"Cách 4","en":"Way 4"},"18/27 · 25/35"]],"alt":{"vi":"Bảng bốn cách. Cách 1: 2/5 nhân 7/3. Cách 2: 18/25 nhân 27/35. Cách 3: 2/5 nhân 5/3. Cách 4: 18/27 nhân 25/35.","en":"Table of four ways. Way 1: 2/5 times 7/3. Way 2: 18/25 times 27/35. Way 3: 2/5 times 5/3. Way 4: 18/27 times 25/35."}}),
        q("m6-fo-problems-tt7", "m6-fraction-ops", 1,
          {"vi":"Từ biểu đồ số cam ba tổ thu hoạch, trường tặng 5/6 tổng số cam cho bếp ăn. Một bạn nhẩm nhanh số cam đem tặng khoảng 30 kg. Ước lượng đó có hợp lí không?","en":"From the orange-harvest pictogram, the school donates 5/6 of the total to the kitchen. A pupil estimates about 30 kg is donated. Is this estimate reasonable?"},
          {"vi":"Không hợp lí, vì 5/6 gần trọn 72 kg chứ không dưới nửa","en":"Not reasonable, as 5/6 is nearly all of the 72 kg"},
          [{"vi":"Hợp lí, vì mỗi hình 6 kg nhân với 5 phần được 30 kg","en":"Reasonable, as 6 kg per icon times 5 parts gives 30 kg","loi":{"vi":"Tính tổng số ki-lô-gam cam của cả ba tổ trước khi tìm 5/6 của tổng đó.","en":"Find the total kilograms across all three teams before taking 5/6 of that total."}},
            {"vi":"Hợp lí, vì số cam đem tặng luôn nhỏ hơn một nửa tổng số","en":"Reasonable, as the donated share is always less than half","loi":{"vi":"So sánh phân số 5/6 với một nửa (3/6) xem 5/6 lớn hơn hay nhỏ hơn một nửa.","en":"Compare 5/6 with one half (3/6) to see whether 5/6 is larger or smaller than half."}},
            {"vi":"Không hợp lí, vì tổng chỉ 12 kg nên 5/6 là 10 kg","en":"Not reasonable, as the total is 12 kg so 5/6 is 10 kg","loi":{"vi":"Đọc kĩ chú thích trên biểu đồ tranh xem mỗi hình ứng với bao nhiêu ki-lô-gam cam.","en":"Check the pictogram key to see how many kilograms each icon stands for."}}],
          {"vi":"Cả ba tổ có 4 + 3 + 5 = 12 hình, tức 12 · 6 = 72 kg cam. Vì 5/6 gần bằng 1 nên 5/6 của 72 kg là 60 kg, ước lượng 30 kg quá thấp.","en":"All three teams have 12 icons, or 72 kg. Since 5/6 is close to 1, 5/6 of 72 kg is 60 kg, so 30 kg is far too low."},
          {"loai":"tranh","moiHinh":6,"vat":{"vi":"kg cam","en":"kg oranges"},"hang":[{"nhan":{"vi":"Tổ 1","en":"Team 1"},"soHinh":4},{"nhan":{"vi":"Tổ 2","en":"Team 2"},"soHinh":3},{"nhan":{"vi":"Tổ 3","en":"Team 3"},"soHinh":5}],"alt":{"vi":"Biểu đồ tranh số ki-lô-gam cam ba tổ thu hoạch, mỗi hình ứng với 6 kg: Tổ 1 có 4 hình, Tổ 2 có 3 hình, Tổ 3 có 5 hình.","en":"Pictogram of oranges harvested by three teams, each icon represents 6 kg: Team 1 has 4 icons, Team 2 has 3 icons, Team 3 has 5 icons."}}),
        q("m6-fo-problems-tt8", "m6-fraction-ops", 3,
          {"vi":"Bể đang có nước tới 2/3 bể. Nhà dùng hết 1/4 lượng nước ấy. Muốn biết đã dùng mấy phần của cả bể, chọn cách nào?","en":"A tank is 2/3 full. The family uses 1/4 of that water. Which way finds what fraction of the whole tank was used?"},
          {"vi":"Tính 2/3 · 1/4, vì cần 1/4 của 2/3 bể","en":"Work out 2/3 · 1/4, because we need 1/4 of 2/3 of the tank"},
          [{"vi":"Tính 2/3 − 1/4, vì dùng nước là bớt đi","en":"Work out 2/3 − 1/4, because using water takes some away","loi":{"vi":"1/4 ở đây là 1/4 của cả bể hay của lượng nước đang có?","en":"Is it 1/4 of the whole tank, or of the water in it?"}},
            {"vi":"Tính 2/3 : 1/4, vì chia nước thành 4 phần","en":"Work out 2/3 : 1/4, because the water is split into 4 parts","loi":{"vi":"Chia cho 1/4 thì kết quả lớn hơn hay bé hơn 2/3?","en":"If you divide by 1/4, is the result larger or smaller than 2/3?"}},
            {"vi":"Trả lời luôn 1/4, vì đề nói đã dùng 1/4","en":"Just answer 1/4, because the question says 1/4 was used","loi":{"vi":"Nếu bể chỉ có chút nước ở đáy, dùng 1/4 chỗ nước ấy có bằng 1/4 bể không?","en":"If only a little water is in the tank, is 1/4 of it the same as 1/4 of the tank?"}}],
          {"vi":"Tìm 1/4 của 2/3 thì lấy 2/3 · 1/4 = 2/12 = 1/6 bể. Vẽ bể chia 12 ô: nước chiếm 8 ô, dùng 2 ô.","en":"To find 1/4 of 2/3, work out 2/3 · 1/4 = 2/12 = 1/6 of the tank. Draw 12 squares: water fills 8 of them and 2 are used."})
      ]
    },
    {
      id: "toan6-ul-thap-phan-phan-tram", title: {"vi":"Toán 6 · Ước lượng, thử lại: số thập phân và tỉ số phần trăm","en":"Maths 6 · Estimate and check: decimals and percentages"}, goal: GOAL,
      levels: [
        lv("m6-de-calc", "So sánh và tính với số thập phân", "Comparing and computing with decimals"),
        lv("m6-de-round", "Làm tròn và ước lượng", "Rounding and estimating"),
        lv("m6-pc-def", "Tỉ số, tỉ số phần trăm và cách đổi", "Ratios, percentages and converting"),
        lv("m6-pc-calc", "Tìm phần trăm của một số, tìm cả số", "Finding a percentage or the whole"),
        lv("m6-pc-apply", "Phần trăm khi mua bán", "Percentages when shopping")
      ],
      questions: [
        q("m6-de-calc-tt7", "m6-decimals", 0,
          {"vi":"Không đặt tính, Chi nói: “19,6 · 0,52 lớn hơn 9,8 một chút.” Chi nói đúng hay sai?","en":"Without written working, Chi says, “19.6 · 0.52 is a little more than 9.8.” Is Chi right or wrong?"},
          {"vi":"Đúng, vì 0,52 hơn một nửa và 9,8 là nửa 19,6","en":"Right, because 0.52 is just over half, and half of 19.6 is 9.8"},
          [{"vi":"Đúng, vì nhân với số nào thì kết quả cũng lớn lên","en":"Right, because multiplying by any number makes it larger","loi":{"vi":"Thử 10 · 0,1 xem kết quả có lớn hơn 10 không.","en":"Try 10 · 0.1. Is the result larger than 10?"}},
            {"vi":"Sai, vì tích phải lớn hơn cả 19,6 và 0,52","en":"Wrong, because the product must be more than both 19.6 and 0.52","loi":{"vi":"Lấy nửa cái bánh thì được nhiều hơn hay ít hơn cả cái?","en":"If you take half of a cake, do you get more or less than the whole?"}},
            {"vi":"Sai, vì phải đặt tính thì mới biết gần số nào","en":"Wrong, because you need written working to know what it is close to","loi":{"vi":"0,52 gần với phân số quen thuộc nào?","en":"Which familiar fraction is 0.52 close to?"}}],
          {"vi":"0,52 gần 0,5 nhưng lớn hơn một chút, nên tích lớn hơn 19,6 : 2 = 9,8 một chút. Đáp số đúng là 10,192.","en":"0.52 is close to 0.5 but a little more, so the product is a little more than 19.6 : 2 = 9.8. The exact answer is 10.192."}),
        q("m6-de-calc-tt8", "m6-decimals", 2,
          {"vi":"Muốn tính 6,3 : 0,15 mà số chia là số tự nhiên, bốn bạn viết lại như bảng. Cách nào giữ nguyên thương?","en":"To find 6.3 : 0.15 with a whole-number divisor, four pupils rewrite it as in the table. Which way keeps the quotient the same?"},
          {"vi":"Cách 3","en":"Way 3"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"6,3 thành 63 là gấp mấy lần? 0,15 thành 15 là gấp mấy lần?","en":"How many times larger is 63 than 6.3? And 15 than 0.15?"}},
            {"vi":"Cách 2","en":"Way 2","loi":{"vi":"Thử 6 : 2 và 6 : 200. Chỉ đổi số chia thì thương có giữ nguyên không?","en":"Try 6 : 2 and 6 : 200. If only the divisor changes, does the quotient stay the same?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"0,15 nhỏ hơn 1 nên thương phải lớn hơn hay bé hơn 6,3?","en":"0.15 is less than 1, so should the quotient be more or less than 6.3?"}}],
          {"vi":"Nhân cả hai số với 100 thì thương không đổi: 630 : 15 = 42. Thử lại: 42 · 0,15 = 6,3.","en":"Multiply both numbers by 100 and the quotient stays the same: 630 : 15 = 42. Check: 42 · 0.15 = 6.3."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Viết lại","en":"Rewrite"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"63 : 15"],[{"vi":"Cách 2","en":"Way 2"},{"vi":"6,3 : 15","en":"6.3 : 15"}],[{"vi":"Cách 3","en":"Way 3"},"630 : 15"],[{"vi":"Cách 4","en":"Way 4"},{"vi":"0,63 : 15","en":"0.63 : 15"}]],"alt":{"vi":"Bảng bốn cách. Cách 1: 63 chia 15. Cách 2: 6,3 chia 15. Cách 3: 630 chia 15. Cách 4: 0,63 chia 15.","en":"Table of four ways. Way 1: 63 divided by 15. Way 2: 6.3 divided by 15. Way 3: 630 divided by 15. Way 4: 0.63 divided by 15."}}),
        q("m6-de-round-tt7", "m6-decimals", 2,
          {"vi":"Mẹ mang 70 000 đồng mua ba món theo bảng. Hà làm tròn lên từng giá thành 30 000, 20 000 và 20 000 đồng, tổng 70 000 đồng rồi nói mẹ chắc chắn đủ tiền. Hà đúng hay sai?","en":"Mum brings 70 000 dong for all three items in the table. Ha rounds each price up to 30 000, 20 000 and 20 000 dong (70 000 dong total) and says Mum definitely has enough. Right or wrong?"},
          {"vi":"Đúng, vì làm tròn lên cả ba giá mà tổng mới 70 000","en":"Right, as rounding all three prices up still only reaches 70 000 dong"},
          [{"vi":"Đúng, vì 11 400 làm tròn đến hàng chục nghìn đúng bằng 20 000","en":"Right, as 11 400 rounds to the nearest ten thousand as 20 000","loi":{"vi":"Hà cố ý lấy số tròn chục nghìn lớn hơn giá thật. Đó có phải cách làm tròn thông thường không?","en":"Ha chose the next ten thousand above each price on purpose. Is that ordinary rounding?"}},
            {"vi":"Sai, vì làm tròn lên khiến tổng ước lượng nhỏ hơn tiền thật","en":"Wrong, as rounding up makes the estimate smaller than the real total","loi":{"vi":"Mỗi giá đã được tăng lên cao hơn giá thật; vậy tổng mới lớn hơn hay nhỏ hơn tổng thật?","en":"Each price was raised above its actual price; is the new sum larger or smaller than the real total?"}},
            {"vi":"Sai, vì không cộng từng trăm đồng thì không biết đủ hay không","en":"Wrong, as we cannot tell without adding the exact hundreds","loi":{"vi":"Nếu ba số đều nhỏ hơn 30 000, 20 000 và 20 000 thì tổng của chúng có thể vượt quá 70 000 không?","en":"If three numbers are each below 30 000, 20 000 and 20 000, can their sum ever exceed 70 000?"}}],
          {"vi":"Mỗi giá đều đã tăng lên nên tổng tiền thật (59 100 đồng) chắc chắn nhỏ hơn 70 000 đồng. Cách ước lượng làm tròn lên này khẳng định mẹ hoàn toàn đủ tiền.","en":"Every price was rounded upwards, so the true total (59 100 dong) is strictly under 70 000 dong. Rounding up safely confirms Mum has enough."},
          {"loai":"bang","cot":[{"vi":"Món hàng","en":"Item"},{"vi":"Giá (đồng)","en":"Price (VND)"}],"hang":[[{"vi":"Tập vở","en":"Notebooks"},"28 500"],[{"vi":"Hộp bút","en":"Pencil case"},"19 200"],[{"vi":"Bộ thước","en":"Ruler set"},"11 400"]],"alt":{"vi":"Bảng giá ba món đồ dùng học tập: Tập vở 28 500 đồng, Hộp bút 19 200 đồng, Bộ thước 11 400 đồng.","en":"Price table for three stationery items: Notebooks 28 500 dong, Pencil case 19 200 dong, Ruler set 11 400 dong."}}),
        q("m6-de-round-tt8", "m6-decimals", 0,
          {"vi":"Có ba đoạn dây dài 2,34 m; 1,34 m; 3,34 m. Hoa muốn ghi tổng độ dài đến hàng phần mười, càng sát thực tế càng tốt. Cách làm nào phù hợp?","en":"Three pieces of string are 2.34 m, 1.34 m and 3.34 m long. Hoa wants the total to the nearest tenth, as true as possible. Which way fits?"},
          {"vi":"Cộng ba số đo rồi mới làm tròn tổng","en":"Add the three lengths, then round the total"},
          [{"vi":"Làm tròn từng số đo rồi cộng lại","en":"Round each length, then add them","loi":{"vi":"Mỗi lần làm tròn bỏ đi 0,04 m. Ba lần thì lệch bao nhiêu?","en":"Each rounding drops 0.04 m. How far off are you after three?"}},
            {"vi":"Làm tròn lên từng số đo rồi cộng lại","en":"Round each length up, then add them","loi":{"vi":"2,34 làm tròn lên thành 2,4. Số ấy lệch nhiều hơn hay ít hơn 2,3?","en":"Rounding 2.34 up gives 2.4. Is that further off than 2.3?"}},
            {"vi":"Bỏ hết phần thập phân, cộng rồi thêm “,0”","en":"Drop the decimal parts, add, then write “.0”","loi":{"vi":"Bỏ 0,34 m ở mỗi đoạn thì mất tất cả bao nhiêu mét?","en":"If you drop 0.34 m from each piece, how much is lost in all?"}}],
          {"vi":"Tổng đúng là 7,02 m, làm tròn được 7,0 m. Nếu làm tròn trước thì 2,3 + 1,3 + 3,3 = 6,9 m, vì ba lần lệch nhỏ cộng dồn lại.","en":"The exact total is 7.02 m, which rounds to 7.0 m. Rounding first gives 2.3 + 1.3 + 3.3 = 6.9 m, because three small errors add up."}),
        q("m6-pc-def-tt7", "m6-percent", 3,
          {"vi":"Tổ 1 gom 45 kg giấy vụn, tổ 2 gom 30 kg. Lan tính tỉ số phần trăm của 45 và 30 là 150%. Khoa nói: “Kết quả quá 100% vẫn hợp lí.” Khoa nói đúng hay sai?","en":"Team 1 collects 45 kg of waste paper and Team 2 collects 30 kg. Lan finds 45 as a percentage of 30 is 150%. Khoa says, “Over 100% can still be reasonable.” Is Khoa right or wrong?"},
          {"vi":"Đúng, vì 45 lớn hơn 30, số đem ra để so","en":"Right, because 45 is larger than 30"},
          [{"vi":"Đúng, vì 45 + 30 = 75, gấp đôi lên là 150","en":"Right, because 45 + 30 = 75, and doubling gives 150","loi":{"vi":"Thử với 20 và 10: cộng rồi gấp đôi được 60. 20 có bằng 60% của 10 không?","en":"Try 20 and 10: add and double to get 60. Is 20 equal to 60% of 10?"}},
            {"vi":"Sai, vì phần trăm lớn nhất chỉ có thể là 100%","en":"Wrong, because 100% is the largest percentage possible","loi":{"vi":"30 kg là 100% của tổ 2. Tổ 1 gom nhiều hơn thế hay ít hơn?","en":"30 kg is 100% for Team 2. Did Team 1 collect more or less than that?"}},
            {"vi":"Sai, vì 45 chỉ bằng 60% số giấy của cả hai tổ","en":"Wrong, because 45 is only 60% of the paper from both teams","loi":{"vi":"Lan đang so 45 với số nào: 30 hay 75?","en":"What is Lan comparing 45 with: 30 or 75?"}}],
          {"vi":"45 : 30 · 100% = 150%. So hai lượng riêng thì tỉ số có thể quá 100%. Chỉ khi so một phần với cả tổng mới không quá 100%.","en":"45 : 30 · 100% = 150%. When you compare two separate amounts, it can pass 100%. Only a part of a whole cannot."}),
        q("m6-pc-def-tt8", "m6-percent", 1,
          {"vi":"Muốn biết lớp nào có tỉ lệ bạn biết bơi cao hơn, nên làm thế nào với số liệu trong bảng?","en":"To find which class has the higher share of pupils who can swim, what should you do with the data in the table?"},
          {"vi":"Tính phần trăm bạn biết bơi của từng lớp rồi so","en":"Compare the percentage of swimmers in each class"},
          [{"vi":"So 18 với 17, lớp nào nhiều bạn biết bơi hơn thì chọn","en":"Compare 18 with 17 and pick the class with more swimmers","loi":{"vi":"Lớp có 100 bạn mà 20 bạn biết bơi thì tỉ lệ có cao không?","en":"If a class has 100 pupils and 20 can swim, is that a high share?"}},
            {"vi":"So 45 với 34, lớp nào ít học sinh hơn thì chọn","en":"Compare 45 with 34 and pick the class with fewer pupils","loi":{"vi":"Lớp ít học sinh mà không ai biết bơi thì sao?","en":"What if nobody in the smaller class can swim?"}},
            {"vi":"Lấy 18 + 17 chia cho 45 + 34 rồi nhân 100%","en":"Divide 18 + 17 by 45 + 34, then multiply by 100%","loi":{"vi":"Kết quả ấy nói về một lớp hay về cả hai lớp gộp lại?","en":"Does that result describe one class or both classes together?"}}],
          {"vi":"Hai lớp có số học sinh khác nhau nên phải so tỉ số phần trăm: 6A là 18 : 45 = 40%, 6B là 17 : 34 = 50%.","en":"The classes have different sizes, so compare percentages: 6A has 18 : 45 = 40% and 6B has 17 : 34 = 50%."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Biết bơi","en":"Can swim"},{"vi":"Cả lớp","en":"All"}],"hang":[["6A","18","45"],["6B","17","34"]],"alt":{"vi":"Bảng hai lớp. Lớp 6A: 18 bạn biết bơi, cả lớp 45. Lớp 6B: 17 bạn biết bơi, cả lớp 34.","en":"Table of two classes. 6A: 18 can swim, 45 in all. 6B: 17 can swim, 34 in all."}}),
        q("m6-pc-calc-tt7", "m6-percent", 1,
          {"vi":"Tủ sách khoa học có 320 quyển, chiếm 40% tổng số sách thư viện. Lan nhẩm: “40% chưa tới một nửa nên cả thư viện phải có hơn 640 quyển.” Lan ước lượng đúng hay sai?","en":"There are 320 science books, making up 40% of a library's stock. Lan estimates: “40% is under half, so the library must hold over 640 books.” Right or wrong?"},
          {"vi":"Đúng, vì 50% mới là một nửa nên tổng phải hơn gấp đôi 320","en":"Right, as 50% is half so the total exceeds twice 320"},
          [{"vi":"Đúng, vì lấy 320 nhân với 40% ra lớn hơn 640 quyển","en":"Right, as multiplying 320 by 40% gives over 640 books","loi":{"vi":"Thử nhẩm 320 · 40/100 xem kết quả lớn hơn hay bé hơn 320.","en":"Check mentally whether 320 · 40/100 is larger or smaller than 320."}},
            {"vi":"Sai, vì 40% nhỏ hơn 50% nên tổng sách phải ít hơn 640 quyển","en":"Wrong, as 40% is under 50% so the total is under 640 books","loi":{"vi":"Nếu cùng số 320 quyển mà chỉ chiếm tỉ lệ nhỏ hơn 50% thì tổng cả tủ phải to hơn hay nhỏ hơn?","en":"If the same 320 books make up less than half, must the whole stock be larger or smaller than 640?"}},
            {"vi":"Sai, vì chưa biết các loại sách khác nên không ước lượng được","en":"Wrong, as other book types are unknown so we cannot estimate","loi":{"vi":"Khi đã biết 40% tổng số sách là 320 quyển, có cần biết tên các loại sách còn lại để tìm 100% không?","en":"Once you know 40% of the total is 320 books, do you need names of other genres to find 100%?"}}],
          {"vi":"Nếu 320 quyển là 50% thì cả thư viện đúng 640 quyển. Vì 320 quyển chỉ là 40% (ít hơn một nửa) nên tổng số sách phải hơn 640 (đúng ra 800 quyển).","en":"If 320 books were 50%, the total would be 640. Since 320 is only 40% (under half), the total must exceed 640 (it is 800 books)."}),
        q("m6-pc-calc-tt8", "m6-percent", 3,
          {"vi":"Vườn có 28 cây cam, chiếm 35% tổng số cây ăn quả. Cách nào trong bảng tìm được tổng số cây ăn quả?","en":"A garden has 28 orange trees, 35% of all its fruit trees. Which way in the table finds the total number of fruit trees?"},
          {"vi":"Cách 3","en":"Way 3"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Tổng số cây phải nhiều hơn hay ít hơn 28?","en":"Should the total be more or less than 28?"}},
            {"vi":"Cách 2","en":"Way 2","loi":{"vi":"Lấy 35% của số tìm được xem có quay về 28 không.","en":"Take 35% of your answer. Do you get back to 28?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Cộng 28 cây với 65 phần trăm thì được cái gì: cây hay phần trăm?","en":"If you add 28 trees and 65 percent, is the result trees or percent?"}}],
          {"vi":"35% của tổng là 28 nên tổng là 28 : 35/100 = 80 cây. Thử lại: 80 · 35/100 = 28.","en":"35% of the total is 28, so the total is 28 : 35/100 = 80 trees. Check: 80 · 35/100 = 28."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Phép tính","en":"Working"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"28 · 35/100"],[{"vi":"Cách 2","en":"Way 2"},"35 : 28 · 100"],[{"vi":"Cách 3","en":"Way 3"},"28 : 35/100"],[{"vi":"Cách 4","en":"Way 4"},"28 + 65"]],"alt":{"vi":"Bảng bốn cách. Cách 1: 28 nhân 35/100. Cách 2: 35 chia 28 nhân 100. Cách 3: 28 chia 35/100. Cách 4: 28 cộng 65.","en":"Table of four ways. Way 1: 28 times 35/100. Way 2: 35 divided by 28 times 100. Way 3: 28 divided by 35/100. Way 4: 28 plus 65."}}),
        q("m6-pc-apply-tt7", "m6-percent", 0,
          {"vi":"Một chiếc balô được giảm giá hai lần như hình, lần sau tính trên giá mới. Nam nói: “Vậy là giảm đúng 30%.” Nam nói đúng hay sai?","en":"A backpack is reduced twice as shown; the second cut is on the new price. Nam says, “That is exactly 30% off.” Is Nam right or wrong?"},
          {"vi":"Sai, vì 10% của giá mới ít hơn 10% của giá đầu","en":"Wrong, because the second 10% is taken from a lower price"},
          [{"vi":"Sai, vì giảm hai lần thì được bớt nhiều hơn 30%","en":"Wrong, because two cuts take off more than 30%","loi":{"vi":"Thử với giá 100 nghìn: lần hai bớt được bao nhiêu nghìn?","en":"Try a price of 100 thousand: how much does the second cut take off?"}},
            {"vi":"Đúng, vì cộng 20% với 10% thì được 30%","en":"Right, because adding 20% and 10% gives 30%","loi":{"vi":"20% ấy tính trên số tiền nào? Còn 10% tính trên số tiền nào?","en":"Which price is the 20% taken from? And the 10%?"}},
            {"vi":"Đúng, vì giảm lần nào trước thì giá cuối cũng như nhau","en":"Right, because the order of the cuts does not change the final price","loi":{"vi":"Đổi thứ tự thì giá cuối như nhau thật. Nhưng giá ấy có bằng 70% giá đầu không?","en":"True, the order does not matter. But is that final price 70% of the first price?"}}],
          {"vi":"Lấy giá đầu 100 nghìn: giảm 20% còn 80 nghìn, giảm tiếp 10% của 80 là 8 nghìn, còn 72 nghìn. Tất cả giảm 28%.","en":"Take a first price of 100 thousand: 20% off leaves 80, then 10% of 80 is 8, leaving 72 thousand. That is 28% off in all."},
          {"loai":"day","o":[{"vi":"1. Giá đầu","en":"1. First price"},{"vi":"2. Giảm 20%","en":"2. 20% off"},{"vi":"3. Giảm tiếp 10%","en":"3. Then 10% off"}],"alt":{"vi":"Ba ô nối bằng mũi tên: giá đầu, giảm 20%, giảm tiếp 10%.","en":"Three boxes joined by arrows: first price, 20% off, then 10% off."}}),
        q("m6-pc-apply-tt8", "m6-percent", 2,
          {"vi":"Mẹ trả 220 nghìn đồng cho một bữa ăn, đã gồm phí phục vụ bằng 10% tiền ăn. Cách nào tìm đúng tiền ăn (nghìn đồng)?","en":"Mum pays 220 thousand dong for a meal, including a service charge of 10% of the food price. Which way finds the food price (thousand dong)?"},
          {"vi":"Cách 4","en":"Way 4"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Phí 10% ấy tính trên tiền ăn hay tính trên 220 nghìn?","en":"Is the 10% charge taken from the food price or from 220 thousand?"}},
            {"vi":"Cách 2","en":"Way 2","loi":{"vi":"Tiền ăn có thể lớn hơn số tiền mẹ đã trả không?","en":"Can the food price be more than what Mum paid?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"Bớt đi 10 nghìn. Phí có đúng là 10 nghìn không, hay là 10 phần trăm?","en":"That takes off 10 thousand. Is the charge 10 thousand, or 10 percent?"}}],
          {"vi":"Tiền ăn là 100%, thêm phí 10% là 110%, ứng với 220 nghìn. Tiền ăn: 220 : 110% = 200 nghìn. Thử lại: 200 + 20 = 220.","en":"The food is 100%; with the 10% charge it is 110%, which is 220 thousand. Food: 220 : 110% = 200 thousand. Check: 200 + 20 = 220."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Phép tính","en":"Working"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"220 · 90%"],[{"vi":"Cách 2","en":"Way 2"},"220 : 90%"],[{"vi":"Cách 3","en":"Way 3"},"220 − 10"],[{"vi":"Cách 4","en":"Way 4"},"220 : 110%"]],"alt":{"vi":"Bảng bốn cách. Cách 1: 220 nhân 90%. Cách 2: 220 chia 90%. Cách 3: 220 trừ 10. Cách 4: 220 chia 110%.","en":"Table of four ways. Way 1: 220 times 90%. Way 2: 220 divided by 90%. Way 3: 220 minus 10. Way 4: 220 divided by 110%."}})
      ]
    },
    {
      id: "toan6-ul-hinh-phang-doi-xung", title: {"vi":"Toán 6 · Ước lượng, thử lại: hình phẳng và tính đối xứng","en":"Maths 6 · Estimate and check: plane shapes and symmetry"}, goal: GOAL,
      levels: [
        lv("m6-sh-kinds", "Nhận biết hình theo cạnh, góc, đường chéo", "Shapes by sides, angles and diagonals"),
        lv("m6-sh-measure", "Tính diện tích các hình phẳng", "Finding areas of plane shapes"),
        lv("m6-sy-axis", "Tìm trục đối xứng", "Finding axes of symmetry"),
        lv("m6-sy-center", "Tìm tâm đối xứng", "Finding centres of symmetry"),
        lv("m6-sy-apply", "Dùng đối xứng vào cắt giấy, hoa văn", "Symmetry in paper cutting and patterns")
      ],
      questions: [
        q("m6-sh-kinds-tt7", "m6-shapes", 2,
          {"vi":"Vy đo một tứ giác: bốn góc đều vuông, hai cạnh kề nhau bằng nhau. Vy nói: “Chưa cần đo tiếp, đây là hình vuông.” Vy nói đúng hay sai?","en":"Vy measures a quadrilateral: all four angles are right angles and two sides next to each other are equal. Vy says, “No more measuring needed: it is a square.” Is Vy right or wrong?"},
          {"vi":"Đúng, vì các cạnh đối cũng bằng nhau","en":"Right, because opposite sides are equal too"},
          [{"vi":"Đúng, vì cứ có bốn góc vuông thì là hình vuông","en":"Right, because four right angles always make a square","loi":{"vi":"Trang vở của con có bốn góc vuông. Nó có là hình vuông không?","en":"A notebook page has four right angles. Is it a square?"}},
            {"vi":"Sai, vì phải đo đủ bốn cạnh thì mới biết được","en":"Wrong, because you must measure all four sides to know","loi":{"vi":"Tứ giác có bốn góc vuông là hình gì? Các cạnh đối của hình ấy thế nào?","en":"What shape has four right angles? What do you know about its opposite sides?"}},
            {"vi":"Sai, vì hai cạnh kề bằng nhau thì là hình thoi","en":"Wrong, because equal sides next to each other make a rhombus","loi":{"vi":"Hình thoi nào có thêm bốn góc vuông thì còn gọi là hình gì?","en":"What do we also call a rhombus with four right angles?"}}],
          {"vi":"Bốn góc vuông nên là hình chữ nhật, các cạnh đối bằng nhau. Hai cạnh kề đã bằng nhau thì cả bốn cạnh bằng nhau, đó là hình vuông.","en":"Four right angles make it a rectangle, so opposite sides are equal. If two neighbouring sides are equal too, all four are equal: a square."}),
        q("m6-sh-kinds-tt8", "m6-shapes", 0,
          {"vi":"Một tấm bìa có sáu cạnh. Muốn biết chắc nó có phải lục giác đều không, nên kiểm tra thế nào?","en":"A piece of card has six sides. How should you check for certain whether it is a regular hexagon?"},
          {"vi":"Đo cả sáu cạnh và sáu góc xem có bằng nhau không","en":"Measure the six sides and six angles; all must match"},
          [{"vi":"Đo sáu cạnh, nếu bằng nhau thì là lục giác đều","en":"Measure the six sides; if they are equal, it is regular","loi":{"vi":"Ghép sáu que bằng nhau thành hình sáu cạnh rồi ấn bẹt xuống. Nó còn đều không?","en":"Join six equal sticks into a six-sided shape, then squash it. Is it still regular?"}},
            {"vi":"Đo sáu góc, nếu bằng nhau thì là lục giác đều","en":"Measure the six angles; if they are equal, it is regular","loi":{"vi":"Cắt ba góc bằng nhau của tam giác đều, cắt thật ít. Hình còn lại có sáu cạnh bằng nhau không?","en":"Snip three small equal corners off an equilateral triangle. Are the six sides left equal?"}},
            {"vi":"Đếm xem có đủ sáu đỉnh và sáu góc hay không","en":"Count to see whether it has six corners and six angles","loi":{"vi":"Hình sáu cạnh méo mó thì có mấy đỉnh?","en":"How many corners does a wonky six-sided shape have?"}}],
          {"vi":"Lục giác đều có sáu cạnh bằng nhau và sáu góc bằng nhau. Thiếu một trong hai điều thì chưa đủ để kết luận.","en":"A regular hexagon has six equal sides and six equal angles. With only one of these, you cannot be sure."}),
        q("m6-sh-measure-tt7", "m6-shapes", 3,
          {"vi":"An tính diện tích con diều hình thoi có hai đường chéo 12 dm và 8 dm, được 96 dm². Kết quả này có hợp lí không?","en":"An finds the area of a rhombus kite with diagonals 12 dm and 8 dm and gets 96 dm². Is this result reasonable?"},
          {"vi":"Không hợp lí, vì chỉ bằng nửa hình chữ nhật 12 · 8","en":"Not reasonable, because it is half of a 12 by 8 rectangle"},
          [{"vi":"Không hợp lí, vì phải là (12 + 8) · 2 = 40","en":"Not reasonable, because it is (12 + 8) · 2 = 40","loi":{"vi":"(12 + 8) · 2 là chu vi hay diện tích? Của hình nào?","en":"Is (12 + 8) · 2 a perimeter or an area? Of which shape?"}},
            {"vi":"Hợp lí, vì diện tích hình thoi là tích hai đường chéo","en":"Reasonable, because the area is the product of the diagonals","loi":{"vi":"Vẽ hình chữ nhật bao khít con diều. Bốn góc thừa có diện tích bằng 0 không?","en":"Draw a rectangle that just fits the kite. Do the four spare corners have no area?"}},
            {"vi":"Hợp lí, vì 96 lớn hơn cả 12 và 8","en":"Reasonable, because 96 is larger than both 12 and 8","loi":{"vi":"50 cũng lớn hơn 12 và 8. Thế thì 50 cũng đúng à?","en":"50 is larger than 12 and 8 too. Would 50 be right as well?"}}],
          {"vi":"Hình thoi nằm gọn trong hình chữ nhật 12 dm, 8 dm và chiếm đúng một nửa: 12 · 8 : 2 = 48 dm².","en":"The rhombus fits inside a 12 dm by 8 dm rectangle and covers exactly half of it: 12 · 8 : 2 = 48 dm²."}),
        q("m6-sh-measure-tt8", "m6-shapes", 1,
          {"vi":"Nền phòng chữ nhật dài 6 m, rộng 4 m được lát kín bằng gạch vuông cạnh 40 cm (coi mạch vữa không đáng kể). Phép tính nào trong bảng cho đúng số viên gạch?","en":"A 6 m by 4 m floor is fully covered with 40 cm square tiles (ignore the grout). Which working in the table gives the correct number of tiles?"},
          {"vi":"Cách 1","en":"Way 1"},
          [{"vi":"Cách 2","en":"Way 2","loi":{"vi":"24 là số mét vuông. Còn 40 là số đo gì của viên gạch?","en":"24 is in square metres. What does 40 measure on the tile?"}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"20 m là độ dài mép nền. Gạch phủ mép nền hay phủ cả mặt nền?","en":"20 m is the length around the floor. Do tiles cover the edge or the whole floor?"}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Vẽ một ô vuông cạnh 1 m. Xếp được mấy ô 1 cm² vào đó: 100 ô hay nhiều hơn?","en":"Draw a square with 1 m sides. How many 1 cm² squares fit: 100 or more?"}}],
          {"vi":"Đổi về cùng đơn vị: nền 600 · 400 = 240 000 cm², mỗi viên 40 · 40 = 1 600 cm². Cần 240 000 : 1 600 = 150 viên.","en":"Use the same unit: the floor is 600 · 400 = 240 000 cm² and each tile is 40 · 40 = 1 600 cm². You need 240 000 : 1 600 = 150 tiles."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Phép tính","en":"Working"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"600·400:1 600"],[{"vi":"Cách 2","en":"Way 2"},"24 : 40"],[{"vi":"Cách 3","en":"Way 3"},{"vi":"20 : 1,6","en":"20 : 1.6"}],[{"vi":"Cách 4","en":"Way 4"},"2 400 : 1 600"]],"alt":{"vi":"Bảng bốn cách. Cách 1: 600 nhân 400 chia 1 600. Cách 2: 24 chia 40. Cách 3: 20 chia 1,6. Cách 4: 2 400 chia 1 600.","en":"Table of four ways. Way 1: 600 times 400 divided by 1 600. Way 2: 24 divided by 40. Way 3: 20 divided by 1.6. Way 4: 2 400 divided by 1 600."}}),
        q("m6-sy-axis-tt7", "m6-symmetry", 1,
          {"vi":"Nhìn bảng ba hình đều, Khanh nói: “Cả ba hình này đều có số trục đối xứng bằng đúng số cạnh của nó.” Khanh nói đúng hay sai?","en":"Looking at the table of three regular shapes, Khanh says: “All three have as many lines of symmetry as sides.” Is Khanh right or wrong?"},
          {"vi":"Đúng, vì tam giác đều 3, vuông 4, lục giác đều 6 trục","en":"Right, as they have 3, 4 and 6 lines of symmetry"},
          [{"vi":"Đúng, vì mọi đa giác bất kì đều có số trục bằng số cạnh","en":"Right, as every polygon has as many symmetry lines as sides","loi":{"vi":"Thử gấp một hình chữ nhật (4 cạnh) hoặc hình bình hành (4 cạnh) xem số trục có bằng 4 không.","en":"Try folding a rectangle or parallelogram (4 sides) to check if it has 4 lines of symmetry."}},
            {"vi":"Sai, vì lục giác đều chỉ có 3 trục đi qua các đỉnh","en":"Wrong, as a regular hexagon has only 3 vertex lines","loi":{"vi":"Ngoài các đường nối đỉnh đối diện, thử gấp lục giác đều qua trung điểm hai cạnh đối diện.","en":"Besides lines through opposite vertices, try folding a regular hexagon through midpoints of opposite sides."}},
            {"vi":"Sai, vì hình vuông chỉ có 2 trục là hai đường chéo","en":"Wrong, as a square has only 2 diagonal symmetry lines","loi":{"vi":"Thử gấp hình vuông theo hai đường nối trung điểm các cạnh đối diện xem hai nửa có khít không.","en":"Try folding a square along the two lines joining midpoints of opposite sides to see if halves match."}}],
          {"vi":"Tam giác đều có 3 trục, hình vuông có 4 trục, lục giác đều có 6 trục (3 qua đỉnh, 3 qua trung điểm cạnh). Cả ba đều bằng đúng số cạnh.","en":"An equilateral triangle has 3 lines, a square has 4, and a regular hexagon has 6 (3 through vertices, 3 through midpoints). Each equals its side count."},
          {"loai":"bang","cot":[{"vi":"Hình đều","en":"Regular shape"},{"vi":"Số cạnh","en":"Sides"}],"hang":[[{"vi":"Tam giác đều","en":"Eq. triangle"},"3"],[{"vi":"Hình vuông","en":"Square"},"4"],[{"vi":"Lục giác đều","en":"Reg. hexagon"},"6"]],"alt":{"vi":"Bảng ba hình đều và số cạnh: Tam giác đều 3 cạnh, Hình vuông 4 cạnh, Lục giác đều 6 cạnh.","en":"Table of three regular shapes and side counts: Equilateral triangle 3, Square 4, Regular hexagon 6."}}),
        q("m6-sy-axis-tt8", "m6-symmetry", 3,
          {"vi":"Trên tấm bìa hình thang cân có kẻ sẵn đường thẳng d. Cách làm nào kiểm tra trực tiếp được d có phải trục đối xứng hay không?","en":"A straight line d is drawn on an isosceles trapezium card. Which method directly checks whether d is a line of symmetry?"},
          {"vi":"Gấp tấm bìa theo đường d xem hai phần có chồng khít không","en":"Fold the card along line d to see if both halves match"},
          [{"vi":"Đo diện tích hai phần hai bên đường d xem có bằng nhau","en":"Measure both areas on either side of d to see if equal","loi":{"vi":"Thử kẻ đường chéo hình chữ nhật: hai nửa bằng diện tích nhưng khi gấp lại có chồng khít không?","en":"Draw a rectangle's diagonal: both halves have equal area, yet do they coincide when folded?"}},
            {"vi":"Quay tấm bìa nửa vòng quanh một điểm nằm trên đường d","en":"Rotate the card half a turn about a point on line d","loi":{"vi":"Phân biệt phép quay nửa vòng dùng để thử tính chất nào với phép thử trục đối xứng.","en":"Distinguish which symmetry property is tested by a half turn versus testing a line of symmetry."}},
            {"vi":"Đo xem đường d có chia đôi chu vi tấm bìa hay không","en":"Check whether line d splits the perimeter into two equal halves","loi":{"vi":"Hai phần có chu vi bằng nhau vẫn có thể lệch góc khi lật sang nhau; hãy nhớ định nghĩa trục đối xứng.","en":"Two halves with equal perimeter can still miss each other when flipped; recall the definition of line symmetry."}}],
          {"vi":"Theo định nghĩa, d là trục đối xứng khi gấp hình dọc theo d thì hai phần chồng khít lên nhau. Bằng diện tích hay chu vi chưa đủ đảm bảo chồng khít.","en":"By definition, d is a line of symmetry if folding along d makes both halves coincide. Equal area or perimeter alone does not guarantee matching."}),
        q("m6-sy-center-tt7", "m6-symmetry", 0,
          {"vi":"Minh nói: “Chữ cái in hoa nét đều E có trục đối xứng nằm ngang nên chắc chắn cũng có tâm đối xứng.” Minh nói đúng hay sai?","en":"Minh says: “A uniform capital letter E has a horizontal line of symmetry, so it must have point symmetry too.” Is Minh right or wrong?"},
          {"vi":"Sai, vì quay chữ E nửa vòng thì ba nét ngang quay ngược lại","en":"Wrong, as a half turn flips all three bars to the left"},
          [{"vi":"Đúng, vì mọi hình có trục đối xứng đều có tâm đối xứng","en":"Right, as every shape with line symmetry also has point symmetry","loi":{"vi":"Thử quay nửa vòng một tam giác đều hoặc chữ A xem có trục đối xứng đã đủ có tâm chưa.","en":"Try rotating an equilateral triangle or letter A by 180° to see if line symmetry guarantees point symmetry."}},
            {"vi":"Sai, vì chữ E không có trục đối xứng nằm ngang","en":"Wrong, as capital letter E has no horizontal line of symmetry","loi":{"vi":"Vẽ chữ E nét đều rồi thử gấp theo nét ngang chính giữa xem phần trên có phủ khít phần dưới không.","en":"Sketch capital E and fold along the middle horizontal bar to check if the top matches the bottom."}},
            {"vi":"Đúng, vì quay chữ E nửa vòng thì hình chồng khít chính nó","en":"Right, as turning letter E 180° maps it onto itself","loi":{"vi":"Viết chữ E lên giấy rồi xoay ngược tờ giấy 180° để quan sát ba nét ngang chỉ sang bên nào.","en":"Write capital E on paper and turn the page 180° to check which way the three bars point."}}],
          {"vi":"Chữ E có trục đối xứng nằm ngang, nhưng khi quay 180° quanh điểm giữa thì ba nét ngang quay sang trái thay vì sang phải, nên không có tâm đối xứng.","en":"Letter E has a horizontal line of symmetry, but a 180° turn makes its three bars point left instead of right, so it has no point symmetry."}),
        q("m6-sy-center-tt8", "m6-symmetry", 2,
          {"vi":"Muốn kiểm tra điểm O có phải tâm đối xứng của một tấm bìa hình ngôi sao hay không, cách làm nào đúng?","en":"Which method correctly tests whether point O is a centre of symmetry of a star-shaped card?"},
          {"vi":"Ghim tại O, quay tấm bìa 180° xem có chồng khít vị trí cũ","en":"Pin at O and turn 180° to see if it matches"},
          [{"vi":"Gấp tấm bìa qua O theo hai hướng khác nhau xem có khít không","en":"Fold the card through O in two directions to check matching","loi":{"vi":"Phân biệt phép gấp (tìm trục) với phép quay quanh điểm O (tìm tâm đối xứng).","en":"Distinguish folding (for line symmetry) from rotating about point O (for point symmetry)."}},
            {"vi":"Đo khoảng cách từ O đến hai đỉnh bất kì xem có bằng nhau","en":"Measure distances from O to any two vertices to see if equal","loi":{"vi":"Ở tam giác đều, tâm O cách đều mọi đỉnh nhưng khi quay 180° hình có chồng khít không?","en":"In an equilateral triangle, O is equidistant from all vertices, yet does a 180° turn match?"}},
            {"vi":"Quay tấm bìa đủ một vòng 360° quanh O xem có khít không","en":"Rotate the card a full 360° around O to check matching","loi":{"vi":"Quay trọn 360° thì hình nào cũng trở về chỗ cũ; xem lại góc quay định nghĩa tâm đối xứng.","en":"A full 360° turn returns every shape to itself; check the angle used to define point symmetry."}}],
          {"vi":"Tâm đối xứng được kiểm tra bằng cách quay hình nửa vòng (180°) quanh điểm O xem hình có chồng khít vị trí cũ không. Quay 360° không phân biệt được hình.","en":"Point symmetry is tested by rotating 180° about O to check if the shape coincides with its original position. A 360° turn works for every shape."}),
        q("m6-sy-apply-tt7", "m6-symmetry", 2,
          {"vi":"Phương đặt gương phẳng thẳng đứng sát mép thẳng của nửa hình ngôi sao vẽ trên giấy rồi nói: “Cả nửa hình và ảnh tạo thành hình có trục đối xứng dọc chân gương.” Phương nói đúng hay sai?","en":"Phuong puts a vertical flat mirror along the straight edge of a half-star drawing and says: “Together with its reflection, it has a line of symmetry along the mirror.” Right or wrong?"},
          {"vi":"Đúng, vì mỗi điểm và ảnh qua gương đối xứng qua chân gương","en":"Right, as each point and its image match across the mirror"},
          [{"vi":"Đúng, vì đặt gương cạnh hình nào cũng tạo ra tâm đối xứng","en":"Right, as placing a mirror next to any shape creates point symmetry","loi":{"vi":"Thử đặt gương cạnh nửa hình trái tim: hình ghép có trục dọc chân gương, nhưng quay 180° có khít không?","en":"Place a mirror beside half a heart: the combined figure has a line of symmetry, yet does it match after 180°?"}},
            {"vi":"Sai, vì ảnh trong gương bị lộn ngược đầu so với hình thật","en":"Wrong, as a mirror reflection turns the drawing upside down","loi":{"vi":"Quan sát ảnh của bàn tay trong gương phẳng đứng: ảnh đổi trái–phải hay lộn ngược trên–dưới?","en":"Observe a flat vertical mirror image: does it flip across the mirror line or upside down?"}},
            {"vi":"Sai, vì chân gương không nằm ở chính giữa một hình khép kín","en":"Wrong, as the mirror base does not lie inside a closed figure","loi":{"vi":"Khi tính gộp cả nửa hình trên giấy và ảnh trong gương, đường chân gương nằm ở đâu của hình ghép?","en":"When considering both the drawing and its reflection together, where does the mirror line lie?"}}],
          {"vi":"Mỗi điểm trên nửa hình thật và ảnh trong gương cách đều đường chân gương ở hai phía đối nhau, nên hình ghép có trục đối xứng nằm dọc chân gương.","en":"Each point on the half-drawing and its reflection lie equidistant on opposite sides of the mirror line, making that line a line of symmetry of the combined image."}),
        q("m6-sy-apply-tt8", "m6-symmetry", 0,
          {"vi":"Muốn cắt từ tờ giấy chữ nhật một chữ in hoa có cả trục đối xứng dọc và ngang (như chữ H) chỉ bằng một lần cắt sau khi gấp, cách gấp nào hợp lí nhất?","en":"To cut a capital letter with both vertical and horizontal lines of symmetry (such as H) from a rectangle in one cut after folding, which folding method fits best?"},
          {"vi":"Gấp đôi theo chiều dọc rồi gấp đôi tiếp theo chiều ngang","en":"Fold the sheet in half lengthwise, then in half widthwise"},
          [{"vi":"Gấp đôi tờ giấy một lần duy nhất theo đường chéo hình chữ nhật","en":"Fold the sheet once along a diagonal of the rectangle","loi":{"vi":"Đếm xem một nếp gấp tạo ra mấy trục đối xứng và hướng của nếp gấp chéo có khớp chữ H không.","en":"Check how many symmetry lines one fold makes and whether a diagonal crease matches letter H."}},
            {"vi":"Gấp đôi tờ giấy hai lần liên tiếp theo cùng một chiều dọc","en":"Fold the sheet in half twice along the same vertical direction","loi":{"vi":"Thử gấp đôi hai lần cùng chiều dọc xem các nếp gấp song song hay vuông góc với nhau.","en":"Fold twice in the same direction to see if the creases are parallel or perpendicular."}},
            {"vi":"Gấp tờ giấy làm ba phần bằng nhau kiểu quạt rồi cắt một nét","en":"Fan-fold the sheet into three equal strips before cutting","loi":{"vi":"Gấp quạt làm ba tạo các nếp song song, không tạo hai trục vuông góc ở chính giữa chữ H.","en":"Fan-folding into three creates parallel creases rather than two perpendicular symmetry axes."}}],
          {"vi":"Hai nếp gấp đôi vuông góc (một dọc, một ngang) chính là hai trục đối xứng của chữ H. Cắt một phần tư chữ rồi mở ra sẽ được trọn vẹn cả hai trục.","en":"Two perpendicular half-folds (vertical and horizontal) become the two lines of symmetry of letter H. Cutting one quarter and unfolding produces both symmetries."})
      ]
    },
    {
      id: "toan6-ul-doan-thang-goc", title: {"vi":"Toán 6 · Ước lượng, thử lại: điểm, đường thẳng và góc","en":"Maths 6 · Estimate and check: points, lines and angles"}, goal: GOAL,
      levels: [
        lv("m6-li-objects", "Điểm, đường thẳng và tia", "Points, lines and rays"),
        lv("m6-li-segments", "Độ dài đoạn thẳng và trung điểm", "Segment lengths and midpoints"),
        lv("m6-an-kinds", "Góc nhọn, góc vuông, góc tù, góc bẹt", "Acute, right, obtuse and straight angles"),
        lv("m6-an-measure", "Đo góc và tính số đo góc", "Measuring and finding angles")
      ],
      questions: [
        q("m6-li-objects-tt7", "m6-lines", 3,
          {"vi":"Khoa nói: “Đường thẳng AB và đường thẳng BA là một, nhưng tia AB và tia BA thì khác nhau.” Khoa nói đúng hay sai?","en":"Khoa says, “Line AB and line BA are the same line, but ray AB and ray BA are different.” Is Khoa right or wrong?"},
          {"vi":"Đúng, vì tia AB có gốc A, tia BA có gốc B","en":"Right, because ray AB starts at A and ray BA starts at B"},
          [{"vi":"Đúng, vì tia AB và tia BA không có điểm chung","en":"Right, because ray AB and ray BA share no points","loi":{"vi":"Lấy một điểm nằm giữa A và B. Nó thuộc tia nào?","en":"Pick a point between A and B. Which ray is it on?"}},
            {"vi":"Sai, vì đổi chỗ hai chữ thì vẫn là một tia","en":"Wrong, because swapping the letters gives the same ray","loi":{"vi":"Đứng ở A đi về phía B, rồi đứng ở B đi về phía A. Hai đường đi có hết cùng một phía không?","en":"Walk from A towards B, then from B towards A. Do you go off the same way?"}},
            {"vi":"Sai, vì đường thẳng AB và BA cũng khác nhau","en":"Wrong, because line AB and line BA are different too","loi":{"vi":"Qua hai điểm A và B kẻ được mấy đường thẳng?","en":"How many lines can you draw through both A and B?"}}],
          {"vi":"Qua A và B chỉ có một đường thẳng nên viết AB hay BA đều được. Với tia, chữ đứng trước là gốc, nên tia AB và tia BA bắt đầu ở hai điểm khác nhau.","en":"Only one line passes through A and B, so AB or BA is fine. For a ray, the first letter is the starting point, so the two rays start at different points."}),
        q("m6-li-objects-tt8", "m6-lines", 1,
          {"vi":"Trên tờ giấy có ba điểm A, B, C chấm sẵn. Cách làm nào kiểm tra trực tiếp được ba điểm đó có thẳng hàng hay không?","en":"Three points A, B and C are marked on paper. Which method directly checks whether the three points are collinear?"},
          {"vi":"Đặt mép thước thẳng qua A và B xem C có chạm mép thước","en":"Align a straightedge through A and B to see if C touches it"},
          [{"vi":"Đo xem hai đoạn thẳng AB và BC có dài bằng nhau hay không","en":"Measure whether segments AB and BC have equal length","loi":{"vi":"Ba đỉnh của một tam giác cân có hai cạnh bằng nhau nhưng ba đỉnh đó có thẳng hàng không?","en":"An isosceles triangle has two equal sides AB and BC, yet are its three vertices collinear?"}},
            {"vi":"Đặt thước thẳng qua riêng điểm A rồi xoay thước quanh điểm A","en":"Place a ruler on point A alone and rotate it around A","loi":{"vi":"Qua một điểm A có vô số đường thẳng; cần cố định qua mấy điểm để xác định một đường thẳng?","en":"Infinitely many lines pass through one point A; how many points fix a single straight line?"}},
            {"vi":"Đo khoảng cách ba điểm tới mép dưới giấy xem bằng nhau không","en":"Check if all three points sit equally far from the page bottom","loi":{"vi":"Ba điểm nằm trên một đường thẳng nghiêng vẫn thẳng hàng dù khoảng cách tới mép dưới khác nhau.","en":"Three points on a slanted line are still collinear even at different distances from the bottom edge."}}],
          {"vi":"Qua hai điểm phân biệt A và B chỉ có duy nhất một đường thẳng. Nếu điểm C cũng nằm trên mép thước đi qua A và B thì ba điểm thẳng hàng.","en":"Only one straight line passes through two distinct points A and B. If point C also lies along that straightedge, the three points are collinear."}),
        q("m6-li-segments-tt7", "m6-lines", 1,
          {"vi":"Một sợi dây căng thẳng đặt trên thước như hình. Phúc tính độ dài dây là 8 cm rồi kết luận trung điểm dây nằm ở vạch 4 cm. Kết luận của Phúc có hợp lí không?","en":"A taut string lies along the ruler as shown. Phuc finds its length is 8 cm and concludes its midpoint sits at the 4 cm mark. Is Phuc right?"},
          {"vi":"Không hợp lí, vì đầu trái ở 2 cm nên giữa ở 6 cm","en":"Not reasonable, as it starts at 2 cm so midpoint is at 6 cm"},
          [{"vi":"Hợp lí, vì nửa 8 cm là 4 cm nên ở vạch 4 cm","en":"Reasonable, as half of 8 cm is 4 cm so it sits at 4 cm","loi":{"vi":"Tính khoảng cách từ vạch 4 cm đến đầu 2 cm và từ vạch 4 cm đến đầu 10 cm xem có bằng nhau không.","en":"Find the distance from 4 cm to 2 cm and from 4 cm to 10 cm to see if both halves match."}},
            {"vi":"Không hợp lí, vì dây dài 10 cm nên giữa ở vạch 5 cm","en":"Not reasonable, as the string is 10 cm so midpoint is at 5 cm","loi":{"vi":"Kiểm tra lại vạch bắt đầu ở đầu bên trái sợi dây để tính đúng chiều dài sợi dây.","en":"Check the starting mark at the left end of the string to verify its true length."}},
            {"vi":"Hợp lí, vì vạch 4 cm nằm giữa hai vạch 2 và 10 cm","en":"Reasonable, as 4 cm lies between the 2 cm and 10 cm marks","loi":{"vi":"Nằm giữa hai đầu mới là một điều kiện; trung điểm còn phải cách đều hai đầu nữa.","en":"Lying between both ends is only one condition; a midpoint must also be equidistant from both ends."}}],
          {"vi":"Sợi dây dài 10 − 2 = 8 cm nên mỗi nửa dài 4 cm. Đếm từ vạch đầu 2 cm sang phải thêm 4 cm thì trung điểm nằm ở vạch 2 + 4 = 6 cm.","en":"The string is 10 − 2 = 8 cm long, so each half is 4 cm. Counting 4 cm from the 2 cm mark puts the midpoint at 2 + 4 = 6 cm."},
          {"loai":"thuoc","dai":12,"tu":2,"den":10,"nhan":{"vi":"Sợi dây","en":"String"},"alt":{"vi":"Sợi dây căng thẳng dọc theo thước xăng-ti-mét dài 12 cm, đầu trái ở vạch 2 cm và đầu phải ở vạch 10 cm.","en":"A taut string placed along a 12 cm ruler from the 2 cm mark to the 10 cm mark."}}),
        q("m6-li-segments-tt8", "m6-lines", 3,
          {"vi":"Bảng ghi độ dài ba đoạn thẳng. Kiểm tra thế nào để biết M có phải trung điểm của đoạn thẳng AB không?","en":"The table gives three lengths. How do you check whether M is the midpoint of segment AB?"},
          {"vi":"So tổng MA + MB với AB xem M có nằm giữa không","en":"Compare MA + MB with AB: is M between them"},
          [{"vi":"Chỉ cần thấy MA bằng MB là kết luận được","en":"Just see that MA equals MB, and that settles it","loi":{"vi":"Vẽ tam giác MAB có MA bằng MB. M có nằm trên đoạn AB không?","en":"Draw triangle MAB with MA equal to MB. Is M on segment AB?"}},
            {"vi":"Xem MA có ngắn hơn AB không là đủ","en":"Just see whether MA is shorter than AB","loi":{"vi":"Một điểm nằm sát A thì MA cũng ngắn hơn AB. Đó có là trung điểm không?","en":"A point right next to A also has MA shorter than AB. Is it the midpoint?"}},
            {"vi":"Cộng cả ba đoạn rồi chia cho 2","en":"Add all three lengths, then divide by 2","loi":{"vi":"Con số ấy cho biết điều gì về chỗ đứng của điểm M?","en":"What does that number tell you about where M is?"}}],
          {"vi":"Trung điểm phải nằm giữa A, B và cách đều hai đầu. Ở đây 5 + 5 = 10, khác 9, nên M không nằm trên đoạn AB và không là trung điểm.","en":"A midpoint must lie between A and B and be equally far from both. Here 5 + 5 = 10, not 9, so M is not on segment AB and is not the midpoint."},
          {"loai":"bang","cot":[{"vi":"Đoạn thẳng","en":"Segment"},{"vi":"Độ dài","en":"Length"}],"hang":[["MA","5 cm"],["MB","5 cm"],["AB","9 cm"]],"alt":{"vi":"Bảng độ dài. MA: 5 cm. MB: 5 cm. AB: 9 cm.","en":"Table of lengths. MA: 5 cm. MB: 5 cm. AB: 9 cm."}}),
        q("m6-an-kinds-tt7", "m6-angles", 0,
          {"vi":"Thảo soi góc 30° qua kính lúp phóng to 3 lần rồi nói: “Trong kính, nó thành góc vuông.” Thảo nói đúng hay sai?","en":"Thao looks at a 30° angle through a glass that magnifies 3 times and says, “In the glass it becomes a right angle.” Is Thao right or wrong?"},
          {"vi":"Sai, vì hai cạnh không mở rộng thêm","en":"Wrong, because the two sides do not open wider"},
          [{"vi":"Sai, vì phóng to 3 lần thì được góc tù","en":"Wrong, because magnifying 3 times gives an obtuse angle","loi":{"vi":"Soi một góc vuông của trang vở qua kính lúp. Con thấy nó thành góc gì?","en":"Look at the corner of a page through a magnifying glass. What angle do you see?"}},
            {"vi":"Đúng, vì 30° nhân 3 thì được 90°","en":"Right, because 30° times 3 is 90°","loi":{"vi":"Kính phóng to độ dài. Nó có làm hai cạnh xoay ra xa nhau không?","en":"The glass enlarges lengths. Does it turn the two sides apart?"}},
            {"vi":"Đúng, vì cạnh càng dài thì góc càng lớn","en":"Right, because longer sides make a larger angle","loi":{"vi":"Kéo dài hai cạnh của một góc trên giấy. Độ mở có đổi không?","en":"Extend the two sides of an angle on paper. Does the opening change?"}}],
          {"vi":"Số đo góc cho biết hai cạnh mở rộng bao nhiêu, không phụ thuộc cạnh dài hay ngắn. Qua kính, góc 30° vẫn là góc nhọn 30°.","en":"An angle measures how far the two sides open, not how long they are. Through the glass, a 30° angle is still an acute 30° angle."}),
        q("m6-an-kinds-tt8", "m6-angles", 2,
          {"vi":"Không có thước đo góc mà chỉ có một chiếc ê ke vuông, cách làm nào giúp phân biệt nhanh góc xOy vẽ trên giấy là góc nhọn, góc vuông hay góc tù?","en":"Without a protractor and using only a right-angled set square, how can you tell if a drawn angle xOy is acute, right or obtuse?"},
          {"vi":"Đặt đỉnh vuông ê ke trùng O, một cạnh trùng Ox rồi so Oy","en":"Place the set square's right corner at O along Ox and compare Oy"},
          [{"vi":"Đo độ dài nét vẽ hai cạnh Ox và Oy bằng mép ê ke","en":"Measure the drawn lengths of sides Ox and Oy using the set square","loi":{"vi":"Độ lớn của góc phụ thuộc vào độ mở giữa hai tia hay phụ thuộc vào độ dài nét vẽ hai cạnh?","en":"Does an angle's size depend on how wide the rays open or on how long the rays are drawn?"}},
            {"vi":"Đặt cạnh dài nhất của ê ke chạm đỉnh O rồi quan sát","en":"Place the longest sloping edge of the set square on vertex O","loi":{"vi":"Đặt cạnh ấy vào O thì có góc mẫu nào để so không?","en":"With that edge at O, do you have any known angle to compare with?"}},
            {"vi":"Đặt đỉnh góc nhọn của ê ke trùng O và một cạnh trùng Ox","en":"Place an acute corner of the set square at O along ray Ox","loi":{"vi":"Góc 60° và góc 120° đều lớn hơn góc nhọn 45° của ê ke. Con phân biệt chúng thế nào?","en":"Angles of 60° and 120° are both larger than a 45° corner. How would you tell them apart?"}}],
          {"vi":"Khi đỉnh góc vuông ê ke trùng O và một cạnh góc vuông trùng Ox, nếu Oy nằm trong ê ke thì góc nhọn, trùng cạnh kia thì góc vuông, nằm ngoài thì góc tù.","en":"With the 90° corner at O and one perpendicular edge on Ox, Oy inside means acute, along the other edge means right, and outside means obtuse."}),
        q("m6-an-measure-tt7", "m6-angles", 2,
          {"vi":"Thanh gỗ chia một góc bẹt thành hai góc. Minh đo từng góc, ghi như bảng. Hai số đo có khớp nhau không?","en":"A stick splits a straight angle into two angles. Minh measures each one and records them in the table. Do the two readings fit together?"},
          {"vi":"Không khớp, vì cộng lại phải đúng 180°","en":"They do not fit, because they must add up to 180°"},
          [{"vi":"Không khớp, vì hai góc ấy phải bằng nhau","en":"They do not fit, because the two angles must be equal","loi":{"vi":"Thanh gỗ có bắt buộc phải đứng thẳng ở chính giữa không?","en":"Must the stick stand upright in the middle?"}},
            {"vi":"Khớp, vì một góc nhọn và một góc tù","en":"They fit, because one is acute and one is obtuse","loi":{"vi":"Góc 10° và góc 100° cũng một nhọn, một tù. Ghép lại có thành góc bẹt không?","en":"10° and 100° are acute and obtuse too. Do they make a straight angle?"}},
            {"vi":"Khớp, vì góc nào cũng bé hơn 180°","en":"They fit, because each one is less than 180°","loi":{"vi":"Ghép hai góc ấy cạnh nhau thì được góc bao nhiêu độ?","en":"Put the two angles side by side. How many degrees do you get?"}}],
          {"vi":"Hai góc ghép lại thành góc bẹt 180°, mà 64° + 126° = 190°. Có ít nhất một số đo bị đọc nhầm nên Minh cần đo lại.","en":"Together the two angles make a straight angle of 180°, but 64° + 126° = 190°. At least one reading is wrong, so Minh should measure again."},
          {"loai":"bang","cot":[{"vi":"Góc","en":"Angle"},{"vi":"Số đo","en":"Reading"}],"hang":[[{"vi":"Góc bên trái","en":"Left angle"},"64°"],[{"vi":"Góc bên phải","en":"Right angle"},"126°"]],"alt":{"vi":"Bảng số đo. Góc bên trái: 64°. Góc bên phải: 126°.","en":"Table of readings. Left angle: 64°. Right angle: 126°."}}),
        q("m6-an-measure-tt8", "m6-angles", 0,
          {"vi":"Thước đo góc có hai vòng số ngược chiều nhau từ 0° đến 180°. Khi đặt tâm thước ở đỉnh O và một cạnh trùng vạch 0°, cách nào tránh đọc nhầm sang vòng số kia?","en":"A protractor has two opposite scales from 0° to 180°. With the centre at O and one ray at 0°, how do you avoid reading the wrong scale?"},
          {"vi":"Tìm số 0° nằm trên cạnh thứ nhất rồi đọc theo đúng vòng đó","en":"Find 0° on the first ray and read along that same scale"},
          [{"vi":"Luôn đọc vòng số bên ngoài của thước trong mọi trường hợp","en":"Always read the outer scale of the protractor in every case","loi":{"vi":"Nếu số 0° ở cạnh thứ nhất thuộc vòng trong thì đọc vòng ngoài sẽ ra số nào?","en":"If the first ray aligns with 0° on the inner scale, what happens if you read the outer scale?"}},
            {"vi":"Luôn chọn số nhỏ hơn trong hai số nhìn thấy tại cạnh thứ hai","en":"Always choose the smaller of the two numbers at the second ray","loi":{"vi":"Nếu góc cần đo là góc tù (ví dụ 130°), chọn số nhỏ hơn (50°) có đúng loại góc không?","en":"If measuring an obtuse angle (say 130°), would picking the smaller number (50°) match the angle?"}},
            {"vi":"Cộng hai số ở vòng trong và vòng ngoài rồi chia cho 2","en":"Add the inner and outer scale readings then divide by 2","loi":{"vi":"Hai số ở cùng một vạch trên thước luôn có tổng bằng 180°, chia 2 lúc nào cũng ra 90°.","en":"The two numbers at any mark always sum to 180°, so halving them always gives 90°."}}],
          {"vi":"Cạnh thứ nhất nằm ở vạch 0° của vòng nào thì đếm tăng từ 0° theo đúng vòng đó đến cạnh thứ hai, đồng thời ước lượng nhanh góc nhọn hay tù để kiểm tra.","en":"Whichever scale has 0° on the first ray is the scale to follow to the second ray; also check visually whether the angle is acute or obtuse."})
      ]
    },
    {
      id: "toan6-ul-du-lieu-xac-suat", title: {"vi":"Toán 6 · Ước lượng, thử lại: dữ liệu và xác suất thực nghiệm","en":"Maths 6 · Estimate and check: data and experimental probability"}, goal: GOAL,
      levels: [
        lv("m6-da-collect", "Thu thập và kiểm tra dữ liệu", "Collecting and checking data"),
        lv("m6-da-charts", "Đọc biểu đồ tranh, cột và cột kép", "Reading pictographs and bar charts"),
        lv("m6-ch-outcomes", "Kết quả có thể và sự kiện", "Possible outcomes and events"),
        lv("m6-ch-experimental", "Tính xác suất thực nghiệm", "Finding experimental probability")
      ],
      questions: [
        q("m6-da-collect-tt7", "m6-data", 3,
          {"vi":"Khoa hỏi 20 bạn trong đội bóng đá của trường, kết quả như bảng. Khoa kết luận: “Phần lớn học sinh cả trường thích bóng đá nhất.” Kết luận này có đứng vững không?","en":"Khoa asks 20 pupils in the school football team; the table shows the answers. Khoa concludes, “Most pupils in the whole school like football best.” Does this hold up?"},
          {"vi":"Không, vì chỉ hỏi đội bóng đá","en":"No, because only the football team was asked"},
          [{"vi":"Không, vì vẫn có 2 bạn thích cầu lông","en":"No, because 2 pupils still prefer badminton","loi":{"vi":"“Phần lớn” có nghĩa là tất cả không?","en":"Does “most” mean all?"}},
            {"vi":"Có, vì 18 bạn nhiều hơn hẳn 2 bạn","en":"Yes, because 18 is far more than 2","loi":{"vi":"Nếu Khoa hỏi 20 bạn ở đội cầu lông thì bảng sẽ thế nào?","en":"If Khoa asked 20 pupils in the badminton team, what would the table show?"}},
            {"vi":"Có, vì 20 bạn là đủ đông để hỏi","en":"Yes, because 20 pupils are enough to ask","loi":{"vi":"Hai mươi bạn ấy được chọn từ đâu?","en":"Where were those twenty pupils chosen from?"}}],
          {"vi":"Muốn nói về cả trường thì phải hỏi học sinh ở nhiều lớp, có bạn chơi bóng và bạn không chơi. Hỏi riêng đội bóng đá thì kết quả nghiêng về bóng đá.","en":"To speak for the whole school, ask pupils from many classes, both players and non-players. Asking only the football team tilts the result towards football."},
          {"loai":"bang","cot":[{"vi":"Môn thích nhất","en":"Favourite"},{"vi":"Số bạn","en":"Pupils"}],"hang":[[{"vi":"Bóng đá","en":"Football"},"18"],[{"vi":"Cầu lông","en":"Badminton"},"2"]],"alt":{"vi":"Bảng kết quả hỏi 20 bạn. Bóng đá: 18 bạn. Cầu lông: 2 bạn.","en":"Results from 20 pupils. Football: 18. Badminton: 2."}}),
        q("m6-da-collect-tt8", "m6-data", 1,
          {"vi":"Trường muốn so học sinh khối 6 với khối 7 xem khối nào thích đi biển, khối nào thích đi núi hơn. Cách thu thập và trình bày nào phù hợp nhất?","en":"A school wants to compare Year 6 and Year 7: which year prefers the beach and which prefers the mountains? Which way of collecting and showing the data fits best?"},
          {"vi":"Ghi khối, một nơi được chọn, vẽ cột kép","en":"Record each year and one choice; draw double bars"},
          [{"vi":"Chỉ ghi nơi mỗi bạn chọn, rồi vẽ hai cột","en":"Record only each pupil’s choice, then draw two bars","loi":{"vi":"Nhìn hai cột ấy có biết bao nhiêu bạn chọn biển là khối 6 không?","en":"From those two bars, can you tell how many beach choices came from Year 6?"}},
            {"vi":"Ghi khối và cho mỗi bạn chọn cả hai nơi","en":"Record each pupil’s year and let them pick both places","loi":{"vi":"Nếu bạn nào cũng chọn cả hai thì biết được khối thích nơi nào hơn không?","en":"If everyone picks both, can you see which place a year prefers?"}},
            {"vi":"Chỉ hỏi khối 6 rồi đoán khối 7 cũng vậy","en":"Ask only Year 6 and guess Year 7 is the same","loi":{"vi":"Muốn so hai khối mà chỉ có số liệu của một khối thì so với gì?","en":"To compare two years with data from only one, what do you compare with?"}}],
          {"vi":"Phải biết bạn nào thuộc khối nào thì mới tách được hai nhóm. Biểu đồ cột kép đặt hai khối cạnh nhau ở mỗi nơi nên dễ so.","en":"You must know each pupil’s year to split the two groups. A double bar chart puts the two years side by side for each place, so comparing is easy."}),
        q("m6-da-charts-tt7", "m6-data", 1,
          {"vi":"Nhìn biểu đồ số sách bốn tổ đọc trong tháng, một bạn ước lượng tổng số sách cả lớp đọc chưa tới 60 quyển. Ước lượng này có hợp lí không?","en":"From the bar chart of books read by four teams in a month, a pupil estimates the class total is under 60 books. Is this estimate reasonable?"},
          {"vi":"Không hợp lí, vì Tổ 2 và Tổ 4 đã 54, tổng là 84","en":"Not reasonable, as Teams 2 and 4 alone read 54; total is 84"},
          [{"vi":"Hợp lí, vì cột cao nhất mới chỉ tới 30 quyển sách","en":"Reasonable, as the tallest bar only reaches 30 books","loi":{"vi":"Cột cao nhất chỉ là số sách của riêng một tổ; hãy cộng gộp cả bốn cột lại.","en":"The tallest bar is just one team's total; add all four teams together."}},
            {"vi":"Hợp lí, vì trung bình mỗi tổ khoảng 15 quyển nên tổng 60 quyển","en":"Reasonable, as averaging about 15 books per team gives 60","loi":{"vi":"Đếm xem có bao nhiêu cột cao hơn 15 quyển: ba trên bốn cột đều vượt 15 quyển rồi.","en":"Count how many bars exceed 15 books: three of the four bars are already above 15."}},
            {"vi":"Không hợp lí, vì tổng bốn cột vượt quá 120 quyển sách","en":"Not reasonable, as all four bars together exceed 120 books","loi":{"vi":"Cả bốn cột đều không vượt quá 30 quyển nên tổng bốn cột có vượt quá 4 · 30 = 120 được không?","en":"None of the four bars exceeds 30 books, so can their sum exceed 4 · 30 = 120?"}}],
          {"vi":"Riêng hai cột cao nhất (Tổ 2 và Tổ 4) đã được 24 + 30 = 54 quyển, cộng thêm Tổ 1 (18) và Tổ 3 (12) ra tổng 84 quyển, lớn hơn 60 rất nhiều.","en":"Just Teams 2 and 4 total 24 + 30 = 54 books; adding Team 1 (18) and Team 3 (12) gives 84 books, well above 60."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":6,"cot":[{"nhan":{"vi":"Tổ 1","en":"Team 1"},"so":18},{"nhan":{"vi":"Tổ 2","en":"Team 2"},"so":24},{"nhan":{"vi":"Tổ 3","en":"Team 3"},"so":12},{"nhan":{"vi":"Tổ 4","en":"Team 4"},"so":30}],"alt":{"vi":"Biểu đồ cột số quyển sách bốn tổ đọc trong tháng: Tổ 1 là 18 quyển, Tổ 2 là 24 quyển, Tổ 3 là 12 quyển, Tổ 4 là 30 quyển.","en":"Bar chart of books read in a month: Team 1 has 18, Team 2 has 24, Team 3 has 12, Team 4 has 30 books."}}),
        q("m6-da-charts-tt8", "m6-data", 3,
          {"vi":"Biểu đồ ghi số sách thư viện lớp có trong bốn tháng. Muốn biết tháng nào số sách tăng nhiều nhất so với tháng trước, nên nhìn thế nào?","en":"The chart shows how many books the class library had in four months. To find which month had the largest rise from the month before, how should you read it?"},
          {"vi":"So độ chênh của từng cặp cột liền nhau","en":"Compare the gap between each pair of neighbouring bars"},
          [{"vi":"Tìm cột cao nhất trong bốn cột","en":"Find the tallest of the four bars","loi":{"vi":"Cột cao nhất cho biết tháng có nhiều sách nhất. Đó có phải tháng tăng nhiều nhất không?","en":"The tallest bar shows the most books. Is that the month with the largest rise?"}},
            {"vi":"Lấy cột cuối trừ đi cột đầu tiên","en":"Subtract the first bar from the last bar","loi":{"vi":"Kết quả ấy là mức tăng của một tháng hay của cả ba tháng?","en":"Is that the rise in one month or over three months?"}},
            {"vi":"Tìm tháng có cột cao hơn tháng trước nó","en":"Find a month whose bar is taller than the one before","loi":{"vi":"Có bao nhiêu tháng như vậy trên biểu đồ?","en":"How many months like that are there on the chart?"}}],
          {"vi":"Mức tăng là hiệu của hai cột liền nhau: tháng 10 tăng 20, tháng 11 tăng 5, tháng 12 tăng 5. Tháng 10 tăng nhiều nhất dù cột không cao nhất.","en":"The rise is the difference between neighbouring bars: October 20, November 5, December 5. October rose most, although its bar is not the tallest."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":5,"cot":[{"so":10,"nhan":{"vi":"T9","en":"Sep"}},{"so":30,"nhan":{"vi":"T10","en":"Oct"}},{"so":35,"nhan":{"vi":"T11","en":"Nov"}},{"so":40,"nhan":{"vi":"T12","en":"Dec"}}],"alt":{"vi":"Biểu đồ cột số sách. Tháng 9: 10. Tháng 10: 30. Tháng 11: 35. Tháng 12: 40.","en":"Bar chart of books. September: 10. October: 30. November: 35. December: 40."}}),
        q("m6-ch-outcomes-tt7", "m6-chance", 0,
          {"vi":"Hà nói: “Gieo một con xúc xắc đủ nhiều lần thì sẽ có lần ra mặt nhiều hơn 6 chấm.” Hà nói đúng hay sai?","en":"Ha says, “If you roll one die enough times, you will get a face with more than 6 dots some time.” Is Ha right or wrong?"},
          {"vi":"Sai, vì sáu mặt chỉ có từ 1 đến 6 chấm","en":"Wrong, because the six faces have only 1 to 6 dots"},
          [{"vi":"Sai, vì phải gieo đúng 7 lần thì mới có","en":"Wrong, because it takes exactly 7 rolls","loi":{"vi":"Lần gieo thứ 7 thì con xúc xắc có thêm mặt nào không?","en":"On the 7th roll, does the die get a new face?"}},
            {"vi":"Đúng, vì gieo nhiều thì kết quả nào cũng có thể ra","en":"Right, because with many rolls any result can happen","loi":{"vi":"Viết ra tất cả các mặt có thể ngửa lên. Có mặt nào nhiều hơn 6 chấm không?","en":"List every face that can land up. Does any have more than 6 dots?"}},
            {"vi":"Đúng, vì cộng hai lần gieo có thể được hơn 6","en":"Right, because two rolls can add up to more than 6","loi":{"vi":"Hà nói về số chấm của một mặt hay của hai lần gieo cộng lại?","en":"Is Ha talking about one face or the sum of two rolls?"}}],
          {"vi":"Các kết quả có thể là 1, 2, 3, 4, 5, 6 chấm. Không có mặt nào nhiều hơn 6 chấm nên gieo bao nhiêu lần sự kiện ấy cũng không xảy ra.","en":"The possible results are 1, 2, 3, 4, 5 and 6 dots. No face has more than 6, so however often you roll, it never happens."}),
        q("m6-ch-outcomes-tt8", "m6-chance", 2,
          {"vi":"Khi gieo một con xúc xắc 6 mặt, cách làm nào liệt kê đầy đủ và chính xác các kết quả làm xảy ra sự kiện “số chấm là số nguyên tố”?","en":"When rolling a 6-sided die, which method accurately lists all outcomes that make the event “prime number of dots” happen?"},
          {"vi":"Xét từng mặt từ 1 đến 6 xem số nào có hai ước dương","en":"Check each face for a number with exactly two factors"},
          [{"vi":"Chọn các mặt lẻ từ 1 đến 6 là 1, 3 và 5","en":"Pick all odd faces from 1 to 6, namely 1, 3 and 5","loi":{"vi":"Kiểm tra lại xem số 1 có phải số nguyên tố không, và số 2 (số chẵn) có mấy ước dương.","en":"Recheck whether 1 is prime and how many positive factors the even number 2 has."}},
            {"vi":"Gieo thử xúc xắc 6 lần rồi ghi lại những mặt vừa xuất hiện","en":"Roll the die 6 times and record whichever faces appear","loi":{"vi":"Gieo ngẫu nhiên 6 lần có thể lặp mặt này và thiếu mặt kia; hãy xét thẳng các mặt của xúc xắc.","en":"Six random rolls can repeat some faces and miss others; inspect all six faces directly."}},
            {"vi":"Chọn mọi mặt có số chấm lớn hơn 1 trên con xúc xắc","en":"Select every face with more than 1 dot on the die","loi":{"vi":"Kiểm tra các số 4 và 6 xem chúng là số nguyên tố hay hợp số.","en":"Check whether 4 and 6 are prime numbers or composite numbers."}}],
          {"vi":"Xét 1, 2, 3, 4, 5, 6: số 1 không phải số nguyên tố, số 2 là số nguyên tố chẵn duy nhất, nên các kết quả thuận lợi là 2, 3 và 5.","en":"Checking 1 to 6: 1 is not prime, and 2 is the only even prime, so the favourable outcomes are 2, 3 and 5."}),
        q("m6-ch-experimental-tt7", "m6-chance", 2,
          {"vi":"Lan tung một đồng xu hai lượt, kết quả như bảng. Lan nói: “Hai xác suất thực nghiệm khác nhau, chắc con đếm nhầm.” Lan nghĩ vậy có đúng không?","en":"Lan tosses one coin in two rounds; the table shows the results. Lan says, “The two experimental probabilities differ, so I must have miscounted.” Is Lan right?"},
          {"vi":"Không, vì mỗi lượt có thể ra khác nhau","en":"No, because each round can give a different result"},
          [{"vi":"Không, vì hai lượt có số lần tung khác nhau","en":"No, because the two rounds have different numbers of tosses","loi":{"vi":"Nhìn cột Số tung: lượt 1 và lượt 2 có khác nhau không?","en":"Look at the Tosses column: are rounds 1 and 2 different?"}},
            {"vi":"Đúng, vì cùng một đồng xu thì phải ra như nhau","en":"Yes, because the same coin must give the same result","loi":{"vi":"Con tự tung một đồng xu 10 lần, rồi 10 lần nữa. Hai lượt có luôn giống nhau không?","en":"Toss a coin 10 times, then 10 more. Are the two rounds always the same?"}},
            {"vi":"Đúng, vì lượt nào cũng phải ra 10 lần ngửa","en":"Yes, because every round must give 10 heads","loi":{"vi":"Tung 20 lần mà lần nào cũng ra đúng 10 ngửa thì có dễ gặp không?","en":"Is it common to get exactly 10 heads in every 20 tosses?"}}],
          {"vi":"Lượt 1 được 11 : 20 = 0,55, lượt 2 được 8 : 20 = 0,4. Kết quả tung là ngẫu nhiên nên hai lượt lệch nhau là chuyện thường.","en":"Round 1 gives 11 : 20 = 0.55 and round 2 gives 8 : 20 = 0.4. Tosses are random, so two rounds often differ."},
          {"loai":"bang","cot":[{"vi":"Lượt","en":"Round"},{"vi":"Số tung","en":"Tosses"},{"vi":"Ngửa","en":"Heads"}],"hang":[[{"vi":"Lượt 1","en":"Round 1"},"20","11"],[{"vi":"Lượt 2","en":"Round 2"},"20","8"]],"alt":{"vi":"Bảng hai lượt tung đồng xu. Lượt 1: tung 20 lần, ngửa 11 lần. Lượt 2: tung 20 lần, ngửa 8 lần.","en":"Two rounds of coin tosses. Round 1: 20 tosses, 11 heads. Round 2: 20 tosses, 8 heads."}}),
        q("m6-ch-experimental-tt8", "m6-chance", 0,
          {"vi":"Hai nhóm cùng thử một con quay xem có đứng quá 10 giây không. Bảng ghi số lần thử. Muốn có xác suất thực nghiệm đáng tin hơn, nên làm thế nào?","en":"Two groups test whether the same spinning top stays up for more than 10 seconds. The table shows how many tries each made. How do you get a more reliable experimental probability?"},
          {"vi":"Dùng số liệu nhóm 2 (hoặc gộp cả hai) vì thử nhiều lần hơn","en":"Use Group 2's data (or combine both) as it has far more trials"},
          [{"vi":"Dùng riêng nhóm 1 vì 8 lần dễ chia hơn 120 lần","en":"Use Group 1 alone because 8 trials divide more neatly than 120","loi":{"vi":"Nhớ lại khi tung đồng xu 8 lần so với 120 lần: lần nào tỉ số dễ bị lệch ngẫu nhiên mạnh hơn?","en":"Recall tossing a coin 8 times versus 120 times: which fluctuates more randomly?"}},
            {"vi":"Cộng hai xác suất của hai nhóm lại rồi lấy làm xác suất chung","en":"Add both groups' probabilities together as the combined value","loi":{"vi":"Nếu hai nhóm đều đạt 0,6 thì cộng lại thành 1,2 (vượt quá 1); muốn gộp phải cộng số lần rồi chia.","en":"If both groups get 0.6, adding gives 1.2 (over 1); to combine, add counts before dividing."}},
            {"vi":"Chọn nhóm nào có xác suất thực nghiệm ra số lớn hơn","en":"Pick whichever group obtained the larger experimental probability","loi":{"vi":"Độ tin cậy của xác suất thực nghiệm phụ thuộc vào số lần thử hay vào việc số đo lớn hay nhỏ?","en":"Does reliability depend on the number of trials or on getting a larger number?"}}],
          {"vi":"Khi số lần thử ít (8 lần), kết quả ngẫu nhiên dễ lệch mạnh. Thử càng nhiều lần (120 lần hoặc gộp 128 lần) thì xác suất thực nghiệm càng ổn định và đáng tin hơn.","en":"With few trials (8 spins), random results fluctuate widely. More trials (120 spins, or 128 combined) yield a steadier, more reliable experimental probability."},
          {"loai":"bang","cot":[{"vi":"Nhóm","en":"Group"},{"vi":"Số lần thử","en":"Tries"}],"hang":[[{"vi":"Nhóm 1","en":"Group 1"},"8"],[{"vi":"Nhóm 2","en":"Group 2"},"120"]],"alt":{"vi":"Bảng số lần thử. Nhóm 1: 8 lần. Nhóm 2: 120 lần.","en":"Table of tries. Group 1: 8. Group 2: 120."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6UocLuong2Drills };
})(typeof window === 'undefined' ? globalThis : window);
