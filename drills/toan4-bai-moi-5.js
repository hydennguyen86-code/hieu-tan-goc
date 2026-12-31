/* Bộ luyện Toán 4 cho các bài mới, phần 5: 6 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop4-bai-moi-5.test.js.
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
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
    },
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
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
    var kind = /đúng chưa/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan4BaiMoi5Drills = [
    {
      id: "toan4-bm-rut-ve-don-vi", title: {"vi":"Toán 4 · Tìm một phần trước","en":"Maths 4 · Find one part first"}, goal: GOAL,
      levels: [
        lv("m4-ur-solve", "Tìm một phần rồi tính", "Find one part, then solve"),
        lv("m4-ur-reason", "Khi nào dùng được cách này", "When this way works")
      ],
      questions: [
        q("m4-ur-solve-de1", "m4-unit-rate", 1,
          {"vi":"Bảng ghi giá một số đồ dùng, đồ cùng tên thì cùng giá. Mua 6 cây bút mực hết bao nhiêu tiền?","en":"The table shows prices in a shop. Items with the same name cost the same. How much do 6 pens cost?"},
          {"vi":"54 000 đồng","en":"54 000 dong"},
          [{"vi":"9 000 đồng","en":"9 000 dong","loi":{"vi":"Số này là tiền của mấy cây bút? Con đọc lại đề hỏi mấy cây.","en":"How many pens does this pay for? Check how many the question asks about."}},
            {"vi":"30 000 đồng","en":"30 000 dong","loi":{"vi":"Con dò lại tên đồ vật: đây là giá của hàng nào trong bảng?","en":"Check the item name. Which row of the table is this from?"}},
            {"vi":"24 000 đồng","en":"24 000 dong","loi":{"vi":"Con dò lại tên đồ vật: số này tính từ hàng nào trong bảng?","en":"Check the item name. Which row did this number come from?"}}],
          {"vi":"Giá 1 cây bút mực là 36 000 : 4 = 9 000 đồng. Giá 6 cây bút mực là 9 000 × 6 = 54 000 đồng.","en":"One pen costs 36 000 ÷ 4 = 9 000 dong. Six pens cost 9 000 × 6 = 54 000 dong."},
          {"loai":"bang","cot":[{"vi":"Đồ dùng","en":"Item"},{"vi":"Số lượng","en":"Count"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"Bút mực","en":"Pen"},"4","36 000 đ"],[{"vi":"Thước kẻ","en":"Ruler"},"3","15 000 đ"],[{"vi":"Cục tẩy","en":"Eraser"},"5","20 000 đ"]],"alt":{"vi":"Bảng 3 cột: Bút mực 4 cây giá 36 000 đồng; Thước kẻ 3 cây giá 15 000 đồng; Cục tẩy 5 cục giá 20 000 đồng.","en":"3-column table: Pen 4 for 36 000 dong; Ruler 3 for 15 000 dong; Eraser 5 for 20 000 dong."}}),
        q("m4-ur-solve-de2", "m4-unit-rate", 3,
          {"vi":"5 can dầu ăn như nhau đựng 60 lít. Minh tính số lít dầu trong 8 can như trong sơ đồ. Bài làm của Minh đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Five equal cans hold 60 litres of cooking oil. Minh finds how much 8 cans hold, as shown. Is Minh’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 2","en":"Wrong from step 2"},
          [{"vi":"Đúng hoàn toàn","en":"Completely correct","loi":{"vi":"60 lít là dầu của 5 can. Cộng thêm 12 lít thì được dầu của mấy can?","en":"60 litres is the oil in 5 cans. Add 12 litres: how many cans is that?"}},
            {"vi":"Sai từ bước 1","en":"Wrong from step 1","loi":{"vi":"Thử nhân ngược kết quả đầu với 5 can xem có ra đúng 60 lít không.","en":"Try multiplying the first result back by 5 cans to see if it equals 60 litres."}},
            {"vi":"Không tính được, vì thiếu số","en":"It cannot be done, as a number is missing","loi":{"vi":"Các can như nhau và đã biết 5 can đựng bao nhiêu. Con thử tìm 1 can trước.","en":"The cans are equal and you know what 5 hold. Try finding 1 can first."}}],
          {"vi":"Bước 1 đúng: 1 can đựng 60 : 5 = 12 lít. Bước 2 sai vì chỉ cộng thêm 1 can (ra 6 can); đúng là 12 × 8 = 96 lít.","en":"Step 1 is right: 1 can holds 60 ÷ 5 = 12 litres. Step 2 only adds 1 can (6 total); 8 cans hold 12 × 8 = 96 litres."},
          {"loai":"day","o":[{"vi":"60 : 5 = 12 lít","en":"60 ÷ 5 = 12 litres"},{"vi":"60 + 12 = 72 lít","en":"60 + 12 = 72 litres"}],"alt":{"vi":"Sơ đồ 2 ô nối mũi tên: ô 1 ghi 60 : 5 = 12 lít; ô 2 ghi 60 + 12 = 72 lít.","en":"2-step flow: box 1 shows 60 ÷ 5 = 12 litres; box 2 shows 60 + 12 = 72 litres."}}),
        q("m4-ur-solve-tt1", "m4-unit-rate", 0,
          {"vi":"Thư viện xếp đều 56 quyển truyện vào 7 ngăn kệ như nhau, mỗi quyển dày 2 cm. Có 96 quyển truyện cùng cỡ thì xếp vừa đủ mấy ngăn kệ?","en":"A library puts 56 storybooks equally on 7 shelves. Each book is 2 cm thick. How many shelves do 96 books of the same size fill?"},
          {"vi":"12 ngăn kệ","en":"12 shelves"},
          [{"vi":"8 ngăn kệ","en":"8 shelves","loi":{"vi":"Số này đếm sách hay đếm ngăn kệ? Con xem lại đơn vị của phép chia đầu.","en":"Does this count books or shelves? Check what the first division tells you."}},
            {"vi":"6 ngăn kệ","en":"6 shelves","loi":{"vi":"Con thử xem độ dày quyển sách có cần cho bài này không.","en":"Check whether you need the thickness of a book here."}},
            {"vi":"40 ngăn kệ","en":"40 shelves","loi":{"vi":"Đây là số quyển nhiều hơn. Đề hỏi số ngăn kệ.","en":"This is how many more books there are. The question asks for shelves."}}],
          {"vi":"Mỗi ngăn đựng 56 : 7 = 8 quyển truyện. Số ngăn để xếp 96 quyển là 96 : 8 = 12 ngăn kệ (độ dày 2 cm là dữ kiện thừa).","en":"Each shelf holds 56 ÷ 7 = 8 books. Ninety-six books fill 96 ÷ 8 = 12 shelves (the 2 cm thickness is extra)."}),
        q("m4-ur-solve-tt2", "m4-unit-rate", 2,
          {"vi":"Cam được xếp đều vào các thùng như trong bảng. Nếu mỗi thùng xếp bớt đi 3 quả thì 108 quả cam cần nhiều hơn cách xếp cũ mấy thùng?","en":"Oranges are packed equally into crates, as in the table. If each crate holds 3 fewer oranges, how many more crates do 108 oranges need than with the old packing?"},
          {"vi":"3 thùng","en":"3 crates"},
          [{"vi":"12 thùng","en":"12 crates","loi":{"vi":"Đây là tổng số thùng theo cách mới. Đề hỏi nhiều hơn mấy thùng.","en":"This is all the crates with the new packing. The question asks how many more."}},
            {"vi":"9 thùng","en":"9 crates","loi":{"vi":"Đây là số thùng theo cách cũ. Cách mới cần mấy thùng?","en":"This is the crates with the old packing. How many does the new one need?"}},
            {"vi":"6 thùng","en":"6 crates","loi":{"vi":"6 thùng trong bảng là của 72 quả. Con so hai cách xếp cho cùng 108 quả.","en":"The 6 crates in the table held 72 oranges. Compare both ways for the same 108 oranges."}}],
          {"vi":"Trước: 72 : 6 = 12 quả/thùng, cần 108 : 12 = 9 thùng. Sau: 12 − 3 = 9 quả/thùng, cần 108 : 9 = 12 thùng. Nhiều hơn: 12 − 9 = 3 thùng.","en":"Before: 72 ÷ 6 = 12 per crate, so 108 ÷ 12 = 9 crates. After: 12 − 3 = 9 per crate, so 108 ÷ 9 = 12 crates. Difference: 12 − 9 = 3 crates."},
          {"loai":"bang","cot":[{"vi":"Thông tin","en":"Detail"},{"vi":"Số liệu","en":"Value"}],"hang":[[{"vi":"Số thùng mẫu","en":"Sample crates"},"6"],[{"vi":"Tổng quả mẫu","en":"Sample oranges"},"72"],[{"vi":"Số quả cần xếp","en":"To pack now"},"108"]],"alt":{"vi":"Bảng 2 cột: Số thùng mẫu 6; Tổng quả mẫu 72; Số quả cần xếp 108.","en":"2-column table: Sample crates 6; Sample oranges 72; To pack now 108."}}),
        q("m4-ur-reason-de1", "m4-unit-rate", 2,
          {"vi":"Biểu đồ ghi số bánh trên 3 khay. Hà muốn biết 5 khay có mấy cái nên lấy tổng 3 khay chia 3 rồi nhân 5. Cách ấy dùng được không?","en":"The chart shows the cakes on 3 trays. To find how many are on 5 trays, Ha divides the total by 3, then multiplies by 5. Does this work?"},
          {"vi":"Không, vì số bánh mỗi khay khác nhau","en":"No, the trays hold different numbers"},
          [{"vi":"Được, vì đã biết tổng số bánh cả 3 khay","en":"Yes, as we know the total for 3 trays","loi":{"vi":"Con nhìn chiều cao ba cột: các khay có giống nhau không?","en":"Look at the heights of the three bars. Are the trays the same?"}},
            {"vi":"Được, vì 45 cái bánh chia hết cho 3","en":"Yes, as 45 cakes can be shared by 3","loi":{"vi":"Chia hết thì ra số gọn. Nhưng khay nào cũng có đúng số ấy sao?","en":"It divides neatly. But does every tray really hold that many?"}},
            {"vi":"Không, vì 5 không chia hết cho 3","en":"No, as 5 cannot be divided by 3","loi":{"vi":"Con thử 3 khay đều có 10 cái. Khi đó tính 5 khay có được không?","en":"Try 3 trays with 10 cakes each. Could you find 5 trays then?"}}],
          {"vi":"Ba khay có 10, 15 và 20 cái, không như nhau. Vì thế không biết chắc hai khay nữa có mấy cái.","en":"The trays hold 10, 15 and 20 cakes, so they are not equal. We cannot be sure what two more trays hold."},
          {"loai":"cot","donVi":{"vi":"cái bánh","en":"cakes"},"vach":5,"cot":[{"so":10,"nhan":{"vi":"Khay 1","en":"Tray 1"}},{"so":15,"nhan":{"vi":"Khay 2","en":"Tray 2"}},{"so":20,"nhan":{"vi":"Khay 3","en":"Tray 3"}}],"alt":{"vi":"Biểu đồ cột số bánh (mỗi vạch 5 cái): Khay 1 có 10 cái, Khay 2 có 15 cái, Khay 3 có 20 cái.","en":"Bar chart of cakes (step 5): Tray 1 has 10, Tray 2 has 15, Tray 3 has 20."}}),
        q("m4-ur-reason-de2", "m4-unit-rate", 0,
          {"vi":"Bảng ghi 4 tình huống ở hội chợ. Tình huống nào tìm được 1 phần rồi nhân lên để biết nhiều phần?","en":"The table lists 4 things at a fair. In which one can you find 1 part, then multiply to find many?"},
          {"vi":"Tình huống A","en":"Case A"},
          [{"vi":"Tình huống B","en":"Case B","loi":{"vi":"Các bao to nhỏ khác nhau. Biết tổng rồi thì có biết đúng từng bao không?","en":"The bags are different sizes. Does the total tell you about each bag?"}},
            {"vi":"Tình huống C","en":"Case C","loi":{"vi":"Mua 3 thì được 4, mua 5 thì được mấy? Tiền mỗi món có như nhau mãi không?","en":"Buy 3, get 4. Buy 5, get how many? Is the cost of each one always the same?"}},
            {"vi":"Tình huống D","en":"Case D","loi":{"vi":"Chạy nhanh dần thì mỗi phút đi được quãng đường như nhau không?","en":"If someone runs faster and faster, is each minute the same distance?"}}],
          {"vi":"Chỉ tình huống A có các phần hoàn toàn bằng nhau (4 vé đồng giá), nên tìm được giá 1 vé rồi nhân lên cho nhiều vé.","en":"Only Case A has equal units (4 same-price tickets), so you can find 1 ticket and multiply up."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Case"},{"vi":"Đặc điểm","en":"Detail"}],"hang":[["A",{"vi":"4 vé đồng giá","en":"4 equal tickets"}],["B",{"vi":"3 bao khác cỡ","en":"3 bags, all sizes"}],["C",{"vi":"Mua 3 tặng 1","en":"Buy 3 get 1"}],["D",{"vi":"Chạy nhanh dần","en":"Getting faster"}]],"alt":{"vi":"Bảng 2 cột: A là 4 vé đồng giá; B là 3 bao khác cỡ; C là Mua 3 tặng 1; D là Chạy nhanh dần.","en":"2-column table: A is 4 equal tickets; B is 3 bags, all sizes; C is Buy 3 get 1; D is Getting faster."}}),
        q("m4-ur-reason-tt1", "m4-unit-rate", 3,
          {"vi":"Trong 2 phút đầu, Khoa chạy được 400 m, nhưng càng về sau Khoa càng mệt nên chạy chậm dần. Có tìm được quãng đường 6 phút bằng phép 400 : 2 × 6 không?","en":"Khoa runs 400 m in the first 2 minutes, then gets tired and slows down. Does 400 ÷ 2 × 6 give the distance for 6 minutes?"},
          {"vi":"Không, vì mỗi phút Khoa chạy được ít dần","en":"No, Khoa covers less each minute"},
          [{"vi":"Có, vì 6 phút gấp 3 lần 2 phút đầu","en":"Yes, as 6 minutes is three times 2 minutes","loi":{"vi":"Gấp 3 thời gian có chắc gấp 3 quãng đường không? Con đọc lại Khoa chạy thế nào.","en":"Three times the time: is it three times the distance? Read again how Khoa runs."}},
            {"vi":"Có, vì 400 chia hết cho 2 ra số tròn","en":"Yes, as 400 can be divided by 2","loi":{"vi":"Chia hết chỉ cho một số gọn. Các phút sau Khoa có chạy như lúc đầu không?","en":"It divides neatly. But does Khoa run the same way later on?"}},
            {"vi":"Không, vì phải nhân 6 trước rồi mới chia 2","en":"No, you must multiply by 6 first","loi":{"vi":"Con thử đổi thứ tự xem kết quả có khác không. Vướng mắc nằm ở chỗ khác.","en":"Change the order and see if the answer changes. The problem is somewhere else."}}],
          {"vi":"Vì Khoa mệt dần và chạy chậm lại, quãng đường mỗi phút không bằng nhau nên không dùng được cách rút về 1 phút rồi nhân 6.","en":"Because Khoa slows down, each minute covers a different distance, so finding 1 minute and multiplying by 6 does not work."}),
        q("m4-ur-reason-tt2", "m4-unit-rate", 1,
          {"vi":"Máy in chạy đều, 3 phút in được 36 trang. Nếu bật máy 10 phút nhưng giữa chừng máy dừng 2 phút vì hết giấy thì in được bao nhiêu trang?","en":"A printer works at a steady speed: 36 pages in 3 minutes. If it is on for 10 minutes but stops for 2 minutes with no paper, how many pages does it print?"},
          {"vi":"96 trang","en":"96 pages"},
          [{"vi":"120 trang","en":"120 pages","loi":{"vi":"Con tính cho cả 10 phút. Lúc hết giấy máy có in không?","en":"This is for all 10 minutes. Does it print with no paper?"}},
            {"vi":"84 trang","en":"84 pages","loi":{"vi":"Con bớt đi mấy phút? Đọc lại xem máy dừng bao lâu.","en":"How many minutes did you take off? Check how long it stopped."}},
            {"vi":"94 trang","en":"94 pages","loi":{"vi":"Con trừ 2 vào số trang. Số 2 trong đề là trang hay phút?","en":"You took 2 from the pages. Is the 2 pages or minutes?"}}],
          {"vi":"Một phút in 36 : 3 = 12 trang. Máy chỉ chạy 10 − 2 = 8 phút, nên in được 12 × 8 = 96 trang.","en":"In one minute it prints 36 ÷ 3 = 12 pages. It runs for only 10 − 2 = 8 minutes, so it prints 12 × 8 = 96 pages."})
      ]
    },
    {
      id: "toan4-bm-tinh-nhanh", title: {"vi":"Toán 4 · Tính nhanh","en":"Maths 4 · Quick calculation"}, goal: GOAL,
      levels: [
        lv("m4-sc-group", "Đổi chỗ, ghép cặp tròn", "Reorder and pair up"),
        lv("m4-sc-split", "Tách rồi nhân, gộp lại", "Split, multiply, join")
      ],
      questions: [
        q("m4-sc-group-de1", "m4-smart-calc", 1,
          {"vi":"Sơ đồ ghi độ dài 4 chặng đạp xe. Ghép cặp thế nào để cộng nhẩm cả quãng đường nhanh nhất?","en":"The map shows 4 parts of a bike ride. Which pairs make the whole distance quickest to add in your head?"},
          {"vi":"(370 + 130) + (245 + 255)","en":"(370 + 130) + (245 + 255)"},
          [{"vi":"(370 + 245) + (130 + 255)","en":"(370 + 245) + (130 + 255)","loi":{"vi":"Con cộng thử từng ngoặc: có ra số tròn trăm không?","en":"Add inside each bracket. Do you get round hundreds?"}},
            {"vi":"(370 + 255) + (245 + 130)","en":"(370 + 255) + (245 + 130)","loi":{"vi":"370 + 255 có dễ nhẩm không? Con tìm số ghép với 370 cho tròn trăm.","en":"Is 370 + 255 easy? Look for the number that makes a round hundred with 370."}},
            {"vi":"(370 − 130) + (255 − 245)","en":"(370 − 130) + (255 − 245)","loi":{"vi":"Đi thêm một chặng thì quãng đường dài ra hay ngắn lại?","en":"When you ride one more part, does the distance get longer or shorter?"}}],
          {"vi":"Nhóm (370 + 130) = 500 và (245 + 255) = 500 giúp nhẩm ngay tổng quãng đường là 500 + 500 = 1 000 m.","en":"Grouping (370 + 130) = 500 and (245 + 255) = 500 gives 500 + 500 = 1 000 m right away."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường đạp xe","en":"Cycle route"},"chang":[{"vi":"370 m","en":"370 m"},{"vi":"245 m","en":"245 m"},{"vi":"130 m","en":"130 m"},{"vi":"255 m","en":"255 m"}]}],"alt":{"vi":"Đường đạp xe gồm 4 chặng nối tiếp: 370 m, 245 m, 130 m và 255 m.","en":"A cycle route with 4 legs in order: 370 m, 245 m, 130 m, and 255 m."}}),
        q("m4-sc-group-de2", "m4-smart-calc", 3,
          {"vi":"Lan tính nhanh 125 + 64 + 75 + 36 như trong sơ đồ. Bài làm của Lan đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Lan adds 125 + 64 + 75 + 36 the quick way, as shown. Is Lan’s work right? If not, which step goes wrong first?"},
          {"vi":"Đúng hoàn toàn","en":"Completely correct"},
          [{"vi":"Sai từ bước 1","en":"Wrong from step 1","loi":{"vi":"Khi chỉ có dấu cộng, đổi chỗ các số có làm tổng thay đổi không?","en":"When there is only adding, does changing the order change the total?"}},
            {"vi":"Sai từ bước 2","en":"Wrong from step 2","loi":{"vi":"Thử tính lại từng tổng trong ngoặc: 125 + 75 và 64 + 36 xem có đúng bằng hai số ở bước sau không.","en":"Recalculate each bracketed pair, 125 + 75 and 64 + 36, to check the next step."}},
            {"vi":"Chưa đúng, vì thiếu một số","en":"Not right, as one number is missing","loi":{"vi":"Con đếm xem bốn số của đề có đủ trong hai ngoặc không.","en":"Count: are all four numbers inside the brackets?"}}],
          {"vi":"Bài làm đúng hoàn toàn: phép cộng đổi chỗ, nhóm được thành (125 + 75) + (64 + 36) = 200 + 100 = 300.","en":"Completely correct: addition can be reordered and grouped as (125 + 75) + (64 + 36) = 200 + 100 = 300."},
          {"loai":"day","o":[{"vi":"(125 + 75) + (64 + 36)","en":"(125 + 75) + (64 + 36)"},{"vi":"200 + 100 = 300","en":"200 + 100 = 300"}],"alt":{"vi":"Sơ đồ 2 ô nối mũi tên: ô 1 ghi (125 + 75) + (64 + 36); ô 2 ghi 200 + 100 = 300.","en":"2-step flow: box 1 shows (125 + 75) + (64 + 36); box 2 shows 200 + 100 = 300."}}),
        q("m4-sc-group-tt1", "m4-smart-calc", 0,
          {"vi":"Xưởng đóng 5 thùng cúc áo, mỗi thùng có 19 hộp, mỗi hộp đựng 20 chiếc cúc. Cách nhóm nào giúp nhẩm tổng số cúc nhanh nhất?","en":"A workshop packs 5 crates of buttons, with 19 boxes in each crate and 20 buttons in each box. Which way finds the total fastest?"},
          {"vi":"(5 × 20) × 19","en":"(5 × 20) × 19"},
          [{"vi":"(5 × 19) × 20","en":"(5 × 19) × 20","loi":{"vi":"Cách này vẫn đúng, nhưng 5 × 19 có dễ nhẩm không? Con thử cặp khác.","en":"This is right, but is 5 × 19 easy? Try another pair."}},
            {"vi":"5 × (19 + 20)","en":"5 × (19 + 20)","loi":{"vi":"19 hộp, mỗi hộp 20 chiếc. Muốn biết tất cả thì cộng hay nhân?","en":"19 boxes with 20 buttons in each. Do you add or multiply?"}},
            {"vi":"(20 − 5) × 19","en":"(20 − 5) × 19","loi":{"vi":"Có chiếc cúc nào bị lấy bớt đi không?","en":"Are any buttons taken away?"}}],
          {"vi":"Vì phép nhân đổi chỗ và nhóm lại được, ghép (5 × 20) = 100 trước rồi nhân 19 ra ngay 1 900 chiếc cúc.","en":"Multiplication can be reordered and grouped: (5 × 20) = 100, then 100 × 19 = 1 900 buttons."}),
        q("m4-sc-group-tt2", "m4-smart-calc", 2,
          {"vi":"Bốn lớp góp 36, 47, 64 và 53 vỏ lon. Cộng nhanh được 200 vỏ. Nếu lớp cuối góp 58 vỏ chứ không phải 53 thì tổng thế nào?","en":"Four classes bring 36, 47, 64 and 53 cans. The quick total is 200. If the last class brings 58 cans, not 53, what happens to the total?"},
          {"vi":"Tăng 5, thành 205 vỏ","en":"Up by 5, to 205 cans"},
          [{"vi":"Vẫn là 200 vỏ như cũ","en":"Still 200 cans as before","loi":{"vi":"Đổi chỗ các số thì tổng giữ nguyên. Ở đây có phải chỉ đổi chỗ không?","en":"Changing the order keeps the total. Is that all that changed here?"}},
            {"vi":"Tăng 58, thành 258 vỏ","en":"Up by 58, to 258 cans","loi":{"vi":"Tổng 200 đã có phần của lớp cuối rồi. Lớp ấy góp thêm mấy vỏ?","en":"The 200 already has cans from the last class. How many extra did they bring?"}},
            {"vi":"Giảm 5, thành 195 vỏ","en":"Down by 5, to 195 cans","loi":{"vi":"58 nhiều hơn hay ít hơn 53? Con nghĩ xem tổng đi theo hướng nào.","en":"Is 58 more or less than 53? Think which way the total goes."}}],
          {"vi":"Lúc đầu: (36 + 64) + (47 + 53) = 100 + 100 = 200. Chỉ một số tăng thêm 58 − 53 = 5 nên tổng cũng tăng 5, thành 205.","en":"At first: (36 + 64) + (47 + 53) = 100 + 100 = 200. Only one number goes up, by 58 − 53 = 5, so the total goes up by 5 to 205."}),
        q("m4-sc-split-de1", "m4-smart-calc", 2,
          {"vi":"Lưới có 4 hàng, mỗi hàng 11 ô. Tách 11 thành 10 + 1 thì cách nào tính đúng số ô của cả lưới?","en":"The grid has 4 rows of 11 squares. Split 11 into 10 + 1. Which one gives the right number of squares?"},
          {"vi":"4 × 10 + 4 × 1","en":"4 × 10 + 4 × 1"},
          [{"vi":"4 × 10 + 1","en":"4 × 10 + 1","loi":{"vi":"Con nhìn cột cuối cùng của lưới: cột ấy có mấy ô?","en":"Look at the last column of the grid. How many squares are in it?"}},
            {"vi":"4 + 10 + 1","en":"4 + 10 + 1","loi":{"vi":"Một hàng đã có 11 ô. Cả 4 hàng mà chỉ có 15 ô thôi sao?","en":"One row has 11 squares. Can all 4 rows have only 15?"}},
            {"vi":"4 × 10 × 1","en":"4 × 10 × 1","loi":{"vi":"Nhân với 1 thì số ô có tăng thêm không? Còn cột cuối thì sao?","en":"Does multiplying by 1 add any squares? What about the last column?"}}],
          {"vi":"Chia hình thành hai phần: phần trái 4 × 10 = 40 ô và phần phải 4 × 1 = 4 ô, nên tổng là 4 × 10 + 4 × 1 = 44 ô.","en":"Split into two parts: 4 × 10 = 40 squares on the left and 4 × 1 = 4 on the right, giving 4 × 10 + 4 × 1 = 44."},
          {"loai":"luoi","dong":["###########","###########","###########","###########"],"alt":{"vi":"Lưới ô vuông kín gồm 4 hàng và 11 cột, tất cả đều là ô vuông đầy.","en":"A filled grid of 4 rows and 11 columns of unit squares."}}),
        q("m4-sc-split-de2", "m4-smart-calc", 0,
          {"vi":"Muốn tính nhẩm 6 × 99 mà không đặt tính, cách nào ra đúng kết quả?","en":"You want to work out 6 × 99 in your head. Which way gives the right answer?"},
          {"vi":"6 × 100 − 6","en":"6 × 100 − 6"},
          [{"vi":"6 × 100 − 1","en":"6 × 100 − 1","loi":{"vi":"Con nghĩ 6 túi, mỗi túi thừa 1 viên. Phải bớt tất cả mấy viên?","en":"Think of 6 bags with 1 extra marble in each. How many must you take out?"}},
            {"vi":"6 × 100 + 6","en":"6 × 100 + 6","loi":{"vi":"6 × 99 lớn hơn hay bé hơn 600? Con so rồi chọn dấu.","en":"Is 6 × 99 more or less than 600? Compare, then choose the sign."}},
            {"vi":"6 × 90 + 9","en":"6 × 90 + 9","loi":{"vi":"Có 6 nhóm 99. Số 9 lẻ ra ở mỗi nhóm được tính mấy lần?","en":"There are 6 groups of 99. How many times should the extra 9 be counted?"}}],
          {"vi":"Vì 99 = 100 − 1 nên 6 × 99 = 6 × (100 − 1) = 6 × 100 − 6 × 1 = 600 − 6 = 594.","en":"Since 99 = 100 − 1, we get 6 × 99 = 6 × (100 − 1) = 6 × 100 − 6 = 600 − 6 = 594."}),
        q("m4-sc-split-tt1", "m4-smart-calc", 3,
          {"vi":"Tủ có 9 hộp bút màu, mỗi hộp 17 cây. Cô mua thêm 1 hộp như thế. Có 9 × 17 + 17 cây bút. Viết gọn thành phép nhân nào?","en":"A cupboard has 9 boxes of 17 crayons. The teacher buys 1 more box like these. That makes 9 × 17 + 17 crayons. Which multiplication is the same?"},
          {"vi":"10 × 17","en":"10 × 17"},
          [{"vi":"9 × 34","en":"9 × 34","loi":{"vi":"Cách này coi hộp nào cũng có 34 cây. Cô chỉ mua thêm mấy hộp?","en":"This puts 34 crayons in every box. How many more boxes were bought?"}},
            {"vi":"9 × 18","en":"9 × 18","loi":{"vi":"Cách này thêm vào mỗi hộp 1 cây. Số 17 cộng thêm là của mấy hộp?","en":"This adds 1 crayon to every box. How many boxes is the extra 17?"}},
            {"vi":"10 × 18","en":"10 × 18","loi":{"vi":"Số hộp tăng, nhưng mỗi hộp có thêm cây bút nào không?","en":"There are more boxes, but did any box get more crayons?"}}],
          {"vi":"17 chính là 1 × 17. Vậy 9 × 17 + 1 × 17 = (9 + 1) × 17 = 10 × 17 = 170 cây.","en":"17 is 1 × 17. So 9 × 17 + 1 × 17 = (9 + 1) × 17 = 10 × 17 = 170 crayons."}),
        q("m4-sc-split-tt2", "m4-smart-calc", 1,
          {"vi":"Lưới có 5 hàng, mỗi hàng 8 ô. Nếu hàng nào cũng nối thêm 4 ô thì tổng số ô thay đổi thế nào?","en":"The grid has 5 rows of 8 squares. If every row gets 4 more squares, how does the total change?"},
          {"vi":"Tăng thêm 20 ô, thành 60 ô","en":"Up by 20, to 60 squares"},
          [{"vi":"Tăng thêm 4 ô, thành 44 ô","en":"Up by 4, to 44 squares","loi":{"vi":"Con vẽ thêm 4 ô vào từng hàng. Có mấy hàng được nối thêm?","en":"Draw 4 more squares on each row. How many rows get longer?"}},
            {"vi":"Tăng thêm 9 ô, thành 49 ô","en":"Up by 9, to 49 squares","loi":{"vi":"Phần nối thêm cũng là một lưới nhỏ. Lưới ấy có mấy hàng, mỗi hàng mấy ô?","en":"The new part is a small grid too. How many rows, and how many in each?"}},
            {"vi":"Tăng thêm 32 ô, thành 72 ô","en":"Up by 32, to 72 squares","loi":{"vi":"32 là 8 × 4. Trong lưới, số 8 đếm hàng hay đếm ô của một hàng?","en":"32 is 8 × 4. In the grid, does 8 count rows, or squares in one row?"}}],
          {"vi":"Trước khi đổi: 5 × 8 = 40 ô. Sau khi kéo dài mỗi hàng thêm 4 ô: tăng thêm 5 × 4 = 20 ô, thành 5 × (8 + 4) = 60 ô.","en":"Before: 5 × 8 = 40 squares. Adding 4 squares to each of 5 rows adds 5 × 4 = 20 squares, giving 5 × (8 + 4) = 60 squares."},
          {"loai":"luoi","dong":["########","########","########","########","########"],"alt":{"vi":"Lưới ô vuông kín gồm 5 hàng và 8 cột, tổng cộng 40 ô vuông.","en":"A filled grid of 5 rows and 8 columns, 40 unit squares in total."}})
      ]
    },
    {
      id: "toan4-bm-don-vi-dien-tich", title: {"vi":"Toán 4 · Đơn vị diện tích","en":"Maths 4 · Units of area"}, goal: GOAL,
      levels: [
        lv("m4-au-convert", "Đổi đơn vị diện tích", "Changing units of area"),
        lv("m4-au-tile", "Lát kín một mặt phẳng", "Covering a flat surface")
      ],
      questions: [
        q("m4-au-convert-de1", "m4-area-units", 1,
          {"vi":"Bảng ghi diện tích 4 tấm bìa theo các đơn vị khác nhau. Tấm nào lớn nhất?","en":"The table gives the areas of 4 cards in different units. Which card is the largest?"},
          {"vi":"Bìa C","en":"Card C"},
          [{"vi":"Bìa A","en":"Card A","loi":{"vi":"Con đổi cả bốn số đo về cm² rồi mới so sánh.","en":"Change all four areas into cm², then compare."}},
            {"vi":"Bìa B","en":"Card B","loi":{"vi":"480 lớn hơn 5, nhưng hai số này có cùng đơn vị không?","en":"480 is more than 5, but are they in the same unit?"}},
            {"vi":"Bìa D","en":"Card D","loi":{"vi":"Con đổi 4 dm² 90 cm² ra cm², rồi so với ba tấm kia.","en":"Change 4 dm² 90 cm² into cm², then compare with the other three."}}],
          {"vi":"Đổi tất cả sang cm²: bìa A = 500 cm², bìa B = 480 cm², bìa C = 52 000 : 100 = 520 cm², bìa D = 490 cm². Vậy bìa C lớn nhất.","en":"Convert all to cm²: Card A = 500 cm², Card B = 480 cm², Card C = 52 000 ÷ 100 = 520 cm², Card D = 490 cm². Card C is largest."},
          {"loai":"bang","cot":[{"vi":"Tấm bìa","en":"Card"},{"vi":"Diện tích","en":"Area"}],"hang":[[{"vi":"Bìa A","en":"Card A"},"5 dm²"],[{"vi":"Bìa B","en":"Card B"},"480 cm²"],[{"vi":"Bìa C","en":"Card C"},"52 000 mm²"],[{"vi":"Bìa D","en":"Card D"},"4 dm² 90 cm²"]],"alt":{"vi":"Bảng 2 cột: Bìa A 5 dm²; Bìa B 480 cm²; Bìa C 52 000 mm²; Bìa D 4 dm² 90 cm².","en":"2-column table: Card A 5 dm²; Card B 480 cm²; Card C 52 000 mm²; Card D 4 dm² 90 cm²."}}),
        q("m4-au-convert-de2", "m4-area-units", 3,
          {"vi":"Bảo đổi 6 dm² 8 cm² ra cm² như trong sơ đồ. Bài làm của Bảo đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Bao changes 6 dm² 8 cm² into cm², as shown. Is Bao’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 1","en":"Wrong from step 1"},
          [{"vi":"Đúng hoàn toàn","en":"Completely correct","loi":{"vi":"Ô vuông cạnh 10 cm xếp được mấy hàng, mỗi hàng mấy ô 1 cm²?","en":"A square with 10 cm sides: how many rows of 1 cm², and how many in each row?"}},
            {"vi":"Sai từ bước 2","en":"Wrong from step 2","loi":{"vi":"Con cộng lại 60 + 8. Rồi xem số 60 từ đâu ra.","en":"Add 60 + 8 again. Then check where the 60 came from."}},
            {"vi":"Không đổi ra cm² được","en":"It cannot be changed into cm²","loi":{"vi":"Ô 1 dm² có chia được thành nhiều ô 1 cm² không? Con vẽ thử.","en":"Can a 1 dm² square be cut into 1 cm² squares? Try drawing it."}}],
          {"vi":"Sai từ bước 1: vì 1 dm² = 100 cm² nên 6 dm² phải bằng 600 cm² (không phải 60 cm²). Đáp số đúng là 608 cm².","en":"Wrong from step 1: 1 dm² = 100 cm², so 6 dm² is 600 cm² (not 60 cm²). The correct total is 608 cm²."},
          {"loai":"day","o":[{"vi":"6 dm² = 60 cm²","en":"6 dm² = 60 cm²"},{"vi":"60 + 8 = 68 cm²","en":"60 + 8 = 68 cm²"}],"alt":{"vi":"Sơ đồ 2 ô nối mũi tên: ô 1 ghi 6 dm² = 60 cm²; ô 2 ghi 60 + 8 = 68 cm².","en":"2-step flow: box 1 shows 6 dm² = 60 cm²; box 2 shows 60 + 8 = 68 cm²."}}),
        q("m4-au-convert-tt1", "m4-area-units", 0,
          {"vi":"Tấm kính mặt bàn rộng 2 m² 15 dm². Thợ cắt kính ghi số đo ấy theo dm² thì được bao nhiêu?","en":"A glass table top is 2 m² 15 dm². The glass cutter writes it in dm². What does the cutter write?"},
          {"vi":"215 dm²","en":"215 dm²"},
          [{"vi":"35 dm²","en":"35 dm²","loi":{"vi":"1 m = 10 dm, nhưng ô vuông 1 m² có mấy hàng, mỗi hàng mấy ô 1 dm²?","en":"1 m = 10 dm. But how many rows of 1 dm² fit in 1 m², and how many in each row?"}},
            {"vi":"2 015 dm²","en":"2 015 dm²","loi":{"vi":"Con tính 1 m² bằng 1 000 dm². Hãy đếm lại: mấy hàng, mỗi hàng mấy ô 1 dm²?","en":"You took 1 m² as 1 000 dm². Count again: how many rows, and how many in each row?"}},
            {"vi":"2 150 dm²","en":"2 150 dm²","loi":{"vi":"Con đổi riêng 2 m² ra dm² trước. Phần 15 dm² có cần đổi nữa không?","en":"Change just the 2 m² first. Does the 15 dm² need changing?"}}],
          {"vi":"Vì 1 m² = 100 dm² nên 2 m² = 200 dm². Cộng thêm 15 dm² được 200 + 15 = 215 dm².","en":"Since 1 m² = 100 dm², we have 2 m² = 200 dm². Adding 15 dm² gives 200 + 15 = 215 dm²."}),
        q("m4-au-convert-tt2", "m4-area-units", 2,
          {"vi":"Mỗi ô của lưới rộng 1 cm², cả lưới rộng 15 cm². Nếu ghi theo mm² thì số đo thay đổi thế nào?","en":"Each square is 1 cm², so the grid is 15 cm². If you write the area in mm², how does the number change?"},
          {"vi":"Gấp 100 lần, thành 1 500","en":"100 times as big: 1 500"},
          [{"vi":"Gấp 10 lần, thành 150","en":"10 times as big: 150","loi":{"vi":"Cạnh 1 cm dài 10 mm. Nhưng ô vuông thì có mấy hàng ô 1 mm²?","en":"A 1 cm side is 10 mm long. But how many rows of 1 mm² are in the square?"}},
            {"vi":"Vẫn là 15 như cũ","en":"Still 15 as before","loi":{"vi":"Hình giữ nguyên cỡ. Nhưng ô 1 mm² nhỏ hơn thì phủ kín cần nhiều hay ít ô hơn?","en":"The shape stays the same size. But with smaller squares, do you need more or fewer?"}},
            {"vi":"Gấp 1 000 lần, thành 15 000","en":"1 000 times as big: 15 000","loi":{"vi":"Trong ô 1 cm² có mấy hàng, mỗi hàng mấy ô 1 mm²? Con nhân lại.","en":"In 1 cm², how many rows of 1 mm², and how many in each? Multiply again."}}],
          {"vi":"Vì 1 cm² = 100 mm² nên đổi từ cm² sang mm² làm số đo gấp 100 lần: 15 × 100 = 1 500 mm² (còn hình vẫn giữ nguyên cỡ).","en":"Since 1 cm² = 100 mm², converting cm² to mm² makes the number 100 times larger: 15 × 100 = 1 500 mm²."},
          {"loai":"luoi","dong":["#####","#####","#####"],"alt":{"vi":"Lưới ô vuông kín gồm 3 hàng và 5 cột, tổng cộng 15 ô vuông cạnh 1 cm.","en":"A filled grid of 3 rows and 5 columns, 15 unit squares of side 1 cm."}}),
        q("m4-au-tile-de1", "m4-area-units", 2,
          {"vi":"Bảng ghi kích thước hai lối đi. Lát kín lối A bằng gạch vuông cạnh 3 dm thì cần bao nhiêu viên?","en":"The table gives the sizes of two paths. How many square tiles with 3 dm sides cover path A?"},
          {"vi":"60 viên gạch","en":"60 tiles"},
          [{"vi":"20 viên gạch","en":"20 tiles","loi":{"vi":"Đây là số viên của một hàng dọc theo chiều dài. Chiều rộng xếp được mấy hàng?","en":"This is one row along the length. How many rows fit across the width?"}},
            {"vi":"6 viên gạch","en":"6 tiles","loi":{"vi":"Con xem lại đơn vị của chiều dài và chiều rộng: có giống nhau không?","en":"Check the units of the length and the width. Are they the same?"}},
            {"vi":"180 viên gạch","en":"180 tiles","loi":{"vi":"Con chia diện tích cho 3. Một viên gạch rộng bao nhiêu dm²?","en":"You divided the area by 3. How many dm² is one tile?"}}],
          {"vi":"Đổi 6 m = 60 dm. Diện tích Lối A là 60 × 9 = 540 dm². Diện tích 1 viên gạch là 3 × 3 = 9 dm². Số viên: 540 : 9 = 60 viên.","en":"Convert 6 m = 60 dm. Path A area is 60 × 9 = 540 dm². One tile is 3 × 3 = 9 dm². Tiles: 540 ÷ 9 = 60."},
          {"loai":"bang","cot":[{"vi":"Lối đi","en":"Path"},{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"}],"hang":[[{"vi":"Lối A","en":"Path A"},"6 m","9 dm"],[{"vi":"Lối B","en":"Path B"},"4 m","12 dm"]],"alt":{"vi":"Bảng 3 cột: Lối A dài 6 m, rộng 9 dm; Lối B dài 4 m, rộng 12 dm.","en":"3-column table: Path A is 6 m long and 9 dm wide; Path B is 4 m long and 12 dm wide."}}),
        q("m4-au-tile-de2", "m4-area-units", 0,
          {"vi":"24 tờ giấy vuông cạnh 2 dm phủ vừa kín một tấm bảng hình chữ nhật, không chồng lên nhau. Bảng rộng 8 dm. Bảng dài bao nhiêu?","en":"24 square sheets with 2 dm sides cover a rectangular board exactly, with no overlaps. The board is 8 dm wide. How long is it?"},
          {"vi":"12 dm","en":"12 dm"},
          [{"vi":"6 dm","en":"6 dm","loi":{"vi":"Con lấy 24 × 2 rồi chia 8. Mỗi tờ giấy rộng 2 dm² hay bao nhiêu?","en":"You did 24 × 2, then divided by 8. Is each sheet 2 dm², or something else?"}},
            {"vi":"3 dm","en":"3 dm","loi":{"vi":"Con lấy 24 : 8. Số 24 đếm tờ giấy hay đếm dm²?","en":"You did 24 ÷ 8. Does 24 count sheets or dm²?"}},
            {"vi":"48 dm","en":"48 dm","loi":{"vi":"Đây là khi xếp cả 24 tờ thành một hàng. Bảng rộng 8 dm thì xếp được mấy hàng?","en":"This is all 24 sheets in one row. How many rows fit in 8 dm?"}}],
          {"vi":"Diện tích 1 tờ giấy: 2 × 2 = 4 dm². Diện tích cả bảng: 24 × 4 = 96 dm². Chiều dài tấm bảng: 96 : 8 = 12 dm.","en":"One sheet area: 2 × 2 = 4 dm². Board area: 24 × 4 = 96 dm². Board length: 96 ÷ 8 = 12 dm."}),
        q("m4-au-tile-tt1", "m4-area-units", 3,
          {"vi":"Nền nhà kho hình chữ nhật dài 24 dm, rộng 18 dm. Loại gạch vuông nào lát kín nền mà không phải cắt viên nào?","en":"A storeroom floor is a rectangle, 24 dm by 18 dm. Which square tiles cover it with no cutting?"},
          {"vi":"Gạch cạnh 6 dm","en":"Tiles with 6 dm sides"},
          [{"vi":"Gạch cạnh 4 dm","en":"Tiles with 4 dm sides","loi":{"vi":"Dọc chiều dài thì vừa. Con thử chiều rộng 18 dm xem.","en":"It fits along the length. Now try the 18 dm width."}},
            {"vi":"Gạch cạnh 9 dm","en":"Tiles with 9 dm sides","loi":{"vi":"Dọc chiều rộng thì vừa. Con thử chiều dài 24 dm xem.","en":"It fits along the width. Now try the 24 dm length."}},
            {"vi":"Gạch cạnh 5 dm","en":"Tiles with 5 dm sides","loi":{"vi":"Con xếp thử dọc chiều dài: 5, 10, 15, 20, 25. Có dừng đúng ở 24 không?","en":"Count along the length: 5, 10, 15, 20, 25. Do you stop at 24?"}}],
          {"vi":"24 : 6 = 4 và 18 : 6 = 3, cả hai chiều đều vừa khít. Lát 3 hàng, mỗi hàng 4 viên, hết 12 viên.","en":"24 ÷ 6 = 4 and 18 ÷ 6 = 3, so both sides fit. That is 3 rows of 4 tiles, 12 tiles in all."}),
        q("m4-au-tile-tt2", "m4-area-units", 1,
          {"vi":"Sân dài 4 m, rộng 3 m, lát kín hết 48 viên gạch vuông cạnh 5 dm. Nếu chừa một ô vuông cạnh 1 m để trồng cây thì chỉ cần mấy viên?","en":"A yard 4 m by 3 m needs 48 square tiles with 5 dm sides. If a square with 1 m sides is left for a tree, how many tiles are needed?"},
          {"vi":"44 viên gạch","en":"44 tiles"},
          [{"vi":"47 viên gạch","en":"47 tiles","loi":{"vi":"Ô trồng cây có nhỏ bằng 1 viên gạch không? Con so cạnh 1 m với 5 dm.","en":"Is the tree square as small as one tile? Compare 1 m with 5 dm."}},
            {"vi":"46 viên gạch","en":"46 tiles","loi":{"vi":"Mỗi cạnh ô trồng cây dài bằng 2 viên. Vậy cả ô rộng bằng mấy viên?","en":"Each side of the tree square is 2 tiles long. So how many tiles is the whole square?"}},
            {"vi":"4 viên gạch","en":"4 tiles","loi":{"vi":"Đây là số viên bớt đi. Đề hỏi số viên cần dùng.","en":"This is how many you save. The question asks how many you need."}}],
          {"vi":"1 m = 10 dm, bằng 2 cạnh gạch. Ô trồng cây chiếm chỗ của 2 × 2 = 4 viên, nên cần 48 − 4 = 44 viên.","en":"1 m = 10 dm, which is 2 tile sides. The tree square takes the place of 2 × 2 = 4 tiles, so 48 − 4 = 44 tiles are needed."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi5Drills };
})(typeof window === 'undefined' ? globalThis : window);
