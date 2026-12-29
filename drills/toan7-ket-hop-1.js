/* Bộ luyện Toán 7 ghép hai bài, phần 1: 17 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan37-ket-hop.test.js.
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
    'quat': function (h) {
      var C = ['#7dd3fc', '#fcd34d', '#86efac', '#fda4af', '#ddd6fe'], cx = 106, R = 88, H = Math.max(204, 28 + h.phan.reduce(function (a, p) { return a + rows(p.nhan, 14) * 23 + 14; }, 0)), cy = H / 2, a = -Math.PI / 2, s = '', y = H / 2 - (H - 28) / 2 + (H - 28 - h.phan.reduce(function (t, p) { return t + rows(p.nhan, 14) * 23 + 14; }, 0)) / 2;
      h.phan.forEach(function (p, i) {
        var b = a + p.so * Math.PI / 50, m = (a + b) / 2, at = function (r, t) { return r1(cx + r * Math.cos(t)) + ' ' + r1(cy + r * Math.sin(t)); }, r = p.so < 12 ? 0.76 : 0.62;
        s += '<path d="M' + cx + ' ' + r1(cy) + ' L' + at(R, a) + ' A' + R + ' ' + R + ' 0 ' + (p.so > 50 ? 1 : 0) + ' 1 ' + at(R, b) + ' Z" fill="' + C[i] + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" data-part="slice" data-so="' + p.so + '"/>';
        s += sw(cx + R * r * Math.cos(m), cy + R * r * Math.sin(m) + 7, { vi: String(p.so).replace('.', ',') + '%', en: p.so + '%' });
        s += box(212, y + 5, 20, 20, C[i], INK, 3) + label(240, y + 22, p.nhan, 14, 'start'); y += rows(p.nhan, 14) * 23 + 14; a = b;
      });
      return [H, s];
    },
    'hop': function (h) {
      var kx = 0.5 * Math.cos(Math.PI / 5), ky = 0.5 * Math.sin(Math.PI / 5), f = Math.min(230 / (h.dai + h.rong * kx), 150 / (h.cao + h.rong * ky)), a = h.dai * f, c = h.cao * f, dx = h.rong * f * kx, dy = h.rong * f * ky, x = 200 - (a + dx) / 2, y = 18 + dy, u = two(h.donVi), t = function (v) { return { vi: String(v).replace('.', ',') + ' ' + u.vi, en: v + ' ' + u.en }; }, s;
      s = poly([[x, y], [x + a, y], [x + a, y + c], [x, y + c]], '#bae6fd', ' data-part="front"') + poly([[x, y], [x + dx, y - dy], [x + a + dx, y - dy], [x + a, y]], '#e0f2fe') + poly([[x + a, y], [x + a + dx, y - dy], [x + a + dx, y + c - dy], [x + a, y + c]], '#7dd3fc');
      s += ln(x, y + c, x + dx, y + c - dy, LINE, 1.5, ' stroke-dasharray="5 5"') + ln(x + dx, y + c - dy, x + dx, y - dy, LINE, 1.5, ' stroke-dasharray="5 5"') + ln(x + dx, y + c - dy, x + a + dx, y + c - dy, LINE, 1.5, ' stroke-dasharray="5 5"');
      s += sw(x + a / 2, y + c + 26, t(h.dai)) + sw(x - 10, y + c / 2 + 7, t(h.cao), 'end') + sw(x + a + dx / 2 + 10, y + c - dy / 2 + 18, t(h.rong), 'start');
      return [y + c + 42, s];
    },
    'tam-giac': function (h) {
      var c = h.canh[0], a = h.canh[1], b = h.canh[2], px = (a * a + c * c - b * b) / (2 * a), py = Math.sqrt(c * c - px * px), lo = Math.min(0, px), wide = Math.max(a, px) - lo, f = Math.min(230 / wide, 150 / py), x = 200 - wide * f / 2 - lo * f, y = 40 + py * f;
      var P = [[x + px * f, 40], [x, y], [x + a * f, y]], g = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], s = poly(P, '#e0f2fe', ' data-part="triangle"');
      P.forEach(function (p, i) { s += tx(p[0] + (i ? (i === 1 ? -14 : 14) : 0), i ? p[1] + 16 : 28, h.dinh[i]); });
      h.chu.forEach(function (v, i) {
        var p = P[i], q = P[(i + 1) % 3], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = q[1] - p[1], ny = p[0] - q[0], L = Math.sqrt(nx * nx + ny * ny), k = nx * (mx - g[0]) + ny * (my - g[1]) > 0 ? 1 : -1;
        nx *= k / L; ny *= k / L; if (long(v)) s += sw(mx + nx * 12, my + ny * 18 + 7, v, nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : MID);
      });
      return [y + 42, s];
    },
    'tam-giac-goc': function (h) {
      var A = h.goc[0] * Math.PI / 180, B = h.goc[1] * Math.PI / 180, C = Math.PI - A - B, c = Math.sin(C) / Math.sin(A), px = c * Math.cos(B), py = c * Math.sin(B), lo = Math.min(0, px), wide = Math.max(1, px) - lo, f = Math.min(280 / wide, 180 / py), x = 200 - wide * f / 2 - lo * f, y = 40 + py * f;
      var P = [[x + px * f, 40], [x, y], [x + f, y]], s = poly(P, '#e0f2fe', ' data-part="triangle"');
      P.forEach(function (p, i) {
        var q = P[(i + 1) % 3], r = P[(i + 2) % 3], u = Math.atan2(q[1] - p[1], q[0] - p[0]), v = Math.atan2(r[1] - p[1], r[0] - p[0]), d = v - u, m, R = 24, D;
        while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        m = u + d / 2; D = Math.max(46, 20 / Math.sin(Math.abs(d) / 2));
        if (h.chu[i]) s += '<path d="M' + r1(p[0] + R * Math.cos(u)) + ' ' + r1(p[1] + R * Math.sin(u)) + ' A' + R + ' ' + R + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + r1(p[0] + R * Math.cos(v)) + ' ' + r1(p[1] + R * Math.sin(v)) + '" fill="none" stroke="' + RED + '" stroke-width="3" data-part="arc"/>' + tx(p[0] + D * Math.cos(m), p[1] + D * Math.sin(m) + 7, h.chu[i]);
        s += tx(p[0] + (i ? (i === 1 ? -14 : 14) : 0), i ? p[1] + 16 : 28, h.dinh[i]);
      });
      return [y + 30, s];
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
  var GOAL = { vi: 'Mỗi câu cần kiến thức của hai bài. Con tìm xem phải dùng bài nào trước.', en: 'Each question needs two lessons. Work out which one to use first.' };

  KL.toan7KetHop1Drills = [
    {
      id: "toan7-kh-ti-le", title: {"vi":"Toán 7 · Ghép hai bài: tỉ lệ thức và đại lượng tỉ lệ","en":"Maths 7 · Two lessons in one: proportions"}, goal: GOAL,
      levels: [
        lv("prop-cross", "Nhân chéo trong tỉ lệ thức", "Cross products in a proportion"),
        lv("prop-share", "Chia theo tỉ lệ", "Sharing in a ratio"),
        lv("pq-kind", "Tỉ lệ thuận hay tỉ lệ nghịch", "Direct or inverse proportion"),
        lv("pq-direct", "Cách tính với đại lượng tỉ lệ thuận", "Working with directly proportional quantities"),
        lv("pq-inverse", "Tính với tỉ lệ nghịch", "Working with inverse proportion")
      ],
      questions: [
        q("prop-cross-tt5", "m7-proportion", 1,
          {"vi":"Hai tam giác bằng nhau ΔABC = ΔMNP, với kích thước ΔABC như hình vẽ. Một bản vẽ phóng to của ΔMNP có cạnh ứng với NP dài 12 cm. Hỏi cạnh ứng với MN trên bản vẽ dài bao nhiêu xăng-ti-mét?","en":"Triangles ΔABC and ΔMNP are congruent, with ΔABC shown in the figure. An enlarged drawing of ΔMNP has the side matching NP equal to 12 cm. How long is the side matching MN?"},
          {"vi":"9 cm","en":"9 cm"},
          [{"vi":"15 cm","en":"15 cm","loi":{"vi":"Cách này ghép nhầm cạnh tương ứng giữa hai tam giác bằng nhau. Con hãy đối chiếu đúng thứ tự đỉnh để xác định cạnh MN và NP trước khi lập tỉ lệ thức.","en":"This matches the wrong pair of corresponding sides. Check the vertex order to identify MN and NP before setting up the proportion."}},
            {"vi":"10 cm","en":"10 cm","loi":{"vi":"Cách này dùng phép cộng thay vì lập tỉ lệ thức khi phóng to hình. Con hãy thử kiểm tra xem tỉ số hai cạnh sau phóng to có giữ nguyên không.","en":"This adds a fixed amount instead of using a proportion. Check whether the ratio of the two sides stays unchanged."}},
            {"vi":"4 cm","en":"4 cm","loi":{"vi":"Cách này đảo ngược hai số trong tỉ lệ thức nên bản phóng to lại nhỏ hơn hình gốc. Con hãy kiểm tra lại hai tích chéo của tỉ lệ thức.","en":"This reverses the proportion, making the enlarged side shorter than the original. Recheck the cross-products of your proportion."}}],
          {"vi":"Vì ΔABC = ΔMNP nên MN = AB = 6 cm và NP = BC = 8 cm. Lập tỉ lệ thức x/6 = 12/8, nhân chéo được 8x = 72 nên x = 9 cm.","en":"Since ΔABC = ΔMNP, MN = AB = 6 cm and NP = BC = 8 cm. From x/6 = 12/8, cross-multiplying gives 8x = 72, so x = 9 cm."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[6,8,10],"chu":["6 cm","8 cm","10 cm"],"alt":{"vi":"Tam giác ABC có ba cạnh AB = 6 cm, BC = 8 cm và CA = 10 cm.","en":"Triangle ABC with sides AB = 6 cm, BC = 8 cm and CA = 10 cm."}}),
        q("prop-cross-tt6", "m7-proportion", 3,
          {"vi":"Tìm số k sao cho x = 2 là nghiệm của đa thức P(x) = 3x − k, rồi tìm y trong tỉ lệ thức k/4 = y/10. Bạn Hải làm theo sơ đồ sau. Bước nào sai?","en":"Find k so that x = 2 is a root of P(x) = 3x − k, then solve k/4 = y/10 for y. Hai follows this chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con thử thay x = 2 và giá trị k tìm được vào đa thức P(x) xem có bằng 0 không, rồi tự kiểm tra tiếp tỉ lệ thức.","en":"Substitute x = 2 and the found value of k back into P(x) to check if it equals 0, then test the proportion."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy thử thay ngược từng kết quả vào đề bài: kiểm tra điều kiện P(2) = 0 riêng, rồi kiểm tra đẳng thức hai tỉ số riêng.","en":"Test each result back in the problem separately: check P(2) = 0 first, then check whether the two ratios are equal."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con thử thay giá trị y cuối cùng vào tỉ lệ thức rồi rút gọn hai vế xem chúng có thật sự bằng nhau không.","en":"Substitute the final value of y into the proportion and simplify both ratios to see if they really match."}}],
          {"vi":"Bước 1 đúng vì 3 · 2 − 6 = 0 nên k = 6. Ở Bước 2, tích chéo của 6/4 = y/10 phải là 6 · 10 = 4 · y (ra y = 15), không phải 6 · 4 = 10 · y.","en":"Step 1 is right since 3 · 2 − 6 = 0 gives k = 6. In Step 2, cross-multiplying 6/4 = y/10 gives 6 · 10 = 4 · y (so y = 15), not 6 · 4 = 10 · y."},
          {"loai":"day","o":[{"vi":"B1: P(2)=0 ⇒ k=6","en":"S1: P(2)=0 ⇒ k=6"},{"vi":"B2: 6·4=10·y ⇒ y=2,4","en":"S2: 6·4=10·y ⇒ y=2.4"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là P(2)=0 suy ra k=6; B2 là 6·4=10·y suy ra y=2,4.","en":"A 2-step chart: S1 is P(2)=0 gives k=6; S2 is 6·4=10·y gives y=2.4."}}),
        q("prop-share-tt5", "m7-proportion", 0,
          {"vi":"Tam giác ABC trong hình có số đo ba góc A, B, C lần lượt tỉ lệ với 3; 5; 7. Số đo góc lớn nhất của tam giác ABC là bao nhiêu độ?","en":"In triangle ABC shown, the angles A, B and C are in the ratio 3 : 5 : 7. What is the measure of the largest angle?"},
          {"vi":"84°","en":"84°"},
          [{"vi":"60°","en":"60°","loi":{"vi":"Cách này chia đều tổng ba góc cho 3 thay vì chia theo tỉ lệ đã cho. Con hãy cộng các số trong tỉ lệ để tìm tổng số phần.","en":"This splits the angle sum into 3 equal parts instead of using the ratio. Add the ratio numbers to find the total parts."}},
            {"vi":"36°","en":"36°","loi":{"vi":"Số đo này ứng với góc bé nhất trong tam giác. Con hãy đọc kĩ xem đề bài hỏi góc nào và ứng với mấy phần.","en":"This is the smallest angle of the triangle. Check which angle is asked for and how many parts it has."}},
            {"vi":"12°","en":"12°","loi":{"vi":"Số đo này mới là giá trị của một phần trong dãy tỉ số bằng nhau. Con cần nhân tiếp với số phần của góc lớn nhất.","en":"This is only the value of one part in the ratio. Multiply by the number of parts for the largest angle."}}],
          {"vi":"Tổng ba góc tam giác bằng 180°. Áp dụng dãy tỉ số bằng nhau: A/3 = B/5 = C/7 = 180° : (3 + 5 + 7) = 12°, nên góc lớn nhất C = 7 · 12° = 84°.","en":"The angle sum is 180°. By equal ratios, A/3 = B/5 = C/7 = 180° ÷ (3 + 5 + 7) = 12°, so the largest angle is C = 7 · 12° = 84°."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[36,60,84],"chu":["?","?","?"],"alt":{"vi":"Tam giác ABC có ba góc A, B, C đều ghi dấu hỏi.","en":"Triangle ABC with angles A, B and C each marked with a question mark."}}),
        q("prop-share-tt6", "m7-proportion", 2,
          {"vi":"Ba kích thước dài, rộng, cao của một hộp chữ nhật tỉ lệ với 4; 3; 2 và tổng ba kích thước bằng 27 cm. Bạn Minh nói thể tích chiếc hộp là 648 cm³. Minh nói đúng hay sai?","en":"The length, width and height of a cuboid are in the ratio 4 : 3 : 2 and their sum is 27 cm. Minh says its volume is 648 cm³. Is Minh right or wrong?"},
          {"vi":"Đúng, vì ba cạnh là 12 cm, 9 cm, 6 cm và tích là 648","en":"Right, as the edges are 12 cm, 9 cm, 6 cm and their product is 648"},
          [{"vi":"Sai, vì ba cạnh là 4, 3, 2 cm nên thể tích là 24 cm³","en":"Wrong, as the edges are 4, 3, 2 cm giving 24 cm³","loi":{"vi":"Cách này lấy luôn các số trong tỉ lệ làm độ dài cạnh. Con hãy cộng ba cạnh đó lại xem có bằng tổng 27 cm không.","en":"This uses the ratio numbers directly as the edge lengths. Add those three numbers to see if they sum to 27 cm."}},
            {"vi":"Sai, vì chia đều ba cạnh mỗi cạnh 9 cm nên thể tích là 729 cm³","en":"Wrong, as splitting evenly gives 9 cm each and volume 729 cm³","loi":{"vi":"Cách này chia đều tổng cho 3 thay vì chia theo tỉ lệ 4 : 3 : 2. Con hãy tìm giá trị một phần trước rồi nhân ra từng cạnh.","en":"This divides the sum equally instead of using the ratio 4 : 3 : 2. Find one part first, then calculate each edge."}},
            {"vi":"Sai, vì ba cạnh là 12, 9, 6 cm nên thể tích là 216 cm³","en":"Wrong, as 12, 9, 6 cm give a volume of 216 cm³","loi":{"vi":"Cách này có một cạnh lấy luôn số trong tỉ lệ. Con hãy nhân lại lần lượt đủ ba kích thước vừa tìm.","en":"This uses a ratio number for one edge. Multiply all three edges you found, one by one."}}],
          {"vi":"Tổng số phần là 4 + 3 + 2 = 9 phần, mỗi phần 27 : 9 = 3 cm. Ba cạnh là 12 cm, 9 cm, 6 cm nên thể tích V = 12 · 9 · 6 = 648 cm³, vậy Minh nói đúng.","en":"Total parts: 4 + 3 + 2 = 9, so 1 part is 27 ÷ 9 = 3 cm. The edges are 12 cm, 9 cm and 6 cm, giving V = 12 · 9 · 6 = 648 cm³, so Minh is right."}),
        q("pq-kind-tt5", "m7-proportional", 2,
          {"vi":"Bảng ghi diện tích đáy S và chiều cao h của các lăng trụ đứng có cùng thể tích 120 cm³ (giả sử). Hai đại lượng S và h liên hệ theo kiểu nào và số ở dấu hỏi là bao nhiêu?","en":"The table shows base area S and height h of right prisms with the same volume 120 cm³. How are S and h related, and what is the missing value?"},
          {"vi":"Tỉ lệ nghịch, dấu hỏi là 6","en":"Inversely proportional, missing value is 6"},
          [{"vi":"Tỉ lệ thuận, dấu hỏi là 24","en":"Directly proportional, missing value is 24","loi":{"vi":"Cách này nghĩ diện tích đáy gấp đôi thì chiều cao cũng gấp đôi. Con hãy kiểm tra tích S · h ở từng hàng xem có giữ nguyên thể tích không.","en":"This assumes doubling the base area doubles the height. Check the product S · h in each row to see if the volume stays constant."}},
            {"vi":"Tỉ lệ nghịch, dấu hỏi là 4","en":"Inversely proportional, missing value is 4","loi":{"vi":"Cách này lấy chiều cao hàng trên trừ đi 4 thay vì dùng công thức thể tích. Con thử nhân số này với diện tích đáy xem có ra 120 không.","en":"This subtracts 4 from the previous height instead of using volume. Multiply this value by the base area to check if it gives 120."}},
            {"vi":"Không tỉ lệ, dấu hỏi là 6","en":"Not proportional, missing value is 6","loi":{"vi":"Con hãy tính tích S · h ở mọi hàng trong bảng; khi tích hai đại lượng luôn bằng một hằng số khác 0 thì chúng thuộc kiểu tỉ lệ nào?","en":"Compute S · h in every row of the table; when the product of two quantities is always a non-zero constant, what relationship is that?"}}],
          {"vi":"Vì thể tích lăng trụ đứng V = S · h = 120 không đổi nên S và h tỉ lệ nghịch theo hệ số 120. Khi S = 20 thì h = 120 : 20 = 6 cm.","en":"Since prism volume V = S · h = 120 is constant, S and h are inversely proportional with constant 120. When S = 20, h = 120 ÷ 20 = 6 cm."},
          {"loai":"bang","cot":[{"vi":"S (cm²)","en":"S (cm²)"},{"vi":"h (cm)","en":"h (cm)"}],"hang":[["10","12"],["15","8"],["20","?"]],"alt":{"vi":"Bảng 3 hàng gồm S và h: (10, 12), (15, 8) và (20, dấu hỏi).","en":"A 3-row table of S and h: (10, 12), (15, 8) and (20, question mark)."}}),
        q("pq-kind-tt6", "m7-proportional", 0,
          {"vi":"Một xưởng may tính tiền công T (nghìn đồng) cho x chiếc áo gồm 50 nghìn đồng phí rập cố định và 30 nghìn đồng mỗi áo (giả sử). Lan viết T = 30x + 50 rồi nói T tỉ lệ thuận với x. Lan nói đúng hay sai?","en":"A workshop charges T (thousand dong) for x shirts: a 50 thousand dong setup fee plus 30 thousand dong per shirt. Lan writes T = 30x + 50 and says T is directly proportional to x. Is Lan right or wrong?"},
          {"vi":"Sai, vì có phí cố định 50 nghìn nên tỉ số T/x thay đổi","en":"Wrong, as the fixed 50 thousand fee makes T/x change"},
          [{"vi":"Đúng, vì mỗi khi tăng thêm 1 áo thì tiền đều tăng 30 nghìn","en":"Right, as each extra shirt adds 30 thousand dong","loi":{"vi":"Cùng tăng đều chưa đủ để kết luận tỉ lệ thuận. Con hãy thử tính tỉ số T/x tại x = 1 và x = 2 để so sánh.","en":"Increasing steadily is not enough for direct proportion. Try computing T/x at x = 1 and x = 2 to compare."}},
            {"vi":"Sai, vì T và x tỉ lệ nghịch theo hệ số 50","en":"Wrong, as T and x are inversely proportional with constant 50","loi":{"vi":"Khi số áo tăng thì tổng tiền công cũng tăng chứ không giảm. Con thử tính tích T · x tại x = 1 và x = 2 xem có giữ nguyên không.","en":"As the number of shirts rises, total cost rises rather than falls. Check whether T · x stays constant at x = 1 and x = 2."}},
            {"vi":"Đúng, vì biểu thức có hệ số tỉ lệ là 30","en":"Right, as the expression has constant of proportionality 30","loi":{"vi":"Tỉ lệ thuận có dạng y = ax không kèm hằng số cộng thêm. Con thử gấp đôi x từ 1 lên 2 xem T có gấp đôi không.","en":"Direct proportion has the form y = ax with no added constant. Double x from 1 to 2 and check whether T doubles."}}],
          {"vi":"Biểu thức T = 30x + 50 không có dạng y = ax vì còn cộng thêm 50. Tại x = 1 thì T/x = 80, còn tại x = 2 thì T/x = 55 nên T không tỉ lệ thuận với x.","en":"The formula T = 30x + 50 is not of the form y = ax due to + 50. At x = 1, T/x = 80, while at x = 2, T/x = 55, so T is not directly proportional to x."}),
        q("pq-direct-tt5", "m7-proportional", 3,
          {"vi":"Một bể kính hình hộp chữ nhật có lòng bể như hình (1 lít = 1 dm³). Vòi nước chảy đều (lượng nước tỉ lệ thuận với thời gian), cứ 4 phút chảy được 12 lít. Cần bao nhiêu phút để bơm đầy bể trống?","en":"A rectangular glass tank has inner dimensions as shown (1 litre = 1 dm³). Water flows steadily at 12 litres every 4 minutes. How many minutes are needed to fill the empty tank?"},
          {"vi":"20 phút","en":"20 minutes"},
          [{"vi":"18 phút","en":"18 minutes","loi":{"vi":"Cách này dùng diện tích bốn mặt bên thay cho thể tích nước chứa được trong bể. Con hãy tính lại thể tích hình hộp chữ nhật.","en":"This uses the lateral area instead of the tank's volume. Recalculate the volume of the cuboid."}},
            {"vi":"15 phút","en":"15 minutes","loi":{"vi":"Cách này chia thể tích bể cho số phút thay vì chia cho lượng nước chảy trong 1 phút. Con hãy tìm số lít nước chảy được mỗi phút trước.","en":"This divides the volume by 4 minutes instead of the flow rate per minute. Find how many litres flow per minute first."}},
            {"vi":"180 phút","en":"180 minutes","loi":{"vi":"Cách này nhân thể tích với tốc độ chảy mỗi phút thay vì chia. Con hãy lập tỉ lệ thức giữa lượng nước và thời gian rồi kiểm tra lại.","en":"This multiplies the volume by the flow rate instead of dividing. Set up a proportion between water volume and time."}}],
          {"vi":"Thể tích bể là 5 · 4 · 3 = 60 dm³ = 60 lít. Mỗi phút vòi chảy 12 : 4 = 3 lít, nên thời gian bơm đầy bể là 60 : 3 = 20 phút.","en":"Tank volume is 5 · 4 · 3 = 60 dm³ = 60 litres. The flow rate is 12 ÷ 4 = 3 litres/min, so filling takes 60 ÷ 3 = 20 minutes."},
          {"loai":"hop","dai":5,"rong":4,"cao":3,"donVi":{"vi":"dm","en":"dm"},"alt":{"vi":"Hình hộp chữ nhật dài 5 dm, rộng 4 dm và cao 3 dm.","en":"A cuboid of length 5 dm, width 4 dm and height 3 dm."}}),
        q("pq-direct-tt6", "m7-proportional", 1,
          {"vi":"Thợ sơn bốn mặt bên của một cột hình hộp chữ nhật (bảng ghi kích thước theo mét). Lượng sơn tỉ lệ thuận với diện tích sơn: cứ 4 m² cần 1 lít sơn. Cột nào có diện tích xung quanh ít nhất 24 m² và tốn không quá 7 lít sơn?","en":"A painter coats the four lateral faces of a cuboid column (dimensions in metres). Paint is proportional to area: 1 litre covers 4 m². Which column has lateral area at least 24 m² and uses at most 7 litres?"},
          {"vi":"Cột B","en":"Column B"},
          [{"vi":"Cột A","en":"Column A","loi":{"vi":"Cột này tốn ít sơn nhưng diện tích xung quanh chưa đạt mức tối thiểu. Con hãy tính lại chu vi đáy nhân chiều cao cho cột này.","en":"This column uses little paint, but its lateral area is below the minimum. Recalculate base perimeter times height."}},
            {"vi":"Cột C","en":"Column C","loi":{"vi":"Cột này đủ diện tích xung quanh nhưng lượng sơn cần dùng đã vượt mức cho phép. Con hãy chia diện tích xung quanh cho 4 để kiểm tra số lít sơn.","en":"This column meets the area requirement, but needs too much paint. Divide the lateral area by 4 to check the litres needed."}},
            {"vi":"Cột D","en":"Column D","loi":{"vi":"Cột này có diện tích xung quanh lớn nên vượt quá lượng sơn tối đa. Con hãy tính diện tích xung quanh và lượng sơn tương ứng của từng cột.","en":"This column's lateral area exceeds the paint limit. Compute both lateral area and paint needed for each column."}}],
          {"vi":"7 lít sơn phủ tối đa 7 · 4 = 28 m². Cột B có Sxq = 2 · (3 + 1) · 3 = 24 m², cần 24 : 4 = 6 lít sơn nên thoả cả hai điều kiện.","en":"7 litres cover at most 7 · 4 = 28 m². Column B has lateral area 2 · (3 + 1) · 3 = 24 m² and needs 24 ÷ 4 = 6 litres, meeting both conditions."},
          {"loai":"bang","cot":[{"vi":"Cột","en":"Col"},{"vi":"Dài","en":"Len"},{"vi":"Rộng","en":"Wid"},{"vi":"Cao","en":"Hgt"}],"hang":[["A","2 m","1 m","3 m"],["B","3 m","1 m","3 m"],["C","3 m","2 m","3 m"],["D","2 m","2 m","4 m"]],"alt":{"vi":"Bảng 4 cột (m): A 2×1×3; B 3×1×3; C 3×2×3; D 2×2×4.","en":"Table of 4 columns (m): A 2×1×3; B 3×1×3; C 3×2×3; D 2×2×4."}}),
        q("pq-inverse-tt5", "m7-proportional", 1,
          {"vi":"Một bể nước dạng lăng trụ đứng đáy tam giác vuông có hai cạnh góc vuông 4 m và 3 m, chiều cao bể 8 m (giả sử). Mỗi máy bơm bơm được 4 m³ mỗi giờ. Dùng 3 máy bơm cùng loại thì bơm đầy bể trong bao lâu?","en":"A right triangular prism tank has right-angled base legs 4 m and 3 m and height 8 m. Each pump delivers 4 m³ per hour. How many hours do 3 identical pumps take to fill the tank?"},
          {"vi":"4 giờ","en":"4 hours"},
          [{"vi":"8 giờ","en":"8 hours","loi":{"vi":"Cách này quên chia 2 khi tính diện tích mặt đáy tam giác vuông. Con hãy tính lại diện tích tam giác đáy rồi tìm thể tích bể.","en":"This forgets to divide by 2 for the right-triangle base area. Recalculate the triangle area and the tank's volume."}},
            {"vi":"36 giờ","en":"36 hours","loi":{"vi":"Cách này dùng tỉ lệ thuận cho số máy và thời gian nên nhiều máy hơn lại bơm lâu hơn. Con hãy nhớ hai đại lượng này tỉ lệ nghịch.","en":"This uses direct proportion, making more pumps take longer. Remember that pumps and filling time are inversely proportional."}},
            {"vi":"12 giờ","en":"12 hours","loi":{"vi":"Số giờ này mới là thời gian của một máy bơm. Con hãy chia cho số máy cùng bơm theo quy tắc tỉ lệ nghịch.","en":"This is only the time for a single pump. Scale the time inversely for all 3 pumps working together."}}],
          {"vi":"Diện tích đáy là (4 · 3) : 2 = 6 m², nên thể tích bể là 6 · 8 = 48 m³. Một máy bơm mất 48 : 4 = 12 giờ, nên 3 máy bơm mất 12 : 3 = 4 giờ.","en":"Base area is (4 · 3) ÷ 2 = 6 m², so volume is 6 · 8 = 48 m³. One pump takes 48 ÷ 4 = 12 hours, so 3 pumps take 12 ÷ 3 = 4 hours."}),
        q("pq-inverse-tt6", "m7-proportional", 3,
          {"vi":"Biết y tỉ lệ nghịch với x theo hệ số a bằng giá trị của P(x) = x² − 5x + 6 tại x = −2. Để tìm y khi x = 4, bạn Quân làm theo sơ đồ sau. Bước nào sai?","en":"Given that y is inversely proportional to x with constant a equal to P(−2) where P(x) = x² − 5x + 6. To find y when x = 4, Quan follows this chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử nhân x = 4 với giá trị y ở bước này xem có khớp với hệ số lấy từ bước trước không.","en":"Multiply x = 4 by the y in this step. Does it match the constant taken from the step before?"}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Thử tách riêng từng bước: nếu kết quả bước trước đúng thì bước sau làm có hợp lí không?","en":"Separate the steps: if the earlier result were right, would the later step make sense?"}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Thử tự làm lại từ đầu trên giấy nháp, viết số âm trong ngoặc, rồi so với sơ đồ.","en":"Work it out again on paper, keeping negative numbers in brackets, then compare with the chart."}}],
          {"vi":"Tại x = −2, (−2)² = 4 nên P(−2) = 4 − 5 · (−2) + 6 = 20, không phải 12. Do đó Bước 1 sai (đúng ra y = 20 : 4 = 5).","en":"At x = −2, (−2)² = 4 so P(−2) = 4 − 5 · (−2) + 6 = 20, not 12. Hence Step 1 is wrong (correctly y = 20 ÷ 4 = 5)."},
          {"loai":"day","o":[{"vi":"B1: P(−2)=−4+10+6=12","en":"S1: P(−2)=−4+10+6=12"},{"vi":"B2: 4·y=12 ⇒ y=3","en":"S2: 4·y=12 ⇒ y=3"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là P(−2)=−4+10+6=12; B2 là 4·y=12 suy ra y=3.","en":"A 2-step chart: S1 is P(−2)=−4+10+6=12; S2 is 4·y=12 gives y=3."}})
      ]
    },
    {
      id: "toan7-kh-tam-giac-lang-tru", title: {"vi":"Toán 7 · Ghép hai bài: tam giác và lăng trụ","en":"Maths 7 · Two lessons in one: triangles and prisms"}, goal: GOAL,
      levels: [
        lv("cong-sum", "Tổng ba góc của tam giác", "The angle sum of a triangle"),
        lv("cong-case", "Các trường hợp bằng nhau của tam giác", "The congruence cases for triangles"),
        lv("box-cube", "Hình hộp chữ nhật, hình lập phương: yếu tố và thể tích", "Rectangular prisms and cubes: parts and volume"),
        lv("prism-faces", "Mặt, cạnh và hình khai triển của lăng trụ", "Faces, edges and nets of prisms"),
        lv("prism-volume", "Thể tích lăng trụ đứng", "Volume of right prisms"),
        lv("prism-lateral", "Diện tích xung quanh", "Lateral area")
      ],
      questions: [
        q("cong-sum-tt5", "m7-congruent-triangles", 0,
          {"vi":"Tam giác ABC có các góc tính theo độ như hình vẽ: góc A bằng 2x, góc B bằng x và góc C bằng 60°. Giá trị của x (là nghiệm của đa thức lập từ tổng ba góc) bằng bao nhiêu?","en":"Triangle ABC has angles in degrees as shown: angle A is 2x, angle B is x and angle C is 60°. Find the value of x."},
          {"vi":"40","en":"40"},
          [{"vi":"60","en":"60","loi":{"vi":"Cách này chia thẳng 180° cho 3 mà quên trừ đi góc đã biết. Con hãy thay x = 60 vào ba góc rồi cộng thử xem tổng có bằng 180° không.","en":"This divides 180° by 3 without subtracting the known angle. Plug x = 60 into all three angles to check the sum."}},
            {"vi":"80","en":"80","loi":{"vi":"Số này là số đo góc lớn hơn (2x), chưa phải giá trị của x. Con hãy kiểm tra lại đề bài hỏi 2x hay hỏi x.","en":"This is the larger angle (2x), not x itself. Check whether the question asks for 2x or x."}},
            {"vi":"30","en":"30","loi":{"vi":"Cách này chia phần còn lại cho 4 thay vì cho 3. Con hãy thu gọn tổng 2x + x trước khi tìm x.","en":"This divides the remaining degrees by 4 instead of 3. Simplify 2x + x before solving for x."}}],
          {"vi":"Tổng ba góc bằng 180° nên 2x + x + 60 = 180, thu gọn được 3x − 120 = 0. Nghiệm của đa thức là x = 120 : 3 = 40.","en":"The angle sum is 180°, so 2x + x + 60 = 180, giving 3x − 120 = 0. The root is x = 120 ÷ 3 = 40."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[80,40,60],"chu":["?","x","60°"],"alt":{"vi":"Tam giác ABC có góc A ghi dấu hỏi, góc B ghi x và góc C ghi 60°.","en":"Triangle ABC with angle A marked with a question mark, angle B labelled x and angle C labelled 60°."}}),
        q("cong-sum-tt6", "m7-congruent-triangles", 2,
          {"vi":"Tam giác MNP có ba góc M, N, P lần lượt tỉ lệ với 2; 3; 4. Để tìm số đo góc P, bạn Tùng làm theo sơ đồ sau. Bước nào sai?","en":"Triangle MNP has angles M, N and P in the ratio 2 : 3 : 4. To find angle P, Tung follows this chart. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy cộng lại ba số trong tỉ lệ rồi đối chiếu từng góc M, N, P ứng với số phần nào theo đúng thứ tự.","en":"Recheck the sum of the ratio numbers and match each angle M, N, P to its own number of parts in order."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Con hãy thử nhân ngược số đo một phần với tổng số phần xem có bằng tổng ba góc tam giác không, rồi xem tiếp góc P ứng với mấy phần.","en":"Multiply one part back by the total parts to check the triangle angle sum, then verify how many parts angle P has."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con hãy thử tính đủ cả ba góc M, N, P theo thứ tự tỉ lệ đã cho rồi kiểm tra xem góc P có khớp với kết quả cuối cùng không.","en":"Calculate all three angles M, N, P in the given ratio order and check whether angle P matches the final result."}}],
          {"vi":"Tổng số phần là 9, mỗi phần là 180° : 9 = 20°. Góc P đứng thứ ba nên ứng với 4 phần (4 · 20° = 80°), không phải 3 phần, nên Bước 3 sai.","en":"Total parts: 9, so 1 part is 180° ÷ 9 = 20°. Angle P is third, so it has 4 parts (4 · 20° = 80°), not 3 parts; thus Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Tổng 2+3+4=9 phần","en":"S1: Total 2+3+4=9 parts"},{"vi":"B2: 1 phần: 180°:9=20°","en":"S2: 1 part: 180°÷9=20°"},{"vi":"B3: Góc P = 3·20°=60°","en":"S3: Angle P = 3·20°=60°"}],"alt":{"vi":"Sơ đồ 3 bước: B1 Tổng 2+3+4=9 phần; B2 1 phần: 180°:9=20°; B3 Góc P = 3·20°=60°.","en":"A 3-step chart: S1 Total 2+3+4=9 parts; S2 1 part: 180°÷9=20°; S3 Angle P = 3·20°=60°."}}),
        q("cong-case-tt5", "m7-congruent-triangles", 2,
          {"vi":"Một khối lăng trụ đứng cao 10 cm có mặt đáy là tam giác ABC như hình (góc A bằng 60°). Biết tam giác DEF có DE = 5 cm, DF = 8 cm, góc D bằng 60° và EF = 7 cm. Diện tích xung quanh của lăng trụ là bao nhiêu?","en":"A right prism of height 10 cm has base triangle ABC as shown (angle A = 60°). Triangle DEF has DE = 5 cm, DF = 8 cm, angle D = 60° and EF = 7 cm. What is the prism's lateral area?"},
          {"vi":"200 cm²","en":"200 cm²"},
          [{"vi":"130 cm²","en":"130 cm²","loi":{"vi":"Cách này mới cộng hai cạnh đã ghi trên hình mà bỏ sót cạnh thứ ba của mặt đáy. Con hãy chứng minh hai tam giác bằng nhau để tìm cạnh còn lại.","en":"This adds only the two labelled sides and misses the third base edge. Prove the two triangles congruent to find the missing side."}},
            {"vi":"20 cm²","en":"20 cm²","loi":{"vi":"Số này mới là chu vi của một mặt đáy, chưa nhân với chiều cao lăng trụ. Con hãy nhớ công thức diện tích xung quanh lăng trụ đứng.","en":"This is only the base perimeter, not yet multiplied by the prism height. Recall the lateral area formula for a right prism."}},
            {"vi":"400 cm²","en":"400 cm²","loi":{"vi":"Cách này nhân thêm 2 vào chu vi đáy. Diện tích xung quanh chỉ tính theo chu vi của một mặt đáy nhân với chiều cao.","en":"This doubles the base perimeter. Lateral area uses the perimeter of one base times the height."}}],
          {"vi":"Ta có ΔABC = ΔDEF (c.g.c) vì AB = DE = 5 cm, góc A = góc D = 60°, AC = DF = 8 cm, nên BC = EF = 7 cm. Diện tích xung quanh là (5 + 8 + 7) · 10 = 200 cm².","en":"ΔABC = ΔDEF (SAS) since AB = DE = 5 cm, angle A = angle D = 60° and AC = DF = 8 cm, so BC = EF = 7 cm. Lateral area is (5 + 8 + 7) · 10 = 200 cm²."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[5,7,8],"chu":["5 cm","?","8 cm"],"alt":{"vi":"Tam giác ABC có cạnh AB = 5 cm, cạnh CA = 8 cm và cạnh BC ghi dấu hỏi.","en":"Triangle ABC with AB = 5 cm, CA = 8 cm and BC marked with a question mark."}}),
        q("cong-case-tt6", "m7-congruent-triangles", 0,
          {"vi":"Hai khung tam giác ABC và MNP đã có AB = MN = 6 cm và BC = NP = 8 cm. Cần chọn một bộ trong bảng để hai tam giác bằng nhau theo c.g.c và thanh chống k (cm) là nghiệm của đa thức P(x) = 2x − 10. Chọn bộ nào?","en":"Two triangular frames ABC and MNP have AB = MN = 6 cm and BC = NP = 8 cm. Which row in the table makes them congruent by SAS and has k (cm) as a root of P(x) = 2x − 10?"},
          {"vi":"Bộ A","en":"Set A"},
          [{"vi":"Bộ B","en":"Set B","loi":{"vi":"Giá trị k ở bộ này là nghiệm của P(x), nhưng cặp góc đã cho không nằm xen giữa hai cạnh. Con hãy kiểm tra đỉnh chung của hai cạnh đã biết.","en":"Here k is a root of P(x), but the angles are not included between the two given sides. Find the shared vertex of the two sides."}},
            {"vi":"Bộ C","en":"Set C","loi":{"vi":"Cặp góc ở bộ này đúng là góc xen giữa, nhưng giá trị k không làm P(x) bằng 0. Con thử thay k vào 2x − 10 để kiểm tra lại.","en":"The angles are properly included here, but k does not make P(x) equal 0. Substitute k into 2x − 10 to check."}},
            {"vi":"Bộ D","en":"Set D","loi":{"vi":"Bộ này không đạt cả điều kiện góc xen giữa lẫn điều kiện nghiệm. Con hãy vẽ nhanh tam giác ABC để xác định góc xen giữa và giải P(x) = 0.","en":"This row misses both the included angle and the root. Sketch triangle ABC to spot the included angle and solve P(x) = 0."}}],
          {"vi":"Hai cạnh AB, BC gặp nhau tại B (và MN, NP tại N) nên góc xen giữa là ∠B = ∠N. Nghiệm của 2x − 10 = 0 là x = 5, nên chỉ Bộ A đạt cả hai điều kiện.","en":"Sides AB and BC meet at B (and MN, NP at N), so the included angles are ∠B = ∠N. The root of 2x − 10 = 0 is x = 5, so only Set A meets both conditions."},
          {"loai":"bang","cot":[{"vi":"Bộ","en":"Set"},{"vi":"Cặp góc","en":"Angles"},{"vi":"k (cm)","en":"k (cm)"}],"hang":[["A","∠B = ∠N","5"],["B","∠A = ∠M","5"],["C","∠B = ∠N","10"],["D","∠C = ∠P","10"]],"alt":{"vi":"Bảng 4 bộ: A có ∠B=∠N, k=5; B có ∠A=∠M, k=5; C có ∠B=∠N, k=10; D có ∠C=∠P, k=10.","en":"Table of 4 sets: A has ∠B=∠N, k=5; B has ∠A=∠M, k=5; C has ∠B=∠N, k=10; D has ∠C=∠P, k=10."}}),
        q("box-cube-tt5", "m7-prisms", 3,
          {"vi":"Một khối hộp chữ nhật đặc có kích thước như hình được đúc từ đồng và kẽm theo tỉ lệ thể tích 3 : 2 (giả sử). Thể tích phần đồng trong khối hộp là bao nhiêu xăng-ti-mét khối?","en":"A solid cuboid with dimensions as shown is cast from copper and zinc in the volume ratio 3 : 2. What is the volume of copper in the block?"},
          {"vi":"72 cm³","en":"72 cm³"},
          [{"vi":"48 cm³","en":"48 cm³","loi":{"vi":"Số này là thể tích phần kẽm, chưa phải phần đồng. Con hãy đối chiếu đúng thứ tự tỉ lệ 3 : 2 xem đồng chiếm mấy phần.","en":"This is the zinc volume rather than copper. Check the ratio order 3 : 2 to see how many parts are copper."}},
            {"vi":"24 cm³","en":"24 cm³","loi":{"vi":"Số này mới là giá trị của một phần thể tích. Con cần nhân tiếp với số phần của đồng.","en":"This is only the value of one part of the volume. Multiply by the number of copper parts."}},
            {"vi":"60 cm³","en":"60 cm³","loi":{"vi":"Cách này dùng diện tích xung quanh chiếc hộp thay cho thể tích khối hộp. Con hãy tính thể tích bằng tích ba kích thước trước khi chia tỉ lệ.","en":"This uses the lateral area instead of the block's volume. Find the volume as the product of the three edges first."}}],
          {"vi":"Thể tích khối hộp là 6 · 4 · 5 = 120 cm³. Chia theo tỉ lệ 3 : 2 có 5 phần, mỗi phần 120 : 5 = 24 cm³, nên phần đồng là 3 · 24 = 72 cm³.","en":"Total volume is 6 · 4 · 5 = 120 cm³. Sharing in ratio 3 : 2 gives 5 parts of 120 ÷ 5 = 24 cm³, so copper is 3 · 24 = 72 cm³."},
          {"loai":"hop","dai":6,"rong":4,"cao":5,"donVi":{"vi":"cm","en":"cm"},"alt":{"vi":"Hình hộp chữ nhật dài 6 cm, rộng 4 cm và cao 5 cm.","en":"A cuboid of length 6 cm, width 4 cm and height 5 cm."}}),
        q("box-cube-tt6", "m7-prisms", 1,
          {"vi":"Một hình hộp chữ nhật có diện tích đáy không đổi bằng 20 cm² và chiều cao thay đổi là h (cm). Bạn Dũng nói thể tích V của hình hộp tỉ lệ thuận với h theo hệ số 20. Dũng nói đúng hay sai?","en":"A cuboid has a fixed base area of 20 cm² and a variable height h (cm). Dung says its volume V is directly proportional to h with constant 20. Is Dung right or wrong?"},
          {"vi":"Đúng, vì V = 20h nên tỉ số V : h luôn bằng 20","en":"Right, as V = 20h so the ratio V ÷ h is always 20"},
          [{"vi":"Sai, vì khi h tăng thì V tăng nên hai đại lượng tỉ lệ nghịch","en":"Wrong, as both h and V increase so they are inversely proportional","loi":{"vi":"Cách này nhầm định nghĩa tỉ lệ nghịch với tỉ lệ thuận. Với tỉ lệ nghịch, một đại lượng tăng gấp đôi thì đại lượng kia giảm đi một nửa.","en":"This mixes up inverse and direct proportion. In inverse proportion, doubling one quantity halves the other."}},
            {"vi":"Sai, vì chưa biết dài và rộng nên không có hệ số tỉ lệ","en":"Wrong, as length and width are unknown so there is no constant","loi":{"vi":"Thể tích hình hộp bằng diện tích đáy nhân chiều cao, không cần tách riêng dài và rộng khi đã biết tích của chúng.","en":"Cuboid volume equals base area times height, so length and width are not needed separately once base area is known."}},
            {"vi":"Sai, vì V chỉ tỉ lệ thuận với h khi đáy là hình vuông","en":"Wrong, as V is directly proportional to h only for a square base","loi":{"vi":"Mọi hình hộp chữ nhật đều có công thức V = Sđáy · h. Con thử thay h = 1, 2, 3 vào công thức xem V : h có đổi không.","en":"Every cuboid obeys V = base area · h. Test h = 1, 2, 3 to see if V ÷ h ever changes."}}],
          {"vi":"Thể tích hình hộp chữ nhật là V = Sđáy · h = 20h, có đúng dạng y = ax với a = 20. Do đó V tỉ lệ thuận với h theo hệ số 20, Dũng nói đúng.","en":"Cuboid volume is V = base area · h = 20h, which has the form y = ax with a = 20. Thus V is directly proportional to h with constant 20."}),
        q("prism-faces-tt5", "m7-prisms", 1,
          {"vi":"Ghi tên từng mặt của một khối lăng trụ đứng đáy tứ giác lên các tấm thẻ giống nhau (mỗi mặt một thẻ) rồi bỏ vào hộp. Rút ngẫu nhiên 1 thẻ. Xác suất rút được thẻ ghi một mặt đáy là bao nhiêu?","en":"Each face of a right quadrilateral prism is written on a separate identical card and placed in a box. One card is drawn at random. What is the probability of drawing a base?"},
          {"vi":"1/3","en":"1/3"},
          [{"vi":"1/6","en":"1/6","loi":{"vi":"Cách này chỉ tính một mặt đáy thay vì đủ cả hai mặt đáy của lăng trụ. Con hãy đếm lại số mặt đáy của khối lăng trụ đứng.","en":"This counts only one base instead of both bases of the prism. Recount how many bases a right prism has."}},
            {"vi":"1/2","en":"1/2","loi":{"vi":"Cách này lấy số mặt đáy chia cho số mặt bên thay vì chia cho tổng số mặt. Con hãy cộng cả mặt đáy và mặt bên để tìm tổng số thẻ.","en":"This divides bases by lateral faces instead of total faces. Add bases and lateral faces to get the total number of cards."}},
            {"vi":"2/3","en":"2/3","loi":{"vi":"Số này là xác suất rút được thẻ ghi mặt bên. Con hãy đọc kĩ xem đề bài hỏi mặt đáy hay mặt bên.","en":"This is the probability of drawing a lateral face. Read carefully whether the question asks for a base or a lateral face."}}],
          {"vi":"Lăng trụ đứng tứ giác có 4 mặt bên và 2 mặt đáy, tổng cộng 6 mặt. Xác suất rút được thẻ ghi một mặt đáy là 2/6 = 1/3.","en":"A right quadrilateral prism has 4 lateral faces and 2 bases, 6 faces in total. The probability of drawing a base is 2/6 = 1/3."}),
        q("prism-faces-tt6", "m7-prisms", 3,
          {"vi":"Một lăng trụ đứng có đáy là đa giác n cạnh (n lớn hơn 2). Để tìm tổng số mặt và số cạnh của lăng trụ khi n = 5, bạn An làm theo sơ đồ sau. Bước nào sai?","en":"A right prism has an n-sided polygon base (n greater than 2). To find the total number of faces and edges when n = 5, An follows this chart. Which step is wrong?"},
          {"vi":"Không có bước nào sai","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy thử với lăng trụ đáy tam giác (n = 3) và tứ giác (n = 4) xem số mặt có luôn bằng số cạnh đáy cộng 2 không.","en":"Test with a triangular prism (n = 3) and quadrilateral prism (n = 4) to see if faces always equal n + 2."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Con hãy đếm riêng ba nhóm cạnh của lăng trụ: đáy trên, đáy dưới và các cạnh bên, rồi kiểm tra với n = 5.","en":"Count the three edge groups separately: top base, bottom base and lateral edges, then test with n = 5."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Con hãy kiểm tra lại phép cộng tổng số mặt và số cạnh ở bước cuối bằng cách đếm ngược lại.","en":"Recheck the final addition of faces and edges by subtracting back."}}],
          {"vi":"Lăng trụ đáy n cạnh có n + 2 mặt và 3n cạnh. Khi n = 5 có 7 mặt và 15 cạnh, tổng là 22. Cả ba bước đều đúng.","en":"An n-sided prism has n + 2 faces and 3n edges. For n = 5, that is 7 faces and 15 edges, totalling 22. All three steps are right."},
          {"loai":"day","o":[{"vi":"B1: Mặt: n + 2 = 7","en":"S1: Faces: n + 2 = 7"},{"vi":"B2: Cạnh: 3n = 15","en":"S2: Edges: 3n = 15"},{"vi":"B3: Tổng: 7 + 15 = 22","en":"S3: Total: 7 + 15 = 22"}],"alt":{"vi":"Sơ đồ 3 bước: B1 Mặt: n + 2 = 7; B2 Cạnh: 3n = 15; B3 Tổng: 7 + 15 = 22.","en":"A 3-step chart: S1 Faces: n + 2 = 7; S2 Edges: 3n = 15; S3 Total: 7 + 15 = 22."}}),
        q("prism-volume-tt5", "m7-prisms", 0,
          {"vi":"Một khối lăng trụ đứng đáy tam giác vuông có hai cạnh góc vuông dài 6 cm và 8 cm. Chiều cao h (cm) của lăng trụ bằng giá trị của đa thức A(x) = x² − x + 4 tại x = −2. Thể tích khối lăng trụ là bao nhiêu?","en":"A right prism has a right-triangle base with legs 6 cm and 8 cm. Its height h (cm) equals A(−2) where A(x) = x² − x + 4. What is the prism's volume?"},
          {"vi":"240 cm³","en":"240 cm³"},
          [{"vi":"480 cm³","en":"480 cm³","loi":{"vi":"Cách này quên chia 2 khi tính diện tích mặt đáy tam giác vuông. Con hãy tính lại diện tích tam giác đáy trước khi nhân chiều cao.","en":"This forgets to divide by 2 for the right-triangle base area. Recalculate the base area before multiplying by height."}},
            {"vi":"48 cm³","en":"48 cm³","loi":{"vi":"Cách này tính sai dấu khi bình phương số âm ở bước tìm chiều cao h. Con hãy đặt số −2 trong ngoặc rồi tính lại A(−2).","en":"This gets the sign wrong when squaring −2 to find height h. Put −2 in brackets and recompute A(−2)."}},
            {"vi":"144 cm³","en":"144 cm³","loi":{"vi":"Cách này sai dấu ở hạng tử −x khi thay x = −2. Con hãy nhớ trừ một số âm trở thành phép tính gì.","en":"This gets the sign wrong in −x when x = −2. Recall what subtracting a negative number becomes."}}],
          {"vi":"Chiều cao h = (−2)² − (−2) + 4 = 4 + 2 + 4 = 10 cm. Diện tích đáy là (6 · 8) : 2 = 24 cm², nên thể tích V = 24 · 10 = 240 cm³.","en":"Height h = (−2)² − (−2) + 4 = 4 + 2 + 4 = 10 cm. Base area is (6 · 8) ÷ 2 = 24 cm², so volume V = 24 · 10 = 240 cm³."}),
        q("prism-volume-tt6", "m7-prisms", 2,
          {"vi":"Bảng ghi hai cạnh góc vuông đáy và chiều cao của bốn khối gỗ lăng trụ đứng tam giác vuông. Khối lượng gỗ tỉ lệ thuận với thể tích: cứ 1 cm³ nặng 2 g (giả sử). Khối nào có thể tích ít nhất 50 cm³ và nặng không quá 130 g?","en":"The table lists the right-triangle base legs and height of four wooden prisms. Mass is proportional to volume: 1 cm³ weighs 2 g. Which block has volume at least 50 cm³ and mass at most 130 g?"},
          {"vi":"Khối B","en":"Block B"},
          [{"vi":"Khối A","en":"Block A","loi":{"vi":"Khối này đủ nhẹ nhưng thể tích chưa đạt mức tối thiểu. Con hãy tính lại diện tích tam giác đáy nhân với chiều cao.","en":"This block is light enough, but its volume is below the minimum. Recalculate base triangle area times height."}},
            {"vi":"Khối C","en":"Block C","loi":{"vi":"Khối này đạt thể tích nhưng khối lượng vượt quá giới hạn. Con hãy nhân thể tích với 2 g/cm³ để kiểm tra khối lượng.","en":"This block meets the volume condition, but is too heavy. Multiply the volume by 2 g/cm³ to check its mass."}},
            {"vi":"Khối D","en":"Block D","loi":{"vi":"Khối này nặng hơn giới hạn cho phép. Con hãy tìm mức thể tích tối đa ứng với 130 g trước rồi đối chiếu từng khối.","en":"This block exceeds the mass limit. Find the maximum volume allowed for 130 g and compare each block."}}],
          {"vi":"Nặng không quá 130 g nghĩa là thể tích không quá 130 : 2 = 65 cm³. Khối B có V = (4 · 5 : 2) · 6 = 60 cm³ và nặng 120 g, đạt cả hai điều kiện.","en":"Mass at most 130 g means volume at most 130 ÷ 2 = 65 cm³. Block B has V = (4 · 5 ÷ 2) · 6 = 60 cm³ and mass 120 g, meeting both conditions."},
          {"loai":"bang","cot":[{"vi":"Khối","en":"Block"},{"vi":"Cạnh 1","en":"Leg 1"},{"vi":"Cạnh 2","en":"Leg 2"},{"vi":"Cao","en":"Hgt"}],"hang":[["A","3 cm","4 cm","5 cm"],["B","4 cm","5 cm","6 cm"],["C","4 cm","6 cm","7 cm"],["D","3 cm","6 cm","8 cm"]],"alt":{"vi":"Bảng 4 khối (cm): A đáy 3 và 4 cao 5; B đáy 4 và 5 cao 6; C đáy 4 và 6 cao 7; D đáy 3 và 6 cao 8.","en":"Table of 4 blocks (cm): A legs 3, 4 height 5; B legs 4, 5 height 6; C legs 4, 6 height 7; D legs 3, 6 height 8."}}),
        q("prism-lateral-tt5", "m7-prisms", 2,
          {"vi":"Một chiếc hộp hình hộp chữ nhật có kích thước như hình. Biết cứ 12 cm² giấy màu giá 3 000 đồng (giả sử). Nếu dán giấy kín bốn mặt bên chiếc hộp thì hết bao nhiêu tiền?","en":"A cuboid box has dimensions as shown. Coloured paper costs 3 000 dong per 12 cm². How much does paper cost to cover the four lateral faces of the box?"},
          {"vi":"15 000 đồng","en":"15 000 dong"},
          [{"vi":"18 000 đồng","en":"18 000 dong","loi":{"vi":"Cách này tính thể tích chiếc hộp thay vì diện tích bốn mặt bên. Con hãy dùng công thức chu vi đáy nhân chiều cao trước khi lập tỉ lệ thức.","en":"This uses the box's volume instead of its lateral area. Find base perimeter times height before setting up the proportion."}},
            {"vi":"7 500 đồng","en":"7 500 dong","loi":{"vi":"Cách này mới tính nửa chu vi đáy nhân chiều cao nên thiếu hai mặt bên. Con hãy nhớ đáy hình chữ nhật có đủ bốn cạnh.","en":"This uses half the base perimeter times height, covering only two faces. Remember a rectangular base has four sides."}},
            {"vi":"6 000 đồng","en":"6 000 dong","loi":{"vi":"Cách này tính diện tích một mặt đáy thay cho bốn mặt bên. Con hãy kiểm tra lại công thức diện tích xung quanh hình hộp.","en":"This calculates one base area instead of the four lateral faces. Recheck the cuboid lateral area formula."}}],
          {"vi":"Diện tích xung quanh hộp là 2 · (6 + 4) · 3 = 60 cm². Lập tỉ lệ thức 12/3 000 = 60/x, nhân chéo được x = 60 · 3 000 : 12 = 15 000 đồng.","en":"Lateral area is 2 · (6 + 4) · 3 = 60 cm². From 12/3 000 = 60/x, cross-multiplying gives x = 60 · 3 000 ÷ 12 = 15 000 dong."},
          {"loai":"hop","dai":6,"rong":4,"cao":3,"donVi":{"vi":"cm","en":"cm"},"alt":{"vi":"Hình hộp chữ nhật dài 6 cm, rộng 4 cm và cao 3 cm.","en":"A cuboid of length 6 cm, width 4 cm and height 3 cm."}}),
        q("prism-lateral-tt6", "m7-prisms", 0,
          {"vi":"Một hình lập phương cạnh x (cm, x dương). Bạn Hà viết biểu thức tổng diện tích xung quanh và diện tích hai đáy là 4x² + 2x² rồi rút gọn thành 6x⁴. Bạn Hà rút gọn sai ở đâu?","en":"A cube has edge x (cm, x positive). Ha writes the sum of its lateral area and two bases as 4x² + 2x² and simplifies it to 6x⁴. What is Ha's mistake?"},
          {"vi":"Cộng luôn số mũ; đúng ra giữ nguyên phần biến thành 6x²","en":"Added the exponents; keeping the variable part gives 6x²"},
          [{"vi":"Hà không sai, vì 4 + 2 = 6 và 2 + 2 = 4","en":"Ha is right, since 4 + 2 = 6 and 2 + 2 = 4","loi":{"vi":"Con hãy thử thay x = 2 vào 4x² + 2x² và vào 6x⁴ xem hai kết quả có khớp nhau không.","en":"Try substituting x = 2 into both 4x² + 2x² and 6x⁴ to see if they match."}},
            {"vi":"Diện tích xung quanh lập phương chỉ là 2x² nên tổng là 4x²","en":"A cube's lateral area is 2x², so the total is 4x²","loi":{"vi":"Cách này đếm thiếu mặt bên của hình lập phương. Con hãy nhớ hình lập phương có bao nhiêu mặt bên và bao nhiêu mặt đáy.","en":"This undercounts the cube's lateral faces. Recall how many lateral faces and bases a cube has."}},
            {"vi":"Hai đơn thức 4x² và 2x² không thể cộng gọn với nhau","en":"The monomials 4x² and 2x² cannot be combined","loi":{"vi":"Hai đơn thức này có cùng bậc và cùng biến nên hoàn toàn cộng gọn được bằng cách cộng hệ số.","en":"These two monomials have the same variable and degree, so they can be combined by adding their coefficients."}}],
          {"vi":"Hình lập phương có 4 mặt bên (4x²) và 2 mặt đáy (2x²). Khi cộng hai đơn thức cùng bậc, ta cộng hệ số và giữ nguyên luỹ thừa: 4x² + 2x² = 6x².","en":"A cube has 4 lateral faces (4x²) and 2 bases (2x²). Adding like monomials keeps the exponent: 4x² + 2x² = 6x²."})
      ]
    },
    {
      id: "toan7-kh-da-thuc-xac-suat", title: {"vi":"Toán 7 · Ghép hai bài: biểu thức, đa thức và xác suất","en":"Maths 7 · Two lessons in one: expressions, polynomials and chance"}, goal: GOAL,
      levels: [
        lv("aexpr-words", "Từ lời văn đến biểu thức", "From words to an expression"),
        lv("poly-value", "Thay số âm vào đa thức", "Putting a negative number into a polynomial"),
        lv("poly-collect", "Thu gọn, sắp xếp, tìm bậc", "Collect, order, find the degree"),
        lv("poly-root", "Nghiệm của đa thức", "Roots of a polynomial"),
        lv("prob-kind", "Biến cố chắc chắn, không thể, ngẫu nhiên", "Certain, impossible and random events"),
        lv("prob-value", "Xác suất với các phần bằng nhau", "Probability from equal parts")
      ],
      questions: [
        q("aexpr-words-tt5", "m7-algebraic-expressions", 3,
          {"vi":"Một nhóm 5 công nhân (năng suất như nhau) dự kiến làm xong một công việc trong 12 giờ (giả sử). Biểu thức đại số biểu thị số giờ làm xong việc đó khi có x công nhân cùng làm là gì?","en":"A team of 5 workers (working at the same rate) expects to finish a job in 12 hours. What algebraic expression gives the hours needed when x workers do the job?"},
          {"vi":"60/x","en":"60/x"},
          [{"vi":"12x","en":"12x","loi":{"vi":"Biểu thức này làm số giờ tăng lên khi có nhiều công nhân hơn. Con thử thay x = 5 vào xem có ra đúng 12 giờ không.","en":"This makes the hours increase as more workers join. Substitute x = 5 to check if it gives 12 hours."}},
            {"vi":"60x","en":"60x","loi":{"vi":"Số người và số giờ tỉ lệ nghịch chứ không tỉ lệ thuận. Con thử thay x = 10 công nhân xem thời gian phải tăng hay giảm.","en":"Workers and hours are inversely proportional, not directly. Test x = 10 to see if time should rise or fall."}},
            {"vi":"60 − x","en":"60 − x","loi":{"vi":"Cách này dùng phép trừ thay cho phép chia. Con thử thay x = 5 vào biểu thức này xem có khớp 12 giờ không.","en":"This subtracts instead of dividing. Substitute x = 5 into this expression to see if it gives 12 hours."}}],
          {"vi":"Số công nhân và số giờ tỉ lệ nghịch theo hệ số 5 · 12 = 60. Do đó với x công nhân, số giờ làm xong việc là 60/x.","en":"Workers and hours are inversely proportional with constant 5 · 12 = 60. Hence x workers need 60/x hours."}),
        q("aexpr-words-tt6", "m7-algebraic-expressions", 1,
          {"vi":"Biểu thức nào trong bảng vừa diễn đạt đúng lời văn 'hai lần hiệu của x và 3', vừa nhận x = 3 làm nghiệm?","en":"Which expression in the table both represents 'twice the difference of x and 3' and has x = 3 as a root?"},
          {"vi":"Biểu thức A","en":"Expression A"},
          [{"vi":"Biểu thức B","en":"Expression B","loi":{"vi":"Biểu thức này thiếu dấu ngoặc nên chỉ nhân 2 với x và cũng không bằng 0 khi x = 3. Con thử thay x = 3 vào kiểm tra.","en":"This lacks brackets so only x is doubled, and it is not 0 at x = 3. Substitute x = 3 to check."}},
            {"vi":"Biểu thức C","en":"Expression C","loi":{"vi":"Biểu thức này dùng phép cộng (tổng) thay cho phép trừ (hiệu). Con thử thay x = 3 vào xem kết quả có bằng 0 không.","en":"This uses a sum instead of a difference. Substitute x = 3 to see if it equals 0."}},
            {"vi":"Biểu thức D","en":"Expression D","loi":{"vi":"Biểu thức này nhận x = 3 làm nghiệm nhưng lại viết bình phương của hiệu thay vì hai lần hiệu. Con thử kiểm tra tại x = 5.","en":"This has x = 3 as a root, but squares the difference instead of doubling it. Test with x = 5."}}],
          {"vi":"'Hai lần hiệu của x và 3' phải đặt hiệu trong ngoặc là 2(x − 3). Thay x = 3 vào được 2(3 − 3) = 0 nên Biểu thức A đạt cả hai điều kiện.","en":"'Twice the difference of x and 3' needs brackets: 2(x − 3). At x = 3, 2(3 − 3) = 0, so Expression A meets both conditions."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Biểu thức","en":"Expression"}],"hang":[["A","2(x − 3)"],["B","2x − 3"],["C","2(x + 3)"],["D","(x − 3)²"]],"alt":{"vi":"Bảng 4 biểu thức: A là 2(x − 3); B là 2x − 3; C là 2(x + 3); D là (x − 3)².","en":"Table of 4 expressions: A is 2(x − 3); B is 2x − 3; C is 2(x + 3); D is (x − 3)²."}}),
        q("poly-value-tt5", "m7-polynomial", 1,
          {"vi":"Lập đa thức biểu thị hiệu của bình phương biến x và hai lần biến x, rồi cộng thêm 5. Tính giá trị của đa thức đó tại x = −3.","en":"Write the polynomial for the difference between the square of x and twice x, then add 5. Find its value at x = −3."},
          {"vi":"20","en":"20"},
          [{"vi":"2","en":"2","loi":{"vi":"Cách này thiếu ngoặc khi bình phương số âm nên tính (−3)² thành số âm. Con hãy đặt số âm trong ngoặc trước khi tính luỹ thừa.","en":"This omits brackets when squaring a negative number, making (−3)² negative. Put negative numbers in brackets before squaring."}},
            {"vi":"8","en":"8","loi":{"vi":"Cách này nhầm dấu khi nhân hai số âm ở hạng tử bậc nhất. Con hãy kiểm tra lại tích −2 · (−3) mang dấu gì.","en":"This miscalculates the sign when multiplying two negative numbers. Check the sign of −2 · (−3)."}},
            {"vi":"−10","en":"−10","loi":{"vi":"Cách này sai dấu ở cả hai hạng tử chứa x. Con hãy tính riêng (−3)² và −2 · (−3) rồi cộng với 5.","en":"This gets the sign wrong in both x-terms. Compute (−3)² and −2 · (−3) separately, then add 5."}}],
          {"vi":"Đa thức cần lập là x² − 2x + 5. Thay x = −3: (−3)² − 2 · (−3) + 5 = 9 + 6 + 5 = 20.","en":"The polynomial is x² − 2x + 5. At x = −3: (−3)² − 2 · (−3) + 5 = 9 + 6 + 5 = 20."}),
        q("poly-value-tt6", "m7-polynomial", 3,
          {"vi":"Hộp có 4 thẻ giống nhau ghi các số −2; −1; 1; 2. Rút ngẫu nhiên 1 thẻ lấy số x thay vào Q(x) = x² + 2x. Bạn Chi nói xác suất để Q(x) nhận giá trị dương bằng 3/4. Chi nói đúng hay sai?","en":"A box has 4 identical cards labelled −2, −1, 1 and 2. One card x is drawn at random and substituted into Q(x) = x² + 2x. Chi says the probability that Q(x) is positive is 3/4. Is Chi right or wrong?"},
          {"vi":"Sai, vì chỉ có 2 thẻ cho kết quả dương nên xác suất là 1/2","en":"Wrong, as only 2 cards give a positive value, so probability is 1/2"},
          [{"vi":"Đúng, vì chỉ có thẻ −1 cho kết quả âm nên xác suất là 3/4","en":"Right, as only −1 gives a negative value, so probability is 3/4","loi":{"vi":"Cách này tính cả kết quả bằng 0 là số dương. Con hãy thay x = −2 vào Q(x) rồi kiểm tra xem số 0 có phải số dương không.","en":"This counts 0 as a positive number. Substitute x = −2 into Q(x) and check whether 0 is positive."}},
            {"vi":"Sai, vì cả 4 thẻ đều cho kết quả dương nên xác suất là 1","en":"Wrong, as all 4 cards give positive values, so probability is 1","loi":{"vi":"Cách này nhầm dấu khi thay số âm vào hạng tử 2x. Con hãy tính lần lượt Q(−2) và Q(−1) cẩn thận.","en":"This gets the sign wrong when substituting negative numbers into 2x. Recompute Q(−2) and Q(−1) carefully."}},
            {"vi":"Sai, vì chỉ có thẻ 2 cho kết quả dương nên xác suất là 1/4","en":"Wrong, as only card 2 gives a positive value, so probability is 1/4","loi":{"vi":"Cách này bỏ sót một giá trị x dương làm Q(x) lớn hơn 0. Con hãy tính đủ giá trị của Q(x) với cả 4 tấm thẻ.","en":"This misses a positive card that makes Q(x) positive. Evaluate Q(x) for all 4 cards."}}],
          {"vi":"Thay từng thẻ: Q(−2) = 0, Q(−1) = −1, Q(1) = 3, Q(2) = 8. Chỉ có 2 trong 4 thẻ cho giá trị dương (0 không phải số dương), nên xác suất là 2/4 = 1/2.","en":"Testing each card: Q(−2) = 0, Q(−1) = −1, Q(1) = 3, Q(2) = 8. Only 2 of 4 cards give positive values (0 is not positive), so the probability is 2/4 = 1/2."}),
        q("poly-collect-tt5", "m7-polynomial", 0,
          {"vi":"Một hình hộp chữ nhật có đáy dài x² + 2x (cm), rộng 3x − x² + 4 (cm) và chiều cao 2 cm (giả sử các cạnh đều dương). Đa thức thu gọn biểu thị diện tích xung quanh hình hộp (cm²) là gì?","en":"A cuboid has base length x² + 2x (cm), width 3x − x² + 4 (cm) and height 2 cm (all edges positive). What is the simplified polynomial for its lateral area (cm²)?"},
          {"vi":"20x + 16","en":"20x + 16"},
          [{"vi":"10x + 8","en":"10x + 8","loi":{"vi":"Cách này quên nhân 2 khi tính chu vi mặt đáy hình chữ nhật. Con thử thay x = 1 để so kết quả với công thức Sxq = 2(dài + rộng) · cao.","en":"This forgets the factor of 2 in the base perimeter. Test with x = 1 using Sxq = 2(length + width) · height."}},
            {"vi":"8x² + 20x + 16","en":"8x² + 20x + 16","loi":{"vi":"Cách này cộng nhầm dấu của hai hạng tử bậc 2 khi thu gọn tổng chiều dài và chiều rộng. Con hãy gom x² với −x² lại xem còn mấy.","en":"This miscombines the signs of the x² terms. Combine x² and −x² carefully."}},
            {"vi":"5x + 4","en":"5x + 4","loi":{"vi":"Biểu thức này mới là nửa chu vi mặt đáy, chưa nhân 2 và chưa nhân chiều cao. Con hãy tính đủ diện tích bốn mặt bên.","en":"This is only half the base perimeter, without doubling or multiplying by height. Include both factors for lateral area."}}],
          {"vi":"Nửa chu vi đáy là (x² + 2x) + (3x − x² + 4) = 5x + 4. Diện tích xung quanh là 2 · (5x + 4) · 2 = 4 · (5x + 4) = 20x + 16 (cm²).","en":"Half the base perimeter is (x² + 2x) + (3x − x² + 4) = 5x + 4. Lateral area is 2 · (5x + 4) · 2 = 20x + 16 (cm²)."}),
        q("poly-collect-tt6", "m7-polynomial", 2,
          {"vi":"Bảng ghi bốn công thức liên hệ giữa y và x (chưa thu gọn). Công thức nào sau khi thu gọn cho thấy y tỉ lệ thuận với x và là đa thức bậc 1?","en":"The table shows four unsimplified formulas relating y to x. Which formula, after simplifying, shows that y is directly proportional to x with degree 1?"},
          {"vi":"Mẫu D","en":"Model D"},
          [{"vi":"Mẫu A","en":"Model A","loi":{"vi":"Sau khi thu gọn, đa thức này có bậc 1 nhưng vẫn còn hệ số tự do khác 0 nên không có dạng y = ax. Con hãy kiểm tra xem tỉ số y/x có không đổi không.","en":"After simplifying, this has degree 1 but a non-zero constant term, so it is not y = ax. Check whether y/x stays constant."}},
            {"vi":"Mẫu B","en":"Model B","loi":{"vi":"Đa thức này khử được hạng tử bậc 3 nhưng vẫn còn hằng số trừ ở cuối. Con hãy thử thay x = 1 và x = 2 để kiểm tra tỉ số y/x.","en":"The x³ terms cancel, but a constant term remains. Test x = 1 and x = 2 to check if y/x is constant."}},
            {"vi":"Mẫu C","en":"Model C","loi":{"vi":"Hai hạng tử bậc 2 ở công thức này cùng dấu nên không triệt tiêu nhau. Con hãy thu gọn lại cẩn thận rồi xem bậc của đa thức.","en":"The two x² terms share the same sign and do not cancel. Simplify carefully and check the degree."}}],
          {"vi":"Thu gọn Mẫu D: y = x² + 4x − x² + x = 5x. Đây là đa thức bậc 1 có hệ số tự do bằng 0 nên y tỉ lệ thuận với x.","en":"Simplifying Model D gives y = x² + 4x − x² + x = 5x, a degree-1 polynomial with zero constant term, so y is directly proportional to x."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Model"},{"vi":"Biểu thức y","en":"Formula y"}],"hang":[["A","2x²+x−2x²+5"],["B","x³+3x−x³−4"],["C","3x²−x+2x²+5"],["D","x²+4x−x²+x"]],"alt":{"vi":"Bảng 4 công thức: A là 2x²+x−2x²+5; B là x³+3x−x³−4; C là 3x²−x+2x²+5; D là x²+4x−x²+x.","en":"Table of 4 formulas: A is 2x²+x−2x²+5; B is x³+3x−x³−4; C is 3x²−x+2x²+5; D is x²+4x−x²+x."}}),
        q("poly-root-tt5", "m7-polynomial", 2,
          {"vi":"Một bể cá hình hộp chữ nhật dài 6 dm, rộng 5 dm đang chứa nước cao 3 dm (1 lít = 1 dm³). Khi xả đều 6 lít mỗi phút, nước còn lại sau t phút là V(t) = V₀ − 6t (lít), với V₀ là lượng nước ban đầu. Tìm nghiệm của V(t).","en":"A cuboid tank 6 dm by 5 dm holds water 3 dm deep (1 litre = 1 dm³). Draining at 6 litres per minute leaves V(t) = V₀ − 6t litres after t minutes, where V₀ is the initial volume. Find the root of V(t)."},
          {"vi":"t = 15","en":"t = 15"},
          [{"vi":"t = 11","en":"t = 11","loi":{"vi":"Cách này dùng diện tích xung quanh phần nước thay cho thể tích nước ban đầu. Con hãy tính lại V₀ bằng tích ba kích thước.","en":"This uses the lateral area of the water instead of its volume. Recalculate V₀ as the product of the three dimensions."}},
            {"vi":"t = 90","en":"t = 90","loi":{"vi":"Số này là lượng nước ban đầu V₀, chưa phải nghiệm làm V(t) bằng 0. Con hãy tìm giá trị t sao cho V₀ − 6t = 0.","en":"This is the initial volume V₀, not the root making V(t) = 0. Find t such that V₀ − 6t = 0."}},
            {"vi":"t = 6","en":"t = 6","loi":{"vi":"Cách này lấy luôn tốc độ xả nước làm nghiệm. Con thử thay t = 6 vào V(t) xem lượng nước còn lại có bằng 0 không.","en":"This takes the drain rate directly as the root. Substitute t = 6 into V(t) to check if the remaining water is 0."}}],
          {"vi":"Lượng nước ban đầu là V₀ = 6 · 5 · 3 = 90 dm³ = 90 lít, nên V(t) = 90 − 6t. Cho 90 − 6t = 0 ta được t = 15.","en":"Initial water volume is V₀ = 6 · 5 · 3 = 90 dm³ = 90 litres, so V(t) = 90 − 6t. Setting 90 − 6t = 0 gives t = 15."}),
        q("poly-root-tt6", "m7-polynomial", 0,
          {"vi":"Hộp có 3 thẻ giống nhau ghi các số −2; 0; 3. Rút ngẫu nhiên 1 thẻ. Bạn Nam nói biến cố 'số trên thẻ là nghiệm của đa thức M(x) = x² + 5' là biến cố ngẫu nhiên. Nam nói đúng hay sai?","en":"A box holds 3 identical cards labelled −2, 0 and 3. One card is drawn at random. Nam says the event 'the card number is a root of M(x) = x² + 5' is a random event. Is Nam right or wrong?"},
          {"vi":"Sai, vì đa thức không có nghiệm nên đó là biến cố không thể","en":"Wrong, as the polynomial has no roots so the event is impossible"},
          [{"vi":"Đúng, vì rút thẻ là ngẫu nhiên nên biến cố nào cũng ngẫu nhiên","en":"Right, as drawing a card is random so every event is random","loi":{"vi":"Trong trò rút thẻ vẫn có biến cố không bao giờ xảy ra. Con hãy thay từng số trên thẻ vào M(x) xem có số nào làm M(x) = 0 không.","en":"A random draw can still have an impossible event. Substitute each card number into M(x) to see if any gives 0."}},
            {"vi":"Sai, vì thẻ 0 là nghiệm nên đó là biến cố chắc chắn","en":"Wrong, as 0 is a root so the event is certain","loi":{"vi":"Con thử thay x = 0 vào M(x) = x² + 5 xem kết quả có bằng 0 không. Nghiệm là số làm đa thức bằng 0.","en":"Try substituting x = 0 into M(x) = x² + 5 to check if it equals 0. A root must make the polynomial equal 0."}},
            {"vi":"Đúng, vì −2 hoặc 3 có thể làm đa thức bằng 0","en":"Right, as −2 or 3 can make the polynomial equal 0","loi":{"vi":"Bình phương của mọi số thực đều không âm, cộng thêm 5 thì luôn lớn hơn 0. Con thử tính trực tiếp M(−2) và M(3).","en":"The square of any number is non-negative, so adding 5 is always positive. Compute M(−2) and M(3) directly."}}],
          {"vi":"Vì x² không âm nên x² + 5 luôn lớn hơn hoặc bằng 5, đa thức M(x) không có nghiệm nào (M(−2) = 9, M(0) = 5, M(3) = 14). Do đó biến cố là không thể, Nam nói sai.","en":"Since x² is non-negative, x² + 5 is at least 5, so M(x) has no roots (M(−2) = 9, M(0) = 5, M(3) = 14). The event is impossible, so Nam is wrong."}),
        q("prob-kind-tt5", "m7-probability", 3,
          {"vi":"Một tam giác đã biết hai góc bằng 55° và 65°. Hộp có 4 thẻ giống nhau ghi các số đo 40°; 50°; 70°; 80°. Rút ngẫu nhiên 1 thẻ làm góc thứ ba. Biến cố 'ba góc tạo thành một tam giác' là biến cố gì?","en":"Two angles of a triangle are 55° and 65°. A box holds 4 identical cards labelled 40°, 50°, 70° and 80°. One card is drawn for the third angle. What type of event is 'the three angles form a triangle'?"},
          {"vi":"Biến cố không thể","en":"Impossible event"},
          [{"vi":"Biến cố ngẫu nhiên","en":"Random event","loi":{"vi":"Cách này chưa tính chính xác góc thứ ba cần có. Con hãy lấy 180° trừ tổng hai góc đã biết rồi đối chiếu với 4 thẻ trong hộp.","en":"This has not found the exact third angle required. Subtract the two given angles from 180° and check the 4 cards."}},
            {"vi":"Biến cố chắc chắn","en":"Certain event","loi":{"vi":"Không phải góc nhọn nào cũng ghép được thành tam giác. Con hãy cộng thử từng thẻ với hai góc đã cho xem tổng có bằng 180° không.","en":"Not every acute angle completes a triangle. Add each card to the two given angles to check if the sum reaches 180°."}},
            {"vi":"Biến cố đồng khả năng","en":"Equally likely event","loi":{"vi":"Đồng khả năng dùng để so sánh nhiều biến cố có khả năng như nhau, không phải một trong ba loại biến cố. Con hãy xem biến cố này có xảy ra được không.","en":"Equally likely compares multiple events, rather than classifying one event. Check whether this event can happen at all."}}],
          {"vi":"Góc thứ ba của tam giác phải bằng 180° − (55° + 65°) = 60°. Trong hộp không có thẻ 60°, nên đây là biến cố không thể.","en":"The third angle must be 180° − (55° + 65°) = 60°. Since there is no 60° card in the box, this is an impossible event."}),
        q("prob-kind-tt6", "m7-probability", 1,
          {"vi":"Ghi tên từng mặt của một khối lăng trụ đứng tam giác lên 5 thẻ giống nhau (mỗi mặt một thẻ) rồi rút ngẫu nhiên 1 thẻ. Bạn Linh nói biến cố 'rút được thẻ ghi mặt hình chữ nhật' là biến cố chắc chắn. Linh sai ở đâu?","en":"Each face of a right triangular prism is written on one of 5 identical cards and 1 card is drawn at random. Linh says 'drawing a rectangular face' is a certain event. What is Linh's mistake?"},
          {"vi":"Quên 2 mặt đáy là hình tam giác nên đây là biến cố ngẫu nhiên","en":"Forgot the 2 triangular bases, so it is a random event"},
          [{"vi":"Linh không sai, vì mọi mặt của lăng trụ đứng đều là hình chữ nhật","en":"Linh is right, as every face of a right prism is a rectangle","loi":{"vi":"Chỉ các mặt bên của lăng trụ đứng mới là hình chữ nhật. Con hãy nhớ lại hình dạng của hai mặt đáy lăng trụ đứng tam giác.","en":"Only the lateral faces of a right prism are rectangles. Recall the shape of the two bases of a triangular prism."}},
            {"vi":"Lăng trụ tam giác chỉ có mặt tam giác nên đây là biến cố không thể","en":"A triangular prism has only triangular faces, so it is impossible","loi":{"vi":"Cách này nhầm mặt bên của lăng trụ thành hình tam giác. Con hãy đếm xem lăng trụ đứng tam giác có mấy mặt bên hình chữ nhật.","en":"This mistakes the lateral faces for triangles. Count how many rectangular lateral faces a right triangular prism has."}},
            {"vi":"Linh không sai, vì 3 mặt chữ nhật chiếm phần lớn trong 5 thẻ","en":"Linh is right, as 3 rectangular faces are the majority of 5 cards","loi":{"vi":"Biến cố chắc chắn phải xảy ra ở mọi kết quả có thể, không chỉ chiếm phần lớn. Con hãy xem có thể rút trúng mặt đáy không.","en":"A certain event must happen on every outcome, not just most. Check whether drawing a base is possible."}}],
          {"vi":"Lăng trụ đứng tam giác có 3 mặt bên hình chữ nhật và 2 mặt đáy hình tam giác. Vẫn có thể rút trúng thẻ mặt tam giác nên đây là biến cố ngẫu nhiên.","en":"A right triangular prism has 3 rectangular lateral faces and 2 triangular bases. Since a triangle card can be drawn, the event is random."}),
        q("prob-value-tt5", "m7-probability", 1,
          {"vi":"Biểu đồ hình quạt tròn ghi tỉ lệ số phiếu giống nhau của ba tổ trong hộp 50 phiếu (giả sử). Sau khi lấy bớt 10 phiếu của Tổ 3 ra ngoài, rút ngẫu nhiên 1 phiếu. Xác suất rút được phiếu của Tổ 1 là bao nhiêu?","en":"The pie chart shows the shares of 50 identical tickets from three groups in a box. After removing 10 tickets of Group 3, 1 ticket is drawn at random. What is the probability of drawing Group 1?"},
          {"vi":"1/4","en":"1/4"},
          [{"vi":"1/5","en":"1/5","loi":{"vi":"Số này là xác suất trước khi lấy bớt phiếu ra khỏi hộp. Con hãy tính lại tổng số phiếu còn lại trong hộp sau khi bớt 10 phiếu.","en":"This is the probability before removing any tickets. Recalculate the total number of tickets left in the box."}},
            {"vi":"1/3","en":"1/3","loi":{"vi":"Cách này chia đều cho 3 tổ dù số phiếu của ba tổ không bằng nhau. Con hãy tính đúng số phiếu của Tổ 1 và tổng phiếu còn lại.","en":"This splits equally among 3 groups even though they have unequal ticket counts. Find Group 1's tickets and the remaining total."}},
            {"vi":"1/40","en":"1/40","loi":{"vi":"Cách này chỉ tính cho 1 phiếu duy nhất thay vì toàn bộ số phiếu của Tổ 1. Con hãy tính Tổ 1 có bao nhiêu phiếu trong 50 phiếu ban đầu.","en":"This counts only 1 ticket instead of all of Group 1's tickets. Find how many tickets Group 1 has out of 50."}}],
          {"vi":"Số phiếu của Tổ 1 là 20% · 50 = 10 phiếu. Sau khi bớt 10 phiếu của Tổ 3, hộp còn 50 − 10 = 40 phiếu, nên xác suất rút được phiếu Tổ 1 là 10/40 = 1/4.","en":"Group 1 has 20% · 50 = 10 tickets. Removing 10 tickets leaves 50 − 10 = 40 tickets, so the probability is 10/40 = 1/4."},
          {"loai":"quat","phan":[{"so":20,"nhan":{"vi":"Tổ 1","en":"Group 1"}},{"so":30,"nhan":{"vi":"Tổ 2","en":"Group 2"}},{"so":50,"nhan":{"vi":"Tổ 3","en":"Group 3"}}],"alt":{"vi":"Biểu đồ hình quạt tròn gồm 3 phần: Tổ 1 chiếm 20%, Tổ 2 chiếm 30% và Tổ 3 chiếm 50%.","en":"A pie chart with 3 sectors: Group 1 is 20%, Group 2 is 30% and Group 3 is 50%."}}),
        q("prob-value-tt6", "m7-probability", 3,
          {"vi":"Bảng ghi tổng số bi giống cỡ và tỉ lệ bi đỏ : bi xanh trong bốn túi. Túi nào có ít nhất 10 viên bi đỏ và xác suất rút ngẫu nhiên 1 bi được bi đỏ đúng bằng 1/4?","en":"The table shows total identical marbles and the red : blue ratio in four bags. Which bag has at least 10 red marbles and a 1/4 probability of drawing red?"},
          {"vi":"Túi B","en":"Bag B"},
          [{"vi":"Túi A","en":"Bag A","loi":{"vi":"Túi này đạt điều kiện về xác suất nhưng số viên bi đỏ chưa đạt mức tối thiểu. Con hãy chia tổng số bi theo tỉ lệ để kiểm tra lại.","en":"This bag meets the probability condition, but has too few red marbles. Share the total by the ratio to recheck."}},
            {"vi":"Túi C","en":"Bag C","loi":{"vi":"Cách này nhầm tỉ số hai phần (đỏ : xanh) với xác suất (đỏ trên tổng). Con hãy cộng cả hai số trong tỉ lệ để tìm tổng số phần.","en":"This mistakes the part-to-part ratio for the part-to-whole probability. Add both numbers in the ratio to find total parts."}},
            {"vi":"Túi D","en":"Bag D","loi":{"vi":"Túi này đủ số bi đỏ nhưng xác suất rút được bi đỏ lớn hơn yêu cầu. Con hãy tính tỉ số số phần đỏ trên tổng số phần.","en":"This bag has enough red marbles, but the probability of red is too high. Find red parts over total parts."}}],
          {"vi":"Ở Túi B, tỉ lệ đỏ : xanh là 1 : 3 nên tổng có 1 + 3 = 4 phần, xác suất rút đỏ là 1/4 và số bi đỏ là 40 : 4 = 10 viên (đạt ít nhất 10 viên).","en":"In Bag B, the 1 : 3 ratio has 4 parts, giving probability 1/4 and 40 ÷ 4 = 10 red marbles (at least 10)."},
          {"loai":"bang","cot":[{"vi":"Túi","en":"Bag"},{"vi":"Tổng bi","en":"Total"},{"vi":"Đỏ : Xanh","en":"Red:Blue"}],"hang":[["A","24","1 : 3"],["B","40","1 : 3"],["C","40","1 : 4"],["D","30","1 : 2"]],"alt":{"vi":"Bảng 4 túi bi: A tổng 24 tỉ lệ 1:3; B tổng 40 tỉ lệ 1:3; C tổng 40 tỉ lệ 1:4; D tổng 30 tỉ lệ 1:2.","en":"Table of 4 bags: A total 24 ratio 1:3; B total 40 ratio 1:3; C total 40 ratio 1:4; D total 30 ratio 1:2."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);
