/* Bộ luyện Toán 2 tìm chỗ nhầm và đổi một dữ kiện, phần 1: 8 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-tim-loi.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="24" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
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

  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan2TimLoi1Drills = [
    {
      id: "toan2-tl-qua-10", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: qua 10 và hơn kém","en":"Maths 2 · Find the mistake, change one thing: past 10, more and fewer"}, goal: GOAL,
      levels: [
        lv("m2-a20-add", "Cộng qua 10", "Adding across 10"),
        lv("m2-a20-sub", "Trừ qua 10", "Subtracting across 10"),
        lv("m2-ml-find", "Nhiều hơn thì cộng, ít hơn thì trừ", "More: add. Fewer: subtract"),
        lv("m2-ml-who", "Xem ai nhiều hơn, hơn mấy", "Who has more, and how many more")
      ],
      questions: [
        q("m2-a20-add-tt9", "m2-add-sub-20", 1,
          {"vi":"Na tính 8 + 5 theo ba bước như hình. Con xem lại, thấy thế nào?","en":"Na works out 8 + 5 in three steps, as shown. Check the steps. What do you think?"},
          {"vi":"Nhầm ở bước 3","en":"Step 3 has a mistake"},
          [{"vi":"Đúng hết, không nhầm","en":"All right, no mistake","loi":{"vi":"Con tự làm lại từng bước rồi so với hình.","en":"Work through each step yourself, then compare."}},
            {"vi":"Nhầm ở bước 2","en":"Step 2 has a mistake","loi":{"vi":"Con xoè 8 ngón tay rồi thêm 2 ngón xem được mấy.","en":"Hold up 8 fingers, then 2 more. How many is that?"}}],
          {"vi":"Tách 5 thành 2 và 3 thì còn phải cộng 3: 10 + 3 = 13. Na lại cộng 2.","en":"5 splits into 2 and 3, so there are 3 left to add: 10 + 3 = 13. Na added 2."},
          {"loai":"day","o":[{"vi":"1. Tách 5=2+3","en":"1. Split 5=2+3"},{"vi":"2. Đủ 10: 8+2=10","en":"2. Make 10: 8+2=10"},{"vi":"3. Cộng: 10+2=12","en":"3. Add: 10+2=12"}],"alt":{"vi":"Ba bước của Na: tách 5 = 2 + 3; 8 + 2 = 10; 10 + 2 = 12.","en":"Na’s three steps: split 5 = 2 + 3; 8 + 2 = 10; 10 + 2 = 12."}}),
        q("m2-a20-add-tt10", "m2-add-sub-20", 0,
          {"vi":"Khay có 9 ô màu. Thêm 4 ô thì được 13. Nếu thêm 5 ô thì được mấy?","en":"9 squares are coloured. Colour 4 more and you get 13. What if you colour 5 more?"},
          {"vi":"Tăng 1, được 14","en":"1 more: 14"},
          [{"vi":"Tăng 2, được 15","en":"2 more: 15","loi":{"vi":"Số ô tô thêm đổi từ 4 thành 5, tức là hơn mấy ô?","en":"You go from 4 more to 5 more. How many extra squares is that?"}},
            {"vi":"Không đổi, vẫn 13","en":"No change: 13","loi":{"vi":"Tô thêm nhiều ô hơn thì số ô màu có giữ nguyên không?","en":"If you colour more squares, can the number stay the same?"}}],
          {"vi":"Thêm 5 nhiều hơn thêm 4 là 1 ô, nên tổng cũng tăng 1: 13 + 1 = 14.","en":"Adding 5 is 1 more than adding 4, so the total goes up by 1: 13 + 1 = 14."},
          {"loai":"luoi","dong":["#####","####."],"alt":{"vi":"Khay mười ô có 9 ô màu và 1 ô trắng.","en":"A ten-frame with 9 coloured squares and 1 white one."}}),
        q("m2-a20-sub-tt9", "m2-add-sub-20", 2,
          {"vi":"Huy tính 14 − 6 theo ba bước như hình. Con xem lại, thấy thế nào?","en":"Huy works out 14 − 6 in three steps, as shown. Check the steps. What do you think?"},
          {"vi":"Đúng hết, không nhầm","en":"All right, no mistake"},
          [{"vi":"Nhầm ở bước 1","en":"Step 1 has a mistake","loi":{"vi":"Con gộp 4 với 2 xem có được 6 không.","en":"Put 4 and 2 together. Do you get 6?"}},
            {"vi":"Nhầm ở bước 2","en":"Step 2 has a mistake","loi":{"vi":"Con đếm lùi 4 bước từ 14 xem dừng ở số mấy.","en":"Count back 4 from 14. Where do you stop?"}}],
          {"vi":"14 bớt 4 còn 10, bớt tiếp 2 còn 8. Cả ba bước đều đúng.","en":"14 take away 4 is 10, then 2 more leaves 8. All three steps are right."},
          {"loai":"day","o":[{"vi":"1. Tách 6=4+2","en":"1. Split 6=4+2"},{"vi":"2. Về 10: 14−4=10","en":"2. To 10: 14−4=10"},{"vi":"3. Bớt: 10−2=8","en":"3. Less: 10−2=8"}],"alt":{"vi":"Ba bước của Huy: tách 6 = 4 + 2; 14 − 4 = 10; 10 − 2 = 8.","en":"Huy’s three steps: split 6 = 4 + 2; 14 − 4 = 10; 10 − 2 = 8."}}),
        q("m2-a20-sub-tt10", "m2-add-sub-20", 2,
          {"vi":"Có 15 ô màu. Xoá 7 ô thì còn 8. Nếu xoá 9 ô thì còn mấy?","en":"There are 15 coloured squares. Rub out 7 and 8 are left. What if you rub out 9?"},
          {"vi":"Bớt 2, còn 6","en":"2 fewer: 6"},
          [{"vi":"Tăng 2, còn 10","en":"2 more: 10","loi":{"vi":"Xoá nhiều hơn thì số ô còn lại nhiều lên hay ít đi?","en":"If you rub out more, are there more left or fewer?"}},
            {"vi":"Vẫn còn 8","en":"Still 8","loi":{"vi":"Con thử xoá thêm 2 ô nữa trong 8 ô còn lại.","en":"Try rubbing out 2 more of the 8 that are left."}}],
          {"vi":"Xoá 9 nhiều hơn xoá 7 là 2 ô, nên còn ít đi 2: 8 − 2 = 6.","en":"Rubbing out 9 is 2 more than 7, so 2 fewer are left: 8 − 2 = 6."},
          {"loai":"luoi","dong":["#####","#####","#####"],"alt":{"vi":"Ba hàng, mỗi hàng 5 ô màu.","en":"Three rows of 5 coloured squares."}}),
        q("m2-ml-find-tt9", "m2-more-less", 0,
          {"vi":"Minh có 11 tem, ít hơn Lan 6 tem. Bi tìm số tem của Lan như hình. Đúng chưa?","en":"Minh has 11 stamps, 6 fewer than Lan. Bi finds Lan’s stamps as shown. Is it right?"},
          {"vi":"Nhầm ở bước 2","en":"Step 2 has a mistake"},
          [{"vi":"Đúng hết, không nhầm","en":"All right, no mistake","loi":{"vi":"Theo bước 3 thì Lan có nhiều tem hơn Minh không? Con so lại với đề.","en":"Look at step 3. Does Lan have more than Minh? Compare with the question."}},
            {"vi":"Nhầm ở bước 1","en":"Step 1 has a mistake","loi":{"vi":"Minh ít hơn Lan. Vậy ai có nhiều tem hơn?","en":"Minh has fewer than Lan. So who has more?"}}],
          {"vi":"Lan nhiều hơn Minh 6 tem nên phải cộng: 11 + 6 = 17 tem.","en":"Lan has 6 more than Minh, so you add: 11 + 6 = 17 stamps."},
          {"loai":"day","o":[{"vi":"1. Lan hơn Minh 6","en":"1. Lan has 6 more"},{"vi":"2. Tính: 11−6=5","en":"2. Sum: 11−6=5"},{"vi":"3. Lan có 5 tem","en":"3. Lan has 5"}],"alt":{"vi":"Ba bước của Bi: Lan hơn Minh 6; 11 − 6 = 5; Lan có 5 tem.","en":"Bi’s three steps: Lan has 6 more; 11 − 6 = 5; Lan has 5 stamps."}}),
        q("m2-ml-find-tt10", "m2-more-less", 1,
          {"vi":"Đỏ có 6 khối, xanh có 10 khối. Thêm cho mỗi bên 3 khối thì bên nào hơn mấy?","en":"Red has 6 blocks and blue has 10. Each gets 3 more. Now who has more, and by how many?"},
          {"vi":"Xanh vẫn hơn 4","en":"Blue, still by 4"},
          [{"vi":"Xanh hơn tới 7","en":"Blue, by 7 now","loi":{"vi":"Bên đỏ cũng được thêm 3 khối. Con so lại hai số mới nhé.","en":"Red gets 3 more too. Compare the two new numbers."}},
            {"vi":"Hai bên bằng nhau","en":"They are equal","loi":{"vi":"Con cộng thêm 3 cho mỗi bên rồi xem hai số có bằng nhau không.","en":"Add 3 to each side. Are the two numbers the same?"}}],
          {"vi":"Đỏ có 9, xanh có 13. Hai bên cùng thêm 3 nên xanh vẫn hơn 4 khối.","en":"Red has 9 and blue has 13. Both got 3 more, so blue still has 4 more."},
          {"loai":"cot","donVi":{"vi":"khối","en":"blocks"},"vach":2,"cot":[{"nhan":{"vi":"Đỏ","en":"Red"},"so":6},{"nhan":{"vi":"Xanh","en":"Blue"},"so":10}],"alt":{"vi":"Biểu đồ cột: đỏ 6 khối, xanh 10 khối.","en":"Bar chart: red 6 blocks, blue 10 blocks."}}),
        q("m2-ml-who-tt9", "m2-more-less", 1,
          {"vi":"An có 8 ngôi sao, Hà có 6 ngôi sao. Bi so hai bạn rồi ghi như bảng. Đúng chưa?","en":"An has 8 stars and Ha has 6. Bi compares them and fills in the table. Is it right?"},
          {"vi":"Nhầm ở dòng 3","en":"Row 3 has a mistake"},
          [{"vi":"Đúng hết, không nhầm","en":"All right, no mistake","loi":{"vi":"Con ghép từng cặp sao của hai bạn rồi đếm số sao thừa ra.","en":"Pair up their stars, then count the spare ones."}},
            {"vi":"Nhầm ở dòng 1","en":"Row 1 has a mistake","loi":{"vi":"Con so 8 với 6 xem bạn nào có nhiều sao.","en":"Compare 8 and 6. Who has more stars?"}}],
          {"vi":"An hơn Hà 8 − 6 = 2 sao, không phải 3 sao.","en":"An has 8 − 6 = 2 more stars than Ha, not 3."},
          {"loai":"bang","cot":[{"vi":"So sánh","en":"Compare"},{"vi":"Bi ghi","en":"Bi wrote"}],"hang":[[{"vi":"Nhiều hơn","en":"More"},{"vi":"An","en":"An"}],[{"vi":"Ít hơn","en":"Fewer"},{"vi":"Hà","en":"Ha"}],[{"vi":"Hơn kém","en":"Difference"},{"vi":"3 sao","en":"3 stars"}]],"alt":{"vi":"Bảng của Bi: nhiều hơn là An, ít hơn là Hà, hơn kém 3 sao.","en":"Bi’s table: An has more, Ha has fewer, the difference is 3 stars."}}),
        q("m2-ml-who-tt10", "m2-more-less", 0,
          {"vi":"Tranh cho biết số bánh bán được. Nếu thứ Hai bán thêm 5 cái nữa thì hai ngày thế nào?","en":"The pictogram shows cakes sold. If Monday sells 5 more, how do the days compare?"},
          {"vi":"Thứ Hai hơn 5 cái","en":"Monday has 5 more"},
          [{"vi":"Thứ Hai hơn 1 cái","en":"Monday has 1 more","loi":{"vi":"Con xem mỗi hình tròn trong tranh là mấy cái bánh.","en":"Check how many real cakes each circle stands for."}},
            {"vi":"Hai ngày bằng nhau","en":"They are still equal","loi":{"vi":"Lúc đầu hai ngày thế nào? Một ngày thêm thì sao?","en":"How were the two days at first? What if only one goes up?"}}],
          {"vi":"Lúc đầu mỗi ngày bán 15 cái. Thứ Hai thêm 5 cái nên hơn thứ Ba 5 cái.","en":"At first each day sold 15. Monday sells 5 more, so Monday has 5 more than Tuesday."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"cái bánh","en":"cakes"},"hang":[{"nhan":{"vi":"Thứ Hai","en":"Monday"},"soHinh":3},{"nhan":{"vi":"Thứ Ba","en":"Tuesday"},"soHinh":3}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 5 cái bánh: thứ Hai 3 hình, thứ Ba 3 hình.","en":"Pictogram, each icon is 5 cakes: Monday 3 icons, Tuesday 3 icons."}})
      ]
    },
    {
      id: "toan2-tl-co-nho", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: có nhớ, cân và rót","en":"Maths 2 · Find the mistake, change one thing: carrying, kg and litres"}, goal: GOAL,
      levels: [
        lv("m2-a100-add", "Cộng có nhớ", "Adding with a carry"),
        lv("m2-a100-sub", "Trừ có nhớ", "Subtracting by swapping a ten"),
        lv("m2-kl-mass", "Cân và ki-lô-gam", "Balance and kilograms"),
        lv("m2-kl-litre", "Đo nước bằng lít", "Measuring water in litres")
      ],
      questions: [
        q("m2-a100-add-tt9", "m2-add-sub-100", 2,
          {"vi":"Tú tính 36 + 27 rồi ghi như bảng. Con xem lại, thấy thế nào?","en":"Tu works out 36 + 27 and fills in the table. Check it. What do you think?"},
          {"vi":"Nhầm ở dòng 1","en":"Row 1 has a mistake"},
          [{"vi":"Đúng hết, không nhầm","en":"All right, no mistake","loi":{"vi":"Con đặt tính 36 + 27 ra giấy rồi so từng dòng.","en":"Write out 36 + 27 yourself and compare each row."}},
            {"vi":"Nhầm ở dòng 2","en":"Row 2 has a mistake","loi":{"vi":"Hàng chục có thêm 1 chục nhớ sang. Con cộng lại xem được mấy chục.","en":"The tens get 1 extra ten. Add them again. How many tens?"}}],
          {"vi":"6 + 7 = 13, viết 3 nhớ 1. Vậy 36 + 27 = 63.","en":"6 + 7 = 13, so write 3 and carry 1. That makes 36 + 27 = 63."},
          {"loai":"bang","cot":[{"vi":"Bước","en":"Step"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"Đơn vị","en":"Ones"},{"vi":"6+7=12","en":"6+7=12"}],[{"vi":"Chục","en":"Tens"},{"vi":"3+2+1=6","en":"3+2+1=6"}],[{"vi":"Ghép lại","en":"Together"},{"vi":"62","en":"62"}]],"alt":{"vi":"Bảng của Tú: đơn vị 6 + 7 = 12; chục 3 + 2 + 1 = 6; ghép lại 62.","en":"Tu’s table: ones 6 + 7 = 12; tens 3 + 2 + 1 = 6; together 62."}}),
        q("m2-a100-add-tt10", "m2-add-sub-100", 2,
          {"vi":"Biết 48 + 25 = 73, có nhớ 1 chục. Đổi 25 thành 21 thì kết quả thế nào?","en":"You know 48 + 25 = 73, carrying 1 ten. What if 25 becomes 21?"},
          {"vi":"Không nhớ, được 69","en":"No carrying: 69"},
          [{"vi":"Vẫn nhớ, được 79","en":"Still carry: 79","loi":{"vi":"Con cộng 8 với 1 xem có đủ 10 để nhớ không.","en":"Add 8 and 1. Is it enough to make a ten?"}},
            {"vi":"Không đổi, vẫn 73","en":"No change: 73","loi":{"vi":"21 ít hơn 25. Cộng số bé hơn thì kết quả có giữ nguyên không?","en":"21 is less than 25. Can the total stay the same?"}}],
          {"vi":"8 + 1 = 9, chưa đủ 10 nên không nhớ. 48 + 21 = 69.","en":"8 + 1 = 9, not enough for a ten, so there is no carrying. 48 + 21 = 69."}),
        q("m2-a100-sub-tt9", "m2-add-sub-100", 0,
          {"vi":"Vân tính 62 − 28 rồi ghi như bảng. Con xem lại, thấy thế nào?","en":"Van works out 62 − 28 and fills in the table. Check it. What do you think?"},
          {"vi":"Nhầm ở dòng 1","en":"Row 1 has a mistake"},
          [{"vi":"Đúng hết, không nhầm","en":"All right, no mistake","loi":{"vi":"Con đặt tính 62 − 28 ra giấy rồi so từng dòng.","en":"Write out 62 − 28 yourself and compare each row."}},
            {"vi":"Nhầm ở dòng 2","en":"Row 2 has a mistake","loi":{"vi":"Đã đổi 1 chục sang hàng đơn vị. Con xem còn mấy chục để bớt 2 chục.","en":"1 ten has moved to the ones. How many tens are left to take 2 from?"}}],
          {"vi":"12 − 8 = 4, không phải 5. Vậy 62 − 28 = 34.","en":"12 − 8 = 4, not 5. So 62 − 28 = 34."},
          {"loai":"bang","cot":[{"vi":"Bước","en":"Step"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"Đơn vị","en":"Ones"},{"vi":"12−8=5","en":"12−8=5"}],[{"vi":"Chục","en":"Tens"},{"vi":"5−2=3","en":"5−2=3"}],[{"vi":"Ghép lại","en":"Together"},{"vi":"35","en":"35"}]],"alt":{"vi":"Bảng của Vân: đơn vị 12 − 8 = 5; chục 5 − 2 = 3; ghép lại 35.","en":"Van’s table: ones 12 − 8 = 5; tens 5 − 2 = 3; together 35."}}),
        q("m2-a100-sub-tt10", "m2-add-sub-100", 1,
          {"vi":"Biết 54 − 19 = 35. Thêm 1 vào cả hai số thành 55 − 20 thì được mấy?","en":"You know 54 − 19 = 35. Add 1 to both numbers: 55 − 20. What do you get?"},
          {"vi":"Không đổi, vẫn 35","en":"No change: 35"},
          [{"vi":"Tăng 1, được 36","en":"1 more: 36","loi":{"vi":"Số bớt đi cũng nhiều thêm 1. Con tính 55 − 20 thử xem.","en":"You also take away 1 more. Work out 55 − 20."}},
            {"vi":"Bớt 1, còn 34","en":"1 less: 34","loi":{"vi":"Con lấy 5 chục bớt 2 chục, rồi xem hàng đơn vị còn mấy.","en":"Take 2 tens from 5 tens, then look at the ones."}}],
          {"vi":"Thêm 1 rồi lại bớt thêm 1 nên hiệu không đổi: 55 − 20 = 35.","en":"You add 1, then take 1 more away, so the answer stays the same: 55 − 20 = 35."}),
        q("m2-kl-mass-tt9", "m2-kg-litre", 1,
          {"vi":"Bi đoán cân nặng của ba thứ rồi ghi vào bảng. Con xem lại, thấy thế nào?","en":"Bi guesses the mass of three things and fills in the table. What do you think?"},
          {"vi":"Nhầm ở dòng 2","en":"Row 2 has a mistake"},
          [{"vi":"Đúng hết, không nhầm","en":"All right, no mistake","loi":{"vi":"Con cầm thử từng thứ, hoặc nhớ lại xem thứ nào nhẹ, thứ nào nặng.","en":"Hold each thing, or remember which is light and which is heavy."}},
            {"vi":"Nhầm ở dòng 3","en":"Row 3 has a mistake","loi":{"vi":"Con nghĩ xem bế một con gà lớn có thấy nặng tay không.","en":"Think of holding a big hen. Does it feel heavy?"}}],
          {"vi":"Một quả trứng rất nhẹ, phải nhiều quả mới được 1 kg.","en":"One egg is very light. It takes many eggs to make 1 kg."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Thing"},{"vi":"Bi đoán","en":"Bi’s guess"}],"hang":[[{"vi":"Túi gạo","en":"Rice bag"},{"vi":"5 kg","en":"5 kg"}],[{"vi":"Quả trứng","en":"One egg"},{"vi":"2 kg","en":"2 kg"}],[{"vi":"Con gà","en":"A hen"},{"vi":"2 kg","en":"2 kg"}]],"alt":{"vi":"Bảng của Bi: túi gạo 5 kg, quả trứng 2 kg, con gà 2 kg.","en":"Bi’s table: rice bag 5 kg, one egg 2 kg, a hen 2 kg."}}),
        q("m2-kl-mass-tt10", "m2-kg-litre", 0,
          {"vi":"Cân thăng bằng, mỗi đĩa có 2 quả dưa như nhau. Chuyển 1 quả từ đĩa trái sang đĩa phải thì sao?","en":"The balance is level with 2 equal melons on each side. Move 1 from left to right. What happens?"},
          {"vi":"Đĩa phải hạ xuống","en":"The right side drops"},
          [{"vi":"Đĩa trái hạ xuống","en":"The left side drops","loi":{"vi":"Con đếm lại số dưa ở mỗi đĩa. Đĩa nặng hơn thì hạ hay nâng?","en":"Count the melons on each side. Does the heavier side go down or up?"}},
            {"vi":"Cân vẫn thăng bằng","en":"It stays level","loi":{"vi":"Bây giờ mỗi đĩa có mấy quả dưa? Con đếm thử nhé.","en":"How many melons are on each side now? Count them."}}],
          {"vi":"Đĩa trái còn 1 quả, đĩa phải có 3 quả. Đĩa phải nặng hơn nên hạ xuống.","en":"The left has 1 melon and the right has 3. The right is heavier, so it drops."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"quả dưa","en":"melon"},"hang":[{"nhan":{"vi":"Đĩa trái","en":"Left"},"soHinh":2},{"nhan":{"vi":"Đĩa phải","en":"Right"},"soHinh":2}],"alt":{"vi":"Biểu đồ tranh: đĩa trái 2 quả dưa, đĩa phải 2 quả dưa.","en":"Pictogram: 2 melons on the left, 2 melons on the right."}}),
        q("m2-kl-litre-tt9", "m2-kg-litre", 2,
          {"vi":"Bi rót hết nước ở hai bình vào xô trống. Bi nói: “Xô có 7 lít.” Đúng chưa?","en":"Bi pours all the water from both jugs into an empty bucket. Bi says: “It holds 7 litres.” Is that right?"},
          {"vi":"Đúng, xô có 7 lít","en":"Yes, 7 litres"},
          [{"vi":"Sai, chỉ có 4 lít","en":"No, only 4 litres","loi":{"vi":"Bi rót một bình hay cả hai bình?","en":"Did Bi pour one jug or both?"}},
            {"vi":"Sai, chỉ có 1 lít","en":"No, only 1 litre","loi":{"vi":"Rót chung vào xô thì gộp lại hay bớt đi?","en":"When you pour both in, do you join them or take away?"}}],
          {"vi":"Bình A có 3 lít, bình B có 4 lít. Rót chung thì được 3 + 4 = 7 lít.","en":"Jug A has 3 litres and jug B has 4. Together that is 3 + 4 = 7 litres."},
          {"loai":"cot","donVi":{"vi":"lít","en":"litres"},"vach":1,"cot":[{"nhan":{"vi":"Bình A","en":"Jug A"},"so":3},{"nhan":{"vi":"Bình B","en":"Jug B"},"so":4}],"alt":{"vi":"Biểu đồ cột: bình A 3 lít, bình B 4 lít.","en":"Bar chart: jug A 3 litres, jug B 4 litres."}}),
        q("m2-kl-litre-tt10", "m2-kg-litre", 2,
          {"vi":"Bình cao có 4 lít nước. Rót hết sang chậu rộng thì mực nước thấp hơn. Chậu có mấy lít?","en":"A tall jug has 4 litres. Pour it all into a wide bowl and the water looks lower. How many litres now?"},
          {"vi":"Vẫn là 4 lít","en":"Still 4 litres"},
          [{"vi":"Ít hơn 4 lít","en":"Less than 4","loi":{"vi":"Lúc rót có giọt nước nào bị đổ ra ngoài không?","en":"Did any water spill when you poured?"}},
            {"vi":"Nhiều hơn 4 lít","en":"More than 4","loi":{"vi":"Con có đổ thêm nước vào chậu không?","en":"Did you add any water to the bowl?"}}],
          {"vi":"Không thêm, không bớt nước. Chậu rộng nên mực nước thấp hơn, nhưng vẫn là 4 lít.","en":"No water was added or lost. The bowl is wide, so the water looks lower, but it is still 4 litres."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2TimLoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
