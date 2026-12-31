/* Bộ luyện Toán 6 tìm chỗ nhầm và đổi một dữ kiện, phần 2: 23 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan6-tim-loi.test.js.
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan6TimLoi2Drills = [
    {
      id: "toan6-tl-phan-so", title: {"vi":"Toán 6 · Tìm chỗ nhầm, thử đổi: phân số và phép tính phân số","en":"Maths 6 · Spot the slip, try a change: fractions and fraction operations"}, goal: GOAL,
      levels: [
        lv("m6-fr-cmp", "Rút gọn và so sánh phân số", "Simplifying and comparing fractions"),
        lv("m6-fr-mixed", "Hỗn số và dấu của phân số", "Mixed numbers and signs of fractions"),
        lv("m6-fr-apply", "Dùng phân số để chia phần và tính giờ", "Fractions for sharing and time"),
        lv("m6-fo-calc", "Cộng, trừ, nhân, chia phân số", "The four operations with fractions"),
        lv("m6-fo-problems", "Hai bài toán về phân số", "The two kinds of fraction problems")
      ],
      questions: [
        q("m6-fr-cmp-tt9", "m6-fractions", 1,
          {"vi":"Khang quy đồng rồi so sánh hai phân số −3/5 và −2/3 theo ba bước trong hình. Nhận xét nào đúng?","en":"Khang compared −3/5 and −2/3 using a common denominator in three steps shown in the diagram. Which comment is right?"},
          {"vi":"Sai bước 1, vì −3/5 đổi sang mẫu 15 phải là −9/15","en":"Wrong at step 1, because −3/5 with denominator 15 is −9/15"},
          [{"vi":"Sai bước 2, vì −2/3 đổi sang mẫu 15 phải là −6/15","en":"Wrong at step 2, because −2/3 with denominator 15 is −6/15","loi":{"vi":"Nhận xét này nhân tử số với 3 thay vì nhân với 5. Con kiểm tra lại bước nhân cả tử và mẫu của từng phân số.","en":"This multiplies the numerator by 3 instead of 5. Check how both numerator and denominator were scaled."}},
            {"vi":"Sai bước 3, vì −3 bé hơn −10","en":"Wrong at step 3, because −3 is less than −10","loi":{"vi":"Nhận xét này so sánh ngược hai số nguyên âm. Con đặt −3 và −10 lên trục số rồi kiểm tra lại từ bước đầu.","en":"This compares two negative integers backwards. Check −3 and −10 on a number line, then check from step 1."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kiểm tra từng phân số xem khi nhân mẫu với một số thì tử số đã được nhân với đúng số đó chưa.","en":"Check each fraction to verify that when the denominator was multiplied, the numerator was multiplied by the same number."}}],
          {"vi":"Bước 1 nhân mẫu với 3 mà quên nhân tử; đúng phải là −3/5 = −9/15. Vì −9/15 lớn hơn −10/15 nên −3/5 lớn hơn −2/3. Kết luận của Khang tình cờ đúng, nhưng cách làm sai.","en":"Step 1 multiplied the denominator by 3 but not the numerator; −3/5 = −9/15. As −9/15 is greater than −10/15, −3/5 is greater than −2/3. Khang’s conclusion happens to be true, but the working is wrong."},
          {"loai":"day","o":[{"vi":"−3/5 = −3/15","en":"−3/5 = −3/15"},{"vi":"−2/3 = −10/15","en":"−2/3 = −10/15"},{"vi":"−3/15 lớn hơn −10/15","en":"−3/15 is greater than −10/15"}],"alt":{"vi":"Chuỗi 3 ô của Khang: ô 1 ghi −3/5 = −3/15; ô 2 ghi −2/3 = −10/15; ô 3 ghi −3/15 lớn hơn −10/15.","en":"Three-box sequence by Khang: box 1 −3/5 = −3/15; box 2 −2/3 = −10/15; box 3 −3/15 is greater than −10/15."}}),
        q("m6-fr-cmp-tt10", "m6-fractions", 3,
          {"vi":"Cho phân số 3/7. Nếu nhân cả tử số và mẫu số với 4 (được 12/28), giá trị của phân số đổi thế nào?","en":"Given the fraction 3/7, if both numerator and denominator are multiplied by 4 (making 12/28), how does its value change?"},
          {"vi":"Vẫn giữ nguyên giá trị bằng 3/7","en":"Stays the same value, equal to 3/7"},
          [{"vi":"Tăng gấp 4 lần vì nhân với 4","en":"Becomes 4 times larger because of times 4","loi":{"vi":"Cách nghĩ này chỉ thấy tử số tăng 4 lần mà quên mẫu số cũng tăng 4 lần. Con thử rút gọn phân số 12/28.","en":"This only notices the numerator grew 4 times and forgets the denominator did too. Simplify 12/28."}},
            {"vi":"Giảm đi 4 lần vì mẫu số tăng gấp 4","en":"Becomes 4 times smaller as denominator grew 4 times","loi":{"vi":"Cách nghĩ này chỉ nhìn mẫu số mà bỏ qua tử số cũng nhân 4. Con kiểm tra tích chéo 3 · 28 và 7 · 12.","en":"This looks only at the denominator. Check the cross-products 3 · 28 and 7 · 12."}},
            {"vi":"Tăng thêm 4 đơn vị vì cộng thêm phần mới","en":"Increases by 4 units with the new parts","loi":{"vi":"Cách nghĩ này nhầm phép nhân tử và mẫu với phép cộng. Con so sánh 12/28 với 1 xem nó lớn hơn hay bé hơn 1.","en":"This confuses scaling a fraction with adding 4. Check whether 12/28 is even greater than 1."}}],
          {"vi":"Theo tính chất cơ bản của phân số, nhân cả tử và mẫu với cùng một số khác 0 thì được phân số bằng phân số đã cho: 12/28 = 3/7.","en":"Multiplying both numerator and denominator by the same non-zero number keeps the fraction equal: 12/28 = 3/7."}),
        q("m6-fr-mixed-tt9", "m6-fractions", 0,
          {"vi":"Chi đổi phân số 17/5 sang hỗn số theo ba bước trong hình. Bài làm này đúng hay sai ở đâu?","en":"Chi converted 17/5 into a mixed number in three steps shown in the diagram. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì 17 : 5 được thương 2 dư 7","en":"Wrong at step 1, because 17 : 5 gives 2 remainder 7","loi":{"vi":"Nhận xét này để số dư lớn hơn số chia 5. Con kiểm tra xem 5 · 3 bằng bao nhiêu.","en":"This leaves a remainder larger than divisor 5. Check what 5 · 3 equals."}},
            {"vi":"Sai bước 2, vì thương 3 phải làm tử số mới","en":"Wrong at step 2, because the quotient 3 should be the numerator","loi":{"vi":"Nhận xét này đổi nhầm vai trò của thương và số dư khi viết hỗn số. Con đổi ngược 3 2/5 ra phân số để thử.","en":"This swaps quotient and remainder in a mixed number. Convert 3 2/5 back to a fraction to test."}},
            {"vi":"Sai bước 3, vì đổi ra hỗn số phải là 2 3/5","en":"Wrong at step 3, because the mixed number should be 2 3/5","loi":{"vi":"Nhận xét này tính nhầm 2 · 5 + 3. Con đổi ngược 2 3/5 thành phân số để so với 17/5.","en":"This miscalculates 2 · 5 + 3. Convert 2 3/5 back to a fraction and compare with 17/5."}}],
          {"vi":"Cả ba bước của Chi đều đúng: 17 : 5 = 3 (dư 2) nên 17/5 = 3 2/5. Thử ngược: (3 · 5 + 2)/5 = 17/5.","en":"All three steps are right: 17 : 5 = 3 remainder 2, so 17/5 = 3 2/5. Check back: (3 · 5 + 2)/5 = 17/5."},
          {"loai":"day","o":[{"vi":"17 : 5 = 3 (dư 2)","en":"17 : 5 = 3 (rem 2)"},{"vi":"Phần nguyên 3, dư 2/5","en":"Whole 3, fraction 2/5"},{"vi":"Kết quả: 3 2/5","en":"Result: 3 2/5"}],"alt":{"vi":"Chuỗi 3 ô của Chi: ô 1 ghi 17 : 5 = 3 (dư 2); ô 2 ghi phần nguyên 3, dư 2/5; ô 3 ghi kết quả 3 2/5.","en":"Three-box sequence by Chi: box 1 17 : 5 = 3 (rem 2); box 2 whole 3, fraction 2/5; box 3 result 3 2/5."}}),
        q("m6-fr-mixed-tt10", "m6-fractions", 2,
          {"vi":"Cho phân số −4/9. Nếu đổi dấu cả tử số và mẫu số thành 4/(−9), giá trị phân số đổi thế nào?","en":"Given the fraction −4/9, if both numerator and denominator flip signs to 4/(−9), how does its value change?"},
          {"vi":"Vẫn giữ nguyên giá trị bằng −4/9","en":"Stays the same value, equal to −4/9"},
          [{"vi":"Đổi thành phân số dương 4/9","en":"Turns into the positive fraction 4/9","loi":{"vi":"Cách nghĩ này tưởng đổi dấu cả tử và mẫu thì mất dấu trừ. Con kiểm tra xem 4/(−9) có mấy dấu trừ.","en":"This assumes flipping both signs removes the minus. Count how many minus signs 4/(−9) still has."}},
            {"vi":"Thành phân số lớn hơn −4/9 vì tử số dương","en":"Becomes greater than −4/9 since numerator is positive","loi":{"vi":"Cách nghĩ này chỉ nhìn dấu tử số mà quên dấu mẫu số. Con nhân cả tử và mẫu của −4/9 với −1.","en":"This looks only at the numerator's sign. Multiply both top and bottom of −4/9 by −1."}},
            {"vi":"Đổi thành phân số nghịch đảo −9/4","en":"Turns into the reciprocal −9/4","loi":{"vi":"Cách nghĩ này nhầm đổi dấu với đảo vị trí tử và mẫu. Con kiểm tra xem tử và mẫu có đổi chỗ không.","en":"This confuses flipping signs with swapping top and bottom. Check if 4 and 9 swapped places."}}],
          {"vi":"Nhân cả tử và mẫu của −4/9 với −1 ta được 4/(−9), nên 4/(−9) = −4/9. Giá trị phân số không thay đổi.","en":"Multiplying both numerator and denominator of −4/9 by −1 gives 4/(−9), so its value stays unchanged."}),
        q("m6-fr-apply-tt9", "m6-fractions", 2,
          {"vi":"Quang đổi 45 phút thành phân số tối giản của một giờ theo ba bước trong hình. Con đồng ý với nhận xét nào?","en":"Quang converted 45 minutes into a simplified fraction of an hour in three steps shown in the diagram. Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì 9/12 còn rút gọn được thành 3/4","en":"Wrong at step 3, because 9/12 still simplifies to 3/4"},
          [{"vi":"Sai bước 1, vì một giờ chỉ có 100 phút","en":"Wrong at step 1, because one hour has 100 minutes","loi":{"vi":"Nhận xét này nhầm đơn vị thời gian với hệ thập phân. Con kiểm tra xem 1 giờ bằng bao nhiêu phút.","en":"This confuses time units with base 10. Recall how many minutes make one hour."}},
            {"vi":"Sai bước 2, vì 45 và 60 không cùng chia hết cho 5","en":"Wrong at step 2, because 45 and 60 are not both divisible by 5","loi":{"vi":"Nhận xét này quên dấu hiệu chia hết cho 5. Con kiểm tra chữ số tận cùng của 45 và 60.","en":"This forgets the divisibility rule for 5. Check the last digits of 45 and 60."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kiểm tra lại phân số cuối cùng xem tử số và mẫu số còn ước chung nào lớn hơn 1 không.","en":"Check the final fraction to see if numerator and denominator still share a divisor greater than 1."}}],
          {"vi":"Hai bước đầu đổi 45/60 và chia cả tử, mẫu cho 5 thành 9/12 là đúng giá trị. Tuy nhiên 9 và 12 còn cùng chia hết cho 3 nên phân số tối giản phải là 3/4 giờ.","en":"Steps 1 and 2 rightly get 9/12, but 9 and 12 still share divisor 3; the simplest fraction is 3/4 of an hour."},
          {"loai":"day","o":[{"vi":"45 phút = 45/60 giờ","en":"45 min = 45/60 hour"},{"vi":"Chia tử, mẫu cho 5: 9/12","en":"Divide both by 5: 9/12"},{"vi":"Phân số tối giản: 9/12 giờ","en":"Simplest form: 9/12 hour"}],"alt":{"vi":"Chuỗi 3 ô của Quang: ô 1 ghi 45 phút = 45/60 giờ; ô 2 ghi chia tử, mẫu cho 5 được 9/12; ô 3 ghi phân số tối giản là 9/12 giờ.","en":"Three-box sequence by Quang: box 1 45 min = 45/60 hour; box 2 divide both by 5 to get 9/12; box 3 simplest form 9/12 hour."}}),
        q("m6-fr-apply-tt10", "m6-fractions", 0,
          {"vi":"Chia đều 3 chiếc bánh giống nhau cho 4 bạn, mỗi bạn được 3/4 chiếc. Nếu vẫn 3 chiếc bánh đó nhưng chia đều cho 6 bạn, phần mỗi bạn đổi thế nào?","en":"Sharing 3 identical cakes among 4 friends gives 3/4 each. If the same 3 cakes are shared among 6 friends instead, how does each share change?"},
          {"vi":"Giảm từ 3/4 chiếc xuống còn 1/2 chiếc","en":"Drops from 3/4 down to 1/2 of a cake"},
          [{"vi":"Tăng từ 3/4 chiếc lên 3/6 chiếc","en":"Rises from 3/4 up to 3/6 of a cake","loi":{"vi":"Cách nghĩ này thấy mẫu số 6 lớn hơn 4 nên tưởng phần bánh to hơn. Con so sánh 3/4 và 1/2.","en":"This sees denominator 6 is greater than 4 and assumes a larger share. Compare 3/4 and 1/2."}},
            {"vi":"Vẫn giữ nguyên 3/4 chiếc vì số bánh không đổi","en":"Stays 3/4 since the number of cakes is unchanged","loi":{"vi":"Cách nghĩ này quên số người cùng chia bánh đã tăng lên. Cùng số bánh mà nhiều người hơn thì mỗi phần ra sao?","en":"This forgets more people are sharing the same cakes. What happens to each piece when more share?"}},
            {"vi":"Giảm từ 3/4 chiếc xuống còn 1/6 chiếc","en":"Drops from 3/4 down to 1/6 of a cake","loi":{"vi":"Cách tính này chỉ chia 1 chiếc bánh cho 6 bạn thay vì 3 chiếc. Con viết phân số 3/6 rồi rút gọn.","en":"This shares only 1 cake among 6 instead of 3 cakes. Write 3/6 and simplify it."}}],
          {"vi":"Chia đều 3 chiếc bánh cho 6 bạn thì mỗi bạn được 3/6 = 1/2 chiếc. Vì 1/2 = 2/4 bé hơn 3/4 nên phần mỗi bạn giảm từ 3/4 xuống 1/2 chiếc.","en":"Sharing 3 cakes among 6 gives 3/6 = 1/2 each. Since 1/2 = 2/4 is less than 3/4, each share drops from 3/4 to 1/2."}),
        q("m6-fo-calc-tt9", "m6-fraction-ops", 3,
          {"vi":"Lộc tính tổng 1/3 + 2/5 theo ba bước trong hình. Con đồng ý với nhận xét nào?","en":"Loc added 1/3 + 2/5 in three steps shown in the diagram. Which comment do you agree with?"},
          {"vi":"Sai bước 1, vì phải quy đồng mẫu trước khi cộng","en":"Wrong at step 1, because a common denominator is needed before adding"},
          [{"vi":"Sai bước 2, vì phải nhân tử với tử, mẫu với mẫu, được 2/15","en":"Wrong at step 2, because tops and bottoms should be multiplied, giving 2/15","loi":{"vi":"Nhân tử với tử, mẫu với mẫu là quy tắc của phép tính nào?","en":"Which operation multiplies tops together and bottoms together?"}},
            {"vi":"Sai bước 3, vì 3/8 còn rút gọn được nữa","en":"Wrong at step 3, because 3/8 can still be simplified","loi":{"vi":"3 và 8 có ước chung nào lớn hơn 1 không?","en":"Do 3 and 8 share a factor greater than 1?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con so sánh kết quả 3/8 với một phân số ban đầu là 2/5 xem tổng hai số dương có thể bé hơn một số hạng không.","en":"Compare 3/8 with 2/5 to see whether the sum of two positive fractions can be smaller than one of them."}}],
          {"vi":"Bước 1 sai vì cộng tử với tử và mẫu với mẫu. Muốn cộng hai phân số khác mẫu phải quy đồng mẫu chung 15: 5/15 + 6/15 = 11/15.","en":"Step 1 wrongly added numerators and denominators directly. With common denominator 15, 5/15 + 6/15 = 11/15."},
          {"loai":"day","o":[{"vi":"= (1 + 2)/(3 + 5)","en":"= (1 + 2)/(3 + 5)"},{"vi":"= 3/8","en":"= 3/8"},{"vi":"Phân số tối giản: 3/8","en":"Simplest form: 3/8"}],"alt":{"vi":"Chuỗi 3 ô của Lộc: ô 1 ghi = (1 + 2)/(3 + 5); ô 2 ghi = 3/8; ô 3 ghi phân số tối giản là 3/8.","en":"Three-box sequence by Loc: box 1 = (1 + 2)/(3 + 5); box 2 = 3/8; box 3 simplest form 3/8."}}),
        q("m6-fo-calc-tt10", "m6-fraction-ops", 1,
          {"vi":"Phép chia (3/4) : (3/2) có kết quả bằng 1/2. Nếu đổi phép chia thành phép nhân (3/4) · (3/2), kết quả đổi thế nào?","en":"The division (3/4) : (3/2) equals 1/2. If division changes to multiplication (3/4) · (3/2), how does the result change?"},
          {"vi":"Tăng từ 1/2 lên 9/8","en":"Rises from 1/2 up to 9/8"},
          [{"vi":"Vẫn giữ nguyên 1/2 vì hai phân số không đổi","en":"Stays 1/2 since both fractions are unchanged","loi":{"vi":"Cách nghĩ này bỏ qua việc phép chia đã đổi thành phép nhân. Con nhân tử với tử, mẫu với mẫu của hai phân số.","en":"This ignores the switch from division to multiplication. Multiply numerators and denominators."}},
            {"vi":"Đổi thành 6/6 tức bằng 1","en":"Changes to 6/6, equal to 1","loi":{"vi":"Cách tính này cộng tử với tử và mẫu với mẫu thay vì nhân. Con thực hiện phép nhân phân số.","en":"This added top and bottom instead of multiplying. Use the fraction multiplication rule."}},
            {"vi":"Giảm từ 1/2 xuống 2/9","en":"Drops from 1/2 down to 2/9","loi":{"vi":"Nhân phân số thì lấy tử nhân tử, mẫu nhân mẫu, không đảo ngược. Con thử xem: nhân 3/4 với số lớn hơn 1 thì kết quả tăng hay giảm?","en":"To multiply fractions, multiply the numerators and the denominators; do not flip either one. If 3/4 is multiplied by a number greater than 1, does it grow or shrink?"}}],
          {"vi":"Khi nhân hai phân số ta nhân tử với tử và mẫu với mẫu: (3/4) · (3/2) = 9/8. So với 1/2 = 4/8, kết quả tăng lên 9/8.","en":"Multiplying numerators and denominators gives (3/4) · (3/2) = 9/8, which is greater than 1/2 = 4/8."}),
        q("m6-fo-problems-tt9", "m6-fraction-ops", 1,
          {"vi":"Lan đọc hết 2/5 cuốn sách thì còn lại 60 trang chưa đọc (giả sử). Lan tìm tổng số trang cuốn sách như hình. Con kiểm tra lại, thấy thế nào?","en":"Lan read 2/5 of a book and has 60 pages left (made-up data). Lan found the total pages in the diagram. Check it again. What do you find?"},
          {"vi":"Sai bước 3, vì 60 : (3/5) bằng 100 trang, không phải 36","en":"Wrong at step 3, because 60 : (3/5) equals 100 pages, not 36"},
          [{"vi":"Sai bước 1, vì phần còn lại là 2/5 cuốn sách","en":"Wrong at step 1, because the unread part is 2/5","loi":{"vi":"Nhận xét này nhầm phần đã đọc với phần chưa đọc. Con kiểm tra lại xem 60 trang ứng với phần nào.","en":"This mixes up the read and unread parts. Check which fraction matches the 60 pages."}},
            {"vi":"Sai bước 2, vì phải lấy 60 nhân với 3/5 mới ra tổng trang","en":"Wrong at step 2, because 60 should be multiplied by 3/5","loi":{"vi":"Nhận xét này tưởng tổng số trang nhỏ hơn số trang còn lại. Con kiểm tra xem tổng số trang phải lớn hơn hay nhỏ hơn 60.","en":"This would make total pages smaller than unread pages. Should the whole book be longer than 60 pages?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con so sánh số trang cả cuốn vừa tìm ra với 60 trang chưa đọc xem kết quả có hợp lí không.","en":"Compare the total pages found with the 60 unread pages to see if the answer makes sense."}}],
          {"vi":"Phần chưa đọc là 1 − 2/5 = 3/5 và phép tính tìm cả cuốn là 60 : (3/5) đều đúng. Bước 3 sai vì quên đảo ngược 3/5 khi chia; đúng là 60 · (5/3) = 100 trang.","en":"Steps 1 and 2 rightly set up 60 : (3/5). Step 3 forgot to invert 3/5 when dividing; 60 · (5/3) = 100 pages."},
          {"loai":"day","o":[{"vi":"Còn lại: 1 − 2/5 = 3/5","en":"Left: 1 − 2/5 = 3/5"},{"vi":"Tổng trang: 60 : (3/5)","en":"Total: 60 : (3/5)"},{"vi":"Kết quả: 36 trang","en":"Result: 36 pages"}],"alt":{"vi":"Chuỗi 3 ô của Lan: ô 1 còn lại 1 − 2/5 = 3/5; ô 2 tổng trang là 60 : (3/5); ô 3 kết quả 36 trang.","en":"Three-box sequence by Lan: box 1 left 1 − 2/5 = 3/5; box 2 total 60 : (3/5); box 3 result 36 pages."}}),
        q("m6-fo-problems-tt10", "m6-fraction-ops", 3,
          {"vi":"Một thùng chứa 48 lít nước, đã dùng 1/4 thùng (tức 12 lít). Nếu lượng đã dùng đổi thành 3/4 thùng (cùng thùng 48 lít), số lít nước đã dùng đổi thế nào?","en":"A tank holds 48 litres of water; 1/4 was used (12 litres). If the amount used changes to 3/4 of the same 48-litre tank, how does it change?"},
          {"vi":"Gấp 3 lần, tăng từ 12 lít lên 36 lít","en":"Triples, rising from 12 to 36 litres"},
          [{"vi":"Tăng thêm 3 lít, từ 12 lít lên 15 lít","en":"Rises by 3, from 12 up to 15 litres","loi":{"vi":"Cách tính này cộng tử số 3 như thể 3 lít. Con tính 3/4 của 48 lít.","en":"This adds 3 litres instead of taking 3/4 of 48. Compute 3/4 of 48 litres."}},
            {"vi":"Tăng từ 12 lít lên 24 lít","en":"Rises from 12 up to 24 litres","loi":{"vi":"Cách tính này mới lấy 2/4 (một nửa) của 48 lít. Con so sánh 3/4 với 1/4 xem gấp mấy lần.","en":"This found 2/4 (half) of 48 instead of 3/4. Compare 3/4 with 1/4."}},
            {"vi":"Giảm xuống còn 4 lít vì chia cho 3","en":"Drops to 4 litres by dividing by 3","loi":{"vi":"Cách tính này chia cho 3 thay vì nhân 3. Con kiểm tra xem 3/4 lớn hơn hay bé hơn 1/4.","en":"This divided by 3 instead of multiplying by 3. Check whether 3/4 is larger or smaller than 1/4."}}],
          {"vi":"Vì 3/4 gấp 3 lần 1/4 nên lượng nước đã dùng là 48 · (3/4) = 36 lít, gấp 3 lần 12 lít ban đầu.","en":"Since 3/4 is three times 1/4, the water used is 48 · (3/4) = 36 litres, triple the original 12 litres."})
      ]
    },
    {
      id: "toan6-tl-thap-phan-phan-tram", title: {"vi":"Toán 6 · Tìm chỗ nhầm, thử đổi: số thập phân và tỉ số phần trăm","en":"Maths 6 · Spot the slip, try a change: decimals and percentages"}, goal: GOAL,
      levels: [
        lv("m6-de-calc", "So sánh và tính với số thập phân", "Comparing and computing with decimals"),
        lv("m6-de-round", "Làm tròn và ước lượng", "Rounding and estimating"),
        lv("m6-pc-def", "Tỉ số, tỉ số phần trăm và cách đổi", "Ratios, percentages and converting"),
        lv("m6-pc-calc", "Tìm phần trăm của một số, tìm cả số", "Finding a percentage or the whole"),
        lv("m6-pc-apply", "Phần trăm khi mua bán", "Percentages when shopping")
      ],
      questions: [
        q("m6-de-calc-tt9", "m6-decimals", 0,
          {"vi":"Để tính 4,5 − (−1,2) · 0,5, Minh làm ba bước như hình. Nhận xét nào đúng?","en":"To compute 4.5 − (−1.2) · 0.5, Minh wrote three steps as shown. Which comment is right?"},
          {"vi":"Sai bước 2, vì trừ −0,6 là cộng với 0,6","en":"Wrong at step 2, because subtracting −0.6 means adding 0.6"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Rà lại quy tắc dấu ở từng phép tính với số thập phân âm xem mỗi bước đã khớp chưa.","en":"Check the sign rules in each operation with negative decimals to see if every step holds."}},
            {"vi":"Sai bước 1, vì tích hai số khác dấu phải là số dương","en":"Wrong at step 1, because a product of unlike signs should be positive","loi":{"vi":"Khi nhân hai số thập phân khác dấu, tích thu được mang dấu gì?","en":"When multiplying two decimals with opposite signs, what sign does the product have?"}},
            {"vi":"Sai bước 3, vì 4,5 − 0,6 phải bằng 4,1","en":"Wrong at step 3, because 4.5 − 0.6 should be 4.1","loi":{"vi":"Con thử lại: 4,1 cộng 0,6 có ra 4,5 không?","en":"Check it: does 4.1 plus 0.6 give 4.5?"}}],
          {"vi":"Bước 1 đúng vì (−1,2) · 0,5 = −0,6. Sang bước 2, trừ một số âm là cộng số đối của nó: 4,5 − (−0,6) = 4,5 + 0,6 = 5,1, không phải 4,5 − 0,6.","en":"Step 1 is right: (−1.2) · 0.5 = −0.6. At step 2, subtracting a negative adds its opposite: 4.5 − (−0.6) = 4.5 + 0.6 = 5.1, not 4.5 − 0.6."},
          {"loai":"day","o":[{"vi":"(−1,2)·0,5 = −0,6","en":"(−1.2)·0.5 = −0.6"},{"vi":"4,5 − 0,6","en":"4.5 − 0.6"},{"vi":"Kết quả 3,9","en":"Result 3.9"}],"alt":{"vi":"Ba bước tính của Minh: bước 1 tính (−1,2)·0,5 = −0,6, bước 2 viết 4,5 − 0,6, bước 3 ra kết quả 3,9.","en":"Minh's three steps: step 1 gives (−1.2)·0.5 = −0.6, step 2 writes 4.5 − 0.6, step 3 gets 3.9."}}),
        q("m6-de-calc-tt10", "m6-decimals", 2,
          {"vi":"Biết 3,6 : (−0,4) = −9. Nếu đổi số chia −0,4 thành −0,04 và giữ nguyên số bị chia 3,6 thì thương đổi thế nào?","en":"Given 3.6 : (−0.4) = −9. If the divisor −0.4 changes to −0.04 while 3.6 stays the same, how does the quotient change?"},
          {"vi":"Thành −90, cách 0 xa gấp 10 lần","en":"Becomes −90, ten times as far from 0"},
          [{"vi":"Thành −0,9, gần 0 hơn 10 lần","en":"Becomes −0.9, ten times closer to 0","loi":{"vi":"0,04 bé hơn 0,4. Trong 3,6 có nhiều hay ít lần 0,04 hơn?","en":"0.04 is smaller than 0.4. Does 3.6 hold more or fewer lots of 0.04?"}},
            {"vi":"Thành 90, vừa gấp 10 vừa đổi dấu","en":"Becomes 90, ten times as large with a new sign","loi":{"vi":"Cả 3,6 và −0,04 vẫn khác dấu nên thương mang dấu gì?","en":"Both 3.6 and −0.04 still have opposite signs, so what sign must the quotient have?"}},
            {"vi":"Vẫn là −9, vì 0,4 và 0,04 bằng nhau","en":"Stays −9, as 0.4 and 0.04 are equal","loi":{"vi":"0,4 là 4 phần mười. Còn 0,04 là 4 phần mấy?","en":"0.4 is 4 tenths. What is 0.04 made of?"}}],
          {"vi":"Vì 0,4 gấp 10 lần 0,04 nên 3,6 : 0,04 = 90, gấp 10 lần 3,6 : 0,4 = 9. Số bị chia và số chia vẫn khác dấu nên thương là −90.","en":"As 0.4 is 10 times 0.04, 3.6 : 0.04 = 90, which is 10 times 3.6 : 0.4 = 9. The two numbers still have unlike signs, so the quotient is −90."}),
        q("m6-de-round-tt9", "m6-decimals", 2,
          {"vi":"Chi làm tròn ba số đến hàng phần mười như bảng. Bài làm này đúng hay sai ở đâu?","en":"Chi rounded three numbers to the nearest tenth as shown. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì 9 làm 4 thành 5, rồi tròn thành −6,4","en":"Wrong in row 1, because 9 turns 4 into 5, then −6.4","loi":{"vi":"Khi làm tròn đến hàng phần mười, ta nhìn chữ số ở hàng phần trăm hay hàng phần nghìn?","en":"When rounding to tenths, do we look at the hundredths digit or the thousandths digit?"}},
            {"vi":"Sai dòng 2, vì chữ số 5 chưa đủ để tăng hàng phần mười","en":"Wrong in row 2, because a 5 is not enough to round up","loi":{"vi":"Chữ số ngay bên phải hàng làm tròn từ mấy trở lên thì tăng 1?","en":"From what digit upwards do we round the target place up by 1?"}},
            {"vi":"Sai dòng 3, vì làm tròn số âm −0,96 phải ra −0,9","en":"Wrong in row 3, because rounding −0.96 should give −0.9","loi":{"vi":"Với số âm, ta làm tròn phần số trước rồi giữ lại dấu trừ như thế nào?","en":"For a negative number, how do we round its size and keep the minus sign?"}}],
          {"vi":"Cả ba dòng đều đúng: −6,349 có chữ số phần trăm là 4 nên giữ −6,3; 12,051 có chữ số phần trăm là 5 nên tăng lên 12,1; −0,96 có chữ số phần trăm là 6 nên thành −1,0.","en":"All three rows are right: −6.349 has hundredths digit 4 so it stays −6.3; 12.051 has 5 so it rounds up to 12.1; −0.96 has 6 so it rounds to −1.0."},
          {"loai":"bang","cot":[{"vi":"Số ban đầu","en":"Original"},{"vi":"Làm tròn","en":"Rounded"}],"hang":[[{"vi":"−6,349","en":"−6.349"},{"vi":"−6,3","en":"−6.3"}],[{"vi":"12,051","en":"12.051"},{"vi":"12,1","en":"12.1"}],[{"vi":"−0,96","en":"−0.96"},{"vi":"−1,0","en":"−1.0"}]],"alt":{"vi":"Bảng Chi làm tròn đến hàng phần mười: −6,349 thành −6,3; 12,051 thành 12,1; −0,96 thành −1,0.","en":"Table of Chi's rounding to tenths: −6.349 to −6.3, 12.051 to 12.1, −0.96 to −1.0."}}),
        q("m6-de-round-tt10", "m6-decimals", 0,
          {"vi":"An ước lượng tích 4,92 · 6,85 bằng cách làm tròn mỗi thừa số đến hàng đơn vị. Nếu đổi 4,92 thành 4,48 rồi làm tròn cùng cách thì tích ước lượng đổi thế nào?","en":"An estimated 4.92 · 6.85 by rounding each factor to the nearest whole number. If 4.92 changes to 4.48 using the same method, how does the estimate change?"},
          {"vi":"Giảm đi 7 đơn vị so với ước lượng cũ","en":"Drops by 7 compared to the old estimate"},
          [{"vi":"Giữ nguyên vì 4,48 vẫn làm tròn lên thành 5","en":"Stays the same as 4.48 still rounds up to 5","loi":{"vi":"Làm tròn 4,48 đến hàng đơn vị cần xem chữ số ngay sau dấu phẩy là số mấy?","en":"To round 4.48 to the nearest whole number, which digit right after the decimal point do we check?"}},
            {"vi":"Giảm đi 1 đơn vị vì thừa số đầu giảm 1","en":"Drops by 1 because the first factor drops by 1","loi":{"vi":"Khi một thừa số giảm 1, tích sẽ giảm đi bằng đúng thừa số nào?","en":"When one factor decreases by 1, by how much does the product decrease?"}},
            {"vi":"Giảm đi 5 đơn vị vì thừa số còn lại là 5","en":"Drops by 5 because the other factor is 5","loi":{"vi":"Thừa số giữ nguyên là 6,85. Làm tròn đến hàng đơn vị thì được mấy?","en":"The unchanged factor is 6.85. What does it round to?"}}],
          {"vi":"Ban đầu 4,92 làm tròn thành 5 và 6,85 thành 7, tích ước lượng là 35. Đổi thành 4,48 thì làm tròn thành 4, tích ước lượng là 28, giảm 7 đơn vị.","en":"Originally 4.92 rounds to 5 and 6.85 to 7, giving 35. Changing to 4.48 rounds it to 4, giving 28, which is 7 less."}),
        q("m6-pc-def-tt9", "m6-percent", 3,
          {"vi":"Thảo đổi ba số sang tỉ số phần trăm trong bảng. Bài làm này đúng hay sai ở đâu?","en":"Thao converted three numbers into percentages in the table. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì 0,5 phải đổi thành 5%","en":"Wrong in row 1, because 0.5 should be 5%","loi":{"vi":"Nhận xét này chỉ nhân 0,5 với 10 thay vì 100. Con nhân 0,5 với 100 rồi viết thêm kí hiệu %.","en":"This multiplies 0.5 by 10 instead of 100. Multiply 0.5 by 100 and add the % sign."}},
            {"vi":"Sai dòng 2, vì 3/4 phải đổi thành 34%","en":"Wrong in row 2, because 3/4 should be 34%","loi":{"vi":"Nhận xét này ghép tử và mẫu thành hai chữ số. Con quy đổi 3/4 về phân số có mẫu 100.","en":"This just joins digits 3 and 4. Convert 3/4 to an equivalent fraction over 100."}},
            {"vi":"Sai dòng 3, vì 0,08 phải đổi thành 80%","en":"Wrong in row 3, because 0.08 should be 80%","loi":{"vi":"Nhận xét này dịch dấu phẩy quá một hàng. Con viết 0,08 thành phân số có mẫu 100 để kiểm tra.","en":"This shifts the decimal point too far. Write 0.08 as a fraction over 100 to check."}}],
          {"vi":"Cả ba dòng đều đúng: 0,5 = 50/100 = 50%; 3/4 = 75/100 = 75%; 0,08 = 8/100 = 8%.","en":"All three rows are right: 0.5 = 50/100 = 50%; 3/4 = 75/100 = 75%; 0.08 = 8/100 = 8%."},
          {"loai":"bang","cot":[{"vi":"Số","en":"Value"},{"vi":"Phần trăm","en":"Percent"}],"hang":[[{"vi":"0,5","en":"0.5"},"50%"],["3/4","75%"],[{"vi":"0,08","en":"0.08"},"8%"]],"alt":{"vi":"Bảng 2 cột, 3 dòng của Thảo: 0,5 ghi 50%; 3/4 ghi 75%; 0,08 ghi 8%.","en":"Two-column, three-row table by Thao: 0.5 is 50%; 3/4 is 75%; 0.08 is 8%."}}),
        q("m6-pc-def-tt10", "m6-percent", 1,
          {"vi":"Đội bóng đá 20 trận và thắng 10 trận (tỉ số thắng là 50%). Nếu đội đá thêm 5 trận nữa và thắng cả 5 trận đó, tỉ số phần trăm số trận thắng đổi thế nào?","en":"A team played 20 games and won 10 (50% wins). If they play 5 more games and win all 5, how does their win percentage change?"},
          {"vi":"Tăng từ 50% lên 60%","en":"Rises from 50% up to 60%"},
          [{"vi":"Tăng từ 50% lên 75%","en":"Rises from 50% up to 75%","loi":{"vi":"Cách tính này cộng thêm 5 vào số trận thắng mà quên tổng số trận cũng tăng thêm 5. Con tính tổng số trận mới.","en":"This adds 5 to wins but forgets total games also rose by 5. Find the new total games."}},
            {"vi":"Vẫn giữ nguyên 50% vì cả hai cùng tăng 5","en":"Stays 50% as both numbers rose by 5","loi":{"vi":"Con thử với số nhỏ: 1/2 và (1 + 5)/(2 + 5) có bằng nhau không?","en":"Try small numbers: are 1/2 and (1 + 5)/(2 + 5) equal?"}},
            {"vi":"Tăng từ 50% lên 55%","en":"Rises from 50% up to 55%","loi":{"vi":"Cách tính này cộng trực tiếp 5% vào 50%. Con chia số trận thắng mới cho tổng số trận mới.","en":"This adds 5% straight onto 50%. Divide the new wins by the new total games."}}],
          {"vi":"Sau 5 trận thắng thêm, đội có 10 + 5 = 15 trận thắng trên tổng 20 + 5 = 25 trận. Tỉ số phần trăm là (15 : 25) · 100% = 60%.","en":"After 5 more wins, the team has 15 wins out of 25 games. The win rate is (15 : 25) · 100% = 60%."}),
        q("m6-pc-calc-tt9", "m6-percent", 1,
          {"vi":"Biết 20% số học sinh của câu lạc bộ là 12 bạn. Minh tìm tổng số học sinh của câu lạc bộ như hình. Con đồng ý với nhận xét nào?","en":"20% of a club's students is 12 students. Minh found the total number of students in the diagram. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì phải chia 12 cho 20% chứ không nhân","en":"Wrong at step 2, because 12 should be divided by 20%, not multiplied"},
          [{"vi":"Sai bước 1, vì 20% phải đổi thành 20/10","en":"Wrong at step 1, because 20% should be 20/10","loi":{"vi":"Nhận xét này quên kí hiệu % nghĩa là chia cho 100. Con tự kiểm tra xem tổng số bạn phải lớn hơn hay nhỏ hơn 12.","en":"This forgets % means per 100. Check whether the club's total must be larger or smaller than 12."}},
            {"vi":"Sai bước 3, vì 12 · 1/5 phải bằng 60 bạn","en":"Wrong at step 3, because 12 · 1/5 should be 60","loi":{"vi":"Nhận xét này nhầm phép nhân 1/5 với phép chia cho 1/5. Con kiểm tra từng bước xem phép tính nào đang bị đặt ngược.","en":"This confuses multiplying by 1/5 with dividing by 1/5. Check which step used the wrong operation."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kiểm tra tính hợp lí: nếu 20% của cả câu lạc bộ đã là 12 bạn thì tổng số bạn có thể nhỏ hơn 12 không?","en":"Check reasonableness: if 20% of the club is already 12 students, can the whole club be smaller than 12?"}}],
          {"vi":"Đổi 20% = 1/5 là đúng, nhưng muốn tìm số khi biết 20% của nó là 12 phải lấy 12 : (1/5) = 60 bạn, không phải nhân 12 với 1/5.","en":"Writing 20% = 1/5 is right, but to find the whole when 20% is 12, divide 12 : (1/5) = 60 students rather than multiplying."},
          {"loai":"day","o":[{"vi":"Đổi 20% = 20/100 = 1/5","en":"20% = 20/100 = 1/5"},{"vi":"Tổng số bạn: 12 · 1/5","en":"Total: 12 · 1/5"},{"vi":"Kết quả: 2,4 bạn","en":"Result: 2.4 students"}],"alt":{"vi":"Chuỗi 3 ô của Minh: ô 1 đổi 20% = 20/100 = 1/5; ô 2 tổng số bạn là 12 · 1/5; ô 3 kết quả 2,4 bạn.","en":"Three-box sequence by Minh: box 1 20% = 20/100 = 1/5; box 2 total 12 · 1/5; box 3 result 2.4 students."}}),
        q("m6-pc-calc-tt10", "m6-percent", 3,
          {"vi":"Một thùng có 80 quả cam, trong đó 25% là cam xanh (tức 20 quả). Nếu tỉ lệ cam xanh tăng lên 50% (tổng vẫn 80 quả), số cam xanh đổi thế nào?","en":"A crate holds 80 oranges, 25% of which are green (20 oranges). If the green share doubles to 50% (still 80 total), how does the count of green oranges change?"},
          {"vi":"Tăng gấp đôi, từ 20 quả lên 40 quả","en":"Doubles, rising from 20 to 40 oranges"},
          [{"vi":"Tăng thêm 25 quả, từ 20 quả lên 45 quả","en":"Rises by 25, from 20 up to 45 oranges","loi":{"vi":"Cách tính này cộng 25% như thể là 25 quả. Con tính 50% của 80 quả xem bằng bao nhiêu.","en":"This adds 25% as if it were 25 oranges. Find 50% of 80 oranges directly."}},
            {"vi":"Tăng lên 50 quả vì tỉ lệ mới là 50%","en":"Rises to 50 oranges since the new share is 50%","loi":{"vi":"Cách nghĩ này nhầm 50% của 80 với 50% của 100. Con tính một nửa của 80 quả.","en":"This confuses 50% of 80 with 50% of 100. Find half of 80 oranges."}},
            {"vi":"Giảm một nửa, từ 20 quả xuống 10 quả","en":"Halves, dropping from 20 to 10 oranges","loi":{"vi":"Cách nghĩ này đoán ngược chiều khi tỉ lệ phần trăm tăng gấp đôi. Con tính 50% của 80.","en":"This reverses the change when the percentage doubles. Compute 50% of 80."}}],
          {"vi":"Vì 50% gấp đôi 25% và tổng số cam vẫn là 80 quả, số cam xanh là 50% · 80 = 40 quả, tăng gấp đôi so với 20 quả ban đầu.","en":"Since 50% is twice 25% of the same 80 oranges, green oranges become 50% · 80 = 40, doubling from 20."}),
        q("m6-pc-apply-tt9", "m6-percent", 0,
          {"vi":"Chiếc ba lô giá 300 nghìn đồng, giảm 20% rồi lại tăng 20% trên giá mới (giả sử). Hà tính giá cuối như hình. Con kiểm tra lại, thấy thế nào?","en":"A backpack costs 300 thousand dong, is cut by 20%, then raised by 20% on the new price (made-up data). Ha worked as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 3, vì tăng 20% của 240 là thêm 48, thành 288 nghìn","en":"Wrong at step 3, because 20% of 240 adds 48, making 288"},
          [{"vi":"Sai bước 1, vì 20% của 300 chỉ là 20 nghìn","en":"Wrong at step 1, because 20% of 300 is only 20","loi":{"vi":"Nhận xét này nhầm 20% của 300 với 20% của 100. Con tính 20/100 · 300 để kiểm tra.","en":"This confuses 20% of 300 with 20% of 100. Check 20/100 · 300."}},
            {"vi":"Sai bước 2, vì giảm 20% thì giá mới chỉ còn 60","en":"Wrong at step 2, because 20% off leaves a new price of only 60","loi":{"vi":"Giảm 20% thì phần còn phải trả là bao nhiêu phần trăm giá cũ?","en":"After 20% off, what percentage of the old price is left to pay?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con tự tính 20% của giá sau khi giảm xem có bằng đúng số tiền đã giảm lúc đầu không.","en":"Calculate 20% of the discounted price and check if it equals the first discount amount."}}],
          {"vi":"Giảm 20% của 300 là giảm 60 nghìn, còn 240 nghìn (bước 1, 2 đúng). Lần sau tăng 20% tính trên 240 nghìn nên chỉ tăng 48 nghìn, giá cuối là 288 nghìn, không về 300 nghìn.","en":"20% off 300 removes 60, leaving 240 (steps 1–2 right). Raising 240 by 20% adds only 48, giving 288 thousand dong, not 300."},
          {"loai":"day","o":[{"vi":"Giảm 20% của 300 = 60","en":"20% of 300 = 60"},{"vi":"Giá mới: 300 − 60 = 240","en":"New price: 300 − 60 = 240"},{"vi":"Tăng 20% về lại 300 nghìn","en":"Up 20% returns to 300"}],"alt":{"vi":"Chuỗi 3 ô của Hà (nghìn đồng): ô 1 giảm 20% của 300 bằng 60; ô 2 giá mới 300 − 60 = 240; ô 3 tăng 20% về lại 300 nghìn.","en":"Three-box sequence by Ha (thousands): box 1 20% of 300 = 60; box 2 new price 300 − 60 = 240; box 3 up 20% returns to 300."}}),
        q("m6-pc-apply-tt10", "m6-percent", 2,
          {"vi":"Chiếc áo giá 200 nghìn đồng đang giảm 10% nên còn 180 nghìn đồng (giả sử). Nếu cửa hàng đổi mức giảm thành 25%, số tiền phải trả đổi thế nào?","en":"A shirt priced at 200 thousand dong is 10% off, costing 180 (made-up data). If the discount changes to 25%, how does the final price change?"},
          {"vi":"Giảm thêm 30 nghìn, từ 180 xuống 150 nghìn","en":"Drops 30 more, from 180 down to 150"},
          [{"vi":"Giảm thêm 15 nghìn, từ 180 xuống 165 nghìn","en":"Drops 15 more, from 180 down to 165","loi":{"vi":"Cách tính này coi mức giảm tăng thêm 15% là giảm 15 nghìn. Con tính 25% của 200 nghìn đồng.","en":"This treats an extra 15% off as 15 thousand dong. Compute 25% of 200 thousand dong."}},
            {"vi":"Giảm xuống còn 50 nghìn đồng","en":"Drops down to 50 thousand dong","loi":{"vi":"Cách tính này lấy luôn số tiền được giảm làm giá phải trả. Con trừ số tiền giảm khỏi giá ban đầu.","en":"This gives the discount amount instead of the sale price. Subtract the discount from 200."}},
            {"vi":"Giảm thêm 25 nghìn, từ 180 xuống 155 nghìn","en":"Drops 25 more, from 180 down to 155","loi":{"vi":"Cách tính này lấy 180 trừ trực tiếp 25. Con tính lại giá sau khi giảm 25% của 200 nghìn.","en":"This subtracts 25 straight from 180. Recalculate 25% off the original 200."}}],
          {"vi":"Giảm 25% của 200 nghìn là giảm 50 nghìn, nên giá phải trả là 200 − 50 = 150 nghìn đồng, giảm thêm 30 nghìn so với 180 nghìn.","en":"25% of 200 is 50, so the new price is 200 − 50 = 150 thousand dong; 30 thousand less than 180."})
      ]
    },
    {
      id: "toan6-tl-hinh-phang-doi-xung", title: {"vi":"Toán 6 · Tìm chỗ nhầm, thử đổi: hình phẳng và tính đối xứng","en":"Maths 6 · Spot the slip, try a change: plane shapes and symmetry"}, goal: GOAL,
      levels: [
        lv("m6-sh-kinds", "Nhận biết hình theo cạnh, góc, đường chéo", "Shapes by sides, angles and diagonals"),
        lv("m6-sh-measure", "Tính diện tích các hình phẳng", "Finding areas of plane shapes"),
        lv("m6-sy-axis", "Tìm trục đối xứng", "Finding axes of symmetry"),
        lv("m6-sy-center", "Tìm tâm đối xứng", "Finding centres of symmetry"),
        lv("m6-sy-apply", "Dùng đối xứng vào cắt giấy, hoa văn", "Symmetry in paper cutting and patterns")
      ],
      questions: [
        q("m6-sh-kinds-tt9", "m6-shapes", 2,
          {"vi":"Nam ghi một tính chất đúng của ba loại tứ giác quen thuộc vào bảng. Nhận xét nào đúng?","en":"Nam listed one true property for each of three familiar quadrilaterals in the table. Which comment is right?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì hai đường chéo hình thoi không vuông góc","en":"Wrong in row 1, because a rhombus's diagonals are not perpendicular","loi":{"vi":"Nhận xét này quên tính chất đường chéo của hình thoi. Con vẽ thử một hình thoi và kiểm tra góc giữa hai đường chéo.","en":"This forgets the diagonal property of a rhombus. Sketch a rhombus and check the angle between its diagonals."}},
            {"vi":"Sai dòng 2, vì hình bình hành có bốn cạnh luôn bằng nhau","en":"Wrong in row 2, because all four sides of a parallelogram are always equal","loi":{"vi":"Nhận xét này nhầm hình bình hành nói chung với hình thoi. Con kiểm tra xem các cạnh đối có bằng nhau không.","en":"This confuses any parallelogram with a rhombus. Check whether opposite sides of a parallelogram are equal."}},
            {"vi":"Sai dòng 3, vì hình chữ nhật không có hai đường chéo bằng nhau","en":"Wrong in row 3, because a rectangle's diagonals are unequal","loi":{"vi":"Nhận xét này nhầm hình chữ nhật với hình bình hành thường. Con kiểm tra độ dài hai đường chéo hình chữ nhật.","en":"This confuses a rectangle with a general parallelogram. Check whether a rectangle's two diagonals have equal length."}}],
          {"vi":"Cả ba dòng đều đúng: hình thoi có hai đường chéo vuông góc; hình bình hành có các cạnh đối bằng nhau; hình chữ nhật có hai đường chéo bằng nhau.","en":"All three rows are right: a rhombus has perpendicular diagonals, a parallelogram has equal opposite sides, and a rectangle has equal diagonals."},
          {"loai":"bang","cot":[{"vi":"Hình","en":"Shape"},{"vi":"Tính chất","en":"Property"}],"hang":[[{"vi":"Hình thoi","en":"Rhombus"},{"vi":"Chéo vuông góc","en":"90° diagonals"}],[{"vi":"Bình hành","en":"Parallelogram"},{"vi":"Cạnh đối bằng","en":"Opposite equal"}],[{"vi":"Chữ nhật","en":"Rectangle"},{"vi":"Chéo bằng nhau","en":"Diagonals same"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng của Nam: Hình thoi ghi hai đường chéo vuông góc; Hình bình hành ghi cạnh đối bằng nhau; Hình chữ nhật ghi hai đường chéo bằng nhau.","en":"Two-column, three-row table by Nam: Rhombus perpendicular diagonals; Parallelogram opposite sides equal; Rectangle equal diagonals."}}),
        q("m6-sh-kinds-tt10", "m6-shapes", 0,
          {"vi":"Một khung gỗ hình chữ nhật dài 8 dm, rộng 6 dm có bốn góc vuông. Nếu đẩy xô lệch khung cho nghiêng đi (độ dài bốn cạnh giữ nguyên), loại hình đổi thế nào?","en":"A wooden rectangular frame (8 dm by 6 dm) has four right angles. If pushed sideways so it tilts (keeping side lengths fixed), what shape does it become?"},
          {"vi":"Từ hình chữ nhật thành hình bình hành","en":"Changes from rectangle to parallelogram"},
          [{"vi":"Từ hình chữ nhật thành hình thoi","en":"Changes from rectangle to rhombus","loi":{"vi":"Cách nghĩ này quên kiểm tra độ dài bốn cạnh. Hình thoi cần bốn cạnh có đặc điểm gì?","en":"This forgets to check the four side lengths. What must be true about all four sides of a rhombus?"}},
            {"vi":"Từ hình chữ nhật thành hình thang cân","en":"Changes from rectangle to isosceles trapezium","loi":{"vi":"Cách nghĩ này quên rằng hai cặp cạnh đối vẫn song song và bằng nhau. Con kiểm tra định nghĩa hình bình hành.","en":"This forgets both pairs of opposite sides stay parallel and equal. Recall the definition of a parallelogram."}},
            {"vi":"Vẫn là hình chữ nhật vì độ dài bốn cạnh không đổi","en":"Stays a rectangle since side lengths stay fixed","loi":{"vi":"Cách nghĩ này quên rằng các góc đã bị nghiêng, không còn vuông nữa. Hình chữ nhật cần điều kiện gì về góc?","en":"This forgets the angles tilted and are no longer right angles. What angle condition defines a rectangle?"}}],
          {"vi":"Khi đẩy nghiêng, bốn góc không còn vuông nữa nhưng hai cặp cạnh đối vẫn bằng nhau (8 dm và 6 dm) và song song, nên khung chuyển thành hình bình hành.","en":"Tilting removes the right angles while keeping opposite sides equal (8 dm and 6 dm) and parallel, turning the frame into a parallelogram."}),
        q("m6-sh-measure-tt9", "m6-shapes", 3,
          {"vi":"Tấm biển hình thoi có hai đường chéo dài 14 cm và 8 cm. Bình tính diện tích như hình. Bài làm này đúng hay sai ở đâu?","en":"A rhombus sign has diagonals 14 cm and 8 cm. Binh found its area in the diagram. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì diện tích hình thoi bằng nửa tích hai đường chéo","en":"Wrong at step 2, because the area is half the product of the diagonals"},
          [{"vi":"Sai bước 1, vì phải dùng độ dài cạnh, không dùng đường chéo","en":"Wrong at step 1, because side lengths are needed, not diagonals","loi":{"vi":"Con nhớ lại: công thức diện tích hình thoi dùng những độ dài nào?","en":"Think back: which lengths does the area formula for a rhombus use?"}},
            {"vi":"Sai bước 3, vì 14 · 8 phải bằng 102 cm²","en":"Wrong at step 3, because 14 · 8 should equal 102 cm²","loi":{"vi":"Nhận xét này nhân nhầm 4 · 8. Con kiểm tra lại công thức tính diện tích hình thoi ở từng bước.","en":"This miscalculates 4 · 8. Check the rhombus area formula across all steps."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con vẽ hình chữ nhật bao ngoài hình thoi có cạnh 14 cm và 8 cm rồi so sánh diện tích hai hình.","en":"Picture a 14 cm by 8 cm rectangle enclosing the rhombus and compare their areas."}}],
          {"vi":"Diện tích hình thoi bằng nửa tích hai đường chéo: (14 · 8) : 2 = 56 cm². Bình quên chia 2 ở bước 2 nên tính ra diện tích hình chữ nhật bao ngoài (112 cm²).","en":"A rhombus's area is half the product of its diagonals: (14 · 8) : 2 = 56 cm². Binh forgot to divide by 2 in step 2."},
          {"loai":"day","o":[{"vi":"Hai đường chéo: 14 cm, 8 cm","en":"Diagonals: 14 cm, 8 cm"},{"vi":"Diện tích: 14 · 8","en":"Area: 14 · 8"},{"vi":"Kết quả: 112 cm²","en":"Result: 112 cm²"}],"alt":{"vi":"Chuỗi 3 ô của Bình: ô 1 hai đường chéo 14 cm và 8 cm; ô 2 diện tích 14 · 8; ô 3 kết quả 112 cm².","en":"Three-box sequence by Binh: box 1 diagonals 14 cm and 8 cm; box 2 area 14 · 8; box 3 result 112 cm²."}}),
        q("m6-sh-measure-tt10", "m6-shapes", 1,
          {"vi":"Một hình vuông cạnh 4 cm có chu vi 16 cm và diện tích 16 cm². Nếu tăng cạnh hình vuông gấp đôi lên 8 cm, chu vi và diện tích đổi thế nào?","en":"A 4 cm square has perimeter 16 cm and area 16 cm². If its side doubles to 8 cm, how do its perimeter and area change?"},
          {"vi":"Chu vi gấp 2 lần (32 cm), diện tích gấp 4 lần (64 cm²)","en":"Perimeter doubles (32 cm), area quadruples (64 cm²)"},
          [{"vi":"Cả chu vi lẫn diện tích đều gấp 2 lần (32)","en":"Both perimeter and area double to 32","loi":{"vi":"Cách tính này tưởng cạnh gấp đôi thì diện tích cũng chỉ gấp đôi. Con tính trực tiếp diện tích hình vuông cạnh 8 cm.","en":"This assumes doubling the side only doubles the area. Compute the area of an 8 cm square directly."}},
            {"vi":"Cả chu vi lẫn diện tích đều gấp 4 lần (64)","en":"Both perimeter and area quadruple to 64","loi":{"vi":"Cách tính này nhân chu vi với 4 thay vì 2. Con tính tổng bốn cạnh của hình vuông cạnh 8 cm.","en":"This quadrupled the perimeter too. Add the four 8 cm sides to find the new perimeter."}},
            {"vi":"Chu vi tăng thêm 4 cm, diện tích tăng thêm 4 cm²","en":"Perimeter rises by 4 cm, area rises by 4 cm²","loi":{"vi":"Cách tính này mới cộng thêm 4 vào một cạnh. Con tính lại cả chu vi và diện tích với cạnh 8 cm.","en":"This only added 4 once. Recalculate both perimeter and area for an 8 cm side."}}],
          {"vi":"Với cạnh 8 cm: chu vi mới là 4 · 8 = 32 cm (gấp 2 lần 16 cm); diện tích mới là 8 · 8 = 64 cm² (gấp 4 lần 16 cm²).","en":"With an 8 cm side, perimeter is 4 · 8 = 32 cm (2×) and area is 8 · 8 = 64 cm² (4×)."}),
        q("m6-sy-axis-tt9", "m6-symmetry", 1,
          {"vi":"Trang ghi số trục đối xứng của ba hình phẳng quen thuộc vào bảng. Con đồng ý với nhận xét nào?","en":"Trang listed the number of axes of symmetry for three flat shapes in the table. Which comment do you agree with?"},
          {"vi":"Sai dòng 1, vì hình chữ nhật không vuông chỉ có 2 trục","en":"Wrong in row 1, because a rectangle that is not a square has only 2 axes"},
          [{"vi":"Sai dòng 2, vì tam giác đều chỉ có 1 trục đối xứng","en":"Wrong in row 2, because an equilateral triangle has 1 axis","loi":{"vi":"Nhận xét này quên rằng tam giác đều có ba đỉnh giống nhau. Con gấp thử tam giác đều qua từng đỉnh để kiểm tra.","en":"This forgets all three vertices of an equilateral triangle match. Fold through each vertex to check."}},
            {"vi":"Sai dòng 3, vì hình vuông chỉ có 2 trục giống hình chữ nhật","en":"Wrong in row 3, because a square has only 2 axes","loi":{"vi":"Nhận xét này bỏ sót hai đường chéo của hình vuông. Con thử gấp hình vuông theo cả cạnh và đường chéo.","en":"This misses a square's two diagonals. Fold a square along both midlines and diagonals to check."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con tưởng tượng gấp từng hình trong bảng theo đường chéo và đường nối trung điểm cạnh đối xem hai nửa có chồng khít không.","en":"Picture folding each shape along diagonals and midlines to see if both halves match exactly."}}],
          {"vi":"Tam giác đều có 3 trục và hình vuông có 4 trục là đúng. Hình chữ nhật không vuông chỉ có 2 trục qua trung điểm các cạnh đối; gấp theo đường chéo không chồng khít.","en":"An equilateral triangle has 3 axes and a square has 4. A non-square rectangle has only 2 axes through opposite midpoints; diagonals do not match."},
          {"loai":"bang","cot":[{"vi":"Hình phẳng","en":"Shape"},{"vi":"Số trục","en":"Axes"}],"hang":[[{"vi":"Chữ nhật","en":"Rectangle"},"4"],[{"vi":"Tam giác đều","en":"Equilateral"},"3"],[{"vi":"Hình vuông","en":"Square"},"4"]],"alt":{"vi":"Bảng 2 cột, 3 dòng số trục đối xứng Trang ghi: Hình chữ nhật 4; Tam giác đều 3; Hình vuông 4.","en":"Two-column, three-row table by Trang: Rectangle 4; Equilateral triangle 3; Square 4."}}),
        q("m6-sy-axis-tt10", "m6-symmetry", 3,
          {"vi":"Một tấm bìa hình chữ nhật dài 8 cm, rộng 5 cm có 2 trục đối xứng. Nếu cắt bớt chiều dài còn 5 cm để thành hình vuông, số trục đối xứng đổi thế nào?","en":"A rectangular card 8 cm by 5 cm has 2 axes of symmetry. If the length is cut to 5 cm to form a square, how does its number of axes change?"},
          {"vi":"Tăng từ 2 trục lên 4 trục","en":"Rises from 2 axes up to 4 axes"},
          [{"vi":"Vẫn giữ nguyên 2 trục vì vẫn có 4 góc vuông","en":"Stays at 2 axes since it still has 4 right angles","loi":{"vi":"Cách nghĩ này quên kiểm tra hai đường chéo khi bốn cạnh đã bằng nhau. Con thử gấp hình vuông theo đường chéo.","en":"This forgets to check diagonals once all four sides match. Fold a square along its diagonals."}},
            {"vi":"Tăng từ 2 trục lên vô số trục","en":"Rises from 2 axes to infinitely many","loi":{"vi":"Cách nghĩ này nhầm hình vuông với hình tròn. Con thử gấp hình vuông theo một đường bất kì qua tâm.","en":"This confuses a square with a circle. Try folding a square along a random line through its centre."}},
            {"vi":"Giảm từ 2 trục xuống 1 trục vì tấm bìa nhỏ hơn","en":"Drops from 2 axes to 1 as the card is smaller","loi":{"vi":"Cách nghĩ này tưởng kích thước nhỏ làm giảm số trục. Con đếm số trục đối xứng của một hình vuông.","en":"This assumes smaller size means fewer axes. Count the axes of symmetry of a square."}}],
          {"vi":"Hình chữ nhật không vuông có 2 trục đối xứng. Khi cắt thành hình vuông cạnh 5 cm, hai đường chéo cũng trở thành trục đối xứng nên tổng cộng có 4 trục.","en":"A non-square rectangle has 2 axes. When cut into a 5 cm square, both diagonals become axes too, giving 4 axes in total."}),
        q("m6-sy-center-tt9", "m6-symmetry", 0,
          {"vi":"Hùng phân loại ba hình xem có tâm đối xứng hay không và ghi vào bảng. Con kiểm tra lại, thấy thế nào?","en":"Hung classified three shapes by whether they have a centre of symmetry in the table. Check it again. What do you find?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì hình bình hành không có tâm đối xứng","en":"Wrong in row 1, because a parallelogram has no centre","loi":{"vi":"Nhận xét này nhầm trục đối xứng với tâm đối xứng. Con xoay hình bình hành nửa vòng quanh giao điểm hai đường chéo.","en":"This confuses axis with centre of symmetry. Rotate a parallelogram half a turn around its centre."}},
            {"vi":"Sai dòng 2, vì có 3 trục đối xứng thì phải có tâm","en":"Wrong in row 2, because 3 axes of symmetry must give a centre","loi":{"vi":"Nhận xét này tưởng có nhiều trục đối xứng thì chắc có tâm đối xứng. Con xoay tam giác đều nửa vòng xem đỉnh có trùng không.","en":"This assumes having axes guarantees a centre of symmetry. Turn an equilateral triangle half a turn to check."}},
            {"vi":"Sai dòng 3, vì hình thoi chỉ có trục, không có tâm","en":"Wrong in row 3, because a rhombus has no centre","loi":{"vi":"Nhận xét này quên rằng hình thoi cũng là một hình bình hành. Con xoay hình thoi nửa vòng quanh giao điểm hai đường chéo.","en":"This forgets a rhombus is also a parallelogram. Turn a rhombus half a turn around its centre."}}],
          {"vi":"Cả ba dòng đều đúng: hình bình hành và hình thoi xoay nửa vòng quanh giao điểm đường chéo thì trùng khít; tam giác đều xoay nửa vòng bị lộn ngược nên không có tâm.","en":"All three rows are right: a parallelogram and rhombus match themselves after a half turn; an equilateral triangle points upside down so has no centre of symmetry."},
          {"loai":"bang","cot":[{"vi":"Hình phẳng","en":"Shape"},{"vi":"Tâm đối xứng","en":"Has centre"}],"hang":[[{"vi":"Bình hành","en":"Parallelogram"},{"vi":"Có","en":"Yes"}],[{"vi":"Tam giác đều","en":"Equilateral"},{"vi":"Không","en":"No"}],[{"vi":"Hình thoi","en":"Rhombus"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng của Hùng về tâm đối xứng: Hình bình hành ghi có; Tam giác đều ghi không; Hình thoi ghi có.","en":"Two-column, three-row table by Hung on centre of symmetry: Parallelogram yes; Equilateral triangle no; Rhombus yes."}}),
        q("m6-sy-center-tt10", "m6-symmetry", 2,
          {"vi":"Chữ cái in hoa N có tâm đối xứng ở chính giữa. Nếu đổi chữ N thành chữ M (kiểu đối xứng hai bên), tính đối xứng tâm và đối xứng trục đổi thế nào?","en":"Capital letter N has a centre of symmetry in the middle. If N changes to symmetric capital M, how do centre and axis symmetry change?"},
          {"vi":"Mất tâm đối xứng nhưng có thêm trục đối xứng","en":"Loses centre of symmetry but gains an axis"},
          [{"vi":"Vẫn giữ tâm đối xứng và có thêm trục đối xứng","en":"Keeps centre of symmetry and gains an axis","loi":{"vi":"Cách nghĩ này chưa thử xoay chữ M nửa vòng. Con quay ngược đầu chữ M xem có còn là chữ M không.","en":"This skips turning M upside down. Rotate letter M half a turn to see if it stays M."}},
            {"vi":"Không có cả tâm đối xứng lẫn trục đối xứng","en":"Has neither centre nor axis of symmetry","loi":{"vi":"Cách nghĩ này quên gấp dọc chữ M ở chính giữa. Con tưởng tượng gấp đôi chữ M theo đường thẳng đứng.","en":"This forgets folding M down the middle. Picture folding M vertically in half."}},
            {"vi":"Vẫn chỉ có tâm đối xứng như chữ N","en":"Still has only a centre of symmetry like N","loi":{"vi":"Cách nghĩ này tưởng hai chữ có tính đối xứng giống nhau. Con thử cả phép xoay nửa vòng và phép gấp đôi với chữ M.","en":"This assumes both letters share the same symmetry. Test both half-turn and vertical fold on M."}}],
          {"vi":"Chữ N có tâm đối xứng, không có trục. Đổi sang chữ M, xoay nửa vòng thành chữ W nên mất tâm, còn gấp theo trục dọc ở giữa chồng khít nên có trục đối xứng.","en":"N has centre symmetry only. M turns into W upside down so loses centre symmetry, but matches across a vertical fold so gains an axis of symmetry."}),
        q("m6-sy-apply-tt9", "m6-symmetry", 2,
          {"vi":"Muốn cắt nhanh một hình trái tim cân đối hai bên, Lan làm ba bước như hình. Nhận xét nào đúng?","en":"To cut a balanced heart quickly, Lan followed three steps in the diagram. Which comment is right?"},
          {"vi":"Sai bước 2, vì nửa trái tim phải vẽ sát mép gấp","en":"Wrong at step 2, because the half heart must be drawn along the fold"},
          [{"vi":"Sai bước 1, vì muốn đối xứng phải gấp làm tư","en":"Wrong at step 1, because symmetry needs folding into quarters","loi":{"vi":"Nhận xét này quên hình trái tim chỉ có một trục đối xứng. Con tưởng tượng đặt nét vẽ ở mép mở rồi mở giấy ra.","en":"This forgets a heart has just one axis of symmetry. Picture drawing on the open edge and unfolding."}},
            {"vi":"Sai bước 3, vì phải mở giấy ra trước rồi mới cắt","en":"Wrong at step 3, because the paper must be unfolded before cutting","loi":{"vi":"Cắt lúc giấy còn gấp đôi thì hai nửa có giống hệt nhau không?","en":"If you cut while the paper is folded, will both halves match exactly?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con lấy nháp tưởng tượng gấp đôi rồi làm đúng theo từng bước xem khi mở giấy sẽ được mấy mảnh.","en":"Picture folding a sheet in half and following each box to see how many pieces you get upon unfolding."}}],
          {"vi":"Bước 1 gấp đôi giấy là đúng. Bước 2 vẽ nửa trái tim sát mép mở sẽ cắt rời thành hai nửa tách biệt khi mở ra; đúng phải vẽ sát đường gấp.","en":"Step 1 folding in half is right. Step 2 drawing on the open edge cuts two separate halves; you must draw along the folded edge."},
          {"loai":"day","o":[{"vi":"Gấp đôi tờ giấy ngay ngắn","en":"Fold the paper neatly in half"},{"vi":"Vẽ nửa trái tim sát mép mở","en":"Draw half heart on open edge"},{"vi":"Cắt theo nét rồi mở giấy","en":"Cut the line and unfold"}],"alt":{"vi":"Chuỗi 3 ô của Lan: ô 1 gấp đôi tờ giấy ngay ngắn; ô 2 vẽ nửa trái tim sát mép mở; ô 3 cắt theo nét rồi mở giấy.","en":"Three-box sequence by Lan: box 1 fold paper neatly in half; box 2 draw half heart on open edge; box 3 cut line and unfold."}}),
        q("m6-sy-apply-tt10", "m6-symmetry", 0,
          {"vi":"Một tấm thiệp hình vuông có 4 chấm tròn giống nhau ở bốn góc nên có cả 4 trục và 1 tâm đối xứng. Nếu tô đỏ đúng 1 chấm góc (3 chấm kia giữ nguyên màu trắng), tính đối xứng đổi thế nào?","en":"A square card has 4 identical white dots at its four corners, giving 4 axes and 1 centre of symmetry. If 1 corner dot is painted red (3 stay white), how does its symmetry change?"},
          {"vi":"Còn đúng 1 trục đối xứng và mất tâm đối xứng","en":"Only 1 axis remains and centre symmetry is lost"},
          [{"vi":"Mất sạch cả trục đối xứng lẫn tâm đối xứng","en":"Loses all axes and centre of symmetry","loi":{"vi":"Cách nghĩ này quên kiểm tra đường chéo đi qua chính chấm màu đỏ. Con thử gấp tấm thiệp theo đường chéo đó.","en":"This forgets the diagonal passing through the red dot. Fold the card along that diagonal to check."}},
            {"vi":"Vẫn còn đủ 4 trục và tâm đối xứng như cũ","en":"Still keeps all 4 axes and centre symmetry","loi":{"vi":"Cách nghĩ này bỏ qua màu sắc đã thay đổi ở một góc. Khi xoay nửa vòng, chấm đỏ chuyển sang góc nào?","en":"This ignores the new red colour on one corner. After a half turn, where does the red dot go?"}},
            {"vi":"Còn 2 trục đối xứng và vẫn còn tâm đối xứng","en":"Keeps 2 axes and still has centre symmetry","loi":{"vi":"Cách nghĩ này chưa kiểm tra vị trí chấm đỏ sau khi xoay nửa vòng. Con xoay thử tấm thiệp 180 độ.","en":"This skips checking the red dot after a half turn. Rotate the card 180 degrees to test."}}],
          {"vi":"Chỉ còn đường chéo đi qua chấm đỏ giữ cho hai nửa trùng màu nên còn đúng 1 trục đối xứng. Xoay nửa vòng đưa chấm đỏ sang góc trắng đối diện nên mất tâm đối xứng.","en":"Only the diagonal through the red dot keeps colours matching, leaving 1 axis. A half turn moves the red dot onto a white corner, so centre symmetry is lost."})
      ]
    },
    {
      id: "toan6-tl-doan-thang-goc", title: {"vi":"Toán 6 · Tìm chỗ nhầm, thử đổi: điểm, đường thẳng và góc","en":"Maths 6 · Spot the slip, try a change: points, lines and angles"}, goal: GOAL,
      levels: [
        lv("m6-li-objects", "Điểm, đường thẳng và tia", "Points, lines and rays"),
        lv("m6-li-segments", "Độ dài đoạn thẳng và trung điểm", "Segment lengths and midpoints"),
        lv("m6-an-kinds", "Góc nhọn, góc vuông, góc tù, góc bẹt", "Acute, right, obtuse and straight angles"),
        lv("m6-an-measure", "Đo góc và tính số đo góc", "Measuring and finding angles")
      ],
      questions: [
        q("m6-li-objects-tt9", "m6-lines", 3,
          {"vi":"P, Q, R theo thứ tự nằm trên một đường thẳng. Hùng ghi: (1) đường thẳng PQ // QR; (2) Q nằm giữa P, R; (3) tia QP, QR đối nhau. Con kiểm tra lại, thấy thế nào?","en":"P, Q, R lie in order on one line. Hung wrote: (1) line PQ // line QR; (2) Q is between P and R; (3) rays QP and QR are opposite. Check it again. What do you find?"},
          {"vi":"Sai ý 1, vì đường thẳng PQ và đường thẳng QR trùng nhau","en":"Wrong at point 1, because lines PQ and QR are the same line"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Kiểm tra lại định nghĩa đường thẳng song song, điểm nằm giữa và hai tia đối nhau trên cùng đường thẳng.","en":"Review the definitions of parallel lines, a point between two points, and opposite rays on one line."}},
            {"vi":"Sai ý 2, vì Q chỉ nằm giữa khi cách đều P, R","en":"Wrong at point 2, because Q is only between them if it is the midpoint","loi":{"vi":"Điểm nằm giữa hai điểm có bắt buộc phải là trung điểm không?","en":"Does a point between two points have to be the midpoint?"}},
            {"vi":"Sai ý 3, vì hai tia đối nhau phải là PQ và QR","en":"Wrong at point 3, because opposite rays must be PQ and QR","loi":{"vi":"Hai tia đối nhau cần có chung điểm nào làm gốc?","en":"What point must two opposite rays share as their starting point?"}}],
          {"vi":"Ba điểm cùng nằm trên một đường thẳng nên đường thẳng PQ và đường thẳng QR trùng nhau, không song song. Ý 2 và ý 3 đều đúng.","en":"The three points lie on one line, so line PQ and line QR are the same line, not parallel. Points 2 and 3 are both right."}),
        q("m6-li-objects-tt10", "m6-lines", 1,
          {"vi":"Ba điểm E, F, G không thẳng hàng, ta kẻ được 3 đường thẳng phân biệt đi qua từng cặp điểm. Nếu dịch điểm G vào đúng đường thẳng EF thì số đường thẳng phân biệt đổi thế nào?","en":"Three non-collinear points E, F, G determine 3 distinct lines in pairs. If G moves onto line EF, how does the number of distinct lines change?"},
          {"vi":"Giảm từ 3 xuống còn 1 đường thẳng","en":"Drops from 3 down to 1 distinct line"},
          [{"vi":"Vẫn là 3 đường thẳng EF, FG và EG","en":"Stays 3 lines: EF, FG and EG","loi":{"vi":"Khi ba điểm cùng nằm trên một đường thẳng, các đường EF, FG, EG có khác nhau không?","en":"When all three points lie on one line, are lines EF, FG, and EG different lines?"}},
            {"vi":"Giảm từ 3 xuống còn 2 đường thẳng","en":"Drops from 3 down to 2 distinct lines","loi":{"vi":"Qua hai điểm phân biệt kẻ được bao nhiêu đường thẳng? Khi G thuộc EF thì FG và EF thế nào?","en":"How many lines pass through two distinct points? If G is on EF, how does FG compare to EF?"}},
            {"vi":"Tăng lên thành 4 đường thẳng đi qua G","en":"Rises to 4 lines passing through G","loi":{"vi":"Đưa G vào đường thẳng có sẵn làm tạo thêm hay gộp bớt đường thẳng?","en":"Does moving G onto an existing line create extra lines or merge them?"}}],
          {"vi":"Khi G nằm trên đường thẳng EF, cả ba điểm E, F, G cùng thuộc một đường thẳng duy nhất. Ba tên gọi EF, FG, EG chỉ cùng một đường thẳng nên chỉ còn 1 đường thẳng phân biệt.","en":"When G lies on line EF, all three points belong to one single line. Names EF, FG, and EG refer to that same line, leaving 1 distinct line."}),
        q("m6-li-segments-tt9", "m6-lines", 1,
          {"vi":"Cho đoạn HK = 14 cm, điểm I nằm giữa H và K với HI = 6 cm, M là trung điểm IK. Tính HM, Vy làm như hình. Nhận xét nào đúng?","en":"Segment HK = 14 cm, I lies between H and K with HI = 6 cm, and M is the midpoint of IK. To find HM, Vy wrote the steps shown. Which comment is right?"},
          {"vi":"Sai bước 3, vì I nằm giữa H và M nên phải cộng","en":"Wrong at step 3, because I lies between H and M, so you add"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Thử vẽ nhanh bốn điểm H, I, M, K theo thứ tự trên đoạn thẳng rồi kiểm lại từng phép tính.","en":"Sketch points H, I, M, K in order along the segment and check each calculation."}},
            {"vi":"Sai bước 1, vì phải cộng 14 với 6 để tìm IK","en":"Wrong at step 1, because 14 and 6 should be added to find IK","loi":{"vi":"Khi I nằm giữa H và K, đoạn HK bằng tổng hay hiệu của HI và IK?","en":"When I lies between H and K, is HK the sum or difference of HI and IK?"}},
            {"vi":"Sai bước 2, vì trung điểm M chia HK chứ không chia IK","en":"Wrong at step 2, because M bisects HK, not IK","loi":{"vi":"Đọc lại đề xem M là trung điểm của đoạn thẳng nào.","en":"Re-read the problem to see which segment M is the midpoint of."}}],
          {"vi":"Thứ tự điểm là H, I, M, K. Bước 1 và 2 tìm đúng IK = 8 cm, IM = 4 cm. Vì I nằm giữa H và M nên HM = HI + IM = 10 cm.","en":"The points lie in order H, I, M, K. Steps 1 and 2 rightly find IK = 8 cm and IM = 4 cm. Because I lies between H and M, HM = HI + IM = 10 cm, not 6 − 4."},
          {"loai":"day","o":[{"vi":"IK = 14−6 = 8 cm","en":"IK = 14−6 = 8 cm"},{"vi":"IM = 8:2 = 4 cm","en":"IM = 8:2 = 4 cm"},{"vi":"HM = 6−4 = 2 cm","en":"HM = 6−4 = 2 cm"}],"alt":{"vi":"Ba bước tính của Vy: bước 1 IK = 14 − 6 = 8 cm, bước 2 IM = 8 : 2 = 4 cm, bước 3 HM = 6 − 4 = 2 cm.","en":"Vy's three steps: step 1 IK = 14 − 6 = 8 cm, step 2 IM = 8 : 2 = 4 cm, step 3 HM = 6 − 4 = 2 cm."}}),
        q("m6-li-segments-tt10", "m6-lines", 3,
          {"vi":"M là trung điểm của đoạn thẳng AB dài 10 cm. Nếu giữ nguyên điểm A và kéo dài đoạn AB về phía B thêm 4 cm thành đoạn AC thì trung điểm mới của AC nằm ở đâu so với M?","en":"M is the midpoint of segment AB of length 10 cm. If A stays fixed and AB is extended past B by 4 cm to form AC, where is the new midpoint of AC relative to M?"},
          {"vi":"Dịch về phía C thêm 2 cm so với M","en":"Shifted 2 cm towards C from M"},
          [{"vi":"Dịch về phía C thêm 4 cm so với M","en":"Shifted 4 cm towards C from M","loi":{"vi":"Tìm khoảng cách từ A tới trung điểm mới rồi so với khoảng cách AM ban đầu.","en":"Find the distance from A to the new midpoint and compare it with AM."}},
            {"vi":"Vẫn nằm nguyên tại điểm M như ban đầu","en":"Stays at point M as before","loi":{"vi":"Khi cả đoạn thẳng dài thêm, điểm chính giữa của nó có đứng yên được không?","en":"When a segment grows longer at one end, can its centre stay in the same spot?"}},
            {"vi":"Dịch về phía A thêm 2 cm so với M","en":"Shifted 2 cm towards A from M","loi":{"vi":"Đoạn thẳng kéo dài về phía nào thì điểm chính giữa dịch về phía đó?","en":"Which way does the centre move when you extend the segment past B?"}}],
          {"vi":"Ban đầu AM = 5 cm. Đoạn AC dài 14 cm nên trung điểm mới cách A đúng 7 cm. So với M, trung điểm mới dịch về phía C thêm 2 cm.","en":"Initially AM = 5 cm. Segment AC is 14 cm long, so its midpoint is 7 cm from A, which is 2 cm further towards C than M."}),
        q("m6-an-kinds-tt9", "m6-angles", 0,
          {"vi":"Long phân loại bốn góc vào bảng. Con đồng ý với nhận xét nào?","en":"Long classified four angles in the table. Which comment do you agree with?"},
          {"vi":"Sai dòng 2, vì góc 90° là góc vuông, không phải tù","en":"Wrong in row 2, because 90° is a right angle, not obtuse"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Rà lại mốc số đo của từng loại góc: nhọn, vuông, tù và bẹt.","en":"Check the degree boundaries for acute, right, obtuse, and straight angles."}},
            {"vi":"Sai dòng 1, vì góc 88° sát 90° nên là góc vuông","en":"Wrong in row 1, because 88° is so close to 90° that it is a right angle","loi":{"vi":"Góc vuông có số đo chính xác bằng bao nhiêu độ?","en":"What exact degree measure defines a right angle?"}},
            {"vi":"Sai dòng 4, vì góc 180° cũng thuộc loại góc tù","en":"Wrong in row 4, because 180° is also an obtuse angle","loi":{"vi":"Góc tù có số đo nằm trong khoảng nào so với 90° và 180°?","en":"Between which two degree values must an obtuse angle lie?"}}],
          {"vi":"Góc 90° là góc vuông. Góc tù phải lớn hơn 90° và nhỏ hơn 180°. Ba dòng 1, 3, 4 Long đều xếp đúng loại.","en":"A 90° angle is a right angle. An obtuse angle must be greater than 90° and less than 180°. Rows 1, 3, and 4 are classified rightly."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Measure"},{"vi":"Loại góc","en":"Type"}],"hang":[["88°",{"vi":"Góc nhọn","en":"Acute"}],["90°",{"vi":"Góc tù","en":"Obtuse"}],["135°",{"vi":"Góc tù","en":"Obtuse"}],["180°",{"vi":"Góc bẹt","en":"Straight"}]],"alt":{"vi":"Bảng phân loại góc của Long: 88° góc nhọn, 90° góc tù, 135° góc tù, 180° góc bẹt.","en":"Long's angle table: 88° acute, 90° obtuse, 135° obtuse, 180° straight."}}),
        q("m6-an-kinds-tt10", "m6-angles", 2,
          {"vi":"Góc xOy có số đo 75°. Nếu xoay tia Oy mở rộng thêm đúng 15° thì loại góc của xOy thay đổi thế nào?","en":"Angle xOy measures 75°. If ray Oy opens wider by exactly 15°, how does the angle type change?"},
          {"vi":"Từ góc nhọn chuyển thành góc vuông","en":"From acute to a right angle"},
          [{"vi":"Từ góc nhọn chuyển thành góc tù","en":"From acute to an obtuse angle","loi":{"vi":"Thử cộng số đo mới rồi so sánh với mốc 90°.","en":"Find the new angle measure and compare it with 90°."}},
            {"vi":"Vẫn là góc nhọn vì mở thêm chưa nhiều","en":"Stays acute since 15° is quite small","loi":{"vi":"Khi góc đạt đúng 90° thì gọi là góc gì?","en":"What do we call an angle that measures exactly 90°?"}},
            {"vi":"Từ góc vuông chuyển thành góc tù","en":"From a right angle to an obtuse angle","loi":{"vi":"Ban đầu góc 75° nhỏ hơn 90° nên thuộc loại góc nào?","en":"Since 75° is less than 90°, what type of angle was it at the start?"}}],
          {"vi":"Ban đầu 75° là góc nhọn. Mở rộng thêm 15° được 75° + 15° = 90°, đúng bằng góc vuông.","en":"Initially 75° is acute. Opening it by 15° gives 75° + 15° = 90°, which is a right angle."}),
        q("m6-an-measure-tt9", "m6-angles", 2,
          {"vi":"Đồng hồ chỉ đúng 5 giờ. Tính góc nhỏ giữa hai kim, Nga viết: (1) Mỗi khoảng số là 30°; (2) Từ 12 đến 5 có 5 khoảng; (3) Góc là 30° + 5° = 35°. Con kiểm tra lại, thấy thế nào?","en":"The clock shows 5:00. To find the smaller angle between the hands, Nga wrote: (1) Each hour space is 30°; (2) From 12 to 5 is 5 spaces; (3) The angle is 30° + 5° = 35°. Check it again. What do you find?"},
          {"vi":"Sai bước 3, vì phải nhân số khoảng với 30°","en":"Wrong at step 3, because the number of spaces must be multiplied by 30°"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Thử đối chiếu từng bước của Nga với hình chiếc đồng hồ đang mở rộng hơn góc vuông.","en":"Compare each of Nga's steps with the clock face where the hands open wider than a right angle."}},
            {"vi":"Sai bước 1, vì mỗi khoảng giữa hai số là 15°","en":"Wrong at step 1, because each hour space is 15°","loi":{"vi":"Cả vòng tròn 360° chia đều thành 12 khoảng thì mỗi khoảng bằng bao nhiêu độ?","en":"When a full 360° circle is split into 12 equal hour spaces, how many degrees is each?"}},
            {"vi":"Sai bước 2, vì từ số 12 đến số 5 chỉ có 4 khoảng","en":"Wrong at step 2, because from 12 to 5 is only 4 spaces","loi":{"vi":"Đếm số khe trên mặt đồng hồ từ vạch 12 đến vạch 5.","en":"Count the spaces around the clock face from 12 to 5."}}],
          {"vi":"Bước 1 và 2 đúng: mỗi khoảng ứng với 30° và có 5 khoảng. Sang bước 3 phải nhân 5 · 30° = 150°, không phải cộng 30° + 5°.","en":"Steps 1 and 2 are right: each hour space is 30° and there are 5 spaces. Step 3 must multiply 5 · 30° = 150°, not add 30° + 5°."},
          {"loai":"dong-ho","mat":[{"gio":5,"phut":0,"nhan":{"vi":"5 giờ","en":"5:00"}}],"alt":{"vi":"Mặt đồng hồ kim chỉ đúng 5 giờ, kim phút ở số 12 và kim giờ ở số 5.","en":"Analogue clock showing 5:00, with the minute hand on 12 and the hour hand on 5."}}),
        q("m6-an-measure-tt10", "m6-angles", 0,
          {"vi":"Tia Oz nằm giữa hai cạnh góc xOy, biết góc xOz = 40° và góc zOy = 65°. Nếu xoay tia Oz gần về phía Ox thêm 10° mà giữ nguyên hai tia Ox, Oy thì góc xOy đổi thế nào?","en":"Ray Oz lies between the sides of angle xOy, with xOz = 40° and zOy = 65°. If Oz turns 10° closer to Ox while Ox and Oy stay fixed, how does angle xOy change?"},
          {"vi":"Không đổi vì hai cạnh Ox, Oy giữ nguyên","en":"Unchanged because sides Ox and Oy stay fixed"},
          [{"vi":"Giảm đi 10° vì góc xOz bị thu hẹp lại","en":"Drops by 10° because angle xOz gets smaller","loi":{"vi":"Khi xoay tia Oz, một góc nhỏ giảm 10° thì góc nhỏ còn lại thay đổi thế nào?","en":"As Oz turns, one smaller angle loses 10°; what happens to the other smaller angle?"}},
            {"vi":"Tăng thêm 10° vì góc zOy mở rộng thêm","en":"Rises by 10° because angle zOy opens wider","loi":{"vi":"Góc xOy được tạo bởi hai cạnh nào? Hai cạnh đó có dịch chuyển không?","en":"Which two rays form angle xOy, and did either of them move?"}},
            {"vi":"Giảm đi 20° vì cả hai góc nhỏ đều đổi","en":"Drops by 20° because both inner angles change","loi":{"vi":"Thử tính số đo hai góc mới rồi cộng lại xem tổng có đổi không.","en":"Find the two new inner angles and add them to check their sum."}}],
          {"vi":"Hai cạnh Ox và Oy đứng yên nên góc xOy giữ nguyên. Khi góc xOz giảm 10° còn 30° thì góc zOy tăng 10° lên 75°, tổng vẫn là 105°.","en":"Rays Ox and Oy do not move, so angle xOy stays unchanged. As xOz drops to 30°, zOy rises to 75°, keeping the total at 105°."})
      ]
    },
    {
      id: "toan6-tl-du-lieu-xac-suat", title: {"vi":"Toán 6 · Tìm chỗ nhầm, thử đổi: dữ liệu và xác suất thực nghiệm","en":"Maths 6 · Spot the slip, try a change: data and experimental probability"}, goal: GOAL,
      levels: [
        lv("m6-da-collect", "Thu thập và kiểm tra dữ liệu", "Collecting and checking data"),
        lv("m6-da-charts", "Đọc biểu đồ tranh, cột và cột kép", "Reading pictographs and bar charts"),
        lv("m6-ch-outcomes", "Kết quả có thể và sự kiện", "Possible outcomes and events"),
        lv("m6-ch-experimental", "Tính xác suất thực nghiệm", "Finding experimental probability")
      ],
      questions: [
        q("m6-da-collect-tt9", "m6-data", 3,
          {"vi":"Lớp 6D có 35 bạn, mỗi bạn chọn một câu lạc bộ. Thư ghi: (1) Số bạn là số liệu; (2) Cả bảng có 34 bạn; (3) Bạn còn thiếu chắc chắn chọn Bơi. Con đồng ý với nhận xét nào?","en":"Class 6D has 35 students, each choosing one club. Thu wrote: (1) Student counts are numerical data; (2) The table totals 34; (3) The missing student surely chose Swim. Which comment do you agree with?"},
          {"vi":"Sai ý 3, vì bảng không cho biết bạn thiếu chọn gì","en":"Wrong at point 3, because the table does not show the missing choice"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Đọc kĩ từng nhận xét của Thư xem bước nào rút ra kết luận vượt quá dữ liệu trong bảng.","en":"Check each of Thu's statements to see whether any conclusion goes beyond what the table shows."}},
            {"vi":"Sai ý 1, vì số liệu phải có đơn vị đo như mét, giây","en":"Wrong at point 1, because numerical data needs units like metres or seconds","loi":{"vi":"Số liệu là dữ liệu dạng số. \"11 bạn\" có phải là số không?","en":"Numerical data is data given as numbers. Is “11 students” a number?"}},
            {"vi":"Sai ý 2, vì cộng bốn dòng được đúng 35 bạn","en":"Wrong at point 2, because the four rows add up to exactly 35","loi":{"vi":"Thử cộng lại bốn số ở cột bên phải của bảng.","en":"Add up the four numbers in the right-hand column of the table."}}],
          {"vi":"Ý 1 và 2 đúng: tổng bảng là 34 nên thiếu 1 bạn. Bảng không cho biết bạn đó chọn gì, nên ý 3 chỉ là đoán.","en":"Points 1 and 2 are right: the table totals 34, so 1 student is missing. It does not show that student’s choice, so point 3 is only a guess."},
          {"loai":"bang","cot":[{"vi":"Câu lạc bộ","en":"Club"},{"vi":"Số bạn","en":"Count"}],"hang":[[{"vi":"Cờ vua","en":"Chess"},"11"],[{"vi":"Bơi","en":"Swim"},"8"],[{"vi":"Vẽ","en":"Art"},"9"],[{"vi":"Đàn","en":"Music"},"6"]],"alt":{"vi":"Bảng đăng kí câu lạc bộ lớp 6D: Cờ vua 11, Bơi 8, Vẽ 9, Đàn 6.","en":"Table of Class 6D club choices: Chess 11, Swim 8, Art 9, Music 6."}}),
        q("m6-da-collect-tt10", "m6-data", 1,
          {"vi":"Bảng ghi khối lượng cặp sách của 28 bạn lớp 6E bằng số ki-lô-gam. Nếu đổi sang chỉ ghi \"nhẹ\", \"vừa\", \"nặng\" thì loại dữ liệu đổi thế nào?","en":"A table gives the masses of 28 schoolbags in Class 6E in kilograms. If it records only “light”, “medium” or “heavy” instead, how does the type of data change?"},
          {"vi":"Từ số liệu thành dữ liệu không phải số","en":"From numerical to non-numerical data"},
          [{"vi":"Vẫn là số liệu vì vẫn có 28 chiếc cặp","en":"Still numerical, as there are still 28 bags","loi":{"vi":"Các giá trị mới ghi vào bảng là con số hay là từ ngữ phân loại?","en":"Are the new entries recorded in the table numbers or category words?"}},
            {"vi":"Không còn là dữ liệu vì đã mất các con số","en":"No longer data, as the numbers are gone","loi":{"vi":"Dữ liệu bằng chữ như mức độ hay sở thích có dùng trong thống kê không?","en":"Can word categories such as levels or preferences still be statistical data?"}},
            {"vi":"Từ dữ liệu không phải số thành số liệu","en":"From non-numerical to numerical data","loi":{"vi":"Ban đầu bảng ghi số ki-lô-gam là loại dữ liệu gì?","en":"What kind of data were the original kilogram measurements?"}}],
          {"vi":"Số ki-lô-gam là số liệu. Các từ \"nhẹ\", \"vừa\", \"nặng\" là dữ liệu không phải số.","en":"Kilogram values are numerical data. The words “light”, “medium” and “heavy” are non-numerical data."}),
        q("m6-da-charts-tt9", "m6-data", 1,
          {"vi":"Biểu đồ ghi số huy chương lớp 6A trong bốn kì (giả sử). Nam nêu: (1) Kì 3 nhiều nhất: 12; (2) Kì 2 ít hơn kì 4 là 2; (3) Tổng bốn kì là 34. Con kiểm tra lại, thấy thế nào?","en":"The bar chart shows medals won by Class 6A in four terms (made-up data). Nam stated: (1) Term 3 is highest at 12; (2) Term 2 has 2 fewer than Term 4; (3) All four terms total 34. Check it again. What do you find?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai ý 1, vì kì 4 mới đạt nhiều huy chương nhất","en":"Wrong at point 1, because Term 4 has the most medals","loi":{"vi":"Nhìn chiều cao bốn cột trên biểu đồ xem cột nào cao nhất.","en":"Compare the heights of all four bars to see which one is tallest."}},
            {"vi":"Sai ý 2, vì kì 2 ít hơn kì 4 đúng 4 huy chương","en":"Wrong at point 2, because Term 2 has 4 fewer than Term 4","loi":{"vi":"Đọc số trên đỉnh cột Kì 2 và cột Kì 4 rồi so độ chênh lệch.","en":"Read the values for Term 2 and Term 4 and find their difference."}},
            {"vi":"Sai ý 3, vì tổng bốn kì chỉ là 32 huy chương","en":"Wrong at point 3, because the four terms total only 32","loi":{"vi":"Cộng lại giá trị của cả bốn cột trên biểu đồ.","en":"Add the values of all four bars together again."}}],
          {"vi":"Bốn cột là 8, 6, 12, 8. Kì 3 cao nhất (12), Kì 2 ít hơn Kì 4 đúng 2, tổng là 34. Cả ba ý đều đúng.","en":"The bars show 8, 6, 12, and 8. Term 3 is highest at 12, Term 2 (6) is 2 less than Term 4 (8), and the total is 34. All three notes are right."},
          {"loai":"cot","donVi":{"vi":"huy chương","en":"medals"},"vach":2,"cot":[{"nhan":{"vi":"Kì 1","en":"Term 1"},"so":8},{"nhan":{"vi":"Kì 2","en":"Term 2"},"so":6},{"nhan":{"vi":"Kì 3","en":"Term 3"},"so":12},{"nhan":{"vi":"Kì 4","en":"Term 4"},"so":8}],"alt":{"vi":"Biểu đồ cột số huy chương bốn kì của lớp 6A: Kì 1 là 8, Kì 2 là 6, Kì 3 là 12, Kì 4 là 8.","en":"Bar chart of Class 6A medals: Term 1 is 8, Term 2 is 6, Term 3 is 12, Term 4 is 8."}}),
        q("m6-da-charts-tt10", "m6-data", 3,
          {"vi":"Biểu đồ tranh ghi số vở ba tổ góp, mỗi hình ứng với 5 quyển (giả sử). Nếu đổi thành mỗi hình ứng với 10 quyển mà giữ nguyên số vở thật thì số hình cần vẽ đổi thế nào?","en":"The pictogram shows notebooks donated by three groups, with each symbol representing 5 notebooks (made-up data). If each symbol changes to 10 notebooks while actual totals stay the same, how does the number of symbols change?"},
          {"vi":"Mỗi tổ vẽ một nửa số hình hiện tại","en":"Each group uses half as many symbols"},
          [{"vi":"Mỗi tổ vẽ gấp đôi số hình hiện tại","en":"Each group uses twice as many symbols","loi":{"vi":"Khi mỗi hình đại diện cho gấp đôi số vở, ta cần nhiều hình hơn hay ít hình hơn?","en":"When one symbol stands for twice as many notebooks, do we need more or fewer symbols?"}},
            {"vi":"Giữ nguyên số hình, chỉ sửa dòng chú thích","en":"Keep the same symbols and change only the key","loi":{"vi":"Nếu giữ nguyên 4 hình của Tổ 1 với quy ước mới thì thành bao nhiêu quyển vở?","en":"If Group 1 kept 4 symbols under the new key, how many notebooks would that show?"}},
            {"vi":"Mỗi tổ bớt đúng 5 hình so với hiện tại","en":"Each group drops by 5 symbols from before","loi":{"vi":"Thử tính số hình mới của Tổ 3 khi đang có 2 hình.","en":"Try finding how many symbols Group 3 needs under the new key."}}],
          {"vi":"Mỗi hình ứng với số vở gấp đôi (10 thay vì 5) nên mỗi tổ chỉ cần vẽ một nửa số hình: Tổ 1 còn 2, Tổ 2 còn 3, Tổ 3 còn 1.","en":"Doubling each symbol's value from 5 to 10 halves the number of symbols needed for each group: Group 1 uses 2, Group 2 uses 3, and Group 3 uses 1."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"quyển vở","en":"notebooks"},"hang":[{"nhan":{"vi":"Tổ 1","en":"Grp 1"},"soHinh":4},{"nhan":{"vi":"Tổ 2","en":"Grp 2"},"soHinh":6},{"nhan":{"vi":"Tổ 3","en":"Grp 3"},"soHinh":2}],"alt":{"vi":"Biểu đồ tranh số vở quyên góp (mỗi hình 5 quyển): Tổ 1 có 4 hình, Tổ 2 có 6 hình, Tổ 3 có 2 hình.","en":"Pictogram of donated notebooks (1 symbol = 5): Group 1 has 4 symbols, Group 2 has 6, Group 3 has 2."}}),
        q("m6-ch-outcomes-tt9", "m6-chance", 0,
          {"vi":"Rút một trong 4 thẻ ở bảng, xét sự kiện \"được số lẻ\". Lâm ghi: (1) Có 3 kết quả có thể; (2) Số lẻ gồm 5, 7, 9; (3) Có 3 kết quả làm sự kiện xảy ra. Nhận xét nào đúng?","en":"One of the 4 cards shown is drawn; the event is “an odd number”. Lam wrote: (1) 3 possible outcomes; (2) The odd numbers are 5, 7, 9; (3) 3 outcomes make the event happen. Which comment is right?"},
          {"vi":"Sai ý 1, vì rút một thẻ có 4 kết quả có thể","en":"Wrong at point 1, because there are 4 possible outcomes"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con đếm riêng hai thứ: mọi kết quả có thể, và các kết quả làm sự kiện xảy ra.","en":"Count two things separately: all possible outcomes, and outcomes that make the event happen."}},
            {"vi":"Sai ý 2, vì 9 chia hết cho 3 nên không phải số lẻ","en":"Wrong at point 2, because 9 is divisible by 3, so it is not odd","loi":{"vi":"Số lẻ là số không chia hết cho mấy?","en":"An odd number is one that is not divisible by what?"}},
            {"vi":"Sai ý 3, vì chỉ có 2 kết quả làm sự kiện xảy ra","en":"Wrong at point 3, because only 2 outcomes fit the event","loi":{"vi":"Đếm xem trong bốn thẻ trên bảng có bao nhiêu thẻ ghi số lẻ.","en":"Count how many of the four cards in the table show an odd number."}}],
          {"vi":"Rút một trong 4 thẻ khác nhau 2, 5, 7, 9 thì có 4 kết quả có thể, không phải 3. Ý 2 và ý 3 đều đúng.","en":"Drawing one of 4 different cards 2, 5, 7, 9 gives 4 possible outcomes, not 3. Points 2 and 3 are both right."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số ghi","en":"Number"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},"2"],[{"vi":"Thẻ B","en":"Card B"},"5"],[{"vi":"Thẻ C","en":"Card C"},"7"],[{"vi":"Thẻ D","en":"Card D"},"9"]],"alt":{"vi":"Bảng 4 thẻ trong túi: Thẻ A ghi 2, Thẻ B ghi 5, Thẻ C ghi 7, Thẻ D ghi 9.","en":"Table of 4 cards in the bag: Card A is 2, Card B is 5, Card C is 7, Card D is 9."}}),
        q("m6-ch-outcomes-tt10", "m6-chance", 2,
          {"vi":"Hộp có 3 bi đỏ và 2 bi xanh. Rút một bi rồi ghi màu, hiện có 2 kết quả có thể về màu. Nếu bỏ thêm 4 bi đỏ nữa vào hộp thì số kết quả có thể về màu đổi thế nào?","en":"A box holds 3 red and 2 blue marbles. Drawing one marble to record its colour gives 2 possible colour outcomes. If 4 more red marbles are added, how does the number of possible colour outcomes change?"},
          {"vi":"Giữ nguyên là 2 kết quả về màu","en":"Stays at 2 possible colour outcomes"},
          [{"vi":"Tăng thêm 4 thành 6 kết quả về màu","en":"Increases by 4 to 6 colour outcomes","loi":{"vi":"Sau khi bỏ thêm 4 bi đỏ, trong hộp có xuất hiện màu mới nào ngoài đỏ và xanh không?","en":"After adding 4 red marbles, is there any new colour in the box besides red and blue?"}},
            {"vi":"Tăng lên thành 9 kết quả về màu","en":"Increases to 9 possible colour outcomes","loi":{"vi":"Đề hỏi số viên bi trong hộp hay số màu khác nhau có thể rút ra?","en":"Does the question ask for the total marbles or the distinct colours possible?"}},
            {"vi":"Giảm còn 1 vì bi đỏ nhiều hơn hẳn","en":"Drops to 1 since red is now the majority","loi":{"vi":"Dù bi xanh ít hơn bi đỏ, liệu còn rút ra được bi xanh không?","en":"Even with fewer blue marbles than red, can a blue marble still be drawn?"}}],
          {"vi":"Bỏ thêm bi đỏ chỉ làm tăng số lượng bi đỏ chứ không thêm màu mới và cũng không làm mất màu xanh. Vì vậy vẫn chỉ có 2 kết quả có thể về màu: đỏ hoặc xanh.","en":"Adding more red marbles adds no new colour and does not remove blue. There are still 2 possible colour outcomes: red or blue."}),
        q("m6-ch-experimental-tt9", "m6-chance", 2,
          {"vi":"Quân tung đồng xu 25 lần như bảng (giả sử) rồi ghi: (1) Ngửa 11 lần; (2) Xác suất thực nghiệm của mặt ngửa là 0,44; (3) Tung thêm 25 lần chắc chắn lại ngửa 11 lần. Bài làm này đúng hay sai ở đâu?","en":"Quan tossed a coin 25 times as shown (made-up data) and wrote: (1) 11 tails; (2) The experimental probability of tails is 0.44; (3) 25 more tosses will surely give 11 tails again. Is this right, or where does it go wrong?"},
          {"vi":"Sai ý 3, vì 25 lần sau có thể ra số lần ngửa khác","en":"Wrong at point 3, because 25 more tosses may give a different number of tails"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Xem lại cách tính xác suất thực nghiệm và ý nghĩa của nó khi lặp lại phép thử ngẫu nhiên.","en":"Review how experimental probability is computed and what it tells us about future random trials."}},
            {"vi":"Sai ý 1, vì mặt ngửa ra 14 lần","en":"Wrong at point 1, because tails came up 14 times","loi":{"vi":"Đọc lại dòng Ngửa trong bảng số liệu.","en":"Check the Tails row in the table again."}},
            {"vi":"Sai ý 2, vì phải lấy 11 chia cho 14","en":"Wrong at point 2, because 11 should be divided by 14","loi":{"vi":"Mẫu số của xác suất thực nghiệm là số lần còn lại hay tổng số lần thử?","en":"Is the denominator of experimental probability the other outcome or the total trials?"}}],
          {"vi":"Ý 1 và 2 đúng: 11 : 25 = 0,44. Mỗi lần tung là ngẫu nhiên nên 25 lần sau không chắc lại có đúng 11 lần ngửa.","en":"Points 1 and 2 are right: 11 : 25 = 0.44. Each toss is random, so 25 more tosses may not give exactly 11 tails."},
          {"loai":"bang","cot":[{"vi":"Mặt","en":"Side"},{"vi":"Số lần","en":"Count"}],"hang":[[{"vi":"Sấp","en":"Heads"},"14"],[{"vi":"Ngửa","en":"Tails"},"11"]],"alt":{"vi":"Bảng kết quả 25 lần tung đồng xu của Quân: Sấp 14 lần, Ngửa 11 lần.","en":"Table of Quan's 25 coin tosses: Heads 14, Tails 11."}}),
        q("m6-ch-experimental-tt10", "m6-chance", 0,
          {"vi":"Biểu đồ cột ghi 40 lần quay đĩa ba màu (giả sử). Nếu quay thêm 10 lần nữa và cả 10 lần đều trúng Vàng thì xác suất thực nghiệm của màu Vàng đổi thế nào?","en":"The bar chart shows 40 spins of a three-colour wheel (made-up data). If 10 more spins all land on Yellow, how does the experimental probability of Yellow change?"},
          {"vi":"Tăng từ 0,25 lên 0,4","en":"Rises from 0.25 to 0.4"},
          [{"vi":"Tăng từ 0,25 lên 0,5","en":"Rises from 0.25 to 0.5","loi":{"vi":"Khi quay thêm 10 lần, cả số lần trúng Vàng và tổng số lần quay đổi thành bao nhiêu?","en":"After 10 more spins, what are the new Yellow count and the new total number of spins?"}},
            {"vi":"Giữ nguyên 0,25 vì cả hai số cùng tăng 10","en":"Stays at 0.25 as both counts rise by 10","loi":{"vi":"Thử so sánh hai tỉ số khi cùng cộng thêm 10 vào cả tử và mẫu.","en":"Check whether adding 10 to both top and bottom of a fraction keeps it equal."}},
            {"vi":"Tăng từ 0,25 lên 0,35","en":"Rises from 0.25 to 0.35","loi":{"vi":"Tính lại tổng số lần quay mới rồi chia số lần trúng Vàng cho tổng đó.","en":"Find the new total spins and divide the new Yellow count by that total."}}],
          {"vi":"Ban đầu màu Vàng trúng 10 trong 40 lần, xác suất là 0,25. Quay thêm 10 lần đều trúng Vàng thì được 20 lần trong tổng 50 lần, xác suất thực nghiệm tăng lên 20 : 50 = 0,4.","en":"Initially Yellow landed 10 out of 40 times (0.25). After 10 more Yellow spins, it is 20 out of 50 spins, so the experimental probability rises to 0.4."},
          {"loai":"cot","donVi":{"vi":"lần","en":"spins"},"vach":2,"cot":[{"nhan":{"vi":"Đỏ","en":"Red"},"so":16},{"nhan":{"vi":"Xanh","en":"Blue"},"so":14},{"nhan":{"vi":"Vàng","en":"Yellow"},"so":10}],"alt":{"vi":"Biểu đồ cột 40 lần quay đĩa: Đỏ 16 lần, Xanh 14 lần, Vàng 10 lần.","en":"Bar chart of 40 wheel spins: Red 16, Blue 14, Yellow 10."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6TimLoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
