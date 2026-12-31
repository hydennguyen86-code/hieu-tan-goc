/* Bộ luyện Toán 4 cho các bài mới, phần 17: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-15.test.js.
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

  KL.toan4BaiMoi17Drills = [
    {
      id: "toan4-bm-day-so-lieu-2", title: {"vi":"Toán 4 · Dãy số liệu (thêm)","en":"Maths 4 · Data lists (more)"}, goal: GOAL,
      levels: [
        lv("m4-ds-read", "Đọc và đếm số liệu", "Read and count data"),
        lv("m4-ds-order", "Thứ tự và sắp xếp", "Order and sorting")
      ],
      questions: [
        q("m4-ds-read-de3", "m4-data-series", 1,
          {"vi":"Bảng này gọn hơn dãy số liệu ban đầu: mỗi dòng cho biết có mấy bạn cùng góp chừng ấy quyển vở. Dãy ban đầu có mấy số liệu, tổng là bao nhiêu quyển?","en":"This table is a short form of a list. Each row says how many pupils gave that many notebooks. How many numbers were in the list, and what is the total?"},
          {"vi":"9 số liệu, tổng 28 quyển","en":"9 numbers, 28 in total"},
          [{"vi":"3 số liệu, tổng 10 quyển","en":"3 numbers, 10 in total","loi":{"vi":"Con thử viết lại dãy: mỗi bạn một số. Số 2 phải viết mấy lần?","en":"Write the list out, one number for each pupil. How many times must you write 2?"}},
            {"vi":"9 số liệu, tổng 10 quyển","en":"9 numbers, 10 in total","loi":{"vi":"Có 4 bạn cùng góp 3 quyển. Nhóm ấy góp được mấy quyển?","en":"Four pupils gave 3 each. How many did that group give?"}},
            {"vi":"10 số liệu, tổng 28 quyển","en":"10 numbers, 28 in total","loi":{"vi":"Cột nào đếm số bạn, cột nào ghi số vở? Con cộng lại xem.","en":"Which column counts pupils, and which shows notebooks? Add again."}}],
          {"vi":"Mỗi bạn là một số liệu: 3 + 4 + 2 = 9. Tổng số vở là 2 × 3 + 3 × 4 + 5 × 2 = 28 quyển.","en":"Each pupil is one number: 3 + 4 + 2 = 9. The total is 2 × 3 + 3 × 4 + 5 × 2 = 28 notebooks."},
          {"loai":"bang","cot":[{"vi":"Số vở","en":"Notebooks"},{"vi":"Số bạn","en":"Pupils"}],"hang":[["2","3"],["3","4"],["5","2"]],"alt":{"vi":"Bảng: 2 quyển có 3 bạn; 3 quyển có 4 bạn; 5 quyển có 2 bạn.","en":"Table: 2 notebooks, 3 pupils; 3 notebooks, 4 pupils; 5 notebooks, 2 pupils."}}),
        q("m4-ds-read-de4", "m4-data-series", 3,
          {"vi":"Nam ghi số chai nhựa nhặt được trong 5 ngày: 4; 0; 6; 3; 5. Khi chép lại, Hoa bỏ mất số 0. Điều gì của dãy vẫn như cũ?","en":"Nam lists the plastic bottles picked up on 5 days: 4, 0, 6, 3, 5. Copying it, Hoa leaves out the 0. What stays the same?"},
          {"vi":"Tổng số chai","en":"The total of the bottles"},
          [{"vi":"Số ngày đã ghi","en":"The number of days","loi":{"vi":"Con đếm lại dãy của Hoa xem có mấy số.","en":"Count how many numbers are in Hoa’s list."}},
            {"vi":"Số bé nhất của dãy","en":"The smallest number","loi":{"vi":"Bỏ số 0 đi thì số nào bé nhất?","en":"With the 0 gone, which number is the smallest?"}},
            {"vi":"Số đứng thứ ba","en":"The third number","loi":{"vi":"Con viết hai dãy ra rồi đếm tới số thứ ba ở mỗi dãy.","en":"Write both lists and count to the third number in each."}}],
          {"vi":"4 + 0 + 6 + 3 + 5 = 18 và 4 + 6 + 3 + 5 = 18. Nhưng dãy chỉ còn 4 ngày, số bé nhất thành 3, các số sau bị dồn lên. Số 0 vẫn là một số liệu.","en":"4 + 0 + 6 + 3 + 5 = 18 and 4 + 6 + 3 + 5 = 18. But only 4 days are left, the smallest is now 3, and the later numbers move up. A 0 is still a piece of data."}),
        q("m4-ds-read-tt3", "m4-data-series", 0,
          {"vi":"Cô ghi cỡ giày của 8 bạn trong đội múa: 33; 34; 33; 35; 34; 33; 36; 34. Cô ra tiệm mua cho mỗi bạn một đôi. Cô cần mua mấy đôi, gồm mấy cỡ?","en":"A teacher lists the shoe sizes of 8 dancers: 33, 34, 33, 35, 34, 33, 36, 34. Each child needs one pair. How many pairs are needed, in how many sizes?"},
          {"vi":"8 đôi, gồm 4 cỡ","en":"8 pairs in 4 sizes"},
          [{"vi":"8 đôi, gồm 8 cỡ","en":"8 pairs in 8 sizes","loi":{"vi":"Cỡ 33 xuất hiện mấy lần? Đó là mấy cỡ khác nhau?","en":"How often does 33 come up? How many different sizes is that?"}},
            {"vi":"4 đôi, gồm 4 cỡ","en":"4 pairs in 4 sizes","loi":{"vi":"Ba bạn cùng đi cỡ 33. Một đôi có đủ cho cả ba không?","en":"Three children wear size 33. Is one pair enough for them?"}},
            {"vi":"8 đôi, gồm 3 cỡ","en":"8 pairs in 3 sizes","loi":{"vi":"Con xem kĩ cả những cỡ chỉ có một bạn đi.","en":"Look for the sizes that only one child wears."}}],
          {"vi":"Dãy có 8 số liệu nên mua 8 đôi. Các giá trị khác nhau là 33, 34, 35, 36, tức là 4 cỡ. Số lặp lại vẫn phải đếm khi tính số đôi.","en":"The list has 8 numbers, so 8 pairs. The different values are 33, 34, 35 and 36, which is 4 sizes. Repeats still count when you count pairs."}),
        q("m4-ds-read-tt4", "m4-data-series", 2,
          {"vi":"Số hạt nảy mầm ở 5 khay là 6; 8; 6; 9; 8. Mai tìm hiểu dãy số ấy như trong sơ đồ. Bài làm của Mai đúng chưa? Nếu chưa thì sai từ bước nào?","en":"The numbers of seeds that sprouted in 5 trays are 6, 8, 6, 9, 8. Mai studies the list, as shown. Is Mai’s work right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Có 5 khay. Hai khay cùng ghi số 6 thì đếm là mấy số liệu?","en":"There are 5 trays. If two of them both say 6, how many numbers is that?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Con khoanh những số giống nhau rồi đếm xem còn mấy số khác nhau.","en":"Circle the numbers that match, then count the different ones."}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Con cộng đủ cả 5 khay, kể cả những số lặp lại.","en":"Add all 5 trays, repeats too."}}],
          {"vi":"Dãy có 5 số liệu, 3 giá trị khác nhau là 6, 8, 9. Tổng là 6 + 8 + 6 + 9 + 8 = 37 hạt.","en":"The list has 5 numbers and 3 different values: 6, 8 and 9. The total is 6 + 8 + 6 + 9 + 8 = 37 seeds."},
          {"loai":"day","o":[{"vi":"Có 5 số liệu","en":"There are 5 numbers"},{"vi":"Có 3 giá trị khác nhau","en":"There are 3 different values"},{"vi":"Tổng là 37 hạt","en":"The total is 37 seeds"}],"alt":{"vi":"Sơ đồ ba bước làm của Mai: Có 5 số liệu; tiếp theo Có 3 giá trị khác nhau; tiếp theo Tổng là 37 hạt.","en":"Three-step chain of Mai’s work: There are 5 numbers; then There are 3 different values; then The total is 37 seeds."}}),
        q("m4-ds-order-de3", "m4-data-series", 2,
          {"vi":"Bảng ghi chiều cao một cây đậu đang lớn, đo vào mỗi buổi sáng. Số của Ngày 4 bị ghi nhầm. Số đúng có thể là số nào?","en":"The table gives the height of a growing bean plant, measured each morning. The number for Day 4 is a mistake. Which could be the right one?"},
          {"vi":"13 cm","en":"13 cm"},
          [{"vi":"9 cm","en":"9 cm","loi":{"vi":"Con so số này với chiều cao của ngày ngay trước đó.","en":"Compare this with the height on the day just before."}},
            {"vi":"18 cm","en":"18 cm","loi":{"vi":"Con so số này với chiều cao của ngày ngay sau đó.","en":"Compare this with the height on the day just after."}},
            {"vi":"5 cm","en":"5 cm","loi":{"vi":"Cây đang lớn thì sáng nay có thấp hơn hẳn sáng qua không?","en":"Would a growing plant be much shorter than it was yesterday?"}}],
          {"vi":"Cây đang lớn nên Ngày 4 phải nằm giữa 11 cm và 16 cm. Chỉ có 13 cm hợp. Nhờ các số xếp theo ngày mà ta nhận ra số lạ.","en":"The plant is growing, so Day 4 must be between 11 cm and 16 cm. Only 13 cm fits. The day order is what helps us spot the odd number."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Cao (cm)","en":"Height (cm)"}],"hang":[["1","4"],["2","7"],["3","11"],["4","2"],["5","16"]],"alt":{"vi":"Bảng chiều cao cây đậu: ngày 1 là 4 cm, ngày 2 là 7 cm, ngày 3 là 11 cm, ngày 4 là 2 cm, ngày 5 là 16 cm.","en":"Table of bean height: day 1 is 4 cm, day 2 is 7 cm, day 3 is 11 cm, day 4 is 2 cm, day 5 is 16 cm."}}),
        q("m4-ds-order-de4", "m4-data-series", 0,
          {"vi":"Dãy đã sắp từ bé đến lớn: 12; 15; 19; 24; 30. Số đứng chính giữa là 19. Thêm hai số nữa, cả hai đều lớn hơn 30, thì số đứng chính giữa là số nào?","en":"This list goes from small to large: 12, 15, 19, 24, 30. The middle number is 19. If two more numbers are added, both greater than 30, what is the middle number?"},
          {"vi":"24","en":"24"},
          [{"vi":"19","en":"19","loi":{"vi":"Dãy mới có mấy số? Con đếm xem mỗi bên của 19 còn mấy số.","en":"How many numbers are there now? Count how many are on each side of 19."}},
            {"vi":"30","en":"30","loi":{"vi":"Con đếm số các số đứng trước và đứng sau 30.","en":"Count the numbers before 30 and after it."}},
            {"vi":"15","en":"15","loi":{"vi":"Hai số mới đứng ở đầu nào của dãy? Chỗ giữa dời về phía nào?","en":"At which end do the new numbers go? Which way does the middle move?"}}],
          {"vi":"Dãy mới có 7 số, số đứng thứ tư ở chính giữa: trước 24 có ba số, sau 24 cũng có ba số.","en":"The new list has 7 numbers and the fourth is in the middle: three numbers come before 24 and three come after."}),
        q("m4-ds-order-tt3", "m4-data-series", 3,
          {"vi":"Biểu đồ ghi nhiệt độ sân trường theo từng giờ đo. Nếu chỉ còn năm số ấy, đã sắp từ bé đến lớn và không ghi giờ, thì câu hỏi nào không trả lời được nữa?","en":"The chart shows the temperature in the school yard at each time. If we only had the five numbers, sorted from small to large with no times, which question could we no longer answer?"},
          {"vi":"Lúc mấy giờ nóng nhất?","en":"At what time was it hottest?"},
          [{"vi":"Nóng nhất là bao nhiêu độ?","en":"What was the highest temperature?","loi":{"vi":"Trong dãy đã sắp, số lớn nhất nằm ở đâu?","en":"Where is the largest number in a sorted list?"}},
            {"vi":"Có mấy lần đo trên 30 °C?","en":"How many readings were over 30 °C?","loi":{"vi":"Muốn đếm số lần thì có cần biết giờ không?","en":"Do you need the times to count readings?"}},
            {"vi":"Nóng nhất hơn mát nhất mấy độ?","en":"How far apart are the hottest and coolest?","loi":{"vi":"Lấy số lớn nhất trừ số bé nhất. Dãy đã sắp còn đủ hai số ấy không?","en":"Take the smallest from the largest. Does the sorted list still have both?"}}],
          {"vi":"Sắp lại thì các số vẫn đủ nhưng không còn biết số nào đo lúc nào. Muốn biết giờ thì phải giữ dãy theo thứ tự đo.","en":"Sorting keeps all the numbers but loses when each was measured. To know the time, keep the list in the order it was measured."},
          {"loai":"cot","donVi":{"vi":"°C","en":"°C"},"vach":4,"cot":[{"so":20,"nhan":{"vi":"6 giờ","en":"6:00"}},{"so":24,"nhan":{"vi":"8 giờ","en":"8:00"}},{"so":28,"nhan":{"vi":"10 giờ","en":"10:00"}},{"so":36,"nhan":{"vi":"12 giờ","en":"12:00"}},{"so":32,"nhan":{"vi":"14 giờ","en":"14:00"}}],"alt":{"vi":"Biểu đồ cột nhiệt độ: 6 giờ 20 °C, 8 giờ 24 °C, 10 giờ 28 °C, 12 giờ 36 °C, 14 giờ 32 °C.","en":"Bar chart of temperature: 6:00 20 °C, 8:00 24 °C, 10:00 28 °C, 12:00 36 °C, 14:00 32 °C."}}),
        q("m4-ds-order-tt4", "m4-data-series", 1,
          {"vi":"Số thiệp lớp làm trong bốn ngày, đã sắp từ bé đến lớn: 8; 11; 14; 20. Thứ Hai làm ít nhất, Thứ Ba làm nhiều nhất, Thứ Tư làm nhiều hơn Thứ Năm. Dãy theo thứ tự từ Thứ Hai đến Thứ Năm là dãy nào?","en":"The cards a class made on four days, sorted from small to large, are 8, 11, 14, 20. Monday had the fewest, Tuesday the most, and Wednesday had more than Thursday. Which list goes from Monday to Thursday?"},
          {"vi":"8; 20; 14; 11","en":"8; 20; 14; 11"},
          [{"vi":"8; 20; 11; 14","en":"8; 20; 11; 14","loi":{"vi":"Con so lại hai ngày cuối: ngày nào làm nhiều hơn?","en":"Compare the last two days. Which had more?"}},
            {"vi":"8; 11; 14; 20","en":"8; 11; 14; 20","loi":{"vi":"Dãy đã sắp có phải là dãy theo ngày không?","en":"Is the sorted list the same as the list by day?"}},
            {"vi":"20; 8; 14; 11","en":"20; 8; 14; 11","loi":{"vi":"Ngày làm ít nhất là ngày nào? Con đặt lại hai số đầu.","en":"Which day had the fewest? Look at the first two numbers again."}}],
          {"vi":"Thứ Hai 8, Thứ Ba 20. Còn 11 và 14: Thứ Tư nhiều hơn nên là 14, Thứ Năm là 11.","en":"Monday is 8 and Tuesday is 20. That leaves 11 and 14. Wednesday had more, so it is 14, and Thursday is 11."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi17Drills };
})(typeof window === 'undefined' ? globalThis : window);
