/* Bộ luyện Toán 2 cho các bài mới, phần 7: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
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

  KL.toan2BaiMoi7Drills = [
    {
      id: "toan2-bm-uoc-luong", title: {"vi":"Toán 2 · Luyện ước lượng theo nhóm chục","en":"Maths 2 · Practise estimating in tens"}, goal: GOAL,
      levels: [
        lv("m2-et-estimate", "Ước lượng số đồ vật theo nhóm chục", "Estimating how many by groups of ten"),
        lv("m2-et-sense", "Kiểm tra nhóm mẫu, nói \"khoảng\" hay đếm đúng", "Checking the guide group and choosing about or exact")
      ],
      questions: [
        q("m2-et-estimate-de1", "m2-estimate-tens", 1,
          {"vi":"Mỗi hình là một vỉ khoảng 10 quả trứng. Cả ba ngăn có khoảng bao nhiêu quả?","en":"Each picture is a tray of about 10 eggs. About how many eggs are there in all?"},
          {"vi":"Khoảng 70 quả trứng","en":"About 70 eggs"},
          [{"vi":"Khoảng 50 quả trứng","en":"About 50 eggs","loi":{"vi":"Con chỉ tay đếm lại: cả ba ngăn có mấy vỉ trứng?","en":"Point and count again: how many trays are on all three shelves?"}},
            {"vi":"Khoảng 90 quả trứng","en":"About 90 eggs","loi":{"vi":"Con đếm từng vỉ một lần nữa. Có tới 9 vỉ không?","en":"Count each tray once more. Are there really 9 trays?"}}],
          {"vi":"Có 3 + 2 + 2 = 7 vỉ, mỗi vỉ khoảng 10 quả, nên có khoảng 70 quả trứng.","en":"There are 3 + 2 + 2 = 7 trays of about 10 eggs, so there are about 70 eggs."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"quả trứng","en":"eggs"},"hang":[{"soHinh":3,"nhan":{"vi":"Ngăn trên","en":"Top shelf"}},{"soHinh":2,"nhan":{"vi":"Ngăn giữa","en":"Middle"}},{"soHinh":2,"nhan":{"vi":"Ngăn dưới","en":"Bottom"}}],"alt":{"vi":"Mỗi hình là vỉ trứng khoảng 10 quả: ngăn trên 3 hình, ngăn giữa 2 hình, ngăn dưới 2 hình.","en":"Each picture is a tray of about 10 eggs: top shelf 3, middle 2, bottom 2."}}),
        q("m2-et-estimate-de2", "m2-estimate-tens", 0,
          {"vi":"Nhìn bảng về mâm hạt sen. Cả mâm có khoảng bao nhiêu hạt?","en":"Look at the table about the lotus seeds. About how many seeds are on the tray?"},
          {"vi":"Khoảng 80 hạt sen","en":"About 80 seeds"},
          [{"vi":"Khoảng 18 hạt sen","en":"About 18 seeds","loi":{"vi":"Mỗi hàng 10 hạt. Con đếm thêm 10 cho từng hàng: 10, 20, 30…","en":"Each row has 10 seeds. Count on ten for every row: 10, 20, 30…"}},
            {"vi":"Khoảng 60 hạt sen","en":"About 60 seeds","loi":{"vi":"Con giơ một ngón tay cho mỗi hàng. Đã đủ số hàng trong bảng chưa?","en":"Hold up one finger for each row. Do you have all the rows in the table?"}}],
          {"vi":"Mỗi hàng có 10 hạt sen, 8 hàng như thế là 8 chục, tức khoảng 80 hạt sen.","en":"Each row has 10 seeds, so 8 rows make 8 tens, or about 80 seeds."},
          {"loai":"bang","cot":[{"vi":"Phần","en":"Part"},{"vi":"Có","en":"Has"}],"hang":[[{"vi":"1 hàng","en":"1 row"},{"vi":"10 hạt","en":"10 seeds"}],[{"vi":"Cả mâm","en":"Whole tray"},{"vi":"8 hàng","en":"8 rows"}]],"alt":{"vi":"Bảng: 1 hàng có 10 hạt sen, cả mâm có 8 hàng.","en":"Table: 1 row has 10 seeds, the whole tray has 8 rows."}}),
        q("m2-et-estimate-tt1", "m2-estimate-tens", 2,
          {"vi":"Lớp cần khoảng 60 cái bánh. Mỗi khay có khoảng 10 cái. Cần lấy mấy khay?","en":"A class needs about 60 cakes. Each tray holds about 10. How many trays?"},
          {"vi":"6 khay","en":"6 trays"},
          [{"vi":"10 khay","en":"10 trays","loi":{"vi":"10 là số bánh trong một khay. Con đếm 10, 20, 30… tới 60 là mấy lần?","en":"10 is the cakes on one tray. Count 10, 20, 30… How many tens reach 60?"}},
            {"vi":"5 khay","en":"5 trays","loi":{"vi":"Con đếm thử 5 khay: 10, 20, 30, 40, 50. Đã đủ khoảng 60 cái chưa?","en":"Try 5 trays: 10, 20, 30, 40, 50. Is that about 60 yet?"}}],
          {"vi":"60 là 6 chục. Mỗi khay khoảng 1 chục nên cần 6 khay.","en":"60 is 6 tens. Each tray is about 1 ten, so take 6 trays."}),
        q("m2-et-estimate-tt2", "m2-estimate-tens", 2,
          {"vi":"Minh đoán khoảng 30 vỏ chai rồi đếm lại như dãy ô. Con thấy Minh đoán thế nào?","en":"Minh guesses about 30 bottles, then counts them as shown. How good is the guess?"},
          {"vi":"Tốt, rất gần số thật","en":"Good, very close"},
          [{"vi":"Sai, vì lệch 1 vỏ","en":"Wrong, off by one","loi":{"vi":"Nói \"khoảng 30\" thì có cần đúng từng vỏ một không?","en":"When you say \"about 30\", must it match every single bottle?"}},
            {"vi":"Đoán nhiều quá rồi","en":"Much too many","loi":{"vi":"Con so 30 với số đếm được. Hai số cách nhau mấy vỏ?","en":"Compare 30 with the count. How far apart are the two numbers?"}}],
          {"vi":"Đoán 30, đếm được 31, chỉ lệch 1. Đoán như vậy là rất gần.","en":"The guess is 30 and the count is 31, only 1 apart. That is very close."},
          {"loai":"day","o":[{"vi":"Khoanh 10 vỏ chai","en":"Group 10 bottles"},{"vi":"Nhắm được 3 nhóm","en":"See 3 groups"},{"vi":"Đếm thật: 31 vỏ","en":"True count: 31"}],"alt":{"vi":"Dãy 3 ô: Khoanh 10 vỏ chai, rồi Nhắm được 3 nhóm, rồi Đếm thật: 31 vỏ.","en":"Three steps: Group 10 bottles, then See 3 groups, then True count: 31."}}),
        q("m2-et-sense-de1", "m2-estimate-tens", 0,
          {"vi":"Ba bạn khoanh một nhóm sỏi làm mẫu để đếm theo chục. Dùng nhóm của ai?","en":"Three children circle a group of pebbles to count in tens. Whose group do we use?"},
          {"vi":"Nhóm của Huy","en":"Huy’s group"},
          [{"vi":"Nhóm của Chi","en":"Chi’s group","loi":{"vi":"Một chục là mấy viên? Nhóm của Chi đã đủ chưa?","en":"How many pebbles make a ten? Does Chi have enough?"}},
            {"vi":"Nhóm của Vy","en":"Vy’s group","loi":{"vi":"Một chục là mấy viên? Nhóm của Vy thừa hay thiếu?","en":"How many pebbles make a ten? Does Vy have too many or too few?"}}],
          {"vi":"Đếm theo chục thì nhóm mẫu cần đúng 10 viên. Chỉ nhóm của Huy đủ 10.","en":"To count in tens, the group needs exactly 10 pebbles. Only Huy has 10."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Nhóm mẫu","en":"Sample"}],"hang":[["Chi",{"vi":"7 viên","en":"7 pebbles"}],["Huy",{"vi":"10 viên","en":"10 pebbles"}],["Vy",{"vi":"12 viên","en":"12 pebbles"}]],"alt":{"vi":"Bảng nhóm mẫu sỏi của ba bạn: Chi 7 viên, Huy 10 viên, Vy 12 viên.","en":"Table of pebble sample groups: Chi 7 pebbles, Huy 10 pebbles, Vy 12 pebbles."}}),
        q("m2-et-sense-de2", "m2-estimate-tens", 1,
          {"vi":"Cô nói bể có khoảng 40 con cá. Số cá thật có thể là mấy con?","en":"The teacher says the tank has about 40 fish. How many could there really be?"},
          {"vi":"41 con cá","en":"41 fish"},
          [{"vi":"4 con cá","en":"4 fish","loi":{"vi":"Khoảng 40 là khoảng mấy chục? Có 4 con thì được một chục chưa?","en":"About 40 is about how many tens? Do 4 fish even make one ten?"}},
            {"vi":"60 con cá","en":"60 fish","loi":{"vi":"Con đếm từ 40 đến 60 là thêm mấy chục? Có gần nhau không?","en":"From 40 up to 60 is how many more tens? Are they close?"}}],
          {"vi":"Khoảng 40 nghĩa là gần 40, có thể nhiều hơn hay ít hơn vài con, như 41.","en":"About 40 means close to 40, maybe a few more or fewer, such as 41."}),
        q("m2-et-sense-tt1", "m2-estimate-tens", 1,
          {"vi":"Mỗi hình là một khay khoảng 10 cái bánh. Có phải bánh to nhiều cái hơn không?","en":"Each picture is a tray of about 10 cakes. Are there more big cakes?"},
          {"vi":"Không, bánh nhỏ nhiều hơn","en":"No, more small ones"},
          [{"vi":"Phải, vì bánh to chiếm chỗ","en":"Yes, they take more room","loi":{"vi":"Con đếm số khay của mỗi loại. Loại nào nhiều khay hơn?","en":"Count the trays of each kind. Which kind has more trays?"}},
            {"vi":"Hai loại nhiều bằng nhau","en":"Both are the same","loi":{"vi":"Con so hai hàng khay: có dài bằng nhau không?","en":"Compare the two rows of trays. Are they equally long?"}}],
          {"vi":"Bánh to khoảng 20 cái, bánh nhỏ khoảng 40 cái. Bánh to hơn không có nghĩa là nhiều cái hơn.","en":"There are about 20 big cakes and 40 small ones. Bigger cakes do not mean more cakes."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"cái bánh","en":"cakes"},"hang":[{"soHinh":2,"nhan":{"vi":"Bánh to","en":"Big cakes"}},{"soHinh":4,"nhan":{"vi":"Bánh nhỏ","en":"Small cakes"}}],"alt":{"vi":"Mỗi hình là một khay khoảng 10 cái bánh: bánh to 2 hình, bánh nhỏ 4 hình.","en":"Each picture is a tray of about 10 cakes: big cakes 2, small cakes 4."}}),
        q("m2-et-sense-tt2", "m2-estimate-tens", 0,
          {"vi":"Con rải các nhãn dán ra khắp bàn như dãy ô. Bây giờ có khoảng mấy nhãn?","en":"You spread the stickers all over the table, as in the boxes. About how many now?"},
          {"vi":"Vẫn khoảng 40 nhãn","en":"Still about 40"},
          [{"vi":"Tăng lên khoảng 60","en":"Up to about 60","loi":{"vi":"Con xếp 5 que sát nhau rồi tách xa ra. Có thêm que nào không?","en":"Put 5 sticks close together, then move them apart. Are there more sticks?"}},
            {"vi":"Giảm còn khoảng 20","en":"Down to about 20","loi":{"vi":"Lúc rải ra bàn, có nhãn nào bị cất đi không?","en":"While spreading them out, did anyone take a sticker away?"}}],
          {"vi":"Không thêm, không bớt nhãn nào, nên vẫn khoảng 40 nhãn.","en":"No stickers were added or taken away, so there are still about 40."},
          {"loai":"day","o":[{"vi":"Rổ có khoảng 40 nhãn","en":"About 40 in a basket"},{"vi":"Rải ra khắp bàn","en":"Spread them out"},{"vi":"Trông đầy cả bàn","en":"The table looks full"}],"alt":{"vi":"Dãy 3 ô: rổ có khoảng 40 nhãn, rải ra khắp bàn, trông đầy cả bàn.","en":"Three boxes: about 40 in a basket, spread them out, the table looks full."}})
      ]
    },
    {
      id: "toan2-bm-trai-phai", title: {"vi":"Toán 2 · Luyện tính từ trái sang phải","en":"Maths 2 · Practise working left to right"}, goal: GOAL,
      levels: [
        lv("m2-lr-compute", "Tính lần lượt từ trái sang phải", "Working out two steps left to right"),
        lv("m2-lr-story", "Chọn phép tính và giải chuyện hai chặng", "Matching and solving two-step stories")
      ],
      questions: [
        q("m2-lr-compute-de1", "m2-left-to-right", 2,
          {"vi":"Đi theo dãy ô: 63 − 13 + 8 bằng mấy?","en":"Follow the boxes: what is 63 − 13 + 8?"},
          {"vi":"58","en":"58"},
          [{"vi":"42","en":"42","loi":{"vi":"Ô thứ hai bảo con làm gì với số 63? Làm xong rồi mới sang ô sau.","en":"What does the second box do to 63? Finish that before the next box."}},
            {"vi":"50","en":"50","loi":{"vi":"Con dừng ở ô thứ mấy? Còn ô nào phía sau không?","en":"Which box did you stop at? Is there another one after it?"}}],
          {"vi":"Tính từ trái sang phải: 63 − 13 = 50, rồi 50 + 8 = 58.","en":"Work left to right: 63 − 13 = 50, then 50 + 8 = 58."},
          {"loai":"day","o":[{"vi":"Bắt đầu: 63","en":"Start: 63"},{"vi":"Bớt 13","en":"Take away 13"},{"vi":"Thêm 8","en":"Add 8"}],"alt":{"vi":"Dãy 3 ô theo thứ tự: Bắt đầu: 63, rồi Bớt 13, rồi Thêm 8.","en":"Three boxes in order: Start: 63, then Take away 13, then Add 8."}}),
        q("m2-lr-compute-de2", "m2-left-to-right", 2,
          {"vi":"71 − 24 + 15 bằng bao nhiêu?","en":"What is 71 − 24 + 15?"},
          {"vi":"62","en":"62"},
          [{"vi":"32","en":"32","loi":{"vi":"Con đọc phép tính như đọc chữ. Gặp phép nào trước?","en":"Read the sum the way you read words. Which step comes first?"}},
            {"vi":"47","en":"47","loi":{"vi":"Con khoanh từng số đã dùng. Còn số nào chưa dùng?","en":"Circle each number you used. Is any number left?"}}],
          {"vi":"Tính từ trái sang phải: 71 − 24 = 47, rồi 47 + 15 = 62.","en":"Work left to right: 71 − 24 = 47, then 47 + 15 = 62."}),
        q("m2-lr-compute-tt1", "m2-left-to-right", 0,
          {"vi":"Nhìn bảng điểm trò chơi của Nam. Lúc cuối Nam có mấy điểm?","en":"Look at Nam’s game points. How many points does Nam have at the end?"},
          {"vi":"50 điểm","en":"50 points"},
          [{"vi":"26 điểm","en":"26 points","loi":{"vi":"Thưởng thêm thì điểm của Nam tăng hay giảm?","en":"With a bonus, do Nam’s points go up or down?"}},
            {"vi":"38 điểm","en":"38 points","loi":{"vi":"Bảng có mấy dòng? Còn dòng nào chưa dùng không?","en":"How many rows are in the table? Did you use them all?"}}],
          {"vi":"Theo đúng thứ tự: 54 − 16 = 38 điểm, rồi 38 + 12 = 50 điểm.","en":"In order: 54 − 16 = 38 points, then 38 + 12 = 50 points."},
          {"loai":"bang","cot":[{"vi":"Chặng chơi","en":"Round"},{"vi":"Điểm","en":"Points"}],"hang":[[{"vi":"Đầu trận","en":"Start"},"54"],[{"vi":"Bị trừ","en":"Lost"},"16"],[{"vi":"Thưởng thêm","en":"Bonus"},"12"]],"alt":{"vi":"Bảng điểm của Nam: Đầu trận 54, Bị trừ 16, Thưởng thêm 12.","en":"Nam's score table: Start 54, Lost 16, Bonus 12."}}),
        q("m2-lr-compute-tt2", "m2-left-to-right", 1,
          {"vi":"Hà tính 60 − 20 + 15 như dãy ô. Hà sai ở đâu?","en":"Ha works out 60 − 20 + 15 as shown. Where is the mistake?"},
          {"vi":"Bước 2 phải cộng 15","en":"Step 2 should add 15"},
          [{"vi":"Bước 1 phải ra 30","en":"Step 1 should be 30","loi":{"vi":"6 chục bớt 2 chục còn mấy chục?","en":"6 tens take away 2 tens leaves how many tens?"}},
            {"vi":"Phải làm 20 + 15 trước","en":"Do 20 + 15 first","loi":{"vi":"Con đọc phép tính từ trái sang. Phép nào đứng trước?","en":"Read the sum from the left. Which step comes first?"}}],
          {"vi":"Trước số 15 là dấu cộng. Tính đúng là 60 − 20 = 40, rồi 40 + 15 = 55.","en":"There is a plus sign before 15. So 60 − 20 = 40, then 40 + 15 = 55."},
          {"loai":"day","o":[{"vi":"Đề: 60 − 20 + 15","en":"Sum: 60 − 20 + 15"},{"vi":"Bước 1: 60 − 20 = 40","en":"Step 1: 60 − 20 = 40"},{"vi":"Bước 2: 40 − 15 = 25","en":"Step 2: 40 − 15 = 25"}],"alt":{"vi":"Bài của Hà: đề 60 − 20 + 15; bước 1: 60 − 20 = 40; bước 2: 40 − 15 = 25.","en":"Ha’s work: sum 60 − 20 + 15; step 1: 60 − 20 = 40; step 2: 40 − 15 = 25."}}),
        q("m2-lr-story-de1", "m2-left-to-right", 1,
          {"vi":"Nhìn chuyện ở phòng đọc sách. Phép tính nào kể đúng chuyện này?","en":"Look at the reading room story. Which sum tells it?"},
          {"vi":"18 − 6 + 9","en":"18 − 6 + 9"},
          [{"vi":"18 + 6 − 9","en":"18 + 6 − 9","loi":{"vi":"Lúc 6 bạn ra về, phòng đông hơn hay vắng hơn?","en":"When 6 children leave, is the room fuller or emptier?"}},
            {"vi":"18 − 6 − 9","en":"18 − 6 − 9","loi":{"vi":"Lúc 9 bạn bước vào, phòng đông hơn hay vắng hơn?","en":"When 9 children come in, is the room fuller or emptier?"}}],
          {"vi":"Ra về là trừ 6, vào thêm là cộng 9. Viết theo thứ tự: 18 − 6 + 9.","en":"Leaving is minus 6, coming in is plus 9. In order: 18 − 6 + 9."},
          {"loai":"day","o":[{"vi":"Phòng có 18 bạn","en":"18 in the room"},{"vi":"6 bạn ra về","en":"6 leave"},{"vi":"9 bạn vào thêm","en":"9 come in"}],"alt":{"vi":"Dãy 3 ô: phòng có 18 bạn, 6 bạn ra về, 9 bạn vào thêm.","en":"Three boxes: 18 children in the room, 6 leave, 9 come in."}}),
        q("m2-lr-story-de2", "m2-left-to-right", 0,
          {"vi":"Đọc bảng về chùm bóng bay. Phép tính nào tìm số bóng còn lại?","en":"Read the balloon table. Which sum finds the balloons left?"},
          {"vi":"29 + 14 − 11","en":"29 + 14 − 11"},
          [{"vi":"29 − 14 + 11","en":"29 − 14 + 11","loi":{"vi":"Thổi thêm thì số bóng nhiều lên hay ít đi?","en":"If you blow up more, are there more balloons or fewer?"}},
            {"vi":"29 + 14 + 11","en":"29 + 14 + 11","loi":{"vi":"Tặng bóng cho các em rồi thì chùm bóng còn nhiều như cũ không?","en":"After giving some away, is the bunch still as big?"}}],
          {"vi":"Thổi thêm viết dấu cộng, tặng đi viết dấu trừ theo thứ tự: 29 + 14 − 11.","en":"Blowing up more is plus and giving away is minus in order: 29 + 14 − 11."},
          {"loai":"bang","cot":[{"vi":"Lúc","en":"Stage"},{"vi":"Bóng bay","en":"Balloons"}],"hang":[[{"vi":"Ban đầu","en":"At start"},"29"],[{"vi":"Thổi thêm","en":"Blown up"},"14"],[{"vi":"Tặng bé","en":"Given away"},"11"]],"alt":{"vi":"Bảng bóng bay: Ban đầu 29, Thổi thêm 14, Tặng bé 11.","en":"Balloon table: At start 29, Blown up 14, Given away 11."}}),
        q("m2-lr-story-tt1", "m2-left-to-right", 2,
          {"vi":"Nhìn bảng bán vở của một cửa hàng. Cuối ngày còn bao nhiêu quyển?","en":"Look at a shop’s notebook sales. How many are left at the end of the day?"},
          {"vi":"25 quyển","en":"25 notebooks"},
          [{"vi":"41 quyển","en":"41 notebooks","loi":{"vi":"Buổi chiều bán tiếp thì số vở tăng hay giảm so với buổi trưa?","en":"More are sold in the afternoon. Does the number go up or down?"}},
            {"vi":"33 quyển","en":"33 notebooks","loi":{"vi":"Đó là số vở lúc trưa. Buổi chiều có bán nữa không?","en":"That is the number at noon. Were any sold in the afternoon?"}}],
          {"vi":"45 − 12 = 33 quyển, rồi 33 − 8 = 25 quyển.","en":"45 − 12 = 33 notebooks, then 33 − 8 = 25 notebooks."},
          {"loai":"bang","cot":[{"vi":"Lúc","en":"When"},{"vi":"Số vở","en":"Notebooks"}],"hang":[[{"vi":"Mở cửa có","en":"At opening"},"45"],[{"vi":"Sáng bán","en":"Sold a.m."},"12"],[{"vi":"Chiều bán","en":"Sold p.m."},"8"]],"alt":{"vi":"Bảng bán vở: mở cửa có 45, sáng bán 12, chiều bán 8.","en":"Notebook sales: 45 at opening, 12 sold in the morning, 8 sold in the afternoon."}}),
        q("m2-lr-story-tt2", "m2-left-to-right", 2,
          {"vi":"Nếu ô cuối đổi thành mượn thêm 5 quyển, số sách trên kệ thay đổi thế nào?","en":"If the last box becomes 5 more borrowed, how does the number on the shelf change?"},
          {"vi":"Ít đi 10 quyển","en":"10 fewer books"},
          [{"vi":"Ít đi 5 quyển","en":"5 fewer books","loi":{"vi":"Con tính số sách của cả hai chuyện. Hai số cách nhau mấy?","en":"Work out the books in both stories. How far apart are the numbers?"}},
            {"vi":"Vẫn như lúc trước","en":"The same as before","loi":{"vi":"Trả về và mượn đi có làm kệ sách giống nhau không?","en":"Do returning and borrowing do the same thing to the shelf?"}}],
          {"vi":"Trả về 5: 36 − 10 + 5 = 31. Mượn thêm 5: 36 − 10 − 5 = 21. Ít đi 10 quyển.","en":"With 5 returned: 36 − 10 + 5 = 31. With 5 more borrowed: 36 − 10 − 5 = 21. That is 10 fewer."},
          {"loai":"day","o":[{"vi":"Kệ có 36 quyển","en":"36 books on shelf"},{"vi":"Mượn đi 10 quyển","en":"10 borrowed"},{"vi":"Trả về 5 quyển","en":"5 returned"}],"alt":{"vi":"Dãy 3 ô: Kệ có 36 quyển, rồi Mượn đi 10 quyển, rồi Trả về 5 quyển.","en":"Three steps: 36 books on shelf, then 10 borrowed, then 5 returned."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi7Drills };
})(typeof window === 'undefined' ? globalThis : window);
