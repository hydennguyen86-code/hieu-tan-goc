/* Bộ luyện Toán 5 cho các bài mới, phần 2: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-2.test.js.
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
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
    var kind = /nhận xét đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan5BaiMoi3Drills = [
    {
      id: "toan5-bm-hinh-quat", title: {"vi":"Toán 5 · Biểu đồ hình quạt tròn","en":"Maths 5 · Pie charts"}, goal: GOAL,
      levels: [
        lv("m5-pi-read", "Đọc biểu đồ", "Reading the chart"),
        lv("m5-pi-calc", "Tính số lượng", "Finding the amounts")
      ],
      questions: [
        q("m5-pi-read-de1", "m5-pie-charts", 1,
          {"vi":"Bảng dưới đây ghi tỉ số phần trăm bốn loại bánh bán trong ngày Chủ nhật, còn trống ô Bánh chuối. Khi vẽ biểu đồ hình quạt tròn, phần Bánh chuối chiếm bao nhiêu phần trăm?","en":"The table shows Sunday's percentage sales for four cakes, with Banana cake blank. On a pie chart, what percentage is Banana cake?"},
          {"vi":"25%","en":"25%"},
          [{"vi":"75%","en":"75%","loi":{"vi":"Số này là tổng của ba loại bánh đã ghi. Một biểu đồ hình quạt tròn luôn có tổng là 100%, cần tìm phần còn lại.","en":"This is the sum of the three listed cakes. A pie chart totals 100%, so you still need the missing share."}},
            {"vi":"15%","en":"15%","loi":{"vi":"Thử cộng ngược lại cả bốn số xem tổng có đúng 100% không. Hãy tính cẩn thận tổng ba phần đã biết.","en":"Try adding all four percentages back to check if they reach 100%. Carefully add the three known parts."}},
            {"vi":"35%","en":"35%","loi":{"vi":"Nếu dùng số này thì tổng bốn loại bánh sẽ vượt quá 100%. Hãy cộng lại cả bốn phần để kiểm tra.","en":"Using this number pushes the four-cake total past 100%. Add all four shares together to check."}}],
          {"vi":"Ba loại bánh đã biết chiếm 35% + 28% + 12% = 75%. Phần Bánh chuối là 100% − 75% = 25% (một phần tư hình tròn).","en":"The three known cakes total 35% + 28% + 12% = 75%. Banana cake is 100% − 75% = 25% (one quarter of the circle)."},
          {"loai":"bang","cot":[{"vi":"Loại bánh","en":"Cake type"},{"vi":"Phần trăm","en":"Percentage"}],"hang":[[{"vi":"Bánh mì","en":"Bread roll"},"35%"],[{"vi":"Bánh bao","en":"Steamed bun"},"28%"],[{"vi":"Bánh bò","en":"Honeycomb"},"12%"],[{"vi":"Bánh chuối","en":"Banana cake"},"?%"]],"alt":{"vi":"Bảng phần trăm bốn loại bánh bán ngày Chủ nhật: Bánh mì 35%, Bánh bao 28%, Bánh bò 12%, Bánh chuối để dấu hỏi","en":"Table of Sunday cake percentages: Bread roll 35%, Steamed bun 28%, Honeycomb 12%, Banana cake question mark"}}),
        q("m5-pi-read-de2", "m5-pie-charts", 3,
          {"vi":"Bốn tổ ghi tỉ số phần trăm của ba nhóm khảo sát như bảng dưới đây. Bảng số liệu của tổ nào có thể vẽ thành một biểu đồ hình quạt tròn đúng?","en":"Four teams recorded percentages for three survey groups as shown. Which team's numbers can form a valid pie chart?"},
          {"vi":"Tổ 3","en":"Team 3"},
          [{"vi":"Tổ 1","en":"Team 1","loi":{"vi":"Tổng ba phần của tổ này vượt quá cả hình tròn. Hãy cộng lại ba số của từng tổ để kiểm tra điều kiện 100%.","en":"This team's three shares add up past a full circle. Add the three numbers for each team to check the 100% rule."}},
            {"vi":"Tổ 2","en":"Team 2","loi":{"vi":"Tổng ba phần của tổ này vẫn còn thiếu so với cả hình tròn. Các phần trên biểu đồ quạt tròn phải khép kín đủ 100%.","en":"This team's three shares fall short of a full circle. Slices in a pie chart must total 100%."}},
            {"vi":"Tổ 4","en":"Team 4","loi":{"vi":"Ba phần cộng lại lớn hơn 100% nên không thể ghép vừa trong một hình tròn. Thử kiểm tra tổng các tổ còn lại.","en":"These three shares exceed 100% and cannot fit in one circle. Check the totals of the other teams."}}],
          {"vi":"Biểu đồ hình quạt tròn phải có tổng các phần bằng đúng 100%. Chỉ Tổ 3 có 42% + 33% + 25% = 100%.","en":"A pie chart's slices must total exactly 100%. Only Team 3 adds up to 42% + 33% + 25% = 100%."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Team"},{"vi":"Ba nhóm (%)","en":"3 groups (%)"}],"hang":[[{"vi":"Tổ 1","en":"Team 1"},"45, 35, 25"],[{"vi":"Tổ 2","en":"Team 2"},"40, 35, 20"],[{"vi":"Tổ 3","en":"Team 3"},"42, 33, 25"],[{"vi":"Tổ 4","en":"Team 4"},"50, 30, 30"]],"alt":{"vi":"Bảng số phần trăm ba nhóm của bốn tổ: Tổ 1 là 45, 35, 25; Tổ 2 là 40, 35, 20; Tổ 3 là 42, 33, 25; Tổ 4 là 50, 30, 30","en":"Table of three-group percentages for four teams: Team 1 has 45, 35, 25; Team 2 has 40, 35, 20; Team 3 has 42, 33, 25; Team 4 has 50, 30, 30"}}),
        q("m5-pi-read-tt1", "m5-pie-charts", 0,
          {"vi":"Biểu đồ hình quạt tròn của hai lớp cùng cho thấy nhóm chọn áo xanh chiếm đúng nửa hình tròn (50%). Lớp 5A có 36 bạn, lớp 5B có 44 bạn. Kết luận nào đúng?","en":"Pie charts for two classes both show blue shirts filling half the circle (50%). Class 5A has 36 students and Class 5B has 44 students. Which statement is true?"},
          {"vi":"Lớp 5B có nhiều bạn chọn áo xanh hơn lớp 5A","en":"Class 5B has more students picking blue than Class 5A"},
          [{"vi":"Hai lớp có số bạn chọn áo xanh hoàn toàn bằng nhau","en":"Both classes have the exact same number picking blue","loi":{"vi":"Cùng là 50% nhưng tổng số học sinh mỗi lớp khác nhau. Thử tính nửa số bạn của từng lớp để so sánh.","en":"Both are 50%, yet each class has a different total. Try finding half of each class to compare."}},
            {"vi":"Mỗi lớp đều có đúng 50 bạn chọn màu áo xanh","en":"Each class has exactly 50 students choosing blue","loi":{"vi":"50% nghĩa là một nửa tổng số, không phải 50 người cố định. Cả lớp 5A lẫn 5B đều có ít hơn 50 bạn.","en":"50% means half the total, not a fixed 50 students. Both classes have fewer than 50 students in total."}},
            {"vi":"Lớp 5A có nhiều bạn chọn áo xanh hơn lớp 5B","en":"Class 5A has more students picking blue than Class 5B","loi":{"vi":"Con tính nửa số bạn của từng lớp rồi so lại.","en":"Find half of each class and compare again."}}],
          {"vi":"Nửa số bạn lớp 5A là 36 : 2 = 18 bạn; nửa số bạn lớp 5B là 44 : 2 = 22 bạn. Vậy lớp 5B nhiều hơn lớp 5A.","en":"Half of Class 5A is 36 ÷ 2 = 18 students; half of Class 5B is 44 ÷ 2 = 22 students. So Class 5B has more."}),
        q("m5-pi-read-tt2", "m5-pie-charts", 2,
          {"vi":"Biểu đồ quạt tròn khu vườn gồm ba phần: Rau xanh 50%, Đậu đũa 30%, Cà chua 20%. Nếu chuyển 10% đất của Rau xanh sang trồng Cà chua (tổng vườn giữ nguyên), phần Cà chua mới thế nào?","en":"A garden pie chart has three parts: Greens 50%, Beans 30%, Tomatoes 20%. If 10% of the garden shifts from Greens to Tomatoes (same total area), what is the new Tomatoes share?"},
          {"vi":"Chiếm 30%, bằng đúng phần Đậu đũa","en":"30%, equal to the Beans share"},
          [{"vi":"Chiếm 10%, nhỏ hơn phần Đậu đũa","en":"10%, smaller than the Beans share","loi":{"vi":"Số này mới là phần đất vừa chuyển thêm, chưa cộng với phần Cà chua có sẵn ban đầu.","en":"This is only the newly shifted area, without adding the original Tomatoes share."}},
            {"vi":"Chiếm 30% và tổng biểu đồ tăng thành 110%","en":"30% and the chart total rises to 110%","loi":{"vi":"Đất chuyển từ Rau xanh sang Cà chua nên Rau xanh giảm đi 10%, tổng cả khu vườn vẫn giữ nguyên 100%.","en":"Area moved from Greens to Tomatoes, so Greens dropped by 10% and the whole garden stays at 100%."}},
            {"vi":"Vẫn giữ 20% vì tổng khu vườn không đổi","en":"Still 20% because the whole garden stayed the same","loi":{"vi":"Tổng diện tích vườn giữ nguyên nhưng cách chia giữa các loại cây đã thay đổi. Hãy cộng thêm phần mới chuyển sang.","en":"The total garden size stayed the same, yet the split between crops changed. Add the shifted share."}}],
          {"vi":"Trước khi đổi: Rau 50%, Đậu 30%, Cà chua 20%. Sau khi chuyển 10%: Rau còn 40%, Đậu 30%, Cà chua thành 20% + 10% = 30% (tổng vẫn 100%).","en":"Before: Greens 50%, Beans 30%, Tomatoes 20%. After shifting 10%: Greens 40%, Beans 30%, Tomatoes 20% + 10% = 30% (still 100%)."}),
        q("m5-pi-calc-de1", "m5-pie-charts", 2,
          {"vi":"Biểu đồ cột cho biết số quyển vở ba lớp quyên góp. Biết trong tổng số vở đó, vở ô li chiếm 75% trên biểu đồ quạt tròn, phần còn lại là vở kẻ ngang. Có bao nhiêu quyển vở kẻ ngang?","en":"The bar chart shows notebooks donated by three classes. Of all notebooks, 75% are squared on a pie chart and the rest are lined. How many lined notebooks are there?"},
          {"vi":"30 quyển","en":"30 notebooks"},
          [{"vi":"90 quyển","en":"90 notebooks","loi":{"vi":"Số này là số quyển vở ô li. Đề đang hỏi số quyển vở kẻ ngang là phần còn lại của biểu đồ.","en":"This is the count of squared notebooks. The question asks for the remaining lined notebooks."}},
            {"vi":"25 quyển","en":"25 notebooks","loi":{"vi":"25 là tỉ số phần trăm của vở kẻ ngang, chưa phải số quyển vở. Cần tính theo tổng số vở của cả ba lớp.","en":"25 is the percentage of lined notebooks, not the actual count. Apply it to the total from all three classes."}},
            {"vi":"60 quyển","en":"60 notebooks","loi":{"vi":"Số này là một nửa tổng số vở (50%). Hãy kiểm tra lại vở kẻ ngang chiếm bao nhiêu phần trăm.","en":"This is half the total (50%). Re-check what percentage of the circle is lined notebooks."}}],
          {"vi":"Tổng số vở là 40 + 30 + 50 = 120 quyển. Vở kẻ ngang chiếm 100% − 75% = 25% (một phần tư), nên có 120 : 4 = 30 quyển.","en":"Total notebooks: 40 + 30 + 50 = 120. Lined notebooks make up 100% − 75% = 25% (one quarter), so 120 ÷ 4 = 30 notebooks."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":10,"cot":[{"so":40,"nhan":{"vi":"5A","en":"5A"}},{"so":30,"nhan":{"vi":"5B","en":"5B"}},{"so":50,"nhan":{"vi":"5C","en":"5C"}}],"alt":{"vi":"Biểu đồ cột số quyển vở quyên góp: lớp 5A có 40 quyển, lớp 5B có 30 quyển, lớp 5C có 50 quyển","en":"Bar chart of donated notebooks: 5A has 40, 5B has 30, 5C has 50"}}),
        q("m5-pi-calc-de2", "m5-pie-charts", 0,
          {"vi":"Cửa hàng có 160 hộp bút màu, trong đó hộp 12 màu chiếm 25% trên biểu đồ quạt tròn. Chi tính số hộp 12 màu theo sơ đồ dưới đây. Chọn nhận xét đúng về bài làm của Chi.","en":"A shop has 160 crayon boxes, with 12-colour boxes making up 25% on the pie chart. Chi found the count using the steps below. Choose the right comment on Chi's work."},
          {"vi":"Bài làm của Chi hoàn toàn đúng","en":"Chi's work is completely right"},
          [{"vi":"Sai từ bước một vì 25% là nửa hình tròn","en":"Wrong from step one because 25% is half","loi":{"vi":"Nửa hình tròn là 50%, còn 25% chính là một phần tư của 100%. Hãy kiểm tra lại phép nhân 25 × 4.","en":"Half a circle is 50%, while 25% is one quarter of 100%. Check 25 × 4."}},
            {"vi":"Sai từ bước hai vì phải lấy 160 trừ 25","en":"Wrong from step two because 160 minus 25 is needed","loi":{"vi":"25% là tỉ số phần trăm hay là 25 hộp? Con nghĩ xem 25% ứng với phần nào của hình tròn.","en":"Is 25% a percentage or 25 boxes? Think which part of the circle 25% is."}},
            {"vi":"Sai từ bước ba vì kết quả phải là 45 hộp","en":"Wrong from step three because the result must be 45","loi":{"vi":"Thử nhân ngược 45 với 4 xem có đúng bằng 160 không. Hãy tự kiểm tra lại phép chia của Chi.","en":"Multiply 45 by 4 to see if it equals 160. Re-check Chi's division carefully."}}],
          {"vi":"25% bằng một phần tư của 100%, nên 25% của 160 hộp là 160 : 4 = 40 hộp. Cả ba bước của Chi đều đúng.","en":"25% equals one quarter of 100%, so 25% of 160 boxes is 160 ÷ 4 = 40 boxes. All three steps by Chi are right."},
          {"loai":"day","o":[{"vi":"25% bằng một phần tư hình tròn","en":"25% is one quarter of the circle"},{"vi":"Lấy tổng 160 hộp chia cho 4","en":"Divide total 160 boxes by 4"},{"vi":"160 : 4 = 40 hộp","en":"160 ÷ 4 = 40 boxes"}],"alt":{"vi":"Sơ đồ ba bước của Chi: 25% bằng một phần tư hình tròn; tiếp theo Lấy tổng 160 hộp chia cho 4; cuối cùng 160 : 4 = 40 hộp","en":"Three steps by Chi: 25% is one quarter of the circle; then Divide total 160 boxes by 4; finally 160 ÷ 4 = 40 boxes"}}),
        q("m5-pi-calc-tt1", "m5-pie-charts", 3,
          {"vi":"Trong hội thao trường, nhóm chạy tiếp sức chiếm đúng một phần tư hình tròn (25%) trên biểu đồ và có 18 học sinh. Hội thao có tất cả bao nhiêu học sinh tham gia?","en":"At school sports day, the relay team fills one quarter of the pie chart (25%) and has 18 students. How many students joined sports day in total?"},
          {"vi":"72 học sinh","en":"72 students"},
          [{"vi":"36 học sinh","en":"36 students","loi":{"vi":"Cách này coi 18 học sinh là một nửa hình tròn (50%). Một phần tư lặp lại mấy lần mới đủ cả hình tròn?","en":"This treats 18 students as half the circle (50%). How many quarters make a full circle?"}},
            {"vi":"43 học sinh","en":"43 students","loi":{"vi":"Cách này cộng số học sinh với số phần trăm. Hai đại lượng khác đơn vị không cộng trực tiếp với nhau được.","en":"This adds the student count to the percentage number. Different units cannot be added directly."}},
            {"vi":"180 học sinh","en":"180 students","loi":{"vi":"Số này ứng với khi 18 học sinh chiếm 10% tổng số. Thử lấy kết quả chia 4 xem có ra đúng 18 không.","en":"This fits if 18 students were 10% of the total. Try dividing this total by 4 to see if it gives 18."}}],
          {"vi":"Vì 25% là một phần tư của cả hình tròn 100%, nên tổng số học sinh gấp 4 lần nhóm chạy tiếp sức: 18 × 4 = 72 học sinh.","en":"Since 25% is one quarter of 100%, the total is 4 times the relay group: 18 × 4 = 72 students."}),
        q("m5-pi-calc-tt2", "m5-pie-charts", 1,
          {"vi":"Xưởng may làm 200 chiếc mũ mỗi ngày, trong đó mũ xanh chiếm 40% (80 chiếc). Nếu hôm sau xưởng tăng tổng lên 250 chiếc mà vẫn giữ 40% là mũ xanh, số mũ xanh tăng thêm bao nhiêu chiếc?","en":"A workshop makes 200 caps a day, with 40% blue (80 caps). Next day total output rises to 250 caps while blue stays at 40%. How many more blue caps are made?"},
          {"vi":"20 chiếc","en":"20 caps"},
          [{"vi":"50 chiếc","en":"50 caps","loi":{"vi":"Số này là tổng số mũ tăng thêm của cả xưởng (gồm cả màu khác). Mũ xanh chỉ chiếm 40% phần tăng đó.","en":"This is the total increase across all colours. Blue caps make up only 40% of that rise."}},
            {"vi":"100 chiếc","en":"100 caps","loi":{"vi":"Số này là toàn bộ số mũ xanh của ngày hôm sau. Đề hỏi số mũ xanh tăng thêm bao nhiêu so với ngày đầu.","en":"This is the full blue cap count on the second day. The question asks how many more than the first day."}},
            {"vi":"0 chiếc","en":"0 caps","loi":{"vi":"Tỉ số phần trăm giữ nguyên 40% nhưng tổng số mũ đã tăng lên, nên số lượng mũ xanh cũng tăng theo.","en":"The percentage stayed at 40%, yet the total rose, so the number of blue caps increases too."}}],
          {"vi":"Trước khi đổi: 40% của 200 là 80 chiếc. Sau khi đổi: 40% của 250 là 250 × 40 : 100 = 100 chiếc. Số mũ xanh tăng thêm 100 − 80 = 20 chiếc.","en":"Before: 40% of 200 is 80 caps. After: 40% of 250 is 250 × 40 ÷ 100 = 100 caps. Blue caps increased by 100 − 80 = 20 caps."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);
