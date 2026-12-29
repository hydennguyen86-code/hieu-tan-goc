/* Bộ luyện Toán 2 cho các bài mới, phần 1: 6 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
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
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 11 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
    },
    'dong-ho': function (h) {
      var n = h.mat.length, R = 88, s = '', most = 1;
      h.mat.forEach(function (m, i) {
        var cx = n === 1 ? 200 : 103 + i * 194, cy = 98, k, at = function (r, t) { t *= Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }, p, e;
        s += dot(cx, cy, R, '#ffffff', ' data-face="' + i + '"');
        for (k = 0; k < 60; k += 1) { p = at(R - 2, k); e = at(R - (k % 5 ? 6 : 11), k); s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1 : 3); }
        for (k = 1; k <= 12; k++) { p = at(R - 24, k * 5); s += tx(p[0], p[1] + 8, String(k)).replace('"24"', '"22"'); }
        p = at(28, (m.gio % 12) * 5 + m.phut / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"');
        p = at(44, m.phut); s += ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
        s += label(cx, 214, m.nhan, n === 1 ? 34 : 17); most = Math.max(most, rows(m.nhan, n === 1 ? 34 : 17));
      });
      return [208 + most * 23, s];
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

  KL.toan2BaiMoi1Drills = [
    {
      id: "toan2-bm-nhan-chia", title: {"vi":"Toán 2 · Luyện nhân, chia bảng 2 và bảng 5","en":"Maths 2 · Practise the 2 and 5 times tables"}, goal: GOAL,
      levels: [
        lv("m2-tm-mul", "Hiểu phép nhân, dùng bảng 2 và bảng 5", "Understanding multiplication, using the 2s and 5s"),
        lv("m2-tm-div", "Chia đều và chia theo nhóm 2, nhóm 5", "Sharing equally and grouping by 2 or 5")
      ],
      questions: [
        q("m2-tm-mul-de1", "m2-times-2-5", 1,
          {"vi":"Mỗi hình là 2 chiếc tất. Giỏ B có bao nhiêu chiếc tất?","en":"Each picture is 2 socks. How many socks are in Basket B?"},
          {"vi":"12 chiếc tất","en":"12 socks"},
          [{"vi":"8 chiếc tất","en":"8 socks","loi":{"vi":"Con thử đếm thêm 2 cho từng hình ở hàng đề hỏi xem được mấy nhé.","en":"Try counting in twos for each picture in that row. What do you get?"}},
            {"vi":"6 chiếc tất","en":"6 socks","loi":{"vi":"Mỗi hình ứng với mấy chiếc tất nhỉ? Con thử đếm hai chiếc cho mỗi hình.","en":"How many socks does each picture stand for? Count two for each one."}}],
          {"vi":"Giỏ B có 6 hình, mỗi hình là 2 chiếc tất nên có 2 × 6 = 12 chiếc tất.","en":"Basket B has 6 pictures of 2 socks each, so 2 × 6 = 12 socks."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"chiếc tất","en":"socks"},"hang":[{"soHinh":3,"nhan":{"vi":"Giỏ A","en":"Basket A"}},{"soHinh":6,"nhan":{"vi":"Giỏ B","en":"Basket B"}},{"soHinh":4,"nhan":{"vi":"Giỏ C","en":"Basket C"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 2 chiếc tất: Giỏ A có 3 hình, Giỏ B có 6 hình, Giỏ C có 4 hình.","en":"Pictograph where each picture is 2 socks: Basket A has 3 pictures, Basket B has 6, Basket C has 4."}}),
        q("m2-tm-mul-de2", "m2-times-2-5", 0,
          {"vi":"Mỗi hình là 5 bông hoa. Vườn Mai có tất cả mấy bông hoa?","en":"Each picture is 5 flowers. How many flowers are in Mai's garden?"},
          {"vi":"35 bông hoa","en":"35 flowers"},
          [{"vi":"12 bông hoa","en":"12 flowers","loi":{"vi":"Mỗi hình là một bó 5 bông. Con đếm thêm 5 trên ngón tay xem sao.","en":"Each picture is a bunch of 5. Try counting in fives on your fingers."}},
            {"vi":"30 bông hoa","en":"30 flowers","loi":{"vi":"Con chỉ tay đếm lại số hình ở hàng cần tìm rồi đếm thêm 5 nhé.","en":"Point and recount the pictures in that row, then count in fives again."}}],
          {"vi":"Vườn Mai có 7 hình, mỗi hình 5 bông nên có 5 × 7 = 35 bông hoa.","en":"Mai's garden has 7 pictures of 5 flowers each, so 5 × 7 = 35 flowers."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"bông hoa","en":"flowers"},"hang":[{"soHinh":7,"nhan":{"vi":"Vườn Mai","en":"Mai's garden"}},{"soHinh":5,"nhan":{"vi":"Vườn Tú","en":"Tu's garden"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 5 bông hoa: Vườn Mai có 7 hình, Vườn Tú có 5 hình.","en":"Pictograph where each picture is 5 flowers: Mai's garden has 7 pictures, Tu's garden has 5."}}),
        q("m2-tm-mul-tt1", "m2-times-2-5", 2,
          {"vi":"Cô phát cho 9 tổ, mỗi tổ 2 hộp phấn. Cô phát tất cả mấy hộp?","en":"A teacher gives 9 groups 2 boxes of chalk each. How many boxes in all?"},
          {"vi":"18 hộp phấn","en":"18 boxes"},
          [{"vi":"11 hộp phấn","en":"11 boxes","loi":{"vi":"Mỗi tổ đều có 2 hộp và có nhiều tổ bằng nhau. Con đếm thêm 2 nhé.","en":"Every group gets 2 boxes equally. Try counting in twos for all groups."}},
            {"vi":"16 hộp phấn","en":"16 boxes","loi":{"vi":"Con giơ ngón tay đủ số tổ, mỗi ngón đếm 2 hộp rồi kiểm lại xem.","en":"Hold up one finger per group and count in twos to check again."}}],
          {"vi":"2 hộp lấy 9 lần nên cô phát 2 × 9 = 18 hộp phấn.","en":"2 boxes taken 9 times gives 2 × 9 = 18 boxes."}),
        q("m2-tm-mul-tt2", "m2-times-2-5", 2,
          {"vi":"Huy viết 5 + 5 + 5 + 5 để tìm tổng số bánh. Huy viết đúng không?","en":"Huy writes 5 + 5 + 5 + 5 to find all the cakes. Is Huy right?"},
          {"vi":"Đúng, và bằng 5 × 4","en":"Yes, it is 5 × 4"},
          [{"vi":"Sai, phải viết 5 + 4","en":"No, write 5 + 4","loi":{"vi":"5 + 4 đếm được số bánh của mấy khay? Con vẽ thử từng khay nhé.","en":"How many trays of cakes does 5 + 4 count? Try drawing each tray."}},
            {"vi":"Sai, chỉ cộng hai lần 5","en":"No, just add two 5s","loi":{"vi":"Con chỉ tay vào từng khay, mỗi khay cộng một lần. Đã đủ hết các khay chưa?","en":"Point to each tray and add once for each. Have you counted them all?"}}],
          {"vi":"Có 4 khay, mỗi khay 5 bánh, nên 5 được lấy 4 lần: 5 × 4 = 20.","en":"There are 4 trays of 5 cakes, so 5 is taken 4 times: 5 × 4 = 20."},
          {"loai":"bang","cot":[{"vi":"Khay","en":"Tray"},{"vi":"Số bánh","en":"Cakes"}],"hang":[["1","5"],["2","5"],["3","5"],["4","5"]],"alt":{"vi":"Bảng 2 cột Khay và Số bánh: khay 1 có 5, khay 2 có 5, khay 3 có 5, khay 4 có 5.","en":"Two-column table of Tray and Cakes: tray 1 has 5, tray 2 has 5, tray 3 has 5, tray 4 has 5."}}),
        q("m2-tm-div-de1", "m2-times-2-5", 0,
          {"vi":"Xếp hết cam ở Rổ B vào các túi, mỗi túi 5 quả. Được mấy túi?","en":"Put all oranges from Basket B into bags of 5. How many bags?"},
          {"vi":"5 túi","en":"5 bags"},
          [{"vi":"4 túi","en":"4 bags","loi":{"vi":"Con nhìn lại chiều cao cột đúng rổ cần tìm rồi nhẩm bảng nhân 5 nhé.","en":"Check the height of the right bar again, then use your 5 times table."}},
            {"vi":"20 túi","en":"20 bags","loi":{"vi":"Mỗi túi có 5 quả, con thử gom từng nhóm 5 quả xem được mấy nhóm.","en":"Each bag holds 5 oranges. Try grouping them in fives to count the bags."}}],
          {"vi":"Rổ B có 25 quả cam, xếp mỗi túi 5 quả được 25 : 5 = 5 túi.","en":"Basket B has 25 oranges; in bags of 5, that makes 25 : 5 = 5 bags."},
          {"loai":"cot","donVi":{"vi":"quả cam","en":"oranges"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"Rổ A","en":"A"}},{"so":25,"nhan":{"vi":"Rổ B","en":"B"}},{"so":20,"nhan":{"vi":"Rổ C","en":"C"}}],"alt":{"vi":"Biểu đồ cột số quả cam, mỗi vạch 5 quả: Rổ A là 15, Rổ B là 25, Rổ C là 20.","en":"Bar chart of oranges with steps of 5: Basket A is 15, Basket B is 25, Basket C is 20."}}),
        q("m2-tm-div-de2", "m2-times-2-5", 1,
          {"vi":"Chia đều 16 cái nhãn vở cho 2 bạn. Mỗi bạn nhận mấy cái?","en":"Share 16 book labels equally between 2 children. How many does each get?"},
          {"vi":"8 cái","en":"8 labels"},
          [{"vi":"14 cái","en":"14 labels","loi":{"vi":"Chia đều cho 2 bạn thì hai phần bằng nhau. Con thử nhẩm bảng nhân 2 nhé.","en":"Sharing equally makes two equal parts. Try checking your 2 times table."}},
            {"vi":"7 cái","en":"7 labels","loi":{"vi":"Con lấy số đó nhân với 2 xem có ra đúng tổng số nhãn vở không nhé.","en":"Try multiplying that number by 2 to see if it matches all the labels."}}],
          {"vi":"Chia đều 16 cái cho 2 bạn, mỗi bạn nhận 16 : 2 = 8 cái.","en":"Sharing 16 labels between 2 children gives 16 : 2 = 8 labels each."}),
        q("m2-tm-div-tt1", "m2-times-2-5", 1,
          {"vi":"Lớp 2B chia đều số vở trong biểu đồ cho 5 tổ. Mỗi tổ mấy quyển?","en":"Class 2B shares its books in the chart equally among 5 groups. How many each?"},
          {"vi":"8 quyển","en":"8 books"},
          [{"vi":"7 quyển","en":"7 books","loi":{"vi":"Con dóng ngang đỉnh cột đúng lớp đề hỏi rồi nhẩm lại bảng nhân 5 nhé.","en":"Read across from the top of the right bar, then check your 5 times table."}},
            {"vi":"6 quyển","en":"6 books","loi":{"vi":"Con thử lấy số vở mỗi tổ nhân với 5 xem có khớp cột của lớp đó không.","en":"Try multiplying that number by 5 to see if it matches that class bar."}}],
          {"vi":"Lớp 2B có 40 quyển vở, chia đều cho 5 tổ được 40 : 5 = 8 quyển.","en":"Class 2B has 40 books; shared among 5 groups, that is 40 : 5 = 8 books."},
          {"loai":"cot","donVi":{"vi":"quyển vở","en":"books"},"vach":5,"cot":[{"so":30,"nhan":{"vi":"Lớp 2A","en":"2A"}},{"so":40,"nhan":{"vi":"Lớp 2B","en":"2B"}},{"so":35,"nhan":{"vi":"Lớp 2C","en":"2C"}}],"alt":{"vi":"Biểu đồ cột số quyển vở, mỗi vạch 5 quyển: Lớp 2A là 30, Lớp 2B là 40, Lớp 2C là 35.","en":"Bar chart of books with steps of 5: Class 2A is 30, Class 2B is 40, Class 2C is 35."}}),
        q("m2-tm-div-tt2", "m2-times-2-5", 0,
          {"vi":"Có 20 cái bánh. Đổi cách xếp từ lúc đầu sang lúc sau thì số hộp thế nào?","en":"There are 20 cakes. Switching packing from at first to later, what happens to boxes?"},
          {"vi":"Ít hộp hơn","en":"Fewer boxes"},
          [{"vi":"Nhiều hộp hơn","en":"More boxes","loi":{"vi":"Con thử tính lúc đầu cần mấy hộp và lúc sau cần mấy hộp rồi so nhé.","en":"Try finding how many boxes are needed at first and later, then compare."}},
            {"vi":"Vẫn bằng nhau","en":"Stays the same","loi":{"vi":"Mỗi hộp đựng nhiều bánh hơn thì con có cần dùng nhiều hộp như trước không?","en":"If each box holds more cakes, do you still need as many boxes as before?"}}],
          {"vi":"Lúc đầu cần 20 : 2 = 10 hộp, lúc sau chỉ cần 20 : 5 = 4 hộp, nên ít hộp hơn.","en":"At first you need 20 : 2 = 10 boxes, later only 20 : 5 = 4 boxes, so fewer."},
          {"loai":"bang","cot":[{"vi":"Cách xếp","en":"Packing"},{"vi":"Mỗi hộp","en":"Per box"}],"hang":[[{"vi":"Lúc đầu","en":"At first"},{"vi":"2 bánh","en":"2 cakes"}],[{"vi":"Lúc sau","en":"Later"},{"vi":"5 bánh","en":"5 cakes"}]],"alt":{"vi":"Bảng 2 cột Cách xếp và Mỗi hộp: Lúc đầu 2 bánh, Lúc sau 5 bánh.","en":"Two-column table of Packing and Per box: At first 2 cakes, Later 5 cakes."}})
      ]
    },
    {
      id: "toan2-bm-so-1000", title: {"vi":"Toán 2 · Luyện các số đến 1 000","en":"Maths 2 · Practise numbers to 1,000"}, goal: GOAL,
      levels: [
        lv("m2-nk-read", "Đọc, viết số đến 1 000 theo trăm, chục, đơn vị", "Reading and writing numbers to 1,000 by place value"),
        lv("m2-nk-cmp", "Thêm một trăm và so sánh số có ba chữ số", "Adding a hundred and comparing 3-digit numbers")
      ],
      questions: [
        q("m2-nk-read-de1", "m2-numbers-1000", 2,
          {"vi":"Hình vẽ các tấm trăm, thanh chục và khối đơn vị. Đó là số nào?","en":"The chart shows hundreds, tens and ones blocks. Which number is it?"},
          {"vi":"Số 608","en":"Number 608"},
          [{"vi":"Số 680","en":"Number 680","loi":{"vi":"Con đếm lại số thanh chục, rồi đếm số khối đơn vị nhé.","en":"Count the tens again, then count the ones."}},
            {"vi":"Số 68","en":"Number 68","loi":{"vi":"Số có tấm trăm phải có mấy chữ số? Hàng trống cần viết chữ số nào?","en":"How many digits does a hundreds number have? What holds an empty place?"}}],
          {"vi":"Có 6 trăm, 0 chục và 8 đơn vị nên viết chữ số 0 giữ chỗ: 608.","en":"There are 6 hundreds, 0 tens and 8 ones, so zero holds the tens: 608."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"khối","en":"block"},"hang":[{"soHinh":6,"nhan":{"vi":"Tấm trăm","en":"Hundreds"}},{"soHinh":0,"nhan":{"vi":"Thanh chục","en":"Tens"}},{"soHinh":8,"nhan":{"vi":"Đơn vị","en":"Ones"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 1 khối: Tấm trăm có 6 hình, Thanh chục có 0 hình, Đơn vị có 8 hình.","en":"Pictograph where each picture is 1 block: Hundreds has 6, Tens has 0, Ones has 8."}}),
        q("m2-nk-read-de2", "m2-numbers-1000", 2,
          {"vi":"Số ghi trên Thẻ B trong bảng đọc như thế nào?","en":"How do you read the number on Card B in the table?"},
          {"vi":"Bảy trăm linh ba","en":"Seven hundred and three"},
          [{"vi":"Bảy trăm ba mươi","en":"Seven hundred and thirty","loi":{"vi":"Con nhìn lại xem chữ số 3 đang đứng ở hàng nào trong bảng nhé.","en":"Look again at which place the digit 3 sits in the table."}},
            {"vi":"Bảy mươi ba","en":"Seventy-three","loi":{"vi":"Thẻ đó có mấy trăm nhỉ? Con đọc đủ từ hàng trăm trở xuống nhé.","en":"How many hundreds does that card have? Read from the hundreds down."}}],
          {"vi":"Thẻ B gồm 7 trăm, 0 chục, 3 đơn vị là 703, đọc là bảy trăm linh ba.","en":"Card B has 7 hundreds, 0 tens, 3 ones (703): seven hundred and three."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Trăm","en":"100s"},{"vi":"Chục","en":"10s"},{"vi":"Đơn vị","en":"1s"}],"hang":[["A","4","3","0"],["B","7","0","3"],["C","2","5","1"]],"alt":{"vi":"Bảng 4 cột Thẻ, Trăm, Chục, Đơn vị: Thẻ A là 4, 3, 0; Thẻ B là 7, 0, 3; Thẻ C là 2, 5, 1.","en":"Table of Card, 100s, 10s, 1s: Card A is 4, 3, 0; Card B is 7, 0, 3; Card C is 2, 5, 1."}}),
        q("m2-nk-read-tt1", "m2-numbers-1000", 0,
          {"vi":"Áo chạy của Nam ghi số tám trăm bốn mươi lăm. Số đó viết thế nào?","en":"Nam's shirt says eight hundred and forty-five. How is it written?"},
          {"vi":"845","en":"845"},
          [{"vi":"854","en":"854","loi":{"vi":"Con đọc lại xem bốn mươi là mấy chục, còn lăm là mấy đơn vị nhé.","en":"Check again: how many tens is forty, and how many ones is five?"}},
            {"vi":"8 045","en":"8,045","loi":{"vi":"Số có hàng trăm chỉ gồm mấy chữ số? Con xếp vào ba hàng trăm, chục, đơn vị.","en":"How many digits does a hundreds number have? Put them in three places."}}],
          {"vi":"Tám trăm bốn mươi lăm có 8 trăm, 4 chục, 5 đơn vị nên viết là 845.","en":"Eight hundred and forty-five has 8 hundreds, 4 tens and 5 ones: 845."}),
        q("m2-nk-read-tt2", "m2-numbers-1000", 1,
          {"vi":"Chi nói 10 hộp như bảng có tất cả 100 cây bút. Chi nói đúng không?","en":"Chi says 10 boxes in the table make 100 pencils in all. Is Chi right?"},
          {"vi":"Sai, có 1 000 cây","en":"No, it is 1,000"},
          [{"vi":"Đúng, 10 trăm là 100","en":"Yes, 10 hundreds is 100","loi":{"vi":"Một hộp đã có 100 cây rồi. Mười hộp có thể chỉ bằng một hộp không?","en":"One box already has 100 pencils. Could ten boxes equal just one box?"}},
            {"vi":"Sai, có 10 000 cây","en":"No, it is 10,000","loi":{"vi":"Con đếm thêm 100 trên mười ngón tay xem đến ngón thứ mười là mấy nhé.","en":"Count in hundreds on ten fingers to see what number you reach."}}],
          {"vi":"Mỗi hộp có 1 trăm cây nên 10 hộp là 10 trăm, tức 1 000 cây bút.","en":"Each box has 1 hundred pencils, so 10 boxes make 10 hundreds, or 1,000."},
          {"loai":"bang","cot":[{"vi":"Số hộp","en":"Boxes"},{"vi":"Số bút","en":"Pencils"}],"hang":[[{"vi":"1 hộp","en":"1 box"},"100"],[{"vi":"5 hộp","en":"5 boxes"},"500"],[{"vi":"10 hộp","en":"10 boxes"},"?"]],"alt":{"vi":"Bảng 2 cột Số hộp và Số bút: 1 hộp là 100, 5 hộp là 500, 10 hộp là dấu hỏi.","en":"Two-column table of Boxes and Pencils: 1 box is 100, 5 boxes is 500, 10 boxes is a question mark."}}),
        q("m2-nk-cmp-de1", "m2-numbers-1000", 1,
          {"vi":"Nhìn bảng điểm thi đua. Tổ nào có số điểm lớn nhất?","en":"Look at the points table. Which group has the highest score?"},
          {"vi":"Tổ 2","en":"Group 2"},
          [{"vi":"Tổ 3","en":"Group 3","loi":{"vi":"Khi so sánh số có ba chữ số, con cần nhìn hàng nào đầu tiên nhỉ?","en":"When comparing three-digit numbers, which place should you look at first?"}},
            {"vi":"Tổ 1","en":"Group 1","loi":{"vi":"Con thử so số trăm của ba tổ trước xem tổ nào có nhiều trăm nhất.","en":"Try comparing the hundreds of all three groups first to see which has most."}}],
          {"vi":"So hàng trăm trước: 4 trăm lớn hơn 3 trăm nên 412 lớn nhất, thuộc Tổ 2.","en":"Compare hundreds first: 4 hundreds beats 3 hundreds, so 412 is highest (Group 2)."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Group"},{"vi":"Điểm","en":"Points"}],"hang":[[{"vi":"Tổ 1","en":"Group 1"},"389"],[{"vi":"Tổ 2","en":"Group 2"},"412"],[{"vi":"Tổ 3","en":"Group 3"},"395"]],"alt":{"vi":"Bảng 2 cột Tổ và Điểm: Tổ 1 có 389, Tổ 2 có 412, Tổ 3 có 395.","en":"Two-column table of Group and Points: Group 1 has 389, Group 2 has 412, Group 3 has 395."}}),
        q("m2-nk-cmp-de2", "m2-numbers-1000", 0,
          {"vi":"Mỗi mũi tên là thêm 100. Số nào điền vào dấu hỏi?","en":"Each arrow adds 100. Which number goes in the question mark?"},
          {"vi":"720","en":"720"},
          [{"vi":"630","en":"630","loi":{"vi":"Thêm 100 thì chữ số ở hàng nào tăng thêm 1, hàng nào giữ nguyên nhỉ?","en":"When adding 100, which place goes up by 1 and which stay the same?"}},
            {"vi":"730","en":"730","loi":{"vi":"Con nhìn hai ô đầu xem khi thêm 100, hai chữ số cuối có đổi không.","en":"Check the first two boxes: when adding 100, do the last two digits change?"}}],
          {"vi":"620 thêm 100 thì hàng trăm tăng từ 6 lên 7, giữ nguyên 20 nên được 720.","en":"Adding 100 to 620 raises hundreds from 6 to 7 and keeps 20, giving 720."},
          {"loai":"day","o":[{"vi":"520","en":"520"},{"vi":"620","en":"620"},{"vi":"?","en":"?"},{"vi":"820","en":"820"}],"alt":{"vi":"Dãy bốn ô nối bằng mũi tên: 520, rồi 620, rồi dấu hỏi, rồi 820.","en":"Sequence of four boxes joined by arrows: 520, then 620, then a question mark, then 820."}}),
        q("m2-nk-cmp-tt1", "m2-numbers-1000", 2,
          {"vi":"Thư viện có ba tủ sách như bảng. Tủ nào có ít sách nhất?","en":"The library has three shelves in the table. Which shelf has the fewest books?"},
          {"vi":"Tủ vàng","en":"Yellow shelf"},
          [{"vi":"Tủ đỏ","en":"Red shelf","loi":{"vi":"Cả ba số đều cùng hàng trăm. Tiếp theo con cần so sánh hàng nào nhỉ?","en":"All three have the same hundreds. Which place should you compare next?"}},
            {"vi":"Tủ xanh","en":"Blue shelf","loi":{"vi":"Đề bài hỏi tủ nhiều sách nhất hay ít sách nhất? Con đọc lại nhé.","en":"Does the question ask for the most books or the fewest? Read again."}}],
          {"vi":"Cả ba số đều có 5 trăm; 4 chục bé hơn 6 chục nên 549 ít nhất, là Tủ vàng.","en":"All three have 5 hundreds; 4 tens is less than 6 tens, so 549 (Yellow) is fewest."},
          {"loai":"bang","cot":[{"vi":"Tủ sách","en":"Shelf"},{"vi":"Số quyển","en":"Books"}],"hang":[[{"vi":"Tủ xanh","en":"Blue"},"564"],[{"vi":"Tủ vàng","en":"Yellow"},"549"],[{"vi":"Tủ đỏ","en":"Red"},"561"]],"alt":{"vi":"Bảng 2 cột Tủ sách và Số quyển: Tủ xanh 564, Tủ vàng 549, Tủ đỏ 561.","en":"Two-column table of Shelf and Books: Blue 564, Yellow 549, Red 561."}}),
        q("m2-nk-cmp-tt2", "m2-numbers-1000", 2,
          {"vi":"Sân A có 638 ghế, sân B có 683 ghế. Minh nói sân B nhiều ghế hơn. Đúng không?","en":"Hall A has 638 seats, Hall B has 683. Minh says Hall B has more. Right?"},
          {"vi":"Đúng, 8 chục hơn 3 chục","en":"Yes, 8 tens beats 3 tens"},
          [{"vi":"Sai, hai sân bằng nhau","en":"No, they are equal","loi":{"vi":"Hai số dùng cùng ba chữ số, nhưng vị trí chữ số 3 và 8 có giống nhau không?","en":"Both use the same three digits, but are 3 and 8 in the same places?"}},
            {"vi":"Sai, sân A nhiều hơn","en":"No, Hall A has more","loi":{"vi":"Khi hàng trăm bằng nhau, con so hàng chục hay hàng đơn vị trước nhỉ?","en":"When hundreds are equal, do you compare the tens or the ones first?"}}],
          {"vi":"683 và 638 cùng có 6 trăm, nhưng 8 chục lớn hơn 3 chục nên Minh nói đúng.","en":"683 and 638 both have 6 hundreds, and 8 tens is more than 3 tens, so Minh is right."})
      ]
    },
    {
      id: "toan2-bm-dong-ho-lich", title: {"vi":"Toán 2 · Luyện xem đồng hồ và tờ lịch","en":"Maths 2 · Practise clocks and calendars"}, goal: GOAL,
      levels: [
        lv("m2-ck-time", "Xem đồng hồ đến 15 phút, 30 phút và đổi giờ chiều", "Reading clocks to 15 and 30 minutes, and afternoon hours"),
        lv("m2-ck-calendar", "Tìm thứ, ngày trên tờ lịch", "Finding days and dates on a calendar")
      ],
      questions: [
        q("m2-ck-time-de1", "m2-clock", 0,
          {"vi":"Đồng hồ chỉ giờ ăn trưa. Lúc đó là mấy giờ?","en":"The clock shows lunchtime. What time is it?"},
          {"vi":"11 giờ 15 phút","en":"11:15"},
          [{"vi":"11 giờ 3 phút","en":"11:03","loi":{"vi":"Từ số 12 đến số 3 trên mặt đồng hồ cách nhau mấy phút nhỉ?","en":"How many minutes are there from 12 to 3 on a clock face?"}},
            {"vi":"11 giờ 30 phút","en":"11:30","loi":{"vi":"Con nhìn lại xem kim dài đang chỉ vào số 3 hay số 6 nhé.","en":"Look again to see whether the long hand points to 3 or to 6."}}],
          {"vi":"Kim ngắn qua số 11, kim dài chỉ số 3 (15 phút) nên là 11 giờ 15 phút.","en":"The short hand is past 11 and the long hand is on 3 (15 minutes): 11:15."},
          {"loai":"dong-ho","mat":[{"gio":11,"phut":15,"nhan":{"vi":"Giờ ăn trưa","en":"Lunchtime"}}],"alt":{"vi":"Mặt đồng hồ nhãn Giờ ăn trưa: kim ngắn qua số 11 một chút, kim dài chỉ số 3.","en":"Clock labelled Lunchtime: short hand just past 11, long hand pointing to 3."}}),
        q("m2-ck-time-de2", "m2-clock", 1,
          {"vi":"Đồng hồ chỉ giờ buổi chiều. Theo cách gọi 24 giờ, lúc đó là mấy giờ?","en":"This clock shows an afternoon time. What is it on a 24-hour clock?"},
          {"vi":"14 giờ 30 phút","en":"14:30"},
          [{"vi":"12 giờ 30 phút","en":"12:30","loi":{"vi":"Sau 12 giờ trưa là 13 giờ. Con đếm tiếp tới giờ trên đồng hồ nhé.","en":"After 12 noon comes 13:00. Count on to the time on the clock."}},
            {"vi":"15 giờ 30 phút","en":"15:30","loi":{"vi":"Kim ngắn nằm giữa hai số thì đã qua giờ nào và chưa tới giờ nào nhỉ?","en":"When the short hand sits between two numbers, which hour has just passed?"}}],
          {"vi":"Đồng hồ chỉ 2 giờ 30 phút chiều; lấy 2 + 12 = 14 nên là 14 giờ 30 phút.","en":"The clock shows 2:30 in the afternoon; 2 + 12 = 14, so it is 14:30."},
          {"loai":"dong-ho","mat":[{"gio":2,"phut":30,"nhan":{"vi":"Buổi chiều","en":"Afternoon"}}],"alt":{"vi":"Mặt đồng hồ nhãn Buổi chiều: kim ngắn ở giữa số 2 và số 3, kim dài chỉ số 6.","en":"Clock labelled Afternoon: short hand halfway between 2 and 3, long hand pointing to 6."}}),
        q("m2-ck-time-tt1", "m2-clock", 1,
          {"vi":"Vé nhà Lan ghi giờ xe chạy là 19 giờ 30 phút. Nhà Lan đi chuyến nào?","en":"Lan's ticket says 19:30. Which evening bus does her family take?"},
          {"vi":"Chuyến B","en":"Bus B"},
          [{"vi":"Chuyến A","en":"Bus A","loi":{"vi":"Con thử lấy số giờ mỗi mặt đồng hồ cộng thêm 12 xem chuyến nào khớp vé.","en":"Try adding 12 to each clock's hour to see which one matches the ticket."}},
            {"vi":"Không chuyến nào","en":"Neither bus","loi":{"vi":"Đồng hồ kim chỉ có đến số 12. Con đổi giờ tối thế nào để khớp 19 giờ?","en":"A clock face only goes up to 12. How do you match 19:30 to an evening clock?"}}],
          {"vi":"19 − 12 = 7 nên 19 giờ 30 phút là 7 giờ 30 phút tối, đúng Chuyến B.","en":"19 − 12 = 7, so 19:30 is 7:30 in the evening, which is Bus B."},
          {"loai":"dong-ho","mat":[{"gio":6,"phut":30,"nhan":{"vi":"Chuyến A (tối)","en":"Bus A (pm)"}},{"gio":7,"phut":30,"nhan":{"vi":"Chuyến B (tối)","en":"Bus B (pm)"}}],"alt":{"vi":"Hai đồng hồ buổi tối: Chuyến A kim ngắn giữa 6 và 7, kim dài chỉ 6; Chuyến B kim ngắn giữa 7 và 8, kim dài chỉ 6.","en":"Two evening clocks: Bus A has short hand between 6 and 7, long on 6; Bus B has short hand between 7 and 8, long on 6."}}),
        q("m2-ck-time-tt2", "m2-clock", 0,
          {"vi":"Vy xem đồng hồ rồi nói đã 1 giờ rưỡi. Vy đọc đúng không?","en":"Vy looks at the clock and says it is half past one. Is Vy right?"},
          {"vi":"Đúng, 1 giờ rưỡi","en":"Yes, half past one"},
          [{"vi":"Sai, là 2 giờ rưỡi","en":"No, half past two","loi":{"vi":"Kim ngắn nằm giữa hai số thì đã qua số nhỏ hơn hay số lớn hơn nhỉ?","en":"When the short hand sits between two numbers, which hour has it passed?"}},
            {"vi":"Sai, là 1 giờ 6 phút","en":"No, six past one","loi":{"vi":"Kim dài chỉ thẳng xuống số 6 ứng với mấy phút hay nửa giờ nhỉ?","en":"When the long hand points straight down to 6, how many minutes is that?"}}],
          {"vi":"Kim ngắn giữa số 1 và số 2, kim dài chỉ số 6 là 1 giờ rưỡi nên Vy đọc đúng.","en":"The short hand is between 1 and 2 and the long hand is on 6, so half past one is right."},
          {"loai":"dong-ho","mat":[{"gio":1,"phut":30,"nhan":{"vi":"Giờ nghỉ trưa","en":"Nap time"}}],"alt":{"vi":"Mặt đồng hồ nhãn Giờ nghỉ trưa: kim ngắn ở giữa số 1 và số 2, kim dài chỉ số 6.","en":"Clock labelled Nap time: short hand halfway between 1 and 2, long hand pointing to 6."}}),
        q("m2-ck-calendar-de1", "m2-clock", 2,
          {"vi":"Nhìn tờ lịch tháng 4 rút gọn. Ngày 16 là thứ mấy?","en":"Look at the April calendar. What day of the week is the 16th?"},
          {"vi":"Thứ Tư","en":"Wednesday"},
          [{"vi":"Thứ Ba","en":"Tuesday","loi":{"vi":"Con đặt ngón tay vào ngày đề hỏi rồi kéo thẳng lên đầu cột xem nhé.","en":"Put your finger on that date and slide straight up to the top of its column."}},
            {"vi":"Thứ Năm","en":"Thursday","loi":{"vi":"Con dóng thẳng từ ô ngày đó lên tên thứ ngay phía trên xem có lệch cột không.","en":"Trace straight up from that date to the weekday at the top to check the column."}}],
          {"vi":"Dóng thẳng từ số 16 lên đầu cột thấy T4 nên ngày 16 là Thứ Tư.","en":"Tracing straight up from 16 to the top of the column shows Wed, so it is Wednesday."},
          {"loai":"bang","cot":[{"vi":"T2","en":"Mon"},{"vi":"T3","en":"Tue"},{"vi":"T4","en":"Wed"},{"vi":"T5","en":"Thu"}],"hang":[["7","8","9","10"],["14","15","16","17"],["21","22","23","24"]],"alt":{"vi":"Tờ lịch rút gọn 4 cột T2, T3, T4, T5: hàng 1 là 7, 8, 9, 10; hàng 2 là 14, 15, 16, 17; hàng 3 là 21, 22, 23, 24.","en":"Mini calendar with Mon, Tue, Wed, Thu: row 1 is 7, 8, 9, 10; row 2 is 14, 15, 16, 17; row 3 is 21, 22, 23, 24."}}),
        q("m2-ck-calendar-de2", "m2-clock", 2,
          {"vi":"Nhìn lịch tháng 9. Sau Thứ Bảy ngày 13 đúng một tuần là ngày mấy?","en":"Look at the September calendar. One week after Saturday the 13th is which date?"},
          {"vi":"Ngày 20","en":"The 20th"},
          [{"vi":"Ngày 14","en":"The 14th","loi":{"vi":"Một tuần có mấy ngày nhỉ? Con đếm tiếp trên tờ lịch nhé.","en":"How many days are in a week? Count on along the calendar."}},
            {"vi":"Ngày 19","en":"The 19th","loi":{"vi":"Con đếm thêm đủ 7 ngày từ ngày đó, hoặc dóng thẳng xuống hàng dưới nhé.","en":"Count on 7 full days from that date, or look straight down one row."}}],
          {"vi":"Một tuần có 7 ngày nên sau ngày 13 một tuần là 13 + 7 = 20, ngay dưới ô 13.","en":"A week has 7 days, so one week after the 13th is 13 + 7 = 20, right below 13."},
          {"loai":"bang","cot":[{"vi":"T5","en":"Thu"},{"vi":"T6","en":"Fri"},{"vi":"T7","en":"Sat"},{"vi":"CN","en":"Sun"}],"hang":[["4","5","6","7"],["11","12","13","14"],["18","19","20","21"]],"alt":{"vi":"Tờ lịch rút gọn 4 cột T5, T6, T7, CN: hàng 1 là 4, 5, 6, 7; hàng 2 là 11, 12, 13, 14; hàng 3 là 18, 19, 20, 21.","en":"Mini calendar with Thu, Fri, Sat, Sun: row 1 is 4, 5, 6, 7; row 2 is 11, 12, 13, 14; row 3 is 18, 19, 20, 21."}}),
        q("m2-ck-calendar-tt1", "m2-clock", 0,
          {"vi":"Thứ Tư là ngày 5 tháng 10. Chủ nhật tuần đó là ngày mấy?","en":"Wednesday is 5 October. What date is Sunday of that same week?"},
          {"vi":"Ngày 9","en":"9 October"},
          [{"vi":"Ngày 8","en":"8 October","loi":{"vi":"Con đếm từng thứ trên ngón tay từ Thứ Tư cho đến Chủ nhật xem sao.","en":"Count each weekday on your fingers from Wednesday all the way to Sunday."}},
            {"vi":"Ngày 10","en":"10 October","loi":{"vi":"Con nhẩm lại: Thứ Năm là ngày 6, rồi đếm tiếp từng ngày đến Chủ nhật nhé.","en":"Try again: Thursday is the 6th, then count one day at a time to Sunday."}}],
          {"vi":"Đếm tiếp: Thứ Năm (6), Thứ Sáu (7), Thứ Bảy (8), nên Chủ nhật là ngày 9.","en":"Counting on: Thursday (6), Friday (7), Saturday (8), so Sunday is 9 October."}),
        q("m2-ck-calendar-tt2", "m2-clock", 1,
          {"vi":"Bình ghi lịch sinh nhật vào ngày 31 tháng 4. Bình ghi đúng không?","en":"Binh writes a birthday on 31 April. Is that date possible?"},
          {"vi":"Sai, chỉ có 30 ngày","en":"No, only 30 days"},
          [{"vi":"Đúng, tháng nào cũng 31 ngày","en":"Yes, every month has 31","loi":{"vi":"Con nhìn lại bảng xem các tháng có cùng số ngày như nhau không nhé.","en":"Check the table again to see whether every month has the same number of days."}},
            {"vi":"Sai, chỉ có 28 ngày","en":"No, only 28 days","loi":{"vi":"Con kiểm tra lại số ngày của tháng đề nhắc tới ở trong bảng nhé.","en":"Check the number of days for that month in the table again."}}],
          {"vi":"Nhìn bảng thấy tháng 4 chỉ có 30 ngày, không có ngày 31 nên Bình ghi sai.","en":"The table shows April has only 30 days, not 31, so Binh's date is wrong."},
          {"loai":"bang","cot":[{"vi":"Tháng","en":"Month"},{"vi":"Số ngày","en":"Days"}],"hang":[[{"vi":"Tháng 4","en":"April"},"30"],[{"vi":"Tháng 5","en":"May"},"31"],[{"vi":"Tháng 6","en":"June"},"30"]],"alt":{"vi":"Bảng 2 cột Tháng và Số ngày: Tháng 4 có 30, Tháng 5 có 31, Tháng 6 có 30.","en":"Two-column table of Month and Days: April has 30, May has 31, June has 30."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
