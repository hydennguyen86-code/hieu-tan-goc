/* Bộ luyện Toán 7 ghép hai bài, phần 2: 17 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan37-ket-hop-2.test.js.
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
    'truc': function (h) {
      var n = (h.den - h.tu) * h.chia, x0 = 30, u = 340 / n, y = 66, s = ln(14, y, 384, y, INK, 2.5) + poly([[382, y - 7], [382, y + 7], [394, y]], INK), i, big, v;
      for (i = 0; i <= n; i++) {
        big = i % h.chia === 0; s += ln(x0 + i * u, y - (big ? 11 : 6), x0 + i * u, y + (big ? 11 : 6), INK, big ? 3 : 1.5, ' data-tick="' + i + '"');
        if (big) { v = h.tu + i / h.chia; s += tx(x0 + i * u, y + 36, v < 0 ? '−' + (-v) : String(v)); }
      }
      h.diem.forEach(function (d) { s += dot(x0 + d.vach * u, y, 6, RED, ' data-part="point"') + sw(x0 + d.vach * u, y - 20, d.nhan); });
      return [120, s];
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

  KL.toan7KetHop2Drills = [
    {
      id: "toan7-kh-huu-ti-luy-thua", title: {"vi":"Toán 7 · Ghép hai bài: số hữu tỉ và luỹ thừa","en":"Maths 7 · Two lessons in one: rational numbers and powers"}, goal: GOAL,
      levels: [
        lv("r-sign", "Dấu khi cộng, nhân số hữu tỉ", "Signs when adding or multiplying rational numbers"),
        lv("r-frac", "Cách cộng, nhân, chia phân số", "How to add, multiply and divide fractions"),
        lv("r-order", "So sánh số hữu tỉ trên trục số", "Comparing rational numbers on the number line"),
        lv("pow-sign", "Dấu của luỹ thừa có cơ số âm", "The sign of a power with a negative base"),
        lv("pow-rules", "Nhân, chia hai luỹ thừa cùng cơ số và luỹ thừa của luỹ thừa", "Multiplying and dividing powers of one base, and a power of a power"),
        lv("pow-value", "Cách tính giá trị của một luỹ thừa", "Working out the value of a power")
      ],
      questions: [
        q("r-sign-tt5", "m7-rational", 1,
          {"vi":"Tính giá trị của biểu thức (−2)³ · (3/4) + (−1,5).","en":"Evaluate the expression (−2)³ · (3/4) + (−1.5)."},
          {"vi":"−7,5","en":"−7.5"},
          [{"vi":"4,5","en":"4.5","loi":{"vi":"Cách này tính sai dấu của luỹ thừa cơ số âm mũ lẻ. Con hãy khai triển tích ba thừa số −2 rồi tính lại.","en":"This gets the sign of an odd power of a negative base wrong. Expand three factors of −2 and recompute."}},
            {"vi":"−4,5","en":"−4.5","loi":{"vi":"Cách này lấy hiệu hai phần số thay vì cộng hai số cùng dấu âm. Con hãy vẽ mũi tên trên trục số để kiểm tra.","en":"This subtracts the magnitudes instead of adding two negative numbers. Trace the arrows on a number line to check."}},
            {"vi":"7,5","en":"7.5","loi":{"vi":"Cách này dùng nhầm quy tắc dấu phép nhân cho phép cộng hai số âm. Hai mũi tên cùng đi sang trái kết thúc ở phía nào của 0?","en":"This applies the multiplication sign rule to adding two negatives. Two arrows moving left end on which side of 0?"}}],
          {"vi":"Tính luỹ thừa trước: (−2)³ = −8. Sau đó nhân (−8) · (3/4) = −6, rồi cộng hai số âm: −6 + (−1,5) = −7,5.","en":"Compute the power first: (−2)³ = −8. Then (−8) · (3/4) = −6, and adding two negatives gives −6 + (−1.5) = −7.5."}),
        q("r-sign-tt6", "m7-rational", 3,
          {"vi":"Để tính giá trị biểu thức −|−3,5| + (−2,5), bạn Hải làm theo sơ đồ sau. Hải sai ở bước nào?","en":"To evaluate −|−3.5| + (−2.5), Hai follows this chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy nhớ lại giá trị tuyệt đối là khoảng cách tới gốc 0 trên trục số, rồi tự tính tiếp phép cộng hai số sau đó.","en":"Recall that absolute value is distance from 0 on the number line, then recompute the final addition yourself."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy kiểm tra riêng từng bước: giá trị tuyệt đối của một số âm mang dấu gì, và cộng hai số âm trên trục số đi về phía nào.","en":"Check each step separately: what sign does an absolute value have, and which way does adding two negatives move on a number line?"}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con hãy vẽ trục số bắt đầu từ −3,5 rồi đi thêm −2,5 đơn vị xem điểm dừng nằm bên trái hay bên phải số 0.","en":"Start at −3.5 on a number line and move by −2.5 to see whether you land left or right of 0."}}],
          {"vi":"Bước 1 đúng vì |−3,5| = 3,5. Ở Bước 2, cộng hai số âm −3,5 + (−2,5) phải ra −6 (không phải +6), nên Bước 2 sai.","en":"Step 1 is right since |−3.5| = 3.5. In Step 2, −3.5 + (−2.5) = −6 (not +6), so Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"B1: |−3,5| = 3,5","en":"S1: |−3.5| = 3.5"},{"vi":"B2: −3,5 + (−2,5) = 6","en":"S2: −3.5 + (−2.5) = 6"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là |−3,5| = 3,5; B2 là −3,5 + (−2,5) = 6.","en":"2-step chart: S1 is |−3.5| = 3.5; S2 is −3.5 + (−2.5) = 6."}}),
        q("r-frac-tt5", "m7-rational", 0,
          {"vi":"Tam giác ABC cân tại A như hình có góc ở đáy B bằng 2/9 của 180°. Số đo góc ở đỉnh A là bao nhiêu độ?","en":"Isosceles triangle ABC (AB = AC) shown has base angle B equal to 2/9 of 180°. What is the measure of vertex angle A?"},
          {"vi":"100°","en":"100°"},
          [{"vi":"140°","en":"140°","loi":{"vi":"Cách này chỉ trừ đi một góc đáy mà quên tam giác cân có hai góc đáy bằng nhau. Con hãy cộng thử ba góc xem có bằng 180° không.","en":"This subtracts only one base angle and forgets the second equal base angle. Sum all three angles to check against 180°."}},
            {"vi":"40°","en":"40°","loi":{"vi":"Số đo này mới là góc ở đáy B, chưa phải góc ở đỉnh A. Con hãy dùng tổng ba góc tam giác để tính tiếp.","en":"This is only base angle B, not vertex angle A. Use the triangle angle sum to finish."}},
            {"vi":"70°","en":"70°","loi":{"vi":"Cách này nhầm 2/9 của 180° là góc ở đỉnh rồi chia đôi phần còn lại. Con hãy đọc lại đề xem góc nào bằng 2/9 của 180°.","en":"This treats 2/9 of 180° as the vertex angle and halves the rest. Reread which angle equals 2/9 of 180°."}}],
          {"vi":"Góc ở đáy B bằng (2/9) · 180° = 40°. Vì tam giác ABC cân tại A nên góc C = góc B = 40°, suy ra góc A = 180° − 40° − 40° = 100°.","en":"Base angle B is (2/9) · 180° = 40°. Since AB = AC, angle C = 40°, so angle A = 180° − 40° − 40° = 100°."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[100,40,40],"chu":["?","",""],"alt":{"vi":"Tam giác ABC cân tại A, góc A ghi dấu hỏi.","en":"Isosceles triangle ABC with vertex A marked with a question mark."}}),
        q("r-frac-tt6", "m7-rational", 2,
          {"vi":"Một tấm thẻ hình vuông có cạnh bằng (3/2)² cm. Bạn Lan tính diện tích tấm thẻ là 81/16 cm². Lan tính đúng hay sai?","en":"A square card has side length (3/2)² cm. Lan calculates its area as 81/16 cm². Is Lan right or wrong?"},
          {"vi":"Đúng, vì cạnh là 9/4 cm nên diện tích là 81/16 cm²","en":"Right, as the side is 9/4 cm giving area 81/16 cm²"},
          [{"vi":"Sai, vì cạnh là 6/4 cm nên diện tích là 9/4 cm²","en":"Wrong, as the side is 6/4 cm giving area 9/4 cm²","loi":{"vi":"Cách này nhân tử và mẫu với 2 thay vì bình phương cả tử lẫn mẫu. Con hãy viết (3/2)² thành tích hai phân số giống nhau.","en":"This multiplies numerator and denominator by 2 instead of squaring. Write (3/2)² as a product of two equal fractions."}},
            {"vi":"Sai, vì diện tích tấm thẻ bằng đúng 9/4 cm²","en":"Wrong, as the area of the card is just 9/4 cm²","loi":{"vi":"Số này mới là độ dài một cạnh hình vuông, chưa tính diện tích. Con cần nhân cạnh với chính nó để tìm diện tích.","en":"This is only the side length, not the area. Multiply the side by itself to get the area."}},
            {"vi":"Sai, vì diện tích tấm thẻ bằng 18/8 cm²","en":"Wrong, as the area of the card is 18/8 cm²","loi":{"vi":"Cách này nhân độ dài cạnh với 2 thay vì bình phương. Con hãy nhớ công thức diện tích hình vuông cạnh a.","en":"This multiplies the side by 2 instead of squaring it. Recall the area formula for a square of side a."}}],
          {"vi":"Độ dài cạnh là (3/2)² = 9/4 cm. Diện tích hình vuông là (9/4) · (9/4) = 81/16 cm², nên bạn Lan tính đúng.","en":"The side is (3/2)² = 9/4 cm. The area is (9/4) · (9/4) = 81/16 cm², so Lan is right."}),
        q("r-order-tt5", "m7-rational", 2,
          {"vi":"Một viên gạch hình vuông có diện tích 7 dm² (cạnh √7 dm). Trên trục số như hình (mỗi đơn vị chia 4 phần), điểm A biểu diễn số 11/4. Điểm √7 nằm ở đâu so với điểm A?","en":"A square tile has area 7 dm² (side √7 dm). On the number line shown (4 parts per unit), point A represents 11/4. Where does √7 lie relative to A?"},
          {"vi":"Nằm bên trái điểm A","en":"To the left of point A"},
          [{"vi":"Nằm bên phải điểm A","en":"To the right of point A","loi":{"vi":"Con hãy bình phương cả √7 và 11/4 rồi so sánh hai số dương đó để biết số nào lớn hơn.","en":"Square both √7 and 11/4 and compare those two positive values to see which is larger."}},
            {"vi":"Trùng đúng điểm A","en":"Exactly at point A","loi":{"vi":"Số 11/4 là số hữu tỉ còn √7 là số vô tỉ nên hai số không thể bằng nhau. Con hãy bình phương 11/4 để so sánh với 7.","en":"11/4 is rational while √7 is irrational, so they cannot be equal. Square 11/4 and compare with 7."}},
            {"vi":"Nằm bên phải điểm 3","en":"To the right of 3","loi":{"vi":"Con hãy so sánh 7 với 3² xem √7 lớn hơn hay nhỏ hơn 3.","en":"Compare 7 with 3² to check whether √7 is greater or less than 3."}}],
          {"vi":"Ta có (11/4)² = 121/16 = 7,5625 lớn hơn 7, nên √7 nhỏ hơn 11/4. Vì vậy trên trục số, √7 nằm bên trái điểm A.","en":"Since (11/4)² = 121/16 = 7.5625 is greater than 7, √7 is less than 11/4. Thus √7 lies to the left of point A."},
          {"loai":"truc","tu":0,"den":4,"chia":4,"diem":[{"vach":11,"nhan":{"vi":"A","en":"A"}}],"alt":{"vi":"Trục số từ 0 đến 4 chia 4 phần mỗi đơn vị; điểm A ở vạch 11 (tức 11/4).","en":"Number line from 0 to 4 with 4 parts per unit; point A is at tick 11 (11/4)."}}),
        q("r-order-tt6", "m7-rational", 0,
          {"vi":"Nhìn bảng bốn biểu thức luỹ thừa. Biểu thức nào có giá trị nằm giữa −1 và 0 trên trục số?","en":"Look at the table of four power expressions. Which expression has a value between −1 and 0 on the number line?"},
          {"vi":"Mẫu A","en":"Item A"},
          [{"vi":"Mẫu B","en":"Item B","loi":{"vi":"Biểu thức này có cơ số âm nhưng số mũ chẵn nên mang dấu dương, nằm bên phải số 0. Con hãy xét lại dấu từng mẫu.","en":"This has a negative base with an even exponent, so it is positive and lies right of 0. Recheck each sign."}},
            {"vi":"Mẫu C","en":"Item C","loi":{"vi":"Giá trị của mẫu này nhỏ hơn −1 vì tử lớn hơn mẫu. Con hãy tính giá trị phân số rồi đặt lên trục số.","en":"This value is less than −1 because its numerator exceeds its denominator. Evaluate the fraction and place it on a number line."}},
            {"vi":"Mẫu D","en":"Item D","loi":{"vi":"Giá trị của mẫu này nhỏ hơn −2 nên không nằm giữa −1 và 0. Con hãy tính độ lớn của từng phân số sau khi nâng luỹ thừa.","en":"This value is less than −2, not between −1 and 0. Compute the size of each power fraction."}}],
          {"vi":"Mẫu A cho (−1/2)³ = −1/8, nằm giữa −1 và 0. Mẫu B dương (1/4), còn Mẫu C (−27/8) và Mẫu D (−9/4) đều nhỏ hơn −1.","en":"Item A gives (−1/2)³ = −1/8, which lies between −1 and 0. Item B is positive (1/4), while C (−27/8) and D (−9/4) are below −1."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Item"},{"vi":"Biểu thức","en":"Expression"}],"hang":[["A","(−1/2)³"],["B","(−1/2)²"],["C","(−3/2)³"],["D","−(3/2)²"]],"alt":{"vi":"Bảng 4 mẫu: A là (−1/2)³, B là (−1/2)², C là (−3/2)³, D là −(3/2)².","en":"Table of 4 items: A is (−1/2)³, B is (−1/2)², C is (−3/2)³, D is −(3/2)²."}}),
        q("pow-sign-tt5", "m7-powers", 3,
          {"vi":"Sắp xếp ba số (−2)³, −3² và (−2)² theo thứ tự từ bé đến lớn trên trục số.","en":"Order the three numbers (−2)³, −3² and (−2)² from least to greatest on the number line."},
          {"vi":"−3², (−2)³, (−2)²","en":"−3², (−2)³, (−2)²"},
          [{"vi":"(−2)³, −3², (−2)²","en":"(−2)³, −3², (−2)²","loi":{"vi":"Cách này tính đúng ba số nhưng so sánh nhầm hai số âm. Trên trục số, số âm nào nằm xa gốc 0 hơn thì nhỏ hơn.","en":"This evaluates the powers right but misorders the two negatives. Farther left from 0 means smaller."}},
            {"vi":"(−2)³, (−2)², −3²","en":"(−2)³, (−2)², −3²","loi":{"vi":"Cách này coi −3² là số dương vì mũ chẵn. Dấu trừ không nằm trong ngoặc thì kết quả mang dấu gì?","en":"This treats −3² as positive because of the even exponent. Without brackets, what sign does −3² have?"}},
            {"vi":"−3², (−2)², (−2)³","en":"−3², (−2)², (−2)³","loi":{"vi":"Cách này nhầm dấu của cơ số âm mũ chẵn và mũ lẻ. Con hãy khai triển từng tích thừa số −2 để kiểm tra lại.","en":"This swaps the signs of even and odd powers of a negative base. Expand each product of −2 to check."}}],
          {"vi":"Ta có −3² = −9, (−2)³ = −8 và (−2)² = 4. Vì −9 nhỏ hơn −8 và −8 nhỏ hơn 4 nên thứ tự tăng dần là −3², (−2)³, (−2)².","en":"We have −3² = −9, (−2)³ = −8 and (−2)² = 4. Since −9 is below −8 and −8 is below 4, the order is −3², (−2)³, (−2)²."}),
        q("pow-sign-tt6", "m7-powers", 1,
          {"vi":"Để tính giá trị biểu thức |(−2)³| + (−3)², bạn Ngân làm theo sơ đồ sau. Ngân sai ở bước nào?","en":"To evaluate |(−2)³| + (−3)², Ngan follows this chart. Which step is wrong?"},
          {"vi":"Không có bước nào sai","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy khai triển riêng (−2) · (−2) · (−2) và (−3) · (−3) để kiểm tra lại dấu và giá trị ở từng luỹ thừa.","en":"Expand (−2) · (−2) · (−2) and (−3) · (−3) separately to recheck the sign and value of each power."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Con hãy nhớ giá trị tuyệt đối của một số âm bằng số đối dương của nó, rồi cộng lại hai số hạng.","en":"Recall that the absolute value of a negative number is its positive opposite, then add the two terms."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy tự tính từng luỹ thừa rồi lấy giá trị tuyệt đối trên giấy nháp và đối chiếu từng ô trong sơ đồ.","en":"Compute each power and the absolute value yourself on paper, then compare with each box in the chart."}}],
          {"vi":"Bước 1 đúng: (−2)³ = −8 và (−3)² = 9. Bước 2 đúng: |−8| + 9 = 8 + 9 = 17. Vậy Ngân không sai bước nào.","en":"Step 1 is right: (−2)³ = −8 and (−3)² = 9. Step 2 is right: |−8| + 9 = 8 + 9 = 17. So no step is wrong."},
          {"loai":"day","o":[{"vi":"B1: (−2)³=−8; (−3)²=9","en":"S1: (−2)³=−8; (−3)²=9"},{"vi":"B2: |−8| + 9 = 17","en":"S2: |−8| + 9 = 17"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là (−2)³ = −8 và (−3)² = 9; B2 là |−8| + 9 = 17.","en":"2-step chart: S1 is (−2)³ = −8 and (−3)² = 9; S2 is |−8| + 9 = 17."}}),
        q("pow-rules-tt5", "m7-powers", 1,
          {"vi":"Một khu đất hình vuông có diện tích bằng 2⁸ : 2² m². Độ dài cạnh khu đất đó là bao nhiêu mét?","en":"A square plot of land has an area of 2⁸ ÷ 2² m². What is the side length of the plot in metres?"},
          {"vi":"8 m","en":"8 m"},
          [{"vi":"32 m","en":"32 m","loi":{"vi":"Cách này chia đôi diện tích thay vì lấy căn bậc hai số học. Con thử bình phương 32 xem có bằng 2⁶ không.","en":"This halves the area instead of taking the square root. Square 32 to check whether it equals 2⁶."}},
            {"vi":"4 m","en":"4 m","loi":{"vi":"Cách này chia hai số mũ (8 : 2) thay vì trừ hai số mũ khi chia hai luỹ thừa cùng cơ số. Con hãy rút gọn lại 2⁸ : 2².","en":"This divides the exponents (8 ÷ 2) instead of subtracting them. Simplify 2⁸ ÷ 2² again."}},
            {"vi":"64 m","en":"64 m","loi":{"vi":"Số này mới là diện tích khu đất, chưa tìm độ dài cạnh hình vuông. Con hãy lấy căn bậc hai số học của diện tích.","en":"This is only the area, not the side length of the square. Take the square root of the area."}}],
          {"vi":"Chia hai luỹ thừa cùng cơ số: 2⁸ : 2² = 2⁶ = 64 m². Độ dài cạnh hình vuông là √64 = 8 m.","en":"Dividing powers gives 2⁸ ÷ 2² = 2⁶ = 64 m². The square's side length is √64 = 8 m."}),
        q("pow-rules-tt6", "m7-powers", 3,
          {"vi":"Để rút gọn và tính (1/2)⁶ : (1/2)² · 8, bạn Đức làm theo sơ đồ sau. Đức sai ở bước nào?","en":"To simplify and evaluate (1/2)⁶ ÷ (1/2)² · 8, Duc follows this chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử nhân lại 1/8 với 8 xem ô này tính có khớp không.","en":"Multiply 1/8 by 8 again. Does this box match?"}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Thử coi kết quả ô trước là đúng rồi xem ô sau tính có hợp lí không.","en":"Suppose the first box were right. Would the second box then make sense?"}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con hãy viết (1/2)⁶ và (1/2)² thành tích các thừa số 1/2 rồi rút gọn phép chia để tự kiểm tra từng bước.","en":"Write (1/2)⁶ and (1/2)² as products of 1/2 and simplify the quotient to check each step yourself."}}],
          {"vi":"Khi chia hai luỹ thừa cùng cơ số phải trừ số mũ: (1/2)⁶ : (1/2)² = (1/2)⁴ (không phải mũ 3 do chia 6 : 2). Vậy Bước 1 sai.","en":"Dividing powers subtracts exponents: (1/2)⁶ ÷ (1/2)² = (1/2)⁴ (not power 3 from 6 ÷ 2). Thus Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"B1: (1/2)⁶:(1/2)² = (1/2)³","en":"S1: (1/2)⁶÷(1/2)² = (1/2)³"},{"vi":"B2: (1/2)³ · 8 = 1","en":"S2: (1/2)³ · 8 = 1"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là (1/2)⁶ : (1/2)² = (1/2)³; B2 là (1/2)³ · 8 = 1.","en":"2-step chart: S1 is (1/2)⁶ ÷ (1/2)² = (1/2)³; S2 is (1/2)³ · 8 = 1."}}),
        q("pow-value-tt5", "m7-powers", 0,
          {"vi":"Một hộp quà hình lập phương có cạnh 1,2 dm. Tính thể tích chiếc hộp (dm³) rồi làm tròn đến hàng phần mười (độ chính xác 0,05).","en":"A cube-shaped gift box has edge length 1.2 dm. Find its volume (dm³) and round to the nearest tenth (accuracy 0.05)."},
          {"vi":"1,7 dm³","en":"1.7 dm³"},
          [{"vi":"1,8 dm³","en":"1.8 dm³","loi":{"vi":"Cách này nhìn nhầm chữ số hàng phần nghìn thay vì chữ số ngay sau hàng phần mười. Con hãy xem lại chữ số hàng phần trăm.","en":"This looks at the thousandths digit instead of the digit right after tenths. Recheck the hundredths digit."}},
            {"vi":"3,6 dm³","en":"3.6 dm³","loi":{"vi":"Cách này lấy 1,2 nhân 3 thay vì tính 1,2³. Thể tích hình lập phương là tích ba thừa số bằng cạnh.","en":"This computes 1.2 · 3 instead of 1.2³. Cube volume multiplies three copies of the edge length."}},
            {"vi":"1,4 dm³","en":"1.4 dm³","loi":{"vi":"Số này mới là bình phương của cạnh (diện tích một mặt) sau khi làm tròn. Con cần nhân thêm một lần cạnh nữa.","en":"This is only the squared edge (one face's area) rounded. Multiply by the edge one more time for volume."}}],
          {"vi":"Thể tích hộp là 1,2³ = 1,44 · 1,2 = 1,728 dm³. Chữ số hàng phần trăm là 2 bé hơn 5 nên làm tròn đến hàng phần mười được 1,7 dm³.","en":"Volume is 1.2³ = 1.44 · 1.2 = 1.728 dm³. Since the hundredths digit is 2 (under 5), rounding to tenths gives 1.7 dm³."}),
        q("pow-value-tt6", "m7-powers", 2,
          {"vi":"Bảng ghi độ dài ba đoạn thẳng (cm) viết dưới dạng luỹ thừa của bốn bộ. Bộ nào ghép được thành một tam giác?","en":"The table lists three segment lengths (cm) written as powers for four sets. Which set can form a triangle?"},
          {"vi":"Bộ C","en":"Set C"},
          [{"vi":"Bộ A","en":"Set A","loi":{"vi":"Khi tính giá trị ba luỹ thừa ở bộ này, tổng hai đoạn ngắn vẫn nhỏ hơn đoạn dài nhất. Con hãy tính từng luỹ thừa rồi so sánh.","en":"After evaluating the powers here, the two shorter segments still sum to less than the longest. Evaluate each power and compare."}},
            {"vi":"Bộ B","en":"Set B","loi":{"vi":"Tổng hai đoạn ngắn ở bộ này vẫn nhỏ hơn đoạn dài nhất nên không ghép được tam giác. Con hãy tính lại 2² và 2³.","en":"The two shorter segments sum to less than the longest here. Recompute 2² and 2³ to check."}},
            {"vi":"Bộ D","en":"Set D","loi":{"vi":"Tổng hai đoạn ngắn ở bộ này bằng đúng đoạn dài nhất nên ba đoạn nằm thẳng hàng. Bất đẳng thức tam giác đòi hỏi lớn hơn hẳn.","en":"The two shorter segments equal the longest here, forming a straight line. The triangle inequality requires strictly greater."}}],
          {"vi":"Bộ C cho các cạnh 4 cm, 5 cm, 8 cm; có 4 + 5 = 9 lớn hơn 8 nên ghép được tam giác. Các bộ A (2, 4, 8), B (3, 4, 8) và D (2, 3, 5) đều không thoả.","en":"Set C gives 4 cm, 5 cm, 8 cm, and 4 + 5 = 9 exceeds 8, forming a triangle. Sets A (2, 4, 8), B (3, 4, 8) and D (2, 3, 5) fail."},
          {"loai":"bang","cot":[{"vi":"Bộ","en":"Set"},{"vi":"a","en":"a"},{"vi":"b","en":"b"},{"vi":"c","en":"c"}],"hang":[["A","2¹","2²","2³"],["B","3¹","2²","2³"],["C","2²","5¹","2³"],["D","2¹","3¹","5¹"]],"alt":{"vi":"Bảng 4 bộ cạnh (cm): A (2¹, 2², 2³); B (3¹, 2², 2³); C (2², 5¹, 2³); D (2¹, 3¹, 5¹).","en":"Table of 4 sets (cm): A (2¹, 2², 2³); B (3¹, 2², 2³); C (2², 5¹, 2³); D (2¹, 3¹, 5¹)."}})
      ]
    },
    {
      id: "toan7-kh-so-thuc-so-lieu", title: {"vi":"Toán 7 · Ghép hai bài: số thực và số liệu","en":"Maths 7 · Two lessons in one: real numbers and data"}, goal: GOAL,
      levels: [
        lv("real-sqrt", "Căn bậc hai số học", "Arithmetic square roots"),
        lv("real-sets", "Số vô tỉ, số thực và giá trị tuyệt đối", "Irrational numbers, real numbers and absolute value"),
        lv("real-line", "Vị trí số thực trên trục số", "Placing real numbers on the number line"),
        lv("real-round", "Cách làm tròn số", "Rounding numbers"),
        lv("dp-check", "Số liệu vô lí và biểu đồ gây hiểu lầm", "Invalid data and misleading charts"),
        lv("dp-decide", "Cách đặt câu hỏi và quyết định từ dữ liệu", "Asking statistical questions and deciding from data")
      ],
      questions: [
        q("real-sqrt-tt5", "m7-real", 2,
          {"vi":"Một tấm bảng gỗ hình vuông có diện tích bằng 6² + 8² dm². Chu vi của tấm bảng gỗ đó là bao nhiêu đề-xi-mét?","en":"A square wooden board has an area equal to 6² + 8² dm². What is the perimeter of the board in decimetres?"},
          {"vi":"40 dm","en":"40 dm"},
          [{"vi":"10 dm","en":"10 dm","loi":{"vi":"Kết quả này mới là độ dài một cạnh hình vuông, chưa phải chu vi. Con hãy nhân độ dài cạnh với số cạnh của hình vuông.","en":"This is only one side length, not the perimeter. Multiply the side length by the number of sides of a square."}},
            {"vi":"56 dm","en":"56 dm","loi":{"vi":"Cách này lấy 6 + 8 làm cạnh hình vuông, nhưng căn của tổng bình phương không bằng tổng hai số. Con hãy tính 6² + 8² trước.","en":"This takes 6 + 8 as the side, but the square root of a sum of squares is not the sum. Compute 6² + 8² first."}},
            {"vi":"400 dm","en":"400 dm","loi":{"vi":"Cách này nhầm diện tích tấm bảng là độ dài cạnh rồi nhân 4. Con cần lấy căn bậc hai của diện tích trước khi tìm chu vi.","en":"This multiplies the area by 4 as if it were the side. Take the square root of the area before finding the perimeter."}}],
          {"vi":"Diện tích tấm bảng là 6² + 8² = 36 + 64 = 100 dm². Cạnh hình vuông là √100 = 10 dm, nên chu vi là 10 · 4 = 40 dm.","en":"The board's area is 6² + 8² = 36 + 64 = 100 dm². Its side is √100 = 10 dm, so the perimeter is 10 · 4 = 40 dm."}),
        q("real-sqrt-tt6", "m7-real", 0,
          {"vi":"Bạn Phúc viết √(3⁴) = 3². Bạn Phúc viết đúng hay sai?","en":"Phuc writes √(3⁴) = 3². Is Phuc right or wrong?"},
          {"vi":"Đúng, vì √81 = 9 và 3² = 9","en":"Right, as √81 = 9 and 3² = 9"},
          [{"vi":"Sai, vì √(3⁴) = √12","en":"Wrong, as √(3⁴) = √12","loi":{"vi":"Cách này lấy cơ số nhân với số mũ. Thử viết 3⁴ thành tích các thừa số 3.","en":"This multiplies the base by the exponent. Write 3⁴ as a product of 3s."}},
            {"vi":"Sai, vì √81 bằng cả 9 và −9","en":"Wrong, as √81 is both 9 and −9","loi":{"vi":"Cả 9² và (−9)² đều bằng 81, nhưng kí hiệu √ chỉ dùng cho một trong hai số. Thử nhớ lại đó là số nào.","en":"Both 9² and (−9)² equal 81, but the sign √ stands for only one of them. Which one?"}},
            {"vi":"Sai, vì √81 = 40,5","en":"Wrong, as √81 = 40.5","loi":{"vi":"Cách này chia đôi 81. Thử bình phương 40,5 xem có ra 81 không.","en":"This halves 81. Square 40.5 and see whether you get 81."}}],
          {"vi":"3⁴ = 3 · 3 · 3 · 3 = 81. Căn bậc hai số học của 81 là 9, cũng bằng 3². Vậy Phúc viết đúng.","en":"3⁴ = 3 · 3 · 3 · 3 = 81. The square root of 81 is 9, which is also 3². So Phuc is right."}),
        q("real-sets-tt5", "m7-real", 3,
          {"vi":"Tính giá trị của biểu thức |−3/4| + (−1/2) · (1/2).","en":"Evaluate the expression |−3/4| + (−1/2) · (1/2)."},
          {"vi":"1/2","en":"1/2"},
          [{"vi":"−1","en":"−1","loi":{"vi":"Cách này giữ nguyên dấu âm bên trong dấu giá trị tuyệt đối. Con hãy nhớ giá trị tuyệt đối của số khác 0 luôn mang dấu gì.","en":"This keeps the negative sign inside the absolute value. Remember what sign the absolute value of a nonzero number always has."}},
            {"vi":"1","en":"1","loi":{"vi":"Cách này bỏ quên dấu âm ở tích hai phân số sau. Con hãy kiểm tra lại dấu của tích hai số trái dấu.","en":"This drops the negative sign in the product of the two fractions. Recheck the sign of a product of opposite signs."}},
            {"vi":"1/8","en":"1/8","loi":{"vi":"Cách này cộng trước rồi mới nhân, sai thứ tự thực hiện phép tính. Con cần tính tích phân số trước khi cộng.","en":"This adds before multiplying, breaking the order of operations. Compute the fraction product before adding."}}],
          {"vi":"Ta có |−3/4| = 3/4 và (−1/2) · (1/2) = −1/4. Cộng hai phân số cùng mẫu: 3/4 + (−1/4) = 2/4 = 1/2.","en":"We have |−3/4| = 3/4 and (−1/2) · (1/2) = −1/4. Adding gives 3/4 + (−1/4) = 2/4 = 1/2."}),
        q("real-sets-tt6", "m7-real", 1,
          {"vi":"Nhìn bảng bốn số thực. Số nào vừa là số hữu tỉ, vừa có giá trị tuyệt đối bằng 2³?","en":"Look at the table of four real numbers. Which number is rational and has an absolute value equal to 2³?"},
          {"vi":"Số A","en":"Number A"},
          [{"vi":"Số B","en":"Number B","loi":{"vi":"Số 60 không phải số chính phương nên căn bậc hai của nó là số vô tỉ. Con hãy kiểm tra cả hai điều kiện của đề.","en":"60 is not a perfect square, so its square root is irrational. Check both conditions in the problem."}},
            {"vi":"Số C","en":"Number C","loi":{"vi":"Số này là số hữu tỉ, nhưng giá trị tuyệt đối của nó chưa bằng 2³. Con hãy tính giá trị của 2³ rồi đối chiếu lại.","en":"This is rational, but its absolute value does not equal 2³. Compute 2³ and compare again."}},
            {"vi":"Số D","en":"Number D","loi":{"vi":"Số này là số hữu tỉ, nhưng giá trị tuyệt đối của nó lớn hơn 2³. Con hãy tính lại (−3)² và 2³.","en":"This is rational, but its absolute value exceeds 2³. Recompute (−3)² and 2³."}}],
          {"vi":"Ta có 2³ = 8. Số A bằng −√64 = −8, là số hữu tỉ và có |−8| = 8. Số B vô tỉ, còn |C| = 4 và |D| = 9 đều khác 8.","en":"2³ = 8. Number A is −√64 = −8, which is rational with |−8| = 8. B is irrational, while |C| = 4 and |D| = 9."},
          {"loai":"bang","cot":[{"vi":"Số","en":"Number"},{"vi":"Giá trị","en":"Value"}],"hang":[["A","−√64"],["B","−√60"],["C","−2²"],["D","(−3)²"]],"alt":{"vi":"Bảng 4 số thực: A là −√64, B là −√60, C là −2², D là (−3)².","en":"Table of 4 real numbers: A is −√64, B is −√60, C is −2², D is (−3)²."}}),
        q("real-line-tt5", "m7-real", 1,
          {"vi":"Trên trục số như hình (mỗi đơn vị chia 2 phần), điểm P biểu diễn số −5/2. Điểm biểu diễn số −√7 nằm ở khoảng nào?","en":"On the number line shown (2 parts per unit), point P represents −5/2. Which interval contains the point for −√7?"},
          {"vi":"Giữa −3 và điểm P","en":"Between −3 and point P"},
          [{"vi":"Giữa điểm P và −2","en":"Between point P and −2","loi":{"vi":"Cách này đảo ngược thứ tự khi thêm dấu âm. Con hãy so sánh √7 với 2,5 trước rồi chú ý thứ tự hai số âm trên trục số.","en":"This reverses the order for negatives. Compare √7 with 2.5 first, then apply the order of negative numbers."}},
            {"vi":"Giữa −4 và −3","en":"Between −4 and −3","loi":{"vi":"Con hãy so sánh 7 với 3² để kiểm tra xem √7 lớn hơn hay nhỏ hơn 3.","en":"Compare 7 with 3² to check whether √7 is larger or smaller than 3."}},
            {"vi":"Trùng đúng điểm P","en":"Exactly at point P","loi":{"vi":"Con hãy bình phương 2,5 rồi so sánh với 7 xem √7 có bằng 5/2 không.","en":"Square 2.5 and compare with 7 to check if √7 equals 5/2."}}],
          {"vi":"Vì 2,5² = 6,25 nhỏ hơn 7 và 7 nhỏ hơn 3² = 9, nên 2,5 nhỏ hơn √7 và √7 nhỏ hơn 3. Suy ra −√7 nằm giữa −3 và −2,5 (điểm P).","en":"Since 2.5² = 6.25 is less than 7 and 7 is less than 3² = 9, √7 is between 2.5 and 3. Thus −√7 lies between −3 and P (−2.5)."},
          {"loai":"truc","tu":-4,"den":0,"chia":2,"diem":[{"vach":3,"nhan":{"vi":"P","en":"P"}}],"alt":{"vi":"Trục số từ −4 đến 0 chia 2 phần mỗi đơn vị; điểm P ở vạch −2,5.","en":"Number line from −4 to 0 with 2 parts per unit; point P is at −2.5."}}),
        q("real-line-tt6", "m7-real", 3,
          {"vi":"Bạn Tâm nói: \"Trên trục số, điểm biểu diễn số √(2⁵) nằm giữa số 4 và số 5.\" Tâm nói đúng hay sai?","en":"Tam says: \"On the number line, the point for √(2⁵) lies between 4 and 5.\" Is Tam right or wrong?"},
          {"vi":"Sai, vì 2⁵ = 32 nên √32 nằm giữa 5 và 6","en":"Wrong, as 2⁵ = 32 so √32 lies between 5 and 6"},
          [{"vi":"Đúng, vì 2⁵ = 25 nên √25 nằm giữa 4 và 5","en":"Right, as 2⁵ = 25 so √25 lies between 4 and 5","loi":{"vi":"Cách này nhầm 2⁵ với 5². Con hãy tính tích năm thừa số 2 rồi so sánh với hai số chính phương gần nhất.","en":"This confuses 2⁵ with 5². Multiply five factors of 2 and bracket the result between two consecutive squares."}},
            {"vi":"Sai, vì 2⁵ = 10 nên √10 nằm giữa 3 và 4","en":"Wrong, as 2⁵ = 10 so √10 lies between 3 and 4","loi":{"vi":"Cách này nhân cơ số với số mũ thay vì nâng luỹ thừa. Con hãy tính lại giá trị của 2⁵.","en":"This multiplies the base by the exponent instead of taking a power. Recompute 2⁵."}},
            {"vi":"Sai, vì 2⁵ = 64 nên √64 trùng đúng số 8","en":"Wrong, as 2⁵ = 64 so √64 lands at 8","loi":{"vi":"Cách này nhân dư một thừa số 2. Con hãy đếm đủ năm thừa số 2 khi tính 2⁵.","en":"This includes one extra factor of 2. Count exactly five factors of 2 when computing 2⁵."}}],
          {"vi":"Ta có 2⁵ = 32. Vì 5² = 25 nhỏ hơn 32 và 32 nhỏ hơn 6² = 36, nên √32 nằm giữa 5 và 6, không nằm giữa 4 và 5.","en":"2⁵ = 32. Since 5² = 25 is less than 32 and 32 is less than 6² = 36, √32 lies between 5 and 6, not 4 and 5."}),
        q("real-round-tt5", "m7-real", 0,
          {"vi":"Biểu đồ cột cho biết số lượt mượn sách tại thư viện trường trong 3 ngày. Cô thủ thư muốn ước lượng số lượt mượn trung bình mỗi ngày, làm tròn đến hàng đơn vị. Số đó là bao nhiêu?","en":"The bar chart shows library book loans over 3 days. The librarian estimates the mean daily loans, rounded to the nearest integer. What is that number?"},
          {"vi":"147 lượt","en":"147 loans"},
          [{"vi":"146 lượt","en":"146 loans","loi":{"vi":"Cách này cắt bỏ phần thập phân thay vì làm tròn. Con hãy xem chữ số ngay sau dấu phẩy lớn hơn hay nhỏ hơn 5.","en":"This truncates the decimal instead of rounding. Check whether the tenths digit is at least 5."}},
            {"vi":"150 lượt","en":"150 loans","loi":{"vi":"Số này đã bị làm tròn đến hàng chục thay vì hàng đơn vị. Con hãy đọc kĩ hàng làm tròn mà đề yêu cầu.","en":"This rounds to the nearest ten instead of the nearest integer. Recheck the required rounding place."}},
            {"vi":"140 lượt","en":"140 loans","loi":{"vi":"Số này chỉ là giá trị cột ở giữa, không phải trung bình cộng ba ngày. Con hãy cộng cả ba cột rồi chia cho 3.","en":"This is just the middle bar, not the 3-day mean. Add all three bars and divide by 3."}}],
          {"vi":"Tổng lượt mượn là 120 + 140 + 180 = 440 lượt. Trung bình mỗi ngày là 440 : 3 = 146,66… lượt; làm tròn đến hàng đơn vị được 147 lượt.","en":"Total loans are 120 + 140 + 180 = 440. The mean is 440 ÷ 3 = 146.66…, which rounds to 147 loans."},
          {"loai":"cot","vach":20,"cot":[{"nhan":{"vi":"Thứ Hai","en":"Mon"},"so":120},{"nhan":{"vi":"Thứ Ba","en":"Tue"},"so":140},{"nhan":{"vi":"Thứ Tư","en":"Wed"},"so":180}],"donVi":{"vi":"lượt","en":"loans"},"alt":{"vi":"Biểu đồ cột số lượt mượn sách: Thứ Hai 120, Thứ Ba 140, Thứ Tư 180 lượt.","en":"Bar chart of book loans: Mon 120, Tue 140, Wed 180 loans."}}),
        q("real-round-tt6", "m7-real", 2,
          {"vi":"Để làm tròn phân số 5/7 đến hàng phần trăm, bạn Sơn làm theo sơ đồ sau. Sơn sai ở bước nào?","en":"To round 5/7 to the nearest hundredth, Son follows this chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy đặt phép chia 5 cho 7 lấy bốn chữ số thập phân, rồi tự kiểm tra lại quy tắc làm tròn ở hàng phần trăm.","en":"Divide 5 by 7 to four decimal places, then check the rounding rule for the hundredths place yourself."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy kiểm tra riêng từng bước: thương của phép chia 5 cho 7 và chữ số ở hàng phần nghìn quyết định việc giữ hay tăng chữ số hàng phần trăm.","en":"Check each step separately: the quotient of 5 ÷ 7 and how the thousandths digit affects the hundredths digit."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con hãy nhìn chữ số ở hàng phần nghìn trong kết quả phép chia xem nó nhỏ hơn 5 hay từ 5 trở lên.","en":"Look at the thousandths digit in the quotient to see whether it is below 5 or at least 5."}}],
          {"vi":"Bước 1 đúng vì 5 : 7 = 0,7142…. Ở Bước 2, chữ số hàng phần nghìn là 4 nhỏ hơn 5 nên làm tròn đến hàng phần trăm phải là 0,71 (không phải 0,72).","en":"Step 1 is right since 5 ÷ 7 = 0.7142…. In Step 2, the thousandths digit is 4 (under 5), so rounding to hundredths gives 0.71, not 0.72."},
          {"loai":"day","o":[{"vi":"B1: 5 : 7 = 0,7142…","en":"S1: 5 ÷ 7 = 0.7142…"},{"vi":"B2: Hàng phần trăm là 0,72","en":"S2: Hundredths place: 0.72"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là 5 : 7 = 0,7142…; B2 là Hàng phần trăm là 0,72.","en":"2-step chart: S1 is 5 ÷ 7 = 0.7142…; S2 is Hundredths place: 0.72."}}),
        q("dp-check-tt5", "m7-data-problems", 2,
          {"vi":"Mỗi học sinh lớp 7A chỉ đăng kí đúng một câu lạc bộ. Lớp trưởng lập bảng tỉ lệ số học sinh như hình. Vì sao bảng số liệu này vô lí?","en":"Each student in class 7A joins exactly one club. The class monitor records the fractions shown. Why is this table unreasonable?"},
          {"vi":"Tổng các phân số bằng 13/12, vượt quá 1","en":"The fractions sum to 13/12, exceeding 1"},
          [{"vi":"Hai câu lạc bộ không thể cùng có tỉ lệ 1/3","en":"Two clubs cannot both have a 1/3 share","loi":{"vi":"Hai câu lạc bộ hoàn toàn có thể có cùng số thành viên. Con hãy quy đồng và cộng tổng bốn phân số trong bảng.","en":"Two clubs can easily have the same number of members. Find a common denominator and sum all four fractions."}},
            {"vi":"Tổng các phân số mới đạt 11/12, còn thiếu 1/12","en":"The fractions sum to only 11/12, missing 1/12","loi":{"vi":"Cách này quy đồng hoặc cộng nhầm tử số. Con hãy đổi cả bốn phân số về mẫu số chung 12 rồi cộng lại cẩn thận.","en":"This misadds the numerators. Convert all four fractions to denominator 12 and add carefully."}},
            {"vi":"Các phân số khác mẫu nên không cộng chung được","en":"Fractions with different denominators cannot be added","loi":{"vi":"Phân số khác mẫu vẫn cộng được sau khi quy đồng mẫu số. Con hãy quy đồng về mẫu 12 để kiểm tra tổng tỉ lệ.","en":"Fractions with different denominators can be added after finding a common denominator. Use denominator 12 to check the total."}}],
          {"vi":"Quy đồng mẫu số 12: 1/3 + 1/4 + 1/6 + 1/3 = 4/12 + 3/12 + 2/12 + 4/12 = 13/12. Vì mỗi em chỉ chọn một câu lạc bộ nên tổng phải bằng 1.","en":"Using denominator 12: 1/3 + 1/4 + 1/6 + 1/3 = 13/12. Since each student picks one club, the total must equal 1."},
          {"loai":"bang","cot":[{"vi":"Câu lạc bộ","en":"Club"},{"vi":"Tỉ lệ","en":"Share"}],"hang":[[{"vi":"Bóng đá","en":"Football"},"1/3"],[{"vi":"Cờ vua","en":"Chess"},"1/4"],[{"vi":"Mĩ thuật","en":"Art"},"1/6"],[{"vi":"Âm nhạc","en":"Music"},"1/3"]],"alt":{"vi":"Bảng tỉ lệ bốn câu lạc bộ: Bóng đá 1/3, Cờ vua 1/4, Mĩ thuật 1/6, Âm nhạc 1/3.","en":"Table of four club shares: Football 1/3, Chess 1/4, Art 1/6, Music 1/3."}}),
        q("dp-check-tt6", "m7-data-problems", 0,
          {"vi":"Khảo sát 300 học sinh chia đều thành 3 nhóm (mỗi nhóm 100 em). Báo cáo làm tròn tỉ lệ đến hàng phần mười là 33,3%; 33,3%; 33,3% (tổng 99,9%). Bạn Mai nói số liệu chắc chắn bị sót học sinh. Mai nói đúng hay sai?","en":"A survey of 300 students splits them equally into 3 groups (100 each). The report rounds shares to tenths as 33.3%, 33.3%, 33.3% (total 99.9%). Mai says students were definitely missed. Is Mai right or wrong?"},
          {"vi":"Sai, vì thiếu 0,1% là do làm tròn số 33,33…%","en":"Wrong, as the 0.1% gap comes from rounding 33.33…%"},
          [{"vi":"Đúng, vì thiếu 0,1% nghĩa là bảng bị sót 3 học sinh","en":"Right, as missing 0.1% means 3 students were missed","loi":{"vi":"Con hãy kiểm tra tổng số học sinh ba nhóm đã đủ 300 chưa, và tính xem 100 : 300 đổi ra phần trăm bằng bao nhiêu.","en":"Check whether the three groups already total 300, and compute 100 ÷ 300 as a percentage."}},
            {"vi":"Đúng, vì số liệu đúng luôn có tổng đúng 100% sau khi làm tròn","en":"Right, as valid data always sums to 100% after rounding","loi":{"vi":"Khi làm tròn xuống nhiều số thập phân vô hạn tuần hoàn cùng lúc, tổng các số sau làm tròn có thể lệch nhẹ khỏi 100%.","en":"When several repeating decimals round down together, their rounded sum can sit slightly below 100%."}},
            {"vi":"Sai, vì làm tròn 33,33…% đến hàng phần mười phải là 33,4%","en":"Wrong, as rounding 33.33…% to tenths must give 33.4%","loi":{"vi":"Con hãy xem chữ số ở hàng phần trăm của 33,33… là mấy để áp dụng đúng quy tắc làm tròn.","en":"Check the hundredths digit of 33.33… to apply the rounding rule correctly."}}],
          {"vi":"Ba nhóm có đủ 100 + 100 + 100 = 300 em. Mỗi nhóm chiếm 1/3 = 33,33…%, làm tròn đến hàng phần mười được 33,3%, nên tổng 99,9% chỉ là sai số làm tròn.","en":"The three groups already total 300 students. Each share is 1/3 = 33.33…%, rounding to 33.3%, so 99.9% is just rounding error."}),
        q("dp-decide-tt5", "m7-data-problems", 3,
          {"vi":"Biểu đồ quạt tròn cho biết tỉ lệ thể loại phim yêu thích của 120 học sinh. Nhà trường muốn so sánh số học sinh chọn thể loại nhiều nhất với tổng số học sinh chọn ba thể loại còn lại. Tỉ số đó viết dưới dạng phân số tối giản là bao nhiêu?","en":"The pie chart shows favourite film genres of 120 students. The school compares students picking the top genre with the total picking the other three genres. What is that ratio as a simplified fraction?"},
          {"vi":"2/3","en":"2/3"},
          [{"vi":"2/5","en":"2/5","loi":{"vi":"Phân số này so sánh thể loại nhiều nhất với cả 100% học sinh. Đề yêu cầu so sánh với tổng ba thể loại còn lại.","en":"This compares the top genre to all 100% of students. The question asks to compare it to the other three genres."}},
            {"vi":"3/2","en":"3/2","loi":{"vi":"Cách này đảo ngược thứ tự tỉ số. Con hãy đọc lại đại lượng nào đứng trước trong phép so sánh.","en":"This inverts the ratio order. Reread which quantity comes first in the comparison."}},
            {"vi":"4/3","en":"4/3","loi":{"vi":"Phân số này chỉ so sánh thể loại nhiều nhất với thể loại đứng thứ hai. Con cần cộng cả ba thể loại còn lại.","en":"This compares the top genre only to the second genre. Add all three remaining genres together."}}],
          {"vi":"Thể loại nhiều nhất là Hoạt hình chiếm 40% (48 em); ba thể loại còn lại chiếm 30% + 20% + 10% = 60% (72 em). Tỉ số là 40/60 = 2/3.","en":"Animation is highest at 40% (48 students); the other three total 60% (72 students). The ratio is 40/60 = 2/3."},
          {"loai":"quat","phan":[{"nhan":{"vi":"Hoạt hình","en":"Animation"},"so":40},{"nhan":{"vi":"Khoa học","en":"Sci-Fi"},"so":30},{"nhan":{"vi":"Phiêu lưu","en":"Adventure"},"so":20},{"nhan":{"vi":"Tài liệu","en":"Documentary"},"so":10}],"alt":{"vi":"Biểu đồ quạt tròn thể loại phim: Hoạt hình 40%, Khoa học 30%, Phiêu lưu 20%, Tài liệu 10%.","en":"Pie chart of film genres: Animation 40%, Sci-Fi 30%, Adventure 20%, Documentary 10%."}}),
        q("dp-decide-tt6", "m7-data-problems", 1,
          {"vi":"Căng-tin trường khảo sát 5³ học sinh về đồ uống yêu thích, kết quả như biểu đồ quạt tròn. Căng-tin chỉ bán những loại có ít nhất 30 học sinh chọn. Những loại nào sẽ được bán?","en":"The canteen surveys 5³ students on favourite drinks, shown in the pie chart. It will only sell drinks with at least 30 votes. Which drinks will be sold?"},
          {"vi":"Nước cam và Sữa đậu","en":"Orange juice and Soy milk"},
          [{"vi":"Chỉ bán Nước cam","en":"Orange juice only","loi":{"vi":"Cách này nhầm số phần trăm của Sữa đậu là số học sinh. Con hãy tính 5³ rồi nhân với tỉ lệ phần trăm của từng loại.","en":"This treats Soy milk's percentage as a student count. Compute 5³ and multiply by each percentage."}},
            {"vi":"Nước cam, Sữa đậu và Trà đào","en":"Orange juice, Soy milk, and Peach tea","loi":{"vi":"Con hãy tính lại số học sinh chọn Trà đào từ tổng 5³ học sinh xem đã đạt mức 30 lượt chưa.","en":"Recalculate the votes for Peach tea out of 5³ students to see if it reaches 30."}},
            {"vi":"Không loại nào đạt 30 lượt","en":"No drink reaches 30 votes","loi":{"vi":"Cách này tính nhầm 5³ thành 5 · 3. Con hãy nhân ba thừa số 5 để tìm đúng tổng số học sinh khảo sát.","en":"This miscomputes 5³ as 5 · 3. Multiply three factors of 5 to get the true total number of students."}}],
          {"vi":"Tổng số học sinh là 5³ = 125 em. Số lượt chọn: Nước cam 50, Sữa đậu 35, Trà đào 25, Chanh muối 15. Loại có ít nhất 30 lượt là Nước cam và Sữa đậu.","en":"Total students: 5³ = 125. Votes: Orange juice 50, Soy milk 35, Peach tea 25, Salted lemon 15. Those with at least 30 votes are Orange juice and Soy milk."},
          {"loai":"quat","phan":[{"nhan":{"vi":"Nước cam","en":"Orange"},"so":40},{"nhan":{"vi":"Sữa đậu","en":"Soy milk"},"so":28},{"nhan":{"vi":"Trà đào","en":"Peach tea"},"so":20},{"nhan":{"vi":"Chanh muối","en":"Lemon"},"so":12}],"alt":{"vi":"Biểu đồ quạt tròn đồ uống: Nước cam 40%, Sữa đậu 28%, Trà đào 20%, Chanh muối 12%.","en":"Pie chart of drinks: Orange 40%, Soy milk 28%, Peach tea 20%, Lemon 12%."}})
      ]
    },
    {
      id: "toan7-kh-canh-goc-tam-giac", title: {"vi":"Toán 7 · Ghép hai bài: cạnh, góc và tam giác cân","en":"Maths 7 · Two lessons in one: sides, angles and isosceles triangles"}, goal: GOAL,
      levels: [
        lv("tri-ineq", "Bất đẳng thức tam giác", "The triangle inequality"),
        lv("tri-angle", "Góc và cạnh đối diện", "Angles and opposite sides"),
        lv("tri-perp", "Đường vuông góc và đường xiên", "Perpendicular and oblique lines"),
        lv("iso-angle", "Góc ở đáy và góc ở đỉnh của tam giác cân", "Base angles and the apex angle of an isosceles triangle"),
        lv("iso-axis", "Trục đối xứng và đường trung trực của tam giác cân", "The axis of symmetry and perpendicular bisector of an isosceles triangle")
      ],
      questions: [
        q("tri-ineq-tt5", "m7-triangle-sides", 1,
          {"vi":"Một khung sắt hình tam giác cân có hai cạnh dài 4 dm và 9 dm. Chu vi của khung sắt đó bằng bao nhiêu đề-xi-mét?","en":"An isosceles iron frame has two sides of lengths 4 dm and 9 dm. What is the perimeter of the frame in decimetres?"},
          {"vi":"22 dm","en":"22 dm"},
          [{"vi":"17 dm","en":"17 dm","loi":{"vi":"Cách này chọn cạnh thứ ba là 4 dm nhưng quên kiểm tra bất đẳng thức tam giác. Con hãy cộng hai cạnh ngắn rồi so với cạnh dài nhất.","en":"This picks 4 dm as the third side without checking the triangle inequality. Compare the sum of the two shorter sides with the longest side."}},
            {"vi":"13 dm","en":"13 dm","loi":{"vi":"Số này mới là tổng hai cạnh đã cho, chưa cộng cạnh thứ ba. Con hãy xác định cạnh thứ ba của tam giác cân trước.","en":"This sums only the two given sides and misses the third side. Find the third side of the isosceles triangle first."}},
            {"vi":"26 dm","en":"26 dm","loi":{"vi":"Cách này tính chu vi như hình chữ nhật hai cạnh 4 dm và 9 dm. Tam giác chỉ có ba cạnh thôi.","en":"This computes a rectangle's perimeter for 4 dm and 9 dm. A triangle has only three sides."}}],
          {"vi":"Cạnh thứ ba không thể là 4 dm vì 4 + 4 = 8 nhỏ hơn 9. Vậy cạnh thứ ba là 9 dm và chu vi là 9 + 9 + 4 = 22 dm.","en":"The third side cannot be 4 dm since 4 + 4 = 8 is less than 9. Thus it is 9 dm, giving perimeter 9 + 9 + 4 = 22 dm."}),
        q("tri-ineq-tt6", "m7-triangle-sides", 3,
          {"vi":"Bảng ghi độ dài ba thanh gỗ (cm) của bốn bộ viết dưới dạng căn bậc hai. Bộ nào ghép được thành một tam giác?","en":"The table lists the lengths (cm) of three wooden sticks as square roots for four sets. Which set can form a triangle?"},
          {"vi":"Bộ A","en":"Set A"},
          [{"vi":"Bộ B","en":"Set B","loi":{"vi":"Khi khai căn ba số ở bộ này, tổng hai thanh ngắn bằng đúng thanh dài nên ba thanh chỉ nằm thẳng hàng.","en":"After taking the square roots here, the two shorter sticks add up to the longest, so they lie flat in a line."}},
            {"vi":"Bộ C","en":"Set C","loi":{"vi":"Khi khai căn bộ này, tổng hai thanh ngắn nhỏ hơn thanh dài nhất nên hai đầu không chạm tới nhau.","en":"After taking the square roots, the two shorter sticks sum to less than the longest, so they cannot meet."}},
            {"vi":"Bộ D","en":"Set D","loi":{"vi":"Bộ này có hai thanh ngắn cộng lại vừa bằng thanh dài nhất, không tạo thành tam giác. Con hãy tính từng căn bậc hai rồi kiểm tra lại.","en":"Here the two shorter sticks equal the longest stick, forming no triangle. Evaluate each square root and recheck."}}],
          {"vi":"Khai căn Bộ A được 3, 4, 5 cm; có 3 + 4 = 7 lớn hơn 5 nên ghép được tam giác. Các bộ B (2,3,5), C (2,4,7) và D (3,3,6) đều không thoả.","en":"Set A gives 3, 4, 5 cm, and 3 + 4 = 7 exceeds 5, forming a triangle. Sets B (2, 3, 5), C (2, 4, 7) and D (3, 3, 6) fail."},
          {"loai":"bang","cot":[{"vi":"Bộ","en":"Set"},{"vi":"Cạnh 1","en":"Side 1"},{"vi":"Cạnh 2","en":"Side 2"},{"vi":"Cạnh 3","en":"Side 3"}],"hang":[["A","√9","√16","√25"],["B","√4","√9","√25"],["C","√4","√16","√49"],["D","√9","√9","√36"]],"alt":{"vi":"Bảng 4 bộ cạnh (cm): A (√9, √16, √25); B (√4, √9, √25); C (√4, √16, √49); D (√9, √9, √36).","en":"Table of 4 sets (cm): A (√9, √16, √25); B (√4, √9, √25); C (√4, √16, √49); D (√9, √9, √36)."}}),
        q("tri-angle-tt5", "m7-triangle-sides", 0,
          {"vi":"Tam giác DEF cân tại D có góc ở đáy E bằng 68° như hình. So sánh độ dài cạnh đáy EF với cạnh bên DE.","en":"Isosceles triangle DEF (DE = DF) has base angle E = 68° as shown. Compare base EF with leg DE."},
          {"vi":"EF ngắn hơn DE","en":"EF is shorter than DE"},
          [{"vi":"EF dài hơn DE","en":"EF is longer than DE","loi":{"vi":"Con hãy tính số đo góc ở đỉnh D rồi so sánh góc đối diện EF với góc đối diện DE.","en":"Compute vertex angle D first, then compare the angle opposite EF with the angle opposite DE."}},
            {"vi":"EF bằng DE","en":"EF equals DE","loi":{"vi":"Ba cạnh chỉ bằng nhau khi cả ba góc đều bằng 60°. Con hãy tính góc ở đỉnh D để kiểm tra.","en":"All three sides are equal only when every angle is 60°. Find vertex angle D to check."}},
            {"vi":"Chưa so sánh được vì thiếu độ dài","en":"Cannot compare without side lengths","loi":{"vi":"Trong một tam giác, chỉ cần biết các góc là đủ so sánh các cạnh đối diện. Con hãy tìm đủ ba góc của ΔDEF.","en":"Knowing the angles of a triangle is enough to compare opposite sides. Find all three angles of ΔDEF."}}],
          {"vi":"Vì ΔDEF cân tại D nên góc F = góc E = 68°, suy ra góc D = 180° − 136° = 44°. Do góc D bé hơn góc F nên cạnh đối diện EF ngắn hơn DE.","en":"Since DE = DF, angle F = 68° and angle D = 180° − 136° = 44°. Because angle D is less than angle F, EF is shorter than DE."},
          {"loai":"tam-giac-goc","dinh":["D","E","F"],"goc":[44,68,68],"chu":["?","68°",""],"alt":{"vi":"Tam giác DEF cân tại D có góc E bằng 68° và góc D ghi dấu hỏi.","en":"Isosceles triangle DEF with angle E = 68° and angle D marked with a question mark."}}),
        q("tri-angle-tt6", "m7-triangle-sides", 2,
          {"vi":"Tam giác MNP có độ dài ba cạnh như hình. Bạn Quân nói góc N là góc lớn nhất vì cạnh NP dài nhất. Quân nói đúng hay sai?","en":"Triangle MNP has the three side lengths shown. Quan says angle N is the largest angle because side NP is the longest. Is Quan right or wrong?"},
          {"vi":"Sai, góc M mới lớn nhất vì đối diện cạnh NP","en":"Wrong, angle M is largest as it is opposite NP"},
          [{"vi":"Đúng, vì góc lớn nhất kề ngay cạnh dài nhất","en":"Right, as the largest angle sits next to the longest side","loi":{"vi":"Góc lớn nhất nằm đối diện cạnh dài nhất, không phải nằm ở đầu mút của cạnh đó. Con hãy tìm đỉnh không nằm trên NP.","en":"The largest angle is opposite the longest side, not at its endpoint. Find the vertex not on side NP."}},
            {"vi":"Sai, góc P mới lớn nhất vì cạnh MN nhỏ nhất","en":"Wrong, angle P is largest as side MN is shortest","loi":{"vi":"Cạnh nhỏ nhất đối diện với góc bé nhất chứ không phải góc lớn nhất. Con hãy đổi ba cạnh sang số thập phân để so sánh.","en":"The shortest side is opposite the smallest angle, not the largest. Convert all three sides to decimals to compare."}},
            {"vi":"Sai, vì cạnh MP dài nhất trong ba cạnh","en":"Wrong, as side MP is the longest of the three","loi":{"vi":"Con hãy quy đồng mẫu số 2 cho cả ba cạnh (hoặc đổi ra số thập phân) để kiểm tra lại xem cạnh nào dài nhất.","en":"Write all three sides with denominator 2 (or as decimals) to verify which side is longest."}}],
          {"vi":"Đổi ra số thập phân: MN = 2,5 m; MP = 3 m; NP = 3,5 m. Cạnh NP dài nhất nên góc đối diện là góc M mới lớn nhất, vậy Quân nói sai.","en":"As decimals, MN = 2.5 m, MP = 3 m and NP = 3.5 m. NP is longest, so its opposite angle M is largest; thus Quan is wrong."},
          {"loai":"tam-giac","dinh":["M","N","P"],"canh":[5,7,6],"chu":["5/2 m","7/2 m","3 m"],"alt":{"vi":"Tam giác MNP có MN = 5/2 m, NP = 7/2 m và MP = 3 m.","en":"Triangle MNP with MN = 5/2 m, NP = 7/2 m and MP = 3 m."}}),
        q("tri-perp-tt5", "m7-triangle-sides", 2,
          {"vi":"Khoảng cách vuông góc AH từ trạm A ra bờ sông thẳng d bằng cạnh một ô đất vuông diện tích 20 m² (tức AH = √20 m). Đường xiên AM nối A với điểm M trên d có độ dài là số nguyên mét. Độ dài ngắn nhất có thể của AM là bao nhiêu?","en":"Perpendicular distance AH from station A to straight bank d equals the side of a 20 m² square (AH = √20 m). Oblique segment AM has an integer metre length. What is the smallest possible length of AM?"},
          {"vi":"5 m","en":"5 m"},
          [{"vi":"4 m","en":"4 m","loi":{"vi":"Con hãy so sánh 4² với 20: đường xiên AM phải dài hơn đường vuông góc AH chứ không thể ngắn hơn.","en":"Compare 4² with 20: oblique segment AM must be longer than perpendicular AH, never shorter."}},
            {"vi":"6 m","en":"6 m","loi":{"vi":"Độ dài này đúng là dài hơn AH nhưng chưa phải số nguyên nhỏ nhất thoả mãn. Con hãy vây √20 giữa hai số tự nhiên liên tiếp.","en":"This is longer than AH, but not the smallest integer. Bracket √20 between two consecutive whole numbers."}},
            {"vi":"20 m","en":"20 m","loi":{"vi":"20 m² là diện tích ô đất, còn AH là căn bậc hai của 20. Con hãy ước lượng √20 trước khi chọn số nguyên lớn hơn nó.","en":"20 m² is the area, while AH is √20. Estimate √20 before choosing the smallest integer greater than it."}}],
          {"vi":"Vì 4² = 16 nhỏ hơn 20 và 20 nhỏ hơn 25 = 5² nên √20 nằm giữa 4 và 5. Do đường xiên AM lớn hơn AH nên số nguyên nhỏ nhất của AM là 5 m.","en":"Since 16 is less than 20 and 20 is less than 25, √20 lies between 4 and 5. As AM exceeds AH, the smallest integer length is 5 m."}),
        q("tri-perp-tt6", "m7-triangle-sides", 0,
          {"vi":"Tam giác ABC cân tại A có AB = AC = 10 cm và BC = 12 cm như hình; đường trung trực của BC cắt BC tại M. Bạn Chi nói đoạn AM dài hơn 10 cm. Chi nói đúng hay sai?","en":"Isosceles triangle ABC has AB = AC = 10 cm and BC = 12 cm as shown; the perpendicular bisector of BC meets BC at M. Chi says AM is longer than 10 cm. Is Chi right?"},
          {"vi":"Sai, vì AM vuông góc BC nên AM ngắn hơn cạnh bên AB","en":"Wrong, as AM is perpendicular to BC so AM is shorter than AB"},
          [{"vi":"Đúng, vì đường trung trực luôn dài hơn hai cạnh bên","en":"Right, as a perpendicular bisector is always longer than the legs","loi":{"vi":"Trong tam giác cân, đường trung trực cạnh đáy đi qua đỉnh cân và vuông góc với đáy. Hãy so sánh đường vuông góc AM với đường xiên AB.","en":"In an isosceles triangle, the base's perpendicular bisector passes through the vertex. Compare perpendicular AM with oblique side AB."}},
            {"vi":"Sai, vì AM bằng đúng 10 cm do tam giác cân","en":"Wrong, as AM equals 10 cm because the triangle is isosceles","loi":{"vi":"Chỉ hai cạnh bên AB và AC bằng 10 cm. Xét tam giác AMB vuông tại M, cạnh nào là cạnh huyền lớn nhất?","en":"Only legs AB and AC equal 10 cm. In right triangle AMB, which side is the longest?"}},
            {"vi":"Chưa biết được vì chưa có góc ở đỉnh A","en":"Cannot tell without knowing vertex angle A","loi":{"vi":"Không cần biết góc A, con chỉ cần xét vị trí của điểm A trên đường trung trực và góc vuông tại M.","en":"You do not need angle A; just use that A lies on the perpendicular bisector and angle M is 90°."}}],
          {"vi":"Vì AB = AC nên đường trung trực của BC đi qua A và AM vuông góc BC tại M. Đường vuông góc AM luôn ngắn hơn đường xiên AB = 10 cm, nên Chi nói sai.","en":"Since AB = AC, the perpendicular bisector passes through A with AM perpendicular to BC. Thus AM is shorter than AB = 10 cm, so Chi is wrong."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[10,12,10],"chu":["10 cm","12 cm","10 cm"],"alt":{"vi":"Tam giác ABC cân tại A có AB = 10 cm, BC = 12 cm và CA = 10 cm.","en":"Isosceles triangle ABC with AB = 10 cm, BC = 12 cm and CA = 10 cm."}}),
        q("iso-angle-tt5", "m7-isosceles", 3,
          {"vi":"Tam giác ABC cân tại A như hình có số đo góc ở đỉnh A bằng 2⁶ độ. Số đo góc ở đáy B là bao nhiêu độ?","en":"Isosceles triangle ABC (AB = AC) shown has vertex angle A equal to 2⁶ degrees. What is the measure of base angle B?"},
          {"vi":"58°","en":"58°"},
          [{"vi":"116°","en":"116°","loi":{"vi":"Số này là tổng của cả hai góc ở đáy B và C. Vì tam giác cân có hai góc đáy bằng nhau, con cần chia đôi phần còn lại.","en":"This is the sum of both base angles B and C. Divide the remaining angle sum by 2."}},
            {"vi":"84°","en":"84°","loi":{"vi":"Cách này tính nhầm 2⁶ thành 2 · 6. Con hãy nhân sáu thừa số 2 để tìm đúng góc ở đỉnh A trước.","en":"This miscomputes 2⁶ as 2 · 6. Multiply six factors of 2 first to find vertex angle A."}},
            {"vi":"74°","en":"74°","loi":{"vi":"Cách này tính thiếu một thừa số 2 khi tính 2⁶. Con hãy kiểm tra lại giá trị của 2⁶ rồi tính lại góc đáy.","en":"This misses one factor of 2 in 2⁶. Recheck the value of 2⁶ and recompute the base angle."}}],
          {"vi":"Góc ở đỉnh A bằng 2⁶ = 64°. Vì tam giác ABC cân tại A nên hai góc đáy bằng nhau: góc B = (180° − 64°) : 2 = 58°.","en":"Vertex angle A is 2⁶ = 64°. Since AB = AC, the base angles are equal: angle B = (180° − 64°) ÷ 2 = 58°."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[64,58,58],"chu":["","?",""],"alt":{"vi":"Tam giác ABC cân tại A, góc đáy B ghi dấu hỏi.","en":"Isosceles triangle ABC with base angle B marked with a question mark."}}),
        q("iso-angle-tt6", "m7-isosceles", 1,
          {"vi":"Bảng ghi số đo góc ở đỉnh A của bốn mẫu tam giác ABC cân tại A. Mẫu nào có cạnh đáy BC ngắn hơn cạnh bên AB và mỗi góc ở đáy lớn hơn 65°?","en":"The table lists vertex angle A of four triangles ABC isosceles at A. Which model has base BC shorter than side AB and each base angle greater than 65°?"},
          {"vi":"Mẫu 1","en":"Model 1"},
          [{"vi":"Mẫu 2","en":"Model 2","loi":{"vi":"Mẫu này có cạnh đáy ngắn hơn cạnh bên, nhưng con hãy tính số đo góc ở đáy xem đã lớn hơn 65° chưa.","en":"This model has BC shorter than AB, but calculate its base angle to see if it exceeds 65°."}},
            {"vi":"Mẫu 3","en":"Model 3","loi":{"vi":"Tam giác cân có góc ở đỉnh 60° là tam giác đều, nên các cạnh và các góc đều bằng nhau. Con hãy thử mẫu có góc đỉnh nhỏ hơn.","en":"An isosceles triangle with a 60° vertex angle is equilateral, so all sides and angles are equal. Check a smaller vertex angle."}},
            {"vi":"Mẫu 4","en":"Model 4","loi":{"vi":"Mẫu này có góc ở đỉnh lớn hơn góc ở đáy nên cạnh đáy BC lại dài hơn cạnh bên AB. Con hãy đối chiếu quan hệ góc và cạnh đối diện.","en":"Here the vertex angle exceeds each base angle, making BC longer than AB. Recheck the angle-side relationship."}}],
          {"vi":"Mẫu 1 có góc đỉnh 40° nên mỗi góc đáy bằng (180° − 40°) : 2 = 70° (lớn hơn 65°). Vì góc A nhỏ hơn góc C nên cạnh BC ngắn hơn AB.","en":"Model 1 has a 40° vertex angle, giving base angles of 70° (above 65°). Since angle A is smaller than angle C, BC is shorter than AB."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Model"},{"vi":"Góc đỉnh A","en":"Angle A"}],"hang":[[{"vi":"Mẫu 1","en":"Model 1"},"40°"],[{"vi":"Mẫu 2","en":"Model 2"},"56°"],[{"vi":"Mẫu 3","en":"Model 3"},"60°"],[{"vi":"Mẫu 4","en":"Model 4"},"80°"]],"alt":{"vi":"Bảng góc đỉnh A của 4 mẫu tam giác cân: Mẫu 1 là 40°, Mẫu 2 là 56°, Mẫu 3 là 60°, Mẫu 4 là 80°.","en":"Table of vertex angle A for 4 isosceles triangles: Model 1 is 40°, Model 2 is 56°, Model 3 is 60°, Model 4 is 80°."}}),
        q("iso-axis-tt5", "m7-isosceles", 1,
          {"vi":"Tam giác ABC cân tại A như hình có AB = AC = 6 cm. Cạnh đáy BC bằng cạnh của một hình vuông có diện tích 64 cm². Trục đối xứng của tam giác ABC cắt BC tại M. Độ dài đoạn BM là bao nhiêu?","en":"Isosceles triangle ABC (AB = AC = 6 cm) has base BC equal to the side of a 64 cm² square. The triangle's axis of symmetry meets BC at M. What is the length of BM?"},
          {"vi":"4 cm","en":"4 cm"},
          [{"vi":"8 cm","en":"8 cm","loi":{"vi":"Độ dài này là cả cạnh đáy BC. Trục đối xứng đi qua trung điểm của cạnh đáy, nên con cần chia đôi BC để tìm BM.","en":"This is the full base BC. The axis of symmetry passes through the midpoint of BC, so halve BC to find BM."}},
            {"vi":"3 cm","en":"3 cm","loi":{"vi":"Cách này chia đôi cạnh bên AB thay vì cạnh đáy BC. Con hãy tính độ dài cạnh đáy BC từ diện tích hình vuông trước.","en":"This halves side AB instead of base BC. Find base BC from the square's area first."}},
            {"vi":"16 cm","en":"16 cm","loi":{"vi":"Cách này coi số đo của hình vuông là chu vi, rồi quên chia đôi cạnh đáy. Thử đọc lại xem đó là số đo gì.","en":"This treats the measure of the square as its perimeter, then forgets to halve the base. What does that number measure?"}}],
          {"vi":"Cạnh đáy BC bằng √64 = 8 cm. Vì trục đối xứng của tam giác cân đi qua trung điểm M của đáy BC, nên BM = 8 : 2 = 4 cm.","en":"Base BC is √64 = 8 cm. Since the axis of symmetry meets BC at its midpoint M, BM = 8 ÷ 2 = 4 cm."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[6,8,6],"chu":["6 cm","?","6 cm"],"alt":{"vi":"Tam giác ABC cân tại A có AB = AC = 6 cm, cạnh đáy BC ghi dấu hỏi.","en":"Isosceles triangle ABC with AB = AC = 6 cm and base BC marked with a question mark."}}),
        q("iso-axis-tt6", "m7-isosceles", 3,
          {"vi":"Cho đoạn thẳng AB = 14 cm có đường trung trực d. Bạn Huy nói: \"Lấy điểm M trên d sao cho MA = 7 cm thì ta được tam giác MAB cân tại M với MB = 7 cm.\" Huy nói đúng hay sai?","en":"Segment AB = 14 cm has perpendicular bisector d. Huy says: \"Taking point M on d with MA = 7 cm forms an isosceles triangle MAB with MB = 7 cm.\" Is Huy right or wrong?"},
          {"vi":"Sai, vì MA + MB = 14 cm bằng AB nên ba điểm thẳng hàng","en":"Wrong, as MA + MB = 14 cm equals AB so the points are collinear"},
          [{"vi":"Đúng, vì mọi điểm trên đường trung trực đều cách đều A và B","en":"Right, as every point on the bisector is equidistant from A and B","loi":{"vi":"Điểm M đúng là có MA = MB = 7 cm, nhưng con hãy kiểm tra bất đẳng thức tam giác cho ba độ dài 7 cm, 7 cm và 14 cm.","en":"Point M does satisfy MA = MB = 7 cm, but check the triangle inequality for lengths 7 cm, 7 cm, and 14 cm."}},
            {"vi":"Sai, vì điểm M trên đường trung trực thì MB phải bằng 14 cm","en":"Wrong, as a point on the bisector must have MB = 14 cm","loi":{"vi":"Mọi điểm trên đường trung trực của AB đều có MA = MB, không nhất thiết bằng AB. Con hãy kiểm tra xem ba điểm M, A, B có tạo thành tam giác không.","en":"Every point on the bisector satisfies MA = MB, not MB = AB. Check whether M, A, and B can even form a triangle."}},
            {"vi":"Sai, vì trên đường trung trực không có điểm nào có MA = 7 cm","en":"Wrong, as no point on the bisector has MA = 7 cm","loi":{"vi":"Đường trung trực đi qua trung điểm của đoạn AB = 14 cm, nên điểm đó cách A đúng 7 cm. Con hãy xem vị trí điểm đó có tạo thành tam giác không.","en":"The bisector passes through the midpoint of AB = 14 cm, which is 7 cm from A. Check whether that point forms a triangle with A and B."}}],
          {"vi":"Vì M thuộc d nên MB = MA = 7 cm. Tuy nhiên MA + MB = 7 + 7 = 14 cm = AB (vi phạm bất đẳng thức tam giác), tức M là trung điểm AB nên không tạo thành tam giác.","en":"Since M lies on d, MB = MA = 7 cm. However, MA + MB = 14 cm = AB (violating the triangle inequality), so M is the midpoint of AB and no triangle forms."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7KetHop2Drills };
})(typeof window === 'undefined' ? globalThis : window);
