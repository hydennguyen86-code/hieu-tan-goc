/* Bộ luyện Toán 8 hai bước, phần 2: 18 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m8-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan8-hai-buoc.test.js.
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
    'gap': function (h) {
      var n = h.diem.length, top = Math.ceil(Math.max.apply(null, h.diem.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, pt = h.diem.map(function (c, i) { return [x0 + (i + 0.5) * w, y0 - c.so / h.vach * g]; });
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      s += '<polyline points="' + pt.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>';
      h.diem.forEach(function (c, i) { s += dot(pt[i][0], pt[i][1], 6, '#7dd3fc', ' data-part="point"') + sw(pt[i][0], y0 + 26, c.nhan); });
      return [y0 + 39, s];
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.toan8HaiBuoc2Drills = [
    {
      id: "toan8-hb-phuong-trinh", title: {"vi":"Toán 8 · Hai bước: phân thức và phương trình","en":"Maths 8 · Two steps: fractions and equations"}, goal: GOAL,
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
        q("m8-fo-addsub-tt3", "m8-fractions-alg-ops", 1,
          {"vi":"Với x khác −3, biết tổng A + 4/(x + 3) bằng (2x + 10)/(x + 3). Biểu thức A sau khi rút gọn là gì?","en":"For x ≠ −3, the sum A + 4/(x + 3) equals (2x + 10)/(x + 3). What is A in simplest form?"},
          {"vi":"2","en":"2"},
          [{"vi":"(2x + 14)/(x + 3)","en":"(2x + 14)/(x + 3)","loi":{"vi":"Thử thay x = 1 vào biểu thức này rồi cộng với 4/(1 + 3) xem tổng có bằng 3 không.","en":"Substitute x = 1 into this expression and add 4/(1 + 3) to see if the sum equals 3."}},
            {"vi":"6/(x + 3)","en":"6/(x + 3)","loi":{"vi":"Khi trừ hai tử cùng mẫu, cần giữ đủ hạng tử chứa x; thử thay x = 1 để kiểm tra lại tổng.","en":"When subtracting numerators, keep the x term; test x = 1 to check the sum."}},
            {"vi":"2x + 6","en":"2x + 6","loi":{"vi":"Hiệu hai phân thức cùng mẫu vẫn còn mẫu x + 3 trước khi rút gọn; thử thay x = 1 kiểm tra.","en":"Subtracting fractions keeps the denominator x + 3 before simplifying; check with x = 1."}}],
          {"vi":"Ta có A = (2x + 10)/(x + 3) − 4/(x + 3) = (2x + 6)/(x + 3) = 2(x + 3)/(x + 3) = 2.","en":"Subtracting gives A = (2x + 10 − 4)/(x + 3) = (2x + 6)/(x + 3) = 2(x + 3)/(x + 3) = 2."}),
        q("m8-fo-addsub-tt4", "m8-fractions-alg-ops", 3,
          {"vi":"Với x khác 0 và x khác −2, bảng ghi bốn kết quả của phép trừ 1/x − 1/(x + 2). Dòng nào đúng?","en":"For x ≠ 0 and x ≠ −2, the table lists four results for 1/x − 1/(x + 2). Which row is correct?"},
          {"vi":"Dòng 1","en":"Row 1"},
          [{"vi":"Dòng 2","en":"Row 2","loi":{"vi":"Thử thay x = 2 vào 1/x − 1/(x + 2) xem kết quả là số dương hay số âm.","en":"Substitute x = 2 into 1/x − 1/(x + 2) to check whether the result is positive or negative."}},
            {"vi":"Dòng 3","en":"Row 3","loi":{"vi":"Thử thay x = 2 vào biểu thức này rồi so sánh với 1/2 − 1/4 = 1/4.","en":"Plug x = 2 into this expression and compare with 1/2 − 1/4 = 1/4."}},
            {"vi":"Dòng 4","en":"Row 4","loi":{"vi":"Mẫu chung của x và x + 2 là tích hai mẫu chứ không phải tổng; thử thay x = 2 kiểm tra.","en":"The common denominator of x and x + 2 is their product, not their sum; test x = 2."}}],
          {"vi":"Quy đồng với mẫu chung x(x + 2) = x² + 2x: (x + 2 − x)/(x² + 2x) = 2/(x² + 2x), khớp với Dòng 1.","en":"With common denominator x(x + 2) = x² + 2x, the difference is (x + 2 − x)/(x² + 2x) = 2/(x² + 2x), matching Row 1."},
          {"loai":"bang","cot":[{"vi":"Dòng","en":"Row"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"Dòng 1","en":"Row 1"},"2/(x² + 2x)"],[{"vi":"Dòng 2","en":"Row 2"},"−2/(x² + 2x)"],[{"vi":"Dòng 3","en":"Row 3"},"(2x+2)/(x²+2x)"],[{"vi":"Dòng 4","en":"Row 4"},"2/(2x + 2)"]],"alt":{"vi":"Bảng bốn kết quả: Dòng 1 là 2/(x² + 2x), Dòng 2 là −2/(x² + 2x), Dòng 3 là (2x+2)/(x²+2x), Dòng 4 là 2/(2x + 2).","en":"Table of four results: Row 1 is 2/(x² + 2x), Row 2 is −2/(x² + 2x), Row 3 is (2x+2)/(x²+2x), Row 4 is 2/(2x + 2)."}}),
        q("m8-fo-muldiv-tt3", "m8-fractions-alg-ops", 0,
          {"vi":"Với x khác 3 và −1, biết A · (x − 3)/(x + 1) = (x² − 9)/(x + 1). Khi x = 7 thì A bằng bao nhiêu?","en":"For x ≠ 3 and x ≠ −1, A · (x − 3)/(x + 1) = (x² − 9)/(x + 1). What is A when x = 7?"},
          {"vi":"10","en":"10"},
          [{"vi":"4","en":"4","loi":{"vi":"Thử thay x = 7 vào đẳng thức với A bằng số này.","en":"Put x = 7 into the equality with A equal to this number."}},
            {"vi":"5","en":"5","loi":{"vi":"Số này là giá trị vế phải khi x = 7. Thử xem vế trái còn nhân với gì.","en":"This is the value of the right side at x = 7. What else is A multiplied by on the left?"}},
            {"vi":"2,5","en":"2.5","loi":{"vi":"Cách này nhân hai phân thức. Thử nghĩ biết tích và một thừa số thì tìm thừa số kia thế nào.","en":"This multiplies the two fractions. How do you find a factor from a product and the other factor?"}}],
          {"vi":"A = (x² − 9)/(x + 1) : (x − 3)/(x + 1) = (x² − 9)/(x − 3) = x + 3. Khi x = 7 thì A = 10.","en":"A = (x² − 9)/(x + 1) : (x − 3)/(x + 1) = (x² − 9)/(x − 3) = x + 3. When x = 7, A = 10."}),
        q("m8-fo-muldiv-tt4", "m8-fractions-alg-ops", 2,
          {"vi":"Linh nói: với mọi x khác 0, thương x/3 : x/5 luôn bằng cùng một số. Linh nói đúng hay sai?","en":"Linh says: for every x ≠ 0, the quotient x/3 : x/5 is always the same number. Is Linh right or wrong?"},
          {"vi":"Đúng, thương luôn bằng 5/3","en":"Right, the quotient is always 5/3"},
          [{"vi":"Sai, thương bằng x²/15 nên đổi theo x","en":"Wrong, the quotient is x²/15, so it changes with x","loi":{"vi":"Thử thay x = 15 vào hai phân thức rồi chia hai số thu được.","en":"Put x = 15 into both fractions and divide the two numbers."}},
            {"vi":"Đúng, thương luôn bằng 3/5","en":"Right, the quotient is always 3/5","loi":{"vi":"Thử thay x = 15 rồi xem số bị chia lớn hơn hay nhỏ hơn số chia.","en":"Put x = 15. Is the first number larger or smaller than the second?"}},
            {"vi":"Sai, điều đó chỉ đúng khi x dương","en":"Wrong, this is true only for positive x","loi":{"vi":"Thử thay x = −15 rồi so với khi x = 15.","en":"Put x = −15 and compare with x = 15."}}],
          {"vi":"x/3 : x/5 = x/3 · 5/x = 5/3, vì x khác 0 nên rút gọn được. Thử x = 15: 5 : 3; x = −15: −5 : (−3), đều bằng 5/3.","en":"x/3 : x/5 = x/3 · 5/x = 5/3, since x ≠ 0 can be cancelled. Check x = 15: 5 : 3; x = −15: −5 : (−3). Both equal 5/3."}),
        q("m8-fo-apply-tt3", "m8-fractions-alg-ops", 2,
          {"vi":"An đạp xe qua hai chặng như sơ đồ. Chặng 1 đi với vận tốc v (km/h, v dương), chặng 2 đi nhanh gấp đôi chặng 1. Biết cả chuyến đi mất đúng 2 giờ, vận tốc v ở chặng 1 là bao nhiêu?","en":"An cycles the two legs shown. On Leg 1 their speed is v (km/h, v positive), and on Leg 2 it is twice as fast. If the whole trip takes 2 hours, what is v?"},
          {"vi":"12 km/h","en":"12 km/h"},
          [{"vi":"15 km/h","en":"15 km/h","loi":{"vi":"15 km/h là vận tốc trung bình cả tuyến; thử tính thời gian hai chặng nếu chặng 1 đi 15 km/h và chặng 2 đi 30 km/h.","en":"15 km/h is the overall average speed; check the total time if Leg 1 is 15 km/h and Leg 2 is 30 km/h."}},
            {"vi":"24 km/h","en":"24 km/h","loi":{"vi":"24 km/h là vận tốc ở chặng 2; thử kiểm tra tổng thời gian nếu chặng 1 đi 24 km/h và chặng 2 đi 48 km/h.","en":"24 km/h is the Leg 2 speed; check the total time if Leg 1 is 24 km/h and Leg 2 is 48 km/h."}},
            {"vi":"5 km/h","en":"5 km/h","loi":{"vi":"Không cộng hai mẫu v và 2v thành 3v; thử tính 18/5 + 12/10 xem tổng thời gian có bằng 2 giờ không.","en":"Do not add denominators v and 2v; check whether 18/5 + 12/10 equals 2 hours."}}],
          {"vi":"Tổng thời gian là 18/v + 12/(2v) = 18/v + 6/v = 24/v (giờ). Từ 24/v = 2 suy ra v = 12 km/h.","en":"Total time is 18/v + 12/(2v) = 18/v + 6/v = 24/v hours. Setting 24/v = 2 gives v = 12 km/h."},
          {"loai":"duong","duong":[{"ten":{"vi":"Chuyến đạp xe","en":"Bike route"},"chang":[{"vi":"18 km","en":"18 km"},{"vi":"12 km","en":"12 km"}]}],"alt":{"vi":"Sơ đồ chuyến đạp xe gồm hai chặng nối tiếp: chặng 1 dài 18 km, chặng 2 dài 12 km.","en":"Route diagram showing two consecutive legs: Leg 1 is 18 km and Leg 2 is 12 km."}}),
        q("m8-fo-apply-tt4", "m8-fractions-alg-ops", 0,
          {"vi":"Một nhóm x bạn (x lớn hơn 2) chung tiền thuê sân hết 360 nghìn đồng. Khi 2 bạn bận không đi, Nam nói mỗi người còn lại phải đóng thêm đúng 180 nghìn đồng dù x bằng bao nhiêu. Nam nói đúng hay sai?","en":"A group of x players (x greater than 2) splits a 360 thousand dong pitch fee. When 2 drop out, Nam says each remaining player pays 180 thousand dong more regardless of x. Is Nam right or wrong?"},
          {"vi":"Sai, vì tiền đóng thêm là 720/(x(x − 2)) thay đổi theo x","en":"Wrong, because the extra cost is 720/(x(x − 2)), which depends on x"},
          [{"vi":"Đúng, vì lấy 360 nghìn đồng chia đều cho 2 bạn nghỉ bằng 180 nghìn đồng","en":"Right, because 360 thousand dong divided by 2 dropouts is 180 thousand dong","loi":{"vi":"Thử với x = 10 bạn: lúc đầu mỗi bạn đóng 36 nghìn, khi còn 8 bạn mỗi bạn đóng 45 nghìn, tăng thêm bao nhiêu?","en":"Try x = 10 players: 36 thousand each at first, then 45 thousand with 8 players; how much more is that?"}},
            {"vi":"Sai, vì tiền đóng thêm là 360/(x − 2) nghìn đồng, thay đổi theo x","en":"Wrong, because the extra cost is 360/(x − 2), which depends on x","loi":{"vi":"Thử với x = 10: tính tiền mỗi bạn đóng lúc đầu và lúc sau rồi so với biểu thức này.","en":"Try x = 10: find what each player pays before and after, then compare with this expression."}},
            {"vi":"Đúng, vì mỗi bạn nghỉ đều để lại một phần tiền cố định cho nhóm","en":"Right, because each absent player leaves a fixed fee for the rest","loi":{"vi":"Thử so sánh trường hợp x = 4 bạn và x = 10 bạn xem mỗi người còn lại phải đóng thêm có như nhau không.","en":"Compare x = 4 and x = 10 players to see whether each remaining player pays the same extra amount."}}],
          {"vi":"Mỗi bạn còn lại đóng thêm 360/(x − 2) − 360/x = 720/(x(x − 2)) nghìn đồng, giá trị này giảm khi x tăng (với x = 10 chỉ tăng 9 nghìn). Nam nói sai.","en":"Each remaining player pays 360/(x − 2) − 360/x = 720/(x(x − 2)) thousand dong more, which varies with x (only 9 thousand when x = 10), so Nam is wrong."}),
        q("m8-le-form-tt3", "m8-linear-eq", 3,
          {"vi":"Biết x = 4 là nghiệm của phương trình 2x + k = 5x − 7. Giá trị của số k bằng bao nhiêu?","en":"Given that x = 4 is the solution of 2x + k = 5x − 7, what is the value of k?"},
          {"vi":"k = 5","en":"k = 5"},
          [{"vi":"k = −5","en":"k = −5","loi":{"vi":"Thử thay x = 4 và k = −5 vào cả hai vế của phương trình xem vế trái có bằng 13 không.","en":"Substitute x = 4 and k = −5 into both sides to check whether the left side equals 13."}},
            {"vi":"k = 21","en":"k = 21","loi":{"vi":"Khi chuyển số 8 từ vế trái sang vế phải, cần đổi dấu thành trừ; thử thay k = 21 vào phương trình.","en":"When moving 8 to the right side, change its sign; test k = 21 in the equation."}},
            {"vi":"k = 19","en":"k = 19","loi":{"vi":"Thử tính lại vế phải 5 · 4 − 7 rồi kiểm tra xem 2 · 4 + 19 có bằng vế phải không.","en":"Recalculate 5 · 4 − 7 on the right side and check whether 2 · 4 + 19 matches it."}}],
          {"vi":"Thay x = 4 vào phương trình: 2 · 4 + k = 5 · 4 − 7, tức 8 + k = 13, suy ra k = 13 − 8 = 5.","en":"Substituting x = 4 gives 2 · 4 + k = 5 · 4 − 7, so 8 + k = 13 and k = 5."}),
        q("m8-le-form-tt4", "m8-linear-eq", 1,
          {"vi":"Trong bảng dưới đây, phương trình nào vừa là phương trình bậc nhất một ẩn vừa nhận x = −2 làm nghiệm?","en":"In the table below, which equation is a linear equation in one variable and has x = −2 as its solution?"},
          {"vi":"PT A","en":"Eq A"},
          [{"vi":"PT B","en":"Eq B","loi":{"vi":"x = −2 làm hai vế bằng nhau, nhưng kiểm tra số mũ cao nhất của ẩn x trong phương trình này.","en":"x = −2 satisfies both sides, but check the highest power of x in this equation."}},
            {"vi":"PT C","en":"Eq C","loi":{"vi":"Thử thay x = −2 vào 2x − 4 xem kết quả có bằng 0 hay bằng −8.","en":"Substitute x = −2 into 2x − 4 to check whether it gives 0 or −8."}},
            {"vi":"PT D","en":"Eq D","loi":{"vi":"Phương trình bậc nhất ax + b = 0 đòi hỏi hệ số a phải khác 0; kiểm tra hệ số của x ở đây.","en":"A linear equation ax + b = 0 requires a ≠ 0; check the coefficient of x here."}}],
          {"vi":"PT B có bậc hai và PT D có hệ số a = 0 nên không phải phương trình bậc nhất. PT C cho 2·(−2) − 4 = −8 khác 0. Chỉ PT A vừa bậc nhất vừa có 3·(−2) + 6 = 0.","en":"Eq B is degree 2 and Eq D has a = 0, so neither is linear. Eq C gives −8 ≠ 0 at x = −2. Only Eq A is linear and satisfies 3·(−2) + 6 = 0."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Phương trình","en":"Equation"}],"hang":[[{"vi":"PT A","en":"Eq A"},"3x + 6 = 0"],[{"vi":"PT B","en":"Eq B"},"x² − 4 = 0"],[{"vi":"PT C","en":"Eq C"},"2x − 4 = 0"],[{"vi":"PT D","en":"Eq D"},"0 · x + 2 = 2"]],"alt":{"vi":"Bảng bốn phương trình: PT A là 3x + 6 = 0, PT B là x² − 4 = 0, PT C là 2x − 4 = 0, PT D là 0 · x + 2 = 2.","en":"Table of four equations: Eq A is 3x + 6 = 0, Eq B is x² − 4 = 0, Eq C is 2x − 4 = 0, Eq D is 0 · x + 2 = 2."}}),
        q("m8-le-solve-tt3", "m8-linear-eq", 1,
          {"vi":"Biết phương trình (x + a)/3 − 1 = 2 có nghiệm x = 5. Giá trị của số a bằng bao nhiêu?","en":"The equation (x + a)/3 − 1 = 2 has solution x = 5. What is the value of a?"},
          {"vi":"a = 4","en":"a = 4"},
          [{"vi":"a = 2","en":"a = 2","loi":{"vi":"Khi khử mẫu 3 cần nhân mọi hạng tử với 3; thử thay x = 5 và a = 2 vào vế trái xem có bằng 2 không.","en":"When clearing denominator 3, multiply every term by 3; test x = 5 and a = 2 on the left side."}},
            {"vi":"a = −2","en":"a = −2","loi":{"vi":"Thử thay x = 5 và a = −2 vào (x + a)/3 − 1 xem vế trái bằng 0 hay bằng 2.","en":"Substitute x = 5 and a = −2 into (x + a)/3 − 1 to check whether you get 0 or 2."}},
            {"vi":"a = −4","en":"a = −4","loi":{"vi":"Thử thay x = 5 và a = −4 vào vế trái xem phân số (5 − 4)/3 − 1 có bằng 2 không.","en":"Plug x = 5 and a = −4 into the left side to see if (5 − 4)/3 − 1 equals 2."}}],
          {"vi":"Nhân hai vế với 3: x + a − 3 = 6, tức x + a = 9. Thay x = 5 được 5 + a = 9, suy ra a = 4.","en":"Multiplying both sides by 3 gives x + a − 3 = 6, so x + a = 9. With x = 5, a = 4."}),
        q("m8-le-solve-tt4", "m8-linear-eq", 3,
          {"vi":"Phương trình nào trong bảng có nghiệm là số nguyên và nghiệm đó lớn hơn 4?","en":"Which equation in the table has a solution that is a whole number and greater than 4?"},
          {"vi":"PT B","en":"Eq B"},
          [{"vi":"PT A","en":"Eq A","loi":{"vi":"Nghiệm này lớn hơn 4. Thử xem nó có phải số nguyên không.","en":"This solution is greater than 4. Is it a whole number?"}},
            {"vi":"PT C","en":"Eq C","loi":{"vi":"Nghiệm này là số nguyên. Thử so lại nó với 4.","en":"This solution is a whole number. Compare it with 4."}},
            {"vi":"PT D","en":"Eq D","loi":{"vi":"Nghiệm này là số nguyên. Thử hỏi “lớn hơn 4” có tính cả số 4 không.","en":"This solution is a whole number. Does “greater than 4” include 4 itself?"}}],
          {"vi":"PT A có x = 5,5; PT B có 3x = 15 nên x = 5; PT C có 4x = 12 nên x = 3; PT D có 6x = 24 nên x = 4. Chỉ PT B đạt cả hai.","en":"Eq A gives x = 5.5; Eq B gives 3x = 15, so x = 5; Eq C gives 4x = 12, so x = 3; Eq D gives 6x = 24, so x = 4. Only Eq B meets both."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Phương trình","en":"Equation"}],"hang":[[{"vi":"PT A","en":"Eq A"},{"vi":"2x + 1 = 12","en":"2x + 1 = 12"}],[{"vi":"PT B","en":"Eq B"},{"vi":"3x − 2 = 13","en":"3x − 2 = 13"}],[{"vi":"PT C","en":"Eq C"},{"vi":"4x − 3 = 9","en":"4x − 3 = 9"}],[{"vi":"PT D","en":"Eq D"},{"vi":"6x + 5 = 29","en":"6x + 5 = 29"}]],"alt":{"vi":"Bảng bốn phương trình. PT A: 2x + 1 = 12. PT B: 3x − 2 = 13. PT C: 4x − 3 = 9. PT D: 6x + 5 = 29.","en":"Table of four equations. Eq A: 2x + 1 = 12. Eq B: 3x − 2 = 13. Eq C: 4x − 3 = 9. Eq D: 6x + 5 = 29."}}),
        q("m8-le-apply-tt3", "m8-linear-eq", 0,
          {"vi":"Nam dùng một nửa số tiền tiết kiệm để mua sách, rồi mua thêm bút hết 20 nghìn đồng thì còn 45 nghìn đồng. Lúc đầu Nam có bao nhiêu tiền?","en":"Nam spends half of some savings on books, then 20 thousand dong on pens, and has 45 thousand dong left. How much did Nam have at first?"},
          {"vi":"130 nghìn đồng","en":"130 thousand dong"},
          [{"vi":"65 nghìn đồng","en":"65 thousand dong","loi":{"vi":"Thử lấy số này làm số tiền lúc đầu rồi tiêu lần lượt như đề.","en":"Start with this amount and spend it step by step as in the problem."}},
            {"vi":"110 nghìn đồng","en":"110 thousand dong","loi":{"vi":"Thử nghĩ: tiền bút trả trước hay sau khi chia đôi?","en":"Was the pen money spent before or after the halving?"}},
            {"vi":"50 nghìn đồng","en":"50 thousand dong","loi":{"vi":"Cách này lấy 45 trừ 20 rồi gấp đôi. Thử tiêu lại từ đầu xem còn mấy nghìn.","en":"This takes 20 from 45, then doubles. Spend it again from the start. How much is left?"}}],
          {"vi":"Gọi x (nghìn đồng) là số tiền lúc đầu: x/2 − 20 = 45, nên x/2 = 65 và x = 130.","en":"Let x (thousand dong) be the amount at first: x/2 − 20 = 45, so x/2 = 65 and x = 130."}),
        q("m8-le-apply-tt4", "m8-linear-eq", 2,
          {"vi":"An đang có 120 nghìn đồng và để dành thêm 15 nghìn mỗi tuần; Bình đang có 60 nghìn đồng và để dành thêm 25 nghìn mỗi tuần. Châu nói sau đúng 6 tuần, hai bạn sẽ có số tiền bằng nhau. Châu nói đúng hay sai?","en":"An has 120 thousand dong and saves 15 thousand weekly; Binh has 60 thousand dong and saves 25 thousand weekly. Chau says both will have equal money after 6 weeks. Is Chau right or wrong?"},
          {"vi":"Đúng, vì sau 6 tuần cả hai bạn đều có 210 nghìn đồng","en":"Right, because after 6 weeks both have 210 thousand dong"},
          [{"vi":"Sai, vì lúc đầu An nhiều tiền hơn nên luôn nhiều hơn Bình","en":"Wrong, because An starts with more money and always stays ahead","loi":{"vi":"Mỗi tuần Bình để dành nhiều hơn An 10 nghìn; thử tính tiền của từng bạn sau 6 tuần.","en":"Binh saves 10 thousand more per week than An; calculate each friend's total after 6 weeks."}},
            {"vi":"Sai, vì phải sau 12 tuần hai bạn mới có số tiền bằng nhau","en":"Wrong, because they only have equal money after 12 weeks","loi":{"vi":"Thử tính số tiền của An và Bình sau 12 tuần rồi so sánh xem hai số có bằng nhau không.","en":"Calculate both friends' totals after 12 weeks to see whether they are equal."}},
            {"vi":"Sai, vì phương trình 120 + 15x = 60 + 25x cho nghiệm x = 4,5","en":"Wrong, because 120 + 15x = 60 + 25x gives x = 4.5","loi":{"vi":"Thử chuyển 15x sang vế phải và 60 sang vế trái, rồi chia 60 cho hiệu hai mức tiết kiệm.","en":"Move 15x to the right and 60 to the left, then divide 60 by the difference in weekly savings."}}],
          {"vi":"Giải 120 + 15x = 60 + 25x được 10x = 60, nên x = 6 tuần. Khi đó cả hai bạn đều có 120 + 15 · 6 = 210 nghìn đồng. Châu nói đúng.","en":"Solving 120 + 15x = 60 + 25x gives 10x = 60, so x = 6 weeks, when both have 210 thousand dong. Chau is right."}),
        q("m8-wp-setup-tt3", "m8-word-problems", 2,
          {"vi":"Nga mua 14 quyển vở gồm loại dày giá 12 nghìn đồng và loại mỏng giá 8 nghìn đồng, hết 136 nghìn đồng. Nga lập phương trình 12x + 8(14 − x) = 136. Ẩn x biểu thị đại lượng nào?","en":"Nga buys 14 notebooks of two kinds: thick ones at 12 thousand dong and thin ones at 8 thousand dong, spending 136 thousand dong. Nga writes 12x + 8(14 − x) = 136. What does x represent?"},
          {"vi":"Số quyển vở loại dày","en":"The number of thick notebooks"},
          [{"vi":"Số quyển vở loại mỏng","en":"The number of thin notebooks","loi":{"vi":"Trong phương trình, ẩn x đang nhân với giá 12 nghìn đồng; giá đó thuộc về loại vở nào?","en":"In the equation, x is multiplied by 12 thousand dong; which notebook type costs that much?"}},
            {"vi":"Số tiền mua vở loại dày","en":"The total cost of thick notebooks","loi":{"vi":"Nếu x là số tiền thì biểu thức 14 − x có nghĩa là lấy 14 quyển trừ đi số tiền, có hợp lí không?","en":"If x were money, then 14 − x would subtract money from 14 notebooks. Does that make sense?"}},
            {"vi":"Tổng số quyển vở cả hai loại","en":"The total number of both notebooks","loi":{"vi":"Tổng số quyển vở đã biết sẵn là 14 quyển rồi nên không cần đặt làm ẩn x.","en":"The total number of notebooks is already given as 14, so it is not the unknown x."}}],
          {"vi":"Vì x nhân với đơn giá 12 nghìn đồng của vở dày và 14 − x nhân với 8 nghìn đồng của vở mỏng, nên x là số quyển vở loại dày (giải ra x = 6 quyển).","en":"Since x multiplies the 12 thousand dong price of thick notebooks and 14 − x multiplies 8, x is the number of thick notebooks (giving x = 6)."}),
        q("m8-wp-setup-tt4", "m8-word-problems", 0,
          {"vi":"Một thiết bị bay có vận tốc khi lặng gió là x (km/h, x lớn hơn 4) và gió thổi 4 km/h. Nó bay xuôi gió 2 giờ rồi bay ngược gió 3 giờ. Bảng ghi biểu thức quãng đường hai chặng của bốn bạn. Bạn nào ghi đúng cả hai chặng?","en":"A drone flies at x km/h in still air (x greater than 4) with a 4 km/h wind. It flies 2 hours with the wind and 3 hours against the wind. Which student wrote both distances correctly?"},
          {"vi":"An","en":"An"},
          [{"vi":"Bình","en":"Binh","loi":{"vi":"Thử thay x = 20 km/h: xuôi gió vận tốc là 24 km/h nên bay 2 giờ được 48 km, còn 2 · 20 + 4 bằng mấy?","en":"Test x = 20 km/h: with the wind speed is 24 km/h, so 2 hours covers 48 km; what does 2 · 20 + 4 give?"}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Bay xuôi gió thì gió đẩy đi nhanh hơn hay cản lại chậm hơn so với khi lặng gió?","en":"When flying with the wind, does the wind speed the drone up or slow it down?"}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Thử thay x = 20 vào biểu thức chặng ngược gió 3x + 12 xem kết quả có lớn hơn khi lặng gió không.","en":"Test x = 20 in 3x + 12 for flying against the wind to see if it is faster than in still air."}}],
          {"vi":"Vận tốc xuôi gió là x + 4 (km/h) nên đi 2 giờ được 2(x + 4) km. Vận tốc ngược gió là x − 4 (km/h) nên đi 3 giờ được 3(x − 4) km. Chỉ bạn An ghi đúng.","en":"Speed with the wind is x + 4 (distance 2(x + 4)) and against the wind is x − 4 (distance 3(x − 4)). Only An is right."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Xuôi gió","en":"With wind"},{"vi":"Ngược gió","en":"Against"}],"hang":[["An","2(x + 4)","3(x − 4)"],["Bình","2x + 4","3x − 4"],["Chi","2(x − 4)","3(x + 4)"],["Dũng","2x + 8","3x + 12"]],"alt":{"vi":"Bảng quãng đường xuôi gió và ngược gió: An 2(x + 4) và 3(x − 4); Bình 2x + 4 và 3x − 4; Chi 2(x − 4) và 3(x + 4); Dũng 2x + 8 và 3x + 12.","en":"Table of distances with and against wind: An 2(x + 4) and 3(x − 4); Binh 2x + 4 and 3x − 4; Chi 2(x − 4) and 3(x + 4); Dung 2x + 8 and 3x + 12."}}),
        q("m8-wp-solve-tt3", "m8-word-problems", 3,
          {"vi":"Hai vòi bơm vào một bể rỗng: vòi 1 chảy 12 lít/phút, vòi 2 chảy 18 lít/phút. Người ta mở riêng vòi 1 trong 5 phút đầu, sau đó mở thêm vòi 2 cho tới khi bể có 300 lít. Hai vòi cùng chảy trong bao lâu?","en":"Two taps fill an empty tank: Tap 1 flows at 12 litres/min and Tap 2 at 18 litres/min. Tap 1 runs alone for 5 minutes, then both run together until the tank holds 300 litres. How long do both run together?"},
          {"vi":"8 phút","en":"8 minutes"},
          [{"vi":"10 phút","en":"10 minutes","loi":{"vi":"Cách này chia 300 cho 30 mà quên trừ lượng nước vòi 1 đã chảy trong 5 phút đầu.","en":"This divides 300 by 30 without subtracting the water Tap 1 already added in the first 5 minutes."}},
            {"vi":"13 phút","en":"13 minutes","loi":{"vi":"13 phút là tổng thời gian từ lúc bắt đầu bơm; đề bài chỉ hỏi thời gian hai vòi cùng chảy.","en":"13 minutes is the total time from the start; the question asks only how long both taps run together."}},
            {"vi":"12 phút","en":"12 minutes","loi":{"vi":"Thử tính tổng lượng nước sau 5 phút vòi 1 và 12 phút cả hai vòi xem có vượt 300 lít không.","en":"Calculate total water after 5 minutes of Tap 1 and 12 minutes of both taps to check against 300 litres."}}],
          {"vi":"Gọi x (phút) là thời gian hai vòi cùng chảy: 12 · 5 + (12 + 18)x = 300, tức 60 + 30x = 300, suy ra 30x = 240 và x = 8 phút.","en":"Let x be the minutes both run together: 12 · 5 + 30x = 300 gives 30x = 240, so x = 8 minutes."}),
        q("m8-wp-solve-tt4", "m8-word-problems", 1,
          {"vi":"Ba số chẵn liên tiếp có tổng là 48. Gọi x là số nhỏ nhất, Tùng tìm x theo ba bước như hình nhưng ra sai. Tùng sai ở bước nào?","en":"Three consecutive even numbers add up to 48. Letting x be the smallest, Tung finds x in the three steps shown but gets a wrong answer. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử viết ba số chẵn liên tiếp bắt đầu từ 10 rồi so với cách viết này.","en":"Write three consecutive even numbers starting from 10 and compare with this step."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử thay x = 10 vào vế trái của hai ô đầu xem có bằng nhau không.","en":"Put x = 10 into the left sides of the first two boxes. Are they equal?"}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử cộng ba số chẵn liên tiếp bắt đầu từ số Tùng tìm được.","en":"Add three consecutive even numbers starting from the number Tung found."}}],
          {"vi":"Từ 3x + 6 = 48, chuyển 6 sang vế phải phải đổi dấu: 3x = 48 − 6 = 42 nên x = 14. Thử lại: 14 + 16 + 18 = 48.","en":"From 3x + 6 = 48, moving 6 to the right changes its sign: 3x = 48 − 6 = 42, so x = 14. Check: 14 + 16 + 18 = 48."},
          {"loai":"day","o":[{"vi":"x+(x+2)+(x+4) = 48","en":"x+(x+2)+(x+4) = 48"},{"vi":"3x + 6 = 48","en":"3x + 6 = 48"},{"vi":"3x = 54 nên x = 18","en":"3x = 54 so x = 18"}],"alt":{"vi":"Ba bước: x cộng x + 2 cộng x + 4 bằng 48; 3x + 6 = 48; 3x = 54 nên x = 18.","en":"Three steps: x plus x + 2 plus x + 4 equals 48; 3x + 6 = 48; 3x = 54 so x = 18."}}),
        q("m8-wp-check-tt3", "m8-word-problems", 1,
          {"vi":"Một chiếc ba lô được giảm giá 25% nên khách chỉ phải trả 270 nghìn đồng. Gọi x (nghìn đồng, x dương) là giá gốc, giải phương trình 0,75x = 270 được x = 360. Chiếc ba lô được giảm bao nhiêu tiền?","en":"A backpack is discounted by 25%, so a buyer pays 270 thousand dong. Letting x be the original price, solving 0.75x = 270 gives x = 360. How much money was discounted?"},
          {"vi":"90 nghìn đồng","en":"90 thousand dong"},
          [{"vi":"360 nghìn đồng","en":"360 thousand dong","loi":{"vi":"360 nghìn đồng là giá gốc ban đầu x; đề bài hỏi số tiền được giảm bớt.","en":"360 thousand dong is the original price x; the question asks for the discount amount."}},
            {"vi":"67,5 nghìn đồng","en":"67.5 thousand dong","loi":{"vi":"Mức giảm 25% tính trên giá gốc 360 nghìn đồng, không tính trên số tiền 270 nghìn sau khi đã giảm.","en":"The 25% discount applies to the original 360 thousand dong, not to the discounted 270 thousand dong."}},
            {"vi":"180 nghìn đồng","en":"180 thousand dong","loi":{"vi":"Thử lấy giá gốc 360 nghìn trừ đi 180 nghìn xem số tiền khách trả có bằng 270 nghìn đồng không.","en":"Subtract 180 thousand from the original 360 thousand to see whether the buyer pays 270 thousand dong."}}],
          {"vi":"Giá gốc là 360 nghìn đồng, giá sau giảm là 270 nghìn đồng, nên số tiền được giảm là 360 − 270 = 90 nghìn đồng.","en":"With original price 360 thousand dong and sale price 270 thousand dong, the discount is 360 − 270 = 90 thousand dong."}),
        q("m8-wp-check-tt4", "m8-word-problems", 3,
          {"vi":"Câu lạc bộ muốn chia 50 học sinh vào hai đội sao cho đội A hơn đội B đúng 7 bạn. Gọi x là số bạn đội B, Hà giải x + (x + 7) = 50 được x = 21,5 rồi nói làm tròn thành 22 và 28 bạn là được. Hà nói đúng hay sai?","en":"A club wants to split 50 pupils into two teams so Team A has 7 more than Team B. Solving x + (x + 7) = 50 gives x = 21.5, and Ha says rounding to 22 and 28 works. Is Ha right or wrong?"},
          {"vi":"Sai, vì x phải nguyên dương nên không có cách chia thoả mãn","en":"Wrong, because x must be a positive integer, so no split works"},
          [{"vi":"Đúng, vì 22 + 28 vẫn đủ 50 học sinh của câu lạc bộ","en":"Right, because 22 + 28 still totals all 50 pupils","loi":{"vi":"Thử tính hiệu 28 − 22 xem đội A có hơn đội B đúng 7 bạn như đề yêu cầu không.","en":"Calculate 28 − 22 to check whether Team A has exactly 7 more pupils than Team B."}},
            {"vi":"Sai, vì phải làm tròn xuống thành 21 bạn và 29 bạn mới đúng","en":"Wrong, because you should round down to 21 and 29 pupils","loi":{"vi":"Thử tính hiệu 29 − 21 xem đội A có hơn đội B đúng 7 bạn không.","en":"Calculate 29 − 21 to check whether Team A has exactly 7 more pupils than Team B."}},
            {"vi":"Sai, vì Hà giải nhầm phương trình nên mới ra số thập phân","en":"Wrong, because Ha solved the equation wrongly to get a decimal","loi":{"vi":"Thử thay x = 21,5 vào vế trái x + (x + 7) xem có bằng đúng 50 không.","en":"Substitute x = 21.5 into x + (x + 7) to see whether it equals 50."}}],
          {"vi":"Hà giải phương trình đúng ra x = 21,5, nhưng số học sinh phải là số nguyên dương nên nghiệm bị loại. Bài toán không có cách chia thoả mãn; Hà nói sai.","en":"Ha solved the equation properly to x = 21.5, but pupil counts must be positive integers, so the solution is rejected and no split exists. Ha is wrong."})
      ]
    },
    {
      id: "toan8-hb-ham-so", title: {"vi":"Toán 8 · Hai bước: hàm số và hệ số góc","en":"Maths 8 · Two steps: functions and slope"}, goal: GOAL,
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
        q("m8-fg-func-tt3", "m8-functions-graphs", 0,
          {"vi":"Cho hàm số f(x) = 3x² − c. Biết f(−2) = 7, giá trị của số c bằng bao nhiêu?","en":"For the function f(x) = 3x² − c, given f(−2) = 7, what is the value of c?"},
          {"vi":"c = 5","en":"c = 5"},
          [{"vi":"c = −19","en":"c = −19","loi":{"vi":"Khi thay x = −2 vào x², cần bình phương cả dấu trừ: (−2)² bằng dương 4 hay âm 4?","en":"When substituting x = −2 into x², square the minus sign too: is (−2)² equal to 4 or −4?"}},
            {"vi":"c = −5","en":"c = −5","loi":{"vi":"Thử thay x = −2 và c = −5 vào 3x² − c xem kết quả bằng 7 hay bằng 17.","en":"Substitute x = −2 and c = −5 into 3x² − c to see whether you get 7 or 17."}},
            {"vi":"c = 19","en":"c = 19","loi":{"vi":"Thử thay x = −2 và c = 19 vào 3x² − c rồi so sánh với giá trị 7 của đề bài.","en":"Plug x = −2 and c = 19 into 3x² − c and compare with the given value 7."}}],
          {"vi":"Thay x = −2 vào công thức: f(−2) = 3 · (−2)² − c = 12 − c. Từ 12 − c = 7 suy ra c = 5.","en":"Substituting x = −2 gives f(−2) = 3 · (−2)² − c = 12 − c. Setting 12 − c = 7 gives c = 5."}),
        q("m8-fg-func-tt4", "m8-functions-graphs", 2,
          {"vi":"Mỗi bảng dưới đây ghi ba cặp giá trị (x; y). Bảng nào vừa cho y là hàm số của x vừa có f(2) = 6?","en":"Each row in the table lists three (x; y) pairs. Which one defines y as a function of x and has f(2) = 6?"},
          {"vi":"Bảng A","en":"Table A"},
          [{"vi":"Bảng B","en":"Table B","loi":{"vi":"Kiểm tra xem giá trị x = 2 ở bảng này ứng với một hay hai giá trị y khác nhau.","en":"Check whether x = 2 in this table corresponds to one or two different y values."}},
            {"vi":"Bảng C","en":"Table C","loi":{"vi":"Bảng này là một hàm số, nhưng hãy đọc lại giá trị y ứng với x = 2 xem có bằng 6 không.","en":"This is a function, but recheck the y value paired with x = 2 to see if it equals 6."}},
            {"vi":"Bảng D","en":"Table D","loi":{"vi":"Trong cặp (x; y) số viết trước là x, số viết sau là y; cặp (6; 2) cho f(6) = 2 hay f(2) = 6?","en":"In (x; y), x comes first and y second; does (6; 2) mean f(6) = 2 or f(2) = 6?"}}],
          {"vi":"Bảng B có x = 2 ứng với hai giá trị y (6 và 4) nên không phải hàm số. Bảng C có f(2) = 5, Bảng D có f(6) = 2. Chỉ Bảng A có mỗi x ứng đúng một y và f(2) = 6.","en":"Table B maps x = 2 to two y values, so it is not a function. Tab C has f(2) = 5 and Tab D has f(6) = 2. Only Tab A is a function with f(2) = 6."},
          {"loai":"bang","cot":[{"vi":"Bảng","en":"Table"},{"vi":"Cặp 1","en":"Pair 1"},{"vi":"Cặp 2","en":"Pair 2"},{"vi":"Cặp 3","en":"Pair 3"}],"hang":[[{"vi":"Bảng A","en":"Table A"},"(1; 3)","(2; 6)","(3; 6)"],[{"vi":"Bảng B","en":"Table B"},"(2; 6)","(2; 4)","(3; 8)"],[{"vi":"Bảng C","en":"Table C"},"(1; 6)","(2; 5)","(3; 6)"],[{"vi":"Bảng D","en":"Table D"},"(6; 2)","(4; 1)","(8; 3)"]],"alt":{"vi":"Bảng bốn bộ cặp (x; y): Bảng A (1; 3), (2; 6), (3; 6); Bảng B (2; 6), (2; 4), (3; 8); Bảng C (1; 6), (2; 5), (3; 6); Bảng D (6; 2), (4; 1), (8; 3).","en":"Table of four sets of (x; y) pairs: Tab A (1; 3), (2; 6), (3; 6); Tab B (2; 6), (2; 4), (3; 8); Tab C (1; 6), (2; 5), (3; 6); Tab D (6; 2), (4; 1), (8; 3)."}}),
        q("m8-fg-coords-tt3", "m8-functions-graphs", 2,
          {"vi":"Trên bản đồ lưới toạ độ, robot xuất phát từ điểm A, đi sang phải 4 ô rồi đi xuống dưới 3 ô thì dừng tại B(1; −2). Toạ độ điểm xuất phát A là gì?","en":"On a coordinate grid map, a robot starts at A, moves 4 units right and 3 units down to reach B(1; −2). What are the coordinates of A?"},
          {"vi":"(−3; 1)","en":"(−3; 1)"},
          [{"vi":"(5; −5)","en":"(5; −5)","loi":{"vi":"Thử cho robot đi từ (5; −5) sang phải 4 ô rồi xuống 3 ô xem điểm đến có phải (1; −2) không.","en":"Start the robot at (5; −5), move 4 right and 3 down, and see if it lands on (1; −2)."}},
            {"vi":"(1; −3)","en":"(1; −3)","loi":{"vi":"Kiểm tra thứ tự viết toạ độ (hoành độ; tung độ) rồi thử đi 4 ô sang phải, 3 ô xuống dưới từ (1; −3).","en":"Check the coordinate order (x; y), then move 4 right and 3 down from (1; −3)."}},
            {"vi":"(−3; −5)","en":"(−3; −5)","loi":{"vi":"Từ tung độ −5 đi xuống dưới thêm 3 ô sẽ tới tung độ −8, chưa khớp với −2 của điểm B.","en":"Moving 3 units down from y = −5 reaches −8 rather than −2."}}],
          {"vi":"Đi ngược lại từ B(1; −2): sang trái 4 ô được hoành độ 1 − 4 = −3, đi lên 3 ô được tung độ −2 + 3 = 1. Vậy A(−3; 1).","en":"Working backwards from B(1; −2): 4 units left gives x = 1 − 4 = −3, and 3 units up gives y = −2 + 3 = 1, so A(−3; 1)."}),
        q("m8-fg-coords-tt4", "m8-functions-graphs", 0,
          {"vi":"Điểm nào trong bảng có hoành độ dương và cách trục Ox đúng 3 đơn vị?","en":"Which point in the table has a positive x-coordinate and lies exactly 3 units from the Ox axis?"},
          {"vi":"Điểm P","en":"Point P"},
          [{"vi":"Điểm M","en":"Point M","loi":{"vi":"Điểm này cách Ox đúng 3 đơn vị. Thử xem nó nằm bên nào của trục Oy.","en":"This point is 3 units from Ox. On which side of Oy does it lie?"}},
            {"vi":"Điểm N","en":"Point N","loi":{"vi":"Thử vẽ điểm này ra giấy rồi đếm số ô theo chiều dọc tới trục Ox.","en":"Sketch this point and count the squares straight up or down to Ox."}},
            {"vi":"Điểm Q","en":"Point Q","loi":{"vi":"Điểm này cách Ox đúng 3 đơn vị. Thử hỏi số 0 có phải số dương không.","en":"This point is 3 units from Ox. Is 0 a positive number?"}}],
          {"vi":"Khoảng cách tới trục Ox đọc từ tung độ: M, P, Q có tung độ 3 hoặc −3. Trong ba điểm đó chỉ P(4; −3) có hoành độ dương.","en":"The distance to Ox comes from the y-coordinate: M, P and Q have y equal to 3 or −3. Of these, only P(4; −3) has a positive x-coordinate."},
          {"loai":"bang","cot":[{"vi":"Điểm","en":"Point"},{"vi":"Toạ độ","en":"Coordinates"}],"hang":[[{"vi":"M","en":"M"},{"vi":"(−4; 3)","en":"(−4; 3)"}],[{"vi":"N","en":"N"},{"vi":"(3; −5)","en":"(3; −5)"}],[{"vi":"P","en":"P"},{"vi":"(4; −3)","en":"(4; −3)"}],[{"vi":"Q","en":"Q"},{"vi":"(0; −3)","en":"(0; −3)"}]],"alt":{"vi":"Bảng toạ độ bốn điểm: M(−4; 3), N(3; −5), P(4; −3), Q(0; −3).","en":"Table of four points: M(−4; 3), N(3; −5), P(4; −3), Q(0; −3)."}}),
        q("m8-fg-apply-tt3", "m8-functions-graphs", 3,
          {"vi":"Biểu đồ ghi phần trăm pin của máy tính bảng theo giờ khi xem phim liên tục. Nếu pin tiếp tục tụt đều với cùng tốc độ đó, máy sẽ cạn pin (0%) vào lúc mấy giờ?","en":"The line graph shows a tablet's battery percentage each hour while streaming films. If the battery keeps draining at the same steady rate, at what time will it reach 0%?"},
          {"vi":"14 giờ","en":"14:00"},
          [{"vi":"13 giờ","en":"13:00","loi":{"vi":"Thử lấy mức pin lúc 12 giờ trừ đi lượng pin tụt sau 1 giờ xem lúc 13 giờ đã về 0% chưa.","en":"Subtract one hour of drain from the 12:00 battery level to check if it reaches 0% at 13:00."}},
            {"vi":"15 giờ","en":"15:00","loi":{"vi":"Thử đọc hai điểm liền nhau để biết mỗi giờ pin tụt bao nhiêu.","en":"Read two neighbouring points to see how much the battery drops each hour."}},
            {"vi":"16 giờ","en":"16:00","loi":{"vi":"Từ 8 giờ đến 12 giờ pin giảm 60% trong 4 giờ; vậy để giảm nốt 30% chỉ cần thêm mấy giờ?","en":"From 8:00 to 12:00 it dropped 60% in 4 hours; how many more hours to drop the last 30%?"}}],
          {"vi":"Mỗi giờ pin tụt đều 90 − 75 = 15%. Lúc 12 giờ còn 30%, cần thêm 30 : 15 = 2 giờ nữa, tức đến 12 + 2 = 14 giờ máy sẽ cạn pin.","en":"The battery drops by 15% each hour. From 30% at 12:00, it takes 30 : 15 = 2 more hours, reaching 0% at 14:00."},
          {"loai":"gap","donVi":{"vi":"%","en":"%"},"vach":10,"diem":[{"so":90,"nhan":{"vi":"8h","en":"8:00"}},{"so":75,"nhan":{"vi":"9h","en":"9:00"}},{"so":60,"nhan":{"vi":"10h","en":"10:00"}},{"so":45,"nhan":{"vi":"11h","en":"11:00"}},{"so":30,"nhan":{"vi":"12h","en":"12:00"}}],"alt":{"vi":"Biểu đồ đoạn thẳng mức pin theo giờ: 8h là 90%, 9h là 75%, 10h là 60%, 11h là 45%, 12h là 30%.","en":"Line graph of battery level: 8:00 is 90%, 9:00 is 75%, 10:00 is 60%, 11:00 is 45%, 12:00 is 30%."}}),
        q("m8-fg-apply-tt4", "m8-functions-graphs", 1,
          {"vi":"Để tìm giao điểm I của hai đường thẳng y = 3x − 2 và y = x + 4, Lan giải 3x − 2 = x + 4 được x = 3 rồi kết luận I(3; 7). Lan làm đúng hay sai?","en":"To find the intersection I of y = 3x − 2 and y = x + 4, Lan solves 3x − 2 = x + 4 to get x = 3 and concludes I(3; 7). Is Lan right or wrong?"},
          {"vi":"Đúng, vì khi x = 3 cả hai công thức đều cho y = 7","en":"Right, because at x = 3 both equations give y = 7"},
          [{"vi":"Sai, vì giải 3x − 2 = x + 4 phải ra x = 1","en":"Wrong, because 3x − 2 = x + 4 gives x = 1","loi":{"vi":"Thử thay x = 1 vào cả hai vế của 3x − 2 = x + 4 xem hai vế có bằng nhau không.","en":"Substitute x = 1 into both sides of 3x − 2 = x + 4 to see if they match."}},
            {"vi":"Sai, vì toạ độ giao điểm phải viết ngược lại là I(7; 3)","en":"Wrong, because the intersection must be written as I(7; 3)","loi":{"vi":"Trong cặp toạ độ (x; y), số viết trước là hoành độ x hay tung độ y?","en":"In a coordinate pair (x; y), does x or y come first?"}},
            {"vi":"Sai, vì không được cho hai vế phải của hai hàm số bằng nhau","en":"Wrong, because you cannot set the two right-hand sides equal","loi":{"vi":"Giao điểm nằm trên cả hai đường nên cùng hoành độ x phải cho cùng tung độ y ở cả hai công thức.","en":"An intersection lies on both lines, so the same x must produce the same y in both formulas."}}],
          {"vi":"Giải 3x − 2 = x + 4 được 2x = 6, tức x = 3. Thay x = 3 vào cả hai đường đều được y = 7, nên I(3; 7) là giao điểm. Lan làm đúng.","en":"Solving 3x − 2 = x + 4 gives x = 3, and both formulas yield y = 7 at x = 3, so I(3; 7) is the intersection. Lan is right."}),
        q("m8-lf-form-tt3", "m8-linear-function", 1,
          {"vi":"Hàm số bậc nhất y = ax − 6 nhận giá trị y = 9 khi x = 3. Hệ số a bằng bao nhiêu?","en":"The linear function y = ax − 6 gives y = 9 when x = 3. What is the coefficient a?"},
          {"vi":"a = 5","en":"a = 5"},
          [{"vi":"a = 1","en":"a = 1","loi":{"vi":"Thử thay a = 1 và x = 3 vào ax − 6 xem giá trị y bằng 9 hay bằng −3.","en":"Substitute a = 1 and x = 3 into ax − 6 to see whether y equals 9 or −3."}},
            {"vi":"a = 15","en":"a = 15","loi":{"vi":"15 mới là giá trị của tích 3a; thử thay a = 15 và x = 3 vào ax − 6 để kiểm tra.","en":"15 is the value of 3a rather than a; test a = 15 and x = 3 in ax − 6."}},
            {"vi":"a = −5","en":"a = −5","loi":{"vi":"Thử thay a = −5 và x = 3 vào ax − 6 xem kết quả là số dương hay số âm.","en":"Plug a = −5 and x = 3 into ax − 6 to check whether the result is positive or negative."}}],
          {"vi":"Thay x = 3 và y = 9 vào công thức: 3a − 6 = 9, suy ra 3a = 15 và a = 5.","en":"Substituting x = 3 and y = 9 gives 3a − 6 = 9, so 3a = 15 and a = 5."}),
        q("m8-lf-form-tt4", "m8-linear-function", 3,
          {"vi":"Trong bảng dưới đây, công thức nào là hàm số bậc nhất có hệ số a âm và hệ số b bằng 4?","en":"In the table below, which formula is a linear function with a negative coefficient a and b = 4?"},
          {"vi":"Hàm 1","en":"Func 1"},
          [{"vi":"Hàm 2","en":"Func 2","loi":{"vi":"Kiểm tra dấu của số đứng trước biến x trong công thức này là dương hay âm.","en":"Check whether the number multiplying x in this formula is positive or negative."}},
            {"vi":"Hàm 3","en":"Func 3","loi":{"vi":"Hệ số b là số hạng tự do đứng một mình, không phải số nhân với x; kiểm tra giá trị y khi x = 0.","en":"The coefficient b is the constant term, not the multiplier of x; check y when x = 0."}},
            {"vi":"Hàm 4","en":"Func 4","loi":{"vi":"Công thức này chứa x² nên kiểm tra lại xem có đúng dạng bậc nhất y = ax + b không.","en":"This formula contains x², so check whether it fits the linear form y = ax + b."}}],
          {"vi":"Viết lại Hàm 1 thành y = −2x + 4, có a = −2 (âm) và b = 4. Hàm 2 có a dương, Hàm 3 có b = 2, Hàm 4 có x² nên không phải bậc nhất.","en":"Func 1 rewrites as y = −2x + 4, with a = −2 (negative) and b = 4. Func 2 has positive a, Func 3 has b = 2, and Func 4 is quadratic."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Công thức","en":"Formula"}],"hang":[[{"vi":"Hàm 1","en":"Func 1"},"y = 4 − 2x"],[{"vi":"Hàm 2","en":"Func 2"},"y = 2x + 4"],[{"vi":"Hàm 3","en":"Func 3"},"y = −4x + 2"],[{"vi":"Hàm 4","en":"Func 4"},"y = 4 − x²"]],"alt":{"vi":"Bảng bốn công thức: Hàm 1 là y = 4 − 2x, Hàm 2 là y = 2x + 4, Hàm 3 là y = −4x + 2, Hàm 4 là y = 4 − x².","en":"Table of four formulas: Func 1 is y = 4 − 2x, Func 2 is y = 2x + 4, Func 3 is y = −4x + 2, Func 4 is y = 4 − x²."}}),
        q("m8-lf-graph-tt3", "m8-linear-function", 0,
          {"vi":"Đồ thị của một hàm số bậc nhất đi qua hai điểm (0; 2) và (2; 8). Điểm nào dưới đây cũng thuộc đường thẳng đó?","en":"The graph of a linear function passes through (0; 2) and (2; 8). Which point below also lies on this line?"},
          {"vi":"(4; 14)","en":"(4; 14)"},
          [{"vi":"(4; 16)","en":"(4; 16)","loi":{"vi":"Đường thẳng không đi qua gốc (0; 0) nên không thể nhân đôi cả hai toạ độ của (2; 8); thử tìm quy luật tăng y mỗi khi x tăng 2.","en":"The line does not pass through (0; 0), so you cannot double (2; 8); check how much y increases when x increases by 2."}},
            {"vi":"(4; 12)","en":"(4; 12)","loi":{"vi":"Khi x tăng từ 0 lên 2 thì y tăng 6; vậy khi x tăng thêm 2 nữa từ 2 lên 4, y tăng từ 8 lên mấy?","en":"From x = 0 to 2, y rises by 6; when x increases by another 2 from 2 to 4, what does y rise to from 8?"}},
            {"vi":"(14; 4)","en":"(14; 4)","loi":{"vi":"Kiểm tra thứ tự viết (hoành độ x; tung độ y) rồi thay x = 14 vào công thức đường thẳng.","en":"Check the coordinate order (x; y), then plug x = 14 into the line's formula."}}],
          {"vi":"Đi qua (0; 2) nên b = 2. Thay (2; 8) vào y = ax + 2 được 2a + 2 = 8, suy ra a = 3, tức y = 3x + 2. Với x = 4 thì y = 3 · 4 + 2 = 14, nên điểm (4; 14) thuộc đường thẳng.","en":"From (0; 2), b = 2. Plugging (2; 8) into y = ax + 2 gives a = 3, so y = 3x + 2. At x = 4, y = 14, giving (4; 14)."}),
        q("m8-lf-graph-tt4", "m8-linear-function", 2,
          {"vi":"Bảng ghi giao điểm của đường thẳng y = −2x + 8 với hai trục toạ độ Ox và Oy do bốn bạn tìm được. Bạn nào tìm đúng cả hai điểm?","en":"The table lists the intersections of y = −2x + 8 with the Ox and Oy axes found by four students. Who found both points correctly?"},
          {"vi":"An","en":"An"},
          [{"vi":"Bình","en":"Binh","loi":{"vi":"Điểm nằm trên trục Ox phải có tung độ y = 0; thử thay x = 0 vào y = −2x + 8 xem y bằng 4 hay 8.","en":"A point on Ox must have y = 0; test x = 0 in y = −2x + 8 to see if y is 4 or 8."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Thử thay x = −4 vào y = −2x + 8 xem y có bằng 0 hay bằng 16.","en":"Substitute x = −4 into y = −2x + 8 to check whether y equals 0 or 16."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Thử thay x = 8 vào y = −2x + 8 xem tung độ có bằng 0 không.","en":"Substitute x = 8 into y = −2x + 8 to see whether y equals 0."}}],
          {"vi":"Cho y = 0 được −2x + 8 = 0, suy ra x = 4 nên cắt Ox tại (4; 0). Cho x = 0 được y = 8 nên cắt Oy tại (0; 8). Chỉ bạn An đúng.","en":"Setting y = 0 gives x = 4, so the Ox intercept is (4; 0). Setting x = 0 gives y = 8, so the Oy intercept is (0; 8). Only An is right."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Cắt Ox","en":"Ox point"},{"vi":"Cắt Oy","en":"Oy point"}],"hang":[["An","(4; 0)","(0; 8)"],["Bình","(0; 4)","(8; 0)"],["Chi","(−4; 0)","(0; 8)"],["Dũng","(8; 0)","(0; −2)"]],"alt":{"vi":"Bảng giao điểm với Ox và Oy: An (4; 0) và (0; 8); Bình (0; 4) và (8; 0); Chi (−4; 0) và (0; 8); Dũng (8; 0) và (0; −2).","en":"Table of Ox and Oy intercepts: An (4; 0) and (0; 8); Binh (0; 4) and (8; 0); Chi (−4; 0) and (0; 8); Dung (8; 0) and (0; −2)."}}),
        q("m8-lf-apply-tt3", "m8-linear-function", 2,
          {"vi":"Biểu đồ ghi số mét giấy gói còn lại trên một cuộn lúc đầu, sau 2 ngày và sau 4 ngày. Ngày nào cửa hàng cũng dùng như nhau. Tính từ lúc đầu, sau mấy ngày thì hết cuộn giấy?","en":"The chart shows the metres of wrapping paper left on a roll at the start, after 2 days and after 4 days. The shop uses the same amount every day. How many days from the start will the roll last?"},
          {"vi":"7 ngày","en":"7 days"},
          [{"vi":"3 ngày","en":"3 days","loi":{"vi":"Thử xem số này đếm từ lúc đầu hay từ mốc cuối cùng trên biểu đồ.","en":"Is this counted from the start or from the last bar in the chart?"}},
            {"vi":"3,5 ngày","en":"3.5 days","loi":{"vi":"Thử xem hai cột liền nhau cách nhau mấy ngày.","en":"How many days apart are two neighbouring bars?"}},
            {"vi":"6 ngày","en":"6 days","loi":{"vi":"Thử tính số mét còn lại sau 6 ngày.","en":"Work out how many metres are left after 6 days."}}],
          {"vi":"Trong 2 ngày dùng hết 28 − 20 = 8 m, tức mỗi ngày 4 m. Sau x ngày còn y = 28 − 4x. Khi y = 0 thì x = 7.","en":"In 2 days the shop uses 28 − 20 = 8 m, or 4 m a day. After x days, y = 28 − 4x is left. When y = 0, x = 7."},
          {"loai":"cot","donVi":{"vi":"m","en":"m"},"vach":4,"cot":[{"so":28,"nhan":{"vi":"Lúc đầu","en":"Start"}},{"so":20,"nhan":{"vi":"2 ngày","en":"2 days"}},{"so":12,"nhan":{"vi":"4 ngày","en":"4 days"}}],"alt":{"vi":"Biểu đồ cột: lúc đầu 28 m, sau 2 ngày còn 20 m, sau 4 ngày còn 12 m.","en":"Bar chart: 28 m at the start, 20 m after 2 days, 12 m after 4 days."}}),
        q("m8-lf-apply-tt4", "m8-linear-function", 0,
          {"vi":"Giả sử bãi giữ xe thu phí theo công thức y = 10x + 15 (nghìn đồng) cho x giờ gửi (x dương). Quân nói: gửi xe lâu gấp đôi thì số tiền phải trả cũng tăng đúng gấp đôi. Quân nói đúng hay sai?","en":"Suppose a car park charges y = 10x + 15 (thousand dong) for x hours (x positive). Quan says parking twice as long always doubles the total fee. Is Quan right or wrong?"},
          {"vi":"Sai, vì khoản cố định 15 nghìn chỉ tính một lần không nhân đôi","en":"Wrong, because the fixed 15-thousand fee is charged only once"},
          [{"vi":"Đúng, vì đây là hàm số bậc nhất nên y luôn tỉ lệ thuận với x","en":"Right, because any linear function makes y directly proportional to x","loi":{"vi":"Thử tính tiền gửi 1 giờ (x = 1) và tiền gửi 2 giờ (x = 2) rồi so sánh xem có gấp đôi không.","en":"Calculate the fee for 1 hour (x = 1) and 2 hours (x = 2) to check if it doubles."}},
            {"vi":"Đúng, vì giờ nào cũng thu thêm 10 nghìn đồng","en":"Right, because each hour costs the same 10 thousand dong","loi":{"vi":"Phần 10x tăng gấp đôi, nhưng hãy thử tính cả tổng 10x + 15 tại x = 1 và x = 2.","en":"The 10x part doubles, but calculate the full total 10x + 15 at x = 1 and x = 2."}},
            {"vi":"Sai, vì gửi xe lâu gấp đôi thì tiền phải tăng hơn gấp đôi","en":"Wrong, because parking twice as long more than doubles the fee","loi":{"vi":"Thử so sánh tiền gửi 2 giờ là 35 nghìn với hai lần tiền gửi 1 giờ là 50 nghìn.","en":"Compare the 2-hour fee of 35 thousand with twice the 1-hour fee of 50 thousand."}}],
          {"vi":"Khi x = 1 giờ, tiền là 25 nghìn; khi x = 2 giờ, tiền là 35 nghìn, nhỏ hơn 50 nghìn. Vì có hệ số b = 15 khác 0 nên y không tỉ lệ thuận với x. Quân nói sai.","en":"At x = 1 the fee is 25 thousand, and at x = 2 it is 35 thousand, less than 50 thousand. With b = 15 ≠ 0, y is not proportional to x, so Quan is wrong."}),
        q("m8-sl-calc-tt3", "m8-slope", 3,
          {"vi":"Biểu đồ ghi độ cao y (cm) của một thanh vịn dọc một đoạn dốc thẳng theo khoảng cách ngang x (m). Nếu thanh vịn tiếp tục lên đều như vậy, ở khoảng cách ngang bao nhiêu mét thì độ cao đạt 110 cm?","en":"The line graph shows the height y (cm) of a handrail along a straight ramp at horizontal distance x (m). Continuing at the same slope, at what horizontal distance x does it reach 110 cm?"},
          {"vi":"6 m","en":"6 m"},
          [{"vi":"5 m","en":"5 m","loi":{"vi":"Thử tính tiếp độ cao ở mốc này theo nhịp tăng đều của biểu đồ.","en":"Carry on the steady rise in the graph to find the height here."}},
            {"vi":"7 m","en":"7 m","loi":{"vi":"Thử đọc hai điểm liền nhau để biết mỗi mét ngang tăng bao nhiêu.","en":"Read two neighbouring points to see the rise per horizontal metre."}},
            {"vi":"2 m","en":"2 m","loi":{"vi":"2 m là khoảng cách đi thêm kể từ mốc 4 m; đề bài hỏi khoảng cách ngang x tính từ mốc 0 m.","en":"2 m is only the extra distance past 4 m; the question asks for horizontal distance x from 0 m."}}],
          {"vi":"Hệ số góc a = (35 − 20) : (1 − 0) = 15 (cm/m) và b = 20, nên y = 15x + 20. Khi y = 110 thì 15x + 20 = 110, suy ra 15x = 90 và x = 6 m.","en":"The slope is a = (35 − 20) : 1 = 15 cm/m and b = 20, giving y = 15x + 20. Setting y = 110 gives 15x = 90, so x = 6 m."},
          {"loai":"gap","donVi":{"vi":"cm","en":"cm"},"vach":10,"diem":[{"so":20,"nhan":{"vi":"0m","en":"0m"}},{"so":35,"nhan":{"vi":"1m","en":"1m"}},{"so":50,"nhan":{"vi":"2m","en":"2m"}},{"so":65,"nhan":{"vi":"3m","en":"3m"}},{"so":80,"nhan":{"vi":"4m","en":"4m"}}],"alt":{"vi":"Biểu đồ đoạn thẳng độ cao thanh vịn theo khoảng cách ngang: 0m là 20 cm, 1m là 35 cm, 2m là 50 cm, 3m là 65 cm, 4m là 80 cm.","en":"Line graph of handrail height: 20 cm at 0m, 35 cm at 1m, 50 cm at 2m, 65 cm at 3m, 80 cm at 4m."}}),
        q("m8-sl-calc-tt4", "m8-slope", 1,
          {"vi":"Đường thẳng đi qua hai điểm A(1; 5) và B(3; 1). Khánh nói: từ A sang B, hoành độ tăng 2 còn tung độ giảm 4 nên hệ số góc là a = −4 : 2 = −2. Khánh nói đúng hay sai?","en":"A line passes through A(1; 5) and B(3; 1). Khanh says: from A to B, x increases by 2 while y drops by 4, so the slope is a = −4 : 2 = −2. Is Khanh right or wrong?"},
          {"vi":"Đúng, vì hệ số góc bằng hiệu tung độ chia hiệu hoành độ","en":"Right, because slope equals the change in y divided by change in x"},
          [{"vi":"Sai, vì phải lấy hiệu hoành độ chia hiệu tung độ để được −1/2","en":"Wrong, because you must divide change in x by change in y to get −1/2","loi":{"vi":"Hệ số góc là tỉ số chênh lệch dọc (tung độ) chia cho chênh lệch ngang (hoành độ), không chia ngược lại.","en":"Slope is vertical change (y) divided by horizontal change (x), not the reverse."}},
            {"vi":"Sai, vì hệ số góc luôn là số dương nên phải bằng 2","en":"Wrong, because slope is always positive so it must be 2","loi":{"vi":"Khi x tăng từ 1 lên 3 mà y giảm từ 5 xuống 1, đường thẳng đi xuống nên hệ số góc mang dấu gì?","en":"As x goes from 1 to 3 and y drops from 5 to 1, the line slopes downward. What sign does its slope have?"}},
            {"vi":"Sai, vì chỉ tính được hệ số góc khi biết điểm cắt trục Oy","en":"Wrong, because slope can only be found using the y-intercept","loi":{"vi":"Bất kì hai điểm phân biệt nào trên đường thẳng cũng cho cùng một tỉ số hiệu tung độ chia hiệu hoành độ.","en":"Any two distinct points on the line give the same ratio of vertical change to horizontal change."}}],
          {"vi":"Hệ số góc a = (1 − 5) : (3 − 1) = −4 : 2 = −2. Kiểm tra lại với y = −2x + 7: x = 1 cho y = 5, x = 3 cho y = 1. Khánh nói đúng.","en":"The slope is a = (1 − 5) : (3 − 1) = −4 : 2 = −2. Checking y = −2x + 7 gives both A(1; 5) and B(3; 1). Khanh is right."}),
        q("m8-sl-lines-tt3", "m8-slope", 1,
          {"vi":"Biết hai đường thẳng y = (2m − 1)x + 3 và y = 5x − 4 song song với nhau. Giá trị của số m bằng bao nhiêu?","en":"The two straight lines y = (2m − 1)x + 3 and y = 5x − 4 are parallel. What is the value of m?"},
          {"vi":"m = 3","en":"m = 3"},
          [{"vi":"m = 2","en":"m = 2","loi":{"vi":"Thử thay m = 2 vào 2m − 1 xem hệ số góc của đường thứ nhất có bằng 5 không.","en":"Substitute m = 2 into 2m − 1 to check whether the first line's slope equals 5."}},
            {"vi":"m = 5","en":"m = 5","loi":{"vi":"Hệ số góc của đường thứ nhất là cả cụm 2m − 1 chứ không phải m; thử thay m = 5 kiểm tra.","en":"The slope of the first line is the whole expression 2m − 1, not m; test m = 5."}},
            {"vi":"m = 6","en":"m = 6","loi":{"vi":"6 mới là giá trị của 2m; thử thay m = 6 vào 2m − 1 xem hệ số góc ra mấy.","en":"6 is the value of 2m rather than m; plug m = 6 into 2m − 1 to see the slope."}}],
          {"vi":"Hai đường thẳng song song khi hai hệ số góc bằng nhau và hai tung độ gốc khác nhau (3 khác −4). Giải 2m − 1 = 5 được 2m = 6, suy ra m = 3.","en":"Parallel lines need equal slopes and different y-intercepts (3 ≠ −4). Solving 2m − 1 = 5 gives m = 3."}),
        q("m8-sl-lines-tt4", "m8-slope", 3,
          {"vi":"Trong bảng dưới đây, đường thẳng nào vừa cắt đường thẳng y = 2x − 1 vừa tạo với trục Ox một góc tù?","en":"In the table below, which straight line intersects y = 2x − 1 and forms an obtuse angle with the Ox axis?"},
          {"vi":"Đường 3","en":"Line 3"},
          [{"vi":"Đường 1","en":"Line 1","loi":{"vi":"Đường này có cùng hệ số góc a = 2 với y = 2x − 1 và khác b nên hai đường có cắt nhau không?","en":"This line has the same slope a = 2 as y = 2x − 1 with a different b. Do they intersect?"}},
            {"vi":"Đường 2","en":"Line 2","loi":{"vi":"Đường này có cắt y = 2x − 1, nhưng hệ số góc a = 3 là số dương thì góc tạo với Ox là góc nhọn hay góc tù?","en":"This line intersects y = 2x − 1, but with positive slope a = 3 is its angle with Ox acute or obtuse?"}},
            {"vi":"Đường 4","en":"Line 4","loi":{"vi":"Đường này có cùng cả a và b với y = 2x − 1 nên hai đường trùng nhau, và hệ số góc cũng là số dương.","en":"This line has the same a and b so it coincides with y = 2x − 1, and its slope is positive."}}],
          {"vi":"Đường tạo với Ox góc tù phải có hệ số góc a âm, và cắt y = 2x − 1 thì a khác 2. Chỉ Đường 3 (y = −x + 4) có a = −1 thoả mãn cả hai điều kiện.","en":"An obtuse angle with Ox requires a negative slope a, which also differs from 2 so it intersects y = 2x − 1. Only Line 3 (a = −1) satisfies both."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Đường thẳng","en":"Line"}],"hang":[[{"vi":"Đường 1","en":"Line 1"},"y = 2x + 5"],[{"vi":"Đường 2","en":"Line 2"},"y = 3x − 1"],[{"vi":"Đường 3","en":"Line 3"},"y = −x + 4"],[{"vi":"Đường 4","en":"Line 4"},"y = 2x − 1"]],"alt":{"vi":"Bảng bốn đường thẳng: Đường 1 là y = 2x + 5, Đường 2 là y = 3x − 1, Đường 3 là y = −x + 4, Đường 4 là y = 2x − 1.","en":"Table of four lines: Line 1 is y = 2x + 5, Line 2 is y = 3x − 1, Line 3 is y = −x + 4, Line 4 is y = 2x − 1."}}),
        q("m8-sl-apply-tt3", "m8-slope", 0,
          {"vi":"Mức pin y (%) của một điện thoại giảm đều theo số giờ dùng x theo công thức y = ax + b. Sau 2 giờ còn 76% pin, sau 5 giờ còn 40% pin. Lúc bắt đầu (x = 0), máy có bao nhiêu phần trăm pin?","en":"A phone's battery y (%) drains steadily over x hours via y = ax + b. After 2 hours it is at 76%, and after 5 hours it is at 40%. What was the battery percentage at x = 0?"},
          {"vi":"100%","en":"100%"},
          [{"vi":"88%","en":"88%","loi":{"vi":"Mỗi giờ pin tụt 12%; từ mốc 2 giờ quay ngược về mốc 0 giờ cần cộng thêm mấy giờ pin?","en":"The battery drops 12% per hour; going back from 2 hours to 0 hours adds how many hours of charge?"}},
            {"vi":"52%","en":"52%","loi":{"vi":"Pin đang tụt dần theo thời gian nên lúc bắt đầu x = 0 mức pin phải cao hơn hay thấp hơn 76%?","en":"Since the battery drains over time, should the starting level at x = 0 be higher or lower than 76%?"}},
            {"vi":"94%","en":"94%","loi":{"vi":"Thử tính tốc độ tụt pin mỗi giờ bằng (40 − 76) : (5 − 2) rồi kiểm tra mức pin tại x = 2 nếu lúc đầu là 94%.","en":"Find the hourly drop using (40 − 76) : (5 − 2) and check the 2-hour level if it started at 94%."}}],
          {"vi":"Hệ số góc a = (40 − 76) : (5 − 2) = −36 : 3 = −12 (%/giờ). Thay x = 2, y = 76 vào y = −12x + b được 76 = −24 + b, suy ra b = 100%.","en":"The slope is a = (40 − 76) : (5 − 2) = −12 %/hour. Plugging (2; 76) into y = −12x + b gives b = 100%."}),
        q("m8-sl-apply-tt4", "m8-slope", 2,
          {"vi":"Lượng nước y (lít) còn lại trong bồn sau x phút xả là y = 90 − 6x. Minh tìm thời gian để trong bồn còn 30 lít theo ba bước bên dưới. Minh đã làm sai ở bước nào?","en":"The water y (litres) left in a tank after x minutes of draining is y = 90 − 6x. Minh finds when 30 litres remain using the three steps below. Which step is wrong?"},
          {"vi":"Không sai bước nào","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Viết lại y = 90 − 6x thành y = −6x + 90 rồi kiểm tra lại số đi cùng x và số hạng tự do.","en":"Rewrite y = 90 − 6x as y = −6x + 90 and check the coefficient of x and the constant term."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử thay x = 10 vào cả 90 − 6x = 30 và 6x = 60 xem cả hai đẳng thức có cùng đúng không.","en":"Substitute x = 10 into both 90 − 6x = 30 and 6x = 60 to see if both hold."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử thay x = 10 vào công thức y = 90 − 6x ban đầu xem lượng nước còn lại có đúng 30 lít không.","en":"Plug x = 10 into the original formula y = 90 − 6x to check whether 30 litres remain."}}],
          {"vi":"Cả ba bước đều đúng: đọc đúng a = −6 (mỗi phút xả 6 lít) và b = 90, giải 90 − 6x = 30 được 6x = 60, suy ra x = 10 phút.","en":"All three steps are correct: reading a = −6 and b = 90, solving 90 − 6x = 30 gives 6x = 60 and x = 10 minutes."},
          {"loai":"day","o":[{"vi":"Hệ số a=−6, b=90","en":"Slope a=−6, b=90"},{"vi":"90−6x = 30 nên 6x = 60","en":"90−6x = 30 so 6x = 60"},{"vi":"x = 60:6 = 10 phút","en":"x = 60:6 = 10 min"}],"alt":{"vi":"Ba bước tìm thời gian xả nước: đọc hệ số a = −6, b = 90; đặt 90 − 6x = 30 nên 6x = 60; tính x = 60 : 6 = 10 phút.","en":"Three steps: read a = −6, b = 90; set 90 − 6x = 30 so 6x = 60; compute x = 60 : 6 = 10 min."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8HaiBuoc2Drills };
})(typeof window === 'undefined' ? globalThis : window);
