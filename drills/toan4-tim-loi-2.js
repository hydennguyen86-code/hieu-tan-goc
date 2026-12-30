/* Bộ luyện Toán 4 tìm chỗ nhầm và đổi một dữ kiện, phần 2: 8 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan4-tim-loi-2.test.js.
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
    },
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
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
    var x = { id: id, type: 'mcq', kind: /-tt[57]$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan4TimLoi2Drills = [
    {
      id: "toan4-tl-chan-le", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: số chẵn và số lẻ","en":"Maths 4 · Spot the slip, try a change: even and odd numbers"}, goal: GOAL,
      levels: [
        lv("m4-eo-identify", "Nhận ra số chẵn, số lẻ", "Spotting even and odd numbers"),
        lv("m4-eo-reason", "Tổng là chẵn hay lẻ", "Is the total even or odd?")
      ],
      questions: [
        q("m4-eo-identify-tt5", "m4-even-odd", 2,
          {"vi":"Hùng xem số 481 là số chẵn hay số lẻ như sơ đồ. Theo con, bài của Hùng thế nào?","en":"Hung checks if 481 is even or odd as the chart shows. What do you think of Hung’s work?"},
          {"vi":"Sai bước 1, vì phải xem chữ số hàng đơn vị","en":"Wrong at step 1, because you must look at the ones digit"},
          [{"vi":"Sai bước 2, vì 8 xếp thành đôi thì còn thừa 1","en":"Wrong at step 2, because 8 leaves 1 over when put in pairs","loi":{"vi":"Con lấy 8 que tính rồi ghép từng đôi. Có que nào đứng một mình không?","en":"Take 8 sticks and put them in pairs. Is any stick left alone?"}},
            {"vi":"Sai bước 3, vì 8 xếp vừa đôi thì phải là số lẻ","en":"Wrong at step 3, because if 8 makes full pairs, the number is odd","loi":{"vi":"Số nào xếp vừa hết từng đôi, số chẵn hay số lẻ?","en":"Which numbers make full pairs with none left, even or odd?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con thử cách của Hùng với số 23 và số 21. Kết quả có hợp lí không?","en":"Try Hung’s way on 23 and 21. Do the answers make sense?"}}],
          {"vi":"Mỗi chục, mỗi trăm đều xếp vừa hết từng đôi, nên chỉ cần xem hàng đơn vị. 481 tận cùng là 1 nên là số lẻ.","en":"Every ten and every hundred makes full pairs, so only the ones digit matters. 481 ends in 1, so it is odd."},
          {"loai":"day","o":[{"vi":"Nhìn chữ số hàng chục: 8","en":"Look at the tens digit: 8"},{"vi":"8 xếp vừa đủ 4 đôi","en":"8 makes exactly 4 pairs"},{"vi":"Vậy 481 là số chẵn","en":"So 481 is even"}],"alt":{"vi":"Dãy 3 bước: Nhìn chữ số hàng chục: 8; 8 xếp vừa đủ 4 đôi; Vậy 481 là số chẵn.","en":"Three steps: Look at the tens digit: 8; 8 makes exactly 4 pairs; So 481 is even."}}),
        q("m4-eo-identify-tt6", "m4-even-odd", 0,
          {"vi":"Bốn phòng học mang các số chẵn liên tiếp: 102, 104, 106, 108. Nếu đánh lại bằng các số lẻ liên tiếp, bắt đầu từ 101, thì hai phòng cạnh nhau hơn kém nhau mấy và phòng thứ tư mang số nào?","en":"Four classrooms have consecutive even numbers: 102, 104, 106, 108. If they are renumbered with consecutive odd numbers starting from 101, how far apart are neighbours, and what is the fourth room’s number?"},
          {"vi":"Vẫn hơn kém 2, phòng thứ tư là 107","en":"Still 2 apart, the fourth room is 107"},
          [{"vi":"Chỉ hơn kém 1, phòng thứ tư là 104","en":"Only 1 apart, the fourth room is 104","loi":{"vi":"Con viết bốn số ấy ra. Cả bốn số có phải số lẻ không?","en":"Write out those four numbers. Are all four odd?"}},
            {"vi":"Hơn kém 3, phòng thứ tư là 110","en":"3 apart, the fourth room is 110","loi":{"vi":"Từ 101 thêm 3 được số nào? Số ấy chẵn hay lẻ?","en":"What do you get when you add 3 to 101? Is it even or odd?"}},
            {"vi":"Vẫn hơn kém 2, phòng thứ tư là 109","en":"Still 2 apart, the fourth room is 109","loi":{"vi":"Phòng thứ nhất là 101. Con đếm từng phòng trên đầu ngón tay.","en":"The first room is 101. Count the rooms one by one on your fingers."}}],
          {"vi":"Dãy mới là 101, 103, 105, 107. Hai số lẻ liên tiếp cũng hơn kém nhau 2, giống như hai số chẵn liên tiếp.","en":"The new row is 101, 103, 105, 107. Consecutive odd numbers are 2 apart, just like consecutive even numbers."}),
        q("m4-eo-identify-tt7", "m4-even-odd", 1,
          {"vi":"Linh viết ba số chẵn liên tiếp, bắt đầu từ 308, như sơ đồ. Linh làm đúng hết chưa, hay sai ở đâu?","en":"Linh writes three consecutive even numbers starting from 308, as the chart shows. Is it all correct, or where does Linh go wrong?"},
          {"vi":"Sai bước 3, vì thêm 1 vào số chẵn thì ra số lẻ","en":"Wrong at step 3, because adding 1 to an even number gives an odd one"},
          [{"vi":"Sai bước 1, vì 308 bắt đầu bằng 3 nên là số lẻ","en":"Wrong at step 1, because 308 starts with 3, so it is odd","loi":{"vi":"Chữ số nào cho biết 308 xếp đôi có thừa hay không?","en":"Which digit tells you if 308 leaves one over in pairs?"}},
            {"vi":"Sai bước 2, vì số chẵn liền sau 308 phải là 309","en":"Wrong at step 2, because the next even number after 308 is 309","loi":{"vi":"309 xếp thành đôi thì có thừa không?","en":"Does 309 leave one over when put in pairs?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con đọc chữ số cuối của cả ba số. Số nào cũng tận cùng là 0, 2, 4, 6 hoặc 8 chứ?","en":"Read the last digit of all three numbers. Do they all end in 0, 2, 4, 6 or 8?"}}],
          {"vi":"Hai số chẵn liên tiếp hơn kém nhau 2: 308, 310, 312. Từ 310 thêm 1 thì được 311, là số lẻ.","en":"Consecutive even numbers are 2 apart: 308, 310, 312. Adding 1 to 310 gives 311, which is odd."},
          {"loai":"day","o":[{"vi":"Số thứ nhất: 308","en":"First number: 308"},{"vi":"Số thứ hai: 308 + 2 = 310","en":"Second number: 308 + 2 = 310"},{"vi":"Số thứ ba: 310 + 1 = 311","en":"Third number: 310 + 1 = 311"}],"alt":{"vi":"Dãy 3 bước: Số thứ nhất: 308; Số thứ hai: 308 + 2 = 310; Số thứ ba: 310 + 1 = 311.","en":"Three steps: First number: 308; Second number: 308 + 2 = 310; Third number: 310 + 1 = 311."}}),
        q("m4-eo-identify-tt8", "m4-even-odd", 3,
          {"vi":"Bảng ghi mã bốn thẻ thư viện. Nếu đổi chữ số đầu của cả bốn mã từ 1 thành 3 thì có mấy thẻ mang số chẵn?","en":"The table shows the codes of four library cards. If the first digit of all four codes changes from 1 to 3, how many cards have an even number?"},
          {"vi":"3 thẻ, giống như trước khi đổi","en":"3 cards, the same as before"},
          [{"vi":"0 thẻ, vì số nào cũng bắt đầu bằng 3","en":"0 cards, because every number starts with 3","loi":{"vi":"Con thử với số 30. Số này bắt đầu bằng 3, xếp đôi có thừa không?","en":"Try 30. It starts with 3. Does it leave one over in pairs?"}},
            {"vi":"4 thẻ, vì cả bốn mã cùng đổi như nhau","en":"4 cards, because all four codes change the same way","loi":{"vi":"Con đọc chữ số cuối của từng mã. Có mã nào khác những mã kia không?","en":"Read the last digit of each code. Is any code different from the others?"}},
            {"vi":"1 thẻ, vì chẵn đổi thành lẻ, lẻ đổi thành chẵn","en":"1 card, because even becomes odd and odd becomes even","loi":{"vi":"Thêm 2 nghìn vào một số chẵn thì được số chẵn hay số lẻ?","en":"If you add 2 thousand to an even number, is the result even or odd?"}}],
          {"vi":"Chẵn hay lẻ chỉ do chữ số cuối. Đổi chữ số đầu thì chữ số cuối vẫn là 0, 6, 7, 8, nên vẫn có 3 thẻ mang số chẵn.","en":"Even or odd depends only on the last digit. Changing the first digit leaves the last digits 0, 6, 7, 8, so there are still 3 even cards."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Mã số","en":"Code"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},"1 240"],[{"vi":"Thẻ B","en":"Card B"},"1 356"],[{"vi":"Thẻ C","en":"Card C"},"1 487"],[{"vi":"Thẻ D","en":"Card D"},"1 598"]],"alt":{"vi":"Bảng. Thẻ: Thẻ A, Mã số: 1 240; Thẻ: Thẻ B, Mã số: 1 356; Thẻ: Thẻ C, Mã số: 1 487; Thẻ: Thẻ D, Mã số: 1 598.","en":"Table. Card: Card A, Code: 1 240; Card: Card B, Code: 1 356; Card: Card C, Code: 1 487; Card: Card D, Code: 1 598."}}),
        q("m4-eo-reason-tt5", "m4-even-odd", 2,
          {"vi":"Không cộng ra, Nam đoán xem tổng 315 + 427 chẵn hay lẻ như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Without adding, Nam works out if 315 + 427 is even or odd as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 2, vì hai số cùng lẻ thì tổng là số chẵn","en":"Wrong at step 2, because two odd numbers add up to an even number"},
          [{"vi":"Sai bước 1, vì 427 có chữ số 4 và 2 nên là số chẵn","en":"Wrong at step 1, because 427 has the digits 4 and 2, so it is even","loi":{"vi":"Chữ số nào của 427 cho biết xếp đôi có thừa hay không?","en":"Which digit of 427 tells you if it leaves one over in pairs?"}},
            {"vi":"Sai bước 3, vì phải cộng ra mới biết chẵn hay lẻ","en":"Wrong at step 3, because you can only know by adding them up","loi":{"vi":"Mỗi số xếp đôi thì thừa mấy? Gộp các phần thừa lại, ta biết gì về tổng?","en":"How many does each number leave over in pairs? Put the leftovers together: what do we know about the total?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con thử với hai số nhỏ như 3 và 5. Cách của Nam có ra đúng không?","en":"Try two small numbers such as 3 and 5. Does Nam’s way work?"}}],
          {"vi":"Mỗi số lẻ xếp đôi thừa 1. Hai cái thừa ghép thành một đôi nữa, nên tổng là số chẵn. Cộng thử: 315 + 427 = 742.","en":"Each odd number leaves 1 over. The two leftovers make one more pair, so the total is even. Check: 315 + 427 = 742."},
          {"loai":"day","o":[{"vi":"315 và 427 đều là số lẻ","en":"315 and 427 are both odd"},{"vi":"Lẻ cộng lẻ thì được lẻ","en":"Odd plus odd makes odd"},{"vi":"Vậy tổng là số lẻ","en":"So the total is odd"}],"alt":{"vi":"Dãy 3 bước: 315 và 427 đều là số lẻ; Lẻ cộng lẻ thì được lẻ; Vậy tổng là số lẻ.","en":"Three steps: 315 and 427 are both odd; Odd plus odd makes odd; So the total is odd."}}),
        q("m4-eo-reason-tt6", "m4-even-odd", 1,
          {"vi":"Hai hộp phấn có 18 viên và 23 viên. Gộp lại rồi xếp từng đôi thì thừa 1 viên. Nếu bỏ thêm vào mỗi hộp 1 viên rồi mới gộp lại thì sao?","en":"Two boxes hold 18 and 23 sticks of chalk. Put together in pairs, 1 stick is left over. What if 1 stick is added to each box first?"},
          {"vi":"Vẫn thừa 1 viên","en":"1 stick is still left over"},
          [{"vi":"Vừa hết, không thừa viên nào","en":"None is left over","loi":{"vi":"Có tất cả mấy viên được bỏ thêm? Con nhớ là có hai hộp.","en":"How many sticks are added in all? Remember there are two boxes."}},
            {"vi":"Thừa 2 viên","en":"2 sticks are left over","loi":{"vi":"Còn 2 viên thì có xếp tiếp được thành một đôi không?","en":"If 2 sticks remain, can they make another pair?"}},
            {"vi":"Thừa 3 viên","en":"3 sticks are left over","loi":{"vi":"Trong 3 viên ấy, có hai viên nào ghép được với nhau không?","en":"Among those 3 sticks, can two of them make a pair?"}}],
          {"vi":"Hai viên bỏ thêm ghép vừa một đôi, nên viên thừa lúc đầu vẫn thừa. Tổng từ 41 lên 43, vẫn là số lẻ.","en":"The two extra sticks make one pair, so the stick left over at first is still left over. The total goes from 41 to 43, still odd."}),
        q("m4-eo-reason-tt7", "m4-even-odd", 0,
          {"vi":"Không cộng ra, Vy đoán xem tổng 241 + 116 + 309 chẵn hay lẻ như sơ đồ. Theo con, bài của Vy thế nào?","en":"Without adding, Vy works out if 241 + 116 + 309 is even or odd as the chart shows. What do you think of Vy’s work?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì 309 có chữ số 0 nên xếp vừa đôi","en":"Wrong at step 1, because 309 has a 0 in it, so it makes full pairs","loi":{"vi":"Chữ số 0 của 309 đứng ở hàng nào? Hàng nào mới cho biết có thừa hay không?","en":"Which place is the 0 of 309 in? Which place tells you if one is left over?"}},
            {"vi":"Sai bước 2, vì hai cái thừa thì vẫn là thừa 2","en":"Wrong at step 2, because two leftovers are still 2 left over","loi":{"vi":"Con cầm hai que tính lẻ, mỗi tay một que. Đặt chúng cạnh nhau thì thành gì?","en":"Hold one spare stick in each hand. What do they make side by side?"}},
            {"vi":"Sai bước 3, vì cộng ba số thì tổng luôn là số lẻ","en":"Wrong at step 3, because adding three numbers always gives an odd total","loi":{"vi":"Con thử cộng 2 + 4 + 6. Tổng ấy chẵn hay lẻ?","en":"Try 2 + 4 + 6. Is that total even or odd?"}}],
          {"vi":"241 và 309 mỗi số thừa 1, hai cái thừa ghép thành một đôi. 116 xếp vừa hết. Vậy tổng là số chẵn. Cộng thử: 666.","en":"241 and 309 leave 1 each, and the two leftovers make a pair. 116 makes full pairs. So the total is even. Check: 666."},
          {"loai":"day","o":[{"vi":"241 và 309 đều thừa 1","en":"241 and 309 each leave 1 over"},{"vi":"Hai cái thừa ghép thành một đôi","en":"The two leftovers make one pair"},{"vi":"116 xếp vừa đôi nên tổng là số chẵn","en":"116 makes full pairs, so the total is even"}],"alt":{"vi":"Dãy 3 bước: 241 và 309 đều thừa 1; Hai cái thừa ghép thành một đôi; 116 xếp vừa đôi nên tổng là số chẵn.","en":"Three steps: 241 and 309 each leave 1 over; The two leftovers make one pair; 116 makes full pairs, so the total is even."}}),
        q("m4-eo-reason-tt8", "m4-even-odd", 3,
          {"vi":"Cả lớp ngồi bàn 2 chỗ thì còn 1 bạn ngồi một mình. Nếu có thêm 3 bạn vào lớp thì việc xếp chỗ đổi thế nào?","en":"When a class sits at desks for 2, one pupil sits alone. If 3 more pupils join, how does the seating change?"},
          {"vi":"Bàn nào cũng đủ 2 bạn","en":"Every desk has 2 pupils"},
          [{"vi":"Vẫn còn 1 bạn ngồi một mình","en":"One pupil still sits alone","loi":{"vi":"Ba bạn mới ngồi được một bàn đủ đôi, còn ai đứng đó? Trong lớp còn ai đang một mình?","en":"The three new pupils fill one desk, and who is left standing? Who else is alone in the class?"}},
            {"vi":"Có 2 bàn chỉ có 1 bạn ngồi","en":"Two desks have only 1 pupil","loi":{"vi":"Hai bạn đang ngồi một mình có thể ngồi chung một bàn không?","en":"Can two pupils who are alone share a desk?"}},
            {"vi":"Chưa biết được, vì chưa rõ lớp có mấy bạn","en":"We cannot tell, as the class size is not given","loi":{"vi":"Con thử với lớp 21 bạn, rồi thử với lớp 25 bạn. Hai lần có khác nhau không?","en":"Try a class of 21, then a class of 25. Do the results differ?"}}],
          {"vi":"Lớp đang thừa 1 bạn, tức là số lẻ. Thêm 3 cũng là số lẻ, nên tổng là số chẵn và ai cũng có đôi. Không cần biết lớp có mấy bạn.","en":"One is left over, so the class number is odd. Adding 3, also odd, makes an even total, so everyone has a partner. The class size is not needed."})
      ]
    },
    {
      id: "toan4-tl-so-sanh-phan-so", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: phân số bằng nhau và so sánh phân số","en":"Maths 4 · Spot the slip, try a change: equal fractions and comparing fractions"}, goal: GOAL,
      levels: [
        lv("m4-cf-equal", "Phân số bằng nhau", "Equal fractions"),
        lv("m4-cf-compare", "So sánh hai phân số", "Comparing two fractions")
      ],
      questions: [
        q("m4-cf-equal-tt5", "m4-compare-fractions", 1,
          {"vi":"Minh rút gọn phân số 12/30 như sơ đồ. Theo con, bài của Minh thế nào?","en":"Minh simplifies 12/30 as the chart shows. What do you think of Minh’s work?"},
          {"vi":"Sai bước 1, vì tử và mẫu phải chia cho cùng một số","en":"Wrong at step 1, because top and bottom must be divided by the same number"},
          [{"vi":"Sai bước 2, vì 30 chia cho 6 phải bằng 6","en":"Wrong at step 2, because 30 divided by 6 should be 6","loi":{"vi":"Con thử ngược lại: 6 × 6 có ra 30 không?","en":"Check it backwards: does 6 × 6 make 30?"}},
            {"vi":"Sai bước 3, vì 4/5 vẫn còn rút gọn được nữa","en":"Wrong at step 3, because 4/5 can still be simplified","loi":{"vi":"Có số nào lớn hơn 1 mà cả 4 và 5 đều chia hết không?","en":"Is there a number bigger than 1 that divides both 4 and 5 exactly?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con so 12/30 với một nửa, rồi so 4/5 với một nửa. Hai phân số ấy có thể bằng nhau không?","en":"Compare 12/30 with a half, then compare 4/5 with a half. Could the two be equal?"}}],
          {"vi":"Chia tử và mẫu cho hai số khác nhau thì phân số đổi giá trị. Chia cả 12 và 30 cho 6 mới đúng: 12/30 = 2/5.","en":"Dividing top and bottom by different numbers changes the value. Divide both 12 and 30 by 6 instead: 12/30 = 2/5."},
          {"loai":"day","o":[{"vi":"Tử số: 12 : 3 = 4. Mẫu số: chia cho 6","en":"Top: 12 ÷ 3 = 4. Bottom: divide by 6"},{"vi":"Mẫu số: 30 : 6 = 5","en":"Bottom: 30 ÷ 6 = 5"},{"vi":"Vậy 12/30 = 4/5","en":"So 12/30 = 4/5"}],"alt":{"vi":"Dãy 3 bước: Tử số: 12 : 3 = 4. Mẫu số: chia cho 6; Mẫu số: 30 : 6 = 5; Vậy 12/30 = 4/5.","en":"Three steps: Top: 12 ÷ 3 = 4. Bottom: divide by 6; Bottom: 30 ÷ 6 = 5; So 12/30 = 4/5."}}),
        q("m4-cf-equal-tt6", "m4-compare-fractions", 0,
          {"vi":"Lưới có 12 ô bằng nhau, đã tô 4 ô. Nếu tô thêm 2 ô nữa thì phân số gọn nhất chỉ phần đã tô đổi thế nào?","en":"The grid has 12 equal squares and 4 are shaded. If 2 more are shaded, how does the simplest fraction for the shaded part change?"},
          {"vi":"Từ 1/3 thành 1/2","en":"From 1/3 to 1/2"},
          [{"vi":"Từ 1/3 thành 2/3","en":"From 1/3 to 2/3","loi":{"vi":"Tô thêm 2 ô có phải là tô thêm một phần ba của lưới không? Một phần ba lưới là mấy ô?","en":"Is shading 2 more squares the same as shading another third? How many squares are a third of the grid?"}},
            {"vi":"Từ 1/4 thành 1/6","en":"From 1/4 to 1/6","loi":{"vi":"4 và 6 là số ô đã tô. Cả lưới có bao nhiêu ô, và số ấy viết ở đâu trong phân số?","en":"4 and 6 are the shaded squares. How many squares are in the whole grid, and where does that number go?"}},
            {"vi":"Từ 1/3 thành 1/6","en":"From 1/3 to 1/6","loi":{"vi":"Tô thêm thì phần đã tô phải lớn lên hay nhỏ đi? Con so 1/3 với 1/6.","en":"If you shade more, should the shaded part get bigger or smaller? Compare 1/3 with 1/6."}}],
          {"vi":"Lúc đầu 4/12 = 1/3. Tô thêm 2 ô được 6 ô, 6/12 = 1/2.","en":"At first 4/12 = 1/3. With 2 more there are 6 squares, and 6/12 = 1/2."},
          {"loai":"luoi","dong":["##....","##...."],"alt":{"vi":"Lưới 2 hàng, mỗi hàng 6 ô. Mỗi hàng tô 2 ô đầu.","en":"A grid of 2 rows with 6 squares each. The first 2 squares of each row are shaded."}}),
        q("m4-cf-equal-tt7", "m4-compare-fractions", 3,
          {"vi":"Đề bài: rút gọn 16/24 tới khi không rút gọn được nữa. Thảo làm như sơ đồ. Nhận xét nào về bài của Thảo là đúng?","en":"The task: simplify 16/24 until it cannot be simplified any more. Thao works as the chart shows. Which comment on Thao’s work is right?"},
          {"vi":"Sai bước 3, vì tử và mẫu vẫn còn cùng chia hết cho 2","en":"Wrong at step 3, because top and bottom can both still be divided by 2"},
          [{"vi":"Sai bước 1, vì 24 không chia hết cho 4","en":"Wrong at step 1, because 24 cannot be divided exactly by 4","loi":{"vi":"Con đếm thêm 4: 4, 8, 12, … Con có gặp số 24 không?","en":"Count in 4s: 4, 8, 12, … Do you land on 24?"}},
            {"vi":"Sai bước 2, vì chỉ chia tử số, còn mẫu số giữ nguyên","en":"Wrong at step 2, because only the top is divided, and the bottom stays","loi":{"vi":"Nếu chỉ tử số nhỏ đi thì phân số mới có còn bằng phân số cũ không?","en":"If only the top gets smaller, is the new fraction still equal to the old one?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con đọc lại đề bài. Kết quả của Thảo đã làm đúng điều đề yêu cầu chưa?","en":"Read the task again. Does Thao’s answer do what the task asks?"}}],
          {"vi":"16/24 = 4/6 là đúng nhưng chưa xong. 4 và 6 đều chia hết cho 2, nên rút gọn tiếp được 2/3.","en":"16/24 = 4/6 is true but not finished. 4 and 6 can both be divided by 2, which gives 2/3."},
          {"loai":"day","o":[{"vi":"16 và 24 đều chia hết cho 4","en":"4 goes into both 16 and 24"},{"vi":"16 : 4 = 4 và 24 : 4 = 6","en":"16 ÷ 4 = 4 and 24 ÷ 4 = 6"},{"vi":"Viết 4/6, không rút gọn được nữa","en":"Write 4/6, it is in simplest form"}],"alt":{"vi":"Dãy 3 bước: 16 và 24 đều chia hết cho 4; 16 : 4 = 4 và 24 : 4 = 6; Viết 4/6, không rút gọn được nữa.","en":"Three steps: 4 goes into both 16 and 24; 16 ÷ 4 = 4 and 24 ÷ 4 = 6; Write 4/6, it is in simplest form."}}),
        q("m4-cf-equal-tt8", "m4-compare-fractions", 2,
          {"vi":"Thanh gỗ được kẻ thành 5 phần bằng nhau, đã sơn 2 phần. Nếu kẻ thêm vạch để chia đôi từng phần mà không sơn thêm, phân số chỉ phần đã sơn và độ dài phần đã sơn thế nào?","en":"A plank is marked into 5 equal parts and 2 are painted. If lines are drawn to halve every part, with no more painting, what happens to the fraction painted and the painted length?"},
          {"vi":"Viết là 4/10, phần đã sơn vẫn dài như cũ","en":"It is written 4/10, the painted length is the same"},
          [{"vi":"Viết là 4/10, phần đã sơn dài gấp đôi","en":"It is written 4/10, the painted length doubles","loi":{"vi":"Số phần nhiều lên, nhưng mỗi phần bây giờ to hay nhỏ hơn trước?","en":"There are more parts, but is each part bigger or smaller than before?"}},
            {"vi":"Viết là 2/10, phần đã sơn vẫn dài như cũ","en":"It is written 2/10, the painted length is the same","loi":{"vi":"Hai phần đã sơn cũng có vạch chia đôi. Bây giờ con đếm được mấy phần đã sơn?","en":"The two painted parts are halved too. How many painted parts can you count now?"}},
            {"vi":"Viết là 2/10, phần đã sơn chỉ còn một nửa","en":"It is written 2/10, only half the length is painted","loi":{"vi":"Kẻ thêm vạch có làm mất sơn không? Con vẽ thanh gỗ ra rồi đếm.","en":"Does drawing lines take any paint away? Draw the plank and count."}}],
          {"vi":"Chia đôi thì 5 phần thành 10, 2 phần đã sơn thành 4. Không ai sơn thêm hay cạo bớt, nên 2/5 và 4/10 chỉ cùng một đoạn.","en":"Halving turns 5 parts into 10 and 2 painted parts into 4. No paint is added or removed, so 2/5 and 4/10 show the same length."}),
        q("m4-cf-compare-tt5", "m4-compare-fractions", 3,
          {"vi":"Khoa so sánh 5/6 và 7/9 như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Khoa compares 5/6 and 7/9 as the chart shows. Check each step: is this work right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì nhân với 3 làm phân số lớn gấp 3 lần","en":"Wrong at step 1, because multiplying by 3 makes the fraction 3 times bigger","loi":{"vi":"Con chia mỗi phần của băng giấy thành 3 phần nhỏ. Phần đã tô có dài ra không?","en":"Split every part of a paper strip into 3 small parts. Does the coloured part get longer?"}},
            {"vi":"Sai bước 2, vì phải nhân 7/9 với 3 giống như 5/6","en":"Wrong at step 2, because 7/9 must be multiplied by 3, just like 5/6","loi":{"vi":"Ta muốn hai mẫu số bằng nhau. 9 nhân mấy thì được 18?","en":"We want the two bottoms to be equal. 9 times what makes 18?"}},
            {"vi":"Sai bước 3, vì 7 lớn hơn 5 nên 7/9 phải lớn hơn","en":"Wrong at step 3, because 7 is bigger than 5, so 7/9 must be bigger","loi":{"vi":"Phần sáu và phần chín có to bằng nhau không? Khi nào thì so tử số được?","en":"Are sixths and ninths the same size? When can you compare the tops?"}}],
          {"vi":"5/6 = 15/18 và 7/9 = 14/18. Cùng mẫu số 18 thì so tử số: 15 lớn hơn 14, nên 5/6 lớn hơn.","en":"5/6 = 15/18 and 7/9 = 14/18. With the same bottom, 18, compare the tops: 15 is more than 14, so 5/6 is bigger."},
          {"loai":"day","o":[{"vi":"Nhân cả hai số của 5/6 với 3: 15/18","en":"Multiply both numbers of 5/6 by 3: 15/18"},{"vi":"Nhân cả hai số của 7/9 với 2: 14/18","en":"Multiply both numbers of 7/9 by 2: 14/18"},{"vi":"15/18 lớn hơn nên 5/6 lớn hơn","en":"15/18 is bigger, so 5/6 is bigger"}],"alt":{"vi":"Dãy 3 bước: Nhân cả hai số của 5/6 với 3: 15/18; Nhân cả hai số của 7/9 với 2: 14/18; 15/18 lớn hơn nên 5/6 lớn hơn.","en":"Three steps: Multiply both numbers of 5/6 by 3: 15/18; Multiply both numbers of 7/9 by 2: 14/18; 15/18 is bigger, so 5/6 is bigger."}}),
        q("m4-cf-compare-tt6", "m4-compare-fractions", 2,
          {"vi":"Bảng ghi phần nước trong hai bình giống hệt nhau. Nếu bình X có 3/12 bình chứ không phải 3/8 bình, còn bình Y giữ nguyên, thì bình nào nhiều nước hơn?","en":"The table shows how full two identical bottles are. If bottle X were 3/12 full instead of 3/8 full, and bottle Y stayed the same, which bottle would have more water?"},
          {"vi":"Lúc đầu X nhiều hơn, sau đó Y nhiều hơn","en":"X has more at first, then Y has more"},
          [{"vi":"Lúc đầu và sau đó đều là X nhiều hơn","en":"X has more both at first and after","loi":{"vi":"Chia bình thành 12 phần thì mỗi phần to hơn hay nhỏ hơn khi chia thành 10 phần?","en":"If a bottle is split into 12 parts, is each part bigger or smaller than with 10 parts?"}},
            {"vi":"Lúc đầu và sau đó đều là Y nhiều hơn","en":"Y has more both at first and after","loi":{"vi":"Con vẽ hai băng giấy dài bằng nhau, một băng chia 8 phần, một băng chia 10 phần, rồi tô 3 phần.","en":"Draw two equal strips, one split into 8 parts and one into 10, then colour 3 parts of each."}},
            {"vi":"Lúc đầu X nhiều hơn, sau đó hai bình bằng nhau","en":"X has more at first, then they are equal","loi":{"vi":"Cùng lấy 3 phần, nhưng phần mười hai và phần mười có to bằng nhau không?","en":"Both have 3 parts, but are twelfths and tenths the same size?"}}],
          {"vi":"Tử số cùng là 3 thì phân số nào chia ít phần hơn sẽ lớn hơn. 3/8 lớn hơn 3/10, còn 3/12 bé hơn 3/10.","en":"When both tops are 3, the fraction split into fewer parts is bigger. 3/8 is more than 3/10, but 3/12 is less than 3/10."},
          {"loai":"bang","cot":[{"vi":"Bình","en":"Bottle"},{"vi":"Phần nước","en":"Water"}],"hang":[[{"vi":"Bình X","en":"Bottle X"},"3/8"],[{"vi":"Bình Y","en":"Bottle Y"},"3/10"]],"alt":{"vi":"Bảng. Bình: Bình X, Phần nước: 3/8; Bình: Bình Y, Phần nước: 3/10.","en":"Table. Bottle: Bottle X, Water: 3/8; Bottle: Bottle Y, Water: 3/10."}}),
        q("m4-cf-compare-tt7", "m4-compare-fractions", 1,
          {"vi":"Mai so sánh 2/3 và 5/9 như sơ đồ. Nhận xét nào về bài của Mai là đúng?","en":"Mai compares 2/3 and 5/9 as the chart shows. Which comment on Mai’s work is right?"},
          {"vi":"Sai bước 2, vì nhân mẫu với 3 thì tử cũng phải nhân với 3","en":"Wrong at step 2, because if the bottom is multiplied by 3, so is the top"},
          [{"vi":"Sai bước 1, vì mẫu số chung phải là 3 × 9 = 27","en":"Wrong at step 1, because the common bottom must be 3 × 9 = 27","loi":{"vi":"9 có chia hết cho 3 không? Nếu có thì cần tìm mẫu số lớn hơn nữa không?","en":"Can 9 be divided exactly by 3? If so, do we need an even bigger bottom?"}},
            {"vi":"Sai bước 3, vì 2/9 phải lớn hơn 5/9 mới đúng","en":"Wrong at step 3, because 2/9 should be bigger than 5/9","loi":{"vi":"Cùng chia 9 phần, lấy 2 phần hay lấy 5 phần thì được nhiều hơn?","en":"Both are split into 9 parts. Which is more, 2 parts or 5 parts?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"2/3 lớn hơn hay bé hơn một nửa? Còn 2/9 thì sao?","en":"Is 2/3 more or less than a half? What about 2/9?"}}],
          {"vi":"2/3 = 6/9 vì cả tử và mẫu cùng nhân với 3. 6/9 lớn hơn 5/9 nên 2/3 lớn hơn 5/9.","en":"2/3 = 6/9 because top and bottom are both multiplied by 3. 6/9 is more than 5/9, so 2/3 is bigger."},
          {"loai":"day","o":[{"vi":"Chọn mẫu số chung là 9","en":"Choose 9 as the common bottom"},{"vi":"3 × 3 = 9 nên 2/3 = 2/9","en":"3 × 3 = 9, so 2/3 = 2/9"},{"vi":"2/9 bé hơn 5/9 nên 2/3 bé hơn","en":"2/9 is less than 5/9, so 2/3 is smaller"}],"alt":{"vi":"Dãy 3 bước: Chọn mẫu số chung là 9; 3 × 3 = 9 nên 2/3 = 2/9; 2/9 bé hơn 5/9 nên 2/3 bé hơn.","en":"Three steps: Choose 9 as the common bottom; 3 × 3 = 9, so 2/3 = 2/9; 2/9 is less than 5/9, so 2/3 is smaller."}}),
        q("m4-cf-compare-tt8", "m4-compare-fractions", 0,
          {"vi":"Lan đã tô 3/8 băng giấy, chưa được một nửa. Nếu Lan tô thêm 2 phần tám nữa thì phần đã tô so với một nửa băng giấy thế nào?","en":"Lan has coloured 3/8 of a paper strip, which is less than half. If Lan colours 2 more eighths, how does the coloured part compare with half the strip?"},
          {"vi":"Lớn hơn một nửa","en":"More than half"},
          [{"vi":"Vẫn bé hơn một nửa","en":"Still less than half","loi":{"vi":"Con đếm số phần đã tô lúc này rồi so với số phần chưa tô.","en":"Count the coloured parts now and compare them with the parts not coloured."}},
            {"vi":"Vừa đúng một nửa","en":"Exactly half","loi":{"vi":"Một nửa của 8 phần là mấy phần?","en":"How many parts are half of 8 parts?"}},
            {"vi":"Kín cả băng giấy","en":"The whole strip","loi":{"vi":"Muốn kín cả băng giấy thì phải tô đủ mấy phần?","en":"How many parts must be coloured to fill the whole strip?"}}],
          {"vi":"Một nửa là 4/8. Tô thêm 2 phần được 5/8, nhiều hơn 4/8 một phần.","en":"Half is 4/8. With 2 more parts there are 5/8, one part more than 4/8."})
      ]
    },
    {
      id: "toan4-tl-tinh-nhanh", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: tính nhanh","en":"Maths 4 · Spot the slip, try a change: quick calculation"}, goal: GOAL,
      levels: [
        lv("m4-sc-group", "Đổi chỗ và nhóm số", "Swapping and grouping"),
        lv("m4-sc-split", "Tách và gộp khi nhân", "Splitting and joining products")
      ],
      questions: [
        q("m4-sc-group-tt5", "m4-smart-calc", 3,
          {"vi":"Bảo tính nhẩm 8 × 13 × 125 như sơ đồ. Theo con, bài của Bảo thế nào?","en":"Bao works out 8 × 13 × 125 in the head as the chart shows. What do you think of Bao’s work?"},
          {"vi":"Sai bước 3, vì 1 000 × 13 phải là 13 000","en":"Wrong at step 3, because 1 000 × 13 should be 13 000"},
          [{"vi":"Sai bước 1, vì phép nhân không được đổi chỗ các số","en":"Wrong at step 1, because the numbers in a multiplication cannot swap places","loi":{"vi":"2 × 5 và 5 × 2 có bằng nhau không? Vậy đổi chỗ có làm tích thay đổi không?","en":"Are 2 × 5 and 5 × 2 equal? So does swapping change the product?"}},
            {"vi":"Sai bước 2, vì 8 × 125 chỉ bằng 800","en":"Wrong at step 2, because 8 × 125 is only 800","loi":{"vi":"Con tách 125 thành 100 và 25, rồi nhân 8 với cả hai phần.","en":"Split 125 into 100 and 25, then multiply both parts by 8."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"13 lần 1 nghìn là mấy nghìn? Con so với kết quả của Bảo.","en":"How many thousands are 13 lots of 1 thousand? Compare with Bao’s answer."}}],
          {"vi":"Đổi chỗ để có 8 × 125 = 1 000 là cách hay. Còn 1 000 × 13 là 13 nghìn, viết 13 000; Bảo viết thiếu một chữ số 0.","en":"Swapping to get 8 × 125 = 1 000 is a good idea. But 1 000 × 13 is 13 thousand, written 13 000; Bao left out a zero."},
          {"loai":"day","o":[{"vi":"Nhóm lại: (8 × 125) × 13","en":"Group: (8 × 125) × 13"},{"vi":"8 × 125 = 1 000","en":"8 × 125 = 1 000"},{"vi":"1 000 × 13 = 1 300","en":"1 000 × 13 = 1 300"}],"alt":{"vi":"Dãy 3 bước: Nhóm lại: (8 × 125) × 13; 8 × 125 = 1 000; 1 000 × 13 = 1 300.","en":"Three steps: Group: (8 × 125) × 13; 8 × 125 = 1 000; 1 000 × 13 = 1 300."}}),
        q("m4-sc-group-tt6", "m4-smart-calc", 2,
          {"vi":"Kho có 8 dãy kệ, mỗi dãy 6 tầng, mỗi tầng 25 cuốn sách: tất cả 1 200 cuốn. Nếu có 16 dãy kệ như thế thì tổng số sách là bao nhiêu? Con nhẩm nhanh từ 1 200.","en":"A store has 8 rows of shelves, with 6 levels in each row and 25 books on each level: 1 200 books in all. How many books would 16 such rows hold? Work it out quickly from 1 200."},
          {"vi":"2 400 cuốn","en":"2 400 books"},
          [{"vi":"1 400 cuốn","en":"1 400 books","loi":{"vi":"Số này thêm 8 × 25. Mỗi dãy kệ mới có mấy tầng?","en":"This adds 8 × 25. How many levels does each new row have?"}},
            {"vi":"1 208 cuốn","en":"1 208 books","loi":{"vi":"Số này thêm 8. Đó là 8 cuốn sách hay 8 dãy kệ?","en":"This adds 8. Is that 8 books or 8 rows?"}},
            {"vi":"4 800 cuốn","en":"4 800 books","loi":{"vi":"Số này gấp 4 lần lúc đầu. Số dãy kệ gấp mấy lần lúc đầu?","en":"This is 4 times as many. How many times as many rows are there?"}}],
          {"vi":"16 dãy gấp đôi 8 dãy, số tầng và số sách mỗi tầng không đổi, nên tổng cũng gấp đôi: 1 200 × 2 = 2 400 cuốn.","en":"16 rows is twice 8 rows, and the levels and books per level stay the same, so the total doubles too: 1 200 × 2 = 2 400 books."}),
        q("m4-sc-group-tt7", "m4-smart-calc", 0,
          {"vi":"Chi tính nhanh 90 − 36 − 14 như sơ đồ. Nhận xét nào về bài của Chi là đúng?","en":"Chi works out 90 − 36 − 14 quickly as the chart shows. Which comment on Chi’s work is right?"},
          {"vi":"Sai bước 1, vì bớt hai lần thì trong ngoặc phải là 36 + 14","en":"Wrong at step 1, because taking away twice needs 36 + 14 in the brackets"},
          [{"vi":"Sai bước 2, vì 36 − 14 phải bằng 24","en":"Wrong at step 2, because 36 − 14 should be 24","loi":{"vi":"Con thử ngược lại: 24 + 14 có bằng 36 không?","en":"Check it backwards: does 24 + 14 make 36?"}},
            {"vi":"Sai bước 3, vì 90 − 22 phải bằng 78","en":"Wrong at step 3, because 90 − 22 should be 78","loi":{"vi":"Con bớt 20 trước rồi bớt thêm 2. Con được bao nhiêu?","en":"Take away 20 first, then 2 more. What do you get?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con có 90 viên bi, cho đi 36 viên rồi cho tiếp 14 viên. Còn lại nhiều như Chi tính không?","en":"You have 90 marbles, give away 36, then 14 more. Do you have as many left as Chi says?"}}],
          {"vi":"Bớt 36 rồi bớt tiếp 14 là bớt tất cả 50. Vậy 90 − (36 + 14) = 90 − 50 = 40.","en":"Taking away 36 and then 14 takes away 50 in all. So 90 − (36 + 14) = 90 − 50 = 40."},
          {"loai":"day","o":[{"vi":"Viết thành 90 − (36 − 14)","en":"Write 90 − (36 − 14)"},{"vi":"36 − 14 = 22","en":"36 − 14 = 22"},{"vi":"90 − 22 = 68","en":"90 − 22 = 68"}],"alt":{"vi":"Dãy 3 bước: Viết thành 90 − (36 − 14); 36 − 14 = 22; 90 − 22 = 68.","en":"Three steps: Write 90 − (36 − 14); 36 − 14 = 22; 90 − 22 = 68."}}),
        q("m4-sc-group-tt8", "m4-smart-calc", 1,
          {"vi":"Bảng ghi số con tem của bốn bạn. Ghép An với Châu, Bình với Dũng thì cặp nào cũng tròn 100. Nếu An tặng Châu 8 con tem thì cách ghép ấy còn dùng được không?","en":"The table shows four friends’ stamps. Pairing An with Chau and Binh with Dung makes 100 each time. If An gives Chau 8 stamps, does that pairing still work?"},
          {"vi":"Còn, cặp nào cũng vẫn tròn 100","en":"Yes, each pair still makes 100"},
          [{"vi":"Không, cặp An và Châu còn 92","en":"No, An and Chau now make 92","loi":{"vi":"Cách này bớt tem của An. Còn Châu thì sao?","en":"This takes stamps from An. What about Chau?"}},
            {"vi":"Không, cặp An và Châu thành 108","en":"No, An and Chau now make 108","loi":{"vi":"Cách này thêm tem cho Châu. Số tem ấy lấy từ đâu?","en":"This adds stamps to Chau. Where did those stamps come from?"}},
            {"vi":"Không, vì phải ghép An với Bình mới tròn 100","en":"No, An must now be paired with Binh to make 100","loi":{"vi":"Con tính số tem mới của An rồi cộng với Bình xem có tròn 100 không.","en":"Work out An’s new number and add Binh’s. Does it make 100?"}}],
          {"vi":"An còn 42 − 8 = 34, Châu có 58 + 8 = 66, cộng lại vẫn 100. Bớt ở số này bao nhiêu, thêm vào số kia bấy nhiêu thì tổng không đổi.","en":"An has 42 − 8 = 34 and Chau has 58 + 8 = 66, which still make 100. Taking from one number and adding the same to the other keeps the total."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Friend"},{"vi":"Số tem","en":"Stamps"}],"hang":[["An","42"],[{"vi":"Bình","en":"Binh"},"37"],[{"vi":"Châu","en":"Chau"},"58"],[{"vi":"Dũng","en":"Dung"},"63"]],"alt":{"vi":"Bảng. Bạn: An, Số tem: 42; Bạn: Bình, Số tem: 37; Bạn: Châu, Số tem: 58; Bạn: Dũng, Số tem: 63.","en":"Table. Friend: An, Stamps: 42; Friend: Binh, Stamps: 37; Friend: Chau, Stamps: 58; Friend: Dung, Stamps: 63."}}),
        q("m4-sc-split-tt5", "m4-smart-calc", 1,
          {"vi":"Phúc tính nhẩm 7 × 14 như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Phuc works out 7 × 14 in the head as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 2, vì 7 phải nhân với cả 10 và 4","en":"Wrong at step 2, because 7 must multiply both 10 and 4"},
          [{"vi":"Sai bước 1, vì 14 chỉ tách được thành 7 + 7","en":"Wrong at step 1, because 14 can only be split into 7 + 7","loi":{"vi":"10 + 4 có bằng 14 không? Có mấy cách tách một số thành tổng?","en":"Is 10 + 4 equal to 14? How many ways can you split a number into a sum?"}},
            {"vi":"Sai bước 3, vì 70 + 4 phải bằng 110","en":"Wrong at step 3, because 70 + 4 should be 110","loi":{"vi":"4 là 4 đơn vị hay 4 chục? Con cộng lại xem.","en":"Is the 4 four ones or four tens? Add again and see."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con nghĩ tới 7 hàng ghế, mỗi hàng 14 ghế. 7 × 10 là bao nhiêu ghế, còn bao nhiêu ghế nữa?","en":"Think of 7 rows of 14 chairs. How many chairs is 7 × 10, and how many more are there?"}}],
          {"vi":"7 hàng thì hàng nào cũng có 10 ghế và 4 ghế nữa: 7 × 10 + 7 × 4 = 70 + 28 = 98.","en":"In 7 rows, every row has 10 chairs and 4 more: 7 × 10 + 7 × 4 = 70 + 28 = 98."},
          {"loai":"day","o":[{"vi":"Tách 14 = 10 + 4","en":"Split 14 = 10 + 4"},{"vi":"Viết 7 × 14 = 7 × 10 + 4","en":"Write 7 × 14 = 7 × 10 + 4"},{"vi":"70 + 4 = 74","en":"70 + 4 = 74"}],"alt":{"vi":"Dãy 3 bước: Tách 14 = 10 + 4; Viết 7 × 14 = 7 × 10 + 4; 70 + 4 = 74.","en":"Three steps: Split 14 = 10 + 4; Write 7 × 14 = 7 × 10 + 4; 70 + 4 = 74."}}),
        q("m4-sc-split-tt6", "m4-smart-calc", 0,
          {"vi":"Lưới có 5 hàng, mỗi hàng 12 ô. An tách mỗi hàng thành 10 ô và 2 ô như hình, tính được 50 + 10 = 60 ô. Nếu An tách mỗi hàng thành 7 ô và 5 ô thì sao?","en":"The grid has 5 rows of 12 squares. An splits each row into 10 and 2 as shown, and gets 50 + 10 = 60 squares. What if An splits each row into 7 and 5?"},
          {"vi":"35 ô và 25 ô, cả lưới vẫn 60 ô","en":"35 and 25 squares, still 60 in all"},
          [{"vi":"35 ô và 5 ô, cả lưới còn 40 ô","en":"35 and 5 squares, only 40 in all","loi":{"vi":"Phần 5 ô có ở một hàng hay ở cả 5 hàng?","en":"Is the part with 5 squares in one row or in all 5 rows?"}},
            {"vi":"7 ô và 5 ô, cả lưới còn 12 ô","en":"7 and 5 squares, only 12 in all","loi":{"vi":"12 ô là số ô của mấy hàng?","en":"How many rows do 12 squares make?"}},
            {"vi":"50 ô và 25 ô, cả lưới thành 75 ô","en":"50 and 25 squares, now 75 in all","loi":{"vi":"Phần thứ nhất bây giờ mỗi hàng còn mấy ô?","en":"How many squares per row does the first part have now?"}}],
          {"vi":"5 × 7 = 35 và 5 × 5 = 25, cộng lại vẫn 60. Kẻ vạch tách ở đâu thì lưới vẫn chừng ấy ô; tách thành 10 và 2 chỉ để dễ nhẩm.","en":"5 × 7 = 35 and 5 × 5 = 25, which still make 60. Wherever you split it, the grid has the same squares; 10 and 2 are just easier to work with."},
          {"loai":"luoi","dong":["##########..","##########..","##########..","##########..","##########.."],"alt":{"vi":"Lưới 5 hàng, mỗi hàng 12 ô: 10 ô xanh rồi 2 ô trắng.","en":"A grid of 5 rows with 12 squares each: 10 green squares, then 2 white ones."}}),
        q("m4-sc-split-tt7", "m4-smart-calc", 2,
          {"vi":"Ngân tính nhanh 6 × 13 + 6 × 7 như sơ đồ. Ngân làm đúng hết chưa, hay sai ở đâu?","en":"Ngan works out 6 × 13 + 6 × 7 quickly as the chart shows. Is it all correct, or where does Ngan go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì có hai số 6 nên thừa số chung là 12","en":"Wrong at step 1, because there are two 6s, so the shared factor is 12","loi":{"vi":"6 hộp 13 cái và 6 hộp 7 cái. Dồn từng cặp hộp lại thì còn 6 hộp hay thành 12 hộp?","en":"6 boxes of 13 and 6 boxes of 7. If you tip them together in pairs, are there 6 boxes or 12?"}},
            {"vi":"Sai bước 2, vì trong ngoặc phải viết là 13 × 7","en":"Wrong at step 2, because the brackets should hold 13 × 7","loi":{"vi":"Giữa hai tích trong đề là dấu gì?","en":"What sign is between the two products in the question?"}},
            {"vi":"Sai bước 3, vì 6 × 20 phải bằng 26","en":"Wrong at step 3, because 6 × 20 should be 26","loi":{"vi":"6 lần 2 chục là mấy chục?","en":"How many tens are 6 lots of 2 tens?"}}],
          {"vi":"Hai tích cùng có số 6 nên gộp được: 6 × (13 + 7) = 6 × 20 = 120. Thử lại từng tích: 78 + 42 = 120.","en":"Both products share the 6, so they can be joined: 6 × (13 + 7) = 6 × 20 = 120. Check each product: 78 + 42 = 120."},
          {"loai":"day","o":[{"vi":"Thừa số chung là 6","en":"The shared factor is 6"},{"vi":"Viết thành 6 × (13 + 7)","en":"Write 6 × (13 + 7)"},{"vi":"6 × 20 = 120","en":"6 × 20 = 120"}],"alt":{"vi":"Dãy 3 bước: Thừa số chung là 6; Viết thành 6 × (13 + 7); 6 × 20 = 120.","en":"Three steps: The shared factor is 6; Write 6 × (13 + 7); 6 × 20 = 120."}}),
        q("m4-sc-split-tt8", "m4-smart-calc", 3,
          {"vi":"Hai tủ sách đều có 9 ngăn: tủ một mỗi ngăn 12 quyển, tủ hai mỗi ngăn 8 quyển. Tính gộp được 9 × (12 + 8) = 180 quyển. Nếu tủ hai chỉ có 8 ngăn thì sao?","en":"Two bookcases have 9 shelves each: 12 books per shelf in the first and 8 in the second. Together that is 9 × (12 + 8) = 180 books. What if the second bookcase has only 8 shelves?"},
          {"vi":"Không gộp như thế được nữa, có 172 quyển","en":"That grouping no longer works, there are 172 books"},
          [{"vi":"Gộp thành 8 × (12 + 8), có 160 quyển","en":"Group as 8 × (12 + 8), there are 160 books","loi":{"vi":"Tủ một có bớt ngăn nào không?","en":"Does the first bookcase lose a shelf?"}},
            {"vi":"Gộp thành 9 × (12 + 7), có 171 quyển","en":"Group as 9 × (12 + 7), there are 171 books","loi":{"vi":"Cách này bớt 1 quyển ở mỗi ngăn. Đề bớt quyển hay bớt ngăn?","en":"This takes 1 book off each shelf. Does the question remove books or a shelf?"}},
            {"vi":"Không gộp như thế được nữa, có 179 quyển","en":"That grouping no longer works, there are 179 books","loi":{"vi":"Bớt đi một ngăn thì bớt mấy quyển sách?","en":"If one shelf is gone, how many books are gone?"}}],
          {"vi":"Tủ một 9 × 12 = 108 quyển, tủ hai 8 × 8 = 64 quyển, cộng lại 172. Số ngăn đã khác nhau nên không còn thừa số chung 9.","en":"The first holds 9 × 12 = 108 and the second 8 × 8 = 64, which make 172. The numbers of shelves differ now, so there is no shared factor 9."})
      ]
    },
    {
      id: "toan4-tl-bieu-do-cot", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: biểu đồ cột","en":"Maths 4 · Spot the slip, try a change: bar charts"}, goal: GOAL,
      levels: [
        lv("m4-bc-read", "Đọc biểu đồ cột", "Reading a bar chart"),
        lv("m4-bc-compare", "So sánh từ biểu đồ", "Comparing from a chart")
      ],
      questions: [
        q("m4-bc-read-tt5", "m4-bar-charts", 2,
          {"vi":"Khánh đọc cột lớp 4B. Bước 1: mỗi vạch là 10 chậu. Bước 2: cột 4B cao 5 vạch. Bước 3: có 5 × 10 = 50 chậu. Khánh làm đúng hết chưa, hay sai ở đâu?","en":"Khanh reads the bar for Class 4B. Step 1: each mark is 10 pots. Step 2: the 4B bar is 5 marks tall. Step 3: there are 5 × 10 = 50 pots. Is it all correct, or where does Khanh go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì mỗi vạch chỉ là 1 chậu","en":"Wrong at step 1, because each mark is only 1 pot","loi":{"vi":"Con nhìn hai số viết cạnh nhau trên trục. Từ số này tới số kia thêm bao nhiêu?","en":"Look at two neighbouring numbers on the axis. How much is added from one to the next?"}},
            {"vi":"Sai bước 2, vì cột 4B chỉ cao 4 vạch","en":"Wrong at step 2, because the 4B bar is only 4 marks tall","loi":{"vi":"Con đặt ngón tay ở đỉnh cột 4B rồi đi ngang sang trục. Con gặp số nào?","en":"Put a finger on top of the 4B bar and move across to the axis. Which number do you meet?"}},
            {"vi":"Sai bước 3, vì phải lấy 5 + 10 = 15 chậu","en":"Wrong at step 3, because it should be 5 + 10 = 15 pots","loi":{"vi":"Năm vạch, vạch nào cũng thêm 10 chậu. Con đếm 10, 20, … thì được bao nhiêu?","en":"There are five marks and each adds 10 pots. Count 10, 20, … What do you get?"}}],
          {"vi":"Mỗi vạch là 10 chậu, cột 4B cao 5 vạch nên có 5 × 10 = 50 chậu. Gióng ngang từ đỉnh cột sang trục cũng gặp số 50.","en":"Each mark is 10 pots and the 4B bar is 5 marks tall, so there are 5 × 10 = 50 pots. Going across from the top also meets 50."},
          {"loai":"cot","donVi":{"vi":"Chậu cúc","en":"Daisy pots"},"vach":10,"cot":[{"so":30,"nhan":{"vi":"4A","en":"4A"}},{"so":50,"nhan":{"vi":"4B","en":"4B"}},{"so":20,"nhan":{"vi":"4C","en":"4C"}},{"so":40,"nhan":{"vi":"4D","en":"4D"}}],"alt":{"vi":"Biểu đồ cột, đơn vị chậu cúc, mỗi vạch 10: 4A 30, 4B 50, 4C 20, 4D 40.","en":"Bar chart in daisy pots, 10 per mark: 4A 30, 4B 50, 4C 20, 4D 40."}}),
        q("m4-bc-read-tt6", "m4-bar-charts", 1,
          {"vi":"Biểu đồ ghi số cuốn truyện bán trong ba ngày. Nếu Thứ 6 bán thêm 20 cuốn nữa rồi vẽ lại, cột nào sẽ thấp nhất và cao mấy vạch?","en":"The chart shows story books sold on three days. If 20 more books had been sold on Friday and the chart were redrawn, which bar would be the lowest, and how many marks tall?"},
          {"vi":"Cột Chủ nhật, cao 4 vạch","en":"Sunday’s bar, 4 marks tall"},
          [{"vi":"Cột Thứ 6, vẫn cao 3 vạch","en":"Friday’s bar, still 3 marks tall","loi":{"vi":"Bán thêm truyện thì cột của ngày ấy có đứng yên không?","en":"If more books are sold, does that day’s bar stay the same?"}},
            {"vi":"Cột Thứ 6, giờ cao 5 vạch","en":"Friday’s bar, now 5 marks tall","loi":{"vi":"Con viết số truyện mới của cả ba ngày ra giấy rồi tìm số bé nhất.","en":"Write down the new number of books for all three days, then find the smallest."}},
            {"vi":"Cột Chủ nhật, cao 40 vạch","en":"Sunday’s bar, 40 marks tall","loi":{"vi":"40 là số truyện hay là số vạch? Mỗi vạch ở đây là mấy cuốn?","en":"Is 40 the number of books or of marks? How many books is each mark here?"}}],
          {"vi":"Thứ 6 từ 30 lên 50 cuốn, cao 5 vạch. Chủ nhật vẫn 40 cuốn, mỗi vạch 10 cuốn nên cao 4 vạch, và thành cột thấp nhất.","en":"Friday goes from 30 to 50 books, 5 marks tall. Sunday still has 40 books at 10 per mark, so it is 4 marks tall and becomes the lowest."},
          {"loai":"cot","donVi":{"vi":"Cuốn truyện","en":"Books"},"vach":10,"cot":[{"so":30,"nhan":{"vi":"Thứ 6","en":"Fri"}},{"so":60,"nhan":{"vi":"Thứ 7","en":"Sat"}},{"so":40,"nhan":{"vi":"Chủ nhật","en":"Sun"}}],"alt":{"vi":"Biểu đồ cột, đơn vị cuốn truyện, mỗi vạch 10: Thứ 6 30, Thứ 7 60, Chủ nhật 40.","en":"Bar chart in books, 10 per mark: Fri 30, Sat 60, Sun 40."}}),
        q("m4-bc-read-tt7", "m4-bar-charts", 0,
          {"vi":"Phương đọc cột Đợt 2. Bước 1: mỗi vạch là 20 quả. Bước 2: đếm cả vạch số 0 nên cột cao 5 vạch. Bước 3: có 5 × 20 = 100 quả. Theo con, bài của Phương thế nào?","en":"Phuong reads the bar for Batch 2. Step 1: each mark is 20 fruits. Step 2: counting the 0 line too, the bar is 5 marks tall. Step 3: there are 5 × 20 = 100 fruits. What do you think of Phuong’s work?"},
          {"vi":"Sai bước 2, vì cột bắt đầu từ vạch 0 nên chỉ cao 4 vạch","en":"Wrong at step 2, because the bar starts at the 0 line, so it is 4 marks tall"},
          [{"vi":"Sai bước 1, vì hai số cạnh nhau trên trục chỉ cách nhau 10","en":"Wrong at step 1, because neighbouring numbers on the axis are only 10 apart","loi":{"vi":"Con đọc to các số trên trục, từ dưới lên. Mỗi lần tăng thêm bao nhiêu?","en":"Read the numbers on the axis aloud from the bottom up. How much does it go up each time?"}},
            {"vi":"Sai bước 3, vì 5 × 20 chỉ bằng 25 nên có 25 quả","en":"Wrong at step 3, because 5 × 20 is only 25, so there are 25 fruits","loi":{"vi":"Con đếm thêm 20, đếm năm lần. Kết quả lớn hơn hay bé hơn 25?","en":"Count up in 20s, five times. Is the result more or less than 25?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con gióng ngang từ đỉnh cột Đợt 2 sang trục. Số ở đó có khớp với bài của Phương không?","en":"Go across from the top of the Batch 2 bar to the axis. Does that number match Phuong’s answer?"}}],
          {"vi":"Cột đứng trên vạch 0. Từ đó lên tới đỉnh là 4 khoảng, mỗi khoảng 20 quả, nên có 4 × 20 = 80 quả.","en":"The bar stands on the 0 line. From there to the top are 4 gaps of 20 fruits, so there are 4 × 20 = 80 fruits."},
          {"loai":"cot","donVi":{"vi":"Quả na","en":"Custard apples"},"vach":20,"cot":[{"so":40,"nhan":{"vi":"Đợt 1","en":"Batch 1"}},{"so":80,"nhan":{"vi":"Đợt 2","en":"Batch 2"}},{"so":60,"nhan":{"vi":"Đợt 3","en":"Batch 3"}}],"alt":{"vi":"Biểu đồ cột, đơn vị quả na, mỗi vạch 20: Đợt 1 40, Đợt 2 80, Đợt 3 60.","en":"Bar chart in custard apples, 20 per mark: Batch 1 40, Batch 2 80, Batch 3 60."}}),
        q("m4-bc-read-tt8", "m4-bar-charts", 3,
          {"vi":"Hai trường vẽ hai biểu đồ riêng về câu lạc bộ bóng bàn (giả sử). Bảng ghi chiều cao cột của mỗi trường. Trường B xem lại thì thấy ghi nhầm: mỗi vạch chỉ là 5 bạn, cột vẫn cao 4 vạch. Trường nào đông hơn?","en":"Two schools draw separate charts of their table tennis clubs (made-up data). The table shows the height of each school’s bar. School B checks and finds a slip: each mark is only 5 pupils, and the bar is still 4 marks tall. Which club is bigger?"},
          {"vi":"Lúc đầu tưởng B đông hơn, thật ra A đông hơn","en":"B seemed bigger at first, but A is bigger"},
          [{"vi":"Trước và sau khi sửa, B vẫn đông hơn","en":"B is bigger both before and after the fix","loi":{"vi":"Con tính lại số bạn của Trường B sau khi sửa. Cột cao 4 vạch, mỗi vạch 5 bạn.","en":"Work out School B again after the fix. The bar is 4 marks tall with 5 pupils per mark."}},
            {"vi":"Trước và sau khi sửa, A vẫn đông hơn","en":"A is bigger both before and after the fix","loi":{"vi":"Trước khi sửa, một vạch của hai trường có bằng nhau không? Con tính số bạn từng trường.","en":"Before the fix, was one mark worth the same at both schools? Work out each school’s number."}},
            {"vi":"Sau khi sửa, hai trường đông bằng nhau","en":"After the fix, the two clubs are the same size","loi":{"vi":"Bây giờ một vạch của hai trường bằng nhau rồi. Còn số vạch thì sao?","en":"Now one mark is worth the same at both schools. What about the number of marks?"}}],
          {"vi":"Trường A: 6 × 5 = 30 bạn. Trường B lúc đầu ghi 4 × 10 = 40 bạn, sửa lại còn 4 × 5 = 20 bạn. So hai biểu đồ thì phải xem mỗi vạch là bao nhiêu.","en":"School A: 6 × 5 = 30 pupils. School B first showed 4 × 10 = 40, but after the fix 4 × 5 = 20. To compare two charts, check what each mark stands for."},
          {"loai":"bang","cot":[{"vi":"Trường","en":"School"},{"vi":"Số vạch","en":"Marks"},{"vi":"Một vạch","en":"One mark"}],"hang":[[{"vi":"Trường A","en":"School A"},"6",{"vi":"5 bạn","en":"5 pupils"}],[{"vi":"Trường B","en":"School B"},"4",{"vi":"10 bạn","en":"10 pupils"}]],"alt":{"vi":"Bảng. Trường: Trường A, Số vạch: 6, Một vạch: 5 bạn; Trường: Trường B, Số vạch: 4, Một vạch: 10 bạn.","en":"Table. School: School A, Marks: 6, One mark: 5 pupils; School: School B, Marks: 4, One mark: 10 pupils."}}),
        q("m4-bc-compare-tt5", "m4-bar-charts", 2,
          {"vi":"Đức tìm xem Tổ 3 đọc nhiều hơn Tổ 2 mấy quyển. Bước 1: viết 30 + 15. Bước 2: tính được 45. Bước 3: ghi \"Tổ 3 hơn 45 quyển\". Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Duc finds how many more books Group 3 read than Group 2. Step 1: write 30 + 15. Step 2: get 45. Step 3: write \"Group 3 read 45 more\". Check each step: is this work right?"},
          {"vi":"Sai bước 1, vì tìm phần nhiều hơn thì lấy 30 − 15","en":"Wrong at step 1, because to find how many more, work out 30 − 15"},
          [{"vi":"Sai bước 2, vì 30 + 15 phải bằng 55","en":"Wrong at step 2, because 30 + 15 should be 55","loi":{"vi":"Con cộng thêm 10 rồi thêm 5 vào 30. Con được bao nhiêu?","en":"Add 10 to 30, then add 5. What do you get?"}},
            {"vi":"Sai bước 3, vì Tổ 2 mới là tổ đọc nhiều hơn","en":"Wrong at step 3, because Group 2 is the one that read more","loi":{"vi":"Cột của tổ nào cao hơn? Cột cao hơn cho biết điều gì?","en":"Which group’s bar is taller? What does a taller bar tell you?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Tổ 3 đọc tất cả bao nhiêu quyển? Tổ 3 có thể hơn tổ khác nhiều hơn số ấy không?","en":"How many books did Group 3 read in all? Could it be ahead by more than that?"}}],
          {"vi":"Tổ 3 đọc 30 quyển, Tổ 2 đọc 15 quyển. Tổ 3 hơn 30 − 15 = 15 quyển. Còn 45 quyển là số sách của cả hai tổ gộp lại.","en":"Group 3 read 30 books and Group 2 read 15. Group 3 is ahead by 30 − 15 = 15. The 45 is what both groups read together."},
          {"loai":"cot","donVi":{"vi":"Quyển truyện","en":"Books"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Tổ 1","en":"Group 1"}},{"so":15,"nhan":{"vi":"Tổ 2","en":"Group 2"}},{"so":30,"nhan":{"vi":"Tổ 3","en":"Group 3"}},{"so":20,"nhan":{"vi":"Tổ 4","en":"Group 4"}}],"alt":{"vi":"Biểu đồ cột, đơn vị quyển truyện, mỗi vạch 5: Tổ 1 25, Tổ 2 15, Tổ 3 30, Tổ 4 20.","en":"Bar chart in books, 5 per mark: Group 1 25, Group 2 15, Group 3 30, Group 4 20."}}),
        q("m4-bc-compare-tt6", "m4-bar-charts", 0,
          {"vi":"Biểu đồ ghi số bánh chưng bốn khu phố gói dịp Tết. Nếu khu nào cũng gói thêm 20 cái, tổng số bánh và phần khu nhiều nhất hơn khu ít nhất đổi thế nào?","en":"The chart shows the chung cakes that four neighbourhoods wrapped for Tet. If each one wraps 20 more, how do the total and the gap between the most and the fewest change?"},
          {"vi":"Tổng tăng 80 cái, phần hơn vẫn là 40 cái","en":"The total goes up by 80, the gap is still 40"},
          [{"vi":"Tổng tăng 20 cái, phần hơn vẫn là 40 cái","en":"The total goes up by 20, the gap is still 40","loi":{"vi":"Có mấy khu cùng gói thêm bánh?","en":"How many neighbourhoods wrap extra cakes?"}},
            {"vi":"Tổng tăng 80 cái, phần hơn thành 60 cái","en":"The total goes up by 80, the gap becomes 60","loi":{"vi":"Cột cao nhất cao thêm. Cột thấp nhất có đứng yên không?","en":"The tallest bar gets taller. Does the lowest bar stay where it is?"}},
            {"vi":"Tổng tăng 20 cái, phần hơn thành 60 cái","en":"The total goes up by 20, the gap becomes 60","loi":{"vi":"Con viết số bánh mới của từng khu rồi cộng lại, sau đó so khu nhiều nhất với khu ít nhất.","en":"Write the new number for each one and add them up, then compare the most with the fewest."}}],
          {"vi":"Bốn khu, mỗi khu thêm 20 nên tổng thêm 4 × 20 = 80 cái. Khu 2 lên 90, Khu 4 lên 50, hơn nhau vẫn 90 − 50 = 40 cái.","en":"Four neighbourhoods with 20 more each add 4 × 20 = 80. Area 2 goes to 90 and Area 4 to 50, so the gap is still 90 − 50 = 40."},
          {"loai":"cot","donVi":{"vi":"Bánh chưng (cái)","en":"Chung cakes"},"vach":10,"cot":[{"so":40,"nhan":{"vi":"Khu 1","en":"Area 1"}},{"so":70,"nhan":{"vi":"Khu 2","en":"Area 2"}},{"so":50,"nhan":{"vi":"Khu 3","en":"Area 3"}},{"so":30,"nhan":{"vi":"Khu 4","en":"Area 4"}}],"alt":{"vi":"Biểu đồ cột, đơn vị bánh chưng (cái), mỗi vạch 10: Khu 1 40, Khu 2 70, Khu 3 50, Khu 4 30.","en":"Bar chart in chung cakes, 10 per mark: Area 1 40, Area 2 70, Area 3 50, Area 4 30."}}),
        q("m4-bc-compare-tt7", "m4-bar-charts", 1,
          {"vi":"Nhìn biểu đồ khách vào nhà sách, Tùng ghi ba ý. Ý 1: Thứ 7 hơn Thứ 6 là 200 lượt. Ý 2: Thứ 6 và Chủ nhật có tất cả 400 lượt. Ý 3: Thứ 7 đông nhất vì có giảm giá. Nhận xét nào về bài của Tùng là đúng?","en":"From the chart of bookshop visits, Tung writes three points. Point 1: Saturday had 200 more than Friday. Point 2: Friday and Sunday had 400 in all. Point 3: Saturday was busiest because of a sale. Which comment on Tung’s work is right?"},
          {"vi":"Sai ý 3, vì biểu đồ không cho biết vì sao đông","en":"Wrong at point 3, because the chart does not tell us why it was busy"},
          [{"vi":"Sai ý 1, vì Thứ 7 chỉ hơn Thứ 6 có 4 lượt","en":"Wrong at point 1, because Saturday had only 4 more than Friday","loi":{"vi":"Hai cột hơn nhau 4 vạch. Mỗi vạch là bao nhiêu lượt khách?","en":"The bars differ by 4 marks. How many visits is each mark?"}},
            {"vi":"Sai ý 2, vì cộng hai ngày ấy chỉ được 300 lượt","en":"Wrong at point 2, because those two days add up to only 300","loi":{"vi":"Con đọc lại hai cột rồi cộng số trăm trước, số chục sau.","en":"Read the two bars again, then add the hundreds first and the tens after."}},
            {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Với mỗi ý, con thử chỉ tay vào chỗ trên biểu đồ cho biết điều đó. Ý nào cũng chỉ được chứ?","en":"For each point, put your finger on the part of the chart that shows it. Can you do that every time?"}}],
          {"vi":"350 − 150 = 200 và 150 + 250 = 400 đều đọc được từ biểu đồ. Chuyện giảm giá thì biểu đồ không ghi, đó chỉ là điều Tùng đoán.","en":"350 − 150 = 200 and 150 + 250 = 400 both come from the chart. The chart says nothing about a sale; that is only Tung’s guess."},
          {"loai":"cot","donVi":{"vi":"Lượt khách","en":"Visits"},"vach":50,"cot":[{"so":150,"nhan":{"vi":"Thứ 6","en":"Fri"}},{"so":350,"nhan":{"vi":"Thứ 7","en":"Sat"}},{"so":250,"nhan":{"vi":"Chủ nhật","en":"Sun"}}],"alt":{"vi":"Biểu đồ cột, đơn vị lượt khách, mỗi vạch 50: Thứ 6: 150, Thứ 7: 350, Chủ nhật: 250.","en":"Bar chart in visits, 50 per mark: Fri 150, Sat 350, Sun 250."}}),
        q("m4-bc-compare-tt8", "m4-bar-charts", 3,
          {"vi":"Biểu đồ ghi số chai nước ba lớp mang đi dã ngoại. Nếu lớp 4B đưa cho 4A và 4C mỗi lớp 10 chai, lớp nào sẽ nhiều nhất và tổng số chai của ba lớp là bao nhiêu?","en":"The chart shows the water bottles three classes bring on a trip. If 4B gives 10 bottles to 4A and 10 to 4C, which class has the most, and what is the total for the three classes?"},
          {"vi":"Lớp 4C nhiều nhất, tổng vẫn là 120 chai","en":"4C has the most, the total is still 120"},
          [{"vi":"Lớp 4C nhiều nhất, tổng thành 140 chai","en":"4C has the most, the total becomes 140","loi":{"vi":"20 chai ấy ở đâu ra? Có ai mang thêm chai mới tới không?","en":"Where did those 20 bottles come from? Did anyone bring new ones?"}},
            {"vi":"Lớp 4B nhiều nhất, tổng vẫn là 120 chai","en":"4B has the most, the total is still 120","loi":{"vi":"Lớp 4B đưa đi tất cả bao nhiêu chai? Con tính số chai còn lại rồi so ba lớp.","en":"How many bottles did 4B give away in all? Work out what is left, then compare the three classes."}},
            {"vi":"Lớp 4B nhiều nhất, tổng chỉ còn 100 chai","en":"4B has the most, the total is only 100","loi":{"vi":"Số chai 4B đưa đi có mất không, hay nằm ở lớp khác?","en":"Are the bottles 4B gave away gone, or are they with another class?"}}],
          {"vi":"4B còn 60 − 20 = 40 chai, 4A có 20 + 10 = 30 chai, 4C có 40 + 10 = 50 chai. Chai chỉ chuyển từ lớp này sang lớp khác nên tổng vẫn 120.","en":"4B has 60 − 20 = 40 left, 4A has 20 + 10 = 30 and 4C has 40 + 10 = 50. Bottles only move between classes, so the total is still 120."},
          {"loai":"cot","donVi":{"vi":"Chai nước","en":"Bottles"},"vach":10,"cot":[{"so":20,"nhan":{"vi":"4A","en":"4A"}},{"so":60,"nhan":{"vi":"4B","en":"4B"}},{"so":40,"nhan":{"vi":"4C","en":"4C"}}],"alt":{"vi":"Biểu đồ cột, đơn vị chai nước, mỗi vạch 10: 4A 20, 4B 60, 4C 40.","en":"Bar chart in bottles, 10 per mark: 4A 20, 4B 60, 4C 40."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4TimLoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
