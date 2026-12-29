/* Bộ luyện Toán 2 cho các bài mới, phần 5: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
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
    'tia': function (h) {
      var n = h.o.length, gap = 280 / (n - 1), s = ln(18, 50, 376, 50, INK, 3) + poly([[374, 42], [374, 58], [388, 50]], INK);
      s += box(26, 40, 10, 20, '#f8fafc', '#f8fafc') + ln(27, 60, 31, 40, INK, 2) + ln(33, 60, 37, 40, INK, 2);
      h.o.forEach(function (c, i) {
        var x = 64 + i * gap, v = two(c);
        s += ln(x, 38, x, 62, INK, 3, ' data-part="tick"');
        if (v.vi === '…') s += box(x - 24, 72, 48, 36, '#fef3c7', '#b45309', 6);
        s += sw(x, 98, c);
      });
      return [122, s];
    },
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

  KL.toan2BaiMoi5Drills = [
    {
      id: "toan2-bm-tia-so", title: {"vi":"Toán 2 · Luyện tia số, số liền trước, số liền sau","en":"Maths 2 · Practise number lines, just before, just after"}, goal: GOAL,
      levels: [
        lv("m2-nl-read", "Đọc tia số: xem mỗi vạch hơn nhau mấy, bên phải lớn hơn", "Reading number lines: find the step, right means larger"),
        lv("m2-nl-next", "Tìm số liền trước, số liền sau", "Finding the numbers just before and just after")
      ],
      questions: [
        q("m2-nl-read-de1", "m2-number-line", 1,
          {"vi":"Trên đoạn tia số này, mỗi vạch hơn vạch trước mấy đơn vị?","en":"On this part of a number line, how much does each mark go up by?"},
          {"vi":"10 đơn vị","en":"10 ones"},
          [{"vi":"1 đơn vị","en":"1 one","loi":{"vi":"Từ 30 thêm 1 thì được mấy? Có phải là vạch tiếp theo không?","en":"What is 1 more than 30? Is that the next mark?"}},
            {"vi":"4 đơn vị","en":"4 ones","loi":{"vi":"Con đang đếm số vạch. Từ 30 tới 40 thêm mấy đơn vị?","en":"You counted the marks. How many ones from 30 to 40?"}}],
          {"vi":"Từ 30 tới 40 thêm 10, từ 40 tới 50 cũng thêm 10.","en":"From 30 to 40 adds 10, and from 40 to 50 adds 10 too."},
          {"loai":"tia","o":[{"vi":"30","en":"30"},{"vi":"40","en":"40"},{"vi":"50","en":"50"},{"vi":"60","en":"60"}],"alt":{"vi":"Đoạn tia số có bốn vạch cách đều: 30, 40, 50, 60.","en":"Part of a number line with four even marks: 30, 40, 50, 60."}}),
        q("m2-nl-read-de2", "m2-number-line", 0,
          {"vi":"Đoạn tia số này đếm cách đều. Vạch trống là số mấy?","en":"This part of a number line has equal steps. Which number is missing?"},
          {"vi":"Số 30","en":"Number 30"},
          [{"vi":"Số 26","en":"Number 26","loi":{"vi":"Con nhìn khoảng từ 20 sang 25 xem mỗi vạch hơn nhau mấy nhé?","en":"Check the gap from 20 to 25 to see the step size?"}},
            {"vi":"Số 28","en":"Number 28","loi":{"vi":"Từ số đó tới 35 có bằng khoảng từ 20 tới 25 không con?","en":"Is the gap from that number to 35 the same as 20 to 25?"}}],
          {"vi":"Từ 20 sang 25 tăng 5, nên ô trống là 25 + 5 = 30.","en":"From 20 to 25 adds 5, so the blank is 25 + 5 = 30."},
          {"loai":"tia","o":[{"vi":"20","en":"20"},{"vi":"25","en":"25"},{"vi":"…","en":"…"},{"vi":"35","en":"35"}],"alt":{"vi":"Đoạn tia số có bốn vạch cách đều: 20, 25, ô trống, 35.","en":"Part of a number line with four even marks: 20, 25, blank, 35."}}),
        q("m2-nl-read-tt1", "m2-number-line", 2,
          {"vi":"Một bên đường đánh số nhà tăng thêm 2. Nhà tiếp theo là số mấy?","en":"Houses on one side go up by 2. What is the next house number?"},
          {"vi":"Nhà 38","en":"House 38"},
          [{"vi":"Nhà 37","en":"House 37","loi":{"vi":"Con xem hai nhà đứng sát nhau hơn nhau mấy số nhé?","en":"Check how much two neighbouring house numbers go up by?"}},
            {"vi":"Nhà 40","en":"House 40","loi":{"vi":"Con thử đếm trên ngón tay từ 36 thêm đúng một bước xem sao?","en":"Try counting one step on from 36 on your fingers?"}}],
          {"vi":"Số nhà bên này tăng thêm 2 mỗi căn: 36 + 2 = 38.","en":"House numbers on this side go up by 2: 36 + 2 = 38."},
          {"loai":"day","o":[{"vi":"Nhà 32","en":"House 32"},{"vi":"Nhà 34","en":"House 34"},{"vi":"Nhà 36","en":"House 36"},{"vi":"…","en":"…"}],"alt":{"vi":"Dãy 4 ô số nhà: Nhà 32, Nhà 34, Nhà 36 và một ô dấu ba chấm.","en":"Four house boxes in order: House 32, House 34, House 36 and a dot box."}}),
        q("m2-nl-read-tt2", "m2-number-line", 2,
          {"vi":"Chi nói: vạch của Đức nằm bên phải vạch của Huy. Chi đúng không?","en":"Chi says: Duc's mark sits to the right of Huy's. Is Chi right?"},
          {"vi":"Đúng, vì 81 lớn hơn 72","en":"Right, 81 is larger than 72"},
          [{"vi":"Sai, vì 81 bé hơn 72","en":"Wrong, 81 is less than 72","loi":{"vi":"Con so hàng chục của hai số trong bảng xem số nào lớn hơn?","en":"Compare the tens of those two numbers in the table?"}},
            {"vi":"Sai, số lớn đứng bên trái","en":"Wrong, larger numbers go left","loi":{"vi":"Con nhớ lại khi đi sang phải trên tia số thì số tăng hay giảm?","en":"As you move right on a number line, do numbers grow or shrink?"}}],
          {"vi":"Đức ở vạch 81, Huy ở vạch 72; vì 81 lớn hơn 72 nên 81 ở bên phải.","en":"Duc is at 81 and Huy at 72; 81 is larger, so it sits to the right."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Vạch số","en":"Mark"}],"hang":[["Huy","72"],["Chi","65"],["Đức","81"]],"alt":{"vi":"Bảng 2 cột Bạn và Vạch số: Huy 72, Chi 65, Đức 81.","en":"Table of Child and Mark: Huy 72, Chi 65, Duc 81."}}),
        q("m2-nl-next-de1", "m2-number-line", 0,
          {"vi":"Đoạn tia số này đếm thêm 1 mỗi vạch. Số liền trước của 28 là mấy?","en":"This line part counts by 1s. Which number is just before 28?"},
          {"vi":"Số 27","en":"Number 27"},
          [{"vi":"Số 29","en":"Number 29","loi":{"vi":"Con nhìn xem ô trống đứng bên trái hay bên phải 28 nhé?","en":"Look: is the blank to the left or right of 28?"}},
            {"vi":"Số 18","en":"Number 18","loi":{"vi":"Con thử đếm tiến từ 26 thêm 1 đơn vị xem tới số nào?","en":"Try counting on by 1 from 26: which number comes next?"}}],
          {"vi":"Số liền trước đứng ngay bên trái và kém 1 đơn vị: 28 − 1 = 27.","en":"The number just before sits directly left and is 1 less: 28 − 1 = 27."},
          {"loai":"tia","o":[{"vi":"26","en":"26"},{"vi":"…","en":"…"},{"vi":"28","en":"28"},{"vi":"29","en":"29"}],"alt":{"vi":"Đoạn tia số có bốn vạch cách đều: 26, ô trống, 28, 29.","en":"Part of a number line with four even marks: 26, blank, 28, 29."}}),
        q("m2-nl-next-de2", "m2-number-line", 1,
          {"vi":"Số liền sau của 73 là số nào?","en":"Which number comes just after 73?"},
          {"vi":"Số 74","en":"Number 74"},
          [{"vi":"Số 72","en":"Number 72","loi":{"vi":"Số liền sau lớn hơn hay bé hơn 73 một đơn vị con nhỉ?","en":"Is the number just after 73 one more or one less?"}},
            {"vi":"Số 83","en":"Number 83","loi":{"vi":"Con giơ 1 ngón tay rồi đếm tiếp từ 73 xem ra số nào nhé?","en":"Hold up 1 finger and count on from 73?"}}],
          {"vi":"Số liền sau của 73 hơn 1 đơn vị: 73 + 1 = 74.","en":"The number just after 73 is 1 more: 73 + 1 = 74."}),
        q("m2-nl-next-tt1", "m2-number-line", 1,
          {"vi":"Ba bạn chờ khám răng, cầm ba số liền nhau. Tùng cầm số mấy?","en":"Three children hold tickets in a row at the dentist. What is Tung's number?"},
          {"vi":"Số 20","en":"Number 20"},
          [{"vi":"Số 18","en":"Number 18","loi":{"vi":"Con thử đếm tiến từ 19 thêm 1 đơn vị xem tới số nào nhé?","en":"Count on by 1 from 19: which number comes next?"}},
            {"vi":"Số 29","en":"Number 29","loi":{"vi":"Số đó có nằm giữa 19 và 21 không con nhỉ?","en":"Does that number sit between 19 and 21?"}}],
          {"vi":"Số liền sau của 19 và liền trước của 21 là 19 + 1 = 20.","en":"The number after 19 and before 21 is 19 + 1 = 20."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Số khám","en":"Ticket"}],"hang":[["Vy","19"],["Tùng","…"],["My","21"]],"alt":{"vi":"Bảng 2 cột Bạn và Số khám: Vy 19, Tùng dấu ba chấm, My 21.","en":"Table of Child and Ticket: Vy 19, Tung dot box, My 21."}}),
        q("m2-nl-next-tt2", "m2-number-line", 0,
          {"vi":"Khánh nhìn tia số này, nói số liền trước của 60 là 50. Khánh đúng không?","en":"Khanh looks at this line and says the number just before 60 is 50. Is Khanh right?"},
          {"vi":"Sai, số đó là 59","en":"No, it is 59"},
          [{"vi":"Đúng, 50 ở ngay trước","en":"Yes, 50 is just before","loi":{"vi":"Tia số này mỗi vạch thêm mấy? Số liền trước chỉ kém 1 thôi.","en":"How much does each mark add? The number just before is only 1 less."}},
            {"vi":"Sai, số đó là 61","en":"No, it is 61","loi":{"vi":"Số liền trước thì bé hơn hay lớn hơn 60 con nhỉ?","en":"Is the number just before smaller or larger than 60?"}}],
          {"vi":"Tia số này đếm thêm 10. Số liền trước kém 1 đơn vị: 60 − 1 = 59.","en":"This line counts in tens. The number just before is 1 less: 60 − 1 = 59."},
          {"loai":"tia","o":[{"vi":"40","en":"40"},{"vi":"50","en":"50"},{"vi":"60","en":"60"},{"vi":"70","en":"70"}],"alt":{"vi":"Đoạn tia số có bốn vạch cách đều: 40, 50, 60, 70.","en":"Part of a number line with four even marks: 40, 50, 60, 70."}})
      ]
    },
    {
      id: "toan2-bm-ten-goi", title: {"vi":"Toán 2 · Luyện tổng, hiệu và tên gọi các số","en":"Maths 2 · Practise sums, differences and their parts"}, goal: GOAL,
      levels: [
        lv("m2-sp-sum", "Dùng đúng tên số hạng và tổng", "Using the names addend and sum"),
        lv("m2-sp-diff", "Dùng đúng tên số bị trừ, số trừ và hiệu", "Using the names minuend, subtrahend and difference")
      ],
      questions: [
        q("m2-sp-sum-de1", "m2-sum-parts", 2,
          {"vi":"Phép tính nào có tổng bằng 76?","en":"Which one has a sum of 76?"},
          {"vi":"54 + 22","en":"54 + 22"},
          [{"vi":"98 − 22","en":"98 − 22","loi":{"vi":"Kết quả phép này đúng là 76. Nhưng nó gọi là tổng hay hiệu?","en":"The result is 76. But is it called a sum or a difference?"}},
            {"vi":"76 + 10","en":"76 + 10","loi":{"vi":"Ở đây 76 là số hạng hay là kết quả con nhỉ?","en":"Here, is 76 an addend or the result?"}}],
          {"vi":"54 + 22 = 76, kết quả phép cộng là tổng. Còn 98 − 22 = 76 là hiệu.","en":"54 + 22 = 76, and the result of adding is a sum. 98 − 22 = 76 is a difference."}),
        q("m2-sp-sum-de2", "m2-sum-parts", 2,
          {"vi":"Trong phép tính 41 + 36 = 77, số 41 được gọi là gì?","en":"In 41 + 36 = 77, what is 41 called?"},
          {"vi":"Số hạng","en":"Addend"},
          [{"vi":"Tổng","en":"Sum","loi":{"vi":"Tên đó dành cho kết quả sau dấu bằng. Con nhìn xem 41 đứng đâu?","en":"That name is for the result after equals. Where does 41 sit?"}},
            {"vi":"Số bị trừ","en":"Minuend","loi":{"vi":"Con nhìn lại dấu giữa 41 và 36 là dấu cộng hay dấu trừ nhé?","en":"Check the sign between 41 and 36: is it plus or minus?"}}],
          {"vi":"Trong phép cộng 41 + 36 = 77, hai số 41 và 36 đều là số hạng.","en":"In 41 + 36 = 77, both 41 and 36 are addends."}),
        q("m2-sp-sum-tt1", "m2-sum-parts", 0,
          {"vi":"Bà đếm gà ở hai chuồng như bảng. Tổng số gà là mấy con?","en":"Grandma counts the hens in two coops, as in the table. What is the sum?"},
          {"vi":"58 con","en":"58 hens"},
          [{"vi":"16 con","en":"16 hens","loi":{"vi":"Từ tổng nghĩa là gộp cả hai chuồng hay lấy bớt đi con nhỉ?","en":"Does sum mean put both coops together or take some away?"}},
            {"vi":"28 con","en":"28 hens","loi":{"vi":"Con đếm lại hàng chục của cả hai chuồng xem có mấy chục nhé?","en":"Count the tens of both coops again: how many tens together?"}}],
          {"vi":"Tổng số gà của hai chuồng là 21 + 37 = 58 con.","en":"The sum of hens in both coops is 21 + 37 = 58 hens."},
          {"loai":"bang","cot":[{"vi":"Chuồng","en":"Coop"},{"vi":"Số gà","en":"Hens"}],"hang":[[{"vi":"Chuồng A","en":"Coop A"},"21"],[{"vi":"Chuồng B","en":"Coop B"},"37"]],"alt":{"vi":"Bảng 2 cột Chuồng và Số gà: Chuồng A 21, Chuồng B 37.","en":"Table of Coop and Hens: Coop A 21, Coop B 37."}}),
        q("m2-sp-sum-tt2", "m2-sum-parts", 1,
          {"vi":"Lan nói tổng là 45 vì 45 lớn nhất trong bảng. Lan đúng không?","en":"Lan says the sum is 45, as 45 is the largest number here. Is Lan right?"},
          {"vi":"Sai, tổng là 68","en":"No, the sum is 68"},
          [{"vi":"Đúng, 45 lớn nhất","en":"Yes, 45 is the largest","loi":{"vi":"Trong bảng, 45 mang tên gì? Tổng là số có sẵn hay phải cộng?","en":"What is 45 called in the table? Is a sum given, or do you add to get it?"}},
            {"vi":"Sai, tổng là 22","en":"No, the sum is 22","loi":{"vi":"Con vừa gộp hai số lại hay bớt đi con nhỉ?","en":"Did you put the numbers together or take one away?"}}],
          {"vi":"Tổng là kết quả khi cộng hai số hạng: 23 + 45 = 68.","en":"A sum is what you get by adding both addends: 23 + 45 = 68."},
          {"loai":"bang","cot":[{"vi":"Tên gọi","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số hạng","en":"Addend"},"23"],[{"vi":"Số hạng","en":"Addend"},"45"]],"alt":{"vi":"Bảng tên gọi: số hạng 23, số hạng 45.","en":"Name table: addend 23, addend 45."}}),
        q("m2-sp-diff-de1", "m2-sum-parts", 1,
          {"vi":"Hiệu của hai số trong bảng bằng bao nhiêu?","en":"What is the difference of the two numbers in the table?"},
          {"vi":"Số 47","en":"Number 47"},
          [{"vi":"Số 89","en":"Number 89","loi":{"vi":"Hiệu là kết quả của phép cộng hay phép trừ con nhỉ?","en":"Is a difference the result of adding or subtracting?"}},
            {"vi":"Số 67","en":"Number 67","loi":{"vi":"Con trừ lại hàng chục xem 6 chục bớt 2 chục còn mấy chục nhé?","en":"Check the tens again: 6 tens take away 2 tens leaves how many?"}}],
          {"vi":"Lấy số bị trừ trừ đi số trừ: 68 − 21 = 47.","en":"Take the subtrahend away from the minuend: 68 − 21 = 47."},
          {"loai":"bang","cot":[{"vi":"Tên gọi","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số bị trừ","en":"Minuend"},"68"],[{"vi":"Số trừ","en":"Subtrahend"},"21"],[{"vi":"Hiệu","en":"Difference"},"…"]],"alt":{"vi":"Bảng 2 cột Tên gọi và Số: Số bị trừ 68, Số trừ 21, Hiệu dấu ba chấm.","en":"Table of Name and Number: Minuend 68, Subtrahend 21, Difference dot box."}}),
        q("m2-sp-diff-de2", "m2-sum-parts", 0,
          {"vi":"Trong phép trừ 96 − 42 = 54, số 96 gọi là gì?","en":"In 96 − 42 = 54, what is 96 called?"},
          {"vi":"Số bị trừ","en":"Minuend"},
          [{"vi":"Số trừ","en":"Subtrahend","loi":{"vi":"Số đứng trước dấu trừ là số có lúc đầu hay phần lấy bớt đi?","en":"Is the number before minus the starting amount or the part taken?"}},
            {"vi":"Hiệu","en":"Difference","loi":{"vi":"Kết quả sau dấu bằng mới có tên đó. Con nhìn 96 đứng ở đâu?","en":"That name is for the result after equals. Where does 96 sit?"}}],
          {"vi":"Trong 96 − 42 = 54, số 96 đứng trước dấu trừ nên là số bị trừ.","en":"In 96 − 42 = 54, 96 sits before the minus sign, so it is the minuend."}),
        q("m2-sp-diff-tt1", "m2-sum-parts", 2,
          {"vi":"Bà hái rau rồi đem bán như bảng dưới. Số nào là số bị trừ?","en":"Grandma picked and sold spinach as shown. Which is the minuend?"},
          {"vi":"Số 48","en":"Number 48"},
          [{"vi":"Số 16","en":"Number 16","loi":{"vi":"Số bị trừ là số có lúc đầu hay phần đã bán bớt đi con nhỉ?","en":"Is the minuend the starting amount or the part sold?"}},
            {"vi":"Số 32","en":"Number 32","loi":{"vi":"Con vừa tính số bó còn lại. Đó là số lúc đầu hay là kết quả?","en":"You worked out how many are left. Is that the start or the result?"}}],
          {"vi":"48 là số bó rau có lúc đầu để bớt đi 16 bó, nên 48 là số bị trừ.","en":"48 is the starting number of bunches before selling 16, so 48 is the minuend."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Event"},{"vi":"Số bó","en":"Bunches"}],"hang":[[{"vi":"Lúc đầu","en":"At start"},"48"],[{"vi":"Đã bán","en":"Sold"},"16"]],"alt":{"vi":"Bảng 2 cột Việc và Số bó: Lúc đầu 48, Đã bán 16.","en":"Table of Event and Bunches: At start 48, Sold 16."}}),
        q("m2-sp-diff-tt2", "m2-sum-parts", 2,
          {"vi":"Long nói hiệu của 75 và 23 là 98. Long đúng không?","en":"Long says the difference of 75 and 23 is 98. Is Long right?"},
          {"vi":"Sai, hiệu là 52","en":"No, it is 52"},
          [{"vi":"Đúng, gộp lại được 98","en":"Yes, they make 98","loi":{"vi":"Gộp hai số lại thì được tổng hay hiệu con nhỉ?","en":"When you put two numbers together, is that a sum or a difference?"}},
            {"vi":"Sai, hiệu là 42","en":"No, it is 42","loi":{"vi":"Con làm phép trừ là đúng rồi. Xem lại 7 chục bớt 2 chục nhé.","en":"Subtracting is right. Check 7 tens take away 2 tens again."}}],
          {"vi":"Hiệu là kết quả phép trừ: 75 − 23 = 52. Còn 98 là tổng.","en":"A difference is the result of subtracting: 75 − 23 = 52. 98 is the sum."},
          {"loai":"bang","cot":[{"vi":"Tên gọi","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số bị trừ","en":"Minuend"},"75"],[{"vi":"Số trừ","en":"Subtrahend"},"23"]],"alt":{"vi":"Bảng tên gọi: số bị trừ 75, số trừ 23.","en":"Name table: minuend 75, subtrahend 23."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi5Drills };
})(typeof window === 'undefined' ? globalThis : window);
