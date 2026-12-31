/* Bộ luyện Toán 6 tìm chỗ nhầm và đổi một dữ kiện, phần 1: 22 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan6-tim-loi.test.js.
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan6TimLoi1Drills = [
    {
      id: "toan6-tl-tap-hop-tu-nhien", title: {"vi":"Toán 6 · Tìm chỗ nhầm, thử đổi: tập hợp và phép tính với số tự nhiên","en":"Maths 6 · Spot the slip, try a change: sets and operations with natural numbers"}, goal: GOAL,
      levels: [
        lv("m6-st-sets", "Dùng kí hiệu và hai cách viết tập hợp", "Set symbols and two ways to describe a set"),
        lv("m6-st-numbers", "Đọc số La Mã và giá trị các hàng", "Roman numerals and place value"),
        lv("m6-wo-props", "Dùng tính chất phép tính để tính nhanh", "Using properties to calculate quickly"),
        lv("m6-wo-divide", "Hiểu và dùng số dư của phép chia", "Understanding and using remainders")
      ],
      questions: [
        q("m6-st-sets-tt9", "m6-sets", 1,
          {"vi":"Tú viết ba tập hợp theo yêu cầu bằng cách liệt kê phần tử trong bảng. Con đồng ý với nhận xét nào?","en":"Tu listed three sets by their elements in the table. Which comment do you agree with?"},
          {"vi":"Sai dòng 1, vì mỗi phần tử chỉ được liệt kê một lần","en":"Wrong in row 1, because each element is listed only once"},
          [{"vi":"Sai dòng 2, vì số 0 không phải là số chẵn","en":"Wrong in row 2, because 0 is not an even number","loi":{"vi":"Nhận xét này quên rằng 0 chia hết cho 2. Con kiểm tra lại từng tập hợp xem có thừa hay thiếu phần tử nào không.","en":"This forgets 0 is divisible by 2. Check each set for any repeated or missing elements."}},
            {"vi":"Sai dòng 3, vì số 1 không thuộc tập các số lẻ","en":"Wrong in row 3, because 1 is not an odd number","loi":{"vi":"Nhận xét này nhầm định nghĩa số lẻ với số nguyên tố. Con kiểm tra lại quy tắc viết tập hợp ở cả ba dòng.","en":"This confuses odd numbers with primes. Check the set-writing rules across all three rows."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kiểm tra hai quy tắc ở từng dòng: mọi phần tử có đúng điều kiện không và có phần tử nào bị lặp lại không.","en":"Check two rules on every row: does each item fit the condition, and is any item listed twice?"}}],
          {"vi":"Dòng 2 và dòng 3 liệt kê đúng, đủ. Dòng 1 sai vì trong một tập hợp mỗi phần tử chỉ viết một lần; đúng phải là {M; A}.","en":"Rows 2 and 3 are right. Row 1 is wrong because each element of a set is listed only once; it should be {M, A}."},
          {"loai":"bang","cot":[{"vi":"Yêu cầu","en":"Condition"},{"vi":"Tú viết","en":"Tu wrote"}],"hang":[[{"vi":"Chữ từ MAMA","en":"Letters MAMA"},{"vi":"{M; A; M; A}","en":"{M, A, M, A}"}],[{"vi":"Chẵn bé hơn 7","en":"Even under 7"},{"vi":"{0; 2; 4; 6}","en":"{0, 2, 4, 6}"}],[{"vi":"Lẻ bé hơn 6","en":"Odd under 6"},{"vi":"{1; 3; 5}","en":"{1, 3, 5}"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng của Tú: dòng 1 chữ từ MAMA ghi {M; A; M; A}; dòng 2 chẵn bé hơn 7 ghi {0; 2; 4; 6}; dòng 3 lẻ bé hơn 6 ghi {1; 3; 5}.","en":"Two-column, three-row table by Tu: row 1 letters MAMA {M, A, M, A}; row 2 even under 7 {0, 2, 4, 6}; row 3 odd under 6 {1, 3, 5}."}}),
        q("m6-st-sets-tt10", "m6-sets", 3,
          {"vi":"Cho tập hợp A = {2; 4; 6; 8} gồm 4 phần tử. Nếu thêm phần tử 4 vào tập hợp A, số phần tử của A đổi thế nào?","en":"Set A = {2, 4, 6, 8} has 4 elements. If element 4 is added into set A, how does the number of elements change?"},
          {"vi":"Vẫn giữ nguyên 4 phần tử vì 4 đã có trong A","en":"Stays at 4 elements since 4 is already in A"},
          [{"vi":"Tăng lên 5 phần tử vì thêm một số mới","en":"Rises to 5 elements as one more number is added","loi":{"vi":"Cách nghĩ này đếm số 4 hai lần. Con nhớ trong một tập hợp, mỗi phần tử giống nhau chỉ tính mấy lần.","en":"This counts 4 twice. Recall how many times the same element is counted in a set."}},
            {"vi":"Tăng lên 8 phần tử vì cộng thêm 4 vào 4","en":"Rises to 8 elements by adding 4 to 4","loi":{"vi":"Cách tính này cộng giá trị phần tử với số phần tử. Con phân biệt giá trị của số 4 với số lượng phần tử.","en":"This adds the value 4 to the count of elements. Distinguish an element's value from how many elements exist."}},
            {"vi":"Giảm xuống 3 phần tử vì hai số 4 triệt tiêu nhau","en":"Drops to 3 elements as the two 4s cancel out","loi":{"vi":"Cách nghĩ này tưởng lặp phần tử thì phần tử đó bị xoá mất. Con kiểm tra xem 4 có vẫn thuộc tập hợp A không.","en":"This assumes repeating an element removes it. Check whether 4 still belongs to set A."}}],
          {"vi":"Vì 4 đã thuộc tập hợp A và trong tập hợp mỗi phần tử chỉ tính một lần, nên tập hợp A vẫn là {2; 4; 6; 8} với đúng 4 phần tử.","en":"Since 4 is already in A and duplicates are not counted in sets, A remains {2, 4, 6, 8} with 4 elements."}),
        q("m6-st-numbers-tt9", "m6-sets", 0,
          {"vi":"Quân đổi ba số tự nhiên sang chữ số La Mã trong bảng. Con kiểm tra lại, thấy thế nào?","en":"Quan wrote three natural numbers in Roman numerals in the table. Check it again. What do you find?"},
          {"vi":"Sai dòng 2, vì chữ số I không được lặp 4 lần","en":"Wrong in row 2, because the numeral I cannot repeat four times"},
          [{"vi":"Sai dòng 1, vì 14 phải viết là XIIII mới đúng","en":"Wrong in row 1, because 14 must be written XIIII","loi":{"vi":"Nhận xét này quên quy tắc số lần lặp tối đa của chữ số I. Con nhớ cách viết số 4 và số 9 trong hệ La Mã.","en":"This forgets the repeat limit on I. Recall how 4 and 9 are written in Roman numerals."}},
            {"vi":"Sai dòng 3, vì XXVI chỉ có giá trị là 24","en":"Wrong in row 3, because XXVI equals only 24","loi":{"vi":"Nhận xét này cộng nhầm VI thành 4. Con kiểm tra thứ tự của V và I khi cộng hay trừ.","en":"This misreads VI as 4. Check whether I after V means adding or subtracting 1."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kiểm tra ở từng dòng xem giá trị có đúng không và có chữ số La Mã nào lặp quá ba lần liên tiếp không.","en":"Check each row for both value and whether any Roman numeral repeats more than three times in a row."}}],
          {"vi":"Số 14 = XIV và 26 = XXVI đều đúng. Dòng 2 sai vì trong số La Mã, chữ số I chỉ được viết liên tiếp tối đa 3 lần; số 19 phải viết là XIX.","en":"14 = XIV and 26 = XXVI are right. Row 2 is wrong because I can repeat at most three times in a row; 19 is written XIX."},
          {"loai":"bang","cot":[{"vi":"Số","en":"Number"},{"vi":"Số La Mã","en":"Roman"}],"hang":[["14","XIV"],["19","XVIIII"],["26","XXVI"]],"alt":{"vi":"Bảng 2 cột, 3 dòng của Quân: 14 ghi XIV; 19 ghi XVIIII; 26 ghi XXVI.","en":"Two-column, three-row table by Quan: 14 XIV; 19 XVIIII; 26 XXVI."}}),
        q("m6-st-numbers-tt10", "m6-sets", 2,
          {"vi":"Bảng ghi ba số tự nhiên A, B, C. Nếu tăng chữ số hàng trăm của số A thêm 2 (giữ nguyên B và C), thứ tự của A khi xếp tăng dần đổi thế nào?","en":"The table lists three natural numbers A, B, C. If A's hundreds digit rises by 2 (B and C unchanged), how does A's rank from smallest to largest change?"},
          {"vi":"Từ đứng thứ hai lên lớn nhất (đứng thứ ba)","en":"Moves from second up to largest (third)"},
          [{"vi":"Vẫn đứng thứ hai vì chỉ tăng thêm 2 đơn vị","en":"Stays second since it only rises by 2","loi":{"vi":"Cách nghĩ này nhầm tăng chữ số hàng trăm với tăng hàng đơn vị. Con viết hẳn số A mới rồi so với B và C.","en":"This confuses adding 2 in the hundreds place with adding 2 ones. Write the new A and compare with B and C."}},
            {"vi":"Giảm từ đứng thứ hai xuống nhỏ nhất","en":"Drops from second down to smallest","loi":{"vi":"Cách nghĩ này đoán ngược chiều thay đổi khi tăng chữ số. Con so sánh số A mới với B và C.","en":"This reverses the effect of increasing a digit. Compare the new A against B and C."}},
            {"vi":"Bằng đúng số C nên không xếp thứ tự được","en":"Equals C so they cannot be ordered","loi":{"vi":"Cách tính này cộng nhầm chữ số hàng trăm của A. Con cộng 2 vào chữ số 4 ở hàng trăm của A rồi so với C.","en":"This misadds A's hundreds digit. Add 2 to A's hundreds digit 4 and compare with C."}}],
          {"vi":"Ban đầu 12 405, 12 450, 12 540 nên A đứng thứ hai. Tăng hàng trăm của A thêm 2 thành 12 650, lớn hơn C (12 540), nên A lên đứng thứ ba.","en":"At first, 12 405, 12 450, 12 540 puts A second. Raising A's hundreds digit by 2 gives 12 650, larger than C (12 540), moving A to third."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số tự nhiên","en":"Number"}],"hang":[["A","12 450"],["B","12 405"],["C","12 540"]],"alt":{"vi":"Bảng 2 cột, 3 dòng ghi ba số tự nhiên: A là 12 450, B là 12 405, C là 12 540.","en":"Two-column, three-row table of three natural numbers: A is 12 450, B is 12 405, C is 12 540."}}),
        q("m6-wo-props-tt9", "m6-whole-ops", 2,
          {"vi":"Mai tính nhanh tích 25 · 37 · 4 theo ba bước trong hình. Nhận xét nào đúng?","en":"Mai computed 25 · 37 · 4 quickly in three steps shown in the diagram. Which comment is right?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì không được đổi chỗ 37 và 4","en":"Wrong at step 1, because 37 and 4 cannot swap places","loi":{"vi":"Nhận xét này quên tính chất giao hoán và kết hợp của phép nhân. Con kiểm tra lại xem phép nhân có đổi chỗ được không.","en":"This forgets the commutative and associative laws of multiplication. Check whether factors can swap order."}},
            {"vi":"Sai bước 2, vì phải nhân cả 37 với 4 nữa","en":"Wrong at step 2, because 37 must also be multiplied by 4","loi":{"vi":"Nhận xét này nhầm tính chất kết hợp với tính chất phân phối của phép nhân đối với phép cộng.","en":"This confuses the associative law of multiplication with the distributive law over addition."}},
            {"vi":"Sai bước 3, vì 100 · 37 chỉ bằng 370","en":"Wrong at step 3, because 100 · 37 equals only 370","loi":{"vi":"Nhận xét này thiếu một chữ số 0 khi nhân với 100. Con đếm số chữ số 0 của 100 rồi thử lại.","en":"This drops a zero when multiplying by 100. Count the zeros in 100 and check again."}}],
          {"vi":"Cả ba bước đều đúng: dùng tính chất giao hoán và kết hợp nhóm (25 · 4) = 100, rồi nhân với 37 được 3 700.","en":"All three steps are right: grouping (25 · 4) = 100 by commutative and associative properties, then 100 · 37 = 3 700."},
          {"loai":"day","o":[{"vi":"= (25 · 4) · 37","en":"= (25 · 4) · 37"},{"vi":"= 100 · 37","en":"= 100 · 37"},{"vi":"= 3 700","en":"= 3 700"}],"alt":{"vi":"Chuỗi 3 ô của Mai: ô 1 ghi = (25 · 4) · 37; ô 2 ghi = 100 · 37; ô 3 ghi = 3 700.","en":"Three-box sequence by Mai: box 1 = (25 · 4) · 37; box 2 = 100 · 37; box 3 = 3 700."}}),
        q("m6-wo-props-tt10", "m6-whole-ops", 0,
          {"vi":"Biểu thức 16 · 35 + 16 · 65 có giá trị là 1 600. Nếu đổi số 35 thành 45 (giữ nguyên 16 và 65), giá trị biểu thức đổi thế nào?","en":"The expression 16 · 35 + 16 · 65 equals 1 600. If 35 changes to 45 (keeping 16 and 65), how does the value change?"},
          {"vi":"Tăng thêm 160, từ 1 600 lên 1 760","en":"Rises by 160, from 1 600 to 1 760"},
          [{"vi":"Tăng thêm 10, từ 1 600 lên 1 610","en":"Rises by 10, from 1 600 to 1 610","loi":{"vi":"Cách tính này quên rằng phần tăng thêm 10 vẫn được nhân với 16. Con đặt thừa số chung 16 ra ngoài ngoặc.","en":"This forgets the extra 10 is still multiplied by 16. Factor 16 out of both terms."}},
            {"vi":"Tăng thêm 320, từ 1 600 lên 1 920","en":"Rises by 320, from 1 600 to 1 920","loi":{"vi":"Cách tính này tăng thêm 10 cho cả hai số 35 và 65. Con đọc kĩ xem đề chỉ đổi mấy số.","en":"This added 10 to both 35 and 65. Re-read how many numbers actually changed."}},
            {"vi":"Tăng thêm 16, từ 1 600 lên 1 616","en":"Rises by 16, from 1 600 to 1 616","loi":{"vi":"Cách tính này mới tăng 35 thêm 1 thay vì thêm 10. Con tìm xem 45 lớn hơn 35 bao nhiêu.","en":"This only raised 35 by 1 instead of 10. Check how much bigger 45 is than 35."}}],
          {"vi":"Đặt thừa số chung 16: 16 · (45 + 65) = 16 · 110 = 1 760. Vì tổng trong ngoặc tăng thêm 10 nên giá trị tăng thêm 16 · 10 = 160.","en":"Factoring out 16 gives 16 · (45 + 65) = 16 · 110 = 1 760. The bracket grew by 10, so the value rises by 16 · 10 = 160."}),
        q("m6-wo-divide-tt9", "m6-whole-ops", 3,
          {"vi":"Xếp hết 95 quả táo vào các hộp, mỗi hộp đựng tối đa 8 quả (giả sử). Sơn tìm số hộp ít nhất cần dùng như hình. Bài làm này đúng hay sai ở đâu?","en":"Pack all 95 apples into boxes holding up to 8 each (made-up data). Son found the fewest boxes needed in the diagram. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 3, vì 7 quả lẻ cần thêm 1 hộp, thành 12 hộp","en":"Wrong at step 3, because the 7 left over need 1 more box, making 12"},
          [{"vi":"Sai bước 1, vì 95 : 8 được thương 12 dư 1","en":"Wrong at step 1, because 95 : 8 gives 12 remainder 1","loi":{"vi":"Nhận xét này nhân nhầm 8 · 12. Con tính 8 · 11 và 8 · 12 rồi so với 95.","en":"This miscalculates 8 · 12. Compare 8 · 11 and 8 · 12 with 95."}},
            {"vi":"Sai bước 2, vì 7 quả lẻ là đủ đầy thêm một hộp","en":"Wrong at step 2, because the 7 left over fill one more box","loi":{"vi":"Mỗi hộp đựng được mấy quả thì đầy? 7 quả đã đầy hộp chưa?","en":"How many apples fill a box? Do 7 apples fill it?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kiểm tra xem với số hộp ghi ở cuối, cả 95 quả táo đã được xếp hết vào hộp chưa.","en":"Check whether the final number of boxes holds all 95 apples."}}],
          {"vi":"Phép chia 95 : 8 = 11 (dư 7) là đúng: có 11 hộp đầy và còn lẻ 7 quả. Để xếp hết cả 95 quả, phải thêm 1 hộp nữa nên cần ít nhất 12 hộp.","en":"95 : 8 = 11 remainder 7 is right: 11 full boxes with 7 apples left. Packing all 95 apples requires 1 more box, making 12 boxes."},
          {"loai":"day","o":[{"vi":"95 : 8 = 11 (dư 7)","en":"95 : 8 = 11 (rem 7)"},{"vi":"11 hộp đầy, lẻ 7 quả","en":"11 full boxes, 7 left"},{"vi":"Vậy cần ít nhất 11 hộp","en":"So need at least 11 boxes"}],"alt":{"vi":"Chuỗi 3 ô của Sơn: ô 1 ghi 95 : 8 = 11 (dư 7); ô 2 ghi 11 hộp đầy, lẻ 7 quả; ô 3 ghi vậy cần ít nhất 11 hộp.","en":"Three-box sequence by Son: box 1 95 : 8 = 11 (rem 7); box 2 11 full boxes, 7 left; box 3 so need at least 11 boxes."}}),
        q("m6-wo-divide-tt10", "m6-whole-ops", 1,
          {"vi":"Một số tự nhiên chia cho 7 được thương 12 và dư 4. Nếu tăng số bị chia thêm 3 đơn vị rồi vẫn chia cho 7, thương và số dư đổi thế nào?","en":"A natural number divided by 7 gives quotient 12 and remainder 4. If the dividend increases by 3 and is still divided by 7, how do quotient and remainder change?"},
          {"vi":"Thương tăng lên 13 và số dư thành 0","en":"Quotient rises to 13 and remainder becomes 0"},
          [{"vi":"Thương giữ nguyên 12 và số dư tăng lên 7","en":"Quotient stays 12 and remainder rises to 7","loi":{"vi":"Cách nghĩ này để số dư bằng đúng số chia. Con nhớ trong phép chia có dư, số dư phải luôn bé hơn số chia.","en":"This leaves a remainder equal to the divisor. Recall that a remainder must always be less than the divisor."}},
            {"vi":"Thương tăng lên 15 và số dư giữ nguyên 4","en":"Quotient rises to 15 and remainder stays 4","loi":{"vi":"Cách tính này cộng 3 thẳng vào thương thay vì vào số bị chia. Con tìm số bị chia cũ, cộng 3 rồi chia lại.","en":"This adds 3 straight to the quotient instead of the dividend. Find the old dividend, add 3, and divide again."}},
            {"vi":"Thương tăng lên 13 và số dư giảm còn 1","en":"Quotient rises to 13 and remainder drops to 1","loi":{"vi":"Cách tính này cộng nhầm 4 + 3. Con kiểm tra xem 4 + 3 chia cho 7 có dư không.","en":"This misadds 4 + 3. Check whether 4 + 3 leaves any remainder when divided by 7."}}],
          {"vi":"Số ban đầu là 7 · 12 + 4 = 88. Tăng thêm 3 được 91; vì 4 + 3 = 7 vừa đủ thêm 1 lần 7 nên 91 : 7 = 13 (dư 0).","en":"The starting number is 7 · 12 + 4 = 88. Adding 3 gives 91; since 4 + 3 = 7 makes one more 7, 91 : 7 = 13 remainder 0."})
      ]
    },
    {
      id: "toan6-tl-luy-thua-chia-het", title: {"vi":"Toán 6 · Tìm chỗ nhầm, thử đổi: luỹ thừa và tính chia hết","en":"Maths 6 · Spot the slip, try a change: powers and divisibility"}, goal: GOAL,
      levels: [
        lv("m6-pw-def", "Phân biệt cơ số và số mũ", "Telling the base from the exponent"),
        lv("m6-pw-rules", "Tính với luỹ thừa đúng thứ tự", "Working with powers in the right order"),
        lv("m6-pw-apply", "Dùng luỹ thừa cho số lớn và việc lặp lại", "Powers for large numbers and repeated steps"),
        lv("m6-dv-rules", "Dùng dấu hiệu chia hết cho 2, 3, 5, 9", "Divisibility tests for 2, 3, 5 and 9"),
        lv("m6-dv-prop", "Xét tính chia hết của một tổng, một tích", "Divisibility of sums and products"),
        lv("m6-dv-apply", "Dùng chia hết để xếp hàng, đóng gói", "Divisibility in rows and packing")
      ],
      questions: [
        q("m6-pw-def-tt9", "m6-powers", 1,
          {"vi":"Hải tính giá trị biểu thức 3⁴ − 2³ theo ba bước trong hình. Nhận xét nào đúng?","en":"Hai evaluated 3⁴ − 2³ in three steps shown in the diagram. Which comment is right?"},
          {"vi":"Sai bước 1, vì 3⁴ là tích của bốn thừa số 3","en":"Wrong at step 1, because 3⁴ is a product of four 3s"},
          [{"vi":"Sai bước 2, vì 2³ phải tính bằng 2 · 3 = 6","en":"Wrong at step 2, because 2³ should equal 2 · 3 = 6","loi":{"vi":"Nhận xét này nhầm luỹ thừa với phép nhân cơ số và số mũ. Con viết lại ý nghĩa của aⁿ rồi kiểm tra từng bước.","en":"This confuses powers with multiplying base by exponent. Recall what aⁿ means and check each step."}},
            {"vi":"Sai bước 3, vì hiệu phải là (3 − 2)¹ = 1","en":"Wrong at step 3, because the difference should be (3 − 2)¹ = 1","loi":{"vi":"Có quy tắc trừ hai luỹ thừa bằng cách trừ cơ số và trừ số mũ không? Con thử với 2² − 1¹.","en":"Is there a rule that subtracts powers by subtracting bases and exponents? Try it on 2² − 1¹."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con viết từng luỹ thừa thành tích các thừa số giống nhau rồi tự tính lại từng bước trong hình.","en":"Write each power out as repeated multiplication and recheck every step in the diagram."}}],
          {"vi":"Bước 1 sai vì 3⁴ = 3 · 3 · 3 · 3 = 81, không phải 3 · 4 = 12. Khi tính đúng ta được 81 − 8 = 73.","en":"Step 1 is wrong because 3⁴ = 3 · 3 · 3 · 3 = 81, not 3 · 4 = 12. The true value is 81 − 8 = 73."},
          {"loai":"day","o":[{"vi":"3⁴ = 3 · 4 = 12","en":"3⁴ = 3 · 4 = 12"},{"vi":"2³ = 2·2·2 = 8","en":"2³ = 2·2·2 = 8"},{"vi":"12 − 8 = 4","en":"12 − 8 = 4"}],"alt":{"vi":"Chuỗi 3 ô của Hải: ô 1 ghi 3⁴ = 3 · 4 = 12; ô 2 ghi 2³ = 2·2·2 = 8; ô 3 ghi 12 − 8 = 4.","en":"Three-box sequence of Hai's work: box 1 shows 3⁴ = 3 · 4 = 12; box 2 shows 2³ = 2 · 2 · 2 = 8; box 3 shows 12 − 8 = 4."}}),
        q("m6-pw-def-tt10", "m6-powers", 3,
          {"vi":"Biết luỹ thừa 3³ có giá trị bằng 27. Nếu giữ nguyên cơ số 3 và tăng số mũ thêm 1, giá trị luỹ thừa mới đổi thế nào?","en":"The power 3³ equals 27. If you keep base 3 and increase the exponent by 1, how does the value change?"},
          {"vi":"Gấp 3 lần, tăng từ 27 lên 81","en":"Triples, rising from 27 to 81"},
          [{"vi":"Tăng thêm 3 đơn vị, từ 27 lên 30","en":"Increases by 3, from 27 to 30","loi":{"vi":"Cách tính này cộng thêm cơ số thay vì nhân thêm một thừa số. Con viết luỹ thừa mới thành tích các số 3.","en":"This adds the base instead of multiplying by another factor. Write the new power as a product of 3s."}},
            {"vi":"Tăng thêm 1 đơn vị, từ 27 lên 28","en":"Increases by 1, from 27 to 28","loi":{"vi":"Cách tính này cộng thêm 1 trực tiếp vào giá trị cũ. Con nhớ tăng số mũ thêm 1 nghĩa là thêm một thừa số gì.","en":"This adds 1 straight to the old value. Recall what increasing an exponent by 1 adds to the product."}},
            {"vi":"Gấp 4 lần, tăng từ 27 lên 108","en":"Quadruples, rising from 27 to 108","loi":{"vi":"Cách tính này nhân giá trị cũ với số mũ mới thay vì cơ số. Con viết rõ số thừa số 3 ở luỹ thừa mới.","en":"This multiplies by the new exponent instead of the base. Write out the factors of 3 in the new power."}}],
          {"vi":"Tăng số mũ thêm 1 được 3⁴ = 3³ · 3 = 27 · 3 = 81. Vậy giá trị mới gấp 3 lần giá trị cũ.","en":"Increasing the exponent by 1 gives 3⁴ = 3³ · 3 = 27 · 3 = 81, which is 3 times the old value."}),
        q("m6-pw-rules-tt9", "m6-powers", 0,
          {"vi":"Linh tính giá trị biểu thức 60 − 3 · 2⁴ theo ba bước trong hình. Bài làm này đúng hay sai ở đâu?","en":"Linh evaluated 60 − 3 · 2⁴ in three steps shown in the diagram. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì phải nhân trước khi trừ","en":"Wrong at step 2, because multiplication comes before subtraction"},
          [{"vi":"Sai bước 1, vì 2⁴ phải bằng 2 · 4 = 8","en":"Wrong at step 1, because 2⁴ should equal 2 · 4 = 8","loi":{"vi":"Nhận xét này nhầm luỹ thừa với phép nhân thường. Con tự nhân bốn thừa số 2 rồi kiểm tra lại toàn bộ bài.","en":"This confuses powers with ordinary multiplication. Multiply four 2s and review the whole solution."}},
            {"vi":"Sai bước 3, vì 57 · 16 không bằng 912","en":"Wrong at step 3, because 57 · 16 does not equal 912","loi":{"vi":"Nhận xét này đoán sai kết quả phép nhân. Con đặt tính kiểm tra phép nhân đó rồi rà lại thứ tự phép tính.","en":"This misjudges the product. Check the multiplication and review the order of operations."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con nhắc lại thứ tự thực hiện phép tính khi có luỹ thừa, nhân và trừ rồi tự rà từng ô trong hình.","en":"Recall the order of operations for powers, multiplication, and subtraction, then check each box."}}],
          {"vi":"Bước 1 tính 2⁴ = 16 là đúng. Bước 2 sai vì làm phép trừ 60 − 3 trước phép nhân; đúng phải tính 3 · 16 = 48 rồi lấy 60 − 48 = 12.","en":"Step 1 (2⁴ = 16) is right. Step 2 is wrong for subtracting 60 − 3 before multiplying; you must find 3 · 16 = 48, then 60 − 48 = 12."},
          {"loai":"day","o":[{"vi":"Tính 2⁴ = 16","en":"Find 2⁴ = 16"},{"vi":"Tính 60 − 3 = 57","en":"Find 60 − 3 = 57"},{"vi":"Tính 57 · 16 = 912","en":"Find 57 · 16 = 912"}],"alt":{"vi":"Chuỗi 3 ô bài làm của Linh: ô 1 tính 2⁴ = 16; ô 2 tính 60 − 3 = 57; ô 3 tính 57 · 16 = 912.","en":"Three-box sequence of Linh's work: box 1 find 2⁴ = 16; box 2 find 60 − 3 = 57; box 3 find 57 · 16 = 912."}}),
        q("m6-pw-rules-tt10", "m6-powers", 2,
          {"vi":"Phép nhân 5⁴ · 5³ cho kết quả gọn là 5⁷. Nếu đổi phép nhân thành phép chia 5⁴ : 5³ (giữ nguyên hai luỹ thừa), số mũ của kết quả đổi thế nào?","en":"The product 5⁴ · 5³ simplifies to 5⁷. If multiplication changes to division 5⁴ : 5³ (keeping both powers), how does the result's exponent change?"},
          {"vi":"Giảm từ 7 xuống 1, giữ nguyên cơ số 5","en":"Drops from 7 to 1, keeping base 5"},
          [{"vi":"Giảm từ 7 xuống 1, còn cơ số đổi thành 1","en":"Drops from 7 to 1, while base becomes 1","loi":{"vi":"Cách tính này lấy hai cơ số chia nhau. Con thử viết 5⁴ : 5³ bằng các thừa số 5 rồi rút gọn.","en":"This divides the two bases by each other. Write 5⁴ : 5³ using factors of 5 and simplify."}},
            {"vi":"Giữ nguyên số mũ 7 vì hai luỹ thừa không đổi","en":"Exponent stays 7 since both powers are unchanged","loi":{"vi":"Cách nghĩ này bỏ qua việc phép tính đã đổi từ nhân sang chia. Con so sánh quy tắc nhân và chia hai luỹ thừa.","en":"This overlooks the switch from multiplication to division. Compare the rules for multiplying and dividing powers."}},
            {"vi":"Tăng từ 7 lên 12 vì nhân hai số mũ","en":"Rises from 7 to 12 by multiplying exponents","loi":{"vi":"Cách tính này dùng nhầm quy tắc cho phép chia hai luỹ thừa cùng cơ số. Con thử với ví dụ nhỏ hơn như 2⁴ : 2³.","en":"This uses the wrong rule for dividing powers. Test with a smaller case such as 2⁴ : 2³."}}],
          {"vi":"Khi chia hai luỹ thừa cùng cơ số khác 0, ta giữ nguyên cơ số và trừ hai số mũ: 5⁴ : 5³ = 5⁴⁻¹ = 5¹. Vậy số mũ giảm từ 7 xuống 1.","en":"When dividing powers with the same non-zero base, keep the base and subtract exponents: 5⁴ : 5³ = 5¹. The exponent drops from 7 to 1."}),
        q("m6-pw-apply-tt9", "m6-powers", 2,
          {"vi":"Một thành phố có khoảng 600 000 người, chia đều thành 10² khu (giả sử). Bình tính số người mỗi khu như hình. Con đồng ý với nhận xét nào?","en":"A city has about 600 000 people split evenly into 10² areas (made-up data). Binh found the number of people in each area as shown. Which comment do you agree with?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì 600 000 phải viết là 6 · 10⁶","en":"Wrong at step 1, because 600 000 should be 6 · 10⁶","loi":{"vi":"Nhận xét này đếm thừa một chữ số 0. Con đếm kĩ số chữ số 0 sau chữ số 6 trong 600 000.","en":"This miscounts the zeros. Count carefully how many zeros follow 6 in 600 000."}},
            {"vi":"Sai bước 2, vì chia luỹ thừa phải cộng số mũ","en":"Wrong at step 2, because the exponents should be added when dividing","loi":{"vi":"Nhận xét này nhầm quy tắc chia với quy tắc nhân hai luỹ thừa. Con kiểm tra lại bằng cách chia số nhỏ như 10³ : 10².","en":"This mixes up dividing and multiplying powers. Test with a small case like 10³ : 10²."}},
            {"vi":"Sai bước 3, vì 6 · 10³ chỉ bằng 600 người","en":"Wrong at step 3, because 6 · 10³ equals only 600","loi":{"vi":"Nhận xét này thiếu một chữ số 0 ở kết quả. Con viết 10³ thành số tự nhiên rồi nhân với 6.","en":"This drops a zero in the result. Write 10³ as a whole number and multiply by 6."}}],
          {"vi":"Cả ba bước của Bình đều đúng: 600 000 = 6 · 10⁵; chia cho 10² được 6 · 10³ = 6 000 người mỗi khu.","en":"All three steps are right: 600 000 = 6 · 10⁵; dividing by 10² gives 6 · 10³ = 6 000 people in each area."},
          {"loai":"day","o":[{"vi":"600 000 = 6 · 10⁵","en":"600 000 = 6 · 10⁵"},{"vi":"(6·10⁵) : 10² = 6·10³","en":"(6·10⁵) : 10² = 6·10³"},{"vi":"6 · 10³ = 6 000 người","en":"6 · 10³ = 6 000 people"}],"alt":{"vi":"Chuỗi 3 ô của Bình: ô 1 ghi 600 000 = 6 · 10⁵; ô 2 ghi (6·10⁵) : 10² = 6·10³; ô 3 ghi 6 · 10³ = 6 000 người.","en":"Three-box sequence of Binh's work: box 1 shows 600 000 = 6 · 10⁵; box 2 shows (6 · 10⁵) : 10² = 6 · 10³; box 3 shows 6 · 10³ = 6 000 people."}}),
        q("m6-pw-apply-tt10", "m6-powers", 0,
          {"vi":"Biểu đồ ghi số chai nước của ba xưởng, đơn vị là 10³ chai (giả sử). Nếu đơn vị đổi thành 10⁴ chai và chiều cao cột giữ nguyên, số chai ở Xưởng 2 đổi thế nào?","en":"The chart shows bottles made by three plants in units of 10³ bottles (made-up data). If the unit changes to 10⁴ bottles with the same bar heights, how does Plant 2 change?"},
          {"vi":"Gấp 10 lần, tăng từ 8 000 lên 80 000 chai","en":"Ten times larger, from 8 000 to 80 000 bottles"},
          [{"vi":"Tăng thêm 1 000 chai, từ 8 000 lên 9 000 chai","en":"Rises by 1 000, from 8 000 to 9 000 bottles","loi":{"vi":"Cách tính này cộng thêm đơn vị cũ thay vì nhân với 10⁴. Con viết rõ giá trị của 10³ và 10⁴ rồi so sánh.","en":"This adds the old unit instead of using 10⁴. Write out 10³ and 10⁴ as whole numbers and compare."}},
            {"vi":"Giữ nguyên 8 000 chai vì cột Xưởng 2 vẫn cao 8","en":"Stays at 8 000 since Plant 2 still shows 8","loi":{"vi":"Cách nghĩ này chỉ nhìn số trên cột mà quên đơn vị đi kèm đã đổi. Con kiểm tra giá trị mới của một đơn vị.","en":"This looks only at the bar number and ignores the new unit. Check what one unit now stands for."}},
            {"vi":"Gấp 100 lần, tăng từ 8 000 lên 800 000 chai","en":"100 times larger, from 8 000 to 800 000 bottles","loi":{"vi":"Cách tính này tăng số mũ thêm 2 thay vì thêm 1. Con so sánh số chữ số 0 của 10³ và 10⁴.","en":"This raised the exponent by 2 instead of 1. Compare how many zeros 10³ and 10⁴ have."}}],
          {"vi":"Cột Xưởng 2 chỉ số 8. Với đơn vị 10³ là 8 000 chai; đổi sang 10⁴ thành 8 · 10⁴ = 80 000 chai, gấp 10 lần trước đó.","en":"Plant 2 is at 8. At 10³ it is 8 000 bottles; at 10⁴ it becomes 8 · 10⁴ = 80 000 bottles, 10 times as many."},
          {"loai":"cot","donVi":{"vi":"10³ chai","en":"10³ bottles"},"vach":2,"cot":[{"nhan":{"vi":"Xưởng 1","en":"Plant 1"},"so":6},{"nhan":{"vi":"Xưởng 2","en":"Plant 2"},"so":8},{"nhan":{"vi":"Xưởng 3","en":"Plant 3"},"so":4}],"alt":{"vi":"Biểu đồ cột đơn vị 10³ chai, mỗi vạch 2: Xưởng 1 là 6, Xưởng 2 là 8, Xưởng 3 là 4.","en":"Bar chart in 10³ bottles, scale 2: Plant 1 is 6, Plant 2 is 8, Plant 3 is 4."}}),
        q("m6-dv-rules-tt9", "m6-divisibility", 3,
          {"vi":"Nga kiểm tra xem ba số tự nhiên trong bảng có chia hết cho 9 không. Nhận xét nào đúng?","en":"Nga checked whether three natural numbers in the table are divisible by 9. Which comment is right?"},
          {"vi":"Sai dòng 3, vì tổng các chữ số là 12","en":"Wrong in row 3, because its digit sum is 12"},
          [{"vi":"Sai dòng 1, vì số 2 304 tận cùng là 4 không phải 9","en":"Wrong in row 1, because 2 304 ends in 4, not 9","loi":{"vi":"Nhận xét này dùng nhầm dấu hiệu chỉ nhìn chữ số cuối. Con nhớ lại dấu hiệu chia hết cho 9 dựa vào điều gì.","en":"This checks only the last digit. Recall what the divisibility rule for 9 actually uses."}},
            {"vi":"Sai dòng 2, vì 5 112 là số chẵn, không chia hết cho 9","en":"Wrong in row 2, because 5 112 is even, so not divisible by 9","loi":{"vi":"Nhận xét này tưởng số chẵn không thể chia hết cho 9. Con thử cộng các chữ số của từng số trong bảng.","en":"This assumes even numbers cannot be divisible by 9. Add the digits of each number in the table to check."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con tính tổng các chữ số của từng số trong bảng rồi kiểm tra xem tổng đó có chia hết cho 9 hay chỉ cho 3.","en":"Find the digit sum of each number in the table and check whether it is divisible by 9 or only by 3."}}],
          {"vi":"Tổng chữ số của 2 304 và 5 112 đều là 9 nên chia hết cho 9. Còn 3 405 có tổng chữ số 12, chỉ chia hết cho 3, không chia hết cho 9.","en":"The digit sums of 2 304 and 5 112 are both 9, so are both divisible by 9. For 3 405, 3 + 4 + 0 + 5 = 12, divisible by 3 but not 9."},
          {"loai":"bang","cot":[{"vi":"Số","en":"Number"},{"vi":"Nga ghi","en":"Nga wrote"}],"hang":[["2 304",{"vi":"Chia hết","en":"Divisible"}],["5 112",{"vi":"Chia hết","en":"Divisible"}],["3 405",{"vi":"Chia hết","en":"Divisible"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng của Nga: dòng 1 số 2 304 ghi chia hết 9; dòng 2 số 5 112 ghi chia hết 9; dòng 3 số 3 405 ghi chia hết 9.","en":"Two-column, three-row table by Nga: row 1 2 304 divisible by 9; row 2 5 112 divisible by 9; row 3 3 405 divisible by 9."}}),
        q("m6-dv-rules-tt10", "m6-divisibility", 1,
          {"vi":"Số 4 725 chia hết cho cả 5 và 9. Nếu đổi chữ số tận cùng 5 thành 0 (được 4 720), tính chia hết cho 5 và 9 đổi thế nào?","en":"4 725 is divisible by both 5 and 9. If its last digit 5 changes to 0 (making 4 720), how does divisibility by 5 and 9 change?"},
          {"vi":"Vẫn chia hết cho 5, không còn chia hết cho 9","en":"Still divisible by 5, no longer divisible by 9"},
          [{"vi":"Vẫn chia hết cho cả 5 lẫn 9 như cũ","en":"Still divisible by both 5 and 9 as before","loi":{"vi":"Cách nghĩ này quên rằng đổi một chữ số sẽ làm đổi tổng các chữ số. Con tính tổng chữ số của 4 720.","en":"This forgets changing a digit alters the digit sum. Add the digits of 4 720 to check."}},
            {"vi":"Không chia hết cho 5 nữa nhưng vẫn chia hết cho 9","en":"No longer divisible by 5 but still divisible by 9","loi":{"vi":"Cách nghĩ này đảo ngược cả hai dấu hiệu. Con kiểm tra chữ số tận cùng và tổng các chữ số của 4 720.","en":"This reverses both rules. Check the last digit and the digit sum of 4 720."}},
            {"vi":"Không chia hết cho cả 5 lẫn 9","en":"Divisible by neither 5 nor 9","loi":{"vi":"Cách nghĩ này quên rằng số tận cùng là 0 cũng chia hết cho 5. Con kiểm tra dấu hiệu chia hết cho 5.","en":"This forgets numbers ending in 0 are divisible by 5. Recall the divisibility rule for 5."}}],
          {"vi":"Số 4 720 có chữ số tận cùng là 0 nên vẫn chia hết cho 5. Tổng các chữ số là 4 + 7 + 2 + 0 = 13, không chia hết cho 9.","en":"4 720 ends in 0 so it still divisible by 5. Its digit sum is 4 + 7 + 2 + 0 = 13, which is not divisible by 9."}),
        q("m6-dv-prop-tt9", "m6-divisibility", 1,
          {"vi":"Không tính tổng, Phong xét xem 24 + 42 + 15 có chia hết cho 6 không như hình. Bài làm này đúng hay sai ở đâu?","en":"Without adding, Phong checked if 24 + 42 + 15 is divisible by 6 in the diagram. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì 15 chia cho 6 còn dư 3","en":"Wrong at step 2, because 15 divided by 6 leaves remainder 3"},
          [{"vi":"Sai bước 1, vì 42 không chia hết cho 6","en":"Wrong at step 1, because 42 is not divisible by 6","loi":{"vi":"6 nhân mấy thì được 42?","en":"What times 6 makes 42?"}},
            {"vi":"Sai bước 3, vì phải cộng ra kết quả rồi mới xét được","en":"Wrong at step 3, because you must work out the sum first","loi":{"vi":"Nhận xét này quên tính chất chia hết của tổng giúp xét nhanh không cần cộng. Con rà lại từng ô từ đầu.","en":"This forgets the sum property works without adding. Check each box from the start."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con thử chia riêng từng số hạng trong đề cho 6 rồi đối chiếu với nhận xét ở từng bước.","en":"Divide each term in the sum by 6 on its own and compare with every step."}}],
          {"vi":"Bước 2 sai vì 15 chia 6 dư 3. Hai số hạng kia chia hết cho 6, chỉ một số hạng không chia hết, nên tổng không chia hết cho 6.","en":"Step 2 is wrong: 15 divided by 6 leaves 3. The other two terms are divisible by 6 and only one is not, so the sum is not divisible by 6."},
          {"loai":"day","o":[{"vi":"24 và 42 chia hết cho 6","en":"24 and 42 are divisible by 6"},{"vi":"15 cũng chia hết cho 6","en":"15 is also divisible by 6"},{"vi":"Nên tổng chia hết cho 6","en":"So the sum is divisible by 6"}],"alt":{"vi":"Dãy 3 ô: 24 và 42 chia hết cho 6, 15 cũng chia hết cho 6, Nên tổng chia hết cho 6.","en":"3-step strip: 24 and 42 are divisible by 6, 15 is also divisible by 6, So the sum is divisible by 6."}}),
        q("m6-dv-prop-tt10", "m6-divisibility", 3,
          {"vi":"Tổng 32 + 40 chia hết cho 8. Nếu giữ nguyên 32 và bớt 40 đi 4 đơn vị (còn 36), tính chia hết cho 8 của tổng đổi thế nào?","en":"The sum 32 + 40 is divisible by 8. If 32 stays the same and 40 drops by 4 (to 36), how does divisibility by 8 change?"},
          {"vi":"Không còn chia hết cho 8 vì 36 không chia hết 8","en":"No longer divisible by 8 since 36 is not divisible by 8"},
          [{"vi":"Vẫn chia hết cho 8 vì số hạng 32 vẫn chia hết 8","en":"Still divisible by 8 since 32 is still divisible by 8","loi":{"vi":"Cách nghĩ này tưởng chỉ cần một số hạng chia hết cho 8 là đủ. Con kiểm tra số dư của tổng mới khi chia cho 8.","en":"This assumes one term dividing by 8 is enough. Check the remainder of the new sum divided by 8."}},
            {"vi":"Vẫn chia hết cho 8 vì cả 32 lẫn 36 đều chia hết 4","en":"Still divisible by 8 since 32 and 36 are both divisible by 4","loi":{"vi":"Cách nghĩ này nhầm chia hết cho 4 với chia hết cho 8. Con thử kiểm tra số 36 chia cho 8 xem có hết không.","en":"This confuses dividing by 4 with dividing by 8. Check whether 36 is divisible by 8."}},
            {"vi":"Không còn chia hết cho 8 vì 32 không chia hết cho 8","en":"No longer divisible by 8, as 32 is not divisible by 8","loi":{"vi":"Con thử chia 32 cho 8 xem có dư không.","en":"Try dividing 32 by 8. Is there a remainder?"}}],
          {"vi":"Ta có 32 chia hết cho 8, còn 36 chia 8 dư 4 nên không chia hết cho 8. Theo tính chất chia hết của một tổng, 32 + 36 = 68 không chia hết cho 8.","en":"32 divides by 8, while 36 leaves remainder 4 when divided by 8. By the sum property, 32 + 36 = 68 is not divisible by 8."}),
        q("m6-dv-apply-tt9", "m6-divisibility", 0,
          {"vi":"Thư viện xếp sách của ba lớp vào thùng, mỗi thùng 9 cuốn (giả sử). An lập bảng xem lớp nào xếp vừa hết. Con đồng ý với nhận xét nào?","en":"A library packs three classes’ books into boxes of 9 (made-up data). An made a table of which ones fit exactly. Which comment do you agree with?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì 216 tận cùng là 6 nên không chia hết 9","en":"Wrong in row 1, because 216 ends in 6, not 9","loi":{"vi":"Nhận xét này nhìn chữ số cuối thay vì tính tổng chữ số. Con cộng các chữ số của 216 để tự kiểm tra.","en":"This checks the last digit instead of the digit sum. Add the digits of 216 to check."}},
            {"vi":"Sai dòng 2, vì 234 có chữ số 4 nên chia 9 dư 4","en":"Wrong in row 2, because 234 ends in 4, so the remainder is 4","loi":{"vi":"Nhận xét này nhầm chữ số hàng đơn vị với số dư. Con tính tổng các chữ số của 234 rồi chia cho 9.","en":"This mistakes the ones digit for the remainder. Add the digits of 234 and check divisibility by 9."}},
            {"vi":"Sai dòng 3, vì 245 chia hết cho 5 nên cũng xếp vừa","en":"Wrong in row 3, because 245 is divisible by 5, so it fits too","loi":{"vi":"Nhận xét này nhầm dấu hiệu chia hết cho 5 với cho 9. Con cộng các chữ số của 245 để kiểm tra.","en":"This confuses divisibility by 5 with divisibility by 9. Add the digits of 245 to check."}}],
          {"vi":"Cả ba dòng đều đúng: 216 (tổng chữ số 9) và 234 (tổng 9) chia hết cho 9 nên xếp vừa hết; 245 (tổng 11) không chia hết cho 9 nên còn dư.","en":"All three rows are right: 216 (sum 9) and 234 (sum 9) divide by 9 evenly; 245 (sum 11) does not, leaving books over."},
          {"loai":"bang","cot":[{"vi":"Số sách","en":"Books"},{"vi":"Xếp thùng 9","en":"Boxes of 9"}],"hang":[[{"vi":"6A: 216","en":"6A: 216"},{"vi":"Vừa hết","en":"Fits evenly"}],[{"vi":"6B: 234","en":"6B: 234"},{"vi":"Vừa hết","en":"Fits evenly"}],[{"vi":"6C: 245","en":"6C: 245"},{"vi":"Còn dư","en":"Has leftover"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng xếp thùng 9 cuốn của An: 6A có 216 cuốn ghi vừa hết; 6B có 234 cuốn ghi vừa hết; 6C có 245 cuốn ghi còn dư.","en":"Two-column, three-row table by An for boxes of 9: 6A 216 fits evenly; 6B 234 fits evenly; 6C 245 has leftover."}}),
        q("m6-dv-apply-tt10", "m6-divisibility", 2,
          {"vi":"Một đội có 45 học sinh nên chia đều được thành nhóm 3 bạn hoặc nhóm 5 bạn. Nếu thêm 3 bạn mới tham gia (thành 48 bạn), việc chia nhóm đổi thế nào?","en":"A team of 45 students splits evenly into groups of 3 or groups of 5. If 3 more join (making 48), how does grouping change?"},
          {"vi":"Vẫn chia đều nhóm 3, không còn chia đều nhóm 5","en":"Still splits into 3s, no longer into 5s"},
          [{"vi":"Vẫn chia đều được cả nhóm 3 lẫn nhóm 5","en":"Still splits evenly into both 3s and 5s","loi":{"vi":"Cách nghĩ này quên kiểm tra chữ số tận cùng của số bạn mới. Con xét xem 48 có chia hết cho 5 không.","en":"This forgets to check the last digit of the new total. Check whether 48 is divisible by 5."}},
            {"vi":"Không còn chia đều được cả nhóm 3 lẫn nhóm 5","en":"No longer splits evenly into 3s or 5s","loi":{"vi":"Cách nghĩ này quên cộng thêm 3 vào một số vốn chia hết cho 3. Con tính tổng các chữ số của 48.","en":"This forgets adding 3 to a multiple of 3 keeps it divisible by 3. Check the digit sum of 48."}},
            {"vi":"Không chia đều nhóm 3 nhưng vẫn chia đều nhóm 5","en":"No longer splits into 3s, still into 5s","loi":{"vi":"Cách nghĩ này đảo ngược kết quả hai phép chia. Con kiểm tra dấu hiệu chia hết cho 3 và 5 của 48.","en":"This swaps the two results. Check the rules for 3 and 5 on 48."}}],
          {"vi":"Số 48 có tổng chữ số 4 + 8 = 12 chia hết cho 3 nên vẫn chia đều nhóm 3 bạn (16 nhóm), nhưng tận cùng là 8 nên không chia hết cho 5.","en":"48 has digit sum 4 + 8 = 12 so it still splits into groups of 3 (16 groups), but it ends in 8 so it is no longer divisible by 5."})
      ]
    },
    {
      id: "toan6-tl-nguyen-to-uoc-boi", title: {"vi":"Toán 6 · Tìm chỗ nhầm, thử đổi: số nguyên tố, ước chung và bội chung","en":"Maths 6 · Spot the slip, try a change: primes, common divisors and common multiples"}, goal: GOAL,
      levels: [
        lv("m6-pr-def", "Nhận ra số nguyên tố và hợp số", "Recognising prime and composite numbers"),
        lv("m6-pr-factor", "Phân tích ra thừa số nguyên tố", "Prime factorisation"),
        lv("m6-pr-apply", "Dùng số nguyên tố vào xếp hình, mật mã", "Primes in rectangles and codes"),
        lv("m6-gl-gcd", "Tìm ước chung và ƯCLN", "Common divisors and the GCD"),
        lv("m6-gl-lcm", "Tìm bội chung và BCNN", "Common multiples and the LCM"),
        lv("m6-gl-apply", "Chọn ƯCLN hay BCNN cho bài toán thật", "Choosing the GCD or the LCM")
      ],
      questions: [
        q("m6-pr-def-tt9", "m6-primes", 2,
          {"vi":"Tâm phân loại ba số tự nhiên thành số nguyên tố và hợp số trong bảng. Con kiểm tra lại, thấy thế nào?","en":"Tam sorted three natural numbers into prime and composite in the table. Check it again. What do you find?"},
          {"vi":"Sai dòng 2, vì 51 chia hết cho 3 nên là hợp số","en":"Wrong in row 2, because 51 is divisible by 3, so it is composite"},
          [{"vi":"Sai dòng 1, vì 23 có chữ số 2 nên chia hết cho 2","en":"Wrong in row 1, because 23 has the digit 2, so it is divisible by 2","loi":{"vi":"Nhận xét này nhầm chữ số hàng chục với chữ số tận cùng. Con kiểm tra các ước của từng số trong bảng.","en":"This confuses the tens digit with the ones digit. Check the divisors of each number in the table."}},
            {"vi":"Sai dòng 3, vì 49 là số lẻ nên phải là số nguyên tố","en":"Wrong in row 3, because 49 is odd, so it must be prime","loi":{"vi":"Nhận xét này tưởng mọi số lẻ đều là số nguyên tố. Con nhớ bảng nhân 7 rồi kiểm tra lại cả ba dòng.","en":"This assumes every odd number is prime. Recall the 7 times table and check all three rows."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con dùng dấu hiệu chia hết cho 2, 3, 5 và thử chia cho 7 để tự kiểm tra từng số trong bảng.","en":"Use the rules for 2, 3, 5 and test dividing by 7 on each number in the table."}}],
          {"vi":"Số 23 nguyên tố và 49 = 7 · 7 là hợp số đều đúng. Số 51 có tổng chữ số 6 nên chia hết cho 3 (51 = 3 · 17), là hợp số.","en":"23 is prime and 49 = 7 · 7 is composite. However, 51 has digit sum 6, so 51 = 3 · 17 is composite."},
          {"loai":"bang","cot":[{"vi":"Số","en":"Number"},{"vi":"Tâm xếp","en":"Tam wrote"}],"hang":[["23",{"vi":"Nguyên tố","en":"Prime"}],["51",{"vi":"Nguyên tố","en":"Prime"}],["49",{"vi":"Hợp số","en":"Composite"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng của Tâm: 23 ghi nguyên tố; 51 ghi nguyên tố; 49 ghi hợp số.","en":"Two-column, three-row table by Tam: 23 prime; 51 prime; 49 composite."}}),
        q("m6-pr-def-tt10", "m6-primes", 0,
          {"vi":"Số 19 là số nguyên tố. Nếu viết thêm chữ số 0 vào bên phải để thành số 190, loại số đó đổi thế nào?","en":"19 is a prime number. If you write a digit 0 on its right to make 190, how does its type change?"},
          {"vi":"Từ số nguyên tố thành hợp số","en":"Changes from prime to composite"},
          [{"vi":"Vẫn là số nguyên tố vì 19 là số nguyên tố","en":"Stays prime because 19 is a prime number","loi":{"vi":"Cách nghĩ này bỏ qua chữ số 0 vừa thêm vào cuối. Con dùng dấu hiệu chia hết cho 2 và 5 để xét 190.","en":"This ignores the 0 added at the end. Test 190 with the divisibility rules for 2 and 5."}},
            {"vi":"Không phải số nguyên tố cũng không phải hợp số","en":"Neither a prime number nor a composite number","loi":{"vi":"Cách nghĩ này nhầm 190 với số 0 hoặc số 1. Con kiểm tra xem 190 lớn hơn 1 và có mấy ước.","en":"This confuses 190 with 0 or 1. Check whether 190 is greater than 1 and has more than two divisors."}},
            {"vi":"Thành hợp số nhưng chỉ có thêm đúng một ước là 10","en":"Becomes composite with only one new divisor, 10","loi":{"vi":"Cách nghĩ này bỏ sót các ước nhỏ hơn 10. Con kiểm tra xem 190 còn chia hết cho 2 và 5 nữa không.","en":"This misses divisors smaller than 10. Check if 190 is also divisible by 2 and 5."}}],
          {"vi":"Viết thêm chữ số 0 thành 190 = 19 · 10 = 2 · 5 · 19. Vì 190 chia hết cho 2, 5, 10 nên có nhiều hơn hai ước và trở thành hợp số.","en":"Adding 0 gives 190 = 2 · 5 · 19. Since it is divisible by 2 and 5, it has more than two divisors and becomes composite."}),
        q("m6-pr-factor-tt9", "m6-primes", 3,
          {"vi":"Khoa phân tích số 120 ra thừa số nguyên tố theo ba bước trong hình. Nhận xét nào đúng?","en":"Khoa factored 120 into prime factors in three steps shown in the diagram. Which comment is right?"},
          {"vi":"Sai bước 3, vì 4 là hợp số chưa tách thành 2²","en":"Wrong at step 3, because 4 is composite and still splits into 2²"},
          [{"vi":"Sai bước 1, vì không được tách 120 thành 10 · 12","en":"Wrong at step 1, because 120 cannot be split as 10 · 12","loi":{"vi":"Nhận xét này tưởng chỉ có duy nhất một cách tách ban đầu. Con kiểm tra 10 · 12 có đúng bằng 120 không.","en":"This assumes only one first split is allowed. Check whether 10 · 12 really equals 120."}},
            {"vi":"Sai bước 2, vì tích (2 · 5) · (3 · 4) khác 120","en":"Wrong at step 2, because (2 · 5) · (3 · 4) is not 120","loi":{"vi":"Nhận xét này tính nhầm tích trong ngoặc. Con tính 2 · 5 và 3 · 4 rồi kiểm tra từng thừa số ở bước cuối.","en":"This miscalculates the bracketed products. Check 2 · 5 and 3 · 4, then inspect every factor."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kiểm tra hai điều ở kết quả cuối: tích có bằng 120 không và mọi thừa số có đều là số nguyên tố không.","en":"Check two things in the final line: does the product equal 120, and is every factor prime?"}}],
          {"vi":"Hai bước tách đầu đúng giá trị (10 · 12 = 120). Bước 3 dừng sớm vì 4 là hợp số (4 = 2²); kết quả đúng phải là 120 = 2³ · 3 · 5.","en":"The first two splits equal 120. Step 3 stops too early because 4 is composite (4 = 2²); the prime factorisation is 120 = 2³ · 3 · 5."},
          {"loai":"day","o":[{"vi":"120 = 10 · 12","en":"120 = 10 · 12"},{"vi":"= (2·5) · (3·4)","en":"= (2·5) · (3·4)"},{"vi":"Vậy 120 = 2·3·4·5","en":"So 120 = 2·3·4·5"}],"alt":{"vi":"Chuỗi 3 ô của Khoa: ô 1 ghi 120 = 10 · 12; ô 2 ghi = (2·5) · (3·4); ô 3 ghi vậy 120 = 2·3·4·5.","en":"Three-box sequence by Khoa: box 1 120 = 10 · 12; box 2 = (2 · 5) · (3 · 4); box 3 so 120 = 2 · 3 · 4 · 5."}}),
        q("m6-pr-factor-tt10", "m6-primes", 1,
          {"vi":"Biết 36 = 2² · 3². Nếu nhân 36 với 6 (được 216), dạng phân tích ra thừa số nguyên tố của 216 đổi thế nào so với 36?","en":"Given 36 = 2² · 3², if 36 is multiplied by 6 (making 216), how does its prime factorisation change?"},
          {"vi":"Số mũ của 2 và 3 đều tăng 1, thành 2³ · 3³","en":"Both exponents rise by 1, giving 2³ · 3³"},
          [{"vi":"Thêm thừa số nguyên tố 6, thành 2² · 3² · 6","en":"Adds prime factor 6, giving 2² · 3² · 6","loi":{"vi":"Cách viết này giữ 6 như một thừa số nguyên tố. Con kiểm tra xem 6 là số nguyên tố hay hợp số.","en":"This treats 6 as a prime factor. Check whether 6 is prime or composite."}},
            {"vi":"Chỉ tăng số mũ của 3 thêm 1, thành 2² · 3³","en":"Only 3's exponent rises by 1, giving 2² · 3³","loi":{"vi":"Cách tính này mới nhân thêm 3 chứ chưa đủ 6. Con phân tích 6 ra thừa số nguyên tố rồi gộp vào tích.","en":"This multiplies only by 3, not 6. Factor 6 into primes and combine with the product."}},
            {"vi":"Số mũ của 2 và 3 đều tăng 6, thành 2⁸ · 3⁸","en":"Both exponents rise by 6, giving 2⁸ · 3⁸","loi":{"vi":"Cách tính này cộng 6 trực tiếp vào các số mũ. Con tách 6 thành tích các thừa số nguyên tố trước.","en":"This adds 6 straight to the exponents. First split 6 into its prime factors."}}],
          {"vi":"Vì 6 = 2 · 3 nên 216 = 36 · 6 = (2² · 3²) · (2 · 3) = 2³ · 3³. Số mũ của cả 2 và 3 đều tăng thêm 1.","en":"Since 6 = 2 · 3, 216 = (2² · 3²) · (2 · 3) = 2³ · 3³. Both exponents increase by 1."}),
        q("m6-pr-apply-tt9", "m6-primes", 1,
          {"vi":"Ba đội học sinh cần xếp thành nhiều hàng đều nhau (hơn 1 hàng, mỗi hàng hơn 1 bạn). Vy lập bảng dự đoán. Bài làm này đúng hay sai ở đâu?","en":"Three student teams must form equal rows (more than 1 row, more than 1 per row). Vy made a table. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì 31 xếp được thành 3 hàng đều nhau","en":"Wrong in row 1, because 31 can form 3 equal rows","loi":{"vi":"Nhận xét này chỉ nhìn chữ số 3 đầu tiên. Con cộng các chữ số của 31 để xem có chia hết cho 3 không.","en":"This looks only at the first digit 3. Add the digits of 31 to test divisibility by 3."}},
            {"vi":"Sai dòng 2, vì 35 là số lẻ nên không xếp hàng đều được","en":"Wrong in row 2, because 35 is odd, so it cannot form equal rows","loi":{"vi":"Nhận xét này tưởng số lẻ không chia hết cho số nào. Con nhìn chữ số tận cùng của 35.","en":"This assumes odd numbers have no factors. Look at the last digit of 35."}},
            {"vi":"Sai dòng 3, vì 43 là hợp số nên xếp được nhiều hàng","en":"Wrong in row 3, because 43 is composite, so it can form equal rows","loi":{"vi":"Nhận xét này đoán nhầm 43 là hợp số. Con thử chia 43 cho 2, 3, 5 để tự kiểm tra.","en":"This mislabels 43 as composite. Test dividing 43 by 2, 3, and 5 to check."}}],
          {"vi":"Cả ba dòng đều đúng: 31 và 43 đều là số nguyên tố nên không xếp được nhiều hàng đều; 35 = 5 · 7 là hợp số nên xếp được 5 hàng 7 bạn (hoặc 7 hàng 5 bạn).","en":"All three rows are right: 31 and 43 are prime so cannot form equal rows; 35 = 5 · 7 is composite so forms 5 rows of 7."},
          {"loai":"bang","cot":[{"vi":"Số bạn","en":"Students"},{"vi":"Xếp hàng","en":"Equal rows"}],"hang":[["31",{"vi":"Không được","en":"Cannot"}],["35",{"vi":"Xếp được","en":"Can form"}],["43",{"vi":"Không được","en":"Cannot"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng của Vy: 31 bạn ghi không được; 35 bạn ghi xếp được; 43 bạn ghi không được.","en":"Two-column, three-row table by Vy: 31 cannot; 35 can form; 43 cannot."}}),
        q("m6-pr-apply-tt10", "m6-primes", 3,
          {"vi":"Một đội có 29 bạn nên không xếp được thành nhiều hàng đều nhau (mỗi hàng hơn 1 bạn). Nếu có thêm 1 bạn tham gia thành 30 bạn, việc xếp hàng đổi thế nào?","en":"A team of 29 cannot form equal rows (more than 1 row and 1 per row). If 1 more joins to make 30, how does this change?"},
          {"vi":"Xếp được nhiều kiểu hàng đều nhau","en":"Equal rows are possible in several ways"},
          [{"vi":"Vẫn không xếp được vì chỉ thêm đúng 1 bạn","en":"Still cannot form rows since only 1 joined","loi":{"vi":"Cách nghĩ này bỏ qua tính chất mới của số 30. Con thử phân tích 30 ra thừa số để xem xếp được mấy hàng.","en":"This ignores the new number 30. Factor 30 to see what equal rows are possible."}},
            {"vi":"Chỉ xếp được đúng một kiểu là 2 hàng 15 bạn","en":"Can only form one layout: 2 rows of 15","loi":{"vi":"Cách nghĩ này mới thử chia cho 2 mà chưa kiểm tra các ước khác của 30. Con liệt kê các ước lớn hơn 1 của 30.","en":"This only checked dividing by 2. List the other divisors of 30 greater than 1."}},
            {"vi":"Vẫn luôn dư 1 bạn ở mọi cách xếp hàng đều","en":"Always leaves 1 student over in any equal rows","loi":{"vi":"Cách nghĩ này giữ nguyên nhận xét cho 29 mà không chia lại 30. Thử chia 30 cho 3 hoặc 5.","en":"This keeps the result for 29 without dividing 30. Try dividing 30 by 3 or 5."}}],
          {"vi":"Số 29 là số nguyên tố nên không xếp được, còn 30 = 2 · 3 · 5 là hợp số nên xếp được nhiều kiểu hàng đều như 2 hàng 15, 3 hàng 10 hoặc 5 hàng 6 bạn.","en":"29 is prime, while 30 = 2 · 3 · 5 is composite, so it forms equal rows such as 2 by 15, 3 by 10, or 5 by 6."}),
        q("m6-gl-gcd-tt9", "m6-gcd-lcm", 0,
          {"vi":"Kiên tìm ƯCLN(48, 72) theo ba bước trong hình. Con kiểm tra lại, thấy thế nào?","en":"Kien found GCD(48, 72) in three steps shown in the diagram. Check it again. What do you find?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì 48 phải phân tích thành 2³ · 3","en":"Wrong at step 1, because 48 should be 2³ · 3","loi":{"vi":"Nhận xét này tính nhầm giá trị 2³ · 3. Con nhân thử 2³ · 3 và 2⁴ · 3 để so với 48.","en":"This miscalculates 2³ · 3. Multiply out 2³ · 3 and 2⁴ · 3 to compare with 48."}},
            {"vi":"Sai bước 2, vì 72 phải phân tích thành 2² · 3³","en":"Wrong at step 2, because 72 should be 2² · 3³","loi":{"vi":"Nhận xét này đổi nhầm số mũ của 2 và 3. Con nhân ngược 2² · 3³ và 2³ · 3² để kiểm tra.","en":"This swaps the exponents of 2 and 3. Multiply out both forms to check which equals 72."}},
            {"vi":"Sai bước 3, vì ƯCLN phải lấy số mũ lớn nhất","en":"Wrong at step 3, because the GCD should take the largest exponents","loi":{"vi":"Nhận xét này nhầm quy tắc chọn số mũ của ƯCLN với BCNN. Con thử chia 48 và 72 cho 24 để kiểm tra.","en":"This confuses GCD with LCM exponent rules. Divide 48 and 72 by 24 to check."}}],
          {"vi":"Cả ba bước đều đúng: 48 = 2⁴ · 3, 72 = 2³ · 3². Chọn các thừa số nguyên tố chung 2 và 3 với số mũ nhỏ nhất được ƯCLN(48, 72) = 2³ · 3 = 24.","en":"All three steps are right: 48 = 2⁴ · 3 and 72 = 2³ · 3². Taking common primes with smallest exponents gives GCD = 2³ · 3 = 24."},
          {"loai":"day","o":[{"vi":"48 = 2⁴ · 3","en":"48 = 2⁴ · 3"},{"vi":"72 = 2³ · 3²","en":"72 = 2³ · 3²"},{"vi":"ƯCLN = 2³ · 3 = 24","en":"GCD = 2³ · 3 = 24"}],"alt":{"vi":"Chuỗi 3 ô của Kiên: ô 1 ghi 48 = 2⁴ · 3; ô 2 ghi 72 = 2³ · 3²; ô 3 ghi ƯCLN = 2³ · 3 = 24.","en":"Three-box sequence by Kien: box 1 48 = 2⁴ · 3; box 2 72 = 2³ · 3²; box 3 GCD = 2³ · 3 = 24."}}),
        q("m6-gl-gcd-tt10", "m6-gcd-lcm", 2,
          {"vi":"Biết ƯCLN(18, 24) = 6. Nếu nhân cả hai số 18 và 24 với 2 (được 36 và 48), ƯCLN mới đổi thế nào?","en":"Given GCD(18, 24) = 6, if both 18 and 24 are multiplied by 2 (making 36 and 48), how does the GCD change?"},
          {"vi":"Gấp 2 lần, tăng từ 6 lên 12","en":"Doubles, rising from 6 to 12"},
          [{"vi":"Vẫn giữ nguyên bằng 6","en":"Stays unchanged at 6","loi":{"vi":"Cách nghĩ này quên cả hai số mới đều thêm thừa số 2. Con kiểm tra 36 và 48 có chia hết cho số lớn hơn không.","en":"This forgets both new numbers share an extra factor of 2. Check whether 36 and 48 divide by a larger common divisor."}},
            {"vi":"Tăng thêm 2 đơn vị, từ 6 lên 8","en":"Increases by 2, from 6 to 8","loi":{"vi":"Cách tính này cộng thêm 2 thay vì nhân 2. Con thử chia 36 cho 8 xem có chia hết không.","en":"This adds 2 instead of multiplying by 2. Test whether 36 is divisible by 8."}},
            {"vi":"Gấp 4 lần, tăng từ 6 lên 24","en":"Quadruples, rising from 6 to 24","loi":{"vi":"Cách tính này nhân thừa một lần số 2. Con thử chia 36 cho 24 để tự kiểm chứng.","en":"This multiplies by 2 twice. Test whether 36 is divisible by 24."}}],
          {"vi":"Vì 36 = 12 · 3 và 48 = 12 · 4 (với ƯCLN(3, 4) = 1) nên ƯCLN(36, 48) = 12, gấp 2 lần ƯCLN(18, 24).","en":"Since 36 = 12 · 3 and 48 = 12 · 4, GCD(36, 48) = 12, which is twice GCD(18, 24)."}),
        q("m6-gl-lcm-tt9", "m6-gcd-lcm", 2,
          {"vi":"Huy tìm BCNN(18, 20) theo ba bước trong hình. Nhận xét nào đúng?","en":"Huy found LCM(18, 20) in three steps shown in the diagram. Which comment is right?"},
          {"vi":"Sai bước 1, vì 18 bằng 2·3² chứ không phải 2²·3","en":"Wrong at step 1, because 18 is 2 · 3², not 2² · 3"},
          [{"vi":"Sai bước 2, vì BCNN chỉ lấy các thừa số nguyên tố chung","en":"Wrong at step 2, because the LCM uses only common prime factors","loi":{"vi":"Nhận xét này nhầm quy tắc BCNN với ƯCLN. Con nhân ngược các tích ở bước đầu xem có đúng bằng số đề cho không.","en":"This confuses LCM with GCD rules. Multiply out the factorisations in the diagram to check them."}},
            {"vi":"Sai bước 3, vì 2² · 3 · 5 không bằng 60","en":"Wrong at step 3, because 2² · 3 · 5 is not 60","loi":{"vi":"Nhận xét này tính nhầm tích 4 · 3 · 5. Con kiểm tra lại từng bước từ đầu thay vì chỉ nhìn tích cuối.","en":"This miscalculates 4 · 3 · 5. Check every step from the start rather than only the last product."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con nhân ngược từng dạng phân tích ra thừa số nguyên tố và kiểm tra xem có bội chung nào nhỏ hơn không.","en":"Multiply back each prime factorisation and check whether a smaller common multiple exists."}}],
          {"vi":"Bước 1 phân tích nhầm 18 thành 2² · 3 = 12; đúng phải là 18 = 2 · 3². Khi đó BCNN(18, 20) = 2² · 3² · 5 = 180.","en":"Step 1 wrongly wrote 18 as 2² · 3 = 12; it must be 18 = 2 · 3². Thus LCM(18, 20) = 2² · 3² · 5 = 180."},
          {"loai":"day","o":[{"vi":"18 = 2²·3; 20 = 2²·5","en":"18 = 2²·3; 20 = 2²·5"},{"vi":"Mũ lớn: 2², 3 và 5","en":"Max powers: 2², 3 and 5"},{"vi":"BCNN = 2²·3·5 = 60","en":"LCM = 2²·3·5 = 60"}],"alt":{"vi":"Chuỗi 3 ô của Huy: ô 1 ghi 18 = 2²·3 và 20 = 2²·5; ô 2 ghi mũ lớn 2², 3 và 5; ô 3 ghi BCNN = 2²·3·5 = 60.","en":"Three-box sequence by Huy: box 1 18 = 2²·3 and 20 = 2²·5; box 2 max powers 2², 3 and 5; box 3 LCM = 2²·3·5 = 60."}}),
        q("m6-gl-lcm-tt10", "m6-gcd-lcm", 0,
          {"vi":"Đèn A nháy mỗi 4 giây, đèn B nháy mỗi 6 giây nên cùng nháy sau ít nhất 12 giây. Nếu đổi đèn B thành 8 giây (giữ đèn A 4 giây), khoảng thời gian cùng nháy đổi thế nào?","en":"Lamp A flashes every 4 s and Lamp B every 6 s, syncing every 12 s. If Lamp B changes to 8 s (Lamp A stays 4 s), how does the sync time change?"},
          {"vi":"Giảm từ 12 giây xuống 8 giây","en":"Drops from 12 s down to 8 s"},
          [{"vi":"Tăng từ 12 giây lên 16 giây","en":"Rises from 12 s up to 16 s","loi":{"vi":"Cách nghĩ này tưởng chu kì đèn B tăng thì lần gặp nhau cũng phải lâu hơn. Con kiểm tra xem 8 có chia hết cho 4 không.","en":"This assumes a longer period always means a longer wait. Check whether 8 is already a multiple of 4."}},
            {"vi":"Tăng từ 12 giây lên 32 giây","en":"Rises from 12 s up to 32 s","loi":{"vi":"Cách tính này lấy tích hai số mà chưa tìm bội chung nhỏ nhất. Con liệt kê vài bội đầu của 4 và 8.","en":"This multiplies the two numbers instead of finding the least common multiple. List the first multiples of 4 and 8."}},
            {"vi":"Vẫn giữ nguyên 12 giây như trước","en":"Stays at 12 s as before","loi":{"vi":"Cách nghĩ này quên kiểm tra xem 12 có chia hết cho 8 không. Con thử kiểm tra ở giây 8 xem hai đèn có cùng nháy không.","en":"This forgets to check whether 12 is divisible by 8. Check both lamps at 8 seconds."}}],
          {"vi":"Vì 8 chia hết cho 4 nên BCNN(4, 8) = 8. Do đó khoảng thời gian ngắn nhất để hai đèn cùng nháy giảm từ 12 giây xuống 8 giây.","en":"Since 8 is divisible by 4, LCM(4, 8) = 8. The shortest wait until both flash together drops from 12 s to 8 s."}),
        q("m6-gl-apply-tt9", "m6-gcd-lcm", 3,
          {"vi":"Có 32 quyển vở và 40 cây bút chia đều vào nhiều túi quà nhất. Nam làm như hình. Bài làm này đúng hay sai ở đâu?","en":"32 notebooks and 40 pens are split evenly into the most gift bags possible. Nam worked as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 3, vì 8 là số túi, không phải số vở mỗi túi","en":"Wrong at step 3, because 8 is the number of bags, not notebooks per bag"},
          [{"vi":"Sai bước 1, vì 32 = 2⁴ và 40 = 2² · 10","en":"Wrong at step 1, because 32 = 2⁴ and 40 = 2² · 10","loi":{"vi":"Nhận xét này tính nhầm luỹ thừa của 2 và giữ hợp số 10. Con kiểm tra lại giá trị các luỹ thừa ở đầu bài.","en":"This miscalculates powers of 2 and keeps composite 10. Check the powers at the start."}},
            {"vi":"Sai bước 2, vì bài này phải tìm BCNN(32, 40)","en":"Wrong at step 2, because this needs LCM(32, 40)","loi":{"vi":"Nhận xét này nhầm chia đều đồ vật (ước chung) với bội chung. Con tự hỏi số túi lớn hơn hay nhỏ hơn 32.","en":"This mixes up sharing items (common divisor) with common multiples. Ask if the bag count is smaller than 32."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kiểm tra lại ý nghĩa của số 8 vừa tìm được rồi thử nhân ngược xem có đủ 32 vở và 40 bút không.","en":"Check what the number 8 stands for, and multiply back to see if it matches 32 notebooks and 40 pens."}}],
          {"vi":"Hai bước đầu tìm ƯCLN(32, 40) = 8 là đúng, nhưng 8 là số túi nhiều nhất. Khi chia đều, mỗi túi có 32 : 8 = 4 vở và 40 : 8 = 5 bút.","en":"Steps 1 and 2 rightly find GCD(32, 40) = 8, which is the most bags. Each bag gets 32 : 8 = 4 notebooks and 40 : 8 = 5 pens."},
          {"loai":"day","o":[{"vi":"32 = 2⁵; 40 = 2³·5","en":"32 = 2⁵; 40 = 2³·5"},{"vi":"ƯCLN(32, 40) = 2³ = 8","en":"GCD(32, 40) = 2³ = 8"},{"vi":"Mỗi túi có 8 vở, 8 bút","en":"Each bag: 8 notebooks, 8 pens"}],"alt":{"vi":"Chuỗi 3 ô của Nam: ô 1 ghi 32 = 2⁵ và 40 = 2³·5; ô 2 ghi ƯCLN(32, 40) = 2³ = 8; ô 3 ghi mỗi túi có 8 vở, 8 bút.","en":"Three-box sequence by Nam: box 1 32 = 2⁵ and 40 = 2³ · 5; box 2 GCD(32, 40) = 2³ = 8; box 3 each bag has 8 and 8."}}),
        q("m6-gl-apply-tt10", "m6-gcd-lcm", 1,
          {"vi":"Biểu đồ ghi số sách và vở cần chia đều vào nhiều hộp nhất (giả sử). Nếu thêm 12 quyển vở (giữ nguyên số sách), số hộp tối đa đổi thế nào?","en":"The chart shows books and notebooks to split evenly into the most boxes (made-up data). If 12 more notebooks are added (books unchanged), how does the max box count change?"},
          {"vi":"Tăng gấp đôi, từ 12 hộp lên 24 hộp","en":"Doubles, rising from 12 to 24 boxes"},
          [{"vi":"Vẫn giữ nguyên 12 hộp vì số sách không đổi","en":"Stays at 12 boxes since books are unchanged","loi":{"vi":"Cách nghĩ này chưa tính lại ƯCLN với số vở mới. Con tìm số vở mới rồi xem có chia hết cho 24 không.","en":"This skips recomputing the GCD with the new notebook count. Find the new count and check if 24 divides it."}},
            {"vi":"Tăng thêm 12 hộp, từ 12 hộp lên 36 hộp","en":"Rises by 12, from 12 up to 36 boxes","loi":{"vi":"Cách tính này ra số hộp lớn hơn cả số sách. Con kiểm tra xem 24 quyển sách có chia đều vào 36 hộp được không.","en":"This gives more boxes than books. Check whether 24 books can split evenly into 36 boxes."}},
            {"vi":"Giảm xuống còn 6 hộp vì số vở thay đổi","en":"Drops to 6 boxes as notebooks changed","loi":{"vi":"Cách nghĩ này đoán ngược chiều thay đổi. Con tìm ƯCLN của 24 và số vở mới.","en":"This reverses the direction of change. Find the GCD of 24 and the new notebook count."}}],
          {"vi":"Lúc đầu có 24 sách và 36 vở nên nhiều nhất ƯCLN(24, 36) = 12 hộp. Thêm 12 vở thành 48 vở; vì 48 chia hết cho 24 nên ƯCLN(24, 48) = 24 hộp, tăng gấp đôi.","en":"At first, GCD(24, 36) = 12 boxes. Adding 12 notebooks gives 48; since 48 is divisible by 24, GCD(24, 48) = 24 boxes, doubling the count."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"items"},"vach":6,"cot":[{"nhan":{"vi":"Sách","en":"Books"},"so":24},{"nhan":{"vi":"Vở","en":"Notebooks"},"so":36}],"alt":{"vi":"Biểu đồ cột đơn vị quyển, mỗi vạch 6: Sách 24 quyển, Vở 36 quyển.","en":"Bar chart in items, scale 6: Books 24, Notebooks 36."}})
      ]
    },
    {
      id: "toan6-tl-so-nguyen", title: {"vi":"Toán 6 · Tìm chỗ nhầm, thử đổi: số nguyên","en":"Maths 6 · Spot the slip, try a change: integers"}, goal: GOAL,
      levels: [
        lv("m6-in-order", "So sánh số nguyên", "Comparing integers"),
        lv("m6-in-ops", "Cộng, trừ số nguyên", "Adding and subtracting integers"),
        lv("m6-in-apply", "Dùng số nguyên cho độ cao, điểm số", "Integers for heights and scores"),
        lv("m6-io-brackets", "Bỏ dấu ngoặc đúng quy tắc", "Removing brackets correctly"),
        lv("m6-io-multiply", "Xét dấu khi nhân số nguyên", "Signs when multiplying integers"),
        lv("m6-io-divisors", "Tìm ước và bội của số nguyên", "Divisors and multiples of integers")
      ],
      questions: [
        q("m6-in-order-tt9", "m6-integers", 1,
          {"vi":"Chi so sánh ba cặp số nguyên trong bảng. Bài làm này đúng hay sai ở đâu?","en":"Chi compared three pairs of integers in the table. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì 12 lớn hơn 5 nên −12 lớn hơn −5","en":"Wrong in row 1, because 12 is greater than 5, so −12 is greater than −5","loi":{"vi":"Nhận xét này so sánh số âm giống như số dương. Con đặt −12 và −5 lên trục số xem số nào nằm bên phải.","en":"This compares negatives like positives. Place −12 and −5 on a number line to see which lies to the right."}},
            {"vi":"Sai dòng 2, vì −1 có chữ số 1 nên lớn hơn 0","en":"Wrong in row 2, because −1 has the digit 1, so it is greater than 0","loi":{"vi":"Nhận xét này bỏ quên dấu trừ trước số 1. Con kiểm tra vị trí của mọi số nguyên âm so với điểm 0.","en":"This ignores the minus sign on −1. Check where all negative integers lie relative to 0."}},
            {"vi":"Sai dòng 3, vì −7 cách 0 xa hơn nên lớn hơn 4","en":"Wrong in row 3, because −7 is farther from 0, so it is greater than 4","loi":{"vi":"Nhận xét này nhầm khoảng cách tới 0 với giá trị lớn hơn. Con so sánh số nguyên dương và số nguyên âm.","en":"This confuses distance from 0 with being greater. Compare positive and negative integers on a number line."}}],
          {"vi":"Cả ba dòng đều đúng: trên trục số nằm ngang, −12 ở bên trái −5 nên bé hơn; 0 lớn hơn mọi số âm; số dương 4 lớn hơn số âm −7.","en":"All three rows are right: on a number line, −12 is left of −5, 0 is greater than any negative, and positive 4 is greater than −7."},
          {"loai":"bang","cot":[{"vi":"Cặp số","en":"Pair"},{"vi":"Chi ghi","en":"Chi wrote"}],"hang":[[{"vi":"−12 và −5","en":"−12 and −5"},{"vi":"−12 bé hơn","en":"−12 is less"}],[{"vi":"−1 và 0","en":"−1 and 0"},{"vi":"0 lớn hơn","en":"0 is greater"}],[{"vi":"−7 và 4","en":"−7 and 4"},{"vi":"4 lớn hơn","en":"4 is greater"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng của Chi: cặp −12 và −5 ghi −12 bé hơn; cặp −1 và 0 ghi 0 lớn hơn; cặp −7 và 4 ghi 4 lớn hơn.","en":"Two-column, three-row table by Chi: −12 and −5, −12 is less; −1 and 0, 0 is greater; −7 and 4, 4 is greater."}}),
        q("m6-in-order-tt10", "m6-integers", 3,
          {"vi":"Kho lạnh đang ở mức −4 °C (giả sử). Nếu nhiệt độ hạ thêm 5 °C nữa, số chỉ nhiệt độ mới đổi thế nào so với −4 °C?","en":"A cold room is at −4 °C (made-up data). If the temperature drops by 5 °C more, how does the new reading compare with −4 °C?"},
          {"vi":"Thành −9 °C và bé hơn −4 °C","en":"Becomes −9 °C, which is less than −4 °C"},
          [{"vi":"Thành −9 °C và lớn hơn −4 °C","en":"Becomes −9 °C, which is greater than −4 °C","loi":{"vi":"Cách nghĩ này nhầm số lạnh hơn với số lớn hơn. Con đặt −9 và −4 lên trục số rồi xem số nào nằm bên trái.","en":"This confuses colder with a greater number. Place −9 and −4 on a number line to see which is further left."}},
            {"vi":"Thành 1 °C và lớn hơn −4 °C","en":"Becomes 1 °C, which is greater than −4 °C","loi":{"vi":"Cách tính này cộng thêm 5 thay vì hạ xuống. Con chú ý nhiệt độ đang giảm đi hay tăng lên.","en":"This added 5 instead of going down. Check whether the temperature is dropping or rising."}},
            {"vi":"Thành −1 °C và lớn hơn −4 °C","en":"Becomes −1 °C, which is greater than −4 °C","loi":{"vi":"Cách tính này đi ngược chiều trên trục số. Từ −4 lùi về bên trái 5 đơn vị sẽ gặp số nào?","en":"This moves the wrong way on the number line. Start at −4 and step 5 units left."}}],
          {"vi":"Từ −4 °C hạ thêm 5 °C ta được (−4) − 5 = −9 °C. Trên trục số, −9 nằm bên trái −4 nên −9 bé hơn −4.","en":"Dropping 5 °C from −4 °C gives (−4) − 5 = −9 °C. On a number line, −9 lies left of −4, so it is less."}),
        q("m6-in-ops-tt9", "m6-integers", 0,
          {"vi":"Đức tính giá trị biểu thức 15 − (−9) + (−14) theo ba bước trong hình. Con đồng ý với nhận xét nào?","en":"Duc evaluated 15 − (−9) + (−14) in three steps shown in the diagram. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì cộng với −14 là bớt đi 14","en":"Wrong at step 2, because adding −14 means taking away 14"},
          [{"vi":"Sai bước 1, vì 15 − (−9) phải đổi thành 15 − 9","en":"Wrong at step 1, because 15 − (−9) should be 15 − 9","loi":{"vi":"Nhận xét này quên quy tắc trừ một số nguyên âm. Con nhớ trừ số âm bằng cộng số đối của nó.","en":"This forgets how to subtract a negative. Recall that subtracting a negative equals adding its opposite."}},
            {"vi":"Sai bước 3, vì 24 + 14 phải bằng 48","en":"Wrong at step 3, because 24 + 14 should equal 48","loi":{"vi":"Nhận xét này cộng nhầm hàng chục. Con kiểm tra lại từng dấu cộng và trừ ở mọi bước trong hình.","en":"This misadds the tens place. Check every plus and minus sign across all steps in the diagram."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kiểm tra lại dấu của từng số hạng khi chuyển từ dòng trên xuống dòng dưới trong hình.","en":"Check the sign of every term as you move from each box to the next."}}],
          {"vi":"Bước 1 đổi 15 − (−9) = 15 + 9 là đúng. Bước 2 sai vì bỏ mất dấu trừ của −14; đúng phải là 24 + (−14) = 10.","en":"Step 1 rightly rewrites 15 − (−9) as 15 + 9. Step 2 wrongly drops the minus on −14; it should be 24 + (−14) = 10."},
          {"loai":"day","o":[{"vi":"= 15 + 9 + (−14)","en":"= 15 + 9 + (−14)"},{"vi":"= 24 + 14","en":"= 24 + 14"},{"vi":"= 38","en":"= 38"}],"alt":{"vi":"Chuỗi 3 ô của Đức: ô 1 ghi = 15 + 9 + (−14); ô 2 ghi = 24 + 14; ô 3 ghi = 38.","en":"Three-box sequence by Duc: box 1 = 15 + 9 + (−14); box 2 = 24 + 14; box 3 = 38."}}),
        q("m6-in-ops-tt10", "m6-integers", 2,
          {"vi":"Tổng (−8) + 5 có giá trị bằng −3. Nếu đổi số hạng 5 thành số đối −5 (giữ nguyên −8), giá trị tổng đổi thế nào?","en":"The sum (−8) + 5 equals −3. If 5 is replaced by its opposite −5 (keeping −8), how does the sum change?"},
          {"vi":"Giảm từ −3 xuống −13","en":"Drops from −3 down to −13"},
          [{"vi":"Đổi dấu từ −3 thành 3","en":"Flips sign from −3 to 3","loi":{"vi":"Cách nghĩ này tưởng đổi dấu một số hạng thì tổng cũng chỉ đổi dấu. Con cộng hai số nguyên âm mới.","en":"This assumes flipping one term just flips the sum's sign. Add the two new negative integers."}},
            {"vi":"Tăng từ −3 lên 13","en":"Rises from −3 up to 13","loi":{"vi":"Cách tính này cộng hai số âm mà quên đặt dấu trừ cho tổng. Con nhớ dấu của tổng hai số âm.","en":"This adds two negatives but forgets the minus sign. Recall the sign of the sum of two negatives."}},
            {"vi":"Giảm từ −3 xuống −8","en":"Drops from −3 down to −8","loi":{"vi":"Cách tính này mới bớt đi 5 từ −3 chứ chưa tính đủ phần đổi từ 5 sang −5. Con tính trực tiếp tổng mới.","en":"This only took 5 off −3 instead of switching from 5 to −5. Compute the new sum directly."}}],
          {"vi":"Tổng mới là (−8) + (−5) = −(8 + 5) = −13. So với −3 ban đầu, giá trị tổng giảm đi 10 đơn vị, xuống −13.","en":"The new sum is (−8) + (−5) = −13. Compared with −3, it drops by 10 down to −13."}),
        q("m6-in-apply-tt9", "m6-integers", 2,
          {"vi":"Tàu lặn đang ở độ cao −120 m, nổi lên 35 m rồi lặn sâu thêm 25 m (giả sử). Lan tính độ cao cuối như hình. Con kiểm tra lại, thấy thế nào?","en":"A submersible at −120 m rises 35 m, then dives 25 m deeper (made-up data). Lan found its final height as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 4, vì −85 + (−25) bằng −110 m","en":"Wrong at step 4, because −85 + (−25) equals −110 m"},
          [{"vi":"Sai bước 2, vì nổi lên 35 m phải trừ 35","en":"Wrong at step 2, because rising 35 m means taking away 35","loi":{"vi":"Nhận xét này đảo chiều nổi lên và lặn xuống. Con nghĩ xem nổi lên thì độ cao tăng hay giảm.","en":"This swaps rising and diving. Think whether rising makes height go up or down."}},
            {"vi":"Sai bước 3, vì lặn sâu thêm phải cộng 25","en":"Wrong at step 3, because diving deeper means adding 25","loi":{"vi":"Nhận xét này nhầm chiều lặn sâu với nổi lên. Con tự kiểm tra lại dấu của cả hai lần di chuyển.","en":"This confuses diving deeper with rising. Check the sign of both movements."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con tính lại riêng từng phép cộng số nguyên trong bốn ô để kiểm tra dấu và giá trị.","en":"Recalculate each integer addition across the four boxes to verify both sign and value."}}],
          {"vi":"Ba bước đầu lập đúng: từ −120 m nổi lên 35 m được −85 m, rồi lặn thêm 25 m là −85 + (−25). Bước 4 tính nhầm thành −60 m; đúng phải là −110 m.","en":"Steps 1 to 3 rightly reach −85 + (−25). Step 4 wrongly subtracts 25 from 85 to get −60 m; the sum of two negatives is −110 m."},
          {"loai":"day","o":[{"vi":"Ban đầu: −120 m","en":"Start: −120 m"},{"vi":"Nổi lên: −120 + 35 = −85","en":"Rise: −120 + 35 = −85"},{"vi":"Lặn thêm: −85 + (−25)","en":"Dive: −85 + (−25)"},{"vi":"Kết quả: −60 m","en":"Result: −60 m"}],"alt":{"vi":"Chuỗi 4 ô của Lan: ô 1 ban đầu −120 m; ô 2 nổi lên −120 + 35 = −85; ô 3 lặn thêm −85 + (−25); ô 4 kết quả −60 m.","en":"Four-box sequence by Lan: box 1 start −120 m; box 2 rise −120 + 35 = −85; box 3 dive −85 + (−25); box 4 result −60 m."}}),
        q("m6-in-apply-tt10", "m6-integers", 0,
          {"vi":"Bảng ghi tiền lãi, lỗ ba ngày của quầy sách (nghìn đồng, giả sử). Nếu Thứ 3 đổi từ −30 thành −70 (hai ngày kia giữ nguyên), tổng ba ngày đổi thế nào?","en":"The table shows a bookstall's 3-day profit/loss in thousands of dong (made-up data). If Tuesday changes from −30 to −70 (other days unchanged), how does the 3-day total change?"},
          {"vi":"Từ lãi 40 nghìn thành hoà vốn (0 nghìn)","en":"Drops from +40 to break-even (0)"},
          [{"vi":"Từ lãi 40 nghìn tăng thành lãi 80 nghìn","en":"Rises from +40 up to +80","loi":{"vi":"Cách tính này cộng thêm 40 nghìn thay vì trừ khi lỗ tăng thêm. Con chú ý dấu trừ ở ngày Thứ 3.","en":"This adds 40 instead of subtracting when the loss grows. Watch the minus sign on Tuesday."}},
            {"vi":"Từ lãi 40 nghìn giảm thành lỗ 30 nghìn","en":"Drops from +40 down to −30","loi":{"vi":"Cách tính này trừ hẳn 70 nghìn vào tổng cũ mà quên −30 đã được tính trước đó. Con cộng lại cả ba ngày.","en":"This subtracts 70 from the old total even though −30 was already counted. Sum all three days again."}},
            {"vi":"Vẫn lãi 40 nghìn vì hai ngày lãi không đổi","en":"Stays at +40 since the profit days are unchanged","loi":{"vi":"Cách nghĩ này bỏ qua ngày bị lỗ nhiều hơn. Con cộng tổng ba số nguyên mới trong bảng.","en":"This ignores the larger loss on Tuesday. Add the three new integers together."}}],
          {"vi":"Trước đó tổng là 50 + (−30) + 20 = 40 nghìn (lãi 40 nghìn). Khi Thứ 3 là −70, tổng mới là 50 + (−70) + 20 = 0 nghìn (hoà vốn).","en":"Before, 50 + (−30) + 20 = 40. With Tuesday at −70, the new total is 50 + (−70) + 20 = 0 (break-even)."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Lãi / lỗ","en":"Profit/loss"}],"hang":[[{"vi":"Thứ 2","en":"Mon"},"+50"],[{"vi":"Thứ 3","en":"Tue"},"−30"],[{"vi":"Thứ 4","en":"Wed"},"+20"]],"alt":{"vi":"Bảng 2 cột, 3 dòng ghi lời lỗ theo nghìn đồng: Thứ 2 là +50, Thứ 3 là −30, Thứ 4 là +20.","en":"Two-column, three-row table in thousands of dong: Mon +50, Tue −30, Wed +20."}}),
        q("m6-io-brackets-tt9", "m6-integer-ops", 3,
          {"vi":"Hà bỏ dấu ngoặc và tính biểu thức 70 − (35 − 18) theo ba bước trong hình. Con đồng ý với nhận xét nào?","en":"Ha removed brackets and evaluated 70 − (35 − 18) in three steps shown in the diagram. Which comment do you agree with?"},
          {"vi":"Sai bước 1, vì bỏ ngoặc sau dấu trừ phải đổi −18 thành +18","en":"Wrong at step 1, because removing brackets after a minus turns −18 into +18"},
          [{"vi":"Sai bước 2, vì 70 − 35 không bằng 35","en":"Wrong at step 2, because 70 − 35 is not 35","loi":{"vi":"Nhận xét này trừ nhầm 70 − 35. Con tính trực tiếp giá trị trong ngoặc của đề gốc rồi so với kết quả cuối.","en":"This miscalculates 70 − 35. Compute inside the brackets of the original expression and compare."}},
            {"vi":"Sai bước 3, vì 35 − 18 phải bằng 27","en":"Wrong at step 3, because 35 − 18 should be 27","loi":{"vi":"Nhận xét này trừ nhầm có nhớ. Con tính giá trị trong ngoặc của đề bài gốc rồi đối chiếu từng bước.","en":"This slips on borrowing. Compute inside the brackets of the original expression and check each step."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con tính thử theo cách làm trong ngoặc trước (35 − 18) rồi so sánh với từng dòng trong hình.","en":"Try evaluating inside the brackets first (35 − 18) and compare with every box in the diagram."}}],
          {"vi":"Trước ngoặc có dấu trừ nên khi bỏ ngoặc phải đổi dấu mọi số hạng trong ngoặc: 70 − (35 − 18) = 70 − 35 + 18 = 53. Hà quên đổi dấu −18 ở bước 1.","en":"With a minus before brackets, every sign inside flips: 70 − (35 − 18) = 70 − 35 + 18 = 53. Ha forgot to flip −18 in step 1."},
          {"loai":"day","o":[{"vi":"= 70 − 35 − 18","en":"= 70 − 35 − 18"},{"vi":"= 35 − 18","en":"= 35 − 18"},{"vi":"= 17","en":"= 17"}],"alt":{"vi":"Chuỗi 3 ô của Hà: ô 1 ghi = 70 − 35 − 18; ô 2 ghi = 35 − 18; ô 3 ghi = 17.","en":"Three-box sequence by Ha: box 1 = 70 − 35 − 18; box 2 = 35 − 18; box 3 = 17."}}),
        q("m6-io-brackets-tt10", "m6-integer-ops", 1,
          {"vi":"Biểu thức 40 − (15 + 9) có giá trị bằng 16. Nếu đổi dấu trừ trước ngoặc thành dấu cộng 40 + (15 + 9), giá trị biểu thức đổi thế nào?","en":"40 − (15 + 9) equals 16. If the minus before the brackets changes to plus, making 40 + (15 + 9), how does the value change?"},
          {"vi":"Tăng thêm 48, từ 16 lên 64","en":"Rises by 48, from 16 to 64"},
          [{"vi":"Tăng thêm 24, từ 16 lên 40","en":"Rises by 24, from 16 to 40","loi":{"vi":"Cách tính này chỉ bỏ phép trừ 24 chứ chưa cộng thêm 24 vào 40. Con tính giá trị biểu thức mới rồi so với 16.","en":"This only removes the −24 without adding +24 to 40. Find the new value and compare with 16."}},
            {"vi":"Tăng thêm 30, từ 16 lên 46","en":"Rises by 30, from 16 to 46","loi":{"vi":"Cách tính này chỉ đổi dấu số 15 mà quên số 9 cũng ở trong ngoặc. Con tính tổng trong ngoặc trước.","en":"This flips only 15 and forgets 9 is inside the brackets too. Find the sum inside the brackets first."}},
            {"vi":"Giữ nguyên 16 vì các số trong ngoặc không đổi","en":"Stays at 16 since the numbers inside do not change","loi":{"vi":"Cách nghĩ này quên rằng dấu trước ngoặc đã đổi từ trừ sang cộng. Con tính lại cả hai biểu thức.","en":"This ignores that the sign before the brackets switched from minus to plus. Compute both values."}}],
          {"vi":"Trong ngoặc có 15 + 9 = 24. Lúc đầu 40 − 24 = 16; khi đổi thành dấu cộng được 40 + 24 = 64, tăng thêm 64 − 16 = 48.","en":"Inside brackets, 15 + 9 = 24. Before, 40 − 24 = 16; after, 40 + 24 = 64, an increase of 64 − 16 = 48."}),
        q("m6-io-multiply-tt9", "m6-integer-ops", 1,
          {"vi":"Long tính nhanh tích (−5) · 7 · (−4) theo ba bước trong hình. Con kiểm tra lại, thấy thế nào?","en":"Long quickly evaluated (−5) · 7 · (−4) in three steps shown in the diagram. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì tích hai số âm là số dương 20","en":"Wrong at step 2, because two negatives multiply to positive 20"},
          [{"vi":"Sai bước 1, vì số âm không có tính chất giao hoán","en":"Wrong at step 1, because negative numbers cannot swap order","loi":{"vi":"Nhận xét này quên phép nhân số nguyên vẫn có tính giao hoán và kết hợp. Con kiểm tra dấu của từng tích.","en":"This forgets integer multiplication is still commutative and associative. Check the sign of each product."}},
            {"vi":"Sai bước 3, vì (−20) · 7 phải bằng dương 140","en":"Wrong at step 3, because (−20) · 7 should equal +140","loi":{"vi":"Nhận xét này nhầm quy tắc dấu khi nhân hai số khác dấu. Con nhớ lại quy tắc nhân cùng dấu và khác dấu.","en":"This confuses same-sign and opposite-sign rules. Recall both sign rules for multiplying integers."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con đếm số thừa số nguyên âm trong tích ban đầu rồi đối chiếu dấu ở từng bước trong hình.","en":"Count the negative factors in the original product and verify the sign at every step."}}],
          {"vi":"Bước 1 nhóm [(−5) · (−4)] là đúng. Bước 2 sai vì tích hai số nguyên âm là số dương: (−5) · (−4) = 20, nên kết quả đúng là 20 · 7 = 140.","en":"Step 1 rightly groups (−5) · (−4). Step 2 is wrong because two negatives give a positive: (−5) · (−4) = 20, so the answer is 140."},
          {"loai":"day","o":[{"vi":"= [(−5) · (−4)] · 7","en":"= [(−5) · (−4)] · 7"},{"vi":"= (−20) · 7","en":"= (−20) · 7"},{"vi":"= −140","en":"= −140"}],"alt":{"vi":"Chuỗi 3 ô của Long: ô 1 ghi = [(−5) · (−4)] · 7; ô 2 ghi = (−20) · 7; ô 3 ghi = −140.","en":"Three-box sequence by Long: box 1 = [(−5) · (−4)] · 7; box 2 = (−20) · 7; box 3 = −140."}}),
        q("m6-io-multiply-tt10", "m6-integer-ops", 3,
          {"vi":"Tích (−3) · (−4) · 5 có giá trị bằng 60. Nếu đổi thừa số 5 thành −5 (giữ nguyên −3 và −4), giá trị tích đổi thế nào?","en":"The product (−3) · (−4) · 5 equals 60. If 5 changes to −5 (keeping −3 and −4), how does the product change?"},
          {"vi":"Đổi thành số đối là −60","en":"Changes to its opposite, −60"},
          [{"vi":"Vẫn giữ nguyên là 60 vì đã có hai số âm","en":"Stays 60 because there were already two negatives","loi":{"vi":"Con đếm xem tích mới có mấy thừa số âm.","en":"Count how many negative factors the new product has."}},
            {"vi":"Giảm đi 10 đơn vị, từ 60 xuống 50","en":"Drops by 10, from 60 down to 50","loi":{"vi":"Cách tính này coi đây là phép cộng chứ không phải phép nhân. Con kiểm tra dấu của tích có ba thừa số âm.","en":"This treats the product like addition. Check the sign of a product with three negative factors."}},
            {"vi":"Bằng 0 vì số âm và số dương triệt tiêu","en":"Becomes 0 as negatives and positives cancel","loi":{"vi":"Cách nghĩ này nhầm phép nhân với phép cộng hai số đối. Tích chỉ bằng 0 khi có thừa số nào?","en":"This confuses multiplication with adding opposites. When does a product equal 0?"}}],
          {"vi":"Ta có (−3) · (−4) = 12. Khi đổi 5 thành −5, tích mới là 12 · (−5) = −60, là số đối của 60.","en":"Since (−3) · (−4) = 12, replacing 5 with −5 gives 12 · (−5) = −60, the opposite of 60."}),
        q("m6-io-divisors-tt9", "m6-integer-ops", 0,
          {"vi":"Ngọc kiểm tra bốn số nguyên xem có phải là ước của −16 không và ghi vào bảng. Nhận xét nào đúng?","en":"Ngoc checked whether four integers are divisors of −16 and filled in the table. Which comment is right?"},
          {"vi":"Sai dòng 4, vì 0 không phải là ước của −16","en":"Wrong in row 4, because 0 is not a divisor of −16"},
          [{"vi":"Sai dòng 1, vì ước của một số phải là số dương","en":"Wrong in row 1, because divisors must be positive","loi":{"vi":"Nhận xét này quên rằng trong tập số nguyên, ước có thể là số âm. Con kiểm tra lại từng phép chia cho −16.","en":"This forgets integer divisors can be negative. Check whether −16 divides evenly by each number."}},
            {"vi":"Sai dòng 2, vì số dương không thể là ước của số âm","en":"Wrong in row 2, because a positive number cannot be a divisor of a negative one","loi":{"vi":"Nhận xét này nhầm dấu của thương khi chia số âm cho số dương. Thử tìm số nguyên q sao cho 4 · q = −16.","en":"This misjudges dividing a negative by a positive. Check if an integer q satisfies 4 · q = −16."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Với từng số b trong bảng, con thử tìm số nguyên q sao cho b · q = −16 để tự kiểm tra.","en":"For each number b in the table, test whether an integer q exists with b · q = −16."}}],
          {"vi":"Ba dòng đầu đúng vì −16 chia hết cho −8, 4 và −1. Dòng 4 sai vì không có số nguyên q nào để 0 · q = −16 nên 0 không là ước.","en":"Rows 1 to 3 are right since −16 = (−8)·2 = 4·(−4) = (−1)·16. Row 4 is wrong because no integer q gives 0·q = −16, so 0 is never a divisor of −16."},
          {"loai":"bang","cot":[{"vi":"Số","en":"Number"},{"vi":"Ngọc ghi","en":"Ngoc wrote"}],"hang":[["−8",{"vi":"Là ước","en":"Divisor"}],["4",{"vi":"Là ước","en":"Divisor"}],["−1",{"vi":"Là ước","en":"Divisor"}],["0",{"vi":"Là ước","en":"Divisor"}]],"alt":{"vi":"Bảng 2 cột, 4 dòng của Ngọc xét ước của −16: −8 ghi là ước; 4 ghi là ước; −1 ghi là ước; 0 ghi là ước.","en":"Two-column, four-row table by Ngoc checking divisors of −16: −8 divisor; 4 divisor; −1 divisor; 0 divisor."}}),
        q("m6-io-divisors-tt10", "m6-integer-ops", 2,
          {"vi":"Trong tập số tự nhiên ℕ, số 6 có 4 ước là 1; 2; 3; 6. Nếu xét trong tập số nguyên ℤ, số lượng ước của 6 đổi thế nào?","en":"In natural numbers ℕ, 6 has 4 divisors: 1, 2, 3, 6. In integers ℤ, how does the number of divisors of 6 change?"},
          {"vi":"Gấp đôi, từ 4 ước lên 8 ước","en":"Doubles, from 4 divisors to 8 divisors"},
          [{"vi":"Vẫn giữ nguyên 4 ước vì 6 là số dương","en":"Stays at 4 divisors since 6 is positive","loi":{"vi":"Cách nghĩ này bỏ sót các ước nguyên âm của 6. Con thử kiểm tra xem 6 có chia hết cho −2 hay −3 không.","en":"This misses negative divisors of 6. Check whether 6 is divisible by −2 or −3."}},
            {"vi":"Tăng lên 5 ước vì chỉ thêm duy nhất số −6","en":"Rises to 5 divisors by adding only −6","loi":{"vi":"Cách nghĩ này mới lấy số đối của 6 mà quên số đối của các ước khác. Con tìm số đối của từng ước trong bốn số ban đầu.","en":"This only took the opposite of 6. Check the opposites of all four original divisors."}},
            {"vi":"Tăng lên 9 ước vì thêm cả bốn số âm và số 0","en":"Rises to 9 divisors by adding negatives and 0","loi":{"vi":"Cách nghĩ này tính nhầm 0 là ước của 6. Con kiểm tra xem ta có chia được cho 0 hay không.","en":"This wrongly counts 0 as a divisor of 6. Check whether division by 0 is allowed."}}],
          {"vi":"Trong ℤ, ngoài 4 ước dương 1; 2; 3; 6 còn có 4 ước âm là −1; −2; −3; −6. Do đó số ước của 6 tăng gấp đôi, từ 4 lên 8 ước.","en":"In ℤ, besides 1, 2, 3, 6 there are four negative divisors −1, −2, −3, −6, doubling the count from 4 to 8."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6TimLoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
