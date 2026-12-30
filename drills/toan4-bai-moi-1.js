/* Bộ luyện Toán 4 cho các bài mới, phần 1: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-1.test.js.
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
    var kind = /Nhận xét nào đúng|ghi chưa đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan4BaiMoi1Drills = [
    {
      id: "toan4-bm-cong-phan-so", title: {"vi":"Toán 4 · Cộng, trừ phân số","en":"Maths 4 · Adding and subtracting fractions"}, goal: GOAL,
      levels: [
        lv("m4-af-same", "Cùng mẫu số", "Same denominator"),
        lv("m4-af-diff", "Khác mẫu số", "Different denominators")
      ],
      questions: [
        q("m4-af-same-de1", "m4-add-fractions", 1,
          {"vi":"Bảng ghi phần quyển vở Chi viết trong ba ngày. Sau ba ngày, Chi còn lại mấy phần quyển vở chưa viết?","en":"The table shows the fraction of a notebook Chi wrote in three days. What fraction of the notebook is still blank?"},
          {"vi":"2/11 quyển vở","en":"2/11 of the book"},
          [{"vi":"9/11 quyển vở","en":"9/11 of the book","loi":{"vi":"Số này là phần quyển vở Chi đã viết xong, chưa phải phần còn trống. Thử vẽ một băng gồm 11 phần bằng nhau để đếm phần chưa tô.","en":"This is the written part, not the blank part left. Picture an 11-part strip and count the shaded versus blank parts."}},
            {"vi":"9/33 quyển vở","en":"9/33 of the book","loi":{"vi":"Cách này đã cộng cả các mẫu số với nhau. Khi ghép thêm phần viết trong cùng quyển vở, cỡ mỗi phần có bị chia nhỏ hơn không?","en":"This added the denominators together too. Does writing more pages change the size of each eleventh of the notebook?"}},
            {"vi":"4/11 quyển vở","en":"4/11 of the book","loi":{"vi":"Số này mới tính phần vở của hai ngày đầu, bỏ sót một ngày trong bảng. Hãy cộng đủ cả ba ngày rồi tìm phần còn lại.","en":"This used only two days and left one day out. Include all three days in the table before finding what remains."}}],
          {"vi":"Tổng phần vở đã viết là 3/11 + 4/11 + 2/11 = 9/11 quyển. Phần chưa viết là 11/11 − 9/11 = 2/11 quyển vở.","en":"Written fraction is 3/11 + 4/11 + 2/11 = 9/11. Blank fraction left is 11/11 − 9/11 = 2/11 of the book."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Phần đã viết","en":"Part used"}],"hang":[[{"vi":"Thứ Hai","en":"Monday"},"3/11"],[{"vi":"Thứ Ba","en":"Tuesday"},"4/11"],[{"vi":"Thứ Tư","en":"Wednesday"},"2/11"]],"alt":{"vi":"Bảng phần quyển vở Chi viết: Thứ Hai 3/11, Thứ Ba 4/11, Thứ Tư 2/11.","en":"Table of notebook fractions Chi wrote: Monday 3/11, Tuesday 4/11, Wednesday 2/11."}}),
        q("m4-af-same-de2", "m4-add-fractions", 3,
          {"vi":"Một giờ học thủ công chia thành 12 phần bằng nhau. Cả lớp dùng tất cả 11/12 giờ cho hai việc cắt giấy và dán hình, trong đó dán hình hết 4/12 giờ. Việc cắt giấy hết bao nhiêu phần giờ?","en":"A 1-hour craft class is split into 12 equal parts. The class spends 11/12 hour in all on cutting and gluing, with 4/12 hour on gluing. How long is cutting?"},
          {"vi":"7/12 giờ","en":"7/12 hour"},
          [{"vi":"15/12 giờ","en":"15/12 hour","loi":{"vi":"Cách này cộng tổng thời gian với thời gian một việc nên vượt quá 1 giờ. Thử cộng lại hai việc xem có khớp tổng không.","en":"This added the total time and one task, giving over 1 hour. Check backwards by adding both tasks to match the total."}},
            {"vi":"8/12 giờ","en":"8/12 hour","loi":{"vi":"Số này lấy trọn 1 giờ để trừ đi, nhưng cả hai việc không chiếm hết trọn 1 giờ. Xem lại tổng thời gian của hai việc.","en":"This subtracted from a full hour, yet both tasks together took less than a full hour. Check their combined time."}},
            {"vi":"1/12 giờ","en":"1/12 hour","loi":{"vi":"Số này là phần thời gian còn dư của cả giờ học chứ không phải thời gian cắt giấy. Tách tổng hai việc thành hai phần.","en":"This is the leftover part of the hour, not the cutting time. Split the combined time of the two tasks."}}],
          {"vi":"Thời gian cắt giấy bằng tổng thời gian hai việc trừ thời gian dán hình: 11/12 − 4/12 = 7/12 giờ.","en":"Cutting time is the combined time minus gluing time: 11/12 − 4/12 = 7/12 hour."}),
        q("m4-af-same-tt1", "m4-add-fractions", 0,
          {"vi":"Trong ngày hội thể thao, Linh uống hết 5/8 bình nước buổi sáng và 6/8 bình nước cùng cỡ buổi chiều. Cả ngày Linh uống hết mấy phần bình nước?","en":"On sports day, Linh drinks 5/8 of a water bottle in the morning and 6/8 of an identical bottle in the afternoon. How much water in all?"},
          {"vi":"11/8 bình nước","en":"11/8 bottles"},
          [{"vi":"11/16 bình nước","en":"11/16 bottles","loi":{"vi":"Cách này cộng cả hai mẫu số lại nên kết quả còn bé hơn 1 bình. Giữ nguyên cỡ mỗi phần khi gộp hai lượng nước cùng mẫu.","en":"This added the denominators, making the sum less than 1 bottle. Keep the part size unchanged when combining eighths."}},
            {"vi":"1/8 bình nước","en":"1/8 bottle","loi":{"vi":"Số này là phần chênh lệch giữa buổi chiều và buổi sáng, không phải tổng cả ngày. Đọc lại câu hỏi xem cần gộp hay so sánh.","en":"This is the difference between afternoon and morning, not the daily total. Check whether the question asks to combine."}},
            {"vi":"8/8 bình nước","en":"8/8 bottle","loi":{"vi":"Số này dừng lại ở đúng 1 bình đầy, nhưng Linh uống nhiều hơn 1 bình. Thử đếm tất cả các phần tám ở cả hai buổi.","en":"This stops at 1 full bottle, yet Linh drank more than one bottle. Count all the eighths from both times."}}],
          {"vi":"Hai phân số cùng mẫu 8 nên cộng tử số và giữ nguyên mẫu số: 5/8 + 6/8 = 11/8 bình nước (nhiều hơn 1 bình).","en":"Both fractions are eighths, so add numerators and keep the denominator: 5/8 + 6/8 = 11/8 bottles (more than 1 bottle)."}),
        q("m4-af-same-tt2", "m4-add-fractions", 2,
          {"vi":"Linh nối đoạn ruy băng 2/9 m với đoạn 5/9 m, được 7/9 m. Nếu đoạn thứ nhất dài 5/9 m, đoạn thứ hai vẫn 5/9 m, thì cả hai so với 1 m thế nào?","en":"Linh joins a 2/9 m ribbon to a 5/9 m ribbon and gets 7/9 m. If the first is 5/9 m instead and the second is still 5/9 m, how does the total compare with 1 m?"},
          {"vi":"Dài hơn 1 m, dư 1/9 m","en":"Longer than 1 m, by 1/9 m"},
          [{"vi":"Vừa đúng 1 m, không dư","en":"Exactly 1 m, none over","loi":{"vi":"Con cộng hai tử số rồi so với 9/9. Có khớp nhau không?","en":"Add the two numerators and compare with 9/9. Do they match?"}},
            {"vi":"Ngắn hơn 1 m, thiếu 1/9 m","en":"Shorter than 1 m, by 1/9 m","loi":{"vi":"Mỗi đoạn đều dài hơn nửa mét. Con nghĩ xem hai đoạn như thế nối lại sẽ ra sao.","en":"Each piece is longer than half a metre. Think what happens when you join two of them."}},
            {"vi":"Dài hơn 1 m, dư 3/9 m","en":"Longer than 1 m, by 3/9 m","loi":{"vi":"3/9 là phần đoạn thứ nhất dài thêm. Lúc đầu hai đoạn đã đủ 1 m chưa?","en":"3/9 is how much longer the first piece became. Did the two pieces reach 1 m at the start?"}}],
          {"vi":"Cả hai đoạn dài 5/9 + 5/9 = 10/9 m. 1 m là 9/9 m, nên dài hơn 1 m là 1/9 m.","en":"Together they are 5/9 + 5/9 = 10/9 m. 1 m is 9/9 m, so the total is 1/9 m longer than 1 m."}),
        q("m4-af-diff-de1", "m4-add-fractions", 2,
          {"vi":"Bảng ghi phần vườn trường trồng ba loại rau. Tổng phần trồng rau cải và cà rốt nhiều hơn phần trồng hành lá mấy phần khu vườn?","en":"The table shows fractions of a school garden planted with three crops. By how much do greens and carrots together exceed onions?"},
          {"vi":"7/12 khu vườn","en":"7/12 of the garden"},
          [{"vi":"11/12 khu vườn","en":"11/12 of the garden","loi":{"vi":"Số này đã gộp cả ba loại rau lại với nhau. Đọc lại câu hỏi xem loại rau nào cần đem so sánh hiệu.","en":"This combined all three crops together. Re-read which crop is being subtracted for the comparison."}},
            {"vi":"5/12 khu vườn","en":"5/12 of the garden","loi":{"vi":"Cách này đổi mẫu số nhưng giữ nguyên tử số ban đầu. Khi chia nhỏ mỗi phần cho cùng cỡ, số phần tô màu cũng phải nhân theo.","en":"This changed the denominators without scaling the numerators. When each part splits smaller, the shaded count scales up too."}},
            {"vi":"3/12 khu vườn","en":"3/12 of the garden","loi":{"vi":"Số này mới so sánh một loại rau với hành lá, bỏ quên loại rau còn lại trong tổng. Kiểm tra đủ các loại rau đề nêu.","en":"This compared only one crop against onions, leaving the other crop out. Include both crops named in the sum."}}],
          {"vi":"Đổi 1/3 = 4/12 và 1/6 = 2/12. Tổng rau cải và cà rốt là 4/12 + 5/12 = 9/12; nhiều hơn hành lá 9/12 − 2/12 = 7/12 khu vườn.","en":"Convert 1/3 = 4/12 and 1/6 = 2/12. Greens plus carrots is 4/12 + 5/12 = 9/12; subtracting onions gives 9/12 − 2/12 = 7/12."},
          {"loai":"bang","cot":[{"vi":"Loại rau","en":"Crop"},{"vi":"Phần vườn","en":"Garden part"}],"hang":[[{"vi":"Rau cải","en":"Greens"},"1/3"],[{"vi":"Cà rốt","en":"Carrots"},"5/12"],[{"vi":"Hành lá","en":"Onions"},"1/6"]],"alt":{"vi":"Bảng phần vườn trồng rau: Rau cải 1/3, Cà rốt 5/12, Hành lá 1/6.","en":"Table of garden fractions: Greens 1/3, Carrots 5/12, Onions 1/6."}}),
        q("m4-af-diff-de2", "m4-add-fractions", 0,
          {"vi":"Trong buổi sinh hoạt 1 giờ, Quân dành 1/4 giờ khởi động và 3/8 giờ vẽ tranh. Quân tìm phần giờ còn lại theo ba bước trong hình. Nhận xét nào đúng?","en":"In a 1-hour club session, Quan spends 1/4 hour warming up and 3/8 hour drawing. Quan finds the time left in three steps shown. Which statement is true?"},
          {"vi":"Bước giữa sai vì đã cộng hai mẫu số","en":"Step 2 is wrong: the denominators were added"},
          [{"vi":"Quân làm đúng hết cả ba bước tính","en":"Quan did all three of the steps correctly","loi":{"vi":"Thử xem 5/16 có lớn hơn 3/8 hay lại bé hơn chính phần vẽ tranh ban đầu. Kiểm tra kĩ từng phép tính trong hình.","en":"Check whether 5/16 is larger than 3/8 or actually smaller than the drawing time alone. Inspect each step carefully."}},
            {"vi":"Bước đầu sai vì 1/4 phải đổi ra 1/8","en":"Step 1 is wrong: 1/4 is the same as 1/8","loi":{"vi":"Nếu chia đôi mỗi phần tư thành phần tám thì số phần lấy cũng gấp đôi. Kiểm tra lại một phần tư bằng mấy phần tám.","en":"Splitting each quarter into two eighths also doubles the count of parts. Recheck how many eighths make one quarter."}},
            {"vi":"Bước cuối sai vì phải cộng thêm 1 giờ","en":"Step 3 is wrong: 1 hour must be added","loi":{"vi":"Tìm thời gian còn lại trong 1 giờ thì không thể cộng thêm 1 giờ nữa. Hãy rà lại phép cộng hai phân số cùng mẫu.","en":"Finding time left in 1 hour cannot mean adding another hour. Re-check the addition of like fractions."}}],
          {"vi":"Bước đầu đổi 1/4 = 2/8 đúng, nhưng bước giữa cộng cả hai mẫu số (8 + 8 = 16) là sai; đúng phải là 2/8 + 3/8 = 5/8 giờ.","en":"Step 1 (1/4 = 2/8) is right, but Step 2 wrongly added both denominators (8 + 8 = 16); it should be 2/8 + 3/8 = 5/8 hour."},
          {"loai":"day","o":[{"vi":"Đổi 1/4 = 2/8 giờ","en":"Change 1/4 = 2/8 h"},{"vi":"Tổng: 2/8 + 3/8 = 5/16 giờ","en":"Used: 2/8 + 3/8 = 5/16 h"},{"vi":"Còn: 16/16 − 5/16 = 11/16 giờ","en":"Left: 16/16 − 5/16 = 11/16 h"}],"alt":{"vi":"Ba bước làm của Quân: Đổi 1/4 giờ = 2/8 giờ; Đã dùng 2/8 + 3/8 = 5/16 giờ; Còn lại 16/16 − 5/16 = 11/16 giờ.","en":"Quan’s three steps: Change 1/4 h = 2/8 h; Used 2/8 + 3/8 = 5/16 h; Left 16/16 − 5/16 = 11/16 h."}}),
        q("m4-af-diff-tt1", "m4-add-fractions", 3,
          {"vi":"Trong bếp có 5/8 chai dầu ăn. Bữa trưa cả nhà dùng hết 1/4 chai. Sau bữa trưa còn lại mấy phần chai dầu ăn?","en":"A kitchen has 5/8 of a bottle of cooking oil. The family uses 1/4 of a bottle for lunch. What fraction of the bottle is left?"},
          {"vi":"3/8 chai dầu","en":"3/8 of a bottle"},
          [{"vi":"4/8 chai dầu","en":"4/8 of a bottle","loi":{"vi":"Cách này đổi mẫu số nhưng quên đổi tử số. Con chia đôi một phần tư xem được mấy phần tám.","en":"This changed the denominator but not the numerator. Split one quarter in half and see how many eighths you get."}},
            {"vi":"7/8 chai dầu","en":"7/8 of a bottle","loi":{"vi":"Kết quả này lại nhiều dầu hơn lúc đầu, trong khi dầu đã được lấy ra nấu ăn. Xem lại phép tính phù hợp với việc dùng bớt.","en":"This gives more oil than at the start, even though oil was used. Check whether oil increased or decreased."}},
            {"vi":"1/8 chai dầu","en":"1/8 of a bottle","loi":{"vi":"Cách này đổi 1/4 thành nửa chai nên trừ đi quá nhiều. Hãy vẽ băng 8 ô rồi tô đúng một phần tư băng để kiểm tra.","en":"This treated 1/4 as half a bottle and took too much away. Sketch an 8-part strip to check one quarter."}}],
          {"vi":"Đổi 1/4 = 2/8 để cùng mẫu số 8. Phần dầu còn lại là 5/8 − 2/8 = 3/8 chai dầu.","en":"Convert 1/4 = 2/8 to share denominator 8. The oil left is 5/8 − 2/8 = 3/8 of a bottle."}),
        q("m4-af-diff-tt2", "m4-add-fractions", 1,
          {"vi":"Thứ Bảy bác thợ lát 1/5 sân gạch, Chủ nhật lát 3/10 sân nên hai ngày xong 5/10 sân. Nếu thứ Bảy bác lát 2/5 sân còn Chủ nhật vẫn 3/10 sân thì hai ngày lát được mấy phần sân?","en":"A tiler lays 1/5 of a yard on Saturday and 3/10 on Sunday, totalling 5/10. If Saturday becomes 2/5 while Sunday stays 3/10, what fraction is tiled in two days?"},
          {"vi":"7/10 sân gạch","en":"7/10 of the yard"},
          [{"vi":"6/10 sân gạch","en":"6/10 of the yard","loi":{"vi":"Cách này nghĩ tăng thêm 1/5 chỉ làm tổng tăng thêm 1/10. Hãy đổi phần thứ Bảy mới sang mẫu số 10 rồi cộng lại.","en":"This treated an extra 1/5 as only 1/10 more. Convert the new Saturday fraction to tenths before adding."}},
            {"vi":"5/15 sân gạch","en":"5/15 of the yard","loi":{"vi":"Cách này cộng thẳng hai tử số và hai mẫu số khi hai phân số chưa cùng cỡ phần. Chia lại cho cùng mẫu số trước khi cộng.","en":"This added numerators and denominators directly before matching part sizes. Make both fractions share one denominator first."}},
            {"vi":"10/10 sân gạch","en":"10/10 of the yard","loi":{"vi":"Cách này nhân đôi tổng cả hai ngày, nhưng chỉ có ngày thứ Bảy tăng gấp đôi còn Chủ nhật giữ nguyên. Tính riêng từng ngày rồi gộp.","en":"This doubled the two-day total, yet only Saturday doubled while Sunday stayed the same. Add the two days separately."}}],
          {"vi":"Đổi 2/5 = 4/10. Tổng hai ngày là 4/10 + 3/10 = 7/10 sân gạch (tăng thêm 2/10 so với 5/10 ban đầu).","en":"Convert 2/5 = 4/10. Two-day total is 4/10 + 3/10 = 7/10 of the yard (2/10 more than the original 5/10)."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
