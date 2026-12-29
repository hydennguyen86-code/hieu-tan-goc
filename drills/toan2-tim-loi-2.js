/* Bộ luyện Toán 2 tìm chỗ nhầm và đổi một dữ kiện, phần 2: 8 kĩ năng, mỗi kĩ năng thêm 4 câu (tt5 bài của bạn đúng chưa, tt6 đổi một điều, tt7 nghĩ ngược, tt8 đời thực).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan2-tim-loi-2.test.js.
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

  KL.toan2TimLoi2Drills = [
    {
      id: "toan2-tl-nhan-chia", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: nhân, chia với 2 và 5","en":"Maths 2 · Spot the slip, change one thing: times and divide by 2 and 5"}, goal: GOAL,
      levels: [
        lv("m2-tm-mul", "Hiểu phép nhân, dùng bảng 2 và bảng 5", "Understanding multiplication, using the 2s and 5s"),
        lv("m2-tm-div", "Chia đều và chia theo nhóm 2, nhóm 5", "Sharing equally and grouping by 2 or 5")
      ],
      questions: [
        q("m2-tm-mul-tt5", "m2-times-2-5", 0,
          {"vi":"Hà tính 2 × 6 như hình. Hà làm đúng chưa?","en":"Ha works out 2 × 6 as shown. Is it right?"},
          {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con vẽ các nhóm 2 chấm tròn theo phép nhân rồi đếm thử nhé.","en":"Draw the groups of 2 dots for the times sum, then count."}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con xoè tay cộng lại phép cộng ở ô này xem.","en":"Use your fingers to check the adding in this box."}}],
          {"vi":"2 × 6 là 2 được lấy 6 lần: 2 + 2 + 2 + 2 + 2 + 2 = 12.","en":"2 × 6 means 2 taken 6 times: 2 + 2 + 2 + 2 + 2 + 2 = 12."},
          {"loai":"day","o":[{"vi":"1) 2 × 6 là 2 + 6","en":"1) 2 × 6 is 2 + 6"},{"vi":"2) 2 + 6 = 8","en":"2) 2 + 6 = 8"},{"vi":"3) Vậy 2 × 6 = 8","en":"3) So 2 × 6 = 8"}],"alt":{"vi":"Ba ô: 1) 2 × 6 là 2 + 6. 2) 2 + 6 = 8. 3) Vậy 2 × 6 = 8.","en":"Three boxes: 1) 2 × 6 is 2 + 6. 2) 2 + 6 = 8. 3) So 2 × 6 = 8."}}),
        q("m2-tm-mul-tt6", "m2-times-2-5", 1,
          {"vi":"Biết kết quả ở hàng trên. Số nào thay cho dấu hỏi?","en":"You know the top answer. What number replaces the question mark?"},
          {"vi":"35","en":"35"},
          [{"vi":"31","en":"31","loi":{"vi":"Lấy thêm một lần nữa. Mỗi lần lấy là mấy?","en":"One more time is taken. How many is that each time?"}},
            {"vi":"37","en":"37","loi":{"vi":"Số nào được lấy nhiều lần? Con thêm đúng số ấy thôi.","en":"Which number is taken again and again? Add just that number."}}],
          {"vi":"Từ 6 lần lên 7 lần là thêm một lần 5: 30 + 5 = 35.","en":"From 6 times to 7 times is one more 5: 30 + 5 = 35."},
          {"loai":"bang","cot":[{"vi":"Phép nhân","en":"Times sum"},{"vi":"Kết quả","en":"Answer"}],"hang":[["5 × 6","30"],["5 × 7","?"]],"alt":{"vi":"Bảng: 5 × 6 được 30; 5 × 7 chưa biết.","en":"Table: 5 × 6 is 30; 5 × 7 is not known."}}),
        q("m2-tm-mul-tt7", "m2-times-2-5", 2,
          {"vi":"Số nào có cả trong bảng nhân 2 và bảng nhân 5?","en":"Which number is in both the 2 times table and the 5 times table?"},
          {"vi":"10","en":"10"},
          [{"vi":"14","en":"14","loi":{"vi":"Con đếm thêm 5 từ 5 trở đi. Có gặp số này không?","en":"Count up in fives from 5. Do you meet this number?"}},
            {"vi":"15","en":"15","loi":{"vi":"Con đếm thêm 2 từ 2 trở đi. Có gặp số này không?","en":"Count up in twos from 2. Do you meet this number?"}}],
          {"vi":"2 × 5 = 10 và 5 × 2 = 10 nên số 10 có trong cả hai bảng.","en":"2 × 5 = 10 and 5 × 2 = 10, so 10 is in both tables."}),
        q("m2-tm-mul-tt8", "m2-times-2-5", 0,
          {"vi":"Mỗi chậu trồng 5 củ hành. Cô Lan trồng 8 chậu thì cần mấy củ?","en":"Each pot holds 5 onion bulbs. Miss Lan fills 8 pots. How many bulbs?"},
          {"vi":"40 củ","en":"40 bulbs"},
          [{"vi":"13 củ","en":"13 bulbs","loi":{"vi":"Mỗi chậu đều có 5 củ. Con vẽ thử vài chậu xem.","en":"Every pot has 5 bulbs. Try drawing a few pots."}},
            {"vi":"35 củ","en":"35 bulbs","loi":{"vi":"Con đếm thêm 5, mỗi chậu một ngón tay. Đủ số chậu chưa?","en":"Count in fives, one finger for each pot. Have you counted every pot?"}}],
          {"vi":"5 củ được lấy 8 lần: 5 × 8 = 40 củ.","en":"5 bulbs taken 8 times: 5 × 8 = 40 bulbs."}),
        q("m2-tm-div-tt5", "m2-times-2-5", 1,
          {"vi":"Nam tính 20 : 5 như hình. Nam làm đúng chưa?","en":"Nam works out 20 ÷ 5 as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con chia 20 que tính thành các nhóm 5 rồi đếm số nhóm.","en":"Put 20 sticks into groups of 5, then count the groups."}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con đếm thêm 5 bốn lần xem được mấy.","en":"Count in fives four times. What do you get?"}}],
          {"vi":"5 × 4 = 20 nên 20 : 5 = 4. Số cần tìm là số thay cho dấu hỏi.","en":"5 × 4 = 20, so 20 ÷ 5 = 4. We want the number in place of the question mark."},
          {"loai":"day","o":[{"vi":"1) Nghĩ: 5 × ? = 20","en":"1) Think: 5 × ? = 20"},{"vi":"2) 5 × 4 = 20","en":"2) 5 × 4 = 20"},{"vi":"3) Vậy 20 : 5 = 5","en":"3) So 20 ÷ 5 = 5"}],"alt":{"vi":"Ba ô: 1) Nghĩ 5 × ? = 20. 2) 5 × 4 = 20. 3) Vậy 20 : 5 = 5.","en":"Three boxes: 1) Think 5 × ? = 20. 2) 5 × 4 = 20. 3) So 20 ÷ 5 = 5."}}),
        q("m2-tm-div-tt6", "m2-times-2-5", 2,
          {"vi":"Chia đều mận cho 2 bạn. Lúc sau, mỗi bạn được thêm mấy quả?","en":"Plums are shared equally by 2 children. How many more does each get later?"},
          {"vi":"Thêm 1 quả","en":"1 more"},
          [{"vi":"Thêm 2 quả","en":"2 more","loi":{"vi":"Số quả thêm ấy cho một bạn hay cho cả hai bạn?","en":"Do the extra plums go to one child or to both?"}},
            {"vi":"Không thêm quả nào","en":"No more","loi":{"vi":"Con lấy đồ vật chia thử cả hai lần rồi so nhé.","en":"Share out some objects both times, then compare."}}],
          {"vi":"Có thêm 2 quả, chia cho 2 bạn thì mỗi bạn thêm 1 quả: từ 7 lên 8.","en":"There are 2 more plums. Shared by 2, that is 1 more each: from 7 to 8."},
          {"loai":"bang","cot":[{"vi":"Lần chia","en":"Time"},{"vi":"Số mận","en":"Plums"}],"hang":[[{"vi":"Lúc đầu","en":"At first"},"14"],[{"vi":"Lúc sau","en":"Later"},"16"]],"alt":{"vi":"Bảng số mận: lúc đầu 14 quả, lúc sau 16 quả.","en":"Table of plums: 14 at first, 16 later."}}),
        q("m2-tm-div-tt7", "m2-times-2-5", 0,
          {"vi":"Chia đều hết lê cho các bạn như bảng. Có mấy bạn?","en":"All the pears are shared equally, as in the table. How many children?"},
          {"vi":"2 bạn","en":"2 children"},
          [{"vi":"9 bạn","en":"9 children","loi":{"vi":"Con phát thử: mỗi bạn nhận đủ phần rồi mới tới bạn sau.","en":"Try it: give one child a full share, then go to the next."}},
            {"vi":"27 bạn","en":"27 children","loi":{"vi":"Số bạn nhiều hơn cả số lê thì chia thế nào?","en":"How could there be more children than pears?"}}],
          {"vi":"Mỗi bạn 9 quả, 9 + 9 = 18 nên có 2 bạn: 18 : 2 = 9.","en":"Each child gets 9, and 9 + 9 = 18, so there are 2 children: 18 ÷ 2 = 9."},
          {"loai":"bang","cot":[{"vi":"Điều cần biết","en":"What"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số quả lê","en":"Pears"},"18"],[{"vi":"Mỗi bạn","en":"Each child"},"9"],[{"vi":"Số bạn","en":"Children"},"?"]],"alt":{"vi":"Bảng: có 18 quả lê, mỗi bạn 9 quả, số bạn chưa biết.","en":"Table: 18 pears, 9 for each child, number of children not known."}}),
        q("m2-tm-div-tt8", "m2-times-2-5", 1,
          {"vi":"Cô có 45 tờ giấy màu, phát mỗi nhóm 5 tờ. Phát đủ cho mấy nhóm?","en":"A teacher has 45 sheets of paper and gives 5 to each group. How many groups?"},
          {"vi":"9 nhóm","en":"9 groups"},
          [{"vi":"40 nhóm","en":"40 groups","loi":{"vi":"Cô phát cho một nhóm thôi hay nhiều nhóm?","en":"Does the teacher give paper to just one group?"}},
            {"vi":"8 nhóm","en":"8 groups","loi":{"vi":"Con đếm thêm 5 tới 45, mỗi lần gập một ngón tay.","en":"Count in fives up to 45, one finger each time."}}],
          {"vi":"Mỗi nhóm 5 tờ: 45 : 5 = 9, vì 5 × 9 = 45.","en":"5 sheets each: 45 ÷ 5 = 9, because 5 × 9 = 45."})
      ]
    },
    {
      id: "toan2-tl-so-1000", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: các số đến 1 000","en":"Maths 2 · Spot the slip, change one thing: numbers to 1 000"}, goal: GOAL,
      levels: [
        lv("m2-nk-read", "Đọc, viết số đến 1 000 theo trăm, chục, đơn vị", "Reading and writing numbers to 1,000 by place value"),
        lv("m2-nk-cmp", "Thêm một trăm và so sánh số có ba chữ số", "Adding a hundred and comparing 3-digit numbers")
      ],
      questions: [
        q("m2-nk-read-tt5", "m2-numbers-1000", 2,
          {"vi":"Mai viết số năm trăm linh sáu như hình. Mai làm đúng chưa?","en":"Mai writes five hundred and six as shown. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con đọc to số Mai viết. Có giống tên số trong đề không?","en":"Read Mai’s number aloud. Does it match the name in the question?"}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Từ “năm trăm” cho con biết có mấy tấm trăm?","en":"How many hundreds does “five hundred” tell you?"}}],
          {"vi":"“Linh sáu” là 0 chục và 6 đơn vị, nên viết là 506.","en":"“And six” means 0 tens and 6 ones, so we write 506."},
          {"loai":"day","o":[{"vi":"1) Có 5 trăm","en":"1) There are 5 hundreds"},{"vi":"2) Có 6 chục, 0 đơn vị","en":"2) There are 6 tens, 0 ones"},{"vi":"3) Viết là 560","en":"3) Write 560"}],"alt":{"vi":"Ba ô: 1) Có 5 trăm. 2) Có 6 chục, 0 đơn vị. 3) Viết là 560.","en":"Three boxes: 1) There are 5 hundreds. 2) There are 6 tens, 0 ones. 3) Write 560."}}),
        q("m2-nk-read-tt6", "m2-numbers-1000", 0,
          {"vi":"Thêm 1 chục que tính vào số que trong bảng. Được số nào?","en":"Add 1 ten stick bundle to the sticks in the table. What number is it?"},
          {"vi":"Số 400","en":"400"},
          [{"vi":"Số 391","en":"391","loi":{"vi":"Con thêm một que lẻ hay thêm cả một chục?","en":"Did you add one single stick or a whole ten?"}},
            {"vi":"Số 490","en":"490","loi":{"vi":"Con thêm vào hàng nào? Một chục khác một trăm ở đâu?","en":"Which place did you add to? How is a ten different from a hundred?"}}],
          {"vi":"9 chục thêm 1 chục là 10 chục, tức 1 trăm. 3 trăm và 1 trăm là 400.","en":"9 tens and 1 ten make 10 tens, which is 1 hundred. 3 hundreds and 1 hundred make 400."},
          {"loai":"bang","cot":[{"vi":"Trăm","en":"Hundreds"},{"vi":"Chục","en":"Tens"},{"vi":"Đơn vị","en":"Ones"}],"hang":[["3","9","0"]],"alt":{"vi":"Bảng số que: 3 trăm, 9 chục, 0 đơn vị.","en":"Table of sticks: 3 hundreds, 9 tens, 0 ones."}}),
        q("m2-nk-read-tt7", "m2-numbers-1000", 1,
          {"vi":"Số nào thêm 1 thì được 1 000?","en":"Which number becomes 1 000 when you add 1?"},
          {"vi":"999","en":"999"},
          [{"vi":"990","en":"990","loi":{"vi":"Con đếm tiếp thêm 1 từ số này. Số kế tiếp là số nào?","en":"Count on by 1 from this number. What comes next?"}},
            {"vi":"900","en":"900","loi":{"vi":"Từ số này tới 1 000 còn mấy trăm nữa?","en":"How many hundreds are left from here to 1 000?"}}],
          {"vi":"999 thêm 1 là đủ 10 trăm, tức 1 000.","en":"999 and 1 more make 10 hundreds, which is 1 000."}),
        q("m2-nk-read-tt8", "m2-numbers-1000", 2,
          {"vi":"Loa gọi: “Mời số bảy trăm mười lăm.” Phiếu nào được gọi?","en":"The speaker says, “Number seven hundred and fifteen, please.” Which ticket is it?"},
          {"vi":"Phiếu 715","en":"Ticket 715"},
          [{"vi":"Phiếu 750","en":"Ticket 750","loi":{"vi":"Con đọc to số trên phiếu này. Nghe có giống loa không?","en":"Read this ticket aloud. Does it sound like the speaker?"}},
            {"vi":"Phiếu 705","en":"Ticket 705","loi":{"vi":"Ở phiếu này, hàng chục có gì?","en":"What is in the tens place on this ticket?"}}],
          {"vi":"Bảy trăm mười lăm gồm 7 trăm, 1 chục, 5 đơn vị.","en":"Seven hundred and fifteen is 7 hundreds, 1 ten and 5 ones."}),
        q("m2-nk-cmp-tt5", "m2-numbers-1000", 1,
          {"vi":"Long so sánh 498 và 512 như hình. Long làm đúng chưa?","en":"Long compares 498 and 512 as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Hàng nào có giá trị lớn nhất trong số có ba chữ số?","en":"Which place is worth the most in a three-digit number?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Chữ số 9 đang ở hàng nào? Con xếp thử bằng tấm trăm.","en":"Which place is the 9 in? Try it with hundred squares."}}],
          {"vi":"So từ hàng trăm: 4 trăm bé hơn 5 trăm nên 498 bé hơn 512.","en":"Start with the hundreds: 4 hundreds is less than 5 hundreds, so 498 is less than 512."},
          {"loai":"day","o":[{"vi":"1) So hàng trăm trước","en":"1) Compare hundreds first"},{"vi":"2) 4 trăm bé hơn 5 trăm","en":"2) 4 hundreds is less than 5"},{"vi":"3) 498 bé hơn 512","en":"3) 498 is less than 512"}],"alt":{"vi":"Ba ô: 1) So hàng trăm trước. 2) 4 trăm bé hơn 5 trăm. 3) 498 bé hơn 512.","en":"Three boxes: 1) Compare hundreds first. 2) 4 hundreds is less than 5 hundreds. 3) 498 is less than 512."}}),
        q("m2-nk-cmp-tt6", "m2-numbers-1000", 0,
          {"vi":"Hai thẻ cùng ghi 305. Thêm vào mỗi thẻ như bảng thì thẻ nào lớn hơn?","en":"Both cards say 305. After adding as in the table, which card is larger?"},
          {"vi":"Thẻ A","en":"Card A"},
          [{"vi":"Thẻ B","en":"Card B","loi":{"vi":"1 trăm đổi được mấy chục?","en":"How many tens is 1 hundred?"}},
            {"vi":"Hai thẻ vẫn bằng nhau","en":"They are still equal","loi":{"vi":"Hai thẻ có được thêm nhiều như nhau không?","en":"Did both cards get the same amount?"}}],
          {"vi":"1 trăm là 10 chục, nhiều hơn 9 chục. Thẻ A thành 405, thẻ B thành 395.","en":"1 hundred is 10 tens, more than 9 tens. Card A becomes 405, card B becomes 395."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Thêm vào","en":"Add"}],"hang":[["A",{"vi":"1 trăm","en":"1 hundred"}],["B",{"vi":"9 chục","en":"9 tens"}]],"alt":{"vi":"Bảng: thẻ A thêm 1 trăm, thẻ B thêm 9 chục.","en":"Table: card A gets 1 hundred, card B gets 9 tens."}}),
        q("m2-nk-cmp-tt7", "m2-numbers-1000", 2,
          {"vi":"Số trong bảng lớn hơn 465. Chữ số bị che là chữ số nào?","en":"The number in the table is larger than 465. What is the hidden digit?"},
          {"vi":"Chữ số 7","en":"7"},
          [{"vi":"Chữ số 6","en":"6","loi":{"vi":"Con đặt chữ số này vào rồi so tới hàng đơn vị nhé.","en":"Put this digit in, then compare as far as the ones."}},
            {"vi":"Chữ số 5","en":"5","loi":{"vi":"Con đặt chữ số này vào rồi so hàng chục nhé.","en":"Put this digit in, then compare the tens."}}],
          {"vi":"472 lớn hơn 465. Còn 462 và 452 đều bé hơn 465.","en":"472 is larger than 465. But 462 and 452 are both smaller than 465."},
          {"loai":"bang","cot":[{"vi":"Trăm","en":"Hundreds"},{"vi":"Chục","en":"Tens"},{"vi":"Đơn vị","en":"Ones"}],"hang":[["4","?","2"]],"alt":{"vi":"Bảng: 4 trăm, hàng chục bị che, 2 đơn vị.","en":"Table: 4 hundreds, the tens digit is hidden, 2 ones."}}),
        q("m2-nk-cmp-tt8", "m2-numbers-1000", 1,
          {"vi":"Bảng ghi đường từ trường tới ba nơi. Nơi nào gần trường nhất?","en":"The table shows how far three places are from school. Which is nearest?"},
          {"vi":"Chợ","en":"Market"},
          [{"vi":"Công viên","en":"Park","loi":{"vi":"Số này có mấy trăm? Có nơi nào ít trăm hơn không?","en":"How many hundreds here? Does any place have fewer?"}},
            {"vi":"Nhà sách","en":"Bookshop","loi":{"vi":"Gần nhất thì số mét phải thế nào?","en":"If it is the nearest, what must the metres be like?"}}],
          {"vi":"Gần nhất là số mét bé nhất. 780 chỉ có 7 trăm nên bé hơn 807 và 870.","en":"Nearest means the fewest metres. 780 has only 7 hundreds, so it is less than 807 and 870."},
          {"loai":"bang","cot":[{"vi":"Nơi đến","en":"Place"},{"vi":"Đường đi","en":"Distance"}],"hang":[[{"vi":"Công viên","en":"Park"},"807 m"],[{"vi":"Nhà sách","en":"Bookshop"},"870 m"],[{"vi":"Chợ","en":"Market"},"780 m"]],"alt":{"vi":"Bảng đường đi: công viên 807 mét, nhà sách 870 mét, chợ 780 mét.","en":"Table of distances: park 807 metres, bookshop 870 metres, market 780 metres."}})
      ]
    },
    {
      id: "toan2-tl-cong-tru-1000", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: cộng, trừ trong phạm vi 1 000","en":"Maths 2 · Spot the slip, change one thing: add and take away to 1 000"}, goal: GOAL,
      levels: [
        lv("m2-at-add", "Đặt tính, cộng trong phạm vi 1 000 và ước lượng", "Column addition within 1,000 and estimating"),
        lv("m2-at-sub", "Trừ trong phạm vi 1 000, đổi 1 chục thành 10 đơn vị", "Subtracting within 1,000, swapping 1 ten for 10 ones")
      ],
      questions: [
        q("m2-at-add-tt5", "m2-add-sub-1000", 0,
          {"vi":"Chi tính 326 + 148 như hình. Chi làm đúng chưa?","en":"Chi works out 326 + 148 as shown. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con đặt tính rồi làm lại từ hàng đơn vị xem.","en":"Write it in columns and work again from the ones."}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Con lấy que tính gộp 6 và 8 lại. Đủ một bó chục chưa?","en":"Put 6 and 8 sticks together. Is there a full ten?"}}],
          {"vi":"Hàng chục phải cộng cả 1 vừa nhớ: 2 + 4 + 1 = 7. Tổng là 474.","en":"The tens must include the 1 we carried: 2 + 4 + 1 = 7. The total is 474."},
          {"loai":"day","o":[{"vi":"1) 6 + 8 = 14, viết 4 nhớ 1","en":"1) 6 + 8 = 14, write 4, carry 1"},{"vi":"2) 2 + 4 = 6, viết 6","en":"2) 2 + 4 = 6, write 6"},{"vi":"3) 3 + 1 = 4, viết 4","en":"3) 3 + 1 = 4, write 4"}],"alt":{"vi":"Ba ô: 1) 6 + 8 = 14, viết 4 nhớ 1. 2) 2 + 4 = 6, viết 6. 3) 3 + 1 = 4, viết 4.","en":"Three boxes: 1) 6 + 8 = 14, write 4, carry 1. 2) 2 + 4 = 6, write 6. 3) 3 + 1 = 4, write 4."}}),
        q("m2-at-add-tt6", "m2-add-sub-1000", 2,
          {"vi":"Xem hai phép cộng trong bảng. Tổng lúc sau thế nào so với lúc đầu?","en":"Look at the two sums in the table. How does the later total compare?"},
          {"vi":"Vẫn như lúc đầu","en":"The same as before"},
          [{"vi":"Nhiều hơn 10","en":"10 more","loi":{"vi":"Số thứ hai lớn lên. Còn số thứ nhất thì sao?","en":"The second number grew. What about the first?"}},
            {"vi":"Ít hơn 10","en":"10 less","loi":{"vi":"Số thứ nhất bé đi. Còn số thứ hai thì sao?","en":"The first number shrank. What about the second?"}}],
          {"vi":"Bớt 10 ở số này, thêm 10 vào số kia nên tổng không đổi: đều là 370.","en":"Take 10 from one number and give 10 to the other: both totals are 370."},
          {"loai":"bang","cot":[{"vi":"Lúc","en":"When"},{"vi":"Phép cộng","en":"Sum"}],"hang":[[{"vi":"Lúc đầu","en":"At first"},"240 + 130"],[{"vi":"Lúc sau","en":"Later"},"230 + 140"]],"alt":{"vi":"Bảng: lúc đầu 240 + 130, lúc sau 230 + 140.","en":"Table: at first 240 + 130, later 230 + 140."}}),
        q("m2-at-add-tt7", "m2-add-sub-1000", 1,
          {"vi":"Tổng của hai số là 580. Số nào thay cho dấu hỏi?","en":"The two numbers add up to 580. What number replaces the question mark?"},
          {"vi":"235","en":"235"},
          [{"vi":"925","en":"925","loi":{"vi":"Con thử cộng số này với số đã biết. Có ra 580 không?","en":"Add this to the number you know. Do you get 580?"}},
            {"vi":"245","en":"245","loi":{"vi":"Con cộng thử lại từ hàng đơn vị nhé.","en":"Check by adding again, starting with the ones."}}],
          {"vi":"Lấy tổng trừ số đã biết: 580 − 345 = 235. Thử lại: 345 + 235 = 580.","en":"Take the known number from the total: 580 − 345 = 235. Check: 345 + 235 = 580."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số thứ nhất","en":"First"},"345"],[{"vi":"Số thứ hai","en":"Second"},"?"],[{"vi":"Tổng","en":"Total"},"580"]],"alt":{"vi":"Bảng: số thứ nhất 345, số thứ hai chưa biết, tổng 580.","en":"Table: first number 345, second number not known, total 580."}}),
        q("m2-at-add-tt8", "m2-add-sub-1000", 0,
          {"vi":"Cô Hoa đi hai chặng như bảng để tới chợ. Cô đi tất cả mấy mét?","en":"Miss Hoa walks two parts to the market, as in the table. How many metres in all?"},
          {"vi":"620 m","en":"620 m"},
          [{"vi":"520 m","en":"520 m","loi":{"vi":"4 chục và 8 chục có đủ một trăm không?","en":"Do 4 tens and 8 tens make a full hundred?"}},
            {"vi":"60 m","en":"60 m","loi":{"vi":"Cô đi hết cả hai chặng. Đường đi dài ra hay ngắn lại?","en":"Miss Hoa walks both parts. Does the walk get longer or shorter?"}}],
          {"vi":"Gộp hai chặng: 340 + 280 = 620 m.","en":"Put the two parts together: 340 + 280 = 620 m."},
          {"loai":"bang","cot":[{"vi":"Chặng","en":"Part"},{"vi":"Đường dài","en":"Length"}],"hang":[["1","340 m"],["2","280 m"]],"alt":{"vi":"Bảng: chặng một 340 mét, chặng hai 280 mét.","en":"Table: part one 340 metres, part two 280 metres."}}),
        q("m2-at-sub-tt5", "m2-add-sub-1000", 2,
          {"vi":"Tú tính 784 − 359 như hình. Tú làm đúng chưa?","en":"Tu works out 784 − 359 as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"4 đơn vị có đủ để bớt 9 không? Phải đổi gì?","en":"Are 4 ones enough to take away 9? What must be swapped?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Lúc đầu có 8 chục. Một chục đã đi đâu?","en":"There were 8 tens at first. Where did one ten go?"}}],
          {"vi":"Đổi 1 chục nên còn 7 chục. Trừ từng hàng được 425.","en":"One ten was swapped, so 7 tens are left. Taking away each place gives 425."},
          {"loai":"day","o":[{"vi":"1) Đổi 1 chục: 14 − 9 = 5","en":"1) Swap 1 ten: 14 − 9 = 5"},{"vi":"2) Còn 7 chục: 7 − 5 = 2","en":"2) 7 tens left: 7 − 5 = 2"},{"vi":"3) 7 − 3 = 4, được 425","en":"3) 7 − 3 = 4, so 425"}],"alt":{"vi":"Ba ô: 1) Đổi 1 chục: 14 − 9 = 5. 2) Còn 7 chục: 7 − 5 = 2. 3) 7 − 3 = 4, được 425.","en":"Three boxes: 1) Swap 1 ten: 14 − 9 = 5. 2) 7 tens left: 7 − 5 = 2. 3) 7 − 3 = 4, so 425."}}),
        q("m2-at-sub-tt6", "m2-add-sub-1000", 1,
          {"vi":"Xem hai phép trừ trong bảng. Hiệu lúc sau thế nào so với lúc đầu?","en":"Look at the two take-aways in the table. How does the later answer compare?"},
          {"vi":"Ít hơn 10","en":"10 less"},
          [{"vi":"Nhiều hơn 10","en":"10 more","loi":{"vi":"Có 54 cái kẹo, bớt nhiều hơn thì còn nhiều hay ít?","en":"If you take away more sweets, are more left or fewer?"}},
            {"vi":"Vẫn như lúc đầu","en":"The same as before","loi":{"vi":"Số nào trong hai phép trừ đã đổi?","en":"Which number changed between the two take-aways?"}}],
          {"vi":"Bớt đi nhiều hơn 10 thì còn lại ít hơn 10: từ 330 xuống 320.","en":"Taking away 10 more leaves 10 less: from 330 down to 320."},
          {"loai":"bang","cot":[{"vi":"Lúc","en":"When"},{"vi":"Phép trừ","en":"Take away"}],"hang":[[{"vi":"Lúc đầu","en":"At first"},"540 − 210"],[{"vi":"Lúc sau","en":"Later"},"540 − 220"]],"alt":{"vi":"Bảng: lúc đầu 540 − 210, lúc sau 540 − 220.","en":"Table: at first 540 − 210, later 540 − 220."}}),
        q("m2-at-sub-tt7", "m2-add-sub-1000", 0,
          {"vi":"Cửa hàng bán trứng như bảng. Lúc đầu có mấy quả trứng?","en":"A shop sells eggs as in the table. How many eggs were there at first?"},
          {"vi":"375 quả","en":"375 eggs"},
          [{"vi":"119 quả","en":"119 eggs","loi":{"vi":"Lúc đầu phải nhiều hơn hay ít hơn số còn lại?","en":"At first, were there more eggs than are left, or fewer?"}},
            {"vi":"365 quả","en":"365 eggs","loi":{"vi":"Con cộng lại hàng đơn vị. Có đủ một chục mới không?","en":"Add the ones again. Do they make a new ten?"}}],
          {"vi":"Gộp số đã bán và số còn lại: 128 + 247 = 375 quả.","en":"Put the sold eggs and the eggs left together: 128 + 247 = 375 eggs."},
          {"loai":"bang","cot":[{"vi":"Trứng","en":"Eggs"},{"vi":"Số quả","en":"Number"}],"hang":[[{"vi":"Đã bán","en":"Sold"},"128"],[{"vi":"Còn lại","en":"Left"},"247"],[{"vi":"Lúc đầu","en":"At first"},"?"]],"alt":{"vi":"Bảng số trứng: đã bán 128, còn lại 247, lúc đầu chưa biết.","en":"Table of eggs: 128 sold, 247 left, number at first not known."}}),
        q("m2-at-sub-tt8", "m2-add-sub-1000", 2,
          {"vi":"Cuộn dây dài 500 cm, cắt đi 199 cm. Còn lại mấy xăng-ti-mét?","en":"A roll of string is 500 cm long. 199 cm is cut off. How many centimetres are left?"},
          {"vi":"301 cm","en":"301 cm"},
          [{"vi":"299 cm","en":"299 cm","loi":{"vi":"Nếu cắt 200 cm thì còn mấy? Cắt 199 cm thì còn nhiều hay ít hơn thế?","en":"If 200 cm were cut, how much is left? With 199 cm, is it more or less?"}},
            {"vi":"401 cm","en":"401 cm","loi":{"vi":"199 gần số tròn trăm nào? Con thử trừ số ấy trước.","en":"Which hundred is 199 close to? Try taking that away first."}}],
          {"vi":"500 − 200 = 300. Chỉ cắt 199 nên còn nhiều hơn 1: 301 cm.","en":"500 − 200 = 300. Only 199 was cut, so 1 more is left: 301 cm."})
      ]
    },
    {
      id: "toan2-tl-tien", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: tiền Việt Nam","en":"Maths 2 · Spot the slip, change one thing: Vietnamese money"}, goal: GOAL,
      levels: [
        lv("m2-mo-read", "Đọc giá trị tờ tiền và so sánh hai nhóm tiền", "Reading note values and comparing two groups of money"),
        lv("m2-mo-count", "Cộng và đổi tiền ngang giá trong phạm vi 1 000 đồng", "Adding and swapping equal money within 1,000 dong")
      ],
      questions: [
        q("m2-mo-read-tt5", "m2-money", 1,
          {"vi":"Bình so tiền tập đếm như hình. Bình làm đúng chưa?","en":"Binh compares play money as shown. Is it right?"},
          {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con đếm thêm 200, mỗi tờ một ngón tay.","en":"Count up in 200s, one finger for each note."}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con đọc số ghi trên một tờ tiền ở ô này nhé.","en":"Read the number on the one note in this box."}}],
          {"vi":"4 tờ 200 đồng là 200 + 200 + 200 + 200 = 800 đồng, nhiều hơn 500 đồng.","en":"Four 200 dong notes are 200 + 200 + 200 + 200 = 800 dong, more than 500 dong."},
          {"loai":"day","o":[{"vi":"1) 4 tờ 200 là 400 đồng","en":"1) 4 notes of 200 are 400 dong"},{"vi":"2) 1 tờ 500 là 500 đồng","en":"2) 1 note of 500 is 500 dong"},{"vi":"3) Vậy 1 tờ 500 nhiều hơn","en":"3) So 1 note of 500 is more"}],"alt":{"vi":"Ba ô: 1) 4 tờ 200 là 400 đồng. 2) 1 tờ 500 là 500 đồng. 3) Vậy 1 tờ 500 nhiều hơn.","en":"Three boxes: 1) 4 notes of 200 are 400 dong. 2) 1 note of 500 is 500 dong. 3) So 1 note of 500 is more."}}),
        q("m2-mo-read-tt6", "m2-money", 2,
          {"vi":"Hai túi tiền tập đếm như bảng. Thay một tờ ở túi A bằng tờ 500 thì túi A hơn mấy đồng?","en":"Two bags of play money. Swap one note in bag A for a 500. How much more has A?"},
          {"vi":"300 đồng","en":"300 dong"},
          [{"vi":"500 đồng","en":"500 dong","loi":{"vi":"Khi đặt tờ mới vào, tờ cũ còn ở trong túi không?","en":"When the new note goes in, is the old one still in the bag?"}},
            {"vi":"100 đồng","en":"100 dong","loi":{"vi":"Túi A còn một tờ nữa. Con tính cả túi nhé.","en":"Bag A still has another note. Count the whole bag."}}],
          {"vi":"Hai túi đều có 400 đồng. Túi A thành 200 + 500 = 700 đồng, hơn 300 đồng.","en":"Both bags have 400 dong. Bag A becomes 200 + 500 = 700 dong, 300 dong more."},
          {"loai":"bang","cot":[{"vi":"Túi","en":"Bag"},{"vi":"Tiền","en":"Money"}],"hang":[["A",{"vi":"2 tờ 200","en":"2 notes of 200"}],["B",{"vi":"4 tờ 100","en":"4 notes of 100"}]],"alt":{"vi":"Bảng: túi A có 2 tờ 200 đồng, túi B có 4 tờ 100 đồng.","en":"Table: bag A has two 200 dong notes, bag B has four 100 dong notes."}}),
        q("m2-mo-read-tt7", "m2-money", 0,
          {"vi":"Có nhiều tờ 100, 200 và 500 đồng tập đếm. Lấy đúng 700 đồng, ít nhất là mấy tờ?","en":"There are many 100, 200 and 500 play notes. What is the fewest to make 700 dong?"},
          {"vi":"2 tờ","en":"2 notes"},
          [{"vi":"3 tờ","en":"3 notes","loi":{"vi":"Có hai tờ nào gộp lại được bằng một tờ khác không?","en":"Can two of your notes be swapped for one other note?"}},
            {"vi":"7 tờ","en":"7 notes","loi":{"vi":"Con thử bắt đầu bằng tờ có số lớn nhất xem.","en":"Try starting with the note that has the largest number."}}],
          {"vi":"500 + 200 = 700 đồng, chỉ cần 2 tờ. Một tờ thì không có tờ 700.","en":"500 + 200 = 700 dong, just 2 notes. One note cannot do it: there is no 700 note."}),
        q("m2-mo-read-tt8", "m2-money", 1,
          {"vi":"Chơi bán hàng. Nhóm nào thêm đúng một tờ 200 đồng thì có 1 000 đồng?","en":"Playing shop: which group needs just one more 200 note to have 1 000 dong?"},
          {"vi":"Nhóm 3","en":"Group 3"},
          [{"vi":"Nhóm 1","en":"Group 1","loi":{"vi":"Thêm một tờ rồi, nhóm này có mấy đồng?","en":"After adding the note, how much does this group have?"}},
            {"vi":"Nhóm 2","en":"Group 2","loi":{"vi":"Nhóm này cần thêm tờ mấy đồng cho vừa đủ?","en":"Which note would this group need to have just enough?"}}],
          {"vi":"Nhóm 3 có 800 đồng: 800 + 200 = 1 000 đồng.","en":"Group 3 has 800 dong: 800 + 200 = 1 000 dong."},
          {"loai":"cot","donVi":{"vi":"đồng","en":"dong"},"vach":100,"cot":[{"so":600,"nhan":{"vi":"Nhóm 1","en":"Group 1"}},{"so":900,"nhan":{"vi":"Nhóm 2","en":"Group 2"}},{"so":800,"nhan":{"vi":"Nhóm 3","en":"Group 3"}}],"alt":{"vi":"Biểu đồ cột tiền tập đếm: nhóm 1 có 600 đồng, nhóm 2 có 900 đồng, nhóm 3 có 800 đồng.","en":"Bar chart of play money: group 1 has 600 dong, group 2 has 900 dong, group 3 has 800 dong."}}),
        q("m2-mo-count-tt5", "m2-money", 2,
          {"vi":"Chơi bán hàng, An mua hai món giá 300 và 400 đồng. An tính đúng chưa?","en":"Playing shop, An buys two things for 300 and 400 dong. Is the working right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Con xếp các tờ 100 đồng của hai món rồi đếm hết nhé.","en":"Lay out 100 dong notes for both things, then count them all."}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Con đếm tiếp từ 700 lên 1 000, mỗi lần thêm 100.","en":"Count on from 700 to 1 000 in hundreds."}}],
          {"vi":"Hai món hết 700 đồng. 1 000 − 700 = 300 đồng trả lại.","en":"The two things cost 700 dong. 1 000 − 700 = 300 dong change."},
          {"loai":"day","o":[{"vi":"1) 300 + 400 = 700 đồng","en":"1) 300 + 400 = 700 dong"},{"vi":"2) Đưa một tờ 1 000 đồng","en":"2) Give a 1 000 dong note"},{"vi":"3) Được trả lại 300 đồng","en":"3) Get 300 dong back"}],"alt":{"vi":"Ba ô: 1) 300 + 400 = 700 đồng. 2) Đưa một tờ 1 000 đồng. 3) Được trả lại 300 đồng.","en":"Three boxes: 1) 300 + 400 = 700 dong. 2) Give a 1 000 dong note. 3) Get 300 dong back."}}),
        q("m2-mo-count-tt6", "m2-money", 0,
          {"vi":"Chơi bán hàng, con đưa tờ 500 đồng mua cờ rồi đổi ý lấy chong chóng. Bây giờ thế nào?","en":"Playing shop, you give 500 dong for a flag, then choose a pinwheel instead. What happens?"},
          {"vi":"Được trả lại 100 đồng","en":"You get 100 dong back"},
          [{"vi":"Phải đưa thêm 100 đồng","en":"You pay 100 dong more","loi":{"vi":"Món mới đắt hơn hay rẻ hơn món cũ?","en":"Does the new thing cost more or less than the old one?"}},
            {"vi":"Vẫn vừa đủ tiền","en":"It is still just enough","loi":{"vi":"Hai món có cùng giá không?","en":"Do the two things cost the same?"}}],
          {"vi":"Chong chóng giá 400 đồng: 500 − 400 = 100 đồng trả lại.","en":"The pinwheel costs 400 dong: 500 − 400 = 100 dong back."},
          {"loai":"bang","cot":[{"vi":"Món đồ","en":"Thing"},{"vi":"Giá","en":"Price"}],"hang":[[{"vi":"Cờ giấy","en":"Flag"},{"vi":"500 đồng","en":"500 dong"}],[{"vi":"Chong chóng","en":"Pinwheel"},{"vi":"400 đồng","en":"400 dong"}]],"alt":{"vi":"Bảng giá: cờ giấy 500 đồng, chong chóng 400 đồng.","en":"Price table: paper flag 500 dong, pinwheel 400 dong."}}),
        q("m2-mo-count-tt7", "m2-money", 1,
          {"vi":"Chơi bán hàng, mỗi hình là một tờ 100 đồng. Lúc đầu con có mấy đồng?","en":"Playing shop, each picture is a 100 dong note. How much did you have at first?"},
          {"vi":"900 đồng","en":"900 dong"},
          [{"vi":"9 đồng","en":"9 dong","loi":{"vi":"Con vừa đếm số tờ. Mỗi tờ là mấy đồng?","en":"That counts the notes. How much is each note?"}},
            {"vi":"100 đồng","en":"100 dong","loi":{"vi":"Tiền đã tiêu lúc đầu có nằm trong túi con không?","en":"At first, was the spent money still in your pocket?"}}],
          {"vi":"Gộp tiền đã tiêu và còn lại: 500 + 400 = 900 đồng.","en":"Put the spent money and the money left together: 500 + 400 = 900 dong."},
          {"loai":"tranh","moiHinh":100,"vat":{"vi":"đồng","en":"dong"},"hang":[{"soHinh":5,"nhan":{"vi":"Đã tiêu","en":"Spent"}},{"soHinh":4,"nhan":{"vi":"Còn lại","en":"Left"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 100 đồng: đã tiêu 5 hình, còn lại 4 hình.","en":"Picture graph, each picture is 100 dong: 5 pictures spent, 4 pictures left."}}),
        q("m2-mo-count-tt8", "m2-money", 0,
          {"vi":"Chơi bán hàng, con có 1 000 đồng và mua cả hai món. Con còn mấy đồng?","en":"Playing shop, you have 1 000 dong and buy both things. How much is left?"},
          {"vi":"200 đồng","en":"200 dong"},
          [{"vi":"700 đồng","en":"700 dong","loi":{"vi":"Con trả tiền đủ hai món chưa?","en":"Have you paid for both things?"}},
            {"vi":"800 đồng","en":"800 dong","loi":{"vi":"Số này là tiền đã tiêu hay tiền còn lại?","en":"Is this the money spent or the money left?"}}],
          {"vi":"Hai món hết 300 + 500 = 800 đồng. Còn 1 000 − 800 = 200 đồng.","en":"The two things cost 300 + 500 = 800 dong. 1 000 − 800 = 200 dong is left."},
          {"loai":"bang","cot":[{"vi":"Món đồ","en":"Thing"},{"vi":"Giá","en":"Price"}],"hang":[[{"vi":"Kẹp tóc","en":"Hair clip"},{"vi":"300 đồng","en":"300 dong"}],[{"vi":"Sổ tay","en":"Notebook"},{"vi":"500 đồng","en":"500 dong"}]],"alt":{"vi":"Bảng giá: kẹp tóc 300 đồng, sổ tay 500 đồng.","en":"Price table: hair clip 300 dong, notebook 500 dong."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2TimLoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
