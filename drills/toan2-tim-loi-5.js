/* Bộ luyện Toán 2 tìm chỗ nhầm và đổi một dữ kiện, phần 5: 6 kĩ năng, mỗi kĩ năng thêm 4 câu (tt5 bài của bạn đúng chưa, tt6 đổi một điều, tt7 nghĩ ngược, tt8 đời thực).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan2-tim-loi-5.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="24" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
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
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 13 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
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

  var KIND = { tt5: 'explain', tt6: 'what-if', tt7: 'compute', tt8: 'real-world' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: xem bài của bạn, đổi một điều, nghĩ ngược và gặp ngoài đời.', en: 'Four questions per skill: check a friend’s work, change one thing, think backwards, and real life.' };

  KL.toan2TimLoi5Drills = [
    {
      id: "toan2-tl-ten-nhan-chia", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: thừa số, tích, số chia, thương","en":"Maths 2 · Spot the slip, change one thing: factors, products, divisors, quotients"}, goal: GOAL,
      levels: [
        lv("m2-tp-mul", "Dùng đúng tên thừa số và tích", "Using the names factor and product"),
        lv("m2-tp-div", "Dùng đúng tên số bị chia, số chia và thương", "Using the names dividend, divisor and quotient")
      ],
      questions: [
        q("m2-tp-mul-tt5", "m2-times-parts", 0,
          {"vi":"Chi ghi tên từng số trong 5 × 8 = 40 như hình. Chi làm đúng chưa?","en":"Chi names each number in 5 × 8 = 40 as shown. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Hai số đem nhân với nhau có cùng một tên gọi không?","en":"Do the two numbers we multiply share the same name?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Kết quả của phép nhân gọi là gì nhỉ?","en":"What do we call the answer when we multiply?"}}],
          {"vi":"5 và 8 là hai số đem nhân nên đều là thừa số. 40 là tích.","en":"5 and 8 are the numbers we multiply, so both are factors. 40 is the product."},
          {"loai":"day","o":[{"vi":"1) 5 là thừa số","en":"1) 5 is a factor"},{"vi":"2) 8 là tích","en":"2) 8 is the product"},{"vi":"3) 40 là tích","en":"3) 40 is the product"}],"alt":{"vi":"Ba ô: 1) 5 là thừa số. 2) 8 là tích. 3) 40 là tích.","en":"Three boxes: 1) 5 is a factor. 2) 8 is the product. 3) 40 is the product."}}),
        q("m2-tp-mul-tt6", "m2-times-parts", 1,
          {"vi":"Bảng ghi hai thừa số. Bớt thừa số thứ hai đi 1 thì tích bớt đi mấy?","en":"The table shows two factors. Make the second one 1 less. How much less is the product?"},
          {"vi":"Bớt 5","en":"5 less"},
          [{"vi":"Bớt 1","en":"1 less","loi":{"vi":"Con vẽ các nhóm chấm tròn rồi che đi một nhóm. Che mất mấy chấm?","en":"Draw the groups of dots, then cover one group. How many dots are hidden?"}},
            {"vi":"Bớt 8","en":"8 less","loi":{"vi":"Mỗi nhóm có mấy, và có mấy nhóm? Con vẽ ra xem.","en":"How many are in each group, and how many groups? Draw them."}}],
          {"vi":"5 được lấy 8 lần, nay lấy 7 lần: mất đi một lần 5. 40 còn 35.","en":"Eight fives become seven fives: one five is gone. 40 becomes 35."},
          {"loai":"bang","cot":[{"vi":"Thừa số","en":"Factor"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Thứ nhất","en":"First"},"5"],[{"vi":"Thứ hai","en":"Second"},"8"]],"alt":{"vi":"Bảng hai thừa số: thứ nhất 5, thứ hai 8.","en":"Table of two factors: first 5, second 8."}}),
        q("m2-tp-mul-tt7", "m2-times-parts", 2,
          {"vi":"Một thừa số là 5. Tích lớn hơn 31 và bé hơn 39. Thừa số kia là mấy?","en":"One factor is 5. The product is more than 31 and less than 39. What is the other factor?"},
          {"vi":"Số 7","en":"7"},
          [{"vi":"Số 6","en":"6","loi":{"vi":"Con nhân số này với 5. Tích có lớn hơn 31 không?","en":"Multiply this by 5. Is the product more than 31?"}},
            {"vi":"Số 8","en":"8","loi":{"vi":"Con nhân số này với 5. Tích có bé hơn 39 không?","en":"Multiply this by 5. Is the product less than 39?"}}],
          {"vi":"Bảng nhân 5 có 30, 35, 40. Chỉ 35 nằm giữa 31 và 39, mà 5 × 7 = 35.","en":"The 5 times table has 30, 35, 40. Only 35 fits, and 5 × 7 = 35."}),
        q("m2-tp-mul-tt8", "m2-times-parts", 0,
          {"vi":"Mỗi hình là 2 quyển vở. Số vở của cả hai bạn là tích của 2 và số nào?","en":"Each picture is 2 books. All the books of both children are the product of 2 and which number?"},
          {"vi":"Số 7","en":"7"},
          [{"vi":"Số 4","en":"4","loi":{"vi":"Đề hỏi vở của một bạn hay của cả hai bạn?","en":"Is the question about one child or both?"}},
            {"vi":"Số 14","en":"14","loi":{"vi":"Đây là số quyển vở hay là số lần lấy 2?","en":"Is this the number of books, or how many twos there are?"}}],
          {"vi":"Có 4 + 3 = 7 hình, mỗi hình 2 quyển. Vậy lấy 2 bảy lần: 2 × 7 = 14.","en":"There are 4 + 3 = 7 pictures of 2 books each. That is seven twos: 2 × 7 = 14."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"quyển vở","en":"books"},"hang":[{"soHinh":4,"nhan":{"vi":"Hà","en":"Ha"}},{"soHinh":3,"nhan":{"vi":"Đức","en":"Duc"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 2 quyển vở: Hà 4 hình, Đức 3 hình.","en":"Picture graph, each picture is 2 books: Ha 4 pictures, Duc 3 pictures."}}),
        q("m2-tp-div-tt5", "m2-times-parts", 1,
          {"vi":"Nam ghi tên các số trong 45 : 5 = 9 như hình. Nam làm đúng chưa?","en":"Nam names the numbers in 45 ÷ 5 = 9 as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"45 cái kẹo chia cho 5 bạn. Số nào cho biết có mấy phần?","en":"45 sweets are shared by 5 children. Which number tells how many shares?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Kết quả của phép chia gọi là gì nhỉ?","en":"What do we call the answer when we divide?"}}],
          {"vi":"45 đem chia là số bị chia, 5 là số chia, 9 là thương.","en":"45 is the number being divided, 5 is the divisor, 9 is the quotient."},
          {"loai":"day","o":[{"vi":"1) 45 là số bị chia","en":"1) 45 is the dividend"},{"vi":"2) 5 là số chia","en":"2) 5 is the divisor"},{"vi":"3) 9 là thương","en":"3) 9 is the quotient"}],"alt":{"vi":"Ba ô: 1) 45 là số bị chia. 2) 5 là số chia. 3) 9 là thương.","en":"Three boxes: 1) 45 is the dividend. 2) 5 is the divisor. 3) 9 is the quotient."}}),
        q("m2-tp-div-tt6", "m2-times-parts", 2,
          {"vi":"Bảng ghi một phép chia. Bớt số bị chia đi 5, giữ số chia. Thương thế nào?","en":"The table shows a division. Make the dividend 5 less and keep the divisor. What about the quotient?"},
          {"vi":"Bớt 1","en":"1 less"},
          [{"vi":"Bớt 5","en":"5 less","loi":{"vi":"35 que xếp thành các bó 5 que. Lấy đi 5 que thì mất mấy bó?","en":"Put 35 sticks in bundles of 5. Take away 5 sticks. How many bundles go?"}},
            {"vi":"Không đổi","en":"No change","loi":{"vi":"Ít que hơn mà bó vẫn to như cũ thì số bó có như cũ không?","en":"With fewer sticks and the same size bundles, is the number of bundles the same?"}}],
          {"vi":"35 : 5 = 7, còn 30 : 5 = 6. Bớt 5 là bớt đúng một nhóm 5.","en":"35 ÷ 5 = 7, but 30 ÷ 5 = 6. Taking away 5 takes away just one group of 5."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số bị chia","en":"Dividend"},"35"],[{"vi":"Số chia","en":"Divisor"},"5"]],"alt":{"vi":"Bảng: số bị chia 35, số chia 5.","en":"Table: dividend 35, divisor 5."}}),
        q("m2-tp-div-tt7", "m2-times-parts", 0,
          {"vi":"Một phép chia có số chia là 2 và thương là 8. Số bị chia là mấy?","en":"In a division, the divisor is 2 and the quotient is 8. What is the dividend?"},
          {"vi":"Số 16","en":"16"},
          [{"vi":"Số 10","en":"10","loi":{"vi":"Con lấy số này chia cho 2 xem có ra 8 không.","en":"Divide this by 2. Do you get 8?"}},
            {"vi":"Số 4","en":"4","loi":{"vi":"Chia đều cho 2 bạn, mỗi bạn được 8. Tất cả có ít hơn 8 được không?","en":"Two children get 8 each. Can the total be less than 8?"}}],
          {"vi":"2 phần, mỗi phần 8 thì tất cả là 2 × 8 = 16. Thử lại: 16 : 2 = 8.","en":"2 shares of 8 make 2 × 8 = 16. Check: 16 ÷ 2 = 8."}),
        q("m2-tp-div-tt8", "m2-times-parts", 1,
          {"vi":"Cô gộp hai hộp kẹo rồi chia đều vào 5 túi. Trong phép chia, số bị chia là mấy?","en":"A teacher puts two boxes of sweets together and shares them into 5 bags. What is the dividend?"},
          {"vi":"Số 35","en":"35"},
          [{"vi":"Số 7","en":"7","loi":{"vi":"Đây là số kẹo đem chia hay số kẹo mỗi túi?","en":"Is this all the sweets being shared, or the sweets in each bag?"}},
            {"vi":"Số 5","en":"5","loi":{"vi":"Đây là số túi hay số kẹo đem chia?","en":"Is this the number of bags or the sweets being shared?"}}],
          {"vi":"Số kẹo đem chia là 15 + 20 = 35. Phép chia là 35 : 5 = 7.","en":"The sweets being shared are 15 + 20 = 35. The division is 35 ÷ 5 = 7."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Số viên","en":"Sweets"}],"hang":[[{"vi":"Đỏ","en":"Red"},"15"],[{"vi":"Xanh","en":"Blue"},"20"]],"alt":{"vi":"Bảng số kẹo: hộp đỏ 15 viên, hộp xanh 20 viên.","en":"Table of sweets: red box 15, blue box 20."}})
      ]
    },
    {
      id: "toan2-tl-uoc-luong", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: ước lượng theo chục","en":"Maths 2 · Spot the slip, change one thing: estimating in tens"}, goal: GOAL,
      levels: [
        lv("m2-et-estimate", "Ước lượng số đồ vật theo nhóm chục", "Estimating how many by groups of ten"),
        lv("m2-et-sense", "Kiểm tra nhóm mẫu, nói \"khoảng\" hay đếm đúng", "Checking the guide group and choosing about or exact")
      ],
      questions: [
        q("m2-et-estimate-tt5", "m2-estimate-tens", 2,
          {"vi":"Lan ước lượng số hạt trong rổ như hình. Lan làm đúng chưa?","en":"Lan estimates the seeds in a basket as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con vẽ 5 nhóm, mỗi nhóm 10 chấm rồi đếm theo chục.","en":"Draw 5 groups of 10 dots and count in tens."}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Nhóm mẫu để đếm theo chục cần có mấy hạt?","en":"How many seeds should the group have to count in tens?"}}],
          {"vi":"5 nhóm, mỗi nhóm chừng 10 hạt là khoảng 5 chục, tức khoảng 50 hạt.","en":"5 groups of about 10 seeds make about 5 tens, so about 50 seeds."},
          {"loai":"day","o":[{"vi":"1) Khoanh 10 hạt làm mẫu","en":"1) Circle a group of 10"},{"vi":"2) Nhắm thấy chừng 5 nhóm","en":"2) See about 5 such groups"},{"vi":"3) Nói: khoảng 15 hạt","en":"3) Say: about 15 seeds"}],"alt":{"vi":"Ba ô: 1) Khoanh 10 hạt làm mẫu. 2) Nhắm thấy chừng 5 nhóm. 3) Nói: khoảng 15 hạt.","en":"Three boxes: 1) Circle a group of 10. 2) See about 5 such groups. 3) Say: about 15 seeds."}}),
        q("m2-et-estimate-tt6", "m2-estimate-tens", 0,
          {"vi":"Mỗi hình là khoảng 10 quả na. Nếu mỗi hình chỉ là khoảng 5 quả thì có khoảng mấy quả?","en":"Each picture is about 10 custard apples. If each were only about 5, about how many are there?"},
          {"vi":"Khoảng 20 quả","en":"About 20"},
          [{"vi":"Khoảng 40 quả","en":"About 40","loi":{"vi":"Mỗi hình bây giờ là mấy quả? Con đếm thêm lại từ đầu.","en":"How many does each picture stand for now? Count again from the start."}},
            {"vi":"Khoảng 35 quả","en":"About 35","loi":{"vi":"Chỉ một hình đổi, hay hình nào cũng đổi?","en":"Does just one picture change, or every picture?"}}],
          {"vi":"4 hình, mỗi hình khoảng 5 quả: 5 × 4 = 20. Hình nào cũng ít đi nên cả khay ít đi nhiều.","en":"4 pictures of about 5 each: 5 × 4 = 20. Every picture stands for fewer."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"quả na","en":"custard apples"},"hang":[{"soHinh":4,"nhan":{"vi":"Khay na","en":"Tray"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình khoảng 10 quả na: khay có 4 hình.","en":"Picture graph, each picture is about 10 custard apples: the tray has 4 pictures."}}),
        q("m2-et-estimate-tt7", "m2-estimate-tens", 1,
          {"vi":"Cả ba rổ có khoảng 90 quả trứng. Rổ C có khoảng mấy quả?","en":"Three baskets have about 90 eggs in all. About how many are in basket C?"},
          {"vi":"Khoảng 40 quả","en":"About 40"},
          [{"vi":"Khoảng 50 quả","en":"About 50","loi":{"vi":"Đây là trứng của rổ C hay của hai rổ kia?","en":"Are these the eggs in basket C or in the other two?"}},
            {"vi":"Khoảng 70 quả","en":"About 70","loi":{"vi":"Con cộng cả ba rổ lại xem có quá 90 không.","en":"Add up all three baskets. Is it more than 90?"}}],
          {"vi":"Rổ A và B có 2 chục và 3 chục là 5 chục. 9 chục bớt 5 chục còn 4 chục.","en":"Baskets A and B have 2 tens and 3 tens, so 5 tens. 9 tens take away 5 tens is 4 tens."},
          {"loai":"bang","cot":[{"vi":"Rổ","en":"Basket"},{"vi":"Trứng","en":"Eggs"}],"hang":[["A",{"vi":"khoảng 20","en":"about 20"}],["B",{"vi":"khoảng 30","en":"about 30"}],["C","?"]],"alt":{"vi":"Bảng số trứng: rổ A khoảng 20, rổ B khoảng 30, rổ C chưa biết.","en":"Table of eggs: basket A about 20, basket B about 30, basket C not known."}}),
        q("m2-et-estimate-tt8", "m2-estimate-tens", 2,
          {"vi":"Tường có 3 hàng gạch dài bằng nhau. 10 viên chiếm nửa một hàng. Cả tường có khoảng mấy viên?","en":"A wall has 3 equal rows of bricks. 10 bricks fill half a row. About how many bricks are there?"},
          {"vi":"Khoảng 60 viên","en":"About 60"},
          [{"vi":"Khoảng 30 viên","en":"About 30","loi":{"vi":"10 viên đã kín cả một hàng chưa? Con vẽ một hàng ra xem.","en":"Do 10 bricks fill a whole row? Draw one row."}},
            {"vi":"Khoảng 20 viên","en":"About 20","loi":{"vi":"Đây là gạch của một hàng hay của cả tường?","en":"Are these the bricks in one row or in the whole wall?"}}],
          {"vi":"Nửa hàng 10 viên thì một hàng khoảng 20 viên. 3 hàng: 20 + 20 + 20 = 60.","en":"Half a row is 10, so a row is about 20. 3 rows: 20 + 20 + 20 = 60."}),
        q("m2-et-sense-tt5", "m2-estimate-tens", 1,
          {"vi":"Huy ước lượng số nút áo theo chục như hình. Huy làm đúng chưa?","en":"Huy estimates the buttons in tens as shown. Is it right?"},
          {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con xếp 1 chục que tính rồi đếm xem có mấy que.","en":"Make one ten with sticks. How many sticks is that?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Tìm các nhóm to chừng bằng nhóm mẫu thì có giúp đoán nhanh không?","en":"Does looking for groups the same size help you estimate?"}}],
          {"vi":"Một chục phải là 10 nút. Lấy nhóm 8 nút mà gọi là 1 chục thì đoán sẽ lệch.","en":"One ten must be 10 buttons. Calling a group of 8 one ten makes the estimate wrong."},
          {"loai":"day","o":[{"vi":"1) Khoanh 8 nút, gọi là chục","en":"1) Circle 8, call it a ten"},{"vi":"2) Tìm các nhóm to như thế","en":"2) Look for groups that size"},{"vi":"3) Đếm nhóm, nói “khoảng”","en":"3) Count them, say “about”"}],"alt":{"vi":"Ba ô: 1) Khoanh 8 nút, gọi là 1 chục. 2) Tìm các nhóm to như thế. 3) Đếm nhóm rồi nói khoảng.","en":"Three boxes: 1) Circle 8 and call it a ten. 2) Look for groups that size. 3) Count them, say about."}}),
        q("m2-et-sense-tt6", "m2-estimate-tens", 0,
          {"vi":"Vy tính 5 nhóm, mỗi nhóm 10 hạt. Thật ra nhóm nào cũng có 12 hạt. Số Vy đoán thế nào?","en":"Vy counts 5 groups of 10 seeds. In fact every group has 12. What about Vy’s estimate?"},
          {"vi":"Ít hơn số thật","en":"Less than the real number"},
          [{"vi":"Nhiều hơn số thật","en":"More than the real number","loi":{"vi":"Mỗi nhóm Vy tính thiếu hay tính thừa hạt?","en":"In each group, does Vy count too few or too many?"}},
            {"vi":"Đúng bằng số thật","en":"Exactly the real number","loi":{"vi":"Mỗi nhóm còn mấy hạt Vy chưa tính tới?","en":"How many seeds in each group did Vy leave out?"}}],
          {"vi":"Mỗi nhóm Vy tính thiếu 2 hạt nên cả rổ cũng tính thiếu.","en":"Vy leaves out 2 seeds in each group, so the whole estimate is too small."}),
        q("m2-et-sense-tt7", "m2-estimate-tens", 2,
          {"vi":"Mỗi hình là khoảng 10 viên bi. Đếm kĩ một hộp thì được 62 viên. Đó là hộp nào?","en":"Each picture is about 10 marbles. One box is counted and has 62. Which box is it?"},
          {"vi":"Hộp B","en":"Box B"},
          [{"vi":"Hộp A","en":"Box A","loi":{"vi":"Hộp này có khoảng mấy chục? So với 62 thì gần hay xa?","en":"About how many tens are in this box? Is that near 62?"}},
            {"vi":"Hộp C","en":"Box C","loi":{"vi":"62 gần số tròn chục nào nhất?","en":"Which ten is 62 nearest to?"}}],
          {"vi":"62 gần 60 nhất. Hộp B có 6 hình, tức khoảng 60 viên.","en":"62 is nearest to 60. Box B has 6 pictures, so about 60 marbles."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"viên bi","en":"marbles"},"hang":[{"soHinh":4,"nhan":{"vi":"Hộp A","en":"Box A"}},{"soHinh":6,"nhan":{"vi":"Hộp B","en":"Box B"}},{"soHinh":8,"nhan":{"vi":"Hộp C","en":"Box C"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình khoảng 10 viên bi: hộp A 4 hình, hộp B 6 hình, hộp C 8 hình.","en":"Picture graph, each picture is about 10 marbles: box A 4, box B 6, box C 8."}}),
        q("m2-et-sense-tt8", "m2-estimate-tens", 1,
          {"vi":"Việc nào phải đếm đúng, không thể chỉ nói “khoảng”?","en":"Which job needs an exact count, not just “about”?"},
          {"vi":"Lấy mũ cho từng bạn","en":"Get a hat for each child"},
          [{"vi":"Kể số lá rụng trên sân","en":"Say how many leaves fell","loi":{"vi":"Lệch vài chiếc lá thì có sao không?","en":"Does it matter if you are a few leaves out?"}},
            {"vi":"Nói số gạo trong bát","en":"Say how much rice is there","loi":{"vi":"Có ai cần biết đúng từng hạt gạo không?","en":"Does anyone need to know every grain?"}}],
          {"vi":"Thiếu một chiếc mũ là có bạn không có mũ, nên phải đếm đúng.","en":"If one hat is missing, a child has no hat, so we must count exactly."})
      ]
    },
    {
      id: "toan2-tl-trai-phai", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: tính từ trái sang phải","en":"Maths 2 · Spot the slip, change one thing: working from left to right"}, goal: GOAL,
      levels: [
        lv("m2-lr-compute", "Tính lần lượt từ trái sang phải", "Working out two steps left to right"),
        lv("m2-lr-story", "Chọn phép tính và giải chuyện hai chặng", "Matching and solving two-step stories")
      ],
      questions: [
        q("m2-lr-compute-tt5", "m2-left-to-right", 0,
          {"vi":"My tính 53 − 17 + 12 như hình. My làm đúng chưa?","en":"My works out 53 − 17 + 12 as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Khi chỉ có cộng và trừ, con đi từ phía nào sang?","en":"With only adding and taking away, which side do we start from?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con lấy kết quả ở ô này cộng với 17 để thử lại.","en":"Add 17 to the answer in this box to check it."}}],
          {"vi":"Tính từ trái sang phải: 53 − 17 = 36, rồi 36 + 12 = 48.","en":"Work from left to right: 53 − 17 = 36, then 36 + 12 = 48."},
          {"loai":"day","o":[{"vi":"1) Làm 53 − 17 trước","en":"1) Do 53 − 17 first"},{"vi":"2) 53 − 17 = 36","en":"2) 53 − 17 = 36"},{"vi":"3) 36 + 12 = 48","en":"3) 36 + 12 = 48"}],"alt":{"vi":"Ba ô: 1) Làm 53 − 17 trước. 2) 53 − 17 = 36. 3) 36 + 12 = 48.","en":"Three boxes: 1) Do 53 − 17 first. 2) 53 − 17 = 36. 3) 36 + 12 = 48."}}),
        q("m2-lr-compute-tt6", "m2-left-to-right", 2,
          {"vi":"Biết 64 − 20 + 9 = 53. Đổi “cộng 9” thành “trừ 9” thì được mấy?","en":"We know 64 − 20 + 9 = 53. Change “add 9” to “take away 9”. What do we get?"},
          {"vi":"Bằng 35","en":"35"},
          [{"vi":"Bằng 44","en":"44","loi":{"vi":"Bỏ hẳn số 9 đi, hay còn phải trừ 9 nữa?","en":"Do we just drop the 9, or still take 9 away?"}},
            {"vi":"Bằng 62","en":"62","loi":{"vi":"Từ cộng đổi thành trừ thì kết quả lớn lên hay bé đi?","en":"When adding changes to taking away, does the answer go up or down?"}}],
          {"vi":"64 − 20 = 44, rồi 44 − 9 = 35. Bớt đi hai lần 9 so với 53.","en":"64 − 20 = 44, then 44 − 9 = 35. That is two nines less than 53."}),
        q("m2-lr-compute-tt7", "m2-left-to-right", 1,
          {"vi":"Đi theo mũi tên thì tới 31. Số đầu tiên là mấy?","en":"Follow the arrows and you reach 31. What is the first number?"},
          {"vi":"Số 38","en":"38"},
          [{"vi":"Số 24","en":"24","loi":{"vi":"Con đặt số này vào ô đầu rồi đi theo mũi tên xem tới đâu.","en":"Put this in the first box and follow the arrows. Where do you end?"}},
            {"vi":"Số 48","en":"48","loi":{"vi":"Đi ngược mũi tên thì “cộng” đổi thành gì?","en":"Going back along the arrows, what does “add” turn into?"}}],
          {"vi":"Đi ngược từ 31: 31 − 5 = 26, rồi 26 + 12 = 38. Thử lại: 38 − 12 + 5 = 31.","en":"Go back from 31: 31 − 5 = 26, then 26 + 12 = 38. Check: 38 − 12 + 5 = 31."},
          {"loai":"day","o":[{"vi":"?","en":"?"},{"vi":"− 12","en":"− 12"},{"vi":"+ 5","en":"+ 5"},{"vi":"= 31","en":"= 31"}],"alt":{"vi":"Bốn ô nối nhau: dấu hỏi, trừ 12, cộng 5, bằng 31.","en":"Four linked boxes: a question mark, take away 12, add 5, equals 31."}}),
        q("m2-lr-compute-tt8", "m2-left-to-right", 0,
          {"vi":"Xe 40 chỗ đang có 36 khách. 8 khách xuống rồi 15 khách lên. Mỗi khách một chỗ thì đủ không?","en":"A bus with 40 seats has 36 people. 8 get off, then 15 get on. Is there a seat for each?"},
          {"vi":"Thiếu 3 chỗ","en":"3 seats too few"},
          [{"vi":"Thừa 12 chỗ","en":"12 seats left over","loi":{"vi":"Đây là lúc nào: trước hay sau khi có khách lên?","en":"Is this before or after the new people get on?"}},
            {"vi":"Thừa 27 chỗ","en":"27 seats left over","loi":{"vi":"15 khách lên thì số khách nhiều lên hay ít đi?","en":"When 15 get on, are there more people or fewer?"}}],
          {"vi":"36 − 8 = 28, rồi 28 + 15 = 43 khách. 43 − 40 = 3 nên thiếu 3 chỗ.","en":"36 − 8 = 28, then 28 + 15 = 43 people. 43 − 40 = 3, so 3 seats too few."}),
        q("m2-lr-story-tt5", "m2-left-to-right", 2,
          {"vi":"Có 34 nhãn, tặng 14 nhãn, rồi được thêm 9 nhãn. Bình giải như hình. Bình làm đúng chưa?","en":"There are 34 stickers; 14 are given away, then 9 more come. Binh solves it as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con kể lại câu chuyện. Lúc cuối nhãn nhiều lên hay ít đi?","en":"Tell the story again. At the end, are there more stickers or fewer?"}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Tặng đi thì viết dấu gì? Được thêm thì viết dấu gì?","en":"Which sign shows giving away? Which sign shows getting more?"}}],
          {"vi":"Được thêm 9 nhãn thì phải cộng: 20 + 9 = 29 nhãn.","en":"Getting 9 more means adding: 20 + 9 = 29 stickers."},
          {"loai":"day","o":[{"vi":"1) Viết 34 − 14 + 9","en":"1) Write 34 − 14 + 9"},{"vi":"2) 34 − 14 = 20","en":"2) 34 − 14 = 20"},{"vi":"3) 20 − 9 = 11","en":"3) 20 − 9 = 11"}],"alt":{"vi":"Ba ô: 1) Viết 34 − 14 + 9. 2) 34 − 14 = 20. 3) 20 − 9 = 11.","en":"Three boxes: 1) Write 34 − 14 + 9. 2) 34 − 14 = 20. 3) 20 − 9 = 11."}}),
        q("m2-lr-story-tt6", "m2-left-to-right", 1,
          {"vi":"Bảng kể chuyện bể cá. Nếu trưa không vớt con nào thì buổi tối số cá thế nào?","en":"The table tells a fish tank story. If none are taken out at noon, what about the fish in the evening?"},
          {"vi":"Nhiều hơn 4 con","en":"4 more"},
          [{"vi":"Ít hơn 4 con","en":"4 fewer","loi":{"vi":"Không vớt ra thì cá ở lại trong bể hay mất đi?","en":"If none are taken out, do the fish stay or go?"}},
            {"vi":"Vẫn như cũ","en":"The same","loi":{"vi":"Bỏ đi một chặng thì có con cá nào ở lại thêm không?","en":"If one step is left out, do any extra fish stay?"}}],
          {"vi":"4 con không bị vớt vẫn ở trong bể: 24 + 6 = 30, còn lúc trước là 24 − 4 + 6 = 26.","en":"The 4 fish stay in the tank: 24 + 6 = 30, but before it was 24 − 4 + 6 = 26."},
          {"loai":"bang","cot":[{"vi":"Lúc","en":"When"},{"vi":"Chuyện","en":"Story"}],"hang":[[{"vi":"Sáng","en":"Morning"},{"vi":"có 24 con","en":"24 fish"}],[{"vi":"Trưa","en":"Noon"},{"vi":"vớt 4 con","en":"4 out"}],[{"vi":"Chiều","en":"Afternoon"},{"vi":"thả 6 con","en":"6 in"}]],"alt":{"vi":"Bảng chuyện bể cá: sáng có 24 con, trưa vớt 4 con, chiều thả thêm 6 con.","en":"Fish tank story table: morning 24 fish, noon 4 taken out, afternoon 6 put in."}}),
        q("m2-lr-story-tt7", "m2-left-to-right", 0,
          {"vi":"Xem chuyện những quyển vở của cô trong hình. Cô đã phát mấy quyển?","en":"Look at the story of the teacher’s books. How many were given out?"},
          {"vi":"15 quyển","en":"15 books"},
          [{"vi":"5 quyển","en":"5 books","loi":{"vi":"Con tính lại từ đầu với số này xem có còn 25 không.","en":"Start again with this number. Do you end with 25?"}},
            {"vi":"35 quyển","en":"35 books","loi":{"vi":"Có 30 quyển thì phát được nhiều thế này không?","en":"With 30 books, can that many be given out?"}}],
          {"vi":"Trước khi mua thêm còn 25 − 10 = 15 quyển. Vậy đã phát 30 − 15 = 15 quyển.","en":"Before buying more there were 25 − 10 = 15. So 30 − 15 = 15 were given out."},
          {"loai":"day","o":[{"vi":"Có 30 quyển","en":"30 books"},{"vi":"Phát ? quyển","en":"? given out"},{"vi":"Mua thêm 10 quyển","en":"10 more bought"},{"vi":"Còn 25 quyển","en":"25 left"}],"alt":{"vi":"Bốn ô nối nhau: có 30 quyển, phát dấu hỏi quyển, mua thêm 10 quyển, còn 25 quyển.","en":"Four linked boxes: 30 books, question mark given out, 10 more bought, 25 left."}}),
        q("m2-lr-story-tt8", "m2-left-to-right", 2,
          {"vi":"Con có 50 nghìn đồng, mua bút hết 20 nghìn, rồi được bà cho 10 nghìn. Đủ mua truyện 45 nghìn không?","en":"You have 50 thousand dong, spend 20 on pens, then Grandma gives you 10. Can you buy a 45 thousand book?"},
          {"vi":"Thiếu 5 nghìn","en":"5 thousand short"},
          [{"vi":"Thừa 5 nghìn","en":"5 thousand left","loi":{"vi":"Mua bút rồi thì trên tay còn đủ 50 nghìn không?","en":"After buying pens, do you still have all 50?"}},
            {"vi":"Thiếu 15 nghìn","en":"15 thousand short","loi":{"vi":"Con kể lại xem có ai cho thêm tiền không.","en":"Tell the story again. Did anyone give you money?"}}],
          {"vi":"50 − 20 + 10 = 40 nghìn. Truyện 45 nghìn nên còn thiếu 5 nghìn.","en":"50 − 20 + 10 = 40 thousand. The book is 45, so you are 5 thousand short."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2TimLoi5Drills };
})(typeof window === 'undefined' ? globalThis : window);
