/* Bộ luyện Toán 4 cho các bài mới, phần 4: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-3.test.js.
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
    var kind = /Nhận xét nào đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan4BaiMoi4Drills = [
    {
      id: "toan4-bm-bieu-do-cot", title: {"vi":"Toán 4 · Biểu đồ cột","en":"Maths 4 · Bar charts"}, goal: GOAL,
      levels: [
        lv("m4-bc-read", "Đọc biểu đồ cột", "Reading a bar chart"),
        lv("m4-bc-compare", "So sánh và tính", "Comparing and calculating")
      ],
      questions: [
        q("m4-bc-read-de1", "m4-bar-charts", 1,
          {"vi":"Nhìn biểu đồ số quyển vở quyên góp của bốn tổ. Tổ 2 và Tổ 3 góp lần lượt bao nhiêu quyển vở?","en":"Look at the chart of notebooks donated by four teams. How many did Team 2 and Team 3 donate?"},
          {"vi":"35 quyển và 15 quyển","en":"35 and 15 notebooks"},
          [{"vi":"7 quyển và 3 quyển","en":"7 and 3 notebooks","loi":{"vi":"Số này mới là số khoảng vạch đếm được trên cột. Hãy nhìn giá trị mỗi vạch ở trục đứng rồi nhân lên.","en":"These numbers only count the grid steps. Check what each tick mark stands for on the vertical axis."}},
            {"vi":"70 quyển và 30 quyển","en":"70 and 30 notebooks","loi":{"vi":"Cách này tính như thể mỗi vạch ứng với 10 quyển. Hãy đọc kĩ các số ghi trên trục đứng rồi đối chiếu.","en":"This treats each tick as 10 notebooks. Read the numbers along the vertical axis carefully and check again."}},
            {"vi":"25 quyển và 30 quyển","en":"25 and 30 notebooks","loi":{"vi":"Hai số này thuộc về cặp tổ khác trên biểu đồ. Hãy dò lại nhãn ở chân mỗi cột đúng theo thứ tự đề hỏi.","en":"Those values belong to two other teams. Match the label under each bar with the teams asked."}}],
          {"vi":"Trục đứng chia mỗi vạch 5 quyển. Gióng ngang đỉnh cột thấy Tổ 2 ứng với 35 quyển (7 × 5) và Tổ 3 ứng với 15 quyển (3 × 5).","en":"Each tick stands for 5 notebooks. Reading across gives 35 for Team 2 (7 × 5) and 15 for Team 3 (3 × 5)."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"so":35,"nhan":{"vi":"Tổ 2","en":"Team 2"}},{"so":15,"nhan":{"vi":"Tổ 3","en":"Team 3"}},{"so":30,"nhan":{"vi":"Tổ 4","en":"Team 4"}}],"alt":{"vi":"Biểu đồ cột đơn vị quyển, mỗi vạch 5 quyển: Tổ 1 cao 25, Tổ 2 cao 35, Tổ 3 cao 15, Tổ 4 cao 30.","en":"Bar chart in notebooks, each tick is 5: Team 1 is 25, Team 2 is 35, Team 3 is 15, Team 4 is 30."}}),
        q("m4-bc-read-de2", "m4-bar-charts", 3,
          {"vi":"Biểu đồ ghi khối lượng quả bán trong tuần. Nếu vẽ thêm cột Chôm chôm nặng 160 kg lên cùng biểu đồ này, cột đó cao mấy vạch?","en":"This chart shows fruit sold in a week. If a 160 kg Rambutan bar is added on the same scale, how many ticks tall is it?"},
          {"vi":"8 vạch","en":"8 ticks"},
          [{"vi":"16 vạch","en":"16 ticks","loi":{"vi":"Cách này tính như thể mỗi vạch ứng với 10 kg. Hãy nhìn trục số của biểu đồ xem một vạch là bao nhiêu.","en":"This assumes each tick stands for 10 kg. Check the vertical axis to see the real value of one tick."}},
            {"vi":"4 vạch","en":"4 ticks","loi":{"vi":"Số vạch này ứng với một nửa khối lượng Chôm chôm. Hãy thử lấy số vạch nhân ngược lại với giá trị một vạch.","en":"This many ticks gives only half the weight of Rambutan. Multiply the tick count back by one tick value to test."}},
            {"vi":"7 vạch","en":"7 ticks","loi":{"vi":"Đây là chiều cao của cột lớn nhất hiện có trên hình. Chôm chôm nặng hơn cột đó nên cần cao thêm.","en":"This is the height of the tallest bar already shown. Rambutan weighs more than that bar, so it must be taller."}}],
          {"vi":"Mỗi vạch trên trục ứng với 20 kg. Để biểu diễn 160 kg, cột Chôm chôm cần cao 160 : 20 = 8 vạch.","en":"Each tick on the axis stands for 20 kg. To show 160 kg, the bar needs 160 ÷ 20 = 8 ticks."},
          {"loai":"cot","donVi":{"vi":"kg","en":"kg"},"vach":20,"cot":[{"so":100,"nhan":{"vi":"Cam","en":"Orange"}},{"so":140,"nhan":{"vi":"Xoài","en":"Mango"}},{"so":80,"nhan":{"vi":"Ổi","en":"Guava"}},{"so":120,"nhan":{"vi":"Mận","en":"Plum"}}],"alt":{"vi":"Biểu đồ cột đơn vị kg, mỗi vạch 20 kg: Cam 100, Xoài 140, Ổi 80, Mận 120.","en":"Bar chart in kg, each tick is 20 kg: Orange 100, Mango 140, Guava 80, Plum 120."}}),
        q("m4-bc-read-tt1", "m4-bar-charts", 0,
          {"vi":"Tiệm bánh mì vẽ biểu đồ cột chia mỗi vạch 20 ổ. Đỉnh cột bánh mì trứng nằm chính giữa vạch 60 và vạch 80. Tiệm bán bao nhiêu ổ loại này?","en":"A bakery bar chart has ticks of 20 loaves. The egg-bread bar stops halfway between 60 and 80. How many were sold?"},
          {"vi":"70 ổ bánh mì","en":"70 bread loaves"},
          [{"vi":"65 ổ bánh mì","en":"65 bread loaves","loi":{"vi":"Cách này cộng thêm nửa của 10 thay vì nửa của một khoảng vạch trên trục. Hãy tìm số cách đều 60 và 80.","en":"This adds half of 10 instead of half of one tick step. Find the number equally far from 60 and 80."}},
            {"vi":"60 ổ bánh mì","en":"60 bread loaves","loi":{"vi":"Số này mới dừng ở vạch bên dưới đỉnh cột. Đỉnh cột đã vượt lên nửa khoảng vạch tiếp theo.","en":"This stops at the tick below the bar top. The bar rises halfway past that mark."}},
            {"vi":"80 ổ bánh mì","en":"80 bread loaves","loi":{"vi":"Số này là vạch phía trên khi đỉnh cột chưa chạm tới. Hãy tìm số nằm ngay chính giữa hai mốc đó.","en":"This is the tick above, which the bar has not reached. Look for the midpoint between both marks."}}],
          {"vi":"Mỗi khoảng vạch là 20 ổ nên nửa khoảng là 20 : 2 = 10 ổ. Đỉnh nằm giữa 60 và 80 ứng với 60 + 10 = 70 ổ.","en":"Each tick step is 20 loaves, so half a step is 20 ÷ 2 = 10. Halfway between 60 and 80 is 60 + 10 = 70 loaves."}),
        q("m4-bc-read-tt2", "m4-bar-charts", 2,
          {"vi":"Biểu đồ ghi số trứng thu ở bốn chuồng. Nếu giữ nguyên số trứng nhưng đổi trục thành mỗi vạch 10 quả thì cột Chuồng C đổi thế nào?","en":"This chart shows eggs from four coops. If egg counts stay the same but the scale changes to 10 per tick, how does Coop C change?"},
          {"vi":"Từ 8 vạch xuống 4 vạch","en":"From 8 ticks down to 4 ticks"},
          [{"vi":"Từ 8 vạch lên 16 vạch","en":"From 8 ticks up to 16 ticks","loi":{"vi":"Mỗi vạch chứa nhiều quả hơn thì cùng một số trứng sẽ cần ít vạch hơn chứ không nhiều hơn. Hãy thử chia lại.","en":"When each tick holds more eggs, the same total needs fewer ticks, not more. Try dividing again."}},
            {"vi":"Vẫn giữ nguyên cao 8 vạch","en":"Stays the same at 8 ticks","loi":{"vi":"Nếu vẫn cao 8 vạch với trục mới thì số trứng sẽ thành 80 quả, khác với số thu được ban đầu.","en":"Keeping 8 ticks on the new scale would mean 80 eggs, which changes the original count."}},
            {"vi":"Giảm xuống còn 20 quả trứng","en":"Drops down to only 20 eggs","loi":{"vi":"Đổi cách chia vạch chỉ thay đổi độ cao cột trên giấy, không làm số trứng thực tế ít đi.","en":"Changing the axis scale only alters bar height on paper, not the real number of eggs."}}],
          {"vi":"Chuồng C có 40 quả. Với vạch 5, cột cao 40 : 5 = 8 vạch; đổi sang vạch 10, cột chỉ cao 40 : 10 = 4 vạch.","en":"Coop C has 40 eggs. At 5 per tick it is 40 ÷ 5 = 8 ticks; at 10 per tick it is 40 ÷ 10 = 4 ticks."},
          {"loai":"cot","donVi":{"vi":"quả","en":"eggs"},"vach":5,"cot":[{"so":30,"nhan":{"vi":"Chuồng A","en":"Coop A"}},{"so":20,"nhan":{"vi":"Chuồng B","en":"Coop B"}},{"so":40,"nhan":{"vi":"Chuồng C","en":"Coop C"}},{"so":25,"nhan":{"vi":"Chuồng D","en":"Coop D"}}],"alt":{"vi":"Biểu đồ cột đơn vị quả trứng, mỗi vạch 5 quả: Chuồng A 30, Chuồng B 20, Chuồng C 40, Chuồng D 25.","en":"Bar chart in eggs, each tick is 5: Coop A 30, Coop B 20, Coop C 40, Coop D 25."}}),
        q("m4-bc-compare-de1", "m4-bar-charts", 2,
          {"vi":"Nhìn biểu đồ số vé xem múa rối bán trong bốn ngày. Thứ 7 bán nhiều hơn Thứ 5 bao nhiêu vé?","en":"Look at the chart of puppet show tickets sold over four days. How many more tickets sold on Saturday than Thursday?"},
          {"vi":"200 vé","en":"200 tickets"},
          [{"vi":"4 vé","en":"4 tickets","loi":{"vi":"Số này mới là số khoảng vạch chênh lệch giữa hai cột. Hãy nhân số vạch chênh đó với giá trị một vạch.","en":"This is only the difference in grid steps. Multiply those steps by the value of one tick."}},
            {"vi":"500 vé","en":"500 tickets","loi":{"vi":"Số này là tổng số vé của cả hai ngày. Đề bài hỏi phần hơn kém chứ không hỏi cả hai ngày gộp lại.","en":"This adds both days together. The question asks how many more, not the combined total."}},
            {"vi":"150 vé","en":"150 tickets","loi":{"vi":"Số này lấy hiệu giữa hai ngày khác trên biểu đồ. Hãy kiểm tra lại đúng hai ngày đề nhắc tới.","en":"This finds the gap between a different pair of days. Re-check the exact two days named."}}],
          {"vi":"Mỗi vạch là 50 vé. Thứ 7 bán 350 vé, Thứ 5 bán 150 vé. Thứ 7 nhiều hơn Thứ 5 là 350 − 150 = 200 vé.","en":"Each tick is 50 tickets. Saturday sold 350 and Thursday sold 150, so 350 − 150 = 200 more tickets."},
          {"loai":"cot","donVi":{"vi":"vé","en":"tickets"},"vach":50,"cot":[{"so":150,"nhan":{"vi":"Thứ 5","en":"Thu"}},{"so":200,"nhan":{"vi":"Thứ 6","en":"Fri"}},{"so":350,"nhan":{"vi":"Thứ 7","en":"Sat"}},{"so":300,"nhan":{"vi":"Chủ nhật","en":"Sun"}}],"alt":{"vi":"Biểu đồ cột đơn vị vé, mỗi vạch 50 vé: Thứ 5 là 150, Thứ 6 là 200, Thứ 7 là 350, Chủ nhật là 300.","en":"Bar chart in tickets, each tick is 50: Thu 150, Fri 200, Sat 350, Sun 300."}}),
        q("m4-bc-compare-de2", "m4-bar-charts", 0,
          {"vi":"Biểu đồ số bút chì bán ở ba ngăn chia mỗi vạch 20 cây; ba cột cao 4, 3 và 5 vạch. Nhận xét nào đúng về bài tính tổng của Minh?","en":"A pencil chart uses 20 pencils per tick; three bars are 4, 3 and 5 ticks tall. Which statement about Minh's total is right?"},
          {"vi":"Sai từ bước đầu vì mới đếm vạch","en":"Wrong from the first step: only counted ticks"},
          [{"vi":"Đúng hết vì cộng đủ cả ba cột","en":"All right because all three bars were added","loi":{"vi":"Hãy đối chiếu số đọc được với giá trị mỗi vạch 20 cây: 4 vạch có bằng đúng 4 cây bút không?","en":"Check the readings against 20 pencils per tick: do 4 ticks really equal 4 pencils?"}},
            {"vi":"Sai ở bước hai vì phải nhân ba số","en":"Wrong in step two: should multiply the three","loi":{"vi":"Muốn tính tổng cả ba ngăn thì dùng phép cộng là hợp lí. Chỗ nhầm nằm ở số liệu đưa vào phép tính.","en":"Adding is the right operation for a total. The issue lies in the numbers read before adding."}},
            {"vi":"Sai ở bước cuối vì thiếu cột thứ tư","en":"Wrong at the end: missing a fourth bar","loi":{"vi":"Đề bài chỉ có ba ngăn tủ nên không thiếu ngăn nào. Hãy kiểm tra cách đổi chiều cao cột sang số bút.","en":"There are only three shelves in the problem. Check how bar heights were turned into pencil counts."}}],
          {"vi":"Minh sai ngay từ bước đầu vì lấy số vạch làm số bút. Đúng phải là 80 + 60 + 100 = 240 bút chì.","en":"Minh went wrong at the start and used tick counts as pencil counts. The true total is 80 + 60 + 100 = 240 pencils."},
          {"loai":"day","o":[{"vi":"Đọc ba cột: 4, 3 và 5","en":"Read three bars: 4, 3 and 5"},{"vi":"Cộng ba số: 4 + 3 + 5 = 12","en":"Add them: 4 + 3 + 5 = 12"},{"vi":"Trả lời: bán 12 bút chì","en":"Answer: 12 pencils sold"}],"alt":{"vi":"Ba ô nối tiếp nhau: Đọc ba cột 4, 3 và 5; Cộng ba số 4 + 3 + 5 = 12; Trả lời bán được 12 bút chì.","en":"Three linked boxes: Read three bars 4, 3 and 5; Add them 4 + 3 + 5 = 12; Answer 12 pencils sold."}}),
        q("m4-bc-compare-tt1", "m4-bar-charts", 3,
          {"vi":"Biểu đồ ghi số đôi giày bốn tổ xưởng đóng trong một ngày. Điều nào không thể biết từ biểu đồ này?","en":"This chart shows pairs of shoes made by four workshop teams in one day. Which fact cannot be read from it?"},
          {"vi":"Tổ nào có nhiều thợ làm nhất","en":"Which team has the most workers"},
          [{"vi":"Tổng số giày cả bốn tổ đóng được","en":"Total shoes made by all four teams","loi":{"vi":"Điều này tính được bằng cách đọc số đôi giày của từng tổ trên biểu đồ rồi cộng lại với nhau.","en":"This can be found by reading each team's bar and adding all four counts together."}},
            {"vi":"Tổ B đóng nhiều hơn Tổ D mấy đôi","en":"How many more pairs Team B made than D","loi":{"vi":"Biểu đồ ghi rõ số đôi giày của cả hai tổ đó nên hoàn toàn tìm được phần hơn kém.","en":"Both teams' shoe counts are shown on the chart, so the difference can be found directly."}},
            {"vi":"Tổ nào đóng ít đôi giày nhất","en":"Which team made the fewest pairs","loi":{"vi":"Nhìn chiều cao các cột là nhận ra ngay tổ có số lượng ít nhất mà không cần thêm thông tin ngoài.","en":"Comparing bar heights immediately shows which team made the fewest pairs."}}],
          {"vi":"Biểu đồ chỉ ghi số đôi giày đóng được, không ghi số người trong mỗi tổ nên không biết tổ nào đông thợ nhất.","en":"The chart records pairs of shoes made, not team sizes, so it cannot tell which team has the most workers."},
          {"loai":"cot","donVi":{"vi":"đôi","en":"pairs"},"vach":10,"cot":[{"so":40,"nhan":{"vi":"Tổ A","en":"Team A"}},{"so":60,"nhan":{"vi":"Tổ B","en":"Team B"}},{"so":50,"nhan":{"vi":"Tổ C","en":"Team C"}},{"so":30,"nhan":{"vi":"Tổ D","en":"Team D"}}],"alt":{"vi":"Biểu đồ cột đơn vị đôi giày, mỗi vạch 10 đôi: Tổ A 40, Tổ B 60, Tổ C 50, Tổ D 30.","en":"Bar chart in pairs of shoes, each tick is 10: Team A 40, Team B 60, Team C 50, Team D 30."}}),
        q("m4-bc-compare-tt2", "m4-bar-charts", 1,
          {"vi":"Biểu đồ ghi số áo bốn nhóm may xong. Nếu Nhóm 3 may thêm 20 áo thì hiệu giữa nhóm nhiều nhất và ít nhất là bao nhiêu?","en":"This chart shows shirts sewn by four teams. If Team 3 sews 20 more shirts, what is the gap between highest and lowest?"},
          {"vi":"20 chiếc áo","en":"20 shirts"},
          [{"vi":"10 chiếc áo","en":"10 shirts","loi":{"vi":"Cách này vẫn coi Nhóm 3 là nhóm ít nhất sau khi cộng thêm 20. Hãy so lại cả bốn số mới xem nhóm nào ít nhất.","en":"This still treats Team 3 as the lowest after adding 20. Compare all four new numbers to find the lowest."}},
            {"vi":"30 chiếc áo","en":"30 shirts","loi":{"vi":"Đây là hiệu ban đầu khi Nhóm 3 chưa may thêm. Hãy cập nhật số áo của Nhóm 3 rồi tìm lại hiệu mới.","en":"This is the original gap before Team 3 sewed more. Update Team 3's total and check the gap again."}},
            {"vi":"50 chiếc áo","en":"50 shirts","loi":{"vi":"Cách này cộng thêm 20 vào hiệu cũ, làm khoảng cách rộng ra trong khi nhóm thấp nhất vừa tăng lên.","en":"This adds 20 to the old gap, widening it even though the lowest bar grew taller."}}],
          {"vi":"Sau khi may thêm, Nhóm 3 có 40 + 20 = 60 áo. Khi đó nhiều nhất là 70 áo (Nhóm 2), ít nhất là 50 áo (Nhóm 1), hiệu là 70 − 50 = 20 áo.","en":"Team 3 rises to 40 + 20 = 60 shirts. Now the highest is 70 (Team 2) and lowest is 50 (Team 1), leaving 70 − 50 = 20 shirts."},
          {"loai":"cot","donVi":{"vi":"áo","en":"shirts"},"vach":10,"cot":[{"so":50,"nhan":{"vi":"Nhóm 1","en":"Team 1"}},{"so":70,"nhan":{"vi":"Nhóm 2","en":"Team 2"}},{"so":40,"nhan":{"vi":"Nhóm 3","en":"Team 3"}},{"so":60,"nhan":{"vi":"Nhóm 4","en":"Team 4"}}],"alt":{"vi":"Biểu đồ cột đơn vị áo, mỗi vạch 10 áo: Nhóm 1 là 50, Nhóm 2 là 70, Nhóm 3 là 40, Nhóm 4 là 60.","en":"Bar chart in shirts, each tick is 10: Team 1 is 50, Team 2 is 70, Team 3 is 40, Team 4 is 60."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);
