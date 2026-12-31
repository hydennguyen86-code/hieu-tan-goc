/* Bộ luyện Khoa học 4 cho các bài mới, phần 14: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-12.test.js.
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

  KL.khoahoc4BaiMoi11Drills = [
    {
      id: "khoahoc4-bm-nam-2", title: {"vi":"Khoa học 4 · Nấm quanh ta (thêm)","en":"Science 4 · Fungi around us (more)"}, goal: GOAL,
      levels: [
        lv("s4-fu-nature", "Nấm sống thế nào", "How fungi live"),
        lv("s4-fu-safety", "An toàn với nấm và đồ mốc", "Staying safe with fungi and mould")
      ],
      questions: [
        q("s4-fu-nature-de3", "s4-fungi", 1,
          {"vi":"Bảng ghi vài đặc điểm của ba loài. Nấm rơm giống con gà nhưng khác rau cải ở điều gì?","en":"The table shows some features of three living things. How is a straw mushroom like a hen but unlike a cabbage plant?"},
          {"vi":"Không tự làm ra thức ăn","en":"It does not make its own food"},
          [{"vi":"Không tự đi lại được","en":"It cannot move around","loi":{"vi":"Điều này thì cây rau cải có giống nấm không?","en":"Is the cabbage plant the same as the mushroom in this?"}},
            {"vi":"Tự đi lại được","en":"It can move around","loi":{"vi":"Con đọc lại dòng của nấm rơm. Nấm có tự đi lại không?","en":"Read the row for the mushroom again. Can it move around?"}},
            {"vi":"Tự làm ra thức ăn","en":"It makes its own food","loi":{"vi":"Con đọc lại dòng của nấm rơm. Ai trong bảng tự làm ra thức ăn?","en":"Read the row for the mushroom again. Which one in the table makes its own food?"}}],
          {"vi":"Nấm và con gà đều phải lấy thức ăn có sẵn, còn rau cải tự làm ra thức ăn nhờ lá xanh và ánh sáng. Vì vậy nấm không phải là cây.","en":"Mushrooms and hens must both take in ready-made food, but cabbage makes its own with green leaves and light. That is why a mushroom is not a plant."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Kind"},{"vi":"Tự làm thức ăn","en":"Makes food"},{"vi":"Tự đi lại","en":"Moves"}],"hang":[[{"vi":"Rau cải","en":"Cabbage"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Nấm rơm","en":"Mushroom"},{"vi":"Không","en":"No"},{"vi":"Không","en":"No"}],[{"vi":"Con gà","en":"Hen"},{"vi":"Không","en":"No"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng: rau cải tự làm thức ăn, không tự đi lại; nấm rơm không tự làm thức ăn, không tự đi lại; con gà không tự làm thức ăn, tự đi lại.","en":"Table: cabbage makes food, does not move; mushroom does not make food, does not move; hen does not make food, moves."}}),
        q("s4-fu-nature-de4", "s4-fungi", 3,
          {"vi":"Nấm men nhỏ li ti, nấm rơm có mũ, nấm mốc như lớp lông mỏng. Ba loại nấm ấy giống nhau ở điều gì?","en":"Yeast is tiny, straw mushrooms have caps, and mould looks like thin fur. What do these three fungi have in common?"},
          {"vi":"Đều lấy thức ăn có sẵn quanh chúng","en":"They all take food from what is around them"},
          [{"vi":"Đều có mũ và chân nấm","en":"They all have a cap and a stalk","loi":{"vi":"Con nhớ lại lớp mốc trên quả cam. Nó có mũ không?","en":"Think of the mould on an orange. Does it have a cap?"}},
            {"vi":"Đều ăn được khi đã nấu chín","en":"They are all safe to eat once cooked","loi":{"vi":"Đồ ăn bị mốc thì ta làm gì với nó?","en":"What do we do with mouldy food?"}},
            {"vi":"Đều cần nắng mới lớn được","en":"They all need sunlight to grow","loi":{"vi":"Nấm mốc trong góc tủ tối có nắng không?","en":"Is there any sunlight for the mould in a dark cupboard?"}}],
          {"vi":"Nấm nào cũng không có lá xanh nên không tự làm ra thức ăn. Nấm men sống nhờ bột, nấm rơm nhờ rơm, nấm mốc nhờ đồ ăn nó mọc lên.","en":"No fungus has green leaves, so none makes its own food. Yeast lives on dough, straw mushrooms on straw, and mould on the food it grows on."}),
        q("s4-fu-nature-tt3", "s4-fungi", 0,
          {"vi":"Cô Hà mua một bịch mùn gỗ trồng nấm. Hái được vài đợt thì nấm mọc thưa dần, dù vẫn tưới đều và để chỗ mát. Vì sao?","en":"Ms Ha buys a bag of sawdust for growing mushrooms. After a few pickings fewer mushrooms grow, though it is still watered and kept cool. Why?"},
          {"vi":"Nấm đã dùng gần hết thức ăn trong mùn gỗ","en":"The fungus has used up most of the food in the sawdust"},
          [{"vi":"Nấm bị thiếu nắng để làm ra thức ăn","en":"The fungus lacks sunlight to make its food","loi":{"vi":"Nấm có lá xanh để dùng ánh nắng không?","en":"Does a fungus have green leaves to use sunlight?"}},
            {"vi":"Nấm chỉ sống bằng nước nên cần tưới gấp đôi","en":"Fungus lives on water alone, so it needs twice as much","loi":{"vi":"Nếu chỉ cần nước thì sao phải trồng nấm trong mùn gỗ?","en":"If water were enough, why grow it in sawdust?"}},
            {"vi":"Bịch để lâu nên nấm đã biến thành cây","en":"The bag is old, so the fungus has turned into a plant","loi":{"vi":"Nấm và cây là hai nhóm khác nhau. Nấm lấy thức ăn từ đâu?","en":"Fungi and plants are different groups. Where does a fungus get its food?"}}],
          {"vi":"Nấm lấy thức ăn từ mùn gỗ. Qua mỗi đợt, thức ăn trong bịch ít dần nên nấm mọc thưa đi. Muốn có nhiều nấm thì phải thay bịch mới.","en":"The fungus takes its food from the sawdust. With each picking there is less food left, so fewer mushrooms grow. For more mushrooms, a new bag is needed."}),
        q("s4-fu-nature-tt4", "s4-fungi", 2,
          {"vi":"Bác Tám vun lá rụng thành đống ẩm. Nấm mọc trong đống lá và lá mục dần thành phân. Nếu bác rải lá ra sân nắng cho khô giòn thì lá thế nào?","en":"Mr Tam rakes fallen leaves into a damp heap. Fungi grow in it, and the leaves slowly rot into compost. What if the leaves are spread out in the sun until crisp and dry?"},
          {"vi":"Mục chậm hơn, vì nấm khó mọc","en":"They rot more slowly, as fungi can hardly grow"},
          [{"vi":"Mục nhanh hơn, vì nắng nuôi nấm","en":"They rot faster, as sun feeds the fungi","loi":{"vi":"Nấm sống nhờ nắng hay nhờ thứ nó mọc lên?","en":"Do fungi live on sunlight or on what they grow on?"}},
            {"vi":"Vẫn mục nhanh như lúc để đống","en":"They rot as fast as in the heap","loi":{"vi":"Nấm hay mọc ở chỗ khô hay chỗ ẩm?","en":"Do fungi like dry places or damp ones?"}},
            {"vi":"Tươi lại, vì lá lấy được nắng","en":"They turn fresh, as they get sunlight","loi":{"vi":"Lá đã rụng thì có sống lại được không?","en":"Can a fallen leaf come back to life?"}}],
          {"vi":"Nấm cần chỗ ẩm. Lá khô giòn thì nấm khó mọc, nên lá mục chậm đi nhiều.","en":"Fungi need damp. On crisp, dry leaves they can hardly grow, so the leaves rot much more slowly."}),
        q("s4-fu-safety-de3", "s4-fungi", 2,
          {"vi":"Biểu đồ minh hoạ sau mấy ngày thì bánh mì bắt đầu mốc ở ba chỗ. Nhà An mua bánh để 5 ngày nữa mới ăn. Để ở những chỗ nào thì tới hôm đó bánh chưa mốc?","en":"The chart gives an example of how many days pass before bread goes mouldy in three places. An’s family will eat the bread in 5 days. In which places will it not be mouldy by then?"},
          {"vi":"Chỗ hơi ẩm và chỗ khô","en":"The slightly damp place and the dry place"},
          [{"vi":"Chỉ chỗ khô","en":"Only the dry place","loi":{"vi":"Chỗ khô đúng là giữ được lâu nhất. Còn chỗ nào giữ được hơn 5 ngày không?","en":"The dry place does keep it longest. Does any other place keep it for more than 5 days?"}},
            {"vi":"Chỗ rất ẩm và chỗ hơi ẩm","en":"The very damp place and the slightly damp place","loi":{"vi":"Con so từng cột với 5 ngày. Cột nào thấp hơn?","en":"Compare each bar with 5 days. Which one is lower?"}},
            {"vi":"Cả ba chỗ","en":"All three places","loi":{"vi":"Con so từng cột với 5 ngày. Có cột nào thấp hơn không?","en":"Compare each bar with 5 days. Is any one lower?"}}],
          {"vi":"Chỗ hơi ẩm giữ được 6 ngày và chỗ khô giữ được 10 ngày, đều hơn 5 ngày. Chỗ rất ẩm mới 2 ngày đã mốc. Trước khi ăn vẫn phải nhìn kĩ, có mốc thì bỏ cả ổ.","en":"The slightly damp place keeps it 6 days and the dry place 10, both more than 5. In the very damp place it is mouldy after 2. Always look closely before eating, and throw the whole loaf away if there is any mould."},
          {"loai":"cot","donVi":{"vi":"ngày","en":"days"},"vach":2,"cot":[{"so":2,"nhan":{"vi":"Rất ẩm","en":"Very damp"}},{"so":6,"nhan":{"vi":"Hơi ẩm","en":"A bit damp"}},{"so":10,"nhan":{"vi":"Khô","en":"Dry"}}],"alt":{"vi":"Biểu đồ cột số ngày trước khi bánh mốc: chỗ rất ẩm 2 ngày, chỗ hơi ẩm 6 ngày, chỗ khô 10 ngày.","en":"Bar chart of days before mould: very damp 2 days, a bit damp 6 days, dry 10 days."}}),
        q("s4-fu-safety-de4", "s4-fungi", 0,
          {"vi":"An và bố thấy ổ bánh mốc trong hộp đựng bánh, rồi làm như trong sơ đồ. Cách làm đúng chưa? Nếu chưa thì sai từ bước nào?","en":"An and Dad find a mouldy loaf in the bread box and do what is shown. Is this right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 3","en":"It goes wrong at step 3"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Mốc có những hạt rất nhỏ, mắt không thấy. Chúng có thể còn ở đâu?","en":"Mould has tiny specks that we cannot see. Where might some still be?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Hít phải mốc có tốt cho đường thở không?","en":"Is breathing in mould good for your airways?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Chỉ bỏ phần có đốm thì phần nhìn sạch có chắc là chưa mốc không?","en":"If you throw away only the spots, is the clean-looking part sure to be free of mould?"}}],
          {"vi":"Hộp vừa đựng bánh mốc nên có thể còn mốc nhỏ li ti. Phải rửa sạch, lau thật khô rồi mới cho bánh mới vào.","en":"The box has just held mouldy bread, so tiny bits of mould may still be there. Wash it and dry it well before putting new bread in."},
          {"loai":"day","o":[{"vi":"Không ngửi bánh mốc","en":"Do not smell the bread"},{"vi":"Bỏ cả ổ vào túi buộc kín","en":"Bag the whole loaf, tie it"},{"vi":"Cho ngay bánh mới vào hộp","en":"Put new bread in the box"}],"alt":{"vi":"Sơ đồ ba bước làm của An và bố: Không ngửi bánh mốc; tiếp theo Bỏ cả ổ vào túi buộc kín; tiếp theo Cho ngay bánh mới vào hộp.","en":"Three-step chain of An and Dad’s work: Do not smell the bread; then Bag the whole loaf, tie it; then Put new bread in the box."}}),
        q("s4-fu-safety-tt3", "s4-fungi", 3,
          {"vi":"Tú chụp ảnh cây nấm ở góc sân trường. Điện thoại báo: “Nấm ăn được”. Tú nên làm gì?","en":"Tu takes a photo of a mushroom in the schoolyard. The phone says, “Safe to eat”. What should Tu do?"},
          {"vi":"Không hái, vì điện thoại có thể nhận nhầm","en":"Leave it, as the phone could be wrong"},
          [{"vi":"Hái về, vì điện thoại đã kiểm tra rồi","en":"Pick it, as the phone has checked it","loi":{"vi":"Nhiều nấm độc trông rất giống nấm lành. Ảnh có đủ để phân biệt không?","en":"Many poisonous mushrooms look just like safe ones. Is a photo enough to tell?"}},
            {"vi":"Chụp thêm vài ảnh cho chắc rồi hái","en":"Take more photos to be sure, then pick it","loi":{"vi":"Chụp thêm ảnh thì có thấy được chất độc bên trong không?","en":"Would more photos show the poison inside?"}},
            {"vi":"Hái về nhờ người lớn nấu thật chín","en":"Pick it and ask an adult to cook it well","loi":{"vi":"Chất độc trong nấm có mất đi khi nấu chín không?","en":"Does the poison in a mushroom go away when it is cooked?"}}],
          {"vi":"Không ai chắc được nấm mọc hoang là lành chỉ nhờ nhìn ảnh. Không hái, không chạm vào, và báo cho thầy cô.","en":"Nobody can be sure from a photo that a wild mushroom is safe. Do not pick or touch it, and tell a teacher."}),
        q("s4-fu-safety-tt4", "s4-fungi", 1,
          {"vi":"Góc tường nhà tắm hay bị mốc, người lớn vừa lau sạch. Nếu từ nay tắm xong đều mở cửa cho tường mau khô thì mốc thế nào?","en":"A corner of the bathroom wall often goes mouldy, and an adult has just cleaned it. If the door is now left open after every bath so the wall dries quickly, what about the mould?"},
          {"vi":"Lâu mọc lại hơn, vì tường bớt ẩm","en":"It takes longer to come back, as the wall is less damp"},
          [{"vi":"Mau mọc lại hơn, vì gió đem mốc vào","en":"It comes back sooner, as air brings mould in","loi":{"vi":"Mốc có thể theo gió vào thật. Nhưng rơi vào chỗ khô thì có dễ mọc không?","en":"Air can carry mould in. But does it grow easily where it is dry?"}},
            {"vi":"Như cũ, vì mốc chỉ mọc trên đồ ăn","en":"No change, as mould only grows on food","loi":{"vi":"Nếu mốc chỉ mọc trên đồ ăn thì sao góc tường này lại mốc?","en":"If mould only grew on food, why did this wall go mouldy?"}},
            {"vi":"Không mọc nữa, vì đã lau sạch một lần","en":"It never comes back, as it was cleaned once","loi":{"vi":"Trước đây lau rồi mốc có mọc lại không? Vì sao?","en":"Did it come back after cleaning before? Why?"}}],
          {"vi":"Mốc cần chỗ ẩm. Tường mau khô thì mốc khó mọc, nhưng thỉnh thoảng vẫn phải xem lại vì chỗ nào ẩm lâu thì mốc quay lại.","en":"Mould needs damp. It struggles on a wall that dries quickly, but the wall still needs checking, because mould comes back wherever it stays damp."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi11Drills };
})(typeof window === 'undefined' ? globalThis : window);
