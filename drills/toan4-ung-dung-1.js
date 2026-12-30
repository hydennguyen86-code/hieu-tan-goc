/* Bộ luyện Toán 4 trong đời thực, phần 1: 29 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop4-ung-dung.test.js.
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

  KL.toan4UngDung1Drills = [
    {
      id: "toan4-ud-so-va-phan-so", title: {"vi":"Toán 4 · Số lớn và phân số trong đời thực","en":"Maths 4 · Big numbers and fractions in real life"}, goal: GOAL,
      levels: [
        lv("m4-bn-read", "Đọc, viết số lớn", "Reading and writing large numbers"),
        lv("m4-bn-build", "Tạo số theo hàng và lớp", "Building numbers by place"),
        lv("m4-bn-apply", "Dùng số lớn trong đời sống", "Large numbers in daily life"),
        lv("m4-cr-cmp", "So sánh, sắp xếp số lớn", "Comparing and ordering"),
        lv("m4-cr-round", "Làm tròn số", "Rounding"),
        lv("m4-cr-apply", "Số làm tròn trong tin tức", "Rounded numbers in the news"),
        lv("m4-fr-def", "Phân số và phần bằng nhau", "Fractions and equal parts"),
        lv("m4-fr-rel", "Phân số và phép chia", "Fractions and division"),
        lv("m4-fr-apply", "Dùng phân số trong đời sống", "Using fractions")
      ],
      questions: [
        q("m4-bn-read-tt1", "m4-big-numbers", 1,
          {"vi":"Nhìn bảng số lượt xem giả sử của bốn video học tập. Ở video nào, chữ số 5 có giá trị là 50 000?","en":"From the sample view table of four learning videos, in which video does the digit 5 have a value of 50 000?"},
          {"vi":"Video B","en":"Video B"},
          [{"vi":"Video A","en":"Video A","loi":{"vi":"Trong 1 405 000, chữ số 5 đứng ở hàng nghìn nên chỉ có giá trị 5 000; con tìm số có chữ số 5 ở hàng chục nghìn nhé.","en":"In 1 405 000, the digit 5 is in the thousands place (5 000); find the number with 5 in the ten-thousands place."}},
            {"vi":"Video C","en":"Video C","loi":{"vi":"Trong 3 504 000, chữ số 5 đứng ở hàng trăm nghìn nên có giá trị 500 000; con đếm lại từng hàng từ phải sang trái nhé.","en":"In 3 504 000, the digit 5 is in the hundred-thousands place (500 000); recount place values from right to left."}},
            {"vi":"Video D","en":"Video D","loi":{"vi":"Trong 4 005 200, chữ số 5 đứng ở hàng nghìn (giá trị 5 000); chữ số có giá trị 50 000 phải ở hàng chục nghìn.","en":"In 4 005 200, the digit 5 is in the thousands place (5 000); a value of 50 000 belongs in the ten-thousands place."}}],
          {"vi":"Tách lớp 2 | 050 | 400 ở Video B: chữ số 5 đứng ở hàng chục nghìn nên có giá trị 50 000.","en":"Splitting 2 | 050 | 400 for Video B puts digit 5 in the ten-thousands place, giving it a value of 50 000."},
          {"loai":"bang","cot":[{"vi":"Video","en":"Video"},{"vi":"Lượt xem","en":"Views"}],"hang":[[{"vi":"Video A","en":"Video A"},"1 405 000"],[{"vi":"Video B","en":"Video B"},"2 050 400"],[{"vi":"Video C","en":"Video C"},"3 504 000"],[{"vi":"Video D","en":"Video D"},"4 005 200"]],"alt":{"vi":"Bảng lượt xem: Video A 1 405 000, Video B 2 050 400, Video C 3 504 000, Video D 4 005 200","en":"Views table: Video A 1 405 000, Video B 2 050 400, Video C 3 504 000, Video D 4 005 200"}}),
        q("m4-bn-read-tt2", "m4-big-numbers", 3,
          {"vi":"Nhìn bảng giá giả sử một chiếc ti-vi ghi 5 030 000 đồng, bạn Duy đọc là \"năm triệu ba trăm nghìn đồng\". Bạn Duy đọc sai ở đâu?","en":"Looking at a sample TV price tag of 5 030 000 VND, Duy reads it as 'five million three hundred thousand dong'. Where did Duy go wrong?"},
          {"vi":"Đọc nhầm 3 chục nghìn thành 3 trăm nghìn ở lớp nghìn","en":"Misread 3 ten-thousands as 3 hundred-thousands in thousands period"},
          [{"vi":"Đọc nhầm 5 triệu thành 5 trăm nghìn ở lớp triệu","en":"Misread 5 million as 5 hundred-thousand in millions period","loi":{"vi":"Bạn Duy đã đọc đúng phần 5 triệu ở lớp triệu; chỗ nhầm nằm ở ba chữ số 030 trong lớp nghìn nhé.","en":"Duy read the 5 million part correctly; the mistake is in the three digits 030 of the thousands period."}},
            {"vi":"Duy đọc đúng vì chữ số 0 ở hàng trăm nghìn bỏ qua","en":"Duy is right since zero in hundred-thousands is ignored","loi":{"vi":"Lớp nghìn là 030 phải đọc là \"không trăm ba mươi nghìn\" để phân biệt với 300 (ba trăm nghìn).","en":"The thousands period 030 is read as thirty thousand, not three hundred thousand; zero holds the hundred-thousands place."}},
            {"vi":"Phải đọc là năm triệu không trăm linh ba nghìn đồng","en":"Should read it as five million three thousand dong","loi":{"vi":"Số năm triệu không trăm linh ba nghìn là 5 003 000; ở đây chữ số 3 đứng ở hàng chục nghìn (030).","en":"Five million three thousand is 5 003 000; here the digit 3 stands in the ten-thousands place (030)."}}],
          {"vi":"Tách lớp 5 | 030 | 000: lớp nghìn là 030 (3 chục nghìn), đọc đúng là năm triệu không trăm ba mươi nghìn đồng.","en":"Splitting 5 | 030 | 000 shows 030 (thirty thousand) in the thousands period, so it reads five million thirty thousand dong."}),
        q("m4-bn-build-tt1", "m4-big-numbers", 0,
          {"vi":"Một trang trại giả sử thu hoạch trong năm gồm 6 triệu, 4 chục nghìn và 8 trăm bông hoa. Số bông hoa đó viết đúng là số nào?","en":"A farm's sample yearly harvest has 6 millions, 4 ten-thousands, and 8 hundreds of flowers. How is this number written?"},
          {"vi":"6 040 800","en":"6 040 800"},
          [{"vi":"6 400 800","en":"6 400 800","loi":{"vi":"Số này đặt chữ số 4 ở hàng trăm nghìn; 4 chục nghìn phải đặt ở phòng giữa của lớp nghìn, hàng trăm nghìn viết 0.","en":"This puts 4 in hundred-thousands; 4 ten-thousands belongs in the middle of the thousands period with 0 before it."}},
            {"vi":"6 004 800","en":"6 004 800","loi":{"vi":"Số này đặt chữ số 4 ở hàng nghìn (4 nghìn); đề cho 4 chục nghìn nên cần viết 040 ở lớp nghìn nhé.","en":"This puts 4 in the thousands place (4 thousand); 4 ten-thousands requires writing 040 in the thousands period."}},
            {"vi":"640 800","en":"640 800","loi":{"vi":"Số này chỉ có 6 chữ số (6 trăm nghìn); lớp nghìn phải đủ 3 chữ số để chữ số 6 đứng đúng ở hàng triệu.","en":"This has only 6 digits (6 hundred-thousand); the thousands period needs 3 digits so 6 stands in millions."}}],
          {"vi":"Xếp theo ba lớp: lớp triệu là 6, lớp nghìn là 040 (4 chục nghìn), lớp đơn vị là 800 (8 trăm). Ghép lại được 6 040 800.","en":"Arrange by periods: 6 in millions, 040 in thousands (4 ten-thousands), and 800 in units, forming 6 040 800."}),
        q("m4-bn-build-tt2", "m4-big-numbers", 2,
          {"vi":"Đồng hồ đo quãng đường giả sử của một xe buýt đang ghi 1 999 990 km. Nếu xe chạy thêm đúng 10 km nữa thì đồng hồ hiện số nào?","en":"A bus odometer shows a sample reading of 1 999 990 km. After driving exactly 10 km more, what number will it display?"},
          {"vi":"2 000 000 km","en":"2 000 000 km"},
          [{"vi":"1 999 900 km","en":"1 999 900 km","loi":{"vi":"Khi cộng 1 chục vào 9 chục được 10 chục, cần nhớ 1 sang hàng trăm rồi nhớ tiếp lên các hàng 9 phía trước nhé.","en":"Adding 1 ten to 9 tens makes 10 tens, carrying 1 through every 9 all the way up to the millions place."}},
            {"vi":"2 000 010 km","en":"2 000 010 km","loi":{"vi":"Số 1 999 990 chỉ còn thiếu đúng 10 nữa là tròn 2 000 000; cộng thêm 10 không dư ra 10 ở hàng chục nữa.","en":"1 999 990 is just 10 shy of 2 000 000; adding 10 reaches an exact round million with no leftover 10."}},
            {"vi":"1 000 000 km","en":"1 000 000 km","loi":{"vi":"Khi các chữ số 9 đều nhớ lên và về 0, hàng triệu đang có 1 phải cộng thêm 1 nhớ thành 2 triệu nhé.","en":"As each 9 carries over and resets to 0, the 1 in the millions place must also increase by 1."}}],
          {"vi":"Cộng 10 vào hàng chục: 9 chục + 1 chục = 10 chục, nhớ liên tiếp qua các hàng 9 lên hàng triệu (1 + 1 = 2), được 2 000 000 km.","en":"Adding 10 to 9 tens carries through every 9 up to the millions place (1 + 1 = 2), giving 2 000 000 km."}),
        q("m4-bn-apply-tt1", "m4-big-numbers", 2,
          {"vi":"Bảng ghi các tờ tiền giả sử trong ví mẹ. Mẹ để riêng 5 tờ 10 000 đồng đi chợ, phần còn lại trả vừa đủ tiền chiếc nồi chiên. Chiếc nồi chiên giá bao nhiêu?","en":"The table shows sample bills in Mum's wallet. She sets aside the five 10 000 VND bills for groceries and pays the rest for an air fryer. How much is the air fryer?"},
          {"vi":"2 380 000 đồng","en":"2 380 000 VND"},
          [{"vi":"2 430 000 đồng","en":"2 430 000 VND","loi":{"vi":"Số này cộng luôn 5 tờ 10 000 đồng (dữ kiện thừa, mẹ để riêng đi chợ); con chỉ cộng ba loại tờ dùng trả nồi chiên nhé.","en":"This includes the five 10 000 VND bills set aside for groceries (extra data); add only the first three bill types."}},
            {"vi":"2 080 000 đồng","en":"2 080 000 VND","loi":{"vi":"Số này quên cộng 3 tờ 100 000 đồng (300 000 đồng); con cộng đủ cả ba loại tờ 500 000 đ, 100 000 đ và 20 000 đ nhé.","en":"This misses the three 100 000 VND bills (300 000 VND); add all three bill types paid for the air fryer."}},
            {"vi":"620 000 đồng","en":"620 000 VND","loi":{"vi":"Số này mới cộng mệnh giá mỗi loại một tờ mà quên nhân với số tờ của từng loại trong bảng.","en":"This adds only one bill of each type and forgets to multiply each value by its bill count."}}],
          {"vi":"Tiền trả nồi chiên: 4 tờ 500 000 đ (2 000 000 đ), 3 tờ 100 000 đ (300 000 đ) và 4 tờ 20 000 đ (80 000 đ). Tổng là 2 380 000 đồng.","en":"Bills paid: 500 000 × 4 = 2 000 000, 100 000 × 3 = 300 000, and 20 000 × 4 = 80 000 VND (five 10 000 VND bills are extra), totalling 2 380 000 VND."},
          {"loai":"bang","cot":[{"vi":"Mệnh giá","en":"Bill value"},{"vi":"Số tờ","en":"Count"}],"hang":[["500 000 đ",{"vi":"4 tờ","en":"4 bills"}],["100 000 đ",{"vi":"3 tờ","en":"3 bills"}],["20 000 đ",{"vi":"4 tờ","en":"4 bills"}],["10 000 đ",{"vi":"5 tờ","en":"5 bills"}]],"alt":{"vi":"Bảng tiền: 500 000 đ có 4 tờ, 100 000 đ có 3 tờ, 20 000 đ có 4 tờ, 10 000 đ có 5 tờ","en":"Bills table: four 500 000 VND, three 100 000 VND, four 20 000 VND, five 10 000 VND"}}),
        q("m4-bn-apply-tt2", "m4-big-numbers", 0,
          {"vi":"Bác thợ bán một chiếc máy bơm nước giá 2 500 000 đồng (giả sử) và nhận toàn tờ 500 000 đồng. Bác nhận được bao nhiêu tờ tiền?","en":"A repairman sells a water pump for 2 500 000 VND (sample) and is paid only in 500 000 VND bills. How many bills does he receive?"},
          {"vi":"5 tờ","en":"5 bills"},
          [{"vi":"25 tờ","en":"25 bills","loi":{"vi":"Số này tính theo tờ 100 000 đồng; ở đây bác nhận toàn tờ 500 000 đồng (2 tờ là 1 triệu đồng) nhé.","en":"This counts using 100 000 VND bills; here every bill is 500 000 VND (2 bills make 1 million)."}},
            {"vi":"4 tờ","en":"4 bills","loi":{"vi":"Bốn tờ 500 000 đồng mới đủ 2 000 000 đồng; còn thiếu phần 500 000 đồng lẻ nữa mới đủ giá máy bơm.","en":"Four 500 000 VND bills make only 2 000 000 VND; you still need the extra 500 000 VND."}},
            {"vi":"50 tờ","en":"50 bills","loi":{"vi":"Số này chia nhầm theo tờ 50 000 đồng; con tính xem cần mấy tờ 500 000 đồng để đủ 2 500 000 đồng nhé.","en":"This divides using 50 000 VND bills instead of 500 000 VND bills; recount how many 500 000s make 2 500 000."}}],
          {"vi":"Cứ 2 tờ 500 000 đồng được 1 000 000 đồng, nên 4 tờ được 2 000 000 đồng, thêm 1 tờ nữa là 5 tờ để đủ 2 500 000 đồng.","en":"Two 500 000 VND bills make 1 000 000 VND, so four make 2 000 000 VND, plus one more makes 5 bills for 2 500 000 VND."}),
        q("m4-cr-cmp-tt1", "m4-compare-round", 3,
          {"vi":"Bảng ghi số lượt khách tham quan bốn công viên trong năm (giả sử). Công viên nào đón nhiều khách nhất?","en":"The table shows sample annual visitors to four parks. Which park welcomed the most visitors?"},
          {"vi":"Công viên Bách Thảo","en":"Bach Thao Park"},
          [{"vi":"Công viên Hoà Bình","en":"Hoa Binh Park","loi":{"vi":"Đếm số chữ số trước nhé: 985 400 chỉ có 6 chữ số nên bé hơn mọi số có 7 chữ số.","en":"Count the digits first: 985 400 has only 6 digits, so it is smaller than any 7-digit number."}},
            {"vi":"Công viên Lê Nin","en":"Le Nin Park","loi":{"vi":"So từng cặp chữ số từ trái sang phải ở hàng chục nghìn giữa các số có 7 chữ số nhé.","en":"Compare the 7-digit numbers digit by digit from left to right at the ten-thousands place."}},
            {"vi":"Công viên Thống Nhất","en":"Thong Nhat Park","loi":{"vi":"Hãy so chữ số hàng chục nghìn của 1 045 200 với các công viên có 7 chữ số khác.","en":"Compare the ten-thousands digit of 1 045 200 with the other 7-digit park counts."}}],
          {"vi":"985 400 có 6 chữ số nên bé nhất. Trong ba số 7 chữ số, ở hàng chục nghìn có 5 lớn hơn 4 nên Bách Thảo (1 054 100) lớn nhất.","en":"985 400 has 6 digits, so it is smallest. Among the 7-digit numbers, 5 ten-thousands beats 4, so Bach Thao (1 054 100) is greatest."},
          {"loai":"bang","cot":[{"vi":"Công viên","en":"Park"},{"vi":"Lượt khách","en":"Visitors"}],"hang":[[{"vi":"Hoà Bình","en":"Hoa Binh"},{"vi":"985 400","en":"985 400"}],[{"vi":"Thống Nhất","en":"Thong Nhat"},{"vi":"1 045 200","en":"1 045 200"}],[{"vi":"Bách Thảo","en":"Bach Thao"},{"vi":"1 054 100","en":"1 054 100"}],[{"vi":"Lê Nin","en":"Le Nin"},{"vi":"1 049 800","en":"1 049 800"}]],"alt":{"vi":"Bảng số lượt khách bốn công viên: Hoà Bình 985 400, Thống Nhất 1 045 200, Bách Thảo 1 054 100, Lê Nin 1 049 800.","en":"Table of park visitors: Hoa Binh 985 400, Thong Nhat 1 045 200, Bach Thao 1 054 100, Le Nin 1 049 800."}}),
        q("m4-cr-cmp-tt2", "m4-compare-round", 1,
          {"vi":"Trường A quyên góp “hai triệu không trăm tám mươi nghìn đồng”, còn trường B quyên góp 2 008 000 đồng. Trường nào góp nhiều hơn và nhiều hơn bao nhiêu?","en":"School A donated two million eighty thousand VND, while School B donated 2 008 000 VND. Which school donated more, and by how much?"},
          {"vi":"Trường A nhiều hơn 72 000 đồng","en":"School A by 72 000 VND"},
          [{"vi":"Hai trường góp bằng nhau","en":"Both schools gave the same","loi":{"vi":"Viết số của trường A thành chữ số rồi so vị trí chữ số 8 ở hai số nhé.","en":"Write School A's amount in digits and compare the place value of the digit 8."}},
            {"vi":"Trường B nhiều hơn 72 000 đồng","en":"School B by 72 000 VND","loi":{"vi":"Tám mươi nghìn lớn hơn tám nghìn; hãy kiểm tra lại trường nào có số tiền lớn hơn.","en":"Eighty thousand is greater than eight thousand; check which school has the larger amount."}},
            {"vi":"Trường A nhiều hơn 720 000 đồng","en":"School A by 720 000 VND","loi":{"vi":"Đặt tính trừ 2 080 000 − 2 008 000 cẩn thận theo đúng từng hàng nhé.","en":"Subtract 2 080 000 − 2 008 000 carefully, lining up each place value."}}],
          {"vi":"Số tiền trường A là 2 080 000 đồng, lớn hơn 2 008 000 đồng của trường B. Hiệu là 2 080 000 − 2 008 000 = 72 000 đồng.","en":"School A gave 2 080 000 VND, which exceeds School B's 2 008 000 VND by 72 000 VND."}),
        q("m4-cr-round-tt1", "m4-compare-round", 1,
          {"vi":"Cửa hàng bán được 5 962 000 đồng trong ngày. Phong làm tròn số tiền này đến hàng trăm nghìn theo sơ đồ. Phong làm đúng chưa?","en":"A shop earned 5 962 000 VND in a day. Look at Phong's steps to round this amount to the nearest hundred thousand. Is Phong right?"},
          {"vi":"Sai, phải là 6 000 000 đồng","en":"Wrong, it should be 6 000 000 VND"},
          [{"vi":"Đúng, kết quả là 5 900 000 đồng","en":"Right, it is 5 900 000 VND","loi":{"vi":"5 900 000 nhỏ hơn 5 962 000 nên đó là làm tròn xuống, chưa phải làm tròn lên.","en":"5 900 000 is less than 5 962 000, so that rounded down rather than up."}},
            {"vi":"Sai, phải là 5 960 000 đồng","en":"Wrong, it should be 5 960 000 VND","loi":{"vi":"Đề yêu cầu làm tròn đến hàng trăm nghìn, không phải đến hàng chục nghìn.","en":"The task is to round to the nearest hundred thousand, not ten thousand."}},
            {"vi":"Sai, phải là 5 000 000 đồng","en":"Wrong, it should be 5 000 000 VND","loi":{"vi":"5 962 000 rất gần mốc 6 triệu, không thể làm tròn xuống tận 5 triệu.","en":"5 962 000 is very close to 6 million, nowhere near 5 million."}}],
          {"vi":"Làm tròn lên từ 5 962 000 ở hàng trăm nghìn: 9 trăm nghìn thêm 1 thành 10 trăm nghìn, nhớ 1 sang hàng triệu được 6 000 000 đồng.","en":"Rounding 5 962 000 up at the hundred-thousands place carries 1 into the millions, giving 6 000 000 VND."},
          {"loai":"day","o":[{"vi":"Chữ số hàng chục nghìn là 6","en":"Ten-thousands digit is 6"},{"vi":"Hàng chục nghìn 6: tròn lên","en":"5 or more: round up"},{"vi":"Ghi kết quả 5 900 000 đồng","en":"Write 5 900 000 VND"}],"alt":{"vi":"Sơ đồ ba bước làm tròn 5 962 000 đồng đến hàng trăm nghìn của Phong, ghi kết quả 5 900 000 đồng.","en":"Three-step diagram showing Phong rounding 5 962 000 VND to the nearest hundred thousand as 5 900 000 VND."}}),
        q("m4-cr-round-tt2", "m4-compare-round", 3,
          {"vi":"Khi làm tròn một số tự nhiên đến hàng trăm nghìn thì được 2 500 000. Số tự nhiên lớn nhất thoả mãn điều đó là số nào?","en":"A natural number rounds to 2 500 000 at the nearest hundred thousand. What is the greatest natural number that does this?"},
          {"vi":"2 549 999","en":"2 549 999"},
          [{"vi":"2 550 000","en":"2 550 000","loi":{"vi":"Số này có chữ số hàng chục nghìn là 5 nên khi làm tròn sẽ lên thành 2 600 000.","en":"This number has 5 in the ten-thousands place, so it rounds up to 2 600 000."}},
            {"vi":"2 540 000","en":"2 540 000","loi":{"vi":"Số này đúng là làm tròn về 2 500 000, nhưng vẫn còn số tự nhiên lớn hơn làm tròn về đó.","en":"This does round to 2 500 000, but there are still larger numbers that also do."}},
            {"vi":"2 499 999","en":"2 499 999","loi":{"vi":"Các số lớn hơn 2 500 000 một chút vẫn làm tròn xuống về 2 500 000 nhé.","en":"Numbers slightly above 2 500 000 still round down to 2 500 000."}}],
          {"vi":"Muốn làm tròn xuống về 2 500 000 thì chữ số hàng chục nghìn tối đa là 4, các hàng sau tối đa là 9. Vậy số lớn nhất là 2 549 999.","en":"To round down to 2 500 000, the ten-thousands digit can be at most 4 and lower digits 9, giving 2 549 999."}),
        q("m4-cr-apply-tt1", "m4-compare-round", 0,
          {"vi":"Bảng ghi giá hai món đồ mẹ định mua. Mẹ làm tròn từng giá đến hàng trăm nghìn rồi mang đúng tổng số tiền đó. Khi trả tiền thì sao?","en":"The table shows prices of two items Mum plans to buy. She rounds each price to the nearest hundred thousand and brings that exact total. What happens at checkout?"},
          {"vi":"Thiếu 20 000 đồng","en":"Short by 20 000 VND"},
          [{"vi":"Thừa 20 000 đồng","en":"20 000 VND left over","loi":{"vi":"Hãy so sánh số tiền mẹ mang theo với tổng giá thật của cả hai món đồ xem số nào lớn hơn.","en":"Compare the rounded amount Mum brought with the true total price to see which is larger."}},
            {"vi":"Vừa đủ tiền trả","en":"Exact amount to pay","loi":{"vi":"Bàn học làm tròn xuống 40 000 còn đèn chỉ làm tròn lên 20 000, nên hai phần chênh không triệt tiêu nhau.","en":"The desk rounded down by 40 000 while the lamp rounded up by 20 000, so they do not cancel out."}},
            {"vi":"Thiếu 40 000 đồng","en":"Short by 40 000 VND","loi":{"vi":"Ngoài bàn học bị làm tròn xuống, nhớ tính cả phần đèn bàn được làm tròn lên nữa nhé.","en":"Besides the desk rounding down, include the extra amount from rounding the lamp up."}}],
          {"vi":"Làm tròn từng giá được 1 600 000 + 400 000 = 2 000 000 đồng. Tổng thật là 1 640 000 + 380 000 = 2 020 000 đồng, nên thiếu 20 000 đồng.","en":"Rounded total is 1 600 000 + 400 000 = 2 000 000 VND. True total is 2 020 000 VND, so she is short 20 000 VND."},
          {"loai":"bang","cot":[{"vi":"Món đồ","en":"Item"},{"vi":"Giá (đồng)","en":"Price (VND)"}],"hang":[[{"vi":"Bàn học","en":"Study desk"},{"vi":"1 640 000","en":"1 640 000"}],[{"vi":"Đèn bàn","en":"Desk lamp"},{"vi":"380 000","en":"380 000"}]],"alt":{"vi":"Bảng giá hai món đồ: bàn học 1 640 000 đồng, đèn bàn 380 000 đồng.","en":"Price table of two items: study desk 1 640 000 VND, desk lamp 380 000 VND."}}),
        q("m4-cr-apply-tt2", "m4-compare-round", 2,
          {"vi":"Bản tin ghi một trận bóng đá có 68 420 khán giả, còn tờ báo viết “khoảng 70 000 khán giả”. Tờ báo đã làm tròn số khán giả đến hàng nào?","en":"A broadcast reports 68 420 fans at a football match, while a newspaper writes about 70 000 fans. To which place did the newspaper round?"},
          {"vi":"Hàng chục nghìn","en":"Ten-thousands place"},
          [{"vi":"Hàng nghìn","en":"Thousands place","loi":{"vi":"Nếu làm tròn 68 420 đến hàng nghìn thì kết quả sẽ là 68 000, chưa phải 70 000.","en":"Rounding 68 420 to the nearest thousand gives 68 000, not 70 000."}},
            {"vi":"Hàng trăm","en":"Hundreds place","loi":{"vi":"Làm tròn đến hàng trăm chỉ đổi hai chữ số cuối, cho ra 68 400.","en":"Rounding to the nearest hundred only changes the last two digits, giving 68 400."}},
            {"vi":"Hàng trăm nghìn","en":"Hundred-thousands place","loi":{"vi":"70 000 là số tròn chục nghìn, còn làm tròn đến hàng trăm nghìn sẽ lên 100 000.","en":"70 000 is a multiple of ten thousand; rounding to hundred thousands gives 100 000."}}],
          {"vi":"70 000 là số tròn chục nghìn gần 68 420 nhất (vì chữ số hàng nghìn là 8 nên làm tròn lên), nên báo đã làm tròn đến hàng chục nghìn.","en":"70 000 is the nearest ten thousand to 68 420 (the thousands digit 8 rounds up), so it rounded to ten thousands."}),
        q("m4-fr-def-tt1", "m4-fractions", 2,
          {"vi":"Khay bánh nướng cắt thành các miếng vuông bằng nhau như hình (phần tô màu là đã ăn). Phần bánh chưa ăn là phân số nào của cả khay?","en":"The baking tray is cut into equal square pieces as shown (shaded pieces were eaten). What fraction of the whole tray is uneaten?"},
          {"vi":"4/10","en":"4/10"},
          [{"vi":"6/10","en":"6/10","loi":{"vi":"Phân số này chỉ phần bánh đã ăn (ô tô màu); đề bài hỏi phần bánh chưa ăn (ô trắng) trên cả khay nhé.","en":"This fraction shows the eaten shaded part; the question asks for the uneaten white part of the tray."}},
            {"vi":"4/6","en":"4/6","loi":{"vi":"Mẫu số phải đếm tất cả các miếng bằng nhau của cả khay bánh, không chỉ đếm riêng 6 miếng đã ăn.","en":"The denominator counts all equal pieces in the whole tray, not just the 6 eaten pieces."}},
            {"vi":"10/4","en":"10/4","loi":{"vi":"Cách viết này bị ngược: số phần chưa ăn đặt ở tử số (trên gạch ngang), còn tổng số phần bằng nhau đặt ở mẫu số.","en":"This is upside down: put the uneaten pieces on top (numerator) and total equal pieces on the bottom."}}],
          {"vi":"Cả khay có 10 miếng bằng nhau, trong đó có 4 miếng trắng chưa ăn. Vậy phần bánh chưa ăn là 4/10 khay bánh.","en":"The tray has 10 equal pieces in total, with 4 white pieces uneaten, so 4/10 of the tray remains."},
          {"loai":"luoi","dong":["###..","###.."],"alt":{"vi":"Lưới 2 hàng 5 cột gồm 10 ô vuông bằng nhau, có 6 ô tô màu và 4 ô trắng","en":"A 2 by 5 grid of 10 equal squares with 6 shaded and 4 unshaded"}}),
        q("m4-fr-def-tt2", "m4-fractions", 0,
          {"vi":"Mẹ cắt bánh chưng thành 8 miếng bằng nhau. Cả nhà ăn 3 miếng, còn 5 miếng; bạn Bình viết phần bánh còn lại là 5/3. Bạn Bình nhầm ở đâu?","en":"Mum cuts a sticky rice cake into 8 equal pieces. After eating 3 pieces, 5 remain; Binh writes 5/3 for the leftover cake. What is Binh's mistake?"},
          {"vi":"Dùng số miếng đã ăn làm mẫu số thay vì cả 8 miếng","en":"Used eaten pieces as denominator instead of all 8 pieces"},
          [{"vi":"Phải viết 3/5 vì 3 miếng nhỏ hơn 5 miếng còn lại","en":"Should write 3/5 because 3 pieces are fewer than 5","loi":{"vi":"Mẫu số luôn đếm tất cả các phần bằng nhau của cả chiếc bánh chứ không so số nào lớn hơn để đặt dưới.","en":"The denominator always counts all equal pieces of the whole cake, not whichever number is larger."}},
            {"vi":"Bình viết đúng vì mẫu số chỉ đếm số miếng bánh đã ăn","en":"Binh is right since the denominator counts only eaten pieces","loi":{"vi":"Mẫu số không đếm riêng phần đã ăn mà đếm toàn bộ số miếng bằng nhau của cả chiếc bánh.","en":"The denominator does not count just eaten pieces; it counts every equal piece of the whole cake."}},
            {"vi":"Phải viết 8/5 vì tổng số miếng luôn đặt trên gạch ngang","en":"Should write 8/5 because total pieces go above the bar","loi":{"vi":"Tổng số phần bằng nhau đặt ở dưới gạch ngang (mẫu số), còn số phần còn lại đặt ở trên gạch ngang (tử số).","en":"Total equal pieces go below the bar (denominator), while the remaining pieces go on top (numerator)."}}],
          {"vi":"Mẫu số đếm tất cả các phần bằng nhau của cả bánh (8 miếng), tử số là số miếng còn lại (5 miếng), nên phần bánh còn lại là 5/8.","en":"The denominator counts all 8 equal pieces of the whole cake, and the numerator counts the 5 left, giving 5/8."}),
        q("m4-fr-rel-tt1", "m4-fractions", 3,
          {"vi":"Trên tia số biểu diễn lượng nước cam rót vào ca 1 lít, điểm A chỉ lượng nước cam đang có. Phân số ứng với điểm A là thương của phép chia nào?","en":"On the number line showing orange juice in a 1-litre jug, point A marks the juice level. Which division gives the fraction at point A?"},
          {"vi":"5 : 6","en":"5 : 6"},
          [{"vi":"6 : 5","en":"6 : 5","loi":{"vi":"Phép chia này đặt ngược số chia lên trước; trong phân số a/b thì số bị chia ở trên (tử số) và số chia ở dưới (mẫu số).","en":"This reverses the numbers; in a/b, the top number is the dividend and the bottom number is the divisor."}},
            {"vi":"5 : 1","en":"5 : 1","loi":{"vi":"Số 1 là phần còn thiếu để đầy ca 1 lít; mẫu số (số chia) phải là tất cả 6 phần bằng nhau trên đoạn từ 0 đến 1.","en":"1 is only the empty space left; the divisor must be all 6 equal parts from 0 to 1."}},
            {"vi":"4 : 6","en":"4 : 6","loi":{"vi":"Con đếm lại các khoảng nhỏ từ vạch 0 tới điểm A trên tia số nhé, không bỏ sót khoảng đầu tiên.","en":"Recount each small interval starting from 0 to point A so you do not miss the first step."}}],
          {"vi":"Đoạn từ 0 đến 1 chia thành 6 phần bằng nhau và điểm A ở vạch thứ 5, ứng với phân số 5/6, là thương của phép chia 5 : 6.","en":"The unit from 0 to 1 has 6 equal parts and point A is at tick 5, representing 5/6, which equals 5 ÷ 6."},
          {"loai":"truc","tu":0,"den":1,"chia":6,"diem":[{"vach":5,"nhan":{"vi":"A","en":"A"}}],"alt":{"vi":"Tia số từ 0 đến 1 chia làm 6 phần bằng nhau, điểm A nằm ở vạch thứ 5 kể từ 0","en":"Number line from 0 to 1 divided into 6 equal parts, with point A at tick 5 from 0"}}),
        q("m4-fr-rel-tt2", "m4-fractions", 1,
          {"vi":"Nhóm trực nhật có 8 bạn và ban đầu có 5 cái bánh bông lan bằng nhau. Cô giáo mang thêm 1 cái bánh giống hệt nữa rồi chia đều cho cả 8 bạn. Mỗi bạn được bao nhiêu cái bánh?","en":"A cleanup team of 8 students starts with 5 equal sponge cakes. The teacher brings 1 more identical cake and shares all equally among the 8 students. How much cake does each get?"},
          {"vi":"6/8 cái bánh","en":"6/8 of a cake"},
          [{"vi":"5/8 cái bánh","en":"5/8 of a cake","loi":{"vi":"Phân số này mới chia 5 cái bánh ban đầu, quên cộng thêm 1 cái bánh cô giáo vừa mang tới nhé.","en":"This shares only the starting 5 cakes and forgets the 1 extra cake the teacher brought."}},
            {"vi":"8/6 cái bánh","en":"8/6 of a cake","loi":{"vi":"Cách viết này bị ngược: số bánh đem chia (số bị chia) viết ở tử số, còn số bạn (số chia) viết ở mẫu số.","en":"This is upside down: write total cakes (dividend) on top and number of students (divisor) on the bottom."}},
            {"vi":"6/9 cái bánh","en":"6/9 of a cake","loi":{"vi":"Cô giáo chỉ mang thêm 1 cái bánh chứ số bạn trong nhóm vẫn giữ nguyên là 8 bạn nhé.","en":"Only 1 cake was added; the number of students sharing stays 8, not 9."}}],
          {"vi":"Tổng số bánh là 5 + 1 = 6 cái bánh. Chia đều 6 cái bánh cho 8 bạn được 6 : 8 = 6/8 cái bánh.","en":"Total cakes equal 5 + 1 = 6. Sharing 6 cakes equally among 8 students gives 6 ÷ 8 = 6/8 of a cake."}),
        q("m4-fr-apply-tt1", "m4-fractions", 1,
          {"vi":"Bồn hoa chia thành 12 ô vuông bằng nhau như hình (phần tô màu đã trồng hoa). Nếu lớp trồng thêm 2 ô nữa thì phần đã trồng hoa chiếm phân số nào của cả bồn?","en":"The flowerbed has 12 equal squares as shown (shaded ones have flowers). If the class plants 2 more squares, what fraction of the flowerbed will have flowers?"},
          {"vi":"9/12","en":"9/12"},
          [{"vi":"7/12","en":"7/12","loi":{"vi":"Phân số này mới đếm 7 ô đã tô màu lúc đầu; con nhớ cộng thêm 2 ô lớp vừa trồng thêm nhé.","en":"This counts only the 7 starting shaded squares; remember to add the 2 newly planted squares."}},
            {"vi":"3/12","en":"3/12","loi":{"vi":"Phân số này chỉ phần đất còn trống sau khi trồng thêm; đề hỏi phần đất đã trồng hoa nhé.","en":"This shows the empty squares left after planting; the question asks for the planted fraction."}},
            {"vi":"9/14","en":"9/14","loi":{"vi":"Trồng thêm 2 ô chỉ làm tăng số ô có hoa (tử số), còn tổng số ô của cả bồn hoa vẫn giữ nguyên là 12.","en":"Planting 2 more squares raises only the numerator; the flowerbed still has 12 equal squares in total."}}],
          {"vi":"Ban đầu có 7 ô trồng hoa, trồng thêm 2 ô thành 7 + 2 = 9 ô trên tổng số 12 ô bằng nhau. Vậy phần đã trồng hoa là 9/12 bồn hoa.","en":"Starting with 7 planted squares and adding 2 makes 9 out of 12 equal squares, so 9/12 of the flowerbed has flowers."},
          {"loai":"luoi","dong":["####","###.","...."],"alt":{"vi":"Lưới 3 hàng 4 cột gồm 12 ô vuông bằng nhau, có 7 ô tô màu và 5 ô trắng","en":"A 3 by 4 grid of 12 equal squares with 7 shaded and 5 unshaded"}}),
        q("m4-fr-apply-tt2", "m4-fractions", 3,
          {"vi":"Bạn Hà cắt một dải ruy băng thành 5 đoạn rồi lấy 2 đoạn để buộc hộp quà. Còn thiếu điều gì mới biết phần Hà lấy có đúng bằng 2/5 dải ruy băng không?","en":"Ha cuts a ribbon into 5 pieces and uses 2 pieces to tie a gift box. What is missing to know if Ha used exactly 2/5 of the ribbon?"},
          {"vi":"Năm đoạn ruy băng cắt ra có dài bằng nhau không","en":"Whether all five ribbon pieces are cut to equal lengths"},
          [{"vi":"Dải ruy băng có màu đỏ hay màu xanh khi buộc quà","en":"Whether the ribbon is red or blue for tying the gift","loi":{"vi":"Màu sắc không liên quan tới phân số; muốn nói 2 đoạn là 2/5 thì điều kiện bắt buộc nằm ở độ dài các đoạn.","en":"Ribbon colour does not affect fractions; to call 2 pieces 2/5, check how the lengths of the pieces compare."}},
            {"vi":"Không thiếu gì vì cứ lấy 2 trong 5 đoạn là đúng 2/5","en":"Nothing is missing since any 2 of 5 pieces equal 2/5","loi":{"vi":"Phân số chỉ đúng khi cả 5 đoạn cắt ra đều dài bằng nhau; nếu có đoạn dài đoạn ngắn thì 2 đoạn không phải 2/5.","en":"A fraction applies only when all 5 pieces are equal; uneven pieces mean 2 pieces are not 2/5."}},
            {"vi":"Hộp quà cần buộc có dạng hình vuông hay hình chữ nhật","en":"Whether the gift box is shaped like a square or rectangle","loi":{"vi":"Hình dạng hộp quà không quyết định phân số của dải ruy băng; cần kiểm tra 5 đoạn cắt ra có bằng nhau không.","en":"The box shape does not determine the ribbon fraction; check whether all 5 ribbon pieces are equal."}}],
          {"vi":"Phân số 2/5 chỉ đúng khi dải ruy băng được chia thành 5 phần bằng nhau rồi lấy 2 phần. Vì vậy còn thiếu thông tin 5 đoạn có dài bằng nhau không.","en":"The fraction 2/5 requires 5 equal parts. Therefore, you still need to know if all 5 cut pieces have the same length."})
      ]
    },
    {
      id: "toan4-ud-phep-tinh", title: {"vi":"Toán 4 · Biểu thức, nhân, chia trong đời thực","en":"Maths 4 · Expressions, multiplying and dividing in real life"}, goal: GOAL,
      levels: [
        lv("m4-ex-val", "Tính giá trị biểu thức chứa chữ", "Evaluating expressions"),
        lv("m4-ex-form", "Lập công thức bằng chữ", "Writing formulas"),
        lv("m4-ex-apply", "Dùng biểu thức trong đời sống", "Using expressions"),
        lv("m4-x2-method", "Tách số và đặt tính nhân", "Splitting and column multiplication"),
        lv("m4-x2-apply", "Ước lượng và dùng phép nhân", "Estimating and using multiplication"),
        lv("m4-d2-trial", "Thử thương rồi chỉnh lại", "Trying and adjusting a quotient"),
        lv("m4-d2-apply", "Chia, thử lại và vận dụng", "Dividing, checking and applying"),
        lv("m4-sd-find", "Tìm hai số khi biết tổng và hiệu", "Finding two numbers from sum and difference"),
        lv("m4-sd-spot", "Nhận ra dạng tổng – hiệu", "Spotting sum-and-difference problems")
      ],
      questions: [
        q("m4-ex-val-tt1", "m4-expressions", 0,
          {"vi":"Cô Hoa mua a hộp bánh giá 15 nghìn đồng và b chai nước giá 8 nghìn đồng; mỗi hộp bánh nặng 250 g. Khi a = 4 và b = 6, tổng số tiền cô phải trả là bao nhiêu?","en":"Ms. Hoa buys a boxes of cakes at 15 thousand VND each and b bottles of water at 8 thousand VND each; each cake box weighs 250 g. When a = 4 and b = 6, how much does she pay in total?"},
          {"vi":"108 nghìn đồng","en":"108 thousand VND"},
          [{"vi":"122 nghìn đồng","en":"122 thousand VND","loi":{"vi":"Kiểm tra lại xem a là số hộp bánh hay số chai nước trước khi thay vào phép nhân nhé.","en":"Check which letter stands for cake boxes and which stands for water bottles before substituting."}},
            {"vi":"230 nghìn đồng","en":"230 thousand VND","loi":{"vi":"Giá bánh và giá nước khác nhau nên cần tính riêng tiền từng loại rồi mới cộng lại.","en":"Cake and water prices differ, so find each item's cost separately before adding them."}},
            {"vi":"74 nghìn đồng","en":"74 thousand VND","loi":{"vi":"Tiền b chai nước là giá một chai nhân với số chai, không phải cộng hai số đó.","en":"The cost of b bottles is the price per bottle times b, not their sum."}}],
          {"vi":"Tiền bánh là 15 × 4 = 60 nghìn đồng, tiền nước là 8 × 6 = 48 nghìn đồng. Tổng tiền là 60 + 48 = 108 nghìn đồng (khối lượng 250 g không dùng tới).","en":"Cakes cost 15 × 4 = 60 thousand VND and water costs 8 × 6 = 48 thousand VND. Total is 60 + 48 = 108 thousand VND (250 g is unused)."}),
        q("m4-ex-val-tt2", "m4-expressions", 2,
          {"vi":"Khi m = 24 và n = 6, Minh tính giá trị biểu thức m + n × 5 theo sơ đồ. Minh làm sai ở bước nào?","en":"When m = 24 and n = 6, Minh evaluates m + n × 5 as shown. Which step is Minh's mistake?"},
          {"vi":"Cộng 24 với 6 trước khi nhân 5","en":"Adding 24 and 6 before multiplying by 5"},
          [{"vi":"Thay sai giá trị của chữ m và n","en":"Substituting the wrong values for m and n","loi":{"vi":"Đối chiếu lại đề bài sẽ thấy giá trị thay cho m và n đều đúng, lỗi nằm ở thứ tự tính.","en":"Compare with the problem: both substituted values match, so check the order of operations instead."}},
            {"vi":"Tính sai kết quả phép nhân 30 × 5","en":"Calculating 30 × 5 incorrectly","loi":{"vi":"Phép nhân 30 × 5 cho đúng 150; hãy xem lại phép tính nào cần làm trước.","en":"30 × 5 does equal 150; check which operation should be done first."}},
            {"vi":"Không sai, kết quả đúng là 150","en":"No mistake, the right result is 150","loi":{"vi":"Trong biểu thức không có ngoặc gồm cộng và nhân, phép nhân phải thực hiện trước phép cộng.","en":"Without parentheses, multiplication must be done before addition."}}],
          {"vi":"Không có ngoặc nên phải nhân trước rồi mới cộng: 24 + 6 × 5 = 24 + 30 = 54. Minh sai vì cộng trước khi nhân.","en":"With no parentheses, multiply before adding: 24 + 6 × 5 = 24 + 30 = 54. Minh added before multiplying."},
          {"loai":"day","o":[{"vi":"Thay m = 24, n = 6","en":"Substitute m = 24, n = 6"},{"vi":"Cộng trước: 24 + 6 = 30","en":"Add first: 24 + 6 = 30"},{"vi":"Nhân sau: 30 × 5 = 150","en":"Multiply next: 30 × 5 = 150"}],"alt":{"vi":"Sơ đồ ba bước tính biểu thức m + n × 5 của Minh với m = 24 và n = 6.","en":"Three-step diagram showing Minh's calculation of m + n × 5 for m = 24 and n = 6."}}),
        q("m4-ex-form-tt1", "m4-expressions", 2,
          {"vi":"Bảng ghi kích thước hai khung tranh hình chữ nhật. Chu vi khung nào lớn hơn và lớn hơn bao nhiêu xăng-ti-mét?","en":"The table shows the sizes of two rectangular picture frames. Which frame has the greater perimeter, and by how many centimetres?"},
          {"vi":"Khung nhựa lớn hơn 6 cm","en":"Plastic frame by 6 cm"},
          [{"vi":"Khung nhựa lớn hơn 3 cm","en":"Plastic frame by 3 cm","loi":{"vi":"Tổng chiều dài và chiều rộng mới là nửa chu vi, cần nhân đôi trước khi so sánh.","en":"Length plus width is only half the perimeter; double it before comparing."}},
            {"vi":"Khung gỗ lớn hơn 3 cm","en":"Wood frame by 3 cm","loi":{"vi":"Chu vi hình chữ nhật phụ thuộc cả chiều dài lẫn chiều rộng, không chỉ so chiều dài.","en":"Perimeter depends on both length and width, not just the longer side."}},
            {"vi":"Khung gỗ lớn hơn 6 cm","en":"Wood frame by 6 cm","loi":{"vi":"Hãy tính đủ (dài + rộng) × 2 cho từng khung rồi mới lấy hiệu hai chu vi.","en":"Compute (length + width) × 2 for each frame before finding the difference."}}],
          {"vi":"Chu vi khung gỗ là (35 + 20) × 2 = 110 cm; khung nhựa là (32 + 26) × 2 = 116 cm. Khung nhựa lớn hơn 116 − 110 = 6 cm.","en":"Wood perimeter is (35 + 20) × 2 = 110 cm; plastic is (32 + 26) × 2 = 116 cm. Plastic is greater by 116 − 110 = 6 cm."},
          {"loai":"bang","cot":[{"vi":"Khung","en":"Frame"},{"vi":"Dài (cm)","en":"Len (cm)"},{"vi":"Rộng (cm)","en":"Wid (cm)"}],"hang":[[{"vi":"Gỗ","en":"Wood"},35,20],[{"vi":"Nhựa","en":"Plastic"},32,26]],"alt":{"vi":"Bảng kích thước hai khung tranh: khung gỗ dài 35 cm rộng 20 cm, khung nhựa dài 32 cm rộng 26 cm.","en":"Table of two picture frames: wood 35 cm by 20 cm, plastic 32 cm by 26 cm."}}),
        q("m4-ex-form-tt2", "m4-expressions", 0,
          {"vi":"Bác thợ uốn một sợi dây thép dài 144 cm vừa khít thành khung cửa sổ hình vuông (không thừa dây). Cạnh a của khung cửa dài bao nhiêu xăng-ti-mét?","en":"A carpenter bends a 144 cm wire into a square window frame with no wire left over. How long is each side a of the frame?"},
          {"vi":"36 cm","en":"36 cm"},
          [{"vi":"72 cm","en":"72 cm","loi":{"vi":"Hình vuông có bốn cạnh bằng nhau nên cần chia chu vi cho 4, không phải chia 2.","en":"A square has four equal sides, so divide the perimeter by 4, not by 2."}},
            {"vi":"576 cm","en":"576 cm","loi":{"vi":"144 cm là chu vi cả bốn cạnh, không phải độ dài một cạnh để nhân thêm 4.","en":"144 cm is already the full perimeter, not one side to multiply by 4."}},
            {"vi":"34 cm","en":"34 cm","loi":{"vi":"Thử nhân ngược kết quả với 4 xem có ra đúng 144 cm không nhé.","en":"Multiply your answer back by 4 to check whether it reaches 144 cm."}}],
          {"vi":"Từ công thức chu vi hình vuông P = a × 4, ta có cạnh a = 144 : 4 = 36 cm.","en":"From the square perimeter formula P = a × 4, each side is a = 144 ÷ 4 = 36 cm."}),
        q("m4-ex-apply-tt1", "m4-expressions", 3,
          {"vi":"Bác Nam rào quanh mảnh vườn hình chữ nhật dài 18 m, rộng 11 m và chừa một lối đi rộng 3 m không rào. Hàng rào dài bao nhiêu mét?","en":"Mr. Nam fences a rectangular garden 18 m long and 11 m wide, leaving a 3 m gap for a gate. How long is the fence?"},
          {"vi":"55 m","en":"55 m"},
          [{"vi":"58 m","en":"58 m","loi":{"vi":"Đó là chu vi cả khu vườn, cần trừ phần lối đi không rào.","en":"That is the full garden perimeter; remember to subtract the unfenced gate."}},
            {"vi":"61 m","en":"61 m","loi":{"vi":"Lối đi rộng 3 m không cần rào nên phải trừ bớt, không cộng thêm.","en":"The 3 m gate is not fenced, so subtract it instead of adding."}},
            {"vi":"26 m","en":"26 m","loi":{"vi":"Hàng rào chạy quanh cả bốn cạnh của hình chữ nhật, không chỉ hai cạnh.","en":"The fence goes around all four sides of the rectangle, not just two."}}],
          {"vi":"Chu vi vườn là (18 + 11) × 2 = 58 m. Trừ lối đi 3 m, hàng rào dài 58 − 3 = 55 m.","en":"Garden perimeter is (18 + 11) × 2 = 58 m. Subtracting the 3 m gate gives 58 − 3 = 55 m."}),
        q("m4-ex-apply-tt2", "m4-expressions", 1,
          {"vi":"Bảng ghi giá vé vào vườn bách thú. Gia đình Lan gồm 2 người lớn và 3 trẻ em đi tham quan thì hết bao nhiêu nghìn đồng?","en":"The table lists zoo ticket prices. How much does Lan's family of 2 adults and 3 children pay in total?"},
          {"vi":"155 nghìn đồng","en":"155 thousand VND"},
          [{"vi":"170 nghìn đồng","en":"170 thousand VND","loi":{"vi":"Kiểm tra lại số người lớn và số trẻ em để nhân đúng với từng mức giá nhé.","en":"Double-check the number of adults and children so each matches its ticket price."}},
            {"vi":"325 nghìn đồng","en":"325 thousand VND","loi":{"vi":"Không thể cộng hai mức giá rồi nhân với tổng số người vì mỗi nhóm trả giá khác nhau.","en":"Do not add both prices and multiply by total people, since each group has its own price."}},
            {"vi":"65 nghìn đồng","en":"65 thousand VND","loi":{"vi":"Đó mới là tiền vé của 1 người lớn và 1 trẻ em, chưa nhân theo số người của gia đình.","en":"That only covers 1 adult and 1 child, not the whole family."}}],
          {"vi":"Tiền vé người lớn là 2 × 40 = 80 nghìn đồng, vé trẻ em là 3 × 25 = 75 nghìn đồng. Tổng là 80 + 75 = 155 nghìn đồng.","en":"Adult tickets cost 2 × 40 = 80 thousand VND, child tickets cost 3 × 25 = 75 thousand VND. Total is 80 + 75 = 155 thousand VND."},
          {"loai":"bang","cot":[{"vi":"Loại vé","en":"Ticket type"},{"vi":"Giá (nghìn)","en":"Price (k VND)"}],"hang":[[{"vi":"Người lớn","en":"Adult"},40],[{"vi":"Trẻ em","en":"Child"},25]],"alt":{"vi":"Bảng giá vé vườn bách thú: người lớn 40 nghìn đồng, trẻ em 25 nghìn đồng.","en":"Table of zoo ticket prices: adult 40 thousand VND, child 25 thousand VND."}}),
        q("m4-x2-method-tt1", "m4-multiply-2digit", 1,
          {"vi":"Khi tính 43 × 24, Nam tách và cộng theo sơ đồ dưới đây. Nam làm sai ở bước nào?","en":"To compute 43 × 24, Nam splits and adds as shown. Which step is Nam's mistake?"},
          {"vi":"Nhân với 2 đơn vị thay vì 2 chục","en":"Multiplying by 2 ones instead of 2 tens"},
          [{"vi":"Tính sai tích riêng đầu tiên 43 × 4","en":"Calculating the first part 43 × 4 wrong","loi":{"vi":"43 × 4 đúng bằng 172; hãy kiểm tra giá trị hàng của chữ số 2 trong số 24.","en":"43 × 4 does equal 172; check the place value of the digit 2 in 24."}},
            {"vi":"Cộng sai hai số 172 và 86","en":"Adding 172 and 86 incorrectly","loi":{"vi":"172 + 86 đúng bằng 258; lỗi xảy ra trước khi cộng hai tích riêng.","en":"172 + 86 does equal 258; the mistake happened before adding the two parts."}},
            {"vi":"Không sai, kết quả đúng là 258","en":"No mistake, the right answer is 258","loi":{"vi":"Thử ước lượng 40 × 20 = 800 sẽ thấy kết quả 258 quá bé so với tích thật.","en":"Estimating 40 × 20 = 800 shows 258 is far too small for the real product."}}],
          {"vi":"Chữ số 2 trong 24 ở hàng chục nên tích riêng hai là 43 × 20 = 860. Kết quả đúng là 172 + 860 = 1 032.","en":"The 2 in 24 is 2 tens, so the second part is 43 × 20 = 860. True product is 172 + 860 = 1 032."},
          {"loai":"day","o":[{"vi":"Tích riêng 1: 43×4 = 172","en":"Part 1: 43×4 = 172"},{"vi":"Tích riêng 2: 43×2 = 86","en":"Part 2: 43×2 = 86"},{"vi":"Cộng lại: 172+86 = 258","en":"Add: 172+86 = 258"}],"alt":{"vi":"Sơ đồ ba bước tính 43 × 24 của Nam cho kết quả 258.","en":"Three-step diagram showing Nam's calculation of 43 × 24 giving 258."}}),
        q("m4-x2-method-tt2", "m4-multiply-2digit", 3,
          {"vi":"Cửa hàng bán 10 quyển vở cùng loại hết 140 nghìn đồng. Nếu trường mua 21 quyển vở như thế thì hết bao nhiêu nghìn đồng?","en":"A shop sells 10 identical notebooks for 140 thousand VND. How much does the school pay for 21 of these notebooks?"},
          {"vi":"294 nghìn đồng","en":"294 thousand VND"},
          [{"vi":"280 nghìn đồng","en":"280 thousand VND","loi":{"vi":"Đó mới là tiền của 20 quyển vở, cần cộng thêm tiền của 1 quyển nữa nhé.","en":"That is only the cost of 20 notebooks; add the price of 1 more notebook."}},
            {"vi":"281 nghìn đồng","en":"281 thousand VND","loi":{"vi":"Thêm 1 quyển vở là thêm giá của 1 quyển, không phải cộng thêm 1 nghìn đồng.","en":"One extra notebook adds one notebook's price, not 1 thousand VND."}},
            {"vi":"42 nghìn đồng","en":"42 thousand VND","loi":{"vi":"21 quyển nhiều hơn 10 quyển nên số tiền phải lớn hơn 140 nghìn đồng.","en":"21 notebooks cost more than 10 notebooks, so the total must exceed 140 thousand VND."}}],
          {"vi":"Một quyển giá 140 : 10 = 14 nghìn đồng. Mua 21 quyển hết 14 × 20 + 14 × 1 = 280 + 14 = 294 nghìn đồng.","en":"One notebook costs 140 ÷ 10 = 14 thousand VND. 21 notebooks cost 14 × 20 + 14 × 1 = 280 + 14 = 294 thousand VND."}),
        q("m4-x2-apply-tt1", "m4-multiply-2digit", 0,
          {"vi":"Bảng ghi số thùng nước ngọt hai xe chở tới hội chợ; mỗi xe đi hết 2 giờ. Cả hai xe chở tất cả bao nhiêu chai nước?","en":"The table shows crates of soda delivered by two trucks; each trip took 2 hours. How many bottles did both trucks deliver in total?"},
          {"vi":"756 chai","en":"756 bottles"},
          [{"vi":"396 chai","en":"396 bottles","loi":{"vi":"Đó mới là số chai của một xe, cần cộng thêm số chai của xe còn lại.","en":"That is only one truck's bottles; remember to add the other truck's bottles."}},
            {"vi":"746 chai","en":"746 bottles","loi":{"vi":"Hãy kiểm tra lại phần nhớ khi nhân hai chữ số ở từng xe rồi cộng lại nhé.","en":"Recheck the carried digits in each truck's multiplication before adding."}},
            {"vi":"1 518 chai","en":"1 518 bottles","loi":{"vi":"Mỗi xe có số chai trên một thùng khác nhau nên cần nhân riêng từng xe rồi mới cộng.","en":"Each truck has a different count per box, so multiply separately before adding."}}],
          {"vi":"Xe 1 chở 15 × 24 = 360 chai, xe 2 chở 18 × 22 = 396 chai. Tổng là 360 + 396 = 756 chai (thời gian 2 giờ không dùng tới).","en":"Truck 1 carries 15 × 24 = 360 bottles, Truck 2 carries 18 × 22 = 396. Total is 756 bottles (2 hours is unused)."},
          {"loai":"bang","cot":[{"vi":"Xe","en":"Truck"},{"vi":"Số thùng","en":"Boxes"},{"vi":"Mỗi thùng","en":"Per box"}],"hang":[[{"vi":"Xe 1","en":"Truck 1"},15,24],[{"vi":"Xe 2","en":"Truck 2"},18,22]],"alt":{"vi":"Bảng số thùng và số chai mỗi thùng của hai xe: xe 1 chở 15 thùng 24 chai, xe 2 chở 18 thùng 22 chai.","en":"Table of boxes and bottles per box: Truck 1 has 15 boxes of 24, Truck 2 has 18 boxes of 22."}}),
        q("m4-x2-apply-tt2", "m4-multiply-2digit", 2,
          {"vi":"Lớp 4D có 38 học sinh đi xem phim, mỗi vé giá 45 nghìn đồng. Quỹ lớp hiện có 1 700 nghìn đồng. Quỹ lớp có đủ mua vé cho cả lớp không?","en":"Class 4D has 38 students going to the cinema at 45 thousand VND per ticket. The class fund has 1 700 thousand VND. Is it enough for everyone?"},
          {"vi":"Không đủ, thiếu 10 nghìn đồng","en":"Not enough, short 10 thousand VND"},
          [{"vi":"Vừa đủ, không dư không thiếu","en":"Exact amount, none left over","loi":{"vi":"Hãy đặt tính chính xác 38 × 45 thay vì chỉ ước lượng gần đúng nhé.","en":"Calculate 38 × 45 exactly instead of relying only on a rough estimate."}},
            {"vi":"Đủ, còn dư 10 nghìn đồng","en":"Enough, 10 thousand VND left","loi":{"vi":"So sánh lại tổng tiền vé với 1 700 nghìn đồng xem số nào lớn hơn.","en":"Compare the total ticket cost with 1 700 thousand VND to see which is larger."}},
            {"vi":"Không đủ, thiếu 100 nghìn đồng","en":"Not enough, short 100 thousand VND","loi":{"vi":"Nếu làm tròn 38 lên 40 thì ước lượng bị cao hơn thực tế 2 vé, cần tính đúng với 38 vé.","en":"Rounding 38 up to 40 overestimates by 2 tickets; calculate with the exact 38 tickets."}}],
          {"vi":"Tiền vé cả lớp là 38 × 45 = 1 710 nghìn đồng, nhiều hơn quỹ 1 700 nghìn đồng đúng 10 nghìn đồng nên còn thiếu 10 nghìn đồng.","en":"Total ticket cost is 38 × 45 = 1 710 thousand VND, which is 10 thousand VND more than 1 700 thousand VND."}),
        q("m4-d2-trial-tt1", "m4-divide-2digit", 2,
          {"vi":"Bác Mai xếp 3 672 quả trứng vào các khay, mỗi khay 36 quả. Linh tính số khay theo sơ đồ dưới đây. Linh làm sai ở bước nào?","en":"Ms. Mai packs 3 672 eggs into trays of 36 eggs each. Look at Linh's steps below. Which step is Linh's mistake?"},
          {"vi":"Quên viết chữ số 0 ở thương khi hạ 7","en":"Forgetting to write 0 in the quotient after 7"},
          [{"vi":"Chia sai lượt đầu tiên 36 : 36","en":"Dividing 36 ÷ 36 incorrectly at first","loi":{"vi":"36 : 36 đúng bằng 1, dư 0; hãy chú ý lúc hạ từng chữ số tiếp theo.","en":"36 ÷ 36 does equal 1 with remainder 0; check what happens when bringing down digits."}},
            {"vi":"Chia sai lượt cuối cùng 72 : 36","en":"Dividing 72 ÷ 36 incorrectly at the end","loi":{"vi":"72 : 36 đúng bằng 2; thử nhân ngược 12 × 36 để xem thương đang thiếu chữ số nào.","en":"72 ÷ 36 does equal 2; multiply 12 × 36 to see what digit is missing in the quotient."}},
            {"vi":"Không sai, xếp được đúng 12 khay","en":"No mistake, it makes exactly 12 trays","loi":{"vi":"Thử lại bằng phép nhân: 12 × 36 chỉ bằng 432, nhỏ hơn 3 672 rất nhiều.","en":"Check by multiplying: 12 × 36 is only 432, far less than 3 672."}}],
          {"vi":"Khi hạ 7, vì 7 bé hơn 36 nên phải viết 0 vào thương rồi mới hạ tiếp 2. Thương đúng là 102 khay (102 × 36 = 3 672).","en":"After bringing down 7, since 7 is less than 36, write 0 in the quotient before bringing down 2. True quotient is 102 trays."},
          {"loai":"day","o":[{"vi":"36:36 = 1, dư 0","en":"36÷36 = 1, rem 0"},{"vi":"Hạ 7 và 2 thành 72","en":"Bring down 7 and 2: 72"},{"vi":"72:36 = 2, được 12 khay","en":"72÷36 = 2, gets 12"}],"alt":{"vi":"Sơ đồ ba bước chia 3 672 cho 36 của Linh, cho kết quả 12 khay.","en":"Three-step diagram showing Linh's division of 3 672 by 36 giving 12 trays."}}),
        q("m4-d2-trial-tt2", "m4-divide-2digit", 0,
          {"vi":"Cửa hàng có 312 quyển truyện, xếp vào các thùng, mỗi thùng 48 quyển. Dựa vào bảng nhân thử, cửa hàng xếp được mấy thùng đầy và thừa mấy quyển?","en":"A shop has 312 storybooks to pack into boxes of 48 books each. Using the trial table, how many full boxes and leftover books are there?"},
          {"vi":"6 thùng đầy, thừa 24 quyển","en":"6 full boxes, 24 books left"},
          [{"vi":"5 thùng đầy, thừa 72 quyển","en":"5 full boxes, 72 books left","loi":{"vi":"Số truyện còn thừa lớn hơn 48 nên vẫn xếp thêm được 1 thùng đầy nữa.","en":"The leftover books exceed 48, so another full box can still be packed."}},
            {"vi":"7 thùng đầy, thừa 24 quyển","en":"7 full boxes, 24 books left","loi":{"vi":"7 thùng cần tới 336 quyển, vượt quá số truyện hiện có của cửa hàng.","en":"7 boxes require 336 books, which is more than the shop has."}},
            {"vi":"6 thùng đầy, thừa 34 quyển","en":"6 full boxes, 34 books left","loi":{"vi":"Đặt tính trừ lại 312 − 288 và kiểm tra phần nhớ ở hàng chục nhé.","en":"Recalculate 312 − 288 carefully, checking the borrowing in the tens place."}}],
          {"vi":"Vì 288 bé hơn 312 và 336 lớn hơn 312 nên xếp được 6 thùng đầy, còn thừa 312 − 288 = 24 quyển (bé hơn 48).","en":"Since 288 is below 312 and 336 exceeds 312, there are 6 full boxes with 312 − 288 = 24 books left."},
          {"loai":"bang","cot":[{"vi":"Thương thử","en":"Trial"},{"vi":"Tích với 48","en":"Times 48"}],"hang":[[5,240],[6,288],[7,336]],"alt":{"vi":"Bảng nhân thử với 48: nhân 5 được 240, nhân 6 được 288, nhân 7 được 336.","en":"Trial multiplication table with 48: times 5 is 240, times 6 is 288, times 7 is 336."}}),
        q("m4-d2-apply-tt1", "m4-divide-2digit", 3,
          {"vi":"Một đoàn gồm 525 khách cần đi phà qua sông, mỗi chuyến phà chở tối đa 42 khách. Cần ít nhất bao nhiêu chuyến phà để chở hết tất cả khách?","en":"A group of 525 visitors needs to cross a river by ferry. Each ferry carries at most 42 visitors. What is the least number of trips needed for everyone?"},
          {"vi":"13 chuyến phà","en":"13 ferry trips"},
          [{"vi":"12 chuyến phà","en":"12 ferry trips","loi":{"vi":"12 chuyến mới chở được 504 khách, vẫn còn khách chưa qua sông nên cần thêm chuyến.","en":"12 trips only carry 504 visitors; the remaining visitors still need another trip."}},
            {"vi":"14 chuyến phà","en":"14 ferry trips","loi":{"vi":"Số khách còn dư sau 12 chuyến ít hơn 42 người nên chỉ cần thêm đúng 1 chuyến nữa.","en":"The remaining visitors after 12 trips are fewer than 42, so only 1 extra trip is needed."}},
            {"vi":"21 chuyến phà","en":"21 ferry trips","loi":{"vi":"Kiểm tra lại xem 21 là số khách còn dư hay là số chuyến phà nhé.","en":"Check whether 21 is the number of remaining visitors or the number of trips."}}],
          {"vi":"525 : 42 = 12 (dư 21). 21 khách còn lại vẫn cần thêm 1 chuyến phà nên cần ít nhất 12 + 1 = 13 chuyến.","en":"525 ÷ 42 = 12 remainder 21. The remaining 21 visitors need 1 more trip, so at least 12 + 1 = 13 trips."}),
        q("m4-d2-apply-tt2", "m4-divide-2digit", 1,
          {"vi":"Cô thư viện có 950 nghìn đồng để mua các bộ sách khoa học, mỗi bộ giá 65 nghìn đồng. Cô mua được nhiều nhất bao nhiêu bộ sách?","en":"The librarian has 950 thousand VND to buy science book sets at 65 thousand VND each. What is the greatest number of sets she can buy?"},
          {"vi":"14 bộ sách","en":"14 book sets"},
          [{"vi":"15 bộ sách","en":"15 book sets","loi":{"vi":"Thử nhân 15 × 65 xem số tiền cần có vượt quá 950 nghìn đồng không nhé.","en":"Multiply 15 × 65 to check whether the cost goes over 950 thousand VND."}},
            {"vi":"13 bộ sách","en":"13 book sets","loi":{"vi":"Sau khi mua 13 bộ, số tiền còn thừa vẫn đủ mua thêm 1 bộ sách nữa.","en":"After buying 13 sets, the leftover money is still enough for 1 more set."}},
            {"vi":"40 bộ sách","en":"40 book sets","loi":{"vi":"40 là số nghìn đồng còn thừa sau khi chia, không phải số bộ sách mua được.","en":"40 is the leftover thousand VND after dividing, not the number of sets bought."}}],
          {"vi":"950 : 65 = 14 (dư 40). Còn thừa 40 nghìn đồng không đủ mua thêm bộ nữa nên mua được nhiều nhất 14 bộ.","en":"950 ÷ 65 = 14 remainder 40. The 40 thousand VND left cannot buy another set, so at most 14 sets."}),
        q("m4-sd-find-tt1", "m4-sum-difference", 1,
          {"vi":"Hai lớp 4A và 4B thu gom được tất cả 92 kg giấy vụn; lớp 4A gom nhiều hơn lớp 4B là 16 kg. Mỗi ki-lô-gam giấy bán được 3 nghìn đồng. Lớp 4A gom được bao nhiêu ki-lô-gam giấy?","en":"Classes 4A and 4B collected 92 kg of scrap paper in total; class 4A collected 16 kg more than class 4B. Each kilogram sells for 3 thousand VND. How many kilograms did class 4A collect?"},
          {"vi":"54 kg","en":"54 kg"},
          [{"vi":"38 kg","en":"38 kg","loi":{"vi":"Đề hỏi khối lượng của lớp gom nhiều hơn, không phải lớp gom ít hơn nhé.","en":"The question asks for the class that collected more, not the class that collected less."}},
            {"vi":"62 kg","en":"62 kg","loi":{"vi":"Muốn tìm số lớn cần cộng tổng với hiệu trước rồi mới chia đôi, không chia tổng trước.","en":"To find the larger number, add the sum and difference first, then divide by 2."}},
            {"vi":"108 kg","en":"108 kg","loi":{"vi":"Tổng cộng hiệu bằng hai lần số lớn nên cần chia cho 2 để ra số giấy của lớp 4A.","en":"Sum plus difference equals twice the larger number, so divide by 2."}}],
          {"vi":"Lớp 4A là số lớn: (92 + 16) : 2 = 108 : 2 = 54 kg (giá 3 nghìn đồng là dữ kiện thừa). Thử lại: 54 + 38 = 92 và 54 − 38 = 16.","en":"Class 4A is the larger number: (92 + 16) ÷ 2 = 54 kg (3 thousand VND is extra). Check: 54 + 38 = 92 and 54 − 38 = 16."}),
        q("m4-sd-find-tt2", "m4-sum-difference", 3,
          {"vi":"Sân chơi hình chữ nhật có chu vi 88 m, chiều dài hơn chiều rộng 6 m. Hùng tính chiều dài sân chơi như sơ đồ. Hùng làm sai ở bước nào?","en":"A rectangular playground has a perimeter of 88 m, and its length is 6 m more than its width. Look at Hung's steps. Which step is wrong?"},
          {"vi":"Dùng cả chu vi làm tổng dài và rộng","en":"Using full perimeter as length plus width"},
          [{"vi":"Cộng sai phép tính 88 + 6","en":"Adding 88 + 6 incorrectly","loi":{"vi":"88 + 6 đúng bằng 94; hãy kiểm tra lại xem tổng dài và rộng có phải là cả chu vi không.","en":"88 + 6 does equal 94; check whether length plus width equals the full perimeter."}},
            {"vi":"Chia sai phép tính 94 : 2","en":"Dividing 94 ÷ 2 incorrectly","loi":{"vi":"94 : 2 đúng bằng 47; sai sót nằm ở số được chọn làm tổng ban đầu.","en":"94 ÷ 2 does equal 47; the mistake is in the sum chosen at the start."}},
            {"vi":"Nên lấy 88 − 6 thay cho 88 + 6","en":"Should compute 88 − 6 instead of 88 + 6","loi":{"vi":"Chiều dài là số lớn nên cộng hiệu là đúng chiều; hãy kiểm tra lại tổng hai cạnh.","en":"Length is the larger number, so adding the difference is right; check the sum of the two sides."}}],
          {"vi":"Tổng chiều dài và chiều rộng là nửa chu vi: 88 : 2 = 44 m. Chiều dài đúng là (44 + 6) : 2 = 25 m.","en":"Length plus width is half the perimeter: 88 ÷ 2 = 44 m. True length is (44 + 6) ÷ 2 = 25 m."},
          {"loai":"day","o":[{"vi":"Tổng dài, rộng là 88 m","en":"Sum of sides is 88 m"},{"vi":"Cộng hiệu: 88+6 = 94 m","en":"Add difference: 88+6 = 94 m"},{"vi":"Chiều dài: 94:2 = 47 m","en":"Length: 94÷2 = 47 m"}],"alt":{"vi":"Sơ đồ ba bước tính chiều dài sân chơi của Hùng từ chu vi 88 m và hiệu 6 m, ra kết quả 47 m.","en":"Three-step diagram showing Hung's calculation of playground length from perimeter 88 m and difference 6 m."}}),
        q("m4-sd-spot-tt1", "m4-sum-difference", 0,
          {"vi":"Anh Khoa nhiều hơn em Vy 6 tuổi. Muốn tính được tuổi hiện nay của từng người thì cần biết thêm thông tin nào sau đây?","en":"Khoa is 6 years older than his sister Vy. Which extra fact is needed to find both of their current ages?"},
          {"vi":"Tổng số tuổi hiện nay của hai anh em","en":"The sum of both children's current ages"},
          [{"vi":"Ba năm nữa anh hơn em mấy tuổi","en":"How much older Khoa is in 3 years","loi":{"vi":"Hiệu số tuổi không đổi theo thời gian nên ba năm nữa anh vẫn hơn em 6 tuổi, chưa thêm dữ kiện mới.","en":"Age difference never changes, so Khoa is still 6 years older in 3 years; no new fact is added."}},
            {"vi":"Chiều cao hiện nay của từng người","en":"Each child's current height","loi":{"vi":"Chiều cao không liên quan đến số tuổi nên không giúp lập được phép tính tìm tuổi.","en":"Height is unrelated to age and cannot be used to calculate how old they are."}},
            {"vi":"Hai anh em học cùng trường nào","en":"Which school both children attend","loi":{"vi":"Tên trường không cho biết con số nào để kết hợp với hiệu 6 tuổi.","en":"A school name gives no number to pair with the 6-year difference."}}],
          {"vi":"Đã có hiệu (6 tuổi), nên cần biết thêm tổng số tuổi hiện nay của hai anh em để giải bài toán tổng và hiệu.","en":"With the difference (6 years) known, we need the sum of their current ages to solve the sum-and-difference problem."}),
        q("m4-sd-spot-tt2", "m4-sum-difference", 2,
          {"vi":"Bảng ghi số sách quyên góp của hai tủ lớp 4C. Cần chuyển bao nhiêu quyển sách từ tủ A sang tủ B để hai tủ có số sách bằng nhau?","en":"The table shows donated books on two shelves in class 4C. How many books should be moved from Shelf A to Shelf B so both shelves have the same number?"},
          {"vi":"11 quyển sách","en":"11 books"},
          [{"vi":"22 quyển sách","en":"22 books","loi":{"vi":"Nếu chuyển cả phần hơn thì tủ B lại nhiều hơn tủ A đúng bằng hiệu ban đầu.","en":"Moving the full difference makes Shelf B have more than Shelf A by that same amount."}},
            {"vi":"53 quyển sách","en":"53 books","loi":{"vi":"Đó là số sách ở mỗi tủ sau khi chia đều, không phải số sách cần chuyển sang.","en":"That is the number of books on each shelf after equalising, not the number moved."}},
            {"vi":"106 quyển sách","en":"106 books","loi":{"vi":"Đó là tổng số sách của cả hai tủ, cần tìm một nửa phần hơn giữa hai tủ.","en":"That is the total on both shelves; find half of the difference between them."}}],
          {"vi":"Tủ A hơn tủ B là 64 − 42 = 22 quyển. Muốn bằng nhau chỉ cần chuyển nửa hiệu: 22 : 2 = 11 quyển (mỗi tủ thành 53 quyển).","en":"Shelf A has 64 − 42 = 22 more books. Move half the difference: 22 ÷ 2 = 11 books (both become 53)."},
          {"loai":"bang","cot":[{"vi":"Tủ sách","en":"Bookshelf"},{"vi":"Số quyển","en":"Books"}],"hang":[[{"vi":"Tủ A","en":"Shelf A"},64],[{"vi":"Tủ B","en":"Shelf B"},42]],"alt":{"vi":"Bảng số sách hai tủ lớp 4C: tủ A có 64 quyển, tủ B có 42 quyển.","en":"Table of books on two shelves: Shelf A has 64 books, Shelf B has 42 books."}})
      ]
    },
    {
      id: "toan4-ud-do-luong", title: {"vi":"Toán 4 · Góc, khối lượng, trung bình cộng trong đời thực","en":"Maths 4 · Angles, mass and averages in real life"}, goal: GOAL,
      levels: [
        lv("m4-an-kinds", "Các loại góc", "Kinds of angles"),
        lv("m4-an-meas", "Số đo góc", "Measuring angles"),
        lv("m4-an-apply", "Góc quanh ta", "Angles around us"),
        lv("m4-fg-gaps", "Đếm khoảng hở giữa các lá cờ", "Counting gaps between flags"),
        lv("m4-fg-length", "Tính chiều dài dây cờ", "Finding the rope length"),
        lv("m4-av-find", "Tìm số trung bình cộng", "Finding the mean"),
        lv("m4-av-apply", "Dùng số trung bình cộng", "Using the mean"),
        lv("m4-ms-convert", "Đổi yến, tạ, tấn", "Converting yen, quintals and tonnes"),
        lv("m4-ms-compare", "So sánh khối lượng", "Comparing masses"),
        lv("m4-ct-which", "Năm thuộc thế kỉ nào", "Which century a year is in"),
        lv("m4-ct-span", "Khoảng thời gian theo thế kỉ", "Spans of centuries")
      ],
      questions: [
        q("m4-an-kinds-tt1", "m4-angles", 2,
          {"vi":"Nhìn hai mặt đồng hồ chỉ giờ đúng buổi chiều. Góc giữa kim giờ và kim phút ở Đồng hồ A và Đồng hồ B lần lượt là góc gì?","en":"Look at the two clocks showing exact afternoon hours. What types of angles do the clock hands form on Clock A and Clock B?"},
          {"vi":"Góc nhọn và góc tù","en":"Acute angle and obtuse angle"},
          [{"vi":"Góc vuông và góc tù","en":"Right angle and obtuse angle","loi":{"vi":"Lúc 3 giờ đúng hai kim mới tạo góc vuông; lúc 2 giờ hai kim khép hẹp hơn góc vuông nên là góc nhọn nhé.","en":"3:00 makes a right angle; at 2:00 the hands open narrower than a right angle, forming an acute angle."}},
            {"vi":"Góc nhọn và góc bẹt","en":"Acute angle and straight angle","loi":{"vi":"Lúc 6 giờ đúng hai kim thẳng hàng mới tạo góc bẹt; lúc 5 giờ hai kim rộng hơn góc vuông nhưng chưa thẳng hàng.","en":"6:00 forms a straight angle; at 5:00 the hands are wider than a right angle but not straight yet."}},
            {"vi":"Góc tù và góc nhọn","en":"Obtuse angle and acute angle","loi":{"vi":"Thứ tự này bị ngược: Đồng hồ A lúc 2 giờ có độ mở hẹp hơn góc vuông, còn Đồng hồ B lúc 5 giờ mở rộng hơn góc vuông.","en":"The order is reversed: Clock A at 2:00 is narrower than a right angle, while Clock B at 5:00 is wider."}}],
          {"vi":"Lúc 2 giờ đúng, hai kim mở hẹp hơn góc vuông (3 giờ) nên là góc nhọn. Lúc 5 giờ đúng, hai kim mở rộng hơn góc vuông nhưng nhỏ hơn góc bẹt (6 giờ) nên là góc tù.","en":"At 2:00 the angle is narrower than a right angle (acute). At 5:00 it is wider than a right angle but less than straight (obtuse)."},
          {"loai":"dong-ho","mat":[{"gio":2,"phut":0,"nhan":{"vi":"Đồng hồ A (chiều)","en":"Clock A (PM)"}},{"gio":5,"phut":0,"nhan":{"vi":"Đồng hồ B (chiều)","en":"Clock B (PM)"}}],"alt":{"vi":"Hai đồng hồ giờ đúng buổi chiều: Đồng hồ A chỉ 2 giờ đúng, Đồng hồ B chỉ 5 giờ đúng","en":"Two afternoon clocks on the hour: Clock A shows 2:00 PM, Clock B shows 5:00 PM"}}),
        q("m4-an-kinds-tt2", "m4-angles", 0,
          {"vi":"Khi mở chiếc quạt giấy, góc mở ban đầu là 55° rồi bé mở rộng thêm đúng 35° nữa. Góc mở lúc sau của chiếc quạt là góc gì?","en":"A paper fan opens to 55° at first, then opens 35° wider. What type of angle is the fan's new opening?"},
          {"vi":"Góc vuông","en":"Right angle"},
          [{"vi":"Góc nhọn","en":"Acute angle","loi":{"vi":"Góc 55° lúc đầu là góc nhọn, nhưng khi mở thêm 35° con cộng 55 + 35 để xem góc mới có bằng đúng 90° không nhé.","en":"55° started as acute, but after opening 35° more, add 55 + 35 to check if it reaches 90°."}},
            {"vi":"Góc tù","en":"Obtuse angle","loi":{"vi":"Góc tù phải lớn hơn 90°; con tính lại tổng 55° + 35° xem có vượt quá 90° không nhé.","en":"An obtuse angle must be greater than 90°; recheck 55° + 35° to see if it passes 90°."}},
            {"vi":"Góc bẹt","en":"Straight angle","loi":{"vi":"Góc bẹt bằng 180° khi hai cạnh thẳng hàng; ở đây tổng 55° + 35° mới bằng một nửa góc bẹt thôi.","en":"A straight angle equals 180°; here 55° + 35° reaches only half of a straight angle."}}],
          {"vi":"Góc mở lúc sau của chiếc quạt là 55° + 35° = 90°, bằng đúng góc vuông.","en":"The fan's new opening is 55° + 35° = 90°, which is a right angle."}),
        q("m4-an-meas-tt1", "m4-angles", 3,
          {"vi":"Đo góc mở hai lưỡi kéo bằng thước đo góc: một lưỡi đặt ở vạch 0, lưỡi kia chỉ số 45 trên một vòng và 135 trên vòng kia. Biết góc mở rộng hơn góc vuông, số đo góc đó là bao nhiêu?","en":"Measuring open scissors with a protractor, one blade sits at 0 and the other points to 45 on one scale and 135 on the other. Since it is wider than a right angle, what is its measure?"},
          {"vi":"135°","en":"135°"},
          [{"vi":"45°","en":"45°","loi":{"vi":"Số 45° nhỏ hơn 90° (góc nhọn), không khớp với góc mở rộng hơn góc vuông; con đọc vòng số có vạch 0 ở lưỡi đầu tiên nhé.","en":"45° is less than 90° (acute), which does not match an angle wider than a right angle; use the other scale."}},
            {"vi":"90°","en":"90°","loi":{"vi":"Số 90° là góc vuông, còn đề bài cho biết góc mở của hai lưỡi kéo rộng hơn góc vuông và chỉ vào 45 / 135.","en":"90° is a right angle, while this scissor opening is wider than a right angle and points to 45 / 135."}},
            {"vi":"180°","en":"180°","loi":{"vi":"Số 45 + 135 đã cộng cả hai vòng số trên thước; ta chỉ chọn đúng một số trên vòng bắt đầu từ vạch 0.","en":"45 + 135 adds both protractor scales together; read just one number from the scale starting at 0."}}],
          {"vi":"Vì góc mở rộng hơn góc vuông (90°) nên đó là góc tù, số đo lớn hơn 90°. Chọn số trên đúng vòng đo là 135°.","en":"Because the angle is wider than 90°, it is obtuse, so the correct reading on the protractor scale is 135°."}),
        q("m4-an-meas-tt2", "m4-angles", 1,
          {"vi":"Đo góc mở cánh cửa bằng thước đo góc, bạn Khoa đặt cạnh thứ nhất ở vạch 30, cạnh thứ hai ở vạch 110 cùng một vòng rồi đọc kết quả 110°. Bạn Khoa sai ở đâu?","en":"Measuring a door angle with a protractor, Khoa places the first side at 30 and the second at 110 on the same scale, then reads 110°. What is Khoa's mistake?"},
          {"vi":"Cạnh đầu không ở vạch 0 nên phải lấy 110 trừ 30","en":"First side is not at 0, so subtract 30 from 110"},
          [{"vi":"Khoa đo đúng vì cạnh thứ hai chỉ đúng vào vạch 110","en":"Khoa is right because the second side points to 110","loi":{"vi":"Chỉ đọc thẳng số ở cạnh thứ hai khi cạnh thứ nhất đặt đúng vạch 0; ở đây cạnh đầu đặt ở vạch 30 nên bị dư 30°.","en":"Reading the second mark directly works only when the first side starts at 0; starting at 30 adds an extra 30°."}},
            {"vi":"Khoa đọc nhầm vòng số kia nên số đo đúng là 70°","en":"Khoa read the wrong scale so the angle is 70°","loi":{"vi":"Cả hai cạnh đều đọc trên cùng một vòng số từ 30 đến 110; con tính phần nằm giữa 30 và 110 nhé.","en":"Both sides were read on the same scale from 30 to 110; find the span between 30 and 110."}},
            {"vi":"Khoa phải cộng thêm 30 để được góc mở 140°","en":"Khoa must add 30 to get a 140° door opening","loi":{"vi":"Góc mở chỉ là phần nằm giữa vạch 30 và vạch 110, nên phải trừ bớt 30 chứ không cộng thêm.","en":"The opening is only the span between 30 and 110, so subtract 30 instead of adding it."}}],
          {"vi":"Vì cạnh đầu không nằm ở vạch 0 mà ở vạch 30, độ mở thật của góc là hiệu giữa hai vạch: 110° − 30° = 80°.","en":"Since the first side starts at 30 instead of 0, the true angle is the difference between marks: 110° − 30° = 80°."}),
        q("m4-an-apply-tt1", "m4-angles", 1,
          {"vi":"Nhìn hai đồng hồ chỉ giờ sinh hoạt buổi chiều. Góc giữa kim giờ và kim phút lúc 6 giờ gấp mấy lần góc lúc 3 giờ?","en":"Look at the two afternoon clocks. How many times as large is the angle between the hands at 6:00 PM as at 3:00 PM?"},
          {"vi":"2 lần","en":"2 times"},
          [{"vi":"3 lần","en":"3 times","loi":{"vi":"Số 6 − 3 là hiệu hai số giờ; muốn biết gấp mấy lần con lấy số đo góc bẹt (180°) chia cho góc vuông (90°).","en":"6 − 3 only subtracts the hours; divide the straight angle (180°) by the right angle (90°) to compare."}},
            {"vi":"6 lần","en":"6 times","loi":{"vi":"Lúc 6 giờ là góc bẹt 180°, còn lúc 3 giờ là góc vuông 90°; con xem 180° bằng mấy lần 90° nhé.","en":"6:00 forms a 180° straight angle and 3:00 forms a 90° right angle; see how many 90°s make 180°."}},
            {"vi":"4 lần","en":"4 times","loi":{"vi":"Cả vòng tròn mới gồm 4 góc vuông; góc bẹt lúc 6 giờ là nửa vòng tròn nên con tính lại xem bằng mấy lần góc vuông.","en":"A full circle makes 4 right angles; the straight angle at 6 o'clock is half a circle, so work out how many right angles that is."}}],
          {"vi":"Lúc 3 giờ hai kim tạo góc vuông (90°), lúc 6 giờ hai kim thẳng hàng tạo góc bẹt (180°). Vì 180 : 90 = 2 nên góc lúc 6 giờ gấp 2 lần góc lúc 3 giờ.","en":"At 3:00 the hands make a right angle (90°), and at 6:00 a straight angle (180°). Since 180 ÷ 90 = 2, it is 2 times as large."},
          {"loai":"dong-ho","mat":[{"gio":3,"phut":0,"nhan":{"vi":"Giờ học vẽ (chiều)","en":"Art class (PM)"}},{"gio":6,"phut":0,"nhan":{"vi":"Giờ ăn tối (chiều)","en":"Dinner (PM)"}}],"alt":{"vi":"Hai đồng hồ buổi chiều: Giờ học vẽ chỉ 3 giờ đúng, Giờ ăn tối chỉ 6 giờ đúng","en":"Two afternoon clocks: Art class shows 3:00 PM, Dinner shows 6:00 PM"}}),
        q("m4-an-apply-tt2", "m4-angles", 3,
          {"vi":"Bạn My so sánh hai góc cùng mở 45°: một góc tạo bởi hai lưỡi kéo nhỏ dài 6 cm, góc kia tạo bởi hai nan quạt lớn dài 24 cm. Góc nào lớn hơn?","en":"My compares two 45° openings: one between 6 cm scissor blades and one between 24 cm fan ribs. Which angle is larger?"},
          {"vi":"Hai góc bằng nhau vì cùng có độ mở 45°","en":"Both angles are equal because both open to 45°"},
          [{"vi":"Góc của chiếc quạt lớn hơn vì nan quạt dài gấp 4 lần","en":"The fan's angle is larger since its ribs are 4 times longer","loi":{"vi":"Độ dài cạnh dài hay ngắn không làm thay đổi số đo góc; so sánh hai góc chỉ dựa vào độ mở của hai cạnh.","en":"Side length does not change an angle's measure; compare angles strictly by how wide they open."}},
            {"vi":"Góc của cái kéo lớn hơn vì hai lưỡi kéo rất nhọn","en":"The scissors' angle is larger because the blades are sharp","loi":{"vi":"Độ sắc hay kích thước đồ vật không quyết định số đo góc; con hãy so lại độ mở của hai góc đề đã cho.","en":"Sharpness or object size does not change an angle; compare the given openings of the two angles."}},
            {"vi":"Chưa so được vì hai đồ vật khác hẳn chất liệu nhau","en":"Cannot compare because the two objects have different materials","loi":{"vi":"Dù là kéo hay quạt giấy, ta đều so được số đo góc dựa vào độ mở tính bằng độ (°) của hai cạnh.","en":"Regardless of material, any two angles can be compared directly by their degree measure."}}],
          {"vi":"Số đo góc chỉ phụ thuộc vào độ mở giữa hai cạnh, không phụ thuộc vào cạnh dài hay ngắn. Vì cả hai cùng mở 45° nên hai góc bằng nhau.","en":"An angle's size depends only on its opening, not side length. Since both open to 45°, the two angles are equal."}),
        q("m4-fg-gaps-tt1", "m4-flag-gaps", 0,
          {"vi":"Dọc một lối đi thẳng, bác lao công đặt các chậu hoa cách đều nhau theo số liệu trong bảng (bỏ qua bề rộng chậu). Khoảng cách từ chậu đầu đến chậu cuối là bao nhiêu mét?","en":"Along a straight path, flower pots are placed evenly using the numbers in the table (ignoring pot width). What is the distance from the first pot to the last pot?"},
          {"vi":"39 m","en":"39 m"},
          [{"vi":"42 m","en":"42 m","loi":{"vi":"Trên đường thẳng, số khoảng cách ở giữa luôn kém số chậu 1 đơn vị.","en":"On a straight line, the number of gaps is always 1 less than the number of pots."}},
            {"vi":"45 m","en":"45 m","loi":{"vi":"Số khoảng cách không thể lớn hơn số chậu hoa; thử đếm lại với 3 chậu trước nhé.","en":"The number of gaps cannot exceed the number of pots; test with 3 pots first."}},
            {"vi":"36 m","en":"36 m","loi":{"vi":"Với 14 chậu hoa thẳng hàng, hãy lấy số chậu trừ đi 1 để ra đúng số khoảng cách.","en":"For 14 pots in a row, subtract 1 from the number of pots to get the exact gap count."}}],
          {"vi":"14 chậu hoa thẳng hàng có 14 − 1 = 13 khoảng cách. Chậu đầu cách chậu cuối 13 × 3 = 39 m.","en":"14 pots in a row have 14 − 1 = 13 gaps. Distance from first to last is 13 × 3 = 39 m."},
          {"loai":"bang","cot":[{"vi":"Lối đi","en":"Path"},{"vi":"Số liệu","en":"Number"}],"hang":[[{"vi":"Số chậu hoa","en":"Flower pots"},"14"],[{"vi":"Hai chậu cách","en":"Pot to pot"},"3 m"]],"alt":{"vi":"Bảng số liệu lối đi: có 14 chậu hoa, hai chậu liền nhau cách 3 m","en":"Path table: 14 flower pots, neighbouring pots are 3 m apart"}}),
        q("m4-fg-gaps-tt2", "m4-flag-gaps", 2,
          {"vi":"Một đoạn rào thẳng dài 36 m có các cọc gỗ cắm đều nhau, cách 4 m lại có một cọc và có cọc ở cả hai đầu. Mỗi cọc cao 120 cm. Đoạn rào có bao nhiêu cọc gỗ?","en":"A straight 36 m fence has wooden posts placed every 4 m, with posts at both ends. Each post is 120 cm tall. How many wooden posts are there?"},
          {"vi":"10 cọc gỗ","en":"10 wooden posts"},
          [{"vi":"9 cọc gỗ","en":"9 wooden posts","loi":{"vi":"36 : 4 là số khoảng cách giữa các cọc; vì hai đầu đều có cọc nên cần cộng thêm 1.","en":"36 ÷ 4 gives the number of gaps; with posts at both ends, add 1 to get the posts."}},
            {"vi":"8 cọc gỗ","en":"8 wooden posts","loi":{"vi":"Khi có cọc ở cả hai đầu, số cọc nhiều hơn số khoảng cách 1 đơn vị chứ không ít hơn.","en":"With posts at both ends, there is 1 more post than gaps, not 1 fewer."}},
            {"vi":"11 cọc gỗ","en":"11 wooden posts","loi":{"vi":"Tìm số khoảng cách bằng 36 : 4 trước rồi cộng thêm đúng 1 cọc ở đầu còn lại nhé.","en":"Find the gap count using 36 ÷ 4 first, then add exactly 1 for the final end post."}}],
          {"vi":"Số khoảng cách là 36 : 4 = 9. Vì có cọc ở cả hai đầu nên có 9 + 1 = 10 cọc gỗ (chiều cao 120 cm không dùng tới).","en":"There are 36 ÷ 4 = 9 gaps. With posts at both ends, there are 9 + 1 = 10 posts (120 cm height is unused)."}),
        q("m4-fg-length-tt1", "m4-flag-gaps", 2,
          {"vi":"Lớp 4B treo ảnh dọc một dây thẳng theo số liệu trong bảng, mỗi đầu dây đều chừa một đoạn để buộc. Sợi dây dài bao nhiêu xăng-ti-mét?","en":"Class 4B hangs photos on a straight string using the numbers in the table, leaving some string at each end to tie. How long is the string in centimetres?"},
          {"vi":"162 cm","en":"162 cm"},
          [{"vi":"165 cm","en":"165 cm","loi":{"vi":"Kiểm tra lại số khoảng hở ở giữa 9 tấm ảnh: luôn kém số ảnh 1 đơn vị.","en":"Check the number of gaps between 9 photos: it is always 1 less than the photo count."}},
            {"vi":"147 cm","en":"147 cm","loi":{"vi":"Dây có hai đầu buộc trái và phải, nhớ cộng đủ cả hai đầu dây nhé.","en":"The string has two tying ends, left and right; make sure to add both ends."}},
            {"vi":"132 cm","en":"132 cm","loi":{"vi":"Ngoài bề rộng ảnh và các khoảng hở, dây còn có hai đoạn chừa ở hai đầu để buộc.","en":"Besides the photos and gaps, remember to add the two tying ends."}}],
          {"vi":"9 ảnh có 8 khoảng hở và 2 đầu dây: 9 × 12 + 8 × 3 + 2 × 15 = 108 + 24 + 30 = 162 cm.","en":"9 photos have 8 gaps and 2 ends: 9 × 12 + 8 × 3 + 2 × 15 = 108 + 24 + 30 = 162 cm."},
          {"loai":"bang","cot":[{"vi":"Dây ảnh","en":"String"},{"vi":"Số liệu","en":"Number"}],"hang":[[{"vi":"Số tấm ảnh","en":"Photos"},"9"],[{"vi":"Mỗi ảnh rộng","en":"Photo width"},"12 cm"],[{"vi":"Hở giữa 2 ảnh","en":"Gap between"},"3 cm"],[{"vi":"Chừa mỗi đầu","en":"Each end"},"15 cm"]],"alt":{"vi":"Bảng số liệu dây ảnh: 9 tấm ảnh, mỗi ảnh rộng 12 cm, hở giữa hai ảnh 3 cm, chừa mỗi đầu dây 15 cm","en":"String table: 9 photos, each 12 cm wide, 3 cm gap between photos, 15 cm left at each end"}}),
        q("m4-fg-length-tt2", "m4-flag-gaps", 0,
          {"vi":"Mai treo 6 tấm thiệp rộng 13 cm, hở giữa hai thiệp 4 cm, mỗi đầu dây chừa 7 cm. Mai tính chiều dài dây như sơ đồ. Mai làm sai ở bước nào?","en":"Mai hangs 6 cards, each 13 cm wide, with 4 cm gaps and 7 cm left at each end. Look at her steps. Which step is wrong?"},
          {"vi":"Lấy số khoảng hở bằng 6 như số thiệp","en":"Using 6 gaps equal to the number of cards"},
          [{"vi":"Tính sai tổng bề rộng 6 tấm thiệp","en":"Calculating total width of 6 cards wrong","loi":{"vi":"Thử nhân lại 6 × 13 xem có đúng 78 cm không, rồi kiểm tra số khoảng hở.","en":"Recheck 6 × 13 to see if it equals 78 cm, then check the number of gaps."}},
            {"vi":"Tính thiếu một đầu dây buộc ở cuối","en":"Missing one tying end of the string","loi":{"vi":"Hai đầu dây mỗi đầu 7 cm cộng lại đúng bằng 14 cm rồi nhé.","en":"Two ends of 7 cm each already add up to 14 cm."}},
            {"vi":"Cộng sai ba số 78, 24 và 14","en":"Adding 78, 24, and 14 incorrectly","loi":{"vi":"Tổng 78 + 24 + 14 đúng là 116; lỗi nằm ở số lượng của một thành phần trước khi cộng.","en":"78 + 24 + 14 does equal 116; the mistake happened when finding one of the parts."}}],
          {"vi":"6 tấm thiệp trên dây thẳng chỉ có 6 − 1 = 5 khoảng hở (20 cm), không phải 6. Dây đúng dài 78 + 20 + 14 = 112 cm.","en":"6 cards on a straight string have 6 − 1 = 5 gaps (20 cm), not 6. True length is 78 + 20 + 14 = 112 cm."},
          {"loai":"day","o":[{"vi":"6 thiệp: 6×13 = 78 cm","en":"6 cards: 6×13 = 78 cm"},{"vi":"Khoảng hở: 6×4 = 24 cm","en":"Gaps: 6×4 = 24 cm"},{"vi":"Tổng: 78+24+14 = 116 cm","en":"Total: 78+24+14 = 116 cm"}],"alt":{"vi":"Sơ đồ ba bước tính chiều dài dây treo 6 tấm thiệp của Mai, kết quả 116 cm.","en":"Three-step diagram showing Mai's calculation for a 6-card string totalling 116 cm."}}),
        q("m4-av-find-tt1", "m4-average", 3,
          {"vi":"Biểu đồ ghi số quyển truyện Minh đọc trong 4 tuần (tuần 3 Minh đi du lịch nên đọc 0 quyển). Trung bình mỗi tuần Minh đọc bao nhiêu quyển truyện?","en":"The chart shows storybooks Minh read over 4 weeks (he read 0 books in Week 3 while travelling). On average, how many books did Minh read per week?"},
          {"vi":"6 quyển","en":"6 books"},
          [{"vi":"8 quyển","en":"8 books","loi":{"vi":"Tuần đọc 0 quyển vẫn là một tuần nên phải chia tổng cho đủ 4 tuần, không bỏ qua tuần có số 0.","en":"A week with 0 books still counts as a week, so divide the total by all 4 weeks."}},
            {"vi":"24 quyển","en":"24 books","loi":{"vi":"Đó là tổng số truyện đọc trong cả 4 tuần, cần chia cho số tuần để tìm trung bình.","en":"That is the total for all 4 weeks; divide by the number of weeks for the average."}},
            {"vi":"12 quyển","en":"12 books","loi":{"vi":"Có 4 tuần chứ không phải 2 tuần, hãy chia tổng số truyện cho đúng số các số hạng.","en":"There are 4 weeks, not 2; divide the total by the actual number of weeks."}}],
          {"vi":"Tổng số truyện là 6 + 10 + 0 + 8 = 24 quyển. Chia đều cho đủ 4 tuần: 24 : 4 = 6 quyển mỗi tuần.","en":"Total books is 6 + 10 + 0 + 8 = 24. Dividing by all 4 weeks gives 24 ÷ 4 = 6 books per week."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":2,"cot":[{"so":6,"nhan":{"vi":"Tuần 1","en":"Week 1"}},{"so":10,"nhan":{"vi":"Tuần 2","en":"Week 2"}},{"so":0,"nhan":{"vi":"Tuần 3","en":"Week 3"}},{"so":8,"nhan":{"vi":"Tuần 4","en":"Week 4"}}],"alt":{"vi":"Biểu đồ cột số quyển truyện Minh đọc trong 4 tuần: tuần 1 là 6, tuần 2 là 10, tuần 3 là 0, tuần 4 là 8.","en":"Bar chart of books Minh read in 4 weeks: Week 1 is 6, Week 2 is 10, Week 3 is 0, Week 4 is 8."}}),
        q("m4-av-find-tt2", "m4-average", 1,
          {"vi":"Biểu đồ tranh ghi số cây xanh ba tổ trồng được, mỗi hình ứng với 4 cây. Trung bình mỗi tổ trồng được bao nhiêu cây?","en":"The pictograph shows trees planted by three teams, where each symbol stands for 4 trees. What is the average number of trees per team?"},
          {"vi":"16 cây","en":"16 trees"},
          [{"vi":"48 cây","en":"48 trees","loi":{"vi":"Đó là tổng số cây của cả 3 tổ, nhớ chia cho 3 để tìm trung bình mỗi tổ.","en":"That is the total for all 3 teams; divide by 3 to find the average per team."}},
            {"vi":"4 cây","en":"4 trees","loi":{"vi":"Mỗi hình trong biểu đồ ứng với 4 cây, cần nhân số hình trung bình với 4 nữa nhé.","en":"Each symbol represents 4 trees, so multiply the average number of symbols by 4."}},
            {"vi":"12 cây","en":"12 trees","loi":{"vi":"12 là tổng số hình của cả ba tổ, chưa quy đổi ra số cây và chưa chia cho 3 tổ.","en":"12 is the total number of symbols, not the average number of trees per team."}}],
          {"vi":"Ba tổ trồng lần lượt 14, 10 và 24 cây (tổng 48 cây). Trung bình mỗi tổ trồng 48 : 3 = 16 cây.","en":"The teams planted 14, 10, and 24 trees (48 total). Average per team is 48 ÷ 3 = 16 trees."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"cây","en":"trees"},"hang":[{"soHinh":3.5,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"soHinh":2.5,"nhan":{"vi":"Tổ 2","en":"Team 2"}},{"soHinh":6,"nhan":{"vi":"Tổ 3","en":"Team 3"}}],"alt":{"vi":"Biểu đồ tranh số cây ba tổ trồng (mỗi hình 4 cây): tổ 1 có 3 hình rưỡi, tổ 2 có 2 hình rưỡi, tổ 3 có 6 hình.","en":"Pictograph of trees planted (each symbol is 4 trees): Team 1 has 3.5, Team 2 has 2.5, Team 3 has 6 symbols."}}),
        q("m4-av-apply-tt1", "m4-average", 1,
          {"vi":"Bảng ghi số chai nhựa hai nhóm thu gom để tái chế. Tính trung bình theo mỗi bạn, nhóm nào gom nhiều hơn và nhiều hơn mấy chai?","en":"The table shows plastic bottles collected by two groups. On average per student, which group collected more, and by how many bottles?"},
          {"vi":"Nhóm A nhiều hơn 2 chai","en":"Group A by 2 bottles"},
          [{"vi":"Nhóm B nhiều hơn 14 chai","en":"Group B by 14 bottles","loi":{"vi":"Hai nhóm có số bạn khác nhau nên cần so trung bình mỗi bạn, không so trực tiếp tổng số chai.","en":"The groups have different sizes, so compare bottles per student instead of total bottles."}},
            {"vi":"Nhóm B nhiều hơn 2 chai","en":"Group B by 2 bottles","loi":{"vi":"Hãy tính lại 52 : 4 và 66 : 6 rồi so sánh xem nhóm nào có mức trung bình lớn hơn.","en":"Recalculate 52 ÷ 4 and 66 ÷ 6 to see which group has the higher average."}},
            {"vi":"Hai nhóm bằng nhau","en":"Both groups are equal","loi":{"vi":"Chia tổng số chai cho số bạn của từng nhóm để thấy hai mức trung bình khác nhau nhé.","en":"Divide total bottles by the number of kids in each group to see that the averages differ."}}],
          {"vi":"Trung bình mỗi bạn nhóm A gom 52 : 4 = 13 chai, nhóm B gom 66 : 6 = 11 chai. Nhóm A nhiều hơn 13 − 11 = 2 chai.","en":"Group A averages 52 ÷ 4 = 13 bottles per student, Group B averages 66 ÷ 6 = 11. Group A is higher by 2 bottles."},
          {"loai":"bang","cot":[{"vi":"Nhóm","en":"Group"},{"vi":"Số bạn","en":"Kids"},{"vi":"Tổng chai","en":"Bottles"}],"hang":[[{"vi":"Nhóm A","en":"Group A"},4,52],[{"vi":"Nhóm B","en":"Group B"},6,66]],"alt":{"vi":"Bảng số chai nhựa hai nhóm thu gom: nhóm A có 4 bạn gom 52 chai, nhóm B có 6 bạn gom 66 chai.","en":"Table of bottles collected: Group A has 4 kids with 52 bottles, Group B has 6 kids with 66 bottles."}}),
        q("m4-av-apply-tt2", "m4-average", 3,
          {"vi":"Trong 3 ngày đầu, xe chở lần lượt 17 chuyến, 21 chuyến và 19 chuyến hàng. Muốn trung bình cả 4 ngày đạt 20 chuyến mỗi ngày thì ngày thứ tư cần chở mấy chuyến?","en":"Over the first 3 days, a truck made 17, 21, and 19 trips. To average 20 trips per day across 4 days, how many trips are needed on Day 4?"},
          {"vi":"23 chuyến","en":"23 trips"},
          [{"vi":"20 chuyến","en":"20 trips","loi":{"vi":"Ba ngày đầu mới đạt trung bình dưới 20 chuyến nên ngày thứ tư phải chở hơn 20 chuyến để bù vào.","en":"The first 3 days averaged below 20, so Day 4 must exceed 20 trips to make up the gap."}},
            {"vi":"19 chuyến","en":"19 trips","loi":{"vi":"Đó là mức trung bình của 3 ngày đầu, không phải số chuyến cần đạt ở ngày thứ tư.","en":"That is the average of the first 3 days, not the number of trips needed on Day 4."}},
            {"vi":"21 chuyến","en":"21 trips","loi":{"vi":"Hãy tìm tổng số chuyến cần cho cả 4 ngày bằng 20 × 4 rồi trừ đi tổng 3 ngày đầu.","en":"Find the 4-day total using 20 × 4, then subtract the total of the first 3 days."}}],
          {"vi":"Tổng 4 ngày cần đạt 20 × 4 = 80 chuyến. Ba ngày đầu đã chở 17 + 21 + 19 = 57 chuyến, nên ngày thứ tư cần 80 − 57 = 23 chuyến.","en":"4 days require 20 × 4 = 80 trips. The first 3 days total 57 trips, so Day 4 needs 80 − 57 = 23 trips."}),
        q("m4-ms-convert-tt1", "m4-mass-units", 0,
          {"vi":"Một xe tải chở 2 tấn 6 tạ 4 yến gạo đi giao trong 3 giờ. Khối lượng gạo trên xe bằng bao nhiêu ki-lô-gam?","en":"A truck carries 2 tons 6 tạ 4 yến of rice on a 3-hour delivery trip. How many kilograms of rice is the truck carrying?"},
          {"vi":"2 640 kg","en":"2 640 kg"},
          [{"vi":"264 kg","en":"264 kg","loi":{"vi":"1 tấn bằng 1 000 kg nên 2 tấn phải lớn hơn 2 000 kg; kiểm tra lại số chữ số 0 nhé.","en":"1 ton equals 1 000 kg, so 2 tons must be over 2 000 kg; check your zeros."}},
            {"vi":"2 064 kg","en":"2 064 kg","loi":{"vi":"1 tạ bằng 100 kg và 1 yến bằng 10 kg; hãy đổi riêng từng đơn vị sang ki-lô-gam rồi cộng lại.","en":"1 tạ is 100 kg and 1 yến is 10 kg; convert each unit to kilograms before adding."}},
            {"vi":"26 400 kg","en":"26 400 kg","loi":{"vi":"2 tấn chỉ bằng 2 000 kg chứ không phải 20 000 kg; kiểm tra lại bậc đổi tấn sang kg.","en":"2 tons is 2 000 kg, not 20 000 kg; recheck the ton-to-kilogram conversion."}}],
          {"vi":"2 tấn = 2 000 kg, 6 tạ = 600 kg, 4 yến = 40 kg. Cộng lại được 2 640 kg (thời gian 3 giờ không dùng tới).","en":"2 tons = 2 000 kg, 6 tạ = 600 kg, 4 yến = 40 kg. Total is 2 640 kg (3 hours is unused)."}),
        q("m4-ms-convert-tt2", "m4-mass-units", 2,
          {"vi":"Kho nông sản nhập 16 bao đậu, mỗi bao nặng 5 yến. Tú tính tổng khối lượng đậu theo sơ đồ dưới đây. Tú làm sai ở bước nào?","en":"A warehouse receives 16 bags of beans, each weighing 5 yến. Look at Tu's steps below. Which step is Tu's mistake?"},
          {"vi":"Đổi 80 yến thành 8 tấn thay vì 8 tạ","en":"Converting 80 yến to 8 tons instead of 8 tạ"},
          [{"vi":"Tính sai phép nhân 16 × 5","en":"Multiplying 16 × 5 incorrectly","loi":{"vi":"16 × 5 đúng bằng 80 yến; hãy kiểm tra lại bậc đơn vị ngay liền trên yến là gì.","en":"16 × 5 does equal 80 yến; check which unit is directly above yến."}},
            {"vi":"Lấy 16 × 5 thay vì lấy 16 + 5","en":"Multiplying 16 × 5 instead of adding 16 + 5","loi":{"vi":"Có 16 bao nặng bằng nhau nên dùng phép nhân là đúng; hãy kiểm tra bước đổi đơn vị.","en":"16 equal bags require multiplication; check the unit conversion step instead."}},
            {"vi":"Không sai, 80 yến đúng bằng 8 tấn","en":"No mistake, 80 yến equals 8 tons","loi":{"vi":"10 yến chỉ bằng 1 tạ (100 kg), còn 1 tấn bằng tới 100 yến (1 000 kg).","en":"10 yến equals 1 tạ (100 kg), whereas 1 ton equals 100 yến (1 000 kg)."}}],
          {"vi":"16 × 5 = 80 yến. Vì 10 yến = 1 tạ nên 80 yến = 8 tạ (800 kg), chưa tới 1 tấn chứ không thể là 8 tấn.","en":"16 × 5 = 80 yến. Since 10 yến = 1 tạ, 80 yến = 8 tạ (800 kg), not 8 tons."},
          {"loai":"day","o":[{"vi":"Tổng: 16×5 = 80 yến","en":"Total: 16×5 = 80 yến"},{"vi":"Đổi 80 yến thành 8 tấn","en":"Convert 80 yến to 8 tons"},{"vi":"Kết luận kho nhập 8 tấn","en":"Conclude 8 tons of beans"}],"alt":{"vi":"Sơ đồ ba bước tính khối lượng 16 bao đậu của Tú, kết luận 8 tấn đậu.","en":"Three-step diagram showing Tu's mass calculation for 16 bags of beans concluding 8 tons."}}),
        q("m4-ms-compare-tt1", "m4-mass-units", 2,
          {"vi":"Biển đầu cầu giới hạn tối đa 5 tấn (tính cả xe rỗng và hàng). Dựa vào bảng, xe tải này có được qua cầu không?","en":"A bridge sign limits total weight (empty truck plus cargo) to 5 tons. Based on the table, may this truck cross the bridge?"},
          {"vi":"Không được, quá tải 1 tạ","en":"No, overweight by 1 tạ"},
          [{"vi":"Qua an toàn, còn dư 1 tạ","en":"Safe to cross, 1 tạ spare","loi":{"vi":"Đổi tất cả về tạ rồi cộng tổng xe rỗng với gạo, sau đó so với 50 tạ nhé.","en":"Convert everything to tạ, add the truck and rice, then compare with 50 tạ."}},
            {"vi":"Vừa khít 5 tấn, qua bình thường","en":"Exact 5 tons, safe to cross","loi":{"vi":"Thử cộng lại 24 tạ với 27 tạ xem có vượt qua mốc 50 tạ không.","en":"Add 24 tạ and 27 tạ again to see if the total exceeds 50 tạ."}},
            {"vi":"Không được, quá tải 1 tấn","en":"No, overweight by 1 ton","loi":{"vi":"1 tạ nhỏ hơn 1 tấn gấp 10 lần; kiểm tra lại phần vượt quá theo đúng đơn vị tạ.","en":"1 tạ is one-tenth of a ton; check the excess weight in tạ."}}],
          {"vi":"Đổi 2 tấn 4 tạ = 24 tạ và 5 tấn = 50 tạ. Tổng xe và gạo là 24 + 27 = 51 tạ, vượt 50 tạ đúng 1 tạ nên không được qua cầu.","en":"2 tons 4 tạ = 24 tạ and 5 tons = 50 tạ. Total is 24 + 27 = 51 tạ, exceeding 50 tạ by 1 tạ."},
          {"loai":"bang","cot":[{"vi":"Thành phần","en":"Part"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Xe rỗng","en":"Empty truck"},{"vi":"2 tấn 4 tạ","en":"2 tons 4 tạ"}],[{"vi":"Gạo trên xe","en":"Rice load"},{"vi":"27 tạ","en":"27 tạ"}]],"alt":{"vi":"Bảng khối lượng xe tải: xe rỗng 2 tấn 4 tạ, gạo trên xe 27 tạ.","en":"Table of truck mass: empty truck 2 tons 4 tạ, rice load 27 tạ."}}),
        q("m4-ms-compare-tt2", "m4-mass-units", 0,
          {"vi":"Bảng ghi khối lượng trái cây của ba xe giao đến chợ. Xe chở nặng nhất hơn xe chở nhẹ nhất bao nhiêu ki-lô-gam?","en":"The table lists the fruit mass on three market trucks. How many kilograms heavier is the heaviest load than the lightest load?"},
          {"vi":"130 kg","en":"130 kg"},
          [{"vi":"80 kg","en":"80 kg","loi":{"vi":"Hãy đổi cả ba xe sang ki-lô-gam để tìm đúng xe nhẹ nhất trước khi trừ nhé.","en":"Convert all three loads to kilograms to find the true lightest truck before subtracting."}},
            {"vi":"50 kg","en":"50 kg","loi":{"vi":"Kiểm tra lại xem xe nào chở nặng nhất sau khi đổi tất cả về đơn vị ki-lô-gam.","en":"Check which truck is heaviest after converting every load into kilograms."}},
            {"vi":"175 kg","en":"175 kg","loi":{"vi":"1 yến bằng 10 kg nên 5 yến là 50 kg chứ không phải 5 kg.","en":"1 yến equals 10 kg, so 5 yến is 50 kg, not 5 kg."}}],
          {"vi":"Đổi về kg: xe cam 1 300 kg, xe xoài 1 250 kg, xe bưởi 1 380 kg. Nặng nhất hơn nhẹ nhất là 1 380 − 1 250 = 130 kg.","en":"In kg: orange is 1 300 kg, mango is 1 250 kg, pomelo is 1 380 kg. Difference is 1 380 − 1 250 = 130 kg."},
          {"loai":"bang","cot":[{"vi":"Xe hàng","en":"Truck"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Xe cam","en":"Orange truck"},{"vi":"1 tấn 3 tạ","en":"1 ton 3 tạ"}],[{"vi":"Xe xoài","en":"Mango truck"},{"vi":"12 tạ 5 yến","en":"12 tạ 5 yến"}],[{"vi":"Xe bưởi","en":"Pomelo truck"},{"vi":"1 380 kg","en":"1 380 kg"}]],"alt":{"vi":"Bảng khối lượng ba xe trái cây: xe cam 1 tấn 3 tạ, xe xoài 12 tạ 5 yến, xe bưởi 1 380 kg.","en":"Table of three fruit trucks: orange 1 ton 3 tạ, mango 12 tạ 5 yến, pomelo 1 380 kg."}}),
        q("m4-ct-which-tt1", "m4-century", 3,
          {"vi":"Bảo tàng trưng bày một bức tranh vẽ năm 2000. Chi xác định thế kỉ của năm 2000 theo sơ đồ dưới đây. Chi làm sai ở bước nào?","en":"A museum displays a painting from the year 2000. Look at Chi's steps to find its century. Which step is wrong?"},
          {"vi":"Cộng thêm 1 cho năm tròn trăm 2000","en":"Adding 1 to the round-hundred year 2000"},
          [{"vi":"Che sai hai chữ số cuối của năm 2000","en":"Covering the wrong last digits of 2000","loi":{"vi":"Năm 2000 bỏ hai chữ số 0 cuối đúng là còn 20; hãy xem lại quy tắc cho năm tròn trăm.","en":"Covering the last two zeros of 2000 does leave 20; review the rule for round-hundred years."}},
            {"vi":"Viết sai số La Mã của số 21","en":"Writing the Roman numeral for 21 wrong","loi":{"vi":"Số La Mã XXI đúng bằng 21; lỗi nằm ở việc tính số thứ tự thế kỉ cho năm tròn trăm.","en":"XXI is indeed 21; the error is in computing the century number for a round-hundred year."}},
            {"vi":"Không sai, năm 2000 thuộc thế kỉ XXI","en":"No mistake, 2000 is in century XXI","loi":{"vi":"Năm tròn trăm luôn khép lại thế kỉ hiện tại; thế kỉ XXI bắt đầu từ năm 2001.","en":"A round-hundred year ends a century; century XXI begins in 2001."}}],
          {"vi":"Năm tròn trăm là năm cuối cùng của thế kỉ nên không cộng thêm 1. Năm 2000 thuộc thế kỉ XX (từ 1901 đến 2000).","en":"Round-hundred years end a century, so do not add 1. The year 2000 belongs to century XX (1901 to 2000)."},
          {"loai":"day","o":[{"vi":"Che hai số cuối của năm 2000","en":"Cover last two digits of 2000"},{"vi":"Lấy 20 + 1 = 21","en":"Compute 20 + 1 = 21"},{"vi":"Ghi năm 2000 thuộc thế kỉ XXI","en":"Write 2000 is in century XXI"}],"alt":{"vi":"Sơ đồ ba bước xác định thế kỉ của năm 2000 do Chi làm, kết luận thế kỉ XXI.","en":"Three-step diagram showing Chi's method for finding the century of 2000, concluding century XXI."}}),
        q("m4-ct-which-tt2", "m4-century", 1,
          {"vi":"Bảng ghi năm chế tác của bốn hiện vật tại bảo tàng. Có bao nhiêu hiện vật được làm trong thế kỉ XIX?","en":"The table lists the year four museum artifacts were made. How many of them were made in the 19th century (XIX)?"},
          {"vi":"2 hiện vật","en":"2 artifacts"},
          [{"vi":"3 hiện vật","en":"3 artifacts","loi":{"vi":"Thế kỉ XIX tính từ năm 1801 đến hết năm 1900; năm tròn trăm 1800 vẫn thuộc thế kỉ XVIII.","en":"Century XIX runs from 1801 to 1900; the round-hundred year 1800 is still in century XVIII."}},
            {"vi":"1 hiện vật","en":"1 artifact","loi":{"vi":"Hãy kiểm tra từng năm trong khoảng từ 1801 đến 1900 để không bỏ sót hiện vật nào nhé.","en":"Check each year between 1801 and 1900 so you do not miss any artifact."}},
            {"vi":"4 hiện vật","en":"4 artifacts","loi":{"vi":"Năm 1905 đã bước sang thế kỉ XX, còn năm 1800 thuộc cuối thế kỉ XVIII.","en":"1905 is already in century XX, and 1800 is the final year of century XVIII."}}],
          {"vi":"Thế kỉ XIX gồm các năm từ 1801 đến 1900. Trong bảng chỉ có bình gốm (1815) và đèn đồng (1899) thuộc thế kỉ XIX, tức 2 hiện vật.","en":"Century XIX spans 1801 to 1900. Only the clay vase (1815) and bronze lamp (1899) fall in it, so 2 artifacts."},
          {"loai":"bang","cot":[{"vi":"Hiện vật","en":"Artifact"},{"vi":"Năm","en":"Year"}],"hang":[[{"vi":"Chuông đá","en":"Stone bell"},1800],[{"vi":"Bình gốm","en":"Clay vase"},1815],[{"vi":"Đèn đồng","en":"Bronze lamp"},1899],[{"vi":"Quạt gỗ","en":"Wood fan"},1905]],"alt":{"vi":"Bảng năm chế tác bốn hiện vật: chuông đá 1800, bình gốm 1815, đèn đồng 1899, quạt gỗ 1905.","en":"Table of artifact years: stone bell 1800, clay vase 1815, bronze lamp 1899, wood fan 1905."}}),
        q("m4-ct-span-tt1", "m4-century", 1,
          {"vi":"Một cây cầu cổ được xây vào thế kỉ XIX. Muốn tính chính xác đến năm 2026 cây cầu đã có bao nhiêu năm tuổi thì cần biết thêm thông tin nào?","en":"An old bridge was built in the 19th century (XIX). What extra fact is needed to calculate its exact age in 2026?"},
          {"vi":"Năm chính xác cây cầu được xây dựng","en":"The exact year the bridge was built"},
          [{"vi":"Chiều dài cây cầu tính theo mét","en":"The bridge's length in metres","loi":{"vi":"Chiều dài không cho biết thời điểm xây dựng nên không giúp tính số năm tuổi của cầu.","en":"Length does not tell when the bridge was built, so it cannot determine its age."}},
            {"vi":"Tên con sông bắc qua cây cầu","en":"The name of the river under it","loi":{"vi":"Tên sông không cung cấp mốc thời gian nào để lấy 2026 trừ đi.","en":"A river name gives no starting year to subtract from 2026."}},
            {"vi":"Thế kỉ XIX gồm bao nhiêu năm","en":"How many years are in century XIX","loi":{"vi":"Mọi thế kỉ đều có 100 năm, nhưng cầu có thể xây ở bất kì năm nào từ 1801 đến 1900.","en":"Every century has 100 years, yet the bridge could have been built in any year from 1801 to 1900."}}],
          {"vi":"Thế kỉ XIX kéo dài suốt 100 năm (1801–1900). Phải biết đúng năm xây cầu mới trừ được từ 2026 để ra tuổi chính xác.","en":"Century XIX spans 100 years (1801–1900). We need the exact year it was built to subtract from 2026."}),
        q("m4-ct-span-tt2", "m4-century", 3,
          {"vi":"Thư viện thành phố khánh thành năm 1978. Hỏi vào năm nào thư viện kỉ niệm tròn nửa thế kỉ hoạt động?","en":"The city library opened in 1978. In which year will the library celebrate exactly half a century of operation?"},
          {"vi":"Năm 2028","en":"Year 2028"},
          [{"vi":"Năm 2078","en":"Year 2078","loi":{"vi":"Cộng 100 năm là tròn cả một thế kỉ, còn đề chỉ hỏi tròn nửa thế kỉ thôi nhé.","en":"Adding 100 years gives a full century, while the question asks for half a century."}},
            {"vi":"Năm 2018","en":"Year 2018","loi":{"vi":"Một thế kỉ có 100 năm nên nửa thế kỉ là 50 năm, không phải 40 năm.","en":"One century is 100 years, so half a century is 50 years, not 40 years."}},
            {"vi":"Năm 1928","en":"Year 1928","loi":{"vi":"Năm kỉ niệm diễn ra sau năm khánh thành nên cần cộng thêm 50 năm chứ không trừ đi.","en":"The anniversary comes after the opening year, so add 50 years instead of subtracting."}}],
          {"vi":"Nửa thế kỉ bằng 50 năm. Thư viện kỉ niệm tròn nửa thế kỉ vào năm 1978 + 50 = 2028.","en":"Half a century is 50 years. The anniversary is in 1978 + 50 = 2028."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);
