/* Bộ luyện Tự nhiên và Xã hội 2 cho các bài mới, phần 7: 2 kĩ năng, mỗi kĩ năng thêm 4 câu (de3 đọc hình rồi nghĩ, de4 nghĩ ngược hoặc chọn, tt3 đời thực, tt4 đổi một điều hoặc xét lời bạn), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi-11.test.js.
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
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 13 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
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

  var KIND = { de3: 'explain', de4: 'compute', tt3: 'real-world', tt4: 'what-if' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và xem lại lời một bạn.', en: 'Four questions per skill: understand, use, real life, and check a friend’s idea.' };

  KL.tnxh2BaiMoi7Drills = [
    {
      id: "tnxh2-bm-mua-ban-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: mua bán và chọn hàng (thêm)","en":"Nature and Society 2 · Practise: shopping and choosing goods (more)"}, goal: GOAL,
      levels: [
        lv("s2-sh-order", "Mua bán đúng thứ tự và chọn đồ cần trước", "Buying in the right order and putting needs first"),
        lv("s2-sh-select", "Xem hạn dùng, bao bì và giá trước khi mua", "Checking date, pack and price before buying")
      ],
      questions: [
        q("s2-sh-order-de3", "s2-shopping", 1,
          {"vi":"Con đi mua đồ cùng người lớn. Ô dấu hỏi nên là việc nào?","en":"You go shopping with an adult. What should go in the box with the question mark?"},
          {"vi":"Xem giá, xem hạn dùng","en":"Check price and date"},
          [{"vi":"Mở ra dùng thử","en":"Open it and try it","loi":{"vi":"Món ấy đã trả tiền chưa? Lúc đó nó là của ai?","en":"Is it paid for yet? Whose is it at that moment?"}},
            {"vi":"Cất đồ vào tủ","en":"Put it in the cupboard","loi":{"vi":"Tủ ở nhà hay ở cửa hàng? Lúc này đang ở đâu?","en":"Is the cupboard at home or in the shop? Are you home yet?"}}],
          {"vi":"Xem trước khi trả tiền thì biết có đủ tiền không và đồ còn dùng được không.","en":"Look before you pay. Then you know if you have enough money and if it is still good."},
          {"loai":"day","o":[{"vi":"Chọn món cần mua","en":"Choose what you need"},{"vi":"?","en":"?"},{"vi":"Trả tiền","en":"Pay"},{"vi":"Mang đồ về","en":"Take it home"}],"alt":{"vi":"Bốn ô: chọn món cần mua, dấu hỏi, trả tiền, mang đồ về.","en":"Four boxes: choose what you need, question mark, pay, take it home."}}),
        q("s2-sh-order-de4", "s2-shopping", 0,
          {"vi":"Nhìn bảng, tuần này nhà mình nên mua món nào?","en":"Look at the table. Which thing should the family buy this week?"},
          {"vi":"Trứng","en":"Eggs"},
          [{"vi":"Gạo","en":"Rice","loi":{"vi":"Tuần này có dùng món này. Nhưng ở nhà còn không?","en":"It is used this week. But is there some at home?"}},
            {"vi":"Bóng bay","en":"Balloons","loi":{"vi":"Ở nhà hết rồi. Nhưng tuần này có dùng tới không?","en":"There are none at home. But are they needed this week?"}}],
          {"vi":"Trứng vừa cần dùng, vừa hết ở nhà. Gạo còn nhiều, bóng bay chưa cần.","en":"Eggs are needed and there are none at home. There is plenty of rice, and balloons are not needed."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Thing"},{"vi":"Ở nhà","en":"At home"},{"vi":"Tuần này","en":"This week"}],"hang":[[{"vi":"Trứng","en":"Eggs"},{"vi":"Hết","en":"None"},{"vi":"Cần","en":"Need"}],[{"vi":"Gạo","en":"Rice"},{"vi":"Còn","en":"Some"},{"vi":"Cần","en":"Need"}],[{"vi":"Bóng bay","en":"Balloons"},{"vi":"Hết","en":"None"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng: trứng đã hết, tuần này cần; gạo còn, tuần này cần; bóng bay đã hết, tuần này không cần.","en":"Table: eggs none, needed; rice some, needed; balloons none, not needed."}}),
        q("s2-sh-order-tt3", "s2-shopping", 2,
          {"vi":"Con có 15 nghìn đồng và cần bút, vở để học. Mua xong còn tiền mua kẹo không?","en":"You have 15 thousand dong and need a pen and a notebook. Is there money left for sweets?"},
          {"vi":"Không, vừa hết tiền","en":"No, it is all used"},
          [{"vi":"Có, còn 5 nghìn","en":"Yes, 5 thousand left","loi":{"vi":"Con cộng giá bút với giá vở, rồi so với 15 nghìn.","en":"Add the pen and the notebook. Then compare with 15 thousand."}},
            {"vi":"Có, còn 10 nghìn","en":"Yes, 10 thousand left","loi":{"vi":"Con mới trừ tiền bút. Còn món nào phải mua nữa?","en":"You only took away the pen. What else must you buy?"}}],
          {"vi":"Bút và vở hết 5 + 10 = 15 nghìn. Món cần thì mua trước, kẹo để dịp khác.","en":"The pen and notebook cost 5 + 10 = 15 thousand. Buy what you need first. Sweets can wait."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Thing"},{"vi":"Giá","en":"Price"}],"hang":[[{"vi":"Bút","en":"Pen"},{"vi":"5 nghìn","en":"5 thousand"}],[{"vi":"Vở","en":"Notebook"},{"vi":"10 nghìn","en":"10 thousand"}],[{"vi":"Kẹo","en":"Sweets"},{"vi":"5 nghìn","en":"5 thousand"}]],"alt":{"vi":"Bảng giá: bút 5 nghìn đồng, vở 10 nghìn đồng, kẹo 5 nghìn đồng.","en":"Price table: pen 5 thousand dong, notebook 10 thousand dong, sweets 5 thousand dong."}}),
        q("s2-sh-order-tt4", "s2-shopping", 2,
          {"vi":"Bà đưa tờ 20 nghìn để mua mớ rau 15 nghìn. Trước khi về, con nhắc bà làm gì?","en":"Grandma pays for 15 thousand dong greens with a 20 thousand note. What do you remind her to do?"},
          {"vi":"Nhận lại 5 nghìn","en":"Get 5 thousand back"},
          [{"vi":"Đưa thêm 5 nghìn","en":"Give 5 thousand more","loi":{"vi":"Tiền bà đưa ít hơn hay nhiều hơn giá rau?","en":"Did Grandma give less or more than the price?"}},
            {"vi":"Về luôn, trả đủ rồi","en":"Go home, it is all paid","loi":{"vi":"Trả đủ rồi, nhưng có đưa dư không? Con so 20 với 15.","en":"It is paid. But was it too much? Compare 20 and 15."}}],
          {"vi":"Bà đưa dư 20 − 15 = 5 nghìn. Nhận tiền thừa và đếm lại rồi hẵng về.","en":"Grandma gave 20 − 15 = 5 thousand too much. Get the change and count it before you go."}),
        q("s2-sh-select-de3", "s2-shopping", 0,
          {"vi":"Bây giờ là tháng 6. Con và người lớn nên chọn hộp cháo nào?","en":"It is June now. Which box of porridge should you and an adult choose?"},
          {"vi":"Hộp A","en":"Box A"},
          [{"vi":"Hộp B","en":"Box B","loi":{"vi":"Con so tháng ghi trên hộp với tháng này. Tháng nào tới trước?","en":"Compare the month on the box with this month. Which comes first?"}},
            {"vi":"Hộp C","en":"Box C","loi":{"vi":"Hạn thì còn dài. Con xem thêm cột vỏ hộp.","en":"The date is far away. Now look at the pack column too."}}],
          {"vi":"Hộp A còn hạn tới tháng 7 và vỏ nguyên. Hộp B hết hạn, hộp C bị rách.","en":"Box A is good until July and the pack is whole. Box B is out of date and box C is torn."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Hạn dùng","en":"Use by"},{"vi":"Vỏ","en":"Pack"}],"hang":[["A",{"vi":"Tháng 7","en":"July"},{"vi":"Nguyên","en":"Whole"}],["B",{"vi":"Tháng 5","en":"May"},{"vi":"Nguyên","en":"Whole"}],["C",{"vi":"Tháng 8","en":"August"},{"vi":"Rách","en":"Torn"}]],"alt":{"vi":"Bảng: hộp A hạn tháng 7, vỏ nguyên; hộp B hạn tháng 5, vỏ nguyên; hộp C hạn tháng 8, vỏ rách.","en":"Table: box A July, whole; box B May, whole; box C August, torn."}}),
        q("s2-sh-select-de4", "s2-shopping", 1,
          {"vi":"Bây giờ là tháng 3. Nhà mua nước để tháng 6 mới uống. Chọn chai nào?","en":"It is March now. The family will drink this in June. Which bottle should they choose?"},
          {"vi":"Chai B","en":"Bottle B"},
          [{"vi":"Chai A","en":"Bottle A","loi":{"vi":"Bây giờ chai này còn hạn. Tới tháng 6 thì sao?","en":"This one is good now. What about in June?"}},
            {"vi":"Chai nào cũng được","en":"Either bottle","loi":{"vi":"Con so tháng trên từng chai với tháng 6.","en":"Compare the month on each bottle with June."}}],
          {"vi":"Tới tháng 6, chai A đã hết hạn. Chai B còn dùng được tới tháng 10.","en":"By June, bottle A is out of date. Bottle B is good until October."},
          {"loai":"bang","cot":[{"vi":"Chai","en":"Bottle"},{"vi":"Hạn dùng","en":"Use by"}],"hang":[["A",{"vi":"Tháng 4","en":"April"}],["B",{"vi":"Tháng 10","en":"October"}]],"alt":{"vi":"Bảng: chai A hạn tháng 4, chai B hạn tháng 10.","en":"Table: bottle A April, bottle B October."}}),
        q("s2-sh-select-tt3", "s2-shopping", 1,
          {"vi":"Ở siêu thị, con thấy gói bánh còn hạn nhưng vỏ bị rách. Con làm gì?","en":"In the shop you see a pack of biscuits. It is in date, but the pack is torn. What do you do?"},
          {"vi":"Báo người lớn, chọn gói khác","en":"Tell an adult, choose another"},
          [{"vi":"Cứ mua vì còn hạn","en":"Buy it, it is in date","loi":{"vi":"Vỏ rách rồi thì bụi và kiến có vào được không?","en":"If the pack is torn, can dust and ants get in?"}},
            {"vi":"Mua nếu được giảm giá","en":"Buy it if it is cheaper","loi":{"vi":"Rẻ hơn thì bánh bên trong có sạch hơn không?","en":"If it costs less, are the biscuits inside any cleaner?"}}],
          {"vi":"Vỏ rách thì bụi và kiến lọt vào, bánh dễ hỏng dù còn hạn.","en":"Dust and ants can get into a torn pack. The biscuits can go bad even if they are in date."}),
        q("s2-sh-select-tt4", "s2-shopping", 0,
          {"vi":"Đang tháng 7. Tùng chọn hộp M và bảo: “Còn hạn là được.” Tùng đúng không?","en":"It is July. Tung chooses box M and says: “In date is good enough.” Is Tung right?"},
          {"vi":"Sai, nắp hộp bị phồng","en":"No, the lid is swollen"},
          [{"vi":"Đúng, còn hạn là đủ","en":"Yes, the date is enough","loi":{"vi":"Hai hộp cùng hạn. Con xem cột còn lại có gì khác nhau.","en":"Both have the same date. What is different in the other column?"}},
            {"vi":"Đúng, hộp nào cũng vậy","en":"Yes, both are the same","loi":{"vi":"Con so từng cột của hai hộp. Có cột nào khác không?","en":"Compare the two boxes column by column. Is any column different?"}}],
          {"vi":"Nắp phồng là dấu hiệu đồ bên trong có thể đã hỏng. Con xem cả hạn dùng lẫn vỏ hộp.","en":"A swollen lid is a sign the food may be bad. Check the date and the box too."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Hạn dùng","en":"Use by"},{"vi":"Nắp","en":"Lid"}],"hang":[["M",{"vi":"Tháng 9","en":"September"},{"vi":"Phồng","en":"Swollen"}],["N",{"vi":"Tháng 9","en":"September"},{"vi":"Phẳng","en":"Flat"}]],"alt":{"vi":"Bảng: hộp M hạn tháng 9, nắp phồng; hộp N hạn tháng 9, nắp phẳng.","en":"Table: box M September, swollen lid; box N September, flat lid."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2BaiMoi7Drills };
})(typeof window === 'undefined' ? globalThis : window);
