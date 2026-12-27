/* Bộ luyện Toán 8 trong đời thực, phần 2: 18 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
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
    'duong': function (h) {
      var len = function (c) { var t = two(c).vi, v = Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
      var sum = h.duong.map(function (d) { return d.chang.reduce(function (a, c) { return a + len(c); }, 0); }), full = Math.max.apply(null, sum), best = h.duong.length > 1 ? 330 : 350;
      h.duong.forEach(function (d, i) {
        var x = 24, w = best * sum[i] / full, low = 78, free = d.chang.reduce(function (a, c) { return a + Math.max(0, len(c) - 0); }, 0);
        var px = d.chang.map(function (c) { return Math.max(low, len(c) / free * w); }), over = px.reduce(function (a, b) { return a + b; }, 0) - w;
        if (over > 0) px = px.map(function (p) { return p === Math.max.apply(null, px) ? p - over : p; });
        s += sw(16, y, d.ten, 'start');
        d.chang.forEach(function (c, k) { s += ln(x, y + 48, x + px[k], y + 48, i ? '#d97706' : '#16a34a', 6, ' data-part="leg"') + sw(x + px[k] / 2, y + 36, c); x += px[k]; });
        x = 24; s += dot(x, y + 48, 8, '#ffffff'); px.forEach(function (p, k) { x += p; s += dot(x, y + 48, k === px.length - 1 ? 9 : 6, k === px.length - 1 ? RED : '#ffffff'); });
        y += 92;
      });
      return [y - 12, s];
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

  KL.toan8UngDung2Drills = [
    {
      id: "toan8-ud-phuong-trinh", title: {"vi":"Toán 8 · Phân thức và phương trình trong đời thực","en":"Maths 8 · Fractions and equations in real life"}, goal: GOAL,
      levels: [
        lv("m8-fo-addsub", "Quy đồng, cộng và trừ phân thức", "Common denominators, adding and subtracting"),
        lv("m8-fo-muldiv", "Nhân và chia phân thức", "Multiplying and dividing fractions"),
        lv("m8-fo-apply", "Dùng phân thức trong bài toán thực tế", "Using algebraic fractions in real problems"),
        lv("m8-le-form", "Nhận biết phương trình bậc nhất và nghiệm", "Recognising linear equations and their roots"),
        lv("m8-le-solve", "Bỏ ngoặc, khử mẫu, chuyển vế", "Brackets, denominators and moving terms"),
        lv("m8-le-apply", "Dùng phương trình trong đời sống", "Using equations in daily life"),
        lv("m8-wp-setup", "Chọn ẩn và biểu diễn các đại lượng", "Choosing the unknown and writing quantities"),
        lv("m8-wp-solve", "Lập và giải phương trình", "Setting up and solving the equation"),
        lv("m8-wp-check", "Đối chiếu điều kiện và trả lời", "Checking conditions and answering")
      ],
      questions: [
        q("m8-fo-addsub-tt1", "m8-fractions-alg-ops", 1,
          {"vi":"Hai đợt cắm trại đều tốn 300 nghìn tiền lều, mỗi bạn mang 2 lít nước. Bảng ghi tiền lều mỗi bạn đóng theo số người x (x dương). Hiệu tiền mỗi bạn đóng ở đợt 1 trừ đợt 2 là phân thức nào?","en":"Two camping trips each cost 300 thousand VND for tents, and each student brings 2 L of water. The table gives each person's tent share for x students (x positive). Which fraction is Trip 1's share minus Trip 2's?"},
          {"vi":"1 500/(x(x + 5))","en":"1 500/(x(x + 5))"},
          [{"vi":"0","en":"0","loi":{"vi":"Cách này trừ thẳng hai tử khi hai mẫu còn khác nhau; thử thay x = 10 vào hai đợt để so sánh.","en":"This subtracts the numerators before finding a common denominator; test x = 10 in both trips."}},
            {"vi":"60","en":"60","loi":{"vi":"Cách này giữ tử rồi trừ hai mẫu cho nhau; thử thay x = 10 vào đề để tự kiểm.","en":"This keeps the numerator and subtracts the denominators; plug x = 10 into the prompt to check."}},
            {"vi":"1 500/(2x + 5)","en":"1 500/(2x + 5)","loi":{"vi":"Cách này cộng hai mẫu lại thay vì lập tích làm mẫu chung; thử thay x = 10 để đối chiếu.","en":"This adds the denominators instead of multiplying them for a common denominator; test x = 10."}}],
          {"vi":"Quy đồng mẫu x(x + 5): 300/x − 300/(x + 5) = 300(x + 5 − x)/(x(x + 5)) = 1 500/(x(x + 5)). Lượng nước 2 lít thừa. Thử x = 10: 30 − 20 = 10.","en":"With denominator x(x + 5): 300/x − 300/(x + 5) = 1 500/(x(x + 5)). The 2 L of water is extra. Testing x = 10 gives 30 − 20 = 10."},
          {"loai":"bang","cot":[{"vi":"Đợt","en":"Trip"},{"vi":"Mỗi bạn","en":"Per person"}],"hang":[[{"vi":"Đợt 1","en":"Trip 1"},{"vi":"300/x","en":"300/x"}],[{"vi":"Đợt 2","en":"Trip 2"},{"vi":"300/(x + 5)","en":"300/(x + 5)"}]],"alt":{"vi":"Bảng tiền thuê lều mỗi bạn (nghìn đồng): Đợt 1 là 300/x, Đợt 2 là 300/(x + 5)","en":"Table of tent cost per person (thousand VND): Trip 1 is 300/x, Trip 2 is 300/(x + 5)"}}),
        q("m8-fo-addsub-tt2", "m8-fractions-alg-ops", 3,
          {"vi":"Với x khác 2, Kiên tính hiệu chi phí đơn vị 5x/(x − 2) − (3x − 4)/(x − 2) của hai gói in ảnh theo sơ đồ dưới đây. Kiên sai ở đâu?","en":"For x different from 2, Kien computed the unit-cost difference 5x/(x − 2) − (3x − 4)/(x − 2) for two photo packs below. Where is Kien wrong?"},
          {"vi":"Bỏ ngoặc sau dấu trừ mà không đổi dấu hết các hạng tử","en":"Dropped parentheses after a minus without flipping every sign"},
          [{"vi":"Giữ nguyên mẫu chung x − 2 thay vì trừ hai mẫu","en":"Kept the common denominator x − 2 instead of subtracting","loi":{"vi":"Hai phân thức cùng mẫu luôn giữ nguyên mẫu; thử thay x = 4 vào đề và kết quả để tự kiểm.","en":"Fractions with the same denominator keep it unchanged; plug x = 4 into the prompt and result."}},
            {"vi":"Trừ nhầm 5x − 3x thành 2x ở tử thức","en":"Subtracted 5x − 3x wrongly as 2x in the numerator","loi":{"vi":"Phép trừ hai đơn thức đồng dạng đó đúng; thử thay x = 4 vào đề gốc để đối chiếu kết quả.","en":"That like-term subtraction is right; plug x = 4 into the original expression to compare."}},
            {"vi":"Rút gọn nhầm phân thức khi tử thức có phép trừ","en":"Simplified wrongly because the numerator has subtraction","loi":{"vi":"Đặt nhân tử chung rồi rút gọn là hợp lệ; thử thay x = 4 vào biểu thức ban đầu để kiểm tra.","en":"Factoring out a common factor before canceling is valid; test x = 4 in the original expression."}}],
          {"vi":"5x − (3x − 4) = 5x − 3x + 4 = 2x + 4, nên hiệu là (2x + 4)/(x − 2). Thử x = 4: 20/2 − 8/2 = 6, khác kết quả 2 của Kiên.","en":"5x − (3x − 4) = 2x + 4, giving (2x + 4)/(x − 2). Testing x = 4 yields 20/2 − 8/2 = 6, not Kien's 2."},
          {"loai":"day","o":[{"vi":"5x/(x−2) − (3x−4)/(x−2)","en":"5x/(x−2) − (3x−4)/(x−2)"},{"vi":"(5x − 3x − 4)/(x − 2)","en":"(5x − 3x − 4)/(x − 2)"},{"vi":"(2x − 4)/(x − 2) = 2","en":"(2x − 4)/(x − 2) = 2"}],"alt":{"vi":"Sơ đồ trừ phân thức: 5x/(x−2) − (3x−4)/(x−2) → (5x − 3x − 4)/(x − 2) → (2x − 4)/(x − 2) = 2","en":"Subtraction flow: 5x/(x−2) − (3x−4)/(x−2) → (5x − 3x − 4)/(x − 2) → (2x − 4)/(x − 2) = 2"}}),
        q("m8-fo-muldiv-tt1", "m8-fractions-alg-ops", 0,
          {"vi":"Cuộn dây dài 4x/(x + 1) mét được cắt thành các đoạn bằng nhau, mỗi đoạn dài 2/(x + 1) mét (x dương). Thảo tính số đoạn dây theo sơ đồ dưới đây. Thảo sai ở đâu?","en":"A cord of length 4x/(x + 1) m is cut into equal pieces of length 2/(x + 1) m (x positive). Thao computed the number of pieces below. Where is Thao wrong?"},
          {"vi":"Đổi phép chia sang nhân mà giữ nguyên phân thức chia","en":"Switched to multiplication without inverting the divisor fraction"},
          [{"vi":"Nhân nhầm 4x với 2 thành 8x thay vì 6x","en":"Multiplied 4x by 2 as 8x instead of 6x","loi":{"vi":"Phép nhân 4x · 2 đúng bằng 8x; thử thay x = 3 vào độ dài dây và mỗi đoạn để kiểm tra phép tính.","en":"4x · 2 equals 8x; plug x = 3 into the total length and piece length to verify."}},
            {"vi":"Viết nhầm tích hai mẫu giống nhau thành bình phương","en":"Wrote the product of identical denominators wrongly as a square","loi":{"vi":"Hai biểu thức giống nhau nhân lại đúng bằng bình phương của nó; thử thay x = 3 vào đề gốc để kiểm.","en":"Multiplying identical factors does give a square; test x = 3 in the original problem."}},
            {"vi":"Phải quy đồng mẫu chung trước khi thực hiện phép chia","en":"Must find a common denominator before dividing fractions","loi":{"vi":"Phép chia phân thức không cần quy đồng; thử thay x = 3 rồi chia hai số thực tế để đối chiếu.","en":"Dividing fractions does not need a common denominator; substitute x = 3 and divide directly."}}],
          {"vi":"Chia phân thức phải nhân với nghịch đảo: 4x/(x + 1) · (x + 1)/2 = 2x. Thử x = 3: dây dài 3 m, mỗi đoạn 0,5 m nên cắt được 6 đoạn, khác 1,5.","en":"Multiply by the reciprocal: 4x/(x + 1) · (x + 1)/2 = 2x. Testing x = 3 gives 3 : 0.5 = 6 pieces, not 1.5."},
          {"loai":"day","o":[{"vi":"4x/(x + 1) : 2/(x + 1)","en":"4x/(x + 1) : 2/(x + 1)"},{"vi":"4x/(x + 1) · 2/(x + 1)","en":"4x/(x + 1) · 2/(x + 1)"},{"vi":"8x/(x + 1)²","en":"8x/(x + 1)²"}],"alt":{"vi":"Sơ đồ chia phân thức: 4x/(x + 1) : 2/(x + 1) → 4x/(x + 1) · 2/(x + 1) → 8x/(x + 1)²","en":"Division flow: 4x/(x + 1) : 2/(x + 1) → 4x/(x + 1) · 2/(x + 1) → 8x/(x + 1)²"}}),
        q("m8-fo-muldiv-tt2", "m8-fractions-alg-ops", 2,
          {"vi":"Máy A in 120 trang trong x phút. Máy B in 120 trang trong 3x phút (x dương). Mỗi phút máy A in được gấp mấy lần máy B?","en":"Printer A prints 120 pages in x minutes. Printer B prints 120 pages in 3x minutes (x positive). How many times as many pages per minute does printer A print?"},
          {"vi":"3 lần","en":"3 times"},
          [{"vi":"1/3 lần","en":"1/3 times","loi":{"vi":"Con thử x = 2 rồi xem mỗi phút máy nào in được nhiều trang hơn.","en":"Try x = 2 and see which printer prints more pages per minute."}},
            {"vi":"360 lần","en":"360 times","loi":{"vi":"Con thử x = 2 rồi tính số trang mỗi phút của từng máy.","en":"Try x = 2 and find the pages per minute for each printer."}},
            {"vi":"Không biết được vì chưa biết x","en":"Cannot tell without knowing x","loi":{"vi":"Con thử x = 2 rồi x = 4. Số lần có thay đổi không?","en":"Try x = 2, then x = 4. Does the answer change?"}}],
          {"vi":"Mỗi phút máy A in 120/x trang, máy B in 120/(3x) trang. 120/x : 120/(3x) = 120/x · 3x/120 = 3.","en":"Each minute A prints 120/x pages and B prints 120/(3x) pages. 120/x : 120/(3x) = 120/x · 3x/120 = 3."}),
        q("m8-fo-apply-tt1", "m8-fractions-alg-ops", 2,
          {"vi":"Sơ đồ ghi hai chặng giao hàng. Xe chạy đều v (km/h) trên cả tuyến, nếu tăng thêm 5 km/h thì tổng thời gian giảm 40/v − 40/(v + 5) giờ. Khi v = 20 km/h, xe tiết kiệm mấy phút?","en":"The route shows two delivery legs. A van drives at v (km/h); adding 5 km/h cuts total time by 40/v − 40/(v + 5) hours. For v = 20 km/h, how many minutes are saved?"},
          {"vi":"24 phút","en":"24 minutes"},
          [{"vi":"40 phút","en":"40 minutes","loi":{"vi":"Số này nhầm giờ thập phân sang phút theo mốc 100; hãy nhớ 1 giờ có 60 phút để đổi lại.","en":"This converted decimal hours using 100 instead of 60; remember 1 hour equals 60 minutes."}},
            {"vi":"9 phút","en":"9 minutes","loi":{"vi":"Số này mới tính phần tiết kiệm cho chặng ngắn đầu tiên; hãy tính cho cả hai chặng cộng lại.","en":"This only covers time saved on the first leg; compute the savings for both legs combined."}},
            {"vi":"15 phút","en":"15 minutes","loi":{"vi":"Số này mới tính phần tiết kiệm cho một chặng; hãy gộp đủ chiều dài cả tuyến đường.","en":"This only covers one leg of the trip; include the full distance of both legs."}}],
          {"vi":"Tổng quãng đường 40 km. Với v = 20, thời gian tiết kiệm là 40/20 − 40/25 = 2 − 1,6 = 0,4 giờ = 0,4 · 60 = 24 phút.","en":"Total distance is 40 km. At v = 20, time saved is 40/20 − 40/25 = 0.4 hours = 0.4 · 60 = 24 minutes."},
          {"loai":"duong","duong":[{"ten":{"vi":"Tuyến giao","en":"Delivery"},"chang":[{"vi":"15 km","en":"15 km"},{"vi":"25 km","en":"25 km"}]}],"alt":{"vi":"Đường giao hàng gồm hai chặng nối tiếp: 15 km và 25 km","en":"Delivery route with two consecutive legs: 15 km and 25 km"}}),
        q("m8-fo-apply-tt2", "m8-fractions-alg-ops", 0,
          {"vi":"Một ca nô đi xuôi dòng 30 km từ bến A tới bến B với tốc độ dòng nước 3 km/h. Để tính thời gian đi ra một số giờ cụ thể, đề còn thiếu dữ kiện nào?","en":"A boat travels 30 km downstream from dock A to dock B with a 3 km/h current. What missing information is needed to find the exact travel time in hours?"},
          {"vi":"Tốc độ của ca nô khi nước đứng yên","en":"The boat's speed in still water"},
          [{"vi":"Giờ ca nô bắt đầu rời khỏi bến A","en":"The clock time the boat leaves dock A","loi":{"vi":"Biết giờ xuất phát vẫn không cho ra thời gian đi; thử tự chọn hai tốc độ ca nô khác nhau để xem.","en":"Knowing departure time does not give travel duration; try two different boat speeds to see."}},
            {"vi":"Chiều rộng của đoạn sông giữa hai bến","en":"The width of the river between docks","loi":{"vi":"Chiều rộng sông không nằm trong công thức quãng đường chia vận tốc; hãy xem đại lượng nào còn ẩn.","en":"River width is not used in distance divided by speed; check which quantity in the formula is unknown."}},
            {"vi":"Không thiếu gì vì đã biết 30 km và 3 km/h","en":"Nothing is missing since 30 km and 3 km/h are given","loi":{"vi":"3 km/h chỉ là tốc độ dòng nước, chưa phải tốc độ xuôi dòng của ca nô; hãy thử ca nô chạy 12 km/h và 27 km/h.","en":"3 km/h is only the current, not the boat's downstream speed; test boat speeds of 12 and 27 km/h."}}],
          {"vi":"Thời gian xuôi dòng là 30/(v + 3), phụ thuộc tốc độ v khi nước lặng. Ví dụ v = 12 km/h mất 2 giờ, còn v = 27 km/h chỉ mất 1 giờ.","en":"Downstream time is 30/(v + 3), depending on still-water speed v. For example, v = 12 gives 2 h while v = 27 gives 1 h."}),
        q("m8-le-form-tt1", "m8-linear-eq", 3,
          {"vi":"Bãi xe của trường thu 4x + 10 (nghìn đồng) cho x giờ. Con đặt số tiền đó bằng tiền ở một bãi trong bảng để tìm x. Với bãi nào, con không được phương trình bậc nhất?","en":"The school car park charges 4x + 10 (thousand VND) for x hours. You set this equal to the charge at one park in the table to find x. For which park do you not get a linear equation?"},
          {"vi":"Bãi 2","en":"Park 2"},
          [{"vi":"Bãi 1","en":"Park 1","loi":{"vi":"Con viết hai số tiền bằng nhau rồi thu gọn. Trong phương trình có còn x không?","en":"Set the two charges equal and simplify. Is there still an x?"}},
            {"vi":"Bãi 3","en":"Park 3","loi":{"vi":"Con viết hai số tiền bằng nhau rồi thu gọn. Hệ số của x bằng mấy?","en":"Set the two charges equal and simplify. What is the coefficient of x?"}},
            {"vi":"Bãi 4","en":"Park 4","loi":{"vi":"Thiếu số tiền cố định thì vẫn lập được phương trình. Con thu gọn rồi xem hệ số của x.","en":"Without a fixed fee you can still write an equation. Simplify and look at the coefficient of x."}}],
          {"vi":"4x + 10 = 4x + 6 thu gọn thành 4 = 0, x biến mất nên không phải phương trình bậc nhất. Hai bãi cùng giá mỗi giờ nên không khi nào thu bằng nhau.","en":"4x + 10 = 4x + 6 simplifies to 4 = 0. The x disappears, so it is not linear. Both parks charge the same per hour, so the totals are never equal."},
          {"loai":"bang","cot":[{"vi":"Bãi","en":"Park"},{"vi":"Tiền x giờ","en":"Cost, x hours"}],"hang":[[{"vi":"Bãi 1","en":"Park 1"},{"vi":"5x + 6","en":"5x + 6"}],[{"vi":"Bãi 2","en":"Park 2"},{"vi":"4x + 6","en":"4x + 6"}],[{"vi":"Bãi 3","en":"Park 3"},{"vi":"3x + 14","en":"3x + 14"}],[{"vi":"Bãi 4","en":"Park 4"},{"vi":"6x","en":"6x"}]],"alt":{"vi":"Bảng hai cột, tiền gửi x giờ: bãi 1, 5x + 6; bãi 2, 4x + 6; bãi 3, 3x + 14; bãi 4, 6x.","en":"Two-column table, cost for x hours: park 1, 5x + 6; park 2, 4x + 6; park 3, 3x + 14; park 4, 6x."}}),
        q("m8-le-form-tt2", "m8-linear-eq", 1,
          {"vi":"Cửa hàng bánh quy lập phương trình (p − 40)x = 600 để tìm số hộp bánh x cần bán cho hoà vốn, với p là giá mỗi hộp (nghìn đồng). Chưa biết p, phương trình này có chắc chắn bậc nhất ẩn x không?","en":"A cookie shop writes (p − 40)x = 600 to find the break-even box count x at price p (thousand VND). Without knowing p, is this definitely a linear equation in x?"},
          {"vi":"Chưa chắc vì chưa biết giá p có khác 40 không","en":"Not sure without knowing if price p differs from 40"},
          [{"vi":"Chắc chắn có vì ẩn x chỉ xuất hiện ở bậc nhất","en":"Definitely yes since x only appears to power 1","loi":{"vi":"Bậc nhất một ẩn còn đòi hỏi hệ số đứng trước x phải khác 0; hãy thử một giá trị p làm hệ số bằng 0.","en":"A linear equation also requires a nonzero coefficient for x; test a value of p that makes it 0."}},
            {"vi":"Chắc chắn không vì có thêm chữ p trong ngoặc","en":"Definitely no because another letter p appears","loi":{"vi":"Ở đây p là tham số giá bán cho trước; hãy thử thay p = 55 để xem phương trình trở thành gì.","en":"Here p is a given price parameter; substitute p = 55 to see what the equation becomes."}},
            {"vi":"Chắc chắn có vì vế phải 600 là số dương khác 0","en":"Definitely yes because 600 on the right is nonzero","loi":{"vi":"Điều kiện bậc nhất nằm ở hệ số của ẩn x, không nằm ở vế số tự do; thử thay hai giá trị p khác nhau.","en":"The linear condition depends on the coefficient of x, not the constant side; test two values of p."}}],
          {"vi":"Nếu p = 40 thì phương trình thành 0 · x = 600 (không phải bậc nhất). Nếu p = 55 thì thành 15x = 600 (bậc nhất, x = 40). Chưa biết p nên chưa chắc.","en":"If p = 40, it becomes 0 · x = 600 (not linear). If p = 55, it is 15x = 600 (linear, x = 40). Without p, we cannot be sure."}),
        q("m8-le-solve-tt1", "m8-linear-eq", 1,
          {"vi":"Lấy một nửa số kẹo trong túi thêm 3 viên thì được 11 viên, lập phương trình x/2 + 3 = 11. Bình giải theo sơ đồ dưới đây. Bình sai ở đâu?","en":"Half the candies in a bag plus 3 more makes 11 candies, giving x/2 + 3 = 11. Binh solved it below. Where is Binh wrong?"},
          {"vi":"Khử mẫu mà không nhân đủ mọi hạng tử ở hai vế","en":"Cleared the denominator without multiplying every term on both sides"},
          [{"vi":"Chuyển vế số tự do mà không đổi dấu thành trừ","en":"Moved the constant across without flipping its sign","loi":{"vi":"Phép chuyển vế ở cuối vẫn đúng quy tắc đổi dấu; hãy thử thay x = 19 vào đề gốc để kiểm lại từ đầu.","en":"The final move followed the sign rule; plug x = 19 into the original equation to recheck."}},
            {"vi":"Nhân vế phải với 2 ra 22 là tính sai","en":"Multiplying the right side by 2 to get 22 is wrong","loi":{"vi":"Nhân vế phải với 2 đúng bằng 22; hãy thay x = 19 vào phương trình ban đầu để xem hai vế có bằng nhau không.","en":"Multiplying the right side by 2 gives 22; substitute x = 19 into the original equation to compare both sides."}},
            {"vi":"Phải chia cả hai vế cho 2 thay vì nhân với 2","en":"Must divide both sides by 2 instead of multiplying by 2","loi":{"vi":"Nhân hai vế với 2 là cách khử mẫu dùng được. Con thay x = 19 vào từng ô rồi so hai vế.","en":"Multiplying both sides by 2 is a good way to clear the fraction. Put x = 19 into each box and compare the sides."}}],
          {"vi":"Nhân cả hai vế với 2 phải nhân mọi hạng tử: x + 6 = 22, nên x = 16. Thử lại: 16/2 + 3 = 11, còn x = 19 cho 12,5 khác 11.","en":"Multiplying every term by 2 gives x + 6 = 22, so x = 16. Check: 16/2 + 3 = 11, while x = 19 gives 12.5."},
          {"loai":"day","o":[{"vi":"x/2 + 3 = 11","en":"x/2 + 3 = 11"},{"vi":"x + 3 = 22","en":"x + 3 = 22"},{"vi":"x = 19","en":"x = 19"}],"alt":{"vi":"Sơ đồ giải phương trình: x/2 + 3 = 11 → x + 3 = 22 → x = 19","en":"Solving flow: x/2 + 3 = 11 → x + 3 = 22 → x = 19"}}),
        q("m8-le-solve-tt2", "m8-linear-eq", 3,
          {"vi":"Để tìm số giờ làm thêm x sao cho hai cách trả công bằng nhau, Hà giải 3(x + 2) = 5x − 4 như sơ đồ dưới đây. Hà sai ở đâu?","en":"To find overtime hours x where two pay plans match, Ha solved 3(x + 2) = 5x − 4 below. Where is Ha wrong?"},
          {"vi":"Chuyển hạng tử sang vế khác mà giữ nguyên dấu","en":"Moved a term to the other side without flipping its sign"},
          [{"vi":"Bỏ ngoặc sai nên 3(x + 2) phải ra 3x + 2","en":"Expanded 3(x + 2) wrongly instead of getting 3x + 2","loi":{"vi":"Phép nhân phân phối với dấu ngoặc đó đã đúng; hãy thử thay nghiệm tìm được vào phương trình gốc để kiểm.","en":"That distributive expansion is right; plug the found root into the original equation to test."}},
            {"vi":"Chia nhầm hai vế ở phép tính cuối cùng","en":"Divided both sides wrongly in the final calculation","loi":{"vi":"Phép chia cuối khớp với dòng ngay trước nó. Con thay kết quả vào phương trình đầu rồi so hai vế.","en":"The last division fits the line before it. Put the result into the first equation and compare the sides."}},
            {"vi":"Không được đưa hạng tử chứa ẩn về cùng một vế","en":"Cannot gather terms with the variable on one side","loi":{"vi":"Gom các hạng tử chứa x về một vế là cách giải đúng. Con thay kết quả vào phương trình đầu rồi so hai vế.","en":"Collecting the x terms on one side is a correct method. Put the result into the first equation and compare the sides."}}],
          {"vi":"Chuyển 5x sang vế trái phải đổi dấu thành −5x: 3x − 5x = −4 − 6, suy ra −2x = −10 và x = 5. Thử lại: 3 · 7 = 21 = 25 − 4.","en":"Moving 5x to the left flips it to −5x: −2x = −10, so x = 5. Check: 3 · 7 = 21 = 25 − 4."},
          {"loai":"day","o":[{"vi":"3(x + 2) = 5x − 4","en":"3(x + 2) = 5x − 4"},{"vi":"3x + 6 = 5x − 4","en":"3x + 6 = 5x − 4"},{"vi":"3x + 5x = −4 − 6","en":"3x + 5x = −4 − 6"},{"vi":"x = −1,25","en":"x = −1.25"}],"alt":{"vi":"Sơ đồ giải phương trình: 3(x + 2) = 5x − 4 → 3x + 6 = 5x − 4 → 3x + 5x = −4 − 6 → x = −1,25","en":"Solving flow: 3(x + 2) = 5x − 4 → 3x + 6 = 5x − 4 → 3x + 5x = −4 − 6 → x = −1.25"}}),
        q("m8-le-apply-tt1", "m8-linear-eq", 0,
          {"vi":"Chiếc điện thoại nặng 180 g có mức pin lúc 8 giờ và mức báo sạc như biểu đồ. Mỗi giờ dùng liên tục pin tụt đều 15%. Sau bao nhiêu giờ thì máy chạm mức báo sạc?","en":"A 180 g phone's 8 AM battery level and low-battery alert are shown. Continuous use drains 15% per hour. After how many hours does it hit the alert?"},
          {"vi":"4 giờ","en":"4 hours"},
          [{"vi":"6 giờ","en":"6 hours","loi":{"vi":"Số này tính thời gian để pin tụt về 0%; hãy đối chiếu mức pin sau 6 giờ với mức báo sạc trên biểu đồ.","en":"This computes time to reach 0%; compare the battery after 6 hours with the alert level."}},
            {"vi":"8 giờ","en":"8 hours","loi":{"vi":"Pin tụt xuống chứ không tăng thêm; hãy thử nhân số giờ này với 15% rồi trừ khỏi mức ban đầu.","en":"Battery drops rather than rises; multiply this time by 15% and subtract from the starting level."}},
            {"vi":"2 giờ","en":"2 hours","loi":{"vi":"Thử tính lượng pin tụt sau 2 giờ rồi trừ khỏi mức lúc 8 giờ xem đã chạm mức báo sạc chưa.","en":"Calculate the drop after 2 hours and subtract from the 8 AM level to see if it reaches the alert."}}],
          {"vi":"Lập phương trình 90 − 15x = 30, suy ra 15x = 60 nên x = 4 (giờ). Khối lượng 180 g là thông tin thừa. Thử lại: 90 − 15 · 4 = 30%.","en":"From 90 − 15x = 30, we get 15x = 60, so x = 4 hours. The 180 g mass is extra. Check: 90 − 15 · 4 = 30%."},
          {"loai":"cot","vach":10,"donVi":{"vi":"%","en":"%"},"cot":[{"nhan":{"vi":"Lúc 8 giờ","en":"At 8 AM"},"so":90},{"nhan":{"vi":"Mức báo sạc","en":"Low alert"},"so":30}],"alt":{"vi":"Biểu đồ cột mức pin điện thoại: Lúc 8 giờ là 90%, Mức báo sạc là 30%","en":"Bar chart of phone battery: At 8 AM is 90%, Low alert is 30%"}}),
        q("m8-le-apply-tt2", "m8-linear-eq", 2,
          {"vi":"Một thư viện thu phí thẻ năm 60 nghìn đồng và 5 nghìn đồng mỗi lần mượn sách hiếm. Để tìm số lần mượn x sao cho tổng tiền trong năm là 135 nghìn đồng, phương trình nào đúng?","en":"A library charges a 60 thousand VND annual card fee plus 5 thousand VND per rare-book loan. Which equation finds the loan count x for a 135 thousand VND yearly total?"},
          {"vi":"5x + 60 = 135","en":"5x + 60 = 135"},
          [{"vi":"60x + 5 = 135","en":"60x + 5 = 135","loi":{"vi":"Cách này đổi vai trò giữa phí cố định và phí theo mỗi lần mượn; thử thay x = 1 để so tổng tiền.","en":"This swaps the fixed fee and per-loan fee; test x = 1 to compare the total cost."}},
            {"vi":"65x = 135","en":"65x = 135","loi":{"vi":"Cách này tính phí thẻ năm lặp lại theo từng lần mượn; thử thay x = 2 để đối chiếu với đề.","en":"This charges the annual card fee on every loan; test x = 2 against the problem."}},
            {"vi":"5x − 60 = 135","en":"5x − 60 = 135","loi":{"vi":"Tổng tiền phải gộp cả hai khoản phí; thử thay x = 15 vào phương trình này để kiểm tra.","en":"Total cost must add both fees together; plug x = 15 into this equation to check."}}],
          {"vi":"Phí thẻ năm 60 nghìn trả một lần, cộng 5x nghìn cho x lần mượn nên có 5x + 60 = 135. Nghiệm x = 15: 5 · 15 + 60 = 135.","en":"The 60 thousand VND annual fee plus 5x for x loans gives 5x + 60 = 135. Root x = 15 checks: 75 + 60 = 135."}),
        q("m8-wp-setup-tt1", "m8-word-problems", 2,
          {"vi":"Cửa hàng giảm 20% giá áo khoác, rồi bớt thêm 50 nghìn đồng cho khách có thẻ, như bảng. Gọi x (nghìn đồng, x dương) là giá gốc. Phương trình nào đúng?","en":"A shop takes 20% off a jacket, then 50 thousand VND more for card holders, as shown. Let x (thousand VND, x positive) be the original price. Which equation is right?"},
          {"vi":"0,8x − 50 = 350","en":"0.8x − 50 = 350"},
          [{"vi":"0,2x − 50 = 350","en":"0.2x − 50 = 350","loi":{"vi":"Cách này dùng phần tiền được giảm thay cho phần tiền còn phải trả; thử thay x = 500 để kiểm tra.","en":"This uses the discount amount instead of the remaining price; test x = 500 to check."}},
            {"vi":"0,8(x − 50) = 350","en":"0.8(x − 50) = 350","loi":{"vi":"Cách này trừ 50 nghìn trước rồi mới giảm 20%, ngược thứ tự của đề; thử thay x = 500 để so sánh.","en":"This subtracts 50 before applying the 20% discount, reversing the order; test x = 500."}},
            {"vi":"0,8x + 50 = 350","en":"0.8x + 50 = 350","loi":{"vi":"Thẻ thành viên giúp bớt tiền chứ không cộng thêm tiền; thử thay x = 500 vào hai vế.","en":"The member card lowers the price rather than raising it; test x = 500 in both sides."}}],
          {"vi":"Sau khi giảm 20%, áo còn 0,8x nghìn đồng; trừ tiếp 50 nghìn còn 0,8x − 50 = 350. Thử x = 500: 0,8 · 500 − 50 = 350.","en":"After 20% off, the price is 0.8x; subtracting 50 gives 0.8x − 50 = 350. Testing x = 500: 400 − 50 = 350."},
          {"loai":"bang","cot":[{"vi":"Khoản","en":"Item"},{"vi":"Mức","en":"Amount"}],"hang":[[{"vi":"Giảm giá áo","en":"Sale"},{"vi":"20%","en":"20%"}],[{"vi":"Thẻ bớt","en":"Card off"},{"vi":"50 nghìn","en":"50 thousand"}],[{"vi":"Khách trả","en":"Customer pays"},{"vi":"350 nghìn","en":"350 thousand"}]],"alt":{"vi":"Bảng hai cột: giảm giá áo 20%; thẻ bớt 50 nghìn; khách trả 350 nghìn.","en":"Two-column table: sale 20%; card takes off 50 thousand; customer pays 350 thousand."}}),
        q("m8-wp-setup-tt2", "m8-word-problems", 0,
          {"vi":"Một bình có 600 ml nước cam nguyên chất, được pha thêm x ml nước lọc. Để lập phương trình tìm x sao cho nước cam đạt đúng tỉ lệ mong muốn, đề còn thiếu dữ kiện nào?","en":"A pitcher holds 600 ml of pure orange juice and x ml of water is added. What missing detail is needed to write an equation finding x for a desired juice concentration?"},
          {"vi":"Tỉ lệ phần trăm nước cam mong muốn sau khi pha","en":"The target percentage of orange juice after mixing"},
          [{"vi":"Nhiệt độ của nước lọc khi đổ vào bình","en":"The temperature of the water poured into the pitcher","loi":{"vi":"Nhiệt độ không ảnh hưởng tới tỉ lệ thể tích nước cam; hãy xem đại lượng nào còn thiếu trong phương trình tỉ lệ.","en":"Temperature does not affect volume ratio; check which quantity is missing from the ratio equation."}},
            {"vi":"Giá tiền của mỗi quả cam dùng để vắt","en":"The price of each orange used for juicing","loi":{"vi":"Giá tiền không liên quan tới lượng nước lọc x cần pha; hãy xem muốn tính x cần biết kết quả pha đạt mức nào.","en":"Cost is unrelated to the water volume x; check what target value is needed to determine x."}},
            {"vi":"Không thiếu gì vì đã biết 600 ml nước cam","en":"Nothing is missing since 600 ml of juice is given","loi":{"vi":"Thử đặt hai tỉ lệ khác nhau là 50% và 40% xem lượng nước x cần thêm có thay đổi không.","en":"Try two different targets like 50% and 40% to see whether the required water x changes."}}],
          {"vi":"Tỉ lệ nước cam sau pha là 600/(600 + x). Muốn giải tìm x phải biết tỉ lệ đích: ví dụ 50% cần x = 600 ml, còn 40% cần x = 900 ml.","en":"The final juice ratio is 600/(600 + x). Finding x requires the target ratio: 50% gives x = 600 ml, while 40% gives x = 900 ml."}),
        q("m8-wp-solve-tt1", "m8-word-problems", 3,
          {"vi":"Nhóm bạn đi xem phim suất 19 giờ, mua tổng cộng 8 phần gồm bắp rang và nước ngọt hết 380 nghìn đồng theo bảng giá sau. Nhóm đã mua bao nhiêu hộp bắp rang?","en":"Friends attend a 7 PM movie and buy 8 items total of popcorn and soda for 380 thousand VND at the prices below. How many popcorn boxes did they buy?"},
          {"vi":"5 hộp","en":"5 boxes"},
          [{"vi":"3 hộp","en":"3 boxes","loi":{"vi":"Hãy thử tính tổng tiền với 3 hộp bắp và 5 ly nước xem có đúng 380 nghìn đồng không.","en":"Compute the total for 3 popcorn boxes and 5 sodas to see if it equals 380 thousand VND."}},
            {"vi":"4 hộp","en":"4 boxes","loi":{"vi":"Số này chia đều 8 phần thành hai nửa; thử tính tổng tiền của 4 bắp và 4 nước để đối chiếu.","en":"This splits the 8 items evenly; calculate the cost of 4 popcorns and 4 sodas to compare."}},
            {"vi":"7 hộp","en":"7 boxes","loi":{"vi":"Thử tính tổng tiền của 7 hộp bắp và 1 ly nước xem có vượt quá 380 nghìn đồng không.","en":"Compute the total for 7 popcorn boxes and 1 soda to see if it exceeds 380 thousand VND."}}],
          {"vi":"Gọi x là số hộp bắp (0 ≤ x ≤ 8, x nguyên): 55x + 35(8 − x) = 380, suy ra 20x = 100 nên x = 5. Suất 19 giờ thừa. Thử: 275 + 105 = 380.","en":"Let x be popcorn boxes: 55x + 35(8 − x) = 380 gives 20x = 100, so x = 5. The 7 PM time is extra. Check: 275 + 105 = 380."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Item"},{"vi":"Giá (nghìn)","en":"Price (k)"}],"hang":[[{"vi":"Bắp rang","en":"Popcorn"},{"vi":"55","en":"55"}],[{"vi":"Nước ngọt","en":"Soda"},{"vi":"35","en":"35"}]],"alt":{"vi":"Bảng giá quầy rạp chiếu phim (nghìn đồng): Bắp rang 55, Nước ngọt 35","en":"Cinema snack price table (thousand VND): Popcorn 55, Soda 35"}}),
        q("m8-wp-solve-tt2", "m8-word-problems", 1,
          {"vi":"Hai bạn xuất phát cùng lúc từ hai đầu đường chạy 900 m, chạy ngược chiều với tốc độ 120 m/phút và 180 m/phút. Huy tìm thời gian t (phút) gặp nhau như sơ đồ. Huy sai ở đâu?","en":"Two runners start together from opposite ends of a 900 m track toward each other at 120 m/min and 180 m/min. Huy found the meeting time t (min) below. Where is Huy wrong?"},
          {"vi":"Lập hiệu hai quãng đường thay vì tổng hai quãng đường","en":"Subtracted the two distances instead of adding them"},
          [{"vi":"Trừ nhầm 180t − 120t thành 60t","en":"Subtracted 180t − 120t wrongly as 60t","loi":{"vi":"Phép trừ hai đơn thức đó đúng; hãy tính tổng quãng đường hai bạn chạy được sau 15 phút để tự kiểm.","en":"That subtraction is right; add the distances both runners cover in 15 minutes to check."}},
            {"vi":"Chia nhầm 900 cho 60 thành 15","en":"Divided 900 by 60 wrongly to get 15","loi":{"vi":"900 : 60 đúng bằng 15; hãy kiểm tra xem sau 15 phút hai bạn đã chạy tổng cộng bao nhiêu mét.","en":"900 : 60 equals 15; check the total distance both runners would cover in 15 minutes."}},
            {"vi":"Chưa đổi 900 m ra ki-lô-mét trước khi giải","en":"Did not convert 900 m to kilometers before solving","loi":{"vi":"Tốc độ tính theo mét mỗi phút nên giữ đơn vị mét là được. Con tính sau 15 phút mỗi bạn chạy bao nhiêu mét rồi so với đường chạy.","en":"The speeds are in metres per minute, so metres are fine. Find how far each runs in 15 minutes and compare with the track."}}],
          {"vi":"Chạy ngược chiều gặp nhau nên tổng hai quãng đường bằng 900 m: 120t + 180t = 900, suy ra t = 3 phút. Thử: 360 + 540 = 900 m.","en":"Running toward each other means distances add to 900 m: 120t + 180t = 900, giving t = 3 min. Check: 360 + 540 = 900 m."},
          {"loai":"day","o":[{"vi":"180t − 120t = 900","en":"180t − 120t = 900"},{"vi":"60t = 900","en":"60t = 900"},{"vi":"t = 15","en":"t = 15"}],"alt":{"vi":"Sơ đồ giải bài toán gặp nhau: 180t − 120t = 900 → 60t = 900 → t = 15","en":"Meeting-time solution flow: 180t − 120t = 900 → 60t = 900 → t = 15"}}),
        q("m8-wp-check-tt1", "m8-word-problems", 1,
          {"vi":"Năm nay mẹ 38 tuổi, Vinh 14 tuổi. Vinh hỏi mấy năm nữa tuổi mẹ gấp 4 lần tuổi mình, giải 38 + x = 4(14 + x) được x = −6. Kết luận nào đúng?","en":"This year Mum is 38 and Vinh is 14. Vinh asks in how many years Mum will be 4 times his age. He solves 38 + x = 4(14 + x) and gets x = −6. Which conclusion is right?"},
          {"vi":"Điều đó đã xảy ra cách đây 6 năm","en":"It already happened 6 years ago"},
          [{"vi":"Điều đó sẽ xảy ra sau 6 năm nữa","en":"It will happen 6 years from now","loi":{"vi":"Con tính tuổi hai mẹ con sau 6 năm nữa rồi so.","en":"Work out both ages 6 years from now and compare."}},
            {"vi":"Chưa bao giờ và sẽ không bao giờ xảy ra","en":"It never happened and never will","loi":{"vi":"Con thử tính tuổi hai mẹ con của vài năm trước.","en":"Try working out both ages some years ago."}},
            {"vi":"Vinh giải sai vì x không thể là số âm","en":"Vinh solved it wrongly, as x cannot be negative","loi":{"vi":"Con thay x = −6 vào hai vế để xem Vinh giải đúng không, rồi nghĩ xem số năm âm có nghĩa gì.","en":"Put x = −6 into both sides to check, then think what a negative number of years means."}}],
          {"vi":"x là số năm tính từ nay, nên x = −6 chỉ thời điểm cách đây 6 năm. Khi đó mẹ 32 tuổi, Vinh 8 tuổi và 32 = 4 · 8.","en":"x counts years from now, so x = −6 means 6 years ago. Mum was 32 and Vinh was 8, and 32 = 4 · 8."}),
        q("m8-wp-check-tt2", "m8-word-problems", 3,
          {"vi":"Chia 18 hộp sữa vào hai thùng A và B sao cho thùng A hơn thùng B 4 hộp. Gọi x là số hộp thùng B, giải x + (x + 4) = 18 được x = 7. Thùng A có mấy hộp?","en":"Volunteers split 18 milk cartons into boxes A and B so box A has 4 more than box B. Letting x be box B's count gives x + (x + 4) = 18 and x = 7. How many cartons are in box A?"},
          {"vi":"11 hộp","en":"11 cartons"},
          [{"vi":"7 hộp","en":"7 cartons","loi":{"vi":"Số này là giá trị của ẩn x đã đặt; hãy đọc lại xem ẩn x đại diện cho thùng nào và đề đang hỏi thùng nào.","en":"This is the value of x itself; re-read which box x represents and which box the question asks for."}},
            {"vi":"14 hộp","en":"14 cartons","loi":{"vi":"Nếu thùng A có 14 hộp thì thùng B còn 4 hộp; hãy kiểm tra hiệu hai thùng xem có đúng 4 hộp không.","en":"If box A had 14 cartons, box B would have 4; check whether their difference is 4."}},
            {"vi":"9 hộp","en":"9 cartons","loi":{"vi":"Nếu thùng A có 9 hộp thì hai thùng bằng nhau; hãy đối chiếu với điều kiện chênh lệch của đề.","en":"If box A had 9 cartons, both boxes would be equal; compare with the required difference."}}],
          {"vi":"Ẩn x = 7 là số hộp ở thùng B. Do thùng A nhiều hơn 4 hộp nên thùng A có 7 + 4 = 11 hộp. Thử lại: 11 + 7 = 18 và 11 − 7 = 4.","en":"x = 7 is box B's count. Since box A has 4 more, box A holds 7 + 4 = 11 cartons. Check: 11 + 7 = 18."})
      ]
    },
    {
      id: "toan8-ud-ham-so", title: {"vi":"Toán 8 · Hàm số và đồ thị trong đời thực","en":"Maths 8 · Functions and graphs in real life"}, goal: GOAL,
      levels: [
        lv("m8-fg-func", "Khái niệm hàm số và giá trị f(x)", "What a function is, and values f(x)"),
        lv("m8-fg-coords", "Toạ độ của điểm", "Coordinates of a point"),
        lv("m8-fg-apply", "Đọc đồ thị, nối đồ thị với phương trình", "Reading graphs and linking them to equations"),
        lv("m8-lf-form", "Nhận biết hàm số bậc nhất y = ax + b", "Recognising linear functions y = ax + b"),
        lv("m8-lf-graph", "Đồ thị của hàm số bậc nhất", "The graph of a linear function"),
        lv("m8-lf-apply", "Lập công thức cho tình huống thật", "Writing a formula for a real situation"),
        lv("m8-sl-calc", "Tính hệ số góc", "Working out the slope"),
        lv("m8-sl-lines", "Song song, cắt nhau và độ dốc", "Parallel lines, crossing lines and steepness"),
        lv("m8-sl-apply", "Ý nghĩa của a và b trong thực tế", "What a and b mean in real life")
      ],
      questions: [
        q("m8-fg-func-tt1", "m8-functions-graphs", 0,
          {"vi":"Lan chép số điện nhà dùng mỗi ngày: x là ngày, y là số kWh. Theo bảng Lan chép, y có phải là hàm số của x không?","en":"Lan copies the power her home used each day: x is the day and y is the number of kWh. In Lan’s table, is y a function of x?"},
          {"vi":"Không, vì ngày 2 ứng với hai mức điện khác nhau","en":"No, because Day 2 maps to two different power values"},
          [{"vi":"Có, vì mọi mức điện đều là số nguyên dương","en":"Yes, because every power reading is a positive integer","loi":{"vi":"Điều kiện hàm số đòi hỏi mỗi giá trị x chỉ ứng với đúng một giá trị y; hãy rà lại cột ngày x.","en":"A function requires each x to map to exactly one y; scan the day column again."}},
            {"vi":"Có, vì bảng có đủ bốn cặp giá trị tương ứng","en":"Yes, because the table lists four value pairs","loi":{"vi":"Số lượng hàng không quyết định hàm số; hãy xem có giá trị x nào cho hai kết quả y khác nhau không.","en":"Row count does not decide a function; check whether any x gives two different y outputs."}},
            {"vi":"Không, vì lượng điện ngày 3 giảm so với ngày 2","en":"No, because power on Day 3 drops below Day 2","loi":{"vi":"Giá trị của hàm số hoàn toàn có thể tăng hoặc giảm; hãy kiểm tra tính duy nhất của y theo từng x.","en":"Function values can rise or fall freely; check whether each x has a unique y."}}],
          {"vi":"Hàm số yêu cầu mỗi giá trị x chỉ xác định đúng một giá trị y. Trong bảng, x = 2 ứng với cả 10 và 12 nên y không phải hàm số của x.","en":"A function maps each x to one unique y. Since x = 2 maps to both 10 and 12, y is not a function of x."},
          {"loai":"bang","cot":[{"vi":"Ngày (x)","en":"Day (x)"},{"vi":"Điện (kWh)","en":"Power (kWh)"}],"hang":[[{"vi":"1","en":"1"},{"vi":"8","en":"8"}],[{"vi":"2","en":"2"},{"vi":"10","en":"10"}],[{"vi":"2","en":"2"},{"vi":"12","en":"12"}],[{"vi":"3","en":"3"},{"vi":"9","en":"9"}]],"alt":{"vi":"Bảng lượng điện theo ngày: Ngày 1 là 8 kWh, Ngày 2 là 10 kWh, Ngày 2 là 12 kWh, Ngày 3 là 9 kWh","en":"Daily power table: Day 1 is 8 kWh, Day 2 is 10 kWh, Day 2 is 12 kWh, Day 3 is 9 kWh"}}),
        q("m8-fg-func-tt2", "m8-functions-graphs", 2,
          {"vi":"Một viên bi rơi từ trên cao. Sau x giây nó rơi được khoảng f(x) = 5x² (m). Riêng trong giây thứ ba, từ x = 2 đến x = 3, nó rơi được bao nhiêu mét?","en":"A marble falls from a height. After x seconds it has fallen about f(x) = 5x² (m). How far does it fall during the third second, from x = 2 to x = 3?"},
          {"vi":"25 m","en":"25 m"},
          [{"vi":"45 m","en":"45 m","loi":{"vi":"Số này là quãng rơi của cả ba giây. Con đọc lại xem đề hỏi khoảng thời gian nào.","en":"This is the distance for all three seconds. Which time interval is asked about?"}},
            {"vi":"5 m","en":"5 m","loi":{"vi":"Con thử tính quãng rơi sau 2 giây và sau 3 giây. Giây thứ ba có giống giây đầu tiên không?","en":"Find the distance after 2 seconds and after 3 seconds. Is the third second like the first?"}},
            {"vi":"65 m","en":"65 m","loi":{"vi":"Con thử vẽ đoạn đường rơi, đánh dấu chỗ viên bi lúc 2 giây và lúc 3 giây.","en":"Draw the path and mark where the marble is at 2 seconds and at 3 seconds."}}],
          {"vi":"f(3) = 5 · 9 = 45 và f(2) = 5 · 4 = 20. Trong giây thứ ba viên bi rơi 45 − 20 = 25 (m).","en":"f(3) = 5 · 9 = 45 and f(2) = 5 · 4 = 20. During the third second it falls 45 − 20 = 25 (m)."}),
        q("m8-fg-coords-tt1", "m8-functions-graphs", 2,
          {"vi":"Bản đồ công viên đặt gốc toạ độ O(0; 0) tại cổng chính, trục Ox chỉ hướng Đông, trục Oy chỉ hướng Bắc. Bảng ghi toạ độ bốn khu vực. Khu vực nào nằm ngay trên trục Oy?","en":"A park map puts O(0; 0) at the main gate, Ox pointing East and Oy pointing North. The table lists four areas. Which area lies right on the Oy axis?"},
          {"vi":"Nhà kính","en":"Greenhouse"},
          [{"vi":"Hồ sen","en":"Lotus pond","loi":{"vi":"Điểm có tung độ bằng 0 nằm trên trục hoành Ox; hãy phân biệt hoành độ bằng 0 với tung độ bằng 0.","en":"A point with y = 0 lies on Ox; distinguish x = 0 from y = 0."}},
            {"vi":"Sân bóng","en":"Field","loi":{"vi":"Điểm này có cả hoành độ lẫn tung độ khác 0 nên nằm trong góc phần tư thứ I, không nằm trên trục.","en":"Both coordinates are nonzero, placing it inside Quadrant I rather than on an axis."}},
            {"vi":"Đồi thông","en":"Pine hill","loi":{"vi":"Điểm này có hoành độ âm và tung độ dương nên nằm trong góc phần tư thứ II.","en":"This point has negative x and positive y, so it lies in Quadrant II."}}],
          {"vi":"Điểm nằm trên trục tung Oy có hoành độ bằng 0. Trong bảng chỉ có Nhà kính (0; 4) có hoành độ bằng 0.","en":"Points on the Oy axis have x-coordinate 0. Only the Greenhouse (0; 4) has x = 0."},
          {"loai":"bang","cot":[{"vi":"Khu vực","en":"Area"},{"vi":"Toạ độ","en":"Coords"}],"hang":[[{"vi":"Hồ sen","en":"Lotus pond"},{"vi":"(3; 0)","en":"(3; 0)"}],[{"vi":"Nhà kính","en":"Greenhouse"},{"vi":"(0; 4)","en":"(0; 4)"}],[{"vi":"Sân bóng","en":"Field"},{"vi":"(2; 4)","en":"(2; 4)"}],[{"vi":"Đồi thông","en":"Pine hill"},{"vi":"(−3; 2)","en":"(−3; 2)"}]],"alt":{"vi":"Bảng toạ độ công viên: Hồ sen (3; 0), Nhà kính (0; 4), Sân bóng (2; 4), Đồi thông (−3; 2)","en":"Park coordinates table: Lotus pond (3; 0), Greenhouse (0; 4), Field (2; 4), Pine hill (−3; 2)"}}),
        q("m8-fg-coords-tt2", "m8-functions-graphs", 0,
          {"vi":"Trên bản đồ lưới toạ độ, từ gốc O(0; 0) robot đi sang trái 3 ô rồi đi lên 5 ô để tới trạm sạc S. Quân ghi toạ độ trạm sạc S theo sơ đồ dưới đây. Quân sai ở đâu?","en":"On a grid map, a robot moves 3 units left and 5 units up from O(0; 0) to charging dock S. Quan recorded S's coordinates below. Where is Quan wrong?"},
          {"vi":"Viết ngược thứ tự tung độ trước hoành độ","en":"Swapped the order by writing y before x"},
          [{"vi":"Đi sang trái 3 ô phải ghi số dương +3","en":"Moving 3 units left should be positive +3","loi":{"vi":"Con đứng ở O, đi theo hai số trong ô cuối: số đầu theo chiều ngang, số sau theo chiều dọc. Có tới S không?","en":"Start at O and follow the two numbers in the last box: first across, then up or down. Do you reach S?"}},
            {"vi":"Đi lên 5 ô phải ghi số âm −5","en":"Moving 5 units up should be negative −5","loi":{"vi":"Con đứng ở O, đi theo hai số trong ô cuối: số đầu theo chiều ngang, số sau theo chiều dọc. Có tới S không?","en":"Start at O and follow the two numbers in the last box: first across, then up or down. Do you reach S?"}},
            {"vi":"Xuất phát từ gốc O thì hoành độ phải bằng 0","en":"Starting from O means the x-coordinate must be 0","loi":{"vi":"Con đứng ở O, đi theo hai số trong ô cuối: số đầu theo chiều ngang, số sau theo chiều dọc. Có tới S không?","en":"Start at O and follow the two numbers in the last box: first across, then up or down. Do you reach S?"}}],
          {"vi":"Đi trái 3 ô cho hoành độ −3, đi lên 5 ô cho tung độ 5. Cặp toạ độ viết (hoành độ; tung độ) nên đúng phải là S(−3; 5).","en":"3 left gives x = −3 and 5 up gives y = 5. Coordinates are written (x; y), so S is (−3; 5)."},
          {"loai":"day","o":[{"vi":"Từ O đi trái 3 ô","en":"From O go left 3"},{"vi":"Rồi đi lên 5 ô","en":"Then go up 5"},{"vi":"Ghi S(5; −3)","en":"Write S(5; −3)"}],"alt":{"vi":"Sơ đồ ghi toạ độ: Từ O đi trái 3 ô → Rồi đi lên 5 ô → Ghi S(5; −3)","en":"Coordinate flow: From O go left 3 → Then go up 5 → Write S(5; −3)"}}),
        q("m8-fg-apply-tt1", "m8-functions-graphs", 3,
          {"vi":"Bảng ghi Tí cách nhà bao nhiêu mét theo số phút đã đi. Con vẽ đồ thị rồi nối các điểm bằng đoạn thẳng. Đoạn nào dốc lên nhất?","en":"The table shows how far Ti is from home after some minutes. You plot the points and join them with straight lines. Which part goes up most steeply?"},
          {"vi":"Từ phút 15 đến phút 25","en":"From minute 15 to minute 25"},
          [{"vi":"Từ phút 0 đến phút 10","en":"From minute 0 to minute 10","loi":{"vi":"Đoạn này có dốc lên. Con tính mỗi phút Tí đi thêm bao nhiêu mét ở từng đoạn rồi so.","en":"This part does go up. Find how many metres Ti adds per minute in each part and compare."}},
            {"vi":"Từ phút 10 đến phút 15","en":"From minute 10 to minute 15","loi":{"vi":"Con xem trong đoạn này khoảng cách tới nhà thay đổi bao nhiêu.","en":"How much does the distance from home change in this part?"}},
            {"vi":"Từ phút 25 đến phút 30","en":"From minute 25 to minute 30","loi":{"vi":"Con xem trong đoạn này khoảng cách tới nhà tăng hay giảm.","en":"Does the distance from home grow or shrink in this part?"}}],
          {"vi":"Từ phút 15 đến 25, mỗi phút Tí đi xa thêm 1 200 : 10 = 120 m. Đoạn đầu chỉ thêm 800 : 10 = 80 m mỗi phút, đoạn thứ hai nằm ngang, đoạn cuối đi xuống.","en":"From minute 15 to 25 Ti adds 1 200 : 10 = 120 m each minute. The first part adds only 800 : 10 = 80 m, the second is flat and the last goes down."},
          {"loai":"bang","cot":[{"vi":"Phút","en":"Minute"},{"vi":"Cách nhà (m)","en":"From home (m)"}],"hang":[[{"vi":"0","en":"0"},{"vi":"0","en":"0"}],[{"vi":"10","en":"10"},{"vi":"800","en":"800"}],[{"vi":"15","en":"15"},{"vi":"800","en":"800"}],[{"vi":"25","en":"25"},{"vi":"2 000","en":"2 000"}],[{"vi":"30","en":"30"},{"vi":"1 400","en":"1 400"}]],"alt":{"vi":"Bảng hai cột, số phút và khoảng cách tới nhà: 0 phút, 0 m; 10 phút, 800 m; 15 phút, 800 m; 25 phút, 2 000 m; 30 phút, 1 400 m.","en":"Two-column table, minutes and distance from home: 0, 0 m; 10, 800 m; 15, 800 m; 25, 2 000 m; 30, 1 400 m."}}),
        q("m8-fg-apply-tt2", "m8-functions-graphs", 1,
          {"vi":"Đồng hồ thể thao vẽ đồ thị nhịp tim của vận động viên theo thời gian chạy. Nếu chỉ biết ở phút thứ 10 nhịp tim là 140 nhịp/phút, có tính được mức tăng so với lúc bắt đầu không?","en":"A sports watch graphs a runner's heart rate over time. Knowing only that it is 140 bpm at minute 10, can you find how much it rose from the start?"},
          {"vi":"Chưa đủ dữ kiện vì chưa biết nhịp tim lúc bắt đầu","en":"Not enough data without the starting heart rate"},
          [{"vi":"Tính được ngay là tăng 140 nhịp/phút","en":"Yes, it rose by 140 beats per minute","loi":{"vi":"Lúc bắt đầu chạy nhịp tim người không bằng 0; hãy thử hai nhịp tim nghỉ khác nhau là 70 và 80.","en":"A resting heart rate is not 0; try two different starting rates such as 70 and 80."}},
            {"vi":"Tính được ngay là tăng 14 nhịp/phút mỗi phút","en":"Yes, it rose by 14 bpm per minute","loi":{"vi":"Cách này lấy 140 chia 10 như thể lúc đầu bằng 0; muốn tính mức tăng cần có cả mốc ban đầu.","en":"This divides 140 by 10 as if starting from 0; finding the increase requires the initial value."}},
            {"vi":"Tính được ngay là tăng 130 nhịp/phút","en":"Yes, it rose by 130 beats per minute","loi":{"vi":"Số 10 là thời gian tính bằng phút, không phải nhịp tim ban đầu nên không trừ vào 140.","en":"10 is the elapsed time in minutes, not the starting heart rate, so it cannot be subtracted from 140."}}],
          {"vi":"Mức tăng bằng 140 trừ nhịp tim lúc bắt đầu. Nếu lúc đầu là 70 thì tăng 70, nếu là 80 thì tăng 60 nên chưa đủ dữ kiện.","en":"The rise equals 140 minus the starting rate: starting at 70 gives +70, while 80 gives +60, so data is missing."}),
        q("m8-lf-form-tt1", "m8-linear-function", 1,
          {"vi":"Bảng ghi tiền gửi xe (nghìn đồng) theo số giờ ở bốn bãi. Ở bãi nào, số tiền có thể là hàm số bậc nhất của số giờ?","en":"The table shows parking charges (thousand VND) by hours at four car parks. At which park could the charge be a linear function of the hours?"},
          {"vi":"Bãi A","en":"Park A"},
          [{"vi":"Bãi B","en":"Park B","loi":{"vi":"Con tính xem thêm giờ thứ hai và thêm giờ thứ ba thì tiền tăng bao nhiêu.","en":"How much does the charge grow for the second hour and for the third hour?"}},
            {"vi":"Bãi C","en":"Park C","loi":{"vi":"Con so phần tiền tăng từ 1 lên 2 giờ với phần tiền tăng từ 2 lên 3 giờ.","en":"Compare the growth from 1 to 2 hours with the growth from 2 to 3 hours."}},
            {"vi":"Bãi D","en":"Park D","loi":{"vi":"Con so phần tiền tăng từ 1 lên 2 giờ với phần tiền tăng từ 2 lên 3 giờ.","en":"Compare the growth from 1 to 2 hours with the growth from 2 to 3 hours."}}],
          {"vi":"Hàm số bậc nhất thì cứ thêm 1 giờ, tiền thay đổi một lượng như nhau. Chỉ bãi A tăng đều 5 nghìn: y = 5x + 5.","en":"For a linear function, each extra hour changes the charge by the same amount. Only park A grows by 5 thousand each time: y = 5x + 5."},
          {"loai":"bang","cot":[{"vi":"Bãi","en":"Park"},{"vi":"1 giờ","en":"1 hour"},{"vi":"2 giờ","en":"2 hours"},{"vi":"3 giờ","en":"3 hours"}],"hang":[[{"vi":"A","en":"A"},{"vi":"10","en":"10"},{"vi":"15","en":"15"},{"vi":"20","en":"20"}],[{"vi":"B","en":"B"},{"vi":"10","en":"10"},{"vi":"20","en":"20"},{"vi":"40","en":"40"}],[{"vi":"C","en":"C"},{"vi":"12","en":"12"},{"vi":"12","en":"12"},{"vi":"20","en":"20"}],[{"vi":"D","en":"D"},{"vi":"5","en":"5"},{"vi":"20","en":"20"},{"vi":"45","en":"45"}]],"alt":{"vi":"Bảng bốn cột, tiền gửi 1, 2, 3 giờ: bãi A 10, 15, 20; bãi B 10, 20, 40; bãi C 12, 12, 20; bãi D 5, 20, 45.","en":"Four-column table, charges for 1, 2, 3 hours: park A 10, 15, 20; park B 10, 20, 40; park C 12, 12, 20; park D 5, 20, 45."}}),
        q("m8-lf-form-tt2", "m8-linear-function", 3,
          {"vi":"Một bể đang có 100 lít nước và xả đều 6 lít mỗi phút, nên lượng nước còn lại sau x phút là y = 100 − 6x. Nam đọc hệ số a, b như sơ đồ dưới đây. Nam sai ở đâu?","en":"A tank holds 100 L and drains 6 L per minute, leaving y = 100 − 6x after x minutes. Nam read coefficients a and b below. Where is Nam wrong?"},
          {"vi":"Lẫn vai trò hệ số a và b theo thứ tự viết","en":"Swapped roles of a and b by reading left-to-right"},
          [{"vi":"Công thức có dấu trừ thì không phải hàm số bậc nhất","en":"A formula with a minus sign is not a linear function","loi":{"vi":"Hệ số a hoặc b đều có thể âm; hãy thử viết lại công thức theo dạng y = ax + b rồi so sánh.","en":"Either a or b can be negative; rewrite the formula in the form y = ax + b to compare."}},
            {"vi":"Hệ số a không bao giờ được nhận giá trị âm","en":"The coefficient a can never be negative","loi":{"vi":"Trong hàm số bậc nhất chỉ cần a khác 0; hãy xem số nào nhân với x khi viết y = ax + b.","en":"A linear function only requires a nonzero; check which number multiplies x in y = ax + b."}},
            {"vi":"Hệ số b luôn phải bằng 0 khi x = 0","en":"The coefficient b must always be 0 when x = 0","loi":{"vi":"Thử thay x = 0 vào y = 100 − 6x để xem giá trị ban đầu của y bằng bao nhiêu.","en":"Substitute x = 0 into y = 100 − 6x to see what the initial value of y equals."}}],
          {"vi":"Viết lại y = −6x + 100 theo dạng y = ax + b: số nhân với x là a = −6, số tự do là b = 100. Thử x = 0: y = 100 = b.","en":"Rewriting as y = −6x + 100 gives a = −6 (with x) and b = 100 (constant). Testing x = 0 gives y = 100 = b."},
          {"loai":"day","o":[{"vi":"y = 100 − 6x","en":"y = 100 − 6x"},{"vi":"Đọc số đầu là a = 100","en":"Read first number a = 100"},{"vi":"Đọc số sau là b = −6","en":"Read second number b = −6"}],"alt":{"vi":"Sơ đồ đọc hệ số: y = 100 − 6x → Đọc số đầu là a = 100 → Đọc số sau là b = −6","en":"Coefficient flow: y = 100 − 6x → Read first number a = 100 → Read second number b = −6"}}),
        q("m8-lf-graph-tt1", "m8-linear-function", 0,
          {"vi":"Máy bơm đổ nước vào bồn theo công thức y = 15x + 40 (y là số lít sau x phút). Bảng ghi toạ độ bốn điểm. Điểm nào không thuộc đồ thị hàm số này?","en":"A pump fills a tank according to y = 15x + 40 (y liters after x minutes). The table lists four points. Which point does not lie on its graph?"},
          {"vi":"Điểm C","en":"Point C"},
          [{"vi":"Điểm A","en":"Point A","loi":{"vi":"Thử thay hoành độ của điểm này vào 15x + 40 rồi so sánh kết quả với tung độ trong bảng.","en":"Substitute this point's x-value into 15x + 40 and compare with its y-value in the table."}},
            {"vi":"Điểm B","en":"Point B","loi":{"vi":"Thay hoành độ vào công thức cho đúng tung độ ghi trong bảng; hãy kiểm tra lần lượt các điểm còn lại.","en":"Plugging this x-value into the formula matches the table's y-value; test the remaining points."}},
            {"vi":"Điểm D","en":"Point D","loi":{"vi":"Hãy thay từng hoành độ x vào công thức y = 15x + 40 để tìm điểm có tung độ lệch khỏi kết quả tính.","en":"Plug each point's x into y = 15x + 40 to find the one whose y does not match."}}],
          {"vi":"Thay x vào y = 15x + 40: x = 0 ra 40 (A đúng), x = 2 ra 70 (B đúng), x = 4 ra 100 khác 105 (C sai), x = 6 ra 130 (D đúng).","en":"Testing y = 15x + 40: x = 0 gives 40, x = 2 gives 70, x = 4 gives 100 (not 105), x = 6 gives 130. Thus C is not on the graph."},
          {"loai":"bang","cot":[{"vi":"Điểm","en":"Point"},{"vi":"Toạ độ (x; y)","en":"Coords (x; y)"}],"hang":[[{"vi":"A","en":"A"},{"vi":"(0; 40)","en":"(0; 40)"}],[{"vi":"B","en":"B"},{"vi":"(2; 70)","en":"(2; 70)"}],[{"vi":"C","en":"C"},{"vi":"(4; 105)","en":"(4; 105)"}],[{"vi":"D","en":"D"},{"vi":"(6; 130)","en":"(6; 130)"}]],"alt":{"vi":"Bảng bốn điểm: A(0; 40), B(2; 70), C(4; 105), D(6; 130)","en":"Table of four points: A(0; 40), B(2; 70), C(4; 105), D(6; 130)"}}),
        q("m8-lf-graph-tt2", "m8-linear-function", 2,
          {"vi":"Quầy nước chanh bán x cốc thì lãi y = 3x − 12 (nghìn đồng). Hoà vốn là chỗ đồ thị cắt trục Ox. My tìm điểm đó như sơ đồ. My sai ở đâu?","en":"A lemonade stand that sells x cups makes a profit of y = 3x − 12 (thousand VND). It breaks even where the graph meets the Ox axis. My looks for that point as shown. Where is My wrong?"},
          {"vi":"Cho x = 0 thay vì y = 0 khi tìm giao với Ox","en":"Set x = 0 instead of y = 0 for the Ox intercept"},
          [{"vi":"Tính nhầm 3 · 0 − 12 thành −12 thay vì 12","en":"Computed 3 · 0 − 12 wrongly as −12 instead of 12","loi":{"vi":"3 · 0 − 12 đúng bằng −12. Con thử bán 0 cốc rồi bán 4 cốc: lần nào quầy hoà vốn?","en":"3 · 0 − 12 is indeed −12. Try selling 0 cups, then 4 cups: when does the stand break even?"}},
            {"vi":"Đường thẳng y = 3x − 12 không cắt trục hoành Ox","en":"The line y = 3x − 12 never crosses the Ox axis","loi":{"vi":"Đường này có đi lên nên sẽ gặp trục Ox. Con thử bán 0 cốc rồi bán 4 cốc: lần nào quầy hoà vốn?","en":"This line goes up, so it will meet Ox. Try selling 0 cups, then 4 cups: when does the stand break even?"}},
            {"vi":"Giao điểm với Ox phải có cả hai toạ độ bằng 0","en":"An Ox intercept must have both coordinates equal to 0","loi":{"vi":"Con chấm vài điểm trên trục Ox rồi đọc toạ độ của chúng. Có phải điểm nào cũng là (0; 0) không?","en":"Mark a few points on the Ox axis and read them. Are they all (0; 0)?"}}],
          {"vi":"Điểm trên trục Ox có y = 0. Giải 3x − 12 = 0 được x = 4: bán 4 cốc thì hoà vốn, điểm cần tìm là (4; 0). Điểm (0; −12) nằm trên trục Oy.","en":"A point on Ox has y = 0. Solving 3x − 12 = 0 gives x = 4: the stand breaks even at 4 cups, at the point (4; 0). The point (0; −12) lies on Oy."},
          {"loai":"day","o":[{"vi":"Cắt Ox nên cho x = 0","en":"Meets Ox so set x = 0"},{"vi":"y = 3·0 − 12 = −12","en":"y = 3·0 − 12 = −12"},{"vi":"Giao điểm là (0; −12)","en":"Intersection is (0; −12)"}],"alt":{"vi":"Sơ đồ tìm giao điểm Ox: Cắt Ox nên cho x = 0 → y = 3·0 − 12 = −12 → Giao điểm là (0; −12)","en":"Ox intercept flow: Meets Ox so set x = 0 → y = 3·0 − 12 = −12 → Intersection is (0; −12)"}}),
        q("m8-lf-apply-tt1", "m8-linear-function", 2,
          {"vi":"Máy bơm chảy đều 20 lít mỗi phút vào một bồn đang có sẵn nước, cho mức nước lúc đầu và sau 3 phút như biểu đồ. Công thức nào tính lượng nước y (lít) sau x phút?","en":"A pump adds 20 L per minute to a partially filled tank, with initial and 3-minute levels shown. Which formula gives the water volume y (L) after x minutes?"},
          {"vi":"y = 20x + 40","en":"y = 20x + 40"},
          [{"vi":"y = 40x + 20","en":"y = 40x + 20","loi":{"vi":"Cách này đổi chỗ giữa mức nước ban đầu và tốc độ bơm mỗi phút; thử thay x = 0 và x = 3 để kiểm tra.","en":"This swaps the starting volume and pump rate; test x = 0 and x = 3 against the chart."}},
            {"vi":"y = 60x + 40","en":"y = 60x + 40","loi":{"vi":"60 lít là lượng nước bơm thêm trong cả 3 phút, không phải 1 phút; thử thay x = 3 vào công thức này.","en":"60 L is added over 3 minutes, not 1 minute; test x = 3 in this formula."}},
            {"vi":"y = 100 − 20x","en":"y = 100 − 20x","loi":{"vi":"Nước đang được bơm thêm vào nên lượng nước tăng theo thời gian; thử thay x = 0 để so với biểu đồ.","en":"Water is being added so volume increases over time; test x = 0 against the chart."}}],
          {"vi":"Lúc đầu x = 0 có 40 lít nên b = 40; mỗi phút thêm 20 lít nên a = 20, cho y = 20x + 40. Thử x = 3: 20 · 3 + 40 = 100 lít.","en":"Starting at 40 L gives b = 40 and adding 20 L/min gives a = 20, so y = 20x + 40. Check at x = 3: 60 + 40 = 100 L."},
          {"loai":"cot","vach":20,"donVi":{"vi":"lít","en":"L"},"cot":[{"nhan":{"vi":"Lúc đầu","en":"Start"},"so":40},{"nhan":{"vi":"Sau 3 phút","en":"After 3 min"},"so":100}],"alt":{"vi":"Biểu đồ cột lượng nước trong bồn: Lúc đầu 40 lít, Sau 3 phút 100 lít","en":"Bar chart of tank water volume: Start 40 L, After 3 min 100 L"}}),
        q("m8-lf-apply-tt2", "m8-linear-function", 0,
          {"vi":"Gói dữ liệu di động có sẵn 12 GB đầu tháng; trung bình mỗi ngày dùng đều 0,5 GB. Sau x ngày (từ 0 đến 24), công thức nào tính dung lượng còn lại y (GB)?","en":"A mobile data plan starts with 12 GB and uses an average of 0.5 GB per day. After x days (0 to 24), which formula gives the remaining data y (GB)?"},
          {"vi":"y = 12 − 0,5x","en":"y = 12 − 0.5x"},
          [{"vi":"y = 12 + 0,5x","en":"y = 12 + 0.5x","loi":{"vi":"Dùng dữ liệu mỗi ngày thì dung lượng còn lại phải giảm dần; thử thay x = 4 để kiểm tra.","en":"Using data daily reduces the remaining balance; test x = 4 to check."}},
            {"vi":"y = 0,5x − 12","en":"y = 0.5x − 12","loi":{"vi":"Thử thay x = 0 vào công thức này xem dung lượng lúc đầu tháng có dương không.","en":"Substitute x = 0 into this formula to see if the starting data is positive."}},
            {"vi":"y = 12x − 0,5","en":"y = 12x − 0.5","loi":{"vi":"Cách này đổi chỗ giữa tổng dung lượng ban đầu và mức dùng mỗi ngày; thử thay x = 2 để đối chiếu.","en":"This swaps the starting amount and daily usage; test x = 2 against the problem."}}],
          {"vi":"Sau x ngày đã dùng 0,5x GB nên còn lại y = 12 − 0,5x (GB). Thử x = 4: 12 − 2 = 10 GB; x = 24: còn 0 GB.","en":"After x days, 0.5x GB is used, leaving y = 12 − 0.5x (GB). Check: x = 4 gives 10 GB and x = 24 gives 0 GB."}),
        q("m8-sl-calc-tt1", "m8-slope", 3,
          {"vi":"Bảng ghi độ cao y (m) của một đoạn đường dốc thẳng theo khoảng cách ngang x (m) từ chân dốc. Hệ số góc a của đoạn đường dốc này bằng bao nhiêu?","en":"The table records the height y (m) of a straight ramp at horizontal distance x (m) from its base. What is the slope a of this ramp?"},
          {"vi":"2/5","en":"2/5"},
          [{"vi":"5/2","en":"5/2","loi":{"vi":"Cách này lấy khoảng ngang chia cho độ cao tăng thêm; hãy nhớ lại tỉ số độ dốc tính theo chiều nào chia chiều nào.","en":"This divides horizontal run by vertical rise; review which change goes in the numerator of slope."}},
            {"vi":"2","en":"2","loi":{"vi":"2 m là độ cao tăng lên sau cả 5 m ngang, chưa phải cho mỗi 1 m ngang; hãy chia cho phần ngang tương ứng.","en":"2 m is the rise over 5 m of run, not per 1 m of run; divide by the matching horizontal change."}},
            {"vi":"3/5","en":"3/5","loi":{"vi":"Cách này lấy thẳng y chia x mà bỏ qua độ cao ban đầu lúc x = 0; hãy dùng hiệu giữa hai điểm trên bảng.","en":"This takes y divided by x directly while ignoring the initial height at x = 0; use differences between two rows."}}],
          {"vi":"Chọn hai điểm (0; 1) và (5; 3): a = (3 − 1) : (5 − 0) = 2/5. Thử với điểm (10; 5): (2/5) · 10 + 1 = 5.","en":"Using (0; 1) and (5; 3): a = (3 − 1) : (5 − 0) = 2/5. Check with (10; 5): (2/5) · 10 + 1 = 5."},
          {"loai":"bang","cot":[{"vi":"Ngang x (m)","en":"Run x (m)"},{"vi":"Cao y (m)","en":"Rise y (m)"}],"hang":[[{"vi":"0","en":"0"},{"vi":"1","en":"1"}],[{"vi":"5","en":"5"},{"vi":"3","en":"3"}],[{"vi":"10","en":"10"},{"vi":"5","en":"5"}]],"alt":{"vi":"Bảng độ cao đường dốc: x = 0 thì y = 1, x = 5 thì y = 3, x = 10 thì y = 5","en":"Ramp height table: x = 0 gives y = 1, x = 5 gives y = 3, x = 10 gives y = 5"}}),
        q("m8-sl-calc-tt2", "m8-slope", 1,
          {"vi":"Một mái hiên che mưa đi qua hai điểm A(0; 4) và B(6; 1) (đơn vị mét). Đức tính hệ số góc a của mái hiên theo sơ đồ dưới đây. Đức sai ở đâu?","en":"A sloped awning passes through A(0; 4) and B(6; 1) (in meters). Duc computed its slope a below. Where is Duc wrong?"},
          {"vi":"Lấy chênh lệch hoành độ chia cho chênh lệch tung độ","en":"Divided the horizontal change by the vertical change"},
          [{"vi":"Tính nhầm hiệu tung độ 1 − 4 thành −3","en":"Calculated the vertical difference 1 − 4 wrongly as −3","loi":{"vi":"1 − 4 đúng bằng −3. Con thử y = −2x + 4 với x = 6 xem có ra điểm B không.","en":"1 − 4 is indeed −3. Try y = −2x + 4 with x = 6: do you reach B?"}},
            {"vi":"Chia nhầm 6 cho −3 thành −2 thay vì +2","en":"Divided 6 by −3 wrongly as −2 instead of +2","loi":{"vi":"6 : (−3) đúng bằng −2. Con thử y = −2x + 4 với x = 6 xem có ra điểm B không.","en":"6 : (−3) is indeed −2. Try y = −2x + 4 with x = 6: do you reach B?"}},
            {"vi":"Hệ số góc của mái hiên không bao giờ nhận giá trị âm","en":"The slope of an awning can never be negative","loi":{"vi":"Từ A sang B mái hiên dốc xuống để thoát nước nên hệ số góc âm là hợp lí; hãy thử y = ax + 4 tại B(6; 1).","en":"The awning slopes down from A to B to shed rain so negative slope fits; test y = ax + 4 at B(6; 1)."}}],
          {"vi":"Hệ số góc bằng hiệu tung độ chia hiệu hoành độ: a = (−3) : 6 = −1/2. Thử với B(6; 1): (−1/2) · 6 + 4 = 1.","en":"Slope equals rise over run: a = (−3) : 6 = −1/2. Check at B(6; 1): (−1/2) · 6 + 4 = 1."},
          {"loai":"day","o":[{"vi":"Chênh cao: 1 − 4 = −3","en":"Rise: 1 − 4 = −3"},{"vi":"Chênh ngang: 6 − 0 = 6","en":"Run: 6 − 0 = 6"},{"vi":"a = 6 : (−3) = −2","en":"a = 6 : (−3) = −2"}],"alt":{"vi":"Sơ đồ tính hệ số góc: Chênh cao 1 − 4 = −3 → Chênh ngang 6 − 0 = 6 → a = 6 : (−3) = −2","en":"Slope flow: Rise 1 − 4 = −3 → Run 6 − 0 = 6 → a = 6 : (−3) = −2"}}),
        q("m8-sl-lines-tt1", "m8-slope", 1,
          {"vi":"Độ cao y (m) của tuyến cáp treo 1 sau x giây là y = 2x + 15. Trong bảng bốn tuyến cáp treo sau, tuyến nào có đồ thị song song với tuyến 1?","en":"Cable car Line 1 has height y = 2x + 15 (m) after x seconds. Among the four lines in the table, which one is parallel to Line 1?"},
          {"vi":"Tuyến C","en":"Line C"},
          [{"vi":"Tuyến A","en":"Line A","loi":{"vi":"Hai đường thẳng này có hệ số góc đối nhau và cắt nhau tại x = 0; hãy đối chiếu điều kiện song song.","en":"These lines have opposite slopes and meet at x = 0; check the condition for parallel lines."}},
            {"vi":"Tuyến B","en":"Line B","loi":{"vi":"Hai đường thẳng có cùng cả a lẫn b sẽ trùng nhau chứ không song song.","en":"Lines sharing both a and b coincide rather than being parallel."}},
            {"vi":"Tuyến D","en":"Line D","loi":{"vi":"Cùng tung độ gốc b chỉ cho thấy hai đường cắt nhau trên trục Oy; hãy so sánh hệ số góc a.","en":"Sharing b only means they intersect on the Oy axis; compare their slopes a instead."}}],
          {"vi":"Hai đường thẳng song song khi cùng hệ số góc a và khác tung độ gốc b. Tuyến C (y = 2x + 40) có a = 2 và b = 40 khác 15.","en":"Lines are parallel when they share slope a and have different b. Line C (y = 2x + 40) has a = 2 and b = 40 ≠ 15."},
          {"loai":"bang","cot":[{"vi":"Tuyến","en":"Line"},{"vi":"Công thức","en":"Equation"}],"hang":[[{"vi":"Tuyến A","en":"Line A"},{"vi":"y = −2x + 15","en":"y = −2x + 15"}],[{"vi":"Tuyến B","en":"Line B"},{"vi":"y = 2x + 15","en":"y = 2x + 15"}],[{"vi":"Tuyến C","en":"Line C"},{"vi":"y = 2x + 40","en":"y = 2x + 40"}],[{"vi":"Tuyến D","en":"Line D"},{"vi":"y = 3x + 15","en":"y = 3x + 15"}]],"alt":{"vi":"Bảng bốn tuyến cáp treo: Tuyến A y = −2x + 15, Tuyến B y = 2x + 15, Tuyến C y = 2x + 40, Tuyến D y = 3x + 15","en":"Table of four cable lines: Line A y = −2x + 15, Line B y = 2x + 15, Line C y = 2x + 40, Line D y = 3x + 15"}}),
        q("m8-sl-lines-tt2", "m8-slope", 3,
          {"vi":"Đường tay vịn cầu thang có phương trình y = 0,7x + 1, còn một đường trượt đi xuống có phương trình y = −0,5x + 3. Góc tạo bởi đường trượt với trục Ox là loại góc nào?","en":"A stair handrail follows y = 0.7x + 1, while a downward slide follows y = −0.5x + 3. What kind of angle does the slide make with the Ox axis?"},
          {"vi":"Góc tù vì hệ số góc −0,5 là số âm","en":"Obtuse angle because the slope −0.5 is negative"},
          [{"vi":"Góc nhọn vì tung độ gốc 3 là số dương","en":"Acute angle because the y-intercept 3 is positive","loi":{"vi":"Loại góc với trục Ox phụ thuộc dấu của hệ số góc a, không phụ thuộc tung độ gốc b.","en":"The angle type with Ox depends on the sign of slope a, not on the y-intercept b."}},
            {"vi":"Góc vuông vì đường trượt cắt cả hai trục toạ độ","en":"Right angle because the slide crosses both axes","loi":{"vi":"Mọi đường thẳng y = ax + b (a, b khác 0) đều cắt cả hai trục nhưng không vuông góc với Ox.","en":"Any line y = ax + b (a, b nonzero) crosses both axes without being perpendicular to Ox."}},
            {"vi":"Góc nhọn vì 0,5 là số nhỏ hơn 1","en":"Acute angle because 0.5 is smaller than 1","loi":{"vi":"Độ lớn 0,5 chỉ nói độ thoải của đường, còn dấu của hệ số góc mới quyết định đường đi lên hay đi xuống.","en":"The size 0.5 only tells how gentle it is; the sign of the slope decides whether it rises or falls."}}],
          {"vi":"Đường trượt y = −0,5x + 3 có hệ số góc a = −0,5 âm nên đường đi xuống, tạo với trục Ox một góc tù.","en":"The slide y = −0.5x + 3 has negative slope a = −0.5, so it goes downward and forms an obtuse angle with Ox."}),
        q("m8-sl-apply-tt1", "m8-slope", 0,
          {"vi":"Ở một vùng núi, nhiệt độ ở độ cao x (km) là khoảng y = 28 − 6x (°C). Đi lên thêm 500 m thì nhiệt độ thay đổi thế nào?","en":"In a mountain area the temperature at height x (km) is about y = 28 − 6x (°C). How does it change when you climb 500 m higher?"},
          {"vi":"Giảm khoảng 3 °C","en":"It drops by about 3 °C"},
          [{"vi":"Giảm khoảng 6 °C","en":"It drops by about 6 °C","loi":{"vi":"Con đọc lại đơn vị của x trong công thức rồi so với 500 m.","en":"Check the unit of x in the formula and compare it with 500 m."}},
            {"vi":"Giảm khoảng 25 °C","en":"It drops by about 25 °C","loi":{"vi":"Con tính nhiệt độ ở độ cao 0 km và 1 km rồi xem mỗi ki-lô-mét thay đổi bao nhiêu.","en":"Find the temperature at 0 km and at 1 km. How much does it change per kilometre?"}},
            {"vi":"Tăng khoảng 3 °C","en":"It rises by about 3 °C","loi":{"vi":"Con tính nhiệt độ ở độ cao 0 km và 1 km rồi so: càng lên cao càng nóng hay lạnh?","en":"Find the temperature at 0 km and at 1 km: does it get warmer or colder as you climb?"}}],
          {"vi":"Hệ số góc −6 nghĩa là lên thêm 1 km thì giảm 6 °C. 500 m = 0,5 km nên giảm 6 · 0,5 = 3 (°C).","en":"The slope −6 means it drops 6 °C for each extra km. 500 m = 0.5 km, so it drops 6 · 0.5 = 3 (°C)."}),
        q("m8-sl-apply-tt2", "m8-slope", 2,
          {"vi":"Lượng nước còn lại trong hai bể A và B đang xả theo thời gian t (phút) lần lượt là y = 200 − 8t và y = 150 − 12t (lít). Bể nào xả nước nhanh hơn?","en":"Remaining water in tanks A and B after t minutes is y = 200 − 8t and y = 150 − 12t (L). Which tank drains faster?"},
          {"vi":"Bể B, vì mỗi phút xả 12 lít nhiều hơn 8 lít","en":"Tank B, draining 12 L per minute versus 8 L"},
          [{"vi":"Bể A, vì ban đầu bể A chứa 200 lít nhiều hơn","en":"Tank A, because it starts with more water at 200 L","loi":{"vi":"200 lít chỉ là lượng nước ban đầu lúc t = 0; hãy tính xem sau 1 phút mỗi bể giảm đi bao nhiêu lít.","en":"200 L is only the starting amount at t = 0; compute how many liters each tank loses in 1 minute."}},
            {"vi":"Bể A, vì hệ số góc −8 lớn hơn −12","en":"Tank A, because the slope −8 is greater than −12","loi":{"vi":"Dấu trừ chỉ cho biết nước đang giảm; tốc độ xả nhanh hay chậm xem ở độ lớn lượng nước giảm mỗi phút.","en":"The minus only shows water is dropping; draining speed is given by the size of the drop per minute."}},
            {"vi":"Hai bể xả nhanh như nhau vì đều mang dấu trừ","en":"Both drain equally fast since both have minus signs","loi":{"vi":"Thử tính lượng nước mất đi sau 5 phút ở từng bể để so sánh tốc độ xả.","en":"Calculate how much water each tank loses in 5 minutes to compare their draining speeds."}}],
          {"vi":"Bể A có a = −8 nên mỗi phút xả 8 lít; bể B có a = −12 nên mỗi phút xả 12 lít. Vì 12 lớn hơn 8 nên bể B xả nhanh hơn.","en":"Tank A drains 8 L/min (a = −8) while Tank B drains 12 L/min (a = −12). Since 12 exceeds 8, Tank B drains faster."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8UngDung2Drills };
})(typeof window === 'undefined' ? globalThis : window);
