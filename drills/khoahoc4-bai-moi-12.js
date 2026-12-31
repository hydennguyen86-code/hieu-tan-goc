/* Bộ luyện Khoa học 4 cho các bài mới, phần 15: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-13.test.js.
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

  KL.khoahoc4BaiMoi12Drills = [
    {
      id: "khoahoc4-bm-phoi-hop-mon-2", title: {"vi":"Khoa học 4 · Phối hợp món ăn (thêm)","en":"Science 4 · Balanced meals (more)"}, goal: GOAL,
      levels: [
        lv("s4-bm-groups", "Tìm nhóm chất còn thiếu", "Find the missing food group"),
        lv("s4-bm-plan", "Chọn, đổi món hợp lí", "Choose and swap foods")
      ],
      questions: [
        q("s4-bm-groups-de3", "s4-balanced-meals", 1,
          {"vi":"Bữa trưa đã có cơm trắng và rau muống luộc. Bảng ghi bốn món có thể thêm. Chỉ thêm một món thì chọn món nào cho đủ bốn nhóm chất?","en":"Lunch already has white rice and boiled greens. The table shows four dishes that could be added. Which single one makes up all four food groups?"},
          {"vi":"Trứng rán","en":"Fried egg"},
          [{"vi":"Khoai lang hấp","en":"Steamed sweet potato","loi":{"vi":"Trong bữa đã có món nào cùng nhóm với khoai chưa?","en":"Is there already a dish in the meal from the same group?"}},
            {"vi":"Dưa hấu","en":"Watermelon","loi":{"vi":"Rau muống đã cho nhóm chất nào? Bữa này còn thiếu mấy nhóm?","en":"Which group do the greens give already? How many groups are still missing?"}},
            {"vi":"Dầu mè","en":"Sesame oil","loi":{"vi":"Thêm món này thì được một nhóm. Còn thiếu nhóm nào nữa không?","en":"This adds one group. Is there still another missing?"}}],
          {"vi":"Cơm cho chất bột đường, rau cho vi-ta-min và chất khoáng. Bữa ăn còn thiếu cả chất đạm lẫn chất béo, và trứng rán có cả hai.","en":"Rice gives carbohydrates, and greens give vitamins and minerals. Both protein and fat are missing, and a fried egg has both."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Dish"},{"vi":"Có nhiều","en":"Rich in"}],"hang":[[{"vi":"Khoai lang hấp","en":"Sweet potato"},{"vi":"Bột đường","en":"Carbohydrates"}],[{"vi":"Trứng rán","en":"Fried egg"},{"vi":"Đạm và béo","en":"Protein and fat"}],[{"vi":"Dưa hấu","en":"Watermelon"},{"vi":"Vi-ta-min","en":"Vitamins"}],[{"vi":"Dầu mè","en":"Sesame oil"},{"vi":"Chất béo","en":"Fat"}]],"alt":{"vi":"Bảng: khoai lang hấp có nhiều bột đường; trứng rán có nhiều đạm và béo; dưa hấu có nhiều vi-ta-min; dầu mè có nhiều chất béo.","en":"Table: sweet potato is rich in carbohydrates; fried egg in protein and fat; watermelon in vitamins; sesame oil in fat."}}),
        q("s4-bm-groups-de4", "s4-balanced-meals", 3,
          {"vi":"Bữa tối của Nam có cơm trắng, khoai lang luộc và rau cải luộc. Nam ăn ba món, rất no. Vì sao bữa ấy vẫn chưa đủ chất?","en":"Nam’s dinner is white rice, boiled sweet potato and boiled greens. Nam eats all three and is full. Why is the meal still not balanced?"},
          {"vi":"Thiếu chất đạm và chất béo","en":"Protein and fat are missing"},
          [{"vi":"Thiếu vi-ta-min và chất khoáng","en":"Vitamins and minerals are missing","loi":{"vi":"Rau cải cho nhóm chất nào?","en":"Which group do the greens give?"}},
            {"vi":"Thiếu chất bột đường","en":"Carbohydrates are missing","loi":{"vi":"Cơm và khoai thuộc nhóm chất nào?","en":"Which group are rice and sweet potato in?"}},
            {"vi":"Phải có từ bốn món trở lên","en":"There must be four dishes or more","loi":{"vi":"Một món có thể cho hai nhóm chất. Đủ chất là đếm món hay đếm nhóm?","en":"One dish can give two groups. Do we count dishes or groups?"}}],
          {"vi":"Cơm và khoai cùng cho chất bột đường, nên ba món mới có hai nhóm. Thêm đậu phụ rán, trứng hay cá là có đạm và béo.","en":"Rice and sweet potato both give carbohydrates, so three dishes cover only two groups. Fried tofu, egg or fish would add protein and fat."}),
        q("s4-bm-groups-tt3", "s4-balanced-meals", 0,
          {"vi":"Bảng ghi món ăn trên hai mâm, không món nào giống nhau. Mâm nào đủ bốn nhóm chất?","en":"The table shows the food on two trays, with no dish the same. Which tray has all four food groups?"},
          {"vi":"Cả hai mâm","en":"Both trays"},
          [{"vi":"Chỉ mâm A","en":"Only Tray A","loi":{"vi":"Mâm B không có thịt cá. Món nào ở đó cho chất đạm?","en":"Tray B has no meat or fish. Which dish there gives protein?"}},
            {"vi":"Chỉ mâm B","en":"Only Tray B","loi":{"vi":"Cá kho cho những nhóm chất nào?","en":"Which groups does the braised fish give?"}},
            {"vi":"Không mâm nào","en":"Neither tray","loi":{"vi":"Con đánh dấu từng nhóm chất cho từng mâm rồi đếm lại.","en":"Tick off each food group for each tray, then count again."}}],
          {"vi":"Mâm A: cơm, cá kho, rau cải. Mâm B: bún, đậu rán, dưa chuột. Cá và đậu rán đều cho đạm và béo, nên hai mâm khác món mà vẫn đủ nhóm.","en":"Tray A has rice, fish and greens. Tray B has noodles, fried tofu and cucumber. Fish and fried tofu both give protein and fat, so the dishes differ but both trays are complete."},
          {"loai":"bang","cot":[{"vi":"Mâm A","en":"Tray A"},{"vi":"Mâm B","en":"Tray B"}],"hang":[[{"vi":"Cơm trắng","en":"White rice"},{"vi":"Bún","en":"Rice noodles"}],[{"vi":"Cá kho","en":"Braised fish"},{"vi":"Đậu rán","en":"Fried tofu"}],[{"vi":"Rau cải","en":"Greens"},{"vi":"Dưa chuột","en":"Cucumber"}]],"alt":{"vi":"Bảng: mâm A có cơm trắng, cá kho, rau cải; mâm B có bún, đậu rán, dưa chuột.","en":"Table: Tray A has white rice, braised fish and greens; Tray B has rice noodles, fried tofu and cucumber."}}),
        q("s4-bm-groups-tt4", "s4-balanced-meals", 2,
          {"vi":"Khay cơm ở trường có cơm, thịt kho, canh rau và một quả chuối, đủ bốn nhóm chất. Hôm nay Long để lại hết canh rau và chuối. Phần Long đã ăn thì sao?","en":"A school lunch tray has rice, braised pork, vegetable soup and a banana, with all four food groups. Today Long leaves all the soup and the banana. What about the part Long has eaten?"},
          {"vi":"Thiếu vi-ta-min và chất khoáng","en":"Vitamins and minerals are missing"},
          [{"vi":"Vẫn đủ, vì khay có đủ bốn nhóm","en":"Still complete, as the tray had all four","loi":{"vi":"Đồ ăn còn nằm trên khay thì cơ thể có dùng được không?","en":"Can the body use food that is still on the tray?"}},
            {"vi":"Thiếu chất đạm và chất béo","en":"Protein and fat are missing","loi":{"vi":"Long có ăn thịt kho không?","en":"Did Long eat the braised pork?"}},
            {"vi":"Thiếu chất bột đường","en":"Carbohydrates are missing","loi":{"vi":"Long có ăn cơm không?","en":"Did Long eat the rice?"}}],
          {"vi":"Long mới ăn cơm và thịt kho, nên có bột đường, đạm và béo. Bữa sau Long nhớ ăn rau và quả để bù lại.","en":"Long has eaten only rice and pork, which give carbohydrates, protein and fat. Long can eat greens and fruit at the next meal to make up for it."}),
        q("s4-bm-plan-de3", "s4-balanced-meals", 2,
          {"vi":"Biểu đồ ghi lượng muối trong một phần của bốn món (số minh hoạ). Ngoài cơm, nhà Vy chọn hai món sao cho cả bữa không quá 5 phần muối. Chọn thế nào thì được?","en":"The chart gives the salt in one serving of four dishes (example numbers). With rice, Vy’s family will have two dishes, with no more than 5 parts of salt in all. Which choice works?"},
          {"vi":"Cá kho và rau luộc","en":"Fish and greens"},
          [{"vi":"Cá kho và canh","en":"Fish and soup","loi":{"vi":"Con cộng muối của hai món này rồi so với 5.","en":"Add up the salt in these two and compare it with 5."}},
            {"vi":"Dưa muối và canh","en":"Pickles and soup","loi":{"vi":"Riêng dưa muối đã có mấy phần muối?","en":"How much salt is in the pickles alone?"}},
            {"vi":"Dưa muối và cá kho","en":"Pickles and fish","loi":{"vi":"Đây là hai món nhiều muối nhất hay ít muối nhất?","en":"Are these the two saltiest dishes or the least salty?"}}],
          {"vi":"Cá kho 4 phần, rau luộc 1 phần, vừa đúng 5 phần. Món mặn vẫn ăn được nếu đi cùng món nhạt.","en":"Fish has 4 parts and greens 1, which makes exactly 5. A salty dish can still fit if it goes with a mild one."},
          {"loai":"cot","donVi":{"vi":"phần muối","en":"parts of salt"},"vach":1,"cot":[{"so":5,"nhan":{"vi":"Dưa muối","en":"Pickles"}},{"so":4,"nhan":{"vi":"Cá kho","en":"Fish"}},{"so":2,"nhan":{"vi":"Canh","en":"Soup"}},{"so":1,"nhan":{"vi":"Rau luộc","en":"Greens"}}],"alt":{"vi":"Biểu đồ cột lượng muối: dưa muối 5 phần, cá kho 4 phần, canh 2 phần, rau luộc 1 phần.","en":"Bar chart of salt: pickles 5 parts, fish 4 parts, soup 2 parts, greens 1 part."}}),
        q("s4-bm-plan-de4", "s4-balanced-meals", 0,
          {"vi":"Dì Sáu ăn chay. Khoa đổi bữa cơm thịt kho cho dì như trong sơ đồ, muốn vẫn đủ bốn nhóm chất. Cách đổi đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Aunt Sau does not eat meat. Khoa changes a braised pork meal to suit, as shown, and wants all four food groups. Is this right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 2","en":"It goes wrong at step 2"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con tìm xem trong bữa mới món nào cho nhiều chất đạm.","en":"Look for a dish in the new meal that is rich in protein."}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Dì Sáu ăn chay thì có ăn thịt không?","en":"Does Aunt Sau eat meat?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Rau và quả cho vi-ta-min, chất khoáng thì đúng rồi. Trước đó có gì chưa ổn?","en":"Greens and fruit do give vitamins and minerals. Is something wrong before that?"}}],
          {"vi":"Khoai lang cho chất bột đường, không thay được phần đạm của thịt. Nên đổi thịt lấy đậu phụ rán, lạc hay vừng: vừa có đạm vừa có béo.","en":"Sweet potato gives carbohydrates and cannot replace the protein in meat. Fried tofu, peanuts or sesame would give both protein and fat."},
          {"loai":"day","o":[{"vi":"Bỏ món thịt kho","en":"Leave out the pork"},{"vi":"Thêm khoai lang cho đủ đạm","en":"Sweet potato for protein"},{"vi":"Thêm rau và quả chín","en":"Add greens and fruit"}],"alt":{"vi":"Sơ đồ ba bước làm của Khoa: Bỏ món thịt kho; tiếp theo Thêm khoai lang cho đủ đạm; tiếp theo Thêm rau và quả chín.","en":"Three-step chain of Khoa’s work: Leave out the pork; then Sweet potato for protein; then Add greens and fruit."}}),
        q("s4-bm-plan-tt3", "s4-balanced-meals", 3,
          {"vi":"Linh bị dị ứng sữa. Hộp bánh quy có dòng chữ nhỏ: “Có thể lẫn sữa”. Linh nên làm gì?","en":"Linh is allergic to milk. A box of biscuits says in small print, “May contain milk”. What should Linh do?"},
          {"vi":"Không ăn, nhờ người lớn chọn món khác","en":"Leave them and ask an adult for something else"},
          [{"vi":"Ăn được, vì “có thể” nghĩa là chưa chắc có sữa","en":"Eat them, as “may” means there might be none","loi":{"vi":"Chưa chắc có thì cũng chưa chắc không có. Nếu có thì sao?","en":"There might be none, but there might be some. What then?"}},
            {"vi":"Ăn thử một miếng nhỏ rồi đợi xem","en":"Try one small bite and wait to see","loi":{"vi":"Với bạn bị dị ứng, một chút sữa có thể gây chuyện gì?","en":"What could a little milk do to someone with an allergy?"}},
            {"vi":"Ăn được, nếu loại khác cùng hãng ăn không sao","en":"Eat them if another kind from that maker was fine","loi":{"vi":"Hai loại bánh có chắc làm từ những thứ giống nhau không?","en":"Are two kinds of biscuit sure to be made of the same things?"}}],
          {"vi":"Dòng chữ ấy nhắc rằng bánh có thể dính sữa lúc làm. Với bạn dị ứng, chỉ một chút cũng có thể nguy hiểm, nên phải tránh và báo người lớn.","en":"The label warns that milk may have got in when the biscuits were made. For someone with an allergy even a little can be dangerous, so avoid them and tell an adult."}),
        q("s4-bm-plan-tt4", "s4-balanced-meals", 1,
          {"vi":"Bữa trưa có cơm, rau luộc và gà rán ngập dầu. Nếu đổi gà rán thành gà luộc thì bữa ăn thay đổi thế nào?","en":"Lunch is rice, boiled greens and deep-fried chicken. What changes if the chicken is boiled instead?"},
          {"vi":"Bớt chất béo, vẫn có đạm","en":"Less fat, still with protein"},
          [{"vi":"Bớt chất đạm, vẫn nhiều béo","en":"Less protein, still a lot of fat","loi":{"vi":"Luộc hay rán thì vẫn là thịt gà. Thứ gì không còn dùng nữa?","en":"Boiled or fried, it is still chicken. What is no longer used?"}},
            {"vi":"Không còn chút chất béo nào","en":"No fat at all","loi":{"vi":"Trong thịt và da gà có sẵn chất béo không?","en":"Is there any fat in the chicken meat and skin already?"}},
            {"vi":"Có thêm chất bột đường","en":"More carbohydrates","loi":{"vi":"Món nào trong bữa cho chất bột đường? Món ấy có đổi không?","en":"Which dish gives carbohydrates? Has it changed?"}}],
          {"vi":"Gà rán ngấm nhiều dầu, gà luộc thì không. Thịt gà vẫn cho chất đạm và một ít chất béo, nên bữa ăn đỡ béo mà vẫn đủ nhóm.","en":"Fried chicken soaks up a lot of oil and boiled chicken does not. The meat still gives protein and a little fat, so the meal is less fatty and still complete."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi12Drills };
})(typeof window === 'undefined' ? globalThis : window);
