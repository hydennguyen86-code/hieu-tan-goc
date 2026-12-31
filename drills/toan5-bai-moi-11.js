/* Bộ luyện Toán 5 cho các bài mới, phần 11: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-9.test.js.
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
    var kind = /đúng chưa/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan5BaiMoi11Drills = [
    {
      id: "toan5-bm-so-thap-phan-2", title: {"vi":"Toán 5 · Tính với số thập phân (thêm)","en":"Maths 5 · Working with decimals (more)"}, goal: GOAL,
      levels: [
        lv("m5-do-addsub", "Cộng, trừ", "Adding and subtracting"),
        lv("m5-do-muldiv", "Nhân, chia", "Multiplying and dividing")
      ],
      questions: [
        q("m5-do-addsub-de3", "m5-decimal-ops", 1,
          {"vi":"Bảng ghi cân nặng của bốn túi đậu. Chọn hai túi nào thì được vừa đúng 3 kg?","en":"The table shows the masses of four bags of beans. Which two bags make exactly 3 kg?"},
          {"vi":"Đậu xanh và đậu đỏ","en":"Mung beans and red beans"},
          [{"vi":"Đậu đen và đậu nành","en":"Black beans and soybeans","loi":{"vi":"Con cộng phần nguyên trước. Phần thập phân còn thêm vào bao nhiêu nữa?","en":"Add the whole numbers first. How much more do the decimal parts add?"}},
            {"vi":"Đậu xanh và đậu nành","en":"Mung beans and soybeans","loi":{"vi":"Con viết 1,8 thành 1,80 rồi cộng lại xem.","en":"Write 1.8 as 1.80 and add again."}},
            {"vi":"Đậu đen và đậu đỏ","en":"Black beans and red beans","loi":{"vi":"Riêng phần nguyên đã được 3 kg. Hai túi còn phần thập phân nữa không?","en":"The whole numbers alone make 3 kg. Do the bags have decimal parts as well?"}}],
          {"vi":"1,45 + 1,55 = 3,00, tức là 3 kg. Hai túi nào khác cộng lại cũng nặng hơn 3 kg.","en":"1.45 + 1.55 = 3.00, which is 3 kg. Any other two bags weigh more than 3 kg together."},
          {"loai":"bang","cot":[{"vi":"Loại đậu","en":"Bean type"},{"vi":"Cân nặng","en":"Mass"}],"hang":[[{"vi":"Đậu xanh","en":"Mung"},"1,45 kg"],[{"vi":"Đậu đen","en":"Black"},"2,3 kg"],[{"vi":"Đậu đỏ","en":"Red"},"1,55 kg"],[{"vi":"Đậu nành","en":"Soy"},"1,8 kg"]],"alt":{"vi":"Bảng cân nặng 4 túi đậu: Đậu xanh 1,45 kg; Đậu đen 2,3 kg; Đậu đỏ 1,55 kg; Đậu nành 1,8 kg.","en":"Table of 4 bean bags: Mung 1.45 kg, Black 2.3 kg, Red 1.55 kg, Soy 1.8 kg."}}),
        q("m5-do-addsub-de4", "m5-decimal-ops", 3,
          {"vi":"Minh tính 4,7 + 2,65 như trong sơ đồ. Bài làm của Minh đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Minh works out 4.7 + 2.65 as shown. Is Minh’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 3","en":"It goes wrong at step 3"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con ước lượng: gần 5 cộng hơn 2 thì được khoảng bao nhiêu?","en":"Estimate: nearly 5 plus a bit more than 2 is about how much?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Viết thêm chữ số 0 vào cuối phần thập phân thì số có lớn lên không?","en":"Does a 0 at the end of the decimal part make the number bigger?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Con cộng 70 với 65 một lần nữa xem.","en":"Add 70 and 65 once more."}}],
          {"vi":"135 phần trăm là 1 đơn vị và 35 phần trăm, phải nhớ 1 sang phần nguyên: 4 + 2 + 1 = 7. Kết quả đúng là 7,35.","en":"135 hundredths is 1 whole and 35 hundredths, so carry 1 to the whole numbers: 4 + 2 + 1 = 7. The right answer is 7.35."},
          {"loai":"day","o":[{"vi":"4,7 = 4,70","en":"4.7 = 4.70"},{"vi":"70 + 65 = 135 phần trăm","en":"70 + 65 = 135 hundredths"},{"vi":"4 + 2 = 6, viết 6,135","en":"4 + 2 = 6, write 6.135"}],"alt":{"vi":"Sơ đồ ba bước làm của Minh: 4,7 = 4,70; tiếp theo 70 + 65 = 135 phần trăm; tiếp theo 4 + 2 = 6, viết 6,135.","en":"Three-step chain of Minh’s work: 4.7 = 4.70; then 70 + 65 = 135 hundredths; then 4 + 2 = 6, write 6.135."}}),
        q("m5-do-addsub-tt3", "m5-decimal-ops", 0,
          {"vi":"Đổ hết nước trong ba bình vào một cái thùng thì được 4,5 lít. Bảng ghi nước lúc đầu, riêng bình C bị nhoè. Bình C có bao nhiêu lít?","en":"All the water from three jugs fills a bucket with 4.5 litres. The table shows how much was in each, but Jug C is smudged. How much was in Jug C?"},
          {"vi":"1,55 lít","en":"1.55 litres"},
          [{"vi":"2,95 lít","en":"2.95 litres","loi":{"vi":"Đây là nước của bình A và bình B gộp lại. Đề hỏi bình nào?","en":"This is Jug A and Jug B together. Which jug does the question ask about?"}},
            {"vi":"3,15 lít","en":"3.15 litres","loi":{"vi":"Cách này mới bớt đi nước của bình A. Trong thùng còn nước của bình nào nữa?","en":"This takes away only Jug A. Whose water is also in the bucket?"}},
            {"vi":"2,99 lít","en":"2.99 litres","loi":{"vi":"Con đặt tính 1,35 + 1,6 lại, viết 1,6 thành 1,60.","en":"Set out 1.35 + 1.6 again, writing 1.6 as 1.60."}}],
          {"vi":"Bình A và B có 1,35 + 1,6 = 2,95 lít. Bình C có 4,5 − 2,95 = 1,55 lít.","en":"Jugs A and B hold 1.35 + 1.6 = 2.95 litres. Jug C holds 4.5 − 2.95 = 1.55 litres."},
          {"loai":"bang","cot":[{"vi":"Bình nước","en":"Water jug"},{"vi":"Lượng nước","en":"Volume"}],"hang":[[{"vi":"Bình A","en":"Jug A"},"1,35 lít"],[{"vi":"Bình B","en":"Jug B"},"1,6 lít"],[{"vi":"Bình C","en":"Jug C"},"?"],[{"vi":"Tổng cộng","en":"Total"},"4,5 lít"]],"alt":{"vi":"Bảng lượng nước: Bình A 1,35 lít; Bình B 1,6 lít; Bình C dấu hỏi; Tổng cộng 4,5 lít.","en":"Table of volumes: Jug A 1.35 litres, Jug B 1.6 litres, Jug C ?, Total 4.5 litres."}}),
        q("m5-do-addsub-tt4", "m5-decimal-ops", 2,
          {"vi":"Mực nước trong bể từ 1,45 m dâng lên 2,2 m sau trận mưa, tức là dâng 0,75 m. Nếu lúc đầu mực nước thấp hơn 0,3 m mà sau mưa vẫn tới 2,2 m thì nước dâng bao nhiêu mét?","en":"The water in a tank goes up from 1.45 m to 2.2 m after rain, a rise of 0.75 m. If it had started 0.3 m lower and still reached 2.2 m, how much would it have risen?"},
          {"vi":"1,05 m","en":"1.05 m"},
          [{"vi":"0,45 m","en":"0.45 m","loi":{"vi":"Bắt đầu từ thấp hơn mà vẫn lên tới chỗ cũ. Nước phải dâng nhiều hơn hay ít hơn?","en":"It starts lower and ends at the same place. Must it rise more or less?"}},
            {"vi":"1,15 m","en":"1.15 m","loi":{"vi":"Đây là mực nước lúc đầu trong chuyện mới. Đề hỏi nước dâng thêm bao nhiêu.","en":"This is the new starting level. The question asks how much it rises."}},
            {"vi":"0,78 m","en":"0.78 m","loi":{"vi":"0,3 là 3 phần mười. Con xem 3 đã được cộng vào đúng hàng chưa.","en":"0.3 is 3 tenths. Check which place the 3 was added to."}}],
          {"vi":"Lúc đầu thấp hơn 0,3 m thì phải dâng thêm 0,3 m nữa: 0,75 + 0,3 = 1,05 m. Thử lại: 1,15 + 1,05 = 2,2 m.","en":"Starting 0.3 m lower means rising 0.3 m more: 0.75 + 0.3 = 1.05 m. Check: 1.15 + 1.05 = 2.2 m."}),
        q("m5-do-muldiv-de3", "m5-decimal-ops", 2,
          {"vi":"Bảng ghi kết quả bốn phép nhân. Không đặt tính, chỉ ước lượng, phép nhân nào chắc chắn đặt sai dấu phẩy?","en":"The table shows the answers to four multiplications. Without working them out, just by estimating, which one surely has the decimal point in the wrong place?"},
          {"vi":"Phép nhân C","en":"Multiplication C"},
          [{"vi":"Phép nhân A","en":"Multiplication A","loi":{"vi":"3 nhân 4 được bao nhiêu? Kết quả trong bảng có gần số ấy không?","en":"What is 3 times 4? Is the answer in the table near that?"}},
            {"vi":"Phép nhân B","en":"Multiplication B","loi":{"vi":"Kết quả không có dấu phẩy, vì phần thập phân bằng 0. Con ước lượng xem có hợp không.","en":"There is no decimal point because the decimal part is 0. Does the size look right?"}},
            {"vi":"Phép nhân D","en":"Multiplication D","loi":{"vi":"1,8 gần 2 hay gần 1? Con ước lượng lại xem.","en":"Is 1.8 near 2 or near 1? Estimate again."}}],
          {"vi":"4,15 hơn 4 một chút nên nhân 3 chỉ được hơn 12 một chút, không thể là 124,5. Kết quả đúng là 12,45.","en":"4.15 is a little more than 4, so times 3 is a little more than 12. It cannot be 124.5. The right answer is 12.45."},
          {"loai":"bang","cot":[{"vi":"Phép","en":"No."},{"vi":"Kết quả","en":"Answer"}],"hang":[["A",{"vi":"3,2 × 4 = 12,8","en":"3.2 × 4 = 12.8"}],["B",{"vi":"2,5 × 6 = 15","en":"2.5 × 6 = 15"}],["C",{"vi":"4,15 × 3 = 124,5","en":"4.15 × 3 = 124.5"}],["D",{"vi":"1,8 × 5 = 9","en":"1.8 × 5 = 9"}]],"alt":{"vi":"Bảng bốn phép nhân: A, 3,2 × 4 = 12,8; B, 2,5 × 6 = 15; C, 4,15 × 3 = 124,5; D, 1,8 × 5 = 9.","en":"Table of four multiplications: A, 3.2 × 4 = 12.8; B, 2.5 × 6 = 15; C, 4.15 × 3 = 124.5; D, 1.8 × 5 = 9."}}),
        q("m5-do-muldiv-de4", "m5-decimal-ops", 0,
          {"vi":"3 quyển truyện nặng bằng nhau và 1 quyển vở nặng 0,45 kg, tất cả nặng 2,55 kg. Lan tìm cân nặng một quyển truyện như trong sơ đồ. Bài làm của Lan đúng chưa? Nếu chưa thì sai từ bước nào?","en":"3 storybooks of equal mass and one 0.45 kg notebook weigh 2.55 kg together. Lan finds the mass of one storybook as shown. Is Lan’s work right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Bỏ quyển vở ra khỏi cân thì trên cân còn những gì?","en":"Take the notebook off the scales. What is left?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Con lấy kết quả của ô này nhân 3 xem có ra lại số trước không.","en":"Multiply this box’s answer by 3. Do you get the number before it back?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Con cộng cả bốn quyển lại xem có đủ 2,55 kg không.","en":"Add up all four books. Do they make 2.55 kg?"}}],
          {"vi":"Bớt quyển vở, 3 quyển truyện nặng 2,1 kg, mỗi quyển 0,7 kg. Thử lại thấy đủ 2,55 kg nên cả ba bước đều đúng.","en":"Without the notebook, 3 storybooks weigh 2.1 kg, so 0.7 kg each. The check gives 2.55 kg, so all three steps are right."},
          {"loai":"day","o":[{"vi":"2,55 − 0,45 = 2,1 (kg)","en":"2.55 − 0.45 = 2.1 (kg)"},{"vi":"2,1 : 3 = 0,7 (kg)","en":"2.1 ÷ 3 = 0.7 (kg)"},{"vi":"Thử: 0,7 × 3 + 0,45 = 2,55","en":"Check: 0.7 × 3 + 0.45 = 2.55"}],"alt":{"vi":"Sơ đồ ba bước làm của Lan: 2,55 − 0,45 = 2,1 (kg); tiếp theo 2,1 : 3 = 0,7 (kg); tiếp theo Thử: 0,7 × 3 + 0,45 = 2,55.","en":"Three-step chain of Lan’s work: 2.55 − 0.45 = 2.1 (kg); then 2.1 ÷ 3 = 0.7 (kg); then Check: 0.7 × 3 + 0.45 = 2.55."}}),
        q("m5-do-muldiv-tt3", "m5-decimal-ops", 3,
          {"vi":"Bảng ghi hai loại hộp mứt. Trong mỗi hộp, các hũ nặng bằng nhau. Một hũ ở hộp nào nhẹ hơn, và nhẹ hơn bao nhiêu?","en":"The table shows two kinds of jam box. All the jars in one box have the same mass. Which box has the lighter jar, and by how much?"},
          {"vi":"Hộp lớn, nhẹ hơn 0,05 kg","en":"The large box, by 0.05 kg"},
          [{"vi":"Hộp nhỏ, nhẹ hơn 0,65 kg","en":"The small box, by 0.65 kg","loi":{"vi":"Đây là so cả hai hộp với nhau. Số hũ trong hai hộp có bằng nhau không?","en":"This compares the whole boxes. Do they hold the same number of jars?"}},
            {"vi":"Hộp lớn, nhẹ hơn 0,5 kg","en":"The large box, by 0.5 kg","loi":{"vi":"Con viết cân nặng mỗi hũ với hai chữ số sau dấu phẩy rồi trừ lại.","en":"Write each jar’s mass with two decimal places, then subtract again."}},
            {"vi":"Hộp nhỏ, nhẹ hơn 0,05 kg","en":"The small box, by 0.05 kg","loi":{"vi":"Hai hũ hơn kém nhau đúng chừng ấy. Con xem lại hũ nào có số bé hơn.","en":"The gap is right. Check again which jar has the smaller number."}}],
          {"vi":"Một hũ ở hộp nhỏ nặng 3,6 : 4 = 0,9 kg, ở hộp lớn 4,25 : 5 = 0,85 kg. Hũ ở hộp lớn nhẹ hơn 0,9 − 0,85 = 0,05 kg.","en":"A jar in the small box is 3.6 ÷ 4 = 0.9 kg, and in the large box 4.25 ÷ 5 = 0.85 kg. The large box’s jar is 0.9 − 0.85 = 0.05 kg lighter."},
          {"loai":"bang","cot":[{"vi":"Loại hộp","en":"Pack"},{"vi":"Số hũ","en":"Jars"},{"vi":"Tổng cân","en":"Total"}],"hang":[[{"vi":"Hộp nhỏ","en":"Small"},"4","3,6 kg"],[{"vi":"Hộp lớn","en":"Large"},"5","4,25 kg"]],"alt":{"vi":"Bảng 2 loại hộp mứt: Hộp nhỏ 4 hũ tổng 3,6 kg; Hộp lớn 5 hũ tổng 4,25 kg.","en":"Table of 2 jam packs: Small has 4 jars totalling 3.6 kg; Large has 5 jars totalling 4.25 kg."}}),
        q("m5-do-muldiv-tt4", "m5-decimal-ops", 1,
          {"vi":"Thùng hàng có 8 viên gạch, mỗi viên 1,25 kg, tất cả nặng 10 kg. Nếu thay bằng 16 viên gạch nhỏ, mỗi viên chỉ nặng bằng một nửa viên cũ, thì tất cả nặng bao nhiêu?","en":"A crate has 8 bricks of 1.25 kg each, 10 kg in all. If they are swapped for 16 small bricks, each half as heavy as an old one, how much do they weigh in all?"},
          {"vi":"10 kg","en":"10 kg"},
          [{"vi":"20 kg","en":"20 kg","loi":{"vi":"Số viên nhiều gấp đôi. Còn cân nặng mỗi viên thì sao?","en":"There are twice as many bricks. What about the mass of each one?"}},
            {"vi":"5 kg","en":"5 kg","loi":{"vi":"Mỗi viên nhẹ đi một nửa. Số viên có giữ nguyên không?","en":"Each brick is half as heavy. Does the number of bricks stay the same?"}},
            {"vi":"18 kg","en":"18 kg","loi":{"vi":"Cách này cộng thêm 8. Đó là 8 viên hay 8 kg?","en":"This adds 8. Is that 8 bricks or 8 kg?"}}],
          {"vi":"Mỗi viên nhỏ nặng 1,25 : 2 = 0,625 kg, 16 viên nặng 0,625 × 16 = 10 kg. Hai viên nhỏ nặng bằng một viên cũ nên tổng không đổi.","en":"Each small brick is 1.25 ÷ 2 = 0.625 kg, and 16 of them are 0.625 × 16 = 10 kg. Two small bricks weigh the same as one old brick, so the total stays the same."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi11Drills };
})(typeof window === 'undefined' ? globalThis : window);
