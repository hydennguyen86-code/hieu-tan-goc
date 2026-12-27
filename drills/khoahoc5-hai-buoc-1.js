/* Bộ luyện Khoa học 5 hai bước, phần 1: 12 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc5-hai-buoc.test.js.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.khoahoc5HaiBuoc1Drills = [
    {
      id: "khoahoc5-hb-dat-hon-hop", title: {"vi":"Khoa học 5 · Hai bước: đất và hỗn hợp","en":"Science 5 · Two steps: soil and mixtures"}, goal: GOAL,
      levels: [
        lv("s5-sl-comp", "Trong đất có gì", "What soil is made of"),
        lv("s5-sl-role", "Đất giúp cây thế nào", "How soil helps plants"),
        lv("s5-sl-apply", "Giữ đất và làm đất tốt lên", "Protecting and improving soil"),
        lv("s5-mx-kind", "Hỗn hợp và dung dịch", "Mixtures and solutions"),
        lv("s5-mx-sep", "Chọn cách tách các chất", "Choosing a way to separate"),
        lv("s5-mx-apply", "Tách chất trong đời sống", "Separating in daily life")
      ],
      questions: [
        q("s5-sl-comp-tt3", "s5-soil", 1,
          {"vi":"An lắc đất với nước rồi để yên một đêm. Dưới đáy lọ có lớp sỏi, lớp cát, lớp sét. Nước phía trên trong, không có gì nổi. Đất này rất ít thành phần nào?","en":"An shakes soil with water and leaves it overnight. The jar shows gravel, sand and clay layers. The water above is clear and nothing floats. What does this soil have very little of?"},
          {"vi":"Mùn","en":"Humus"},
          [{"vi":"Cát","en":"Sand","loi":{"vi":"Thử vẽ lại lọ đất, ghi tên từng lớp An nhìn thấy, rồi xem còn thiếu tên nào.","en":"Draw the jar, label each layer An saw, and see which name is missing."}},
            {"vi":"Sét","en":"Clay","loi":{"vi":"Hạt sét rất mịn nên lắng chậm nhất. Thử đọc lại xem sau một đêm An thấy những lớp nào.","en":"Clay grains are very fine and settle last. Read again which layers An saw after a night."}},
            {"vi":"Chất khoáng","en":"Minerals","loi":{"vi":"Sỏi, cát và sét thuộc loại nào? Thử xếp từng thứ An thấy vào nhóm rồi chọn lại.","en":"What group do gravel, sand and clay belong to? Sort each thing An saw, then choose again."}}],
          {"vi":"Mùn nhẹ nên nổi lên khi lắc đất với nước. Không có gì nổi nghĩa là đất có rất ít mùn.","en":"Humus is light, so it floats when soil is shaken with water. Nothing floating means there is very little humus."}),
        q("s5-sl-comp-tt4", "s5-soil", 3,
          {"vi":"Sau khi lắc một mẫu đất với nước rồi để yên, Bình chỉ ghi lại là có nhiều vụn lá đen nổi trên mặt. Để biết đất này nhiều cát hay nhiều sét, Bình còn thiếu thông tin nào?","en":"After shaking a soil sample in water and letting it settle, Binh only notes dark leaf bits floating on top. What information is still missing to tell if it has more sand or clay?"},
          {"vi":"Độ mịn và độ dày của các lớp hạt lắng ở phía dưới","en":"The grain size and thickness of the settled bottom layers"},
          [{"vi":"Màu sắc đậm hay nhạt của các vụn lá nổi trên mặt nước","en":"How dark or light the floating leaf bits on top look","loi":{"vi":"Vụn lá nổi trên mặt chỉ cho biết về chất mùn. Hãy nhớ lại cát và sét thường nằm ở vị trí nào trong lọ nước sau khi để lắng.","en":"Floating leaf bits only tell you about humus. Recall where sand and clay settle inside the jar of water."}},
            {"vi":"Lượng bọt khí nổi lên ngay lúc mới rót nước vào lọ đất","en":"The amount of air bubbles rising right when water is poured","loi":{"vi":"Bọt khí nổi lên cho biết trong đất có không khí. Để phân biệt cát và sét, hãy nghĩ xem hai loại hạt này khác nhau ở điểm nào.","en":"Rising bubbles show there is air in the soil. To tell sand and clay apart, think about how those two mineral particles differ."}},
            {"vi":"Lọ đất nặng bao nhiêu trước khi rót nước vào","en":"How heavy the jar of soil was before adding water","loi":{"vi":"Lọ nặng có thể chỉ vì nhiều đất hơn. Thử nghĩ hạt cát và hạt sét khác nhau ở điểm nào.","en":"A heavy jar may just hold more soil. How do sand grains and clay grains differ?"}}],
          {"vi":"Vụn lá nổi chỉ cho thấy đất có mùn. Muốn biết đất nhiều cát hay nhiều sét cần quan sát độ mịn và độ dày của lớp hạt lắng bên dưới.","en":"Floating leaf bits only indicate humus. To know whether soil has more sand or clay, you must inspect the grain size and thickness of the settled lower layers."}),
        q("s5-sl-role-tt3", "s5-soil", 0,
          {"vi":"Bảng ghi lượng đất bị trôi sau cùng một lần tưới mưa nhân tạo lên ba khay. Hà kết luận rễ cỏ chỉ hút nước chứ không giúp giữ đất. Nhận xét nào đúng?","en":"The table shows soil washed away after the same simulated rain on three trays. Ha concludes grass roots only absorb water and do not hold soil. Which comment is right?"},
          {"vi":"Hà sai vì khay có cỏ càng dày thì lượng đất trôi càng ít","en":"Ha is wrong because denser grass led to much less soil loss"},
          [{"vi":"Hà đúng vì khay có cỏ dày vẫn bị nước cuốn trôi mất đất","en":"Ha is right because the dense grass tray still lost some soil","loi":{"vi":"Một chút đất trôi không có nghĩa rễ cỏ vô ích. Hãy so sánh cả ba hàng trong bảng để thấy rõ xu hướng thay đổi.","en":"A small amount of runoff does not mean roots do nothing. Compare all three cases in the table to see the overall trend."}},
            {"vi":"Hà đúng vì khay cỏ thưa trôi nhiều đất hơn khay cỏ dày","en":"Ha is right because sparse grass lost more soil than dense grass","loi":{"vi":"Số liệu này đúng. Thử nghĩ: nếu cỏ không giữ đất thì ba khay phải trôi thế nào?","en":"Those figures are true. If grass did not hold soil, how would the three trays compare?"}},
            {"vi":"Chưa kết luận được vì ba khay được tưới khác nhau","en":"No conclusion yet, because the trays were watered differently","loi":{"vi":"Thử đọc lại câu đầu của đề xem ba khay được tưới thế nào.","en":"Read the first sentence again: how were the three trays watered?"}}],
          {"vi":"Cùng lượng nước tưới nhưng đất trống trôi 45 g, cỏ thưa trôi 18 g, cỏ dày chỉ trôi 5 g. Rễ cây bám chặt giúp giữ đất và hạn chế xói mòn.","en":"Under the same rain, bare soil lost 45 g, sparse grass 18 g, and dense grass only 5 g. Plant roots anchor soil and reduce erosion."},
          {"loai":"bang","cot":[{"vi":"Khay","en":"Tray"},{"vi":"Mặt đất","en":"Cover"},{"vi":"Đất trôi","en":"Runoff"}],"hang":[[{"vi":"Khay A","en":"Tray A"},{"vi":"Đất trống","en":"Bare soil"},{"vi":"45 g","en":"45 g"}],[{"vi":"Khay B","en":"Tray B"},{"vi":"Cỏ thưa","en":"Sparse"},{"vi":"18 g","en":"18 g"}],[{"vi":"Khay C","en":"Tray C"},{"vi":"Cỏ dày","en":"Dense"},{"vi":"5 g","en":"5 g"}]],"alt":{"vi":"Bảng ba khay đất: Khay A đất trống trôi 45 g, Khay B cỏ thưa trôi 18 g, Khay C cỏ dày trôi 5 g.","en":"Table of three soil trays: Tray A bare soil 45 g runoff, Tray B sparse grass 18 g, Tray C dense grass 5 g."}}),
        q("s5-sl-role-tt4", "s5-soil", 2,
          {"vi":"Lâm muốn thử xem cỏ có giúp chống xói mòn tốt hơn đất trống không. Bạn lấy hai khay đất giống nhau, tưới cùng lượng nước nhưng kê khay đất trống dốc cao hơn hẳn khay có cỏ. Lâm cần sửa điều gì?","en":"Lam tests whether grass prevents erosion better than bare soil. He uses two matching trays and equal water, but tilts the bare-soil tray much steeper. What must Lam fix?"},
          {"vi":"Kê hai khay nghiêng cùng một độ dốc như nhau trước khi tưới","en":"Tilt both trays at the exact same slope before watering"},
          [{"vi":"Tưới cho khay có cỏ lượng nước nhiều gấp đôi khay đất trống","en":"Pour twice as much water onto the grass tray as the bare tray","loi":{"vi":"Cách này làm hai khay khác nhau thêm một điều nữa. Thử kể ra mọi thứ đang khác nhau giữa hai khay.","en":"This makes the trays differ in one more way. List everything that differs between the two trays."}},
            {"vi":"Trộn thêm nhiều cát mịn vào khay đất trống cho dễ thấm nước","en":"Mix extra fine sand into the bare-soil tray so water drains faster","loi":{"vi":"Đổi loại đất thì không biết đất trôi do cỏ hay do cát. Thử kể ra mọi thứ đang khác nhau giữa hai khay.","en":"With different soil, is it the grass or the sand that matters? List everything that differs between the two trays."}},
            {"vi":"Đặt khay có cỏ trong lớp học còn khay đất trống ở ngoài sân","en":"Place the grass tray indoors and keep the bare tray outside","loi":{"vi":"Hai chỗ khác nhau thì nắng gió cũng khác. Thử kể ra mọi thứ đang khác nhau giữa hai khay.","en":"Two places have different sun and wind. List everything that differs between the two trays."}}],
          {"vi":"Muốn so sánh tác dụng giữ đất của cỏ và đất trống, mọi điều kiện khác phải giữ giống nhau, nên hai khay phải kê cùng độ dốc.","en":"To compare how grass and bare soil prevent erosion fairly, all other conditions must match, so both trays must share the same slope."}),
        q("s5-sl-apply-tt3", "s5-soil", 2,
          {"vi":"Luống rau của Nam có đất sẫm màu, nhiều mùn, nhưng bị giẫm chặt. Sau mưa, nước đọng lâu và lá rau rũ xuống. Nam nên làm gì trước?","en":"Nam’s vegetable bed has dark soil rich in humus, but it has been trodden hard. After rain, water sits for a long time and the leaves droop. What should Nam do first?"},
          {"vi":"Xới tơi đất để nước thoát và rễ có không khí","en":"Loosen the soil so water drains and roots get air"},
          [{"vi":"Trộn thêm lá ủ mục vì đất đang thiếu mùn","en":"Mix in more compost because the soil lacks humus","loi":{"vi":"Lá ủ mục tạo thêm mùn. Thử đọc lại đề xem đất của Nam đang có gì, thiếu gì.","en":"Compost adds humus. Read again: what does Nam’s soil have, and what does it lack?"}},
            {"vi":"Tưới thêm nước vì lá rũ là do cây khát","en":"Water it more because drooping leaves mean thirst","loi":{"vi":"Lá rũ có nhiều nguyên nhân. Thử nghĩ khi nước đọng đầy các khe đất thì rễ thiếu gì.","en":"Leaves droop for several reasons. When water fills the gaps in soil, what do roots lack?"}},
            {"vi":"Nén đất chặt thêm để rễ bám chắc hơn","en":"Press the soil harder so the roots grip better","loi":{"vi":"Đất càng chặt thì khe giữa các hạt càng nhỏ. Thử nghĩ nước và không khí đi vào đâu.","en":"The harder the soil, the smaller the gaps. Where would water and air go?"}}],
          {"vi":"Đất đã nhiều mùn. Đất bị giẫm chặt nên nước không thoát, rễ thiếu không khí. Xới tơi giúp nước thoát và rễ có không khí.","en":"The soil already has plenty of humus. Trodden soil does not drain, so roots lack air. Loosening it lets water out and air in."}),
        q("s5-sl-apply-tt4", "s5-soil", 0,
          {"vi":"Một người trồng rau trên sườn đồi dốc nói rằng chỉ cần cày đất thật tơi rồi để đất trống qua mùa mưa thì đất sẽ màu mỡ hơn. Nhận xét nào đúng?","en":"A hillside farmer says ploughing soil loose and leaving it bare through the rainy season will make it more fertile. Which evaluation is correct?"},
          {"vi":"Không nên vì đất dốc để trống dễ bị mưa cuốn trôi lớp mùn","en":"Not advisable because bare sloped soil loses humus to rain runoff"},
          [{"vi":"Nên làm vì nước mưa chảy mạnh sẽ mang thêm nhiều mùn tới","en":"Advisable because fast rainwater brings extra humus onto the slope","loi":{"vi":"Nước mưa chảy xiết trên sườn dốc thường cuốn đi hay giữ lại lớp đất mặt? Hãy nhớ lại vai trò của cây che phủ trên đất đồi.","en":"Does fast runoff on a slope deposit topsoil or wash it away? Recall the role of plant cover on hillsides."}},
            {"vi":"Nên làm vì đất cày tơi trên sườn dốc không bao giờ bị trôi","en":"Advisable because loose ploughed soil on a slope never washes away","loi":{"vi":"Đất tơi không có rễ cây giữ khi gặp mưa lớn trên dốc sẽ ra sao? Hãy liên hệ với các biện pháp bảo vệ đất đồi đã học.","en":"What happens to loose soil with no roots during heavy rain on a slope? Think of hillside soil protection practices."}},
            {"vi":"Không nên vì đất trồng rau phải nén thật chặt mới có nhiều khí","en":"Not advisable because vegetable soil must be packed tight for air","loi":{"vi":"Đất nén chặt lại làm rễ cây thiếu không khí. Hãy tìm đúng rủi ro với đất dốc khi để trống qua mùa mưa.","en":"That reason is off: compacted soil actually starves roots of air. Look for the real risk of leaving sloped soil bare in heavy rain."}}],
          {"vi":"Đất đồi dốc nếu cày tơi mà để trống qua mùa mưa sẽ bị nước cuốn trôi lớp đất mặt giàu mùn; cần trồng cây che phủ hoặc làm ruộng bậc thang.","en":"Loose bare soil on a slope loses nutrient-rich humus to heavy rain; planting cover crops or terracing protects hillside soil."}),
        q("s5-mx-kind-tt3", "s5-mixtures", 3,
          {"vi":"Mai cân nước, thêm đường rồi khuấy tan hết, nước vẫn trong vắt. Bảng ghi khối lượng, không tính cốc. Hà nói: “Đường tan hết nên trong cốc không còn đường.” Nhận xét nào đúng?","en":"Mai weighs some water, adds sugar and stirs until it all dissolves. The water stays clear. The table gives the masses without the glass. Ha says, “The sugar dissolved, so none is left.” Which comment is right?"},
          {"vi":"Hà sai, trong cốc vẫn còn 20 g đường","en":"Ha is wrong; 20 g of sugar is still there"},
          [{"vi":"Hà đúng, vì không còn thấy hạt đường nào","en":"Ha is right, because no sugar grains can be seen","loi":{"vi":"Không thấy chưa chắc là không còn. Thử nghĩ vì sao cốc nước lại nặng thêm.","en":"Not seen does not mean gone. Why did the water get heavier?"}},
            {"vi":"Hà đúng, phần nặng thêm là do nước nở ra","en":"Ha is right; the extra weight is the water swelling","loi":{"vi":"Mai không rót thêm nước. Thử kể xem Mai đã cho những gì vào cốc.","en":"Mai added no more water. List everything Mai put in the glass."}},
            {"vi":"Hà sai, trong cốc vẫn còn 260 g đường","en":"Ha is wrong; 260 g of sugar is still there","loi":{"vi":"Số này là của cả phần nước đường. Thử vẽ một thanh dài rồi chia thành phần nước và phần đường.","en":"That is all the sugar water. Draw a bar and split it into water and sugar."}}],
          {"vi":"Đường tan đều vào nước nên không nhìn thấy, nhưng vẫn ở trong dung dịch: 260 − 240 = 20 g.","en":"The sugar has spread evenly through the water, so it cannot be seen, but it is still in the solution: 260 − 240 = 20 g."},
          {"loai":"bang","cot":[{"vi":"Thứ đem cân","en":"Weighed"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Nước lúc đầu","en":"Water first"},{"vi":"240 g","en":"240 g"}],[{"vi":"Nước đường","en":"Sugar water"},{"vi":"260 g","en":"260 g"}]],"alt":{"vi":"Bảng khối lượng: nước lúc đầu 240 g, nước đường 260 g.","en":"Table of masses: water at first 240 g, sugar water 260 g."}}),
        q("s5-mx-kind-tt4", "s5-mixtures", 1,
          {"vi":"Khuấy tan hết một thìa muối vào cốc nước lọc rồi thả thêm vài hạt gạo vào cốc đó. Mai nói cả cốc lúc này vẫn là dung dịch vì nước vẫn trong. Nhận xét nào đúng?","en":"After dissolving a spoon of salt in water, a few rice grains are dropped in. Mai says the whole glass is still a solution because the water stays clear. Which view is right?"},
          {"vi":"Mai sai vì hạt gạo không tan, không trộn đều vào nước","en":"Mai is wrong because the rice does not dissolve or spread evenly"},
          [{"vi":"Mai đúng vì muối đã tan hoàn toàn làm phần nước vẫn trong","en":"Mai is right because the dissolved salt keeps the water clear","loi":{"vi":"Phần nước muối là dung dịch, nhưng hãy xét toàn bộ những gì đang có trong cốc sau khi thả thêm hạt gạo.","en":"The saltwater itself is a solution, but consider everything inside the glass once the rice grains are added."}},
            {"vi":"Mai đúng vì hạt gạo chìm xuống đáy không làm nước bị đục","en":"Mai is right because rice sinking to the bottom leaves water clear","loi":{"vi":"Trong một dung dịch, các chất phải hoà tan đều vào nhau. Nếu có thành phần chìm riêng dưới đáy thì cả cốc có còn đồng nhất không?","en":"In a solution, components must dissolve uniformly. If one ingredient sits separately at the bottom, is the whole glass still uniform?"}},
            {"vi":"Mai sai vì cốc nước muối ban đầu cũng không phải dung dịch","en":"Mai is wrong because the first saltwater was not a solution either","loi":{"vi":"Lúc đầu muối đã tan hết và trải đều. Thử so cốc nước trước và sau khi thả gạo.","en":"At first the salt had dissolved evenly. Compare the glass before and after the rice."}}],
          {"vi":"Nước muối ban đầu là dung dịch, nhưng khi thả thêm hạt gạo không tan, cả cốc gồm chất lỏng và hạt rắn tách biệt nên là hỗn hợp, không phải dung dịch.","en":"The saltwater alone was a solution, but adding insoluble rice grains leaves visible solid pieces, making the whole glass a mixture rather than a solution."}),
        q("s5-mx-sep-tt3", "s5-mixtures", 1,
          {"vi":"Có một túi bột trộn từ hai chất. Khánh thử lần lượt như sơ đồ và ghi lại kết quả. Túi bột đó có thể gồm hai chất nào?","en":"A bag holds a mix of two solids. Khanh runs the tests in the diagram and notes each result. Which two solids could be in the bag?"},
          {"vi":"Cát và muối","en":"Sand and salt"},
          [{"vi":"Mạt sắt và muối","en":"Iron filings and salt","loi":{"vi":"Thử tưởng tượng làm lại cả ba việc với hai chất này, việc nào cho kết quả khác?","en":"Imagine doing all three tests with these two. Which result would be different?"}},
            {"vi":"Cát và sỏi","en":"Sand and gravel","loi":{"vi":"Thử tưởng tượng thả hai chất này vào nước rồi khuấy. Có chất nào tan không?","en":"Imagine stirring these two into water. Does either one dissolve?"}},
            {"vi":"Đường và muối","en":"Sugar and salt","loi":{"vi":"Thử tưởng tượng khuấy hai chất này vào nhiều nước rồi lọc. Trên giấy lọc còn gì?","en":"Imagine stirring these two into plenty of water and filtering. What stays on the paper?"}}],
          {"vi":"Nam châm không hút nên không có sắt. Giấy lọc giữ lại một chất không tan, là cát. Phơi nước lọc còn hạt trắng, là muối đã tan.","en":"The magnet picks up nothing, so there is no iron. The filter holds one solid that does not dissolve: sand. Drying the water leaves white grains: the dissolved salt."},
          {"loai":"day","o":[{"vi":"Nam châm: không hút gì","en":"Magnet: picks up nothing"},{"vi":"Hoà nước, lọc: giấy có hạt","en":"Add water, filter: grains stay"},{"vi":"Phơi nước lọc: còn hạt trắng","en":"Dry the water: white grains"}],"alt":{"vi":"Sơ đồ các bước: Nam châm: không hút gì; Hoà nước, lọc: giấy có hạt; Phơi nước lọc: còn hạt trắng.","en":"Steps: Magnet: picks up nothing; Add water, filter: grains stay; Dry the water: white grains."}}),
        q("s5-mx-sep-tt4", "s5-mixtures", 3,
          {"vi":"Lọ dầu ăn bị lẫn nước sạch tách thành hai lớp, dầu nổi phía trên. Nga định đổ cả lọ qua rây lưới inox để tách riêng dầu và nước. Điều gì sẽ xảy ra?","en":"Cooking oil mixed with clean water separates into two layers with oil on top. Nga plans to pour both through a metal strainer. What will happen?"},
          {"vi":"Cả hai đều lọt qua rây nên cần để lắng rồi gạn dầu","en":"Both oil and water pass through, so she should decant the top oil"},
          [{"vi":"Dầu ăn đặc hơn nên bị giữ trên rây còn nước chảy xuống dưới","en":"Thicker oil stays on the strainer while water flows straight through","loi":{"vi":"Rây lưới dùng để tách các hạt rắn có kích thước khác nhau. Hãy thử nghĩ xem hai chất lỏng đổ qua mắt lưới sẽ đi đâu.","en":"A strainer separates solid pieces by size. Think about what happens when two liquids are poured through mesh holes."}},
            {"vi":"Nước bị giữ lại trên rây còn lớp dầu ăn chảy qua khe lưới","en":"Water stays trapped on the strainer while oil slips through the mesh","loi":{"vi":"Cả nước và dầu ăn đều là chất lỏng dễ chảy qua lỗ rây. Hãy nhớ lại cách tách hai chất lỏng không tan vào nhau và tách lớp.","en":"Both water and oil are liquids that flow through strainer holes. Recall how to separate two immiscible liquids that form layers."}},
            {"vi":"Cả hai đều lọt qua rây nên cần dùng giấy lọc để giữ dầu","en":"Both pass through, so she should use filter paper to hold the oil","loi":{"vi":"Giấy lọc giữ lại những hạt rắn không tan. Thử nghĩ xem dầu có phải là hạt rắn không.","en":"Filter paper holds solid grains that have not dissolved. Is oil a solid grain?"}}],
          {"vi":"Rây chỉ tách vật rắn cỡ lớn; dầu ăn và nước đều là chất lỏng nên lọt qua rây hết. Vì dầu nổi trên nước, cần để lắng yên rồi gạn lớp dầu.","en":"Strainers separate larger solids, so both liquids pass right through. Since oil floats on water, letting them settle and decanting separates them."}),
        q("s5-mx-apply-tt3", "s5-mixtures", 0,
          {"vi":"Biểu đồ ghi khối lượng bốn thứ trong một đống phế liệu (giả sử). Nam châm lớn quét nhiều lần tới khi không hút thêm được gì. Đống phế liệu còn lại bao nhiêu ki-lô-gam?","en":"The chart shows the mass of four things in a scrap pile (made up). A big magnet sweeps it again and again until it picks up nothing more. How many kilograms are left?"},
          {"vi":"35 kg","en":"35 kg"},
          [{"vi":"10 kg","en":"10 kg","loi":{"vi":"Số này coi mọi kim loại đều bị hút. Thử đưa nam châm lại gần một lon nhôm.","en":"This treats every metal as magnetic. Try holding a magnet near an aluminium can."}},
            {"vi":"55 kg","en":"55 kg","loi":{"vi":"Số này là phần nam châm mang đi. Thử đọc lại xem đề hỏi phần nào.","en":"This is the part the magnet took away. Read again which part is asked for."}},
            {"vi":"50 kg","en":"50 kg","loi":{"vi":"Số này mới bớt đi một thứ. Thử hỏi với từng cột: nam châm có hút không?","en":"This removes only one thing. For each bar, ask: would a magnet pick it up?"}}],
          {"vi":"Nam châm hút đinh sắt và ốc sắt. Còn lại lon nhôm và nắp nhựa: 25 + 10 = 35 kg.","en":"The magnet takes the iron nails and iron screws. The aluminium cans and plastic caps stay: 25 + 10 = 35 kg."},
          {"loai":"cot","donVi":{"vi":"kg","en":"kg"},"vach":5,"cot":[{"so":40,"nhan":{"vi":"Đinh sắt","en":"Iron nails"}},{"so":25,"nhan":{"vi":"Lon nhôm","en":"Alu. cans"}},{"so":10,"nhan":{"vi":"Nắp nhựa","en":"Plastic caps"}},{"so":15,"nhan":{"vi":"Ốc sắt","en":"Iron screws"}}],"alt":{"vi":"Biểu đồ cột: đinh sắt 40 kg, lon nhôm 25 kg, nắp nhựa 10 kg, ốc sắt 15 kg.","en":"Bar chart: iron nails 40 kg, aluminium cans 25 kg, plastic caps 10 kg, iron screws 15 kg."}}),
        q("s5-mx-apply-tt4", "s5-mixtures", 2,
          {"vi":"Quân muốn thử xem khay rộng có làm nước muối bay hơi nhanh hơn khay hẹp không. Bạn rót cùng lượng nước muối vào hai khay nhưng đặt khay rộng ngoài nắng và khay hẹp trong râm. Quân cần sửa điều gì?","en":"Quan tests if a wide tray evapourates saltwater faster than a narrow one. He pours equal saltwater into both but puts the wide tray in sunlight and the narrow one in shade. What must he fix?"},
          {"vi":"Đặt cả hai khay ở cùng một nơi có nắng gió giống nhau","en":"Place both trays in the same spot with equal sun and wind"},
          [{"vi":"Pha thêm nhiều muối hơn vào chiếc khay đặt trong bóng râm","en":"Dissolve extra salt into the tray placed in the shade","loi":{"vi":"Cách này thêm một điều khác nhau nữa. Thử kể ra mọi thứ đang khác nhau giữa hai khay.","en":"This adds another difference. List everything that differs between the two trays."}},
            {"vi":"Rót lượng nước muối ở khay rộng nhiều gấp đôi khay hẹp","en":"Pour twice as much saltwater into the wide tray as the narrow one","loi":{"vi":"Rót khác nhau thì khay ít nước dễ cạn trước. Thử kể ra mọi thứ đang khác nhau giữa hai khay.","en":"With unequal amounts, the tray with less water may dry first. List everything that differs between the two trays."}},
            {"vi":"Đậy kín nắp khay rộng để tránh bụi bẩn rơi vào nước muối","en":"Cover the wide tray tightly so dust cannot fall into the water","loi":{"vi":"Nắp kín giữ hơi nước lại nên nước khó bay đi. Thử kể ra mọi thứ đang khác nhau giữa hai khay.","en":"A tight lid traps the vapour, so water can hardly leave. List everything that differs between the two trays."}}],
          {"vi":"Để kiểm tra công bằng tác động của độ rộng khay tới tốc độ bay hơi, hai khay phải có cùng lượng nước muối và đặt ở cùng nơi có nắng gió như nhau.","en":"To fairly test how tray width affects evapouration speed, both trays must hold equal saltwater and sit in the same sunlight and breeze."})
      ]
    },
    {
      id: "khoahoc5-hb-hoa-con-nguoi", title: {"vi":"Khoa học 5 · Hai bước: hoa, lớn lên và an toàn cơ thể","en":"Science 5 · Two steps: flowers, growing up and body safety"}, goal: GOAL,
      levels: [
        lv("s5-fl-parts", "Các bộ phận của hoa", "The parts of a flower"),
        lv("s5-fl-poll", "Từ thụ phấn đến quả và hạt", "From pollination to fruit and seeds"),
        lv("s5-ls-stages", "Các giai đoạn của đời người", "Stages of human life"),
        lv("s5-ls-care", "Chăm em bé và ông bà an toàn", "Caring safely for babies and grandparents"),
        lv("s5-bs-rule", "Cơ thể con là của con", "Your body belongs to you"),
        lv("s5-bs-tell", "Nói không và kể với người lớn tin cậy", "Saying no and telling a trusted adult")
      ],
      questions: [
        q("s5-fl-parts-tt3", "s5-flowers", 2,
          {"vi":"Trong nhà lưới không có ong, có hai bông hoa cùng loài như bảng. Muốn cây ra quả, bác Tư nên làm gì?","en":"A net house has no bees. Two flowers of the same kind are shown in the table. What should the farmer do to get fruit?"},
          {"vi":"Lấy phấn hoa X chấm lên đầu nhuỵ hoa Y","en":"Dab pollen from Flower X on the stigma of Flower Y"},
          [{"vi":"Lấy phấn hoa Y chấm lên nhị hoa X","en":"Dab pollen from Flower Y on the stamens of Flower X","loi":{"vi":"Phấn được làm ra ở bộ phận nào? Thử xem bông hoa này có bộ phận đó không.","en":"Which part makes pollen? Check whether this flower has that part."}},
            {"vi":"Lấy phấn hoa X chấm lên cánh hoa Y","en":"Dab pollen from Flower X on the petals of Flower Y","loi":{"vi":"Thử vẽ đường đi từ chỗ hạt phấn rơi xuống tới noãn.","en":"Draw the path from where the pollen lands down to the ovules."}},
            {"vi":"Để phấn hoa X rơi lên chính hoa X","en":"Let pollen from Flower X fall on Flower X itself","loi":{"vi":"Quả lớn lên từ bộ phận nào? Thử tìm bộ phận đó trên bông hoa này.","en":"Which part grows into a fruit? Look for that part on this flower."}}],
          {"vi":"Hoa X có nhị nên có phấn. Hoa Y có nhuỵ nên có bầu nhuỵ để lớn thành quả. Phấn phải tới được đầu nhuỵ hoa Y.","en":"Flower X has stamens, so it has pollen. Flower Y has a pistil with an ovary that can become fruit. Pollen must reach the stigma of Y."},
          {"loai":"bang","cot":[{"vi":"Hoa","en":"Flower"},{"vi":"Nhị","en":"Stamen"},{"vi":"Nhuỵ","en":"Pistil"}],"hang":[[{"vi":"Hoa X","en":"X"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Hoa Y","en":"Y"},{"vi":"Không","en":"No"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng: hoa X có nhị, không có nhuỵ. Hoa Y không có nhị, có nhuỵ.","en":"Table: Flower X has stamens and no pistil. Flower Y has no stamens and has a pistil."}}),
        q("s5-fl-parts-tt4", "s5-flowers", 0,
          {"vi":"Khi quan sát hoa râm bụt, Tuấn thấy phần đầu trên có nhiều hạt bụi vàng bám vào nên khẳng định đó là bầu nhuỵ chứa noãn. Nhận xét nào đúng?","en":"Looking at a hibiscus flower, Tuan sees yellow dust at the top tips and claims that part is the ovary holding ovules. Which comment is correct?"},
          {"vi":"Tuấn nhầm vì nơi chứa hạt phấn vàng là bao phấn của nhị","en":"Tuan is mistaken because yellow pollen sits inside the stamen's anther"},
          [{"vi":"Tuấn đúng vì mọi hạt nhỏ màu vàng trên hoa đều là noãn","en":"Tuan is right because every tiny yellow grain on a flower is an ovule","loi":{"vi":"Noãn nằm kín bên trong bầu nhuỵ chứ không rơi bụi ra ngoài. Hãy nhớ lại hạt bụi vàng dễ bám vào chân ong là gì.","en":"Ovules are tucked inside the ovary, not loose dust outside. Recall what the yellow dust that sticks to bees actually is."}},
            {"vi":"Tuấn đúng vì bầu nhuỵ luôn nằm ở đầu ngoài cùng của hoa","en":"Tuan is right because the ovary always sits at the outer tip","loi":{"vi":"Hãy hình dung lại cấu tạo của nhuỵ từ dưới lên trên: phần phình to chứa noãn nằm ở gốc hay ở đầu ngoài cùng?","en":"Picture a pistil from bottom to top: is the swollen part holding ovules at the base or at the outer tip?"}},
            {"vi":"Tuấn nhầm vì hạt bụi vàng đó do cánh hoa tiết ra dụ ong","en":"Tuan is mistaken because petals secrete that yellow dust for bees","loi":{"vi":"Cánh hoa có màu sắc đẹp để thu hút côn trùng nhưng không tạo ra hạt phấn. Hãy nhớ lại tên hai bộ phận sinh sản chính của hoa.","en":"Petals attract insects with bright colours, but they do not produce pollen. Recall the two main reproductive parts of a flower."}}],
          {"vi":"Các hạt bụi màu vàng là hạt phấn nằm trong bao phấn của nhị; còn bầu nhuỵ nằm ở gốc nhuỵ và chứa noãn bên trong.","en":"The yellow grains are pollen held in the stamen's anther, whereas the ovary sits at the base of the pistil and encloses the ovules."}),
        q("s5-fl-poll-tt3", "s5-flowers", 3,
          {"vi":"Bóc một quả đậu, Vy thấy 5 hạt tròn to và 3 noãn bé tí, không lớn thành hạt. Điều nào giải thích được 3 noãn ấy?","en":"Vy opens a bean pod and finds 5 big round seeds and 3 tiny ovules that never became seeds. What could explain those 3 ovules?"},
          {"vi":"Ba noãn ấy chưa được thụ tinh","en":"Those three ovules were not fertilised"},
          [{"vi":"Bông hoa ấy không có hạt phấn nào rơi tới","en":"No pollen at all reached that flower","loi":{"vi":"Thử nghĩ: nếu vậy thì 5 hạt to kia từ đâu ra?","en":"If so, where did the 5 big seeds come from?"}},
            {"vi":"Bông hoa ấy không có bầu nhuỵ","en":"That flower had no ovary","loi":{"vi":"Thử nghĩ xem quả đậu Vy đang cầm lớn lên từ bộ phận nào của hoa.","en":"Which part of the flower grew into the pod Vy is holding?"}},
            {"vi":"Cánh hoa rụng nên thiếu ba hạt","en":"The petals fell, so three seeds are missing","loi":{"vi":"Cánh hoa giúp gọi ong tới. Thử nghĩ hạt lớn lên từ bộ phận nào.","en":"Petals help attract bees. Which part grows into a seed?"}}],
          {"vi":"Mỗi noãn được thụ tinh thì lớn thành một hạt. Quả có 5 hạt nên hoa đã được thụ phấn, chỉ có 3 noãn chưa được thụ tinh.","en":"Each fertilised ovule grows into one seed. With 5 seeds, the flower was pollinated, but 3 ovules were not fertilised."}),
        q("s5-fl-poll-tt4", "s5-flowers", 1,
          {"vi":"Ba luống mướp cùng giống, chăm sóc như nhau. Biểu đồ ghi số quả đậu (giả sử). Ở luống che lưới, ong không vào được. Kết quả cho biết điều gì?","en":"Three beds of the same loofah get the same care. The chart shows the fruits formed (made up). Bees cannot enter the netted beds. What does the result show?"},
          {"vi":"Phấn tới được nhuỵ thì có quả, dù không nhờ ong","en":"Fruit forms when pollen reaches the pistil, even without bees"},
          [{"vi":"Không có ong thì mướp không thể ra nhiều quả","en":"Without bees, loofahs cannot give many fruits","loi":{"vi":"Thử tìm một luống không có ong rồi đọc số quả của luống đó.","en":"Find a bed without bees and read its number of fruits."}},
            {"vi":"Lưới che bớt nắng nên luống che lưới luôn ít quả","en":"Nets block the sun, so netted beds always give few fruits","loi":{"vi":"Có hai luống đều che lưới. Thử so số quả của hai luống ấy với nhau.","en":"Two beds have nets. Compare their numbers of fruits."}},
            {"vi":"Chấm phấn bằng tay làm hỏng hoa nên ít quả","en":"Dabbing pollen by hand spoils flowers, so few fruits form","loi":{"vi":"Thử xếp ba luống theo số quả từ ít đến nhiều.","en":"Put the three beds in order from fewest to most fruits."}}],
          {"vi":"Cùng che lưới, luống được chấm phấn bằng tay có 14 quả, luống kia chỉ 2. Điều cần có là phấn tới được đầu nhuỵ; ong là một cách đưa phấn.","en":"Both beds are netted, but the hand-pollinated one has 14 fruits and the other only 2. Pollen must reach the stigma; bees are one way to carry it."},
          {"loai":"cot","donVi":{"vi":"quả","en":"fruits"},"vach":2,"cot":[{"so":16,"nhan":{"vi":"Có ong","en":"Bees"}},{"so":2,"nhan":{"vi":"Che lưới","en":"Net"}},{"so":14,"nhan":{"vi":"Lưới + tay","en":"Net + hand"}}],"alt":{"vi":"Biểu đồ cột: luống có ong 16 quả; luống che lưới 2 quả; luống che lưới, chấm phấn bằng tay 14 quả.","en":"Bar chart: bed with bees 16 fruits; netted bed 2 fruits; netted bed with pollen dabbed on by hand 14 fruits."}}),
        q("s5-ls-stages-tt3", "s5-life-stages", 1,
          {"vi":"Bảng ghi số tuổi của bốn người trong gia đình Ngân. Theo các giai đoạn phát triển của con người, ai ở tuổi trưởng thành và ai ở tuổi già?","en":"The table lists the ages of four people in Ngan's family. Based on human life stages, who is in adulthood and who is in old age?"},
          {"vi":"Cô Hoa ở tuổi trưởng thành còn bà nội ở tuổi già","en":"Aunt Hoa is in adulthood and Grandma is in old age"},
          [{"vi":"Chị My ở tuổi trưởng thành còn cô Hoa ở tuổi già","en":"My is in adulthood and Aunt Hoa is in old age","loi":{"vi":"Hãy nhớ lại bốn mốc tuổi chính: ấu thơ, vị thành niên, trưởng thành và tuổi già rồi xếp lại từng thành viên cho khớp.","en":"Recall the four age ranges—childhood, adolescence, adulthood, and old age—then match each family member again."}},
            {"vi":"Cả cô Hoa và bà nội đều đang ở tuổi trưởng thành","en":"Both Aunt Hoa and Grandma are still in adulthood","loi":{"vi":"Tuổi già bắt đầu từ mốc tuổi nào? Hãy đối chiếu mốc đó với tuổi của từng người lớn trong bảng.","en":"At what age does old age begin? Compare that milestone with the ages of the older family members in the table."}},
            {"vi":"Bé Bi ở tuổi vị thành niên còn bà nội ở tuổi già","en":"Bi is in adolescence and Grandma is in old age","loi":{"vi":"Thử viết bốn giai đoạn theo thứ tự, ghi mốc tuổi bắt đầu cạnh mỗi giai đoạn rồi xếp từng người vào.","en":"Write the four stages in order with their starting ages, then place each person."}}],
          {"vi":"Tuổi trưởng thành từ 20 đến 59 tuổi (cô Hoa 38 tuổi) và tuổi già từ đủ 60 tuổi trở lên (bà nội 64 tuổi).","en":"Adulthood spans ages 20 to 59 (Aunt Hoa, 38) and old age begins at age 60 (Grandma, 64)."},
          {"loai":"bang","cot":[{"vi":"Người","en":"Person"},{"vi":"Tuổi","en":"Age"}],"hang":[[{"vi":"Bé Bi","en":"Bi"},{"vi":"6 tuổi","en":"6 years"}],[{"vi":"Chị My","en":"My"},{"vi":"15 tuổi","en":"15 years"}],[{"vi":"Cô Hoa","en":"Aunt Hoa"},{"vi":"38 tuổi","en":"38 years"}],[{"vi":"Bà nội","en":"Grandma"},{"vi":"64 tuổi","en":"64 years"}]],"alt":{"vi":"Bảng tuổi bốn người: Bé Bi 6 tuổi, Chị My 15 tuổi, Cô Hoa 38 tuổi, bà nội 64 tuổi.","en":"Age table for four family members: Bi 6 years, My 15 years, Aunt Hoa 38 years, Grandma 64 years."}}),
        q("s5-ls-stages-tt4", "s5-life-stages", 3,
          {"vi":"Minh kể anh họ của bạn cao hơn bạn rất nhiều và giọng nói đã thay đổi, nhưng quên không nói tuổi. Để biết chắc anh ở tuổi vị thành niên hay trưởng thành, còn thiếu thông tin nào?","en":"Minh says his cousin is much taller than him and his voice has changed, but forgets his age. What information is missing to know if he is an adolescent or an adult?"},
          {"vi":"Số tuổi của anh họ hiện nay","en":"How old the cousin is now"},
          [{"vi":"Anh họ cao hơn hay thấp hơn bố mẹ của anh","en":"Whether the cousin is taller or shorter than his parents","loi":{"vi":"Mỗi người lớn sớm hay muộn một chút. Thử nghĩ xem có người lớn nào thấp hơn con mình không.","en":"People grow at different times. Can an adult be shorter than their own child?"}},
            {"vi":"Anh họ bắt đầu đổi giọng từ tháng nào","en":"Which month his voice started to change","loi":{"vi":"Mỗi bạn đổi giọng sớm muộn khác nhau. Thử nhớ xem trong bài các giai đoạn được chia theo điều gì.","en":"Voices change at different times. What does the lesson use to divide the stages?"}},
            {"vi":"Anh họ còn cao thêm trong năm nay hay không","en":"Whether he is still growing taller this year","loi":{"vi":"Có bạn ngừng cao sớm, có bạn cao thêm lâu hơn. Thử nhớ xem các giai đoạn được chia theo điều gì.","en":"Some stop growing early, others later. What does the lesson use to divide the stages?"}}],
          {"vi":"Vỡ giọng và cao lớn xuất hiện từ tuổi vị thành niên (10–19 tuổi) và kéo dài sang trưởng thành (từ 20 tuổi), nên cần biết số tuổi mới xếp đúng giai đoạn.","en":"Growth spurts and voice changes occur in adolescence (10–19) and continue into adulthood (from 20), so knowing his age is needed to classify him."}),
        q("s5-ls-care-tt3", "s5-life-stages", 0,
          {"vi":"Nhà có em 2 tuổi. Chiếc ô tô nhựa có bốn bánh xe tháo ra được. Bảng ghi bề rộng của ô tô, bánh xe và ống thử đồ nhỏ. Con chọn cách nào?","en":"There is a 2-year-old at home. A plastic car has four wheels that come off. The table gives the widths of the car, a wheel and the small-parts tester. What do you do?"},
          {"vi":"Cất xa em, vì bánh xe tháo ra lọt ống thử","en":"Keep it away; the loose wheels fit the tester"},
          [{"vi":"Cho em chơi, vì cả chiếc xe không lọt ống thử","en":"Let the child play; the whole car does not fit the tester","loi":{"vi":"Thử nghĩ khi em chơi một lúc, chiếc xe còn nguyên như lúc đầu không.","en":"After a while of play, will the car still be in one piece?"}},
            {"vi":"Cho em chơi, vì bánh xe làm bằng nhựa mềm","en":"Let the child play; the wheels are soft plastic","loi":{"vi":"Đề không nói nhựa mềm hay cứng. Thử nghĩ em 2 tuổi hay cho đồ vào đâu.","en":"The question does not say soft or hard. Where do 2-year-olds often put things?"}},
            {"vi":"Cất xa em, vì xe rộng hơn 31,7 mm thì dễ gây hóc","en":"Keep it away; anything wider than 31.7 mm is a choking risk","loi":{"vi":"Thử nghĩ vật to hơn miệng ống có chui vào ống được không.","en":"Can something wider than the tube go into the tube?"}}],
          {"vi":"Cả chiếc xe không lọt ống, nhưng bánh xe 25 mm nhỏ hơn 31,7 mm nên lọt. Mảnh rời như vậy dễ gây hóc, cần cất xa em.","en":"The whole car does not fit, but a 25 mm wheel is smaller than 31.7 mm, so it does. Loose parts like that can cause choking."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Item"},{"vi":"Bề rộng","en":"Width"}],"hang":[[{"vi":"Cả ô tô","en":"Whole car"},{"vi":"60 mm","en":"60 mm"}],[{"vi":"Bánh xe","en":"Wheel"},{"vi":"25 mm","en":"25 mm"}],[{"vi":"Ống thử","en":"Tester"},{"vi":"31,7 mm","en":"31.7 mm"}]],"alt":{"vi":"Bảng bề rộng: cả ô tô 60 mm, bánh xe 25 mm, ống thử 31,7 mm.","en":"Table of widths: whole car 60 mm, wheel 25 mm, tester 31.7 mm."}}),
        q("s5-ls-care-tt4", "s5-life-stages", 2,
          {"vi":"Buổi tối, lối vào nhà tắm luôn bật đèn sáng, không có đồ chơi hay dây điện. Vậy mà ông nội hai lần suýt trượt ở cùng một chỗ ngay cửa nhà tắm. Con nên kiểm tra gì trước?","en":"In the evening the way to the bathroom is always well lit, with no toys or wires. Yet Grandpa has nearly slipped twice at the same spot by the bathroom door. What should you check first?"},
          {"vi":"Sàn ở chỗ đó có đọng nước không","en":"Whether water sits on the floor there"},
          [{"vi":"Đèn ở lối đi đã đủ sáng chưa","en":"Whether the way is bright enough","loi":{"vi":"Thử gạch dưới những điều đề đã cho biết về lối đi rồi xem điều gì chưa được nhắc.","en":"Underline what you are told about the way there, then see what is not mentioned."}},
            {"vi":"Ông có nghe rõ khi con gọi không","en":"Whether Grandpa hears you when you call","loi":{"vi":"Nghe kém thì cần nói rõ. Thử nghĩ điều gì ở ngay cửa nhà tắm làm chân dễ trượt.","en":"Poor hearing calls for clear speech. What could make feet slip by a bathroom door?"}},
            {"vi":"Có đồ chơi nào nằm trên lối đi không","en":"Whether toys are lying in the way","loi":{"vi":"Vấp đồ chơi cũng dễ ngã. Thử đọc lại xem lối đi đã được dọn chưa.","en":"Toys can trip people. Read again whether the way has been cleared."}}],
          {"vi":"Lối đi đã sáng và gọn, mà ông chỉ trượt ở một chỗ ngay cửa nhà tắm. Chỗ đó dễ đọng nước; thấy ướt thì lau khô ngay.","en":"The way is bright and clear, and he slips only by the bathroom door. Water easily collects there; if it is wet, dry it at once."}),
        q("s5-bs-rule-tt3", "s5-body-safety", 2,
          {"vi":"Tuần này có bốn bí mật: (1) giấu thiệp mừng mẹ, (2) lời dặn không được kể với bố mẹ, (3) tự làm quà cho ông, (4) đố vui cùng bạn. Theo bảng cảm giác, chuyện nào là bí mật xấu cần kể ngay?","en":"Four secrets came up this week: (1) hiding Mom's card, (2) being told not to tell parents, (3) making Grandpa a gift, (4) a friend's riddle. From the feelings table, which is an unsafe secret?"},
          {"vi":"Chuyện 2 vì làm con sợ và bắt giấu không cho bố mẹ biết","en":"Item 2 because it causes fear and demands hiding it from parents"},
          [{"vi":"Chuyện 1 vì bất kì chuyện gì giấu mẹ cũng là bí mật xấu","en":"Item 1 because keeping any surprise from Mom is an unsafe secret","loi":{"vi":"Quà bất ngờ mừng sinh nhật mang lại niềm vui và sẽ sớm được bật mí. Hãy đối chiếu lại cảm giác của con ở từng trường hợp.","en":"A birthday surprise brings joy and will soon be shared. Compare how each situation makes the child feel."}},
            {"vi":"Chuyện 3 vì trẻ em không bao giờ được tự giữ một bí mật","en":"Item 3 because children should never keep any kind of secret","loi":{"vi":"Có những điều giữ kín một lúc rồi kể ra ai cũng vui. Thử xem chuyện này rồi có được kể ra không.","en":"Some things are kept quiet for a while, then make everyone happy. Will this one be told in the end?"}},
            {"vi":"Chuyện 4 vì câu đố vui làm con thấy khó hiểu","en":"Item 4 because a riddle with friends can easily feel confusing","loi":{"vi":"Trò đố vui thì ai cũng được biết câu trả lời lúc cuối. Thử đọc cảm giác ghi cạnh từng chuyện.","en":"In a riddle game everyone learns the answer in the end. Read the feeling next to each item."}}],
          {"vi":"Bí mật vui tạo cảm giác hào hứng và sớm được chia sẻ; bí mật xấu khiến con sợ hãi, lo lắng và bị ép giấu bố mẹ nên phải kể ngay với người lớn tin cậy.","en":"Happy secrets feel joyful and are soon shared; unsafe secrets cause fear or worry and demand silence from parents, so they must be told right away."},
          {"loai":"bang","cot":[{"vi":"Chuyện","en":"Item"},{"vi":"Cảm giác","en":"Feeling"}],"hang":[[{"vi":"Chuyện 1","en":"Item 1"},{"vi":"Vui, háo hức","en":"Happy, eager"}],[{"vi":"Chuyện 2","en":"Item 2"},{"vi":"Sợ, lo lắng","en":"Scared, tense"}],[{"vi":"Chuyện 3","en":"Item 3"},{"vi":"Hồi hộp vui","en":"Excited"}],[{"vi":"Chuyện 4","en":"Item 4"},{"vi":"Thích thú","en":"Amused"}]],"alt":{"vi":"Bảng cảm giác với bốn bí mật: Chuyện 1 vui háo hức, Chuyện 2 sợ lo lắng, Chuyện 3 hồi hộp vui, Chuyện 4 thích thú.","en":"Table of feelings for four secrets: Item 1 happy and eager, Item 2 scared and tense, Item 3 excited, Item 4 amused."}}),
        q("s5-bs-rule-tt4", "s5-body-safety", 0,
          {"vi":"Khi đi khám sức khoẻ, bác sĩ cần kiểm tra vùng cơ thể bên dưới áo. Hưng nghĩ đã là bác sĩ thì khám lúc nào cũng được, không cần bố mẹ ở cạnh. Nhận xét nào đúng?","en":"During a checkup, a doctor needs to examine an area under the shirt. Hung thinks a doctor may always examine him alone without parents present. Which view is right?"},
          {"vi":"Hưng chưa đúng vì cần có bố mẹ ở cạnh khi khám","en":"Hung is wrong because parents should be there and the doctor explains"},
          [{"vi":"Hưng đúng vì bác sĩ luôn được khám riêng khi con ở một mình","en":"Hung is right because doctors may always examine children alone","loi":{"vi":"Vùng cơ thể đồ bơi che phủ là vùng riêng tư. Hãy nhớ lại các điều kiện an toàn khi bác sĩ cần thăm khám cho trẻ em.","en":"Areas covered by a swimsuit are private. Recall the safety rules when a doctor needs to examine a child."}},
            {"vi":"Hưng đúng vì đã đi khám thì không được xin dừng","en":"Hung is right because children cannot ask questions or ask to stop","loi":{"vi":"Con luôn có quyền được giải thích rõ ràng và được nói khi thấy khó chịu. Hãy xem lại quy tắc bảo vệ vùng riêng tư khi đi khám.","en":"Children always have the right to clear explanations and to speak up if uncomfortable. Review private-zone rules for checkups."}},
            {"vi":"Hưng chưa đúng vì bác sĩ không được khám cho trẻ","en":"Hung is wrong because doctors are never allowed to examine children","loi":{"vi":"Bác sĩ vẫn khám để chăm sóc sức khoẻ cho trẻ, nhưng cần tuân thủ quy tắc an toàn nào để con luôn được bảo vệ?","en":"Doctors do examine children to care for their health, but what safety rule must be followed to keep the child protected?"}}],
          {"vi":"Bác sĩ chỉ khám vùng riêng tư khi có bố mẹ hoặc người giám hộ ở cạnh, giải thích rõ ràng lí do và con luôn có quyền hỏi hoặc xin dừng.","en":"A doctor may examine private areas only with a parent or guardian present, after explaining clearly, and the child may always ask to pause."}),
        q("s5-bs-tell-tt3", "s5-body-safety", 3,
          {"vi":"Khi một người khiến con thấy không thoải mái và dặn giữ kín chuyện đó, con áp dụng sơ đồ ba việc dưới đây. Cách xử lí này sai ở bước nào?","en":"When someone makes a child uncomfortable and asks them to keep it secret, the child follows the three steps below. Which step is wrong?"},
          {"vi":"Không sai bước nào vì cả ba bước đều giúp con tự bảo vệ","en":"No step is wrong because all three steps protect the child"},
          [{"vi":"Bước 1 vì trẻ em không nên nói Không với người đã quen biết","en":"Step 1 because children should not say No to someone they know","loi":{"vi":"Dù là người quen hay người lạ, con đều có quyền từ chối. Thử hỏi với từng bước: việc này giúp con an toàn hơn hay kém an toàn hơn?","en":"A child may refuse anyone, known or not. For each step, ask: does it make the child safer or less safe?"}},
            {"vi":"Bước 2 vì con nên ở lại giải thích rồi mới rời đi","en":"Step 2 because the child should stay to explain before leaving","loi":{"vi":"Con không phải giải thích với người làm con bất an. Thử hỏi với từng bước: việc này giúp con an toàn hơn hay kém an toàn hơn?","en":"A child owes no explanation to someone who makes them uneasy. For each step, ask: does it make the child safer or less safe?"}},
            {"vi":"Bước 3 vì họ đã dặn giữ kín nên không được kể","en":"Step 3 because the person asked for secrecy so no one should know","loi":{"vi":"Không ai có quyền bắt con giữ kín chuyện làm con khó chịu. Thử hỏi với từng bước: việc này giúp con an toàn hơn hay kém an toàn hơn?","en":"No one may force a child to keep an upsetting secret. For each step, ask: does it make the child safer or less safe?"}}],
          {"vi":"Ba bước nói không, rời đi, kể với người lớn tin cậy là quy tắc đúng để trẻ tự bảo vệ mình trong mọi tình huống không an toàn.","en":"Say No, leave to safety, and tell a trusted adult are the exact three steps that protect children in any unsafe situation."},
          {"loai":"day","o":[{"vi":"Bước 1: Nói Không thật dứt khoát","en":"Step 1: Say No clearly and firmly"},{"vi":"Bước 2: Rời tới nơi an toàn","en":"Step 2: Leave for a safe place"},{"vi":"Bước 3: Kể người lớn tin cậy","en":"Step 3: Tell a trusted adult right away"}],"alt":{"vi":"Sơ đồ ba bước tự bảo vệ: Bước 1 nói Không thật dứt khoát, Bước 2 rời tới nơi an toàn, Bước 3 kể người lớn tin cậy.","en":"Three-step safety diagram: Step 1 say No clearly and firmly, Step 2 leave for a safe place, Step 3 tell a trusted adult right away."}}),
        q("s5-bs-tell-tt4", "s5-body-safety", 1,
          {"vi":"Khi gặp chuyện làm mình thấy bất an, Chi kể với một người họ hàng nhưng người đó bận nên gạt đi. Chi buồn và nghĩ do lỗi của mình nên định im lặng. Chi nên làm gì?","en":"After an unsettling experience, Chi tells a relative who is busy and brushes it off. Chi feels at fault and plans to stay silent. What should Chi do?"},
          {"vi":"Không tự trách, kể tiếp với người lớn tin cậy khác hoặc gọi 111","en":"Do not take the blame; tell another trusted adult or call 111"},
          [{"vi":"Im lặng giữ kín để không làm phiền thêm người lớn nào nữa","en":"Stay quiet so she does not bother any more busy adults","loi":{"vi":"Giữ im lặng sẽ không giúp con được bảo vệ. Khi người đầu tiên chưa lắng nghe, con vẫn còn những người tin cậy khác và số hỗ trợ nào?","en":"Staying silent leaves the child unprotected. If the first adult does not listen, who else can help and what helpline exists?"}},
            {"vi":"Tự nhận lỗi về mình rồi chờ xem chuyện có tự qua đi không","en":"Accept blame herself and wait to see if the problem fades away","loi":{"vi":"Khi người khác làm con thấy không an toàn, đó không bao giờ là lỗi của con. Hãy chọn cách hành động chủ động để được hỗ trợ.","en":"When someone makes a child feel unsafe, it is never the child's fault. Choose an active step to get real help."}},
            {"vi":"Chỉ kể cho bạn cùng lớp rồi dặn bạn không nói với người lớn","en":"Tell only a classmate and ask them not to tell any adult","loi":{"vi":"Bạn cùng tuổi khó có thể giải quyết thay người lớn. Hãy nhớ lại danh sách người lớn tin cậy và tổng đài bảo vệ trẻ em.","en":"A classmate cannot step in the way a trusted adult can. Recall the trusted-adult list and the child protection helpline."}}],
          {"vi":"Khi gặp tình huống không an toàn, đó không bao giờ là lỗi của con. Nếu người đầu tiên chưa giúp, hãy kể tiếp cho người lớn tin cậy khác hoặc gọi tổng đài 111 miễn phí 24/7.","en":"An unsafe situation is never the child's fault. If the first adult does not help, keep telling another trusted adult or call the free 24/7 helpline 111."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);
