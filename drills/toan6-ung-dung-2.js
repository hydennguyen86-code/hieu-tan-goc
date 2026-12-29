/* Bộ luyện Toán 6 trong đời thực, phần 2: 23 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan6-ung-dung.test.js.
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
    'dong-ho': function (h) {
      var n = h.mat.length, R = 80, s = '', most = 1;
      h.mat.forEach(function (m, i) {
        var cx = n === 1 ? 200 : 103 + i * 194, cy = 96, k, at = function (r, t) { t *= Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }, p, e;
        s += dot(cx, cy, R, '#ffffff', ' data-face="' + i + '"');
        for (k = 0; k < 60; k += 1) { p = at(R - 2, k); e = at(R - (k % 5 ? 6 : 11), k); s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1 : 3); }
        for (k = 1; k <= 12; k++) { p = at(R - 24, k * 5); s += tx(p[0], p[1] + 7, String(k)); }
        p = at(28, (m.gio % 12) * 5 + m.phut / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"');
        p = at(44, m.phut); s += ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
        s += label(cx, 204, m.nhan, n === 1 ? 34 : 17); most = Math.max(most, rows(m.nhan, n === 1 ? 34 : 17));
      });
      return [198 + most * 23, s];
    },
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    'truc': function (h) {
      var n = (h.den - h.tu) * h.chia, x0 = 30, u = 340 / n, y = 66, s = ln(14, y, 384, y, INK, 2.5) + poly([[382, y - 7], [382, y + 7], [394, y]], INK), i, big, v;
      for (i = 0; i <= n; i++) {
        big = i % h.chia === 0; s += ln(x0 + i * u, y - (big ? 11 : 6), x0 + i * u, y + (big ? 11 : 6), INK, big ? 3 : 1.5, ' data-tick="' + i + '"');
        if (big) { v = h.tu + i / h.chia; s += tx(x0 + i * u, y + 36, v < 0 ? '−' + (-v) : String(v)); }
      }
      h.diem.forEach(function (d) { s += dot(x0 + d.vach * u, y, 6, RED, ' data-part="point"') + sw(x0 + d.vach * u, y - 20, d.nhan); });
      return [120, s];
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

  KL.toan6UngDung2Drills = [
    {
      id: "toan6-ud-phan-so", title: {"vi":"Toán 6 · Phân số, số thập phân, phần trăm trong đời thực","en":"Maths 6 · Fractions, decimals and percent in real life"}, goal: GOAL,
      levels: [
        lv("m6-fr-cmp", "Rút gọn và so sánh phân số", "Simplifying and comparing fractions"),
        lv("m6-fr-mixed", "Hỗn số và dấu của phân số", "Mixed numbers and signs of fractions"),
        lv("m6-fr-apply", "Dùng phân số để chia phần và tính giờ", "Fractions for sharing and time"),
        lv("m6-fo-calc", "Cộng, trừ, nhân, chia phân số", "The four operations with fractions"),
        lv("m6-fo-problems", "Hai bài toán về phân số", "The two kinds of fraction problems"),
        lv("m6-de-calc", "So sánh và tính với số thập phân", "Comparing and computing with decimals"),
        lv("m6-de-round", "Làm tròn và ước lượng", "Rounding and estimating"),
        lv("m6-pc-def", "Tỉ số, tỉ số phần trăm và cách đổi", "Ratios, percentages and converting"),
        lv("m6-pc-calc", "Tìm phần trăm của một số, tìm cả số", "Finding a percentage or the whole"),
        lv("m6-pc-apply", "Phần trăm khi mua bán", "Percentages when shopping")
      ],
      questions: [
        q("m6-fr-cmp-tt1", "m6-fractions", 1,
          {"vi":"Khay bánh hình chữ nhật được chia thành các miếng vuông bằng nhau, phần tô màu là số miếng đã ăn. Phân số tối giản chỉ phần bánh đã ăn là bao nhiêu?","en":"A rectangular pastry tray is cut into equal squares, with eaten pieces shaded. What simplified fraction of the tray has been eaten?"},
          {"vi":"3/4","en":"3/4"},
          [{"vi":"9/12","en":"9/12","loi":{"vi":"Phân số này biểu diễn đúng phần tô màu nhưng chưa tối giản vì tử và mẫu còn ước chung lớn hơn 1. Con rút gọn tiếp nhé.","en":"This fraction matches the shaded part but is not simplified yet because 9 and 12 share a common factor."}},
            {"vi":"1/4","en":"1/4","loi":{"vi":"Phân số này chỉ phần bánh còn lại chưa tô màu, không phải phần đã ăn. Con đọc kĩ lại câu hỏi của đề bài.","en":"This fraction shows the unshaded leftover part, not the eaten part. Reread what the question asks for."}},
            {"vi":"3/1","en":"3/1","loi":{"vi":"Cách này so số miếng tô màu với số miếng trắng thay vì so với tổng số miếng cả khay. Mẫu số phải là toàn bộ khay bánh.","en":"This compares shaded to unshaded pieces instead of to the whole tray. The denominator must represent the entire tray."}}],
          {"vi":"Khay có 12 miếng bằng nhau, đã ăn 9 miếng nên chiếm 9/12. Chia cả tử và mẫu cho ƯCLN(9, 12) = 3 được phân số tối giản 3/4.","en":"9 of 12 equal squares are shaded, giving 9/12. Dividing numerator and denominator by 3 gives the simplified fraction 3/4."},
          {"loai":"luoi","dong":["####","####","#..."],"alt":{"vi":"Lưới 3 hàng 4 cột gồm 12 ô vuông bằng nhau, có 9 ô tô màu và 3 ô trắng.","en":"A 3-by-4 grid of 12 equal squares with 9 shaded and 3 unshaded."}}),
        q("m6-fr-cmp-tt2", "m6-fractions", 3,
          {"vi":"Bảng ghi phần quãng đường đã hoàn thành của bốn vận động viên trên cùng đường chạy (giả sử). Ai mới chạy được quãng đường ngắn nhất?","en":"The table shows the fraction of the same race track completed by four runners (assumed). Who has run the shortest distance?"},
          {"vi":"Dũng","en":"Dung"},
          [{"vi":"An","en":"An","loi":{"vi":"Phân số 5/6 chỉ thiếu 1/6 là hết đường chạy, lớn hơn khá nhiều so với một bạn khác. Con quy đồng bốn phân số về mẫu chung 36.","en":"5/6 is only 1/6 away from the finish, larger than another runner's fraction. Convert all four to denominator 36."}},
            {"vi":"Bình","en":"Binh","loi":{"vi":"Bình chạy được 7/9 = 28/36 quãng đường, vẫn nhiều hơn một bạn khác trong bảng. Con so sánh kĩ tử số sau khi quy đồng.","en":"Binh completed 7/9 = 28/36, still more than another runner. Compare all four numerators after finding a common denominator."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Chi có mẫu số lớn nhất nhưng 11/12 gần bằng 1 nhất nên là người chạy xa nhất. Đề bài hỏi người chạy ngắn nhất.","en":"Chi has the largest denominator, yet 11/12 is closest to 1 (farthest). The question asks for the shortest distance."}}],
          {"vi":"Quy đồng mẫu chung 36: An 30/36, Bình 28/36, Chi 33/36, Dũng 27/36. Vì 27/36 nhỏ nhất nên Dũng chạy ngắn nhất.","en":"With denominator 36: An 30/36, Binh 28/36, Chi 33/36, Dung 27/36. Since 27/36 is least, Dung ran the shortest distance."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Runner"},{"vi":"Quãng đường","en":"Track done"}],"hang":[[{"vi":"An","en":"An"},"5/6"],[{"vi":"Bình","en":"Binh"},"7/9"],[{"vi":"Chi","en":"Chi"},"11/12"],[{"vi":"Dũng","en":"Dung"},"3/4"]],"alt":{"vi":"Bảng quãng đường: An 5/6, Bình 7/9, Chi 11/12, Dũng 3/4.","en":"Table of track done: An 5/6, Binh 7/9, Chi 11/12, Dung 3/4."}}),
        q("m6-fr-mixed-tt1", "m6-fractions", 0,
          {"vi":"Điểm K trên trục số biểu diễn lượng nước (đơn vị lít) trong một bình lớn (giả sử). Viết lượng nước đó dưới dạng hỗn số.","en":"Point K on the number line shows the amount of water (litres) in a large jug (assumed). Write this amount as a mixed number."},
          {"vi":"2 1/4 lít","en":"2 1/4 litres"},
          [{"vi":"2 1/3 lít","en":"2 1/3 litres","loi":{"vi":"Giữa 2 và 3 có 3 vạch chia tạo ra 4 khoảng bằng nhau, không phải 3. Con đếm lại số khoảng trên một đơn vị.","en":"There are 3 inner ticks between 2 and 3, creating 4 equal intervals, not 3. Count the intervals per whole unit."}},
            {"vi":"1 3/4 lít","en":"1 3/4 litres","loi":{"vi":"Điểm K nằm ở bên phải vạch số 2 nên phần nguyên phải từ 2 trở lên. Con nhìn lại vị trí vạch nguyên gần K nhất bên trái.","en":"Point K sits to the right of 2, so the whole part is at least 2. Check the whole number just left of K."}},
            {"vi":"3 1/4 lít","en":"3 1/4 litres","loi":{"vi":"Điểm K nằm giữa 2 và 3 nên lượng nước chưa tới 3 lít. Phần nguyên là số nguyên ngay bên trái điểm K.","en":"Point K lies between 2 and 3, so it is less than 3 litres. The whole part is the integer just left of K."}}],
          {"vi":"Mỗi đơn vị trên trục số chia thành 4 phần bằng nhau. Điểm K vượt qua số 2 thêm 1 vạch nên biểu diễn hỗn số 2 1/4 lít.","en":"Each unit is divided into 4 equal parts. Point K is 1 tick past 2, representing the mixed number 2 1/4 litres."},
          {"loai":"truc","tu":0,"den":3,"chia":4,"diem":[{"vach":9,"nhan":{"vi":"K","en":"K"}}],"alt":{"vi":"Trục số từ 0 đến 3, mỗi đơn vị chia 4 phần bằng nhau, điểm K ở vạch thứ nhất sau số 2.","en":"Number line from 0 to 3 divided into quarters, with point K at the first tick past 2."}}),
        q("m6-fr-mixed-tt2", "m6-fractions", 2,
          {"vi":"Đổi hỗn số 4 2/5 cốc bột ra phân số để chia công thức làm bánh, Huy làm theo các bước trong hình. Huy sai ở đâu?","en":"Converting 4 2/5 cups of flour to a fraction for a recipe, Huy followed the steps shown. Where did Huy go wrong?"},
          {"vi":"Cộng phần nguyên với tử thay vì đổi phần nguyên ra phần năm","en":"Added the whole part to the numerator instead of converting to fifths"},
          [{"vi":"Giữ nguyên mẫu số 5 khi đổi ra phân số là sai","en":"Keeping denominator 5 when converting is wrong","loi":{"vi":"Đổi hỗn số ra phân số thì mẫu số vẫn giữ nguyên. Con vẽ 4 cốc đầy và 2/5 cốc rồi đếm số phần năm.","en":"The denominator does stay the same. Draw 4 full cups and 2/5 of a cup, then count the fifths."}},
            {"vi":"Tính 4 + 2 bằng 6 là sai phép cộng","en":"Calculating 4 + 2 as 6 is an addition error","loi":{"vi":"4 + 2 đúng bằng 6. Con so 6/5 cốc với 4 cốc xem bên nào nhiều hơn.","en":"4 + 2 is 6. Compare 6/5 of a cup with 4 cups. Which is more?"}},
            {"vi":"Hỗn số 4 2/5 không đổi được thành phân số","en":"The mixed number 4 2/5 cannot be written as a fraction","loi":{"vi":"Hỗn số nào cũng viết được thành phân số. Con vẽ 4 cốc đầy và 2/5 cốc rồi đếm số phần năm.","en":"Every mixed number can be written as a fraction. Draw 4 full cups and 2/5 of a cup, then count the fifths."}}],
          {"vi":"Mỗi đơn vị bằng 5/5 nên 4 đơn vị bằng 20/5. Gộp thêm 2/5 phải được (4 · 5 + 2)/5 = 22/5, không phải 6/5.","en":"Each whole equals 5/5, so 4 wholes equal 20/5. Adding 2/5 gives (4 · 5 + 2)/5 = 22/5, not 6/5."},
          {"loai":"day","o":[{"vi":"Hỗn số: 4 2/5","en":"Mixed: 4 2/5"},{"vi":"Tử số: 4 + 2 = 6","en":"Numerator: 4 + 2 = 6"},{"vi":"Kết quả: 6/5","en":"Result: 6/5"}],"alt":{"vi":"Ba bước làm của Huy: Hỗn số: 4 2/5 → Tử số: 4 + 2 = 6 → Kết quả: 6/5.","en":"Huy's three steps: Mixed: 4 2/5 → Numerator: 4 + 2 = 6 → Result: 6/5."}}),
        q("m6-fr-apply-tt1", "m6-fractions", 2,
          {"vi":"Thời gian ủ bột bánh mì theo công thức là 36 phút. Khoảng thời gian đó bằng bao nhiêu phần của một giờ (viết phân số tối giản)?","en":"A bread recipe requires 36 minutes for dough to rise. What simplified fraction of an hour is that?"},
          {"vi":"3/5 giờ","en":"3/5 hour"},
          [{"vi":"9/25 giờ","en":"9/25 hour","loi":{"vi":"Cách này đã chia 36 cho 100 phút thay vì 60 phút. Một giờ có bao nhiêu phút?","en":"This divided 36 by 100 minutes instead of 60 minutes. How many minutes are in one hour?"}},
            {"vi":"2/5 giờ","en":"2/5 hour","loi":{"vi":"2/5 giờ là 24 phút, tức là phần thời gian còn thiếu để đủ 1 giờ. Đề bài hỏi phần ứng với 36 phút.","en":"2/5 hour is 24 minutes, the remaining part of the hour. The question asks for the fraction of 36 minutes."}},
            {"vi":"6/10 giờ","en":"6/10 hour","loi":{"vi":"Phân số 6/10 bằng đúng 36/60 nhưng chưa tối giản vì tử và mẫu đều chia hết cho 2. Con rút gọn tiếp nhé.","en":"6/10 equals 36/60 but is not simplified yet since both numbers divide by 2. Simplify it fully."}}],
          {"vi":"1 giờ = 60 phút nên 36 phút bằng 36/60 giờ. Chia cả tử và mẫu cho 12 được phân số tối giản 3/5 giờ.","en":"1 hour = 60 minutes, so 36 minutes is 36/60 hour. Dividing numerator and denominator by 12 gives 3/5 hour."}),
        q("m6-fr-apply-tt2", "m6-fractions", 0,
          {"vi":"Sáu bạn chia đều một cuộn dây thừng dài 15 m, nặng 2 kg để làm trò chơi (dây cắt được). Mỗi bạn nhận đoạn dây dài bao nhiêu mét (viết hỗn số tối giản)?","en":"Six friends equally share a 15 m rope weighing 2 kg for a game (the rope can be cut). How many metres does each friend get as a simplified mixed number?"},
          {"vi":"2 1/2 m","en":"2 1/2 m"},
          [{"vi":"2 1/6 m","en":"2 1/6 m","loi":{"vi":"Phần dư khi chia 15 cho 6 là 3, không phải 1. Con viết phần phân số rồi rút gọn về tối giản.","en":"The remainder of 15 divided by 6 is 3, not 1. Write the remainder over 6 and simplify."}},
            {"vi":"2 1/3 m","en":"2 1/3 m","loi":{"vi":"Phần phân số 3/6 rút gọn không ra 1/3. Con tìm ước chung lớn nhất của 3 và 6 rồi rút gọn lại.","en":"3/6 does not simplify to 1/3. Check the greatest common divisor of 3 and 6."}},
            {"vi":"1 1/2 m","en":"1 1/2 m","loi":{"vi":"Khối lượng 2 kg là dữ kiện thừa, không liên quan đến chiều dài dây. Nếu mỗi bạn nhận 1 1/2 m thì 6 bạn mới có 9 m.","en":"The 2 kg weight is extra data unrelated to length. Six pieces of 1 1/2 m would only total 9 m."}}],
          {"vi":"Khối lượng 2 kg là dữ kiện thừa. Mỗi bạn nhận 15/6 = 5/2 = 2 1/2 m dây.","en":"The 2 kg weight is extra. Each friend gets 15/6 = 5/2 = 2 1/2 m of rope."}),
        q("m6-fo-calc-tt1", "m6-fraction-ops", 3,
          {"vi":"Công thức pha bánh cần 1/4 cốc sữa và 2/3 cốc nước. Tính tổng lượng chất lỏng, Vy làm theo các bước trong hình. Vy sai ở đâu?","en":"A batter recipe needs 1/4 cup of milk and 2/3 cup of water. Finding the total liquid, Vy followed the steps shown. Where did Vy go wrong?"},
          {"vi":"Cộng tử với tử và mẫu với mẫu khi khác mẫu","en":"Added numerators and denominators directly with unlike denominators"},
          [{"vi":"Cộng 1 + 2 bằng 3 và 4 + 3 bằng 7 là sai","en":"Adding 1 + 2 as 3 and 4 + 3 as 7 is wrong","loi":{"vi":"1 + 2 = 3 và 4 + 3 = 7 đều đúng. Con so 3/7 cốc với 2/3 cốc nước xem có điều gì lạ.","en":"1 + 2 = 3 and 4 + 3 = 7 are both right. Compare 3/7 cup with the 2/3 cup of water. Anything odd?"}},
            {"vi":"Phải nhân hai tử và nhân hai mẫu với nhau","en":"Must multiply both numerators and both denominators","loi":{"vi":"Nhân tử với tử, mẫu với mẫu là để nhân hai phân số. Con vẽ một cốc rồi tô 1/4 và 2/3 để ước lượng tổng.","en":"Multiplying across is for a product. Draw a cup, shade 1/4 and 2/3, and estimate the total."}},
            {"vi":"Phân số 3/7 chưa rút gọn về phân số tối giản","en":"The fraction 3/7 is not yet simplified","loi":{"vi":"3/7 đã tối giản rồi. Con so 3/7 cốc với 2/3 cốc nước xem có điều gì lạ.","en":"3/7 is already in simplest form. Compare 3/7 cup with the 2/3 cup of water. Anything odd?"}}],
          {"vi":"Hai phân số khác mẫu phải quy đồng mẫu chung 12 trước rồi mới cộng tử: 1/4 + 2/3 = 3/12 + 8/12 = 11/12 cốc.","en":"Unlike fractions must share a common denominator (12) before adding numerators: 1/4 + 2/3 = 3/12 + 8/12 = 11/12 cup."},
          {"loai":"day","o":[{"vi":"Tính: 1/4 + 2/3","en":"Compute: 1/4 + 2/3"},{"vi":"Viết: (1 + 2)/(4 + 3)","en":"Write: (1 + 2)/(4 + 3)"},{"vi":"Kết quả: 3/7 cốc","en":"Result: 3/7 cup"}],"alt":{"vi":"Ba bước làm của Vy: Tính: 1/4 + 2/3 → Viết: (1 + 2)/(4 + 3) → Kết quả: 3/7 cốc.","en":"Vy's three steps: Compute: 1/4 + 2/3 → Write: (1 + 2)/(4 + 3) → Result: 3/7 cup."}}),
        q("m6-fo-calc-tt2", "m6-fraction-ops", 1,
          {"vi":"Một bình chứa 3 1/2 lít mật ong được rót đều vào các chai nhỏ, mỗi chai đựng 1/4 lít (giả sử). Rót được bao nhiêu chai đầy?","en":"A jar holding 3 1/2 litres of honey is poured evenly into small bottles holding 1/4 litre each (assumed). How many full bottles are filled?"},
          {"vi":"14 chai","en":"14 bottles"},
          [{"vi":"12 chai","en":"12 bottles","loi":{"vi":"12 chai mới ứng với 3 lít mật ong, còn sót lại 1/2 lít trong bình. Con đổi cả hỗn số 3 1/2 ra phân số trước khi chia.","en":"12 bottles only account for 3 litres, leaving 1/2 litre unused. Convert all of 3 1/2 to a fraction first."}},
            {"vi":"7/8 chai","en":"7/8 bottle","loi":{"vi":"Cách này đã nhân 7/2 với 1/4 thay vì chia. Khi chia cho một phân số, ta nhân với phân số nghịch đảo của số chia.","en":"This multiplied 7/2 by 1/4 instead of dividing. Dividing by a fraction means multiplying by its reciprocal."}},
            {"vi":"28 chai","en":"28 bottles","loi":{"vi":"28 chai cần tới 7 lít mật ong, gấp đôi lượng mật ong đang có. Con kiểm tra lại mẫu số 2 khi đổi 3 1/2 thành 7/2.","en":"28 bottles would require 7 litres, double the honey available. Keep the denominator 2 when converting 3 1/2 to 7/2."}}],
          {"vi":"Đổi 3 1/2 = 7/2 lít. Số chai mật ong rót được là (7/2) : (1/4) = (7/2) · 4 = 14 chai.","en":"Convert 3 1/2 = 7/2 litres. The number of bottles is (7/2) : (1/4) = (7/2) · 4 = 14 bottles."}),
        q("m6-fo-problems-tt1", "m6-fraction-ops", 1,
          {"vi":"Biểu đồ ghi số quyển sách quyên góp của ba tổ (giả sử). Lớp đem tặng 2/5 tổng số sách đó cho thư viện vùng cao. Lớp đã tặng bao nhiêu quyển?","en":"The chart shows books donated by three class teams (assumed). The class sends 2/5 of the total books to a highland library. How many books are sent?"},
          {"vi":"36 quyển","en":"36 books"},
          [{"vi":"54 quyển","en":"54 books","loi":{"vi":"54 quyển là phần sách còn lại (3/5 tổng số), không phải phần đem tặng. Con đọc kĩ đề hỏi phần 2/5 tổng số sách.","en":"54 books is the remaining 3/5, not the part sent away. Reread the prompt asking for 2/5 of the total."}},
            {"vi":"18 quyển","en":"18 books","loi":{"vi":"18 quyển mới là 1/5 tổng số sách. Lớp đem tặng 2/5 tổng số sách nên con kiểm tra lại tử số 2.","en":"18 books is only 1/5 of the total. The class sends 2/5, so remember to account for the numerator 2."}},
            {"vi":"225 quyển","en":"225 books","loi":{"vi":"225 lớn hơn cả tổng số sách quyên góp nên không hợp lí. Đã biết cả tổng và cần tìm một phần thì dùng quy tắc nào?","en":"225 exceeds the total books collected, which is impossible. When the whole is known and you find a part, which rule applies?"}}],
          {"vi":"Tổng số sách của ba tổ là 24 + 30 + 36 = 90 quyển. Số sách đem tặng là 90 · (2/5) = 36 quyển.","en":"Total books from all three teams: 24 + 30 + 36 = 90. Books sent: 90 · (2/5) = 36 books."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":6,"cot":[{"so":24,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"so":30,"nhan":{"vi":"Tổ 2","en":"Team 2"}},{"so":36,"nhan":{"vi":"Tổ 3","en":"Team 3"}}],"alt":{"vi":"Biểu đồ cột số quyển sách, mỗi vạch 6 quyển: Tổ 1 là 24, Tổ 2 là 30, Tổ 3 là 36.","en":"Bar chart of books, 6 per tick: Team 1 has 24, Team 2 has 30, Team 3 has 36."}}),
        q("m6-fo-problems-tt2", "m6-fraction-ops", 3,
          {"vi":"Một đội công nhân đã lát gạch xong 5/8 chiều dài con đường và còn lại 240 m chưa lát (giả sử). Toàn bộ con đường dài bao nhiêu mét?","en":"A crew has paved 5/8 of a road's length and still has 240 m left to pave (assumed). How long is the entire road?"},
          {"vi":"640 m","en":"640 m"},
          [{"vi":"384 m","en":"384 m","loi":{"vi":"Cách này coi 240 m ứng với 5/8 đã lát. Thực tế 240 m là phần đường còn lại chưa lát, ứng với phân số nào?","en":"This treated 240 m as the 5/8 already paved. Actually, 240 m is the unpaved portion—what fraction is left?"}},
            {"vi":"150 m","en":"150 m","loi":{"vi":"150 m ngắn hơn cả đoạn 240 m chưa lát nên vô lí. Cả con đường phải dài hơn 240 m; con kiểm tra lại phép tính tìm cả số.","en":"150 m is shorter than the 240 m still left. The full road must be longer than 240 m; review finding the whole."}},
            {"vi":"90 m","en":"90 m","loi":{"vi":"Cách này tính 3/8 của 240 m thay vì tìm số mà 3/8 của nó bằng 240 m. Con phân biệt hai bài toán về phân số.","en":"This found 3/8 of 240 m instead of the whole whose 3/8 equals 240 m. Distinguish the two fraction problem types."}}],
          {"vi":"Phần đường chưa lát chiếm 1 − 5/8 = 3/8 cả con đường, ứng với 240 m. Cả con đường dài 240 : (3/8) = 240 · (8/3) = 640 m.","en":"The unpaved part is 1 − 5/8 = 3/8 of the road, equal to 240 m. Full length: 240 : (3/8) = 640 m."}),
        q("m6-de-calc-tt1", "m6-decimals", 0,
          {"vi":"Trục số ghi nhiệt độ (đơn vị °C) của kho cá (điểm A) và kho rau (điểm B) (giả sử). Kho rau ấm hơn kho cá bao nhiêu độ C?","en":"The number line shows temperatures (°C) of a fish room (point A) and a vegetable room (point B) (assumed). How many °C warmer is the vegetable room?"},
          {"vi":"1,6 °C","en":"1.6 °C"},
          [{"vi":"5,2 °C","en":"5.2 °C","loi":{"vi":"Cách này cộng phần số 3,4 với 1,8. Hai điểm cùng nằm bên trái số 0 nên khoảng cách giữa chúng nhỏ hơn 3,4.","en":"This added 3.4 and 1.8. Both points lie left of 0, so the distance between them is less than 3.4."}},
            {"vi":"−1,6 °C","en":"−1.6 °C","loi":{"vi":"Phần số 1,6 đã khớp nhưng kho rau ấm hơn nên mức chênh lệch là số dương. Con đổi lại thứ tự so sánh hai nhiệt độ.","en":"The value 1.6 matches, yet warmer means a positive difference. Check the order of the two temperatures."}},
            {"vi":"2,4 °C","en":"2.4 °C","loi":{"vi":"Mỗi đơn vị trên trục số chia thành 5 khoảng, tức mỗi khoảng là 0,2 °C. Con đọc lại toạ độ của điểm A và điểm B.","en":"Each unit is divided into 5 intervals of 0.2 °C each. Recheck the readings for points A and B."}}],
          {"vi":"Mỗi vạch nhỏ ứng với 0,2 °C nên A ở −3,4 °C và B ở −1,8 °C. Kho rau ấm hơn kho cá: (−1,8) − (−3,4) = 3,4 − 1,8 = 1,6 °C.","en":"Each tick is 0.2 °C, so A is at −3.4 °C and B is at −1.8 °C. Difference: (−1.8) − (−3.4) = 1.6 °C."},
          {"loai":"truc","tu":-4,"den":0,"chia":5,"diem":[{"vach":3,"nhan":{"vi":"A","en":"A"}},{"vach":11,"nhan":{"vi":"B","en":"B"}}],"alt":{"vi":"Trục số từ −4 đến 0, mỗi đơn vị chia 5 khoảng (mỗi vạch 0,2): điểm A ở −3,4 và điểm B ở −1,8.","en":"Number line from −4 to 0 in fifths (0.2 per tick): point A at −3.4 and point B at −1.8."}}),
        q("m6-de-calc-tt2", "m6-decimals", 2,
          {"vi":"Tính diện tích tấm thiệp hình chữ nhật dài 2,4 dm, rộng 0,5 dm, Nam làm theo các bước trong hình. Nam sai ở đâu?","en":"Finding the area of a rectangular card 2.4 dm long and 0.5 dm wide, Nam followed the steps shown. Where did Nam go wrong?"},
          {"vi":"Đặt sai dấu phẩy vì mới tách một chữ số thập phân","en":"Misplaced the decimal point by separating only one decimal digit"},
          [{"vi":"Tính tích hai số tự nhiên 24 · 5 bằng 120 là sai","en":"Computing 24 · 5 as 120 is a multiplication error","loi":{"vi":"24 · 5 đúng bằng 120. Con ước lượng: 0,5 là một nửa, vậy một nửa của 2,4 khoảng bao nhiêu?","en":"24 · 5 is 120. Estimate: 0.5 is a half, so what is about half of 2.4?"}},
            {"vi":"Diện tích hình chữ nhật phải cộng hai cạnh thay vì nhân","en":"Rectangle area requires adding both sides instead of multiplying","loi":{"vi":"Diện tích hình chữ nhật đúng là dài nhân rộng. Con ước lượng một nửa của 2,4 rồi so với kết quả của Nam.","en":"Length times width is right for area. Estimate half of 2.4 and compare it with Nam’s result."}},
            {"vi":"Phải đổi hết ra xăng-ti-mét mới nhân được hai số thập phân","en":"Must convert to centimetres before multiplying decimals","loi":{"vi":"Hai cạnh cùng đơn vị nên nhân được ngay. Con ước lượng một nửa của 2,4 rồi so với kết quả của Nam.","en":"Both sides use the same unit, so you can multiply. Estimate half of 2.4 and compare it with Nam’s result."}}],
          {"vi":"2,4 và 0,5 có tất cả 1 + 1 = 2 chữ số sau dấu phẩy nên 2,4 · 0,5 = 1,20 = 1,2 dm², không phải 12,0 dm².","en":"2.4 and 0.5 have 1 + 1 = 2 decimal digits in total, so 2.4 · 0.5 = 1.20 = 1.2 dm², not 12.0 dm²."},
          {"loai":"day","o":[{"vi":"Tính: 2,4 · 0,5","en":"Compute: 2.4 · 0.5"},{"vi":"Nhân: 24 · 5 = 120","en":"Multiply: 24 · 5 = 120"},{"vi":"Viết: 12,0 dm²","en":"Write: 12.0 dm²"}],"alt":{"vi":"Ba bước làm của Nam: Tính: 2,4 · 0,5 → Nhân: 24 · 5 = 120 → Viết: 12,0 dm².","en":"Nam's three steps: Compute: 2.4 · 0.5 → Multiply: 24 · 5 = 120 → Write: 12.0 dm²."}}),
        q("m6-de-round-tt1", "m6-decimals", 2,
          {"vi":"Bảng ghi thành tích chạy 100 m (giây) của bốn học sinh (giả sử). Khi làm tròn từng số đến hàng phần mười, hai bạn nào có cùng kết quả 13,5 giây?","en":"The table lists 100 m sprint times (seconds) for four students (assumed). When rounded to the nearest tenth, which two students share 13.5 seconds?"},
          {"vi":"An và Chi","en":"An and Chi"},
          [{"vi":"An và Bình","en":"An and Binh","loi":{"vi":"Thành tích của Bình có chữ số hàng phần trăm là 4 (nhỏ hơn 5) nên khi làm tròn đến hàng phần mười phải giữ nguyên chữ số 4.","en":"Binh's hundredths digit is 4 (less than 5), so the tenths digit stays 4 when rounded."}},
            {"vi":"Bình và Dũng","en":"Binh and Dung","loi":{"vi":"Cả Bình và Dũng đều làm tròn thành 13,4 giây, không phải 13,5 giây. Con kiểm tra chữ số hàng phần trăm của từng bạn.","en":"Both Binh and Dung round to 13.4 seconds, not 13.5 seconds. Check the hundredths digit for each student."}},
            {"vi":"Chi và Dũng","en":"Chi and Dung","loi":{"vi":"Số của Dũng là 13,38, tăng hàng phần mười thêm 1 chỉ lên 13,4. Con so sánh lại kết quả làm tròn của cả bốn bạn.","en":"Dung's 13.38 increases the tenths digit by 1 to 13.4. Compare the rounded times for all four students."}}],
          {"vi":"Làm tròn đến hàng phần mười: An 13,46 → 13,5; Bình 13,44 → 13,4; Chi 13,54 → 13,5; Dũng 13,38 → 13,4. Vậy An và Chi cùng được 13,5 giây.","en":"Rounded to tenths: An 13.5, Binh 13.4, Chi 13.5, Dung 13.4. So An and Chi both round to 13.5 seconds."},
          {"loai":"bang","cot":[{"vi":"Học sinh","en":"Student"},{"vi":"Thời gian (s)","en":"Time (s)"}],"hang":[[{"vi":"An","en":"An"},{"vi":"13,46","en":"13.46"}],[{"vi":"Bình","en":"Binh"},{"vi":"13,44","en":"13.44"}],[{"vi":"Chi","en":"Chi"},{"vi":"13,54","en":"13.54"}],[{"vi":"Dũng","en":"Dung"},{"vi":"13,38","en":"13.38"}]],"alt":{"vi":"Bảng thời gian chạy (giây): An 13,46; Bình 13,44; Chi 13,54; Dũng 13,38.","en":"Sprint time table (seconds): An 13.46, Binh 13.44, Chi 13.54, Dung 13.38."}}),
        q("m6-de-round-tt2", "m6-decimals", 0,
          {"vi":"Thang máy rộng 1,5 m, chở tối đa 400 kg (giả sử). Cần chở 9 thùng hàng nặng 46,2 kg mỗi thùng. Bảo ước lượng 9 · 40 = 360 kg rồi nói chở hết một lượt. Nhận xét nào đúng?","en":"A 1.5 m wide lift carries at most 400 kg (assumed). Nine crates weigh 46.2 kg each. Bao estimates 9 · 40 = 360 kg and says one trip works. Which statement is true?"},
          {"vi":"Bảo sai vì làm tròn xuống khiến ước lượng nhẹ hơn thật","en":"Bao is wrong because rounding down underestimates the real weight"},
          [{"vi":"Bảo đúng vì 360 kg vẫn nhỏ hơn mức 400 kg","en":"Bao is right since 360 kg is under 400 kg","loi":{"vi":"Mỗi thùng thật nặng hơn 40 kg tới 6,2 kg nên 9 thùng nặng hơn 360 kg rất nhiều. Con kiểm tra tổng khối lượng thực tế.","en":"Each crate is 6.2 kg heavier than 40 kg, so 9 crates weigh far more than 360 kg. Check the real total."}},
            {"vi":"Bảo sai vì chưa tính thêm chiều rộng 1,5 m của thang","en":"Bao is wrong for ignoring the 1.5 m width","loi":{"vi":"Chiều rộng 1,5 m là dữ kiện thừa khi kiểm tra tải trọng ki-lô-gam. Chỗ sai nằm ở hướng làm tròn số 46,2.","en":"The 1.5 m width is extra data when checking the weight limit. The issue is rounding 46.2 downward."}},
            {"vi":"Bảo đúng vì 46,2 làm tròn đến hàng chục là 40","en":"Bao is right because 46.2 rounds to 40","loi":{"vi":"Chữ số hàng đơn vị là 6 (từ 5 trở lên) nên 46,2 làm tròn đến hàng chục phải là 50, không phải 40.","en":"The ones digit is 6 (5 or greater), so 46.2 rounds up to 50 at the tens place, not 40."}}],
          {"vi":"Chiều rộng 1,5 m là dữ kiện thừa. Làm tròn xuống 40 làm tổng nhẹ đi nhiều; thực tế 9 · 46,2 = 415,8 kg vượt quá 400 kg nên không chở hết một lượt.","en":"The 1.5 m width is extra. Rounding down to 40 underestimates the load; actually 9 · 46.2 = 415.8 kg exceeds 400 kg."}),
        q("m6-pc-def-tt1", "m6-percent", 3,
          {"vi":"Thanh pin điện thoại được chia thành 20 ô bằng nhau, các ô tô màu là phần pin còn lại. Pin điện thoại hiện còn bao nhiêu phần trăm?","en":"A phone battery bar is split into 20 equal squares, with remaining charge shaded. What percentage of the battery is left?"},
          {"vi":"55%","en":"55%"},
          [{"vi":"11%","en":"11%","loi":{"vi":"11 mới là số ô tô màu trên 20 ô, chưa quy đổi về tỉ số trên 100 ô. Con đổi phân số 11/20 sang phần trăm.","en":"11 is the shaded count out of 20 squares, not out of 100. Convert 11/20 into a percentage."}},
            {"vi":"45%","en":"45%","loi":{"vi":"45% là phần pin đã dùng (9 ô trắng), không phải phần pin còn lại. Con đếm số ô tô màu nhé.","en":"45% is the used portion (9 unshaded squares), not the remaining charge. Count the shaded squares."}},
            {"vi":"22%","en":"22%","loi":{"vi":"Mỗi ô trong 20 ô ứng với 5%, không phải 2%. Con tính xem 11 ô tô màu ứng với bao nhiêu phần trăm.","en":"Each square out of 20 represents 5%, not 2%. Find the percentage for 11 shaded squares."}}],
          {"vi":"Có 11 ô tô màu trên tổng 20 ô. Tỉ số phần trăm pin còn lại là 11/20 · 100% = 55%.","en":"11 out of 20 squares are shaded. The remaining battery percentage is 11/20 · 100% = 55%."},
          {"loai":"luoi","dong":["#####","#####","#....","....."],"alt":{"vi":"Lưới 4 hàng 5 cột gồm 20 ô bằng nhau, có 11 ô tô màu và 9 ô trắng.","en":"A 4-by-5 grid of 20 equal squares with 11 shaded and 9 unshaded."}}),
        q("m6-pc-def-tt2", "m6-percent", 1,
          {"vi":"Tính tỉ số phần trăm giữa 18 phút tập thể dục và 1 giờ, Trang làm theo các bước trong hình. Trang sai ở đâu?","en":"Finding the percentage of 18 minutes of exercise out of 1 hour, Trang followed the steps shown. Where did Trang go wrong?"},
          {"vi":"Chưa đổi 1 giờ ra phút trước khi lập tỉ số","en":"Did not convert 1 hour to minutes before forming the ratio"},
          [{"vi":"Nhân tỉ số với 100% ở bước tính phần trăm là sai","en":"Multiplying the ratio by 100% is wrong","loi":{"vi":"Nhân tỉ số với 100% là đúng cách. Con xem 18 phút dài hơn hay ngắn hơn 1 giờ, rồi so với kết quả của Trang.","en":"Multiplying the ratio by 100% is right. Is 18 minutes longer or shorter than 1 hour? Compare that with Trang’s result."}},
            {"vi":"Phải lập tỉ số ngược lại là 1 chia 18","en":"Must reverse the ratio to 1 divided by 18","loi":{"vi":"Hỏi 18 phút chiếm bao nhiêu phần của 1 giờ thì 18 phút đứng trước là đúng. Con xem kết quả 1 800% có hợp lí không.","en":"18 minutes out of 1 hour, so 18 minutes comes first. Does 1 800% make sense?"}},
            {"vi":"Tính 18 · 100 ra 1 800 là sai phép nhân","en":"Calculating 18 · 100 as 1 800 is a multiplication error","loi":{"vi":"18 · 100 đúng bằng 1 800. Con nghĩ xem 18 phút có thể bằng 18 lần của 1 giờ không.","en":"18 · 100 is 1 800. Could 18 minutes be 18 times as long as 1 hour?"}}],
          {"vi":"Trước khi tính tỉ số phần trăm, phải đổi 1 giờ = 60 phút. Khi đó tỉ số phần trăm là 18/60 · 100% = 30%.","en":"Convert 1 hour = 60 minutes first. Then the percentage is 18/60 · 100% = 30%."},
          {"loai":"day","o":[{"vi":"Lập tỉ số: 18 : 1","en":"Form ratio: 18 : 1"},{"vi":"Nhân 100%: 18 · 100%","en":"Times 100%: 18 · 100%"},{"vi":"Kết quả: 1 800%","en":"Result: 1 800%"}],"alt":{"vi":"Ba bước làm của Trang: Lập tỉ số: 18 : 1 → Nhân 100%: 18 · 100% → Kết quả: 1 800%.","en":"Trang's three steps: Form ratio: 18 : 1 → Times 100%: 18 · 100% → Result: 1 800%."}}),
        q("m6-pc-calc-tt1", "m6-percent", 1,
          {"vi":"Thư viện trường có 450 quyển truyện, trong đó truyện tranh chiếm 24% (giả sử). Thư viện có bao nhiêu quyển truyện tranh?","en":"A school library has 450 storybooks, of which 24% are comics (assumed). How many comic books are in the library?"},
          {"vi":"108 quyển","en":"108 books"},
          [{"vi":"342 quyển","en":"342 books","loi":{"vi":"342 là số truyện không phải truyện tranh (76%). Đề bài hỏi số quyển truyện tranh ứng với 24%.","en":"342 is the number of non-comic books (76%). The question asks for the 24% that are comics."}},
            {"vi":"18 quyển","en":"18 books","loi":{"vi":"Số này quá nhỏ vì 24% gần bằng một phần tư của 450. Con kiểm tra lại cách tìm giá trị phần trăm của một số.","en":"This is far too small since 24% is close to a quarter of 450. Review how to find a percentage of a number."}},
            {"vi":"426 quyển","en":"426 books","loi":{"vi":"Cách này lấy 450 trừ đi 24 như trừ hai số cùng đơn vị. 24% là 24/100 của 450, không phải 24 quyển.","en":"This subtracted 24 directly from 450. 24% means 24/100 of 450, not 24 books."}}],
          {"vi":"Số truyện tranh là 24% của 450: 450 · 24/100 = 10 800 : 100 = 108 quyển.","en":"Comics are 24% of 450: 450 · 24/100 = 108 books."}),
        q("m6-pc-calc-tt2", "m6-percent", 3,
          {"vi":"Buổi sáng, một tiệm bánh bán được 54 chiếc bánh mì, bằng 45% số bánh làm ra hôm đó (giả sử). Hôm đó tiệm làm tất cả bao nhiêu chiếc bánh mì?","en":"In the morning, a bakery sold 54 loaves, which is 45% of all loaves baked that day (assumed). How many loaves did the bakery make in total?"},
          {"vi":"120 chiếc","en":"120 loaves"},
          [{"vi":"24 chiếc","en":"24 loaves","loi":{"vi":"Số này còn nhỏ hơn 54 chiếc đã bán buổi sáng. Con vẽ một thanh chia phần trăm rồi ghi 54 vào phần 45%.","en":"This is less than the 54 loaves already sold. Draw a percent bar and write 54 on the 45% part."}},
            {"vi":"99 chiếc","en":"99 loaves","loi":{"vi":"Cách này cộng thẳng 54 với 45. Không thể cộng số chiếc bánh với số phần trăm; con dùng quy tắc tìm số khi biết phần trăm.","en":"This added 54 and 45 directly. You cannot add loaves and percentages; use the rule for finding the whole from a percentage."}},
            {"vi":"66 chiếc","en":"66 loaves","loi":{"vi":"66 chiếc là số bánh còn lại chưa bán (55%), chưa phải tổng số bánh làm ra cả ngày. Con tính toàn bộ 100% nhé.","en":"66 loaves is the unsold portion (55%), not the full daily total. Find the full 100%."}}],
          {"vi":"Biết 45% tổng số bánh là 54 chiếc, tổng số bánh làm ra là 54 : 45/100 = 54 · 100 : 45 = 120 chiếc.","en":"Since 45% of the total is 54 loaves, the total baked is 54 : 45/100 = 120 loaves."}),
        q("m6-pc-apply-tt1", "m6-percent", 0,
          {"vi":"Bảng ghi giá niêm yết (nghìn đồng) và mức giảm cho cùng một mẫu ba lô ở ba quầy hàng (giả sử). Sau khi giảm giá, mua ở quầy nào rẻ nhất?","en":"The table lists prices (thousand VND) and discounts for the same backpack at three stalls (assumed). After the discount, which stall is cheapest?"},
          {"vi":"Quầy B","en":"Stall B"},
          [{"vi":"Quầy A","en":"Stall A","loi":{"vi":"Quầy A giảm 10% còn 270 nghìn đồng, vẫn cao hơn giá sau giảm của một quầy khác. Con tính đủ giá sau giảm cả ba quầy.","en":"Stall A drops 10% to 270 thousand VND, still higher than another stall. Compute the final price for all three."}},
            {"vi":"Quầy C","en":"Stall C","loi":{"vi":"Quầy C có giá gốc thấp nhất nhưng giảm ít, còn 266 nghìn đồng. Con tính giá sau giảm của cả ba quầy rồi so.","en":"Stall C has the lowest list price but a small discount, leaving 266 thousand VND. Work out all three final prices and compare."}},
            {"vi":"Ba quầy bằng nhau","en":"All three are equal","loi":{"vi":"Mỗi quầy có giá gốc và phần trăm giảm khác nhau nên giá sau giảm cũng khác nhau. Con tính số tiền phải trả ở từng quầy.","en":"Each stall has a different list price and discount rate, yielding different final prices. Calculate each stall's final cost."}}],
          {"vi":"Giá sau giảm: Quầy A là 300 − 30 = 270 nghìn; Quầy B là 320 − 64 = 256 nghìn; Quầy C là 280 − 14 = 266 nghìn. Rẻ nhất là Quầy B.","en":"Final prices: Stall A 300 − 30 = 270; Stall B 320 − 64 = 256; Stall C 280 − 14 = 266 thousand VND. Stall B is cheapest."},
          {"loai":"bang","cot":[{"vi":"Quầy","en":"Stall"},{"vi":"Giá gốc","en":"Price"},{"vi":"Giảm","en":"Off"}],"hang":[[{"vi":"Quầy A","en":"Stall A"},"300","10%"],[{"vi":"Quầy B","en":"Stall B"},"320","20%"],[{"vi":"Quầy C","en":"Stall C"},"280","5%"]],"alt":{"vi":"Bảng giá ba lô (nghìn đồng): Quầy A 300 giảm 10%, Quầy B 320 giảm 20%, Quầy C 280 giảm 5%.","en":"Backpack prices (thousand VND): Stall A 300 off 10%, Stall B 320 off 20%, Stall C 280 off 5%."}}),
        q("m6-pc-apply-tt2", "m6-percent", 2,
          {"vi":"Bác Minh gửi tiết kiệm 8 000 000 đồng vào ngân hàng với lãi suất 5% một năm (giả sử). Sau đúng một năm, bác rút cả gốc lẫn lãi được bao nhiêu tiền?","en":"Uncle Minh deposits 8 000 000 VND in a bank at 5% simple annual interest (assumed). After one year, how much does he withdraw in total (principal plus interest)?"},
          {"vi":"8 400 000 đồng","en":"8 400 000 VND"},
          [{"vi":"400 000 đồng","en":"400 000 VND","loi":{"vi":"400 000 đồng mới là tiền lãi một năm. Đề bài hỏi tổng số tiền cả gốc lẫn lãi bác rút ra.","en":"400 000 VND is only the interest earned. The question asks for the total including the original deposit."}},
            {"vi":"8 040 000 đồng","en":"8 040 000 VND","loi":{"vi":"Tiền lãi trong cách tính này bị thiếu một chữ số 0 (chỉ là 0,5%). Con tính lại 5% của 8 000 000 đồng.","en":"The interest here is missing a zero (only 0.5%). Recalculate 5% of 8 000 000 VND."}},
            {"vi":"8 500 000 đồng","en":"8 500 000 VND","loi":{"vi":"5% không có nghĩa là cộng thêm 500 000 đồng cho mọi số tiền gửi. Con tính đúng 5/100 của 8 000 000 đồng.","en":"5% does not mean adding 500 000 VND to every deposit. Compute 5/100 of 8 000 000 VND."}}],
          {"vi":"Tiền lãi sau một năm là 8 000 000 · 5/100 = 400 000 đồng. Cả gốc lẫn lãi là 8 000 000 + 400 000 = 8 400 000 đồng.","en":"Interest for one year is 8 000 000 · 5/100 = 400 000 VND. Total withdrawn is 8 000 000 + 400 000 = 8 400 000 VND."})
      ]
    },
    {
      id: "toan6-ud-hinh", title: {"vi":"Toán 6 · Hình học trong đời thực","en":"Maths 6 · Geometry in real life"}, goal: GOAL,
      levels: [
        lv("m6-sh-kinds", "Nhận biết hình theo cạnh, góc, đường chéo", "Shapes by sides, angles and diagonals"),
        lv("m6-sh-measure", "Tính diện tích các hình phẳng", "Finding areas of plane shapes"),
        lv("m6-sy-axis", "Tìm trục đối xứng", "Finding axes of symmetry"),
        lv("m6-sy-center", "Tìm tâm đối xứng", "Finding centres of symmetry"),
        lv("m6-sy-apply", "Dùng đối xứng vào cắt giấy, hoa văn", "Symmetry in paper cutting and patterns"),
        lv("m6-li-objects", "Điểm, đường thẳng và tia", "Points, lines and rays"),
        lv("m6-li-segments", "Độ dài đoạn thẳng và trung điểm", "Segment lengths and midpoints"),
        lv("m6-an-kinds", "Góc nhọn, góc vuông, góc tù, góc bẹt", "Acute, right, obtuse and straight angles"),
        lv("m6-an-measure", "Đo góc và tính số đo góc", "Measuring and finding angles")
      ],
      questions: [
        q("m6-sh-kinds-tt1", "m6-shapes", 2,
          {"vi":"Bảng ghi đặc điểm của bốn khung tranh tứ giác ở xưởng mộc (giả sử). Khung nào là hình thoi nhưng KHÔNG phải hình vuông?","en":"The table describes four quadrilateral picture frames at a workshop (assumed). Which frame is a rhombus that is NOT a square?"},
          {"vi":"Khung 2","en":"Frame 2"},
          [{"vi":"Khung 1","en":"Frame 1","loi":{"vi":"Khung 1 có 4 cạnh bằng nhau và 4 góc 90° nên là hình vuông. Đề bài tìm hình thoi nhưng không phải hình vuông.","en":"Frame 1 has 4 equal sides and four 90° angles, making it a square. We want a non-square rhombus."}},
            {"vi":"Khung 3","en":"Frame 3","loi":{"vi":"Khung 3 chỉ có các cạnh đối bằng nhau và 4 góc vuông nên là hình chữ nhật, chưa chắc bốn cạnh đều bằng nhau.","en":"Frame 3 only has equal opposite sides and right angles, which is a rectangle rather than a rhombus."}},
            {"vi":"Khung 4","en":"Frame 4","loi":{"vi":"Khung 4 có hai đáy song song và hai cạnh bên bằng nhau, đó là đặc điểm của hình thang cân.","en":"Frame 4 has parallel bases and equal legs, which describes an isosceles trapezoid, not a rhombus."}}],
          {"vi":"Khung 2 có bốn cạnh bằng nhau nên là hình thoi, nhưng có góc 60° (khác 90°) nên không phải hình vuông.","en":"Frame 2 has four equal sides (a rhombus) but has 60° angles instead of 90°, so it is not a square."},
          {"loai":"bang","cot":[{"vi":"Khung","en":"Frame"},{"vi":"Cạnh","en":"Sides"},{"vi":"Góc","en":"Angles"}],"hang":[[{"vi":"Khung 1","en":"Frame 1"},{"vi":"Bằng nhau","en":"4 equal"},{"vi":"4 góc 90°","en":"All 90°"}],[{"vi":"Khung 2","en":"Frame 2"},{"vi":"Bằng nhau","en":"4 equal"},{"vi":"Góc 60°","en":"Has 60°"}],[{"vi":"Khung 3","en":"Frame 3"},{"vi":"Đối bằng","en":"Opp equal"},{"vi":"4 góc 90°","en":"All 90°"}],[{"vi":"Khung 4","en":"Frame 4"},{"vi":"2 bên đều","en":"2 legs eq"},{"vi":"Đáy //","en":"Bases //"}]],"alt":{"vi":"Bảng khung: Khung 1 (4 cạnh đều, 4 góc 90°), Khung 2 (4 cạnh đều, góc 60°), Khung 3 (đối bằng, 4 góc 90°), Khung 4 (2 bên đều, đáy song song).","en":"Frame table: Frame 1 (4 equal, all 90°), Frame 2 (4 equal, has 60°), Frame 3 (opp equal, all 90°), Frame 4 (2 legs eq, bases parallel)."}}),
        q("m6-sh-kinds-tt2", "m6-shapes", 0,
          {"vi":"Bác thợ mộc đóng bốn thanh gỗ dài bằng nhau thành một khung tứ giác khép kín. Để chắc chắn khung gỗ đó là hình vuông, bác còn cần kiểm tra thêm điều gì?","en":"A carpenter joins four equal wooden strips into a closed quadrilateral frame. What else must be checked to be sure the frame is a square?"},
          {"vi":"Các góc của khung có vuông 90° không","en":"Whether the frame's corners are 90° right angles"},
          [{"vi":"Không cần thêm vì bốn cạnh bằng nhau luôn là hình vuông","en":"Nothing else; four equal sides always form a square","loi":{"vi":"Bốn cạnh bằng nhau có thể bị đẩy nghiêng thành hình thoi với các góc không vuông. Cần thêm điều kiện về góc.","en":"Four equal sides can tilt into a rhombus with non-right angles. You still need to check the angles."}},
            {"vi":"Chu vi khung có bằng bốn lần một thanh gỗ không","en":"Whether the perimeter equals four times one strip","loi":{"vi":"Cả hình vuông lẫn hình thoi đều có chu vi bằng bốn lần độ dài một cạnh, nên điều này chưa phân biệt được hai hình.","en":"Both a square and a rhombus have perimeter equal to four times a side, so this does not tell them apart."}},
            {"vi":"Hai cạnh đối diện có song song với nhau không","en":"Whether opposite sides are parallel to each other","loi":{"vi":"Mọi hình thoi đều có các cạnh đối song song nhưng góc vẫn có thể nghiêng. Con nghĩ xem hình vuông khác hình thoi ở điểm nào.","en":"Every rhombus has parallel opposite sides yet can still be slanted. Think about what sets a square apart from a rhombus."}}],
          {"vi":"Bốn cạnh bằng nhau mới cho biết đó là hình thoi. Muốn chắc chắn là hình vuông thì cần kiểm tra thêm các góc đều là góc vuông 90°.","en":"Four equal sides only guarantee a rhombus. Checking that the corners are 90° right angles confirms it is a square."}),
        q("m6-sh-measure-tt1", "m6-shapes", 3,
          {"vi":"Phần tô màu trong hình là sơ đồ một mảnh vườn trồng hoa, mỗi cạnh ô vuông dài 1 m. Muốn rào kín xung quanh mảnh vườn thì cần bao nhiêu mét hàng rào?","en":"The shaded region shows a flower garden map where each grid square has side 1 m. How many metres of fence are needed to surround the garden?"},
          {"vi":"18 m","en":"18 m"},
          [{"vi":"16 m","en":"16 m","loi":{"vi":"16 là số ô vuông bên trong (diện tích 16 m²), không phải độ dài đường viền xung quanh. Con đếm số đoạn cạnh bao quanh hình.","en":"16 is the count of shaded squares (area 16 m²), not the outer boundary. Count the grid edges around the border."}},
            {"vi":"14 m","en":"14 m","loi":{"vi":"Cách đếm này bị bỏ sót hai đoạn cạnh lõm vào ở góc khuyết bên phải. Hàng rào phải đi kín dọc theo cả góc khuyết đó.","en":"This count missed the two inner edges at the cutout corner. The fence must follow that corner too."}},
            {"vi":"20 m","en":"20 m","loi":{"vi":"20 là diện tích của cả hình chữ nhật lớn 5 m nhân 4 m, không phải chu vi. Con đi một vòng quanh mép ngoài và cộng từng cạnh.","en":"20 is the area of the full 5 m by 4 m grid, not the perimeter. Trace around the border and sum the edges."}}],
          {"vi":"Chu vi mảnh vườn là tổng độ dài sáu cạnh bao quanh: 5 + 2 + 2 + 2 + 3 + 4 = 18 m.","en":"The garden's perimeter is the sum of its six boundary edges: 5 + 2 + 2 + 2 + 3 + 4 = 18 m."},
          {"loai":"luoi","dong":["#####","#####","###..","###.."],"alt":{"vi":"Lưới 4 hàng 5 cột tô màu dạng chữ L: hai hàng trên 5 ô, hai hàng dưới 3 ô bên trái.","en":"A 4-by-5 grid shaded in an L-shape: top two rows have 5 shaded, bottom two rows have 3 on the left."}}),
        q("m6-sh-measure-tt2", "m6-shapes", 1,
          {"vi":"Tính diện tích bồn hoa hình bình hành có cạnh đáy 9 m, cạnh bên 6 m và chiều cao 4 m, Tú làm theo các bước trong hình. Tú sai ở đâu?","en":"Finding the area of a parallelogram flowerbed with base 9 m, side 6 m, and height 4 m, Tu worked as shown. Where did Tu go wrong?"},
          {"vi":"Nhân đáy với cạnh bên thay vì nhân với chiều cao","en":"Multiplied base by the slanted side instead of the height"},
          [{"vi":"Chưa chia kết quả cho 2 như diện tích tam giác","en":"Did not divide the result by 2 like a triangle","loi":{"vi":"Hình bình hành cắt ghép lại được thành một hình chữ nhật nên không chia cho 2. Con vẽ hình rồi cắt ghép thử.","en":"A parallelogram can be cut and rearranged into one full rectangle, so there is no dividing by 2. Draw it and try."}},
            {"vi":"Tính tích 9 · 6 bằng 54 là sai phép nhân","en":"Calculating 9 · 6 as 54 is a multiplication error","loi":{"vi":"9 · 6 đúng bằng 54. Con cắt ghép hình bình hành thành hình chữ nhật xem hai cạnh hình ấy dài bao nhiêu.","en":"9 · 6 is 54. Rearrange the parallelogram into a rectangle. How long are the sides of that rectangle?"}},
            {"vi":"Phải cộng đáy với chiều cao rồi nhân đôi","en":"Must add base and height then double the sum","loi":{"vi":"Cộng rồi nhân đôi cho độ dài đường viền, không cho diện tích. Con cắt ghép hình thành hình chữ nhật rồi xem lại.","en":"Adding and doubling gives a length around, not an area. Rearrange the shape into a rectangle and look again."}}],
          {"vi":"Diện tích hình bình hành bằng cạnh đáy nhân chiều cao ứng với đáy đó: 9 · 4 = 36 m². Cạnh bên 6 m chỉ dùng khi tính chu vi.","en":"Parallelogram area is base times height: 9 · 4 = 36 m². The 6 m side is only for perimeter."},
          {"loai":"day","o":[{"vi":"Đáy 9 m, bên 6 m","en":"Base 9 m, side 6 m"},{"vi":"Tính S = 9 · 6","en":"Compute S = 9 · 6"},{"vi":"Kết quả: 54 m²","en":"Result: 54 m²"}],"alt":{"vi":"Ba bước làm của Tú: Đáy 9 m, bên 6 m → Tính S = 9 · 6 → Kết quả: 54 m².","en":"Tu's three steps: Base 9 m, side 6 m → Compute S = 9 · 6 → Result: 54 m²."}}),
        q("m6-sy-axis-tt1", "m6-symmetry", 1,
          {"vi":"Viên gạch bông hình vuông có hoa văn tô màu như hình. Tính cả màu tô, viên gạch có bao nhiêu trục đối xứng?","en":"A square tile has the shaded pattern shown. Including the shading, how many lines of symmetry does the tile have?"},
          {"vi":"4 trục","en":"4 lines"},
          [{"vi":"2 trục","en":"2 lines","loi":{"vi":"Ngoài đường thẳng đứng và đường nằm ngang qua tâm, con thử gấp viên gạch theo hai đường chéo xem hoa văn có chồng khít không.","en":"Beyond the vertical and horizontal centre lines, try folding along both diagonals to see if the pattern matches."}},
            {"vi":"1 trục","en":"1 line","loi":{"vi":"Hoa văn hình chữ thập cân đối theo cả chiều dọc, chiều ngang và hai đường chéo. Con thử gấp theo từng hướng để đếm đủ.","en":"This cross pattern balances vertically, horizontally, and diagonally. Try folding in each direction to count all lines."}},
            {"vi":"Không có trục nào","en":"No lines of symmetry","loi":{"vi":"Nếu gấp đôi viên gạch theo đường chính giữa, hai nửa tô màu phủ khít lên nhau. Con kiểm tra thêm các đường qua tâm.","en":"Folding the tile along its centre line makes both shaded halves match. Check all lines passing through the centre."}}],
          {"vi":"Hoa văn hình chữ thập đều nằm chính giữa viên gạch vuông nên giữ nguyên cả 4 trục đối xứng của hình vuông: 1 trục dọc, 1 trục ngang và 2 đường chéo.","en":"The centred cross keeps all 4 lines of symmetry of the square: vertical, horizontal, and both diagonals."},
          {"loai":"luoi","dong":["..#..","..#..","#####","..#..","..#.."],"alt":{"vi":"Lưới vuông 5 hàng 5 cột tô màu hàng giữa và cột giữa tạo thành dấu cộng cân đối.","en":"A 5-by-5 square grid with the middle row and middle column shaded in a balanced cross."}}),
        q("m6-sy-axis-tt2", "m6-symmetry", 3,
          {"vi":"Kiểm tra xem hình bình hành có trục đối xứng không, Minh làm theo các bước trong hình. Minh sai ở đâu?","en":"Checking if a parallelogram has a line of symmetry, Minh followed the steps shown. Where did Minh go wrong?"},
          {"vi":"Thấy hai nửa bằng nhau mà không gấp thử","en":"Saw equal halves but never tested a fold"},
          [{"vi":"Đường chéo không chia hình thành hai tam giác bằng nhau","en":"The diagonal does not split it into two equal triangles","loi":{"vi":"Đường chéo đúng là chia hình bình hành thành hai tam giác bằng nhau. Con cắt một hình bình hành bằng giấy rồi làm thử nhé.","en":"A diagonal does make two equal triangles. Cut out a paper parallelogram and try it."}},
            {"vi":"Hình bình hành có hai đường chéo nên có hai trục","en":"A parallelogram has two diagonals so it has two lines","loi":{"vi":"Con cắt một hình bình hành bằng giấy rồi gấp theo từng đường chéo, xem các góc nằm ở đâu.","en":"Cut out a paper parallelogram, fold along each diagonal and see where the corners land."}},
            {"vi":"Đường thẳng đi qua trung điểm hai cạnh là trục đối xứng","en":"The line through midpoints of opposite sides is an axis","loi":{"vi":"Con cắt một hình bình hành bằng giấy rồi gấp theo đường này, xem hai cạnh bên nằm ở đâu.","en":"Cut out a paper parallelogram, fold along this line and see where the slanted sides land."}}],
          {"vi":"Đường chéo chia hình bình hành thành hai tam giác bằng nhau, nhưng khi gấp theo đường chéo hai nửa không chồng khít lên nhau nên không phải trục đối xứng.","en":"A diagonal creates two equal triangles, yet folding along it leaves corners sticking out, so it is not a line of symmetry."},
          {"loai":"day","o":[{"vi":"Kẻ đường chéo AC","en":"Draw diagonal AC"},{"vi":"Chia làm 2 tam giác bằng nhau","en":"Splits into 2 equal triangles"},{"vi":"Kết luận AC là trục","en":"Conclude AC is an axis"}],"alt":{"vi":"Ba bước làm của Minh: Kẻ đường chéo AC → Chia làm 2 tam giác bằng nhau → Kết luận AC là trục.","en":"Minh's three steps: Draw diagonal AC → Splits into 2 equal triangles → Conclude AC is an axis."}}),
        q("m6-sy-center-tt1", "m6-symmetry", 0,
          {"vi":"Một tấm gạch vuông có hoa văn tô màu như hình. Nếu thử cả gấp hình lẫn quay nửa vòng quanh tâm, hoa văn này có tính đối xứng nào?","en":"A square tile has the shaded pattern shown. Testing both folding and a half-turn around the centre, what symmetry does it have?"},
          {"vi":"Chỉ có tâm đối xứng","en":"Only point symmetry"},
          [{"vi":"Chỉ có trục đối xứng","en":"Only line symmetry","loi":{"vi":"Gấp hình theo đường dọc, ngang hay đường chéo thì hai nửa tô màu đều lệch nhau. Con thử quay hình nửa vòng quanh tâm xem sao.","en":"Folding vertically, horizontally, or diagonally fails to match the shaded tiles. Try a 180-degree turn around the centre."}},
            {"vi":"Có cả trục và tâm đối xứng","en":"Both line and point symmetry","loi":{"vi":"Quay nửa vòng thì hình chồng khít, nhưng gấp theo đường thẳng nào cũng bị lệch phần đầu trên và đáy dưới. Con thử gấp lại nhé.","en":"A half-turn matches, yet any fold leaves the top and bottom bars misaligned. Test each fold carefully."}},
            {"vi":"Không có trục và không có tâm","en":"Neither line nor point symmetry","loi":{"vi":"Con thử xoay ngược tờ giấy nửa vòng (180°): thanh trên ở bên trái sẽ xoay đúng xuống thanh dưới ở bên phải.","en":"Rotate the tile 180 degrees: the top-left bar lands exactly on the bottom-right bar."}}],
          {"vi":"Quay hoa văn nửa vòng quanh tâm thì từng ô tô màu chồng khít chính nó nên có tâm đối xứng; gấp theo mọi đường đều lệch nên không có trục đối xứng.","en":"A half-turn around the centre maps every shaded square onto another, giving point symmetry, while no fold aligns both halves."},
          {"loai":"luoi","dong":["###.",".#..","..#.",".###"],"alt":{"vi":"Lưới vuông 4 hàng 4 cột tô màu: hàng 1 ba ô trái, hàng 2 ô thứ hai, hàng 3 ô thứ ba, hàng 4 ba ô phải.","en":"A 4-by-4 grid shaded: row 1 left 3, row 2 col 2, row 3 col 3, row 4 right 3."}}),
        q("m6-sy-center-tt2", "m6-symmetry", 2,
          {"vi":"Cửa hàng làm bốn biển chữ in hoa nét đều là H, A, M và U. Nếu quay ngược đầu (nửa vòng) tấm biển, chữ cái nào vẫn nhìn y như cũ?","en":"A shop makes four uppercase letter signs in even strokes: H, A, M, and U. If turned upside down (half-turn), which letter looks identical?"},
          {"vi":"Chữ H","en":"Letter H"},
          [{"vi":"Chữ A","en":"Letter A","loi":{"vi":"Chữ A có trục đối xứng đứng, nhưng khi quay nửa vòng thì đỉnh nhọn chúc xuống dưới. Con phân biệt gấp hình và quay nửa vòng.","en":"Letter A has a vertical axis, yet turning it upside down points the top downward. Separate folding from turning."}},
            {"vi":"Chữ M","en":"Letter M","loi":{"vi":"Quay nửa vòng thì chữ M biến thành hình giống chữ W chứ không giữ nguyên. Con tìm chữ có tâm đối xứng.","en":"A half-turn turns M into a W shape rather than matching itself. Look for the letter with point symmetry."}},
            {"vi":"Chữ U","en":"Letter U","loi":{"vi":"Chữ U chỉ có trục đối xứng đứng; quay nửa vòng thì phần hở sẽ quay xuống dưới. Con kiểm tra lại từng chữ khi quay 180°.","en":"Letter U only has a vertical axis; turning it upside down flips the opening to the bottom. Check each letter under a half-turn."}}],
          {"vi":"Chỉ chữ H có tâm đối xứng ở chính giữa thanh ngang nên quay nửa vòng vẫn y như cũ; các chữ A, M, U chỉ có trục đối xứng đứng.","en":"Only letter H has point symmetry at the centre of its crossbar, so it looks unchanged after a half-turn; A, M, and U only have vertical axes."}),
        q("m6-sy-apply-tt1", "m6-symmetry", 2,
          {"vi":"Lan gấp đôi tờ giấy, vẽ nửa cánh diều sát nếp gấp sao cho đỉnh ngoài cách nếp gấp 6 cm và chiều dài dọc nếp gấp là 15 cm, rồi cắt mở ra. Chiều rộng toàn bộ cánh diều là bao nhiêu?","en":"Lan folds paper in half, draws half a kite along the crease 6 cm wide from the fold and 15 cm long along the fold, then cuts and opens it. How wide is the full kite?"},
          {"vi":"12 cm","en":"12 cm"},
          [{"vi":"6 cm","en":"6 cm","loi":{"vi":"6 cm mới là khoảng cách từ nếp gấp tới một bên cánh diều. Khi mở tờ giấy ra, nửa đối xứng bên kia rộng thêm bao nhiêu?","en":"6 cm is only from the crease to one side. When unfolded, how much width does the symmetric half add?"}},
            {"vi":"30 cm","en":"30 cm","loi":{"vi":"Nếp gấp nằm dọc theo chiều dài 15 cm nên mở ra chiều dài vẫn là 15 cm, không nhân đôi. Con kiểm tra xem đề hỏi chiều nào.","en":"The fold lies along the 15 cm length, so opening does not double it. Check which dimension the question asks for."}},
            {"vi":"21 cm","en":"21 cm","loi":{"vi":"Chiều dài dọc nếp gấp 15 cm là dữ kiện thừa khi tìm chiều rộng cánh diều. Con chỉ xét khoảng cách đối xứng qua nếp gấp.","en":"The 15 cm length along the crease is extra data for finding width. Only consider the symmetric distance across the fold."}}],
          {"vi":"Chiều dài 15 cm dọc nếp gấp là dữ kiện thừa. Nếp gấp là trục đối xứng nên hai đỉnh ngoài cùng cách nhau 6 · 2 = 12 cm.","en":"The 15 cm fold length is extra. Since the crease is an axis of symmetry, the full width is 6 · 2 = 12 cm."}),
        q("m6-sy-apply-tt2", "m6-symmetry", 0,
          {"vi":"Một tấm gương phẳng đặt đứng sát cạnh một nửa bức tranh hoa văn để tạo ra hình hoàn chỉnh. Muốn biết hình hoàn chỉnh có tất cả bao nhiêu trục đối xứng, ta còn thiếu thông tin gì?","en":"A flat mirror stands beside half a pattern drawing to form a complete picture. What else is needed to know the total number of lines of symmetry of the full picture?"},
          {"vi":"Hình dạng cụ thể của nửa bức tranh đó","en":"The exact shape of that half-picture"},
          [{"vi":"Không thiếu gì vì hình luôn có đúng 1 trục","en":"Nothing is missing; it always has 1 axis","loi":{"vi":"Ảnh qua gương chắc chắn tạo ra ít nhất 1 trục ngay mép gương, nhưng nửa hình chữ nhật hay nửa hình tròn mở ra lại có nhiều trục hơn.","en":"The mirror guarantees at least 1 line along the edge, yet a half-rectangle or half-circle forms a shape with more axes."}},
            {"vi":"Chiều cao khung gỗ bao quanh tấm gương","en":"The height of the wooden mirror frame","loi":{"vi":"Kích thước khung gương không quyết định số trục đối xứng của hoa văn. Con nghĩ xem hình mở ra có thể là hình gì.","en":"Frame height does not determine the pattern's symmetry lines. Think about what full shapes could be formed."}},
            {"vi":"Độ dày của mặt kính tấm gương phẳng","en":"The thickness of the flat mirror glass","loi":{"vi":"Độ dày mặt kính không liên quan đến tính đối xứng của hình. Phải biết hình dạng nửa bức tranh mới đếm được các trục khác.","en":"Glass thickness does not affect symmetry. You must know the half-picture's shape to count any extra axes."}}],
          {"vi":"Đường đặt gương luôn là một trục đối xứng, nhưng hình hoàn chỉnh có thể có 1 trục (như hình trái tim), 2 trục (hình chữ nhật) hay vô số trục (hình tròn) tuỳ hình dạng nửa bức tranh.","en":"The mirror edge is always one axis, but the full shape could have 1, 2, 4, or infinitely many axes depending on the half-picture's shape."}),
        q("m6-li-objects-tt1", "m6-lines", 3,
          {"vi":"Ba trạm xe buýt M, N, P nằm dọc trên một con phố thẳng được biểu diễn như trên trục số. Phát biểu nào dưới đây là đúng?","en":"Three bus stops M, N, and P lie along a straight street as shown on the number line. Which statement is true?"},
          {"vi":"Hai tia NM và NP là hai tia đối nhau","en":"Rays NM and NP are opposite rays"},
          [{"vi":"Hai tia MN và PN là hai tia đối nhau","en":"Rays MN and PN are opposite rays","loi":{"vi":"Tia MN có gốc M còn tia PN có gốc P, không chung gốc. Hai tia đối nhau phải có cùng một gốc.","en":"Ray MN starts at M while ray PN starts at P. Opposite rays must share the same starting point."}},
            {"vi":"Điểm P nằm giữa hai điểm M và N","en":"Point P lies between points M and N","loi":{"vi":"Con đọc các trạm từ trái sang phải trên trục số, rồi xem trạm nào có trạm khác ở cả hai bên.","en":"Read the stops from left to right. Which one has a stop on each side?"}},
            {"vi":"Hai tia MN và MP là hai tia đối nhau","en":"Rays MN and MP are opposite rays","loi":{"vi":"Hai tia MN và MP chung gốc M nhưng cùng đi về một phía sang phải, nên chúng trùng nhau chứ không đối nhau.","en":"Rays MN and MP share origin M and point in the same direction, so they coincide rather than oppose each other."}}],
          {"vi":"Vì điểm N nằm giữa M và P trên cùng một đường thẳng nên hai tia NM và NP chung gốc N, đi về hai phía ngược nhau và là hai tia đối nhau.","en":"Since N lies between M and P on the line, rays NM and NP share origin N and extend in opposite directions."},
          {"loai":"truc","tu":0,"den":8,"chia":1,"diem":[{"vach":1,"nhan":{"vi":"M","en":"M"}},{"vach":5,"nhan":{"vi":"N","en":"N"}},{"vach":8,"nhan":{"vi":"P","en":"P"}}],"alt":{"vi":"Trục số từ 0 đến 8, mỗi vạch 1 đơn vị: điểm M ở 1, điểm N ở 5, điểm P ở 8.","en":"Number line from 0 to 8, tick 1: M at 1, N at 5, P at 8."}}),
        q("m6-li-objects-tt2", "m6-lines", 1,
          {"vi":"Ba cọc rào P, Q, R cắm thẳng hàng theo thứ tự đó. Để gọi tên hai tia đối nhau chung gốc Q, Hùng làm như hình. Hùng sai ở đâu?","en":"Three fence posts P, Q, R stand in a straight line in that order. To name two opposite rays from origin Q, Hung wrote the steps shown. Where did Hung go wrong?"},
          {"vi":"Viết tên tia PQ có gốc là P thay vì gốc Q","en":"Named ray PQ with origin P instead of origin Q"},
          [{"vi":"Viết tên tia QR có gốc là Q là chưa đúng","en":"Naming ray QR with origin Q is incorrect","loi":{"vi":"Tia QR có gốc Q và đi về phía R. Con vẽ ba cọc rồi tô từng tia Hùng đã gọi tên.","en":"Ray QR starts at Q and goes toward R. Draw the three posts and trace each ray Hung named."}},
            {"vi":"Ba cọc P, Q, R thẳng hàng không tạo được tia đối nhau","en":"Three collinear posts cannot form opposite rays","loi":{"vi":"Con vẽ ba cọc rồi đặt bút ở Q: từ đó đi được về mấy phía trên đường thẳng?","en":"Draw the three posts and put your pencil on Q. How many ways can you go along the line?"}},
            {"vi":"Phải đổi gốc chung thành cọc P thay vì cọc Q","en":"Must change the shared origin to post P instead of Q","loi":{"vi":"Từ P, cả Q và R đều ở cùng một phía. Con vẽ ba cọc rồi tô từng tia Hùng đã gọi tên.","en":"From P, both Q and R are on the same side. Draw the posts and trace each ray Hung named."}}],
          {"vi":"Tên tia phải viết gốc trước. Tia PQ có gốc P, không chung gốc với tia QR; phải sửa thành tia QP để cùng gốc Q với tia QR.","en":"A ray's origin comes first in its name. Ray PQ starts at P, not Q; it must be ray QP to pair with ray QR."},
          {"loai":"day","o":[{"vi":"Chọn gốc chung Q","en":"Pick shared origin Q"},{"vi":"Viết tia PQ và QR","en":"Write rays PQ and QR"},{"vi":"Kết luận hai tia đối","en":"Conclude opposite rays"}],"alt":{"vi":"Ba bước làm của Hùng: Chọn gốc chung Q → Viết tia PQ và QR → Kết luận hai tia đối.","en":"Hung's three steps: Pick shared origin Q → Write rays PQ and QR → Conclude opposite rays."}}),
        q("m6-li-segments-tt1", "m6-lines", 1,
          {"vi":"Thanh gỗ đặt dọc theo chiếc thước như hình. Người thợ muốn đánh dấu trung điểm của thanh gỗ thì phải chấm vào vạch số mấy trên thước?","en":"A wooden strip lies along the ruler as shown. To mark the strip's midpoint, which centimetre mark on the ruler should the carpenter use?"},
          {"vi":"Vạch 6 cm","en":"6 cm mark"},
          [{"vi":"Vạch 4 cm","en":"4 cm mark","loi":{"vi":"4 cm là nửa chiều dài thanh gỗ, nhưng đầu thanh ở vạch 2 cm chứ không phải 0. Con đếm từ vạch đầu thanh gỗ.","en":"4 cm is half the strip's length, yet the strip starts at 2 cm rather than 0. Count forward from the starting mark."}},
            {"vi":"Vạch 5 cm","en":"5 cm mark","loi":{"vi":"Cách này lấy nửa vạch cuối 10 cm mà quên thanh gỗ bắt đầu ở 2 cm. Con kiểm tra hai nửa quanh vạch 5 cm.","en":"This halved the 10 cm end mark while ignoring the 2 cm start. Check the lengths on both sides of 5 cm."}},
            {"vi":"Vạch 8 cm","en":"8 cm mark","loi":{"vi":"8 cm là toàn bộ chiều dài thanh gỗ, không phải vị trí trung điểm. Trung điểm phải cách đều hai đầu 2 cm và 10 cm.","en":"8 cm is the full length of the strip, not its midpoint. The midpoint must be equidistant from 2 cm and 10 cm."}}],
          {"vi":"Thanh gỗ đặt từ vạch 2 cm đến 10 cm nên dài 10 − 2 = 8 cm. Một nửa dài 8 : 2 = 4 cm, nên trung điểm nằm ở vạch 2 + 4 = 6 cm.","en":"The strip runs from 2 cm to 10 cm (length 8 cm). Half is 4 cm, placing the midpoint at 2 + 4 = 6 cm."},
          {"loai":"thuoc","dai":12,"tu":2,"den":10,"nhan":{"vi":"Thanh gỗ","en":"Wood strip"},"alt":{"vi":"Thước dài 12 cm, thanh gỗ nằm từ vạch 2 cm đến vạch 10 cm.","en":"A 12 cm ruler with a wooden strip placed from the 2 cm mark to the 10 cm mark."}}),
        q("m6-li-segments-tt2", "m6-lines", 3,
          {"vi":"Trên con đường thẳng đánh số theo trục số (đơn vị km), nhà sách C ở vạch −3 và công viên D ở vạch 5. Trạm dừng xe ở trung điểm đoạn CD nằm tại vạch số mấy?","en":"Along a straight road marked as a number line (km), bookstore C is at −3 and park D is at 5. At which mark is the bus stop at the midpoint of segment CD?"},
          {"vi":"Vạch 1","en":"Mark 1"},
          [{"vi":"Vạch 4","en":"Mark 4","loi":{"vi":"4 km là nửa độ dài đoạn CD, chưa phải vị trí trên trục số. Con đếm 4 đơn vị từ vạch −3 sang phải.","en":"4 km is half the length of CD (8 km), not the mark itself. Count 4 units right from −3."}},
            {"vi":"Vạch 0","en":"Mark 0","loi":{"vi":"Vạch 0 cách C là 3 km nhưng cách D tới 5 km nên chưa cách đều hai đầu. Con tìm vạch cách đều cả C và D.","en":"Mark 0 is 3 km from C but 5 km from D, so it is not equidistant. Find the mark equally far from both."}},
            {"vi":"Vạch 2","en":"Mark 2","loi":{"vi":"Vạch 2 cách C là 5 km nhưng cách D chỉ 3 km, chưa bằng nhau. Con kiểm tra khoảng cách tới hai đầu.","en":"Mark 2 is 5 km from C and 3 km from D, which are unequal. Recheck the distance to both endpoints."}}],
          {"vi":"Đoạn CD dài 5 − (−3) = 8 km nên mỗi nửa dài 4 km. Từ điểm C (−3) đi sang phải 4 km đến vạch (−3) + 4 = 1.","en":"Segment CD is 5 − (−3) = 8 km long, so each half is 4 km. Moving 4 km right from −3 reaches mark 1."},
          {"loai":"truc","tu":-5,"den":7,"chia":1,"diem":[{"vach":2,"nhan":{"vi":"C","en":"C"}},{"vach":10,"nhan":{"vi":"D","en":"D"}}],"alt":{"vi":"Trục số từ −5 đến 7, mỗi vạch 1 đơn vị: điểm C ở −3 và điểm D ở 5.","en":"Number line from −5 to 7, tick 1: point C at −3 and point D at 5."}}),
        q("m6-an-kinds-tt1", "m6-angles", 0,
          {"vi":"Đồng hồ treo tường chỉ đúng 4 giờ chiều như hình. Góc tạo bởi kim giờ và kim phút lúc này bằng bao nhiêu độ và là góc gì?","en":"The wall clock shows 4:00 PM as pictured. What is the measure and type of the angle between the hour and minute hands?"},
          {"vi":"120°, góc tù","en":"120°, obtuse angle"},
          [{"vi":"90°, góc vuông","en":"90°, right angle","loi":{"vi":"90° ứng với 3 khoảng số (lúc 3 giờ). Lúc 4 giờ hai kim mở rộng hơn góc vuông, con đếm lại số khoảng giữa kim giờ và kim phút.","en":"90° is 3 hour spaces (3:00). At 4:00 the hands open wider than a right angle; recount the spaces between them."}},
            {"vi":"60°, góc nhọn","en":"60°, acute angle","loi":{"vi":"60° chỉ ứng với 2 khoảng số (lúc 2 giờ). Mỗi khoảng số trên mặt đồng hồ là 30°; con xem lúc 4 giờ có mấy khoảng.","en":"60° is only 2 hour spaces (2:00). Each hour space is 30°; count how many spaces lie between 12 and 4."}},
            {"vi":"150°, góc tù","en":"150°, obtuse angle","loi":{"vi":"150° là góc của hai kim lúc 5 giờ. Con đếm lại số khoảng từ số 12 tới kim giờ, mỗi khoảng 30°.","en":"150° is the angle at 5:00. Recount the spaces from 12 to the hour hand, 30° each."}}],
          {"vi":"Mỗi khoảng giữa hai số liền nhau trên đồng hồ ứng với 30°. Lúc 4 giờ có 4 khoảng nên góc bằng 4 · 30° = 120°, lớn hơn 90° và nhỏ hơn 180° nên là góc tù.","en":"Each hour space is 30°. At 4:00 there are 4 spaces, so 4 · 30° = 120°, which is between 90° and 180° (obtuse)."},
          {"loai":"dong-ho","mat":[{"gio":4,"phut":0,"nhan":{"vi":"4 giờ chiều","en":"4:00 PM"}}],"alt":{"vi":"Mặt đồng hồ kim chỉ đúng 4 giờ chiều, kim phút ở số 12 và kim giờ ở số 4.","en":"Analogue clock showing 4:00 PM, minute hand at 12 and hour hand at 4."}}),
        q("m6-an-kinds-tt2", "m6-angles", 2,
          {"vi":"So sánh góc mở của ghế dựa người lớn (khung dài hơn) và ghế trẻ em khi cả hai đều ngả đúng 110°, An làm như hình. An sai ở đâu?","en":"Comparing the opening angle of an adult lounge chair (longer frame) and a kid's chair both tilted to 110°, An reasoned as shown. Where did An go wrong?"},
          {"vi":"Cho rằng cạnh góc dài hơn thì góc lớn hơn","en":"Thought longer angle sides make the angle larger"},
          [{"vi":"Cho rằng ghế người lớn có khung dài hơn là sai","en":"Saying the adult chair has a longer frame is wrong","loi":{"vi":"Khung ghế người lớn đúng là dài hơn, nhưng độ dài hai cạnh có làm thay đổi số đo của góc mở không?","en":"The adult chair frame is indeed longer, yet does side length change the angle's degree measure?"}},
            {"vi":"Góc 110° là góc nhọn nên không so sánh được","en":"A 110° angle is acute and cannot be compared","loi":{"vi":"110° lớn hơn 90° nên là góc tù, và mọi góc có số đo đều so sánh được. Con xem lại góc phụ thuộc vào yếu tố nào.","en":"110° is obtuse (over 90°), and any angles with measures can be compared. Recall what determines angle size."}},
            {"vi":"Ghế trẻ em có góc mở lớn hơn vì khung gọn hơn","en":"The kid's chair has a larger angle since it is smaller","loi":{"vi":"Cạnh ngắn hơn hay dài hơn đều không đổi số đo góc. Hai góc cùng bằng 110° thì quan hệ giữa chúng là gì?","en":"Shorter or longer sides never change angle measure. How do two 110° angles compare?"}}],
          {"vi":"Số đo góc chỉ phụ thuộc độ mở giữa hai cạnh, không phụ thuộc cạnh dài hay ngắn. Cả hai ghế đều mở 110° nên hai góc bằng nhau.","en":"Angle size depends only on how wide the two rays open, not their lengths. Both 110° angles are equal."},
          {"loai":"day","o":[{"vi":"Ghế lớn khung dài hơn","en":"Adult chair has longer frame"},{"vi":"Hai cạnh góc dài hơn","en":"Both angle sides are longer"},{"vi":"Kết luận góc lớn hơn","en":"Conclude angle is larger"}],"alt":{"vi":"Ba bước suy luận của An: Ghế lớn khung dài hơn → Hai cạnh góc dài hơn → Kết luận góc lớn hơn.","en":"An's three steps: Adult chair has longer frame → Both angle sides are longer → Conclude angle is larger."}}),
        q("m6-an-measure-tt1", "m6-angles", 2,
          {"vi":"Hai mặt đồng hồ chỉ đúng 2 giờ và đúng 5 giờ như hình. Góc tạo bởi hai kim lúc 5 giờ lớn hơn góc tạo bởi hai kim lúc 2 giờ bao nhiêu độ?","en":"The two clocks show 2:00 and 5:00 as pictured. By how many degrees is the angle between the hands at 5:00 larger than at 2:00?"},
          {"vi":"90°","en":"90°"},
          [{"vi":"30°","en":"30°","loi":{"vi":"30° chỉ là góc ứng với 1 khoảng giờ. Từ 2 giờ đến 5 giờ cách nhau 3 khoảng giờ; con tính lại số độ của 3 khoảng đó.","en":"30° is only 1 hour space. From 2:00 to 5:00 is 3 hour spaces; find the degrees for 3 spaces."}},
            {"vi":"60°","en":"60°","loi":{"vi":"60° là số đo góc lúc 2 giờ, chưa phải phần chênh lệch giữa hai mặt đồng hồ. Con tính thêm góc lúc 5 giờ rồi so sánh.","en":"60° is the angle at 2:00, not the difference between the two clocks. Find the 5:00 angle too and compare."}},
            {"vi":"150°","en":"150°","loi":{"vi":"150° là toàn bộ số đo góc lúc 5 giờ. Đề bài hỏi góc lúc 5 giờ lớn hơn góc lúc 2 giờ bao nhiêu độ.","en":"150° is the full angle at 5:00. The question asks how much larger it is than the angle at 2:00."}}],
          {"vi":"Mỗi khoảng giờ là 30°. Lúc 2 giờ góc là 2 · 30° = 60°; lúc 5 giờ góc là 5 · 30° = 150°. Hiệu hai góc là 150° − 60° = 90°.","en":"Each hour space is 30°. At 2:00 the angle is 60°; at 5:00 it is 150°. The difference is 150° − 60° = 90°."},
          {"loai":"dong-ho","mat":[{"gio":2,"phut":0,"nhan":{"vi":"2 giờ chiều","en":"2:00 PM"}},{"gio":5,"phut":0,"nhan":{"vi":"5 giờ chiều","en":"5:00 PM"}}],"alt":{"vi":"Hai mặt đồng hồ kim: mặt trái chỉ 2 giờ chiều, mặt phải chỉ 5 giờ chiều.","en":"Two analogue clocks: left shows 2:00 PM, right shows 5:00 PM."}}),
        q("m6-an-measure-tt2", "m6-angles", 0,
          {"vi":"Cánh cửa mở tạo với khung cửa góc xOy. Thanh chặn nằm theo tia Oz ở giữa góc sao cho góc xOz bằng 35°. Muốn tính góc zOy, ta còn thiếu dữ kiện nào?","en":"An open door forms angle xOy with its frame. A doorstop lies along ray Oz inside the angle with angle xOz equal to 35°. What else is needed to find angle zOy?"},
          {"vi":"Số đo của cả góc xOy khi cửa mở","en":"The measure of the full angle xOy"},
          [{"vi":"Không thiếu gì vì góc zOy luôn bằng 55°","en":"Nothing is missing; angle zOy is always 55°","loi":{"vi":"Góc zOy chỉ bằng 55° nếu cánh cửa mở đúng góc vuông 90°. Đề bài chưa nói cửa đang mở bao nhiêu độ.","en":"Angle zOy equals 55° only if the door is open to 90°. The prompt never states the full opening angle."}},
            {"vi":"Chiều rộng của cánh cửa tính bằng xăng-ti-mét","en":"The width of the door in centimetres","loi":{"vi":"Chiều rộng cánh cửa là độ dài cạnh, không giúp xác định số đo góc. Cần biết số đo của góc lớn chứa hai góc nhỏ.","en":"Door width is a side length and does not determine angle measure. You need the measure of the full angle."}},
            {"vi":"Chiều dài thanh chặn cửa nằm dọc tia Oz","en":"The length of the doorstop along ray Oz","loi":{"vi":"Độ dài tia Oz không ảnh hưởng đến số đo góc zOy. Muốn biết phần góc còn lại thì cần biết góc tổng xOy.","en":"The length of ray Oz does not affect angle zOy. To find the remaining angle, you need the total angle xOy."}}],
          {"vi":"Tia Oz nằm trong góc xOy nên góc xOz + góc zOy = góc xOy. Biết góc xOz = 35° nhưng chưa biết góc xOy nên chưa tính được góc zOy.","en":"Since Oz lies inside angle xOy, angle xOz + angle zOy = angle xOy. Without knowing angle xOy, angle zOy cannot be found."})
      ]
    },
    {
      id: "toan6-ud-du-lieu", title: {"vi":"Toán 6 · Dữ liệu và xác suất trong đời thực","en":"Maths 6 · Data and chance in real life"}, goal: GOAL,
      levels: [
        lv("m6-da-collect", "Thu thập và kiểm tra dữ liệu", "Collecting and checking data"),
        lv("m6-da-charts", "Đọc biểu đồ tranh, cột và cột kép", "Reading pictographs and bar charts"),
        lv("m6-ch-outcomes", "Kết quả có thể và sự kiện", "Possible outcomes and events"),
        lv("m6-ch-experimental", "Tính xác suất thực nghiệm", "Finding experimental probability")
      ],
      questions: [
        q("m6-da-collect-tt1", "m6-data", 3,
          {"vi":"Lớp 6C có 36 học sinh, mỗi bạn chọn đúng một môn thể thao vào bảng thống kê (giả sử). Điểm nào trong bảng là không hợp lí?","en":"Class 6C has 36 students, each picking exactly one sport in the table (assumed). What is unreasonable in this table?"},
          {"vi":"Số học sinh chọn bơi lội ghi là −2","en":"The student count for swimming is −2"},
          [{"vi":"Số bạn chọn bóng đá và bóng rổ bằng nhau","en":"Football and basketball have equal counts","loi":{"vi":"Hai môn thể thao hoàn toàn có thể có cùng số bạn yêu thích. Con kiểm tra từng con số xem số nào không thể là số người.","en":"Two sports can easily have the same number of fans. Check each number to see which cannot count people."}},
            {"vi":"Tổng các số trong bảng không khớp với 36 bạn","en":"The table entries do not add up to 36","loi":{"vi":"Tổng bốn ô vẫn ra 36, nhưng có một số ở cột số bạn không thể xảy ra thực tế. Con đọc lại từng dòng.","en":"14 + 10 + (−2) + 14 still sums to 36, yet one count is impossible in real life. Check each row."}},
            {"vi":"Bảng có tới bốn môn thể thao khác nhau","en":"The table lists four different sports","loi":{"vi":"Bảng thống kê có thể ghi bao nhiêu môn tuỳ cuộc khảo sát. Điểm vô lí nằm ngay ở giá trị của một ô số liệu.","en":"A survey table can list any number of sports. Look at the numerical values in the table instead."}}],
          {"vi":"Số học sinh chọn một môn thể thao phải là số tự nhiên (từ 0 trở lên), không thể là số âm −2. Do đó ô bơi lội bị ghi nhầm.","en":"A count of students must be a whole number (0 or more) and cannot be negative −2, so the swimming entry is invalid."},
          {"loai":"bang","cot":[{"vi":"Môn thể thao","en":"Sport"},{"vi":"Số bạn","en":"Students"}],"hang":[[{"vi":"Bóng đá","en":"Football"},"14"],[{"vi":"Cầu lông","en":"Badminton"},"10"],[{"vi":"Bơi lội","en":"Swimming"},"−2"],[{"vi":"Bóng rổ","en":"Basketball"},"14"]],"alt":{"vi":"Bảng số bạn chọn môn thể thao: Bóng đá 14, Cầu lông 10, Bơi lội −2, Bóng rổ 14.","en":"Sport survey table: Football 14, Badminton 10, Swimming −2, Basketball 14."}}),
        q("m6-da-collect-tt2", "m6-data", 1,
          {"vi":"Câu lạc bộ Khoa học muốn lập bảng lượng mưa từng tháng năm ngoái của thành phố nơi trường đóng. Cách thu thập dữ liệu nào đáng tin cậy nhất?","en":"The Science Club wants a table of last year's monthly rainfall in their city. Which data collection method is most reliable?"},
          {"vi":"Tra cứu số liệu của cơ quan khí tượng địa phương","en":"Look up records from the local weather bureau"},
          [{"vi":"Phát phiếu hỏi các bạn trong lớp nhớ lại rồi đoán","en":"Survey classmates to guess from memory","loi":{"vi":"Lượng mưa đo bằng mi-li-mét là số liệu khoa học, không thể dựa vào trí nhớ hay đoán mò. Nên tìm nguồn đo đạc chính thức.","en":"Rainfall in millimetres is a measured quantity, not something to guess. Use an official measurement source."}},
            {"vi":"Quan sát trời mưa một ngày rồi nhân lên cả năm","en":"Measure rain on one day and multiply for the year","loi":{"vi":"Mỗi tháng có lượng mưa khác hẳn nhau (mùa mưa và mùa khô), nên đo một ngày không đại diện cho từng tháng năm ngoái.","en":"Rainfall varies greatly between dry and rainy months, so one day cannot represent every month last year."}},
            {"vi":"Lấy bảng lượng mưa của một thành phố ở miền khác","en":"Use the rainfall table of a city in another region","loi":{"vi":"Mỗi vùng có mùa mưa khác nhau. Con xem câu lạc bộ cần số liệu của nơi nào.","en":"Different regions have different rainy seasons. Check which place the club needs data for."}}],
          {"vi":"Lượng mưa các tháng năm ngoái là dữ liệu đã được đo đạc và lưu trữ, nên cách đáng tin nhất là tra cứu số liệu chính thức của cơ quan khí tượng.","en":"Last year's monthly rainfall is already measured and archived, so looking up official weather bureau records is the most reliable method."}),
        q("m6-da-charts-tt1", "m6-data", 1,
          {"vi":"Biểu đồ tranh ghi số hộp sữa bốn tổ quyên góp (giả sử). Tổ quyên góp nhiều nhất hơn tổ quyên góp ít nhất bao nhiêu hộp sữa?","en":"The pictograph shows milk cartons donated by four teams (assumed). How many more cartons did the top team donate than the lowest team?"},
          {"vi":"12 hộp","en":"12 cartons"},
          [{"vi":"1,5 hộp","en":"1.5 cartons","loi":{"vi":"1,5 mới là số hình chênh lệch giữa hai hàng, chưa đổi theo chú thích mỗi hình ứng với 8 hộp sữa.","en":"1.5 is only the difference in symbols, not yet converted using the key of 8 cartons per symbol."}},
            {"vi":"16 hộp","en":"16 cartons","loi":{"vi":"Tổ 3 có 2,5 hình (tức 20 hộp), không phải 2 hình (16 hộp). Con nhớ tính thêm nửa hình ứng với 4 hộp sữa.","en":"Team 3 has 2.5 symbols (20 cartons), not 2 symbols (16 cartons). Remember each half symbol equals 4 cartons."}},
            {"vi":"8 hộp","en":"8 cartons","loi":{"vi":"8 hộp là chênh lệch giữa Tổ 2 và Tổ 4, nhưng Tổ 4 chưa phải tổ ít nhất. Con kiểm tra cả bốn tổ.","en":"8 cartons is the gap between Team 2 and Team 4, yet Team 4 is not the lowest. Check all four teams."}}],
          {"vi":"Mỗi hình là 8 hộp, nửa hình là 4 hộp. Nhiều nhất là Tổ 2: 4 · 8 = 32 hộp; ít nhất là Tổ 3: 2,5 · 8 = 20 hộp. Hơn nhau 32 − 20 = 12 hộp.","en":"Each symbol is 8 cartons (half is 4). Highest is Team 2 (32), lowest is Team 3 (20). Difference: 32 − 20 = 12 cartons."},
          {"loai":"tranh","moiHinh":8,"vat":{"vi":"hộp sữa","en":"milk cartons"},"hang":[{"soHinh":3.5,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"soHinh":4,"nhan":{"vi":"Tổ 2","en":"Team 2"}},{"soHinh":2.5,"nhan":{"vi":"Tổ 3","en":"Team 3"}},{"soHinh":3,"nhan":{"vi":"Tổ 4","en":"Team 4"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 8 hộp sữa: Tổ 1 có 3,5 hình; Tổ 2 có 4 hình; Tổ 3 có 2,5 hình; Tổ 4 có 3 hình.","en":"Pictograph, 8 milk cartons per symbol: Team 1 has 3.5, Team 2 has 4, Team 3 has 2.5, Team 4 has 3."}}),
        q("m6-da-charts-tt2", "m6-data", 3,
          {"vi":"Biểu đồ cột ghi số cây xanh trường trồng được trong bốn tháng đầu năm (giả sử). Tổng số cây trồng trong Tháng 3 và Tháng 4 nhiều hơn Tháng 1 và Tháng 2 bao nhiêu cây?","en":"The bar chart shows trees planted by a school over four months (assumed). How many more trees were planted in Months 3 and 4 combined than in Months 1 and 2 combined?"},
          {"vi":"20 cây","en":"20 trees"},
          [{"vi":"40 cây","en":"40 trees","loi":{"vi":"40 cây chỉ là hiệu giữa Tháng 4 (80 cây) và Tháng 1 (40 cây). Con cần tính tổng từng cặp hai tháng trước khi so sánh.","en":"40 trees is only Month 4 minus Month 1. Find each two-month total before comparing."}},
            {"vi":"30 cây","en":"30 trees","loi":{"vi":"30 cây là chênh lệch giữa Tháng 4 và Tháng 3. Đề bài yêu cầu so tổng hai tháng cuối với tổng hai tháng đầu.","en":"30 trees is the gap between Month 4 and Month 3. Compare the last two months combined with the first two."}},
            {"vi":"240 cây","en":"240 trees","loi":{"vi":"240 cây là tổng số cây trồng của cả bốn tháng. Đề bài hỏi hai tháng cuối nhiều hơn hai tháng đầu bao nhiêu cây.","en":"240 trees is the four-month total. The question asks how many more were planted in the last two months."}}],
          {"vi":"Hai tháng đầu trồng 40 + 70 = 110 cây; hai tháng cuối trồng 50 + 80 = 130 cây. Nhiều hơn 130 − 110 = 20 cây.","en":"First two months: 40 + 70 = 110 trees; last two months: 50 + 80 = 130 trees. Difference: 130 − 110 = 20 trees."},
          {"loai":"cot","donVi":{"vi":"cây","en":"trees"},"vach":10,"cot":[{"so":40,"nhan":{"vi":"Tháng 1","en":"Month 1"}},{"so":70,"nhan":{"vi":"Tháng 2","en":"Month 2"}},{"so":50,"nhan":{"vi":"Tháng 3","en":"Month 3"}},{"so":80,"nhan":{"vi":"Tháng 4","en":"Month 4"}}],"alt":{"vi":"Biểu đồ cột số cây, mỗi vạch 10 cây: Tháng 1 là 40, Tháng 2 là 70, Tháng 3 là 50, Tháng 4 là 80.","en":"Bar chart of trees, 10 per tick: Month 1 has 40, Month 2 has 70, Month 3 has 50, Month 4 has 80."}}),
        q("m6-ch-outcomes-tt1", "m6-chance", 0,
          {"vi":"Trong hộp có năm tấm thẻ ghi số như bảng (giả sử). Nhắm mắt rút ngẫu nhiên một thẻ. Có bao nhiêu kết quả làm cho sự kiện “số trên thẻ chia hết cho 3” xảy ra?","en":"A box holds five numbered cards shown in the table (assumed). Drawing one card at random, how many outcomes make the event 'card number is divisible by 3' occur?"},
          {"vi":"4 kết quả","en":"4 outcomes"},
          [{"vi":"3 kết quả","en":"3 outcomes","loi":{"vi":"Cách đếm này còn sót một thẻ. Con chia từng số trong bảng cho 3 rồi đánh dấu.","en":"This count misses one card. Divide each number in the table by 3 and tick it."}},
            {"vi":"5 kết quả","en":"5 outcomes","loi":{"vi":"5 là tổng số kết quả có thể khi rút thẻ, nhưng thẻ số 8 không chia hết cho 3. Con loại những thẻ không thoả điều kiện.","en":"5 is the total number of cards, yet card 8 is not divisible by 3. Exclude cards that fail the condition."}},
            {"vi":"1 kết quả","en":"1 outcome","loi":{"vi":"Đề hỏi số chia hết cho 3, không phải số bằng 3. Con chia từng số trong bảng cho 3 rồi đánh dấu.","en":"The question is about numbers divisible by 3, not equal to 3. Divide each number by 3 and tick it."}}],
          {"vi":"Trong năm thẻ 3, 6, 8, 9, 12 có bốn thẻ chia hết cho 3 là 3, 6, 9 và 12 (chỉ thẻ 8 không chia hết). Vậy có 4 kết quả thuận lợi.","en":"Among 3, 6, 8, 9, and 12, four cards (3, 6, 9, 12) are divisible by 3 while 8 is not, giving 4 outcomes."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số ghi","en":"Number"}],"hang":[[{"vi":"Thẻ 1","en":"Card 1"},"3"],[{"vi":"Thẻ 2","en":"Card 2"},"6"],[{"vi":"Thẻ 3","en":"Card 3"},"8"],[{"vi":"Thẻ 4","en":"Card 4"},"9"],[{"vi":"Thẻ 5","en":"Card 5"},"12"]],"alt":{"vi":"Bảng năm tấm thẻ ghi các số: 3, 6, 8, 9, 12.","en":"Table of five cards numbered 3, 6, 8, 9, 12."}}),
        q("m6-ch-outcomes-tt2", "m6-chance", 2,
          {"vi":"Hùng tung một đồng xu cân đối 5 lần liên tiếp và cả 5 lần đều ra mặt sấp. Ở lần tung thứ 6, nhận xét nào sau đây là đúng?","en":"Hung flips a fair coin 5 times in a row and gets heads every time. For the 6th flip, which statement is true?"},
          {"vi":"Vẫn có thể ra mặt sấp hoặc mặt ngửa","en":"It can still land on heads or tails"},
          [{"vi":"Chắc chắn phải ra mặt ngửa để cân bằng lại","en":"It must land on tails to balance out","loi":{"vi":"Đồng xu không nhớ kết quả của những lần tung trước. Mỗi lần tung là một phép thử độc lập nên mặt nào cũng có thể ra.","en":"A coin does not remember past flips. Each flip is independent, so either side can still appear."}},
            {"vi":"Chắc chắn tiếp tục ra mặt sấp như 5 lần trước","en":"It will surely land on heads again","loi":{"vi":"5 lần trước ra sấp không đảm bảo lần sau cũng ra sấp. Đồng xu cân đối vẫn có đủ hai kết quả có thể.","en":"Five heads in a row do not guarantee another head. A fair coin still has two possible outcomes."}},
            {"vi":"Không thể nào ra mặt sấp thêm một lần nữa","en":"It cannot possibly land on heads again","loi":{"vi":"Ra mặt sấp ở lần thứ 6 hoàn toàn có thể xảy ra vì đồng xu vẫn có hai mặt sấp và ngửa như ban đầu.","en":"Landing on heads again is still completely possible because the coin still has both sides."}}],
          {"vi":"Đồng xu cân đối không nhớ những lần tung trước đó, nên ở lần tung thứ 6 vẫn có hai kết quả có thể là mặt sấp hoặc mặt ngửa.","en":"A fair coin has no memory of previous flips, so the 6th flip can still result in either heads or tails."}),
        q("m6-ch-experimental-tt1", "m6-chance", 2,
          {"vi":"Lan quay vòng quay nhiều lần và ghi số lần mũi tên chỉ vào từng màu như bảng (giả sử). Xác suất thực nghiệm của sự kiện “chỉ vào màu xanh” là bao nhiêu?","en":"Lan spins a colour wheel many times and records each colour in the table (assumed). What is the experimental probability of landing on blue?"},
          {"vi":"0,38","en":"0.38"},
          [{"vi":"0,19","en":"0.19","loi":{"vi":"0,19 ra khi chia 19 cho 100, nhưng tổng số lần quay trong bảng không phải 100. Con cộng đủ số lần của cả bốn màu.","en":"0.19 divides 19 by 100, yet the total spins in the table are not 100. Sum all four rows first."}},
            {"vi":"0,62","en":"0.62","loi":{"vi":"0,62 là xác suất thực nghiệm của sự kiện không ra màu xanh (31 lần trên 50 lần). Đề bài hỏi sự kiện chỉ vào màu xanh.","en":"0.62 is the experimental probability of NOT landing on blue (31 of 50). The question asks for blue."}},
            {"vi":"0,25","en":"0.25","loi":{"vi":"0,25 chỉ là 1/4 khi đoán bốn màu đều nhau, không tính từ bảng kết quả thực tế. Xác suất thực nghiệm phải dựa vào số liệu đã quay.","en":"0.25 assumes an equal 1/4 split instead of using the recorded trials. Experimental probability comes from the table."}}],
          {"vi":"Tổng số lần quay là 13 + 19 + 11 + 7 = 50 lần, trong đó màu xanh ra 19 lần. Xác suất thực nghiệm là 19 : 50 = 0,38.","en":"Total spins: 13 + 19 + 11 + 7 = 50, with blue occurring 19 times. Experimental probability: 19 : 50 = 0.38."},
          {"loai":"bang","cot":[{"vi":"Màu","en":"Colour"},{"vi":"Số lần","en":"Count"}],"hang":[[{"vi":"Đỏ","en":"Red"},"13"],[{"vi":"Xanh","en":"Blue"},"19"],[{"vi":"Vàng","en":"Yellow"},"11"],[{"vi":"Tím","en":"Purple"},"7"]],"alt":{"vi":"Bảng số lần quay: Đỏ 13, Xanh 19, Vàng 11, Tím 7.","en":"Spin results table: Red 13, Blue 19, Yellow 11, Purple 7."}}),
        q("m6-ch-experimental-tt2", "m6-chance", 0,
          {"vi":"Rút thẻ 40 lần (có trả lại) thì có 16 lần ra thẻ vàng. Tính xác suất thực nghiệm rút được thẻ vàng, Khoa làm như hình. Khoa sai ở đâu?","en":"Drawing a card 40 times (with replacement) gave 16 yellow cards. To find the experimental probability of yellow, Khoa worked as shown. Where did Khoa go wrong?"},
          {"vi":"Chia ngược số lần thử cho số lần xảy ra","en":"Divided total trials by occurrences in reverse order"},
          [{"vi":"Xác định tổng số lần thử bằng 40 là chưa đúng","en":"Identifying total trials as 40 is incorrect","loi":{"vi":"Khoa rút tất cả 40 lần nên số lần thử là 40. Con xem kết quả 2,5 có thể là một xác suất không.","en":"Khoa drew 40 times in all, so there are 40 trials. Can 2.5 be a probability?"}},
            {"vi":"Tính thương 40 : 16 bằng 2,5 là sai phép chia","en":"Computing 40 : 16 as 2.5 is a division error","loi":{"vi":"40 : 16 đúng bằng 2,5. Con nghĩ xem xác suất thực nghiệm lớn nhất có thể là bao nhiêu.","en":"40 : 16 is 2.5. What is the largest an experimental probability can be?"}},
            {"vi":"Phải cộng 40 và 16 trước rồi mới đem chia","en":"Must add 40 and 16 first before dividing","loi":{"vi":"16 lần ra thẻ vàng đã nằm trong 40 lần rút. Con xem kết quả 2,5 có thể là một xác suất không.","en":"The 16 yellow draws are already among the 40. Can 2.5 be a probability?"}}],
          {"vi":"Xác suất thực nghiệm bằng số lần xảy ra chia cho tổng số lần thử: 16 : 40 = 0,4 (luôn từ 0 đến 1), không phải 40 : 16 = 2,5.","en":"Experimental probability is occurrences divided by total trials: 16 : 40 = 0.4 (always from 0 to 1), not 40 : 16 = 2.5."},
          {"loai":"day","o":[{"vi":"Số lần thử: 40","en":"Total trials: 40"},{"vi":"Số lần vàng: 16","en":"Yellow count: 16"},{"vi":"Tính: 40 : 16 = 2,5","en":"Compute: 40 : 16 = 2.5"}],"alt":{"vi":"Ba bước làm của Khoa: Số lần thử: 40 → Số lần vàng: 16 → Tính: 40 : 16 = 2,5.","en":"Khoa's three steps: Total trials: 40 → Yellow count: 16 → Compute: 40 : 16 = 2.5."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6UngDung2Drills };
})(typeof window === 'undefined' ? globalThis : window);
