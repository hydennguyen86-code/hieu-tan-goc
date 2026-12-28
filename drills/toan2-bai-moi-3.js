/* Bộ luyện Toán 2 cho các bài mới, phần 3: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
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
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 13 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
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
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; }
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

  KL.toan2BaiMoi3Drills = [
    {
      id: "toan2-bm-bieu-do", title: {"vi":"Toán 2 · Luyện kiểm đếm và biểu đồ tranh","en":"Maths 2 · Practise tallies and pictographs"}, goal: GOAL,
      levels: [
        lv("m2-pg-read", "Đọc vạch kiểm đếm và biểu đồ tranh", "Reading tally marks and pictographs"),
        lv("m2-pg-compare", "So sánh và tính từ biểu đồ tranh", "Comparing and working out from pictographs")
      ],
      questions: [
        q("m2-pg-read-de1", "m2-pictograph", 1,
          {"vi":"Mỗi hình là 1 cây bút. Trong hộp có bao nhiêu bút chì?","en":"Each picture is 1 pen or pencil. How many pencils are in the box?"},
          {"vi":"6 cây bút chì","en":"6 pencils"},
          [{"vi":"5 cây bút chì","en":"5 pencils","loi":{"vi":"Con chỉ tay đếm chậm từng hình từ trái sang phải xem đủ chưa nhé.","en":"Point and count each picture from left to right slowly."}},
            {"vi":"8 cây bút chì","en":"8 pencils","loi":{"vi":"Con kiểm tra lại xem mình đã nhìn đúng hàng của món đề hỏi chưa nhé.","en":"Check whether you looked at the right row for the item asked."}}],
          {"vi":"Mỗi hình là 1 cây bút; đếm ở hàng Bút chì có 6 hình nên có 6 cây bút chì.","en":"Each picture shows 1 item; the Pencils row has 6 pictures, so there are 6 pencils."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"bút","en":"pen"},"hang":[{"soHinh":8,"nhan":{"vi":"Bút sáp","en":"Crayons"}},{"soHinh":6,"nhan":{"vi":"Bút chì","en":"Pencils"}},{"soHinh":3,"nhan":{"vi":"Bút mực","en":"Ink pens"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 1 cây bút: Bút sáp 8 hình, Bút chì 6 hình, Bút mực 3 hình.","en":"Pictograph where each picture is 1 item: Crayons 8, Pencils 6, Ink pens 3."}}),
        q("m2-pg-read-de2", "m2-pictograph", 0,
          {"vi":"Hà đếm số vỏ sò rồi gạch được 2 bó năm vạch và 3 vạch lẻ. Có mấy vỏ sò?","en":"Ha counts shells and draws 2 groups of five tallies plus 3 single marks. How many shells?"},
          {"vi":"13 vỏ sò","en":"13 shells"},
          [{"vi":"11 vỏ sò","en":"11 shells","loi":{"vi":"Mỗi bó vạch gồm bốn vạch đứng và một vạch gạch ngang. Vậy một bó là mấy nhỉ?","en":"A bundle has four upright marks and one across. How many is one bundle?"}},
            {"vi":"10 vỏ sò","en":"10 shells","loi":{"vi":"Sau khi đếm xong hai bó năm vạch, còn mấy vạch lẻ bên cạnh nữa nhỉ?","en":"After counting the two bundles of five, are there any single marks left beside them?"}}],
          {"vi":"Hai bó năm vạch là 5 + 5 = 10, thêm 3 vạch lẻ là 10 + 3 = 13 vỏ sò.","en":"Two bundles of five make 5 + 5 = 10, plus 3 single marks makes 10 + 3 = 13 shells."}),
        q("m2-pg-read-tt1", "m2-pictograph", 2,
          {"vi":"Mỗi hình là 1 quyển sách ở góc lớp. Loại sách nào có ít nhất?","en":"Each picture is 1 book in the class corner. Which kind has the fewest?"},
          {"vi":"Sách thơ","en":"Poems"},
          [{"vi":"Truyện tranh","en":"Comics","loi":{"vi":"Đề hỏi loại ít nhất hay nhiều nhất nhỉ? Con so độ dài các hàng rồi đếm lại nhé.","en":"Does the question ask for the fewest or the most? Compare the rows and count again."}},
            {"vi":"Sách đố vui","en":"Riddles","loi":{"vi":"Con nhìn đủ mọi hàng trong biểu đồ xem còn hàng nào ngắn hơn nữa không nhé.","en":"Look at every row in the chart to see if another row is even shorter."}}],
          {"vi":"Sách thơ có 2 quyển, ít hơn Sách đố vui (4 quyển) và Truyện tranh (7 quyển).","en":"Poems has 2 books, fewer than Riddles (4) and Comics (7)."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"sách","en":"book"},"hang":[{"soHinh":7,"nhan":{"vi":"Truyện tranh","en":"Comics"}},{"soHinh":4,"nhan":{"vi":"Sách đố vui","en":"Riddles"}},{"soHinh":2,"nhan":{"vi":"Sách thơ","en":"Poems"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 1 quyển sách: Truyện tranh 7 hình, Sách đố vui 4 hình, Sách thơ 2 hình.","en":"Pictograph where each picture is 1 book: Comics 7, Riddles 4, Poems 2."}}),
        q("m2-pg-read-tt2", "m2-pictograph", 2,
          {"vi":"Mỗi hình là 1 con tem. Sơn bảo trong sổ không có tem tàu thuỷ. Sơn đúng không?","en":"Each picture is 1 stamp. Son says there are no ship stamps in the album. Is Son right?"},
          {"vi":"Đúng, có 0 tem","en":"Yes, 0 stamps"},
          [{"vi":"Sai, có 3 tem","en":"No, 3 stamps","loi":{"vi":"Con đặt ngón tay vào chữ Tàu thuỷ rồi dò ngang sang phải nhé.","en":"Put your finger on the word Ship and move straight across to the right."}},
            {"vi":"Sai, có 5 tem","en":"No, 5 stamps","loi":{"vi":"Con đọc kĩ tên từng hàng để chắc mình không nhìn sang hàng bên cạnh nhé.","en":"Read each row label carefully so you do not mix up neighbouring rows."}}],
          {"vi":"Hàng Tàu thuỷ để trống, không có hình nào nên có 0 tem. Sơn nói đúng.","en":"The Ship row is empty with no pictures, which means 0 stamps. Son is right."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"tem","en":"stamp"},"hang":[{"soHinh":0,"nhan":{"vi":"Tàu thuỷ","en":"Ship"}},{"soHinh":5,"nhan":{"vi":"Máy bay","en":"Plane"}},{"soHinh":3,"nhan":{"vi":"Xe lửa","en":"Train"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 1 con tem: Tàu thuỷ 0 hình, Máy bay 5 hình, Xe lửa 3 hình.","en":"Pictograph where each picture is 1 stamp: Ship 0, Plane 5, Train 3."}}),
        q("m2-pg-compare-de1", "m2-pictograph", 0,
          {"vi":"Mỗi hình là 1 quả. Táo nhiều hơn lê mấy quả?","en":"Each picture is 1 fruit. How many more apples than pears are there?"},
          {"vi":"4 quả","en":"4 more"},
          [{"vi":"8 quả","en":"8 more","loi":{"vi":"Đề hỏi phần nhiều hơn chứ không hỏi số quả của một hàng. Con ghép từng cặp hai hàng xem dư mấy quả nhé.","en":"Match pictures from both rows in pairs to see how many extra ones are left."}},
            {"vi":"12 quả","en":"12 more","loi":{"vi":"Con đọc lại câu hỏi xem đề hỏi phần hơn hay hỏi gộp cả hai hàng lại nhé.","en":"Read the question again: does it ask for the extra part or both rows together?"}}],
          {"vi":"Táo có 8 quả, lê có 4 quả; lấy 8 − 4 = 4 quả.","en":"There are 8 apples and 4 pears; 8 − 4 = 4 more apples."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"quả","en":"fruit"},"hang":[{"soHinh":8,"nhan":{"vi":"Táo","en":"Apples"}},{"soHinh":4,"nhan":{"vi":"Lê","en":"Pears"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 1 quả: Táo 8 hình, Lê 4 hình.","en":"Pictograph where each picture is 1 fruit: Apples 8, Pears 4."}}),
        q("m2-pg-compare-de2", "m2-pictograph", 1,
          {"vi":"Mỗi hình là 1 chiếc lá ép trong vở. Có tất cả bao nhiêu chiếc lá?","en":"Each picture is 1 pressed leaf. How many leaves are there in total?"},
          {"vi":"15 chiếc lá","en":"15 leaves"},
          [{"vi":"11 chiếc lá","en":"11 leaves","loi":{"vi":"Con kiểm tra xem mình đã tính đủ cả ba hàng trong biểu đồ chưa nhé.","en":"Check whether you counted every single row in the chart."}},
            {"vi":"14 chiếc lá","en":"14 leaves","loi":{"vi":"Con thử gộp hai hàng nhỏ trước rồi đếm thêm hàng còn lại xem ra mấy nhé.","en":"Try counting two rows together first, then count on the last row."}}],
          {"vi":"Cả ba hàng có 6 + 5 + 4 = 15 chiếc lá.","en":"All three rows give 6 + 5 + 4 = 15 leaves."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"lá","en":"leaf"},"hang":[{"soHinh":6,"nhan":{"vi":"Lá bàng","en":"Almond"}},{"soHinh":5,"nhan":{"vi":"Lá mít","en":"Jackfruit"}},{"soHinh":4,"nhan":{"vi":"Lá ổi","en":"Guava"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 1 chiếc lá: Lá bàng 6 hình, Lá mít 5 hình, Lá ổi 4 hình.","en":"Pictograph where each picture is 1 leaf: Almond 6, Jackfruit 5, Guava 4."}}),
        q("m2-pg-compare-tt1", "m2-pictograph", 1,
          {"vi":"Lớp bình chọn trò chơi, mỗi hình là 1 bạn. Bịt mắt ít hơn Ô ăn quan mấy bạn?","en":"The class votes on games, 1 picture per child. How many fewer chose Blindfold than Board?"},
          {"vi":"5 bạn","en":"5 fewer"},
          [{"vi":"2 bạn","en":"2 fewer","loi":{"vi":"Con so hai hàng mà đề hỏi bằng cách ghép cặp từng hình xem chênh nhau mấy hình nhé.","en":"Pair up the pictures in the two rows asked to see how many are left over."}},
            {"vi":"9 bạn","en":"9 fewer","loi":{"vi":"Đề hỏi ít hơn mấy bạn, không hỏi cả hai trò gộp lại. Con nhìn lại phần dư của hàng dài hơn nhé.","en":"It asks how many fewer, not both games combined. Look at the extra part of the longer row."}}],
          {"vi":"Ô ăn quan có 7 bạn, Bịt mắt có 2 bạn; 7 − 2 = 5 bạn.","en":"Board has 7 children and Blindfold has 2; 7 − 2 = 5 fewer."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"bạn","en":"child"},"hang":[{"soHinh":7,"nhan":{"vi":"Ô ăn quan","en":"Board"}},{"soHinh":5,"nhan":{"vi":"Trốn tìm","en":"Hide"}},{"soHinh":2,"nhan":{"vi":"Bịt mắt","en":"Blindfold"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 1 bạn: Ô ăn quan 7 hình, Trốn tìm 5 hình, Bịt mắt 2 hình.","en":"Pictograph where each picture is 1 child: Board 7, Hide 5, Blindfold 2."}}),
        q("m2-pg-compare-tt2", "m2-pictograph", 0,
          {"vi":"Mỗi hình là 1 chiếc bánh. Nếu bán bớt 3 bánh chuối thì loại nào còn nhiều nhất?","en":"Each picture is 1 cake. If 3 banana cakes are sold, which kind has the most left?"},
          {"vi":"Bánh đậu xanh","en":"Bean cake"},
          [{"vi":"Bánh chuối","en":"Banana cake","loi":{"vi":"Con thử che đi 3 hình ở hàng vừa bán bớt rồi so lại các hàng xem sao nhé.","en":"Cover 3 pictures in the row that sold some, then compare the rows again."}},
            {"vi":"Bánh khoai môn","en":"Taro cake","loi":{"vi":"Sau khi bớt 3 hình, con đếm lại số bánh còn ở cả ba hàng rồi so sánh nhé.","en":"After taking away 3 pictures, count all three rows and compare them."}}],
          {"vi":"Bánh chuối còn 7 − 3 = 4 chiếc, ít hơn Bánh đậu xanh (6 chiếc) và bằng Bánh khoai môn (4 chiếc).","en":"Banana cake has 7 − 3 = 4 left, fewer than Bean cake (6) and equal to Taro cake (4)."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"bánh","en":"cake"},"hang":[{"soHinh":7,"nhan":{"vi":"Bánh chuối","en":"Banana"}},{"soHinh":6,"nhan":{"vi":"Đậu xanh","en":"Bean"}},{"soHinh":4,"nhan":{"vi":"Khoai môn","en":"Taro"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 1 chiếc bánh: Bánh chuối 7 hình, Đậu xanh 6 hình, Khoai môn 4 hình.","en":"Pictograph where each picture is 1 cake: Banana 7, Bean 6, Taro 4."}})
      ]
    },
    {
      id: "toan2-bm-kha-nang", title: {"vi":"Toán 2 · Luyện chắc chắn, có thể, không thể","en":"Maths 2 · Practise certain, possible, impossible"}, goal: GOAL,
      levels: [
        lv("m2-ch-judge", "Chọn đúng chắc chắn, có thể hay không thể", "Choosing certain, possible or impossible"),
        lv("m2-ch-reason", "Nói về khả năng khi đồ trong hộp thay đổi hoặc có rất ít", "Judging chance when the box changes or has very few")
      ],
      questions: [
        q("m2-ch-judge-de1", "m2-chance", 2,
          {"vi":"Bảng cho biết số viên bi trong túi. Lấy 1 viên không nhìn, có ra bi xanh không?","en":"The table shows marbles in a bag. Pick 1 without looking. Can you get a blue marble?"},
          {"vi":"Chắc chắn","en":"Certain"},
          [{"vi":"Có thể","en":"Possible","loi":{"vi":"Con nhìn xem trong túi có viên bi nào màu khác màu xanh không nhé.","en":"Check the table to see if there is any marble of another colour."}},
            {"vi":"Không thể","en":"Impossible","loi":{"vi":"Trong túi đang có bao nhiêu viên bi xanh nhỉ? Con đọc lại số trong bảng nhé.","en":"How many blue marbles are in the bag? Read the numbers in the table again."}}],
          {"vi":"Cả 6 viên bi trong túi đều màu xanh, không có màu khác nên chắc chắn lấy ra bi xanh.","en":"All 6 marbles in the bag are blue with no other colour, so getting blue is certain."},
          {"loai":"bang","cot":[{"vi":"Màu bi","en":"Colour"},{"vi":"Số viên","en":"Count"}],"hang":[[{"vi":"Xanh","en":"Blue"},"6"],[{"vi":"Đỏ","en":"Red"},"0"]],"alt":{"vi":"Bảng số bi trong túi: màu Xanh có 6 viên, màu Đỏ có 0 viên.","en":"Table of marbles in a bag: Blue 6, Red 0."}}),
        q("m2-ch-judge-de2", "m2-chance", 2,
          {"vi":"Rút 1 thẻ màu trong hộp mà không nhìn. Có rút được thẻ tím không?","en":"Draw 1 colour card from the box without looking. Can you get a purple card?"},
          {"vi":"Không thể","en":"Impossible"},
          [{"vi":"Có thể","en":"Possible","loi":{"vi":"Con kiểm tra từng hàng trong bảng xem có thẻ màu tím nào không nhé.","en":"Check every row in the table to see if there is any purple card at all."}},
            {"vi":"Chắc chắn","en":"Certain","loi":{"vi":"Trong hộp chỉ có những màu nào nhỉ? Con đọc kĩ bảng trước khi chọn nhé.","en":"Which colours are actually in the box? Read the table carefully first."}}],
          {"vi":"Hộp chỉ có 5 thẻ vàng và 3 thẻ hồng, không có thẻ tím nên không thể rút được thẻ tím.","en":"The box only has 5 yellow and 3 pink cards, so drawing a purple card is impossible."},
          {"loai":"bang","cot":[{"vi":"Màu thẻ","en":"Card"},{"vi":"Số thẻ","en":"Count"}],"hang":[[{"vi":"Vàng","en":"Yellow"},"5"],[{"vi":"Hồng","en":"Pink"},"3"]],"alt":{"vi":"Bảng số thẻ trong hộp: Vàng 5 thẻ, Hồng 3 thẻ.","en":"Table of cards in the box: 5 yellow and 3 pink."}}),
        q("m2-ch-judge-tt1", "m2-chance", 0,
          {"vi":"Trong tủ có các chiếc áo như bảng. Nhắm mắt lấy 1 chiếc, có lấy được áo trắng không?","en":"The table shows shirts in a drawer. Pick 1 with eyes closed. Can you get a white shirt?"},
          {"vi":"Có thể","en":"Possible"},
          [{"vi":"Chắc chắn","en":"Certain","loi":{"vi":"Ngoài áo trắng, trong tủ còn chiếc áo màu nào khác nữa không nhỉ?","en":"Besides white shirts, is there any other colour of shirt in the drawer?"}},
            {"vi":"Không thể","en":"Impossible","loi":{"vi":"Con nhìn bảng xem trong tủ có sẵn áo trắng hay không nhé.","en":"Look at the table to see if there are any white shirts inside."}}],
          {"vi":"Tủ có 5 áo trắng nhưng vẫn còn 2 áo xanh, nên lấy được áo trắng là có thể.","en":"The drawer has 5 white shirts and 2 green shirts, so picking white is possible."},
          {"loai":"bang","cot":[{"vi":"Màu áo","en":"Shirt"},{"vi":"Số chiếc","en":"Count"}],"hang":[[{"vi":"Trắng","en":"White"},"5"],[{"vi":"Xanh","en":"Green"},"2"]],"alt":{"vi":"Bảng số áo trong tủ: áo Trắng 5 chiếc, áo Xanh 2 chiếc.","en":"Table of shirts in the drawer: White 5, Green 2."}}),
        q("m2-ch-judge-tt2", "m2-chance", 1,
          {"vi":"Lấy 1 khối gỗ không nhìn. Tùng bảo chắc chắn ra khối đỏ vì đỏ nhiều hơn. Tùng đúng không?","en":"Pick 1 block without looking. Tung says red is certain as there are more. Is Tung right?"},
          {"vi":"Sai, chỉ có thể","en":"No, only possible"},
          [{"vi":"Đúng, chắc chắn","en":"Yes, certain","loi":{"vi":"Trong hộp có phải tất cả đều màu đỏ không, hay vẫn còn màu khác nữa?","en":"Are all the blocks in the box red, or is another colour still in there?"}},
            {"vi":"Sai, không thể","en":"No, impossible","loi":{"vi":"Trong hộp có sẵn khối màu đỏ không nhỉ? Con nhìn lại bảng nhé.","en":"Are there red blocks inside the box? Look at the table again."}}],
          {"vi":"Hộp còn 2 khối vàng bên cạnh 7 khối đỏ, nên ra khối đỏ chỉ là có thể, không chắc chắn.","en":"There are still 2 yellow blocks beside the 7 red ones, so red is only possible, not certain."},
          {"loai":"bang","cot":[{"vi":"Màu khối","en":"Block"},{"vi":"Số khối","en":"Count"}],"hang":[[{"vi":"Đỏ","en":"Red"},"7"],[{"vi":"Vàng","en":"Yellow"},"2"]],"alt":{"vi":"Bảng số khối gỗ trong hộp: màu Đỏ 7 khối, màu Vàng 2 khối.","en":"Table of blocks in the box: Red 7, Yellow 2."}}),
        q("m2-ch-reason-de1", "m2-chance", 1,
          {"vi":"Trong hộp có các cúc áo như bảng. Lấy 1 chiếc không nhìn, có lấy được cúc cam không?","en":"The table shows buttons in a box. Pick 1 without looking. Can you get an orange button?"},
          {"vi":"Có thể","en":"Possible"},
          [{"vi":"Không thể","en":"Impossible","loi":{"vi":"Dù rất ít, trong hộp có chiếc cúc màu cam nào không nhỉ?","en":"Even though there are very few, is there an orange button inside the box?"}},
            {"vi":"Chắc chắn","en":"Certain","loi":{"vi":"Trong hộp có phải toàn cúc cam hay còn cúc màu khác nữa?","en":"Are all the buttons orange, or are there buttons of another colour too?"}}],
          {"vi":"Trong hộp vẫn có 1 chiếc cúc cam bên cạnh 8 chiếc cúc đen, nên lấy được cúc cam là có thể.","en":"There is still 1 orange button alongside 8 black ones, so picking orange is possible."},
          {"loai":"bang","cot":[{"vi":"Màu cúc","en":"Button"},{"vi":"Số chiếc","en":"Count"}],"hang":[[{"vi":"Đen","en":"Black"},"8"],[{"vi":"Cam","en":"Orange"},"1"]],"alt":{"vi":"Bảng số cúc áo trong hộp: màu Đen 8 chiếc, màu Cam 1 chiếc.","en":"Table of buttons in the box: Black 8, Orange 1."}}),
        q("m2-ch-reason-de2", "m2-chance", 0,
          {"vi":"Bỏ hết cúc tím ra khỏi giỏ rồi lấy 1 chiếc, không nhìn. Có ra cúc xanh không?","en":"Take out all the purple buttons, then pick 1 without looking. Can you get a green one?"},
          {"vi":"Chắc chắn","en":"Certain"},
          [{"vi":"Có thể","en":"Possible","loi":{"vi":"Sau khi lấy hết màu tím ra ngoài, trong giỏ còn lại những màu nào nhỉ?","en":"After taking all purple ones out, what colours are left in the basket?"}},
            {"vi":"Không thể","en":"Impossible","loi":{"vi":"Con đọc kĩ xem mình bỏ màu nào ra ngoài và màu nào còn ở trong giỏ nhé.","en":"Check carefully which colour was removed and which colour stays inside."}}],
          {"vi":"Bỏ hết 3 cúc tím thì giỏ chỉ còn 5 cúc xanh, nên chắc chắn lấy ra cúc xanh.","en":"Removing all 3 purple buttons leaves only 5 green ones, so getting green is certain."},
          {"loai":"bang","cot":[{"vi":"Màu cúc","en":"Button"},{"vi":"Số chiếc","en":"Count"}],"hang":[[{"vi":"Tím","en":"Purple"},"3"],[{"vi":"Xanh","en":"Green"},"5"]],"alt":{"vi":"Bảng số cúc trong giỏ trước khi đổi: màu Tím 3 chiếc, màu Xanh 5 chiếc.","en":"Table of buttons in the basket before changing: Purple 3, Green 5."}}),
        q("m2-ch-reason-tt1", "m2-chance", 2,
          {"vi":"Mi rút hai lần đều ra ruy băng đỏ, lần nào cũng bỏ lại hộp. Lần ba có ra đỏ không?","en":"Mi drew red twice and put it back each time. Can the third ribbon be red?"},
          {"vi":"Có thể","en":"Possible"},
          [{"vi":"Chắc chắn","en":"Certain","loi":{"vi":"Khi bỏ dải ruy băng lại hộp, trong hộp đang có mấy màu tất cả nhỉ?","en":"Once the ribbon goes back in, how many colours are in the box now?"}},
            {"vi":"Không thể","en":"Impossible","loi":{"vi":"Trong hộp vẫn còn dải ruy băng đỏ chứ? Con nhìn lại bảng nhé.","en":"Are red ribbons still in the box? Check the table again."}}],
          {"vi":"Bỏ lại hộp thì hộp vẫn có 4 đỏ và 4 vàng, nên lần sau lấy được màu đỏ là có thể.","en":"Returning it keeps 4 red and 4 yellow ribbons in the box, so red is still possible."},
          {"loai":"bang","cot":[{"vi":"Ruy băng","en":"Ribbon"},{"vi":"Số dải","en":"Count"}],"hang":[[{"vi":"Đỏ","en":"Red"},"4"],[{"vi":"Vàng","en":"Yellow"},"4"]],"alt":{"vi":"Bảng số dải ruy băng trong hộp: Đỏ 4 dải, Vàng 4 dải.","en":"Table of ribbons in the box: Red 4, Yellow 4."}}),
        q("m2-ch-reason-tt2", "m2-chance", 2,
          {"vi":"Thêm 2 viên phấn vàng vào hộp phấn trắng. Vy nói giờ lấy phấn trắng là có thể. Vy đúng không?","en":"Add 2 yellow chalks to a box of white chalks. Vy says getting white is now possible. Right?"},
          {"vi":"Đúng, có hai màu","en":"Yes, two colours"},
          [{"vi":"Sai, vẫn chắc chắn","en":"No, still certain","loi":{"vi":"Sau khi bỏ thêm phấn vàng, trong hộp còn toàn màu trắng nữa không nhỉ?","en":"After adding yellow chalks, is everything in the box still white?"}},
            {"vi":"Sai, thành không thể","en":"No, now impossible","loi":{"vi":"Những viên phấn trắng ban đầu có bị lấy ra khỏi hộp không nhỉ?","en":"Were the white chalks taken out of the box?"}}],
          {"vi":"Hộp lúc này có 6 phấn trắng và 2 phấn vàng nên lấy ra phấn trắng là có thể. Vy nói đúng.","en":"The box now holds 6 white and 2 yellow chalks, so getting white is possible. Vy is right."},
          {"loai":"bang","cot":[{"vi":"Màu phấn","en":"Chalk"},{"vi":"Số viên","en":"Count"}],"hang":[[{"vi":"Trắng","en":"White"},"6"],[{"vi":"Vàng","en":"Yellow"},"0"]],"alt":{"vi":"Bảng số phấn ban đầu trong hộp: Trắng 6 viên, Vàng 0 viên.","en":"Table of chalks in the box at first: White 6, Yellow 0."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);
