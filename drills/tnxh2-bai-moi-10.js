/* Bộ luyện Tự nhiên và Xã hội 2 cho các bài mới, phần 10: 4 kĩ năng, mỗi kĩ năng thêm 4 câu (de3 đọc hình rồi nghĩ, de4 nghĩ ngược hoặc chọn, tt3 đời thực, tt4 đổi một điều hoặc xét lời bạn), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi-14.test.js.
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

  KL.tnxh2BaiMoi10Drills = [
    {
      id: "tnxh2-bm-giu-noi-song-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: giữ nơi sống (thêm)","en":"Nature and Society 2 · Practise: looking after habitats (more)"}, goal: GOAL,
      levels: [
        lv("s2-hc-impact", "Nhận ra việc làm hại hay giữ nơi sống", "Telling what harms or helps habitats"),
        lv("s2-hc-action", "Chọn việc làm đúng cho cây và con vật", "Choosing the right thing to do for plants and animals")
      ],
      questions: [
        q("s2-hc-impact-de3", "s2-habitat-care", 1,
          {"vi":"Bảng ghi số chim, số bướm trong vườn trước và sau một tháng. Việc nào có thể đã xảy ra?","en":"The table shows birds and butterflies in a garden, before and after a month. What may have happened?"},
          {"vi":"Trồng thêm cây có hoa","en":"More flowering plants"},
          [{"vi":"Chặt cây cho thoáng","en":"Trees were cut down","loi":{"vi":"Ít cây đi thì chim đậu ở đâu, bướm tìm mật ở đâu?","en":"With fewer trees, where do birds rest and butterflies find food?"}},
            {"vi":"Phun nhiều thuốc trừ sâu","en":"Lots of insect spray","loi":{"vi":"Thuốc ấy có hại cả bướm không? Số bướm trong bảng tăng hay giảm?","en":"Does the spray harm butterflies too? Did their number go up or down?"}}],
          {"vi":"Chim và bướm nhiều lên là vì có thêm chỗ đậu và thức ăn. Cây có hoa cho cả hai thứ.","en":"More birds and butterflies come when there is more food and shelter. Flowering plants give both."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Trước","en":"Before"},{"vi":"Sau","en":"After"}],"hang":[[{"vi":"Chim","en":"Birds"},"1","6"],[{"vi":"Bướm","en":"Butterflies"},"2","9"]],"alt":{"vi":"Bảng: chim trước 1, sau 6; bướm trước 2, sau 9.","en":"Table: birds before 1, after 6; butterflies before 2, after 9."}}),
        q("s2-hc-impact-de4", "s2-habitat-care", 0,
          {"vi":"Lan đếm bọ nhỏ ở hai chỗ như hình. Nếu lát gạch cả góc cỏ, điều gì có thể xảy ra?","en":"Lan counts small bugs in two places. What could happen if the grassy corner is paved too?"},
          {"vi":"Bọ nhỏ mất chỗ ở","en":"Bugs lose their home"},
          [{"vi":"Bọ nhỏ tới nhiều hơn","en":"More bugs come","loi":{"vi":"Con so hai hàng. Chỗ có gạch thì nhiều bọ hay ít bọ?","en":"Compare the two rows. Are there many bugs on the paving, or few?"}},
            {"vi":"Số bọ vẫn như cũ","en":"The number stays the same","loi":{"vi":"Bọ trốn nắng và tìm thức ăn ở đâu? Lát gạch rồi còn chỗ ấy không?","en":"Where do bugs hide and feed? Is that place still there after paving?"}}],
          {"vi":"Cỏ cho bọ nhỏ bóng mát và thức ăn, gạch thì không. Chừa lại một góc cỏ là giúp được chúng.","en":"Grass gives small bugs shade and food, and paving does not. Leaving a grassy corner helps them."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"con bọ","en":"bug"},"hang":[{"soHinh":7,"nhan":{"vi":"Góc cỏ","en":"Grass"}},{"soHinh":1,"nhan":{"vi":"Nền gạch","en":"Paving"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 con bọ: góc cỏ 7, nền gạch 1.","en":"Picture graph, each picture is 1 bug: grass 7, paving 1."}}),
        q("s2-hc-impact-tt3", "s2-habitat-care", 2,
          {"vi":"Đom đóm nháy sáng để tìm nhau. Nếu đèn vườn bật sáng suốt đêm thì sao?","en":"Fireflies flash to find each other. What if the garden lights stay on all night?"},
          {"vi":"Đom đóm khó thấy nhau","en":"They cannot see each other well"},
          [{"vi":"Đom đóm nháy sáng hơn","en":"They flash more brightly","loi":{"vi":"Con bật đèn pin giữa trưa nắng. Có dễ thấy ánh đèn không?","en":"Turn on a torch at midday. Is its light easy to see?"}},
            {"vi":"Đom đóm vẫn như thường","en":"Nothing changes for them","loi":{"vi":"Chúng tìm nhau lúc trời tối hay lúc sáng rõ?","en":"Do they look for each other in the dark or in bright light?"}}],
          {"vi":"Đèn sáng quá thì ánh nháy nhỏ bị chìm đi. Tắt bớt đèn vườn là giúp đom đóm.","en":"Bright lamps hide their small flashes. Turning off garden lights helps fireflies."}),
        q("s2-hc-impact-tt4", "s2-habitat-care", 2,
          {"vi":"Nam nói: “Vứt một vỏ kẹo nhỏ thì không sao.” Nam đúng không?","en":"Nam says: “Dropping one small sweet wrapper does no harm.” Is Nam right?"},
          {"vi":"Sai, gộp lại rất nhiều","en":"No, they add up to a lot"},
          [{"vi":"Đúng, vỏ kẹo mau tan","en":"Yes, wrappers soon rot away","loi":{"vi":"Vỏ kẹo nhựa để ngoài mưa có tan như viên đường không?","en":"Does a plastic wrapper melt in the rain like sugar?"}},
            {"vi":"Đúng, chỉ rác to mới hại","en":"Yes, only big rubbish is bad","loi":{"vi":"Chim hay cá nhỏ có thể nuốt nhầm miếng rác cỡ nào?","en":"What size of rubbish could a bird or small fish swallow?"}}],
          {"vi":"Ai cũng nghĩ như Nam thì bãi cỏ đầy rác. Rác nhỏ còn dễ bị con vật nuốt nhầm.","en":"If everyone thinks like Nam, the grass fills with litter. Animals can swallow small pieces by mistake."},
          {"loai":"day","o":[{"vi":"Một bạn: 1 vỏ kẹo","en":"One child: 1 wrapper"},{"vi":"Cả lớp 30 bạn cùng vứt","en":"All 30 children do it"},{"vi":"Trên cỏ có: ?","en":"On the grass: ?"}],"alt":{"vi":"Ba ô: một bạn vứt 1 vỏ kẹo, cả lớp 30 bạn cùng vứt, trên cỏ có bao nhiêu chưa biết.","en":"Three boxes: one child drops 1 wrapper, all 30 children do it, amount on the grass unknown."}}),
        q("s2-hc-action-de3", "s2-habitat-care", 0,
          {"vi":"Tú xách bình đi tưới ba chậu cây như bảng. Tú nên tưới thế nào?","en":"Tu takes a watering can to the three pots in the table. How should Tu water them?"},
          {"vi":"Chỉ tưới chậu 1","en":"Only pot 1"},
          [{"vi":"Tưới cả ba chậu","en":"All three pots","loi":{"vi":"Đất đang đọng nước mà tưới thêm thì rễ cây thế nào?","en":"If water is already sitting on the soil, what happens to the roots?"}},
            {"vi":"Chỉ tưới chậu 3","en":"Only pot 3","loi":{"vi":"Con xem đất ở chậu này. Nó đang thiếu nước hay thừa nước?","en":"Look at the soil in this pot. Does it have too little water or too much?"}}],
          {"vi":"Đất khô thì cây cần nước. Đất còn ẩm thì chờ, tưới nhiều quá rễ dễ bị thối.","en":"Plants need water when the soil is dry. If it is still damp, wait. Too much water can rot the roots."},
          {"loai":"bang","cot":[{"vi":"Chậu","en":"Pot"},{"vi":"Đất","en":"Soil"}],"hang":[["1",{"vi":"Khô","en":"Dry"}],["2",{"vi":"Còn ẩm","en":"Damp"}],["3",{"vi":"Đọng nước","en":"Very wet"}]],"alt":{"vi":"Bảng: chậu 1 đất khô, chậu 2 đất còn ẩm, chậu 3 đất đọng nước.","en":"Table: pot 1 dry soil, pot 2 damp soil, pot 3 very wet soil."}}),
        q("s2-hc-action-de4", "s2-habitat-care", 1,
          {"vi":"Đi chơi rừng, một con khỉ tới gần chỗ cả nhà đang ăn. Con nên làm gì?","en":"On a forest trip, a monkey comes near your family’s picnic. What should you do?"},
          {"vi":"Cất đồ ăn, đứng xa","en":"Put food away, stay back"},
          [{"vi":"Chia cho khỉ cái bánh","en":"Give it a cake","loi":{"vi":"Khỉ quen xin bánh thì còn tự tìm lá, quả trong rừng không?","en":"If it gets used to cakes, will it still look for leaves and fruit?"}},
            {"vi":"Vẫy khỉ lại gần hơn","en":"Wave it closer","loi":{"vi":"Khỉ hoang giật mình thì có thể làm gì con?","en":"What might a wild monkey do if it is startled?"}}],
          {"vi":"Bánh kẹo không hợp với khỉ, và khỉ hoang có thể cắn. Để chúng tự kiếm ăn trong rừng là tốt nhất.","en":"Sweets are not good for monkeys, and wild ones can bite. It is best to let them find their own food."}),
        q("s2-hc-action-tt3", "s2-habitat-care", 1,
          {"vi":"Con thấy một tổ chim trên cành thấp, có chim non bên trong. Con làm gì?","en":"You find a nest on a low branch with baby birds in it. What do you do?"},
          {"vi":"Nhìn từ xa, giữ yên lặng","en":"Watch quietly from far away"},
          [{"vi":"Dời tổ lên cành cao","en":"Move it to a high branch","loi":{"vi":"Chim bố mẹ bay về chỗ cũ thì có tìm thấy con không?","en":"When the parents fly back, will they find their babies?"}},
            {"vi":"Sờ nhẹ rồi đi ngay","en":"Touch gently, then go","loi":{"vi":"Có người tới sát tổ thì chim bố mẹ có dám bay về không?","en":"If people come close, will the parents dare to fly back?"}}],
          {"vi":"Chim bố mẹ chọn chỗ và chăm con ở đó. Con đứng xa thì chúng mới yên tâm bay về.","en":"The parents chose that place and feed their babies there. If you stay back, they feel safe to return."}),
        q("s2-hc-action-tt4", "s2-habitat-care", 0,
          {"vi":"Cả nhà ăn trưa trong rừng, gom rác vào túi mà không có thùng rác. Bước cuối là gì?","en":"Your family has lunch in the forest and bags the rubbish. There is no bin. What is the last step?"},
          {"vi":"Mang túi rác về","en":"Take the bag home"},
          [{"vi":"Treo túi lên cành cây","en":"Hang the bag on a branch","loi":{"vi":"Gió to thì cái túi trên cành sẽ rơi xuống đâu?","en":"If the wind is strong, where will the bag end up?"}},
            {"vi":"Giấu túi sau gốc cây","en":"Hide the bag behind a tree","loi":{"vi":"Không nhìn thấy nữa thì rác có hết không? Con vật ngửi thấy thì sao?","en":"If you cannot see it, is it gone? What if animals smell it?"}}],
          {"vi":"Rác để lại trong rừng thì con vật có thể xé túi, nuốt nhầm. Đem về bỏ đúng thùng là xong.","en":"Animals may tear open bags left in the forest and eat the rubbish. Take it back to a proper bin."},
          {"loai":"day","o":[{"vi":"Ăn trưa trong rừng","en":"Lunch in the forest"},{"vi":"Gom rác vào túi","en":"Rubbish in a bag"},{"vi":"Không có thùng rác: ?","en":"No bin: ?"}],"alt":{"vi":"Ba ô: ăn trưa trong rừng, gom rác vào túi, không có thùng rác thì làm gì chưa biết.","en":"Three boxes: lunch in the forest, rubbish in a bag, no bin and next step unknown."}})
      ]
    },
    {
      id: "tnxh2-bm-giao-thong-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: đường và phương tiện (thêm)","en":"Nature and Society 2 · Practise: routes and vehicles (more)"}, goal: GOAL,
      levels: [
        lv("s2-tr-classify", "Xếp phương tiện vào đúng loại đường", "Matching vehicles to their routes"),
        lv("s2-tr-choose", "Chọn phương tiện, nơi đón khách hợp chuyến đi", "Choosing vehicles and boarding places for a trip")
      ],
      questions: [
        q("s2-tr-classify-de3", "s2-transport", 2,
          {"vi":"Mỗi hình là một chiếc ở bến. Có mấy chiếc đi đường bộ?","en":"Each picture is one vehicle at the pier. How many of them go by road?"},
          {"vi":"6 chiếc","en":"6 vehicles"},
          [{"vi":"4 chiếc","en":"4 vehicles","loi":{"vi":"Đó là số xe đạp. Còn loại nào nữa cũng chạy trên đường bộ?","en":"That is the number of bicycles. What else goes by road?"}},
            {"vi":"9 chiếc","en":"9 vehicles","loi":{"vi":"Đó là số tất cả. Có loại nào chạy dưới nước không?","en":"That is everything. Does any kind travel on water?"}}],
          {"vi":"Xe đạp và xe buýt đi đường bộ: 4 + 2 = 6 chiếc. Ca nô đi đường thuỷ.","en":"Bicycles and buses go by road: 4 + 2 = 6. Motorboats go by water."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"chiếc","en":"vehicle"},"hang":[{"soHinh":4,"nhan":{"vi":"Xe đạp","en":"Bicycle"}},{"soHinh":3,"nhan":{"vi":"Ca nô","en":"Motorboat"}},{"soHinh":2,"nhan":{"vi":"Xe buýt","en":"Bus"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 chiếc: xe đạp 4, ca nô 3, xe buýt 2.","en":"Picture graph, each picture is 1 vehicle: bicycle 4, motorboat 3, bus 2."}}),
        q("s2-tr-classify-de4", "s2-transport", 2,
          {"vi":"Bi xếp ba phương tiện vào loại đường nhưng nhầm một dòng. Dòng nào nhầm?","en":"Bi matches three vehicles with the way they travel. One row is wrong. Which one?"},
          {"vi":"Dòng xe lửa","en":"The train row"},
          [{"vi":"Dòng phà","en":"The ferry row","loi":{"vi":"Phà chở người qua sông. Dưới phà là gì?","en":"A ferry carries people across a river. What is under it?"}},
            {"vi":"Dòng máy bay","en":"The plane row","loi":{"vi":"Máy bay bay ở đâu? Bi ghi loại đường nào?","en":"Where does a plane fly? What did Bi write?"}}],
          {"vi":"Xe lửa còn gọi là tàu hoả, chạy trên đường ray nên thuộc đường sắt. Có bánh xe chưa chắc là đường bộ.","en":"A train runs on rails, so it goes by rail. Having wheels does not always mean going by road."},
          {"loai":"bang","cot":[{"vi":"Tên phương tiện","en":"Vehicle"},{"vi":"Loại đường đi","en":"Goes by"}],"hang":[[{"vi":"Phà","en":"Ferry"},{"vi":"Đường thuỷ","en":"Water"}],[{"vi":"Xe lửa","en":"Train"},{"vi":"Đường bộ","en":"Road"}],[{"vi":"Máy bay","en":"Plane"},{"vi":"Hàng không","en":"Air"}]],"alt":{"vi":"Bảng Bi xếp: phà đường thuỷ, xe lửa đường bộ, máy bay hàng không.","en":"Bi’s table: ferry water, train road, plane air."}}),
        q("s2-tr-classify-tt3", "s2-transport", 0,
          {"vi":"Ô tô đỗ trên phà, phà đang ở giữa sông. Lúc này ô tô qua sông bằng đường nào?","en":"A car is parked on a ferry in the middle of a river. How is the car crossing now?"},
          {"vi":"Đường thuỷ","en":"By water"},
          [{"vi":"Đường bộ","en":"By road","loi":{"vi":"Bánh ô tô lúc này đang lăn hay đứng yên? Cái gì đang chở nó đi?","en":"Are the car’s wheels turning now? What is carrying it?"}},
            {"vi":"Cả hai loại đường","en":"By both ways","loi":{"vi":"Giữa sông có đoạn đường nào cho xe chạy không?","en":"Is there any road in the middle of the river?"}}],
          {"vi":"Phà chở cả ô tô đi trên mặt nước. Lên bờ, bánh xe lăn tiếp thì mới lại là đường bộ.","en":"The ferry carries the car over the water. When its wheels roll on land again, it goes by road."},
          {"loai":"day","o":[{"vi":"Ô tô lên phà","en":"Car drives on"},{"vi":"Phà ở giữa sông","en":"Ferry in mid-river"},{"vi":"Ô tô lên bờ, chạy tiếp","en":"Car drives off"}],"alt":{"vi":"Ba ô: ô tô lên phà, phà ở giữa sông, ô tô lên bờ chạy tiếp.","en":"Three boxes: car drives on, ferry in mid-river, car drives off."}}),
        q("s2-tr-classify-tt4", "s2-transport", 1,
          {"vi":"Buýt sông là tàu chở khách trên sông. Hà nói: “Tên có chữ buýt mà đi đường thuỷ.” Hà đúng không?","en":"A river bus is a passenger boat. Ha says: “It is called a bus, but it goes by water.” Is Ha right?"},
          {"vi":"Đúng, nó chạy trên nước","en":"Yes, it runs on water"},
          [{"vi":"Sai, buýt là đường bộ","en":"No, buses go by road","loi":{"vi":"Con đừng nhìn cái tên. Buýt sông chạy ở đâu?","en":"Do not look at the name. Where does a river bus run?"}},
            {"vi":"Sai, có khách là đường bộ","en":"No, passengers go by road","loi":{"vi":"Phà cũng chở khách. Phà đi đường nào?","en":"A ferry carries passengers too. How does it travel?"}}],
          {"vi":"Xếp loại đường thì xem nó chạy ở đâu, không xem tên gọi.","en":"To sort vehicles, look at where they travel, not at their names."}),
        q("s2-tr-choose-de3", "s2-transport", 1,
          {"vi":"Lớp 30 bạn đi thăm bảo tàng. Tới đó có đường gì thì bảng đã ghi. Nên đi bằng gì?","en":"A class of 30 visits a museum. The table shows the ways to get there. How should they go?"},
          {"vi":"Ô tô khách","en":"By coach"},
          [{"vi":"Tàu hoả","en":"By train","loi":{"vi":"Tàu hoả cần đường gì? Con tìm đường ấy trong bảng.","en":"What does a train run on? Look for it in the table."}},
            {"vi":"Xe máy","en":"By motorbike","loi":{"vi":"Mỗi xe máy chở được mấy người? 30 bạn thì cần bao nhiêu xe?","en":"How many people can one motorbike carry? How many would 30 children need?"}}],
          {"vi":"Chỉ có đường bộ, mà lớp lại đông. Ô tô khách đi đường bộ và chở được nhiều người.","en":"There is only a road, and the class is big. A coach goes by road and carries many people."},
          {"loai":"bang","cot":[{"vi":"Tới bảo tàng","en":"To the museum"},{"vi":"Có không","en":"Is there one"}],"hang":[[{"vi":"Đường bộ","en":"Road"},{"vi":"Có","en":"Yes"}],[{"vi":"Đường sắt","en":"Railway"},{"vi":"Không","en":"No"}],[{"vi":"Đường thuỷ","en":"Water"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng đường tới bảo tàng: đường bộ có, đường sắt không, đường thuỷ không.","en":"Ways to the museum: road yes, railway no, water no."}}),
        q("s2-tr-choose-de4", "s2-transport", 0,
          {"vi":"Vé của bà ghi nơi đi và nơi đến như bảng. Bà sẽ đi bằng gì?","en":"Grandma’s ticket shows these places. How will Grandma travel?"},
          {"vi":"Máy bay","en":"By plane"},
          [{"vi":"Tàu hoả","en":"By train","loi":{"vi":"Khách đi tàu hoả lên tàu ở đâu? Trên vé có ghi chỗ ấy không?","en":"Where do people get on a train? Is that place on the ticket?"}},
            {"vi":"Ô tô khách","en":"By coach","loi":{"vi":"Ô tô khách đón khách ở bến xe. Vé ghi nơi nào?","en":"A coach leaves from a bus station. What does the ticket say?"}}],
          {"vi":"Sân bay là nơi máy bay cất cánh và hạ cánh. Nhìn nơi đón khách là đoán được phương tiện.","en":"Planes take off and land at airports. The place where people get on tells you the vehicle."},
          {"loai":"bang","cot":[{"vi":"Trên vé","en":"Ticket"},{"vi":"Ghi là","en":"It says"}],"hang":[[{"vi":"Nơi đi","en":"From"},{"vi":"Sân bay Vinh","en":"Vinh Airport"}],[{"vi":"Nơi đến","en":"To"},{"vi":"Sân bay Cần Thơ","en":"Can Tho Airport"}]],"alt":{"vi":"Bảng trên vé: nơi đi sân bay Vinh, nơi đến sân bay Cần Thơ.","en":"Ticket table: from Vinh Airport, to Can Tho Airport."}}),
        q("s2-tr-choose-tt3", "s2-transport", 2,
          {"vi":"Cả nhà đi ô tô tới bến phà thì phà nghỉ vì gió to. Nên sang sông bằng cách nào?","en":"Your family drives to the ferry, but it is closed because of strong wind. How should you cross?"},
          {"vi":"Đi vòng qua cầu","en":"Drive round to the bridge"},
          [{"vi":"Đi xuồng nhỏ sang","en":"Take a small boat","loi":{"vi":"Phà to còn phải nghỉ. Xuồng nhỏ gặp gió to thì sao?","en":"Even the big ferry has stopped. What would strong wind do to a small boat?"}},
            {"vi":"Đợi tàu hoả đi qua","en":"Wait for a train","loi":{"vi":"Con xem các ô. Có chỗ nào nói tới đường ray không?","en":"Look at the boxes. Do any of them show rails?"}}],
          {"vi":"Gió to thì đường thuỷ nguy hiểm. Còn cầu thì ô tô chạy đường bộ sang sông, xa hơn mà an toàn.","en":"Strong wind makes water travel dangerous. There is a bridge, so the car can cross by road. It is longer but safe."},
          {"loai":"day","o":[{"vi":"Ô tô tới bến phà","en":"Car reaches ferry"},{"vi":"Gió to, phà nghỉ","en":"Windy, ferry closed"},{"vi":"Xa hơn có cầu","en":"A bridge farther on"},{"vi":"?","en":"?"}],"alt":{"vi":"Bốn ô: ô tô tới bến phà; gió to, phà nghỉ; xa hơn có cầu; dấu hỏi.","en":"Four boxes: car reaches ferry; windy, ferry closed; a bridge farther on; question mark."}}),
        q("s2-tr-choose-tt4", "s2-transport", 2,
          {"vi":"Nhà có 4 người, hôm nay ông và bà đi cùng. Cả nhà ngồi chung một xe thì chọn xe nào?","en":"A family of 4 goes out, and Grandpa and Grandma join them. Which one car fits everyone?"},
          {"vi":"Xe C","en":"Car C"},
          [{"vi":"Xe A","en":"Car A","loi":{"vi":"Xe này vừa cho mấy người? Tính thêm ông và bà thì sao?","en":"How many people fit in this car? What about Grandpa and Grandma?"}},
            {"vi":"Xe B","en":"Car B","loi":{"vi":"Con đếm lại số người đi hôm nay, rồi so với cột của xe này.","en":"Count today’s people again, then compare with this bar."}}],
          {"vi":"4 + 2 = 6 người. Xe C có 7 chỗ nên ai cũng có ghế ngồi và dây an toàn.","en":"4 + 2 = 6 people. Car C has 7 seats, so everyone has a seat and a seat belt."},
          {"loai":"cot","donVi":{"vi":"chỗ","en":"seats"},"vach":1,"cot":[{"so":4,"nhan":{"vi":"Xe A","en":"Car A"}},{"so":5,"nhan":{"vi":"Xe B","en":"Car B"}},{"so":7,"nhan":{"vi":"Xe C","en":"Car C"}}],"alt":{"vi":"Biểu đồ cột số chỗ ngồi: xe A 4, xe B 5, xe C 7.","en":"Bar chart of seats: car A 4, car B 5, car C 7."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2BaiMoi10Drills };
})(typeof window === 'undefined' ? globalThis : window);
