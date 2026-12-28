/* Bộ luyện Toán 2 cho các bài mới, phần 4: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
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

  KL.toan2BaiMoi4Drills = [
    {
      id: "toan2-bm-cong-tru-1000", title: {"vi":"Toán 2 · Luyện cộng, trừ trong phạm vi 1 000","en":"Maths 2 · Practise adding and subtracting within 1,000"}, goal: GOAL,
      levels: [
        lv("m2-at-add", "Đặt tính, cộng trong phạm vi 1 000 và ước lượng", "Column addition within 1,000 and estimating"),
        lv("m2-at-sub", "Trừ trong phạm vi 1 000, đổi 1 chục thành 10 đơn vị", "Subtracting within 1,000, swapping 1 ten for 10 ones")
      ],
      questions: [
        q("m2-at-add-de1", "m2-add-sub-1000", 1,
          {"vi":"Hai số viết theo cột như trong bảng. Tổng của hai số là bao nhiêu?","en":"Two numbers are written in columns in the table. What is their sum?"},
          {"vi":"563","en":"563"},
          [{"vi":"553","en":"553","loi":{"vi":"Ở cột đơn vị, 7 cộng 6 được mấy chục và mấy đơn vị nhỉ?","en":"In the ones, how many tens and ones does 7 plus 6 make?"}},
            {"vi":"653","en":"653","loi":{"vi":"Đủ 10 đơn vị thì đổi được một chục hay một trăm?","en":"Do ten ones make one ten or one hundred?"}}],
          {"vi":"347 + 216 = 563: 7 + 6 = 13 viết 3 nhớ 1 sang chục, rồi cộng tiếp được 563.","en":"347 + 216 = 563: 7 + 6 = 13, write 3 carry 1 ten, then add on to get 563."},
          {"loai":"bang","cot":[{"vi":"Trăm","en":"Hund."},{"vi":"Chục","en":"Tens"},{"vi":"Đơn vị","en":"Ones"}],"hang":[["3","4","7"],["2","1","6"]],"alt":{"vi":"Bảng ba cột Trăm, Chục, Đơn vị gồm hai hàng: hàng trên là 3, 4, 7; hàng dưới là 2, 1, 6.","en":"Three-column table for Hundreds, Tens, Ones with two rows: 3, 4, 7 and 2, 1, 6."}}),
        q("m2-at-add-de2", "m2-add-sub-1000", 0,
          {"vi":"Xem bảng số hạt giống. Cả hai hộp có tất cả bao nhiêu hạt?","en":"Look at the seed table. How many seeds are in both boxes altogether?"},
          {"vi":"536 hạt","en":"536 seeds"},
          [{"vi":"436 hạt","en":"436 seeds","loi":{"vi":"Con thử gộp 8 chục với 5 chục xem có đủ 10 chục để đổi không nhé.","en":"Try combining 8 tens and 5 tens: do they make enough to swap?"}},
            {"vi":"546 hạt","en":"546 seeds","loi":{"vi":"Con xoè ngón tay đếm lại xem 8 thêm 5 bằng mấy nhé.","en":"Count on your fingers again to check what 8 plus 5 equals."}}],
          {"vi":"Gộp cả hai hộp: 382 + 154 = 536 hạt (8 chục + 5 chục = 13 chục, đổi 10 chục thành 1 trăm).","en":"Add both boxes: 382 + 154 = 536 seeds (8 tens + 5 tens = 13 tens, swap 10 tens as 1 hundred)."},
          {"loai":"bang","cot":[{"vi":"Hộp hạt","en":"Seed box"},{"vi":"Số hạt","en":"Seeds"}],"hang":[[{"vi":"Hộp A","en":"Box A"},"382"],[{"vi":"Hộp B","en":"Box B"},"154"]],"alt":{"vi":"Bảng số hạt giống: Hộp A có 382 hạt, Hộp B có 154 hạt.","en":"Seed table: Box A has 382 seeds, Box B has 154 seeds."}}),
        q("m2-at-add-tt1", "m2-add-sub-1000", 2,
          {"vi":"Hai lớp gom vỏ hộp giấy như bảng. Ước lượng cả hai lớp gần mấy trăm vỏ?","en":"Two classes collected cartons in the table. About how many hundred altogether?"},
          {"vi":"Gần 700 vỏ","en":"About 700 cartons"},
          [{"vi":"Gần 600 vỏ","en":"About 600 cartons","loi":{"vi":"Con nhìn kĩ số 296: nó nằm gần 200 hơn hay gần 300 hơn nhỉ?","en":"Look closely at 296: is it closer to 200 or to 300?"}},
            {"vi":"Gần 800 vỏ","en":"About 800 cartons","loi":{"vi":"Con xem số 403 nằm sát số tròn trăm nào nhất rồi nhẩm lại nhé.","en":"Check which hundred 403 is closest to, then estimate again."}}],
          {"vi":"Làm tròn 296 thành 300 và 403 thành 400; 300 + 400 = 700 vỏ (tổng thật là 699 vỏ).","en":"Round 296 to 300 and 403 to 400; 300 + 400 = 700 cartons (actual total is 699)."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Vỏ hộp","en":"Cartons"}],"hang":[["2A","296"],["2B","403"]],"alt":{"vi":"Bảng số vỏ hộp giấy: lớp 2A gom 296 vỏ, lớp 2B gom 403 vỏ.","en":"Carton table: Class 2A collected 296 cartons, Class 2B collected 403 cartons."}}),
        q("m2-at-add-tt2", "m2-add-sub-1000", 2,
          {"vi":"An tính tổng số gạch hai ngày trong bảng là 694 viên. An đúng chưa?","en":"An added the tiles from both days in the table and got 694. Is An right?"},
          {"vi":"Đúng, tổng là 694 viên","en":"Right, total is 694 tiles"},
          [{"vi":"Sai, tổng là 684 viên","en":"Wrong, total is 684 tiles","loi":{"vi":"Con tính lại từ hàng đơn vị: 9 cộng 5 có đủ 10 để đổi thêm 1 chục không?","en":"Start from the ones again: does 9 plus 5 make enough to swap 1 ten?"}},
            {"vi":"Sai, tổng là 794 viên","en":"Wrong, total is 794 tiles","loi":{"vi":"Ở hàng chục, sau khi thêm 1 chục đã đủ 10 chục để đổi tiếp chưa nhỉ?","en":"In the tens, after adding 1 ten, is it enough to swap again?"}}],
          {"vi":"An tính đúng: 419 + 275 = 694 viên (9 + 5 = 14 viết 4 nhớ 1 sang chục).","en":"An is right: 419 + 275 = 694 tiles (9 + 5 = 14, write 4 carry 1 ten)."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Số gạch","en":"Tiles"}],"hang":[[{"vi":"Ngày 1","en":"Day 1"},"419"],[{"vi":"Ngày 2","en":"Day 2"},"275"]],"alt":{"vi":"Bảng số gạch lát sân: Ngày 1 có 419 viên, Ngày 2 có 275 viên.","en":"Yard tile table: Day 1 has 419 tiles, Day 2 has 275 tiles."}}),
        q("m2-at-sub-de1", "m2-add-sub-1000", 0,
          {"vi":"Lấy số ở hàng trên trừ số ở hàng dưới thì được bao nhiêu?","en":"Take the bottom number away from the top number. What do you get?"},
          {"vi":"413","en":"413"},
          [{"vi":"423","en":"423","loi":{"vi":"Khi đổi 1 chục sang 10 đơn vị, số chục ban đầu còn lại mấy chục nhỉ?","en":"After swapping 1 ten into 10 ones, how many tens remain?"}},
            {"vi":"427","en":"427","loi":{"vi":"Có 2 đơn vị mà bớt 9 đơn vị thì chưa đủ. Con cần đổi gì trước?","en":"You have 2 ones and must take away 9. What do you need to swap first?"}}],
          {"vi":"Đổi 1 chục sang đơn vị, cột chục còn 3 chục; tính 542 − 129 = 413.","en":"Swap 1 ten into ones leaving 3 tens; 542 − 129 = 413."},
          {"loai":"bang","cot":[{"vi":"Trăm","en":"Hund."},{"vi":"Chục","en":"Tens"},{"vi":"Đơn vị","en":"Ones"}],"hang":[["5","4","2"],["1","2","9"]],"alt":{"vi":"Bảng ba cột Trăm, Chục, Đơn vị: hàng trên là 5, 4, 2; hàng dưới là 1, 2, 9.","en":"Three-column table for Hundreds, Tens, Ones: top row 5, 4, 2; bottom row 1, 2, 9."}}),
        q("m2-at-sub-de2", "m2-add-sub-1000", 1,
          {"vi":"Tủ sách có số quyển và số quyển cho mượn như bảng. Trong tủ còn bao nhiêu quyển?","en":"The table shows the books in a bookcase and the books lent out. How many are left?"},
          {"vi":"443 quyển","en":"443 books"},
          [{"vi":"433 quyển","en":"433 books","loi":{"vi":"Hàng đơn vị là 8 bớt 5. Có cần đổi 1 chục không nhỉ?","en":"In the ones, 8 take away 5. Do you need to swap a ten?"}},
            {"vi":"343 quyển","en":"343 books","loi":{"vi":"Con tính riêng hàng trăm một lần nữa xem còn mấy trăm nhé.","en":"Work out the hundreds once more. How many hundreds are left?"}}],
          {"vi":"Hàng nào cũng đủ để bớt nên không cần đổi: 768 − 325 = 443.","en":"Every column has enough to take away, so no swap is needed: 768 − 325 = 443."},
          {"loai":"bang","cot":[{"vi":"Sách","en":"Books"},{"vi":"Số quyển","en":"Number"}],"hang":[[{"vi":"Trong tủ","en":"In all"},"768"],[{"vi":"Cho mượn","en":"Lent"},"325"]],"alt":{"vi":"Bảng sách: trong tủ có 768 quyển, cho mượn 325 quyển.","en":"Book table: 768 in all, 325 lent out."}}),
        q("m2-at-sub-tt1", "m2-add-sub-1000", 1,
          {"vi":"Phường định trồng cây xanh như bảng. Cần trồng thêm bao nhiêu cây nữa?","en":"The ward plans to plant trees in the table. How many more are needed?"},
          {"vi":"337 cây","en":"337 trees"},
          [{"vi":"347 cây","en":"347 trees","loi":{"vi":"Con thử vẽ 5 bó chục, mở 1 bó ra đơn vị rồi đếm xem còn mấy bó chục nhé.","en":"Picture 5 bundles of ten, open 1 bundle for ones, then count how many remain."}},
            {"vi":"343 cây","en":"343 trees","loi":{"vi":"Có 4 đơn vị mà cần bớt 7 đơn vị thì trước hết con cần đổi gì nhỉ?","en":"With 4 ones needing to subtract 7, what should you swap first?"}}],
          {"vi":"Đổi 1 chục từ 5 chục còn 4 chục; cần trồng thêm 854 − 517 = 337 cây.","en":"Swap 1 ten from 5 tens leaving 4; 854 − 517 = 337 trees still needed."},
          {"loai":"bang","cot":[{"vi":"Trồng cây","en":"Planting"},{"vi":"Số cây","en":"Trees"}],"hang":[[{"vi":"Kế hoạch","en":"Plan"},"854"],[{"vi":"Đã trồng","en":"Planted"},"517"]],"alt":{"vi":"Bảng trồng cây: Kế hoạch 854 cây, Đã trồng 517 cây.","en":"Tree planting table: Plan 854 trees, Planted 517 trees."}}),
        q("m2-at-sub-tt2", "m2-add-sub-1000", 0,
          {"vi":"Bình tính 673 − 249 = 436. Bình đã nhầm ở bước nào?","en":"Binh calculated 673 − 249 = 436. Where did Binh go wrong?"},
          {"vi":"Lấy 9 trừ 3 đơn vị","en":"Subtracted 3 from 9 ones"},
          [{"vi":"Đổi 1 chục mà quên bớt","en":"Swaped ten, forgot to reduce","loi":{"vi":"Nếu đổi 1 chục thì 13 trừ 9 ra chữ số cuối là mấy, có phải 6 không?","en":"If swapping 1 ten, what is 13 minus 9? Would the last digit be 6?"}},
            {"vi":"Trừ nhầm ở cột hàng trăm","en":"Subtracted wrong in hundreds","loi":{"vi":"Con thử nhẩm 6 trừ 2 xem chữ số hàng trăm của Bình có sai không nhé.","en":"Check 6 minus 2: is Binh's hundreds digit actually wrong?"}}],
          {"vi":"Vì 3 không trừ được 9, Bình lấy ngược 9 − 3 = 6. Đúng phải đổi 1 chục: 673 − 249 = 424.","en":"Since 3 cannot subtract 9, Binh reversed it to 9 − 3 = 6. Correctly: 673 − 249 = 424."})
      ]
    },
    {
      id: "toan2-bm-tien", title: {"vi":"Toán 2 · Luyện tiền Việt Nam","en":"Maths 2 · Practise Vietnamese money"}, goal: GOAL,
      levels: [
        lv("m2-mo-read", "Đọc giá trị tờ tiền và so sánh hai nhóm tiền", "Reading note values and comparing two groups of money"),
        lv("m2-mo-count", "Cộng và đổi tiền ngang giá trong phạm vi 1 000 đồng", "Adding and swapping equal money within 1,000 dong")
      ],
      questions: [
        q("m2-mo-read-de1", "m2-money", 2,
          {"vi":"Gộp riêng từng loại tờ trong bảng. Loại nào được nhiều tiền nhất?","en":"Put together the notes of each kind in the table. Which kind makes the most money?"},
          {"vi":"Loại 500 đồng","en":"The 500 dong kind"},
          [{"vi":"Loại 200 đồng","en":"The 200 dong kind","loi":{"vi":"Con cộng các tờ loại này được mấy trăm? So với hai loại kia nhé.","en":"How many hundreds do these notes make? Compare with the other two kinds."}},
            {"vi":"Loại 100 đồng","en":"The 100 dong kind","loi":{"vi":"Loại này có nhiều tờ. Nhưng gộp lại được mấy trăm đồng?","en":"There are many of these notes. But how many hundreds do they make?"}}],
          {"vi":"Ba tờ 100 là 300 đồng, hai tờ 200 là 400 đồng, một tờ 500 là 500 đồng.","en":"Three 100s make 300, two 200s make 400, and one 500 makes 500."},
          {"loai":"bang","cot":[{"vi":"Loại tờ","en":"Note"},{"vi":"Số tờ","en":"Count"}],"hang":[[{"vi":"200 đồng","en":"200 dong"},"2"],[{"vi":"500 đồng","en":"500 dong"},"1"],[{"vi":"100 đồng","en":"100 dong"},"3"]],"alt":{"vi":"Bảng tiền tập đếm: 2 tờ 200 đồng, 1 tờ 500 đồng, 3 tờ 100 đồng.","en":"Play-money table: two 200 dong notes, one 500 dong note, three 100 dong notes."}}),
        q("m2-mo-read-de2", "m2-money", 2,
          {"vi":"Tiền tập đếm ở hai khay như bảng. Khay nào có nhiều tiền hơn?","en":"The table shows play money in two trays. Which tray has more money?"},
          {"vi":"Hai khay bằng nhau","en":"Both trays are equal"},
          [{"vi":"Khay B nhiều hơn","en":"Tray B has more","loi":{"vi":"Con đừng chỉ đếm số tờ; hãy cộng số tiền trên từng tờ ở cả hai khay nhé.","en":"Do not just count notes; add the value on each note in both trays."}},
            {"vi":"Khay A nhiều hơn","en":"Tray A has more","loi":{"vi":"Tờ lớn hơn nhưng ít tờ hơn thì tổng có chắc lớn hơn không? Con cộng thử nhé.","en":"Fewer larger notes do not always make more. Try adding both trays."}}],
          {"vi":"Khay A có 200 + 200 = 400 đồng; Khay B có 100 + 100 + 100 + 100 = 400 đồng nên bằng nhau.","en":"Tray A has 200 + 200 = 400 dong; Tray B has four 100 dong notes = 400 dong, so they are equal."},
          {"loai":"bang","cot":[{"vi":"Khay","en":"Tray"},{"vi":"Loại tờ","en":"Note"},{"vi":"Số tờ","en":"Count"}],"hang":[[{"vi":"Khay A","en":"Tray A"},{"vi":"200 đồng","en":"200 dong"},"2"],[{"vi":"Khay B","en":"Tray B"},{"vi":"100 đồng","en":"100 dong"},"4"]],"alt":{"vi":"Bảng tiền tập đếm: Khay A có 2 tờ 200 đồng; Khay B có 4 tờ 100 đồng.","en":"Play-money table: Tray A has two 200 dong notes; Tray B has four 100 dong notes."}}),
        q("m2-mo-read-tt1", "m2-money", 0,
          {"vi":"Trò bán hàng ở lớp có hai hộp tiền như bảng. Hộp nào nhiều tiền hơn?","en":"The class shop game has two cash boxes in the table. Which has more?"},
          {"vi":"Hộp Y nhiều hơn","en":"Box Y has more"},
          [{"vi":"Hộp X nhiều hơn","en":"Box X has more","loi":{"vi":"Con cộng giá trị các tờ trong từng hộp rồi so hai tổng nhé.","en":"Add the notes in each box, then compare the two totals."}},
            {"vi":"Hai hộp bằng nhau","en":"Both boxes are equal","loi":{"vi":"Con đếm nhẩm từng 200 một bốn lần xem có tới được 1 000 không nhé.","en":"Count on in two-hundreds four times to see if it reaches 1 000."}}],
          {"vi":"Hộp X có 4 tờ 200 đồng là 800 đồng; Hộp Y có 500 + 500 = 1 000 đồng nên Hộp Y nhiều hơn.","en":"Box X has 800 dong; Box Y has 500 + 500 = 1 000 dong, so Box Y has more."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Loại tờ","en":"Note"},{"vi":"Số tờ","en":"Count"}],"hang":[[{"vi":"Hộp X","en":"Box X"},{"vi":"200 đồng","en":"200 dong"},"4"],[{"vi":"Hộp Y","en":"Box Y"},{"vi":"500 đồng","en":"500 dong"},"2"]],"alt":{"vi":"Bảng tiền tập đếm: Hộp X có 4 tờ 200 đồng; Hộp Y có 2 tờ 500 đồng.","en":"Play-money table: Box X has four 200 dong notes; Box Y has two 500 dong notes."}}),
        q("m2-mo-read-tt2", "m2-money", 1,
          {"vi":"Hai túi đang có số tiền bằng nhau. Thêm các tờ như bảng thì túi nào nhiều hơn?","en":"Two pouches hold equal money. Add the notes in the table. Which pouch has more now?"},
          {"vi":"Túi 1 nhiều hơn","en":"Pouch 1 has more"},
          [{"vi":"Túi 2 nhiều hơn","en":"Pouch 2 has more","loi":{"vi":"Tờ của túi 2 có số lớn hơn. Nhưng túi 1 được thêm mấy tờ?","en":"Pouch 2 gets a bigger note. But how many notes does pouch 1 get?"}},
            {"vi":"Vẫn bằng nhau","en":"Still equal","loi":{"vi":"Mỗi túi được thêm bao nhiêu tiền? Con tính từng túi nhé.","en":"How much money goes into each pouch? Work out each one."}}],
          {"vi":"Túi 1 thêm 300 đồng, túi 2 thêm 200 đồng. Lúc đầu bằng nhau nên túi 1 nhiều hơn.","en":"Pouch 1 gets 300 and pouch 2 gets 200. They started equal, so pouch 1 has more."},
          {"loai":"bang","cot":[{"vi":"Túi","en":"Pouch"},{"vi":"Loại tờ","en":"Note"},{"vi":"Số tờ","en":"Count"}],"hang":[[{"vi":"Túi 1","en":"Pouch 1"},{"vi":"100 đồng","en":"100 dong"},"3"],[{"vi":"Túi 2","en":"Pouch 2"},{"vi":"200 đồng","en":"200 dong"},"1"]],"alt":{"vi":"Bảng các tờ thêm vào: túi 1 thêm 3 tờ 100 đồng, túi 2 thêm 1 tờ 200 đồng.","en":"Notes added: three 100 dong notes to pouch 1, one 200 dong note to pouch 2."}}),
        q("m2-mo-count-de1", "m2-money", 1,
          {"vi":"Mỗi hình là 1 tờ 200 đồng. Cả hai túi có tất cả bao nhiêu tiền?","en":"Each picture is one 200 dong note. How much money is in both pouches?"},
          {"vi":"1 000 đồng","en":"1 000 dong"},
          [{"vi":"800 đồng","en":"800 dong","loi":{"vi":"Con đếm kĩ xem cả hai hàng có tất cả mấy hình rồi cộng từng 200 nhé.","en":"Count every picture in both rows carefully, then count on in two-hundreds."}},
            {"vi":"500 đồng","en":"500 dong","loi":{"vi":"Mỗi hình là tờ bao nhiêu đồng? Con đọc lại đề nhé.","en":"What note does each picture stand for? Read the question again."}}],
          {"vi":"Cả hai túi có 2 + 3 = 5 tờ 200 đồng; 200 + 200 + 200 + 200 + 200 = 1 000 đồng.","en":"Both pouches have 2 + 3 = 5 notes of 200 dong, which adds up to 1 000 dong."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"tờ 200 đồng","en":"note (200 dong)"},"hang":[{"soHinh":2,"nhan":{"vi":"Túi A","en":"Pouch A"}},{"soHinh":3,"nhan":{"vi":"Túi B","en":"Pouch B"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 1 tờ 200 đồng: Túi A có 2 hình, Túi B có 3 hình.","en":"Pictograph where each icon is one 200 dong note: Pouch A has 2, Pouch B has 3."}}),
        q("m2-mo-count-de2", "m2-money", 0,
          {"vi":"Một tờ 1 000 đồng đổi ngang giá được mấy tờ 200 đồng?","en":"How many 200 dong notes equal one 1 000 dong note?"},
          {"vi":"5 tờ 200 đồng","en":"5 notes of 200 dong"},
          [{"vi":"2 tờ 200 đồng","en":"2 notes of 200 dong","loi":{"vi":"Hai tờ 200 đồng gộp lại mới được mấy trăm đồng con nhỉ?","en":"How much do two 200 dong notes add up to?"}},
            {"vi":"4 tờ 200 đồng","en":"4 notes of 200 dong","loi":{"vi":"Con thử đếm từng 200 một trên ngón tay tới 1 000 xem cần mấy ngón nhé.","en":"Count up in two-hundreds on your fingers to 1 000: how many fingers?"}}],
          {"vi":"200 + 200 + 200 + 200 + 200 = 1 000 nên 1 tờ 1 000 đồng đổi được 5 tờ 200 đồng.","en":"Five 200 dong notes add up to 1 000 dong, so one 1 000 dong note equals 5 notes of 200 dong."}),
        q("m2-mo-count-tt1", "m2-money", 2,
          {"vi":"Trò bán hàng ở lớp có bảng giá. Nhóm tiền nào vừa đủ mua diều giấy?","en":"The class shop has a price table. Which notes are just enough for the paper kite?"},
          {"vi":"Một tờ 500, một tờ 100","en":"One 500 and one 100"},
          [{"vi":"Hai tờ 200, một tờ 100","en":"Two 200s and one 100","loi":{"vi":"Con cộng thử giá trị các tờ tiền đó xem đã đủ giá ghi trong bảng chưa nhé.","en":"Add those notes together and check if they reach the price in the table."}},
            {"vi":"Một tờ 500, hai tờ 100","en":"One 500 and two 100s","loi":{"vi":"Nhóm này cộng lại có bị thừa ra so với giá ghi trong bảng không con?","en":"Does this group add up to more than the price shown in the table?"}}],
          {"vi":"Diều giấy giá 600 đồng; 500 + 100 = 600 đồng là nhóm vừa đủ.","en":"The paper kite costs 600 dong; 500 + 100 = 600 dong is just enough."},
          {"loai":"bang","cot":[{"vi":"Đồ chơi","en":"Paper toy"},{"vi":"Giá","en":"Price"}],"hang":[[{"vi":"Diều giấy","en":"Paper kite"},{"vi":"600 đồng","en":"600 dong"}],[{"vi":"Hạc giấy","en":"Paper crane"},{"vi":"400 đồng","en":"400 dong"}]],"alt":{"vi":"Bảng giá trò bán hàng: diều giấy 600 đồng, hạc giấy 400 đồng.","en":"Class shop prices: paper kite 600 dong, paper crane 400 dong."}}),
        q("m2-mo-count-tt2", "m2-money", 2,
          {"vi":"Chi cộng tất cả tờ tiền trong bảng được 800 đồng. Chi tính đúng chưa?","en":"Chi added all the notes in the table and got 800 dong. Is Chi right?"},
          {"vi":"Sai, tổng là 1 000 đồng","en":"Wrong, total is 1 000 dong"},
          [{"vi":"Đúng, tổng là 800 đồng","en":"Right, total is 800 dong","loi":{"vi":"Con nhìn kĩ cột số tờ: có loại nào xuất hiện nhiều hơn một tờ không?","en":"Look closely at how many of each note are listed: is any note counted twice?"}},
            {"vi":"Sai, tổng là 900 đồng","en":"Wrong, total is 900 dong","loi":{"vi":"Con cộng lần lượt từng hàng trong bảng xem có bỏ sót tờ nào không nhé.","en":"Add every row in the table one by one to make sure no note is missed."}}],
          {"vi":"Chi quên cộng một tờ 200 đồng. Đúng là 500 + 200 + 200 + 100 = 1 000 đồng.","en":"Chi missed one 200 dong note. Correctly: 500 + 200 + 200 + 100 = 1 000 dong."},
          {"loai":"bang","cot":[{"vi":"Loại tờ","en":"Note"},{"vi":"Số tờ","en":"Count"}],"hang":[[{"vi":"500 đồng","en":"500 dong"},"1"],[{"vi":"200 đồng","en":"200 dong"},"2"],[{"vi":"100 đồng","en":"100 dong"},"1"]],"alt":{"vi":"Bảng số tờ tiền tập đếm: 1 tờ 500 đồng, 2 tờ 200 đồng và 1 tờ 100 đồng.","en":"Play-money table: one 500 dong note, two 200 dong notes and one 100 dong note."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);
