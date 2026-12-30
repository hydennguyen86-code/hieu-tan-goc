/* Bộ luyện Toán 3 ghép hai bài, phần 2: 17 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan37-ket-hop-2.test.js.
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
    'duong': function (h) {
      var len = function (c) { var t = two(c).vi, v = Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
      var sum = h.duong.map(function (d) { return d.chang.reduce(function (a, c) { return a + len(c); }, 0); }), full = Math.max.apply(null, sum), best = h.duong.length > 1 ? 330 : 350;
      h.duong.forEach(function (d, i) {
        var x = 24, w = best * sum[i] / full, low = 78, free = d.chang.reduce(function (a, c) { return a + Math.max(0, len(c) - 0); }, 0);
        var px = d.chang.map(function (c) { return Math.max(low, len(c) / free * w); }), over = px.reduce(function (a, b) { return a + b; }, 0) - w;
        if (over > 0) px = px.map(function (p) { return p === Math.max.apply(null, px) ? p - over : p; });
        s += sw(16, y, d.ten, 'start');
        d.chang.forEach(function (c, k) { s += ln(x, y + 48, x + px[k], y + 48, i ? '#d97706' : '#16a34a', 6, ' data-part="leg"') + sw(x + px[k] / 2, y + 36, c); x += px[k]; });
        x = 24; s += dot(x, y + 48, 8, '#ffffff'); px.forEach(function (p, k) { x += p; s += dot(x, y + 48, k === px.length - 1 ? 9 : 6, k === px.length - 1 ? RED : '#ffffff'); });
        y += 92;
      });
      return [y - 12, s];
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

  KL.toan3KetHop2Drills = [
    {
      id: "toan3-kh-nhan-chia-hai-buoc", title: {"vi":"Toán 3 · Ghép hai bài: nhân chia và bài toán hai bước","en":"Maths 3 · Two lessons in one: times, sharing and two-step problems"}, goal: GOAL,
      levels: [
        lv("md-meaning", "Ý nghĩa của phép nhân, phép chia", "What multiplying and dividing mean"),
        lv("md-rem", "Phép chia có dư", "Division with a remainder"),
        lv("ts-plan", "Tìm bước trung gian của bài toán hai bước", "Finding the middle step of a two-step problem"),
        lv("ts-solve", "Giải và viết lời giải bài toán hai bước", "Solving and writing up a two-step problem")
      ],
      questions: [
        q("md-meaning-tt5", "m3-mul-div", 1,
          {"vi":"Đường chạy quanh sân trường dài 400 m. Đội chạy tiếp sức chạy 5 vòng liên tiếp. Cả đội đã chạy tất cả bao nhiêu ki-lô-mét?","en":"The track around the schoolyard is 400 m long. A relay team runs 5 laps in a row. How many kilometres does the team run in total?"},
          {"vi":"2 km","en":"2 km"},
          [{"vi":"2 000 km","en":"2 000 km","loi":{"vi":"Số này đang tính theo đơn vị mét chứ chưa đổi sang ki-lô-mét. Con hãy nhớ 1 km bằng bao nhiêu mét rồi đổi lại.","en":"This number is still in metres, not converted to kilometres. Recall how many metres make 1 km and convert."}},
            {"vi":"20 km","en":"20 km","loi":{"vi":"Cách này đổi đơn vị còn thừa một chữ số 0. Con hãy tính tổng số mét trước rồi bỏ đúng ba chữ số 0.","en":"This conversion keeps one extra zero. Find the total metres first, then drop three zeros to convert."}},
            {"vi":"4 km","en":"4 km","loi":{"vi":"Cách này tính nhầm độ dài 5 vòng đường chạy. Con hãy cộng 400 m năm lần rồi đổi tổng đó sang ki-lô-mét.","en":"This miscalculates the distance of 5 laps. Add 400 m five times, then convert that total to kilometres."}}],
          {"vi":"Cả đội chạy được 400 × 5 = 2 000 m. Đổi 2 000 m = 2 km.","en":"The team runs 400 × 5 = 2 000 m. Converting gives 2 000 m = 2 km."}),
        q("md-meaning-tt6", "m3-mul-div", 3,
          {"vi":"Lớp 3B xếp 3 hàng bàn, mỗi hàng 5 bàn, rồi kê thêm 2 hàng nữa cùng cỡ. Bạn Vy viết (3 + 2) × 5 = 25 bàn. Vy làm đúng hay sai?","en":"Class 3B sets up 3 rows of 5 desks, then adds 2 more rows of the same size. Vy writes (3 + 2) × 5 = 25 desks. Is Vy right or wrong?"},
          {"vi":"Đúng, vì cả lớp có 5 hàng, mỗi hàng 5 bàn","en":"Right, as there are 5 rows of 5 desks"},
          [{"vi":"Sai, vì phải tính 3 + 2 × 5 = 13 bàn","en":"Wrong, as it must be 3 + 2 × 5 = 13 desks","loi":{"vi":"Cách này mới nhân số bàn cho 2 hàng thêm, còn 3 hàng đầu lại cộng lẻ. Con hãy vẽ sơ đồ số hàng bàn để đếm lại.","en":"This only multiplies the 2 added rows by 5 and adds 3 separately. Sketch all rows of desks to check."}},
            {"vi":"Sai, vì chỉ có 3 + 2 + 5 = 10 bàn","en":"Wrong, as there are only 3 + 2 + 5 = 10 desks","loi":{"vi":"Cách này cộng số hàng với số bàn mỗi hàng thay vì nhân. Khi có nhiều hàng bằng nhau, con cần dùng phép tính nào?","en":"This adds the number of rows and desks per row instead of multiplying. Which operation joins equal groups?"}},
            {"vi":"Sai, vì kết quả đúng phải là 15 bàn","en":"Wrong, as the right total must be 15 desks","loi":{"vi":"Số này mới tính riêng 3 hàng bàn lúc đầu mà quên 2 hàng kê thêm. Con hãy gộp đủ tất cả các hàng rồi tính lại.","en":"This counts only the first 3 rows and forgets the 2 added rows. Combine all rows before multiplying."}}],
          {"vi":"Gộp số hàng trước trong ngoặc: 3 + 2 = 5 hàng, mỗi hàng 5 bàn nên có 5 × 5 = 25 bàn. Vậy bạn Vy làm đúng.","en":"Add the rows inside brackets first: 3 + 2 = 5 rows of 5 desks give 5 × 5 = 25 desks. So Vy is right."}),
        q("md-rem-tt5", "m3-mul-div", 0,
          {"vi":"Có 35 bạn đi tham quan bằng loại xe 6 chỗ ngồi cho khách. Sau khi xếp vừa đủ số xe để chở hết các bạn, trên xe cuối còn trống mấy chỗ?","en":"35 students go on a trip in vans with 6 passenger seats each. After using just enough vans for everyone, how many seats are empty in the last van?"},
          {"vi":"1 chỗ trống","en":"1 empty seat"},
          [{"vi":"5 chỗ trống","en":"5 empty seats","loi":{"vi":"Số này là số bạn trên xe cuối, chưa phải số chỗ trống. Con hãy vẽ 6 ghế của xe cuối rồi đếm số ghế trống.","en":"This is the students in the last van, not the empty seats. Draw 6 seats and count the empty ones."}},
            {"vi":"6 chỗ trống","en":"6 empty seats","loi":{"vi":"Số này là tổng số chỗ của cả một chiếc xe trống. Xe cuối vẫn có các bạn dư ngồi vào nên số chỗ trống phải ít hơn.","en":"This is a completely empty van. The remaining students sit in the last van, so fewer seats stay empty."}},
            {"vi":"2 chỗ trống","en":"2 empty seats","loi":{"vi":"Cách này tính nhầm số bạn dư khi chia 35 cho 6. Con hãy nhẩm lại bảng nhân 6 rồi tìm số dư.","en":"This miscalculates the remainder of 35 ÷ 6. Review the 6 times table and find the remainder again."}}],
          {"vi":"Ta có 35 : 6 = 5 (dư 5), nên cần 6 xe và xe cuối có 5 bạn ngồi. Số chỗ còn trống trên xe cuối là 6 − 5 = 1 chỗ.","en":"35 ÷ 6 = 5 (remainder 5), so 6 vans are needed with 5 students in the last van. Empty seats: 6 − 5 = 1."}),
        q("md-rem-tt6", "m3-mul-div", 2,
          {"vi":"Cửa hàng đóng gói trà từ bốn thùng vào các túi, mỗi túi 5 gói (có dư). Nhìn bảng ghi số túi đầy và số gói dư, thùng nào ban đầu có đúng 38 gói trà?","en":"A shop packs tea from four boxes into bags of 5 packs (with leftovers). From the table of full bags and leftover packs, which box had 38 packs?"},
          {"vi":"Thùng A","en":"Box A"},
          [{"vi":"Thùng B","en":"Box B","loi":{"vi":"Cách này bỏ qua quy tắc so sánh số dư với số chia. Khi số gói dư nhiều hơn 5 thì vẫn đóng thêm được túi đầy.","en":"This ignores the rule comparing the remainder and divisor. More than 5 leftover packs can still make another full bag."}},
            {"vi":"Thùng C","en":"Box C","loi":{"vi":"Số gói trà tính ngược lại từ thùng này chưa khớp 38 gói. Con hãy lấy số túi đầy nhân 5 rồi cộng số gói dư để thử lại.","en":"The total packs from this box do not match 38. Multiply full bags by 5 and add the leftovers to check."}},
            {"vi":"Thùng D","en":"Box D","loi":{"vi":"Cách này lấy số gói trong các túi đầy trừ đi số dư thay vì cộng thêm. Con hãy thử cộng phần dư vào tích để kiểm tra.","en":"This subtracts the leftovers instead of adding them. Try adding the leftover packs to the product to check."}}],
          {"vi":"Số dư phải bé hơn 5 (loại Thùng B vì dư 8). Thử Thùng A: 7 × 5 + 3 = 38 gói trà và 3 bé hơn 5, nên Thùng A đúng.","en":"The remainder must be less than 5 (ruling out Box B). Box A gives 7 × 5 + 3 = 38 packs with remainder 3, so Box A is right."},
          {"loai":"bang","cot":[{"vi":"Thùng","en":"Box"},{"vi":"Túi đầy","en":"Full bags"},{"vi":"Gói dư","en":"Leftover"}],"hang":[["A","7","3"],["B","6","8"],["C","7","2"],["D","8","2"]],"alt":{"vi":"Bảng 4 thùng trà: A có 7 túi đầy, dư 3; B có 6 túi, dư 8; C có 7 túi, dư 2; D có 8 túi, dư 2.","en":"Table of 4 tea boxes: A has 7 bags, 3 left; B has 6 bags, 8 left; C has 7 bags, 2 left; D has 8 bags, 2 left."}}),
        q("ts-plan-tt5", "m3-two-step", 2,
          {"vi":"Buổi sáng chú Tùng chạy 2 km, buổi chiều chú chạy ít hơn buổi sáng 450 m. Muốn tính tổng số mét chú chạy cả ngày, bước đầu tiên con cần làm gì?","en":"Uncle Tung jogged 2 km in the morning and 450 m less in the afternoon. To find his total metres for the day, what should you do first?"},
          {"vi":"Đổi 2 km ra mét rồi tìm quãng đường buổi chiều","en":"Convert 2 km to metres, then find the afternoon distance"},
          [{"vi":"Lấy ngay 450 trừ 2 để tìm quãng đường buổi chiều","en":"Subtract 2 from 450 right away for the afternoon","loi":{"vi":"Hai số đo đang khác đơn vị (km và m) nên không thể trừ thẳng cho nhau. Con cần làm bước nào trước khi tính?","en":"The two lengths have different units (km and m), so they cannot be subtracted directly. What must come first?"}},
            {"vi":"Đổi 2 km ra mét rồi cộng thêm 450 m là xong","en":"Convert 2 km to metres and add 450 m to finish","loi":{"vi":"Đề bài nói buổi chiều chạy ít hơn buổi sáng chứ không phải nhiều hơn, và làm vậy mới xong một phần.","en":"The afternoon jog was shorter, not longer, and this still skips finding the full-day total."}},
            {"vi":"Lấy 2 km nhân 2 rồi cộng thêm 450 m","en":"Multiply 2 km by 2 and then add 450 m","loi":{"vi":"Cách này tính như thể buổi chiều chạy nhiều hơn buổi sáng. Con hãy đọc lại từ khoá so sánh giữa hai buổi.","en":"This treats the afternoon run as longer than the morning run. Reread how the two runs compare."}}],
          {"vi":"Trước hết cần đổi 2 km = 2 000 m để cùng đơn vị mét, rồi tìm quãng đường buổi chiều (2 000 − 450 = 1 550 m) trước khi cộng cả ngày.","en":"First convert 2 km = 2 000 m so both are in metres, then find the afternoon run (2 000 − 450 = 1 550 m) before adding both."}),
        q("ts-plan-tt6", "m3-two-step", 0,
          {"vi":"Xưởng đóng 3 thùng cam, mỗi thùng 1 120 quả, rồi bán đi 850 quả. Để tìm số cam còn lại, bạn Bình làm theo sơ đồ sau. Bình sai ở bước nào?","en":"A warehouse packs 3 crates of 1 120 oranges each, then sells 850 oranges. To find the oranges left, Binh follows this chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy thử đặt tính lại phép nhân số cam trong 3 thùng, rồi đọc kĩ xem sau khi bán đi thì số cam tăng hay giảm.","en":"Recheck the multiplication for 3 crates, then read carefully whether selling oranges makes the total go up or down."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy kiểm tra riêng hai bước: nhân lại 1 120 với 3 ở giấy nháp, rồi xem phép tính cho phần bán đi đã đúng chưa.","en":"Check each step separately: recompute 1 120 × 3 on paper, then check whether the operation for selling is right."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con hãy so sánh số cam cuối cùng với tổng số cam lúc đầu: sau khi bán đi, số cam còn lại có thể nhiều hơn lúc đầu không?","en":"Compare the final count with the starting count: after selling oranges, can there be more left than at the start?"}}],
          {"vi":"Bước 1 đúng vì 1 120 × 3 = 3 360 quả. Sang Bước 2, bán đi 850 quả phải làm phép trừ (3 360 − 850 = 2 510 quả), Bình lại cộng nên Bước 2 sai.","en":"Step 1 is right (1 120 × 3 = 3 360). In Step 2, selling 850 oranges requires subtraction (3 360 − 850 = 2 510), not addition, so Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"B1: 1 120×3 = 3 360","en":"S1: 1 120×3 = 3 360"},{"vi":"B2: 3 360+850 = 4 210","en":"S2: 3 360+850 = 4 210"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là 1 120 × 3 = 3 360; B2 là 3 360 + 850 = 4 210.","en":"2-step chart: S1 is 1 120 × 3 = 3 360; S2 is 3 360 + 850 = 4 210."}}),
        q("ts-solve-tt5", "m3-two-step", 3,
          {"vi":"Biểu đồ tranh ghi số gói hạt giống hai đội thu hoạch. Nếu gộp cả hai đội rồi chia đều cho 3 nhà vườn thì mỗi nhà vườn nhận bao nhiêu gói?","en":"The pictograph shows seed packets harvested by two teams. If both teams combine their packets and share them equally among 3 nurseries, how many packets does each get?"},
          {"vi":"2 000 gói","en":"2 000 packets"},
          [{"vi":"6 000 gói","en":"6 000 packets","loi":{"vi":"Số này mới là tổng số gói hạt giống của cả hai đội, chưa chia đều cho 3 nhà vườn. Con hãy tính nốt bước hai.","en":"This is only the combined total of both teams, not yet shared among 3 nurseries. Complete the second step."}},
            {"vi":"200 gói","en":"200 packets","loi":{"vi":"Cách này viết thiếu một chữ số 0 khi chia nhẩm số tròn nghìn. Con hãy đọc tổng theo hàng nghìn rồi chia cho 3.","en":"This drops a zero when dividing thousands. Read the total in thousands first, then divide by 3."}},
            {"vi":"2 gói","en":"2 packets","loi":{"vi":"Cách này chỉ chia số biểu tượng mà quên mỗi biểu tượng ứng với 1 000 gói. Con hãy xem lại chú thích của biểu đồ tranh.","en":"This divides only the icons and forgets that each icon stands for 1 000 packets. Check the pictograph key."}}],
          {"vi":"Đội 1 có 4 000 gói, Đội 2 có 2 000 gói; cả hai đội có 4 000 + 2 000 = 6 000 gói. Mỗi nhà vườn nhận 6 000 : 3 = 2 000 gói.","en":"Team 1 has 4 000 packets and Team 2 has 2 000, totalling 6 000 packets. Each nursery gets 6 000 ÷ 3 = 2 000 packets."},
          {"loai":"tranh","moiHinh":1000,"vat":{"vi":"gói hạt","en":"seed packets"},"hang":[{"soHinh":4,"nhan":{"vi":"Đội 1","en":"Team 1"}},{"soHinh":2,"nhan":{"vi":"Đội 2","en":"Team 2"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình bằng 1 000 gói hạt: Đội 1 có 4 hình, Đội 2 có 2 hình.","en":"Pictograph, each icon = 1 000 seed packets: Team 1 has 4 icons, Team 2 has 2 icons."}}),
        q("ts-solve-tt6", "m3-two-step", 1,
          {"vi":"Bảng ghi số quyển sách bốn tổ quyên góp trong hai ngày. Tổ nào sau khi gộp cả hai ngày rồi xếp vào hộp (mỗi hộp 6 quyển) thì được ít nhất 6 hộp đầy và không dư quyển nào?","en":"The table shows books donated by four groups over two days. Which group's two-day total packs into at least 6 full boxes of 6 books with none left over?"},
          {"vi":"Tổ 2","en":"Group 2"},
          [{"vi":"Tổ 1","en":"Group 1","loi":{"vi":"Tổng số sách của tổ này chia hết cho 6 nhưng chưa đủ 6 hộp đầy. Con hãy gộp hai ngày rồi chia cho 6 để kiểm tra.","en":"This group's total divides evenly by 6, but makes fewer than 6 full boxes. Add both days and divide by 6."}},
            {"vi":"Tổ 3","en":"Group 3","loi":{"vi":"Tổng số sách của tổ này đủ 6 hộp đầy nhưng vẫn còn sách dư. Đề bài yêu cầu xếp vừa khít, không dư quyển nào.","en":"This group's total makes 6 full boxes, yet leaves books over. The problem requires zero leftovers."}},
            {"vi":"Tổ 4","en":"Group 4","loi":{"vi":"Tổ này vừa chưa đủ 6 hộp đầy vừa còn dư sách lẻ. Con hãy cộng số sách hai ngày của từng tổ rồi chia thử cho 6.","en":"This group makes fewer than 6 full boxes and has leftovers. Add both days for each group and divide by 6."}}],
          {"vi":"Tổ 2 góp 22 + 14 = 36 quyển. Xếp vào hộp 6 quyển được 36 : 6 = 6 hộp đầy, không dư. Các tổ khác thiếu hộp hoặc còn dư.","en":"Group 2 donated 22 + 14 = 36 books. Dividing by 6 gives 6 full boxes with 0 leftover. Other groups fall short or have leftovers."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Group"},{"vi":"Ngày 1","en":"Day 1"},{"vi":"Ngày 2","en":"Day 2"}],"hang":[[{"vi":"Tổ 1","en":"Group 1"},"16","14"],[{"vi":"Tổ 2","en":"Group 2"},"22","14"],[{"vi":"Tổ 3","en":"Group 3"},"25","15"],[{"vi":"Tổ 4","en":"Group 4"},"19","13"]],"alt":{"vi":"Bảng số sách hai ngày của 4 tổ: Tổ 1 (16, 14); Tổ 2 (22, 14); Tổ 3 (25, 15); Tổ 4 (19, 13).","en":"Table of books over two days: Group 1 (16, 14); Group 2 (22, 14); Group 3 (25, 15); Group 4 (19, 13)."}})
      ]
    },
    {
      id: "toan3-kh-tim-so-bieu-thuc", title: {"vi":"Toán 3 · Ghép hai bài: tìm số chưa biết và biểu thức","en":"Maths 3 · Two lessons in one: missing numbers and expressions"}, goal: GOAL,
      levels: [
        lv("fu-addsub", "Tìm số hạng, số bị trừ, số trừ chưa biết", "Finding a missing addend, minuend or subtrahend"),
        lv("fu-muldiv", "Tìm thừa số, số bị chia, số chia chưa biết", "Finding a missing factor, dividend or divisor"),
        lv("ex-order", "Thứ tự tính trong biểu thức", "Order of operations"),
        lv("ex-left", "Biểu thức có ngoặc, biểu thức chỉ có cộng trừ hoặc chỉ có nhân chia", "Expressions with brackets, or with only + − or only × :")
      ],
      questions: [
        q("fu-addsub-tt5", "m3-find-unknown", 1,
          {"vi":"Tìm số bị che ở dấu ? trong biểu thức ? − 7 × 4 = 25. Số thích hợp điền vào dấu ? là số nào?","en":"Find the hidden number in ? − 7 × 4 = 25. Which number belongs in place of ??"},
          {"vi":"53","en":"53"},
          [{"vi":"3","en":"3","loi":{"vi":"Cách này lấy số trừ trừ đi hiệu thay vì cộng lại. Số bị trừ phải lớn hơn cả số trừ lẫn hiệu.","en":"This subtracts the difference from the subtrahend instead of adding. The minuend must be larger than both."}},
            {"vi":"43","en":"43","loi":{"vi":"Cách này cộng quên nhớ ở hàng đơn vị. Con thử lấy số này trừ tích 7 × 4 xem có ra 25 không.","en":"This forgets to carry from the ones place. Subtract 7 × 4 from this number to check if it gives 25."}},
            {"vi":"36","en":"36","loi":{"vi":"Cách này cộng 7 với 4 thay vì nhân 7 với 4 trước. Con hãy tính phép nhân trong biểu thức trước khi tìm số bị trừ.","en":"This adds 7 and 4 instead of multiplying them first. Compute the multiplication before finding the minuend."}}],
          {"vi":"Tính phép nhân trước: 7 × 4 = 28, nên ? − 28 = 25. Số bị trừ cần tìm là 25 + 28 = 53.","en":"Multiply first: 7 × 4 = 28, so ? − 28 = 25. The missing minuend is 25 + 28 = 53."}),
        q("fu-addsub-tt6", "m3-find-unknown", 3,
          {"vi":"Cửa hàng có 6 200 hộp sữa, sau khi giao một số hộp thì còn 2 450 hộp. Bạn Nam tính số hộp đã giao là 6 200 − 2 450 = 3 850 hộp. Nam tính đúng hay sai?","en":"A shop had 6 200 cartons of milk. After delivering some, 2 450 remain. Nam calculates 6 200 − 2 450 = 3 850 delivered. Is Nam right or wrong?"},
          {"vi":"Sai, vì số hộp đã giao là 3 750 hộp","en":"Wrong, as 3 750 cartons were delivered"},
          [{"vi":"Đúng, vì tìm số trừ lấy 6 200 − 2 450","en":"Right, as finding the subtrahend uses 6 200 − 2 450","loi":{"vi":"Quy tắc chọn phép trừ là đúng nhưng con hãy thử cộng ngược 3 850 với 2 450 xem có bằng đúng 6 200 không.","en":"Subtraction is the right operation, yet add 3 850 back to 2 450 to check whether it really equals 6 200."}},
            {"vi":"Sai, vì phải cộng thành 8 650 hộp","en":"Wrong, as we must add to get 8 650 cartons","loi":{"vi":"Số hộp đã giao không thể nhiều hơn 6 200 hộp ban đầu. Con hãy xác định lại xem số cần tìm là số bị trừ hay số trừ.","en":"Delivered cartons cannot exceed the 6 200 cartons at the start. Check whether you need the minuend or the subtrahend."}},
            {"vi":"Sai, vì số hộp đã giao là 4 750 hộp","en":"Wrong, as 4 750 cartons were delivered","loi":{"vi":"Cách này quên nhớ sang hàng nghìn khi đặt tính trừ. Con hãy cộng thử số này với 2 450 để kiểm tra lại.","en":"This forgets to borrow from the thousands place. Add this number back to 2 450 to test."}}],
          {"vi":"Tìm số trừ lấy 6 200 − 2 450 = 3 750 hộp (thử lại: 3 750 + 2 450 = 6 200). Nam quên nhớ sang hàng trăm nên tính sai.","en":"Subtracting gives 6 200 − 2 450 = 3 750 cartons (check: 3 750 + 2 450 = 6 200). Nam missed a carry, so he is wrong."}),
        q("fu-muldiv-tt5", "m3-find-unknown", 0,
          {"vi":"Mỗi hộp có 5 chiếc bánh dâu và một số chiếc bánh cốm. Cả 4 hộp giống nhau có 36 chiếc bánh, viết là (5 + ?) × 4 = 36. Mỗi hộp có mấy chiếc bánh cốm?","en":"Each box holds 5 strawberry cakes and some rice cakes. 4 identical boxes hold 36 cakes, written (5 + ?) × 4 = 36. How many rice cakes are in each box?"},
          {"vi":"4 chiếc","en":"4 cakes"},
          [{"vi":"9 chiếc","en":"9 cakes","loi":{"vi":"Số này là tổng số bánh cả hai loại trong một hộp. Con cần trừ đi số bánh dâu để tìm riêng số bánh cốm.","en":"This is the total of both cake types in one box. Subtract the strawberry cakes to find the rice cakes."}},
            {"vi":"14 chiếc","en":"14 cakes","loi":{"vi":"Cách này cộng thêm 5 thay vì trừ 5. Con thử thay 14 vào biểu thức xem cả 4 hộp có đủ 36 chiếc không.","en":"This adds 5 instead of subtracting 5. Plug 14 back into the expression to see if 4 boxes equal 36."}},
            {"vi":"31 chiếc","en":"31 cakes","loi":{"vi":"Cách này lấy 36 trừ ngay cho 5 mà bỏ qua phép nhân với 4. Con hãy tìm giá trị của cả dấu ngoặc trước.","en":"This subtracts 5 straight from 36, ignoring the × 4. Find the value of the whole bracket first."}}],
          {"vi":"Tìm giá trị trong ngoặc trước: 5 + ? = 36 : 4 = 9 chiếc mỗi hộp. Số bánh cốm mỗi hộp là 9 − 5 = 4 chiếc.","en":"Find the bracket value first: 5 + ? = 36 ÷ 4 = 9 cakes per box. Rice cakes per box: 9 − 5 = 4."}),
        q("fu-muldiv-tt6", "m3-find-unknown", 2,
          {"vi":"Bảng ghi độ dài nửa đoạn AM của bốn sợi dây, M là trung điểm của sợi dây AB. Sợi dây nào vừa dài hơn 25 cm, vừa cắt được vừa đủ thành các đoạn 7 cm?","en":"The table gives the half-length AM of four cords, where M is the midpoint of cord AB. Which cord is longer than 25 cm and can be cut exactly into 7 cm pieces?"},
          {"vi":"Sợi B","en":"Cord B"},
          [{"vi":"Sợi A","en":"Cord A","loi":{"vi":"Thử nhân đôi AM rồi so với 25 cm.","en":"Double AM and compare it with 25 cm."}},
            {"vi":"Sợi C","en":"Cord C","loi":{"vi":"Sợi này đủ dài. Thử xem cắt từng đoạn 7 cm thì có thừa mẩu nào không.","en":"This one is long enough. Is anything left over after cutting 7 cm pieces?"}},
            {"vi":"Sợi D","en":"Cord D","loi":{"vi":"Thử tìm độ dài cả sợi dây trước, rồi cắt từng đoạn 7 cm.","en":"Find the full length of the cord first, then cut 7 cm pieces."}}],
          {"vi":"Vì M là trung điểm nên AB = AM × 2. Sợi B có AB = 14 × 2 = 28 cm (hơn 25 cm và 28 : 7 = 4). Các sợi khác đều không đạt.","en":"Since M is the midpoint, AB = AM × 2. Cord B gives 14 × 2 = 28 cm (over 25 cm and 28 ÷ 7 = 4). Other cords fail."},
          {"loai":"bang","cot":[{"vi":"Sợi dây","en":"Cord"},{"vi":"Nửa AM","en":"Half AM"}],"hang":[["A","11 cm"],["B","14 cm"],["C","15 cm"],["D","16 cm"]],"alt":{"vi":"Bảng độ dài nửa đoạn AM của 4 sợi dây: A là 11 cm, B là 14 cm, C là 15 cm, D là 16 cm.","en":"Table of half-length AM for 4 cords: A is 11 cm, B is 14 cm, C is 15 cm, D is 16 cm."}}),
        q("ex-order-tt5", "m3-expressions", 2,
          {"vi":"Nhìn biểu đồ giá các món ở vườn ươm. Chú Minh mua 1 cây xương rồng và 4 chậu đất. Chú Minh phải trả tất cả bao nhiêu tiền?","en":"Look at the nursery price chart. Uncle Minh buys 1 cactus and 4 clay pots. How much does he pay in total?"},
          {"vi":"24 000 đồng","en":"24 000 dong"},
          [{"vi":"48 000 đồng","en":"48 000 dong","loi":{"vi":"Cách này cộng giá hai món trước rồi mới nhân 4. Chú chỉ mua 1 cây xương rồng nên phải tính tiền 4 chậu đất trước.","en":"This adds both prices before multiplying by 4. He buys only 1 cactus, so find the cost of 4 pots first."}},
            {"vi":"36 000 đồng","en":"36 000 dong","loi":{"vi":"Cách này nhân nhầm số lượng 4 cho giá cây xương rồng thay vì chậu đất. Con hãy đọc lại món nào mua 4 cái.","en":"This multiplies 4 by the cactus price instead of the pot price. Reread which item is bought 4 times."}},
            {"vi":"12 000 đồng","en":"12 000 dong","loi":{"vi":"Số này mới là tiền của 1 cây xương rồng và 1 chậu đất. Con cần nhân giá chậu đất với số chậu chú mua.","en":"This is only the price of 1 cactus and 1 pot. Multiply the pot price by how many pots he buys."}}],
          {"vi":"Giá cây xương rồng là 8 000 đồng, chậu đất là 4 000 đồng. Tính 8 000 + 4 000 × 4 = 8 000 + 16 000 = 24 000 đồng.","en":"A cactus is 8 000 dong and a pot is 4 000 dong. Compute 8 000 + 4 000 × 4 = 8 000 + 16 000 = 24 000 dong."},
          {"loai":"cot","donVi":{"vi":"đồng","en":"VND"},"vach":2000,"cot":[{"so":6000,"nhan":{"vi":"Sen đá","en":"Succulent"}},{"so":8000,"nhan":{"vi":"Xương rồng","en":"Cactus"}},{"so":4000,"nhan":{"vi":"Chậu đất","en":"Clay pot"}}],"alt":{"vi":"Biểu đồ cột giá (đồng): Sen đá 6 000, Xương rồng 8 000, Chậu đất 4 000.","en":"Bar chart of prices (VND): Succulent 6 000, Cactus 8 000, Clay pot 4 000."}}),
        q("ex-order-tt6", "m3-expressions", 0,
          {"vi":"Tìm số ở dấu ? trong biểu thức ? + 6 × 4 = 50. Bạn Quân làm theo sơ đồ sau. Quân sai ở bước nào?","en":"Find the missing number in ? + 6 × 4 = 50. Quan follows this chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy xem lại thứ tự thực hiện phép tính khi có phép cộng và phép nhân, rồi thay kết quả cuối vào đề để thử lại.","en":"Review the order of operations for addition and multiplication, then plug the final number back into the expression to test."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy kiểm tra riêng từng bước: phần phép nhân đã tính đúng chưa, rồi kiểm tra quy tắc tìm số hạng chưa biết.","en":"Check each step separately: verify the multiplication first, then verify the rule for finding a missing addend."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con thử thay số tìm được ở cuối sơ đồ vào vị trí dấu ? rồi tính lại biểu thức xem có ra 50 không.","en":"Substitute the final number from the chart into ? and evaluate the expression to see if it equals 50."}}],
          {"vi":"Bước 1 nhân trước 6 × 4 = 24 là đúng. Sang Bước 2, tìm số hạng chưa biết phải lấy 50 − 24 = 26, không phải 50 + 24, nên Bước 2 sai.","en":"Step 1 multiplies first (6 × 4 = 24), which is right. In Step 2, finding the addend needs 50 − 24 = 26, not 50 + 24, so Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"B1: 6 × 4 = 24","en":"S1: 6 × 4 = 24"},{"vi":"B2: 50 + 24 = 74","en":"S2: 50 + 24 = 74"}],"alt":{"vi":"Sơ đồ 2 bước: B1 tính 6 × 4 = 24; B2 tìm ? bằng 50 + 24 = 74.","en":"2-step chart: S1 compute 6 × 4 = 24; S2 find ? as 50 + 24 = 74."}}),
        q("ex-left-tt5", "m3-expressions", 3,
          {"vi":"Thứ Bảy bạn Đạt đi bộ 3 500 m, Chủ nhật đi 2 500 m. Cả quãng đường ấy gồm 3 chặng dài bằng nhau. Mỗi chặng dài bao nhiêu mét?","en":"Dat walked 3 500 m on Saturday and 2 500 m on Sunday. The whole distance was made of 3 equal legs. How many metres long was each leg?"},
          {"vi":"2 000 m","en":"2 000 m"},
          [{"vi":"6 000 m","en":"6 000 m","loi":{"vi":"Số này mới là tổng quãng đường hai ngày trong ngoặc, chưa chia đều cho 3 chặng. Con hãy thực hiện tiếp phép chia.","en":"This is only the two-day total inside the brackets, not yet divided by 3 legs. Finish the division step."}},
            {"vi":"200 m","en":"200 m","loi":{"vi":"Cách này tính nhầm số chữ số 0 khi chia số tròn nghìn. Con hãy đọc tổng theo hàng nghìn rồi chia cho 3.","en":"This drops a zero when dividing thousands. Read the total in thousands first, then divide by 3."}},
            {"vi":"18 000 m","en":"18 000 m","loi":{"vi":"Cách này nhân tổng quãng đường với 3 thay vì chia đều. Độ dài một chặng phải ngắn hơn cả quãng đường.","en":"This multiplies the total distance by 3 instead of dividing. One leg must be shorter than the whole trip."}}],
          {"vi":"Viết biểu thức (3 500 + 2 500) : 3. Tính trong ngoặc trước: 3 500 + 2 500 = 6 000 m, rồi chia nhẩm 6 000 : 3 = 2 000 m.","en":"Write (3 500 + 2 500) ÷ 3. Add inside brackets first: 3 500 + 2 500 = 6 000 m, then divide 6 000 ÷ 3 = 2 000 m."}),
        q("ex-left-tt6", "m3-expressions", 1,
          {"vi":"Bốn thùng cam như nhau nặng tất cả 48 kg. Để tìm khối lượng 3 thùng cam, bốn bạn ghi cách tính vào bảng. Bạn nào đúng cả biểu thức lẫn kết quả?","en":"Four identical boxes of oranges weigh 48 kg in total. To find the weight of 3 boxes, four friends wrote their work. Whose work is completely right?"},
          {"vi":"Bạn An","en":"An"},
          [{"vi":"Bạn Bình","en":"Binh","loi":{"vi":"Biểu thức chỉ có phép chia và phép nhân nhưng cách này lại làm phép nhân trước. Con hãy tính từ trái sang phải.","en":"The expression has only division and multiplication, yet this multiplies first. Evaluate from left to right."}},
            {"vi":"Bạn Chi","en":"Chi","loi":{"vi":"Cách này nhân 48 với 4 thay vì chia để tìm 1 thùng. Con hãy xem 3 thùng cam phải nhẹ hơn hay nặng hơn 4 thùng.","en":"This multiplies 48 by 4 instead of dividing to find 1 box. Should 3 boxes weigh less or more than 4 boxes?"}},
            {"vi":"Bạn Dũng","en":"Dung","loi":{"vi":"Cách này thêm dấu ngoặc làm đổi thứ tự tính nên kết quả bé hơn cả 1 thùng. Con hãy tính khối lượng 1 thùng trước.","en":"Adding brackets changes the order and gives less than 1 box. Find the weight of 1 box first."}}],
          {"vi":"Tìm 1 thùng rồi nhân 3: 48 : 4 × 3. Biểu thức chỉ có chia và nhân nên tính từ trái sang phải: 48 : 4 = 12, 12 × 3 = 36 kg. Vậy Bạn An đúng.","en":"Find 1 box then multiply by 3: 48 ÷ 4 × 3. Going left to right gives 12 × 3 = 36 kg. So An is right."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Friend"},{"vi":"Cách tính (kg)","en":"Work (kg)"}],"hang":[["An","48 : 4 × 3 = 36"],["Bình","48 : 4 × 3 = 4"],["Chi","48 × 4 : 3 = 64"],["Dũng","48 : (4 × 3) = 4"]],"alt":{"vi":"Bảng 4 cách tính (kg): An 48:4×3=36; Bình 48:4×3=4; Chi 48×4:3=64; Dũng 48:(4×3)=4.","en":"Table of 4 methods (kg): An 48:4×3=36; Binh 48:4×3=4; Chi 48×4:3=64; Dung 48:(4×3)=4."}})
      ]
    },
    {
      id: "toan3-kh-nham-dat-tinh", title: {"vi":"Toán 3 · Ghép hai bài: tính nhẩm và đặt tính","en":"Maths 3 · Two lessons in one: mental and written sums"}, goal: GOAL,
      levels: [
        lv("mm-add-sub", "Cộng, trừ nhẩm số tròn", "Adding and subtracting round numbers"),
        lv("mm-mul-div", "Nhân, chia nhẩm số tròn", "Multiplying and dividing round numbers"),
        lv("mm-zeros", "Giữ đúng số chữ số 0", "Keeping the right number of zeros"),
        lv("o4-addsub", "Cộng, trừ trong phạm vi 10 000", "Adding and subtracting within 10 000"),
        lv("o4-muldiv", "Nhân, chia số có bốn chữ số", "Multiplying and dividing four-digit numbers")
      ],
      questions: [
        q("mm-add-sub-tt5", "m3-mental-math", 1,
          {"vi":"Quãng đường từ nhà tới sân vận động gồm hai chặng như hình. Tính nhẩm xem cả quãng đường dài bao nhiêu mét?","en":"The route from home to the stadium has two segments as shown. Mentally find the total length in metres."},
          {"vi":"7 000 m","en":"7 000 m"},
          [{"vi":"4 300 m","en":"4 300 m","loi":{"vi":"Cách này đổi 3 km thiếu một chữ số 0. Con hãy nhớ 1 km bằng bao nhiêu mét rồi cộng nhẩm theo hàng nghìn.","en":"This drops a zero when converting 3 km. Recall how many metres make 1 km, then add in thousands."}},
            {"vi":"700 m","en":"700 m","loi":{"vi":"Cách này viết thiếu một chữ số 0 ở kết quả cộng nhẩm. Con hãy đọc số theo hàng nghìn trước khi viết ra số.","en":"This misses a zero in the mental sum. Read the numbers as thousands before writing the result."}},
            {"vi":"1 000 m","en":"1 000 m","loi":{"vi":"Cách này lấy hai chặng trừ cho nhau thay vì cộng gộp. Quãng đường đi hết cả hai chặng phải dài hơn từng chặng.","en":"This subtracts the two segments instead of adding them. The whole trip must be longer than each segment."}}],
          {"vi":"Đổi 3 km = 3 000 m. Cộng nhẩm theo hàng nghìn: 3 nghìn + 4 nghìn = 7 nghìn, nên cả quãng đường dài 7 000 m.","en":"Convert 3 km = 3 000 m. Add in thousands: 3 thousand + 4 thousand = 7 thousand, so 7 000 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường tới sân","en":"To stadium"},"chang":[{"vi":"3 km","en":"3 km"},{"vi":"4 000 m","en":"4 000 m"}]}],"alt":{"vi":"Sơ đồ đường từ nhà tới sân vận động gồm hai chặng: 3 km và 4 000 m.","en":"Route from home to stadium with two segments: 3 km and 4 000 m."}}),
        q("mm-add-sub-tt6", "m3-mental-math", 3,
          {"vi":"Một cửa hàng có một số quyển lịch. Sau khi bán 3 000 quyển thì còn 5 000 quyển. Bạn Hoa nhẩm lúc đầu có 2 000 quyển. Hoa nhẩm đúng hay sai?","en":"A shop had some calendars. After selling 3 000, there are 5 000 left. Hoa mentally calculates 2 000 at the start. Is Hoa right or wrong?"},
          {"vi":"Sai, lúc đầu phải có 8 000 quyển","en":"Wrong, there must be 8 000 calendars at first"},
          [{"vi":"Đúng, vì 5 nghìn trừ 3 nghìn là 2 nghìn","en":"Right, as 5 thousand minus 3 thousand is 2 thousand","loi":{"vi":"Con thử lấy 2 000 quyển bán đi 3 000 quyển xem có được không. Số lịch lúc đầu phải nhiều hơn số còn lại.","en":"Can you sell 3 000 calendars if you only started with 2 000? The starting amount must be greater than what is left."}},
            {"vi":"Sai, lúc đầu chỉ có 800 quyển","en":"Wrong, there were only 800 calendars at first","loi":{"vi":"Cách này viết thiếu một chữ số 0 khi cộng nhẩm số tròn nghìn. Con hãy đọc kết quả theo hàng nghìn để kiểm tra.","en":"This drops a zero when adding thousands. Read the sum in thousands to check the number of zeros."}},
            {"vi":"Sai, lúc đầu phải có 80 000 quyển","en":"Wrong, there must be 80 000 calendars at first","loi":{"vi":"Cách này viết thừa một chữ số 0. 5 nghìn cộng 3 nghìn vẫn nằm ở hàng nghìn, chưa lên hàng chục nghìn.","en":"This adds an extra zero. 5 thousand plus 3 thousand stays in the thousands place."}}],
          {"vi":"Số quyển lịch lúc đầu là số bị trừ nên cộng nhẩm: 5 nghìn + 3 nghìn = 8 nghìn, tức 8 000 quyển. Hoa trừ nhầm nên sai.","en":"The starting number is the minuend, so add mentally: 5 thousand + 3 thousand = 8 000 calendars. Hoa subtracted, so she is wrong."}),
        q("mm-mul-div-tt5", "m3-mental-math", 0,
          {"vi":"Tuyến đường thẳng trong khu du lịch dài 8 km. Trạm dừng chân nằm đúng trung điểm tuyến đường. Từ đầu tuyến đến trạm dừng dài bao nhiêu mét?","en":"A straight park road is 8 km long. A rest stop sits at its exact midpoint. How many metres is it from the start to the rest stop?"},
          {"vi":"4 000 m","en":"4 000 m"},
          [{"vi":"400 m","en":"400 m","loi":{"vi":"Cách này viết thiếu một chữ số 0 sau khi đổi sang mét và chia đôi. Con hãy nhẩm lại 8 nghìn chia 2.","en":"This misses a zero after converting to metres and halving. Mentally compute 8 thousand divided by 2 again."}},
            {"vi":"16 000 m","en":"16 000 m","loi":{"vi":"Cách này nhân đôi thay vì chia đôi. Trung điểm chia đoạn đường thành hai nửa bằng nhau nên phải ngắn hơn cả tuyến.","en":"This doubles the length instead of halving it. A midpoint splits the road in half, so it must be shorter."}},
            {"vi":"40 000 m","en":"40 000 m","loi":{"vi":"Cách này viết thừa một chữ số 0. Con thử nhân đôi số này xem có bằng 8 000 m không.","en":"This writes an extra zero. Double this number to check whether it matches 8 000 m."}}],
          {"vi":"Đổi 8 km = 8 000 m. Trung điểm chia đôi đoạn đường nên dài 8 000 : 2 = 4 000 m.","en":"Convert 8 km = 8 000 m. The midpoint halves the distance: 8 000 ÷ 2 = 4 000 m."}),
        q("mm-mul-div-tt6", "m3-mental-math", 2,
          {"vi":"Để tính nhẩm giá trị biểu thức 20 000 − 3 000 × 5, bạn Kiên làm theo sơ đồ sau. Kiên sai ở bước nào?","en":"To mentally evaluate 20 000 − 3 000 × 5, Kien follows this chart. Which step is wrong?"},
          {"vi":"Không có bước nào sai","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy kiểm tra lại thứ tự thực hiện phép tính khi có cả trừ và nhân, rồi nhẩm 3 nghìn nhân 5 bằng mấy nghìn.","en":"Check the order of operations when both subtraction and multiplication appear, then compute 3 thousand times 5."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Con hãy thử cộng ngược số kết quả cuối với 15 000 xem có bằng đúng 20 000 không.","en":"Try adding the final result back to 15 000 to check whether it equals 20 000."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy tự tính nhẩm lại biểu thức theo đúng quy tắc nhân trước, trừ sau rồi đối chiếu từng ô trong sơ đồ.","en":"Recompute the expression yourself using multiply before subtract, then compare with each box in the chart."}}],
          {"vi":"Nhân trước: 3 nghìn × 5 = 15 nghìn (15 000). Trừ sau: 20 nghìn − 15 nghìn = 5 nghìn (5 000). Vậy Kiên không sai bước nào.","en":"Multiply first: 3 000 × 5 = 15 000. Subtract next: 20 000 − 15 000 = 5 000. So no step is wrong."},
          {"loai":"day","o":[{"vi":"B1: 3 000×5 = 15 000","en":"S1: 3 000×5 = 15 000"},{"vi":"B2: 20 000−15 000 = 5 000","en":"S2: 20 000−15 000 = 5 000"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là 3 000 × 5 = 15 000; B2 là 20 000 − 15 000 = 5 000.","en":"2-step chart: S1 is 3 000 × 5 = 15 000; S2 is 20 000 − 15 000 = 5 000."}}),
        q("mm-zeros-tt5", "m3-mental-math", 2,
          {"vi":"Mỗi đoạn dây cáp dài 500 mm. Nối liền 4 đoạn như thế thì được sợi dây dài bao nhiêu mét?","en":"Each cable piece is 500 mm long. Joining 4 pieces end to end makes a cable how many metres long?"},
          {"vi":"2 m","en":"2 m"},
          [{"vi":"20 m","en":"20 m","loi":{"vi":"Cách này bỏ thiếu một chữ số 0 khi đổi từ mi-li-mét sang mét. Con hãy nhớ 1 m bằng bao nhiêu mi-li-mét.","en":"This drops too few zeros when converting millimetres to metres. Recall how many millimetres make 1 m."}},
            {"vi":"200 m","en":"200 m","loi":{"vi":"Cách này tính sai tích 500 × 4 hoặc nhầm 1 m bằng 10 mm. Con hãy nhẩm 5 trăm nhân 4 rồi đổi ra mét.","en":"This miscalculates 500 × 4 or assumes 1 m = 10 mm. Compute 5 hundred times 4, then convert to metres."}},
            {"vi":"2 000 m","en":"2 000 m","loi":{"vi":"Số này đang ở đơn vị mi-li-mét, chưa đổi sang mét. Con hãy đổi kết quả mi-li-mét đó sang đơn vị mét.","en":"This number is still in millimetres, not metres. Convert the millimetre total into metres."}}],
          {"vi":"Nhẩm 5 trăm × 4 = 20 trăm = 2 000 mm (vì 5 × 4 = 20 có sẵn một chữ số 0). Đổi 2 000 mm = 2 m.","en":"Compute 5 hundred × 4 = 20 hundred = 2 000 mm. Converting gives 2 000 mm = 2 m."}),
        q("mm-zeros-tt6", "m3-mental-math", 0,
          {"vi":"Trong phép nhân nhẩm ? × 5 = 4 000, bạn Lâm điền số 80 vì thấy 8 × 5 = 40 rồi thêm một chữ số 0. Lâm điền đúng hay sai?","en":"In ? × 5 = 4 000, Lam puts 80 because 8 × 5 = 40 and he adds one zero. Is Lam right or wrong?"},
          {"vi":"Sai, vì 80 × 5 chỉ bằng 400","en":"Wrong, as 80 × 5 is only 400"},
          [{"vi":"Đúng, vì 80 × 5 bằng 4 000","en":"Right, as 80 × 5 equals 4 000","loi":{"vi":"Con thử nhẩm 8 chục nhân 5 bằng mấy chục rồi viết ra số xem có đủ ba chữ số 0 không.","en":"Try computing 8 tens times 5 and write the number to see whether it has three zeros."}},
            {"vi":"Sai, vì số cần điền phải là 8 000","en":"Wrong, as the missing number must be 8 000","loi":{"vi":"Số này quá lớn vì 8 nghìn nhân 5 sẽ lên hàng chục nghìn. Con hãy thử thay số này vào phép nhân để kiểm tra.","en":"This number is too large since 8 thousand times 5 reaches tens of thousands. Plug it back in to test."}},
            {"vi":"Sai, vì số cần điền phải là 8","en":"Wrong, as the missing number must be 8","loi":{"vi":"Con thử thay 8 vào dấu ? rồi nhân với 5 xem tích có bằng 4 000 không.","en":"Try putting 8 into ? and multiplying by 5 to see whether the product equals 4 000."}}],
          {"vi":"Thử lại: 80 × 5 = 400, thiếu một chữ số 0. Muốn tích là 4 000 thì thừa số chưa biết là 4 000 : 5 = 800, nên Lâm điền sai.","en":"Check: 80 × 5 = 400, missing a zero. The missing factor is 4 000 ÷ 5 = 800, so Lam is wrong."}),
        q("o4-addsub-tt5", "m3-ops-10000", 3,
          {"vi":"Tuyến đường từ xã A qua trạm B đến huyện C gồm hai chặng như hình. Cả tuyến đường dài tất cả bao nhiêu mét?","en":"The road from commune A through station B to district C has two segments as shown. How many metres long is the whole road?"},
          {"vi":"4 225 m","en":"4 225 m"},
          [{"vi":"4 125 m","en":"4 125 m","loi":{"vi":"Cách này đặt tính cộng nhưng quên nhớ từ hàng chục sang hàng trăm. Con hãy đặt tính thẳng cột rồi cộng lại từng hàng.","en":"This forgets to carry from the tens to the hundreds place. Line up the digits and add column by column."}},
            {"vi":"3 125 m","en":"3 125 m","loi":{"vi":"Cách này quên nhớ ở cả hàng trăm và hàng nghìn. Con hãy lấy tổng vừa tìm trừ đi một chặng để thử lại xem có khớp không.","en":"This misses carrying in two columns. Subtract one segment from your total to check whether it matches the other."}},
            {"vi":"2 425 m","en":"2 425 m","loi":{"vi":"Cách này đổi sai 2 km sang mét nên tổng quá nhỏ. Con hãy nhớ 1 km bằng bao nhiêu mét rồi đổi lại chặng đầu.","en":"This converts 2 km to metres wrongly, making the sum too small. Recall how many metres make 1 km and convert again."}}],
          {"vi":"Đổi 2 km 350 m = 2 350 m. Cả tuyến đường dài 2 350 + 1 875 = 4 225 m.","en":"Convert 2 km 350 m = 2 350 m. The whole road is 2 350 + 1 875 = 4 225 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Tuyến A–B–C","en":"Route A–B–C"},"chang":[{"vi":"2 km","en":"2 km"},{"vi":"350 m","en":"350 m"},{"vi":"1 875 m","en":"1 875 m"}]}],"alt":{"vi":"Sơ đồ tuyến đường gồm ba đoạn nối tiếp: 2 km, 350 m và 1 875 m.","en":"Route diagram with three consecutive segments: 2 km, 350 m and 1 875 m."}}),
        q("o4-addsub-tt6", "m3-ops-10000", 1,
          {"vi":"Kho có một số bao gạo, sau khi xuất đi 1 465 bao thì còn 2 780 bao. Để tìm số bao gạo lúc đầu, bạn Mai làm theo sơ đồ sau. Mai sai ở bước nào?","en":"A warehouse had some bags of rice. After shipping 1 465 bags, 2 780 bags remain. To find the starting number, Mai follows this chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Con hãy thử đặt tính lại phép trừ trong sơ đồ, đồng thời kiểm tra xem số bao lúc đầu phải nhiều hơn hay ít hơn số bao còn lại.","en":"Recheck the subtraction in the chart, and ask whether the starting number of bags should be larger or smaller than what remains."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy kiểm tra riêng hai việc: phép tính chọn đã đúng quy tắc tìm số bị trừ chưa, và kết quả của phép trừ đó có khớp không.","en":"Check two things separately: whether the chosen operation matches finding the minuend, and whether the subtraction result itself is accurate."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Con thử lấy kết quả cuối cùng trừ đi 1 465 bao đã xuất xem có còn lại 2 780 bao không.","en":"Try subtracting 1 465 shipped bags from the final result to see if 2 780 bags remain."}}],
          {"vi":"Số bao gạo lúc đầu là số bị trừ nên phải lấy số còn lại cộng số đã xuất (2 780 + 1 465 = 4 245 bao). Mai chọn phép trừ nên sai ở Bước 1.","en":"The starting amount is the minuend, so we must add (2 780 + 1 465 = 4 245 bags). Mai chose subtraction, so Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Lấy 2 780 − 1 465","en":"S1: Take 2 780 − 1 465"},{"vi":"B2: Kết quả 1 315 bao","en":"S2: Result 1 315 bags"}],"alt":{"vi":"Sơ đồ 2 bước: B1 lấy 2 780 − 1 465; B2 kết quả 1 315 bao.","en":"2-step chart: S1 take 2 780 − 1 465; S2 result 1 315 bags."}}),
        q("o4-muldiv-tt5", "m3-ops-10000", 1,
          {"vi":"Xưởng đóng 4 thùng vở, mỗi thùng 1 215 quyển, và còn 340 quyển lẻ trên bàn. Hỏi xưởng có tất cả bao nhiêu quyển vở?","en":"A workshop packs 4 boxes of 1 215 notebooks each, with 340 loose notebooks on a table. How many notebooks does the workshop have in total?"},
          {"vi":"5 200 quyển","en":"5 200 notebooks"},
          [{"vi":"4 860 quyển","en":"4 860 notebooks","loi":{"vi":"Số này mới là số vở trong 4 thùng, chưa gộp phần vở lẻ trên bàn. Con hãy đọc lại đề để tính nốt bước sau.","en":"This is only the notebooks in the 4 boxes, missing the loose ones. Reread the problem to finish the second step."}},
            {"vi":"6 220 quyển","en":"6 220 notebooks","loi":{"vi":"Cách này cộng số vở lẻ trước rồi mới nhân 4. Số vở lẻ chỉ có một phần nên phải tính phép nhân trước.","en":"This adds the loose notebooks before multiplying by 4. The loose ones are not in every box, so multiply first."}},
            {"vi":"5 180 quyển","en":"5 180 notebooks","loi":{"vi":"Cách này quên cộng số nhớ ở hàng chục khi đặt tính nhân. Con hãy nhân lại từng hàng từ phải sang trái.","en":"This forgets to add the carried ten when multiplying. Multiply again column by column from right to left."}}],
          {"vi":"Viết biểu thức 1 215 × 4 + 340. Nhân trước được 4 860, cộng thêm 340 được 5 200 quyển vở.","en":"Write 1 215 × 4 + 340. Multiply first to get 4 860, then add 340 for 5 200 notebooks."}),
        q("o4-muldiv-tt6", "m3-ops-10000", 3,
          {"vi":"Đoạn đường thẳng từ cổng công viên tới hồ dài 2 418 m. Chú bảo vệ đặt trạm nước ở đúng trung điểm và ghi cách cổng 129 m. Chú ghi đúng hay sai?","en":"A straight park path to the lake is 2 418 m long. The guard puts a water station at the midpoint and records 129 m from the gate. Is that right or wrong?"},
          {"vi":"Sai, vì nửa đoạn đường là 1 209 m","en":"Wrong, as half the path is 1 209 m"},
          [{"vi":"Đúng, vì chia đôi 2 418 được 129 m","en":"Right, as halving 2 418 gives 129 m","loi":{"vi":"Con thử lấy 129 nhân với 2 xem có ra đúng 2 418 m không. Mỗi lần hạ một chữ số đều phải viết một chữ số vào thương.","en":"Try multiplying 129 by 2 to see if it equals 2 418 m. Every digit brought down needs a digit in the quotient."}},
            {"vi":"Sai, vì nửa đoạn đường là 1 290 m","en":"Wrong, as half the path is 1 290 m","loi":{"vi":"Cách này viết nhầm vị trí chữ số 0 trong thương. Con hãy thử nhân số này với 2 xem có khớp 2 418 không.","en":"This places the zero in the wrong position in the quotient. Multiply this number by 2 to check against 2 418."}},
            {"vi":"Sai, vì nửa đoạn đường là 4 836 m","en":"Wrong, as half the path is 4 836 m","loi":{"vi":"Cách này nhân đôi thay vì chia đôi độ dài đoạn đường. Trung điểm phải nằm giữa và cách cổng ngắn hơn cả đoạn.","en":"This doubles the length instead of halving it. The midpoint must be closer to the gate than the full path."}}],
          {"vi":"Trung điểm chia đôi đoạn đường: 2 418 : 2 = 1 209 m (hạ 1 bé hơn 2 phải viết 0 vào thương). Vậy chú ghi 129 m là sai.","en":"The midpoint halves the path: 2 418 ÷ 2 = 1 209 m (bringing down 1 gives 0 in the quotient). So 129 m is wrong."})
      ]
    },
    {
      id: "toan3-kh-km-trung-diem", title: {"vi":"Toán 3 · Ghép hai bài: ki-lô-mét và trung điểm","en":"Maths 3 · Two lessons in one: kilometres and midpoints"}, goal: GOAL,
      levels: [
        lv("km-convert", "Đổi ki-lô-mét, mét, mi-li-mét", "Converting kilometres, metres and millimetres"),
        lv("km-unit", "Chọn đơn vị đo độ dài cho hợp lý", "Choosing a sensible unit of length"),
        lv("mp-between", "Ba điểm thẳng hàng, điểm ở giữa hai điểm", "Collinear points and a point between two points"),
        lv("mp-mid", "Tìm trung điểm bằng đo và gấp", "Finding a midpoint by measuring and folding")
      ],
      questions: [
        q("km-convert-tt5", "m3-km", 0,
          {"vi":"Quãng đường chạy bộ buổi sáng dài tất cả 3 km gồm hai chặng như hình. Chú Minh đã chạy hết chặng đầu, còn phải chạy chặng sau dài bao nhiêu mét?","en":"The morning jogging route is 3 km long in total, split into two segments as shown. Uncle Minh finished the first segment. How many metres remain?"},
          {"vi":"1 650 m","en":"1 650 m"},
          [{"vi":"2 650 m","en":"2 650 m","loi":{"vi":"Cách này đặt tính trừ nhưng quên nhớ sang hàng nghìn. Con hãy lấy kết quả vừa tìm cộng lại với 1 350 m để thử.","en":"This forgets to borrow from the thousands column. Add your result back to 1 350 m to check."}},
            {"vi":"1 750 m","en":"1 750 m","loi":{"vi":"Cách này quên nhớ từ hàng chục sang hàng trăm khi trừ. Con hãy đặt tính thẳng cột rồi trừ lại từ phải sang trái.","en":"This misses borrowing from the hundreds column. Line up the digits and subtract again from right to left."}},
            {"vi":"4 350 m","en":"4 350 m","loi":{"vi":"Cách này cộng hai số thay vì trừ. Chặng còn lại phải ngắn hơn cả quãng đường 3 km ban đầu.","en":"This adds the two lengths instead of subtracting. The remaining segment must be shorter than the full 3 km."}}],
          {"vi":"Đổi 3 km = 3 000 m. Chặng còn lại dài 3 000 − 1 350 = 1 650 m.","en":"Convert 3 km = 3 000 m. The remaining segment is 3 000 − 1 350 = 1 650 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường chạy 3 km","en":"3 km route"},"chang":[{"vi":"1 350 m","en":"1 350 m"},{"vi":"? m","en":"? m"}]}],"alt":{"vi":"Sơ đồ đường chạy dài 3 km gồm hai chặng: 1 350 m và dấu hỏi m.","en":"Route diagram of 3 km with two segments: 1 350 m and question mark m."}}),
        q("km-convert-tt6", "m3-km", 2,
          {"vi":"Bảng ghi độ dài cả đoạn đường thẳng và khoảng cách từ đầu đường đến biển báo của bốn tuyến. Ở tuyến nào biển báo nằm đúng trung điểm cả tuyến?","en":"The table shows the full length of four straight routes and the distance from the start to a sign. On which route is the sign at the exact midpoint?"},
          {"vi":"Tuyến A","en":"Route A"},
          [{"vi":"Tuyến B","en":"Route B","loi":{"vi":"Cách này đổi ki-lô-mét sang mét bị thiếu chữ số 0. Con hãy đổi độ dài cả tuyến ra mét rồi chia đôi để đối chiếu.","en":"This misses a zero when converting km to m. Convert the full route length to metres, then halve it to compare."}},
            {"vi":"Tuyến C","en":"Route C","loi":{"vi":"Khoảng cách đến biển báo ở tuyến này chưa bằng một nửa cả tuyến. Con thử nhân đôi khoảng cách đó xem có bằng 3 000 m không.","en":"The sign distance here is not half the route. Double that distance to see if it equals 3 000 m."}},
            {"vi":"Tuyến D","en":"Route D","loi":{"vi":"Khoảng cách đến biển báo lại dài hơn cả tuyến đường. Trung điểm phải nằm giữa và cách đầu đường bằng nửa cả đoạn.","en":"This sign distance is longer than the route itself. The midpoint must lie halfway along the route."}}],
          {"vi":"Ở Tuyến A, đổi 2 km = 2 000 m; một nửa là 2 000 : 2 = 1 000 m, đúng bằng khoảng cách đến biển báo. Ba tuyến còn lại đều không khớp.","en":"For Route A, 2 km = 2 000 m and half is 1 000 m, matching the sign distance. The other three routes do not match."},
          {"loai":"bang","cot":[{"vi":"Tuyến","en":"Route"},{"vi":"Cả tuyến","en":"Total"},{"vi":"Tới biển","en":"To sign"}],"hang":[["A","2 km","1 000 m"],["B","4 km","200 m"],["C","3 km","1 200 m"],["D","2 km","4 000 m"]],"alt":{"vi":"Bảng 4 tuyến đường: A dài 2 km, biển 1 000 m; B 4 km, 200 m; C 3 km, 1 200 m; D 2 km, 4 000 m.","en":"Table of 4 routes: A 2 km, sign 1 000 m; B 4 km, 200 m; C 3 km, 1 200 m; D 2 km, 4 000 m."}}),
        q("km-unit-tt5", "m3-km", 2,
          {"vi":"Đường làng gồm hai đoạn nối tiếp, dài 1 200 m và 800 m. Biển ghi độ dài cả con đường là số 2, nhưng đơn vị bị mờ. Đơn vị đó là gì?","en":"A village road has two parts in a row, 1 200 m and 800 m long. A sign gives the length of the whole road as 2, but the unit has faded. What is the unit?"},
          {"vi":"ki-lô-mét","en":"kilometre"},
          [{"vi":"mét","en":"metre","loi":{"vi":"Thử so 2 m với một sải tay người lớn. Con đường này có ngắn như vậy không?","en":"Compare 2 m with an adult’s arm span. Is this road that short?"}},
            {"vi":"xăng-ti-mét","en":"centimetre","loi":{"vi":"Thử nhìn 2 cm trên thước kẻ rồi so với con đường.","en":"Look at 2 cm on a ruler and compare it with the road."}},
            {"vi":"mi-li-mét","en":"millimetre","loi":{"vi":"Đơn vị này dùng để đo vật rất mỏng, rất nhỏ. Thử nghĩ con đường cần đơn vị nhỏ hay lớn hơn mét.","en":"This unit measures very thin or tiny things. Does a road need a unit smaller or larger than a metre?"}}],
          {"vi":"Tổng độ dài con đường là 1 200 + 800 = 2 000 m. Vì 1 000 m = 1 km nên 2 000 m = 2 km, chọn đơn vị ki-lô-mét.","en":"The total length is 1 200 + 800 = 2 000 m. Since 1 000 m = 1 km, 2 000 m = 2 km, so choose kilometres."}),
        q("km-unit-tt6", "m3-km", 0,
          {"vi":"Trên đường thẳng từ nhà (A) đến trường (C) dài 2 km, có tiệm sách (B) nằm giữa A và C. Nhìn bảng bốn cách ghi độ dài AB và BC, cách nào vừa hợp lí vừa khớp 2 km?","en":"On a 2 km straight road from home (A) to school (C), a bookshop (B) lies between A and C. Which row in the table has realistic units and matches 2 km?"},
          {"vi":"Cách 1","en":"Row 1"},
          [{"vi":"Cách 2","en":"Row 2","loi":{"vi":"Đơn vị ở dòng này làm quãng đường đi học dài tới hàng nghìn ki-lô-mét, không hợp thực tế và không khớp 2 km.","en":"The unit here makes the walk to school thousands of kilometres long, which is unrealistic and does not match 2 km."}},
            {"vi":"Cách 3","en":"Row 3","loi":{"vi":"Đơn vị ở dòng này hợp lí nhưng tổng hai đoạn AB và BC chưa đủ 2 km. Con hãy đổi 2 km ra mét rồi cộng thử.","en":"The unit here makes sense, but AB plus BC does not reach 2 km. Convert 2 km to metres and add again."}},
            {"vi":"Cách 4","en":"Row 4","loi":{"vi":"Tổng hai số ở dòng này chỉ bằng 2 m chứ không phải 2 km. Con hãy nhớ 1 000 mm mới bằng 1 m.","en":"These two segments add up to only 2 m, not 2 km. Remember that 1 000 mm is only 1 m."}}],
          {"vi":"Vì B nằm giữa A và C nên AB + BC = AC = 2 km = 2 000 m. Chỉ Cách 1 có 1 200 m + 800 m = 2 000 m và đơn vị hợp lí.","en":"Since B lies between A and C, AB + BC = 2 km = 2 000 m. Only Row 1 gives 1 200 m + 800 m = 2 000 m with realistic units."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Row"},{"vi":"AB","en":"AB"},{"vi":"BC","en":"BC"}],"hang":[["1","1 200 m","800 m"],["2","1 200 km","800 km"],["3","1 200 m","600 m"],["4","1 200 mm","800 mm"]],"alt":{"vi":"Bảng 4 cách ghi AB và BC: Cách 1 là 1 200 m, 800 m; Cách 2 là 1 200 km, 800 km; Cách 3 là 1 200 m, 600 m; Cách 4 là 1 200 mm, 800 mm.","en":"Table of 4 rows for AB and BC: Row 1 is 1 200 m, 800 m; Row 2 is 1 200 km, 800 km; Row 3 is 1 200 m, 600 m; Row 4 is 1 200 mm, 800 mm."}}),
        q("mp-between-tt5", "m3-midpoint", 3,
          {"vi":"Ba cột mốc A, B, C ở trên một con đường thẳng. Từ A đến B dài 1 300 m, từ A đến C dài 700 m, từ B đến C dài 2 km. Cột mốc nào nằm giữa hai cột mốc kia?","en":"Three markers A, B and C stand on a straight road. A to B is 1 300 m, A to C is 700 m, and B to C is 2 km. Which marker lies between the other two?"},
          {"vi":"Cột mốc A","en":"Marker A"},
          [{"vi":"Cột mốc B","en":"Marker B","loi":{"vi":"Đọc theo thứ tự chữ cái thì B ở giữa. Thử vẽ ba cột mốc theo đúng các số đo xem sao.","en":"B is in the middle of the alphabet order. Draw the markers using the distances given."}},
            {"vi":"Cột mốc C","en":"Marker C","loi":{"vi":"Nếu C ở giữa thì đoạn từ A đến B phải dài nhất. Thử so ba đoạn đường.","en":"If C were in the middle, A to B would be the longest. Compare the three distances."}},
            {"vi":"Không có cột mốc nào","en":"None of them","loi":{"vi":"Ba cột mốc cùng nằm trên một đường thẳng. Thử đổi các số đo về cùng đơn vị rồi cộng hai đoạn ngắn.","en":"The markers are on one straight road. Change to the same unit and add the two shorter distances."}}],
          {"vi":"Đổi 2 km = 2 000 m. Vì 1 300 + 700 = 2 000 nên AB + AC = BC. Vậy A nằm giữa B và C.","en":"2 km = 2 000 m. As 1 300 + 700 = 2 000, AB + AC = BC. So A lies between B and C."}),
        q("mp-between-tt6", "m3-midpoint", 1,
          {"vi":"Trên đoạn đường thẳng từ nhà đến chợ dài 2 km, tiệm bánh nằm giữa nhà và chợ, cách nhà 850 m. Bạn Đạt nói tiệm bánh cách chợ 1 150 m. Đạt nói đúng hay sai?","en":"On a 2 km straight road from home to the market, a bakery lies between them, 850 m from home. Dat says the bakery is 1 150 m from the market. Is Dat right?"},
          {"vi":"Đúng, vì 2 000 − 850 bằng 1 150 m","en":"Right, as 2 000 − 850 equals 1 150 m"},
          [{"vi":"Sai, vì tiệm bánh cách chợ 1 250 m","en":"Wrong, as the bakery is 1 250 m away","loi":{"vi":"Cách này đặt tính trừ quên nhớ từ hàng chục sang hàng trăm. Con hãy cộng thử 1 250 m với 850 m xem có bằng 2 000 m không.","en":"This misses a borrow when subtracting. Add 1 250 m and 850 m to check whether they equal 2 000 m."}},
            {"vi":"Sai, vì tiệm bánh cách chợ 2 850 m","en":"Wrong, as the bakery is 2 850 m away","loi":{"vi":"Cách này cộng hai đoạn thay vì trừ. Vì tiệm bánh nằm giữa nhà và chợ nên khoảng cách tới chợ phải bé hơn 2 km.","en":"This adds instead of subtracting. Since the bakery is between home and the market, its distance to the market must be under 2 km."}},
            {"vi":"Sai, vì tiệm bánh cách chợ 150 m","en":"Wrong, as the bakery is 150 m away","loi":{"vi":"Cách này nhầm 2 km chỉ bằng 1 000 m. Con hãy đổi lại 2 km ra mét rồi kiểm tra phép trừ.","en":"This treats 2 km as 1 000 m. Convert 2 km to metres again before subtracting."}}],
          {"vi":"Đổi 2 km = 2 000 m. Vì tiệm bánh nằm giữa nhà và chợ nên khoảng cách tới chợ là 2 000 − 850 = 1 150 m. Vậy Đạt nói đúng.","en":"Convert 2 km = 2 000 m. Since the bakery lies between them, the remaining distance is 2 000 − 850 = 1 150 m. So Dat is right."}),
        q("mp-mid-tt5", "m3-midpoint", 1,
          {"vi":"Đường thẳng từ nhà Nam đến trường dài 1 600 m, cây đa ở đúng trung điểm. Nam đi từ nhà, đã qua cây đa 150 m. Nam còn phải đi bao nhiêu mét nữa?","en":"The straight road from Nam’s home to school is 1 600 m long, with a banyan tree at the midpoint. Nam has walked from home to 150 m past the tree. How many metres are left?"},
          {"vi":"650 m","en":"650 m"},
          [{"vi":"950 m","en":"950 m","loi":{"vi":"Số này là quãng đường Nam đã đi. Thử đọc lại xem đề hỏi phần nào.","en":"This is how far Nam has walked. Which part does the question ask for?"}},
            {"vi":"800 m","en":"800 m","loi":{"vi":"Số này là từ cây đa đến trường. Thử vẽ chỗ Nam đang đứng.","en":"This is from the tree to school. Draw where Nam is standing."}},
            {"vi":"1 450 m","en":"1 450 m","loi":{"vi":"Cách này coi như Nam mới đi 150 m từ nhà. Thử vẽ cây đa vào con đường.","en":"This is as if Nam had walked only 150 m from home. Draw the tree on the road."}}],
          {"vi":"Từ cây đa đến trường dài 1 600 : 2 = 800 m. Nam đã qua cây đa 150 m nên còn 800 − 150 = 650 m.","en":"From the tree to school is 1 600 ÷ 2 = 800 m. Nam is 150 m past the tree, so 800 − 150 = 650 m are left."}),
        q("mp-mid-tt6", "m3-midpoint", 3,
          {"vi":"Băng giấy đặt trên thước từ vạch 1 cm đến vạch 9 cm như hình. Bạn Nhi tìm vạch trung điểm bằng cách tính (9 − 1) : 2 = 4 rồi chấm ở vạch 4 cm. Nhi sai ở đâu?","en":"A paper strip lies on a ruler from 1 cm to 9 cm as shown. Nhi computes (9 − 1) ÷ 2 = 4 and marks the 4 cm mark as the midpoint. Where is Nhi's mistake?"},
          {"vi":"Chưa cộng thêm vạch đầu 1 cm, đúng là vạch 5 cm","en":"Forgot to add the 1 cm start, so the mark is 5 cm"},
          [{"vi":"Tính sai biểu thức trong ngoặc, 9 − 1 phải bằng 7","en":"Wrong bracket subtraction, 9 − 1 must be 7","loi":{"vi":"Con hãy đếm từng khoảng 1 cm từ vạch 1 đến vạch 9 trên thước xem băng giấy dài mấy xăng-ti-mét.","en":"Count each 1 cm step from 1 to 9 on the ruler to check the length of the paper strip."}},
            {"vi":"Phải bỏ dấu ngoặc để tính 9 − 1 : 2 trước","en":"Must drop brackets to compute 9 − 1 : 2 first","loi":{"vi":"Bỏ dấu ngoặc sẽ không tìm được độ dài băng giấy trước khi chia đôi. Con hãy đo hai đoạn hai bên vạch 4 cm để kiểm tra.","en":"Dropping brackets fails to find the strip length before halving. Measure both sides of the 4 cm mark to check."}},
            {"vi":"Nhi không sai, vạch 4 cm cách đều hai đầu băng giấy","en":"Nhi is right, 4 cm is halfway between both ends","loi":{"vi":"Con hãy đo thử khoảng từ vạch 1 đến vạch 4 và từ vạch 4 đến vạch 9 trên thước xem hai đoạn có bằng nhau không.","en":"Compare the distance from 1 cm to 4 cm with the distance from 4 cm to 9 cm on the ruler."}}],
          {"vi":"Nửa băng giấy dài (9 − 1) : 2 = 4 cm. Vì đầu băng đặt ở vạch 1 cm nên trung điểm nằm ở vạch 1 + 4 = 5 cm, không phải vạch 4 cm.","en":"Half the strip is (9 − 1) ÷ 2 = 4 cm. Since it starts at 1 cm, the midpoint is at 1 + 4 = 5 cm, not 4 cm."},
          {"loai":"thuoc","dai":10,"tu":1,"den":9,"nhan":{"vi":"Băng giấy","en":"Paper strip"},"alt":{"vi":"Thước 10 cm, băng giấy nằm từ vạch 1 cm đến vạch 9 cm.","en":"A 10 cm ruler with a paper strip placed from 1 cm to 9 cm."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3KetHop2Drills };
})(typeof window === 'undefined' ? globalThis : window);
