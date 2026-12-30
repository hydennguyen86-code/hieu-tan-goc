/* Bộ luyện Toán 6 hai bước, phần 1: 22 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan6-hai-buoc.test.js.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.toan6HaiBuoc1Drills = [
    {
      id: "toan6-hb-tap-hop-so-tu-nhien", title: {"vi":"Toán 6 · Hai bước: tập hợp và số tự nhiên","en":"Maths 6 · Two steps: sets and whole numbers"}, goal: GOAL,
      levels: [
        lv("m6-st-sets", "Dùng kí hiệu và hai cách viết tập hợp", "Set symbols and two ways to describe a set"),
        lv("m6-st-numbers", "Đọc số La Mã và giá trị các hàng", "Roman numerals and place value"),
        lv("m6-wo-props", "Dùng tính chất phép tính để tính nhanh", "Using properties to calculate quickly"),
        lv("m6-wo-divide", "Hiểu và dùng số dư của phép chia", "Understanding and using remainders")
      ],
      questions: [
        q("m6-st-sets-tt3", "m6-sets", 1,
          {"vi":"Tập hợp M gồm các số tự nhiên lẻ nhỏ hơn số chẵn k. Biết tập hợp M có đúng 4 phần tử. Số chẵn k là bao nhiêu?","en":"Set M contains all odd natural numbers less than an even number k. Given M has exactly 4 elements, what is k?"},
          {"vi":"8","en":"8"},
          [{"vi":"6","en":"6","loi":{"vi":"Hãy liệt kê tất cả các số tự nhiên lẻ nhỏ hơn số vừa chọn rồi đếm xem đã đủ 4 phần tử chưa.","en":"List all odd natural numbers smaller than your choice and count whether there are 4 elements."}},
            {"vi":"10","en":"10","loi":{"vi":"Với giới hạn này thì tập hợp M có nhiều hơn 4 phần tử. Hãy viết từng phần tử từ 1 trở đi rồi dừng lại sau đúng 4 số.","en":"This limit gives more than 4 elements. List the odd numbers starting from 1 and stop after exactly 4 elements."}},
            {"vi":"4","en":"4","loi":{"vi":"Cách này nhầm số lượng phần tử với giá trị của k. Hãy liệt kê thử các số lẻ nhỏ hơn 4 để kiểm tra số phần tử.","en":"This confuses the number of elements with k itself. List the odd numbers below 4 to check how many there are."}}],
          {"vi":"Bốn số tự nhiên lẻ đầu tiên là 1; 3; 5; 7. Để M không chứa số 9 mà k là số chẵn thì k = 8. Thử lại: các số lẻ nhỏ hơn 8 là {1; 3; 5; 7}, đúng 4 phần tử.","en":"The first four odd natural numbers are 1, 3, 5, 7. Since k is even and excludes 9, k = 8. Check: {1; 3; 5; 7} has 4 elements."}),
        q("m6-st-sets-tt4", "m6-sets", 3,
          {"vi":"Bảng ghi bốn cách viết tập hợp E gồm các số tự nhiên khác 0 và không vượt quá 4. Cách viết nào đúng cả hai quy tắc của tập hợp và điều kiện đề bài?","en":"The table shows four ways to write set E of nonzero natural numbers not exceeding 4. Which way follows both set notation rules and the condition?"},
          {"vi":"Cách 3","en":"Way 3"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Hãy đọc lại điều kiện ban đầu xem số 0 có được phép có mặt trong tập hợp E hay không.","en":"Re-read the opening condition to check whether 0 is allowed inside set E."}},
            {"vi":"Cách 2","en":"Way 2","loi":{"vi":"Cụm từ không vượt quá 4 có lấy cả số 4 hay không? Hãy kiểm tra lại xem cách này đã đủ phần tử chưa.","en":"Does 'not exceeding 4' include 4 itself? Check whether this listing is missing an element."}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Mỗi phần tử trong tập hợp chỉ được viết đúng một lần. Hãy kiểm tra lại xem cách này có phần tử lặp hay bị thiếu không.","en":"Each element in a set may be written only once. Check whether this listing repeats or omits any elements."}}],
          {"vi":"Số tự nhiên khác 0 không vượt quá 4 gồm 1; 2; 3; 4 và mỗi phần tử chỉ viết một lần, nên Cách 3 viết đúng.","en":"Nonzero natural numbers not exceeding 4 are 1, 2, 3, and 4 with no duplicates, so Way 3 is correct."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Tập hợp E","en":"Set E"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},"{0;1;2;3;4}"],[{"vi":"Cách 2","en":"Way 2"},"{1; 2; 3}"],[{"vi":"Cách 3","en":"Way 3"},"{1; 2; 3; 4}"],[{"vi":"Cách 4","en":"Way 4"},"{1; 2; 2; 4}"]],"alt":{"vi":"Bảng bốn cách viết tập E: Cách 1 là {0;1;2;3;4}, Cách 2 là {1; 2; 3}, Cách 3 là {1; 2; 3; 4}, Cách 4 là {1; 2; 2; 4}.","en":"Table of four ways for set E: Way 1 {0;1;2;3;4}, Way 2 {1; 2; 3}, Way 3 {1; 2; 3; 4}, Way 4 {1; 2; 2; 4}."}}),
        q("m6-st-numbers-tt3", "m6-sets", 0,
          {"vi":"Một cuốn truyện đánh số chương bằng chữ số La Mã. Sau khi đọc thêm 7 chương liên tiếp, Lan vừa đọc xong chương XXVI. Trước đó Lan đã dừng ở chương nào?","en":"A storybook numbers its chapters in Roman numerals. After reading 7 more chapters in a row, Lan finishes chapter XXVI. Which chapter had she stopped at before?"},
          {"vi":"Chương XIX","en":"Chapter XIX"},
          [{"vi":"Chương XXI","en":"Chapter XXI","loi":{"vi":"Hãy đổi XXVI và số chương vừa chọn sang số tự nhiên rồi thử cộng thêm 7 chương xem có khớp không.","en":"Convert both XXVI and your choice to standard numbers, then test adding 7 chapters to see if they match."}},
            {"vi":"Chương XVIII","en":"Chapter XVIII","loi":{"vi":"Nếu bắt đầu sau chương này và đọc thêm 7 chương thì sẽ tới chương XXV. Hãy kiểm tra lại giá trị của XXVI.","en":"Reading 7 chapters after this one reaches chapter XXV. Re-check the value of XXVI."}},
            {"vi":"Chương XXIV","en":"Chapter XXIV","loi":{"vi":"Số chương đọc thêm giữa chương này và XXVI chỉ là 2 chương. Hãy đổi các số La Mã sang số tự nhiên để đối chiếu.","en":"Only 2 chapters separate this choice from XXVI. Convert the Roman numerals to standard numbers to compare."}}],
          {"vi":"Đổi XXVI = 26. Trước khi đọc thêm 7 chương, Lan dừng ở chương 26 − 7 = 19, viết bằng số La Mã là XIX.","en":"XXVI equals 26. Seven chapters earlier is 26 − 7 = 19, written in Roman numerals as XIX."}),
        q("m6-st-numbers-tt4", "m6-sets", 2,
          {"vi":"Cần ghi số 28 bằng chữ số La Mã lên bìa hồ sơ, An viết XXVIII còn Bình viết XXIIX. Nhận xét nào đúng?","en":"To write 28 in Roman numerals on a folder cover, An writes XXVIII and Binh writes XXIIX. Which comment is correct?"},
          {"vi":"An viết đúng vì 28 ghép từ hai chục XX và tám đơn vị VIII","en":"An is right because 28 combines twenty (XX) and eight (VIII)"},
          [{"vi":"Bình viết đúng vì cách viết XXIIX ngắn gọn hơn của An","en":"Binh is right because XXIIX is shorter than An's version","loi":{"vi":"Số La Mã từ 1 đến 30 chỉ ghép từ I, V, X, IV và IX, không đặt hai chữ I trước X. Hãy kiểm tra lại cách viết số 8.","en":"Roman numerals from 1 to 30 use only I, V, X, IV, and IX, never two I’s before X. Re-check how 8 is written."}},
            {"vi":"Cả hai đều đúng vì cùng biểu diễn giá trị bằng 28","en":"Both are right because both represent the value 28","loi":{"vi":"Mỗi số tự nhiên từ 1 đến 30 chỉ có đúng một cách viết số La Mã chuẩn. Hãy tách 28 thành phần chục và phần đơn vị.","en":"Each number from 1 to 30 has only one standard Roman numeral. Split 28 into tens and ones."}},
            {"vi":"Cả hai đều sai vì chữ I không được viết ba lần liền nhau","en":"Both are wrong because I cannot appear three times in a row","loi":{"vi":"Chữ I được viết tối đa ba lần liền nhau (như III hay VIII), chỉ không được viết bốn lần. Hãy kiểm tra lại cả hai cách viết.","en":"The symbol I may appear up to three times in a row (as in III or VIII), just not four times. Re-check both versions."}}],
          {"vi":"Số 28 gồm 20 (XX) và 8 (VIII) nên viết đúng là XXVIII. Cách viết XXIIX sai quy tắc ghép số La Mã.","en":"28 consists of 20 (XX) and 8 (VIII), so XXVIII is right; XXIIX breaks Roman numeral rules."}),
        q("m6-wo-props-tt3", "m6-whole-ops", 2,
          {"vi":"Biết một số tự nhiên a thoả mãn a · 63 + a · 37 = 4 500. Giá trị của a là bao nhiêu?","en":"A natural number a satisfies a · 63 + a · 37 = 4 500. What is the value of a?"},
          {"vi":"45","en":"45"},
          [{"vi":"450","en":"450","loi":{"vi":"Hãy dùng tính chất phân phối để rút gọn vế trái thành một tích tròn trăm rồi thay số vừa chọn vào thử lại.","en":"Use the distributive property to turn the left side into a clean hundred-multiple, then plug your choice back in to check."}},
            {"vi":"100","en":"100","loi":{"vi":"Số 100 là tổng của 63 và 37 chứ chưa phải giá trị của a. Hãy thay 100 vào vế trái xem có bằng 4 500 không.","en":"100 is the sum of 63 and 37, not the value of a. Substitute 100 into the left side to test against 4 500."}},
            {"vi":"4 500","en":"4 500","loi":{"vi":"Số này chính là vế phải ban đầu. Hãy viết gọn vế trái nhờ thừa số chung a rồi tìm a bằng phép tính ngược.","en":"This is the entire right-hand side. Factor out the common a on the left, then solve using the inverse operation."}}],
          {"vi":"Đặt thừa số chung a: a · (63 + 37) = a · 100 = 4 500, nên a = 4 500 : 100 = 45.","en":"Factoring out a gives a · (63 + 37) = a · 100 = 4 500, so a = 4 500 : 100 = 45."}),
        q("m6-wo-props-tt4", "m6-whole-ops", 0,
          {"vi":"Để tính nhanh tích 25 · 19 · 4, Hà viết (25 · 4) · (19 · 4) = 100 · 76 = 7 600. Nhận xét nào đúng về cách làm của Hà?","en":"To compute 25 · 19 · 4 quickly, Ha writes (25 · 4) · (19 · 4) = 100 · 76 = 7 600. Which comment is right?"},
          {"vi":"Hà sai vì đã nhân thừa số 4 hai lần thay vì chỉ một lần","en":"Ha is wrong; the factor 4 is used twice instead of once"},
          [{"vi":"Hà đúng vì đã áp dụng tính chất phân phối của phép nhân","en":"Ha is right because this is the distributive property","loi":{"vi":"Tính chất phân phối dùng khi nhân một số với một tổng, còn ở đây chỉ toàn phép nhân. Hãy thử kiểm tra với tích nhỏ như 2 · 3 · 5.","en":"The distributive property applies to multiplication over addition, whereas here all operations are multiplication. Test with 2 · 3 · 5."}},
            {"vi":"Hà đúng vì ghép 25 với 4 giúp xuất hiện số tròn trăm 100","en":"Ha is right because pairing 25 with 4 creates a round 100","loi":{"vi":"Ghép 25 với 4 là rất hay, nhưng hãy đếm xem trong đề bài ban đầu có mấy thừa số 4 còn trong lời giải của Hà có mấy thừa số 4.","en":"Pairing 25 with 4 is great, so count how many factors of 4 appear in the original product versus Ha's line."}},
            {"vi":"Hà sai vì không được đổi chỗ 19 và 4 trong một tích","en":"Ha is wrong because 19 and 4 cannot swap places in a product","loi":{"vi":"Phép nhân có tính chất giao hoán nên đổi chỗ thừa số hoàn toàn đúng. Hãy tìm chỗ thừa hoặc thiếu thừa số trong biểu thức của Hà.","en":"Multiplication is commutative, so swapping factors is valid. Look for an extra or missing factor in Ha's step."}}],
          {"vi":"Trong tích 25 · 19 · 4 chỉ có một thừa số 4; dùng giao hoán và kết hợp ta được (25 · 4) · 19 = 100 · 19 = 1 900. Hà nhân thêm một thừa số 4 nên bị gấp 4 lần.","en":"The product 25 · 19 · 4 has only one factor of 4: (25 · 4) · 19 = 1 900. Ha used 4 twice, making the answer 4 times too large."}),
        q("m6-wo-divide-tt3", "m6-whole-ops", 3,
          {"vi":"Một tiệm bánh xếp hết bánh mới nướng vào các hộp 14 cái thì được đúng 8 hộp đầy và còn lẻ 9 cái. Ban đầu tiệm có bao nhiêu cái bánh?","en":"A bakery packs freshly baked cakes into boxes of 14, filling 8 full boxes with 9 cakes left over. How many cakes were there at first?"},
          {"vi":"121 cái bánh","en":"121 cakes"},
          [{"vi":"112 cái bánh","en":"112 cakes","loi":{"vi":"Số này mới chỉ tính riêng lượng bánh trong 8 hộp đầy mà bỏ sót phần lẻ. Hãy kiểm tra lại bằng phép chia cho 14.","en":"This counts only the 8 full boxes and leaves out the leftover cakes. Check by dividing this number by 14."}},
            {"vi":"103 cái bánh","en":"103 cakes","loi":{"vi":"Cách này lại bớt phần bánh lẻ đi thay vì gộp chung vào tổng ban đầu. Hãy thử xếp số bánh này vào các hộp 14 cái xem được mấy hộp.","en":"This subtracts the leftover cakes instead of including them. Test packing this amount into boxes of 14."}},
            {"vi":"135 cái bánh","en":"135 cakes","loi":{"vi":"Có thể nhầm giữa số hộp đầy với số bánh lẻ khi tính. Hãy dùng công thức phép chia có dư để kiểm tra lại.","en":"The number of full boxes and leftovers may have been swapped. Use the division-with-remainder relation to check."}}],
          {"vi":"Tổng số bánh là số bị chia trong phép chia cho 14 được thương 8 và dư 9: 14 · 8 + 9 = 112 + 9 = 121 cái bánh.","en":"The total is the dividend when dividing by 14 with quotient 8 and remainder 9: 14 · 8 + 9 = 121 cakes."}),
        q("m6-wo-divide-tt4", "m6-whole-ops", 1,
          {"vi":"Bảng ghi số cây xanh và số hàng định trồng của bốn trường (giả sử). Trường nào trồng hết số cây thành các hàng bằng nhau không thừa cây nào và mỗi hàng nhiều hơn 10 cây?","en":"The table lists tree counts and planned rows for four schools. Which school plants all its trees in equal rows with none left over and more than 10 trees per row?"},
          {"vi":"Trường A","en":"School A"},
          [{"vi":"Trường B","en":"School B","loi":{"vi":"Mỗi hàng có hơn 10 cây nhưng hãy thử chia xem số cây ở trường này có hết hoàn toàn hay vẫn còn cây lẻ.","en":"Each row gets over 10 trees, so check whether the division leaves any leftover trees."}},
            {"vi":"Trường C","en":"School C","loi":{"vi":"Trường này chia đều không thừa cây nào, nhưng hãy kiểm tra lại xem mỗi hàng có đủ nhiều hơn 10 cây không.","en":"This school divides evenly with no leftovers, so check whether each row has more than 10 trees."}},
            {"vi":"Trường D","en":"School D","loi":{"vi":"Số cây lớn nhất chưa chắc chia hết. Hãy kiểm tra lại cả số dư lẫn số cây mỗi hàng của trường này.","en":"Having the most trees does not guarantee an even split. Check both the remainder and trees per row."}}],
          {"vi":"Trường A: 96 : 8 = 12 (dư 0, nhiều hơn 10 cây). Trường B dư 7; Trường C được 8 cây mỗi hàng (chưa hơn 10); Trường D dư 5. Vậy chọn Trường A.","en":"School A gives 96 : 8 = 12 (remainder 0, over 10). School B has remainder 7, School C has 8 per row, and School D has remainder 5."},
          {"loai":"bang","cot":[{"vi":"Trường","en":"School"},{"vi":"Số cây","en":"Trees"},{"vi":"Số hàng","en":"Rows"}],"hang":[[{"vi":"Trường A","en":"School A"},"96","8"],[{"vi":"Trường B","en":"School B"},"95","8"],[{"vi":"Trường C","en":"School C"},"72","9"],[{"vi":"Trường D","en":"School D"},"105","10"]],"alt":{"vi":"Bảng trồng cây bốn trường: Trường A 96 cây 8 hàng, Trường B 95 cây 8 hàng, Trường C 72 cây 9 hàng, Trường D 105 cây 10 hàng.","en":"Table for four schools: School A 96 trees 8 rows, School B 95 trees 8 rows, School C 72 trees 9 rows, School D 105 trees 10 rows."}})
      ]
    },
    {
      id: "toan6-hb-luy-thua-chia-het", title: {"vi":"Toán 6 · Hai bước: luỹ thừa và chia hết","en":"Maths 6 · Two steps: powers and divisibility"}, goal: GOAL,
      levels: [
        lv("m6-pw-def", "Phân biệt cơ số và số mũ", "Telling the base from the exponent"),
        lv("m6-pw-rules", "Tính với luỹ thừa đúng thứ tự", "Working with powers in the right order"),
        lv("m6-pw-apply", "Dùng luỹ thừa cho số lớn và việc lặp lại", "Powers for large numbers and repeated steps"),
        lv("m6-dv-rules", "Dùng dấu hiệu chia hết cho 2, 3, 5, 9", "Divisibility tests for 2, 3, 5 and 9"),
        lv("m6-dv-prop", "Xét tính chia hết của một tổng, một tích", "Divisibility of sums and products"),
        lv("m6-dv-apply", "Dùng chia hết để xếp hàng, đóng gói", "Divisibility in rows and packing")
      ],
      questions: [
        q("m6-pw-def-tt3", "m6-powers", 1,
          {"vi":"Một loài tảo nhân đôi số tế bào sau mỗi giờ (giả sử). Bắt đầu từ 1 tế bào, tới cuối buổi thí nghiệm có 128 tế bào. Thí nghiệm kéo dài mấy giờ?","en":"An algae species doubles its cell count every hour. Starting from 1 cell, there are 128 cells at the end of the experiment. How many hours did it last?"},
          {"vi":"7 giờ","en":"7 hours"},
          [{"vi":"6 giờ","en":"6 hours","loi":{"vi":"Số giờ này mới cho ra một nửa lượng tế bào cuối cùng. Hãy đếm lại từng lần nhân đôi bắt đầu từ 1 tế bào.","en":"This many hours gives only half the final cell count. Recount each doubling step starting from 1 cell."}},
            {"vi":"64 giờ","en":"64 hours","loi":{"vi":"Cách này coi số tế bào tăng đều từng cặp thay vì nhân đôi liên tiếp. Hãy viết dãy số sau mỗi giờ: 2, 4, 8 rồi đếm số bước.","en":"This treats the growth as adding twos instead of doubling each hour. List the counts after each hour (2, 4, 8...) and count the steps."}},
            {"vi":"8 giờ","en":"8 hours","loi":{"vi":"Có thể đã đếm cả lúc bắt đầu 1 tế bào thành một giờ. Hãy tính thử luỹ thừa của 2 ứng với số giờ vừa chọn để đối chiếu.","en":"The starting state of 1 cell may have been counted as an hour. Check the power of 2 for this number of hours."}}],
          {"vi":"Sau mỗi giờ số tế bào gấp đôi: sau n giờ có 2ⁿ tế bào. Vì 2⁷ = 128 nên thí nghiệm kéo dài 7 giờ.","en":"Each hour the count doubles, giving 2ⁿ cells after n hours. Since 2⁷ = 128, the experiment lasted 7 hours."}),
        q("m6-pw-def-tt4", "m6-powers", 3,
          {"vi":"Bảng ghi cấu tạo bốn loại mã khoá tủ đồ (giả sử). Cột cuối là số chữ số được chọn cho mỗi ô. Loại khoá nào tạo được nhiều hơn 50 mã và ít hơn 100 mã?","en":"The table shows four locker code setups. The last column is how many digits each slot can choose from. Which lock gives more than 50 and fewer than 100 codes?"},
          {"vi":"Khoá A","en":"Lock A"},
          [{"vi":"Khoá B","en":"Lock B","loi":{"vi":"Số mã của lựa chọn này nằm sát nhưng vẫn thấp hơn ngưỡng dưới của đề. Hãy viết phép nhân lặp lại cho từng loại rồi so hai điều kiện.","en":"This lock's total codes fall just below the lower limit. Write out the repeated multiplication for each lock and check both limits."}},
            {"vi":"Khoá C","en":"Lock C","loi":{"vi":"Đừng nhân hai số với nhau như phép nhân thông thường. Hãy tính đúng luỹ thừa số mã rồi kiểm tra xem có vượt quá 100 không.","en":"Do not simply multiply the two numbers together. Compute the actual power for the number of codes and check whether it stays under 100."}},
            {"vi":"Khoá D","en":"Lock D","loi":{"vi":"Chú ý phân biệt đâu là cơ số và đâu là số mũ khi tính số mã. Hãy thử tính lại với từng ô có đúng số lựa chọn như nhau.","en":"Be careful which number is the base and which is the exponent. Recalculate using the number of choices per slot."}}],
          {"vi":"Số mã của từng khoá là: Khoá A có 4³ = 64 mã, Khoá B có 7² = 49 mã, Khoá C có 5³ = 125 mã, Khoá D có 2⁵ = 32 mã. Chỉ Khoá A nằm giữa 50 và 100.","en":"Code counts: Lock A has 4³ = 64, Lock B has 7² = 49, Lock C has 5³ = 125, and Lock D has 2⁵ = 32. Only Lock A is between 50 and 100."},
          {"loai":"bang","cot":[{"vi":"Khoá","en":"Lock"},{"vi":"Số ô","en":"Slots"},{"vi":"Chữ số","en":"Digits"}],"hang":[[{"vi":"Khoá A","en":"Lock A"},"3","4"],[{"vi":"Khoá B","en":"Lock B"},"2","7"],[{"vi":"Khoá C","en":"Lock C"},"3","5"],[{"vi":"Khoá D","en":"Lock D"},"5","2"]],"alt":{"vi":"Bảng bốn loại khoá: Khoá A 3 ô chọn 4 chữ số, Khoá B 2 ô chọn 7 chữ số, Khoá C 3 ô chọn 5 chữ số, Khoá D 5 ô chọn 2 chữ số.","en":"Table of four locks: Lock A 3 slots with 4 digits, Lock B 2 slots with 7 digits, Lock C 3 slots with 5 digits, Lock D 5 slots with 2 digits."}}),
        q("m6-pw-rules-tt3", "m6-powers", 0,
          {"vi":"Trong một trò chơi xếp tháp số, số tầng n thoả mãn phép chia luỹ thừa 5ⁿ : 5³ = 5⁴. Tháp số đó có mấy tầng?","en":"In a number-tower game, the number of levels n satisfies 5ⁿ : 5³ = 5⁴. How many levels does the tower have?"},
          {"vi":"7 tầng","en":"7 levels"},
          [{"vi":"1 tầng","en":"1 level","loi":{"vi":"Cách này tính hiệu hai số mũ thay vì tìm số mũ ban đầu trước khi chia. Hãy thay số vừa chọn vào phép tính để thử lại.","en":"This takes the difference of the exponents instead of finding the starting exponent. Plug your choice back into the equation to test it."}},
            {"vi":"12 tầng","en":"12 levels","loi":{"vi":"Cách này lấy tích hai số mũ đã cho. Hãy nhớ quy tắc chia hai luỹ thừa cùng cơ số rồi thử lại với một số nhỏ hơn.","en":"This multiplies the two given exponents. Recall the rule for dividing same-base powers and test with a smaller example."}},
            {"vi":"5 tầng","en":"5 levels","loi":{"vi":"Số 5 là cơ số chứ không phải số mũ cần tìm. Hãy thay số tầng vừa chọn vào biểu thức chia luỹ thừa xem hai vế có bằng nhau không.","en":"5 is the base, not the missing exponent. Substitute your chosen number back into the power division to see if both sides match."}}],
          {"vi":"Khi chia hai luỹ thừa cùng cơ số 5, ta trừ số mũ: n − 3 = 4 nên n = 7. Thử lại: 5⁷ : 5³ = 5⁴.","en":"Dividing powers with base 5 subtracts exponents: n − 3 = 4, so n = 7. Check: 5⁷ : 5³ = 5⁴."}),
        q("m6-pw-rules-tt4", "m6-powers", 2,
          {"vi":"Khi tính giá trị biểu thức 72 − 12 : 2² + 5, Lan làm theo ba bước trong sơ đồ dưới đây. Lan sai ở bước nào?","en":"To evaluate 72 − 12 : 2² + 5, Lan follows the three steps in the diagram below. Which step is wrong?"},
          {"vi":"Bước 1 vì làm phép trừ trước khi tính luỹ thừa và chia","en":"Step 1 because subtraction was done before powers and division"},
          [{"vi":"Bước 2 vì giá trị của 2² phải tính ra khác 4","en":"Step 2 because 2² should not evaluate to 4","loi":{"vi":"Hãy viết 2² thành phép nhân lặp lại để tự kiểm tra, đồng thời rà lại thứ tự ưu tiên các phép tính ngay từ biểu thức đầu.","en":"Write 2² as repeated multiplication to check its value, and review the order of operations from the very start."}},
            {"vi":"Bước 3 vì phải làm phép cộng trước rồi mới tới phép chia","en":"Step 3 because addition should come before division","loi":{"vi":"Hãy tự tính lại biểu thức gốc trên giấy theo đúng thứ tự ngoặc, luỹ thừa, nhân chia, cộng trừ rồi so với từng khung.","en":"Work out the original expression on paper using the proper order of operations, then compare each box."}},
            {"vi":"Không sai bước nào vì luôn tính lần lượt từ trái sang phải","en":"No step is wrong because expressions always go left to right","loi":{"vi":"Chỉ các phép tính cùng mức mới làm từ trái sang phải. Hãy tự giải lại biểu thức gốc trên giấy để đối chiếu kết quả.","en":"Left-to-right applies only to operations of the same priority. Solve the original expression on paper and compare."}}],
          {"vi":"Biểu thức không có ngoặc phải tính luỹ thừa trước, rồi chia, cuối cùng cộng trừ: 72 − 12 : 4 + 5 = 72 − 3 + 5 = 74. Lan sai ngay ở bước 1.","en":"Without brackets, evaluate powers first, then division, then subtraction and addition: 72 − 12 : 4 + 5 = 72 − 3 + 5 = 74. Lan erred at Step 1."},
          {"loai":"day","o":[{"vi":"Bước 1: 60 : 2² + 5","en":"Step 1: 60 : 2² + 5"},{"vi":"Bước 2: 60 : 4 + 5","en":"Step 2: 60 : 4 + 5"},{"vi":"Bước 3: 15 + 5 = 20","en":"Step 3: 15 + 5 = 20"}],"alt":{"vi":"Sơ đồ ba bước tính 72 − 12 : 2² + 5: Bước 1 viết 60 : 2² + 5, Bước 2 viết 60 : 4 + 5, Bước 3 viết 15 + 5 = 20.","en":"Three steps for 72 − 12 : 2² + 5: Step 1 writes 60 : 2² + 5, Step 2 writes 60 : 4 + 5, Step 3 writes 15 + 5 = 20."}}),
        q("m6-pw-apply-tt3", "m6-powers", 2,
          {"vi":"Biểu đồ ghi số sách dự trữ ở thư viện bốn quận (giả sử), đơn vị là 10⁴ cuốn. Thư viện nào đang có đúng 80 000 cuốn sách?","en":"The chart shows reserve books in four district libraries in units of 10⁴ books. Which library holds exactly 80 000 books?"},
          {"vi":"Quận 4","en":"Dist. 4"},
          [{"vi":"Quận 1","en":"Dist. 1","loi":{"vi":"Có thể nhầm giữa số chữ số 0 của 10⁴ với số đứng trước luỹ thừa. Hãy viết 80 000 thành tích của một số với 10⁴.","en":"The number of zeros in 10⁴ may have been mixed up with the leading digit. Rewrite 80 000 as a number times 10⁴."}},
            {"vi":"Quận 2","en":"Dist. 2","loi":{"vi":"Hãy đổi 10⁴ ra số tự nhiên rồi kiểm tra xem giá trị của quận này tương ứng với mấy chục nghìn cuốn sách.","en":"Convert 10⁴ into a standard number and check how many ten-thousands this district represents."}},
            {"vi":"Quận 3","en":"Dist. 3","loi":{"vi":"Giá trị của quận này ứng với một trăm nghìn cuốn sách. Hãy đối chiếu lại từng mức chiều cao trên biểu đồ với 80 000.","en":"This district corresponds to one hundred thousand books. Re-check each bar height against 80 000."}}],
          {"vi":"Ta có 10⁴ = 10 000, nên 80 000 = 8 · 10⁴. Trên biểu đồ, quận có chiều cao bằng 8 là Quận 4.","en":"Since 10⁴ = 10 000, 80 000 = 8 · 10⁴. On the chart, the bar at height 8 is Dist. 4."},
          {"loai":"cot","donVi":{"vi":"10⁴ cuốn","en":"10⁴ books"},"vach":2,"cot":[{"nhan":{"vi":"Quận 1","en":"Dist. 1"},"so":4},{"nhan":{"vi":"Quận 2","en":"Dist. 2"},"so":6},{"nhan":{"vi":"Quận 3","en":"Dist. 3"},"so":10},{"nhan":{"vi":"Quận 4","en":"Dist. 4"},"so":8}],"alt":{"vi":"Biểu đồ cột số sách (đơn vị 10⁴ cuốn): Quận 1 là 4, Quận 2 là 6, Quận 3 là 10, Quận 4 là 8.","en":"Bar chart of books (in 10⁴ books): Dist. 1 is 4, Dist. 2 is 6, Dist. 3 is 10, Dist. 4 is 8."}}),
        q("m6-pw-apply-tt4", "m6-powers", 0,
          {"vi":"Một khu rừng trồng khoảng 3 · 10⁵ cây xanh (giả sử). Nam nói số này có 6 chữ số nên lớn hơn 1 000 000. Nhận xét nào đúng?","en":"A forest has about 3 · 10⁵ trees. Nam says this number has 6 digits, so it is greater than 1 000 000. Which comment is correct?"},
          {"vi":"Nam sai vì 3 · 10⁵ bằng 300 000, nhỏ hơn 1 000 000","en":"Nam is wrong because 3 · 10⁵ equals 300 000, less than 1 000 000"},
          [{"vi":"Nam đúng vì mọi số có 6 chữ số đều lớn hơn một triệu","en":"Nam is right because every 6-digit number is greater than one million","loi":{"vi":"Hãy đếm kĩ xem số 1 000 000 có tất cả bao nhiêu chữ số rồi so sánh với số chữ số của 3 · 10⁵.","en":"Count carefully how many digits 1 000 000 has, then compare with the digit count of 3 · 10⁵."}},
            {"vi":"Nam sai vì 3 · 10⁵ chỉ bằng 30 000 nên có 5 chữ số","en":"Nam is wrong because 3 · 10⁵ equals only 30 000 with 5 digits","loi":{"vi":"Hãy kiểm tra lại quy tắc viết luỹ thừa của 10: số mũ 5 ứng với bao nhiêu chữ số 0 đứng sau chữ số 1?","en":"Check the rule for powers of 10: how many zeros follow 1 when the exponent is 5?"}},
            {"vi":"Nam đúng vì 3 · 10⁵ bằng 3 000 000 nên lớn hơn một triệu","en":"Nam is right because 3 · 10⁵ equals 3 000 000, above one million","loi":{"vi":"3 000 000 có tới 6 chữ số 0. Hãy đối chiếu số chữ số 0 với số mũ của 10 trong đề bài.","en":"3 000 000 has 6 zeros. Match the number of zeros with the exponent of 10 given in the problem."}}],
          {"vi":"10⁵ có 5 chữ số 0 nên 3 · 10⁵ = 300 000 (6 chữ số). Trong khi đó 1 000 000 = 10⁶ có 7 chữ số, nên 300 000 nhỏ hơn 1 000 000.","en":"10⁵ has 5 zeros, so 3 · 10⁵ = 300 000 (6 digits). Meanwhile 1 000 000 = 10⁶ has 7 digits, so 300 000 is smaller."}),
        q("m6-dv-rules-tt3", "m6-divisibility", 3,
          {"vi":"Mã một kiện hàng gồm bốn chữ số có dạng 4a50, biết mã này chia hết cho 9 và chữ số a lớn hơn 5. Chữ số a là số nào?","en":"A four-digit parcel code has the form 4a50. It is divisible by 9 and the digit a is greater than 5. What is the digit a?"},
          {"vi":"Chữ số 9","en":"Digit 9"},
          [{"vi":"Chữ số 0","en":"Digit 0","loi":{"vi":"Thay số này vào thì mã chia hết cho 9, nhưng hãy kiểm tra lại xem chữ số vừa chọn đã thoả mãn hết các điều kiện của đề chưa.","en":"This digit makes the code divisible by 9, but check whether it meets every condition stated in the problem."}},
            {"vi":"Chữ số 6","en":"Digit 6","loi":{"vi":"Cách này cho tổng các chữ số chia hết cho 3 nhưng chưa chắc chia hết cho 9. Hãy thử thay trực tiếp vào mã rồi kiểm tra.","en":"This gives a digit sum divisible by 3, not necessarily by 9. Plug it into the code and test divisibility by 9."}},
            {"vi":"Chữ số 8","en":"Digit 8","loi":{"vi":"Hãy cộng tất cả các chữ số của mã khi thay chữ số này vào xem tổng thu được có chia hết cho 9 không.","en":"Find the sum of all four digits using this choice and check whether the result is divisible by 9."}}],
          {"vi":"Tổng các chữ số là 4 + a + 5 + 0 = 9 + a. Để chia hết cho 9 thì a là 0 hoặc 9. Vì a lớn hơn 5 nên a = 9.","en":"The digit sum is 4 + a + 5 + 0 = 9 + a. For divisibility by 9, a is 0 or 9. Since a is greater than 5, a = 9."}),
        q("m6-dv-rules-tt4", "m6-divisibility", 1,
          {"vi":"Bảng ghi số thứ tự bốn chiếc vé gửi xe (giả sử). Vé may mắn có số chia hết cho cả 3 và 5 nhưng không chia hết cho 2. Đó là vé nào?","en":"The table lists four parking ticket numbers. The winning ticket is divisible by both 3 and 5, but not by 2. Which ticket wins?"},
          {"vi":"Vé D","en":"Ticket D"},
          [{"vi":"Vé A","en":"Ticket A","loi":{"vi":"Số này chia hết cho 5 và là số lẻ, nhưng hãy kiểm tra thêm dấu hiệu chia hết cho 3 bằng cách xét tổng các chữ số.","en":"This number is odd and divisible by 5, so check the divisibility rule for 3 using the sum of its digits."}},
            {"vi":"Vé B","en":"Ticket B","loi":{"vi":"Số này chia hết cho cả 3 và 5, nhưng hãy kiểm tra lại điều kiện cuối cùng của đề về số chẵn và số lẻ.","en":"This number is divisible by both 3 and 5, so re-check the final condition about even and odd numbers."}},
            {"vi":"Vé C","en":"Ticket C","loi":{"vi":"Số này chia hết cho 3, nhưng hãy nhìn chữ số tận cùng xem nó có chia hết cho 5 và không chia hết cho 2 hay không.","en":"This number is divisible by 3, so inspect its last digit to see whether it meets the rules for 5 and 2."}}],
          {"vi":"Vé A (tổng 11) không chia hết cho 3; Vé B chẵn nên chia hết cho 2; Vé C không chia hết cho 5; Vé D tận cùng 5 (lẻ, chia hết cho 5) và tổng chữ số 18 chia hết cho 3.","en":"Ticket A (sum 11) fails 3; Ticket B is even; Ticket C fails 5; Ticket D ends in 5 (odd, divisible by 5) and has digit sum 18 (divisible by 3)."},
          {"loai":"bang","cot":[{"vi":"Vé","en":"Ticket"},{"vi":"Số thứ tự","en":"Number"}],"hang":[[{"vi":"Vé A","en":"Ticket A"},"1 325"],[{"vi":"Vé B","en":"Ticket B"},"2 430"],[{"vi":"Vé C","en":"Ticket C"},"3 516"],[{"vi":"Vé D","en":"Ticket D"},"4 185"]],"alt":{"vi":"Bảng bốn vé gửi xe: Vé A số 1 325, Vé B số 2 430, Vé C số 3 516, Vé D số 4 185.","en":"Table of four tickets: Ticket A is 1 325, Ticket B is 2 430, Ticket C is 3 516, Ticket D is 4 185."}}),
        q("m6-dv-prop-tt3", "m6-divisibility", 1,
          {"vi":"Hai thùng cam có tổng số quả chia hết cho 6. Biết thùng thứ nhất có 32 quả. Thùng thứ hai có thể có bao nhiêu quả?","en":"Two crates of oranges have a combined total divisible by 6. The first crate has 32 oranges. How many oranges could be in the second crate?"},
          {"vi":"28 quả","en":"28 oranges"},
          [{"vi":"30 quả","en":"30 oranges","loi":{"vi":"Số này tự nó chia hết cho 6, nhưng thùng thứ nhất không chia hết cho 6. Hãy thử ghép cả hai thùng rồi kiểm tra phép chia.","en":"This number alone is divisible by 6, while the first crate is not. Combine both crates and test the total."}},
            {"vi":"26 quả","en":"26 oranges","loi":{"vi":"Thử tìm phần dư của từng thùng khi chia cho 6 rồi xem hai phần dư ghép lại đã đủ một nhóm 6 hay chưa.","en":"Check the remainder of each crate when divided by 6 and see whether the two remainders combine into a full group of 6."}},
            {"vi":"24 quả","en":"24 oranges","loi":{"vi":"Khi một số hạng chia hết cho 6 và số hạng kia không chia hết cho 6 thì tổng sẽ thế nào? Hãy thử cộng lại để kiểm chứng.","en":"When one addend is divisible by 6 and the other is not, what happens to the sum? Add them to verify."}}],
          {"vi":"Ta có 32 chia 6 dư 2, nên số cam thùng hai chia 6 phải dư 4 để ghép vừa đủ nhóm 6. Trong các lựa chọn chỉ có 28 (32 + 28 = 60 chia hết cho 6).","en":"32 leaves remainder 2 when divided by 6, so the second crate must leave remainder 4. Only 28 works, giving 32 + 28 = 60."}),
        q("m6-dv-prop-tt4", "m6-divisibility", 3,
          {"vi":"An nói tổng 18 · 7 + 27 · 5 chắc chắn chia hết cho 9 mà không cần tính kết quả, còn Bình bảo phải nhân hết rồi cộng mới biết. Nhận xét nào đúng?","en":"An says 18 · 7 + 27 · 5 is definitely divisible by 9 without computing it, while Binh says you must multiply and add first. Who is right?"},
          {"vi":"An đúng vì mỗi tích đều có một thừa số chia hết cho 9","en":"An is right because each product has a factor divisible by 9"},
          [{"vi":"Bình đúng vì 7 và 5 đều không chia hết cho 9","en":"Binh is right because neither 7 nor 5 is divisible by 9","loi":{"vi":"Một tích chỉ cần có một thừa số chia hết cho 9 là đủ để cả tích chia hết cho 9. Hãy kiểm tra lại tất cả các thừa số.","en":"A product needs only one factor divisible by 9 for the whole product to be divisible by 9. Re-check all factors."}},
            {"vi":"Bình đúng vì dấu cộng làm mất tính chất chia hết của tích","en":"Binh is right because addition breaks the divisibility of products","loi":{"vi":"Hãy nhớ lại tính chất chia hết của một tổng khi tất cả các số hạng đều cùng chia hết cho một số.","en":"Recall the divisibility property of a sum when every addend is divisible by the same number."}},
            {"vi":"An đúng nhưng tổng này chỉ chia hết cho 3, không chia hết cho 9","en":"An is right, yet the sum is divisible only by 3, not 9","loi":{"vi":"Hãy kiểm tra xem 18 và 27 có cùng chia hết cho 9 không bằng cách thử với hai tích nhỏ hơn tương tự.","en":"Check whether both 18 and 27 are divisible by 9, or test the idea with two smaller similar products."}}],
          {"vi":"Vì 18 chia hết cho 9 nên 18 · 7 chia hết cho 9; vì 27 chia hết cho 9 nên 27 · 5 chia hết cho 9. Do đó tổng của chúng chắc chắn chia hết cho 9.","en":"Since 18 and 27 are both divisible by 9, both products are divisible by 9, so their sum is guaranteed to be divisible by 9."}),
        q("m6-dv-apply-tt3", "m6-divisibility", 0,
          {"vi":"Cô phụ trách xếp một số quyển vở (nhiều hơn 40 và ít hơn 50 quyển) vào các chồng đều 8 quyển thì thừa 3 quyển. Ban đầu có bao nhiêu quyển vở?","en":"A teacher stacks some notebooks (more than 40 and fewer than 50) into equal piles of 8 and has 3 left over. How many notebooks were there?"},
          {"vi":"43 quyển vở","en":"43 notebooks"},
          [{"vi":"45 quyển vở","en":"45 notebooks","loi":{"vi":"Cách này bớt đi 3 từ một bội của 8 thay vì cộng phần thừa vào. Hãy thử xếp số vở này thành từng chồng 8 quyển để kiểm tra số dư.","en":"This subtracts 3 from a multiple of 8 instead of adding the leftover. Test stacking this amount into piles of 8 to check the remainder."}},
            {"vi":"48 quyển vở","en":"48 notebooks","loi":{"vi":"Số này xếp vừa khít các chồng 8 quyển mà không thừa quyển nào. Hãy đọc lại xem đề bài cho thừa mấy quyển.","en":"This stacks evenly into piles of 8 with none left over. Re-read how many notebooks remain leftover."}},
            {"vi":"41 quyển vở","en":"41 notebooks","loi":{"vi":"Thử chia số vừa chọn cho 8 xem còn thừa mấy quyển rồi đối chiếu lại với điều kiện trong đề bài.","en":"Test dividing your chosen number by 8 to see the remainder and compare with the problem."}}],
          {"vi":"Bội của 8 nằm từ 40 đến 48 gồm 40 và 48. Thêm 3 quyển thừa: 40 + 3 = 43 (nằm giữa 40 và 50), còn 48 + 3 = 51 vượt quá 50. Vậy có 43 quyển.","en":"Multiples of 8 nearby are 40 and 48. Adding 3 leftovers gives 43 (between 40 and 50), while 51 exceeds 50. So there are 43 notebooks."}),
        q("m6-dv-apply-tt4", "m6-divisibility", 2,
          {"vi":"Biểu đồ tranh ghi số hộp sữa bốn lớp quyên góp (giả sử). Lớp nào có thể chia đều số sữa thành các túi 3 hộp và cũng chia đều được thành các túi 5 hộp?","en":"The pictograph shows milk cartons donated by four classes. Which class can pack all its cartons evenly into bags of 3 and also evenly into bags of 5?"},
          {"vi":"Lớp 6B","en":"Class 6B"},
          [{"vi":"Lớp 6A","en":"Class 6A","loi":{"vi":"Đừng chỉ nhìn phần số hình mà quên đổi ra tổng số hộp sữa thật. Hãy tính đủ số hộp của từng lớp rồi kiểm tra cả hai điều kiện.","en":"Do not judge by the symbol count without converting to actual cartons. Find each class's total cartons and test both conditions."}},
            {"vi":"Lớp 6C","en":"Class 6C","loi":{"vi":"Số hộp của lớp này chia đều được vào túi 3 hộp, nhưng hãy kiểm tra xem chia thành túi 5 hộp có bị lẻ không.","en":"This class packs evenly into bags of 3, so check whether bags of 5 leave any cartons over."}},
            {"vi":"Lớp 6D","en":"Class 6D","loi":{"vi":"Lớp này thoả mãn một trong hai cách đóng túi nhưng chưa thoả mãn cách kia. Hãy đổi số hình sang số hộp thật rồi rà lại cả bốn lớp.","en":"This class fits one bag size but not the other. Convert every row into actual cartons and check all four classes."}}],
          {"vi":"Mỗi hình là 4 hộp: 6A có 22 hộp, 6B có 30 hộp, 6C có 24 hộp, 6D có 18 hộp. Chỉ số 30 vừa chia hết cho 3 vừa chia hết cho 5 nên chọn Lớp 6B.","en":"Each symbol equals 4 cartons: 6A has 22, 6B has 30, 6C has 24, 6D has 18. Only 30 is divisible by both 3 and 5, so Class 6B."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"hộp sữa","en":"cartons"},"hang":[{"nhan":{"vi":"Lớp 6A","en":"Class 6A"},"soHinh":5.5},{"nhan":{"vi":"Lớp 6B","en":"Class 6B"},"soHinh":7.5},{"nhan":{"vi":"Lớp 6C","en":"Class 6C"},"soHinh":6},{"nhan":{"vi":"Lớp 6D","en":"Class 6D"},"soHinh":4.5}],"alt":{"vi":"Biểu đồ tranh số hộp sữa, mỗi hình bằng 4 hộp: Lớp 6A có 5,5 hình, Lớp 6B có 7,5 hình, Lớp 6C có 6 hình, Lớp 6D có 4,5 hình.","en":"Pictograph of milk cartons, each symbol equals 4: Class 6A has 5.5, Class 6B has 7.5, Class 6C has 6, Class 6D has 4.5."}})
      ]
    },
    {
      id: "toan6-hb-nguyen-to-uoc-boi", title: {"vi":"Toán 6 · Hai bước: số nguyên tố, ước và bội chung","en":"Maths 6 · Two steps: primes, common divisors and multiples"}, goal: GOAL,
      levels: [
        lv("m6-pr-def", "Nhận ra số nguyên tố và hợp số", "Recognising prime and composite numbers"),
        lv("m6-pr-factor", "Phân tích ra thừa số nguyên tố", "Prime factorisation"),
        lv("m6-pr-apply", "Dùng số nguyên tố vào xếp hình, mật mã", "Primes in rectangles and codes"),
        lv("m6-gl-gcd", "Tìm ước chung và ƯCLN", "Common divisors and the GCD"),
        lv("m6-gl-lcm", "Tìm bội chung và BCNN", "Common multiples and the LCM"),
        lv("m6-gl-apply", "Chọn ƯCLN hay BCNN cho bài toán thật", "Choosing the GCD or the LCM")
      ],
      questions: [
        q("m6-pr-def-tt3", "m6-primes", 2,
          {"vi":"Tổng của hai số nguyên tố là 39. Số nguyên tố lớn hơn trong hai số đó là bao nhiêu?","en":"The sum of two prime numbers is 39. What is the larger of the two primes?"},
          {"vi":"37","en":"37"},
          [{"vi":"38","en":"38","loi":{"vi":"Cách này coi số 1 là số nguyên tố, đồng thời số vừa chọn lại là số chẵn lớn hơn 2. Hãy nhớ lại số nguyên tố chẵn duy nhất.","en":"This treats 1 as prime, and your choice is an even number above 2. Recall the only even prime number."}},
            {"vi":"36","en":"36","loi":{"vi":"Nếu chọn số này thì cả hai số cộng lại bằng 39, nhưng hãy đếm ước của số vừa chọn xem nó là số nguyên tố hay hợp số.","en":"This pairs with 3 to make 39, but count the divisors of your chosen number to check if it is prime or composite."}},
            {"vi":"34","en":"34","loi":{"vi":"Hai số nguyên tố lẻ cộng lại luôn ra số chẵn. Để tổng là một số lẻ thì một trong hai số nguyên tố bắt buộc phải là số nào?","en":"Two odd primes always add up to an even sum. For an odd sum, what must one of the two primes be?"}}],
          {"vi":"Vì 39 là số lẻ nên trong hai số nguyên tố phải có một số chẵn, đó là số 2. Số nguyên tố còn lại là 39 − 2 = 37.","en":"Since 39 is odd, one of the two primes must be even, which is 2. The other prime is 39 − 2 = 37."}),
        q("m6-pr-def-tt4", "m6-primes", 0,
          {"vi":"Khang nói mọi số tự nhiên lớn hơn 10 và tận cùng bằng chữ số 1 đều là số nguyên tố. Chọn một số để chứng tỏ Khang nói chưa đúng?","en":"Khang claims every natural number greater than 10 ending in 1 is prime. Which number disproves Khang's claim?"},
          {"vi":"51","en":"51"},
          [{"vi":"31","en":"31","loi":{"vi":"Số này chỉ có hai ước là 1 và chính nó, nên Khang nói đúng với số này. Thử tìm một số tách được thành tích hai số lớn hơn 1.","en":"This number has only two divisors, so Khang is right about it. Look for a number that splits into two factors above 1."}},
            {"vi":"41","en":"41","loi":{"vi":"Số này không chia hết cho 2, 3, 5 hay 7 nên là số nguyên tố. Hãy tìm một số tận cùng là 1 nhưng có thêm ước khác.","en":"This number is prime and has no extra divisors. Look for a number ending in 1 that has another factor."}},
            {"vi":"61","en":"61","loi":{"vi":"Số này là số nguyên tố nên chưa bác bỏ được lời Khang. Thử chia từng số cho vài số nguyên tố nhỏ.","en":"This number is prime, so it does not disprove Khang. Divide each option by a few small primes."}}],
          {"vi":"Số 51 lớn hơn 10, tận cùng là 1, nhưng có tổng chữ số 5 + 1 = 6 chia hết cho 3 (51 = 3 · 17) nên 51 là hợp số, chứng tỏ Khang sai.","en":"51 is above 10 and ends in 1, yet 5 + 1 = 6 is divisible by 3 (51 = 3 · 17), so 51 is composite and disproves Khang."}),
        q("m6-pr-factor-tt3", "m6-primes", 3,
          {"vi":"Khi phân tích số 156 ra thừa số nguyên tố, ta viết được 156 = 2² · 3 · p với p là một số nguyên tố. Thừa số p là số nào?","en":"The prime factorisation of 156 is written as 156 = 2² · 3 · p, where p is a prime number. What is p?"},
          {"vi":"13","en":"13"},
          [{"vi":"26","en":"26","loi":{"vi":"Số này là hợp số và còn thừa một thừa số 2 vì chưa tính đúng giá trị của 2². Hãy thử nhân lại cả ba thừa số để kiểm tra.","en":"This choice is composite and comes from missing one factor of 2 in 2². Multiply all factors back together to check."}},
            {"vi":"39","en":"39","loi":{"vi":"Số này mới bỏ qua thừa số 3 ở phía trước và vẫn còn tách được tiếp. Hãy thay p vừa chọn vào tích rồi so với 156.","en":"This omits the factor of 3 and is still composite. Plug this value of p back into the product and compare with 156."}},
            {"vi":"52","en":"52","loi":{"vi":"Số này mới chỉ tách riêng một thừa số nguyên tố và vẫn là hợp số. Hãy tính giá trị phần tích đã biết trước rồi đối chiếu với 156.","en":"This leaves out part of the known factors and is composite. Evaluate the known product first, then compare with 156."}}],
          {"vi":"Ta có 2² · 3 = 4 · 3 = 12. Do đó p = 156 : 12 = 13, là số nguyên tố. Thử lại: 4 · 3 · 13 = 156.","en":"We have 2² · 3 = 12, so p = 156 : 12 = 13, which is prime. Check: 4 · 3 · 13 = 156."}),
        q("m6-pr-factor-tt4", "m6-primes", 1,
          {"vi":"Phân tích số 180 ra thừa số nguyên tố, Bình làm theo ba bước trong sơ đồ dưới đây. Bình sai ở bước nào?","en":"To prime-factor 180, Binh follows the three steps in the diagram below. Which step is wrong?"},
          {"vi":"Bước 2 vì tích 2² · 3 chỉ bằng 12, không bằng 18","en":"Step 2 because 2² · 3 equals 12, not 18"},
          [{"vi":"Bước 1 vì không được tách 180 thành tích hai hợp số","en":"Step 1 because 180 cannot be split into two composite numbers","loi":{"vi":"Tách thành hai hợp số ở lượt đầu vẫn hợp lệ miễn là tách tiếp tới số nguyên tố. Hãy tính nhẩm giá trị từng vế ở mỗi khung.","en":"Splitting into two composite numbers first is fine as long as you keep factoring. Check the numerical value of each equality."}},
            {"vi":"Bước 3 vì tích cuối không được chứa thừa số 5","en":"Step 3 because the final product should not contain 5","loi":{"vi":"Thừa số 5 lấy từ cách tách 10 = 2 · 5. Hãy tự nhân lại từng biểu thức trong sơ đồ để phát hiện chỗ hai vế không bằng nhau.","en":"The factor 5 comes from 10 = 2 · 5. Multiply out each expression in the diagram to find where both sides disagree."}},
            {"vi":"Không sai bước nào vì mọi thừa số cuối đều là số nguyên tố","en":"No step is wrong because every final factor is a prime number","loi":{"vi":"Mọi thừa số đều nguyên tố chưa đủ đảm bảo kết quả đúng. Hãy nhân ngược kết quả cuối cùng lại xem có đúng bằng 180 không.","en":"Having all prime factors is not enough on its own. Multiply the final product back together to see if it equals 180."}}],
          {"vi":"Ta có 18 = 2 · 3², còn 2² · 3 chỉ bằng 12 nên Bình sai ở bước 2. Kết quả đúng là 180 = 2² · 3² · 5.","en":"Since 18 = 2 · 3² while 2² · 3 is only 12, Binh erred at Step 2. The true factorisation is 180 = 2² · 3² · 5."},
          {"loai":"day","o":[{"vi":"Bước 1: 180 = 18 · 10","en":"Step 1: 180 = 18 · 10"},{"vi":"Bước 2: 18 = 2² · 3","en":"Step 2: 18 = 2² · 3"},{"vi":"Bước 3: 180 = 2³·3·5","en":"Step 3: 180 = 2³·3·5"}],"alt":{"vi":"Sơ đồ ba bước phân tích 180: Bước 1 viết 180 = 18 · 10, Bước 2 tách 18 = 2² · 3, Bước 3 ghép 180 = 2³ · 3 · 5.","en":"Three steps for 180: Step 1 writes 180 = 18 · 10, Step 2 splits 18 = 2² · 3, Step 3 combines 180 = 2³ · 3 · 5."}}),
        q("m6-pr-apply-tt3", "m6-primes", 1,
          {"vi":"Một xưởng đóng hết 105 chiếc bánh vào các hộp giống nhau sao cho số bánh mỗi hộp là ước nguyên tố của 105 và lớn hơn 4. Nếu chọn số bánh mỗi hộp lớn nhất, xưởng đóng được mấy hộp?","en":"A bakery packs 105 cakes into identical boxes where each box holds a prime divisor of 105 greater than 4. Using the largest such box size, how many boxes are made?"},
          {"vi":"15 hộp bánh","en":"15 boxes"},
          [{"vi":"21 hộp bánh","en":"21 boxes","loi":{"vi":"Kết quả này ứng với một ước nguyên tố nhỏ hơn của 105. Hãy phân tích 105 ra thừa số nguyên tố rồi chọn đúng số bánh lớn nhất mỗi hộp.","en":"This uses a smaller prime divisor of 105. Prime-factor 105 and choose the largest valid box size."}},
            {"vi":"35 hộp bánh","en":"35 boxes","loi":{"vi":"Cách này dùng ước nguyên tố nhỏ hơn 4 nên chưa đúng yêu cầu của đề. Hãy kiểm tra tất cả các thừa số nguyên tố của 105.","en":"This uses a prime divisor below 4, missing the condition. Check all prime factors of 105."}},
            {"vi":"7 hộp bánh","en":"7 boxes","loi":{"vi":"Con số này là số bánh trong mỗi hộp chứ chưa phải tổng số hộp đóng được. Hãy thử nhân lại số hộp với số bánh mỗi hộp.","en":"That number is the cakes per box rather than the total number of boxes. Multiply boxes by cakes per box to check."}}],
          {"vi":"Phân tích 105 = 3 · 5 · 7. Các ước nguyên tố lớn hơn 4 là 5 và 7; lớn nhất là 7 bánh mỗi hộp. Số hộp là 105 : 7 = 15 hộp.","en":"Factor 105 = 3 · 5 · 7. Prime divisors above 4 are 5 and 7; the largest is 7 cakes per box, giving 105 : 7 = 15 boxes."}),
        q("m6-pr-apply-tt4", "m6-primes", 3,
          {"vi":"Phòng họp có 91 ghế. Lan nói: “91 là số nguyên tố nên không xếp được thành nhiều hàng đều nhau, mỗi hàng nhiều hơn 1 ghế.” Nhận xét nào đúng?","en":"A meeting room has 91 chairs. Lan says, “91 is prime, so they cannot form several equal rows with more than 1 chair each.” Which comment is right?"},
          {"vi":"Lan sai, xếp được 7 hàng, mỗi hàng 13 ghế","en":"Lan is wrong; 7 rows of 13 chairs work"},
          [{"vi":"Lan đúng, vì 91 không chia hết cho 2, 3 và 5","en":"Lan is right, because 91 is not divisible by 2, 3 or 5","loi":{"vi":"Ba phép thử này đúng nhưng chưa đủ. Thử chia tiếp cho các số nguyên tố sau đó.","en":"These three checks are true but not enough. Keep testing the next primes."}},
            {"vi":"Lan sai, xếp được 3 hàng, mỗi hàng 31 ghế","en":"Lan is wrong; 3 rows of 31 chairs work","loi":{"vi":"Thử nhân số hàng với số ghế mỗi hàng rồi so với số ghế trong phòng.","en":"Multiply the rows by the chairs per row and compare with the room."}},
            {"vi":"Lan đúng, vì 91 có chữ số tận cùng là 1","en":"Lan is right, because 91 ends in 1","loi":{"vi":"Thử xét số 21: số này cũng tận cùng là 1, nó có phải số nguyên tố không?","en":"Take 21: it also ends in 1. Is it prime?"}}],
          {"vi":"Ta có 91 = 7 · 13 nên 91 là hợp số. Xếp được 7 hàng, mỗi hàng 13 ghế.","en":"Since 91 = 7 · 13, it is composite. The chairs form 7 rows of 13."}),
        q("m6-gl-gcd-tt3", "m6-gcd-lcm", 0,
          {"vi":"Biết ƯCLN(a, 36) = 12 và a là số tự nhiên nằm giữa 20 và 30. Số a bằng bao nhiêu?","en":"Given GCD(a, 36) = 12 and a is a natural number between 20 and 30, what is a?"},
          {"vi":"24","en":"24"},
          [{"vi":"28","en":"28","loi":{"vi":"Thử viết các ước của số này và của 36, rồi tìm ước chung lớn nhất của chúng.","en":"List the divisors of this number and of 36, then find their greatest common divisor."}},
            {"vi":"26","en":"26","loi":{"vi":"Thử chia số này cho 12 xem có hết không. Một ước chung phải là ước của cả hai số.","en":"Divide this number by 12. A common divisor must divide both numbers."}},
            {"vi":"21","en":"21","loi":{"vi":"Số này có chung ước 3 với 36, nhưng 3 chưa phải 12. Thử tìm ước chung lớn nhất của hai số.","en":"This shares the divisor 3 with 36, but 3 is not 12. Find the greatest one they share."}}],
          {"vi":"Vì ƯCLN(a, 36) = 12 nên a phải chia hết cho 12. Giữa 20 và 30 chỉ có 24 chia hết cho 12, và ƯCLN(24, 36) = 12.","en":"Since GCD(a, 36) = 12, a must be a multiple of 12. Between 20 and 30 only 24 works, and GCD(24, 36) = 12."}),
        q("m6-gl-gcd-tt4", "m6-gcd-lcm", 2,
          {"vi":"Hai sợi dây trong bảng được cắt hết thành các đoạn bằng nhau, mỗi đoạn dài nhất có thể. Cắt được tất cả mấy đoạn?","en":"The two strings in the table are cut up completely into equal pieces that are as long as possible. How many pieces are there in all?"},
          {"vi":"5 đoạn","en":"5 pieces"},
          [{"vi":"16 đoạn","en":"16 pieces","loi":{"vi":"Số này là độ dài một đoạn tính bằng xăng-ti-mét. Thử vẽ hai sợi dây rồi đánh dấu các chỗ cắt.","en":"This is the length of one piece in centimetres. Draw both strings and mark the cuts."}},
            {"vi":"10 đoạn","en":"10 pieces","loi":{"vi":"Cách này cắt mỗi đoạn 8 cm. Thử xem còn cắt được đoạn dài hơn mà vẫn hết dây không.","en":"This cuts 8 cm pieces. Is there a longer piece that still uses up both strings?"}},
            {"vi":"6 đoạn","en":"6 pieces","loi":{"vi":"Cách này nhân số đoạn của hai sợi. Thử vẽ hai sợi dây rồi đếm các đoạn.","en":"This multiplies the pieces from each string. Draw both strings and count."}}],
          {"vi":"32 = 2⁵ và 48 = 2⁴ · 3 nên ƯCLN(32, 48) = 16. Mỗi đoạn dài 16 cm: 32 : 16 = 2 và 48 : 16 = 3, tất cả 5 đoạn.","en":"32 = 2⁵ and 48 = 2⁴ · 3, so GCD(32, 48) = 16. Each piece is 16 cm: 32 : 16 = 2 and 48 : 16 = 3, making 5 pieces."},
          {"loai":"bang","cot":[{"vi":"Dây","en":"String"},{"vi":"Dài","en":"Length"}],"hang":[[{"vi":"Dây đỏ","en":"Red"},{"vi":"32 cm","en":"32 cm"}],[{"vi":"Dây xanh","en":"Blue"},{"vi":"48 cm","en":"48 cm"}]],"alt":{"vi":"Bảng: dây đỏ dài 32 cm, dây xanh dài 48 cm.","en":"Table: red string 32 cm, blue string 48 cm."}}),
        q("m6-gl-lcm-tt3", "m6-gcd-lcm", 2,
          {"vi":"Hai tuyến xe điện cùng rời bến lúc 6 giờ. Tuyến A cứ 15 phút một chuyến, tuyến B có chu kì lớn hơn 15 phút và nhỏ hơn 25 phút. Đúng 7 giờ hai tuyến lại cùng rời bến lần đầu. Chu kì tuyến B là mấy phút?","en":"Two tram lines depart together at 6:00. Line A runs every 15 minutes; Line B has a cycle between 15 and 25 minutes. They next depart together at 7:00. What is Line B's cycle?"},
          {"vi":"20 phút","en":"20 minutes"},
          [{"vi":"18 phút","en":"18 minutes","loi":{"vi":"Từ 6 giờ tới 7 giờ là 60 phút, nên chu kì tuyến B phải là ước của 60. Hãy thử kiểm tra xem 60 có chia hết cho số này không.","en":"6:00 to 7:00 is 60 minutes, so Line B's cycle must divide 60 evenly. Check whether 60 is divisible by this choice."}},
            {"vi":"24 phút","en":"24 minutes","loi":{"vi":"Hãy tìm bội chung nhỏ nhất của 15 và số vừa chọn xem hai xe có gặp nhau đúng sau 60 phút hay muộn hơn.","en":"Find the LCM of 15 and your choice to see whether both lines meet after 60 minutes or much later."}},
            {"vi":"16 phút","en":"16 minutes","loi":{"vi":"Thử viết các mốc thời gian rời bến của tuyến B theo chu kì này xem có đúng rơi vào mốc 60 phút không.","en":"List the departure times of Line B using this cycle to check whether it lands on 60 minutes."}}],
          {"vi":"Từ 6 giờ đến 7 giờ là 60 phút, nên BCNN(15, b) = 60. Vì b là ước của 60 nằm giữa 15 và 25 nên b = 20 phút.","en":"From 6:00 to 7:00 is 60 minutes, so LCM(15, b) = 60. The only divisor of 60 between 15 and 25 is 20 minutes."}),
        q("m6-gl-lcm-tt4", "m6-gcd-lcm", 0,
          {"vi":"Để tìm BCNN(12, 18) hẹn lịch trực thư viện, Minh làm theo ba bước trong sơ đồ dưới đây. Minh sai ở bước nào?","en":"To find LCM(12, 18) for a library schedule, Minh follows the three steps below. Which step is wrong?"},
          {"vi":"Bước 3 vì lấy số mũ nhỏ nhất thay vì số mũ lớn nhất","en":"Step 3 because the smallest exponents were chosen instead of the largest"},
          [{"vi":"Bước 1 vì 12 phân tích ra thừa số nguyên tố khác 2² · 3","en":"Step 1 because 12 does not prime-factor as 2² · 3","loi":{"vi":"Hãy nhân ngược các thừa số trong từng khung để kiểm tra từng phép phân tích, rồi đối chiếu quy tắc chọn số mũ cho BCNN.","en":"Multiply each factorisation back together to check it, then review the exponent rule for LCM."}},
            {"vi":"Bước 2 vì 18 phân tích ra thừa số nguyên tố khác 2 · 3²","en":"Step 2 because 18 does not prime-factor as 2 · 3²","loi":{"vi":"Hãy tự tính giá trị các luỹ thừa rồi kiểm tra xem kết quả cuối cùng của Minh có chia hết cho cả 12 và 18 không.","en":"Evaluate each power and test whether Minh's final answer is actually a multiple of both 12 and 18."}},
            {"vi":"Không sai bước nào vì 6 vừa có thừa số 2 vừa có thừa số 3","en":"No step is wrong because 6 contains both 2 and 3","loi":{"vi":"Bội chung khác 0 không thể nhỏ hơn chính hai số ban đầu. Hãy tự kiểm tra xem kết quả cuối của Minh là ước chung hay bội chung.","en":"A nonzero common multiple cannot be smaller than the original numbers. Check whether Minh's result is a divisor or a multiple."}}],
          {"vi":"Hai bước phân tích đều đúng, nhưng khi tìm BCNN phải lấy mỗi thừa số với số mũ lớn nhất: 2² · 3² = 36. Minh lấy 2 · 3 = 6 là nhầm sang ƯCLN.","en":"Both factorizations are correct, but LCM uses the largest exponents: 2² · 3² = 36. Taking 2 · 3 = 6 gave the GCD instead."},
          {"loai":"day","o":[{"vi":"Bước 1: 12 = 2² · 3","en":"Step 1: 12 = 2² · 3"},{"vi":"Bước 2: 18 = 2 · 3²","en":"Step 2: 18 = 2 · 3²"},{"vi":"Bước 3: BCNN = 2 · 3","en":"Step 3: LCM = 2 · 3"}],"alt":{"vi":"Sơ đồ ba bước tìm BCNN(12, 18): Bước 1 tách 12 = 2² · 3, Bước 2 tách 18 = 2 · 3², Bước 3 chọn BCNN = 2 · 3.","en":"Three steps for LCM(12, 18): Step 1 factors 12 = 2² · 3, Step 2 factors 18 = 2 · 3², Step 3 picks LCM = 2 · 3."}}),
        q("m6-gl-apply-tt3", "m6-gcd-lcm", 3,
          {"vi":"Một đội đồng diễn xếp hàng 9 hay hàng 12 đều thừa 2 bạn. Đội có nhiều hơn 60 và ít hơn 80 bạn. Đội có bao nhiêu bạn?","en":"A display team lines up in rows of 9 or rows of 12, and 2 students are left over both times. There are more than 60 and fewer than 80 students. How many are there?"},
          {"vi":"74 bạn","en":"74 students"},
          [{"vi":"72 bạn","en":"72 students","loi":{"vi":"Số này xếp hàng 9 hay hàng 12 đều vừa đủ. Thử đọc lại xem mỗi lần còn thừa mấy bạn.","en":"This fits both row sizes exactly. Read again how many are left over each time."}},
            {"vi":"70 bạn","en":"70 students","loi":{"vi":"Số này thiếu 2 bạn mới đủ hàng. Thử vẽ các hàng 9 bạn rồi xem còn dư mấy bạn.","en":"This is 2 short of full rows. Draw rows of 9 and see how many are left over."}},
            {"vi":"65 bạn","en":"65 students","loi":{"vi":"Số này xếp hàng 9 thì thừa 2 bạn. Thử xếp tiếp thành hàng 12 xem còn thừa mấy bạn.","en":"This leaves 2 over in rows of 9. Try rows of 12 as well."}}],
          {"vi":"Bớt 2 bạn thì số còn lại chia hết cho cả 9 và 12, tức là bội của BCNN(9, 12) = 36. Trong khoảng này chỉ có 72, nên đội có 72 + 2 = 74 bạn.","en":"Take away 2 and the rest is divisible by both 9 and 12, so it is a multiple of LCM(9, 12) = 36. Only 72 fits, so the team has 72 + 2 = 74."}),
        q("m6-gl-apply-tt4", "m6-gcd-lcm", 1,
          {"vi":"Biểu đồ ghi số bút bi và bút chì lớp 6A quyên góp (giả sử). Thầy muốn chia hết hai loại vào nhiều túi quà nhất, túi nào cũng như nhau. Dũng ra 144 túi, còn Mai ra 12 túi. Nhận xét nào đúng?","en":"The chart shows donated pens and pencils. The teacher wants to split both evenly into the greatest number of identical gift bags. Dung gets 144 bags; Mai gets 12. Who is right?"},
          {"vi":"Mai đúng vì số túi quà phải là ước chung lớn nhất","en":"Mai is right because the bag count must be the greatest common divisor"},
          [{"vi":"Dũng đúng vì 144 chia hết cho cả 36 và 48","en":"Dung is right because 144 is divisible by both 36 and 48","loi":{"vi":"Chỉ có 36 cây bút bi thì có thể chia đều vào 144 túi quà không? Hãy tự hỏi số túi phải nhỏ hơn hay lớn hơn số bút.","en":"With only 36 pens, can you fill 144 identical bags? Ask yourself whether the bag count must be smaller or larger than the pen count."}},
            {"vi":"Cả hai đều sai vì số túi quà bằng tổng 36 + 48","en":"Both are wrong because the bag count equals 36 + 48","loi":{"vi":"Mỗi túi phải có cùng số bút bi và cùng số bút chì. Hãy thử xem số túi phải là ước hay là tổng của hai số trên biểu đồ.","en":"Each bag needs the same number of pens and pencils. Check whether the number of bags must divide both quantities."}},
            {"vi":"Cả hai đều sai vì nhiều nhất chỉ chia được 6 túi","en":"Both are wrong because at most 6 bags can be made","loi":{"vi":"6 túi chia đều được nhưng vẫn còn chia được thành nhiều túi hơn nữa. Hãy kiểm tra tất cả các ước chung của 36 và 48.","en":"6 bags divides both evenly, yet more bags are still possible. Check all common divisors of 36 and 48."}}],
          {"vi":"Số túi phải là ước chung của 36 và 48. Vì 36 = 2² · 3² và 48 = 2⁴ · 3 nên ƯCLN(36, 48) = 12 túi. Mai đúng, Dũng nhầm sang BCNN.","en":"The bag count must be a common divisor of 36 and 48. GCD(36, 48) = 12 bags, so Mai is right and Dung found the LCM by mistake."},
          {"loai":"cot","donVi":{"vi":"cây bút","en":"items"},"vach":6,"cot":[{"nhan":{"vi":"Bút bi","en":"Pens"},"so":36},{"nhan":{"vi":"Bút chì","en":"Pencils"},"so":48}],"alt":{"vi":"Biểu đồ cột số bút quyên góp: Bút bi 36 cây, Bút chì 48 cây.","en":"Bar chart of donated stationery: Pens 36 items, Pencils 48 items."}})
      ]
    },
    {
      id: "toan6-hb-so-nguyen", title: {"vi":"Toán 6 · Hai bước: số nguyên","en":"Maths 6 · Two steps: integers"}, goal: GOAL,
      levels: [
        lv("m6-in-order", "So sánh số nguyên", "Comparing integers"),
        lv("m6-in-ops", "Cộng, trừ số nguyên", "Adding and subtracting integers"),
        lv("m6-in-apply", "Dùng số nguyên cho độ cao, điểm số", "Integers for heights and scores"),
        lv("m6-io-brackets", "Bỏ dấu ngoặc đúng quy tắc", "Removing brackets correctly"),
        lv("m6-io-multiply", "Xét dấu khi nhân số nguyên", "Signs when multiplying integers"),
        lv("m6-io-divisors", "Tìm ước và bội của số nguyên", "Divisors and multiples of integers")
      ],
      questions: [
        q("m6-in-order-tt3", "m6-integers", 1,
          {"vi":"Trên trục số đánh dấu các điểm M, N, P. Điểm K biểu diễn một số nguyên nằm giữa hai điểm M và N. Số đối của số biểu diễn bởi điểm K là số nào?","en":"Points M, N, and P are marked on the number line. Point K represents an integer strictly between M and N. What is the opposite of K?"},
          {"vi":"4","en":"4"},
          [{"vi":"−4","en":"−4","loi":{"vi":"Đây chính là giá trị tại điểm K, chưa phải số đối của nó. Hãy đọc kĩ câu hỏi để hoàn thành bước cuối cùng.","en":"This is the value of point K itself rather than its opposite. Re-read the question to finish the final step."}},
            {"vi":"3","en":"3","loi":{"vi":"Số này là số đối của điểm N chứ không phải điểm nằm giữa M và N. Hãy xác định đúng số nguyên nằm giữa hai điểm đó.","en":"This is the opposite of point N, not the integer between M and N. Find the integer strictly between them first."}},
            {"vi":"5","en":"5","loi":{"vi":"Số này là số đối của điểm M. Hãy nhìn kĩ khoảng giữa M và N trên trục số rồi lấy số đối của điểm ở giữa.","en":"This is the opposite of point M. Look closely between M and N on the number line, then take the opposite of that integer."}}],
          {"vi":"Trên trục số, M ở −5 và N ở −3 nên số nguyên duy nhất nằm giữa chúng là K = −4. Số đối của −4 là 4.","en":"On the number line, M is at −5 and N is at −3, so the only integer between them is K = −4. Its opposite is 4."},
          {"loai":"truc","tu":-6,"den":4,"chia":1,"diem":[{"vach":1,"nhan":{"vi":"M","en":"M"}},{"vach":3,"nhan":{"vi":"N","en":"N"}},{"vach":8,"nhan":{"vi":"P","en":"P"}}],"alt":{"vi":"Trục số từ −6 đến 4, mỗi vạch 1 đơn vị, đánh dấu M tại −5, N tại −3, P tại 2.","en":"Number line from −6 to 4 with step 1, marking M at −5, N at −3, and P at 2."}}),
        q("m6-in-order-tt4", "m6-integers", 3,
          {"vi":"Trục số ghi nhiệt độ (đơn vị °C) buổi sáng của Kho A và Kho B (giả sử). Hùng nói Kho A ấm hơn Kho B vì 7 lớn hơn 3. Nhận xét nào đúng?","en":"The number line shows morning temperatures (°C) of Cold Rooms A and B. Hung says Room A is warmer than Room B because 7 is greater than 3. Which comment is right?"},
          {"vi":"Hùng sai vì −7 nằm bên trái −3 nên Kho A lạnh hơn Kho B","en":"Hung is wrong because −7 is left of −3, so Room A is colder"},
          [{"vi":"Hùng đúng vì trên phần số tự nhiên 7 luôn lớn hơn 3","en":"Hung is right because 7 is always greater than 3","loi":{"vi":"Với hai số nguyên âm, số có phần số tự nhiên lớn hơn nằm xa gốc 0 về bên trái hơn. Hãy kiểm tra vị trí hai điểm trên trục số.","en":"For two negative integers, the larger magnitude sits further left of 0. Check which point lies further left on the number line."}},
            {"vi":"Hùng đúng vì điểm A nằm cách gốc 0 xa hơn nên ấm hơn","en":"Hung is right because point A is further from 0, meaning warmer","loi":{"vi":"Ở phía bên trái số 0, càng xa 0 thì nhiệt độ càng thấp hay càng cao? Hãy liên hệ với nhiệt kế dưới 0 °C.","en":"To the left of 0, does moving further from 0 mean colder or warmer? Picture a thermometer below 0 °C."}},
            {"vi":"Hùng sai vì hai kho đều dưới 0 °C nên ấm lạnh như nhau","en":"Hung is wrong because both rooms are below 0 °C and feel identical","loi":{"vi":"Hai số âm khác nhau vẫn so sánh được lớn bé trên trục số. Hãy xem điểm nào nằm bên phải để biết kho nào ấm hơn.","en":"Two different negative numbers can still be compared on a number line. Check which point sits to the right."}}],
          {"vi":"Kho A ở −7 °C, Kho B ở −3 °C. Trên trục số, −7 nằm bên trái −3 nên −7 nhỏ hơn −3, tức là Kho A lạnh hơn Kho B. Hùng nói sai.","en":"Room A is at −7 °C and Room B at −3 °C. Since −7 lies to the left of −3, Room A is colder than Room B, so Hung is wrong."},
          {"loai":"truc","tu":-8,"den":2,"chia":1,"diem":[{"vach":1,"nhan":{"vi":"A","en":"A"}},{"vach":5,"nhan":{"vi":"B","en":"B"}}],"alt":{"vi":"Trục số từ −8 đến 2, mỗi vạch 1 đơn vị, đánh dấu A tại −7 và B tại −3.","en":"Number line from −8 to 2 with step 1, marking A at −7 and B at −3."}}),
        q("m6-in-ops-tt3", "m6-integers", 0,
          {"vi":"Sau khi nổi lên 5 m, một tàu lặn nghiên cứu đang ở vị trí A trên trục số (đơn vị mét so với mặt biển). Trước khi nổi lên, tàu lặn ở độ cao bao nhiêu mét?","en":"After rising 5 m, a research submarine is at position A on the number line (metres relative to sea level). What was its elevation before rising?"},
          {"vi":"−7 m","en":"−7 m"},
          [{"vi":"3 m","en":"3 m","loi":{"vi":"Cách này lại cho tàu nổi thêm 5 m nữa thay vì tìm vị trí lúc trước khi nổi. Hãy thử lấy vị trí này cho nổi lên 5 m xem có về A không.","en":"This moves the submarine up another 5 m instead of reversing the move. Test rising 5 m from this spot to see if you reach A."}},
            {"vi":"−3 m","en":"−3 m","loi":{"vi":"Hãy kiểm tra lại bằng cách thử ngược: nếu xuất phát từ độ cao này rồi nổi lên 5 m thì tàu có dừng đúng ở điểm A không?","en":"Check by reversing the story: starting at this depth and rising 5 m, do you land on point A?"}},
            {"vi":"7 m","en":"7 m","loi":{"vi":"Số dương nghĩa là ở trên mặt biển. Hãy xem lại dấu của vị trí tàu khi ở sâu dưới mực nước biển.","en":"A positive number means above sea level. Re-check the sign for a submarine deep below the surface."}}],
          {"vi":"Điểm A ứng với −2 m. Trước khi nổi lên 5 m, tàu ở sâu hơn 5 m: (−2) − 5 = (−2) + (−5) = −7 m.","en":"Point A is at −2 m. Before rising 5 m, the submarine was 5 m deeper: (−2) − 5 = −7 m."},
          {"loai":"truc","tu":-8,"den":2,"chia":1,"diem":[{"vach":6,"nhan":{"vi":"A","en":"A"}}],"alt":{"vi":"Trục số từ −8 đến 2, mỗi vạch 1 đơn vị, đánh dấu điểm A tại −2.","en":"Number line from −8 to 2 with step 1, marking point A at −2."}}),
        q("m6-in-ops-tt4", "m6-integers", 2,
          {"vi":"Khi tính giá trị biểu thức 12 − (−8) + (−15), Thảo làm theo ba bước trong sơ đồ dưới đây. Thảo sai ở bước nào?","en":"To evaluate 12 − (−8) + (−15), Thao follows the three steps in the diagram below. Which step is wrong?"},
          {"vi":"Không sai bước nào vì cả ba bước đều đúng quy tắc","en":"No step is wrong because all three steps follow the rules"},
          [{"vi":"Bước 1 vì trừ (−8) phải đổi thành trừ 8","en":"Step 1 because subtracting (−8) should become subtracting 8","loi":{"vi":"Hãy nhớ lại quy tắc trừ một số nguyên: trừ đi một số là cộng với số đối của nó. Tự làm lại phép tính trên giấy để đối chiếu.","en":"Recall the rule for subtracting an integer: subtracting means adding its opposite. Re-solve the expression on paper to verify."}},
            {"vi":"Bước 2 vì phải tính 8 + (−15) trước rồi mới cộng 12","en":"Step 2 because 8 + (−15) must be done before adding 12","loi":{"vi":"Phép cộng có tính chất kết hợp nên nhóm hai số đầu hay hai số sau đều cho cùng một kết quả. Hãy thử tính lại cả hai cách.","en":"Addition is associative, so grouping either pair gives the same sum. Try computing it both ways to check."}},
            {"vi":"Bước 3 vì cộng một số âm thì kết quả phải mang dấu âm","en":"Step 3 because adding a negative number always gives a negative result","loi":{"vi":"Khi cộng hai số khác dấu, dấu của tổng phụ thuộc vào số nào có phần số tự nhiên lớn hơn. Hãy tự vẽ trục số để kiểm tra.","en":"When adding opposite signs, the sign follows the larger magnitude. Sketch a number line to check the final spot."}}],
          {"vi":"Trừ (−8) là cộng 8 nên 12 + 8 + (−15) = 20 + (−15) = 5. Cả ba bước của Thảo đều thực hiện chính xác, không sai bước nào.","en":"Subtracting (−8) adds 8, giving 12 + 8 + (−15) = 20 + (−15) = 5. Every step Thao wrote is correct."},
          {"loai":"day","o":[{"vi":"Bước 1: 12 + 8 + (−15)","en":"Step 1: 12 + 8 + (−15)"},{"vi":"Bước 2: 20 + (−15)","en":"Step 2: 20 + (−15)"},{"vi":"Bước 3: Kết quả bằng 5","en":"Step 3: Result equals 5"}],"alt":{"vi":"Sơ đồ ba bước tính 12 − (−8) + (−15): Bước 1 viết 12 + 8 + (−15), Bước 2 viết 20 + (−15), Bước 3 kết quả bằng 5.","en":"Three steps for 12 − (−8) + (−15): Step 1 writes 12 + 8 + (−15), Step 2 writes 20 + (−15), Step 3 equals 5."}}),
        q("m6-in-apply-tt3", "m6-integers", 2,
          {"vi":"Sau khi đóng cửa, nhiệt độ trong một tủ đông giảm đi 11 °C, xuống còn −17 °C (giả sử). Trước khi đóng cửa, nhiệt độ tủ đông là bao nhiêu độ C?","en":"After closing the lid, a freezer cools down by 11 °C to reach −17 °C. What was the freezer temperature before closing the lid?"},
          {"vi":"−6 °C","en":"−6 °C"},
          [{"vi":"−28 °C","en":"−28 °C","loi":{"vi":"Cách này làm nhiệt độ giảm thêm 11 °C nữa thay vì tìm mức ấm hơn ban đầu. Hãy thử lấy mức này giảm đi 11 °C xem có ra −17 °C không.","en":"This cools the temperature by another 11 °C instead of finding the warmer starting level. Test dropping 11 °C from this value."}},
            {"vi":"6 °C","en":"6 °C","loi":{"vi":"Hãy kiểm tra ngược bằng trục số: nếu xuất phát từ nhiệt độ này rồi hạ xuống 11 °C thì nhiệt kế sẽ chỉ bao nhiêu?","en":"Check backwards on a number line: if you start at this temperature and drop 11 °C, where do you end up?"}},
            {"vi":"−11 °C","en":"−11 °C","loi":{"vi":"Con số này nhầm độ giảm thành nhiệt độ ban đầu. Hãy thử giảm 11 °C từ mức vừa chọn xem có khớp −17 °C không.","en":"This confuses the drop amount with the starting temperature. Test dropping 11 °C from your choice to compare with −17 °C."}}],
          {"vi":"Ban đầu tủ ấm hơn lúc sau 11 °C, nên nhiệt độ ban đầu là (−17) + 11 = −6 °C. Thử lại: (−6) − 11 = −17 °C.","en":"Initially the freezer was 11 °C warmer, so (−17) + 11 = −6 °C. Check: (−6) − 11 = −17 °C."}),
        q("m6-in-apply-tt4", "m6-integers", 0,
          {"vi":"Bảng ghi số tiền lãi (số dương) hoặc lỗ (số âm) đơn vị nghìn đồng của bốn nhóm hội chợ trong hai ngày (giả sử). Nhóm nào lỗ ở Ngày 1 nhưng sau cả hai ngày vẫn có lãi?","en":"The table shows profit (positive) or loss (negative) in thousand dong for four fair booths over two days. Which booth lost money on Day 1 yet ended with a profit overall?"},
          {"vi":"Nhóm A","en":"Booth A"},
          [{"vi":"Nhóm B","en":"Booth B","loi":{"vi":"Nhóm này có lỗ ở ngày đầu, nhưng hãy cộng kết quả hai ngày lại xem tổng cuối cùng là số dương hay số âm.","en":"This booth had a loss on the first day, so add both days together to check whether the overall total is positive or negative."}},
            {"vi":"Nhóm C","en":"Booth C","loi":{"vi":"Hãy kiểm tra lại cả hai điều kiện của đề: kết quả ngày đầu và tổng cả hai ngày có đúng yêu cầu không.","en":"Re-check both conditions in the prompt: the first day's sign and the combined two-day total."}},
            {"vi":"Nhóm D","en":"Booth D","loi":{"vi":"Tổng hai số đối nhau bằng 0, tức là hoà vốn chứ chưa có lãi. Hãy tìm nhóm có tổng hai ngày là một số dương.","en":"Two opposite numbers sum to 0, meaning break-even rather than a profit. Look for a booth with a positive total."}}],
          {"vi":"Nhóm A lỗ 15 nghìn ở Ngày 1 và tổng hai ngày là (−15) + 25 = 10 nghìn (lãi). Nhóm B tổng −8 (lỗ), Nhóm C ngày đầu lãi và tổng −4, Nhóm D tổng 0 (hoà vốn).","en":"Booth A lost 15 on Day 1 and totalled (−15) + 25 = 10 (profit). Booth B totalled −8, Booth C started positive and totalled −4, and Booth D broke even at 0."},
          {"loai":"bang","cot":[{"vi":"Nhóm","en":"Booth"},{"vi":"Ngày 1","en":"Day 1"},{"vi":"Ngày 2","en":"Day 2"}],"hang":[[{"vi":"Nhóm A","en":"Booth A"},"−15","25"],[{"vi":"Nhóm B","en":"Booth B"},"−20","12"],[{"vi":"Nhóm C","en":"Booth C"},"18","−22"],[{"vi":"Nhóm D","en":"Booth D"},"−10","10"]],"alt":{"vi":"Bảng thu chi bốn nhóm (nghìn đồng): Nhóm A (−15; 25), Nhóm B (−20; 12), Nhóm C (18; −22), Nhóm D (−10; 10).","en":"Table of four booths (thousand dong): Booth A (−15, 25), Booth B (−20, 12), Booth C (18, −22), Booth D (−10, 10)."}}),
        q("m6-io-brackets-tt3", "m6-integer-ops", 3,
          {"vi":"Tìm số nguyên x biết 50 − (18 − x) = 42.","en":"Find the integer x such that 50 − (18 − x) = 42."},
          {"vi":"10","en":"10"},
          [{"vi":"−10","en":"−10","loi":{"vi":"Cách này quên đổi dấu số hạng thứ hai khi bỏ ngoặc có dấu trừ đằng trước. Hãy thay số vừa chọn trực tiếp vào biểu thức gốc để thử lại.","en":"This misses flipping the second sign when removing brackets after a minus sign. Plug your choice directly into the original equation."}},
            {"vi":"26","en":"26","loi":{"vi":"Hãy thay số vừa chọn vào trong ngoặc ở vế trái, tính trong ngoặc trước rồi kiểm tra xem vế trái có bằng 42 không.","en":"Plug your choice into the brackets on the left, evaluate inside first, and check if the result equals 42."}},
            {"vi":"−26","en":"−26","loi":{"vi":"Hãy áp dụng quy tắc bỏ ngoặc trước dấu trừ rồi rút gọn hai số tự nhiên ở vế trái trước khi tìm x.","en":"Apply the rule for removing brackets after a minus sign, simplify the known numbers on the left, and test your answer."}}],
          {"vi":"Bỏ ngoặc có dấu trừ phía trước phải đổi dấu: 50 − 18 + x = 42, hay 32 + x = 42, suy ra x = 10. Thử lại: 50 − (18 − 10) = 42.","en":"Removing brackets after a minus flips signs: 50 − 18 + x = 42, so 32 + x = 42 and x = 10. Check: 50 − (18 − 10) = 42."}),
        q("m6-io-brackets-tt4", "m6-integer-ops", 1,
          {"vi":"Để tính nhanh 84 − 37 − 63, Khôi đặt ngoặc thành 84 − (37 − 63) = 84 − (−26) = 110. Nhận xét nào đúng về cách làm của Khôi?","en":"To compute 84 − 37 − 63 quickly, Khoi writes 84 − (37 − 63) = 84 − (−26) = 110. Which comment is right?"},
          {"vi":"Khôi sai vì đặt ngoặc sau dấu trừ phải đổi thành 84 − (37 + 63)","en":"Khoi is wrong because grouping after a minus requires 84 − (37 + 63)"},
          [{"vi":"Khôi đúng vì giữ nguyên dấu trừ của 63 khi đưa vào ngoặc","en":"Khoi is right because the minus sign of 63 stays unchanged inside","loi":{"vi":"Bớt đi hai lần từ 84 mà kết quả lại lớn hơn 84 là dấu hiệu có lỗi. Hãy thử bỏ ngoặc ngược lại biểu thức của Khôi để kiểm tra.","en":"Subtracting twice from 84 cannot give a result larger than 84. Expand Khoi's brackets back out to see what changed."}},
            {"vi":"Khôi sai ở phép trừ 37 − 63 vì phải ra 26 chứ không phải −26","en":"Khoi erred on 37 − 63, which should be 26 rather than −26","loi":{"vi":"37 nhỏ hơn 63 nên hiệu 37 − 63 đúng là −26. Hãy kiểm tra xem biểu thức có ngoặc của Khôi có bằng đề bài ban đầu không.","en":"Since 37 is smaller than 63, 37 − 63 really is −26. Check whether Khoi's bracketed expression matches the original."}},
            {"vi":"Khôi sai ở bước cuối vì 84 − (−26) phải bằng 58","en":"Khoi erred at the end because 84 − (−26) should equal 58","loi":{"vi":"Trừ một số âm là cộng số đối nên 84 − (−26) đúng là 110. Hãy rà lại ngay bước đầu khi Khôi đưa các số vào trong ngoặc.","en":"Subtracting a negative adds its opposite, so 84 − (−26) is indeed 110. Re-check how Khoi placed the brackets first."}}],
          {"vi":"Khi đặt dấu ngoặc có dấu trừ đằng trước phải đổi dấu mọi số hạng đưa vào ngoặc: 84 − 37 − 63 = 84 − (37 + 63) = 84 − 100 = −16.","en":"Grouping terms after a minus sign flips every sign inside: 84 − 37 − 63 = 84 − (37 + 63) = 84 − 100 = −16."}),
        q("m6-io-multiply-tt3", "m6-integer-ops", 1,
          {"vi":"Trong một kho lạnh, nhiệt độ giảm đều một lượng như nhau mỗi giờ (giả sử). Sau 7 giờ, nhiệt độ thay đổi tổng cộng −28 °C. Mỗi giờ nhiệt độ thay đổi bao nhiêu độ C?","en":"In a cold storage room, the temperature drops by the same amount each hour. After 7 hours, the total change is −28 °C. What is the hourly temperature change?"},
          {"vi":"−4 °C","en":"−4 °C"},
          [{"vi":"4 °C","en":"4 °C","loi":{"vi":"Số dương nghĩa là nhiệt độ tăng lên mỗi giờ. Hãy kiểm tra lại quy tắc dấu khi nhân 7 giờ với mức thay đổi này.","en":"A positive number means the temperature rises every hour. Check the sign when multiplying 7 hours by this rate."}},
            {"vi":"−21 °C","en":"−21 °C","loi":{"vi":"Cách này dùng phép cộng thay vì tìm thừa số còn thiếu trong phép nhân đều theo giờ. Hãy thử nhân mức này với 7 giờ xem có ra −28 °C không.","en":"This adds instead of finding the missing factor in a uniform hourly change. Multiply this choice by 7 hours to test."}},
            {"vi":"−35 °C","en":"−35 °C","loi":{"vi":"Mỗi giờ thay đổi mạnh như vậy thì sau 7 giờ sẽ giảm sâu hơn −28 °C rất nhiều. Hãy thử kiểm tra ngược bằng phép nhân với 7.","en":"An hourly drop this large would go far past −28 °C in 7 hours. Check backwards by multiplying by 7."}}],
          {"vi":"Mỗi giờ nhiệt độ thay đổi giống nhau nên mức thay đổi mỗi giờ là (−28) : 7 = −4 °C. Thử lại: 7 · (−4) = −28 °C.","en":"With equal hourly drops, the change per hour is (−28) : 7 = −4 °C. Check: 7 · (−4) = −28 °C."}),
        q("m6-io-multiply-tt4", "m6-integer-ops", 3,
          {"vi":"Bảng ghi bốn tích số nguyên. Biểu thức nào cho kết quả là một số dương và lớn hơn 50?","en":"The table lists four integer products. Which expression gives a positive result greater than 50?"},
          {"vi":"Tích A","en":"Prod. A"},
          [{"vi":"Tích B","en":"Prod. B","loi":{"vi":"Hãy đếm số thừa số âm trong tích này để xét dấu của kết quả trước khi so sánh với 50.","en":"Count how many negative factors appear in this product to determine its sign before comparing with 50."}},
            {"vi":"Tích C","en":"Prod. C","loi":{"vi":"Tích này cho kết quả là số dương, nhưng hãy tính lại giá trị cụ thể xem đã vượt qua 50 hay chưa.","en":"This product is indeed positive, so compute its exact value to check whether it exceeds 50."}},
            {"vi":"Tích D","en":"Prod. D","loi":{"vi":"Khi nhân một số lẻ thừa số âm thì dấu của tích là âm hay dương? Hãy thử với (−1) · (−1) · (−1) để kiểm chứng.","en":"When multiplying an odd number of negative factors, is the product positive or negative? Test with (−1) · (−1) · (−1)."}}],
          {"vi":"Tích A = 60 (dương, lớn hơn 50). Tích B = −60 (âm), Tích C = 42 (nhỏ hơn 50), Tích D = −60 (âm). Vậy chọn Tích A.","en":"Prod. A = 60 (positive and over 50). Prod. B = −60, Prod. C = 42, and Prod. D = −60, so Prod. A is right."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Biểu thức","en":"Expression"}],"hang":[[{"vi":"Tích A","en":"Prod. A"},"(−3)·(−5)·4"],[{"vi":"Tích B","en":"Prod. B"},"(−3)·5·4"],[{"vi":"Tích C","en":"Prod. C"},"(−2)·(−3)·7"],[{"vi":"Tích D","en":"Prod. D"},"(−4)·(−3)·(−5)"]],"alt":{"vi":"Bảng bốn tích: Tích A là (−3)·(−5)·4, Tích B là (−3)·5·4, Tích C là (−2)·(−3)·7, Tích D là (−4)·(−3)·(−5).","en":"Table of four products: Prod. A (−3)·(−5)·4, Prod. B (−3)·5·4, Prod. C (−2)·(−3)·7, Prod. D (−4)·(−3)·(−5)."}}),
        q("m6-io-divisors-tt3", "m6-integer-ops", 0,
          {"vi":"Trên trục số đánh dấu bốn điểm E, F, G, H. Biết số nguyên m là ước của −20 nhưng không phải là ước của −28. Điểm nào biểu diễn số m?","en":"Four points E, F, G, and H are marked on the number line. An integer m is a divisor of −20 but not a divisor of −28. Which point represents m?"},
          {"vi":"Điểm F","en":"Point F"},
          [{"vi":"Điểm E","en":"Point E","loi":{"vi":"Số tại điểm này là ước của −28 chứ không phải của −20, ngược với yêu cầu của đề. Hãy kiểm tra lại từng điểm.","en":"This point divides −28 instead of −20, which is the reverse of what is asked. Re-check every point."}},
            {"vi":"Điểm G","en":"Point G","loi":{"vi":"Số tại điểm này là ước của −20, nhưng hãy kiểm tra xem −28 có chia hết cho nó hay không.","en":"This point divides −20, so check whether −28 is also divisible by it."}},
            {"vi":"Điểm H","en":"Point H","loi":{"vi":"Cả −20 và −28 đều là số chẵn nên đều chia hết cho số tại điểm này. Hãy tìm điểm chỉ thoả mãn đúng một phép chia hết.","en":"Both −20 and −28 are even and divisible by this point. Find the point that divides only −20."}}],
          {"vi":"Các điểm là E = −7, F = −5, G = −4, H = −2. Ta có −20 = (−5) · 4 nên −5 là ước của −20, còn −28 không chia hết cho −5. Vậy m là điểm F.","en":"The points are E = −7, F = −5, G = −4, H = −2. Since −20 = (−5) · 4 while −28 is not divisible by −5, m is Point F."},
          {"loai":"truc","tu":-8,"den":1,"chia":1,"diem":[{"vach":1,"nhan":{"vi":"E","en":"E"}},{"vach":3,"nhan":{"vi":"F","en":"F"}},{"vach":4,"nhan":{"vi":"G","en":"G"}},{"vach":6,"nhan":{"vi":"H","en":"H"}}],"alt":{"vi":"Trục số từ −8 đến 1, mỗi vạch 1 đơn vị: E ở −7, F ở −5, G ở −4, H ở −2.","en":"Number line from −8 to 1, one unit per tick: E at −7, F at −5, G at −4, H at −2."}}),
        q("m6-io-divisors-tt4", "m6-integer-ops", 2,
          {"vi":"Lâm nói số −10 chỉ có đúng 4 ước nguyên là 1; 2; 5; 10 vì ước của một số phải luôn là số dương. Nhận xét nào đúng?","en":"Lam says −10 has only 4 integer divisors (1, 2, 5, 10) because divisors must always be positive. Which comment is correct?"},
          {"vi":"Lâm sai vì các số đối −1; −2; −5; −10 cũng là ước","en":"Lam is wrong because −1, −2, −5 and −10 are divisors too"},
          [{"vi":"Lâm đúng vì số ước nguyên chỉ tính các số tự nhiên chia hết","en":"Lam is right because integer divisors count only positive numbers","loi":{"vi":"Hãy thử kiểm tra xem −10 có bằng (−2) nhân với một số nguyên nào đó không để biết số âm có là ước hay không.","en":"Test whether −10 can be written as (−2) times an integer to see if negative numbers can be divisors."}},
            {"vi":"Lâm sai vì −10 là số âm nên chỉ có các ước là số âm","en":"Lam is wrong because a negative number has only negative divisors","loi":{"vi":"Ta vẫn viết được −10 = 2 · (−5) nên cả 2 và −5 đều là ước của −10. Hãy nhớ lại ước nguyên luôn đi theo cặp nào.","en":"Since −10 = 2 · (−5), both 2 and −5 divide −10. Recall how integer divisors always come in pairs."}},
            {"vi":"Lâm sai vì còn thiếu số 0 là ước nguyên của mọi số","en":"Lam is wrong because 0 is missing as a divisor of every integer","loi":{"vi":"Hãy phân biệt ước và bội của số 0: số 0 là bội của mọi số khác 0, nhưng có thực hiện được phép chia cho 0 không?","en":"Distinguish divisors and multiples of 0: 0 is a multiple of every nonzero number, but can you divide by 0?"}}],
          {"vi":"Trong tập số nguyên ℤ, ước đi theo từng cặp số đối nhau nên −10 có 8 ước nguyên là 1; −1; 2; −2; 5; −5; 10; −10. Lâm nói sai.","en":"In ℤ, divisors come in opposite pairs, so −10 has 8 integer divisors: 1, −1, 2, −2, 5, −5, 10, −10. Lam is wrong."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);
