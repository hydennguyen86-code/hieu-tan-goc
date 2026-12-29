/* Bộ luyện Khoa học 5 ghép hai bài, phần 1: 12 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop56-ket-hop.test.js.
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

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi câu cần kiến thức của hai bài. Con tìm xem phải dùng bài nào trước.', en: 'Each question needs two lessons. Work out which one to use first.' };

  KL.khoahoc5KetHop1Drills = [
    {
      id: "khoahoc5-kh-dat-hon-hop-hoa", title: {"vi":"Khoa học 5 · Ghép hai bài: đất, hỗn hợp và hoa","en":"Science 5 · Two lessons in one: soil, mixtures and flowers"}, goal: GOAL,
      levels: [
        lv("s5-sl-comp", "Trong đất có gì", "What soil is made of"),
        lv("s5-sl-role", "Đất giúp cây thế nào", "How soil helps plants"),
        lv("s5-sl-apply", "Giữ đất và làm đất tốt lên", "Protecting and improving soil"),
        lv("s5-mx-kind", "Hỗn hợp và dung dịch", "Mixtures and solutions"),
        lv("s5-mx-sep", "Chọn cách tách các chất", "Choosing a way to separate"),
        lv("s5-mx-apply", "Tách chất trong đời sống", "Separating in daily life"),
        lv("s5-fl-parts", "Các bộ phận của hoa", "The parts of a flower"),
        lv("s5-fl-poll", "Từ thụ phấn đến quả và hạt", "From pollination to fruit and seeds")
      ],
      questions: [
        q("s5-sl-comp-tt5", "s5-soil", 1,
          {"vi":"Bốn mẫu đất được lắc với nước rồi để lắng một đêm. Lan cần loại đất vừa giàu mùn, vừa thoát nước tốt để trồng rau. Theo bảng, Lan nên chọn mẫu nào?","en":"Four soil samples are shaken with water and left to settle overnight. Lan needs soil that is rich in humus and also drains well. Which sample in the table should she choose?"},
          {"vi":"Mẫu C","en":"Sample C"},
          [{"vi":"Mẫu A","en":"Sample A","loi":{"vi":"Mẫu này thoát nước tốt. Hãy xem mặt nước của nó có thứ gì nổi lên không.","en":"This sample drains well. Is there anything floating on its water?"}},
            {"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Hãy nghĩ xem hạt rất mịn thì nước chảy qua nhanh hay chậm.","en":"Does water pass quickly or slowly through very fine grains?"}},
            {"vi":"Mẫu D","en":"Sample D","loi":{"vi":"Mẫu này giàu mùn. Hãy nghĩ xem lớp hạt dưới đáy của nó giữ nước hay thoát nước.","en":"This sample is rich in humus. Does the layer at its bottom hold water or let it drain?"}}],
          {"vi":"Mùn nhẹ nên nổi lên, cát nặng nên lắng xuống đáy. Cát thoát nước tốt, sét giữ nước. Chỉ Mẫu C vừa có nhiều mùn nổi, vừa có cát ở đáy.","en":"Humus is light and floats; sand is heavy and sinks. Sand drains well, clay holds water. Only Sample C has both floating humus and sand at the bottom."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Đáy lọ","en":"Bottom"},{"vi":"Mặt nước","en":"Surface"}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},{"vi":"Cát","en":"Sand"},{"vi":"Trong","en":"Clear"}],[{"vi":"Mẫu B","en":"Sample B"},{"vi":"Sét mịn","en":"Clay"},{"vi":"Trong","en":"Clear"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"Cát","en":"Sand"},{"vi":"Mùn nổi","en":"Humus"}],[{"vi":"Mẫu D","en":"Sample D"},{"vi":"Sét mịn","en":"Clay"},{"vi":"Mùn nổi","en":"Humus"}]],"alt":{"vi":"Bảng ba cột: Mẫu A đáy cát, mặt nước trong. Mẫu B đáy sét mịn, mặt nước trong. Mẫu C đáy cát, mùn nổi. Mẫu D đáy sét mịn, mùn nổi.","en":"Three-column table: Sample A has sand at the bottom and a clear surface. Sample B has clay and a clear surface. Sample C has sand and floating humus. Sample D has clay and floating humus."}}),
        q("s5-sl-comp-tt6", "s5-soil", 3,
          {"vi":"Sau khi lắc đất vườn với nước rồi để yên, nước vẫn hơi đục và dưới đáy có lớp cát dày. Khoa nói lọ nước đất lúc này là một dung dịch. Khoa nói đúng hay sai?","en":"After shaking garden soil with water and letting it rest, the water stays cloudy with thick sand at the bottom. Khoa calls this jar a solution. Is Khoa right or wrong?"},
          {"vi":"Sai, vì cát không tan mà lắng xuống đáy nên chỉ là hỗn hợp","en":"Wrong, because sand does not dissolve and settles, making a mixture"},
          [{"vi":"Đúng, vì nước và các hạt đất đã trộn lẫn vào nhau","en":"Right, because water and soil grains are mixed together","loi":{"vi":"Trộn lẫn hai chất tạo thành hỗn hợp; muốn thành dung dịch thì chất rắn phải tan đều và nước trong suốt.","en":"Mixing two substances makes a mixture; a solution needs the solid to dissolve evenly and stay clear."}},
            {"vi":"Đúng, vì phần nước phía trên vẫn còn hơi đục đều","en":"Right, because the upper water still looks evenly cloudy","loi":{"vi":"Hãy nhớ lại cốc nước muối: nhìn qua cốc thì thấy thế nào?","en":"Think of a glass of salt water. What do you see when you look through it?"}},
            {"vi":"Sai, vì cát đã tan hết nên trong lọ không còn đất","en":"Wrong, because all sand dissolved so no soil remains","loi":{"vi":"Dưới đáy lọ vẫn có lớp cát dày nên cát không hề tan vào nước.","en":"There is still a thick layer of sand at the bottom, so sand did not dissolve."}}],
          {"vi":"Dung dịch phải trong và đều, không có chất lắng hay nổi. Đất cát, sét không tan trong nước nên lọ nước đất chỉ là hỗn hợp; Khoa nói sai.","en":"A solution is clear and uniform with nothing settling or floating. Sand and clay do not dissolve, so the jar is only a mixture; Khoa is wrong."}),
        q("s5-sl-role-tt5", "s5-soil", 0,
          {"vi":"Biểu đồ ghi số quả đậu trên bốn chậu ớt cùng giống đều có ong tới hút mật. Chậu 2 bị ngập nước nhiều ngày. Vì sao Chậu 2 ít quả nhất dù vẫn có ong?","en":"The bar chart shows fruits on four identical chilli pots all visited by bees. Pot 2 stayed waterlogged for days. Why did Pot 2 yield the fewest fruits despite bees?"},
          {"vi":"Rễ thiếu không khí nên cây yếu, khó nuôi bầu nhuỵ thành quả","en":"Roots lacked air, weakening the plant to grow ovaries into fruit"},
          [{"vi":"Nước ngập làm ong không thể mang hạt phấn tới hoa","en":"Waterlogging stopped bees from bringing pollen to flowers","loi":{"vi":"Hãy đọc lại đề xem ong có tới chậu này không, rồi nghĩ tới phần cây nằm trong đất.","en":"Read again whether bees visited this pot, then think about the part of the plant inside the soil."}},
            {"vi":"Chậu 2 bị ngập nên hoa ớt không còn cánh hoa nữa","en":"Flooding caused chilli flowers to lose their petals","loi":{"vi":"Hãy nghĩ xem nước đọng chạm vào phần nào của cây trước tiên.","en":"Which part of the plant does standing water reach first?"}},
            {"vi":"Nước nhiều quá làm hạt phấn tan hết thành dung dịch","en":"Too much water dissolved all pollen into a solution","loi":{"vi":"Nước đọng nằm ở dưới đất quanh rễ, còn hạt phấn nằm trên bông hoa ở phía trên.","en":"Standing water sits in the soil around roots, while pollen is up on the flowers."}}],
          {"vi":"Chậu 2 chỉ có 4 quả. Dù ong đã giúp thụ phấn, đất ngập úng chiếm hết khe không khí làm rễ yếu, cây không đủ sức nuôi bầu nhuỵ lớn thành quả.","en":"Pot 2 had only 4 fruits. Even with bee pollination, waterlogged soil removes air around roots, weakening the plant to develop fruits."},
          {"loai":"cot","donVi":{"vi":"Số quả","en":"Fruits"},"vach":2,"cot":[{"so":16,"nhan":{"vi":"Chậu 1","en":"Pot 1"}},{"so":4,"nhan":{"vi":"Chậu 2","en":"Pot 2"}},{"so":14,"nhan":{"vi":"Chậu 3","en":"Pot 3"}},{"so":18,"nhan":{"vi":"Chậu 4","en":"Pot 4"}}],"alt":{"vi":"Biểu đồ cột số quả ớt, mỗi vạch 2 quả: Chậu 1 là 16, Chậu 2 là 4, Chậu 3 là 14, Chậu 4 là 18.","en":"Bar chart of chilli fruits, 2 per tick: Pot 1 has 16, Pot 2 has 4, Pot 3 has 14, Pot 4 has 18."}}),
        q("s5-sl-role-tt6", "s5-soil", 2,
          {"vi":"Linh muốn thử xem đất mùn có giúp cây bí ra nhiều quả hơn đất cát không. Bạn để chậu đất mùn ngoài vườn có ong, còn chậu đất cát bọc kín hoa cái bằng túi giấy. Cần sửa gì để phép thử công bằng?","en":"Linh tests if humus soil yields more pumpkins than sandy soil. She leaves the humus pot open to bees but covers female flowers on the sandy pot with paper bags. What must be fixed for a fair test?"},
          {"vi":"Bỏ túi giấy để cả hai chậu đều có ong thụ phấn","en":"Remove the bags so female flowers in both pots get bee pollination"},
          [{"vi":"Bọc kín cả hoa đực của chậu đất mùn bằng túi giấy","en":"Cover male flowers on the humus pot with paper bags too","loi":{"vi":"Bọc kín hoa sẽ cản ong thụ phấn cho cây bí; phép thử cần để cả hai chậu thụ phấn bình thường.","en":"Bagging blocks bees from pollinating pumpkins; both pots should allow normal pollination."}},
            {"vi":"Tưới cho chậu đất cát lượng nước nhiều gấp đôi chậu đất mùn","en":"Give the sandy pot twice as much water as the humus pot","loi":{"vi":"Thay đổi thêm lượng nước sẽ tạo thêm một điểm khác nhau nữa; phép thử chỉ nên khác mỗi loại đất.","en":"Changing water adds another difference; a fair test should differ only in soil type."}},
            {"vi":"Ngắt hết hoa đực ở cả hai chậu ngay khi hoa vừa nở","en":"Pick off all male flowers on both pots as soon as they bloom","loi":{"vi":"Hoa bí cái cần hạt phấn từ hoa bí đực mới thụ phấn và tạo quả được.","en":"Female pumpkin flowers need pollen from male flowers to be pollinated and form fruit."}}],
          {"vi":"Muốn so riêng vai trò của đất mùn và đất cát thì mọi điều kiện khác phải giống nhau. Bọc túi giấy ngăn ong thụ phấn hoa cái nên phải bỏ túi giấy ra.","en":"To test only soil type, all other conditions must match. Paper bags block bee pollination on female flowers, so they must be removed."}),
        q("s5-sl-apply-tt5", "s5-soil", 2,
          {"vi":"Muốn lấy lớp đất phù sa lẫn nhiều sỏi to sau mưa để cải tạo luống rau trên sườn đồi, Nam làm theo sơ đồ ba bước. Nam sai ở bước nào?","en":"To use alluvial soil mixed with large pebbles after rain to improve a hillside vegetable bed, Nam follows this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy nghĩ xem lá ủ mục làm đất tơi hơn hay chặt hơn.","en":"Does rotted leaf compost make soil looser or tighter?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy nghĩ xem rễ cây trên sườn dốc làm gì với đất khi mưa to.","en":"What do roots on a slope do for the soil in heavy rain?"}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy hình dung mình làm thật: dụng cụ hay vật liệu đó có làm được việc ghi trong ô không?","en":"Picture doing each box for real. Can that tool or material do the job written there?"}}],
          {"vi":"Nam châm chỉ hút sắt thép chứ không hút được sỏi đá; phải dùng rây để tách sỏi khỏi đất mịn. Bước 2 và 3 đều đúng nên Bước 1 sai.","en":"Magnets only attract iron or steel, not stone pebbles; a sieve is needed instead. Steps 2 and 3 are right, so Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"1. Rà nam châm tách sỏi to","en":"1. Use magnet to remove pebbles"},{"vi":"2. Trộn lá ủ mục tạo mùn","en":"2. Mix compost leaves for humus"},{"vi":"3. Xới tơi, trồng cây giữ đồi","en":"3. Loosen soil, plant hillside"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Rà nam châm tách sỏi to; Bước 2 Trộn lá ủ mục tạo mùn; Bước 3 Xới tơi, trồng cây giữ đồi.","en":"3-step arrow diagram: Step 1 Use magnet to remove pebbles; Step 2 Mix compost leaves for humus; Step 3 Loosen soil, plant hillside."}}),
        q("s5-sl-apply-tt6", "s5-soil", 0,
          {"vi":"Nước suối dưới đồi trọc bị đục bùn sau mưa. Bác Ba trồng thêm cây giữ đất trên đồi, đồng thời để lắng, lọc nước qua vải sạch rồi đun sôi để uống. Mai nói cả hai việc đều đúng. Mai đúng hay sai?","en":"A stream below a bare hill turns muddy after rain. Uncle Ba plants trees to hold hillside soil, and settles, filters, then boils stream water for drinking. Mai says both actions are right. Is Mai right or wrong?"},
          {"vi":"Đúng, vì cây giữ đất còn lắng lọc, đun sôi giúp nước sạch","en":"Right, as trees curb erosion and settling, filtering, boiling make water safe"},
          [{"vi":"Sai, vì nước lọc qua vải sạch đã trong nên không cần đun sôi","en":"Wrong, because cloth-filtered water looks clear so boiling is unneeded","loi":{"vi":"Nước nhìn trong vẫn có thể chứa vi khuẩn gây bệnh; để uống an toàn cần thêm bước xử lí nào nữa?","en":"Clear-looking water can still hold germs; what extra step is needed before drinking?"}},
            {"vi":"Sai, vì trồng cây trên đồi làm đất trôi xuống suối nhiều hơn","en":"Wrong, because planting trees on hills washes more soil into streams","loi":{"vi":"Hãy so sánh suối dưới đồi có cây và đồi trọc sau cơn mưa to xem rễ cây giữ đất thế nào.","en":"Compare a stream under a wooded hill and a bare hill after heavy rain to see how roots hold soil."}},
            {"vi":"Đúng, vì rễ cây trên đồi hút sạch hết vi khuẩn trong nước suối","en":"Right, because tree roots on the hill absorb all germs in the stream","loi":{"vi":"Rễ cây giữ đất chống xói mòn, còn việc diệt mầm bệnh trong nước uống là nhờ bước đun sôi.","en":"Roots hold soil against erosion, while boiling is what kills germs in drinking water."}}],
          {"vi":"Trồng cây trên đồi giúp rễ giữ lớp đất mặt, giảm bùn trôi. Để lắng, lọc qua vải sạch rồi đun sôi giúp tách bùn đất và diệt mầm bệnh. Mai nói đúng.","en":"Planting trees keeps soil from washing downhill. Settling, filtering through clean cloth, and boiling remove mud and make water safe. Mai is right."}),
        q("s5-mx-kind-tt5", "s5-mixtures", 3,
          {"vi":"Trong bốn cốc nước, một cốc đã khuấy muối ăn tan hết, ba cốc kia khuấy ba loại đất. Để yên 15 phút thì thấy như bảng. Cốc nào là cốc nước muối?","en":"One of four cups of water has table salt fully dissolved in it. The other three have three kinds of soil. The table shows them after 15 minutes. Which cup holds salt water?"},
          {"vi":"Cốc 3","en":"Cup 3"},
          [{"vi":"Cốc 1","en":"Cup 1","loi":{"vi":"Phần nước nhìn giống dung dịch. Còn thứ nằm ở đáy thì sao?","en":"The water looks like a solution. What about the material at the bottom?"}},
            {"vi":"Cốc 2","en":"Cup 2","loi":{"vi":"Cốc này không có cặn. Hãy nghĩ xem hạt gì rất mịn, lơ lửng lâu trong nước.","en":"This cup has no sediment. Which very fine grains can hang in water for a long time?"}},
            {"vi":"Cốc 4","en":"Cup 4","loi":{"vi":"Hãy so cốc này với một cốc nước muối ở nhà: có nhìn xuyên qua được không?","en":"Compare this cup with salt water at home. Can you see through it?"}}],
          {"vi":"Muối tan hết tạo thành dung dịch: trong, đều và không có cặn. Đất không tan nên để lại cặn hoặc làm nước đục. Chỉ Cốc 3 vừa trong vừa không có cặn.","en":"Dissolved salt makes a solution: clear, even, with no sediment. Soil does not dissolve, so it leaves sediment or clouds the water. Only Cup 3 is clear with no sediment."},
          {"loai":"bang","cot":[{"vi":"Cốc","en":"Cup"},{"vi":"Đáy cốc","en":"Bottom"},{"vi":"Nước","en":"Water"}],"hang":[[{"vi":"Cốc 1","en":"Cup 1"},{"vi":"Có cặn","en":"Sediment"},{"vi":"Trong","en":"Clear"}],[{"vi":"Cốc 2","en":"Cup 2"},{"vi":"Sạch","en":"Clean"},{"vi":"Đục","en":"Cloudy"}],[{"vi":"Cốc 3","en":"Cup 3"},{"vi":"Sạch","en":"Clean"},{"vi":"Trong","en":"Clear"}],[{"vi":"Cốc 4","en":"Cup 4"},{"vi":"Có cặn","en":"Sediment"},{"vi":"Đục","en":"Cloudy"}]],"alt":{"vi":"Bảng ba cột: Cốc 1 đáy có cặn, nước trong. Cốc 2 đáy sạch, nước đục. Cốc 3 đáy sạch, nước trong. Cốc 4 đáy có cặn, nước đục.","en":"Three-column table: Cup 1 has sediment and clear water. Cup 2 has a clean bottom and cloudy water. Cup 3 has a clean bottom and clear water. Cup 4 has sediment and cloudy water."}}),
        q("s5-mx-kind-tt6", "s5-mixtures", 1,
          {"vi":"Bố khuấy tan hoàn toàn một thìa phân khoáng vào xô nước trong rồi tưới rau. An nói rễ cây hút dung dịch chất khoáng đó chứ không ăn hạt đất rắn. An nói đúng hay sai?","en":"Dad dissolves a spoon of mineral fertiliser completely in clear water to water vegetables. An says roots absorb that mineral solution instead of eating solid soil grains. Is An right or wrong?"},
          {"vi":"Đúng, vì chất khoáng hoà tan đều thành dung dịch để rễ hút","en":"Right, because dissolved minerals form a solution that roots absorb"},
          [{"vi":"Sai, vì rễ cây phải ăn trực tiếp hạt đất rắn mới lớn lên","en":"Wrong, because roots must eat solid soil grains to grow","loi":{"vi":"Nếu cây ăn đất thì đất trong chậu sẽ vơi nhanh theo cân nặng của cây; rễ chỉ hút thứ gì từ đất?","en":"If plants ate soil, pot soil would shrink as plants grew; what do roots actually take from soil?"}},
            {"vi":"Sai, vì phân khoáng đã tan hết nên không còn chất gì trong nước","en":"Wrong, because dissolved fertiliser disappears so nothing remains in water","loi":{"vi":"Khi một chất tan hết vào nước tạo dung dịch, chất đó có biến mất không hay vẫn ở đều trong nước?","en":"When a substance dissolves completely into a solution, does it vanish or stay evenly in the water?"}},
            {"vi":"Đúng, nhưng nước tưới đó không còn gọi là hỗn hợp nữa","en":"Right, but that watering liquid is no longer a mixture","loi":{"vi":"Mọi dung dịch vẫn gồm hai hay nhiều chất trộn lẫn nhau, nên dung dịch cũng là một loại hỗn hợp.","en":"Every solution contains two or more mixed substances, so a solution is still a mixture."}}],
          {"vi":"Chất khoáng tan đều trong nước tạo thành dung dịch. Rễ cây hút nước và chất khoáng hoà tan để nuôi cây, không ăn đất. An nói đúng.","en":"Minerals dissolve evenly in water to form a solution. Roots absorb water and dissolved minerals rather than eating soil. An is right."}),
        q("s5-mx-sep-tt5", "s5-mixtures", 1,
          {"vi":"Một xô nước mưa bị lẫn cát nặng, mùn nhẹ nổi trên mặt và muối ăn đã tan. Hà muốn lấy lại muối sạch theo sơ đồ ba bước. Hà sai ở bước nào?","en":"A bucket of rainwater contains heavy sand, floating humus, and dissolved salt. Ha tries to recover clean salt using this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy nghĩ xem mùn nằm ở đâu trong xô, và hạt cát có chui qua giấy lọc được không.","en":"Where in the bucket is the humus, and can sand grains get through filter paper?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy nhớ lại một vệt nước biển khô trên tay: còn lại gì?","en":"Think of sea water drying on your hand. What is left?"}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy tự hỏi: sau việc này, mùn, cát và muối đang nằm ở đâu?","en":"For each box, ask: after this step, where are the humus, the sand and the salt?"}}],
          {"vi":"Bước 1 tách mùn nổi và cát không tan là đúng, Bước 3 phơi nắng bay hơi lấy muối là đúng. Nhưng muối đã tan lọt qua giấy lọc nên Bước 2 sai.","en":"Step 1 removes floating humus and sand, and Step 3 evaporates water for salt. Dissolved salt passes through filter paper, so Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"1. Hớt mùn nổi rồi lọc cát","en":"1. Skim humus then filter sand"},{"vi":"2. Lọc lần nữa để giữ muối","en":"2. Filter again to trap salt"},{"vi":"3. Phơi nắng cho nước bay hơi","en":"3. Sun-dry to evaporate water"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Hớt mùn nổi rồi lọc cát; Bước 2 Lọc lần nữa để giữ muối; Bước 3 Phơi nắng cho nước bay hơi.","en":"3-step arrow diagram: Step 1 Skim humus then filter sand; Step 2 Filter again to trap salt; Step 3 Sun-dry to evaporate water."}}),
        q("s5-mx-sep-tt6", "s5-mixtures", 3,
          {"vi":"Minh so sánh đất cát và đất sét giữ nước bằng hai phễu lót giấy lọc giống nhau. Minh cho 50 g đất cát vào phễu 1, 100 g đất sét vào phễu 2 rồi rót cùng 100 ml nước. Cần sửa gì?","en":"Minh compares how well sandy soil and clay soil hold water using two identical lined funnels. He puts 50 g sandy soil in funnel 1, 100 g clay in funnel 2, and pours 100 ml water into each. What must he fix?"},
          {"vi":"Lấy khối lượng đất cát và đất sét bằng nhau ở cả hai phễu","en":"Use the same mass of sandy soil and clay soil in both funnels"},
          [{"vi":"Bỏ giấy lọc ở phễu đất cát cho nước chảy nhanh hơn","en":"Remove filter paper from the sandy funnel so water flows faster","loi":{"vi":"Bỏ giấy lọc làm cát trôi tuột xuống cốc và hai phễu không còn giống nhau nữa.","en":"Removing filter paper lets sand wash down and makes the two setups unequal."}},
            {"vi":"Rót 200 ml nước vào phễu đất sét còn phễu đất cát giữ nguyên","en":"Pour 200 ml water into the clay funnel while keeping the other unchanged","loi":{"vi":"Đổ lượng nước khác nhau làm phép thử thêm sai lệch; hai phễu cần nhận cùng lượng nước.","en":"Pouring different water volumes makes the test less fair; both funnels need equal water."}},
            {"vi":"Dùng nam châm hút hết hạt sét trước khi đổ nước vào phễu","en":"Use a magnet to remove clay grains before pouring water","loi":{"vi":"Nam châm không hút được đất sét và cũng không sửa được việc cân hai lượng đất khác nhau.","en":"Magnets do not attract clay and do not fix the unequal soil masses."}}],
          {"vi":"Phễu lọc giữ hạt đất lại để đo nước thoát qua. Muốn so công bằng giữa đất cát và đất sét thì khối lượng hai mẫu đất phải bằng nhau.","en":"Filter paper holds soil while water drains through. For a fair comparison between sandy and clay soil, both samples must have equal mass."}),
        q("s5-mx-apply-tt5", "s5-mixtures", 0,
          {"vi":"Biểu đồ ghi lượng nước chảy qua bốn mẫu đất cùng khối lượng đặt trên phễu lọc trong 5 phút. Vì sao bộ lọc nước đơn giản hay dùng lớp cát sạch thay vì đất sét?","en":"The bar chart shows water drained through four equal-mass soil samples on filters in 5 minutes. Why do simple water filters use clean sand instead of clay?"},
          {"vi":"Hạt cát to có nhiều khe hở nên nước chảy qua nhanh","en":"Coarser sand has larger gaps so water drains much faster than clay"},
          [{"vi":"Đất sét làm nước chảy qua quá nhanh nên không kịp giữ bùn","en":"Clay lets water flow too fast to trap mud","loi":{"vi":"Hãy đọc lại chiều cao cột đất sét và cột đất cát trên biểu đồ xem cột nào cho ít nước chảy qua nhất.","en":"Compare the clay and sand bars on the chart to see which lets the least water drain."}},
            {"vi":"Cát có thể hút hết muối hoà tan trong nước biển","en":"Sand can trap dissolved salt from seawater","loi":{"vi":"Muối đã tan tạo thành dung dịch nên lọt qua cát và giấy lọc; cát chỉ giữ chất rắn không tan.","en":"Dissolved salt passes through sand and filter paper; sand only traps undissolved solids."}},
            {"vi":"Đất sét tan hoàn toàn vào nước tạo thành dung dịch trong","en":"Clay dissolves completely in water to form a clear solution","loi":{"vi":"Đất sét không tan trong nước mà hạt rất mịn, bết chặt nên làm nước khó chảy qua.","en":"Clay does not dissolve; its tiny packed grains slow water flow."}}],
          {"vi":"Trên biểu đồ, đất cát cho 80 ml nước chảy qua, gấp 4 lần đất sét (20 ml). Hạt cát thô có khe hở vừa giữ cặn bẩn vừa cho nước thoát nhanh.","en":"On the chart, sand lets 80 ml drain—4 times clay's 20 ml. Coarse sand has gaps that trap dirt while letting water flow steadily."},
          {"loai":"cot","donVi":{"vi":"Nước (ml)","en":"Water (ml)"},"vach":10,"cot":[{"so":80,"nhan":{"vi":"Đất cát","en":"Sand"}},{"so":50,"nhan":{"vi":"Đất thịt","en":"Loam"}},{"so":40,"nhan":{"vi":"Đất mùn","en":"Humus"}},{"so":20,"nhan":{"vi":"Đất sét","en":"Clay"}}],"alt":{"vi":"Biểu đồ cột lượng nước chảy qua trong 5 phút, mỗi vạch 10 ml: Đất cát 80 ml, Đất thịt 50 ml, Đất mùn 40 ml, Đất sét 20 ml.","en":"Bar chart of water drained in 5 min, 10 ml per tick: Sand 80 ml, Loam 50 ml, Humus 40 ml, Clay 20 ml."}}),
        q("s5-mx-apply-tt6", "s5-mixtures", 2,
          {"vi":"Mùa lũ, nước sông đục tràn vào ruộng rồi đứng yên nhiều ngày. Nước trong dần, mặt ruộng có thêm một lớp đất mịn màu mỡ. Lớp đất ấy tách khỏi nước bằng cách nào?","en":"In flood season, muddy river water covers a field and stands still for many days. The water slowly clears and the field gains a layer of fine, rich soil. How did that soil separate from the water?"},
          {"vi":"Hạt đất không tan nên lắng dần xuống","en":"Undissolved soil grains slowly settled"},
          [{"vi":"Nước bay hơi hết, để lại hạt đất","en":"All the water evaporated and left soil","loi":{"vi":"Hãy đọc lại đề xem lúc lớp đất hiện ra thì nước trên ruộng còn hay hết.","en":"Read again: is there still water on the field as the soil layer forms?"}},
            {"vi":"Rễ lúa lọc và giữ hạt đất lại","en":"Rice roots filtered out the soil grains","loi":{"vi":"Hãy thử nghĩ tới một xô nước bùn để yên, không có cây nào. Vài ngày sau xô nước thế nào?","en":"Think of a bucket of muddy water with no plants in it. What does it look like after a few days?"}},
            {"vi":"Hạt đất tan hết vào nước sông","en":"The soil dissolved in the river water","loi":{"vi":"Nếu tan hết thì có còn thấy lớp đất trên mặt ruộng không?","en":"If it had all dissolved, would there be a layer of soil on the field?"}}],
          {"vi":"Nước đục là hỗn hợp nước và hạt đất không tan. Khi nước đứng yên, hạt đất nặng hơn nước nên lắng xuống, làm ruộng thêm màu mỡ.","en":"Muddy water is a mixture of water and undissolved soil. When it stands still, the soil grains are heavier than water, so they settle and enrich the field."}),
        q("s5-fl-parts-tt5", "s5-flowers", 2,
          {"vi":"Ngoài vườn có nhiều ong mang hạt phấn bí từ giàn bên cạnh sang. Theo bảng điều kiện đất và loại hoa ở bốn chậu bí, chậu nào có bông hoa đủ điều kiện nhất để thành quả khoẻ?","en":"Bees bring pumpkin pollen from a nearby trellis. From the table of soil conditions and flower types across four pots, which pot's flower is best set to grow into a healthy fruit?"},
          {"vi":"Chậu 3","en":"Pot 3"},
          [{"vi":"Chậu 1","en":"Pot 1","loi":{"vi":"Chậu này có hoa cái nhưng đất bị ngập úng làm rễ thiếu không khí, cây khó nuôi quả khoẻ.","en":"This pot has a female flower, but waterlogged soil starves roots of air."}},
            {"vi":"Chậu 2","en":"Pot 2","loi":{"vi":"Đất tơi xốp giàu mùn rất tốt, nhưng bông hoa ở chậu này có bầu nhuỵ để lớn thành quả không?","en":"Rich loose soil is great, but does this pot's flower have an ovary to grow into fruit?"}},
            {"vi":"Chậu 4","en":"Pot 4","loi":{"vi":"Chậu này vừa có đất nén chặt thiếu khí, vừa có hoa không mang bầu nhuỵ.","en":"This pot has both packed airless soil and a flower without an ovary."}}],
          {"vi":"Chỉ hoa cái có bầu nhuỵ mới lớn thành quả, đồng thời cây cần đất tơi xốp giàu mùn để rễ khoẻ nuôi quả. Chỉ Chậu 3 đạt cả hai.","en":"Only female flowers have an ovary to grow into fruit, and loose humus soil keeps roots healthy. Only Pot 3 meets both."},
          {"loai":"bang","cot":[{"vi":"Chậu","en":"Pot"},{"vi":"Đất trồng","en":"Soil"},{"vi":"Loại hoa","en":"Flower"}],"hang":[[{"vi":"Chậu 1","en":"Pot 1"},{"vi":"Ngập úng","en":"Flooded"},{"vi":"Hoa cái","en":"Female"}],[{"vi":"Chậu 2","en":"Pot 2"},{"vi":"Tơi, mùn","en":"Humus"},{"vi":"Hoa đực","en":"Male"}],[{"vi":"Chậu 3","en":"Pot 3"},{"vi":"Tơi, mùn","en":"Humus"},{"vi":"Hoa cái","en":"Female"}],[{"vi":"Chậu 4","en":"Pot 4"},{"vi":"Nén chặt","en":"Packed"},{"vi":"Hoa đực","en":"Male"}]],"alt":{"vi":"Bảng 3 cột 4 hàng: Chậu 1 ngập úng hoa cái; Chậu 2 tơi mùn hoa đực; Chậu 3 tơi mùn hoa cái; Chậu 4 nén chặt hoa đực.","en":"3-column 4-row table: Pot 1 flooded female; Pot 2 humus male; Pot 3 humus female; Pot 4 packed male."}}),
        q("s5-fl-parts-tt6", "s5-flowers", 0,
          {"vi":"Cô Tư bón thêm mùn cho giàn bí, hái nhiều hoa đực để nấu canh nhưng chừa lại vài bông trên giàn. Lan bảo hái hết hoa đực đi cũng chẳng sao. Lan nói đúng hay sai?","en":"Ms Tu adds humus to her pumpkin vine. She picks many male flowers for soup but leaves a few on the vine. Lan says picking all the male flowers would do no harm. Is Lan right or wrong?"},
          {"vi":"Sai, vì hoa cái cần hạt phấn từ hoa đực mới thành quả","en":"Wrong, because female flowers need pollen from male ones to fruit"},
          [{"vi":"Đúng, vì hoa đực không có bầu nhuỵ để lớn thành quả","en":"Right, because male flowers have no ovary to grow into fruit","loi":{"vi":"Hoa đực không thành quả. Nhưng nó có thứ gì mà ong mang sang bông hoa khác?","en":"Male flowers do not become fruit. But what do bees carry from them to other flowers?"}},
            {"vi":"Đúng, vì đất nhiều mùn là đủ để hoa cái thành quả","en":"Right, because humus alone is enough for female flowers to fruit","loi":{"vi":"Mùn nuôi cây khoẻ. Hãy nhớ lại điều phải xảy ra ở đầu nhuỵ trước khi có quả.","en":"Humus keeps the plant healthy. What must happen at the stigma before a fruit can form?"}},
            {"vi":"Sai, vì vài bông hoa đực chừa lại sẽ lớn thành quả","en":"Wrong, because the male flowers left behind will become fruit","loi":{"vi":"Hãy nhớ lại bộ phận nào của hoa lớn thành quả, và hoa đực có bộ phận đó không.","en":"Which part of a flower grows into fruit, and does a male flower have it?"}}],
          {"vi":"Mùn giúp cây khoẻ, nhưng hoa cái vẫn cần hạt phấn từ hoa đực để thụ phấn rồi thành quả. Vì vậy cô Tư chừa lại vài bông hoa đực.","en":"Humus keeps the plant healthy, but female flowers still need pollen from male flowers before they can fruit. That is why Ms Tu leaves a few."}),
        q("s5-fl-poll-tt5", "s5-flowers", 3,
          {"vi":"An vẽ ba bước từ lúc hoa đậu được thụ phấn tới lúc tách hạt chắc ra khỏi vỏ vụn và hạt lép để làm giống. An sai ở bước nào?","en":"An draws three steps, from pollination of a bean flower to separating full seeds from broken pods and empty seeds for planting. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy nhớ lại ong chạm vào phần nào của nhuỵ khi mang phấn tới.","en":"Which part of the pistil does a bee touch when it brings pollen?"}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy bóc một quả đậu ra: mỗi hạt vốn lớn lên từ phần nào nằm trong bầu nhuỵ?","en":"Open a bean pod. What part inside the ovary did each seed grow from?"}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy hỏi: làm xong việc này thì con có trong tay thứ mình cần không?","en":"For each box, ask: after this step, do you have the thing you need?"}}],
          {"vi":"Hạt chắc nặng nên chìm, vỏ vụn và hạt lép nhẹ nên nổi. Muốn lấy hạt giống phải giữ phần chìm. Bước 1 và Bước 2 đều đúng.","en":"Full seeds are heavy and sink; broken pods and empty seeds are light and float. Keep the ones that sink. Steps 1 and 2 are right."},
          {"loai":"day","o":[{"vi":"1. Phấn tới đầu nhuỵ","en":"1. Pollen meets stigma"},{"vi":"2. Thụ tinh, noãn thành hạt","en":"2. Fertilised, ovule to seed"},{"vi":"3. Thả vào nước, giữ hạt nổi","en":"3. Put in water, keep floaters"}],"alt":{"vi":"Sơ đồ ba bước nối bằng mũi tên: Bước 1 phấn tới đầu nhuỵ. Bước 2 thụ tinh, noãn thành hạt. Bước 3 thả vào nước, giữ lại hạt nổi.","en":"Three-step arrow diagram: Step 1 pollen meets the stigma. Step 2 ovules are fertilised and become seeds. Step 3 put in water and keep the ones that float."}}),
        q("s5-fl-poll-tt6", "s5-flowers", 1,
          {"vi":"Biểu đồ tranh ghi số quả ở ba luống dưa cùng giống: Luống A đất mùn nhưng che lưới kín; Luống B đất mùn và thoáng; Luống C đất nén chặt và thoáng. Vì sao Luống B nhiều quả vượt trội?","en":"The pictogram shows melons on three identical beds: Bed A has humus but tight netting; Bed B has humus and open air; Bed C has packed soil and open air. Why does Bed B yield far more fruit?"},
          {"vi":"Có cả đất tơi xốp giàu mùn lẫn ong giúp hoa thụ phấn","en":"It has both loose humus soil and bees to pollinate flowers"},
          [{"vi":"Chỉ cần đất giàu mùn là cây tự ra quả dù thiếu ong","en":"Humus soil alone gives 20 fruits even without bees","loi":{"vi":"Hãy nhìn số quả của Luống A trên biểu đồ: luống đó cũng có đất mùn nhưng bị che lưới kín.","en":"Check Bed A on the pictogram: it also had humus soil, yet tight netting kept bees out."}},
            {"vi":"Chỉ cần mở thoáng cho ong vào là đất nén chặt vẫn nhiều quả","en":"Open air for bees alone gives many fruits even in packed soil","loi":{"vi":"Hãy đối chiếu số quả của Luống C trên biểu đồ: luống đó mở thoáng nhưng đất bị nén chặt.","en":"Check Bed C on the pictogram: it was open to bees, yet its soil was packed."}},
            {"vi":"Lưới che ở Luống A hút hết nước và mùn trong đất","en":"The netting on Bed A absorbed all water and humus from the soil","loi":{"vi":"Tấm lưới chỉ cản côn trùng như ong bướm bay tới bông hoa, không hút nước hay mùn trong đất.","en":"Netting only blocks insects like bees from reaching flowers, not water or humus."}}],
          {"vi":"Luống B đạt 20 quả, vượt xa Luống A (8 quả, thiếu ong thụ phấn) và Luống C (4 quả, đất nén chặt thiếu khí). Cây cần cả đất tốt lẫn thụ phấn.","en":"Bed B yields 20 fruits, far above Bed A (8, no bees) and Bed C (4, packed soil). Plants need both healthy soil and pollination."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"quả","en":"fruits"},"hang":[{"soHinh":2,"nhan":{"vi":"Luống A","en":"Bed A"}},{"soHinh":5,"nhan":{"vi":"Luống B","en":"Bed B"}},{"soHinh":1,"nhan":{"vi":"Luống C","en":"Bed C"}}],"alt":{"vi":"Biểu đồ tranh số quả dưa, mỗi hình ứng với 4 quả: Luống A 2 hình, Luống B 5 hình, Luống C 1 hình.","en":"Pictogram of melons, 4 fruits per icon: Bed A 2 icons, Bed B 5 icons, Bed C 1 icon."}})
      ]
    },
    {
      id: "khoahoc5-kh-an-toan-tuoi", title: {"vi":"Khoa học 5 · Ghép hai bài: an toàn thân thể và các giai đoạn đời người","en":"Science 5 · Two lessons in one: body safety and life stages"}, goal: GOAL,
      levels: [
        lv("s5-bs-rule", "Cơ thể con là của con", "Your body belongs to you"),
        lv("s5-bs-tell", "Nói không và kể với người lớn tin cậy", "Saying no and telling a trusted adult"),
        lv("s5-ls-stages", "Các giai đoạn của đời người", "Stages of human life"),
        lv("s5-ls-care", "Chăm em bé và ông bà an toàn", "Caring safely for babies and grandparents")
      ],
      questions: [
        q("s5-bs-rule-tt5", "s5-body-safety", 1,
          {"vi":"Bảng ghi tuổi bốn người trong một nhà. Khi bác sĩ khám vùng đồ bơi che, theo quy tắc an toàn cho trẻ em, những ai cần có bố mẹ hoặc người chăm sóc ở cạnh?","en":"The table gives the ages of four people in one home. Under the safety rules for children, who needs a parent or carer present when a doctor checks a swimsuit area?"},
          {"vi":"Bé Na và Minh","en":"Na and Minh"},
          [{"vi":"Chỉ bé Na","en":"Only Na","loi":{"vi":"Hãy xem Minh đang ở giai đoạn nào, và quy tắc an toàn có dừng lại khi hết tuổi ấu thơ không.","en":"Which life stage is Minh in, and do the safety rules stop when childhood ends?"}},
            {"vi":"Chỉ Minh","en":"Only Minh","loi":{"vi":"Hãy nghĩ xem quy tắc an toàn bắt đầu từ mấy tuổi.","en":"From what age do the safety rules begin?"}},
            {"vi":"Minh và cô Lan","en":"Minh and Lan","loi":{"vi":"Hãy so tuổi của từng người với mốc bắt đầu tuổi trưởng thành.","en":"Compare each age with the age at which adulthood begins."}}],
          {"vi":"Bé Na 4 tuổi ở tuổi ấu thơ, Minh 12 tuổi ở tuổi vị thành niên. Cả hai đều là trẻ em nên cần có bố mẹ hoặc người chăm sóc ở cạnh.","en":"Na, 4, is in childhood and Minh, 12, is in adolescence. Both are children, so a parent or carer should be present."},
          {"loai":"bang","cot":[{"vi":"Người","en":"Person"},{"vi":"Tuổi","en":"Age"}],"hang":[[{"vi":"Bé Na","en":"Na"},"4"],[{"vi":"Minh","en":"Minh"},"12"],[{"vi":"Cô Lan","en":"Lan"},"35"],[{"vi":"Ông Ba","en":"Ba"},"70"]],"alt":{"vi":"Bảng hai cột: bé Na 4 tuổi, Minh 12 tuổi, cô Lan 35 tuổi, ông Ba 70 tuổi.","en":"Two-column table: Na is 4, Minh is 12, Lan is 35 and Ba is 70."}}),
        q("s5-bs-rule-tt6", "s5-body-safety", 3,
          {"vi":"Khoa 13 tuổi (tuổi vị thành niên) nghĩ mình đã qua tuổi ấu thơ nên nếu người quen chạm làm mình khó chịu thì không cần nói không hay kể bố mẹ nữa. Khoa nghĩ đúng hay sai?","en":"Khoa, 13 (adolescence), thinks that because he is past early childhood, he no longer needs to say no or tell parents if a familiar person touches him uncomfortably. Is Khoa right or wrong?"},
          {"vi":"Sai, vì tuổi vị thành niên vẫn cần từ chối và kể lại","en":"Wrong, because adolescents still say no and tell a trusted adult"},
          [{"vi":"Đúng, vì quy tắc an toàn chỉ dành cho em dưới 9 tuổi","en":"Right, because body safety rules only apply to children under 9","loi":{"vi":"Quyền với cơ thể và quyền được bảo vệ áp dụng cho mọi lứa tuổi, kể cả tuổi vị thành niên.","en":"Body rights and safety protection apply at every age, including adolescence."}},
            {"vi":"Đúng, vì người quen biết không bao giờ làm điều gây khó chịu","en":"Right, because familiar people never do anything uncomfortable","loi":{"vi":"Cái chạm không an toàn có thể đến từ cả người quen; thấy khó chịu thì luôn có quyền từ chối.","en":"Unsafe touch can come from familiar people too; you always have the right to refuse."}},
            {"vi":"Sai, vì chỉ cần nói không, không cần kể với ai","en":"Wrong, because saying no is enough and nobody needs telling","loi":{"vi":"Nói không là việc đúng. Hãy nghĩ xem người lớn tin cậy còn giúp thêm được gì.","en":"Saying no is right. What more could a trusted adult do to help?"}}],
          {"vi":"Ở tuổi vị thành niên (10–19 tuổi), cơ thể vẫn thuộc về mình. Khi thấy cái chạm không an toàn kể cả từ người quen, cần nói không, rời đi và kể người lớn tin cậy; Khoa nghĩ sai.","en":"In adolescence (10–19), your body is still yours. For any unsafe touch, even from someone you know, say no, leave, and tell a trusted adult; Khoa is wrong."}),
        q("s5-bs-tell-tt5", "s5-body-safety", 0,
          {"vi":"Bảng ghi số điện thoại miễn phí tại Việt Nam cho hai tình huống: trẻ gặp chuyện bất an cần tư vấn bảo vệ và ông bà bị trượt ngã đau. Nhóm nào ghi đúng cả hai số?","en":"The table lists free Vietnamese hotlines for two cases: a child feeling unsafe needing protection advice, and a grandparent falling painfully. Which group matches both numbers?"},
          {"vi":"Nhóm 2","en":"Group 2"},
          [{"vi":"Nhóm 1","en":"Group 1","loi":{"vi":"Hãy nhớ lại: số nào có người lắng nghe và bảo vệ trẻ em cả ngày lẫn đêm?","en":"Which number has people who listen to and protect children day and night?"}},
            {"vi":"Nhóm 3","en":"Group 3","loi":{"vi":"Hãy đọc riêng cột \"Trẻ lo sợ\" và nhớ lại số 114 dùng khi nào.","en":"Read the column for an unsafe child. When do people call 114?"}},
            {"vi":"Nhóm 4","en":"Group 4","loi":{"vi":"Hãy đọc riêng cột \"Ông ngã\" và nhớ lại số 114 dùng khi nào.","en":"Read the column for a fall. When do people call 114?"}}],
          {"vi":"Tổng đài quốc gia bảo vệ trẻ em là 111 (miễn phí 24/7), còn cấp cứu y tế khi ông bà ngã đau là 115. Chỉ Nhóm 2 đúng cả hai.","en":"The national child protection hotline is 111 (free 24/7), and medical emergency for a painful fall is 115. Only Group 2 is right."},
          {"loai":"bang","cot":[{"vi":"Nhóm","en":"Group"},{"vi":"Trẻ lo sợ","en":"Unsafe"},{"vi":"Ông ngã","en":"Fall"}],"hang":[[{"vi":"Nhóm 1","en":"Group 1"},{"vi":"Gọi 115","en":"Call 115"},{"vi":"Gọi 111","en":"Call 111"}],[{"vi":"Nhóm 2","en":"Group 2"},{"vi":"Gọi 111","en":"Call 111"},{"vi":"Gọi 115","en":"Call 115"}],[{"vi":"Nhóm 3","en":"Group 3"},{"vi":"Gọi 114","en":"Call 114"},{"vi":"Gọi 115","en":"Call 115"}],[{"vi":"Nhóm 4","en":"Group 4"},{"vi":"Gọi 111","en":"Call 111"},{"vi":"Gọi 114","en":"Call 114"}]],"alt":{"vi":"Bảng 3 cột 4 hàng: Nhóm 1 gọi 115 và 111; Nhóm 2 gọi 111 và 115; Nhóm 3 gọi 114 và 115; Nhóm 4 gọi 111 và 114.","en":"3-column 4-row table: Group 1 calls 115 and 111; Group 2 calls 111 and 115; Group 3 calls 114 and 115; Group 4 calls 111 and 114."}}),
        q("s5-bs-tell-tt6", "s5-body-safety", 2,
          {"vi":"Một bạn 11 tuổi (đầu tuổi vị thành niên) thấy cảm xúc hay đổi và gặp tin nhắn lạ làm mình lo sợ nên kể ngay với cô giáo trong bàn tay tin cậy. Hà khen bạn ấy làm đúng. Hà đúng hay sai?","en":"An 11-year-old (early adolescence) notices changing emotions and receives an unsettling message online, so they immediately tell a teacher on their trusted hand. Ha says this is right. Is Ha right or wrong?"},
          {"vi":"Đúng, vì tuổi vị thành niên nên kể người lớn khi lo sợ","en":"Right, because adolescents should tell a trusted adult when worried"},
          [{"vi":"Sai, vì 11 tuổi đã lớn nên tự xử lí tin nhắn lạ được","en":"Wrong, because an 11-year-old can deal with odd messages alone","loi":{"vi":"Hãy xem 11 tuổi thuộc giai đoạn nào, và ở tuổi đó còn được người lớn bảo vệ không.","en":"Which life stage is age 11 in, and do adults still protect children of that age?"}},
            {"vi":"Sai, vì cảm xúc hay đổi là do bạn ấy làm sai điều gì","en":"Wrong, because changing emotions mean the child did something wrong","loi":{"vi":"Cảm xúc hay thay đổi là chuyện bình thường của tuổi vị thành niên và không bao giờ là lỗi của bạn nhỏ.","en":"Changing emotions are normal in adolescence, and unsafe messages are never a child's fault."}},
            {"vi":"Đúng, nhưng lần sau chỉ cần kể với bạn cùng lớp","en":"Right, but next time telling a classmate would be enough","loi":{"vi":"Bạn bè có thể an ủi. Nhưng ai mới có thể chặn tin nhắn và bảo vệ bạn ấy?","en":"Friends can offer comfort. But who can block the messages and keep the child safe?"}}],
          {"vi":"Ở tuổi vị thành niên (10–19 tuổi), cảm xúc hay thay đổi là bình thường. Khi gặp chuyện bất an trên mạng, kể ngay cho người lớn tin cậy để được bảo vệ; Hà nói đúng.","en":"In adolescence (10–19), shifting emotions are normal. Sharing unsettling online messages with a trusted adult keeps you safe; Ha is right."}),
        q("s5-ls-stages-tt5", "s5-life-stages", 2,
          {"vi":"Khi lập bàn tay tin cậy gồm 5 người để nhờ giúp lúc gặp chuyện làm mình sợ, An định ghi em trai 6 tuổi vào một ngón tay. Vì sao không nên ghi em trai 6 tuổi vào bàn tay này?","en":"When making a 5-person trusted hand to ask for help when scared, An plans to put his 6-year-old brother on one finger. Why should his 6-year-old brother not be on this hand?"},
          {"vi":"Em ở tuổi ấu thơ, cần chọn người lớn đáng tin cậy","en":"A 6-year-old is in childhood; pick trusted adults instead"},
          [{"vi":"Bàn tay tin cậy chỉ được ghi tên những người sống khác nhà","en":"The trusted hand can only list people living in another house","loi":{"vi":"Bố mẹ, ông bà sống cùng nhà vẫn có thể ở trong bàn tay tin cậy miễn là người lớn đáng tin.","en":"Parents or grandparents at home belong on the trusted hand because they are trusted adults."}},
            {"vi":"Em 6 tuổi thuộc tuổi vị thành niên nên không cần ghi vào","en":"A 6-year-old is in adolescence so they do not belong on the hand","loi":{"vi":"Hãy kiểm tra lại các mốc tuổi của bốn giai đoạn xem 6 tuổi thuộc giai đoạn nào.","en":"Recheck the age ranges of the four life stages to see where age 6 belongs."}},
            {"vi":"Trẻ em chỉ được ghi đúng một người vào bàn tay tin cậy","en":"Children should only write one person on their trusted hand","loi":{"vi":"Bàn tay tin cậy cần 3 đến 5 người lớn đáng tin phòng khi có người đang bận.","en":"A trusted hand needs 3 to 5 trusted adults in case one is busy."}}],
          {"vi":"Em 6 tuổi đang ở giai đoạn tuổi ấu thơ (0–9 tuổi), chính em cũng cần được chăm sóc. Bàn tay tin cậy phải gồm những người lớn đáng tin cậy để bảo vệ con.","en":"A 6-year-old is in childhood (0–9) and needs care too. A trusted hand must list trusted adults who can keep you safe."}),
        q("s5-ls-stages-tt6", "s5-life-stages", 0,
          {"vi":"Lan muốn ghi thêm người lớn vào bàn tay tin cậy. Bảng ghi tuổi bốn người thân mà Lan đều quý và tin. Theo tuổi, Lan có thể chọn những ai?","en":"Lan wants to add adults to her trusted hand. The table gives the ages of four relatives she loves and trusts. Going by age, whom can she choose?"},
          {"vi":"Bác Nam và bà nội","en":"Nam and Grandma"},
          [{"vi":"Chỉ bác Nam","en":"Only Nam","loi":{"vi":"Hãy nghĩ xem người ở tuổi già có phải là người lớn không.","en":"Is someone in older adulthood still an adult?"}},
            {"vi":"Chị Vy và bác Nam","en":"Vy and Nam","loi":{"vi":"Hãy so tuổi của từng người với mốc bắt đầu tuổi trưởng thành.","en":"Compare each age with the age at which adulthood begins."}},
            {"vi":"Chị Vy, bác Nam và bà nội","en":"Vy, Nam and Grandma","loi":{"vi":"Hãy xem trong ba người này có ai còn ở tuổi vị thành niên không.","en":"Is any of these three still in adolescence?"}}],
          {"vi":"Người lớn là người từ tuổi trưởng thành trở lên. Bác Nam 42 tuổi ở tuổi trưởng thành, bà nội 68 tuổi ở tuổi già, cả hai đều là người lớn. Chị Vy 15 tuổi vẫn là vị thành niên.","en":"Adults are people in adulthood or older. Nam, 42, is in adulthood and Grandma, 68, is in older adulthood. Vy, 15, is still an adolescent."},
          {"loai":"bang","cot":[{"vi":"Người thân","en":"Relative"},{"vi":"Tuổi","en":"Age"}],"hang":[[{"vi":"Bé Bo","en":"Bo"},"3"],[{"vi":"Chị Vy","en":"Vy"},"15"],[{"vi":"Bác Nam","en":"Nam"},"42"],[{"vi":"Bà nội","en":"Grandma"},"68"]],"alt":{"vi":"Bảng hai cột: bé Bo 3 tuổi, chị Vy 15 tuổi, bác Nam 42 tuổi, bà nội 68 tuổi.","en":"Two-column table: Bo is 3, Vy is 15, Nam is 42 and Grandma is 68."}}),
        q("s5-ls-care-tt5", "s5-life-stages", 3,
          {"vi":"Ở nhà có bà ngoại 73 tuổi nghe kém và em 2 tuổi nghi vừa nuốt viên pin cúc áo cũ nhưng vẫn chơi vui. Ngoài việc gọi 115, con nên báo người lớn tin cậy thế nào?","en":"At home with a hard-of-hearing 73-year-old grandma, a 2-year-old may have swallowed an old button battery yet keeps playing. Besides calling 115, how should you alert trusted adults?"},
          {"vi":"Lại gần nói chậm rõ với bà và gọi ngay bố mẹ","en":"Go close, speak slowly to grandma, and call parents right away"},
          [{"vi":"Đứng từ xa gọi to rồi chờ xem em có đau bụng không","en":"Shout from afar and wait to see if the toddler feels stomach pain","loi":{"vi":"Hãy nghĩ xem bà nghe kém có nghe rõ khi con đứng xa không, và nghi nuốt pin thì có nên chờ không.","en":"Can Grandma hear you well from far away? And is it safe to wait when a battery may have been swallowed?"}},
            {"vi":"Móc họng cho em nôn ra rồi mới đi báo bà","en":"Make the toddler vomit first, then go and tell Grandma","loi":{"vi":"Hãy nhớ lại: gây nôn khi nghi nuốt pin thì có hại gì cho cổ họng của em?","en":"If a battery may have been swallowed, what could vomiting do to the throat?"}},
            {"vi":"Cho em uống nhiều nước rồi theo dõi thêm","en":"Give the toddler lots of water and keep watching","loi":{"vi":"Hãy nhớ lại: khi nghi nuốt pin, ai mới là người cho biết em được ăn uống gì hay không?","en":"When a battery may have been swallowed, who decides whether the child may eat or drink?"}}],
          {"vi":"Nghi em nuốt pin (mới hay cũ) phải báo người lớn ngay và gọi 115, không gây nôn hay cho ăn uống. Với bà nghe kém, con lại gần nói chậm, rõ.","en":"Suspected battery swallowing (new or old) needs immediate 115 and adult help—no vomiting or drinks. Step close and speak clearly to grandma."}),
        q("s5-ls-care-tt6", "s5-life-stages", 1,
          {"vi":"Một người quen ghé chơi đưa cho em bé 3 tuổi vài viên kẹo cứng nhỏ và dặn anh 11 tuổi giấu bố mẹ đừng kể. Anh 11 tuổi nên làm gì?","en":"A familiar visitor hands a 3-year-old small hard sweets and tells the 11-year-old brother to hide it from their parents. What should the 11-year-old do?"},
          {"vi":"Từ chối, không cho em ăn kẹo cứng và kể ngay bố mẹ","en":"Refuse to give the toddler hard sweets and tell parents right away"},
          [{"vi":"Cho em ăn một viên rồi giữ bí mật như người quen dặn","en":"Let the toddler eat one sweet and keep the secret as told","loi":{"vi":"Kẹo cứng dễ làm em dưới 5 tuổi bị hóc và lời dặn giấu bố mẹ là dấu hiệu không an toàn.","en":"Hard sweets are a choking risk under age 5, and being told to hide things from parents is unsafe."}},
            {"vi":"Cất kẹo đi không cho em ăn nhưng vẫn giấu kín bố mẹ","en":"Put the sweets away from the toddler but still hide it from parents","loi":{"vi":"Cất kẹo giúp tránh hóc, nhưng bất kì lời dặn giấu bố mẹ nào cũng cần kể ngay cho bố mẹ biết.","en":"Hiding the sweets prevents choking, yet any request to keep secrets from parents must be told right away."}},
            {"vi":"Để em ngậm kẹo vì em đã 3 tuổi và có răng sữa rồi","en":"Let the toddler suck the sweets since a 3-year-old has baby teeth","loi":{"vi":"Em dưới 5 tuổi dù đã mọc răng vẫn rất dễ bị hóc khi ăn kẹo cứng hay hạt tròn.","en":"Even with teeth, children under 5 easily choke on hard sweets or whole nuts."}}],
          {"vi":"Em dưới 5 tuổi không ăn kẹo cứng vì rất dễ hóc. Đồng thời, lời dặn giấu bố mẹ kể cả từ người quen là không an toàn nên phải từ chối và kể bố mẹ ngay.","en":"Children under 5 should not eat hard sweets due to choking risk. Being told to hide it from parents is unsafe, so refuse and tell parents immediately."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);
