/* Bộ luyện Toán 4 hai bước, phần 1: 29 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan4-hai-buoc.test.js.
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

  KL.toan4HaiBuoc1Drills = [
    {
      id: "toan4-hb-so-lon-phan-so", title: {"vi":"Toán 4 · Hai bước: số lớn, làm tròn và phân số","en":"Maths 4 · Two steps: big numbers, rounding and fractions"}, goal: GOAL,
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
        q("m4-bn-read-tt3", "m4-big-numbers", 1,
          {"vi":"Một số có 7 chữ số chỉ có ba chữ số khác 0: chữ số 8 ở hàng triệu, chữ số 4 có giá trị 40 000 và chữ số 7 có giá trị 700. Số đó đọc là gì?","en":"A 7-digit number has only three nonzero digits: 8 in the millions place, 4 worth 40 000, and 7 worth 700. How is this number written in words?"},
          {"vi":"tám triệu không trăm bốn mươi nghìn bảy trăm","en":"eight million forty thousand seven hundred"},
          [{"vi":"tám triệu bốn trăm nghìn bảy trăm","en":"eight million four hundred thousand seven hundred","loi":{"vi":"Cách đọc này đặt chữ số 4 ở hàng trăm nghìn (giá trị 400 000). Hãy kẻ bảng hàng rồi đặt lại chữ số 4 vào đúng hàng chục nghìn.","en":"This places digit 4 in the hundred-thousands place (400 000). Draw a place-value chart and put 4 in the ten-thousands place."}},
            {"vi":"tám triệu không trăm linh bốn nghìn bảy trăm","en":"eight million four thousand seven hundred","loi":{"vi":"Cách đọc này đặt chữ số 4 ở hàng nghìn (giá trị 4 000). Hãy kiểm tra lại xem 40 000 là mấy chục nghìn.","en":"This puts digit 4 in the thousands place (4 000). Check which place gives digit 4 a value of 40 000."}},
            {"vi":"tám triệu không trăm bốn mươi nghìn không trăm linh bảy","en":"eight million forty thousand seven","loi":{"vi":"Cách đọc này đặt chữ số 7 ở hàng đơn vị. Hãy đối chiếu lại giá trị 700 của chữ số 7 ở đề bài.","en":"This puts digit 7 in the ones place. Check the value 700 given for digit 7 in the problem."}}],
          {"vi":"Số đó gồm 8 triệu, 4 chục nghìn và 7 trăm nên viết là 8 040 700. Tách lớp 8 | 040 | 700, đọc là tám triệu không trăm bốn mươi nghìn bảy trăm.","en":"The number has 8 millions, 4 ten-thousands, and 7 hundreds: 8 040 700. Grouped as 8 | 040 | 700, it reads eight million forty thousand seven hundred."}),
        q("m4-bn-read-tt4", "m4-big-numbers", 3,
          {"vi":"Khi đọc số 9 050 600, bạn Bảo làm theo sơ đồ dưới. Bạn Bảo làm sai ở bước nào?","en":"To read the number 9 050 600, Bao follows the steps below. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy đếm từ phải sang trái từng nhóm 3 chữ số của 9 050 600 rồi đối chiếu lần lượt từng ô trong sơ đồ.","en":"Group 9 050 600 into sets of 3 digits from right to left, then check every box in order."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy viết lại từng lớp vào bảng trăm, chục, đơn vị rồi đọc to từng lớp để so với từng ô trong sơ đồ.","en":"Write each period into a hundreds-tens-ones chart and read every period aloud against the boxes."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Hãy viết số ứng với cách đọc trong sơ đồ ra chữ số rồi so sánh từng hàng với số 9 050 600 ban đầu.","en":"Write the number described by the diagram back in digits and compare every place with 9 050 600."}}],
          {"vi":"Tách lớp 9 | 050 | 600 là đúng. Nhưng lớp nghìn là 050 (chữ số 5 ở hàng chục nghìn), phải đọc là không trăm năm mươi nghìn chứ không phải năm trăm nghìn. Bước 2 sai.","en":"Grouping 9 | 050 | 600 is right, but 050 in the thousands period has 5 in the ten-thousands place (fifty thousand, not five hundred thousand). Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Tách lớp 9, 050, 600","en":"S1: Split 9, 050, 600"},{"vi":"B2: Lớp nghìn đọc năm trăm nghìn","en":"S2: Thousands read five hundred"},{"vi":"B3: Lớp đơn vị đọc sáu trăm","en":"S3: Ones read six hundred"}],"alt":{"vi":"Sơ đồ ba bước: B1 tách lớp 9, 050, 600; B2 lớp nghìn đọc năm trăm nghìn; B3 lớp đơn vị đọc sáu trăm.","en":"A 3-step flowchart: S1 split 9, 050, 600; S2 thousands read five hundred; S3 ones read six hundred."}}),
        q("m4-bn-build-tt3", "m4-big-numbers", 0,
          {"vi":"Sau khi cộng thêm 100 000 sản phẩm trong tuần này, bảng đếm của một nhà máy (giả sử) hiện đúng 4 000 000 sản phẩm. Hỏi đầu tuần bảng đếm ghi số nào?","en":"After adding 100 000 items this week, a factory's counter (made up) reads exactly 4 000 000. What number did it show at the start of the week?"},
          {"vi":"3 900 000","en":"3 900 000"},
          [{"vi":"3 990 000","en":"3 990 000","loi":{"vi":"Nếu cộng thêm 100 000 vào số này thì kết quả sẽ vượt 4 000 000. Số này chỉ cách 4 000 000 đúng 1 chục nghìn.","en":"Adding 100 000 to this number goes past 4 000 000. This is only 10 000 below 4 000 000."}},
            {"vi":"3 000 000","en":"3 000 000","loi":{"vi":"Cách này bớt đi 1 triệu thay vì 1 trăm nghìn. Hãy cộng thử 100 000 vào số này xem có ra 4 000 000 không.","en":"This subtracts 1 million instead of 100 000. Try adding 100 000 to this number to check."}},
            {"vi":"4 100 000","en":"4 100 000","loi":{"vi":"Đầu tuần trước khi sản xuất thêm thì số sản phẩm phải ít hơn cuối tuần. Hãy kiểm tra lại chiều tăng giảm.","en":"Before making more items this week, the starting count must be smaller than 4 000 000."}}],
          {"vi":"Vì 10 trăm nghìn bằng 1 triệu nên 4 000 000 bớt 100 000 còn 3 900 000 sản phẩm.","en":"Since 10 hundred-thousands equal 1 million, 4 000 000 minus 100 000 is 3 900 000."}),
        q("m4-bn-build-tt4", "m4-big-numbers", 2,
          {"vi":"Bảng ghi số sách giả sử của bốn thư viện. Thư viện nào có chữ số 3 thuộc lớp nghìn và giá trị chữ số 3 lớn hơn 10 000?","en":"The table shows made-up book counts at four libraries. Which library has digit 3 in the thousands period with value greater than 10 000?"},
          {"vi":"Thư viện T3","en":"Library T3"},
          [{"vi":"Thư viện T1","en":"Library T1","loi":{"vi":"Chữ số 3 ở thư viện này có giá trị rất lớn nhưng lại nằm ở lớp triệu. Hãy tách lớp lại để kiểm tra lớp nghìn.","en":"Digit 3 here has a very large value, but it sits in the millions period. Re-group the digits to check the thousands period."}},
            {"vi":"Thư viện T2","en":"Library T2","loi":{"vi":"Chữ số 3 ở đây đúng thuộc lớp nghìn nhưng chỉ đứng ở hàng nghìn. Giá trị của nó có lớn hơn 10 000 không?","en":"Digit 3 is in the thousands period here, but in the ones-of-thousands place. Is its value greater than 10 000?"}},
            {"vi":"Thư viện T4","en":"Library T4","loi":{"vi":"Chữ số 3 ở dòng này nằm trong nhóm ba chữ số cuối (lớp đơn vị). Hãy tách lớp từ phải sang trái để kiểm tra.","en":"Digit 3 here is in the last three digits (the ones period). Separate periods from right to left to check."}}],
          {"vi":"Ở T3 (2 430 100), lớp nghìn là 430 nên chữ số 3 thuộc hàng chục nghìn, có giá trị 30 000 (lớn hơn 10 000), thoả cả hai điều kiện.","en":"In T3 (2 430 100), the thousands period is 430, so digit 3 is in the ten-thousands place worth 30 000 (greater than 10 000)."},
          {"loai":"bang","cot":[{"vi":"Thư viện","en":"Library"},{"vi":"Số sách","en":"Books"}],"hang":[["T1","3 120 400"],["T2","1 003 500"],["T3","2 430 100"],["T4","5 210 300"]],"alt":{"vi":"Bảng số sách 4 thư viện: T1 là 3 120 400; T2 là 1 003 500; T3 là 2 430 100; T4 là 5 210 300.","en":"Table of 4 libraries: T1 3 120 400; T2 1 003 500; T3 2 430 100; T4 5 210 300."}}),
        q("m4-bn-apply-tt3", "m4-big-numbers", 2,
          {"vi":"Bác Hùng mua một máy lọc nước giá 3 400 000 đồng (giả sử). Bác đưa 6 tờ 500 000 đồng và trả nốt bằng các tờ 200 000 đồng. Bác cần đưa thêm mấy tờ 200 000 đồng?","en":"Mr. Hung buys a water filter for 3 400 000 VND (made up). He pays six 500 000 VND notes and the rest in 200 000 VND notes. How many 200 000 VND notes does he need?"},
          {"vi":"2 tờ","en":"2 notes"},
          [{"vi":"4 tờ","en":"4 notes","loi":{"vi":"Số này tính theo tờ 100 000 đồng thay vì tờ 200 000 đồng. Hãy thử cộng 6 tờ 500 000 với 4 tờ 200 000 xem ra bao nhiêu.","en":"This counts 100 000 VND notes instead of 200 000 VND notes. Add six 500 000 notes and four 200 000 notes to check."}},
            {"vi":"17 tờ","en":"17 notes","loi":{"vi":"Cách này tính cả 3 400 000 đồng đều trả bằng tờ 200 000 đồng mà quên 6 tờ 500 000 đồng bác đã đưa.","en":"This pays the entire 3 400 000 VND in 200 000 notes, forgetting the six 500 000 notes already paid."}},
            {"vi":"20 tờ","en":"20 notes","loi":{"vi":"Số này nhầm mệnh giá 200 000 đồng thành 20 000 đồng. Hãy nhân thử 20 tờ với 200 000 đồng để so với phần tiền còn thiếu.","en":"This confuses 200 000 VND with 20 000 VND. Multiply 20 by 200 000 VND to compare with the remaining amount."}}],
          {"vi":"6 tờ 500 000 đồng bằng 3 000 000 đồng. Còn thiếu 3 400 000 − 3 000 000 = 400 000 đồng, tức là 2 tờ 200 000 đồng.","en":"Six 500 000 VND notes equal 3 000 000 VND. The remaining 400 000 VND takes 2 notes of 200 000 VND."}),
        q("m4-bn-apply-tt4", "m4-big-numbers", 0,
          {"vi":"Bảng ghi giá giả sử bốn mẫu xe đạp. Với 2 400 000 đồng, muốn mua mẫu xe có giá tròn trăm nghìn đồng và không vượt quá số tiền có, nên chọn mẫu nào?","en":"The table lists made-up prices of four bicycles. With 2 400 000 VND, which model is an exact multiple of 100 000 VND and within budget?"},
          {"vi":"Mẫu X3","en":"Model X3"},
          [{"vi":"Mẫu X1","en":"Model X1","loi":{"vi":"Mẫu này có giá tròn trăm nghìn nhưng lại nhiều hơn số tiền đang có. Hãy so sánh giá ở dòng X1 với 2 400 000 đồng.","en":"This price is a multiple of 100 000 VND, but it exceeds the budget. Compare row X1 with 2 400 000 VND."}},
            {"vi":"Mẫu X2","en":"Model X2","loi":{"vi":"Mẫu này vừa túi tiền nhưng hàng chục nghìn có chữ số 5 nên chưa tròn trăm nghìn. Hãy kiểm tra lại cả hai điều kiện.","en":"This fits the budget, but the ten-thousands digit is 5, so it is not an exact hundred-thousand. Check both conditions."}},
            {"vi":"Mẫu X4","en":"Model X4","loi":{"vi":"Mẫu này vừa vượt quá 2 400 000 đồng vừa chưa tròn trăm nghìn. Hãy đối chiếu từng chữ số ở hàng trăm nghìn và chục nghìn.","en":"This both exceeds 2 400 000 VND and is not a multiple of 100 000. Check the hundred-thousands and ten-thousands digits."}}],
          {"vi":"Số tròn trăm nghìn có năm chữ số cuối là 0 và không vượt quá 2 400 000. Trong bảng chỉ mẫu X3 (2 300 000 đồng) đạt cả hai điều kiện.","en":"A multiple of 100 000 ends in five zeros and must not exceed 2 400 000. Only Model X3 (2 300 000 VND) meets both."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Model"},{"vi":"Giá (đồng)","en":"Price (VND)"}],"hang":[["X1","2 600 000"],["X2","2 350 000"],["X3","2 300 000"],["X4","2 450 000"]],"alt":{"vi":"Bảng giá 4 mẫu xe đạp: X1 là 2 600 000 đồng; X2 là 2 350 000 đồng; X3 là 2 300 000 đồng; X4 là 2 450 000 đồng.","en":"Table of 4 bicycle prices: X1 2 600 000; X2 2 350 000; X3 2 300 000; X4 2 450 000 VND."}}),
        q("m4-cr-cmp-tt3", "m4-compare-round", 3,
          {"vi":"Tìm chữ số thích hợp điền vào ô ■ sao cho số 4 6■5 000 vừa lớn hơn 4 648 000 vừa bé hơn 4 662 000.","en":"Find the digit for ■ so that 4 6■5 000 is both greater than 4 648 000 and less than 4 662 000."},
          {"vi":"Chữ số 5","en":"Digit 5"},
          [{"vi":"Chữ số 4","en":"Digit 4","loi":{"vi":"Thay 4 vào ô trống được 4 645 000. Hãy so sánh hàng nghìn của số đó với 4 648 000.","en":"Putting 4 in the box gives 4 645 000. Compare its thousands digit with 4 648 000."}},
            {"vi":"Chữ số 6","en":"Digit 6","loi":{"vi":"Thay 6 vào ô trống được 4 665 000. Hãy so sánh hàng nghìn của số đó với 4 662 000.","en":"Putting 6 in the box gives 4 665 000. Compare its thousands digit with 4 662 000."}},
            {"vi":"Chữ số 7","en":"Digit 7","loi":{"vi":"Thay 7 vào ô trống được 4 675 000, lớn hơn cả 4 662 000 ở hàng chục nghìn.","en":"Putting 7 in the box gives 4 675 000, which exceeds 4 662 000 in the ten-thousands place."}}],
          {"vi":"Thay từng chữ số: 4 645 000 bé hơn 4 648 000; 4 665 000 lớn hơn 4 662 000. Chỉ chữ số 5 cho 4 655 000 thoả cả hai điều kiện.","en":"Testing digits: 4 645 000 is below 4 648 000, and 4 665 000 is above 4 662 000. Only digit 5 gives 4 655 000 in between."}),
        q("m4-cr-cmp-tt4", "m4-compare-round", 1,
          {"vi":"Biểu đồ tranh ghi số lượt khách tham quan bảo tàng (giả sử) trong bốn tháng. Xếp các tháng theo thứ tự từ nhiều đến ít khách thì tháng đứng thứ hai là tháng nào?","en":"The pictograph shows made-up museum visitors over four months. Ordering months from most to fewest visitors, which month comes second?"},
          {"vi":"Tháng 1","en":"January"},
          [{"vi":"Tháng 3","en":"March","loi":{"vi":"Tháng này có nhiều lượt khách nhất (đứng thứ nhất). Hãy đọc kĩ đề hỏi tháng đứng thứ hai từ nhiều đến ít.","en":"This month has the most visitors (first place). Re-read that the question asks for second place from most to fewest."}},
            {"vi":"Tháng 4","en":"April","loi":{"vi":"Tháng này đứng thứ hai nếu xếp từ ít đến nhiều. Hãy đếm kĩ số hình (cả nửa hình) rồi xếp lại từ nhiều đến ít.","en":"This month is second from fewest to most. Recount the icons (including half icons) and sort from most to fewest."}},
            {"vi":"Tháng 2","en":"February","loi":{"vi":"Tháng này có số lượt khách ít nhất trong bốn tháng. Hãy xếp lại thứ tự từ nhiều đến ít.","en":"This month has the fewest visitors of all four. Re-sort from most to fewest."}}],
          {"vi":"Lượt khách lần lượt là: Tháng 3 (500 000), Tháng 1 (450 000), Tháng 4 (400 000), Tháng 2 (350 000). Đứng thứ hai từ nhiều đến ít là Tháng 1.","en":"Visitors from most to fewest: March (500 000), January (450 000), April (400 000), February (350 000). January is second."},
          {"loai":"tranh","moiHinh":100000,"vat":{"vi":"lượt","en":"visits"},"hang":[{"soHinh":4.5,"nhan":{"vi":"Tháng 1","en":"January"}},{"soHinh":3.5,"nhan":{"vi":"Tháng 2","en":"February"}},{"soHinh":5,"nhan":{"vi":"Tháng 3","en":"March"}},{"soHinh":4,"nhan":{"vi":"Tháng 4","en":"April"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình ứng với 100 000 lượt khách: Tháng 1 có 4 hình rưỡi, Tháng 2 có 3 hình rưỡi, Tháng 3 có 5 hình, Tháng 4 có 4 hình.","en":"Pictograph where each icon is 100 000 visits: January has 4.5, February has 3.5, March has 5, April has 4."}}),
        q("m4-cr-round-tt3", "m4-compare-round", 1,
          {"vi":"Khi làm tròn một số tự nhiên đến hàng chục nghìn thì được 640 000. Số tự nhiên bé nhất thoả mãn điều đó là số nào?","en":"Rounding a natural number to the nearest ten thousand gives 640 000. What is the smallest such natural number?"},
          {"vi":"635 000","en":"635 000"},
          [{"vi":"634 999","en":"634 999","loi":{"vi":"Chữ số hàng nghìn của 634 999 là 4 (bé hơn 5) nên khi làm tròn đến hàng chục nghìn sẽ thành 630 000.","en":"The thousands digit of 634 999 is 4 (under 5), so it rounds down to 630 000."}},
            {"vi":"639 000","en":"639 000","loi":{"vi":"Số này đúng là làm tròn được 640 000 nhưng vẫn còn những số bé hơn cũng làm tròn lên 640 000.","en":"This rounds to 640 000, but smaller numbers also round up to 640 000."}},
            {"vi":"644 999","en":"644 999","loi":{"vi":"Số này là số lớn nhất làm tròn được 640 000, không phải số bé nhất. Hãy kiểm tra lại yêu cầu của đề.","en":"This is the largest number rounding to 640 000, not the smallest. Re-read what is asked."}}],
          {"vi":"Làm tròn đến hàng chục nghìn thì nhìn chữ số hàng nghìn. Từ 635 000 trở lên (hàng nghìn từ 5) làm tròn lên 640 000; nhỏ hơn 1 đơn vị là 634 999 lại xuống 630 000.","en":"To round to ten thousands, check the thousands digit. Starting at 635 000 it rounds up to 640 000, while 634 999 rounds down to 630 000."}),
        q("m4-cr-round-tt4", "m4-compare-round", 3,
          {"vi":"Bảng ghi bốn số lượng cây trồng (giả sử). Số nào khi làm tròn đến hàng trăm nghìn được 700 000 nhưng làm tròn đến hàng chục nghìn lại được 660 000?","en":"The table lists four made-up tree counts. Which number rounds to 700 000 at the hundred-thousands place and to 660 000 at the ten-thousands place?"},
          {"vi":"Mã M2","en":"Code M2"},
          [{"vi":"Mã M1","en":"Code M1","loi":{"vi":"Số này làm tròn đến hàng trăm nghìn đúng là 700 000, nhưng hãy nhìn chữ số hàng nghìn khi làm tròn đến hàng chục nghìn.","en":"This rounds to 700 000 at hundred-thousands, but check its thousands digit when rounding to ten-thousands."}},
            {"vi":"Mã M3","en":"Code M3","loi":{"vi":"Với chữ số hàng nghìn là 5, hãy kiểm tra lại xem số này làm tròn đến hàng chục nghìn lên mốc nào.","en":"With 5 in the thousands place, check which ten-thousand this number rounds up to."}},
            {"vi":"Mã M4","en":"Code M4","loi":{"vi":"Chữ số hàng chục nghìn là 4 nên số này làm tròn đến hàng trăm nghìn xuống 600 000, chưa đạt điều kiện đầu.","en":"With 4 in the ten-thousands place, this rounds down to 600 000 at hundred-thousands, missing the first condition."}}],
          {"vi":"Số 658 000 (M2) có hàng chục nghìn là 5 nên làm tròn trăm nghìn được 700 000, và có hàng nghìn là 8 nên làm tròn chục nghìn được 660 000.","en":"658 000 (M2) has 5 in ten-thousands so it rounds to 700 000, and 8 in thousands so it rounds to 660 000."},
          {"loai":"bang","cot":[{"vi":"Mã","en":"Code"},{"vi":"Số cây","en":"Trees"}],"hang":[["M1","652 000"],["M2","658 000"],["M3","665 000"],["M4","648 000"]],"alt":{"vi":"Bảng 4 mã số cây trồng: M1 là 652 000; M2 là 658 000; M3 là 665 000; M4 là 648 000.","en":"Table of 4 tree counts: M1 652 000, M2 658 000, M3 665 000, M4 648 000."}}),
        q("m4-cr-apply-tt3", "m4-compare-round", 0,
          {"vi":"Bác Tư định mua quạt cây giá 760 000 đồng và một nồi cơm điện (giả sử). Làm tròn từng giá đến hàng trăm nghìn rồi cộng lại được 2 100 000 đồng. Giá thật nồi cơm điện có thể là số nào?","en":"Mr. Tu plans to buy a 760 000 VND fan and a rice cooker (made up). Rounding each price to the nearest hundred thousand sums to 2 100 000 VND. Which could be the rice cooker's price?"},
          {"vi":"1 280 000 đồng","en":"1 280 000 VND"},
          [{"vi":"1 360 000 đồng","en":"1 360 000 VND","loi":{"vi":"Làm tròn 760 000 và 1 360 000 đến hàng trăm nghìn rồi cộng lại sẽ vượt quá 2 100 000 đồng.","en":"Rounding both 760 000 and 1 360 000 to hundred thousands sums above 2 100 000 VND."}},
            {"vi":"1 240 000 đồng","en":"1 240 000 VND","loi":{"vi":"Làm tròn 1 240 000 đến hàng trăm nghìn được 1 200 000; cộng với giá quạt đã làm tròn vẫn chưa tới 2 100 000 đồng.","en":"1 240 000 rounds down to 1 200 000; adding the rounded fan price stays below 2 100 000 VND."}},
            {"vi":"1 410 000 đồng","en":"1 410 000 VND","loi":{"vi":"Cách này làm tròn nhầm 760 000 xuống 700 000. Hãy kiểm tra chữ số hàng chục nghìn của 760 000 rồi cộng lại.","en":"This wrongly rounds 760 000 down to 700 000. Check the ten-thousands digit of 760 000 and add again."}}],
          {"vi":"Giá quạt 760 000 làm tròn đến hàng trăm nghìn là 800 000 đồng. Nồi cơm làm tròn phải là 2 100 000 − 800 000 = 1 300 000 đồng, nên 1 280 000 đồng phù hợp.","en":"760 000 rounds to 800 000 VND, so the rounded cooker price must be 2 100 000 − 800 000 = 1 300 000 VND; 1 280 000 VND fits."}),
        q("m4-cr-apply-tt4", "m4-compare-round", 2,
          {"vi":"Hai bản tin (giả sử) đều viết thành phố A và thành phố B có «khoảng 2 400 000 người» (đã làm tròn đến hàng trăm nghìn). Hải nói dân số thật hai thành phố chắc chắn bằng nhau. Hải đúng không?","en":"Two news reports (made up) say City A and City B each have 'about 2 400 000 people' (rounded to hundred thousands). Hai says their exact populations must be equal. Is Hai right?"},
          {"vi":"Sai, vì nhiều số khác nhau cùng làm tròn ra 2 400 000","en":"False, since different numbers can both round to 2 400 000"},
          [{"vi":"Đúng, vì hai số làm tròn giống nhau thì số gốc phải bằng nhau","en":"True, because equal rounded numbers must have equal exact values","loi":{"vi":"Hãy thử làm tròn hai số 2 380 000 và 2 420 000 đến hàng trăm nghìn xem kết quả có giống nhau không.","en":"Try rounding both 2 380 000 and 2 420 000 to the nearest hundred thousand to compare."}},
            {"vi":"Sai, vì hai thành phố không thể cùng có hơn hai triệu người","en":"False, because two cities cannot both exceed two million people","loi":{"vi":"Hai thành phố hoàn toàn có thể cùng có hơn hai triệu người. Điểm sai của Hải nằm ở ý nghĩa của phép làm tròn số.","en":"Two cities can easily both have over two million people. Hai's mistake is about how rounding works."}},
            {"vi":"Đúng, vì làm tròn đến hàng trăm nghìn luôn giữ nguyên giá trị thật","en":"True, because rounding to hundred thousands keeps the exact value","loi":{"vi":"Làm tròn số chỉ cho giá trị gần đúng để dễ đọc, không phải lúc nào cũng trùng đúng số ban đầu.","en":"Rounding gives a nearby estimate for easy reading, not necessarily the exact original number."}}],
          {"vi":"Mọi số từ 2 350 000 đến 2 449 999 đều làm tròn đến hàng trăm nghìn thành 2 400 000. Do đó dân số thật hai thành phố có thể khác nhau; lời Hải sai.","en":"Every number from 2 350 000 to 2 449 999 rounds to 2 400 000, so the exact populations can differ; Hai is wrong."}),
        q("m4-fr-def-tt3", "m4-fractions", 2,
          {"vi":"Khay ươm hạt có 15 ô bằng nhau, phần tô màu trong hình là các ô đã gieo hạt. Cần gieo thêm mấy ô nữa để phần đã gieo đạt đúng 11/15 cả khay?","en":"A seed tray has 15 equal squares, with shaded squares already planted. How many more squares must be planted to reach 11/15 of the tray?"},
          {"vi":"5 ô","en":"5 squares"},
          [{"vi":"9 ô","en":"9 squares","loi":{"vi":"Số này là toàn bộ số ô trắng còn lại trên khay. Nếu gieo hết số ô này thì phần đã gieo sẽ là cả khay 15/15.","en":"This counts all remaining blank squares. Planting all of them would fill 15/15 of the whole tray."}},
            {"vi":"11 ô","en":"11 squares","loi":{"vi":"Số này là tổng số ô cần có sau cùng, chưa kể các ô đã gieo sẵn trong hình. Hãy đếm thêm từ số ô đã tô màu.","en":"This is the final total needed, ignoring the squares already shaded. Count on from the shaded squares in the picture."}},
            {"vi":"4 ô","en":"4 squares","loi":{"vi":"Số này là phần ô trắng còn chừa lại sau cùng. Hãy cộng thử số ô đã tô với số này xem có đủ 11 ô không.","en":"This is how many blank squares remain at the end. Add it to the shaded squares to see if you reach 11."}}],
          {"vi":"Trong hình đã tô 6 ô. Để đạt 11/15 khay (tức 11 ô), cần gieo thêm 11 − 6 = 5 ô nữa.","en":"Six squares are already shaded. To reach 11/15 (11 squares), plant 11 − 6 = 5 more squares."},
          {"loai":"luoi","dong":["###..","###..","....."],"alt":{"vi":"Lưới 3 hàng, mỗi hàng 5 ô vuông (tổng 15 ô), có 6 ô đã tô màu và 9 ô trắng.","en":"A 3-by-5 grid of 15 equal squares with 6 shaded squares and 9 blank squares."}}),
        q("m4-fr-def-tt4", "m4-fractions", 0,
          {"vi":"Bảng ghi phần bánh lấy ra từ bốn chiếc bánh giống nhau, mỗi chiếc chia 9 phần bằng nhau. Khay nào lấy nhiều hơn 4/9 cái bánh nhưng chưa hết cả cái bánh?","en":"Four identical cakes are each cut into 9 equal slices. Which tray takes more than 4/9 of a cake but less than a whole cake?"},
          {"vi":"Khay B","en":"Tray B"},
          [{"vi":"Khay A","en":"Tray A","loi":{"vi":"Khay này chưa hết cả bánh nhưng tử số lại bé hơn 4. Hãy so sánh phân số ở khay này với 4/9.","en":"This is less than a whole cake, but its numerator is smaller than 4. Compare this fraction with 4/9."}},
            {"vi":"Khay C","en":"Tray C","loi":{"vi":"Khay này có tử số bằng mẫu số nên đã lấy hết cả chiếc bánh rồi. Hãy kiểm tra lại điều kiện thứ hai của đề.","en":"Here the numerator equals the denominator, which is the whole cake. Check the second condition again."}},
            {"vi":"Khay D","en":"Tray D","loi":{"vi":"Khay này bằng đúng 4/9 chứ chưa nhiều hơn 4/9. Hãy tìm phân số có tử số lớn hơn 4 nhưng bé hơn 9.","en":"This equals 4/9 rather than being more than 4/9. Look for a numerator larger than 4 and smaller than 9."}}],
          {"vi":"Cùng mẫu số 9, phân số lớn hơn 4/9 và bé hơn 1 (tức 9/9) phải có tử số lớn hơn 4 và bé hơn 9. Chỉ khay B (7/9) đạt cả hai điều kiện.","en":"With denominator 9, a fraction greater than 4/9 and less than 1 (9/9) needs a numerator between 4 and 9. Only Tray B (7/9) fits."},
          {"loai":"bang","cot":[{"vi":"Khay","en":"Tray"},{"vi":"Phần bánh","en":"Fraction"}],"hang":[["A","3/9"],["B","7/9"],["C","9/9"],["D","4/9"]],"alt":{"vi":"Bảng 4 khay bánh: A là 3/9; B là 7/9; C là 9/9; D là 4/9.","en":"Table of 4 trays: A 3/9, B 7/9, C 9/9, D 4/9."}}),
        q("m4-fr-rel-tt3", "m4-fractions", 3,
          {"vi":"Chia đều một số chiếc bánh như nhau cho 8 bạn, mỗi bạn nhận được lượng bánh chỉ bởi điểm M trên tia số. Hỏi lúc đầu có mấy chiếc bánh?","en":"Several identical cakes are shared equally among 8 friends, and point M on the number line shows each friend's share. How many cakes were there?"},
          {"vi":"5 chiếc bánh","en":"5 cakes"},
          [{"vi":"3 chiếc bánh","en":"3 cakes","loi":{"vi":"Số này đếm các khoảng từ M đến 1 thay vì từ 0 đến M. Hãy đếm lại số khoảng bằng nhau tính từ vạch 0 đến điểm M.","en":"This counts the spaces from M to 1 instead of from 0 to M. Count the equal steps starting at 0 up to M."}},
            {"vi":"8 chiếc bánh","en":"8 cakes","loi":{"vi":"Nếu có 8 chiếc bánh chia cho 8 bạn thì mỗi bạn được đúng 1 chiếc. Điểm M trên hình đang nằm trước hay đúng vạch 1?","en":"Eight cakes shared among 8 friends gives 1 whole cake each. Is point M before 1 or at 1?"}},
            {"vi":"6 chiếc bánh","en":"6 cakes","loi":{"vi":"Cách này đếm cả vạch 0 làm một phần. Hãy đếm số đoạn chia nhỏ giữa hai vạch liên tiếp bắt đầu từ 0 đến M.","en":"This counts the 0 mark as one step. Count the spaces between marks starting from 0 to M."}}],
          {"vi":"Đoạn từ 0 đến 1 chia làm 8 phần bằng nhau, điểm M ở vạch thứ 5 nên M chỉ 5/8. Vì 5 : 8 = 5/8 nên lúc đầu có 5 chiếc bánh.","en":"The segment from 0 to 1 has 8 equal parts, and M is at the 5th mark, showing 5/8. Since 5 ÷ 8 = 5/8, there were 5 cakes."},
          {"loai":"truc","tu":0,"den":1,"chia":8,"diem":[{"vach":5,"nhan":{"vi":"M","en":"M"}}],"alt":{"vi":"Tia số từ 0 đến 1 chia làm 8 phần bằng nhau, điểm M nằm ở vạch thứ 5 kể từ 0.","en":"A number line from 0 to 1 split into 8 equal parts, with point M at the 5th tick from 0."}}),
        q("m4-fr-rel-tt4", "m4-fractions", 1,
          {"vi":"Cô giáo chia đều 7 tờ giấy màu như nhau cho 9 bạn. Mai nói mỗi bạn được 9/7 tờ giấy vì lấy số lớn chia số bé. Lời của Mai đúng hay sai?","en":"A teacher shares 7 equal sheets of coloured paper among 9 students. Mai says each gets 9/7 of a sheet by putting the larger number on top. Is Mai right?"},
          {"vi":"Sai, vì 7 tờ chia 9 bạn nên mỗi bạn được 7/9 tờ","en":"False, because 7 sheets for 9 students gives 7/9 sheet each"},
          [{"vi":"Đúng, vì số lớn luôn đặt trên gạch ngang làm tử số","en":"True, because the larger number always goes on top","loi":{"vi":"Có 7 tờ giấy mà tới 9 bạn thì mỗi bạn được ít hơn hay nhiều hơn 1 tờ? Hãy thử vẽ 7 tờ giấy cắt ra để kiểm tra.","en":"With 7 sheets for 9 students, does each student get less or more than 1 sheet? Try sketching 7 sheets shared by 9."}},
            {"vi":"Sai, vì 7 bé hơn 9 nên không chia đều tờ giấy được","en":"False, because 7 is smaller than 9 so sheets cannot be shared","loi":{"vi":"Giấy màu có thể cắt thành các phần bằng nhau giống như cắt bánh. Hãy thử cắt mỗi tờ giấy thành 9 phần bằng nhau xem.","en":"Paper sheets can be cut into equal parts just like cakes. Try cutting each sheet into 9 equal strips."}},
            {"vi":"Sai, vì mỗi bạn chỉ nhận được đúng 1/9 tờ giấy màu","en":"False, because each student gets only 1/9 of a sheet","loi":{"vi":"1/9 tờ mới là phần chia từ 1 tờ giấy thôi. Ở đây cô giáo chia tất cả 7 tờ giấy cho 9 bạn.","en":"1/9 is the share from just 1 sheet. Here the teacher is sharing all 7 sheets among 9 students."}}],
          {"vi":"Chia 7 tờ cho 9 bạn ứng với phép chia 7 : 9 = 7/9. Số bị chia là tử số, số chia là mẫu số, nên lời của Mai sai.","en":"Sharing 7 sheets among 9 students is 7 ÷ 9 = 7/9. The dividend is the numerator and the divisor is the denominator, so Mai is wrong."}),
        q("m4-fr-apply-tt3", "m4-fractions", 1,
          {"vi":"Hộp bánh chia thành 9 miếng vuông bằng nhau; phần tô màu trong hình là số miếng bánh còn lại sau khi cả nhóm ăn. Cả nhóm đã ăn mấy phần hộp bánh?","en":"A cake box has 9 equal square pieces; the shaded part shows what is left after a group ate. What fraction of the box did they eat?"},
          {"vi":"5/9","en":"5/9"},
          [{"vi":"4/9","en":"4/9","loi":{"vi":"Phân số này chỉ phần bánh còn lại trong hộp chứ chưa phải phần đã ăn. Hãy đọc kĩ đề hỏi phần còn lại hay phần đã ăn.","en":"This fraction shows the cake still left rather than the part eaten. Re-read what the question asks for."}},
            {"vi":"5/4","en":"5/4","loi":{"vi":"Cách này dùng số miếng còn lại làm mẫu số. Hãy nhớ mẫu số phải đếm tất cả các miếng bằng nhau của cả hộp bánh.","en":"This uses the leftover pieces as the denominator. Remember the denominator counts all equal pieces in the whole box."}},
            {"vi":"4/5","en":"4/5","loi":{"vi":"Cách này lấy phần còn lại chia cho phần đã ăn. Hãy đếm tổng số miếng của cả hộp bánh để viết đúng mẫu số.","en":"This compares leftover pieces to eaten pieces. Count every piece in the entire box to find the right denominator."}}],
          {"vi":"Hộp bánh có 9 miếng bằng nhau, còn lại 4 miếng tô màu. Số miếng đã ăn là 9 − 4 = 5 miếng, chiếm 5/9 hộp bánh.","en":"The box has 9 equal pieces, with 4 shaded left. The group ate 9 − 4 = 5 pieces, which is 5/9 of the box."},
          {"loai":"luoi","dong":["###","#..","..."],"alt":{"vi":"Lưới 3 hàng, mỗi hàng 3 ô vuông (tổng 9 ô), có 4 ô tô màu và 5 ô trắng.","en":"A 3-by-3 grid of 9 equal squares with 4 shaded squares and 5 blank squares."}}),
        q("m4-fr-apply-tt4", "m4-fractions", 3,
          {"vi":"Hai dải ruy băng dài bằng nhau, đều chia thành 6 phần bằng nhau. Bình cắt dùng 5 phần, Chi cắt dùng 4 phần. Để phần còn lại của hai bạn bằng nhau, Chi cần cắt thêm mấy phần?","en":"Two equal ribbons are each divided into 6 equal parts. Binh uses 5 parts and Chi uses 4 parts. How many more parts must Chi cut so their leftovers match?"},
          {"vi":"1 phần","en":"1 part"},
          [{"vi":"2 phần","en":"2 parts","loi":{"vi":"Số này là toàn bộ phần còn lại của Chi. Nếu Chi cắt hết 2 phần này thì dải ruy băng của Chi sẽ không còn phần nào.","en":"This is all of Chi's remaining ribbon. Cutting 2 more parts would leave Chi with nothing at all."}},
            {"vi":"5 phần","en":"5 parts","loi":{"vi":"Số này là tổng số phần Bình đã cắt từ lúc đầu. Chi đã cắt sẵn 4 phần rồi, hãy xem Chi còn thiếu mấy phần để bằng Bình.","en":"This is Binh's total from the start. Chi has already cut 4 parts, so check how many more match Binh."}},
            {"vi":"4 phần","en":"4 parts","loi":{"vi":"Số này là số phần Chi đã cắt rồi. Nếu cắt thêm từng này thì vượt quá 6 phần của cả dải ruy băng.","en":"This is how many parts Chi already cut. Cutting that many more would exceed the 6 parts in the ribbon."}}],
          {"vi":"Bình còn lại 6 − 5 = 1 phần (1/6 dải), Chi còn lại 6 − 4 = 2 phần (2/6 dải). Chi cần cắt thêm 2 − 1 = 1 phần để còn lại bằng Bình.","en":"Binh has 6 − 5 = 1 part (1/6) left and Chi has 6 − 4 = 2 parts (2/6) left. Chi needs to cut 2 − 1 = 1 more part."})
      ]
    },
    {
      id: "toan4-hb-bieu-thuc-nhan-chia", title: {"vi":"Toán 4 · Hai bước: biểu thức, nhân và chia","en":"Maths 4 · Two steps: expressions, multiplying and dividing"}, goal: GOAL,
      levels: [
        lv("m4-ex-val", "Tính giá trị biểu thức chứa chữ", "Evaluating expressions"),
        lv("m4-ex-form", "Lập công thức bằng chữ", "Writing formulas"),
        lv("m4-ex-apply", "Dùng biểu thức trong đời sống", "Using expressions"),
        lv("m4-x2-method", "Tách số và đặt tính nhân", "Splitting and column multiplication"),
        lv("m4-x2-apply", "Ước lượng và dùng phép nhân", "Estimating and using multiplication"),
        lv("m4-d2-trial", "Thử thương rồi chỉnh lại", "Trying and adjusting a quotient"),
        lv("m4-d2-apply", "Chia, thử lại và vận dụng", "Dividing, checking and applying")
      ],
      questions: [
        q("m4-ex-val-tt3", "m4-expressions", 0,
          {"vi":"Với biểu thức 35 − a × 4, khi thay a bằng một số tự nhiên thì giá trị biểu thức bằng 11. Hỏi a bằng bao nhiêu?","en":"When a natural number is substituted for a in 35 − a × 4, the value is 11. What is a?"},
          {"vi":"6","en":"6"},
          [{"vi":"24","en":"24","loi":{"vi":"Số này là giá trị của cả tích a × 4 chứ chưa phải chữ a. Hãy thay thử a = 24 vào biểu thức để kiểm tra.","en":"This is the value of a × 4 rather than a itself. Try substituting a = 24 into the expression to check."}},
            {"vi":"7","en":"7","loi":{"vi":"Hãy thay thử a = 7 vào 35 − a × 4 (nhớ nhân trước, trừ sau) xem kết quả có bằng 11 không.","en":"Try plugging a = 7 into 35 − a × 4 (multiply first, then subtract) to see if you get 11."}},
            {"vi":"11","en":"11","loi":{"vi":"Số này là kết quả cuối của biểu thức chứ không phải giá trị của a. Hãy thay thử a = 11 vào a × 4 để xem.","en":"This is the final value of the expression, not a. Try plugging a = 11 into a × 4 to test."}}],
          {"vi":"Để 35 − a × 4 = 11 thì a × 4 = 35 − 11 = 24, suy ra a = 24 : 4 = 6.","en":"For 35 − a × 4 = 11, we need a × 4 = 35 − 11 = 24, so a = 24 ÷ 4 = 6."}),
        q("m4-ex-val-tt4", "m4-expressions", 2,
          {"vi":"Bảng ghi bốn cặp số a và b. Cặp nào làm cho biểu thức a + b × 3 có giá trị vừa lớn hơn 30 vừa bé hơn 40?","en":"The table lists four pairs of numbers a and b. Which pair makes the expression a + b × 3 greater than 30 and less than 40?"},
          {"vi":"Cặp C2","en":"Pair C2"},
          [{"vi":"Cặp C1","en":"Pair C1","loi":{"vi":"Thay cặp này vào a + b × 3 sẽ được đúng 30, chưa lớn hơn 30. Hãy kiểm tra lại điều kiện thứ nhất của đề.","en":"Plugging this pair into a + b × 3 gives exactly 30, not greater than 30. Check the first condition."}},
            {"vi":"Cặp C3","en":"Pair C3","loi":{"vi":"Thay cặp này vào biểu thức (nhân trước, cộng sau) sẽ ra số vượt quá 40. Hãy tính lại giá trị của cặp này.","en":"Plugging this pair in (multiply before adding) goes over 40. Recalculate the value for this pair."}},
            {"vi":"Cặp C4","en":"Pair C4","loi":{"vi":"Cách này tính cộng trước rồi mới nhân 3. Biểu thức a + b × 3 không có ngoặc nên hãy tính lại theo đúng thứ tự.","en":"This adds before multiplying by 3. There are no brackets in a + b × 3, so recalculate in the right order."}}],
          {"vi":"Tính nhân trước, cộng sau: C2 cho 15 + 7 × 3 = 15 + 21 = 36, vừa lớn hơn 30 vừa bé hơn 40.","en":"Multiplying before adding, C2 gives 15 + 7 × 3 = 15 + 21 = 36, which is between 30 and 40."},
          {"loai":"bang","cot":[{"vi":"Cặp","en":"Pair"},{"vi":"a","en":"a"},{"vi":"b","en":"b"}],"hang":[["C1","12","6"],["C2","15","7"],["C3","14","9"],["C4","8","5"]],"alt":{"vi":"Bảng 4 cặp số a, b: C1 là 12 và 6; C2 là 15 và 7; C3 là 14 và 9; C4 là 8 và 5.","en":"Table of 4 pairs a, b: C1 12, 6; C2 15, 7; C3 14, 9; C4 8, 5."}}),
        q("m4-ex-form-tt3", "m4-expressions", 2,
          {"vi":"Một khung ảnh hình chữ nhật có chu vi 54 cm và chiều dài a = 16 cm. Chiều rộng b của khung ảnh dài bao nhiêu xăng-ti-mét?","en":"A rectangular picture frame has a perimeter of 54 cm and length a = 16 cm. What is its width b in centimetres?"},
          {"vi":"11 cm","en":"11 cm"},
          [{"vi":"38 cm","en":"38 cm","loi":{"vi":"Cách này trừ chiều dài khỏi cả chu vi. Hãy thử thay a = 16 và b = 38 vào công thức chu vi xem có ra 54 cm không.","en":"This subtracts the length from the full perimeter. Try a = 16 and b = 38 in the perimeter formula to check."}},
            {"vi":"27 cm","en":"27 cm","loi":{"vi":"Số này là tổng chiều dài và chiều rộng (nửa chu vi) chứ chưa phải riêng chiều rộng b. Hãy thử thay vào công thức chu vi.","en":"This is length plus width (half the perimeter), not width b alone. Test it in the perimeter formula."}},
            {"vi":"19 cm","en":"19 cm","loi":{"vi":"Nếu chiều rộng là 19 cm thì dài hơn cả chiều dài 16 cm. Hãy tính thử chu vi với hai cạnh này xem có ra 54 cm không.","en":"A width of 19 cm exceeds the 16 cm length. Test the perimeter with these two sides against 54 cm."}}],
          {"vi":"Nửa chu vi khung ảnh là 54 : 2 = 27 cm. Chiều rộng b = 27 − 16 = 11 cm.","en":"Half the perimeter is 54 ÷ 2 = 27 cm. The width is b = 27 − 16 = 11 cm."}),
        q("m4-ex-form-tt4", "m4-expressions", 0,
          {"vi":"Để tính chu vi hình chữ nhật dài a = 19 cm, rộng b = 8 cm, bạn Quân làm theo sơ đồ dưới. Bạn Quân sai ở bước nào?","en":"To find the perimeter of a rectangle with length a = 19 cm and width b = 8 cm, Quan follows the steps below. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy vẽ hình chữ nhật 19 cm và 8 cm, cộng đủ bốn cạnh rồi so từng ô trong sơ đồ từ đầu đến cuối.","en":"Sketch a 19 cm by 8 cm rectangle, add all four sides, and check every box in the diagram from the start."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy kiểm tra lại cả công thức ban đầu lẫn phép tính cuối bằng cách cộng bốn cạnh 19 + 8 + 19 + 8.","en":"Check both the starting formula and the final calculation by adding all four sides: 19 + 8 + 19 + 8."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Hãy cộng bốn cạnh của hình chữ nhật 19 cm và 8 cm rồi so với kết quả 35 cm trong sơ đồ.","en":"Add all four sides of the 19 cm by 8 cm rectangle and compare with 35 cm in the diagram."}}],
          {"vi":"Công thức chu vi hình chữ nhật phải có dấu ngoặc: P = (a + b) × 2 = (19 + 8) × 2 = 54 cm. Bạn Quân viết thiếu ngoặc ngay từ bước 1.","en":"The perimeter formula needs brackets: P = (a + b) × 2 = (19 + 8) × 2 = 54 cm. Quan left out the brackets at step 1."},
          {"loai":"day","o":[{"vi":"B1: Công thức a + b×2","en":"S1: Formula a + b×2"},{"vi":"B2: Thay số 19 + 8×2","en":"S2: Plug in 19 + 8×2"},{"vi":"B3: Nhân trước được 35 cm","en":"S3: Multiply first → 35 cm"}],"alt":{"vi":"Sơ đồ ba bước: B1 viết P = a + b × 2; B2 thay 19 + 8 × 2; B3 tính nhân trước được 35 cm.","en":"A 3-step flowchart: S1 write P = a + b × 2; S2 plug in 19 + 8 × 2; S3 multiply first to get 35 cm."}}),
        q("m4-ex-apply-tt3", "m4-expressions", 3,
          {"vi":"Tổng độ dài ba chặng đường chạy được viết là 280 + c + 340 (m) như hình. Biết cả đường chạy dài 950 m, chặng c dài bao nhiêu mét?","en":"The total length of a three-part running track is 280 + c + 340 (m) as shown. If the whole track is 950 m, how long is section c?"},
          {"vi":"330 m","en":"330 m"},
          [{"vi":"620 m","en":"620 m","loi":{"vi":"Số này là tổng hai chặng đã biết chứ chưa phải chặng c. Hãy thử thay c = 620 vào 280 + c + 340 xem có ra 950 không.","en":"This is the sum of the two known sections, not c. Try c = 620 in 280 + c + 340 to check."}},
            {"vi":"670 m","en":"670 m","loi":{"vi":"Cách này mới bớt đi chặng đầu 280 m mà quên chặng cuối 340 m. Hãy cộng lại cả ba chặng để kiểm tra.","en":"This only removes the first 280 m section and forgets the 340 m section. Add all three sections to check."}},
            {"vi":"610 m","en":"610 m","loi":{"vi":"Cách này mới bớt đi chặng cuối 340 m mà quên chặng đầu 280 m. Hãy thử cộng cả ba chặng với c = 610.","en":"This only removes the 340 m section and forgets the 280 m section. Try adding all three with c = 610."}}],
          {"vi":"Tổng hai chặng đã biết là 280 + 340 = 620 m. Chặng c dài 950 − 620 = 330 m.","en":"The two known sections total 280 + 340 = 620 m. Section c is 950 − 620 = 330 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường chạy","en":"Track"},"chang":[{"vi":"280 m","en":"280 m"},{"vi":"c = ?","en":"c = ?"},{"vi":"340 m","en":"340 m"}]}],"alt":{"vi":"Đường chạy gồm 3 chặng nối tiếp nhau: 280 m, chặng c ghi dấu chấm hỏi và 340 m.","en":"A running track with 3 consecutive sections: 280 m, c = ?, and 340 m."}}),
        q("m4-ex-apply-tt4", "m4-expressions", 1,
          {"vi":"Vé xem múa rối: người lớn 50 nghìn đồng, trẻ em 30 nghìn đồng. Nhóm có 1 người lớn và n trẻ em, tổng tiền là 50 + n × 30 (nghìn đồng). Với 200 nghìn đồng, có thể có nhiều nhất mấy trẻ em?","en":"Puppet show tickets cost 50 thousand dong per adult and 30 thousand dong per child. For 1 adult and n children, total cost is 50 + n × 30 thousand dong. With 200 thousand dong, at most how many children can go?"},
          {"vi":"5 trẻ em","en":"5 children"},
          [{"vi":"6 trẻ em","en":"6 children","loi":{"vi":"Hãy thay thử n = 6 vào 50 + n × 30 xem tổng tiền vé có vượt quá 200 nghìn đồng không.","en":"Try plugging n = 6 into 50 + n × 30 to see if the total exceeds 200 thousand dong."}},
            {"vi":"4 trẻ em","en":"4 children","loi":{"vi":"Với 4 trẻ em tổng tiền mới hết 170 nghìn đồng, vẫn còn dư đủ tiền mua thêm vé trẻ em nữa.","en":"Four children cost only 170 thousand dong, leaving enough money for another child's ticket."}},
            {"vi":"3 trẻ em","en":"3 children","loi":{"vi":"Cách này tính tiền vé trẻ em theo giá 50 nghìn đồng của người lớn. Hãy thay thử n = 3 vào biểu thức để xem còn dư bao nhiêu.","en":"This uses the 50 thousand adult price for children. Plug n = 3 into the expression to see how much is left."}}],
          {"vi":"Trừ vé 1 người lớn còn 200 − 50 = 150 nghìn đồng. Mua được nhiều nhất 150 : 30 = 5 vé trẻ em.","en":"After 1 adult ticket, 200 − 50 = 150 thousand dong remain, which buys at most 150 ÷ 30 = 5 child tickets."}),
        q("m4-x2-method-tt3", "m4-multiply-2digit", 1,
          {"vi":"Khi đặt tính nhân một số tự nhiên với 24, bạn An tính được tích riêng thứ nhất (nhân với 4) là 148. Kết quả đúng của phép nhân đó là bao nhiêu?","en":"When multiplying a natural number by 24, An gets 148 for the first partial product (times 4). What is the final product?"},
          {"vi":"888","en":"888"},
          [{"vi":"222","en":"222","loi":{"vi":"Cách này quên lùi tích riêng thứ hai sang trái một cột. Hãy ước lượng xem một số gần 40 nhân với 24 ra khoảng bao nhiêu.","en":"This forgets to shift the second partial product one column left. Estimate roughly what a number near 40 times 24 should be."}},
            {"vi":"740","en":"740","loi":{"vi":"Số này mới là tích riêng thứ hai (nhân với 2 chục), chưa cộng tích riêng thứ nhất 148.","en":"This is only the second partial product (times 20), before adding the first partial product 148."}},
            {"vi":"444","en":"444","loi":{"vi":"Hãy tìm lại thừa số ban đầu từ tích riêng thứ nhất 148, rồi nhân thừa số đó với 20 và cộng lại.","en":"Find the original factor from the first partial product 148, then multiply it by 20 and combine."}}],
          {"vi":"Thừa số thứ nhất là 148 : 4 = 37. Tích riêng thứ hai là 37 × 20 = 740. Kết quả là 148 + 740 = 888.","en":"The first factor is 148 ÷ 4 = 37. The second partial product is 37 × 20 = 740, so the product is 148 + 740 = 888."}),
        q("m4-x2-method-tt4", "m4-multiply-2digit", 3,
          {"vi":"Để tính 38 × 25 bằng cách tách số, bạn Dũng làm theo sơ đồ dưới. Bạn Dũng sai ở bước nào?","en":"To compute 38 × 25 by splitting, Dung follows the steps below. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy ước lượng 40 × 25 = 1 000, rồi đặt tính lại từng phép nhân nhỏ trong sơ đồ để kiểm tra.","en":"Estimate 40 × 25 = 1 000, then carefully rework each smaller multiplication in the diagram."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy tính lại từng tích riêng có nhớ trên giấy nháp rồi đối chiếu với kết quả của từng ô trong sơ đồ.","en":"Rework each partial product with carrying on rough paper and compare with every box in the diagram."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Nếu cộng hai kết quả ở sơ đồ chỉ được 850, khá xa ước lượng 40 × 25 = 1 000. Hãy kiểm tra lại từng phép nhân.","en":"Adding the diagram's two results gives only 850, far from 40 × 25 = 1 000. Recheck each multiplication."}}],
          {"vi":"Tách 25 thành 20 và 5, và 38 × 5 = 190 đều đúng. Nhưng 38 × 20 = 760 (quên nhớ 1 nên ra 660). Bước 3 sai.","en":"Splitting 25 into 20 and 5 and computing 38 × 5 = 190 are right, but 38 × 20 = 760, not 660. Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Tách 25 thành 20 và 5","en":"S1: Split 25 into 20 and 5"},{"vi":"B2: Tính 38 × 5 = 190","en":"S2: Compute 38 × 5 = 190"},{"vi":"B3: Tính 38 × 20 = 660","en":"S3: Compute 38 × 20 = 660"}],"alt":{"vi":"Sơ đồ ba bước: B1 tách 25 thành 20 và 5; B2 tính 38 × 5 = 190; B3 tính 38 × 20 = 660.","en":"A 3-step flowchart: S1 split 25 into 20 and 5; S2 compute 38 × 5 = 190; S3 compute 38 × 20 = 660."}}),
        q("m4-x2-apply-tt3", "m4-multiply-2digit", 0,
          {"vi":"Một phòng chiếu phim có 24 hàng ghế, mỗi hàng 18 ghế. Khi một đoàn học sinh ngồi vào, phòng vẫn còn trống đúng 47 ghế. Đoàn học sinh có bao nhiêu bạn?","en":"A theatre has 24 rows of 18 seats each. After a student group is seated, 47 seats remain empty. How many students are in the group?"},
          {"vi":"385 bạn","en":"385 students"},
          [{"vi":"432 bạn","en":"432 students","loi":{"vi":"Số này là tổng tất cả ghế trong phòng chiếu, chưa trừ 47 ghế còn trống.","en":"This is the total number of seats in the theatre, before removing the 47 empty seats."}},
            {"vi":"479 bạn","en":"479 students","loi":{"vi":"Số bạn lớn hơn cả số ghế trong phòng. Khi vẫn còn 47 ghế trống thì số bạn phải ít hơn tổng số ghế.","en":"This is more than the total seats available. With 47 empty seats, there must be fewer students than seats."}},
            {"vi":"169 bạn","en":"169 students","loi":{"vi":"Hãy ước lượng 20 × 20 = 400 ghế để kiểm tra lại phép nhân 24 × 18 xem tích riêng thứ hai đã lùi cột chưa.","en":"Estimate 20 × 20 = 400 seats and recheck 24 × 18 to see if the second partial product was shifted."}}],
          {"vi":"Phòng có 24 × 18 = 432 ghế. Vì còn trống 47 ghế nên số học sinh là 432 − 47 = 385 bạn.","en":"The theatre has 24 × 18 = 432 seats. With 47 empty, there are 432 − 47 = 385 students."}),
        q("m4-x2-apply-tt4", "m4-multiply-2digit", 2,
          {"vi":"Trường cần đặt từ 650 đến 720 hộp sữa cho ngày hội. Dựa vào bảng bốn gói đặt hàng, gói nào có tổng số hộp nằm đúng trong khoảng đó?","en":"A school needs between 650 and 720 milk cartons for a fair. Based on the four order packs below, which pack falls within that range?"},
          {"vi":"Gói G2","en":"Pack G2"},
          [{"vi":"Gói G1","en":"Pack G1","loi":{"vi":"Đặt tính lại 26 × 24 sẽ thấy tổng số hộp vẫn còn thiếu so với mức tối thiểu 650 hộp.","en":"Recalculate 26 × 24 to see that the total still falls short of the 650-carton minimum."}},
            {"vi":"Gói G3","en":"Pack G3","loi":{"vi":"Hãy ước lượng 30 × 24 = 720; với 32 thùng thì tổng số hộp sẽ vượt quá mức 720 hộp.","en":"Estimate 30 × 24 = 720; with 32 boxes, the total goes above the 720-carton limit."}},
            {"vi":"Gói G4","en":"Pack G4","loi":{"vi":"Nhẩm nhanh 21 × 30 thấy kết quả vẫn bé hơn 650 hộp. Hãy kiểm tra lại từng gói trong bảng.","en":"A quick calculation of 21 × 30 shows it is still below 650 cartons. Check the other packs in the table."}}],
          {"vi":"G1 có 624 hộp, G2 có 28 × 25 = 700 hộp, G3 có 768 hộp, G4 có 630 hộp. Chỉ G2 nằm từ 650 đến 720 hộp.","en":"G1 has 624, G2 has 28 × 25 = 700, G3 has 768, and G4 has 630 cartons. Only G2 is between 650 and 720."},
          {"loai":"bang","cot":[{"vi":"Gói","en":"Pack"},{"vi":"Thùng","en":"Boxes"},{"vi":"Mỗi thùng","en":"Per box"}],"hang":[["G1","26","24"],["G2","28","25"],["G3","32","24"],["G4","21","30"]],"alt":{"vi":"Bảng 4 gói sữa: G1 26 thùng mỗi thùng 24 hộp; G2 28 thùng 25 hộp; G3 32 thùng 24 hộp; G4 21 thùng 30 hộp.","en":"Table of 4 milk packs: G1 26 boxes of 24; G2 28 boxes of 25; G3 32 boxes of 24; G4 21 boxes of 30."}}),
        q("m4-d2-trial-tt3", "m4-divide-2digit", 2,
          {"vi":"Khi chia một số tự nhiên cho 34, bạn Lan được thương là 16 và số dư lớn nhất có thể. Số bị chia là số nào?","en":"When dividing a natural number by 34, Lan gets a quotient of 16 and the largest possible remainder. What is the dividend?"},
          {"vi":"577","en":"577"},
          [{"vi":"544","en":"544","loi":{"vi":"Số này chia hết cho 34 nên số dư bằng 0. Đề cho phép chia có số dư lớn nhất có thể.","en":"This divides evenly by 34 with remainder 0, whereas the problem asks for the largest possible remainder."}},
            {"vi":"578","en":"578","loi":{"vi":"Số dư luôn phải bé hơn số chia 34. Nếu chia 578 cho 34 thì thương sẽ tăng lên 17 và chia hết.","en":"The remainder must be smaller than the divisor 34. Dividing 578 by 34 gives quotient 17 with no remainder."}},
            {"vi":"560","en":"560","loi":{"vi":"Cách này lấy số dư bằng thương 16. Với số chia 34, số dư lớn nhất có thể còn lớn hơn 16 nhiều.","en":"This uses the quotient 16 as the remainder. For divisor 34, the largest possible remainder is much bigger."}}],
          {"vi":"Số dư lớn nhất khi chia cho 34 là 33. Số bị chia là 16 × 34 + 33 = 544 + 33 = 577.","en":"The largest remainder when dividing by 34 is 33. The dividend is 16 × 34 + 33 = 544 + 33 = 577."}),
        q("m4-d2-trial-tt4", "m4-divide-2digit", 0,
          {"vi":"Khi chia 285 : 37, bạn Hải thực hiện theo sơ đồ dưới. Bạn Hải sai ở bước nào?","en":"To divide 285 ÷ 37, Hai follows the steps below. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy nhân thử 37 với 7 và với 8 rồi so sánh từng tích với 285 để kiểm tra lại toàn bộ sơ đồ.","en":"Multiply 37 by 7 and by 8, then compare both products with 285 to test every step."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy đặt tính lại 37 × 7 và thử cả 37 × 8 trên nháp để xem thương nào phù hợp với 285.","en":"Rework 37 × 7 and test 37 × 8 on paper to see which quotient fits 285."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Hãy nhân thử 37 với thương cuối cùng trong sơ đồ xem kết quả có vượt quá 285 không.","en":"Multiply 37 by the final quotient in the diagram to see if the product exceeds 285."}}],
          {"vi":"Làm tròn 37 thành 40 và thử 7 được 37 × 7 = 259, dư 26 (bé hơn 37) là đã đúng. Không được tăng lên 8 vì 37 × 8 = 296 vượt 285. Bước 3 sai.","en":"Rounding 37 to 40 and testing 7 gives 37 × 7 = 259, remainder 26 (less than 37), which is already right. Raising to 8 gives 296. Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Làm tròn 37 thành 40","en":"S1: Round 37 to 40"},{"vi":"B2: Thử thương 7 được 259","en":"S2: Test quotient 7 → 259"},{"vi":"B3: Dư 26, tăng thương lên 8","en":"S3: Remainder 26, raise to 8"}],"alt":{"vi":"Sơ đồ ba bước: B1 làm tròn 37 thành 40; B2 thử thương 7 được 259; B3 dư 26, tăng thương lên 8.","en":"A 3-step flowchart: S1 round 37 to 40; S2 test quotient 7 to get 259; S3 remainder 26, raise to 8."}}),
        q("m4-d2-apply-tt3", "m4-divide-2digit", 3,
          {"vi":"Biểu đồ cột ghi số bút chì xưởng làm trong ba ngày. Xưởng xếp tất cả vào các hộp, mỗi hộp 24 chiếc. Cần ít nhất mấy hộp để đựng hết số bút?","en":"The bar chart shows pencils made over three days. All pencils are packed into boxes of 24. What is the fewest boxes needed to hold every pencil?"},
          {"vi":"27 hộp","en":"27 boxes"},
          [{"vi":"26 hộp","en":"26 boxes","loi":{"vi":"Hãy nhân thử 26 với 24 xem đã đủ chỗ cho cả 630 chiếc bút chưa hay vẫn còn dư bút ở ngoài.","en":"Multiply 26 by 24 to see if all 630 pencils fit or if some are left unpacked."}},
            {"vi":"28 hộp","en":"28 boxes","loi":{"vi":"Số hộp này có đựng hết nhưng chưa phải ít nhất. Hãy thử với số hộp ít hơn 1 hộp xem có vừa hết 630 chiếc không.","en":"This holds all pencils, but it is not the fewest. Test one box fewer against 630 pencils."}},
            {"vi":"25 hộp","en":"25 boxes","loi":{"vi":"25 hộp chỉ đựng được 25 × 24 = 600 chiếc, vẫn còn thiếu hộp cho số bút còn lại.","en":"25 boxes hold only 25 × 24 = 600 pencils, leaving some pencils without a box."}}],
          {"vi":"Tổng số bút là 180 + 240 + 210 = 630 chiếc. Ta có 630 : 24 = 26 (dư 6), nên cần thêm 1 hộp cho 6 chiếc dư: 26 + 1 = 27 hộp.","en":"Total pencils: 180 + 240 + 210 = 630. Since 630 ÷ 24 = 26 remainder 6, one extra box is needed: 26 + 1 = 27 boxes."},
          {"loai":"cot","donVi":{"vi":"chiếc","en":"pencils"},"vach":30,"cot":[{"so":180,"nhan":{"vi":"Thứ 2","en":"Mon"}},{"so":240,"nhan":{"vi":"Thứ 3","en":"Tue"}},{"so":210,"nhan":{"vi":"Thứ 4","en":"Wed"}}],"alt":{"vi":"Biểu đồ cột số bút chì ba ngày: Thứ 2 là 180 chiếc, Thứ 3 là 240 chiếc, Thứ 4 là 210 chiếc.","en":"Bar chart of pencils made: Mon 180, Tue 240, Wed 210."}}),
        q("m4-d2-apply-tt4", "m4-divide-2digit", 1,
          {"vi":"Xưởng đóng 920 quyển vở vào các thùng, mỗi thùng đúng 28 quyển. Vì 920 : 28 = 32 (dư 24), Nga nói đóng được 33 thùng đầy. Lời của Nga đúng hay sai?","en":"A workshop packs 920 notebooks into boxes of 28. Since 920 ÷ 28 = 32 remainder 24, Nga says they fill 33 full boxes. Is Nga right?"},
          {"vi":"Sai, chỉ đóng được 32 thùng đầy và lẻ 24 quyển","en":"False, only 32 full boxes are filled with 24 left over"},
          [{"vi":"Đúng, vì 24 quyển dư đóng thêm thành thùng thứ 33","en":"True, because the 24 extra notebooks form a 33rd box","loi":{"vi":"Thùng thứ 33 chỉ có 24 quyển chứ chưa đủ 28 quyển. Đề đang hỏi số thùng đầy hay số thùng để chở hết?","en":"The 33rd box has only 24 notebooks, short of 28. Does the question ask for full boxes or boxes to carry all?"}},
            {"vi":"Sai, vì phép chia có dư nên không đóng được thùng đầy","en":"False, because a remainder means no box can be full","loi":{"vi":"Thương là 32 cho biết đã đóng vừa khít 32 thùng, mỗi thùng đủ 28 quyển; chỉ còn 24 quyển lẻ.","en":"The quotient 32 means 32 boxes are completely full with 28 each, leaving only 24 extra."}},
            {"vi":"Đúng, vì 24 quyển hơn nửa thùng nên tính là thùng đầy","en":"True, because 24 is over half a box so it counts as full","loi":{"vi":"Một thùng đầy phải đủ đúng 28 quyển. Hãy thử tính 33 × 28 xem cần bao nhiêu quyển mới đủ 33 thùng đầy.","en":"A full box must hold all 28 notebooks. Multiply 33 × 28 to see how many notebooks 33 full boxes need."}}],
          {"vi":"Để có 33 thùng đầy cần 33 × 28 = 924 quyển, mà xưởng chỉ có 920 quyển. Vậy chỉ đóng được 32 thùng đầy, lẻ 24 quyển; lời Nga sai.","en":"33 full boxes require 33 × 28 = 924 notebooks, but there are only 920. Only 32 full boxes are filled, so Nga is wrong."})
      ]
    },
    {
      id: "toan4-hb-tong-hieu-trung-binh", title: {"vi":"Toán 4 · Hai bước: tổng và hiệu, trung bình, dây cờ","en":"Maths 4 · Two steps: sum and difference, averages, flag strings"}, goal: GOAL,
      levels: [
        lv("m4-sd-find", "Tìm hai số khi biết tổng và hiệu", "Finding two numbers from sum and difference"),
        lv("m4-sd-spot", "Nhận ra dạng tổng – hiệu", "Spotting sum-and-difference problems"),
        lv("m4-av-find", "Tìm số trung bình cộng", "Finding the mean"),
        lv("m4-av-apply", "Dùng số trung bình cộng", "Using the mean"),
        lv("m4-fg-gaps", "Đếm khoảng hở giữa các lá cờ", "Counting gaps between flags"),
        lv("m4-fg-length", "Tính chiều dài dây cờ", "Finding the rope length")
      ],
      questions: [
        q("m4-sd-find-tt3", "m4-sum-difference", 1,
          {"vi":"Biểu đồ cột ghi tổng số cây hai lớp 4A và 4B trồng trong ba tuần. Biết lớp 4A trồng nhiều hơn lớp 4B là 14 cây. Lớp 4B trồng được bao nhiêu cây?","en":"The bar chart shows the total trees planted by classes 4A and 4B over three weeks. Class 4A planted 14 more trees than 4B. How many trees did 4B plant?"},
          {"vi":"33 cây","en":"33 trees"},
          [{"vi":"47 cây","en":"47 trees","loi":{"vi":"Số này là số cây của lớp trồng nhiều hơn. Hãy đọc lại đề hỏi lớp 4A hay lớp 4B rồi thử lại tổng và hiệu.","en":"This is the class that planted more trees. Re-read which class is asked and check the sum and difference."}},
            {"vi":"66 cây","en":"66 trees","loi":{"vi":"Số này là hai lần số cây của lớp 4B. Nếu 4B có 66 cây thì 4A có 80 cây, tổng sẽ vượt xa số cây trên biểu đồ.","en":"This is twice class 4B's count. If 4B had 66 trees, 4A would have 80, far above the chart's total."}},
            {"vi":"40 cây","en":"40 trees","loi":{"vi":"Số này là kết quả khi chia đều tổng số cây cho hai lớp mà quên lớp 4A trồng nhiều hơn 14 cây.","en":"This splits the total equally between both classes, ignoring that 4A planted 14 more trees."}}],
          {"vi":"Tổng số cây cả ba tuần là 25 + 35 + 20 = 80 cây. Lớp 4B là số bé: (80 − 14) : 2 = 33 cây.","en":"The three-week total is 25 + 35 + 20 = 80 trees. Class 4B is the smaller number: (80 − 14) ÷ 2 = 33 trees."},
          {"loai":"cot","donVi":{"vi":"cây","en":"trees"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Tuần 1","en":"Week 1"}},{"so":35,"nhan":{"vi":"Tuần 2","en":"Week 2"}},{"so":20,"nhan":{"vi":"Tuần 3","en":"Week 3"}}],"alt":{"vi":"Biểu đồ cột số cây trồng trong ba tuần: Tuần 1 là 25 cây, Tuần 2 là 35 cây, Tuần 3 là 20 cây.","en":"Bar chart of trees planted: Week 1 has 25, Week 2 has 35, Week 3 has 20."}}),
        q("m4-sd-find-tt4", "m4-sum-difference", 3,
          {"vi":"Hai sọt có tất cả 76 quả xoài, sọt một hơn sọt hai 12 quả. Lan nhẩm: «76 : 2 = 38, rồi 38 + 12 = 50 quả ở sọt một». Cách nhẩm của Lan đúng hay sai?","en":"Two baskets hold 76 mangoes total, and the first has 12 more than the second. Lan calculates: '76 ÷ 2 = 38, then 38 + 12 = 50 in the first.' Is Lan right?"},
          {"vi":"Sai, vì khi đó hai sọt sẽ hơn nhau 24 quả","en":"False, because then the baskets would differ by 24 mangoes"},
          [{"vi":"Đúng, vì sọt một nhiều hơn nên lấy nửa tổng cộng 12","en":"True, because the larger basket is half the sum plus 12","loi":{"vi":"Hãy thử tính số xoài ở sọt hai khi sọt một có 50 quả, rồi lấy hai số trừ nhau xem hiệu có đúng 12 quả không.","en":"Find the second basket if the first has 50 mangoes, then subtract to check if the difference is 12."}},
            {"vi":"Sai, vì tổng số xoài hai sọt lúc đó không bằng 76","en":"False, because the two baskets would not sum to 76","loi":{"vi":"Với sọt một 50 quả và sọt hai 26 quả thì tổng vẫn bằng 76. Hãy kiểm tra lại xem hiệu của chúng là bao nhiêu.","en":"With 50 and 26 mangoes, the sum is still 76. Check what the difference between them is instead."}},
            {"vi":"Sai, vì phải lấy 76 cộng 12 rồi không cần chia 2","en":"False, because you should add 76 and 12 without dividing by 2","loi":{"vi":"Nếu không chia 2 thì sọt một có tới 88 quả, nhiều hơn cả tổng số xoài của hai sọt.","en":"Without dividing by 2, one basket would have 88 mangoes, more than both baskets combined."}}],
          {"vi":"Nếu sọt một có 50 quả thì sọt hai có 76 − 50 = 26 quả, hiệu là 50 − 26 = 24 quả (gấp đôi 12). Đúng phải là (76 + 12) : 2 = 44 quả.","en":"If the first has 50, the second has 76 − 50 = 26, a difference of 24 (double 12). The right count is (76 + 12) ÷ 2 = 44."}),
        q("m4-sd-spot-tt3", "m4-sum-difference", 0,
          {"vi":"Hai bể nước có tất cả 124 lít. Nếu rót 10 lít từ bể lớn sang bể nhỏ thì hai bể có lượng nước bằng nhau. Lúc đầu bể nhỏ có bao nhiêu lít nước?","en":"Two water tanks hold 124 litres in total. Pouring 10 litres from the larger tank into the smaller makes them equal. How many litres were in the smaller tank at first?"},
          {"vi":"52 lít","en":"52 litres"},
          [{"vi":"72 lít","en":"72 litres","loi":{"vi":"Số này là lượng nước của bể lớn lúc đầu. Hãy đọc lại xem đề hỏi bể lớn hay bể nhỏ rồi thử rót 10 lít.","en":"This is the larger tank's starting amount. Re-read which tank is asked and test pouring 10 litres."}},
            {"vi":"62 lít","en":"62 litres","loi":{"vi":"Số này là lượng nước của mỗi bể sau khi đã rót cho bằng nhau, chưa phải lượng nước của bể nhỏ lúc đầu.","en":"This is each tank's volume after equalising, not what the smaller tank held at the start."}},
            {"vi":"57 lít","en":"57 litres","loi":{"vi":"Cách này coi hiệu lúc đầu là 10 lít. Với 57 lít và 67 lít, thử rót 10 lít sang xem hai bể có bằng nhau không.","en":"This treats the starting difference as 10 litres. With 57 and 67 litres, test pouring 10 litres to see if they match."}}],
          {"vi":"Rót 10 lít từ bể lớn sang bể nhỏ thì bằng nhau nên hiệu lúc đầu là 2 × 10 = 20 lít. Bể nhỏ có (124 − 20) : 2 = 52 lít.","en":"Pouring 10 litres equalises them, so the initial difference is 2 × 10 = 20 litres. The smaller tank had (124 − 20) ÷ 2 = 52 litres."}),
        q("m4-sd-spot-tt4", "m4-sum-difference", 2,
          {"vi":"Biểu đồ tranh ghi số thùng cam ở hai kho. Nếu chuyển 15 thùng từ Kho A sang Kho B thì lúc sau kho nào nhiều hơn và nhiều hơn mấy thùng?","en":"The pictograph shows orange crates in two warehouses. If 15 crates move from Warehouse A to Warehouse B, which warehouse has more and by how many?"},
          {"vi":"Kho B hơn 10 thùng","en":"Warehouse B by 10 crates"},
          [{"vi":"Kho A hơn 5 thùng","en":"Warehouse A by 5 crates","loi":{"vi":"Cách này chỉ bớt 15 thùng ở Kho A mà quên cộng thêm 15 thùng vào Kho B. Hãy tính lại số thùng của cả hai kho sau khi chuyển.","en":"This subtracts 15 from A without adding 15 to B. Recalculate both warehouses after the transfer."}},
            {"vi":"Hai kho bằng nhau","en":"Both warehouses are equal","loi":{"vi":"Để hai kho 60 thùng và 40 thùng bằng nhau chỉ cần chuyển nửa hiệu. Hãy tính xem sau khi chuyển 15 thùng mỗi kho có bao nhiêu.","en":"Equalising 60 and 40 crates takes only half the difference. Compute each warehouse's count after moving 15 crates."}},
            {"vi":"Kho B hơn 5 thùng","en":"Warehouse B by 5 crates","loi":{"vi":"Chuyển vượt quá mức bằng nhau 5 thùng sẽ làm một kho giảm 5 và kho kia tăng 5. Hãy tính số thùng cụ thể của từng kho.","en":"Moving 5 crates past equal drops one side by 5 and raises the other by 5. Compute both final totals."}}],
          {"vi":"Kho A có 6 × 10 = 60 thùng, Kho B có 4 × 10 = 40 thùng. Chuyển 15 thùng: Kho A còn 45 thùng, Kho B thành 55 thùng, hơn 10 thùng.","en":"Warehouse A has 6 × 10 = 60 crates and B has 4 × 10 = 40. Moving 15 leaves A with 45 and B with 55, so B has 10 more."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"thùng","en":"crates"},"hang":[{"soHinh":6,"nhan":{"vi":"Kho A","en":"Warehouse A"}},{"soHinh":4,"nhan":{"vi":"Kho B","en":"Warehouse B"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình ứng với 10 thùng cam: Kho A có 6 hình, Kho B có 4 hình.","en":"Pictograph where each icon equals 10 crates: Warehouse A has 6 icons, Warehouse B has 4 icons."}}),
        q("m4-av-find-tt3", "m4-average", 2,
          {"vi":"Biểu đồ cột ghi số điểm của đội trong ba vòng thi đầu. Sau vòng 4, trung bình cộng cả bốn vòng là 18 điểm mỗi vòng. Hỏi vòng 4 đội ghi bao nhiêu điểm?","en":"The bar chart shows a team's scores in the first three rounds. After round 4, the four-round average is 18 points. How many points did they score in round 4?"},
          {"vi":"12 điểm","en":"12 points"},
          [{"vi":"18 điểm","en":"18 points","loi":{"vi":"Nếu vòng 4 ghi 18 điểm thì tổng 4 vòng là 78 điểm, chia 4 không ra 18 điểm. Hãy tính tổng điểm cần có của cả 4 vòng.","en":"Scoring 18 in round 4 gives 78 points total, which does not average 18 over 4 rounds. Find the total needed for 4 rounds."}},
            {"vi":"16 điểm","en":"16 points","loi":{"vi":"Hãy cộng 16 với số điểm ba vòng đầu trên biểu đồ rồi chia 4 xem trung bình có bằng 18 điểm không.","en":"Add 16 to the first three rounds on the chart and divide by 4 to check if the average is 18."}},
            {"vi":"22 điểm","en":"22 points","loi":{"vi":"Trung bình 3 vòng đầu đã là 20 điểm, muốn trung bình 4 vòng giảm xuống 18 thì vòng 4 phải thấp hơn 18 điểm.","en":"The three-round average is already 20; to pull the four-round average down to 18, round 4 must be below 18."}}],
          {"vi":"Tổng ba vòng đầu là 15 + 25 + 20 = 60 điểm. Tổng cả bốn vòng là 18 × 4 = 72 điểm. Vòng 4 ghi 72 − 60 = 12 điểm.","en":"The first three rounds total 15 + 25 + 20 = 60 points. All four rounds total 18 × 4 = 72 points, so round 4 is 72 − 60 = 12 points."},
          {"loai":"cot","donVi":{"vi":"điểm","en":"pts"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"Vòng 1","en":"R1"}},{"so":25,"nhan":{"vi":"Vòng 2","en":"R2"}},{"so":20,"nhan":{"vi":"Vòng 3","en":"R3"}}],"alt":{"vi":"Biểu đồ cột điểm ba vòng đầu: Vòng 1 là 15 điểm, Vòng 2 là 25 điểm, Vòng 3 là 20 điểm.","en":"Bar chart of scores: R1 15 pts, R2 25 pts, R3 20 pts."}}),
        q("m4-av-find-tt4", "m4-average", 0,
          {"vi":"Trong cùng một giờ, Đội Xanh có 4 bạn gấp được 36 ngôi sao, Đội Đỏ có 6 bạn gấp được 48 ngôi sao. Quân nói Đội Đỏ gấp nhanh hơn theo từng bạn vì 48 lớn hơn 36. Quân nói đúng hay sai?","en":"In the same hour, Blue Team (4 students) folds 36 stars and Red Team (6 students) folds 48. Quan says Red Team is faster per student since 48 is greater than 36. Is Quan right?"},
          {"vi":"Sai, vì trung bình mỗi bạn Đội Xanh gấp 9 sao, hơn Đội Đỏ","en":"False, because Blue Team averages 9 stars per student, beating Red"},
          [{"vi":"Đúng, vì tổng số ngôi sao của Đội Đỏ nhiều hơn 12 ngôi sao","en":"True, because Red Team folded 12 more stars in total","loi":{"vi":"Hai đội có số bạn khác nhau nên không thể chỉ so tổng số ngôi sao. Hãy tính trung bình số sao của mỗi bạn ở từng đội.","en":"The two teams have different numbers of students, so totals alone are unfair. Find the average per student on each team."}},
            {"vi":"Sai, vì hai đội có trung bình số ngôi sao mỗi bạn bằng nhau","en":"False, because both teams have the same average per student","loi":{"vi":"Hãy tính riêng 36 : 4 cho Đội Xanh và 48 : 6 cho Đội Đỏ rồi so sánh hai kết quả đó.","en":"Compute 36 ÷ 4 for Blue Team and 48 ÷ 6 for Red Team separately, then compare the two averages."}},
            {"vi":"Đúng, vì Đội Đỏ có nhiều bạn hơn nên luôn gấp nhanh hơn","en":"True, because Red Team has more students so it is always faster","loi":{"vi":"Nhiều bạn hơn có thể cho tổng nhiều hơn, nhưng tốc độ theo từng bạn phải tính bằng trung bình mỗi bạn.","en":"More students may give a bigger total, but speed per student depends on each team's average."}}],
          {"vi":"Đội Xanh trung bình 36 : 4 = 9 sao mỗi bạn; Đội Đỏ trung bình 48 : 6 = 8 sao mỗi bạn. Đội Xanh nhanh hơn, nên lời Quân sai.","en":"Blue Team averages 36 ÷ 4 = 9 stars per student; Red Team averages 48 ÷ 6 = 8. Blue Team is faster, so Quan is wrong."}),
        q("m4-av-apply-tt3", "m4-average", 3,
          {"vi":"Ba ngày đầu, Hà đọc trung bình 16 trang sách mỗi ngày. Để cả năm ngày đọc trung bình 18 trang mỗi ngày, tổng số trang Hà cần đọc trong hai ngày cuối là bao nhiêu?","en":"For the first three days, Ha reads an average of 16 pages per day. To average 18 pages over all five days, how many total pages must Ha read in the last two days?"},
          {"vi":"42 trang","en":"42 pages"},
          [{"vi":"21 trang","en":"21 pages","loi":{"vi":"Số này là trung bình mỗi ngày trong hai ngày cuối, chưa phải tổng số trang của cả hai ngày cuối.","en":"This is the average for one of the last two days, not the total across both days."}},
            {"vi":"36 trang","en":"36 pages","loi":{"vi":"Nếu hai ngày cuối chỉ đọc 36 trang thì không bù được phần thiếu của ba ngày đầu. Hãy thử tính trung bình cả 5 ngày.","en":"Reading only 36 pages in the last two days does not make up for the first three days. Test the 5-day average."}},
            {"vi":"38 trang","en":"38 pages","loi":{"vi":"Hãy cộng 38 trang với tổng số trang ba ngày đầu rồi chia 5 xem có đạt đúng 18 trang mỗi ngày không.","en":"Add 38 to the three-day total and divide by 5 to see if the average reaches 18 pages."}}],
          {"vi":"Ba ngày đầu Hà đọc 16 × 3 = 48 trang. Cả năm ngày cần đọc 18 × 5 = 90 trang. Hai ngày cuối cần đọc 90 − 48 = 42 trang.","en":"The first three days total 16 × 3 = 48 pages. Five days need 18 × 5 = 90 pages, so the last two days need 90 − 48 = 42 pages."}),
        q("m4-av-apply-tt4", "m4-average", 1,
          {"vi":"Bảng ghi số phút chạy bộ ba ngày của bốn bạn. Bạn nào vừa có trung bình mỗi ngày từ 25 phút trở lên vừa không có ngày nào chạy ít hơn 20 phút?","en":"The table lists running minutes over three days for four students. Who averages at least 25 minutes per day and runs at least 20 minutes every day?"},
          {"vi":"Bạn Chi","en":"Chi"},
          [{"vi":"Bạn An","en":"An","loi":{"vi":"Trung bình của bạn này đạt 25 phút nhưng vẫn có một ngày chạy dưới 20 phút. Hãy kiểm tra từng cột của dòng An.","en":"This average reaches 25 minutes, but one day is below 20 minutes. Check every column in An's row."}},
            {"vi":"Bạn Bình","en":"Binh","loi":{"vi":"Cả ba ngày của bạn này đều từ 20 phút trở lên nhưng hãy tính lại trung bình cộng xem đã đạt 25 phút chưa.","en":"Every day here is at least 20 minutes, but recalculate the average to see if it reaches 25 minutes."}},
            {"vi":"Bạn Duy","en":"Duy","loi":{"vi":"Bạn này có trung bình cao nhất bảng nhưng hãy kiểm tra ngày thứ Tư xem có đạt từ 20 phút trở lên không.","en":"This student has the highest average, but check Wednesday to see if it is at least 20 minutes."}}],
          {"vi":"An và Duy có ngày dưới 20 phút; Bình trung bình 23 phút. Chi đạt trung bình (22 + 28 + 25) : 3 = 25 phút và mọi ngày đều từ 20 phút trở lên.","en":"An and Duy each have a day under 20; Binh averages 23. Chi averages (22 + 28 + 25) ÷ 3 = 25 minutes with every day at least 20."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"T2","en":"Mon"},{"vi":"T4","en":"Wed"},{"vi":"T6","en":"Fri"}],"hang":[["An","30","15","30"],["Bình","20","25","24"],["Chi","22","28","25"],["Duy","35","18","31"]],"alt":{"vi":"Bảng số phút chạy bộ T2, T4, T6: An 30, 15, 30; Bình 20, 25, 24; Chi 22, 28, 25; Duy 35, 18, 31.","en":"Table of running minutes Mon, Wed, Fri: An 30, 15, 30; Binh 20, 25, 24; Chi 22, 28, 25; Duy 35, 18, 31."}}),
        q("m4-fg-gaps-tt3", "m4-flag-gaps", 1,
          {"vi":"Quanh viền một bồn hoa hình tròn dài 48 m, bác lao công đặt các chậu cúc cách đều nhau 3 m (bỏ qua bề rộng chậu). Quanh bồn hoa có bao nhiêu chậu cúc?","en":"Around a 48 m circular flower bed, pots are placed 3 m apart (ignoring pot width). How many flower pots are around the bed?"},
          {"vi":"16 chậu cúc","en":"16 flower pots"},
          [{"vi":"17 chậu cúc","en":"17 flower pots","loi":{"vi":"Cách này dùng quy tắc hàng thẳng cho vòng khép kín. Hãy vẽ thử 4 chậu quanh một vòng tròn để đếm số khoảng cách giữa chúng.","en":"This uses the straight-line rule on a closed loop. Sketch 4 pots around a circle and count the gaps between them."}},
            {"vi":"15 chậu cúc","en":"15 flower pots","loi":{"vi":"Trên vòng khép kín, chậu cuối nối liền với chậu đầu. Hãy nhân thử 15 khoảng với 3 m xem có đủ 48 m không.","en":"On a closed loop, the last pot meets the first. Multiply 15 gaps by 3 m to see if it reaches 48 m."}},
            {"vi":"144 chậu cúc","en":"144 flower pots","loi":{"vi":"Số chậu lớn hơn cả chiều dài 48 m của bồn hoa. Hãy kiểm tra lại xem cần tìm số khoảng 3 m trong 48 m như thế nào.","en":"This is larger than the 48 m perimeter itself. Rethink how many 3 m gaps fit in 48 m."}}],
          {"vi":"Số khoảng cách quanh bồn hoa là 48 : 3 = 16 khoảng. Vì là vòng khép kín nên số chậu bằng số khoảng cách, tức là 16 chậu cúc.","en":"There are 48 ÷ 3 = 16 gaps around the bed. On a closed loop, the number of pots equals the number of gaps: 16 pots."}),
        q("m4-fg-gaps-tt4", "m4-flag-gaps", 3,
          {"vi":"Bảng ghi bốn cách treo đèn dọc hành lang thẳng (tính từ đèn đầu đến đèn cuối, bỏ qua bề rộng đèn). Cách nào vừa dài đúng 30 m vừa có nhiều hơn 6 đèn?","en":"The table lists four ways to hang lamps along a straight hallway (from first lamp to last, ignoring lamp width). Which plan spans 30 m and uses more than 6 lamps?"},
          {"vi":"Cách B","en":"Plan B"},
          [{"vi":"Cách A","en":"Plan A","loi":{"vi":"Cách này dài đúng 30 m nhưng mới có 6 đèn, chưa nhiều hơn 6 đèn. Hãy kiểm tra lại điều kiện thứ hai.","en":"This spans 30 m, but it has only 6 lamps, not more than 6. Check the second condition."}},
            {"vi":"Cách C","en":"Plan C","loi":{"vi":"Cách này lấy số đèn nhân khoảng cách thay vì số khoảng hở. Hãy đếm xem 10 đèn trên dây thẳng có mấy khoảng hở.","en":"This multiplies the lamp count instead of the gap count. Count how many gaps lie between 10 lamps on a straight line."}},
            {"vi":"Cách D","en":"Plan D","loi":{"vi":"Với 11 đèn thẳng hàng có 10 khoảng hở, tổng chiều dài sẽ vượt quá 30 m. Hãy tính lại độ dài của cách này.","en":"Eleven lamps in a line make 10 gaps, exceeding 30 m. Recalculate the total length of this plan."}}],
          {"vi":"Trên dây thẳng, số khoảng hở kém số đèn 1 đơn vị. Cách B có 7 đèn (nhiều hơn 6) và 6 khoảng hở, dài 6 × 5 = 30 m.","en":"On a straight line, gaps are 1 fewer than lamps. Plan B has 7 lamps (more than 6) and 6 gaps, spanning 6 × 5 = 30 m."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Plan"},{"vi":"Số đèn","en":"Lamps"},{"vi":"Khoảng","en":"Gap"}],"hang":[["A","6","6 m"],["B","7","5 m"],["C","10","3 m"],["D","11","4 m"]],"alt":{"vi":"Bảng 4 cách treo đèn: A 6 đèn cách 6 m; B 7 đèn cách 5 m; C 10 đèn cách 3 m; D 11 đèn cách 4 m.","en":"Table of 4 plans: A 6 lamps 6 m; B 7 lamps 5 m; C 10 lamps 3 m; D 11 lamps 4 m."}}),
        q("m4-fg-length-tt3", "m4-flag-gaps", 0,
          {"vi":"Dây thẳng dài 142 cm treo 6 lá cờ, mỗi cờ rộng 15 cm, khoảng hở giữa hai cờ là 6 cm. Biết hai đầu dây buộc dài bằng nhau, mỗi đầu chừa bao nhiêu xăng-ti-mét?","en":"A 142 cm straight string holds 6 flags, each 15 cm wide with 6 cm gaps between them. If both end ties are equal, how long is each end tie?"},
          {"vi":"11 cm","en":"11 cm"},
          [{"vi":"22 cm","en":"22 cm","loi":{"vi":"Số này là độ dài cả hai đầu dây cộng lại. Hãy cộng thử 6 cờ, 5 khoảng hở và hai đầu 22 cm xem ra bao nhiêu.","en":"This is both end ties combined. Add 6 flags, 5 gaps, and two 22 cm ends to check."}},
            {"vi":"8 cm","en":"8 cm","loi":{"vi":"Cách này tính nhầm 6 khoảng hở cho 6 lá cờ. Hãy đếm lại số khoảng hở giữa 6 lá cờ trên dây thẳng rồi cộng đủ 3 phần.","en":"This counts 6 gaps for 6 flags. Recount the gaps between 6 flags on a straight string and add all three parts."}},
            {"vi":"16 cm","en":"16 cm","loi":{"vi":"Hãy cộng thử 6 lá cờ, các khoảng hở ở giữa và hai đầu dây dài 16 cm xem tổng có khớp 142 cm không.","en":"Add 6 flags, the inner gaps, and two 16 cm end ties to see if the total matches 142 cm."}}],
          {"vi":"6 cờ rộng 90 cm; 5 khoảng hở dài 30 cm. Hai đầu dây dài 142 − 90 − 30 = 22 cm, nên mỗi đầu dài 22 : 2 = 11 cm.","en":"Six flags take 90 cm and 5 gaps take 30 cm. Both ends total 142 − 90 − 30 = 22 cm, so each end is 11 cm."}),
        q("m4-fg-length-tt4", "m4-flag-gaps", 2,
          {"vi":"Treo 5 bức tranh rộng 14 cm lên một dây thẳng, khoảng hở giữa hai tranh 5 cm, mỗi đầu dây chừa 9 cm. Khoa tính chiều dài dây theo sơ đồ dưới. Khoa sai ở bước nào?","en":"Five 14 cm pictures hang on a straight string with 5 cm gaps and 9 cm left at each end. Khoa calculates the string length below. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy vẽ 5 bức tranh, các khoảng hở ở giữa và hai đầu dây buộc ra giấy rồi đối chiếu lần lượt từng ô trong sơ đồ.","en":"Sketch the 5 pictures, inner gaps, and both end ties on paper, then check every box in order."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy tự tính riêng ba phần (tranh, khoảng hở, hai đầu dây) rồi so kết quả từng bước với sơ đồ của Khoa.","en":"Calculate all three parts separately (pictures, gaps, both ends) and compare each step with Khoa's diagram."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Hãy thử cộng lại tổng bề rộng tranh, tổng khoảng hở và đủ cả hai đầu dây buộc xem có bằng 99 cm không.","en":"Add the picture widths, all gaps, and both end ties together to see if the total equals 99 cm."}}],
          {"vi":"5 tranh rộng 70 cm và 4 khoảng hở dài 20 cm. Dây có 2 đầu dài 18 cm, nên cả dây là 70 + 20 + 18 = 108 cm. Bước 3 sai.","en":"Five pictures are 70 cm and 4 gaps are 20 cm. Both ends add 18 cm, totalling 108 cm. Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"B1: 5 tranh là 70 cm","en":"S1: 5 pictures = 70 cm"},{"vi":"B2: 4 khoảng hở là 20 cm","en":"S2: 4 gaps = 20 cm"},{"vi":"B3: Cả dây là 99 cm","en":"S3: Total string = 99 cm"}],"alt":{"vi":"Sơ đồ ba bước: B1 5 tranh là 70 cm; B2 4 khoảng hở là 20 cm; B3 cả dây là 99 cm.","en":"A 3-step flowchart: S1 5 pictures = 70 cm; S2 4 gaps = 20 cm; S3 total string = 99 cm."}})
      ]
    },
    {
      id: "toan4-hb-goc-khoi-luong-the-ki", title: {"vi":"Toán 4 · Hai bước: góc, khối lượng, thế kỉ","en":"Maths 4 · Two steps: angles, mass and centuries"}, goal: GOAL,
      levels: [
        lv("m4-an-kinds", "Các loại góc", "Kinds of angles"),
        lv("m4-an-meas", "Số đo góc", "Measuring angles"),
        lv("m4-an-apply", "Góc quanh ta", "Angles around us"),
        lv("m4-ms-convert", "Đổi yến, tạ, tấn", "Converting yen, quintals and tonnes"),
        lv("m4-ms-compare", "So sánh khối lượng", "Comparing masses"),
        lv("m4-ct-which", "Năm thuộc thế kỉ nào", "Which century a year is in"),
        lv("m4-ct-span", "Khoảng thời gian theo thế kỉ", "Spans of centuries")
      ],
      questions: [
        q("m4-an-kinds-tt3", "m4-angles", 2,
          {"vi":"Đồng hồ chỉ 2 giờ chiều. Nếu chỉ nhìn đồng hồ vào các giờ đúng, sau ít nhất mấy giờ nữa hai kim tạo thành góc tù?","en":"The clock shows 2 PM. If you only look at the clock on the hour, after at least how many hours will the hands make an obtuse angle?"},
          {"vi":"2 giờ","en":"2 hours"},
          [{"vi":"1 giờ","en":"1 hour","loi":{"vi":"Thêm 1 giờ là lúc 3 giờ đúng. Hãy nhớ lại xem lúc 3 giờ đúng hai kim đồng hồ tạo thành góc gì.","en":"One hour later is 3 o'clock. Recall what kind of angle the clock hands form at 3 o'clock."}},
            {"vi":"3 giờ","en":"3 hours","loi":{"vi":"Lúc 5 giờ đúng hai kim có tạo góc tù, nhưng đề hỏi số giờ ít nhất. Hãy kiểm tra mốc giờ liền trước đó.","en":"At 5 o'clock the angle is obtuse, but the question asks for the fewest hours. Check the hour right before 5."}},
            {"vi":"4 giờ","en":"4 hours","loi":{"vi":"Thêm 4 giờ là lúc 6 giờ đúng, hai kim nằm thẳng hàng thành góc bẹt 180°, không phải góc tù.","en":"Four hours later is 6 o'clock, when the hands form a 180° straight angle, not an obtuse angle."}}],
          {"vi":"Đúng 3 giờ là góc vuông. Đúng 4 giờ (sau 2 giờ), góc lớn hơn góc vuông và bé hơn góc bẹt, nên là góc tù.","en":"At 3 o’clock the angle is a right angle. At 4 o’clock (2 hours later) it is wider than a right angle but not straight, so it is obtuse."},
          {"loai":"dong-ho","mat":[{"gio":2,"phut":0,"nhan":{"vi":"2 giờ chiều","en":"2 PM"}}],"alt":{"vi":"Một mặt đồng hồ kim chỉ đúng 2 giờ chiều.","en":"An analogue clock showing 2 PM."}}),
        q("m4-an-kinds-tt4", "m4-angles", 0,
          {"vi":"Bảng ghi độ mở bốn chiếc quạt giấy. Chiếc quạt nào có độ mở là góc tù và lớn hơn góc vuông đúng 35°?","en":"The table lists the opening angles of four paper fans. Which fan forms an obtuse angle that is exactly 35° wider than a right angle?"},
          {"vi":"Quạt Q3","en":"Fan Q3"},
          [{"vi":"Quạt Q1","en":"Fan Q1","loi":{"vi":"Góc này bé hơn góc vuông 35° nên là góc nhọn. Hãy kiểm tra lại xem đề hỏi lớn hơn hay bé hơn góc vuông.","en":"This angle is 35° smaller than a right angle, so it is acute. Check whether the question asks for wider or narrower."}},
            {"vi":"Quạt Q2","en":"Fan Q2","loi":{"vi":"Quạt này đúng là góc tù nhưng chỉ hơn góc vuông 90° có 25°. Hãy so hiệu giữa góc này và 90° với 35°.","en":"This is obtuse, but it is only 25° wider than 90°. Compare its difference from 90° with 35°."}},
            {"vi":"Quạt Q4","en":"Fan Q4","loi":{"vi":"Góc 180° là góc bẹt và hơn góc vuông tới 90°. Hãy kiểm tra lại cả hai điều kiện trong đề.","en":"180° is a straight angle and is 90° wider than a right angle. Check both conditions again."}}],
          {"vi":"Góc vuông bằng 90°. Góc lớn hơn góc vuông 35° là 90° + 35° = 125°, là góc tù. Chọn quạt Q3.","en":"A right angle is 90°. Adding 35° gives 90° + 35° = 125°, which is obtuse. Fan Q3 matches."},
          {"loai":"bang","cot":[{"vi":"Quạt","en":"Fan"},{"vi":"Độ mở","en":"Angle"}],"hang":[["Q1","55°"],["Q2","115°"],["Q3","125°"],["Q4","180°"]],"alt":{"vi":"Bảng độ mở 4 chiếc quạt: Q1 là 55°; Q2 là 115°; Q3 là 125°; Q4 là 180°.","en":"Table of 4 fan angles: Q1 55°, Q2 115°, Q3 125°, Q4 180°."}}),
        q("m4-an-meas-tt3", "m4-angles", 3,
          {"vi":"Đặt thước đo góc để đo góc mở com-pa: một cạnh ở vạch 25°, cạnh kia ở vạch lớn hơn trên cùng một vòng số. Biết góc mở bằng 80°, cạnh kia chỉ ở vạch nào?","en":"A compass angle is measured on a protractor: one leg is at 25° and the other is at a larger mark on the same scale. If the angle is 80°, what mark is the second leg on?"},
          {"vi":"105°","en":"105°"},
          [{"vi":"55°","en":"55°","loi":{"vi":"Nếu cạnh kia ở vạch 55° thì phần từ vạch 25° đến vạch 55° chỉ rộng 30°. Hãy thử đếm tiếp từ vạch 25° thêm 80° nữa.","en":"From 25° to 55° is only 30°. Try counting 80° forward from the 25° mark."}},
            {"vi":"80°","en":"80°","loi":{"vi":"Số này chỉ đúng khi cạnh đầu đặt ở vạch 0°. Ở đây cạnh đầu đặt ở vạch 25°, từ 25° đến 80° chưa đủ 80°.","en":"This only works when the first leg is at 0°. Here it starts at 25°, so 25° to 80° is less than 80°."}},
            {"vi":"100°","en":"100°","loi":{"vi":"Từ vạch 25° đến vạch 100° chỉ rộng 75°, chưa đủ 80°. Hãy kiểm tra lại bằng cách lấy vạch lớn trừ vạch 25°.","en":"From 25° to 100° is only 75°, short of 80°. Test by subtracting 25° from the larger mark."}}],
          {"vi":"Vì cạnh đầu ở vạch 25° nên cạnh kia chỉ vạch 25° + 80° = 105° trên cùng vòng số.","en":"Starting at 25°, the second leg points to 25° + 80° = 105° on the same scale."}),
        q("m4-an-meas-tt4", "m4-angles", 1,
          {"vi":"Đo góc mở giá đỡ sách bằng thước đo góc, Bình đặt đỉnh góc lệch khỏi tâm thước 1 cm, một cạnh qua vạch 0, cạnh kia qua vạch 70 rồi ghi 70°. Nhận xét nào đúng?","en":"Measuring a bookstand with a protractor, Binh puts the vertex 1 cm off the protractor's centre, one side on 0 and the other on 70, and writes 70°. Which statement is right?"},
          {"vi":"Sai, vì đỉnh góc không trùng tâm thước nên số đo chưa tin được","en":"Wrong, because the vertex must match the protractor's centre"},
          [{"vi":"Đúng, vì một cạnh đã đi qua đúng vạch 0 của thước","en":"Right, because one side passes through the 0 mark","loi":{"vi":"Đặt cạnh qua vạch 0 mới là một bước. Hãy nhớ lại bước đầu tiên khi đặt thước đo góc vào đỉnh của góc.","en":"Aligning a side with 0 is only part of the setup. Recall the first step for placing a protractor on a vertex."}},
            {"vi":"Sai, vì Bình phải đọc vòng số kia để được 110°","en":"Wrong, because Binh should read 110° on the other scale","loi":{"vi":"Khi đỉnh góc đặt lệch khỏi tâm thước thì cả hai vòng số đều cho kết quả lệch. Hãy kiểm tra lại cách đặt tâm thước.","en":"When the vertex is off-centre, neither scale gives the true angle. Check how the protractor centre is placed."}},
            {"vi":"Đúng, vì lệch 1 cm không làm thay đổi độ mở góc","en":"Right, because shifting 1 cm does not change the reading","loi":{"vi":"Độ mở góc thật không đổi, nhưng đặt lệch tâm thước sẽ làm vạch số chỉ sai. Hãy thử đặt thước lệch trên góc vuông trang vở.","en":"The angle itself stays the same, but shifting off-centre makes the reading wrong. Try shifting a protractor on a notebook corner."}}],
          {"vi":"Khi đo góc, bắt buộc phải đặt tâm của thước đo góc trùng với đỉnh của góc. Đặt lệch tâm thước sẽ cho số đo sai.","en":"To measure accurately, the protractor's centre must sit directly on the angle's vertex. Placing it off-centre gives a wrong reading."}),
        q("m4-an-apply-tt3", "m4-angles", 1,
          {"vi":"Đồng hồ chỉ 9 giờ sáng. Đúng ba giờ trước đó, hai kim đồng hồ tạo thành góc gì?","en":"The clock shows 9 AM. Exactly three hours earlier, what kind of angle did the two hands make?"},
          {"vi":"Góc bẹt","en":"Straight angle"},
          [{"vi":"Góc vuông","en":"Right angle","loi":{"vi":"Đây là góc của đồng hồ trong hình. Thử vẽ mặt đồng hồ rồi lùi kim giờ lại ba số.","en":"This is the angle on the clock shown. Draw a clock face and move the hour hand back three numbers."}},
            {"vi":"Góc nhọn","en":"Acute angle","loi":{"vi":"Thử vẽ hai kim của ba giờ trước, rồi áp góc vuông của ê ke vào để so.","en":"Draw the hands as they were three hours earlier, then compare with the corner of a set square."}},
            {"vi":"Góc tù","en":"Obtuse angle","loi":{"vi":"Thử vẽ hai kim của ba giờ trước, rồi đặt cạnh thước thẳng vào để xem.","en":"Draw the hands as they were three hours earlier, then hold a ruler against them."}}],
          {"vi":"Ba giờ trước là 9 − 3 = 6 giờ sáng. Kim giờ chỉ số 6, kim phút chỉ số 12, hai kim nằm trên một đường thẳng nên là góc bẹt.","en":"Three hours earlier it was 9 − 3 = 6 AM. The hour hand is on 6 and the minute hand is on 12, in one straight line, so it is a straight angle."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"9 giờ sáng","en":"9 AM"}}],"alt":{"vi":"Một mặt đồng hồ kim chỉ đúng 9 giờ sáng.","en":"An analogue clock showing 9 AM."}}),
        q("m4-an-apply-tt4", "m4-angles", 3,
          {"vi":"Gấp đôi một tờ giấy hình vuông theo đường chéo làm góc vuông 90° chia thành hai góc bằng nhau. Nam nói mỗi góc mới là góc tù. Lời của Nam đúng hay sai?","en":"Folding a square sheet along its diagonal splits a 90° corner into two equal angles. Nam says each new angle is obtuse. Is Nam right?"},
          {"vi":"Sai, vì mỗi góc mới bằng 45°, là góc nhọn","en":"False, because each new angle is 45°, which is acute"},
          [{"vi":"Đúng, vì chia đôi góc vuông luôn được góc tù","en":"True, because halving a right angle gives an obtuse angle","loi":{"vi":"Góc tù phải rộng hơn góc vuông. Khi chia đôi góc vuông thì góc mới hẹp hơn hay rộng hơn góc vuông?","en":"An obtuse angle is wider than a right angle. When you halve a right angle, does it get narrower or wider?"}},
            {"vi":"Sai, vì mỗi góc mới vẫn là một góc vuông","en":"False, because each new angle is still a right angle","loi":{"vi":"Hãy thử gấp một góc vuông tờ giấy làm đôi rồi áp ê ke vào xem góc mới có khít với góc ê ke không.","en":"Try folding a square paper corner in half and checking it against a set square's right angle."}},
            {"vi":"Sai, vì hai cạnh lúc đó tạo thành góc bẹt","en":"False, because the two sides form a straight angle","loi":{"vi":"Góc bẹt bằng 180°, gấp đôi góc vuông. Ở đây tờ giấy được gấp chia đôi góc vuông chứ không ghép hai góc vuông.","en":"A straight angle is 180°, twice a right angle. Here the right angle is halved, not doubled."}}],
          {"vi":"Chia đôi góc vuông 90° được mỗi góc mới bằng 90° : 2 = 45°. Vì 45° bé hơn 90° nên mỗi góc mới là góc nhọn; lời Nam sai.","en":"Halving 90° gives 90° ÷ 2 = 45°. Since 45° is less than 90°, each new angle is acute, so Nam is wrong."}),
        q("m4-ms-convert-tt3", "m4-mass-units", 0,
          {"vi":"Một kho có 3 tấn 2 tạ gạo. Sau khi xuất đi một số bao gạo, mỗi bao 5 yến, trong kho còn đúng 7 tạ gạo. Kho đã xuất đi bao nhiêu bao gạo?","en":"A warehouse holds 3 tons 2 quintals of rice. After shipping out some 5-yen bags, 7 quintals remain. How many bags were shipped?"},
          {"vi":"50 bao gạo","en":"50 rice bags"},
          [{"vi":"64 bao gạo","en":"64 rice bags","loi":{"vi":"Số bao này ứng với toàn bộ 3 tấn 2 tạ gạo lúc đầu, chưa trừ 7 tạ còn lại trong kho.","en":"This accounts for all 3 tons 2 quintals at the start, forgetting the 7 quintals still in the warehouse."}},
            {"vi":"5 bao gạo","en":"5 rice bags","loi":{"vi":"5 bao mỗi bao 5 yến chỉ nặng 25 yến (250 kg). Hãy thử đổi tất cả về cùng đơn vị yến rồi tính lại.","en":"Five 5-yen bags weigh only 25 yen (250 kg). Convert all amounts to yen and recalculate."}},
            {"vi":"500 bao gạo","en":"500 rice bags","loi":{"vi":"Cách này nhầm 5 yến thành 5 kg. Hãy nhớ 1 yến bằng 10 kg rồi thử nhân lại với 500 bao xem nặng mấy tấn.","en":"This confuses 5 yen with 5 kg. Remember 1 yen = 10 kg and test how many tons 500 bags would weigh."}}],
          {"vi":"Đổi 3 tấn 2 tạ = 320 yến, 7 tạ = 70 yến. Gạo đã xuất là 320 − 70 = 250 yến, tức 250 : 5 = 50 bao gạo.","en":"3 tons 2 quintals = 320 yen and 7 quintals = 70 yen. Shipped rice is 320 − 70 = 250 yen, or 250 ÷ 5 = 50 bags."}),
        q("m4-ms-convert-tt4", "m4-mass-units", 2,
          {"vi":"Khi đổi 4 tấn 5 yến sang ki-lô-gam, bạn Minh làm theo sơ đồ dưới. Bạn Minh sai ở bước nào?","en":"To convert 4 tons 5 yen into kilograms, Minh follows the steps below. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy viết lại bậc thang đơn vị kg – yến – tạ – tấn (mỗi bậc gấp 10 lần) rồi kiểm tra từng ô trong sơ đồ.","en":"Write out the ladder kg – yen – quintal – ton (each step times 10) and check every box in order."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy tự đổi riêng từng đơn vị trong 4 tấn 5 yến sang kg trên giấy nháp rồi so với từng ô của sơ đồ.","en":"Convert each unit of 4 tons 5 yen to kg on rough paper and compare against each box in the diagram."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Hãy đổi ngược kết quả cuối 4 500 kg sang tấn và tạ xem có khớp với 4 tấn 5 yến ban đầu không.","en":"Convert 4 500 kg back into tons and quintals to see if it matches 4 tons 5 yen."}}],
          {"vi":"4 tấn = 4 000 kg là đúng, nhưng 1 yến = 10 kg nên 5 yến = 50 kg (không phải 500 kg). Kết quả đúng là 4 050 kg; bước 2 sai.","en":"4 tons = 4 000 kg is right, but 1 yen = 10 kg so 5 yen = 50 kg (not 500 kg). The true total is 4 050 kg; step 2 is wrong."},
          {"loai":"day","o":[{"vi":"B1: 4 tấn = 4 000 kg","en":"S1: 4 tons = 4 000 kg"},{"vi":"B2: 5 yến = 500 kg","en":"S2: 5 yen = 500 kg"},{"vi":"B3: Cộng lại được 4 500 kg","en":"S3: Sum = 4 500 kg"}],"alt":{"vi":"Sơ đồ ba bước: B1 đổi 4 tấn = 4 000 kg; B2 đổi 5 yến = 500 kg; B3 cộng lại được 4 500 kg.","en":"A 3-step flowchart: S1 4 tons = 4 000 kg; S2 5 yen = 500 kg; S3 sum = 4 500 kg."}}),
        q("m4-ms-compare-tt3", "m4-mass-units", 2,
          {"vi":"Cầu có biển giới hạn tải trọng 6 tấn (tính cả xe và hàng). Xe rỗng nặng 2 tấn 4 tạ, chở các thùng hàng nặng 6 yến mỗi thùng. Xe chở được nhiều nhất mấy thùng để qua cầu an toàn?","en":"A bridge limit is 6 tons (truck plus cargo). An empty truck weighs 2 tons 4 quintals and carries 6-yen crates. At most how many crates can it safely carry across?"},
          {"vi":"60 thùng","en":"60 crates"},
          [{"vi":"100 thùng","en":"100 crates","loi":{"vi":"Cách này tính cả 6 tấn đều dành cho hàng mà quên cộng khối lượng 2 tấn 4 tạ của xe rỗng.","en":"This uses all 6 tons for cargo and forgets the empty truck's weight of 2 tons 4 quintals."}},
            {"vi":"6 thùng","en":"6 crates","loi":{"vi":"Cách này nhầm 6 yến thành 6 tạ. Hãy đổi cả phần hàng cho phép lẫn khối lượng một thùng về cùng đơn vị yến.","en":"This confuses 6 yen with 6 quintals. Convert both the allowed cargo and one crate to yen."}},
            {"vi":"600 thùng","en":"600 crates","loi":{"vi":"Cách này nhầm 6 yến thành 6 kg. Hãy thử nhân 600 thùng với 60 kg xem xe có bị quá tải rất nặng không.","en":"This confuses 6 yen with 6 kg. Multiply 600 crates by 60 kg to see how far over the bridge limit it goes."}}],
          {"vi":"Đổi 6 tấn = 600 yến, 2 tấn 4 tạ = 240 yến. Phần hàng tối đa là 600 − 240 = 360 yến, chở được nhiều nhất 360 : 6 = 60 thùng.","en":"6 tons = 600 yen and 2 tons 4 quintals = 240 yen. Max cargo is 600 − 240 = 360 yen, or 360 ÷ 6 = 60 crates."}),
        q("m4-ms-compare-tt4", "m4-mass-units", 0,
          {"vi":"Một xe tải nhỏ chở tối đa 1 tấn 5 tạ và cần chở ít nhất 1 tấn 2 tạ cho đủ chuyến. Dựa vào bảng bốn lô nông sản, nên chọn lô nào?","en":"A small truck carries at most 1 ton 5 quintals and needs at least 1 ton 2 quintals per trip. Which batch in the table fits both limits?"},
          {"vi":"Lô L2","en":"Batch L2"},
          [{"vi":"Lô L1","en":"Batch L1","loi":{"vi":"Đổi L1 sang kg được 1 150 kg, vẫn nhẹ hơn mức tối thiểu 1 tấn 2 tạ. Hãy đổi cả hai giới hạn ra kg để so.","en":"L1 is 1 150 kg, still below the 1 ton 2 quintals minimum. Convert both limits to kg to compare."}},
            {"vi":"Lô L3","en":"Batch L3","loi":{"vi":"Đổi 160 yến ra kg sẽ thấy lô này vượt quá tải trọng tối đa 1 tấn 5 tạ của xe.","en":"Converting 160 yen to kg shows it exceeds the truck's 1 ton 5 quintals maximum."}},
            {"vi":"Lô L4","en":"Batch L4","loi":{"vi":"1 tấn 5 tạ bằng 1 500 kg nên lô L4 đã vượt quá tải trọng cho phép của xe.","en":"1 ton 5 quintals equals 1 500 kg, so Batch L4 is over the truck's limit."}}],
          {"vi":"Đổi về kg: mức cần chở từ 1 200 kg đến 1 500 kg. L1 = 1 150 kg, L2 = 1 420 kg, L3 = 1 600 kg, L4 = 1 550 kg. Chỉ lô L2 đạt.","en":"In kg, the range is 1 200 kg to 1 500 kg. L1 is 1 150, L2 is 1 420, L3 is 1 600, L4 is 1 550. Only Batch L2 fits."},
          {"loai":"bang","cot":[{"vi":"Lô hàng","en":"Batch"},{"vi":"Khối lượng","en":"Mass"}],"hang":[["L1",{"vi":"11 tạ 5 yến","en":"1 t 150 kg"}],["L2",{"vi":"14 tạ 2 yến","en":"1 t 420 kg"}],["L3",{"vi":"160 yến","en":"160 yen"}],["L4","1 550 kg"]],"alt":{"vi":"Bảng khối lượng 4 lô hàng: L1 là 11 tạ 5 yến; L2 là 14 tạ 2 yến; L3 là 160 yến; L4 là 1 550 kg.","en":"Table of 4 batches: L1 1 150 kg; L2 1 420 kg; L3 160 yen; L4 1 550 kg."}}),
        q("m4-ct-which-tt3", "m4-century", 3,
          {"vi":"Một ngôi đình cổ (giả sử) được dựng vào năm đầu tiên của thế kỉ XVIII, rồi đúng 25 năm sau được tu sửa lớn. Hỏi năm tu sửa lớn là năm nào?","en":"A historic hall (made up) was built in the first year of the 18th century and renovated 25 years later. In what year was it renovated?"},
          {"vi":"Năm 1726","en":"Year 1726"},
          [{"vi":"Năm 1826","en":"Year 1826","loi":{"vi":"Cách này cho rằng thế kỉ XVIII bắt đầu từ năm 1801. Hãy nhớ thế kỉ I từ năm 1 đến 100 để kiểm tra lại.","en":"This assumes the 18th century starts in 1801. Recall the 1st century runs 1–100 to check again."}},
            {"vi":"Năm 1725","en":"Year 1725","loi":{"vi":"Cách này lấy năm tròn trăm 1700 làm năm đầu thế kỉ XVIII. Hãy nhớ năm tròn trăm luôn khép lại thế kỉ trước đó.","en":"This takes 1700 as the first year of the 18th century. Remember round-hundred years end the previous century."}},
            {"vi":"Năm 1825","en":"Year 1825","loi":{"vi":"Năm 1825 thuộc thế kỉ XIX chứ không phải thế kỉ XVIII. Hãy tìm lại năm mở đầu của thế kỉ XVIII.","en":"Year 1825 is in the 19th century, not the 18th. Recheck the starting year of the 18th century."}}],
          {"vi":"Thế kỉ XVIII gồm các năm từ 1701 đến 1800, nên năm đầu tiên là năm 1701. Sau 25 năm là năm 1701 + 25 = 1726.","en":"The 18th century runs from 1701 to 1800, so its first year is 1701. Twenty-five years later is 1701 + 25 = 1726."}),
        q("m4-ct-which-tt4", "m4-century", 1,
          {"vi":"Đố vui: tìm một năm tròn trăm thuộc thế kỉ XVII. Đó là năm nào?","en":"Riddle: find a year that ends in two zeros and belongs to the 17th century. Which year is it?"},
          {"vi":"Năm 1700","en":"The year 1700"},
          [{"vi":"Năm 1600","en":"The year 1600","loi":{"vi":"Năm này tròn trăm. Thử viết năm đầu và năm cuối của thế kỉ XVII ra giấy rồi xem năm này nằm ở đâu.","en":"This year ends in two zeros. Write the first and last years of the 17th century and see where it falls."}},
            {"vi":"Năm 1650","en":"The year 1650","loi":{"vi":"Năm này thuộc thế kỉ XVII. Hãy đọc hai chữ số cuối rồi so với điều kiện còn lại.","en":"This year is in the 17th century. Read its last two digits and check the other condition."}},
            {"vi":"Năm 1701","en":"The year 1701","loi":{"vi":"Thử đếm: thế kỉ I gồm các năm 1 đến 100, vậy năm 101 thuộc thế kỉ nào?","en":"Try counting: the 1st century is years 1 to 100, so which century is the year 101 in?"}}],
          {"vi":"Thế kỉ XVII gồm các năm từ 1601 đến 1700. Trong đó chỉ có năm cuối, 1700, là năm tròn trăm.","en":"The 17th century runs from 1601 to 1700. Only its last year, 1700, ends in two zeros."}),
        q("m4-ct-span-tt3", "m4-century", 1,
          {"vi":"Một bảo tàng (giả sử) dự kiến kỉ niệm đúng 1 thế kỉ 15 năm thành lập vào năm 2040. Bảo tàng đó được thành lập vào năm nào?","en":"A museum (made up) plans to celebrate 1 century and 15 years since its founding in 2040. In what year was the museum founded?"},
          {"vi":"Năm 1925","en":"Year 1925"},
          [{"vi":"Năm 1940","en":"Year 1940","loi":{"vi":"Từ năm 1940 đến năm 2040 mới tròn đúng 1 thế kỉ (100 năm), còn thiếu 15 năm nữa.","en":"From 1940 to 2040 is only 1 century (100 years), missing the extra 15 years."}},
            {"vi":"Năm 1955","en":"Year 1955","loi":{"vi":"Hãy lấy 2040 trừ 1955 xem có ra đủ 115 năm không. Thành lập trước năm 2040 lâu hơn 100 năm thì năm lập phải nhỏ hơn 1940.","en":"Subtract 1955 from 2040 to check if it gives 115 years. More than 100 years before 2040 must be earlier than 1940."}},
            {"vi":"Năm 2155","en":"Year 2155","loi":{"vi":"Năm thành lập phải diễn ra trước năm kỉ niệm 2040 chứ không thể ở sau năm 2040.","en":"The founding year must come before the 2040 anniversary, not after it."}}],
          {"vi":"Đổi 1 thế kỉ 15 năm = 115 năm. Năm thành lập bảo tàng là 2040 − 115 = 1925.","en":"1 century and 15 years equals 115 years. The museum was founded in 2040 − 115 = 1925."}),
        q("m4-ct-span-tt4", "m4-century", 3,
          {"vi":"Bảng ghi năm thành lập (giả sử) của bốn trường học. Tính đến năm 2026, trường nào vừa có trên nửa thế kỉ hoạt động vừa thành lập trong thế kỉ XX?","en":"The table lists made-up founding years of four schools. By 2026, which school has operated for over half a century and was founded in the 20th century?"},
          {"vi":"Trường C","en":"School C"},
          [{"vi":"Trường A","en":"School A","loi":{"vi":"Trường này hoạt động đã hơn nửa thế kỉ nhưng hãy kiểm tra xem năm 1895 thuộc thế kỉ nào.","en":"This school has operated for over half a century, but check which century 1895 belongs to."}},
            {"vi":"Trường B","en":"School B","loi":{"vi":"Năm 1982 đúng thuộc thế kỉ XX nhưng hãy tính 2026 − 1982 xem đã vượt quá 50 năm chưa.","en":"1982 is in the 20th century, but compute 2026 − 1982 to see if it exceeds 50 years."}},
            {"vi":"Trường D","en":"School D","loi":{"vi":"Năm 1900 là năm tròn trăm. Hãy kiểm tra lại xem năm 1900 thuộc thế kỉ XIX hay thế kỉ XX.","en":"1900 is a round-hundred year. Check whether 1900 belongs to the 19th or 20th century."}}],
          {"vi":"Thế kỉ XX từ 1901 đến 2000 (A và D thuộc thế kỉ XIX). Trường B mới được 44 năm; Trường C được 2026 − 1968 = 58 năm (hơn 50 năm), đạt cả hai điều kiện.","en":"The 20th century is 1901–2000 (A and D are 19th). School B has only 44 years; School C has 2026 − 1968 = 58 years (over 50), meeting both."},
          {"loai":"bang","cot":[{"vi":"Trường","en":"School"},{"vi":"Năm lập","en":"Founded"}],"hang":[["A","1895"],["B","1982"],["C","1968"],["D","1900"]],"alt":{"vi":"Bảng năm thành lập 4 trường: A năm 1895; B năm 1982; C năm 1968; D năm 1900.","en":"Table of 4 schools' founding years: A 1895, B 1982, C 1968, D 1900."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);
