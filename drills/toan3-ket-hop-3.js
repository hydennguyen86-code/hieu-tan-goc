/* Bộ luyện Toán 3 ghép hai bài, phần 3: 24 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan37-ket-hop-3.test.js.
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
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi câu cần kiến thức của hai bài. Con tìm xem phải dùng bài nào trước.', en: 'Each question needs two lessons. Work out which one to use first.' };

  KL.toan3KetHop3Drills = [
    {
      id: "toan3-kh-so-lon-so-lieu", title: {"vi":"Toán 3 · Ghép hai bài: số lớn và số liệu","en":"Maths 3 · Two lessons in one: large numbers and data"}, goal: GOAL,
      levels: [
        lv("n4-read", "Đọc, viết số có bốn chữ số", "Reading and writing four-digit numbers"),
        lv("n4-compare", "So sánh số có bốn chữ số", "Comparing four-digit numbers"),
        lv("n4-round", "Làm tròn đến hàng chục, hàng trăm", "Rounding to tens and hundreds"),
        lv("dc-conclude", "So sánh và rút ra nhận xét đúng từ bảng số liệu", "Comparing and drawing valid conclusions from a table"),
        lv("ch-kind", "Chắc chắn, có thể, không thể", "Certain, possible, impossible"),
        lv("ch-make", "Đổi đồ vật để được khả năng cần có", "Changing the box to get the chance you want")
      ],
      questions: [
        q("n4-read-tt5", "m3-numbers-10000", 1,
          {"vi":"Mã thưởng của đội A đọc là \"ba nghìn không trăm bốn mươi hai\". Nếu cộng thêm 12 500 vào số đó thì được số nào?","en":"Team A's code reads \"three thousand and forty-two\". Adding 12 500 to that number gives what?"},
          {"vi":"15 542","en":"15 542"},
          [{"vi":"15 920","en":"15 920","loi":{"vi":"Cách này viết nhầm số ban đầu thành 3 420 vì bỏ quên chữ số 0 ở hàng trăm. Con hãy viết rõ từng hàng của mã thưởng.","en":"This writes the starting number as 3 420, missing the 0 in the hundreds place. Write each place value carefully."}},
            {"vi":"12 842","en":"12 842","loi":{"vi":"Cách này viết thiếu chữ số 0 nên mã thưởng chỉ còn ba chữ số. Số có hàng nghìn cần có mấy chữ số?","en":"This drops a zero so the code has only three digits. How many digits does a number in the thousands have?"}},
            {"vi":"42 920","en":"42 920","loi":{"vi":"Cách này đặt tính lệch cột hàng nghìn sang hàng chục nghìn. Khi cộng, hai chữ số hàng đơn vị phải thẳng cột nhau.","en":"This misaligns the thousands place with ten-thousands. Line up the ones digits when adding."}}],
          {"vi":"Số \"ba nghìn không trăm bốn mươi hai\" viết là 3 042. Cộng hai số thẳng cột: 3 042 + 12 500 = 15 542.","en":"\"Three thousand and forty-two\" is 3 042. Adding gives 3 042 + 12 500 = 15 542."}),
        q("n4-read-tt6", "m3-numbers-10000", 3,
          {"vi":"Một mã kho gồm hàng nghìn là IV, hàng trăm là 0, hàng chục là VII, hàng đơn vị là IX. Bạn Hải viết mã kho theo sơ đồ sau. Hải sai ở bước nào?","en":"A code has thousands IV, hundreds 0, tens VII, and ones IX. Hai writes the code using this chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Con hãy đổi lại từng chữ số La Mã IV, VII, IX sang số thường, rồi kiểm tra cách ghép bốn hàng thành số có bốn chữ số.","en":"Convert IV, VII, and IX to regular digits again, then check how the four places combine into a 4-digit number."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy kiểm tra riêng từng bước: giá trị mỗi số La Mã ở ô đầu và cách đặt chữ số 0 giữ chỗ ở ô sau.","en":"Check each step separately: the Roman numeral values in the first box and the zero placeholder in the second box."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con hãy chú ý vị trí dấu I đứng trước hay sau dấu V và dấu X trong các số La Mã ở đề bài.","en":"Check whether I stands before or after V and X in the Roman numerals given."}}],
          {"vi":"Ở Bước 1, số La Mã IV là 4 (5 − 1), không phải 6 (VI). Do đổi sai IV nên kết quả ra 6 079 thay vì 4 079. Vậy Bước 1 sai.","en":"In Step 1, IV is 4 (5 − 1), not 6 (VI). That error gives 6 079 instead of 4 079. Thus Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"B1: IV=6; VII=7; IX=9","en":"S1: IV=6; VII=7; IX=9"},{"vi":"B2: Ghép thành 6 079","en":"S2: Combine into 6 079"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là IV=6, VII=7, IX=9; B2 là Ghép thành 6 079.","en":"2-step chart: S1 is IV=6, VII=7, IX=9; S2 is Combine into 6 079."}}),
        q("n4-compare-tt5", "m3-numbers-10000", 0,
          {"vi":"Xưởng A đóng đều 18 240 cái bánh vào 4 thùng lớn. Mỗi thùng của Xưởng B có 4 605 cái, Xưởng C có 4 506 cái. Xếp ba xưởng theo số bánh mỗi thùng từ ít nhất đến nhiều nhất.","en":"Bakery A packs 18 240 cakes equally into 4 large crates. Each crate holds 4 605 cakes at Bakery B and 4 506 at Bakery C. Order the bakeries by cakes per crate from least to greatest."},
          {"vi":"Xưởng C, Xưởng A, Xưởng B","en":"Bakery C, Bakery A, Bakery B"},
          [{"vi":"Xưởng A, Xưởng C, Xưởng B","en":"Bakery A, Bakery C, Bakery B","loi":{"vi":"Con hãy kiểm tra lại chữ số hàng chục của số bánh mỗi thùng ở Xưởng A và Xưởng C sau khi chia.","en":"Recheck the tens digit of Bakery A's crate count and Bakery C's count after dividing."}},
            {"vi":"Xưởng C, Xưởng B, Xưởng A","en":"Bakery C, Bakery B, Bakery A","loi":{"vi":"Cách này so nhầm hàng trăm của Xưởng A với Xưởng B hoặc chia nhầm 18 240 cho 4. Con hãy nhân ngược thương với 4 để kiểm tra.","en":"This miscompares the hundreds digits or misdivides 18 240 by 4. Multiply your quotient by 4 to check."}},
            {"vi":"Xưởng B, Xưởng A, Xưởng C","en":"Bakery B, Bakery A, Bakery C","loi":{"vi":"Thứ tự này đang xếp từ nhiều nhất đến ít nhất, ngược với yêu cầu đề bài. Con hãy đọc lại chiều sắp xếp.","en":"This orders from greatest to least instead of least to greatest. Reread the required order."}}],
          {"vi":"Mỗi thùng Xưởng A có 18 240 : 4 = 4 560 cái. So sánh: 4 506 bé hơn 4 560 và 4 605, nên xếp Xưởng C, Xưởng A, Xưởng B.","en":"Bakery A has 18 240 ÷ 4 = 4 560 cakes per crate. Comparing from left to right gives 4 506, 4 560, 4 605, so C, A, B."},
          {"loai":"bang","cot":[{"vi":"Xưởng","en":"Bakery"},{"vi":"Mỗi thùng","en":"Per crate"}],"hang":[["Xưởng A",{"vi":"18 240 : 4","en":"18 240 ÷ 4"}],["Xưởng B","4 605"],["Xưởng C","4 506"]],"alt":{"vi":"Bảng số bánh mỗi thùng: Xưởng A là 18 240 chia 4, Xưởng B là 4 605, Xưởng C là 4 506.","en":"Table of cakes per crate: Bakery A is 18 240 ÷ 4, Bakery B is 4 605, Bakery C is 4 506."}}),
        q("n4-compare-tt6", "m3-numbers-10000", 2,
          {"vi":"Bảng ghi số bước đi bộ hai ngày cuối tuần của bốn tổ. Tổ nào đi ít hơn 2 200 bước vào Thứ Bảy và nhiều hơn 2 400 bước vào Chủ Nhật?","en":"The table shows weekend steps for four teams. Which team walked fewer than 2 200 steps on Saturday and more than 2 400 steps on Sunday?"},
          {"vi":"Tổ 3","en":"Team 3"},
          [{"vi":"Tổ 1","en":"Team 1","loi":{"vi":"Tổ này đạt yêu cầu ngày Thứ Bảy, nhưng con hãy so sánh số bước ngày Chủ Nhật với 2 400.","en":"This team meets Saturday's condition, but compare its Sunday steps with 2 400."}},
            {"vi":"Tổ 2","en":"Team 2","loi":{"vi":"Cách này đọc nhầm hai cột ngày Thứ Bảy và Chủ Nhật cho nhau. Con hãy đối chiếu từng cột với điều kiện của nó.","en":"This swaps the Saturday and Sunday columns. Match each column to its own condition."}},
            {"vi":"Tổ 4","en":"Team 4","loi":{"vi":"Số bước Thứ Bảy của tổ này bằng đúng 2 200, chưa ít hơn 2 200, và Chủ Nhật cũng chưa đạt yêu cầu.","en":"Saturday's steps here equal 2 200 rather than being fewer, and Sunday does not meet the limit either."}}],
          {"vi":"Chỉ Tổ 3 có Thứ Bảy 2 080 bước (ít hơn 2 200) và Chủ Nhật 2 450 bước (nhiều hơn 2 400). Các tổ khác đều thiếu ít nhất một điều kiện.","en":"Only Team 3 has 2 080 steps on Saturday (under 2 200) and 2 450 on Sunday (over 2 400). All other teams fail at least one condition."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Team"},{"vi":"Thứ Bảy","en":"Sat"},{"vi":"Chủ Nhật","en":"Sun"}],"hang":[["Tổ 1","2 150","2 300"],["Tổ 2","2 400","2 010"],["Tổ 3","2 080","2 450"],["Tổ 4","2 200","2 200"]],"alt":{"vi":"Bảng số bước: Tổ 1 (2 150; 2 300), Tổ 2 (2 400; 2 010), Tổ 3 (2 080; 2 450), Tổ 4 (2 200; 2 200).","en":"Table of steps: Team 1 (2 150; 2 300), Team 2 (2 400; 2 010), Team 3 (2 080; 2 450), Team 4 (2 200; 2 200)."}}),
        q("n4-round-tt5", "m3-numbers-10000", 2,
          {"vi":"Xưởng đóng đều 14 275 chiếc bánh quy vào 5 thùng lớn. Làm tròn số bánh trong mỗi thùng đến hàng trăm thì được khoảng bao nhiêu chiếc?","en":"A factory packs 14 275 biscuits equally into 5 large boxes. Rounded to the nearest hundred, about how many biscuits are in each box?"},
          {"vi":"2 900 chiếc","en":"2 900 biscuits"},
          [{"vi":"2 800 chiếc","en":"2 800 biscuits","loi":{"vi":"Cách này chia đúng nhưng làm tròn xuống khi chữ số hàng chục là 5. Chữ số 5 ở hàng chục thì làm tròn lên hay xuống?","en":"The division is right, but this rounds down when the tens digit is 5. Does a 5 round up or down?"}},
            {"vi":"2 860 chiếc","en":"2 860 biscuits","loi":{"vi":"Số này mới làm tròn đến hàng chục, chưa làm tròn đến hàng trăm. Con hãy đọc kĩ hàng làm tròn đề yêu cầu.","en":"This rounds to the nearest ten instead of the nearest hundred. Recheck the required rounding place."}},
            {"vi":"3 000 chiếc","en":"3 000 biscuits","loi":{"vi":"Số này đã làm tròn đến hàng nghìn thay vì hàng trăm. Con hãy giữ nguyên hàng nghìn và chỉ nhìn chữ số hàng chục.","en":"This rounds to the nearest thousand instead of the nearest hundred. Look at the tens digit for rounding to hundreds."}}],
          {"vi":"Mỗi thùng có 14 275 : 5 = 2 855 chiếc bánh. Chữ số hàng chục là 5 nên làm tròn đến hàng trăm được 2 900 chiếc.","en":"Each box has 14 275 : 5 = 2 855 biscuits. Since the tens digit is 5, rounding to the nearest hundred gives 2 900 biscuits."}),
        q("n4-round-tt6", "m3-numbers-10000", 0,
          {"vi":"Xe tải chở 12 000 kg phân bón, đã giao xuống trạm 8 360 kg. Bạn Lâm nói: \"Số phân bón còn lại làm tròn đến hàng trăm là 3 600 kg.\" Lâm nói đúng hay sai?","en":"A truck carries 12 000 kg of fertiliser and unloads 8 360 kg. Lam says: \"The remaining fertiliser rounded to the nearest hundred is 3 600 kg.\" Is Lam right or wrong?"},
          {"vi":"Đúng, vì còn 3 640 kg và hàng chục là 4","en":"Right, as 3 640 kg remain and the tens digit is 4"},
          [{"vi":"Sai, vì còn 3 640 kg nên làm tròn lên 3 700 kg","en":"Wrong, as 3 640 kg rounds up to 3 700 kg","loi":{"vi":"Phép trừ ra đúng số còn lại, nhưng con hãy xem chữ số hàng chục là 4 lớn hơn hay bé hơn 5.","en":"The subtraction is right, but check whether the tens digit 4 is less than 5."}},
            {"vi":"Sai, vì còn 4 640 kg nên làm tròn là 4 600 kg","en":"Wrong, as 4 640 kg remain and round to 4 600 kg","loi":{"vi":"Cách này quên cộng số nhớ sang hàng nghìn khi trừ từ số tròn nghìn. Con hãy cộng ngược lại với 8 360 để thử.","en":"This forgets to regroup at the thousands place. Add back 8 360 to check the subtraction."}},
            {"vi":"Sai, vì làm tròn đến hàng trăm phải được 4 000 kg","en":"Wrong, as rounding to hundreds must give 4 000 kg","loi":{"vi":"4 000 kg là làm tròn đến hàng nghìn chứ không phải hàng trăm. Con hãy tìm hai số tròn trăm kẹp hai bên số còn lại.","en":"4 000 kg is rounded to thousands, not hundreds. Find the two hundreds surrounding the remaining amount."}}],
          {"vi":"Số phân bón còn lại là 12 000 − 8 360 = 3 640 kg. Vì chữ số hàng chục là 4 bé hơn 5 nên làm tròn đến hàng trăm được 3 600 kg. Lâm nói đúng.","en":"Remaining fertiliser is 12 000 − 8 360 = 3 640 kg. Since the tens digit is 4 (under 5), rounding to hundreds gives 3 600 kg. Lam is right."}),
        q("dc-conclude-tt5", "m3-data-compare", 3,
          {"vi":"Bảng ghi số vé bán được của bốn gian hàng hội chợ. Làm tròn mỗi số trong bảng đến hàng trăm, gian bán nhiều nhất hơn gian bán ít nhất khoảng bao nhiêu vé?","en":"The table shows tickets sold at four fair booths. After rounding each number to the nearest hundred, about how many more tickets did the top booth sell than the lowest?"},
          {"vi":"400 vé","en":"400 tickets"},
          [{"vi":"300 vé","en":"300 tickets","loi":{"vi":"Cách này làm tròn xuống cả số có chữ số hàng chục từ 5 trở lên. Con hãy làm tròn từng số đến hàng trăm rồi mới trừ.","en":"This rounds down even when the tens digit is 5 or more. Round each number to the nearest hundred before subtracting."}},
            {"vi":"340 vé","en":"340 tickets","loi":{"vi":"Số này là hiệu thật chưa làm tròn. Đề bài yêu cầu làm tròn mỗi số trong bảng đến hàng trăm trước khi so sánh.","en":"This is the exact difference without rounding. The problem asks to round each number to the nearest hundred first."}},
            {"vi":"200 vé","en":"200 tickets","loi":{"vi":"Cách này lấy hai gian liền nhau trong bảng thay vì tìm gian nhiều nhất và gian ít nhất. Con hãy so hết cả bốn số.","en":"This compares two adjacent rows instead of the highest and lowest booths. Compare all four numbers first."}}],
          {"vi":"Làm tròn đến hàng trăm: Gian A được 1 200, Gian B được 1 600, Gian C được 1 300, Gian D được 1 500. Gian nhiều nhất hơn ít nhất là 1 600 − 1 200 = 400 vé.","en":"Rounded to hundreds: A is 1 200, B is 1 600, C is 1 300, D is 1 500. Highest minus lowest is 1 600 − 1 200 = 400 tickets."},
          {"loai":"bang","cot":[{"vi":"Gian hàng","en":"Booth"},{"vi":"Số vé","en":"Tickets"}],"hang":[["Gian A","1 240"],["Gian B","1 580"],["Gian C","1 320"],["Gian D","1 460"]],"alt":{"vi":"Bảng số vé 4 gian hàng: Gian A 1 240, Gian B 1 580, Gian C 1 320, Gian D 1 460.","en":"Table of tickets at 4 booths: Booth A 1 240, Booth B 1 580, Booth C 1 320, Booth D 1 460."}}),
        q("dc-conclude-tt6", "m3-data-compare", 1,
          {"vi":"Biểu đồ cột ghi lượng gạo trong ba kho lương thực. Bạn Tú nói: \"Kho B có nhiều gạo nhất và nhiều hơn Kho A đúng 15 000 kg.\" Tú nói đúng hay sai?","en":"The bar chart shows rice stored in three rice stores. Tu says: \"Store B has the most rice and has 15 000 kg more than Store A.\" Is Tu right or wrong?"},
          {"vi":"Đúng, Kho B có 40 000 kg và hơn Kho A 15 000 kg","en":"Right, as Store B has 40 000 kg, 15 000 kg more than A"},
          [{"vi":"Sai, vì Kho B chỉ hơn Kho A đúng 10 000 kg","en":"Wrong, as Store B only has 10 000 kg more than A","loi":{"vi":"Số này là hiệu giữa Kho B và Kho C chứ không phải Kho A. Con hãy nhìn kĩ chiều cao hai cột được nhắc tới.","en":"This is the difference between B and C, not B and A. Check the heights of the two named bars carefully."}},
            {"vi":"Sai, vì Kho B nhiều hơn Kho A tới 25 000 kg","en":"Wrong, as Store B has 25 000 kg more than A","loi":{"vi":"Cách này trừ nhầm mà quên nhớ ở hàng chục nghìn hoặc đọc nhầm vạch chia. Con hãy thử cộng ngược lại xem có bằng số cột cao nhất không.","en":"This misreads the scale or forgets to regroup. Add back to the smaller bar to check."}},
            {"vi":"Sai, vì Kho C mới là kho chứa nhiều gạo nhất","en":"Wrong, as Store C holds the most rice","loi":{"vi":"Con hãy so sánh chiều cao cả ba cột trên biểu đồ để xem cột nào cao nhất.","en":"Compare the heights of all three bars on the chart to see which is tallest."}}],
          {"vi":"Kho A có 25 000 kg, Kho B có 40 000 kg, Kho C có 30 000 kg. Kho B nhiều nhất và hơn Kho A 15 000 kg. Tú đúng.","en":"Store A has 25 000 kg, B has 40 000 kg, and C has 30 000 kg. B is highest and 40 000 − 25 000 = 15 000 kg more than A, so Tu is right."},
          {"loai":"cot","vach":5000,"cot":[{"nhan":{"vi":"Kho A","en":"Store A"},"so":25000},{"nhan":{"vi":"Kho B","en":"Store B"},"so":40000},{"nhan":{"vi":"Kho C","en":"Store C"},"so":30000}],"donVi":{"vi":"kg","en":"kg"},"alt":{"vi":"Biểu đồ cột lượng gạo: Kho A 25 000 kg, Kho B 40 000 kg, Kho C 30 000 kg.","en":"Bar chart of rice: Whse A 25 000 kg, Whse B 40 000 kg, Whse C 30 000 kg."}}),
        q("ch-kind-tt5", "m3-chance", 1,
          {"vi":"Hộp kín đựng bốn thẻ số như bảng. Nhắm mắt rút 1 thẻ, khả năng rút được thẻ có số lớn hơn 3 400 là thế nào?","en":"A sealed box holds four number cards shown in the table. Drawing 1 card blindly, how likely is it to get a number greater than 3 400?"},
          {"vi":"Chắc chắn","en":"Certain"},
          [{"vi":"Có thể","en":"Possible","loi":{"vi":"Con hãy so sánh từng số trong bảng với 3 400 từ hàng nghìn sang phải xem có thẻ nào bé hơn 3 400 không.","en":"Compare each number in the table with 3 400 from left to right to see if any card is smaller than 3 400."}},
            {"vi":"Không thể","en":"Impossible","loi":{"vi":"Không thể chỉ xảy ra khi không có thẻ nào thoả mãn. Con hãy so chữ số hàng trăm của các thẻ với 4.","en":"Impossible means no card satisfies the condition. Compare the hundreds digit of each card with 4."}},
            {"vi":"Chưa biết được vì chưa rút thử","en":"Cannot tell without drawing first","loi":{"vi":"Khi đã biết đủ cả bốn thẻ trong hộp, ta so sánh từng thẻ với 3 400 là biết ngay khả năng xảy ra.","en":"Since all four cards are known, comparing each card with 3 400 determines the likelihood right away."}}],
          {"vi":"Cả bốn thẻ 3 450, 3 540, 3 800 và 3 620 đều lớn hơn 3 400. Vì thẻ nào cũng thoả mãn nên việc rút được số lớn hơn 3 400 là chắc chắn.","en":"All four cards (3 450, 3 540, 3 800, 3 620) are greater than 3 400. Since every card works, it is certain."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số ghi","en":"Number"}],"hang":[["Thẻ A","3 450"],["Thẻ B","3 540"],["Thẻ C","3 800"],["Thẻ D","3 620"]],"alt":{"vi":"Bảng 4 thẻ số: Thẻ A 3 450, Thẻ B 3 540, Thẻ C 3 800, Thẻ D 3 620.","en":"Table of 4 cards: Card A 3 450, Card B 3 540, Card C 3 800, Card D 3 620."}}),
        q("ch-kind-tt6", "m3-chance", 3,
          {"vi":"Trong túi có 3 thẻ ghi số La Mã là IV, IX và VI. Bạn Minh nói: \"Nhắm mắt rút 1 thẻ thì có thể rút được thẻ số 11.\" Minh nói đúng hay sai?","en":"A bag holds 3 Roman numeral cards: IV, IX, and VI. Minh says: \"Drawing 1 card blindly, it is possible to get 11.\" Is Minh right or wrong?"},
          {"vi":"Sai, vì không có thẻ số 11 nên là không thể","en":"Wrong, as there is no 11 card so it is impossible"},
          [{"vi":"Đúng, vì thẻ IX là số 11","en":"Right, as card IX is 11","loi":{"vi":"Cách này đọc nhầm vị trí dấu I đứng trước X. Dấu nhỏ đứng trước dấu lớn thì cộng hay trừ?","en":"This misreads I before X. When a smaller numeral comes before a larger one, do you add or subtract?"}},
            {"vi":"Sai, vì chắc chắn rút được thẻ số 11","en":"Wrong, as it is certain to draw 11","loi":{"vi":"Con hãy đổi cả ba thẻ IV, IX và VI sang số thường để xem trong túi có thẻ 11 nào không.","en":"Convert IV, IX, and VI into regular numbers to check if any card is 11."}},
            {"vi":"Đúng, vì ghép thẻ IV và VI được số 11","en":"Right, as IV and VI combine to 11","loi":{"vi":"Mỗi lần chỉ rút 1 thẻ duy nhất, không ghép hai thẻ lại. Con hãy đọc giá trị từng thẻ một.","en":"You draw only 1 card, not two combined. Read the value of each single card."}}],
          {"vi":"Đổi sang số thường: IV là 4, IX là 9, VI là 6. Trong túi không có thẻ số 11 (XI) nên việc rút ra số 11 là không thể, vậy Minh nói sai.","en":"In regular numbers, IV is 4, IX is 9, and VI is 6. There is no 11 (XI) card, so drawing 11 is impossible and Minh is wrong."}),
        q("ch-make-tt5", "m3-chance", 0,
          {"vi":"Biểu đồ tranh cho biết số viên bi ba màu trong lọ (mỗi hình ứng với 4 viên). Muốn nhắm mắt lấy chắc chắn ra bi Đỏ, cần bỏ ra khỏi lọ ít nhất bao nhiêu viên bi?","en":"The pictogram shows marbles in a jar (each icon equals 4 marbles). To be certain of picking a Red marble blindly, at least how many marbles must be removed?"},
          {"vi":"16 viên","en":"16 marbles"},
          [{"vi":"4 viên","en":"4 marbles","loi":{"vi":"Số này mới là tổng số hình biểu tượng của hai màu kia, chưa nhân với số viên bi của mỗi hình.","en":"This counts only the icons for the other two colours without multiplying by 4 marbles per icon."}},
            {"vi":"12 viên","en":"12 marbles","loi":{"vi":"Số này là số viên bi Đỏ đang có trong lọ. Muốn chắc chắn lấy bi Đỏ, con phải bỏ hết bi màu nào?","en":"This is the number of Red marbles in the jar. To be certain of picking Red, which colours must you remove?"}},
            {"vi":"10 viên","en":"10 marbles","loi":{"vi":"Cách này mới bỏ hết một màu khác mà vẫn còn lại màu thứ ba trong lọ. Con hãy tính tổng tất cả các viên không phải màu Đỏ.","en":"This removes only one other colour and leaves the third colour inside. Add all non-Red marbles together."}}],
          {"vi":"Bi Xanh có 10 viên, bi Vàng có 6 viên. Để chắc chắn lấy bi Đỏ, cần bỏ hết bi Xanh và Vàng: 10 + 6 = 16 viên.","en":"Blue has 10 marbles (2.5 icons) and Yellow has 6 (1.5 icons). Removing all non-Red marbles takes 10 + 6 = 16 marbles."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"viên bi","en":"marbles"},"hang":[{"nhan":{"vi":"Đỏ","en":"Red"},"soHinh":3},{"nhan":{"vi":"Xanh","en":"Blue"},"soHinh":2.5},{"nhan":{"vi":"Vàng","en":"Yellow"},"soHinh":1.5}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 4 viên bi): Đỏ 3 hình, Xanh 2 hình rưỡi, Vàng 1 hình rưỡi.","en":"Pictogram (4 marbles per icon): Red 3 icons, Blue 2.5 icons, Yellow 1.5 icons."}}),
        q("ch-make-tt6", "m3-chance", 2,
          {"vi":"Bảng ghi số khối gỗ trong bốn hộp kín (LP là khối lập phương). Nếu lấy bớt 2 khối trụ, hộp nào không còn khối nào lăn được?","en":"The table lists the wooden blocks in four boxes (cyl: cylinder, sph: sphere). If 2 cylinders are taken out, which box has no rolling block left?"},
          {"vi":"Hộp 3","en":"Box 3"},
          [{"vi":"Hộp 1","en":"Box 1","loi":{"vi":"Sau khi lấy 2 khối trụ ra, hộp này vẫn còn khối cầu có mặt cong nên vẫn lăn được. Con hãy kiểm tra từng hộp.","en":"After removing 2 cylinders, this box still has spheres that roll. Check the remaining blocks in each box."}},
            {"vi":"Hộp 2","en":"Box 2","loi":{"vi":"Hộp này không có khối trụ mà lại có khối cầu lăn được. Con hãy nhớ những khối nào có mặt cong lăn được.","en":"This box has no cylinders and contains rolling spheres. Recall which solids have curved faces and can roll."}},
            {"vi":"Hộp 4","en":"Box 4","loi":{"vi":"Lấy hết 2 khối trụ ở hộp này xong vẫn còn lại 1 khối cầu lăn được. Con hãy tìm hộp không còn khối nào lăn được.","en":"Even after removing 2 cylinders, 1 rolling sphere remains here. Find the box with zero rolling blocks left."}}],
          {"vi":"Khối trụ và khối cầu đều lăn được; khối lập phương và khối hộp chữ nhật không lăn được. Ở Hộp 3, bỏ 2 khối trụ chỉ còn 5 khối lập phương nên không thể lấy khối lăn được.","en":"Cylinders and spheres roll; cubes and cuboids do not. Removing 2 cylinders from Box 3 leaves only 5 cubes, making a rolling block impossible."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Khối bên trong","en":"Blocks inside"}],"hang":[["Hộp 1",{"vi":"4 cầu, 2 trụ","en":"4 sph, 2 cyl"}],["Hộp 2",{"vi":"5 LP, 3 cầu","en":"5 cube, 3 sph"}],["Hộp 3",{"vi":"5 LP, 2 trụ","en":"5 cube, 2 cyl"}],["Hộp 4",{"vi":"2 trụ, 1 cầu","en":"2 cyl, 1 sph"}]],"alt":{"vi":"Bảng 4 hộp: Hộp 1 (4 cầu, 2 trụ), Hộp 2 (5 lập phương, 3 cầu), Hộp 3 (5 lập phương, 2 trụ), Hộp 4 (2 trụ, 1 cầu).","en":"Table of 4 boxes: Box 1 (4 spheres, 2 cylinders), Box 2 (5 cubes, 3 spheres), Box 3 (5 cubes, 2 cylinders), Box 4 (2 cylinders, 1 sphere)."}})
      ]
    },
    {
      id: "toan3-kh-so-lon-cong-tru", title: {"vi":"Toán 3 · Ghép hai bài: số và cộng trừ đến 100 000","en":"Maths 3 · Two lessons in one: numbers, adding and taking away to 100 000"}, goal: GOAL,
      levels: [
        lv("n5-read", "Đọc, viết số có năm chữ số", "Reading and writing five-digit numbers"),
        lv("n5-compare", "So sánh số có năm chữ số", "Comparing five-digit numbers"),
        lv("n5-round", "Làm tròn đến hàng nghìn, chục nghìn", "Rounding to thousands and ten thousands"),
        lv("o5-add", "Cộng trong phạm vi 100 000", "Adding within 100 000"),
        lv("o5-sub", "Trừ trong phạm vi 100 000", "Subtracting within 100 000"),
        lv("o5-story", "Chọn phép cộng hay phép trừ", "Choosing to add or subtract")
      ],
      questions: [
        q("n5-read-tt5", "m3-numbers-100000", 2,
          {"vi":"Kho sách quận có số sách gồm 4 chục nghìn, 5 nghìn và 2 trăm cuốn (các hàng khác là 0). Sau khi chuyển đi 12 600 cuốn, kho còn bao nhiêu cuốn sách?","en":"A district library has 4 ten-thousands, 5 thousands, and 2 hundreds of books (other places 0). After shipping 12 600 books away, how many books remain?"},
          {"vi":"32 600 cuốn","en":"32 600 books"},
          [{"vi":"33 600 cuốn","en":"33 600 books","loi":{"vi":"Cách này quên cộng 1 nhớ sang hàng nghìn sau khi lấy 12 trừ 6 ở hàng trăm. Con hãy cộng ngược kết quả với 12 600 để kiểm tra.","en":"This forgets to regroup 1 at the thousands place after 12 − 6. Add 12 600 back to check."}},
            {"vi":"27 920 cuốn","en":"27 920 books","loi":{"vi":"Cách này viết nhầm số sách lúc đầu thành 40 520 vì đặt sai hàng nghìn và hàng trăm. Con hãy xếp lại năm hàng số.","en":"This writes the starting number as 40 520 by misplacing thousands and hundreds. Rebuild the 5-digit number carefully."}},
            {"vi":"57 800 cuốn","en":"57 800 books","loi":{"vi":"Cách này làm phép cộng thay vì phép trừ. Sách được chuyển đi thì số sách trong kho tăng lên hay giảm đi?","en":"This adds instead of subtracting. When books are shipped away, does the library have more or fewer books?"}}],
          {"vi":"Số sách ban đầu là 45 200 cuốn. Sau khi chuyển đi 12 600 cuốn, kho còn lại 45 200 − 12 600 = 32 600 cuốn sách.","en":"The library starts with 45 200 books. After shipping 12 600 away, 45 200 − 12 600 = 32 600 books remain."}),
        q("n5-read-tt6", "m3-numbers-100000", 0,
          {"vi":"Để tìm giá trị của chữ số 2 trong tích 13 214 × 4, bạn Quyên làm theo sơ đồ sau. Quyên sai ở bước nào?","en":"To find the value of digit 2 in the product 13 214 × 4, Quyen follows this chart. Which step is wrong?"},
          {"vi":"Không có bước nào sai","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy đặt tính 13 214 × 4 từ phải sang trái và kiểm tra từng lượt nhớ xem kết quả có khớp không.","en":"Multiply 13 214 × 4 from right to left and check each regrouping step yourself."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Con hãy đếm từ phải sang trái (đơn vị, chục, trăm, nghìn) để xác định hàng của chữ số 2 trong tích.","en":"Count places from right to left (ones, tens, hundreds, thousands) to check the place of digit 2 in the product."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy tự tính phép nhân trên giấy nháp rồi đếm hàng của chữ số 2 để đối chiếu từng ô trong sơ đồ.","en":"Compute the product on rough paper and check the place of digit 2 against each box in the chart."}}],
          {"vi":"Bước 1 đúng: 13 214 × 4 = 52 856. Bước 2 đúng: trong 52 856, chữ số 2 đứng ở hàng nghìn nên có giá trị 2 000. Vậy Quyên không sai bước nào.","en":"Step 1 is right: 13 214 × 4 = 52 856. Step 2 is right: digit 2 is in the thousands place, worth 2 000. So no step is wrong."},
          {"loai":"day","o":[{"vi":"B1: Tính tích ra 52 856","en":"S1: Product is 52 856"},{"vi":"B2: Chữ số 2 là 2 000","en":"S2: Digit 2 is worth 2 000"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là 13 214 × 4 = 52 856; B2 là Chữ số 2 là 2 000.","en":"2-step chart: S1 is 13 214 × 4 = 52 856; S2 is Digit 2 is worth 2 000."}}),
        q("n5-compare-tt5", "m3-numbers-100000", 3,
          {"vi":"Xưởng A may được 17 650 áo tháng Một và 14 850 áo tháng Hai. Cả hai tháng, Xưởng B may 32 490 áo, Xưởng C may 32 505 áo. Xếp ba xưởng theo tổng số áo từ nhiều nhất đến ít nhất.","en":"Factory A sewed 17 650 shirts in January and 14 850 in February. Over both months, Factory B sewed 32 490 shirts and Factory C sewed 32 505. Order the factories from most to fewest shirts."},
          {"vi":"Xưởng C, Xưởng A, Xưởng B","en":"Factory C, Factory A, Factory B"},
          [{"vi":"Xưởng C, Xưởng B, Xưởng A","en":"Factory C, Factory B, Factory A","loi":{"vi":"Cách này quên nhớ ở hàng trăm hoặc hàng nghìn khi cộng số áo của Xưởng A. Con hãy đặt tính cộng lại rồi so sánh.","en":"This misses a carry when adding Factory A's shirts. Re-add carefully and compare again."}},
            {"vi":"Xưởng A, Xưởng C, Xưởng B","en":"Factory A, Factory C, Factory B","loi":{"vi":"Con hãy so sánh chữ số hàng đơn vị của tổng Xưởng A với Xưởng C khi cả bốn hàng bên trái đều giống nhau.","en":"Compare the ones digits of Factory A and Factory C once the first four digits match."}},
            {"vi":"Xưởng B, Xưởng A, Xưởng C","en":"Factory B, Factory A, Factory C","loi":{"vi":"Thứ tự này đang xếp từ ít nhất đến nhiều nhất, ngược yêu cầu đề bài. Con hãy đọc lại chiều sắp xếp.","en":"This orders from fewest to most instead of most to fewest. Reread the required order."}}],
          {"vi":"Xưởng A may 17 650 + 14 850 = 32 500 áo. Vì 32 505 lớn hơn 32 500 và 32 490 nên xếp Xưởng C, Xưởng A, Xưởng B.","en":"Factory A sewed 17 650 + 14 850 = 32 500 shirts. Comparing left to right gives 32 505, 32 500, 32 490, so C, A, B."}),
        q("n5-compare-tt6", "m3-numbers-100000", 1,
          {"vi":"Hộp rút thăm có bốn thẻ mã số như bảng. Nhắm mắt rút 1 thẻ, khả năng rút được thẻ có số bé hơn 48 500 là thế nào?","en":"A draw box holds four code cards shown in the table. Drawing 1 card blindly, how likely is it to get a number less than 48 500?"},
          {"vi":"Không thể","en":"Impossible"},
          [{"vi":"Có thể","en":"Possible","loi":{"vi":"Con hãy so sánh từng mã số trong bảng với 48 500 từ hàng chục nghìn sang phải xem có thẻ nào bé hơn 48 500 không.","en":"Compare each code in the table with 48 500 from left to right to see if any code is below 48 500."}},
            {"vi":"Chắc chắn","en":"Certain","loi":{"vi":"Chắc chắn nghĩa là thẻ nào cũng bé hơn 48 500. Con hãy kiểm tra hàng chục nghìn và hàng trăm của bốn thẻ.","en":"Certain means every card is less than 48 500. Recheck the ten-thousands and hundreds digits of all four cards."}},
            {"vi":"Chưa biết được vì chưa rút thử","en":"Cannot tell without drawing first","loi":{"vi":"Khi biết đủ mọi thẻ trong hộp, ta chỉ cần so từng thẻ với 48 500 là kết luận được ngay.","en":"Knowing every card in the box lets us compare each one with 48 500 and decide immediately."}}],
          {"vi":"Cả bốn thẻ 48 900, 50 120, 54 080 và 49 850 đều lớn hơn 48 500. Không có thẻ nào bé hơn 48 500 nên sự kiện này là không thể.","en":"All four codes (48 900, 50 120, 54 080, 49 850) are greater than 48 500. Since none is below 48 500, it is impossible."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Mã số","en":"Code"}],"hang":[["Mã 1","48 900"],["Mã 2","50 120"],["Mã 3","54 080"],["Mã 4","49 850"]],"alt":{"vi":"Bảng 4 thẻ mã số: Mã 1 là 48 900, Mã 2 là 50 120, Mã 3 là 54 080, Mã 4 là 49 850.","en":"Table of 4 code cards: Code 1 is 48 900, Code 2 is 50 120, Code 3 is 54 080, Code 4 is 49 850."}}),
        q("n5-round-tt5", "m3-numbers-100000", 1,
          {"vi":"Mỗi thùng trà có 12 150 gói nhỏ. Cửa hàng nhập 3 thùng như thế. Làm tròn tổng số gói trà đến hàng nghìn thì được khoảng bao nhiêu gói?","en":"Each crate holds 12 150 tea bags. A store orders 3 crates. Rounded to the nearest thousand, about how many tea bags is that in total?"},
          {"vi":"36 000 gói","en":"36 000 bags"},
          [{"vi":"37 000 gói","en":"37 000 bags","loi":{"vi":"Cách này làm tròn lên dù chữ số hàng trăm bé hơn 5. Con hãy tính đúng tổng số gói rồi nhìn chữ số hàng trăm.","en":"This rounds up even though the hundreds digit is under 5. Compute the exact total and check the hundreds digit."}},
            {"vi":"40 000 gói","en":"40 000 bags","loi":{"vi":"Số này đã làm tròn đến hàng chục nghìn thay vì hàng nghìn. Con hãy đọc lại hàng làm tròn đề bài yêu cầu.","en":"This rounds to ten-thousands instead of thousands. Recheck the required rounding place."}},
            {"vi":"36 500 gói","en":"36 500 bags","loi":{"vi":"Số này mới làm tròn đến hàng trăm, chưa phải hàng nghìn. Khi làm tròn đến hàng nghìn, ba chữ số cuối phải là 0.","en":"This rounds to hundreds, not thousands. Rounding to thousands ends with three zeros."}}],
          {"vi":"Tổng số gói trà là 12 150 × 3 = 36 450 gói. Vì chữ số hàng trăm là 4 bé hơn 5 nên làm tròn đến hàng nghìn được 36 000 gói.","en":"Total tea bags are 12 150 × 3 = 36 450. Since the hundreds digit is 4 (under 5), rounding to thousands gives 36 000 bags."}),
        q("n5-round-tt6", "m3-numbers-100000", 3,
          {"vi":"Biểu đồ ghi lượt khách ba tháng của công viên. Bạn Thảo nói: \"Làm tròn Tháng 6 đến hàng chục nghìn được 20 000, bằng Tháng 8 sau khi làm tròn hàng chục nghìn.\" Thảo đúng hay sai?","en":"The bar chart shows water-park visitors over three months. Thao says: \"Rounding June to ten-thousands gives 20 000, equal to August rounded to ten-thousands.\" Is Thao right?"},
          {"vi":"Sai, vì Tháng 6 làm tròn lên thành 30 000 lượt","en":"Wrong, as June rounds up to 30 000 visitors"},
          [{"vi":"Đúng, vì cả hai tháng đều làm tròn được 20 000 lượt","en":"Right, as both months round to 20 000 visitors","loi":{"vi":"Khi làm tròn đến hàng chục nghìn, chữ số hàng nghìn là 5 thì phải làm tròn lên hay xuống? Con hãy kiểm tra lại Tháng 6.","en":"When rounding to ten-thousands, does a thousands digit of 5 round up or down? Recheck June."}},
            {"vi":"Sai, vì Tháng 8 làm tròn xuống thành 10 000 lượt","en":"Wrong, as August rounds down to 10 000 visitors","loi":{"vi":"Số khách Tháng 8 có chữ số hàng nghìn là 5 nên cũng phải làm tròn lên. Con hãy kiểm tra lại cả Tháng 6 lẫn Tháng 8.","en":"August also has 5 in the thousands place, so it rounds up too. Recheck both June and August."}},
            {"vi":"Sai, vì Tháng 6 làm tròn thành 40 000 lượt","en":"Wrong, as June rounds to 40 000 visitors","loi":{"vi":"Cách này đọc nhầm sang cột Tháng 7. Con hãy đối chiếu đúng nhãn từng cột trên biểu đồ.","en":"This reads the July bar by mistake. Match each month label to its own bar."}}],
          {"vi":"Tháng 6 có 25 000 lượt, hàng nghìn là 5 nên làm tròn đến hàng chục nghìn lên 30 000 lượt (còn Tháng 8 là 15 000 lên 20 000). Vậy Thảo nói sai.","en":"June has 25 000 visitors, which rounds up to 30 000 (while August's 15 000 rounds up to 20 000). Thus Thao is wrong."},
          {"loai":"cot","vach":5000,"cot":[{"nhan":{"vi":"Tháng 6","en":"Jun"},"so":25000},{"nhan":{"vi":"Tháng 7","en":"Jul"},"so":35000},{"nhan":{"vi":"Tháng 8","en":"Aug"},"so":15000}],"donVi":{"vi":"lượt","en":"visits"},"alt":{"vi":"Biểu đồ cột lượt khách: Tháng 6 là 25 000, Tháng 7 là 35 000, Tháng 8 là 15 000 lượt.","en":"Bar chart of visitors: Jun 25 000, Jul 35 000, Aug 15 000 visits."}}),
        q("o5-add-tt5", "m3-ops-100000", 0,
          {"vi":"Buổi sáng bưu điện phân loại 26 480 lá thư, buổi chiều phân loại 18 760 lá thư. Làm tròn tổng số thư cả ngày đến hàng nghìn thì được khoảng bao nhiêu lá thư?","en":"A post office sorted 26 480 letters in the morning and 18 760 in the afternoon. Rounded to the nearest thousand, about how many letters were sorted in total?"},
          {"vi":"45 000 lá thư","en":"45 000 letters"},
          [{"vi":"46 000 lá thư","en":"46 000 letters","loi":{"vi":"Cách này cộng đúng nhưng làm tròn lên dù chữ số hàng trăm bé hơn 5. Con hãy nhìn kĩ chữ số hàng trăm của tổng.","en":"The sum is right, but this rounds up even though the hundreds digit is under 5. Check the hundreds digit of the total."}},
            {"vi":"44 000 lá thư","en":"44 000 letters","loi":{"vi":"Cách này quên cộng 1 nhớ sang hàng nghìn khi đặt tính cộng. Con hãy đặt tính lại rồi thử bằng phép trừ.","en":"This forgets to carry 1 to the thousands place when adding. Re-add and check by subtracting."}},
            {"vi":"50 000 lá thư","en":"50 000 letters","loi":{"vi":"Số này đã làm tròn đến hàng chục nghìn thay vì hàng nghìn. Con hãy đọc kĩ hàng làm tròn đề bài yêu cầu.","en":"This rounds to ten-thousands instead of thousands. Recheck which place value to round to."}}],
          {"vi":"Tổng số thư cả ngày là 26 480 + 18 760 = 45 240 lá thư. Vì chữ số hàng trăm là 2 bé hơn 5 nên làm tròn đến hàng nghìn được 45 000 lá thư.","en":"Total letters: 26 480 + 18 760 = 45 240. Since the hundreds digit is 2 (under 5), rounding to thousands gives 45 000 letters."}),
        q("o5-add-tt6", "m3-ops-100000", 2,
          {"vi":"Bảng ghi số sách ở hai phòng đọc của bốn khu thư viện. Khu nào có tổng số sách nhiều nhất?","en":"The table shows books in two reading rooms at four libraries. Which library has the most books in total?"},
          {"vi":"Khu D","en":"Zone D"},
          [{"vi":"Khu A","en":"Zone A","loi":{"vi":"Tổng của khu này đứng gần nhất nhưng chưa phải lớn nhất. Con hãy cộng cẩn thận cả hai phòng của từng khu rồi so sánh.","en":"This total is close, but not the highest. Carefully add both rooms for every zone and compare."}},
            {"vi":"Khu B","en":"Zone B","loi":{"vi":"Khu này có phòng đọc 1 nhiều sách nhất, nhưng đề hỏi tổng cả hai phòng. Con hãy cộng hai số ở mỗi hàng.","en":"This zone has the biggest Room 1, but the question asks for the total of both rooms. Sum each row."}},
            {"vi":"Khu C","en":"Zone C","loi":{"vi":"Hai phòng của khu này khá đều nhau nhưng tổng vẫn thấp hơn các khu khác. Con hãy cộng từng hàng và so sánh lại.","en":"Both rooms here are balanced, yet the sum is still smaller. Recompute and compare all four row totals."}}],
          {"vi":"Tính tổng từng khu: Khu A là 31 300, Khu B là 31 100, Khu C là 31 000, Khu D là 13 900 + 17 500 = 31 400 cuốn. Vậy Khu D nhiều nhất.","en":"Totals: Zone A 31 300, Zone B 31 100, Zone C 31 000, Zone D 13 900 + 17 500 = 31 400 books. Zone D is highest."},
          {"loai":"bang","cot":[{"vi":"Khu","en":"Zone"},{"vi":"Phòng 1","en":"Room 1"},{"vi":"Phòng 2","en":"Room 2"}],"hang":[["Khu A","14 500","16 800"],["Khu B","18 200","12 900"],["Khu C","15 600","15 400"],["Khu D","13 900","17 500"]],"alt":{"vi":"Bảng số sách hai phòng: Khu A (14 500; 16 800), Khu B (18 200; 12 900), Khu C (15 600; 15 400), Khu D (13 900; 17 500).","en":"Table of books in two rooms: Zone A (14 500; 16 800), Zone B (18 200; 12 900), Zone C (15 600; 15 400), Zone D (13 900; 17 500)."}}),
        q("o5-sub-tt5", "m3-ops-100000", 2,
          {"vi":"Đội thiện nguyện mua 4 thùng vở, mỗi thùng có 12 500 quyển. Sau khi tặng 16 450 quyển cho học sinh vùng cao, đội còn lại bao nhiêu quyển vở?","en":"A charity buys 4 crates of 12 500 notebooks each. After donating 16 450 notebooks, how many notebooks remain?"},
          {"vi":"33 550 quyển","en":"33 550 notebooks"},
          [{"vi":"34 550 quyển","en":"34 550 notebooks","loi":{"vi":"Cách này quên cộng 1 nhớ sang hàng nghìn khi trừ từ số tròn chục nghìn. Con hãy cộng ngược kết quả với 16 450 để thử lại.","en":"This forgets to regroup 1 at the thousands place. Add 16 450 back to test your answer."}},
            {"vi":"44 550 quyển","en":"44 550 notebooks","loi":{"vi":"Cách này quên nhớ ở hàng chục nghìn khi trừ. Con hãy đặt tính thẳng cột và kiểm tra lại bằng phép cộng.","en":"This forgets to regroup at the ten-thousands place. Line up the columns and check by adding."}},
            {"vi":"66 450 quyển","en":"66 450 notebooks","loi":{"vi":"Cách này cộng số vở đã tặng vào thay vì trừ đi. Tặng bớt vở đi thì số vở còn lại nhiều hơn hay ít hơn lúc đầu?","en":"This adds the donated notebooks instead of subtracting. After donating, should fewer or more notebooks remain?"}}],
          {"vi":"Tổng số vở đã mua là 12 500 × 4 = 50 000 quyển. Số vở còn lại là 50 000 − 16 450 = 33 550 quyển.","en":"Total notebooks bought: 12 500 × 4 = 50 000. Remaining notebooks: 50 000 − 16 450 = 33 550."}),
        q("o5-sub-tt6", "m3-ops-100000", 0,
          {"vi":"Để lấy 30 000 trừ đi số \"bốn nghìn không trăm linh tám\", bạn Toàn làm theo sơ đồ sau. Toàn sai ở bước nào?","en":"To subtract \"four thousand and eight\" from 30 000, Toan follows this chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy kiểm tra cách viết số \"bốn nghìn không trăm linh tám\" với các chữ số 0 giữ chỗ, rồi tự thử lại phép trừ bằng phép cộng.","en":"Check how \"four thousand and eight\" uses zero placeholders, then test the subtraction by adding back."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy kiểm tra riêng từng bước: cách viết số có bốn chữ số ở ô đầu và phép cộng ngược ở ô sau.","en":"Check each step separately: writing the 4-digit number in the first box and checking the subtraction by addition in the second."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con hãy lấy kết quả ở ô cuối cộng ngược lại với số trừ xem có ra đúng 30 000 không.","en":"Add the final result back to the subtracted number to see whether you get 30 000."}}],
          {"vi":"Bước 1 viết đúng số 4 008. Ở Bước 2, 30 000 − 4 008 phải bằng 25 992 (Toàn trừ ngược 8 − 0 nên sai). Vậy Bước 2 sai.","en":"Step 1 rightly writes 4 008. In Step 2, 30 000 − 4 008 is 25 992 (Toan subtracted 8 − 0 backwards). Thus Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Số trừ là 4 008","en":"S1: Number is 4 008"},{"vi":"B2: Hiệu là 26 008","en":"S2: Difference is 26 008"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là Số trừ là 4 008; B2 là 30 000 − 4 008 = 26 008.","en":"2-step chart: S1 is Number is 4 008; S2 is 30 000 − 4 008 = 26 008."}}),
        q("o5-story-tt5", "m3-ops-100000", 3,
          {"vi":"Biểu đồ cột ghi số vỏ chai nhựa hai trường thu gom. Trường C thu gom ít hơn Trường A là 5 000 chai. Cả Trường B và Trường C thu gom tất cả bao nhiêu chai?","en":"The bar chart shows plastic bottles collected by two schools. School C collected 5 000 fewer bottles than School A. How many bottles did School B and School C collect together?"},
          {"vi":"50 000 chai","en":"50 000 bottles"},
          [{"vi":"30 000 chai","en":"30 000 bottles","loi":{"vi":"Số này mới là số chai của riêng Trường C. Con cần cộng thêm số chai của Trường B trên biểu đồ.","en":"This is only School C's total. Remember to add School B's bottles from the chart."}},
            {"vi":"60 000 chai","en":"60 000 bottles","loi":{"vi":"Cách này cộng thêm 5 000 thay vì trừ bớt khi tìm Trường C. Trường C thu gom ít hơn hay nhiều hơn Trường A?","en":"This adds 5 000 instead of subtracting for School C. Did School C collect fewer or more bottles than School A?"}},
            {"vi":"65 000 chai","en":"65 000 bottles","loi":{"vi":"Cách này cộng số chai của Trường A với Trường C thay vì Trường B với Trường C. Con hãy đọc lại đề hỏi hai trường nào.","en":"This adds School A and School C instead of School B and School C. Reread which two schools to combine."}}],
          {"vi":"Trường A có 35 000 chai, Trường B có 20 000 chai. Trường C có 35 000 − 5 000 = 30 000 chai. Tổng B và C là 50 000 chai.","en":"School A has 35 000 and B has 20 000 bottles. School C has 35 000 − 5 000 = 30 000. Together B and C have 20 000 + 30 000 = 50 000 bottles."},
          {"loai":"cot","vach":5000,"cot":[{"nhan":{"vi":"Trường A","en":"School A"},"so":35000},{"nhan":{"vi":"Trường B","en":"School B"},"so":20000}],"donVi":{"vi":"chai","en":"bottles"},"alt":{"vi":"Biểu đồ cột số chai: Trường A 35 000 chai, Trường B 20 000 chai.","en":"Bar chart of bottles: School A 35 000, School B 20 000 bottles."}}),
        q("o5-story-tt6", "m3-ops-100000", 1,
          {"vi":"Đội 1 trồng 28 400 cây, nhiều hơn Đội 2 là 4 600 cây. Đội 3 trồng 24 100 cây. Bạn Khoa nói: \"Đội 2 trồng ít hơn Đội 3 vì Đội 2 chỉ trồng 23 800 cây.\" Khoa nói đúng hay sai?","en":"Team 1 planted 28 400 trees, which is 4 600 more than Team 2. Team 3 planted 24 100 trees. Khoa says: \"Team 2 planted fewer than Team 3, with 23 800 trees.\" Is Khoa right?"},
          {"vi":"Đúng, vì Đội 2 trồng 23 800 cây, ít hơn 24 100 cây","en":"Right, as Team 2 planted 23 800 trees, fewer than 24 100"},
          [{"vi":"Sai, vì Đội 2 trồng 33 000 cây, nhiều hơn Đội 3","en":"Wrong, as Team 2 planted 33 000 trees, more than Team 3","loi":{"vi":"Cách này thấy chữ \"nhiều hơn\" liền cộng thêm. Đội 1 nhiều hơn Đội 2 thì Đội 2 trồng nhiều hơn hay ít hơn Đội 1?","en":"This adds just because it sees \"more than\". If Team 1 planted more than Team 2, did Team 2 plant more or fewer?"}},
            {"vi":"Sai, vì Đội 2 trồng 24 800 cây, nhiều hơn Đội 3","en":"Wrong, as Team 2 planted 24 800 trees, more than Team 3","loi":{"vi":"Cách này quên cộng 1 nhớ sang hàng nghìn khi trừ. Con hãy thử cộng ngược lại với 4 600 để kiểm tra.","en":"This forgets to regroup 1 at the thousands place. Add 4 600 back to check."}},
            {"vi":"Sai, vì 23 800 cây nhiều hơn 24 100 cây","en":"Wrong, as 23 800 trees is more than 24 100 trees","loi":{"vi":"Con hãy so sánh hai số từ trái sang phải: hàng chục nghìn giống nhau thì so tiếp hàng nghìn.","en":"Compare the two numbers from left to right: ten-thousands match, so compare the thousands digits."}}],
          {"vi":"Đội 1 nhiều hơn Đội 2 nên Đội 2 trồng 28 400 − 4 600 = 23 800 cây. Vì 23 800 bé hơn 24 100 nên Đội 2 trồng ít hơn Đội 3. Khoa nói đúng.","en":"Team 2 planted 28 400 − 4 600 = 23 800 trees. Since 23 800 is less than 24 100, Team 2 planted fewer than Team 3. Khoa is right."})
      ]
    },
    {
      id: "toan3-kh-nhan-chia-la-ma", title: {"vi":"Toán 3 · Ghép hai bài: nhân chia số lớn và số La Mã","en":"Maths 3 · Two lessons in one: multiplying, dividing and Roman numerals"}, goal: GOAL,
      levels: [
        lv("m5-mul", "Nhân số có năm chữ số", "Multiplying five-digit numbers"),
        lv("m5-div", "Chia số có năm chữ số", "Dividing five-digit numbers"),
        lv("m5-story", "Bài toán nhân, chia có hai bước", "Two-step word problems with multiplying and dividing"),
        lv("ro-read", "Đọc, viết số La Mã", "Reading and writing Roman numerals"),
        lv("ro-clock", "Đồng hồ số La Mã", "Roman numeral clocks")
      ],
      questions: [
        q("m5-mul-tt5", "m3-muldiv-100000", 1,
          {"vi":"Mỗi ngày nhà in in được 13 406 trang sách. Sau 5 ngày, chữ số hàng nghìn trong tổng số trang sách in được có giá trị là bao nhiêu?","en":"A print shop prints 13 406 pages per day. After 5 days, what is the value of the thousands digit in the total number of pages printed?"},
          {"vi":"7 000","en":"7 000"},
          [{"vi":"5 000","en":"5 000","loi":{"vi":"Cách này quên cộng số nhớ từ hàng trăm sang hàng nghìn khi nhân. Con hãy đặt tính nhân lại từ phải sang trái.","en":"This forgets to add the carry from hundreds to thousands when multiplying. Recompute from right to left."}},
            {"vi":"700","en":"700","loi":{"vi":"Chữ số ở hàng nghìn không mang giá trị trăm. Con hãy đếm hàng từ phải sang trái trong tích vừa tính.","en":"A digit in the thousands place is not worth hundreds. Count place values from right to left in the product."}},
            {"vi":"70 000","en":"70 000","loi":{"vi":"Cách này nhầm hàng nghìn thành hàng chục nghìn. Con hãy kiểm tra lại vị trí từng hàng trong số có năm chữ số.","en":"This confuses the thousands place with the ten-thousands place. Recheck the place positions in the 5-digit product."}}],
          {"vi":"Tổng số trang sách là 13 406 × 5 = 67 030 trang. Trong số 67 030, chữ số hàng nghìn là 7 nên có giá trị 7 000.","en":"Total pages: 13 406 × 5 = 67 030. In 67 030, the thousands digit is 7, which has a value of 7 000."}),
        q("m5-mul-tt6", "m3-muldiv-100000", 3,
          {"vi":"Kho có 2 kệ, mỗi kệ xếp 16 250 quyển vở, và 8 500 quyển để dưới sàn. Để tính tổng số vở, bạn Khánh làm theo sơ đồ sau. Khánh sai ở bước nào?","en":"A warehouse has 2 shelves of 16 250 notebooks each, plus 8 500 on the floor. To find the total, Khanh follows this chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Con hãy đặt tính riêng phép nhân ở ô đầu từ phải sang trái, rồi kiểm tra luôn phép cộng ở ô sau.","en":"Multiply the first step from right to left yourself, and also verify the addition in the second box."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy kiểm tra riêng từng bước: kết quả phép nhân ở ô đầu và phép cộng hai số ở ô sau xem ô nào tính đúng.","en":"Check each step separately: verify the multiplication in the first box and the addition in the second box."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con hãy chú ý lượt nhân 2 × 5 ở hàng chục trong phép nhân đầu tiên xem có nhớ sang hàng trăm không.","en":"Check 2 × 5 in the tens place of the first multiplication to see if there is a carry to the hundreds."}}],
          {"vi":"Ở Bước 1, 16 250 × 2 phải bằng 32 500 (Khánh quên nhớ 1 từ hàng chục sang hàng trăm nên ra 32 400). Vậy Bước 1 sai.","en":"In Step 1, 16 250 × 2 equals 32 500 (Khanh forgot to carry 1 from tens to hundreds). Thus Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Hai kệ có 32 400 quyển","en":"S1: Two shelves: 32 400"},{"vi":"B2: Cộng sàn ra 40 900 quyển","en":"S2: Add floor: 40 900"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là 16 250 × 2 = 32 400; B2 là 32 400 + 8 500 = 40 900.","en":"2-step chart: S1 is 16 250 × 2 = 32 400; S2 is 32 400 + 8 500 = 40 900."}}),
        q("m5-div-tt5", "m3-muldiv-100000", 0,
          {"vi":"Xưởng xếp đều 24 036 chiếc huy hiệu vào các thùng đánh số từ I đến VI. Mỗi thùng có bao nhiêu chiếc huy hiệu?","en":"A workshop packs 24 036 badges equally into boxes numbered I to VI. How many badges are in each box?"},
          {"vi":"4 006 chiếc","en":"4 006 badges"},
          [{"vi":"406 chiếc","en":"406 badges","loi":{"vi":"Cách này quên viết một chữ số 0 vào thương khi hạ chữ số bé hơn số chia. Con hãy nhân ngược thương với số thùng để kiểm tra.","en":"This misses a 0 in the quotient when a brought-down digit is smaller than the divisor. Multiply back to check."}},
            {"vi":"6 009 chiếc","en":"6 009 badges","loi":{"vi":"Cách này đọc nhầm số La Mã VI thành 4. Dấu I đứng sau dấu V thì cộng hay trừ?","en":"This misreads Roman numeral VI as 4. When I stands after V, do you add or subtract?"}},
            {"vi":"4 060 chiếc","en":"4 060 badges","loi":{"vi":"Cách này đặt sai vị trí chữ số 0 ở lượt chia cuối. Con hãy chia lần lượt từng chữ số từ trái sang phải.","en":"This misplaces the 0 near the end of the division. Divide digit by digit from left to right."}}],
          {"vi":"Số La Mã VI là 6. Chia đều cho 6 thùng: 24 036 : 6 = 4 006 chiếc huy hiệu mỗi thùng.","en":"Roman numeral VI is 6. Dividing equally into 6 boxes gives 24 036 ÷ 6 = 4 006 badges per box."}),
        q("m5-div-tt6", "m3-muldiv-100000", 2,
          {"vi":"Vườn cây chia đều 15 025 quả cam vào 5 sọt lớn, số quả còn dư bỏ vào túi đỏ. Bạn Hưng nói: \"Nhắm mắt thò tay vào túi đỏ thì có thể lấy được cam.\" Hưng nói đúng hay sai?","en":"An orchard divides 15 025 oranges equally into 5 crates and puts any leftover oranges in a red bag. Hung says: \"Reaching blindly into the red bag, it is possible to get an orange.\" Is Hung right?"},
          {"vi":"Sai, vì chia hết không dư nên không thể lấy được cam","en":"Wrong, as it divides evenly with no leftovers so it is impossible"},
          [{"vi":"Đúng, vì chia 15 025 cho 5 vẫn còn dư 1 quả","en":"Right, as dividing 15 025 by 5 leaves 1 orange over","loi":{"vi":"Con hãy đặt tính chia 15 025 cho 5 lại thật cẩn thận ở lượt hạ chữ số 5 cuối cùng xem còn dư mấy.","en":"Recompute 15 025 ÷ 5 carefully at the final step to check the remainder."}},
            {"vi":"Sai, vì chắc chắn lấy được cam trong túi đỏ","en":"Wrong, as it is certain to get an orange from the red bag","loi":{"vi":"Muốn chắc chắn lấy được cam thì túi đỏ phải có cam. Con hãy chia 15 025 cho 5 xem túi đỏ có quả nào không.","en":"To be certain, the red bag must hold oranges. Divide 15 025 by 5 to see how many leftovers go in the bag."}},
            {"vi":"Đúng, vì số lớn như vậy chia 5 thế nào cũng có dư","en":"Right, as such a large number divided by 5 must leave a remainder","loi":{"vi":"Số lớn vẫn có thể chia hết cho 5. Con hãy thực hiện phép chia 15 025 : 5 để biết chắc số dư.","en":"Large numbers can still divide evenly by 5. Compute 15 025 ÷ 5 to find the exact remainder."}}],
          {"vi":"Ta có 15 025 : 5 = 3 005 (dư 0). Vì không còn quả cam nào dư nên túi đỏ rỗng, việc lấy được cam là không thể. Hưng nói sai.","en":"15 025 ÷ 5 = 3 005 with remainder 0. Since no oranges are left over, the red bag is empty, so getting an orange is impossible. Hung is wrong."}),
        q("m5-story-tt5", "m3-muldiv-100000", 2,
          {"vi":"Biểu đồ tranh cho biết số hộp sữa trên ba xe tải (mỗi hình ứng với 5 000 hộp). Chia đều toàn bộ sữa trên Xe 3 cho 5 trường học thì mỗi trường nhận được bao nhiêu hộp?","en":"The pictogram shows milk cartons on three trucks (each icon equals 5 000 cartons). Dividing all cartons on Truck 3 equally among 5 schools, how many cartons does each school get?"},
          {"vi":"3 500 hộp","en":"3 500 cartons"},
          [{"vi":"17 500 hộp","en":"17 500 cartons","loi":{"vi":"Số này mới là tổng số hộp sữa trên cả Xe 3, chưa chia đều cho 5 trường. Con cần làm tiếp bước chia.","en":"This is the total on Truck 3 before dividing among 5 schools. Complete the division step."}},
            {"vi":"3 000 hộp","en":"3 000 cartons","loi":{"vi":"Cách này bỏ quên nửa hình trên hàng Xe 3 hoặc đọc nhầm sang Xe 1. Con hãy tính cả nửa hình bằng 2 500 hộp.","en":"This misses the half-icon on Truck 3 or reads Truck 1 instead. Include the half-icon (2 500 cartons)."}},
            {"vi":"2 500 hộp","en":"2 500 cartons","loi":{"vi":"Cách này đọc nhầm sang Xe 2 rồi chia cho 5. Con hãy đối chiếu đúng hàng Xe 3 trên biểu đồ.","en":"This reads Truck 2 by mistake before dividing by 5. Check the Truck 3 row on the pictogram."}}],
          {"vi":"Xe 3 có 3 hình rưỡi, tức 5 000 × 3 + 2 500 = 17 500 hộp sữa. Chia đều cho 5 trường, mỗi trường nhận 17 500 : 5 = 3 500 hộp.","en":"Truck 3 has 3.5 icons, or 17 500 cartons. Divided equally among 5 schools, each gets 17 500 ÷ 5 = 3 500 cartons."},
          {"loai":"tranh","moiHinh":5000,"vat":{"vi":"hộp sữa","en":"cartons"},"hang":[{"nhan":{"vi":"Xe 1","en":"Truck 1"},"soHinh":3},{"nhan":{"vi":"Xe 2","en":"Truck 2"},"soHinh":2.5},{"nhan":{"vi":"Xe 3","en":"Truck 3"},"soHinh":3.5}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 5 000 hộp sữa): Xe 1 có 3 hình, Xe 2 có 2 hình rưỡi, Xe 3 có 3 hình rưỡi.","en":"Pictogram (5 000 cartons per icon): Truck 1 has 3 icons, Truck 2 has 2.5 icons, Truck 3 has 3.5 icons."}}),
        q("m5-story-tt6", "m3-muldiv-100000", 0,
          {"vi":"Bảng ghi số bánh làm mỗi ngày và số ngày làm của bốn tiệm bánh. Tiệm nào làm được tổng cộng trên 40 000 cái và khi làm tròn tổng đến hàng chục nghìn thì được 40 000 cái?","en":"The table shows daily cakes and working days for four bakeries. Which bakery makes over 40 000 cakes in total and rounds to 40 000 at the ten-thousands place?"},
          {"vi":"Tiệm B","en":"Shop B"},
          [{"vi":"Tiệm A","en":"Shop A","loi":{"vi":"Tổng số bánh của tiệm này làm tròn được 40 000, nhưng con hãy kiểm tra xem tổng đó đã vượt qua 40 000 chưa.","en":"This bakery's total rounds to 40 000, but check whether the total is actually over 40 000."}},
            {"vi":"Tiệm C","en":"Shop C","loi":{"vi":"Tổng của tiệm này trên 40 000, nhưng con hãy xem chữ số hàng nghìn của tổng để làm tròn đến hàng chục nghìn.","en":"This total is over 40 000, but check its thousands digit when rounding to ten-thousands."}},
            {"vi":"Tiệm D","en":"Shop D","loi":{"vi":"Tiệm này làm trên 40 000 cái, nhưng chữ số hàng nghìn từ 5 trở lên nên khi làm tròn đến hàng chục nghìn sẽ tăng lên.","en":"This bakery exceeds 40 000, but its thousands digit is 5 or more, so it rounds up to 50 000."}}],
          {"vi":"Tiệm A có 36 300 (dưới 40 000); Tiệm B có 14 100 × 3 = 42 300 (trên 40 000, tròn 40 000); Tiệm C (46 400) và D (46 500) tròn 50 000.","en":"Totals: A is 36 300 (under 40 000); B is 14 100 × 3 = 42 300 (over 40 000 and rounds to 40 000); C (46 400) and D (46 500) round to 50 000."},
          {"loai":"bang","cot":[{"vi":"Tiệm","en":"Shop"},{"vi":"Mỗi ngày","en":"Per day"},{"vi":"Số ngày","en":"Days"}],"hang":[["Tiệm A","12 100","3"],["Tiệm B","14 100","3"],["Tiệm C","11 600","4"],["Tiệm D","15 500","3"]],"alt":{"vi":"Bảng bốn tiệm bánh: Tiệm A (12 100; 3 ngày), Tiệm B (14 100; 3 ngày), Tiệm C (11 600; 4 ngày), Tiệm D (15 500; 3 ngày).","en":"Table of four bakeries: Shop A (12 100; 3 days), Shop B (14 100; 3 days), Shop C (11 600; 4 days), Shop D (15 500; 3 days)."}}),
        q("ro-read-tt5", "m3-roman", 3,
          {"vi":"Một bộ thẻ được đánh số từ I đến VIII, mỗi thẻ vẽ một hình tứ giác. Tất cả các hình trên bộ thẻ có bao nhiêu cạnh?","en":"A set of cards is numbered I to VIII. Each card shows one quadrilateral. How many sides do all the shapes have in total?"},
          {"vi":"32 cạnh","en":"32 sides"},
          [{"vi":"24 cạnh","en":"24 sides","loi":{"vi":"Cách này tính mỗi hình chỉ có 3 cạnh như hình tam giác. Một hình tứ giác có mấy cạnh?","en":"This counts 3 sides per shape like a triangle. How many sides does a quadrilateral have?"}},
            {"vi":"28 cạnh","en":"28 sides","loi":{"vi":"Cách này đọc nhầm số La Mã VIII thành 7. Con hãy đếm lại số dấu I đứng sau dấu V.","en":"This misreads Roman numeral VIII as 7. Recount how many I's follow V."}},
            {"vi":"36 cạnh","en":"36 sides","loi":{"vi":"Cách này đọc nhầm VIII thành 9. Con hãy cộng giá trị của V và ba dấu I đứng sau nó.","en":"This misreads VIII as 9. Add V and the three I's after it."}}],
          {"vi":"Số La Mã VIII là 8. Mỗi hình tứ giác có 4 cạnh nên tổng số cạnh là 8 × 4 = 32 cạnh.","en":"Roman numeral VIII is 8. Each quadrilateral has 4 sides, so the total is 8 × 4 = 32 sides."}),
        q("ro-read-tt6", "m3-roman", 1,
          {"vi":"Bảng ghi số khối lập phương trong bốn hộp đồ chơi viết bằng số La Mã. Hộp nào có tổng cộng đúng 24 mặt hình vuông?","en":"The table lists the number of wooden cubes in four toy boxes in Roman numerals. Which box has a total of exactly 24 square faces?"},
          {"vi":"Hộp C","en":"Box C"},
          [{"vi":"Hộp A","en":"Box A","loi":{"vi":"Con hãy đổi số La Mã của hộp này sang số thường rồi nhân với số mặt của một khối lập phương.","en":"Convert this box's Roman numeral to a number and multiply by the faces on one cube."}},
            {"vi":"Hộp B","en":"Box B","loi":{"vi":"Cách này nhầm một khối lập phương có 8 mặt thay vì 6 mặt. Một con xúc xắc có mấy mặt?","en":"This assumes a cube has 8 faces instead of 6. How many faces does a die have?"}},
            {"vi":"Hộp D","en":"Box D","loi":{"vi":"Cách này đọc nhầm VI thành 4. Dấu I đứng sau dấu V thì cộng hay trừ?","en":"This misreads VI as 4. When I stands after V, do you add or subtract?"}}],
          {"vi":"Mỗi khối lập phương có 6 mặt vuông, nên 24 mặt ứng với 24 : 6 = 4 khối. Số 4 viết bằng số La Mã là IV, đó là Hộp C.","en":"Each cube has 6 square faces, so 24 faces need 24 ÷ 6 = 4 cubes. Four in Roman numerals is IV, which is Box C."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Số khối","en":"Cubes"}],"hang":[["Hộp A","II"],["Hộp B","III"],["Hộp C","IV"],["Hộp D","VI"]],"alt":{"vi":"Bảng số khối lập phương: Hộp A là II, Hộp B là III, Hộp C là IV, Hộp D là VI.","en":"Table of cubes: Box A II, Box B III, Box C IV, Box D VI."}}),
        q("ro-clock-tt5", "m3-roman", 1,
          {"vi":"Nhìn chiếc đồng hồ chỉ giờ ra chơi buổi sáng. Nếu mặt đồng hồ ghi số La Mã thì lúc đó kim ngắn chỉ số nào, và hai kim có tạo thành góc vuông không?","en":"Look at the clock showing morning recess. On a Roman numeral clock face, which numeral does the hour hand point to, and do the hands form a right angle?"},
          {"vi":"Số IX và tạo thành góc vuông","en":"Numeral IX, forming a right angle"},
          [{"vi":"Số XI và tạo thành góc vuông","en":"Numeral XI, forming a right angle","loi":{"vi":"Hai kim đúng là tạo thành góc vuông, nhưng con hãy kiểm tra lại cách viết số 9 bằng số La Mã.","en":"The hands do form a right angle, but recheck how 9 is written in Roman numerals."}},
            {"vi":"Số IX và tạo thành góc không vuông","en":"Numeral IX, not forming a right angle","loi":{"vi":"Con hãy tưởng tượng đặt góc vuông chiếc ê ke vào tâm đồng hồ lúc 9 giờ đúng xem hai kim có khít hai cạnh ê ke không.","en":"Imagine placing a set square at the clock centre at 9 o'clock to see if both hands match its right angle."}},
            {"vi":"Số IV và tạo thành góc không vuông","en":"Numeral IV, not forming a right angle","loi":{"vi":"Con hãy nhìn lại vị trí kim ngắn trên mặt đồng hồ xem đang chỉ mấy giờ.","en":"Look again at the hour hand to see what hour the clock shows."}}],
          {"vi":"Đồng hồ chỉ 9 giờ đúng. Trên mặt số La Mã, 9 là IX. Lúc 9 giờ đúng, kim ngắn nằm ngang chỉ IX và kim dài dựng đứng chỉ XII nên tạo thành góc vuông.","en":"The clock shows 9:00. Nine is IX in Roman numerals. At 9:00, the horizontal and vertical hands form a right angle."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"Buổi sáng","en":"Morning"}}],"alt":{"vi":"Đồng hồ buổi sáng chỉ 9 giờ đúng (kim ngắn chỉ 9, kim dài chỉ 12).","en":"Morning clock showing 9:00 (hour hand at 9, minute hand at 12)."}}),
        q("ro-clock-tt6", "m3-roman", 3,
          {"vi":"Hai đồng hồ ghi giờ bắt đầu và kết thúc buổi vẽ sáng Chủ Nhật. Bạn Phương nói: \"Trên mặt đồng hồ La Mã, lúc kết thúc kim ngắn chỉ số XI và buổi vẽ dài 2 giờ.\" Phương đúng hay sai?","en":"The two clocks show the start and end of Sunday morning's art class. Phuong says: \"On a Roman clock, the hour hand ends at XI and class lasts 2 hours.\" Is Phuong right?"},
          {"vi":"Sai, lúc 9 giờ kim ngắn chỉ số IX chứ không phải XI","en":"Wrong, at 9 o'clock the hour hand points to IX, not XI"},
          [{"vi":"Đúng, vì 9 viết là XI và buổi vẽ dài 2 giờ","en":"Right, as 9 is written XI and class lasts 2 hours","loi":{"vi":"Thời gian buổi vẽ đúng là 2 giờ, nhưng con hãy kiểm tra lại giá trị của XI và IX trong số La Mã.","en":"The duration is indeed 2 hours, but recheck the values of XI and IX in Roman numerals."}},
            {"vi":"Sai, vì buổi vẽ kéo dài tới 3 giờ đồng hồ","en":"Wrong, as the art class lasts 3 hours","loi":{"vi":"Con hãy đếm từ 7 giờ đến 9 giờ xem kim ngắn đi qua mấy khoảng giờ.","en":"Count the hours from 7 o'clock to 9 o'clock."}},
            {"vi":"Sai, lúc kết thúc kim ngắn chỉ số VII mới đúng","en":"Wrong, the hour hand ends at numeral VII","loi":{"vi":"VII là giờ bắt đầu buổi vẽ, không phải giờ kết thúc. Con hãy nhìn đồng hồ bên phải.","en":"VII is the start time, not the end time. Look at the clock on the right."}}],
          {"vi":"Buổi vẽ từ 7 giờ đến 9 giờ nên dài 9 − 7 = 2 giờ. Tuy nhiên số 9 viết bằng số La Mã là IX (không phải XI là 11), nên Phương nói sai.","en":"Class runs from 7:00 to 9:00, lasting 2 hours. However, 9 is IX (not XI, which is 11), so Phuong is wrong."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":0,"nhan":{"vi":"Bắt đầu","en":"Start"}},{"gio":9,"phut":0,"nhan":{"vi":"Kết thúc","en":"End"}}],"alt":{"vi":"Hai đồng hồ buổi sáng: Bắt đầu chỉ 7 giờ đúng, Kết thúc chỉ 9 giờ đúng.","en":"Two morning clocks: Start shows 7:00, End shows 9:00."}})
      ]
    },
    {
      id: "toan3-kh-hinh-goc-doi-xung", title: {"vi":"Toán 3 · Ghép hai bài: hình, góc và đối xứng","en":"Maths 3 · Two lessons in one: shapes, angles and symmetry"}, goal: GOAL,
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
        q("sm-tools-tt5", "m3-shapes-make", 0,
          {"vi":"Nhìn thước đo một thanh gỗ làm cạnh khung hình vuông như hình. Tổng độ dài bốn cạnh của khung hình vuông đó là bao nhiêu xăng-ti-mét?","en":"The ruler measures one wooden stick used as a side of a square frame. What is the total length of all four sides of the square frame in cm?"},
          {"vi":"32 cm","en":"32 cm"},
          [{"vi":"40 cm","en":"40 cm","loi":{"vi":"Cách này đọc vạch 10 cm mà quên trừ 2 cm ở đầu trái. Con hãy tính lại độ dài một cạnh trước.","en":"This reads 10 cm as the length without subtracting the 2 cm at the left end. Re-measure one side first."}},
            {"vi":"8 cm","en":"8 cm","loi":{"vi":"Số này mới là độ dài một cạnh khung hình vuông. Hình vuông có mấy cạnh bằng nhau?","en":"This is only one side of the square frame. How many equal sides does a square have?"}},
            {"vi":"24 cm","en":"24 cm","loi":{"vi":"Cách này chỉ nhân độ dài một cạnh với 3 như hình tam giác. Hình vuông có đủ bốn cạnh bằng nhau.","en":"This multiplies one side by 3 as if it were a triangle. A square has four equal sides."}}],
          {"vi":"Thanh gỗ nằm từ vạch 2 cm đến vạch 10 cm nên dài 10 − 2 = 8 cm. Hình vuông có 4 cạnh bằng nhau nên tổng độ dài là 8 × 4 = 32 cm.","en":"The stick spans from 2 cm to 10 cm, so its length is 10 − 2 = 8 cm. A square has 4 equal sides, giving 8 × 4 = 32 cm."},
          {"loai":"thuoc","dai":12,"tu":2,"den":10,"nhan":{"vi":"Thanh gỗ","en":"Stick"},"alt":{"vi":"Thước cm từ 0 đến 12; thanh gỗ nằm từ vạch 2 cm đến vạch 10 cm.","en":"Centimetre ruler from 0 to 12; stick spans from 2 cm to 10 cm."}}),
        q("sm-tools-tt6", "m3-shapes-make", 2,
          {"vi":"Để vẽ một hình chữ nhật dài 8 cm, rộng 5 cm trên giấy trắng, bạn Ngọc chuẩn bị thước có vạch cm, ê ke và bút chì, rồi nói không cần compa. Ngọc nói đúng hay sai?","en":"To draw an 8 cm by 5 cm rectangle on blank paper, Ngoc prepares a cm ruler, a set square, and a pencil, saying she does not need a compass. Is Ngoc right?"},
          {"vi":"Đúng, vì chỉ cần thước đo cạnh và ê ke vẽ bốn góc vuông","en":"Right, as only a ruler for sides and set square for right angles are needed"},
          [{"vi":"Sai, vì phải dùng compa mới vẽ được góc vuông","en":"Wrong, as a compass is required to draw right angles","loi":{"vi":"Compa dùng để vẽ đường tròn, còn dụng cụ nào dùng để vẽ và kiểm tra góc vuông của hình chữ nhật?","en":"A compass draws circles; which tool is used to draw and check the right angles of a rectangle?"}},
            {"vi":"Sai, vì chỉ cần thước thẳng là đủ, không cần ê ke","en":"Wrong, as a ruler alone is enough without a set square","loi":{"vi":"Trên giấy trắng không có ô vuông, chỉ dùng thước thẳng dễ vẽ lệch góc. Cần dụng cụ gì để bảo đảm bốn góc đều vuông?","en":"On blank paper without grid lines, a ruler alone cannot guarantee square corners. What tool ensures four right angles?"}},
            {"vi":"Sai, vì vẽ hình chữ nhật cần compa đo chiều dài 8 cm","en":"Wrong, as a compass is needed to measure the 8 cm length","loi":{"vi":"Đo độ dài cạnh 8 cm và 5 cm đã có thước vạch cm. Hình chữ nhật có cạnh cong nào cần vẽ bằng compa không?","en":"The cm ruler already measures 8 cm and 5 cm. Does a rectangle have any circular arcs needing a compass?"}}],
          {"vi":"Hình chữ nhật gồm 4 cạnh thẳng và 4 góc vuông, nên chỉ cần thước cm đo cạnh 8 cm, 5 cm và ê ke vẽ 4 góc vuông, không cần compa. Ngọc nói đúng.","en":"A rectangle has 4 straight sides and 4 right angles, so a cm ruler and set square suffice without a compass. Ngoc is right."}),
        q("sm-circle-tt5", "m3-shapes-make", 2,
          {"vi":"Hai chiếc lót cốc hình tròn giống hệt nhau có bán kính 4 cm, đặt sát cạnh nhau vừa khít trong một hộp hình chữ nhật. Chiều dài và chiều rộng lòng hộp là bao nhiêu?","en":"Two identical circular coasters of radius 4 cm sit side by side, fitting snugly inside a rectangular box. What are the inner length and width of the box?"},
          {"vi":"Dài 16 cm, rộng 8 cm","en":"Length 16 cm, width 8 cm"},
          [{"vi":"Dài 8 cm, rộng 4 cm","en":"Length 8 cm, width 4 cm","loi":{"vi":"Cách này dùng bán kính làm chiều rộng của hình tròn. Chiều ngang hết một hình tròn là bán kính hay đường kính?","en":"This uses the radius as the width of a circle. Is the full span across a circle its radius or diameter?"}},
            {"vi":"Dài 16 cm, rộng 4 cm","en":"Length 16 cm, width 4 cm","loi":{"vi":"Chiều dài đã tính theo hai đường kính, nhưng chiều rộng lòng hộp cũng phải bằng đúng một đường kính hình tròn.","en":"The length uses two diameters, but the box width must also equal one full diameter."}},
            {"vi":"Dài 12 cm, rộng 8 cm","en":"Length 12 cm, width 8 cm","loi":{"vi":"Cách này lấy đường kính cộng thêm một bán kính. Hai hình tròn đặt sát nhau thì chiều dài bằng hai lần đường kính.","en":"This adds one diameter and one radius. Two circles side by side span two full diameters."}}],
          {"vi":"Đường kính mỗi chiếc lót cốc là 4 × 2 = 8 cm. Chiều rộng hộp bằng một đường kính là 8 cm; chiều dài bằng hai đường kính là 8 × 2 = 16 cm.","en":"Each coaster has diameter 4 × 2 = 8 cm. The box width is one diameter (8 cm), and its length is two diameters (8 × 2 = 16 cm)."}),
        q("sm-circle-tt6", "m3-shapes-make", 0,
          {"vi":"Đáy một chiếc hộp là hình vuông, bốn cạnh dài tổng cộng 48 cm. Nắp tròn nào trong bảng chạm vừa khít cả bốn cạnh của đáy hộp?","en":"The base of a box is a square whose four sides total 48 cm. Which round lid in the table just touches all four sides of the base?"},
          {"vi":"Nắp C","en":"Lid C"},
          [{"vi":"Nắp A","en":"Lid A","loi":{"vi":"Thử tìm đường kính của nắp này rồi so với một cạnh của đáy hộp.","en":"Find the diameter of this lid and compare it with one side of the base."}},
            {"vi":"Nắp B","en":"Lid B","loi":{"vi":"Bán kính của nắp này bằng cạnh đáy hộp. Thử vẽ hình tròn ấy xem có nằm lọt trong đáy không.","en":"The radius of this lid equals the side of the base. Draw that circle. Does it fit inside?"}},
            {"vi":"Nắp D","en":"Lid D","loi":{"vi":"Cách này chia đôi 48 cm. Thử đọc lại xem 48 cm là độ dài của mấy cạnh.","en":"This halves 48 cm. How many sides does 48 cm measure?"}}],
          {"vi":"Mỗi cạnh đáy hộp dài 48 : 4 = 12 cm, bằng đường kính của nắp. Bán kính nắp là 12 : 2 = 6 cm, đó là Nắp C.","en":"Each side is 48 ÷ 4 = 12 cm, the same as the diameter of the lid. The radius is 12 ÷ 2 = 6 cm, which is Lid C."},
          {"loai":"bang","cot":[{"vi":"Nắp","en":"Lid"},{"vi":"Bán kính","en":"Radius"}],"hang":[[{"vi":"Nắp A","en":"Lid A"},{"vi":"3 cm","en":"3 cm"}],[{"vi":"Nắp B","en":"Lid B"},{"vi":"12 cm","en":"12 cm"}],[{"vi":"Nắp C","en":"Lid C"},{"vi":"6 cm","en":"6 cm"}],[{"vi":"Nắp D","en":"Lid D"},{"vi":"24 cm","en":"24 cm"}]],"alt":{"vi":"Bảng bán kính bốn nắp tròn: A 3 cm, B 12 cm, C 6 cm, D 24 cm.","en":"Radii of four round lids: A 3 cm, B 12 cm, C 6 cm, D 24 cm."}}),
        q("sm-compose-tt5", "m3-shapes-make", 3,
          {"vi":"Lưới ô vuông 1 cm² vẽ nửa bên trái của một hình đối xứng qua đường dọc chính giữa (mỗi hình tam giác bằng nửa ô vuông). Khi tô nốt nửa bên phải cho đối xứng, cả hình rộng mấy ô vuông?","en":"The 1 cm² grid shows the left half of a shape symmetric across the vertical centre line (each triangle is half a square). Once the right half is filled symmetrically, how many unit squares is the whole shape?"},
          {"vi":"12 ô vuông","en":"12 unit squares"},
          [{"vi":"6 ô vuông","en":"6 unit squares","loi":{"vi":"Số này mới là số ô vuông của nửa bên trái đã tô. Con cần tính cả hai nửa đối xứng bằng nhau.","en":"This is only the shaded left half. Remember to include both equal symmetric halves."}},
            {"vi":"14 ô vuông","en":"14 unit squares","loi":{"vi":"Cách này đếm mỗi nửa ô vuông thành 1 ô kín. Hai nửa ô vuông ghép lại mới được mấy ô vuông?","en":"This counts each half-square as a full square. How many full squares do two half-squares make?"}},
            {"vi":"10 ô vuông","en":"10 unit squares","loi":{"vi":"Cách này chỉ đếm các ô kín mà bỏ qua hai tam giác nửa ô ở nửa trái. Con hãy gộp hai nửa ô thành 1 ô rồi nhân đôi.","en":"This counts only full squares and skips the two half-squares on the left. Pair the half-squares into 1 full square before doubling."}}],
          {"vi":"Nửa bên trái có 5 ô kín và 2 nửa ô, ghép thành 5 + 1 = 6 ô vuông. Hai nửa đối xứng bằng nhau nên cả hình rộng 6 × 2 = 12 ô vuông.","en":"The left half has 5 full squares and 2 half-squares, totalling 6 unit squares. Doubling for symmetry gives 6 × 2 = 12 unit squares."},
          {"loai":"luoi","dong":[".n#...","###...",".n#..."],"alt":{"vi":"Lưới 3 hàng 6 cột; nửa trái tô 5 ô kín và 2 nửa ô (hàng 1 và hàng 3 mỗi hàng 1 nửa ô, 1 ô kín; hàng 2 có 3 ô kín), nửa phải để trống.","en":"3-by-6 grid; left half has 5 full squares and 2 half-squares, right half is empty."}}),
        q("sm-compose-tt6", "m3-shapes-make", 1,
          {"vi":"Trên lưới ô vuông 1 cm² có một tấm bìa tô màu như hình. Nếu cắt bỏ đúng 1 cột dọc ở mép phải, bạn Đạt nói phần còn lại là hình chữ nhật dài 3 cm, rộng 2 cm. Đạt nói đúng hay sai?","en":"The 1 cm² grid shows a shaded card. If 1 vertical column is cut off the right edge, Dat says the remaining piece is a 3 cm by 2 cm rectangle. Is Dat right?"},
          {"vi":"Sai, phần còn lại là hình vuông cạnh 3 cm","en":"Wrong, the remaining piece is a 3 cm square"},
          [{"vi":"Đúng, vì cắt bớt 1 cột thì chiều rộng giảm xuống 2 cm","en":"Right, as cutting 1 column reduces the width to 2 cm","loi":{"vi":"Cắt 1 cột dọc chỉ làm ngắn chiều ngang (chiều dài), không làm đổi chiều cao (3 ô). Con hãy đếm lại số ô ngang và dọc còn lại.","en":"Cutting a vertical column shortens the horizontal length, not the 3-square height. Recount the remaining width and height."}},
            {"vi":"Sai, phần còn lại là hình chữ nhật dài 4 cm, rộng 2 cm","en":"Wrong, the remaining piece is a 4 cm by 2 cm rectangle","loi":{"vi":"Cắt bỏ 1 cột dọc chứ không phải 1 hàng ngang. Con hãy thử che cột ngoài cùng bên phải trên lưới rồi đếm.","en":"We cut 1 vertical column, not 1 horizontal row. Cover the rightmost column on the grid and recount."}},
            {"vi":"Sai, phần còn lại là hình vuông cạnh 4 cm","en":"Wrong, the remaining piece is a 4 cm square","loi":{"vi":"Lúc đầu chiều ngang là 4 ô, cắt bớt 1 cột thì chiều ngang chỉ còn mấy ô?","en":"The width starts at 4 squares; after cutting 1 column, how many squares wide is it?"}}],
          {"vi":"Tấm bìa dài 4 cm, rộng 3 cm. Cắt 1 cột dọc thì chiều ngang còn 3 cm, chiều dọc vẫn 3 cm, thành hình vuông cạnh 3 cm. Đạt sai.","en":"The card is 4 cm by 3 cm. Cutting 1 vertical column leaves 3 cm by 3 cm, which is a 3 cm square. Dat is wrong."},
          {"loai":"luoi","dong":["####","####","####"],"alt":{"vi":"Lưới ô vuông 1 cm² tô kín một hình chữ nhật ngang 4 ô, dọc 3 ô.","en":"1 cm² grid shaded with a 4-by-3 rectangle."}}),
        q("sy-axis-tt5", "m3-symmetry", 1,
          {"vi":"Tấm bìa tô màu trên lưới ô vuông 1 cm² như hình là hình gì và có bao nhiêu đường đối xứng?","en":"What shape is the shaded card on the 1 cm² grid, and how many lines of symmetry does it have?"},
          {"vi":"Hình vuông, có 4 đường đối xứng","en":"A square, with 4 lines of symmetry"},
          [{"vi":"Hình vuông, có 2 đường đối xứng","en":"A square, with 2 lines of symmetry","loi":{"vi":"Ngoài hai đường gấp ngang và dọc qua giữa cạnh, hình vuông còn gấp khít được theo đường nào nữa?","en":"Besides the horizontal and vertical folds, what other folds match up on a square?"}},
            {"vi":"Hình chữ nhật dài, có 2 đường đối xứng","en":"A long rectangle, with 2 lines of symmetry","loi":{"vi":"Con hãy đếm số ô theo chiều ngang và chiều dọc trên lưới xem hai chiều có bằng nhau không.","en":"Count the squares horizontally and vertically on the grid to see if all four sides are equal."}},
            {"vi":"Hình vuông, có 1 đường đối xứng","en":"A square, with 1 line of symmetry","loi":{"vi":"Con hãy thử gấp một tờ giấy vuông theo chiều ngang, chiều dọc và hai đường chéo rồi đếm số nếp gấp khít.","en":"Try folding a square paper horizontally, vertically, and along both diagonals to count every matching fold."}}],
          {"vi":"Tấm bìa có 4 góc vuông và 4 cạnh đều dài 4 ô (4 cm) nên là hình vuông. Hình vuông có 4 đường đối xứng (2 đường qua giữa cạnh và 2 đường chéo).","en":"The card has 4 right angles and four 4 cm sides, so it is a square. A square has 4 lines of symmetry (2 midlines and 2 diagonals)."},
          {"loai":"luoi","dong":["####","####","####","####"],"alt":{"vi":"Lưới ô vuông 1 cm² tô kín hình có chiều ngang 4 ô và chiều dọc 4 ô.","en":"1 cm² grid shaded with a 4-by-4 shape."}}),
        q("sy-axis-tt6", "m3-symmetry", 3,
          {"vi":"Tấm bìa hình chữ nhật trên lưới ô vuông 1 cm² như hình. Bạn Tâm nói: \"Cắt đôi tấm bìa theo đường dọc chính giữa thì mỗi mảnh thu được có 4 đường đối xứng.\" Tâm nói đúng hay sai?","en":"A rectangular card is shown on the 1 cm² grid. Tam says: \"Cutting the card in half vertically down the middle gives two pieces that each have 4 lines of symmetry.\" Is Tam right?"},
          {"vi":"Đúng, vì mỗi mảnh là hình vuông cạnh 3 cm","en":"Right, as each piece is a 3 cm square"},
          [{"vi":"Sai, vì cắt từ hình chữ nhật nên mỗi mảnh chỉ có 2 đường","en":"Wrong, as cutting a rectangle leaves only 2 lines per piece","loi":{"vi":"Con hãy chia đôi chiều dài 6 ô theo đường dọc chính giữa rồi kiểm tra xem mỗi nửa trở thành hình gì.","en":"Halve the 6-square length down the middle and check what shape each half becomes."}},
            {"vi":"Sai, vì cắt đôi thì số đường đối xứng giảm còn 1 đường","en":"Wrong, as halving reduces symmetry to 1 line","loi":{"vi":"Số đường đối xứng phụ thuộc vào dạng hình thu được. Con hãy đếm cạnh ngang và cạnh dọc của một nửa tấm bìa.","en":"Symmetry depends on the new shape. Count the horizontal and vertical sides of one half."}},
            {"vi":"Đúng, vì hình chữ nhật ban đầu cũng có 4 đường đối xứng","en":"Right, as the original rectangle also had 4 lines of symmetry","loi":{"vi":"Hình chữ nhật dài 6 cm, rộng 3 cm gấp theo đường chéo có khít không? Con hãy kiểm tra lại số đường đối xứng ban đầu.","en":"Does a 6 cm by 3 cm rectangle match up when folded diagonally? Recheck its original symmetry."}}],
          {"vi":"Tấm bìa dài 6 cm, rộng 3 cm. Cắt đôi theo đường dọc, mỗi mảnh dài 3 cm, rộng 3 cm là hình vuông nên có 4 đường đối xứng. Tâm đúng.","en":"The card is 6 cm by 3 cm. Cutting vertically in half gives two 3 cm by 3 cm squares, each with 4 lines of symmetry. Tam is right."},
          {"loai":"luoi","dong":["######","######","######"],"alt":{"vi":"Lưới ô vuông 1 cm² tô kín hình chữ nhật dài 6 ô, rộng 3 ô.","en":"1 cm² grid shaded with a 6-by-3 rectangle."}}),
        q("sy-solid-tt5", "m3-symmetry", 0,
          {"vi":"Xưởng đồ chơi sản xuất 11 025 khối lập phương gỗ. Tất cả số khối lập phương đó có bao nhiêu đỉnh?","en":"A toy factory produces 11 025 wooden cubes. How many vertices do all those cubes have in total?"},
          {"vi":"88 200 đỉnh","en":"88 200 vertices"},
          [{"vi":"66 150 đỉnh","en":"66 150 vertices","loi":{"vi":"Cách này nhân với số mặt của khối lập phương thay vì số đỉnh. Một khối lập phương có mấy đỉnh ở mặt trên và mặt dưới?","en":"This multiplies by the number of faces instead of vertices. Count the top and bottom corners of one cube."}},
            {"vi":"88 000 đỉnh","en":"88 000 vertices","loi":{"vi":"Cách này quên cộng số nhớ từ hàng chục sang hàng trăm khi nhân. Con hãy đặt tính nhân lại từ phải sang trái.","en":"This misses the carry from tens to hundreds when multiplying. Recompute from right to left."}},
            {"vi":"44 100 đỉnh","en":"44 100 vertices","loi":{"vi":"Cách này mới tính 4 đỉnh của một mặt hình vuông. Khối lập phương có cả mặt trên và mặt dưới.","en":"This counts only 4 vertices on one face. A cube has both top and bottom faces."}}],
          {"vi":"Mỗi khối lập phương có 8 đỉnh. Tổng số đỉnh của 11 025 khối lập phương là 11 025 × 8 = 88 200 đỉnh.","en":"Each cube has 8 vertices. Total vertices for 11 025 cubes: 11 025 × 8 = 88 200."}),
        q("sy-solid-tt6", "m3-symmetry", 2,
          {"vi":"Biểu đồ cột ghi số lượng các khối gỗ trong thùng đồ chơi lớp 3A. Số khối không lăn được nhiều hơn số khối lăn được bao nhiêu khối?","en":"The bar chart shows wooden blocks in class 3A's toy bin. How many more non-rolling blocks are there than rolling blocks?"},
          {"vi":"8 khối","en":"8 blocks"},
          [{"vi":"18 khối","en":"18 blocks","loi":{"vi":"Số này mới là tổng số khối không lăn được. Con cần trừ đi tổng số khối lăn được trên biểu đồ.","en":"This is only the total of non-rolling blocks. Subtract the total of rolling blocks as well."}},
            {"vi":"20 khối","en":"20 blocks","loi":{"vi":"Cách này tính khối trụ vào nhóm không lăn được. Khi đặt nằm ngang, khối trụ có lăn được không?","en":"This puts cylinders in the non-rolling group. Can a cylinder roll when laid on its side?"}},
            {"vi":"6 khối","en":"6 blocks","loi":{"vi":"Cách này chỉ lấy cột cao nhất trừ cột thấp nhất mà bỏ quên hai cột còn lại. Con hãy gộp đúng hai nhóm trước khi trừ.","en":"This subtracts only the tallest and shortest bars, skipping the other two. Group all rolling and non-rolling blocks first."}}],
          {"vi":"Khối không lăn được gồm Lập phương và Hộp chữ nhật: 10 + 8 = 18 khối. Khối lăn được gồm Trụ và Cầu: 6 + 4 = 10 khối. Hiệu là 18 − 10 = 8 khối.","en":"Non-rolling blocks (cubes + cuboids): 10 + 8 = 18. Rolling blocks (cylinders + spheres): 6 + 4 = 10. Difference: 18 − 10 = 8 blocks."},
          {"loai":"cot","vach":2,"cot":[{"nhan":{"vi":"Lập phương","en":"Cube"},"so":10},{"nhan":{"vi":"Hộp CN","en":"Cuboid"},"so":8},{"nhan":{"vi":"Khối trụ","en":"Cylinder"},"so":6},{"nhan":{"vi":"Khối cầu","en":"Sphere"},"so":4}],"donVi":{"vi":"khối","en":"blocks"},"alt":{"vi":"Biểu đồ cột số khối gỗ: Lập phương 10, Hộp chữ nhật 8, Khối trụ 6, Khối cầu 4 khối.","en":"Bar chart of blocks: Cube 10, Cuboid 8, Cylinder 6, Sphere 4 blocks."}}),
        q("as-angle-tt5", "m3-angles-shapes", 2,
          {"vi":"Gấp đôi một tờ giấy hình vuông theo đúng một đường chéo (đường đối xứng của hình vuông) để tạo thành một hình tam giác. Hình tam giác đó có mấy góc vuông?","en":"Fold a square sheet of paper in half along one diagonal (a line of symmetry) to form a triangle. How many right angles does that triangle have?"},
          {"vi":"1 góc vuông","en":"1 right angle"},
          [{"vi":"2 góc vuông","en":"2 right angles","loi":{"vi":"Cách này chia đôi 4 góc vuông thành 2. Khi gấp chéo, hai góc ở đầu đường chéo bị chia nhỏ còn vuông không?","en":"This halves 4 right angles to 2. When folded along a diagonal, are the two corners at the ends of the fold still right angles?"}},
            {"vi":"3 góc vuông","en":"3 right angles","loi":{"vi":"Con hãy thử gấp một tờ giấy vuông theo đường chéo rồi đặt ê ke vào từng góc của tam giác vừa tạo để kiểm tra.","en":"Fold a square paper along its diagonal and test each corner of the triangle with a set square."}},
            {"vi":"Không có góc vuông nào","en":"No right angles","loi":{"vi":"Đường chéo chỉ cắt qua hai góc đối diện, còn hai góc vuông kia của tờ giấy vẫn giữ nguyên và chồng khít lên nhau.","en":"The diagonal splits only two opposite corners; the other two right angles stay intact and overlap."}}],
          {"vi":"Đường chéo chia đôi hai góc đối diện thành hai góc bé hơn góc vuông; hai góc vuông còn lại chồng khít lên nhau thành đúng 1 góc vuông của tam giác.","en":"The diagonal splits two corners into angles smaller than a right angle, while the other two right angles overlap to form 1 right angle."}),
        q("as-angle-tt6", "m3-angles-shapes", 0,
          {"vi":"Bảng ghi vị trí kim ngắn trên bốn mặt đồng hồ số La Mã khi kim dài đang chỉ đúng số XII. Ở đồng hồ nào hai kim tạo thành góc vuông?","en":"The table shows the hour hand on four Roman numeral clocks while the minute hand points to XII. On which clock do the hands form a right angle?"},
          {"vi":"Đồng hồ 2","en":"Clock 2"},
          [{"vi":"Đồng hồ 1","en":"Clock 1","loi":{"vi":"Con hãy đổi số La Mã của đồng hồ này sang giờ thường rồi kiểm xem góc giữa kim ngắn và số 12 đã đủ vuông chưa.","en":"Convert this Roman numeral to a regular hour and check whether the hands reach a right angle."}},
            {"vi":"Đồng hồ 3","en":"Clock 3","loi":{"vi":"Cách này đọc nhầm IV hoặc nhầm giờ tạo góc vuông. Lúc 4 giờ đúng, góc giữa hai kim lớn hơn góc vuông.","en":"This misreads IV or the right-angle hour. At 4 o'clock, the angle between the hands is wider than a right angle."}},
            {"vi":"Đồng hồ 4","en":"Clock 4","loi":{"vi":"Lúc kim ngắn chỉ VI và kim dài chỉ XII thì hai kim thẳng hàng nhau, không tạo thành góc vuông.","en":"With the hour hand at VI and minute hand at XII, the hands form a straight line, not a right angle."}}],
          {"vi":"Đổi sang giờ thường: Đồng hồ 1 là 2 giờ, Đồng hồ 2 là III = 3 giờ (tạo góc vuông với 12), Đồng hồ 3 là 4 giờ, Đồng hồ 4 là 6 giờ. Vậy chọn Đồng hồ 2.","en":"Regular hours: Clock 1 is 2:00, Clock 2 is III = 3:00 (forms a right angle with XII), Clock 3 is 4:00, Clock 4 is 6:00. Choose Clock 2."},
          {"loai":"bang","cot":[{"vi":"Đồng hồ","en":"Clock"},{"vi":"Kim ngắn chỉ","en":"Hour hand"}],"hang":[["Đồng hồ 1","II"],["Đồng hồ 2","III"],["Đồng hồ 3","IV"],["Đồng hồ 4","VI"]],"alt":{"vi":"Bảng vị trí kim ngắn khi kim dài chỉ XII: Đồng hồ 1 là II, Đồng hồ 2 là III, Đồng hồ 3 là IV, Đồng hồ 4 là VI.","en":"Table of hour hands with minute hand at XII: Clock 1 II, Clock 2 III, Clock 3 IV, Clock 4 VI."}}),
        q("as-shape-tt5", "m3-angles-shapes", 3,
          {"vi":"Tấm bìa tô màu trên lưới ô vuông 1 cm² như hình. Ghép thêm một tấm bìa giống hệt như vậy sát theo cạnh dài 4 cm thì thu được hình gì?","en":"A shaded card is shown on the 1 cm² grid. Joining an identical card along the 4 cm side produces what shape?"},
          {"vi":"Hình vuông cạnh 4 cm","en":"A 4 cm square"},
          [{"vi":"Hình chữ nhật dài 8 cm, rộng 2 cm","en":"An 8 cm by 2 cm rectangle","loi":{"vi":"Hình này là kết quả khi ghép sát hai cạnh ngắn 2 cm. Đề bài yêu cầu ghép sát theo cạnh dài 4 cm.","en":"That happens when joining along the short 2 cm side. The problem joins along the long 4 cm side."}},
            {"vi":"Hình chữ nhật dài 8 cm, rộng 4 cm","en":"An 8 cm by 4 cm rectangle","loi":{"vi":"Cách này gấp đôi cả chiều dài lẫn chiều rộng. Khi ghép sát hai cạnh 4 cm thì chỉ chiều rộng tăng lên gấp đôi.","en":"This doubles both length and width. Joining along the 4 cm edge only doubles the 2 cm width."}},
            {"vi":"Hình vuông cạnh 2 cm","en":"A 2 cm square","loi":{"vi":"Ghép thêm một tấm bìa nữa thì hình mới phải lớn hơn tấm bìa ban đầu, không thể có cạnh chỉ 2 cm.","en":"Adding another card makes a larger shape, not a smaller 2 cm square."}}],
          {"vi":"Ghép thêm tấm bìa 4 cm × 2 cm sát cạnh 4 cm thì chiều rộng mới là 2 + 2 = 4 cm, bằng chiều dài, thành hình vuông cạnh 4 cm.","en":"The card is 4 cm by 2 cm. Joining an identical card along the 4 cm side makes the new width 2 + 2 = 4 cm, forming a 4 cm square."},
          {"loai":"luoi","dong":["####","####"],"alt":{"vi":"Lưới ô vuông 1 cm² tô kín hình chữ nhật dài 4 ô, rộng 2 ô.","en":"1 cm² grid shaded with a 4-by-2 rectangle."}}),
        q("as-shape-tt6", "m3-angles-shapes", 1,
          {"vi":"Để đếm tổng số góc vuông trên tất cả các mặt của một khối lập phương, bạn Vũ làm theo sơ đồ sau. Vũ sai ở bước nào?","en":"To count all right angles across every face of a cube, Vu follows this chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy đếm số mặt hình vuông của một con xúc xắc, rồi đếm lại số góc vuông trên mỗi mặt hình vuông.","en":"Count the square faces on a die, then recount how many right angles each square face has."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy kiểm tra riêng từng bước: số mặt của khối lập phương ở ô đầu và số góc vuông của mỗi mặt ở ô sau.","en":"Check each step separately: the number of faces on a cube in the first box and the right angles per face in the second."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con hãy nhìn một mặt hình vuông của khối lập phương và đếm xem mặt đó có mấy góc vuông.","en":"Look at one square face of a cube and count how many right angles it has."}}],
          {"vi":"Bước 1 đúng vì khối lập phương có 6 mặt vuông. Ở Bước 2, mỗi mặt có 4 góc vuông nên tổng là 6 × 4 = 24 (không phải 12). Bước 2 sai.","en":"Step 1 is right: a cube has 6 square faces. In Step 2, each square face has 4 right angles, giving 6 × 4 = 24 (not 6 × 2). Thus Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Có 6 mặt vuông","en":"S1: 6 square faces"},{"vi":"B2: 6 × 2 = 12 góc","en":"S2: 6 × 2 = 12 angles"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là Khối lập phương có 6 mặt vuông; B2 là Tổng góc vuông: 6 × 2 = 12.","en":"2-step chart: S1 is Cube has 6 square faces; S2 is Total right angles: 6 × 2 = 12."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3KetHop3Drills };
})(typeof window === 'undefined' ? globalThis : window);
