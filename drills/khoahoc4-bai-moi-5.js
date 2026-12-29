/* Bộ luyện Khoa học 4 cho các bài mới, phần 7: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-5.test.js.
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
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

  KL.khoahoc4BaiMoi5Drills = [
    {
      id: "khoahoc4-bm-phoi-hop-mon", title: {"vi":"Khoa học 4 · Phối hợp món ăn","en":"Science 4 · Balanced meals"}, goal: GOAL,
      levels: [
        lv("s4-bm-groups", "Tìm nhóm chất còn thiếu", "Find the missing food group"),
        lv("s4-bm-plan", "Chọn, đổi món hợp lí", "Choose and swap foods")
      ],
      questions: [
        q("s4-bm-groups-de1", "s4-balanced-meals", 1,
          {"vi":"Bảng ghi bốn món trong mâm cơm trưa. Mâm cơm còn thiếu nhóm chất nào?","en":"The table lists four dishes for lunch. Which food group is missing?"},
          {"vi":"Vi-ta-min và chất khoáng","en":"Vitamins and minerals"},
          [{"vi":"Chất bột đường","en":"Carbohydrates","loi":{"vi":"Cơm và khoai cho nhóm chất nào?","en":"Which group do rice and yam give?"}},
            {"vi":"Chất đạm","en":"Protein","loi":{"vi":"Cá và thịt cho nhóm chất nào?","en":"Which group do fish and pork give?"}},
            {"vi":"Chất béo","en":"Fats","loi":{"vi":"Cá này nấu bằng gì? Con đọc lại tên món.","en":"What is this fish cooked in? Read the dish name again."}}],
          {"vi":"Cơm trắng và khoai luộc cho chất bột đường; cá rán và thịt luộc cho chất đạm; dầu rán cá cho chất béo. Mâm cơm không có rau hay quả nên thiếu vi-ta-min và chất khoáng.","en":"Rice and yam give carbohydrates; fish and pork give protein; frying oil gives fat. With no vegetables or fruit, vitamins and minerals are missing."},
          {"loai":"bang","cot":[{"vi":"Thứ tự","en":"Slot"},{"vi":"Món ăn","en":"Dish"}],"hang":[[{"vi":"Món 1","en":"Dish 1"},{"vi":"Cơm trắng","en":"White rice"}],[{"vi":"Món 2","en":"Dish 2"},{"vi":"Khoai luộc","en":"Boiled yam"}],[{"vi":"Món 3","en":"Dish 3"},{"vi":"Cá rán dầu","en":"Fried fish"}],[{"vi":"Món 4","en":"Dish 4"},{"vi":"Thịt luộc","en":"Boiled pork"}]],"alt":{"vi":"Bảng mâm cơm bốn món: Món 1 Cơm trắng, Món 2 Khoai luộc, Món 3 Cá rán dầu, Món 4 Thịt luộc.","en":"Table of four lunch dishes: Dish 1 White rice, Dish 2 Boiled yam, Dish 3 Fried fish, Dish 4 Boiled pork."}}),
        q("s4-bm-groups-de2", "s4-balanced-meals", 3,
          {"vi":"Biểu đồ đếm số bữa trưa có từng nhóm chất trong 4 ngày. Nên thêm món nào vào các bữa sau?","en":"The chart counts the lunches with each food group over 4 days. What should be added to the next meals?"},
          {"vi":"Rau xanh và quả chín","en":"Green vegetables and ripe fruit"},
          [{"vi":"Cơm trắng và bánh mì","en":"White rice and bread","loi":{"vi":"Cột bột đường cao mấy bữa rồi? Con tìm cột thấp nhất.","en":"How tall is the carbs bar already? Find the shortest bar."}},
            {"vi":"Thịt kho và cá hấp","en":"Braised pork and steamed fish","loi":{"vi":"Nhóm đạm có đủ cả 4 bữa chưa? Con xem lại các cột.","en":"Is protein already in all 4 meals? Look at the bars again."}},
            {"vi":"Dầu ăn và mỡ lợn","en":"Cooking oil and lard","loi":{"vi":"Cột chất béo có thấp không? Con so bốn cột với nhau.","en":"Is the fat bar low? Compare all four bars."}}],
          {"vi":"Trong 4 bữa trưa, bột đường, đạm và béo đều có đủ 4 bữa, riêng rau quả chỉ có 1 bữa. Vì vậy cần bổ sung thêm rau xanh và quả chín.","en":"Across 4 lunches, carbohydrates, protein and fats appeared 4 times each, while vegetables and fruit appeared once, so add greens and ripe fruit."},
          {"loai":"cot","donVi":{"vi":"bữa","en":"meals"},"vach":1,"cot":[{"so":4,"nhan":{"vi":"Bột đường","en":"Carbs"}},{"so":4,"nhan":{"vi":"Đạm","en":"Protein"}},{"so":4,"nhan":{"vi":"Béo","en":"Fats"}},{"so":1,"nhan":{"vi":"Rau quả","en":"Veg/fruit"}}],"alt":{"vi":"Biểu đồ cột số bữa có từng nhóm chất trong 4 ngày: Bột đường 4 bữa, Đạm 4 bữa, Béo 4 bữa, Rau quả 1 bữa.","en":"Bar chart of meals containing each group over 4 days: Carbs 4, Protein 4, Fats 4, Veg/fruit 1."}}),
        q("s4-bm-groups-tt1", "s4-balanced-meals", 0,
          {"vi":"Bữa sáng của Phong có xôi trắng, lạc rang và một quả chuối. Chỉ ba món, vì sao vẫn đủ bốn nhóm chất?","en":"Phong’s breakfast is plain sticky rice, roasted peanuts and a banana. How can three foods cover all four groups?"},
          {"vi":"Lạc có nhiều cả đạm lẫn béo","en":"Peanuts have both protein and fat"},
          [{"vi":"Chuối có nhiều cả đạm lẫn béo","en":"Bananas have both protein and fat","loi":{"vi":"Quả chín thuộc nhóm nào? Con tìm món khác cho hai nhóm còn thiếu.","en":"Which group is ripe fruit in? Look for another food that fills the two missing groups."}},
            {"vi":"Xôi có nhiều cả đạm lẫn béo","en":"Sticky rice has protein and fat","loi":{"vi":"Xôi nấu từ gạo. Gạo cho nhiều chất gì nhất?","en":"Sticky rice is rice. What does rice give most of?"}},
            {"vi":"Ăn no thì chắc chắn đủ nhóm","en":"Feeling full means all groups","loi":{"vi":"Ăn thật nhiều cơm trắng cũng no. Khi ấy có đủ bốn nhóm không?","en":"Lots of plain rice also fills you up. Would that be all four groups?"}}],
          {"vi":"Xôi trắng cho chất bột đường, chuối chín cho vi-ta-min và chất khoáng, còn lạc rang giàu cả chất đạm từ cây lẫn chất béo. Nhờ đó bữa sáng đủ bốn nhóm chất.","en":"Sticky rice gives carbohydrates, banana gives vitamins and minerals, and roasted peanuts supply both plant protein and fat."}),
        q("s4-bm-groups-tt2", "s4-balanced-meals", 2,
          {"vi":"Hải gọi bát phở và xin đổi như trong bảng. Bát phở của Hải thay đổi thế nào?","en":"Hai orders pho with the changes in the table. How does the bowl change?"},
          {"vi":"Thiếu nhóm vi-ta-min và chất khoáng","en":"It lacks vitamins and minerals"},
          [{"vi":"Đủ chất hơn vì nhiều bánh phở","en":"It is better, with more noodles","loi":{"vi":"Thêm bánh phở là thêm nhóm nào? Nhóm ấy có đang thiếu không?","en":"Which group do more noodles add? Was that group missing?"}},
            {"vi":"Thiếu nhóm chất đạm","en":"It lacks protein","loi":{"vi":"Con đọc dòng thịt bò trong bảng: có bị bớt không?","en":"Read the beef row in the table. Was any taken out?"}},
            {"vi":"Thiếu nhóm chất bột đường","en":"It lacks carbohydrates","loi":{"vi":"Bánh phở làm từ gạo. Phần bánh phở tăng hay giảm?","en":"Pho noodles are made from rice. Did they go up or down?"}}],
          {"vi":"Lúc đầu bát phở đủ 4 nhóm: bánh phở (bột đường), thịt bò (đạm), chút mỡ nước dùng (béo), rau giá (vi-ta-min và chất khoáng). Bỏ rau giá thì bữa ăn thiếu vi-ta-min và chất khoáng.","en":"At first the bowl had all 4 groups. Removing herbs and sprouts takes away the source of vitamins and minerals."},
          {"loai":"bang","cot":[{"vi":"Thành phần","en":"Part"},{"vi":"Thay đổi","en":"Change"}],"hang":[[{"vi":"Bánh phở","en":"Noodles"},{"vi":"Thêm nhiều","en":"Added more"}],[{"vi":"Thịt bò","en":"Beef"},{"vi":"Giữ nguyên","en":"Kept same"}],[{"vi":"Nước có mỡ","en":"Broth fat"},{"vi":"Giữ nguyên","en":"Kept same"}],[{"vi":"Rau và giá","en":"Herbs/sprout"},{"vi":"Bỏ hẳn","en":"Removed"}]],"alt":{"vi":"Bảng thay đổi bát phở: Bánh phở thêm nhiều, Thịt bò giữ nguyên, Nước có mỡ giữ nguyên, Rau và giá bỏ hẳn.","en":"Table of changes to a pho bowl: Noodles added more, Beef kept same, Broth fat kept same, Herbs and sprouts removed."}}),
        q("s4-bm-plan-de1", "s4-balanced-meals", 2,
          {"vi":"Bảng ghi món giàu chất đạm trong ba ngày. Nên đổi thế nào để có cả hai nguồn đạm?","en":"The table lists the protein foods for three days. What change would give both sources of protein?"},
          {"vi":"Đổi một ngày sang đậu phụ","en":"Change one day to tofu"},
          [{"vi":"Đổi thịt lợn thành tôm","en":"Change pork to prawns","loi":{"vi":"Tôm là con vật hay là cây? Cột nào trong bảng vẫn còn trống?","en":"Is a prawn an animal or a plant? Which column is still empty?"}},
            {"vi":"Đổi cả ba ngày sang đậu phụ","en":"Change all three days to tofu","loi":{"vi":"Khi ấy cột đạm từ con vật còn lại gì?","en":"Then what is left in the animal column?"}},
            {"vi":"Thêm cơm trắng vào ba bữa","en":"Add more rice to three meals","loi":{"vi":"Cơm cho nhiều chất gì nhất? Có phải chất đạm không?","en":"What does rice give most of? Is it protein?"}}],
          {"vi":"Cả ba ngày đều là đạm từ con vật. Đổi một ngày sang đậu phụ hoặc đậu, lạc thì có thêm đạm từ cây mà vẫn giữ thịt, cá.","en":"All three days use animal protein. Changing one day to tofu, beans or peanuts adds plant protein and still keeps meat and fish."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Đạm vật","en":"Animal"},{"vi":"Đạm cây","en":"Plant"}],"hang":[[{"vi":"Thứ Hai","en":"Mon"},{"vi":"Thịt gà","en":"Chicken"},{"vi":"Không","en":"None"}],[{"vi":"Thứ Ba","en":"Tue"},{"vi":"Cá hấp","en":"Fish"},{"vi":"Không","en":"None"}],[{"vi":"Thứ Tư","en":"Wed"},{"vi":"Thịt lợn","en":"Pork"},{"vi":"Không","en":"None"}]],"alt":{"vi":"Bảng nguồn đạm ba ngày: Thứ Hai thịt gà, Thứ Ba cá hấp, Thứ Tư thịt lợn; cả ba ngày cột đạm cây đều ghi Không.","en":"Three-day protein table: Mon Chicken, Tue Fish, Wed Pork; Plant protein is None on all three days."}}),
        q("s4-bm-plan-de2", "s4-balanced-meals", 0,
          {"vi":"Biểu đồ ghi số thìa đường trong một cốc (số giả sử). Ngày nào Bảo cũng uống một cốc nước ngọt. Đổi hết sang nước lọc thì một tuần bớt được mấy thìa đường?","en":"The chart shows spoons of sugar in one cup (made-up numbers). Bao drinks one cup of fizzy drink every day. If Bao switches to plain water, how many spoons fewer is that in a week?"},
          {"vi":"49 thìa","en":"49 spoons"},
          [{"vi":"7 thìa","en":"7 spoons","loi":{"vi":"Đây là số đường trong một cốc. Một tuần có mấy ngày?","en":"This is the sugar in one cup. How many days are in a week?"}},
            {"vi":"28 thìa","en":"28 spoons","loi":{"vi":"Con xem lại hàng nào trên biểu đồ là nước ngọt.","en":"Check which row of the chart is the fizzy drink."}},
            {"vi":"21 thìa","en":"21 spoons","loi":{"vi":"Đây là khi đổi từ nước ngọt sang trà chai. Đề đổi sang loại nào?","en":"This is for switching from fizzy drink to bottled tea. What does the question switch to?"}}],
          {"vi":"Nước ngọt có 7 thìa, nước lọc 0 thìa: mỗi ngày bớt 7 thìa. Một tuần 7 ngày bớt 7 × 7 = 49 thìa.","en":"Fizzy drink has 7 spoons and plain water 0, so that is 7 fewer a day. In 7 days: 7 × 7 = 49 spoons fewer."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"thìa đường","en":"spoons sugar"},"hang":[{"soHinh":0,"nhan":{"vi":"Nước lọc","en":"Plain water"}},{"soHinh":4,"nhan":{"vi":"Trà chai","en":"Bottled tea"}},{"soHinh":7,"nhan":{"vi":"Nước ngọt","en":"Fizzy drink"}}],"alt":{"vi":"Biểu đồ tranh lượng đường (giả sử) mỗi cốc: Nước lọc 0 thìa, Trà chai 4 thìa, Nước ngọt 7 thìa.","en":"Pictograph of assumed sugar per cup: Plain water 0 spoons, Bottled tea 4 spoons, Fizzy drink 7 spoons."}}),
        q("s4-bm-plan-tt1", "s4-balanced-meals", 3,
          {"vi":"Liên hoan lớp có bánh mì trứng và dưa chuột. Khánh bị dị ứng trứng. Làm thế nào để Khánh vừa an toàn vừa có chất đạm?","en":"The class party has egg and cucumber sandwiches. Khanh is allergic to eggs. How can Khanh stay safe and still get protein?"},
          {"vi":"Nhờ người lớn làm bánh mì thịt gà riêng","en":"Ask an adult for a separate chicken one"},
          [{"vi":"Gạt hết trứng ra khỏi bánh rồi ăn","en":"Scrape off all the egg, then eat it","loi":{"vi":"Trứng có dính lại trên bánh không? Một chút cũng có thể gây dị ứng.","en":"Could some egg stay on the bread? Even a little can cause a reaction."}},
            {"vi":"Ăn thử một miếng nhỏ xem có sao không","en":"Try one small bite to see","loi":{"vi":"Ăn thử có thể nguy hiểm ngay cả với một miếng nhỏ. Ai nên giúp Khánh?","en":"Trying it can be dangerous, even one small bite. Who should help Khanh?"}},
            {"vi":"Nhờ người lớn làm bánh mì dưa chuột riêng","en":"Ask an adult for a separate cucumber one","loi":{"vi":"Cách này an toàn. Nhưng trong bánh có món nào giàu chất đạm không?","en":"This is safe. But is there any protein-rich food in it?"}}],
          {"vi":"Dị ứng trứng thì phải tránh hẳn, không gạt ra, không ăn thử. Người lớn làm phần riêng với thịt gà thì vừa an toàn vừa có chất đạm.","en":"With an egg allergy, egg must be avoided completely: no scraping, no testing. A separate chicken sandwich made by an adult is safe and has protein."}),
        q("s4-bm-plan-tt2", "s4-balanced-meals", 1,
          {"vi":"Bữa tối có cơm, canh rau, cá kho dầu rất mặn và nước chấm. Nếu làm theo sơ đồ thì bữa ăn thay đổi thế nào?","en":"Dinner is rice, vegetable soup, very salty fish braised in oil, and a dip. If the family follows the chain, how does the meal change?"},
          {"vi":"Bớt muối, vẫn đủ bốn nhóm","en":"Less salt, still four groups"},
          [{"vi":"Bớt muối, thiếu nhóm đạm","en":"Less salt, but no protein","loi":{"vi":"Cá có bị bỏ đi không, hay chỉ nấu nhạt hơn?","en":"Was the fish taken away, or just cooked with less salt?"}},
            {"vi":"Bớt muối, thiếu vi-ta-min","en":"Less salt, but no vitamins","loi":{"vi":"Vi-ta-min đến từ món nào? Món ấy còn trong sơ đồ không?","en":"Which dish gives the vitamins? Is it still in the chain?"}},
            {"vi":"Vẫn mặn như trước","en":"Just as salty as before","loi":{"vi":"Con đọc hai ô đầu của sơ đồ: muối tăng hay giảm?","en":"Read the first two boxes. Does the salt go up or down?"}}],
          {"vi":"Kho nhạt hơn và bớt chấm thì ăn ít muối đi. Cơm, cá, dầu và canh rau vẫn còn nên bữa ăn vẫn đủ bốn nhóm.","en":"Less salt in the pan and less dip mean less salt eaten. The rice, fish, oil and vegetable soup are all still there, so there are still four groups."},
          {"loai":"day","o":[{"vi":"Kho cá nhạt hơn trước","en":"Braise fish less saltily"},{"vi":"Bớt chấm thêm nước mắm","en":"Use less dipping sauce"},{"vi":"Giữ nguyên cơm và canh rau","en":"Keep rice and vegetable soup"}],"alt":{"vi":"Sơ đồ ba ô: Kho cá nhạt hơn trước, tiếp theo Bớt chấm thêm nước mắm, cuối cùng Giữ nguyên cơm và canh rau.","en":"Three-step chain: Braise fish less saltily, then Use less dipping sauce, then Keep rice and vegetable soup."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi5Drills };
})(typeof window === 'undefined' ? globalThis : window);
