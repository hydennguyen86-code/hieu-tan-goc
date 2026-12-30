/* Bộ luyện Toán 7 trong đời thực, phần 2: 20 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan7-ung-dung.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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

  KL.toan7UngDung2Drills = [
    {
      id: "toan7-ud-da-thuc", title: {"vi":"Toán 7 · Biểu thức và đa thức trong đời thực","en":"Maths 7 · Expressions and polynomials in real life"}, goal: GOAL,
      levels: [
        lv("ot-order", "Thứ tự thực hiện các phép tính", "The order of operations"),
        lv("ot-move", "Quy tắc chuyển vế khi tìm x", "The transposing rule when solving for x"),
        lv("aexpr-words", "Từ lời văn đến biểu thức", "From words to an expression"),
        lv("poly-value", "Thay số âm vào đa thức", "Putting a negative number into a polynomial"),
        lv("poly-collect", "Thu gọn, sắp xếp, tìm bậc", "Collect, order, find the degree"),
        lv("poly-root", "Nghiệm của đa thức", "Roots of a polynomial"),
        lv("pop-addsub", "Cộng, trừ đa thức", "Adding and subtracting polynomials"),
        lv("pop-mul", "Nhân đa thức", "Multiplying polynomials"),
        lv("pop-check", "Cách thử lại kết quả bằng một số cụ thể", "Checking a result by putting in a number"),
        lv("pdiv-mono", "Chia cho đơn thức", "Dividing by a monomial"),
        lv("pdiv-long", "Chia đa thức một biến", "Dividing polynomials in one variable")
      ],
      questions: [
        q("ot-order-tt1", "m7-order-transpose", 1,
          {"vi":"Để tính biểu thức tiền còn lại 30 − 12 : 3 · 2 (nghìn đồng, giả sử), bạn Trang làm như sơ đồ. Bạn Trang làm sai ở đâu?","en":"To compute the remaining money 30 − 12 ÷ 3 · 2 (thousand VND, sample), Trang follows the diagram. Where did Trang go wrong?"},
          {"vi":"Nhân chia cùng mức phải làm trái sang phải: 12 : 3 trước","en":"Multiply and divide left to right: compute 12 ÷ 3 first"},
          [{"vi":"Trang phải trừ 30 − 12 = 18 trước rồi mới chia 3","en":"Trang should subtract 30 − 12 = 18 first before dividing by 3","loi":{"vi":"Phép nhân và phép chia luôn ưu tiên hơn phép trừ. Vấn đề nằm ở thứ tự giữa chia và nhân.","en":"Multiplication and division come before subtraction. Check the order between division and multiplication."}},
            {"vi":"Trang chia sai, 12 : 6 phải bằng 3 chứ không phải 2","en":"Trang divided wrong; 12 ÷ 6 should be 3, not 2","loi":{"vi":"12 : 6 = 2 là đúng về tính toán, nhưng phép 3 · 2 không được làm trước phép 12 : 3.","en":"12 ÷ 6 = 2 is right arithmetically, but 3 · 2 should not be done before 12 ÷ 3."}},
            {"vi":"Bạn Trang làm đúng vì phép nhân luôn làm trước phép chia","en":"Trang is right because multiplication always precedes division","loi":{"vi":"Nhân và chia ngang hàng nhau; khi đứng liền nhau không ngoặc thì làm lần lượt từ trái sang phải.","en":"Multiplication and division have equal priority; without parentheses, work from left to right."}}],
          {"vi":"Làm nhân chia từ trái sang phải: 12 : 3 = 4, rồi 4 · 2 = 8, cuối cùng 30 − 8 = 22 nghìn đồng (thử lại: 22 + 8 = 30).","en":"Work left to right for division and multiplication: 12 ÷ 3 = 4, 4 · 2 = 8, then 30 − 8 = 22 thousand VND (check: 22 + 8 = 30)."},
          {"loai":"day","o":[{"vi":"Tính 3 · 2 = 6","en":"Compute 3 · 2 = 6"},{"vi":"Tính 12 : 6 = 2","en":"Compute 12 ÷ 6 = 2"},{"vi":"30 − 2 = 28","en":"30 − 2 = 28"}],"alt":{"vi":"Sơ đồ 3 bước của Trang: Tính 3 · 2 = 6 → Tính 12 : 6 = 2 → 30 − 2 = 28.","en":"Trang's 3-step diagram: Compute 3 · 2 = 6 → Compute 12 ÷ 6 = 2 → 30 − 2 = 28."}}),
        q("ot-order-tt2", "m7-order-transpose", 3,
          {"vi":"Nhìn bảng mua đồ dùng học tập (giả sử). Vì tổng tiền trên 80 nghìn đồng nên được giảm 15 nghìn đồng. Tính giá trị 2 · 35 + 4 · 5 − 15 để biết số tiền cuối cùng phải trả.","en":"Look at the sample school supplies table. Since the subtotal exceeds 80 thousand VND, 15 thousand is deducted. Evaluate 2 · 35 + 4 · 5 − 15 to find the final bill."},
          {"vi":"75 nghìn đồng","en":"75 thousand VND"},
          [{"vi":"90 nghìn đồng","en":"90 thousand VND","loi":{"vi":"90 nghìn là tổng tiền hai món (70 + 20 = 90), quên trừ 15 nghìn đồng được giảm giá.","en":"90 thousand is the subtotal (70 + 20 = 90), forgetting to subtract the 15 thousand discount."}},
            {"vi":"105 nghìn đồng","en":"105 thousand VND","loi":{"vi":"Cách này cộng thêm 15 nghìn (90 + 15 = 105) thay vì trừ đi khoản giảm giá.","en":"This added 15 thousand (90 + 15 = 105) instead of subtracting the discount."}},
            {"vi":"355 nghìn đồng","en":"355 thousand VND","loi":{"vi":"Cách này làm từ trái sang phải ((70 + 4) · 5 − 15 = 355). Phải làm cả hai phép nhân trước khi cộng.","en":"This worked left to right ((70 + 4) · 5 − 15 = 355). Do both multiplications before adding."}}],
          {"vi":"Làm hai phép nhân trước: 2 · 35 = 70 và 4 · 5 = 20. Sau đó cộng trừ: 70 + 20 − 15 = 75 nghìn đồng (thử lại: 75 + 15 = 90).","en":"Multiply first: 2 · 35 = 70 and 4 · 5 = 20. Then add and subtract: 70 + 20 − 15 = 75 thousand VND (check: 75 + 15 = 90)."},
          {"loai":"bang","cot":[{"vi":"Món đồ","en":"Item"},{"vi":"Số lượng","en":"Qty"},{"vi":"Nghìn đ","en":"Price (k)"}],"hang":[[{"vi":"Hộp màu","en":"Crayons"},"2","35"],[{"vi":"Bút chì","en":"Pencils"},"4","5"]],"alt":{"vi":"Bảng mua hàng giả sử: 2 hộp màu giá 35 nghìn, 4 bút chì giá 5 nghìn.","en":"Sample purchase table: 2 crayon sets at 35k, 4 pencils at 5k."}}),
        q("ot-move-tt1", "m7-order-transpose", 0,
          {"vi":"Nhiệt độ phòng lạnh sau khi tăng thêm 3,5 °C thì đạt −2,5 °C (giả sử). Để tìm nhiệt độ ban đầu x từ x + 3,5 = −2,5, bạn Sơn giải như sơ đồ. Bạn Sơn làm sai ở đâu?","en":"A cold room rises by 3.5 °C to reach −2.5 °C (sample). To find the starting temperature x from x + 3.5 = −2.5, Son solves as shown. Where did Son go wrong?"},
          {"vi":"Chuyển +3,5 sang vế phải quên đổi dấu thành −3,5","en":"Forgot to flip +3.5 to −3.5 when moving it across"},
          [{"vi":"Sơn cộng sai, −2,5 + 3,5 phải bằng −1 °C","en":"Son added wrong; −2.5 + 3.5 should be −1 °C","loi":{"vi":"−2,5 + 3,5 = 1 là đúng phép cộng, nhưng sai ngay từ bước chuyển số hạng +3,5 qua dấu bằng.","en":"−2.5 + 3.5 = 1 is right arithmetic, but the sign error happened when moving +3.5 across '='."}},
            {"vi":"Sơn phải chia −2,5 cho 3,5 thay vì cộng trừ","en":"Son should divide −2.5 by 3.5 instead of adding or subtracting","loi":{"vi":"3,5 là số hạng được cộng vào x, không phải thừa số nhân với x, nên phải dùng quy tắc chuyển vế.","en":"3.5 is added to x, not multiplied by x, so transpose it rather than dividing."}},
            {"vi":"Bạn Sơn làm đúng vì giữ nguyên dấu cộng sẽ dễ tính hơn","en":"Son is right because keeping the plus sign is simpler","loi":{"vi":"Thử lại x = 1: 1 + 3,5 = 4,5 khác −2,5. Khi chuyển vế một số hạng bắt buộc phải đổi dấu.","en":"Check x = 1: 1 + 3.5 = 4.5 ≠ −2.5. Moving a term across '=' always flips its sign."}}],
          {"vi":"Chuyển +3,5 sang vế phải phải đổi thành −3,5: x = −2,5 − 3,5 = −6 °C (thử lại: −6 + 3,5 = −2,5).","en":"Moving +3.5 to the right side flips it to −3.5: x = −2.5 − 3.5 = −6 °C (check: −6 + 3.5 = −2.5)."},
          {"loai":"day","o":[{"vi":"x + 3,5 = −2,5","en":"x + 3.5 = −2.5"},{"vi":"x = −2,5 + 3,5","en":"x = −2.5 + 3.5"},{"vi":"x = 1 °C","en":"x = 1 °C"}],"alt":{"vi":"Sơ đồ 3 bước của Sơn: x + 3,5 = −2,5 → x = −2,5 + 3,5 → x = 1 °C.","en":"Son's 3-step diagram: x + 3.5 = −2.5 → x = −2.5 + 3.5 → x = 1 °C."}}),
        q("ot-move-tt2", "m7-order-transpose", 2,
          {"vi":"Một kiện hàng nặng 4,2 kg gồm vỏ hộp nặng 0,6 kg và 3 gói trà giống hệt nhau, mỗi gói nặng x kg (giả sử). Từ đẳng thức 3x + 0,6 = 4,2, mỗi gói trà nặng bao nhiêu kg?","en":"A 4.2 kg parcel holds a 0.6 kg box and 3 identical tea packs of mass x kg each (sample). From 3x + 0.6 = 4.2, how much does each tea pack weigh in kg?"},
          {"vi":"1,2 kg","en":"1.2 kg"},
          [{"vi":"1,6 kg","en":"1.6 kg","loi":{"vi":"Cách này chuyển vế quên đổi dấu (4,2 + 0,6 = 4,8 rồi chia 3 được 1,6). Phải chuyển +0,6 thành −0,6.","en":"This forgot to flip the sign when transposing (4.2 + 0.6 = 4.8, ÷ 3 = 1.6). Flip +0.6 to −0.6."}},
            {"vi":"3,6 kg","en":"3.6 kg","loi":{"vi":"3,6 kg là tổng khối lượng cả 3 gói trà (4,2 − 0,6 = 3,6). Cần chia tiếp cho 3 để tìm 1 gói.","en":"3.6 kg is the mass of all 3 packs combined (4.2 − 0.6 = 3.6). Divide by 3 for one pack."}},
            {"vi":"1,4 kg","en":"1.4 kg","loi":{"vi":"Cách này chia thẳng 4,2 : 3 = 1,4 mà quên trừ 0,6 kg vỏ hộp trước.","en":"This divided 4.2 ÷ 3 = 1.4 directly without subtracting the 0.6 kg box first."}}],
          {"vi":"Chuyển +0,6 sang vế phải thành −0,6: 3x = 4,2 − 0,6 = 3,6. Suy ra x = 3,6 : 3 = 1,2 kg (thử lại: 3 · 1,2 + 0,6 = 4,2).","en":"Transpose +0.6 as −0.6: 3x = 4.2 − 0.6 = 3.6. Thus x = 3.6 ÷ 3 = 1.2 kg (check: 3 · 1.2 + 0.6 = 4.2)."}),
        q("aexpr-words-tt1", "m7-algebraic-expressions", 2,
          {"vi":"Nhìn bảng giá nước ép ở căng-tin trường (giả sử). Nhóm bạn mua x ly cam ép và y ly chanh dây, được giảm chung 10 nghìn đồng cho cả hoá đơn. Biểu thức số tiền phải trả (nghìn đồng) là gì?","en":"Look at the sample school canteen juice prices. A group buys x orange juices and y passionfruit juices with a 10 thousand VND discount off the total bill. Which expression gives the amount due (thousand VND)?"},
          {"vi":"15x + 12y − 10","en":"15x + 12y − 10"},
          [{"vi":"27(x + y) − 10","en":"27(x + y) − 10","loi":{"vi":"Cách này cộng hai đơn giá (15 + 12 = 27) rồi nhân tổng số ly. Mỗi loại nước phải nhân riêng với giá của nó.","en":"This added both prices (15 + 12 = 27) times total cups. Multiply each drink by its own price."}},
            {"vi":"15x + 12y + 10","en":"15x + 12y + 10","loi":{"vi":"Giảm giá 10 nghìn đồng nghĩa là trừ đi 10, không phải cộng thêm 10 vào tổng tiền.","en":"A 10 thousand VND discount means subtracting 10, not adding 10 to the bill."}},
            {"vi":"15(x − 10) + 12y","en":"15(x − 10) + 12y","loi":{"vi":"10 nghìn đồng là tiền giảm của cả hoá đơn, không phải bớt 10 ly cam ép.","en":"10 thousand VND is discounted from the total cost, not 10 cups subtracted from x."}}],
          {"vi":"Tiền cam ép là 15x, tiền chanh dây là 12y (nghìn đồng). Trừ 10 nghìn giảm giá chung được 15x + 12y − 10 (thử x = 2, y = 3: 30 + 36 − 10 = 56).","en":"Orange juice costs 15x and passionfruit costs 12y (thousand VND). Subtracting the 10 thousand discount gives 15x + 12y − 10 (check x = 2, y = 3: 30 + 36 − 10 = 56)."},
          {"loai":"bang","cot":[{"vi":"Loại nước","en":"Drink"},{"vi":"Giá (nghìn)","en":"Price (k)"}],"hang":[[{"vi":"Cam ép","en":"Orange"},"15"],[{"vi":"Chanh dây","en":"Passionfruit"},"12"]],"alt":{"vi":"Bảng giá nước ép giả sử: Cam ép 15 nghìn đồng, Chanh dây 12 nghìn đồng.","en":"Sample juice price table: Orange 15 thousand VND, Passionfruit 12 thousand VND."}}),
        q("aexpr-words-tt2", "m7-algebraic-expressions", 0,
          {"vi":"Một hiệu sách mở cửa 10 giờ mỗi ngày, bán bút bi giá 6 nghìn đồng một cây và vở giá 9 nghìn đồng một quyển (giả sử). Con mua a cây bút và b quyển vở thì tổng số tiền (nghìn đồng) là biểu thức nào?","en":"A bookstore stays open 10 hours daily, selling pens for 6 thousand VND each and notebooks for 9 thousand VND each (sample). Which expression gives the total cost (thousand VND) for a pens and b notebooks?"},
          {"vi":"6a + 9b","en":"6a + 9b"},
          [{"vi":"6a + 9b + 10","en":"6a + 9b + 10","loi":{"vi":"Số 10 là số giờ mở cửa (dữ kiện thừa), không phải khoản tiền phải trả thêm.","en":"10 is the opening hours (extra information), not an extra charge on the bill."}},
            {"vi":"15(a + b)","en":"15(a + b)","loi":{"vi":"Cách này cộng hai giá tiền (6 + 9 = 15) rồi nhân chung với a + b. Phải nhân riêng từng món.","en":"This added both prices (6 + 9 = 15) times (a + b). Multiply each item by its own price."}},
            {"vi":"9a + 6b","en":"9a + 6b","loi":{"vi":"Cách này ghép ngược giá: bút giá 6 nghìn (6a) và vở giá 9 nghìn (9b), không phải ngược lại.","en":"This swapped the prices: pens are 6 thousand (6a) and notebooks are 9 thousand (9b)."}}],
          {"vi":"Bỏ qua 10 giờ mở cửa. Tiền mua a cây bút là 6a, tiền mua b quyển vở là 9b, nên tổng tiền là 6a + 9b (thử a = 3, b = 2: 18 + 18 = 36).","en":"Ignore the 10 opening hours. Pens cost 6a and notebooks cost 9b, giving 6a + 9b (check a = 3, b = 2: 18 + 18 = 36)."}),
        q("poly-value-tt1", "m7-polynomial", 3,
          {"vi":"Một cảm biến nhiệt điều chỉnh công suất (đơn vị) theo độ lệch nhiệt độ x (°C) bằng đa thức E(x) = x² − 3x + 5 (giả sử). Nhìn bảng giá trị, ô dấu hỏi tại x = −4 bằng bao nhiêu?","en":"A thermal sensor adjusts output (units) from temperature offset x (°C) using E(x) = x² − 3x + 5 (sample). In the table, what value replaces the question mark at x = −4?"},
          {"vi":"33","en":"33"},
          [{"vi":"1","en":"1","loi":{"vi":"Cách này quên ngoặc ở (−4)², tính thành −4² = −16 rồi cộng 12 + 5 = 1. Bình phương số âm phải dương.","en":"This omitted parentheses on (−4)², getting −16 + 12 + 5 = 1. Squaring a negative gives a positive."}},
            {"vi":"9","en":"9","loi":{"vi":"Số này tính nhầm −3 · (−4) thành −12 (16 − 12 + 5 = 9). Hai số âm nhân nhau phải ra dương.","en":"This miscomputed −3 · (−4) as −12 (16 − 12 + 5 = 9). Negative times negative is positive."}},
            {"vi":"−23","en":"−23","loi":{"vi":"Cách này tính sai dấu cả hai hạng tử thành −16 − 12 + 5 = −23. Nhớ đặt −4 trong ngoặc khi thay.","en":"This missed signs on both terms (−16 − 12 + 5 = −23). Keep −4 in parentheses when substituting."}}],
          {"vi":"Thay x = −4 có ngoặc: E(−4) = (−4)² − 3 · (−4) + 5 = 16 + 12 + 5 = 33 (thử lại: 33 − 5 − 12 = 16).","en":"Substitute x = −4 with parentheses: E(−4) = (−4)² − 3 · (−4) + 5 = 16 + 12 + 5 = 33 (check: 33 − 5 − 12 = 16)."},
          {"loai":"bang","cot":[{"vi":"x (°C)","en":"x (°C)"},{"vi":"E(x)","en":"E(x)"}],"hang":[["0","5"],["−1","9"],["−4","?"]],"alt":{"vi":"Bảng giá trị E(x) giả sử: x = 0 cho 5; x = −1 cho 9; x = −4 ghi dấu hỏi.","en":"Sample E(x) table: x = 0 gives 5; x = −1 gives 9; x = −4 is unknown."}}),
        q("poly-value-tt2", "m7-polynomial", 1,
          {"vi":"Điểm thưởng của một trò chơi tính theo số điểm phạt x bằng P(x) = 2x² − 4x + 3 (giả sử). Khi tính P(−2), bạn Bảo làm như sơ đồ. Bạn Bảo làm sai ở đâu?","en":"A game's bonus score from penalty x is P(x) = 2x² − 4x + 3 (sample). To find P(−2), Bao follows the diagram. Where did Bao go wrong?"},
          {"vi":"Tính sai bình phương: (−2)² = 4 nên 2 · (−2)² = 8","en":"Squared wrong: (−2)² = 4, so 2 · (−2)² = 8"},
          [{"vi":"Tính sai −4 · (−2), tích này phải bằng −8","en":"Miscomputed −4 · (−2); the product should be −8","loi":{"vi":"Hai số âm nhân nhau ra dương nên −4 · (−2) = +8 là đúng. Kiểm tra lại dấu ở bước đầu tiên.","en":"Negative times negative is positive, so −4 · (−2) = +8 is right. Check the sign in step 1."}},
            {"vi":"Quên nhân hệ số 2 với hạng tử tự do 3 ở cuối","en":"Forgot to multiply the constant term 3 by 2","loi":{"vi":"Hệ số 2 chỉ nhân với x², không nhân với 3. Xem lại kết quả của 2 · (−2)².","en":"The coefficient 2 only multiplies x², not 3. Recheck 2 · (−2)²."}},
            {"vi":"Bạn Bảo làm đúng hết vì (−2)² bằng −4","en":"Bao is completely right because (−2)² equals −4","loi":{"vi":"Có ngoặc thì (−2)² = (−2) · (−2) = +4, không phải −4.","en":"With parentheses, (−2)² = (−2) · (−2) = +4, not −4."}}],
          {"vi":"(−2)² = 4 nên 2 · (−2)² = 8, không phải −8. Giá trị đúng là P(−2) = 8 + 8 + 3 = 19 (thử lại: 19 − 3 − 8 = 8).","en":"(−2)² = 4, so 2 · (−2)² = 8, not −8. The right value is P(−2) = 8 + 8 + 3 = 19 (check: 19 − 3 − 8 = 8)."},
          {"loai":"day","o":[{"vi":"2 · (−2)² = −8","en":"2 · (−2)² = −8"},{"vi":"−4 · (−2) = +8","en":"−4 · (−2) = +8"},{"vi":"−8 + 8 + 3 = 3","en":"−8 + 8 + 3 = 3"}],"alt":{"vi":"Sơ đồ 3 bước của Bảo: 2 · (−2)² = −8 → −4 · (−2) = +8 → −8 + 8 + 3 = 3.","en":"Bao's 3-step diagram: 2 · (−2)² = −8 → −4 · (−2) = +8 → −8 + 8 + 3 = 3."}}),
        q("poly-collect-tt1", "m7-polynomial", 1,
          {"vi":"Một khung vườn hình tam giác ABC có độ dài ba cạnh (m) viết theo x như hình (giả sử). Đa thức thu gọn và sắp xếp giảm dần biểu thị chu vi khung vườn là gì?","en":"A triangular garden frame ABC has side lengths (m) in terms of x as shown (sample). What is the simplified polynomial in descending order for its perimeter?"},
          {"vi":"3x² + 2x + 3","en":"3x² + 2x + 3"},
          [{"vi":"3x² + 6x + 3","en":"3x² + 6x + 3","loi":{"vi":"Cách này cộng nhầm x + 3x + 2x = 6x mà quên dấu trừ đứng trước 2x ở cạnh CA.","en":"This added x + 3x + 2x = 6x, dropping the minus sign before 2x on side CA."}},
            {"vi":"3x² + 2x + 5","en":"3x² + 2x + 5","loi":{"vi":"Cách này cộng hệ số tự do 1 + 4 = 5 mà quên dấu trừ trước số 1 ở cạnh BC.","en":"This added 1 + 4 = 5, forgetting the minus sign in front of 1 on side BC."}},
            {"vi":"5x³ + 3","en":"5x³ + 3","loi":{"vi":"Cách này gộp sai hai hạng tử khác bậc 3x² và 2x thành 5x³. Chỉ cộng được các hạng tử cùng bậc.","en":"This combined unlike terms 3x² and 2x into 5x³. Only like terms can be added."}}],
          {"vi":"Cộng ba cạnh cùng bậc: (2x² + x²) + (x + 3x − 2x) + (−1 + 4) = 3x² + 2x + 3 (thử x = 1: 3 + 2 + 3 = 8 và 3 + 2 + 3 = 8).","en":"Add like terms from all three sides: (2x² + x²) + (x + 3x − 2x) + (−1 + 4) = 3x² + 2x + 3 (check x = 1: 3 + 2 + 3 = 8 and 3 + 2 + 3 = 8)."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[6,8,7],"chu":["2x² + x","3x − 1","x² − 2x + 4"],"alt":{"vi":"Tam giác ABC với ba cạnh ghi: AB = 2x² + x, BC = 3x − 1, CA = x² − 2x + 4.","en":"Triangle ABC with side labels: AB = 2x² + x, BC = 3x − 1, CA = x² − 2x + 4."}}),
        q("poly-collect-tt2", "m7-polynomial", 3,
          {"vi":"Một xưởng đóng gói tính tổng chi phí cho x hộp quà (nghìn đồng, giả sử) bằng C(x) = 4x³ + 2x² − 3x + 15 − 4x³ + 5x. Sau khi thu gọn, C(x) có bậc và hệ số tự do là bao nhiêu?","en":"A workshop models the cost of x gift boxes (thousand VND, sample) as C(x) = 4x³ + 2x² − 3x + 15 − 4x³ + 5x. After simplifying, what are its degree and constant term?"},
          {"vi":"Bậc 2, hệ số tự do 15","en":"Degree 2, constant term 15"},
          [{"vi":"Bậc 3, hệ số tự do 15","en":"Degree 3, constant term 15","loi":{"vi":"Chưa thu gọn 4x³ − 4x³ = 0 trước khi đọc bậc. Hạng tử x³ đã bị triệt tiêu hoàn toàn.","en":"This did not simplify 4x³ − 4x³ = 0 first. The x³ term cancels out completely."}},
            {"vi":"Bậc 2, hệ số tự do 2","en":"Degree 2, constant term 2","loi":{"vi":"Số 2 là hệ số cao nhất (của x²), không phải hệ số tự do. Hệ số tự do là số không chứa x.","en":"2 is the leading coefficient (of x²), not the constant term. The constant term has no x."}},
            {"vi":"Bậc 1, hệ số tự do 15","en":"Degree 1, constant term 15","loi":{"vi":"Hạng tử 2x² vẫn còn nguyên sau khi thu gọn (chỉ 4x³ − 4x³ bị khử) nên bậc cao nhất không phải 1.","en":"The term 2x² still remains after simplifying (only 4x³ − 4x³ cancels), so the degree is not 1."}}],
          {"vi":"Thu gọn: C(x) = (4x³ − 4x³) + 2x² + (−3x + 5x) + 15 = 2x² + 2x + 15. Vậy đa thức có bậc 2 và hệ số tự do là 15.","en":"Simplify: C(x) = (4x³ − 4x³) + 2x² + (−3x + 5x) + 15 = 2x² + 2x + 15. Its degree is 2 and constant term is 15."}),
        q("poly-root-tt1", "m7-polynomial", 0,
          {"vi":"Thẻ gửi xe tháng có 120 nghìn đồng, mỗi ngày gửi trừ 15 nghìn đồng nên sau d ngày còn S(d) = 120 − 15d (nghìn đồng, giả sử). Nhìn bảng, nghiệm của S(d) là số nào và có nghĩa gì?","en":"A parking card starts with 120 thousand VND and deducts 15 thousand per day, leaving S(d) = 120 − 15d (sample). From the table, what is the root of S(d) and its meaning?"},
          {"vi":"d = 8, là số ngày dùng vừa hết tiền trong thẻ","en":"d = 8, the number of days until the card runs out"},
          [{"vi":"d = 0, vì tại ngày thứ 8 số tiền còn lại bằng 0","en":"d = 0, because the remaining balance reaches 0 on day 8","loi":{"vi":"Số 0 là giá trị của S(d), còn nghiệm là giá trị của biến d làm cho S(d) bằng 0.","en":"0 is the value of S(d), whereas the root is the value of d that makes S(d) equal 0."}},
            {"vi":"d = 10, vì sau 10 ngày số tiền đã bị âm","en":"d = 10, because the balance turns negative after 10 days","loi":{"vi":"Nghiệm phải làm cho S(d) bằng đúng 0, không phải −30. Tìm dòng có S(d) = 0 trong bảng.","en":"A root must make S(d) equal 0, not −30. Find the row where S(d) = 0."}},
            {"vi":"d = 4, vì còn lại đúng một nửa số tiền ban đầu","en":"d = 4, because half the starting balance remains","loi":{"vi":"Tại d = 4 thì S(4) = 60 khác 0 nên 4 không phải nghiệm. Tìm dòng có S(d) = 0.","en":"At d = 4, S(4) = 60 ≠ 0, so 4 is not a root. Look for S(d) = 0."}}],
          {"vi":"Trong bảng, tại d = 8 thì S(8) = 120 − 15 · 8 = 0 (thử lại: 15 · 8 = 120). Vậy d = 8 là nghiệm, cho biết dùng 8 ngày vừa hết tiền.","en":"In the table, at d = 8, S(8) = 120 − 15 · 8 = 0 (check: 15 · 8 = 120). Thus d = 8 is the root, meaning the balance runs out in 8 days."},
          {"loai":"bang","cot":[{"vi":"Số ngày d","en":"Days d"},{"vi":"S(d) (nghìn)","en":"S(d) (k VND)"}],"hang":[["4","60"],["6","30"],["8","0"],["10","−30"]],"alt":{"vi":"Bảng giá trị S(d) giả sử: d = 4 cho 60; d = 6 cho 30; d = 8 cho 0; d = 10 cho −30.","en":"Sample S(d) table: d = 4 gives 60; d = 6 gives 30; d = 8 gives 0; d = 10 gives −30."}}),
        q("poly-root-tt2", "m7-polynomial", 2,
          {"vi":"Pin một máy tính bảng đang ở mức 96%, mỗi giờ xem video giảm 12% nên sau t giờ pin còn B(t) = 96 − 12t (%, giả sử). Nghiệm của đa thức B(t) bằng bao nhiêu giờ?","en":"A tablet battery is at 96% and drops 12% per hour of video, leaving B(t) = 96 − 12t (%, sample). What is the root of B(t) in hours?"},
          {"vi":"8 giờ","en":"8 hours"},
          [{"vi":"84 giờ","en":"84 hours","loi":{"vi":"Cách này trừ 96 − 12 = 84 thay vì chia 96 cho 12 để tìm t làm B(t) = 0.","en":"This subtracted 96 − 12 = 84 instead of dividing 96 by 12 to solve B(t) = 0."}},
            {"vi":"12 giờ","en":"12 hours","loi":{"vi":"12 là phần trăm pin giảm mỗi giờ, không phải nghiệm. Thử t = 12 thì 96 − 144 = −48 khác 0.","en":"12 is the hourly drop, not the root. Testing t = 12 gives 96 − 144 = −48 ≠ 0."}},
            {"vi":"6 giờ","en":"6 hours","loi":{"vi":"Thay t = 6 thì B(6) = 96 − 72 = 24 khác 0. Chia lại 96 cho 12 cho thật chính xác.","en":"At t = 6, B(6) = 96 − 72 = 24 ≠ 0. Redo 96 ÷ 12 carefully."}}],
          {"vi":"Tìm nghiệm bằng cách cho B(t) = 0: 96 − 12t = 0 suy ra 12t = 96, nên t = 96 : 12 = 8 giờ (thử lại: 12 · 8 = 96).","en":"Set B(t) = 0: 96 − 12t = 0 gives 12t = 96, so t = 96 ÷ 12 = 8 hours (check: 12 · 8 = 96)."}),
        q("pop-addsub-tt1", "m7-polynomial-operations", 2,
          {"vi":"Doanh thu (nghìn đồng, giả sử) của gian hàng A là 5x² − 2x + 3 và gian hàng B là 2x² − 4x − 1. Để tính phần chênh lệch A − B, bạn Chi làm như sơ đồ. Bạn Chi làm sai ở đâu?","en":"Sample revenue (thousand VND) is 5x² − 2x + 3 for stall A and 2x² − 4x − 1 for stall B. To find A − B, Chi works as shown. Where did Chi go wrong?"},
          {"vi":"Quên đổi dấu hạng tử cuối −1 thành +1","en":"Forgot to flip the last term −1 to +1"},
          [{"vi":"Chi trừ sai 5x² − 2x², kết quả phải là 7x²","en":"Chi subtracted 5x² − 2x² wrong; it should be 7x²","loi":{"vi":"5x² − 2x² = 3x² là đúng. Kiểm tra dấu của tất cả các hạng tử trong ngoặc khi bỏ dấu trừ.","en":"5x² − 2x² = 3x² is right. Check the sign of every term inside the subtracted parentheses."}},
            {"vi":"Chi phải giữ nguyên −4x chứ không đổi thành +4x","en":"Chi should keep −4x instead of changing it to +4x","loi":{"vi":"Trừ đi (−4x) phải đổi thành +4x là đúng. Xem tiếp hạng tử đứng cuối cùng của B.","en":"Subtracting (−4x) correctly becomes +4x. Check the very last term of B."}},
            {"vi":"Bạn Chi làm đúng hết, hiệu bằng 3x² + 2x + 2","en":"Chi did everything right; the difference is 3x² + 2x + 2","loi":{"vi":"Thử x = 1: A = 6 và B = −3 nên A − B = 9, còn 3 + 2 + 2 chỉ bằng 7. Xem lại dấu hạng tử cuối.","en":"Try x = 1: A = 6 and B = −3 so A − B = 9, while 3 + 2 + 2 = 7. Recheck the last term's sign."}}],
          {"vi":"Đổi dấu mọi hạng tử của B: (5x² − 2x + 3) − (2x² − 4x − 1) = 5x² − 2x + 3 − 2x² + 4x + 1 = 3x² + 2x + 4 (thử x = 1: 6 − (−3) = 9 và 3 + 2 + 4 = 9).","en":"Flip every sign in B: (5x² − 2x + 3) − (2x² − 4x − 1) = 3x² + 2x + 4 (check x = 1: 6 − (−3) = 9 and 3 + 2 + 4 = 9)."},
          {"loai":"day","o":[{"vi":"5x² − 2x + 3 − 2x²","en":"5x² − 2x + 3 − 2x²"},{"vi":"Thêm: + 4x − 1","en":"Add: + 4x − 1"},{"vi":"Ra: 3x² + 2x + 2","en":"Gets: 3x² + 2x + 2"}],"alt":{"vi":"Sơ đồ 3 bước của Chi: 5x² − 2x + 3 − 2x² → thêm + 4x − 1 → ra 3x² + 2x + 2.","en":"Chi's 3-step diagram: 5x² − 2x + 3 − 2x² → add + 4x − 1 → gets 3x² + 2x + 2."}}),
        q("pop-addsub-tt2", "m7-polynomial-operations", 0,
          {"vi":"Một khu vườn cần tổng cộng 7x + 5 (m) hàng rào, và đã dựng xong hai đoạn ghi trong bảng (giả sử). Đa thức nào biểu thị độ dài hàng rào cần làm thêm (m)?","en":"A garden needs 7x + 5 (m) of fencing in total, and two sections from the table are already built (sample). Which polynomial gives the remaining length (m)?"},
          {"vi":"4x + 3","en":"4x + 3"},
          [{"vi":"4x + 7","en":"4x + 7","loi":{"vi":"Cách này tính (7x + 5) − (3x + 2) nhưng quên đổi dấu +2 thành −2 (5 + 2 = 7).","en":"This computed (7x + 5) − (3x + 2) without flipping +2 to −2 (5 + 2 = 7)."}},
            {"vi":"10x + 7","en":"10x + 7","loi":{"vi":"Cách này cộng tổng cần rào với phần đã rào ((7x + 5) + (3x + 2) = 10x + 7) thay vì trừ đi.","en":"This added the built fence to the total ((7x + 5) + (3x + 2) = 10x + 7) instead of subtracting."}},
            {"vi":"4x − 3","en":"4x − 3","loi":{"vi":"Cách này cộng nhầm 5 + 3 = 8 ở bước đầu rồi lấy 5 − 8 = −3. Chú ý dấu trừ ở x − 3.","en":"This added 5 + 3 = 8 first then computed 5 − 8 = −3. Watch the minus sign in x − 3."}}],
          {"vi":"Hai đoạn đã dựng dài (2x + 5) + (x − 3) = 3x + 2 (m). Phần cần làm thêm là (7x + 5) − (3x + 2) = 4x + 3 (m) (thử x = 5: 40 − 17 = 23).","en":"Built sections total (2x + 5) + (x − 3) = 3x + 2 (m). Remaining fence is (7x + 5) − (3x + 2) = 4x + 3 (m) (check x = 5: 40 − 17 = 23)."},
          {"loai":"bang","cot":[{"vi":"Đoạn rào","en":"Section"},{"vi":"Độ dài (m)","en":"Length (m)"}],"hang":[[{"vi":"Đoạn 1","en":"Section 1"},"2x + 5"],[{"vi":"Đoạn 2","en":"Section 2"},"x − 3"]],"alt":{"vi":"Bảng hai đoạn hàng rào đã dựng giả sử: Đoạn 1 là 2x + 5 (m), Đoạn 2 là x − 3 (m).","en":"Sample built fence table: Section 1 is 2x + 5 (m), Section 2 is x − 3 (m)."}}),
        q("pop-mul-tt1", "m7-polynomial-operations", 3,
          {"vi":"Một tấm biển quảng cáo hình chữ nhật dài 2x − 3 (m) và rộng x + 4 (m) có bảng tích từng phần như hình (giả sử). Điền ô dấu hỏi rồi thu gọn, diện tích tấm biển (m²) là đa thức nào?","en":"A rectangular sign of length 2x − 3 (m) and width x + 4 (m) has the partial-product table shown (sample). Fill in the missing cell and simplify to get the area (m²)."},
          {"vi":"2x² + 5x − 12","en":"2x² + 5x − 12"},
          [{"vi":"2x² − 5x − 12","en":"2x² − 5x − 12","loi":{"vi":"Cách này tính nhầm −3x + 8x thành −5x. Vì 8 lớn hơn 3 nên tổng mang dấu cộng.","en":"This miscomputed −3x + 8x as −5x. Since 8 exceeds 3, the combined term is positive."}},
            {"vi":"2x² − 12","en":"2x² − 12","loi":{"vi":"Cách này bỏ qua hai ô chéo −3x và 8x. Diện tích phải bằng tổng đủ cả 4 ô trong bảng.","en":"This skipped the two middle cells −3x and 8x. Add all 4 cells of the table."}},
            {"vi":"2x² + 11x − 12","en":"2x² + 11x − 12","loi":{"vi":"Cách này cộng 3x + 8x = 11x mà quên dấu trừ đứng trước 3x.","en":"This added 3x + 8x = 11x, dropping the minus sign in front of 3x."}}],
          {"vi":"Ô dấu hỏi là 4 · 2x = 8x. Cộng 4 ô: 2x² − 3x + 8x − 12 = 2x² + 5x − 12 (thử x = 3: 7 · 3 = 21 và 18 + 15 − 12 = 21).","en":"The missing cell is 4 · 2x = 8x. Summing all 4 cells gives 2x² − 3x + 8x − 12 = 2x² + 5x − 12 (check x = 3: 7 · 3 = 21 and 18 + 15 − 12 = 21)."},
          {"loai":"bang","cot":[{"vi":"Nhân","en":"Times"},{"vi":"2x","en":"2x"},{"vi":"−3","en":"−3"}],"hang":[["x","2x²","−3x"],["+4","?","−12"]],"alt":{"vi":"Bảng nhân (x + 4)(2x − 3): hàng x gồm 2x² và −3x; hàng +4 gồm dấu hỏi và −12.","en":"Multiplication table for (x + 4)(2x − 3): row x has 2x² and −3x; row +4 has ? and −12."}}),
        q("pop-mul-tt2", "m7-polynomial-operations", 1,
          {"vi":"Một sân gạch hình chữ nhật dài x + 6 (m), rộng x + 2 (m); trên sân đặt một chiếc ghế đá nặng 45 kg (giả sử). Đa thức thu gọn biểu thị diện tích sân gạch (m²) là gì?","en":"A tiled rectangular yard is x + 6 (m) long and x + 2 (m) wide, with a 45 kg stone bench on it (sample). What simplified polynomial gives the yard's area (m²)?"},
          {"vi":"x² + 8x + 12","en":"x² + 8x + 12"},
          [{"vi":"x² + 12","en":"x² + 12","loi":{"vi":"Cách này chỉ nhân x · x và 6 · 2, bỏ sót hai tích chéo 2x và 6x.","en":"This only multiplied x · x and 6 · 2, leaving out the two cross products 2x and 6x."}},
            {"vi":"x² + 6x + 12","en":"x² + 6x + 12","loi":{"vi":"Cách này nhân sót tích x · 2 = 2x nên thiếu 2x trong hạng tử bậc nhất.","en":"This missed the term x · 2 = 2x, leaving the linear term short by 2x."}},
            {"vi":"2x + 8","en":"2x + 8","loi":{"vi":"2x + 8 là tổng hai cạnh (nửa chu vi), không phải diện tích. Diện tích phải nhân dài với rộng.","en":"2x + 8 is the sum of the two sides (half perimeter), not the area. Multiply length by width."}}],
          {"vi":"Bỏ qua 45 kg của ghế đá. Diện tích sân là (x + 6)(x + 2) = x² + 2x + 6x + 12 = x² + 8x + 12 (thử x = 3: 9 · 5 = 45 và 9 + 24 + 12 = 45).","en":"Ignore the 45 kg bench. Area is (x + 6)(x + 2) = x² + 2x + 6x + 12 = x² + 8x + 12 (check x = 3: 9 · 5 = 45 and 9 + 24 + 12 = 45)."}),
        q("pop-check-tt1", "m7-polynomial-operations", 1,
          {"vi":"Bạn Hùng nhân (x + 3)(x − 5) và ghi đáp số x² − 15. Để kiểm tra, Hùng thay x = 2 vào hai vế như bảng (giả sử). Khi tính nốt ô dấu hỏi, Hùng phát hiện điều gì?","en":"Hung multiplied (x + 3)(x − 5) and wrote x² − 15. To check, Hung substitutes x = 2 in the sample table. After finding the missing value, what does Hung discover?"},
          {"vi":"Đề ra −15 còn đáp số ra −11 nên phép nhân sai","en":"The product gives −15 while the answer gives −11, so it is wrong"},
          [{"vi":"Đề ra 15 còn đáp số ra −11 nên phép nhân sai","en":"The product gives 15 while the answer gives −11, so it is wrong","loi":{"vi":"Tại x = 2 thì x − 5 = 2 − 5 = −3 mang dấu âm, nên tích 5 · (−3) phải âm chứ không dương.","en":"At x = 2, x − 5 = −3 is negative, so 5 · (−3) must be negative, not positive."}},
            {"vi":"Cả hai vế cùng bằng −11 nên phép nhân của Hùng đúng","en":"Both sides equal −11, so Hung's multiplication is right","loi":{"vi":"Tính lại vế trái tại x = 2: (2 + 3) = 5 và (2 − 5) = −3, nhân nhau không ra −11.","en":"Recalculate the left side at x = 2: (2 + 3) = 5 and (2 − 5) = −3; their product is not −11."}},
            {"vi":"Không thử được vì x = 2 cho kết quả là số âm","en":"Cannot test because x = 2 produces a negative number","loi":{"vi":"Đẳng thức đa thức đúng với mọi số, kể cả khi giá trị ra âm. Hai vế lệch nhau là đủ kết luận sai.","en":"A polynomial identity holds even when values are negative. Any mismatch proves it wrong."}}],
          {"vi":"Tại x = 2: (2 + 3)(2 − 5) = 5 · (−3) = −15, còn đáp số của Hùng ra 2² − 15 = −11. Hai kết quả lệch nhau nên phép nhân sai (đúng là x² − 2x − 15).","en":"At x = 2: (2 + 3)(2 − 5) = 5 · (−3) = −15, while Hung's answer gives 2² − 15 = −11. The mismatch proves it wrong (correct: x² − 2x − 15)."},
          {"loai":"bang","cot":[{"vi":"Biểu thức","en":"Expression"},{"vi":"Tại x = 2","en":"At x = 2"}],"hang":[["(x + 3)(x − 5)","?"],["x² − 15","−11"]],"alt":{"vi":"Bảng thử x = 2 giả sử: (x + 3)(x − 5) ghi dấu hỏi; x² − 15 bằng −11.","en":"Sample check table at x = 2: (x + 3)(x − 5) is unknown; x² − 15 equals −11."}}),
        q("pop-check-tt2", "m7-polynomial-operations", 3,
          {"vi":"Một bạn rút gọn biểu thức (3x − 2) − (x − 4) thành 2x − 6 rồi thay x = 1 vào hai vế để kiểm tra. Hai vế lần lượt cho giá trị nào?","en":"A student simplifies (3x − 2) − (x − 4) to 2x − 6 and tests x = 1 on both sides. What values do the two sides give?"},
          {"vi":"Vế trái 4, vế phải −4 nên rút gọn sai","en":"Left side 4, right side −4, so the work is wrong"},
          [{"vi":"Vế trái −2, vế phải −4 nên rút gọn sai","en":"Left side −2, right side −4, so the work is wrong","loi":{"vi":"Tính lại vế trái: (3 − 2) − (1 − 4) = 1 − (−3). Trừ một số âm là cộng số đối, không phải 1 − 3.","en":"Recheck the left side: (3 − 2) − (1 − 4) = 1 − (−3). Subtracting a negative means adding."}},
            {"vi":"Cả hai vế cùng bằng −4 nên rút gọn đúng","en":"Both sides equal −4, so the work is right","loi":{"vi":"Vế phải là 2 · 1 − 6 = −4, nhưng vế trái là 1 − (−3) mang dấu dương chứ không phải −4.","en":"The right side is 2 · 1 − 6 = −4, but the left side is 1 − (−3), which is positive."}},
            {"vi":"Cả hai vế cùng bằng 4 nên rút gọn đúng","en":"Both sides equal 4, so the work is right","loi":{"vi":"Vế phải là 2 · 1 − 6 = −4 (số âm), không bằng 4. Hai vế lệch nhau chứng tỏ rút gọn sai.","en":"The right side is 2 · 1 − 6 = −4 (negative), not 4. The mismatch shows an error."}}],
          {"vi":"Thay x = 1: vế trái là (3 · 1 − 2) − (1 − 4) = 1 − (−3) = 4, còn vế phải là 2 · 1 − 6 = −4. Hai vế khác nhau nên rút gọn sai (đúng là 2x + 2).","en":"At x = 1: left side is (3 · 1 − 2) − (1 − 4) = 1 − (−3) = 4, while right side is 2 · 1 − 6 = −4. Since they differ, the simplification is wrong (correct: 2x + 2)."}),
        q("pdiv-mono-tt1", "m7-polynomial-division", 0,
          {"vi":"Tấm kính chữ nhật có diện tích 8x⁴ − 4x² + 2x (cm²) và chiều rộng 2x (cm, giả sử). Để tìm chiều dài, bạn Đạt chia cho 2x như sơ đồ. Bạn Đạt làm sai ở đâu?","en":"A rectangular glass pane has area 8x⁴ − 4x² + 2x (cm²) and width 2x (cm, sample). To find the length, Dat divides by 2x as shown. Where did Dat go wrong?"},
          {"vi":"Phép chia 2x : 2x phải bằng 1, không phải 0","en":"Dividing 2x ÷ 2x must equal 1, not 0"},
          [{"vi":"Đạt chia sai số mũ, 8x⁴ : 2x phải bằng 4x⁴","en":"Dat subtracted exponents wrong; 8x⁴ ÷ 2x should be 4x⁴","loi":{"vi":"Chia cùng cơ số thì trừ số mũ (4 − 1 = 3) nên 4x³ là đúng. Xem lại phép chia hạng tử cuối.","en":"Subtracting exponents (4 − 1 = 3) gives 4x³ correctly. Check the division of the last term."}},
            {"vi":"Đạt chia sai dấu, −4x² : 2x phải bằng +2x","en":"Dat missed the sign; −4x² ÷ 2x should be +2x","loi":{"vi":"Số âm chia số dương ra âm nên −2x là đúng. Kiểm tra kết quả của 2x : 2x ở ô thứ ba.","en":"Negative divided by positive is negative, so −2x is right. Check 2x ÷ 2x in step 3."}},
            {"vi":"Bạn Đạt làm đúng vì 2x chia hết cho 2x là hết","en":"Dat is right because 2x divides 2x evenly and disappears","loi":{"vi":"Nhân thử lại: 2x · (4x³ − 2x) = 8x⁴ − 4x², bị mất hạng tử +2x ban đầu.","en":"Multiply back to check: 2x · (4x³ − 2x) = 8x⁴ − 4x², missing the original +2x term."}}],
          {"vi":"Mọi đơn thức khác 0 chia cho chính nó đều bằng 1, nên 2x : 2x = 1. Chiều dài đúng là 4x³ − 2x + 1 (thử lại: 2x · (4x³ − 2x + 1) = 8x⁴ − 4x² + 2x).","en":"Any nonzero term divided by itself equals 1, so 2x ÷ 2x = 1. The length is 4x³ − 2x + 1 (check: 2x · (4x³ − 2x + 1) = 8x⁴ − 4x² + 2x)."},
          {"loai":"day","o":[{"vi":"8x⁴ : 2x = 4x³","en":"8x⁴ ÷ 2x = 4x³"},{"vi":"−4x² : 2x = −2x","en":"−4x² ÷ 2x = −2x"},{"vi":"2x : 2x = 0","en":"2x ÷ 2x = 0"},{"vi":"Ra: 4x³ − 2x","en":"Gets: 4x³ − 2x"}],"alt":{"vi":"Sơ đồ 4 bước của Đạt: 8x⁴ : 2x = 4x³ → −4x² : 2x = −2x → 2x : 2x = 0 → ra 4x³ − 2x.","en":"Dat's 4-step diagram: 8x⁴ ÷ 2x = 4x³ → −4x² ÷ 2x = −2x → 2x ÷ 2x = 0 → gets 4x³ − 2x."}}),
        q("pdiv-mono-tt2", "m7-polynomial-division", 2,
          {"vi":"Một thùng hàng hình hộp chữ nhật có thể tích 12x⁴ + 6x³ (dm³) và chiều cao 3x (dm, với x dương, giả sử). Gọi S(x) là đa thức diện tích mặt đáy (dm²). Giá trị S(2) bằng bao nhiêu dm²?","en":"A rectangular crate has volume 12x⁴ + 6x³ (dm³) and height 3x (dm, positive x, sample). Let S(x) be its base area polynomial (dm²). What is S(2) in dm²?"},
          {"vi":"40 dm²","en":"40 dm²"},
          [{"vi":"80 dm²","en":"80 dm²","loi":{"vi":"Cách này quên trừ số mũ khi chia cho 3x (ra 4x⁴ + 2x³ rồi thay x = 2 được 80).","en":"This forgot to subtract exponents when dividing by 3x (4x⁴ + 2x³ at x = 2 gives 80)."}},
            {"vi":"32 dm²","en":"32 dm²","loi":{"vi":"32 dm² mới tính hạng tử 4x³ tại x = 2 (4 · 8 = 32), bỏ sót hạng tử 6x³ : 3x = 2x².","en":"32 dm² only evaluated 4x³ at x = 2 (4 · 8 = 32), omitting 6x³ ÷ 3x = 2x²."}},
            {"vi":"84 dm²","en":"84 dm²","loi":{"vi":"Cách này trừ hệ số thay vì chia hệ số (9x³ + 3x², thay x = 2 ra 72 + 12 = 84).","en":"This subtracted coefficients instead of dividing (9x³ + 3x² at x = 2 gives 72 + 12 = 84)."}}],
          {"vi":"Diện tích đáy S(x) = (12x⁴ + 6x³) : 3x = 4x³ + 2x². Thay x = 2: S(2) = 4 · 8 + 2 · 4 = 32 + 8 = 40 dm² (thử lại: 40 · 6 = 240 = 192 + 48).","en":"Base area S(x) = (12x⁴ + 6x³) ÷ 3x = 4x³ + 2x². At x = 2: S(2) = 4 · 8 + 2 · 4 = 32 + 8 = 40 dm² (check: 40 · 6 = 240 = 192 + 48)."}),
        q("pdiv-long-tt1", "m7-polynomial-division", 2,
          {"vi":"Một mảnh vườn hình chữ nhật có diện tích và chiều rộng ghi trong bảng (giả sử). Dùng phép chia đa thức, chiều dài mảnh vườn là biểu thức nào?","en":"A rectangular garden has the area and width in the sample table. Using polynomial division, which expression represents its length?"},
          {"vi":"x + 5 (m)","en":"x + 5 (m)"},
          [{"vi":"x + 16 (m)","en":"x + 16 (m)","loi":{"vi":"Cách này lấy 20 − 4 = 16 thay vì chia 20 cho 4. Thử lại: (x + 4)(x + 16) = x² + 20x + 64.","en":"This subtracted 20 − 4 = 16 instead of dividing 20 by 4. Check: (x + 4)(x + 16) = x² + 20x + 64."}},
            {"vi":"x + 4 (m)","en":"x + 4 (m)","loi":{"vi":"Nếu dài bằng rộng (x + 4) thì diện tích là x² + 8x + 16, không khớp x² + 9x + 20.","en":"If length equalled width (x + 4), area would be x² + 8x + 16, not x² + 9x + 20."}},
            {"vi":"x + 9 (m)","en":"x + 9 (m)","loi":{"vi":"Số 9 là hệ số của x, không phải thương sau khi trừ 4x. Thử (x + 4)(x + 9) ra x² + 13x + 36.","en":"9 is the original x coefficient, not the remainder after subtracting 4x. Check (x + 4)(x + 9)."}}],
          {"vi":"Đặt tính chia (x² + 9x + 20) : (x + 4) được thương x + 5, dư 0 (thử lại: (x + 4)(x + 5) = x² + 5x + 4x + 20 = x² + 9x + 20).","en":"Dividing (x² + 9x + 20) ÷ (x + 4) gives quotient x + 5 with remainder 0 (check: (x + 4)(x + 5) = x² + 9x + 20)."},
          {"loai":"bang","cot":[{"vi":"Đại lượng","en":"Quantity"},{"vi":"Biểu thức","en":"Expression"}],"hang":[[{"vi":"Diện tích","en":"Area"},"x² + 9x + 20"],[{"vi":"Chiều rộng","en":"Width"},"x + 4"],[{"vi":"Chiều dài","en":"Length"},"?"]],"alt":{"vi":"Bảng kích thước vườn giả sử: Diện tích x² + 9x + 20, Chiều rộng x + 4, Chiều dài ghi dấu hỏi.","en":"Sample garden table: Area x² + 9x + 20, Width x + 4, Length unknown."}}),
        q("pdiv-long-tt2", "m7-polynomial-division", 0,
          {"vi":"Khi chia một đa thức A(x) cho x + 3, ta được thương là 2x − 1 (giả sử). Muốn tìm lại chính xác đa thức bị chia A(x), còn thiếu điều gì?","en":"Dividing a polynomial A(x) by x + 3 gives quotient 2x − 1 (sample). What is missing to reconstruct A(x) uniquely?"},
          {"vi":"Đa thức dư (hoặc biết đây là phép chia hết)","en":"The remainder (or knowing the division is exact)"},
          [{"vi":"Một giá trị cụ thể của biến x để thay vào thương","en":"A specific value of x to substitute into the quotient","loi":{"vi":"Thay số cho x chỉ tính được một giá trị, không cho biết số dư để khôi phục đa thức A(x).","en":"Substituting a number for x does not reveal the missing remainder needed to recover A(x)."}},
            {"vi":"Không thiếu gì, nhân (x + 3)(2x − 1) luôn ra đúng A(x)","en":"Nothing missing; (x + 3)(2x − 1) always equals A(x)","loi":{"vi":"A = B · Q + R; nếu phép chia có dư R khác 0 thì chỉ nhân B · Q sẽ thiếu mất phần dư R.","en":"A = B · Q + R; if there is a nonzero remainder R, multiplying B · Q alone misses R."}},
            {"vi":"Bậc của đa thức bị chia A(x) trước khi thực hiện chia","en":"The degree of the dividend A(x) before dividing","loi":{"vi":"Bậc của A(x) đã biết ngay là 2 từ tích (x + 3)(2x − 1), nhưng vẫn chưa biết phần dư R.","en":"The degree of A(x) is already known to be 2 from (x + 3)(2x − 1), yet remainder R is unknown."}}],
          {"vi":"Theo công thức thử lại A(x) = B(x) · Q(x) + R(x), biết B(x) = x + 3 và Q(x) = 2x − 1 vẫn cần biết thêm số dư R (bằng 0 hay một hằng số khác 0).","en":"By A(x) = B(x) · Q(x) + R(x), knowing B(x) = x + 3 and Q(x) = 2x − 1 still requires the remainder R (0 or another constant)."})
      ]
    },
    {
      id: "toan7-ud-lang-tru-canh", title: {"vi":"Toán 7 · Chồng giấy, lăng trụ và cạnh tam giác trong đời thực","en":"Maths 7 · Paper stacks, prisms and triangle sides in real life"}, goal: GOAL,
      levels: [
        lv("m7-pk-direct", "Độ dày chồng giấy tỉ lệ thuận với số tờ, đo nhiều tờ cho ít sai số", "Stack thickness is proportional to the sheet count; measure many sheets to cut error"),
        lv("m7-pk-cover", "Bìa cố định: trừ bìa hoặc so hai quyển để tìm độ dày một tờ", "Fixed covers: subtract them or compare two books to find one sheet"),
        lv("box-cube", "Hình hộp chữ nhật, hình lập phương: yếu tố và thể tích", "Rectangular prisms and cubes: parts and volume"),
        lv("prism-faces", "Mặt, cạnh và hình khai triển của lăng trụ", "Faces, edges and nets of prisms"),
        lv("prism-volume", "Thể tích lăng trụ đứng", "Volume of right prisms"),
        lv("prism-lateral", "Diện tích xung quanh", "Lateral area"),
        lv("tri-ineq", "Bất đẳng thức tam giác", "The triangle inequality"),
        lv("tri-angle", "Góc và cạnh đối diện", "Angles and opposite sides"),
        lv("tri-perp", "Đường vuông góc và đường xiên", "Perpendicular and oblique lines")
      ],
      questions: [
        q("m7-pk-direct-tt1", "m7-paper-stack", 3,
          {"vi":"Nhìn bảng đo độ dày các chồng giấy in cùng loại, không có bìa (giả sử). Hỏi chồng 200 tờ giấy loại đó dày bao nhiêu mi-li-mét?","en":"Look at the sample table of unbacked stacks of identical printer paper. How thick is a stack of 200 sheets in millimetres?"},
          {"vi":"24 mm","en":"24 mm"},
          [{"vi":"19,2 mm","en":"19.2 mm","loi":{"vi":"Cách này nhân đôi 9,6 · 2 = 19,2. Nhưng 200 tờ gấp 2,5 lần 80 tờ, không phải gấp đôi.","en":"This doubled 9.6 (9.6 · 2 = 19.2). However, 200 sheets is 2.5 times 80 sheets, not double."}},
            {"vi":"129,6 mm","en":"129.6 mm","loi":{"vi":"Cách này cộng thêm hiệu số tờ (9,6 + 120 = 129,6). Độ dày tỉ lệ thuận với số tờ nên phải nhân tỉ lệ.","en":"This added the extra sheets (9.6 + 120 = 129.6). Thickness is directly proportional to sheets, so scale by ratio."}},
            {"vi":"3,84 mm","en":"3.84 mm","loi":{"vi":"Số này dùng nhầm tỉ lệ nghịch (9,6 · 80 : 200 = 3,84). Nhiều tờ hơn thì chồng giấy phải dày hơn.","en":"This used inverse proportion (9.6 · 80 ÷ 200 = 3.84). More sheets must make a thicker stack."}}],
          {"vi":"Không có bìa nên độ dày tỉ lệ thuận với số tờ. Một tờ dày 9,6 : 80 = 0,12 mm, vậy 200 tờ dày 0,12 · 200 = 24 mm (thử lại: 24 : 200 = 0,12).","en":"Without covers, thickness is proportional to sheet count. One sheet is 9.6 ÷ 80 = 0.12 mm, so 200 sheets is 0.12 · 200 = 24 mm (check: 24 ÷ 200 = 0.12)."},
          {"loai":"bang","cot":[{"vi":"Số tờ","en":"Sheets"},{"vi":"Độ dày","en":"Thickness"}],"hang":[["80",{"vi":"9,6 mm","en":"9.6 mm"}],["200","?"]],"alt":{"vi":"Bảng đo giấy không bìa giả sử: 80 tờ dày 9,6 mm; 200 tờ ghi dấu hỏi.","en":"Sample unbacked paper table: 80 sheets is 9.6 mm; 200 sheets is unknown."}}),
        q("m7-pk-direct-tt2", "m7-paper-stack", 1,
          {"vi":"Một ram gồm 500 tờ giấy cùng loại (không bìa) nặng 2 500 g và có độ dày đo trên thước cm như hình (giả sử). Độ dày trung bình của 1 tờ giấy là bao nhiêu mm?","en":"A ream of 500 identical unbacked sheets weighs 2 500 g and has the thickness shown on the cm ruler (sample). What is the average thickness of 1 sheet in mm?"},
          {"vi":"0,12 mm","en":"0.12 mm"},
          [{"vi":"0,012 mm","en":"0.012 mm","loi":{"vi":"Cách này lấy 6 : 500 = 0,012 mà quên đổi 6 cm sang 60 mm trước khi chia.","en":"This computed 6 ÷ 500 = 0.012 without converting 6 cm to 60 mm first."}},
            {"vi":"5 mm","en":"5 mm","loi":{"vi":"Số này chia nhầm khối lượng (2 500 : 500 = 5 g mỗi tờ). Đề hỏi độ dày nên phải dùng số đo trên thước.","en":"This divided the mass (2 500 ÷ 500 = 5 g per sheet). Use the ruler thickness instead."}},
            {"vi":"0,6 mm","en":"0.6 mm","loi":{"vi":"Cách này chia nhầm 60 mm cho 100 tờ (60 : 100 = 0,6). Ram giấy có đủ 500 tờ.","en":"This divided 60 mm by 100 sheets (60 ÷ 100 = 0.6). The ream has 500 sheets."}}],
          {"vi":"Độ dày 500 tờ trên thước là 6 cm = 60 mm (bỏ qua 2 500 g). Mỗi tờ dày 60 : 500 = 0,12 mm (thử lại: 0,12 · 500 = 60 mm).","en":"The ruler reads 6 cm = 60 mm for 500 sheets (ignore 2 500 g). Each sheet is 60 ÷ 500 = 0.12 mm (check: 0.12 · 500 = 60 mm)."},
          {"loai":"thuoc","dai":10,"tu":0,"den":6,"nhan":{"vi":"Chồng 500 tờ (cm)","en":"500 sheets (cm)"},"alt":{"vi":"Thước cm từ 0 đến 10: chồng 500 tờ giấy nằm từ vạch 0 đến vạch 6 cm.","en":"Centimetre ruler from 0 to 10: stack of 500 sheets spans from 0 to 6 cm."}}),
        q("m7-pk-cover-tt1", "m7-paper-stack", 1,
          {"vi":"Hai quyển sổ cùng loại giấy và cùng bộ 2 bìa cứng: quyển 40 tờ dày 8 mm, quyển 120 tờ dày 16 mm (giả sử). Bạn Quân tính độ dày 1 tờ như sơ đồ. Bạn Quân làm sai ở đâu?","en":"Two notebooks use identical paper and the same 2 hard covers: 40 sheets is 8 mm thick, 120 sheets is 16 mm thick (sample). Quan finds 1 sheet's thickness as shown. Where did Quan go wrong?"},
          {"vi":"Chưa loại độ dày hai bìa; phải lấy (16 − 8) : (120 − 40)","en":"Did not remove the covers; must compute (16 − 8) ÷ (120 − 40)"},
          [{"vi":"Quân chia sai, 16 : 120 phải bằng 0,2 mm","en":"Quan divided wrong; 16 ÷ 120 should be 0.2 mm","loi":{"vi":"16 : 120 khoảng 0,13 là đúng phép chia, nhưng 16 mm vẫn còn gộp cả độ dày hai tấm bìa.","en":"16 ÷ 120 is indeed about 0.13, but 16 mm still includes the thickness of both covers."}},
            {"vi":"Quân phải cộng hai quyển lại: (8 + 16) : (40 + 120)","en":"Quan should add both notebooks: (8 + 16) ÷ (40 + 120)","loi":{"vi":"Cộng hai quyển thì vẫn cộng cả 4 tấm bìa nên chưa loại được phần bìa cố định. Hãy trừ hai quyển.","en":"Adding both books still includes 4 covers. Subtract the two books to cancel the covers."}},
            {"vi":"Bạn Quân làm đúng vì 120 tờ đủ dày để bỏ qua bìa","en":"Quan is right because 120 sheets is thick enough to ignore covers","loi":{"vi":"Hai bìa ở đây dày 4 mm, chiếm một phần tư quyển 120 tờ nên không thể bỏ qua.","en":"The two covers are 4 mm thick, a quarter of the 120-sheet book, so they cannot be ignored."}}],
          {"vi":"Hai quyển có cùng 2 bìa nên hiệu 16 − 8 = 8 mm là độ dày của 120 − 40 = 80 tờ giấy. Mỗi tờ dày 8 : 80 = 0,1 mm (thử lại: 0,1 · 80 = 8).","en":"Both books share identical covers, so 16 − 8 = 8 mm is purely 120 − 40 = 80 sheets. Each sheet is 8 ÷ 80 = 0.1 mm (check: 0.1 · 80 = 8)."},
          {"loai":"day","o":[{"vi":"Lấy quyển 120 tờ","en":"Pick 120-sheet book"},{"vi":"Tính 16 : 120","en":"Compute 16 ÷ 120"},{"vi":"Ra khoảng 0,13 mm","en":"Gets about 0.13 mm"}],"alt":{"vi":"Sơ đồ 3 bước của Quân: Lấy quyển 120 tờ → Tính 16 : 120 → Ra khoảng 0,13 mm.","en":"Quan's 3-step diagram: Pick 120-sheet book → Compute 16 ÷ 120 → Gets about 0.13 mm."}}),
        q("m7-pk-cover-tt2", "m7-paper-stack", 3,
          {"vi":"Một quyển nhật kí có 90 tờ giấy giống nhau và 2 tấm bìa cứng, đo cả quyển dày 13,5 mm (giả sử). Muốn tính chính xác độ dày 1 tờ giấy, còn thiếu điều gì?","en":"A diary has 90 identical sheets and 2 hard covers, measuring 13.5 mm thick overall (sample). What is missing to find the exact thickness of 1 sheet?"},
          {"vi":"Độ dày hai tấm bìa hoặc số đo quyển khác cùng loại","en":"The thickness of both covers or a second matching diary"},
          [{"vi":"Chiều dài và chiều rộng của mỗi tờ giấy trong quyển","en":"The length and width of each sheet in the diary","loi":{"vi":"Chiều dài và chiều rộng không cho biết độ dày bìa. Cần biết độ dày hai bìa hoặc đo thêm quyển cùng loại.","en":"Length and width do not tell cover thickness. You need cover thickness or another matching book."}},
            {"vi":"Số trang của quyển nhật kí để thay cho số tờ","en":"The number of pages instead of the number of sheets","loi":{"vi":"90 tờ đã biết rõ bằng 180 trang, nhưng vẫn chưa tách được độ dày bìa khỏi tổng 13,5 mm.","en":"90 sheets already means 180 pages, yet cover thickness is still unknown inside 13.5 mm."}},
            {"vi":"Không thiếu gì, chia thẳng 13,5 : 90 là ra 0,15 mm","en":"Nothing missing; 13.5 ÷ 90 directly gives 0.15 mm","loi":{"vi":"Tổng 13,5 mm đang gộp cả 2 bìa cứng cố định nên chia thẳng cho 90 sẽ cho số quá lớn.","en":"13.5 mm includes both hard covers, so dividing straight by 90 overestimates sheet thickness."}}],
          {"vi":"Từ 90t + 2c = 13,5 có nhiều cặp giá trị thoả mãn. Cần biết độ dày 2 bìa (2c) hoặc có thêm quyển khác cùng giấy, cùng bìa để trừ triệt tiêu bìa.","en":"90t + 2c = 13.5 has many solutions. You need the thickness of both covers (2c) or another book with the same paper and covers to subtract."}),
        q("box-cube-tt1", "m7-prisms", 0,
          {"vi":"Một hộp đựng bánh quy hình hộp chữ nhật có kích thước như hình (giả sử). Thể tích của chiếc hộp là bao nhiêu xăng-ti-mét khối?","en":"A rectangular biscuit box has the dimensions shown (sample). What is the volume of the box in cubic centimetres?"},
          {"vi":"420 cm³","en":"420 cm³"},
          [{"vi":"190 cm³","en":"190 cm³","loi":{"vi":"190 là diện tích xung quanh: 2 · (12 + 7) · 5 = 190 cm². Thể tích lấy dài · rộng · cao.","en":"190 is the lateral area: 2 · (12 + 7) · 5 = 190 cm². Volume is length · width · height."}},
            {"vi":"84 cm³","en":"84 cm³","loi":{"vi":"84 mới là diện tích một mặt đáy (12 · 7 = 84 cm²). Cần nhân thêm chiều cao 5 cm.","en":"84 is only the base area (12 · 7 = 84 cm²). Multiply by the 5 cm height as well."}},
            {"vi":"24 cm³","en":"24 cm³","loi":{"vi":"Cách này cộng ba kích thước (12 + 7 + 5 = 24) thay vì nhân cả ba kích thước với nhau.","en":"This added the three dimensions (12 + 7 + 5 = 24) instead of multiplying them."}}],
          {"vi":"Thể tích hình hộp chữ nhật là V = 12 · 7 · 5 = 84 · 5 = 420 cm³ (thử lại: 420 : 5 = 84; 84 : 7 = 12).","en":"Volume of the rectangular box is V = 12 · 7 · 5 = 84 · 5 = 420 cm³ (check: 420 ÷ 5 = 84; 84 ÷ 7 = 12)."},
          {"loai":"hop","dai":12,"rong":7,"cao":5,"donVi":{"vi":"cm","en":"cm"},"alt":{"vi":"Hình hộp chữ nhật dài 12 cm, rộng 7 cm, cao 5 cm.","en":"Rectangular box measuring 12 cm long, 7 cm wide, and 5 cm high."}}),
        q("box-cube-tt2", "m7-prisms", 2,
          {"vi":"Một thùng nước hình lập phương có kích thước lòng thùng như hình (vỏ thùng nặng 3 kg, giả sử). Người ta đổ nước đầy 2/3 chiều cao thùng. Trong thùng có bao nhiêu lít nước (1 lít = 1 dm³)?","en":"A cubic water tank has the inner dimensions shown (the empty tank weighs 3 kg, sample). Water fills 2/3 of its height. How many litres of water are inside (1 litre = 1 dm³)?"},
          {"vi":"144 lít","en":"144 litres"},
          [{"vi":"216 lít","en":"216 litres","loi":{"vi":"216 lít là thể tích khi đổ đầy cả thùng (6³ = 216). Cần lấy 2/3 thể tích đó.","en":"216 litres is the full tank volume (6³ = 216). Take 2/3 of that volume."}},
            {"vi":"72 lít","en":"72 litres","loi":{"vi":"72 lít là 1/3 thể tích thùng (phần còn trống). Đề hỏi phần có nước chiếm 2/3 thùng.","en":"72 litres is 1/3 of the tank (the empty space). The water fills 2/3 of the tank."}},
            {"vi":"96 lít","en":"96 litres","loi":{"vi":"Cách này tính nhầm diện tích xung quanh 4 · 6² = 144 rồi lấy 2/3 thành 96. Thể tích lập phương là 6³.","en":"This used lateral area 4 · 6² = 144 then took 2/3 to get 96. Cube volume is 6³."}}],
          {"vi":"Bỏ qua 3 kg vỏ thùng. Thể tích cả thùng là 6³ = 216 dm³. Nước chiếm 2/3 thùng nên có 216 · 2/3 = 144 lít (thử lại: 144 : 2 · 3 = 216).","en":"Ignore the 3 kg shell. Full volume is 6³ = 216 dm³. At 2/3 full, water volume is 216 · 2/3 = 144 litres (check: 144 ÷ 2 · 3 = 216)."},
          {"loai":"hop","dai":6,"rong":6,"cao":6,"donVi":{"vi":"dm","en":"dm"},"alt":{"vi":"Hình lập phương cạnh dài 6 dm, rộng 6 dm, cao 6 dm.","en":"Cube measuring 6 dm by 6 dm by 6 dm."}}),
        q("prism-faces-tt1", "m7-prisms", 2,
          {"vi":"Nhìn bảng tóm tắt các yếu tố của một khối lăng trụ đứng đáy tứ giác. Số cần điền vào ô dấu hỏi (tổng số cạnh) là bao nhiêu?","en":"Look at the summary table for a right prism with a quadrilateral base. What number replaces the question mark (total edges)?"},
          {"vi":"12 cạnh","en":"12 edges"},
          [{"vi":"8 cạnh","en":"8 edges","loi":{"vi":"8 cạnh mới là tổng cạnh của hai mặt đáy (4 + 4). Cần cộng thêm 4 cạnh bên nối hai đáy.","en":"8 edges counts only the two bases (4 + 4). Add the 4 lateral edges connecting them."}},
            {"vi":"9 cạnh","en":"9 edges","loi":{"vi":"9 cạnh là số cạnh của lăng trụ đứng tam giác (3 · 3 = 9). Đáy ở đây là tứ giác có 4 cạnh.","en":"9 edges belongs to a triangular prism (3 · 3 = 9). This base is a 4-sided quadrilateral."}},
            {"vi":"6 cạnh","en":"6 edges","loi":{"vi":"6 là tổng số mặt của khối (2 mặt đáy + 4 mặt bên), không phải số cạnh.","en":"6 is the total number of faces (2 bases + 4 lateral faces), not edges."}}],
          {"vi":"Lăng trụ đứng đáy tứ giác có 4 cạnh đáy dưới, 4 cạnh đáy trên và 4 cạnh bên, tổng cộng 4 + 4 + 4 = 12 cạnh (thử lại: 12 : 3 = 4).","en":"A right quadrilateral prism has 4 bottom edges, 4 top edges, and 4 lateral edges, totalling 4 + 4 + 4 = 12 edges (check: 12 ÷ 3 = 4)."},
          {"loai":"bang","cot":[{"vi":"Yếu tố","en":"Feature"},{"vi":"Số lượng","en":"Count"}],"hang":[[{"vi":"Mặt đáy","en":"Bases"},"2"],[{"vi":"Mặt bên","en":"Lateral faces"},"4"],[{"vi":"Đỉnh","en":"Vertices"},"8"],[{"vi":"Cạnh","en":"Edges"},"?"]],"alt":{"vi":"Bảng yếu tố lăng trụ đứng tứ giác: 2 mặt đáy, 4 mặt bên, 8 đỉnh, số cạnh ghi dấu hỏi.","en":"Right quadrilateral prism table: 2 bases, 4 lateral faces, 8 vertices, edges unknown."}}),
        q("prism-faces-tt2", "m7-prisms", 0,
          {"vi":"Một cột trang trí dạng lăng trụ đứng cao 13 cm, tất cả các cạnh của mặt đáy đều dài 6 cm (giả sử). Muốn tính diện tích xung quanh của cột, còn thiếu điều gì?","en":"A right prism column is 13 cm tall, and every edge of its base is 6 cm long (sample). What is missing to calculate its lateral surface area?"},
          {"vi":"Số cạnh của mặt đáy (đáy là tam giác, tứ giác hay hình khác)","en":"The number of sides of the base (triangle, quadrilateral, etc.)"},
          [{"vi":"Diện tích của một mặt đáy lăng trụ","en":"The area of one base of the prism","loi":{"vi":"Diện tích xung quanh bằng chu vi đáy nhân chiều cao, không cần diện tích đáy. Xem còn thiếu dữ kiện gì.","en":"Lateral surface area is base perimeter times height, not base area. Check what you still need for the perimeter."}},
            {"vi":"Không thiếu gì, lấy 6 · 13 = 78 cm² là ra ngay","en":"Nothing missing; 6 · 13 = 78 cm² gives the answer","loi":{"vi":"6 · 13 = 78 cm² mới là diện tích một mặt bên. Phải biết có bao nhiêu mặt bên để nhân lên.","en":"6 · 13 = 78 cm² is only one lateral face. You need the number of lateral faces (base sides)."}},
            {"vi":"Chất liệu và khối lượng của chiếc cột trang trí","en":"The material and weight of the decorative column","loi":{"vi":"Chất liệu và khối lượng không ảnh hưởng đến diện tích xung quanh. Xem công thức Sxq còn thiếu gì.","en":"Material and mass do not affect lateral surface area. Check what is still missing for the perimeter."}}],
          {"vi":"Mỗi mặt bên rộng 6 cm, cao 13 cm. Chưa biết đáy có bao nhiêu cạnh (tức chưa biết chu vi đáy và số mặt bên) nên chưa tính được diện tích xung quanh.","en":"Each lateral face is 6 cm by 13 cm. Without knowing how many sides the base has, you cannot find the base perimeter or total lateral area."}),
        q("prism-volume-tt1", "m7-prisms", 3,
          {"vi":"Một khối gỗ dạng lăng trụ đứng có đáy là tam giác vuông với các số đo ghi trong bảng (giả sử). Thể tích của khối gỗ là bao nhiêu xăng-ti-mét khối?","en":"A wooden right prism has a right-triangle base with the measurements in the sample table. What is the volume of the block in cubic centimetres?"},
          {"vi":"270 cm³","en":"270 cm³"},
          [{"vi":"540 cm³","en":"540 cm³","loi":{"vi":"Cách này quên chia 2 khi tính diện tích tam giác đáy (9 · 4 · 15 = 540). Diện tích tam giác vuông bằng nửa tích hai cạnh góc vuông.","en":"This forgot to divide by 2 for the triangle area (9 · 4 · 15 = 540). Halve the product of the legs first."}},
            {"vi":"18 cm³","en":"18 cm³","loi":{"vi":"18 mới là diện tích một mặt đáy (9 · 4 : 2 = 18 cm²). Cần nhân thêm chiều cao 15 cm.","en":"18 is only the base area (9 · 4 ÷ 2 = 18 cm²). Multiply by the 15 cm height."}},
            {"vi":"195 cm³","en":"195 cm³","loi":{"vi":"Cách này cộng hai cạnh góc vuông rồi nhân chiều cao ((9 + 4) · 15 = 195) thay vì tính diện tích đáy.","en":"This added the two legs then multiplied by height ((9 + 4) · 15 = 195) instead of finding base area."}}],
          {"vi":"Diện tích đáy tam giác vuông là (9 · 4) : 2 = 18 cm². Thể tích lăng trụ là V = 18 · 15 = 270 cm³ (thử lại: 270 : 15 = 18).","en":"Base area is (9 · 4) ÷ 2 = 18 cm². Prism volume is V = 18 · 15 = 270 cm³ (check: 270 ÷ 15 = 18)."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Dimension"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Cạnh vuông 1","en":"Leg 1"},"9 cm"],[{"vi":"Cạnh vuông 2","en":"Leg 2"},"4 cm"],[{"vi":"Cao lăng trụ","en":"Prism height"},"15 cm"]],"alt":{"vi":"Bảng số đo lăng trụ đáy tam giác vuông giả sử: hai cạnh góc vuông 9 cm và 4 cm, chiều cao 15 cm.","en":"Sample right triangular prism table: right-triangle legs 9 cm and 4 cm, prism height 15 cm."}}),
        q("prism-volume-tt2", "m7-prisms", 1,
          {"vi":"Một bể kính hình hộp chữ nhật có kích thước trong lòng như hình (giả sử). Hiện mực nước trong bể cao 3 dm. Cần đổ thêm bao nhiêu lít nước để bể đầy (1 lít = 1 dm³)?","en":"A rectangular glass tank has the inner dimensions shown (sample). Water currently stands 3 dm deep. How many more litres are needed to fill the tank (1 litre = 1 dm³)?"},
          {"vi":"72 lít","en":"72 litres"},
          [{"vi":"108 lít","en":"108 litres","loi":{"vi":"108 lít là thể tích nước đang có sẵn trong bể (9 · 4 · 3 = 108). Đề hỏi lượng nước cần đổ thêm.","en":"108 litres is the water already inside (9 · 4 · 3 = 108). Find the extra water needed to fill it."}},
            {"vi":"180 lít","en":"180 litres","loi":{"vi":"180 lít là sức chứa cả bể khi đầy (9 · 4 · 5 = 180), quên trừ phần nước đã có sẵn.","en":"180 litres is the full tank capacity (9 · 4 · 5 = 180), forgetting to subtract the water already there."}},
            {"vi":"52 lít","en":"52 litres","loi":{"vi":"Cách này dùng chu vi đáy thay cho diện tích đáy (2 · (9 + 4) · 2 = 52). Thể tích dùng diện tích đáy 9 · 4.","en":"This used base perimeter instead of base area (2 · (9 + 4) · 2 = 52). Volume uses base area 9 · 4."}}],
          {"vi":"Phần trống phía trên cao 5 − 3 = 2 dm. Lượng nước cần đổ thêm là 9 · 4 · 2 = 72 dm³ = 72 lít (thử lại: 108 + 72 = 180 = 9 · 4 · 5).","en":"The empty top height is 5 − 3 = 2 dm. Extra water needed is 9 · 4 · 2 = 72 dm³ = 72 litres (check: 108 + 72 = 180 = 9 · 4 · 5)."},
          {"loai":"hop","dai":9,"rong":4,"cao":5,"donVi":{"vi":"dm","en":"dm"},"alt":{"vi":"Bể hình hộp chữ nhật dài 9 dm, rộng 4 dm, cao 5 dm.","en":"Rectangular tank measuring 9 dm long, 4 dm wide, and 5 dm high."}}),
        q("prism-lateral-tt1", "m7-prisms", 1,
          {"vi":"Một cột đèn trang trí dạng lăng trụ đứng tam giác có mặt đáy như hình và chiều cao 10 dm (giả sử). Người thợ dán giấy phản quang quanh ba mặt bên. Diện tích giấy cần dán là bao nhiêu?","en":"A triangular prism lamp column has the base shown and a height of 10 dm (sample). Reflective paper is wrapped around its three lateral faces. What area of paper is needed?"},
          {"vi":"180 dm²","en":"180 dm²"},
          [{"vi":"90 dm²","en":"90 dm²","loi":{"vi":"Cách này chia đôi chu vi đáy trước khi nhân (18 : 2 · 10 = 90). Diện tích xung quanh bằng nguyên chu vi đáy nhân chiều cao.","en":"This halved the base perimeter before multiplying (18 ÷ 2 · 10 = 90). Use the full base perimeter."}},
            {"vi":"70 dm²","en":"70 dm²","loi":{"vi":"70 dm² mới là diện tích một mặt bên lớn nhất (7 · 10). Cần cộng đủ cả ba cạnh đáy trước khi nhân 10.","en":"70 dm² is only the widest lateral face (7 · 10). Sum all three base edges before multiplying by 10."}},
            {"vi":"210 dm²","en":"210 dm²","loi":{"vi":"Cách này nhân ba cạnh đáy với nhau (5 · 7 · 6 = 210). Phải cộng ba cạnh đáy tìm chu vi rồi nhân chiều cao 10.","en":"This multiplied the three base edges (5 · 7 · 6 = 210). Add them for the perimeter, then multiply by height 10."}}],
          {"vi":"Chu vi mặt đáy là 5 + 7 + 6 = 18 dm. Diện tích xung quanh cần dán là Sxq = 18 · 10 = 180 dm² (thử lại: 180 : 10 = 18).","en":"Base perimeter is 5 + 7 + 6 = 18 dm. Lateral area is 18 · 10 = 180 dm² (check: 180 ÷ 10 = 18)."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[5,7,6],"chu":["5 dm","7 dm","6 dm"],"alt":{"vi":"Mặt đáy tam giác ABC có ba cạnh AB = 5 dm, BC = 7 dm, CA = 6 dm.","en":"Triangular base ABC with edges AB = 5 dm, BC = 7 dm, CA = 6 dm."}}),
        q("prism-lateral-tt2", "m7-prisms", 3,
          {"vi":"Con bọc giấy màu quanh bốn mặt bên chiếc hộp quà như hình (không bọc nắp và đáy, giả sử). Nhà đã có sẵn 120 cm² giấy. Cần mua thêm ít nhất bao nhiêu cm² giấy nữa?","en":"You wrap coloured paper around the four lateral faces of the gift box shown (excluding top and bottom, sample). You already have 120 cm² of paper. How many more cm² must you buy?"},
          {"vi":"180 cm²","en":"180 cm²"},
          [{"vi":"300 cm²","en":"300 cm²","loi":{"vi":"300 cm² là toàn bộ diện tích xung quanh (2 · (15 + 10) · 6). Cần trừ đi 120 cm² giấy đã có sẵn.","en":"300 cm² is the full lateral area (2 · (15 + 10) · 6). Remember to subtract the 120 cm² you already have."}},
            {"vi":"30 cm²","en":"30 cm²","loi":{"vi":"Cách này quên nhân 2 ở chu vi đáy ((15 + 10) · 6 = 150, rồi 150 − 120 = 30). Hộp có 4 mặt bên, không phải 2.","en":"This forgot to double the base sum ((15 + 10) · 6 = 150, minus 120 = 30). A box has 4 lateral faces, not 2."}},
            {"vi":"480 cm²","en":"480 cm²","loi":{"vi":"Cách này cộng cả hai mặt đáy thành 600 cm² rồi trừ 120 (ra 480). Đề chỉ bọc 4 mặt bên, không bọc nắp và đáy.","en":"This included both bases (600 − 120 = 480). Wrap only the 4 lateral faces, not the top and bottom."}}],
          {"vi":"Diện tích xung quanh hộp là 2 · (15 + 10) · 6 = 50 · 6 = 300 cm². Trừ phần có sẵn: 300 − 120 = 180 cm² (thử lại: 180 + 120 = 300).","en":"Lateral area is 2 · (15 + 10) · 6 = 50 · 6 = 300 cm². Subtracting what you have: 300 − 120 = 180 cm² (check: 180 + 120 = 300)."},
          {"loai":"hop","dai":15,"rong":10,"cao":6,"donVi":{"vi":"cm","en":"cm"},"alt":{"vi":"Hộp quà hình hộp chữ nhật dài 15 cm, rộng 10 cm, cao 6 cm.","en":"Rectangular gift box measuring 15 cm long, 10 cm wide, and 6 cm high."}}),
        q("tri-ineq-tt1", "m7-triangle-sides", 0,
          {"vi":"Bác thợ đóng khung giàn hoa hình tam giác ABC có hai cạnh 6 m và 9 m như hình (giả sử). Cạnh BC không thể có độ dài nào sau đây?","en":"A gardener builds a triangular trellis ABC with two sides of 6 m and 9 m as shown (sample). Which length CANNOT be side BC?"},
          {"vi":"15 m","en":"15 m"},
          [{"vi":"4 m","en":"4 m","loi":{"vi":"4 m lớn hơn hiệu 9 − 6 = 3 m và bé hơn tổng hai cạnh đã biết nên vẫn ghép được tam giác.","en":"4 m exceeds 9 − 6 = 3 m and is less than the sum of the two given sides, so it works."}},
            {"vi":"9 m","en":"9 m","loi":{"vi":"9 m nằm giữa hiệu và tổng của hai cạnh đã biết, ghép được tam giác cân.","en":"9 m lies strictly between the difference and sum of the two given sides, forming an isosceles triangle."}},
            {"vi":"14 m","en":"14 m","loi":{"vi":"14 m vẫn nhỏ hơn tổng hai cạnh 6 m và 9 m nên ba thanh vẫn ghép được tam giác.","en":"14 m is still less than the sum of 6 m and 9 m, so all three bars form a triangle."}}],
          {"vi":"Theo bất đẳng thức tam giác, cạnh BC phải lớn hơn 9 − 6 = 3 m và nhỏ hơn hẳn 9 + 6 = 15 m. Nếu BC = 15 m thì ba thanh thẳng hàng, không thành tam giác.","en":"By the triangle inequality, BC must be strictly between 9 − 6 = 3 m and 9 + 6 = 15 m. At 15 m, the three bars lie flat in a line."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[6,8,9],"chu":["6 m","?","9 m"],"alt":{"vi":"Tam giác ABC có AB = 6 m, CA = 9 m, cạnh BC ghi dấu hỏi.","en":"Triangle ABC with AB = 6 m, CA = 9 m, and side BC marked with a question mark."}}),
        q("tri-ineq-tt2", "m7-triangle-sides", 2,
          {"vi":"Nhìn bảng độ dài ba thanh nẹp gỗ (giả sử). Bạn Vũ thử tính 4 + 9 = 13 lớn hơn 5 rồi kết luận ba thanh ghép được khung tam giác. Bạn Vũ làm sai ở đâu?","en":"Look at the sample table of three wooden strips. Vu checks 4 + 9 = 13 is greater than 5 and concludes they form a triangle. Where did Vu go wrong?"},
          {"vi":"Phải so cạnh dài nhất 9 cm với tổng 4 + 5 = 9 cm","en":"Must compare the longest strip 9 cm with 4 + 5 = 9 cm"},
          [{"vi":"Vũ cộng sai, tổng 4 + 9 phải bằng 12 cm","en":"Vu added wrong; 4 + 9 should equal 12 cm","loi":{"vi":"4 + 9 = 13 là đúng, nhưng kiểm cạnh 5 cm chưa đủ. Phải kiểm cạnh dài nhất với tổng hai cạnh kia.","en":"4 + 9 = 13 is correct, yet checking the 5 cm side is not enough. Check the longest side."}},
            {"vi":"Bạn Vũ làm đúng vì chỉ cần một tổng lớn hơn cạnh còn lại","en":"Vu is right because one sum exceeding the third side is enough","loi":{"vi":"Kiểm cạnh nhỏ lúc nào cũng đúng. Để ghép được tam giác, cạnh lớn nhất phải nhỏ hơn hẳn tổng hai cạnh kia.","en":"Checking a short side always passes. The longest side must be strictly less than the sum of the other two."}},
            {"vi":"Không ghép được vì 9 cm là số lẻ còn 4 cm là số chẵn","en":"Cannot form a triangle because 9 cm is odd and 4 cm is even","loi":{"vi":"Chẵn hay lẻ không quyết định việc ghép tam giác. Hãy so sánh cạnh dài nhất với tổng hai cạnh ngắn.","en":"Odd or even does not matter. Compare the longest side to the sum of the two shorter sides."}}],
          {"vi":"Cạnh lớn nhất là 9 cm, mà tổng hai cạnh kia là 4 + 5 = 9 cm (bằng nhau chứ không lớn hơn). Ba thanh sẽ nằm thẳng hàng, không thành tam giác.","en":"The longest strip is 9 cm, while 4 + 5 = 9 cm (equal, not greater). The three strips lie flat in a straight line and form no triangle."},
          {"loai":"bang","cot":[{"vi":"Thanh nẹp","en":"Strip"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Thanh 1","en":"Strip 1"},"4 cm"],[{"vi":"Thanh 2","en":"Strip 2"},"5 cm"],[{"vi":"Thanh 3","en":"Strip 3"},"9 cm"]],"alt":{"vi":"Bảng độ dài ba thanh nẹp giả sử: Thanh 1 là 4 cm, Thanh 2 là 5 cm, Thanh 3 là 9 cm.","en":"Sample strip table: Strip 1 is 4 cm, Strip 2 is 5 cm, Strip 3 is 9 cm."}}),
        q("tri-angle-tt1", "m7-triangle-sides", 2,
          {"vi":"Một sân chơi nhỏ hình tam giác DEF có độ dài ba cạnh như hình (giả sử). Góc nào của sân chơi là góc bé nhất?","en":"A small triangular playground DEF has the side lengths shown (sample). Which corner angle of the playground is the smallest?"},
          {"vi":"Góc F","en":"Angle F"},
          [{"vi":"Góc D","en":"Angle D","loi":{"vi":"Góc D đối diện cạnh dài nhất EF = 9 m nên góc D là góc lớn nhất, không phải bé nhất.","en":"Angle D is opposite the longest side EF = 9 m, so it is the largest angle, not the smallest."}},
            {"vi":"Góc E","en":"Angle E","loi":{"vi":"Góc E đối diện cạnh DF = 8 m (cạnh ở giữa). Tìm cạnh ngắn nhất rồi lấy đỉnh đối diện.","en":"Angle E is opposite DF = 8 m (the middle side). Find the shortest side and its opposite vertex."}},
            {"vi":"Cả ba góc đều bằng nhau","en":"All three angles are equal","loi":{"vi":"Ba cạnh dài khác nhau (7 m, 8 m, 9 m) nên ba góc đối diện cũng có số đo khác nhau.","en":"The three sides have different lengths (7 m, 8 m, 9 m), so their opposite angles cannot be equal."}}],
          {"vi":"Cạnh ngắn nhất là DE = 7 m (7 bé hơn 8 và 9). Trong tam giác, góc đối diện với cạnh bé hơn là góc bé hơn, nên góc F đối diện DE là góc bé nhất.","en":"The shortest side is DE = 7 m (7 is less than 8 and 9). The smallest angle lies opposite the shortest side, so angle F is smallest."},
          {"loai":"tam-giac","dinh":["D","E","F"],"canh":[7,9,8],"chu":["7 m","9 m","8 m"],"alt":{"vi":"Tam giác DEF có ba cạnh: DE = 7 m, EF = 9 m, FD = 8 m.","en":"Triangle DEF with sides: DE = 7 m, EF = 9 m, FD = 8 m."}}),
        q("tri-angle-tt2", "m7-triangle-sides", 0,
          {"vi":"Một mảnh đất hình tam giác MNP có góc M bằng 52° và góc N bằng 74° (giả sử). Cạnh nào của mảnh đất là cạnh ngắn nhất?","en":"A triangular plot MNP has angle M = 52° and angle N = 74° (sample). Which side of the plot is the shortest?"},
          {"vi":"Cạnh NP","en":"Side NP"},
          [{"vi":"Cạnh MP","en":"Side MP","loi":{"vi":"Cạnh MP đối diện góc N = 74° là góc lớn nhất, nên MP là cạnh dài nhất chứ không phải ngắn nhất.","en":"Side MP is opposite angle N = 74°, the largest angle, so MP is the longest side."}},
            {"vi":"Cạnh MN","en":"Side MN","loi":{"vi":"Góc P bằng 180° − (52° + 74°) = 54°, vẫn lớn hơn góc M = 52°. Tìm cạnh đối diện góc bé nhất.","en":"Angle P is 180° − (52° + 74°) = 54°, still larger than angle M = 52°. Check the smallest angle."}},
            {"vi":"Chưa xác định được vì đề chưa cho góc P","en":"Cannot be determined because angle P is not given","loi":{"vi":"Tổng ba góc tam giác luôn là 180° nên tính được ngay góc P = 54°, rồi so sánh ba góc.","en":"Triangle angles always sum to 180°, so angle P = 54° can be found and compared."}}],
          {"vi":"Góc P = 180° − (52° + 74°) = 54° (thử lại: 52 + 74 + 54 = 180). Vì góc M = 52° bé nhất nên cạnh đối diện NP là cạnh ngắn nhất.","en":"Angle P = 180° − (52° + 74°) = 54° (check: 52 + 74 + 54 = 180). Angle M = 52° is smallest, so opposite side NP is shortest."}),
        q("tri-perp-tt1", "m7-triangle-sides", 3,
          {"vi":"Từ trạm bơm A đến bờ mương thẳng d có đường vuông góc AH và đường chéo AM dài như hình (giả sử). Muốn đặt đường ống thẳng ngắn nhất từ A ra bờ mương d thì tốn bao nhiêu mét ống?","en":"From pump station A to straight canal bank d, perpendicular path AH and diagonal path AM have the lengths shown (sample). How many metres of pipe are needed for the shortest straight line to d?"},
          {"vi":"24 m","en":"24 m"},
          [{"vi":"30 m","en":"30 m","loi":{"vi":"30 m là độ dài đường xiên AM. Trong các đoạn nối A với bờ d, đường vuông góc luôn ngắn hơn đường xiên.","en":"30 m is the oblique path AM. The perpendicular segment is always shorter than any oblique segment."}},
            {"vi":"6 m","en":"6 m","loi":{"vi":"30 − 24 = 6 m chỉ là phần chênh lệch giữa hai lối đi, không phải khoảng cách từ A ra bờ mương.","en":"30 − 24 = 6 m is only the difference between the two paths, not the distance from A to the canal."}},
            {"vi":"54 m","en":"54 m","loi":{"vi":"24 + 30 = 54 m là cộng gộp cả hai đoạn. Chỉ cần chọn một đoạn ngắn nhất từ A tới d.","en":"24 + 30 = 54 m adds both segments. Choose only the single shortest segment from A to d."}}],
          {"vi":"Đường vuông góc AH ngắn hơn mọi đường xiên kẻ từ A đến d. Vậy đặt ống dọc theo AH tốn ít nhất là 24 m (tiết kiệm 30 − 24 = 6 m so với AM).","en":"The perpendicular AH is shorter than every oblique segment from A to d. Laying pipe along AH uses the minimum 24 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Vuông góc AH","en":"Perpendicular AH"},"chang":[{"vi":"24 m","en":"24 m"}]},{"ten":{"vi":"Đường xiên AM","en":"Oblique AM"},"chang":[{"vi":"30 m","en":"30 m"}]}],"alt":{"vi":"Hai đoạn thẳng từ A ra d: đường vuông góc AH dài 24 m, đường xiên AM dài 30 m.","en":"Two paths from A to d: perpendicular AH is 24 m, oblique AM is 30 m."}}),
        q("tri-perp-tt2", "m7-triangle-sides", 1,
          {"vi":"Từ chân cột đèn A (cao 6 m) ngoài mép đường thẳng d, kẻ đường vuông góc AH = 15 m. Hai điểm M, N nằm trên d cùng phía với H sao cho HM = 8 m, HN = 20 m (giả sử). Kết luận nào đúng?","en":"From lamp post base A (6 m tall) outside straight road edge d, perpendicular AH = 15 m. Points M and N lie on d on the same side of H with HM = 8 m and HN = 20 m (sample). Which statement is true?"},
          {"vi":"Đường xiên AN dài hơn đường xiên AM","en":"Oblique segment AN is longer than oblique segment AM"},
          [{"vi":"Đường xiên AM dài hơn đường xiên AN","en":"Oblique segment AM is longer than oblique segment AN","loi":{"vi":"Điểm M gần chân H hơn (8 m bé hơn 20 m). Hình chiếu nhỏ hơn thì đường xiên ngắn hay dài hơn?","en":"Point M is closer to H (8 m against 20 m). Does a shorter projection give a shorter or longer oblique segment?"}},
            {"vi":"Hai đoạn AM và AN dài bằng nhau vì cùng xuất phát từ A","en":"AM and AN have equal lengths since both start at A","loi":{"vi":"Cùng xuất phát từ A nhưng khoảng cách từ chân H tới M và N khác nhau nên hai đường xiên khác nhau.","en":"Both start at A, yet their distances from foot H differ (8 m vs 20 m), so their lengths differ."}},
            {"vi":"Chưa so được vì cần cộng thêm chiều cao cột đèn 6 m","en":"Cannot compare without adding the 6 m lamp post height","loi":{"vi":"Chiều cao cột đèn 6 m là dữ kiện thừa; trên mặt đất chỉ cần so sánh HM = 8 m với HN = 20 m.","en":"The 6 m height is extra information; on the ground, just compare HM = 8 m and HN = 20 m."}}],
          {"vi":"Bỏ qua chiều cao cột đèn 6 m. Vì M và N cùng phía với H và HM = 8 m bé hơn HN = 20 m, trong tam giác AMN góc AMN là góc tù nên cạnh đối diện AN lớn hơn AM.","en":"Ignore the 6 m height. Since M and N are on the same side of H with HM = 8 m less than HN = 20 m, angle AMN is obtuse in triangle AMN, so AN is longer than AM."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7UngDung2Drills };
})(typeof window === 'undefined' ? globalThis : window);
