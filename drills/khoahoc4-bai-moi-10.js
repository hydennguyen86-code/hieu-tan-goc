/* Bộ luyện Khoa học 4 cho các bài mới, phần 13: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-11.test.js.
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

  KL.khoahoc4BaiMoi10Drills = [
    {
      id: "khoahoc4-bm-trao-doi-2", title: {"vi":"Khoa học 4 · Lấy vào, thải ra (thêm)","en":"Science 4 · Taking in, giving out (more)"}, goal: GOAL,
      levels: [
        lv("s4-bx-diagram", "Đọc sơ đồ lấy vào, thải ra", "Reading what goes in and out"),
        lv("s4-bx-apply", "Giải thích việc quanh ta", "Explaining everyday things")
      ],
      questions: [
        q("s4-bx-diagram-de3", "s4-body-exchange", 1,
          {"vi":"Bảng ghi việc cây mít làm vào ban ngày có nắng và ban đêm. Điền gì vào ô (1) và ô (2)?","en":"The table shows what a jackfruit tree does on a sunny day and at night. What goes in boxes (1) and (2)?"},
          {"vi":"(1) Không, (2) Có","en":"(1) No, (2) Yes"},
          [{"vi":"(1) Có, (2) Có","en":"(1) Yes, (2) Yes","loi":{"vi":"Cây cần gì để làm ra thức ăn? Ban đêm có thứ ấy không?","en":"What does the tree need to make food? Is it there at night?"}},
            {"vi":"(1) Không, (2) Không","en":"(1) No, (2) No","loi":{"vi":"Cây là vật sống. Có lúc nào nó ngừng hô hấp không?","en":"A tree is a living thing. Does it ever stop respiring?"}},
            {"vi":"(1) Có, (2) Không","en":"(1) Yes, (2) No","loi":{"vi":"Con xem lại từng việc: việc nào cần ánh sáng, việc nào lúc nào cũng phải làm?","en":"Look at each job again: which needs light, and which must go on all the time?"}}],
          {"vi":"Làm ra thức ăn cần ánh sáng nên ban đêm cây không làm được. Còn hô hấp thì cây làm cả ngày lẫn đêm.","en":"Making food needs light, so the tree cannot do it at night. But it respires day and night."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Job"},{"vi":"Ngày","en":"Day"},{"vi":"Đêm","en":"Night"}],"hang":[[{"vi":"Làm ra thức ăn","en":"Making food"},{"vi":"Có","en":"Yes"},"(1)"],[{"vi":"Hô hấp","en":"Respiring"},"(2)",{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng việc của cây mít: làm ra thức ăn, ban ngày có, ban đêm là ô (1); hô hấp, ban ngày là ô (2), ban đêm có.","en":"Table of a jackfruit tree’s jobs: making food, day yes, night box (1); respiring, day box (2), night yes."}}),
        q("s4-bx-diagram-de4", "s4-body-exchange", 3,
          {"vi":"Bảng ghi bốn thẻ. Hai thẻ nào là thứ mà cả cây rau cải lẫn con chó đều phải lấy từ bên ngoài vào?","en":"The table shows four cards. Which two cards are things that both a cabbage plant and a dog must take in from outside?"},
          {"vi":"Thẻ 1 và thẻ 2","en":"Cards 1 and 2"},
          [{"vi":"Thẻ 1 và thẻ 3","en":"Cards 1 and 3","loi":{"vi":"Cây rau cải có ăn thức ăn có sẵn không, hay tự làm ra?","en":"Does a cabbage plant eat ready-made food, or make its own?"}},
            {"vi":"Thẻ 2 và thẻ 4","en":"Cards 2 and 4","loi":{"vi":"Con chó có dùng ánh sáng để làm ra thức ăn không?","en":"Does a dog use light to make food?"}},
            {"vi":"Thẻ 3 và thẻ 4","en":"Cards 3 and 4","loi":{"vi":"Hai thẻ này, mỗi thẻ chỉ một bên cần. Thẻ nào cả hai cùng cần?","en":"Each of these cards is needed by only one of them. Which cards do both need?"}}],
          {"vi":"Cây và con chó đều cần nước, đều lấy khí ô-xi để hô hấp. Chỉ con chó ăn thức ăn có sẵn, chỉ cây dùng ánh sáng để làm ra thức ăn.","en":"Both need water, and both take in oxygen to respire. Only the dog eats ready-made food, and only the plant uses light to make food."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Ghi trên thẻ","en":"It says"}],"hang":[[{"vi":"Thẻ 1","en":"Card 1"},{"vi":"Nước","en":"Water"}],[{"vi":"Thẻ 2","en":"Card 2"},{"vi":"Khí ô-xi","en":"Oxygen"}],[{"vi":"Thẻ 3","en":"Card 3"},{"vi":"Thức ăn có sẵn","en":"Ready-made food"}],[{"vi":"Thẻ 4","en":"Card 4"},{"vi":"Ánh sáng","en":"Light"}]],"alt":{"vi":"Bảng bốn thẻ: thẻ 1 nước; thẻ 2 khí ô-xi; thẻ 3 thức ăn có sẵn; thẻ 4 ánh sáng.","en":"Table of four cards: Card 1 water; Card 2 oxygen; Card 3 ready-made food; Card 4 light."}}),
        q("s4-bx-diagram-tt3", "s4-body-exchange", 0,
          {"vi":"Phòng ngủ của Hoa có một chậu cây nhỏ. Có người bảo ban đêm cây sẽ hút hết ô-xi của Hoa. Điều nào đúng?","en":"Hoa has a small potted plant in the bedroom. Someone says that at night it will use up all of Hoa’s oxygen. Which is true?"},
          {"vi":"Cây có lấy ô-xi, nhưng rất ít","en":"It takes in oxygen, but very little"},
          [{"vi":"Cây không lấy ô-xi, vì cây không thở","en":"It takes in no oxygen, as plants do not breathe","loi":{"vi":"Cây không có mũi, phổi. Nhưng cây có hô hấp không?","en":"A plant has no nose or lungs. But does it respire?"}},
            {"vi":"Ban đêm cây thải thật nhiều ô-xi","en":"At night it gives out lots of oxygen","loi":{"vi":"Cây thải ô-xi khi đang làm ra thức ăn. Việc ấy cần gì?","en":"A plant gives out oxygen while making food. What does that need?"}},
            {"vi":"Cây lấy hết ô-xi, vì đêm nào cũng thở","en":"It uses it all, as it respires every night","loi":{"vi":"Đúng là đêm nào cây cũng hô hấp. Nhưng chậu cây nhỏ dùng nhiều bằng một người không?","en":"It does respire every night. But does a small plant use as much as a person?"}}],
          {"vi":"Ban đêm cây hô hấp, lấy ô-xi và thải khí các-bô-níc. Một chậu cây nhỏ dùng ít ô-xi hơn một người rất nhiều nên không phải lo.","en":"At night the plant respires: it takes in oxygen and gives out carbon dioxide. A small plant uses far less oxygen than a person, so there is no need to worry."}),
        q("s4-bx-diagram-tt4", "s4-body-exchange", 2,
          {"vi":"Trong nhà kính trồng rau, ban ngày rau nhận nắng để làm ra thức ăn. Nếu trời tối mà người ta bật đèn chuyên dùng, sáng mạnh, chiếu vào lá thì rau thế nào?","en":"In a greenhouse, vegetables use sunlight to make food by day. If strong lamps made for plants are shone on the leaves after dark, what do the vegetables do?"},
          {"vi":"Vẫn làm ra thức ăn và thải ô-xi","en":"They still make food and give out oxygen"},
          [{"vi":"Không làm ra thức ăn, vì đã hết nắng","en":"They make no food, as the sun has set","loi":{"vi":"Cây cần ánh sáng. Ánh sáng có nhất thiết phải từ Mặt Trời không?","en":"Plants need light. Must it come from the Sun?"}},
            {"vi":"Ngừng hô hấp, vì đang có ánh sáng","en":"They stop respiring, as there is light","loi":{"vi":"Ban ngày có nắng thì cây có ngừng hô hấp không?","en":"Do plants stop respiring on a sunny day?"}},
            {"vi":"Lấy ánh sáng thay cho nước","en":"They use light in place of water","loi":{"vi":"Cây dùng ánh sáng để làm gì? Có thay được nước không?","en":"What do plants use light for? Can it replace water?"}}],
          {"vi":"Cây cần ánh sáng để làm ra thức ăn, ánh sáng đèn đủ mạnh cũng được. Cây vẫn cần nước và khí các-bô-níc, và vẫn hô hấp suốt.","en":"Plants need light to make food, and strong enough lamps will do. They still need water and carbon dioxide, and they keep respiring."}),
        q("s4-bx-apply-de3", "s4-body-exchange", 2,
          {"vi":"Ba chậu đậu giống nhau được chăm như trong bảng. Muốn biết thiếu nắng làm cây đậu thay đổi ra sao thì nên so hai chậu nào?","en":"Three identical bean plants are cared for as in the table. To find out what a lack of sunlight does to bean plants, which two pots should be compared?"},
          {"vi":"Chậu 1 và chậu 2","en":"Pots 1 and 2"},
          [{"vi":"Chậu 1 và chậu 3","en":"Pots 1 and 3","loi":{"vi":"Hai chậu này khác nhau mấy điều? Nếu cây khác nhau thì biết do điều nào?","en":"How many things differ between these two? If the plants differ, which one is the cause?"}},
            {"vi":"Chậu 2 và chậu 3","en":"Pots 2 and 3","loi":{"vi":"Hai chậu này đều có nắng. Chúng chỉ khác nhau điều gì?","en":"Both of these get sun. What is the only difference?"}},
            {"vi":"Chỉ cần xem chậu 1","en":"Just look at Pot 1","loi":{"vi":"Chậu 1 vàng lá, nhưng so với chậu nào mới biết là do thiếu nắng?","en":"Pot 1 may turn yellow. But what do we compare it with to know the sun is the reason?"}}],
          {"vi":"Chậu 1 và chậu 2 đều được tưới, chỉ khác nhau ở nắng. Nếu cây khác nhau thì biết là do nắng.","en":"Pots 1 and 2 are both watered, and only the sunlight is different. If the plants differ, we know sunlight is the reason."},
          {"loai":"bang","cot":[{"vi":"Chậu","en":"Pot"},{"vi":"Tưới nước","en":"Water"},{"vi":"Có nắng","en":"Sun"}],"hang":[[{"vi":"Chậu 1","en":"Pot 1"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Chậu 2","en":"Pot 2"},{"vi":"Có","en":"Yes"},{"vi":"Có","en":"Yes"}],[{"vi":"Chậu 3","en":"Pot 3"},{"vi":"Không","en":"No"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng: chậu 1 được tưới, không có nắng; chậu 2 được tưới, có nắng; chậu 3 không tưới, có nắng.","en":"Table: Pot 1 watered, no sun; Pot 2 watered, sun; Pot 3 not watered, sun."}}),
        q("s4-bx-apply-de4", "s4-body-exchange", 0,
          {"vi":"Một ao có cá và rất nhiều rong. Biểu đồ minh hoạ lượng ô-xi trong nước ao ở bốn lúc. Vì sao 6 giờ sáng ít ô-xi nhất?","en":"A pond has fish and a lot of water plants. The chart gives an example of the oxygen in the water at four times. Why is there least at 6 in the morning?"},
          {"vi":"Suốt đêm cả rong và cá đều lấy ô-xi","en":"All night both plants and fish take in oxygen"},
          [{"vi":"Ban đêm chỉ có cá lấy ô-xi, rong thì ngủ","en":"At night only the fish take in oxygen","loi":{"vi":"Rong là vật sống. Ban đêm nó có hô hấp không?","en":"Water plants are alive. Do they respire at night?"}},
            {"vi":"Buổi sáng rong lấy hết ô-xi để làm thức ăn","en":"In the morning plants use up oxygen to make food","loi":{"vi":"Khi làm ra thức ăn, rong lấy vào khí nào, thải ra khí nào?","en":"When making food, which gas do plants take in, and which do they give out?"}},
            {"vi":"Ban đêm nước lạnh nên ô-xi biến thành nước","en":"At night the cold turns oxygen into water","loi":{"vi":"Ô-xi có tự biến thành nước không? Con nghĩ tới những gì đang hô hấp trong ao.","en":"Does oxygen turn into water by itself? Think of what is respiring in the pond."}}],
          {"vi":"Ban đêm rong không có ánh sáng nên không thải ô-xi, mà vẫn hô hấp cùng với cá. Tới sáng thì ô-xi xuống thấp nhất. Có nắng, rong lại thải ô-xi ra nước.","en":"With no light at night, the plants give out no oxygen, and they respire just as the fish do. By morning, oxygen is at its lowest. In sunlight the plants give out oxygen again."},
          {"loai":"cot","donVi":{"vi":"phần ô-xi","en":"parts of oxygen"},"vach":2,"cot":[{"so":2,"nhan":{"vi":"6 giờ","en":"6:00"}},{"so":6,"nhan":{"vi":"12 giờ","en":"12:00"}},{"so":10,"nhan":{"vi":"18 giờ","en":"18:00"}},{"so":6,"nhan":{"vi":"24 giờ","en":"24:00"}}],"alt":{"vi":"Biểu đồ cột lượng ô-xi trong nước ao: 6 giờ 2 phần, 12 giờ 6 phần, 18 giờ 10 phần, 24 giờ 6 phần.","en":"Bar chart of oxygen in the pond water: 6:00, 2 parts; 12:00, 6 parts; 18:00, 10 parts; 24:00, 6 parts."}}),
        q("s4-bx-apply-tt3", "s4-body-exchange", 3,
          {"vi":"Lớp học đông bạn đóng kín cửa suốt buổi nên rất ngột ngạt. Việc nào giúp được nhiều nhất?","en":"A crowded classroom has had its doors and windows shut all morning, and it feels very stuffy. What helps the most?"},
          {"vi":"Mở cửa cho không khí ngoài vào","en":"Open the windows to let in outside air"},
          [{"vi":"Bật quạt mà vẫn đóng kín cửa","en":"Turn on a fan with everything still shut","loi":{"vi":"Quạt làm không khí chuyển động. Nhưng có thêm khí ô-xi từ ngoài vào không?","en":"A fan moves the air. But does it bring in oxygen from outside?"}},
            {"vi":"Đặt một chậu cây nhỏ ở góc lớp","en":"Put a small plant in the corner","loi":{"vi":"Cây có thải ô-xi lúc sáng trời. Một chậu nhỏ có đủ cho cả lớp không?","en":"A plant does give out oxygen in the light. Is one small plant enough for a whole class?"}},
            {"vi":"Xịt nước hoa cho phòng thơm","en":"Spray perfume to make it smell nice","loi":{"vi":"Mùi thơm có làm khí các-bô-níc trong phòng bớt đi không?","en":"Does a nice smell take away the carbon dioxide in the room?"}}],
          {"vi":"Nhiều người thở trong phòng kín thì khí ô-xi ít dần, khí các-bô-níc nhiều lên. Mở cửa thì không khí trong phòng được đổi mới.","en":"When many people breathe in a closed room, oxygen goes down and carbon dioxide builds up. Opening the windows changes the air."}),
        q("s4-bx-apply-tt4", "s4-body-exchange", 1,
          {"vi":"Trên đồng cỏ, phân bò mục ra, trả chất khoáng về cho đất. Nếu suốt nhiều năm người ta gom hết phân bò đem đi nơi khác và không bón gì thêm thì cỏ dễ thế nào?","en":"In a meadow, cow dung rots and gives minerals back to the soil. If people took all the dung away for many years and added nothing else, what might happen to the grass?"},
          {"vi":"Mọc kém dần, vì đất thiếu chất khoáng","en":"It grows worse, as the soil lacks minerals"},
          [{"vi":"Mọc tốt hơn, vì đất sạch chất thải","en":"It grows better, as the soil has no waste","loi":{"vi":"Phân mục ra thì cho đất thứ gì mà cỏ cần?","en":"What does rotting dung give the soil that grass needs?"}},
            {"vi":"Như cũ, vì cỏ chỉ cần nắng và nước","en":"It stays the same, as grass needs only sun and water","loi":{"vi":"Cỏ cần nắng và nước. Rễ cỏ còn lấy gì từ đất nữa?","en":"Grass needs sun and water. What else do its roots take from the soil?"}},
            {"vi":"Chết ngay, vì phân bò là thức ăn của cỏ","en":"It dies at once, as dung is its food","loi":{"vi":"Cỏ có ăn phân không, hay tự làm ra thức ăn?","en":"Does grass eat dung, or make its own food?"}}],
          {"vi":"Cỏ tự làm ra thức ăn, nhưng rễ vẫn cần chất khoáng trong đất. Bò ăn cỏ rồi thải phân, phân mục lại trả chất khoáng cho đất.","en":"Grass makes its own food, but its roots still need minerals from the soil. Cows eat grass and leave dung, and the rotting dung gives the minerals back."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi10Drills };
})(typeof window === 'undefined' ? globalThis : window);
