/* Bộ luyện Toán 4 cho các bài mới, phần 9: 4 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-7.test.js.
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

  KL.toan4BaiMoi9Drills = [
    {
      id: "toan4-bm-day-so-lieu", title: {"vi":"Toán 4 · Dãy số liệu","en":"Maths 4 · Data lists"}, goal: GOAL,
      levels: [
        lv("m4-ds-read", "Đọc và đếm số liệu", "Read and count data"),
        lv("m4-ds-order", "Thứ tự và sắp xếp", "Order and sorting")
      ],
      questions: [
        q("m4-ds-read-de1", "m4-data-series", 1,
          {"vi":"Biểu đồ tranh ghi số trứng bốn con gà đẻ trong một tuần, mỗi hình là 2 quả. Dãy số liệu này có mấy số liệu, mấy giá trị khác nhau?","en":"The pictogram shows the eggs four hens laid in a week. Each picture is 2 eggs. How many data values are there, and how many different values?"},
          {"vi":"4 số liệu, 3 giá trị khác nhau","en":"4 data values, 3 different ones"},
          [{"vi":"3 số liệu, 3 giá trị khác nhau","en":"3 data values, 3 different ones","loi":{"vi":"Con viết số trứng của từng con gà thành một dãy rồi đếm lại.","en":"Write the eggs for each hen as a list, then count again."}},
            {"vi":"4 số liệu, 4 giá trị khác nhau","en":"4 data values, 4 different ones","loi":{"vi":"Trong dãy có hai số nào giống nhau không?","en":"Are any two numbers in the list the same?"}},
            {"vi":"3 số liệu, 2 giá trị khác nhau","en":"3 data values, 2 different ones","loi":{"vi":"Có con gà không đẻ quả nào. Số trứng của con ấy có được ghi vào dãy không?","en":"One hen laid no eggs. Does that hen’s number go in the list?"}}],
          {"vi":"Dãy là 7, 4, 7, 0: có 4 số liệu. Số 7 lặp lại nên chỉ có 3 giá trị khác nhau là 0, 4 và 7.","en":"The list is 7, 4, 7, 0, so there are 4 data values. 7 is there twice, so only 0, 4 and 7 are different."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"quả trứng","en":"eggs"},"hang":[{"nhan":{"vi":"Gà nâu","en":"Brown hen"},"soHinh":3.5},{"nhan":{"vi":"Gà trắng","en":"White hen"},"soHinh":2},{"nhan":{"vi":"Gà đen","en":"Black hen"},"soHinh":3.5},{"nhan":{"vi":"Gà khoang","en":"Spotted hen"},"soHinh":0}],"alt":{"vi":"Biểu đồ tranh (mỗi hình ứng 2 quả trứng): Gà nâu 3,5 hình, Gà trắng 2 hình, Gà đen 3,5 hình, Gà khoang 0 hình.","en":"Pictogram (each icon = 2 eggs): Brown hen 3.5 icons, White hen 2 icons, Black hen 3.5 icons, Spotted hen 0 icons."}}),
        q("m4-ds-read-de2", "m4-data-series", 3,
          {"vi":"Dãy số bàn thắng của một đội trong 6 trận chỉ có hai giá trị khác nhau là 1 và 3. Cả 6 trận đội ghi được 10 bàn. Có mấy trận đội ghi 3 bàn?","en":"A team’s goals in 6 matches have only two different values, 1 and 3. The team scored 10 goals in all. In how many matches did it score 3?"},
          {"vi":"2 trận","en":"2 matches"},
          [{"vi":"3 trận","en":"3 matches","loi":{"vi":"Con thử: 3 trận 3 bàn và 3 trận 1 bàn thì được tất cả mấy bàn?","en":"Try it: 3 matches with 3 goals and 3 with 1 goal. How many goals is that?"}},
            {"vi":"1 trận","en":"1 match","loi":{"vi":"Con thử: 1 trận 3 bàn và 5 trận 1 bàn thì đã đủ số bàn chưa?","en":"Try it: 1 match with 3 goals and 5 with 1 goal. Is that enough goals?"}},
            {"vi":"4 trận","en":"4 matches","loi":{"vi":"Con cộng số bàn của 4 trận 3 bàn trước. Có vượt quá số bàn cả đội không?","en":"Add the goals from 4 matches with 3 goals. Is that already too many?"}}],
          {"vi":"Dãy có 6 số, gồm số 1 và số 3, cộng lại bằng 10: 3 + 3 + 1 + 1 + 1 + 1 = 10. Vậy số 3 có 2 lần.","en":"The list has 6 numbers, only 1s and 3s, adding to 10: 3 + 3 + 1 + 1 + 1 + 1 = 10. So 3 appears twice."}),
        q("m4-ds-read-tt1", "m4-data-series", 0,
          {"vi":"Bảng ghi số pin cũ năm tổ đã nộp. Ô trống là tổ chưa báo. Có mấy tổ nộp 0 viên, và đã ghi được mấy số liệu?","en":"The table shows the used batteries five groups handed in. A blank means the group has not reported. How many groups handed in 0, and how many data values are written?"},
          {"vi":"1 tổ nộp 0 viên, 4 số liệu","en":"1 group with 0, 4 data values"},
          [{"vi":"2 tổ nộp 0 viên, 5 số liệu","en":"2 groups with 0, 5 data values","loi":{"vi":"Tổ 3 chưa báo. Vậy đã biết tổ này nộp mấy viên chưa?","en":"Group 3 has not reported. Do we know yet how many it handed in?"}},
            {"vi":"1 tổ nộp 0 viên, 3 số liệu","en":"1 group with 0, 3 data values","loi":{"vi":"Hai tổ cùng nộp 5 viên thì ghi một số liệu hay hai?","en":"Two groups each handed in 5. Is that one data value or two?"}},
            {"vi":"0 tổ nộp 0 viên, 3 số liệu","en":"0 groups with 0, 3 data values","loi":{"vi":"Con xem lại hàng của Tổ 2. Tổ này đã báo chưa?","en":"Look at the row for Group 2 again. Has it reported?"}}],
          {"vi":"Chỉ Tổ 2 báo 0 viên, còn Tổ 3 chưa báo. Các số đã ghi là 5, 0, 5, 8: 4 số liệu.","en":"Only Group 2 reported 0; Group 3 has not reported. The numbers written are 5, 0, 5, 8, so 4 data values."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Group"},{"vi":"Số pin cũ","en":"Batteries"}],"hang":[[{"vi":"Tổ 1","en":"Group 1"},"5"],[{"vi":"Tổ 2","en":"Group 2"},"0"],[{"vi":"Tổ 3","en":"Group 3"},{"vi":"(trống)","en":"(blank)"}],[{"vi":"Tổ 4","en":"Group 4"},"5"],[{"vi":"Tổ 5","en":"Group 5"},"8"]],"alt":{"vi":"Bảng số pin cũ của 5 tổ: Tổ 1 là 5, Tổ 2 là 0, Tổ 3 bỏ trống, Tổ 4 là 5, Tổ 5 là 8.","en":"Table of batteries from 5 groups: Group 1 has 5, Group 2 has 0, Group 3 is blank, Group 4 has 5, Group 5 has 8."}}),
        q("m4-ds-read-tt2", "m4-data-series", 2,
          {"vi":"Số cam hái trong 5 ngày là 12, 15, 12, 0, 18: có 5 số liệu và 4 giá trị khác nhau. Nếu ngày thứ sáu hái 15 quả rồi ghi thêm vào dãy thì sao?","en":"The oranges picked in 5 days are 12, 15, 12, 0, 18: 5 data values, 4 different ones. If 15 are picked on day six and added to the list, what do we get?"},
          {"vi":"6 số liệu, 4 giá trị khác nhau","en":"6 data values, 4 different ones"},
          [{"vi":"6 số liệu, 5 giá trị khác nhau","en":"6 data values, 5 different ones","loi":{"vi":"Số vừa ghi thêm có mới không, hay trong dãy đã có rồi?","en":"Is the number just added new, or is it already in the list?"}},
            {"vi":"5 số liệu, 4 giá trị khác nhau","en":"5 data values, 4 different ones","loi":{"vi":"Mỗi ngày ghi một số liệu. Bây giờ có mấy ngày?","en":"Each day gives one data value. How many days are there now?"}},
            {"vi":"5 số liệu, 5 giá trị khác nhau","en":"5 data values, 5 different ones","loi":{"vi":"Con viết cả dãy mới ra rồi đếm lại từng thứ một.","en":"Write out the whole new list, then count each thing in turn."}}],
          {"vi":"Thêm một ngày thì thêm một số liệu: 5 + 1 = 6. Số 15 đã có trong dãy nên vẫn chỉ có 4 giá trị khác nhau.","en":"One more day means one more data value: 5 + 1 = 6. 15 is already in the list, so there are still 4 different values."}),
        q("m4-ds-order-de1", "m4-data-series", 2,
          {"vi":"Biểu đồ ghi số hạc giấy bốn bạn gấp. Con sắp bốn số ấy từ bé đến lớn. Số đứng thứ ba là số nào?","en":"The chart shows the paper cranes four friends folded. Put the four numbers in order from smallest to largest. Which number comes third?"},
          {"vi":"20 con","en":"20 cranes"},
          [{"vi":"10 con","en":"10 cranes","loi":{"vi":"Đây là cột thứ ba trên biểu đồ. Các cột đã đứng theo thứ tự từ bé đến lớn chưa?","en":"This is the third bar on the chart. Are the bars in order from smallest to largest?"}},
            {"vi":"15 con","en":"15 cranes","loi":{"vi":"Con đang đếm từ đầu nào của dãy? Đề sắp từ bé đến lớn.","en":"Which end are you counting from? The order goes from smallest to largest."}},
            {"vi":"25 con","en":"25 cranes","loi":{"vi":"Có mấy số bé hơn số này? Vậy nó đứng thứ mấy?","en":"How many numbers are smaller than this one? So what place is it in?"}}],
          {"vi":"Sắp từ bé đến lớn: 10, 15, 20, 25. Số đứng thứ ba là 20.","en":"From smallest to largest: 10, 15, 20, 25. The third number is 20."},
          {"loai":"cot","donVi":{"vi":"con","en":"cranes"},"vach":5,"cot":[{"nhan":{"vi":"Chi","en":"Chi"},"so":15},{"nhan":{"vi":"Khang","en":"Khang"},"so":25},{"nhan":{"vi":"My","en":"My"},"so":10},{"nhan":{"vi":"Phong","en":"Phong"},"so":20}],"alt":{"vi":"Biểu đồ cột số con hạc giấy: Chi 15, Khang 25, My 10, Phong 20.","en":"Bar chart of paper cranes: Chi 15, Khang 25, My 10, Phong 20."}}),
        q("m4-ds-order-de2", "m4-data-series", 0,
          {"vi":"Bảng ghi cùng một dãy số ki-lô-mét đi bộ theo hai cách. Số của Thứ Tư bị nhoè. Thứ Tư đi mấy ki-lô-mét?","en":"The table shows the same walking distances written in two ways. Wednesday’s number is smudged. How many kilometres was it?"},
          {"vi":"6 km","en":"6 km"},
          [{"vi":"5 km","en":"5 km","loi":{"vi":"Số này đứng thứ ba trong dãy đã sắp. Dãy đã sắp có còn theo ngày không?","en":"This is third in the sorted list. Does the sorted list still follow the days?"}},
            {"vi":"3 km","en":"3 km","loi":{"vi":"Con đếm xem mỗi dãy có mấy số 3.","en":"Count how many 3s there are in each list."}},
            {"vi":"4 km","en":"4 km","loi":{"vi":"Con gạch từng số có ở cả hai dãy. Số nào còn thừa lại?","en":"Cross out each number that is in both lists. Which one is left over?"}}],
          {"vi":"Hai dãy có cùng các số. Gạch 4, 6, 3, 5 ở dãy đã sắp thì còn thừa một số 6. Đó là số của Thứ Tư.","en":"Both lists hold the same numbers. Cross out 4, 6, 3 and 5 in the sorted list, and one 6 is left. That is Wednesday’s number."},
          {"loai":"bang","cot":[{"vi":"Cách ghi","en":"Written"},{"vi":"Số ki-lô-mét","en":"Kilometres"}],"hang":[[{"vi":"Thứ Hai → Sáu","en":"Mon → Fri"},{"vi":"4; 6; ?; 3; 5","en":"4; 6; ?; 3; 5"}],[{"vi":"Bé đến lớn","en":"Sorted"},{"vi":"3; 4; 5; 6; 6","en":"3; 4; 5; 6; 6"}]],"alt":{"vi":"Bảng hai cách ghi: từ Thứ Hai đến Thứ Sáu là 4; 6; chưa rõ; 3; 5. Sắp từ bé đến lớn là 3; 4; 5; 6; 6.","en":"Table with two ways: Monday to Friday 4; 6; unknown; 3; 5. Sorted from smallest to largest 3; 4; 5; 6; 6."}}),
        q("m4-ds-order-tt1", "m4-data-series", 3,
          {"vi":"Bảng ghi số ổ bánh một tiệm nướng trong 5 ngày. Xem lại sổ, cô chủ thấy Thứ Tư chỉ có 40 ổ, bảng ghi nhầm. Sửa xong thì số lớn nhất và số bé nhất của dãy là bao nhiêu?","en":"The table shows the loaves a bakery baked in 5 days. The logbook says Wednesday was only 40, so the table is wrong. After fixing it, what are the largest and smallest numbers?"},
          {"vi":"Lớn nhất 48, bé nhất 40","en":"Largest 48, smallest 40"},
          [{"vi":"Lớn nhất 48, bé nhất 42","en":"Largest 48, smallest 42","loi":{"vi":"Con xem lại số bé nhất: dãy vừa có thêm một số mới.","en":"Check the smallest again: the list has a new number now."}},
            {"vi":"Lớn nhất 44, bé nhất 42","en":"Largest 44, smallest 42","loi":{"vi":"Đây là số cuối và số đầu của bảng. Bảng xếp theo ngày hay theo độ lớn?","en":"These are the last and first numbers in the table. Is it in order of days or of size?"}},
            {"vi":"Lớn nhất 400, bé nhất 42","en":"Largest 400, smallest 42","loi":{"vi":"Đây là dãy lúc chưa sửa. Con viết lại dãy sau khi sửa xem.","en":"This is the list before the fix. Write the list again after the fix."}}],
          {"vi":"Sửa xong, dãy là 42, 45, 40, 48, 44. Số lớn nhất là 48, số bé nhất là 40. Một số ghi nhầm có thể làm đổi cả hai.","en":"After the fix the list is 42, 45, 40, 48, 44. The largest is 48 and the smallest is 40. One wrong number can change both."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Số ổ bánh","en":"Loaves"}],"hang":[[{"vi":"Thứ Hai","en":"Monday"},"42"],[{"vi":"Thứ Ba","en":"Tuesday"},"45"],[{"vi":"Thứ Tư","en":"Wednesday"},"400"],[{"vi":"Thứ Năm","en":"Thursday"},"48"],[{"vi":"Thứ Sáu","en":"Friday"},"44"]],"alt":{"vi":"Bảng số ổ bánh nướng: Thứ Hai 42, Thứ Ba 45, Thứ Tư 400, Thứ Năm 48, Thứ Sáu 44.","en":"Table of loaves baked: Monday 42, Tuesday 45, Wednesday 400, Thursday 48, Friday 44."}}),
        q("m4-ds-order-tt2", "m4-data-series", 1,
          {"vi":"Bảng ghi điểm ném vòng của bốn bạn. Xếp điểm từ cao xuống thấp thì Đức đứng thứ ba. Nếu Lâm ném lại được 26 điểm, thay cho 16, thì Đức đứng thứ mấy?","en":"The table shows four pupils’ ring-toss scores. From highest to lowest, Duc is third. If Lam throws again and gets 26 instead of 16, what place is Duc in?"},
          {"vi":"Thứ tư","en":"Fourth"},
          [{"vi":"Thứ ba","en":"Third","loi":{"vi":"Điểm của Đức không đổi. Nhưng có bạn nào vừa vượt lên trên không?","en":"Duc’s score is the same. But has anyone just moved above it?"}},
            {"vi":"Thứ hai","en":"Second","loi":{"vi":"Con đếm xem có mấy bạn điểm cao hơn 18.","en":"Count how many pupils have more than 18."}},
            {"vi":"Thứ nhất","en":"First","loi":{"vi":"Bảng ghi Đức ở hàng đầu. Hàng đầu có phải là điểm cao nhất không?","en":"Duc is in the top row of the table. Does the top row mean the highest score?"}}],
          {"vi":"Lúc này điểm từ cao xuống thấp là 29, 26, 24, 18. Lâm vượt lên nên Đức, vẫn 18 điểm, lùi một bậc.","en":"Now the scores from highest to lowest are 29, 26, 24, 18. Lam moves up, so Duc, still on 18, drops one place."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Pupil"},{"vi":"Số điểm","en":"Score"}],"hang":[[{"vi":"Đức","en":"Duc"},"18"],[{"vi":"Hân","en":"Han"},"24"],[{"vi":"Lâm","en":"Lam"},"16"],[{"vi":"Vy","en":"Vy"},"29"]],"alt":{"vi":"Bảng điểm ném vòng: Đức 18, Hân 24, Lâm 16, Vy 29.","en":"Table of ring-toss scores: Duc 18, Han 24, Lam 16, Vy 29."}})
      ]
    },
    {
      id: "toan4-bm-giay", title: {"vi":"Toán 4 · Giây","en":"Maths 4 · Seconds"}, goal: GOAL,
      levels: [
        lv("m4-se-convert", "Đọc và đổi phút, giây", "Read and change minutes and seconds"),
        lv("m4-se-compare", "So sánh thời gian ngắn", "Compare short times")
      ],
      questions: [
        q("m4-se-convert-de1", "m4-seconds", 1,
          {"vi":"Bố xay sinh tố hai đợt, thời gian ghi trong bảng. Cả hai đợt máy chạy bao nhiêu giây?","en":"Dad blends smoothies in two rounds. The times are in the table. How many seconds does the blender run in all?"},
          {"vi":"155 giây","en":"155 seconds"},
          [{"vi":"195 giây","en":"195 seconds","loi":{"vi":"Con đổi 1 phút thành bao nhiêu giây? Nhớ lại một vòng của kim giây.","en":"How many seconds did you use for 1 minute? Think of one full turn of the second hand."}},
            {"vi":"95 giây","en":"95 seconds","loi":{"vi":"45 và 50 mới là phần giây. Đợt 1 còn gì nữa?","en":"45 and 50 are only the seconds. What else is in Round 1?"}},
            {"vi":"55 giây","en":"55 seconds","loi":{"vi":"Đây là đợt 1 lâu hơn đợt 2 bao nhiêu. Đề hỏi gì?","en":"This is how much longer Round 1 is. What does the question ask?"}}],
          {"vi":"Đổi 1 phút 45 giây = 60 + 45 = 105 giây. Tổng thời gian máy chạy là 105 + 50 = 155 giây.","en":"Convert 1 min 45 s = 60 + 45 = 105 s. Total running time: 105 + 50 = 155 seconds."},
          {"loai":"bang","cot":[{"vi":"Đợt xay","en":"Round"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Đợt 1","en":"Round 1"},{"vi":"1 phút 45 giây","en":"1 min 45 s"}],[{"vi":"Đợt 2","en":"Round 2"},{"vi":"50 giây","en":"50 s"}]],"alt":{"vi":"Bảng thời gian xay sinh tố: Đợt 1 là 1 phút 45 giây, Đợt 2 là 50 giây.","en":"Table of blending times: Round 1 is 1 min 45 s, Round 2 is 50 s."}}),
        q("m4-se-convert-de2", "m4-seconds", 3,
          {"vi":"Khôi đổi 3 phút 25 giây ra giây như trong sơ đồ. Bài làm của Khôi đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Khoi changes 3 minutes 25 seconds to seconds as shown. Is Khoi’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 1","en":"It goes wrong at step 1"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con thử đổi riêng 1 phút ra giây rồi so với cách làm của bạn.","en":"Change just 1 minute to seconds, then compare with this work."}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Con tính lại 300 + 25. Phép cộng này có sai không?","en":"Work out 300 + 25 again. Is the adding wrong?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Ô này chỉ chép lại kết quả của ô nào?","en":"Which box does this one copy its answer from?"}}],
          {"vi":"1 phút là 60 giây, không phải 100 giây. Đúng ra là 3 × 60 = 180, rồi 180 + 25 = 205 giây.","en":"1 minute is 60 seconds, not 100. It should be 3 × 60 = 180, then 180 + 25 = 205 seconds."},
          {"loai":"day","o":[{"vi":"3 phút: 3 × 100 = 300 giây","en":"3 min: 3 × 100 = 300 s"},{"vi":"300 + 25 = 325 giây","en":"300 + 25 = 325 s"},{"vi":"Vậy có 325 giây","en":"So it is 325 s"}],"alt":{"vi":"Sơ đồ ba bước làm của Khôi: 3 phút: 3 × 100 = 300 giây; tiếp theo 300 + 25 = 325 giây; tiếp theo Vậy có 325 giây.","en":"Three-step chain of Khoi’s work: 3 min: 3 × 100 = 300 s; then 300 + 25 = 325 s; then So it is 325 s."}}),
        q("m4-se-convert-tt1", "m4-seconds", 0,
          {"vi":"Lúc cả lớp bắt đầu giữ thăng bằng, kim giây chỉ số 9. Lúc dừng, kim giây đã qua số 12 và chỉ số 4, chưa hết một vòng. Cả lớp giữ được bao nhiêu giây?","en":"When the class starts to balance, the second hand points at 9. When they stop, it has passed 12 and points at 4, less than one full turn. How many seconds did they balance?"},
          {"vi":"35 giây","en":"35 seconds"},
          [{"vi":"25 giây","en":"25 seconds","loi":{"vi":"Con lấy 9 trừ 4. Kim giây có chạy lùi từ 9 về 4 không?","en":"You took 4 from 9. Did the hand go backwards from 9 to 4?"}},
            {"vi":"20 giây","en":"20 seconds","loi":{"vi":"Đây là lúc kim đi từ số 12. Trước đó kim đã chạy đoạn nào?","en":"This starts from 12. Where did the hand go before that?"}},
            {"vi":"65 giây","en":"65 seconds","loi":{"vi":"Kim chưa đi hết một vòng. Số giây này có lớn hơn một vòng không?","en":"The hand has not made a full turn. Is this more than one turn?"}}],
          {"vi":"Từ số 9 đến số 12 là 3 khoảng, 15 giây. Từ số 12 đến số 4 là 4 khoảng, 20 giây. Tất cả 15 + 20 = 35 giây.","en":"From 9 to 12 is 3 gaps, 15 seconds. From 12 to 4 is 4 gaps, 20 seconds. In all, 15 + 20 = 35 seconds."}),
        q("m4-se-convert-tt2", "m4-seconds", 2,
          {"vi":"Một đoạn phim dạy gấp giấy dài 2 phút 40 giây. Thêm 10 giây thì thành 2 phút 50 giây. Nếu không thêm mà cắt bớt 55 giây thì còn dài bao lâu?","en":"A paper-folding clip is 2 minutes 40 seconds long. Adding 10 seconds makes 2 minutes 50 seconds. If 55 seconds are cut out instead, how long is it?"},
          {"vi":"1 phút 45 giây","en":"1 minute 45 seconds"},
          [{"vi":"2 phút 15 giây","en":"2 minutes 15 seconds","loi":{"vi":"Con lấy 55 trừ 40. Nhưng đề bảo bớt 55 giây khỏi 40 giây. Không đủ thì mượn ở đâu?","en":"You took 40 from 55. But we must take 55 away from 40. Where can you borrow from?"}},
            {"vi":"1 phút 85 giây","en":"1 minute 85 seconds","loi":{"vi":"Con mượn 1 phút là mượn bao nhiêu giây?","en":"When you borrow 1 minute, how many seconds is that?"}},
            {"vi":"3 phút 35 giây","en":"3 minutes 35 seconds","loi":{"vi":"Cắt bớt thì phim dài ra hay ngắn đi?","en":"Does cutting make the clip longer or shorter?"}}],
          {"vi":"2 phút 40 giây = 160 giây. Cắt 55 giây còn 160 − 55 = 105 giây, tức là 1 phút 45 giây.","en":"2 minutes 40 seconds = 160 seconds. Cutting 55 leaves 160 − 55 = 105 seconds, which is 1 minute 45 seconds."}),
        q("m4-se-compare-de1", "m4-seconds", 2,
          {"vi":"Bảng ghi thời gian bốn bạn đứng một chân. Ai đứng được lâu thứ hai?","en":"The table shows how long four pupils stood on one leg. Who stood the second longest?"},
          {"vi":"Bạn Bình","en":"Binh"},
          [{"vi":"Bạn Ngọc","en":"Ngoc","loi":{"vi":"Con đổi hết ra giây. Có mấy bạn đứng lâu hơn Ngọc?","en":"Change every time to seconds. How many pupils stood longer than Ngoc?"}},
            {"vi":"Bạn Dung","en":"Dung","loi":{"vi":"Con đang xếp từ ngắn đến dài hay từ dài đến ngắn?","en":"Are you going from short to long, or from long to short?"}},
            {"vi":"Bạn Huy","en":"Huy","loi":{"vi":"1 phút 9 giây là bao nhiêu giây? Con so với 74 giây xem.","en":"How many seconds is 1 minute 9 seconds? Compare it with 74 seconds."}}],
          {"vi":"Đổi ra giây: Ngọc 82, Bình 78, Dung 74, Huy 69. Đứng lâu thứ hai là Bình.","en":"In seconds: Ngoc 82, Binh 78, Dung 74, Huy 69. The second longest is Binh."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Pupil"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Bình","en":"Binh"},{"vi":"1 phút 18 giây","en":"1 min 18 s"}],[{"vi":"Dung","en":"Dung"},{"vi":"74 giây","en":"74 s"}],[{"vi":"Huy","en":"Huy"},{"vi":"1 phút 9 giây","en":"1 min 9 s"}],[{"vi":"Ngọc","en":"Ngoc"},{"vi":"82 giây","en":"82 s"}]],"alt":{"vi":"Bảng thời gian đứng một chân: Bình 1 phút 18 giây, Dung 74 giây, Huy 1 phút 9 giây, Ngọc 82 giây.","en":"Table of times on one leg: Binh 1 min 18 s, Dung 74 s, Huy 1 min 9 s, Ngoc 82 s."}}),
        q("m4-se-compare-de2", "m4-seconds", 0,
          {"vi":"Ba bạn giải cùng một bộ thẻ tính nhẩm. Bảng ghi thời gian, riêng ô của Vũ còn trống. Vũ chậm hơn Quân nhưng nhanh hơn Thắng. Vũ có thể hết bao lâu?","en":"Three pupils solve the same set of maths cards. Vu’s time is missing in the table. Vu is slower than Quan but faster than Thang. Which time could be Vu’s?"},
          {"vi":"1 phút 17 giây","en":"1 minute 17 seconds"},
          [{"vi":"1 phút 22 giây","en":"1 minute 22 seconds","loi":{"vi":"Con đổi ra giây rồi so với Thắng. Vũ có nhanh hơn Thắng không?","en":"Change it to seconds and compare with Thang. Is Vu faster than Thang?"}},
            {"vi":"72 giây","en":"72 seconds","loi":{"vi":"Con đổi thời gian của Quân ra giây rồi so. Chậm hơn thì hết nhiều giây hơn hay ít hơn?","en":"Change Quan’s time to seconds and compare. Does slower mean more seconds or fewer?"}},
            {"vi":"1 phút 5 giây","en":"1 minute 5 seconds","loi":{"vi":"Con đổi ra giây rồi so với cả Quân và Thắng.","en":"Change it to seconds, then compare it with both Quan and Thang."}}],
          {"vi":"Quân hết 75 giây, Thắng hết 80 giây. Thời gian của Vũ nằm giữa hai số ấy: 1 phút 17 giây = 77 giây.","en":"Quan took 75 seconds and Thang took 80. Vu’s time is between them: 1 minute 17 seconds = 77 seconds."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Pupil"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Quân","en":"Quan"},{"vi":"1 phút 15 giây","en":"1 min 15 s"}],[{"vi":"Thắng","en":"Thang"},{"vi":"80 giây","en":"80 s"}],[{"vi":"Vũ","en":"Vu"},"?"]],"alt":{"vi":"Bảng thời gian giải thẻ: Quân 1 phút 15 giây, Thắng 80 giây, Vũ chưa biết.","en":"Table of card-solving times: Quan 1 min 15 s, Thang 80 s, Vu unknown."}}),
        q("m4-se-compare-tt1", "m4-seconds", 3,
          {"vi":"Chuông lò nướng còn 2 phút 10 giây nữa thì reo. An muốn dọn bàn, hết 85 giây, rồi xếp đĩa, hết 50 giây. An có làm xong trước khi chuông reo không?","en":"The oven bell will ring in 2 minutes 10 seconds. An wants to clear the table, 85 seconds, then set out plates, 50 seconds. Will An finish before the bell?"},
          {"vi":"Không kịp, thiếu 5 giây","en":"No, 5 seconds short"},
          [{"vi":"Kịp, còn dư 75 giây","en":"Yes, 75 seconds to spare","loi":{"vi":"2 phút là bao nhiêu giây? Con nhớ lại một vòng của kim giây.","en":"How many seconds are in 2 minutes? Think of one turn of the second hand."}},
            {"vi":"Kịp, còn dư 5 giây","en":"Yes, 5 seconds to spare","loi":{"vi":"Con so lại: thời gian làm hai việc và thời gian còn lại, bên nào nhiều hơn?","en":"Compare again: the time for the two jobs and the time left. Which is more?"}},
            {"vi":"Không kịp, thiếu 15 giây","en":"No, 15 seconds short","loi":{"vi":"Con xem lại thời gian đến lúc chuông reo. Đã tính đủ cả phút lẫn giây chưa?","en":"Check the time until the bell. Did you count both the minutes and the seconds?"}}],
          {"vi":"Chuông còn 2 × 60 + 10 = 130 giây. Hai việc hết 85 + 50 = 135 giây. Thiếu 135 − 130 = 5 giây.","en":"The bell is 2 × 60 + 10 = 130 seconds away. The two jobs take 85 + 50 = 135 seconds. That is 135 − 130 = 5 seconds short."}),
        q("m4-se-compare-tt2", "m4-seconds", 1,
          {"vi":"Bảng ghi thời gian hai vòi chảy đầy hai xô giống nhau. Vòi A nhanh hơn 7 giây. Nếu mở to Vòi B để đầy xô sớm hơn trước 15 giây thì vòi nào nhanh hơn?","en":"The table shows how long two taps take to fill equal buckets. Tap A is 7 seconds faster. If Tap B is opened wider and fills its bucket 15 seconds sooner than before, which tap is faster?"},
          {"vi":"Vòi B nhanh hơn 8 giây","en":"Tap B is 8 seconds faster"},
          [{"vi":"Vòi A nhanh hơn 8 giây","en":"Tap A is 8 seconds faster","loi":{"vi":"Con tính thời gian mới của Vòi B rồi so. Vòi nhanh hơn là vòi hết nhiều giây hay ít giây?","en":"Work out Tap B’s new time and compare. Does the faster tap take more seconds or fewer?"}},
            {"vi":"Vòi A nhanh hơn 22 giây","en":"Tap A is 22 seconds faster","loi":{"vi":"Sớm hơn trước thì số giây của Vòi B tăng hay giảm?","en":"If it fills sooner, does Tap B’s time go up or down?"}},
            {"vi":"Vòi B nhanh hơn 15 giây","en":"Tap B is 15 seconds faster","loi":{"vi":"15 giây là so Vòi B với chính nó lúc trước. Còn so với Vòi A thì sao?","en":"15 seconds compares Tap B with itself before. What about compared with Tap A?"}}],
          {"vi":"Vòi A mất 85 giây. Thời gian mới của Vòi B là 92 − 15 = 77 giây. Vậy Vòi B nhanh hơn 85 − 77 = 8 giây.","en":"Tap A takes 85 s. Tap B's new time is 92 − 15 = 77 s. So Tap B is now 85 − 77 = 8 seconds faster."},
          {"loai":"bang","cot":[{"vi":"Vòi nước","en":"Tap"},{"vi":"Thời gian cũ","en":"Old time"}],"hang":[[{"vi":"Vòi A","en":"Tap A"},{"vi":"1 phút 25 giây","en":"1 min 25 s"}],[{"vi":"Vòi B","en":"Tap B"},{"vi":"92 giây","en":"92 s"}]],"alt":{"vi":"Bảng thời gian chảy đầy xô: Vòi A 1 phút 25 giây, Vòi B 92 giây.","en":"Table of bucket-filling times: Tap A 1 min 25 s, Tap B 92 s."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi9Drills };
})(typeof window === 'undefined' ? globalThis : window);
