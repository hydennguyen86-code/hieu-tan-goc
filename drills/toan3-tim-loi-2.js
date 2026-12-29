/* Bộ luyện Toán 3 tìm chỗ nhầm và đổi một dữ kiện, phần 2: 24 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan3-tim-loi.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan3TimLoi2Drills = [
    {
      id: "toan3-tl-so-lon", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: số đến 100 000","en":"Maths 3 · Spot the slip, try a change: numbers to 100 000"}, goal: GOAL,
      levels: [
        lv("n4-read", "Đọc, viết số có bốn chữ số", "Reading and writing four-digit numbers"),
        lv("n4-compare", "So sánh số có bốn chữ số", "Comparing four-digit numbers"),
        lv("n4-round", "Làm tròn đến hàng chục, hàng trăm", "Rounding to tens and hundreds"),
        lv("n5-read", "Đọc, viết số có năm chữ số", "Reading and writing five-digit numbers"),
        lv("n5-compare", "So sánh số có năm chữ số", "Comparing five-digit numbers"),
        lv("n5-round", "Làm tròn đến hàng nghìn, chục nghìn", "Rounding to thousands and ten thousands")
      ],
      questions: [
        q("n4-read-tt9", "m3-numbers-10000", 1,
          {"vi":"Cô giáo đọc số \"năm nghìn không trăm sáu mươi ba\". Bạn Khánh viết số theo sơ đồ sau. Con đồng ý với nhận xét nào?","en":"The teacher reads \"five thousand and sixty-three\". Khanh writes the number as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì hàng trăm bằng 0 nên phải viết 5 063","en":"Wrong at step 2, because 0 hundreds means it should be 5 063"},
          [{"vi":"Sai bước 1, vì số này có 6 trăm chứ không phải 6 chục","en":"Wrong at step 1, because the number has 6 hundreds not 6 tens","loi":{"vi":"Cách này nghe nhầm \"sáu mươi\" thành \"sáu trăm\"; con đọc chậm lại lời cô giáo xem hàng trăm là mấy.","en":"This misreads 'sixty' as 'six hundred'; re-read carefully to see how many hundreds there are."}},
            {"vi":"Sai bước 2, vì bỏ hàng trăm đi thì viết 563","en":"Wrong at step 2, because skipping the hundreds gives 563","loi":{"vi":"Cách này làm số năm nghìn thành năm trăm; số có hàng nghìn phải gồm tất cả mấy chữ số?","en":"This turns five thousand into five hundred; how many digits must a thousands number have?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Con đọc to số 5 630 xem có giống lời cô đọc không.","en":"This reads too fast. Say 5 630 aloud. Does it match what the teacher read?"}}],
          {"vi":"Khánh tách đúng ở Bước 1, nhưng Bước 2 lại đặt 0 ở hàng đơn vị thay vì hàng trăm. Số đúng là 5 063.","en":"Khanh split the places right in Step 1, but put 0 in the ones instead of hundreds in Step 2. The right number is 5 063."},
          {"loai":"day","o":[{"vi":"Tách: 5 nghìn, 6 chục, 3","en":"Split: 5 th, 6 tens, 3"},{"vi":"Ghép các chữ số: 5 630","en":"Combine digits: 5 630"},{"vi":"Kết luận: 5 630","en":"Result: 5 630"}],"alt":{"vi":"Sơ đồ 3 bước của Khánh: Tách 5 nghìn, 6 chục, 3; Ghép các chữ số 5 630; Kết luận 5 630.","en":"Khanh’s 3-step flow: Split 5 th, 6 tens, 3; Combine digits 5 630; Result 5 630."}}),
        q("n4-read-tt10", "m3-numbers-10000", 3,
          {"vi":"Cho số 6 408. Nếu đổi chỗ chữ số 4 và chữ số 0 cho nhau để được số 6 048, giá trị của chữ số 4 đổi thế nào?","en":"Given the number 6 408. If digits 4 and 0 swap places to make 6 048, how does the value of digit 4 change?"},
          {"vi":"Giảm từ 400 xuống còn 40 (giảm đi 10 lần)","en":"Decreases from 400 to 40 (10 times smaller)"},
          [{"vi":"Vẫn giữ nguyên là 4 vì vẫn là chữ số 4","en":"Stays 4 because it is still the digit 4","loi":{"vi":"Cách này quên vị trí hàng quyết định giá trị; chữ số 4 ở hàng trăm và hàng chục có giá trị như nhau không?","en":"This ignores place value; does 4 in the hundreds have the same value as 4 in the tens?"}},
            {"vi":"Tăng từ 40 lên 400 (gấp lên 10 lần)","en":"Increases from 40 to 400 (10 times larger)","loi":{"vi":"Cách này xem ngược chiều từ số mới về số cũ; ở số ban đầu 6 408, chữ số 4 đang đứng ở hàng nào?","en":"This reverses before and after; in 6 408, which place does digit 4 start in?"}},
            {"vi":"Giảm đi 4 đơn vị vì dịch sang phải một hàng","en":"Decreases by 4 since it shifts right one place","loi":{"vi":"Cách này tính nhầm 400 − 40 thành 4; con thử tìm giá trị chữ số 4 trước và sau khi đổi chỗ nhé.","en":"This misjudges the change; compare digit 4’s value before and after swapping."}}],
          {"vi":"Trong 6 408, chữ số 4 ở hàng trăm có giá trị 400. Trong 6 048, chữ số 4 ở hàng chục chỉ còn giá trị 40 (giảm đi 10 lần).","en":"In 6 408, digit 4 is worth 400. In 6 048, digit 4 is in the tens place, worth 40 (10 times smaller)."}),
        q("n4-compare-tt9", "m3-numbers-10000", 0,
          {"vi":"Bạn Duy sắp xếp ba số 7 420, 7 240, 7 042 theo thứ tự từ lớn đến bé trong bảng sau. Con kiểm tra lại, thấy thế nào?","en":"Duy arranged 7 420, 7 240, and 7 042 from greatest to least in the table. Check it again. What do you find?"},
          {"vi":"Đúng hết, không số nào sai chỗ","en":"All correct, no number is out of place"},
          [{"vi":"Sai số bé nhất, vì 7 042 có chữ số 2 cuối lớn hơn","en":"Wrong least number, 7 042 ends in 2 so it is bigger","loi":{"vi":"Cách này nhìn từ hàng đơn vị trước; khi ba số đều có 7 nghìn, con cần so tiếp hàng nào?","en":"This checks the ones place first; when all three have 7 thousands, which place comes next?"}},
            {"vi":"Sai thứ tự, phải đổi chỗ 7 240 lên đầu vì có 4 chục","en":"Wrong order, 7 240 goes first because it has 4 tens","loi":{"vi":"Cách này so hàng chục mà bỏ qua hàng trăm; giữa 4 trăm và 2 trăm thì số nào lớn hơn?","en":"This compares tens before hundreds; which is larger, 4 hundreds or 2 hundreds?"}},
            {"vi":"Sai chiều xếp, Duy đã xếp từ bé đến lớn","en":"Wrong direction, Duy sorted from least to greatest","loi":{"vi":"Cách này đọc ngược thứ tự hàng trăm; con nhìn lần lượt 4 trăm, 2 trăm, 0 trăm đang tăng hay giảm?","en":"This reads the hundreds backwards; are 4, 2, 0 hundreds going up or down?"}}],
          {"vi":"Cả ba số đều có 7 nghìn; so hàng trăm thấy 4 trăm lớn hơn 2 trăm, 2 trăm lớn hơn 0 trăm. Vậy 7 420, 7 240, 7 042 xếp từ lớn đến bé là đúng hoàn toàn.","en":"All three have 7 thousands; comparing hundreds gives 4, then 2, then 0. So greatest to least is completely right."},
          {"loai":"bang","cot":[{"vi":"Thứ tự","en":"Order"},{"vi":"Số Duy xếp","en":"Duy’s number"}],"hang":[[{"vi":"Lớn nhất","en":"Greatest"},"7 420"],[{"vi":"Ở giữa","en":"Middle"},"7 240"],[{"vi":"Bé nhất","en":"Least"},"7 042"]],"alt":{"vi":"Bảng xếp của Duy từ lớn đến bé: Lớn nhất 7 420; Ở giữa 7 240; Bé nhất 7 042.","en":"Duy’s table greatest to least: Greatest 7 420; Middle 7 240; Least 7 042."}}),
        q("n4-compare-tt10", "m3-numbers-10000", 2,
          {"vi":"So sánh hai số 4 625 và 4 652, ta thấy 4 625 bé hơn 4 652. Nếu tăng chữ số hàng trăm của 4 625 thêm 1 (thành 4 725) và giữ nguyên 4 652, kết quả so sánh đổi thế nào?","en":"Comparing 4 625 and 4 652, 4 625 is smaller. If the hundreds digit of 4 625 increases by 1 (to 4 725) while 4 652 stays fixed, how does the comparison change?"},
          {"vi":"Số thứ nhất trở nên lớn hơn số thứ hai","en":"The first number becomes greater than the second"},
          [{"vi":"Số thứ nhất vẫn bé hơn vì 25 bé hơn 52","en":"The first stays smaller because 25 is less than 52","loi":{"vi":"Cách này chỉ nhìn hai chữ số cuối; khi hai số cùng 4 nghìn thì hàng trăm hay hàng chục quyết định trước?","en":"This only looks at the last two digits; with equal thousands, do hundreds or tens decide first?"}},
            {"vi":"Hai số trở nên bằng nhau vì cùng có 4 nghìn","en":"Both numbers become equal since both have 4 thousands","loi":{"vi":"Cách này dừng so sánh ở hàng nghìn; con so tiếp hàng trăm của 4 725 và 4 652 xem.","en":"This stops at the thousands place; compare the hundreds digits of 4 725 and 4 652."}},
            {"vi":"Không so sánh được vì hàng trăm và hàng chục ngược nhau","en":"Cannot compare because hundreds and tens go opposite ways","loi":{"vi":"Cách này lúng túng khi hai hàng khác chiều; trong hai số 4 725 và 4 652, ta luôn so từ hàng lớn nhất nào?","en":"This hesitates when digits disagree; which place value always takes priority first?"}}],
          {"vi":"Hai số 4 725 và 4 652 cùng có 4 nghìn, nhưng ở hàng trăm 7 lớn hơn 6 nên 4 725 lớn hơn 4 652.","en":"Both 4 725 and 4 652 have 4 thousands, and 7 hundreds beat 6 hundreds, so 4 725 is now greater."}),
        q("n4-round-tt9", "m3-numbers-10000", 2,
          {"vi":"Bạn Huy làm tròn số 4 382 đến hàng trăm theo sơ đồ sau. Nhận xét nào đúng?","en":"Huy rounds 4 382 to the nearest hundred as shown below. Which comment is right?"},
          {"vi":"Sai bước 2, vì số tròn trăm phải tận cùng là hai số 0","en":"Wrong at step 2, because rounding to hundreds must end in 00 (4 400)"},
          [{"vi":"Sai bước 1, vì phải nhìn hàng đơn vị là 2","en":"Wrong at step 1, because you look at the ones digit, 2","loi":{"vi":"Cách này nhìn lệch xuống hàng đơn vị; muốn biết 4 382 gần 4 300 hay 4 400 hơn thì xem hàng nào?","en":"This checks the ones digit; which digit tells whether 4 382 is closer to 4 300 or 4 400?"}},
            {"vi":"Sai bước 2, vì phải làm tròn xuống thành 4 300","en":"Wrong at step 2, because it should round down to 4 300","loi":{"vi":"Cách này làm tròn xuống khi hàng chục là 8; chữ số hàng chục từ 5 trở lên thì làm tròn lên hay xuống?","en":"This rounds down when the tens digit is 8; do digits 5 and up round up or down?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Con thử kể các số tròn trăm từ 4 000 đến 4 500.","en":"This trusts the diagram. List the round hundreds from 4 000 to 4 500."}}],
          {"vi":"Hàng chục là 8 nên làm tròn lên hàng trăm thành 4 trăm và đổi cả hàng chục, hàng đơn vị thành 0, được 4 400 (không phải 4 480).","en":"Since the tens digit is 8, round up to 4 hundreds and replace tens and ones with zeros, giving 4 400 (not 4 480)."},
          {"loai":"day","o":[{"vi":"Hàng chục của 4 382 là 8","en":"Tens digit of 4 382 is 8"},{"vi":"Làm tròn lên thành 4 480","en":"Round up to 4 480"},{"vi":"Kết luận: 4 480","en":"Result: 4 480"}],"alt":{"vi":"Sơ đồ 3 bước của Huy: Hàng chục của 4 382 là 8; Làm tròn lên thành 4 480; Kết luận 4 480.","en":"Huy’s 3-step flow: Tens digit is 8; Round up to 4 480; Result 4 480."}}),
        q("n4-round-tt10", "m3-numbers-10000", 0,
          {"vi":"Số 6 248 làm tròn đến hàng trăm được 6 200. Nếu đổi chữ số hàng chục từ 4 thành 5 (được số 6 258), kết quả làm tròn đến hàng trăm đổi thế nào?","en":"6 248 rounded to the nearest hundred is 6 200. If the tens digit changes from 4 to 5 (making 6 258), how does the rounded hundred change?"},
          {"vi":"Tăng thêm 100, từ 6 200 lên 6 300","en":"Increases by 100, from 6 200 to 6 300"},
          [{"vi":"Vẫn giữ nguyên là 6 200 vì hàng trăm vẫn là 2","en":"Stays 6 200 because the hundreds digit is still 2","loi":{"vi":"Cách này bỏ qua quy tắc ở hàng chục; khi chữ số hàng chục là 5 thì ta làm tròn lên hay xuống?","en":"This ignores the tens-digit rule; when the tens digit is 5, do we round up or down?"}},
            {"vi":"Tăng thêm 10, từ 6 200 lên 6 210","en":"Increases by 10, from 6 200 to 6 210","loi":{"vi":"Cách này chỉ cộng thêm phần thay đổi 10 vào kết quả cũ; 6 210 có phải là số tròn trăm không?","en":"This adds 10 to the old rounded number; is 6 210 a round hundred?"}},
            {"vi":"Tăng thêm 1 000, từ 6 200 lên 7 200","en":"Increases by 1 000, from 6 200 to 7 200","loi":{"vi":"Cách này làm tròn lên hàng nghìn; đề đang hỏi làm tròn đến hàng nào?","en":"This rounds up the thousands place; which place are we rounding to here?"}}],
          {"vi":"Với 6 258, chữ số hàng chục là 5 nên làm tròn lên đến hàng trăm thành 6 300, tăng thêm 100 so với 6 200.","en":"In 6 258, the tens digit is 5 so it rounds up to 6 300, which is 100 more than 6 200."}),
        q("n5-read-tt9", "m3-numbers-100000", 3,
          {"vi":"Bạn Kiên ghi giá trị của chữ số 7 trong ba số có năm chữ số vào bảng sau. Bài làm này đúng hay sai ở đâu?","en":"Kien recorded the value of digit 7 in three five-digit numbers in the table. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 2, vì chữ số 7 hàng chục nghìn bằng 70 000","en":"Wrong in row 2, because 7 in ten-thousands is worth 70 000"},
          [{"vi":"Sai dòng 1, vì chữ số 7 ở hàng trăm là 700","en":"Wrong in row 1, because 7 in the hundreds is 700","loi":{"vi":"Cách này đếm lệch hàng từ phải sang trái; trong 37 420, sau chữ số 7 có mấy chữ số?","en":"This miscounts places from the right; how many digits follow 7 in 37 420?"}},
            {"vi":"Sai dòng 3, vì chữ số 7 ở hàng chục có giá trị 70","en":"Wrong in row 3, because 7 in tens is worth 70","loi":{"vi":"Cách này nhìn nhầm hàng của 41 705; con thử đọc to số 41 705 xem 7 đứng ở hàng nào.","en":"This misreads 41 705; read 41 705 aloud to hear which place 7 holds."}},
            {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con đọc to từng số rồi xem chữ số 7 thuộc hàng nào.","en":"This reads too fast. Say each number aloud and see which place the 7 is in."}}],
          {"vi":"Trong 72 150, chữ số 7 đứng ở hàng chục nghìn nên có giá trị 70 000 (không phải 7 000). Dòng 1 và dòng 3 đều đúng.","en":"In 72 150, digit 7 is in the ten-thousands place, worth 70 000 (not 7 000). Rows 1 and 3 are right."},
          {"loai":"bang","cot":[{"vi":"Số đã cho","en":"Number"},{"vi":"Giá trị số 7","en":"Value of 7"}],"hang":[["37 420","7 000"],["72 150","7 000"],["41 705","700"]],"alt":{"vi":"Bảng giá trị chữ số 7 của Kiên: 37 420 ghi 7 000; 72 150 ghi 7 000; 41 705 ghi 700.","en":"Kien’s table for value of 7: 37 420 is 7 000; 72 150 is 7 000; 41 705 is 700."}}),
        q("n5-read-tt10", "m3-numbers-100000", 1,
          {"vi":"Cho số 48 035. Nếu tăng chữ số hàng chục nghìn thêm 2 (để được số 68 035), số ban đầu đổi thế nào?","en":"Given 48 035. If the ten-thousands digit increases by 2 (making 68 035), how does the number change?"},
          {"vi":"Tăng thêm đúng 20 000","en":"Increases by exactly 20 000"},
          [{"vi":"Tăng thêm đúng 2 000","en":"Increases by exactly 2 000","loi":{"vi":"Cách này nhầm hàng chục nghìn sang hàng nghìn; từ 4 chục nghìn lên 6 chục nghìn là tăng mấy chục nghìn?","en":"This confuses ten-thousands with thousands; going from 4 to 6 ten-thousands adds how much?"}},
            {"vi":"Tăng thêm đúng 2 đơn vị","en":"Increases by exactly 2","loi":{"vi":"Cách này quên giá trị của hàng chục nghìn; chữ số 4 đang đứng ở hàng lớn nhất nào?","en":"This ignores the ten-thousands place; which highest place does 4 sit in?"}},
            {"vi":"Tăng lên gấp 2 lần","en":"Doubles to twice the size","loi":{"vi":"Cách này nhầm tăng thêm 2 ở hàng chục nghìn thành gấp đôi; 48 035 × 2 có bằng 68 035 không?","en":"This confuses adding 2 ten-thousands with doubling; does 48 035 × 2 equal 68 035?"}}],
          {"vi":"Tăng chữ số hàng chục nghìn thêm 2 tức là tăng thêm 2 chục nghìn, bằng 20 000 (48 035 + 20 000 = 68 035).","en":"Increasing the ten-thousands digit by 2 adds 2 ten-thousands, or 20 000 (48 035 + 20 000 = 68 035)."}),
        q("n5-compare-tt9", "m3-numbers-100000", 1,
          {"vi":"Bạn Vy xếp bốn số theo thứ tự từ bé đến lớn vào bảng sau. Con đồng ý với nhận xét nào?","en":"Vy ordered four numbers from least to greatest in the table below. Which comment do you agree with?"},
          {"vi":"Sai cặp 54 320 và 54 230, xét hàng trăm","en":"Wrong at 54 320 and 54 230, look at the hundreds"},
          [{"vi":"Sai cặp 54 810 và 55 010, xét hàng trăm","en":"Wrong at 54 810 and 55 010, look at the hundreds","loi":{"vi":"Cách này so hàng trăm mà quên so hàng nghìn trước; giữa 54 nghìn và 55 nghìn thì số nào lớn hơn?","en":"This checks hundreds before thousands; which is larger, 54 thousand or 55 thousand?"}},
            {"vi":"Sai cặp 54 230 và 54 810, xét hàng chục","en":"Wrong at 54 230 and 54 810, look at the tens","loi":{"vi":"Cách này nhảy xuống hàng chục mà bỏ qua hàng trăm; giữa 2 trăm và 8 trăm thì số nào bé hơn?","en":"This skips hundreds to check tens; which is smaller, 2 hundreds or 8 hundreds?"}},
            {"vi":"Đúng hết, không cặp nào sai chỗ","en":"All correct, no pair is out of place","loi":{"vi":"Cách này đọc lướt cả bảng. Con so lần lượt từng cặp số đứng cạnh nhau xem.","en":"This skims the table. Compare each pair of neighbours in turn."}}],
          {"vi":"So hàng trăm của hai số đầu thấy 2 trăm bé hơn 3 trăm, nên 54 230 phải đứng trước 54 320. Thứ tự đúng: 54 230, 54 320, 54 810, 55 010.","en":"Comparing hundreds of the first two shows 2 hundreds is less than 3, so 54 230 comes before 54 320."},
          {"loai":"bang","cot":[{"vi":"Vị trí","en":"Position"},{"vi":"Số Vy xếp","en":"Vy’s number"}],"hang":[[{"vi":"Thứ nhất","en":"1st"},"54 320"],[{"vi":"Thứ hai","en":"2nd"},"54 230"],[{"vi":"Thứ ba","en":"3rd"},"54 810"],[{"vi":"Thứ tư","en":"4th"},"55 010"]],"alt":{"vi":"Bảng xếp từ bé đến lớn của Vy: Thứ nhất 54 320; Thứ hai 54 230; Thứ ba 54 810; Thứ tư 55 010.","en":"Vy’s table least to greatest: 1st 54 320; 2nd 54 230; 3rd 54 810; 4th 55 010."}}),
        q("n5-compare-tt10", "m3-numbers-100000", 3,
          {"vi":"Hai số 73 590 và 73 610 có 73 590 bé hơn 73 610 là 20 đơn vị. Nếu cộng thêm 10 000 vào cả hai số (thành 83 590 và 83 610), kết quả so sánh đổi thế nào?","en":"73 590 is 20 less than 73 610. If 10 000 is added to both numbers (making 83 590 and 83 610), how does the comparison change?"},
          {"vi":"Số thứ nhất vẫn bé hơn số thứ hai đúng 20 đơn vị","en":"The first is still 20 less than the second"},
          [{"vi":"Số thứ nhất vẫn bé hơn nhưng kém tới 10 020 đơn vị","en":"The first is still smaller, now by 10 020","loi":{"vi":"Cách này chỉ cộng 10 000 vào một số; ở đây cả hai số đều được cộng thêm cùng bao nhiêu?","en":"This adds 10 000 to only one number; how much was added to both numbers here?"}},
            {"vi":"Hai số trở nên bằng nhau vì cùng tăng thêm 10 000","en":"Both numbers become equal since both rose by 10 000","loi":{"vi":"Cách này nghĩ cộng cùng một số thì hai số bằng nhau; hai số lúc đầu vốn đã bằng nhau chưa?","en":"This thinks adding the same amount makes them equal; were the two numbers equal to begin with?"}},
            {"vi":"Số thứ nhất trở nên lớn hơn số thứ hai","en":"The first number becomes greater than the second","loi":{"vi":"Cách này đảo chiều so sánh; con thử so hàng trăm của 83 590 và 83 610 xem số nào lớn hơn.","en":"This flips the order; compare the hundreds digits of 83 590 and 83 610."}}],
          {"vi":"Cộng cùng 10 000 vào cả hai số không làm thay đổi thứ tự lớn bé hay hiệu giữa chúng: 83 610 − 83 590 = 20.","en":"Adding 10 000 to both numbers keeps their order and difference unchanged: 83 610 − 83 590 = 20."}),
        q("n5-round-tt9", "m3-numbers-100000", 0,
          {"vi":"Bạn Quân làm tròn số 38 640 đến hàng chục nghìn theo sơ đồ sau. Con kiểm tra lại, thấy thế nào?","en":"Quan rounds 38 640 to the nearest ten thousand as shown below. Check it again. What do you find?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì làm tròn hàng chục nghìn phải nhìn chữ số 3","en":"Wrong at step 1, because you check the digit 3","loi":{"vi":"Cách này nhìn chính hàng đang làm tròn; muốn quyết định lên hay xuống thì nhìn hàng đứng liền bên phải nào?","en":"This checks the rounding place itself; which place directly to the right decides up or down?"}},
            {"vi":"Sai bước 2, vì hàng chục là 4 nên làm tròn thành 30 000","en":"Wrong at step 2, because tens digit 4 means rounding down to 30 000","loi":{"vi":"Cách này nhìn nhầm xuống hàng chục; số 38 640 trên tia số gần 30 000 hay 40 000 hơn?","en":"This checks the tens digit by mistake; is 38 640 closer to 30 000 or 40 000?"}},
            {"vi":"Sai bước 3, vì làm tròn lên phải ra 39 000","en":"Wrong at step 3, because rounding up should give 39 000","loi":{"vi":"Số này làm tròn đến hàng nghìn; đề bài đang yêu cầu làm tròn đến hàng nào?","en":"This rounds to the nearest thousand; which place did the problem ask to round to?"}}],
          {"vi":"Làm tròn đến hàng chục nghìn ta xét hàng nghìn là 8 (từ 5 trở lên) nên làm tròn lên thành 40 000. Quân làm đúng cả ba bước.","en":"To round to ten-thousands, check the thousands digit 8 (5 or more), so round up to 40 000. Quan is right."},
          {"loai":"day","o":[{"vi":"Hàng nghìn của 38 640 là 8","en":"Thousands digit is 8"},{"vi":"Làm tròn lên hàng chục nghìn","en":"Round up ten-thousands"},{"vi":"Kết quả: 40 000","en":"Result: 40 000"}],"alt":{"vi":"Sơ đồ 3 bước của Quân: Hàng nghìn của 38 640 là 8; Làm tròn lên hàng chục nghìn; Kết quả 40 000.","en":"Quan’s 3-step flow: Thousands digit is 8; Round up ten-thousands; Result 40 000."}}),
        q("n5-round-tt10", "m3-numbers-100000", 2,
          {"vi":"Số 53 480 làm tròn đến hàng nghìn được 53 000. Nếu cộng thêm 100 vào số đó (thành 53 580), kết quả làm tròn đến hàng nghìn đổi thế nào?","en":"53 480 rounded to the nearest thousand is 53 000. If 100 is added (making 53 580), how does the rounded thousand change?"},
          {"vi":"Tăng thêm 1 000, từ 53 000 lên 54 000","en":"Increases by 1 000, from 53 000 to 54 000"},
          [{"vi":"Tăng thêm 100, từ 53 000 lên 53 100","en":"Increases by 100, from 53 000 to 53 100","loi":{"vi":"Cách này cộng 100 thẳng vào số đã làm tròn; 53 100 có phải là số tròn nghìn không?","en":"This adds 100 straight to the rounded number; is 53 100 a round thousand?"}},
            {"vi":"Vẫn giữ nguyên là 53 000 vì mới thêm 100","en":"Stays 53 000 because only 100 was added","loi":{"vi":"Cách này quên kiểm tra chữ số hàng trăm mới; ở số 53 580, hàng trăm là mấy thì làm tròn lên?","en":"This skips checking the new hundreds digit; in 53 580, what does a 5 in hundreds do?"}},
            {"vi":"Tăng thêm 10 000, từ 53 000 lên 63 000","en":"Increases by 10 000, from 53 000 to 63 000","loi":{"vi":"Cách này làm tròn lên hàng chục nghìn; đề bài đang yêu cầu làm tròn đến hàng nào?","en":"This rounds up ten-thousands; which place is being rounded here?"}}],
          {"vi":"Ở số 53 580, chữ số hàng trăm là 5 nên khi làm tròn đến hàng nghìn ta làm tròn lên thành 54 000, tăng thêm 1 000.","en":"In 53 580, the hundreds digit is 5 so rounding to thousands gives 54 000, an increase of 1 000."})
      ]
    },
    {
      id: "toan3-tl-phep-tinh-lon", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: phép tính đến 100 000","en":"Maths 3 · Spot the slip, try a change: calculation to 100 000"}, goal: GOAL,
      levels: [
        lv("o5-add", "Cộng trong phạm vi 100 000", "Adding within 100 000"),
        lv("o5-sub", "Trừ trong phạm vi 100 000", "Subtracting within 100 000"),
        lv("o5-story", "Chọn phép cộng hay phép trừ", "Choosing to add or subtract"),
        lv("m5-mul", "Nhân số có năm chữ số", "Multiplying five-digit numbers"),
        lv("m5-div", "Chia số có năm chữ số", "Dividing five-digit numbers"),
        lv("m5-story", "Bài toán nhân, chia có hai bước", "Two-step word problems with multiplying and dividing")
      ],
      questions: [
        q("o5-add-tt9", "m3-ops-100000", 2,
          {"vi":"Bạn Tuấn đặt tính cộng 34 650 + 18 520 theo sơ đồ sau. Nhận xét nào đúng?","en":"Tuan adds 34 650 + 18 520 in steps as shown below. Which comment is right?"},
          {"vi":"Sai bước 3, vì quên cộng thêm 1 nhớ từ hàng trăm","en":"Wrong at step 3, because it forgot to add 1 carried from hundreds"},
          [{"vi":"Sai bước 1, vì 50 + 20 phải bằng 80","en":"Wrong at step 1, because 50 + 20 should equal 80","loi":{"vi":"Cách này cộng nhầm hàng chục; 5 chục cộng 2 chục bằng mấy chục?","en":"This misadds the tens; what is 5 tens plus 2 tens?"}},
            {"vi":"Sai bước 2, vì 6 + 5 phải bằng 12","en":"Wrong at step 2, because 6 + 5 should equal 12","loi":{"vi":"Cách này tính nhầm tổng một chữ số; 5 + 5 = 10 thì 6 + 5 bằng mấy?","en":"This misadds single digits; since 5 + 5 = 10, what is 6 + 5?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này chưa thử lại bằng phép trừ; con thử lấy 52 170 − 18 520 xem có ra 34 650 không.","en":"This skips checking by subtraction; try 52 170 − 18 520 to see if you get 34 650."}}],
          {"vi":"Ở hàng trăm 6 + 5 = 11 viết 1 nhớ 1 sang hàng nghìn, nên hàng nghìn phải là 4 + 8 + 1 = 13 (viết 3 nhớ 1). Tổng đúng là 53 170.","en":"In hundreds, 6 + 5 = 11 carries 1 to thousands, so thousands is 4 + 8 + 1 = 13. The true sum is 53 170."},
          {"loai":"day","o":[{"vi":"Hàng chục: 50 + 20 = 70","en":"Tens: 50 + 20 = 70"},{"vi":"Hàng trăm: 6 + 5 = 11","en":"Hundreds: 6 + 5 = 11"},{"vi":"Hàng nghìn: 4 + 8 = 12","en":"Thousands: 4 + 8 = 12"},{"vi":"Kết quả: 52 170","en":"Result: 52 170"}],"alt":{"vi":"Sơ đồ 4 bước cộng 34 650 + 18 520 của Tuấn: Hàng chục 50 + 20 = 70; Hàng trăm 6 + 5 = 11; Hàng nghìn 4 + 8 = 12; Kết quả 52 170.","en":"Tuan’s 4-step flow for 34 650 + 18 520: Tens 70; Hundreds 6+5=11; Thousands 4+8=12; Result 52 170."}}),
        q("o5-add-tt10", "m3-ops-100000", 0,
          {"vi":"Biết 25 400 + 17 600 = 43 000. Nếu tăng số hạng đầu thêm 2 000 và tăng số hạng sau thêm 1 000, tổng mới đổi thế nào?","en":"Given 25 400 + 17 600 = 43 000. If the first addend increases by 2 000 and the second by 1 000, how does the sum change?"},
          {"vi":"Tăng thêm 3 000, từ 43 000 lên 46 000","en":"Increases by 3 000, from 43 000 to 46 000"},
          [{"vi":"Tăng thêm 2 000, từ 43 000 lên 45 000","en":"Increases by 2 000, from 43 000 to 45 000","loi":{"vi":"Cách này chỉ tính phần tăng của số đầu; số hạng thứ hai cũng vừa tăng thêm bao nhiêu?","en":"This counts only the first increase; how much did the second addend increase too?"}},
            {"vi":"Tăng thêm 1 000, từ 43 000 lên 44 000","en":"Increases by 1 000, from 43 000 to 44 000","loi":{"vi":"Cách này lấy 2 000 trừ 1 000; cả hai số hạng đều tăng thì phần tăng tổng phải cộng hay trừ?","en":"This subtracts 1 000 from 2 000; when both addends rise, do the increases add or subtract?"}},
            {"vi":"Tăng thêm 30 000, từ 43 000 lên 73 000","en":"Increases by 30 000, from 43 000 to 73 000","loi":{"vi":"Cách này viết thừa một chữ số 0; 2 nghìn cộng 1 nghìn bằng mấy nghìn?","en":"This adds an extra zero; what is 2 thousand plus 1 thousand?"}}],
          {"vi":"Cả hai số hạng đều tăng nên tổng tăng thêm 2 000 + 1 000 = 3 000, từ 43 000 lên 46 000.","en":"Both addends rise, so the sum increases by 2 000 + 1 000 = 3 000, from 43 000 to 46 000."}),
        q("o5-sub-tt9", "m3-ops-100000", 3,
          {"vi":"Bạn Dung thực hiện phép trừ 70 000 − 25 360 theo sơ đồ sau. Bài làm này đúng hay sai ở đâu?","en":"Dung computes 70 000 − 25 360 as shown in the steps below. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 2, vì 7 − 2 = 5 nên ra 54 640","en":"Wrong at step 2, because 7 − 2 = 5 so the answer is 54 640","loi":{"vi":"Cách này quên trả nhớ ở hàng chục nghìn; con thử cộng 54 640 + 25 360 xem có bằng 70 000 không.","en":"This forgets the borrow in ten-thousands; check if 54 640 + 25 360 equals 70 000."}},
            {"vi":"Sai bước 2, vì 0 − 6 viết 6 thành 44 660","en":"Wrong at step 2, because 0 − 6 writes 6 giving 44 660","loi":{"vi":"Cách này lấy 6 − 0 thay vì mượn 10 − 6; con thử cộng 60 + 60 xem có tròn trăm không.","en":"This does 6 − 0 instead of 10 − 6; check whether 60 + 60 equals a round hundred."}},
            {"vi":"Sai bước 3, vì thử lại phải lấy 70 000 + 25 360","en":"Wrong at step 3, because checking requires 70 000 + 25 360","loi":{"vi":"Cách này cộng số bị trừ với số trừ; muốn thử lại hiệu thì cộng hiệu với số nào?","en":"This adds minuend and subtrahend; to check subtraction, add the difference to which number?"}}],
          {"vi":"Thử lại: 44 640 + 25 360 = 70 000 (đúng). Dung trừ có nhớ liên tiếp ở các chữ số 0 và thử lại đều chính xác.","en":"Check: 44 640 + 25 360 = 70 000. Dung borrowed across the zeros and checked accurately."},
          {"loai":"day","o":[{"vi":"Đặt tính thẳng từng hàng","en":"Align every place value"},{"vi":"Trừ có nhớ: ra 44 640","en":"Subtract with borrow: 44 640"},{"vi":"Thử lại tổng đúng 70 000","en":"Check sum equals 70 000"}],"alt":{"vi":"Sơ đồ 3 bước trừ 70 000 − 25 360 của Dung: Đặt tính thẳng hàng; Trừ có nhớ ra 44 640; Thử lại tổng đúng 70 000.","en":"Dung’s 3-step flow for 70 000 − 25 360: Align places; Borrow subtract 44 640; Check sum 70 000."}}),
        q("o5-sub-tt10", "m3-ops-100000", 1,
          {"vi":"Biết 50 000 − 18 500 = 31 500. Nếu tăng số bị trừ thêm 5 000 (thành 55 000) và giữ nguyên số trừ 18 500, hiệu mới đổi thế nào?","en":"Given 50 000 − 18 500 = 31 500. If the minuend increases by 5 000 (to 55 000) while 18 500 stays fixed, how does the difference change?"},
          {"vi":"Tăng thêm 5 000, từ 31 500 lên 36 500","en":"Increases by 5 000, from 31 500 to 36 500"},
          [{"vi":"Giảm đi 5 000, từ 31 500 còn 26 500","en":"Decreases by 5 000, from 31 500 down to 26 500","loi":{"vi":"Cách này nhầm số bị trừ với số trừ; có nhiều tiền hơn mà vẫn tiêu 18 500 đồng thì còn lại nhiều hay ít hơn?","en":"This swaps minuend and subtrahend; having more money while spending the same leaves more or less?"}},
            {"vi":"Vẫn giữ nguyên là 31 500 như lúc đầu","en":"Stays the same at 31 500 as before","loi":{"vi":"Cách này nghĩ chỉ khi cả hai số đổi thì hiệu mới đổi; 55 000 − 18 500 có bằng 31 500 không?","en":"This thinks the difference stays fixed; check whether 55 000 − 18 500 equals 31 500."}},
            {"vi":"Tăng thêm 500, từ 31 500 lên 32 000","en":"Increases by 500, from 31 500 to 32 000","loi":{"vi":"Cách này bỏ thiếu một chữ số 0; từ 50 000 lên 55 000 là tăng mấy nghìn?","en":"This drops a zero; going from 50 000 to 55 000 adds how many thousands?"}}],
          {"vi":"Giữ nguyên số trừ và tăng số bị trừ thêm 5 000 thì hiệu cũng tăng thêm đúng 5 000: 55 000 − 18 500 = 36 500.","en":"Keeping the subtrahend fixed and raising the minuend by 5 000 raises the difference by 5 000 to 36 500."}),
        q("o5-story-tt9", "m3-ops-100000", 1,
          {"vi":"Xưởng A làm được 31 200 chiếc bút, ít hơn xưởng B là 4 500 chiếc. Bạn Mai tìm số bút của xưởng B theo sơ đồ. Con đồng ý với nhận xét nào?","en":"Factory A makes 31 200 pens, which is 4 500 fewer than Factory B. Mai finds Factory B’s count as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 1, vì xưởng B làm nhiều hơn, phải cộng","en":"Wrong at step 1, because B makes more, so add"},
          [{"vi":"Sai bước 2, vì 31 200 − 4 500 phải bằng 27 700 chiếc","en":"Wrong at step 2, because 31 200 − 4 500 should equal 27 700","loi":{"vi":"Cách này chỉ tính lại phép trừ. Con thử cộng 27 700 + 4 500 xem ra bao nhiêu.","en":"This only redoes the subtraction. What does 27 700 + 4 500 make?"}},
            {"vi":"Sai bước 3, vì 26 700 là tổng bút của cả hai xưởng","en":"Wrong at step 3, because 26 700 is the combined total of both","loi":{"vi":"Cách này coi kết quả nhỏ hơn 31 200 là tổng hai xưởng; tổng hai xưởng có thể bé hơn riêng xưởng A không?","en":"This calls a number under 31 200 the total; can both factories together be less than Factory A alone?"}},
            {"vi":"Đúng hết, vì gặp “ít hơn” là làm phép trừ","en":"All correct, because “fewer” always means subtract","loi":{"vi":"Cách này chỉ nhìn một từ trong đề. Con vẽ hai đoạn thẳng cho hai xưởng rồi so lại.","en":"This looks at one word only. Draw a bar for each factory and compare."}}],
          {"vi":"Xưởng A ít hơn xưởng B 4 500 chiếc nghĩa là xưởng B nhiều hơn xưởng A 4 500 chiếc, nên phải cộng: 31 200 + 4 500 = 35 700 chiếc.","en":"Factory A having 4 500 fewer than B means B has 4 500 more than A, so add: 31 200 + 4 500 = 35 700."},
          {"loai":"day","o":[{"vi":"Thấy \"ít hơn\" nên trừ","en":"See 'fewer' so subtract"},{"vi":"Tính: 31 200 − 4 500","en":"Compute: 31 200 − 4 500"},{"vi":"Xưởng B có 26 700 chiếc","en":"Factory B has 26 700"}],"alt":{"vi":"Sơ đồ 3 bước của Mai: Thấy ít hơn nên trừ; Tính 31 200 − 4 500; Xưởng B có 26 700 chiếc.","en":"Mai’s 3-step flow: See 'fewer' so subtract; 31 200 − 4 500; Factory B has 26 700."}}),
        q("o5-story-tt10", "m3-ops-100000", 3,
          {"vi":"Kho có 62 000 kg xi măng. Ngày đầu xuất 15 000 kg, ngày sau xuất 18 000 kg (còn 29 000 kg). Nếu ngày đầu giảm xuất 3 000 kg (chỉ xuất 12 000 kg), lượng còn lại đổi thế nào?","en":"A warehouse has 62 000 kg of cement. Day 1 ships 15 000 kg and Day 2 ships 18 000 kg (29 000 kg left). If Day 1 ships 3 000 kg less (12 000 kg) while Day 2 stays 18 000 kg, how does the leftover change?"},
          {"vi":"Tăng thêm 3 000 kg, từ 29 000 lên 32 000 kg","en":"Increases by 3 000 kg, from 29 000 to 32 000 kg"},
          [{"vi":"Giảm đi 3 000 kg, từ 29 000 còn 26 000 kg","en":"Decreases by 3 000 kg, from 29 000 down to 26 000 kg","loi":{"vi":"Cách này nghĩ xuất ít đi thì còn lại ít đi; bớt lượng lấy ra khỏi kho thì trong kho còn nhiều hay ít hơn?","en":"This thinks shipping less leaves less; taking less out of storage leaves more or less inside?"}},
            {"vi":"Vẫn giữ nguyên là 29 000 kg như lúc đầu","en":"Stays the same at 29 000 kg as before","loi":{"vi":"Cách này quên tổng lượng xuất đã giảm; con thử tính 62 000 − 12 000 − 18 000 xem.","en":"This forgets total shipments dropped; compute 62 000 − 12 000 − 18 000 to check."}},
            {"vi":"Tăng thêm 6 000 kg, từ 29 000 lên 35 000 kg","en":"Increases by 6 000 kg, from 29 000 to 35 000 kg","loi":{"vi":"Cách này giảm lượng xuất của cả hai ngày; ở đây chỉ có mấy ngày đổi số liệu?","en":"This lowers both days’ shipments; how many days actually changed here?"}}],
          {"vi":"Tổng lượng xuất giảm từ 33 000 kg xuống 30 000 kg (ít đi 3 000 kg), nên lượng xi măng còn lại tăng thêm 3 000 kg thành 32 000 kg.","en":"Total shipped drops by 3 000 kg (from 33 000 to 30 000 kg), so remaining cement increases by 3 000 kg to 32 000 kg."}),
        q("m5-mul-tt9", "m3-muldiv-100000", 0,
          {"vi":"Bạn Nam đặt tính nhân 12 315 × 4 và ghi các bước như sơ đồ sau. Con kiểm tra lại, thấy thế nào?","en":"Nam multiplies 12 315 × 4 and writes the steps as shown below. Check it again. What do you find?"},
          {"vi":"Sai bước 3, vì quên cộng thêm 1 nhớ từ hàng trăm","en":"Wrong at step 3, because it forgot to add the 1 carried from hundreds"},
          [{"vi":"Sai bước 1, vì 15 × 4 phải bằng 50","en":"Wrong at step 1, because 15 × 4 should equal 50","loi":{"vi":"Cách này quên cộng nhớ 2 từ 5 × 4 = 20; con thử tính 10 × 4 cộng với 5 × 4 xem.","en":"This drops the carry 2 from 5 × 4 = 20; try adding 10 × 4 and 5 × 4."}},
            {"vi":"Sai bước 2, vì 3 × 4 phải bằng 16","en":"Wrong at step 2, because 3 × 4 should equal 16","loi":{"vi":"Cách này nhớ nhầm bảng nhân 4; con đếm 4 lần số 3 xem bằng mấy nhé.","en":"This misrecalls the 4s table; count 3 four times to check."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn kết quả. Con thử tính 12 000 × 4 và 315 × 4 rồi cộng lại.","en":"This trusts the answer. Try 12 000 × 4 and 315 × 4, then add them."}}],
          {"vi":"Ở hàng trăm, 3 × 4 = 12 viết 2 nhớ 1 sang hàng nghìn. Do đó hàng nghìn phải là 2 × 4 + 1 = 9, tích đúng là 49 260.","en":"In the hundreds, 3 × 4 = 12 writes 2 and carries 1 to thousands. So thousands is 2 × 4 + 1 = 9, giving 49 260."},
          {"loai":"day","o":[{"vi":"15 × 4 = 60, viết 60","en":"15 × 4 = 60, write 60"},{"vi":"Hàng trăm: 3 × 4 = 12","en":"Hundreds: 3 × 4 = 12"},{"vi":"Hàng nghìn: 2 × 4 = 8","en":"Thousands: 2 × 4 = 8"},{"vi":"Kết quả: 48 260","en":"Result: 48 260"}],"alt":{"vi":"Sơ đồ 4 bước nhân 12 315 × 4 của Nam: 15 × 4 = 60; Hàng trăm 3 × 4 = 12; Hàng nghìn 2 × 4 = 8; Kết quả 48 260.","en":"Nam’s 4-step flow for 12 315 × 4: 15 × 4 = 60; Hundreds 3 × 4 = 12; Thousands 2 × 4 = 8; Result 48 260."}}),
        q("m5-mul-tt10", "m3-muldiv-100000", 2,
          {"vi":"Biết 11 205 × 3 = 33 615. Nếu tăng chữ số hàng nghìn của thừa số đầu thêm 1 (thành 12 205) và vẫn nhân với 3, tích đổi thế nào?","en":"Given 11 205 × 3 = 33 615. If the thousands digit of the first factor increases by 1 (to 12 205) and we still multiply by 3, how does the product change?"},
          {"vi":"Tăng thêm 3 000, từ 33 615 lên 36 615","en":"Increases by 3 000, from 33 615 to 36 615"},
          [{"vi":"Tăng thêm 1 000, từ 33 615 lên 34 615","en":"Increases by 1 000, from 33 615 to 34 615","loi":{"vi":"Cách này quên nhân phần tăng thêm với 3; thêm 1 000 vào thừa số rồi gấp lên 3 lần thì tăng mấy nghìn?","en":"This forgets to multiply the increase by 3; what is 1 000 taken 3 times?"}},
            {"vi":"Tăng thêm 3, từ 33 615 lên 33 618","en":"Increases by 3, from 33 615 to 33 618","loi":{"vi":"Cách này coi 1 nghìn như 1 đơn vị; chữ số vừa tăng nằm ở hàng đơn vị hay hàng nghìn?","en":"This treats 1 thousand as 1 one; which place value was increased by 1?"}},
            {"vi":"Tăng thêm 30 000, từ 33 615 lên 63 615","en":"Increases by 30 000, from 33 615 to 63 615","loi":{"vi":"Cách này tăng nhầm sang hàng chục nghìn; từ 11 205 lên 12 205 là tăng mấy nghìn?","en":"This shifts the change to ten-thousands; how much bigger is 12 205 than 11 205?"}}],
          {"vi":"Thừa số đầu tăng thêm 1 000 nên khi nhân với 3, tích tăng thêm 1 000 × 3 = 3 000, thành 36 615.","en":"The first factor increases by 1 000, so multiplying by 3 increases the product by 1 000 × 3 = 3 000 to 36 615."}),
        q("m5-div-tt9", "m3-muldiv-100000", 2,
          {"vi":"Bạn Oanh chia 64 028 : 4 theo sơ đồ bốn bước sau. Nhận xét nào đúng?","en":"Oanh divides 64 028 : 4 in four steps as shown below. Which comment is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 2, vì chỉ viết một số 0, được 1 607","en":"Wrong at step 2, because you write one 0 to get 1 607","loi":{"vi":"Cách này bỏ bớt một chữ số 0; con thử ước lượng 1 607 × 4 xem có tới 64 028 không.","en":"This drops a zero; estimate 1 607 × 4; is it anywhere near 64 028?"}},
            {"vi":"Sai bước 2, vì không cần viết số 0, được 167","en":"Wrong at step 2, because no 0 is needed, giving 167","loi":{"vi":"Cách này bỏ hết các chữ số 0 ở giữa; 167 × 4 chỉ khoảng mấy trăm thôi?","en":"This drops all middle zeros; roughly how many hundreds is 167 × 4?"}},
            {"vi":"Sai bước 3, vì 28 : 4 = 8 nên ra 16 008","en":"Wrong at step 3, because 28 : 4 is 8 so quotient is 16 008","loi":{"vi":"Cách này đọc nhầm bảng chia 4; con thử nhân ngược 4 × 8 và 4 × 7 xem số nào ra 28.","en":"This misreads the 4s table; compare 4 × 8 and 4 × 7 to see which equals 28."}}],
          {"vi":"Thử lại bằng phép nhân: 16 007 × 4 = 64 028. Khi hạ 0 và hạ 2 đều bé hơn 4 nên đều phải viết 0 ở thương. Oanh làm đúng hết.","en":"Check: 16 007 × 4 = 64 028. Bringing down 0 and 2 (both under 4) each puts 0 in the quotient. Oanh is right."},
          {"loai":"day","o":[{"vi":"64 : 4 = 16","en":"64 : 4 = 16"},{"vi":"Hạ 0, hạ 2 đều viết 0","en":"Bring down 0, 2: write 0s"},{"vi":"Hạ 8: 28 : 4 = 7","en":"Bring down 8: 28 : 4 = 7"},{"vi":"Kết quả: 16 007","en":"Result: 16 007"}],"alt":{"vi":"Sơ đồ 4 bước chia 64 028 : 4 của Oanh: 64 : 4 = 16; Hạ 0, hạ 2 đều viết 0; Hạ 8 được 28 : 4 = 7; Kết quả 16 007.","en":"Oanh’s 4-step flow for 64 028 : 4: 64 : 4 = 16; 0 and 2 give 0s; 28 : 4 = 7; Result 16 007."}}),
        q("m5-div-tt10", "m3-muldiv-100000", 0,
          {"vi":"Có 48 000 quyển vở chia đều vào 6 kho thì mỗi kho có 8 000 quyển. Nếu chia đều toàn bộ số vở đó vào 3 kho thay vì 6 kho, số vở mỗi kho đổi thế nào?","en":"48 000 notebooks shared equally among 6 rooms give 8 000 per room. If shared equally among 3 rooms instead of 6, how does each room’s count change?"},
          {"vi":"Tăng gấp đôi, từ 8 000 lên 16 000 quyển","en":"Doubles from 8 000 to 16 000 notebooks"},
          [{"vi":"Giảm đi một nửa, từ 8 000 còn 4 000 quyển","en":"Halves from 8 000 down to 4 000 notebooks","loi":{"vi":"Cách này nghĩ số kho giảm một nửa thì mỗi kho cũng giảm; chia cùng số vở vào ít kho hơn thì mỗi kho chứa nhiều hay ít?","en":"This halves the count when rooms halve; splitting the same notebooks into fewer rooms puts more or less in each?"}},
            {"vi":"Tăng thêm 3 000, từ 8 000 lên 11 000 quyển","en":"Increases by 3 000, from 8 000 to 11 000 notebooks","loi":{"vi":"Cách này lấy 6 − 3 thành 3 nghìn cộng vào; con thử nhẩm 48 nghìn chia cho 3 xem ra mấy nghìn.","en":"This turns 6 − 3 into +3 000; try dividing 48 thousand by 3 mentally."}},
            {"vi":"Vẫn giữ nguyên là 8 000 quyển mỗi kho","en":"Stays the same at 8 000 notebooks per room","loi":{"vi":"Cách này quên tổng vở không đổi; 3 kho mỗi kho 8 000 quyển thì mới có tất cả bao nhiêu quyển?","en":"This forgets the total stays 48 000; how many notebooks would 3 rooms of 8 000 hold?"}}],
          {"vi":"Giữ nguyên 48 000 quyển và giảm số kho đi một nửa (từ 6 xuống 3) thì số vở mỗi kho tăng gấp đôi: 48 000 : 3 = 16 000 quyển.","en":"Keeping 48 000 notebooks fixed and halving the rooms (6 to 3) doubles each room’s share: 48 000 : 3 = 16 000."}),
        q("m5-story-tt9", "m3-muldiv-100000", 3,
          {"vi":"Kho chia đều 28 000 kg gạo vào 4 gian, rồi xuất đi 3 gian. Bạn Bảo tìm số gạo còn lại theo sơ đồ sau. Bài làm này đúng hay sai ở đâu?","en":"28 000 kg of rice is split equally into 4 rooms, then 3 rooms are shipped out. Bao finds the rice left as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 3, vì 21 000 kg là gạo xuất, không phải còn lại","en":"Wrong at step 3, because 21 000 kg was shipped out, not left"},
          [{"vi":"Sai bước 1, vì 28 000 : 4 phải bằng 700 kg mỗi gian","en":"Wrong at step 1, because 28 000 : 4 should equal 700 kg per room","loi":{"vi":"Cách này làm mất một chữ số 0; con thử nhân ngược 700 × 4 xem có bằng 28 000 không.","en":"This drops a zero; check whether 700 × 4 equals 28 000."}},
            {"vi":"Sai bước 2, vì 7 000 × 3 phải bằng 24 000 kg","en":"Wrong at step 2, because 7 000 × 3 should equal 24 000 kg","loi":{"vi":"Cách này đọc nhầm bảng nhân 7; 7 nghìn lấy 3 lần bằng mấy nghìn?","en":"This misreads the 7s table; what is 7 thousand times 3?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Con vẽ 4 gian kho rồi gạch đi những gian đã xuất.","en":"This trusts the diagram. Draw 4 rooms and cross out the ones shipped out."}}],
          {"vi":"21 000 kg là số gạo đã xuất đi ở 3 gian. Số gạo còn lại là 28 000 − 21 000 = 7 000 kg (đúng 1 gian).","en":"21 000 kg is the amount shipped from 3 rooms. The remaining rice is 28 000 − 21 000 = 7 000 kg (1 room)."},
          {"loai":"day","o":[{"vi":"Một gian có 7 000 kg","en":"One room has 7 000 kg"},{"vi":"Xuất 3 gian: 7 000 × 3","en":"Shipped 3 rooms: 7 000 × 3"},{"vi":"Còn lại: 21 000 kg gạo","en":"Left: 21 000 kg rice"}],"alt":{"vi":"Sơ đồ 3 bước của Bảo: Một gian có 7 000 kg; Xuất 3 gian 7 000 × 3; Còn lại 21 000 kg gạo.","en":"Bao’s 3-step flow: One room 7 000 kg; Shipped 3 rooms 7 000 × 3; Left 21 000 kg."}}),
        q("m5-story-tt10", "m3-muldiv-100000", 1,
          {"vi":"Xưởng làm 10 500 bánh mỗi ngày, 4 ngày làm 42 000 chiếc rồi bán 12 000 chiếc (còn 30 000). Nếu bán thêm 5 000 chiếc nữa còn lượng làm giữ nguyên, số bánh còn lại đổi thế nào?","en":"A bakery makes 10 500 cakes a day (42 000 in 4 days) and sells 12 000 (30 000 left). If 5 000 more cakes are sold while output stays fixed, how does the leftover change?"},
          {"vi":"Giảm đi 5 000 chiếc, từ 30 000 còn 25 000 chiếc","en":"Decreases by 5 000, from 30 000 down to 25 000"},
          [{"vi":"Tăng thêm 5 000 chiếc, từ 30 000 lên 35 000 chiếc","en":"Increases by 5 000, from 30 000 up to 35 000","loi":{"vi":"Cách này nghĩ bán nhiều hơn thì còn lại nhiều hơn; xuất kho thêm 5 000 chiếc thì trong kho ít đi hay nhiều lên?","en":"This thinks selling more leaves more; selling 5 000 extra makes stock grow or shrink?"}},
            {"vi":"Giảm đi 20 000 chiếc, từ 30 000 còn 10 000 chiếc","en":"Decreases by 20 000, from 30 000 down to 10 000","loi":{"vi":"Cách này nhân 5 000 với 4 ngày; đề nói tổng số bánh bán ra chỉ tăng thêm mấy nghìn chiếc?","en":"This multiplies 5 000 by 4 days; by how much did total sales actually increase?"}},
            {"vi":"Vẫn giữ nguyên là 30 000 chiếc như lúc đầu","en":"Stays the same at 30 000 cakes as before","loi":{"vi":"Cách này quên trừ thêm lượng bán mới; con thử lấy 42 000 trừ đi tổng lượng bán mới 17 000 xem.","en":"This forgets the extra sales; try subtracting the new sales 17 000 from 42 000."}}],
          {"vi":"Tổng bánh làm ra vẫn là 42 000 chiếc; lượng bán tăng từ 12 000 lên 17 000 chiếc nên bánh còn lại giảm đi đúng 5 000 chiếc (còn 25 000 chiếc).","en":"Output stays 42 000 while sales rise from 12 000 to 17 000, so leftovers decrease by 5 000 to 25 000 cakes."})
      ]
    },
    {
      id: "toan3-tl-so-lieu-kha-nang", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: số liệu, khả năng và số La Mã","en":"Maths 3 · Spot the slip, try a change: data, chance and Roman numerals"}, goal: GOAL,
      levels: [
        lv("dc-conclude", "So sánh và rút ra nhận xét đúng từ bảng số liệu", "Comparing and drawing valid conclusions from a table"),
        lv("ch-kind", "Chắc chắn, có thể, không thể", "Certain, possible, impossible"),
        lv("ch-make", "Đổi đồ vật để được khả năng cần có", "Changing the box to get the chance you want"),
        lv("ro-read", "Đọc, viết số La Mã", "Reading and writing Roman numerals"),
        lv("ro-clock", "Đồng hồ số La Mã", "Roman numeral clocks")
      ],
      questions: [
        q("dc-conclude-tt9", "m3-data-compare", 1,
          {"vi":"Biểu đồ cột ghi số vé xem xiếc bán trong bốn ngày (giả sử). Bạn Hà nói: “Thứ Bảy bán nhiều vé nhất vì hôm ấy ai cũng rảnh.” Con nghĩ sao về câu nói này?","en":"The bar chart shows circus tickets sold over four days (made-up data). Ha says: “Saturday sold the most because everyone was free that day.” What do you think?"},
          {"vi":"Phần đầu đúng, còn lí do thì biểu đồ không cho biết","en":"The first part is right, but the chart does not show the reason"},
          [{"vi":"Đúng cả câu, vì cột Thứ Bảy cao nhất","en":"All of it is right, because the Saturday bar is the tallest","loi":{"vi":"Cột cao cho biết số vé. Con tìm xem chỗ nào trên biểu đồ ghi ai rảnh, ai bận.","en":"A tall bar tells you the number of tickets. Where does the chart say who was free?"}},
            {"vi":"Sai cả câu, vì Chủ nhật mới bán nhiều vé nhất","en":"All of it is wrong, because Sunday sold the most","loi":{"vi":"Con dóng ngang đỉnh hai cột cuối sang trục số rồi so lại.","en":"Trace across from the tops of the last two bars to the scale and compare again."}},
            {"vi":"Phần đầu sai, còn lí do thì đúng","en":"The first part is wrong, but the reason is right","loi":{"vi":"Phần đầu nói về số vé, con kiểm được bằng độ cao các cột. Còn lí do thì kiểm ở đâu?","en":"The first part is about tickets; check it with the bars. Where could you check the reason?"}}],
          {"vi":"Thứ Bảy bán 70 vé, nhiều nhất trong bốn ngày, nên phần đầu đúng. Biểu đồ chỉ ghi số vé, không ghi vì sao khách mua, nên lí do chỉ là Hà đoán.","en":"Saturday sold 70 tickets, the most of the four days, so the first part is right. The chart shows only ticket numbers, not why people came, so the reason is just a guess."},
          {"loai":"cot","donVi":{"vi":"vé","en":"tickets"},"vach":10,"cot":[{"nhan":{"vi":"Thứ Năm","en":"Thu"},"so":30},{"nhan":{"vi":"Thứ Sáu","en":"Fri"},"so":50},{"nhan":{"vi":"Thứ Bảy","en":"Sat"},"so":70},{"nhan":{"vi":"Chủ nhật","en":"Sun"},"so":60}],"alt":{"vi":"Biểu đồ cột số vé: Thứ Năm 30, Thứ Sáu 50, Thứ Bảy 70, Chủ nhật 60 vé.","en":"Bar chart of tickets: Thu 30, Fri 50, Sat 70, Sun 60 tickets."}}),
        q("dc-conclude-tt10", "m3-data-compare", 3,
          {"vi":"Biểu đồ tranh ghi số cây hoa ba tổ trồng (mỗi hình là 5 cây). Nếu Tổ A trồng thêm 2 hình cây nữa, tổ nào trồng nhiều nhất?","en":"The pictogram shows flowers planted by three teams (each icon = 5). If Team A plants 2 more icons, how does the top rank change?"},
          {"vi":"Tổ A lên bằng Tổ B, cả hai cùng nhiều nhất (25 cây)","en":"Team A ties Team B for the most (25 flowers each)"},
          [{"vi":"Tổ A vượt lên dẫn đầu, nhiều hơn Tổ B","en":"Team A takes the lead ahead of Team B","loi":{"vi":"Cách này đếm thừa số hình của Tổ A; 3 hình cộng thêm 2 hình là mấy hình so với Tổ B?","en":"This overcounts Team A’s icons; how do 3 + 2 icons compare with Team B?"}},
            {"vi":"Tổ A vẫn ít nhất vì chỉ thêm 2 cây hoa","en":"Team A stays last since it added only 2 flowers","loi":{"vi":"Cách này nhầm 2 hình với 2 cây; mỗi hình trên biểu đồ ứng với mấy cây hoa?","en":"This confuses 2 icons with 2 flowers; how many flowers does each icon represent?"}},
            {"vi":"Tổ C trở thành tổ trồng nhiều nhất","en":"Team C becomes the team with the most","loi":{"vi":"Cách này đổi nhầm sang Tổ C; số hình của Tổ C và Tổ B có thay đổi không?","en":"This switches to Team C; did Team C’s or Team B’s icons change?"}}],
          {"vi":"Tổ A có 3 hình, thêm 2 hình thành 5 hình (25 cây), đúng bằng Tổ B (5 hình = 25 cây) và nhiều hơn Tổ C (4 hình = 20 cây).","en":"Team A grows from 3 to 5 icons (25 flowers), tying Team B (25) and beating Team C (20)."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"cây hoa","en":"flowers"},"hang":[{"nhan":{"vi":"Tổ A","en":"Team A"},"soHinh":3},{"nhan":{"vi":"Tổ B","en":"Team B"},"soHinh":5},{"nhan":{"vi":"Tổ C","en":"Team C"},"soHinh":4}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 5 cây hoa): Tổ A 3 hình, Tổ B 5 hình, Tổ C 4 hình.","en":"Pictogram (each icon = 5 flowers): Team A 3 icons, Team B 5 icons, Team C 4 icons."}}),
        q("ch-kind-tt9", "m3-chance", 0,
          {"vi":"Bảng ghi số quả bóng ba màu trong một túi kín. Bạn Thảo nói: \"Nhắm mắt lấy 1 quả thì việc lấy được bóng đỏ là có thể, dù bóng đỏ ít nhất.\" Nhận xét nào đúng?","en":"The table lists balls in a closed bag. Thao says: \"Drawing 1 ball with eyes closed, getting a red ball is possible even though red is fewest.\" Which comment is right?"},
          {"vi":"Thảo nói đúng","en":"Thao is right"},
          [{"vi":"Thảo sai, vì chỉ có 1 bóng đỏ nên không thể lấy trúng","en":"Thao is wrong, with only 1 red ball it is impossible","loi":{"vi":"Cách này nghĩ ít quá là không thể; miễn trong túi vẫn còn ít nhất 1 quả đỏ thì tay có thể chạm trúng không?","en":"This treats a small count as impossible; if 1 red ball is inside, can your hand still pick it?"}},
            {"vi":"Thảo sai, vì bóng vàng nhiều nhất nên chắc chắn lấy trúng vàng","en":"Thao is wrong, yellow is most so getting yellow is certain","loi":{"vi":"Cách này nhầm \"nhiều nhất\" với \"chắc chắn\"; muốn chắc chắn ra vàng thì các màu khác phải có mấy quả?","en":"This confuses 'most' with 'certain'; for yellow to be certain, how many other colours can be inside?"}},
            {"vi":"Thảo sai, vì phải có ít nhất 2 bóng đỏ mới là có thể","en":"Thao is wrong, you need at least 2 red balls to be possible","loi":{"vi":"Cách này tự đặt thêm điều kiện 2 quả; chỉ 1 quả bóng đỏ nằm trong túi có cơ hội được rút ra không?","en":"This adds a 2-ball rule; does a single red ball inside still have a chance to be drawn?"}}],
          {"vi":"Trong túi có 1 bóng đỏ cùng các bóng màu khác, nên nhắm mắt lấy 1 quả vẫn có thể lấy trúng bóng đỏ (không chắc chắn, cũng không phải không thể). Thảo nói đúng hoàn toàn.","en":"With 1 red ball and other colours inside, drawing red is possible (neither certain nor impossible). Thao is completely right."},
          {"loai":"bang","cot":[{"vi":"Màu bóng","en":"Ball colour"},{"vi":"Số lượng","en":"Count"}],"hang":[[{"vi":"Đỏ","en":"Red"},1],[{"vi":"Vàng","en":"Yellow"},6],[{"vi":"Xanh","en":"Blue"},2]],"alt":{"vi":"Bảng số bóng trong túi kín: 1 bóng Đỏ, 6 bóng Vàng, 2 bóng Xanh.","en":"Table of balls in closed bag: 1 Red, 6 Yellow, 2 Blue."}}),
        q("ch-kind-tt10", "m3-chance", 2,
          {"vi":"Hộp kín có 6 bi tím và 4 bi cam, nên nhắm mắt lấy 1 viên thì lấy được bi tím là có thể. Nếu lấy hết 4 bi cam ra khỏi hộp, khả năng lấy được bi tím đổi thế nào?","en":"A closed box has 6 purple and 4 orange marbles, so drawing purple is possible. If all 4 orange marbles are removed, how does the chance of drawing purple change?"},
          {"vi":"Đổi từ có thể sang chắc chắn","en":"Changes from possible to certain"},
          [{"vi":"Đổi từ có thể sang không thể","en":"Changes from possible to impossible","loi":{"vi":"Cách này nhầm màu bị lấy ra; sau khi bỏ hết bi cam, trong hộp còn lại toàn bi màu gì?","en":"This mixes up which colour was removed; after removing orange, what colour remains inside?"}},
            {"vi":"Vẫn giữ nguyên là có thể như lúc đầu","en":"Stays possible just like before","loi":{"vi":"Cách này quên trong hộp không còn màu khác; nếu toàn bộ hộp chỉ có bi tím thì có lấy trúng màu khác được không?","en":"This forgets no other colours remain; if only purple marbles are left, can you draw another colour?"}},
            {"vi":"Vẫn không nói chắc được vì vẫn nhắm mắt lấy","en":"Still cannot be sure, because you draw with eyes closed","loi":{"vi":"Nhắm mắt thì không chọn được viên nào. Con kể xem lúc này tay có thể chạm phải những màu gì.","en":"With eyes closed you cannot choose. List the colours your hand could touch now."}}],
          {"vi":"Khi lấy hết 4 viên bi cam ra, trong hộp chỉ còn 6 viên bi tím. Do đó nhắm mắt lấy 1 viên thì chắc chắn lấy được bi tím.","en":"Removing all 4 orange marbles leaves only 6 purple ones, so drawing a purple marble becomes certain."}),
        q("ch-make-tt9", "m3-chance", 2,
          {"vi":"Biểu đồ cột ghi số thẻ trong một hộp kín. Bạn Sơn bỏ thêm 12 thẻ Sao vào và nói: “Bây giờ nhắm mắt rút 1 thẻ thì chắc chắn ra thẻ Sao.” Đã chắc chắn chưa?","en":"The bar chart shows the cards in a closed box. Son adds 12 more Star cards and says: “Now if I draw 1 card with my eyes closed, it is certain to be a Star.” Is it certain yet?"},
          {"vi":"Chưa được, vì trong hộp vẫn còn thẻ Trăng và thẻ Mây","en":"Not yet, because Moon and Cloud cards are still in the box"},
          [{"vi":"Chưa được, vì phải thêm đủ 20 thẻ Sao nữa","en":"Not yet, because Son must add 20 Star cards","loi":{"vi":"Cách này nghĩ cứ nhiều thẻ Sao là chắc chắn; dù có 100 thẻ Sao nhưng còn 1 thẻ Mây thì có chắc chắn không?","en":"This thinks more Star cards create certainty; even with 100 Stars and 1 Cloud, is Star guaranteed?"}},
            {"vi":"Chưa được, vì số thẻ ba loại chưa bằng nhau","en":"Not yet, because the three kinds are not equal","loi":{"vi":"Cách này làm tăng thêm thẻ khác loại; muốn chắc chắn ra thẻ Sao thì hộp nên chứa những loại thẻ nào?","en":"This adds other card types; to guarantee a Star card, which types may be in the box?"}},
            {"vi":"Được rồi, vì thẻ Sao nhiều hơn hẳn các thẻ kia","en":"Yes, because there are far more Star cards than the others","loi":{"vi":"Cách này nhầm nhiều hơn với chắc chắn; khi nhắm mắt rút, tay có thể rút nhầm vào 4 thẻ Trăng không?","en":"This confuses 'most' with 'certain'; could a blind draw still pick one of the 4 Moon cards?"}}],
          {"vi":"Dù thêm bao nhiêu thẻ Sao, miễn trong hộp vẫn còn thẻ Trăng và Mây thì vẫn có thể rút trúng chúng. Muốn chắc chắn, phải lấy hết thẻ Trăng và Mây ra.","en":"No matter how many Star cards are added, Moon and Cloud cards can still be drawn. All Moon and Cloud cards must be removed."},
          {"loai":"cot","donVi":{"vi":"thẻ","en":"cards"},"vach":2,"cot":[{"nhan":{"vi":"Sao","en":"Star"},"so":8},{"nhan":{"vi":"Trăng","en":"Moon"},"so":4},{"nhan":{"vi":"Mây","en":"Cloud"},"so":2}],"alt":{"vi":"Biểu đồ cột số thẻ trong hộp: Sao 8 thẻ, Trăng 4 thẻ, Mây 2 thẻ.","en":"Bar chart of cards in the box: Star 8, Moon 4, Cloud 2."}}),
        q("ch-make-tt10", "m3-chance", 0,
          {"vi":"Một túi kín chỉ có 7 chiếc cúc trắng nên nhắm mắt lấy 1 chiếc thì chắc chắn ra cúc trắng. Nếu bỏ thêm đúng 1 chiếc cúc đen vào túi, khả năng lấy được cúc trắng đổi thế nào?","en":"A closed bag holds only 7 white buttons, so drawing white is certain. If 1 black button is added, how does the chance of drawing white change?"},
          {"vi":"Đổi từ chắc chắn sang có thể","en":"Changes from certain to possible"},
          [{"vi":"Vẫn là chắc chắn vì 7 cúc trắng nhiều hơn hẳn 1 cúc đen","en":"Stays certain because 7 white greatly outnumber 1 black","loi":{"vi":"Cách này nghĩ 1 chiếc cúc đen quá ít để ảnh hưởng; nhắm mắt rút thì tay có thể lấy đúng chiếc cúc đen không?","en":"This thinks 1 black button is too few to matter; could a blind draw still pick that black button?"}},
            {"vi":"Đổi từ chắc chắn sang không thể","en":"Changes from certain to impossible","loi":{"vi":"Cách này nghĩ thêm cúc đen thì không lấy được cúc trắng nữa; 7 chiếc cúc trắng vẫn còn ở đâu?","en":"This thinks adding black prevents white; where are the 7 white buttons?"}},
            {"vi":"Chỉ đổi sang có thể khi bỏ thêm đủ 7 chiếc cúc đen","en":"Only becomes possible if 7 black buttons are added","loi":{"vi":"Cách này nghĩ hai màu phải bằng nhau mới hết chắc chắn; chỉ cần mấy chiếc cúc khác màu là không còn chắc chắn?","en":"This thinks both colours must tie to lose certainty; how many different buttons break certainty?"}}],
          {"vi":"Chỉ cần có thêm 1 chiếc cúc đen thì vẫn có khả năng lấy trúng cúc đen. Vì vậy lấy được cúc trắng đổi từ chắc chắn sang có thể.","en":"Adding even 1 black button creates a chance of drawing black, so drawing white shifts from certain to possible."}),
        q("ro-read-tt9", "m3-roman", 3,
          {"vi":"Bạn Trang viết giá trị của ba số La Mã vào bảng sau. Con kiểm tra lại, thấy thế nào?","en":"Trang wrote the values of three Roman numerals in the table below. Check it again. What do you find?"},
          {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong"},
          [{"vi":"Sai dòng 1, vì XIV phải bằng 16","en":"Wrong in row 1, because XIV should equal 16","loi":{"vi":"Cách này cộng I vào V; khi chữ I đứng bên trái chữ V thì IV là 4 hay 6?","en":"This adds I to V; when I stands left of V, is IV equal to 4 or 6?"}},
            {"vi":"Sai dòng 3, vì XIX phải bằng 21","en":"Wrong in row 3, because XIX should equal 21","loi":{"vi":"Cách này cộng 10 + 1 + 10; cụm IX đứng sau X có giá trị bằng mấy?","en":"This adds 10 + 1 + 10; what value does IX represent after X?"}},
            {"vi":"Sai dòng 2, vì XVII phải bằng 13","en":"Wrong in row 2, because XVII should equal 13","loi":{"vi":"Cách này trừ II khỏi V; hai chữ I đứng bên phải chữ V thì cộng thêm hay bớt đi?","en":"This subtracts II from V; when II stands right of V, do you add or subtract?"}}],
          {"vi":"X là 10, IV là 4 nên XIV = 14; VII là 7 nên XVII = 17; IX là 9 nên XIX = 19. Trang làm đúng cả ba dòng.","en":"X is 10, IV is 4 (14), VII is 7 (17), and IX is 9 (19). Trang got all three right."},
          {"loai":"bang","cot":[{"vi":"Số La Mã","en":"Roman"},{"vi":"Trang ghi","en":"Trang wrote"}],"hang":[["XIV","14"],["XVII","17"],["XIX","19"]],"alt":{"vi":"Bảng đổi số La Mã của Trang: XIV là 14; XVII là 17; XIX là 19.","en":"Trang’s Roman numeral table: XIV is 14; XVII is 17; XIX is 19."}}),
        q("ro-read-tt10", "m3-roman", 1,
          {"vi":"Số La Mã XI biểu thị số 11. Nếu chuyển chữ I từ bên phải sang bên trái chữ X (thành IX), giá trị của số đổi thế nào?","en":"The Roman numeral XI means 11. If I moves from the right of X to the left of X (making IX), how does the value change?"},
          {"vi":"Giảm đi 2 đơn vị, từ 11 xuống còn 9","en":"Decreases by 2, from 11 down to 9"},
          [{"vi":"Giảm đi 1 đơn vị, từ 11 xuống còn 10","en":"Decreases by 1, from 11 down to 10","loi":{"vi":"Cách này chỉ bỏ đi chữ I mà quên trừ thêm 1; số 10 trong số La Mã viết là chữ gì?","en":"This only drops the I without subtracting 1; how is 10 written in Roman numerals?"}},
            {"vi":"Vẫn giữ nguyên là 11 vì vẫn có một X và một I","en":"Stays 11 because it still has one X and one I","loi":{"vi":"Cách này quên vị trí trái phải làm đổi cộng thành trừ; chữ I bên trái chữ X nghĩa là cộng 1 hay bớt 1?","en":"This ignores position; does I on the left of X mean adding 1 or subtracting 1?"}},
            {"vi":"Tăng thêm 2 đơn vị, từ 11 lên 13","en":"Increases by 2, from 11 up to 13","loi":{"vi":"Cách này nghĩ chuyển sang trái thì số lớn hơn; IX trên mặt đồng hồ đứng ngay trước số mấy?","en":"This thinks moving left makes it bigger; on a clock face, which number does IX sit right before?"}}],
          {"vi":"XI = 10 + 1 = 11, còn IX = 10 − 1 = 9. Chuyển chữ I từ phải sang trái làm giá trị giảm đi 11 − 9 = 2 đơn vị.","en":"XI = 10 + 1 = 11 while IX = 10 − 1 = 9, so moving I to the left decreases the value by 2."}),
        q("ro-clock-tt9", "m3-roman", 1,
          {"vi":"Đồng hồ trong hình chỉ 4 giờ rưỡi. Bạn Hùng nói: “Nếu là đồng hồ số La Mã thì kim dài đang chỉ chữ IV.” Hùng nói đúng không?","en":"The clock in the picture shows half past 4. Hung says: “On a clock with Roman numerals, the long hand would point to IV.” Is Hung right?"},
          {"vi":"Sai, kim dài đang chỉ chữ VI","en":"Wrong, it points to VI"},
          [{"vi":"Sai, kim dài đang chỉ chữ XII","en":"Wrong, it points to XII","loi":{"vi":"Cách này nhìn lên đỉnh đồng hồ; lúc giờ rưỡi thì kim dài chỉ thẳng lên trên hay thẳng xuống dưới?","en":"This looks at the top of the clock; at half past, does the minute hand point up or down?"}},
            {"vi":"Sai, kim dài đang chỉ chữ V","en":"Wrong, it points to V","loi":{"vi":"Cách này nhầm vị trí 30 phút là số 5; con thử đếm 5, 10, 15, 20, 25, 30 xem rơi vào số mấy.","en":"This puts 30 minutes at 5; skip-count by 5s to see which number 30 minutes lands on."}},
            {"vi":"Đúng, kim dài đang chỉ chữ IV","en":"Right, it points to IV","loi":{"vi":"Hai chữ I và V xếp khác thứ tự thì ra hai số khác nhau. Con đọc lại IV là số mấy.","en":"I and V in a different order make a different number. What number is IV?"}}],
          {"vi":"Lúc 4 giờ rưỡi, kim dài chỉ thẳng xuống số 6, viết bằng số La Mã là VI. Hùng đã đảo ngược thành IV (số 4).","en":"At 4:30, the minute hand points to 6, written VI in Roman numerals. Hung reversed it to IV (4)."},
          {"loai":"dong-ho","mat":[{"gio":4,"phut":30,"nhan":{"vi":"4 giờ rưỡi chiều","en":"4:30 PM"}}],"alt":{"vi":"Mặt đồng hồ lúc 4 giờ rưỡi chiều: kim ngắn giữa số 4 và 5, kim dài chỉ số 6.","en":"Clock face at 4:30 PM: hour hand between 4 and 5, minute hand on 6."}}),
        q("ro-clock-tt10", "m3-roman", 3,
          {"vi":"Kim ngắn của một đồng hồ số La Mã đang chỉ đúng chữ II. Nếu quay kim về 3 giờ trước đó, kim ngắn chỉ chữ nào?","en":"The short hand of a Roman-numeral clock points exactly to II. If you turn it back to 3 hours earlier, which numeral does it point to?"},
          {"vi":"Chữ XI","en":"XI"},
          [{"vi":"Chữ V","en":"V","loi":{"vi":"Kim này quay đi 3 giờ theo chiều tới. Con xem đề bảo quay về trước hay về sau.","en":"This turns 3 hours forwards. Does the question say earlier or later?"}},
            {"vi":"Chữ XII","en":"XII","loi":{"vi":"Con đếm lại từng giờ khi quay ngược, bắt đầu đếm từ lúc kim rời chữ II.","en":"Count each hour as you turn back, starting when the hand leaves II."}},
            {"vi":"Chữ IX","en":"IX","loi":{"vi":"Chữ I đứng trước hay đứng sau X cho hai số khác nhau. Con đọc lại IX là số mấy.","en":"I before X and I after X are two different numbers. What number is IX?"}}],
          {"vi":"Quay ngược 3 giờ từ 2 giờ: 1 giờ, 12 giờ, 11 giờ. Số 11 viết bằng chữ số La Mã là XI (10 + 1), còn IX là 9.","en":"Going back 3 hours from 2 o’clock: 1, 12, 11. In Roman numerals 11 is XI (10 + 1), while IX is 9."})
      ]
    },
    {
      id: "toan3-tl-hinh-goc", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: hình, góc và đối xứng","en":"Maths 3 · Spot the slip, try a change: shapes, angles and symmetry"}, goal: GOAL,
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
        q("sm-tools-tt9", "m3-shapes-make", 0,
          {"vi":"Bạn An ghi ba việc khi dùng compa và thước kẻ để vẽ đường tròn bán kính 5 cm vào bảng. Bài làm này đúng hay sai ở đâu?","en":"An listed three steps to draw a 5 cm circle using a compass and ruler in the table. Is this right, or where does it go wrong?"},
          {"vi":"Sai việc 3, vì mũi nhọn phải đứng yên ở tâm O","en":"Wrong at step 3, because the needle must stay at O"},
          [{"vi":"Sai việc 1, vì bán kính 5 cm phải mở compa rộng 10 cm","en":"Wrong at step 1, because a 5 cm radius needs a 10 cm opening","loi":{"vi":"Cách này lấy đường kính làm độ mở compa; khoảng cách hai chân compa bằng bán kính hay đường kính?","en":"This sets the compass to the diameter; does the compass opening equal the radius or the diameter?"}},
            {"vi":"Sai việc 2, vì phải đặt đầu bút chì vào tâm O","en":"Wrong at step 2, because the pencil tip goes at centre O","loi":{"vi":"Cách này đổi ngược hai chân compa; đầu nào đứng yên làm tâm còn đầu nào quay vẽ nét chì?","en":"This swaps the two compass legs; which leg stays at the centre and which draws the line?"}},
            {"vi":"Đúng hết, không việc nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Con cầm compa làm thử đúng từng việc xem được hình gì.","en":"This reads too fast. Take a compass and do each step exactly. What do you get?"}}],
          {"vi":"Khi quay compa vẽ đường tròn, mũi nhọn phải luôn giữ cố định tại tâm O để mọi điểm trên đường tròn đều cách O đúng 5 cm.","en":"While turning the compass, the needle must stay fixed at O so every point on the circle stays 5 cm from O."},
          {"loai":"bang","cot":[{"vi":"Thứ tự","en":"Step"},{"vi":"Cách An làm","en":"An’s action"}],"hang":[[{"vi":"Việc 1","en":"Step 1"},{"vi":"Mở compa rộng 5 cm","en":"Open compass 5 cm"}],[{"vi":"Việc 2","en":"Step 2"},{"vi":"Đặt mũi nhọn tâm O","en":"Pin needle at O"}],[{"vi":"Việc 3","en":"Step 3"},{"vi":"Dịch mũi nhọn khi quay","en":"Move pin while turning"}]],"alt":{"vi":"Bảng cách vẽ đường tròn của An: Việc 1 Mở compa rộng 5 cm; Việc 2 Đặt mũi nhọn tâm O; Việc 3 Dịch mũi nhọn khi quay.","en":"An’s circle steps: Step 1 Open compass 5 cm; Step 2 Pin needle at O; Step 3 Move pin while turning."}}),
        q("sm-tools-tt10", "m3-shapes-make", 2,
          {"vi":"Đoạn thẳng AB đặt trên thước từ vạch 1 cm đến vạch 6 cm như hình. Nếu giữ nguyên đầu A ở vạch 1 cm và kéo dài đầu B đến vạch 9 cm, độ dài đoạn AB đổi thế nào?","en":"Segment AB sits from 1 cm to 6 cm on the ruler. If end A stays at 1 cm and end B extends to 9 cm, how does AB’s length change?"},
          {"vi":"Dài thêm 3 cm, từ 5 cm lên 8 cm","en":"Grows by 3 cm, from 5 cm to 8 cm"},
          [{"vi":"Dài thêm 3 cm, từ 6 cm lên 9 cm","en":"Grows by 3 cm, from 6 cm to 9 cm","loi":{"vi":"Cách này đọc thẳng vạch đầu B mà quên đầu A ở số 1; đoạn từ vạch 1 đến vạch 6 dài mấy cm?","en":"This reads end B’s mark without subtracting 1; how long is the segment from 1 cm to 6 cm?"}},
            {"vi":"Dài thêm 4 cm, từ 5 cm lên 9 cm","en":"Grows by 4 cm, from 5 cm to 9 cm","loi":{"vi":"Cách này trừ nhầm mốc đầu của đoạn mới; từ vạch 1 cm đến vạch 9 cm là mấy xăng-ti-mét?","en":"This misreads the new length; how many cm is it from 1 cm to 9 cm?"}},
            {"vi":"Dài thêm 9 cm, từ 5 cm lên 14 cm","en":"Grows by 9 cm, from 5 cm to 14 cm","loi":{"vi":"Cách này cộng vạch 9 cm vào độ dài cũ; vạch 9 cm là vị trí mới của đầu B chứ không phải phần thêm.","en":"This adds 9 cm to the old length; 9 cm is B’s new mark, not the added length."}}],
          {"vi":"Lúc đầu AB dài 6 − 1 = 5 cm. Sau khi kéo dài đầu B tới vạch 9 cm, AB dài 9 − 1 = 8 cm, tức là dài thêm 3 cm.","en":"Initially AB is 6 − 1 = 5 cm. Extending B to 9 cm makes AB 9 − 1 = 8 cm, growing by 3 cm."},
          {"loai":"thuoc","dai":10,"tu":1,"den":6,"nhan":{"vi":"Đoạn thẳng AB","en":"Segment AB"},"alt":{"vi":"Thước 10 cm, đoạn thẳng AB đặt từ vạch 1 cm đến vạch 6 cm.","en":"A 10 cm ruler with segment AB from the 1 cm mark to the 6 cm mark."}}),
        q("sm-circle-tt9", "m3-shapes-make", 2,
          {"vi":"Bạn Lâm muốn vẽ một đường tròn có đường kính 12 cm và làm theo sơ đồ sau. Con đồng ý với nhận xét nào?","en":"Lam wants to draw a circle with a 12 cm diameter and follows the steps below. Which comment do you agree with?"},
          {"vi":"Sai bước 1, vì chỉ cần mở compa bằng bán kính là 6 cm","en":"Wrong at step 1, because the compass only opens to the 6 cm radius"},
          [{"vi":"Sai bước 2, vì mở 12 cm thì bán kính là 6 cm","en":"Wrong at step 2, because a 12 cm opening gives a 6 cm radius","loi":{"vi":"Cách này nghĩ độ mở compa bằng đường kính; khi quay compa, khoảng cách từ tâm ra vành tròn là gì?","en":"This thinks the compass width is the diameter; what is the distance from centre to rim?"}},
            {"vi":"Sai bước 3, vì đường kính cũng bằng 12 cm","en":"Wrong at step 3, because the diameter is 12 cm too","loi":{"vi":"Cách này cho đường kính bằng bán kính; đường kính dài gấp mấy lần bán kính?","en":"This equates diameter and radius; how many times the radius is the diameter?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này quên xem kết quả cuối cùng; hình Lâm vẽ ra có đường kính bao nhiêu cm so với yêu cầu?","en":"This ignores the final size; how does the drawn 24 cm diameter compare with the 12 cm goal?"}}],
          {"vi":"Độ mở compa chính là bán kính. Muốn đường kính 12 cm thì chỉ mở compa rộng 12 : 2 = 6 cm. Lâm mở 12 cm nên hình to gấp đôi.","en":"The compass opening is the radius. For a 12 cm diameter, open it to 12 : 2 = 6 cm, not 12 cm."},
          {"loai":"day","o":[{"vi":"Mở compa rộng đúng 12 cm","en":"Open compass to 12 cm"},{"vi":"Quay được bán kính 12 cm","en":"Draws a 12 cm radius"},{"vi":"Đường kính hình vẽ: 24 cm","en":"Drawn diameter: 24 cm"}],"alt":{"vi":"Sơ đồ 3 bước của Lâm: Mở compa rộng 12 cm; Quay được bán kính 12 cm; Đường kính hình vẽ 24 cm.","en":"Lam’s 3-step flow: Open compass 12 cm; Radius 12 cm; Drawn diameter 24 cm."}}),
        q("sm-circle-tt10", "m3-shapes-make", 0,
          {"vi":"Một hình tròn tâm O có bán kính 5 cm và đường kính 10 cm. Nếu tăng bán kính thêm 2 cm (thành 7 cm), đường kính của hình tròn đổi thế nào?","en":"A circle has radius 5 cm and diameter 10 cm. If the radius increases by 2 cm (to 7 cm), how does the diameter change?"},
          {"vi":"Tăng thêm 4 cm, từ 10 cm lên 14 cm","en":"Increases by 4 cm, from 10 cm to 14 cm"},
          [{"vi":"Tăng thêm 2 cm, từ 10 cm lên 12 cm","en":"Increases by 2 cm, from 10 cm to 12 cm","loi":{"vi":"Cách này chỉ tăng một phía của đường kính; đường kính gồm mấy bán kính nối thẳng hàng?","en":"This extends only one side; how many radii make up one full diameter?"}},
            {"vi":"Tăng gấp đôi, từ 10 cm lên 20 cm","en":"Doubles from 10 cm up to 20 cm","loi":{"vi":"Cách này nhầm \"tăng thêm 2 cm\" thành \"gấp 2 lần\"; con thử tính 7 × 2 xem đường kính mới bằng mấy.","en":"This confuses adding 2 cm with doubling; compute 7 × 2 for the new diameter."}},
            {"vi":"Tăng thêm 7 cm, từ 10 cm lên 17 cm","en":"Increases by 7 cm, from 10 cm to 17 cm","loi":{"vi":"Cách này cộng bán kính mới vào đường kính cũ; đường kính mới bằng bán kính mới nhân với mấy?","en":"This adds the new radius to the old diameter; multiply the new radius by what to get diameter?"}}],
          {"vi":"Đường kính luôn gấp 2 lần bán kính. Khi bán kính tăng 2 cm thành 7 cm thì đường kính mới là 7 × 2 = 14 cm, tăng thêm 4 cm.","en":"Diameter is always twice the radius. A 7 cm radius gives a 14 cm diameter, which is 4 cm longer."}),
        q("sm-compose-tt9", "m3-shapes-make", 3,
          {"vi":"Trên lưới ô vuông 1 cm², hình tô màu có 6 ô vuông kín và 2 hình tam giác (mỗi tam giác bằng nửa ô vuông). Bạn Minh đếm được 8 ô vuông. Con kiểm tra lại, thấy thế nào?","en":"On the 1 cm² grid, the shaded shape has 6 full squares and 2 half-square triangles. Minh counts 8 squares. Check it again. What do you find?"},
          {"vi":"Sai, hai tam giác ghép lại chỉ được 1 ô","en":"Wrong, the two triangles make only 1 square"},
          [{"vi":"Sai, riêng ô vuông kín đã có 8 ô","en":"Wrong, there are 8 full squares already","loi":{"vi":"Cách này đếm lại phần ô vuông kín; con đếm từng ô kín ở hai cột trái xem có đúng 6 ô không.","en":"This recounts full squares; check the left two columns to see how many full squares there are."}},
            {"vi":"Sai, chỉ được tính 6 ô vuông kín","en":"Wrong, only the 6 full squares count","loi":{"vi":"Cách này bỏ mất phần tam giác tô màu; hai nửa ô vuông ghép lại tạo thành mấy ô vuông kín?","en":"This ignores the shaded triangles; how many full squares do two half-squares form together?"}},
            {"vi":"Đúng, 6 ô kín và 2 tam giác là 8 ô","en":"Right, 6 full squares and 2 triangles make 8","loi":{"vi":"Cách này cộng số mảnh mà không xem kích thước; một tam giác bằng nửa ô có bằng 1 ô nguyên không?","en":"This adds piece counts ignoring size; is a half-square triangle equal to a whole square?"}}],
          {"vi":"Hai nửa ô vuông ghép lại bằng đúng 1 ô vuông kín. Do đó hình tô màu rộng 6 + 1 = 7 ô vuông, không phải 8 ô vuông.","en":"Two half-squares combine into 1 full square, so the shaded shape covers 6 + 1 = 7 squares, not 8."},
          {"loai":"luoi","dong":["##..","##..","##nn"],"alt":{"vi":"Lưới ô vuông 1 cm² tô 6 ô vuông kín ở hai cột trái và 2 nửa ô vuông ở hàng dưới bên phải.","en":"A 1 cm² grid with 6 full shaded squares on the left two columns and 2 half squares at the bottom right."}}),
        q("sm-compose-tt10", "m3-shapes-make", 1,
          {"vi":"Ghép hai hình vuông cạnh 2 cm thành hình chữ nhật như hình. Nếu ghép thêm hai hình vuông như thế thành một hàng ngay bên dưới, con được hình gì?","en":"Two squares with 2 cm sides make the rectangle shown. If you add two more of these squares in a row just below, what shape do you get?"},
          {"vi":"Hình vuông cạnh 4 cm","en":"A square with 4 cm sides"},
          [{"vi":"Hình vuông cạnh 8 cm","en":"A square with 8 cm sides","loi":{"vi":"Cách này cộng cạnh của cả bốn hình. Con đếm xem mỗi hàng có mấy hình vuông.","en":"This adds the sides of all four squares. How many squares are in each row?"}},
            {"vi":"Hình chữ nhật dài 8 cm, rộng 2 cm","en":"A rectangle 8 cm long and 2 cm wide","loi":{"vi":"Hình này có khi xếp cả bốn hình vuông thành một hàng dài. Đề bảo đặt thêm ở đâu?","en":"That is all four squares in one long row. Where does the question put the new ones?"}},
            {"vi":"Hình chữ nhật dài 4 cm, rộng 3 cm","en":"A rectangle 4 cm long and 3 cm wide","loi":{"vi":"Cách này mới thêm một hàng ô nhỏ. Con xem một hình vuông cao mấy ô.","en":"This adds just one row of small squares. How many small squares tall is each square?"}}],
          {"vi":"Chiều ngang vẫn là 2 + 2 = 4 cm. Chiều dọc từ 2 cm thành 2 + 2 = 4 cm. Bốn cạnh đều dài 4 cm nên được hình vuông.","en":"Across, it is still 2 + 2 = 4 cm. Down, it grows from 2 cm to 2 + 2 = 4 cm. All four sides are 4 cm, so it is a square."},
          {"loai":"luoi","dong":["####","####","....","...."],"alt":{"vi":"Lưới 4 hàng, 4 cột. Hai hàng trên tô kín 4 ô mỗi hàng, hai hàng dưới để trống.","en":"A grid with 4 rows and 4 columns. The top two rows are fully shaded; the bottom two are empty."}}),
        q("sy-axis-tt9", "m3-symmetry", 1,
          {"vi":"Trên lưới 6 cột, bạn Chi nói đường kẻ dọc chính giữa (giữa cột 3 và cột 4) là đường đối xứng của hình tô màu. Nhận xét nào đúng?","en":"On the 6-column grid, Chi says the vertical midline (between columns 3 and 4) is a line of symmetry of the shaded shape. Which comment is right?"},
          {"vi":"Sai, vì ở hàng dưới cùng, hai bên không khớp","en":"Wrong, because the two sides do not match in the bottom row"},
          [{"vi":"Sai, vì ở hàng trên cùng, hai bên không khớp","en":"Wrong, because the two sides do not match in the top row","loi":{"vi":"Cách này nghi ngờ hàng đầu; nếu gấp đôi theo đường giữa thì ô cột 3 có chồng khít ô cột 4 không?","en":"This doubts the top row; when folded at the midline, does column 3 land on column 4?"}},
            {"vi":"Sai, vì ở hàng giữa, hai bên không khớp","en":"Wrong, because the two sides do not match in the middle row","loi":{"vi":"Cách này đếm lệch hàng giữa; con đếm số ô tô bên trái và bên phải đường giữa ở hàng 2 xem.","en":"This miscounts the middle row; count shaded squares left and right of the midline in row 2."}},
            {"vi":"Đúng, vì có hai hàng khớp nhau rồi là đủ","en":"Right, because two matching rows are enough","loi":{"vi":"Cách này chưa xét cả hình. Khi gấp giấy, phần nào của hình cũng phải trùng khít.","en":"This does not check the whole shape. When you fold, every part must match."}}],
          {"vi":"Hai hàng trên đối xứng nhau, nhưng hàng dưới cùng chỉ tô 3 ô bên trái còn bên phải trống. Gấp theo đường giữa hai nửa không trùng khít nên không đối xứng.","en":"The top two rows match, but the bottom row only has 3 shaded squares on the left and none on the right, so it is not symmetric."},
          {"loai":"luoi","dong":["..##..",".####.","###..."],"alt":{"vi":"Lưới 3 dòng 6 cột: hàng 1 tô cột 3 và 4; hàng 2 tô cột 2 đến 5; hàng 3 chỉ tô 3 cột bên trái.","en":"A 3 by 6 grid: row 1 shades cols 3–4; row 2 shades cols 2–5; row 3 shades only the left 3 cols."}}),
        q("sy-axis-tt10", "m3-symmetry", 3,
          {"vi":"Hình tô màu trên lưới có 2 đường đối xứng, một dọc và một ngang. Nếu tô thêm 2 ô ở giữa hàng dưới cùng, ngay dưới phần đã tô, hình mới còn mấy đường đối xứng?","en":"The shaded shape has 2 lines of symmetry, one vertical and one horizontal. If you shade the 2 middle squares of the bottom row, just below the shape, how many lines are left?"},
          {"vi":"Còn 1 đường, là đường dọc","en":"1 line, the vertical one"},
          [{"vi":"Còn 1 đường, là đường ngang","en":"1 line, the horizontal one","loi":{"vi":"Con tưởng tượng gấp hình mới từ trên xuống. Số hàng ở hai nửa có bằng nhau không?","en":"Imagine folding the new shape top to bottom. Do both halves have the same rows?"}},
            {"vi":"Vẫn còn đủ cả 2 đường","en":"Both lines are still there","loi":{"vi":"Hình thay đổi thì phải thử lại từng đường. Con vẽ hình mới ra giấy rồi gấp thử.","en":"When the shape changes, test each line again. Draw the new shape and fold it."}},
            {"vi":"Không còn đường nào","en":"No lines are left","loi":{"vi":"Thêm ô không phải lúc nào cũng làm mất hết đối xứng. Con so bên trái với bên phải xem.","en":"New squares do not always spoil all the symmetry. Compare the left with the right."}}],
          {"vi":"Hai ô mới nằm đều hai bên đường dọc nên gấp dọc vẫn khít. Bên dưới dài thêm một hàng mà bên trên không có, nên gấp ngang không khít nữa.","en":"The new squares sit evenly on both sides of the vertical line, so that fold still matches. The shape is one row longer at the bottom only, so the horizontal fold no longer matches."},
          {"loai":"luoi","dong":["..##..",".####.","..##..","......"],"alt":{"vi":"Lưới 4 hàng, 6 cột. Hàng 1 tô 2 ô giữa, hàng 2 tô 4 ô giữa, hàng 3 tô 2 ô giữa, hàng 4 để trống.","en":"A grid with 4 rows and 6 columns. Row 1 has the 2 middle squares shaded, row 2 the 4 middle squares, row 3 the 2 middle squares; row 4 is empty."}}),
        q("sy-solid-tt9", "m3-symmetry", 0,
          {"vi":"Bạn Sơn ghi nhận xét về khả năng lăn trên mặt bàn phẳng của ba khối hình vào bảng. Bài làm này đúng hay sai ở đâu?","en":"Son wrote notes on how three solids roll on a flat table in the table below. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 2, vì đặt đứng khối trụ trên đáy phẳng thì đứng yên","en":"Wrong in row 2, because a cylinder stands still on its flat base"},
          [{"vi":"Sai dòng 1, vì khối cầu chỉ lăn theo một chiều","en":"Wrong in row 1, because a sphere rolls in only one direction","loi":{"vi":"Cách này nhầm quả bóng với lon sữa; khi đẩy quả bóng trên sàn, nó lăn được về mấy hướng?","en":"This confuses a ball with a can; which directions can a ball roll on a flat floor?"}},
            {"vi":"Sai dòng 3, vì khối lập phương cũng lăn tròn được","en":"Wrong in row 3, because a cube can roll too","loi":{"vi":"Cách này nghĩ mọi khối đều lăn; con thử đặt viên xúc xắc lên bàn xem các mặt của nó cong hay phẳng?","en":"This thinks every solid rolls; are a die’s faces curved or flat?"}},
            {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con tìm ba đồ vật có dạng ba khối này rồi đặt thử lên bàn.","en":"This reads too fast. Find three objects with these shapes and try them on a table."}}],
          {"vi":"Khối trụ có hai đáy là hình tròn phẳng nên khi đặt đứng sẽ đứng vững, chỉ khi đặt nằm ngang theo mặt cong mới lăn được. Dòng 2 sai.","en":"A cylinder has two flat circular bases, so it stands still when upright and only rolls when laid on its curved side."},
          {"loai":"bang","cot":[{"vi":"Khối hình","en":"Solid"},{"vi":"Sơn ghi","en":"Son wrote"}],"hang":[[{"vi":"Khối cầu","en":"Sphere"},{"vi":"Lăn mọi hướng","en":"Rolls any way"}],[{"vi":"Khối trụ","en":"Cylinder"},{"vi":"Đặt đứng cũng lăn","en":"Rolls standing up"}],[{"vi":"Khối lập phương","en":"Cube"},{"vi":"Không lăn được","en":"Does not roll"}]],"alt":{"vi":"Bảng nhận xét của Sơn: Khối cầu Lăn mọi hướng; Khối trụ Đặt đứng cũng lăn; Khối lập phương Không lăn được.","en":"Son’s table: Sphere Rolls any way; Cylinder Rolls standing up; Cube Does not roll."}}),
        q("sy-solid-tt10", "m3-symmetry", 2,
          {"vi":"Bạn có hai khối lập phương bằng gỗ giống hệt nhau. Nếu ghép sát khít một mặt của hai khối đó lại thành một khối liền, hình dạng khối mới đổi thế nào?","en":"You have two identical wooden cubes. If you press one face of each cube flush together into one solid, how does the shape change?"},
          {"vi":"Đổi thành khối hộp chữ nhật có 4 mặt chữ nhật, 2 mặt vuông","en":"Becomes a rectangular prism with 4 rectangles and 2 squares"},
          [{"vi":"Vẫn là một khối lập phương lớn hơn có 6 mặt vuông","en":"Stays a larger cube with 6 square faces","loi":{"vi":"Cách này nghĩ ghép hai khối lập phương ra khối lập phương lớn; chiều dài gấp đôi còn chiều rộng có đổi không?","en":"This thinks two cubes make a bigger cube; length doubles while width stays the same; are all edges equal?"}},
            {"vi":"Đổi thành một khối trụ vì dài hơn lúc đầu","en":"Changes into a cylinder because it is longer now","loi":{"vi":"Cách này nhìn dài ra liền đoán khối trụ; khối trụ có mặt cong, còn khối mới ghép có mặt cong không?","en":"This guesses cylinder just from length; does the joined wooden block have any curved surface?"}},
            {"vi":"Đổi thành khối có tất cả 12 mặt phẳng ở bên ngoài","en":"Changes into a solid with 12 outer flat faces","loi":{"vi":"Cách này cộng thẳng 6 + 6 mặt; hai mặt áp sát vào nhau có còn ở bên ngoài nữa không?","en":"This adds 6 + 6 faces directly; are the two pressed-together faces still on the outside?"}}],
          {"vi":"Ghép hai khối lập phương sát nhau tạo thành khối hộp chữ nhật dài gấp đôi: hai đầu vẫn là 2 mặt vuông, bốn mặt xung quanh dài ra thành 4 mặt hình chữ nhật.","en":"Joining two identical cubes creates a rectangular prism twice as long, with 2 square ends and 4 rectangular sides."}),
        q("as-angle-tt9", "m3-angles-shapes", 2,
          {"vi":"Đồng hồ chỉ 9 giờ như hình. Bạn Linh nói: “Hai kim không tạo thành góc vuông, vì kim ngắn quay sang trái.” Linh nói đúng không?","en":"The clock shows 9 o’clock. Linh says: “The hands do not make a right angle, because the short hand points left.” Is Linh right?"},
          {"vi":"Sai, góc mở sang trái vẫn có thể là góc vuông","en":"Wrong, an angle opening left can still be a right angle"},
          [{"vi":"Sai, vì kim ngắn đang chỉ số 12","en":"Wrong, because the short hand is pointing to 12","loi":{"vi":"Cách này đổi ngược hai kim đồng hồ; kim ngắn chỉ giờ đang chỉ vào số mấy?","en":"This swaps the two hands; which number does the short hour hand point to?"}},
            {"vi":"Đúng, chỉ lúc 3 giờ hai kim mới tạo góc vuông","en":"Right, the hands make a right angle only at 3:00","loi":{"vi":"Cách này nghĩ góc vuông chỉ quay về một phía; con thử áp góc vuông ê ke vào hai kim lúc 9 giờ xem.","en":"This thinks right angles only face one way; try placing a set-square corner on the hands at 9:00."}},
            {"vi":"Đúng, góc vuông phải mở sang bên phải","en":"Right, a right angle must open to the right","loi":{"vi":"Cách này buộc góc vuông chỉ quay một hướng; khi xoay cái ê ke sang trái thì góc vuông của nó có đổi không?","en":"This restricts right angles to one direction; if you turn a set square left, is its corner still square?"}}],
          {"vi":"Đặt ê ke vào tâm đồng hồ lúc 9 giờ sẽ thấy hai kim trùng khít hai cạnh góc vuông của ê ke. Góc vuông không phụ thuộc hướng quay trái hay phải.","en":"Placing a set square at 9:00 matches both hands exactly. A right angle stays square regardless of facing left or right."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"9 giờ sáng","en":"9:00 AM"}}],"alt":{"vi":"Mặt đồng hồ lúc 9 giờ sáng: kim ngắn chỉ số 9, kim dài chỉ số 12.","en":"Clock face at 9:00 AM: hour hand on 9, minute hand on 12."}}),
        q("as-angle-tt10", "m3-angles-shapes", 0,
          {"vi":"Hai chiếc đũa đặt trên bàn tạo thành một góc vuông. Nếu giữ nguyên hướng đặt nhưng thay bằng hai chiếc đũa dài gấp đôi, góc giữa chúng đổi thế nào?","en":"Two chopsticks on a table form a right angle. If they keep the same direction but are replaced with chopsticks twice as long, how does the angle change?"},
          {"vi":"Vẫn là góc vuông như cũ","en":"Still a right angle as before"},
          [{"vi":"Trở thành góc lớn hơn góc vuông","en":"Becomes larger than a right angle","loi":{"vi":"Cách này nghĩ cạnh dài hơn thì góc mở rộng hơn; con thử đặt ê ke vào đỉnh góc xem hai cạnh có còn trùng không.","en":"This thinks longer sides make a wider angle; check with a set square if both sides still match."}},
            {"vi":"Trở thành góc bé hơn góc vuông","en":"Becomes smaller than a right angle","loi":{"vi":"Cách này nghĩ cạnh dài ra làm góc hẹp lại; độ mở ở đỉnh góc có bị bóp lại khi kéo dài cạnh không?","en":"This thinks longer sides narrow the angle; does extending the sides squeeze the opening at the vertex?"}},
            {"vi":"Tăng lên thành hai góc vuông","en":"Increases into two right angles","loi":{"vi":"Cách này nhân đôi góc khi nhân đôi chiều dài đũa; độ lớn góc có phụ thuộc chiều dài hai cạnh không?","en":"This doubles the angle when length doubles; does an angle’s size depend on side length?"}}],
          {"vi":"Độ lớn của một góc chỉ phụ thuộc vào độ mở giữa hai cạnh ở đỉnh, không phụ thuộc cạnh dài hay ngắn, nên vẫn là góc vuông.","en":"An angle’s size depends only on the opening at the vertex, not side length, so it stays a right angle."}),
        q("as-shape-tt9", "m3-angles-shapes", 3,
          {"vi":"Bạn Phúc nhìn hình tô màu trên lưới và nói: “Hình này có 4 góc vuông và 4 cạnh bằng nhau nên là hình vuông.” Con đồng ý với nhận xét nào?","en":"Phuc looks at the shaded shape on the grid and says: “It has 4 right angles and 4 equal sides, so it is a square.” Which comment do you agree with?"},
          {"vi":"Phúc nói đúng và nêu đủ lí do","en":"Phuc is right and gives enough reasons"},
          [{"vi":"Phúc nói thừa, chỉ cần 4 góc vuông là đủ","en":"Phuc says too much, 4 right angles are enough","loi":{"vi":"Trang vở của con cũng có 4 góc vuông. Trang vở có phải hình vuông không?","en":"A page of your notebook has 4 right angles too. Is it a square?"}},
            {"vi":"Phúc nói thừa, chỉ cần 4 cạnh bằng nhau là đủ","en":"Phuc says too much, 4 equal sides are enough","loi":{"vi":"Con ghép 4 que tính bằng nhau rồi đẩy nghiêng khung đi. Các góc còn vuông không?","en":"Make a frame from 4 equal sticks and push it sideways. Are the corners still right angles?"}},
            {"vi":"Phúc nói thiếu, còn phải đếm số ô bên trong","en":"Phuc says too little, you must count the squares inside","loi":{"vi":"Số ô bên trong cho biết hình rộng bao nhiêu. Hai hình khác dạng có thể cùng số ô không?","en":"The squares inside tell you the area. Can two different shapes have the same number?"}}],
          {"vi":"Hình có 4 góc vuông, cạnh nào cũng dài 5 ô, nên là hình vuông. Phải có cả hai điều: thiếu cạnh bằng nhau có thể là hình chữ nhật, thiếu góc vuông thì hình có thể bị nghiêng.","en":"It has 4 right angles and every side is 5 squares long, so it is a square. Both facts are needed: without equal sides it could be a rectangle, and without right angles it could be slanted."},
          {"loai":"luoi","dong":["#####","#####","#####","#####","#####"],"alt":{"vi":"Hình tô kín 5 hàng, mỗi hàng 5 ô.","en":"A fully shaded shape with 5 rows of 5 squares."}}),
        q("as-shape-tt10", "m3-angles-shapes", 1,
          {"vi":"Hình vuông cạnh 4 cm được tô trên lưới ô vuông 1 cm². Nếu tô thêm 1 cột 4 ô sát bên phải, tên gọi của hình mới đổi thế nào?","en":"A 4 cm square is shaded on the 1 cm² grid. If 1 more column of 4 squares is shaded on the right, how does the shape change?"},
          {"vi":"Vẫn có 4 góc vuông nhưng đổi từ hình vuông thành hình chữ nhật","en":"Keeps 4 right angles but changes from square to rectangle"},
          [{"vi":"Vẫn là hình vuông lớn hơn có cạnh 5 cm","en":"Stays a larger square with 5 cm sides","loi":{"vi":"Cách này nghĩ chỉ cần tăng chiều ngang là thành hình vuông mới; chiều dọc lúc này dài mấy ô?","en":"This thinks widening makes a bigger square; how many squares tall is the shape now?"}},
            {"vi":"Tăng lên thành hình có 5 đỉnh và 5 góc vuông","en":"Changes into a shape with 5 vertices and 5 right angles","loi":{"vi":"Cách này cộng thêm 1 đỉnh khi thêm 1 cột; con thử tô thêm cột bên phải rồi đếm số đỉnh của hình mới.","en":"This adds a vertex for the new column; shade the right column and count the new shape’s corners."}},
            {"vi":"Mất đi 2 góc vuông nên không còn là hình tứ giác","en":"Loses 2 right angles and is no longer a quadrilateral","loi":{"vi":"Cách này nghĩ ghép thêm ô làm hỏng góc vuông; hai cạnh gặp nhau ở bốn góc mới có còn vuông không?","en":"This thinks adding squares breaks the corners; are the four outer corners still right angles?"}}],
          {"vi":"Tô thêm 1 cột sát bên phải tạo hình kích thước 5 cm × 4 cm. Hình vẫn có 4 đỉnh và 4 góc vuông, nhưng 4 cạnh không còn bằng nhau nên thành hình chữ nhật.","en":"Shading 1 column on the right creates a 5 cm × 4 cm shape with 4 right angles and unequal sides; a rectangle."},
          {"loai":"luoi","dong":["####.","####.","####.","####."],"alt":{"vi":"Lưới 4 dòng 5 cột: 4 cột bên trái tô kín tạo hình vuông 4 × 4, cột thứ 5 để trống.","en":"A 4 by 5 grid: the left 4 columns form a shaded 4 × 4 square, the 5th column is empty."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3TimLoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);
