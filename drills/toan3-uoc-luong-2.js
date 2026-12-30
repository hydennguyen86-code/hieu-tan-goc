/* Bộ luyện Toán 3 ước lượng, thử lại và chọn cách làm, phần 2: 24 kĩ năng, mỗi kĩ năng 2 câu (tt7: kết quả này có hợp lí không; tt8: chọn cách làm đúng, chưa cần ra kết quả).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan3-uoc-luong.test.js.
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
    'dong-ho': function (h) {
      var n = h.mat.length, R = 80, s = '', most = 1;
      h.mat.forEach(function (m, i) {
        var cx = n === 1 ? 200 : 103 + i * 194, cy = 96, k, at = function (r, t) { t *= Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }, p, e;
        s += dot(cx, cy, R, '#ffffff', ' data-face="' + i + '"');
        for (k = 0; k < 60; k += 1) { p = at(R - 2, k); e = at(R - (k % 5 ? 6 : 11), k); s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1 : 3); }
        for (k = 1; k <= 12; k++) { p = at(R - 24, k * 5); s += tx(p[0], p[1] + 7, String(k)); }
        p = at(28, (m.gio % 12) * 5 + m.phut / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"');
        p = at(44, m.phut); s += ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
        s += label(cx, 204, m.nhan, n === 1 ? 34 : 17); most = Math.max(most, rows(m.nhan, n === 1 ? 34 : 17));
      });
      return [198 + most * 23, s];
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
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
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

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con chưa cần tính hết. Hãy nghĩ xem kết quả có hợp lí không, hoặc cách làm nào đúng.', en: 'You need not work everything out. Decide if a result is reasonable, or which method is right.' };

  KL.toan3UocLuong2Drills = [
    {
      id: "toan3-ul-so-lon", title: {"vi":"Toán 3 · Ước lượng, thử lại: số đến 100 000","en":"Maths 3 · Estimate and check: numbers to 100 000"}, goal: GOAL,
      levels: [
        lv("n4-read", "Đọc, viết số có bốn chữ số", "Reading and writing four-digit numbers"),
        lv("n4-compare", "So sánh số có bốn chữ số", "Comparing four-digit numbers"),
        lv("n4-round", "Làm tròn đến hàng chục, hàng trăm", "Rounding to tens and hundreds"),
        lv("n5-read", "Đọc, viết số có năm chữ số", "Reading and writing five-digit numbers"),
        lv("n5-compare", "So sánh số có năm chữ số", "Comparing five-digit numbers"),
        lv("n5-round", "Làm tròn đến hàng nghìn, chục nghìn", "Rounding to thousands and ten thousands")
      ],
      questions: [
        q("n4-read-tt7", "m3-numbers-10000", 1,
          {"vi":"Số ghế của một nhà hát gồm 6 nghìn, 4 trăm và 9 đơn vị. Một bạn viết là 649 ghế. Dựa vào số chữ số, kết quả 649 có hợp lí không?","en":"A theatre's seat count has 6 thousands, 4 hundreds, and 9 ones. A student writes 649 seats. Based on the number of digits, is 649 reasonable?"},
          {"vi":"Không hợp lí, vì số có hàng nghìn phải đủ bốn chữ số","en":"No, because a number with thousands needs four digits"},
          [{"vi":"Hợp lí, vì hàng chục không có nên bỏ qua","en":"Yes, because there are no tens so we skip it","loi":{"vi":"Bỏ qua một hàng sẽ làm các hàng đứng trước bị tụt xuống hàng nhỏ hơn. Con thử viết khung bốn hàng rồi điền từng chữ số.","en":"Skipping a place shifts earlier digits down to smaller places. Draw a four-place chart and fill each digit."}},
            {"vi":"Hợp lí, vì đã viết đủ cả ba chữ số 6, 4 và 9","en":"Yes, because all three digits 6, 4, and 9 appear","loi":{"vi":"Viết đủ chữ số khác 0 chưa đủ nếu chúng đứng sai hàng. Con đọc to số 649 xem nó có đến hàng nghìn không.","en":"Showing the nonzero digits is not enough if their places shift. Read 649 aloud to see if it reaches thousands."}},
            {"vi":"Không hợp lí, vì phải viết là 6 490 mới đúng","en":"No, because it should be written 6 490","loi":{"vi":"Số này có bốn chữ số, nhưng 9 đang đứng ở hàng nào? Con so lại với đề.","en":"This has four digits, but which place is the 9 in? Compare it with the question."}}],
          {"vi":"Số có hàng nghìn phải có đủ bốn chữ số. Hàng chục bằng 0 vẫn phải viết số 0 để giữ chỗ, đúng là 6 409, nên 649 không hợp lí.","en":"A number with thousands must have four digits. A zero is needed in the tens place to hold the spot, giving 6 409, so 649 is unreasonable."}),
        q("n4-read-tt8", "m3-numbers-10000", 3,
          {"vi":"Muốn tách số 8 503 thành tổng giá trị của các hàng để dễ kiểm tra từng chữ số, cách viết nào sau đây đúng?","en":"To break 8 503 into the sum of its place values so you can check each digit, which way is right?"},
          {"vi":"8 000 + 500 + 3","en":"8 000 + 500 + 3"},
          [{"vi":"8 000 + 50 + 3","en":"8 000 + 50 + 3","loi":{"vi":"Cách tách này hạ nhầm một hàng xuống mười lần. Con thử cộng nhẩm lại tổng đó xem có ra 8 503 không.","en":"This lowers one place value ten times too much. Add the parts back together to test if you get 8 503."}},
            {"vi":"800 + 50 + 3","en":"800 + 50 + 3","loi":{"vi":"Tổng này mới ở mức hàng trăm, chưa tới hàng nghìn. Con đếm đủ bốn hàng của số ban đầu.","en":"This sum only reaches the hundreds, not thousands. Count all four places of the starting number."}},
            {"vi":"8 000 + 500 + 30","en":"8 000 + 500 + 30","loi":{"vi":"Cách tách này đẩy nhầm chữ số cuối lên hàng chục. Con cộng lại xem chữ số hàng đơn vị có khớp không.","en":"This shifts the last digit into the tens place. Add the parts to see if the ones digit matches."}}],
          {"vi":"Số 8 503 gồm 8 nghìn (8 000), 5 trăm (500), 0 chục và 3 đơn vị (3), nên viết thành 8 000 + 500 + 3.","en":"8 503 has 8 thousands (8 000), 5 hundreds (500), 0 tens, and 3 ones (3), so it equals 8 000 + 500 + 3."}),
        q("n4-compare-tt7", "m3-numbers-10000", 0,
          {"vi":"Nhìn bảng số bước chân trong ngày của bốn bạn. Bạn Linh nói: \"Mình đi nhiều bước nhất trong bốn bạn.\" Linh nói đúng hay sai?","en":"Look at the table of daily steps by four students. Linh says: \"I walked the most steps of all four.\" Is Linh right or wrong?"},
          {"vi":"Đúng, vì 4 750 lớn hơn cả ba số kia","en":"Right, because 4 750 beats the other three"},
          [{"vi":"Sai, vì số của Quân có chữ số 9 ở hàng trăm","en":"Wrong, because Quan has a 9 in the hundreds","loi":{"vi":"So hàng trăm khi chưa so hàng nghìn dễ chọn nhầm số bé hơn. Con nhớ so từ hàng lớn nhất trước.","en":"Comparing hundreds before thousands can pick a smaller number. Always compare from the largest place first."}},
            {"vi":"Sai, vì số của Hà có chữ số 9 ở hàng chục","en":"Wrong, because Ha has a 9 in the tens","loi":{"vi":"Hàng chục chỉ dùng khi hàng nghìn và hàng trăm đã bằng nhau. Con so sánh lại từng hàng từ trái sang phải.","en":"The tens digit only decides when thousands and hundreds tie. Compare place by place from left to right."}},
            {"vi":"Đúng, vì số của Linh tận cùng bằng 0","en":"Right, because Linh's number ends in 0","loi":{"vi":"Chữ số hàng đơn vị không quyết định số lớn nhất trong bảng này. Con so các hàng bên trái để có lí do đúng.","en":"The ones digit does not decide the greatest number here. Compare the places on the left for the right reason."}}],
          {"vi":"So hàng nghìn: 3 980 bé nhất. Ba số còn lại đều có 4 nghìn; so hàng trăm thì 4 720 và 4 750 lớn hơn 4 695; so hàng chục thì 4 750 lớn nhất. Linh nói đúng.","en":"In thousands, 3 980 is least. Among the 4-thousands, 4 720 and 4 750 beat 4 695 in hundreds; in tens, 4 750 is greatest. Linh is right."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Số bước","en":"Steps"}],"hang":[["Minh","4 720"],["Hà","4 695"],["Quân","3 980"],["Linh","4 750"]],"alt":{"vi":"Bảng số bước chân của bốn bạn: Minh 4 720, Hà 4 695, Quân 3 980, Linh 4 750.","en":"Table of steps by four students: Minh 4 720, Ha 4 695, Quan 3 980, Linh 4 750."}}),
        q("n4-compare-tt8", "m3-numbers-10000", 2,
          {"vi":"Khi so sánh hai số 5 294 và 5 310, cách làm nào giúp con tìm ra số lớn hơn đúng và nhanh nhất?","en":"When comparing 5 294 and 5 310, which method finds the greater number accurately and fastest?"},
          {"vi":"So hàng nghìn trước, bằng nhau thì so hàng trăm","en":"Compare thousands first, then hundreds if tied"},
          [{"vi":"So từ hàng đơn vị đi ngược sang hàng nghìn","en":"Compare from ones back to thousands","loi":{"vi":"Chữ số ở hàng nhỏ hơn có thể lớn nhưng cả số vẫn bé hơn. Con nên bắt đầu từ hàng có giá trị lớn nhất.","en":"A smaller place can have a bigger digit while the whole number is smaller. Start from the greatest place value."}},
            {"vi":"Cộng tất cả các chữ số của mỗi số lại","en":"Add all digits of each number together","loi":{"vi":"Tổng các chữ số không cho biết số nào lớn hơn, như 5+2+9+4 lớn hơn 5+3+1+0. Con so từng hàng.","en":"Digit sums do not tell which number is greater, as 5 + 2 + 9 + 4 beats 5 + 3 + 1 + 0. Compare place by place."}},
            {"vi":"Chọn số có chữ số lớn nhất xuất hiện trong số","en":"Pick the number containing the largest single digit","loi":{"vi":"Một chữ số lớn đứng ở hàng chục không thắng được chữ số ở hàng trăm. Con để ý vị trí của từng chữ số.","en":"A big digit in the tens cannot beat a greater digit in the hundreds. Pay attention to each digit's place."}}],
          {"vi":"Hai số đều có bốn chữ số nên so từ trái sang phải: hàng nghìn cùng là 5, sang hàng trăm thấy 3 lớn hơn 2 nên 5 310 lớn hơn 5 294.","en":"Both numbers have four digits, so compare left to right: thousands tie at 5, then 3 hundreds beats 2 hundreds, so 5 310 is greater."}),
        q("n4-round-tt7", "m3-numbers-10000", 2,
          {"vi":"Bảng ghi số lượt xem bốn video. Bạn Tú nói số lượt xem một video, làm tròn đến hàng trăm, là 7 500. Video nào không thể là video đó?","en":"The table shows the views of four videos. Tu says that one video has 7 500 views, rounded to the nearest hundred. Which video cannot be the one?"},
          {"vi":"Thả diều","en":"Kite flying"},
          [{"vi":"Làm bánh","en":"Baking","loi":{"vi":"Hãy xem chữ số hàng chục của số này: từ 5 trở lên thì làm tròn thế nào?","en":"Look at the tens digit of this number. What do you do when it is 5 or more?"}},
            {"vi":"Vẽ tranh","en":"Drawing","loi":{"vi":"Hãy tìm hai số tròn trăm ở hai bên số này, rồi xem nó gần số nào hơn.","en":"Find the hundreds on each side of this number. Which one is it closer to?"}},
            {"vi":"Gấp giấy","en":"Origami","loi":{"vi":"Hãy xem chữ số hàng chục của số này: bé hơn 5 thì làm tròn thế nào?","en":"Look at the tens digit of this number. What do you do when it is less than 5?"}}],
          {"vi":"7 460, 7 490 và 7 540 làm tròn đến hàng trăm đều được 7 500. Riêng 7 560 có chữ số hàng chục là 6 nên làm tròn thành 7 600.","en":"7 460, 7 490 and 7 540 all round to 7 500. But 7 560 has 6 in the tens place, so it rounds to 7 600."},
          {"loai":"bang","cot":[{"vi":"Video","en":"Video"},{"vi":"Lượt xem","en":"Views"}],"hang":[[{"vi":"Làm bánh","en":"Baking"},"7 460"],[{"vi":"Vẽ tranh","en":"Drawing"},"7 490"],[{"vi":"Gấp giấy","en":"Origami"},"7 540"],[{"vi":"Thả diều","en":"Kite flying"},"7 560"]],"alt":{"vi":"Bảng số lượt xem bốn video: Làm bánh 7 460, Vẽ tranh 7 490, Gấp giấy 7 540, Thả diều 7 560.","en":"Table of views for four videos: Baking 7 460, Drawing 7 490, Origami 7 540, Kite flying 7 560."}}),
        q("n4-round-tt8", "m3-numbers-10000", 0,
          {"vi":"Để làm tròn số 6 374 đến hàng trăm, con cần nhìn vào chữ số ở hàng nào để quyết định làm tròn lên hay xuống?","en":"To round 6 374 to the nearest hundred, which digit should you look at to decide whether to round up or down?"},
          {"vi":"Chữ số 7 ở hàng chục","en":"The digit 7 in the tens place"},
          [{"vi":"Chữ số 4 ở hàng đơn vị","en":"The digit 4 in the ones place","loi":{"vi":"Chữ số hàng đơn vị dùng khi làm tròn đến hàng chục. Làm tròn đến hàng nào thì con nhìn hàng đứng liền sau nó.","en":"The ones digit is used when rounding to tens. Look at the place right after the rounding place."}},
            {"vi":"Chữ số 3 ở hàng trăm","en":"The digit 3 in the hundreds place","loi":{"vi":"Đây là hàng cần làm tròn, không phải hàng dùng để so với 5. Con nhìn sang chữ số ngay bên phải hàng đó.","en":"That is the place being rounded, not the digit compared to 5. Look at the digit right next to it."}},
            {"vi":"Chữ số 6 ở hàng nghìn","en":"The digit 6 in the thousands place","loi":{"vi":"Hàng nghìn đứng trước hàng trăm nên không quyết định làm tròn lên hay xuống. Con xem chữ số ngay sau hàng cần làm tròn.","en":"The thousands place comes before hundreds and does not decide rounding. Check the digit right after the target place."}}],
          {"vi":"Khi làm tròn đến hàng trăm, ta xét chữ số hàng chục ngay bên phải nó. Ở số 6 374, chữ số hàng chục là 7 nên làm tròn lên thành 6 400.","en":"To round to hundreds, check the tens digit right next to it. In 6 374, the tens digit is 7, so it rounds up to 6 400."}),
        q("n5-read-tt7", "m3-numbers-100000", 3,
          {"vi":"Số vé vào cổng của một hội chợ là 34 805 vé. Bạn Dũng nói: \"Chữ số 4 trong số này có giá trị là 4 000.\" Dũng nói đúng hay sai?","en":"A fair sold 34 805 entry tickets. Dung says: \"The digit 4 in this number has a value of 4 000.\" Is Dung right or wrong?"},
          {"vi":"Đúng, vì sau chữ số 4 còn ba chữ số nữa","en":"Right, because three more digits follow the 4"},
          [{"vi":"Sai, vì sau chữ số 4 chỉ có hai chữ số khác 0","en":"Wrong, because only two digits after the 4 are not 0","loi":{"vi":"Chữ số 0 vẫn chiếm một hàng. Con đếm lại mọi chữ số đứng sau chữ số 4.","en":"Zero still fills a place. Count every digit after the 4 again."}},
            {"vi":"Sai, vì chữ số 4 có giá trị là 40 000","en":"Wrong, because the 4 is worth 40 000","loi":{"vi":"Con viết 34 805 vào bảng năm hàng, rồi xem chữ số nào nằm ở hàng chục nghìn.","en":"Write 34 805 in a five-place chart. Which digit is in the ten-thousands place?"}},
            {"vi":"Đúng, vì chữ số thứ hai luôn ở hàng nghìn","en":"Right, because the second digit is always thousands","loi":{"vi":"Thử với số 4 805: chữ số thứ hai từ trái sang nằm ở hàng nào?","en":"Try 4 805. Which place is the second digit from the left in?"}}],
          {"vi":"Từ phải sang trái: 5 đơn vị, 0 chục, 8 trăm, 4 nghìn, 3 chục nghìn. Chữ số 4 ở hàng nghìn nên có giá trị 4 000; Dũng nói đúng.","en":"From right to left: 5 ones, 0 tens, 8 hundreds, 4 thousands, 3 ten-thousands. The 4 is in the thousands place, so it is worth 4 000. Dung is right."}),
        q("n5-read-tt8", "m3-numbers-100000", 1,
          {"vi":"Khi viết số \"năm mươi tư nghìn không trăm lẻ tám\" bằng chữ số, cách làm nào giúp con chắc chắn không viết thiếu chữ số 0?","en":"When writing \"fifty-four thousand and eight\" in digits, which method keeps you from missing any zeros?"},
          {"vi":"Kẻ đủ năm hàng rồi điền 0 vào hàng trăm, hàng chục","en":"Make five places and put 0 in hundreds and tens"},
          [{"vi":"Chỉ viết nối liền các chữ số nghe thấy là 5, 4, 8","en":"Write only the spoken digits 5, 4, and 8 together","loi":{"vi":"Viết liền như vậy chỉ ra số có ba chữ số. Con thử đọc lại số vừa viết xem có đúng hàng chục nghìn không.","en":"Writing them together makes only a three-digit number. Read your written number aloud to see if it reaches ten-thousands."}},
            {"vi":"Viết 548 rồi thêm hai chữ số 0 vào cuối cùng","en":"Write 548 and attach two zeros at the end","loi":{"vi":"Thêm 0 vào cuối sẽ đẩy chữ số 8 lên hàng trăm. Con kiểm tra lại xem chữ số 8 thuộc hàng nào.","en":"Putting zeros at the end pushes 8 into the hundreds place. Check which place the digit 8 belongs in."}},
            {"vi":"Đếm sao cho tổng các chữ số viết ra bằng 17","en":"Make sure the sum of all written digits equals 17","loi":{"vi":"Tổng các chữ số vẫn bằng 17 dù con thiếu hay đặt sai chỗ chữ số 0. Con nên kiểm theo từng hàng của số.","en":"The digit sum stays 17 even if zeros are missing or misplaced. Check by each place value instead."}}],
          {"vi":"Số có hàng chục nghìn gồm năm hàng. Kẻ đủ năm hàng rồi điền 5, 4 ở hai hàng đầu, 0 ở hàng trăm và chục, 8 ở hàng đơn vị được 54 008.","en":"A ten-thousands number has five places. Fill 5 and 4 in the first two places, 0 in hundreds and tens, and 8 in ones to get 54 008."}),
        q("n5-compare-tt7", "m3-numbers-100000", 1,
          {"vi":"Nhìn bảng số cây giống của bốn vườn ươm. Cần chọn một vườn có nhiều hơn 61 200 cây và ít hơn 62 000 cây. Vườn nào hợp lí?","en":"Look at the sapling table for four nurseries. Pick one nursery with more than 61 200 saplings and fewer than 62 000. Which nursery fits?"},
          {"vi":"Vườn A","en":"Nursery A"},
          [{"vi":"Vườn B","en":"Nursery B","loi":{"vi":"Số này có hàng chục nghìn là 5 nên chưa tới mức thấp nhất yêu cầu. Con so hàng chục nghìn trước.","en":"This number has 5 ten-thousands, so it is below the minimum needed. Compare the ten-thousands place first."}},
            {"vi":"Vườn C","en":"Nursery C","loi":{"vi":"Số này có cùng hàng chục nghìn và nghìn nhưng hàng trăm lại bé hơn 2. Con so kĩ từng hàng từ trái sang phải.","en":"This matches in ten-thousands and thousands, but its hundreds digit is under 2. Compare each place from the left."}},
            {"vi":"Vườn D","en":"Nursery D","loi":{"vi":"Số này vượt quá mức cao nhất mà đề cho phép. Con đối chiếu cả hai điều kiện trong đề.","en":"This number goes over the upper limit allowed. Check both conditions in the prompt."}}],
          {"vi":"59 950 và 61 090 đều bé hơn 61 200; 62 100 lại lớn hơn 62 000. Chỉ có 61 400 nằm giữa 61 200 và 62 000 nên chọn Vườn A.","en":"59 950 and 61 090 are under 61 200; 62 100 is over 62 000. Only 61 400 lies between 61 200 and 62 000, so Nursery A fits."},
          {"loai":"bang","cot":[{"vi":"Vườn ươm","en":"Nursery"},{"vi":"Số cây","en":"Saplings"}],"hang":[[{"vi":"Vườn A","en":"Nursery A"},"61 400"],[{"vi":"Vườn B","en":"Nursery B"},"59 950"],[{"vi":"Vườn C","en":"Nursery C"},"61 090"],[{"vi":"Vườn D","en":"Nursery D"},"62 100"]],"alt":{"vi":"Bảng số cây giống bốn vườn ươm: Vườn A có 61 400, Vườn B có 59 950, Vườn C có 61 090, Vườn D có 62 100.","en":"Table of saplings at four nurseries: Nursery A 61 400, Nursery B 59 950, Nursery C 61 090, Nursery D 62 100."}}),
        q("n5-compare-tt8", "m3-numbers-100000", 3,
          {"vi":"Để xếp bốn số 83 210, 79 850, 83 190 và 90 010 từ bé đến lớn ít nhầm nhất, con nên bắt đầu làm gì?","en":"To order 83 210, 79 850, 83 190, and 90 010 from least to greatest with the fewest mistakes, how should you start?"},
          {"vi":"So hàng chục nghìn trước, bằng nhau thì so hàng sau","en":"Compare ten-thousands first, then later places if tied"},
          [{"vi":"So chữ số hàng chục của cả bốn số trước","en":"Compare the tens digit of all four numbers first","loi":{"vi":"Hàng chục chỉ quyết định khi ba hàng đầu đã bằng nhau. Con nên bắt đầu từ hàng lớn nhất ở bên trái.","en":"The tens place only decides when the first three places tie. Start with the greatest place on the left."}},
            {"vi":"Tìm số có nhiều chữ số 0 nhất để xếp đầu tiên","en":"Put the number with the most zeros first","loi":{"vi":"Số 90 010 có nhiều chữ số 0 nhưng lại là số lớn nhất. Số chữ số 0 không quyết định lớn bé.","en":"90 010 has the most zeros yet is the greatest number. Counting zeros does not order numbers."}},
            {"vi":"Tìm số có chữ số 9 xuất hiện nhiều nhất để xếp cuối","en":"Put the number with the most 9s at the end","loi":{"vi":"Chữ số 9 ở hàng nghìn của 79 850 không thắng được 8 chục nghìn hay 9 chục nghìn. Con so theo hàng từ trái sang phải.","en":"A 9 in the thousands of 79 850 cannot beat 8 or 9 ten-thousands. Compare places from left to right."}}],
          {"vi":"Cả bốn số đều có năm chữ số nên so từ hàng chục nghìn trước: 79 850 bé nhất, 90 010 lớn nhất, rồi so tiếp hàng trăm giữa 83 190 và 83 210.","en":"All four have five digits, so compare ten-thousands first: 79 850 is least, 90 010 is greatest, then compare hundreds for 83 190 and 83 210."}),
        q("n5-round-tt7", "m3-numbers-100000", 0,
          {"vi":"Biểu đồ tranh ghi số sách quyên góp của bốn trường sau khi làm tròn đến hàng nghìn. Trường nào có thể đã góp 34 820 quyển trước khi làm tròn?","en":"The pictogram shows donated books by four schools rounded to the nearest thousand. Which school could have donated 34 820 books before rounding?"},
          {"vi":"Trường D","en":"School D"},
          [{"vi":"Trường A","en":"School A","loi":{"vi":"Trường này ứng với 30 000 quyển, là kết quả khi làm tròn đến hàng chục nghìn. Đề đang làm tròn đến hàng nghìn.","en":"This school shows 30 000, which rounds to ten-thousands. The prompt rounds to the nearest thousand."}},
            {"vi":"Trường B","en":"School B","loi":{"vi":"Trường này ứng với 25 000 quyển, nhỏ hơn nhiều so với 34 820. Con tính lại giá trị mỗi hình trên biểu đồ.","en":"This school shows 25 000, much smaller than 34 820. Recalculate the value of each picture on the chart."}},
            {"vi":"Trường C","en":"School C","loi":{"vi":"Trường này ứng với 40 000 quyển, quá xa 34 820 khi làm tròn đến hàng nghìn. Con xem chữ số hàng trăm của 34 820.","en":"This school shows 40 000, too far from 34 820 when rounding to thousands. Check the hundreds digit of 34 820."}}],
          {"vi":"Số 34 820 có chữ số hàng trăm là 8 nên làm tròn đến hàng nghìn được 35 000. Trên biểu đồ, 3 hình rưỡi là 35 000, ứng với Trường D.","en":"34 820 has 8 in the hundreds place, so it rounds to 35 000 at the nearest thousand. On the chart, 3 and a half pictures equal 35 000, which is School D."},
          {"loai":"tranh","moiHinh":10000,"vat":{"vi":"quyển sách","en":"books"},"hang":[{"soHinh":3,"nhan":{"vi":"Trường A","en":"School A"}},{"soHinh":2.5,"nhan":{"vi":"Trường B","en":"School B"}},{"soHinh":4,"nhan":{"vi":"Trường C","en":"School C"}},{"soHinh":3.5,"nhan":{"vi":"Trường D","en":"School D"}}],"alt":{"vi":"Biểu đồ tranh số sách quyên góp, mỗi hình 10 000 quyển: Trường A có 3 hình, Trường B có 2 hình rưỡi, Trường C có 4 hình, Trường D có 3 hình rưỡi.","en":"Pictogram of donated books, 10 000 per picture: School A has 3, School B has 2.5, School C has 4, School D has 3.5."}}),
        q("n5-round-tt8", "m3-numbers-100000", 2,
          {"vi":"Muốn làm tròn số 67 420 đến hàng chục nghìn, con chọn cách làm nào dưới đây?","en":"To round 67 420 to the nearest ten thousand, which method should you use?"},
          {"vi":"Xem chữ số 7 ở hàng nghìn để làm tròn lên","en":"Check the digit 7 in thousands to round up"},
          [{"vi":"Xem chữ số 4 ở hàng trăm để làm tròn xuống","en":"Check the digit 4 in hundreds to round down","loi":{"vi":"Chữ số hàng trăm dùng khi làm tròn đến hàng nghìn. Con nhìn lại hàng đứng liền sau hàng chục nghìn.","en":"The hundreds digit is for rounding to thousands. Look at the place right after ten-thousands."}},
            {"vi":"Xem chữ số 2 ở hàng chục để làm tròn xuống","en":"Check the digit 2 in tens to round down","loi":{"vi":"Chữ số hàng chục dùng khi làm tròn đến hàng trăm. Con xác định đúng hàng ngay bên phải hàng cần làm tròn.","en":"The tens digit is for rounding to hundreds. Find the digit directly to the right of the rounding place."}},
            {"vi":"Giữ nguyên chữ số 6 và đổi các số sau thành 0","en":"Keep the digit 6 and turn the rest into zeros","loi":{"vi":"Cách này bỏ qua chữ số hàng nghìn nên làm tròn xuống sai. Con nhớ so chữ số liền sau với 5 trước khi quyết định.","en":"This ignores the thousands digit and rounds down wrongly. Compare the next digit to 5 before deciding."}}],
          {"vi":"Làm tròn đến hàng chục nghìn thì xét chữ số hàng nghìn. Số 67 420 có 7 nghìn, từ 5 trở lên nên làm tròn lên thành 70 000.","en":"To round to ten-thousands, check the thousands digit. 67 420 has 7 thousands, which is 5 or more, so it rounds up to 70 000."})
      ]
    },
    {
      id: "toan3-ul-phep-tinh-lon", title: {"vi":"Toán 3 · Ước lượng, thử lại: phép tính đến 100 000","en":"Maths 3 · Estimate and check: calculation to 100 000"}, goal: GOAL,
      levels: [
        lv("o5-add", "Cộng trong phạm vi 100 000", "Adding within 100 000"),
        lv("o5-sub", "Trừ trong phạm vi 100 000", "Subtracting within 100 000"),
        lv("o5-story", "Chọn phép cộng hay phép trừ", "Choosing to add or subtract"),
        lv("m5-mul", "Nhân số có năm chữ số", "Multiplying five-digit numbers"),
        lv("m5-div", "Chia số có năm chữ số", "Dividing five-digit numbers"),
        lv("m5-story", "Bài toán nhân, chia có hai bước", "Two-step word problems with multiplying and dividing")
      ],
      questions: [
        q("o5-add-tt7", "m3-ops-100000", 2,
          {"vi":"Nhìn sơ đồ bài cộng của bạn Tùng. Không cần đặt tính, dựa vào bước ước lượng thì kết quả 55 170 như thế nào?","en":"Look at Tung's addition steps. Without column addition, what does the estimate tell you about the answer 55 170?"},
          {"vi":"Không thể đúng, vì tổng phải lớn hơn 64 000","en":"Impossible, because the sum must exceed 64 000"},
          [{"vi":"Hợp lí, vì hai chữ số cuối 50 cộng 20 là 70","en":"Reasonable, because 50 plus 20 equals 70","loi":{"vi":"Đúng hai chữ số cuối chưa đủ để cả phép cộng đúng. Con đối chiếu kết quả với mức ước lượng ở ô giữa.","en":"Matching the last two digits does not prove the whole sum is right. Compare the result with the middle estimate."}},
            {"vi":"Hợp lí, vì 55 170 lớn hơn cả hai số hạng","en":"Reasonable, because 55 170 beats both addends","loi":{"vi":"Lớn hơn từng số hạng mới là điều kiện tối thiểu, chưa đủ khi tổng ước lượng đã cao hơn nhiều. Con so lại với bước nhẩm.","en":"Being greater than each addend is not enough when the estimate is much higher. Compare with the estimate step."}},
            {"vi":"Không thể đúng, vì tổng phải bé hơn 50 000","en":"Impossible, because the sum must be under 50 000","loi":{"vi":"Chỉ riêng 36 000 cộng 28 000 đã vượt 60 000 rồi. Con kiểm tra lại chiều so sánh với mức ước lượng.","en":"36 000 plus 28 000 already passes 60 000. Check which side of the estimate the real sum must be on."}}],
          {"vi":"Vì 36 450 lớn hơn 36 000 và 28 720 lớn hơn 28 000 nên tổng thật phải lớn hơn 64 000 (đúng là 65 170). Vậy 55 170 không thể đúng.","en":"Since 36 450 exceeds 36 000 and 28 720 exceeds 28 000, the real sum must exceed 64 000 (it is 65 170). So 55 170 is impossible."},
          {"loai":"day","o":[{"vi":"1. 36 450 + 28 720","en":"1. 36 450 + 28 720"},{"vi":"2. Ước lượng: 64 000","en":"2. Estimate: 64 000"},{"vi":"3. Tùng tính: 55 170","en":"3. Tung's result: 55 170"}],"alt":{"vi":"Sơ đồ ba ô: ô một ghi 36 450 + 28 720, ô hai ghi Ước lượng: 64 000, ô ba ghi Tùng tính: 55 170.","en":"Three-step diagram: box 1 shows 36 450 + 28 720, box 2 shows Estimate: 64 000, box 3 shows Tung's result: 55 170."}}),
        q("o5-add-tt8", "m3-ops-100000", 0,
          {"vi":"Sau khi tính 24 680 + 19 540 = 44 220, phép tính nào dùng để thử lại xem kết quả đã đúng chưa?","en":"After finding 24 680 + 19 540 = 44 220, which calculation checks whether the answer is right?"},
          {"vi":"44 220 − 19 540","en":"44 220 − 19 540"},
          [{"vi":"44 220 + 19 540","en":"44 220 + 19 540","loi":{"vi":"Cộng thêm nữa sẽ ra một số lớn hơn nhiều, không quay về số hạng ban đầu. Con nhớ phép tính ngược của phép cộng.","en":"Adding again gives a much larger number instead of returning to an addend. Recall the inverse of addition."}},
            {"vi":"24 680 − 19 540","en":"24 680 − 19 540","loi":{"vi":"Phép trừ giữa hai số hạng không kiểm tra được tổng vừa tính. Con cần dùng đến tổng 44 220 để thử ngược lại.","en":"Subtracting the two addends does not test the sum. Use the sum 44 220 to check backward."}},
            {"vi":"44 220 + 24 680","en":"44 220 + 24 680","loi":{"vi":"Lấy tổng cộng tiếp một số hạng sẽ không kiểm tra được phép cộng cũ. Con thử lấy tổng làm phép ngược với một số hạng.","en":"Adding an addend to the sum does not verify the sum. Use the opposite operation with the sum and one addend."}}],
          {"vi":"Muốn thử lại phép cộng, ta lấy tổng trừ đi một số hạng: 44 220 − 19 540 = 24 680, đúng bằng số hạng kia.","en":"To check addition, subtract one addend from the sum: 44 220 − 19 540 = 24 680, matching the other addend."}),
        q("o5-sub-tt7", "m3-ops-100000", 3,
          {"vi":"Bạn Nga tính 90 000 − 26 430 = 74 570 rồi bảo kết quả hợp lí vì 9 trừ 2 bằng 7 ở hàng chục nghìn. Nga nói đúng hay sai?","en":"Nga finds 90 000 − 26 430 = 74 570 and says it is reasonable because 9 minus 2 is 7 in ten-thousands. Is Nga right or wrong?"},
          {"vi":"Sai, vì trừ hơn 26 000 thì hiệu phải bé hơn 70 000","en":"Wrong, subtracting over 26 000 leaves under 70 000"},
          [{"vi":"Đúng, vì hàng chục nghìn lấy 9 trừ 2 bằng 7","en":"Right, because 9 minus 2 is 7 in ten-thousands","loi":{"vi":"Cách nhẩm này quên phần 6 430 phía sau số 20 000. Con thử lấy 90 000 trừ 20 000 rồi trừ tiếp phần còn lại xem sao.","en":"This ignores the extra 6 430 past 20 000. Subtract 20 000 from 90 000, then think about subtracting the rest."}},
            {"vi":"Sai, vì hiệu phải lớn hơn 80 000 mới đúng","en":"Wrong, because the difference must exceed 80 000","loi":{"vi":"Số trừ đã lớn hơn 20 000 nên không thể còn lại trên 80 000. Con ước lượng 90 000 trừ 20 000 trước.","en":"Since more than 20 000 is subtracted, over 80 000 cannot remain. Estimate 90 000 minus 20 000 first."}},
            {"vi":"Đúng, vì 74 570 bé hơn số bị trừ 90 000","en":"Right, because 74 570 is less than 90 000","loi":{"vi":"Bé hơn số bị trừ mới là dấu hiệu ban đầu, chưa chắc đã đúng. Con nhẩm 90 000 trừ 20 000 để xem hiệu ở khoảng nào.","en":"Being less than 90 000 is not enough by itself. Estimate 90 000 minus 20 000 to see the real range."}}],
          {"vi":"Nhẩm 90 000 − 20 000 = 70 000. Vì còn trừ thêm 6 430 nữa nên hiệu thật phải bé hơn 70 000 (đúng là 63 570). Nga nói sai.","en":"90 000 − 20 000 = 70 000. Subtracting 6 430 more leaves less than 70 000 (actually 63 570). So Nga is wrong."}),
        q("o5-sub-tt8", "m3-ops-100000", 1,
          {"vi":"Để thử lại kết quả của phép trừ 60 000 − 24 580 = 35 420 bằng phép tính ngược, con chọn phép tính nào?","en":"To check 60 000 − 24 580 = 35 420 using the inverse operation, which calculation should you use?"},
          {"vi":"35 420 + 24 580","en":"35 420 + 24 580"},
          [{"vi":"60 000 + 35 420","en":"60 000 + 35 420","loi":{"vi":"Cộng số bị trừ với hiệu sẽ ra số lớn hơn 60 000. Con nhớ lại xem hai số nào cộng lại phải bằng số bị trừ.","en":"Adding the starting number and difference goes over 60 000. Recall which two numbers must add up to 60 000."}},
            {"vi":"35 420 − 24 580","en":"35 420 − 24 580","loi":{"vi":"Lấy hiệu trừ tiếp số trừ không đưa về lại số bị trừ 60 000. Con dùng phép tính ngược của phép trừ.","en":"Subtracting the subtrahend from the difference will not return 60 000. Use the inverse of subtraction."}},
            {"vi":"60 000 + 24 580","en":"60 000 + 24 580","loi":{"vi":"Phép tính này không dùng tới hiệu 35 420 vừa tìm nên không kiểm tra được kết quả đó.","en":"This does not use the difference 35 420 at all, so it cannot check that answer."}}],
          {"vi":"Muốn thử lại phép trừ, ta lấy hiệu cộng với số trừ: 35 420 + 24 580 = 60 000, đúng bằng số bị trừ.","en":"To check subtraction, add the difference and subtrahend: 35 420 + 24 580 = 60 000, matching the starting number."}),
        q("o5-story-tt7", "m3-ops-100000", 1,
          {"vi":"Nhìn bảng số chai nước đã phát trong hai ngày hội thao. Không cần đặt tính, tổng số chai nước cả hai ngày nằm trong khoảng nào?","en":"Look at the table of water bottles handed out over two sports days. Without column addition, which range contains the two-day total?"},
          {"vi":"Từ 40 000 đến 45 000 chai","en":"Between 40 000 and 45 000 bottles"},
          [{"vi":"Từ 30 000 đến 35 000 chai","en":"Between 30 000 and 35 000 bottles","loi":{"vi":"Ước lượng này bỏ quên phần hàng nghìn nên bị hụt đi cả chục nghìn. Con làm tròn mỗi số đến hàng nghìn rồi cộng nhẩm.","en":"This estimate drops the thousands digits and comes up too low. Round each number to the nearest thousand and add."}},
            {"vi":"Từ 50 000 đến 55 000 chai","en":"Between 50 000 and 55 000 bottles","loi":{"vi":"Cả hai số đều bé hơn 23 000 nên tổng không thể lên tới 50 000. Con thử làm tròn đến hàng nghìn rồi nhẩm lại.","en":"Both numbers are under 23 000, so the sum cannot reach 50 000. Round to thousands and estimate again."}},
            {"vi":"Ít hơn 10 000 chai","en":"Fewer than 10 000 bottles","loi":{"vi":"Khoảng này nhỏ hơn cả số chai của riêng một ngày, như kiểu đem trừ hai số. Con đọc lại xem đề hỏi tổng hay hiệu.","en":"This is smaller than a single day's count, as if subtracting. Re-read whether the question asks for a total."}}],
          {"vi":"Làm tròn đến hàng nghìn: 18 650 gần 19 000 và 22 400 gần 22 000. Nhẩm 19 000 + 22 000 = 41 000 (đúng là 41 050), nằm từ 40 000 đến 45 000 chai.","en":"Rounding to thousands gives 19 000 and 22 000. Adding 19 000 + 22 000 = 41 000 (exact total 41 050), which is between 40 000 and 45 000 bottles."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Số chai","en":"Bottles"}],"hang":[[{"vi":"Thứ Bảy","en":"Saturday"},"18 650"],[{"vi":"Chủ Nhật","en":"Sunday"},"22 400"]],"alt":{"vi":"Bảng số chai nước đã phát: Thứ Bảy 18 650 chai, Chủ Nhật 22 400 chai.","en":"Table of water bottles handed out: Saturday 18 650 bottles, Sunday 22 400 bottles."}}),
        q("o5-story-tt8", "m3-ops-100000", 3,
          {"vi":"Kho có 45 600 chiếc khẩu trang. Buổi sáng xuất 16 200 chiếc, buổi chiều xuất 12 400 chiếc. Cách tính nào tìm đúng số khẩu trang còn lại?","en":"A warehouse has 45 600 masks. It ships 16 200 in the morning and 12 400 in the afternoon. Which expression finds the masks left?"},
          {"vi":"45 600 − 16 200 − 12 400","en":"45 600 − 16 200 − 12 400"},
          [{"vi":"45 600 + 16 200 + 12 400","en":"45 600 + 16 200 + 12 400","loi":{"vi":"Xuất đi làm số hàng trong kho giảm xuống chứ không tăng lên. Con đọc kĩ chữ xuất ở cả hai buổi.","en":"Shipping masks out reduces the stock instead of increasing it. Notice both shifts shipped masks out."}},
            {"vi":"45 600 − 16 200 + 12 400","en":"45 600 − 16 200 + 12 400","loi":{"vi":"Buổi chiều cũng là xuất hàng đi, không phải nhập thêm vào kho. Con kiểm tra lại dấu của lần xuất thứ hai.","en":"The afternoon batch was also shipped out, not added back. Check the sign for the afternoon batch."}},
            {"vi":"16 200 + 12 400","en":"16 200 + 12 400","loi":{"vi":"Phép tính này mới tìm tổng số khẩu trang đã xuất đi, chưa tìm phần còn lại trong kho.","en":"This only finds the total masks shipped out, not how many remain in the warehouse."}}],
          {"vi":"Cả hai buổi đều xuất khẩu trang ra khỏi kho nên lấy số ban đầu trừ dần cả hai lần: 45 600 − 16 200 − 12 400 (= 17 000 chiếc).","en":"Masks are shipped out in both shifts, so subtract both from the starting stock: 45 600 − 16 200 − 12 400 (= 17 000 masks)."}),
        q("m5-mul-tt7", "m3-muldiv-100000", 0,
          {"vi":"Không cần đặt tính 14 235 × 6, bạn Phong nhẩm rồi nói: \"Chắc chắn tích này lớn hơn 84 000.\" Phong nói đúng hay sai?","en":"Without multiplying 14 235 × 6 in columns, Phong estimates and says: \"The product must be greater than 84 000.\" Is Phong right or wrong?"},
          {"vi":"Đúng, vì 14 000 × 6 đã bằng 84 000","en":"Right, because 14 000 × 6 already equals 84 000"},
          [{"vi":"Sai, vì 10 000 × 6 chỉ bằng 60 000","en":"Wrong, because 10 000 × 6 is only 60 000","loi":{"vi":"Cách nhẩm này bỏ quên hẳn phần 4 000 nên ước lượng quá thấp. Con thử lấy cả 14 nghìn nhân 6 xem sao.","en":"This drops the 4 000 part and estimates too low. Try multiplying all 14 thousands by 6."}},
            {"vi":"Sai, vì chưa đặt tính thì không so được","en":"Wrong, because we cannot compare without full work","loi":{"vi":"Ta hoàn toàn có thể ước lượng bằng số tròn nghìn nhỏ hơn để chặn dưới kết quả. Con thử nhân 14 000 với 6.","en":"You can estimate using a smaller round thousand to set a lower bound. Try multiplying 14 000 by 6."}},
            {"vi":"Đúng, vì 15 000 × 6 bằng 90 000","en":"Right, because 15 000 × 6 is 90 000","loi":{"vi":"Làm tròn lên thì tích thật bé hơn 90 000. Từ đó đã chắc là lớn hơn 84 000 chưa?","en":"Rounding up means the real product is less than 90 000. Does that prove it is more than 84 000?"}}],
          {"vi":"Ta có 14 000 × 6 = 84 000. Vì 14 235 lớn hơn 14 000 nên tích 14 235 × 6 chắc chắn lớn hơn 84 000 (đúng là 85 410). Phong nói đúng.","en":"14 000 × 6 = 84 000. Since 14 235 exceeds 14 000, 14 235 × 6 must exceed 84 000 (it is 85 410). Phong is right."}),
        q("m5-mul-tt8", "m3-muldiv-100000", 2,
          {"vi":"Để tính nhẩm 20 000 × 4 nhanh mà vẫn đúng, con chọn cách nghĩ nào dưới đây?","en":"To calculate 20 000 × 4 mentally quickly and accurately, which way of thinking is right?"},
          {"vi":"Lấy 2 chục nghìn nhân 4 được 8 chục nghìn","en":"Multiply 2 ten-thousands by 4 to get 8 ten-thousands"},
          [{"vi":"Lấy 2 nghìn nhân 4 được 8 nghìn","en":"Multiply 2 thousands by 4 to get 8 thousands","loi":{"vi":"Cách nhẩm này bị hụt mất một chữ số 0 so với 20 000. Con đếm kĩ xem 20 000 có mấy chữ số 0.","en":"This drops one zero compared to 20 000. Count carefully how many zeros 20 000 has."}},
            {"vi":"Lấy 2 chục nghìn cộng 4 được 6 chục nghìn","en":"Add 2 ten-thousands and 4 to get 6 ten-thousands","loi":{"vi":"Nhân với 4 là lấy 4 lần, không phải cộng thêm 4 vào chữ số đầu. Con đọc lại dấu phép tính.","en":"Multiplying by 4 means 4 groups, not adding 4 to the leading digit. Check the operation sign."}},
            {"vi":"Lấy 20 cộng 4 rồi viết thêm ba chữ số 0","en":"Add 20 and 4 then attach three zeros","loi":{"vi":"Cách này đổi nhầm phép nhân thành phép cộng. Con giữ đúng phép nhân với 4 rồi gắn đủ hàng.","en":"This turns multiplication into addition. Keep multiplying by 4 and match the place value."}}],
          {"vi":"Số 20 000 là 2 chục nghìn. Lấy 2 chục nghìn × 4 = 8 chục nghìn, viết là 80 000.","en":"20 000 is 2 ten-thousands. Multiplying 2 ten-thousands × 4 gives 8 ten-thousands, written as 80 000."}),
        q("m5-div-tt7", "m3-muldiv-100000", 2,
          {"vi":"Nhìn sơ đồ bài chia của bạn Hân. Không cần chia lại từ đầu, dựa vào số dư thì kết quả này có hợp lí không?","en":"Look at Han's division summary. Without dividing again, does the remainder show this result is reasonable?"},
          {"vi":"Không hợp lí, vì số dư lớn hơn số chia","en":"No, because the remainder exceeds the divisor"},
          [{"vi":"Hợp lí, vì thương 5 082 có đủ bốn chữ số","en":"Yes, because the quotient 5 082 has four digits","loi":{"vi":"Đủ bốn chữ số ở thương chưa bảo đảm phép chia đúng nếu phần dư vẫn chia tiếp được. Con so số dư với số chia.","en":"Having four digits in the quotient is not enough if the remainder can still be divided. Compare remainder and divisor."}},
            {"vi":"Hợp lí, vì số dư 9 bé hơn số bị chia 25 419","en":"Yes, because 9 is smaller than 25 419","loi":{"vi":"Số dư không so với số bị chia mà phải so với số chia. Nếu còn dư 9 thì chia cho 5 vẫn được thêm lần nữa.","en":"Compare the remainder to the divisor, not the dividend. A remainder of 9 can still be divided by 5."}},
            {"vi":"Không hợp lí, vì phép chia cho 5 không bao giờ dư","en":"No, because dividing by 5 never leaves a remainder","loi":{"vi":"Số có tận cùng là 9 chia cho 5 vẫn có dư. Lí do bác bỏ nằm ở mối quan hệ giữa số dư và số chia.","en":"A number ending in 9 does leave a remainder when divided by 5. Check the rule comparing remainder and divisor."}}],
          {"vi":"Trong phép chia có dư, số dư luôn phải bé hơn số chia. Ở đây số dư là 9, lớn hơn số chia 5 nên còn chia tiếp được (đúng là 5 083 dư 4).","en":"A remainder must always be less than the divisor. Here 9 is greater than 5, so we can divide once more (correct answer: 5 083 remainder 4)."},
          {"loai":"day","o":[{"vi":"1. Phép chia: 25 419 : 5","en":"1. Division: 25 419 ÷ 5"},{"vi":"2. Thương: 5 082","en":"2. Quotient: 5 082"},{"vi":"3. Số dư: 9","en":"3. Remainder: 9"}],"alt":{"vi":"Sơ đồ ba ô: Phép chia 25 419 : 5, Thương 5 082, Số dư 9.","en":"Three-box diagram: Division 25 419 ÷ 5, Quotient 5 082, Remainder 9."}}),
        q("m5-div-tt8", "m3-muldiv-100000", 0,
          {"vi":"Để thử lại kết quả của phép chia 36 142 : 4 = 9 035 (dư 2), con thực hiện phép tính nào?","en":"To check the result of 36 142 ÷ 4 = 9 035 (remainder 2), which calculation should you do?"},
          {"vi":"9 035 × 4 + 2","en":"9 035 × 4 + 2"},
          [{"vi":"9 035 × 4 − 2","en":"9 035 × 4 − 2","loi":{"vi":"Số dư là phần còn thừa ra sau khi chia đều, nên khi ghép lại phải gộp thêm chứ không bớt đi.","en":"The remainder is the leftover part after equal sharing, so putting it back means adding it, not subtracting."}},
            {"vi":"9 035 × 2 + 4","en":"9 035 × 2 + 4","loi":{"vi":"Cách này đổi chỗ nhầm số chia với số dư. Con xem lại đâu là số chia, đâu là số dư.","en":"This swaps the divisor and the remainder. Check which number is the divisor and which is the remainder."}},
            {"vi":"9 035 × 4","en":"9 035 × 4","loi":{"vi":"Phép nhân này bỏ quên phần số dư nên kết quả sẽ hụt mất 2 so với số bị chia.","en":"This leaves out the remainder, so the result will be 2 short of the dividend."}}],
          {"vi":"Thử lại phép chia có dư bằng cách lấy thương nhân số chia rồi cộng số dư: 9 035 × 4 + 2 = 36 140 + 2 = 36 142.","en":"Check division with remainder by multiplying quotient by divisor and adding the remainder: 9 035 × 4 + 2 = 36 140 + 2 = 36 142."}),
        q("m5-story-tt7", "m3-muldiv-100000", 3,
          {"vi":"Nhìn bảng giá bốn gói bột làm bánh. Mẹ mang một tờ 50 000 đồng để mua 3 gói cùng loại. Không cần tính hết, chỉ có gói nào đủ tiền mua 3 gói?","en":"Look at the price table for four baking-flour packs. Mum brings one 50 000 dong note to buy 3 packs of the same kind. Which pack can she afford 3 of?"},
          {"vi":"Gói 3","en":"Pack 3"},
          [{"vi":"Gói 1","en":"Pack 1","loi":{"vi":"Chỉ nhẩm 18 000 × 3 đã được 54 000 đồng, vượt quá 50 000 đồng rồi. Con thử ước lượng nhanh từng gói.","en":"Even 18 000 × 3 is already 54 000 dong, over 50 000 dong. Estimate 3 packs for each option."}},
            {"vi":"Gói 2","en":"Pack 2","loi":{"vi":"Giá 24 000 đồng mua 2 gói đã gần hết 50 000 đồng, mua 3 gói chắc chắn thiếu. Con chọn gói có giá thấp hơn nhiều.","en":"Two packs at 24 000 dong nearly use all 50 000 dong, so 3 packs is far over budget. Look for a much cheaper pack."}},
            {"vi":"Gói 4","en":"Pack 4","loi":{"vi":"Mua 2 gói loại này đã vượt quá 50 000 đồng rồi. Con ước lượng nhân 3 với từng mức giá trong bảng.","en":"Even 2 packs of this kind exceed 50 000 dong. Estimate multiplying each table price by 3."}}],
          {"vi":"Gói 3 giá 14 500 đồng bé hơn 15 000 đồng, mà 15 000 × 3 = 45 000 đồng (đúng là 43 500 đồng), ít hơn 50 000 đồng. Ba gói kia nhân 3 đều vượt 50 000 đồng.","en":"Pack 3 costs 14 500 dong, under 15 000 dong, and 15 000 × 3 = 45 000 dong (exact: 43 500 dong), under 50 000 dong. The other three exceed 50 000 dong."},
          {"loai":"bang","cot":[{"vi":"Loại","en":"Pack"},{"vi":"Giá (đồng)","en":"Price (dong)"}],"hang":[[{"vi":"Gói 1","en":"Pack 1"},"18 500"],[{"vi":"Gói 2","en":"Pack 2"},"24 000"],[{"vi":"Gói 3","en":"Pack 3"},"14 500"],[{"vi":"Gói 4","en":"Pack 4"},"26 500"]],"alt":{"vi":"Bảng giá bốn gói bột: Gói 1 giá 18 500 đồng, Gói 2 giá 24 000 đồng, Gói 3 giá 14 500 đồng, Gói 4 giá 26 500 đồng.","en":"Price table of four flour packs: Pack 1 is 18 500 dong, Pack 2 is 24 000, Pack 3 is 14 500, Pack 4 is 26 500."}}),
        q("m5-story-tt8", "m3-muldiv-100000", 1,
          {"vi":"Xưởng chia đều 32 000 gói trà vào 4 thùng lớn, rồi gửi đi 3 thùng. Nhìn sơ đồ hai bước tìm số gói đã gửi, phép tính cần điền vào Bước 1 là gì?","en":"A factory packs 32 000 tea bags equally into 4 large boxes, then ships 3 boxes. Look at the two-step plan. What goes in Step 1?"},
          {"vi":"32 000 : 4","en":"32 000 : 4"},
          [{"vi":"32 000 × 4","en":"32 000 × 4","loi":{"vi":"32 000 là tổng số gói của cả 4 thùng, không phải của 1 thùng. Con đọc lại xem đề đang chia đều hay gấp lên.","en":"32 000 is the total across all 4 boxes, not 1 box. Re-read whether the bags are shared equally or multiplied."}},
            {"vi":"32 000 : 3","en":"32 000 : 3","loi":{"vi":"Số gói trà ban đầu được đóng vào 4 thùng, không phải 3 thùng. Con chú ý số thùng chứa đủ 32 000 gói.","en":"All 32 000 tea bags were packed into 4 boxes, not 3. Check how many boxes hold all 32 000 bags."}},
            {"vi":"32 000 − 4","en":"32 000 − 4","loi":{"vi":"4 là số thùng, không cùng đơn vị gói trà nên không thể trừ trực tiếp. Con tìm số gói trong 1 thùng trước.","en":"4 is a number of boxes, not tea bags, so you cannot subtract them. Find the number of bags in 1 box first."}}],
          {"vi":"Muốn biết 3 thùng có bao nhiêu gói, trước hết tìm số gói trong 1 thùng bằng phép chia 32 000 : 4 (= 8 000 gói), rồi mới nhân 3 (= 24 000 gói).","en":"To find 3 boxes, first find 1 box by dividing 32 000 ÷ 4 (= 8 000 bags), then multiply by 3 (= 24 000 bags)."},
          {"loai":"day","o":[{"vi":"1. Một thùng: ?","en":"1. One box: ?"},{"vi":"2. Ba thùng: nhân với 3","en":"2. Three boxes: multiply by 3"}],"alt":{"vi":"Sơ đồ hai bước: Bước 1 (1 thùng) ghi dấu hỏi chấm, nối mũi tên sang Bước 2 (3 thùng): Nhân với 3.","en":"Two-step diagram: Step 1 (1 box) shows a question mark, arrow to Step 2 (3 boxes): Multiply by 3."}})
      ]
    },
    {
      id: "toan3-ul-so-lieu-kha-nang", title: {"vi":"Toán 3 · Ước lượng, thử lại: số liệu, khả năng và số La Mã","en":"Maths 3 · Estimate and check: data, chance and Roman numerals"}, goal: GOAL,
      levels: [
        lv("dc-conclude", "So sánh và rút ra nhận xét đúng từ bảng số liệu", "Comparing and drawing valid conclusions from a table"),
        lv("ch-kind", "Chắc chắn, có thể, không thể", "Certain, possible, impossible"),
        lv("ch-make", "Đổi đồ vật để được khả năng cần có", "Changing the box to get the chance you want"),
        lv("ro-read", "Đọc, viết số La Mã", "Reading and writing Roman numerals"),
        lv("ro-clock", "Đồng hồ số La Mã", "Roman numeral clocks")
      ],
      questions: [
        q("dc-conclude-tt7", "m3-data-compare", 1,
          {"vi":"Nhìn biểu đồ số lượt mượn cầu lông của bốn tổ trong tuần. Bạn Khôi nói: \"Cả bốn tổ mượn tất cả chưa tới 80 lượt.\" Khôi nói đúng hay sai?","en":"Look at the chart of badminton loans by four teams this week. Khoi says: \"All four teams borrowed fewer than 80 times in total.\" Is Khoi right or wrong?"},
          {"vi":"Đúng, vì tổng bốn cột là 70 lượt","en":"Right, because the four bars total 70"},
          [{"vi":"Sai, vì tổng bốn cột lên tới 90 lượt","en":"Wrong, because the four bars total 90","loi":{"vi":"Số này cộng dư mỗi cột thêm một vạch chia. Con hãy đọc lại độ cao từng cột rồi cộng từ tốn.","en":"This adds one extra scale step to each bar. Read each bar height again and add carefully."}},
            {"vi":"Sai, vì có tổ mượn tới 80 lượt","en":"Wrong, because one team borrowed 80 times","loi":{"vi":"Cách nhìn này nhầm số trên trục đứng với số cần so. Con thử đối chiếu đỉnh cột cao nhất với trục đứng.","en":"This confuses the target number with the axis scale. Check the tallest bar against the vertical axis."}},
            {"vi":"Đúng, vì mỗi tổ mượn nhiều nhất 15 lượt","en":"Right, because each team borrowed at most 15","loi":{"vi":"Nhận xét này chỉ nhìn một cột mà bỏ qua các cột cao hơn. Con kiểm tra đủ cả bốn cột trên biểu đồ.","en":"This only looks at one bar and skips taller ones. Check all four bars on the chart."}}],
          {"vi":"Cộng số lượt của bốn tổ: 15 + 25 + 20 + 10 = 70 lượt. Vì 70 ít hơn 80 nên bạn Khôi nói đúng.","en":"Add the four teams: 15 + 25 + 20 + 10 = 70 times. Since 70 is less than 80, Khoi is right."},
          {"loai":"cot","donVi":{"vi":"lượt","en":"times"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"so":25,"nhan":{"vi":"Tổ 2","en":"Team 2"}},{"so":20,"nhan":{"vi":"Tổ 3","en":"Team 3"}},{"so":10,"nhan":{"vi":"Tổ 4","en":"Team 4"}}],"alt":{"vi":"Biểu đồ cột số lượt mượn cầu lông, mỗi vạch 5 lượt: Tổ 1 là 15, Tổ 2 là 25, Tổ 3 là 20, Tổ 4 là 10.","en":"Bar chart of badminton loans, 5 per tick: Team 1 has 15, Team 2 has 25, Team 3 has 20, Team 4 has 10."}}),
        q("dc-conclude-tt8", "m3-data-compare", 3,
          {"vi":"Nhìn biểu đồ tranh về số bức vẽ triển lãm của ba lớp. Câu hỏi nào dưới đây trả lời được ngay từ biểu đồ này?","en":"Look at the pictogram of exhibition drawings by three classes. Which question can be answered directly from this chart?"},
          {"vi":"Lớp 3B có nhiều hơn lớp 3C mấy bức vẽ","en":"How many more drawings does 3B have than 3C"},
          [{"vi":"Mỗi bức vẽ ở lớp 3A mất bao nhiêu phút","en":"How many minutes each drawing in 3A took","loi":{"vi":"Biểu đồ không ghi thời gian vẽ. Con xem lại tên đơn vị và phần chú thích hình vẽ.","en":"The chart does not record drawing time. Check the labels and key on the pictogram."}},
            {"vi":"Lớp 3B có bao nhiêu bạn vẽ bằng sáp màu","en":"How many students in 3B used crayons","loi":{"vi":"Biểu đồ chỉ cho biết số bức vẽ, không phân loại màu vẽ. Con đọc kĩ bảng chú thích.","en":"The chart only shows the number of drawings, not art materials. Read the key closely."}},
            {"vi":"Tháng trước lớp 3C treo bao nhiêu bức vẽ","en":"How many drawings 3C displayed last month","loi":{"vi":"Biểu đồ chỉ ghi đợt triển lãm này, không có số liệu tháng trước. Con chỉ chọn câu hỏi có dữ liệu trong hình.","en":"The chart only covers this exhibition, not last month. Pick a question using data shown in the chart."}}],
          {"vi":"Biểu đồ cho biết số bức vẽ của từng lớp nên so sánh được số bức vẽ giữa lớp 3B và lớp 3C. Các câu khác thiếu dữ kiện.","en":"The pictogram shows each class's drawing count, so we can compare 3B and 3C. The other questions need missing data."},
          {"loai":"tranh","moiHinh":6,"vat":{"vi":"bức vẽ","en":"drawings"},"hang":[{"soHinh":3,"nhan":{"vi":"Lớp 3A","en":"Class 3A"}},{"soHinh":4,"nhan":{"vi":"Lớp 3B","en":"Class 3B"}},{"soHinh":2.5,"nhan":{"vi":"Lớp 3C","en":"Class 3C"}}],"alt":{"vi":"Biểu đồ tranh số bức vẽ, mỗi hình ứng với 6 bức: Lớp 3A có 3 hình, Lớp 3B có 4 hình, Lớp 3C có 2 hình rưỡi.","en":"Pictogram of drawings, 6 per picture: Class 3A has 3 pictures, Class 3B has 4, Class 3C has 2 and a half."}}),
        q("ch-kind-tt7", "m3-chance", 0,
          {"vi":"Biểu đồ cho biết số thẻ hình trong một hộp kín. Bạn Vy nhắm mắt rút một thẻ rồi nói: \"Có thể rút trúng thẻ hình chim.\" Vy nói đúng hay sai?","en":"The chart shows picture cards inside a closed box. Vy closes her eyes, picks one card, and says: \"I might pick a bird card.\" Is Vy right or wrong?"},
          {"vi":"Sai, vì trong hộp không có thẻ hình chim","en":"Wrong, because there are no bird cards inside"},
          [{"vi":"Đúng, vì nhắm mắt rút nên con gì cũng gặp","en":"Right, because any animal can be picked blindly","loi":{"vi":"Nhắm mắt chỉ làm ta không thấy trước, chứ không tạo thêm thẻ mới trong hộp. Con xem đủ tên các cột.","en":"Closing your eyes does not add new cards to the box. Check every bar label on the chart."}},
            {"vi":"Sai, vì chắc chắn rút trúng thẻ hình chim","en":"Wrong, because a bird card is certain","loi":{"vi":"Muốn chắc chắn thì mọi thẻ trong hộp phải là loại đó. Con kiểm tra lại xem hộp đang có những thẻ nào.","en":"For an event to be certain, every card must be that kind. Check which cards are actually in the box."}},
            {"vi":"Đúng, vì trong hộp có tới 18 thẻ hình","en":"Right, because the box holds 18 picture cards","loi":{"vi":"Số lượng thẻ nhiều không có nghĩa là có đủ mọi loại hình. Con đọc lại tên các loại thẻ trên biểu đồ.","en":"Having many cards does not mean every animal is included. Read the card names on the chart again."}}],
          {"vi":"Trong hộp chỉ có thẻ mèo, thỏ và gấu, hoàn toàn không có thẻ hình chim. Vì vậy không thể rút trúng thẻ chim; Vy nói sai.","en":"The box only holds cat, rabbit, and bear cards, with no bird cards at all. Picking a bird is impossible, so Vy is wrong."},
          {"loai":"cot","donVi":{"vi":"thẻ","en":"cards"},"vach":2,"cot":[{"so":8,"nhan":{"vi":"Mèo","en":"Cat"}},{"so":6,"nhan":{"vi":"Thỏ","en":"Rabbit"}},{"so":4,"nhan":{"vi":"Gấu","en":"Bear"}}],"alt":{"vi":"Biểu đồ cột số thẻ hình trong hộp, mỗi vạch 2 thẻ: Mèo có 8 thẻ, Thỏ có 6 thẻ, Gấu có 4 thẻ.","en":"Bar chart of picture cards in a box, 2 per tick: Cat has 8, Rabbit has 6, Bear has 4."}}),
        q("ch-kind-tt8", "m3-chance", 2,
          {"vi":"Bạn Nam nói: \"Nhắm mắt rút một thẻ trong hộp kín này thì chắc chắn ra thẻ đỏ.\" Cách nào cho biết chắc Nam nói đúng?","en":"Nam says: \"If you pick a card from this closed box without looking, it is certain to be red.\" Which way tells you for sure that Nam is right?"},
          {"vi":"Mở hộp, xem hết các thẻ có cùng màu đỏ không","en":"Open the box and see if every card is red"},
          [{"vi":"Rút thử một thẻ, thấy màu đỏ là đủ","en":"Pick one card; if it is red, that is enough","loi":{"vi":"Một thẻ đỏ chưa cho biết các thẻ còn lại màu gì. Trong hộp còn những thẻ nào nữa?","en":"One red card says nothing about the others. What other cards are in the box?"}},
            {"vi":"Rút thử năm lần, mỗi lần lại bỏ thẻ vào hộp","en":"Pick five times, putting the card back each time","loi":{"vi":"Năm lần đều ra đỏ vẫn có thể là do may. Nếu hộp có một thẻ xanh thì có biết được không?","en":"Five reds could still be luck. Would you find out if there were one blue card?"}},
            {"vi":"Hỏi xem thẻ đỏ có nhiều hơn các thẻ khác không","en":"Ask if there are more red cards than other cards","loi":{"vi":"Nhiều hơn nghĩa là vẫn còn thẻ màu khác. Khi đó có chắc chắn không?","en":"\"More\" means there are still cards of other colours. Is red certain then?"}}],
          {"vi":"Chỉ khi mọi thẻ trong hộp đều đỏ thì mới chắc chắn rút được thẻ đỏ. Muốn biết điều đó phải xem hết các thẻ.","en":"Red is certain only if every card in the box is red. To know that, you must see all the cards."}),
        q("ch-make-tt7", "m3-chance", 2,
          {"vi":"Nhìn bảng số bút sáp trong bốn hộp. Bạn An muốn sửa Hộp A để nhắm mắt rút một chiếc luôn chắc chắn ra bút tím, nên thêm 3 bút tím vào Hộp A. Cách làm này có hợp lí không?","en":"Look at the crayon table. An wants Box A to guarantee a purple crayon on one blind pick, so An adds 3 purple crayons to Box A. Is this reasonable?"},
          {"vi":"Không hợp lí, vì vẫn còn bút vàng trong hộp","en":"No, because yellow crayons are still inside"},
          [{"vi":"Hợp lí, vì bút tím đã nhiều bằng bút vàng","en":"Yes, because purple now equals yellow","loi":{"vi":"Hai màu bằng nhau nghĩa là màu nào cũng có thể rút trúng. Con nhớ lại điều kiện để một việc chắc chắn xảy ra.","en":"Equal counts mean either colour could be picked. Recall what is needed for an event to be certain."}},
            {"vi":"Hợp lí, vì số bút tím đã tăng thêm 3 chiếc","en":"Yes, because purple increased by 3 crayons","loi":{"vi":"Thêm bút tím chỉ làm dễ rút trúng hơn chứ chưa đảm bảo mọi lần đều trúng. Con thử tưởng tượng tay chạm phải màu kia.","en":"Adding purple makes it more likely, not guaranteed. Imagine your hand touching the other colour."}},
            {"vi":"Không hợp lí, vì số bút tím bị giảm đi","en":"No, because the purple crayons decreased","loi":{"vi":"Thêm vào làm số bút tím tăng lên, không phải giảm. Con đọc lại số liệu của Hộp A rồi kiểm tra điều kiện chắc chắn.","en":"Adding crayons increases purple rather than decreasing it. Re-check Box A and what certainty requires."}}],
          {"vi":"Sau khi thêm 3 bút tím, Hộp A có 5 bút vàng và 5 bút tím. Vì vẫn còn bút vàng nên chỉ là có thể, không chắc chắn ra bút tím.","en":"After adding 3 purple crayons, Box A has 5 yellow and 5 purple. Since yellow crayons remain, picking purple is only possible, not certain."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Vàng","en":"Yellow"},{"vi":"Tím","en":"Purple"}],"hang":[[{"vi":"Hộp A","en":"Box A"},"5","2"],[{"vi":"Hộp B","en":"Box B"},"0","6"],[{"vi":"Hộp C","en":"Box C"},"4","0"],[{"vi":"Hộp D","en":"Box D"},"3","3"]],"alt":{"vi":"Bảng số bút sáp bốn hộp: Hộp A có 5 vàng và 2 tím, Hộp B có 0 vàng và 6 tím, Hộp C có 4 vàng và 0 tím, Hộp D có 3 vàng và 3 tím.","en":"Table of crayons in four boxes: Box A has 5 yellow and 2 purple, Box B has 0 and 6, Box C has 4 and 0, Box D has 3 and 3."}}),
        q("ch-make-tt8", "m3-chance", 0,
          {"vi":"Một rổ có 4 quả bóng gỗ và 3 quả bóng nhựa. Để việc nhắm mắt lấy một quả trở thành không thể ra bóng nhựa, con chọn cách làm nào?","en":"A basket holds 4 wooden balls and 3 plastic balls. To make picking a plastic ball blindly impossible, which step should you take?"},
          {"vi":"Lấy hết cả 3 quả bóng nhựa ra khỏi rổ","en":"Remove all 3 plastic balls from the basket"},
          [{"vi":"Bỏ thêm 3 quả bóng gỗ vào trong rổ","en":"Add 3 more wooden balls to the basket","loi":{"vi":"Bỏ thêm bóng gỗ không làm bóng nhựa biến mất. Con tự hỏi xem trong rổ còn quả bóng nhựa nào không.","en":"Adding wooden balls does not remove the plastic ones. Ask yourself if any plastic ball is still left."}},
            {"vi":"Lấy bớt 2 quả bóng nhựa ra khỏi rổ","en":"Take 2 plastic balls out of the basket","loi":{"vi":"Lấy bớt 2 quả thì vẫn còn 1 quả bóng nhựa, nên vẫn có thể lấy trúng. Con thử đếm số bóng nhựa còn lại.","en":"Removing 2 still leaves 1 plastic ball, so it can still be picked. Count how many plastic balls remain."}},
            {"vi":"Lấy hết cả 4 quả bóng gỗ ra khỏi rổ","en":"Remove all 4 wooden balls from the basket","loi":{"vi":"Cách này để lại toàn bóng nhựa nên sẽ chắc chắn lấy trúng bóng nhựa. Con đọc lại xem đề muốn khả năng nào.","en":"This leaves only plastic balls, making a plastic pick certain. Re-read which outcome is wanted."}}],
          {"vi":"Muốn không thể lấy trúng bóng nhựa thì trong rổ không được còn quả bóng nhựa nào. Cần lấy hết cả 3 quả bóng nhựa ra.","en":"To make picking a plastic ball impossible, zero plastic balls can remain. All 3 plastic balls must be removed."}),
        q("ro-read-tt7", "m3-roman", 3,
          {"vi":"Bạn Lộc nhìn hai số La Mã XIV và XVI rồi nói: \"XVI lớn hơn XIV vì chữ I đứng sau V là cộng, còn đứng trước V là trừ.\" Lộc nói đúng hay sai?","en":"Loc looks at XIV and XVI and says: \"XVI is greater than XIV because I after V adds, while I before V subtracts.\" Is Loc right or wrong?"},
          {"vi":"Đúng, vì XVI là 16 còn XIV là 14","en":"Right, because XVI is 16 and XIV is 14"},
          [{"vi":"Sai, vì cả hai đều có ba chữ cái giống nhau","en":"Wrong, because both use the same three letters","loi":{"vi":"Trong số La Mã, đổi vị trí chữ I sẽ làm đổi phép cộng thành phép trừ. Con đổi từng số ra số thường rồi so sánh.","en":"In Roman numerals, moving I changes addition into subtraction. Convert both numerals to regular numbers to compare."}},
            {"vi":"Sai, vì XIV là 16 còn XVI mới là 14","en":"Wrong, because XIV is 16 and XVI is 14","loi":{"vi":"Cách đổi này đảo ngược quy tắc đứng trước và đứng sau. Con nhớ lại xem IV là 4 hay 6.","en":"This reverses the before-and-after rule. Recall whether IV stands for 4 or 6."}},
            {"vi":"Đúng, vì XVI là 15 còn XIV là 14","en":"Right, because XVI is 15 and XIV is 14","loi":{"vi":"Số 15 chỉ gồm X và V là XV, chưa cộng thêm chữ I phía sau. Con cộng thêm 1 cho chữ I đứng sau V.","en":"15 is just XV without the extra I after V. Add 1 more for the I following V."}}],
          {"vi":"XIV gồm X (10) và IV (5 − 1 = 4) nên là 14. XVI gồm X (10) và VI (5 + 1 = 6) nên là 16. Vì 16 lớn hơn 14 nên Lộc nói đúng.","en":"XIV is X (10) plus IV (5 − 1 = 4), which is 14. XVI is X (10) plus VI (5 + 1 = 6), which is 16. Since 16 beats 14, Loc is right."}),
        q("ro-read-tt8", "m3-roman", 1,
          {"vi":"Để viết số 18 bằng số La Mã theo đúng quy tắc mà không viết sai kí hiệu, con chọn cách ghép nào?","en":"To write 18 in Roman numerals following the proper rule, which way of combining symbols is right?"},
          {"vi":"Viết X rồi V, thêm ba chữ I ở sau","en":"Write X then V, followed by three I's"},
          [{"vi":"Viết hai chữ I đứng trước hai chữ X","en":"Write two I's in front of two X's","loi":{"vi":"Không đặt hai chữ I liên tiếp trước chữ lớn để trừ. Con tách 18 thành 10, 5 và 3 rồi ghép từ trái sang phải.","en":"We do not place two I's before a larger symbol to subtract. Split 18 into 10, 5, and 3 from left to right."}},
            {"vi":"Viết V trước X rồi thêm ba chữ I ở sau","en":"Write V before X, followed by three I's","loi":{"vi":"Trong số La Mã, dấu lớn viết trước rồi mới thêm dấu nhỏ ở sau để cộng. Con xếp lại thứ tự X và V.","en":"Larger symbols go first, then smaller symbols follow to add. Check the order of X and V."}},
            {"vi":"Viết một chữ X rồi thêm tám chữ I ở sau","en":"Write one X followed by eight I's","loi":{"vi":"Không viết quá ba chữ I liền nhau. Con nhớ dùng chữ V để thay cho nhóm 5.","en":"Never write more than three I's in a row. Remember to use V for 5."}}],
          {"vi":"Tách 18 = 10 + 5 + 3. Viết từ lớn đến bé: X (10), V (5), III (3) ghép lại được XVIII.","en":"Split 18 = 10 + 5 + 3. Writing from largest to smallest gives X (10), V (5), and III (3), forming XVIII."}),
        q("ro-clock-tt7", "m3-roman", 1,
          {"vi":"Nhìn đồng hồ buổi chiều trên hình. Một bạn tưởng tượng mặt đồng hồ số La Mã rồi nói kim ngắn đang chỉ quá số VI. Lời nói đó có hợp lí không?","en":"Look at the afternoon clock. A student pictures Roman numerals on the face and says the short hand has passed VI. Is that reasonable?"},
          {"vi":"Không hợp lí, kim ngắn đang ở giữa IV và V","en":"No, the short hand is between IV and V"},
          [{"vi":"Hợp lí, vì có một kim đang chỉ đúng số VI","en":"Yes, because one hand points right at VI","loi":{"vi":"Kim chỉ đúng số 6 (VI) là kim dài chỉ phút, không phải kim ngắn chỉ giờ. Con phân biệt kĩ hai kim trên đồng hồ.","en":"The hand pointing at 6 (VI) is the long minute hand, not the short hour hand. Tell the two hands apart carefully."}},
            {"vi":"Không hợp lí, kim ngắn đang chỉ giữa VI và VII","en":"No, the short hand is between VI and VII","loi":{"vi":"Giữa VI và VII là 6 giờ 30 phút, không khớp với giờ trên hình. Con đọc lại vị trí kim ngắn.","en":"Between VI and VII means 6:30, which does not match the clock. Look closely at where the short hand points."}},
            {"vi":"Hợp lí, vì 4 viết bằng số La Mã là VI","en":"Yes, because 4 is written as VI in Roman numerals","loi":{"vi":"VI là 6, còn 4 phải đặt chữ I trước V. Con nhớ lại sự khác nhau giữa IV và VI.","en":"VI means 6, while 4 puts I before V. Recall the difference between IV and VI."}}],
          {"vi":"Đồng hồ chỉ 4 giờ 30 phút chiều. Kim dài chỉ VI (6), còn kim ngắn nằm giữa IV (4) và V (5), chưa tới VI nên lời nói không hợp lí.","en":"The clock shows 4:30 in the afternoon. The long hand points to VI (6), while the short hand is between IV (4) and V (5), not past VI."},
          {"loai":"dong-ho","mat":[{"gio":4,"phut":30,"nhan":{"vi":"Chiều","en":"Afternoon"}}],"alt":{"vi":"Mặt đồng hồ ghi nhãn Chiều, chỉ 4 giờ 30 phút: kim ngắn ở giữa số 4 và số 5, kim dài chỉ số 6.","en":"Clock face labelled Afternoon showing 4:30: short hand halfway between 4 and 5, long hand at 6."}}),
        q("ro-clock-tt8", "m3-roman", 3,
          {"vi":"Nhìn đồng hồ buổi sáng trên hình. Nếu đổi sang mặt đồng hồ số La Mã, cách mô tả vị trí hai kim nào dưới đây là đúng?","en":"Look at the morning clock. If the dial uses Roman numerals, which description of the two hands is right?"},
          {"vi":"Kim ngắn qua X một chút, kim dài chỉ III","en":"Short hand just past X, long hand at III"},
          [{"vi":"Kim ngắn qua III một chút, kim dài chỉ X","en":"Short hand just past III, long hand at X","loi":{"vi":"Cách đọc này đổi nhầm kim ngắn chỉ giờ thành kim dài chỉ phút. Con nhìn lại kim nào ngắn hơn.","en":"This mixes up the short hour hand and the long minute hand. Look again at which hand is shorter."}},
            {"vi":"Kim ngắn qua IX một chút, kim dài chỉ III","en":"Short hand just past IX, long hand at III","loi":{"vi":"IX là số 9, nhưng kim ngắn trên hình đã qua số 10. Con đổi lại số 10 sang chữ số La Mã.","en":"IX stands for 9, but the short hand has passed 10. Convert 10 into a Roman numeral again."}},
            {"vi":"Kim ngắn qua X một chút, kim dài chỉ XV","en":"Short hand just past X, long hand at XV","loi":{"vi":"Mặt đồng hồ chỉ đánh số từ I đến XII, không có số XV. 15 phút ứng với vạch số 3 trên mặt đồng hồ.","en":"A clock face only goes from I to XII, not XV. 15 minutes matches the 3 mark on the dial."}}],
          {"vi":"Đồng hồ chỉ 10 giờ 15 phút sáng. Số 10 là X, số 3 là III, nên kim ngắn qua X một chút và kim dài chỉ đúng III.","en":"The clock shows 10:15 AM. 10 is X and 3 is III, so the short hand is just past X and the long hand points to III."},
          {"loai":"dong-ho","mat":[{"gio":10,"phut":15,"nhan":{"vi":"Sáng","en":"Morning"}}],"alt":{"vi":"Mặt đồng hồ ghi nhãn Sáng, chỉ 10 giờ 15 phút: kim ngắn qua số 10 một chút, kim dài chỉ số 3.","en":"Clock face labelled Morning showing 10:15: short hand just past 10, long hand at 3."}})
      ]
    },
    {
      id: "toan3-ul-hinh-goc", title: {"vi":"Toán 3 · Ước lượng, thử lại: hình, góc và đối xứng","en":"Maths 3 · Estimate and check: shapes, angles and symmetry"}, goal: GOAL,
      levels: [
        lv("sm-tools", "Dùng thước, ê ke, compa", "Using a ruler, set square and compass"),
        lv("sm-circle", "Tâm, bán kính, đường kính", "Centre, radius and diameter"),
        lv("sm-compose", "Ghép hình trên lưới", "Building shapes on a grid"),
        lv("sy-axis", "Đường đối xứng của một hình", "Lines of symmetry of a shape"),
        lv("sy-solid", "Khối lập phương, khối hộp, khối trụ, khối cầu", "Cubes, cuboids, cylinders and spheres"),
        lv("as-angle", "Góc vuông, góc không vuông và kiểm góc bằng ê ke", "Right angles, other angles and checking with a set square"),
        lv("as-shape", "Đỉnh, cạnh, góc của tam giác, tứ giác, hình chữ nhật, hình vuông", "Corners, sides and angles of triangles, quadrilaterals, rectangles and squares")
      ],
      questions: [
        q("sm-tools-tt7", "m3-shapes-make", 0,
          {"vi":"Một cây bút sáp đặt từ vạch 2 cm đến vạch 11 cm trên thước thẳng. Nhìn bảng ghi kết quả của bốn bạn, chỉ có bạn nào ghi độ dài hợp lí?","en":"A crayon lies from the 2 cm mark to the 11 cm mark on a ruler. Look at the table of four students' records. Whose length is reasonable?"},
          {"vi":"An","en":"An"},
          [{"vi":"Bình","en":"Binh","loi":{"vi":"Số 11 cm là vạch cuối khi đo từ 0 cm, nhưng bút này không đặt từ vạch 0. Con nhớ bỏ phần đầu thước trước vạch 2 cm.","en":"11 cm would work starting at 0 cm, but the crayon starts at 2 cm. Remember to leave out the part before 2 cm."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Số 13 cm là do cộng hai vạch 11 và 2, dài hơn cả đoạn thước đang dùng. Con thử đếm số khoảng 1 cm từ vạch 2 đến 11.","en":"13 cm comes from adding 11 and 2, longer than the marks used. Count the 1 cm spaces from 2 to 11."}},
            {"vi":"Đức","en":"Duc","loi":{"vi":"Số 2 cm chỉ là vị trí đặt đầu bút, không phải độ dài cây bút. Con xem độ dài tính từ đầu bút tới cuối bút.","en":"2 cm is only where the crayon starts, not its length. Find the distance between the two ends."}}],
          {"vi":"Bút đặt từ vạch 2 cm đến vạch 11 cm nên độ dài thật là 11 − 2 = 9 cm. Chỉ có An ghi 9 cm là hợp lí.","en":"From the 2 cm mark to the 11 cm mark, the true length is 11 − 2 = 9 cm. Only An's record of 9 cm is reasonable."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Ghi chép","en":"Record"}],"hang":[["An","9 cm"],["Bình","11 cm"],["Chi","13 cm"],["Đức","2 cm"]],"alt":{"vi":"Bảng kết quả đo của bốn bạn: An ghi 9 cm, Bình ghi 11 cm, Chi ghi 13 cm, Đức ghi 2 cm.","en":"Table of measurements by four students: An 9 cm, Binh 11 cm, Chi 13 cm, Duc 2 cm."}}),
        q("sm-tools-tt8", "m3-shapes-make", 2,
          {"vi":"Để vẽ một đường tròn tâm O có bán kính đúng 4 cm trên tờ giấy trắng, con cần dùng bộ dụng cụ nào?","en":"To draw a circle with centre O and radius exactly 4 cm on blank paper, which tools do you need?"},
          {"vi":"Compa và thước có vạch xăng-ti-mét","en":"A compass and a centimetre ruler"},
          [{"vi":"Ê ke không có vạch số và bút chì","en":"An unmarked set square and a pencil","loi":{"vi":"Ê ke dùng để vẽ góc vuông chứ không vẽ được đường tròn, và không có vạch thì không đo được 4 cm.","en":"A set square draws right angles rather than circles, and without markings it cannot measure 4 cm."}},
            {"vi":"Chỉ cần một chiếc thước có vạch xăng-ti-mét","en":"Only a centimetre ruler","loi":{"vi":"Thước thẳng đo được 4 cm nhưng không quay được nét cong tròn đều quanh tâm O. Con cần thêm dụng cụ vẽ tròn.","en":"A ruler measures 4 cm but cannot sweep a smooth circle around O. You need a tool for drawing circles."}},
            {"vi":"Chỉ cần compa mà không cần thước đo","en":"Only a compass with no ruler","loi":{"vi":"Không có thước vạch cm thì con không biết mở hai chân compa rộng đúng 4 cm. Con cần cả dụng cụ đo độ mở.","en":"Without a centimetre ruler, you cannot set the compass opening to exactly 4 cm. You also need a measuring tool."}}],
          {"vi":"Con dùng thước có vạch cm để mở compa rộng đúng 4 cm, rồi đặt mũi nhọn vào tâm O quay một vòng để được đường tròn.","en":"Use the centimetre ruler to open the compass to 4 cm, then place the point at O and draw the circle."}),
        q("sm-circle-tt7", "m3-shapes-make", 2,
          {"vi":"Một chiếc hộp có đáy hình vuông cạnh 10 cm. Bạn Yến nói: \"Chiếc đĩa tròn bán kính 6 cm đặt vừa phẳng vào đáy hộp này.\" Yến nói đúng hay sai?","en":"A box has a square base with 10 cm sides. Yen says: \"A round plate with radius 6 cm fits flat inside this base.\" Is Yen right or wrong?"},
          {"vi":"Sai, vì đường kính đĩa là 12 cm, lớn hơn 10 cm","en":"Wrong, because the plate diameter is 12 cm, over 10 cm"},
          [{"vi":"Đúng, vì bán kính 6 cm bé hơn cạnh hộp 10 cm","en":"Right, because the 6 cm radius is less than 10 cm","loi":{"vi":"Độ rộng toàn bộ mặt đĩa là đường kính đi từ mép bên này sang mép bên kia, không phải bán kính. Con đổi bán kính ra đường kính.","en":"The full width across the plate is its diameter, not its radius. Find the diameter from the radius first."}},
            {"vi":"Sai, vì đường kính đĩa là 16 cm, lớn hơn 10 cm","en":"Wrong, because the plate diameter is 16 cm, over 10 cm","loi":{"vi":"Số 16 cm là do cộng 6 với 10, không phải cách tìm đường kính. Con nhớ đường kính gấp mấy lần bán kính.","en":"16 cm comes from adding 6 and 10, not finding the diameter. Recall how diameter relates to radius."}},
            {"vi":"Đúng, vì xoay đĩa một chút là lọt vừa","en":"Right, because turning the plate a little makes it fit","loi":{"vi":"Hình tròn rộng như nhau theo mọi hướng. Con so bề ngang của đĩa với cạnh đáy hộp.","en":"A circle is equally wide in every direction. Compare the width of the plate with the side of the box."}}],
          {"vi":"Đĩa có bán kính 6 cm nên đường kính là 6 × 2 = 12 cm. Vì 12 cm lớn hơn cạnh đáy 10 cm nên đĩa không đặt vừa phẳng vào hộp; Yến nói sai.","en":"A radius of 6 cm gives a diameter of 6 × 2 = 12 cm. Since 12 cm exceeds the 10 cm base side, the plate does not fit flat; Yen is wrong."}),
        q("sm-circle-tt8", "m3-shapes-make", 0,
          {"vi":"Có một chiếc nắp hộp hình tròn đã đánh dấu sẵn tâm ở chính giữa. Cách đo nào bằng thước thẳng cho biết ngay bán kính của nắp?","en":"A round jar lid already has its centre marked. Which ruler measurement gives the lid's radius right away?"},
          {"vi":"Đo đoạn thẳng từ tâm ra tới mép nắp","en":"Measure straight from the centre to the edge"},
          [{"vi":"Đo đoạn thẳng qua tâm nối hai mép đối diện","en":"Measure straight through the centre across both edges","loi":{"vi":"Đo từ mép này qua tâm sang mép kia sẽ ra đường kính, dài gấp đôi bán kính. Con chỉ cần đo từ tâm ra một mép thôi.","en":"Measuring across through the centre gives the diameter, which is twice the radius. Measure from the centre to one edge."}},
            {"vi":"Đo đoạn thẳng nối hai điểm bất kì trên mép","en":"Measure between any two points on the edge","loi":{"vi":"Hai điểm bất kì trên mép có thể rất gần nhau hoặc rất xa nhau, không phải là bán kính. Con nhớ bán kính bắt đầu từ đâu.","en":"Any two edge points can be close or far apart, not the radius. Recall where a radius starts and ends."}},
            {"vi":"Đặt thước đo đường vòng quanh mép ngoài nắp","en":"Measure all the way around the outside edge","loi":{"vi":"Đo vòng quanh mép là chu vi đường tròn, không phải bán kính. Bán kính là một đoạn thẳng nối từ tâm ra mép.","en":"Measuring around the outside finds the distance around the circle, not the radius. A radius is a straight segment from the centre."}}],
          {"vi":"Bán kính của đường tròn là đoạn thẳng nối từ tâm ra một điểm trên đường tròn. Vì vậy đo thẳng từ tâm ra mép nắp sẽ được ngay bán kính.","en":"A circle's radius is the segment from the centre to the edge. Measuring straight from the centre to the rim gives the radius directly."}),
        q("sm-compose-tt7", "m3-shapes-make", 3,
          {"vi":"Nhìn hình vuông tô màu trên lưới ô vuông 1 cm². Bạn Kiên nói: \"Hình này ghép vừa khít từ bốn hình vuông cạnh 2 cm.\" Nhận xét của Kiên có hợp lí không?","en":"Look at the shaded square on the 1 cm² grid. Kien says: \"This shape is made of exactly four squares with 2 cm sides.\" Is that reasonable?"},
          {"vi":"Hợp lí, vì mỗi chiều xếp được hai hình vuông nhỏ","en":"Yes, because two small squares fit along each side"},
          [{"vi":"Hợp lí, vì hình vuông cạnh 2 cm có đúng 2 ô vuông","en":"Yes, because a 2 cm square has exactly 2 grid squares","loi":{"vi":"Con khoanh thử một hình vuông cạnh 2 cm trên lưới rồi đếm số ô bên trong.","en":"Draw round one 2 cm square on the grid and count the squares inside."}},
            {"vi":"Không hợp lí, vì chỉ ghép được hai hình vuông cạnh 2 cm","en":"No, because only two squares with 2 cm sides fit","loi":{"vi":"Cách này mới xếp một hàng. Con xem phần còn lại của hình đã được phủ chưa.","en":"This fills only one row. Is the rest of the shape covered yet?"}},
            {"vi":"Không hợp lí, vì phải cần tám hình vuông cạnh 2 cm","en":"No, because eight squares with 2 cm sides are needed","loi":{"vi":"Cách này chia số ô cho 2. Con đếm lại một hình vuông cạnh 2 cm có mấy ô.","en":"This divides the number of grid squares by 2. How many grid squares does one 2 cm square have?"}}],
          {"vi":"Hình tô màu có cạnh 4 cm, mà 4 : 2 = 2 nên mỗi chiều xếp được 2 hình. Cả hình ghép từ 2 × 2 = 4 hình vuông cạnh 2 cm.","en":"The shaded square has 4 cm sides, and 4 ÷ 2 = 2, so 2 small squares fit along each side. That makes 2 × 2 = 4 squares."},
          {"loai":"luoi","dong":["......",".####.",".####.",".####.",".####.","......"],"alt":{"vi":"Lưới ô vuông 1 cm² có một hình vuông tô màu, rộng 4 ô và cao 4 ô.","en":"A 1 cm² grid with a shaded square 4 squares wide and 4 squares tall."}}),
        q("sm-compose-tt8", "m3-shapes-make", 1,
          {"vi":"Nhìn tấm bìa hình chữ nhật trên lưới ô vuông 1 cm². Để cắt tấm bìa này thành đúng ba hình vuông bằng nhau, con chọn cách cắt nào?","en":"Look at the rectangular card on the 1 cm² grid. To cut it into three equal squares, which way should you cut?"},
          {"vi":"Kẻ hai đường dọc chia chiều dài 6 cm thành ba đoạn 2 cm","en":"Make two vertical cuts splitting 6 cm into three 2 cm parts"},
          [{"vi":"Kẻ một đường ngang chia đôi chiều rộng 2 cm","en":"Make one horizontal cut splitting the 2 cm width in half","loi":{"vi":"Cắt ngang như vậy tạo ra hai dải dài 6 cm, rộng 1 cm chứ không phải hình vuông. Con thử vạch nét cắt lên lưới ô vuông.","en":"That horizontal cut makes two 6 cm by 1 cm strips, not squares. Sketch the cut on the grid to check."}},
            {"vi":"Kẻ một đường dọc chia đôi chiều dài 6 cm","en":"Make one vertical cut splitting the 6 cm length in half","loi":{"vi":"Chia đôi chỉ tạo ra hai mảnh dài 3 cm, rộng 2 cm, vẫn là hình chữ nhật dài. Con cần mỗi mảnh có chiều dài bằng chiều rộng.","en":"Halving gives two 3 cm by 2 cm rectangles, not squares. Each piece needs its length to match its width."}},
            {"vi":"Kẻ một đường chéo nối hai góc đối diện của tấm bìa","en":"Make one diagonal cut between opposite corners","loi":{"vi":"Cắt theo đường chéo tạo thành hai hình tam giác, không phải ba hình vuông. Con nhìn chiều rộng 2 cm để chọn cạnh hình vuông.","en":"A diagonal cut makes two triangles, not three squares. Use the 2 cm width to decide each square's side."}}],
          {"vi":"Tấm bìa dài 6 cm, rộng 2 cm. Vì 6 : 2 = 3 nên kẻ hai đường dọc cách nhau 2 cm sẽ chia tấm bìa thành đúng 3 hình vuông cạnh 2 cm.","en":"The card is 6 cm by 2 cm. Since 6 ÷ 2 = 3, two vertical cuts every 2 cm divide it into 3 squares of side 2 cm."},
          {"loai":"luoi","dong":["........",".######.",".######.","........"],"alt":{"vi":"Lưới ô vuông 1 cm² gồm 4 hàng, 8 cột, tô màu tấm bìa hình chữ nhật dài 6 ô, rộng 2 ô ở chính giữa.","en":"A 4-by-8 grid of 1 cm² squares with a 6-by-2 shaded rectangle in the centre."}}),
        q("sy-axis-tt7", "m3-symmetry", 1,
          {"vi":"Nhìn hình tô màu trên lưới ô vuông có 6 cột. Một bạn bảo đường dọc chính giữa lưới là đường đối xứng của hình. Nhận xét đó có hợp lí không?","en":"Look at the shaded shape on the 6-column grid. A student says the vertical line down the middle of the grid is a line of symmetry of the shape. Is that reasonable?"},
          {"vi":"Hợp lí, vì gấp theo đường đó thì hai nửa đè khít","en":"Yes, because folding there makes the halves match"},
          [{"vi":"Hợp lí, vì đường nào qua giữa hình cũng là đường đối xứng","en":"Yes, because any line through the middle is one","loi":{"vi":"Con thử nghĩ tới đường chéo của lưới. Gấp theo đường ấy thì hai nửa có đè khít không?","en":"Think of a diagonal of the grid. If you fold there, do the halves match?"}},
            {"vi":"Không hợp lí, vì các hàng dài ngắn khác nhau","en":"No, because the rows have different lengths","loi":{"vi":"Các hàng không cần dài bằng nhau. Con xem từng hàng có cân hai bên đường dọc không.","en":"The rows need not be equally long. Is each row balanced on both sides of the line?"}},
            {"vi":"Không hợp lí, vì hàng trên cùng khác hàng dưới cùng","en":"No, because the top row differs from the bottom row","loi":{"vi":"So hàng trên với hàng dưới là đang xét đường ngang. Con đọc lại đề hỏi đường nào.","en":"Comparing top and bottom tests a horizontal line. Which line does the question ask about?"}}],
          {"vi":"Ở mỗi hàng, số ô tô màu bên trái và bên phải đường dọc bằng nhau và cách đường đó như nhau. Gấp lại thì hai nửa đè khít, nên đó là đường đối xứng.","en":"In each row, the shaded squares on the left and right are equal in number and equally far from the line. Folding makes the halves match, so it is a line of symmetry."},
          {"loai":"luoi","dong":["..##..",".####.","##..##",".#..#."],"alt":{"vi":"Lưới 6 cột, 4 hàng. Hàng 1 tô cột 3, 4; hàng 2 tô cột 2 đến 5; hàng 3 tô cột 1, 2, 5, 6; hàng 4 tô cột 2 và 5.","en":"A grid with 6 columns and 4 rows. Row 1: columns 3 and 4 shaded; row 2: columns 2 to 5; row 3: columns 1, 2, 5, 6; row 4: columns 2 and 5."}}),
        q("sy-axis-tt8", "m3-symmetry", 3,
          {"vi":"Con cắt một tấm bìa hình chữ nhật giống hình tô màu trên lưới ô vuông. Cách làm nào giúp kiểm tra chắc chắn đường chéo có phải đường đối xứng không?","en":"You cut a rectangular card matching the shaded shape on the grid. Which method checks for sure whether a diagonal is a line of symmetry?"},
          {"vi":"Gấp tấm bìa theo đường chéo xem hai nửa có đè khít","en":"Fold along the diagonal to see if both halves match"},
          [{"vi":"Đếm xem hai nửa bên đường chéo có cùng số ô không","en":"Count if both halves have the same number of squares","loi":{"vi":"Hai nửa bằng diện tích vẫn có thể lệch góc khi gấp đôi. Con nhớ dấu hiệu chính của đường đối xứng là gì.","en":"Two halves with equal area can still miss each other when folded. Recall the main test for a line of symmetry."}},
            {"vi":"Đo xem đường chéo có dài hơn chiều rộng tấm bìa không","en":"Measure if the diagonal is longer than the width","loi":{"vi":"Đường chéo của hình vuông hay hình chữ nhật đều dài hơn cạnh, nên cách đo này không kiểm tra được đối xứng.","en":"Diagonals are always longer than sides in both squares and rectangles, so measuring length cannot test symmetry."}},
            {"vi":"Đếm xem tấm bìa có đủ bốn góc vuông hay không","en":"Count whether the card has four right angles","loi":{"vi":"Cả hình vuông và hình chữ nhật đều có 4 góc vuông nhưng số đường đối xứng lại khác nhau. Con cần thử gấp trực tiếp.","en":"Both squares and rectangles have four right angles, yet their symmetry lines differ. Test by folding."}}],
          {"vi":"Đường đối xứng là đường gấp làm hai nửa đè khít lên nhau. Khi gấp hình chữ nhật dài theo đường chéo, hai góc thò ra lệch nhau nên không phải đường đối xứng.","en":"A line of symmetry folds two halves to match exactly. Folding a long rectangle on its diagonal makes corners stick out, so it is not symmetric."},
          {"loai":"luoi","dong":["......",".####.",".####.","......"],"alt":{"vi":"Lưới ô vuông 1 cm² gồm 4 hàng, 6 cột, tô màu hình chữ nhật dài 4 ô, rộng 2 ô ở chính giữa.","en":"A 4-by-6 grid of 1 cm² squares with a 4-by-2 shaded rectangle in the centre."}}),
        q("sy-solid-tt7", "m3-symmetry", 0,
          {"vi":"Nhìn bảng các đồ vật trong lớp học. Bạn Châu nói: \"Đặt lon sữa nằm ngang và đặt quả bóng lên bàn thì chỉ có quả bóng lăn được.\" Châu nói đúng hay sai?","en":"Look at the classroom objects table. Chau says: \"If we lay the milk can on its side and put the ball on the table, only the ball can roll.\" Is Chau right or wrong?"},
          {"vi":"Sai, vì lon sữa dạng khối trụ đặt nằm ngang cũng lăn được","en":"Wrong, because a cylindrical can on its side also rolls"},
          [{"vi":"Đúng, vì chỉ có khối cầu mới lăn được trên bàn","en":"Right, because only a sphere can roll on a table","loi":{"vi":"Ngoài khối cầu, còn có một khối nữa có mặt cong nên đặt nằm ngang vẫn lăn được. Con xem lại mặt xung quanh của lon sữa.","en":"Another solid also has a curved surface and rolls on its side. Think about the curved side of a milk can."}},
            {"vi":"Sai, vì cả hộp phấn và xúc xắc cũng lăn được","en":"Wrong, because the chalk box and die also roll","loi":{"vi":"Hộp phấn và xúc xắc toàn mặt phẳng nên chỉ trượt chứ không lăn. Con chỉ cần xét hai vật trong lời bạn Châu nói thôi.","en":"The chalk box and die only have flat faces, so they slide rather than roll. Focus on the two items Chau named."}},
            {"vi":"Đúng, vì lon sữa có hai đáy phẳng nên không thể lăn","en":"Right, because the milk can has two flat ends so it cannot roll","loi":{"vi":"Lon sữa đứng yên khi dựng thẳng trên đáy phẳng, nhưng khi đặt nằm ngang thì mặt cong chạm bàn. Con thử hình dung đẩy nhẹ.","en":"The can stays still upright on a flat end, but on its side its curved face touches the table. Picture giving it a gentle push."}}],
          {"vi":"Quả bóng dạng khối cầu và lon sữa dạng khối trụ đều có mặt cong. Khi đặt lon sữa nằm ngang, cả hai vật đều lăn được; Châu nói sai.","en":"Both the spherical ball and the cylindrical milk can have curved surfaces. With the can on its side, both can roll, so Chau is wrong."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Object"},{"vi":"Dạng khối","en":"Solid shape"}],"hang":[[{"vi":"Hộp phấn","en":"Chalk box"},{"vi":"Khối hộp","en":"Cuboid"}],[{"vi":"Quả bóng","en":"Ball"},{"vi":"Khối cầu","en":"Sphere"}],[{"vi":"Lon sữa","en":"Milk can"},{"vi":"Khối trụ","en":"Cylinder"}],[{"vi":"Xúc xắc","en":"Die"},{"vi":"Lập phương","en":"Cube"}]],"alt":{"vi":"Bảng đồ vật và dạng khối: Hộp phấn là khối hộp, Quả bóng là khối cầu, Lon sữa là khối trụ, Xúc xắc là khối lập phương.","en":"Table of objects and shapes: Chalk box is cuboid, Ball is sphere, Milk can is cylinder, Die is cube."}}),
        q("sy-solid-tt8", "m3-symmetry", 2,
          {"vi":"Cầm hai chiếc hộp kín, một hộp là khối lập phương và một hộp là khối hộp chữ nhật dài. Cách kiểm tra nào phân biệt được hai hộp?","en":"You hold two closed boxes: one cube and one long cuboid. Which check tells the two boxes apart?"},
          {"vi":"Đo các cạnh xem có bằng nhau hết hay có cạnh dài ngắn","en":"Measure the edges to see if all are equal or not"},
          [{"vi":"Đếm xem mỗi hộp có tất cả bao nhiêu mặt phẳng","en":"Count how many flat faces each box has","loi":{"vi":"Cả hai khối này đều có 6 mặt phẳng nên đếm số mặt sẽ ra giống hệt nhau. Con tìm điểm khác nhau giữa hai khối.","en":"Both solids have 6 flat faces, so counting faces gives the same number. Look for what differs between them."}},
            {"vi":"Đếm xem mỗi hộp có tất cả bao nhiêu đỉnh","en":"Count how many vertices each box has","loi":{"vi":"Khối lập phương và khối hộp chữ nhật đều có 8 đỉnh nên đếm đỉnh không phân biệt được. Con so sánh hình dạng các mặt xem sao.","en":"Both a cube and a cuboid have 8 vertices, so counting vertices will not separate them. Compare their face shapes instead."}},
            {"vi":"Đẩy nhẹ từng hộp trên bàn xem hộp nào lăn được","en":"Push each box gently to see which one rolls","loi":{"vi":"Cả hai hộp đều chỉ có mặt phẳng nên không hộp nào lăn được. Con cần dùng thước để kiểm tra kích thước của chúng.","en":"Both boxes only have flat faces, so neither can roll. Use a ruler to check their dimensions instead."}}],
          {"vi":"Cả hai khối đều có 6 mặt, 8 đỉnh, 12 cạnh và không lăn được. Chỉ khối lập phương có mọi mặt là hình vuông với các cạnh bằng nhau.","en":"Both solids have 6 faces, 8 vertices, 12 edges, and cannot roll. Only the cube has all edges equal and every face a square."}),
        q("as-angle-tt7", "m3-angles-shapes", 2,
          {"vi":"Bạn Trâm vẽ một góc vuông rồi kéo dài hai cạnh của nó ra gấp đôi. Trâm nói: \"Góc này giờ lớn hơn góc vuông.\" Trâm nói đúng hay sai?","en":"Tram draws a right angle, then makes both of its sides twice as long. Tram says: \"This angle is now bigger than a right angle.\" Is Tram right or wrong?"},
          {"vi":"Sai, vì hai cạnh vẫn mở ra như cũ","en":"Wrong, because the sides open just as wide as before"},
          [{"vi":"Đúng, vì cạnh dài gấp đôi thì góc cũng gấp đôi","en":"Right, because sides twice as long make the angle twice as big","loi":{"vi":"Con lấy ê ke nhỏ đặt vào một góc vuông vẽ thật to xem có khít không.","en":"Put a small set square into a very large right angle. Does it fit?"}},
            {"vi":"Đúng, vì hình vẽ chiếm nhiều chỗ hơn trên giấy","en":"Right, because the drawing takes up more paper","loi":{"vi":"Con so góc bảng lớp với góc quyển vở: cái nào chiếm chỗ hơn, và cả hai có là góc vuông không?","en":"Compare a corner of the board with a corner of your notebook. Which is larger to look at, and are both right angles?"}},
            {"vi":"Sai, vì kéo dài cạnh thì góc bé lại","en":"Wrong, because longer sides make the angle smaller","loi":{"vi":"Con vẽ thử một góc rồi kéo dài hai cạnh bằng thước. Độ mở ở đỉnh có khép lại không?","en":"Draw an angle and extend its sides with a ruler. Does the opening at the vertex close up?"}}],
          {"vi":"Góc lớn hay bé là do hai cạnh mở rộng hay hẹp, không do cạnh dài hay ngắn. Đặt ê ke vào vẫn khít nên góc vẫn là góc vuông.","en":"The size of an angle depends on how wide its sides open, not on how long they are. A set square still fits, so it is still a right angle."}),
        q("as-angle-tt8", "m3-angles-shapes", 0,
          {"vi":"Để dùng ê ke kiểm tra chính xác một góc vẽ trên giấy có phải góc vuông không, con đặt ê ke thế nào?","en":"To use a set square accurately to test whether a drawn angle is a right angle, how should you place it?"},
          {"vi":"Đỉnh góc vuông ê ke trùng đỉnh góc, một cạnh trùng nhau","en":"Match the right-angle vertex to the vertex and align one side"},
          [{"vi":"Đặt cạnh dài nhất của ê ke chạm vào đỉnh góc","en":"Place the longest edge of the set square on the vertex","loi":{"vi":"Cạnh dài nhất của ê ke nằm đối diện góc vuông nên không kiểm tra được góc vuông. Con tìm đúng góc vuông trên chiếc ê ke.","en":"The longest edge sits opposite the right angle and cannot test right angles. Find the right-angle corner on the set square."}},
            {"vi":"Đặt một góc nhọn của ê ke trùng đúng đỉnh góc","en":"Match a sharp corner of the set square to the vertex","loi":{"vi":"Hai góc nhọn của ê ke đều bé hơn góc vuông nên không dùng để kiểm tra góc vuông được. Con chọn góc vuông của ê ke.","en":"The sharp corners of a set square are smaller than a right angle. Use the right-angle corner instead."}},
            {"vi":"Đặt đỉnh ê ke ở giữa một cạnh của góc cần đo","en":"Place the set square vertex midway along one side","loi":{"vi":"Đặt lệch khỏi đỉnh góc thì không so được hai cạnh góc với hai cạnh ê ke. Con đưa đỉnh góc vuông ê ke vào đúng đỉnh góc.","en":"Placing it away from the vertex prevents comparing both sides. Move the right-angle vertex onto the angle's vertex."}}],
          {"vi":"Đặt đỉnh góc vuông của ê ke trùng đỉnh góc, một cạnh góc vuông ê ke trùng một cạnh góc, rồi xem cạnh còn lại có trùng khít cạnh kia của ê ke không.","en":"Place the set square's right-angle corner on the vertex and line up one side, then check if the other side matches the second edge."}),
        q("as-shape-tt7", "m3-angles-shapes", 3,
          {"vi":"Nhìn hình tô màu trên lưới ô vuông 1 cm². Một bạn ghi: \"Đây là hình chữ nhật dài 4 cm, rộng 3 cm.\" Kết quả ghi chép này có hợp lí không?","en":"Look at the shaded shape on the 1 cm² grid. A student writes: \"This is a 4 cm by 3 cm rectangle.\" Is this record reasonable?"},
          {"vi":"Không hợp lí, vì cả bốn cạnh đều dài 3 cm","en":"No, because all four sides are 3 cm long"},
          [{"vi":"Hợp lí, vì có bốn góc vuông và hai cạnh đối bằng nhau","en":"Yes, because it has four right angles and equal opposite sides","loi":{"vi":"Đúng là hình có 4 góc vuông, nhưng con đếm kĩ số ô theo chiều ngang và chiều dọc xem có cạnh nào dài 4 cm không.","en":"It does have four right angles, but recount the horizontal and vertical grid squares to see if any side is 4 cm."}},
            {"vi":"Không hợp lí, vì cả bốn cạnh đều dài 4 cm","en":"No, because all four sides are 4 cm long","loi":{"vi":"Con đếm lại số ô tô màu theo hàng ngang và theo cột dọc.","en":"Count the shaded squares again, across and down."}},
            {"vi":"Hợp lí, vì chiều ngang dài hơn chiều dọc 1 ô","en":"Yes, because it is 1 square wider than it is tall","loi":{"vi":"Con đếm từng ô tô màu theo hàng ngang và theo cột dọc. Hai chiều đang có số ô bằng nhau đấy.","en":"Count the shaded squares across a row and down a column. Both directions have the exact same count."}}],
          {"vi":"Đếm trên lưới thấy hình tô màu có 3 ô ngang và 3 ô dọc, nên cả bốn cạnh đều dài 3 cm. Đây là hình vuông cạnh 3 cm, ghi dài 4 cm là không hợp lí.","en":"Counting on the grid shows 3 squares across and 3 squares down, so all four sides are 3 cm. It is a 3 cm square, so writing 4 cm is unreasonable."},
          {"loai":"luoi","dong":[".....",".###.",".###.",".###.","....."],"alt":{"vi":"Lưới ô vuông 1 cm² gồm 5 hàng, 5 cột, tô màu một hình gồm 3 hàng và 3 cột ở chính giữa.","en":"A 5-by-5 grid of 1 cm² squares with a 3-by-3 shaded block in the centre."}}),
        q("as-shape-tt8", "m3-angles-shapes", 1,
          {"vi":"Có một tờ giấy hình chữ nhật dài và không có thước. Muốn cắt ra một hình vuông, con gấp tờ giấy thế nào?","en":"You have a long rectangular sheet of paper and no ruler. To cut out a square, how should you fold it?"},
          {"vi":"Gấp chéo một góc cho cạnh ngắn nằm trùng lên cạnh dài","en":"Fold one corner over so the short side lies along the long side"},
          [{"vi":"Gấp đôi cho hai cạnh ngắn chồng lên nhau rồi cắt theo nếp","en":"Fold it in half so the short sides meet, then cut on the crease","loi":{"vi":"Cách này được hai hình chữ nhật bằng nhau. Có gì cho biết bốn cạnh của mỗi hình bằng nhau không?","en":"This gives two equal rectangles. What tells you that the four sides of each are equal?"}},
            {"vi":"Gấp theo đường nối hai góc đối diện của cả tờ giấy","en":"Fold along the line joining two opposite corners of the sheet","loi":{"vi":"Cắt theo nếp này thì mỗi mảnh có mấy cạnh? Con vẽ thử ra nháp.","en":"If you cut on this crease, how many sides does each piece have? Sketch it."}},
            {"vi":"Gấp tờ giấy làm bốn phần bằng nhau rồi lấy một phần","en":"Fold it into four equal parts and take one part","loi":{"vi":"Mỗi phần có chắc là có bốn cạnh bằng nhau không? Con thử với một tờ giấy thật dài.","en":"Must each part have four equal sides? Try it with a very long sheet."}}],
          {"vi":"Khi cạnh ngắn nằm trùng lên cạnh dài, ta đánh dấu được trên cạnh dài một đoạn bằng cạnh ngắn. Cắt bỏ phần thừa thì còn hình có 4 góc vuông và 4 cạnh bằng nhau.","en":"When the short side lies along the long side, it marks off an equal length there. Cut off the extra strip and you have 4 right angles and 4 equal sides."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3UocLuong2Drills };
})(typeof window === 'undefined' ? globalThis : window);
