/* Bộ luyện Khoa học 4 cho các bài mới, phần 12: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-10.test.js.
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

  KL.khoahoc4BaiMoi9Drills = [
    {
      id: "khoahoc4-bm-chuoi-thuc-an-2", title: {"vi":"Khoa học 4 · Chuỗi thức ăn (thêm)","en":"Science 4 · Food chains (more)"}, goal: GOAL,
      levels: [
        lv("s4-fc-read", "Đọc chuỗi thức ăn", "Reading a food chain"),
        lv("s4-fc-balance", "Một loài đổi, loài khác đổi theo", "One change leads to another")
      ],
      questions: [
        q("s4-fc-read-de3", "s4-food-chains", 1,
          {"vi":"Bảng ghi thức ăn của bốn con vật ở bãi cỏ. Dựa vào bảng, chuỗi thức ăn dài nhất vẽ được có mấy mắt xích, tính cả cây?","en":"The table shows what four animals in a meadow eat. Using the table, how many links are in the longest food chain you can draw, counting the plant?"},
          {"vi":"4 mắt xích","en":"4 links"},
          [{"vi":"3 mắt xích","en":"3 links","loi":{"vi":"Con tính cả cây đứng đầu chuỗi chưa?","en":"Does your count include the plant at the start?"}},
            {"vi":"5 mắt xích","en":"5 links","loi":{"vi":"Trong bảng, ong mật ăn gì? Có con nào ăn ong mật không?","en":"In the table, what does the honeybee eat? Does anything eat the honeybee?"}},
            {"vi":"2 mắt xích","en":"2 links","loi":{"vi":"Con bắt đầu từ lá cỏ, rồi tìm tiếp: con vừa có tên bị con nào ăn?","en":"Start from the grass and keep asking: what eats the animal you just named?"}}],
          {"vi":"Chuỗi dài nhất là Lá cỏ → Dế mèn → Cóc → Rắn, có 4 mắt xích. Ong mật ăn mật hoa nên không nối được vào chuỗi này.","en":"The longest chain is Grass → Cricket → Toad → Snake, with 4 links. The honeybee eats nectar, so it does not join this chain."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Thức ăn","en":"Food"}],"hang":[[{"vi":"Dế mèn","en":"Cricket"},{"vi":"Lá cỏ","en":"Grass"}],[{"vi":"Cóc","en":"Toad"},{"vi":"Dế mèn","en":"Cricket"}],[{"vi":"Rắn","en":"Snake"},{"vi":"Cóc","en":"Toad"}],[{"vi":"Ong mật","en":"Honeybee"},{"vi":"Mật hoa","en":"Nectar"}]],"alt":{"vi":"Bảng thức ăn: Dế mèn ăn lá cỏ; Cóc ăn dế mèn; Rắn ăn cóc; Ong mật ăn mật hoa.","en":"Feeding table: Cricket eats grass; Toad eats cricket; Snake eats toad; Honeybee eats nectar."}}),
        q("s4-fc-read-de4", "s4-food-chains", 3,
          {"vi":"Bảng ghi hai chuỗi thức ăn, đọc từ trái sang phải theo chiều mũi tên. Theo bảng, chuột ăn gì và bị con nào ăn?","en":"The table shows two food chains. Read them left to right, the way the arrows go. According to the table, what does the mouse eat, and what eats it?"},
          {"vi":"Ăn hạt kê, củ sắn; bị rắn, cáo ăn","en":"Eats millet and cassava; eaten by snake and fox"},
          [{"vi":"Ăn rắn, cáo; bị hạt kê, củ sắn ăn","en":"Eats snake and fox; eaten by millet and cassava","loi":{"vi":"Mũi tên đi từ thức ăn sang con ăn nó. Vậy thứ đứng trước chuột là gì của chuột?","en":"The arrow goes from food to eater. So what is the thing before the mouse?"}},
            {"vi":"Chỉ ăn hạt kê và chỉ bị rắn ăn","en":"Eats only millet; eaten only by snake","loi":{"vi":"Chuột có mặt trong mấy chuỗi của bảng?","en":"How many chains in the table have the mouse in them?"}},
            {"vi":"Ăn hạt kê, rắn; bị củ sắn, cáo ăn","en":"Eats millet and snake; eaten by cassava and fox","loi":{"vi":"Con tách riêng những gì đứng trước chuột và những con đứng sau chuột.","en":"Separate what comes before the mouse from what comes after it."}}],
          {"vi":"Đứng trước chuột là hạt kê và củ sắn, đó là thức ăn của chuột. Đứng sau chuột là rắn và cáo, chúng ăn chuột.","en":"Before the mouse come millet and cassava, its food. After it come the snake and the fox, which eat it."},
          {"loai":"bang","cot":[{"vi":"Chuỗi","en":"Chain"},{"vi":"Đầu","en":"First"},{"vi":"Giữa","en":"Middle"},{"vi":"Cuối","en":"Last"}],"hang":[[{"vi":"Chuỗi 1","en":"Chain 1"},{"vi":"Hạt kê","en":"Millet"},{"vi":"Chuột","en":"Mouse"},{"vi":"Rắn","en":"Snake"}],[{"vi":"Chuỗi 2","en":"Chain 2"},{"vi":"Củ sắn","en":"Cassava"},{"vi":"Chuột","en":"Mouse"},{"vi":"Cáo","en":"Fox"}]],"alt":{"vi":"Bảng hai chuỗi, đọc từ trái sang phải: chuỗi 1 là hạt kê, chuột, rắn; chuỗi 2 là củ sắn, chuột, cáo.","en":"Table of two chains, read left to right: Chain 1 is millet, mouse, snake; Chain 2 is cassava, mouse, fox."}}),
        q("s4-fc-read-tt3", "s4-food-chains", 0,
          {"vi":"Sáng nay bé Na uống một ly sữa bò tươi. Con bò ấy ăn cỏ ngoài đồng. Lần ngược chuỗi thức ăn của bé Na thì mắt xích đầu tiên là gì?","en":"This morning little Na drank a glass of fresh cow’s milk. The cow eats grass in the field. Follow Na’s food chain back to the start: what is the first link?"},
          {"vi":"Cỏ","en":"The grass"},
          [{"vi":"Con bò","en":"The cow","loi":{"vi":"Con bò có tự làm ra thức ăn cho nó không?","en":"Can the cow make its own food?"}},
            {"vi":"Đất ngoài đồng","en":"The soil in the field","loi":{"vi":"Đất cho cỏ nước và muối khoáng. Còn thức ăn của cỏ do đâu mà có?","en":"Soil gives grass water and minerals. But where does the grass’s food come from?"}},
            {"vi":"Ly sữa","en":"The glass of milk","loi":{"vi":"Sữa do con vật nào làm ra? Con vật ấy ăn gì?","en":"Which animal made the milk? What does it eat?"}}],
          {"vi":"Chuỗi là Cỏ → Bò → Người. Cỏ tự làm ra thức ăn nhờ ánh sáng, nước và khí các-bô-níc nên đứng đầu.","en":"The chain is Grass → Cow → Person. Grass makes its own food from light, water and carbon dioxide, so it comes first."}),
        q("s4-fc-read-tt4", "s4-food-chains", 2,
          {"vi":"Một con kênh có chuỗi thức ăn như trong sơ đồ. Nếu có thêm rái cá về sống và ăn cá lóc thì phải vẽ thêm rái cá vào đâu?","en":"A canal has the food chain in the diagram. If otters come to live there and eat snakehead fish, where should the otter be added?"},
          {"vi":"Sau cá lóc, mũi tên từ cá lóc sang rái cá","en":"After the snakehead, arrow from snakehead to otter"},
          [{"vi":"Sau cá lóc, mũi tên từ rái cá sang cá lóc","en":"After the snakehead, arrow from otter to snakehead","loi":{"vi":"Mũi tên đi từ thức ăn sang con ăn nó. Ở đây con nào là thức ăn?","en":"The arrow goes from food to eater. Which one is the food here?"}},
            {"vi":"Trước rong rêu, mũi tên từ rái cá sang rong rêu","en":"Before the algae, arrow from otter to algae","loi":{"vi":"Vẽ thế này nghĩa là rong rêu ăn con nào?","en":"Drawn this way, what would the algae be eating?"}},
            {"vi":"Trước cá lóc, thay vào chỗ của tôm sông","en":"Before the snakehead, in the prawn’s place","loi":{"vi":"Vẽ thế này nghĩa là cá lóc ăn rái cá. Đề nói con nào ăn con nào?","en":"This means the snakehead eats the otter. What does the question say?"}}],
          {"vi":"Rái cá ăn cá lóc nên mũi tên đi từ cá lóc sang rái cá: Rong rêu → Tôm sông → Cá lóc → Rái cá.","en":"Otters eat snakehead fish, so the arrow goes from snakehead to otter: Algae → River prawn → Snakehead → Otter."},
          {"loai":"day","o":[{"vi":"Rong rêu","en":"Algae"},{"vi":"Tôm sông","en":"River prawn"},{"vi":"Cá lóc","en":"Snakehead fish"}],"alt":{"vi":"Sơ đồ 3 bước nối tiếp: Rong rêu, Tôm sông, Cá lóc.","en":"3-step chain: Algae, River prawn, Snakehead fish."}}),
        q("s4-fc-balance-de3", "s4-food-chains", 2,
          {"vi":"Một đầm nước có chuỗi Rong → Tôm → Cá vược. Biểu đồ ghi số cá vược đếm được qua ba năm. Lúc đầu, tôm và rong có thể thay đổi thế nào?","en":"A lagoon has the chain Water plants → Prawns → Sea bass. The chart shows the sea bass counted over three years. At first, how might the prawns and the water plants change?"},
          {"vi":"Tôm ít đi, rong nhiều lên","en":"Fewer prawns, more water plants"},
          [{"vi":"Cả tôm và rong đều nhiều lên","en":"More prawns and more water plants","loi":{"vi":"Thêm nhiều cá vược thì chúng cần thêm thức ăn gì?","en":"With many more sea bass, what extra food do they need?"}},
            {"vi":"Tôm nhiều lên, rong ít đi","en":"More prawns, fewer water plants","loi":{"vi":"Con xem lại các cột: số cá vược đang tăng hay giảm?","en":"Look at the bars again: is the number of sea bass going up or down?"}},
            {"vi":"Cả tôm và rong đều ít đi","en":"Fewer prawns and fewer water plants","loi":{"vi":"Tôm ăn rong. Tôm ít đi thì rong bị ăn nhiều hơn hay ít hơn?","en":"Prawns eat the water plants. With fewer prawns, are the plants eaten more or less?"}}],
          {"vi":"Cá vược tăng từ 10 lên 35 con nên ăn nhiều tôm hơn, tôm có thể ít đi. Ít tôm thì rong bớt bị ăn nên có thể nhiều lên.","en":"Sea bass went up from 10 to 35, so they eat more prawns and prawns may drop. With fewer prawns, less of the water plants is eaten, so they may increase."},
          {"loai":"cot","donVi":{"vi":"con cá vược","en":"sea bass"},"vach":5,"cot":[{"so":10,"nhan":{"vi":"Năm 1","en":"Year 1"}},{"so":20,"nhan":{"vi":"Năm 2","en":"Year 2"}},{"so":35,"nhan":{"vi":"Năm 3","en":"Year 3"}}],"alt":{"vi":"Biểu đồ cột số cá vược, mỗi vạch 5 con: năm 1 có 10, năm 2 có 20, năm 3 có 35.","en":"Bar chart of sea bass, 5 per tick: Year 1 has 10, Year 2 has 20, Year 3 has 35."}}),
        q("s4-fc-balance-de4", "s4-food-chains", 0,
          {"vi":"Cây ổi có chuỗi Lá ổi → Rệp → Bọ rùa. Có người bắt hết bọ rùa trên cây. Nga đoán chuyện xảy ra lúc đầu như trong sơ đồ. Suy luận của Nga đúng chưa? Nếu chưa thì sai từ bước nào?","en":"A guava tree has the chain Guava leaves → Aphids → Ladybirds. Someone takes away all the ladybirds. Nga predicts what happens at first, as shown. Is Nga’s thinking right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 3","en":"It goes wrong at step 3"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con dò lại từng mắt xích. Rệp nhiều lên thì chúng ăn thêm thứ gì?","en":"Follow each link again. When there are more aphids, what do they eat more of?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Bọ rùa bị bắt đi rồi. Trên cây còn con nào ăn rệp như trước không?","en":"The ladybirds are gone. Is anything still eating the aphids as before?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Ít bị ăn hơn thì lúc đầu số rệp có thể tăng hay giảm?","en":"When fewer are eaten, might the aphids go up or down at first?"}}],
          {"vi":"Rệp nhiều lên thì hút nhựa lá ổi nhiều hơn, nên lá dễ xấu đi chứ không tốt lên.","en":"More aphids suck more sap from the guava leaves, so the leaves are likely to get worse, not better."},
          {"loai":"day","o":[{"vi":"Rệp ít bị ăn hơn","en":"Fewer aphids are eaten"},{"vi":"Rệp nhiều lên","en":"There are more aphids"},{"vi":"Lá ổi xanh tốt hơn","en":"Guava leaves grow better"}],"alt":{"vi":"Sơ đồ ba bước làm của Nga: Rệp ít bị ăn hơn; tiếp theo Rệp nhiều lên; tiếp theo Lá ổi xanh tốt hơn.","en":"Three-step chain of Nga’s work: Fewer aphids are eaten; then There are more aphids; then Guava leaves grow better."}}),
        q("s4-fc-balance-tt3", "s4-food-chains", 3,
          {"vi":"Trên một đồng cỏ, cáo ăn cả chuột lẫn chim cút. Năm nay mưa lũ làm chuột chết gần hết, còn chim cút không sao. Lúc đầu số chim cút dễ thay đổi thế nào?","en":"In a grassland, foxes eat both mice and quails. This year a flood killed most of the mice, but the quails were fine. What is likely to happen to the quails at first?"},
          {"vi":"Ít đi, vì cáo bắt chim cút nhiều hơn","en":"Fewer, as foxes catch more quails"},
          [{"vi":"Như cũ, vì chim cút không ăn chuột","en":"The same, as quails do not eat mice","loi":{"vi":"Chim cút không ăn chuột thật. Nhưng con nào ăn cả hai loài này?","en":"Quails do not eat mice. But which animal eats both of them?"}},
            {"vi":"Nhiều lên, vì cáo chỉ quen ăn chuột","en":"More, as foxes are only used to mice","loi":{"vi":"Con đọc lại đề: cáo ăn những con gì?","en":"Read the question again: what do the foxes eat?"}},
            {"vi":"Hết sạch ngay, vì mất một mắt xích","en":"All gone at once, as one link is lost","loi":{"vi":"Mắt xích bị mất là chuột. Chim cút có cần chuột để sống không?","en":"The lost link is the mouse. Do quails need mice to live?"}}],
          {"vi":"Thiếu chuột, cáo phải tìm con mồi khác nên bắt chim cút nhiều hơn. Một loài thay đổi có thể ảnh hưởng tới loài ở chuỗi khác.","en":"With few mice, foxes need other prey, so they catch more quails. A change in one animal can affect an animal in another chain."}),
        q("s4-fc-balance-tt4", "s4-food-chains", 1,
          {"vi":"Hồ có chuỗi thức ăn như trong sơ đồ. Nếu người ta thả thêm rất nhiều ốc cũng ăn tảo, mà cá lóc không ăn loài ốc này, thì tôm trong hồ dễ thế nào?","en":"A lake has the food chain in the diagram. If people add a great many snails that also eat algae, and snakehead fish do not eat these snails, what is likely to happen to the prawns?"},
          {"vi":"Ít đi, vì phải chia tảo với ốc","en":"Fewer, as they share the algae with snails"},
          [{"vi":"Ít đi, vì tôm bị ốc ăn","en":"Fewer, as the snails eat them","loi":{"vi":"Đề nói loài ốc này ăn gì?","en":"What does the question say these snails eat?"}},
            {"vi":"Như cũ, vì ốc không ăn tôm","en":"The same, as snails do not eat prawns","loi":{"vi":"Ốc không ăn tôm thật. Nhưng ốc ăn mất thứ gì tôm cần?","en":"Snails do not eat prawns. But what do they eat that prawns need?"}},
            {"vi":"Nhiều lên, vì cá lóc chuyển sang ăn ốc","en":"More, as snakeheads switch to snails","loi":{"vi":"Con đọc lại đề: cá lóc có ăn loài ốc này không?","en":"Read the question again: do snakeheads eat these snails?"}}],
          {"vi":"Tôm và ốc cùng ăn tảo. Ốc quá đông thì tảo còn ít, tôm thiếu thức ăn nên có thể ít đi.","en":"Prawns and snails both eat algae. With too many snails, little algae is left, so prawns lack food and may drop in number."},
          {"loai":"day","o":[{"vi":"Tảo","en":"Algae"},{"vi":"Tôm","en":"Prawns"},{"vi":"Cá lóc","en":"Snakehead fish"}],"alt":{"vi":"Sơ đồ chuỗi thức ăn: tảo, rồi tôm, rồi cá lóc.","en":"Food chain: algae, then prawns, then snakehead fish."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi9Drills };
})(typeof window === 'undefined' ? globalThis : window);
