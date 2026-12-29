/* Bộ luyện Tự nhiên và Xã hội 2 tìm chỗ nhầm và đổi một dữ kiện, phần 4: 6 kĩ năng, mỗi kĩ năng thêm 4 câu (tt5 bài của bạn đúng chưa, tt6 đổi một điều, tt7 nghĩ ngược, tt8 đời thực).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh2-tim-loi-4.test.js.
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

  var KIND = { tt5: 'explain', tt6: 'what-if', tt7: 'compute', tt8: 'real-world' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: xem bài của bạn, đổi một điều, nghĩ ngược và gặp ngoài đời.', en: 'Four questions per skill: check a friend’s work, change one thing, think backwards, and real life.' };

  KL.tnxh2TimLoi4Drills = [
    {
      id: "tnxh2-tl-gia-dinh", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: gia đình và công việc","en":"Nature and Society 2 · Spot the slip, change one thing: family and work"}, goal: GOAL,
      levels: [
        lv("s2-fw-generations", "Nhận ra các thế hệ trên sơ đồ gia đình", "Spotting generations on a family tree"),
        lv("s2-fw-work-share", "Quý trọng mọi công việc và chia sẻ việc nhà", "Valuing all helpful work and sharing chores")
      ],
      questions: [
        q("s2-fw-generations-tt5", "s2-family-work", 0,
          {"vi":"An xếp mọi người lên sơ đồ gia đình như hình. An xếp đúng chưa?","en":"An puts people on a family tree as shown. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Bố mẹ của anh và bố mẹ của em có phải là một không?","en":"Do the older child and the younger child have the same parents?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Ông và bà cùng là bố mẹ của ai?","en":"Whose parents are Grandpa and Grandma?"}}],
          {"vi":"Hai anh em cùng bố mẹ nên cùng thế hệ, dù cách nhau nhiều tuổi.","en":"Children of the same parents are one generation, even many years apart."},
          {"loai":"day","o":[{"vi":"1) Bố, mẹ: một hàng","en":"1) Mum, Dad: one row"},{"vi":"2) Anh 20, em 5: hai hàng","en":"2) Siblings 20, 5: 2 rows"},{"vi":"3) Ông, bà: một hàng","en":"3) Grandparents: one row"}],"alt":{"vi":"Ba ô: 1) Bố, mẹ: một hàng. 2) Anh 20 tuổi, em 5 tuổi: hai hàng. 3) Ông, bà: một hàng.","en":"Three boxes: 1) Mum, Dad: one row. 2) Two children aged 20 and 5: two rows. 3) Grandparents: one row."}}),
        q("s2-fw-generations-tt6", "s2-family-work", 1,
          {"vi":"Nhà Na có ông bà, bố mẹ và Na. Ông bà chuyển về quê ở. Nhà còn mấy thế hệ?","en":"Na lives with grandparents and parents. The grandparents move to the country. How many generations are left?"},
          {"vi":"2 thế hệ","en":"2 generations"},
          [{"vi":"3 thế hệ","en":"3 generations","loi":{"vi":"Con xoá hàng của ông bà trên sơ đồ rồi đếm lại nhé.","en":"Rub out the grandparents’ row and count again."}},
            {"vi":"1 thế hệ","en":"1 generation","loi":{"vi":"Na và bố mẹ có đứng chung một hàng không?","en":"Are Na and the parents in the same row?"}}],
          {"vi":"Bớt cả hàng ông bà, còn hàng bố mẹ và hàng của Na.","en":"The grandparents’ row is gone. The parents’ row and Na’s row are left."}),
        q("s2-fw-generations-tt7", "s2-family-work", 2,
          {"vi":"Bác là chị của bố. Trên sơ đồ, con của bác ở cùng hàng với ai?","en":"Your aunt is Dad’s older sister. On the family tree, whose row is her child in?"},
          {"vi":"Với con","en":"With you"},
          [{"vi":"Với bố","en":"With Dad","loi":{"vi":"Bác và bố ở hàng nào? Con của bác thì ở trên hay ở dưới hàng ấy?","en":"Which row are Dad and your aunt in? Is her child above or below it?"}},
            {"vi":"Với ông bà","en":"With grandparents","loi":{"vi":"Ông bà gọi con của bác là con hay là cháu?","en":"Do your grandparents call her child their child or grandchild?"}}],
          {"vi":"Bác cùng hàng với bố, nên con của bác cùng hàng với con, dù hơn tuổi hay kém tuổi.","en":"Your aunt is in Dad’s row, so her child is in yours, older or younger."}),
        q("s2-fw-generations-tt8", "s2-family-work", 0,
          {"vi":"Bi sống cùng bà ngoại và dì, em gái của mẹ. Bi vẽ sơ đồ nhà mình mấy hàng?","en":"Bi lives with Grandma and an aunt, Mum’s younger sister. How many rows are on Bi’s family tree?"},
          {"vi":"3 hàng","en":"3 rows"},
          [{"vi":"2 hàng","en":"2 rows","loi":{"vi":"Dì là con của ai? Dì ở trên hay ở dưới người ấy?","en":"Whose child is the aunt? Is she above or below that person?"}},
            {"vi":"1 hàng","en":"1 row","loi":{"vi":"Bà, dì và Bi có cùng một thế hệ không?","en":"Are Grandma, the aunt and Bi one generation?"}}],
          {"vi":"Bà một hàng, dì là con của bà một hàng, Bi là cháu một hàng.","en":"Grandma is one row, the aunt, her child, is the next, and Bi is the third."}),
        q("s2-fw-work-share-tt5", "s2-family-work", 1,
          {"vi":"Chi nghĩ về việc nhà như hình. Chi nghĩ đúng chưa?","en":"Chi thinks about housework as shown. Is it right?"},
          {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Ai ăn cơm, ai mặc áo sạch? Vậy những ai nên góp tay?","en":"Who eats the meals and wears the clean clothes? So who should help?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con có làm được việc gì nhỏ mà cả nhà cần không?","en":"Is there a small job you can do that the family needs?"}}],
          {"vi":"Cả nhà cùng dùng thì cả nhà cùng làm, mỗi người một việc vừa sức.","en":"The whole family shares the home, so everyone does a job that suits them."},
          {"loai":"day","o":[{"vi":"1) Việc nhà là của mẹ","en":"1) Housework is Mum’s job"},{"vi":"2) Trẻ em cũng góp tay","en":"2) Children can help too"},{"vi":"3) Người ốm thì được nghỉ","en":"3) If ill, you rest"}],"alt":{"vi":"Ba ô: 1) Việc nhà là của mẹ. 2) Trẻ em cũng góp được một tay. 3) Người ốm thì nghỉ.","en":"Three boxes: 1) Housework is Mum’s job. 2) Children can help too. 3) If you are ill, you rest."}}),
        q("s2-fw-work-share-tt6", "s2-family-work", 2,
          {"vi":"Mọi hôm chị rửa bát sau bữa tối. Nay chị đau tay. Ai rửa thay chị thì hợp nhất?","en":"Your sister washes up every evening. Today her hand hurts. Who is best to do it instead?"},
          {"vi":"Anh Nam","en":"Nam"},
          [{"vi":"Bố","en":"Dad","loi":{"vi":"Lúc ăn tối xong, bố có ở nhà không?","en":"Is Dad at home after dinner?"}},
            {"vi":"Bé Bin","en":"Bin","loi":{"vi":"Bé 3 tuổi cầm bát nặng, trơn thì dễ xảy ra chuyện gì?","en":"What may happen when a 3-year-old holds heavy, slippery bowls?"}}],
          {"vi":"Anh Nam rảnh và đủ lớn. Người này đau thì người khác đỡ một tay.","en":"Nam is free and old enough. When one person is hurt, another helps."},
          {"loai":"bang","cot":[{"vi":"Người","en":"Person"},{"vi":"Tuổi","en":"Age"},{"vi":"Tối nay","en":"Tonight"}],"hang":[[{"vi":"Bố","en":"Dad"},"40",{"vi":"đi làm","en":"at work"}],[{"vi":"bé Bin","en":"Bin"},"3",{"vi":"đang chơi","en":"playing"}],[{"vi":"anh Nam","en":"Nam"},"14",{"vi":"đọc truyện","en":"reading"}]],"alt":{"vi":"Bảng ba người tối nay: Bố đang đi làm; bé Bin 3 tuổi đang chơi; anh Nam 14 tuổi đang đọc truyện.","en":"Three people tonight: Dad is at work; Bin, aged 3, is playing; Nam, aged 14, is reading."}}),
        q("s2-fw-work-share-tt7", "s2-family-work", 0,
          {"vi":"Bánh đã nướng xong mà tiệm ở chợ vẫn chưa có bánh bán. Đang thiếu người làm việc gì?","en":"The bread is baked, but the market shop still has none to sell. Whose work is missing?"},
          {"vi":"Người chở bánh","en":"The delivery driver"},
          [{"vi":"Người nướng bánh","en":"The baker","loi":{"vi":"Bánh đã chín chưa? Vậy việc này xong hay chưa?","en":"Is the bread baked? So is this job done or not?"}},
            {"vi":"Người mua bánh","en":"The customer","loi":{"vi":"Tiệm chưa có bánh thì khách mua được gì?","en":"If the shop has no bread, what can people buy?"}}],
          {"vi":"Bánh cần có người chở từ lò tới tiệm. Thiếu một việc là cả phố phải chờ.","en":"Someone must bring the bread to the shop. If one job is missing, everyone waits."}),
        q("s2-fw-work-share-tt8", "s2-family-work", 1,
          {"vi":"Cái cốc bị vỡ. Làm sao để người gom rác không bị đứt tay?","en":"A glass is broken. How can we keep the rubbish collector from getting cut?"},
          {"vi":"Người lớn gói kĩ lại","en":"An adult wraps it well"},
          [{"vi":"Bỏ luôn vào túi rác","en":"Drop it in the bag","loi":{"vi":"Người gom rác xách túi lên. Mảnh cốc có chọc ra ngoài được không?","en":"The collector lifts the bag. Could a sharp piece poke out?"}},
            {"vi":"Con nhặt rồi gói lại","en":"You pick it up and wrap it","loi":{"vi":"Mảnh cốc rất sắc. Ai nên là người cầm nó?","en":"The pieces are very sharp. Who should handle them?"}}],
          {"vi":"Người lớn gói mảnh vỡ thật kĩ. Mình nghĩ cho người gom rác là quý việc của họ.","en":"An adult wraps the pieces well. Caring about collectors shows we value their work."})
      ]
    },
    {
      id: "tnxh2-tl-su-kien", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: sự kiện ở trường","en":"Nature and Society 2 · Spot the slip, change one thing: school events"}, goal: GOAL,
      levels: [
        lv("s2-ev-purpose", "Biết mục đích sự kiện và việc cần chuẩn bị", "Knowing what events are for and what to prepare"),
        lv("s2-ev-safety", "Giữ an toàn khi dự sự kiện đông người", "Staying safe at busy events")
      ],
      questions: [
        q("s2-ev-purpose-tt5", "s2-school-events", 2,
          {"vi":"Nam kể việc tổ mình làm trong ngày trồng cây, như hình. Tổ Nam làm đúng chưa?","en":"Nam tells what the group did on tree-planting day, as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Sáng mai lớp khác cần xẻng thì tìm ở đâu?","en":"If another class needs the spades tomorrow, where will they look?"}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Tới nơi mới đi tìm cây và xẻng thì sao?","en":"What if you only look for trees and spades when you get there?"}}],
          {"vi":"Xong việc còn phải rửa xẻng, cất đồ. Dọn dẹp cũng là một phần của ngày hội.","en":"When it is done, clean and put away the spades. Tidying up is part of the day."},
          {"loai":"day","o":[{"vi":"1) Hôm trước đếm đủ xẻng","en":"1) Count spades day before"},{"vi":"2) Trồng xong thì tưới","en":"2) Plant, then water"},{"vi":"3) Để xẻng ngoài vườn, về","en":"3) Leave spades outside, go"}],"alt":{"vi":"Ba ô: 1) Hôm trước đếm đủ xẻng. 2) Trồng xong thì tưới. 3) Để xẻng ngoài vườn rồi về.","en":"Three boxes: 1) Count the spades the day before. 2) Water the trees after planting. 3) Leave the spades outside and go."}}),
        q("s2-ev-purpose-tt6", "s2-school-events", 0,
          {"vi":"Lớp định mở hội thi hát, nay đổi thành hội thi vẽ. Thứ nào không cần nữa?","en":"The class planned a singing contest. Now it is a drawing contest. What is no longer needed?"},
          {"vi":"Micrô","en":"A microphone"},
          [{"vi":"Bàn ghế","en":"Tables and chairs","loi":{"vi":"Các bạn dự thi ngồi vẽ ở đâu?","en":"Where will the children sit to draw?"}},
            {"vi":"Phần thưởng","en":"Prizes","loi":{"vi":"Thi vẽ xong có bạn được khen không?","en":"Will anyone be praised after the drawing contest?"}}],
          {"vi":"Thi vẽ không cần hát to cho cả sân nghe. Bàn ghế và phần thưởng thì vẫn cần.","en":"Nobody needs to sing out loud. Tables, chairs and prizes are still needed."}),
        q("s2-ev-purpose-tt7", "s2-school-events", 1,
          {"vi":"Trường cân giấy vụn, vỏ chai của các lớp rồi chở tới nhà máy. Sự kiện này để làm gì?","en":"The school weighs each class’s waste paper and bottles, then sends them to a factory. What is it for?"},
          {"vi":"Để làm ra đồ mới","en":"To make new things"},
          [{"vi":"Để tập cân đồ vật","en":"To practise weighing","loi":{"vi":"Nếu chỉ tập cân thì cần chở tới nhà máy không?","en":"If it were only weighing, why send it to a factory?"}},
            {"vi":"Để sân trường đông vui","en":"To fill the playground","loi":{"vi":"Giấy vụn, vỏ chai đi tiếp tới đâu?","en":"Where do the paper and bottles go next?"}}],
          {"vi":"Nhà máy biến giấy cũ, chai cũ thành đồ dùng được, nên bớt rác thải.","en":"The factory turns old paper and bottles into useful things, so there is less waste."}),
        q("s2-ev-purpose-tt8", "s2-school-events", 2,
          {"vi":"Hội sách mở cửa lúc 8 giờ. Con nhận việc dán biển chỉ lối vào. Con dán lúc nào?","en":"The book fair opens at 8 o’clock. Your job is to put up the sign to the entrance. When?"},
          {"vi":"Trước 8 giờ","en":"Before 8 o’clock"},
          [{"vi":"Khi khách đã vào đông","en":"When it is full","loi":{"vi":"Khách vào hết rồi thì ai còn cần nhìn biển?","en":"Once everyone is in, who still needs the sign?"}},
            {"vi":"Khi hội sách tan","en":"When the fair ends","loi":{"vi":"Lúc tan hội, mọi người đi vào hay đi ra?","en":"When the fair ends, are people going in or out?"}}],
          {"vi":"Biển giúp khách tìm lối vào, nên phải có sẵn trước giờ mở cửa.","en":"The sign helps people find the way in, so it must be up before opening."}),
        q("s2-ev-safety-tt5", "s2-school-events", 1,
          {"vi":"Tan buổi lễ, sân rất đông. Chi làm như hình. Chi làm đúng chưa?","en":"The ceremony ends and the yard is crowded. Chi does as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Phía trước đang ùn, nếu cứ bước tới thì chạm vào ai?","en":"It is packed in front. If you keep walking, who will you bump into?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Xe lăn cần lối rộng hay lối hẹp hơn người đi bộ?","en":"Does a wheelchair need a wider or a narrower way than a walker?"}}],
          {"vi":"Dừng khi đông, chừa lối cho xe lăn, nhìn theo cô giáo: cả ba đều giữ an toàn.","en":"Stopping, leaving room and watching the teacher all keep people safe."},
          {"loai":"day","o":[{"vi":"1) Phía trước ùn thì dừng","en":"1) Packed in front: stop"},{"vi":"2) Chừa lối cho xe lăn","en":"2) Make way: wheelchair"},{"vi":"3) Luôn nhìn thấy cô giáo","en":"3) Keep teacher in sight"}],"alt":{"vi":"Ba ô: 1) Phía trước ùn thì dừng. 2) Chừa lối cho xe lăn. 3) Luôn nhìn thấy cô giáo.","en":"Three boxes: 1) Stop when it is packed in front. 2) Leave room for a wheelchair. 3) Keep the teacher in sight."}}),
        q("s2-ev-safety-tt6", "s2-school-events", 0,
          {"vi":"Mọi hôm lớp ra bằng cửa 1 cho gần. Hôm nay ba cửa như bảng. Lớp nên ra cửa nào?","en":"The class usually leaves by door 1, the nearest. Today the doors are as in the table. Which is best?"},
          {"vi":"Cửa 3","en":"Door 3"},
          [{"vi":"Cửa 1","en":"Door 1","loi":{"vi":"Cả lớp đi vào chỗ đang chật thì dễ xảy ra chuyện gì?","en":"What may happen if the whole class joins a packed place?"}},
            {"vi":"Cửa 2","en":"Door 2","loi":{"vi":"Con xem cả hai cột rồi hãy chọn nhé.","en":"Look at both columns before you choose."}}],
          {"vi":"Cửa 3 vừa vắng vừa khô. Đi xa thêm một chút mà không chen, không trượt.","en":"Door 3 is both quiet and dry. A little farther, but no pushing or slipping."},
          {"loai":"bang","cot":[{"vi":"Cửa","en":"Door"},{"vi":"Người","en":"People"},{"vi":"Sàn","en":"Floor"}],"hang":[["1",{"vi":"đông","en":"crowded"},{"vi":"khô","en":"dry"}],["2",{"vi":"vắng","en":"quiet"},{"vi":"ướt","en":"wet"}],["3",{"vi":"vắng","en":"quiet"},{"vi":"khô","en":"dry"}]],"alt":{"vi":"Bảng ba cửa: cửa 1 đông người, sàn khô; cửa 2 vắng người, sàn ướt; cửa 3 vắng người, sàn khô.","en":"Three doors: door 1 crowded, dry floor; door 2 quiet, wet floor; door 3 quiet, dry floor."}}),
        q("s2-ev-safety-tt7", "s2-school-events", 2,
          {"vi":"Lớp đi hội có 30 bạn. Trên xe có 27 bạn, 2 bạn đang đi cùng cô. Còn phải tìm mấy bạn?","en":"30 children went to the fair. 27 are on the bus and 2 are with the teacher. How many are still missing?"},
          {"vi":"1 bạn","en":"1 child"},
          [{"vi":"3 bạn","en":"3 children","loi":{"vi":"Hai bạn đang đi cùng cô có bị lạc không?","en":"Are the two with the teacher lost?"}},
            {"vi":"Không thiếu bạn nào","en":"No one is missing","loi":{"vi":"Con cộng các bạn đã thấy rồi so với 30 nhé.","en":"Add up the children you know about and compare with 30."}}],
          {"vi":"27 thêm 2 là 29 bạn. 30 trừ 29 còn 1 bạn, phải tìm rồi xe mới chạy.","en":"27 and 2 make 29. 30 take away 29 leaves 1 to find before the bus goes."}),
        q("s2-ev-safety-tt8", "s2-school-events", 1,
          {"vi":"Đang xem văn nghệ ở sân trường đông người, con cần đi vệ sinh. Con làm gì?","en":"You are watching a show in a crowded school yard and need the toilet. What do you do?"},
          {"vi":"Báo cô rồi mới đi","en":"Tell the teacher, then go"},
          [{"vi":"Tự đi rồi về ngay","en":"Go alone and hurry back","loi":{"vi":"Cô đếm thấy thiếu một bạn thì cô biết con ở đâu không?","en":"If the teacher counts one missing, will they know where you are?"}},
            {"vi":"Cố chờ tới hết buổi","en":"Hold it until the end","loi":{"vi":"Nhịn lâu như thế thì bụng con thấy thế nào?","en":"How does your tummy feel if you hold on that long?"}}],
          {"vi":"Báo cô để cô biết con ở đâu và nhờ người đi cùng.","en":"Tell the teacher so they know where you are and can send someone with you."})
      ]
    },
    {
      id: "tnxh2-tl-giu-noi-song", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: giữ nơi sống của cây và con vật","en":"Nature and Society 2 · Spot the slip, change one thing: caring for habitats"}, goal: GOAL,
      levels: [
        lv("s2-hc-impact", "Nhận ra việc làm hại hay giữ nơi sống", "Telling what harms or helps habitats"),
        lv("s2-hc-action", "Chọn việc làm đúng cho cây và con vật", "Choosing the right thing to do for plants and animals")
      ],
      questions: [
        q("s2-hc-impact-tt5", "s2-habitat-care", 0,
          {"vi":"Người ta nhổ hết cỏ ven hồ cho gọn. Tú nghĩ như hình. Tú nghĩ đúng chưa?","en":"People pull out all the plants at the edge of a lake. Tu thinks as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Rễ cỏ đang làm gì với đất ở bờ hồ?","en":"What are the roots doing to the soil at the edge?"}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Khi có người tới gần, ếch thường nhảy vào đâu?","en":"When someone comes near, where do frogs jump?"}}],
          {"vi":"Rễ cỏ giữ đất. Mất cỏ thì bờ hồ dễ lở, con vật nhỏ cũng mất chỗ trú.","en":"Roots hold the soil. Without plants the bank crumbles and small animals lose shelter."},
          {"loai":"day","o":[{"vi":"1) Ếch mất chỗ nấp","en":"1) Frogs lose cover"},{"vi":"2) Cá con mất chỗ trú","en":"2) Baby fish lose shelter"},{"vi":"3) Bờ hồ chắc hơn","en":"3) The bank gets firmer"}],"alt":{"vi":"Ba ô: 1) Ếch mất chỗ nấp. 2) Cá con mất chỗ trú. 3) Bờ hồ chắc hơn.","en":"Three boxes: 1) Frogs lose their hiding place. 2) Baby fish lose shelter. 3) The bank gets firmer."}}),
        q("s2-hc-impact-tt6", "s2-habitat-care", 2,
          {"vi":"Con suối vốn trong. Hôm nay có người đổ nước bẩn ở đầu suối. Cá ở cuối suối thì sao?","en":"The stream was clear. Today someone pours dirty water in at the top. What about fish at the bottom?"},
          {"vi":"Cũng gặp nước bẩn","en":"They get dirty water too"},
          [{"vi":"Không sao vì ở xa","en":"Fine, they are far away","loi":{"vi":"Thả một chiếc lá ở đầu suối. Lát sau lá ở đâu?","en":"Drop a leaf in at the top. Where is it later?"}},
            {"vi":"Có thêm thức ăn","en":"They get more food","loi":{"vi":"Nước rửa có xà phòng thì cá ăn được không?","en":"Can fish eat soapy water?"}}],
          {"vi":"Nước chảy từ đầu suối xuống cuối suối, mang chất bẩn theo.","en":"Water flows from the top to the bottom and carries the dirt with it."}),
        q("s2-hc-impact-tt7", "s2-habitat-care", 1,
          {"vi":"Biểu đồ ghi số cá đếm được trong ao. Việc nào có thể đã làm số cá thay đổi như thế?","en":"The chart shows the fish counted in a pond. What may have caused the change?"},
          {"vi":"Xả nước thải xuống ao","en":"Waste water ran in"},
          [{"vi":"Trồng cây quanh ao","en":"Trees were planted","loi":{"vi":"Bóng cây làm nước ao mát hơn hay bẩn đi?","en":"Do shady trees make the pond cooler or dirtier?"}},
            {"vi":"Vớt rác trên mặt ao","en":"Rubbish was cleared","loi":{"vi":"Ao sạch hơn thì cá dễ sống hơn hay khó sống hơn?","en":"In a cleaner pond, is life easier or harder for fish?"}}],
          {"vi":"Tháng 5 cá ít đi hẳn. Nước thải làm nước ao bẩn, cá khó sống.","en":"In May there are far fewer fish. Waste water makes the pond hard to live in."},
          {"loai":"cot","donVi":{"vi":"con cá","en":"fish"},"vach":10,"cot":[{"so":40,"nhan":{"vi":"Tháng 3","en":"March"}},{"so":40,"nhan":{"vi":"Tháng 4","en":"April"}},{"so":10,"nhan":{"vi":"Tháng 5","en":"May"}}],"alt":{"vi":"Biểu đồ cột số cá trong ao: tháng 3 có 40, tháng 4 có 40, tháng 5 có 10.","en":"Bar chart of fish in the pond: March 40, April 40, May 10."}}),
        q("s2-hc-impact-tt8", "s2-habitat-care", 0,
          {"vi":"Nhà con sắp lát sân, giữa sân có cây to mang tổ chim. Làm thế nào để chim còn chỗ ở?","en":"Your family will pave the yard. A big tree there has a bird’s nest. How can the birds keep their home?"},
          {"vi":"Lát quanh, chừa cây lại","en":"Pave around the tree"},
          [{"vi":"Chặt đi, trồng cây non","en":"Cut it, plant a small one","loi":{"vi":"Cây non mấy năm nữa mới đủ to cho chim làm tổ?","en":"How many years before a small tree can hold a nest?"}},
            {"vi":"Dời tổ sang mái nhà","en":"Move the nest to the roof","loi":{"vi":"Chim bố mẹ bay về chỗ cũ, có thấy tổ không?","en":"When the parent birds fly back, will they find the nest?"}}],
          {"vi":"Giữ cây to thì chim giữ được tổ ngay. Nhớ chừa đất quanh gốc cho cây.","en":"Keep the big tree and the birds keep their nest. Leave some soil around the trunk."}),
        q("s2-hc-action-tt5", "s2-habitat-care", 2,
          {"vi":"Huy chăm cây non mới trồng như hình. Huy làm đúng chưa?","en":"Huy looks after a newly planted tree as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Chó, gà chạy qua thì cây non dễ bị làm sao?","en":"What may happen to a little tree when dogs and hens run past?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Đất đang sũng nước mà tưới thêm thì rễ cây ra sao?","en":"If the soil is already soaked, what happens to the roots with more water?"}}],
          {"vi":"Rào cây, tưới lúc trời mát và không tưới khi đất đã ướt đều đúng.","en":"A fence, watering when it is cool and no watering on wet soil are all right."},
          {"loai":"day","o":[{"vi":"1) Rào quanh cây non","en":"1) Put a fence round it"},{"vi":"2) Tưới lúc trời mát","en":"2) Water when it is cool"},{"vi":"3) Mưa to thì thôi tưới","en":"3) Heavy rain: no watering"}],"alt":{"vi":"Ba ô: 1) Rào quanh cây non. 2) Tưới lúc trời mát. 3) Mưa to thì thôi tưới.","en":"Three boxes: 1) Put a fence round it. 2) Water when it is cool. 3) No watering after heavy rain."}}),
        q("s2-hc-action-tt6", "s2-habitat-care", 1,
          {"vi":"Mỗi ngày bể cá được một nhúm thức ăn. Hôm nay con thả năm nhúm một lúc. Bể cá sẽ thế nào?","en":"The fish tank gets one pinch of food a day. Today you drop in five at once. What happens to the tank?"},
          {"vi":"Nước bẩn vì thức ăn thừa","en":"Leftover food dirties it"},
          [{"vi":"Cá lớn nhanh gấp năm","en":"Fish grow five times faster","loi":{"vi":"Con ăn năm bữa một lúc thì có lớn ngay không?","en":"If you ate five meals at once, would you grow at once?"}},
            {"vi":"Vẫn như mọi hôm","en":"The same as every day","loi":{"vi":"Cá no rồi, phần còn lại nằm ở đâu?","en":"When the fish are full, where does the rest go?"}}],
          {"vi":"Cá chỉ ăn vừa bụng. Thức ăn thừa thối ra, làm bẩn nước cá đang sống.","en":"Fish eat only what they need. Leftovers rot and dirty the water they live in."}),
        q("s2-hc-action-tt7", "s2-habitat-care", 0,
          {"vi":"Cây bàng non cần nhiều nắng và đất rộng để lớn. Trồng ở chỗ nào trong bảng?","en":"A young shade tree needs lots of sun and plenty of soil. Where in the table should it go?"},
          {"vi":"Góc sân","en":"Yard corner"},
          [{"vi":"Hiên nhà","en":"Porch","loi":{"vi":"Mái che trên đầu thì cây nhận được bao nhiêu nắng?","en":"With a roof above, how much sun does the tree get?"}},
            {"vi":"Lối đi","en":"Path","loi":{"vi":"Rễ cây lớn dần thì chui xuống đâu?","en":"As the roots grow, where can they go?"}}],
          {"vi":"Góc sân có đủ cả nắng và đất rộng. Trồng đúng chỗ thì cây mới sống lâu.","en":"The yard corner has both sun and plenty of soil. In the right place a tree lives long."},
          {"loai":"bang","cot":[{"vi":"Chỗ","en":"Place"},{"vi":"Nắng","en":"Sun"},{"vi":"Đất","en":"Soil"}],"hang":[[{"vi":"hiên nhà","en":"porch"},{"vi":"râm","en":"shady"},{"vi":"chậu nhỏ","en":"small pot"}],[{"vi":"góc sân","en":"corner"},{"vi":"nắng","en":"sunny"},{"vi":"đất rộng","en":"wide"}],[{"vi":"lối đi","en":"path"},{"vi":"nắng","en":"sunny"},{"vi":"lát gạch","en":"paved"}]],"alt":{"vi":"Bảng ba chỗ: hiên nhà râm, chậu nhỏ; góc sân nắng, đất rộng; lối đi nắng, lát gạch.","en":"Three places: porch, shady, small pot; yard corner, sunny, wide soil; path, sunny, paved."}}),
        q("s2-hc-action-tt8", "s2-habitat-care", 2,
          {"vi":"Anh bắt một con cánh cam ở vườn, bỏ vào lọ cho con xem. Xem xong nên làm gì?","en":"Your brother puts a garden beetle in a jar for you to see. What should you do afterwards?"},
          {"vi":"Thả về vườn","en":"Put it back in the garden"},
          [{"vi":"Nuôi luôn trong lọ","en":"Keep it in the jar","loi":{"vi":"Trong lọ có lá non và chỗ bay không?","en":"Are there young leaves and room to fly in the jar?"}},
            {"vi":"Thả trong phòng ngủ","en":"Let it go in the bedroom","loi":{"vi":"Cánh cam tìm thức ăn ở đâu trong phòng?","en":"Where would a beetle find food in a bedroom?"}}],
          {"vi":"Vườn là nơi cánh cam có thức ăn và chỗ trú, nên trả nó về chỗ cũ.","en":"The garden has its food and shelter, so put it back where it came from."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2TimLoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);
