/* Bộ luyện Khoa học 4 tìm chỗ nhầm và đổi một dữ kiện, phần 3: 6 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude đọc và làm lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc4-tim-loi-3.test.js.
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
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
    },
    'nhiet-ke': function (h) {
      var n = h.cot.length, s = '', most = 1;
      h.cot.forEach(function (c, i) {
        var cx = 200 + (i - (n - 1) / 2) * 124 + 12, Y = function (d) { return 226 - d * 4; }, d;
        s += box(cx - 9, 16, 18, 222, '#ffffff', INK, 9) + box(cx - 5, Y(c.do), 10, 238 - Y(c.do), RED, RED, 0, ' data-part="level"') + dot(cx, 244, 14, RED);
        for (d = 0; d <= 50; d += 2) s += ln(cx - (d % 10 ? 18 : 24), Y(d), cx - 11, Y(d), INK, d % 10 ? 1.5 : 2.5, ' data-deg="' + d + '"');
        for (d = 0; d <= 50; d += 10) s += tx(cx - 29, Y(d) + 7, String(d), 'end');
        s += tx(cx + 14, 34, '°C', 'start') + label(cx - 8, 286, c.nhan, 11); most = Math.max(most, rows(c.nhan, 11));
      });
      return [278 + most * 23, s];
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
    var x = { id: id, type: 'mcq', kind: /-tt[57]$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.khoahoc4TimLoi3Drills = [
    {
      id: "khoahoc4-tl-bua-an", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: bữa ăn cân đối","en":"Science 4 · Spot the slip, try a change: balanced meals"}, goal: GOAL,
      levels: [
        lv("s4-bm-groups", "Món ăn và nhóm chất", "Dishes and food groups"),
        lv("s4-bm-plan", "Đổi món cho cân đối, an toàn", "Swapping dishes safely")
      ],
      questions: [
        q("s4-bm-groups-tt5", "s4-balanced-meals", 0,
          {"vi":"Bữa trưa có cơm, cá luộc, trứng luộc và thịt gà luộc. An xem đã đủ bốn nhóm chất chưa và nghĩ như sơ đồ. An làm đúng hết chưa, hay sai ở đâu?","en":"Lunch is rice, boiled fish, boiled egg and boiled chicken. An checks if it has all four food groups and thinks as the chart shows. Is it all correct, or where does An go wrong?"},
          {"vi":"Sai bước 2, vì ba món ấy đều chung nhóm chất đạm","en":"Wrong at step 2, because those three share the protein group"},
          [{"vi":"Sai bước 1, vì trứng không phải món giàu chất đạm","en":"Wrong at step 1, because eggs are not rich in protein","loi":{"vi":"Con nhớ lại: hôm không có thịt, cá, nhà con hay thay bằng món gì?","en":"When there is no meat or fish, what often takes its place?"}},
            {"vi":"Sai bước 3, vì cơm không thuộc nhóm chất nào","en":"Wrong at step 3, because rice is not in any food group","loi":{"vi":"Cơm cho ta chất gì để chạy nhảy, học bài?","en":"What does rice give us to run and study?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Trong bốn món, món nào cho nhiều vi-ta-min và chất khoáng như rau quả?","en":"Which of the four gives as many vitamins and minerals as vegetables or fruit?"}}],
          {"vi":"Đếm nhóm chất, không đếm số món. Cá, trứng, gà đều giàu chất đạm. Bữa này còn thiếu rau hoặc quả, nên thêm một đĩa rau.","en":"Count food groups, not dishes. Fish, eggs and chicken are all rich in protein. This meal still lacks vegetables or fruit, so add a plate of greens."},
          {"loai":"day","o":[{"vi":"Cá, trứng, gà đều giàu đạm","en":"All three are rich in protein"},{"vi":"Ba món ấy là ba nhóm chất","en":"They make three groups"},{"vi":"Thêm cơm là đủ bốn nhóm","en":"Rice makes it four"}],"alt":{"vi":"Dãy 3 bước: Cá, trứng, gà đều giàu đạm; Ba món ấy là ba nhóm chất; Thêm cơm là đủ bốn nhóm.","en":"Three steps: All three are rich in protein; They make three groups; Rice makes it four."}}),
        q("s4-bm-groups-tt6", "s4-balanced-meals", 1,
          {"vi":"Bảng ghi ba món của bữa trưa. Nếu vẫn ăn ba món nhưng rau cải luộc đổi thành rau cải xào dầu ăn thì số nhóm chất trong bữa thay đổi thế nào?","en":"The table shows the three dishes for lunch. If there are still three dishes but the boiled greens become greens fried in cooking oil, how does the number of food groups change?"},
          {"vi":"Từ ba nhóm thành bốn nhóm","en":"From three groups to four"},
          [{"vi":"Vẫn ba nhóm, vì vẫn ba món","en":"Still three, as there are three dishes","loi":{"vi":"Một món có thể có nhiều hơn một nhóm chất không?","en":"Can one dish have more than one food group?"}},
            {"vi":"Còn hai nhóm, vì rau bị xào","en":"Down to two, as the greens are fried","loi":{"vi":"Xào lên thì rau có hết sạch vi-ta-min và chất khoáng không?","en":"Does frying take away all the vitamins and minerals?"}},
            {"vi":"Vẫn ba nhóm, vì dầu chỉ là gia vị","en":"Still three, as oil is just seasoning","loi":{"vi":"Dầu ăn có nhiều chất gì?","en":"What is cooking oil rich in?"}}],
          {"vi":"Dầu ăn cho thêm chất béo. Đĩa rau xào có cả chất béo lẫn vi-ta-min, chất khoáng nên ba món mà đủ bốn nhóm chất.","en":"Cooking oil adds fat. The fried greens now have fat as well as vitamins and minerals, so three dishes cover all four groups."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Dish"},{"vi":"Nhóm chất chính","en":"Main group"}],"hang":[[{"vi":"Bún","en":"Noodles"},{"vi":"Bột đường","en":"Starch"}],[{"vi":"Tôm hấp","en":"Steamed prawns"},{"vi":"Chất đạm","en":"Protein"}],[{"vi":"Rau cải luộc","en":"Boiled greens"},{"vi":"Vi-ta-min","en":"Vitamins"}]],"alt":{"vi":"Bảng. Món: Bún, Nhóm chất chính: Bột đường; Món: Tôm hấp, Nhóm chất chính: Chất đạm; Món: Rau cải luộc, Nhóm chất chính: Vi-ta-min.","en":"Table. Dish: Noodles, Main group: Starch; Dish: Steamed prawns, Main group: Protein; Dish: Boiled greens, Main group: Vitamins."}}),
        q("s4-bm-groups-tt7", "s4-balanced-meals", 2,
          {"vi":"Nhà Bình hôm nay không ăn thịt cá mà ăn đậu phụ. Bình nghĩ như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Today Binh’s family eats tofu, not meat or fish. Binh thinks as the chart shows. Check each step: is this work right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì đậu phụ được làm từ sữa bò","en":"Wrong at step 1, because tofu is made from cow’s milk","loi":{"vi":"Con hỏi người bán đậu phụ xem họ xay thứ hạt gì.","en":"Ask a tofu seller which beans they grind."}},
            {"vi":"Sai bước 2, vì món từ cây thì không có chất đạm","en":"Wrong at step 2, because food from plants has no protein","loi":{"vi":"Chất đạm chỉ có trong thịt cá, hay cả trong vài loại hạt?","en":"Is protein only in meat and fish, or in some beans too?"}},
            {"vi":"Sai bước 3, vì xay ra rồi thì đậu hết chất đạm","en":"Wrong at step 3, because once ground, the beans lose protein","loi":{"vi":"Xay hạt chỉ làm hạt nhỏ đi hay làm mất hẳn chất trong hạt?","en":"Does grinding make beans smaller or remove what is in them?"}}],
          {"vi":"Đậu nành là cây có nhiều chất đạm, đậu phụ làm từ đậu nành nên cũng vậy. Ăn cả đạm từ con vật và đạm từ cây thì bữa ăn phong phú hơn.","en":"Soya beans are plants rich in protein, and tofu is made from them. Eating protein from both animals and plants gives more variety."},
          {"loai":"day","o":[{"vi":"Đậu phụ làm từ đậu nành","en":"Tofu comes from soya"},{"vi":"Đậu nành giàu chất đạm","en":"Soya is rich in protein"},{"vi":"Vậy bữa nay vẫn có đạm","en":"So we still get protein"}],"alt":{"vi":"Dãy 3 bước: Đậu phụ làm từ đậu nành; Đậu nành giàu chất đạm; Vậy bữa nay vẫn có đạm.","en":"Three steps: Tofu comes from soya; Soya is rich in protein; So we still get protein."}}),
        q("s4-bm-groups-tt8", "s4-balanced-meals", 3,
          {"vi":"Bữa xế, Mi thường ăn một quả cam, ăn cả múi. Nếu thay bằng một hộp nước cam có pha thêm đường thì Mi nhận được gì khác đi?","en":"For a snack, Mi usually eats a whole orange, segments and all. If that is replaced with a carton of orange drink with added sugar, what changes?"},
          {"vi":"Nhiều đường hơn, ít chất xơ hơn","en":"More sugar and less fibre"},
          [{"vi":"Không khác, vì đều làm từ cam","en":"Nothing, as both come from oranges","loi":{"vi":"Lúc vắt cam, phần xơ của múi còn lại ở đâu?","en":"When oranges are juiced, where does the pulp stay?"}},
            {"vi":"Ít đường hơn, vì đã pha nước","en":"Less sugar, as water was added","loi":{"vi":"Con đọc lại đề: hộp nước cam được pha thêm thứ gì?","en":"Read again: what else was added to the drink?"}},
            {"vi":"Nhiều chất xơ hơn, vì nhiều cam","en":"More fibre, as it has more oranges","loi":{"vi":"Nước cam trong hộp có những sợi xơ như trong múi cam không?","en":"Does the drink have the fibre that the segments have?"}}],
          {"vi":"Vắt lấy nước thì bỏ mất nhiều chất xơ, lại thêm đường. Ăn cả quả tốt hơn uống nước quả đóng hộp.","en":"Juicing leaves much of the fibre behind, and sugar is added. Eating the whole fruit is better than a boxed fruit drink."}),
        q("s4-bm-plan-tt5", "s4-balanced-meals", 1,
          {"vi":"Chi muốn chọn đồ uống ít đường để uống hằng ngày và nghĩ như sơ đồ. Theo con, bài của Chi thế nào?","en":"Chi wants a drink with little sugar for every day and thinks as the chart shows. What do you think of Chi’s work?"},
          {"vi":"Sai bước 1, vì vị chua vẫn có thể nhiều đường","en":"Wrong at step 1, because a sour drink can hold much sugar"},
          [{"vi":"Sai bước 2, vì sữa chua uống không hề có vị chua","en":"Wrong at step 2, because yoghurt drinks are not sour at all","loi":{"vi":"Con nhớ lại vị của sữa chua. Có chua chút nào không?","en":"Remember the taste of yoghurt. Is it a little sour?"}},
            {"vi":"Sai bước 3, vì đồ ít đường cũng phải kiêng hẳn","en":"Wrong at step 3, because low-sugar drinks must be avoided too","loi":{"vi":"Mục đích của Chi là bỏ hẳn hay chọn loại ít đường?","en":"Does Chi want to give up drinks or pick a low-sugar one?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con thử đọc dòng ghi lượng đường trên vỏ hộp vài loại sữa chua uống.","en":"Read the sugar line on a few cartons of yoghurt drink."}}],
          {"vi":"Vị chua có thể che bớt vị ngọt, nên nếm không biết hết được. Muốn biết nhiều hay ít đường thì đọc nhãn, so số ghi trên đó.","en":"A sour taste can hide sweetness, so tasting is not enough. To know how much sugar there is, read and compare the labels."},
          {"loai":"day","o":[{"vi":"Đồ vị chua thì ít đường","en":"Sour drinks have little sugar"},{"vi":"Sữa chua uống có vị chua","en":"Yoghurt drinks are sour"},{"vi":"Vậy uống bao nhiêu cũng được","en":"So any amount is fine"}],"alt":{"vi":"Dãy 3 bước: Đồ vị chua thì ít đường; Sữa chua uống có vị chua; Vậy uống bao nhiêu cũng được.","en":"Three steps: Sour drinks have little sugar; Yoghurt drinks are sour; So any amount is fine."}}),
        q("s4-bm-plan-tt6", "s4-balanced-meals", 2,
          {"vi":"Biểu đồ ghi lượng đường thêm trong một hộp của ba loại sữa (số minh hoạ). Mỗi ngày Tí uống 2 hộp vị dâu. Nếu đổi thành 1 hộp ít đường và 1 hộp không đường thì mỗi ngày bớt được mấy phần đường?","en":"The chart shows the added sugar in one carton of three kinds of milk (made-up numbers). Ti drinks 2 strawberry cartons a day. If they become 1 low-sugar and 1 plain carton, how many parts of sugar are saved a day?"},
          {"vi":"10 phần","en":"10 parts"},
          [{"vi":"4 phần","en":"4 parts","loi":{"vi":"Con mới so một hộp với một hộp. Mỗi ngày Tí uống mấy hộp?","en":"That compares one carton with one. How many does Ti drink a day?"}},
            {"vi":"6 phần","en":"6 parts","loi":{"vi":"Con mới tính cho hộp đổi sang không đường. Còn hộp kia thì sao?","en":"That is for the carton changed to plain. What about the other?"}},
            {"vi":"12 phần","en":"12 parts","loi":{"vi":"Hộp ít đường có còn chút đường nào không?","en":"Does the low-sugar carton still have some sugar?"}}],
          {"vi":"Lúc trước: 2 × 6 = 12 phần. Sau khi đổi: 2 + 0 = 2 phần. Bớt được 12 − 2 = 10 phần đường mỗi ngày.","en":"Before: 2 × 6 = 12 parts. After: 2 + 0 = 2 parts. That saves 12 − 2 = 10 parts of sugar a day."},
          {"loai":"cot","donVi":{"vi":"phần","en":"parts"},"vach":2,"cot":[{"so":0,"nhan":{"vi":"Không đường","en":"Plain"}},{"so":2,"nhan":{"vi":"Ít đường","en":"Low sugar"}},{"so":6,"nhan":{"vi":"Vị dâu","en":"Strawberry"}}],"alt":{"vi":"Biểu đồ cột, đơn vị phần, mỗi vạch 2: Không đường 0, Ít đường 2, Vị dâu 6.","en":"Bar chart in parts, 2 per mark: Plain 0, Low sugar 2, Strawberry 6."}}),
        q("s4-bm-plan-tt7", "s4-balanced-meals", 3,
          {"vi":"Bạn Hà bị dị ứng tôm, trưa nay sang ăn cơm. Dũng cùng bố chuẩn bị như sơ đồ. Nhận xét nào về bài của Dũng là đúng?","en":"Ha is allergic to prawns and is coming for lunch. Dung and Dad get ready as the chart shows. Which comment on Dung’s work is right?"},
          {"vi":"Sai bước 3, vì nước canh đã nấu với tôm","en":"Wrong at step 3, because the broth was cooked with prawns"},
          [{"vi":"Sai bước 1, vì gà không thay được chất đạm của tôm","en":"Wrong at step 1, because chicken cannot replace prawn protein","loi":{"vi":"Thịt gà và tôm giàu cùng một nhóm chất hay khác nhóm?","en":"Are chicken and prawns rich in the same group or not?"}},
            {"vi":"Sai bước 2, vì dùng nồi riêng là không cần thiết","en":"Wrong at step 2, because a separate pot is not needed","loi":{"vi":"Chiếc nồi vừa nấu tôm có thể còn dính thứ gì?","en":"What might still be in a pot just used for prawns?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Vớt con tôm ra rồi thì trong nước canh còn gì của tôm không?","en":"Once the prawns are out, is anything from them left in the broth?"}}],
          {"vi":"Vớt tôm ra thì nước canh vẫn có chất từ tôm, bạn vẫn có thể bị dị ứng. Phải nấu riêng một món không có tôm và hỏi người lớn trước khi mời bạn ăn.","en":"Taking out the prawns still leaves some of them in the broth, so a reaction can happen. Cook a separate dish with no prawns, and ask an adult before offering food."},
          {"loai":"day","o":[{"vi":"Đổi tôm kho sang gà kho","en":"Swap prawns for chicken"},{"vi":"Kho gà bằng nồi sạch riêng","en":"Use a separate clean pot"},{"vi":"Canh tôm: vớt tôm ra cho Hà","en":"Prawn soup: take prawns out"}],"alt":{"vi":"Dãy 3 bước: Đổi tôm kho sang gà kho; Kho gà bằng nồi sạch riêng; Canh tôm: vớt tôm ra cho Hà.","en":"Three steps: Swap prawns for chicken; Use a separate clean pot; Prawn soup: take prawns out."}}),
        q("s4-bm-plan-tt8", "s4-balanced-meals", 0,
          {"vi":"Bát canh của Nam mặn quá. Nam rót thêm nước lọc vào rồi ăn hết cả bát. So với ăn hết bát canh lúc chưa thêm nước thì thế nào?","en":"Nam’s bowl of soup is too salty. Nam adds plain water and then finishes it all. How does that compare with finishing the soup before adding water?"},
          {"vi":"Vị nhạt hơn, lượng muối như cũ","en":"Less salty taste, same salt"},
          [{"vi":"Vị nhạt hơn, lượng muối ít đi","en":"Less salty taste, less salt","loi":{"vi":"Rót thêm nước vào thì muối có đi ra khỏi bát không?","en":"When water is added, does any salt leave the bowl?"}},
            {"vi":"Vị mặn như cũ, lượng muối như cũ","en":"Same taste, same salt","loi":{"vi":"Cùng chừng ấy muối mà nhiều nước hơn thì nếm thấy thế nào?","en":"With the same salt in more water, how does it taste?"}},
            {"vi":"Vị nhạt hơn, không còn muối","en":"Less salty taste, no salt left","loi":{"vi":"Nước lọc có làm muối biến mất được không?","en":"Can plain water make salt disappear?"}}],
          {"vi":"Thêm nước chỉ làm vị nhạt đi. Uống hết bát thì vẫn ăn vào ngần ấy muối. Muốn bớt muối thì nêm ít lại từ đầu hoặc chừa bớt nước canh.","en":"Water only makes it taste milder. Finish the bowl and you still take in all the salt. To cut salt, season less from the start or leave some broth."})
      ]
    },
    {
      id: "khoahoc4-tl-trao-doi", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: lấy vào và thải ra","en":"Science 4 · Spot the slip, try a change: taking in and giving out"}, goal: GOAL,
      levels: [
        lv("s4-bx-diagram", "Cây, con vật lấy gì, thải gì", "What plants and animals take in and give out"),
        lv("s4-bx-apply", "Chăm cây, chăm con vật", "Caring for plants and animals")
      ],
      questions: [
        q("s4-bx-diagram-tt5", "s4-body-exchange", 2,
          {"vi":"Hà học rằng ban ngày có nắng, cây bưởi làm ra thức ăn. Hà nghĩ thêm như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Ha has learned that in daylight a pomelo tree makes food. Ha goes on thinking as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 2, vì cây hô hấp cả ngày lẫn đêm","en":"Wrong at step 2, because plants respire day and night"},
          [{"vi":"Sai bước 1, vì có nắng thì cây không thải ô-xi","en":"Wrong at step 1, because in sunlight it gives off no oxygen","loi":{"vi":"Lúc làm ra thức ăn, cây thải ra khí gì?","en":"What gas does a plant give off while making food?"}},
            {"vi":"Sai bước 3, vì ban đêm cây không lấy khí nào","en":"Wrong at step 3, because at night it takes in no gas at all","loi":{"vi":"Ban đêm cây còn sống không? Sinh vật sống cần khí gì?","en":"Is the tree alive at night? What gas do living things need?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Ban ngày con vừa ăn vừa thở. Cây có làm hai việc cùng lúc được không?","en":"By day you can eat and breathe at once. Can a plant do two things at once?"}}],
          {"vi":"Lúc có nắng, cây vừa làm ra thức ăn vừa hô hấp. Ô-xi thải ra nhiều hơn ô-xi lấy vào nên ta dễ quên rằng cây cũng đang hô hấp.","en":"In sunlight a plant makes food and respires at once. It gives off more oxygen than it takes in, so we easily forget it is respiring too."},
          {"loai":"day","o":[{"vi":"Có nắng, cây thải khí ô-xi","en":"In sun it gives off oxygen"},{"vi":"Vậy ban ngày không hô hấp","en":"So by day it does not respire"},{"vi":"Ban đêm mới lấy khí ô-xi","en":"It takes in oxygen at night"}],"alt":{"vi":"Dãy 3 bước: Có nắng, cây thải khí ô-xi; Vậy ban ngày không hô hấp; Ban đêm mới lấy khí ô-xi.","en":"Three steps: In sun it gives off oxygen; So by day it does not respire; It takes in oxygen at night."}}),
        q("s4-bx-diagram-tt6", "s4-body-exchange", 3,
          {"vi":"Lúc thức, con thỏ ăn cỏ, uống nước, hít thở. Khi thỏ ngủ say, không ăn, không uống, việc lấy vào và thải ra của thỏ thế nào?","en":"Awake, a rabbit eats grass, drinks water and breathes. When it is fast asleep, not eating or drinking, what does it take in and give out?"},
          {"vi":"Vẫn lấy ô-xi, thải các-bô-níc","en":"Takes in oxygen, gives out carbon dioxide"},
          [{"vi":"Không lấy vào, không thải ra gì","en":"Takes in nothing, gives out nothing","loi":{"vi":"Con nhìn bụng một con vật đang ngủ. Nó có phập phồng không?","en":"Look at the belly of a sleeping animal. Does it move?"}},
            {"vi":"Lấy các-bô-níc, thải khí ô-xi","en":"Takes in carbon dioxide, gives out oxygen","loi":{"vi":"Đó là việc của con vật hay việc của cây lúc có nắng?","en":"Is that what animals do or what plants do in sunlight?"}},
            {"vi":"Chỉ thải ra, không lấy gì vào","en":"Only gives out, takes in nothing","loi":{"vi":"Muốn thở ra thì trước đó phải làm gì?","en":"What must come before breathing out?"}}],
          {"vi":"Ăn và uống có thể ngừng một lúc, nhưng hô hấp thì không. Ngủ hay thức, con vật luôn lấy khí ô-xi và thải khí các-bô-níc.","en":"Eating and drinking can stop for a while, but breathing cannot. Asleep or awake, animals always take in oxygen and give out carbon dioxide."}),
        q("s4-bx-diagram-tt7", "s4-body-exchange", 1,
          {"vi":"Khoa xem ngựa chạy ở trường đua rồi ghi lại như sơ đồ. Theo con, bài của Khoa thế nào?","en":"Khoa watches horses run at a racetrack and writes what the chart shows. What do you think of Khoa’s work?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì ngựa lấy khí các-bô-níc để thở","en":"Wrong at step 1, because horses need carbon dioxide to breathe","loi":{"vi":"Con vật cần khí gì để sống, và thở ra khí gì?","en":"What gas do animals need, and what gas do they breathe out?"}},
            {"vi":"Sai bước 2, vì chỉ có người mới đổ mồ hôi","en":"Wrong at step 2, because only people can sweat","loi":{"vi":"Con để ý lưng con ngựa vừa chạy xong. Lông nó khô hay ướt?","en":"Look at the back of a horse after a run. Is its coat dry or wet?"}},
            {"vi":"Sai bước 3, vì chỉ phân, nước tiểu là chất thải","en":"Wrong at step 3, because only dung and urine are waste","loi":{"vi":"Thứ cơ thể đưa ra ngoài có thể đi qua những đường nào?","en":"By which ways can things leave the body?"}}],
          {"vi":"Cơ thể thải ra theo nhiều đường: hơi thở, mồ hôi, nước tiểu và phân. Chạy nhiều mất nước nên phải cho ngựa uống nước.","en":"A body gives things out in many ways: breath, sweat, urine and dung. Running loses water, so the horse needs to drink."},
          {"loai":"day","o":[{"vi":"Thở ra khí các-bô-níc","en":"It breathes out carbon dioxide"},{"vi":"Chạy nhiều, ngựa đổ mồ hôi","en":"Running makes it sweat"},{"vi":"Cả hai đều là thứ thải ra","en":"Both are given out"}],"alt":{"vi":"Dãy 3 bước: Thở ra khí các-bô-níc; Chạy nhiều, ngựa đổ mồ hôi; Cả hai đều là thứ thải ra.","en":"Three steps: It breathes out carbon dioxide; Running makes it sweat; Both are given out."}}),
        q("s4-bx-diagram-tt8", "s4-body-exchange", 0,
          {"vi":"Trong một hộp kính kín có đất ẩm, nhiều cỏ và một con ốc sên. Đặt ở chỗ sáng, ốc sống khoẻ nhiều ngày. Nếu đem cả hộp vào tủ tối hẳn nhiều ngày thì khí trong hộp thay đổi thế nào?","en":"A closed glass box holds damp soil, plenty of grass and one snail. In a bright place the snail stays well for days. If the whole box goes into a pitch-dark cupboard for days, how does the air inside change?"},
          {"vi":"Khí ô-xi ít dần đi","en":"There is less and less oxygen"},
          [{"vi":"Khí ô-xi nhiều dần lên","en":"There is more and more oxygen","loi":{"vi":"Cỏ thải ra khí ô-xi khi có điều kiện gì?","en":"What does grass need in order to give off oxygen?"}},
            {"vi":"Khí các-bô-níc ít dần đi","en":"There is less carbon dioxide","loi":{"vi":"Trong tối, thứ gì trong hộp còn dùng khí các-bô-níc?","en":"In the dark, does anything in the box use up carbon dioxide?"}},
            {"vi":"Các khí vẫn y như lúc ở chỗ sáng","en":"The gases stay as they were","loi":{"vi":"Ở chỗ sáng cỏ làm được việc gì mà trong tối không làm được?","en":"What can grass do in the light that it cannot do in the dark?"}}],
          {"vi":"Trong tối cỏ không làm ra thức ăn nên không thải ô-xi, mà cả cỏ và ốc vẫn hô hấp, lấy ô-xi. Đừng nhốt con vật trong hộp kín con nhé.","en":"In the dark the grass makes no food and gives off no oxygen, while both grass and snail still use oxygen. Never shut an animal in a sealed box."}),
        q("s4-bx-apply-tt5", "s4-body-exchange", 3,
          {"vi":"Chậu rau thơm bị ỉu, đất trong chậu khô. Lan định chăm cây như sơ đồ. Nhận xét nào về bài của Lan là đúng?","en":"A pot of herbs is drooping and its soil is dry. Lan plans to care for it as the chart shows. Which comment on Lan’s work is right?"},
          {"vi":"Sai bước 1, vì cây hút nước chủ yếu nhờ rễ","en":"Wrong at step 1, because plants take in water mostly by roots"},
          [{"vi":"Sai bước 2, vì phải lau khô lá thì cây mới tươi","en":"Wrong at step 2, because leaves must be wiped dry first","loi":{"vi":"Lá khô hay ướt có giúp rễ có thêm nước không?","en":"Do dry or wet leaves give the roots more water?"}},
            {"vi":"Sai bước 3, vì đất khô giúp rễ hút nước tốt hơn","en":"Wrong at step 3, because dry soil helps roots take in water","loi":{"vi":"Đất khô thì còn nước cho rễ hút không?","en":"If the soil is dry, is there water for the roots?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Người trồng rau thường tưới vào đâu: gốc cây hay chỉ mặt lá?","en":"Where do growers water: at the base or only on the leaves?"}}],
          {"vi":"Rễ lấy nước và chất khoáng từ đất, rồi nước đi lên lá. Cây ỉu vì đất khô thì phải tưới vào gốc cho đất ẩm.","en":"Roots take water and minerals from the soil, and water goes up to the leaves. If a plant droops because the soil is dry, water the soil."},
          {"loai":"day","o":[{"vi":"Cây hút nước chủ yếu qua lá","en":"Leaves take in most water"},{"vi":"Nên chỉ phun ướt mặt lá","en":"So spray only the leaves"},{"vi":"Để đất khô cũng không sao","en":"Dry soil does not matter"}],"alt":{"vi":"Dãy 3 bước: Cây hút nước chủ yếu qua lá; Nên chỉ phun ướt mặt lá; Để đất khô cũng không sao.","en":"Three steps: Leaves take in most water; So spray only the leaves; Dry soil does not matter."}}),
        q("s4-bx-apply-tt6", "s4-body-exchange", 1,
          {"vi":"Chậu cây ở ban công nắng, nhiều gió, mỗi ngày tưới một ca nước thì đất vừa ẩm. Nếu chuyển vào hành lang râm, ít gió và vẫn tưới mỗi ngày một ca thì đất trong chậu dễ thế nào?","en":"A pot on a sunny, windy balcony gets one jug of water a day, and the soil stays just damp. If it moves to a shady hallway with little wind and still gets one jug a day, what is likely?"},
          {"vi":"Ngày càng ướt, dễ úng rễ","en":"Wetter each day, bad for roots"},
          [{"vi":"Mau khô hơn, phải tưới thêm","en":"It dries faster and needs more","loi":{"vi":"Chỗ nào nước bay hơi nhanh hơn: nắng gió hay râm mát?","en":"Where does water dry up faster: in sun and wind or in shade?"}},
            {"vi":"Vẫn vừa ẩm như ở ban công","en":"Just damp, as on the balcony","loi":{"vi":"Lượng nước tưới như cũ, còn lượng nước mất đi có như cũ không?","en":"The same water goes in. Does the same amount go out?"}},
            {"vi":"Lúc đầu ướt, sau đó khô cứng","en":"Wet at first, then dry and hard","loi":{"vi":"Ngày nào cũng tưới mà nước mất ít thì đất có khô cứng được không?","en":"If water is added daily and little is lost, can it dry hard?"}}],
          {"vi":"Ở chỗ râm, nước thoát qua lá và bay hơi từ đất chậm hơn. Nước vào như cũ, nước ra ít đi nên đất úng. Sờ đất thấy khô mới tưới.","en":"In shade, water leaves through leaves and soil more slowly. The same goes in and less goes out, so the soil gets waterlogged. Water only when the soil feels dry."}),
        q("s4-bx-apply-tt7", "s4-body-exchange", 0,
          {"vi":"Minh tưới 300 g nước cho một cây cà chua ngoài nắng, đất hút hết. Minh nghĩ như sơ đồ. Minh làm đúng hết chưa, hay sai ở đâu?","en":"Minh gives 300 g of water to a tomato plant in the sun and the soil soaks it all up. Minh thinks as the chart shows. Is it all correct, or where does Minh go wrong?"},
          {"vi":"Sai bước 3, vì nhiều nước thoát ra ngoài qua lá","en":"Wrong at step 3, because much water leaves through the leaves"},
          [{"vi":"Sai bước 1, vì rễ chỉ giữ cây, không hút nước","en":"Wrong at step 1, because roots only hold the plant, not drink","loi":{"vi":"Nếu rễ không hút nước thì tưới vào đất để làm gì?","en":"If roots took in no water, why would we water the soil?"}},
            {"vi":"Sai bước 2, vì nước chỉ nằm lại dưới rễ","en":"Wrong at step 2, because water just stays down at the roots","loi":{"vi":"Lá tươi mọng nước. Nước ấy từ đâu lên?","en":"Fresh leaves are full of water. Where does it come from?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Nếu ngày nào cũng nặng thêm như thế thì sau một tháng cây nặng bao nhiêu?","en":"If it gained that much daily, how heavy would it be in a month?"}}],
          {"vi":"Cây chỉ giữ lại một phần nhỏ. Phần lớn nước đi qua thân, lên lá rồi thoát ra không khí thành hơi nước, vì vậy phải tưới thường xuyên.","en":"The plant keeps only a little. Most water goes up the stem to the leaves and into the air as vapour, so plants need watering often."},
          {"loai":"day","o":[{"vi":"Rễ cây hút nước từ đất","en":"Roots take water from soil"},{"vi":"Nước đi lên thân và lá","en":"It goes to stem and leaves"},{"vi":"Mai cây nặng thêm 300 g","en":"Next day it is 300 g heavier"}],"alt":{"vi":"Dãy 3 bước: Rễ cây hút nước từ đất; Nước đi lên thân và lá; Mai cây nặng thêm 300 g.","en":"Three steps: Roots take water from soil; It goes to stem and leaves; Next day it is 300 g heavier."}}),
        q("s4-bx-apply-tt8", "s4-body-exchange", 2,
          {"vi":"Thỏ nuôi ở nhà ăn rau tươi mọng nước nên uống ít nước. Nếu tuần này không có rau, phải cho thỏ ăn cỏ khô thì cần để ý điều gì?","en":"A pet rabbit eats fresh, juicy greens, so it drinks little water. If there are no greens this week and it must eat dry hay, what needs attention?"},
          {"vi":"Thỏ cần uống nhiều nước hơn","en":"It needs to drink more water"},
          [{"vi":"Thỏ cần uống ít nước hơn","en":"It needs to drink less water","loi":{"vi":"Rau tươi và cỏ khô, thứ nào có sẵn nhiều nước?","en":"Which already holds more water, fresh greens or hay?"}},
            {"vi":"Thỏ uống nước như mọi tuần","en":"It drinks the same as every week","loi":{"vi":"Trước đây thỏ còn lấy nước từ đâu, ngoài bát nước?","en":"Besides the bowl, where did it get water before?"}},
            {"vi":"Thỏ không cần uống nước nữa","en":"It needs no water any more","loi":{"vi":"Con vật có thể sống mà không lấy nước vào không?","en":"Can an animal live without taking in water?"}}],
          {"vi":"Con vật lấy nước từ cả thức ăn lẫn nước uống. Cỏ khô có rất ít nước nên bát nước phải luôn đầy và sạch.","en":"Animals get water from food as well as from drinking. Hay holds very little water, so keep the bowl full and clean."})
      ]
    },
    {
      id: "khoahoc4-tl-nam", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: nấm","en":"Science 4 · Spot the slip, try a change: fungi"}, goal: GOAL,
      levels: [
        lv("s4-fu-nature", "Nấm sống thế nào, giúp gì", "How fungi live and help"),
        lv("s4-fu-safety", "Nấm mốc và nấm lạ", "Mould and wild mushrooms")
      ],
      questions: [
        q("s4-fu-nature-tt5", "s4-fungi", 1,
          {"vi":"Ngọc được cho một bịch nấm đang mọc, để ở góc nhà mát và ẩm. Ngọc nghĩ như sơ đồ. Theo con, bài của Ngọc thế nào?","en":"Ngoc is given a growing bag of mushrooms, kept in a cool, damp corner. Ngoc thinks as the chart shows. What do you think of Ngoc’s work?"},
          {"vi":"Sai bước 1, vì nấm không phải là cây xanh","en":"Wrong at step 1, because mushrooms are not green plants"},
          [{"vi":"Sai bước 2, vì cây xanh không cần tới ánh nắng","en":"Wrong at step 2, because green plants do not need sunlight","loi":{"vi":"Cây xanh để trong tủ tối nhiều ngày thì ra sao?","en":"What happens to a green plant left in a dark cupboard for days?"}},
            {"vi":"Sai bước 3, vì phải đem nấm vào ngăn đá tủ lạnh","en":"Wrong at step 3, because the bag must go into the freezer","loi":{"vi":"Nấm đang mọc tốt ở chỗ mát và ẩm. Có cần đổi chỗ không?","en":"They are growing well where it is cool and damp. Must they move?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con nhìn cây nấm: có lá xanh không? Nó lấy thức ăn từ đâu?","en":"Look at a mushroom. Does it have green leaves? Where is its food?"}}],
          {"vi":"Nấm không có lá xanh, không tự làm ra thức ăn mà lấy thức ăn có sẵn trong bịch. Đem phơi nắng thì nấm khô héo, cứ để chỗ mát và ẩm.","en":"Mushrooms have no green leaves and cannot make food. They feed on what is in the bag. Sun would dry them out, so keep them cool and damp."},
          {"loai":"day","o":[{"vi":"Nấm là một loại cây xanh","en":"Mushrooms are green plants"},{"vi":"Cây xanh cần nắng để lớn","en":"Green plants need sunlight"},{"vi":"Phải đem bịch nấm ra nắng","en":"So put the bag in the sun"}],"alt":{"vi":"Dãy 3 bước: Nấm là một loại cây xanh; Cây xanh cần nắng để lớn; Phải đem bịch nấm ra nắng.","en":"Three steps: Mushrooms are green plants; Green plants need sunlight; So put the bag in the sun."}}),
        q("s4-fu-nature-tt6", "s4-fungi", 2,
          {"vi":"Bột bánh đã trộn nấm men để trong tủ lạnh cả đêm gần như không nở. Sáng ra, người lớn đem bát bột tới góc bếp ấm và để một giờ, nhiệt độ như hình. Bột thế nào?","en":"Dough mixed with yeast hardly rises in the fridge all night. In the morning an adult puts the bowl in a warm corner of the kitchen for an hour, at the temperatures shown. What happens?"},
          {"vi":"Bột nở phồng lên","en":"The dough rises"},
          [{"vi":"Bột không nở, vì men đã chết","en":"It does not rise, as the yeast died","loi":{"vi":"Ở chỗ lạnh, nấm men chết hẳn hay chỉ làm việc rất chậm?","en":"In the cold, does yeast die or just work very slowly?"}},
            {"vi":"Bột không nở, vì để quá lâu","en":"It does not rise, as it is too late","loi":{"vi":"Suốt đêm lạnh, nấm men đã dùng nhiều hay ít thức ăn trong bột?","en":"In the cold night, did the yeast use much of its food?"}},
            {"vi":"Bột co nhỏ lại, vì gặp ấm","en":"It shrinks, as it gets warm","loi":{"vi":"Nấm men thích chỗ ấm hay chỗ lạnh?","en":"Does yeast like it warm or cold?"}}],
          {"vi":"Lạnh chỉ làm nấm men hoạt động rất chậm. Gặp ấm, nấm men lại tạo bọt khí và bột nở. Thợ bánh hay dùng cách này để nhào bột từ tối hôm trước.","en":"Cold only makes yeast work very slowly. In the warmth it makes gas bubbles again and the dough rises. Bakers use this to prepare dough the night before."},
          {"loai":"nhiet-ke","cot":[{"do":6,"nhan":{"vi":"Tủ lạnh","en":"Fridge"}},{"do":32,"nhan":{"vi":"Góc bếp","en":"Kitchen"}}],"alt":{"vi":"Hai nhiệt kế: tủ lạnh 6 °C, góc bếp 32 °C.","en":"Two thermometers: fridge 6 °C, kitchen corner 32 °C."}}),
        q("s4-fu-nature-tt7", "s4-fungi", 3,
          {"vi":"Phong xem gói men khô dùng làm bánh bao ở bếp rồi nghĩ như sơ đồ. Nhận xét nào về bài của Phong là đúng?","en":"Phong looks at the dry yeast kept in the kitchen for steamed buns and thinks as the chart shows. Which comment on Phong’s work is right?"},
          {"vi":"Sai bước 2, vì nấm men là sinh vật sống","en":"Wrong at step 2, because yeast is a living thing"},
          [{"vi":"Sai bước 1, vì nấm men làm cho bột đặc lại","en":"Wrong at step 1, because yeast makes the dough dense","loi":{"vi":"Bánh bao có men thì ruột xốp hay đặc?","en":"Are buns made with yeast fluffy or dense inside?"}},
            {"vi":"Sai bước 3, vì men chỉ làm việc khi đông đá","en":"Wrong at step 3, because yeast works only when frozen","loi":{"vi":"Người ta ủ bột ở chỗ ấm hay chỗ lạnh?","en":"Do people leave dough to rise in a warm or a cold place?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Nấm men, nấm rơm, nấm mốc có chung một tên gọi. Vì sao vậy?","en":"Yeast, mushrooms and mould belong to one group. Why is that?"}}],
          {"vi":"Gói men khô trông như bột nhưng có rất nhiều nấm men li ti còn sống, đang nghỉ. Nước quá nóng làm nấm men chết, nên người ta pha men bằng nước ấm vừa.","en":"Dry yeast looks like powder but holds many tiny living yeasts at rest. Very hot water kills them, so bakers use water that is just warm."},
          {"loai":"day","o":[{"vi":"Men làm bánh nở xốp","en":"Yeast makes buns fluffy"},{"vi":"Men không phải vật sống","en":"Yeast is not alive"},{"vi":"Pha nước sôi cũng được","en":"Boiling water is fine too"}],"alt":{"vi":"Dãy 3 bước: Men làm bánh nở xốp; Men không phải vật sống; Pha nước sôi cũng được.","en":"Three steps: Yeast makes buns fluffy; Yeast is not alive; Boiling water is fine too."}}),
        q("s4-fu-nature-tt8", "s4-fungi", 0,
          {"vi":"Trong rừng, nấm cùng những sinh vật nhỏ khác làm lá rụng mục đi. Giả sử chúng biến mất hết, còn cây vẫn rụng lá hằng năm. Sau nhiều năm khu rừng dễ thế nào?","en":"In a forest, fungi and other tiny living things make fallen leaves rot. Suppose they all vanish, while the trees still drop leaves each year. After many years, what is likely?"},
          {"vi":"Lá chất dày, đất kém màu mỡ","en":"Leaves pile up and the soil gets poorer"},
          [{"vi":"Lá vẫn mục hết như mọi năm","en":"Leaves rot away as they always did","loi":{"vi":"Lá mục đi là nhờ thứ gì? Thứ đó còn không?","en":"What makes leaves rot? Is it still there?"}},
            {"vi":"Lá chất dày, đất màu mỡ hơn","en":"Leaves pile up and the soil gets richer","loi":{"vi":"Lá chưa mục thì chất khoáng trong lá đã trở về đất chưa?","en":"If leaves have not rotted, are their minerals back in the soil?"}},
            {"vi":"Lá ít đi, cây rừng lớn nhanh hơn","en":"Fewer leaves, and the trees grow faster","loi":{"vi":"Cây vẫn rụng lá hằng năm. Lá ấy đi đâu?","en":"The trees still drop leaves each year. Where do they go?"}}],
          {"vi":"Nấm làm lá, gỗ mục và trả chất khoáng về đất cho cây dùng lại. Mất nấm thì lá chất đống mà đất thiếu chất khoáng dần.","en":"Fungi rot leaves and wood and return minerals to the soil for plants to use again. Without them, leaves pile up while the soil runs short of minerals."}),
        q("s4-fu-safety-tt5", "s4-fungi", 2,
          {"vi":"Trong tủ bếp có một gói lạc bị mốc vài hạt. Quỳnh và bố xử lí như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A pack of peanuts in the kitchen cupboard has a few mouldy ones. Quynh and Dad deal with it as the chart shows. Check each step: is this work right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì gói kín lại thì mốc lan ra nhiều hơn","en":"Wrong at step 1, because wrapping it up spreads the mould","loi":{"vi":"Để hở và gói kín, cách nào ít làm bụi mốc bay ra?","en":"Open or wrapped, which lets less mould dust fly about?"}},
            {"vi":"Sai bước 2, vì hạt trông sạch thì giữ lại ăn","en":"Wrong at step 2, because the clean-looking nuts can be kept","loi":{"vi":"Mắt mình có nhìn thấy hết chỗ mốc không?","en":"Can our eyes see all of the mould?"}},
            {"vi":"Sai bước 3, vì mốc không ưa chỗ ẩm, khỏi lau","en":"Wrong at step 3, because mould dislikes damp, so no wiping","loi":{"vi":"Mùa mưa ẩm hay mùa khô thì đồ dễ mốc hơn?","en":"Do things go mouldy more easily in wet or dry weather?"}}],
          {"vi":"Mốc lan ra cả chỗ chưa nhìn thấy nên phải bỏ cả gói, không ngửi. Lạc mốc rất hại. Chỗ cất khô ráo thì gói mới lâu mốc.","en":"Mould spreads to parts we cannot see, so throw away the whole pack and do not smell it. Mouldy peanuts are very harmful. A dry cupboard keeps the new pack longer."},
          {"loai":"day","o":[{"vi":"Không ngửi, gói kín lại","en":"Do not smell it, wrap it up"},{"vi":"Bỏ cả gói, không giữ hạt nào","en":"Throw the whole pack away"},{"vi":"Người lớn lau khô tủ","en":"An adult dries the cupboard"}],"alt":{"vi":"Dãy 3 bước: Không ngửi, gói kín lại; Bỏ cả gói, không giữ hạt nào; Người lớn lau khô tủ.","en":"Three steps: Do not smell it, wrap it up; Throw the whole pack away; An adult dries the cupboard."}}),
        q("s4-fu-safety-tt6", "s4-fungi", 3,
          {"vi":"Biểu đồ ghi lạc giữ được mấy ngày thì bắt đầu mốc (số minh hoạ). Nhà Tâm cần giữ lạc 8 ngày. Nếu không để lọ kín mà để túi mở ở góc bếp ẩm thì lạc mốc sớm hơn ngày cần dùng mấy ngày?","en":"The chart shows how many days peanuts keep before going mouldy (made-up numbers). Tam’s family needs them to last 8 days. If they are left in an open bag in a damp corner, not in a closed jar, how many days too early do they go mouldy?"},
          {"vi":"6 ngày","en":"6 days"},
          [{"vi":"2 ngày","en":"2 days","loi":{"vi":"Đó là số ngày túi mở giữ được. Nhà Tâm cần mấy ngày?","en":"That is how long the open bag lasts. How many days are needed?"}},
            {"vi":"7 ngày","en":"7 days","loi":{"vi":"Mỗi hình trong biểu đồ là mấy ngày?","en":"How many days does each picture stand for?"}},
            {"vi":"8 ngày","en":"8 days","loi":{"vi":"Đó là so túi mở với lọ kín. Đề hỏi so với ngày nào?","en":"That compares the bag with the jar. What does the question compare with?"}}],
          {"vi":"Túi mở: 1 hình là 2 ngày. Cần 8 ngày nên mốc sớm 8 − 2 = 6 ngày. Lọ kín, khô giữ được 5 × 2 = 10 ngày thì đủ.","en":"Open bag: 1 picture is 2 days. They need 8 days, so it is 8 − 2 = 6 days too early. A closed, dry jar lasts 5 × 2 = 10 days, which is enough."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"ngày","en":"days"},"hang":[{"soHinh":5,"nhan":{"vi":"Lọ kín, khô","en":"Dry jar"}},{"soHinh":1,"nhan":{"vi":"Túi mở, ẩm","en":"Damp bag"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 2 ngày: Lọ kín, khô 5 hình, Túi mở, ẩm 1 hình.","en":"Picture chart, each picture is 2 days: Dry jar 5 pictures, Damp bag 1 pictures."}}),
        q("s4-fu-safety-tt7", "s4-fungi", 1,
          {"vi":"Em bé hàng xóm vừa cắn một miếng nấm lạ ngoài vườn, chưa thấy đau gì. Sơn định làm như sơ đồ. Theo con, bài của Sơn thế nào?","en":"A neighbour’s toddler has just bitten a wild mushroom in the garden and feels fine so far. Son plans to do what the chart shows. What do you think of Son’s work?"},
          {"vi":"Sai bước 3, vì phải đi khám ngay, không chờ","en":"Wrong at step 3, because the child must see a doctor at once"},
          [{"vi":"Sai bước 1, vì chưa đau thì chưa cần gọi ai","en":"Wrong at step 1, because with no pain, there is no need to call","loi":{"vi":"Ai có thể đưa em bé đi khám được?","en":"Who can take the child to a doctor?"}},
            {"vi":"Sai bước 2, vì phải vứt mẩu nấm đi cho sạch","en":"Wrong at step 2, because the mushroom must be thrown away","loi":{"vi":"Bác sĩ cần biết em bé ăn phải loại nấm nào bằng cách nào?","en":"How can the doctor find out which mushroom it was?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Chất độc của nấm có làm người ta đau ngay lập tức không?","en":"Does mushroom poison always hurt straight away?"}}],
          {"vi":"Nhiều loại nấm độc nhiều giờ sau mới làm đau, lúc đó đã nguy hiểm. Báo người lớn và đi khám ngay, đem theo mẩu nấm bọc trong túi.","en":"Many poisonous mushrooms cause pain only hours later, when it is already dangerous. Tell an adult and go to a doctor at once, with the mushroom in a bag."},
          {"loai":"day","o":[{"vi":"Gọi người lớn tới ngay","en":"Call an adult at once"},{"vi":"Giữ mẩu nấm cho bác sĩ xem","en":"Keep it for the doctor"},{"vi":"Chờ em bé đau rồi mới đi khám","en":"Wait for pain, then go"}],"alt":{"vi":"Dãy 3 bước: Gọi người lớn tới ngay; Giữ mẩu nấm cho bác sĩ xem; Chờ em bé đau rồi mới đi khám.","en":"Three steps: Call an adult at once; Keep it for the doctor; Wait for pain, then go."}}),
        q("s4-fu-safety-tt8", "s4-fungi", 0,
          {"vi":"Bánh ít vừa hấp, để nguội hẳn rồi mới cho vào hộp khô thì lâu mốc. Nếu đậy kín hộp ngay lúc bánh còn bốc hơi nóng rồi để ngoài bếp thì sao?","en":"Steamed rice cakes keep longer if they cool fully before going into a dry box. If the box is shut tight while they are still steaming and left in the kitchen, what happens?"},
          {"vi":"Mau mốc hơn, vì trong hộp ẩm","en":"They go mouldy sooner, as it is damp"},
          [{"vi":"Lâu mốc hơn, vì hơi nóng ở lại","en":"They keep longer, as heat stays in","loi":{"vi":"Hơi nóng nguội đi thì biến thành gì trên nắp hộp?","en":"When the steam cools, what forms on the lid?"}},
            {"vi":"Lâu mốc như cũ, vì hộp vẫn kín","en":"They keep as long, as the box is shut","loi":{"vi":"Hai lần đều đậy kín. Bên trong hộp có gì khác nhau?","en":"Both boxes are shut. What differs inside?"}},
            {"vi":"Không mốc, vì bánh đã chín","en":"They never go mouldy, as they are cooked","loi":{"vi":"Cơm đã nấu chín để lâu có bị mốc không?","en":"Can cooked rice go mouldy when kept for long?"}}],
          {"vi":"Hơi nước nguội đi đọng thành giọt trên nắp và trên bánh. Trong hộp vừa ẩm vừa ấm, đúng chỗ nấm mốc ưa thích.","en":"The steam cools into drops on the lid and the cakes. Inside it is damp and warm, just what mould likes."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4TimLoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);
