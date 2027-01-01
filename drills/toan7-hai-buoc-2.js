/* Bộ luyện Toán 7 hai bước, phần 2: 28 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan7-hai-buoc.test.js.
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
  /** Nhãn bốn góc quanh giao điểm p: góc 1 trên phải, 2 trên trái, 3 dưới trái, 4 dưới phải; nghiêng t so với phương ngang. */
  function marks(h, p, g, from, t) {
    var a = g * Math.PI / 180, s = '', k, c, lo, hi, m, D;
    for (k = 1; k <= 4; k++) {
      c = h.chu[k + from]; if (!c) continue;
      lo = (k > 2 ? Math.PI : 0) + (k % 2 ? 0 : a) - t; hi = lo + (k % 2 ? a : Math.PI - a); m = (lo + hi) / 2; D = Math.max(46, 24 / Math.sin((hi - lo) / 2));
      s += '<path d="M' + r1(p[0] + 22 * Math.cos(lo)) + ' ' + r1(p[1] - 22 * Math.sin(lo)) + ' A22 22 0 0 0 ' + r1(p[0] + 22 * Math.cos(hi)) + ' ' + r1(p[1] - 22 * Math.sin(hi)) + '" fill="none" stroke="' + RED + '" stroke-width="3" data-part="arc"/>' + tx(p[0] + D * Math.cos(m), p[1] - D * Math.sin(m) + 7, c);
    }
    return s;
  }
  function cross(h, x, y, g, from, r) { var a = g * Math.PI / 180; return ln(30, y, 370, y, INK, 3, ' data-part="line"') + ln(x - r / Math.tan(a), y + r, x + r / Math.tan(a), y - r, BLUE, 3, ' data-part="cut"') + marks(h, [x, y], g, from, 0); }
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
    'gap': function (h) {
      var n = h.diem.length, top = Math.ceil(Math.max.apply(null, h.diem.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, pt = h.diem.map(function (c, i) { return [x0 + (i + 0.5) * w, y0 - c.so / h.vach * g]; });
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      s += '<polyline points="' + pt.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>';
      h.diem.forEach(function (c, i) { s += dot(pt[i][0], pt[i][1], 6, '#7dd3fc', ' data-part="point"') + sw(pt[i][0], y0 + 26, c.nhan); });
      return [y0 + 39, s];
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
    'hai-duong': function (h) {
      var g = h.goc * Math.PI / 180, g2 = (h.goc2 === undefined ? h.goc : h.goc2), t = (g2 - h.goc) * Math.PI / 180, dx = 65 / Math.tan(g), a = [200 + dx, 75], b = [200 - dx, 205], s;
      s = ln(20, a[1], 380, a[1], INK, 3, ' data-part="line"') + ln(20, b[1] + (20 - b[0]) * Math.tan(t), 380, b[1] + (380 - b[0]) * Math.tan(t), INK, 3, ' data-part="line"');
      s += ln(a[0] + 52 / Math.tan(g), a[1] - 52, b[0] - 60 / Math.tan(g), b[1] + 60, BLUE, 3, ' data-part="cut"');
      return [280, s + marks(h, a, h.goc, 0, 0) + marks(h, b, g2, 4, t)];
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
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.toan7HaiBuoc2Drills = [
    {
      id: "toan7-hb-da-thuc", title: {"vi":"Toán 7 · Hai bước: đa thức: giá trị, cộng, trừ, nhân","en":"Maths 7 · Two steps: polynomials: values, adding and multiplying"}, goal: GOAL,
      levels: [
        lv("poly-value", "Thay số âm vào đa thức", "Putting a negative number into a polynomial"),
        lv("poly-collect", "Thu gọn, sắp xếp, tìm bậc", "Collect, order, find the degree"),
        lv("poly-root", "Nghiệm của đa thức", "Roots of a polynomial"),
        lv("pop-addsub", "Cộng, trừ đa thức", "Adding and subtracting polynomials"),
        lv("pop-mul", "Nhân đa thức", "Multiplying polynomials"),
        lv("pop-check", "Cách thử lại kết quả bằng một số cụ thể", "Checking a result by putting in a number")
      ],
      questions: [
        q("poly-value-tt3", "m7-polynomial", 1,
          {"vi":"Cho đa thức P(x) = 3x² + ax − 4, hệ số a bị che. Biết khi x = −2 thì P(−2) = 14. Hệ số a bằng bao nhiêu?","en":"In the polynomial P(x) = 3x² + ax − 4, the coefficient a is hidden. Given P(−2) = 14, what is the coefficient a?"},
          {"vi":"−3","en":"−3"},
          [{"vi":"3","en":"3","loi":{"vi":"Hãy thay thử a = 3 và x = −2 vào P(x) = 3x² + 3x − 4 xem kết quả có bằng 14 không.","en":"Test plugging a = 3 and x = −2 into P(x) = 3x² + 3x − 4 to see if it equals 14."}},
            {"vi":"−15","en":"−15","loi":{"vi":"Cách này tính nhầm (−2)² thành −4. Hãy thay x = −2 với dấu ngoặc vào 3x² rồi tính lại.","en":"This computed (−2)² as −4. Substitute x = −2 inside brackets into 3x² and check again."}},
            {"vi":"−6","en":"−6","loi":{"vi":"Hãy thử thay a = −6 và x = −2 vào 3x² + ax − 4 xem tổng nhận được là bao nhiêu.","en":"Test plugging a = −6 and x = −2 into 3x² + ax − 4 to see what value it produces."}}],
          {"vi":"Thay x = −2: P(−2) = 3 · (−2)² + a · (−2) − 4 = 12 − 2a − 4 = 8 − 2a. Từ 8 − 2a = 14 suy ra −2a = 6, nên a = −3.","en":"At x = −2: P(−2) = 3 · (−2)² + a · (−2) − 4 = 8 − 2a = 14, giving −2a = 6 and a = −3."}),
        q("poly-value-tt4", "m7-polynomial", 3,
          {"vi":"Để tính giá trị của đa thức Q(x) = −x² + 5x − 2 tại x = −3, bạn Nhi làm theo sơ đồ như hình. Bạn Nhi sai ở đâu?","en":"To evaluate Q(x) = −x² + 5x − 2 at x = −3, Nhi followed the steps shown. Where is Nhi wrong?"},
          {"vi":"Tính −(−3)² thành 9 thay vì −9","en":"Evaluated −(−3)² as 9 instead of −9"},
          [{"vi":"Tính 5 · (−3) thành −15 thay vì +15","en":"Evaluated 5 · (−3) as −15 instead of +15","loi":{"vi":"Hãy thử nhân một số dương với một số âm bằng ví dụ nhỏ như 2 · (−3) để tự kiểm chứng.","en":"Test multiplying a positive by a negative with a small example like 2 · (−3) to verify."}},
            {"vi":"Trừ sai 9 − 15 vì kết quả phải là 6","en":"Subtracted 9 − 15 wrongly instead of getting 6","loi":{"vi":"Hãy thử trên trục số: bắt đầu từ 9 rồi đi lùi 15 đơn vị sang trái xem dừng ở số dương hay âm.","en":"Check on a number line: starting at 9 and moving 15 units left lands on a positive or negative number?"}},
            {"vi":"Bạn Nhi tính đúng, kết quả Q(−3) bằng −8","en":"Nhi is right, Q(−3) equals −8","loi":{"vi":"Hãy viết −(−3)² thành phép nhân đầy đủ, rồi tính lại từ đầu.","en":"Write −(−3)² out as a full product, then work it out again from the start."}}],
          {"vi":"Ta có (−3)² = 9, nên −(−3)² = −9. Khi đó Q(−3) = −9 − 15 − 2 = −26, không phải −8.","en":"Since (−3)² = 9, we have −(−3)² = −9. Thus Q(−3) = −9 − 15 − 2 = −26, not −8."},
          {"loai":"day","o":[{"vi":"−(−3)² + 5 · (−3) − 2","en":"−(−3)² + 5 · (−3) − 2"},{"vi":"= 9 − 15 − 2","en":"= 9 − 15 − 2"},{"vi":"= −6 − 2","en":"= −6 − 2"},{"vi":"= −8","en":"= −8"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Nhi: −(−3)² + 5 · (−3) − 2; = 9 − 15 − 2; = −6 − 2; = −8.","en":"Four-box flow of Nhi's work: −(−3)² + 5 · (−3) − 2; = 9 − 15 − 2; = −6 − 2; = −8."}}),
        q("poly-collect-tt3", "m7-polynomial", 0,
          {"vi":"Cho đa thức M(x) = 5x³ + (m − 4)x² − 2x + 7 − 5x³ với m là một số. Tìm m để sau khi thu gọn, M(x) có bậc bằng 1.","en":"Given M(x) = 5x³ + (m − 4)x² − 2x + 7 − 5x³, what value of m makes the simplified polynomial have degree 1?"},
          {"vi":"4","en":"4"},
          [{"vi":"−4","en":"−4","loi":{"vi":"Hãy thay giá trị m này vào hệ số của x² xem hạng tử bậc 2 có triệt tiêu thành 0 không.","en":"Try plugging this value of m into the x² coefficient to see if the x² term cancels out to 0."}},
            {"vi":"0","en":"0","loi":{"vi":"Nếu m = 0 thì hạng tử bậc 2 vẫn còn tồn tại nên đa thức có bậc 2. Hãy tìm m để hệ số của x² bằng 0.","en":"When m = 0, the x² term still remains, giving degree 2. Find m that makes the x² coefficient 0."}},
            {"vi":"5","en":"5","loi":{"vi":"Hai hạng tử 5x³ và −5x³ đã tự triệt tiêu nhau. Nếu m = 5 thì vẫn còn 1x², nên bậc vẫn là 2.","en":"5x³ and −5x³ already cancel. With m = 5, 1x² remains, so the degree is still 2."}}],
          {"vi":"Thu gọn được M(x) = (m − 4)x² − 2x + 7. Để M(x) có bậc 1, hệ số của x² phải bằng 0, tức m − 4 = 0, suy ra m = 4.","en":"Simplifying gives M(x) = (m − 4)x² − 2x + 7. For degree 1, the x² coefficient must be 0, so m − 4 = 0 and m = 4."}),
        q("poly-collect-tt4", "m7-polynomial", 2,
          {"vi":"Nhìn bảng bốn đa thức đã thu gọn. Đa thức nào vừa có bậc 3, vừa có hệ số tự do bằng −5?","en":"Look at the table of four simplified polynomials. Which one has both degree 3 and constant term −5?"},
          {"vi":"Đa thức C","en":"Poly C"},
          [{"vi":"Đa thức A","en":"Poly A","loi":{"vi":"Đa thức này có bậc 3 nhưng hãy chú ý dấu của hệ số tự do ở cuối.","en":"This polynomial has degree 3, but check the sign of its constant term."}},
            {"vi":"Đa thức B","en":"Poly B","loi":{"vi":"Hệ số tự do đúng là −5 nhưng số mũ lớn nhất của biến lớn hơn 3. Hãy kiểm tra bậc của đa thức.","en":"The constant term is −5, but the highest exponent is greater than 3. Recheck the degree."}},
            {"vi":"Đa thức D","en":"Poly D","loi":{"vi":"Hệ số tự do bằng −5 nhưng bậc của đa thức này chỉ là 2. Hãy tìm đa thức đạt cả hai điều kiện.","en":"The constant term is −5, yet the degree is only 2. Find the one meeting both rules."}}],
          {"vi":"Đa thức C (4x³ − 2x² − 5) có số mũ cao nhất là 3 (bậc 3) và hạng tử không chứa biến là −5, đạt cả hai yêu cầu.","en":"Poly C (4x³ − 2x² − 5) has highest exponent 3 (degree 3) and constant term −5, meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Đa thức","en":"Polynomial"}],"hang":[["A","2x³ − x + 5"],["B","−x⁴ + 3x³ − 5"],["C","4x³ − 2x² − 5"],["D","3x² − 5x − 5"]],"alt":{"vi":"Bảng bốn đa thức: A là 2x³ − x + 5; B là −x⁴ + 3x³ − 5; C là 4x³ − 2x² − 5; D là 3x² − 5x − 5.","en":"Table of four polynomials: A is 2x³ − x + 5; B is −x⁴ + 3x³ − 5; C is 4x³ − 2x² − 5; D is 3x² − 5x − 5."}}),
        q("poly-root-tt3", "m7-polynomial", 2,
          {"vi":"Biết x = 3 là một nghiệm của đa thức A(x) = 2x² − 5x + c. Hệ số tự do c bằng bao nhiêu?","en":"Given that x = 3 is a root of the polynomial A(x) = 2x² − 5x + c, what is the constant term c?"},
          {"vi":"−3","en":"−3"},
          [{"vi":"3","en":"3","loi":{"vi":"Hãy thay thử c = 3 và x = 3 vào A(x) xem A(3) có bằng 0 không. Chú ý dấu khi chuyển vế.","en":"Test plugging c = 3 and x = 3 into A(x) to see if A(3) equals 0. Watch the sign when transposing."}},
            {"vi":"9","en":"9","loi":{"vi":"Thay c = 9 và x = 3 sẽ cho giá trị lớn hơn 0 rất nhiều. Hãy tính 2 · 3² − 5 · 3 trước rồi tìm c để tổng bằng 0.","en":"Plugging c = 9 at x = 3 gives a value well above 0. Evaluate 2 · 3² − 5 · 3 first."}},
            {"vi":"−33","en":"−33","loi":{"vi":"Hãy kiểm tra lại phép trừ trong 2 · 3² − 5 · 3 rồi thử thay giá trị c này vào A(3) để tự kiểm chứng.","en":"Recheck the subtraction in 2 · 3² − 5 · 3 and test plugging this value of c into A(3)."}}],
          {"vi":"Vì x = 3 là nghiệm nên A(3) = 0, tức 2 · 3² − 5 · 3 + c = 0. Ta có 18 − 15 + c = 0, suy ra 3 + c = 0, nên c = −3.","en":"Since x = 3 is a root, A(3) = 2 · 3² − 5 · 3 + c = 0, so 3 + c = 0 and c = −3."}),
        q("poly-root-tt4", "m7-polynomial", 0,
          {"vi":"Cho đa thức B(x) = x² + 4. Bạn Minh nói: \"Vì B(x) có bậc 2 nên x = −2 là một nghiệm của B(x).\" Nhận xét nào đúng?","en":"Given B(x) = x² + 4, Minh says: \"Since B(x) has degree 2, x = −2 is a root of B(x).\" Which statement is right?"},
          {"vi":"Sai, B(−2) = 8 khác 0 và B(x) không có nghiệm nào","en":"Wrong, B(−2) = 8 is nonzero and B(x) has no roots"},
          [{"vi":"Đúng, vì (−2)² = −4 nên −4 + 4 = 0","en":"Right, because (−2)² = −4 so −4 + 4 = 0","loi":{"vi":"Hãy tính lại (−2) · (−2): tích của hai số âm là số dương hay số âm?","en":"Recalculate (−2) · (−2): is the product of two negative numbers positive or negative?"}},
            {"vi":"Sai, nghiệm của B(x) phải là x = 2 mới đúng","en":"Wrong, the root of B(x) should be x = 2","loi":{"vi":"Hãy thay thử x = 2 vào B(x) = x² + 4 xem kết quả có bằng 0 không.","en":"Try plugging x = 2 into B(x) = x² + 4 to see if it equals 0."}},
            {"vi":"Sai, B(x) chỉ có một nghiệm duy nhất là x = 0","en":"Wrong, B(x) has only one root, x = 0","loi":{"vi":"Thay x = 0 vào B(x) ta được 0² + 4 = 4, vẫn khác 0. Hãy xem x² có bao giờ âm được không.","en":"Plugging x = 0 gives 0² + 4 = 4, not 0. Check whether x² can ever be negative."}}],
          {"vi":"Tại x = −2, B(−2) = (−2)² + 4 = 4 + 4 = 8 khác 0. Với mọi số x thì x² không âm nên x² + 4 luôn lớn hơn hoặc bằng 4, đa thức không có nghiệm.","en":"At x = −2, B(−2) = 4 + 4 = 8 ≠ 0. Since x² is never negative, x² + 4 is always at least 4, so B(x) has no roots."}),
        q("pop-addsub-tt3", "m7-polynomial-operations", 3,
          {"vi":"Cho đa thức A(x) = 3x² − 2x + 5 và đa thức B(x). Biết A(x) − B(x) = x² + 4x − 1. Đa thức B(x) là đa thức nào?","en":"Given A(x) = 3x² − 2x + 5 and A(x) − B(x) = x² + 4x − 1, which polynomial is B(x)?"},
          {"vi":"2x² − 6x + 6","en":"2x² − 6x + 6"},
          [{"vi":"4x² + 2x + 4","en":"4x² + 2x + 4","loi":{"vi":"Hãy thử thay x = 1 vào A(x) − B(x) với kết quả này xem có khớp với 1 + 4 − 1 = 4 không.","en":"Try plugging x = 1 into A(x) − B(x) with this choice to see if it matches 1 + 4 − 1 = 4."}},
            {"vi":"2x² + 2x + 4","en":"2x² + 2x + 4","loi":{"vi":"Khi bỏ dấu ngoặc có dấu trừ đằng trước, hãy kiểm tra dấu của từng hạng tử bằng cách thử thay x = 1.","en":"When removing brackets after a minus sign, test x = 1 to check every term's sign."}},
            {"vi":"2x² − 6x + 4","en":"2x² − 6x + 4","loi":{"vi":"Hãy thử thay x = 0 vào A(x) − B(x) xem 5 trừ số hạng tự do có bằng −1 không.","en":"Try x = 0 in A(x) − B(x) to see whether 5 minus the constant term equals −1."}}],
          {"vi":"B(x) = A(x) − (x² + 4x − 1) = (3x² − 2x + 5) − x² − 4x + 1 = 2x² − 6x + 6.","en":"B(x) = (3x² − 2x + 5) − (x² + 4x − 1) = 3x² − 2x + 5 − x² − 4x + 1 = 2x² − 6x + 6."}),
        q("pop-addsub-tt4", "m7-polynomial-operations", 1,
          {"vi":"Nam rút gọn hiệu (5x² − 3x + 2) − (2x² − 4x + 7) theo ba bước trong hình. Nam bắt đầu làm sai từ bước nào?","en":"Nam simplifies (5x² − 3x + 2) − (2x² − 4x + 7) in three steps as shown. Which step is the first mistake?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy thử thay một số cụ thể như x = 1 vào đề bài và vào từng bước để xem giá trị bắt đầu lệch từ đâu.","en":"Try plugging a concrete number like x = 1 into the prompt and each step to see where the value first changes."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy thử tính giá trị từng biểu thức tại x = 1 từ đầu đến cuối để tìm bước đầu tiên không còn bằng đề bài.","en":"Evaluate each step at x = 1 from start to finish to find the first step that no longer matches the original."}},
            {"vi":"Nam làm đúng cả ba bước","en":"Nam did all steps correctly","loi":{"vi":"Hãy thử thay x = 1 vào đề bài gốc rồi so với kết quả cuối cùng của Nam xem hai số có bằng nhau không.","en":"Plug x = 1 into the original expression and compare it with Nam's final result."}}],
          {"vi":"Ở bước 2, khi bỏ ngoặc trước có dấu trừ phải đổi dấu mọi hạng tử bên trong thành −2x² + 4x − 7. Kết quả đúng là 3x² + x − 5.","en":"In Step 2, removing brackets after a minus must flip all inner signs to −2x² + 4x − 7, giving 3x² + x − 5."},
          {"loai":"day","alt":{"vi":"Ba bước rút gọn của Nam: B1 chép đề; B2 viết 5x²−3x+2−2x²−4x+7; B3 viết 3x²−7x+9.","en":"Nam's three steps: S1 copies problem; S2 writes 5x²−3x+2−2x²−4x+7; S3 writes 3x²−7x+9."},"o":[{"vi":"B1: (5x²−3x+2)−(2x²−4x+7)","en":"S1: (5x²−3x+2)−(2x²−4x+7)"},{"vi":"B2: 5x²−3x+2−2x²−4x+7","en":"S2: 5x²−3x+2−2x²−4x+7"},{"vi":"B3: 3x²−7x+9","en":"S3: 3x²−7x+9"}]}),
        q("pop-mul-tt3", "m7-polynomial-operations", 1,
          {"vi":"Một mảnh vườn hình chữ nhật có chiều rộng (x − 2) m (với x lớn hơn 2) và diện tích là (x² + 3x − 10) m². Biểu thức biểu diễn chiều dài mảnh vườn theo x là gì?","en":"A rectangular garden has width (x − 2) m (with x over 2) and area (x² + 3x − 10) m². Which expression represents its length?"},
          {"vi":"(x + 5) m","en":"(x + 5) m"},
          [{"vi":"(x − 5) m","en":"(x − 5) m","loi":{"vi":"Hãy thử nhân (x − 2) · (x − 5) hoặc thay x = 4 để so sánh với diện tích đề bài cho.","en":"Try multiplying (x − 2) · (x − 5) or plugging in x = 4 to compare with the given area."}},
            {"vi":"(x + 2) m","en":"(x + 2) m","loi":{"vi":"Tích (x − 2) · (x + 2) không có hạng tử bậc nhất 3x và hạng tử tự do không bằng −10. Hãy thử lại.","en":"The product (x − 2) · (x + 2) has no 3x term and a different constant term. Try again."}},
            {"vi":"(x + 8) m","en":"(x + 8) m","loi":{"vi":"Hãy kiểm tra tích hai hệ số tự do (−2) và 8 xem có bằng −10 không.","en":"Check whether the product of the constant terms (−2) and 8 equals −10."}}],
          {"vi":"Ta thử nhân (x − 2) · (x + 5) = x² + 5x − 2x − 10 = x² + 3x − 10, đúng bằng diện tích mảnh vườn. Vậy chiều dài là (x + 5) m.","en":"Multiplying (x − 2) · (x + 5) gives x² + 5x − 2x − 10 = x² + 3x − 10, matching the area. So the length is (x + 5) m."}),
        q("pop-mul-tt4", "m7-polynomial-operations", 3,
          {"vi":"Hà nhân hai đa thức (2x − 1) · (x + 3) theo ba bước trong hình. Hà bắt đầu làm sai từ bước nào?","en":"Ha multiplies (2x − 1) · (x + 3) in three steps as shown. Which step is the first mistake?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy thử thay một giá trị cụ thể như x = 1 vào biểu thức gốc và vào từng bước để xem kết quả lệch từ đâu.","en":"Plug a number like x = 1 into the original product and each step to see where the value first differs."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy tính giá trị mỗi bước tại x = 1 theo đúng thứ tự từ trái sang phải để tìm bước đầu tiên cho kết quả khác đề bài.","en":"Evaluate each step at x = 1 in order to find the first step that disagrees with the original."}},
            {"vi":"Hà làm đúng cả ba bước","en":"Ha did all steps correctly","loi":{"vi":"Hãy thay x = 0 vào tích (2x − 1) · (x + 3) rồi so với kết quả cuối cùng của Hà xem có khớp không.","en":"Plug x = 0 into (2x − 1) · (x + 3) and compare it with Ha's final expression."}}],
          {"vi":"Ở bước 2, khi nhân −1 · (x + 3) ta được −x − 3 chứ không phải −x + 3. Kết quả đúng là 2x² + 5x − 3.","en":"In Step 2, multiplying −1 · (x + 3) yields −x − 3, not −x + 3. The correct result is 2x² + 5x − 3."},
          {"loai":"day","alt":{"vi":"Ba bước nhân đa thức của Hà: B1 tách 2x·(x+3) − 1·(x+3); B2 viết 2x²+6x − x+3; B3 viết 2x²+5x+3.","en":"Ha's three steps: S1 splits 2x·(x+3) − 1·(x+3); S2 writes 2x²+6x − x+3; S3 writes 2x²+5x+3."},"o":[{"vi":"B1: 2x·(x+3) − 1·(x+3)","en":"S1: 2x·(x+3) − 1·(x+3)"},{"vi":"B2: 2x²+6x − x+3","en":"S2: 2x²+6x − x+3"},{"vi":"B3: 2x²+5x+3","en":"S3: 2x²+5x+3"}]}),
        q("pop-check-tt3", "m7-polynomial-operations", 0,
          {"vi":"Bốn bạn rút gọn biểu thức P(x) = (x + 2) · (x − 3) + 6 ra các đa thức trong bảng. Khi thử nhanh bằng cách thay x = 2, kết quả của bạn nào bị loại ngay là chắc chắn sai?","en":"Four students simplify P(x) = (x + 2) · (x − 3) + 6 into the polynomials shown. Testing x = 2 quickly rules out whose result as definitely wrong?"},
          {"vi":"Dũng","en":"Dung"},
          [{"vi":"An","en":"An","loi":{"vi":"Tại x = 2, đa thức của An cho giá trị bằng 2, trùng với P(2) = 2 nên không bị loại khi thử x = 2.","en":"At x = 2, An's polynomial gives 2, matching P(2) = 2, so it is not ruled out at x = 2."}},
            {"vi":"Bình","en":"Binh","loi":{"vi":"Tại x = 2, đa thức của Bình vẫn cho giá trị bằng 2 giống P(2), nên phép thử x = 2 chưa loại được Bình.","en":"At x = 2, Binh's polynomial also gives 2 like P(2), so testing x = 2 does not rule Binh out."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Tại x = 2, đa thức của Chi cho giá trị bằng 2 trùng với P(2). Hãy tính giá trị cả 4 dòng tại x = 2.","en":"At x = 2, Chi's polynomial gives 2, matching P(2). Evaluate all four rows at x = 2."}}],
          {"vi":"Tại x = 2, P(2) = 4 · (−1) + 6 = 2. Đa thức của An, Bình, Chi đều bằng 2, riêng của Dũng là 2² + 2 = 6 khác 2 nên chắc chắn sai.","en":"At x = 2, P(2) = 4 · (−1) + 6 = 2. An, Binh, and Chi all give 2, while Dung gives 2² + 2 = 6, so Dung is definitely wrong."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"An","en":"An"},"x² − x"],[{"vi":"Bình","en":"Binh"},"2x − 2"],[{"vi":"Chi","en":"Chi"},"x² − 2"],[{"vi":"Dũng","en":"Dung"},"x² + x"]],"alt":{"vi":"Bảng kết quả 4 bạn: An (x² − x); Bình (2x − 2); Chi (x² − 2); Dũng (x² + x).","en":"Table of 4 results: An (x² − x); Binh (2x − 2); Chi (x² − 2); Dung (x² + x)."}}),
        q("pop-check-tt4", "m7-polynomial-operations", 2,
          {"vi":"Khang thử x = 1 thấy hai đa thức M(x) = x · (x + 3) và N(x) = x² + 3 đều cho giá trị bằng 4, nên kết luận M(x) = N(x) với mọi x. Khang kết luận đúng hay sai?","en":"Khang tests x = 1, finds M(x) = x · (x + 3) and N(x) = x² + 3 both equal 4, and concludes M(x) = N(x) for all x. Is Khang right?"},
          {"vi":"Sai, vì thử x = 2 thì hai đa thức cho kết quả khác nhau","en":"Wrong, testing x = 2 gives two different values"},
          [{"vi":"Đúng, vì thử x = 1 cả hai đa thức đều bằng 4","en":"Right, testing x = 1 gives 4 for both polynomials","loi":{"vi":"Hai đa thức khác nhau vẫn có thể cho cùng một giá trị tại một số x tình cờ. Hãy thử thêm x = 0 hoặc x = 2.","en":"Two different polynomials can match at one lucky value of x. Try another number like x = 0 or x = 2."}},
            {"vi":"Đúng, vì cả hai đa thức đều có bậc 2 và có số 3","en":"Right, both have degree 2 and contain the number 3","loi":{"vi":"Hãy nhân phá ngoặc M(x) = x · (x + 3) để xem số 3 đi với x hay đứng một mình.","en":"Expand M(x) = x · (x + 3) to see whether 3 is multiplied by x or stands alone."}},
            {"vi":"Sai, vì tại x = 1 thì M(1) bằng 3 còn N(1) bằng 4","en":"Wrong, at x = 1 we get M(1) = 3 while N(1) = 4","loi":{"vi":"Tại x = 1 thì M(1) = 1 · (1 + 3) = 4, trùng với N(1). Cần kiểm tra bằng một giá trị x khác hoặc khai triển.","en":"At x = 1, M(1) = 1 · 4 = 4, which matches N(1). Test a different value of x or expand M(x)."}}],
          {"vi":"Khai triển M(x) = x² + 3x khác N(x) = x² + 3. Thử x = 2 thì M(2) = 10 còn N(2) = 7, nên thử một giá trị trùng nhau chưa đủ kết luận hai đa thức bằng nhau.","en":"Expanding gives M(x) = x² + 3x, different from x² + 3. At x = 2, M(2) = 10 while N(2) = 7, so one match is not enough."})
      ]
    },
    {
      id: "toan7-hb-chia-chuyen-ve", title: {"vi":"Toán 7 · Hai bước: chia đa thức, lập biểu thức, chuyển vế","en":"Maths 7 · Two steps: dividing, writing expressions, moving terms"}, goal: GOAL,
      levels: [
        lv("pdiv-mono", "Chia cho đơn thức", "Dividing by a monomial"),
        lv("pdiv-long", "Chia đa thức một biến", "Dividing polynomials in one variable"),
        lv("aexpr-words", "Từ lời văn đến biểu thức", "From words to an expression"),
        lv("ot-order", "Thứ tự thực hiện các phép tính", "The order of operations"),
        lv("ot-move", "Quy tắc chuyển vế khi tìm x", "The transposing rule when solving for x")
      ],
      questions: [
        q("pdiv-mono-tt3", "m7-polynomial-division", 2,
          {"vi":"Một hộp gỗ hình hộp chữ nhật nặng 250 g, có chiều cao 3x (cm, với x lớn hơn 0) và thể tích là (18x³ − 12x² + 6x) cm³. Biểu thức biểu diễn diện tích đáy hộp theo x là gì?","en":"A wooden rectangular box weighs 250 g, has height 3x (cm, x over 0), and volume (18x³ − 12x² + 6x) cm³. Which expression gives its base area?"},
          {"vi":"6x² − 4x + 2","en":"6x² − 4x + 2"},
          [{"vi":"6x³ − 4x² + 2x","en":"6x³ − 4x² + 2x","loi":{"vi":"Hãy thử nhân kết quả này với chiều cao 3x xem bậc của các hạng tử có khớp với thể tích đề bài không.","en":"Multiply this choice by height 3x to check whether the powers of x match the given volume."}},
            {"vi":"6x² − 4x","en":"6x² − 4x","loi":{"vi":"Khi chia hết từng hạng tử của đa thức cho 3x, hãy kiểm tra xem hạng tử 6x chia cho 3x ra kết quả bằng bao nhiêu.","en":"When dividing every term by 3x, check what 6x divided by 3x equals."}},
            {"vi":"6x² − 12x + 6","en":"6x² − 12x + 6","loi":{"vi":"Hãy chia cả hệ số của mọi hạng tử cho 3, rồi thử thay x = 1 để so sánh tích đáy nhân cao với thể tích.","en":"Divide every term's coefficient by 3, then test x = 1 to compare base area times height with volume."}}],
          {"vi":"Diện tích đáy bằng thể tích chia chiều cao: (18x³ − 12x² + 6x) : (3x) = 6x² − 4x + 2 (cm²). Khối lượng 250 g là dữ kiện thừa.","en":"Base area equals volume divided by height: (18x³ − 12x² + 6x) ÷ (3x) = 6x² − 4x + 2. The 250 g mass is extra."}),
        q("pdiv-mono-tt4", "m7-polynomial-division", 0,
          {"vi":"Mai chia đa thức (16x⁴ − 8x³ + 4x²) cho đơn thức 4x² (x khác 0) theo ba bước trong hình. Mai bắt đầu làm sai từ bước nào?","en":"Mai divides (16x⁴ − 8x³ + 4x²) by 4x² (x not 0) in three steps as shown. Which step is the first mistake?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy thử thay x = 1 vào phép chia gốc và vào từng bước theo thứ tự để tìm bước đầu tiên cho kết quả khác đề bài.","en":"Try plugging x = 1 into the original division and each step in order to find the first mismatch."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy tính giá trị mỗi bước tại x = 1 từ bước đầu tiên trở đi xem giá trị bắt đầu lệch khỏi phép chia gốc từ đâu.","en":"Evaluate each step at x = 1 starting from the beginning to see where the value first diverges."}},
            {"vi":"Mai làm đúng cả ba bước","en":"Mai did all steps correctly","loi":{"vi":"Hãy thay x = 1 vào biểu thức gốc (16 − 8 + 4) : 4 rồi so với kết quả cuối cùng của Mai.","en":"Plug x = 1 into (16 − 8 + 4) ÷ 4 and compare it with Mai's final result."}}],
          {"vi":"Ở bước 2, 4x² : 4x² bằng 1 chứ không phải 0. Kết quả đúng của phép chia là 4x² − 2x + 1.","en":"In Step 2, 4x² ÷ 4x² equals 1, not 0. The correct quotient is 4x² − 2x + 1."},
          {"loai":"day","alt":{"vi":"Ba bước chia của Mai: B1 tách ba phép chia; B2 viết 4x² − 2x + 0; B3 viết 4x² − 2x.","en":"Mai's three steps: S1 splits three quotients; S2 writes 4x² − 2x + 0; S3 writes 4x² − 2x."},"o":[{"vi":"B1: 16x⁴:4x² − 8x³:4x² + 4x²:4x²","en":"S1: 16x⁴÷4x² − 8x³÷4x² + 4x²÷4x²"},{"vi":"B2: 4x² − 2x + 0","en":"S2: 4x² − 2x + 0"},{"vi":"B3: 4x² − 2x","en":"S3: 4x² − 2x"}]}),
        q("pdiv-long-tt3", "m7-polynomial-division", 3,
          {"vi":"Khi chia đa thức A(x) cho đa thức (x − 2), ta được thương là (2x + 3) và dư là 5. Đa thức bị chia A(x) là đa thức nào?","en":"Dividing polynomial A(x) by (x − 2) gives quotient (2x + 3) and remainder 5. Which polynomial is A(x)?"},
          {"vi":"2x² − x − 1","en":"2x² − x − 1"},
          [{"vi":"2x² − x − 6","en":"2x² − x − 6","loi":{"vi":"Kết quả này mới là tích của đa thức chia và thương, chưa cộng thêm số dư 5. Hãy thử thay x = 2 để kiểm tra số dư.","en":"This is only the divisor times the quotient, without adding remainder 5. Test x = 2 to check the remainder."}},
            {"vi":"2x² − x − 11","en":"2x² − x − 11","loi":{"vi":"Trong phép chia có dư, đa thức bị chia bằng đa thức chia nhân thương rồi cộng số dư, không trừ số dư.","en":"In division with remainder, the dividend equals divisor times quotient plus remainder, not minus remainder."}},
            {"vi":"2x² + x − 1","en":"2x² + x − 1","loi":{"vi":"Hãy thử thay x = 3 vào đa thức này rồi so với (3 − 2) · (2 · 3 + 3) + 5 xem có khớp không.","en":"Plug x = 3 into this polynomial and compare with (3 − 2) · (2 · 3 + 3) + 5."}}],
          {"vi":"Ta có A(x) = (x − 2) · (2x + 3) + 5 = 2x² + 3x − 4x − 6 + 5 = 2x² − x − 1.","en":"We have A(x) = (x − 2) · (2x + 3) + 5 = 2x² + 3x − 4x − 6 + 5 = 2x² − x − 1."}),
        q("pdiv-long-tt4", "m7-polynomial-division", 1,
          {"vi":"Tùng thực hiện phép chia (x² + 5x + 9) cho (x + 2) theo ba bước trong hình. Tùng bắt đầu làm sai từ bước nào?","en":"Tung divides (x² + 5x + 9) by (x + 2) in three steps as shown. Which step is the first mistake?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy thử thay x = 1 vào vế trái và vế phải của từng bước theo thứ tự để xem bước nào không còn đúng đẳng thức.","en":"Plug x = 1 into both sides of each step in order to see which step first fails."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy thử kiểm tra từng bước tại x = 1 từ đầu đến cuối xem thương và dư ở cuối có khớp với đa thức bị chia không.","en":"Check each step at x = 1 from start to finish to see if the final quotient and remainder match."}},
            {"vi":"Tùng làm đúng cả ba bước","en":"Tung did all steps correctly","loi":{"vi":"Hãy lấy đa thức chia nhân thương cộng dư ở kết quả cuối cùng, rồi thử tại x = 1 xem có bằng 15 không.","en":"Multiply divisor by quotient and add the stated remainder at x = 1 to see if it equals 15."}}],
          {"vi":"Hai bước trừ đầu đều đúng và cho dư cuối bằng 3, nhưng ở bước 3 Tùng lại ghi nhầm dư là −3. Kết quả đúng là thương x + 3, dư 3.","en":"The first two subtractions are right and leave remainder 3, yet Step 3 records −3. The true answer is quotient x + 3, remainder 3."},
          {"loai":"day","alt":{"vi":"Ba bước chia của Tùng: B1 ra 3x+9; B2 ra 3; B3 kết luận thương x+3, dư −3.","en":"Tung's three steps: S1 gives 3x+9; S2 gives 3; S3 concludes quotient x+3, remainder −3."},"o":[{"vi":"B1: x²+5x+9 − x·(x+2) = 3x+9","en":"S1: x²+5x+9 − x·(x+2) = 3x+9"},{"vi":"B2: 3x+9 − 3·(x+2) = 3","en":"S2: 3x+9 − 3·(x+2) = 3"},{"vi":"B3: Thương x+3, dư −3","en":"S3: Quotient x+3, rem −3"}]}),
        q("aexpr-words-tt3", "m7-algebraic-expressions", 1,
          {"vi":"Một tiệm bánh mở cửa 12 giờ mỗi ngày, bán bánh mì 15 nghìn đồng một ổ và sữa hộp 8 nghìn đồng một hộp. Chi mua a ổ bánh mì, b hộp sữa và được giảm 5 nghìn đồng cho cả hoá đơn. Biểu thức tính số tiền (nghìn đồng) Chi phải trả là gì?","en":"A bakery is open 12 hours daily, selling bread at 15 thousand dong each and milk at 8 thousand dong each. Chi buys a loaves, b cartons, and gets 5 thousand dong off the bill. Which expression gives the total (in thousands)?"},
          {"vi":"15a + 8b − 5","en":"15a + 8b − 5"},
          [{"vi":"15a + 8b + 5","en":"15a + 8b + 5","loi":{"vi":"Hoá đơn được giảm 5 nghìn đồng nên cần trừ đi 5, không phải cộng thêm 5 vào số tiền phải trả.","en":"The 5 thousand dong discount is subtracted from the bill, not added to the total."}},
            {"vi":"15b + 8a − 5","en":"15b + 8a − 5","loi":{"vi":"Biến a là số ổ bánh mì (15 nghìn) và biến b là số hộp sữa (8 nghìn), ở đây hai đơn giá đang bị đổi chỗ.","en":"Here a is loaves (15 each) and b is cartons (8 each); the two unit prices are swapped."}},
            {"vi":"23 · (a + b) − 5","en":"23 · (a + b) − 5","loi":{"vi":"Chỉ gộp đơn giá 15 + 8 = 23 khi số bánh mì và số hộp sữa luôn bằng nhau. Hãy tính riêng từng món rồi cộng lại.","en":"Combining 15 + 8 = 23 only works if a equals b. Compute each item separately and add them."}}],
          {"vi":"Tiền bánh mì là 15a, tiền sữa là 8b, giảm 5 nghìn đồng nên số tiền phải trả là 15a + 8b − 5 (nghìn đồng). Thông tin 12 giờ là dữ kiện thừa.","en":"Bread costs 15a, milk costs 8b, minus the 5 discount gives 15a + 8b − 5 thousand dong. The 12 hours is extra."}),
        q("aexpr-words-tt4", "m7-algebraic-expressions", 3,
          {"vi":"Một hội trường có m dãy ghế dài (mỗi dãy 12 ghế) và n bàn tròn (mỗi bàn 6 ghế), trong đó có 4 ghế hỏng không dùng được. Biểu thức nào trong bảng đúng và khi m = 5, n = 4 thì còn bao nhiêu ghế dùng được?","en":"A hall has m rows of 12 chairs and n round tables of 6 chairs, with 4 broken chairs that cannot be used. Which expression in the table is right, and how many usable chairs are there for m = 5, n = 4?"},
          {"vi":"Mục A, còn 80 ghế","en":"Item A, 80 chairs left"},
          [{"vi":"Mục A, còn 84 ghế","en":"Item A, 84 chairs left","loi":{"vi":"84 là tổng số ghế ban đầu khi m = 5 và n = 4, chưa trừ đi 4 ghế hỏng không dùng được.","en":"84 is the total number of chairs for m = 5 and n = 4 before subtracting the 4 broken ones."}},
            {"vi":"Mục B, còn 88 ghế","en":"Item B, 88 chairs left","loi":{"vi":"4 ghế hỏng phải được bớt đi khỏi tổng số ghế chứ không cộng thêm vào.","en":"The 4 broken chairs must be subtracted from the total rather than added."}},
            {"vi":"Mục C, còn 74 ghế","en":"Item C, 74 chairs left","loi":{"vi":"Hãy đọc kỹ xem mỗi dãy m có mấy ghế và mỗi bàn n có mấy ghế để ghép đúng hệ số.","en":"Recheck how many chairs belong to each row m and each table n to match the coefficients."}}],
          {"vi":"Số ghế dùng được là 12m + 6n − 4 (Mục A). Thay m = 5, n = 4 ta được 12 · 5 + 6 · 4 − 4 = 60 + 24 − 4 = 80 ghế.","en":"Usable chairs equal 12m + 6n − 4 (Item A). For m = 5, n = 4: 12 · 5 + 6 · 4 − 4 = 60 + 24 − 4 = 80 chairs."},
          {"loai":"bang","cot":[{"vi":"Mã","en":"Code"},{"vi":"Biểu thức","en":"Expression"}],"hang":[[{"vi":"Mục A","en":"Item A"},"12m + 6n − 4"],[{"vi":"Mục B","en":"Item B"},"12m + 6n + 4"],[{"vi":"Mục C","en":"Item C"},"6m + 12n − 4"],[{"vi":"Mục D","en":"Item D"},"18(m + n) − 4"]],"alt":{"vi":"Bảng 4 biểu thức: Mục A (12m + 6n − 4); Mục B (12m + 6n + 4); Mục C (6m + 12n − 4); Mục D (18(m + n) − 4).","en":"Table of 4 expressions: Item A (12m + 6n − 4); Item B (12m + 6n + 4); Item C (6m + 12n − 4); Item D (18(m + n) − 4)."}}),
        q("ot-order-tt3", "m7-order-transpose", 0,
          {"vi":"Tìm số nguyên a để biểu thức 24 − a · 2² có giá trị bằng 12.","en":"Find the integer a such that 24 − a · 2² equals 12."},
          {"vi":"3","en":"3"},
          [{"vi":"6","en":"6","loi":{"vi":"Hãy tính luỹ thừa 2² trước rồi thử thay a = 6 vào 24 − a · 2² xem kết quả có bằng 12 không.","en":"Evaluate 2² first, then plug a = 6 into 24 − a · 2² to see if the result is 12."}},
            {"vi":"21","en":"21","loi":{"vi":"Phép nhân và luỹ thừa thực hiện trước phép trừ. Thử thay a = 21 vào 24 − 21 · 4 sẽ ra số âm.","en":"Powers and multiplication come before subtraction. Plugging a = 21 into 24 − 21 · 4 gives a negative number."}},
            {"vi":"9","en":"9","loi":{"vi":"Hãy thử thay a = 9 vào biểu thức đề bài rồi tính luỹ thừa trước xem kết quả có bằng 12 không.","en":"Plug a = 9 into the expression and compute the power first to see if it equals 12."}}],
          {"vi":"Ta tính luỹ thừa trước: 2² = 4, nên 24 − 4a = 12. Suy ra 4a = 24 − 12 = 12, vậy a = 12 : 4 = 3.","en":"Compute the power first: 2² = 4, so 24 − 4a = 12. Thus 4a = 12 and a = 12 ÷ 4 = 3."}),
        q("ot-order-tt4", "m7-order-transpose", 2,
          {"vi":"Bốn bạn tính giá trị biểu thức 18 − 12 : 3 · 2 + 4 và ghi kết quả vào bảng. Bạn nào tính đúng theo đúng thứ tự thực hiện phép tính?","en":"Four students evaluate 18 − 12 ÷ 3 · 2 + 4 and record their answers in the table. Who followed the order of operations correctly?"},
          {"vi":"Thảo","en":"Thao"},
          [{"vi":"Lan","en":"Lan","loi":{"vi":"Khi chỉ có phép chia và phép nhân đứng liền nhau, ta tính lần lượt từ trái sang phải chứ không làm phép nhân trước.","en":"When division and multiplication appear together, work from left to right instead of multiplying first."}},
            {"vi":"Hùng","en":"Hung","loi":{"vi":"Phép nhân và phép chia phải thực hiện trước phép trừ. Không được lấy 18 − 12 trước khi chia cho 3.","en":"Multiplication and division come before subtraction; do not compute 18 − 12 before dividing by 3."}},
            {"vi":"Quân","en":"Quan","loi":{"vi":"Sau khi tính xong cụm nhân chia, hãy làm phép trừ và phép cộng lần lượt từ trái sang phải.","en":"After finishing division and multiplication, evaluate subtraction and addition from left to right."}}],
          {"vi":"Tính chia nhân từ trái sang phải: 12 : 3 = 4, rồi 4 · 2 = 8. Tiếp theo tính 18 − 8 + 4 = 10 + 4 = 14. Vậy Thảo tính đúng.","en":"Work left to right on division and multiplication: 12 ÷ 3 = 4, then 4 · 2 = 8. Next, 18 − 8 + 4 = 14. Thao is right."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"Lan","en":"Lan"},"20"],[{"vi":"Hùng","en":"Hung"},"8"],[{"vi":"Thảo","en":"Thao"},"14"],[{"vi":"Quân","en":"Quan"},"6"]],"alt":{"vi":"Bảng kết quả 4 bạn: Lan (20); Hùng (8); Thảo (14); Quân (6).","en":"Table of 4 results: Lan (20); Hung (8); Thao (14); Quan (6)."}}),
        q("ot-move-tt3", "m7-order-transpose", 2,
          {"vi":"Một bồn chứa ban đầu có một lượng nước. Sau khi tưới cây hết 12,5 lít rồi bơm thêm 8 lít thì trong bồn còn đúng 19,5 lít nước (giả sử). Hỏi ban đầu bồn có bao nhiêu lít nước?","en":"A tank holds some water initially. After using 12.5 litres to water plants and pumping in 8 litres, exactly 19.5 litres remain. How much water was in the tank at first?"},
          {"vi":"24 lít","en":"24 litres"},
          [{"vi":"15 lít","en":"15 litres","loi":{"vi":"Thử bắt đầu từ 15 lít: dùng 12,5 lít còn 2,5 lít, bơm thêm 8 lít chỉ được 10,5 lít, không khớp 19,5 lít.","en":"Starting with 15 litres: using 12.5 leaves 2.5, and adding 8 gives 10.5 litres, not 19.5."}},
            {"vi":"40 lít","en":"40 litres","loi":{"vi":"Hãy thử tính xuôi từ 40 lít: bớt 12,5 lít rồi thêm 8 lít thì còn bao nhiêu?","en":"Go forward from 40 litres: take away 12.5 litres, then add 8 litres. How much is left?"}},
            {"vi":"23 lít","en":"23 litres","loi":{"vi":"Hãy thử tính xuôi: lấy 23 − 12,5 + 8 xem có ra đúng 19,5 lít không.","en":"Check forward: compute 23 − 12.5 + 8 to see if it equals 19.5 litres."}}],
          {"vi":"Gọi lượng nước ban đầu là x (lít). Ta có x − 12,5 + 8 = 19,5. Chuyển vế ta được x = 19,5 + 12,5 − 8 = 24 lít.","en":"Let x be the starting amount. Then x − 12.5 + 8 = 19.5, so x = 19.5 + 12.5 − 8 = 24 litres."}),
        q("ot-move-tt4", "m7-order-transpose", 0,
          {"vi":"Khoa tìm số x thoả mãn 4x − 5 = 11 theo ba bước trong hình. Khoa bắt đầu làm sai từ bước nào?","en":"Khoa solves 4x − 5 = 11 in three steps as shown. Which step is the first mistake?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy thử thay giá trị x = 4 (làm đúng đề bài gốc) vào từng bước theo thứ tự để tìm bước đầu tiên không còn đúng đẳng thức.","en":"Plug x = 4 (it fits the original equation) into each step in order to find the first step that fails."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy thử thay kết quả cuối cùng x = 1,5 ngược lại vào từng bước từ đầu để xem sự lệch nhau xuất hiện ở bước nào trước tiên.","en":"Test x = 1.5 back into the original equation and each step from the start to see where the mismatch begins."}},
            {"vi":"Khoa làm đúng cả ba bước","en":"Khoa did all steps correctly","loi":{"vi":"Hãy thay x = 1,5 vào vế trái 4x − 5 xem kết quả có bằng 11 không.","en":"Plug x = 1.5 into 4x − 5 to see if it equals 11."}}],
          {"vi":"Ngay ở bước 1, khi chuyển −5 từ vế trái sang vế phải phải đổi dấu thành +5, tức 4x = 11 + 5 = 16, suy ra x = 4.","en":"Right in Step 1, transposing −5 to the right must change its sign to +5, giving 4x = 16 and x = 4."},
          {"loai":"day","alt":{"vi":"Ba bước tìm x của Khoa: B1 viết 4x = 11 − 5; B2 viết 4x = 6; B3 viết x = 1,5.","en":"Khoa's three steps: S1 writes 4x = 11 − 5; S2 writes 4x = 6; S3 writes x = 1.5."},"o":[{"vi":"B1: 4x = 11 − 5","en":"S1: 4x = 11 − 5"},{"vi":"B2: 4x = 6","en":"S2: 4x = 6"},{"vi":"B3: x = 1,5","en":"S3: x = 1.5"}]})
      ]
    },
    {
      id: "toan7-hb-goc-song-song", title: {"vi":"Toán 7 · Hai bước: góc và đường thẳng song song","en":"Maths 7 · Two steps: angles and parallel lines"}, goal: GOAL,
      levels: [
        lv("ang-pair", "Góc đối đỉnh với góc kề bù", "Vertical angles and supplementary adjacent angles"),
        lv("ang-proof", "Lập luận thay cho đo góc", "Reasoning instead of measuring angles"),
        lv("ang-bisect", "Tia phân giác của góc", "The bisector of an angle"),
        lv("par-pairs", "Cặp góc so le trong, đồng vị", "Alternate and corresponding angle pairs"),
        lv("par-test", "Cách dùng góc để kiểm tra hai đường song song", "Using angles to test whether two lines are parallel")
      ],
      questions: [
        q("ang-pair-tt3", "m7-angles", 3,
          {"vi":"Hai thanh chắn đường tàu cắt nhau tạo góc 1 và góc 2 kề bù như hình (giả sử). Biết góc 2 lớn hơn góc 1 đúng 64°. Tính số đo góc 1.","en":"Two railway gate bars intersect to form supplementary adjacent angles 1 and 2 as shown. Angle 2 is 64° larger than angle 1. Find angle 1."},
          {"vi":"58°","en":"58°"},
          [{"vi":"122°","en":"122°","loi":{"vi":"Đây là số đo của góc lớn hơn (góc 2), chưa phải góc 1. Hãy kiểm tra lại xem đề hỏi góc nào.","en":"This is the larger angle (angle 2), not angle 1. Check which angle the question asks for."}},
            {"vi":"116°","en":"116°","loi":{"vi":"Số này mới là hiệu 180° − 64° (tức hai lần góc 1), chưa chia đôi. Hãy thử cộng 116° với 116° + 64° để kiểm tra.","en":"This is 180° − 64° (twice angle 1), not halved yet. Test whether 116° and 116° + 64° sum to 180°."}},
            {"vi":"13°","en":"13°","loi":{"vi":"Hai góc kề bù có tổng bằng 180° chứ không phải 90°. Hãy thử kiểm tra tổng 13° và 13° + 64°.","en":"Supplementary angles sum to 180°, not 90°. Check whether 13° and 13° + 64° add up to 180°."}}],
          {"vi":"Vì góc 1 và góc 2 kề bù nên tổng bằng 180°. Hiệu bằng 64°, nên góc 1 bằng (180° − 64°) : 2 = 58°.","en":"Angles 1 and 2 are supplementary (sum 180°) with difference 64°, so angle 1 is (180° − 64°) ÷ 2 = 58°."},
          {"loai":"goc-giao","goc":58,"chu":{"1":"1","2":"2"},"alt":{"vi":"Hai đường thẳng cắt nhau: góc 1 ở trên bên phải, góc 2 ở trên bên trái.","en":"Two lines cross. Angle 1 is at the top right and angle 2 is at the top left."}}),
        q("ang-pair-tt4", "m7-angles", 1,
          {"vi":"Bảng ghi số đo hai góc kề nhau ở bốn khung cửa sắt (giả sử). Khung nào có hai góc vừa kề bù nhau, vừa có hiệu bằng 36°?","en":"The table lists two adjacent angles on four iron window frames. Which frame has angles that are both supplementary and differ by 36°?"},
          {"vi":"Khung A","en":"Frame A"},
          [{"vi":"Khung B","en":"Frame B","loi":{"vi":"Hai góc của khung này chênh nhau đúng 36° nhưng tổng không đạt 180°. Hãy cộng hai góc ở từng khung.","en":"These two angles differ by 36°, yet their sum is not 180°. Add both angles in each frame."}},
            {"vi":"Khung C","en":"Frame C","loi":{"vi":"Tổng hai góc bằng 180° nhưng hiệu hai góc chưa tới 36°. Hãy đối chiếu cả hai điều kiện của đề.","en":"The angles sum to 180°, but their difference is not 36°. Check both conditions."}},
            {"vi":"Khung D","en":"Frame D","loi":{"vi":"Hai góc kề bù nhau nhưng hiệu của chúng lớn hơn 36° rất nhiều. Hãy tính lại hiệu hai góc.","en":"The angles are supplementary, but their difference is much larger than 36°. Recheck the difference."}}],
          {"vi":"Khung A có 72° + 108° = 180° (kề bù) và 108° − 72° = 36°, đạt cả hai điều kiện. Ba khung kia đều thiếu một điều kiện.","en":"Frame A has 72° + 108° = 180° (supplementary) and 108° − 72° = 36°, meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Khung","en":"Frame"},{"vi":"Góc 1","en":"Angle 1"},{"vi":"Góc 2","en":"Angle 2"}],"hang":[[{"vi":"Khung A","en":"Frame A"},"72°","108°"],[{"vi":"Khung B","en":"Frame B"},"68°","104°"],[{"vi":"Khung C","en":"Frame C"},"80°","100°"],[{"vi":"Khung D","en":"Frame D"},"54°","126°"]],"alt":{"vi":"Bảng góc hai khung: A (72°, 108°); B (68°, 104°); C (80°, 100°); D (54°, 126°).","en":"Table of frame angles: A (72°, 108°); B (68°, 104°); C (80°, 100°); D (54°, 126°)."}}),
        q("ang-proof-tt3", "m7-angles", 1,
          {"vi":"Hai đường thẳng cắt nhau tạo bốn góc như hình. Biết tổng hai góc đối đỉnh 1 và 3 bằng 148°. Không dùng thước đo, tính số đo góc 2.","en":"Two lines intersect to form four angles as shown. The sum of vertical angles 1 and 3 is 148°. Without measuring, find angle 2."},
          {"vi":"106°","en":"106°"},
          [{"vi":"74°","en":"74°","loi":{"vi":"74° là số đo của góc 1 và góc 3, chưa phải góc 2 kề bù với chúng. Hãy lập luận tiếp để tìm góc 2.","en":"74° is the measure of angles 1 and 3, not the supplementary angle 2. Continue to find angle 2."}},
            {"vi":"32°","en":"32°","loi":{"vi":"148° là tổng của hai góc đối đỉnh chứ không phải riêng một góc 1. Hãy tìm số đo góc 1 trước khi dùng góc kề bù.","en":"148° is the sum of two vertical angles, not angle 1 alone. Find angle 1 before using supplementary angles."}},
            {"vi":"212°","en":"212°","loi":{"vi":"212° là tổng của cả hai góc 2 và 4 cộng lại. Hãy chia đều cho hai góc đối đỉnh bằng nhau.","en":"212° is the sum of both angles 2 and 4 together. Split evenly between the two equal vertical angles."}}],
          {"vi":"Hai góc đối đỉnh 1 và 3 bằng nhau nên mỗi góc bằng 148° : 2 = 74°. Góc 2 kề bù với góc 1 nên góc 2 = 180° − 74° = 106°.","en":"Vertical angles 1 and 3 are equal, so each is 148° ÷ 2 = 74°. Angle 2 is supplementary to angle 1, giving 180° − 74° = 106°."},
          {"loai":"goc-giao","goc":74,"chu":{"1":"1","2":"?","3":"3"},"alt":{"vi":"Hai đường thẳng cắt nhau: góc 1 và góc 3 đối đỉnh, góc 2 kề bù với góc 1 được đánh dấu ?.","en":"Two intersecting lines: angles 1 and 3 are vertical, and angle 2 adjacent to angle 1 is marked ?."}}),
        q("ang-proof-tt4", "m7-angles", 3,
          {"vi":"Hai đường thẳng cắt nhau tại O tạo một góc bằng 46°. Bạn Kiên nói: \"Tổng ba góc còn lại quanh O bằng 314° và trong đó có hai góc bằng nhau.\" Nhận xét nào đúng?","en":"Two lines intersect at O forming a 46° angle. Kien says: \"The other three angles around O sum to 314° and two of them are equal.\" Which statement is right?"},
          {"vi":"Kiên nói đúng, hai góc bằng nhau đó đều bằng 134°","en":"Kien is right, and those two equal angles are each 134°"},
          [{"vi":"Kiên nói sai, tổng ba góc còn lại chỉ bằng 134°","en":"Kien is wrong, the other three angles sum to only 134°","loi":{"vi":"134° chỉ là số đo của một góc kề bù, còn quanh giao điểm O có tới bốn góc với tổng là 360°.","en":"134° is only one supplementary angle, while all four angles around O total 360°."}},
            {"vi":"Kiên nói sai, cả ba góc còn lại đều bằng nhau","en":"Kien is wrong, all three remaining angles are equal","loi":{"vi":"Hãy tính cụ thể số đo từng góc trong ba góc còn lại bằng tính chất đối đỉnh và kề bù.","en":"Compute each of the three remaining angles using vertical and supplementary angle properties."}},
            {"vi":"Kiên nói đúng, hai góc bằng nhau đó đều bằng 46°","en":"Kien is right, and those two equal angles are each 46°","loi":{"vi":"Trong ba góc còn lại chỉ có một góc đối đỉnh bằng 46°, còn hai góc kia đều kề bù với 46°.","en":"Among the three remaining angles, only one vertical angle is 46°, while the other two are supplementary to 46°."}}],
          {"vi":"Quanh O có tổng bốn góc là 360°, nên tổng ba góc còn lại là 360° − 46° = 314°. Ba góc đó gồm một góc 46° và hai góc đối đỉnh cùng bằng 134°.","en":"Around O, all four angles sum to 360°, leaving 360° − 46° = 314° for the other three: one 46° angle and two 134° angles."}),
        q("ang-bisect-tt3", "m7-angles", 0,
          {"vi":"Hai thanh tre dài 1,2 m bắt chéo nhau tạo góc 1 bằng 52° và góc 2 kề bù như hình (giả sử). Tia phân giác của góc 2 chia góc 2 thành hai góc nhỏ. Mỗi góc nhỏ bằng bao nhiêu độ?","en":"Two 1.2 m bamboo sticks cross to form a 52° angle 1 and supplementary angle 2 as shown. The angle bisector of angle 2 splits it into two equal parts. How large is each part?"},
          {"vi":"64°","en":"64°"},
          [{"vi":"128°","en":"128°","loi":{"vi":"128° là số đo của cả góc 2, chưa chia đôi theo tia phân giác. Hãy tìm nửa góc 2.","en":"128° is all of angle 2 before bisecting. Find half of angle 2."}},
            {"vi":"26°","en":"26°","loi":{"vi":"26° là nửa của góc 1 (52°), trong khi đề hỏi tia phân giác của góc 2 kề bù với góc 1.","en":"26° is half of angle 1 (52°), whereas the question asks for the bisector of angle 2."}},
            {"vi":"19°","en":"19°","loi":{"vi":"Hai góc kề bù có tổng 180° chứ không phải 90°. Hãy tính lại số đo góc 2 trước khi chia đôi.","en":"Supplementary angles sum to 180°, not 90°. Recalculate angle 2 before halving."}}],
          {"vi":"Góc 2 kề bù với góc 1 nên bằng 180° − 52° = 128°. Tia phân giác chia góc 2 thành hai góc nhỏ, mỗi góc 128° : 2 = 64°. Chiều dài 1,2 m là dữ kiện thừa.","en":"Angle 2 is 180° − 52° = 128°. Its bisector splits it into two 128° ÷ 2 = 64° angles. The 1.2 m length is extra."},
          {"loai":"goc-giao","goc":52,"chu":{"1":"52°","2":"2"},"alt":{"vi":"Hai đường thẳng cắt nhau: góc 1 ở trên bên phải bằng 52°, góc 2 ở trên bên trái.","en":"Two lines cross. Angle 1 at the top right is 52°, and angle 2 is at the top left."}}),
        q("ang-bisect-tt4", "m7-angles", 2,
          {"vi":"Cho góc xOy bằng 84° và tia Oz sao cho góc xOz bằng 42°. Bạn Lan khẳng định: \"Chắc chắn tia Oz là tia phân giác của góc xOy.\" Nhận xét nào đúng?","en":"Given angle xOy = 84° and ray Oz such that angle xOz = 42°. Lan claims: \"Ray Oz is certainly the angle bisector of angle xOy.\" Which statement is right?"},
          {"vi":"Sai, vì tia Oz có thể nằm ngoài góc xOy","en":"Wrong, because ray Oz could lie outside angle xOy"},
          [{"vi":"Đúng, vì 42° bằng đúng một nửa của 84°","en":"Right, because 42° is exactly half of 84°","loi":{"vi":"Hãy thử vẽ tia Oz nằm ở phía bên ngoài cạnh Ox sao cho góc xOz vẫn bằng 42° xem Oz có chia đôi góc xOy không.","en":"Try sketching ray Oz outside ray Ox with angle xOz = 42° to see if Oz still bisects angle xOy."}},
            {"vi":"Sai, vì góc xOz phải bằng 84° mới là phân giác","en":"Wrong, because angle xOz must be 84° to bisect","loi":{"vi":"Tia phân giác chia góc 84° thành hai góc 42° là đúng về số đo, chỉ thiếu điều kiện về vị trí của tia.","en":"A bisector does split 84° into two 42° angles; check what position condition is missing."}},
            {"vi":"Đúng, vì hai tia Ox và Oz tạo góc nhọn nhỏ hơn 84°","en":"Right, because rays Ox and Oz form an acute angle under 84°","loi":{"vi":"Muốn là tia phân giác của một góc, tia đó cần thoả đủ hai điều kiện: nằm trong góc và chia thành hai góc bằng nhau.","en":"An angle bisector needs two conditions: lying inside the angle and splitting it into two equal angles."}}],
          {"vi":"Tia Oz có thể nằm ngoài góc xOy (về phía tia Ox) mà vẫn tạo góc xOz = 42°. Phải có thêm điều kiện tia Oz nằm giữa Ox và Oy mới chắc chắn là tia phân giác.","en":"Ray Oz can lie outside angle xOy while still making angle xOz = 42°. It must also lie between Ox and Oy to be the bisector."}),
        q("par-pairs-tt3", "m7-parallel", 2,
          {"vi":"Hai thanh ray tàu song song bị một đường nối cắt qua như hình (giả sử). Biết góc 5 bằng 118°. Tính số đo góc 2.","en":"Two parallel rails are crossed by a connector line as shown. Given angle 5 is 118°, find angle 2."},
          {"vi":"62°","en":"62°"},
          [{"vi":"118°","en":"118°","loi":{"vi":"Góc 1 mới đồng vị và bằng góc 5 (118°), còn góc 2 kề bù với góc 1. Hãy kiểm tra vị trí hai góc trên hình.","en":"Angle 1 is corresponding and equal to angle 5 (118°), while angle 2 is supplementary to angle 1."}},
            {"vi":"28°","en":"28°","loi":{"vi":"Hai góc kề bù có tổng 180° chứ không phải 90°. Hãy tính góc 1 trước rồi tìm góc kề bù với góc 1.","en":"Supplementary angles sum to 180°, not 90°. Find angle 1 first, then its supplement."}},
            {"vi":"59°","en":"59°","loi":{"vi":"Góc 2 không bằng một nửa góc 5. Hãy tìm góc đồng vị với góc 5 ở giao điểm trên rồi dùng tính chất kề bù.","en":"Angle 2 is not half of angle 5. Find the angle corresponding to angle 5 at the top intersection first."}}],
          {"vi":"Vì hai thanh ray song song nên góc 1 đồng vị với góc 5 và bằng 118°. Góc 2 kề bù với góc 1 nên bằng 180° − 118° = 62°.","en":"Since the rails are parallel, angle 1 corresponds to angle 5 and equals 118°. Angle 2 is supplementary to angle 1: 180° − 118° = 62°."},
          {"loai":"hai-duong","goc":118,"chu":{"1":"1","2":"?","5":"118°"},"alt":{"vi":"Hai đường ngang song song bị đường xiên cắt. Góc 5 bằng 118°. Ở giao điểm trên, góc 1 bên phải, góc 2 bên trái ghi dấu ?.","en":"Two parallel lines cut by a slanted line. Angle 5 is 118°. At the top crossing, angle 1 is on the right and angle 2, marked ?, is on the left."}}),
        q("par-pairs-tt4", "m7-parallel", 0,
          {"vi":"Hai mép đường băng song song bị vạch sơn chéo cắt qua như hình: góc 3 bằng 68°, góc 6 ghi dấu ?. Bạn Đức nói góc 6 bằng 68° vì là góc so le trong với góc 3. Nhận xét nào đúng?","en":"Two parallel runway edges are crossed by a stripe as shown: angle 3 is 68° and angle 6 is marked ?. Duc says angle 6 is 68° because it is alternate interior to angle 3. Which statement is right?"},
          {"vi":"Sai, góc 3 và góc 6 trong cùng phía nên góc 6 bằng 112°","en":"Wrong, angles 3 and 6 are same-side interior so angle 6 is 112°"},
          [{"vi":"Đúng, vì hai góc cùng nằm giữa hai đường song song thì bằng nhau","en":"Right, because two angles between parallel lines are always equal","loi":{"vi":"Hai góc nằm trong hai đường song song có thể là so le trong (bằng nhau) hoặc trong cùng phía (bù nhau). Hãy nhìn vị trí của góc 3 và góc 6.","en":"Interior angles can be alternate interior (equal) or same-side interior (supplementary). Check where angles 3 and 6 sit."}},
            {"vi":"Sai, góc 3 và góc 6 là hai góc đồng vị nên tổng bằng 180°","en":"Wrong, angles 3 and 6 are corresponding so they sum to 180°","loi":{"vi":"Hai góc đồng vị thì bằng nhau, còn góc 3 và góc 6 đều nằm phía trong và cùng bên trái đường xiên.","en":"Corresponding angles are equal, whereas angles 3 and 6 both lie inside and on the left of the transversal."}},
            {"vi":"Đúng, vì góc 3 và góc 6 nằm ở hai phía của đường cắt","en":"Right, because angles 3 and 6 lie on opposite sides of the transversal","loi":{"vi":"Hãy nhìn kỹ hình vẽ: cả góc 3 và góc 6 đều nằm ở phía bên trái của đường xiên.","en":"Look closely at the figure: both angles 3 and 6 lie on the left side of the transversal."}}],
          {"vi":"Góc 3 và góc 6 cùng nằm bên trái đường xiên và ở giữa hai đường song song nên là hai góc trong cùng phía, có tổng 180°. Vậy góc 6 = 180° − 68° = 112°.","en":"Angles 3 and 6 are same-side interior angles, so they sum to 180°. Thus angle 6 = 180° − 68° = 112°."},
          {"loai":"hai-duong","goc":68,"chu":{"3":"68°","6":"?"},"alt":{"vi":"Hai đường ngang song song bị đường xiên cắt: góc 3 bằng 68°, góc 6 cùng bên trái ở giao điểm dưới ghi ?.","en":"Two parallel lines cut by a transversal: angle 3 is 68°, angle 6 on the same left side below is marked ?."}}),
        q("par-test-tt3", "m7-parallel", 3,
          {"vi":"Hai thanh gỗ ngang bị một thanh chéo cắt qua như hình, biết góc 4 bằng 104° (giả sử). Để hai thanh gỗ song song với nhau thì góc 5 phải bằng bao nhiêu độ?","en":"Two horizontal wooden beams are crossed by a brace as shown, with angle 4 equal to 104°. What must angle 5 be for the two beams to be parallel?"},
          {"vi":"76°","en":"76°"},
          [{"vi":"104°","en":"104°","loi":{"vi":"Góc 4 và góc 5 cùng nằm bên phải đường xiên và ở phía trong (trong cùng phía), không phải so le trong. Hãy kiểm tra tổng hai góc.","en":"Angles 4 and 5 are same-side interior, not alternate interior. Check what their sum must be for parallel lines."}},
            {"vi":"14°","en":"14°","loi":{"vi":"Hai góc trong cùng phía cần có tổng 180° chứ không phải chênh 90°. Hãy tính góc 3 kề bù với góc 4 trước.","en":"Same-side interior angles must sum to 180°. Find angle 3 supplementary to angle 4 first."}},
            {"vi":"52°","en":"52°","loi":{"vi":"Nếu góc 5 bằng 52° thì tổng góc 4 và góc 5 chỉ là 156°, chưa đủ 180° để hai đường song song.","en":"If angle 5 is 52°, then angles 4 and 5 sum to 156°, not 180°, so the beams are not parallel."}}],
          {"vi":"Góc 4 và góc 5 là hai góc trong cùng phía. Để hai thanh gỗ song song, góc 3 (kề bù góc 4) phải bằng góc 5, tức góc 5 = 180° − 104° = 76°.","en":"Angles 4 and 5 are same-side interior. For parallel beams, angle 5 must equal 180° − 104° = 76°."},
          {"loai":"hai-duong","goc":76,"chu":{"3":"3","4":"104°","5":"?"},"alt":{"vi":"Hai đường ngang bị đường xiên cắt. Ở giao điểm trên, góc 3 bên trái, góc 4 bên phải bằng 104°. Góc 5 ở giao điểm dưới, bên phải, ghi dấu ?.","en":"Two lines cut by a slanted line. At the top crossing, angle 3 is on the left and angle 4 on the right is 104°. Angle 5, at the lower crossing on the right, is marked ?."}}),
        q("par-test-tt4", "m7-parallel", 1,
          {"vi":"Khi kiểm tra hai vạch kẻ sân bằng một thước thẳng cắt ngang, ta đo được góc 1 bằng 112° và góc 6 bằng 68° như hình (giả sử). Kết luận nào đúng?","en":"Checking two court lines with a straightedge gives angle 1 = 112° and angle 6 = 68° as shown. Which conclusion is right?"},
          {"vi":"Hai vạch song song vì góc 5 kề bù góc 6 bằng 112°","en":"The lines are parallel since angle 5 supplements angle 6 to 112°"},
          [{"vi":"Không song song vì 112° và 68° không bằng nhau","en":"Not parallel because 112° and 68° are not equal","loi":{"vi":"Góc 1 và góc 6 không phải cặp góc đồng vị hay so le trong. Hãy tính góc 5 kề bù với góc 6 rồi mới so với góc 1.","en":"Angles 1 and 6 are neither corresponding nor alternate interior. Find angle 5 supplementary to angle 6 first."}},
            {"vi":"Hai vạch song song vì góc 1 và góc 6 là cặp góc đồng vị","en":"Parallel because angles 1 and 6 are corresponding angles","loi":{"vi":"Góc 1 nằm bên phải đường cắt còn góc 6 nằm bên trái, nên chúng không đồng vị. Hãy tìm góc đồng vị đúng với góc 1.","en":"Angle 1 is on the right of the transversal while angle 6 is on the left, so they are not corresponding."}},
            {"vi":"Chưa đủ dữ kiện để kết luận hai vạch có song song không","en":"Not enough information to decide if the lines are parallel","loi":{"vi":"Từ góc 6 ta tính ngay được cả bốn góc ở giao điểm dưới rồi so cặp góc đồng vị với giao điểm trên.","en":"From angle 6 you can find all four angles at the lower intersection and compare corresponding angles."}}],
          {"vi":"Góc 5 kề bù với góc 6 nên góc 5 = 180° − 68° = 112°. Do góc 5 = góc 1 = 112° và ở vị trí đồng vị nên hai vạch kẻ song song.","en":"Angle 5 supplements angle 6, so angle 5 = 180° − 68° = 112°. Equal corresponding angles (1 and 5) prove the lines are parallel."},
          {"loai":"hai-duong","goc":112,"chu":{"1":"112°","5":"5","6":"68°"},"alt":{"vi":"Hai đường ngang bị đường xiên cắt. Góc 1 ở trên bên phải bằng 112°. Ở giao điểm dưới, góc 5 bên phải, góc 6 bên trái bằng 68°.","en":"Two lines cut by a slanted line. Angle 1 at the top right is 112°. At the lower crossing, angle 5 is on the right and angle 6 on the left is 68°."}})
      ]
    },
    {
      id: "toan7-hb-tam-giac", title: {"vi":"Toán 7 · Hai bước: cạnh và góc của tam giác","en":"Maths 7 · Two steps: sides and angles of triangles"}, goal: GOAL,
      levels: [
        lv("tri-ineq", "Bất đẳng thức tam giác", "The triangle inequality"),
        lv("tri-angle", "Góc và cạnh đối diện", "Angles and opposite sides"),
        lv("tri-perp", "Đường vuông góc và đường xiên", "Perpendicular and oblique lines"),
        lv("cong-sum", "Tổng ba góc của tam giác", "The angle sum of a triangle"),
        lv("cong-case", "Các trường hợp bằng nhau của tam giác", "The congruence cases for triangles")
      ],
      questions: [
        q("tri-ineq-tt3", "m7-triangle-sides", 1,
          {"vi":"Bạn An có sẵn hai que. An thử thêm que thứ ba, độ dài là số nguyên xăng-ti-mét, thì thấy chỉ các que từ 6 cm đến 12 cm ghép được tam giác. Hai que có sẵn dài bao nhiêu?","en":"An has two sticks. An tries a third stick with a whole number of centimetres. Only sticks from 6 cm to 12 cm make a triangle. How long are the first two sticks?"},
          {"vi":"4 cm và 9 cm","en":"4 cm and 9 cm"},
          [{"vi":"5 cm và 8 cm","en":"5 cm and 8 cm","loi":{"vi":"Hãy thử que thứ ba dài 4 cm với hai que này xem có ghép được tam giác không.","en":"Try a 4 cm third stick with these two. Does it make a triangle?"}},
            {"vi":"6 cm và 12 cm","en":"6 cm and 12 cm","loi":{"vi":"Cách này lấy luôn hai số trong đề. Hãy thử que thứ ba dài 6 cm với hai que này.","en":"This just takes the two numbers in the question. Try a 6 cm third stick with these two."}},
            {"vi":"3 cm và 8 cm","en":"3 cm and 8 cm","loi":{"vi":"Hãy thử que thứ ba dài 12 cm với hai que này xem có khép kín được không.","en":"Try a 12 cm third stick with these two. Can the triangle close?"}}],
          {"vi":"Que thứ ba phải dài hơn hiệu và ngắn hơn tổng hai que kia. Hiệu là 9 − 4 = 5, tổng là 9 + 4 = 13, nên que thứ ba dài từ 6 cm đến 12 cm.","en":"The third stick must be longer than the difference and shorter than the sum of the other two. 9 − 4 = 5 and 9 + 4 = 13, so it can be 6 cm to 12 cm."}),
        q("tri-ineq-tt4", "m7-triangle-sides", 3,
          {"vi":"Trong hộp có bốn que dài 3 cm, 5 cm, 7 cm và 9 cm, mỗi loại một que. Chọn ba que để ghép thành tam giác thì có mấy cách chọn?","en":"A box has four sticks: 3 cm, 5 cm, 7 cm and 9 cm, one of each. In how many ways can you pick three sticks that make a triangle?"},
          {"vi":"3 cách","en":"3 ways"},
          [{"vi":"4 cách","en":"4 ways","loi":{"vi":"Hãy liệt kê từng bộ ba que rồi cộng hai que ngắn, so với que dài nhất.","en":"List each set of three sticks. Add the two short ones and compare with the longest."}},
            {"vi":"2 cách","en":"2 ways","loi":{"vi":"Hãy bỏ lần lượt từng que ra khỏi hộp để không sót bộ nào.","en":"Leave out one stick at a time, so you do not miss a set."}},
            {"vi":"1 cách","en":"1 way","loi":{"vi":"Tam giác không cần có các cạnh gần bằng nhau. Hãy thử lại với bộ có que 3 cm.","en":"The sides do not need to be nearly equal. Try again with sets that use the 3 cm stick."}}],
          {"vi":"Có bốn bộ ba que. Bộ 3, 5, 9 không ghép được vì 3 + 5 = 8 bé hơn 9. Ba bộ còn lại đều ghép được.","en":"There are four sets of three. The set 3, 5, 9 fails because 3 + 5 = 8 is less than 9. The other three sets work."}),
        q("tri-angle-tt3", "m7-triangle-sides", 0,
          {"vi":"Một biển báo hình tam giác ABC có góc A bằng 64° và góc B bằng 48° như hình (giả sử). Cạnh nào của biển báo dài nhất?","en":"A triangular sign ABC has angle A = 64° and angle B = 48° as shown. Which side of the sign is the longest?"},
          {"vi":"Cạnh AB","en":"Side AB"},
          [{"vi":"Cạnh BC","en":"Side BC","loi":{"vi":"Cạnh BC đối diện góc A (64°), nhưng hãy tính số đo góc C còn lại trước khi kết luận góc nào lớn nhất.","en":"Side BC is opposite angle A (64°), but calculate angle C first before deciding which angle is largest."}},
            {"vi":"Cạnh AC","en":"Side AC","loi":{"vi":"Cạnh AC đối diện góc B (48°), là góc bé nhất trong tam giác. Cạnh dài nhất phải đối diện góc lớn nhất.","en":"Side AC is opposite angle B (48°), the smallest angle. The longest side lies opposite the largest angle."}},
            {"vi":"Chưa xác định được vì chưa biết độ dài các cạnh","en":"Cannot be determined without side lengths","loi":{"vi":"Trong một tam giác, biết số đo ba góc luôn đủ để so sánh thứ tự độ dài ba cạnh.","en":"Knowing all three angles of a triangle is always enough to order its three sides by length."}}],
          {"vi":"Góc C bằng 180° − 64° − 48° = 68°. Vì góc C là góc lớn nhất nên cạnh đối diện với góc C là cạnh AB dài nhất.","en":"Angle C is 180° − 64° − 48° = 68°. Since angle C is largest, the side opposite it, AB, is longest."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[64,48,68],"chu":["64°","48°","?"],"alt":{"vi":"Tam giác ABC có góc A bằng 64°, góc B bằng 48°, góc C ghi dấu ?.","en":"Triangle ABC with angle A = 64°, angle B = 48°, and angle C marked ?."}}),
        q("tri-angle-tt4", "m7-triangle-sides", 2,
          {"vi":"Tam giác MNP có chu vi 26 cm, biết cạnh MN = 9 cm và NP = 7 cm. Thứ tự ba góc của tam giác từ bé đến lớn là gì?","en":"Triangle MNP has perimeter 26 cm, with MN = 9 cm and NP = 7 cm. What is the order of its three angles from smallest to largest?"},
          {"vi":"Góc M, góc P, góc N","en":"Angle M, angle P, angle N"},
          [{"vi":"Góc P, góc M, góc N","en":"Angle P, angle M, angle N","loi":{"vi":"Hãy tìm cạnh MP trước rồi kiểm tra xem cạnh nào ngắn nhất thì góc đối diện cạnh đó bé nhất.","en":"Find side MP first, then match the shortest side to the smallest opposite angle."}},
            {"vi":"Góc N, góc P, góc M","en":"Angle N, angle P, angle M","loi":{"vi":"Thứ tự này đang xếp từ lớn đến bé thay vì từ bé đến lớn. Hãy đọc kỹ yêu cầu sắp xếp.","en":"This order runs from largest to smallest instead of smallest to largest. Reread the required order."}},
            {"vi":"Góc M, góc N, góc P","en":"Angle M, angle N, angle P","loi":{"vi":"Cạnh MP dài 10 cm lớn hơn cạnh MN (9 cm), nên góc đối diện MP phải lớn hơn góc đối diện MN.","en":"Side MP (10 cm) is longer than MN (9 cm), so the angle opposite MP must exceed the angle opposite MN."}}],
          {"vi":"Cạnh MP = 26 − 9 − 7 = 10 cm. Vì NP (7 cm) bé hơn MN (9 cm) bé hơn MP (10 cm) nên các góc đối diện theo thứ tự tăng dần là góc M, góc P, góc N.","en":"Side MP = 26 − 9 − 7 = 10 cm. Ordering sides NP (7), MN (9), MP (10) from shortest to longest gives angles M, P, N."}),
        q("tri-perp-tt3", "m7-triangle-sides", 2,
          {"vi":"Từ trạm gác A ở ngoài mép đường thẳng d, kẻ đường vuông góc AH và hai đường xiên AM, AN với HM = 6 m, HN = 11 m (giả sử). Biết AM = 10 m, nhận xét nào chắc chắn đúng?","en":"From guard post A, away from a straight road d, perpendicular AH and obliques AM, AN meet d with HM = 6 m and HN = 11 m. Given AM = 10 m, which statement must be true?"},
          {"vi":"AH ngắn hơn 10 m và AN dài hơn 10 m","en":"AH is shorter than 10 m and AN is longer than 10 m"},
          [{"vi":"AH dài hơn 10 m và AN ngắn hơn 10 m","en":"AH is longer than 10 m and AN is shorter than 10 m","loi":{"vi":"Đường vuông góc luôn là đường ngắn nhất, còn đường xiên có hình chiếu lớn hơn thì dài hơn. Hãy vẽ phác ra giấy.","en":"The perpendicular is always shortest, and a larger projection gives a longer oblique. Sketch it to check."}},
            {"vi":"AH bằng 10 m và AN dài hơn 10 m","en":"AH equals 10 m and AN is longer than 10 m","loi":{"vi":"Vì M khác H nên đường xiên AM luôn dài hơn đường vuông góc AH, không thể bằng nhau.","en":"Since M is not H, oblique AM is strictly longer than perpendicular AH; they cannot be equal."}},
            {"vi":"Cả AH và AN đều ngắn hơn 10 m","en":"Both AH and AN are shorter than 10 m","loi":{"vi":"Hãy so sánh hai hình chiếu HM = 6 m và HN = 11 m để xem AN dài hơn hay ngắn hơn AM.","en":"Compare the projections HM = 6 m and HN = 11 m to see whether AN is longer or shorter than AM."}}],
          {"vi":"Đường vuông góc AH ngắn hơn đường xiên AM (10 m). Vì hình chiếu HN (11 m) lớn hơn HM (6 m) nên đường xiên AN dài hơn AM (10 m).","en":"Perpendicular AH is shorter than oblique AM (10 m). Since HN (11 m) exceeds HM (6 m), oblique AN is longer than 10 m. The 4 m height is extra."}),
        q("tri-perp-tt4", "m7-triangle-sides", 0,
          {"vi":"Từ trạm cứu hộ A ra bờ hồ thẳng d, khoảng cách vuông góc AH dài 12 m (giả sử). Nhìn bảng khoảng cách bốn điểm trên d tới H và độ dài dây nối từ A. Dòng nào ghi số đo vô lí?","en":"From rescue post A to straight shore d, perpendicular AH is 12 m. Look at the table of four shore points, their distance to H, and cable length from A. Which row is impossible?"},
          {"vi":"Điểm P","en":"Point P"},
          [{"vi":"Điểm M","en":"Point M","loi":{"vi":"Dây nối AM dài 13 m lớn hơn đường vuông góc 12 m nên hoàn toàn có thể xảy ra. Hãy so từng dây nối với 12 m.","en":"Cable AM (13 m) is longer than the 12 m perpendicular, which is valid. Compare each cable with 12 m."}},
            {"vi":"Điểm N","en":"Point N","loi":{"vi":"Điểm N xa H hơn M (9 m so với 5 m) và dây nối 15 m cũng dài hơn 13 m, rất hợp lí. Hãy kiểm tra dòng khác.","en":"N is farther from H than M (9 m vs 5 m) and 15 m exceeds 13 m, which is consistent. Check the other rows."}},
            {"vi":"Điểm Q","en":"Point Q","loi":{"vi":"Điểm Q xa H nhất (20 m) và có dây nối dài nhất (23 m), đúng quy luật đường xiên. Hãy tìm dòng ngược quy luật.","en":"Q is farthest from H (20 m) with the longest cable (23 m), matching the rule. Find the row that breaks it."}}],
          {"vi":"Mọi đường xiên kẻ từ A đến d đều phải dài hơn đường vuông góc AH = 12 m. Điểm P ghi dây nối 11 m ngắn hơn 12 m nên vô lí.","en":"Every oblique from A to d must exceed perpendicular AH = 12 m. Point P lists 11 m, which is shorter than 12 m and impossible."},
          {"loai":"bang","cot":[{"vi":"Điểm","en":"Point"},{"vi":"Cách H","en":"To H"},{"vi":"Dây nối","en":"Cable"}],"hang":[[{"vi":"Điểm M","en":"Point M"},"5 m","13 m"],[{"vi":"Điểm N","en":"Point N"},"9 m","15 m"],[{"vi":"Điểm P","en":"Point P"},"16 m","11 m"],[{"vi":"Điểm Q","en":"Point Q"},"20 m","23 m"]],"alt":{"vi":"Bảng khoảng cách tới H và dây nối A: M (5 m, 13 m); N (9 m, 15 m); P (16 m, 11 m); Q (20 m, 23 m).","en":"Table of distance to H and cable from A: M (5 m, 13 m); N (9 m, 15 m); P (16 m, 11 m); Q (20 m, 23 m)."}}),
        q("cong-sum-tt3", "m7-congruent-triangles", 3,
          {"vi":"Một khung giàn giáo hình tam giác ABC có góc A bằng 54° và góc B bằng 78° như hình (giả sử). Góc ngoài tại đỉnh C của khung tam giác bằng bao nhiêu độ?","en":"A triangular scaffold frame ABC has angle A = 54° and angle B = 78° as shown. What is the measure of the exterior angle at vertex C?"},
          {"vi":"132°","en":"132°"},
          [{"vi":"48°","en":"48°","loi":{"vi":"48° là số đo góc trong tại đỉnh C, trong khi đề hỏi góc ngoài tại đỉnh C. Hãy tính góc kề bù với góc trong đó.","en":"48° is the interior angle at C, whereas the question asks for the exterior angle at C. Find its supplement."}},
            {"vi":"126°","en":"126°","loi":{"vi":"126° là góc ngoài tại đỉnh A, không phải tại đỉnh C. Hãy kiểm tra xem góc ngoài tại C bằng tổng hai góc trong nào.","en":"126° is the exterior angle at A, not at C. Check which two interior angles sum to the exterior angle at C."}},
            {"vi":"102°","en":"102°","loi":{"vi":"102° là góc ngoài tại đỉnh B. Hãy vẽ kéo dài một cạnh qua đỉnh C để nhìn đúng góc cần tìm.","en":"102° is the exterior angle at B. Extend a side through vertex C to see the angle asked for."}}],
          {"vi":"Góc ngoài tại đỉnh C bằng tổng hai góc trong không kề với nó: 54° + 78° = 132° (hoặc tính góc trong C = 180° − 54° − 78° = 48°, rồi 180° − 48° = 132°).","en":"The exterior angle at C equals the sum of the two non-adjacent interior angles: 54° + 78° = 132°."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[54,78,48],"chu":["54°","78°",""],"alt":{"vi":"Tam giác ABC có góc A bằng 54°, góc B bằng 78°, góc C chưa ghi số đo.","en":"Triangle ABC with angle A = 54°, angle B = 78°, and angle C unmarked."}}),
        q("cong-sum-tt4", "m7-congruent-triangles", 1,
          {"vi":"Tam giác PQR có góc ngoài tại đỉnh R bằng 116° và góc P bằng 49° (giả sử). Lan bảo góc Q lớn hơn góc R. Nhận xét của Lan đúng hay sai?","en":"Triangle PQR has an exterior angle of 116° at vertex R and angle P = 49°. Lan says angle Q is larger than angle R. Is Lan right or wrong?"},
          {"vi":"Đúng, vì góc Q bằng 67° còn góc R bằng 64°","en":"Right, since angle Q is 67° and angle R is 64°"},
          [{"vi":"Sai, vì góc Q bằng 64° còn góc R bằng 67°","en":"Wrong, since angle Q is 64° and angle R is 67°","loi":{"vi":"Hai số đo 64° và 67° đang bị đảo vị trí giữa góc Q và góc R. Hãy tính riêng góc trong tại R trước.","en":"The measures 64° and 67° are swapped between Q and R. Find the interior angle at R first."}},
            {"vi":"Sai, vì góc Q bằng 51° còn góc R bằng 64°","en":"Wrong, since angle Q is 51° and angle R is 64°","loi":{"vi":"Hãy cộng lại ba góc trong 49° + 51° + 64° xem tổng có đạt đúng 180° không.","en":"Add 49° + 51° + 64° to check whether the three interior angles sum to 180°."}},
            {"vi":"Chưa đủ dữ kiện để so sánh hai góc này","en":"Not enough data to compare these two angles","loi":{"vi":"Biết góc ngoài tại R thì tính ngay được góc trong tại R, rồi từ tổng 180° tìm được góc Q.","en":"Knowing the exterior angle at R gives interior angle R, and the 180° sum then gives angle Q."}}],
          {"vi":"Góc trong tại R bằng 180° − 116° = 64°. Góc Q bằng 116° − 49° = 67°. Vì 67° lớn hơn 64° nên Lan nói đúng.","en":"Interior angle R = 180° − 116° = 64°. Angle Q = 116° − 49° = 67°. Since 67° exceeds 64°, Lan is right."}),
        q("cong-case-tt3", "m7-congruent-triangles", 1,
          {"vi":"Hai lá cờ hình tam giác ABC và DEF bằng nhau (đỉnh tương ứng đúng thứ tự). Tam giác ABC có chu vi 30 cm, cạnh AB = 9 cm và BC = 11 cm như hình. Cạnh DF dài bao nhiêu cm?","en":"Two triangular flags ABC and DEF are congruent in that vertex order. Triangle ABC has perimeter 30 cm, AB = 9 cm, and BC = 11 cm as shown. How long is DF?"},
          {"vi":"10 cm","en":"10 cm"},
          [{"vi":"9 cm","en":"9 cm","loi":{"vi":"9 cm là độ dài cạnh DE tương ứng với AB, không phải cạnh DF. Hãy đối chiếu thứ tự các đỉnh.","en":"9 cm is side DE matching AB, not side DF. Match the vertices in order."}},
            {"vi":"11 cm","en":"11 cm","loi":{"vi":"11 cm là độ dài cạnh EF tương ứng với BC. Hãy kiểm tra xem cạnh DF tương ứng với cạnh nào của tam giác ABC.","en":"11 cm is side EF matching BC. Check which side of triangle ABC corresponds to DF."}},
            {"vi":"20 cm","en":"20 cm","loi":{"vi":"20 cm là tổng hai cạnh AB và BC. Hãy dùng chu vi 30 cm để tìm cạnh còn lại của tam giác ABC.","en":"20 cm is the sum of AB and BC. Use the 30 cm perimeter to find the third side of ABC."}}],
          {"vi":"Cạnh AC của tam giác ABC dài 30 − 9 − 11 = 10 cm. Vì tam giác ABC bằng tam giác DEF nên cạnh tương ứng DF = AC = 10 cm.","en":"Side AC of ABC is 30 − 9 − 11 = 10 cm. By congruence of ABC and DEF, corresponding side DF = AC = 10 cm."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[9,11,10],"chu":["9 cm","11 cm","?"],"alt":{"vi":"Tam giác ABC có AB = 9 cm, BC = 11 cm, cạnh AC ghi dấu ?.","en":"Triangle ABC with AB = 9 cm, BC = 11 cm, and side AC marked ?."}}),
        q("cong-case-tt4", "m7-congruent-triangles", 3,
          {"vi":"Hai khung tam giác MNP và XYZ đã có MN = XY và góc N bằng góc Y. Cần thêm điều kiện nào trong bảng để hai tam giác bằng nhau theo trường hợp cạnh-góc-cạnh (c.g.c)?","en":"Two triangular frames MNP and XYZ already have MN = XY and angle N = angle Y. Which condition in the table makes them congruent by side-angle-side (SAS)?"},
          {"vi":"Mục A","en":"Item A"},
          [{"vi":"Mục B","en":"Item B","loi":{"vi":"Với điều kiện ở mục này, góc N không nằm xen giữa hai cạnh bằng nhau. Hãy vẽ phác hai tam giác ra giấy để kiểm tra.","en":"With this condition, angle N is not included between the two equal sides. Sketch both triangles to check."}},
            {"vi":"Mục C","en":"Item C","loi":{"vi":"Điều kiện này cho hai góc kề một cạnh bằng nhau, tức trường hợp góc-cạnh-góc chứ không phải cạnh-góc-cạnh.","en":"This gives two angles and the included side (ASA), not side-angle-side (SAS)."}},
            {"vi":"Mục D","en":"Item D","loi":{"vi":"Thêm một cặp góc bằng nhau không tạo thành trường hợp cạnh-góc-cạnh. Cần thêm một cặp cạnh kề với góc N và góc Y.","en":"Adding another pair of equal angles does not give SAS. You need the other pair of sides adjacent to N and Y."}}],
          {"vi":"Để áp dụng trường hợp c.g.c với góc xen giữa là góc N và góc Y, cần hai cạnh tạo nên góc đó bằng nhau: MN = XY và NP = YZ (Mục A).","en":"For SAS with included angles N and Y, both adjacent sides must match: MN = XY and NP = YZ (Item A)."},
          {"loai":"bang","cot":[{"vi":"Mã","en":"Code"},{"vi":"Điều kiện","en":"Condition"}],"hang":[[{"vi":"Mục A","en":"Item A"},"NP = YZ"],[{"vi":"Mục B","en":"Item B"},"MP = XZ"],[{"vi":"Mục C","en":"Item C"},{"vi":"Góc M = X","en":"Angle M = X"}],[{"vi":"Mục D","en":"Item D"},{"vi":"Góc P = Z","en":"Angle P = Z"}]],"alt":{"vi":"Bảng 4 điều kiện: Mục A (NP = YZ); Mục B (MP = XZ); Mục C (Góc M = X); Mục D (Góc P = Z).","en":"Table of 4 conditions: Item A (NP = YZ); Item B (MP = XZ); Item C (Angle M = X); Item D (Angle P = Z)."}})
      ]
    },
    {
      id: "toan7-hb-can-vuong-du-lieu", title: {"vi":"Toán 7 · Hai bước: tam giác cân, tam giác vuông, dữ liệu","en":"Maths 7 · Two steps: isosceles and right triangles, data"}, goal: GOAL,
      levels: [
        lv("iso-angle", "Góc ở đáy và góc ở đỉnh của tam giác cân", "Base angles and the apex angle of an isosceles triangle"),
        lv("iso-axis", "Trục đối xứng và đường trung trực của tam giác cân", "The axis of symmetry and perpendicular bisector of an isosceles triangle"),
        lv("rt-case", "Các trường hợp bằng nhau của tam giác vuông", "The congruence cases for right triangles"),
        lv("rt-angle", "Hai góc nhọn của tam giác vuông", "The two acute angles of a right triangle"),
        lv("data-kind", "Loại dữ liệu và cách thu thập cho đại diện", "Kinds of data and collecting a fair sample"),
        lv("data-pie", "Cách đọc và vẽ biểu đồ hình quạt tròn", "Reading and drawing pie charts"),
        lv("data-line", "Cách đọc biểu đồ đoạn thẳng", "Reading line graphs")
      ],
      questions: [
        q("iso-angle-tt3", "m7-isosceles", 0,
          {"vi":"Một khung mái nhà hình tam giác cân ABC (AB = AC) có góc ở đỉnh A bằng 44° như hình (giả sử). Góc ngoài tại đỉnh B của khung mái nhà bằng bao nhiêu độ?","en":"A triangular roof truss ABC is isosceles with AB = AC and vertex angle A = 44° as shown. What is the exterior angle at vertex B?"},
          {"vi":"112°","en":"112°"},
          [{"vi":"68°","en":"68°","loi":{"vi":"68° là góc trong tại đỉnh B. Đề hỏi góc ngoài tại đỉnh B, kề bù với góc trong đó.","en":"68° is the interior angle at B. The question asks for the exterior angle at B, which is supplementary to it."}},
            {"vi":"136°","en":"136°","loi":{"vi":"136° là tổng hai góc ở đáy B và C. Cần chia đôi để tìm góc B trước khi tính góc ngoài tại B.","en":"136° is the sum of base angles B and C. Divide by 2 to find angle B before finding its exterior angle."}},
            {"vi":"122°","en":"122°","loi":{"vi":"Hãy ghi số đo ba góc trong lên hình rồi cộng lại xem có đủ 180° không.","en":"Write the three interior angles on the picture. Do they add up to 180°?"}}],
          {"vi":"Trong tam giác cân ABC (AB = AC), góc đáy B = (180° − 44°) : 2 = 68°. Góc ngoài tại đỉnh B bằng 180° − 68° = 112°.","en":"In isosceles triangle ABC (AB = AC), base angle B = (180° − 44°) ÷ 2 = 68°. Its exterior angle is 180° − 68° = 112°."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[44,68,68],"chu":["44°","",""],"alt":{"vi":"Tam giác cân ABC có góc đỉnh A bằng 44°, hai góc đáy B và C chưa ghi số đo.","en":"Isosceles triangle ABC with vertex angle A = 44°, base angles B and C unmarked."}}),
        q("iso-angle-tt4", "m7-isosceles", 2,
          {"vi":"Một tam giác cân có một góc bằng 56° (giả sử). Vy khẳng định hai góc còn lại chắc chắn đều bằng 62°. Khẳng định của Vy đúng hay sai?","en":"An isosceles triangle has one angle measuring 56°. Vy claims the other two angles must both be 62°. Is Vy's claim right or wrong?"},
          {"vi":"Sai, vì 56° có thể là góc đáy, hai góc kia là 56° và 68°","en":"Wrong, 56° can be a base angle giving 56° and 68°"},
          [{"vi":"Đúng, vì góc cho trước trong tam giác cân luôn là góc ở đỉnh","en":"Right, the given angle in an isosceles triangle is always the vertex","loi":{"vi":"Đề bài không nói rõ 56° nằm ở đỉnh hay ở đáy. Nếu 56° là góc ở đáy thì vẫn lập được tam giác cân hợp lệ.","en":"The problem does not say 56° is the vertex angle. A 56° base angle also forms a valid isosceles triangle."}},
            {"vi":"Đúng, vì tổng 56° + 62° + 62° bằng đúng 180°","en":"Right, since 56° + 62° + 62° equals exactly 180°","loi":{"vi":"56°, 62°, 62° là một trường hợp đúng, nhưng hãy thử xem còn cách chia góc nào khác cũng tạo ra tam giác cân không.","en":"56°, 62°, 62° is one valid case, yet check if another angle split also forms an isosceles triangle."}},
            {"vi":"Sai, vì tam giác cân không thể có góc nào bằng 56°","en":"Wrong, an isosceles triangle cannot have a 56° angle","loi":{"vi":"56° là góc nhọn nên có thể làm góc ở đỉnh hoặc góc ở đáy của một tam giác cân đều được.","en":"Since 56° is acute, it can serve as either the vertex angle or a base angle of an isosceles triangle."}}],
          {"vi":"Vì 56° là góc nhọn nên có 2 trường hợp: là góc ở đỉnh (hai góc kia là 62° và 62°) hoặc là góc ở đáy (hai góc kia là 56° và 68°). Nên Vy khẳng định chưa đủ.","en":"Since 56° is acute, it can be the vertex angle (giving 62°, 62°) or a base angle (giving 56°, 68°). Thus Vy's claim is wrong."}),
        q("iso-axis-tt3", "m7-isosceles", 2,
          {"vi":"Một tấm biển tam giác cân ABC (AB = AC = 15 cm, đoạn đường trung trực trong biển dài 12 cm) có chu vi 48 cm như hình (giả sử). Trung điểm M của cạnh đáy BC cách đỉnh B bao nhiêu cm?","en":"An isosceles sign ABC (AB = AC = 15 cm, interior perpendicular bisector segment 12 cm) has perimeter 48 cm as shown. How far is midpoint M of base BC from vertex B?"},
          {"vi":"9 cm","en":"9 cm"},
          [{"vi":"18 cm","en":"18 cm","loi":{"vi":"18 cm là độ dài cả cạnh đáy BC. Vì M là trung điểm của BC nên cần chia đôi độ dài cạnh đáy.","en":"18 cm is the full base BC. Since M is the midpoint of BC, take half of that length."}},
            {"vi":"12 cm","en":"12 cm","loi":{"vi":"12 cm là độ dài đoạn đường trung trực trong biển, không phải khoảng cách từ M đến B. Hãy dùng chu vi để tính đáy BC trước.","en":"12 cm is the bisector segment length, not MB. Use the perimeter to find base BC first."}},
            {"vi":"15 cm","en":"15 cm","loi":{"vi":"15 cm là độ dài mỗi cạnh bên AB và AC. Hãy lấy chu vi trừ hai cạnh bên để tìm cạnh đáy BC rồi chia đôi.","en":"15 cm is each equal leg AB and AC. Subtract both legs from the perimeter to get BC, then halve it."}}],
          {"vi":"Cạnh đáy BC dài 48 − 15 − 15 = 18 cm. Vì M là trung điểm của BC nên BM = 18 : 2 = 9 cm. Độ dài 12 cm là dữ kiện thừa.","en":"Base BC is 48 − 15 − 15 = 18 cm. Since M is the midpoint of BC, BM = 18 ÷ 2 = 9 cm. The 12 cm length is extra."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[15,18,15],"chu":["15 cm","?","15 cm"],"alt":{"vi":"Tam giác cân ABC có AB = 15 cm, AC = 15 cm, cạnh đáy BC ghi dấu ?.","en":"Isosceles triangle ABC with AB = 15 cm, AC = 15 cm, and base BC marked ?."}}),
        q("iso-axis-tt4", "m7-isosceles", 0,
          {"vi":"Đoạn thẳng PQ dài 10 cm và đường thẳng d là đường trung trực của PQ. Điểm M nằm trên đường thẳng d. Dòng nào trong bảng ghi cặp khoảng cách (MP, MQ) có thể xảy ra?","en":"Segment PQ is 10 cm long and line d is its perpendicular bisector. Point M lies on d. Which row in the table shows a possible pair of distances (MP, MQ)?"},
          {"vi":"Dòng B","en":"Row B"},
          [{"vi":"Dòng A","en":"Row A","loi":{"vi":"Tuy MP = MQ, nhưng tổng MP + MQ = 8 cm lại ngắn hơn đoạn PQ = 10 cm nên không thể có điểm M nào như vậy.","en":"Although MP = MQ, the sum 4 + 4 = 8 cm is shorter than PQ = 10 cm, which is impossible."}},
            {"vi":"Dòng C","en":"Row C","loi":{"vi":"Mọi điểm nằm trên đường trung trực của đoạn thẳng PQ đều phải cách đều hai đầu mút P và Q.","en":"Every point on the perpendicular bisector of PQ must be equidistant from both endpoints P and Q."}},
            {"vi":"Dòng D","en":"Row D","loi":{"vi":"Ở dòng này MP khác MQ, trái với tính chất cách đều hai đầu mút của đường trung trực.","en":"Here MP does not equal MQ, contradicting the equidistance property of a perpendicular bisector."}}],
          {"vi":"Điểm M trên đường trung trực của PQ phải thoả mãn MP = MQ và MP + MQ không bé hơn PQ = 10 cm. Chỉ Dòng B (7 cm và 7 cm) đạt cả hai điều kiện.","en":"A point M on the perpendicular bisector of PQ satisfies MP = MQ and MP + MQ at least 10 cm. Only Row B (7 cm, 7 cm) meets both."},
          {"loai":"bang","cot":[{"vi":"Dòng","en":"Row"},{"vi":"MP","en":"MP"},{"vi":"MQ","en":"MQ"}],"hang":[[{"vi":"Dòng A","en":"Row A"},"4 cm","4 cm"],[{"vi":"Dòng B","en":"Row B"},"7 cm","7 cm"],[{"vi":"Dòng C","en":"Row C"},"6 cm","8 cm"],[{"vi":"Dòng D","en":"Row D"},"10 cm","5 cm"]],"alt":{"vi":"Bảng 4 cặp khoảng cách (MP, MQ): Dòng A (4 cm, 4 cm); Dòng B (7 cm, 7 cm); Dòng C (6 cm, 8 cm); Dòng D (10 cm, 5 cm).","en":"Table of 4 distance pairs (MP, MQ): Row A (4 cm, 4 cm); Row B (7 cm, 7 cm); Row C (6 cm, 8 cm); Row D (10 cm, 5 cm)."}}),
        q("rt-case-tt3", "m7-right-triangle-congruence", 3,
          {"vi":"Hai tam giác vuông ABC (vuông tại A) và DEF (vuông tại D) đã có cạnh huyền BC = EF = 13 cm. Thêm điều kiện ở dòng nào trong bảng để hai tam giác bằng nhau theo trường hợp cạnh huyền – cạnh góc vuông?","en":"Right triangles ABC (right at A) and DEF (right at D) already have hypotenuse BC = EF = 13 cm. Which row's condition gives congruence by hypotenuse-leg?"},
          {"vi":"Dòng 1","en":"Row 1"},
          [{"vi":"Dòng 2","en":"Row 2","loi":{"vi":"Điều kiện này tạo ra trường hợp cạnh huyền – góc nhọn, chưa phải trường hợp cạnh huyền – cạnh góc vuông như đề hỏi.","en":"This gives the hypotenuse-acute angle case rather than the hypotenuse-leg case asked for."}},
            {"vi":"Dòng 3","en":"Row 3","loi":{"vi":"Cặp góc nhọn bằng nhau đi với cạnh huyền cho trường hợp cạnh huyền – góc nhọn. Hãy tìm dòng cho thêm cặp cạnh góc vuông.","en":"Matching acute angles with the hypotenuse gives hypotenuse-acute angle. Look for a pair of equal legs."}},
            {"vi":"Dòng 4","en":"Row 4","loi":{"vi":"Góc A và góc D vốn đã bằng 90° từ đề bài nên điều kiện này không bổ sung thêm thông tin mới nào.","en":"Angles A and D are already given as 90°, so this condition adds no new information."}}],
          {"vi":"Đã có hai góc vuông và cạnh huyền BC = EF, nên cần thêm một cặp cạnh góc vuông bằng nhau là AB = DE (Dòng 1) để đủ trường hợp cạnh huyền – cạnh góc vuông.","en":"With equal hypotenuses BC = EF, adding a pair of equal legs AB = DE (Row 1) satisfies the hypotenuse-leg congruence case."},
          {"loai":"bang","cot":[{"vi":"Dòng","en":"Row"},{"vi":"Điều kiện","en":"Condition"}],"hang":[[{"vi":"Dòng 1","en":"Row 1"},"AB = DE"],[{"vi":"Dòng 2","en":"Row 2"},{"vi":"Góc B = E","en":"Angle B = E"}],[{"vi":"Dòng 3","en":"Row 3"},{"vi":"Góc C = F","en":"Angle C = F"}],[{"vi":"Dòng 4","en":"Row 4"},{"vi":"Góc A = D","en":"Angle A = D"}]],"alt":{"vi":"Bảng 4 điều kiện: Dòng 1 (AB = DE); Dòng 2 (Góc B = E); Dòng 3 (Góc C = F); Dòng 4 (Góc A = D).","en":"Table of 4 conditions: Row 1 (AB = DE); Row 2 (Angle B = E); Row 3 (Angle C = F); Row 4 (Angle A = D)."}}),
        q("rt-case-tt4", "m7-right-triangle-congruence", 1,
          {"vi":"Minh đo hai tấm kính hình tam giác vuông MNP (vuông tại M) và HIK (vuông tại H) thấy góc N bằng góc I và góc P bằng góc K, rồi kết luận hai tấm kính bằng nhau. Minh nói đúng hay sai?","en":"Minh measures right triangles MNP (right at M) and HIK (right at H), finds angle N = angle I and angle P = angle K, and concludes the two glass panes are congruent. Is Minh right?"},
          {"vi":"Sai, vì các góc bằng nhau chưa chắc cạnh bằng nhau","en":"Wrong, equal angles alone do not ensure equal sides"},
          [{"vi":"Đúng, vì hai tam giác vuông có đủ hai góc nhọn bằng nhau","en":"Right, both acute angles of the right triangles match","loi":{"vi":"Hãy tưởng tượng hai thước ê-ke cùng góc 30° và 60° nhưng một chiếc nhỏ bằng bàn tay, một chiếc lớn bằng cái bảng.","en":"Picture two 30°–60°–90° set squares where one is pocket-sized and the other is board-sized."}},
            {"vi":"Đúng, vì tổng ba góc của cả hai tam giác đều bằng 180°","en":"Right, both triangles have angles summing to 180°","loi":{"vi":"Mọi tam giác đều có tổng ba góc bằng 180°, nhưng kích thước các cạnh có thể lớn nhỏ rất khác nhau.","en":"Every triangle has angles summing to 180°, yet their side lengths can differ greatly."}},
            {"vi":"Sai, vì hai tam giác vuông chỉ bằng nhau khi biết đủ ba cạnh","en":"Wrong, right triangles only match when all three sides match","loi":{"vi":"Chỉ cần một cặp cạnh tương ứng bằng nhau cùng góc nhọn tương ứng bằng nhau là đủ kết luận hai tam giác vuông bằng nhau.","en":"Just one pair of matching sides along with equal acute angles is already enough for congruence."}}],
          {"vi":"Hai tam giác vuông có các góc tương ứng bằng nhau nhưng chưa có cặp cạnh nào bằng nhau thì có thể to nhỏ khác nhau (như hai ê-ke khác cỡ), nên Minh nói sai.","en":"Matching angles without any matching side can produce triangles of different sizes, so Minh is wrong."}),
        q("rt-angle-tt3", "m7-right-triangle-congruence", 1,
          {"vi":"Một giá đỡ hình tam giác vuông ABC vuông tại A, cạnh AB dài 24 cm, góc ngoài tại đỉnh B bằng 128° như hình (giả sử). Góc nhọn C của giá đỡ bằng bao nhiêu độ?","en":"A right-triangular bracket ABC has a right angle at A, side AB is 24 cm long, and the exterior angle at B is 128°. What is acute angle C?"},
          {"vi":"38°","en":"38°"},
          [{"vi":"52°","en":"52°","loi":{"vi":"52° là số đo góc trong tại đỉnh B. Trong tam giác vuông tại A, hai góc nhọn B và C phụ nhau nên cần tính tiếp góc C.","en":"52° is the interior angle at B. In a right triangle at A, angles B and C are complementary, so find C next."}},
            {"vi":"62°","en":"62°","loi":{"vi":"Hãy cộng góc này với góc trong tại B xem có đúng 90° không.","en":"Add this to the interior angle at B. Do you get 90°?"}},
            {"vi":"142°","en":"142°","loi":{"vi":"142° là góc tù, không thể là góc nhọn trong tam giác vuông. Hãy kiểm tra lại tổng hai góc nhọn bằng 90°.","en":"142° is obtuse and cannot be an acute angle in a right triangle. Recheck that the two acute angles sum to 90°."}}],
          {"vi":"Góc trong tại B bằng 180° − 128° = 52°. Vì tam giác ABC vuông tại A nên góc C = 90° − 52° = 38°. Độ dài 24 cm là dữ kiện thừa.","en":"Interior angle B = 180° − 128° = 52°. Since angle A = 90°, angle C = 90° − 52° = 38°. The 24 cm length is extra."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[90,52,38],"chu":["90°","","?"],"alt":{"vi":"Tam giác vuông ABC có góc A bằng 90°, góc B chưa ghi số, góc C ghi dấu ?.","en":"Right triangle ABC with angle A = 90°, angle B unmarked, and angle C marked ?."}}),
        q("rt-angle-tt4", "m7-right-triangle-congruence", 3,
          {"vi":"Một khung mái che hình tam giác vuông có góc nhọn lớn hơn gấp đôi góc nhọn bé hơn (giả sử). Số đo góc nhọn lớn hơn bằng bao nhiêu độ?","en":"A right-triangular awning frame has one acute angle twice as large as the other acute angle. What is the measure of the larger acute angle?"},
          {"vi":"60°","en":"60°"},
          [{"vi":"30°","en":"30°","loi":{"vi":"30° là số đo góc nhọn bé hơn, trong khi đề hỏi góc nhọn lớn hơn gấp đôi góc đó.","en":"30° is the smaller acute angle, whereas the question asks for the larger acute angle."}},
            {"vi":"45°","en":"45°","loi":{"vi":"Khi đó hai góc nhọn bằng nhau. Hãy đọc lại điều kiện trong đề rồi thử một cặp góc khác.","en":"Then the two acute angles are equal. Read the condition again and try another pair."}},
            {"vi":"120°","en":"120°","loi":{"vi":"Tổng hai góc nhọn trong tam giác vuông là 90°, không phải 180°. Một góc nhọn luôn bé hơn 90°.","en":"The two acute angles in a right triangle sum to 90°, not 180°. An acute angle is always under 90°."}}],
          {"vi":"Trong tam giác vuông, tổng hai góc nhọn là 90°. Góc lớn gấp đôi góc bé nên tổng ứng với 3 phần: góc bé là 90° : 3 = 30°, góc lớn là 30° · 2 = 60°.","en":"The two acute angles sum to 90°. With a 2 to 1 ratio, the smaller is 90° ÷ 3 = 30° and the larger is 60°."}),
        q("data-kind-tt3", "m7-data", 0,
          {"vi":"Câu lạc bộ đọc sách thu thập 4 cột thông tin của thành viên như trong bảng. Cột nào ghi dữ liệu là số liệu (định lượng) để có thể tính trung bình cộng?","en":"A reading club collects 4 columns of member information as shown. Which column holds numerical data that can be averaged?"},
          {"vi":"Cột 2","en":"Col 2"},
          [{"vi":"Cột 1","en":"Col 1","loi":{"vi":"Thể loại sách là dữ liệu không phải số, không thể cộng chia lấy trung bình được. Hãy tìm cột ghi đại lượng đếm được bằng số.","en":"Book genre is non-numerical data and cannot be averaged. Look for a column with countable numbers."}},
            {"vi":"Cột 3","en":"Col 3","loi":{"vi":"Tên lớp như 7A chỉ là nhãn phân loại, không phải số liệu đo đếm để tính trung bình cộng.","en":"A class name like 7A is a category label, not a measured number you can average."}},
            {"vi":"Cột 4","en":"Col 4","loi":{"vi":"Mức độ yêu thích bằng chữ là dữ liệu định tính, không tính trung bình cộng như số liệu được.","en":"Preference described in words is categorical data, not numerical data for averaging."}}],
          {"vi":"Cột 2 ghi số quyển sách đọc mỗi tháng (như 4 quyển) là dữ liệu số liệu, có thể cộng và tính trung bình cộng. Ba cột còn lại đều là dữ liệu không phải số.","en":"Column 2 records the number of books (such as 4 books), which is numerical data that can be averaged. The other three are categorical."},
          {"loai":"bang","cot":[{"vi":"Cột","en":"Col"},{"vi":"Ví dụ ghi","en":"Sample"}],"hang":[[{"vi":"Cột 1","en":"Col 1"},{"vi":"Truyện tranh","en":"Comics"}],[{"vi":"Cột 2","en":"Col 2"},{"vi":"4 quyển","en":"4 books"}],[{"vi":"Cột 3","en":"Col 3"},{"vi":"Lớp 7A","en":"Class 7A"}],[{"vi":"Cột 4","en":"Col 4"},{"vi":"Rất thích","en":"Very fond"}]],"alt":{"vi":"Bảng 4 cột thông tin: Cột 1 (Truyện tranh); Cột 2 (4 quyển); Cột 3 (Lớp 7A); Cột 4 (Rất thích).","en":"Table of 4 columns: Col 1 (Comics); Col 2 (4 books); Col 3 (Class 7A); Col 4 (Very fond)."}}),
        q("data-kind-tt4", "m7-data", 2,
          {"vi":"Để khảo sát môn thể thao yêu thích của toàn trường (600 học sinh), Huy chỉ hỏi 20 bạn trong đội bóng rổ rồi kết luận cả trường thích bóng rổ nhất. Nhận xét nào đúng về cách làm này?","en":"To survey the favourite sport of all 600 students at school, Huy asks only 20 basketball team members and concludes the whole school prefers basketball. Which comment is right?"},
          {"vi":"Mẫu khảo sát không đại diện cho toàn trường","en":"The sample does not represent the whole school"},
          [{"vi":"Mẫu đại diện tốt vì đã hỏi đủ 20 bạn","en":"The sample is fair since 20 students answered","loi":{"vi":"Tính đại diện không chỉ phụ thuộc số lượng mà còn ở cách chọn đối tượng. Đội bóng rổ vốn đã nghiêng về một môn.","en":"Representativeness depends on who is chosen, not just count. Basketball players naturally favour basketball."}},
            {"vi":"Chỉ cần hỏi thêm 10 bạn nữa trong đội bóng rổ","en":"Just ask 10 more basketball team members","loi":{"vi":"Hỏi thêm người trong cùng nhóm có sẵn sở thích giống nhau vẫn làm kết quả bị lệch về một phía.","en":"Asking more people from the same group still keeps the survey biased toward one sport."}},
            {"vi":"Kết luận sai chỉ vì 600 là số học sinh quá lớn","en":"It fails only because 600 students is too large","loi":{"vi":"Trường đông học sinh vẫn khảo sát theo mẫu được, miễn là chọn ngẫu nhiên nhiều nhóm lớp khác nhau.","en":"A large school can still be surveyed by sampling randomly across different classes."}}],
          {"vi":"Chỉ hỏi các bạn trong đội bóng rổ khiến dữ liệu bị lệch về bóng rổ, nên mẫu khảo sát không đảm bảo tính đại diện cho toàn trường.","en":"Surveying only basketball players biases the results toward basketball, so the sample fails to represent the whole school."}),
        q("data-pie-tt3", "m7-data", 2,
          {"vi":"Biểu đồ hình quạt tròn cho biết tỉ lệ phần trăm 4 loại trái cây bán được trong ngày (giả sử). Biết cửa hàng bán được 36 kg xoài. Cả ngày cửa hàng bán được bao nhiêu ki-lô-gam cam?","en":"The pie chart shows the percentage of 4 fruits sold in a day. Given the shop sold 36 kg of mango, how many kilograms of orange did it sell?"},
          {"vi":"30 kg","en":"30 kg"},
          [{"vi":"120 kg","en":"120 kg","loi":{"vi":"120 kg là tổng khối lượng cả 4 loại trái cây bán trong ngày, chưa phải khối lượng riêng của cam.","en":"120 kg is the total mass of all 4 fruits sold that day, not just oranges."}},
            {"vi":"25 kg","en":"25 kg","loi":{"vi":"25 là số phần trăm của cam, không phải số ki-lô-gam. Hãy tìm tổng khối lượng trái cây trước rồi tính 25% của tổng đó.","en":"25 is the percentage for orange, not its mass in kg. Find the total fruit mass first, then take 25% of it."}},
            {"vi":"43,2 kg","en":"43.2 kg","loi":{"vi":"Tỉ lệ cam (25%) bé hơn tỉ lệ xoài (30%), nên khối lượng cam phải ít hơn 36 kg chứ không thể nhiều hơn.","en":"Orange (25%) has a smaller share than mango (30%), so orange mass must be less than 36 kg."}}],
          {"vi":"Xoài chiếm 30% ứng với 36 kg nên tổng khối lượng trái cây là 36 : 30 · 100 = 120 kg. Khối lượng cam (25%) là 120 · 25 : 100 = 30 kg.","en":"Mango is 30% = 36 kg, so total fruit sold is 36 ÷ 0.30 = 120 kg. Oranges (25%) equal 120 · 0.25 = 30 kg."},
          {"loai":"quat","alt":{"vi":"Biểu đồ quạt tròn 4 loại trái cây: Xoài 30%, Cam 25%, Bưởi 25%, Ổi 20%.","en":"Pie chart of 4 fruits: Mango 30%, Orange 25%, Pomelo 25%, Guava 20%."},"phan":[{"nhan":{"vi":"Xoài","en":"Mango"},"so":30},{"nhan":{"vi":"Cam","en":"Orange"},"so":25},{"nhan":{"vi":"Bưởi","en":"Pomelo"},"so":25},{"nhan":{"vi":"Ổi","en":"Guava"},"so":20}]}),
        q("data-pie-tt4", "m7-data", 0,
          {"vi":"Biểu đồ quạt tròn thống kê 180 phiếu chọn câu lạc bộ của học sinh khối 7 (giả sử). Số phiếu chọn cờ vua nhiều hơn số phiếu chọn vẽ bao nhiêu phiếu?","en":"The pie chart summarises 180 club choice votes from Grade 7 students. How many more votes did Chess receive than Art?"},
          {"vi":"27 phiếu","en":"27 votes"},
          [{"vi":"15 phiếu","en":"15 votes","loi":{"vi":"15 là hiệu số phần trăm giữa cờ vua và vẽ (35% − 20%), cần nhân thêm với tổng 180 phiếu.","en":"15 is the percentage difference (35% − 20%); you still need to apply 15% to the 180 total votes."}},
            {"vi":"63 phiếu","en":"63 votes","loi":{"vi":"63 là tổng số phiếu của riêng câu lạc bộ cờ vua, chưa trừ đi số phiếu chọn câu lạc bộ vẽ.","en":"63 is the total votes for Chess alone, before subtracting the votes for Art."}},
            {"vi":"99 phiếu","en":"99 votes","loi":{"vi":"99 là tổng số phiếu của cả cờ vua và vẽ gộp lại. Đề hỏi cờ vua nhiều hơn vẽ bao nhiêu phiếu.","en":"99 is the combined votes for Chess and Art. The question asks how many more votes Chess got."}}],
          {"vi":"Tỉ lệ cờ vua nhiều hơn vẽ là 35% − 20% = 15%. Số phiếu chênh lệch là 180 · 15 : 100 = 27 phiếu.","en":"Chess exceeds Art by 35% − 20% = 15% of 180 votes, which equals 180 · 0.15 = 27 votes."},
          {"loai":"quat","alt":{"vi":"Biểu đồ quạt tròn 4 câu lạc bộ: Cờ vua 35%, Nhạc 30%, Vẽ 20%, Kịch 15%.","en":"Pie chart of 4 clubs: Chess 35%, Music 30%, Art 20%, Drama 15%."},"phan":[{"nhan":{"vi":"Cờ vua","en":"Chess"},"so":35},{"nhan":{"vi":"Nhạc","en":"Music"},"so":30},{"nhan":{"vi":"Vẽ","en":"Art"},"so":20},{"nhan":{"vi":"Kịch","en":"Drama"},"so":15}]}),
        q("data-line-tt3", "m7-data", 3,
          {"vi":"Biểu đồ đoạn thẳng ghi số hộp sữa căn tin bán được từ thứ Hai đến thứ Sáu (giả sử). Trong khoảng giữa hai ngày liên tiếp nào thì lượng sữa bán tăng nhiều nhất?","en":"The line graph shows milk cartons sold at the canteen from Monday to Friday. Between which two consecutive days did sales increase the most?"},
          {"vi":"Từ thứ Tư đến thứ Năm","en":"Wednesday to Thursday"},
          [{"vi":"Từ thứ Hai đến thứ Ba","en":"Monday to Tuesday","loi":{"vi":"Khoảng này tăng 15 hộp, nhưng trên biểu đồ vẫn còn một đoạn dốc lên cao hơn nữa. Hãy tính mức tăng từng đoạn.","en":"Sales rose by 15 cartons here, yet another segment rises steeper. Compute the increase for each step."}},
            {"vi":"Từ thứ Năm đến thứ Sáu","en":"Thursday to Friday","loi":{"vi":"Thứ Sáu có số hộp cao nhất (80 hộp), nhưng mức tăng so với thứ Năm chỉ là 5 hộp. Đề hỏi mức tăng nhiều nhất.","en":"Friday has the highest total (80), yet the gain from Thursday is only 5. The question asks for the biggest increase."}},
            {"vi":"Từ thứ Ba đến thứ Tư","en":"Tuesday to Wednesday","loi":{"vi":"Đoạn nối từ thứ Ba sang thứ Tư đi xuống, tức lượng sữa bán ra bị giảm chứ không tăng.","en":"The segment from Tuesday to Wednesday slopes downward, meaning sales decreased rather than increased."}}],
          {"vi":"Mức tăng các đoạn đi lên: T2 đến T3 tăng 55 − 40 = 15 hộp; T4 đến T5 tăng 75 − 50 = 25 hộp; T5 đến T6 tăng 80 − 75 = 5 hộp. Nhiều nhất là từ thứ Tư đến thứ Năm.","en":"Increases: Mon–Tue +15, Wed–Thu +25 (75 − 50), Thu–Fri +5. The largest increase is Wednesday to Thursday."},
          {"loai":"gap","vach":10,"diem":[{"nhan":{"vi":"Thứ 2","en":"Mon"},"so":40},{"nhan":{"vi":"Thứ 3","en":"Tue"},"so":55},{"nhan":{"vi":"Thứ 4","en":"Wed"},"so":50},{"nhan":{"vi":"Thứ 5","en":"Thu"},"so":75},{"nhan":{"vi":"Thứ 6","en":"Fri"},"so":80}],"alt":{"vi":"Biểu đồ đoạn thẳng số hộp sữa bán theo ngày: Thứ 2 (40), Thứ 3 (55), Thứ 4 (50), Thứ 5 (75), Thứ 6 (80).","en":"Line graph of milk cartons sold: Mon (40), Tue (55), Wed (50), Thu (75), Fri (80)."},"donVi":{"vi":"hộp","en":"cartons"}}),
        q("data-line-tt4", "m7-data", 1,
          {"vi":"Biểu đồ đoạn thẳng ghi số giờ tự học mỗi tuần của An trong 4 tuần đầu (giả sử). Để trung bình cả 5 tuần đạt đúng 8 giờ mỗi tuần, tuần 5 An cần tự học bao nhiêu giờ?","en":"The line graph records An's weekly self-study hours for the first 4 weeks. To average exactly 8 hours per week across 5 weeks, how many hours must An study in Week 5?"},
          {"vi":"10 giờ","en":"10 hours"},
          [{"vi":"8 giờ","en":"8 hours","loi":{"vi":"Nếu tuần 5 học 8 giờ thì tổng 5 tuần chỉ là 38 giờ, trung bình chưa đạt 8 giờ. Hãy tính tổng mục tiêu 5 tuần trước.","en":"Studying 8 hours in Week 5 gives 38 total hours, below an 8-hour average. Find the 5-week target total first."}},
            {"vi":"7,5 giờ","en":"7.5 hours","loi":{"vi":"7,5 giờ là trung bình cộng của 4 tuần đầu, không phải số giờ cần học ở tuần 5 để kéo trung bình lên 8 giờ.","en":"7.5 hours is the average of the first 4 weeks, not the Week 5 hours needed to reach an 8-hour average."}},
            {"vi":"9 giờ","en":"9 hours","loi":{"vi":"Hãy cộng 9 giờ với tổng 4 tuần đầu rồi chia cho 5 xem trung bình có bằng đúng 8 giờ không.","en":"Add 9 hours to the 4-week total and divide by 5 to check if the mean equals 8 hours."}}],
          {"vi":"Tổng số giờ 4 tuần đầu là 6 + 8 + 7 + 9 = 30 giờ. Để trung bình 5 tuần đạt 8 giờ thì tổng 5 tuần cần 5 · 8 = 40 giờ, nên tuần 5 cần 40 − 30 = 10 giờ.","en":"The first 4 weeks total 6 + 8 + 7 + 9 = 30 hours. Five weeks averaging 8 hours need 5 · 8 = 40 hours, so Week 5 needs 40 − 30 = 10 hours."},
          {"loai":"gap","vach":2,"diem":[{"nhan":{"vi":"Tuần 1","en":"Wk 1"},"so":6},{"nhan":{"vi":"Tuần 2","en":"Wk 2"},"so":8},{"nhan":{"vi":"Tuần 3","en":"Wk 3"},"so":7},{"nhan":{"vi":"Tuần 4","en":"Wk 4"},"so":9}],"alt":{"vi":"Biểu đồ đoạn thẳng số giờ tự học: Tuần 1 (6), Tuần 2 (8), Tuần 3 (7), Tuần 4 (9).","en":"Line graph of study hours: Wk 1 (6), Wk 2 (8), Wk 3 (7), Wk 4 (9)."},"donVi":{"vi":"giờ","en":"hours"}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7HaiBuoc2Drills };
})(typeof window === 'undefined' ? globalThis : window);
