/* Bộ luyện Toán 5 cho các bài mới, phần 14: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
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

  KL.toan5BaiMoi14Drills = [
    {
      id: "toan5-bm-lam-tron-2", title: {"vi":"Toán 5 · Làm tròn số thập phân (thêm)","en":"Maths 5 · Rounding decimals (more)"}, goal: GOAL,
      levels: [
        lv("m5-rd-place", "Làm tròn tới một hàng", "Round to a place"),
        lv("m5-rd-use", "Lấy dư hay lấy bớt", "Round up or down in real life")
      ],
      questions: [
        q("m5-rd-place-de3", "m5-round-decimals", 1,
          {"vi":"Bảng ghi chiều dài thật của bốn sợi dây. Những dây nào làm tròn tới hàng phần mười thì được 2,7 m?","en":"The table shows the true lengths of four strings. Which strings are 2.7 m long when rounded to one decimal place?"},
          {"vi":"Dây B và dây C","en":"Strings B and C"},
          [{"vi":"Dây C và dây D","en":"Strings C and D","loi":{"vi":"Hai số này đều bắt đầu bằng 2,7. Con xem tiếp chữ số ngay sau số 7.","en":"Both start with 2.7. Now look at the digit just after the 7."}},
            {"vi":"Dây A và dây B","en":"Strings A and B","loi":{"vi":"Con đặt 2,64 giữa mốc 2,6 và 2,7. Nó gần mốc nào hơn?","en":"Place 2.64 between 2.6 and 2.7. Which is it closer to?"}},
            {"vi":"Dây B, dây C và dây D","en":"Strings B, C and D","loi":{"vi":"Một trong ba dây này làm tròn thành 2,8. Con thử từng dây xem.","en":"One of these three rounds to 2.8. Test each one."}}],
          {"vi":"2,65 làm tròn lên thành 2,7 và 2,74 làm tròn xuống thành 2,7. Còn 2,64 thành 2,6 và 2,75 thành 2,8.","en":"2.65 rounds up to 2.7, and 2.74 rounds down to 2.7. But 2.64 becomes 2.6 and 2.75 becomes 2.8."},
          {"loai":"bang","cot":[{"vi":"Dây","en":"String"},{"vi":"Dài","en":"Length"}],"hang":[[{"vi":"Dây A","en":"String A"},{"vi":"2,64 m","en":"2.64 m"}],[{"vi":"Dây B","en":"String B"},{"vi":"2,65 m","en":"2.65 m"}],[{"vi":"Dây C","en":"String C"},{"vi":"2,74 m","en":"2.74 m"}],[{"vi":"Dây D","en":"String D"},{"vi":"2,75 m","en":"2.75 m"}]],"alt":{"vi":"Bảng: dây A dài 2,64 m; dây B 2,65 m; dây C 2,74 m; dây D 2,75 m.","en":"Table: String A 2.64 m; String B 2.65 m; String C 2.74 m; String D 2.75 m."}}),
        q("m5-rd-place-de4", "m5-round-decimals", 3,
          {"vi":"Khánh làm tròn 0,996 tới hàng phần trăm như trong sơ đồ. Bài làm của Khánh đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Khanh rounds 0.996 to two decimal places, as shown. Is Khanh’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 3","en":"It goes wrong at step 3"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con đặt kết quả cạnh 0,996 xem hai số có gần nhau không.","en":"Put the answer next to 0.996. Are the two numbers close?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Làm tròn tới hàng phần trăm thì nhìn chữ số ở hàng nào?","en":"To round to two decimal places, which digit do we look at?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"0,99 là mấy phần trăm? Thêm 1 phần trăm nữa thì được bao nhiêu?","en":"How many hundredths are in 0.99? What do you get with one more?"}}],
          {"vi":"99 phần trăm thêm 1 phần trăm là 100 phần trăm, tức là 1 đơn vị, nên phải viết 1,00. Còn 0,100 chỉ bằng một phần mười.","en":"99 hundredths and 1 more make 100 hundredths, which is 1 whole, so we write 1.00. But 0.100 is only one tenth."},
          {"loai":"day","o":[{"vi":"Chữ số sau là 6: thêm 1","en":"Next digit is 6: add 1"},{"vi":"99 thành 100 phần trăm","en":"99 becomes 100 hundredths"},{"vi":"Viết là 0,100","en":"Write 0.100"}],"alt":{"vi":"Sơ đồ ba bước làm của Khánh: Chữ số sau là 6: thêm 1; tiếp theo 99 thành 100 phần trăm; tiếp theo Viết là 0,100.","en":"Three-step chain of Khanh’s work: Next digit is 6: add 1; then 99 becomes 100 hundredths; then Write 0.100."}}),
        q("m5-rd-place-tt3", "m5-round-decimals", 0,
          {"vi":"Phiếu đo ghi một sợi dây làm tròn tới ba hàng khác nhau, như trong bảng. Sợi dây có thể dài đúng bao nhiêu?","en":"A record sheet shows the length of one string rounded in three different ways, as in the table. What could the exact length be?"},
          {"vi":"3,846 m","en":"3.846 m"},
          [{"vi":"3,854 m","en":"3.854 m","loi":{"vi":"Số này khớp hai dòng. Con thử làm tròn thẳng tới hàng phần mười xem.","en":"This fits two rows. Try rounding it straight to one decimal place."}},
            {"vi":"3,843 m","en":"3.843 m","loi":{"vi":"Số này khớp hai dòng. Con thử làm tròn tới hàng phần trăm xem.","en":"This fits two rows. Try rounding it to two decimal places."}},
            {"vi":"3,805 m","en":"3.805 m","loi":{"vi":"Số này có chữ số 8 và chữ số 5. Nhưng làm tròn tới hàng phần trăm thì được bao nhiêu?","en":"This has an 8 and a 5. But what is it to two decimal places?"}}],
          {"vi":"3,846 làm tròn được 4; 3,8 và 3,85, khớp cả ba dòng. Mỗi lần đều làm tròn thẳng từ số gốc.","en":"3.846 rounds to 4, to 3.8 and to 3.85, which fits all three rows. Each time we round straight from the exact number."},
          {"loai":"bang","cot":[{"vi":"Làm tròn tới","en":"Rounded to"},{"vi":"Được","en":"Result"}],"hang":[[{"vi":"Số tự nhiên","en":"Whole number"},{"vi":"4 m","en":"4 m"}],[{"vi":"Phần mười","en":"1 decimal"},{"vi":"3,8 m","en":"3.8 m"}],[{"vi":"Phần trăm","en":"2 decimals"},{"vi":"3,85 m","en":"3.85 m"}]],"alt":{"vi":"Bảng: làm tròn tới số tự nhiên được 4 m; tới hàng phần mười được 3,8 m; tới hàng phần trăm được 3,85 m.","en":"Table: to a whole number, 4 m; to 1 decimal place, 3.8 m; to 2 decimal places, 3.85 m."}}),
        q("m5-rd-place-tt4", "m5-round-decimals", 2,
          {"vi":"Số 5,23 làm tròn tới số tự nhiên thì được 5. Nếu chỉ thay chữ số 2 bằng chữ số khác để làm tròn được 6 thì chữ số bé nhất dùng được là mấy?","en":"5.23 rounds to the whole number 5. If you change only the digit 2 so that it rounds to 6, what is the smallest digit you can use?"},
          {"vi":"Chữ số 5","en":"The digit 5"},
          [{"vi":"Chữ số 4","en":"The digit 4","loi":{"vi":"Con thay vào được 5,43. Số này gần 5 hay gần 6 hơn?","en":"That gives 5.43. Is it closer to 5 or to 6?"}},
            {"vi":"Chữ số 6","en":"The digit 6","loi":{"vi":"5,63 làm tròn được 6 thật. Có chữ số nào bé hơn mà vẫn được không?","en":"5.63 does round to 6. Is there a smaller digit that also works?"}},
            {"vi":"Chữ số 9","en":"The digit 9","loi":{"vi":"5,93 rất gần 6. Nhưng đề hỏi chữ số bé nhất hay lớn nhất?","en":"5.93 is very close to 6. But does the question ask for the smallest or the largest digit?"}}],
          {"vi":"5,53 đã qua điểm giữa 5,5 nên làm tròn thành 6. Còn 5,43 chưa tới điểm giữa nên vẫn thành 5.","en":"5.53 is past the halfway point 5.5, so it rounds to 6. 5.43 has not reached it, so it still rounds to 5."}),
        q("m5-rd-use-de3", "m5-round-decimals", 2,
          {"vi":"Bảng ghi cân nặng ba gói hàng. Làm tròn từng gói tới số tự nhiên rồi mới cộng, so với cộng trước rồi mới làm tròn, thì tổng thế nào?","en":"The table shows the masses of three parcels. How does rounding each one to a whole number and then adding compare with adding first and then rounding?"},
          {"vi":"Ít hơn 1 kg","en":"1 kg less"},
          [{"vi":"Bằng nhau","en":"The same","loi":{"vi":"Con làm thử cả hai cách rồi đặt hai kết quả cạnh nhau.","en":"Try both ways and put the two results side by side."}},
            {"vi":"Nhiều hơn 1 kg","en":"1 kg more","loi":{"vi":"Ba gói này khi làm tròn thì số kí-lô-gam tăng lên hay giảm đi?","en":"When these three are rounded, do the numbers go up or down?"}},
            {"vi":"Ít hơn 1,2 kg","en":"1.2 kg less","loi":{"vi":"Cách này so với tổng 5,2 kg. Cách thứ hai còn phải làm gì với tổng ấy?","en":"This compares with the total of 5.2 kg. What must still be done to that total in the second way?"}}],
          {"vi":"Làm tròn trước: 2 + 1 + 1 = 4 kg. Cộng trước: 2,4 + 1,4 + 1,4 = 5,2 kg, làm tròn được 5 kg. Làm tròn sớm quá thì sai lệch dồn lại.","en":"Rounding first: 2 + 1 + 1 = 4 kg. Adding first: 2.4 + 1.4 + 1.4 = 5.2 kg, which rounds to 5 kg. Rounding too early lets small errors build up."},
          {"loai":"bang","cot":[{"vi":"Gói hàng","en":"Parcel"},{"vi":"Cân nặng","en":"Mass"}],"hang":[[{"vi":"Gói gạo","en":"Rice"},{"vi":"2,4 kg","en":"2.4 kg"}],[{"vi":"Gói đường","en":"Sugar"},{"vi":"1,4 kg","en":"1.4 kg"}],[{"vi":"Gói muối","en":"Salt"},{"vi":"1,4 kg","en":"1.4 kg"}]],"alt":{"vi":"Bảng cân nặng 3 gói hàng: Gói gạo 2,4 kg; Gói đường 1,4 kg; Gói muối 1,4 kg.","en":"Table of 3 parcels: Rice 2.4 kg, Sugar 1.4 kg, Salt 1.4 kg."}}),
        q("m5-rd-use-de4", "m5-round-decimals", 0,
          {"vi":"Bảng ghi bốn phép nhân, trong đó một phép đặt sai dấu phẩy. Con làm tròn để ước lượng, không cần tính đúng. Đó là phép nào?","en":"One of the four products in the table has its decimal point in the wrong place. Round the numbers to estimate; you need not work them out. Which one is it?"},
          {"vi":"Phép B","en":"Product B"},
          [{"vi":"Phép A","en":"Product A","loi":{"vi":"4,9 gần bằng 5. Nhân với 3 thì được chừng bao nhiêu?","en":"4.9 is close to 5. About what do you get times 3?"}},
            {"vi":"Phép C","en":"Product C","loi":{"vi":"6,1 gần bằng 6. Nhân với 5 thì được chừng bao nhiêu?","en":"6.1 is close to 6. About what do you get times 5?"}},
            {"vi":"Phép D","en":"Product D","loi":{"vi":"7,9 gần bằng 8. Nhân với 2 thì được chừng bao nhiêu?","en":"7.9 is close to 8. About what do you get times 2?"}}],
          {"vi":"9,8 gần bằng 10 nên 9,8 × 4 phải gần 40. Kết quả 3,92 bé quá, đúng ra là 39,2.","en":"9.8 is close to 10, so 9.8 × 4 must be near 40. 3.92 is far too small; it should be 39.2."},
          {"loai":"bang","cot":[{"vi":"Phép","en":"Product"},{"vi":"Kết quả ghi","en":"Written answer"}],"hang":[["A",{"vi":"4,9 × 3 = 14,7","en":"4.9 × 3 = 14.7"}],["B",{"vi":"9,8 × 4 = 3,92","en":"9.8 × 4 = 3.92"}],["C",{"vi":"6,1 × 5 = 30,5","en":"6.1 × 5 = 30.5"}],["D",{"vi":"7,9 × 2 = 15,8","en":"7.9 × 2 = 15.8"}]],"alt":{"vi":"Bảng: A ghi 4,9 × 3 = 14,7; B ghi 9,8 × 4 = 3,92; C ghi 6,1 × 5 = 30,5; D ghi 7,9 × 2 = 15,8.","en":"Table: A says 4.9 × 3 = 14.7; B says 9.8 × 4 = 3.92; C says 6.1 × 5 = 30.5; D says 7.9 × 2 = 15.8."}}),
        q("m5-rd-use-tt3", "m5-round-decimals", 3,
          {"vi":"Bảng ghi giá ba món cần mua. Trong ví chỉ có các tờ 10 000 đồng. Phải đưa cô bán hàng ít nhất bao nhiêu tiền thì đủ trả?","en":"The table shows the prices of three things to buy. The purse holds only 10 000-dong notes. What is the least money to hand over so that it is enough?"},
          {"vi":"90 000 đồng","en":"90 000 dong"},
          [{"vi":"80 000 đồng","en":"80 000 dong","loi":{"vi":"Đây là số tròn chục nghìn gần tổng nhất. Đưa chừng ấy thì có đủ không?","en":"This is the nearest ten thousand to the total. Would it be enough?"}},
            {"vi":"100 000 đồng","en":"100 000 dong","loi":{"vi":"Đưa chừng này thì đủ. Bớt đi một tờ thì có còn đủ không?","en":"This is enough. Would it still be enough with one note less?"}},
            {"vi":"82 500 đồng","en":"82 500 dong","loi":{"vi":"Đây đúng là tổng tiền. Chỉ có tờ 10 000 đồng thì đưa được đúng số này không?","en":"This is the exact total. Can you hand it over with only 10 000-dong notes?"}}],
          {"vi":"28 500 + 19 200 + 34 800 = 82 500 đồng. 8 tờ chưa đủ nên phải đưa 9 tờ, tức là 90 000 đồng, dù 82 500 gần 80 000 hơn.","en":"28 500 + 19 200 + 34 800 = 82 500 dong. 8 notes are not enough, so 9 are needed, which is 90 000 dong, even though 82 500 is nearer to 80 000."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Item"},{"vi":"Giá","en":"Price"}],"hang":[[{"vi":"Sữa","en":"Milk"},{"vi":"28 500 đồng","en":"28 500 dong"}],[{"vi":"Rau","en":"Greens"},{"vi":"19 200 đồng","en":"19 200 dong"}],[{"vi":"Trứng","en":"Eggs"},{"vi":"34 800 đồng","en":"34 800 dong"}]],"alt":{"vi":"Bảng giá: sữa 28 500 đồng, rau 19 200 đồng, trứng 34 800 đồng.","en":"Price table: milk 28 500 dong, greens 19 200 dong, eggs 34 800 dong."}}),
        q("m5-rd-use-tt4", "m5-round-decimals", 1,
          {"vi":"Nhãn của mỗi thùng hàng ghi 12 kg, đã làm tròn. Theo nhãn, 4 thùng vừa đúng 48 kg, bằng mức xe đẩy chở được. Nếu mỗi thùng thật ra nặng 12,4 kg thì sao?","en":"The label on each box says 12 kg, which is a rounded mass. By the labels, 4 boxes make exactly 48 kg, the most a trolley can carry. What if each box is really 12.4 kg?"},
          {"vi":"Nặng quá mức 1,6 kg","en":"1.6 kg too heavy"},
          [{"vi":"Vẫn vừa đúng 48 kg","en":"Still exactly 48 kg","loi":{"vi":"Xe đẩy chịu sức nặng của nhãn hay của thùng thật?","en":"Does the trolley carry the labels or the real boxes?"}},
            {"vi":"Nặng quá mức 0,4 kg","en":"0.4 kg too heavy","loi":{"vi":"Đây là phần lệch của một thùng. Trên xe có mấy thùng?","en":"This is the difference for one box. How many boxes are on the trolley?"}},
            {"vi":"Còn chở thêm được 1,6 kg","en":"Room for 1.6 kg more","loi":{"vi":"Cân thật nặng hơn hay nhẹ hơn số ghi trên nhãn?","en":"Is the real mass more or less than the label says?"}}],
          {"vi":"4 thùng thật ra nặng 12,4 × 4 = 49,6 kg, hơn 48 kg là 1,6 kg. Làm tròn từng thùng làm mất 0,4 kg, bốn thùng thì thành 1,6 kg.","en":"The 4 boxes really weigh 12.4 × 4 = 49.6 kg, which is 1.6 kg over 48 kg. Rounding hides 0.4 kg in each box, and that makes 1.6 kg for four."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi14Drills };
})(typeof window === 'undefined' ? globalThis : window);
