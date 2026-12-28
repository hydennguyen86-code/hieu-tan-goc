/* Bộ luyện Toán 4 tìm chỗ nhầm và đổi một dữ kiện, phần 1: 29 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan4-tim-loi.test.js.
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
    'duong': function (h) {
      var len = function (c) { var t = two(c).vi, ps = t.match(/(\d+)\/(\d+)/), v = ps ? ps[1] / ps[2] : Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan4TimLoi1Drills = [
    {
      id: "toan4-tl-phan-so-trung-binh", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: phân số và trung bình cộng","en":"Maths 4 · Spot the slip, try a change: fractions and averages"}, goal: GOAL,
      levels: [
        lv("m4-fr-def", "Phân số và phần bằng nhau", "Fractions and equal parts"),
        lv("m4-fr-rel", "Phân số và phép chia", "Fractions and division"),
        lv("m4-fr-apply", "Dùng phân số trong đời sống", "Using fractions"),
        lv("m4-av-find", "Tìm số trung bình cộng", "Finding the mean"),
        lv("m4-av-apply", "Dùng số trung bình cộng", "Using the mean")
      ],
      questions: [
        q("m4-fr-def-tt9", "m4-fractions", 1,
          {"vi":"Nhìn lưới ô vuông bằng nhau dưới đây, Đạt viết phần đã tô màu là 7/12, còn phần chưa tô là 5/7. Nhận xét nào đúng?","en":"Looking at the equal-square grid below, Dat wrote 7/12 for the shaded part and 5/7 for the unshaded part. Which comment is right?"},
          {"vi":"Sai ý 2, vì mẫu số phải là tổng 12 ô của cả lưới","en":"Wrong at point 2, because the denominator must be all 12 squares"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy kiểm tra riêng từng phân số bằng cách đếm lại cả số ô được nhắc tới và tổng số ô bằng nhau của lưới.","en":"Check each fraction separately by recounting both the named squares and the total equal squares in the grid."}},
            {"vi":"Sai ý 1, vì cả lưới có 10 ô nên là 7/10","en":"Wrong at point 1, because the grid has 10 squares so shaded is 7/10","loi":{"vi":"Cách này đếm thiếu số ô của cả hình. Con hãy đếm từng hàng xem 3 hàng, mỗi hàng 4 ô là bao nhiêu ô.","en":"This undercounts the whole grid. Count row by row: 3 rows of 4 squares make how many squares?"}},
            {"vi":"Sai ý 2, vì phần chưa tô phải viết là 5/10 của cả lưới","en":"Wrong at point 2, because the unshaded part should be 5/10 of the grid","loi":{"vi":"Số dưới gạch ngang phải chỉ tổng số ô bằng nhau của cả lưới, không phải một số tròn chục. Con đếm lại tổng số ô.","en":"The bottom number must show all equal squares in the grid, not a round ten. Recount all squares."}}],
          {"vi":"Lưới có 3 × 4 = 12 ô bằng nhau. Đã tô 7 ô nên là 7/12 (ý 1 đúng). Còn 5 ô chưa tô trong tổng 12 ô, nên là 5/12 chứ không phải 5/7.","en":"The grid has 3 × 4 = 12 equal squares. Seven shaded is 7/12 (part 1 is right). Five unshaded out of 12 is 5/12, not 5/7."},
          {"loai":"luoi","dong":["####","###.","...."],"alt":{"vi":"Lưới 3 hàng 4 cột gồm 12 ô vuông bằng nhau, có 7 ô tô màu và 5 ô để trống.","en":"A 3-by-4 grid of 12 equal squares with 7 shaded squares and 5 blank squares."}}),
        q("m4-fr-def-tt10", "m4-fractions", 3,
          {"vi":"Một thanh sô-cô-la chia thành 10 miếng bằng nhau, Châu đã ăn 4 miếng nên phần đã ăn là 4/10 thanh. Nếu Châu ăn thêm 2 miếng nữa thì phân số chỉ phần đã ăn đổi thế nào?","en":"A chocolate bar has 10 equal pieces and Chau ate 4, which is 4/10 of the bar. If Chau eats 2 more pieces, how does the eaten fraction change?"},
          {"vi":"Tử số tăng lên 6, mẫu số giữ nguyên là 10","en":"Numerator rises to 6, denominator stays 10"},
          [{"vi":"Tử số tăng lên 6, mẫu số tăng lên 12","en":"Numerator rises to 6, denominator rises to 12","loi":{"vi":"Cách này cộng thêm 2 vào cả tổng số miếng của thanh. Ăn thêm có làm thanh ban đầu nhiều miếng hơn không?","en":"This adds 2 to the whole bar's piece count too. Does eating more pieces create extra pieces on the bar?"}},
            {"vi":"Tử số tăng lên 6, mẫu số giảm còn 8","en":"Numerator rises to 6, denominator drops to 8","loi":{"vi":"Cách này lấy số miếng còn lại làm mẫu số. Mẫu số của phân số chỉ phần đã ăn phải tính trên cả thanh hay phần còn lại?","en":"This uses remaining pieces as the denominator. Should the denominator count the whole bar or only what is left?"}},
            {"vi":"Tử số giữ nguyên 4, mẫu số giảm còn 8","en":"Numerator stays 4, denominator drops to 8","loi":{"vi":"Ăn thêm 2 miếng thì số miếng đã ăn phải thay đổi chứ. Con thử vẽ 10 ô rồi tô thêm 2 ô xem số nào đổi.","en":"Eating 2 more pieces changes how many were eaten. Draw 10 boxes and shade 2 more to see which number changes."}}],
          {"vi":"Tổng số miếng bằng nhau của cả thanh vẫn là 10 nên mẫu số giữ nguyên. Số miếng đã ăn tăng từ 4 lên 4 + 2 = 6 nên phân số thành 6/10.","en":"The total equal pieces remain 10, so the denominator stays the same. Eaten pieces rise from 4 to 4 + 2 = 6, giving 6/10."}),
        q("m4-fr-rel-tt9", "m4-fractions", 0,
          {"vi":"Huy chia đều 5 cái bánh mì như nhau cho 8 bạn theo sơ đồ dưới đây. Bài làm này đúng hay sai ở đâu?","en":"Huy shared 5 equal loaves of bread equally among 8 friends as shown below. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì phải viết phép chia 8 : 5","en":"Wrong at step 1, because it should be 8 : 5","loi":{"vi":"Cách này lấy số bạn chia cho số bánh. Khi chia bánh cho các bạn, số nào là số bị chia?","en":"This divides friends by loaves. When sharing loaves among friends, which number is the dividend?"}},
            {"vi":"Sai bước 2, vì số bị chia 5 phải đặt ở mẫu số","en":"Wrong at step 2, because dividend 5 must be the denominator","loi":{"vi":"Cách này đảo ngược vị trí tử số và mẫu số. Con thử với phép chia 1 : 2 xem số 1 nằm trên hay nằm dưới.","en":"This swaps numerator and denominator. Test with 1 : 2 to see whether 1 goes on top or bottom."}},
            {"vi":"Sai bước 4, vì 5 ít hơn 8 nên không viết được phân số","en":"Wrong at step 4, because 5 is less than 8 so no fraction works","loi":{"vi":"Khi số bánh ít hơn số bạn, mỗi bạn nhận được ít hơn 1 cái bánh. Con thử cắt mỗi cái bánh thành 8 phần xem.","en":"When there are fewer loaves than friends, each gets less than 1 loaf. Try cutting each loaf into 8 equal parts."}}],
          {"vi":"Thương của phép chia 5 : 8 viết thành phân số có tử số là số bị chia (5) và mẫu số là số chia (8), tức 5/8 cái bánh. Cả bốn bước đều đúng.","en":"The quotient of 5 : 8 is written as a fraction with dividend 5 on top and divisor 8 on the bottom, giving 5/8 loaf. All four steps are right."},
          {"loai":"day","o":[{"vi":"Viết phép chia 5 : 8","en":"Write division 5 : 8"},{"vi":"Số bị chia 5 là tử số","en":"Dividend 5 is numerator"},{"vi":"Số chia 8 là mẫu số","en":"Divisor 8 is denominator"},{"vi":"Mỗi bạn được 5/8 cái","en":"Each gets 5/8 loaf"}],"alt":{"vi":"Sơ đồ 4 bước: Viết phép chia 5 : 8; Số bị chia 5 là tử số; Số chia 8 là mẫu số; Mỗi bạn được 5/8 cái.","en":"4-step flow: Write division 5 : 8; Dividend 5 is numerator; Divisor 8 is denominator; Each gets 5/8 loaf."}}),
        q("m4-fr-rel-tt10", "m4-fractions", 2,
          {"vi":"Cô giáo chia đều 4 cái bánh như nhau cho 7 bạn thì mỗi bạn được 4/7 cái. Nếu có thêm 2 bạn nữa tới cùng chia 4 cái bánh đó, phần mỗi bạn nhận đổi thế nào?","en":"The teacher shares 4 equal cakes among 7 children, giving 4/7 cake each. If 2 more children join to share the same 4 cakes, how does each share change?"},
          {"vi":"Ít hơn trước, thành 4/9 cái bánh","en":"Less than before, becoming 4/9 cake"},
          [{"vi":"Nhiều hơn trước, thành 4/9 cái bánh","en":"More than before, becoming 4/9 cake","loi":{"vi":"Cách này thấy mẫu số tăng lên 9 nên tưởng phần bánh nhiều hơn. Càng nhiều người chia chung 4 cái bánh thì mỗi phần nhiều hay ít đi?","en":"This assumes a larger denominator means a bigger share. When more people share the same 4 cakes, does each get more or less?"}},
            {"vi":"Nhiều hơn trước, thành 6/7 cái bánh","en":"More than before, becoming 6/7 cake","loi":{"vi":"Cách này cộng thêm 2 vào số bánh thay vì số bạn. Con đọc lại xem đề tăng số bánh hay tăng số bạn.","en":"This adds 2 to the cakes instead of the children. Re-read whether cakes or children increased."}},
            {"vi":"Vẫn như cũ vì tổng số bánh vẫn là 4 cái","en":"Stays the same because there are still 4 cakes","loi":{"vi":"Số bánh giữ nguyên nhưng số người cùng chia tăng lên. Con thử vẽ 1 cái bánh chia cho 2 người rồi chia cho 4 người xem.","en":"The cakes stay the same, yet more people share them. Try drawing 1 cake shared by 2 people versus 4 people."}}],
          {"vi":"Số bạn tăng thành 7 + 2 = 9 bạn, số bánh vẫn là 4 nên mỗi bạn nhận 4 : 9 = 4/9 cái. Chia cho nhiều bạn hơn nên mỗi phần ít hơn trước.","en":"Children increase to 7 + 2 = 9 while cakes stay 4, so each gets 4 : 9 = 4/9 cake. Sharing among more people makes each share smaller."}),
        q("m4-fr-apply-tt9", "m4-fractions", 2,
          {"vi":"Hộp bánh chia thành các miếng bằng nhau như lưới, ô tô màu là miếng đã ăn. Kiên viết: “(1) Hộp có 8 miếng. (2) Còn lại 5/8 hộp. (3) Đã ăn nhiều hơn còn lại.” Con đồng ý với nhận xét nào?","en":"A box of cake is cut into equal pieces as in the grid; shaded squares are eaten. Kien wrote: “(1) The box has 8 pieces. (2) 5/8 of the box is left. (3) More was eaten than is left.” Which comment do you agree with?"},
          {"vi":"Sai ý 3, vì 3 miếng ít hơn 5 miếng còn lại","en":"Wrong at point 3, because 3 pieces is fewer than the 5 left"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy rà lại từng ý Kiên viết và đối chiếu kỹ với số ô tô màu, số ô trống trên lưới.","en":"Review each statement Kien wrote and compare it carefully with the shaded and blank squares."}},
            {"vi":"Sai ý 2, vì phần còn lại phải là 3/8 hộp","en":"Wrong at point 2, because the part left should be 3/8","loi":{"vi":"Cách này nhầm giữa phần đã ăn và phần còn lại. Con xem trong hình số ô chưa tô là mấy ô.","en":"This mixes up eaten and remaining parts. Count the unshaded squares in the grid."}},
            {"vi":"Sai ý 1, vì cả hộp chỉ có 6 miếng bằng nhau","en":"Wrong at point 1, because the box has only 6 equal pieces","loi":{"vi":"Cách này đếm thiếu ô trên lưới. Con đếm lại xem 2 hàng, mỗi hàng 4 ô là bao nhiêu ô.","en":"This undercounts the grid. Recount 2 rows of 4 squares."}}],
          {"vi":"Hộp có 8 miếng, đã ăn 3 miếng nên còn 8 − 3 = 5 miếng, tức 5/8 hộp. Vì 3 miếng ít hơn 5 miếng nên phần đã ăn ít hơn phần còn lại.","en":"The tray has 8 pieces; 3 eaten leaves 8 − 3 = 5 pieces, or 5/8. Since 3 is less than 5, less was eaten than left."},
          {"loai":"luoi","dong":["###.","...."],"alt":{"vi":"Lưới 2 hàng 4 cột gồm 8 ô vuông bằng nhau, có 3 ô tô màu và 5 ô để trống.","en":"A 2-by-4 grid of 8 equal squares with 3 shaded squares and 5 blank squares."}}),
        q("m4-fr-apply-tt10", "m4-fractions", 0,
          {"vi":"Bác thợ cắt sợi dây ruy băng thành 6 đoạn bằng nhau, dùng 2 đoạn buộc quà. Nếu ngay từ đầu cắt 6 đoạn dài ngắn khác nhau rồi vẫn lấy 2 đoạn thì sao?","en":"A tailor cuts a ribbon into 6 equal pieces and uses 2 for a gift. If instead the tailor cuts the ribbon into 6 unequal pieces and still takes 2, what happens?"},
          {"vi":"Không thể kết luận phần lấy ra là 2/6 sợi dây","en":"Cannot conclude the taken part is 2/6 of the ribbon"},
          [{"vi":"Vẫn là 2/6 sợi dây vì lấy 2 trong 6 đoạn","en":"Still 2/6 of the ribbon since 2 of 6 pieces were taken","loi":{"vi":"Cách này chỉ đếm số đoạn mà quên điều kiện quan trọng nhất của phân số. Các phần chia ra phải thế nào mới gọi là 2/6?","en":"This only counts pieces and forgets the key rule of fractions. What must be true about the 6 pieces to call 2 of them 2/6?"}},
            {"vi":"Phần lấy ra chắc chắn nhiều hơn một nửa sợi dây","en":"The taken part is definitely more than half the ribbon","loi":{"vi":"Nếu hai đoạn lấy ra đều là hai đoạn rất ngắn thì sao? Con thử vẽ một sợi dây cắt 6 đoạn không đều xem.","en":"What if the 2 pieces taken are very short? Draw a ribbon cut into 6 unequal pieces to test."}},
            {"vi":"Phần lấy ra chắc chắn bằng 1/6 sợi dây","en":"The taken part is definitely 1/6 of the ribbon","loi":{"vi":"Khi các đoạn dài ngắn khác nhau, ta không biết 2 đoạn chiếm đúng bao nhiêu phần sợi dây. Con xem đề có cho độ dài từng đoạn không.","en":"When pieces have different lengths, we cannot tell what exact fraction 2 pieces make. Check whether lengths are given."}}],
          {"vi":"Muốn biểu diễn bằng phân số 2/6, cả 6 đoạn phải dài bằng nhau. Khi các đoạn dài ngắn khác nhau, 2 đoạn lấy ra chưa chắc bằng 2/6 sợi dây.","en":"To represent 2/6, all 6 pieces must be equal in length. With unequal pieces, taking 2 does not guarantee 2/6 of the ribbon."}),
        q("m4-av-find-tt9", "m4-average", 3,
          {"vi":"Bốn ngày bán nước mía, cửa hàng bán được 18 cốc, 0 cốc (nghỉ bán), 22 cốc và 24 cốc (giả sử). Linh tính trung bình mỗi ngày theo sơ đồ. Con kiểm tra lại, thấy thế nào?","en":"Over four days a stall sold 18, 0 (closed), 22, and 24 cups (made-up data). Linh found the daily average as shown. Check it again. What do you find?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 2, vì phải bỏ ngày 0 cốc, chỉ chia 3","en":"Wrong at step 2, because the 0-cup day must be dropped, dividing by 3","loi":{"vi":"Ngày bán 0 cốc vẫn là một trong 4 ngày được tính. Khi tìm trung bình của 4 ngày, ta chia tổng cho mấy?","en":"A 0-cup day is still one of the 4 days. To find the 4-day average, what number do you divide by?"}},
            {"vi":"Sai bước 1, vì 18 + 0 + 22 + 24 bằng 54 cốc","en":"Wrong at step 1, because 18 + 0 + 22 + 24 equals 54 cups","loi":{"vi":"Con ghép 18 + 22 trước thành số tròn chục rồi cộng thêm 24 xem tổng bằng mấy.","en":"Group 18 + 22 first into a round ten, then add 24 to check the sum."}},
            {"vi":"Sai bước 3, vì 64 : 4 bằng 14 cốc","en":"Wrong at step 3, because 64 : 4 equals 14 cups","loi":{"vi":"Con nhân ngược 14 × 4 và 16 × 4 xem số nào bằng đúng 64.","en":"Multiply back 14 × 4 and 16 × 4 to see which equals 64."}}],
          {"vi":"Tổng bốn ngày là 18 + 0 + 22 + 24 = 64 cốc. Tính trung bình 4 ngày phải chia cho đủ 4 (kể cả ngày 0 cốc): 64 : 4 = 16 cốc. Cả ba bước đều đúng.","en":"The 4-day total is 64 cups. Dividing by all 4 days (including the 0-cup day) gives 64 : 4 = 16 cups. All steps are right."},
          {"loai":"day","o":[{"vi":"Tổng bốn ngày là 64 cốc","en":"Four-day sum is 64 cups"},{"vi":"Đếm đủ cả 4 ngày","en":"Count all 4 days"},{"vi":"64 : 4 = 16 cốc","en":"64 : 4 = 16 cups"}],"alt":{"vi":"Sơ đồ 3 bước: Tổng 18 + 0 + 22 + 24 = 64; Đếm đủ cả 4 ngày; Trung bình 64 : 4 = 16 cốc.","en":"3-step flow: Sum 18 + 0 + 22 + 24 = 64; Count all 4 days; Average 64 : 4 = 16 cups."}}),
        q("m4-av-find-tt10", "m4-average", 1,
          {"vi":"Biểu đồ tranh ghi số quyển sách ba bạn đọc trong tháng (mỗi hình = 2 quyển), trung bình mỗi bạn đọc 6 quyển. Nếu thêm bạn thứ tư cũng đọc đúng 6 quyển thì trung bình cộng cả bốn bạn đổi thế nào?","en":"The pictogram shows books read by three friends (1 icon = 2 books), averaging 6 books each. If a fourth friend also reads 6 books, how does the average change?"},
          {"vi":"Vẫn giữ nguyên là 6 quyển","en":"Stays the same at 6 books"},
          [{"vi":"Tăng lên thành 8 quyển","en":"Rises to 8 books","loi":{"vi":"Bạn mới đọc đúng bằng mức trung bình cũ chứ không nhiều hơn. Con thử cộng tổng mới rồi chia cho 4 xem.","en":"The new friend read exactly the old average, not more. Add the new total and divide by 4."}},
            {"vi":"Giảm xuống còn 5 quyển vì chia cho 4 bạn","en":"Drops to 5 books because you divide by 4 friends","loi":{"vi":"Số bạn tăng từ 3 lên 4 nhưng tổng số sách cũng tăng thêm 6 quyển. Con thử chia (4 + 6 + 8 + 6) cho 4.","en":"The friend count rose to 4, yet the total also grew by 6 books. Try dividing (4 + 6 + 8 + 6) by 4."}},
            {"vi":"Tăng lên thành 12 quyển","en":"Rises to 12 books","loi":{"vi":"Nếu bốn bạn đọc 4, 6, 8 và 6 quyển, trung bình có thể lớn hơn cả người đọc nhiều nhất (8 quyển) không?","en":"With 4, 6, 8, and 6 books, can the average be bigger than the highest count (8 books)?"}}],
          {"vi":"Ba bạn ban đầu đọc 4 + 6 + 8 = 18 quyển. Thêm bạn thứ tư đọc 6 quyển thành 24 quyển; 24 : 4 = 6 quyển. Thêm số bằng đúng trung bình thì trung bình không đổi.","en":"The first three read 4 + 6 + 8 = 18 books. Adding 6 gives 24 books; 24 : 4 = 6. Adding a value equal to the average leaves the average unchanged."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"quyển sách","en":"books"},"hang":[{"nhan":{"vi":"An","en":"An"},"soHinh":2},{"nhan":{"vi":"Bình","en":"Binh"},"soHinh":3},{"nhan":{"vi":"Chi","en":"Chi"},"soHinh":4}],"alt":{"vi":"Biểu đồ tranh (1 hình = 2 quyển sách): An 2 hình (4), Bình 3 hình (6), Chi 4 hình (8).","en":"Pictogram (1 icon = 2 books): An 2 icons (4), Binh 3 icons (6), Chi 4 icons (8)."}}),
        q("m4-av-apply-tt9", "m4-average", 1,
          {"vi":"Biểu đồ ghi điểm 3 vòng thi. Để trung bình 4 vòng là 20, Khôi tính vòng 4: “(1) 20 × 3 = 60. (2) 16 + 20 + 16 = 52. (3) 60 − 52 = 8.” Nhận xét nào đúng?","en":"The chart shows the scores of 3 rounds. To make the 4-round average 20, Khoi worked out round 4: “(1) 20 × 3 = 60. (2) 16 + 20 + 16 = 52. (3) 60 − 52 = 8.” Which comment is right?"},
          {"vi":"Sai bước 1, vì tổng 4 vòng phải là 20 × 4 = 80","en":"Wrong at step 1, because 4 rounds must total 20 × 4 = 80"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy thử lấy điểm 3 vòng trên biểu đồ cộng thêm kết quả của Khôi rồi chia cho 4 xem có ra trung bình 20 điểm không.","en":"Add the 3 chart scores to Khoi's result and divide by 4 to check whether the average actually reaches 20."}},
            {"vi":"Sai bước 3, vì phải lấy 60 cộng 52","en":"Wrong at step 3, because it should be 60 plus 52","loi":{"vi":"Biết tổng cả 4 vòng và tổng 3 vòng đầu, muốn tìm vòng còn lại phải cộng hay trừ?","en":"Knowing the 4-round total and the 3-round sum, do you add or subtract to find the missing round?"}},
            {"vi":"Sai bước 2, vì 16 + 20 + 16 phải bằng 42","en":"Wrong at step 2, because 16 + 20 + 16 should be 42","loi":{"vi":"Con ghép 16 với 16 trước rồi thêm 20.","en":"Add 16 and 16 first, then add 20."}}],
          {"vi":"Tổng 4 vòng phải là 20 × 4 = 80 điểm, không phải 20 × 3. Tổng 3 vòng là 16 + 20 + 16 = 52 nên vòng 4 cần 80 − 52 = 28 điểm.","en":"Four rounds must total 20 × 4 = 80 points, not 20 × 3. The 3 shown rounds sum to 52, so round 4 needs 80 − 52 = 28 points."},
          {"loai":"cot","donVi":{"vi":"điểm","en":"points"},"vach":4,"cot":[{"nhan":{"vi":"Vòng 1","en":"R1"},"so":16},{"nhan":{"vi":"Vòng 2","en":"R2"},"so":20},{"nhan":{"vi":"Vòng 3","en":"R3"},"so":16}],"alt":{"vi":"Biểu đồ cột điểm 3 vòng: Vòng 1 là 16, Vòng 2 là 20, Vòng 3 là 16.","en":"Bar chart of 3 rounds: R1 is 16, R2 is 20, R3 is 16."}}),
        q("m4-av-apply-tt10", "m4-average", 3,
          {"vi":"Ba bạn An, Bình, Chi có trung bình cộng số bút chì là 10 chiếc (tổng 30 chiếc). Nếu An mua thêm 6 chiếc bút chì mới còn Bình và Chi giữ nguyên, trung bình cộng số bút của ba bạn đổi thế nào?","en":"An, Binh, and Chi average 10 pencils each (30 in total). If An buys 6 new pencils while Binh and Chi keep the same, how does the average change?"},
          {"vi":"Tăng thêm 2 chiếc, lên thành 12 chiếc","en":"Increases by 2 pencils, to 12 pencils"},
          [{"vi":"Tăng thêm 6 chiếc, lên thành 16 chiếc","en":"Increases by 6 pencils, to 16 pencils","loi":{"vi":"6 chiếc bút mới được chia đều cho cả 3 bạn khi tính trung bình, không phải mỗi bạn đều tăng 6. Con chia 6 cho 3 xem.","en":"The 6 extra pencils are shared across all 3 friends in the average, not 6 per friend. Divide 6 by 3."}},
            {"vi":"Vẫn giữ nguyên 10 chiếc vì hai bạn kia không mua thêm","en":"Stays 10 because the other two bought none","loi":{"vi":"Tổng số bút của cả nhóm đã tăng lên 36 chiếc, vẫn chia cho 3 bạn. Trung bình cộng có giữ nguyên được không?","en":"The group total rose to 36 pencils still shared among 3 friends. Can the average stay the same?"}},
            {"vi":"Tăng thêm 3 chiếc, lên thành 13 chiếc","en":"Increases by 3 pencils, to 13 pencils","loi":{"vi":"Con thử tính tổng mới 30 + 6 rồi chia cho 3 bạn xem trung bình mới là bao nhiêu.","en":"Compute the new total 30 + 6 and divide by 3 friends to check the new average."}}],
          {"vi":"Tổng số bút tăng từ 30 lên 30 + 6 = 36 chiếc, vẫn có 3 bạn nên trung bình mới là 36 : 3 = 12 chiếc (tăng 6 : 3 = 2 chiếc).","en":"The total rises from 30 to 36 pencils for 3 friends, so the new average is 36 : 3 = 12 pencils (up by 6 : 3 = 2)."})
      ]
    },
    {
      id: "toan4-tl-so-lon-lam-tron", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: số lớn, so sánh và làm tròn","en":"Maths 4 · Spot the slip, try a change: large numbers, comparing and rounding"}, goal: GOAL,
      levels: [
        lv("m4-bn-read", "Đọc, viết số lớn", "Reading and writing large numbers"),
        lv("m4-bn-build", "Tạo số theo hàng và lớp", "Building numbers by place"),
        lv("m4-bn-apply", "Dùng số lớn trong đời sống", "Large numbers in daily life"),
        lv("m4-cr-cmp", "So sánh, sắp xếp số lớn", "Comparing and ordering"),
        lv("m4-cr-round", "Làm tròn số", "Rounding"),
        lv("m4-cr-apply", "Số làm tròn trong tin tức", "Rounded numbers in the news")
      ],
      questions: [
        q("m4-bn-read-tt9", "m4-big-numbers", 0,
          {"vi":"Hùng lập bảng ghi giá trị của chữ số 6 trong bốn số lớn. Bài làm này đúng hay sai ở đâu?","en":"Hung made a table showing the value of digit 6 in four large numbers. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 1, vì chữ số 6 ở hàng chục nghìn","en":"Wrong in row 1, because digit 6 is in the ten-thousands place"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy tự tách từng số trong bảng thành ba lớp từ phải sang trái để kiểm tra hàng của chữ số 6 ở mỗi dòng.","en":"Split each number in the table into groups of three digits from right to left to check digit 6's place in every row."}},
            {"vi":"Sai dòng 2, vì chữ số 6 chỉ có giá trị 60 000","en":"Wrong in row 2, because digit 6 is worth only 60 000","loi":{"vi":"Cách này đếm thiếu một hàng ở lớp nghìn. Con đếm xem sau chữ số 6 ở dòng 2 có mấy chữ số.","en":"This misses a place in the thousands period. Count how many digits follow digit 6 in row 2."}},
            {"vi":"Sai dòng 4, vì chữ số 6 ở hàng trăm","en":"Wrong in row 4, because digit 6 is in the hundreds place","loi":{"vi":"Cách này đọc nhầm lớp đơn vị với lớp nghìn. Con đếm từ phải sang trái: đơn vị, chục, trăm, rồi tới hàng nào?","en":"This confuses the ones and thousands periods. Count from right to left: ones, tens, hundreds, then which place?"}}],
          {"vi":"Trong số 3 165 000, chữ số 6 đứng ở hàng chục nghìn (sau nó có 4 chữ số) nên giá trị là 60 000, không phải 6 000.","en":"In 3 165 000, digit 6 is in the ten-thousands place (4 digits follow it), so its value is 60 000, not 6 000."},
          {"loai":"bang","cot":[{"vi":"Số","en":"Number"},{"vi":"Giá trị số 6","en":"Value of 6"}],"hang":[["3 165 000","6 000"],["2 640 500","600 000"],["6 120 000","6 000 000"],["4 006 800","6 000"]],"alt":{"vi":"Bảng: 3 165 000 – 6 000; 2 640 500 – 600 000; 6 120 000 – 6 000 000; 4 006 800 – 6 000.","en":"Table: 3 165 000 – 6 000; 2 640 500 – 600 000; 6 120 000 – 6 000 000; 4 006 800 – 6 000."}}),
        q("m4-bn-read-tt10", "m4-big-numbers", 2,
          {"vi":"Số 5 308 400 có chữ số 3 đứng ở hàng trăm nghìn. Nếu viết thêm một chữ số 0 vào tận cùng bên phải số đó thì giá trị của chữ số 3 đổi thế nào?","en":"In 5 308 400, digit 3 is in the hundred-thousands place. If one digit 0 is added at the far right end, how does digit 3's value change?"},
          {"vi":"Tăng gấp 10 lần, lên 3 000 000","en":"Becomes 10 times larger, reaching 3 000 000"},
          [{"vi":"Vẫn giữ nguyên là 300 000 vì chỉ thêm số 0","en":"Stays 300 000 because only a zero was added","loi":{"vi":"Cách này nghĩ thêm số 0 ở cuối không làm dịch hàng. Con thử viết số mới ra rồi tách từng nhóm 3 chữ số từ phải sang trái.","en":"This assumes adding 0 at the end does not shift places. Write the new number and group digits in threes from the right."}},
            {"vi":"Tăng thêm 10 đơn vị thành 300 010","en":"Increases by 10 to 300 010","loi":{"vi":"Cách này nhầm giữa tăng thêm 10 và gấp lên 10 lần. Con thử viết thêm 0 vào cuối số 30 xem nó thành bao nhiêu.","en":"This mixes adding 10 with multiplying by 10. Try putting a 0 at the end of 30 to see what happens."}},
            {"vi":"Giảm đi 10 lần xuống còn 30 000","en":"Becomes 10 times smaller, down to 30 000","loi":{"vi":"Thêm 0 vào bên phải đẩy mọi chữ số sang trái một hàng. Hàng bên trái lớn hơn hay bé hơn hàng bên phải?","en":"Adding 0 on the right shifts every digit one place left. Is the place to the left larger or smaller?"}}],
          {"vi":"Thêm 0 vào tận cùng bên phải cho số 53 084 000. Mọi chữ số dịch sang trái một hàng nên chữ số 3 lên hàng triệu, giá trị tăng gấp 10 lần thành 3 000 000.","en":"Adding 0 on the right gives 53 084 000. Every digit shifts one place left, so digit 3 moves to millions, becoming 10 times larger at 3 000 000."}),
        q("m4-bn-build-tt9", "m4-big-numbers", 2,
          {"vi":"Chi viết số gồm 7 triệu, 5 chục nghìn và 9 trăm theo sơ đồ dưới đây. Con đồng ý với nhận xét nào?","en":"Chi wrote the number made of 7 millions, 5 ten-thousands, and 9 hundreds as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì lớp nghìn phải viết đủ 3 chữ số là 050","en":"Wrong at step 2, because thousands need 3 digits: 050"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy kiểm tra số chữ số của mỗi lớp trong số cuối cùng xem từng lớp đã đủ ba hàng chưa.","en":"Check how many digits each period has in the final number to see whether every period has three places."}},
            {"vi":"Sai bước 1, vì 7 triệu phải viết thành 700 ở lớp triệu","en":"Wrong at step 1, because 7 millions must be written 700","loi":{"vi":"Lớp đứng đầu bên trái không cần thêm số 0 ở trước. 700 ở lớp triệu là 700 triệu hay 7 triệu?","en":"The leftmost period needs no leading zeros. Is 700 in the millions period 700 million or 7 million?"}},
            {"vi":"Sai bước 3, vì 9 trăm phải viết là 009 ở lớp đơn vị","en":"Wrong at step 3, because 9 hundreds must be written 009","loi":{"vi":"Cách này đặt chữ số 9 vào hàng đơn vị thay vì hàng trăm. Số 009 đọc là mấy đơn vị?","en":"This puts digit 9 in the ones place instead of hundreds. What number is 009?"}}],
          {"vi":"Lớp nghìn nằm ở giữa nên bắt buộc viết đủ ba chữ số: 0 trăm nghìn, 5 chục nghìn, 0 nghìn là 050. Ghép lại đúng là 7 050 900.","en":"The middle thousands period must have three digits: 050. Combining the periods gives 7 050 900."},
          {"loai":"day","o":[{"vi":"Lớp triệu ghi 7","en":"Millions period: 7"},{"vi":"Lớp nghìn ghi 50","en":"Thousands period: 50"},{"vi":"Lớp đơn vị ghi 900","en":"Ones period: 900"},{"vi":"Ghép lại được 7 50 900","en":"Combined: 7 50 900"}],"alt":{"vi":"Sơ đồ 4 bước: Lớp triệu ghi 7; Lớp nghìn ghi 50; Lớp đơn vị ghi 900; Ghép lại được 7 50 900.","en":"4-step flow: Millions period: 7; Thousands period: 50; Ones period: 900; Combined: 7 50 900."}}),
        q("m4-bn-build-tt10", "m4-big-numbers", 0,
          {"vi":"Từ thẻ 1, 0, 4, 7, 0, 2, 5, Sơn xếp số lớn nhất là 7 542 100. Nếu đổi thẻ 2 thành thẻ 8 rồi xếp lại số lớn nhất, chữ số nào lên hàng trăm nghìn?","en":"Using digit cards 1, 0, 4, 7, 0, 2, 5, Son made the largest 7-digit number 7 542 100. If card 2 is replaced by card 8 and rearranged into the largest number, which digit moves to hundred-thousands?"},
          {"vi":"Chữ số 7 chuyển sang hàng trăm nghìn","en":"Digit 7 moves to the hundred-thousands place"},
          [{"vi":"Chữ số 8 đứng ở hàng trăm nghìn","en":"Digit 8 stands in the hundred-thousands place","loi":{"vi":"Cách này quên mất chữ số lớn nhất phải đứng ở hàng cao nhất. So giữa 8 và 7, số nào đứng ở hàng triệu?","en":"This forgets the largest digit goes in the highest place. Between 8 and 7, which digit belongs in millions?"}},
            {"vi":"Chữ số 5 vẫn đứng yên ở hàng trăm nghìn","en":"Digit 5 stays in the hundred-thousands place","loi":{"vi":"Khi có thêm chữ số 8 lớn hơn cả 7, các chữ số phía sau sẽ dịch thế nào? Con thử xếp tất cả các thẻ từ lớn đến bé.","en":"With a new 8 larger than 7, how do the other digits shift? Arrange all cards from largest to smallest."}},
            {"vi":"Chữ số 4 chuyển lên hàng trăm nghìn","en":"Digit 4 moves up to the hundred-thousands place","loi":{"vi":"Con thử viết đủ 7 thẻ mới theo thứ tự từ lớn đến bé xem chữ số thứ hai từ trái sang là chữ số nào.","en":"Write all 7 new cards from largest to smallest and see which digit is second from the left."}}],
          {"vi":"Thay thẻ 2 bằng thẻ 8, bảy thẻ mới xếp từ lớn đến bé thành 8 754 100. Chữ số 8 lên hàng triệu, còn chữ số 7 dịch sang hàng trăm nghìn.","en":"Replacing 2 with 8 gives 8 754 100 from largest to smallest. Digit 8 takes millions and digit 7 shifts to hundred-thousands."}),
        q("m4-bn-apply-tt9", "m4-big-numbers", 3,
          {"vi":"Biểu đồ ghi tiền bán sách bốn ngày của một nhà sách (giả sử). Lam cộng tiền hai ngày Thứ Bảy và Chủ nhật được 14 000 000 đồng. Con kiểm tra lại, thấy thế nào?","en":"The chart shows bookshop sales over four days (made-up data). Lam added Saturday and Sunday to get 14 000 000 dong. Check it again. What do you find?"},
          {"vi":"Sai, vì 14 trăm nghìn là 1 400 000 đồng","en":"Wrong, because 14 hundred-thousands is 1 400 000 dong"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy kiểm tra lại cả phép cộng trên biểu đồ lẫn tên đơn vị ghi ở trục đứng xem đã khớp chưa.","en":"Recheck both the addition from the chart and the unit label on the vertical axis to see whether they match."}},
            {"vi":"Sai, vì hai ngày ấy chỉ được 12 trăm nghìn đồng","en":"Wrong, because those two days make only 12 hundred-thousands","loi":{"vi":"Con đọc lại chiều cao đúng của hai cột T7 và CN trên biểu đồ rồi cộng thử lại.","en":"Read the heights of the Sat and Sun bars again and add them carefully."}},
            {"vi":"Sai, vì 14 trăm nghìn là 140 000 đồng","en":"Wrong, because 14 hundred-thousands is 140 000 dong","loi":{"vi":"Cách này thiếu một chữ số 0. 10 trăm nghìn đã là bao nhiêu đồng rồi?","en":"This misses a zero. How much is 10 hundred-thousands already?"}}],
          {"vi":"T7 là 8 và CN là 6, tổng bằng 14 trăm nghìn đồng. Vì 1 trăm nghìn = 100 000 nên 14 trăm nghìn = 1 400 000 đồng, Lam dư một số 0.","en":"Sat is 8 and Sun is 6, totalling 14 hundred-thousand dong. Since 1 hundred-thousand is 100 000, the total is 1 400 000 dong, not 14 000 000."},
          {"loai":"cot","donVi":{"vi":"trăm nghìn đ","en":"100k dong"},"vach":2,"cot":[{"nhan":{"vi":"T5","en":"Thu"},"so":4},{"nhan":{"vi":"T6","en":"Fri"},"so":6},{"nhan":{"vi":"T7","en":"Sat"},"so":8},{"nhan":{"vi":"CN","en":"Sun"},"so":6}],"alt":{"vi":"Biểu đồ cột đơn vị trăm nghìn đồng: T5 là 4, T6 là 6, T7 là 8, CN là 6.","en":"Bar chart in hundred-thousand dong: Thu 4, Fri 6, Sat 8, Sun 6."}}),
        q("m4-bn-apply-tt10", "m4-big-numbers", 1,
          {"vi":"Hình vẽ hai tuyến đường giao hàng (giả sử). Nếu chặng đầu của Tuyến B dài thêm 100 000 m thì hai tuyến hơn kém nhau bao nhiêu mét?","en":"The diagram shows two delivery routes (made-up data). If the first leg of Route B becomes 100 000 m longer, how many metres apart are the two routes?"},
          {"vi":"Bằng nhau, không hơn kém mét nào","en":"Equal, with zero metres difference"},
          [{"vi":"Tuyến B dài hơn Tuyến A đúng 100 000 m","en":"Route B is 100 000 m longer than Route A","loi":{"vi":"Cách này tưởng ban đầu hai tuyến đã bằng nhau. Con thử cộng tổng độ dài ban đầu của từng tuyến trước đã.","en":"This assumes both routes started equal. First add the original total length of each route."}},
            {"vi":"Tuyến A vẫn dài hơn Tuyến B đúng 100 000 m","en":"Route A is still 100 000 m longer than Route B","loi":{"vi":"Đó là hiệu ban đầu trước khi Tuyến B dài thêm. Khi tuyến ngắn hơn được cộng thêm đúng phần kém đó thì sao?","en":"That was the original gap before Route B grew. What happens when the shorter route gains that exact gap?"}},
            {"vi":"Tuyến A dài hơn Tuyến B đúng 200 000 m","en":"Route A is 200 000 m longer than Route B","loi":{"vi":"Cách này trừ đi 100 000 m ở Tuyến B thay vì cộng thêm. Con đọc lại xem Tuyến B dài thêm hay ngắn đi.","en":"This subtracted 100 000 m from Route B instead of adding. Re-read whether Route B grew longer or shorter."}}],
          {"vi":"Ban đầu Tuyến A dài 1 100 000 m, Tuyến B dài 1 000 000 m. Tuyến B tăng 100 000 m thành 1 100 000 m, bằng đúng Tuyến A.","en":"Initially Route A is 1 100 000 m and Route B is 1 000 000 m. Adding 100 000 m makes Route B 1 100 000 m, equal to Route A."},
          {"loai":"duong","duong":[{"ten":{"vi":"Tuyến A","en":"Route A"},"chang":[{"vi":"600 000 m","en":"600 000 m"},{"vi":"500 000 m","en":"500 000 m"}]},{"ten":{"vi":"Tuyến B","en":"Route B"},"chang":[{"vi":"400 000 m","en":"400 000 m"},{"vi":"600 000 m","en":"600 000 m"}]}],"alt":{"vi":"Tuyến A gồm 600 000 m và 500 000 m. Tuyến B gồm 400 000 m và 600 000 m.","en":"Route A has 600 000 m and 500 000 m. Route B has 400 000 m and 600 000 m."}}),
        q("m4-cr-cmp-tt9", "m4-compare-round", 1,
          {"vi":"Hải xếp bốn số lượt truy cập (giả sử) theo thứ tự từ bé đến lớn như bảng. Con đồng ý với nhận xét nào?","en":"Hai ordered four website visit counts (made-up data) from smallest to largest in the table. Which comment do you agree with?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì 985 400 có chữ số 9 nên lớn nhất","en":"Wrong in row 1, because 985 400 has a 9, so it is the largest","loi":{"vi":"Khi so sánh số tự nhiên, ta phải đếm số chữ số trước hay so chữ số đầu tiên trước?","en":"When comparing whole numbers, do you count digits first or compare the leading digit first?"}},
            {"vi":"Sai dòng 2, vì 1 240 000 phải đứng sau 1 285 000","en":"Wrong in row 2, because 1 240 000 should come after 1 285 000","loi":{"vi":"Hai số đều có 7 chữ số và cùng 1 triệu 2 trăm nghìn. Con so tiếp hàng chục nghìn: 4 với 8 số nào bé hơn?","en":"Both have 7 digits starting with 1 2. Compare the ten-thousands digits 4 and 8."}},
            {"vi":"Sai dòng 4, vì 1 310 000 bé hơn 1 285 000","en":"Wrong in row 4, because 1 310 000 is less than 1 285 000","loi":{"vi":"Con so từng hàng từ trái sang phải giữa 1 310 000 và 1 285 000, bắt đầu từ hàng trăm nghìn.","en":"Compare 1 310 000 and 1 285 000 from left to right starting at hundred-thousands."}}],
          {"vi":"985 400 chỉ có 6 chữ số nên bé nhất. Ba số 7 chữ số xếp tăng dần theo hàng trăm nghìn và chục nghìn: 1 240 000, 1 285 000, 1 310 000. Cả bảng đều đúng.","en":"985 400 has only 6 digits so it is smallest. The three 7-digit numbers rise cleanly: 1 240 000, 1 285 000, 1 310 000. All rows are right."},
          {"loai":"bang","cot":[{"vi":"Thứ tự","en":"Order"},{"vi":"Số lượt","en":"Visits"}],"hang":[[{"vi":"Thứ 1","en":"1st"},"985 400"],[{"vi":"Thứ 2","en":"2nd"},"1 240 000"],[{"vi":"Thứ 3","en":"3rd"},"1 285 000"],[{"vi":"Thứ 4","en":"4th"},"1 310 000"]],"alt":{"vi":"Bảng xếp 4 số từ bé đến lớn: Thứ 1 là 985 400; Thứ 2 là 1 240 000; Thứ 3 là 1 285 000; Thứ 4 là 1 310 000.","en":"4-row ordered table: 1st 985 400; 2nd 1 240 000; 3rd 1 285 000; 4th 1 310 000."}}),
        q("m4-cr-cmp-tt10", "m4-compare-round", 3,
          {"vi":"Biểu đồ tranh ghi số cây trồng của ba xã (giả sử, 1 hình = 100 000 cây). Nếu Xã A trồng thêm 250 000 cây nữa thì thứ tự nhiều nhất đổi thế nào?","en":"The pictogram shows trees planted in three communes (made-up data, 1 icon = 100 000 trees). If Commune A plants 250 000 more trees, how does the top rank change?"},
          {"vi":"Xã A vượt lên đứng đầu với 550 000 cây","en":"Commune A takes first place with 550 000 trees"},
          [{"vi":"Xã B vẫn đứng đầu vì có 5 hình","en":"Commune B stays first with 5 icons","loi":{"vi":"Con thử cộng số cây ban đầu của Xã A với 250 000 cây mới trồng rồi so sánh với 500 000 cây của Xã B.","en":"Add Commune A's starting trees and the 250 000 new trees, then compare with Commune B's 500 000."}},
            {"vi":"Xã A bằng Xã B, cùng được 500 000 cây","en":"Commune A ties Commune B at 500 000 trees","loi":{"vi":"Xã A ban đầu có 300 000 cây; thêm 200 000 cây mới bằng 500 000. Ở đây Xã A thêm bao nhiêu cây?","en":"Commune A started with 300 000; adding 200 000 would tie 500 000. How many were actually added?"}},
            {"vi":"Xã C vượt lên đứng đầu","en":"Commune C moves into first place","loi":{"vi":"Xã C có trồng thêm cây nào không? Con so số cây của Xã C với Xã B và số mới của Xã A.","en":"Did Commune C plant any extra trees? Compare Commune C with Commune B and Commune A's new total."}}],
          {"vi":"Ban đầu Xã A có 300 000 cây, Xã B có 500 000 cây, Xã C có 400 000 cây. Sau khi trồng thêm, Xã A đạt 300 000 + 250 000 = 550 000 cây, vượt lên nhiều nhất.","en":"Initially A has 300 000, B has 500 000, C has 400 000. After adding 250 000, Commune A reaches 550 000 trees and becomes first."},
          {"loai":"tranh","moiHinh":100000,"vat":{"vi":"cây","en":"trees"},"hang":[{"nhan":{"vi":"Xã A","en":"Commune A"},"soHinh":3},{"nhan":{"vi":"Xã B","en":"Commune B"},"soHinh":5},{"nhan":{"vi":"Xã C","en":"Commune C"},"soHinh":4}],"alt":{"vi":"Biểu đồ tranh (1 hình = 100 000 cây): Xã A 3 hình (300 000), Xã B 5 hình (500 000), Xã C 4 hình (400 000).","en":"Pictogram (1 icon = 100 000 trees): Commune A 3 icons (300 000), Commune B 5 icons (500 000), Commune C 4 icons (400 000)."}}),
        q("m4-cr-round-tt9", "m4-compare-round", 0,
          {"vi":"Dũng làm tròn số 3 462 800 đến hàng trăm nghìn theo sơ đồ dưới đây. Con kiểm tra lại, thấy thế nào?","en":"Dung rounded 3 462 800 to the nearest hundred-thousand as shown below. Check it again. What do you find?"},
          {"vi":"Sai bước 4, vì quên giữ chữ số 3 ở hàng triệu","en":"Wrong at step 4, because digit 3 in millions was dropped"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con viết số ban đầu ra, gạch chân hàng cần làm tròn, rồi ghi lại từng chữ số của kết quả.","en":"Write the starting number, underline the rounding place, then write out each digit of the result."}},
            {"vi":"Sai bước 2, vì chữ số 6 phải làm tròn xuống","en":"Wrong at step 2, because digit 6 rounds down","loi":{"vi":"Khi chữ số ngay bên phải hàng làm tròn là 5, 6, 7, 8 hoặc 9 thì ta làm tròn lên hay xuống?","en":"When the digit right after the rounding place is 5, 6, 7, 8, or 9, do we round up or down?"}},
            {"vi":"Sai bước 1, vì hàng trăm nghìn là chữ số 6","en":"Wrong at step 1, because the hundred-thousands digit is 6","loi":{"vi":"Con tách 3 462 800 thành ba lớp: lớp triệu là 3, lớp nghìn là 462. Chữ số đầu tiên của lớp nghìn là hàng nào?","en":"Split 3 462 800 into periods: 3 millions, 462 thousands. Which digit is hundred-thousands?"}}],
          {"vi":"Làm tròn 3 462 800 đến hàng trăm nghìn phải giữ nguyên hàng triệu (chữ số 3), tăng 4 lên 5 và thay các hàng sau bằng 0, được 3 500 000 chứ không phải 500 000.","en":"Rounding 3 462 800 to hundred-thousands keeps the 3 million and raises 4 to 5, giving 3 500 000, not 500 000."},
          {"loai":"day","o":[{"vi":"Hàng trăm nghìn là chữ số 4","en":"Hundred-thousands digit is 4"},{"vi":"Sau 4 là 6, làm tròn lên","en":"Next is 6, round up"},{"vi":"Tăng 4 thành 5, giữ số 3","en":"Raise 4 to 5, keep 3"},{"vi":"Kết quả: 500 000","en":"Result: 500 000"}],"alt":{"vi":"Sơ đồ 4 bước: Hàng trăm nghìn là chữ số 4; Bên phải là 6 nên làm tròn lên; Tăng 4 thành 5, giữ số 3; Kết quả 500 000.","en":"4-step flow: Hundred-thousands digit is 4; Next digit is 6, round up; Raise 4 to 5, keep 3; Result 500 000."}}),
        q("m4-cr-round-tt10", "m4-compare-round", 2,
          {"vi":"Số 485 200 khi làm tròn đến hàng chục nghìn thì được 490 000. Nếu đổi chữ số hàng nghìn từ 5 xuống 4 (thành 484 200) rồi vẫn làm tròn đến hàng chục nghìn, kết quả đổi thế nào?","en":"Rounding 485 200 to the nearest ten-thousand gives 490 000. If the thousands digit drops from 5 to 4 (making 484 200), how does the rounded result change?"},
          {"vi":"Giảm đi 10 000, xuống còn 480 000","en":"Drops by 10 000, down to 480 000"},
          [{"vi":"Vẫn là 490 000 vì chỉ giảm đi 1 000","en":"Stays 490 000 because it only dropped by 1 000","loi":{"vi":"Chữ số hàng nghìn là chữ số quyết định làm tròn lên hay xuống. Khi nó đổi từ 5 xuống 4 thì quy tắc làm tròn đổi thế nào?","en":"The thousands digit decides whether to round up or down. Changing it from 5 to 4 changes the rule how?"}},
            {"vi":"Giảm đi 1 000, xuống còn 489 000","en":"Drops by 1 000, down to 489 000","loi":{"vi":"Số đã làm tròn đến hàng chục nghìn phải có bốn chữ số 0 ở cuối. 489 000 là làm tròn đến hàng nào?","en":"A number rounded to ten-thousands ends in four zeros. Which place is 489 000 rounded to?"}},
            {"vi":"Giảm xuống còn 400 000","en":"Drops down to 400 000","loi":{"vi":"400 000 là làm tròn đến hàng trăm nghìn. Đề yêu cầu làm tròn đến hàng chục nghìn, chữ số hàng chục nghìn là 8.","en":"400 000 is rounded to hundred-thousands. The prompt asks for ten-thousands, where the digit is 8."}}],
          {"vi":"Số 484 200 có chữ số hàng nghìn là 4 (bé hơn 5) nên làm tròn xuống thành 480 000, giảm đi 10 000 so với 490 000.","en":"In 484 200, the thousands digit is 4 (under 5), so it rounds down to 480 000, which is 10 000 less than 490 000."}),
        q("m4-cr-apply-tt9", "m4-compare-round", 2,
          {"vi":"Tâm viết bản tin về số dân ba xã (giả sử), làm tròn đến hàng nghìn như bảng. Nhận xét nào đúng?","en":"Tam is writing a news item on the populations of three communes (made-up data), rounded to the nearest thousand as in the table. Which comment is right?"},
          {"vi":"Sai dòng 3, vì 15 500 phải làm tròn thành 16 000","en":"Wrong in row 3, because 15 500 should round to 16 000"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Với mỗi dòng, con nhìn chữ số hàng trăm rồi tự làm tròn trước khi so với bảng.","en":"For each row, look at the hundreds digit and round it yourself before checking the table."}},
            {"vi":"Sai dòng 1, vì 12 480 phải làm tròn thành 13 000","en":"Wrong in row 1, because 12 480 should round to 13 000","loi":{"vi":"Con xem 12 480 gần 12 000 hơn hay gần 13 000 hơn.","en":"Is 12 480 nearer to 12 000 or to 13 000?"}},
            {"vi":"Sai dòng 2, vì 9 730 phải làm tròn thành 9 000","en":"Wrong in row 2, because 9 730 should round to 9 000","loi":{"vi":"Con xem 9 730 gần 9 000 hơn hay gần 10 000 hơn.","en":"Is 9 730 nearer to 9 000 or to 10 000?"}}],
          {"vi":"Làm tròn đến hàng nghìn thì nhìn chữ số hàng trăm. 12 480 có 4 nên thành 12 000; 9 730 có 7 nên thành 10 000; 15 500 có 5 nên làm tròn lên 16 000.","en":"To round to thousands, look at the hundreds digit. 12 480 has 4, so 12 000; 9 730 has 7, so 10 000; 15 500 has 5, so it rounds up to 16 000."},
          {"loai":"bang","cot":[{"vi":"Xã","en":"Commune"},{"vi":"Số dân","en":"People"},{"vi":"Làm tròn","en":"Rounded"}],"hang":[[{"vi":"Xã A","en":"A"},{"vi":"12 480","en":"12 480"},{"vi":"12 000","en":"12 000"}],[{"vi":"Xã B","en":"B"},{"vi":"9 730","en":"9 730"},{"vi":"10 000","en":"10 000"}],[{"vi":"Xã C","en":"C"},{"vi":"15 500","en":"15 500"},{"vi":"15 000","en":"15 000"}]],"alt":{"vi":"Bảng: Xã A – 12 480 – 12 000; Xã B – 9 730 – 10 000; Xã C – 15 500 – 15 000.","en":"Table: A – 12 480 – 12 000; B – 9 730 – 10 000; C – 15 500 – 15 000."}}),
        q("m4-cr-apply-tt10", "m4-compare-round", 0,
          {"vi":"Bản tin viết một buổi hòa nhạc có “khoảng 30 000 khán giả” (đã làm tròn đến hàng chục nghìn). Nếu tờ báo khác ghi chi tiết hơn bằng cách làm tròn chính số khán giả thật đó đến hàng nghìn, điều gì đổi theo?","en":"A report says a concert had 'about 30 000 people' (rounded to ten-thousands). If another paper rounds the same true count to the nearest thousand, what changes?"},
          {"vi":"Số mới có thể khác 30 000, ví dụ 28 000","en":"The new figure may differ from 30 000, such as 28 000"},
          [{"vi":"Chắc chắn vẫn viết đúng là 30 000 khán giả","en":"It must still say exactly 30 000 people","loi":{"vi":"Con thử với số thật là 26 200 người, làm tròn hai cách rồi so.","en":"Try a true count of 26 200. Round it both ways and compare."}},
            {"vi":"Số mới luôn lớn hơn 30 000 khán giả","en":"The new figure is always larger than 30 000","loi":{"vi":"Số thật có thể nằm dưới 30 000 như 26 200 người. Khi làm tròn đến hàng nghìn thì số mới lớn hơn hay bé hơn 30 000?","en":"The true count could be under 30 000, like 26 200. Rounded to thousands, is it larger or smaller than 30 000?"}},
            {"vi":"Số mới sẽ kém chính xác hơn vì làm tròn hàng nhỏ hơn","en":"The new figure is less accurate for rounding to a smaller place","loi":{"vi":"Làm tròn đến hàng nghìn chỉ lệch tối đa vài trăm, còn hàng chục nghìn lệch tới vài nghìn. Cách nào sát số thật hơn?","en":"Rounding to thousands errs by at most hundreds, versus thousands for ten-thousands. Which is closer to reality?"}}],
          {"vi":"Làm tròn đến hàng nghìn cho kết quả sát với số khán giả thật hơn hàng chục nghìn, và có thể là các số từ 25 000 đến 35 000 chứ không nhất thiết là 30 000.","en":"Rounding to thousands gives a figure closer to the true attendance than ten-thousands, and it may differ from 30 000."})
      ]
    },
    {
      id: "toan4-tl-goc-the-ki", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: góc và thế kỉ","en":"Maths 4 · Spot the slip, try a change: angles and centuries"}, goal: GOAL,
      levels: [
        lv("m4-an-kinds", "Các loại góc", "Kinds of angles"),
        lv("m4-an-meas", "Số đo góc", "Measuring angles"),
        lv("m4-an-apply", "Góc quanh ta", "Angles around us"),
        lv("m4-ct-which", "Năm thuộc thế kỉ nào", "Which century a year is in"),
        lv("m4-ct-span", "Khoảng thời gian theo thế kỉ", "Spans of centuries")
      ],
      questions: [
        q("m4-an-kinds-tt9", "m4-angles", 3,
          {"vi":"Nhung lập bảng xếp loại bốn góc theo số đo. Nhận xét nào đúng?","en":"Nhung made a table classifying four angles by their measure. Which comment is right?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì 75° gần 90° nên là góc vuông","en":"Wrong in row 1, because 75° is close to 90° so it is right","loi":{"vi":"Góc vuông có chấp nhận số đo bé hơn 90° không, hay phải bằng đúng 90°?","en":"Can a right angle be less than 90°, or must it measure exactly 90°?"}},
            {"vi":"Sai dòng 3, vì 135° lớn hơn 90° nên là góc bẹt","en":"Wrong in row 3, because 135° is over 90° so it is straight","loi":{"vi":"Góc nằm giữa góc vuông và góc bẹt được gọi là góc gì? Con nhớ lại số đo của góc bẹt.","en":"What do we call an angle between a right angle and a straight angle? Recall the measure of a straight angle."}},
            {"vi":"Sai dòng 4, vì 180° là góc tù lớn nhất","en":"Wrong in row 4, because 180° is the largest obtuse angle","loi":{"vi":"Khi hai cạnh góc tạo thành một đường thẳng bằng đúng hai góc vuông ghép lại, ta gọi đó là góc gì?","en":"When two sides form a straight line equal to two right angles, what is that angle called?"}}],
          {"vi":"Góc 75° bé hơn 90° là góc nhọn; 90° là góc vuông; 135° nằm giữa 90° và 180° là góc tù; 180° là góc bẹt. Cả bốn dòng đều đúng.","en":"75° is acute, 90° is right, 135° (between 90° and 180°) is obtuse, and 180° is straight. All four rows are right."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Measure"},{"vi":"Loại góc","en":"Angle type"}],"hang":[["75°",{"vi":"Góc nhọn","en":"Acute"}],["90°",{"vi":"Góc vuông","en":"Right"}],["135°",{"vi":"Góc tù","en":"Obtuse"}],["180°",{"vi":"Góc bẹt","en":"Straight"}]],"alt":{"vi":"Bảng 4 dòng: 75° Góc nhọn; 90° Góc vuông; 135° Góc tù; 180° Góc bẹt.","en":"4-row table: 75° Acute; 90° Right; 135° Obtuse; 180° Straight."}}),
        q("m4-an-kinds-tt10", "m4-angles", 1,
          {"vi":"Một góc đang có số đo 75° nên là góc nhọn. Nếu mở rộng góc đó thêm 30° nữa thì góc mới trở thành loại góc nào?","en":"An angle measures 75°, so it is acute. If it opens 30° wider, what kind of angle does it become?"},
          {"vi":"Thành góc tù vì lớn hơn 90°","en":"Becomes an obtuse angle, over 90°"},
          [{"vi":"Vẫn là góc nhọn vì chỉ mở thêm 30°","en":"Stays acute because only 30° was added","loi":{"vi":"Con thử cộng số đo ban đầu với phần mở thêm rồi so sánh kết quả với 90° xem đã vượt mốc góc vuông chưa.","en":"Add the starting measure and the extra opening, then compare the total with 90°."}},
            {"vi":"Thành góc vuông vì vừa vượt qua góc nhọn","en":"Becomes a right angle right after passing acute","loi":{"vi":"Chỉ đúng 90° mới là góc vuông. Con cộng lại 75° và 30° xem có bằng đúng 90° không.","en":"Only exactly 90° is a right angle. Check whether 75° plus 30° equals 90°."}},
            {"vi":"Thành góc bẹt vì đã mở rộng hơn góc vuông","en":"Becomes a straight angle after passing a right angle","loi":{"vi":"Góc bẹt phải đạt tới 180°. Con thử so tổng số đo mới với 180° xem đã tới chưa.","en":"A straight angle must reach 180°. Compare the new measure with 180°."}}],
          {"vi":"Số đo góc mới là 75° + 30° = 105°. Vì 105° lớn hơn góc vuông 90° và bé hơn góc bẹt 180° nên đó là góc tù.","en":"The new measure is 75° + 30° = 105°. Since 105° is between 90° and 180°, it becomes an obtuse angle."}),
        q("m4-an-meas-tt9", "m4-angles", 1,
          {"vi":"Thảo đo ba góc bằng thước đo độ và ghi vào bảng (mỗi góc đều đặt đỉnh đúng tâm thước). Bài làm này đúng hay sai ở đâu?","en":"Thao measured three angles with a protractor (vertex at centre) and wrote this table. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 3, vì cạnh đầu ở vạch 30° nên phải trừ 30°","en":"Wrong in row 3, because the first side is at 30°, so subtract 30°"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy kiểm tra từng dòng xem cạnh đầu tiên đặt ở vạch 0° hay vạch khác, rồi tự tính lại số đo mỗi góc.","en":"Check each row to see whether the first ray starts at 0° or elsewhere, then recalculate each angle."}},
            {"vi":"Sai dòng 2, vì cạnh sau chỉ 80° nên số đo là 80°","en":"Wrong in row 2, because the second ray is at 80° so it is 80°","loi":{"vi":"Cách này đọc thẳng số ở cạnh sau dù cạnh đầu không ở vạch 0°. Góc nằm từ vạch 10° đến 80° rộng mấy độ?","en":"This reads the second mark directly even though the first ray is not at 0°. How wide is the span from 10° to 80°?"}},
            {"vi":"Sai dòng 1, vì không được đặt cạnh đầu ở vạch 0°","en":"Wrong in row 1, because the first ray cannot sit at 0°","loi":{"vi":"Khi đo góc bằng thước đo độ, đặt một cạnh trùng vạch 0° là cách chuẩn và thuận tiện nhất. Con xem lại dòng 1.","en":"Placing one ray on 0° is the standard, easiest way to measure with a protractor. Recheck row 1."}}],
          {"vi":"Góc A: 50° − 0° = 50° (đúng). Góc B: 80° − 10° = 70° (đúng). Góc C: cạnh đầu ở 30° nên số đo là 120° − 30° = 90°, không phải 120°.","en":"Angle A is 50° (right), Angle B is 80° − 10° = 70° (right). Angle C starts at 30°, so its measure is 120° − 30° = 90°, not 120°."},
          {"loai":"bang","cot":[{"vi":"Góc","en":"Angle"},{"vi":"Hai cạnh","en":"Two rays"},{"vi":"Số đo","en":"Result"}],"hang":[["A","0°–50°","50°"],["B","10°–80°","70°"],["C","30°–120°","120°"]],"alt":{"vi":"Bảng đo 3 góc cùng một vòng thước: Góc A từ 0° tới 50° ghi 50°; Góc B từ 10° tới 80° ghi 70°; Góc C từ 30° tới 120° ghi 120°.","en":"Table of 3 angles on one scale: A from 0° to 50° is 50°; B from 10° to 80° is 70°; C from 30° to 120° is 120°."}}),
        q("m4-an-meas-tt10", "m4-angles", 3,
          {"vi":"Góc MNP có số đo 60°. Nếu vẽ kéo dài cả hai cạnh NM và NP gấp đôi độ dài cũ mà giữ nguyên hướng hai cạnh, số đo góc MNP đổi thế nào?","en":"Angle MNP measures 60°. If both rays NM and NP are drawn twice as long in the same directions, how does the measure of angle MNP change?"},
          {"vi":"Vẫn giữ nguyên là 60°","en":"Stays the same at 60°"},
          [{"vi":"Tăng gấp đôi lên 120°","en":"Doubles to 120°","loi":{"vi":"Con đặt cùng một góc ê ke vào góc quyển vở nhỏ và góc tờ lịch lớn, xem độ mở có khác nhau không.","en":"Fit the same set-square corner into a small notebook corner and a large calendar corner. Is the opening different?"}},
            {"vi":"Giảm một nửa xuống còn 30°","en":"Halves to 30°","loi":{"vi":"Kéo dài hai cạnh theo đúng hướng cũ không làm hai cạnh khép lại. Số đo góc phụ thuộc vào độ dài cạnh hay độ mở giữa hai cạnh?","en":"Extending rays in the same direction does not close them. Does an angle depend on ray length or the opening between rays?"}},
            {"vi":"Tăng lên 90° vì cạnh dài hơn","en":"Rises to 90° because the rays are longer","loi":{"vi":"Con thử vẽ một góc trên giấy rồi dùng thước nối dài hai cạnh ra xem độ mở ở đỉnh góc có thay đổi không.","en":"Draw an angle on paper and extend its rays with a ruler to see whether the opening at the vertex changes."}}],
          {"vi":"Số đo góc chỉ phụ thuộc vào độ mở giữa hai cạnh, không phụ thuộc độ dài cạnh. Kéo dài hai cạnh theo đúng hướng cũ thì góc vẫn là 60°.","en":"An angle's measure depends only on the opening between its rays, not their lengths. Extending them keeps the angle at 60°."}),
        q("m4-an-apply-tt9", "m4-angles", 0,
          {"vi":"Quân lập bảng ghi loại góc giữa kim giờ và kim phút ở bốn giờ đúng. Con đồng ý với nhận xét nào?","en":"Quan made a table of the type of angle between the clock hands at four exact hours. Which comment do you agree with?"},
          {"vi":"Sai dòng 2, vì lúc 4 giờ hai kim tạo góc tù","en":"Wrong in row 2, because at 4 o’clock the hands make an obtuse angle"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con vẽ nhanh hai kim ở từng giờ rồi so mỗi góc với góc vuông của ê ke.","en":"Sketch the hands at each hour and compare each angle with a set-square corner."}},
            {"vi":"Sai dòng 1, vì lúc 2 giờ hai kim tạo góc vuông","en":"Wrong in row 1, because at 2 o’clock the hands make a right angle","loi":{"vi":"Con đếm xem từ số 12 đến số 2 có mấy khoảng giờ, còn góc vuông cần mấy khoảng.","en":"Count the hour-spaces from 12 to 2. How many does a right angle need?"}},
            {"vi":"Sai dòng 4, vì lúc 9 giờ hai kim tạo góc tù","en":"Wrong in row 4, because at 9 o’clock the hands make an obtuse angle","loi":{"vi":"Con đếm khoảng giờ theo phía ngắn hơn, từ số 9 lên số 12.","en":"Count the hour-spaces the shorter way, from 9 up to 12."}}],
          {"vi":"Lúc 3 giờ hai kim tạo góc vuông (3 khoảng giờ). Lúc 4 giờ hai kim cách nhau 4 khoảng, rộng hơn góc vuông nhưng chưa thẳng hàng, nên là góc tù.","en":"At 3 o’clock the hands make a right angle (3 hour-spaces). At 4 o’clock they are 4 spaces apart, wider than a right angle but not a straight line, so the angle is obtuse."},
          {"loai":"bang","cot":[{"vi":"Giờ","en":"Time"},{"vi":"Loại góc","en":"Angle"}],"hang":[[{"vi":"2 giờ","en":"2 o’clock"},{"vi":"Góc nhọn","en":"Acute"}],[{"vi":"4 giờ","en":"4 o’clock"},{"vi":"Góc nhọn","en":"Acute"}],[{"vi":"6 giờ","en":"6 o’clock"},{"vi":"Góc bẹt","en":"Straight"}],[{"vi":"9 giờ","en":"9 o’clock"},{"vi":"Góc vuông","en":"Right"}]],"alt":{"vi":"Bảng: 2 giờ – Góc nhọn; 4 giờ – Góc nhọn; 6 giờ – Góc bẹt; 9 giờ – Góc vuông.","en":"Table: 2 o’clock – Acute; 4 o’clock – Acute; 6 o’clock – Straight; 9 o’clock – Right."}}),
        q("m4-an-apply-tt10", "m4-angles", 2,
          {"vi":"Cánh cửa lớp đang mở tạo với khung cửa một góc vuông 90°. Nếu đẩy cánh cửa mở rộng thêm cho tới khi áp sát hẳn vào bức tường thẳng hàng với khung cửa, góc giữa cánh cửa và khung đổi thế nào?","en":"A classroom door stands open at a 90° right angle to its frame. If pushed open until flat against the wall in line with the frame, how does the angle change?"},
          {"vi":"Từ góc vuông thành góc bẹt 180°","en":"From a right angle to a 180° straight angle"},
          [{"vi":"Từ góc vuông thành góc nhọn","en":"From a right angle to an acute angle","loi":{"vi":"Đẩy mở rộng thêm làm góc to ra hay nhỏ đi? Góc nhọn bé hơn hay lớn hơn góc vuông?","en":"Pushing the door wider makes the angle larger or smaller? Is an acute angle smaller or larger than a right angle?"}},
            {"vi":"Chỉ thành góc tù chứ chưa tới góc bẹt","en":"Only becomes obtuse, not a straight angle","loi":{"vi":"Khi cánh cửa áp sát hẳn tường thẳng hàng với khung cửa, hai cạnh tạo thành hình gì? Góc đó đo bao nhiêu độ?","en":"When the door lies flat in line with the frame, what line do the two sides form, and what is its measure?"}},
            {"vi":"Giảm về 0° vì cánh cửa đã áp sát tường","en":"Drops to 0° because the door lies against the wall","loi":{"vi":"Đóng kín cửa vào khung mới là khép góc lại. Mở ngược hẳn ra phía tường thẳng hàng với khung là mở rộng tới mức nào?","en":"Closing the door into the frame shuts the angle. Swinging it all the way flat against the wall opens it to what angle?"}}],
          {"vi":"Khi cánh cửa mở hết cỡ áp sát tường thẳng hàng với khung cửa, hai cạnh nằm trên cùng một đường thẳng nên góc mở thành góc bẹt 180°.","en":"When the door swings flat in line with the frame, both edges form a straight line, so the angle becomes a 180° straight angle."}),
        q("m4-ct-which-tt9", "m4-century", 2,
          {"vi":"Ngọc lập bảng xếp bốn năm lịch sử vào thế kỉ tương ứng bằng số La Mã. Nhận xét nào đúng?","en":"Ngoc made a table matching four historical years to their centuries in Roman numerals. Which comment is right?"},
          {"vi":"Sai dòng 3, vì năm tròn trăm 1900 thuộc thế kỉ XIX","en":"Wrong in row 3, because round-hundred 1900 is century XIX"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy rà lại quy tắc tìm thế kỉ cho cả năm thường lẫn năm tròn trăm ở từng dòng trong bảng.","en":"Review the century rule for both ordinary years and round-hundred years across every row."}},
            {"vi":"Sai dòng 1, vì năm 1428 thuộc thế kỉ XIV","en":"Wrong in row 1, because 1428 belongs to century XIV","loi":{"vi":"Thế kỉ XIV kết thúc ở năm 1400. Từ năm 1401 đến 1500 thuộc thế kỉ mấy?","en":"Century XIV ended in 1400. Which century runs from 1401 to 1500?"}},
            {"vi":"Sai dòng 4, vì năm 2001 vẫn thuộc thế kỉ XX","en":"Wrong in row 4, because 2001 still belongs to century XX","loi":{"vi":"Thế kỉ XX kết thúc ở năm tròn trăm 2000. Bước sang năm 2001 đã sang thế kỉ nào?","en":"Century XX ended in the round-hundred year 2000. Which century begins with 2001?"}}],
          {"vi":"Năm tròn trăm 1900 là năm cuối cùng của thế kỉ XIX (1801–1900), không cộng thêm 1. Sang năm 1901 mới bắt đầu thế kỉ XX.","en":"Round-hundred year 1900 is the final year of century XIX (1801–1900), so do not add 1. Century XX starts in 1901."},
          {"loai":"bang","cot":[{"vi":"Năm","en":"Year"},{"vi":"Thế kỉ","en":"Century"}],"hang":[["1428","XV"],["1789","XVIII"],["1900","XX"],["2001","XXI"]],"alt":{"vi":"Bảng 4 dòng: 1428 thế kỉ XV; 1789 thế kỉ XVIII; 1900 thế kỉ XX; 2001 thế kỉ XXI.","en":"4-row table: 1428 century XV; 1789 century XVIII; 1900 century XX; 2001 century XXI."}}),
        q("m4-ct-which-tt10", "m4-century", 0,
          {"vi":"Một ngôi đình (giả sử) dựng năm 1800, thuộc thế kỉ XVIII. Nếu ngôi đình được dựng muộn hơn đúng 1 năm (vào năm 1801) thì thế kỉ của năm xây dựng đổi thế nào?","en":"A communal house (made-up data) was built in 1800, in century XVIII. If built exactly 1 year later (in 1801), how does its century change?"},
          {"vi":"Chuyển sang thế kỉ XIX","en":"Moves into century XIX"},
          [{"vi":"Vẫn thuộc thế kỉ XVIII vì mới thêm 1 năm","en":"Stays in century XVIII since only 1 year passed","loi":{"vi":"Năm 1800 là năm mở đầu hay năm kết thúc của thế kỉ XVIII? Qua năm 1800 là sang thế kỉ nào?","en":"Is 1800 the first or last year of century XVIII? What starts right after 1800?"}},
            {"vi":"Chuyển sang thế kỉ XX","en":"Moves into century XX","loi":{"vi":"Thế kỉ ngay sau thế kỉ XVIII (18) là thế kỉ thứ mấy? Con viết số 19 bằng số La Mã xem.","en":"Which century comes right after century XVIII (18)? Write 19 in Roman numerals."}},
            {"vi":"Lùi về thế kỉ XVII","en":"Moves back to century XVII","loi":{"vi":"Dựng muộn hơn 1 năm là đi tới tương lai hay lùi về quá khứ? Số thứ tự thế kỉ tăng hay giảm?","en":"One year later moves forward or backward in time? Does the century number rise or fall?"}}],
          {"vi":"Thế kỉ XVIII kéo dài từ năm 1701 đến hết năm 1800. Vì vậy bước sang năm 1801 là năm đầu tiên của thế kỉ XIX.","en":"Century XVIII runs from 1701 through 1800, so 1801 is the first year of century XIX."}),
        q("m4-ct-span-tt9", "m4-century", 3,
          {"vi":"Một ngôi trường (giả sử) thành lập năm 1966 và muốn biết năm kỉ niệm tròn nửa thế kỉ thành lập. Minh tính theo sơ đồ. Bài làm này đúng hay sai ở đâu?","en":"A school (made-up data) opened in 1966 and wants the year of its half-century anniversary. Minh calculated as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 3, vì 1966 + 50 bằng năm 2016","en":"Wrong at step 3, because 1966 + 50 equals 2016"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy tự kiểm tra từng bước đổi đơn vị và đặt tính cộng cẩn thận lại một lần nữa.","en":"Recheck each unit conversion step and carefully redo the addition from scratch."}},
            {"vi":"Sai bước 2, vì nửa thế kỉ chỉ bằng 25 năm","en":"Wrong at step 2, because half a century is only 25 years","loi":{"vi":"Một thế kỉ có 100 năm. Chia đôi 100 năm thì nửa thế kỉ bằng mấy năm?","en":"One century is 100 years. What is half of 100 years?"}},
            {"vi":"Sai bước 3, vì phải lấy 1966 − 50 = 1916","en":"Wrong at step 3, because it should be 1966 − 50 = 1916","loi":{"vi":"Năm kỉ niệm 50 năm thành lập diễn ra trước hay sau năm 1966?","en":"Does a 50th anniversary happen before or after the founding year 1966?"}}],
          {"vi":"Một thế kỉ có 100 năm nên nửa thế kỉ là 50 năm (bước 1, 2 đúng). Tuy nhiên 66 + 50 = 116 nên 1966 + 50 = 2016, Minh cộng thiếu 10 năm.","en":"Half a century is 50 years (steps 1 and 2 are right). However, 1966 + 50 = 2016, not 2006."},
          {"loai":"day","o":[{"vi":"1 thế kỉ = 100 năm","en":"1 century = 100 years"},{"vi":"Nửa thế kỉ = 50 năm","en":"Half century = 50 years"},{"vi":"1966 + 50 = 2006","en":"1966 + 50 = 2006"}],"alt":{"vi":"Sơ đồ 3 bước: 1 thế kỉ = 100 năm; Nửa thế kỉ = 50 năm; 1966 + 50 = 2006.","en":"3-step flow: 1 century = 100 years; Half century = 50 years; 1966 + 50 = 2006."}}),
        q("m4-ct-span-tt10", "m4-century", 1,
          {"vi":"Một cây cầu (giả sử) khánh thành năm 1925, tròn 1 thế kỉ vào năm 2025. Nếu cầu khánh thành sớm hơn 8 năm thì năm tròn 1 thế kỉ đổi thế nào?","en":"A bridge (made-up data) opened in 1925 and turned one century old in 2025. If it had opened 8 years earlier, how would its one-century year change?"},
          {"vi":"Sớm hơn 8 năm, là năm 2017","en":"8 years earlier, in 2017"},
          [{"vi":"Muộn hơn 8 năm, là năm 2033","en":"8 years later, in 2033","loi":{"vi":"Con đặt hai năm khánh thành lên một tia số rồi đếm thêm 100 năm từ mỗi năm.","en":"Put both opening years on a number line and count 100 years on from each."}},
            {"vi":"Vẫn là năm 2025, vì 1 thế kỉ luôn là 100 năm","en":"Still 2025, as a century is always 100 years","loi":{"vi":"1 thế kỉ đúng là 100 năm, nhưng đếm 100 năm ấy từ năm nào?","en":"A century is 100 years, but from which year do you count them?"}},
            {"vi":"Sớm hơn 100 năm, là năm 1925","en":"100 years earlier, in 1925","loi":{"vi":"Số này là năm khánh thành cũ. Con tìm năm khánh thành mới rồi tính tiếp.","en":"This is the old opening year. Find the new opening year first, then go on."}}],
          {"vi":"Cầu khánh thành năm 1925 − 8 = 1917. Tròn 1 thế kỉ là 1917 + 100 = 2017, cũng sớm hơn 8 năm so với 2025.","en":"The bridge would have opened in 1925 − 8 = 1917. One century later is 1917 + 100 = 2017, also 8 years before 2025."})
      ]
    },
    {
      id: "toan4-tl-bieu-thuc-khoang-ho", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: biểu thức có chữ và khoảng hở","en":"Maths 4 · Spot the slip, try a change: expressions with letters and gaps"}, goal: GOAL,
      levels: [
        lv("m4-ex-val", "Tính giá trị biểu thức chứa chữ", "Evaluating expressions"),
        lv("m4-ex-form", "Lập công thức bằng chữ", "Writing formulas"),
        lv("m4-ex-apply", "Dùng biểu thức trong đời sống", "Using expressions"),
        lv("m4-fg-gaps", "Đếm khoảng hở giữa các lá cờ", "Counting gaps between flags"),
        lv("m4-fg-length", "Tính chiều dài dây cờ", "Finding the rope length")
      ],
      questions: [
        q("m4-ex-val-tt9", "m4-expressions", 1,
          {"vi":"Với a = 12, b = 5 và c = 3, Phúc tính giá trị biểu thức a + b × c theo sơ đồ. Con kiểm tra lại, thấy thế nào?","en":"With a = 12, b = 5, and c = 3, Phuc found the value of a + b × c as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì phải tính phép nhân trước phép cộng","en":"Wrong at step 2, because multiplication comes before addition"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy rà lại cả cách thay số, thứ tự thực hiện phép tính và kết quả từng bước trong sơ đồ.","en":"Review the substitution, the order of operations, and the arithmetic at each step in the diagram."}},
            {"vi":"Sai bước 1, vì phải viết thành 12 × 5 + 3","en":"Wrong at step 1, because it should be 12 × 5 + 3","loi":{"vi":"Cách này đổi chỗ dấu cộng và dấu nhân trong đề. Con đối chiếu lại vị trí các dấu trong a + b × c.","en":"This swaps the plus and times signs. Recheck the signs in a + b × c."}},
            {"vi":"Sai bước 3, vì 17 × 3 bằng 41 chứ không phải 51","en":"Wrong at step 3, because 17 × 3 is 41, not 51","loi":{"vi":"Con nhẩm 10 × 3 rồi 7 × 3 và cộng lại.","en":"Work out 10 × 3 and 7 × 3, then add."}}],
          {"vi":"Trong biểu thức không có ngoặc 12 + 5 × 3, phải tính nhân trước: 5 × 3 = 15, rồi cộng 12 + 15 = 27. Phúc tính cộng trước ở bước 2 nên sai.","en":"Without brackets in 12 + 5 × 3, multiply first: 5 × 3 = 15, then 12 + 15 = 27. Phuc added first in step 2."},
          {"loai":"day","o":[{"vi":"Thay số: 12 + 5 × 3","en":"Substitute: 12 + 5 × 3"},{"vi":"Tính 12 + 5 = 17","en":"Compute 12 + 5 = 17"},{"vi":"Tính 17 × 3 = 51","en":"Compute 17 × 3 = 51"}],"alt":{"vi":"Sơ đồ 3 bước: Thay số 12 + 5 × 3; Tính 12 + 5 = 17; Tính 17 × 3 = 51.","en":"3-step flow: Substitute 12 + 5 × 3; Compute 12 + 5 = 17; Compute 17 × 3 = 51."}}),
        q("m4-ex-val-tt10", "m4-expressions", 3,
          {"vi":"Với biểu thức 40 − n × 3, khi n = 4 thì giá trị là 28. Nếu tăng n thêm 2 đơn vị (thành n = 6) thì giá trị biểu thức đổi thế nào?","en":"For 40 − n × 3, when n = 4 the value is 28. If n increases by 2 (to n = 6), how does the expression's value change?"},
          {"vi":"Giảm đi 6, còn lại 22","en":"Drops by 6, down to 22"},
          [{"vi":"Tăng thêm 6, lên thành 34","en":"Rises by 6, up to 34","loi":{"vi":"Cách này nghĩ n tăng thì biểu thức tăng. Nhưng n × 3 đứng sau dấu trừ: số trừ tăng thì hiệu tăng hay giảm?","en":"This assumes larger n gives a larger value. Since n × 3 is subtracted, does subtracting more make the result larger or smaller?"}},
            {"vi":"Giảm đi 2, còn lại 26","en":"Drops by 2, down to 26","loi":{"vi":"Cách này quên mất n còn nhân với 3. Khi n tăng thêm 2 thì tích n × 3 tăng thêm mấy?","en":"This forgets n is multiplied by 3. When n rises by 2, how much does n × 3 increase?"}},
            {"vi":"Vẫn giữ nguyên là 28","en":"Stays the same at 28","loi":{"vi":"Con thử thay hẳn n = 6 vào 40 − n × 3 rồi tính nhân trước, trừ sau xem kết quả có còn là 28 không.","en":"Substitute n = 6 directly into 40 − n × 3, multiplying first, to see if it stays 28."}}],
          {"vi":"Khi n = 6, tích n × 3 tăng thêm 2 × 3 = 6 nên giá trị biểu thức giảm đi 6: 40 − 6 × 3 = 40 − 18 = 22.","en":"When n = 6, n × 3 rises by 2 × 3 = 6, so the expression drops by 6: 40 − 18 = 22."}),
        q("m4-ex-form-tt9", "m4-expressions", 0,
          {"vi":"Bình tính chu vi hình chữ nhật có chiều dài a = 16 cm, chiều rộng b = 9 cm theo sơ đồ. Nhận xét nào đúng?","en":"Binh found the perimeter of a rectangle with length a = 16 cm and width b = 9 cm as shown. Which comment is right?"},
          {"vi":"Sai bước 1, vì thiếu dấu ngoặc quanh tổng a + b","en":"Wrong at step 1, because brackets around a + b are missing"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy tự cộng bốn cạnh của hình chữ nhật (16 + 9 + 16 + 9) rồi so sánh với từng bước trong sơ đồ.","en":"Add all four sides of the rectangle (16 + 9 + 16 + 9) and compare with each step in the diagram."}},
            {"vi":"Sai bước 2, vì phải thay b = 16 và a = 9","en":"Wrong at step 2, because b must be 16 and a must be 9","loi":{"vi":"Con đọc lại đề xem a là chiều dài hay chiều rộng, và b bằng bao nhiêu.","en":"Re-read the prompt to check which letter stands for 16 cm and which stands for 9 cm."}},
            {"vi":"Sai bước 3, vì 9 × 2 bằng 16 chứ không phải 18","en":"Wrong at step 3, because 9 × 2 is 16, not 18","loi":{"vi":"Con đọc lại bảng nhân 9 xem 9 × 2 bằng mấy.","en":"Go over the 9 times table. What is 9 × 2?"}}],
          {"vi":"Chu vi hình chữ nhật là (a + b) × 2. Bình quên ngoặc nên chỉ nhân đôi chiều rộng mà không nhân đôi chiều dài. Đúng là (16 + 9) × 2 = 50 cm.","en":"Perimeter is (a + b) × 2. Without brackets, only width is doubled. Correctly: (16 + 9) × 2 = 50 cm."},
          {"loai":"day","o":[{"vi":"Công thức: a + b × 2","en":"Formula: a + b × 2"},{"vi":"Thay số: 16 + 9 × 2","en":"Substitute: 16 + 9 × 2"},{"vi":"16 + 18 = 34 cm","en":"16 + 18 = 34 cm"}],"alt":{"vi":"Sơ đồ 3 bước: Viết công thức a + b × 2; Thay số 16 + 9 × 2; Tính 16 + 18 = 34 cm.","en":"3-step flow: Formula a + b × 2; Substitute 16 + 9 × 2; Compute 16 + 18 = 34 cm."}}),
        q("m4-ex-form-tt10", "m4-expressions", 2,
          {"vi":"Một tấm bìa hình chữ nhật có chiều dài a, chiều rộng b và chu vi (a + b) × 2. Nếu giữ nguyên chiều rộng b và tăng chiều dài a thêm 5 cm, chu vi tấm bìa tăng thêm bao nhiêu?","en":"A rectangular card has length a, width b, and perimeter (a + b) × 2. If width b stays the same and length a increases by 5 cm, how much does the perimeter increase?"},
          {"vi":"Tăng thêm 10 cm","en":"Increases by 10 cm"},
          [{"vi":"Tăng thêm 5 cm","en":"Increases by 5 cm","loi":{"vi":"Cách này chỉ tính một cạnh dài. Hình chữ nhật có mấy cạnh dài cùng tăng thêm 5 cm?","en":"This counts only one long side. How many long sides of a rectangle grow by 5 cm?"}},
            {"vi":"Tăng thêm 20 cm","en":"Increases by 20 cm","loi":{"vi":"Cách này tính như cả bốn cạnh đều tăng 5 cm. Đề nói chiều rộng có thay đổi không?","en":"This assumes all four sides grow by 5 cm. Does the prompt say the width changes?"}},
            {"vi":"Không tính được vì chưa biết số đo của a và b","en":"Cannot be found without knowing a and b","loi":{"vi":"Con thử chọn thử a = 10 cm, b = 4 cm rồi tăng a lên 15 cm xem chu vi tăng bao nhiêu, rồi thử với cặp số khác.","en":"Try testing with a = 10 cm, b = 4 cm, then increase a to 15 cm to see how much the perimeter rises."}}],
          {"vi":"Hình chữ nhật có 2 cạnh dài. Mỗi cạnh dài tăng thêm 5 cm còn 2 cạnh rộng giữ nguyên, nên chu vi tăng thêm 5 × 2 = 10 cm.","en":"A rectangle has 2 long sides. Each grows by 5 cm while the 2 widths stay unchanged, so perimeter increases by 5 × 2 = 10 cm."}),
        q("m4-ex-apply-tt9", "m4-expressions", 2,
          {"vi":"Bảng ghi cách Lan tính tiền mua 3 cuốn sổ giá 12 nghìn đồng và 4 cây bút giá 6 nghìn đồng (đơn vị nghìn đồng). Bài làm này đúng hay sai ở đâu?","en":"The table shows how Lan worked out the cost of 3 notebooks at 12 thousand dong each and 4 pens at 6 thousand dong each (in thousand dong). Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 2, vì 4 cây bút phải là 6 × 4 = 24","en":"Wrong in row 2, because 4 pens should be 6 × 4 = 24"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kể lại từng dòng thành lời: mua mấy món, mỗi món giá bao nhiêu?","en":"Say each row in words: how many items, and how much is each one?"}},
            {"vi":"Sai dòng 1, vì 12 × 3 bằng 35 nghìn đồng","en":"Wrong in row 1, because 12 × 3 equals 35 thousand dong","loi":{"vi":"Con thử tách 12 = 10 + 2 rồi nhân từng phần với 3 xem 12 × 3 bằng bao nhiêu.","en":"Split 12 into 10 + 2 and multiply each part by 3 to check 12 × 3."}},
            {"vi":"Sai dòng 3, vì 36 + 10 phải bằng 56","en":"Wrong in row 3, because 36 + 10 should be 56","loi":{"vi":"Con thêm 1 chục vào 36 rồi đọc kết quả.","en":"Add one ten to 36 and read the result."}}],
          {"vi":"Tiền sổ là 12 × 3 = 36, tiền bút là 6 × 4 = 24 nghìn đồng. Lan lấy 6 + 4 nên dòng 3 cũng lệch; đúng là 36 + 24 = 60 nghìn đồng.","en":"Notebooks cost 12 × 3 = 36 and pens 6 × 4 = 24 thousand dong. Lan did 6 + 4, so row 3 is off too; it should be 36 + 24 = 60 thousand dong."},
          {"loai":"bang","cot":[{"vi":"Khoản","en":"Item"},{"vi":"Phép tính","en":"Working"}],"hang":[[{"vi":"3 cuốn sổ","en":"3 notebooks"},{"vi":"12 × 3 = 36","en":"12 × 3 = 36"}],[{"vi":"4 cây bút","en":"4 pens"},{"vi":"6 + 4 = 10","en":"6 + 4 = 10"}],[{"vi":"Tổng tiền","en":"Total"},{"vi":"36 + 10 = 46","en":"36 + 10 = 46"}]],"alt":{"vi":"Bảng: 3 cuốn sổ – 12 × 3 = 36; 4 cây bút – 6 + 4 = 10; Tổng tiền – 36 + 10 = 46.","en":"Table: 3 notebooks – 12 × 3 = 36; 4 pens – 6 + 4 = 10; Total – 36 + 10 = 46."}}),
        q("m4-ex-apply-tt10", "m4-expressions", 0,
          {"vi":"Bác Ba rào sân hình vuông cạnh a (mét) chừa cổng rộng 2 m, nên chiều dài rào là a × 4 − 2. Nếu mở cổng rộng 4 m, giữ nguyên cạnh sân, hàng rào đổi thế nào?","en":"Mr Ba fences a square yard of side a metres with a 2 m gate, using a × 4 − 2 metres of fencing. If the gate widens to 4 m while side a stays unchanged, how does fence length change?"},
          {"vi":"Ngắn bớt 2 m so với trước","en":"Becomes 2 m shorter than before"},
          [{"vi":"Dài thêm 2 m so với trước","en":"Becomes 2 m longer than before","loi":{"vi":"Cổng là phần chừa trống không làm hàng rào. Khi phần chừa trống rộng ra thì phần cần rào tăng hay giảm?","en":"The gate is the open gap with no fence. When the gap gets wider, do you need more or less fencing?"}},
            {"vi":"Ngắn bớt 8 m vì sân có bốn cạnh","en":"Becomes 8 m shorter because a square has four sides","loi":{"vi":"Cách này nhân phần mở rộng cổng lên 4 lần. Sân chỉ có mấy cái cổng được mở rộng?","en":"This multiplies the gate change by 4. How many gates are widened?"}},
            {"vi":"Vẫn giữ nguyên vì cạnh sân a không đổi","en":"Stays the same because yard side a did not change","loi":{"vi":"Chu vi sân không đổi nhưng đoạn chừa làm cổng đã rộng thêm. Con thử thay a = 10 m vào trước và sau khi đổi cổng.","en":"The yard's perimeter stays the same, yet the gate gap widened. Test with a = 10 m before and after."}}],
          {"vi":"Cổng mở rộng từ 2 m lên 4 m (tăng 2 m phần không cần rào), nên biểu thức thành a × 4 − 4, chiều dài hàng rào ngắn bớt 2 m.","en":"The gate widens from 2 m to 4 m (2 m more unfenced), changing the expression to a × 4 − 4, so the fence is 2 m shorter."}),
        q("m4-fg-gaps-tt9", "m4-flag-gaps", 3,
          {"vi":"Quanh hồ nước hình tròn chu vi 60 m, bác thợ cắm cọc cách đều 5 m (bỏ qua bề dày cọc). Đức tính số cọc theo sơ đồ. Con đồng ý với nhận xét nào?","en":"Around a 60 m circular pond, posts are set every 5 m (ignoring post width). Duc found the number of posts as shown. Which comment do you agree with?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 3, vì phải cộng thêm 1 thành 13 cọc","en":"Wrong at step 3, because you must add 1 to get 13 posts","loi":{"vi":"Cách này dùng quy tắc của dây thẳng có cọc hai đầu. Trên vòng tròn khép kín, con thử vẽ 4 cái cọc rồi đếm xem có mấy khoảng hở.","en":"This uses the straight-line rule. Draw 4 posts on a closed circle and count the gaps between them."}},
            {"vi":"Sai bước 3, vì phải trừ bớt 1 còn 11 cọc","en":"Wrong at step 3, because you must subtract 1 to get 11 posts","loi":{"vi":"Con thử vẽ 3 chấm trên một vòng tròn rồi đếm xem giữa 3 chấm có đúng mấy đoạn cong nối chúng.","en":"Draw 3 dots on a circle and count how many curved gaps lie between them."}},
            {"vi":"Sai bước 1, vì 60 : 5 bằng 15 khoảng hở","en":"Wrong at step 1, because 60 : 5 equals 15 gaps","loi":{"vi":"Con thử nhân ngược lại 15 × 5 xem có ra đúng 60 không.","en":"Multiply back 15 × 5 to check whether it gives 60."}}],
          {"vi":"Trên vòng tròn khép kín, số cọc luôn bằng số khoảng hở. Ta có 60 : 5 = 12 khoảng hở nên cần đúng 12 cái cọc. Cả bốn bước đều đúng.","en":"On a closed loop, posts equal gaps. Here 60 : 5 = 12 gaps, so 12 posts are needed. All four steps are right."},
          {"loai":"day","o":[{"vi":"Số khoảng: 60 : 5 = 12","en":"Gaps: 60 : 5 = 12"},{"vi":"Vòng tròn khép kín","en":"Closed loop"},{"vi":"Số cọc bằng số khoảng hở","en":"Posts equal gaps"},{"vi":"Cần tất cả 12 cái cọc","en":"Need 12 posts total"}],"alt":{"vi":"Sơ đồ 4 bước: Số khoảng hở 60 : 5 = 12; Vòng tròn khép kín; Số cọc bằng số khoảng hở; Cần tất cả 12 cái cọc.","en":"4-step flow: Gaps 60 : 5 = 12; Closed loop; Posts equal gaps; Need 12 posts total."}}),
        q("m4-fg-gaps-tt10", "m4-flag-gaps", 1,
          {"vi":"Dây thẳng treo 8 lá cờ cách đều có 7 khoảng hở. Nếu nối hai đầu thành vòng tròn khép kín, hai cờ đầu cuối cũng cách nhau đúng một khoảng hở, số khoảng hở đổi thế nào?","en":"A straight string holds 8 evenly spaced flags with 7 gaps. If both ends are joined into a closed loop with one matching gap between the first and last flags, how does the gap count change?"},
          {"vi":"Tăng thêm 1 khoảng hở, thành 8","en":"Increases by 1 gap, to 8"},
          [{"vi":"Vẫn giữ nguyên 7 khoảng hở vì số lá cờ không đổi","en":"Stays 7 gaps because the number of flags did not change","loi":{"vi":"Khi nối hai đầu lại, giữa lá cờ đầu tiên và lá cờ cuối cùng có thêm đoạn dây nối không? Con thử vẽ với 4 lá cờ.","en":"When you join both ends, is there a new gap between the first and last flag? Try drawing 4 flags."}},
            {"vi":"Giảm đi 1 khoảng hở, còn 6","en":"Drops by 1 gap, down to 6","loi":{"vi":"Nối thêm một đoạn giữa hai lá cờ đầu cuối thì số khoảng hở tăng lên hay giảm đi?","en":"Joining the two end flags with an extra space adds a gap or removes one?"}},
            {"vi":"Tăng thêm 2 khoảng hở, thành 9","en":"Increases by 2 gaps, to 9","loi":{"vi":"Khi khép vòng chỉ tạo thêm đúng một khoảng hở nối lá cờ cuối với lá cờ đầu. Con vẽ thử vòng tròn 4 lá cờ rồi đếm.","en":"Closing the loop creates only one connecting gap between the end flags. Draw 4 flags on a circle and count."}}],
          {"vi":"Trên dây thẳng 8 cờ có 7 khoảng hở. Khi khép thành vòng tròn, xuất hiện thêm 1 khoảng hở giữa cờ đầu và cờ cuối nên thành 7 + 1 = 8 khoảng hở.","en":"On a straight line 8 flags have 7 gaps. Closing the loop adds 1 gap between the first and last flags, giving 8 gaps."}),
        q("m4-fg-length-tt9", "m4-flag-gaps", 1,
          {"vi":"Hà treo 8 lá cờ rộng 12 cm lên dây thẳng, hở giữa hai cờ 6 cm, mỗi đầu dây chừa 10 cm. Hà tính độ dài dây theo sơ đồ. Con kiểm tra lại, thấy thế nào?","en":"Ha hangs 8 flags, each 12 cm wide, on a straight string with 6 cm between flags and 10 cm left at each end. Ha worked out the length as shown. Check it again. Check it again. What do you find?"},
          {"vi":"Sai bước 3, vì dây có hai đầu, phải chừa 20 cm","en":"Wrong at step 3, because the string has two ends, so 20 cm"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con vẽ nhanh sợi dây với 8 lá cờ rồi chỉ từng phần độ dài trên hình.","en":"Sketch the string with 8 flags and point to each part of its length."}},
            {"vi":"Sai bước 2, vì 8 lá cờ phải có 8 khoảng hở","en":"Wrong at step 2, because 8 flags must have 8 gaps","loi":{"vi":"Con vẽ 3 lá cờ trên dây thẳng rồi đếm chỗ hở giữa chúng.","en":"Draw 3 flags on a straight string and count the gaps between them."}},
            {"vi":"Sai bước 4, vì 96 + 42 + 10 phải bằng 138","en":"Wrong at step 4, because 96 + 42 + 10 should be 138","loi":{"vi":"Con cộng hàng đơn vị rồi hàng chục, nhớ xem có mấy chục.","en":"Add the ones, then the tens. How many tens are there?"}}],
          {"vi":"8 lá cờ rộng 96 cm, 7 khoảng hở dài 42 cm, hai đầu dây chừa 10 × 2 = 20 cm. Dây dài 96 + 42 + 20 = 158 cm; Hà mới tính một đầu.","en":"The 8 flags take 96 cm, the 7 gaps 42 cm and the two ends 10 × 2 = 20 cm. The string is 96 + 42 + 20 = 158 cm; Ha counted only one end."},
          {"loai":"day","o":[{"vi":"Cờ: 8 × 12 = 96","en":"Flags: 8 × 12 = 96"},{"vi":"Hở: 7 × 6 = 42","en":"Gaps: 7 × 6 = 42"},{"vi":"Chừa đầu dây: 10","en":"End space: 10"},{"vi":"96 + 42 + 10 = 148","en":"96 + 42 + 10 = 148"}],"alt":{"vi":"Dãy 4 ô: Cờ: 8 × 12 = 96, Hở: 7 × 6 = 42, Chừa đầu dây: 10, 96 + 42 + 10 = 148.","en":"4-step strip: Flags: 8 × 12 = 96, Gaps: 7 × 6 = 42, End space: 10, 96 + 42 + 10 = 148."}}),
        q("m4-fg-length-tt10", "m4-flag-gaps", 3,
          {"vi":"Dây thẳng treo 6 lá cờ rộng 12 cm, hở giữa hai cờ 4 cm, mỗi đầu chừa 9 cm. Nếu thay bằng 6 lá cờ rộng 15 cm, giữ nguyên khoảng hở và hai đầu, thì dây phải dài thêm bao nhiêu?","en":"A straight string holds 6 flags, each 12 cm wide, with 4 cm between flags and 9 cm at each end. If the flags are swapped for 6 flags 15 cm wide, with the same gaps and ends, how much longer must the string be?"},
          {"vi":"Dài thêm 18 cm","en":"18 cm longer"},
          [{"vi":"Dài thêm 15 cm","en":"15 cm longer","loi":{"vi":"Cách này nhân 3 cm với số khoảng hở. Ở đây thứ gì rộng ra, và có mấy cái?","en":"This multiplies 3 cm by the number of gaps. What got wider here, and how many are there?"}},
            {"vi":"Dài thêm 3 cm","en":"3 cm longer","loi":{"vi":"Số này chỉ tính một lá cờ. Trên dây có mấy lá được thay?","en":"This counts just one flag. How many flags were swapped?"}},
            {"vi":"Dài thêm 24 cm","en":"24 cm longer","loi":{"vi":"Cách này coi hai đầu dây cũng dài ra. Con đọc lại xem hai đầu có đổi không.","en":"This makes the two ends grow too. Re-read: do the ends change?"}}],
          {"vi":"Mỗi lá cờ rộng thêm 15 − 12 = 3 cm. Có 6 lá cờ nên dây dài thêm 6 × 3 = 18 cm; các khoảng hở và hai đầu vẫn như cũ.","en":"Each flag is 15 − 12 = 3 cm wider. With 6 flags the string needs 6 × 3 = 18 cm more; the gaps and ends stay the same."})
      ]
    },
    {
      id: "toan4-tl-tong-hieu-khoi-luong", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: tổng, hiệu và khối lượng","en":"Maths 4 · Spot the slip, try a change: sum, difference and mass"}, goal: GOAL,
      levels: [
        lv("m4-sd-find", "Tìm hai số khi biết tổng và hiệu", "Finding two numbers from sum and difference"),
        lv("m4-sd-spot", "Nhận ra dạng tổng – hiệu", "Spotting sum-and-difference problems"),
        lv("m4-ms-convert", "Đổi yến, tạ, tấn", "Converting yen, quintals and tonnes"),
        lv("m4-ms-compare", "So sánh khối lượng", "Comparing masses")
      ],
      questions: [
        q("m4-sd-find-tt9", "m4-sum-difference", 0,
          {"vi":"Tổng hai số là 84, hiệu hai số là 16. Khoa tìm số bé và số lớn theo sơ đồ. Con kiểm tra lại, thấy thế nào?","en":"Two numbers have sum 84 and difference 16. Khoa found the smaller and larger numbers as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì quên chia 68 cho 2 để ra số bé","en":"Wrong at step 2, because 68 was not divided by 2"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con thử cộng lại hai số Khoa vừa tìm được xem tổng có bằng đúng 84 như đề bài cho không.","en":"Add the two numbers Khoa found and check whether their sum actually equals 84."}},
            {"vi":"Sai bước 1, vì 84 − 16 bằng 78 chứ không phải 68","en":"Wrong at step 1, because 84 − 16 equals 78, not 68","loi":{"vi":"Con thử cộng ngược 78 + 16 và 68 + 16 xem phép trừ nào đúng.","en":"Add back 78 + 16 and 68 + 16 to check which subtraction is right."}},
            {"vi":"Sai bước 3, vì tìm số lớn phải lấy số bé trừ 16","en":"Wrong at step 3, because larger equals smaller minus 16","loi":{"vi":"Số lớn nhiều hơn số bé 16 đơn vị, nên từ số bé muốn ra số lớn phải cộng hay trừ 16?","en":"The larger number is 16 more than the smaller, so do you add or subtract 16?"}}],
          {"vi":"Bớt hiệu 16 khỏi tổng 84 được 68 là hai lần số bé. Khoa quên chia đôi nên bước 2 sai; đúng là số bé 68 : 2 = 34, số lớn 34 + 16 = 50.","en":"84 − 16 = 68 is twice the smaller number. Khoa forgot to divide by 2; correctly smaller is 34 and larger is 50."},
          {"loai":"day","o":[{"vi":"84 − 16 = 68","en":"84 − 16 = 68"},{"vi":"Số bé là 68","en":"Smaller is 68"},{"vi":"Số lớn: 68 + 16 = 84","en":"Larger: 68 + 16 = 84"}],"alt":{"vi":"Sơ đồ 3 bước: Hai lần số bé 84 − 16 = 68; Số bé là 68; Số lớn 68 + 16 = 84.","en":"3-step flow: Twice smaller 84 − 16 = 68; Smaller is 68; Larger 68 + 16 = 84."}}),
        q("m4-sd-find-tt10", "m4-sum-difference", 2,
          {"vi":"Tổng số nhãn vở của hai bạn là 50 chiếc và hiệu là 6 chiếc (số lớn là 28). Nếu tổng vẫn giữ 50 chiếc nhưng hiệu tăng từ 6 lên 10 chiếc, số lớn đổi thế nào?","en":"Two friends have 50 stickers in total with difference 6 (larger is 28). If the sum stays 50 while the difference rises from 6 to 10, how does the larger number change?"},
          {"vi":"Tăng thêm 2 chiếc, lên thành 30","en":"Increases by 2, up to 30"},
          [{"vi":"Tăng thêm 4 chiếc, lên thành 32","en":"Increases by 4, up to 32","loi":{"vi":"Nếu số lớn lên 32 mà tổng là 50 thì số bé là 18. Hiệu 32 − 18 lúc đó bằng mấy, có phải 10 không?","en":"If the larger is 32 and sum is 50, the smaller is 18. What is 32 − 18. Is it 10?"}},
            {"vi":"Giảm đi 2 chiếc, còn 26","en":"Drops by 2, down to 26","loi":{"vi":"Hiệu tăng nghĩa là hai số cách xa nhau hơn. Khi tổng giữ nguyên, số lớn phải tăng lên hay giảm đi?","en":"A larger difference spreads the two numbers further apart. With the sum fixed, does the larger number rise or fall?"}},
            {"vi":"Vẫn giữ nguyên 28 chiếc vì tổng không đổi","en":"Stays 28 because the sum did not change","loi":{"vi":"Nếu số lớn vẫn 28 và tổng vẫn 50 thì số bé vẫn 22, hiệu vẫn 6. Con thử tính lại (50 + 10) : 2.","en":"If the larger stays 28 and sum stays 50, the difference stays 6. Try computing (50 + 10) : 2."}}],
          {"vi":"Số lớn bằng (Tổng + Hiệu) : 2. Hiệu tăng thêm 4 nên số lớn tăng thêm 4 : 2 = 2, từ 28 lên (50 + 10) : 2 = 30 chiếc.","en":"Larger = (Sum + Difference) : 2. Since difference rises by 4, the larger rises by 4 : 2 = 2, from 28 to 30."}),
        q("m4-sd-spot-tt9", "m4-sum-difference", 2,
          {"vi":"Hai giá sách trung bình mỗi giá có 36 quyển, giá trên nhiều hơn giá dưới 10 quyển. Vy tìm số sách giá trên theo sơ đồ. Nhận xét nào đúng?","en":"Two shelves hold 36 books each on average, and the top one has 10 more than the bottom one. Vy found the number on the top shelf as shown. Which comment is right?"},
          {"vi":"Sai bước 1, vì tổng số sách là 36 × 2 = 72 quyển","en":"Wrong at step 1, because the total is 36 × 2 = 72 books"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con so số Vy tìm được với số trung bình. Giá nhiều hơn thì phải trên hay dưới mức trung bình?","en":"Compare Vy’s answer with the average. Should the fuller shelf be above or below it?"}},
            {"vi":"Sai bước 2, vì tìm số lớn phải lấy 36 − 10","en":"Wrong at step 2, because the larger number needs 36 − 10","loi":{"vi":"Con vẽ hai đoạn thẳng. Muốn hai đoạn cùng bằng đoạn dài thì thêm hay bớt phần hơn?","en":"Draw two bars. To make both as long as the longer one, do you add or remove the difference?"}},
            {"vi":"Sai bước 3, vì 46 : 2 phải bằng 28","en":"Wrong at step 3, because 46 : 2 should be 28","loi":{"vi":"Con nhân ngược 23 × 2 và 28 × 2 để kiểm lại.","en":"Check by multiplying back: 23 × 2 and 28 × 2."}}],
          {"vi":"Trung bình mỗi giá 36 quyển thì cả hai giá có 36 × 2 = 72 quyển. Giá trên có (72 + 10) : 2 = 41 quyển, giá dưới có 31 quyển.","en":"An average of 36 means the two shelves hold 36 × 2 = 72 books. The top shelf has (72 + 10) : 2 = 41 books and the bottom one 31."},
          {"loai":"day","o":[{"vi":"Tổng hai giá: 36","en":"Both shelves: 36"},{"vi":"36 + 10 = 46","en":"36 + 10 = 46"},{"vi":"Giá trên: 46 : 2 = 23","en":"Top shelf: 46 : 2 = 23"}],"alt":{"vi":"Dãy 3 ô: Tổng hai giá: 36, 36 + 10 = 46, Giá trên: 46 : 2 = 23.","en":"3-step strip: Both shelves: 36, 36 + 10 = 46, Top shelf: 46 : 2 = 23."}}),
        q("m4-sd-spot-tt10", "m4-sum-difference", 0,
          {"vi":"Hai giỏ cam có tổng số quả không đổi. Khi chuyển 7 quả từ giỏ nhiều sang giỏ ít thì hai giỏ bằng nhau (hiệu ban đầu là 14 quả). Nếu phải chuyển 9 quả mới bằng nhau thì hiệu ban đầu đổi thế nào?","en":"Two baskets of oranges have a fixed total. Moving 7 from the fuller to the emptier makes them equal (initial difference 14). If moving 9 makes them equal, how does the initial difference change?"},
          {"vi":"Tăng thêm 4 quả, lên thành 18","en":"Increases by 4 oranges, to 18"},
          [{"vi":"Tăng thêm 2 quả, lên thành 16","en":"Increases by 2 oranges, to 16","loi":{"vi":"Giỏ nhiều bớt 9 còn giỏ ít thêm 9. Con thử vẽ hai cột rồi chuyển 9 quả xem ban đầu lệch mấy.","en":"Moving 9 takes 9 from one basket and adds 9 to the other. Draw two bars and shift 9 to see the starting gap."}},
            {"vi":"Giảm đi 4 quả, còn 10","en":"Drops by 4 oranges, to 10","loi":{"vi":"Phải chuyển nhiều cam hơn mới san bằng được thì ban đầu hai giỏ lệch nhau nhiều hơn hay ít hơn?","en":"Needing to move more oranges to balance means the starting gap was larger or smaller?"}},
            {"vi":"Bằng đúng 9 quả","en":"Equals exactly 9 oranges","loi":{"vi":"Nếu ban đầu hơn 9 mà chuyển 9 quả thì giỏ kia lại hơn 9 quả. Hiệu ban đầu gấp mấy lần số quả chuyển?","en":"If the gap were 9 and you moved 9, the other basket would lead by 9. How many times the moved amount is the gap?"}}],
          {"vi":"Số quả chuyển để san bằng chính là nửa hiệu. Khi số quả chuyển tăng từ 7 lên 9, hiệu ban đầu tăng từ 7 × 2 = 14 lên 9 × 2 = 18 quả (tăng 4 quả).","en":"The moved amount to equalise is half the difference. Raising it from 7 to 9 raises the initial difference from 14 to 9 × 2 = 18 (up by 4)."}),
        q("m4-ms-convert-tt9", "m4-mass-units", 3,
          {"vi":"Mai lập bảng đổi bốn khối lượng sang ki-lô-gam. Con kiểm tra lại, thấy thế nào?","en":"Mai made a table converting four masses into kilograms. Check it again. What do you find?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì 4 yến phải bằng 400 kg","en":"Wrong in row 1, because 4 yen must equal 400 kg","loi":{"vi":"Cách này nhầm 1 yến với 1 tạ. 1 yến bằng bao nhiêu ki-lô-gam?","en":"This mixes up 1 yen with 1 ta. How many kilograms are in 1 yen?"}},
            {"vi":"Sai dòng 3, vì 2 tấn 5 tạ phải bằng 2 050 kg","en":"Wrong in row 3, because 2 t 5 ta must equal 2 050 kg","loi":{"vi":"Cách này đổi 5 tạ thành 50 kg như 5 yến. 1 tạ bằng 100 kg, vậy 5 tạ bằng bao nhiêu kg?","en":"This treated 5 ta as 5 yen (50 kg). Since 1 ta is 100 kg, how many kg is 5 ta?"}},
            {"vi":"Sai dòng 4, vì 3 tạ 6 yến phải bằng 306 kg","en":"Wrong in row 4, because 3 ta 6 yen must equal 306 kg","loi":{"vi":"Cách này đổi 6 yến thành 6 kg. Con đổi riêng 3 tạ và 6 yến sang kg rồi cộng lại.","en":"This treated 6 yen as 6 kg. Convert 3 ta and 6 yen separately to kg, then add."}}],
          {"vi":"1 yến = 10 kg, 1 tạ = 100 kg, 1 tấn = 1 000 kg. Cả bốn dòng (40 kg, 700 kg, 2 500 kg, 360 kg) đều đổi đúng.","en":"1 yen = 10 kg, 1 ta = 100 kg, 1 tonne = 1 000 kg. All four conversions (40, 700, 2 500, 360 kg) are right."},
          {"loai":"bang","cot":[{"vi":"Đề bài","en":"Given"},{"vi":"Đổi ra kg","en":"In kg"}],"hang":[[{"vi":"4 yến","en":"4 yen"},"40 kg"],[{"vi":"7 tạ","en":"7 ta"},"700 kg"],[{"vi":"2 tấn 5 tạ","en":"2 t 5 ta"},"2 500 kg"],[{"vi":"3 tạ 6 yến","en":"3 ta 6 yen"},"360 kg"]],"alt":{"vi":"Bảng 4 dòng đổi sang kg: 4 yến = 40 kg; 7 tạ = 700 kg; 2 tấn 5 tạ = 2 500 kg; 3 tạ 6 yến = 360 kg.","en":"4-row conversion table: 4 yen = 40 kg; 7 ta = 700 kg; 2 t 5 ta = 2 500 kg; 3 ta 6 yen = 360 kg."}}),
        q("m4-ms-convert-tt10", "m4-mass-units", 1,
          {"vi":"Một kho có 2 tấn 4 tạ gạo (tức 2 400 kg). Nếu bác chủ kho xuất bớt 6 tạ gạo để giao cho cửa hàng, khối lượng gạo còn lại trong kho đổi thành bao nhiêu ki-lô-gam?","en":"A warehouse holds 2 tonnes 4 ta of rice (2 400 kg). If 6 ta of rice is shipped out, how many kilograms of rice remain?"},
          {"vi":"Còn lại 1 800 kg gạo","en":"1 800 kg of rice remains"},
          [{"vi":"Còn lại 2 340 kg gạo","en":"2 340 kg of rice remains","loi":{"vi":"Cách này đổi 6 tạ thành 60 kg (nhầm sang yến). 1 tạ bằng 100 kg, vậy 6 tạ bằng bao nhiêu kg?","en":"This converted 6 ta as 60 kg (like yen). Since 1 ta = 100 kg, how many kg is 6 ta?"}},
            {"vi":"Còn lại 3 000 kg gạo","en":"3 000 kg of rice remains","loi":{"vi":"Cách này cộng thêm 600 kg thay vì trừ đi. Xuất bớt gạo khỏi kho thì lượng gạo còn lại tăng hay giảm?","en":"This added 600 kg instead of subtracting. When rice is shipped out, does the stock rise or fall?"}},
            {"vi":"Còn lại 1 400 kg gạo","en":"1 400 kg of rice remains","loi":{"vi":"Con thử trừ lại 2 400 − 600 theo từng hàng trăm xem còn bao nhiêu trăm kg.","en":"Subtract 2 400 − 600 carefully by hundreds to check what remains."}}],
          {"vi":"Đổi 6 tạ = 600 kg. Khối lượng gạo còn lại trong kho là 2 400 − 600 = 1 800 kg (tức 1 tấn 8 tạ).","en":"Convert 6 ta = 600 kg. Remaining rice is 2 400 − 600 = 1 800 kg (1 tonne 8 ta)."}),
        q("m4-ms-compare-tt9", "m4-mass-units", 1,
          {"vi":"Cầu giới hạn 4 tấn (cả xe và hàng). Nhìn bảng, Quang cộng 2 tấn 6 tạ + 15 tạ = 4 tấn 1 tạ rồi kết luận xe qua an toàn. Nhận xét nào đúng?","en":"A bridge limit is 4 tonnes (truck plus cargo). From the table, Quang added 2 t 6 ta + 15 ta = 4 t 1 ta and said the truck can cross safely. Which comment is right?"},
          {"vi":"Sai, vì 4 tấn 1 tạ nặng hơn giới hạn 4 tấn","en":"Wrong, because 4 t 1 ta is over the 4-tonne limit"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy kiểm tra lại cả phép cộng khối lượng lẫn phép so sánh tổng vừa tìm được với giới hạn của cầu.","en":"Recheck both the mass addition and the comparison between the total mass and the bridge limit."}},
            {"vi":"Sai, vì tổng cả xe và hàng chỉ là 3 tấn 1 tạ","en":"Wrong, because truck and cargo together are only 3 t 1 ta","loi":{"vi":"Con đổi 15 tạ thành tấn và tạ rồi cộng lại với 2 tấn 6 tạ.","en":"Change 15 ta into tonnes and ta, then add 2 t 6 ta again."}},
            {"vi":"Sai, vì chỉ cần so hàng hoá với 4 tấn","en":"Wrong, because only the cargo is compared with 4 tonnes","loi":{"vi":"Đề bài ghi rõ giới hạn 4 tấn tính cho những gì? Khi xe đi qua cầu, cầu phải đỡ cả xe lẫn hàng chứ.","en":"What does the 4-tonne limit include? The bridge supports both the truck and its cargo."}}],
          {"vi":"Tổng khối lượng xe và hàng là 2 600 + 1 500 = 4 100 kg (4 tấn 1 tạ). Vì 4 100 kg nặng hơn 4 000 kg nên xe quá tải, không được qua cầu.","en":"Total mass is 2 600 + 1 500 = 4 100 kg (4 t 1 ta), which exceeds 4 000 kg, so the truck must not cross."},
          {"loai":"bang","cot":[{"vi":"Thành phần","en":"Part"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Xe rỗng","en":"Empty truck"},{"vi":"2 tấn 6 tạ","en":"2 t 6 ta"}],[{"vi":"Hàng hoá","en":"Cargo"},{"vi":"15 tạ","en":"15 ta"}],[{"vi":"Giới hạn cầu","en":"Bridge limit"},{"vi":"4 tấn","en":"4 tonnes"}]],"alt":{"vi":"Bảng 3 dòng: Xe rỗng 2 tấn 6 tạ; Hàng hoá 15 tạ; Giới hạn cầu 4 tấn.","en":"3-row table: Empty truck 2 t 6 ta; Cargo 15 ta; Bridge limit 4 tonnes."}}),
        q("m4-ms-compare-tt10", "m4-mass-units", 3,
          {"vi":"Biểu đồ ghi khối lượng lúa ba xe chở tới kho (giả sử). Nếu chuyển 2 tạ lúa từ Xe C sang Xe A thì điều nào đúng?","en":"The chart shows the rice three trucks carry to a store (made-up data). If 2 ta of rice moves from Truck C to Truck A, which is true?"},
          {"vi":"Xe A và Xe C bằng nhau, cùng nặng nhất (18 tạ)","en":"Truck A and Truck C tie as heaviest (18 ta)"},
          [{"vi":"Xe C vẫn nặng nhất với 20 tạ","en":"Truck C stays heaviest at 20 ta","loi":{"vi":"Xe C đã chuyển bớt 2 tạ sang Xe A rồi. Khối lượng trên Xe C còn lại bao nhiêu tạ?","en":"Truck C gave away 2 ta to Truck A. How many ta remain on Truck C?"}},
            {"vi":"Xe A nặng nhất, hơn Xe C đúng 2 tạ","en":"Truck A is heaviest, 2 ta over Truck C","loi":{"vi":"Con thử tính lại khối lượng mới của cả Xe A (16 + 2) và Xe C (20 − 2) rồi so sánh hai số đó.","en":"Recalculate both Truck A (16 + 2) and Truck C (20 − 2), then compare them."}},
            {"vi":"Cả ba xe đều nặng bằng nhau là 18 tạ","en":"All three trucks become equal at 18 ta","loi":{"vi":"Xe B có nhận thêm hay bớt đi tạ lúa nào không? Con kiểm tra lại khối lượng của Xe B.","en":"Did Truck B gain or lose any rice? Check Truck B's mass again."}}],
          {"vi":"Sau khi chuyển 2 tạ từ Xe C sang Xe A: Xe A thành 18 tạ, Xe C còn 18 tạ, Xe B vẫn 16 tạ. Xe A và Xe C cùng nặng nhất.","en":"After moving 2 ta: Truck A becomes 18 ta, Truck C becomes 18 ta, and Truck B stays 16 ta. Truck A and Truck C tie as heaviest."},
          {"loai":"cot","donVi":{"vi":"tạ","en":"ta"},"vach":4,"cot":[{"nhan":{"vi":"Xe A","en":"Truck A"},"so":16},{"nhan":{"vi":"Xe B","en":"Truck B"},"so":16},{"nhan":{"vi":"Xe C","en":"Truck C"},"so":20}],"alt":{"vi":"Biểu đồ cột đơn vị tạ: Xe A 16 tạ, Xe B 16 tạ, Xe C 20 tạ.","en":"Bar chart in ta: Truck A 16 ta, Truck B 16 ta, Truck C 20 ta."}})
      ]
    },
    {
      id: "toan4-tl-nhan-chia", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: nhân, chia với số có hai chữ số","en":"Maths 4 · Spot the slip, try a change: multiplying and dividing by two-digit numbers"}, goal: GOAL,
      levels: [
        lv("m4-x2-method", "Tách số và đặt tính nhân", "Splitting and column multiplication"),
        lv("m4-x2-apply", "Ước lượng và dùng phép nhân", "Estimating and using multiplication"),
        lv("m4-d2-trial", "Thử thương rồi chỉnh lại", "Trying and adjusting a quotient"),
        lv("m4-d2-apply", "Chia, thử lại và vận dụng", "Dividing, checking and applying")
      ],
      questions: [
        q("m4-x2-method-tt9", "m4-multiply-2digit", 0,
          {"vi":"Trang tính 34 × 26 bằng cách tách số theo sơ đồ dưới đây. Bài làm này đúng hay sai ở đâu?","en":"Trang calculated 34 × 26 by splitting the number as shown below. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 3, vì 34 × 20 phải viết là 68","en":"Wrong at step 3, because 34 × 20 should be 68","loi":{"vi":"Cách này quên nhân với hàng chục (20 thay vì 2). 34 × 2 là 68, vậy 34 × 20 gấp mấy lần 68?","en":"This forgets the tens value (20 instead of 2). Since 34 × 2 is 68, how many times 68 is 34 × 20?"}},
            {"vi":"Sai bước 2, vì 34 × 6 bằng 184 chứ không phải 204","en":"Wrong at step 2, because 34 × 6 is 184, not 204","loi":{"vi":"Cách này quên nhớ 2 từ 4 × 6 = 24 sang hàng chục. Con tính lại 30 × 6 cộng 4 × 6 xem.","en":"This forgets to carry 2 from 4 × 6 = 24. Recalculate 30 × 6 plus 4 × 6."}},
            {"vi":"Sai bước 4, vì 204 + 680 bằng 894","en":"Wrong at step 4, because 204 + 680 equals 894","loi":{"vi":"Con đặt tính cộng 204 và 680 theo từng hàng đơn vị, chục, trăm xem hàng chục có nhớ không.","en":"Line up 204 and 680 by place value to check whether the tens column carries."}}],
          {"vi":"Tách 26 = 20 + 6, tính 34 × 6 = 204 và 34 × 20 = 680, rồi cộng 204 + 680 = 884. Cả bốn bước đều chính xác.","en":"Splitting 26 = 20 + 6 gives 34 × 6 = 204 and 34 × 20 = 680, summing to 884. All four steps are right."},
          {"loai":"day","o":[{"vi":"Tách 26 = 20 + 6","en":"Split 26 = 20 + 6"},{"vi":"34 × 6 = 204","en":"34 × 6 = 204"},{"vi":"34 × 20 = 680","en":"34 × 20 = 680"},{"vi":"204 + 680 = 884","en":"204 + 680 = 884"}],"alt":{"vi":"Sơ đồ 4 bước: Tách 26 = 20 + 6; 34 × 6 = 204; 34 × 20 = 680; 204 + 680 = 884.","en":"4-step flow: Split 26 = 20 + 6; 34 × 6 = 204; 34 × 20 = 680; 204 + 680 = 884."}}),
        q("m4-x2-method-tt10", "m4-multiply-2digit", 2,
          {"vi":"Biết 27 × 14 = 378. Nếu tăng thừa số thứ hai thêm 10 (từ 14 lên 24) và giữ nguyên thừa số 27, tích mới tăng thêm bao nhiêu?","en":"Given 27 × 14 = 378. If the second factor increases by 10 (from 14 to 24) while 27 stays the same, how much does the product increase?"},
          {"vi":"Tăng thêm 270","en":"Increases by 270"},
          [{"vi":"Tăng thêm 10","en":"Increases by 10","loi":{"vi":"Cách này cộng thẳng 10 vào tích cũ. Thêm 10 ở thừa số thứ hai là thêm mấy lần số 27?","en":"This adds 10 straight to the old product. Adding 10 to the second factor adds how many groups of 27?"}},
            {"vi":"Tăng thêm 140","en":"Increases by 140","loi":{"vi":"Cách này lấy 14 nhân 10 thay vì lấy thừa số giữ nguyên nhân 10. Thừa số nào đang được nhân thêm 10 lần?","en":"This multiplies 14 by 10 instead of the unchanged factor. Which factor is repeated 10 more times?"}},
            {"vi":"Tăng gấp 10 lần tích cũ","en":"Becomes 10 times the old product","loi":{"vi":"Thừa số 14 chỉ cộng thêm 10 chứ không nhân gấp 10 lần. Con thử tính 27 × 24 rồi trừ 378 xem.","en":"14 only increases by 10, not multiplied by 10. Try computing 27 × 24 minus 378."}}],
          {"vi":"Tăng thừa số thứ hai thêm 10 nghĩa là lấy thêm 10 lần thừa số 27, nên tích tăng thêm 27 × 10 = 270 (từ 378 lên 648).","en":"Adding 10 to the second factor adds 10 more groups of 27, so the product increases by 27 × 10 = 270 (from 378 to 648)."}),
        q("m4-x2-apply-tt9", "m4-multiply-2digit", 2,
          {"vi":"Lớp đặt 28 suất ăn trưa, mỗi suất 35 nghìn đồng (giả sử). Long ước lượng xem 1 000 nghìn đồng có đủ không, như bảng. Con đồng ý với nhận xét nào?","en":"A class orders 28 lunches at 35 thousand dong each (made-up data). Long estimated whether 1 000 thousand dong is enough, as in the table. Which comment do you agree with?"},
          {"vi":"Sai dòng 3, vì 28 suất thật ra chỉ hết 980 nghìn đồng","en":"Wrong in row 3, because 28 lunches really cost only 980 thousand dong"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Làm tròn lên thì số ước lượng lớn hơn hay bé hơn số thật? Con nghĩ xem đã đủ để kết luận chưa.","en":"After rounding up, is the estimate more or less than the real cost? Is that enough to decide?"}},
            {"vi":"Sai dòng 1, vì 28 phải làm tròn thành 20","en":"Wrong in row 1, because 28 should round to 20","loi":{"vi":"Con xem trên tia số, 28 nằm gần 20 hơn hay gần 30 hơn.","en":"On a number line, is 28 nearer to 20 or to 30?"}},
            {"vi":"Sai dòng 2, vì 30 × 35 phải bằng 950","en":"Wrong in row 2, because 30 × 35 should be 950","loi":{"vi":"Con tính lại 3 × 35 (3 × 30 + 3 × 5) rồi viết thêm một chữ số 0 xem bằng bao nhiêu.","en":"Recalculate 3 × 35 (3 × 30 + 3 × 5) and append a zero."}}],
          {"vi":"Long làm tròn 28 lên 30 nên 1 050 lớn hơn số tiền thật. Tính đúng: 28 × 35 = 980 nghìn đồng, ít hơn 1 000 nghìn đồng, vậy vẫn đủ tiền.","en":"Long rounded 28 up to 30, so 1 050 is more than the real cost. Exactly, 28 × 35 = 980 thousand dong, less than 1 000 thousand, so there is enough."},
          {"loai":"bang","cot":[{"vi":"Bước","en":"Step"},{"vi":"Cách làm","en":"Work"}],"hang":[[{"vi":"Làm tròn","en":"Round"},"28 → 30"],[{"vi":"Nhân nhẩm","en":"Multiply"},"30×35 = 1 050"],[{"vi":"Kết luận","en":"Result"},{"vi":"Thiếu tiền","en":"Not enough"}]],"alt":{"vi":"Bảng 3 dòng: Làm tròn 28 thành 30; Nhân nhẩm 30 × 35 = 1 050; Kết luận Thiếu tiền.","en":"3-row table: Round 28 to 30; Multiply 30 × 35 = 1 050; Result Not enough."}}),
        q("m4-x2-apply-tt10", "m4-multiply-2digit", 0,
          {"vi":"Một hội trường có 18 hàng ghế, mỗi hàng 24 chỗ nên có tất cả 432 chỗ ngồi. Nếu trường kê thêm 2 hàng ghế mới giống hệt như thế, tổng số chỗ ngồi đổi thế nào?","en":"A hall has 18 rows of 24 seats, making 432 seats in all. If the school adds 2 more identical rows, how does the total number of seats change?"},
          {"vi":"Tăng thêm 48 chỗ, lên thành 480 chỗ","en":"Increases by 48 seats, up to 480 seats"},
          [{"vi":"Tăng thêm 36 chỗ, lên thành 468 chỗ","en":"Increases by 36 seats, up to 468 seats","loi":{"vi":"Cách này lấy 2 nhân số hàng cũ (18) thay vì số ghế mỗi hàng. Mỗi hàng mới có bao nhiêu chỗ ngồi?","en":"This multiplies 2 by the old row count (18) instead of seats per row. How many seats are in each new row?"}},
            {"vi":"Tăng gấp đôi thành 864 chỗ","en":"Doubles to 864 seats","loi":{"vi":"Thêm 2 hàng ghế khác với gấp đôi số hàng ghế. Con thử tính số chỗ của riêng 2 hàng mới.","en":"Adding 2 rows is not doubling all rows. Calculate the seats in just the 2 new rows."}},
            {"vi":"Tăng thêm 26 chỗ, lên thành 458 chỗ","en":"Increases by 26 seats, up to 458 seats","loi":{"vi":"Cách này cộng 24 + 2 thay vì nhân. Hai hàng, mỗi hàng 24 chỗ thì tổng chỗ mới là bao nhiêu?","en":"This adds 24 + 2 instead of multiplying. How many seats are in 2 rows of 24?"}}],
          {"vi":"Mỗi hàng có 24 chỗ nên thêm 2 hàng là thêm 24 × 2 = 48 chỗ. Tổng số chỗ tăng từ 432 lên 432 + 48 = 480 chỗ (20 × 24 = 480).","en":"Each row has 24 seats, so 2 extra rows add 24 × 2 = 48 seats, raising the total from 432 to 480 (20 × 24)."}),
        q("m4-d2-trial-tt9", "m4-divide-2digit", 3,
          {"vi":"Tuấn ước lượng thương cho phép chia 256 : 38 theo sơ đồ dưới đây. Bài làm này đúng hay sai ở đâu?","en":"Tuan estimated the quotient for 256 : 38 as shown below. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 4, vì dư 28 bé hơn 38 nên thương 6 là đúng","en":"Wrong at step 4, because 28 is less than 38, so 6 is right"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy kiểm tra từng bước thử thương và đối chiếu điều kiện của số dư với số chia trong phép chia.","en":"Check each trial step and compare the remainder condition with the divisor in division."}},
            {"vi":"Sai bước 1, vì phải làm tròn 38 xuống thành 30","en":"Wrong at step 1, because 38 must round down to 30","loi":{"vi":"38 gần 40 hay gần 30 hơn? Khi làm tròn đến hàng chục, chữ số hàng đơn vị là 8 thì làm tròn lên hay xuống?","en":"Is 38 closer to 40 or 30? With ones digit 8, do we round up or down?"}},
            {"vi":"Sai bước 3, vì 38 × 6 bằng 218 chứ không phải 228","en":"Wrong at step 3, because 38 × 6 is 218, not 228","loi":{"vi":"Con tính 30 × 6 và 8 × 6 rồi cộng lại.","en":"Work out 30 × 6 and 8 × 6, then add."}}],
          {"vi":"Ta có 38 × 6 = 228 và số dư 256 − 228 = 28. Vì 28 bé hơn số chia 38 nên thương 6 đã đúng, không được giảm xuống 5.","en":"38 × 6 = 228 leaves remainder 28. Since 28 is smaller than divisor 38, quotient 6 is already right and must not be lowered to 5."},
          {"loai":"day","o":[{"vi":"Làm tròn 38 thành 40","en":"Round 38 to 40"},{"vi":"Thử 6 (40 × 6 = 240)","en":"Try 6 (40 × 6 = 240)"},{"vi":"Tính 38 × 6 = 228","en":"Compute 38 × 6 = 228"},{"vi":"Dư 28, giảm thương còn 5","en":"Rem 28, lower to 5"}],"alt":{"vi":"Sơ đồ 4 bước: Làm tròn 38 thành 40; Thử thương 6 (40 × 6 = 240); Tính 38 × 6 = 228; Dư 256 − 228 = 28, giảm thương còn 5.","en":"4-step flow: Round 38 to 40; Try 6 (40 × 6 = 240); Compute 38 × 6 = 228; Rem 256 − 228 = 28, lower to 5."}}),
        q("m4-d2-trial-tt10", "m4-divide-2digit", 1,
          {"vi":"Biết 288 : 24 = 12. Nếu gấp đôi cả số bị chia (thành 576) lẫn số chia (thành 48) thì thương mới đổi thế nào?","en":"Given 288 : 24 = 12. If both the dividend (to 576) and the divisor (to 48) are doubled, how does the quotient change?"},
          {"vi":"Vẫn giữ nguyên là 12","en":"Stays the same at 12"},
          [{"vi":"Tăng gấp đôi lên thành 24","en":"Doubles to 24","loi":{"vi":"Cách này chỉ nhớ số bị chia gấp đôi mà quên số chia cũng gấp đôi. Con thử so 12 : 4 với 24 : 8.","en":"This remembers the doubled dividend but forgets the doubled divisor. Test with 12 : 4 versus 24 : 8."}},
            {"vi":"Giảm một nửa xuống còn 6","en":"Halves to 6","loi":{"vi":"Cách này chỉ xét số chia gấp đôi mà quên số bị chia cũng gấp đôi. Con thử nhân ngược 48 × 6 xem có bằng 576 không.","en":"This looks only at the doubled divisor. Multiply back 48 × 6 to see whether it equals 576."}},
            {"vi":"Tăng gấp 4 lần lên thành 48","en":"Becomes 4 times larger, reaching 48","loi":{"vi":"Khi chia 24 cái kẹo cho 6 bạn rồi chia 48 cái kẹo cho 12 bạn, mỗi bạn nhận nhiều hơn hay như cũ?","en":"When sharing 24 sweets among 6 children versus 48 sweets among 12 children, does each get more or the same?"}}],
          {"vi":"Khi cùng gấp đôi số bị chia và số chia thì thương không đổi: 576 : 48 = 12 (thử lại 48 × 12 = 576).","en":"Doubling both dividend and divisor keeps the quotient unchanged: 576 : 48 = 12 (check: 48 × 12 = 576)."}),
        q("m4-d2-apply-tt9", "m4-divide-2digit", 1,
          {"vi":"Trường đưa 310 học sinh đi tham quan, mỗi xe chở tối đa 36 học sinh. Nam tính số xe cần thuê theo sơ đồ. Con đồng ý với nhận xét nào?","en":"A school takes 310 pupils on a trip, with each bus holding up to 36 pupils. Nam found the buses needed as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 4, vì 22 bạn còn lại cần thêm 1 xe","en":"Wrong at step 4, because the 22 pupils left need 1 more bus"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con hãy rà lại cả phép tính lẫn ý nghĩa thực tế của từng bước khi thuê xe chở học sinh đi tham quan.","en":"Review both the arithmetic and the real-life meaning of every step when hiring buses for pupils."}},
            {"vi":"Sai bước 2, vì 36 × 8 bằng 268 chứ không phải 288","en":"Wrong at step 2, because 36 × 8 is 268, not 288","loi":{"vi":"Con tính 30 × 8 và 6 × 8 rồi cộng lại.","en":"Work out 30 × 8 and 6 × 8, then add."}},
            {"vi":"Sai bước 3, vì 310 − 288 bằng 32 bạn","en":"Wrong at step 3, because 310 − 288 equals 32 pupils","loi":{"vi":"Con thử cộng ngược 288 + 32 và 288 + 22 xem số nào ra đúng 310.","en":"Add back 288 + 32 and 288 + 22 to see which equals 310."}}],
          {"vi":"8 xe chỉ chở được 36 × 8 = 288 học sinh, còn dư 22 học sinh chưa có xe. Để tất cả đều đi được, phải thuê thêm 1 xe nữa là 9 xe.","en":"8 buses carry only 288 pupils, leaving 22 behind. One more bus is needed so everyone goes, making 9 buses."},
          {"loai":"day","o":[{"vi":"Tính 310 : 36","en":"Compute 310 : 36"},{"vi":"36 × 8 = 288","en":"36 × 8 = 288"},{"vi":"Dư: 310 − 288 = 22","en":"Left: 310 − 288 = 22"},{"vi":"Bỏ dư, thuê 8 xe","en":"Drop remainder, hire 8 buses"}],"alt":{"vi":"Sơ đồ 4 bước: Tính 310 : 36; 36 × 8 = 288; Còn dư 310 − 288 = 22 bạn; Bỏ dư, thuê 8 xe.","en":"4-step flow: Compute 310 : 36; 36 × 8 = 288; 22 pupils remain; Drop remainder, hire 8 buses."}}),
        q("m4-d2-apply-tt10", "m4-divide-2digit", 3,
          {"vi":"Xưởng đóng 360 hộp sữa vào các thùng giống nhau, mỗi thùng 24 hộp nên đóng vừa khít 15 thùng. Nếu đổi sang loại thùng nhỏ hơn chỉ chứa 12 hộp một thùng, số thùng cần dùng đổi thế nào?","en":"A factory packs 360 milk cartons into 15 full boxes of 24. If it switches to smaller boxes holding 12 cartons each, how does the number of boxes change?"},
          {"vi":"Tăng gấp đôi lên 30 thùng","en":"Doubles to 30 boxes"},
          [{"vi":"Giảm bớt 12 thùng, còn 3 thùng","en":"Drops by 12 boxes to 3 boxes","loi":{"vi":"Cách này lấy 15 trừ 12. Mỗi thùng đựng ít hộp hơn thì cần nhiều thùng hơn hay ít thùng hơn?","en":"This takes 12 from 15. If each box holds fewer cartons, are more boxes or fewer boxes needed?"}},
            {"vi":"Tăng thêm 12 thùng thành 27 thùng","en":"Increases by 12 boxes to 27 boxes","loi":{"vi":"Cách này cộng hiệu 24 − 12 vào số thùng cũ. Con thử chia thẳng 360 : 12 xem ra bao nhiêu thùng.","en":"This adds 24 − 12 to the old box count. Divide 360 : 12 directly to check."}},
            {"vi":"Vẫn giữ nguyên 15 thùng vì số hộp sữa không đổi","en":"Stays 15 boxes because the carton count did not change","loi":{"vi":"Con tính xem 15 thùng nhỏ đựng được mấy hộp, rồi so với 360 hộp.","en":"Work out how many cartons 15 small boxes hold, then compare with 360."}}],
          {"vi":"Tổng số hộp giữ nguyên 360, sức chứa mỗi thùng giảm một nửa (24 xuống 12) nên số thùng tăng gấp đôi: 360 : 12 = 30 thùng.","en":"With 360 cartons fixed and box capacity halved (24 to 12), the number of boxes doubles: 360 : 12 = 30 boxes."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4TimLoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
