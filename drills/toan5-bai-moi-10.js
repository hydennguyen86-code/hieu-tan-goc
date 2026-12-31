/* Bộ luyện Toán 5 cho các bài mới, phần 10: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-8.test.js.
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

  KL.toan5BaiMoi10Drills = [
    {
      id: "toan5-bm-phan-tram-2", title: {"vi":"Toán 5 · Phần trăm (thêm)","en":"Maths 5 · Percentages (more)"}, goal: GOAL,
      levels: [
        lv("m5-pc-meaning", "Hiểu phần trăm", "What a percentage means"),
        lv("m5-pc-apply", "Tính với phần trăm", "Working with percentages")
      ],
      questions: [
        q("m5-pc-meaning-de3", "m5-percent", 1,
          {"vi":"Lưới có 20 ô bằng nhau. Phần đã tô màu là bao nhiêu phần trăm, và viết thành số thập phân nào?","en":"The grid has 20 equal squares. What percentage is coloured, and what is it as a decimal?"},
          {"vi":"45% và 0,45","en":"45% and 0.45"},
          [{"vi":"55% và 0,55","en":"55% and 0.55","loi":{"vi":"Con đếm lại: đây là phần tô màu hay phần để trống?","en":"Count again: is this the coloured part or the empty part?"}},
            {"vi":"9% và 0,09","en":"9% and 0.09","loi":{"vi":"9 ô trên 20 ô. Nếu lưới có 100 ô thì tô mấy ô?","en":"9 squares out of 20. If the grid had 100 squares, how many would be coloured?"}},
            {"vi":"45% và 4,5","en":"45% and 4.5","loi":{"vi":"Số thập phân này lớn hơn 1. Phần tô màu có nhiều hơn cả lưới không?","en":"This decimal is greater than 1. Is the coloured part more than the whole grid?"}}],
          {"vi":"Tô 9 trên 20 ô: 9/20 = 45/100, là 45%, viết thành 0,45.","en":"9 of 20 squares are coloured: 9/20 = 45/100, which is 45%, or 0.45."},
          {"loai":"luoi","dong":["#####","####.",".....","....."],"alt":{"vi":"Lưới 4 hàng 5 cột gồm 20 ô vuông bằng nhau, có 9 ô tô kín và 11 ô để trống.","en":"A 4-by-5 grid of 20 equal squares with 9 shaded squares and 11 blank squares."}}),
        q("m5-pc-meaning-de4", "m5-percent", 3,
          {"vi":"Vy viết 7/20 thành phần trăm rồi thành số thập phân như trong sơ đồ. Bài làm của Vy đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Vy writes 7/20 as a percentage and then as a decimal, as shown. Is Vy’s work right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"20 nhân mấy thì được 100? Con nhân cả tử số với số ấy.","en":"What times 20 makes 100? Multiply the top by the same number."}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Phần trăm nghĩa là mấy phần của bao nhiêu?","en":"Percent means how many parts out of what number?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Con đọc 0,35 thành phân số có mẫu số 100 xem.","en":"Read 0.35 as a fraction with 100 at the bottom."}}],
          {"vi":"20 × 5 = 100 và 7 × 5 = 35, nên 7/20 = 35/100 = 35% = 0,35. Cả ba bước đều đúng.","en":"20 × 5 = 100 and 7 × 5 = 35, so 7/20 = 35/100 = 35% = 0.35. All three steps are right."},
          {"loai":"day","o":[{"vi":"7/20 = 35/100","en":"7/20 = 35/100"},{"vi":"35/100 = 35%","en":"35/100 = 35%"},{"vi":"35% = 0,35","en":"35% = 0.35"}],"alt":{"vi":"Sơ đồ ba bước làm của Vy: 7/20 = 35/100; tiếp theo 35/100 = 35%; tiếp theo 35% = 0,35.","en":"Three-step chain of Vy’s work: 7/20 = 35/100; then 35/100 = 35%; then 35% = 0.35."}}),
        q("m5-pc-meaning-tt3", "m5-percent", 0,
          {"vi":"Ba chai nước ép cùng cỡ. Bảng ghi phần nước còn lại trong mỗi chai. Chai nào còn nhiều nhất?","en":"Three juice bottles are the same size. The table shows how much is left in each. Which has the most left?"},
          {"vi":"Chai táo","en":"Apple bottle"},
          [{"vi":"Chai nho","en":"Grape bottle","loi":{"vi":"28 và 0,3 viết theo hai cách khác nhau. Con viết 0,3 thành phần trăm xem.","en":"28% and 0.3 are written in different ways. Write 0.3 as a percentage."}},
            {"vi":"Chai cam","en":"Orange bottle","loi":{"vi":"1/4 là bao nhiêu phần trăm? Con so với hai chai kia.","en":"What percentage is 1/4? Compare it with the other two."}},
            {"vi":"Chai táo và chai nho bằng nhau","en":"Apple and grape are equal","loi":{"vi":"0,3 gần bằng 28%, nhưng có bằng hẳn không? Con đưa về cùng một cách viết.","en":"0.3 is close to 28%, but is it the same? Write both in the same way."}}],
          {"vi":"Đưa cả ba về phần trăm: chai cam 1/4 = 25%, chai táo 0,3 = 30%, chai nho 28%. Chai táo còn nhiều nhất.","en":"Write all three as percentages: orange 1/4 = 25%, apple 0.3 = 30%, grape 28%. The apple bottle has the most left."},
          {"loai":"bang","cot":[{"vi":"Chai nước","en":"Bottle"},{"vi":"Phần còn","en":"Left"}],"hang":[[{"vi":"Chai cam","en":"Orange"},"1/4"],[{"vi":"Chai táo","en":"Apple"},{"vi":"0,3","en":"0.3"}],[{"vi":"Chai nho","en":"Grape"},"28%"]],"alt":{"vi":"Bảng lượng nước còn lại của 3 chai: Chai cam 1/4, Chai táo 0,3, Chai nho 28%.","en":"Table of juice left in 3 bottles: Orange 1/4, Apple 0.3, Grape 28%."}}),
        q("m5-pc-meaning-tt4", "m5-percent", 2,
          {"vi":"Bảng ghi sức chứa hai cái bình. Bình nào cũng đang có nước tới 20% sức chứa. So lượng nước trong hai bình thì thế nào?","en":"The table shows how much two jugs can hold. Each jug is 20% full of water. How do the amounts of water compare?"},
          {"vi":"Bình lớn nhiều hơn 0,6 lít","en":"The large jug has 0.6 litres more"},
          [{"vi":"Hai bình có nước bằng nhau","en":"Both jugs have the same amount","loi":{"vi":"20% của 2 lít và 20% của 5 lít có như nhau không?","en":"Is 20% of 2 litres the same as 20% of 5 litres?"}},
            {"vi":"Bình lớn nhiều hơn 3 lít","en":"The large jug has 3 litres more","loi":{"vi":"Đây là lúc cả hai bình đầy. Bây giờ bình có đầy không?","en":"That is when both jugs are full. Are they full now?"}},
            {"vi":"Bình lớn nhiều hơn 1 lít","en":"The large jug has 1 litre more","loi":{"vi":"Bình lớn có 1 lít nước. Còn bình nhỏ có nước không?","en":"The large jug has 1 litre of water. Does the small jug have any?"}}],
          {"vi":"20% của 2 lít là 0,4 lít, 20% của 5 lít là 1 lít. Bình lớn nhiều hơn 1 − 0,4 = 0,6 lít. Cùng số phần trăm nhưng của hai vật khác nhau thì không bằng nhau.","en":"20% of 2 litres is 0.4 litres and 20% of 5 litres is 1 litre. The large jug has 1 − 0.4 = 0.6 litres more. The same percentage of different things is not the same amount."},
          {"loai":"bang","cot":[{"vi":"Chiếc bình","en":"Jug"},{"vi":"Sức chứa","en":"Capacity"}],"hang":[[{"vi":"Bình nhỏ","en":"Small jug"},{"vi":"2 lít","en":"2 litres"}],[{"vi":"Bình lớn","en":"Large jug"},{"vi":"5 lít","en":"5 litres"}]],"alt":{"vi":"Bảng sức chứa hai chiếc bình: Bình nhỏ 2 lít, Bình lớn 5 lít.","en":"Table of two jug capacities: Small jug 2 litres, Large jug 5 litres."}}),
        q("m5-pc-apply-de3", "m5-percent", 2,
          {"vi":"Biểu đồ tranh ghi số vở trên ba kệ của một nhà sách, mỗi hình là 20 quyển. Nhà sách tặng 15% số vở của cả ba kệ. Nhà sách tặng bao nhiêu quyển?","en":"The pictogram shows the notebooks on three shelves in a bookshop. Each picture is 20 notebooks. The shop gives away 15% of them all. How many is that?"},
          {"vi":"30 quyển","en":"30 notebooks"},
          [{"vi":"15 quyển","en":"15 notebooks","loi":{"vi":"15% là 15 trên 100 quyển. Ba kệ có đúng 100 quyển không?","en":"15% is 15 out of 100. Are there exactly 100 on the shelves?"}},
            {"vi":"170 quyển","en":"170 notebooks","loi":{"vi":"Đây là số vở còn lại trên kệ. Đề hỏi số vở nào?","en":"This is what stays on the shelves. Which notebooks does the question ask about?"}},
            {"vi":"9 quyển","en":"9 notebooks","loi":{"vi":"Con mới tính riêng Kệ Xanh. Nhà sách tặng vở của mấy kệ?","en":"This uses only the Blue shelf. How many shelves do the gifts come from?"}}],
          {"vi":"Ba kệ có (3 + 2 + 5) × 20 = 200 quyển. 15% của 200 là 200 : 100 × 15 = 30 quyển.","en":"The three shelves hold (3 + 2 + 5) × 20 = 200. 15% of 200 is 200 ÷ 100 × 15 = 30 notebooks."},
          {"loai":"tranh","moiHinh":20,"vat":{"vi":"quyển vở","en":"notebooks"},"hang":[{"nhan":{"vi":"Kệ Xanh","en":"Blue shelf"},"soHinh":3},{"nhan":{"vi":"Kệ Đỏ","en":"Red shelf"},"soHinh":2},{"nhan":{"vi":"Kệ Vàng","en":"Yellow shelf"},"soHinh":5}],"alt":{"vi":"Biểu đồ tranh (mỗi hình ứng 20 quyển vở): Kệ Xanh 3 hình, Kệ Đỏ 2 hình, Kệ Vàng 5 hình.","en":"Pictogram (each icon = 20 notebooks): Blue shelf 3 icons, Red shelf 2 icons, Yellow shelf 5 icons."}}),
        q("m5-pc-apply-de4", "m5-percent", 0,
          {"vi":"Áo khoác giá 200 000 đồng, giảm 10%. Mai tính số tiền phải trả như trong sơ đồ. Bài làm của Mai đúng chưa? Nếu chưa thì sai từ bước nào?","en":"A jacket costs 200 000 dong, with 10% off. Mai finds the price to pay as shown. Is Mai’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 3","en":"It goes wrong at step 3"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Áo đang giảm giá. Con so số tiền phải trả với giá lúc đầu.","en":"The jacket is on sale. Compare the price to pay with the first price."}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Con chia 200 000 cho 100 xem được bao nhiêu.","en":"Share 200 000 into 100 and see what you get."}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"1% là 2 000 đồng thì 10% gấp mấy lần?","en":"If 1% is 2 000 dong, how many times that is 10%?"}}],
          {"vi":"Giảm 20 000 đồng nên phải bớt đi: 200 000 − 20 000 = 180 000 đồng. Mai cộng thêm vào.","en":"20 000 dong comes off, so take it away: 200 000 − 20 000 = 180 000 dong. Mai added it on."},
          {"loai":"day","o":[{"vi":"1% là 2 000 đồng","en":"1% is 2 000 dong"},{"vi":"10% là 20 000 đồng","en":"10% is 20 000 dong"},{"vi":"Phải trả 220 000 đồng","en":"Pay 220 000 dong"}],"alt":{"vi":"Sơ đồ ba bước làm của Mai: 1% là 2 000 đồng; tiếp theo 10% là 20 000 đồng; tiếp theo Phải trả 220 000 đồng.","en":"Three-step chain of Mai’s work: 1% is 2 000 dong; then 10% is 20 000 dong; then Pay 220 000 dong."}}),
        q("m5-pc-apply-tt3", "m5-percent", 3,
          {"vi":"Bảng ghi số học sinh và số bạn bơi tốt của hai lớp. Lớp nào có tỉ số phần trăm bạn bơi tốt cao hơn, và cao hơn bao nhiêu?","en":"The table shows the pupils and the good swimmers in two classes. Which class has the higher percentage of good swimmers, and by how much?"},
          {"vi":"Lớp 5B cao hơn 6%","en":"Class 5B is 6% higher"},
          [{"vi":"Lớp 5A cao hơn 9%","en":"Class 5A is 9% higher","loi":{"vi":"5A hơn 5B 9 bạn bơi tốt. Nhưng hai lớp có đông bằng nhau không?","en":"5A has 9 more good swimmers. But are the classes the same size?"}},
            {"vi":"Lớp 5B cao hơn 15%","en":"Class 5B is 15% higher","loi":{"vi":"15 là số bạn lớp 5A đông hơn lớp 5B. Con tìm xem mỗi lớp bơi tốt bao nhiêu phần trăm.","en":"15 is how many more pupils 5A has. Find the percentage of good swimmers in each class."}},
            {"vi":"Lớp 5A cao hơn 6%","en":"Class 5A is 6% higher","loi":{"vi":"Hai lớp hơn nhau đúng chừng ấy. Con xem lại lớp nào có số phần trăm lớn hơn.","en":"The gap is right. Check again which class has the larger percentage."}}],
          {"vi":"Lớp 5A: 28 : 40 = 0,7 = 70%. Lớp 5B: 19 : 25 = 0,76 = 76%. Lớp 5B ít bạn hơn nhưng tỉ số cao hơn 76% − 70% = 6%.","en":"Class 5A: 28 ÷ 40 = 0.7 = 70%. Class 5B: 19 ÷ 25 = 0.76 = 76%. Class 5B has fewer pupils, but its percentage is 76% − 70% = 6% higher."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Sĩ số","en":"Pupils"},{"vi":"Bơi tốt","en":"Swim well"}],"hang":[[{"vi":"Lớp 5A","en":"Class 5A"},"40","28"],[{"vi":"Lớp 5B","en":"Class 5B"},"25","19"]],"alt":{"vi":"Bảng hai lớp: Lớp 5A có 40 học sinh, 28 bạn bơi tốt; Lớp 5B có 25 học sinh, 19 bạn bơi tốt.","en":"Table of two classes: Class 5A has 40 pupils, 28 swim well; Class 5B has 25 pupils, 19 swim well."}}),
        q("m5-pc-apply-tt4", "m5-percent", 1,
          {"vi":"Bảng ghi giá một cái quạt: 500 000 đồng, giảm 10% còn 450 000 đồng. Nếu tuần sau cửa hàng tăng 10% trên giá đang bán thì giá mới so với giá ban đầu thế nào?","en":"The table shows the price of a fan: 500 000 dong, then 450 000 dong with 10% off. If next week the shop raises the sale price by 10%, how does the new price compare with the first one?"},
          {"vi":"Thấp hơn 5 000 đồng","en":"5 000 dong lower"},
          [{"vi":"Vừa bằng giá ban đầu","en":"Just the same as the first price","loi":{"vi":"Lần giảm tính 10% của 500 000. Lần tăng tính 10% của số nào?","en":"The cut was 10% of 500 000. The rise is 10% of which number?"}},
            {"vi":"Cao hơn 5 000 đồng","en":"5 000 dong higher","loi":{"vi":"Số tiền tăng lên và số tiền đã giảm, bên nào nhiều hơn?","en":"Which is bigger, the amount added or the amount taken off?"}},
            {"vi":"Thấp hơn 50 000 đồng","en":"50 000 dong lower","loi":{"vi":"Đây là lúc chưa tăng giá lại.","en":"This is before the price goes up again."}}],
          {"vi":"10% của 450 000 là 45 000 đồng. Giá mới là 450 000 + 45 000 = 495 000 đồng, thấp hơn 500 000 đồng 5 000 đồng.","en":"10% of 450 000 is 45 000 dong. The new price is 450 000 + 45 000 = 495 000 dong, which is 5 000 dong less than 500 000."},
          {"loai":"bang","cot":[{"vi":"Thời điểm","en":"Stage"},{"vi":"Giá quạt","en":"Price"}],"hang":[[{"vi":"Ban đầu","en":"Start"},{"vi":"500 000 đ","en":"500 000 d"}],[{"vi":"Giảm 10%","en":"10% off"},{"vi":"450 000 đ","en":"450 000 d"}],[{"vi":"Tăng 10%","en":"10% up"},"?"]],"alt":{"vi":"Bảng giá quạt bàn: ban đầu 500 000 đồng, sau giảm 10% còn 450 000 đồng, sau tăng 10% chưa biết.","en":"Table of fan price: start 500 000 dong, after 10% off 450 000 dong, after 10% up unknown."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi10Drills };
})(typeof window === 'undefined' ? globalThis : window);
