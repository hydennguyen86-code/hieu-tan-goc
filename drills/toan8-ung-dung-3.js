/* Bộ luyện Toán 8 trong đời thực, phần 3: 14 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m8-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan8-ung-dung.test.js.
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
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng toán vào việc thật hằng ngày.', en: 'Two questions per skill: using maths in everyday life.' };

  KL.toan8UngDung3Drills = [
    {
      id: "toan8-ud-du-lieu", title: {"vi":"Toán 8 · Xác suất, biểu đồ và lãi kép trong đời thực","en":"Maths 8 · Probability, charts and compound interest in real life"}, goal: GOAL,
      levels: [
        lv("m8-pr-classic", "Tính xác suất khi các kết quả đồng khả năng", "Probability with equally likely outcomes"),
        lv("m8-pr-experiment", "Tính và dùng xác suất thực nghiệm", "Finding and using experimental probability"),
        lv("m8-dc-collect", "Phân loại dữ liệu và chọn mẫu", "Classifying data and choosing samples"),
        lv("m8-dc-chart", "Đọc và phân tích biểu đồ", "Reading and analysing charts"),
        lv("m8-cc-read", "Đọc biểu đồ có hai trục và đổi thang", "Reading charts with two axes and different scales"),
        lv("m8-cc-decide", "Dùng số liệu khí hậu để so sánh và quyết định", "Using climate data to compare and decide"),
        lv("m8-ci-formula", "Lập phép tính lãi kép theo kì hạn", "Setting up compound interest for each term"),
        lv("m8-ci-growth", "Dùng phép tăng, giảm đều theo phần trăm", "Using steady percentage growth and decay")
      ],
      questions: [
        q("m8-pr-classic-tt1", "m8-probability", 1,
          {"vi":"Hộp rút thăm có các phiếu giống hệt nhau như bảng. Ban tổ chức muốn xác suất rút trúng bình nước là 1/3 và chỉ bỏ thêm phiếu bình nước. Cần thêm mấy phiếu?","en":"A raffle box holds identical tickets as shown. The organisers want the probability of a bottle to be 1/3 and will add only bottle tickets. How many must they add?"},
          {"vi":"6 phiếu","en":"6 tickets"},
          [{"vi":"4 phiếu","en":"4 tickets","loi":{"vi":"Con thử bỏ thêm 4 phiếu rồi đếm lại cả hai: phiếu bình nước và phiếu trong hộp.","en":"Try adding 4 tickets, then recount both the bottle tickets and all the tickets."}},
            {"vi":"10 phiếu","en":"10 tickets","loi":{"vi":"Con thử bỏ thêm 10 phiếu rồi tính lại xác suất trúng bình nước.","en":"Try adding 10 tickets and work out the probability again."}},
            {"vi":"12 phiếu","en":"12 tickets","loi":{"vi":"Con thử bỏ thêm 12 phiếu rồi tính lại xác suất trúng bình nước.","en":"Try adding 12 tickets and work out the probability again."}}],
          {"vi":"Hộp có 30 phiếu, 6 phiếu bình nước. Thêm x phiếu thì (6 + x)/(30 + x) = 1/3, được x = 6. Thử lại: 12/36 = 1/3.","en":"The box has 30 tickets, 6 for bottles. Adding x gives (6 + x)/(30 + x) = 1/3, so x = 6. Check: 12/36 = 1/3."},
          {"loai":"bang","cot":[{"vi":"Quà","en":"Prize"},{"vi":"Số phiếu","en":"Tickets"}],"hang":[[{"vi":"Bình nước","en":"Bottle"},{"vi":"6","en":"6"}],[{"vi":"Sổ tay","en":"Notebook"},{"vi":"9","en":"9"}],[{"vi":"Móc khoá","en":"Keychain"},{"vi":"15","en":"15"}]],"alt":{"vi":"Bảng số phiếu quà: Bình nước 6, Sổ tay 9, Móc khoá 15","en":"Prize ticket table: Bottle 6, Notebook 9, Keychain 15"}}),
        q("m8-pr-classic-tt2", "m8-probability", 3,
          {"vi":"Trong hộp kín có 4 thẻ ghi tên tổ trưởng cùng cỡ và một số thẻ dự bị giống hệt nhau để rút thăm trực nhật. Chưa biết số thẻ dự bị, có tính được xác suất rút trúng thẻ tổ trưởng không?","en":"A closed box holds 4 identical leader cards plus some identical spare cards for duty draw. Without knowing the spare count, can you find the probability of drawing a leader card?"},
          {"vi":"Chưa đủ dữ kiện vì chưa biết tổng số thẻ trong hộp","en":"Not enough data without knowing the total cards in the box"},
          [{"vi":"Tính được ngay là 1/4 vì có 4 thẻ tổ trưởng","en":"Yes, it is 1/4 because there are 4 leader cards","loi":{"vi":"Thử hai trường hợp hộp có thêm 4 thẻ dự bị và 6 thẻ dự bị để xem xác suất có đổi không.","en":"Test two cases with 4 spare cards and 6 spare cards to see if the probability changes."}},
            {"vi":"Tính được ngay là 1/2 vì chỉ có hai loại thẻ","en":"Yes, it is 1/2 because there are two card types","loi":{"vi":"Hai loại thẻ chỉ có xác suất bằng nhau khi số lượng mỗi loại bằng nhau; hãy thử thay đổi số thẻ dự bị.","en":"Two types are equally likely only when their counts match; try changing the spare count."}},
            {"vi":"Tính được ngay là 1 vì hộp có thẻ tổ trưởng","en":"Yes, it is 1 because the box has leader cards","loi":{"vi":"Xác suất bằng 1 nghĩa là lần nào rút cũng trúng. Hộp này có chắc như vậy không?","en":"A probability of 1 means every draw wins. Is that sure for this box?"}}],
          {"vi":"Xác suất là 4 chia cho tổng số thẻ. Nếu có 4 thẻ dự bị thì xác suất 4/8 = 1/2; nếu có 6 thẻ dự bị thì là 4/10 = 2/5.","en":"Probability is 4 divided by the total. With 4 spares it is 4/8 = 1/2; with 6 spares it is 4/10 = 2/5."}),
        q("m8-pr-experiment-tt1", "m8-probability", 0,
          {"vi":"Biểu đồ tranh ghi kết quả 100 lượt quay vòng quay ở hội sách. Dựa theo kết quả này, nếu có 400 lượt quay tiếp theo thì dự kiến có khoảng bao nhiêu lượt trúng sách truyện?","en":"The pictograph shows 100 book-fair wheel spins. Based on these results, about how many of the next 400 spins are expected to win a storybook?"},
          {"vi":"Khoảng 140 lượt","en":"About 140 spins"},
          [{"vi":"Khoảng 35 lượt","en":"About 35 spins","loi":{"vi":"35 lượt là kết quả trong 100 lượt đầu; đề hỏi ước lượng cho 400 lượt quay tiếp theo.","en":"35 spins was out of 100 spins; the question asks for an estimate out of 400 spins."}},
            {"vi":"Khoảng 180 lượt","en":"About 180 spins","loi":{"vi":"Hãy kiểm tra lại hàng trên biểu đồ tranh xem đã đọc đúng hàng của sách truyện chưa.","en":"Check the pictograph rows to make sure you read the storybook row."}},
            {"vi":"Khoảng 80 lượt","en":"About 80 spins","loi":{"vi":"Số này ứng với loại quà ít lượt nhất trên biểu đồ; hãy đọc lại số hình ở hàng sách truyện.","en":"This matches the smallest prize row; recheck the icon count for storybooks."}}],
          {"vi":"Sách truyện có 3,5 · 10 = 35 lượt trong 100 lượt, xác suất thực nghiệm là 0,35. Trong 400 lượt có khoảng 400 · 0,35 = 140 lượt.","en":"Storybooks had 3.5 · 10 = 35 of 100 spins (0.35). Out of 400 spins, expect about 400 · 0.35 = 140."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"lượt","en":"spins"},"hang":[{"nhan":{"vi":"Sách truyện","en":"Storybook"},"soHinh":3.5},{"nhan":{"vi":"Bút chì","en":"Pencil"},"soHinh":4.5},{"nhan":{"vi":"Nhãn vở","en":"Label"},"soHinh":2}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 10 lượt): Sách truyện 3,5 hình (35 lượt), Bút chì 4,5 hình (45 lượt), Nhãn vở 2 hình (20 lượt)","en":"Pictograph (each icon = 10 spins): Storybook 3.5 icons (35), Pencil 4.5 icons (45), Label 2 icons (20)"}}),
        q("m8-pr-experiment-tt2", "m8-probability", 2,
          {"vi":"Kiểm tra ngẫu nhiên 80 hộp sữa chua tại xưởng thấy 4 hộp bị hở nắp. Hà tính xác suất thực nghiệm và rút kết luận như sơ đồ dưới đây. Hà sai ở đâu?","en":"Randomly checking 80 yogurt cups at a plant found 4 loose lids. Ha computed experimental probability and drew a conclusion below. Where is Ha wrong?"},
          {"vi":"Coi xác suất thực nghiệm là con số chắc chắn tuyệt đối","en":"Treated experimental probability as an exact guarantee"},
          [{"vi":"Chia nhầm 4 cho 80 thành 0,05 thay vì 0,5","en":"Divided 4 by 80 wrongly as 0.05 instead of 0.5","loi":{"vi":"4 : 80 đúng bằng 0,05. Con tưởng tượng mở 20 hộp bất kì: có thể gặp những số hộp lỗi nào?","en":"4 : 80 is indeed 0.05. Imagine opening any 20 cups: what numbers of faulty ones could you find?"}},
            {"vi":"Phải chia 80 cho 4 để ra xác suất là 20","en":"Should divide 80 by 4 to get probability 20","loi":{"vi":"Xác suất nằm từ 0 đến 1 nên không thể bằng 20. Con tưởng tượng mở 20 hộp bất kì: có thể gặp những số hộp lỗi nào?","en":"A probability lies from 0 to 1, so it cannot be 20. Imagine opening any 20 cups: what numbers of faulty ones could you find?"}},
            {"vi":"Mẫu 80 hộp quá nhỏ nên không tính được tỉ lệ lỗi","en":"80 cups is too small to compute a fault rate","loi":{"vi":"Có 80 hộp thì vẫn tính được tỉ lệ lỗi. Con tưởng tượng mở 20 hộp bất kì: có thể gặp những số hộp lỗi nào?","en":"You can still find a fault rate from 80 cups. Imagine opening any 20 cups: what numbers of faulty ones could you find?"}}],
          {"vi":"4 : 80 = 0,05 chỉ giúp ước lượng trung bình khoảng 1 hộp lỗi trong 20 hộp, không bảo đảm mọi lô 20 hộp đều có đúng 1 hộp lỗi.","en":"4 : 80 = 0.05 only estimates about 1 faulty cup per 20 on average; it does not guarantee every 20 cups has exactly 1."},
          {"loai":"day","o":[{"vi":"Thử 80 hộp, 4 hộp lỗi","en":"Test 80 cups, 4 faulty"},{"vi":"Tính 4 : 80 = 0,05","en":"Compute 4 : 80 = 0.05"},{"vi":"Chắc chắn 20 hộp có 1 lỗi","en":"Every 20 cups has 1 fault"}],"alt":{"vi":"Sơ đồ kết luận: Thử 80 hộp, 4 hộp lỗi → Tính 4 : 80 = 0,05 → Chắc chắn 20 hộp có 1 lỗi","en":"Conclusion flow: Test 80 cups, 4 faulty → Compute 4 : 80 = 0.05 → Every 20 cups has 1 fault"}}),
        q("m8-dc-collect-tt1", "m8-data-charts", 2,
          {"vi":"Nhà trường làm phiếu hỏi về bữa trưa ở căng tin, gồm bốn mục như bảng. Những mục nào cho số liệu rời rạc?","en":"A school lunch survey has the four items shown. Which items give discrete data?"},
          {"vi":"Mục 2 và mục 4","en":"Items 2 and 4"},
          [{"vi":"Chỉ mục 2","en":"Item 2 only","loi":{"vi":"Con thử viết vài câu trả lời có thể có cho từng mục còn lại rồi xem lại.","en":"Write a few possible answers for each other item and look again."}},
            {"vi":"Mục 1 và mục 4","en":"Items 1 and 4","loi":{"vi":"Con thử viết vài câu trả lời cho mục 1. Đó có phải là số không?","en":"Write a few answers for item 1. Are they numbers?"}},
            {"vi":"Mục 2, mục 3 và mục 4","en":"Items 2, 3 and 4","loi":{"vi":"Con thử xem ở mỗi mục, câu trả lời 14,5 có nghĩa không.","en":"For each item, check whether an answer of 14.5 makes sense."}}],
          {"vi":"Số bữa và số bạn đếm được từng đơn vị nên là số liệu rời rạc. Thời gian ăn có thể là 14,5 phút nên liên tục. Tên món không phải là số.","en":"Meals and tablemates are counted one by one, so they are discrete. Eating time can be 14.5 minutes, so it is continuous. Dish names are not numbers."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Nội dung hỏi","en":"Question"}],"hang":[[{"vi":"Mục 1","en":"Item 1"},{"vi":"Tên món thích","en":"Favourite dish"}],[{"vi":"Mục 2","en":"Item 2"},{"vi":"Số bữa/tuần","en":"Meals/week"}],[{"vi":"Mục 3","en":"Item 3"},{"vi":"Thời gian ăn","en":"Eating time"}],[{"vi":"Mục 4","en":"Item 4"},{"vi":"Số bạn cùng ăn","en":"Tablemates"}]],"alt":{"vi":"Bảng bốn mục khảo sát: Mục 1 Tên món thích, Mục 2 Số bữa/tuần, Mục 3 Thời gian ăn, Mục 4 Số bạn cùng ăn","en":"Four survey items: Item 1 Favourite dish, Item 2 Meals/week, Item 3 Eating time, Item 4 Tablemates"}}),
        q("m8-dc-collect-tt2", "m8-data-charts", 0,
          {"vi":"Minh muốn tính thời gian trung bình học sinh khối 8 đi từ nhà đến trường. Câu hỏi nào trong phiếu giúp Minh có đúng dữ liệu cần dùng?","en":"Minh wants to find the average time Grade 8 students take to get to school. Which survey question gives the data Minh needs?"},
          {"vi":"Sáng nay bạn đi đến trường mất mấy phút?","en":"How many minutes did you take to school today?"},
          [{"vi":"Bạn thấy đường đến trường lâu hay nhanh?","en":"Does your trip to school feel long or short?","loi":{"vi":"Con thử viết ba câu trả lời cho câu hỏi này rồi tính trung bình xem được không.","en":"Write three answers to this question. Can you find their average?"}},
            {"vi":"Nhà bạn cách trường bao nhiêu ki-lô-mét?","en":"How many kilometres is your home from school?","loi":{"vi":"Hai bạn ở cùng khoảng cách, một đi bộ, một đi xe máy. Thời gian có như nhau không?","en":"Two students live equally far; one walks, one rides a motorbike. Do they take the same time?"}},
            {"vi":"Bạn thường đến trường lúc mấy giờ sáng?","en":"What time do you usually arrive at school?","loi":{"vi":"Hai bạn cùng đến lúc 6 giờ 45. Con có biết ai đi lâu hơn không?","en":"Two students both arrive at 6:45. Can you tell who took longer?"}}],
          {"vi":"Muốn tính thời gian trung bình thì mỗi bạn phải cho một số phút. Cảm nhận lâu hay nhanh không phải là số; quãng đường và giờ đến không cho biết đi mất bao lâu.","en":"To find an average time, each student must give a number of minutes. A feeling is not a number; distance and arrival time do not tell how long the trip took."}),
        q("m8-dc-chart-tt1", "m8-data-charts", 3,
          {"vi":"Biểu đồ ghi số sách bốn khối quyên góp. Trường đặt mục tiêu 325 cuốn. Đến nay trường đã đạt bao nhiêu phần trăm mục tiêu?","en":"The chart shows the books donated by four grades. The school’s goal is 325 books. What percent of the goal has it reached?"},
          {"vi":"80%","en":"80%"},
          [{"vi":"20%","en":"20%","loi":{"vi":"Con ước lượng xem số sách đã có hơn hay kém một nửa mục tiêu.","en":"Estimate: is the number collected more or less than half the goal?"}},
            {"vi":"125%","en":"125%","loi":{"vi":"Con so tổng số sách với 325 xem trường đã vượt mục tiêu chưa.","en":"Compare the total with 325: has the school passed its goal?"}},
            {"vi":"65%","en":"65%","loi":{"vi":"Con cộng lại cả bốn cột rồi lấy 65% của 325 xem có khớp không.","en":"Add all four bars again, then take 65% of 325. Do they match?"}}],
          {"vi":"Bốn khối góp 50 + 60 + 80 + 70 = 260 cuốn. 260 : 325 = 0,8 = 80%.","en":"The four grades gave 50 + 60 + 80 + 70 = 260 books. 260 : 325 = 0.8 = 80%."},
          {"loai":"cot","vach":10,"donVi":{"vi":"cuốn","en":"books"},"cot":[{"nhan":{"vi":"Khối 6","en":"Grade 6"},"so":50},{"nhan":{"vi":"Khối 7","en":"Grade 7"},"so":60},{"nhan":{"vi":"Khối 8","en":"Grade 8"},"so":80},{"nhan":{"vi":"Khối 9","en":"Grade 9"},"so":70}],"alt":{"vi":"Biểu đồ cột số sách quyên góp: Khối 6 là 50 cuốn, Khối 7 là 60 cuốn, Khối 8 là 80 cuốn, Khối 9 là 70 cuốn","en":"Book donation bar chart: Grade 6 is 50, Grade 7 is 60, Grade 8 is 80, Grade 9 is 70"}}),
        q("m8-dc-chart-tt2", "m8-data-charts", 1,
          {"vi":"Biểu đồ tranh ghi số suất ăn bán ra tại căng tin trong ba buổi trưa. Muốn cho thấy rõ tỉ lệ phần trăm mỗi món trong 100%, nên vẽ biểu đồ nào và món Cơm sườn chiếm bao nhiêu phần trăm?","en":"The pictograph shows cafeteria meals sold over three lunches. To clearly show each dish's share of 100%, which chart fits best and what percent is Pork rice?"},
          {"vi":"Biểu đồ hình quạt tròn, 45%","en":"Pie chart, 45%"},
          [{"vi":"Biểu đồ đoạn thẳng, 45%","en":"Line chart, 45%","loi":{"vi":"Tỉ lệ 45% đúng nhưng biểu đồ đoạn thẳng dùng cho dữ liệu thay đổi theo thời gian, không dùng cho phần trăm các món.","en":"45% is right, but line charts track change over time rather than parts of a 100% total."}},
            {"vi":"Biểu đồ hình quạt tròn, 90%","en":"Pie chart, 90%","loi":{"vi":"90 là số suất Cơm sườn chứ không phải phần trăm; hãy chia 90 cho tổng số suất cả ba món.","en":"90 is the meal count, not the percentage; divide 90 by the total of all three dishes."}},
            {"vi":"Biểu đồ hình quạt tròn, 30%","en":"Pie chart, 30%","loi":{"vi":"30% là tỉ lệ của món Bún bò; hãy tính lại phần trăm của Cơm sườn trên tổng 200 suất.","en":"30% is Beef noodle's share; recalculate Pork rice's share out of 200 total meals."}}],
          {"vi":"Tổng số suất là 90 + 60 + 50 = 200. Cơm sườn chiếm 90 : 200 = 45%. Để biểu diễn phần trăm trên tổng 100%, dùng biểu đồ hình quạt tròn.","en":"Total meals: 90 + 60 + 50 = 200. Pork rice is 90 : 200 = 45%. A pie chart best shows shares of 100%."},
          {"loai":"tranh","moiHinh":20,"vat":{"vi":"suất","en":"meals"},"hang":[{"nhan":{"vi":"Cơm sườn","en":"Pork rice"},"soHinh":4.5},{"nhan":{"vi":"Bún bò","en":"Beef noodle"},"soHinh":3},{"nhan":{"vi":"Mì xào","en":"Fried noodle"},"soHinh":2.5}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 20 suất): Cơm sườn 4,5 hình (90 suất), Bún bò 3 hình (60 suất), Mì xào 2,5 hình (50 suất)","en":"Pictograph (each icon = 20 meals): Pork rice 4.5 icons (90), Beef noodle 3 icons (60), Fried noodle 2.5 icons (50)"}}),
        q("m8-cc-read-tt1", "m8-climate-charts", 1,
          {"vi":"Bảng ghi lượng mưa (mm) và nhiệt độ cao nhất trung bình (°C) trong bốn tháng ở một thành phố ven biển (số liệu giả sử). Tháng nào vừa mưa nhiều nhất vừa có nhiệt độ thấp nhất?","en":"The table lists monthly rainfall (mm) and average high temperature (°C) for four months in a coastal city (hypothetical). Which month has both the most rain and the lowest temperature?"},
          {"vi":"Tháng 11","en":"November"},
          [{"vi":"Tháng 3","en":"March","loi":{"vi":"Hãy so sánh cả hai cột lượng mưa và nhiệt độ của tháng này với ba tháng còn lại.","en":"Compare both the rainfall and temperature columns for this month against the other three."}},
            {"vi":"Tháng 6","en":"June","loi":{"vi":"Tháng này có nhiệt độ cao nhất chứ không thấp nhất; hãy kiểm tra đủ cả hai điều kiện trong đề.","en":"This month has the highest temperature, not the lowest; check both conditions in the prompt."}},
            {"vi":"Tháng 9","en":"September","loi":{"vi":"Hãy dò lại cột lượng mưa để tìm số lớn nhất và cột nhiệt độ để tìm số nhỏ nhất.","en":"Scan the rainfall column for the largest number and the temperature column for the smallest."}}],
          {"vi":"Trong bốn tháng, tháng 11 có lượng mưa lớn nhất (290 mm) và nhiệt độ thấp nhất (26 °C), thoả mãn cả hai điều kiện.","en":"Among the four months, November has both the highest rainfall (290 mm) and the lowest temperature (26 °C)."},
          {"loai":"bang","cot":[{"vi":"Tháng","en":"Month"},{"vi":"Mưa (mm)","en":"Rain (mm)"},{"vi":"Nhiệt °C","en":"Temp °C"}],"hang":[[{"vi":"Tháng 3","en":"Mar"},{"vi":"40","en":"40"},{"vi":"28","en":"28"}],[{"vi":"Tháng 6","en":"Jun"},{"vi":"110","en":"110"},{"vi":"33","en":"33"}],[{"vi":"Tháng 9","en":"Sep"},{"vi":"240","en":"240"},{"vi":"30","en":"30"}],[{"vi":"Tháng 11","en":"Nov"},{"vi":"290","en":"290"},{"vi":"26","en":"26"}]],"alt":{"vi":"Bảng khí hậu bốn tháng: Tháng 3 mưa 40 mm nhiệt 28 °C, Tháng 6 mưa 110 mm nhiệt 33 °C, Tháng 9 mưa 240 mm nhiệt 30 °C, Tháng 11 mưa 290 mm nhiệt 26 °C","en":"Climate table: Mar 40 mm 28 °C, Jun 110 mm 33 °C, Sep 240 mm 30 °C, Nov 290 mm 26 °C"}}),
        q("m8-cc-read-tt2", "m8-climate-charts", 3,
          {"vi":"Bảng ghi nhiệt độ trung bình (°C) của tháng nóng nhất và tháng lạnh nhất ở bốn nơi (số liệu giả sử). Nơi nào nhiệt độ trong năm thay đổi nhiều nhất?","en":"The table gives the mean temperature (°C) of the hottest and coldest months in four places (made-up data). Where does the temperature change most over the year?"},
          {"vi":"Nơi C","en":"Place C"},
          [{"vi":"Nơi A","en":"Place A","loi":{"vi":"Con kẻ một trục nhiệt độ, đánh dấu hai số của mỗi nơi rồi so khoảng cách.","en":"Draw a temperature scale, mark both numbers for each place and compare the gaps."}},
            {"vi":"Nơi B","en":"Place B","loi":{"vi":"Nơi B có tháng nóng nhất cao nhất. Con xem tháng lạnh nhất ở đó thế nào.","en":"Place B has the highest hottest month. What is its coldest month like?"}},
            {"vi":"Nơi D","en":"Place D","loi":{"vi":"Con kẻ một trục nhiệt độ, đánh dấu hai số của mỗi nơi rồi so khoảng cách.","en":"Draw a temperature scale, mark both numbers for each place and compare the gaps."}}],
          {"vi":"Lấy tháng nóng nhất trừ tháng lạnh nhất: A 14 °C, B 9 °C, C 17 °C, D 15 °C. Nơi C chênh nhiều nhất dù không phải nơi nóng nhất.","en":"Subtract the coldest from the hottest: A 14 °C, B 9 °C, C 17 °C, D 15 °C. Place C changes most, though it is not the hottest."},
          {"loai":"bang","cot":[{"vi":"Nơi","en":"Place"},{"vi":"Nóng nhất","en":"Hottest"},{"vi":"Lạnh nhất","en":"Coldest"}],"hang":[[{"vi":"A","en":"A"},{"vi":"30","en":"30"},{"vi":"16","en":"16"}],[{"vi":"B","en":"B"},{"vi":"34","en":"34"},{"vi":"25","en":"25"}],[{"vi":"C","en":"C"},{"vi":"22","en":"22"},{"vi":"5","en":"5"}],[{"vi":"D","en":"D"},{"vi":"28","en":"28"},{"vi":"13","en":"13"}]],"alt":{"vi":"Bảng ba cột, nhiệt độ tháng nóng nhất và lạnh nhất: A 30 và 16; B 34 và 25; C 22 và 5; D 28 và 13.","en":"Three-column table, hottest and coldest month: A 30 and 16; B 34 and 25; C 22 and 5; D 28 and 13."}}),
        q("m8-cc-decide-tt1", "m8-climate-charts", 0,
          {"vi":"Biểu đồ ghi lượng mưa trung bình (mm) bốn tháng đầu năm ở một vùng trồng hoa (số liệu giả sử). Giống hoa chỉ hợp tháng có lượng mưa từ 80 mm đến 160 mm. Nên chọn những tháng nào?","en":"The chart shows average rainfall (mm) for the first four months in a flower region (hypothetical). A flower thrives when rainfall is from 80 mm to 160 mm. Which months fit?"},
          {"vi":"Tháng 2 và tháng 3","en":"February and March"},
          [{"vi":"Chỉ tháng 2","en":"February only","loi":{"vi":"Hãy kiểm tra lại cả mốc 160 mm xem có nằm trong khoảng từ 80 mm đến 160 mm không.","en":"Check whether the 160 mm reading also falls within 80 mm to 160 mm."}},
            {"vi":"Tháng 1 và tháng 2","en":"January and February","loi":{"vi":"Hãy so sánh cột tháng 1 trên biểu đồ với mức tối thiểu 80 mm mà giống hoa cần.","en":"Compare January's bar on the chart with the 80 mm minimum requirement."}},
            {"vi":"Tháng 3 và tháng 4","en":"March and April","loi":{"vi":"Hãy so sánh cột tháng 4 trên biểu đồ với giới hạn trên 160 mm.","en":"Compare April's bar on the chart with the 160 mm upper limit."}}],
          {"vi":"Tháng 1 (40 mm) quá ít, tháng 4 (240 mm) quá nhiều. Cả tháng 2 (80 mm) và tháng 3 (160 mm) đều nằm trong khoảng 80 đến 160 mm.","en":"Jan (40 mm) is too dry and Apr (240 mm) is too wet. Both Feb (80 mm) and Mar (160 mm) lie in the 80–160 mm range."},
          {"loai":"cot","vach":40,"donVi":{"vi":"mm","en":"mm"},"cot":[{"nhan":{"vi":"Tháng 1","en":"Jan"},"so":40},{"nhan":{"vi":"Tháng 2","en":"Feb"},"so":80},{"nhan":{"vi":"Tháng 3","en":"Mar"},"so":160},{"nhan":{"vi":"Tháng 4","en":"Apr"},"so":240}],"alt":{"vi":"Biểu đồ cột lượng mưa bốn tháng: Tháng 1 là 40 mm, Tháng 2 là 80 mm, Tháng 3 là 160 mm, Tháng 4 là 240 mm","en":"Rainfall bar chart: Jan 40 mm, Feb 80 mm, Mar 160 mm, Apr 240 mm"}}),
        q("m8-cc-decide-tt2", "m8-climate-charts", 2,
          {"vi":"Nhóm bạn muốn chọn tháng đi dã ngoại vừa khô ráo vừa mát mẻ, nhưng hiện chỉ có biểu đồ cột ghi lượng mưa trung bình 12 tháng của nơi đó. Nhóm còn thiếu dữ kiện nào?","en":"Friends want a dry and cool month for a picnic, but only have a 12-month average rainfall bar chart for that place. What data is still missing?"},
          {"vi":"Số liệu nhiệt độ trung bình các tháng tại nơi đó","en":"Monthly average temperature data for that place"},
          [{"vi":"Lượng mưa trung bình của một thành phố khác","en":"Average rainfall of a different city","loi":{"vi":"Lượng mưa nơi khác không cho biết nơi dự định đi có mát mẻ hay không; hãy xem tiêu chí nào chưa có số liệu.","en":"Another city's rainfall cannot tell if this place is cool; check which criterion has no data."}},
            {"vi":"Số ngày của từng tháng trong năm đó","en":"The number of days in each month of that year","loi":{"vi":"Số ngày trong tháng đã cố định theo lịch và không cho biết trời nóng hay mát.","en":"Month lengths are fixed by the calendar and do not show whether it is hot or cool."}},
            {"vi":"Không thiếu gì vì tháng ít mưa luôn là tháng mát nhất","en":"Nothing is missing since the driest month is always coolest","loi":{"vi":"Nhiều vùng có tháng mùa khô rất nắng nóng; cần có số liệu nhiệt độ riêng mới đánh giá được độ mát.","en":"Dry months can still be very hot in many regions; separate temperature data is needed to judge coolness."}}],
          {"vi":"Biểu đồ lượng mưa chỉ giúp chọn tháng khô ráo; để biết tháng nào mát mẻ, cần thêm số liệu nhiệt độ trung bình các tháng.","en":"A rainfall chart only shows dryness; choosing a cool month requires monthly temperature data as well."}),
        q("m8-ci-formula-tt1", "m8-compound-interest", 2,
          {"vi":"Giả sử bác Tư gửi 100 triệu đồng, lãi nhập vốn sau mỗi kì, lãi suất không đổi. Sau 2 kì, bác có 108,16 triệu đồng. Lãi suất mỗi kì là bao nhiêu?","en":"Suppose Mr Tu deposits 100 million VND, compounded each period at a fixed rate. After 2 periods he has 108.16 million VND. What is the rate per period?"},
          {"vi":"4%","en":"4%"},
          [{"vi":"4,08%","en":"4.08%","loi":{"vi":"Con tính số tiền sau kì 1, rồi tính tiếp kì 2 với lãi suất này.","en":"Find the amount after period 1, then after period 2, using this rate."}},
            {"vi":"8,16%","en":"8.16%","loi":{"vi":"Con thử với lãi suất này: sau kì 1 bác đã có bao nhiêu tiền?","en":"Try this rate: how much would he have after just period 1?"}},
            {"vi":"2%","en":"2%","loi":{"vi":"Con tính số tiền sau kì 1, rồi tính tiếp kì 2 với lãi suất này.","en":"Find the amount after period 1, then after period 2, using this rate."}}],
          {"vi":"Sau 2 kì, vốn được nhân 108,16 : 100 = 1,0816 lần. Vì 1,04² = 1,0816 nên mỗi kì nhân 1,04, tức lãi suất 4%.","en":"Over 2 periods the money is multiplied by 108.16 : 100 = 1.0816. Since 1.04² = 1.0816, each period multiplies by 1.04, a rate of 4%."}),
        q("m8-ci-formula-tt2", "m8-compound-interest", 0,
          {"vi":"Giả sử gửi 100 triệu đồng, lãi suất 6%/năm, kì hạn 6 tháng, lãi nhập vốn sau mỗi kì. Duy tính tổng tiền sau 2 năm như sơ đồ. Duy sai ở đâu?","en":"Suppose 100 million VND is deposited at 6% per year, compounded every 6 months. Duy finds the total after 2 years as shown. Where is Duy wrong?"},
          {"vi":"Lấy lãi suất cả năm làm lãi suất một kì","en":"Used the yearly rate as the rate per period"},
          [{"vi":"Đếm sai số kì, trong 2 năm chỉ có 2 kì","en":"Miscounted: 2 years has only 2 periods","loi":{"vi":"2 năm có đúng 4 lần 6 tháng. Theo cách của Duy, sau đúng 1 năm tiền lãi là bao nhiêu? Con so với sổ ghi 6%/năm.","en":"Count how many 6-month blocks are in 2 years. By Duy’s method, how much interest is there after exactly 1 year? Compare it with 6% per year."}},
            {"vi":"Phải cộng 1,06 bốn lần thay vì nhân lặp","en":"Should add 1.06 four times, not multiply","loi":{"vi":"Lãi nhập vốn thì phải nhân lặp. Theo cách của Duy, sau đúng 1 năm tiền lãi là bao nhiêu? Con so với sổ ghi 6%/năm.","en":"With compounding, each period multiplies the new amount. By Duy’s method, how much interest is there after exactly 1 year? Compare it with 6% per year."}},
            {"vi":"Phải nhân với 0,06 thay vì nhân với 1,06","en":"Should multiply by 0.06, not by 1.06","loi":{"vi":"Nhân với 0,06 thì tiền còn 6 triệu, ít hơn vốn. Theo cách của Duy, sau đúng 1 năm tiền lãi là bao nhiêu? Con so với sổ ghi 6%/năm.","en":"Multiplying by 0.06 leaves 6 million, less than the deposit. By Duy’s method, how much interest is there after exactly 1 year? Compare it with 6% per year."}}],
          {"vi":"6% là lãi suất cả năm, một kì 6 tháng chỉ có 3%. Đúng là 100 · 1,03⁴ ≈ 112,55 triệu đồng.","en":"6% is for a whole year, so a 6-month period earns only 3%. The right total is 100 · 1.03⁴ ≈ 112.55 million VND."},
          {"loai":"day","o":[{"vi":"2 năm có 4 kì","en":"2 years: 4 periods"},{"vi":"Mỗi kì nhân 1,06","en":"Each period: times 1.06"},{"vi":"Tổng: 100 · 1,06⁴","en":"Total: 100 · 1.06⁴"}],"alt":{"vi":"Sơ đồ các bước: 2 năm có 4 kì; Mỗi kì nhân 1,06; Tổng: 100 · 1,06⁴.","en":"Steps: 2 years: 4 periods; Each period: times 1.06; Total: 100 · 1.06⁴."}}),
        q("m8-ci-growth-tt1", "m8-compound-interest", 3,
          {"vi":"Giả sử một tiệm mở cửa 30 ngày mỗi tháng có doanh thu tháng 1 và tháng 2 như biểu đồ. Nếu tháng 3 tiếp tục tăng đúng tỉ lệ phần trăm đó so với tháng 2, doanh thu tháng 3 là bao nhiêu?","en":"Suppose a shop open 30 days a month has Month 1 and Month 2 revenues shown. If Month 3 grows by the same percentage over Month 2, what is Month 3's revenue?"},
          {"vi":"312,5 triệu đồng","en":"312.5 million VND"},
          [{"vi":"300 triệu đồng","en":"300 million VND","loi":{"vi":"Cách này cộng đều 50 triệu như tăng tuyến tính; hãy tính tỉ lệ phần trăm tăng từ tháng 1 sang tháng 2 rồi áp cho tháng 2.","en":"This adds a flat 50M linearly; find the percentage growth from Month 1 to Month 2 and apply it to Month 2."}},
            {"vi":"275 triệu đồng","en":"275 million VND","loi":{"vi":"25 triệu chỉ là 10% của tháng 2; hãy chia doanh thu tháng 2 cho tháng 1 để tìm đúng hệ số tăng.","en":"25M is only 10% of Month 2; divide Month 2 by Month 1 to find the exact growth factor."}},
            {"vi":"350 triệu đồng","en":"350 million VND","loi":{"vi":"Hãy kiểm tra lại thương 250 : 200 rồi nhân thương đó với doanh thu tháng 2.","en":"Recheck the ratio 250 : 200 and multiply that factor by Month 2's revenue."}}],
          {"vi":"Hệ số tăng là 250 : 200 = 1,25 (tăng 25%). Doanh thu tháng 3 là 250 · 1,25 = 312,5 triệu đồng. Số 30 ngày là thông tin thừa.","en":"The growth factor is 250 : 200 = 1.25 (+25%). Month 3 revenue is 250 · 1.25 = 312.5 million VND. The 30 days is extra."},
          {"loai":"cot","vach":50,"donVi":{"vi":"triệu","en":"M"},"cot":[{"nhan":{"vi":"Tháng 1","en":"Month 1"},"so":200},{"nhan":{"vi":"Tháng 2","en":"Month 2"},"so":250}],"alt":{"vi":"Biểu đồ cột doanh thu (triệu đồng): Tháng 1 là 200 triệu, Tháng 2 là 250 triệu","en":"Revenue bar chart (million VND): Month 1 is 200M, Month 2 is 250M"}}),
        q("m8-ci-growth-tt2", "m8-compound-interest", 1,
          {"vi":"Giả sử cứ sau 5 giờ, lượng caffeine trong người giảm một nửa. Một người lớn uống cà phê lúc 14 giờ, trong người có 80 mg caffeine. Lúc 24 giờ còn khoảng bao nhiêu?","en":"Suppose the caffeine in the body halves every 5 hours. An adult drinks coffee at 14:00 and has 80 mg of caffeine in the body. About how much is left at 24:00?"},
          {"vi":"20 mg","en":"20 mg"},
          [{"vi":"0 mg","en":"0 mg","loi":{"vi":"Con tính lượng còn lại lúc 19 giờ, rồi tính tiếp 5 giờ sau đó.","en":"Find the amount left at 19:00, then go on for 5 more hours."}},
            {"vi":"40 mg","en":"40 mg","loi":{"vi":"Con kẻ trục thời gian từ 14 giờ đến 24 giờ rồi ghi lượng còn lại ở từng mốc.","en":"Draw a time line from 14:00 to 24:00 and write the amount left at each mark."}},
            {"vi":"10 mg","en":"10 mg","loi":{"vi":"Con kẻ trục thời gian từ 14 giờ đến 24 giờ rồi ghi lượng còn lại ở từng mốc.","en":"Draw a time line from 14:00 to 24:00 and write the amount left at each mark."}}],
          {"vi":"Từ 14 giờ đến 24 giờ là 10 giờ, tức 2 lần 5 giờ. Lúc 19 giờ còn 40 mg, lúc 24 giờ còn 80 · 0,5² = 20 mg. Vì vậy uống cà phê buổi chiều dễ khó ngủ.","en":"From 14:00 to 24:00 is 10 hours, or two 5-hour steps. At 19:00 there is 40 mg, at 24:00 there is 80 · 0.5² = 20 mg. That is why afternoon coffee can keep people awake."})
      ]
    },
    {
      id: "toan8-ud-hinh-chop", title: {"vi":"Toán 8 · Pythagore và hình chóp trong đời thực","en":"Maths 8 · Pythagoras and pyramids in real life"}, goal: GOAL,
      levels: [
        lv("m8-py-theorem", "Dùng định lí Pythagore đúng cạnh huyền", "Using the Pythagorean theorem with the right hypotenuse"),
        lv("m8-py-apply", "Dùng định lí Pythagore đảo và giải bài toán thật", "Using the converse and solving real problems"),
        lv("m8-pm-area", "Tính diện tích xung quanh hình chóp đều", "Lateral area of a regular pyramid"),
        lv("m8-pm-volume", "Dùng công thức thể tích hình chóp đều", "Using the volume formula of a regular pyramid"),
        lv("m8-tp-net", "Nhận ra các mặt và các đoạn trong hình chóp tam giác đều", "Faces and key segments of a regular triangular pyramid"),
        lv("m8-tp-measure", "Tính số bìa và thể tích hình chóp tam giác đều", "Card needed and volume of a regular triangular pyramid")
      ],
      questions: [
        q("m8-py-theorem-tt1", "m8-pythagoras", 1,
          {"vi":"Sân bóng mini vẽ trên lưới ô vuông như hình, mỗi cạnh ô dài 10 m. Cầu thủ chuyền bóng thẳng theo đường chéo từ góc trên trái tới góc dưới phải. Đường bóng dài bao nhiêu mét?","en":"A mini football pitch is shown on a grid where each square side is 10 m. A player passes straight diagonally from the top-left corner to the bottom-right corner. How long is the pass?"},
          {"vi":"50 m","en":"50 m"},
          [{"vi":"70 m","en":"70 m","loi":{"vi":"Số này là tổng hai cạnh sân đi vòng theo mép; đường chéo luôn ngắn hơn tổng hai cạnh kề.","en":"This is the sum of two sides around the edge; a diagonal is always shorter than that sum."}},
            {"vi":"10 m","en":"10 m","loi":{"vi":"Đường chéo phải dài hơn cả chiều dài 40 m của sân; hãy kiểm tra lại quan hệ bình phương ba cạnh.","en":"The diagonal must be longer than the 40 m length; review the squared relationship of the three sides."}},
            {"vi":"25 m","en":"25 m","loi":{"vi":"25 m còn ngắn hơn cả hai cạnh 30 m và 40 m của sân; thử bình phương 25 để đối chiếu.","en":"25 m is shorter than both 30 m and 40 m sides; square 25 to compare with the sum of squares."}}],
          {"vi":"Sân rộng 30 m, dài 40 m. Đường chéo là cạnh huyền: 30² + 40² = 900 + 1 600 = 2 500 = 50², nên dài 50 m.","en":"The pitch is 30 m by 40 m. Its diagonal is the hypotenuse: 30² + 40² = 2 500 = 50², giving 50 m."},
          {"loai":"luoi","dong":["####","####","####"],"alt":{"vi":"Lưới chữ nhật kín gồm 3 hàng và 4 cột ô vuông bằng nhau","en":"Filled rectangular grid of 3 rows and 4 columns of equal squares"}}),
        q("m8-py-theorem-tt2", "m8-pythagoras", 3,
          {"vi":"Chiếc thang dài 10 m dựa vào tường thẳng đứng, chân thang cách tường 6 m. Bảo tính độ cao đầu thang trên tường như sơ đồ dưới đây. Bảo sai ở đâu?","en":"A 10 m ladder leans against a vertical wall with its foot 6 m from the wall. Bao computed the height on the wall below. Where is Bao wrong?"},
          {"vi":"Coi chiếc thang là cạnh góc vuông thay vì cạnh huyền","en":"Treated the ladder as a leg instead of the hypotenuse"},
          [{"vi":"Tính nhầm 10² + 6² thành 136 thay vì 64","en":"Computed 10² + 6² wrongly as 136 instead of 64","loi":{"vi":"10² + 6² đúng bằng 136. Con so độ cao Bảo tìm được với chiều dài chiếc thang. Thang dựng nghiêng có thể vươn tới đó không?","en":"10² + 6² is indeed 136. Compare Bao’s height with the length of the ladder. Can a leaning ladder reach that high?"}},
            {"vi":"Độ cao đầu thang luôn lớn hơn chiều dài chiếc thang","en":"The height on the wall always exceeds the ladder length","loi":{"vi":"Con dựng nghiêng một cây bút vào tường. Đầu bút cao hơn hay thấp hơn chiều dài cây bút?","en":"Lean a pen against a wall. Is its top higher or lower than the pen is long?"}},
            {"vi":"Chưa đổi 10 m và 6 m sang đơn vị xăng-ti-mét","en":"Did not convert 10 m and 6 m into centimetres","loi":{"vi":"Cùng đơn vị mét thì không cần đổi. Con so độ cao Bảo tìm được với chiều dài chiếc thang. Thang dựng nghiêng có thể vươn tới đó không?","en":"Both are in metres, so no change is needed. Compare Bao’s height with the length of the ladder. Can a leaning ladder reach that high?"}}],
          {"vi":"Thang 10 m là cạnh huyền nên bình phương độ cao là 10² − 6² = 100 − 36 = 64 = 8², tức đầu thang cao 8 m.","en":"The 10 m ladder is the hypotenuse, so height² = 10² − 6² = 64 = 8², giving 8 m."},
          {"loai":"day","o":[{"vi":"Cách tường 6 m, thang 10 m","en":"Base 6 m, ladder 10 m"},{"vi":"Cao² = 10² + 6² = 136","en":"Height² = 10² + 6² = 136"},{"vi":"Độ cao lớn hơn 10 m","en":"Height exceeds 10 m"}],"alt":{"vi":"Sơ đồ tính độ cao thang: Cách tường 6 m, thang 10 m → Cao² = 10² + 6² = 136 → Độ cao lớn hơn 10 m","en":"Ladder height flow: Base 6 m, ladder 10 m → Height² = 10² + 6² = 136 → Height exceeds 10 m"}}),
        q("m8-py-apply-tt1", "m8-pythagoras", 0,
          {"vi":"Hộp bút có đáy trong hình chữ nhật dài 12 cm, rộng 9 cm. Bỏ qua bề dày của bút. Trong bốn cây bút ở bảng, cây dài nhất nào đặt nằm sát đáy vẫn vừa hộp?","en":"A pencil box has a flat inside base 12 cm by 9 cm. Ignore how thick the pens are. Which is the longest pen in the table that can lie flat on the base?"},
          {"vi":"Bút B","en":"Pen B"},
          [{"vi":"Bút A","en":"Pen A","loi":{"vi":"Bút A vừa hộp. Con thử xem có cách đặt nào cho cây dài hơn nằm vừa không.","en":"Pen A fits. Is there a way to lay a longer pen flat?"}},
            {"vi":"Bút C","en":"Pen C","loi":{"vi":"Con vẽ hình chữ nhật 12 cm × 9 cm lên giấy rồi đo đoạn dài nhất nằm trong hình.","en":"Draw a 12 cm by 9 cm rectangle on paper and measure the longest line inside it."}},
            {"vi":"Bút D","en":"Pen D","loi":{"vi":"Con vẽ hình chữ nhật 12 cm × 9 cm lên giấy rồi đo đoạn dài nhất nằm trong hình.","en":"Draw a 12 cm by 9 cm rectangle on paper and measure the longest line inside it."}}],
          {"vi":"Đoạn dài nhất trong đáy là đường chéo: 12² + 9² = 225 = 15², nên dài 15 cm. Bút B dài 14,5 cm đặt chéo thì vừa, bút C và D dài hơn 15 cm.","en":"The longest line on the base is the diagonal: 12² + 9² = 225 = 15², so it is 15 cm. Pen B (14.5 cm) fits diagonally. Pens C and D are longer than 15 cm."},
          {"loai":"bang","cot":[{"vi":"Bút","en":"Pen"},{"vi":"Dài (cm)","en":"Length (cm)"}],"hang":[[{"vi":"A","en":"A"},{"vi":"11,5","en":"11.5"}],[{"vi":"B","en":"B"},{"vi":"14,5","en":"14.5"}],[{"vi":"C","en":"C"},{"vi":"15,5","en":"15.5"}],[{"vi":"D","en":"D"},{"vi":"20,5","en":"20.5"}]],"alt":{"vi":"Bảng hai cột, chiều dài bút: A 11,5 cm; B 14,5 cm; C 15,5 cm; D 20,5 cm.","en":"Two-column table, pen lengths: A 11.5 cm; B 14.5 cm; C 15.5 cm; D 20.5 cm."}}),
        q("m8-py-apply-tt2", "m8-pythagoras", 2,
          {"vi":"Một cánh diều có đuôi dài 2 m đang bay thẳng đứng phía trên cọc cách người thả 15 m trên sân phẳng. Dây diều căng thẳng dài 25 m. Diều bay cao hơn tay người thả mấy mét?","en":"A kite with a 2 m tail hovers directly above a stake 15 m away on flat ground. Its taut string is 25 m long. How high above the holder's hand is the kite?"},
          {"vi":"20 m","en":"20 m"},
          [{"vi":"10 m","en":"10 m","loi":{"vi":"Cách này lấy hiệu hai độ dài thay vì dùng quan hệ bình phương; hãy thử 15² + 10² xem có bằng 25² không.","en":"This subtracts the two lengths directly; check whether 15² + 10² equals 25²."}},
            {"vi":"40 m","en":"40 m","loi":{"vi":"Cánh diều không thể bay cao hơn chiều dài 25 m của đoạn dây đang giữ nó.","en":"The kite cannot fly higher than the 25 m string holding it."}},
            {"vi":"22 m","en":"22 m","loi":{"vi":"Độ dài đuôi diều 2 m không thuộc tam giác vuông tạo bởi dây và mặt đất; thử kiểm tra 15² + 22² với 25².","en":"The 2 m tail is not part of the right triangle; check 15² + 22² against 25²."}}],
          {"vi":"Dây 25 m là cạnh huyền, khoảng cách ngang 15 m là cạnh góc vuông: cao² = 25² − 15² = 400 = 20², nên cao 20 m. Đuôi diều 2 m thừa.","en":"The 25 m string is the hypotenuse: height² = 25² − 15² = 400 = 20², giving 20 m. The 2 m tail is extra."}),
        q("m8-pm-area-tt1", "m8-pyramids", 2,
          {"vi":"Bốn mẫu mái chòi đều là hình chóp tứ giác đều, số đo như bảng. Chỉ lợp tôn bốn mặt bên, bỏ qua mép ghép. Mẫu nào tốn nhiều tôn nhất?","en":"Four hut roofs are all regular square pyramids, with the sizes shown. Only the four side faces get metal sheets; ignore the overlaps. Which roof needs the most metal?"},
          {"vi":"Mẫu 2","en":"Roof 2"},
          [{"vi":"Mẫu 1","en":"Roof 1","loi":{"vi":"Con tính diện tích bốn mặt bên của mẫu này rồi so với các mẫu khác.","en":"Find the area of the four side faces of this roof and compare it with the others."}},
            {"vi":"Mẫu 3","en":"Roof 3","loi":{"vi":"Mẫu này có đáy rộng nhất. Con tính diện tích bốn mặt bên xem có nhiều nhất không.","en":"This roof has the widest base. Find its four side faces: is the total the largest?"}},
            {"vi":"Mẫu 4","en":"Roof 4","loi":{"vi":"Mẫu này có trung đoạn dài nhất. Con tính diện tích bốn mặt bên xem có nhiều nhất không.","en":"This roof has the longest slant height. Find its four side faces: is the total the largest?"}}],
          {"vi":"Lấy nửa chu vi đáy nhân trung đoạn. Mẫu 1: 12 · 5 = 60 m²; mẫu 2: 10 · 6,5 = 65 m²; mẫu 3: 14 · 4 = 56 m²; mẫu 4: 8 · 8 = 64 m².","en":"The lateral area is half the base perimeter times the slant height. Roof 1: 12 · 5 = 60 m²; roof 2: 10 · 6.5 = 65 m²; roof 3: 14 · 4 = 56 m²; roof 4: 8 · 8 = 64 m²."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Roof"},{"vi":"Cạnh đáy (m)","en":"Base edge (m)"},{"vi":"Trung đoạn (m)","en":"Slant height (m)"}],"hang":[[{"vi":"1","en":"1"},{"vi":"6","en":"6"},{"vi":"5","en":"5"}],[{"vi":"2","en":"2"},{"vi":"5","en":"5"},{"vi":"6,5","en":"6.5"}],[{"vi":"3","en":"3"},{"vi":"7","en":"7"},{"vi":"4","en":"4"}],[{"vi":"4","en":"4"},{"vi":"4","en":"4"},{"vi":"8","en":"8"}]],"alt":{"vi":"Bảng ba cột, cạnh đáy và trung đoạn (m): mẫu 1, 6 và 5; mẫu 2, 5 và 6,5; mẫu 3, 7 và 4; mẫu 4, 4 và 8.","en":"Three-column table, base edge and slant height (m): roof 1, 6 and 5; roof 2, 5 and 6.5; roof 3, 7 and 4; roof 4, 4 and 8."}}),
        q("m8-pm-area-tt2", "m8-pyramids", 0,
          {"vi":"Thợ cần cắt vải lợp bốn mặt bên của một mái che hình chóp tứ giác đều có cạnh đáy dài 4 m. Để tính diện tích vải cần dùng ra số cụ thể, đề còn thiếu số đo nào?","en":"A maker needs fabric for the four lateral faces of a square-pyramid canopy with a 4 m base edge. What measurement is missing to find the exact fabric area?"},
          {"vi":"Trung đoạn hoặc chiều cao của mái che","en":"The slant height or height of the canopy"},
          [{"vi":"Khối lượng của mỗi mét vuông vải bạt","en":"The weight per square metre of the canvas","loi":{"vi":"Khối lượng vải không cho biết độ cao các mặt bên tam giác; hãy thử hai mái che cao thấp khác nhau cùng đáy 4 m.","en":"Fabric weight does not determine face size; picture two canopies of different heights on the same 4 m base."}},
            {"vi":"Diện tích phần sân nằm dưới mái che","en":"The area of the ground under the canopy","loi":{"vi":"Diện tích đáy đã tính được ngay là 16 m² từ cạnh 4 m, nhưng vẫn chưa đủ để biết diện tích bốn mặt bên.","en":"Base area is already 16 m² from the 4 m edge, yet lateral area still cannot be found."}},
            {"vi":"Không thiếu gì vì đã biết cạnh đáy 4 m","en":"Nothing is missing since the 4 m base edge is given","loi":{"vi":"Thử hai trung đoạn khác nhau là 2,5 m và 3 m xem diện tích bốn mặt bên có thay đổi không.","en":"Try two different slant heights like 2.5 m and 3 m to see if the lateral area changes."}}],
          {"vi":"Nửa chu vi đáy p = 8 m, nên Sxq = 8 · d. Nếu d = 2,5 m thì cần 20 m², nếu d = 3 m thì cần 24 m², nên thiếu trung đoạn (hoặc chiều cao).","en":"With p = 8 m, lateral area is 8 · d. Thus d = 2.5 m gives 20 m² while d = 3 m gives 24 m², so slant height or height is needed."}),
        q("m8-pm-volume-tt1", "m8-pyramids", 3,
          {"vi":"Một khối gỗ trang trí hình chóp tứ giác đều có cạnh đáy 6 cm và chiều cao 8 cm. Khoa tính thể tích khối gỗ như sơ đồ dưới đây. Khoa sai ở đâu?","en":"A wooden square-pyramid ornament has a 6 cm base edge and 8 cm height. Khoa computed its volume below. Where is Khoa wrong?"},
          {"vi":"Tính thể tích như hình lăng trụ mà chưa chia cho 3","en":"Computed prism volume without dividing by 3"},
          [{"vi":"Tính nhầm diện tích hình vuông cạnh 6 thành 36","en":"Computed the 6 cm square area wrongly as 36","loi":{"vi":"6 · 6 đúng bằng 36. Con tưởng tượng đặt khối gỗ vào chiếc hộp có cùng đáy, cùng chiều cao. Khối gỗ có lấp đầy hộp không?","en":"6 · 6 is indeed 36. Imagine putting the ornament in a box with the same base and height. Does it fill the box?"}},
            {"vi":"Nhân nhầm 36 · 8 thành 288 thay vì 248","en":"Multiplied 36 · 8 wrongly as 288 instead of 248","loi":{"vi":"36 · 8 đúng bằng 288. Con tưởng tượng đặt khối gỗ vào chiếc hộp có cùng đáy, cùng chiều cao. Khối gỗ có lấp đầy hộp không?","en":"36 · 8 is indeed 288. Imagine putting the ornament in a box with the same base and height. Does it fill the box?"}},
            {"vi":"Phải dùng chu vi đáy thay vì diện tích đáy","en":"Must use base perimeter instead of base area","loi":{"vi":"Chu vi nhân chiều cao không ra cm³. Con tưởng tượng đặt khối gỗ vào chiếc hộp có cùng đáy, cùng chiều cao. Khối gỗ có lấp đầy hộp không?","en":"Perimeter is in cm; times height it does not give cm³. Imagine putting the ornament in a box with the same base and height. Does it fill the box?"}}],
          {"vi":"Thể tích hình chóp đều bằng 1/3 hình lăng trụ cùng đáy, cùng chiều cao: V = (1/3) · 36 · 8 = 96 cm³, không phải 288 cm³.","en":"A pyramid has 1/3 the volume of a matching prism: V = (1/3) · 36 · 8 = 96 cm³, not 288 cm³."},
          {"loai":"day","o":[{"vi":"Đáy: 6 · 6 = 36","en":"Base: 6 · 6 = 36"},{"vi":"Nhân chiều cao: 36 · 8","en":"Multiply height: 36 · 8"},{"vi":"V = 288 cm³","en":"V = 288 cm³"}],"alt":{"vi":"Sơ đồ tính thể tích: Đáy 6 · 6 = 36 → Nhân chiều cao 36 · 8 → V = 288 cm³","en":"Volume flow: Base area 6 · 6 = 36 → Multiply height 36 · 8 → V = 288 cm³"}}),
        q("m8-pm-volume-tt2", "m8-pyramids", 1,
          {"vi":"Một khuôn đổ nến hình chóp tứ giác đều có cạnh đáy 9 cm và chiều cao 10 cm. Với 1 350 cm³ sáp lỏng, có thể đổ đầy tối đa bao nhiêu cây nến như vậy?","en":"A square-pyramid candle mould has a 9 cm base edge and 10 cm height. With 1 350 cm³ of melted wax, how many full candles can be made at most?"},
          {"vi":"5 cây","en":"5 candles"},
          [{"vi":"15 cây","en":"15 candles","loi":{"vi":"Thử nhân số lượng đã chọn với thể tích một cây nến xem có vượt quá 1 350 cm³ sáp không.","en":"Multiply the chosen count by one candle's volume to see if it exceeds 1 350 cm³ of wax."}},
            {"vi":"1 cây","en":"1 candle","loi":{"vi":"Cách này tính thể tích mỗi cây nến như hình hộp chữ nhật; hãy tính lại thể tích hình chóp rồi chia.","en":"This treated each candle as a rectangular prism; recalculate the pyramid volume and divide again."}},
            {"vi":"4 cây","en":"4 candles","loi":{"vi":"Thử tính tổng lượng sáp của 4 cây rồi xem lượng sáp còn dư có đủ đổ thêm một cây nữa không.","en":"Compute the wax used by 4 candles and check if the leftover wax fills another mould."}}],
          {"vi":"Thể tích một cây nến là V = (1/3) · 9² · 10 = 270 cm³. Số cây nến đổ đầy là 1 350 : 270 = 5 cây. Thử lại: 5 · 270 = 1 350.","en":"One candle's volume is (1/3) · 9² · 10 = 270 cm³. Number of candles: 1 350 : 270 = 5. Check: 5 · 270 = 1 350."}),
        q("m8-tp-net-tt1", "m8-triangular-pyramid", 1,
          {"vi":"Khung tre của một lồng đèn hình chóp tam giác đều có cạnh đáy dài 14 cm và cạnh bên dài 18 cm. Cần tổng cộng bao nhiêu xăng-ti-mét tre để ghép đủ các cạnh của khung?","en":"A bamboo frame for a regular triangular pyramid lantern has 14 cm base edges and 18 cm lateral edges. How many centimetres of bamboo are needed for all edges of the frame?"},
          {"vi":"96 cm","en":"96 cm"},
          [{"vi":"128 cm","en":"128 cm","loi":{"vi":"Số cạnh của hình chóp tam giác đều khác hình chóp tứ giác đều. Hãy đếm lại số cạnh đáy và số cạnh bên.","en":"A triangular pyramid has a different edge count from a square pyramid. Recount the base edges and lateral edges."}},
            {"vi":"84 cm","en":"84 cm","loi":{"vi":"Không phải tất cả các cạnh của hình chóp này đều bằng cạnh đáy. Hãy tách riêng nhóm cạnh đáy và cạnh bên.","en":"Not all edges of this pyramid equal the base edge. Separate the base edges from the lateral edges."}},
            {"vi":"108 cm","en":"108 cm","loi":{"vi":"Không phải tất cả các cạnh của hình chóp này đều bằng cạnh bên. Hãy tách riêng nhóm cạnh đáy và cạnh bên.","en":"Not all edges of this pyramid equal the lateral edge. Separate the base edges from the lateral edges."}}],
          {"vi":"Hình chóp tam giác đều có 3 cạnh đáy và 3 cạnh bên. Tổng độ dài tre là 3 · 14 + 3 · 18 = 42 + 54 = 96 cm.","en":"A regular triangular pyramid has 3 base edges and 3 lateral edges. Total bamboo length is 3 · 14 + 3 · 18 = 42 + 54 = 96 cm."}),
        q("m8-tp-net-tt2", "m8-triangular-pyramid", 3,
          {"vi":"Một lều vải đồ chơi hình chóp tam giác đều có cạnh đáy dài 10 dm và cạnh bên dài 13 dm. Người may gắn khoá kéo từ đỉnh xuống trung điểm một cạnh đáy. Khoá kéo dài bao nhiêu?","en":"A toy tent is a regular triangular pyramid with 10 dm base edges and 13 dm lateral edges. A zipper runs from the apex to the midpoint of one base edge. How long is the zipper?"},
          {"vi":"12 dm","en":"12 dm"},
          [{"vi":"13 dm","en":"13 dm","loi":{"vi":"13 dm là mép lều. Con vẽ mặt bên theo tỉ lệ 1 dm ứng với 1 cm rồi đo thử đường khoá.","en":"13 dm is the edge of the tent. Draw the face at 1 cm for each 1 dm and measure the zipper."}},
            {"vi":"10 dm","en":"10 dm","loi":{"vi":"Con vẽ mặt bên theo tỉ lệ 1 dm ứng với 1 cm rồi đo thử đường khoá.","en":"Draw the face at 1 cm for each 1 dm and measure the zipper."}},
            {"vi":"8 dm","en":"8 dm","loi":{"vi":"Con vẽ mặt bên theo tỉ lệ 1 dm ứng với 1 cm rồi đo thử đường khoá.","en":"Draw the face at 1 cm for each 1 dm and measure the zipper."}}],
          {"vi":"Nửa cạnh đáy là 10 : 2 = 5 dm. Trung đoạn d thoả d² = 13² − 5² = 169 − 25 = 144, nên d = 12 dm.","en":"Half the base edge is 10 : 2 = 5 dm. The slant height d satisfies d² = 13² − 5² = 169 − 25 = 144, so d = 12 dm."}),
        q("m8-tp-measure-tt1", "m8-triangular-pyramid", 0,
          {"vi":"Một viên đá trang trí hình chóp tam giác đều có diện tích đáy 27 cm², cao 10 cm. Thả viên đá chìm hẳn vào bể hình hộp có diện tích đáy 45 cm², nước không tràn. Mực nước dâng thêm bao nhiêu?","en":"A decorative stone is a regular triangular pyramid with base area 27 cm² and height 10 cm. It sinks fully in a box-shaped tank with base area 45 cm², and no water spills. How much does the water rise?"},
          {"vi":"2 cm","en":"2 cm"},
          [{"vi":"6 cm","en":"6 cm","loi":{"vi":"Con tính lượng nước 6 cm trong bể rồi so với thể tích viên đá.","en":"Find the volume of 6 cm of water in the tank and compare it with the stone."}},
            {"vi":"3 cm","en":"3 cm","loi":{"vi":"Con tính lượng nước 3 cm trong bể rồi so với thể tích viên đá.","en":"Find the volume of 3 cm of water in the tank and compare it with the stone."}},
            {"vi":"10 cm","en":"10 cm","loi":{"vi":"Con tưởng tượng viên đá trong bể: nó có lấp kín cả đáy bể không?","en":"Picture the stone in the tank: does it cover the whole base?"}}],
          {"vi":"Thể tích viên đá là (1/3) · 27 · 10 = 90 cm³. Nước dâng thêm đúng 90 cm³ trên đáy 45 cm², nên dâng 90 : 45 = 2 cm.","en":"The stone’s volume is (1/3) · 27 · 10 = 90 cm³. The water rises by 90 cm³ over a 45 cm² base, so 90 : 45 = 2 cm."}),
        q("m8-tp-measure-tt2", "m8-triangular-pyramid", 2,
          {"vi":"An gấp hộp đèn kín đáy hình chóp tam giác đều theo các số đo trong bảng. Tổng diện tích bìa cần dùng (không tính mép dán) là bao nhiêu?","en":"An folds a closed regular triangular pyramid lantern box using the table values. What is the total cardboard area needed, ignoring glue tabs?"},
          {"vi":"314,4 cm²","en":"314.4 cm²"},
          [{"vi":"252 cm²","en":"252 cm²","loi":{"vi":"Hộp đèn kín đáy gồm cả ba mặt bên và mặt đáy. Hãy kiểm tra xem đã tính đủ tất cả các mặt chưa.","en":"A closed box includes both the three lateral faces and the base. Check whether all faces are counted."}},
            {"vi":"566,4 cm²","en":"566.4 cm²","loi":{"vi":"Con vẽ riêng một mặt bên, tính diện tích của nó rồi nhân lên.","en":"Draw one side face, find its area, then multiply."}},
            {"vi":"398,4 cm²","en":"398.4 cm²","loi":{"vi":"Hình chóp tam giác đều chỉ có ba mặt bên, không phải bốn mặt bên. Hãy kiểm tra lại số mặt bên của hộp.","en":"A triangular pyramid has three lateral faces, not four. Recheck the number of lateral faces on the box."}}],
          {"vi":"Nửa chu vi đáy là (3 · 12) : 2 = 18 cm. Diện tích xung quanh là 18 · 14 = 252 cm². Tổng diện tích bìa là 252 + 62,4 = 314,4 cm².","en":"Half base perimeter is (3 · 12) : 2 = 18 cm. Lateral area is 18 · 14 = 252 cm². Total cardboard area is 252 + 62.4 = 314.4 cm²."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Measure"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Cạnh đáy","en":"Base edge"},{"vi":"12 cm","en":"12 cm"}],[{"vi":"Trung đoạn","en":"Slant height"},{"vi":"14 cm","en":"14 cm"}],[{"vi":"Diện tích đáy","en":"Base area"},{"vi":"62,4 cm²","en":"62.4 cm²"}]],"alt":{"vi":"Bảng số đo hộp đèn hình chóp tam giác đều: cạnh đáy 12 cm, trung đoạn 14 cm, diện tích đáy 62,4 cm².","en":"Table of triangular pyramid lantern measurements: base edge 12 cm, slant height 14 cm, base area 62.4 cm²."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8UngDung3Drills };
})(typeof window === 'undefined' ? globalThis : window);
