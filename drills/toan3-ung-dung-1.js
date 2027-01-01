/* Bộ luyện Toán 3 trong đời thực, phần 1: 21 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan3-ung-dung.test.js.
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
    'nhiet-ke': function (h) {
      var n = h.cot.length, s = '', most = 1;
      h.cot.forEach(function (c, i) {
        var cx = 200 + (i - (n - 1) / 2) * 124 + 12, Y = function (d) { return 226 - d * 4; }, d;
        s += box(cx - 9, 16, 18, 222, '#ffffff', INK, 9) + box(cx - 5, Y(c.do), 10, 238 - Y(c.do), RED, RED, 0, ' data-part="level"') + dot(cx, 244, 14, RED);
        for (d = 0; d <= 50; d += 2) s += ln(cx - (d % 10 ? 18 : 24), Y(d), cx - 11, Y(d), INK, d % 10 ? 1.5 : 2.5, ' data-deg="' + d + '"');
        for (d = 0; d <= 50; d += 10) s += tx(cx - 29, Y(d) + 7, String(d), 'end');
        s += tx(cx + 14, 34, '°C', 'start') + label(cx - 8, 286, c.nhan, 11); most = Math.max(most, rows(c.nhan, 11));
      });
      return [278 + most * 23, s];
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

  KL.toan3UngDung1Drills = [
    {
      id: "toan3-ud-so-tinh", title: {"vi":"Toán 3 · Số và phép tính trong đời thực (đến 10 000)","en":"Maths 3 · Numbers in real life (to 10 000)"}, goal: GOAL,
      levels: [
        lv("n4-read", "Đọc, viết số có bốn chữ số", "Reading and writing four-digit numbers"),
        lv("n4-compare", "So sánh số có bốn chữ số", "Comparing four-digit numbers"),
        lv("n4-round", "Làm tròn đến hàng chục, hàng trăm", "Rounding to tens and hundreds"),
        lv("o4-addsub", "Cộng, trừ trong phạm vi 10 000", "Adding and subtracting within 10 000"),
        lv("o4-muldiv", "Nhân, chia số có bốn chữ số", "Multiplying and dividing four-digit numbers"),
        lv("mo-count", "Đếm và đổi tiền", "Counting and swapping money"),
        lv("mo-change", "Tính tiền thối", "Working out change")
      ],
      questions: [
        q("n4-read-tt1", "m3-numbers-10000", 1,
          {"vi":"Nhìn bảng thống kê giả sử ở thư viện trường. Số cuốn truyện tranh trong bảng được đọc là gì?","en":"Look at the sample school library table. How is the number of comic books read in words?"},
          {"vi":"Ba nghìn không trăm bốn mươi lăm","en":"Three thousand and forty-five"},
          [{"vi":"Ba nghìn bốn trăm linh năm","en":"Three thousand four hundred and five","loi":{"vi":"Chữ số 4 đang đứng ở hàng chục, không phải hàng trăm. Xem kĩ hàng trăm là chữ số mấy.","en":"The digit 4 is in the tens place, not hundreds. Check which digit is in the hundreds place."}},
            {"vi":"Ba nghìn không trăm bốn mươi năm","en":"Three thousand forty-five hundred","loi":{"vi":"Khi chữ số 5 đứng ở hàng đơn vị sau hàng chục khác 0, tiếng Việt đọc là \"lăm\", không đọc là \"năm\".","en":"Check the place values carefully: 3 thousands, 0 hundreds, 4 tens, 5 ones."}},
            {"vi":"Ba trăm bốn mươi lăm","en":"Three hundred and forty-five","loi":{"vi":"Số này có bốn chữ số nên chữ số 3 đứng ở hàng nghìn, không phải hàng trăm.","en":"This is a four-digit number, so 3 is in the thousands place, not hundreds."}}],
          {"vi":"Số 3 045 gồm 3 nghìn, 0 trăm, 4 chục và 5 đơn vị, đọc là ba nghìn không trăm bốn mươi lăm.","en":"3 045 has 3 thousands, 0 hundreds, 4 tens, and 5 ones: three thousand and forty-five."},
          {"loai":"bang","cot":[{"vi":"Loại sách","en":"Book type"},{"vi":"Số cuốn","en":"Count"}],"hang":[[{"vi":"Truyện tranh","en":"Comics"},"3 045"],[{"vi":"Sách khoa học","en":"Science"},"2 508"]],"alt":{"vi":"Bảng thống kê thư viện giả sử: Truyện tranh 3 045 cuốn, Sách khoa học 2 508 cuốn.","en":"Sample library table: Comics 3 045 books, Science 2 508 books."}}),
        q("n4-read-tt2", "m3-numbers-10000", 3,
          {"vi":"Ở nhà sách, cô thu ngân đọc mã đơn hàng là \"bốn nghìn không trăm linh chín\". Bạn Hà viết vào giấy là 409. Bạn Hà làm sai ở đâu?","en":"At a bookstore, the cashier reads order code 'four thousand and nine'. Ha writes 409. Where did Ha go wrong?"},
          {"vi":"Thiếu một chữ số 0 giữ chỗ nên viết nhầm thành 409","en":"Missed a placeholder zero and wrote 409 instead"},
          [{"vi":"Bạn Hà viết đúng vì hàng trăm là 0 không cần ghi","en":"Ha is right because a zero in hundreds can be skipped","loi":{"vi":"Số có hàng nghìn phải đủ 4 chữ số; hàng nào trống vẫn phải ghi 0 để giữ chỗ.","en":"A number in the thousands needs 4 digits; empty places must keep a 0."}},
            {"vi":"Chữ số 9 phải đứng ở hàng chục thành số 4 090","en":"The digit 9 belongs in the tens place as 4 090","loi":{"vi":"\"Linh chín\" nghĩa là 0 chục và 9 đơn vị, không phải 9 chục.","en":"Nine ones means 0 tens and 9 ones, not 9 tens."}},
            {"vi":"Chữ số 9 phải đứng ở hàng trăm thành số 4 900","en":"The digit 9 belongs in the hundreds place, making 4 900","loi":{"vi":"\"Không trăm\" nghĩa là hàng trăm là 0, nên 9 không đứng ở đó. Nghe lại phần sau chữ \"linh\".","en":"\"No hundreds\" means the hundreds digit is 0, so 9 does not go there. Look at the ones place."}}],
          {"vi":"\"Bốn nghìn không trăm linh chín\" gồm 4 nghìn, 0 trăm, 0 chục, 9 đơn vị, viết đúng là 4 009; Hà thiếu một chữ số 0 giữ chỗ.","en":"'Four thousand and nine' has 4 thousands, 0 hundreds, 0 tens, and 9 ones (4 009); Ha missed one placeholder zero."}),
        q("n4-compare-tt1", "m3-numbers-10000", 0,
          {"vi":"Nhìn bảng độ dài giả sử của bốn tuyến đường đạp xe trong công viên. Tuyến đường nào ngắn nhất?","en":"Look at the sample lengths of four park cycling routes. Which route is the shortest?"},
          {"vi":"Đường Rừng (5 999 m)","en":"Forest Road (5 999 m)"},
          [{"vi":"Đường Hoa (6 408 m)","en":"Flower Road (6 408 m)","loi":{"vi":"Đừng chỉ nhìn chữ số 0 ở hàng chục. Hãy so chữ số hàng nghìn của cả bốn tuyến trước.","en":"Do not look only at the zero in the tens place. Compare the thousands digits first."}},
            {"vi":"Đường Xanh (6 480 m)","en":"Green Road (6 480 m)","loi":{"vi":"Số này có 6 nghìn, vẫn lớn hơn tuyến có 5 nghìn. So lại hàng nghìn trong bảng.","en":"This has 6 thousands, which is greater than a route with 5 thousands. Re-check the table."}},
            {"vi":"Đường Ven Hồ (6 804 m)","en":"Lake Road (6 804 m)","loi":{"vi":"Đây là tuyến dài nhất chứ không phải ngắn nhất. Đề hỏi tuyến đường ngắn nhất.","en":"That is the longest route, not the shortest. Find the smallest number."}}],
          {"vi":"So hàng nghìn trước: 5 bé hơn 6 nên 5 999 bé nhất trong bốn số. Vậy Đường Rừng ngắn nhất.","en":"Compare thousands first: 5 is less than 6, so 5 999 is the smallest. Forest Road is shortest."},
          {"loai":"bang","cot":[{"vi":"Tuyến đường","en":"Route"},{"vi":"Độ dài (m)","en":"Length (m)"}],"hang":[[{"vi":"Đường Xanh","en":"Green Road"},"6 480"],[{"vi":"Đường Hoa","en":"Flower Road"},"6 408"],[{"vi":"Đường Ven Hồ","en":"Lake Road"},"6 804"],[{"vi":"Đường Rừng","en":"Forest Road"},"5 999"]],"alt":{"vi":"Bảng độ dài đường đạp xe giả sử (m): Đường Xanh 6 480, Đường Hoa 6 408, Đường Ven Hồ 6 804, Đường Rừng 5 999.","en":"Sample cycling route lengths (m): Green Road 6 480, Flower Road 6 408, Lake Road 6 804, Forest Road 5 999."}}),
        q("n4-compare-tt2", "m3-numbers-10000", 2,
          {"vi":"Nhìn bảng kết quả đi bộ buổi sáng giả sử của ba bạn. Xếp tên ba bạn theo số bước chân từ nhiều nhất đến ít nhất.","en":"Look at the sample morning walk table. Order the three students from most steps to fewest steps."},
          {"vi":"Nga, Huy, Bình","en":"Nga, Huy, Binh"},
          [{"vi":"Bình, Huy, Nga","en":"Binh, Huy, Nga","loi":{"vi":"Thứ tự này đang xếp từ ít nhất đến nhiều nhất. Đề yêu cầu xếp từ nhiều nhất đến ít nhất.","en":"This order goes from fewest to most. The question asks for most to fewest."}},
            {"vi":"Huy, Nga, Bình","en":"Huy, Nga, Binh","loi":{"vi":"Huy và Nga đều có 7 nghìn 6 trăm. Hãy so tiếp chữ số hàng chục của hai bạn.","en":"Huy and Nga both have 7 thousands and 6 hundreds. Compare their tens digits next."}},
            {"vi":"Nga, Bình, Huy","en":"Nga, Binh, Huy","loi":{"vi":"Không xếp theo cột tuổi. Hãy so chữ số hàng trăm của Bình và Huy ở cột bước chân.","en":"Do not sort by age. Compare Binh's and Huy's hundreds digits in the steps column."}}],
          {"vi":"So cột bước chân từ trái sang phải: 7 630 lớn nhất, đến 7 603 rồi 7 360. Thứ tự là Nga, Huy, Bình.","en":"Comparing steps from left to right: 7 630 is greatest, then 7 603, then 7 360. Order: Nga, Huy, Binh."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Runner"},{"vi":"Tuổi","en":"Age"},{"vi":"Bước chân","en":"Steps"}],"hang":[["Bình","9","7 360"],["Huy","8","7 603"],["Nga","9","7 630"]],"alt":{"vi":"Bảng đi bộ giả sử: Bình 9 tuổi 7 360 bước, Huy 8 tuổi 7 603 bước, Nga 9 tuổi 7 630 bước.","en":"Sample walking table: Binh age 9 with 7 360 steps, Huy age 8 with 7 603 steps, Nga age 9 with 7 630 steps."}}),
        q("n4-round-tt1", "m3-numbers-10000", 2,
          {"vi":"Nhìn bảng số vé giả sử bán được ở hội chợ trường. Làm tròn số vé gian hàng Câu cá đến hàng trăm thì được khoảng bao nhiêu vé?","en":"Look at the sample school fair ticket table. Rounded to the nearest hundred, about how many tickets did Fishing sell?"},
          {"vi":"3 400 vé","en":"3 400 tickets"},
          [{"vi":"3 500 vé","en":"3 500 tickets","loi":{"vi":"Làm tròn đến hàng trăm thì nhìn chữ số hàng chục, không nhìn chữ số 9 ở hàng đơn vị.","en":"To round to the nearest hundred, check the tens digit, not the 9 in the ones place."}},
            {"vi":"3 450 vé","en":"3 450 tickets","loi":{"vi":"Số này là kết quả làm tròn đến hàng chục. Đề hỏi làm tròn đến hàng trăm.","en":"That rounds to the nearest ten. The question asks to round to the nearest hundred."}},
            {"vi":"2 800 vé","en":"2 800 tickets","loi":{"vi":"Số này là làm tròn của gian hàng Ném vòng. Xem lại đúng hàng Câu cá trong bảng.","en":"That is the rounded number for Ring toss. Check the Fishing row instead."}}],
          {"vi":"Gian hàng Câu cá bán 3 449 vé. Chữ số hàng chục là 4 (bé hơn 5) nên làm tròn xuống đến hàng trăm được 3 400 vé.","en":"Fishing sold 3 449 tickets. The tens digit is 4 (less than 5), so rounding down to the nearest hundred gives 3 400."},
          {"loai":"bang","cot":[{"vi":"Gian hàng","en":"Booth"},{"vi":"Số vé bán","en":"Tickets"}],"hang":[[{"vi":"Ném vòng","en":"Ring toss"},"2 764"],[{"vi":"Câu cá","en":"Fishing"},"3 449"]],"alt":{"vi":"Bảng số vé hội chợ giả sử: Ném vòng 2 764 vé, Câu cá 3 449 vé.","en":"Sample fair tickets table: Ring toss 2 764 tickets, Fishing 3 449 tickets."}}),
        q("n4-round-tt2", "m3-numbers-10000", 0,
          {"vi":"Giả sử bảo tàng đón 4 652 lượt khách sáng Thứ Bảy và 3 238 lượt khách chiều Thứ Bảy. Làm tròn mỗi số đến hàng trăm rồi cộng nhẩm thì cả ngày có khoảng bao nhiêu lượt?","en":"Suppose a museum gets 4 652 morning visitors and 3 238 afternoon visitors on Saturday. Round each to the nearest hundred and add. About how many visitors in total?"},
          {"vi":"7 900 lượt","en":"7 900 visitors"},
          [{"vi":"7 800 lượt","en":"7 800 visitors","loi":{"vi":"Số 4 652 có chữ số hàng chục là 5 nên phải làm tròn lên, không làm tròn xuống.","en":"4 652 has 5 in the tens place, so it rounds up, not down."}},
            {"vi":"8 000 lượt","en":"8 000 visitors","loi":{"vi":"Số 3 238 có chữ số hàng chục là 3 (bé hơn 5) nên làm tròn xuống, không nhìn chữ số 8 ở hàng đơn vị.","en":"3 238 has 3 in the tens place (less than 5), so it rounds down; ignore the 8 in the ones place."}},
            {"vi":"7 000 lượt","en":"7 000 visitors","loi":{"vi":"Cách này đã bỏ hết phần trăm của hai số. Hãy làm tròn từng số đến hàng trăm rồi cộng lại.","en":"This dropped the hundreds from both numbers. Round each number to the nearest hundred first."}}],
          {"vi":"Làm tròn đến hàng trăm: 4 652 thành 4 700 (hàng chục là 5); 3 238 thành 3 200 (hàng chục là 3). Tổng ước lượng là 4 700 + 3 200 = 7 900 lượt.","en":"Rounded to hundreds: 4 652 → 4 700 and 3 238 → 3 200. The estimated total is 4 700 + 3 200 = 7 900."}),
        q("o4-addsub-tt1", "m3-ops-10000", 3,
          {"vi":"Nhìn bảng số cây con giả sử ở hai khu vườn. Bạn Khang cộng tìm tổng số cây của cả hai vườn và tính ra 5 050 cây. Bạn Khang làm sai ở đâu?","en":"Look at the sample seedlings table for two gardens. Khang adds them to find the total and gets 5 050 seedlings. Where did Khang go wrong?"},
          {"vi":"Cộng quên nhớ ở các hàng nên tổng bị thiếu","en":"Forgot to carry between places, making the sum too small"},
          [{"vi":"Khang đã làm phép trừ thay vì phép cộng hai vườn","en":"Khang subtracted the two gardens instead of adding","loi":{"vi":"Nếu trừ thì kết quả chỉ hơn 1 000 cây. Đặt tính cộng lại từng hàng xem hàng nào cần nhớ.","en":"Subtracting would give just over 1 000. Add column by column to see where carrying was missed."}},
            {"vi":"Khang đặt tính lệch cột hàng đơn vị sang hàng chục","en":"Khang misaligned the ones column under the tens","loi":{"vi":"Cả hai số đều có bốn chữ số nên các hàng thẳng nhau. Cộng lại từng hàng, xem hàng nào được từ 10 trở lên.","en":"Both numbers have four digits, so the columns line up. Add each column again and look for sums of 10 or more."}},
            {"vi":"Bạn Khang cộng đúng, không sai ở hàng nào","en":"Khang added correctly with no mistake","loi":{"vi":"Thử ước lượng: hơn 3 600 cộng hơn 2 400 phải vượt quá 6 000. Đặt tính lại từ phải sang trái.","en":"Estimate: over 3 600 plus over 2 400 must exceed 6 000. Re-add from right to left."}}],
          {"vi":"Đặt tính đúng: 3 685 + 2 475 = 6 160 cây (nhớ 1 ở hàng đơn vị, hàng chục và hàng trăm). Khang quên cộng số nhớ nên ra 5 050.","en":"Correct sum: 3 685 + 2 475 = 6 160 (carrying 1 in ones, tens, and hundreds). Khang forgot to carry and got 5 050."},
          {"loai":"bang","cot":[{"vi":"Khu vườn","en":"Garden"},{"vi":"Số cây con","en":"Seedlings"}],"hang":[[{"vi":"Vườn cam","en":"Orange"},"3 685"],[{"vi":"Vườn bưởi","en":"Pomelo"},"2 475"]],"alt":{"vi":"Bảng số cây con giả sử: Vườn cam 3 685 cây, Vườn bưởi 2 475 cây.","en":"Sample seedlings table: Orange garden 3 685, Pomelo garden 2 475."}}),
        q("o4-addsub-tt2", "m3-ops-10000", 1,
          {"vi":"Giả sử bố chở bé Dũng đi học qua hai chặng như hình. Đường tắt lúc về ngắn hơn tổng quãng đường đi là 940 m. Đường tắt dài bao nhiêu mét?","en":"Suppose Dad drives Dung to school along the two legs shown. The shortcut home is 940 m shorter than the total route to school. How long is the shortcut?"},
          {"vi":"3 580 m","en":"3 580 m"},
          [{"vi":"4 520 m","en":"4 520 m","loi":{"vi":"Số này mới là tổng hai chặng đường đi học. Cần làm thêm bước trừ phần ngắn hơn.","en":"That is only the total route to school. Subtract the shorter difference next."}},
            {"vi":"5 460 m","en":"5 460 m","loi":{"vi":"Cách này cộng thêm 940 m thay vì trừ bớt. Đường tắt ngắn hơn nên kết quả phải bé hơn đường đi.","en":"This added 940 m instead of subtracting. A shortcut must be shorter than the full route."}},
            {"vi":"4 580 m","en":"4 580 m","loi":{"vi":"Khi trừ có nhớ sang hàng nghìn, số này quên trừ 1 nhớ. Thử cộng lại với 940 m để kiểm tra.","en":"This forgot to subtract the regrouped 1 in the thousands place. Add 940 m back to check."}}],
          {"vi":"Tổng đường đi: 1 850 + 2 670 = 4 520 m. Đường tắt dài: 4 520 − 940 = 3 580 m.","en":"Total route: 1 850 + 2 670 = 4 520 m. Shortcut length: 4 520 − 940 = 3 580 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường đến trường","en":"Route to school"},"chang":[{"vi":"1 850 m","en":"1 850 m"},{"vi":"2 670 m","en":"2 670 m"}]}],"alt":{"vi":"Sơ đồ Đường đến trường gồm hai chặng nối tiếp: 1 850 m và 2 670 m.","en":"Route to school diagram with two legs: 1 850 m and 2 670 m."}}),
        q("o4-muldiv-tt1", "m3-ops-10000", 1,
          {"vi":"Nhìn bảng số tem trong mỗi hộp giả sử ở bưu điện. Nếu đóng gói 6 hộp tem hoa giống nhau thì có tất cả bao nhiêu con tem hoa?","en":"Look at the sample post office stamp table. How many flower stamps are in 6 identical boxes?"},
          {"vi":"7 248 con tem","en":"7 248 stamps"},
          [{"vi":"7 208 con tem","en":"7 208 stamps","loi":{"vi":"Cách này quên cộng số nhớ từ hàng đơn vị vào hàng chục. Kiểm tra lại lượt nhân 6 với 8 và 0.","en":"This forgot to add the carry from the ones to the tens place. Re-check 6 × 8 and the tens digit."}},
            {"vi":"6 248 con tem","en":"6 248 stamps","loi":{"vi":"Cách này quên cộng 1 nhớ từ hàng trăm sang hàng nghìn. Thử chia lại cho 6 để kiểm tra.","en":"This missed carrying 1 from the hundreds to the thousands place. Divide by 6 to check."}},
            {"vi":"8 700 con tem","en":"8 700 stamps","loi":{"vi":"Số này tính cho 6 hộp tem chim. Đề hỏi số con tem hoa ở hàng đầu tiên.","en":"That is for 6 boxes of bird stamps. Check the flower stamps row in the table."}}],
          {"vi":"Mỗi hộp tem hoa có 1 208 con tem. 6 hộp có 1 208 × 6 = 7 248 con tem (thử lại: 7 248 : 6 = 1 208).","en":"Each box has 1 208 flower stamps. 6 boxes have 1 208 × 6 = 7 248 stamps (check: 7 248 ÷ 6 = 1 208)."},
          {"loai":"bang","cot":[{"vi":"Loại tem","en":"Stamp"},{"vi":"Số tem / hộp","en":"Per box"}],"hang":[[{"vi":"Tem hoa","en":"Flower"},"1 208"],[{"vi":"Tem chim","en":"Bird"},"1 450"]],"alt":{"vi":"Bảng số tem mỗi hộp giả sử: Tem hoa 1 208, Tem chim 1 450.","en":"Sample stamps per box table: Flower 1 208, Bird 1 450."}}),
        q("o4-muldiv-tt2", "m3-ops-10000", 3,
          {"vi":"Chuẩn bị làm bánh liên hoan lớp, mẹ có 3 624 g bột và 500 g đường trắng. Mẹ chia đều toàn bộ số bột vào 4 túi như nhau. Mỗi túi có bao nhiêu gam bột?","en":"For a class bake, Mum has 3 624 g of flour and 500 g of sugar. She divides all the flour equally into 4 bags. How many grams of flour are in each bag?"},
          {"vi":"906 g","en":"906 g"},
          [{"vi":"96 g","en":"96 g","loi":{"vi":"Khi hạ chữ số 2 bé hơn 4 thì quên viết chữ số 0 vào thương. Nhân lại với 4 sẽ thấy thiếu hàng trăm.","en":"When bringing down 2 (less than 4), a 0 was skipped in the quotient. Multiply by 4 to check."}},
            {"vi":"1 031 g","en":"1 031 g","loi":{"vi":"Cách này cộng cả 500 g đường vào bột rồi mới chia. Đề chỉ hỏi số gam bột trong mỗi túi.","en":"This added the 500 g of sugar before dividing. Only divide the flour."}},
            {"vi":"960 g","en":"960 g","loi":{"vi":"Chữ số 0 bị đặt nhầm ra hàng đơn vị thay vì hàng chục. Đặt tính chia lại từng lượt hạ.","en":"The zero was placed in the ones place instead of the tens place. Re-check each division step."}}],
          {"vi":"Chỉ chia số bột, không cộng số đường: 3 624 : 4 = 906 g (thử lại: 906 × 4 = 3 624).","en":"Divide only the flour, ignoring the sugar: 3 624 ÷ 4 = 906 g (check: 906 × 4 = 3 624)."}),
        q("mo-count-tt1", "m3-money", 0,
          {"vi":"Nhìn bảng số tiền trong ví của Khoa và Vy ở căng tin (giả sử). Khoa nói mình có nhiều tiền hơn vì có 3 tờ còn Vy chỉ có 1 tờ. Bạn Khoa làm sai ở đâu?","en":"Look at Khoa's and Vy's sample canteen cash. Khoa says he has more money because 3 bills beat 1 bill. Where did Khoa go wrong?"},
          {"vi":"Đếm số tờ tiền mà không tính tổng giá trị các tờ","en":"Counted the number of bills instead of their total value"},
          [{"vi":"Tính nhầm 3 tờ 2 000 đồng thành 8 000 đồng","en":"Miscomputed three 2 000 VND bills as 8 000 VND","loi":{"vi":"Khoa chưa cộng giá trị các tờ mà chỉ so 3 tờ với 1 tờ. Hãy tính tổng tiền mỗi bạn.","en":"Khoa did not add the bill values; he only compared 3 bills to 1. Find each student's total."}},
            {"vi":"Khoa nói đúng vì 3 tờ luôn nhiều tiền hơn 1 tờ","en":"Khoa is right because 3 bills are always worth more","loi":{"vi":"Số tờ nhiều chưa chắc nhiều tiền hơn. Cần so tổng mệnh giá các tờ của mỗi bạn.","en":"More bills do not always mean more money. Compare the total value of each student's bills."}},
            {"vi":"Khoa và Vy có số tiền bằng nhau vì đều là tiền giấy","en":"Khoa and Vy have equal money since both hold bills","loi":{"vi":"Mỗi tờ có mệnh giá khác nhau ghi trên mặt tờ tiền. Hãy tính tổng tiền của từng bạn.","en":"Each bill has a different face value printed on it. Calculate each student's total."}}],
          {"vi":"Khoa có 3 × 2 000 = 6 000 đồng, ít hơn 10 000 đồng của Vy. Muốn so sánh tiền phải cộng giá trị các tờ, không đếm số tờ.","en":"Khoa has 3 × 2 000 = 6 000 VND, less than Vy's 10 000 VND. Compare total value, not the number of bills."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Tiền trong ví","en":"Cash in wallet"}],"hang":[["Khoa",{"vi":"3 tờ 2 000 đ","en":"3 × 2 000 VND"}],["Vy",{"vi":"1 tờ 10 000 đ","en":"1 × 10 000 VND"}]],"alt":{"vi":"Bảng tiền trong ví giả sử: Khoa có 3 tờ 2 000 đồng, Vy có 1 tờ 10 000 đồng.","en":"Sample wallet table: Khoa has three 2 000 VND bills, Vy has one 10 000 VND bill."}}),
        q("mo-count-tt2", "m3-money", 2,
          {"vi":"Ở nhà sách, bé Linh có 1 tờ 20 000 đồng và 1 tờ 5 000 đồng. Linh định mua một quyển truyện giá 18 000 đồng và một hộp sáp màu. Muốn biết Linh có đủ tiền không, còn thiếu điều gì?","en":"At a bookstore, Linh has a 20 000 VND bill and a 5 000 VND bill. She wants an 18 000 VND storybook and a box of crayons. What is missing to know if she has enough?"},
          {"vi":"Giá tiền của hộp sáp màu Linh định mua","en":"The price of the box of crayons Linh wants"},
          [{"vi":"Số tờ tiền lẻ mà cô bán hàng đang có","en":"How many small bills the cashier currently has","loi":{"vi":"Tiền lẻ của quầy không quyết định tổng tiền Linh phải trả. Xem món nào chưa biết giá.","en":"The cashier's bills do not change the total price. Check which item has no price."}},
            {"vi":"Không thiếu gì, chắc chắn đủ vì có 25 000 đồng","en":"Nothing missing, 25 000 VND is surely enough","loi":{"vi":"Sau khi trả tiền truyện, Linh còn lại một phần nhỏ; nếu hộp sáp màu đắt hơn phần đó thì sẽ thiếu.","en":"After paying for the storybook, only a small amount remains; the crayons might cost more."}},
            {"vi":"Số trang của quyển truyện Linh chọn mua","en":"The number of pages in Linh's storybook","loi":{"vi":"Số trang truyện không cho biết tổng số tiền hai món đồ. Tìm thông tin về giá tiền còn thiếu.","en":"Page count does not tell the total cost. Find the missing price information."}}],
          {"vi":"Linh có 20 000 + 5 000 = 25 000 đồng. Quyển truyện giá 18 000 đồng, còn dư 7 000 đồng, nên cần biết giá hộp sáp màu mới kết luận được.","en":"Linh has 20 000 + 5 000 = 25 000 VND. The book is 18 000 VND, leaving 7 000 VND, so we need the crayon price."}),
        q("mo-change-tt1", "m3-money", 2,
          {"vi":"Nhìn bảng giá giả sử ở tiệm bánh. Mẹ mua 1 hộp bánh bông lan và đưa 1 tờ 50 000 đồng. Mẹ nhận lại bao nhiêu tiền thối?","en":"Look at the sample bakery price table. Mum buys 1 box of sponge cake and pays with a 50 000 VND bill. How much change does she get?"},
          {"vi":"26 000 đồng","en":"26 000 VND"},
          [{"vi":"36 000 đồng","en":"36 000 VND","loi":{"vi":"Cách này trừ quên nhớ sang hàng chục nghìn. Thử cộng lại với giá bánh xem có ra 50 000 đồng không.","en":"This forgot to regroup in the ten-thousands place. Add back the cake price to check if it reaches 50 000."}},
            {"vi":"32 000 đồng","en":"32 000 VND","loi":{"vi":"Số này là tiền thối khi mua bánh su kem. Kiểm tra lại đúng hàng của bánh bông lan trong bảng.","en":"That is the change for cream puffs. Check the sponge cake row in the table."}},
            {"vi":"74 000 đồng","en":"74 000 VND","loi":{"vi":"Số này đã cộng tiền đưa với giá bánh. Muốn tìm tiền thối phải lấy tiền đưa trừ đi giá bán.","en":"This added the payment and the price. Subtract the price from the amount paid to find change."}}],
          {"vi":"Bánh bông lan giá 24 000 đồng. Tiền thối là 50 000 − 24 000 = 26 000 đồng (thử lại: 26 000 + 24 000 = 50 000).","en":"Sponge cake costs 24 000 VND. Change is 50 000 − 24 000 = 26 000 VND (check: 26 000 + 24 000 = 50 000)."},
          {"loai":"bang","cot":[{"vi":"Món bánh","en":"Bakery item"},{"vi":"Giá bán","en":"Price"}],"hang":[[{"vi":"Bánh su kem","en":"Cream puff"},{"vi":"18 000 đồng","en":"18 000 VND"}],[{"vi":"Bánh bông lan","en":"Sponge cake"},{"vi":"24 000 đồng","en":"24 000 VND"}]],"alt":{"vi":"Bảng giá tiệm bánh giả sử: Bánh su kem 18 000 đồng, Bánh bông lan 24 000 đồng.","en":"Sample bakery price table: Cream puff 18 000 VND, Sponge cake 24 000 VND."}}),
        q("mo-change-tt2", "m3-money", 0,
          {"vi":"Nhìn bảng giá trái cây ngoài chợ (giả sử). Mẹ mua 1 túi cam sành và 1 túi ổi tươi, không mua xoài. Mẹ đưa 1 tờ 100 000 đồng thì được thối bao nhiêu?","en":"Look at the sample market fruit prices. Mum buys 1 bag of oranges and 1 bag of guavas, no mangoes. She pays with 100 000 VND. What is her change?"},
          {"vi":"64 000 đồng","en":"64 000 VND"},
          [{"vi":"36 000 đồng","en":"36 000 VND","loi":{"vi":"Số này mới là tổng tiền hai túi quả mẹ mua. Hãy tính thêm bước trừ từ 100 000 đồng.","en":"That is only the total cost of the two bags. Complete the subtraction from 100 000 VND."}},
            {"vi":"74 000 đồng","en":"74 000 VND","loi":{"vi":"Cách này trừ quên nhớ sang hàng chục nghìn. Thử cộng lại với tổng tiền hai túi quả để kiểm tra.","en":"This missed regrouping in the ten-thousands place. Add back the two-bag total to check."}},
            {"vi":"65 000 đồng","en":"65 000 VND","loi":{"vi":"Số này là tiền thối nếu mua xoài chín. Đề nói mẹ chỉ mua cam sành và ổi tươi.","en":"That is the change for buying mangoes. Mum only bought oranges and guavas."}}],
          {"vi":"Tổng tiền cam và ổi là 22 000 + 14 000 = 36 000 đồng. Tiền thối là 100 000 − 36 000 = 64 000 đồng.","en":"Oranges and guavas total 22 000 + 14 000 = 36 000 VND. Change is 100 000 − 36 000 = 64 000 VND."},
          {"loai":"bang","cot":[{"vi":"Loại quả","en":"Fruit"},{"vi":"Giá 1 túi","en":"Per bag"}],"hang":[[{"vi":"Cam sành","en":"Oranges"},{"vi":"22 000 đồng","en":"22 000 VND"}],[{"vi":"Ổi tươi","en":"Guavas"},{"vi":"14 000 đồng","en":"14 000 VND"}],[{"vi":"Xoài chín","en":"Mangoes"},{"vi":"35 000 đồng","en":"35 000 VND"}]],"alt":{"vi":"Bảng giá trái cây giả sử: Cam sành 22 000 đồng, Ổi tươi 14 000 đồng, Xoài chín 35 000 đồng.","en":"Sample fruit price table: Oranges 22 000 VND, Guavas 14 000 VND, Mangoes 35 000 VND."}})
      ]
    },
    {
      id: "toan3-ud-so-lon", title: {"vi":"Toán 3 · Số lớn trong đời thực (đến 100 000)","en":"Maths 3 · Big numbers in real life (to 100 000)"}, goal: GOAL,
      levels: [
        lv("n5-read", "Đọc, viết số có năm chữ số", "Reading and writing five-digit numbers"),
        lv("n5-compare", "So sánh số có năm chữ số", "Comparing five-digit numbers"),
        lv("n5-round", "Làm tròn đến hàng nghìn, chục nghìn", "Rounding to thousands and ten thousands"),
        lv("o5-add", "Cộng trong phạm vi 100 000", "Adding within 100 000"),
        lv("o5-sub", "Trừ trong phạm vi 100 000", "Subtracting within 100 000"),
        lv("o5-story", "Chọn phép cộng hay phép trừ", "Choosing to add or subtract")
      ],
      questions: [
        q("n5-read-tt1", "m3-numbers-100000", 3,
          {"vi":"Nhìn bảng thống kê lượt khách đi xe buýt trong tuần (giả sử). Số lượt khách của Tuyến 08 được đọc là gì?","en":"Look at the sample weekly bus rider table. How is the number of riders on Line 08 read in words?"},
          {"vi":"Năm mươi nghìn ba trăm linh bảy","en":"Fifty thousand three hundred and seven"},
          [{"vi":"Năm nghìn ba trăm linh bảy","en":"Five thousand three hundred and seven","loi":{"vi":"Số này có năm chữ số nên chữ số 5 ở hàng chục nghìn, không phải hàng nghìn.","en":"This is a five-digit number, so 5 is in the ten-thousands place, not thousands."}},
            {"vi":"Năm mươi nghìn ba trăm bảy mươi","en":"Fifty thousand three hundred and seventy","loi":{"vi":"Chữ số 7 đứng ở hàng đơn vị, không phải hàng chục. Kiểm tra chữ số ở hàng chục.","en":"The digit 7 is in the ones place, not the tens place. Check the tens digit."}},
            {"vi":"Năm mươi ba nghìn không trăm linh bảy","en":"Fifty-three thousand and seven","loi":{"vi":"Hàng nghìn là chữ số 0, còn chữ số 3 đứng ở hàng trăm. Đọc tách phần nghìn trước.","en":"The thousands digit is 0, and 3 is in the hundreds place. Read the thousands part first."}}],
          {"vi":"Số 50 307 gồm 5 chục nghìn, 0 nghìn, 3 trăm, 0 chục, 7 đơn vị, đọc là năm mươi nghìn ba trăm linh bảy.","en":"50 307 has 50 thousands, 3 hundreds, 0 tens, and 7 ones: fifty thousand three hundred and seven."},
          {"loai":"bang","cot":[{"vi":"Tuyến xe","en":"Bus line"},{"vi":"Lượt khách","en":"Riders"}],"hang":[[{"vi":"Tuyến 08","en":"Line 08"},"50 307"],[{"vi":"Tuyến 12","en":"Line 12"},"53 070"]],"alt":{"vi":"Bảng lượt khách xe buýt giả sử: Tuyến 08 có 50 307 lượt, Tuyến 12 có 53 070 lượt.","en":"Sample bus rider table: Line 08 has 50 307 riders, Line 12 has 53 070 riders."}}),
        q("n5-read-tt2", "m3-numbers-100000", 1,
          {"vi":"Nhìn bảng số phiếu rút thăm giả sử của hai hội chợ. Giá trị chữ số 6 ở hội chợ Mùa Thu lớn hơn giá trị chữ số 6 ở hội chợ Mùa Xuân bao nhiêu đơn vị?","en":"Look at the sample raffle tickets for two fairs. How much greater is the value of digit 6 in Autumn than in Spring?"},
          {"vi":"54 000 đơn vị","en":"54 000"},
          [{"vi":"0 đơn vị","en":"0","loi":{"vi":"Cùng là chữ số 6 nhưng đứng ở hai hàng khác nhau nên giá trị khác nhau. Xác định hàng của mỗi chữ số 6.","en":"The same digit 6 has different values in different places. Find the place of each 6."}},
            {"vi":"5 400 đơn vị","en":"5 400","loi":{"vi":"Số này thiếu một chữ số 0 ở mỗi giá trị. Đếm hàng từ phải sang cho hai số có năm chữ số.","en":"Each place value is missing a zero. Count places from right to left for five-digit numbers."}},
            {"vi":"66 000 đơn vị","en":"66 000","loi":{"vi":"Cách này đã cộng hai giá trị thay vì tìm phần lớn hơn. Hãy lấy giá trị lớn trừ giá trị bé.","en":"This added the two values instead of finding the difference. Subtract the smaller value from the larger."}}],
          {"vi":"Ở 64 280, chữ số 6 ở hàng chục nghìn có giá trị 60 000. Ở 46 820, chữ số 6 ở hàng nghìn có giá trị 6 000. Hiệu là 60 000 − 6 000 = 54 000.","en":"In 64 280, digit 6 is worth 60 000; in 46 820, digit 6 is worth 6 000. Difference: 60 000 − 6 000 = 54 000."},
          {"loai":"bang","cot":[{"vi":"Hội chợ","en":"Fair"},{"vi":"Số phiếu","en":"Tickets"}],"hang":[[{"vi":"Mùa Xuân","en":"Spring"},"46 820"],[{"vi":"Mùa Thu","en":"Autumn"},"64 280"]],"alt":{"vi":"Bảng số phiếu hội chợ giả sử: Mùa Xuân 46 820 phiếu, Mùa Thu 64 280 phiếu.","en":"Sample fair ticket table: Spring 46 820 tickets, Autumn 64 280 tickets."}}),
        q("n5-compare-tt1", "m3-numbers-100000", 1,
          {"vi":"Nhìn bảng số đầu sách giả sử ở bốn thư viện quận. Thư viện nào có nhiều đầu sách nhất?","en":"Look at the sample book titles in four district libraries. Which library has the most titles?"},
          {"vi":"Thư viện Quận 4 (49 105)","en":"District 4 Library (49 105)"},
          [{"vi":"Thư viện Quận 2 (49 015)","en":"District 2 Library (49 015)","loi":{"vi":"Quận 2 và Quận 4 đều có 49 nghìn. So tiếp chữ số hàng trăm của hai thư viện này.","en":"District 2 and District 4 both have 49 thousand. Compare their hundreds digits next."}},
            {"vi":"Thư viện Quận 1 (48 920)","en":"District 1 Library (48 920)","loi":{"vi":"Không so chữ số 9 ở hàng trăm trước. Hãy so chữ số hàng nghìn của các thư viện trước.","en":"Do not compare the 9 in the hundreds place first. Compare the thousands digits first."}},
            {"vi":"Thư viện Quận 3 (48 902)","en":"District 3 Library (48 902)","loi":{"vi":"Đây là thư viện có ít đầu sách nhất trong bảng. Đề hỏi thư viện nhiều nhất.","en":"That library has the fewest titles in the table. Find the largest number."}}],
          {"vi":"So từ trái sang phải: 49 105 lớn nhất, tiếp đến 49 015, 48 920 và 48 902. Vậy Thư viện Quận 4 nhiều nhất.","en":"Comparing from left to right, 49 105 is the largest of the four counts. District 4 Library has the most."},
          {"loai":"bang","cot":[{"vi":"Thư viện","en":"Library"},{"vi":"Đầu sách","en":"Titles"}],"hang":[[{"vi":"Quận 1","en":"District 1"},"48 920"],[{"vi":"Quận 2","en":"District 2"},"49 015"],[{"vi":"Quận 3","en":"District 3"},"48 902"],[{"vi":"Quận 4","en":"District 4"},"49 105"]],"alt":{"vi":"Bảng đầu sách giả sử: Quận 1 có 48 920, Quận 2 có 49 015, Quận 3 có 48 902, Quận 4 có 49 105.","en":"Sample library table: District 1 has 48 920, District 2 has 49 015, District 3 has 48 902, District 4 has 49 105."}}),
        q("n5-compare-tt2", "m3-numbers-100000", 3,
          {"vi":"Giả sử trận bóng sáng có 29 850 khán giả và trận chiều có 30 120 khán giả. Bạn Sơn nói trận sáng đông hơn vì có chữ số 9 và 8 lớn hơn. Bạn Sơn làm sai ở đâu?","en":"Suppose the morning match has 29 850 fans and the afternoon match has 30 120 fans. Son says morning had more because of digits 9 and 8. Where did Son go wrong?"},
          {"vi":"Không so hàng chục nghìn trước vì 2 bé hơn 3","en":"Did not compare the ten-thousands place first since 2 is less than 3"},
          [{"vi":"Bạn Sơn nói đúng vì số 29 850 có nhiều chữ số lớn","en":"Son is right because 29 850 has larger digits","loi":{"vi":"Khi so hai số cùng có năm chữ số, phải so từng hàng từ trái sang phải, bắt đầu ở hàng chục nghìn.","en":"For two five-digit numbers, compare place by place from left to right starting at ten-thousands."}},
            {"vi":"Hai trận đông bằng nhau vì đều có năm chữ số","en":"Both matches are equal because both have five digits","loi":{"vi":"Cùng số chữ số chưa chắc bằng nhau. Hãy so chữ số đầu tiên bên trái của mỗi số.","en":"Having the same number of digits does not make numbers equal. Compare the leftmost digits."}},
            {"vi":"Số 30 120 nhiều chữ số hơn số 29 850 nên lớn hơn","en":"30 120 has more digits than 29 850 so it is larger","loi":{"vi":"Cả hai số đều có đúng năm chữ số. Hãy kiểm tra hàng đầu tiên khác nhau từ trái sang phải.","en":"Both numbers have five digits. Check the first place from the left where they differ."}}],
          {"vi":"Cả hai số đều có năm chữ số; so hàng chục nghìn trước có 2 bé hơn 3 nên 29 850 bé hơn 30 120. Trận chiều đông khán giả hơn.","en":"Both have five digits; in the ten-thousands place 2 is less than 3, so 29 850 is less than 30 120. The afternoon match had more fans."}),
        q("n5-round-tt1", "m3-numbers-100000", 0,
          {"vi":"Nhìn bảng lượt khách tham quan bảo tàng giả sử. Làm tròn số khách Tháng 5 đến hàng nghìn thì được khoảng bao nhiêu lượt?","en":"Look at the sample museum visitor table. Rounded to the nearest thousand, about how many visitors came in May?"},
          {"vi":"38 000 lượt","en":"38 000 visitors"},
          [{"vi":"39 000 lượt","en":"39 000 visitors","loi":{"vi":"Làm tròn đến hàng nghìn thì nhìn chữ số hàng trăm, không nhìn chữ số 9 ở hàng chục.","en":"To round to the nearest thousand, check the hundreds digit, not the 9 in the tens place."}},
            {"vi":"40 000 lượt","en":"40 000 visitors","loi":{"vi":"Số này là làm tròn đến hàng chục nghìn. Đề hỏi làm tròn đến hàng nghìn.","en":"That rounds to the nearest ten-thousand. The question asks for the nearest thousand."}},
            {"vi":"35 000 lượt","en":"35 000 visitors","loi":{"vi":"Số này là kết quả làm tròn của Tháng 4. Xem lại đúng hàng Tháng 5 trong bảng.","en":"That is the rounded count for April. Check the May row in the table."}}],
          {"vi":"Tháng 5 có 38 490 lượt khách. Chữ số hàng trăm là 4 (bé hơn 5) nên làm tròn xuống đến hàng nghìn được 38 000 lượt.","en":"May had 38 490 visitors. The hundreds digit is 4 (less than 5), so rounding down to the nearest thousand gives 38 000."},
          {"loai":"bang","cot":[{"vi":"Tháng","en":"Month"},{"vi":"Lượt khách","en":"Visitors"}],"hang":[[{"vi":"Tháng 4","en":"April"},"34 620"],[{"vi":"Tháng 5","en":"May"},"38 490"]],"alt":{"vi":"Bảng lượt khách bảo tàng giả sử: Tháng 4 có 34 620 lượt, Tháng 5 có 38 490 lượt.","en":"Sample museum table: April 34 620 visitors, May 38 490 visitors."}}),
        q("n5-round-tt2", "m3-numbers-100000", 2,
          {"vi":"Giả sử nông trại thu hoạch 54 800 kg cam và 26 300 kg quýt. Làm tròn mỗi số đến hàng chục nghìn rồi cộng nhẩm thì tổng khoảng bao nhiêu ki-lô-gam?","en":"Suppose a farm harvests 54 800 kg of oranges and 26 300 kg of tangerines. Round each to the nearest ten-thousand and add. About how many kg in total?"},
          {"vi":"80 000 kg","en":"80 000 kg"},
          [{"vi":"90 000 kg","en":"90 000 kg","loi":{"vi":"Số 54 800 có hàng nghìn là 4 (bé hơn 5) nên làm tròn xuống, không nhìn chữ số 8 ở hàng trăm.","en":"54 800 has 4 in the thousands place (less than 5), so it rounds down; ignore the 8 in hundreds."}},
            {"vi":"70 000 kg","en":"70 000 kg","loi":{"vi":"Số 26 300 có hàng nghìn là 6 (từ 5 trở lên) nên phải làm tròn lên.","en":"26 300 has 6 in the thousands place (5 or more), so it must round up."}},
            {"vi":"81 000 kg","en":"81 000 kg","loi":{"vi":"Cách này làm tròn đến hàng nghìn rồi cộng. Đề yêu cầu làm tròn đến hàng chục nghìn.","en":"This rounded to the nearest thousand. The question asks to round to the nearest ten-thousand."}}],
          {"vi":"Làm tròn đến hàng chục nghìn: 54 800 thành 50 000 (hàng nghìn là 4), 26 300 thành 30 000 (hàng nghìn là 6). Tổng khoảng 50 000 + 30 000 = 80 000 kg.","en":"To the nearest ten-thousand: 54 800 → 50 000 and 26 300 → 30 000. Total is about 50 000 + 30 000 = 80 000 kg."}),
        q("o5-add-tt1", "m3-ops-100000", 2,
          {"vi":"Nhìn bảng số bưu kiện giả sử phân loại trong ngày ở bưu điện. Cả hai ca phân loại được tất cả bao nhiêu bưu kiện?","en":"Look at the sample daily post office parcels table. How many parcels were sorted in both shifts combined?"},
          {"vi":"44 130 bưu kiện","en":"44 130 parcels"},
          [{"vi":"33 020 bưu kiện","en":"33 020 parcels","loi":{"vi":"Cách này quên cộng số nhớ ở các hàng. Đặt tính thẳng cột và nhớ 1 mỗi khi tổng đạt từ 10 trở lên.","en":"This forgot to carry across places. Align columns and carry 1 whenever a column totals 10 or more."}},
            {"vi":"44 030 bưu kiện","en":"44 030 parcels","loi":{"vi":"Hàng trăm bị thiếu 1 nhớ từ hàng chục chuyển sang. Kiểm tra lại tổng ở hàng chục và hàng trăm.","en":"The hundreds place missed the 1 carried from the tens. Re-check the tens and hundreds columns."}},
            {"vi":"43 130 bưu kiện","en":"43 130 parcels","loi":{"vi":"Hàng nghìn bị thiếu 1 nhớ từ hàng trăm chuyển sang. Thử trừ lại số bưu kiện ca chiều để kiểm tra.","en":"The thousands place missed the 1 carried from the hundreds. Subtract the afternoon shift to check."}}],
          {"vi":"Cả hai ca phân loại được 26 485 + 17 645 = 44 130 bưu kiện (thử lại: 44 130 − 17 645 = 26 485).","en":"Both shifts sorted 26 485 + 17 645 = 44 130 parcels (check: 44 130 − 17 645 = 26 485)."},
          {"loai":"bang","cot":[{"vi":"Ca làm","en":"Shift"},{"vi":"Số bưu kiện","en":"Parcels"}],"hang":[[{"vi":"Ca sáng","en":"Morning"},"26 485"],[{"vi":"Ca chiều","en":"Afternoon"},"17 645"]],"alt":{"vi":"Bảng bưu kiện giả sử: Ca sáng 26 485 bưu kiện, Ca chiều 17 645 bưu kiện.","en":"Sample parcels table: Morning 26 485 parcels, Afternoon 17 645 parcels."}}),
        q("o5-add-tt2", "m3-ops-100000", 0,
          {"vi":"Nhìn bảng thống kê giả sử ở thư viện thành phố. Tổng số sách của kệ Truyện tranh và kệ Khoa học là bao nhiêu cuốn (không tính kệ Báo cũ)?","en":"Look at the sample city library table. How many books are on the Storybooks and Science shelves combined (excluding Old papers)?"},
          {"vi":"33 230 cuốn","en":"33 230 books"},
          [{"vi":"42 550 cuốn","en":"42 550 books","loi":{"vi":"Cách này cộng luôn cả kệ Báo cũ. Đề chỉ hỏi tổng của hai kệ Truyện tranh và Khoa học.","en":"This also added Old papers. Only add the Storybooks and Science shelves."}},
            {"vi":"32 230 cuốn","en":"32 230 books","loi":{"vi":"Hàng nghìn bị thiếu 1 nhớ từ hàng trăm. Đặt tính cộng lại từ phải sang trái.","en":"The thousands place missed the carry from the hundreds. Re-add from right to left."}},
            {"vi":"33 130 cuốn","en":"33 130 books","loi":{"vi":"Hàng trăm bị thiếu 1 nhớ từ hàng chục. Kiểm tra lại tổng chữ số hàng chục của hai kệ.","en":"The hundreds place missed the carry from the tens. Re-check the tens column sum."}}],
          {"vi":"Không tính kệ Báo cũ, tổng hai kệ là 18 450 + 14 780 = 33 230 cuốn (thử lại: 33 230 − 14 780 = 18 450).","en":"Excluding Old papers, the two shelves total 18 450 + 14 780 = 33 230 books (check: 33 230 − 14 780 = 18 450)."},
          {"loai":"bang","cot":[{"vi":"Kệ sách","en":"Shelf"},{"vi":"Số cuốn","en":"Books"}],"hang":[[{"vi":"Truyện tranh","en":"Storybooks"},"18 450"],[{"vi":"Khoa học","en":"Science"},"14 780"],[{"vi":"Báo cũ","en":"Old papers"},"9 320"]],"alt":{"vi":"Bảng kệ sách giả sử: Truyện tranh 18 450 cuốn, Khoa học 14 780 cuốn, Báo cũ 9 320 cuốn.","en":"Sample shelves table: Storybooks 18 450, Science 14 780, Old papers 9 320."}}),
        q("o5-sub-tt1", "m3-ops-100000", 3,
          {"vi":"Nhìn bảng số gạo giả sử trong kho nông sản. Bạn Lộc tính số gạo còn lại trong kho là 66 450 kg. Bạn Lộc làm sai ở đâu?","en":"Look at the sample rice warehouse table. Loc calculates 66 450 kg of rice left in stock. Where did Loc go wrong?"},
          {"vi":"Gặp chữ số 0 ở trên đã lấy chữ số dưới trừ ngược lên","en":"Subtracted bottom digits from 0 in reverse instead of regrouping"},
          [{"vi":"Lộc đặt tính lệch cột hàng đơn vị sang hàng chục","en":"Loc misaligned the ones column under the tens","loi":{"vi":"Cả hai số đều có năm chữ số nên thẳng cột. Xem Lộc đã làm gì khi gặp các chữ số 0 ở trên.","en":"Both numbers have five digits and align. Check what Loc did at the top zero digits."}},
            {"vi":"Lộc đã làm phép cộng hai số trong bảng thay vì trừ","en":"Loc added the two numbers in the table instead of subtracting","loi":{"vi":"Nếu cộng thì kết quả sẽ lớn hơn 100 000 kg. Thử cộng 66 450 với số đã xuất để thấy chỗ nhầm.","en":"Adding would exceed 100 000 kg. Add 66 450 to the shipped amount to spot the error."}},
            {"vi":"Bạn Lộc trừ đúng, không sai ở hàng nào cả","en":"Loc subtracted correctly with no mistake","loi":{"vi":"Thử lại bằng phép cộng: 66 450 cộng 26 450 vượt quá 90 000, lớn hơn số gạo lúc đầu.","en":"Check by adding: 66 450 plus 26 450 is over 90 000, greater than the starting stock."}}],
          {"vi":"Khi gặp chữ số 0 ở trên phải lấy 10 trừ rồi nhớ 1, không đổi ngược lấy số dưới trừ 0. Đúng là 80 000 − 26 450 = 53 550 kg.","en":"At top zeros, subtract from 10 and regroup 1 instead of subtracting upward. True answer: 80 000 − 26 450 = 53 550 kg."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Kho ban đầu","en":"Start stock"},"80 000 kg"],[{"vi":"Đã xuất đi","en":"Shipped out"},"26 450 kg"]],"alt":{"vi":"Bảng kho gạo giả sử: Kho ban đầu 80 000 kg, Đã xuất đi 26 450 kg.","en":"Sample rice stock table: Start stock 80 000 kg, Shipped out 26 450 kg."}}),
        q("o5-sub-tt2", "m3-ops-100000", 1,
          {"vi":"Giả sử rạp phim in sẵn 50 000 vé dịp lễ. Nhìn bảng số vé đã bán trong hai ngày cuối tuần. Rạp phim còn lại bao nhiêu vé chưa bán?","en":"Suppose a cinema prints 50 000 holiday tickets. Look at the weekend sales table. How many tickets remain unsold?"},
          {"vi":"18 500 vé","en":"18 500 tickets"},
          [{"vi":"31 500 vé","en":"31 500 tickets","loi":{"vi":"Số này mới là tổng vé đã bán hai ngày. Cần làm thêm bước trừ từ 50 000 vé in sẵn.","en":"That is only the total sold over two days. Subtract it from the 50 000 printed tickets."}},
            {"vi":"28 500 vé","en":"28 500 tickets","loi":{"vi":"Khi trừ từ 50 000, hàng chục nghìn bị quên nhớ 1. Thử cộng lại với tổng vé đã bán.","en":"Subtracting from 50 000 missed regrouping in ten-thousands. Add back the sold total to check."}},
            {"vi":"19 500 vé","en":"19 500 tickets","loi":{"vi":"Hàng nghìn bị quên nhớ 1 từ hàng trăm khi trừ qua chữ số 0. Đặt tính trừ lại cẩn thận.","en":"The thousands place missed the regrouped 1 from hundreds. Re-do the subtraction carefully."}}],
          {"vi":"Tổng vé đã bán: 14 650 + 16 850 = 31 500 vé. Số vé chưa bán: 50 000 − 31 500 = 18 500 vé.","en":"Total sold: 14 650 + 16 850 = 31 500 tickets. Unsold tickets: 50 000 − 31 500 = 18 500 tickets."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Vé đã bán","en":"Tickets sold"}],"hang":[[{"vi":"Thứ Bảy","en":"Saturday"},"14 650"],[{"vi":"Chủ Nhật","en":"Sunday"},"16 850"]],"alt":{"vi":"Bảng vé rạp phim giả sử: Thứ Bảy bán 14 650 vé, Chủ Nhật bán 16 850 vé.","en":"Sample cinema sales table: Saturday 14 650 tickets, Sunday 16 850 tickets."}}),
        q("o5-story-tt1", "m3-ops-100000", 1,
          {"vi":"Giả sử huyện A trồng được 24 600 cây xanh, nhiều hơn huyện B là 5 800 cây. Huyện B trồng được bao nhiêu cây xanh?","en":"Suppose District A planted 24 600 trees, which is 5 800 more than District B. How many trees did District B plant?"},
          {"vi":"18 800 cây","en":"18 800 trees"},
          [{"vi":"30 400 cây","en":"30 400 trees","loi":{"vi":"Huyện A trồng nhiều hơn nghĩa là huyện B trồng ít hơn. Đừng thấy \"nhiều hơn\" là vội cộng.","en":"District A planted more, so District B planted fewer. Do not add just because you see 'more'."}},
            {"vi":"19 800 cây","en":"19 800 trees","loi":{"vi":"Khi trừ có nhớ từ hàng trăm sang hàng nghìn bị quên thêm 1 nhớ. Thử cộng lại với 5 800.","en":"This forgot to regroup 1 from hundreds to thousands. Add 5 800 back to check."}},
            {"vi":"21 200 cây","en":"21 200 trees","loi":{"vi":"Cách này đã lấy chữ số dưới trừ ngược chữ số trên ở hàng trăm và hàng nghìn. Đặt tính trừ có nhớ lại.","en":"This subtracted bottom digits from top digits in reverse. Redo the subtraction with regrouping."}}],
          {"vi":"Huyện A nhiều hơn huyện B nên huyện B trồng ít hơn: 24 600 − 5 800 = 18 800 cây (thử lại: 18 800 + 5 800 = 24 600).","en":"District B planted fewer trees than District A: 24 600 − 5 800 = 18 800 trees (check: 18 800 + 5 800 = 24 600)."}),
        q("o5-story-tt2", "m3-ops-100000", 3,
          {"vi":"Giả sử đoàn xe chở 42 500 kg gạo lên vùng cao. Đến trạm thứ nhất, đoàn xe giao xuống một phần gạo. Muốn biết trên xe còn lại bao nhiêu ki-lô-gam gạo, còn thiếu điều gì?","en":"Suppose trucks carry 42 500 kg of rice to the highlands and unload part of it at Stop 1. What is missing to find how much rice remains on the trucks?"},
          {"vi":"Số ki-lô-gam gạo đã giao xuống ở trạm thứ nhất","en":"How many kg of rice were unloaded at Stop 1"},
          [{"vi":"Số chiếc xe tải có trong đoàn chở gạo","en":"How many trucks are in the delivery convoy","loi":{"vi":"Số chiếc xe không cho biết đã dỡ xuống bao nhiêu gạo. Cần biết khối lượng gạo đã giao.","en":"The number of trucks does not tell how much rice was unloaded. We need the unloaded mass."}},
            {"vi":"Quãng đường từ cảng đến trạm dừng thứ nhất","en":"The distance from the port to Stop 1","loi":{"vi":"Độ dài quãng đường không liên quan đến số gạo còn lại. Xem phép trừ đang thiếu số nào.","en":"Distance does not determine remaining rice. Check which number is missing for subtraction."}},
            {"vi":"Không thiếu gì, trên xe vẫn còn 42 500 kg gạo","en":"Nothing missing, 42 500 kg still remain on board","loi":{"vi":"Đoàn xe đã giao bớt một phần gạo ở trạm thứ nhất nên lượng còn lại chắc chắn ít hơn 42 500 kg.","en":"Some rice was already unloaded at Stop 1, so less than 42 500 kg remains."}}],
          {"vi":"Muốn tìm số gạo còn lại, lấy tổng 42 500 kg trừ số gạo đã giao. Vì đề chưa cho số gạo đã giao ở trạm thứ nhất nên chưa tính được.","en":"Remaining rice equals 42 500 kg minus the unloaded amount. Without the unloaded mass at Stop 1, we cannot calculate it."})
      ]
    },
    {
      id: "toan3-ud-gio-hai-buoc", title: {"vi":"Toán 3 · Giờ giấc và bài toán hai bước","en":"Maths 3 · Time and two-step problems"}, goal: GOAL,
      levels: [
        lv("ck-read", "Xem đồng hồ", "Reading the clock"),
        lv("ck-dur", "Tính khoảng thời gian", "Working out how long"),
        lv("ck-cal", "Ngày, tháng trên tờ lịch", "Days and months on a calendar"),
        lv("m5-mul", "Nhân số có năm chữ số", "Multiplying five-digit numbers"),
        lv("m5-div", "Chia số có năm chữ số", "Dividing five-digit numbers"),
        lv("m5-story", "Bài toán nhân, chia hai bước", "Two-step multiply and divide problems"),
        lv("ts-plan", "Tìm bước trung gian của bài toán hai bước", "Finding the middle step of a two-step problem"),
        lv("ts-solve", "Giải và viết lời giải bài toán hai bước", "Solving and writing up a two-step problem")
      ],
      questions: [
        q("ck-read-tt1", "m3-clock", 0,
          {"vi":"Đồng hồ ở trạm xe buýt buổi chiều chỉ giờ khởi hành như hình. Nếu ghi theo kiểu 24 giờ thì xe buýt chạy lúc mấy giờ?","en":"The afternoon bus stop clock shows the departure time. How is this time written in 24-hour format?"},
          {"vi":"15 giờ 52 phút","en":"15:52"},
          [{"vi":"16 giờ 52 phút","en":"16:52","loi":{"vi":"Kim ngắn gần chạm số 4 nhưng chưa tới số 4, nên vẫn đang ở 3 giờ chiều.","en":"The hour hand is close to 4 but has not reached it yet, so it is still 3 PM."}},
            {"vi":"15 giờ 10 phút","en":"15:10","loi":{"vi":"Mỗi số trên đồng hồ ứng với 5 phút, không phải 1 phút. Đếm lại số phút từ kim dài.","en":"Each number on the clock stands for 5 minutes, not 1. Recount the minutes on the long hand."}},
            {"vi":"13 giờ 52 phút","en":"13:52","loi":{"vi":"Đổi giờ buổi chiều sang kiểu 24 giờ cần cộng thêm 12, không phải cộng 10.","en":"To convert afternoon hours to 24-hour time, add 12, not 10."}}],
          {"vi":"Kim ngắn giữa số 3 và 4 nên là 3 giờ chiều (3 + 12 = 15 giờ). Kim dài qua số 10 thêm 2 vạch nhỏ là 52 phút.","en":"The hour hand is between 3 and 4, so 3 PM is 3 + 12 = 15. The minute hand is 2 ticks past 10, which is 52 minutes."},
          {"loai":"dong-ho","mat":[{"gio":3,"phut":52,"nhan":{"vi":"Xe buýt (chiều)","en":"Bus (PM)"}}],"alt":{"vi":"Đồng hồ kim chỉ 3 giờ 52 phút với nhãn Xe buýt (chiều).","en":"Analogue clock showing 3:52 with label Bus (PM)."}}),
        q("ck-read-tt2", "m3-clock", 2,
          {"vi":"Đồng hồ ở sân thể thao buổi sáng chỉ giờ xuất phát chạy bộ như hình. Bạn Tùng đọc là 8 giờ 55 phút sáng. Bạn Tùng làm sai ở đâu?","en":"The morning sports-field clock shows the race start time. Tung reads it as 8:55 AM. Where did Tung go wrong?"},
          {"vi":"Đọc nhầm sang 8 giờ khi kim ngắn chưa chạm số 8","en":"Read 8 o'clock before the hour hand reached 8"},
          [{"vi":"Đọc nhầm số phút vì kim dài chỉ số 11 là 11 phút","en":"Misread the minutes since pointing at 11 means 11 minutes","loi":{"vi":"Kim dài chỉ số 11 đúng là 55 phút (mỗi số 5 phút). Kiểm tra lại vị trí kim ngắn.","en":"Pointing at 11 really is 55 minutes (5 per number). Check the short hour hand instead."}},
            {"vi":"Bạn Tùng đọc đúng vì kim ngắn đã rất sát số 8","en":"Tung is right because the hour hand is very close to 8","loi":{"vi":"Khi kim ngắn nằm giữa 7 và 8 mà chưa chạm 8 thì vẫn phải đọc số nhỏ hơn.","en":"When the hour hand is between 7 and 8 without reaching 8, read the smaller number."}},
            {"vi":"Phải đọc là 7 giờ 11 phút vì kim dài đang chỉ số 11","en":"It should be 7:11 because the long hand points to 11","loi":{"vi":"Giờ đúng là 7 giờ, nhưng kim dài chỉ số 11 ứng với 55 phút chứ không phải 11 phút.","en":"The hour is 7, but the long hand at 11 stands for 55 minutes, not 11."}}],
          {"vi":"Kim ngắn nằm giữa số 7 và số 8, chưa chạm số 8 nên vẫn là 7 giờ; kim dài chỉ số 11 là 55 phút. Đúng là 7 giờ 55 phút sáng.","en":"The hour hand is between 7 and 8, so it is still 7; the minute hand at 11 is 55 minutes. The true time is 7:55 AM."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":55,"nhan":{"vi":"Xuất phát (sáng)","en":"Start (AM)"}}],"alt":{"vi":"Đồng hồ kim chỉ 7 giờ 55 phút với nhãn Xuất phát (sáng).","en":"Analogue clock showing 7:55 with label Start (AM)."}}),
        q("ck-dur-tt1", "m3-clock", 2,
          {"vi":"Mẹ và bé An làm bánh bông lan vào buổi sáng. Hai đồng hồ chỉ giờ bắt đầu trộn bột và giờ bánh chín. Hai mẹ con làm bánh hết bao nhiêu phút?","en":"Mum and An bake a cake in the morning. The clocks show start and finish times. How many minutes did baking take?"},
          {"vi":"45 phút","en":"45 minutes"},
          [{"vi":"35 phút","en":"35 minutes","loi":{"vi":"Số phút từ 8 giờ 20 lên tròn 9 giờ bị thiếu 10 phút. Nhảy mốc lên 9 giờ đúng rồi cộng thêm phần dư.","en":"The minutes from 8:20 to 9:00 are 10 short. Jump to 9:00 first, then add the extra minutes."}},
            {"vi":"55 phút","en":"55 minutes","loi":{"vi":"Cách này tính dài hơn thực tế 10 phút. Đếm cẩn thận số phút từ 8 giờ 20 lên 9 giờ đúng.","en":"This is 10 minutes too long. Carefully count the minutes from 8:20 to 9:00."}},
            {"vi":"15 phút","en":"15 minutes","loi":{"vi":"Cách này chỉ trừ hai số phút mà quên rằng đồng hồ đã bước sang 9 giờ.","en":"This only subtracted the minute numbers and ignored that the hour changed to 9."}}],
          {"vi":"Từ 8 giờ 20 phút lên 9 giờ đúng là 40 phút; thêm 5 phút nữa đến 9 giờ 05 phút là 40 + 5 = 45 phút.","en":"From 8:20 to 9:00 is 40 minutes; 5 more minutes to 9:05 makes 40 + 5 = 45 minutes."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":20,"nhan":{"vi":"Bắt đầu (sáng)","en":"Start (AM)"}},{"gio":9,"phut":5,"nhan":{"vi":"Bánh chín (sáng)","en":"Done (AM)"}}],"alt":{"vi":"Hai đồng hồ kim buổi sáng: Bắt đầu chỉ 8 giờ 20 phút, Bánh chín chỉ 9 giờ 05 phút.","en":"Two morning analogue clocks: Start shows 8:20, Done shows 9:05."}}),
        q("ck-dur-tt2", "m3-clock", 0,
          {"vi":"Nhìn lịch tập buổi chiều ở hồ bơi (giả sử). Thời gian tập bơi dài hơn thời gian khởi động bao nhiêu phút?","en":"Look at the sample afternoon swimming schedule. How many minutes longer is swimming than warm-up?"},
          {"vi":"25 phút","en":"25 minutes"},
          [{"vi":"40 phút","en":"40 minutes","loi":{"vi":"Số này mới là thời gian tập bơi, chưa trừ đi thời gian khởi động.","en":"That is only the swimming duration, without subtracting the warm-up time."}},
            {"vi":"55 phút","en":"55 minutes","loi":{"vi":"Cách này đã cộng hai khoảng thời gian thay vì tìm phần dài hơn.","en":"This added the two durations instead of finding how much longer swimming is."}},
            {"vi":"10 phút","en":"10 minutes","loi":{"vi":"Tập bơi kéo dài qua mốc 15 giờ, không chỉ là 10 phút sau 15 giờ. Tính lại đủ thời gian tập bơi.","en":"Swimming crosses 15:00, so it is more than 10 minutes. Recalculate the full swimming time."}}],
          {"vi":"Khởi động mất 15 phút (14:15 đến 14:30). Tập bơi mất 40 phút (14:30 đến 15:10). Tập bơi dài hơn 40 − 15 = 25 phút.","en":"Warm-up takes 15 minutes (14:15–14:30). Swimming takes 40 minutes (14:30–15:10). The difference is 40 − 15 = 25 minutes."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Task"},{"vi":"Bắt đầu","en":"Start"},{"vi":"Xong","en":"End"}],"hang":[[{"vi":"Khởi động","en":"Warm-up"},"14:15","14:30"],[{"vi":"Tập bơi","en":"Swimming"},"14:30","15:10"],[{"vi":"Ăn nhẹ","en":"Snack"},"15:10","15:25"]],"alt":{"vi":"Bảng lịch tập hồ bơi giả sử: Khởi động 14:15 đến 14:30, Tập bơi 14:30 đến 15:10, Ăn nhẹ 15:10 đến 15:25.","en":"Sample pool schedule: Warm-up 14:15 to 14:30, Swimming 14:30 to 15:10, Snack 15:10 to 15:25."}}),
        q("ck-cal-tt1", "m3-clock", 3,
          {"vi":"Bé Chi gieo đậu xanh vào chậu hôm Thứ Tư, ngày 4 tháng 3. Đúng 12 ngày sau, bé đem chậu cây đến lớp. Hôm đó là thứ mấy?","en":"Chi plants mung beans in a pot on Wednesday, March 4. Exactly 12 days later, she brings the pot to class. What day of the week is it?"},
          {"vi":"Thứ Hai","en":"Monday"},
          [{"vi":"Chủ Nhật","en":"Sunday","loi":{"vi":"Cách này đếm cả Thứ Tư là ngày thứ nhất nên bị hụt 1 ngày. Bắt đầu đếm ngày 1 từ ngày hôm sau.","en":"This counted Wednesday as day 1, leaving you 1 day short. Start counting day 1 from Thursday."}},
            {"vi":"Thứ Ba","en":"Tuesday","loi":{"vi":"12 ngày chia 7 được 1 tuần và dư 5 ngày, không phải dư 6 ngày. Đếm thêm đúng 5 thứ từ Thứ Tư.","en":"12 days divided by 7 leaves a remainder of 5, not 6. Count forward 5 days from Wednesday."}},
            {"vi":"Thứ Năm","en":"Thursday","loi":{"vi":"Sau 1 tuần (7 ngày) mới quay về Thứ Tư; vẫn còn dư 5 ngày nữa để đếm tiếp.","en":"After 1 week (7 days) it is Wednesday again; there are still 5 more days to count."}}],
          {"vi":"12 : 7 = 1 (dư 5). Sau 1 tuần lại là Thứ Tư, đếm thêm 5 ngày nữa (Năm, Sáu, Bảy, Chủ Nhật, Hai) thì đến Thứ Hai.","en":"12 ÷ 7 = 1 remainder 5. One week returns to Wednesday; counting 5 more days reaches Monday."}),
        q("ck-cal-tt2", "m3-clock", 1,
          {"vi":"Bé Minh mượn sách thư viện từ ngày 27 tháng 6 đến hết ngày 2 tháng 7. Minh tính mình giữ sách 7 ngày vì nghĩ tháng 6 có 31 ngày. Bạn Minh làm sai ở đâu?","en":"Minh borrows a library book from June 27 through July 2. He counts 7 days, thinking June has 31 days. Where did Minh go wrong?"},
          {"vi":"Tháng 6 chỉ có 30 ngày nên Minh giữ sách 6 ngày","en":"June has only 30 days, so Minh kept it 6 days"},
          [{"vi":"Tháng 6 có 31 ngày nên Minh tính 7 ngày là đúng","en":"June has 31 days, so Minh's count of 7 days is right","loi":{"vi":"Các tháng 4, 6, 9, 11 chỉ có 30 ngày. Đếm lại các ngày từ 27 đến hết tháng 6 rồi sang tháng 7.","en":"April, June, September, and November have 30 days. Recount from June 27 through July 2."}},
            {"vi":"Tháng 6 chỉ có 28 ngày nên Minh giữ sách 4 ngày","en":"June has only 28 days, so Minh kept it 4 days","loi":{"vi":"Chỉ tháng 2 mới có 28 hoặc 29 ngày. Nhớ lại số ngày của tháng 6.","en":"Only February has 28 or 29 days. Recall how many days are in June."}},
            {"vi":"Minh không được tính ngày 27 nên chỉ giữ sách 5 ngày","en":"Minh should skip June 27, so he kept it 5 days","loi":{"vi":"Mượn từ ngày 27 đến hết ngày 2 thì phải tính cả ngày 27 và ngày 2. Kiểm tra lại số ngày của tháng 6.","en":"From June 27 through July 2 includes both dates. Re-check how many days June has."}}],
          {"vi":"Tháng 6 có 30 ngày, nên từ 27 đến 30 tháng 6 có 4 ngày; thêm ngày 1 và 2 tháng 7 là 4 + 2 = 6 ngày.","en":"June has 30 days, so June 27–30 is 4 days; plus July 1 and 2 makes 4 + 2 = 6 days."}),
        q("m5-mul-tt1", "m3-muldiv-100000", 1,
          {"vi":"Nhìn bảng năng suất giả sử của một xưởng bánh. Trong 4 ngày, xưởng làm được bao nhiêu chiếc bánh quy?","en":"Look at the sample daily output of a bakery. How many biscuits does the bakery make in 4 days?"},
          {"vi":"49 232 chiếc","en":"49 232 biscuits"},
          [{"vi":"49 202 chiếc","en":"49 202 biscuits","loi":{"vi":"Cách này quên cộng 3 nhớ từ hàng đơn vị vào hàng chục. Kiểm tra lại lượt nhân ở hàng đơn vị và hàng chục.","en":"This forgot to add the carry of 3 from the ones to the tens place. Re-check those two columns."}},
            {"vi":"48 232 chiếc","en":"48 232 biscuits","loi":{"vi":"Hàng nghìn bị thiếu 1 nhớ từ hàng trăm chuyển sang. Thử chia lại cho 4 để kiểm tra.","en":"The thousands place missed the carry of 1 from the hundreds. Divide by 4 to check."}},
            {"vi":"60 480 chiếc","en":"60 480 biscuits","loi":{"vi":"Số này là kết quả nhân của bánh mì. Xem lại đúng hàng Bánh quy trong bảng.","en":"That is the 4-day total for bread. Check the Biscuits row in the table."}}],
          {"vi":"Mỗi ngày xưởng làm 12 308 chiếc bánh quy. Trong 4 ngày làm được 12 308 × 4 = 49 232 chiếc (thử lại: 49 232 : 4 = 12 308).","en":"The bakery makes 12 308 biscuits per day. In 4 days: 12 308 × 4 = 49 232 biscuits (check: 49 232 ÷ 4 = 12 308)."},
          {"loai":"bang","cot":[{"vi":"Loại bánh","en":"Bakery item"},{"vi":"Bánh / ngày","en":"Per day"}],"hang":[[{"vi":"Bánh quy","en":"Biscuits"},"12 308"],[{"vi":"Bánh mì","en":"Bread"},"15 120"]],"alt":{"vi":"Bảng năng suất xưởng bánh giả sử: Bánh quy 12 308 chiếc/ngày, Bánh mì 15 120 chiếc/ngày.","en":"Sample bakery output table: Biscuits 12 308 per day, Bread 15 120 per day."}}),
        q("m5-mul-tt2", "m3-muldiv-100000", 3,
          {"vi":"Nhìn bảng giá giả sử ở cửa hàng nông sản. Cô Hoa mua 3 túi gạo thơm và 1 túi đậu xanh. Cô Hoa phải trả tất cả bao nhiêu tiền?","en":"Look at the sample farm shop price table. Hoa buys 3 bags of rice and 1 bag of mung beans. How much does she pay in total?"},
          {"vi":"71 500 đồng","en":"71 500 VND"},
          [{"vi":"55 500 đồng","en":"55 500 VND","loi":{"vi":"Số này mới là tiền của 3 túi gạo thơm. Đừng quên cộng thêm tiền 1 túi đậu xanh.","en":"That is only the cost of 3 bags of rice. Remember to add 1 bag of mung beans."}},
            {"vi":"34 500 đồng","en":"34 500 VND","loi":{"vi":"Cách này mới tính 1 túi gạo và 1 túi đậu xanh. Cô Hoa mua tới 3 túi gạo thơm.","en":"This only added 1 bag of rice and 1 bag of beans. Hoa bought 3 bags of rice."}},
            {"vi":"70 500 đồng","en":"70 500 VND","loi":{"vi":"Khi nhân tiền 3 túi gạo bị quên cộng 1 nhớ từ hàng trăm sang hàng nghìn. Đặt tính nhân lại.","en":"Multiplying the 3 rice bags missed carrying 1 from hundreds to thousands. Re-multiply carefully."}}],
          {"vi":"Tiền 3 túi gạo thơm: 18 500 × 3 = 55 500 đồng. Tổng tiền phải trả: 55 500 + 16 000 = 71 500 đồng.","en":"3 bags of rice cost 18 500 × 3 = 55 500 VND. Total cost: 55 500 + 16 000 = 71 500 VND."},
          {"loai":"bang","cot":[{"vi":"Loại hàng","en":"Item"},{"vi":"Giá 1 túi","en":"Per bag"}],"hang":[[{"vi":"Gạo thơm","en":"Rice"},{"vi":"18 500 đồng","en":"18 500 VND"}],[{"vi":"Đậu xanh","en":"Mung bean"},{"vi":"16 000 đồng","en":"16 000 VND"}]],"alt":{"vi":"Bảng giá cửa hàng nông sản giả sử: Gạo thơm 18 500 đồng/túi, Đậu xanh 16 000 đồng/túi.","en":"Sample farm shop table: Rice 18 500 VND per bag, Mung bean 16 000 VND per bag."}}),
        q("m5-div-tt1", "m3-muldiv-100000", 0,
          {"vi":"Nhìn bảng số liệu giả sử ở kho nhà sách. Để tìm số bút mỗi thùng, bạn Quang chia 28 035 cho 7 và ra 45 cây. Bạn Quang làm sai ở đâu?","en":"Look at the sample bookstore warehouse table. To find pens per box, Quang divides 28 035 by 7 and gets 45 pens. Where did Quang go wrong?"},
          {"vi":"Quên viết hai chữ số 0 vào thương khi lượt hạ bé hơn 7","en":"Forgot to write two zeros in the quotient when digits were under 7"},
          [{"vi":"Quang chia nhầm 28 cho 7 thay vì phải lấy 28 nhân 7","en":"Quang divided by 7 when he should have multiplied by 7","loi":{"vi":"Chia đều tổng số bút vào 7 thùng thì làm phép chia là đúng. Kiểm tra các lượt hạ sau khi chia 28 cho 7.","en":"Dividing equally into 7 boxes does use division. Check each bring-down step after 28 ÷ 7."}},
            {"vi":"Quang tính nhầm lượt cuối 35 chia 7 phải bằng 6","en":"Quang miscomputed 35 ÷ 7, which should be 6","loi":{"vi":"35 chia 7 bằng 5 là đúng. Thử nhân 45 với 7 sẽ thấy thương bị thiếu hẳn hàng nghìn.","en":"35 ÷ 7 = 5 is correct. Multiply 45 by 7 to see that the quotient is missing place values."}},
            {"vi":"Bạn Quang chia đúng vì hai lượt chia đều hết, không dư","en":"Quang is right because both parts divide evenly","loi":{"vi":"Mỗi lần hạ một chữ số đều phải viết một chữ số vào thương, kể cả số 0. Thử nhân 45 với 7 để kiểm tra.","en":"Every digit brought down needs a digit in the quotient, including 0. Multiply 45 by 7 to check."}}],
          {"vi":"Khi chia 28 035 : 7, hạ 0 được 0 và hạ 3 (bé hơn 7) cũng được 0. Thương đúng là 4 005 cây (thử lại: 4 005 × 7 = 28 035).","en":"In 28 035 ÷ 7, bringing down 0 gives 0 and bringing down 3 (less than 7) also gives 0. Correct quotient: 4 005 (check: 4 005 × 7 = 28 035)."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Số liệu","en":"Value"}],"hang":[[{"vi":"Tổng số bút","en":"Total pens"},{"vi":"28 035 cây","en":"28 035"}],[{"vi":"Số thùng đều","en":"Equal boxes"},{"vi":"7 thùng","en":"7 boxes"}]],"alt":{"vi":"Bảng kho nhà sách giả sử: Tổng số bút 28 035 cây, chia đều 7 thùng.","en":"Sample bookstore table: Total pens 28 035, packed equally into 7 boxes."}}),
        q("m5-div-tt2", "m3-muldiv-100000", 2,
          {"vi":"Nhìn bảng số liệu giả sử ở trang trại gà. Xếp toàn bộ trứng vào các vỉ đầy, mỗi vỉ 6 quả. Xếp được nhiều nhất bao nhiêu vỉ đầy và còn dư mấy quả?","en":"Look at the sample chicken farm table. Pack the eggs into full trays of 6. What is the maximum number of full trays and how many eggs remain?"},
          {"vi":"3 040 vỉ đầy, dư 5 quả","en":"3 040 full trays, 5 left"},
          [{"vi":"340 vỉ đầy, dư 5 quả","en":"340 full trays, 5 left","loi":{"vi":"Khi hạ chữ số 2 bé hơn 6 đã quên viết 0 ở hàng trăm. Nhẩm 18 000 chia 6 phải được 3 000.","en":"Bringing down 2 (less than 6) missed a 0 in the hundreds place. Estimate 18 000 ÷ 6 = 3 000."}},
            {"vi":"304 vỉ đầy, dư 5 quả","en":"304 full trays, 5 left","loi":{"vi":"Khi hạ chữ số 5 cuối cùng bé hơn 6 vẫn phải viết 0 vào thương ở hàng đơn vị.","en":"Bringing down the last 5 (less than 6) still requires writing 0 in the ones place of the quotient."}},
            {"vi":"3 039 vỉ đầy, dư 11 quả","en":"3 039 full trays, 11 left","loi":{"vi":"Số dư 11 lớn hơn số chia 6 nên vẫn xếp thêm được 1 vỉ đầy nữa. Số dư luôn bé hơn số chia.","en":"Remainder 11 is larger than divisor 6, so 1 more full tray can be packed. Remainders must be under 6."}}],
          {"vi":"18 245 : 6 = 3 040 (dư 5). Xếp được nhiều nhất 3 040 vỉ đầy và còn dư 5 quả (thử lại: 3 040 × 6 + 5 = 18 245).","en":"18 245 ÷ 6 = 3 040 remainder 5. That makes 3 040 full trays with 5 eggs left (check: 3 040 × 6 + 5 = 18 245)."},
          {"loai":"bang","cot":[{"vi":"Thông tin","en":"Info"},{"vi":"Số liệu","en":"Value"}],"hang":[[{"vi":"Trứng thu gom","en":"Eggs collected"},{"vi":"18 245 quả","en":"18 245"}],[{"vi":"Mỗi vỉ đầy","en":"Full tray"},{"vi":"6 quả","en":"6 eggs"}]],"alt":{"vi":"Bảng trang trại gà giả sử: Trứng thu gom 18 245 quả, mỗi vỉ đầy 6 quả.","en":"Sample farm table: Eggs collected 18 245, full tray 6 eggs."}}),
        q("m5-story-tt1", "m3-muldiv-100000", 2,
          {"vi":"Ở siêu thị, cô Mai mua 5 hộp sữa tươi cùng loại hết 65 000 đồng. Nếu cô Mai mua 3 hộp sữa loại đó thì hết bao nhiêu tiền?","en":"At a supermarket, Mai buys 5 identical cartons of milk for 65 000 VND. How much would 3 cartons of the same milk cost?"},
          {"vi":"39 000 đồng","en":"39 000 VND"},
          [{"vi":"13 000 đồng","en":"13 000 VND","loi":{"vi":"Số này mới là giá tiền của 1 hộp sữa. Hãy tính tiếp bước thứ hai cho 3 hộp sữa.","en":"That is only the price of 1 carton. Complete step two for 3 cartons."}},
            {"vi":"36 000 đồng","en":"36 000 VND","loi":{"vi":"Bước tìm giá 1 hộp bị chia nhầm thành 12 000 đồng. Kiểm tra lại phép chia 65 000 cho 5.","en":"Step one miscomputed 1 carton as 12 000 VND. Re-check 65 000 ÷ 5."}},
            {"vi":"78 000 đồng","en":"78 000 VND","loi":{"vi":"Số này là tiền của 6 hộp: tiền 5 hộp cộng thêm tiền 1 hộp. Đề hỏi tiền của 3 hộp.","en":"This is the cost of 6 boxes: 5 boxes plus 1 more. The question asks about 3 boxes."}}],
          {"vi":"Giá 1 hộp sữa: 65 000 : 5 = 13 000 đồng. Giá 3 hộp sữa: 13 000 × 3 = 39 000 đồng.","en":"Price of 1 carton: 65 000 ÷ 5 = 13 000 VND. Price of 3 cartons: 13 000 × 3 = 39 000 VND."}),
        q("m5-story-tt2", "m3-muldiv-100000", 0,
          {"vi":"Giả sử nông trại thu hoạch 24 000 quả cam rồi đóng đều vào các thùng giống nhau. Muốn tính 3 thùng như thế có bao nhiêu quả cam, còn thiếu điều gì?","en":"Suppose a farm harvests 24 000 oranges and packs them equally into identical crates. What is missing to find how many oranges are in 3 crates?"},
          {"vi":"Tổng số thùng đã dùng để đóng hết 24 000 quả cam","en":"The total number of crates used for all 24 000 oranges"},
          [{"vi":"Giá bán của mỗi quả cam ở chợ gần đó","en":"The selling price of each orange at the local market","loi":{"vi":"Giá tiền không giúp tìm số quả cam trong 1 thùng. Xem cần chia 24 000 cho số nào ở bước 1.","en":"Price does not give the number of oranges per crate. Check what 24 000 must be divided by first."}},
            {"vi":"Không thiếu gì, chỉ cần lấy 24 000 chia cho 3 là ra","en":"Nothing missing, just divide 24 000 by 3","loi":{"vi":"Đề không nói 24 000 quả chỉ đóng vào 3 thùng; 3 thùng chỉ là một phần trong tổng số thùng.","en":"The 24 000 oranges were not packed into only 3 crates; 3 crates is just part of the total."}},
            {"vi":"Số người công nhân đã hái cam trong ngày hôm đó","en":"How many farm workers picked the oranges that day","loi":{"vi":"Số người hái cam không cho biết mỗi thùng chứa bao nhiêu quả. Cần biết tổng số thùng đã đóng.","en":"Worker count does not tell how many oranges fit in one crate. We need the total number of crates."}}],
          {"vi":"Muốn tính 3 thùng có bao nhiêu quả, bước 1 cần tìm số quả trong 1 thùng bằng cách chia 24 000 cho tổng số thùng. Đề chưa cho tổng số thùng nên chưa giải được.","en":"To find 3 crates, step 1 needs oranges per crate by dividing 24 000 by the total number of crates, which is missing."}),
        q("ts-plan-tt1", "m3-two-step", 3,
          {"vi":"Nhìn biểu đồ số hộp sữa căng tin bán buổi sáng (giả sử). Biết buổi chiều bán nhiều hơn tổng buổi sáng là 12 hộp. Muốn tính số hộp sữa buổi chiều, bước 1 cần tìm gì trước?","en":"Look at the sample morning milk sales chart. Afternoon sales are 12 boxes more than the morning total. What must step 1 find first to get afternoon sales?"},
          {"vi":"Tổng số hộp sữa căng tin bán buổi sáng","en":"The total milk boxes sold in the morning"},
          [{"vi":"Hiệu số hộp giữa sữa dâu và sữa cam buổi sáng","en":"The difference between strawberry and orange milk","loi":{"vi":"Buổi chiều so với tổng cả hai loại buổi sáng, không so với hiệu. Cần gộp hai cột trên biểu đồ trước.","en":"Afternoon compares to the morning total, not the difference. Combine both bars on the chart first."}},
            {"vi":"Lấy ngay số sữa dâu cộng thêm 12 hộp","en":"Add 12 boxes directly to strawberry milk","loi":{"vi":"Như vậy sẽ bỏ sót số hộp sữa cam buổi sáng. Hãy tìm tổng cả hai loại buổi sáng trước.","en":"That skips the orange milk sold in the morning. Find the combined morning total first."}},
            {"vi":"Lấy số hộp sữa cam trừ đi 12 hộp","en":"Subtract 12 boxes from orange milk","loi":{"vi":"Buổi chiều bán nhiều hơn tổng buổi sáng, không phải ít hơn sữa cam. Tìm tổng buổi sáng trước.","en":"Afternoon sales are more than the morning total, not less than orange milk. Find the morning total first."}}],
          {"vi":"Bước 1 tìm tổng buổi sáng: 25 + 15 = 40 hộp. Bước 2 mới cộng thêm 12 để ra buổi chiều: 40 + 12 = 52 hộp.","en":"Step 1 finds the morning total: 25 + 15 = 40 boxes. Step 2 adds 12 for the afternoon: 40 + 12 = 52 boxes."},
          {"loai":"cot","donVi":{"vi":"hộp","en":"boxes"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Sữa dâu","en":"Strawberry"}},{"so":15,"nhan":{"vi":"Sữa cam","en":"Orange"}}],"alt":{"vi":"Biểu đồ cột số hộp sữa bán buổi sáng giả sử, mỗi vạch 5 hộp: Sữa dâu 25 hộp, Sữa cam 15 hộp.","en":"Sample morning milk sales bar chart, step 5 boxes: Strawberry 25, Orange 15."}}),
        q("ts-plan-tt2", "m3-two-step", 1,
          {"vi":"Ở tiệm đồ chơi, kệ trên có 45 bộ xếp hình, còn kệ dưới có ít hơn kệ trên một số bộ. Muốn tính cả hai kệ có tất cả bao nhiêu bộ xếp hình, còn thiếu điều gì?","en":"At a toy shop, the top shelf has 45 puzzle sets and the bottom shelf has fewer. What is missing to find the total sets on both shelves?"},
          {"vi":"Kệ dưới có ít hơn kệ trên bao nhiêu bộ xếp hình","en":"How many fewer puzzle sets the bottom shelf has"},
          [{"vi":"Giá tiền của mỗi bộ xếp hình trên hai kệ","en":"The price of each puzzle set on both shelves","loi":{"vi":"Giá tiền không cho biết số bộ xếp hình ở kệ dưới. Cần thông tin để tính số bộ ở bước 1.","en":"Price does not give the count on the bottom shelf. We need the number to find step 1."}},
            {"vi":"Số miếng ghép có trong mỗi hộp xếp hình","en":"How many pieces are inside each puzzle box","loi":{"vi":"Đề hỏi tổng số bộ xếp hình, không hỏi số miếng ghép. Xem bước 1 tìm kệ dưới còn thiếu gì.","en":"The question asks for total sets, not pieces. Check what is needed to find the bottom shelf."}},
            {"vi":"Không thiếu gì, chỉ cần lấy 45 cộng 45 là ra","en":"Nothing missing, just add 45 and 45","loi":{"vi":"Kệ dưới có ít hơn kệ trên nên không thể bằng 45 bộ. Cần biết chính xác ít hơn bao nhiêu bộ.","en":"The bottom shelf has fewer than 45 sets. We must know exactly how many fewer."}}],
          {"vi":"Bước 1 cần tính số bộ ở kệ dưới bằng cách lấy 45 trừ phần ít hơn. Vì chưa biết kệ dưới ít hơn bao nhiêu bộ nên chưa tính được tổng cả hai kệ.","en":"Step 1 finds the bottom shelf by subtracting the difference from 45. Without knowing how many fewer, we cannot find the total."}),
        q("ts-solve-tt1", "m3-two-step", 1,
          {"vi":"Nhìn biểu đồ tranh số táo giả sử. Cô bán hàng gộp cả hai rổ rồi chia đều vào 5 túi. Hiếu tính 20 + 30 = 50 quả rồi dừng lại ghi đáp số. Bạn Hiếu làm sai ở đâu?","en":"Look at the sample apple pictograph. The seller combines both baskets and packs them equally into 5 bags. Hieu calculates 20 + 30 = 50 and stops. Where did Hieu go wrong?"},
          {"vi":"Dừng sau bước tính tổng, quên chia đều cho 5 túi","en":"Stopped after finding the total and forgot to divide by 5 bags"},
          [{"vi":"Hiếu đọc sai biểu đồ tranh, rổ xanh chỉ có 6 quả","en":"Hieu misread the pictograph; the green basket has only 6","loi":{"vi":"Mỗi hình ứng với 5 quả táo nên 6 hình đúng là 30 quả. Kiểm tra xem Hiếu đã làm đủ hai bước chưa.","en":"Each icon equals 5 apples, so 6 icons really is 30 apples. Check if Hieu finished both steps."}},
            {"vi":"Bước 1 phải lấy 30 trừ 20 thay vì cộng hai rổ lại","en":"Step 1 should subtract 20 from 30 instead of adding","loi":{"vi":"Cô bán hàng gộp cả hai rổ nên bước 1 cộng lại là đúng. Xem đề còn yêu cầu chia đều vào 5 túi.","en":"The seller combined both baskets, so adding in step 1 is right. Check the next step with 5 bags."}},
            {"vi":"Bạn Hiếu giải đúng và đã tìm ra số táo mỗi túi","en":"Hieu solved it right and found the apples per bag","loi":{"vi":"50 quả là tổng số táo của cả hai rổ, chưa phải số táo trong mỗi túi sau khi chia đều cho 5.","en":"50 apples is the total of both baskets, not the number in each of the 5 bags."}}],
          {"vi":"50 quả mới là bước 1 (tổng số táo hai rổ). Hiếu quên bước 2: chia đều 50 : 5 = 10 quả mỗi túi.","en":"50 apples is only step 1 (combined total). Hieu forgot step 2: dividing 50 ÷ 5 = 10 apples per bag."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"quả táo","en":"apples"},"hang":[{"soHinh":4,"nhan":{"vi":"Rổ đỏ","en":"Red basket"}},{"soHinh":6,"nhan":{"vi":"Rổ xanh","en":"Green basket"}}],"alt":{"vi":"Biểu đồ tranh số táo giả sử, mỗi hình 5 quả: Rổ đỏ 4 hình, Rổ xanh 6 hình.","en":"Sample apple pictograph, each icon = 5 apples: Red basket 4 icons, Green basket 6 icons."}}),
        q("ts-solve-tt2", "m3-two-step", 3,
          {"vi":"Nhìn biểu đồ số bánh bao giả sử mẹ hấp trong hai buổi. Mẹ xếp đều tất cả số bánh đó vào 4 hộp mang đi biếu. Mỗi hộp có bao nhiêu cái bánh?","en":"Look at the sample chart of steamed buns Mum made in two sessions. She packs all of them equally into 4 gift boxes. How many buns go in each box?"},
          {"vi":"9 cái bánh","en":"9 buns"},
          [{"vi":"36 cái bánh","en":"36 buns","loi":{"vi":"Số này mới là tổng số bánh hấp trong cả hai buổi. Cần làm tiếp bước chia đều vào 4 hộp.","en":"That is only the total buns from both sessions. Complete step two by dividing into 4 boxes."}},
            {"vi":"6 cái bánh","en":"6 buns","loi":{"vi":"Cách này chỉ chia riêng số bánh buổi sáng cho 4, quên cộng số bánh buổi chiều.","en":"This divided only the morning buns by 4 and left out the afternoon buns."}},
            {"vi":"27 cái bánh","en":"27 buns","loi":{"vi":"Cách này chia riêng buổi chiều cho 4 rồi cộng với buổi sáng. Cần cộng tổng trước rồi mới chia 4.","en":"This divided only the afternoon buns by 4 before adding morning. Add both sessions first, then divide."}}],
          {"vi":"Bước 1 tìm tổng số bánh: 24 + 12 = 36 cái. Bước 2 chia đều vào 4 hộp: 36 : 4 = 9 cái bánh mỗi hộp.","en":"Step 1 total buns: 24 + 12 = 36. Step 2 divide equally into 4 boxes: 36 ÷ 4 = 9 buns per box."},
          {"loai":"cot","donVi":{"vi":"cái","en":"buns"},"vach":4,"cot":[{"so":24,"nhan":{"vi":"Buổi sáng","en":"Morning"}},{"so":12,"nhan":{"vi":"Buổi chiều","en":"Afternoon"}}],"alt":{"vi":"Biểu đồ cột số bánh bao giả sử, mỗi vạch 4 cái: Buổi sáng 24 cái, Buổi chiều 12 cái.","en":"Sample steamed buns bar chart, step 4 buns: Morning 24, Afternoon 12."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);
