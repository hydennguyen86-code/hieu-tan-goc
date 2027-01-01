/* Bộ luyện Toán 6 trong đời thực, phần 1: 22 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan6-ung-dung.test.js.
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
    'truc': function (h) {
      var n = (h.den - h.tu) * h.chia, x0 = 30, u = 340 / n, y = 66, s = ln(14, y, 384, y, INK, 2.5) + poly([[382, y - 7], [382, y + 7], [394, y]], INK), i, big, v;
      for (i = 0; i <= n; i++) {
        big = i % h.chia === 0; s += ln(x0 + i * u, y - (big ? 11 : 6), x0 + i * u, y + (big ? 11 : 6), INK, big ? 3 : 1.5, ' data-tick="' + i + '"');
        if (big) { v = h.tu + i / h.chia; s += tx(x0 + i * u, y + 36, v < 0 ? '−' + (-v) : String(v)); }
      }
      h.diem.forEach(function (d) { s += dot(x0 + d.vach * u, y, 6, RED, ' data-part="point"') + sw(x0 + d.vach * u, y - 20, d.nhan); });
      return [120, s];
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng toán vào việc thật hằng ngày.', en: 'Two questions per skill: using maths in everyday life.' };

  KL.toan6UngDung1Drills = [
    {
      id: "toan6-ud-so-tu-nhien", title: {"vi":"Toán 6 · Số tự nhiên và luỹ thừa trong đời thực","en":"Maths 6 · Whole numbers and powers in real life"}, goal: GOAL,
      levels: [
        lv("m6-st-sets", "Dùng kí hiệu và hai cách viết tập hợp", "Set symbols and two ways to describe a set"),
        lv("m6-st-numbers", "Đọc số La Mã và giá trị các hàng", "Roman numerals and place value"),
        lv("m6-wo-props", "Dùng tính chất phép tính để tính nhanh", "Using properties to calculate quickly"),
        lv("m6-wo-divide", "Hiểu và dùng số dư của phép chia", "Understanding and using remainders"),
        lv("m6-pw-def", "Phân biệt cơ số và số mũ", "Telling the base from the exponent"),
        lv("m6-pw-rules", "Tính với luỹ thừa đúng thứ tự", "Working with powers in the right order"),
        lv("m6-pw-apply", "Dùng luỹ thừa cho số lớn và việc lặp lại", "Powers for large numbers and repeated steps")
      ],
      questions: [
        q("m6-st-sets-tt1", "m6-sets", 1,
          {"vi":"Bảng ghi các món đồ uống trong thực đơn của một quán nước. Gọi D là tập hợp các món nước ép trái cây trong bảng. Cách viết nào đúng?","en":"The table lists drinks on a cafe menu. Let D be the set of fruit juices in the table. Which way of writing D is correct?"},
          {"vi":"D = {Cam; Ổi}","en":"D = {Orange; Guava}"},
          [{"vi":"D = {Cam; Trà đào; Ổi}","en":"D = {Orange; Peach tea; Guava}","loi":{"vi":"Cách viết này đưa cả món thuộc nhóm trà vào tập hợp. Con lọc đúng các món thuộc nhóm nước ép trong bảng.","en":"This includes a tea item in the juice set. Select only items listed under the juice group."}},
            {"vi":"D = {Cam; Ổi; Cam}","en":"D = {Orange; Guava; Orange}","loi":{"vi":"Một phần tử đang bị ghi lặp lại hai lần. Trong một tập hợp, mỗi phần tử chỉ được liệt kê đúng một lần.","en":"One element is listed twice. In a set, each element should appear only once."}},
            {"vi":"D = {Sữa tươi; Ổi}","en":"D = {Fresh milk; Guava}","loi":{"vi":"Tập hợp này chứa món thuộc nhóm sữa chứ không phải nước ép. Con đối chiếu cột nhóm của từng món trong bảng.","en":"This includes a milk item instead of juice. Check the category column for each drink in the table."}}],
          {"vi":"Trong bảng có hai món thuộc nhóm nước ép là Cam và Ổi. Mỗi phần tử viết một lần nên D = {Cam; Ổi}.","en":"The table has two items in the juice group: Orange and Guava. Listing each once gives D = {Orange; Guava}."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Drink"},{"vi":"Nhóm","en":"Group"}],"hang":[[{"vi":"Cam","en":"Orange"},{"vi":"Nước ép","en":"Juice"}],[{"vi":"Trà đào","en":"Peach tea"},{"vi":"Trà","en":"Tea"}],[{"vi":"Ổi","en":"Guava"},{"vi":"Nước ép","en":"Juice"}],[{"vi":"Sữa tươi","en":"Fresh milk"},{"vi":"Sữa","en":"Milk"}]],"alt":{"vi":"Bảng thực đơn: Cam (Nước ép), Trà đào (Trà), Ổi (Nước ép), Sữa tươi (Sữa).","en":"Menu table: Orange (Juice), Peach tea (Tea), Guava (Juice), Fresh milk (Milk)."}}),
        q("m6-st-sets-tt2", "m6-sets", 3,
          {"vi":"An viết tập hợp các chữ cái trong cụm từ “HOA XOAN” là K = {H; O; A; X; O; A; N}. An làm sai ở đâu?","en":"An writes the set of letters in “MANGO JAM” as K = {M; A; N; G; O; J; A; M}. What did An do wrong?"},
          {"vi":"Viết lặp các chữ cái giống nhau nhiều lần trong tập hợp","en":"Listed repeated letters more than once in the set"},
          [{"vi":"Dùng dấu chấm phẩy để ngăn cách các phần tử","en":"Used semicolons to separate the elements","loi":{"vi":"Dấu chấm phẩy trong ngoặc nhọn là đúng quy ước. Con đọc to từng phần tử An đã viết xem có gì lạ.","en":"Semicolons inside curly braces are fine. Read An’s elements aloud one by one. Does anything look odd?"}},
            {"vi":"Đặt tên tập hợp bằng chữ cái in hoa K","en":"Named the set with a capital letter K","loi":{"vi":"Tên tập hợp thường viết bằng chữ in hoa. Con nhớ lại quy tắc liệt kê phần tử của một tập hợp.","en":"Set names are usually capital letters. Recall the rule for listing the elements of a set."}},
            {"vi":"Quên đưa khoảng trắng giữa hai tiếng vào tập hợp","en":"Forgot to put a space character inside the set","loi":{"vi":"Đề chỉ hỏi các chữ cái nên không tính khoảng trắng. Con nhớ lại quy tắc liệt kê phần tử của một tập hợp.","en":"The question asks for letters only, so spaces do not count. Recall the rule for listing elements."}}],
          {"vi":"Trong một tập hợp, mỗi phần tử chỉ viết một lần. An viết lặp chữ O và chữ A; viết đúng là K = {H; O; A; X; N}.","en":"In a set, each element is written once. An repeated A and M; the correct set is K = {M; A; N; G; O; J}."}),
        q("m6-st-numbers-tt1", "m6-sets", 0,
          {"vi":"Bảng ghi số chương bằng chữ số La Mã mà bốn bạn đang đọc trong cuốn truyện. Bạn nào đang đọc ở chương cao nhất?","en":"The table shows the Roman numeral chapters four students are reading. Who is on the highest chapter?"},
          {"vi":"Minh","en":"Minh"},
          [{"vi":"Hà","en":"Ha","loi":{"vi":"Chữ số I đứng trước X cho giá trị nhỏ hơn 10, không phải lớn hơn 10. Con đọc lại giá trị của IX nhé.","en":"I before X gives a value less than 10, not more than 10. Recheck the value of IX."}},
            {"vi":"Lan","en":"Lan","loi":{"vi":"Số này viết dài nhiều kí tự nhưng vẫn chưa phải số lớn nhất trong bảng. Con đổi từng số La Mã sang số tự nhiên rồi so.","en":"This numeral has many letters, yet it is not the largest. Convert each Roman numeral to a standard number."}},
            {"vi":"Tuấn","en":"Tuan","loi":{"vi":"Chữ số IV là 4 chứ không phải 6. Con kiểm tra giá trị của từng số La Mã trong bảng trước khi chọn.","en":"IV stands for 4, not 6. Check the value of each Roman numeral in the table first."}}],
          {"vi":"Đổi ra số tự nhiên: Hà đọc XIX = 19, Lan đọc XVIII = 18, Minh đọc XXVI = 26, Tuấn đọc XXIV = 24. Cao nhất là Minh (chương 26).","en":"In standard numbers: Ha 19, Lan 18, Minh 26, Tuan 24. Minh is on the highest chapter (26)."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Chương","en":"Chapter"}],"hang":[["Hà","XIX"],["Lan","XVIII"],["Minh","XXVI"],["Tuấn","XXIV"]],"alt":{"vi":"Bảng số chương: Hà XIX, Lan XVIII, Minh XXVI, Tuấn XXIV.","en":"Table of chapters: Ha XIX, Lan XVIII, Minh XXVI, Tuan XXIV."}}),
        q("m6-st-numbers-tt2", "m6-sets", 2,
          {"vi":"Một cuốn truyện ghi số chương bằng số La Mã. Tối qua Vy đọc tới chương IX, tối nay đọc tới chương XIV. Số chương đã tăng thêm mấy đơn vị?","en":"A storybook numbers its chapters in Roman numerals. Last night Vy reached chapter IX, tonight chapter XIV. By how much did the chapter number go up?"},
          {"vi":"5 đơn vị","en":"5 chapters"},
          [{"vi":"3 đơn vị","en":"3 chapters","loi":{"vi":"Cách này đọc nhầm IX thành 11. Con nhớ chữ I đứng trước X nghĩa là bớt 1 từ 10.","en":"This misreads IX as 11. Remember that I before X means 1 less than 10."}},
            {"vi":"7 đơn vị","en":"7 chapters","loi":{"vi":"Cách này đọc nhầm XIV thành 16. Con xem lại giá trị của cụm IV ở cuối số XIV nhé.","en":"This misreads XIV as 16. Recheck the value of IV at the end of XIV."}},
            {"vi":"6 đơn vị","en":"6 chapters","loi":{"vi":"Cách này đọc nhầm một trong hai số La Mã sang 15 hoặc 8. Con đổi cả IX và XIV sang số tự nhiên rồi kiểm tra lại.","en":"This misreads one of the numerals. Convert both IX and XIV carefully into whole numbers."}}],
          {"vi":"Ta có IX = 9 và XIV = 14. Số đã tăng thêm 14 − 9 = 5 đơn vị.","en":"IX = 9 and XIV = 14. The increase is 14 − 9 = 5 chapters."}),
        q("m6-wo-props-tt1", "m6-whole-ops", 2,
          {"vi":"Mua 45 quyển vở giá 9 nghìn đồng và 45 quyển giá 11 nghìn đồng (giả sử). Quang tính tổng tiền (nghìn đồng) như hình. Quang sai ở đâu?","en":"Buying 45 notebooks at 9 thousand VND and 45 at 11 thousand VND (assumed), Quang found the total (thousand VND) as shown. Where did Quang go wrong?"},
          {"vi":"Gộp 45 thành 90 thay vì giữ nguyên thừa số chung 45","en":"Combined 45 into 90 instead of keeping common factor 45"},
          [{"vi":"Cộng 9 và 11 thành 20 là chưa đúng","en":"Adding 9 and 11 to get 20 is wrong","loi":{"vi":"9 + 11 đúng bằng 20. Con tính riêng từng loại vở rồi so với 1 800 nghìn đồng nhé.","en":"9 + 11 is 20. Work out each kind of notebook separately and compare with 1 800 thousand."}},
            {"vi":"Không được dùng tính chất phân phối với đơn vị nghìn đồng","en":"Cannot use the distributive property with thousand VND","loi":{"vi":"Tính chất phân phối đúng với mọi số tự nhiên. Con tính riêng tiền từng loại vở để thử lại kết quả.","en":"The distributive property works for all whole numbers. Find the cost of each kind separately to check."}},
            {"vi":"Phải nhân riêng hai tích rồi trừ nhau thay vì cộng","en":"Must subtract the two products instead of adding","loi":{"vi":"Mua cả hai loại thì cộng tiền lại là hợp lí. Con thử tính tiền từng loại vở rồi cộng xem được bao nhiêu.","en":"Buying both kinds means adding. Work out each cost, add them and see what you get."}}],
          {"vi":"Theo tính chất phân phối, 45 · 9 + 45 · 11 = 45 · (9 + 11) = 45 · 20 = 900 nghìn đồng, không gộp hai thừa số 45 thành 90.","en":"By the distributive property, 45 · 9 + 45 · 11 = 45 · (9 + 11) = 900 thousand VND, keeping 45 rather than 90."},
          {"loai":"day","o":[{"vi":"45 · 9 + 45 · 11","en":"45 · 9 + 45 · 11"},{"vi":"Đổi thành 90 · 20","en":"Rewrite as 90 · 20"},{"vi":"Kết quả: 1 800 nghìn","en":"Result: 1 800 thousand"}],"alt":{"vi":"Ba bước làm của Quang: 45 · 9 + 45 · 11 → Đổi thành 90 · 20 → Kết quả: 1 800 nghìn.","en":"Quang's three steps: 45 · 9 + 45 · 11 → Rewrite as 90 · 20 → Result: 1 800 thousand."}}),
        q("m6-wo-props-tt2", "m6-whole-ops", 0,
          {"vi":"Một kho có 8 dãy kệ, mỗi dãy xếp 23 thùng, mỗi thùng đựng 125 gói bánh (giả sử). Kho có tất cả bao nhiêu gói bánh?","en":"A warehouse has 8 aisles, each with 23 boxes of 125 biscuit packs (assumed). How many biscuit packs are there in total?"},
          {"vi":"23 000 gói","en":"23 000 packs"},
          [{"vi":"2 300 gói","en":"2 300 packs","loi":{"vi":"Số này nhỏ hơn 10 lần vì nhẩm nhầm tích của cặp số tròn nghìn. Con kiểm tra lại 8 · 125 bằng bao nhiêu nhé.","en":"This is 10 times too small from miscalculating the round-thousand pair. Recheck the product of 8 and 125."}},
            {"vi":"230 000 gói","en":"230 000 packs","loi":{"vi":"Số này thừa một chữ số 0 khi nhân với 23. Con kiểm tra lại tích của 8 và 125 có mấy chữ số 0.","en":"This has an extra zero. Check how many zeros appear in the product of 8 and 125."}},
            {"vi":"2 875 gói","en":"2 875 packs","loi":{"vi":"Số này mới tính cho 1 dãy kệ gồm 23 thùng. Kho có tới 8 dãy kệ nên con cần nhân đủ cả ba thừa số.","en":"This only counts 1 aisle of 23 boxes. The warehouse has 8 aisles, so include all three factors."}}],
          {"vi":"Dùng tính chất giao hoán và kết hợp: 8 · 23 · 125 = (8 · 125) · 23 = 1 000 · 23 = 23 000 gói.","en":"Using commutative and associative properties: 8 · 23 · 125 = (8 · 125) · 23 = 1 000 · 23 = 23 000 packs."}),
        q("m6-wo-divide-tt1", "m6-whole-ops", 3,
          {"vi":"Bảng ghi số học sinh bốn khối đi tham quan bằng xe 29 chỗ (giả sử). Khối nào cần thuê ít nhất 4 xe để đủ chỗ cho tất cả học sinh?","en":"The table shows student counts for four grades taking 29-seat buses (assumed). Which grade needs at least 4 buses?"},
          {"vi":"Khối 7","en":"Grade 7"},
          [{"vi":"Khối 6","en":"Grade 6","loi":{"vi":"Số học sinh khối này vẫn vừa đủ xếp vào 3 xe 29 chỗ. Con xem 3 xe chở tối đa được bao nhiêu bạn.","en":"This grade still fits inside 3 buses of 29 seats. Check the maximum number of students 3 buses can hold."}},
            {"vi":"Khối 8","en":"Grade 8","loi":{"vi":"87 bạn chia vừa khít 3 xe, không còn dư bạn nào. Con tìm khối có số dư sau khi xếp đầy 3 xe.","en":"87 students fill 3 buses evenly with nobody left over. Look for a grade that still has students left after 3 buses."}},
            {"vi":"Khối 9","en":"Grade 9","loi":{"vi":"Khối này ít hơn 3 xe chở tối đa nên chưa cần tới 4 xe. Con so số học sinh từng khối với sức chứa của 3 xe.","en":"This grade has fewer students than 3 full buses hold. Compare each grade with the capacity of 3 buses."}}],
          {"vi":"3 xe chở tối đa 29 · 3 = 87 bạn. Khối 7 có 92 bạn (92 = 29 · 3 + 5), còn lẻ 5 bạn nên phải thuê ít nhất 4 xe.","en":"3 buses hold at most 29 · 3 = 87 students. Grade 7 has 92 (92 = 29 · 3 + 5), needing at least 4 buses."},
          {"loai":"bang","cot":[{"vi":"Khối","en":"Grade"},{"vi":"Số bạn","en":"Students"}],"hang":[[{"vi":"Khối 6","en":"Grade 6"},"84"],[{"vi":"Khối 7","en":"Grade 7"},"92"],[{"vi":"Khối 8","en":"Grade 8"},"87"],[{"vi":"Khối 9","en":"Grade 9"},"78"]],"alt":{"vi":"Bảng số học sinh: Khối 6 có 84, Khối 7 có 92, Khối 8 có 87, Khối 9 có 78.","en":"Table of students: Grade 6 has 84, Grade 7 has 92, Grade 8 has 87, Grade 9 has 78."}}),
        q("m6-wo-divide-tt2", "m6-whole-ops", 1,
          {"vi":"Một tiệm bánh có 115 cái bánh quy, xếp vào các hộp giấy màu đỏ, mỗi hộp 8 cái, giá mỗi hộp 35 000 đồng (giả sử). Xếp được nhiều nhất mấy hộp đầy?","en":"A bakery packs 115 biscuits into red boxes of 8, priced at 35 000 VND each (assumed). How many full boxes can be packed at most?"},
          {"vi":"14 hộp","en":"14 boxes"},
          [{"vi":"15 hộp","en":"15 boxes","loi":{"vi":"Phần bánh lẻ không đủ xếp thêm một hộp đầy 8 cái. Con phân biệt giữa hỏi nhiều nhất mấy hộp đầy và cần ít nhất mấy hộp.","en":"Leftover biscuits cannot fill another box of 8. Notice the difference between full boxes and total boxes needed."}},
            {"vi":"13 hộp","en":"13 boxes","loi":{"vi":"13 hộp mới dùng 104 cái bánh, phần còn lại vẫn lớn hơn 8 cái nên xếp thêm được hộp đầy nữa.","en":"13 boxes only use 104 biscuits, leaving more than 8 biscuits so another full box can still be packed."}},
            {"vi":"3 hộp","en":"3 boxes","loi":{"vi":"Số 3 là số cái bánh còn lẻ sau khi xếp, không phải số hộp đầy. Con kiểm tra lại thương của phép chia.","en":"3 is the number of leftover biscuits, not the number of full boxes. Check the quotient of the division."}}],
          {"vi":"Giá 35 000 đồng là dữ kiện thừa. Ta có 115 = 8 · 14 + 3, nên xếp được nhiều nhất 14 hộp đầy và còn lẻ 3 cái bánh.","en":"The 35 000 VND price is extra. Since 115 = 8 · 14 + 3, at most 14 full boxes can be packed with 3 biscuits left."}),
        q("m6-pw-def-tt1", "m6-powers", 1,
          {"vi":"Biểu đồ ghi số vi khuẩn trong ống nghiệm sau mỗi giờ nhân đôi (giả sử). Số vi khuẩn ở giờ thứ 5 viết dưới dạng luỹ thừa của 2 là gì?","en":"The chart shows bacteria doubling each hour in a tube (assumed). How is the count at hour 5 written as a power of 2?"},
          {"vi":"2⁵","en":"2⁵"},
          [{"vi":"5²","en":"5²","loi":{"vi":"Cách viết này đảo nhầm cơ số và số mũ. Mỗi giờ số lượng nhân đôi, nên số nào mới là cơ số lặp lại?","en":"This swaps the base and exponent. Since the count doubles each hour, which number is the repeated factor?"}},
            {"vi":"2⁴","en":"2⁴","loi":{"vi":"Luỹ thừa này mới là số vi khuẩn ở giờ thứ 4 trong biểu đồ. Con xem giờ thứ 5 tăng gấp đôi thêm một lần nữa.","en":"This power matches hour 4 in the chart. Hour 5 doubles once more beyond hour 4."}},
            {"vi":"2 · 5","en":"2 · 5","loi":{"vi":"Cách này nhân cơ số với số mũ thay vì nhân lặp lại thừa số 2. Con xem số lượng tăng gấp đôi mỗi giờ ra sao.","en":"This multiplies base by exponent instead of repeated multiplication. Notice how the count doubles each hour."}}],
          {"vi":"Giờ 1 có 2¹, giờ 2 có 2², giờ 3 có 2³, giờ 4 có 16 = 2⁴. Nhân đôi thêm một lần ở giờ 5 được 32 = 2⁵.","en":"Hour 4 has 16 = 2⁴ bacteria. Doubling once more at hour 5 gives 32 = 2⁵."},
          {"loai":"cot","donVi":{"vi":"con","en":"cells"},"vach":2,"cot":[{"so":2,"nhan":{"vi":"Giờ 1","en":"Hour 1"}},{"so":4,"nhan":{"vi":"Giờ 2","en":"Hour 2"}},{"so":8,"nhan":{"vi":"Giờ 3","en":"Hour 3"}},{"so":16,"nhan":{"vi":"Giờ 4","en":"Hour 4"}}],"alt":{"vi":"Biểu đồ cột số vi khuẩn, mỗi vạch 2 con: Giờ 1 là 2, Giờ 2 là 4, Giờ 3 là 8, Giờ 4 là 16.","en":"Bar chart of bacteria, 2 per tick: Hour 1 is 2, Hour 2 is 4, Hour 3 is 8, Hour 4 is 16."}}),
        q("m6-pw-def-tt2", "m6-powers", 3,
          {"vi":"Một sân gạch hình vuông lát kín bởi các viên gạch vuông nhỏ cạnh 1 m, mỗi cạnh sân xếp đúng 9 viên (giả sử). Tổng số viên gạch là bao nhiêu?","en":"A square courtyard is tiled with 1 m square tiles, with 9 tiles along each side (assumed). How many tiles cover the courtyard?"},
          {"vi":"81 viên","en":"81 tiles"},
          [{"vi":"18 viên","en":"18 tiles","loi":{"vi":"Cách này tính nhầm 9² bằng 9 · 2. Con nhớ lại bình phương của một số là tích của hai thừa số bằng nhau.","en":"This miscalculates 9² as 9 · 2. Remember that squaring a number means multiplying it by itself."}},
            {"vi":"36 viên","en":"36 tiles","loi":{"vi":"Số này là chu vi theo số viên gạch quanh bốn cạnh sân, không phải số viên phủ kín mặt sân hình vuông.","en":"This counts the perimeter along the four sides, not the tiles covering the whole square area."}},
            {"vi":"729 viên","en":"729 tiles","loi":{"vi":"Số này là 9 lập phương (dùng cho khối lập phương 3 chiều), còn sân gạch phẳng là hình vuông 2 chiều.","en":"This is 9 cubed (for a 3D cube), while a flat square courtyard uses 9 squared."}}],
          {"vi":"Sân hình vuông cạnh 9 viên gạch có diện tích bằng 9² = 9 · 9 = 81 viên gạch.","en":"A square courtyard with 9 tiles per side uses 9² = 9 · 9 = 81 tiles."}),
        q("m6-pw-rules-tt1", "m6-powers", 0,
          {"vi":"Để rút gọn tích 4³ · 4² trong bài đo diện tích ô vuông, Nam làm theo các bước trong hình. Nam sai ở đâu?","en":"To simplify 4³ · 4², Nam followed the steps shown. Where did Nam go wrong?"},
          {"vi":"Nhân hai số mũ thay vì cộng hai số mũ","en":"Multiplied the exponents instead of adding them"},
          [{"vi":"Giữ nguyên cơ số 4 thay vì nhân hai cơ số thành 16","en":"Kept base 4 instead of multiplying bases to get 16","loi":{"vi":"Hai luỹ thừa có cùng cơ số 4 nên giữ cơ số 4 là hợp lí. Con viết 4³ · 4² thành tích các số 4 rồi đếm.","en":"Both powers have base 4, so keeping 4 makes sense. Write 4³ · 4² as a product of 4s and count."}},
            {"vi":"Không trừ hai số mũ để được số mũ bằng 1","en":"Did not subtract the exponents to get exponent 1","loi":{"vi":"4¹ chỉ bằng 4, còn nhỏ hơn cả 4³. Con viết 4³ · 4² thành tích các số 4 rồi đếm.","en":"4¹ is only 4, smaller than 4³ itself. Write 4³ · 4² as a product of 4s and count."}},
            {"vi":"Tính sai tích 3 · 2 bằng 6 ở phần số mũ","en":"Miscalculated 3 · 2 as 6 in the exponent","loi":{"vi":"3 · 2 đúng bằng 6. Con thử tính 4³ · 4² = 64 · 16 rồi so với 4⁶ xem có bằng nhau không.","en":"3 · 2 is 6. Work out 4³ · 4² = 64 · 16 and compare it with 4⁶."}}],
          {"vi":"4³ · 4² có 3 + 2 = 5 thừa số 4, nên bằng 4⁵ chứ không nhân hai số mũ thành 4⁶.","en":"4³ · 4² has 3 + 2 = 5 factors of 4, so it equals 4⁵ rather than 4⁶."},
          {"loai":"day","o":[{"vi":"Giữ nguyên cơ số 4","en":"Keep base 4"},{"vi":"Nhân mũ: 3 · 2 = 6","en":"Multiply exponents: 3 · 2"},{"vi":"Viết kết quả 4⁶","en":"Write result 4⁶"}],"alt":{"vi":"Ba bước làm của Nam: Giữ nguyên cơ số 4 → Nhân mũ: 3 · 2 = 6 → Viết kết quả 4⁶.","en":"Nam's three steps: Keep base 4 → Multiply exponents: 3 · 2 → Write result 4⁶."}}),
        q("m6-pw-rules-tt2", "m6-powers", 2,
          {"vi":"Chi có 50 nghìn đồng, mua 3 quyển sổ tay, mỗi quyển giá 2³ nghìn đồng (giả sử). Chi còn lại bao nhiêu nghìn đồng?","en":"Chi has 50 thousand VND and buys 3 notebooks costing 2³ thousand VND each (assumed). How many thousand VND are left?"},
          {"vi":"26 nghìn đồng","en":"26 thousand VND"},
          [{"vi":"32 nghìn đồng","en":"32 thousand VND","loi":{"vi":"Cách này tính nhầm 2³ bằng 6 rồi mới nhân 3. Con viết 2³ thành tích ba thừa số 2 trước khi tính tiền sổ nhé.","en":"This miscalculated 2³ as 6 before multiplying by 3. Expand 2³ as three factors of 2 first."}},
            {"vi":"42 nghìn đồng","en":"42 thousand VND","loi":{"vi":"Số này mới trừ tiền của 1 quyển sổ tay. Chi mua 3 quyển nên con cần tính đủ tiền cả 3 quyển trước khi trừ.","en":"This only subtracts the price of 1 notebook. Chi bought 3 notebooks, so find the total cost first."}},
            {"vi":"44 nghìn đồng","en":"44 thousand VND","loi":{"vi":"Cách này vừa nhầm 2³ thành 6 vừa chỉ trừ 1 quyển. Con thực hiện đúng thứ tự: luỹ thừa trước, nhân rồi mới trừ.","en":"This both miscalculated 2³ and counted only 1 notebook. Follow order of operations: power, multiply, then subtract."}}],
          {"vi":"Tính theo thứ tự: 2³ = 8 nghìn đồng/quyển. Tiền 3 quyển là 3 · 8 = 24 nghìn đồng. Còn lại 50 − 24 = 26 nghìn đồng.","en":"2³ = 8 thousand VND per notebook. Three notebooks cost 3 · 8 = 24 thousand VND, leaving 50 − 24 = 26 thousand VND."}),
        q("m6-pw-apply-tt1", "m6-powers", 2,
          {"vi":"Bảng ghi dân số ước tính của bốn tỉnh (giả sử) viết gọn bằng luỹ thừa của 10. Tỉnh nào có dân số lớn nhất?","en":"The table lists estimated populations of four provinces (assumed) using powers of 10. Which province has the largest population?"},
          {"vi":"Tỉnh C","en":"Province C"},
          [{"vi":"Tỉnh A","en":"Province A","loi":{"vi":"Chữ số 8 đứng trước lớn hơn 2, nhưng số mũ của 10 nhỏ hơn. Con đổi mỗi số ra đủ chữ số 0 rồi so sánh.","en":"The leading 8 is bigger than 2, yet the power of 10 is smaller. Check the number of zeros for each value."}},
            {"vi":"Tỉnh B","en":"Province B","loi":{"vi":"Số 9 · 10⁵ mới là 900 000, vẫn dưới 1 triệu. Con so sánh bậc luỹ thừa của 10 giữa các tỉnh trong bảng.","en":"9 · 10⁵ is 900 000, still under 1 million. Compare the exponents of 10 across the provinces."}},
            {"vi":"Tỉnh D","en":"Province D","loi":{"vi":"Hai tỉnh cùng có 10⁶ thì so tiếp số đứng trước 10⁶. Con đối chiếu 1 · 10⁶ với số còn lại cùng bậc.","en":"When two entries share 10⁶, compare the number in front of 10⁶. Compare 1 · 10⁶ with the other 10⁶ entry."}}],
          {"vi":"Đổi ra số: Tỉnh A 800 000, Tỉnh B 900 000, Tỉnh C 2 000 000, Tỉnh D 1 000 000. Lớn nhất là Tỉnh C.","en":"Expanding: A is 800 000, B is 900 000, C is 2 000 000, D is 1 000 000. Province C is largest."},
          {"loai":"bang","cot":[{"vi":"Tỉnh","en":"Province"},{"vi":"Dân số","en":"Population"}],"hang":[[{"vi":"Tỉnh A","en":"Province A"},"8 · 10⁵"],[{"vi":"Tỉnh B","en":"Province B"},"9 · 10⁵"],[{"vi":"Tỉnh C","en":"Province C"},"2 · 10⁶"],[{"vi":"Tỉnh D","en":"Province D"},"1 · 10⁶"]],"alt":{"vi":"Bảng dân số: Tỉnh A 8 · 10⁵, Tỉnh B 9 · 10⁵, Tỉnh C 2 · 10⁶, Tỉnh D 1 · 10⁶.","en":"Population table: Province A 8 · 10⁵, Province B 9 · 10⁵, Province C 2 · 10⁶, Province D 1 · 10⁶."}}),
        q("m6-pw-apply-tt2", "m6-powers", 0,
          {"vi":"Nhà máy làm 10⁶ viên kẹo, đóng vào các túi, mỗi túi 10² viên và nặng 500 g (giả sử). Đóng được bao nhiêu túi kẹo?","en":"A factory makes 10⁶ candies and packs them in bags of 10², each bag weighing 500 g (assumed). How many bags are filled?"},
          {"vi":"10⁴ túi","en":"10⁴ bags"},
          [{"vi":"10³ túi","en":"10³ bags","loi":{"vi":"Số này lấy 6 : 2 ở số mũ. Con viết 1 000 000 và 100 ra rồi chia thử nhé.","en":"This divides the exponents, 6 : 2. Write out 1 000 000 and 100, then divide."}},
            {"vi":"10⁸ túi","en":"10⁸ bags","loi":{"vi":"Số túi này còn lớn hơn cả số viên kẹo. Con nghĩ xem đóng kẹo vào túi thì số túi nhiều hơn hay ít hơn số viên.","en":"This is more bags than candies. Should there be more bags or fewer bags than candies?"}},
            {"vi":"10² túi","en":"10² bags","loi":{"vi":"Số 10² là số viên trong một túi. Con thử lại: từng ấy túi thì đựng được bao nhiêu viên?","en":"10² is the number of candies in one bag. Check: how many candies would that many bags hold?"}}],
          {"vi":"10⁶ : 10² = 10⁶⁻² = 10⁴ túi, tức 10 000 túi. Thử lại: 10⁴ · 10² = 10⁶ viên. Số 500 g là dữ kiện thừa.","en":"10⁶ : 10² = 10⁶⁻² = 10⁴ bags, or 10 000 bags. Check: 10⁴ · 10² = 10⁶ candies. The 500 g is an extra fact."})
      ]
    },
    {
      id: "toan6-ud-chia-het", title: {"vi":"Toán 6 · Chia hết, ước và bội trong đời thực","en":"Maths 6 · Divisors and multiples in real life"}, goal: GOAL,
      levels: [
        lv("m6-dv-rules", "Dùng dấu hiệu chia hết cho 2, 3, 5, 9", "Divisibility tests for 2, 3, 5 and 9"),
        lv("m6-dv-prop", "Xét tính chia hết của một tổng, một tích", "Divisibility of sums and products"),
        lv("m6-dv-apply", "Dùng chia hết để xếp hàng, đóng gói", "Divisibility in rows and packing"),
        lv("m6-pr-def", "Nhận ra số nguyên tố và hợp số", "Recognising prime and composite numbers"),
        lv("m6-pr-factor", "Phân tích ra thừa số nguyên tố", "Prime factorisation"),
        lv("m6-pr-apply", "Dùng số nguyên tố vào xếp hình, mật mã", "Primes in rectangles and codes"),
        lv("m6-gl-gcd", "Tìm ước chung và ƯCLN", "Common divisors and the GCD"),
        lv("m6-gl-lcm", "Tìm bội chung và BCNN", "Common multiples and the LCM"),
        lv("m6-gl-apply", "Chọn ƯCLN hay BCNN cho bài toán thật", "Choosing the GCD or the LCM")
      ],
      questions: [
        q("m6-dv-rules-tt1", "m6-divisibility", 3,
          {"vi":"Kiểm tra xem 459 quyển sách có chia đều vào 9 thùng không, Huy làm theo các bước trong hình. Huy sai ở đâu?","en":"Checking if 459 books split evenly into 9 boxes, Huy followed the steps shown. Where did Huy go wrong?"},
          {"vi":"Xem chữ số tận cùng thay vì tổng các chữ số","en":"Checked the last digit instead of the digit sum"},
          [{"vi":"459 không chia hết cho 9 vì chữ số đầu là 4","en":"459 is not divisible by 9 because it starts with 4","loi":{"vi":"Chữ số đầu không quyết định tính chia hết cho 9. Con thử cộng tất cả các chữ số của 459 để kiểm tra lại.","en":"The first digit does not decide divisibility by 9. Add all digits of 459 to check properly."}},
            {"vi":"Muốn xét chia hết cho 9 phải xem số đó có chẵn không","en":"Divisibility by 9 requires checking if the number is even","loi":{"vi":"Số chẵn là dấu hiệu chia hết cho 2, không phải cho 9. Con nhớ lại dấu hiệu chia hết cho 3 và cho 9.","en":"Being even tests divisibility by 2, not 9. Recall the divisibility test for 3 and 9."}},
            {"vi":"Huy đúng vì số tận cùng là 9 đều chia hết cho 9","en":"Huy is right because every number ending in 9 divides by 9","loi":{"vi":"Thử ngay với số 19 hay 29 sẽ thấy tận cùng là 9 vẫn không chia hết cho 9. Chữ số tận cùng chỉ dùng cho 2 và 5.","en":"Try 19 or 29: ending in 9 does not guarantee divisibility by 9. The last-digit rule only works for 2 and 5."}}],
          {"vi":"459 chia hết cho 9 là vì tổng các chữ số 4 + 5 + 9 = 18 chia hết cho 9, chứ không phải vì tận cùng là 9.","en":"459 is divisible by 9 because its digit sum 4 + 5 + 9 = 18 is divisible by 9, not because it ends in 9."},
          {"loai":"day","o":[{"vi":"Nhìn số 459","en":"Look at 459"},{"vi":"Thấy tận cùng là 9","en":"Ends in digit 9"},{"vi":"Kết luận 459 ⋮ 9","en":"Conclude 459 ⋮ 9"}],"alt":{"vi":"Ba bước làm của Huy: Nhìn số 459 → Thấy tận cùng là 9 → Kết luận 459 chia hết cho 9.","en":"Huy's three steps: Look at 459 → Ends in digit 9 → Conclude 459 is divisible by 9."}}),
        q("m6-dv-rules-tt2", "m6-divisibility", 1,
          {"vi":"Trên hoá đơn ghi số tiền mua đồng phục là 76* nghìn đồng, bị nhoè chữ số cuối (giả sử). Biết số tiền đó chia hết cho cả 5 và 9. Chữ số bị nhoè là mấy?","en":"A uniform receipt reads 76* thousand VND with the last digit smudged (assumed). It is divisible by both 5 and 9. What is the missing digit?"},
          {"vi":"Chữ số 5","en":"Digit 5"},
          [{"vi":"Chữ số 0","en":"Digit 0","loi":{"vi":"Tận cùng là 0 giúp chia hết cho 5, nhưng tổng các chữ số chưa chia hết cho 9. Con thử kiểm tra lại cả hai điều kiện.","en":"Ending in 0 works for 5, yet the digit sum is not divisible by 9. Check both rules again."}},
            {"vi":"Chữ số 9","en":"Digit 9","loi":{"vi":"Chữ số 9 ở cuối không giúp số đó chia hết cho 5. Con xét dấu hiệu chia hết cho 5 trước nhé.","en":"Ending in 9 does not make the number divisible by 5. Check the rule for 5 first."}},
            {"vi":"Chữ số 2","en":"Digit 2","loi":{"vi":"Chữ số 2 ở cuối không thoả mãn dấu hiệu chia hết cho 5 lẫn cho 9. Con thử hai chữ số tận cùng của bội 5.","en":"Ending in 2 fails both divisibility tests. Try the two possible last digits for multiples of 5."}}],
          {"vi":"Chia hết cho 5 nên chữ số cuối là 0 hoặc 5. Thử 0 có tổng 13 không chia hết cho 9; thử 5 có 7 + 6 + 5 = 18 chia hết cho 9. Vậy là 5.","en":"Divisible by 5 means ending in 0 or 5. With 0, sum 13 fails 9; with 5, 7 + 6 + 5 = 18 divides by 9. So it is 5."}),
        q("m6-dv-prop-tt1", "m6-divisibility", 1,
          {"vi":"Bảng ghi số ghế đặt ở hai hội trường A và B của bốn trường (giả sử). Không cần cộng tổng, trường nào chắc chắn xếp đều toàn bộ ghế thành các dãy 6 ghế?","en":"The table lists chairs in halls A and B of four schools (assumed). Without adding first, which school can surely arrange all chairs in rows of 6?"},
          {"vi":"Trường 3","en":"School 3"},
          [{"vi":"Trường 1","en":"School 1","loi":{"vi":"Hội trường A chia hết cho 6 nhưng hội trường B thì không. Khi chỉ một số hạng không chia hết thì tổng thế nào?","en":"Hall A is divisible by 6 while Hall B is not. What happens to a sum when only one term is not divisible?"}},
            {"vi":"Trường 2","en":"School 2","loi":{"vi":"Hội trường B chia hết cho 6 nhưng hội trường A thì không chia hết. Con tìm trường mà cả hai hội trường đều chia hết cho 6.","en":"Hall B divides by 6 but Hall A does not. Find the school where both halls are divisible by 6."}},
            {"vi":"Trường 4","en":"School 4","loi":{"vi":"Một hội trường chia hết cho 6 còn hội trường kia dư 2 ghế nên tổng không chia hết. Con kiểm tra từng hàng trong bảng.","en":"One hall divides by 6 while the other leaves 2 chairs, so the sum fails. Check each row in the table."}}],
          {"vi":"Trường 3 có 42 ⋮ 6 và 54 ⋮ 6 nên tổng 42 + 54 chắc chắn chia hết cho 6 theo tính chất chia hết của một tổng.","en":"School 3 has 42 ⋮ 6 and 54 ⋮ 6, so the sum 42 + 54 is guaranteed to be divisible by 6."},
          {"loai":"bang","cot":[{"vi":"Trường","en":"School"},{"vi":"Khu A","en":"Hall A"},{"vi":"Khu B","en":"Hall B"}],"hang":[[{"vi":"Trường 1","en":"School 1"},"36","25"],[{"vi":"Trường 2","en":"School 2"},"19","48"],[{"vi":"Trường 3","en":"School 3"},"42","54"],[{"vi":"Trường 4","en":"School 4"},"60","32"]],"alt":{"vi":"Bảng số ghế hai hội trường: Trường 1 (36 và 25), Trường 2 (19 và 48), Trường 3 (42 và 54), Trường 4 (60 và 32).","en":"Table of chairs: School 1 (36 and 25), School 2 (19 and 48), School 3 (42 and 54), School 4 (60 and 32)."}}),
        q("m6-dv-prop-tt2", "m6-divisibility", 3,
          {"vi":"Hai thùng táo đều không chia hết cho 4 khi chia riêng lẻ. Gộp chung hai thùng để chia đều cho 4 tổ, muốn biết có chia hết không thì còn thiếu điều gì?","en":"Two apple crates each fail to divide evenly by 4 on their own. When combined for 4 groups, what else is needed to know if the total divides evenly?"},
          {"vi":"Số táo dư của mỗi thùng khi chia cho 4","en":"The remainder of each crate when divided by 4"},
          [{"vi":"Không thiếu gì vì tổng chắc chắn không chia hết cho 4","en":"Nothing is missing; the sum surely cannot divide by 4","loi":{"vi":"Hai số hạng đều không chia hết cho 4 nhưng tổng vẫn có thể chia hết nếu hai phần dư ghép lại thành 4.","en":"Two terms not divisible by 4 can still have a divisible sum if their remainders add up to 4."}},
            {"vi":"Khối lượng trung bình của mỗi quả táo trong hai thùng","en":"The average weight of each apple in the crates","loi":{"vi":"Cân nặng không cho biết số quả có chia hết cho 4 không. Con thử với 5 và 7 quả, rồi 5 và 6 quả xem khác nhau ở đâu.","en":"Weight does not tell whether the count divides by 4. Try 5 and 7 apples, then 5 and 6. What differs?"}},
            {"vi":"Màu sắc của vỏ táo trong từng thùng hàng","en":"The skin colour of apples in each crate","loi":{"vi":"Màu vỏ không liên quan tới phép chia. Con thử với 5 và 7 quả, rồi 5 và 6 quả xem khác nhau ở đâu.","en":"Skin colour has nothing to do with division. Try 5 and 7 apples, then 5 and 6. What differs?"}}],
          {"vi":"Khi cả hai số hạng đều không chia hết cho 4, tổng có thể chia hết nếu tổng hai số dư chia hết cho 4 (như dư 1 và dư 3). Do đó cần biết số dư mỗi thùng.","en":"When neither term is divisible by 4, their sum may still divide by 4 if the remainders sum to 4 (like 1 and 3). So we need each remainder."}),
        q("m6-dv-apply-tt1", "m6-divisibility", 0,
          {"vi":"Biểu đồ ghi số học sinh đăng kí bốn câu lạc bộ (giả sử). Câu lạc bộ nào chia đều được thành các nhóm 5 bạn và cũng chia đều được thành các nhóm 3 bạn?","en":"The chart shows student sign-ups for four clubs (assumed). Which club splits evenly into groups of 5 and also evenly into groups of 3?"},
          {"vi":"Bơi lội","en":"Swimming"},
          [{"vi":"Cờ vua","en":"Chess","loi":{"vi":"Số bạn của câu lạc bộ này chia hết cho 5 nhưng chưa chia hết cho 3. Con cộng các chữ số để kiểm tra chia hết cho 3.","en":"This club's count divides by 5, not by 3. Check the digit sum for divisibility by 3."}},
            {"vi":"Mĩ thuật","en":"Art","loi":{"vi":"Số bạn ở đây chia hết cho 5 nhưng tổng chữ số không chia hết cho 3. Con kiểm tra cả hai điều kiện 3 và 5 nhé.","en":"This count divides by 5, yet its digit sum fails 3. Check both divisibility by 3 and by 5."}},
            {"vi":"Âm nhạc","en":"Music","loi":{"vi":"40 chia hết cho 5 nhưng tổng 4 + 0 không chia hết cho 3. Con tìm cột thoả mãn đồng thời cả hai dấu hiệu.","en":"40 divides by 5, but 4 + 0 is not divisible by 3. Find the bar meeting both rules."}}],
          {"vi":"Bơi lội có 45 bạn: tận cùng là 5 nên chia hết cho 5, tổng chữ số 4 + 5 = 9 nên chia hết cho 3.","en":"Swimming has 45 students: ending in 5 makes it divisible by 5, and 4 + 5 = 9 makes it divisible by 3."},
          {"loai":"cot","donVi":{"vi":"bạn","en":"students"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Cờ vua","en":"Chess"}},{"so":35,"nhan":{"vi":"Mĩ thuật","en":"Art"}},{"so":45,"nhan":{"vi":"Bơi lội","en":"Swimming"}},{"so":40,"nhan":{"vi":"Âm nhạc","en":"Music"}}],"alt":{"vi":"Biểu đồ cột số bạn, mỗi vạch 5 bạn: Cờ vua 25, Mĩ thuật 35, Bơi lội 45, Âm nhạc 40.","en":"Bar chart of students, 5 per tick: Chess 25, Art 35, Swimming 45, Music 40."}}),
        q("m6-dv-apply-tt2", "m6-divisibility", 2,
          {"vi":"Biểu đồ tranh ghi số bánh của bốn loại trong cửa hàng (giả sử). Loại bánh nào xếp vừa hết vào các hộp 4 cái mà không thừa cái nào?","en":"The pictograph shows counts of four pastry types in a shop (assumed). Which type packs evenly into boxes of 4 with none left over?"},
          {"vi":"Bánh su","en":"Cream puffs"},
          [{"vi":"Bánh bông lan","en":"Sponge cake","loi":{"vi":"Số bánh bông lan là 30, chia cho 4 vẫn còn dư. Con tính đúng số bánh từng loại từ biểu đồ rồi kiểm tra chia hết cho 4.","en":"There are 30 sponge cakes, which leaves a remainder when divided by 4. Find each total and test divisibility by 4."}},
            {"vi":"Bánh quy","en":"Biscuits","loi":{"vi":"Số bánh quy là 25, là số lẻ nên chắc chắn không chia hết cho 4. Con tìm loại bánh có tổng số chia hết cho 4.","en":"25 biscuits is odd, so it cannot divide evenly by 4. Look for the pastry count divisible by 4."}},
            {"vi":"Bánh sừng bò","en":"Croissants","loi":{"vi":"Số bánh sừng bò là 35, không chia hết cho 4. Con đổi mỗi nửa hình thành 5 cái để tính đủ từng hàng.","en":"35 croissants does not divide evenly by 4. Count each half symbol as 5 to check every row."}}],
          {"vi":"Bánh su có 4 hình ứng với 4 · 10 = 40 cái, chia hết cho 4 (được 10 hộp). Ba loại còn lại là 30, 25 và 35 đều không chia hết cho 4.","en":"Cream puffs have 4 symbols = 40 pastries, divisible by 4 (10 boxes). The others (30, 25, 35) are not divisible by 4."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"cái bánh","en":"pastries"},"hang":[{"soHinh":3,"nhan":{"vi":"Bông lan","en":"Sponge cake"}},{"soHinh":2.5,"nhan":{"vi":"Bánh quy","en":"Biscuits"}},{"soHinh":4,"nhan":{"vi":"Bánh su","en":"Cream puffs"}},{"soHinh":3.5,"nhan":{"vi":"Sừng bò","en":"Croissants"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 10 cái bánh: Bông lan 3 hình, Bánh quy 2,5 hình, Bánh su 4 hình, Sừng bò 3,5 hình.","en":"Pictograph, 10 pastries per symbol: Sponge cake 3, Biscuits 2.5, Cream puffs 4, Croissants 3.5."}}),
        q("m6-pr-def-tt1", "m6-primes", 2,
          {"vi":"Bảng ghi mã số của bốn phòng thí nghiệm trong trường (giả sử). Phòng nào mang mã là số nguyên tố?","en":"The table lists the code numbers of four school labs (assumed). Which lab has a prime number code?"},
          {"vi":"Phòng B","en":"Lab B"},
          [{"vi":"Phòng A","en":"Lab A","loi":{"vi":"Số 27 là số lẻ nhưng vẫn có ước khác 1 và 27. Con thử kiểm tra xem 27 có chia hết cho 3 không.","en":"27 is odd yet still has divisors other than 1 and 27. Check whether 27 is divisible by 3."}},
            {"vi":"Phòng C","en":"Lab C","loi":{"vi":"Số 51 trông giống số nguyên tố nhưng vẫn là hợp số. Con xét tổng các chữ số của 51 để kiểm tra chia hết cho 3.","en":"51 looks prime but is actually composite. Check the digit sum of 51 for divisibility by 3."}},
            {"vi":"Phòng D","en":"Lab D","loi":{"vi":"Số 57 có hơn hai ước nên là hợp số. Con thử xét dấu hiệu chia hết cho 3 với số 57 nhé.","en":"57 has more than two divisors, so it is composite. Test 57 using the divisibility rule for 3."}}],
          {"vi":"Ta có 27 = 3 · 9, 51 = 3 · 17, 57 = 3 · 19 đều là hợp số. Chỉ có 31 chỉ có hai ước là 1 và 31 nên là số nguyên tố.","en":"27 = 3 · 9, 51 = 3 · 17, and 57 = 3 · 19 are composite. Only 31 has just two divisors (1 and 31), so it is prime."},
          {"loai":"bang","cot":[{"vi":"Phòng","en":"Lab"},{"vi":"Mã số","en":"Code"}],"hang":[[{"vi":"Phòng A","en":"Lab A"},"27"],[{"vi":"Phòng B","en":"Lab B"},"31"],[{"vi":"Phòng C","en":"Lab C"},"51"],[{"vi":"Phòng D","en":"Lab D"},"57"]],"alt":{"vi":"Bảng mã số phòng: Phòng A 27, Phòng B 31, Phòng C 51, Phòng D 57.","en":"Table of lab codes: Lab A 27, Lab B 31, Lab C 51, Lab D 57."}}),
        q("m6-pr-def-tt2", "m6-primes", 0,
          {"vi":"Trong trò chơi phân loại thẻ, thẻ số nguyên tố bỏ vào hộp xanh, thẻ hợp số bỏ vào hộp đỏ. Với hai thẻ số 1 và số 2, cách xếp nào đúng?","en":"In a card game, prime cards go in the blue box and composite cards in the red box. How should cards 1 and 2 be sorted?"},
          {"vi":"Thẻ 2 vào hộp xanh, thẻ 1 không thuộc hộp nào","en":"Card 2 in blue box, card 1 in neither box"},
          [{"vi":"Cả hai thẻ 1 và 2 đều vào hộp xanh","en":"Both cards 1 and 2 go into the blue box","loi":{"vi":"Số nguyên tố phải lớn hơn 1 và có đúng hai ước. Con kiểm tra lại xem số 1 có mấy ước nhé.","en":"A prime number must be greater than 1 with two divisors. Check how many divisors 1 has."}},
            {"vi":"Thẻ 1 vào hộp xanh, thẻ 2 vào hộp đỏ","en":"Card 1 in blue box, card 2 in red box","loi":{"vi":"Số 2 là số nguyên tố chẵn duy nhất vì chỉ có hai ước là 1 và 2. Còn số 1 không phải số nguyên tố.","en":"2 is the only even prime because its only divisors are 1 and 2. Also, 1 is not prime."}},
            {"vi":"Thẻ 1 vào hộp đỏ, thẻ 2 không thuộc hộp nào","en":"Card 1 in red box, card 2 in neither box","loi":{"vi":"Hợp số phải lớn hơn 1 và có nhiều hơn hai ước. Con nhớ lại định nghĩa số nguyên tố và hợp số.","en":"A composite number must be greater than 1 with more than two divisors. Recall both definitions."}}],
          {"vi":"Số 2 chỉ có hai ước là 1 và 2 nên là số nguyên tố (hộp xanh). Số 1 không là số nguyên tố cũng không là hợp số nên không thuộc hộp nào.","en":"2 has only two divisors (1 and 2), so it is prime (blue box). 1 is neither prime nor composite, so it fits in neither box."}),
        q("m6-pr-factor-tt1", "m6-primes", 3,
          {"vi":"Phân tích số 84 ra thừa số nguyên tố để chia bộ dụng cụ, Minh làm theo các bước trong hình. Minh sai ở đâu?","en":"To split 84 toolkits, Minh factored 84 into primes using the steps shown. Where did Minh go wrong?"},
          {"vi":"Còn giữ thừa số 4 là hợp số chưa tách tiếp","en":"Kept composite factor 4 without breaking it down further"},
          [{"vi":"Tách 84 thành tích 4 · 21 là chưa đúng","en":"Splitting 84 into 4 · 21 is incorrect","loi":{"vi":"4 · 21 đúng bằng 84. Con nhớ lại thế nào là phân tích một số ra thừa số nguyên tố.","en":"4 · 21 does equal 84. Recall what a prime factorisation is."}},
            {"vi":"Tách 21 thành tích 3 · 7 là chưa đúng","en":"Splitting 21 into 3 · 7 is incorrect","loi":{"vi":"3 · 7 đúng bằng 21. Con đối chiếu kết quả của Minh với định nghĩa phân tích ra thừa số nguyên tố.","en":"3 · 7 does equal 21. Compare Minh’s result with the definition of a prime factorisation."}},
            {"vi":"Thừa số 7 là hợp số nên cần tách tiếp","en":"Factor 7 is composite so it must be split further","loi":{"vi":"Số 7 chỉ có hai ước là 1 và 7. Con đếm số ước của từng thừa số trong kết quả nhé.","en":"7 has only two divisors, 1 and 7. Count the divisors of each factor in the result."}}],
          {"vi":"Vì 4 = 2² vẫn là hợp số nên kết quả 3 · 4 · 7 chưa phải dạng phân tích ra thừa số nguyên tố. Đúng phải là 84 = 2² · 3 · 7.","en":"Since 4 = 2² is still composite, 3 · 4 · 7 is not a complete prime factorisation. It must be 84 = 2² · 3 · 7."},
          {"loai":"day","o":[{"vi":"84 = 4 · 21","en":"84 = 4 · 21"},{"vi":"= 4 · 3 · 7","en":"= 4 · 3 · 7"},{"vi":"Viết: 3 · 4 · 7","en":"Write: 3 · 4 · 7"}],"alt":{"vi":"Ba bước làm của Minh: 84 = 4 · 21 → = 4 · 3 · 7 → Viết: 3 · 4 · 7.","en":"Minh's three steps: 84 = 4 · 21 → = 4 · 3 · 7 → Write: 3 · 4 · 7."}}),
        q("m6-pr-factor-tt2", "m6-primes", 1,
          {"vi":"Mã số một kiện hàng được ghi ở dạng phân tích thừa số nguyên tố là 2³ · 3 · 7. Số tự nhiên của mã kiện hàng đó là bao nhiêu?","en":"A parcel code is written in prime-factored form as 2³ · 3 · 7. What whole number is this parcel code?"},
          {"vi":"168","en":"168"},
          [{"vi":"126","en":"126","loi":{"vi":"Số này ra từ việc tính 2³ thành 6. Con nhớ lại 2³ là tích của ba thừa số 2 nhân với nhau.","en":"This comes from evaluating 2³ as 6. Recall that 2³ is three factors of 2 multiplied together."}},
            {"vi":"84","en":"84","loi":{"vi":"Số này bị thiếu một thừa số 2 so với luỹ thừa 2³. Con tính lại giá trị của 2³ rồi nhân đủ các thừa số.","en":"This is missing one factor of 2 from 2³. Recompute 2³ carefully before finding the product."}},
            {"vi":"18","en":"18","loi":{"vi":"Cách này đã cộng các thành phần lại với nhau. Trong dạng phân tích thừa số, dấu chấm giữa các số biểu thị phép tính gì?","en":"This adds the parts together. In prime factorisation, what operation does the dot represent?"}}],
          {"vi":"Ta có 2³ = 8, nên 2³ · 3 · 7 = 8 · 3 · 7 = 24 · 7 = 168.","en":"Since 2³ = 8, we get 2³ · 3 · 7 = 8 · 3 · 7 = 24 · 7 = 168."}),
        q("m6-pr-apply-tt1", "m6-primes", 1,
          {"vi":"Mỗi ô tô màu trong hình là một chậu hoa của vườn trường. Cô phụ trách muốn xếp tất cả thành nhiều hàng bằng nhau, mỗi hàng nhiều hơn 1 chậu. Nhận xét nào đúng?","en":"Each shaded square represents one flower pot in the school garden. The teacher wants equal rows with more than 1 row and more than 1 pot per row. Which statement is true?"},
          {"vi":"Không xếp được vì 19 là số nguyên tố","en":"Cannot be arranged because 19 is prime"},
          [{"vi":"Xếp được thành 3 hàng, mỗi hàng 6 chậu","en":"Can form 3 rows of 6 pots each","loi":{"vi":"3 hàng 6 chậu chỉ gồm 18 chậu. Con đếm lại tổng số ô tô màu trong lưới xem có đúng 18 không.","en":"3 rows of 6 pots make only 18 pots. Recount the shaded squares in the grid."}},
            {"vi":"Xếp được thành 2 hàng, mỗi hàng 9 chậu","en":"Can form 2 rows of 9 pots each","loi":{"vi":"Cách xếp này chỉ dùng 18 chậu nên còn thừa chậu. Con đếm kĩ lại số ô tô màu ở hàng cuối.","en":"This arrangement uses only 18 pots and leaves one out. Count the shaded squares in the last row again."}},
            {"vi":"Không xếp được vì 19 là số lẻ","en":"Cannot be arranged because 19 is odd","loi":{"vi":"Nhiều số lẻ như 9 hay 15 vẫn xếp thành nhiều hàng bằng nhau được. Lý do thật sự liên quan đến số ước của 19.","en":"Odd numbers like 9 or 15 can still form equal rows. Think about the divisors of 19 instead."}}],
          {"vi":"Hình có 19 chậu hoa. Vì 19 là số nguyên tố (chỉ có hai ước 1 và 19) nên không thể xếp thành nhiều hàng đều nhau với mỗi hàng hơn 1 chậu.","en":"There are 19 pots. Since 19 is prime (only divisors 1 and 19), it cannot form equal rows with more than 1 row and 1 pot per row."},
          {"loai":"luoi","dong":["#####","#####","#####","####."],"alt":{"vi":"Lưới 4 hàng 5 cột có 19 ô tô màu (3 hàng đầy 5 ô và hàng cuối 4 ô tô màu, 1 ô trắng).","en":"A 4-by-5 grid with 19 shaded squares (3 full rows of 5 and 4 shaded in the last row)."}}),
        q("m6-pr-apply-tt2", "m6-primes", 3,
          {"vi":"Một xưởng đóng gói 66 chiếc bút vào các hộp giống nhau sao cho số bút mỗi hộp là ước nguyên tố của 66. Có mấy cách chọn số bút cho mỗi hộp?","en":"A workshop packs 66 pens into identical boxes where the pen count per box is a prime divisor of 66. How many choices for the pen count per box are there?"},
          {"vi":"3 cách","en":"3 choices"},
          [{"vi":"2 cách","en":"2 choices","loi":{"vi":"Cách đếm này bị sót một thừa số nguyên tố của 66. Con thử phân tích 66 ra thừa số nguyên tố đầy đủ.","en":"This count misses one prime factor of 66. Write out the full prime factorisation of 66."}},
            {"vi":"4 cách","en":"4 choices","loi":{"vi":"Có thể số 1 đã bị tính vào danh sách ước nguyên tố. Con nhớ lại số 1 có phải số nguyên tố không nhé.","en":"This may have counted 1 as a prime divisor. Recall whether 1 is a prime number."}},
            {"vi":"6 cách","en":"6 choices","loi":{"vi":"Cách này đếm cả những ước là hợp số như 6, 22 hay 33. Đề bài chỉ chọn các ước nguyên tố.","en":"This includes composite divisors like 6, 22, or 33. The problem only asks for prime divisors."}}],
          {"vi":"Ta phân tích 66 = 2 · 3 · 11. Các ước nguyên tố của 66 là 2, 3 và 11, nên có 3 cách chọn số bút mỗi hộp.","en":"Factoring gives 66 = 2 · 3 · 11. The prime divisors of 66 are 2, 3, and 11, giving 3 choices."}),
        q("m6-gl-gcd-tt1", "m6-gcd-lcm", 0,
          {"vi":"Tìm ƯCLN(30, 45) để chia đều 30 quyển vở và 45 chiếc thước thành nhiều phần thưởng nhất, Lan làm như hình. Lan sai ở đâu?","en":"To find GCD(30, 45) for splitting 30 notebooks and 45 rulers into the most gift sets, Lan worked as shown. Where did Lan go wrong?"},
          {"vi":"Chọn số mũ lớn nhất của thừa số chung 3","en":"Picked the largest exponent of common factor 3"},
          [{"vi":"Chưa lấy thêm thừa số riêng 2 vào tích","en":"Left out the non-common factor 2","loi":{"vi":"Số 45 không chia hết cho 2 nên 2 không thể có trong ước chung. Con thử xem 30 có chia hết cho kết quả của Lan không.","en":"45 is not divisible by 2, so 2 cannot be in a common divisor. Test whether 30 is divisible by Lan’s result."}},
            {"vi":"Phân tích số 45 thành 3² · 5 là chưa đúng","en":"Factoring 45 as 3² · 5 is incorrect","loi":{"vi":"3² · 5 = 9 · 5 = 45 là đúng. Con thử xem 30 có chia hết cho kết quả của Lan không.","en":"3² · 5 = 9 · 5 = 45 is right. Test whether 30 is divisible by Lan’s result."}},
            {"vi":"Phân tích số 30 thành 2 · 3 · 5 là chưa đúng","en":"Factoring 30 as 2 · 3 · 5 is incorrect","loi":{"vi":"2 · 3 · 5 = 30 là đúng. Con thử lấy kết quả của Lan chia cả hai số 30 và 45 xem sao.","en":"2 · 3 · 5 = 30 is right. Try dividing both 30 and 45 by Lan’s result."}}],
          {"vi":"Khi tìm ƯCLN, với mỗi thừa số nguyên tố chung phải lấy số mũ nhỏ nhất. Vậy ƯCLN(30, 45) = 3 · 5 = 15, không phải 3² · 5 = 45.","en":"For GCD, take the smallest exponent of each common prime factor. Thus GCD(30, 45) = 3 · 5 = 15, not 3² · 5 = 45."},
          {"loai":"day","o":[{"vi":"30 = 2 · 3 · 5","en":"30 = 2 · 3 · 5"},{"vi":"45 = 3² · 5","en":"45 = 3² · 5"},{"vi":"ƯCLN = 3² · 5 = 45","en":"GCD = 3² · 5 = 45"}],"alt":{"vi":"Ba bước làm của Lan: 30 = 2 · 3 · 5 → 45 = 3² · 5 → ƯCLN = 3² · 5 = 45.","en":"Lan's three steps: 30 = 2 · 3 · 5 → 45 = 3² · 5 → GCD = 3² · 5 = 45."}}),
        q("m6-gl-gcd-tt2", "m6-gcd-lcm", 2,
          {"vi":"Tấm vải hình chữ nhật trong hình có mỗi ô cạnh 1 dm. Thợ may cắt hết tấm vải thành các mảnh vuông bằng nhau có cạnh lớn nhất. Cắt được bao nhiêu mảnh vuông?","en":"Each grid square on this fabric cloth has side 1 dm. A tailor cuts the whole cloth into equal squares of the largest possible side. How many squares are cut?"},
          {"vi":"12 mảnh","en":"12 squares"},
          [{"vi":"2 mảnh","en":"2 squares","loi":{"vi":"Số 2 là độ dài cạnh lớn nhất của mỗi mảnh vuông (2 dm), chưa phải tổng số mảnh cắt được. Con tính xem xếp được mấy mảnh.","en":"2 dm is the side length of each square, not the total number of squares. Find how many squares fit."}},
            {"vi":"24 mảnh","en":"24 squares","loi":{"vi":"Cách này mới chia tổng số ô cho cạnh của mảnh vuông mà quên mỗi mảnh vuông gồm 4 ô nhỏ. Con đếm lại diện tích mỗi mảnh.","en":"This divided total squares by the side length instead of each square's area. Check how many 1-dm squares form one piece."}},
            {"vi":"48 mảnh","en":"48 squares","loi":{"vi":"48 là số mảnh vuông nhỏ cạnh 1 dm, chưa phải kích thước lớn nhất. Con tìm ước chung lớn nhất của hai cạnh tấm vải.","en":"48 is the count of 1-dm squares, not the largest possible squares. Find the greatest common divisor of both sides."}}],
          {"vi":"Tấm vải rộng 6 dm, dài 8 dm. Cạnh mảnh vuông lớn nhất là ƯCLN(8, 6) = 2 dm. Số mảnh cắt được là (8 : 2) · (6 : 2) = 4 · 3 = 12 mảnh.","en":"The cloth is 8 dm by 6 dm. The largest square side is GCD(8, 6) = 2 dm. That gives (8 : 2) · (6 : 2) = 4 · 3 = 12 squares."},
          {"loai":"luoi","dong":["########","########","########","########","########","########"],"alt":{"vi":"Lưới hình chữ nhật gồm 6 hàng, mỗi hàng 8 ô vuông tô màu (kích thước 8 dm nhân 6 dm).","en":"A rectangular grid of 6 rows and 8 shaded squares per row (8 dm by 6 dm)."}}),
        q("m6-gl-lcm-tt1", "m6-gcd-lcm", 2,
          {"vi":"Hai luống rau có chu kì tưới nước như bảng (giả sử). Hôm nay bác nông dân tưới cả hai luống. Ít nhất bao nhiêu ngày nữa bác lại tưới cùng lúc hai luống?","en":"Two vegetable beds have watering cycles shown in the table (assumed). Today the farmer waters both. After at least how many days will both be watered together again?"},
          {"vi":"30 ngày","en":"30 days"},
          [{"vi":"60 ngày","en":"60 days","loi":{"vi":"60 là bội chung của 6 và 10 nhưng chưa phải nhỏ nhất vì hai số còn có thừa số chung. Con tìm BCNN của 6 và 10.","en":"60 is a common multiple of 6 and 10, but not the least because they share a factor. Find their LCM."}},
            {"vi":"16 ngày","en":"16 days","loi":{"vi":"16 không chia hết cho 6 lẫn cho 10 nên hai luống không trùng lịch tưới. Số ngày cần tìm phải chia hết cho cả hai chu kì.","en":"16 is not divisible by 6 or 10, so the schedules do not match then. The answer must be a multiple of both."}},
            {"vi":"2 ngày","en":"2 days","loi":{"vi":"Số 2 là ước chung lớn nhất, nhỏ hơn cả chu kì tưới mỗi luống. Bài này cần tìm số ngày lặp lại chung nhỏ nhất.","en":"2 is the GCD, which is shorter than either watering cycle. You need the least common multiple here."}}],
          {"vi":"Ta có 6 = 2 · 3 và 10 = 2 · 5, nên BCNN(6, 10) = 2 · 3 · 5 = 30. Sau ít nhất 30 ngày hai luống lại được tưới cùng lúc.","en":"Since 6 = 2 · 3 and 10 = 2 · 5, LCM(6, 10) = 2 · 3 · 5 = 30. Both beds are watered together again after 30 days."},
          {"loai":"bang","cot":[{"vi":"Luống rau","en":"Bed"},{"vi":"Chu kì","en":"Cycle"}],"hang":[[{"vi":"Luống cải","en":"Greens"},{"vi":"6 ngày","en":"6 days"}],[{"vi":"Luống cà","en":"Tomatoes"},{"vi":"10 ngày","en":"10 days"}]],"alt":{"vi":"Bảng chu kì tưới: Luống cải 6 ngày, Luống cà 10 ngày.","en":"Watering cycle table: Greens 6 days, Tomatoes 10 days."}}),
        q("m6-gl-lcm-tt2", "m6-gcd-lcm", 0,
          {"vi":"Trên sân khấu, đèn vàng cứ 8 giây nháy một lần, đèn xanh cứ 14 giây nháy một lần. Hai đèn vừa nháy cùng lúc. Trong 2 phút tiếp theo, hai đèn còn nháy cùng lúc mấy lần?","en":"On stage, a yellow light flashes every 8 seconds and a green light every 14 seconds. Both just flashed together. How many more times will they flash together in the next 2 minutes?"},
          {"vi":"2 lần","en":"2 times"},
          [{"vi":"1 lần","en":"1 time","loi":{"vi":"Cách này dùng chu kì chung là 112 giây thay vì bội chung nhỏ nhất của 8 và 14. Con phân tích 8 và 14 ra thừa số nguyên tố.","en":"This used 112 seconds instead of the least common multiple of 8 and 14. Factor 8 and 14 into primes first."}},
            {"vi":"5 lần","en":"5 times","loi":{"vi":"Cách này dùng tổng 22 giây làm chu kì lặp lại chung. Khoảng thời gian lặp lại phải là bội chung nhỏ nhất của 8 và 14.","en":"This used the sum 22 seconds as the shared cycle. The repeat interval must be the LCM of 8 and 14."}},
            {"vi":"56 lần","en":"56 times","loi":{"vi":"56 giây là khoảng thời gian giữa hai lần nháy cùng lúc, chưa phải số lần trong 2 phút. Con đổi 2 phút ra giây rồi đếm số lần.","en":"56 seconds is the interval between flashes, not the count in 2 minutes. Convert 2 minutes to seconds and count."}}],
          {"vi":"BCNN(8, 14) = 2³ · 7 = 56 giây. Đổi 2 phút = 120 giây. Hai đèn nháy cùng lúc ở giây 56 và giây 112, tức là 2 lần.","en":"LCM(8, 14) = 2³ · 7 = 56 seconds. In 2 minutes (120 seconds), they flash together at 56 s and 112 s, which is 2 times."}),
        q("m6-gl-apply-tt1", "m6-gcd-lcm", 3,
          {"vi":"Biểu đồ ghi số bông ba loại hoa của cửa hàng (giả sử). Cô chủ muốn chia đều cả ba loại vào các bó như nhau. Có thể bó được nhiều nhất bao nhiêu bó?","en":"The chart shows the flower counts of three types at a shop (assumed). The owner splits all three evenly into identical bouquets. What is the greatest number of bouquets?"},
          {"vi":"5 bó","en":"5 bouquets"},
          [{"vi":"25 bó","en":"25 bouquets","loi":{"vi":"Số 25 không chia hết 35 bông hoa cúc nên không thể chia đều cả ba loại. Số bó phải là ước chung của cả ba số.","en":"35 daisies do not divide evenly into 25 bouquets. The number of bouquets must divide all three counts."}},
            {"vi":"350 bó","en":"350 bouquets","loi":{"vi":"350 là bội chung nhỏ nhất, lớn hơn nhiều so với số bông hoa đang có. Khi chia đều thành các bó, cần tìm ước chung hay bội chung?","en":"350 is the LCM, far larger than the flower counts. When splitting items evenly, should you look for a divisor or a multiple?"}},
            {"vi":"110 bó","en":"110 bouquets","loi":{"vi":"110 là tổng số bông hoa của cả ba loại, không phải số bó giống nhau. Con tìm số lớn nhất mà cả 25, 35 và 50 đều chia hết.","en":"110 is the total number of flowers, not the count of identical bouquets. Find the largest number dividing 25, 35, and 50."}}],
          {"vi":"Chia đều ba loại hoa vào nhiều bó nhất là tìm ƯCLN(25, 35, 50). Vì 25 = 5², 35 = 5 · 7, 50 = 2 · 5² nên ƯCLN = 5. Bó được nhiều nhất 5 bó.","en":"Splitting evenly into the most bouquets means finding GCD(25, 35, 50). Since 25 = 5², 35 = 5 · 7, 50 = 2 · 5², GCD = 5 bouquets."},
          {"loai":"cot","donVi":{"vi":"bông","en":"flowers"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Hoa hồng","en":"Roses"}},{"so":35,"nhan":{"vi":"Hoa cúc","en":"Daisies"}},{"so":50,"nhan":{"vi":"Hoa lan","en":"Orchids"}}],"alt":{"vi":"Biểu đồ cột số bông hoa, mỗi vạch 5 bông: Hoa hồng 25, Hoa cúc 35, Hoa lan 50.","en":"Bar chart of flowers, 5 per tick: Roses 25, Daisies 35, Orchids 50."}}),
        q("m6-gl-apply-tt2", "m6-gcd-lcm", 1,
          {"vi":"Học sinh khối 6 khi xếp hàng 10 hay hàng 12 đều vừa đủ không thừa bạn nào. Muốn biết chính xác khối 6 có bao nhiêu học sinh thì còn thiếu dữ kiện nào?","en":"Sixth graders line up evenly in rows of 10 or rows of 12 with none left over. What extra information is needed to find the exact number of sixth graders?"},
          {"vi":"Khoảng giới hạn của tổng số học sinh khối 6","en":"The range limiting the total number of sixth graders"},
          [{"vi":"Số lớp học hiện có của trường tiểu học gần đó","en":"The number of classes at a nearby primary school","loi":{"vi":"Thông tin về trường khác không giúp xác định số học sinh khối 6. Con nghĩ xem có bao nhiêu bội chung của 10 và 12.","en":"Info about another school does not tell the sixth-grade count. Think about how many common multiples 10 and 12 have."}},
            {"vi":"Chiều cao trung bình của mỗi học sinh khối 6","en":"The average height of each sixth-grade student","loi":{"vi":"Chiều cao không liên quan đến số lượng học sinh. Vì có nhiều bội chung như 60, 120, 180, ta cần điều kiện nào để chọn đúng một số?","en":"Height does not determine student count. With many common multiples like 60, 120, 180, what narrows it to one number?"}},
            {"vi":"Không thiếu gì vì chỉ có đúng một số thoả mãn","en":"Nothing is missing because only one number fits","loi":{"vi":"Các số 60, 120, 180 hay 240 đều chia hết cho cả 10 và 12. Do đó chưa thể chốt một đáp số duy nhất.","en":"60, 120, 180, and 240 are all divisible by both 10 and 12, so a single answer cannot be pinned down yet."}}],
          {"vi":"BCNN(10, 12) = 60 nên số học sinh có thể là 60, 120, 180, 240,... Cần thêm khoảng giới hạn (như từ 150 đến 200 bạn) để tìm đúng một số.","en":"LCM(10, 12) = 60, so the count could be 60, 120, 180, 240,... A range (such as between 150 and 200) is needed to pick one exact number."})
      ]
    },
    {
      id: "toan6-ud-so-nguyen", title: {"vi":"Toán 6 · Số nguyên trong đời thực","en":"Maths 6 · Integers in real life"}, goal: GOAL,
      levels: [
        lv("m6-in-order", "So sánh số nguyên", "Comparing integers"),
        lv("m6-in-ops", "Cộng, trừ số nguyên", "Adding and subtracting integers"),
        lv("m6-in-apply", "Dùng số nguyên cho độ cao, điểm số", "Integers for heights and scores"),
        lv("m6-io-brackets", "Bỏ dấu ngoặc đúng quy tắc", "Removing brackets correctly"),
        lv("m6-io-multiply", "Xét dấu khi nhân số nguyên", "Signs when multiplying integers"),
        lv("m6-io-divisors", "Tìm ước và bội của số nguyên", "Divisors and multiples of integers")
      ],
      questions: [
        q("m6-in-order-tt1", "m6-integers", 1,
          {"vi":"Trục số ghi nhiệt độ (đơn vị °C) của bốn trạm đo buổi sáng (giả sử). Thứ tự các trạm từ lạnh nhất đến ấm nhất là gì?","en":"The number line shows morning temperatures (°C) at four weather stations (assumed). What is their order from coldest to warmest?"},
          {"vi":"M, N, P, Q","en":"M, N, P, Q"},
          [{"vi":"N, M, P, Q","en":"N, M, P, Q","loi":{"vi":"Trạm N (−2 °C) nằm bên phải trạm M (−5 °C) nên ấm hơn. Trên trục số nằm ngang, số càng về bên trái thì càng bé.","en":"Station N (−2 °C) lies to the right of M (−5 °C), so it is warmer. Farther left on the number line means smaller."}},
            {"vi":"Q, P, N, M","en":"Q, P, N, M","loi":{"vi":"Thứ tự này đi từ ấm nhất đến lạnh nhất, ngược yêu cầu đề bài. Con đọc lại thứ tự từ trái sang phải trên trục số.","en":"This order goes from warmest to coldest, reversing the question. Read the points from left to right on the line."}},
            {"vi":"P, N, Q, M","en":"P, N, Q, M","loi":{"vi":"Cách xếp này chỉ nhìn phần số tự nhiên 1, 2, 4, 5 mà bỏ qua dấu trừ. Mọi số nguyên âm đều nhỏ hơn số nguyên dương.","en":"This only compares 1, 2, 4, 5 while ignoring minus signs. Every negative integer is less than every positive integer."}}],
          {"vi":"Bốn trạm có nhiệt độ là M: −5 °C, N: −2 °C, P: 1 °C, Q: 4 °C. Trên trục số từ trái sang phải là từ nhỏ đến lớn nên thứ tự là M, N, P, Q.","en":"The temperatures are M: −5 °C, N: −2 °C, P: 1 °C, Q: 4 °C. Moving left to right gives coldest to warmest: M, N, P, Q."},
          {"loai":"truc","tu":-6,"den":6,"chia":1,"diem":[{"vach":1,"nhan":{"vi":"M","en":"M"}},{"vach":4,"nhan":{"vi":"N","en":"N"}},{"vach":7,"nhan":{"vi":"P","en":"P"}},{"vach":10,"nhan":{"vi":"Q","en":"Q"}}],"alt":{"vi":"Trục số nguyên từ −6 đến 6, mỗi vạch 1 đơn vị: điểm M ở −5, N ở −2, P ở 1, Q ở 4.","en":"Integer number line from −6 to 6, tick 1: M at −5, N at −2, P at 1, Q at 4."}}),
        q("m6-in-order-tt2", "m6-integers", 3,
          {"vi":"Kết thúc vòng đầu một trò chơi, bốn đội có số điểm: Đội Đỏ −8, Đội Xanh −13, Đội Vàng −4, Đội Trắng 0. Đội nào có số điểm cao thứ hai?","en":"After round one of a game, four teams have scores: Red −8, Blue −13, Yellow −4, White 0. Which team has the second-highest score?"},
          {"vi":"Đội Vàng","en":"Yellow Team"},
          [{"vi":"Đội Đỏ","en":"Red Team","loi":{"vi":"−8 nhỏ hơn −4 vì trên trục số −8 nằm bên trái −4. Con xếp lại cả bốn số theo thứ tự giảm dần rồi chọn vị trí thứ hai.","en":"−8 is less than −4 because −8 sits left of −4. List all four scores from greatest to least and pick the second."}},
            {"vi":"Đội Xanh","en":"Blue Team","loi":{"vi":"Trong hai số nguyên âm, số có phần số tự nhiên lớn hơn thì bé hơn, nên −13 là thấp nhất. Con so sánh lại phần âm.","en":"Between two negative integers, the one with the larger numeral is smaller, so −13 is lowest. Compare the negative scores again."}},
            {"vi":"Đội Trắng","en":"White Team","loi":{"vi":"0 lớn hơn mọi số nguyên âm nên Đội Trắng đang dẫn đầu, không phải hạng nhì. Con xem đội đứng ngay sau số 0.","en":"0 is greater than all negative integers, so White is first, not second. Find the team right below 0."}}],
          {"vi":"Xếp điểm từ cao đến thấp: 0 (Trắng), −4 (Vàng), −8 (Đỏ), −13 (Xanh). Đội có điểm cao thứ hai là Đội Vàng.","en":"Ordered from highest to lowest: 0 (White), −4 (Yellow), −8 (Red), −13 (Blue). The second-highest is Yellow Team."}),
        q("m6-in-ops-tt1", "m6-integers", 0,
          {"vi":"Một rô-bốt thăm dò đang ở vị trí A trên trục số (đơn vị mét so với mặt đất). Rô-bốt đi lên 7 m rồi lùi xuống 3 m. Vị trí mới của rô-bốt là mấy mét?","en":"A probe robot starts at point A on the number line (metres relative to ground). It rises 7 m then drops 3 m. What is its new position?"},
          {"vi":"−1 m","en":"−1 m"},
          [{"vi":"−15 m","en":"−15 m","loi":{"vi":"Số này ra khi tính cả hai lần di chuyển đều đi xuống. Rô-bốt đi lên 7 m trước rồi mới lùi xuống 3 m.","en":"This treats both moves as going downward. The robot goes up 7 m first and then down 3 m."}},
            {"vi":"5 m","en":"5 m","loi":{"vi":"Cách này đã cộng thêm cả 3 m thay vì lùi xuống. Con kiểm tra lại hướng di chuyển của hai bước trên trục số.","en":"This added 3 m instead of moving downward. Recheck the direction of both steps on the number line."}},
            {"vi":"−9 m","en":"−9 m","loi":{"vi":"Kết quả này bị ngược chiều cả hai lần di chuyển. Đi lên là về phía phải, lùi xuống là về phía trái trên trục số.","en":"This reversed both directions. Moving up goes right and moving down goes left on the number line."}}],
          {"vi":"Điểm A ở vạch −5. Đi lên 7 m được (−5) + 7 = 2 m, rồi lùi xuống 3 m được 2 − 3 = −1 m.","en":"Point A is at −5. Rising 7 m gives (−5) + 7 = 2 m, then dropping 3 m gives 2 − 3 = −1 m."},
          {"loai":"truc","tu":-8,"den":4,"chia":1,"diem":[{"vach":3,"nhan":{"vi":"A","en":"A"}}],"alt":{"vi":"Trục số nguyên từ −8 đến 4, mỗi vạch 1 đơn vị, có điểm A ở vạch −5.","en":"Integer number line from −8 to 4, tick 1, with point A at −5."}}),
        q("m6-in-ops-tt2", "m6-integers", 2,
          {"vi":"Sân thượng ở độ cao 8 m, tầng hầm ở độ cao −5 m. Nam tính sân thượng cao hơn tầng hầm bao nhiêu như trong hình. Nam sai ở đâu?","en":"A rooftop is at 8 m and a basement is at −5 m. Nam works out how much higher the rooftop is, as shown. Where did Nam go wrong?"},
          {"vi":"Đổi phép trừ số âm thành trừ số dương","en":"Changed subtracting a negative into subtracting a positive"},
          [{"vi":"Viết phép trừ 8 − (−5) là ngược thứ tự","en":"Writing 8 − (−5) is in the wrong order","loi":{"vi":"Lấy độ cao lớn trừ độ cao nhỏ để tìm chênh lệch là hợp lí. Con vẽ trục số rồi đếm từ −5 tới 8.","en":"Higher minus lower is a sensible way to find the gap. Draw a number line and count from −5 to 8."}},
            {"vi":"Tính hiệu 8 − 5 bằng 3 là chưa đúng","en":"Computing 8 − 5 as 3 is incorrect","loi":{"vi":"8 − 5 đúng bằng 3. Con vẽ trục số rồi đếm từ −5 tới 8 xem có đúng 3 m không.","en":"8 − 5 is 3. Draw a number line and count from −5 to 8. Is it really 3 m?"}},
            {"vi":"Hiệu độ cao phải mang dấu âm","en":"The height difference must be negative","loi":{"vi":"Khoảng cách từ tầng hầm lên sân thượng là số dương. Con vẽ trục số rồi đếm từ −5 tới 8.","en":"The distance from the basement up to the rooftop is positive. Draw a number line and count from −5 to 8."}}],
          {"vi":"Muốn trừ đi −5, ta cộng với số đối của −5 là 5. Do đó 8 − (−5) = 8 + 5 = 13 m, không phải 8 − 5 = 3 m.","en":"Subtracting −5 means adding its opposite, 5. So 8 − (−5) = 8 + 5 = 13 m, not 8 − 5 = 3 m."},
          {"loai":"day","o":[{"vi":"Viết: 8 − (−5)","en":"Write: 8 − (−5)"},{"vi":"Đổi: 8 − 5","en":"Rewrite: 8 − 5"},{"vi":"Đáp số: 3 m","en":"Result: 3 m"}],"alt":{"vi":"Ba bước làm của Nam: Viết: 8 − (−5) → Đổi: 8 − 5 → Đáp số: 3 m.","en":"Nam's three steps: Write: 8 − (−5) → Rewrite: 8 − 5 → Result: 3 m."}}),
        q("m6-in-apply-tt1", "m6-integers", 2,
          {"vi":"Bảng ghi số tiền thu và chi (nghìn đồng) của quầy nước câu lạc bộ trong ba ngày (giả sử). Sau cả ba ngày, quầy nước lãi hay lỗ bao nhiêu?","en":"The table shows income and spending (thousand VND) at a club drink stand over three days (assumed). What is the net profit or loss after all three days?"},
          {"vi":"Lãi 25 nghìn đồng","en":"Profit of 25 thousand VND"},
          [{"vi":"Lỗ 25 nghìn đồng","en":"Loss of 25 thousand VND","loi":{"vi":"Phần số 25 đã khớp, nhưng dấu bị ngược. Con so sánh tổng tiền thu với tổng tiền chi để xem lãi hay lỗ.","en":"The amount 25 matches, but the sign is flipped. Compare total income with total spending to tell profit from loss."}},
            {"vi":"Lãi 85 nghìn đồng","en":"Profit of 85 thousand VND","loi":{"vi":"Cách này đã tính phần lỗ của Thứ Ba thành tiền lãi. Khi chi nhiều hơn thu, kết quả ngày đó phải mang dấu âm.","en":"This counted Tuesday's loss as a gain. When spending exceeds income, that day's net amount is negative."}},
            {"vi":"Lãi 55 nghìn đồng","en":"Profit of 55 thousand VND","loi":{"vi":"Kết quả này mới tính tiền lãi của Thứ Hai và Thứ Tư mà bỏ qua Thứ Ba. Con tính đủ cả ba ngày nhé.","en":"This only included Monday and Wednesday while skipping Tuesday. Combine the net amounts of all three days."}}],
          {"vi":"Mỗi ngày lần lượt là: Thứ Hai 120 + (−90) = 30; Thứ Ba 80 + (−110) = −30; Thứ Tư 95 + (−70) = 25. Tổng ba ngày: 30 + (−30) + 25 = 25 nghìn đồng (lãi).","en":"Daily nets: Mon 120 + (−90) = 30; Tue 80 + (−110) = −30; Wed 95 + (−70) = 25. Total: 30 + (−30) + 25 = 25 thousand VND profit."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Thu","en":"In"},{"vi":"Chi","en":"Out"}],"hang":[[{"vi":"Thứ Hai","en":"Mon"},"+120","−90"],[{"vi":"Thứ Ba","en":"Tue"},"+80","−110"],[{"vi":"Thứ Tư","en":"Wed"},"+95","−70"]],"alt":{"vi":"Bảng thu chi (nghìn đồng): Thứ Hai +120 và −90, Thứ Ba +80 và −110, Thứ Tư +95 và −70.","en":"Ledger (thousand VND): Mon +120 and −90, Tue +80 and −110, Wed +95 and −70."}}),
        q("m6-in-apply-tt2", "m6-integers", 0,
          {"vi":"Một tàu lặn nghiên cứu dài 12 m đang ở độ cao −35 m so với mực nước biển. Tàu nổi lên 14 m để tránh rạn san hô. Độ cao mới của tàu là bao nhiêu?","en":"A 12 m research submarine is at −35 m relative to sea level. It rises 14 m to avoid a reef. What is the submarine's new position?"},
          {"vi":"−21 m","en":"−21 m"},
          [{"vi":"−49 m","en":"−49 m","loi":{"vi":"Kết quả này ứng với việc tàu lặn sâu thêm 14 m. Tàu đang nổi lên gần mặt biển hơn nên độ cao phải tăng.","en":"This matches diving 14 m deeper. Rising brings the submarine closer to the surface, so the number should go up."}},
            {"vi":"−9 m","en":"−9 m","loi":{"vi":"Cách tính này đã dùng cả chiều dài 12 m của thân tàu. Chiều dài tàu không làm thay đổi độ cao khi tàu nổi lên.","en":"This included the submarine's 12 m length. The hull length does not change how much the depth shifts."}},
            {"vi":"−33 m","en":"−33 m","loi":{"vi":"Số này cũng bị lẫn dữ kiện thừa là chiều dài 12 m của tàu. Con chỉ giữ lại độ cao ban đầu và quãng nổi lên.","en":"This also mixed in the extra 12 m hull length. Use only the starting depth and the rise."}}],
          {"vi":"Chiều dài 12 m là dữ kiện thừa. Tàu đang ở −35 m và nổi lên 14 m nên độ cao mới là (−35) + 14 = −21 m.","en":"The 12 m length is extra data. Starting at −35 m and rising 14 m gives (−35) + 14 = −21 m."}),
        q("m6-io-brackets-tt1", "m6-integer-ops", 3,
          {"vi":"Tính điểm trò chơi còn lại qua biểu thức 45 − (15 − 12), Quang làm theo các bước trong hình. Quang sai ở đâu?","en":"To find the remaining game points via 45 − (15 − 12), Quang followed the steps shown. Where did Quang go wrong?"},
          {"vi":"Bỏ ngoặc sau dấu trừ nhưng không đổi dấu số hạng thứ hai","en":"Dropped brackets after a minus without flipping the second sign"},
          [{"vi":"Đổi dấu số hạng 15 thành −15 là chưa đúng","en":"Changing 15 to −15 is incorrect","loi":{"vi":"Trước ngoặc có dấu trừ nên +15 thành −15 là đúng. Con tính trong ngoặc trước: 15 − 12, rồi so hai kết quả.","en":"There is a minus before the brackets, so +15 becomes −15. Now work out 15 − 12 first and compare the two results."}},
            {"vi":"Tính 45 − 15 − 12 ra 18 là bị nhầm","en":"Computing 45 − 15 − 12 as 18 is wrong","loi":{"vi":"45 − 15 − 12 đúng bằng 18. Con thử tính 45 − 3 rồi so với 18 nhé.","en":"45 − 15 − 12 is 18. Try 45 − 3 and compare it with 18."}},
            {"vi":"Chưa đổi dấu của số 45 đứng ngoài ngoặc","en":"Did not flip the sign of 45 outside brackets","loi":{"vi":"Số 45 đứng ngoài ngoặc nên giữ nguyên dấu. Con tính trong ngoặc trước rồi so hai kết quả.","en":"45 is outside the brackets, so its sign stays. Work out the brackets first and compare the two results."}}],
          {"vi":"Khi bỏ dấu ngoặc có dấu trừ đằng trước, phải đổi dấu mọi số hạng trong ngoặc: 45 − (15 − 12) = 45 − 15 + 12 = 42.","en":"Removing brackets preceded by a minus flips every sign inside: 45 − (15 − 12) = 45 − 15 + 12 = 42."},
          {"loai":"day","o":[{"vi":"45 − (15 − 12)","en":"45 − (15 − 12)"},{"vi":"= 45 − 15 − 12","en":"= 45 − 15 − 12"},{"vi":"= 18","en":"= 18"}],"alt":{"vi":"Ba bước làm của Quang: 45 − (15 − 12) → = 45 − 15 − 12 → = 18.","en":"Quang's three steps: 45 − (15 − 12) → = 45 − 15 − 12 → = 18."}}),
        q("m6-io-brackets-tt2", "m6-integer-ops", 1,
          {"vi":"Sổ thu chi cuối ngày của một quầy hàng ghi biểu thức (164 − 47) − (64 − 47) nghìn đồng. Giá trị đúng của biểu thức là bao nhiêu?","en":"A shop's end-of-day ledger shows (164 − 47) − (64 − 47) thousand VND. What is the correct value of this expression?"},
          {"vi":"100 nghìn đồng","en":"100 thousand VND"},
          [{"vi":"6 nghìn đồng","en":"6 thousand VND","loi":{"vi":"Kết quả này giữ nguyên −47 ở ngoặc thứ hai dù trước ngoặc có dấu trừ. Con kiểm tra lại dấu khi bỏ ngoặc thứ hai.","en":"This kept −47 in the second brackets despite the minus sign before them. Check the sign change carefully."}},
            {"vi":"194 nghìn đồng","en":"194 thousand VND","loi":{"vi":"Cách này đã đổi luôn dấu ở ngoặc đầu tiên dù trước nó không có dấu trừ. Chỉ đổi dấu các số hạng trong ngoặc có dấu trừ đằng trước.","en":"This flipped the sign in the first brackets even though there is no minus before it. Only flip signs after a minus."}},
            {"vi":"228 nghìn đồng","en":"228 thousand VND","loi":{"vi":"Số 228 ra khi cộng 164 với 64 thay vì đổi dấu 64 khi bỏ ngoặc. Con xem lại dấu đứng trước ngoặc thứ hai.","en":"228 comes from adding 164 and 64 instead of flipping 64's sign. Check the sign before the second brackets."}}],
          {"vi":"Bỏ ngoặc: 164 − 47 − 64 + 47 = (164 − 64) + (−47 + 47) = 100 + 0 = 100 nghìn đồng.","en":"Dropping brackets gives 164 − 47 − 64 + 47 = (164 − 64) + (−47 + 47) = 100 thousand VND."}),
        q("m6-io-multiply-tt1", "m6-integer-ops", 1,
          {"vi":"Luật tính điểm cuộc thi đố vui như bảng (giả sử). Hà trả lời đúng 6 câu và sai 8 câu. Tổng số điểm của Hà là bao nhiêu?","en":"A quiz game uses the scoring rules in the table (assumed). Ha answered 6 questions right and 8 wrong. What is Ha's total score?"},
          {"vi":"6 điểm","en":"6 points"},
          [{"vi":"54 điểm","en":"54 points","loi":{"vi":"Cách này tính điểm câu sai thành số dương rồi cộng vào. Mỗi câu sai mang số điểm âm nên phải giữ dấu trừ khi nhân.","en":"This treated wrong-answer points as positive. Each wrong answer has negative points, so keep the minus sign when multiplying."}},
            {"vi":"−6 điểm","en":"−6 points","loi":{"vi":"Phần số 6 đã đúng nhưng dấu bị ngược. Con so sánh tổng điểm cộng với tổng điểm bị trừ để xác định dấu.","en":"The number 6 matches, but the sign is reversed. Compare total gained points with total lost points."}},
            {"vi":"14 điểm","en":"14 points","loi":{"vi":"14 là tổng số câu Hà đã trả lời, chưa nhân với số điểm mỗi câu. Con tính riêng điểm phần đúng và phần sai trước.","en":"14 is the total number of questions answered, not the score. Multiply each count by its point value first."}}],
          {"vi":"Điểm câu đúng là 6 · 5 = 30; điểm câu sai là 8 · (−3) = −24. Tổng điểm của Hà là 30 + (−24) = 6 điểm.","en":"Correct answers give 6 · 5 = 30; wrong answers give 8 · (−3) = −24. Total score is 30 + (−24) = 6 points."},
          {"loai":"bang","cot":[{"vi":"Kết quả","en":"Result"},{"vi":"Điểm","en":"Points"}],"hang":[[{"vi":"Đúng 1 câu","en":"1 correct"},"+5"],[{"vi":"Sai 1 câu","en":"1 wrong"},"−3"]],"alt":{"vi":"Bảng tính điểm: Đúng 1 câu +5 điểm, Sai 1 câu −3 điểm.","en":"Scoring table: 1 correct +5 points, 1 wrong −3 points."}}),
        q("m6-io-multiply-tt2", "m6-integer-ops", 3,
          {"vi":"Tính nhanh giá trị tích (−25) · 9 · (−4) khi kiểm kho, Thảo làm theo các bước trong hình. Thảo sai ở đâu?","en":"While checking inventory, Thao computed (−25) · 9 · (−4) using the steps shown. Where did Thao go wrong?"},
          {"vi":"Nhân hai số nguyên âm nhưng ghi kết quả mang dấu âm","en":"Multiplied two negative integers and kept a negative sign"},
          [{"vi":"Đổi chỗ thừa số 9 và (−4) là chưa đúng","en":"Swapping factors 9 and (−4) is incorrect","loi":{"vi":"Phép nhân được đổi chỗ các thừa số. Con thử tính theo thứ tự ban đầu: (−25) · 9 trước, rồi so kết quả.","en":"Factors can be reordered. Try the original order, (−25) · 9 first, and compare the results."}},
            {"vi":"Tính tích 25 · 4 bằng 100 là chưa đúng","en":"Computing 25 · 4 as 100 is incorrect","loi":{"vi":"25 · 4 đúng bằng 100. Con đếm xem trong tích ban đầu có mấy thừa số âm.","en":"25 · 4 is 100. Count how many negative factors the original product has."}},
            {"vi":"Nhân 100 với 9 ra 900 là chưa đúng","en":"Multiplying 100 by 9 to get 900 is wrong","loi":{"vi":"100 · 9 đúng bằng 900. Con đếm xem trong tích ban đầu có mấy thừa số âm.","en":"100 · 9 is 900. Count how many negative factors the original product has."}}],
          {"vi":"Tích của hai số nguyên âm là số nguyên dương nên (−25) · (−4) = 100. Vậy kết quả đúng là 100 · 9 = 900, không phải −900.","en":"The product of two negative integers is positive, so (−25) · (−4) = 100. The correct answer is 100 · 9 = 900, not −900."},
          {"loai":"day","o":[{"vi":"(−25) · 9 · (−4)","en":"(−25) · 9 · (−4)"},{"vi":"= [(−25) · (−4)] · 9","en":"= [(−25) · (−4)] · 9"},{"vi":"= (−100) · 9 = −900","en":"= (−100) · 9 = −900"}],"alt":{"vi":"Ba bước làm của Thảo: (−25) · 9 · (−4) → = [(−25) · (−4)] · 9 → = (−100) · 9 = −900.","en":"Thao's three steps: (−25) · 9 · (−4) → = [(−25) · (−4)] · 9 → = (−100) · 9 = −900."}}),
        q("m6-io-divisors-tt1", "m6-integer-ops", 0,
          {"vi":"Trên trục số đánh dấu bốn điểm A, B, C, D biểu diễn bốn số nguyên. Điểm nào biểu diễn số KHÔNG phải là bội của −3?","en":"Four integers are marked A, B, C, and D on the number line. Which point represents a number that is NOT a multiple of −3?"},
          {"vi":"Điểm B","en":"Point B"},
          [{"vi":"Điểm A","en":"Point A","loi":{"vi":"Điểm A là −6 và −6 = (−3) · 2 nên là bội của −3. Con kiểm tra các điểm còn lại trên trục số.","en":"Point A is −6 and −6 = (−3) · 2, so −6 is a multiple of −3. Check the other marked points."}},
            {"vi":"Điểm C","en":"Point C","loi":{"vi":"Điểm C là 3 và 3 = (−3) · (−1) nên vẫn là bội của −3. Bội của số âm gồm cả số dương lẫn số âm.","en":"Point C is 3 and 3 = (−3) · (−1), so positive 3 is still a multiple of −3. Multiples of a negative number can be positive."}},
            {"vi":"Điểm D","en":"Point D","loi":{"vi":"Điểm D là 6 và 6 = (−3) · (−2) nên 6 chia hết cho −3. Con tìm vạch nào không chia hết cho 3.","en":"Point D is 6 and 6 = (−3) · (−2), so 6 is divisible by −3. Look for the point not divisible by 3."}}],
          {"vi":"Các điểm là A: −6, B: −4, C: 3, D: 6. Vì −6, 3 và 6 đều chia hết cho −3 còn −4 không chia hết cho −3, nên điểm B không phải bội của −3.","en":"The points are A: −6, B: −4, C: 3, D: 6. Since −6, 3, and 6 divide evenly by −3 while −4 does not, Point B is not a multiple of −3."},
          {"loai":"truc","tu":-6,"den":6,"chia":1,"diem":[{"vach":0,"nhan":{"vi":"A","en":"A"}},{"vach":2,"nhan":{"vi":"B","en":"B"}},{"vach":9,"nhan":{"vi":"C","en":"C"}},{"vach":12,"nhan":{"vi":"D","en":"D"}}],"alt":{"vi":"Trục số nguyên từ −6 đến 6, mỗi vạch 1 đơn vị: A ở −6, B ở −4, C ở 3, D ở 6.","en":"Integer number line from −6 to 6, tick 1: A at −6, B at −4, C at 3, D at 6."}}),
        q("m6-io-divisors-tt2", "m6-integer-ops", 2,
          {"vi":"Sau vài vòng thua, một đội bị tổng cộng −18 điểm. Vòng nào cũng bị trừ như nhau và điểm mỗi vòng là số nguyên. Số vòng thua không thể là số nào?","en":"After losing some rounds, a team has −18 points in total. Every round cost the same whole number of points. Which number of lost rounds is impossible?"},
          {"vi":"4 vòng","en":"4 rounds"},
          [{"vi":"3 vòng","en":"3 rounds","loi":{"vi":"Con thử chia: (−18) : 3 = −6 là số nguyên, nên 3 vòng vẫn xảy ra được.","en":"Try dividing: (−18) : 3 = −6 is an integer, so 3 rounds is possible."}},
            {"vi":"6 vòng","en":"6 rounds","loi":{"vi":"Con thử chia: (−18) : 6 = −3 là số nguyên, nên 6 vòng vẫn xảy ra được.","en":"Try dividing: (−18) : 6 = −3 is an integer, so 6 rounds is possible."}},
            {"vi":"9 vòng","en":"9 rounds","loi":{"vi":"Con thử chia: (−18) : 9 = −2 là số nguyên, nên 9 vòng vẫn xảy ra được.","en":"Try dividing: (−18) : 9 = −2 is an integer, so 9 rounds is possible."}}],
          {"vi":"Số vòng phải là ước của −18. Các số 3, 6, 9 đều là ước của −18, còn −18 không chia hết cho 4 nên không thể thua 4 vòng.","en":"The number of rounds must be a divisor of −18. The numbers 3, 6 and 9 divide −18, but 4 does not, so 4 rounds is impossible."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);
