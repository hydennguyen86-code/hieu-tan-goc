/* Bộ luyện Toán 2 cho các bài mới, phần 11: 6 kĩ năng, mỗi kĩ năng thêm 4 câu (de3 đọc hình rồi nghĩ, de4 nghĩ ngược hoặc chọn, tt3 đời thực, tt4 đổi một điều hoặc xét lời bạn), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi-11.test.js.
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

  var KIND = { de3: 'explain', de4: 'compute', tt3: 'real-world', tt4: 'what-if' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và xem lại lời một bạn.', en: 'Four questions per skill: understand, use, real life, and check a friend’s idea.' };

  KL.toan2BaiMoi11Drills = [
    {
      id: "toan2-bm-ten-nhan-chia-2", title: {"vi":"Toán 2 · Luyện tên gọi trong phép nhân, phép chia (thêm)","en":"Maths 2 · Practise the names in times and divide (more)"}, goal: GOAL,
      levels: [
        lv("m2-tp-mul", "Dùng đúng tên thừa số và tích", "Using the names factor and product"),
        lv("m2-tp-div", "Dùng đúng tên số bị chia, số chia và thương", "Using the names dividend, divisor and quotient")
      ],
      questions: [
        q("m2-tp-mul-de3", "m2-times-parts", 1,
          {"vi":"Ghép ba thẻ số thành một phép nhân đúng. Thẻ nào là tích?","en":"Put the three number cards into a correct multiplication. Which card is the product?"},
          {"vi":"Thẻ C","en":"Card C"},
          [{"vi":"Thẻ A","en":"Card A","loi":{"vi":"Con thử viết phép nhân có số này đứng sau dấu bằng. Có đúng không?","en":"Write a multiplication with this number after the equals sign. Is it correct?"}},
            {"vi":"Thẻ B","en":"Card B","loi":{"vi":"Lấy hai số còn lại nhân với nhau. Có ra số trên thẻ này không?","en":"Multiply the other two numbers. Do you get the number on this card?"}}],
          {"vi":"2 × 8 = 16. Số 16 đứng sau dấu bằng nên là tích. Số 2 và số 8 là thừa số.","en":"2 × 8 = 16. The 16 comes after the equals sign, so it is the product. 2 and 8 are factors."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số","en":"Number"}],"hang":[["A","2"],["B","8"],["C","16"]],"alt":{"vi":"Bảng ba thẻ số: A là 2, B là 8, C là 16.","en":"Table of three number cards: A is 2, B is 8, C is 16."}}),
        q("m2-tp-mul-de4", "m2-times-parts", 0,
          {"vi":"Thẻ nào có tích lớn nhất?","en":"Which card has the largest product?"},
          {"vi":"Thẻ 2","en":"Card 2"},
          [{"vi":"Thẻ 1","en":"Card 1","loi":{"vi":"Con đếm thêm 2, đếm thêm 5 để tính từng thẻ rồi so.","en":"Count in 2s and in 5s to work out each card. Then compare."}},
            {"vi":"Thẻ 3","en":"Card 3","loi":{"vi":"Có thừa số 7 to nhất thì tích đã to nhất chưa? Con tính thử.","en":"It has the biggest factor, 7. Is its product the biggest? Work it out."}}],
          {"vi":"Các tích là 12, 15 và 14. Tích 5 × 3 = 15 lớn nhất.","en":"The products are 12, 15 and 14. 5 × 3 = 15 is the largest."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phép nhân","en":"Multiply"}],"hang":[["1","2 × 6"],["2","5 × 3"],["3","2 × 7"]],"alt":{"vi":"Bảng ba thẻ: thẻ 1 là 2 × 6, thẻ 2 là 5 × 3, thẻ 3 là 2 × 7.","en":"Table of three cards: card 1 is 2 × 6, card 2 is 5 × 3, card 3 is 2 × 7."}}),
        q("m2-tp-mul-tt3", "m2-times-parts", 2,
          {"vi":"Hộp A có 10 đôi đũa. Hộp B có 4 bó, mỗi bó 5 chiếc đũa. So hai tích thế nào?","en":"Box A has 10 pairs of chopsticks. Box B has 4 bundles of 5. How do the two products compare?"},
          {"vi":"Hai tích bằng nhau","en":"The products are equal"},
          [{"vi":"Tích hộp A lớn hơn","en":"Box A is larger","loi":{"vi":"Có thừa số 10 thì tích đã lớn hơn chưa? Con tính cả hai tích.","en":"Does a factor of 10 make it larger? Work out both products."}},
            {"vi":"Tích hộp B lớn hơn","en":"Box B is larger","loi":{"vi":"Con đếm thêm 5 bốn lần, rồi đếm thêm 2 mười lần.","en":"Count in 5s four times. Then count in 2s ten times."}}],
          {"vi":"2 × 10 = 20 và 5 × 4 = 20. Hộp nào cũng có 20 chiếc đũa.","en":"2 × 10 = 20 and 5 × 4 = 20. Each box has 20 chopsticks."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Phép nhân","en":"Multiply"}],"hang":[["A","2 × 10"],["B","5 × 4"]],"alt":{"vi":"Bảng hai hộp đũa: hộp A là 2 × 10, hộp B là 5 × 4.","en":"Table of two boxes: box A is 2 × 10, box B is 5 × 4."}}),
        q("m2-tp-mul-tt4", "m2-times-parts", 2,
          {"vi":"Mỗi bạn được 2 cái bánh. Có thêm bạn tới như hình. Tích tăng thêm mấy?","en":"Each child gets 2 cakes. More children come, as shown. How much does the product go up?"},
          {"vi":"Tăng 4","en":"Up by 4"},
          [{"vi":"Tăng 2","en":"Up by 2","loi":{"vi":"Đó là số bạn tới thêm. Mỗi bạn ấy cần mấy cái bánh?","en":"That is how many children came. How many cakes does each one need?"}},
            {"vi":"Tăng 12","en":"Up by 12","loi":{"vi":"Đó là cả số bánh lúc sau. Con so với lúc đầu xem hơn mấy.","en":"That is all the cakes at the end. How many more is it than at first?"}}],
          {"vi":"2 × 4 = 8, 2 × 6 = 12. Tích tăng 12 − 8 = 4, vì thêm 2 bạn, mỗi bạn 2 cái.","en":"2 × 4 = 8 and 2 × 6 = 12. The product goes up 12 − 8 = 4: 2 more children, 2 cakes each."},
          {"loai":"day","o":[{"vi":"Lúc đầu: 4 bạn","en":"At first: 4 children"},{"vi":"Lúc sau: 6 bạn","en":"Later: 6 children"}],"alt":{"vi":"Hai ô: lúc đầu có 4 bạn, lúc sau có 6 bạn.","en":"Two boxes: 4 children at first, 6 children later."}}),
        q("m2-tp-div-de3", "m2-times-parts", 0,
          {"vi":"Bảng ghi tên các số trong phép chia 30 : 5 = 6. Hàng nào ghi sai?","en":"The table names the numbers in 30 : 5 = 6. Which row is wrong?"},
          {"vi":"Hàng số chia","en":"The divisor row"},
          [{"vi":"Hàng số bị chia","en":"The dividend row","loi":{"vi":"Số đứng đầu phép chia là số nào? Con so với bảng.","en":"Which number comes first in the division? Check the table."}},
            {"vi":"Hàng thương","en":"The quotient row","loi":{"vi":"Số đứng sau dấu bằng là số nào? Con so với bảng.","en":"Which number comes after the equals sign? Check the table."}}],
          {"vi":"Trong 30 : 5 = 6, số đứng sau dấu chia là 5. Bảng lại ghi số chia là 6.","en":"In 30 : 5 = 6, the number after the division sign is 5. The table says the divisor is 6."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số bị chia","en":"Dividend"},"30"],[{"vi":"Số chia","en":"Divisor"},"6"],[{"vi":"Thương","en":"Quotient"},"6"]],"alt":{"vi":"Bảng ghi tên: số bị chia 30, số chia 6, thương 6.","en":"Table of names: dividend 30, divisor 6, quotient 6."}}),
        q("m2-tp-div-de4", "m2-times-parts", 1,
          {"vi":"Số bị chia là 20. Chia cho số nào thì thương lớn hơn?","en":"The dividend is 20. Which divisor gives the larger quotient?"},
          {"vi":"Chia cho 2","en":"Divide by 2"},
          [{"vi":"Chia cho 5","en":"Divide by 5","loi":{"vi":"Chia cho nhiều phần hơn thì mỗi phần to ra hay bé đi?","en":"If you make more parts, is each part bigger or smaller?"}},
            {"vi":"Hai thương bằng nhau","en":"Both are equal","loi":{"vi":"Con chia 20 hạt thành 2 phần, rồi chia lại thành 5 phần xem.","en":"Share 20 beans into 2 parts. Then share them into 5 parts."}}],
          {"vi":"20 : 2 = 10, 20 : 5 = 4. Cùng số bị chia, số chia bé hơn thì thương lớn hơn.","en":"20 : 2 = 10 and 20 : 5 = 4. With the same dividend, the smaller divisor gives the larger quotient."}),
        q("m2-tp-div-tt3", "m2-times-parts", 1,
          {"vi":"Chia đều 12 cái kẹo cho 2 bạn: 12 : 2 = 6. Thương 6 cho biết điều gì?","en":"Share 12 sweets between 2 children: 12 : 2 = 6. What does the quotient 6 tell you?"},
          {"vi":"Số kẹo của mỗi bạn","en":"Sweets for each child"},
          [{"vi":"Số bạn được chia","en":"Number of children","loi":{"vi":"Đề có mấy bạn? Có phải 6 không?","en":"How many children are there? Is it 6?"}},
            {"vi":"Số kẹo lúc đầu","en":"Sweets at the start","loi":{"vi":"Trước khi chia có mấy cái kẹo? Số ấy nằm ở đâu trong phép chia?","en":"How many sweets were there before sharing? Where is that number?"}}],
          {"vi":"12 là số kẹo, 2 là số bạn. Chia xong, mỗi bạn được 6 cái.","en":"12 is the sweets and 2 is the children. After sharing, each child has 6."}),
        q("m2-tp-div-tt4", "m2-times-parts", 0,
          {"vi":"Mai nói: “Đều chia cho 2, số bị chia lớn hơn thì thương lớn hơn.” Mai đúng không?","en":"Mai says: “If you always divide by 2, a larger dividend gives a larger quotient.” Is Mai right?"},
          {"vi":"Đúng, thương lớn hơn","en":"Yes, it is larger"},
          [{"vi":"Sai, thương bé hơn","en":"No, it is smaller","loi":{"vi":"Con tính hai phép chia trong hình rồi so hai kết quả.","en":"Work out the two divisions in the picture. Then compare."}},
            {"vi":"Sai, thương không đổi","en":"No, it stays the same","loi":{"vi":"Có nhiều kẹo hơn mà vẫn chia cho 2 bạn. Mỗi bạn được thế nào?","en":"There are more sweets but still 2 children. What does each child get?"}}],
          {"vi":"10 : 2 = 5, 20 : 2 = 10. Có nhiều hơn mà vẫn chia làm 2 phần thì mỗi phần nhiều hơn.","en":"10 : 2 = 5 and 20 : 2 = 10. More things in the same 2 parts means more in each part."},
          {"loai":"day","o":[{"vi":"10 : 2","en":"10 : 2"},{"vi":"20 : 2","en":"20 : 2"}],"alt":{"vi":"Hai ô phép chia: 10 : 2 và 20 : 2.","en":"Two divisions: 10 : 2 and 20 : 2."}})
      ]
    },
    {
      id: "toan2-bm-uoc-luong-2", title: {"vi":"Toán 2 · Luyện ước lượng theo nhóm chục (thêm)","en":"Maths 2 · Practise estimating in tens (more)"}, goal: GOAL,
      levels: [
        lv("m2-et-estimate", "Ước lượng số đồ vật theo nhóm chục", "Estimating how many by groups of ten"),
        lv("m2-et-sense", "Kiểm tra nhóm mẫu, nói \"khoảng\" hay đếm đúng", "Checking the guide group and choosing about or exact")
      ],
      questions: [
        q("m2-et-estimate-de3", "m2-estimate-tens", 2,
          {"vi":"Mỗi hình là khoảng 10 hạt. Khay A hơn khay B khoảng mấy hạt?","en":"Each picture is about 10 seeds. About how many more seeds does tray A have than tray B?"},
          {"vi":"Khoảng 20 hạt","en":"About 20 seeds"},
          [{"vi":"Khoảng 2 hạt","en":"About 2 seeds","loi":{"vi":"Khay A hơn 2 hình. Nhưng mỗi hình là mấy hạt?","en":"Tray A has 2 more pictures. But how many seeds is each picture?"}},
            {"vi":"Khoảng 100 hạt","en":"About 100 seeds","loi":{"vi":"Đó là cả hai khay gộp lại. Con tìm phần hơn thôi.","en":"That is both trays together. Find only the extra part."}}],
          {"vi":"Khay A khoảng 60 hạt, khay B khoảng 40 hạt. Hơn khoảng 60 − 40 = 20 hạt.","en":"Tray A has about 60 and tray B about 40. That is about 60 − 40 = 20 more."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"hạt","en":"seeds"},"hang":[{"soHinh":6,"nhan":{"vi":"Khay A","en":"Tray A"}},{"soHinh":4,"nhan":{"vi":"Khay B","en":"Tray B"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình khoảng 10 hạt: khay A 6 hình, khay B 4 hình.","en":"Picture graph, each picture is about 10 seeds: tray A 6, tray B 4."}}),
        q("m2-et-estimate-de4", "m2-estimate-tens", 2,
          {"vi":"Con cần khoảng 80 viên sỏi và đã có như hình. Lấy thêm khoảng mấy nhóm 10 nữa?","en":"You need about 80 pebbles and have the ones shown. About how many more groups of 10 do you need?"},
          {"vi":"3 nhóm","en":"3 groups"},
          [{"vi":"5 nhóm","en":"5 groups","loi":{"vi":"Đó là số nhóm đang có. Con đếm tiếp cho tới 80.","en":"That is what you have. Keep counting up to 80."}},
            {"vi":"8 nhóm","en":"8 groups","loi":{"vi":"Đó là tất cả các nhóm cần có. Trong rổ có sẵn một ít rồi.","en":"That is all the groups you need. You already have some."}}],
          {"vi":"80 là 8 nhóm 10. Đã có 3 + 2 = 5 nhóm nên cần thêm 8 − 5 = 3 nhóm.","en":"80 is 8 groups of 10. You have 3 + 2 = 5, so you need 8 − 5 = 3 more."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"viên sỏi","en":"pebbles"},"hang":[{"soHinh":3,"nhan":{"vi":"Rổ to","en":"Big basket"}},{"soHinh":2,"nhan":{"vi":"Rổ nhỏ","en":"Small basket"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình khoảng 10 viên sỏi: rổ to 3 hình, rổ nhỏ 2 hình.","en":"Picture graph, each picture is about 10 pebbles: big basket 3, small basket 2."}}),
        q("m2-et-estimate-tt3", "m2-estimate-tens", 0,
          {"vi":"Khay đậu chia ô như bảng. Cả khay có khoảng mấy hạt đậu?","en":"A tray of beans has boxes, as in the table. About how many beans are in the tray?"},
          {"vi":"Khoảng 50 hạt","en":"About 50 beans"},
          [{"vi":"Khoảng 60 hạt","en":"About 60 beans","loi":{"vi":"Khay có 6 ô. Nhưng ô nào cũng có đậu à?","en":"The tray has 6 boxes. But are there beans in every box?"}},
            {"vi":"Khoảng 5 hạt","en":"About 5 beans","loi":{"vi":"Con mới đếm số ô. Trong mỗi ô có khoảng mấy hạt?","en":"You counted the boxes. About how many beans are in each box?"}}],
          {"vi":"Chỉ 5 ô có đậu, mỗi ô khoảng 10 hạt: 10, 20, 30, 40, 50.","en":"Only 5 boxes have beans, with about 10 in each: 10, 20, 30, 40, 50."},
          {"loai":"bang","cot":[{"vi":"Khay đậu","en":"Bean tray"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Ô có đậu","en":"With beans"},"5"],[{"vi":"Ô trống","en":"Empty"},"1"],[{"vi":"Hạt mỗi ô","en":"Beans in each"},{"vi":"khoảng 10","en":"about 10"}]],"alt":{"vi":"Bảng: 5 ô có đậu, 1 ô trống, mỗi ô có đậu khoảng 10 hạt.","en":"Table: 5 boxes with beans, 1 empty box, about 10 beans in each box with beans."}}),
        q("m2-et-estimate-tt4", "m2-estimate-tens", 1,
          {"vi":"Nhà hái cam rồi đem biếu như hình. Còn lại khoảng mấy quả?","en":"A family picks oranges and gives some away, as shown. About how many are left?"},
          {"vi":"Khoảng 70 quả","en":"About 70 oranges"},
          [{"vi":"Khoảng 88 quả","en":"About 88 oranges","loi":{"vi":"Con mới bớt 2. Một túi có một quả hay khoảng 10 quả?","en":"You took away 2. Does a bag hold one orange or about 10?"}},
            {"vi":"Khoảng 80 quả","en":"About 80 oranges","loi":{"vi":"Con mới bớt một túi. Nhà biếu mấy túi?","en":"You took away one bag. How many bags were given away?"}}],
          {"vi":"2 túi là khoảng 20 quả. Còn lại khoảng 90 − 20 = 70 quả.","en":"2 bags are about 20 oranges. About 90 − 20 = 70 are left."},
          {"loai":"day","o":[{"vi":"Hái khoảng 90 quả","en":"Pick about 90"},{"vi":"Mỗi túi khoảng 10 quả","en":"About 10 in a bag"},{"vi":"Biếu 2 túi","en":"Give away 2 bags"}],"alt":{"vi":"Ba ô: hái khoảng 90 quả, mỗi túi khoảng 10 quả, biếu 2 túi.","en":"Three boxes: pick about 90, about 10 in a bag, give away 2 bags."}}),
        q("m2-et-sense-de3", "m2-estimate-tens", 1,
          {"vi":"Mỗi hình là khoảng 10 hạt. Khay 1 rải thưa, khay 2 xếp sít. Khay nào nhiều hạt hơn?","en":"Each picture is about 10 seeds. Tray 1 is spread out and tray 2 is packed close. Which has more?"},
          {"vi":"Khay 2","en":"Tray 2"},
          [{"vi":"Khay 1","en":"Tray 1","loi":{"vi":"Rải thưa thì chiếm nhiều chỗ. Số hạt có tăng thêm không?","en":"Spreading out takes more room. Does it add any seeds?"}},
            {"vi":"Hai khay bằng nhau","en":"They are equal","loi":{"vi":"Con đếm số hình ở từng hàng rồi so lại.","en":"Count the pictures in each row. Then compare."}}],
          {"vi":"Khay 1 khoảng 40 hạt, khay 2 khoảng 50 hạt. Rải thưa trông nhiều nhưng không thêm hạt nào.","en":"Tray 1 has about 40 and tray 2 about 50. Spreading out looks like more, but adds no seeds."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"hạt","en":"seeds"},"hang":[{"soHinh":4,"nhan":{"vi":"Khay 1","en":"Tray 1"}},{"soHinh":5,"nhan":{"vi":"Khay 2","en":"Tray 2"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình khoảng 10 hạt: khay 1 có 4 hình, khay 2 có 5 hình.","en":"Picture graph, each picture is about 10 seeds: tray 1 has 4, tray 2 has 5."}}),
        q("m2-et-sense-de4", "m2-estimate-tens", 0,
          {"vi":"Ba bạn đoán số hạt trong lọ. Đếm lại được 42 hạt. Ai đoán gần nhất?","en":"Three children guess the seeds in a jar. The count is 42. Whose guess is closest?"},
          {"vi":"Bạn Lan","en":"Lan"},
          [{"vi":"Bạn Huy","en":"Huy","loi":{"vi":"Từ 42 đếm tới số của Huy phải qua mấy hạt? Con so với các bạn khác.","en":"How many steps from 42 to this guess? Compare with the others."}},
            {"vi":"Bạn Mai","en":"Mai","loi":{"vi":"Đoán nhiều hơn thì có gần hơn không? Con tính phần lệch.","en":"Is a bigger guess always closer? Work out how far off it is."}}],
          {"vi":"Lan lệch 42 − 40 = 2 hạt. Huy lệch 12 hạt, Mai lệch 18 hạt.","en":"Lan is off by 42 − 40 = 2. Huy is off by 12 and Mai by 18."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Đoán","en":"Guess"}],"hang":[["Lan",{"vi":"khoảng 40","en":"about 40"}],["Huy",{"vi":"khoảng 30","en":"about 30"}],["Mai",{"vi":"khoảng 60","en":"about 60"}]],"alt":{"vi":"Bảng: Lan đoán khoảng 40, Huy khoảng 30, Mai khoảng 60.","en":"Table: Lan guesses about 40, Huy about 30, Mai about 60."}}),
        q("m2-et-sense-tt3", "m2-estimate-tens", 2,
          {"vi":"Cô đoán khoảng 30 bạn tới xem kịch. Xếp mấy ghế thì dễ đủ chỗ nhất?","en":"The teacher thinks about 30 children will come to a play. How many chairs are most likely to be enough?"},
          {"vi":"40 ghế","en":"40 chairs"},
          [{"vi":"28 ghế","en":"28 chairs","loi":{"vi":"Khoảng 30 có thể là 31, 32 bạn. Lúc ấy có ai phải đứng không?","en":"About 30 could be 31 or 32 children. Would anyone have to stand?"}},
            {"vi":"20 ghế","en":"20 chairs","loi":{"vi":"Số ghế này ít hay nhiều hơn số bạn cô đoán?","en":"Is this fewer or more than the number the teacher thinks?"}}],
          {"vi":"Khoảng 30 có thể hơn 30 một ít. Xếp dư ra thì bạn nào cũng có chỗ.","en":"About 30 may be a few more than 30. With extra chairs, everyone has a seat."}),
        q("m2-et-sense-tt4", "m2-estimate-tens", 2,
          {"vi":"Khay có chỗ hạt dày, chỗ thưa. An tính như chỗ nào cũng dày. Số An đoán thế nào?","en":"A tray has thick parts and thin parts. An counts as if every part is thick. How is An’s guess?"},
          {"vi":"Nhiều hơn số thật","en":"More than the real number"},
          [{"vi":"Ít hơn số thật","en":"Less than the real number","loi":{"vi":"Chỗ thưa có mấy hạt? An lại tính như có nhiều hay ít?","en":"Are there many seeds in the thin parts? How does An count them?"}},
            {"vi":"Đúng bằng số thật","en":"The same as the real number","loi":{"vi":"Chỗ dày và chỗ thưa có số hạt như nhau không?","en":"Do the thick and thin parts have the same number of seeds?"}}],
          {"vi":"Chỗ thưa có ít hạt mà An tính như nhiều hạt. Vì thế số đoán bị dôi ra.","en":"The thin parts have few seeds, but An counts them as many. So the guess is too big."})
      ]
    },
    {
      id: "toan2-bm-trai-phai-2", title: {"vi":"Toán 2 · Luyện tính từ trái sang phải (thêm)","en":"Maths 2 · Practise working left to right (more)"}, goal: GOAL,
      levels: [
        lv("m2-lr-compute", "Tính lần lượt từ trái sang phải", "Working out two steps left to right"),
        lv("m2-lr-story", "Chọn phép tính và giải chuyện hai chặng", "Matching and solving two-step stories")
      ],
      questions: [
        q("m2-lr-compute-de3", "m2-left-to-right", 0,
          {"vi":"Điền hai dấu vào chỗ trống: 40 … 10 … 5 = 35. Chọn cách nào?","en":"Put two signs in the gaps: 40 … 10 … 5 = 35. Which way is right?"},
          {"vi":"Trừ rồi cộng","en":"Minus, then plus"},
          [{"vi":"Cộng rồi trừ","en":"Plus, then minus","loi":{"vi":"Bước đầu ra 50. Bớt 5 nữa thì tới 35 chưa?","en":"The first step gives 50. Take away 5. Do you get to 35?"}},
            {"vi":"Trừ rồi trừ","en":"Minus, then minus","loi":{"vi":"Bước đầu ra 30. Muốn tới 35 thì phải thêm hay bớt?","en":"The first step gives 30. To reach 35, do you add or take away?"}}],
          {"vi":"40 − 10 = 30, rồi 30 + 5 = 35.","en":"40 − 10 = 30, then 30 + 5 = 35."}),
        q("m2-lr-compute-de4", "m2-left-to-right", 1,
          {"vi":"Tính từ trái sang phải. Thẻ nào có kết quả lớn nhất?","en":"Work from left to right. Which card has the largest answer?"},
          {"vi":"Thẻ B","en":"Card B"},
          [{"vi":"Thẻ A","en":"Card A","loi":{"vi":"Con tính bước một của từng thẻ, rồi mới làm bước hai.","en":"Do step one on each card. Then do step two."}},
            {"vi":"Thẻ C","en":"Card C","loi":{"vi":"Thẻ này bớt mấy lần? Con so với các thẻ khác.","en":"How many times does this card take away? Compare it with the others."}}],
          {"vi":"Thẻ A: 20 + 6 = 26. Thẻ B: 50 − 6 = 44. Thẻ C: 20 − 6 = 14.","en":"Card A: 20 + 6 = 26. Card B: 50 − 6 = 44. Card C: 20 − 6 = 14."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phép tính","en":"Work out"}],"hang":[["A","35 − 15 + 6"],["B","35 + 15 − 6"],["C","35 − 15 − 6"]],"alt":{"vi":"Bảng ba thẻ: A là 35 − 15 + 6, B là 35 + 15 − 6, C là 35 − 15 − 6.","en":"Table of three cards: A is 35 − 15 + 6, B is 35 + 15 − 6, C is 35 − 15 − 6."}}),
        q("m2-lr-compute-tt3", "m2-left-to-right", 1,
          {"vi":"Mỗi hình là 5 nhãn dán. Con tặng bạn rồi được cho thêm. Cuối cùng có mấy nhãn?","en":"Each picture is 5 stickers. You give some away, then get more. How many do you have at the end?"},
          {"vi":"35 nhãn","en":"35 stickers"},
          [{"vi":"20 nhãn","en":"20 stickers","loi":{"vi":"Con mới bớt phần đem tặng. Còn hàng cuối nữa.","en":"You only took away the ones you gave. There is one more row."}},
            {"vi":"55 nhãn","en":"55 stickers","loi":{"vi":"Con cộng cả ba hàng rồi. Phần đem tặng thì thêm hay bớt?","en":"You added all three rows. Do you add or take away what you gave?"}}],
          {"vi":"Lúc đầu 30, tặng 10, thêm 15: 30 − 10 = 20, rồi 20 + 15 = 35 nhãn.","en":"Start with 30, give 10, get 15: 30 − 10 = 20, then 20 + 15 = 35 stickers."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"nhãn dán","en":"stickers"},"hang":[{"soHinh":6,"nhan":{"vi":"Lúc đầu","en":"Start"}},{"soHinh":2,"nhan":{"vi":"Tặng bạn","en":"Give"}},{"soHinh":3,"nhan":{"vi":"Được thêm","en":"Get"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 5 nhãn: lúc đầu 6 hình, tặng bạn 2 hình, được thêm 3 hình.","en":"Picture graph, each picture is 5 stickers: start 6, give 2, get 3."}}),
        q("m2-lr-compute-tt4", "m2-left-to-right", 0,
          {"vi":"Bình đổi chỗ 10 và 5 như hình rồi nói: “Vẫn bằng 55.” Bình đúng không?","en":"Binh swaps 10 and 5, as shown, and says: “It is still 55.” Is Binh right?"},
          {"vi":"Đúng, vẫn bằng 55","en":"Yes, still 55"},
          [{"vi":"Sai, bé hơn 55","en":"No, less than 55","loi":{"vi":"Con tính dòng dưới từ trái sang phải: 40 + 5 trước.","en":"Work out the second line from left to right: 40 + 5 first."}},
            {"vi":"Sai, lớn hơn 55","en":"No, more than 55","loi":{"vi":"Dòng dưới có thêm số nào mới không? Con so hai dòng.","en":"Is there a new number in the second line? Compare the two lines."}}],
          {"vi":"40 + 5 = 45, rồi 45 + 10 = 55. Chỉ có phép cộng thì đổi chỗ các số, tổng không đổi.","en":"40 + 5 = 45, then 45 + 10 = 55. When you only add, swapping the numbers keeps the total."},
          {"loai":"day","o":[{"vi":"40 + 10 + 5 = 55","en":"40 + 10 + 5 = 55"},{"vi":"40 + 5 + 10 = ?","en":"40 + 5 + 10 = ?"}],"alt":{"vi":"Hai ô: 40 + 10 + 5 = 55 và 40 + 5 + 10 chưa biết.","en":"Two boxes: 40 + 10 + 5 = 55 and 40 + 5 + 10, unknown."}}),
        q("m2-lr-story-de3", "m2-left-to-right", 2,
          {"vi":"Có 20 cái kẹo. Chuyện nào hợp với phép tính 20 − 5 + 8?","en":"You have 20 sweets. Which story fits 20 − 5 + 8?"},
          {"vi":"Cho 5, rồi được 8","en":"Give 5, then get 8"},
          [{"vi":"Được 5, rồi cho 8","en":"Get 5, then give 8","loi":{"vi":"Dấu đầu tiên là dấu trừ. Kẹo nhiều lên hay ít đi?","en":"The first sign is minus. Do you have more sweets or fewer?"}},
            {"vi":"Cho 5, rồi cho 8","en":"Give 5, then give 8","loi":{"vi":"Con xem dấu đứng trước số 8. Lúc ấy kẹo thêm hay bớt?","en":"Look at the sign before 8. Do the sweets go up or down?"}}],
          {"vi":"Trừ 5 là cho đi 5 cái. Cộng 8 là có thêm 8 cái.","en":"Minus 5 means 5 are given away. Plus 8 means 8 more come."}),
        q("m2-lr-story-de4", "m2-left-to-right", 2,
          {"vi":"Đọc chuyện hộp bánh trong hình. Lúc đầu có mấy cái bánh?","en":"Read the story of the cake box. How many cakes were there at the start?"},
          {"vi":"20 cái","en":"20 cakes"},
          [{"vi":"8 cái","en":"8 cakes","loi":{"vi":"Con thử lấy số này bớt đi 6. Có còn 14 không?","en":"Take 6 away from this number. Do you get 14?"}},
            {"vi":"19 cái","en":"19 cakes","loi":{"vi":"Đó là số bánh lúc cuối. Con đi ngược lại về đầu chuyện.","en":"That is the number at the end. Go back to the start of the story."}}],
          {"vi":"Cho 6 cái thì còn 14 cái. Lúc đầu có 14 + 6 = 20 cái.","en":"After giving 6 away, 14 were left. At the start there were 14 + 6 = 20."},
          {"loai":"day","o":[{"vi":"Lúc đầu: ? cái","en":"Start: ? cakes"},{"vi":"Cho 6 cái, còn 14 cái","en":"Give 6, 14 left"},{"vi":"Thêm 5 cái, có 19 cái","en":"Add 5, now 19"}],"alt":{"vi":"Ba ô: lúc đầu chưa biết, cho 6 cái còn 14 cái, thêm 5 cái có 19 cái.","en":"Three boxes: start unknown, give 6 and 14 are left, add 5 and there are 19."}}),
        q("m2-lr-story-tt3", "m2-left-to-right", 0,
          {"vi":"Bảng kể chuyện một rổ cam. Lúc nào rổ có nhiều cam nhất?","en":"The table tells the story of a basket of oranges. When does it have the most?"},
          {"vi":"Lúc mới có 28 quả","en":"At 28 oranges"},
          [{"vi":"Lúc vừa bán xong","en":"Just after selling","loi":{"vi":"Bán đi thì số cam nhiều lên hay ít đi?","en":"When some are sold, are there more or fewer?"}},
            {"vi":"Lúc hái thêm xong","en":"After picking more","loi":{"vi":"Thêm 9 quả có bù đủ phần bán đi không? Con tính thử.","en":"Do 9 more make up for the ones sold? Work it out."}}],
          {"vi":"Bán xong còn 28 − 12 = 16 quả. Hái thêm có 16 + 9 = 25 quả, vẫn ít hơn 28.","en":"After selling: 28 − 12 = 16. After picking: 16 + 9 = 25, still less than 28."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Event"},{"vi":"Số cam","en":"Oranges"}],"hang":[[{"vi":"Mới có","en":"Start"},"28"],[{"vi":"Bán đi","en":"Sell"},"12"],[{"vi":"Hái thêm","en":"Pick more"},"9"]],"alt":{"vi":"Bảng rổ cam: mới có 28 quả, bán đi 12 quả, hái thêm 9 quả.","en":"Orange basket table: start 28, sell 12, pick 9 more."}}),
        q("m2-lr-story-tt4", "m2-left-to-right", 1,
          {"vi":"Có 30 thẻ, bớt 10 rồi thêm 5 thì còn 25. Nếu thêm 5 trước rồi mới bớt 10 thì sao?","en":"You have 30 cards. Take 10, then add 5: 25 left. What if you add 5 first, then take 10?"},
          {"vi":"Vẫn còn 25 thẻ","en":"Still 25 cards"},
          [{"vi":"Còn 15 thẻ","en":"15 cards","loi":{"vi":"Con làm từng bước: 30 thêm 5 trước đã.","en":"Go one step at a time: first, 30 and 5 more."}},
            {"vi":"Có 35 thẻ","en":"35 cards","loi":{"vi":"Con mới làm bước thêm. Còn một bước nữa.","en":"You only did the adding. There is one more step."}}],
          {"vi":"30 + 5 = 35, rồi 35 − 10 = 25. Vẫn thêm 5 và bớt 10 nên kết quả như cũ.","en":"30 + 5 = 35, then 35 − 10 = 25. You still add 5 and take 10, so the answer is the same."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi11Drills };
})(typeof window === 'undefined' ? globalThis : window);
