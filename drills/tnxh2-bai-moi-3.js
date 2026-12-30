/* Bộ luyện Tự nhiên và Xã hội 2 cho các bài mới, phần 3: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi.test.js.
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

  var KIND = { de1: 'explain', de2: 'compute', tt1: 'real-world', tt2: 'what-if' };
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

  KL.tnxh2BaiMoi3Drills = [
    {
      id: "tnxh2-bm-gia-dinh", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: gia đình và công việc","en":"Nature and Society 2 · Practise: family and work"}, goal: GOAL,
      levels: [
        lv("s2-fw-generations", "Nhận ra các thế hệ trên sơ đồ gia đình", "Spotting generations on a family tree"),
        lv("s2-fw-work-share", "Quý trọng mọi công việc và chia sẻ việc nhà", "Valuing all helpful work and sharing chores")
      ],
      questions: [
        q("s2-fw-generations-de1", "s2-family-work", 1,
          {"vi":"Nhìn bảng người sống chung trong nhà Mai. Gia đình Mai có mấy thế hệ?","en":"Look at the table of people in Mai's home. How many generations are there?"},
          {"vi":"3 thế hệ","en":"3 generations"},
          [{"vi":"5 thế hệ","en":"5 generations","loi":{"vi":"Những người cùng bậc như bố với mẹ hay anh với em có đứng chung một hàng thế hệ không nhỉ?","en":"Do people at the same level like parents or siblings share one generation row?"}},
            {"vi":"2 thế hệ","en":"2 generations","loi":{"vi":"Bà có cùng thế hệ với bố mẹ không? Con xếp lại từng người lên sơ đồ nhé.","en":"Is Grandma in the same generation as Mum and Dad? Place each person on the tree again."}}],
          {"vi":"Hàng 1 có bà, hàng 2 có bố và mẹ, hàng 3 có anh và Mai. Nhà Mai có 3 thế hệ.","en":"Row 1 has Grandma, Row 2 has Dad and Mum, Row 3 has Brother and Mai. That makes 3 generations."},
          {"loai":"bang","cot":[{"vi":"Người nhà","en":"Member"},{"vi":"Vai vế","en":"Role"}],"hang":[[{"vi":"Bà Lan","en":"Lan"},{"vi":"Bà","en":"Grandma"}],[{"vi":"Bố Hùng","en":"Hung"},{"vi":"Bố","en":"Dad"}],[{"vi":"Mẹ Thu","en":"Thu"},{"vi":"Mẹ","en":"Mum"}],[{"vi":"Anh Khoa","en":"Khoa"},{"vi":"Anh","en":"Brother"}],[{"vi":"Bé Mai","en":"Mai"},{"vi":"Em","en":"Child"}]],"alt":{"vi":"Bảng năm người trong nhà Mai: bà Lan, bố Hùng, mẹ Thu, anh Khoa và bé Mai.","en":"Table of five people in Mai's home: Grandma Lan, Dad Hung, Mum Thu, Brother Khoa and Mai."}}),
        q("s2-fw-generations-de2", "s2-family-work", 0,
          {"vi":"Xếp bốn người trong bảng lên sơ đồ gia đình, thế hệ đi trước ở trên. Ai ở hàng trên cùng?","en":"Put the four people on a family tree, older generations higher up. Who is on the top row?"},
          {"vi":"Cụ Sen","en":"Sen"},
          [{"vi":"Ông Hải","en":"Hai","loi":{"vi":"Trong nhà còn ai là bố hoặc mẹ của ông không nhỉ? Con đọc lại cột vai vế nhé.","en":"Is anyone here a parent of Granddad? Read the role column again."}},
            {"vi":"Mẹ Nga","en":"Nga","loi":{"vi":"Mẹ Nga là con của ai trong bảng? Người đó đứng trên hay dưới mẹ?","en":"Whose child is Mum in this table? Does that person go above or below her?"}}],
          {"vi":"Cụ Sen là mẹ của ông Hải, nên cụ ở hàng trên cùng, rồi đến ông, mẹ và Quân.","en":"Sen is Hai’s mother, so she is on the top row, then Granddad, Mum and Quan."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Vai vế","en":"Role"}],"hang":[[{"vi":"Ông Hải","en":"Hai"},{"vi":"Ông","en":"Granddad"}],[{"vi":"Bé Quân","en":"Quan"},{"vi":"Con","en":"Child"}],[{"vi":"Cụ Sen","en":"Sen"},{"vi":"Cụ","en":"Great-gran"}],[{"vi":"Mẹ Nga","en":"Nga"},{"vi":"Mẹ","en":"Mum"}]],"alt":{"vi":"Bảng bốn người nhà Quân: ông Hải, bé Quân, cụ Sen và mẹ Nga.","en":"Table of four people in Quan’s home: Granddad Hai, Quan, Great-gran Sen and Mum Nga."}}),
        q("s2-fw-generations-tt1", "s2-family-work", 2,
          {"vi":"Ngày lễ, gia đình như bảng quây quần ăn cơm. Có bao nhiêu thế hệ ngồi cùng bàn?","en":"On a holiday, the family in the table eats together. How many generations are at the table?"},
          {"vi":"3 thế hệ","en":"3 generations"},
          [{"vi":"6 thế hệ","en":"6 generations","loi":{"vi":"Sáu người có phải là sáu thế hệ không? Con gom những người cùng bậc vào một hàng nhé.","en":"Do six people make six generations? Put people of the same level on one row."}},
            {"vi":"4 thế hệ","en":"4 generations","loi":{"vi":"Chị lớn hơn em nhưng cả hai đều là con của bố mẹ. Chị em đứng một hàng hay hai hàng?","en":"The sister is older, but both are Mum and Dad’s children. Is that one row or two?"}}],
          {"vi":"Ông và bà là hàng 1, bố và mẹ là hàng 2, chị và em là hàng 3; có tất cả 3 thế hệ.","en":"Grandparents make Row 1, parents Row 2, and both children Row 3, giving 3 generations."},
          {"loai":"bang","cot":[{"vi":"Người nhà","en":"Member"},{"vi":"Vai vế","en":"Role"}],"hang":[[{"vi":"Ông Tâm","en":"Tam"},{"vi":"Ông","en":"Granddad"}],[{"vi":"Bà Yến","en":"Yen"},{"vi":"Bà","en":"Grandma"}],[{"vi":"Bố Sơn","en":"Son"},{"vi":"Bố","en":"Dad"}],[{"vi":"Mẹ Liên","en":"Lien"},{"vi":"Mẹ","en":"Mum"}],[{"vi":"Chị Linh","en":"Linh"},{"vi":"Chị","en":"Sister"}],[{"vi":"Bé Bo","en":"Bo"},{"vi":"Em","en":"Brother"}]],"alt":{"vi":"Bảng sáu người ngồi cùng bàn: ông Tâm, bà Yến, bố Sơn, mẹ Liên, chị Linh và bé Bo.","en":"Table of six people at the table: Granddad Tam, Grandma Yen, Dad Son, Mum Lien, Sister Linh and Brother Bo."}}),
        q("s2-fw-generations-tt2", "s2-family-work", 2,
          {"vi":"Nhìn bảng nhà Khôi. Khôi nói nhà mình có 2 thế hệ. Khôi nói đúng không?","en":"Look at Khoi's family table. Khoi says his family has 2 generations. Is Khoi right?"},
          {"vi":"Đúng, 2 thế hệ","en":"Yes, 2 generations"},
          [{"vi":"Sai, có 3 thế hệ","en":"No, 3 generations","loi":{"vi":"Khôi và em đều là con của mẹ. Hai anh em xếp chung một hàng hay hai hàng nhỉ?","en":"Khoi and his sibling are both Mum's children. Do they share one row or two?"}},
            {"vi":"Sai, có 1 thế hệ","en":"No, 1 generation","loi":{"vi":"Mẹ và các con có đứng cùng một hàng thế hệ trên sơ đồ không nhỉ?","en":"Do Mum and the children stand on the same generation row?"}}],
          {"vi":"Mẹ là một thế hệ, Khôi và em cùng một thế hệ nữa. Khôi nói đúng.","en":"Mum is one generation, and both children share the next. Khoi is right."},
          {"loai":"bang","cot":[{"vi":"Người nhà","en":"Member"},{"vi":"Vai vế","en":"Role"}],"hang":[[{"vi":"Mẹ Hà","en":"Ha"},{"vi":"Mẹ","en":"Mum"}],[{"vi":"Anh Khôi","en":"Khoi"},{"vi":"Anh","en":"Brother"}],[{"vi":"Bé Na","en":"Na"},{"vi":"Em","en":"Sister"}]],"alt":{"vi":"Bảng ba người nhà Khôi: mẹ Hà, anh Khôi và bé Na.","en":"Table of three people in Khoi's home: Mum Ha, Brother Khoi and Sister Na."}}),
        q("s2-fw-work-share-de1", "s2-family-work", 0,
          {"vi":"Bảng ghi hai công việc của người lớn. Việc nào đáng quý?","en":"The table shows two grown-up jobs. Which job is valuable?"},
          {"vi":"Cả hai việc","en":"Both jobs"},
          [{"vi":"Chỉ việc có lương","en":"Only the paid job","loi":{"vi":"Việc trông giữ tủ sách miễn phí có giúp ích cho các bạn nhỏ trong xóm không nhỉ?","en":"Does running a free neighbourhood bookcase help local children?"}},
            {"vi":"Chỉ việc không lương","en":"Only the unpaid job","loi":{"vi":"Người thợ nướng bánh làm ra bánh mì mỗi sáng có giúp ích cho mọi người không?","en":"Does baking bread every morning help people in the community too?"}}],
          {"vi":"Dù có nhận lương hay tình nguyện miễn phí, mọi công việc giúp ích cho mọi người đều đáng quý.","en":"Whether paid or volunteer, every job that helps other people is valuable."},
          {"loai":"bang","cot":[{"vi":"Công việc","en":"Job"},{"vi":"Nhận tiền","en":"Paid"}],"hang":[[{"vi":"Nướng bánh","en":"Baker"},{"vi":"Có lương","en":"Paid"}],[{"vi":"Giữ tủ sách","en":"Book helper"},{"vi":"Miễn phí","en":"Free"}]],"alt":{"vi":"Bảng hai công việc: Nướng bánh có lương và Giữ tủ sách miễn phí.","en":"Table of two jobs: Baker (paid) and Book helper (free)."}}),
        q("s2-fw-work-share-de2", "s2-family-work", 1,
          {"vi":"Mẹ lái xe buýt, bố may quần áo ở tiệm. Câu nào đúng về hai nghề này?","en":"Mum drives a bus and Dad sews clothes at a shop. Which is true of these jobs?"},
          {"vi":"Nam hay nữ đều làm được","en":"Anyone can do both"},
          [{"vi":"Lái xe chỉ dành cho nam","en":"Only men drive buses","loi":{"vi":"Phụ nữ học lái xe cẩn thận có thể lái xe buýt an toàn được không nhỉ?","en":"Can a trained woman drive a bus safely too?"}},
            {"vi":"May áo chỉ dành cho nữ","en":"Only women sew clothes","loi":{"vi":"Nghề may đòi hỏi sự khéo tay. Nam giới khéo tay có làm thợ may giỏi được không?","en":"Sewing takes skill and care. Can a skilled man be a great tailor too?"}}],
          {"vi":"Công việc không phân biệt nam hay nữ; ai có khả năng và yêu thích đều làm tốt và có ích.","en":"Jobs are not limited by gender; anyone with the skill can do them well and help others."}),
        q("s2-fw-work-share-tt1", "s2-family-work", 1,
          {"vi":"Bảng ghi ai làm việc nhà ở nhà Chi. Đổi thế nào để chia việc công bằng hơn?","en":"The table shows who does the chores at Chi’s home. Which change makes it fairer?"},
          {"vi":"Bố nhận thêm rửa bát","en":"Dad also washes up"},
          [{"vi":"Mẹ nhận thêm tưới cây","en":"Mum also waters plants","loi":{"vi":"Con đếm xem mẹ đang làm mấy việc, bố đang làm mấy việc nhé.","en":"Count the jobs Mum does now, and the jobs Dad does."}},
            {"vi":"Giữ nguyên như bảng","en":"Keep it the same","loi":{"vi":"Trong bảng, tên ai có nhiều lần nhất? Người ấy có kịp nghỉ không?","en":"Whose name is there most often? Does that person get time to rest?"}}],
          {"vi":"Mẹ đang làm ba việc, bố làm một việc. Bố rửa bát thì mỗi người làm hai việc.","en":"Mum does three jobs and Dad does one. If Dad washes up, each does two."},
          {"loai":"bang","cot":[{"vi":"Việc nhà","en":"Chore"},{"vi":"Ai làm","en":"Who"}],"hang":[[{"vi":"Nấu cơm","en":"Cook"},{"vi":"Mẹ","en":"Mum"}],[{"vi":"Rửa bát","en":"Wash up"},{"vi":"Mẹ","en":"Mum"}],[{"vi":"Quét nhà","en":"Sweep"},{"vi":"Mẹ","en":"Mum"}],[{"vi":"Tưới cây","en":"Water plants"},{"vi":"Bố","en":"Dad"}]],"alt":{"vi":"Bảng việc nhà: mẹ nấu cơm, rửa bát, quét nhà; bố tưới cây.","en":"Chores table: Mum cooks, washes up and sweeps; Dad waters the plants."}}),
        q("s2-fw-work-share-tt2", "s2-family-work", 0,
          {"vi":"Bố ở nhà nấu cơm, giặt đồ, trông em bé. Đức nói bố không làm việc. Đức đúng không?","en":"Dad stays home to cook, wash clothes and mind the baby. Duc says he does not work. Is Duc right?"},
          {"vi":"Sai, đó cũng là việc","en":"No, that is work too"},
          [{"vi":"Đúng, vì bố ở nhà","en":"Yes, he stays home","loi":{"vi":"Nếu cả ngày không ai nấu cơm, giặt đồ thì nhà sẽ thế nào nhỉ?","en":"What would home be like if nobody cooked or washed all day?"}},
            {"vi":"Đúng, vì không có lương","en":"Yes, he gets no pay","loi":{"vi":"Người quét sân chung không nhận tiền có làm việc có ích không?","en":"Does someone who sweeps the shared yard for free do something useful?"}}],
          {"vi":"Việc nhà tốn công sức và giúp cả nhà, nên cũng là công việc đáng quý. Đức nói sai.","en":"Housework takes effort and helps the whole family, so it is valuable work. Duc is wrong."})
      ]
    },
    {
      id: "tnxh2-bm-bien-bao", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: biển báo và đi xe an toàn","en":"Nature and Society 2 · Practise: road signs and safe travel"}, goal: GOAL,
      levels: [
        lv("s2-ts-signs", "Nhận ra nhóm biển báo qua hình dạng và màu", "Telling sign types by shape and colour"),
        lv("s2-ts-safe-travel", "An toàn khi đi xe máy, xe buýt và đò", "Staying safe on motorbikes, buses and boats")
      ],
      questions: [
        q("s2-ts-signs-de1", "s2-traffic-signs", 2,
          {"vi":"Bảng tả hình dạng và màu của một biển báo. Đó là biển thuộc nhóm nào?","en":"The table describes a road sign's shape and colours. Which group is it?"},
          {"vi":"Biển báo nguy hiểm","en":"Warning sign"},
          [{"vi":"Biển báo cấm","en":"Prohibition sign","loi":{"vi":"Biển báo cấm thường là hình tròn hay hình tam giác nhỉ? Con nhìn lại bảng nhé.","en":"Is a prohibition sign usually a circle or a triangle? Check the table again."}},
            {"vi":"Biển chỉ dẫn","en":"Guide sign","loi":{"vi":"Biển chỉ dẫn có nền màu gì nhỉ? Con so màu nền trong bảng xem sao nhé.","en":"What background colour does a guide sign have? Compare with the table."}}],
          {"vi":"Biển hình tam giác, viền đỏ, nền vàng là biển báo nguy hiểm.","en":"A yellow triangle with a red border is a warning sign."},
          {"loai":"bang","cot":[{"vi":"Đặc điểm","en":"Feature"},{"vi":"Biển báo","en":"Sign"}],"hang":[[{"vi":"Hình dạng","en":"Shape"},{"vi":"Tam giác","en":"Triangle"}],[{"vi":"Viền","en":"Border"},{"vi":"Màu đỏ","en":"Red"}],[{"vi":"Nền","en":"Fill"},{"vi":"Màu vàng","en":"Yellow"}]],"alt":{"vi":"Bảng tả một biển báo: Hình dạng Tam giác, Viền Màu đỏ, Nền Màu vàng.","en":"Table describing a sign: Shape Triangle, Border Red, Fill Yellow."}}),
        q("s2-ts-signs-de2", "s2-traffic-signs", 2,
          {"vi":"Nhìn bảng tả ba biển A, B, C. Biển nào là biển chỉ dẫn?","en":"Look at signs A, B and C in the table. Which one is a guide sign?"},
          {"vi":"Biển C","en":"Sign C"},
          [{"vi":"Biển A","en":"Sign A","loi":{"vi":"Biển hình tròn, nền trắng thuộc nhóm nào nhỉ? Con nhớ lại ba nhóm biển nhé.","en":"Which group has round white signs? Think back to the three groups."}},
            {"vi":"Biển B","en":"Sign B","loi":{"vi":"Biển hình tam giác, nền vàng nhắc con điều gì nhỉ?","en":"What does a yellow triangle tell you?"}}],
          {"vi":"Biển C có hình vuông, nền xanh dương nên là biển chỉ dẫn.","en":"Sign C is a blue square, so it is a guide sign."},
          {"loai":"bang","cot":[{"vi":"Biển","en":"Sign"},{"vi":"Hình và nền","en":"Shape and fill"}],"hang":[["A",{"vi":"Tròn, trắng","en":"Circle, white"}],["B",{"vi":"Tam giác, vàng","en":"Triangle, yellow"}],["C",{"vi":"Vuông, xanh dương","en":"Square, blue"}]],"alt":{"vi":"Bảng ba biển báo: Biển A hình tròn nền trắng, Biển B hình tam giác nền vàng, Biển C hình vuông nền xanh dương.","en":"Table of three signs: A is a white circle, B is a yellow triangle, C is a blue square."}}),
        q("s2-ts-signs-tt1", "s2-traffic-signs", 0,
          {"vi":"Gần chợ có biển báo như bảng, giữa có chữ P màu trắng. Biển này dùng để làm gì?","en":"Near the market is the sign in the table with a white P. What does it do?"},
          {"vi":"Chỉ dẫn chỗ đỗ xe","en":"Shows parking spot"},
          [{"vi":"Cấm xe đi vào chợ","en":"Bans cars entering","loi":{"vi":"Con nhớ lại hình dạng và màu của biển báo cấm rồi so với bảng nhé.","en":"Think of the shape and colours of a prohibition sign, then compare with the table."}},
            {"vi":"Báo đường sắp có dốc","en":"Warns of steep hill","loi":{"vi":"Con nhớ lại hình dạng và màu của biển báo nguy hiểm rồi so với bảng nhé.","en":"Think of the shape and colours of a warning sign, then compare with the table."}}],
          {"vi":"Biển chữ nhật nền xanh dương là biển chỉ dẫn; chữ P chỉ dẫn nơi đỗ xe gần đó.","en":"A blue rectangular sign is a guide sign; the P guides drivers to a parking area."},
          {"loai":"bang","cot":[{"vi":"Đặc điểm","en":"Feature"},{"vi":"Biển báo","en":"Sign"}],"hang":[[{"vi":"Hình dạng","en":"Shape"},{"vi":"Chữ nhật","en":"Rect."}],[{"vi":"Nền","en":"Fill"},{"vi":"Xanh dương","en":"Blue"}],[{"vi":"Hình giữa","en":"Symbol"},{"vi":"Chữ P trắng","en":"White P"}]],"alt":{"vi":"Bảng tả biển báo gần chợ: Hình dạng Chữ nhật, Nền Xanh dương, Hình giữa Chữ P trắng.","en":"Table of a market sign: Shape Rectangle, Fill Blue, Symbol White P."}}),
        q("s2-ts-signs-tt2", "s2-traffic-signs", 1,
          {"vi":"Biển trong bảng có vẽ xe đạp ở giữa. Hà nói xe đạp được đi vào đây. Hà đúng không?","en":"The sign in the table has a bicycle in the middle. Ha says bicycles may go in here. Is Ha right?"},
          {"vi":"Sai, là cấm xe đạp","en":"No, bicycles are banned"},
          [{"vi":"Đúng, vì vẽ xe đạp","en":"Yes, it shows a bicycle","loi":{"vi":"Hình ở giữa cho biết biển nói về ai. Còn viền và nền cho con biết điều gì?","en":"The picture says who the sign is about. What do the border and fill tell you?"}},
            {"vi":"Sai, là báo nguy hiểm","en":"No, it is a warning","loi":{"vi":"Biển báo nguy hiểm có hình gì? Con so với hình dạng trong bảng nhé.","en":"What shape are warning signs? Compare with the shape in the table."}}],
          {"vi":"Biển tròn, viền đỏ, nền trắng là biển báo cấm. Hình xe đạp cho biết xe đạp bị cấm.","en":"A white circle with a red border is a prohibition sign. The bicycle shows what is banned."},
          {"loai":"bang","cot":[{"vi":"Đặc điểm","en":"Feature"},{"vi":"Biển báo","en":"Sign"}],"hang":[[{"vi":"Hình dạng","en":"Shape"},{"vi":"Hình tròn","en":"Circle"}],[{"vi":"Viền","en":"Border"},{"vi":"Màu đỏ","en":"Red"}],[{"vi":"Nền","en":"Fill"},{"vi":"Màu trắng","en":"White"}]],"alt":{"vi":"Bảng tả biển báo: Hình dạng Hình tròn, Viền Màu đỏ, Nền Màu trắng.","en":"Table describing a sign: Shape Circle, Border Red, Fill White."}}),
        q("s2-ts-safe-travel-de1", "s2-traffic-signs", 1,
          {"vi":"Dãy ô ghi các bước đi xe máy cùng mẹ. Bước nào chưa an toàn?","en":"The steps show riding a motorbike with Mum. Which step is not safe?"},
          {"vi":"Buông tay vẫy bạn","en":"Wave both hands"},
          [{"vi":"Đội mũ, cài quai","en":"Wear strapped helmet","loi":{"vi":"Đội mũ bảo hiểm có cài quai giúp bảo vệ đầu. Bước đó đã an toàn chưa nhỉ?","en":"Wearing a strapped helmet protects your head. Is that step safe?"}},
            {"vi":"Ngồi sau lưng mẹ","en":"Sit behind Mum","loi":{"vi":"Khi đi xe máy cùng người lớn, ngồi phía sau người lái có đúng chỗ an toàn không?","en":"When riding with a grown-up, is sitting behind them the safe place?"}}],
          {"vi":"Ngồi sau xe máy phải bám chắc người lớn; buông tay vẫy bạn dễ mất thăng bằng.","en":"On a motorbike you must hold on tightly; letting go to wave can make you lose balance."},
          {"loai":"day","o":[{"vi":"Đội mũ, cài quai","en":"Wear strapped helmet"},{"vi":"Ngồi sau lưng mẹ","en":"Sit behind Mum"},{"vi":"Buông tay vẫy bạn","en":"Wave both hands"}],"alt":{"vi":"Dãy ba bước nối bằng mũi tên: Đội mũ, cài quai; rồi Ngồi sau lưng mẹ; rồi Buông tay vẫy bạn.","en":"Three steps with arrows: Wear strapped helmet, then Sit behind Mum, then Wave both hands."}}),
        q("s2-ts-safe-travel-de2", "s2-traffic-signs", 0,
          {"vi":"Dãy ô ghi cách xuống xe buýt cùng bố. Bước nào chưa đúng?","en":"The steps show getting off a bus with Dad. Which step is wrong?"},
          {"vi":"Đứng khi xe chạy","en":"Stand while it moves"},
          [{"vi":"Ngồi yên trên ghế","en":"Stay seated calmly","loi":{"vi":"Khi xe buýt đang chạy trên đường, ngồi yên trên ghế có an toàn không nhỉ?","en":"While the bus is moving along the road, is staying seated safe?"}},
            {"vi":"Nắm tay bố bước xuống","en":"Hold Dad stepping off","loi":{"vi":"Khi xe đã dừng ở trạm, nắm tay người lớn bước xuống có đúng không?","en":"Once the bus has stopped, is holding a grown-up's hand to step off safe?"}}],
          {"vi":"Con chờ xe buýt dừng hẳn mới đứng dậy. Đứng khi xe còn chạy dễ bị ngã.","en":"Wait until the bus has stopped before you stand. You could fall if it is still moving."},
          {"loai":"day","o":[{"vi":"Ngồi yên trên ghế","en":"Stay seated calmly"},{"vi":"Đứng khi xe chạy","en":"Stand while it moves"},{"vi":"Nắm tay bố bước xuống","en":"Hold Dad stepping off"}],"alt":{"vi":"Dãy ba bước nối bằng mũi tên: Ngồi yên trên ghế, rồi Đứng khi xe chạy, rồi Nắm tay bố bước xuống.","en":"Three steps joined by arrows: Stay seated calmly, then Stand while it moves, then Hold Dad stepping off."}}),
        q("s2-ts-safe-travel-tt1", "s2-traffic-signs", 2,
          {"vi":"Hai ông cháu xuống bến thì đò đã hết áo phao. Hai ông cháu nên làm gì?","en":"Granddad and Lan reach the pier, but the boat has no life jackets left. What should they do?"},
          {"vi":"Chờ chuyến có áo phao","en":"Wait for life jackets"},
          [{"vi":"Đi, vì sông hẹp","en":"Go, the river is narrow","loi":{"vi":"Sông hẹp thì nước có nông không? Mình có nhìn thấy đáy sông không nhỉ?","en":"Is a narrow river always shallow? Can you see the bottom?"}},
            {"vi":"Đi, rồi ngồi thật yên","en":"Go and sit very still","loi":{"vi":"Ngồi yên là tốt. Nhưng nếu đò chòng chành thì cái gì giúp mình nổi?","en":"Sitting still is good. But if the boat rocks, what helps you float?"}}],
          {"vi":"Đi đò lúc nào cũng cần mặc áo phao, dù sông rộng hay hẹp. Chờ thêm một chuyến là an toàn.","en":"Always wear a life jacket on a boat, on a wide or narrow river. Waiting is the safe choice."}),
        q("s2-ts-safe-travel-tt2", "s2-traffic-signs", 2,
          {"vi":"Xe buýt đã dừng hẳn, người trên xe đang xuống. Tú bảo mình lên trước cho nhanh. Tú đúng không?","en":"The bus has stopped and people are getting off. Tu says to get on first to be quick. Is Tu right?"},
          {"vi":"Sai, chờ mọi người xuống","en":"No, let people off first"},
          [{"vi":"Đúng, vì xe đã dừng","en":"Yes, the bus has stopped","loi":{"vi":"Cửa xe hẹp. Người lên và người xuống cùng lúc thì chuyện gì xảy ra?","en":"The door is narrow. What happens if people get on and off together?"}},
            {"vi":"Đúng, để có chỗ ngồi","en":"Yes, to get a seat","loi":{"vi":"Người trên xe chưa xuống thì ghế đã trống chưa nhỉ?","en":"Are the seats free before people have got off?"}}],
          {"vi":"Chờ người trên xe xuống hết rồi mình mới lên, không chen lấn nên không ai bị ngã. Tú nói sai.","en":"Let people get off, then get on without pushing, so nobody falls. Tu is wrong."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2BaiMoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);
