/* Bộ luyện Toán 5 cho các bài mới, phần 16: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-14.test.js.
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

  KL.toan5BaiMoi16Drills = [
    {
      id: "toan5-bm-hinh-quat-2", title: {"vi":"Toán 5 · Biểu đồ hình quạt tròn (thêm)","en":"Maths 5 · Pie charts (more)"}, goal: GOAL,
      levels: [
        lv("m5-pi-read", "Đọc biểu đồ", "Reading the chart"),
        lv("m5-pi-calc", "Tính số lượng", "Finding the amounts")
      ],
      questions: [
        q("m5-pi-read-de3", "m5-pie-charts", 1,
          {"vi":"Bảng ghi phần của năm loại quả bán trong ngày. Khi vẽ hình quạt tròn, hai loại nào gộp lại vừa đúng nửa hình tròn?","en":"The table gives the share of five fruits sold in a day. On a pie chart, which two together fill exactly half of the circle?"},
          {"vi":"Cam và xoài","en":"Oranges and mangoes"},
          [{"vi":"Cam và ổi","en":"Oranges and guavas","loi":{"vi":"Con cộng hai phần này. Có quá nửa hình tròn không?","en":"Add these two shares. Is it more than half the circle?"}},
            {"vi":"Xoài và ổi","en":"Mangoes and guavas","loi":{"vi":"Nửa hình tròn là bao nhiêu phần trăm? Hai loại này đã tới chưa?","en":"What percentage is half a circle? Do these two reach it?"}},
            {"vi":"Ổi và bưởi","en":"Guavas and pomelos","loi":{"vi":"Con cộng hai phần này rồi so với nửa hình tròn.","en":"Add these two shares and compare with half the circle."}}],
          {"vi":"Nửa hình tròn là 50%. Cam và xoài: 32% + 18% = 50%. Ba loại còn lại gộp lại cũng được nửa kia.","en":"Half a circle is 50%. Oranges and mangoes make 32% + 18% = 50%. The other three together fill the other half."},
          {"loai":"bang","cot":[{"vi":"Quả","en":"Fruit"},{"vi":"Phần","en":"Share"}],"hang":[[{"vi":"Cam","en":"Oranges"},"32%"],[{"vi":"Xoài","en":"Mangoes"},"18%"],[{"vi":"Ổi","en":"Guavas"},"24%"],[{"vi":"Bưởi","en":"Pomelos"},"15%"],[{"vi":"Nhãn","en":"Longans"},"11%"]],"alt":{"vi":"Bảng: cam 32%, xoài 18%, ổi 24%, bưởi 15%, nhãn 11%.","en":"Table: oranges 32%, mangoes 18%, guavas 24%, pomelos 15%, longans 11%."}}),
        q("m5-pi-read-de4", "m5-pie-charts", 3,
          {"vi":"Cả khối ghi môn thể thao mình thích, mỗi bạn được ghi tới hai môn. Kết quả: bóng đá 65%, bơi 40%, cầu lông 30% số bạn. Vì sao không vẽ hình quạt tròn cho kết quả này được?","en":"Everyone in a year group writes down the sports they like, up to two each. The result is football 65%, swimming 40% and badminton 30% of the children. Why can this not be drawn as a pie chart?"},
          {"vi":"Các phần cộng lại quá 100%","en":"The shares add up to over 100%"},
          [{"vi":"Có một môn chiếm quá nửa","en":"One sport takes more than half","loi":{"vi":"Một phần có được lớn hơn nửa hình tròn không?","en":"Can one slice be bigger than half the circle?"}},
            {"vi":"Chỉ có ba môn thì ít quá","en":"Three sports are too few","loi":{"vi":"Hình quạt tròn chia làm ba phần thì có vẽ được không?","en":"Can a pie chart have three slices?"}},
            {"vi":"Các phần không bằng nhau","en":"The shares are not equal","loi":{"vi":"Các phần trong hình quạt tròn có phải bằng nhau không?","en":"Must the slices of a pie chart be equal?"}}],
          {"vi":"65% + 40% + 30% = 135%. Có bạn ghi hai môn nên được đếm hai lần. Hình tròn chỉ có 100%, nên nên vẽ biểu đồ cột.","en":"65% + 40% + 30% = 135%. Some children wrote two sports and are counted twice. A circle is only 100%, so a bar chart is better."}),
        q("m5-pi-read-tt3", "m5-pie-charts", 0,
          {"vi":"Hình quạt tròn về giờ ra chơi có ba phần: đọc sách 40%, chơi cờ và vẽ. Phần chơi cờ gấp đôi phần vẽ. Phần vẽ chiếm bao nhiêu?","en":"A pie chart about break time has three slices: reading 40%, chess and drawing. The chess slice is twice the drawing slice. How much is drawing?"},
          {"vi":"20%","en":"20%"},
          [{"vi":"30%","en":"30%","loi":{"vi":"Cách này chia đôi phần còn lại. Chơi cờ và vẽ có bằng nhau không?","en":"This halves what is left. Are chess and drawing equal?"}},
            {"vi":"40%","en":"40%","loi":{"vi":"Đây là phần của môn nào: chơi cờ hay vẽ?","en":"Whose slice is this: chess or drawing?"}},
            {"vi":"60%","en":"60%","loi":{"vi":"Đây là hai phần gộp lại. Con chia ra cho từng môn.","en":"This is both slices together. Now share it out."}}],
          {"vi":"Còn lại 100% − 40% = 60% cho chơi cờ và vẽ. Vẽ là 1 phần, chơi cờ là 2 phần như thế, nên vẽ chiếm 60% : 3 = 20%.","en":"That leaves 100% − 40% = 60% for chess and drawing. Drawing is 1 part and chess is 2 such parts, so drawing is 60% : 3 = 20%."}),
        q("m5-pi-read-tt4", "m5-pie-charts", 2,
          {"vi":"Bảng ghi các phần tiền tiêu trong tháng của Hoa. Nếu phần tiết kiệm tăng gấp đôi mà phần ăn quà vẫn giữ nguyên thì phần mua sách còn bao nhiêu?","en":"The table shows how Hoa’s money for the month is shared out. If the savings share doubles and the snacks share stays the same, how much is left for books?"},
          {"vi":"10%","en":"10%"},
          [{"vi":"15%","en":"15%","loi":{"vi":"Cách này chia đôi phần mua sách. Phần tiết kiệm đã lấy thêm bao nhiêu?","en":"This halves the books share. How much more did savings take?"}},
            {"vi":"30%","en":"30%","loi":{"vi":"Hình tròn vẫn là 100%. Một phần to ra thì các phần khác có giữ nguyên hết được không?","en":"The circle is still 100%. If one slice grows, can all the others stay the same?"}},
            {"vi":"40%","en":"40%","loi":{"vi":"Đây là phần tiết kiệm lúc sau. Đề hỏi phần nào?","en":"This is the new savings share. Which share is asked for?"}}],
          {"vi":"Tiết kiệm từ 20% thành 40%. Phần mua sách còn 100% − 50% − 40% = 10%. Tổng luôn là 100% nên phần này to ra thì phần khác phải nhỏ lại.","en":"Savings goes from 20% to 40%. Books get 100% − 50% − 40% = 10%. The total is always 100%, so when one slice grows another must shrink."},
          {"loai":"bang","cot":[{"vi":"Khoản","en":"Use"},{"vi":"Phần","en":"Share"}],"hang":[[{"vi":"Ăn quà","en":"Snacks"},"50%"],[{"vi":"Mua sách","en":"Books"},"30%"],[{"vi":"Tiết kiệm","en":"Savings"},"20%"]],"alt":{"vi":"Bảng: ăn quà 50%, mua sách 30%, tiết kiệm 20%.","en":"Table: snacks 50%, books 30%, savings 20%."}}),
        q("m5-pi-calc-de3", "m5-pie-charts", 2,
          {"vi":"Biểu đồ cột ghi số khách tới bảo tàng trong hai ngày. Trên hình quạt tròn của cả hai ngày, người lớn chiếm 60%, trẻ em chiếm 40%. Người lớn nhiều hơn trẻ em bao nhiêu người?","en":"The bar chart shows visitors to a museum on two days. On a pie chart for both days together, adults are 60% and children 40%. How many more adults than children are there?"},
          {"vi":"30 người","en":"30 people"},
          [{"vi":"20 người","en":"20 people","loi":{"vi":"20 là số phần trăm chênh lệch. 20% của tất cả khách là mấy người?","en":"20 is the difference in percent. How many people is 20% of all the visitors?"}},
            {"vi":"60 người","en":"60 people","loi":{"vi":"Đây là số trẻ em. Đề hỏi hơn bao nhiêu.","en":"This is the number of children. The question asks how many more."}},
            {"vi":"90 người","en":"90 people","loi":{"vi":"Đây là số người lớn. Con bớt đi số trẻ em nữa.","en":"This is the number of adults. Now take away the children."}}],
          {"vi":"Cả hai ngày có 60 + 90 = 150 khách. Người lớn hơn trẻ em 60% − 40% = 20%, tức là 150 × 20 : 100 = 30 người.","en":"There are 60 + 90 = 150 visitors in all. Adults are 60% − 40% = 20% more, which is 150 × 20 ÷ 100 = 30 people."},
          {"loai":"cot","donVi":{"vi":"người","en":"people"},"vach":10,"cot":[{"so":60,"nhan":{"vi":"Thứ Bảy","en":"Saturday"}},{"so":90,"nhan":{"vi":"Chủ nhật","en":"Sunday"}}],"alt":{"vi":"Biểu đồ cột số khách: thứ Bảy 60 người, Chủ nhật 90 người.","en":"Bar chart of visitors: Saturday 60 people, Sunday 90 people."}}),
        q("m5-pi-calc-de4", "m5-pie-charts", 0,
          {"vi":"Bảng ghi phần của ba loại nước một quán bán được. Quán bán 24 ly nước mía. Cả ba loại bán được bao nhiêu ly?","en":"The table gives the share of three drinks a stall sold. It sold 24 cups of sugar cane juice. How many cups of all three were sold?"},
          {"vi":"120 ly","en":"120 cups"},
          [{"vi":"96 ly","en":"96 cups","loi":{"vi":"Đây là hai loại kia gộp lại. Đã cộng nước mía vào chưa?","en":"This is the other two together. Has the cane juice been added?"}},
            {"vi":"480 ly","en":"480 cups","loi":{"vi":"Cách này lấy 24 × 20. Một phần 20% thì lấy mấy lần mới đủ 100%?","en":"This takes 24 × 20. How many lots of 20% make 100%?"}},
            {"vi":"44 ly","en":"44 cups","loi":{"vi":"Cách này cộng 24 với 20. Số ly và số phần trăm có cộng với nhau được không?","en":"This adds 24 and 20. Can cups and percent be added together?"}}],
          {"vi":"Nước mía chiếm 100% − 45% − 35% = 20%. Cả hình tròn gồm 5 phần 20%, nên quán bán 24 × 5 = 120 ly.","en":"Cane juice is 100% − 45% − 35% = 20%. The whole circle is 5 lots of 20%, so 24 × 5 = 120 cups were sold."},
          {"loai":"bang","cot":[{"vi":"Loại nước","en":"Drink"},{"vi":"Phần","en":"Share"}],"hang":[[{"vi":"Nước cam","en":"Orange juice"},"45%"],[{"vi":"Nước dừa","en":"Coconut water"},"35%"],[{"vi":"Nước mía","en":"Cane juice"},"?"]],"alt":{"vi":"Bảng: nước cam 45%, nước dừa 35%, nước mía chưa biết.","en":"Table: orange juice 45%, coconut water 35%, cane juice unknown."}}),
        q("m5-pi-calc-tt3", "m5-pie-charts", 3,
          {"vi":"Vườn trường có 200 cây, cây hoa chiếm 30%. Các bạn trồng thêm 50 cây rau, không trồng thêm hoa. Bây giờ cây hoa chiếm bao nhiêu phần trăm?","en":"A school garden has 200 plants, and 30% are flowers. The children add 50 vegetable plants and no flowers. What percentage are flowers now?"},
          {"vi":"24%","en":"24%"},
          [{"vi":"30%","en":"30%","loi":{"vi":"Số cây hoa không đổi. Nhưng tổng số cây có đổi không?","en":"The number of flowers is the same. But is the total the same?"}},
            {"vi":"60%","en":"60%","loi":{"vi":"60 là số cây hoa. Nó chiếm bao nhiêu phần trăm của 250 cây?","en":"60 is the number of flowers. What percentage of 250 is that?"}},
            {"vi":"20%","en":"20%","loi":{"vi":"Con tính lại: có bao nhiêu cây hoa và bây giờ cả vườn có bao nhiêu cây?","en":"Try again. How many flowers are there, and how many plants are there now?"}}],
          {"vi":"Có 200 × 30 : 100 = 60 cây hoa. Cả vườn bây giờ có 250 cây, nên cây hoa chiếm 60 : 250 = 0,24 = 24%.","en":"There are 200 × 30 ÷ 100 = 60 flowers. The garden now has 250 plants, so flowers are 60 ÷ 250 = 0.24 = 24%."}),
        q("m5-pi-calc-tt4", "m5-pie-charts", 1,
          {"vi":"Lớp 5C định làm 120 chiếc đèn lồng, trong đó đèn đỏ chiếm 25%. Nếu vẫn làm 120 chiếc nhưng đèn đỏ chiếm 40% thì phải làm thêm bao nhiêu đèn đỏ?","en":"Class 5C plans to make 120 lanterns, 25% of them red. If they still make 120 but 40% are red, how many more red ones are needed?"},
          {"vi":"18 chiếc","en":"18 lanterns"},
          [{"vi":"15 chiếc","en":"15 lanterns","loi":{"vi":"15 là số phần trăm tăng thêm. 15% của 120 chiếc là mấy chiếc?","en":"15 is the extra percent. How many lanterns is 15% of 120?"}},
            {"vi":"30 chiếc","en":"30 lanterns","loi":{"vi":"Đây là số đèn đỏ lúc đầu. Lúc sau có bao nhiêu?","en":"This is the red ones at first. How many are there after?"}},
            {"vi":"48 chiếc","en":"48 lanterns","loi":{"vi":"Đây là tất cả đèn đỏ lúc sau. Phần thêm là bao nhiêu?","en":"This is all the red ones after. How many are extra?"}}],
          {"vi":"Lúc đầu có 120 × 25 : 100 = 30 đèn đỏ, lúc sau có 120 × 40 : 100 = 48 đèn đỏ. Phải làm thêm 48 − 30 = 18 chiếc.","en":"At first there are 120 × 25 ÷ 100 = 30 red ones, and after 120 × 40 ÷ 100 = 48. That is 48 − 30 = 18 more."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi16Drills };
})(typeof window === 'undefined' ? globalThis : window);
