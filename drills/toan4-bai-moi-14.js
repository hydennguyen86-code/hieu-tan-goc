/* Bộ luyện Toán 4 cho các bài mới, phần 14: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-12.test.js.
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

  KL.toan4BaiMoi14Drills = [
    {
      id: "toan4-bm-chan-le-2", title: {"vi":"Toán 4 · Số chẵn, số lẻ (thêm)","en":"Maths 4 · Even and odd (more)"}, goal: GOAL,
      levels: [
        lv("m4-eo-identify", "Nhận ra số chẵn, số lẻ", "Spot even and odd numbers"),
        lv("m4-eo-reason", "Đoán chẵn lẻ không cần tính", "Even or odd without working out")
      ],
      questions: [
        q("m4-eo-identify-de3", "m4-even-odd", 1,
          {"vi":"Một bên phố chỉ có nhà mang số lẻ, đánh số liên tiếp, bắt đầu như trong bảng. Nhà thứ 5 mang số mấy?","en":"One side of a street has only odd house numbers, in order, starting as in the table. What is the number of the 5th house?"},
          {"vi":"Số 23","en":"Number 23"},
          [{"vi":"Số 19","en":"Number 19","loi":{"vi":"Cách này đếm 15, 16, 17, 18, 19. Bên phố này có nhà số 16 không?","en":"This counts 15, 16, 17, 18, 19. Is there a number 16 on this side?"}},
            {"vi":"Số 21","en":"Number 21","loi":{"vi":"Con viết số của từng nhà rồi đếm xem đây là nhà thứ mấy.","en":"Write each house number and count. Which house is this?"}},
            {"vi":"Số 25","en":"Number 25","loi":{"vi":"Từ nhà thứ 1 tới nhà thứ 5 phải đi qua mấy khoảng?","en":"How many gaps are there from the 1st house to the 5th?"}}],
          {"vi":"Từ nhà thứ 1 tới nhà thứ 5 có 4 khoảng, mỗi khoảng thêm 2: 15, 17, 19, 21, 23.","en":"There are 4 gaps from the 1st house to the 5th, and each adds 2: 15, 17, 19, 21, 23."},
          {"loai":"bang","cot":[{"vi":"Nhà","en":"House"},{"vi":"Số nhà","en":"Number"}],"hang":[[{"vi":"Thứ 1","en":"1st"},"15"],[{"vi":"Thứ 2","en":"2nd"},"17"],[{"vi":"Thứ 5","en":"5th"},"?"]],"alt":{"vi":"Bảng: nhà thứ 1 số 15, nhà thứ 2 số 17, nhà thứ 5 chưa biết số.","en":"Table: the 1st house is 15, the 2nd is 17, the number of the 5th is unknown."}}),
        q("m4-eo-identify-de4", "m4-even-odd", 3,
          {"vi":"Ba số chẵn liên tiếp cộng lại được 42. Số lớn nhất trong ba số đó là số nào?","en":"Three even numbers in a row add up to 42. Which is the largest of the three?"},
          {"vi":"16","en":"16"},
          [{"vi":"14","en":"14","loi":{"vi":"42 : 3 = 14 là số ở giữa. Còn số nào lớn hơn nó?","en":"42 ÷ 3 = 14 is the middle number. Which one is larger?"}},
            {"vi":"15","en":"15","loi":{"vi":"Con nhìn chữ số hàng đơn vị. Số này có phải số chẵn không?","en":"Look at the ones digit. Is this an even number?"}},
            {"vi":"18","en":"18","loi":{"vi":"Con cộng thử số này với hai số chẵn đứng ngay trước nó.","en":"Try adding this number to the two even numbers just before it."}}],
          {"vi":"Số ở giữa là 42 : 3 = 14. Hai số chẵn liên tiếp cách nhau 2, nên ba số là 12, 14, 16.","en":"The middle number is 42 ÷ 3 = 14. Even numbers in a row are 2 apart, so the three are 12, 14 and 16."}),
        q("m4-eo-identify-tt3", "m4-even-odd", 0,
          {"vi":"Một hàng ghế ở sân vận động đánh số liên tiếp từ 40 đến 60. Hàng đó có bao nhiêu ghế mang số lẻ?","en":"A row of seats in a stadium is numbered in order from 40 to 60. How many seats in the row have odd numbers?"},
          {"vi":"10 ghế","en":"10 seats"},
          [{"vi":"11 ghế","en":"11 seats","loi":{"vi":"Đây là số ghế mang số chẵn. Hai đầu hàng là số chẵn hay số lẻ?","en":"This is how many have even numbers. Are the two end seats even or odd?"}},
            {"vi":"20 ghế","en":"20 seats","loi":{"vi":"Cách này lấy 60 − 40. Trong số đó có cả số chẵn không?","en":"This takes 60 − 40. Does that include even numbers too?"}},
            {"vi":"9 ghế","en":"9 seats","loi":{"vi":"Con viết ra các số lẻ từ 41 rồi đếm, nhớ xem số cuối cùng là số nào.","en":"Write out the odd numbers from 41 and count them. What is the last one?"}}],
          {"vi":"Các ghế số lẻ là 41, 43, 45, …, 59. Từ 41 tới 49 có 5 ghế, từ 51 tới 59 có 5 ghế, cả thảy 10 ghế.","en":"The odd seats are 41, 43, 45, …, 59. There are 5 from 41 to 49 and 5 from 51 to 59, so 10 in all."}),
        q("m4-eo-identify-tt4", "m4-even-odd", 2,
          {"vi":"Máy đếm bắt đầu từ số 10, mỗi lần bấm thì thêm 2, nên chỉ hiện số chẵn. Nếu cho máy bắt đầu từ số 11 thì số nào có thể hiện lên?","en":"A counter starts at 10 and adds 2 with each press, so it only shows even numbers. If it starts at 11 instead, which number could it show?"},
          {"vi":"45","en":"45"},
          [{"vi":"12","en":"12","loi":{"vi":"Bắt đầu từ 11, bấm một lần thì máy hiện số nào?","en":"Starting from 11, what does it show after one press?"}},
            {"vi":"70","en":"70","loi":{"vi":"Số này có chữ số hàng chục là 7. Muốn biết chẵn hay lẻ thì nhìn hàng nào?","en":"This has a 7 in the tens place. Which place tells you if a number is odd or even?"}},
            {"vi":"36","en":"36","loi":{"vi":"Con bấm thử vài lần từ 11 và nhìn chữ số hàng đơn vị của các số hiện lên.","en":"Try a few presses from 11 and look at the ones digits you get."}}],
          {"vi":"Từ 11 thêm 2 mãi thì được 13, 15, 17…, toàn số lẻ. Trong bốn số chỉ có 45 là số lẻ.","en":"Adding 2 again and again from 11 gives 13, 15, 17…, all odd. Of the four numbers, only 45 is odd."}),
        q("m4-eo-reason-de3", "m4-even-odd", 2,
          {"vi":"Bảng ghi bốn phép cộng chưa tính. Phép nào có kết quả là số lẻ? Con thử nghĩ mà không cộng.","en":"The table shows four sums that have not been worked out. Which one has an odd answer? Try to tell without adding."},
          {"vi":"Phép C","en":"Sum C"},
          [{"vi":"Phép A","en":"Sum A","loi":{"vi":"Cả hai số đều thừa 1 khi xếp đôi. Hai cái thừa ấy thì sao?","en":"Both numbers leave 1 over when you make pairs. What happens to those two?"}},
            {"vi":"Phép B","en":"Sum B","loi":{"vi":"Hai số này xếp đôi có thừa cái nào không?","en":"Do these two numbers leave any over when you make pairs?"}},
            {"vi":"Phép D","en":"Sum D","loi":{"vi":"Phép này có ba số. Con đếm xem có mấy số lẻ.","en":"This one has three numbers. Count how many of them are odd."}}],
          {"vi":"Phép C có đúng một số lẻ là 39, nên thừa 1. Phép A và phép D có hai số lẻ, hai cái thừa ghép thành một đôi. Phép B không có số lẻ.","en":"Sum C has just one odd number, 39, so 1 is left over. Sums A and D have two odd numbers, and the two left over make a pair. Sum B has none."},
          {"loai":"bang","cot":[{"vi":"Phép","en":"Sum"},{"vi":"Cộng","en":"Add"}],"hang":[["A","47 + 35"],["B","62 + 28"],["C","54 + 39"],["D","13 + 25 + 6"]],"alt":{"vi":"Bảng bốn phép cộng: A là 47 + 35; B là 62 + 28; C là 54 + 39; D là 13 + 25 + 6.","en":"Table of four sums: A is 47 + 35; B is 62 + 28; C is 54 + 39; D is 13 + 25 + 6."}}),
        q("m4-eo-reason-de4", "m4-even-odd", 0,
          {"vi":"Chi muốn biết tổng 35 + 47 + 29 + 61 là chẵn hay lẻ mà không cộng, như trong sơ đồ. Bài làm của Chi đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Chi wants to know if 35 + 47 + 29 + 61 is even or odd without adding, as shown. Is Chi’s work right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Con nhìn chữ số hàng đơn vị của từng số xem có số nào chẵn không.","en":"Look at the ones digit of each number. Is any of them even?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Mỗi số lẻ khi xếp đôi thì thừa mấy?","en":"How many does each odd number leave over when you make pairs?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Con vẽ các cái thừa thành chấm tròn rồi thử ghép đôi.","en":"Draw the ones left over as dots and try to pair them."}}],
          {"vi":"Bốn số lẻ thì có 4 cái thừa, ghép vừa thành 2 đôi nên tổng là số chẵn. Thử lại: 35 + 47 + 29 + 61 = 172.","en":"Four odd numbers leave 4 over, which make 2 pairs, so the sum is even. Check: 35 + 47 + 29 + 61 = 172."},
          {"loai":"day","o":[{"vi":"Cả bốn số đều lẻ","en":"All four numbers are odd"},{"vi":"Có 4 cái thừa ra","en":"4 are left over"},{"vi":"Ghép thành 2 đôi: chẵn","en":"They make 2 pairs: even"}],"alt":{"vi":"Sơ đồ ba bước làm của Chi: Cả bốn số đều lẻ; tiếp theo Có 4 cái thừa ra; tiếp theo Ghép thành 2 đôi: chẵn.","en":"Three-step chain of Chi’s work: All four numbers are odd; then 4 are left over; then They make 2 pairs: even."}}),
        q("m4-eo-reason-tt3", "m4-even-odd", 3,
          {"vi":"Trong nhà xe chỉ có xe đạp hai bánh, xe nào cũng đủ bánh. Bảo đếm được 27 bánh xe. Vì sao biết Bảo đếm nhầm?","en":"A bike shed holds only two-wheeled bikes, and none has a wheel missing. Bao counts 27 wheels. How do we know Bao counted wrong?"},
          {"vi":"Số bánh phải là số chẵn","en":"The number of wheels must be even"},
          [{"vi":"Số bánh phải là số lẻ","en":"The number of wheels must be odd","loi":{"vi":"Con thử với 3 xe: có mấy bánh?","en":"Try 3 bikes. How many wheels are there?"}},
            {"vi":"Số bánh phải tận cùng là 0","en":"The number of wheels must end in 0","loi":{"vi":"Con thử với 4 xe xem số bánh có tận cùng là 0 không.","en":"Try 4 bikes. Does the number of wheels end in 0?"}},
            {"vi":"Phải biết có mấy xe mới nói được","en":"We need to know how many bikes","loi":{"vi":"Con thử 1, 2, 3, 4 xe. Các số bánh có gì giống nhau?","en":"Try 1, 2, 3 and 4 bikes. What do the numbers of wheels have in common?"}}],
          {"vi":"Mỗi xe góp một đôi bánh nên số bánh luôn xếp vừa từng đôi. 27 là số lẻ, thừa 1 bánh, nên không thể đúng.","en":"Each bike adds one pair of wheels, so the wheels always make exact pairs. 27 is odd and leaves 1 over, so it cannot be right."}),
        q("m4-eo-reason-tt4", "m4-even-odd", 1,
          {"vi":"Biểu đồ ghi số bạn ở ba đội. Nếu mỗi đội có thêm 1 bạn, rồi cả ba đội cùng nhau xếp thành từng đôi, thì sao?","en":"The chart shows the number of children in three teams. If each team gets 1 more child and all three teams then pair up together, what happens?"},
          {"vi":"Thừa 1 bạn","en":"1 child is left over"},
          [{"vi":"Vừa hết, không thừa bạn nào","en":"Everyone has a partner","loi":{"vi":"Lúc đầu thì đúng vậy. Có thêm 3 bạn mới thì sao?","en":"That is true at the start. What about the 3 new children?"}},
            {"vi":"Thừa 2 bạn","en":"2 children are left over","loi":{"vi":"Hai bạn cùng bị thừa thì có ghép với nhau được không?","en":"If two children are left over, can they pair with each other?"}},
            {"vi":"Thừa 3 bạn","en":"3 children are left over","loi":{"vi":"Ba bạn mới tới có ghép đôi với nhau được không?","en":"Can any of the three new children pair up?"}}],
          {"vi":"Lúc đầu có 7 + 5 + 6 = 18 bạn, xếp vừa từng đôi. Thêm 3 bạn là thêm một số lẻ, nên thừa 1 bạn.","en":"At first there are 7 + 5 + 6 = 18 children, who make exact pairs. Adding 3, an odd number, leaves 1 over."},
          {"loai":"cot","donVi":{"vi":"bạn","en":"children"},"vach":1,"cot":[{"so":7,"nhan":{"vi":"Đội 1","en":"Team 1"}},{"so":5,"nhan":{"vi":"Đội 2","en":"Team 2"}},{"so":6,"nhan":{"vi":"Đội 3","en":"Team 3"}}],"alt":{"vi":"Biểu đồ cột: đội 1 có 7 bạn, đội 2 có 5 bạn, đội 3 có 6 bạn.","en":"Bar chart: Team 1 has 7 children, Team 2 has 5, Team 3 has 6."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi14Drills };
})(typeof window === 'undefined' ? globalThis : window);
