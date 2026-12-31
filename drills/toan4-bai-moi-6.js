/* Bộ luyện Toán 4 cho các bài mới, phần 6: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-4.test.js.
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
    var kind = /đúng chưa/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan4BaiMoi6Drills = [
    {
      id: "toan4-bm-chan-le", title: {"vi":"Toán 4 · Số chẵn, số lẻ","en":"Maths 4 · Even and odd"}, goal: GOAL,
      levels: [
        lv("m4-eo-identify", "Nhận ra số chẵn, số lẻ", "Spot even and odd numbers"),
        lv("m4-eo-reason", "Đoán chẵn lẻ không cần tính", "Even or odd without working out")
      ],
      questions: [
        q("m4-eo-identify-de1", "m4-even-odd", 1,
          {"vi":"Bảng ghi mã số của sách trên bốn kệ. Kệ nào có một cuốn mang mã là số chẵn?","en":"The table shows the book codes on four shelves. Which shelf has a book with an even code?"},
          {"vi":"Kệ B","en":"Shelf B"},
          [{"vi":"Kệ A","en":"Shelf A","loi":{"vi":"Số 8 305 bắt đầu bằng 8. Nhưng chữ số hàng đơn vị là mấy?","en":"8 305 starts with 8. But what is its ones digit?"}},
            {"vi":"Kệ D","en":"Shelf D","loi":{"vi":"Số 4 805 có chữ số 4 và 8, nhưng chúng đứng ở hàng nào?","en":"4 805 has a 4 and an 8, but which places are they in?"}},
            {"vi":"Không kệ nào","en":"No shelf","loi":{"vi":"Con xem lại các chữ số hàng đơn vị. Số 0 là chẵn hay lẻ?","en":"Look at the ones digits again. Is 0 even or odd?"}}],
          {"vi":"Chỉ cần nhìn chữ số hàng đơn vị. Mã 13 540 ở kệ B tận cùng là 0 nên là số chẵn. Các mã khác đều là số lẻ.","en":"Just look at the ones digit. Code 13 540 on Shelf B ends in 0, so it is even. All the other codes are odd."},
          {"loai":"bang","cot":[{"vi":"Kệ","en":"Shelf"},{"vi":"Sách 1","en":"Book 1"},{"vi":"Sách 2","en":"Book 2"}],"hang":[[{"vi":"Kệ A","en":"Shelf A"},"2 417","8 305"],[{"vi":"Kệ B","en":"Shelf B"},"13 540","6 821"],[{"vi":"Kệ C","en":"Shelf C"},"7 913","24 609"],[{"vi":"Kệ D","en":"Shelf D"},"4 805","9 111"]],"alt":{"vi":"Bảng mã sách trên bốn kệ: Kệ A có 2 417 và 8 305; Kệ B có 13 540 và 6 821; Kệ C có 7 913 và 24 609; Kệ D có 4 805 và 9 111.","en":"Table of book codes on four shelves: Shelf A has 2 417 and 8 305; Shelf B has 13 540 and 6 821; Shelf C has 7 913 and 24 609; Shelf D has 4 805 and 9 111."}}),
        q("m4-eo-identify-de2", "m4-even-odd", 3,
          {"vi":"Dùng đủ bốn thẻ chữ số trong bảng để ghép số lẻ bé nhất có bốn chữ số. Đó là số nào?","en":"Use all four digit cards in the table to make the smallest 4-digit odd number. What is it?"},
          {"vi":"4 057","en":"4 057"},
          [{"vi":"4 075","en":"4 075","loi":{"vi":"Số này lẻ rồi. Con thử đổi chỗ 5 và 7 xem số nào bé hơn.","en":"This is odd. Swap the 5 and the 7. Which number is smaller?"}},
            {"vi":"4 570","en":"4 570","loi":{"vi":"Chữ số hàng đơn vị là mấy? Số này đã lẻ chưa?","en":"What is the ones digit? Is this number odd yet?"}},
            {"vi":"5 047","en":"5 047","loi":{"vi":"Số này lẻ rồi. Hàng nghìn có dùng thẻ bé hơn 5 được không?","en":"This is odd. Could the thousands place use a card smaller than 5?"}}],
          {"vi":"Số có bốn chữ số không bắt đầu bằng 0, nên hàng nghìn là 4, hàng trăm là 0. Hàng đơn vị phải lẻ: xếp 5 rồi 7 thì bé hơn, được 4 057.","en":"A 4-digit number cannot start with 0, so 4 goes first, then 0. The ones digit must be odd: 5 then 7 is smaller, giving 4 057."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Chữ số","en":"Digit"}],"hang":[[{"vi":"Thẻ 1","en":"Card 1"},"4"],[{"vi":"Thẻ 2","en":"Card 2"},"7"],[{"vi":"Thẻ 3","en":"Card 3"},"0"],[{"vi":"Thẻ 4","en":"Card 4"},"5"]],"alt":{"vi":"Bảng ghi bốn thẻ chữ số: Thẻ 1 là 4, Thẻ 2 là 7, Thẻ 3 là 0, Thẻ 4 là 5.","en":"Table showing four digit cards: Card 1 is 4, Card 2 is 7, Card 3 is 0, Card 4 is 5."}}),
        q("m4-eo-identify-tt1", "m4-even-odd", 0,
          {"vi":"Minh nghĩ ra một số chẵn có hai chữ số. Đổi chỗ hai chữ số thì được một số lẻ. Số nào có thể là số của Minh?","en":"Minh thinks of a 2-digit even number. When its two digits swap places, the new number is odd. Which could be Minh’s number?"},
          {"vi":"72","en":"72"},
          [{"vi":"46","en":"46","loi":{"vi":"46 là số chẵn. Đổi chỗ thì được 64: số ấy chẵn hay lẻ?","en":"46 is even. Swap the digits to get 64: is that even or odd?"}},
            {"vi":"27","en":"27","loi":{"vi":"Con đọc lại: số lúc đầu của Minh là chẵn hay lẻ?","en":"Read again: is Minh’s first number even or odd?"}},
            {"vi":"35","en":"35","loi":{"vi":"Đổi chỗ thì được số lẻ thật. Còn số lúc đầu thì sao?","en":"Swapping does give an odd number. But what about the first number?"}}],
          {"vi":"72 tận cùng là 2 nên là số chẵn. Đổi chỗ thành 27, tận cùng là 7 nên là số lẻ. Chữ số hàng đơn vị quyết định chẵn hay lẻ.","en":"72 ends in 2, so it is even. Swapped, it is 27, which ends in 7, so it is odd. The ones digit decides."}),
        q("m4-eo-identify-tt2", "m4-even-odd", 2,
          {"vi":"Dãy tủ ở trường đánh số liên tiếp từ 21 đến 30. Nếu lắp thêm ba tủ số 31, 32 và 33 vào cuối dãy thì cả dãy có mấy tủ mang số chẵn?","en":"School lockers are numbered in order from 21 to 30. If three more lockers, 31, 32 and 33, are added at the end, how many lockers have even numbers?"},
          {"vi":"6 tủ","en":"6 lockers"},
          [{"vi":"5 tủ","en":"5 lockers","loi":{"vi":"Đó là số tủ chẵn của dãy cũ. Trong ba tủ mới có số chẵn nào không?","en":"That is the old row. Do any of the three new lockers have an even number?"}},
            {"vi":"7 tủ","en":"7 lockers","loi":{"vi":"Con viết ba số mới ra rồi khoanh số chẵn. Có mấy số?","en":"Write the three new numbers and circle the even ones. How many are there?"}},
            {"vi":"8 tủ","en":"8 lockers","loi":{"vi":"Con tính cả ba tủ mới. Tủ nào cũng mang số chẵn sao?","en":"This counts all three new lockers. Are they all even?"}}],
          {"vi":"Từ 21 đến 30 có 5 số chẵn: 22, 24, 26, 28, 30. Trong 31, 32, 33 chỉ có 32 là số chẵn. Vậy có 5 + 1 = 6 tủ.","en":"From 21 to 30 there are 5 even numbers: 22, 24, 26, 28, 30. Of 31, 32 and 33, only 32 is even. So 5 + 1 = 6 lockers."}),
        q("m4-eo-reason-de1", "m4-even-odd", 2,
          {"vi":"Biểu đồ ghi số quyển vở ba tổ góp. Gom hết vở lại rồi buộc từng cặp 2 quyển thì thế nào? Con thử nghĩ mà không cộng.","en":"The chart shows the notebooks three teams gave. All the notebooks are tied in pairs. What happens? Try to tell without adding."},
          {"vi":"Thừa 1 quyển","en":"1 notebook is left over"},
          [{"vi":"Vừa hết, không thừa","en":"They all fit, none left","loi":{"vi":"Mỗi tổ thừa 1 quyển. Ba quyển thừa ấy ghép đôi có hết không?","en":"Each team has 1 left over. Do those three make pairs with none left?"}},
            {"vi":"Thừa 3 quyển","en":"3 notebooks are left over","loi":{"vi":"Có 3 quyển thì buộc thêm được một cặp nữa không?","en":"With 3 notebooks, can you tie one more pair?"}},
            {"vi":"Không cộng thì không biết được","en":"You cannot tell without adding","loi":{"vi":"Con xét riêng từng tổ: buộc từng cặp thì mỗi tổ thừa mấy quyển?","en":"Take one team at a time. In pairs, how many does each team have left?"}}],
          {"vi":"15, 25 và 35 đều là số lẻ nên mỗi tổ thừa 1 quyển. Hai quyển thừa thành một cặp, còn lại đúng 1 quyển.","en":"15, 25 and 35 are all odd, so each team has 1 left over. Two of those make a pair, so just 1 is left."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"so":25,"nhan":{"vi":"Tổ 2","en":"Team 2"}},{"so":35,"nhan":{"vi":"Tổ 3","en":"Team 3"}}],"alt":{"vi":"Biểu đồ cột số quyển vở của ba tổ (mỗi vạch 5 quyển): Tổ 1 có 15 quyển, Tổ 2 có 25 quyển, Tổ 3 có 35 quyển.","en":"Bar chart of notebooks for three teams (each tick 5 books): Team 1 has 15, Team 2 has 25, Team 3 has 35."}}),
        q("m4-eo-reason-de2", "m4-even-odd", 0,
          {"vi":"Hà muốn biết tổng 130 + 245 + 118 là chẵn hay lẻ, như trong sơ đồ. Bài làm của Hà đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Ha wants to know if 130 + 245 + 118 is even or odd, as shown. Is Ha’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 1","en":"It goes wrong at step 1"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con thử tính tổng: chữ số hàng đơn vị là mấy?","en":"Try adding: what is the ones digit of the total?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"245 và 118 đã xếp đúng loại chưa? Con xem cả bước trước đó.","en":"Are 245 and 118 sorted correctly? Check the step before too."}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Hai số lẻ cộng một số chẵn đúng là ra số chẵn. Nhưng ở đây có đúng hai số lẻ không?","en":"Two odd numbers plus an even one do make an even total. But are there really two odd numbers here?"}}],
          {"vi":"130 tận cùng là 0 nên là số chẵn. Vậy chỉ có 245 là số lẻ, tổng phải là số lẻ: 130 + 245 + 118 = 493.","en":"130 ends in 0, so it is even. Only 245 is odd, so the total must be odd: 130 + 245 + 118 = 493."},
          {"loai":"day","o":[{"vi":"130 tận cùng là 0 nên lẻ","en":"130 ends in 0, so odd"},{"vi":"245 lẻ, 118 chẵn","en":"245 is odd, 118 is even"},{"vi":"Hai lẻ, một chẵn: tổng chẵn","en":"Two odd, one even: total even"}],"alt":{"vi":"Sơ đồ ba bước làm của Hà: 130 tận cùng là 0 nên lẻ; tiếp theo 245 lẻ, 118 chẵn; tiếp theo Hai lẻ, một chẵn: tổng chẵn.","en":"Three-step chain of Ha’s work: 130 ends in 0, so odd; then 245 is odd, 118 is even; then Two odd, one even: total even."}}),
        q("m4-eo-reason-tt1", "m4-even-odd", 3,
          {"vi":"Tiệm bánh làm 124 cái buổi sáng, 238 cái buổi chiều và bán được 115 cái. Số bánh còn lại xếp vào hộp 2 cái có vừa hết không?","en":"A bakery makes 124 buns in the morning and 238 in the afternoon, then sells 115. Do the buns left fit into boxes of 2 with none over?"},
          {"vi":"Không, thừa 1 cái","en":"No, 1 is left over"},
          [{"vi":"Có, vì 124 và 238 đều chẵn","en":"Yes, as 124 and 238 are even","loi":{"vi":"Số bánh làm ra là chẵn. Còn số bánh đã bán thì sao?","en":"The number made is even. What about the number sold?"}},
            {"vi":"Không, thừa 5 cái","en":"No, 5 are left over","loi":{"vi":"Có 5 cái thì xếp thêm được hộp 2 cái nữa không?","en":"With 5 buns, can you fill any more boxes of 2?"}},
            {"vi":"Có, vì 115 bé hơn 238","en":"Yes, as 115 is less than 238","loi":{"vi":"Lớn hay bé có cho biết xếp đôi vừa hay không? Con nhìn chữ số hàng đơn vị.","en":"Does bigger or smaller tell you about pairs? Look at the ones digits."}}],
          {"vi":"Chẵn cộng chẵn là chẵn: số bánh làm ra xếp vừa từng đôi. Bán 115 cái là số lẻ nên số còn lại lẻ, thừa 1 cái.","en":"Even plus even is even, so all the buns made fit in pairs. 115 sold is odd, so the number left is odd: 1 over."}),
        q("m4-eo-reason-tt2", "m4-even-odd", 1,
          {"vi":"An và Lan có tất cả 35 viên bi. Điều nào chắc chắn đúng về số bi của hai bạn?","en":"An and Lan have 35 marbles in all. What must be true about the two amounts?"},
          {"vi":"Một số chẵn, một số lẻ","en":"One is even, one is odd"},
          [{"vi":"Cả hai đều là số lẻ","en":"Both are odd","loi":{"vi":"Con thử 15 + 21. Tổng là chẵn hay lẻ?","en":"Try 15 + 21. Is the total even or odd?"}},
            {"vi":"Cả hai đều là số chẵn","en":"Both are even","loi":{"vi":"Con thử 10 + 24. Tổng tận cùng là mấy, có thể là 35 không?","en":"Try 10 + 24. What does it end in? Could the total be 35?"}},
            {"vi":"Hai số bằng nhau","en":"They are equal","loi":{"vi":"Hai số bằng nhau cộng lại thì ra chẵn hay lẻ? Con thử 17 + 17.","en":"What do two equal numbers add up to, even or odd? Try 17 + 17."}}],
          {"vi":"Lẻ cộng lẻ hay chẵn cộng chẵn đều ra số chẵn. 35 là số lẻ nên phải có một số chẵn và một số lẻ, như 15 + 20.","en":"Odd plus odd, or even plus even, gives an even total. 35 is odd, so one is even and one is odd, like 20 + 15."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi6Drills };
})(typeof window === 'undefined' ? globalThis : window);
