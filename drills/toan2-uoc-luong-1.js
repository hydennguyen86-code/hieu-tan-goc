/* Bộ luyện Toán 2 ước lượng, thử lại và chọn cách làm, phần 1: 8 kĩ năng, mỗi kĩ năng 2 câu, mỗi câu 3 đáp án (tt7: kết quả này có hợp lí không; tt8: chọn cách làm đúng, chưa cần ra kết quả).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-uoc-luong.test.js.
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
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
    },
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; }
  };
  function fig(h) {
    var d = DRAW[h.loai](h);
    return { svg: '<svg viewBox="0 0 400 ' + r1(d[0]) + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + r1(d[0] - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + d[1] + '</svg>', alt: h.alt };
  }

  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con chưa cần tính hết. Hãy nghĩ xem kết quả có hợp lí không, hoặc cách làm nào đúng.', en: 'You need not work everything out. Decide if a result is reasonable, or which method is right.' };

  KL.toan2UocLuong1Drills = [
    {
      id: "toan2-ul-qua-10", title: {"vi":"Toán 2 · Ước lượng, chọn cách làm: qua 10 và hơn kém","en":"Maths 2 · Estimate and choose a method: past 10, more and fewer"}, goal: GOAL,
      levels: [
        lv("m2-a20-add", "Cộng qua 10", "Adding across 10"),
        lv("m2-a20-sub", "Trừ qua 10", "Subtracting across 10"),
        lv("m2-ml-find", "Nhiều hơn thì cộng, ít hơn thì trừ", "More: add. Fewer: subtract"),
        lv("m2-ml-who", "Xem ai nhiều hơn, hơn mấy", "Who has more, and how many more")
      ],
      questions: [
        q("m2-a20-add-tt7", "m2-add-sub-20", 1,
          {"vi":"Khay có 8 ô màu. Con tô thêm 6 ô nữa. Bo đoán: “Được hơn 10 ô.” Có hợp lí không?","en":"8 squares are coloured. You colour 6 more. Bo guesses: “That is more than 10.” Is this a sensible guess?"},
          {"vi":"Có, thêm 2 đã đủ 10","en":"Yes, 2 more makes 10"},
          [{"vi":"Không, phải ít hơn 10","en":"No, it is under 10","loi":{"vi":"Con đếm số ô còn trắng rồi so với 6.","en":"Count the white squares, then compare with 6."}},
            {"vi":"Không, vừa đúng 10","en":"No, it is exactly 10","loi":{"vi":"Con tô cho đầy khay rồi xem còn ô nào chưa tô không.","en":"Fill the tray first. Do you still have squares to colour?"}}],
          {"vi":"Thêm 2 là đủ 10, mà con thêm tới 6 nên được hơn 10. Tính ra 8 + 6 = 14.","en":"Adding 2 makes 10, and you add 6, so it is more than 10. 8 + 6 = 14."},
          {"loai":"luoi","dong":["#####","###.."],"alt":{"vi":"Khay mười ô có 8 ô màu và 2 ô trắng.","en":"A ten-frame with 8 coloured squares and 2 white ones."}}),
        q("m2-a20-add-tt8", "m2-add-sub-20", 0,
          {"vi":"Con tính 8 + 7 bằng cách làm cho đủ 10 trước. Con nên tách số 7 thế nào?","en":"You work out 8 + 7 by making 10 first. How should you split 7?"},
          {"vi":"Tách 7 thành 2 và 5","en":"Split 7 into 2 and 5"},
          [{"vi":"Tách 7 thành 3 và 4","en":"Split 7 into 3 and 4","loi":{"vi":"Con cộng 8 với 3 xem có vừa đúng 10 không.","en":"Add 8 and 3. Is that exactly 10?"}},
            {"vi":"Tách 7 thành 1 và 6","en":"Split 7 into 1 and 6","loi":{"vi":"Con cộng 8 với 1 xem đã đủ 10 chưa.","en":"Add 8 and 1. Is that 10 yet?"}}],
          {"vi":"8 cần thêm 2 để đủ 10. Tách 7 thành 2 và 5 rồi tính 10 + 5 = 15.","en":"8 needs 2 more to make 10. Split 7 into 2 and 5, then 10 + 5 = 15."},
          {"loai":"luoi","dong":["#####","###.."],"alt":{"vi":"Khay mười ô có 8 ô màu và 2 ô trắng.","en":"A ten-frame with 8 coloured squares and 2 white ones."}}),
        q("m2-a20-sub-tt7", "m2-add-sub-20", 2,
          {"vi":"Mỗi ô là 1 viên bi. Con cho bạn 7 viên. An nói: “Còn ít hơn 10 viên.” An nói đúng không?","en":"Each square is 1 marble. You give away 7. An says: “Fewer than 10 are left.” Is An right?"},
          {"vi":"Đúng, cho hơn 5 viên","en":"Yes, 7 is over 5"},
          [{"vi":"Sai, còn hơn 10 viên","en":"No, over 10 are left","loi":{"vi":"Con thử cho đi 5 viên trước xem còn mấy viên.","en":"Try giving away 5 first. How many are left?"}},
            {"vi":"Sai, còn đúng 10 viên","en":"No, exactly 10 are left","loi":{"vi":"Cho đi mấy viên thì còn đúng 10? Con so số đó với 7.","en":"How many must go to leave exactly 10? Compare that with 7."}}],
          {"vi":"Cho 5 viên thì còn đúng 10. Cho 7 viên thì còn ít hơn 10: 15 − 7 = 8.","en":"Giving 5 leaves exactly 10. Giving 7 leaves fewer than 10: 15 − 7 = 8."},
          {"loai":"luoi","dong":["#####","#####","#####"],"alt":{"vi":"Ba hàng, mỗi hàng 5 ô màu.","en":"Three rows of 5 coloured squares."}}),
        q("m2-a20-sub-tt8", "m2-add-sub-20", 2,
          {"vi":"Con tính 13 − 8 bằng cách trừ về 10 trước. Đầu tiên con bớt mấy?","en":"You work out 13 − 8 by going back to 10 first. How many do you take away first?"},
          {"vi":"Bớt 3 trước","en":"Take 3 first"},
          [{"vi":"Bớt 5 trước","en":"Take 5 first","loi":{"vi":"Con lấy 13 bớt 5 xem có về đúng 10 không.","en":"Take 5 from 13. Do you land on 10?"}},
            {"vi":"Bớt 8 trước","en":"Take 8 first","loi":{"vi":"Bớt 8 một lần thì con có dừng ở 10 không?","en":"If you take 8 in one go, do you stop at 10?"}}],
          {"vi":"13 − 3 = 10. Còn phải bớt 5 nữa: 10 − 5 = 5.","en":"13 − 3 = 10. There are 5 more to take: 10 − 5 = 5."},
          {"loai":"luoi","dong":["#####","#####","###.."],"alt":{"vi":"Ba hàng ô: hai hàng đủ 5 ô màu, hàng cuối 3 ô màu.","en":"Three rows: two full rows of 5 coloured squares and a last row with 3."}}),
        q("m2-ml-find-tt7", "m2-more-less", 0,
          {"vi":"Minh có 12 quyển vở, ít hơn Chi 5 quyển. Na nói: “Chi có 7 quyển.” Na nói đúng không?","en":"Minh has 12 notebooks. That is 5 fewer than Chi. Na says: “Chi has 7.” Is Na right?"},
          {"vi":"Sai, Chi phải nhiều hơn Minh","en":"No, Chi must have more"},
          [{"vi":"Đúng, 12 − 5 = 7","en":"Yes, 12 − 5 = 7","loi":{"vi":"Con cho Chi 7 quyển rồi xem Minh có ít hơn Chi không.","en":"Give Chi 7 notebooks. Does Minh have fewer than Chi?"}},
            {"vi":"Sai, hai bạn phải bằng nhau","en":"No, they must be equal","loi":{"vi":"Con đọc lại đề. Hai bạn có hơn kém nhau không?","en":"Read it again. Does one have more than the other?"}}],
          {"vi":"Minh ít hơn Chi nên Chi có nhiều hơn: 12 + 5 = 17 quyển.","en":"Minh has fewer, so Chi has more: 12 + 5 = 17 notebooks."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Số vở","en":"Notebooks"}],"hang":[[{"vi":"Minh","en":"Minh"},{"vi":"12","en":"12"}],[{"vi":"Chi","en":"Chi"},{"vi":"?","en":"?"}]],"alt":{"vi":"Bảng số vở: Minh 12 quyển, Chi chưa biết.","en":"Table of notebooks: Minh 12, Chi unknown."}}),
        q("m2-ml-find-tt8", "m2-more-less", 1,
          {"vi":"Tổ 1 trồng 14 cây, nhiều hơn Tổ 2 là 6 cây. Con tìm số cây của Tổ 2 thế nào?","en":"Group 1 planted 14 trees. That is 6 more than Group 2. How do you find Group 2’s trees?"},
          {"vi":"Lấy 14 trừ 6","en":"Take 6 from 14"},
          [{"vi":"Lấy 14 cộng 6","en":"Add 6 to 14","loi":{"vi":"Con tìm xem tổ nào trồng được ít cây hơn.","en":"Find which group planted fewer trees."}},
            {"vi":"Lấy luôn số 6","en":"Just use 6","loi":{"vi":"6 là số cây của Tổ 2 hay là phần hơn nhau?","en":"Is 6 the trees in Group 2, or the difference?"}}],
          {"vi":"Tổ 1 nhiều hơn nên Tổ 2 ít hơn 6 cây: 14 − 6 = 8 cây.","en":"Group 1 has more, so Group 2 has 6 fewer: 14 − 6 = 8 trees."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Group"},{"vi":"Số cây","en":"Trees"}],"hang":[[{"vi":"Tổ 1","en":"Group 1"},{"vi":"14","en":"14"}],[{"vi":"Tổ 2","en":"Group 2"},{"vi":"?","en":"?"}]],"alt":{"vi":"Bảng số cây: Tổ 1 trồng 14 cây, Tổ 2 chưa biết.","en":"Table of trees: Group 1 planted 14, Group 2 unknown."}}),
        q("m2-ml-who-tt7", "m2-more-less", 1,
          {"vi":"Con xem số quả ở hai rổ. Lan nói: “Cam nhiều hơn lê 26 quả.” Có hợp lí không?","en":"The chart shows the fruit in two baskets. Lan says: “There are 26 more oranges than pears.” Is that sensible?"},
          {"vi":"Không, 26 là tất cả","en":"No, 26 is the total"},
          [{"vi":"Có, 16 + 10 = 26","en":"Yes, 16 + 10 = 26","loi":{"vi":"Con nối mỗi quả cam với một quả lê, rồi đếm cam thừa ra.","en":"Match each orange with a pear, then count the spare oranges."}},
            {"vi":"Không, cam ít hơn lê","en":"No, there are fewer oranges","loi":{"vi":"Con nhìn lại xem cột nào cao hơn.","en":"Look again. Which bar is taller?"}}],
          {"vi":"26 là số quả của cả hai rổ. Cam nhiều hơn lê 16 − 10 = 6 quả.","en":"26 is the fruit in both baskets. There are 16 − 10 = 6 more oranges."},
          {"loai":"cot","donVi":{"vi":"quả","en":"fruits"},"vach":2,"cot":[{"nhan":{"vi":"Cam","en":"Oranges"},"so":16},{"nhan":{"vi":"Lê","en":"Pears"},"so":10}],"alt":{"vi":"Biểu đồ cột: cam 16 quả, lê 10 quả.","en":"Bar chart: 16 oranges, 10 pears."}}),
        q("m2-ml-who-tt8", "m2-more-less", 0,
          {"vi":"Biểu đồ cho biết số bông hoa của Hoa và Mai. Muốn biết Hoa hơn Mai mấy bông, con làm cách nào?","en":"The chart shows Hoa’s and Mai’s flowers. How do you find how many more Hoa has than Mai?"},
          {"vi":"Lấy 15 trừ 9","en":"Take 9 from 15"},
          [{"vi":"Lấy 15 cộng 9","en":"Add 15 and 9","loi":{"vi":"Cách này cho biết cả hai bạn có mấy bông. Đề hỏi gì nhỉ?","en":"This tells you how many they have in all. What does the question ask?"}},
            {"vi":"Chỉ đếm hoa của Hoa","en":"Count only Hoa’s flowers","loi":{"vi":"Thế là con mới biết một bạn. Con so với ai nữa?","en":"That is only one child. Who do you compare with?"}}],
          {"vi":"Hỏi hơn mấy thì lấy số lớn trừ số bé: 15 − 9 = 6 bông.","en":"To find how many more, take the smaller from the larger: 15 − 9 = 6 flowers."},
          {"loai":"tranh","moiHinh":3,"vat":{"vi":"bông hoa","en":"flowers"},"hang":[{"nhan":{"vi":"Hoa","en":"Hoa"},"soHinh":5},{"nhan":{"vi":"Mai","en":"Mai"},"soHinh":3}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 3 bông hoa: Hoa 5 hình, Mai 3 hình.","en":"Pictogram, each icon is 3 flowers: Hoa 5 icons, Mai 3 icons."}})
      ]
    },
    {
      id: "toan2-ul-co-nho", title: {"vi":"Toán 2 · Ước lượng, chọn cách làm: có nhớ, cân và rót","en":"Maths 2 · Estimate and choose a method: carrying, kg and litres"}, goal: GOAL,
      levels: [
        lv("m2-a100-add", "Cộng có nhớ", "Adding with a carry"),
        lv("m2-a100-sub", "Trừ có nhớ", "Subtracting by swapping a ten"),
        lv("m2-kl-mass", "Cân và ki-lô-gam", "Balance and kilograms"),
        lv("m2-kl-litre", "Đo nước bằng lít", "Measuring water in litres")
      ],
      questions: [
        q("m2-a100-add-tt7", "m2-add-sub-100", 2,
          {"vi":"Bảng ghi số bi ở hai hộp. Huy đoán: “Gộp lại được hơn 60 viên.” Huy đoán có đúng không?","en":"The table shows the marbles in two boxes. Huy guesses: “There are over 60 altogether.” Is Huy right?"},
          {"vi":"Đúng, có hơn 60 viên","en":"Yes, there are over 60"},
          [{"vi":"Sai, chỉ hơn 50 viên","en":"No, only just over 50","loi":{"vi":"3 chục với 2 chục là 5 chục. Con gộp nốt 7 và 6 xem sao.","en":"3 tens and 2 tens make 5 tens. Now put 7 and 6 together."}},
            {"vi":"Sai, có hơn 70 viên","en":"No, there are over 70","loi":{"vi":"Con đếm lại xem hai hộp có mấy chục viên.","en":"Count again. How many tens are in the two boxes?"}}],
          {"vi":"30 + 20 = 50, 7 + 6 = 13. Tất cả có 50 + 13 = 63 viên, hơn 60.","en":"30 + 20 = 50 and 7 + 6 = 13. That makes 50 + 13 = 63, which is over 60."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Số bi","en":"Marbles"}],"hang":[[{"vi":"Hộp A","en":"Box A"},{"vi":"37","en":"37"}],[{"vi":"Hộp B","en":"Box B"},{"vi":"26","en":"26"}]],"alt":{"vi":"Bảng số bi: Hộp A 37 viên, Hộp B 26 viên.","en":"Table of marbles: Box A 37, Box B 26."}}),
        q("m2-a100-add-tt8", "m2-add-sub-100", 2,
          {"vi":"Con tính nhẩm 48 + 9. Cách nào vừa nhanh vừa đúng?","en":"You work out 48 + 9 in your head. Which way is quick and right?"},
          {"vi":"48 + 10 rồi bớt 1","en":"48 + 10, then 1 less"},
          [{"vi":"48 + 10 rồi thêm 1","en":"48 + 10, then 1 more","loi":{"vi":"10 nhiều hơn 9. Con vừa thêm thừa hay thêm thiếu?","en":"10 is more than 9. Did you add too much or too little?"}},
            {"vi":"48 + 10 là xong","en":"48 + 10 and stop","loi":{"vi":"Con so 10 với 9 xem hai số có bằng nhau không.","en":"Compare 10 with 9. Are they the same?"}}],
          {"vi":"Thêm 10 là thừa 1 so với thêm 9, nên bớt lại 1: 58 − 1 = 57.","en":"Adding 10 is 1 too many, so take 1 back: 58 − 1 = 57."}),
        q("m2-a100-sub-tt7", "m2-add-sub-100", 0,
          {"vi":"Bảng ghi số trang của một cuốn sách. Vy nói: “Mình còn hơn 40 trang chưa đọc.” Vy nói đúng không?","en":"The table shows the pages in a book. Vy says: “I still have over 40 pages to read.” Is Vy right?"},
          {"vi":"Sai, còn ít hơn 40 trang","en":"No, fewer than 40 left"},
          [{"vi":"Đúng, còn hơn 40 trang","en":"Yes, over 40 left","loi":{"vi":"Con bớt 20 trước, rồi bớt thêm 8 xem còn mấy.","en":"Take away 20 first, then 8 more. How many are left?"}},
            {"vi":"Sai, còn đúng 40 trang","en":"No, exactly 40 left","loi":{"vi":"Con cộng 40 với 28 xem có ra 63 không.","en":"Add 40 and 28. Do you get 63?"}}],
          {"vi":"63 − 20 = 43, bớt tiếp 8 thì còn 35 trang. 35 ít hơn 40.","en":"63 − 20 = 43, then 8 less leaves 35 pages. 35 is less than 40."},
          {"loai":"bang","cot":[{"vi":"Sách","en":"Book"},{"vi":"Số trang","en":"Pages"}],"hang":[[{"vi":"Cả cuốn","en":"Whole book"},{"vi":"63","en":"63"}],[{"vi":"Đã đọc","en":"Read"},{"vi":"28","en":"28"}]],"alt":{"vi":"Bảng số trang: cả cuốn 63 trang, đã đọc 28 trang.","en":"Table of pages: whole book 63, already read 28."}}),
        q("m2-a100-sub-tt8", "m2-add-sub-100", 1,
          {"vi":"Con tính 74 − 29 được 45. Muốn thử lại xem đúng chưa, con làm phép tính nào?","en":"You worked out 74 − 29 and got 45. Which sum checks your answer?"},
          {"vi":"45 + 29","en":"45 + 29"},
          [{"vi":"74 + 29","en":"74 + 29","loi":{"vi":"74 là số lúc đầu. Thêm 29 nữa thì có về lại 74 không?","en":"74 is where you began. If you add 29, do you get back to 74?"}},
            {"vi":"45 − 29","en":"45 − 29","loi":{"vi":"Vừa rồi con bớt 29. Làm gì để quay về số lúc đầu?","en":"You already took 29 away. How do you get back to the start?"}}],
          {"vi":"Thêm lại phần đã bớt thì về số lúc đầu: 45 + 29 = 74. Vậy con tính đúng.","en":"Put back what you took and you reach the start: 45 + 29 = 74. So it is right."}),
        q("m2-kl-mass-tt7", "m2-kg-litre", 1,
          {"vi":"Tùng ghi cân nặng của hai đồ vật như bảng. Số Tùng ghi cho cặp sách có hợp lí không?","en":"Tung writes the mass of two things in the table. Is the number for the school bag sensible?"},
          {"vi":"Không, cặp nhẹ hơn nhiều","en":"No, it is much lighter"},
          [{"vi":"Có, cặp nặng hơn gạo","en":"Yes, it is heavier than rice","loi":{"vi":"Con đeo được cặp đi học. Con có đeo nổi hai túi gạo này không?","en":"You can carry your bag to school. Could you carry two of these rice bags?"}},
            {"vi":"Không, cặp phải nặng hơn","en":"No, it is even heavier","loi":{"vi":"Nặng hơn thế nữa thì con có đeo đi học được không?","en":"If it were even heavier, could you carry it to school?"}}],
          {"vi":"Cặp sách chỉ nặng vài ki-lô-gam. 25 kg nặng gần bằng một bạn lớp 2.","en":"A school bag weighs just a few kilograms. 25 kg is about as heavy as a Year 2 child."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Thing"},{"vi":"Cân nặng","en":"Mass"}],"hang":[[{"vi":"Cặp sách","en":"School bag"},{"vi":"25 kg","en":"25 kg"}],[{"vi":"Túi gạo","en":"Rice bag"},{"vi":"10 kg","en":"10 kg"}]],"alt":{"vi":"Bảng cân nặng Tùng ghi: cặp sách 25 kg, túi gạo 10 kg.","en":"Tung’s table: school bag 25 kg, rice bag 10 kg."}}),
        q("m2-kl-mass-tt8", "m2-kg-litre", 0,
          {"vi":"Con có cân đĩa nhưng không có quả cân. Làm sao biết túi cam hay túi táo nặng hơn?","en":"You have a balance but no weights. How can you tell if the oranges or the apples are heavier?"},
          {"vi":"Đặt mỗi túi một bên","en":"Put one bag on each side"},
          [{"vi":"Đặt hai túi cùng một bên","en":"Put both on one side","loi":{"vi":"Thế thì bên kia trống. Con có so được hai túi không?","en":"Then the other side is empty. Can you compare the two bags?"}},
            {"vi":"Xem túi nào to hơn","en":"See which bag is bigger","loi":{"vi":"Một túi bông thật to có chắc là nặng không?","en":"Is a huge bag of cotton wool sure to be heavy?"}}],
          {"vi":"Đặt mỗi túi một bên. Bên nào thấp xuống thì túi bên đó nặng hơn.","en":"Put one bag on each side. The side that goes down has the heavier bag."}),
        q("m2-kl-litre-tt7", "m2-kg-litre", 2,
          {"vi":"Bảng ghi lượng nước trong bình của lớp. Nam nói: “Bình này rót được hơn 20 cốc nhỏ.” Có hợp lí không?","en":"The table shows the water in the class bottle. Nam says: “It fills more than 20 small cups.” Is that sensible?"},
          {"vi":"Có, cốc chưa tới 1 l","en":"Yes, a cup is under 1 l"},
          [{"vi":"Không, chỉ được 20 cốc","en":"No, only 20 cups","loi":{"vi":"Nếu cốc nào cũng to bằng ca 1 l thì mới thế. Con nhớ lại cái cốc nhỏ nhé.","en":"That works if every cup is as big as a 1 l jug. Think of a small cup."}},
            {"vi":"Không, chỉ được 1 cốc","en":"No, only 1 cup","loi":{"vi":"Rót xong một cốc nhỏ thì bình to đã hết nước chưa?","en":"After one small cup, is the big bottle empty?"}}],
          {"vi":"Cốc nhỏ chứa ít hơn 1 l. 1 l rót được vài cốc nên 20 l rót được hơn 20 cốc.","en":"A small cup holds less than 1 l. 1 l fills a few cups, so 20 l fills more than 20."},
          {"loai":"bang","cot":[{"vi":"Đồ đựng","en":"Container"},{"vi":"Lượng nước","en":"Water"}],"hang":[[{"vi":"Bình to","en":"Big bottle"},{"vi":"20 l","en":"20 l"}],[{"vi":"Ca","en":"Jug"},{"vi":"1 l","en":"1 l"}]],"alt":{"vi":"Bảng lượng nước: bình to 20 l, ca 1 l.","en":"Table of water: big bottle 20 l, jug 1 l."}}),
        q("m2-kl-litre-tt8", "m2-kg-litre", 2,
          {"vi":"Xem sức chứa hai can. Can to đang đầy, can nhỏ rỗng. Làm sao để can to còn đúng 2 l?","en":"See how much each can holds. The big one is full, the small one empty. How do you leave exactly 2 l in the big one?"},
          {"vi":"Rót đầy can nhỏ","en":"Fill the small can"},
          [{"vi":"Rót ra một nửa can to","en":"Pour out half of it","loi":{"vi":"Nhìn bằng mắt thì con có biết chắc còn mấy lít không?","en":"Just by looking, can you be sure how many litres are left?"}},
            {"vi":"Rót hết can to","en":"Pour it all out","loi":{"vi":"Rót hết thì trong can to còn mấy lít?","en":"If you pour it all out, how many litres are left in the big can?"}}],
          {"vi":"Can nhỏ đầy là 3 l nên can to bớt 3 l: 5 − 3 = 2 l.","en":"The small can takes 3 l, so the big can loses 3 l: 5 − 3 = 2 l."},
          {"loai":"cot","donVi":{"vi":"lít","en":"litres"},"vach":1,"cot":[{"nhan":{"vi":"Can to","en":"Big can"},"so":5},{"nhan":{"vi":"Can nhỏ","en":"Small can"},"so":3}],"alt":{"vi":"Biểu đồ sức chứa: can to 5 l, can nhỏ 3 l.","en":"Chart of how much each holds: big can 5 l, small can 3 l."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2UocLuong1Drills };
})(typeof window === 'undefined' ? globalThis : window);
