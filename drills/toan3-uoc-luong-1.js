/* Bộ luyện Toán 3 ước lượng, thử lại và chọn cách làm, phần 1: 34 kĩ năng, mỗi kĩ năng 2 câu (tt7: kết quả này có hợp lí không; tt8: chọn cách làm đúng, chưa cần ra kết quả).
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
      var len = function (c) { var t = two(c).vi, ps = t.match(/(\d+)\/(\d+)/), v = ps ? ps[1] / ps[2] : Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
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
  var GOAL = { vi: 'Con chưa cần tính hết. Hãy nghĩ xem kết quả có hợp lí không, hoặc cách làm nào đúng.', en: 'You need not work everything out. Decide if a result is reasonable, or which method is right.' };

  KL.toan3UocLuong1Drills = [
    {
      id: "toan3-ul-nhan-chia", title: {"vi":"Toán 3 · Ước lượng, thử lại: nhân, chia và gấp, giảm","en":"Maths 3 · Estimate and check: times, division and times as many"}, goal: GOAL,
      levels: [
        lv("md-meaning", "Ý nghĩa của phép nhân, phép chia", "What multiplying and dividing mean"),
        lv("md-rem", "Phép chia có dư", "Division with a remainder"),
        lv("tm-scale", "Gấp lên, giảm đi một số lần", "Making a number several times bigger or smaller"),
        lv("tm-ratio", "Số lớn gấp mấy lần số bé", "How many times bigger one number is")
      ],
      questions: [
        q("md-meaning-tt7", "m3-mul-div", 1,
          {"vi":"Biểu đồ tranh cho biết số chậu hoa trên 3 kệ, mỗi chậu vẽ ứng với 4 chậu thật. Chưa cần tính kĩ, tổng số chậu hoa gần số nào nhất?","en":"The pictogram shows flowerpots on 3 shelves, with each symbol equal to 4 pots. Without exact calculation, which total is closest?"},
          {"vi":"Khoảng 4 chục chậu","en":"About 40 pots"},
          [{"vi":"Khoảng 1 chục chậu","en":"About 10 pots","loi":{"vi":"Cách này mới đếm số hình vẽ mà chưa nhân với số chậu mỗi hình đại diện. Xem lại chú thích của biểu đồ.","en":"This only counts the symbols without multiplying by what each symbol stands for. Check the key."}},
            {"vi":"Khoảng 2 chục chậu","en":"About 20 pots","loi":{"vi":"Ước lượng này mới tính khoảng một nửa số hình vẽ trên cả ba kệ. Đếm đủ số hình ở tất cả các hàng rồi ước lượng lại.","en":"This estimate covers only about half of all the symbols. Count every row before estimating."}},
            {"vi":"Khoảng 8 chục chậu","en":"About 80 pots","loi":{"vi":"Mỗi kệ chỉ có chừng 3 đến 4 hình vẽ nên tổng không thể lớn gấp đôi mức đó. Nhẩm lại số hình nhân với 4.","en":"Each shelf has only 3 or 4 symbols, so the total cannot be twice as large. Re-estimate the symbols times 4."}}],
          {"vi":"Có tất cả 3 + 4 + 3 = 10 hình vẽ, mỗi hình ứng với 4 chậu nên có đúng 10 × 4 = 40 chậu, tức khoảng 4 chục chậu.","en":"There are 3 + 4 + 3 = 10 symbols in all. At 4 pots each, 10 × 4 = 40 pots, or about 40 pots."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"chậu hoa","en":"flowerpots"},"hang":[{"soHinh":3,"nhan":{"vi":"Kệ 1","en":"Shelf 1"}},{"soHinh":4,"nhan":{"vi":"Kệ 2","en":"Shelf 2"}},{"soHinh":3,"nhan":{"vi":"Kệ 3","en":"Shelf 3"}}],"alt":{"vi":"Biểu đồ tranh số chậu hoa, mỗi hình ứng với 4 chậu: Kệ 1 có 3 hình, Kệ 2 có 4 hình, Kệ 3 có 3 hình.","en":"Pictogram of flowerpots, 1 symbol = 4 pots: Shelf 1 has 3 symbols, Shelf 2 has 4, Shelf 3 has 3."}}),
        q("md-meaning-tt8", "m3-mul-div", 3,
          {"vi":"Cô phụ trách xếp 54 chiếc còi vào các túi, mỗi túi 6 chiếc. Sau khi chia ra 9 túi, phép tính nào dùng để thử lại kết quả?","en":"A coach packs 54 whistles into bags of 6 and gets 9 bags. Which calculation checks the result?"},
          {"vi":"Lấy 6 × 9 xem có bằng 54 không","en":"Check if 6 × 9 equals 54"},
          [{"vi":"Lấy 54 − 9 xem có bằng 6 không","en":"Check if 54 − 9 equals 6","loi":{"vi":"Phép trừ không phải phép tính ngược của phép chia. Nghĩ xem gộp 9 túi, mỗi túi 6 chiếc dùng phép gì.","en":"Subtraction is not the inverse of division. Think which operation combines 9 equal bags of 6."}},
            {"vi":"Lấy 9 + 6 xem có bằng 54 không","en":"Check if 9 + 6 equals 54","loi":{"vi":"Cộng số túi với số còi mỗi túi không ra tổng số còi. Nhớ lại mối quan hệ giữa chia và nhân.","en":"Adding the number of bags and whistles per bag does not give the total. Recall how division links to multiplication."}},
            {"vi":"Lấy 54 × 6 xem có bằng 9 không","en":"Check if 54 × 6 equals 9","loi":{"vi":"Nhân tổng số còi với 6 sẽ ra số rất lớn, không phải số túi. Thử gộp các nhóm bằng nhau từ thương.","en":"Multiplying the total by 6 makes a huge number, not the bags. Try combining equal groups using the quotient."}}],
          {"vi":"Phép nhân là phép tính ngược của phép chia. Thử lại 54 : 6 = 9 bằng cách lấy 6 × 9 = 54.","en":"Multiplication is the inverse of division. Check 54 ÷ 6 = 9 by computing 6 × 9 = 54."}),
        q("md-rem-tt7", "m3-mul-div", 0,
          {"vi":"Nhìn bảng kết quả bốn phép chia có dư. Bạn Trâm nói chỉ có đúng một phép tính viết sai quy tắc số dư. Bạn Trâm nói đúng hay sai?","en":"Look at the table of four divisions with remainders. Tram says only one breaks the remainder rule. Is Tram right or wrong?"},
          {"vi":"Đúng, có đúng một phép sai quy tắc","en":"Right, exactly one breaks the rule"},
          [{"vi":"Sai, cả bốn phép đều viết đúng","en":"Wrong, all four are written right","loi":{"vi":"Cách này mới thử nhân thương với số chia rồi cộng số dư, chưa so số dư với số chia. Kiểm tra lại từng dòng.","en":"This only checks quotient times divisor plus remainder without comparing the remainder to the divisor."}},
            {"vi":"Sai, có hai phép viết sai quy tắc","en":"Wrong, two break the rule","loi":{"vi":"Số dư chỉ sai khi lớn hơn hoặc bằng số chia, không phải cứ khác 0 là sai. So kĩ số dư với số chia ở mỗi dòng.","en":"A remainder is only invalid if it is at least the divisor, not whenever it is non-zero. Check each row."}},
            {"vi":"Sai, cả bốn phép đều viết sai","en":"Wrong, all four break the rule","loi":{"vi":"Phép chia có dư vẫn hợp lệ miễn là số dư bé hơn số chia và thử lại khớp số bị chia. Kiểm tra từng dòng một.","en":"A division with remainder is valid when the remainder is less than the divisor and checks out. Inspect each row."}}],
          {"vi":"Ở dòng D, chia cho 7 mà dư 8 (8 lớn hơn 7) nên sai quy tắc. Ba dòng A, B, C đều có số dư bé hơn số chia và tính đúng, nên Trâm nói đúng.","en":"Row D divides by 7 with remainder 8 (8 is greater than 7), which breaks the rule. Rows A, B, and C are valid, so Tram is right."},
          {"loai":"bang","cot":[{"vi":"Dòng","en":"Row"},{"vi":"Phép tính","en":"Division"},{"vi":"Kết quả","en":"Result"}],"hang":[["A","31 : 7",{"vi":"4 dư 3","en":"4 rem 3"}],["B","46 : 8",{"vi":"5 dư 6","en":"5 rem 6"}],["C","32 : 9",{"vi":"3 dư 5","en":"3 rem 5"}],["D","43 : 7",{"vi":"5 dư 8","en":"5 rem 8"}]],"alt":{"vi":"Bảng bốn phép chia: A là 31 : 7 = 4 dư 3; B là 46 : 8 = 5 dư 6; C là 32 : 9 = 3 dư 5; D là 43 : 7 = 5 dư 8.","en":"Table of four divisions: A is 31 ÷ 7 = 4 rem 3; B is 46 ÷ 8 = 5 rem 6; C is 32 ÷ 9 = 3 rem 5; D is 43 ÷ 7 = 5 rem 8."}}),
        q("md-rem-tt8", "m3-mul-div", 2,
          {"vi":"Xưởng mộc có 37 thanh gỗ, cứ 5 thanh đóng được 1 chiếc ghế. Muốn biết đóng được nhiều nhất mấy chiếc ghế hoàn chỉnh, sau khi chia 37 : 5 = 7 (dư 2) ta xử lí phần dư thế nào?","en":"A workshop has 37 planks and needs 5 per stool. After 37 ÷ 5 = 7 (rem 2), how do we handle the remainder for full stools?"},
          {"vi":"Bỏ phần dư, chỉ lấy 7 chiếc ghế","en":"Drop the remainder and take 7 stools"},
          [{"vi":"Cộng thêm 1 thành 8 chiếc ghế","en":"Add 1 to make 8 stools","loi":{"vi":"Cách này áp dụng cho bài cần chở hết hay đựng hết. Thử nghĩ xem 2 thanh gỗ lẻ có đóng đủ 1 chiếc ghế không.","en":"That rule fits packing or seating everyone. Think whether 2 spare planks can build a complete stool."}},
            {"vi":"Cộng số dư 2 vào thương thành 9 chiếc","en":"Add remainder 2 to 7 to get 9","loi":{"vi":"Số dư là thanh gỗ còn lẻ, không phải chiếc ghế nên không cộng trực tiếp vào số ghế. Đọc lại đơn vị của thương và số dư.","en":"The remainder is leftover planks, not stools, so it cannot be added to the stools. Check the units."}},
            {"vi":"Lấy 7 trừ đi 2 còn 5 chiếc ghế","en":"Subtract 2 from 7 to get 5 stools","loi":{"vi":"Thanh gỗ thừa không làm hỏng những chiếc ghế đã đóng xong. Xem lại 7 chiếc ghế đã dùng hết bao nhiêu thanh gỗ.","en":"Leftover planks do not ruin the stools already made. Check how many planks 7 stools use."}}],
          {"vi":"Vì 2 thanh gỗ còn dư không đủ 5 thanh để đóng thêm 1 chiếc ghế hoàn chỉnh, ta bỏ phần dư và đóng được nhiều nhất 7 chiếc ghế.","en":"Since 2 leftover planks are not enough for another stool of 5, we drop the remainder and make at most 7 full stools."}),
        q("tm-scale-tt7", "m3-times-more-less", 2,
          {"vi":"Biểu đồ cột ghi số viên bi của Khanh và Tú. Muốn tìm số bi khi gấp số bi của Khanh lên 4 lần, kết quả nào chắc chắn không thể đúng?","en":"The bar chart shows marbles owned by Khanh and Tu. If Khanh's marbles are made 4 times as many, which result cannot be right?"},
          {"vi":"16 viên bi","en":"16 marbles"},
          [{"vi":"Nhiều hơn số bi của Tú","en":"More marbles than Tu has","loi":{"vi":"Thử nhẩm số bi của Khanh nhân 4 rồi so với chiều cao cột của Tú xem có lớn hơn không.","en":"Multiply Khanh's bar by 4 and compare it with Tu's bar."}},
            {"vi":"Lớn hơn 40 viên bi","en":"More than 40 marbles","loi":{"vi":"Vì Khanh đã có hơn 10 viên bi, nên gấp 4 lần sẽ lớn hơn 10 × 4 = 40 viên.","en":"Since Khanh already has over 10 marbles, 4 times as many must exceed 10 × 4 = 40."}},
            {"vi":"Bé hơn 60 viên bi","en":"Fewer than 60 marbles","loi":{"vi":"Vì Khanh có ít hơn 15 viên bi, nên gấp 4 lần sẽ ít hơn 15 × 4 = 60 viên.","en":"Since Khanh has fewer than 15 marbles, 4 times as many must be under 15 × 4 = 60."}}],
          {"vi":"Khanh có 12 viên bi. Gấp 4 lần là 12 × 4 = 48 viên (nhiều hơn Tú 30 viên, nằm giữa 40 và 60). 16 viên chỉ là 12 + 4 (thêm 4) nên không thể đúng.","en":"Khanh has 12 marbles. Four times as many is 12 × 4 = 48 (more than Tu's 30, between 40 and 60). 16 is only 12 + 4, so it cannot be right."},
          {"loai":"cot","donVi":{"vi":"viên","en":"marbles"},"vach":6,"cot":[{"so":12,"nhan":{"vi":"Khanh","en":"Khanh"}},{"so":30,"nhan":{"vi":"Tú","en":"Tu"}}],"alt":{"vi":"Biểu đồ cột số viên bi, mỗi vạch 6 viên: Khanh có 12 viên, Tú có 30 viên.","en":"Bar chart of marbles, scale 6: Khanh has 12, Tu has 30."}}),
        q("tm-scale-tt8", "m3-times-more-less", 0,
          {"vi":"Đoạn dây vàng dài 40 cm. Muốn cắt đoạn dây xanh có độ dài giảm đi 5 lần so với dây vàng, ta thực hiện phép tính nào?","en":"A yellow ribbon is 40 cm long. To cut a blue ribbon 5 times shorter than the yellow one, which calculation should you use?"},
          {"vi":"Lấy 40 : 5","en":"Compute 40 ÷ 5"},
          [{"vi":"Lấy 40 − 5","en":"Compute 40 − 5","loi":{"vi":"Trừ đi 5 dùng cho câu \"ngắn hơn 5 cm\", không phải \"giảm đi 5 lần\". Chú ý chữ \"lần\" trong đề.","en":"Subtracting 5 fits '5 cm shorter', not '5 times shorter'. Watch for the word 'times'."}},
            {"vi":"Lấy 40 × 5","en":"Compute 40 × 5","loi":{"vi":"Nhân với 5 làm sợi dây dài gấp 5 lần chứ không ngắn đi. Đọc kĩ từ \"giảm đi\" trong đề.","en":"Multiplying by 5 makes the ribbon 5 times longer, not shorter. Re-read 'shorter'."}},
            {"vi":"Lấy 40 + 5","en":"Compute 40 + 5","loi":{"vi":"Cộng thêm 5 làm sợi dây dài ra, trái ngược với yêu cầu giảm đi 5 lần.","en":"Adding 5 lengthens the ribbon, opposite to making it 5 times shorter."}}],
          {"vi":"Muốn giảm một số đi 5 lần, ta lấy số đó chia cho 5, tức là tính 40 : 5 = 8 cm.","en":"To make a length 5 times shorter, divide it by 5: 40 ÷ 5 = 8 cm."}),
        q("tm-ratio-tt7", "m3-times-more-less", 3,
          {"vi":"Nhìn bảng cân nặng của hai con vật. Bạn Hà nói con dê nặng gấp 5 lần con mèo. Bạn Hà nói đúng hay sai?","en":"Look at the table of two animals' masses. Ha says the goat is 5 times as heavy as the cat. Is Ha right or wrong?"},
          {"vi":"Đúng, vì 4 kg gấp lên 5 lần đúng bằng 20 kg","en":"Right, because 4 kg times 5 equals 20 kg"},
          [{"vi":"Sai, vì con dê nặng gấp 16 lần con mèo","en":"Wrong, the goat is 16 times as heavy as the cat","loi":{"vi":"16 kg là phần con dê nặng hơn con mèo (20 − 4), không phải số lần gấp. Thử ngược 4 × 16 xem có bằng 20 không.","en":"16 kg is how many kilograms heavier the goat is (20 − 4), not how many times. Check if 4 × 16 equals 20."}},
            {"vi":"Sai, vì con dê chỉ nặng gấp 4 lần con mèo","en":"Wrong, the goat is only 4 times as heavy as the cat","loi":{"vi":"Thử nhân ngược: 4 kg × 4 mới được 16 kg, vẫn nhẹ hơn cân nặng con dê trong bảng.","en":"Check backwards: 4 kg × 4 is only 16 kg, lighter than the goat in the table."}},
            {"vi":"Sai, vì muốn tìm gấp mấy lần phải lấy 20 + 4","en":"Wrong, you must compute 20 + 4 to find how many times","loi":{"vi":"Cộng hai cân nặng cho ra tổng khối lượng cả hai con vật, không cho biết con lớn gấp mấy lần con bé.","en":"Adding both masses gives the combined weight, not how many times heavier one is."}}],
          {"vi":"Lấy số lớn chia số bé: 20 : 4 = 5 lần. Thử lại: 4 × 5 = 20 kg, khớp đúng bảng. Bạn Hà nói đúng.","en":"Divide the larger mass by the smaller: 20 ÷ 4 = 5 times. Check: 4 × 5 = 20 kg. Ha is right."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Cân nặng","en":"Mass"}],"hang":[[{"vi":"Con mèo","en":"Cat"},"4 kg"],[{"vi":"Con dê","en":"Goat"},"20 kg"]],"alt":{"vi":"Bảng cân nặng: Con mèo nặng 4 kg, Con dê nặng 20 kg.","en":"Table of masses: Cat is 4 kg, Goat is 20 kg."}}),
        q("tm-ratio-tt8", "m3-times-more-less", 1,
          {"vi":"Anh cao 150 cm, em bé mới tập đi cao 75 cm. Muốn kiểm tra xem anh có cao gấp 2 lần em không mà không cần chia, cách nào nhanh nhất?","en":"An older brother is 150 cm tall and a toddler is 75 cm tall. Without dividing, what is the fastest way to check if he is twice as tall?"},
          {"vi":"Lấy 75 × 2 xem có đúng bằng 150 cm không","en":"Check if 75 × 2 equals 150 cm"},
          [{"vi":"Lấy 150 − 75 xem có bằng 2 không","en":"Check if 150 − 75 equals 2","loi":{"vi":"150 − 75 cho biết anh cao hơn em bao nhiêu xăng-ti-mét, không phải số lần gấp.","en":"150 − 75 gives how many centimetres taller he is, not how many times taller."}},
            {"vi":"Lấy 75 + 2 xem có bằng 150 cm không","en":"Check if 75 + 2 equals 150 cm","loi":{"vi":"Cộng thêm 2 cm là cao hơn 2 cm, không phải cao gấp 2 lần.","en":"Adding 2 cm means 2 cm taller, not 2 times as tall."}},
            {"vi":"Lấy 150 × 2 xem có bằng 75 cm không","en":"Check if 150 × 2 equals 75 cm","loi":{"vi":"Nhân chiều cao người lớn với 2 sẽ ra 300 cm, không thể bằng chiều cao em bé. Phải nhân số bé với 2.","en":"Doubling the taller height gives 300 cm, not the toddler's height. Double the smaller height instead."}}],
          {"vi":"Thử ngược bằng phép nhân: gấp chiều cao của em lên 2 lần là 75 × 2 = 150 cm, đúng bằng chiều cao của anh.","en":"Check by multiplying: doubling the toddler's height gives 75 × 2 = 150 cm, matching the older brother."})
      ]
    },
    {
      id: "toan3-ul-mot-phan-tien", title: {"vi":"Toán 3 · Ước lượng, thử lại: một phần mấy và tiền","en":"Maths 3 · Estimate and check: unit fractions and money"}, goal: GOAL,
      levels: [
        lv("fr-equal", "Một phần mấy: các phần phải bằng nhau", "Unit fractions: the parts must be equal"),
        lv("fr-compare", "So sánh một phần hai, một phần ba, một phần tư", "Comparing a half, a third and a quarter"),
        lv("fr-of", "Tìm một phần mấy của một số", "Finding a fraction of a number"),
        lv("mo-count", "Đếm và đổi tiền", "Counting and swapping money"),
        lv("mo-change", "Tính tiền thối", "Working out change")
      ],
      questions: [
        q("fr-equal-tt7", "m3-fractions", 1,
          {"vi":"Tấm bìa hình chữ nhật trên lưới ô vuông được chia bằng một nét cắt thành phần tô đậm và phần trắng. Nhìn hình, có thể gọi phần tô đậm là 1/3 tấm bìa không?","en":"The rectangular card on the grid is split into a shaded part and a white part. Can the shaded part be called 1/3 of the card?"},
          {"vi":"Có, vì phần tô bằng đúng 1 phần trong 3 phần bằng nhau","en":"Yes, it equals 1 of 3 equal parts"},
          [{"vi":"Không, vì hình chỉ có hai mảng tô và trắng","en":"No, there are only two colour areas","loi":{"vi":"Đừng chỉ đếm số màu mà hãy đếm số ô vuông để xem phần trắng gấp mấy lần phần tô đậm.","en":"Do not just count colours; count the grid squares to see how many shaded parts fit in the whole card."}},
            {"vi":"Không, vì có 4 ô tô đậm nên phải là 1/4","en":"No, 4 shaded squares means 1/4","loi":{"vi":"Số ô tô đậm không phải là mẫu số. Hãy so số ô tô đậm với tổng số ô của cả tấm bìa.","en":"The number of shaded squares is not the denominator. Compare shaded squares with the total squares."}},
            {"vi":"Không, vì cả tấm bìa có 12 ô nên phải là 1/12","en":"No, 12 total squares means 1/12","loi":{"vi":"Chỉ khi tô đúng 1 ô trong 12 ô mới là 1/12. Thử chia 12 ô thành các nhóm bằng phần tô đậm xem được mấy nhóm.","en":"Only 1 shaded square out of 12 would be 1/12. See how many equal groups the size of the shaded part fill the card."}}],
          {"vi":"Cả tấm bìa có 12 ô vuông, phần tô đậm có 4 ô. Vì 12 : 4 = 3 phần bằng nhau nên phần tô đậm đúng bằng 1/3 tấm bìa.","en":"The card has 12 squares and 4 are shaded. Since 12 ÷ 4 = 3 equal parts, the shaded part is exactly 1/3 of the card."},
          {"loai":"luoi","dong":["##....","##...."],"alt":{"vi":"Lưới hình chữ nhật 2 hàng, 6 cột gồm 12 ô vuông: 2 cột đầu ở bên trái (4 ô) được tô đậm, 4 cột còn lại (8 ô) để trắng.","en":"A 2-by-6 grid of 12 squares: the left 2 columns (4 squares) are shaded, and the remaining 4 columns (8 squares) are blank."}}),
        q("fr-equal-tt8", "m3-fractions", 3,
          {"vi":"Muốn chia một tờ giấy chữ nhật thành 4 phần bằng nhau để tô đúng 1/4, bạn Quân gấp đôi tờ giấy theo chiều ngang rồi gấp lệch một góc. Quân nói vẫn được 4 phần bằng nhau. Quân nói đúng hay sai?","en":"To split a rectangular sheet into quarters, Quan folds it in half once, then folds one corner unevenly. He says all 4 parts are still equal. Is he right or wrong?"},
          {"vi":"Sai, phải gấp khít mép hai lần mới ra 4 phần bằng nhau","en":"Wrong, both folds must align edges evenly"},
          [{"vi":"Đúng, hễ gấp hai nếp là luôn có 4 phần bằng nhau","en":"Right, any two folds make 4 equal parts","loi":{"vi":"Hai nếp gấp có thể tạo 4 mảnh nhưng chưa chắc các mảnh chồng khít nhau. Thử hình dung khi mở tờ giấy gấp lệch ra.","en":"Two folds can make 4 pieces, yet the pieces may not overlap evenly. Picture unfolding an uneven fold."}},
            {"vi":"Đúng, miễn là lần gấp đầu tiên đã chia đôi đều","en":"Right, as long as the first fold is even","loi":{"vi":"Lần gấp đầu chỉ đảm bảo hai nửa bằng nhau, còn lần gấp sau quyết định hai phần nhỏ trong mỗi nửa có đều không.","en":"The first fold only makes equal halves; the second fold decides whether the smaller parts match."}},
            {"vi":"Sai, muốn chia 4 phần bằng nhau phải gấp bốn lần","en":"Wrong, making 4 equal parts needs four folds","loi":{"vi":"Mỗi lần gấp đôi làm số phần tăng gấp đôi. Thử đếm số phần tạo ra sau 2 lần gấp khít mép.","en":"Each halving fold doubles the parts. Count how many parts appear after 2 even folds."}}],
          {"vi":"Gấp lệch khiến các mảnh to nhỏ khác nhau nên không gọi là 1/4. Muốn có 4 phần bằng nhau, chỉ cần gấp đôi khít mép hai lần.","en":"An uneven fold makes pieces of different sizes, so they are not quarters. Two even half-folds align all 4 parts equally."}),
        q("fr-compare-tt7", "m3-fractions", 0,
          {"vi":"Bốn bạn cùng rót nước từ bốn ca giống hệt nhau theo bảng sau. Không cần đổi ra mi-li-lít, kết luận nào chắc chắn sai?","en":"Four children pour water from four identical jugs as shown. Without converting to millilitres, which conclusion must be wrong?"},
          {"vi":"Dũng rót nhiều nước hơn An","en":"Dung poured more water than An"},
          [{"vi":"An rót nhiều nước nhất trong bốn bạn","en":"An poured the most water of all four","loi":{"vi":"So các phần của cùng một ca: chia càng ít phần thì mỗi phần càng nhiều. Kiểm tra lại xem ai chia ít phần nhất.","en":"For identical jugs, fewer equal parts mean a larger share. Check who split the jug into the fewest parts."}},
            {"vi":"Chi rót ít nước hơn Bình","en":"Chi poured less water than Binh","loi":{"vi":"So 1/4 và 1/3 của hai ca giống nhau: số dưới gạch lớn hơn thì mỗi phần lớn hơn hay bé hơn?","en":"Compare 1/4 and 1/3 of identical jugs: does a larger bottom number mean a bigger or smaller share?"}},
            {"vi":"Dũng rót ít nước nhất trong bốn bạn","en":"Dung poured the least water of all four","loi":{"vi":"Chia ca thành càng nhiều phần bằng nhau thì một phần càng ít nước. Xem số phần dưới dấu gạch ở từng dòng.","en":"Splitting a jug into more equal parts makes each part smaller. Compare the bottom numbers."}}],
          {"vi":"Bốn ca giống nhau nên 1/2 lớn hơn 1/3, lớn hơn 1/4 và lớn hơn 1/6. Dũng rót 1/6 ca là ít nhất, nên nói Dũng rót nhiều hơn An (1/2 ca) chắc chắn sai.","en":"Since the jugs are identical, 1/2 is larger than 1/3, 1/4, and 1/6. Dung poured 1/6, the least, so saying Dung poured more than An is wrong."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Phần nước","en":"Share"}],"hang":[["An",{"vi":"1/2 ca","en":"1/2 jug"}],["Bình",{"vi":"1/3 ca","en":"1/3 jug"}],["Chi",{"vi":"1/4 ca","en":"1/4 jug"}],["Dũng",{"vi":"1/6 ca","en":"1/6 jug"}]],"alt":{"vi":"Bảng phần nước rót từ bốn ca giống nhau: An 1/2 ca, Bình 1/3 ca, Chi 1/4 ca, Dũng 1/6 ca.","en":"Table of water poured from identical jugs: An 1/2 jug, Binh 1/3 jug, Chi 1/4 jug, Dung 1/6 jug."}}),
        q("fr-compare-tt8", "m3-fractions", 2,
          {"vi":"Hà nói 1/3 thanh sô-cô-la của Hà dài hơn 1/2 thanh sô-cô-la của Khôi. Trước khi tin lời Hà, điều đầu tiên con cần kiểm tra là gì?","en":"Ha says 1/3 of her chocolate bar is longer than 1/2 of Khoi's bar. What should you check first before agreeing?"},
          {"vi":"Xem hai thanh sô-cô-la ban đầu có dài bằng nhau không","en":"Check if both whole bars have the same length"},
          [{"vi":"Xem hai phần sô-cô-la có cùng số miếng nhỏ không","en":"Check if both pieces have the same number of small squares","loi":{"vi":"Số miếng nhỏ không cho biết mỗi miếng dài bao nhiêu. Nghĩ xem điều gì làm 1/3 vẫn có thể dài hơn 1/2.","en":"The number of squares does not tell you how long each one is. What could make 1/3 longer than 1/2?"}},
            {"vi":"Xem số 3 có lớn hơn số 2 không","en":"Check if 3 is greater than 2","loi":{"vi":"Trên cùng một thanh thì 1/3 luôn ngắn hơn 1/2 dù 3 lớn hơn 2. Điều cần kiểm nằm ở cả hai thanh ban đầu.","en":"On the same bar, 1/3 is always shorter than 1/2 even though 3 exceeds 2. Check the starting bars instead."}},
            {"vi":"Xem 1/3 và 1/2 có cùng tử số không","en":"Check if 1/3 and 1/2 have the same top number","loi":{"vi":"Nhìn là thấy hai tử số cùng là 1 rồi. Lời Hà nói còn tuỳ vào điều gì ở ngoài hai phân số?","en":"You can see that both top numbers are 1. What else, outside the two fractions, does the claim depend on?"}}],
          {"vi":"Chỉ so thẳng 1/3 với 1/2 khi hai thanh ban đầu bằng nhau. Nếu thanh của Hà rất dài còn thanh của Khôi ngắn thì 1/3 thanh của Hà vẫn có thể dài hơn.","en":"You can compare 1/3 and 1/2 directly only for equal wholes. If Ha's bar is much longer than Khoi's, 1/3 of hers could be longer."}),
        q("fr-of-tt7", "m3-fractions", 2,
          {"vi":"Biểu đồ cột cho biết số nhãn vở của ba bạn. Tìm 1/4 số nhãn vở của bạn nhiều nhãn nhất thì kết quả nào không thể đúng?","en":"The bar chart shows stickers owned by three children. Which result cannot be 1/4 of the highest sticker count?"},
          {"vi":"15 nhãn vở","en":"15 stickers"},
          [{"vi":"Ít hơn 10 nhãn vở","en":"Fewer than 10 stickers","loi":{"vi":"Ước lượng xem cột cao nhất là bao nhiêu rồi chia đều làm 4 phần. Mỗi phần có bé hơn 10 không?","en":"Read the tallest bar and split it into 4 equal parts. Is one part smaller than 10?"}},
            {"vi":"Nhiều hơn 5 nhãn vở","en":"More than 5 stickers","loi":{"vi":"Thử nhẩm 5 × 4 = 20 rồi so với chiều cao của cột cao nhất trên biểu đồ.","en":"Try 5 × 4 = 20 and compare it with the tallest bar on the chart."}},
            {"vi":"Bé hơn một nửa số nhãn của bạn đó","en":"Less than half of that child's stickers","loi":{"vi":"Với cùng một số, 1/4 luôn bé hơn 1/2. Hãy tìm câu trái ngược với phép chia làm 4 phần.","en":"For the same amount, 1/4 is always less than 1/2. Look for an impossible value."}}],
          {"vi":"Cột cao nhất là 32 nhãn. Nếu 1/4 là 15 nhãn thì cả số nhãn phải là 15 × 4 = 60, lớn hơn hẳn 32. Thực tế 32 : 4 = 8 nhãn.","en":"The tallest bar is 32 stickers. If 1/4 were 15, the total would be 15 × 4 = 60, far above 32. Actually 32 ÷ 4 = 8."},
          {"loai":"cot","donVi":{"vi":"nhãn","en":"stickers"},"vach":4,"cot":[{"so":20,"nhan":{"vi":"Nga","en":"Nga"}},{"so":32,"nhan":{"vi":"Phúc","en":"Phuc"}},{"so":24,"nhan":{"vi":"My","en":"My"}}],"alt":{"vi":"Biểu đồ cột số nhãn vở, mỗi vạch 4 nhãn: Nga có 20 nhãn, Phúc có 32 nhãn, My có 24 nhãn.","en":"Bar chart of stickers, scale 4: Nga has 20, Phuc has 32, My has 24."}}),
        q("fr-of-tt8", "m3-fractions", 0,
          {"vi":"Thư viện trường có 48 quyển truyện tranh và mang trưng bày 1/6 số truyện đó. Cách làm nào tìm đúng số truyện mang trưng bày?","en":"The library has 48 comic books and displays 1/6 of them. Which method finds the number of books displayed?"},
          {"vi":"Lấy 48 chia đều cho 6","en":"Divide 48 equally by 6"},
          [{"vi":"Lấy 48 trừ đi 6","en":"Subtract 6 from 48","loi":{"vi":"Phép trừ dùng cho bài toán ít hơn 6 quyển, không phải 1/6 số truyện. Nghĩ xem chia thành 6 phần bằng nhau dùng phép gì.","en":"Subtraction finds 6 fewer books, not 1/6 of them. Think which operation splits into 6 equal parts."}},
            {"vi":"Lấy 48 nhân với 6","en":"Multiply 48 by 6","loi":{"vi":"Nhân với 6 sẽ ra số truyện lớn gấp 6 lần lúc đầu, lớn hơn cả tủ sách. Một phần của nhóm phải nhỏ hơn cả nhóm.","en":"Multiplying by 6 gives 6 times as many books, more than the whole shelf. A fraction of a group must be smaller."}},
            {"vi":"Lấy 48 trừ đi 1 rồi chia cho 6","en":"Subtract 1 from 48 then divide by 6","loi":{"vi":"Số 1 ở trên dấu gạch cho biết lấy một phần sau khi chia đều, không phải bớt 1 quyển trước khi chia.","en":"The 1 on top means taking one equal share after dividing, not taking 1 book away beforehand."}}],
          {"vi":"Muốn tìm 1/6 của 48 quyển truyện, ta chia đều tổng số truyện cho 6, tức là tính 48 : 6.","en":"To find 1/6 of 48 comic books, divide the total equally by 6, which is 48 ÷ 6."}),
        q("mo-count-tt7", "m3-money", 3,
          {"vi":"Nhìn bảng số tiền trong ví bốn bạn. Chưa cần cộng hết từng nghìn, bạn nào chắc chắn không đủ 50 000 đồng để mua quả bóng?","en":"Look at the four wallets in the table. Without adding every thousand, who certainly has less than 50 000 dong for a ball?"},
          {"vi":"Bạn Kiên","en":"Kien"},
          [{"vi":"Bạn Thảo","en":"Thao","loi":{"vi":"Nhìn kĩ mệnh giá các tờ tiền lớn trước khi đếm số tờ. Hai tờ lớn cộng lại đã chạm hoặc vượt mốc 50 000 chưa?","en":"Check the big notes before counting how many notes there are. Do the large notes already reach 50 000?"}},
            {"vi":"Bạn Sơn","en":"Son","loi":{"vi":"Cẩn thận đừng thấy ít tờ mà tưởng ít tiền. Đọc số mệnh giá ghi trên từng tờ trong bảng.","en":"Fewer notes does not always mean less money. Read the face value of each note in the table."}},
            {"vi":"Bạn Vy","en":"Vy","loi":{"vi":"Thử nhân số tờ với mệnh giá của chúng xem tổng có đạt ít nhất 50 000 đồng không.","en":"Multiply the number of notes by their face value to see if the total reaches 50 000 dong."}}],
          {"vi":"Kiên có 9 tờ 5 000 đồng, chưa đủ 10 tờ 5 000 đồng (50 000 đồng) nên chắc chắn thiếu (chỉ 45 000 đồng). Ba bạn kia đều có từ 50 000 đồng trở lên.","en":"Kien has 9 notes of 5 000 dong, fewer than 10 notes (50 000 dong), so he only has 45 000 dong. The other three all have at least 50 000 dong."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Tờ tiền","en":"Notes"}],"hang":[["Thảo",{"vi":"3 tờ 20 000","en":"3 × 20 000"}],["Sơn",{"vi":"1 tờ 50 000","en":"1 × 50 000"}],["Kiên",{"vi":"9 tờ 5 000","en":"9 × 5 000"}],["Vy",{"vi":"5 tờ 10 000","en":"5 × 10 000"}]],"alt":{"vi":"Bảng tiền bốn bạn: Thảo 3 tờ 20 000, Sơn 1 tờ 50 000, Kiên 9 tờ 5 000, Vy 5 tờ 10 000.","en":"Table of notes: Thao 3 of 20 000, Son 1 of 50 000, Kien 9 of 5 000, Vy 5 of 10 000."}}),
        q("mo-count-tt8", "m3-money", 1,
          {"vi":"Mẹ muốn trả đúng 75 000 đồng bằng ít tờ tiền Việt Nam nhất. Mẹ nên bắt đầu chọn từ tờ nào trước?","en":"Mum wants to pay exactly 75 000 dong using the fewest Vietnamese notes. Which note should she pick first?"},
          {"vi":"Chọn tờ 50 000 đồng trước","en":"Pick the 50 000 dong note first"},
          [{"vi":"Chọn tờ 100 000 đồng trước","en":"Pick the 100 000 dong note first","loi":{"vi":"Tờ 100 000 đồng vượt quá 75 000 đồng nên không thể trả đúng giá mà không cần thối. Chọn tờ lớn nhất không vượt quá số tiền cần trả.","en":"A 100 000 dong note exceeds 75 000 dong, so it cannot pay the exact price. Pick the largest note not exceeding the price."}},
            {"vi":"Chọn tờ 5 000 đồng trước cho tròn","en":"Pick the 5 000 dong note first","loi":{"vi":"Bắt đầu từ tờ nhỏ dễ làm mình dùng nhiều tờ lẻ hơn cần thiết. Thử lấy tờ mệnh giá lớn nhất không quá giá món hàng.","en":"Starting with small notes can waste extra notes. Try picking the largest note that fits inside the total."}},
            {"vi":"Chọn tờ 10 000 đồng trước","en":"Pick the 10 000 dong note first","loi":{"vi":"Vẫn còn tờ mệnh giá lớn hơn 10 000 đồng mà bé hơn 75 000 đồng. Chọn tờ lớn nhất phù hợp sẽ gọn số tờ nhất.","en":"There is a larger note below 75 000 dong. Picking the biggest note that fits uses fewer notes."}}],
          {"vi":"Để dùng ít tờ nhất, luôn chọn tờ có mệnh giá lớn nhất không vượt quá 75 000 đồng là tờ 50 000 đồng (sau đó thêm 20 000 và 5 000 đồng).","en":"To use the fewest notes, pick the largest note not exceeding 75 000 dong first, which is 50 000 dong (then 20 000 and 5 000)."}),
        q("mo-change-tt7", "m3-money", 1,
          {"vi":"Bảng ghi bốn lần mua đồ ở tiệm văn phòng phẩm, mỗi lần đều đưa 2 tờ 20 000 đồng. Nhìn nhanh, lần nào ghi tiền thối chắc chắn sai?","en":"The table shows four stationery purchases, each paid with two 20 000 dong notes. Which recorded change is certainly wrong?"},
          {"vi":"Lần 3","en":"Sale 3"},
          [{"vi":"Lần 1","en":"Sale 1","loi":{"vi":"Thử cộng giá món hàng với tiền thối ở lần này xem có khớp đúng 40 000 đồng không.","en":"Add the item price and the change for this sale to see if they make 40 000 dong."}},
            {"vi":"Lần 2","en":"Sale 2","loi":{"vi":"Nhẩm cộng phần nghìn của giá và tiền thối xem có tròn 40 nghìn không trước khi loại.","en":"Add the thousands of the price and the change to see if they total 40 thousand."}},
            {"vi":"Lần 4","en":"Sale 4","loi":{"vi":"Kiểm tra lại bằng phép cộng: giá hàng cộng tiền thối có đúng bằng 40 000 đồng đã đưa không.","en":"Check by adding the price and change to see if they match the 40 000 dong paid."}}],
          {"vi":"Tiền thối phải ít hơn 40 000 đồng đã đưa và cộng với giá đúng bằng 40 000 đồng. Ở Lần 3, tiền thối 44 000 đồng lớn hơn cả tiền đưa nên sai.","en":"Change must be less than the 40 000 dong paid and add with the price to 40 000 dong. Sale 3 lists 44 000 dong change, more than paid, so it is wrong."},
          {"loai":"bang","cot":[{"vi":"Lần","en":"Sale"},{"vi":"Giá (đ)","en":"Price"},{"vi":"Thối (đ)","en":"Change"}],"hang":[["1","13 000","27 000"],["2","19 000","21 000"],["3","16 000","44 000"],["4","24 000","16 000"]],"alt":{"vi":"Bảng bốn lần mua đều đưa 40 000 đồng: Lần 1 giá 13 000 thối 27 000; Lần 2 giá 19 000 thối 21 000; Lần 3 giá 16 000 thối 44 000; Lần 4 giá 24 000 thối 16 000.","en":"Four sales paid with 40 000 dong: Sale 1 price 13 000 change 27 000; Sale 2 price 19 000 change 21 000; Sale 3 price 16 000 change 44 000; Sale 4 price 24 000 change 16 000."}}),
        q("mo-change-tt8", "m3-money", 3,
          {"vi":"Mua quyển truyện 33 000 đồng và đưa 1 tờ 50 000 đồng, cô bán hàng thối 17 000 đồng. Bạn Mai kiểm tra bằng cách lấy 33 000 + 17 000 xem có bằng 50 000 không. Mai làm đúng hay sai?","en":"For a 33 000 dong book paid with 50 000 dong, the clerk gives 17 000 dong change. Mai checks by adding 33 000 + 17 000 to see if it equals 50 000. Is Mai right or wrong?"},
          {"vi":"Đúng, giá hàng cộng tiền thối phải bằng tiền đã đưa","en":"Right, price plus change must equal money paid"},
          [{"vi":"Sai, phải lấy 50 000 + 33 000 để thử lại","en":"Wrong, she must add 50 000 + 33 000 to check","loi":{"vi":"Cộng tiền đưa với giá hàng sẽ ra số lớn hơn tiền trong ví, không kiểm được tiền thối. Thử dùng phép cộng ngược của phép trừ.","en":"Adding payment and price gives more than what was paid. Use the inverse of subtraction to check."}},
            {"vi":"Sai, phải lấy 33 000 − 17 000 để thử lại","en":"Wrong, she must do 33 000 − 17 000 to check","loi":{"vi":"Lấy giá trừ tiền thối chỉ cho biết độ chênh giữa giá và tiền thối, không khớp với tờ 50 000 đồng đã đưa.","en":"Subtracting change from price does not rebuild the 50 000 dong note that was handed over."}},
            {"vi":"Sai, kiểm tra tiền thối chỉ được dùng phép trừ","en":"Wrong, change can only be checked by subtraction","loi":{"vi":"Phép cộng là phép tính ngược của phép trừ, nên cộng lại tại quầy là cách thử lại rất nhanh và chắc chắn.","en":"Addition is the inverse of subtraction, making it a fast and reliable way to verify change at the counter."}}],
          {"vi":"Tiền thối = tiền đã đưa − giá hàng, nên thử lại bằng cách lấy giá hàng + tiền thối = 33 000 + 17 000 = 50 000 đồng. Bạn Mai làm đúng.","en":"Since change = paid − price, checking with price + change = 33 000 + 17 000 = 50 000 dong is right."})
      ]
    },
    {
      id: "toan3-ul-chu-vi-trung-diem", title: {"vi":"Toán 3 · Ước lượng, thử lại: chu vi, diện tích và trung điểm","en":"Maths 3 · Estimate and check: perimeter, area and midpoints"}, goal: GOAL,
      levels: [
        lv("pa-peri", "Chu vi hình chữ nhật, hình vuông", "Perimeter of rectangles and squares"),
        lv("pa-area", "Diện tích hình chữ nhật", "Area of a rectangle"),
        lv("pa-which", "Khi nào tính chu vi, khi nào tính diện tích", "When to find the perimeter and when the area"),
        lv("mp-between", "Ba điểm thẳng hàng, điểm ở giữa hai điểm", "Collinear points and a point between two points"),
        lv("mp-mid", "Tìm trung điểm bằng đo và gấp", "Finding a midpoint by measuring and folding")
      ],
      questions: [
        q("pa-peri-tt7", "m3-perimeter-area", 0,
          {"vi":"Mảnh bìa hình chữ nhật trên lưới ô vuông cạnh 1 cm. Chưa tính kĩ, bạn Huy nói chu vi mảnh bìa là 10 cm. Bạn Huy nói đúng hay sai?","en":"Look at the rectangular card on the 1 cm grid. Without calculating fully, Huy says its perimeter is 10 cm. Is Huy right or wrong?"},
          {"vi":"Sai, vì riêng hai cạnh dài đã hơn 10 cm rồi","en":"Wrong, two long sides alone exceed 10 cm"},
          [{"vi":"Đúng, vì đếm một cạnh dài và một cạnh rộng ra 10 cm","en":"Right, one length plus one width makes 10 cm","loi":{"vi":"Cộng một cạnh dài và một cạnh rộng mới là nửa vòng quanh hình. Hình chữ nhật có tất cả mấy cạnh?","en":"Adding one length and one width covers only half the border. How many sides does a rectangle have?"}},
            {"vi":"Đúng, vì mảnh bìa chỉ có 21 ô vuông nhỏ","en":"Right, the card only has 21 unit squares","loi":{"vi":"Số ô vuông bên trong là diện tích, không quyết định chu vi bằng 10 cm. Thử đếm độ dài hai cạnh dài trước.","en":"Squares inside show area, not a 10 cm perimeter. Try adding just the two long sides first."}},
            {"vi":"Sai, vì chu vi luôn bằng 21 cm như số ô vuông","en":"Wrong, perimeter always equals the 21 squares","loi":{"vi":"Đếm ô vuông bên trong ra diện tích, không phải độ dài đường viền. Hãy cộng độ dài các cạnh quanh mép.","en":"Counting inside squares gives area, not the border length. Add the side lengths around the edge."}}],
          {"vi":"Chiều dài mảnh bìa là 7 cm, nên chỉ hai cạnh dài đã là 7 + 7 = 14 cm, lớn hơn 10 cm. Chu vi đúng là (7 + 3) × 2 = 20 cm, nên Huy nói sai.","en":"The card is 7 cm long, so two long sides alone are 14 cm, already over 10 cm. The true perimeter is 20 cm, so Huy is wrong."},
          {"loai":"luoi","dong":["#######","#######","#######"],"alt":{"vi":"Lưới ô vuông cạnh 1 cm vẽ hình chữ nhật kín gồm 3 hàng, mỗi hàng 7 ô vuông.","en":"A 1 cm grid showing a filled rectangle of 3 rows and 7 columns."}}),
        q("pa-peri-tt8", "m3-perimeter-area", 2,
          {"vi":"Cô giáo muốn đo chu vi một chiếc bàn hình chữ nhật bằng thước dây ngắn. Cách đo nào nhanh mà vẫn ra đúng chu vi?","en":"A teacher wants the perimeter of a rectangular desk using a short tape measure. Which method is fastest yet exact?"},
          {"vi":"Đo một cạnh dài và một cạnh rộng, cộng lại rồi nhân 2","en":"Measure one length and one width, add, then multiply by 2"},
          [{"vi":"Đo một cạnh dài rồi nhân với 4","en":"Measure one long side and multiply by 4","loi":{"vi":"Cách nhân 4 chỉ đúng khi bốn cạnh bằng nhau như hình vuông. Hình chữ nhật có hai cạnh dài và hai cạnh rộng khác nhau.","en":"Multiplying by 4 works only when all four sides are equal, as in a square. A rectangle has different lengths and widths."}},
            {"vi":"Đo một cạnh dài và một cạnh rộng rồi nhân với nhau","en":"Measure one length and one width, then multiply them","loi":{"vi":"Nhân chiều dài với chiều rộng cho ra diện tích mặt bàn, không phải độ dài quanh mép bàn.","en":"Multiplying length by width finds the tabletop area, not the distance around the edge."}},
            {"vi":"Đo một cạnh dài và một cạnh rộng rồi cộng lại là xong","en":"Measure one length and one width, then just add them","loi":{"vi":"Cộng hai cạnh kề nhau mới đo được hai cạnh của bàn. Còn hai cạnh đối diện nữa thì sao?","en":"Adding two neighbouring sides measures only half the border. What about the opposite two sides?"}}],
          {"vi":"Hình chữ nhật có hai cạnh dài bằng nhau và hai cạnh rộng bằng nhau, nên chỉ cần đo một cạnh dài và một cạnh rộng, cộng lại rồi nhân 2.","en":"A rectangle has equal opposite sides, so measuring one length and one width, adding them, and multiplying by 2 gives the exact perimeter."}),
        q("pa-area-tt7", "m3-perimeter-area", 2,
          {"vi":"Một hình chữ nhật trên lưới ô vuông 1 cm² mới được tô hàng trên cùng và cột bên trái. Diện tích cả hình chữ nhật nằm trong khoảng nào?","en":"On a 1 cm² grid, only the top row and the left column of a rectangle have been shaded so far. Which range contains the area of the whole rectangle?"},
          {"vi":"Từ 20 cm² đến 30 cm²","en":"Between 20 cm² and 30 cm²"},
          [{"vi":"Từ 8 cm² đến 12 cm²","en":"Between 8 cm² and 12 cm²","loi":{"vi":"Cách này mới đếm các ô đã tô. Các ô chưa tô có thuộc hình chữ nhật không?","en":"This counts only the shaded squares. Do the unshaded squares belong to the rectangle too?"}},
            {"vi":"Từ 14 cm² đến 18 cm²","en":"Between 14 cm² and 18 cm²","loi":{"vi":"Khoảng này gần với nửa diện tích hoặc chu vi hình. Hãy xem có mấy hàng, mỗi hàng mấy ô vuông.","en":"This range is closer to the perimeter than the filled squares. Count how many rows and squares per row there are."}},
            {"vi":"Từ 35 cm² đến 45 cm²","en":"Between 35 cm² and 45 cm²","loi":{"vi":"Thử nhân số ô hàng trên với số hàng ở cột trái xem có vượt quá 30 ô không.","en":"Multiply the squares in the top row by the number of rows to see if it can exceed 30."}}],
          {"vi":"Hàng trên có 6 ô, cột trái có 4 ô, nên hình gồm 4 hàng, mỗi hàng 6 ô. Diện tích là 6 × 4 = 24 cm², nằm trong khoảng từ 20 cm² đến 30 cm².","en":"The top row has 6 squares and the left column has 4, giving 4 rows of 6. Area = 6 × 4 = 24 cm², between 20 and 30 cm²."},
          {"loai":"luoi","dong":["######","#.....","#.....","#....."],"alt":{"vi":"Lưới 4 hàng, 6 cột: toàn bộ 6 ô ở hàng trên cùng và 4 ô ở cột ngoài cùng bên trái được tô đậm, các ô còn lại để trống.","en":"A 4-by-6 grid: all 6 squares in the top row and all 4 squares in the leftmost column are shaded."}}),
        q("pa-area-tt8", "m3-perimeter-area", 0,
          {"vi":"Một tấm thảm hình vuông có cạnh 5 m. Không cần vẽ hết các ô, phép tính nào kiểm tra đúng số ô vuông cạnh 1 m phủ kín tấm thảm?","en":"A square rug has side 5 m. Without drawing every square, which calculation checks how many 1 m squares cover it?"},
          {"vi":"Lấy 5 × 5","en":"Calculate 5 × 5"},
          [{"vi":"Lấy 5 × 4","en":"Calculate 5 × 4","loi":{"vi":"Nhân độ dài cạnh với 4 tìm độ dài đường viền quanh hình vuông, không phải số ô phủ kín bên trong.","en":"Multiplying a side by 4 finds the border length, not the squares covering the inside."}},
            {"vi":"Lấy 5 + 5","en":"Calculate 5 + 5","loi":{"vi":"Cộng hai cạnh chỉ tính được hai hàng lẻ, chưa phủ hết 5 hàng của hình vuông.","en":"Adding two sides counts only two lines, not all 5 rows of squares inside the rug."}},
            {"vi":"Lấy (5 + 5) × 2","en":"Calculate (5 + 5) × 2","loi":{"vi":"Cách cộng hai cạnh rồi nhân 2 là công thức tính chu vi, không phải diện tích phủ kín.","en":"Adding two sides and multiplying by 2 is the perimeter rule, not the area rule."}}],
          {"vi":"Hình vuông cạnh 5 m gồm 5 hàng, mỗi hàng 5 ô vuông cạnh 1 m, nên diện tích được tính bằng 5 × 5.","en":"A 5 m square has 5 rows of 5 unit squares, so the area is checked by 5 × 5."}),
        q("pa-which-tt7", "m3-perimeter-area", 3,
          {"vi":"Bố muốn lát gạch kín sân vườn hình chữ nhật. Người bán hàng báo kết quả là 36 m. Nhìn đơn vị, con nhận ra điều gì?","en":"Dad wants to tile a rectangular patio. The seller writes the measurement as 36 m. What does the unit tell you?"},
          {"vi":"Chưa hợp lí, vì lát kín mặt sân phải dùng đơn vị diện tích","en":"Unreasonable, tiling a surface needs an area unit"},
          [{"vi":"Hợp lí, vì mét dùng cho cả chiều dài lẫn mặt sân","en":"Reasonable, metres measure both length and surfaces","loi":{"vi":"Mét chỉ đo độ dài đường thẳng hay đường viền. Nhớ lại đơn vị dùng để đếm các ô vuông phủ kín bề mặt.","en":"Metres measure length or borders only. Recall the unit used to count squares covering a surface."}},
            {"vi":"Chưa hợp lí, vì sân vườn phải đo bằng xăng-ti-mét","en":"Unreasonable, a patio must be measured in centimetres","loi":{"vi":"Xăng-ti-mét vẫn là đơn vị đo độ dài, hơn nữa quá nhỏ cho sân vườn. Vấn đề nằm ở loại đại lượng cần đo.","en":"Centimetres are still a length unit and too small for a patio. Look at the type of measurement needed."}},
            {"vi":"Hợp lí, miễn là số 36 chia hết cho 4 cạnh sân","en":"Reasonable, as long as 36 divides by 4 sides","loi":{"vi":"Chia hết cho 4 không biến đơn vị độ dài thành đơn vị diện tích. Xem lại bài đang cần đường viền hay phần bên trong.","en":"Dividing by 4 does not turn a length unit into an area unit. Check whether you need edge or surface."}}],
          {"vi":"Lát gạch kín sân cần tính diện tích, đo bằng đơn vị vuông (như cm² hoặc m²). Ghi 36 m là đơn vị độ dài (chu vi) nên chưa hợp lí.","en":"Tiling covers a surface, which needs square units (like cm² or m²). Writing 36 m gives a length unit, so it is unreasonable."}),
        q("pa-which-tt8", "m3-perimeter-area", 1,
          {"vi":"Bảng ghi bốn việc làm với một tấm bảng lớp hình chữ nhật. Việc nào cần tính diện tích chứ không phải chu vi?","en":"The table lists four tasks for a rectangular classroom board. Which task requires area rather than perimeter?"},
          {"vi":"Việc C","en":"Task C"},
          [{"vi":"Việc A","en":"Task A","loi":{"vi":"Gắn nẹp chạy dọc bốn mép bảng là đo đường bao quanh, không phải phủ kín mặt phẳng.","en":"Trimming along the four edges measures the border, not the flat surface inside."}},
            {"vi":"Việc B","en":"Task B","loi":{"vi":"Dán đèn nhấp nháy quanh viền bảng chỉ cần biết độ dài một vòng quanh mép bảng.","en":"Putting lights around the rim only needs the length around the edge."}},
            {"vi":"Việc D","en":"Task D","loi":{"vi":"Kẻ khung phấn sát bốn cạnh bảng là vẽ theo đường viền, nên gắn với độ dài vòng quanh.","en":"Drawing a chalk border along the edges follows the rim, which is perimeter."}}],
          {"vi":"Sơn xanh kín mặt bảng là phủ toàn bộ phần bên trong nên cần tính diện tích. Ba việc còn lại đều chạy quanh mép bảng nên cần tính chu vi.","en":"Painting the whole board covers the inside surface, which needs area. The other three follow the edges, needing perimeter."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Task"},{"vi":"Mô tả","en":"Action"}],"hang":[["A",{"vi":"Đóng nẹp mép","en":"Frame edges"}],["B",{"vi":"Viền dây đèn","en":"Rim lights"}],["C",{"vi":"Sơn kín mặt","en":"Paint surface"}],["D",{"vi":"Kẻ khung viền","en":"Chalk border"}]],"alt":{"vi":"Bảng bốn việc: A Đóng nẹp mép, B Viền dây đèn, C Sơn kín mặt, D Kẻ khung viền.","en":"Table of four tasks: A Frame edges, B Rim lights, C Paint surface, D Chalk border."}}),
        q("mp-between-tt7", "m3-midpoint", 1,
          {"vi":"Sơ đồ hai chặng trên một con đường thẳng có ba mốc P, Q, R theo đúng thứ tự từ trái sang phải. Nhìn sơ đồ, nhận xét nào đúng?","en":"The diagram shows two stages along a straight road with markers P, Q, R in order from left to right. Which statement is right?"},
          {"vi":"Q ở giữa P và R nhưng không phải trung điểm của PR","en":"Q is between P and R, but not the midpoint of PR"},
          [{"vi":"Q là trung điểm của đoạn PR vì nằm giữa P và R","en":"Q is the midpoint of PR because it lies between them","loi":{"vi":"Nằm giữa mới là điều kiện đầu. So độ dài hai chặng PQ và QR xem chúng có bằng nhau không.","en":"Lying between is only the first condition. Compare the lengths PQ and QR to see if they match."}},
            {"vi":"Ba mốc P, Q, R không thẳng hàng vì hai chặng dài khác nhau","en":"P, Q, R are not in a line because the two stages differ","loi":{"vi":"Hai chặng dài khác nhau vẫn có thể nằm trên cùng một con đường thẳng. Đọc lại đề về con đường.","en":"Unequal stages can still lie on one straight road. Re-read what the prompt says about the road."}},
            {"vi":"P nằm ở giữa Q và R vì P đứng ở đầu bên trái","en":"P is between Q and R because P is on the left","loi":{"vi":"Điểm ở đầu ngoài cùng không thể nằm giữa hai điểm còn lại. Xem thứ tự từ trái sang phải của ba mốc.","en":"An endpoint cannot lie between the other two points. Check the left-to-right order."}}],
          {"vi":"Ba mốc P, Q, R thẳng hàng theo thứ tự nên Q ở giữa P và R. Tuy nhiên PQ = 450 m khác QR = 350 m, nên Q không phải trung điểm của PR.","en":"P, Q, R lie in order on a straight line, so Q is between P and R. Because 450 m ≠ 350 m, Q is not the midpoint."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường P Q R","en":"Line P Q R"},"chang":[{"vi":"PQ: 450 m","en":"PQ: 450 m"},{"vi":"QR: 350 m","en":"QR: 350 m"}]}],"alt":{"vi":"Đường thẳng gồm ba mốc P, Q, R theo thứ tự: chặng PQ dài 450 m, chặng QR dài 350 m.","en":"Straight line P, Q, R in order: segment PQ is 450 m, segment QR is 350 m."}}),
        q("mp-between-tt8", "m3-midpoint", 3,
          {"vi":"Trên sân có ba chiếc cọc cắm cách nhau vài mét. Không dùng thước đo, cách nào kiểm tra được ba cọc có thẳng hàng không?","en":"Three stakes stand a few metres apart in a yard. Without a tape measure, how can you check that they are in a straight line?"},
          {"vi":"Căng dây nối hai cọc ngoài, xem cọc giữa có chạm dây không","en":"Stretch a string between the outer stakes and see if the middle one touches it"},
          [{"vi":"Căng dây từ cọc đầu tới cọc giữa, thấy dây thẳng là được","en":"Stretch a string from the first stake to the middle one and see that it is straight","loi":{"vi":"Hai cọc bất kì lúc nào cũng nối được bằng một đoạn thẳng. Cách này đã kiểm đủ ba cọc chưa?","en":"Any two stakes can always be joined by a straight line. Has this checked all three stakes?"}},
            {"vi":"Đếm bước chân giữa các cọc, xem hai khoảng có bằng nhau không","en":"Count footsteps between the stakes and see if the two gaps are equal","loi":{"vi":"Vẽ thử ba đỉnh của một tam giác có hai cạnh bằng nhau. Ba điểm ấy có thẳng hàng không?","en":"Draw a triangle with two equal sides. Are its three corners in a straight line?"}},
            {"vi":"Xem chiều cao của cả ba chiếc cọc có bằng nhau không","en":"See if all three stakes have the same height","loi":{"vi":"Ba cọc cao bằng nhau vẫn cắm được ở ba góc sân. Nghĩ xem vị trí mới là điều cần kiểm.","en":"Three stakes of the same height can still stand in three corners of a yard. It is their positions that matter."}}],
          {"vi":"Sợi dây căng là đoạn thẳng nối hai cọc ngoài. Cọc giữa chạm đúng dây thì ba cọc thẳng hàng.","en":"A tight string is a straight segment between the outer stakes. If the middle stake touches it, all three are in line."}),
        q("mp-mid-tt7", "m3-midpoint", 0,
          {"vi":"Thanh nẹp đặt trên thước từ vạch 3 cm đến vạch 11 cm như hình. Bạn Vũ nói trung điểm của thanh nẹp nằm ở vạch 6 cm. Bạn Vũ nói đúng hay sai?","en":"A wooden strip lies on a ruler from 3 cm to 11 cm as shown. Vu says its midpoint is at 6 cm. Is Vu right or wrong?"},
          {"vi":"Sai, đoạn 3 đến 6 cm ngắn hơn đoạn 6 đến 11 cm","en":"Wrong, 3 to 6 cm is shorter than 6 to 11 cm"},
          [{"vi":"Đúng, vì vạch 6 cm nằm giữa vạch 3 cm và vạch 11 cm","en":"Right, because 6 cm lies between 3 cm and 11 cm","loi":{"vi":"Nằm giữa chưa đủ là trung điểm. Thử tính độ dài hai phần ở bên trái và bên phải vạch 6 cm xem có bằng nhau không.","en":"Being between is not enough. Compare the lengths on the left and right of 6 cm."}},
            {"vi":"Sai, vì trung điểm phải nằm ở vạch 4 cm","en":"Wrong, because the midpoint must be at 4 cm","loi":{"vi":"4 cm mới là nửa độ dài của thanh nẹp (8 : 2 = 4), chưa cộng thêm vị trí vạch đầu của thanh.","en":"4 cm is half the strip's length (8 ÷ 2 = 4), without adding the starting mark of the strip."}},
            {"vi":"Đúng, vì 11 chia đôi gần bằng 6 cm","en":"Right, because half of 11 is close to 6 cm","loi":{"vi":"Thanh nẹp không bắt đầu từ vạch 0 nên không lấy 11 chia đôi. Hãy đo độ dài hai nửa tính từ vạch 3 cm và 11 cm.","en":"The strip does not start at 0, so do not halve 11. Measure both halves from 3 cm and 11 cm."}}],
          {"vi":"Thanh nẹp dài 11 − 3 = 8 cm, nên trung điểm ở vạch 3 + 4 = 7 cm. Tại vạch 6 cm, hai bên dài 3 cm và 5 cm nên Vũ sai.","en":"The strip is 11 − 3 = 8 cm, so its midpoint is at 7 cm. At 6 cm, the halves are 3 cm and 5 cm, so Vu is wrong."},
          {"loai":"thuoc","dai":12,"tu":3,"den":11,"nhan":{"vi":"Thanh nẹp","en":"Strip"},"alt":{"vi":"Thước xăng-ti-mét dài 12 cm có thanh nẹp đặt từ vạch 3 cm đến vạch 11 cm.","en":"A 12 cm ruler with a wooden strip placed from 3 cm to 11 cm."}}),
        q("mp-mid-tt8", "m3-midpoint", 2,
          {"vi":"Bé có một sợi dây ruy-băng dài bất kì nhưng không có thước đo. Cách nào tìm đúng trung điểm của sợi dây đó?","en":"You have a ribbon of unknown length and no ruler. How can you find its exact midpoint?"},
          {"vi":"Chập hai đầu sợi dây cho khít nhau rồi đánh dấu chỗ nếp gấp","en":"Match both ends together and mark the fold"},
          [{"vi":"Ước lượng bằng mắt rồi chấm một điểm ở khoảng giữa","en":"Guess by eye and mark somewhere near the middle","loi":{"vi":"Nhắm bằng mắt rất dễ lệch làm hai đoạn dài ngắn khác nhau. Có cách gấp nào đảm bảo hai nửa dài bằng nhau không?","en":"Guessing by eye often makes unequal halves. Is there a folding method that guarantees equal halves?"}},
            {"vi":"Gấp sợi dây thành ba khúc chồng nhau rồi đánh dấu khúc đầu","en":"Fold the ribbon into three parts and mark the first crease","loi":{"vi":"Gấp làm ba phần sẽ cho điểm 1/3 chứ không phải điểm chia đôi sợi dây. Cần gấp thành mấy phần bằng nhau?","en":"Folding into three parts gives thirds, not halves. How many equal parts does a midpoint make?"}},
            {"vi":"Buộc một nút thắt bất kì trên dây rồi kéo thẳng hai đầu","en":"Tie a random knot on the ribbon and pull it straight","loi":{"vi":"Một nút thắt bất kì chưa chắc cách đều hai đầu dây, lại làm dây ngắn đi ở chỗ thắt.","en":"A random knot is unlikely to be equally far from both ends."}}],
          {"vi":"Khi chập khít hai đầu sợi dây lại và vuốt phẳng, hai nửa chồng khít lên nhau nên dài bằng nhau; điểm ngay tại nếp gấp chính là trung điểm.","en":"Matching both ends makes the two halves overlap equally, so the crease marks the exact midpoint."})
      ]
    },
    {
      id: "toan3-ul-gio-do-luong", title: {"vi":"Toán 3 · Ước lượng, thử lại: giờ, lịch và đo lường","en":"Maths 3 · Estimate and check: time, dates and measuring"}, goal: GOAL,
      levels: [
        lv("ck-read", "Xem đồng hồ", "Reading the clock"),
        lv("ck-dur", "Tính khoảng thời gian", "Working out how long"),
        lv("ck-cal", "Ngày, tháng, năm trên tờ lịch", "Days, months and years on a calendar"),
        lv("ms-convert", "Đổi đơn vị đo", "Converting units"),
        lv("ms-unit", "Chọn đơn vị, đọc dụng cụ đo", "Choosing units, reading tools")
      ],
      questions: [
        q("ck-read-tt7", "m3-clock", 2,
          {"vi":"Nhìn đồng hồ buổi sáng trên tường. Không cần đếm từng vạch nhỏ, cách đọc nào chắc chắn không thể đúng?","en":"Look at the morning wall clock. Without counting tiny marks, which reading is certainly impossible?"},
          {"vi":"10 giờ 50 phút sáng","en":"10:50 in the morning"},
          [{"vi":"Hơn 9 giờ rưỡi sáng","en":"Past half past 9 in the morning","loi":{"vi":"Quan sát kim dài đã đi qua số 6 (mốc 30 phút) hay chưa để xem nhận xét này có hợp lí không.","en":"Check whether the minute hand has passed 6 (30 minutes) before rejecting this."}},
            {"vi":"Chưa tới 10 giờ sáng","en":"Not yet 10 in the morning","loi":{"vi":"Nhìn vị trí kim ngắn xem nó đã chạm số 10 hay vẫn nằm giữa số 9 và số 10.","en":"Look at the hour hand to see whether it has reached 10 or is still between 9 and 10."}},
            {"vi":"Gần 10 giờ sáng","en":"Almost 10 in the morning","loi":{"vi":"Khi kim dài chỉ gần số 12 thì kim ngắn tiến rất sát số tiếp theo. So lại vị trí hai kim trên mặt đồng hồ.","en":"When the minute hand nears 12, the hour hand gets very close to the next number. Check both hands."}}],
          {"vi":"Kim ngắn chưa chạm tới số 10 nên đồng hồ vẫn đang là 9 giờ (9 giờ 50 phút sáng), chắc chắn không thể là 10 giờ 50 phút sáng.","en":"The hour hand has not reached 10 yet, so it is still 9:50 in the morning and cannot be 10:50."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":50,"nhan":{"vi":"Buổi sáng","en":"Morning"}}],"alt":{"vi":"Đồng hồ kim buổi sáng: kim ngắn nằm giữa số 9 và số 10, rất sát số 10; kim dài chỉ đúng số 10.","en":"Morning analogue clock: hour hand between 9 and 10, very close to 10; minute hand pointing at 10."}}),
        q("ck-read-tt8", "m3-clock", 0,
          {"vi":"Lịch chiếu phim ghi 19 giờ 15 phút. Muốn biết kim ngắn trên đồng hồ treo tường chỉ gần số mấy, cách đổi nào đúng?","en":"A film schedule says 19:15. Which conversion tells you which number the hour hand is near on a wall clock?"},
          {"vi":"Lấy 19 − 12 để đổi sang giờ tối","en":"Compute 19 − 12 for evening time"},
          [{"vi":"Lấy 19 − 10 để đổi sang giờ tối","en":"Compute 19 − 10 for evening time","loi":{"vi":"Mặt đồng hồ kim có 12 số chứ không phải 10 số. Nhớ lại một vòng kim giờ đi qua bao nhiêu giờ.","en":"An analogue clock has 12 hours per turn, not 10. Recall how many hours are on one face."}},
            {"vi":"Lấy 19 + 12 để đổi sang giờ tối","en":"Compute 19 + 12 for evening time","loi":{"vi":"Cộng thêm 12 dùng khi đổi từ giờ chiều sang kiểu 24 giờ, không phải đổi ngược về đồng hồ 12 số.","en":"Adding 12 converts afternoon time to 24-hour time, not the other way round."}},
            {"vi":"Giữ nguyên 19 giờ vì đồng hồ kim có số 19","en":"Keep 19 because wall clocks show 19","loi":{"vi":"Đồng hồ kim chỉ ghi các số từ 1 đến 12 và kim ngắn quay hai vòng mỗi ngày.","en":"Wall clocks only show numbers from 1 to 12, and the hour hand goes round twice a day."}}],
          {"vi":"Đồng hồ kim chỉ có 12 số nên với giờ lớn hơn 12, ta trừ đi 12: 19 − 12 = 7 giờ 15 phút tối.","en":"Since a wall clock shows 12 hours, subtract 12 from hours over 12: 19 − 12 = 7:15 in the evening."}),
        q("ck-dur-tt7", "m3-clock", 3,
          {"vi":"Hai đồng hồ buổi sáng chỉ giờ lớp 3C bắt đầu và kết thúc giờ đọc sách. Chưa cần tính chính xác, thời gian đọc sách khoảng bao lâu?","en":"Two morning clocks show when Class 3C started and finished reading. Roughly how long did they read?"},
          {"vi":"Khoảng hơn nửa giờ nhưng chưa tới 1 giờ","en":"Over half an hour but under 1 hour"},
          [{"vi":"Khoảng hơn 1 giờ","en":"More than 1 hour","loi":{"vi":"Nếu đủ 1 giờ thì từ 8 giờ 20 sẽ lên tới 9 giờ 20. So mốc đó với đồng hồ kết thúc.","en":"One full hour from 8:20 would reach 9:20. Compare that with the finishing clock."}},
            {"vi":"Khoảng 10 phút","en":"About 10 minutes","loi":{"vi":"Cách này chỉ nhìn hai số phút 20 và 10 rồi trừ nhầm mà quên đồng hồ đã qua mốc 9 giờ.","en":"This subtracts 10 from 20 and forgets that the clock crossed 9 o'clock."}},
            {"vi":"Chưa tới nửa giờ","en":"Less than half an hour","loi":{"vi":"Từ 8 giờ 20 lên đúng 9 giờ đã quá nửa giờ rồi. Nhảy lên mốc 9 giờ trước để ước lượng.","en":"Just going from 8:20 to 9:00 is already over half an hour. Jump to 9:00 first to estimate."}}],
          {"vi":"Từ 8 giờ 20 lên 9 giờ là 40 phút, thêm 10 phút lên 9 giờ 10 là 50 phút, tức hơn nửa giờ (30 phút) nhưng chưa tới 1 giờ (60 phút).","en":"From 8:20 to 9:00 is 40 minutes, plus 10 minutes to 9:10 makes 50 minutes, over half an hour and under 1 hour."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":20,"nhan":{"vi":"Bắt đầu (sáng)","en":"Start (am)"}},{"gio":9,"phut":10,"nhan":{"vi":"Kết thúc (sáng)","en":"Finish (am)"}}],"alt":{"vi":"Hai đồng hồ buổi sáng: đồng hồ Bắt đầu chỉ 8 giờ 20 phút, đồng hồ Kết thúc chỉ 9 giờ 10 phút.","en":"Two morning clocks: Start shows 8:20, Finish shows 9:10."}}),
        q("ck-dur-tt8", "m3-clock", 1,
          {"vi":"Xe buýt rời bến lúc 10 giờ 45 phút và đến nơi lúc 11 giờ 25 phút. Cách nào giúp tính nhanh thời gian xe chạy mà không bị nhầm mốc giờ?","en":"A bus leaves at 10:45 and arrives at 11:25. Which method finds the trip length without crossing-hour errors?"},
          {"vi":"Nhảy từ 10 giờ 45 lên 11 giờ, rồi cộng thêm 25 phút","en":"Jump from 10:45 to 11:00, then add 25 minutes"},
          [{"vi":"Lấy 11 giờ 25 trừ thẳng như số 1125 − 1045","en":"Subtract directly like 1125 − 1045","loi":{"vi":"Một giờ có 60 phút chứ không phải 100 phút, nên trừ như số thường sẽ ra kết quả sai.","en":"One hour has 60 minutes, not 100, so subtracting like ordinary numbers gives the wrong answer."}},
            {"vi":"Lấy 45 − 25 rồi thêm 1 giờ","en":"Compute 45 − 25 then add 1 hour","loi":{"vi":"Chuyến đi chưa kéo dài tới 1 giờ vì từ 10 giờ 45 cộng 1 giờ phải tới 11 giờ 45. Thử nhảy qua mốc giờ tròn.","en":"The trip is under 1 hour because 1 hour after 10:45 is 11:45. Try jumping to the whole hour first."}},
            {"vi":"Lấy 45 + 25 để ra tổng số phút","en":"Add 45 + 25 for the total minutes","loi":{"vi":"45 phút là phần đã trôi qua trước lúc xuất phát, không phải thời gian xe chạy trước 11 giờ.","en":"45 minutes already passed before departure, not during the ride before 11:00."}}],
          {"vi":"Khi qua giờ tròn, ta nhảy lên 11 giờ trước (được 15 phút) rồi cộng thêm 25 phút nữa là 40 phút.","en":"When crossing an hour, jump to 11:00 first (15 minutes) and then add the remaining 25 minutes to get 40 minutes."}),
        q("ck-cal-tt7", "m3-clock", 1,
          {"vi":"Nhìn bảng ghi ngày bắt đầu hai hội chợ trong cùng một năm không nhuận. Bạn Phong nói hai ngày ghi trong bảng rơi vào cùng một thứ trong tuần. Phong nói đúng hay sai?","en":"Look at the table of two fair dates in a non-leap year. Phong says both dates fall on the same day of the week. Is Phong right or wrong?"},
          {"vi":"Đúng, vì hai ngày cách nhau đúng 4 tuần tròn","en":"Right, the two dates are exactly 4 full weeks apart"},
          [{"vi":"Sai, vì sang tháng mới thì thứ phải tiến thêm 1 ngày","en":"Wrong, a new month always shifts the weekday by 1","loi":{"vi":"Thứ chỉ đổi khi số ngày giữa hai mốc không chia hết cho 7. Kiểm tra xem tháng 2 năm không nhuận có mấy ngày.","en":"The weekday only shifts if the gap is not a multiple of 7. Check how many days February has in a non-leap year."}},
            {"vi":"Sai, vì hai ngày cách nhau 30 ngày nên dư 2 ngày","en":"Wrong, the dates are 30 days apart, leaving 2 extra days","loi":{"vi":"Tháng 2 không có 30 ngày. Nhớ lại số ngày của tháng 2 trong năm thường.","en":"February never has 30 days. Recall the number of days in February in a non-leap year."}},
            {"vi":"Không biết được vì bảng chưa ghi năm cụ thể","en":"Impossible to tell without the exact year","loi":{"vi":"Đề đã nói rõ là năm không nhuận nên số ngày tháng 2 đã xác định. Có cần biết số năm mới đếm được khoảng cách không?","en":"The prompt states it is a non-leap year, so February's length is fixed. You do not need the exact year number."}}],
          {"vi":"Năm không nhuận, tháng 2 có 28 ngày. Từ 5 tháng 2 đến 5 tháng 3 cách nhau đúng 28 ngày, tức 28 : 7 = 4 tuần tròn, nên cùng một thứ. Phong nói đúng.","en":"In a non-leap year, February has 28 days. From 5 Feb to 5 Mar is 28 days, or 4 full weeks, so both share the same weekday. Phong is right."},
          {"loai":"bang","cot":[{"vi":"Hội chợ","en":"Fair"},{"vi":"Ngày mở","en":"Date"}],"hang":[[{"vi":"Sách","en":"Books"},{"vi":"5 tháng 2","en":"5 Feb"}],[{"vi":"Cây xanh","en":"Plants"},{"vi":"5 tháng 3","en":"5 Mar"}]],"alt":{"vi":"Bảng ngày mở hội chợ: Hội chợ Sách ngày 5 tháng 2, Hội chợ Cây xanh ngày 5 tháng 3.","en":"Table of fair dates: Books fair on 5 Feb, Plants fair on 5 Mar."}}),
        q("ck-cal-tt8", "m3-clock", 3,
          {"vi":"Hôm nay là Thứ Năm. Muốn biết 23 ngày nữa là thứ mấy mà không cần đếm từng ngày trên lịch, cách làm nào đúng?","en":"Today is Thursday. Without counting day by day on a calendar, which method finds the weekday 23 days from now?"},
          {"vi":"Chia 23 cho 7 lấy số dư rồi đếm thêm từ Thứ Năm","en":"Divide 23 by 7 and count on the remainder from Thursday"},
          [{"vi":"Chia 23 cho 7 lấy thương rồi đếm thêm từ Thứ Năm","en":"Divide 23 by 7 and count on the quotient from Thursday","loi":{"vi":"Thương là số tuần đầy, mà mỗi tuần đầy lại quay về đúng Thứ Năm. Phần nào mới làm thay đổi thứ?","en":"The quotient is the number of full weeks, which return to Thursday. Which part shifts the weekday?"}},
            {"vi":"Chia 23 cho 5 vì một tuần đi học có 5 ngày","en":"Divide 23 by 5 for five school days","loi":{"vi":"Lịch tính đủ cả Thứ Bảy và Chủ nhật nên một chu kì lặp lại thứ gồm mấy ngày?","en":"Calendars include Saturday and Sunday too. How many days make one full cycle of weekdays?"}},
            {"vi":"Lấy 23 trừ đi 7 rồi đếm ngược từ Thứ Năm","en":"Subtract 7 from 23 and count backwards from Thursday","loi":{"vi":"Hỏi ngày trong tương lai thì phải đếm tiến, và trừ một lần 7 vẫn còn tới 16 ngày.","en":"Future dates require counting forward, and subtracting 7 once still leaves 16 days."}}],
          {"vi":"Một tuần có 7 ngày nên chia 23 cho 7 được 3 tuần dư 2 ngày. Ba tuần tròn quay lại Thứ Năm, đếm thêm 2 ngày nữa là Thứ Bảy.","en":"A week has 7 days, so 23 ÷ 7 = 3 weeks remainder 2 days. Three full weeks return to Thursday, and 2 days on is Saturday."}),
        q("ms-convert-tt7", "m3-measure", 0,
          {"vi":"Chiếc ghim giấy đặt trên thước xăng-ti-mét như hình. Bạn Phúc nói chiếc ghim dài 80 mm vì đầu phải chỉ vạch 8. Bạn Phúc nói đúng hay sai?","en":"A paperclip lies on a centimetre ruler as shown. Phuc says it is 80 mm long because the right end is at 8. Is Phuc right or wrong?"},
          {"vi":"Sai, ghim không đặt từ vạch 0 nên dưới 80 mm","en":"Wrong, not starting at 0 means under 80 mm"},
          [{"vi":"Đúng, vì 8 cm đổi ra đúng bằng 80 mm","en":"Right, because 8 cm equals 80 mm","loi":{"vi":"Phép đổi 8 cm = 80 mm đúng, nhưng cần kiểm tra đầu bên trái của chiếc ghim đang nằm ở vạch nào.","en":"8 cm is 80 mm, yet you must check which mark the left end of the paperclip starts at."}},
            {"vi":"Sai, vì vạch 8 là 8 mm chứ không phải 80 mm","en":"Wrong, mark 8 means 8 mm rather than 80 mm","loi":{"vi":"Trên thước xăng-ti-mét, mỗi đoạn 1 cm ứng với 10 mm. Hãy xem cả hai đầu vật đặt ở vạch mấy.","en":"On a centimetre ruler, each 1 cm step equals 10 mm. Check both ends of the paperclip."}},
            {"vi":"Đúng, vì đầu nào lớn hơn thì đọc luôn số ở đầu đó","en":"Right, because you always read the larger mark","loi":{"vi":"Chỉ đọc ngay số ở đầu phải khi đầu trái đặt đúng vạch 0. Nếu đặt lệch vạch 0 thì phải trừ đi phần đầu.","en":"Reading the right mark directly works only when the left end is at 0. Otherwise subtract the starting mark."}}],
          {"vi":"Ghim đặt từ vạch 2 cm đến vạch 8 cm nên chỉ dài 8 − 2 = 6 cm, tức 60 mm, ngắn hơn 80 mm. Bạn Phúc nói sai.","en":"The paperclip goes from 2 cm to 8 cm, so it is 8 − 2 = 6 cm, or 60 mm, shorter than 80 mm. Phuc is wrong."},
          {"loai":"thuoc","dai":10,"tu":2,"den":8,"nhan":{"vi":"Ghim giấy","en":"Paperclip"},"alt":{"vi":"Thước xăng-ti-mét dài 10 cm có chiếc ghim giấy đặt từ vạch 2 cm đến vạch 8 cm.","en":"A 10 cm ruler with a paperclip placed from the 2 cm mark to the 8 cm mark."}}),
        q("ms-convert-tt8", "m3-measure", 2,
          {"vi":"Mẹ có 2 kg bột mì và dùng bớt 650 g để nướng bánh. Trước khi thực hiện phép trừ tìm số gam bột còn lại, việc nào cần làm trước tiên?","en":"Mum has 2 kg of flour and uses 650 g for baking. Before subtracting to find the grams left, what must be done first?"},
          {"vi":"Đổi 2 kg sang 2 000 g cho cùng đơn vị","en":"Convert 2 kg into 2 000 g to match units"},
          [{"vi":"Lấy 650 trừ 2 rồi ghi đơn vị gam","en":"Subtract 2 from 650 and write grams","loi":{"vi":"Hai số đang khác đơn vị nên không thể trừ trực tiếp, hơn nữa 2 kg nặng hơn 650 g rất nhiều.","en":"The two amounts have different units and cannot be subtracted directly; 2 kg is much heavier than 650 g."}},
            {"vi":"Đổi 2 kg sang 200 g cho cùng đơn vị","en":"Convert 2 kg into 200 g to match units","loi":{"vi":"Nhớ lại 1 kg bằng bao nhiêu gam: 100 g hay 1 000 g? Kiểm tra lại số chữ số 0 khi đổi.","en":"Recall how many grams make 1 kg: 100 g or 1 000 g? Check the number of zeros."}},
            {"vi":"Cộng 2 với 650 để tìm tổng số bột","en":"Add 2 and 650 to find the total flour","loi":{"vi":"Dùng bớt thì lượng bột giảm đi, và vẫn phải đổi về cùng một đơn vị trước khi tính.","en":"Using flour reduces the amount, and both measures must share the same unit first."}}],
          {"vi":"Vì 2 kg và 650 g khác đơn vị đo, bước đầu tiên là đổi 2 kg = 2 000 g rồi mới trừ 650 g.","en":"Because 2 kg and 650 g use different units, first convert 2 kg = 2 000 g and then subtract 650 g."}),
        q("ms-unit-tt7", "m3-measure", 2,
          {"vi":"Nhìn hai nhiệt kế đo nhiệt độ nước trong hai chiếc cốc. Không cần đo thêm, nhận xét nào hợp lí nhất?","en":"Look at two thermometers showing water temperature in two cups. Which conclusion is most reasonable?"},
          {"vi":"Cốc B nóng hơn cốc A và cả hai nguội hơn 37 °C","en":"Cup B is warmer, yet both are under 37 °C"},
          [{"vi":"Cốc B đang sôi vì cột chất lỏng cao hơn hẳn cốc A","en":"Cup B is boiling because its column is much higher","loi":{"vi":"Nhớ lại mốc nhiệt độ của nước sôi là bao nhiêu độ C rồi so với vạch trên nhiệt kế.","en":"Recall the boiling point of water in °C and compare it with the thermometer reading."}},
            {"vi":"Cốc A đang đóng băng vì cột chất lỏng thấp hơn 20 °C","en":"Cup A is freezing because it is below 20 °C","loi":{"vi":"Nước đá tan ở mốc 0 °C. Nhìn xem cột của cốc A đang ở mức bao nhiêu độ C.","en":"Ice melts at 0 °C. Check the exact reading on Cup A's thermometer."}},
            {"vi":"Cốc B nóng hơn thân nhiệt người khoẻ vì đã vượt mốc 30 °C","en":"Cup B is warmer than a healthy person because it passes 30 °C","loi":{"vi":"Nhớ lại thân nhiệt người khoẻ là khoảng 37 °C rồi so với số độ trên nhiệt kế cốc B.","en":"Recall that a healthy body is about 37 °C and compare that with Cup B's reading."}}],
          {"vi":"Cốc A ở mức 16 °C, cốc B ở mức 32 °C. Vậy cốc B nóng hơn cốc A, nhưng cả hai đều thấp hơn thân nhiệt người khoẻ (khoảng 37 °C).","en":"Cup A is 16 °C and Cup B is 32 °C. Cup B is warmer than Cup A, and both are below normal body temperature (about 37 °C)."},
          {"loai":"nhiet-ke","cot":[{"do":16,"nhan":{"vi":"Cốc A","en":"Cup A"}},{"do":32,"nhan":{"vi":"Cốc B","en":"Cup B"}}],"alt":{"vi":"Hai nhiệt kế vạch chia 2 °C: Cốc A chỉ 16 °C, Cốc B chỉ 32 °C.","en":"Two thermometers with 2 °C ticks: Cup A reads 16 °C, Cup B reads 32 °C."}}),
        q("ms-unit-tt8", "m3-measure", 0,
          {"vi":"Bé muốn đo bề dày của một đồng xu và chọn đơn vị cho thật chính xác. Bé nên dùng dụng cụ và đơn vị nào?","en":"A child wants to measure the thickness of a coin accurately. Which tool and unit should they use?"},
          {"vi":"Thước có vạch mi-li-mét (mm)","en":"A ruler with millimetre (mm) marks"},
          [{"vi":"Thước chỉ có vạch xăng-ti-mét (cm)","en":"A ruler with centimetre (cm) marks only","loi":{"vi":"Đồng xu mỏng hơn 1 cm rất nhiều, nên thước chỉ có vạch cm không đọc được chính xác bề dày.","en":"A coin is much thinner than 1 cm, so a centimetre-only ruler cannot read its thickness accurately."}},
            {"vi":"Cân đĩa và đơn vị gam (g)","en":"A balance scale and grams (g)","loi":{"vi":"Cân đĩa đo độ nặng nhẹ, không đo bề dày hay độ dài của vật.","en":"A balance scale measures mass, not thickness or length."}},
            {"vi":"Ca đong và đơn vị mi-li-lít (ml)","en":"A measuring jug and millilitres (ml)","loi":{"vi":"Ca đong dùng để đo lượng chất lỏng, không dùng để đo bề dày đồng xu.","en":"A measuring jug measures liquid volume, not the thickness of a coin."}}],
          {"vi":"Bề dày đồng xu rất nhỏ (chưa tới 1 cm), nên cần thước có vạch chia mi-li-mét (mm) để đo chính xác.","en":"A coin is thinner than 1 cm, so a ruler with millimetre (mm) marks is needed for an accurate reading."})
      ]
    },
    {
      id: "toan3-ul-bang-ki-lo-met", title: {"vi":"Toán 3 · Ước lượng, thử lại: bảng số liệu và ki-lô-mét","en":"Maths 3 · Estimate and check: data tables and kilometres"}, goal: GOAL,
      levels: [
        lv("dt-read", "Tìm đúng ô trong bảng", "Finding the right cell"),
        lv("dt-calc", "Đếm vạch và tính với số liệu trong bảng", "Counting tallies and working with table data"),
        lv("km-convert", "Đổi ki-lô-mét, mét, mi-li-mét", "Converting kilometres, metres and millimetres"),
        lv("km-unit", "Chọn đơn vị đo độ dài cho hợp lý", "Choosing a sensible unit of length")
      ],
      questions: [
        q("dt-read-tt7", "m3-data-tables", 3,
          {"vi":"Nhìn bảng số lượng bánh bán trong hai ngày ở tiệm bánh. Không cần cộng hết cả bảng, nhận xét nào sai?","en":"Look at the table of pastries sold over two days at a bakery. Without adding the whole table, which statement is wrong?"},
          {"vi":"Thứ Bảy bán ít bánh hơn Thứ Sáu","en":"Saturday sold fewer pastries than Friday"},
          [{"vi":"Mỗi loại bánh đều bán được nhiều hơn vào Thứ Bảy","en":"Every pastry type sold more on Saturday","loi":{"vi":"So từng hàng một giữa hai cột để xem có đúng loại nào Thứ Bảy cũng lớn hơn Thứ Sáu không.","en":"Compare the two columns row by row to see if Saturday is larger for every pastry."}},
            {"vi":"Bánh mì bán nhiều nhất trong cả hai ngày","en":"Bread sold the most on both days","loi":{"vi":"Kiểm tra xem ở từng cột, hàng bánh mì có ghi số lớn nhất không.","en":"Check whether the bread row has the highest number in each column."}},
            {"vi":"Thứ Sáu bán ít bánh bao hơn bánh su","en":"Friday sold fewer buns than cream puffs","loi":{"vi":"Đọc đúng cột Thứ Sáu rồi so hai hàng bánh bao và bánh su.","en":"Read the Friday column and compare the bun and puff rows."}}],
          {"vi":"Cả ba loại bánh Thứ Bảy đều bán nhiều hơn Thứ Sáu (24, 16, 19 đều lớn hơn 18, 12, 15), nên tổng Thứ Bảy nhiều hơn Thứ Sáu.","en":"Saturday sold more of all three pastries (24, 16, and 19 beat 18, 12, and 15), so Saturday's total is higher."},
          {"loai":"bang","cot":[{"vi":"Bánh","en":"Pastry"},{"vi":"Thứ 6","en":"Fri"},{"vi":"Thứ 7","en":"Sat"}],"hang":[[{"vi":"Bánh mì","en":"Bread"},"18","24"],[{"vi":"Bánh bao","en":"Bun"},"12","16"],[{"vi":"Bánh su","en":"Puff"},"15","19"]],"alt":{"vi":"Bảng số bánh bán: Bánh mì Thứ 6 bán 18, Thứ 7 bán 24; Bánh bao Thứ 6 bán 12, Thứ 7 bán 16; Bánh su Thứ 6 bán 15, Thứ 7 bán 19.","en":"Pastries sold: Bread Fri 18 Sat 24; Bun Fri 12 Sat 16; Puff Fri 15 Sat 19."}}),
        q("dt-read-tt8", "m3-data-tables", 1,
          {"vi":"Nhìn bảng số lượng cây xanh trồng ở hai khu vườn trường. Câu hỏi nào có thể trả lời được chỉ bằng bảng này?","en":"Look at the table of trees planted in two school gardens. Which question can be answered from this table alone?"},
          {"vi":"Khu nào trồng nhiều cây phượng hơn","en":"Which garden planted more flamboyant trees"},
          [{"vi":"Cây nào cao hơn trong hai khu vườn","en":"Which tree is taller in the two gardens","loi":{"vi":"Bảng chỉ ghi số lượng cây, không ghi chiều cao của từng cây.","en":"The table only lists tree counts, not the height of any tree."}},
            {"vi":"Vì sao Khu B trồng ít cây bằng lăng hơn","en":"Why Garden B planted fewer crape myrtles","loi":{"vi":"Bảng số liệu chỉ cho biết có bao nhiêu, không giải thích lí do phía sau.","en":"A data table tells how many, not the reason why."}},
            {"vi":"Mỗi cây phượng được mua với giá bao nhiêu tiền","en":"How much each flamboyant tree cost","loi":{"vi":"Xem tên các cột trong bảng: có cột nào ghi giá tiền không?","en":"Look at the column headings: is price shown anywhere in the table?"}}],
          {"vi":"Bảng ghi số lượng từng loại cây ở Khu A và Khu B nên trả lời được khu nào trồng nhiều cây phượng hơn. Chiều cao, giá tiền và lí do không có trong bảng.","en":"The table records tree counts in Gardens A and B, so it answers which has more flamboyant trees. Height, price, and reasons are not shown."},
          {"loai":"bang","cot":[{"vi":"Loài cây","en":"Tree"},{"vi":"Khu A","en":"Area A"},{"vi":"Khu B","en":"Area B"}],"hang":[[{"vi":"Phượng","en":"Flame"},"6","9"],[{"vi":"Bàng","en":"Almond"},"8","5"],[{"vi":"Bằng lăng","en":"Myrtle"},"7","4"]],"alt":{"vi":"Bảng số cây: Phượng Khu A có 6, Khu B có 9; Bàng Khu A có 8, Khu B có 5; Bằng lăng Khu A có 7, Khu B có 4.","en":"Tree counts: Flame A 6 B 9; Almond A 8 B 5; Myrtle A 7 B 4."}}),
        q("dt-calc-tt7", "m3-data-tables", 1,
          {"vi":"Biểu đồ cột ghi số huy hiệu của bốn nhóm trong tuần thi đua. Bạn Liên nói tổng số huy hiệu của cả bốn nhóm vượt quá 100 chiếc. Liên nói đúng hay sai?","en":"The bar chart shows badges earned by four teams. Lien says the total for all four teams exceeds 100 badges. Is Lien right or wrong?"},
          {"vi":"Đúng, cả bốn nhóm đều có từ 25 chiếc trở lên","en":"Right, all four teams have at least 25"},
          [{"vi":"Sai, vì không có cột nào chạm tới vạch 50","en":"Wrong, no single bar reaches 50","loi":{"vi":"Có tới 4 nhóm nên tổng cả bốn cột vẫn có thể vượt 100 dù từng cột dưới 50. Thử so mỗi cột với mốc 25.","en":"With 4 teams, the sum can pass 100 even if each bar is under 50. Compare each bar with 25."}},
            {"vi":"Sai, vì cộng bốn cột lại chỉ vừa tròn 100 chiếc","en":"Wrong, adding all four bars gives exactly 100","loi":{"vi":"Nếu cả 4 nhóm đều đúng 25 mới tròn 100. Nhìn kĩ xem có những nhóm nào cao hơn mốc 25 không.","en":"Four teams of 25 would make 100. Check whether some bars rise above 25."}},
            {"vi":"Không biết được nếu không cộng chính xác từng nhóm","en":"Cannot tell without exact addition","loi":{"vi":"Dùng mốc 25 × 4 = 100 để ước lượng nhanh xem tổng chắc chắn lớn hơn hay nhỏ hơn 100.","en":"Use the benchmark 25 × 4 = 100 to see quickly if the total must exceed 100."}}],
          {"vi":"Cả bốn nhóm đều có từ 25 huy hiệu trở lên và hai nhóm vượt 25, nên tổng lớn hơn 25 × 4 = 100 (đúng là 115). Liên nói đúng.","en":"All four teams have at least 25 badges and two exceed 25, so the total beats 25 × 4 = 100 (115). Lien is right."},
          {"loai":"cot","donVi":{"vi":"huy hiệu","en":"badges"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Nhóm 1","en":"Team 1"}},{"so":30,"nhan":{"vi":"Nhóm 2","en":"Team 2"}},{"so":35,"nhan":{"vi":"Nhóm 3","en":"Team 3"}},{"so":25,"nhan":{"vi":"Nhóm 4","en":"Team 4"}}],"alt":{"vi":"Biểu đồ cột số huy hiệu, mỗi vạch 5 chiếc: Nhóm 1 có 25, Nhóm 2 có 30, Nhóm 3 có 35, Nhóm 4 có 25.","en":"Bar chart of badges, scale 5: Team 1 has 25, Team 2 has 30, Team 3 has 35, Team 4 has 25."}}),
        q("dt-calc-tt8", "m3-data-tables", 3,
          {"vi":"Khi ghi phiếu bầu lớp trưởng, tổ trưởng kẻ được 4 bó vạch gạch chéo (mỗi bó 5 vạch) và thêm 3 vạch rời. Cách tính nào tìm nhanh số phiếu nhất?","en":"During a class vote, the leader records 4 crossed tally bundles (5 marks each) plus 3 single marks. Which calculation is fastest?"},
          {"vi":"Lấy 5 × 4 rồi cộng thêm 3","en":"Compute 5 × 4 then add 3"},
          [{"vi":"Lấy 4 + 3 rồi nhân với 5","en":"Compute 4 + 3 then multiply by 5","loi":{"vi":"3 vạch rời chỉ là 3 phiếu lẻ, không phải 3 bó năm phiếu nên không được nhân với 5.","en":"The 3 single marks are individual votes, not bundles of 5, so they should not be multiplied by 5."}},
            {"vi":"Lấy 4 × 3 rồi cộng thêm 5","en":"Compute 4 × 3 then add 5","loi":{"vi":"Mỗi bó có 5 vạch chứ không phải 3 vạch. Kiểm tra lại số vạch trong một bó gạch chéo.","en":"Each bundle holds 5 marks, not 3. Check how many marks form one crossed bundle."}},
            {"vi":"Cộng 4 + 5 + 3 để ra tổng số phiếu","en":"Add 4 + 5 + 3 for the total votes","loi":{"vi":"4 bó mỗi bó 5 vạch là 4 nhóm bằng nhau, không phải cộng 4 với 5.","en":"4 bundles of 5 marks are 4 equal groups, not 4 plus 5."}}],
          {"vi":"4 bó vạch, mỗi bó 5 vạch là 5 × 4 = 20 phiếu, cộng thêm 3 vạch rời được 23 phiếu.","en":"4 bundles of 5 marks give 5 × 4 = 20 votes, plus 3 single marks makes 23 votes."}),
        q("km-convert-tt7", "m3-km", 0,
          {"vi":"Nhìn sơ đồ hai chặng đường từ nhà đến công viên. Bạn Chi nói tổng quãng đường đó dài hơn 2 km nhưng chưa tới 3 km. Bạn Chi nói đúng hay sai?","en":"Look at the two-stage route from home to the park. Chi says the total distance is over 2 km but under 3 km. Is Chi right or wrong?"},
          {"vi":"Đúng, tổng là 2 350 m nằm giữa 2 km và 3 km","en":"Right, 2 350 m lies between 2 km and 3 km"},
          [{"vi":"Sai, tổng hai chặng chỉ dài hơn 1 km một chút","en":"Wrong, the total is just over 1 km","loi":{"vi":"Phần mét lẻ 500 m và 850 m gộp lại đã vượt 1 000 m, tức là thêm 1 km nữa. Nhẩm lại tổng hai chặng.","en":"The extra 500 m and 850 m already pass 1 000 m, adding another kilometre. Re-estimate the total."}},
            {"vi":"Sai, vì tổng quãng đường đã vượt quá 3 km","en":"Wrong, the total distance exceeds 3 km","loi":{"vi":"850 m chưa tới 1 km, nên 1 500 m cộng thêm chưa tới 1 km không thể vượt 3 km.","en":"850 m is under 1 km, so adding it to 1 500 m cannot pass 3 km."}},
            {"vi":"Không so được vì hai chặng ghi khác đơn vị đo","en":"Cannot compare because the units differ","loi":{"vi":"Nhớ quy tắc 1 km = 1 000 m để đổi về cùng đơn vị mét rồi so với 2 000 m và 3 000 m.","en":"Use 1 km = 1 000 m to convert to metres and compare with 2 000 m and 3 000 m."}}],
          {"vi":"Tổng hai chặng là 1 500 + 850 = 2 350 m, lớn hơn 2 000 m (2 km) và bé hơn 3 000 m (3 km). Bạn Chi nói đúng.","en":"The total is 1 500 + 850 = 2 350 m, between 2 000 m (2 km) and 3 000 m (3 km). Chi is right."},
          {"loai":"duong","duong":[{"ten":{"vi":"Nhà tới công viên","en":"Home to park"},"chang":[{"vi":"1 500 m","en":"1 500 m"},{"vi":"850 m","en":"850 m"}]}],"alt":{"vi":"Sơ đồ đường đi Nhà tới công viên gồm hai chặng: chặng 1 dài 1 500 m, chặng 2 dài 850 m.","en":"Route Home to park in two stages: stage 1 is 1 500 m, stage 2 is 850 m."}}),
        q("km-convert-tt8", "m3-km", 2,
          {"vi":"Muốn so sánh đoạn đường dài 3 km 200 m với đoạn đường dài 3 050 m mà không bị nhầm, cách làm nào đúng?","en":"To compare 3 km 200 m with 3 050 m without errors, which method is right?"},
          {"vi":"Đổi 3 km 200 m thành 3 200 m rồi so sánh","en":"Convert 3 km 200 m to 3 200 m then compare"},
          [{"vi":"Đổi 3 km 200 m thành 320 m rồi so với 3 050 m","en":"Convert 3 km 200 m to 320 m then compare with 3 050 m","loi":{"vi":"1 km bằng 1 000 m chứ không phải 100 m. Đổi sai số chữ số 0 sẽ làm sai kết quả so sánh.","en":"1 km equals 1 000 m, not 100 m. Missing a zero ruins the comparison."}},
            {"vi":"Nhìn số 200 lớn hơn 50 nên không cần quan tâm phần km","en":"Compare 200 and 50 and ignore the km part","loi":{"vi":"Chỉ so phần mét lẻ mà bỏ qua hàng nghìn dễ gây sai nếu hai số có số ki-lô-mét khác nhau. Hãy đổi trọn vẹn về cùng đơn vị.","en":"Comparing only the leftover metres fails whenever the kilometres differ. Convert completely to one unit."}},
            {"vi":"Thấy có chữ km nên chắc chắn dài hơn mọi số ghi bằng m","en":"Any measure with km is always longer than one in m","loi":{"vi":"Đơn vị km lớn hơn m, nhưng 1 km vẫn ngắn hơn 2 500 m. Luôn đổi về cùng đơn vị trước khi so.","en":"Although km is a larger unit, 1 km is shorter than 2 500 m. Always convert to the same unit first."}}],
          {"vi":"Đổi 3 km 200 m = 3 200 m. Cùng đơn vị mét, ta thấy ngay 3 200 m lớn hơn 3 050 m.","en":"Convert 3 km 200 m = 3 200 m. In the same unit, 3 200 m is clearly longer than 3 050 m."}),
        q("km-unit-tt7", "m3-km", 2,
          {"vi":"Bảng ghi bốn số đo độ dài trong sổ quan sát của lớp. Nhìn kĩ đơn vị, dòng nào chắc chắn phi thực tế?","en":"The table lists four length measurements from a class notebook. Which row is clearly unrealistic?"},
          {"vi":"Dòng B","en":"Row B"},
          [{"vi":"Dòng A","en":"Row A","loi":{"vi":"Con kiến nhỏ chưa tới 1 cm, nên đo bằng vài mi-li-mét là hoàn toàn hợp lí.","en":"An ant is shorter than 1 cm, so a few millimetres is completely reasonable."}},
            {"vi":"Dòng C","en":"Row C","loi":{"vi":"Chiều dài lớp học khoảng vài mét đến dưới chục mét là hợp đời thực. Kiểm tra lại các dòng khác.","en":"A classroom length of around 8 m is realistic. Inspect the other rows."}},
            {"vi":"Dòng D","en":"Row D","loi":{"vi":"Quãng đường xe buýt chạy qua nhiều quận dài hàng chục ki-lô-mét là rất bình thường.","en":"A bus route across districts being tens of kilometres is normal."}}],
          {"vi":"Cây bút sáp màu chỉ dài khoảng 8 cm (80 mm), không thể dài tới 8 m. Do đó Dòng B phi thực tế.","en":"A crayon is only about 8 cm (80 mm) long, never 8 m. Therefore Row B is unrealistic."},
          {"loai":"bang","cot":[{"vi":"Dòng","en":"Row"},{"vi":"Vật đo","en":"Item"},{"vi":"Số đo","en":"Measure"}],"hang":[["A",{"vi":"Con kiến","en":"Ant"},"6 mm"],["B",{"vi":"Bút sáp","en":"Crayon"},"8 m"],["C",{"vi":"Lớp học","en":"Room"},"8 m"],["D",{"vi":"Tuyến xe","en":"Bus line"},"18 km"]],"alt":{"vi":"Bảng bốn số đo: A Con kiến 6 mm, B Bút sáp 8 m, C Lớp học 8 m, D Tuyến xe 18 km.","en":"Four measures: A Ant 6 mm, B Crayon 8 m, C Room 8 m, D Bus line 18 km."}}),
        q("km-unit-tt8", "m3-km", 0,
          {"vi":"Bác tài xế cần ghi quãng đường chạy xe giữa hai thành phố lên biển báo. Chọn đơn vị nào để con số trên biển báo gọn và dễ đọc nhất?","en":"A driver wants to show the road distance between two cities on a road sign. Which unit keeps the number neat and easy to read?"},
          {"vi":"Ki-lô-mét (km)","en":"Kilometre (km)"},
          [{"vi":"Mét (m)","en":"Metre (m)","loi":{"vi":"Ghi quãng đường giữa hai thành phố bằng mét sẽ ra số có sáu chữ số rất dài và khó đọc nhanh khi lái xe.","en":"Writing city-to-city distance in metres makes a huge number that is hard to read quickly."}},
            {"vi":"Mi-li-mét (mm)","en":"Millimetre (mm)","loi":{"vi":"Mi-li-mét dùng cho vật rất nhỏ như đồng xu hay hạt gạo, không dùng cho đường liên tỉnh.","en":"Millimetres fit tiny items like coins or rice grains, not roads between cities."}},
            {"vi":"Xăng-ti-mét (cm)","en":"Centimetre (cm)","loi":{"vi":"Xăng-ti-mét vừa cho sách vở, bút thước; đường xa giữa hai thành phố cần đơn vị lớn hơn nhiều.","en":"Centimetres fit books and pencils; long roads between cities need a much larger unit."}}],
          {"vi":"Quãng đường giữa hai thành phố rất dài nên dùng ki-lô-mét (km) giúp con số gọn, dễ đọc trên biển báo.","en":"Distances between cities are very long, so kilometres (km) keep road-sign numbers compact and clear."})
      ]
    },
    {
      id: "toan3-ul-phep-tinh", title: {"vi":"Toán 3 · Ước lượng, thử lại: phép tính và tính nhẩm","en":"Maths 3 · Estimate and check: calculation and mental maths"}, goal: GOAL,
      levels: [
        lv("o4-addsub", "Cộng, trừ trong phạm vi 10 000", "Adding and subtracting within 10 000"),
        lv("o4-muldiv", "Nhân, chia số có bốn chữ số", "Multiplying and dividing four-digit numbers"),
        lv("mm-add-sub", "Cộng, trừ nhẩm số tròn", "Adding and subtracting round numbers"),
        lv("mm-mul-div", "Nhân, chia nhẩm số tròn", "Multiplying and dividing round numbers"),
        lv("mm-zeros", "Giữ đúng số chữ số 0", "Keeping the right number of zeros")
      ],
      questions: [
        q("o4-addsub-tt7", "m3-ops-10000", 3,
          {"vi":"Nhìn sơ đồ ước lượng tổng hai số 3 890 và 4 120 của một bạn. Kết quả đúng chắc chắn gần số tròn nghìn nào nhất?","en":"Look at the estimation steps for 3 890 + 4 120. Which round thousand is the exact sum closest to?"},
          {"vi":"8 000","en":"8 000"},
          [{"vi":"7 000","en":"7 000","loi":{"vi":"Cách này chỉ cộng 3 nghìn với 4 nghìn mà bỏ quên phần trăm 890 và 120 gộp lại thành thêm 1 nghìn nữa.","en":"This adds only 3 thousand and 4 thousand, ignoring that 890 and 120 combine into another thousand."}},
            {"vi":"9 000","en":"9 000","loi":{"vi":"Số 3 890 gần 4 000 còn 4 120 cũng gần 4 000. Cộng hai số tròn nghìn gần nhất ấy xem ra bao nhiêu.","en":"3 890 is close to 4 000 and 4 120 is also close to 4 000. Add those two rounded thousands."}},
            {"vi":"6 000","en":"6 000","loi":{"vi":"Riêng hai hàng nghìn 3 000 + 4 000 đã là 7 000, nên tổng không thể bé hơn 7 000.","en":"Even 3 000 + 4 000 is already 7 000, so the sum cannot be smaller than 7 000."}}],
          {"vi":"Làm tròn đến hàng nghìn: 3 890 gần 4 000 và 4 120 gần 4 000, nên tổng gần 4 000 + 4 000 = 8 000 (tổng đúng là 8 010).","en":"Rounding to the nearest thousand: 3 890 is near 4 000 and 4 120 is near 4 000, so the sum is near 8 000 (exact: 8 010)."},
          {"loai":"day","o":[{"vi":"1. 3 890 gần 4 000","en":"1. 3 890 near 4 000"},{"vi":"2. 4 120 gần 4 000","en":"2. 4 120 near 4 000"},{"vi":"3. Tổng gần ?","en":"3. Sum near ?"}],"alt":{"vi":"Sơ đồ ba bước ước lượng: ô 1 ghi 3 890 gần 4 000; ô 2 ghi 4 120 gần 4 000; ô 3 ghi Tổng gần dấu hỏi chấm.","en":"Three estimation steps: box 1 says 3 890 near 4 000; box 2 says 4 120 near 4 000; box 3 says Sum near ?."}}),
        q("o4-addsub-tt8", "m3-ops-10000", 1,
          {"vi":"Đặt tính trừ 8 405 − 3 628, bạn Hiếu ra 4 777. Để thử lại xem Hiếu tính đúng hay sai mà không đặt tính trừ lần nữa, cách nào đúng?","en":"Hieu calculates 8 405 − 3 628 = 4 777. Which way checks his work without doing the subtraction again?"},
          {"vi":"Lấy 4 777 + 3 628 xem có bằng 8 405 không","en":"Check if 4 777 + 3 628 equals 8 405"},
          [{"vi":"Lấy 8 405 + 3 628 xem có bằng 4 777 không","en":"Check if 8 405 + 3 628 equals 4 777","loi":{"vi":"Cộng số bị trừ với số trừ sẽ ra số lớn hơn 10 000, không thể ra hiệu. Nhớ lấy hiệu cộng với số trừ.","en":"Adding the minuend and subtrahend gives over 10 000, not the difference. Add the difference and subtrahend instead."}},
            {"vi":"Lấy 4 777 − 3 628 xem có bằng 8 405 không","en":"Check if 4 777 − 3 628 equals 8 405","loi":{"vi":"Trừ tiếp thì số càng bé đi, không thể quay lại số bị trừ ban đầu. Phép ngược của trừ là phép nào?","en":"Subtracting again makes the number smaller instead of restoring the starting number. What is the inverse of subtraction?"}},
            {"vi":"Lấy 8 405 + 4 777 xem có bằng 3 628 không","en":"Check if 8 405 + 4 777 equals 3 628","loi":{"vi":"Cộng số lớn nhất với hiệu sẽ ra số lớn hơn cả 8 405. Hãy cộng hai số bé hơn để kiểm tra số lớn nhất.","en":"Adding the largest number and the difference exceeds 8 405. Add the two smaller numbers to rebuild the largest."}}],
          {"vi":"Thử lại phép trừ bằng phép cộng: lấy hiệu cộng với số trừ, tức 4 777 + 3 628 = 8 405, khớp đúng số bị trừ.","en":"Check subtraction with addition: add the difference and subtrahend, 4 777 + 3 628 = 8 405, which matches the minuend."}),
        q("o4-muldiv-tt7", "m3-ops-10000", 1,
          {"vi":"Bảng ghi bốn kết quả tính của phép chia 3 216 : 4. Nhìn nhanh số chữ số của thương và hàng trăm, kết quả nào hợp lí?","en":"The table lists four answers for 3 216 ÷ 4. Checking the digits quickly, which result is reasonable?"},
          {"vi":"Kết quả C","en":"Result C"},
          [{"vi":"Kết quả A","en":"Result A","loi":{"vi":"Thử ước lượng ngược: lấy số này nhân 4 mới ra hơn 300 một chút, quá bé so với 3 216.","en":"Estimate backwards: multiplying this number by 4 gives just over 300, far below 3 216."}},
            {"vi":"Kết quả B","en":"Result B","loi":{"vi":"Thử nhân ngược với 4: hơn 8 000 nhân 4 sẽ vượt 32 000, gấp mười lần 3 216.","en":"Multiply back by 4: over 8 000 times 4 exceeds 32 000, ten times larger than 3 216."}},
            {"vi":"Kết quả D","en":"Result D","loi":{"vi":"Thử ước lượng ngược với 4: số lớn hơn 3 000 nhân 4 đã vượt 12 000, không thể ra 3 216.","en":"Multiply back by 4: a number over 3 000 times 4 exceeds 12 000, far above 3 216."}}],
          {"vi":"Vì 3 200 : 4 = 800 nên thương phải gần 800. Kết quả C là 804 hợp lí (thử lại 804 × 4 = 3 216); 84 quá bé, còn 8 040 và 3 212 quá lớn.","en":"Since 3 200 ÷ 4 = 800, the quotient must be near 800. Result C (804) is reasonable (804 × 4 = 3 216); 84 is too small and 8 040 or 3 212 are far too large."},
          {"loai":"bang","cot":[{"vi":"Kết quả","en":"Result"},{"vi":"Thương","en":"Quotient"}],"hang":[["A","84"],["B","8 040"],["C","804"],["D","3 212"]],"alt":{"vi":"Bảng bốn thương của 3 216 : 4: Mẫu A là 84, Mẫu B là 8 040, Mẫu C là 804, Mẫu D là 3 212.","en":"Four quotients for 3 216 ÷ 4: A is 84, B is 8 040, C is 804, D is 3 212."}}),
        q("o4-muldiv-tt8", "m3-ops-10000", 3,
          {"vi":"Khi chia 2 134 : 3 = 711 (dư 1), bạn Ngân thử lại bằng cách tính 711 × 3 + 1 và kiểm tra số dư 1 bé hơn 3. Ngân thử lại như vậy đúng hay sai?","en":"After finding 2 134 ÷ 3 = 711 (rem 1), Ngan checks by computing 711 × 3 + 1 and verifying 1 is less than 3. Is Ngan right or wrong?"},
          {"vi":"Đúng, vì đủ cả hai bước thử ngược và kiểm số dư","en":"Right, she checks both the inverse and the remainder"},
          [{"vi":"Sai, chỉ cần lấy 711 × 3 không cần cộng số dư","en":"Wrong, multiply 711 × 3 without adding the remainder","loi":{"vi":"Nếu bỏ số dư 1 thì 711 × 3 chỉ ra 2 133, thiếu mất phần dư so với 2 134.","en":"Leaving out remainder 1 gives 711 × 3 = 2 133, which is 1 short of 2 134."}},
            {"vi":"Sai, phải lấy 711 × 1 + 3 để thử lại","en":"Wrong, she should compute 711 × 1 + 3","loi":{"vi":"Nhớ lấy thương nhân với số chia rồi cộng số dư, không đảo vai trò giữa số chia và số dư.","en":"Multiply the quotient by the divisor and add the remainder; do not swap divisor and remainder."}},
            {"vi":"Sai, không cần kiểm tra số dư bé hơn số chia","en":"Wrong, there is no need to check the remainder size","loi":{"vi":"Nếu không so số dư với số chia thì cách viết 710 dư 4 vẫn có 710 × 3 + 4 = 2 134 nhưng vẫn là phép chia sai.","en":"Without checking remainder size, 710 rem 4 also gives 710 × 3 + 4 = 2 134 even though it is invalid."}}],
          {"vi":"Thử lại phép chia có dư cần kiểm 711 × 3 + 1 = 2 134 và số dư 1 bé hơn số chia 3. Ngân làm đúng.","en":"Checking division with remainder needs 711 × 3 + 1 = 2 134 and remainder 1 less than divisor 3. Ngan is right."}),
        q("mm-add-sub-tt7", "m3-mental-math", 0,
          {"vi":"Biểu đồ cột ghi số tờ giấy màu của hai kho. Chưa cần đặt tính, hiệu số tờ giấy giữa Kho A và Kho B bằng số nào?","en":"The bar chart shows coloured paper sheets in two storerooms. Without written subtraction, which value matches the difference between A and B?"},
          {"vi":"4 000 tờ","en":"4 000 sheets"},
          [{"vi":"400 tờ","en":"400 sheets","loi":{"vi":"Đọc kĩ đơn vị hàng nghìn trên trục biểu đồ. Lấy 9 nghìn trừ 5 nghìn ra mấy nghìn, có mấy chữ số 0?","en":"Check the thousands on the chart axis. 9 thousand minus 5 thousand has how many zeros?"}},
            {"vi":"14 000 tờ","en":"14 000 sheets","loi":{"vi":"Số này là tổng hai kho, còn đề đang hỏi hiệu giữa hai kho. Đọc lại yêu cầu câu hỏi.","en":"This is the sum of both storerooms, whereas the question asks for the difference. Re-read carefully."}},
            {"vi":"40 000 tờ","en":"40 000 sheets","loi":{"vi":"Số này lớn hơn cả hai cột cộng lại nên không thể là hiệu. Đọc tên hàng theo nghìn để kiểm lại số chữ số 0.","en":"This exceeds both bars combined, so it cannot be the difference. Read in thousands to check the zeros."}}],
          {"vi":"Kho A có 9 000 tờ (9 nghìn), Kho B có 5 000 tờ (5 nghìn). Nhẩm 9 nghìn − 5 nghìn = 4 nghìn, tức 4 000 tờ.","en":"Storeroom A has 9 000 sheets (9 thousand) and B has 5 000 (5 thousand). 9 thousand − 5 thousand = 4 thousand, or 4 000 sheets."},
          {"loai":"cot","donVi":{"vi":"tờ","en":"sheets"},"vach":1000,"cot":[{"so":9000,"nhan":{"vi":"Kho A","en":"Room A"}},{"so":5000,"nhan":{"vi":"Kho B","en":"Room B"}}],"alt":{"vi":"Biểu đồ cột số tờ giấy, mỗi vạch 1 000 tờ: Kho A có 9 000 tờ, Kho B có 5 000 tờ.","en":"Bar chart of paper sheets, scale 1 000: Room A has 9 000, Room B has 5 000."}}),
        q("mm-add-sub-tt8", "m3-mental-math", 2,
          {"vi":"Cần nhẩm nhanh tổng 3 600 + 400 trong đầu. Cách tách gộp nào nhanh và ít nhầm nhất?","en":"You want to add 3 600 + 400 mentally. Which strategy is fastest and least error-prone?"},
          {"vi":"Gộp 600 với 400 thành 1 000, rồi cộng 3 000","en":"Combine 600 and 400 into 1 000, then add 3 000"},
          [{"vi":"Cộng 3 với 4 thành 7 rồi viết thêm ba chữ số 0","en":"Add 3 and 4 to get 7 then add three zeros","loi":{"vi":"Số 3 ở hàng nghìn còn số 4 ở hàng trăm, khác hàng nên không thể cộng thẳng 3 + 4.","en":"3 is in the thousands place while 4 is in the hundreds place, so you cannot add 3 + 4 directly."}},
            {"vi":"Lấy 36 + 4 = 40 rồi viết thêm một chữ số 0","en":"Do 36 + 4 = 40 and add one zero","loi":{"vi":"3 600 là 36 trăm chứ không phải 36 chục. Đọc đúng tên hàng để giữ đủ số chữ số 0.","en":"3 600 is 36 hundreds, not 36 tens. Read the place value name to keep all zeros."}},
            {"vi":"Cộng 3 600 với 1 000, rồi bớt đi 400","en":"Add 1 000 to 3 600, then take away 400","loi":{"vi":"Cộng 1 000 thay cho 400 là cộng thừa. Nghĩ xem thừa bao nhiêu thì phải bớt bấy nhiêu.","en":"Adding 1 000 instead of 400 adds too much. How much too much? Take away exactly that."}}],
          {"vi":"Tách 3 600 = 3 000 + 600, gộp 600 + 400 = 1 000 tròn nghìn, rồi 3 000 + 1 000 = 4 000 rất nhanh và chính xác.","en":"Split 3 600 into 3 000 + 600, make 600 + 400 = 1 000, and add 3 000 + 1 000 = 4 000 quickly."}),
        q("mm-mul-div-tt7", "m3-mental-math", 2,
          {"vi":"Mẹ mua 3 cái bánh cùng giá hết 24 000 đồng. Bạn Đạt nhẩm mỗi cái giá 800 đồng. Bạn Đạt nhẩm đúng hay sai?","en":"Mum buys 3 cakes at the same price for 24 000 dong. Dat works out in his head that each cake costs 800 dong. Is this right or wrong?"},
          {"vi":"Sai, vì 3 cái giá 800 đồng mới hết 2 400 đồng","en":"Wrong, 3 cakes at 800 dong only cost 2 400 dong"},
          [{"vi":"Đúng, vì 24 chia 3 bằng 8 nên viết 800 đồng","en":"Right, because 24 ÷ 3 = 8 so write 800 dong","loi":{"vi":"24 000 là 24 nghìn chứ không phải 24 trăm. Thử nhân ngược 800 × 3 xem có ra 24 000 không.","en":"24 000 is 24 thousand, not 24 hundred. Check 800 × 3 to see if it reaches 24 000."}},
            {"vi":"Sai, vì mỗi cái bánh phải giá 80 000 đồng","en":"Wrong, each cake must cost 80 000 dong","loi":{"vi":"Một cái bánh không thể đắt hơn tổng tiền cả 3 cái bánh. Đọc 24 nghìn chia 3 ra mấy nghìn.","en":"One cake cannot cost more than all 3 cakes together. Read 24 thousand divided by 3."}},
            {"vi":"Sai, vì 24 không chia hết cho 3","en":"Wrong, because 24 is not divisible by 3","loi":{"vi":"Kiểm tra lại bảng nhân 3 xem 3 × 8 bằng mấy, rồi chú ý hàng nghìn của số bị chia.","en":"Check the 3 times table for 3 × 8, then check the thousands place."}}],
          {"vi":"Thử lại: 800 × 3 = 2 400 đồng, thiếu hẳn một chữ số 0 so với 24 000 đồng. Nhẩm đúng là 24 nghìn : 3 = 8 nghìn, tức 8 000 đồng.","en":"Checking back: 800 × 3 = 2 400 dong, missing a zero compared with 24 000 dong. Correctly, 24 thousand ÷ 3 = 8 000 dong."}),
        q("mm-mul-div-tt8", "m3-mental-math", 0,
          {"vi":"Muốn nhẩm nhanh 30 000 × 3 mà không bị nhầm số chữ số 0, cách đọc theo hàng nào đúng?","en":"To compute 30 000 × 3 mentally without miscounting zeros, which place-value reading is right?"},
          {"vi":"3 chục nghìn nhân 3 bằng 9 chục nghìn","en":"3 ten-thousands times 3 equals 9 ten-thousands"},
          [{"vi":"3 nghìn nhân 3 bằng 9 nghìn","en":"3 thousands times 3 equals 9 thousands","loi":{"vi":"Đếm kĩ số chữ số 0 của 30 000: có 4 chữ số 0 nên đó là 3 chục nghìn, không phải 3 nghìn.","en":"Count the zeros in 30 000: four zeros mean 3 ten-thousands, not 3 thousands."}},
            {"vi":"3 chục nhân 3 bằng 9 chục","en":"3 tens times 3 equals 9 tens","loi":{"vi":"Cách đọc này bỏ quên ba chữ số 0 của hàng nghìn. Đọc đầy đủ giá trị hàng của số 30 000.","en":"This leaves out the three zeros of the thousands. Read the full place value of 30 000."}},
            {"vi":"3 trăm nhân 3 bằng 9 trăm","en":"3 hundreds times 3 equals 9 hundreds","loi":{"vi":"3 trăm chỉ là 300, nhỏ hơn 30 000 tới một trăm lần. Đếm lại số chữ số 0 trước khi nhẩm.","en":"3 hundreds is only 300, a hundred times smaller than 30 000. Recount the zeros first."}}],
          {"vi":"30 000 là 3 chục nghìn. Lấy 3 chục nghìn × 3 = 9 chục nghìn, viết là 90 000.","en":"30 000 is 3 ten-thousands. Multiplying by 3 gives 9 ten-thousands, written as 90 000."}),
        q("mm-zeros-tt7", "m3-mental-math", 3,
          {"vi":"Bạn Lan nhẩm 800 × 5 = 400. Không cần nhân lại, dấu hiệu nào cho thấy ngay kết quả này sai?","en":"Lan works out 800 × 5 = 400 mentally. Without multiplying again, which clue shows at once that this is wrong?"},
          {"vi":"Lấy 5 lần 800 mà kết quả lại bé hơn 800","en":"5 times 800 came out smaller than 800"},
          [{"vi":"800 có hai chữ số 0 nên tích chỉ có một","en":"800 has two zeros, so the product must have just one","loi":{"vi":"Nhân lên thì số chữ số 0 có thể ít đi như vậy không? Thử với 200 × 3.","en":"Can multiplying take zeros away like that? Try 200 × 3."}},
            {"vi":"Nhân với 5 thì tích phải tận cùng bằng chữ số 5","en":"A number times 5 must end in the digit 5","loi":{"vi":"Thử với 2 × 5 và 4 × 5 xem tích có tận cùng bằng 5 không.","en":"Try 2 × 5 and 4 × 5. Do the products end in 5?"}},
            {"vi":"Tích của số tròn trăm không thể là số tròn trăm","en":"A product of hundreds cannot be a whole number of hundreds","loi":{"vi":"Thử với 300 × 2 xem tích có tròn trăm không.","en":"Try 300 × 2. Is the product a whole number of hundreds?"}}],
          {"vi":"5 lần 800 phải lớn hơn 800, vậy mà 400 lại bé hơn, nên chắc chắn sai. Đúng là 8 trăm × 5 = 40 trăm = 4 000.","en":"5 times 800 must be greater than 800, but 400 is smaller, so it is wrong. 8 hundreds × 5 = 40 hundreds = 4 000."}),
        q("mm-zeros-tt8", "m3-mental-math", 1,
          {"vi":"Khi nhẩm 400 × 5, vì sao cách nói \"giữ nguyên hai chữ số 0 của 400 là đủ\" dễ làm bé viết sai?","en":"When computing 400 × 5 mentally, why can saying 'just keep the two zeros from 400' cause a mistake?"},
          {"vi":"Vì 4 × 5 = 20 tự tạo thêm một chữ số 0 nữa","en":"Because 4 × 5 = 20 creates one extra zero"},
          [{"vi":"Vì 400 chỉ có một chữ số 0 ở hàng đơn vị","en":"Because 400 has only one zero","loi":{"vi":"Số 400 có hai chữ số 0. Chỗ dễ nhầm nằm ở tích của phép nhân cơ bản 4 × 5.","en":"400 has two zeros. The trap comes from the basic product 4 × 5."}},
            {"vi":"Vì nhân với 5 lúc nào cũng phải bớt đi một chữ số 0","en":"Because multiplying by 5 always removes a zero","loi":{"vi":"Nhân với 5 làm số lớn lên chứ không giảm chữ số 0. Thử tính 4 trăm × 5 xem ra bao nhiêu trăm.","en":"Multiplying by 5 makes the number larger, not smaller. Check how many hundreds 4 hundreds × 5 makes."}},
            {"vi":"Vì phải đổi 5 thành 500 trước khi nhân","en":"Because 5 must be changed to 500 first","loi":{"vi":"Không được tự ý đổi thừa số 5 thành 500. Chỉ cần đọc 4 trăm × 5 = 20 trăm rồi viết ra số.","en":"You must not change 5 into 500. Simply read 4 hundreds × 5 = 20 hundreds."}}],
          {"vi":"400 là 4 trăm, nên 4 trăm × 5 = 20 trăm. Số 20 đã có sẵn 1 chữ số 0, ghép với 2 chữ số 0 của hàng trăm thành 2 000 (3 chữ số 0).","en":"400 is 4 hundreds, so 4 hundreds × 5 = 20 hundreds. 20 already ends in 0, which together with the two zeros of hundreds makes 2 000 (three zeros)."})
      ]
    },
    {
      id: "toan3-ul-bieu-thuc-bai-toan", title: {"vi":"Toán 3 · Ước lượng, thử lại: biểu thức và bài toán","en":"Maths 3 · Estimate and check: expressions and problems"}, goal: GOAL,
      levels: [
        lv("ex-order", "Thứ tự tính trong biểu thức", "Order of operations"),
        lv("ex-left", "Biểu thức có ngoặc, biểu thức chỉ có cộng trừ hoặc chỉ có nhân chia", "Expressions with brackets, or with only + − or only × :"),
        lv("ts-plan", "Tìm bước trung gian của bài toán hai bước", "Finding the middle step of a two-step problem"),
        lv("ts-solve", "Giải và viết lời giải bài toán hai bước", "Solving and writing up a two-step problem"),
        lv("fu-addsub", "Tìm số hạng, số bị trừ, số trừ chưa biết", "Finding a missing addend, minuend or subtrahend"),
        lv("fu-muldiv", "Tìm thừa số, số bị chia, số chia chưa biết", "Finding a missing factor, dividend or divisor")
      ],
      questions: [
        q("ex-order-tt7", "m3-expressions", 1,
          {"vi":"Không cần tính hết, giá trị của biểu thức 15 000 + 2 000 × 4 nằm trong khoảng nào?","en":"Without working it all out, which range contains the value of 15 000 + 2 000 × 4?"},
          {"vi":"Từ 20 000 đến 25 000","en":"From 20 000 to 25 000"},
          [{"vi":"Từ 65 000 đến 70 000","en":"From 65 000 to 70 000","loi":{"vi":"Khoảng này ra khi làm từ trái sang phải. Trong biểu thức có cộng và nhân thì làm phép nào trước?","en":"This comes from working left to right. With + and × together, which goes first?"}},
            {"vi":"Từ 60 000 đến 65 000","en":"From 60 000 to 65 000","loi":{"vi":"Khoảng này ra khi nhân 4 với 15 000. Xem lại số 4 đứng cạnh số nào.","en":"This comes from multiplying 15 000 by 4. Which number is the 4 next to?"}},
            {"vi":"Từ 15 000 đến 20 000","en":"From 15 000 to 20 000","loi":{"vi":"Khoảng này ra khi chỉ cộng một lần 2 000. Xem lại 2 000 được lấy mấy lần.","en":"This comes from adding 2 000 only once. How many times is 2 000 taken?"}}],
          {"vi":"Nhân trước: 2 000 × 4 = 8 000. Lấy 15 000 cộng 8 000 được 23 000, nằm trong khoảng từ 20 000 đến 25 000.","en":"Multiply first: 2 000 × 4 = 8 000. Then 15 000 + 8 000 = 23 000, which is between 20 000 and 25 000."}),
        q("ex-order-tt8", "m3-expressions", 3,
          {"vi":"Xe chở một bao gạo 10 kg và 8 bao gạo, mỗi bao 5 kg. Biểu thức nào cho biết xe chở tất cả bao nhiêu ki-lô-gam gạo?","en":"A cart carries one 10 kg bag of rice and 8 bags of 5 kg each. Which expression gives the total mass of rice in kilograms?"},
          {"vi":"10 + 5 × 8","en":"10 + 5 × 8"},
          [{"vi":"(10 + 5) × 8","en":"(10 + 5) × 8","loi":{"vi":"Viết thế này là có 8 bao loại 10 kg nữa. Đọc lại xem có mấy bao 10 kg.","en":"This would mean 8 bags of 10 kg as well. How many 10 kg bags are there?"}},
            {"vi":"10 × 8 + 5","en":"10 × 8 + 5","loi":{"vi":"Cách này đổi chỗ hai loại bao. Đọc lại xem loại nào có 8 bao.","en":"This swaps the two kinds of bag. Which kind has 8 bags?"}},
            {"vi":"10 + 5 + 8","en":"10 + 5 + 8","loi":{"vi":"Số 8 là số bao, không phải số ki-lô-gam. Nghĩ xem 8 bao như nhau thì tính cân nặng thế nào.","en":"8 is a number of bags, not kilograms. How do you find the mass of 8 equal bags?"}}],
          {"vi":"8 bao loại 5 kg nặng 5 × 8, cộng thêm một bao 10 kg: 10 + 5 × 8. Nhân trước, cộng sau thì được 50 kg.","en":"8 bags of 5 kg have a mass of 5 × 8, plus one 10 kg bag: 10 + 5 × 8. Multiply first, then add: 50 kg."}),
        q("ex-left-tt7", "m3-expressions", 0,
          {"vi":"Nhìn bảng hai biểu thức A và B. Bạn Tùng nói cả hai biểu thức có giá trị bằng nhau vì cùng có các số 30, 12, 6 và dấu trừ, dấu cộng. Tùng nói đúng hay sai?","en":"Look at expressions A and B in the table. Tung says both have the same value because they use 30, 12, 6, minus, and plus. Is Tung right or wrong?"},
          {"vi":"Sai, dấu ngoặc đổi thứ tự nên giá trị khác nhau","en":"Wrong, brackets change the order and value"},
          [{"vi":"Đúng, vì phép cộng và phép trừ luôn cho kết quả giống nhau","en":"Right, addition and subtraction always give the same value","loi":{"vi":"Thử tính từng biểu thức theo đúng quy tắc: một cái tính từ trái sang phải, cái kia tính trong ngoặc trước.","en":"Compute each expression by the rules: one goes left to right, the other does the brackets first."}},
            {"vi":"Đúng, vì dấu ngoặc chỉ dùng để nhìn cho rõ hơn","en":"Right, brackets are only for neatness","loi":{"vi":"Dấu ngoặc bắt buộc phải tính phần bên trong trước, nên thường làm thay đổi kết quả của biểu thức.","en":"Brackets force the inside operation to happen first, which often changes the final value."}},
            {"vi":"Sai, vì biểu thức B phải lớn hơn biểu thức A","en":"Wrong, because expression B must be larger than A","loi":{"vi":"Ở biểu thức B, ta trừ đi tổng (12 + 6) = 18, còn ở A chỉ trừ 12 rồi cộng thêm 6. Bên nào còn nhiều hơn?","en":"Expression B subtracts the whole sum (12 + 6) = 18, whereas A subtracts 12 and adds 6 back. Which leaves more?"}}],
          {"vi":"A = 30 − 12 + 6 = 18 + 6 = 24, còn B = 30 − (12 + 6) = 30 − 18 = 12. Hai kết quả khác nhau nên Tùng nói sai.","en":"A = 30 − 12 + 6 = 24, while B = 30 − (12 + 6) = 30 − 18 = 12. Their values differ, so Tung is wrong."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Biểu thức","en":"Expression"}],"hang":[["A","30 − 12 + 6"],["B","30 − (12 + 6)"]],"alt":{"vi":"Bảng hai biểu thức: A là 30 − 12 + 6; B là 30 − (12 + 6).","en":"Table of two expressions: A is 30 − 12 + 6; B is 30 − (12 + 6)."}}),
        q("ex-left-tt8", "m3-expressions", 2,
          {"vi":"Cửa hàng có 36 quả cam, bán đi 12 quả rồi xếp đều số còn lại vào 4 túi. Cách viết biểu thức nào diễn tả đúng thứ tự tính của câu chuyện?","en":"A shop has 36 oranges, sells 12, then packs the rest equally into 4 bags. Which expression shows the right order?"},
          {"vi":"(36 − 12) : 4","en":"(36 − 12) ÷ 4"},
          [{"vi":"36 − 12 : 4","en":"36 − 12 ÷ 4","loi":{"vi":"Nếu bỏ dấu ngoặc thì phép chia 12 : 4 sẽ làm trước, tức là chia số cam đã bán chứ không phải số cam còn lại.","en":"Without brackets, 12 ÷ 4 runs first, dividing the sold oranges instead of the remaining ones."}},
            {"vi":"36 − (12 : 4)","en":"36 − (12 ÷ 4)","loi":{"vi":"Đặt ngoặc vào 12 : 4 vẫn làm phép chia trước phép trừ, chưa tìm số cam còn lại trước khi chia.","en":"Putting brackets on 12 ÷ 4 still divides first instead of finding the remaining oranges before dividing."}},
            {"vi":"(36 + 12) : 4","en":"(36 + 12) ÷ 4","loi":{"vi":"Bán đi 12 quả thì số cam giảm xuống chứ không tăng thêm. Kiểm tra lại dấu trong ngoặc.","en":"Selling 12 oranges reduces the total rather than adding to it. Check the sign inside the brackets."}}],
          {"vi":"Cần trừ trước để tìm số cam còn lại rồi mới chia đều cho 4 túi, nên phải đặt dấu ngoặc: (36 − 12) : 4.","en":"We must subtract first to find the remaining oranges before dividing by 4 bags, so we write (36 − 12) ÷ 4."}),
        q("ts-plan-tt7", "m3-two-step", 2,
          {"vi":"Đề bài: \"Thùng xanh có 22 l nước, thùng đỏ có nhiều hơn thùng xanh 9 l. Hỏi cả hai thùng có bao nhiêu lít nước?\" Bạn An ra đáp số 31 l. Nhìn nhanh, vì sao 31 l không thể là đáp số?","en":"Problem: 'A blue tub has 22 l and a red tub has 9 l more. How many litres in both?' An answers 31 l. Why can 31 l not be the final answer?"},
          {"vi":"Vì mỗi thùng đều hơn 20 l nên tổng phải hơn 40 l","en":"Both tubs exceed 20 l, so the total beats 40 l"},
          [{"vi":"Vì 22 + 9 phải bằng 33 l chứ không phải 31 l","en":"Because 22 + 9 should be 33 l instead of 31 l","loi":{"vi":"Phép tính 22 + 9 = 31 không sai, nhưng 31 l mới là lượng nước của riêng thùng nào? Đọc lại câu hỏi của đề.","en":"22 + 9 = 31 is right for one tub, not both. Re-read what the question asks for."}},
            {"vi":"Vì phải lấy 22 − 9 nên đáp số phải bé hơn 20 l","en":"Because you should do 22 − 9, making it under 20 l","loi":{"vi":"Thùng đỏ có nhiều hơn thùng xanh nên không thể trừ, và tổng hai thùng phải lớn hơn từng thùng.","en":"The red tub has more water, not less, and the combined total must exceed either tub alone."}},
            {"vi":"Vì bài có chữ nhiều hơn nên phải nhân 22 × 9","en":"Because 'more' means multiplying 22 × 9","loi":{"vi":"Nhiều hơn 9 l là cộng thêm 9 l, không phải gấp 9 lần. Chỗ sai của An là dừng lại quá sớm.","en":"'9 l more' means adding 9 l, not multiplying by 9. An stopped too early."}}],
          {"vi":"Thùng xanh có 22 l, thùng đỏ còn nhiều hơn (31 l), nên tổng cả hai thùng chắc chắn vượt 40 l (đúng là 22 + 31 = 53 l). An đã dừng ở Bước 1.","en":"The blue tub has 22 l and the red tub has even more (31 l), so together they exceed 40 l (53 l). An stopped after Step 1."}),
        q("ts-plan-tt8", "m3-two-step", 0,
          {"vi":"Thư viện có 34 quyển báo, số truyện tranh gấp 3 lần số báo. Muốn biết cả báo và truyện tranh có tất cả bao nhiêu quyển, bước trung gian cần làm trước là gì?","en":"A library has 34 magazines and 3 times as many comics. To find the total of magazines and comics, what is the intermediate step?"},
          {"vi":"Tìm số quyển truyện tranh bằng cách lấy 34 × 3","en":"Find the number of comics by computing 34 × 3"},
          [{"vi":"Tìm số quyển truyện tranh bằng cách lấy 34 + 3","en":"Find the number of comics by computing 34 + 3","loi":{"vi":"Đề ghi gấp 3 lần chứ không phải nhiều hơn 3 quyển. Chữ \"lần\" đi với phép tính nào?","en":"The problem says 3 times as many, not 3 more. Which operation matches 'times'?"}},
            {"vi":"Lấy 34 : 3 để tìm số quyển truyện tranh","en":"Compute 34 ÷ 3 to find the number of comics","loi":{"vi":"Gấp 3 lần làm số lượng nhiều lên chứ không giảm đi. Chọn phép tính làm số tăng gấp 3 lần.","en":"Three times as many increases the count rather than shrinking it. Pick the matching operation."}},
            {"vi":"Cộng 34 với 34 rồi ghi ngay đáp số","en":"Add 34 + 34 and write the final answer","loi":{"vi":"Cách đó chỉ đúng nếu truyện tranh bằng số báo. Ở đây số truyện tranh gấp 3 lần số báo.","en":"That would only work if comics equalled magazines, whereas comics are 3 times as many."}}],
          {"vi":"Chưa biết số truyện tranh nên bước 1 cần tính số truyện tranh: 34 × 3 = 102 quyển, rồi bước 2 cộng với 34 quyển báo.","en":"First find the unknown number of comics: 34 × 3 = 102, then in Step 2 add the 34 magazines."}),
        q("ts-solve-tt7", "m3-two-step", 3,
          {"vi":"Sơ đồ ghi hai bước giải bài toán: \"Kho có 52 bao xi măng, buổi sáng chở đi 16 bao, buổi chiều chở đi 14 bao. Hỏi kho còn lại mấy bao?\" Nhìn sơ đồ, cách giải này hợp lí không?","en":"The diagram solves: 'A warehouse has 52 cement bags, ships 16 in the morning and 14 in the afternoon. How many remain?' Is this method sound?"},
          {"vi":"Hợp lí, vì gộp hai lần chở đi rồi trừ khỏi tổng ban đầu","en":"Sound, because it combines both shipments then subtracts from the start"},
          [{"vi":"Chưa hợp lí, vì bước 1 phải lấy 16 − 14","en":"Not sound, Step 1 must do 16 − 14","loi":{"vi":"Cả buổi sáng và buổi chiều đều chở hàng đi nên tổng số bao đã chở đi là tổng hay hiệu của hai buổi?","en":"Bags were shipped in both sessions, so should the two shipments be added or subtracted?"}},
            {"vi":"Chưa hợp lí, vì bước 2 phải cộng 52 + 30","en":"Not sound, Step 2 must add 52 + 30","loi":{"vi":"Chở hàng đi khỏi kho thì số bao còn lại ít đi chứ không tăng lên. Kiểm tra lại dấu ở bước 2.","en":"Shipping bags out reduces what remains in the warehouse. Check the sign in Step 2."}},
            {"vi":"Chưa hợp lí, vì phải trừ từng lần chứ không được gộp","en":"Not sound, you must subtract one shipment at a time","loi":{"vi":"Thử so kết quả hai cách: 52 − 16 − 14 và 52 − (16 + 14) xem có ra cùng một số không.","en":"Compare 52 − 16 − 14 with 52 − (16 + 14) to see if both give the same result."}}],
          {"vi":"Gộp số bao đã chở đi: 16 + 14 = 30 bao, rồi lấy 52 − 30 = 22 bao còn lại. Thử lại: 22 + 14 + 16 = 52 bao. Cách giải hoàn toàn hợp lí.","en":"Combining shipped bags gives 16 + 14 = 30, then 52 − 30 = 22 left. Check: 22 + 14 + 16 = 52. The method is sound."},
          {"loai":"day","o":[{"vi":"1. 16 + 14 = 30 bao","en":"1. 16 + 14 = 30 bags"},{"vi":"2. 52 − 30 = 22 bao","en":"2. 52 − 30 = 22 bags"}],"alt":{"vi":"Sơ đồ hai bước: Bước 1 tính 16 + 14 = 30 bao; Bước 2 tính 52 − 30 = 22 bao.","en":"Two-step diagram: Step 1 computes 16 + 14 = 30 bags; Step 2 computes 52 − 30 = 22 bags."}}),
        q("ts-solve-tt8", "m3-two-step", 1,
          {"vi":"Tổ 1 hái được 19 kg chanh, Tổ 2 hái ít hơn Tổ 1 là 5 kg. Sau khi giải xong ra cả hai tổ hái được 33 kg, cách nào thử lại đúng nhất?","en":"Team 1 picked 19 kg of limes and Team 2 picked 5 kg fewer. After getting a total of 33 kg, which check is best?"},
          {"vi":"Tính 33 − 19 rồi xem có ít hơn 19 đúng 5 kg không","en":"Check if 33 − 19 is 5 kg less than 19"},
          [{"vi":"Lấy 33 − 5 xem có bằng 19 không","en":"Check if 33 − 5 equals 19","loi":{"vi":"33 − 5 không phải số chanh của tổ nào cả. Đọc lại xem 5 kg là phần chênh giữa hai số nào.","en":"33 − 5 is not the amount of either team. Read again: 5 kg is the gap between which two amounts?"}},
            {"vi":"Lấy 19 − 5 xem có bằng 33 không","en":"Check if 19 − 5 equals 33","loi":{"vi":"19 − 5 chỉ là số chanh của riêng Tổ 2, không phải tổng của cả hai tổ.","en":"19 − 5 is only Team 2's amount, not the total of both teams."}},
            {"vi":"Lấy 33 : 2 xem có bằng 19 không","en":"Check if 33 ÷ 2 equals 19","loi":{"vi":"Hai tổ hái số ki-lô-gam khác nhau nên không chia đôi tổng để so với Tổ 1.","en":"The two teams picked different amounts, so halving the total will not equal Team 1."}}],
          {"vi":"Từ tổng 33 kg, trừ Tổ 1 (19 kg) được Tổ 2 là 14 kg; kiểm tra thấy 19 − 14 = 5 kg, khớp đúng đề bài.","en":"From 33 kg total, subtract Team 1 (19 kg) to get 14 kg for Team 2; 19 − 14 = 5 kg matches the problem."}),
        q("fu-addsub-tt7", "m3-find-unknown", 1,
          {"vi":"Bảng ghi số bị che mà bốn bạn tìm được. Thử thay số ấy vào dấu ? thì thấy phép tính nào sai?","en":"The table shows the missing number found by four students. Put each number back in place of ?. Which one is wrong?"},
          {"vi":"Phép tính B","en":"Problem B"},
          [{"vi":"Phép tính A","en":"Problem A","loi":{"vi":"Thay số đã tìm vào vị trí dấu ? rồi cộng thử hai số xem có khớp vế phải không.","en":"Substitute the answer back into ? and add to see if it matches the right side."}},
            {"vi":"Phép tính C","en":"Problem C","loi":{"vi":"Thay số vào vị trí số bị trừ rồi trừ đi số trừ xem hiệu có khớp đề không.","en":"Place the answer in the first spot and subtract to see if the difference matches."}},
            {"vi":"Phép tính D","en":"Problem D","loi":{"vi":"Thay số vào vị trí số trừ rồi tính phép trừ xem kết quả có đúng bằng vế phải không.","en":"Place the answer in the second spot and subtract to check if the result matches."}}],
          {"vi":"Thay vào B: 75 bé hơn 100 nên không trừ được, vậy B sai. Đúng là ? = 75 − 25 = 50. Ba phép kia thay vào đều khớp.","en":"In B, 75 is less than 100, so you cannot take 100 away, and B is wrong. The number should be 75 − 25 = 50. The other three all fit."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Đề bài","en":"Equation"},{"vi":"Số ?","en":"Value"}],"hang":[["A","? + 34 = 62","28"],["B","75 − ? = 25","100"],["C","? − 29 = 52","81"],["D","64 − ? = 46","18"]],"alt":{"vi":"Bảng bốn phép tìm số: A ? + 34 = 62 cho 28; B 75 − ? = 25 cho 100; C ? − 29 = 52 cho 81; D 64 − ? = 46 cho 18.","en":"Four equations: A ? + 34 = 62 gives 28; B 75 − ? = 25 gives 100; C ? − 29 = 52 gives 81; D 64 − ? = 46 gives 18."}}),
        q("fu-addsub-tt8", "m3-find-unknown", 3,
          {"vi":"Muốn tìm số bị che trong phép tính ? − 43 = 29, cách nghĩ nào chọn đúng phép tính ngay từ đầu?","en":"To find the missing number in ? − 43 = 29, which reasoning picks the right operation straight away?"},
          {"vi":"Số ? là cả thanh lớn nhất nên lấy 29 + 43","en":"? is the largest whole bar, so compute 29 + 43"},
          [{"vi":"Thấy dấu trừ nên lấy 43 − 29","en":"See a minus sign, so compute 43 − 29","loi":{"vi":"Nếu lấy 43 − 29 = 14 thì 14 bé hơn 43, không thể trừ đi 43 được. Xem dấu ? đứng trước hay sau dấu trừ.","en":"43 − 29 = 14 is smaller than 43, so you cannot subtract 43 from it. Check where ? sits."}},
            {"vi":"Lấy 43 + 29 rồi trừ đi 29 để thử","en":"Compute 43 + 29 then subtract 29 for the answer","loi":{"vi":"Cộng 29 rồi lại trừ 29 sẽ quay về đúng 43, mà 43 − 43 = 0 chứ không bằng 29.","en":"Adding 29 and subtracting 29 returns 43, and 43 − 43 = 0, not 29."}},
            {"vi":"Lấy 43 × 29 vì số bị trừ luôn rất lớn","en":"Compute 43 × 29 because the minuend is large","loi":{"vi":"Phép tính ngược của phép trừ là phép cộng, không phải phép nhân.","en":"The inverse of subtraction is addition, not multiplication."}}],
          {"vi":"Trong ? − 43 = 29, dấu ? là số bị trừ (cả phần ban đầu lớn nhất), nên ta cộng hiệu với số trừ: 29 + 43 = 72.","en":"In ? − 43 = 29, ? is the minuend (the largest whole), so add the difference and subtrahend: 29 + 43 = 72."}),
        q("fu-muldiv-tt7", "m3-find-unknown", 0,
          {"vi":"Nhìn sơ đồ bạn Kiên tìm số bị che trong phép chia 48 : ? = 6. Bạn Kiên nói đáp số 288 là đúng vì thấy dấu chia thì nhân ngược. Kiên nói đúng hay sai?","en":"Look at Kien's steps for 48 ÷ ? = 6. Kien says 288 is right because division always reverses to multiplication. Is Kien right or wrong?"},
          {"vi":"Sai, vì thay 288 vào 48 : 288 không thể bằng 6","en":"Wrong, because 48 ÷ 288 cannot equal 6"},
          [{"vi":"Đúng, vì muốn tìm số chưa biết trong phép chia luôn dùng phép nhân","en":"Right, missing numbers in division always use multiplication","loi":{"vi":"Chỉ khi tìm số bị chia đứng trước dấu chia mới dùng phép nhân. Ở đây dấu ? là số chia đứng sau dấu chia.","en":"Multiplication only finds the dividend before the sign. Here ? is the divisor after the sign."}},
            {"vi":"Sai, vì Kiên nhân sai 48 × 6 chứ phép nhân là đúng","en":"Wrong, Kien miscalculated 48 × 6 though multiplying is right","loi":{"vi":"48 × 6 = 288 nhân không sai, nhưng số chia không thể lớn hơn số bị chia 48. Thử thay ngược vào đề.","en":"48 × 6 = 288 is right arithmetic, yet the divisor cannot exceed 48. Substitute it back to check."}},
            {"vi":"Sai, vì phải lấy 48 − 6 = 42 mới đúng","en":"Wrong, because he must compute 48 − 6 = 42","loi":{"vi":"Thử thay 42 vào phép chia 48 : 42 xem có ra 6 không. Nhớ lại quy tắc tìm số chia.","en":"Try 48 ÷ 42 to see if it gives 6. Recall the rule for finding a divisor."}}],
          {"vi":"Thử thay ngược: 48 chia cho 288 không thể bằng 6. Muốn tìm số chia, lấy số bị chia chia cho thương: 48 : 6 = 8. Kiên nói sai.","en":"Checking back: 48 ÷ 288 cannot equal 6. To find the divisor, divide the dividend by the quotient: 48 ÷ 6 = 8. Kien is wrong."},
          {"loai":"day","o":[{"vi":"1. Đề: 48 : ? = 6","en":"1. Given: 48 ÷ ? = 6"},{"vi":"2. ? = 48 × 6","en":"2. ? = 48 × 6"},{"vi":"3. ? = 288","en":"3. ? = 288"}],"alt":{"vi":"Sơ đồ ba bước của Kiên: Đề 48 : ? = 6; suy ra ? = 48 × 6; kết quả ? = 288.","en":"Kien's three steps: Given 48 ÷ ? = 6; ? = 48 × 6; ? = 288."}}),
        q("fu-muldiv-tt8", "m3-find-unknown", 2,
          {"vi":"Có một số quyển vở chia đều cho 7 bạn, mỗi bạn được 9 quyển (? : 7 = 9). Phép tính nào tìm đúng số quyển vở ban đầu?","en":"Some notebooks are shared equally among 7 children, giving 9 each (? ÷ 7 = 9). Which calculation finds the starting total?"},
          {"vi":"Lấy 9 × 7","en":"Compute 9 × 7"},
          [{"vi":"Lấy 9 : 7","en":"Compute 9 ÷ 7","loi":{"vi":"Số quyển vở ban đầu là tổng của 7 phần bằng nhau nên phải lớn hơn 9, không thể lấy 9 chia 7.","en":"The starting total combines 7 equal shares, so it must exceed 9 rather than dividing 9 by 7."}},
            {"vi":"Lấy 9 + 7","en":"Compute 9 + 7","loi":{"vi":"7 là số bạn, còn mỗi bạn có 9 quyển. Gộp 7 nhóm bằng nhau dùng phép tính gì?","en":"7 is the number of children, each getting 9 notebooks. Which operation combines 7 equal groups?"}},
            {"vi":"Lấy 9 − 7","en":"Compute 9 − 7","loi":{"vi":"Nếu ban đầu chỉ có 2 quyển vở thì không thể chia cho 7 bạn mỗi bạn 9 quyển.","en":"Starting with 2 notebooks could never give 9 notebooks to each of 7 children."}}],
          {"vi":"Số quyển vở ban đầu là số bị chia, nên lấy thương nhân số chia: 9 × 7 = 63 quyển. Thử lại: 63 : 7 = 9.","en":"The starting total is the dividend, so multiply quotient by divisor: 9 × 7 = 63. Check: 63 ÷ 7 = 9."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3UocLuong1Drills };
})(typeof window === 'undefined' ? globalThis : window);
