/* Bộ luyện Khoa học 4 cho các bài mới, phần 5: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop4-bai-moi-5.test.js.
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

  KL.khoahoc4BaiMoi4Drills = [
    {
      id: "khoahoc4-bm-trao-doi", title: {"vi":"Khoa học 4 · Lấy vào, thải ra","en":"Science 4 · Taking in, giving out"}, goal: GOAL,
      levels: [
        lv("s4-bx-diagram", "Đọc sơ đồ lấy vào, thải ra", "Reading what goes in and out"),
        lv("s4-bx-apply", "Giải thích việc quanh ta", "Explaining everyday things")
      ],
      questions: [
        q("s4-bx-diagram-de1", "s4-body-exchange", 1,
          {"vi":"Bảng ghi những thứ cây bàng lấy vào và thải ra lúc trưa nắng. Nhờ ánh nắng, cây dùng gì để tự làm ra thức ăn?","en":"The table shows what a tree takes in and gives out at sunny midday. With sunlight, what does the tree use to make its food?"},
          {"vi":"Nước, chất khoáng và khí các-bô-níc","en":"Water, minerals and carbon dioxide"},
          [{"vi":"Hơi nước và khí ô-xi trong không khí","en":"Water vapour and oxygen from the air","loi":{"vi":"Con dò lại: hai thứ này nằm ở cột nào của bảng?","en":"Check the table. Which column are these two in?"}},
            {"vi":"Chỉ nước và chất khoáng, không cần khí","en":"Just water and minerals, with no gas","loi":{"vi":"Con đọc hết cột Lấy vào. Lá còn lấy thứ gì nữa?","en":"Read all of the Takes in column. What else do the leaves take?"}},
            {"vi":"Thức ăn có sẵn trong đất, rễ hút lên","en":"Ready-made food in the soil, through roots","loi":{"vi":"Cột Lấy vào có dòng nào ghi thức ăn làm sẵn không?","en":"Does the Takes in column list any ready-made food?"}}],
          {"vi":"Rễ lấy nước và chất khoáng, lá lấy khí các-bô-níc. Có ánh nắng, cây tự làm ra thức ăn và thải khí ô-xi.","en":"Roots take in water and minerals, and leaves take in carbon dioxide. In sunlight, the tree makes its own food and gives out oxygen."},
          {"loai":"bang","cot":[{"vi":"Lấy vào","en":"Takes in"},{"vi":"Thải ra","en":"Gives out"}],"hang":[[{"vi":"Nước, khoáng","en":"Water, minerals"},{"vi":"Hơi nước","en":"Water vapour"}],[{"vi":"Các-bô-níc","en":"Carbon dioxide"},{"vi":"Khí ô-xi","en":"Oxygen"}]],"alt":{"vi":"Bảng 2 cột của cây lúc trưa nắng: Lấy vào gồm Nước, khoáng và Các-bô-níc; Thải ra gồm Hơi nước và Khí ô-xi.","en":"2-column midday tree table: Takes in water, minerals and carbon dioxide; Gives out water vapour and oxygen."}}),
        q("s4-bx-diagram-de2", "s4-body-exchange", 3,
          {"vi":"Sơ đồ ghi việc cây phượng làm lúc nửa đêm. Vì sao không có bước làm ra thức ăn và thải khí ô-xi?","en":"The boxes show what a tree does at midnight. Why is there no box for making food and giving out oxygen?"},
          {"vi":"Vì ban đêm không có ánh sáng","en":"Because there is no light at night"},
          [{"vi":"Vì ban đêm rễ ngừng hút nước","en":"Because roots stop taking water","loi":{"vi":"Con đọc lại ô đầu tiên của sơ đồ.","en":"Read the first box again."}},
            {"vi":"Vì ban đêm cây ngừng hô hấp","en":"Because the tree stops respiring","loi":{"vi":"Ô thứ hai và thứ ba cho thấy cây đang làm gì?","en":"What do the second and third boxes show the tree doing?"}},
            {"vi":"Vì ban đêm hết khí các-bô-níc","en":"Because there is no carbon dioxide","loi":{"vi":"Con xem ô cuối: khí nào đang được thải ra ngay lúc ấy?","en":"Look at the last box. Which gas is coming out right then?"}}],
          {"vi":"Cây cần ánh sáng để làm ra thức ăn và thải khí ô-xi. Ban đêm không có ánh sáng, cây chỉ còn hô hấp.","en":"A tree needs light to make food and give out oxygen. With no light at night, it only respires."},
          {"loai":"day","o":[{"vi":"Rễ hút nước","en":"Roots take water"},{"vi":"Lấy khí ô-xi","en":"Takes in oxygen"},{"vi":"Thải khí các-bô-níc","en":"Gives out carbon dioxide"}],"alt":{"vi":"Sơ đồ 3 ô nối mũi tên của cây lúc nửa đêm: Rễ hút nước, Lấy khí ô-xi, Thải khí các-bô-níc.","en":"3 boxes for a tree at midnight: Roots take water, Takes in oxygen, Gives out carbon dioxide."}}),
        q("s4-bx-diagram-tt1", "s4-body-exchange", 0,
          {"vi":"Bảng ghi những thứ một con thỏ lấy vào và thải ra. Chỗ dấu hỏi là gì?","en":"The table shows what a rabbit takes in and gives out. What goes at the question mark?"},
          {"vi":"Khí các-bô-níc","en":"Carbon dioxide"},
          [{"vi":"Khí ô-xi","en":"Oxygen","loi":{"vi":"Con xem lại cột Lấy vào: khí này đã có ở đâu rồi?","en":"Look at the Takes in column. Where is this gas already?"}},
            {"vi":"Chất khoáng","en":"Minerals","loi":{"vi":"Dòng này nói về khí. Khi thỏ thở ra thì có gì đi ra?","en":"This row is about gases. What leaves when a rabbit breathes out?"}},
            {"vi":"Thức ăn","en":"Food","loi":{"vi":"Thỏ ăn cỏ, vậy thức ăn đi vào hay đi ra?","en":"Rabbits eat grass. So does food go in or out?"}}],
          {"vi":"Động vật lấy vào thức ăn, nước và khí ô-xi; thải ra phân, nước tiểu và khí các-bô-níc qua hơi thở.","en":"Animals take in food, water and oxygen. They give out droppings, urine and carbon dioxide, which leaves when they breathe out."},
          {"loai":"bang","cot":[{"vi":"Lấy vào","en":"Takes in"},{"vi":"Thải ra","en":"Gives out"}],"hang":[[{"vi":"Cỏ, nước","en":"Grass, water"},{"vi":"Phân, nước tiểu","en":"Droppings, urine"}],[{"vi":"Khí ô-xi","en":"Oxygen"},"?"]],"alt":{"vi":"Bảng 2 cột của con thỏ: Lấy vào gồm Cỏ, nước và Khí ô-xi; Thải ra gồm Phân, nước tiểu và dấu hỏi.","en":"2-column rabbit table: Takes in grass, water and oxygen; Gives out droppings, urine and a question mark."}}),
        q("s4-bx-diagram-tt2", "s4-body-exchange", 2,
          {"vi":"Bảng ghi nước vào và ra khỏi cơ thể Na trong một ngày mát. Nếu hôm sau trời nóng, Na ra thêm 300 ml mồ hôi thì nên làm gì?","en":"The table shows the water going into and out of Na’s body on a cool day. If the next day is hot and Na sweats 300 ml more, what should Na do?"},
          {"vi":"Uống thêm khoảng 300 ml nước","en":"Drink about 300 ml more water"},
          [{"vi":"Uống bớt nước để ít ra mồ hôi","en":"Drink less water to sweat less","loi":{"vi":"Nước ra đã nhiều hơn mọi ngày. Uống bớt thì phần nước vào thế nào?","en":"More water is going out. If Na drinks less, what happens to the water going in?"}},
            {"vi":"Uống như cũ, vì mồ hôi không phải nước","en":"Drink the same, as sweat is not water","loi":{"vi":"Con xem cột Ra: mồ hôi có được tính vào đó không?","en":"Look at the Out column. Is sweat counted there?"}},
            {"vi":"Ăn nhiều hơn và không cần uống thêm","en":"Eat more, with no extra drink","loi":{"vi":"Thứ mất thêm là gì? Con tìm thứ bù lại đúng phần ấy.","en":"What was lost? Look for something that puts it back."}}],
          {"vi":"Ngày mát, nước vào và ra đều 2 200 ml. Ra thêm 300 ml thì cần uống bù chừng ấy. Trời nóng, con nên uống nhiều lần, mỗi lần một ít.","en":"On the cool day, 2 200 ml goes in and 2 200 ml goes out. If 300 ml more goes out, drink about that much more. On hot days, drink a little at a time, often."},
          {"loai":"bang","cot":[{"vi":"Nước","en":"Water"},{"vi":"Vào (ml)","en":"In (ml)"},{"vi":"Ra (ml)","en":"Out (ml)"}],"hang":[[{"vi":"Uống","en":"Drinks"},"1 400","–"],[{"vi":"Món ăn","en":"Food"},"800","–"],[{"vi":"Nước tiểu","en":"Urine"},"–","1 200"],[{"vi":"Mồ hôi, thở","en":"Sweat, breath"},"–","1 000"]],"alt":{"vi":"Bảng nước trong một ngày mát: vào gồm uống 1 400 ml, món ăn 800 ml; ra gồm nước tiểu 1 200 ml, mồ hôi và hơi thở 1 000 ml.","en":"Water on a cool day. In: drinks 1 400 ml, food 800 ml. Out: urine 1 200 ml, sweat and breath 1 000 ml."}}),
        q("s4-bx-apply-de1", "s4-body-exchange", 2,
          {"vi":"Mai trùm túi ni-lông trong lên tán lá một chậu cây ngoài nắng, túi không chạm đất, rồi ghi bảng này. Giọt nước trong túi từ đâu ra?","en":"Mai puts a clear bag over the leaves of a plant in the sun. The bag does not touch the soil. Mai fills in this table. Where do the drops come from?"},
          {"vi":"Hơi nước thoát ra từ lá cây","en":"Water vapour from the leaves"},
          [{"vi":"Nước bốc lên từ đất trong chậu","en":"Water rising from the soil","loi":{"vi":"Túi chỉ trùm phần nào của cây? Con đọc lại đề.","en":"Which part of the plant is in the bag? Read again."}},
            {"vi":"Nước đã đọng sẵn trong túi từ đầu","en":"Water left in the bag at the start","loi":{"vi":"Con đọc dòng Lúc đầu của bảng.","en":"Read the row At start in the table."}},
            {"vi":"Khí ô-xi lá thải ra biến thành nước","en":"Oxygen from the leaves turning to water","loi":{"vi":"Khí ô-xi ở ngoài trời không tự hoá thành nước. Lá còn thải ra thứ gì nữa?","en":"Oxygen does not turn into water by itself. What else do leaves give out?"}}],
          {"vi":"Rễ hút nước, rồi phần lớn nước thoát ra ngoài qua lá thành hơi. Hơi nước gặp mặt túi thì đọng lại thành giọt.","en":"Roots take in water, and most of it leaves through the leaves as vapour. When the vapour meets the bag, it turns into drops."},
          {"loai":"bang","cot":[{"vi":"Thời điểm","en":"Time"},{"vi":"Mặt trong túi","en":"Inside bag"}],"hang":[[{"vi":"Lúc đầu","en":"At start"},{"vi":"Khô ráo","en":"Dry"}],[{"vi":"Sau 2 giờ","en":"After 2 hours"},{"vi":"Có giọt nước","en":"Water drops"}]],"alt":{"vi":"Bảng 2 cột: Lúc đầu mặt trong túi khô ráo; Sau 2 giờ mặt trong túi có nhiều giọt nước.","en":"2-column table: At start inside bag is dry; After 2 hours inside bag has many drops."}}),
        q("s4-bx-apply-de2", "s4-body-exchange", 0,
          {"vi":"Biểu đồ ghi số nhịp thở của Khoa trong 1 phút, lúc ngồi nghỉ và ngay sau khi chạy. Thở nhanh hơn giúp gì cho cơ thể?","en":"The chart shows how many breaths Khoa takes in 1 minute, at rest and just after a run. How does breathing faster help the body?"},
          {"vi":"Lấy thêm ô-xi, thải thêm các-bô-níc","en":"More oxygen in, more carbon dioxide out"},
          [{"vi":"Lấy thêm các-bô-níc, thải thêm ô-xi","en":"More carbon dioxide in, more oxygen out","loi":{"vi":"Con xem lại chiều: người hít vào để lấy khí nào?","en":"Check the direction. Which gas do people breathe in to get?"}},
            {"vi":"Lấy thêm thức ăn có trong không khí","en":"More food in from the air","loi":{"vi":"Người lấy thức ăn bằng cách nào? Mũi hít vào thứ gì?","en":"How do people take in food? What goes in through the nose?"}},
            {"vi":"Giữ các-bô-níc lại, không cho ra ngoài","en":"Carbon dioxide stays in and cannot leave","loi":{"vi":"Khí các-bô-níc là thứ cơ thể cần hay là chất thải?","en":"Is carbon dioxide something the body needs, or is it waste?"}}],
          {"vi":"Khi chạy, cơ thể dùng nhiều ô-xi hơn và tạo ra nhiều các-bô-níc hơn. Thở nhanh giúp lấy vào và thải ra kịp.","en":"When you run, your body uses more oxygen and makes more carbon dioxide. Breathing faster helps it keep up."},
          {"loai":"cot","donVi":{"vi":"nhịp thở","en":"breaths"},"vach":10,"cot":[{"so":20,"nhan":{"vi":"Ngồi nghỉ","en":"At rest"}},{"so":40,"nhan":{"vi":"Vừa chạy xong","en":"After a run"}}],"alt":{"vi":"Biểu đồ cột số nhịp thở trong 1 phút: Ngồi nghỉ 20 nhịp, Vừa chạy xong 40 nhịp.","en":"Bar chart of breaths in 1 minute: At rest 20, After a run 40."}}),
        q("s4-bx-apply-tt1", "s4-body-exchange", 3,
          {"vi":"Bác Tư thỉnh thoảng xới nhẹ cho đất quanh gốc cây húng quế tơi ra. Việc này giúp gì cho rễ cây?","en":"A neighbour sometimes loosens the soil around a basil plant. How does this help the roots?"},
          {"vi":"Có không khí trong đất để rễ hô hấp","en":"Air gets into the soil so roots can respire"},
          [{"vi":"Đất vụn ra thì rễ ăn đất dễ hơn","en":"Small bits of soil are easier for roots to eat","loi":{"vi":"Cây có ăn đất không? Con nhớ lại rễ lấy những gì từ đất.","en":"Do plants eat soil? Think what roots take from it."}},
            {"vi":"Nước tưới không ngấm xuống tới rễ nữa","en":"Water no longer reaches the roots","loi":{"vi":"Rễ có cần nước không? Vậy chặn nước lại có phải là giúp rễ không?","en":"Do roots need water? So would stopping it help them?"}},
            {"vi":"Rễ nhận được nắng để làm ra thức ăn","en":"Roots get sunlight to make food","loi":{"vi":"Bộ phận nào của cây hứng nắng làm ra thức ăn? Con tìm thứ rễ cần.","en":"Which part of a plant uses sunlight to make food? Look for what roots need."}}],
          {"vi":"Rễ cũng hô hấp ngày đêm nên cần khí ô-xi. Đất tơi có nhiều khe hở chứa không khí. Đất nén chặt hay ngập nước thì rễ thiếu ô-xi.","en":"Roots respire day and night, so they need oxygen. Loose soil has gaps full of air. In packed or flooded soil, roots run short of oxygen."}),
        q("s4-bx-apply-tt2", "s4-body-exchange", 1,
          {"vi":"Trùm túi trong lên cành nhiều lá ngoài nắng thì 2 giờ sau trong túi đọng nhiều giọt nước. Nếu trùm lên một cành đã rụng hết lá thì sao?","en":"A clear bag over a leafy branch in the sun has many drops inside after 2 hours. What if the bag goes over a branch that has lost all its leaves?"},
          {"vi":"Ít giọt nước hơn hẳn","en":"Far fewer drops"},
          [{"vi":"Nhiều giọt nước hơn","en":"More drops","loi":{"vi":"Nước đi ra khỏi cây chủ yếu qua bộ phận nào? Cành này còn bộ phận ấy không?","en":"Which part lets most of the water out? Does this branch still have it?"}},
            {"vi":"Số giọt nước vẫn như thế","en":"The same number of drops","loi":{"vi":"Rễ vẫn hút nước. Nhưng nước thoát ra ngoài bằng đường nào?","en":"The roots still take in water. But how does it get out?"}},
            {"vi":"Đọng giọt khí ô-xi thay cho nước","en":"Drops of oxygen, not water","loi":{"vi":"Ở ngoài trời, khí ô-xi có đọng thành giọt được không?","en":"Can oxygen turn into drops in normal air?"}}],
          {"vi":"Hơi nước thoát ra chủ yếu qua lá. Cành trụi lá gần như chỉ còn vỏ cây nên thoát rất ít hơi nước.","en":"Water vapour leaves mostly through the leaves. A bare branch has little more than bark, so very little vapour gets out."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);
