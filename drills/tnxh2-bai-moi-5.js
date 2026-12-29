/* Bộ luyện Tự nhiên và Xã hội 2 cho các bài mới, phần 5: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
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

  KL.tnxh2BaiMoi5Drills = [
    {
      id: "tnxh2-bm-nha-sach", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: nhà sạch, phòng ngộ độc","en":"Nature and Society 2 · Practise: a clean, safe home"}, goal: GOAL,
      levels: [
        lv("s2-hs-poison", "Phòng tránh ngộ độc trong nhà", "Preventing poisoning at home"),
        lv("s2-hs-clean", "Giữ nhà sạch và ăn uống an toàn", "Keeping home clean and food safe")
      ],
      questions: [
        q("s2-hs-poison-de1", "s2-home-safety", 1,
          {"vi":"Bảng ghi chỗ cất ba món. Món nào để chưa an toàn?","en":"The table shows where three things are kept. Which is not kept safely?"},
          {"vi":"Nước tẩy","en":"Cleaner"},
          [{"vi":"Túi gạo","en":"Rice bag","loi":{"vi":"Gạo là đồ ăn. Để trên kệ bếp thì có sao không con?","en":"Rice is food. Is the kitchen shelf a bad place for it?"}},
            {"vi":"Hộp thuốc","en":"Medicine box","loi":{"vi":"Con xem lại chỗ cất hộp thuốc. Em bé có mở được không?","en":"Look at where the medicine is. Could a small child open it?"}}],
          {"vi":"Nước tẩy để cạnh bánh dễ bị lấy nhầm. Cần cất riêng, trên cao, có khoá.","en":"A cleaner next to cakes can be taken by mistake. Keep it apart, high and locked."},
          {"loai":"bang","cot":[{"vi":"Món đồ","en":"Item"},{"vi":"Chỗ cất","en":"Place"}],"hang":[[{"vi":"Túi gạo","en":"Rice bag"},{"vi":"Kệ bếp","en":"Kitchen shelf"}],[{"vi":"Nước tẩy","en":"Cleaner"},{"vi":"Cạnh bánh","en":"Next to cakes"}],[{"vi":"Hộp thuốc","en":"Medicine box"},{"vi":"Tủ có khoá","en":"Locked up"}]],"alt":{"vi":"Bảng chỗ cất: túi gạo ở kệ bếp, nước tẩy cạnh bánh, hộp thuốc trong tủ có khoá.","en":"Places: rice bag on the kitchen shelf, cleaner next to cakes, medicine box in a locked cupboard."}}),
        q("s2-hs-poison-de2", "s2-home-safety", 0,
          {"vi":"Bà để quên vỉ thuốc trên bàn, em bé đang chơi gần đó. Con làm gì?","en":"Grandma left her pills on the table, and a toddler is playing nearby. What do you do?"},
          {"vi":"Báo bà cất lên cao","en":"Tell Grandma to put them away"},
          [{"vi":"Để yên vì của bà","en":"Leave them, they are hers","loi":{"vi":"Em bé với tay tới bàn thì chuyện gì có thể xảy ra?","en":"What could happen if the toddler reaches the table?"}},
            {"vi":"Giấu vào hộp đồ chơi","en":"Hide them in the toy box","loi":{"vi":"Hộp đồ chơi là chỗ của ai? Em có hay mở ra không?","en":"Who opens the toy box most often?"}}],
          {"vi":"Em bé dễ tưởng thuốc là kẹo. Báo ngay để bà cất lên cao, có khoá.","en":"A toddler may think pills are sweets. Tell Grandma so she can lock them up high."}),
        q("s2-hs-poison-tt1", "s2-home-safety", 2,
          {"vi":"Nhà có em bé. Chai nước tẩy đậy chặt, để dưới gầm bếp. Đã an toàn chưa?","en":"There is a toddler at home. The cleaner is shut tight under the sink. Is that safe?"},
          {"vi":"Chưa, em bé với tới được","en":"No, the toddler can reach it"},
          [{"vi":"Rồi, nắp đã đậy chặt","en":"Yes, the lid is tight","loi":{"vi":"Em bé có thể vặn hay cắn nắp chai không con nhỉ?","en":"Could a toddler twist or bite the lid?"}},
            {"vi":"Rồi, gầm bếp kín đáo","en":"Yes, it is out of sight","loi":{"vi":"Em bé hay bò và chui vào những chỗ nào trong nhà?","en":"Where do toddlers like to crawl at home?"}}],
          {"vi":"Đậy nắp thôi chưa đủ. Chất tẩy cần cất trên cao, trong tủ có khoá.","en":"A lid is not enough. Cleaners belong up high in a locked cupboard."},
          {"loai":"bang","cot":[{"vi":"Chai nước tẩy","en":"Cleaner bottle"},{"vi":"Đang thế nào","en":"Now"}],"hang":[[{"vi":"Nắp","en":"Lid"},{"vi":"Đậy chặt","en":"Shut tight"}],[{"vi":"Nơi để","en":"Place"},{"vi":"Gầm bếp","en":"Under the sink"}]],"alt":{"vi":"Bảng về chai nước tẩy: nắp đậy chặt, để ở gầm bếp.","en":"Cleaner bottle: lid shut tight, kept under the sink."}}),
        q("s2-hs-poison-tt2", "s2-home-safety", 2,
          {"vi":"Linh nói vitamin kẹo dẻo tốt nên ăn 5 viên cũng được. Linh đúng không?","en":"Linh says gummy vitamins are good, so eating 5 is fine. Is Linh right?"},
          {"vi":"Sai, ăn nhiều có thể hại","en":"No, too many can harm"},
          [{"vi":"Đúng, vitamin luôn tốt","en":"Yes, vitamins are always good","loi":{"vi":"Thứ tốt mà ăn quá nhiều thì còn tốt không con?","en":"Is a good thing still good if you take far too much?"}},
            {"vi":"Đúng, vì giống kẹo dẻo","en":"Yes, they are like sweets","loi":{"vi":"Trông giống kẹo, nhưng người lớn có cất chung với kẹo không?","en":"They look like sweets. But do adults keep them with the sweets?"}}],
          {"vi":"Vitamin cũng như thuốc: chỉ ăn đúng số viên người lớn đưa.","en":"Treat vitamins like medicine: take only the number an adult gives you."},
          {"loai":"bang","cot":[{"vi":"Vitamin kẹo dẻo","en":"Gummy vitamins"},{"vi":"Số viên","en":"Number"}],"hang":[[{"vi":"Nhãn ghi mỗi ngày","en":"Label: each day"},"1"],[{"vi":"Linh định ăn","en":"Linh plans to eat"},"5"]],"alt":{"vi":"Bảng vitamin kẹo dẻo: nhãn ghi mỗi ngày 1 viên, Linh định ăn 5 viên.","en":"Gummy vitamins: the label says 1 each day, Linh plans to eat 5."}}),
        q("s2-hs-clean-de1", "s2-home-safety", 0,
          {"vi":"Bảng ghi ba chỗ trong nhà. Chỗ nào cần làm thêm để đồ ăn được sạch?","en":"The table shows three spots at home. Which one needs work to keep food clean?"},
          {"vi":"Mâm cơm","en":"Food tray"},
          [{"vi":"Bàn học","en":"Study desk","loi":{"vi":"Con xem lại bàn học trong bảng. Bàn đã sạch chưa?","en":"Look at the study desk in the table. Is it clean already?"}},
            {"vi":"Tủ bát","en":"Dish cupboard","loi":{"vi":"Tủ đóng kín thì ruồi và bụi có vào được không?","en":"Can flies and dust get into a closed cupboard?"}}],
          {"vi":"Mâm cơm để hở thì ruồi và bụi bám vào. Con đậy lồng bàn lại nhé.","en":"Flies and dust land on an open tray. Put a food cover over it."},
          {"loai":"bang","cot":[{"vi":"Chỗ","en":"Spot"},{"vi":"Đang thế nào","en":"Now"}],"hang":[[{"vi":"Bàn học","en":"Study desk"},{"vi":"Đã lau sạch","en":"Wiped clean"}],[{"vi":"Tủ bát","en":"Dish cupboard"},{"vi":"Đóng kín","en":"Closed"}],[{"vi":"Mâm cơm","en":"Food tray"},{"vi":"Để hở","en":"Uncovered"}]],"alt":{"vi":"Bảng ba chỗ trong nhà: bàn học đã lau sạch, tủ bát đóng kín, mâm cơm để hở.","en":"Three spots: study desk wiped clean, dish cupboard closed, food tray uncovered."}}),
        q("s2-hs-clean-de2", "s2-home-safety", 1,
          {"vi":"Lau bàn ăn xong, khăn bị bẩn. Việc tiếp theo là gì?","en":"You wiped the table and the cloth got dirty. What comes next?"},
          {"vi":"Giặt khăn rồi phơi khô","en":"Wash the cloth, then dry it"},
          [{"vi":"Vo khăn để góc bếp","en":"Leave it in a wet ball","loi":{"vi":"Khăn ướt, bẩn để lâu thì sẽ có mùi gì con nhỉ?","en":"How does a dirty wet cloth smell after a while?"}},
            {"vi":"Lấy khăn đó lau bát","en":"Wipe the bowls with it","loi":{"vi":"Chất bẩn trên khăn sẽ dính sang đâu?","en":"Where will the dirt on the cloth go?"}}],
          {"vi":"Khăn ẩm và bẩn là chỗ mầm bệnh dễ sinh sôi. Giặt sạch, phơi khô rồi mới dùng tiếp.","en":"Germs grow easily in a damp, dirty cloth. Wash and dry it before using it again."},
          {"loai":"day","o":[{"vi":"Ăn xong","en":"Finish eating"},{"vi":"Lau bàn ăn","en":"Wipe the table"},{"vi":"Khăn bị bẩn","en":"Cloth is dirty"},{"vi":"…","en":"…"}],"alt":{"vi":"Dãy bốn ô: ăn xong, lau bàn ăn, khăn bị bẩn, ô trống.","en":"Four boxes: finish eating, wipe the table, cloth is dirty, blank."}}),
        q("s2-hs-clean-tt1", "s2-home-safety", 1,
          {"vi":"Con dọn bếp cùng bà. Nhìn bảng, việc nào cần làm ngay?","en":"You tidy the kitchen with Grandma. Look at the table. What needs doing now?"},
          {"vi":"Đổ rác bếp gọn gàng","en":"Empty the kitchen bin"},
          [{"vi":"Mở nắp đĩa cá ra","en":"Uncover the fish","loi":{"vi":"Đĩa thức ăn đang đậy kín mà mở ra thì ruồi và bụi có vào không?","en":"If you uncover covered food, can flies and dust get in?"}},
            {"vi":"Để rác đó mai mới đổ","en":"Leave the bin until tomorrow","loi":{"vi":"Thùng rác đầy tràn để lâu trong bếp dễ sinh ra điều gì con nhỉ?","en":"What can an overflowing kitchen bin attract if left overnight?"}}],
          {"vi":"Thùng rác đầy tràn dễ thu hút ruồi bọ và mầm bệnh nên cần bỏ rác gọn ngay.","en":"An overflowing bin attracts flies and germs, so it should be emptied at once."},
          {"loai":"bang","cot":[{"vi":"Trong bếp","en":"In kitchen"},{"vi":"Tình trạng","en":"State"}],"hang":[[{"vi":"Rác bếp","en":"Bin"},{"vi":"Đầy tràn","en":"Full"}],[{"vi":"Đĩa cá","en":"Fish"},{"vi":"Đậy kín","en":"Covered"}],[{"vi":"Mặt bàn","en":"Table"},{"vi":"Lau khô","en":"Wiped"}]],"alt":{"vi":"Bảng 2 cột Trong bếp và Tình trạng: Rác bếp đầy tràn, Đĩa cá đậy kín, Mặt bàn lau khô.","en":"Table of In kitchen and State: Bin full, Fish covered, Table wiped."}}),
        q("s2-hs-clean-tt2", "s2-home-safety", 0,
          {"vi":"Trời bỗng nóng và ẩm hơn. Thức ăn để ngoài bàn sẽ thế nào?","en":"The weather turns hot and damp. What happens to food left on the table?"},
          {"vi":"Nhanh bị ôi thiu hơn","en":"Goes bad much faster"},
          [{"vi":"Lâu hỏng hơn trời mát","en":"Stays fresh much longer","loi":{"vi":"Ngày nắng nóng, đồ ăn để ngoài bàn thường nhanh hỏng hay lâu hỏng?","en":"On a hot day, does food left on the table spoil faster or slower?"}},
            {"vi":"Không đổi gì cả","en":"Stays just the same","loi":{"vi":"Trời nóng ẩm có làm mầm bệnh trong thức ăn sinh sôi nhanh hơn không?","en":"Does hot, damp weather make germs in food grow faster?"}}],
          {"vi":"Trời nóng ẩm làm thức ăn nhanh ôi thiu hơn, nên càng cần đậy kín và cất gọn.","en":"Hot, damp weather makes food spoil faster, so cover and store it carefully."})
      ]
    },
    {
      id: "tnxh2-bm-su-kien", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: sự kiện ở trường","en":"Nature and Society 2 · Practise: school events"}, goal: GOAL,
      levels: [
        lv("s2-ev-purpose", "Biết mục đích sự kiện và việc cần chuẩn bị", "Knowing what events are for and what to prepare"),
        lv("s2-ev-safety", "Giữ an toàn khi dự sự kiện đông người", "Staying safe at busy events")
      ],
      questions: [
        q("s2-ev-purpose-de1", "s2-school-events", 2,
          {"vi":"Trường góp sách vở cho các bạn vùng lũ. Việc này để làm gì?","en":"The school collects books for children hit by a flood. What is it for?"},
          {"vi":"Giúp các bạn có đồ học","en":"To help them keep learning"},
          [{"vi":"Dọn bớt đồ cũ ở nhà","en":"To clear out old things","loi":{"vi":"Các bạn vùng lũ có dùng được sách rách, vở hết giấy không?","en":"Could those children use torn books or full notebooks?"}},
            {"vi":"Thi xem ai góp nhiều","en":"To see who gives most","loi":{"vi":"Bạn góp một quyển và bạn góp mười quyển, ai cũng giúp được chứ?","en":"One child gives one book, another gives ten. Do both help?"}}],
          {"vi":"Góp sách vở là để giúp bạn. Nên chọn đồ còn dùng tốt, góp vừa sức.","en":"We give books to help others. Choose good ones and give what you can."}),
        q("s2-ev-purpose-de2", "s2-school-events", 2,
          {"vi":"Lớp trồng cây và dọn dụng cụ xong. Những tuần sau cần làm gì?","en":"The class planted a tree and tidied up. What is needed in the next weeks?"},
          {"vi":"Chia nhau tưới cây","en":"Take turns watering it"},
          [{"vi":"Nhổ lên xem rễ","en":"Pull it up to see the roots","loi":{"vi":"Cây mới trồng mà bị nhổ lên thì rễ sẽ ra sao?","en":"What happens to the roots of a new tree if you pull it up?"}},
            {"vi":"Để cây tự sống","en":"Leave it on its own","loi":{"vi":"Mấy ngày nắng không mưa, cây mới trồng lấy nước ở đâu?","en":"On dry sunny days, where does a new tree get water?"}}],
          {"vi":"Cây mới trồng rễ còn yếu, cần tưới nước và chăm sóc thì mới lớn.","en":"A new tree has weak roots, so it needs water and care to grow."},
          {"loai":"day","o":[{"vi":"Trồng cây","en":"Plant a tree"},{"vi":"Dọn dụng cụ","en":"Put tools away"},{"vi":"Tuần sau","en":"Next week"},{"vi":"…","en":"…"}],"alt":{"vi":"Dãy bốn ô: trồng cây, dọn dụng cụ, tuần sau, ô trống.","en":"Four boxes: plant a tree, put tools away, next week, blank."}}),
        q("s2-ev-purpose-tt1", "s2-school-events", 0,
          {"vi":"Lan viết chữ đẹp, nhưng giọng nói rất nhỏ. Việc nào hợp với Lan?","en":"Lan has neat handwriting but a very soft voice. Which job suits Lan?"},
          {"vi":"Viết biển tên","en":"Write the signs"},
          [{"vi":"Đón khách","en":"Welcome visitors","loi":{"vi":"Con xem bảng: việc này cần giọng nói thế nào?","en":"Look at the table: what kind of voice does this job need?"}},
            {"vi":"Khiêng bàn","en":"Carry tables","loi":{"vi":"Con xem bảng: việc này dành cho ai?","en":"Look at the table: who is this job for?"}}],
          {"vi":"Viết biển tên cần chữ đẹp nên hợp với Lan. Mỗi bạn góp một việc vừa sức.","en":"Signs need neat writing, so that suits Lan. Everyone gives what they can."},
          {"loai":"bang","cot":[{"vi":"Việc ở hội sách","en":"Book fair job"},{"vi":"Cần","en":"Needs"}],"hang":[[{"vi":"Đón khách","en":"Welcome visitors"},{"vi":"Giọng nói to","en":"A loud voice"}],[{"vi":"Viết biển tên","en":"Write the signs"},{"vi":"Chữ đẹp","en":"Neat writing"}],[{"vi":"Khiêng bàn","en":"Carry tables"},{"vi":"Người lớn","en":"An adult"}]],"alt":{"vi":"Bảng việc ở hội sách: đón khách cần giọng nói to, viết biển tên cần chữ đẹp, khiêng bàn cần người lớn.","en":"Book fair jobs: welcoming visitors needs a loud voice, writing signs needs neat writing, carrying tables needs an adult."}}),
        q("s2-ev-purpose-tt2", "s2-school-events", 1,
          {"vi":"Nam nói góp một quyển truyện thì ít quá, không tính là tham gia. Nam đúng không?","en":"Nam says giving just one book is too little to count. Is Nam right?"},
          {"vi":"Sai, góp ít vẫn quý","en":"No, a little still counts"},
          [{"vi":"Đúng, phải góp nhiều","en":"Yes, you must give a lot","loi":{"vi":"Cả lớp mỗi bạn góp một quyển thì được nhiều hay ít?","en":"If everyone in class gives one book, is that many or few?"}},
            {"vi":"Đúng, để người lớn góp","en":"Yes, leave it to adults","loi":{"vi":"Quyển truyện con đọc xong có làm bạn khác vui không?","en":"Could a book you have finished make someone else happy?"}}],
          {"vi":"Mỗi bạn một quyển, cả lớp có cả chồng sách. Góp vừa sức là đã tham gia.","en":"One book each makes a big pile. Giving what you can is taking part."}),
        q("s2-ev-safety-de1", "s2-school-events", 1,
          {"vi":"Ba tổ vào hội trường như bảng. Tổ nào đi chưa an toàn?","en":"Three teams enter the hall as in the table. Which team is not being safe?"},
          {"vi":"Tổ 3","en":"Team 3"},
          [{"vi":"Tổ 1","en":"Team 1","loi":{"vi":"Đi thành hàng thì có ai bị xô đẩy không con?","en":"Does anyone get pushed when children walk in a line?"}},
            {"vi":"Tổ 2","en":"Team 2","loi":{"vi":"Có cô đi cùng thì các bạn dễ lạc hay khó lạc hơn?","en":"With a teacher beside them, is it easier or harder to get lost?"}}],
          {"vi":"Tổ 3 chen ở cửa hẹp dễ xô ngã; cần xếp hàng gọn và đi lần lượt.","en":"Team 3 is pushing at the door, which can cause falls; queue neatly instead."},
          {"loai":"bang","cot":[{"vi":"Nhóm bạn","en":"Team"},{"vi":"Cách đi","en":"Way"}],"hang":[[{"vi":"Tổ 1","en":"Team 1"},{"vi":"Xếp hàng","en":"In line"}],[{"vi":"Tổ 2","en":"Team 2"},{"vi":"Đi theo cô","en":"With a teacher"}],[{"vi":"Tổ 3","en":"Team 3"},{"vi":"Chen ở cửa","en":"Pushing in"}]],"alt":{"vi":"Bảng 2 cột Nhóm bạn và Cách đi: Tổ 1 xếp hàng, Tổ 2 đi theo cô, Tổ 3 chen ở cửa.","en":"Table of Team and Way: Team 1 in line, Team 2 with a teacher, Team 3 pushing in at the door."}}),
        q("s2-ev-safety-de2", "s2-school-events", 0,
          {"vi":"Tan buổi văn nghệ, cả lớp đi xuống cầu thang thế nào cho an toàn?","en":"After the school show, how should the class go down the stairs safely?"},
          {"vi":"Đi chậm từng bậc, không đẩy","en":"Walk slowly, do not push"},
          [{"vi":"Chạy thật nhanh ra trước","en":"Run fast to get ahead","loi":{"vi":"Chạy nhanh trên cầu thang đông người dễ xảy ra chuyện gì con nhỉ?","en":"What can happen if you run on busy stairs?"}},
            {"vi":"Nhảy cách bậc cho mau xuống","en":"Skip steps to get down fast","loi":{"vi":"Nhảy cách bậc khi nhiều bạn đi cùng có dễ bị vấp ngã không?","en":"Can skipping steps in a crowd make someone trip and fall?"}}],
          {"vi":"Ở cầu thang đông người, đi chậm từng bậc theo hàng và không xô đẩy.","en":"On busy stairs, walk slowly one step at a time in line without pushing."},
          {"loai":"day","o":[{"vi":"Tan buổi lễ văn nghệ","en":"School show finishes"},{"vi":"Xếp hàng theo lớp","en":"Line up by class"},{"vi":"…","en":"…"}],"alt":{"vi":"Dãy 3 ô: Tan buổi lễ văn nghệ, Xếp hàng theo lớp, ô dấu ba chấm.","en":"Three boxes: School show finishes, Line up by class, dot box."}}),
        q("s2-ev-safety-tt1", "s2-school-events", 2,
          {"vi":"Ở buổi diễn văn nghệ, bạn ngồi sau bị che tầm nhìn. Con nên làm gì?","en":"At the school show, a classmate behind you cannot see. What should you do?"},
          {"vi":"Ngồi gọn đúng hàng ghế","en":"Sit neatly in your row"},
          [{"vi":"Bảo bạn đứng lên xem","en":"Tell them to stand up","loi":{"vi":"Bạn đứng lên thì những người ngồi sau nữa có thấy không?","en":"If they stand up, can the people further back still see?"}},
            {"vi":"Chạy chen lên sát sân khấu","en":"Push up to the stage front","loi":{"vi":"Nếu ai cũng chạy lên sát sân khấu thì ở đó sẽ ra sao?","en":"What would it be like near the stage if everyone ran there?"}}],
          {"vi":"Ngồi gọn đúng hàng ghế vừa an toàn cho mình vừa để bạn ngồi sau xem được.","en":"Sitting neatly in your row keeps you safe and lets classmates behind see."}),
        q("s2-ev-safety-tt2", "s2-school-events", 2,
          {"vi":"Dây điện của loa nằm ngang lối đi. Hưng nhảy qua rồi đi tiếp. Vậy đã đủ chưa?","en":"A speaker cable lies across the path. Hung jumps over and walks on. Is that enough?"},
          {"vi":"Chưa, cần báo thầy cô","en":"No, tell a teacher"},
          [{"vi":"Rồi, nhảy qua là xong","en":"Yes, just jump over it","loi":{"vi":"Các bạn đi sau không nhìn thấy dây thì sao con?","en":"What about the children behind who do not see the cable?"}},
            {"vi":"Chưa, nên tự kéo dây","en":"No, pull the cable away","loi":{"vi":"Trẻ em có nên tự cầm vào dây điện không con nhỉ?","en":"Should children touch electric cables by themselves?"}}],
          {"vi":"Người đi sau có thể vấp ngã. Con báo thầy cô xử lí, không tự chạm vào dây điện.","en":"Others may trip. Tell a teacher, and do not touch the cable yourself."},
          {"loai":"day","o":[{"vi":"Dây điện ngang lối","en":"Cable on the path"},{"vi":"Hưng nhảy qua","en":"Hung jumps over"},{"vi":"…","en":"…"}],"alt":{"vi":"Dãy ba ô: dây điện ngang lối, Hưng nhảy qua, ô trống.","en":"Three boxes: cable on the path, Hung jumps over, blank."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2BaiMoi5Drills };
})(typeof window === 'undefined' ? globalThis : window);
