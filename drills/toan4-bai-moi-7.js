/* Bộ luyện Toán 4 cho các bài mới, phần 7: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-5.test.js.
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

  KL.toan4BaiMoi7Drills = [
    {
      id: "toan4-bm-so-phan-so", title: {"vi":"Toán 4 · So sánh phân số","en":"Maths 4 · Comparing fractions"}, goal: GOAL,
      levels: [
        lv("m4-cf-equal", "Phân số bằng nhau, rút gọn", "Equal and simplest fractions"),
        lv("m4-cf-compare", "So sánh hai phân số", "Compare two fractions")
      ],
      questions: [
        q("m4-cf-equal-de1", "m4-compare-fractions", 1,
          {"vi":"Bốn bạn tô bốn băng giấy dài bằng nhau. Bảng ghi số phần đã tô. Hai bạn nào tô được bằng nhau?","en":"Four pupils colour four paper strips of the same length. The table shows the parts coloured. Which two coloured the same amount?"},
          {"vi":"Huy và Vy","en":"Huy and Vy"},
          [{"vi":"Huy và Quân","en":"Huy and Quan","loi":{"vi":"Cả hai tô 6 phần. Nhưng mỗi phần của hai bạn có to bằng nhau không?","en":"Both coloured 6 parts. But are their parts the same size?"}},
            {"vi":"Vy và Trà","en":"Vy and Tra","loi":{"vi":"Con thử rút gọn 4/6 và 8/10. Có ra cùng một phân số không?","en":"Simplify 4/6 and 8/10. Do you get the same fraction?"}},
            {"vi":"Quân và Trà","en":"Quan and Tra","loi":{"vi":"Quân tô đúng một nửa băng giấy. Còn Trà tô hơn hay kém một nửa?","en":"Quan coloured exactly half. Did Tra colour more or less than half?"}}],
          {"vi":"Huy tô 6/9 = 2/3 băng giấy; Vy tô 4/6 = 2/3 băng giấy. Quân tô 6/12 = 1/2 và Trà tô 8/10 = 4/5. Vậy Huy và Vy tô bằng nhau.","en":"Huy shaded 6/9 = 2/3 and Vy shaded 4/6 = 2/3. Quan shaded 6/12 = 1/2 and Tra shaded 8/10 = 4/5, so Huy and Vy match."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Pupil"},{"vi":"Phần tô","en":"Shaded"},{"vi":"Chia ra","en":"Parts"}],"hang":[["Huy","6","9"],["Vy","4","6"],["Quân","6","12"],["Trà","8","10"]],"alt":{"vi":"Bảng bốn bạn tô băng giấy bằng nhau: Huy tô 6 trên 9 phần, Vy tô 4 trên 6 phần, Quân tô 6 trên 12 phần, Trà tô 8 trên 10 phần.","en":"Table of four equal strips: Huy shaded 6 of 9 parts, Vy 4 of 6 parts, Quan 6 of 12 parts, and Tra 8 of 10 parts."}}),
        q("m4-cf-equal-de2", "m4-compare-fractions", 3,
          {"vi":"Khôi rút gọn 18/24 như trong sơ đồ. Bài làm của Khôi đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Khoi simplifies 18/24 as shown. Is Khoi’s work right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"18 có chia hết cho 6 không? Con tính lại xem.","en":"Can 18 be divided by 6 with nothing left? Work it out again."}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Tử chia cho 6 thì mẫu phải chia cho mấy?","en":"If the top is divided by 6, what must the bottom be divided by?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"3 và 4 có cùng chia hết cho số nào lớn hơn 1 không?","en":"Is there a number above 1 that divides both 3 and 4?"}}],
          {"vi":"Cả 18 và 24 đều chia hết cho 6: 18 : 6 = 3 và 24 : 6 = 4. Vì 3 và 4 không cùng chia hết cho số nào lớn hơn 1 nên 3/4 đã tối giản.","en":"Both 18 and 24 divide by 6: 18 ÷ 6 = 3 and 24 ÷ 6 = 4. Since 3 and 4 share no factor above 1, 3/4 is in simplest form."},
          {"loai":"day","o":[{"vi":"Tử: 18 : 6 = 3","en":"Top: 18 ÷ 6 = 3"},{"vi":"Mẫu: 24 : 6 = 4","en":"Bottom: 24 ÷ 6 = 4"},{"vi":"Vậy 18/24 = 3/4","en":"So 18/24 = 3/4"}],"alt":{"vi":"Sơ đồ ba bước làm của Khôi: Tử: 18 : 6 = 3; tiếp theo Mẫu: 24 : 6 = 4; tiếp theo Vậy 18/24 = 3/4.","en":"Three-step chain of Khoi’s work: Top: 18 ÷ 6 = 3; then Bottom: 24 ÷ 6 = 4; then So 18/24 = 3/4."}}),
        q("m4-cf-equal-tt1", "m4-compare-fractions", 0,
          {"vi":"Mẹ cắt ổ bánh bông lan thành 12 miếng bằng nhau, cả nhà ăn hết 9 miếng. Phần bánh đã ăn viết gọn nhất là phân số nào?","en":"Mum cuts a sponge cake into 12 equal slices and the family eats 9 slices. What is the eaten part in simplest form?"},
          {"vi":"3/4 ổ bánh","en":"3/4 of the cake"},
          [{"vi":"1/4 ổ bánh","en":"1/4 of the cake","loi":{"vi":"Đây là phần bánh còn lại. Đề hỏi phần nào?","en":"This is the part left over. Which part does the question ask for?"}},
            {"vi":"3/6 ổ bánh","en":"3/6 of the cake","loi":{"vi":"9 và 12 cùng bớt 6 thì ra 3 và 6. Bớt như vậy có giữ nguyên phân số không?","en":"Taking 6 from both 9 and 12 gives 3 and 6. Does that keep the fraction the same?"}},
            {"vi":"6/9 ổ bánh","en":"6/9 of the cake","loi":{"vi":"9 và 12 cùng bớt 3 thì ra 6 và 9. Con thử chia cả hai cho cùng một số.","en":"Taking 3 from both 9 and 12 gives 6 and 9. Try dividing both by the same number."}}],
          {"vi":"Phần bánh đã ăn là 9/12 ổ bánh. Chia cả tử số và mẫu số cho 3: 9 : 3 = 3 và 12 : 3 = 4, được phân số tối giản 3/4.","en":"The eaten part is 9/12 of the cake. Dividing both by 3 gives 9 ÷ 3 = 3 and 12 ÷ 3 = 4, so the simplest form is 3/4."}),
        q("m4-cf-equal-tt2", "m4-compare-fractions", 2,
          {"vi":"Bảng ghi số bi trong hộp. Bỏ thêm số bi đỏ mới vào thì bi xanh chiếm mấy phần số bi cả hộp? Con viết phân số gọn nhất.","en":"The table shows the marbles for a box. Once the new red ones go in, what fraction of all the marbles is blue? Use the simplest fraction."},
          {"vi":"1/2 số bi","en":"1/2 of the marbles"},
          [{"vi":"2/3 số bi","en":"2/3 of the marbles","loi":{"vi":"Đây là lúc chưa bỏ thêm bi. Bây giờ cả hộp có mấy viên?","en":"This was before the new marbles went in. How many are there in the box now?"}},
            {"vi":"10/15 số bi","en":"10/15 of the marbles","loi":{"vi":"Con đếm lại cả hộp: có tính số bi đỏ mới chưa?","en":"Count the whole box again. Are the new red ones included?"}},
            {"vi":"1/4 số bi","en":"1/4 of the marbles","loi":{"vi":"5 viên đỏ là một nhóm bi đỏ. Đề hỏi màu nào so với cả hộp?","en":"5 is one group of red marbles. Which colour does the question ask about?"}}],
          {"vi":"Cả hộp có 10 + 5 + 5 = 20 viên. Bi xanh chiếm 10/20, chia cả tử và mẫu cho 10 được 1/2.","en":"The box now has 10 + 5 + 5 = 20 marbles. Blue is 10/20. Divide top and bottom by 10 to get 1/2."},
          {"loai":"bang","cot":[{"vi":"Loại bi","en":"Marbles"},{"vi":"Số viên","en":"Count"}],"hang":[[{"vi":"Bi xanh","en":"Blue"},"10"],[{"vi":"Bi đỏ cũ","en":"Old red"},"5"],[{"vi":"Đỏ thêm","en":"Added red"},"5"]],"alt":{"vi":"Bảng số bi trong hộp: Bi xanh 10 viên, Bi đỏ cũ 5 viên, Đỏ thêm 5 viên.","en":"Table of marbles in the box: Blue 10, Old red 5, Added red 5."}}),
        q("m4-cf-compare-de1", "m4-compare-fractions", 2,
          {"vi":"Bảng ghi số vòng sân mỗi bạn chạy được trong một phút. Bạn nào chạy được xa nhất?","en":"The table shows the laps each pupil ran in one minute. Who ran the farthest?"},
          {"vi":"Sơn","en":"Son"},
          [{"vi":"Việt","en":"Viet","loi":{"vi":"Việt còn thiếu 1/8 mới đủ một vòng. Có bạn nào chạy hơn một vòng không?","en":"Viet is 1/8 short of a full lap. Did anyone run more than one lap?"}},
            {"vi":"Thu","en":"Thu","loi":{"vi":"Con so 4/9 với một nửa vòng. Được nửa vòng chưa?","en":"Compare 4/9 with half a lap. Is it even half?"}},
            {"vi":"Mai","en":"Mai","loi":{"vi":"5/6 chưa đủ một vòng. Con xem phân số nào có tử số lớn hơn mẫu số.","en":"5/6 is not a full lap yet. Look for a fraction whose top is bigger than its bottom."}}],
          {"vi":"Chỉ có 11/10 lớn hơn 1, nghĩa là hơn một vòng. Ba phân số kia đều bé hơn 1.","en":"Only 11/10 is greater than 1, so more than a lap. The other three are all less than 1."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Pupil"},{"vi":"Số vòng","en":"Laps"}],"hang":[[{"vi":"Mai","en":"Mai"},"5/6"],[{"vi":"Sơn","en":"Son"},"11/10"],[{"vi":"Thu","en":"Thu"},"4/9"],[{"vi":"Việt","en":"Viet"},"7/8"]],"alt":{"vi":"Bảng số vòng chạy: Mai 5/6, Sơn 11/10, Thu 4/9, Việt 7/8.","en":"Table of laps: Mai 5/6, Son 11/10, Thu 4/9, Viet 7/8."}}),
        q("m4-cf-compare-de2", "m4-compare-fractions", 0,
          {"vi":"Nga cắt đi hơn một nửa tấm vải để may rèm. Phần vải Nga cắt có thể là phân số nào?","en":"Nga cuts off more than half of a cloth for a curtain. Which fraction could it be?"},
          {"vi":"7/12 tấm","en":"7/12 of it"},
          [{"vi":"4/9 tấm","en":"4/9 of it","loi":{"vi":"Con gấp đôi tử số: 4 × 2 = 8. Đã vượt mẫu số 9 chưa?","en":"Double the top: 4 × 2 = 8. Has that passed 9?"}},
            {"vi":"5/10 tấm","en":"5/10 of it","loi":{"vi":"Con rút gọn 5/10 xem. Đề nói hơn một nửa hay đúng một nửa?","en":"Simplify 5/10. Does the question say more than half, or exactly half?"}},
            {"vi":"3/8 tấm","en":"3/8 of it","loi":{"vi":"Một nửa của 8 phần là mấy phần? 3 phần đã đủ chưa?","en":"What is half of 8 parts? Is 3 enough?"}}],
          {"vi":"Một nửa của 12 phần là 6 phần, mà 7 lớn hơn 6 nên 7/12 hơn một nửa. 4/9 và 3/8 bé hơn, 5/10 bằng đúng một nửa.","en":"Half of 12 parts is 6, and 7 is more than 6, so 7/12 is over half. 4/9 and 3/8 are under half, and 5/10 is exactly half."}),
        q("m4-cf-compare-tt1", "m4-compare-fractions", 3,
          {"vi":"Hai dải ruy băng dài bằng nhau. Hà lấy 5/8 dải. Nam cũng lấy 5 phần bằng nhau của dải mình mà được đoạn dài hơn. Nam có thể đã chia dải thành mấy phần?","en":"Two ribbons are the same length. Ha takes 5/8 of one. Nam also takes 5 equal parts of the other, but gets a longer piece. How many parts could Nam have made?"},
          {"vi":"7 phần","en":"7 parts"},
          [{"vi":"8 phần","en":"8 parts","loi":{"vi":"Chia 8 phần rồi lấy 5 phần thì hai bạn có đoạn dài thế nào với nhau?","en":"With 8 parts, taking 5: how would the two pieces compare?"}},
            {"vi":"10 phần","en":"10 parts","loi":{"vi":"Chia càng nhiều phần thì mỗi phần dài ra hay ngắn đi?","en":"The more parts you make, does each part get longer or shorter?"}},
            {"vi":"4 phần","en":"4 parts","loi":{"vi":"Chia có 4 phần thì Nam lấy ra 5 phần được không?","en":"With only 4 parts, could Nam take 5?"}}],
          {"vi":"Cùng lấy 5 phần, muốn đoạn dài hơn thì mỗi phần phải to hơn, nên chia ít hơn 8 phần. Trong bốn số, chỉ 7 hợp: 5/7 lớn hơn 5/8.","en":"Both take 5 parts, so for a longer piece each part must be bigger: fewer than 8 parts. Only 7 works here: 5/7 is more than 5/8."}),
        q("m4-cf-compare-tt2", "m4-compare-fractions", 1,
          {"vi":"Hai khay bánh to bằng nhau. Bảng ghi phần bánh còn lại. Xếp thêm 1/4 khay vào khay quýt thì khay nào nhiều bánh hơn?","en":"Two trays are the same size. The table shows how much cake is left. If 1/4 of a tray is added to the tangerine tray, which has more?"},
          {"vi":"Khay quýt nhiều hơn","en":"Tangerine tray has more"},
          [{"vi":"Khay cam nhiều hơn","en":"Orange tray has more","loi":{"vi":"Lúc đầu thì đúng vậy. Thêm 1/4 khay nữa, khay quýt có mấy phần tư?","en":"That was true at first. After adding 1/4, how many quarters does the tangerine tray have?"}},
            {"vi":"Hai khay bằng nhau","en":"Both trays are equal","loi":{"vi":"Con chia khay quýt thành phần mười hai: được mấy phần? So với 5 phần xem.","en":"Change the tangerine tray to twelfths. How many are there? Compare with 5."}},
            {"vi":"Không thể so sánh được","en":"Cannot be compared","loi":{"vi":"Hai khay to bằng nhau thì so được. Con đưa về cùng cỡ phần nhé.","en":"Same-size trays can be compared. Change them to parts of the same size."}}],
          {"vi":"Lúc đầu khay quýt có 1/4 = 3/12, ít hơn khay cam (5/12). Sau khi thêm 1/4 khay, khay quýt có 2/4 = 6/12, lớn hơn 5/12 nên khay quýt nhiều hơn.","en":"At first the tangerine tray has 1/4 = 3/12, less than 5/12. Adding 1/4 gives 2/4 = 6/12, which is greater than 5/12."},
          {"loai":"bang","cot":[{"vi":"Khay bánh","en":"Cake tray"},{"vi":"Lúc đầu","en":"At start"}],"hang":[[{"vi":"Khay cam","en":"Orange"},"5/12"],[{"vi":"Khay quýt","en":"Tangerine"},"1/4"]],"alt":{"vi":"Bảng phần bánh còn lại lúc đầu: Khay cam còn 5/12 khay, Khay quýt còn 1/4 khay.","en":"Table of starting cake fractions: Orange tray has 5/12, Tangerine tray has 1/4."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi7Drills };
})(typeof window === 'undefined' ? globalThis : window);
