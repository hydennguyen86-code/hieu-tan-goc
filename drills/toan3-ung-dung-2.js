/* Bộ luyện Toán 3 trong đời thực, phần 2: 21 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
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

  KL.toan3UngDung2Drills = [
    {
      id: "toan3-ud-nhan-chia", title: {"vi":"Toán 3 · Nhân, chia, một phần mấy trong đời thực","en":"Maths 3 · Multiplying, dividing and fractions in real life"}, goal: GOAL,
      levels: [
        lv("md-meaning", "Ý nghĩa của phép nhân, phép chia", "What multiplying and dividing mean"),
        lv("md-rem", "Phép chia có dư", "Division with a remainder"),
        lv("tm-scale", "Gấp lên, giảm đi một số lần", "Making a number several times bigger or smaller"),
        lv("tm-ratio", "Số lớn gấp mấy lần số bé", "How many times bigger one number is"),
        lv("fr-equal", "Một phần mấy: các phần phải bằng nhau", "Unit fractions: the parts must be equal"),
        lv("fr-compare", "So sánh một phần hai, một phần ba, một phần tư", "Comparing a half, a third and a quarter"),
        lv("fr-of", "Tìm một phần mấy của một số", "Finding a fraction of a number")
      ],
      questions: [
        q("md-meaning-tt1", "m3-mul-div", 1,
          {"vi":"Nhìn biểu đồ tranh số ghế giả sử trong một phòng chiếu phim nhỏ. Hỏi phòng chiếu đó có tất cả bao nhiêu chiếc ghế?","en":"Look at the sample seating pictograph for a small movie room. How many seats are in the room altogether?"},
          {"vi":"24 chiếc ghế","en":"24 seats"},
          [{"vi":"10 chiếc ghế","en":"10 seats","loi":{"vi":"Cách này cộng 6 nhóm với 4 ghế mỗi nhóm thay vì nhân. Gộp nhiều nhóm bằng nhau phải dùng phép nhân.","en":"This added 6 and 4 instead of multiplying. Combining equal groups requires multiplication."}},
            {"vi":"6 chiếc ghế","en":"6 seats","loi":{"vi":"Số này mới là tổng số hình vẽ trên biểu đồ. Đọc chú thích xem mỗi hình ứng với mấy chiếc ghế.","en":"That is only the number of icons shown. Check how many seats each icon represents."}},
            {"vi":"20 chiếc ghế","en":"20 seats","loi":{"vi":"Tổng số hình của cả hai dãy là 6 hình, không phải 5 hình. Đếm lại tổng số hình rồi nhân với 4.","en":"Both sections together have 6 icons, not 5. Recount the total icons and multiply by 4."}}],
          {"vi":"Cả hai dãy có 2 + 4 = 6 hình, mỗi hình ứng với 4 ghế. Tổng số ghế là 4 × 6 = 24 chiếc ghế (thử lại: 24 : 6 = 4).","en":"Both sections have 2 + 4 = 6 icons, and each icon equals 4 seats. Total: 4 × 6 = 24 seats (check: 24 ÷ 6 = 4)."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"chiếc ghế","en":"seats"},"hang":[{"soHinh":2,"nhan":{"vi":"Dãy trước","en":"Front rows"}},{"soHinh":4,"nhan":{"vi":"Dãy sau","en":"Back rows"}}],"alt":{"vi":"Biểu đồ tranh số ghế giả sử, mỗi hình 4 chiếc ghế: Dãy trước 2 hình, Dãy sau 4 hình.","en":"Sample seating pictograph, each icon = 4 seats: Front rows 2 icons, Back rows 4 icons."}}),
        q("md-meaning-tt2", "m3-mul-div", 3,
          {"vi":"Nhìn biểu đồ số phần ăn sáng giả sử ở căng tin. Cô phụ bếp xếp đều toàn bộ các hộp sữa vào 4 khay như nhau. Mỗi khay có mấy hộp sữa?","en":"Look at the sample canteen breakfast chart. The cook packs all milk boxes equally onto 4 trays. How many milk boxes go on each tray?"},
          {"vi":"6 hộp sữa","en":"6 milk boxes"},
          [{"vi":"20 hộp sữa","en":"20 milk boxes","loi":{"vi":"Cách này lấy 24 trừ 4 thay vì chia đều. Chia đều vào 4 khay phải làm phép chia.","en":"This subtracted 4 from 24 instead of dividing. Sharing equally onto 4 trays uses division."}},
            {"vi":"96 hộp sữa","en":"96 milk boxes","loi":{"vi":"Cách này nhân 24 với 4 thay vì chia. Số hộp ở mỗi khay phải bé hơn tổng số hộp sữa.","en":"This multiplied 24 by 4 instead of dividing. Each tray must hold fewer than the total."}},
            {"vi":"3 hộp sữa","en":"3 milk boxes","loi":{"vi":"Số này chia nhầm từ cột Xôi (12 phần). Đề hỏi số hộp ở cột Sữa.","en":"That divided the Sticky rice bar (12) instead. Check the Milk bar on the chart."}}],
          {"vi":"Cột Sữa có 24 hộp (không dùng cột Bánh mì và Xôi). Chia đều vào 4 khay: 24 : 4 = 6 hộp sữa mỗi khay (thử lại: 6 × 4 = 24).","en":"The Milk bar shows 24 boxes (ignore Bread and Sticky rice). Divided onto 4 trays: 24 ÷ 4 = 6 boxes (check: 6 × 4 = 24)."},
          {"loai":"cot","donVi":{"vi":"phần","en":"items"},"vach":6,"cot":[{"so":18,"nhan":{"vi":"Bánh mì","en":"Bread"}},{"so":12,"nhan":{"vi":"Xôi","en":"Sticky rice"}},{"so":24,"nhan":{"vi":"Sữa","en":"Milk"}}],"alt":{"vi":"Biểu đồ cột phần ăn sáng giả sử, mỗi vạch 6 phần: Bánh mì 18, Xôi 12, Sữa 24.","en":"Sample canteen chart, step 6 items: Bread 18, Sticky rice 12, Milk 24."}}),
        q("md-rem-tt1", "m3-mul-div", 0,
          {"vi":"Nhìn biểu đồ số bạn đi dã ngoại giả sử. Riêng lớp 3A đi bằng xe, mỗi xe chở được 4 bạn. Bạn Khoa tính 25 : 4 = 6 (dư 1) nên bảo chỉ cần thuê 6 xe. Bạn Khoa làm sai ở đâu?","en":"Look at the sample field trip chart. Class 3A rides in cars that each carry 4 students. Khoa computes 25 ÷ 4 = 6 (remainder 1) and says 6 cars are enough. Where did Khoa go wrong?"},
          {"vi":"Bỏ sót 1 bạn dư, cần thuê thêm 1 xe thành 7 xe","en":"Left out the 1 extra student; 1 more car is needed (7 cars)"},
          [{"vi":"Khoa chia sai, 25 chia 4 phải được 5 xe và dư 5 bạn","en":"Khoa divided wrong; 25 ÷ 4 should be 5 cars with 5 left","loi":{"vi":"Số dư 5 lớn hơn số chia 4 là sai quy tắc. Phép chia 25 : 4 = 6 dư 1 là đúng.","en":"A remainder of 5 is larger than divisor 4. Khoa's division 25 ÷ 4 = 6 remainder 1 is right."}},
            {"vi":"Bạn Khoa đúng vì 1 bạn dư có thể ngồi chen vào 6 xe","en":"Khoa is right because 1 extra student can squeeze into 6 cars","loi":{"vi":"Mỗi xe chỉ chở được 4 bạn, ngồi chen thì không an toàn. Bạn còn dư phải ngồi ở đâu?","en":"Each car carries only 4 students, and squeezing in is not safe. Where will the extra student sit?"}},
            {"vi":"Phải lấy 25 trừ 4 để tìm số xe cần thuê cho lớp 3A","en":"Should subtract 4 from 25 to find the number of cars","loi":{"vi":"Chia nhóm 4 bạn mỗi xe thì dùng phép chia là đúng. Xem cần xử lí bạn còn dư thế nào.","en":"Grouping 4 students per car uses division. Think about what to do with the remaining student."}}],
          {"vi":"25 : 4 = 6 (dư 1). Để chở hết cả 25 bạn an toàn, 1 bạn còn dư vẫn cần thêm 1 xe nữa, tổng cộng là 6 + 1 = 7 xe.","en":"25 ÷ 4 = 6 remainder 1. To carry all 25 students safely, the 1 extra student needs 1 more car, making 7 cars."},
          {"loai":"cot","donVi":{"vi":"bạn","en":"kids"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Lớp 3A","en":"Class 3A"}},{"so":20,"nhan":{"vi":"Lớp 3B","en":"Class 3B"}}],"alt":{"vi":"Biểu đồ cột số học sinh đi dã ngoại giả sử, mỗi vạch 5 bạn: Lớp 3A 25 bạn, Lớp 3B 20 bạn.","en":"Sample field trip bar chart, step 5 kids: Class 3A 25, Class 3B 20."}}),
        q("md-rem-tt2", "m3-mul-div", 2,
          {"vi":"Tiệm bánh có 34 chiếc bánh su kem, buổi sáng đã bán 7 chiếc. Số bánh còn lại xếp vào các hộp, mỗi hộp 6 chiếc. Xếp được nhiều nhất bao nhiêu hộp đầy?","en":"A bakery has 34 cream puffs and sells 7 in the morning. The rest are packed into boxes of 6. What is the maximum number of full boxes?"},
          {"vi":"4 hộp đầy","en":"4 full boxes"},
          [{"vi":"5 hộp đầy","en":"5 full boxes","loi":{"vi":"Còn dư 3 chiếc không đủ để xếp thành một hộp đầy 6 chiếc. Đề hỏi số hộp đầy, không thêm hộp.","en":"The 3 leftover puffs cannot make a full box of 6. Do not add an extra box for full boxes."}},
            {"vi":"6 hộp đầy","en":"6 full boxes","loi":{"vi":"Số này tính cả 7 chiếc đã bán, lại thêm một hộp cho phần dư. Tìm số bánh còn lại trước.","en":"This counts the 7 sold puffs and adds a box for the leftovers. Find the remaining puffs first."}},
            {"vi":"3 hộp đầy","en":"3 full boxes","loi":{"vi":"Nếu xếp 3 hộp thì còn dư tới 9 chiếc, vẫn xếp thêm được 1 hộp đầy nữa. Kiểm tra lại bảng chia 6.","en":"3 boxes would leave 9 puffs, enough for another full box. Re-check dividing by 6."}}],
          {"vi":"Số bánh còn lại: 34 − 7 = 27 chiếc. Chia hộp: 27 : 6 = 4 (dư 3). Vậy xếp được nhiều nhất 4 hộp đầy.","en":"Remaining puffs: 34 − 7 = 27. Packing: 27 ÷ 6 = 4 remainder 3. That makes at most 4 full boxes."}),
        q("tm-scale-tt1", "m3-times-more-less", 2,
          {"vi":"Nhìn biểu đồ chiều cao lúc mới trồng của hai cây non trong vườn (giả sử). Sau một tháng, cây đậu cao gấp 4 lần lúc mới trồng. Hỏi lúc đó cây đậu cao bao nhiêu xăng-ti-mét?","en":"Look at the sample starting height of two garden seedlings. After a month, the bean plant is 4 times as tall as at the start. How tall is it then?"},
          {"vi":"32 cm","en":"32 cm"},
          [{"vi":"12 cm","en":"12 cm","loi":{"vi":"Cách này đã lấy 8 cộng thêm 4 thay vì gấp lên 4 lần. Có chữ \"gấp 4 lần\" phải dùng phép nhân.","en":"This added 4 to 8 instead of multiplying by 4. '4 times as tall' requires multiplication."}},
            {"vi":"2 cm","en":"2 cm","loi":{"vi":"Cách này chia 8 cho 4 nên cây lại thấp đi. Cây cao gấp 4 lần phải nhân với 4.","en":"This divided 8 by 4, making the plant shorter. Multiply by 4 for 4 times as tall."}},
            {"vi":"96 cm","en":"96 cm","loi":{"vi":"Số này nhân nhầm từ cột Cây ngô (24 cm). Xem lại đúng cột Cây đậu trên biểu đồ.","en":"That multiplied the Corn bar (24 cm) by mistake. Check the Bean bar on the chart."}}],
          {"vi":"Cây đậu lúc đầu cao 8 cm (không dùng cột Cây ngô). Cao gấp 4 lần là 8 × 4 = 32 cm (thử lại: 32 : 4 = 8).","en":"The bean started at 8 cm (ignore Corn). Four times as tall is 8 × 4 = 32 cm (check: 32 ÷ 4 = 8)."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":4,"cot":[{"so":8,"nhan":{"vi":"Cây đậu","en":"Bean"}},{"so":24,"nhan":{"vi":"Cây ngô","en":"Corn"}}],"alt":{"vi":"Biểu đồ cột chiều cao cây non giả sử, mỗi vạch 4 cm: Cây đậu 8 cm, Cây ngô 24 cm.","en":"Sample seedling height chart, step 4 cm: Bean 8 cm, Corn 24 cm."}}),
        q("tm-scale-tt2", "m3-times-more-less", 0,
          {"vi":"Nhìn biểu đồ tranh số bóng bàn của Hộp A và Hộp C (giả sử). Hộp B có số bóng giảm đi 5 lần so với Hộp A. Cả hai hộp A và B có tất cả bao nhiêu quả bóng?","en":"Look at the sample pictograph of ping-pong balls in Box A and Box C. Box A has 5 times as many balls as Box B. How many balls are in Boxes A and B altogether?"},
          {"vi":"36 quả bóng","en":"36 balls"},
          [{"vi":"6 quả bóng","en":"6 balls","loi":{"vi":"Số này mới là số quả bóng của riêng Hộp B. Cần cộng thêm số bóng của Hộp A nữa.","en":"That is only Box B's count. Remember to add Box A's balls for the combined total."}},
            {"vi":"55 quả bóng","en":"55 balls","loi":{"vi":"Bước 1 tìm Hộp B đã lấy 30 trừ 5 thành 25 thay vì chia 5. \"Giảm đi 5 lần\" phải làm phép chia.","en":"Step 1 subtracted 5 from 30 instead of dividing by 5. Box A has 5 times as many, so divide to find Box B."}},
            {"vi":"48 quả bóng","en":"48 balls","loi":{"vi":"Số này cộng Hộp A (30) với Hộp C (18) trên biểu đồ, quên tính Hộp B giảm đi 5 lần.","en":"That added Box A (30) and Box C (18) from the chart instead of finding Box B by dividing."}}],
          {"vi":"Hộp A có 5 × 6 = 30 quả bóng (bỏ qua Hộp C). Hộp B có 30 : 5 = 6 quả. Cả hai hộp A và B có 30 + 6 = 36 quả.","en":"Box A has 5 × 6 = 30 balls (ignore Box C). Box B has 30 ÷ 5 = 6 balls. Boxes A and B total 30 + 6 = 36 balls."},
          {"loai":"tranh","moiHinh":6,"vat":{"vi":"quả bóng","en":"balls"},"hang":[{"soHinh":5,"nhan":{"vi":"Hộp A","en":"Box A"}},{"soHinh":3,"nhan":{"vi":"Hộp C","en":"Box C"}}],"alt":{"vi":"Biểu đồ tranh số quả bóng giả sử, mỗi hình 6 quả: Hộp A có 5 hình, Hộp C có 3 hình.","en":"Sample ping-pong ball pictograph, each icon = 6 balls: Box A has 5 icons, Box C has 3 icons."}}),
        q("tm-ratio-tt1", "m3-times-more-less", 3,
          {"vi":"Nhìn biểu đồ số quyển sách ba bạn đọc trong một tháng (giả sử). Số sách Minh đọc gấp mấy lần số sách Lan đọc?","en":"Look at the sample chart of books read in a month by three students. How many times as many books did Minh read as Lan?"},
          {"vi":"4 lần","en":"4 times"},
          [{"vi":"18 lần","en":"18 times","loi":{"vi":"Cách này đã lấy 24 trừ 6. Muốn biết số lớn gấp mấy lần số bé phải dùng phép chia, không trừ.","en":"This subtracted 6 from 24. To find how many times as many, divide the larger number by the smaller."}},
            {"vi":"30 lần","en":"30 times","loi":{"vi":"Cách này đã cộng số sách của Minh và Lan thay vì chia để tìm số lần.","en":"This added Minh's and Lan's books instead of dividing to find the ratio."}},
            {"vi":"3 lần","en":"3 times","loi":{"vi":"Kiểm tra lại phép chia 24 cho 6 trong bảng nhân 6 (6 nhân mấy bằng 24?).","en":"Re-check 24 ÷ 6 using the 6 times table (6 times what equals 24?)."}}],
          {"vi":"Minh đọc 24 cuốn, Lan đọc 6 cuốn. Số sách Minh đọc gấp Lan số lần là 24 : 6 = 4 lần (thử lại: 4 × 6 = 24).","en":"Minh read 24 books and Lan read 6 books. Ratio: 24 ÷ 6 = 4 times (check: 4 × 6 = 24)."},
          {"loai":"cot","donVi":{"vi":"cuốn","en":"books"},"vach":3,"cot":[{"so":6,"nhan":{"vi":"Lan","en":"Lan"}},{"so":24,"nhan":{"vi":"Minh","en":"Minh"}},{"so":15,"nhan":{"vi":"Hoa","en":"Hoa"}}],"alt":{"vi":"Biểu đồ cột số sách đọc trong tháng giả sử, mỗi vạch 3 cuốn: Lan 6 cuốn, Minh 24 cuốn, Hoa 15 cuốn.","en":"Sample monthly books chart, step 3 books: Lan 6, Minh 24, Hoa 15."}}),
        q("tm-ratio-tt2", "m3-times-more-less", 1,
          {"vi":"Nhìn biểu đồ tranh số bánh nướng ở tiệm bánh trong hai buổi (giả sử). Bạn Huy tính 32 − 8 = 24 rồi nói buổi chiều nướng gấp 24 lần buổi sáng. Bạn Huy làm sai ở đâu?","en":"Look at the sample bakery pictograph for morning and afternoon. Huy computes 32 − 8 = 24 and says afternoon baked 24 times as many as morning. Where did Huy go wrong?"},
          {"vi":"Dùng phép trừ thay vì phép chia khi hỏi gấp mấy lần","en":"Subtracted instead of dividing to find how many times as many"},
          [{"vi":"Huy đọc sai biểu đồ tranh, buổi chiều chỉ có 8 cái bánh","en":"Huy misread the pictograph; afternoon has only 8 cakes","loi":{"vi":"Mỗi hình ứng với 4 cái bánh nên 8 hình đúng là 32 cái. Xem Huy đã chọn đúng phép tính chưa.","en":"Each icon equals 4 cakes, so 8 icons really is 32 cakes. Check which operation Huy chose."}},
            {"vi":"Huy trừ nhầm, 32 trừ 8 phải bằng 26 lần mới đúng","en":"Huy miscomputed the subtraction; 32 − 8 should be 26 times","loi":{"vi":"32 − 8 = 24 chỉ cho biết buổi chiều nhiều hơn 24 cái bánh, không phải gấp 24 lần.","en":"32 − 8 = 24 only tells how many more cakes, not how many times as many."}},
            {"vi":"Bạn Huy nói đúng vì 32 nhiều hơn 8 đúng 24 đơn vị","en":"Huy is right because 32 is 24 more than 8","loi":{"vi":"\"Nhiều hơn bao nhiêu\" dùng phép trừ, còn \"gấp mấy lần\" phải lấy số lớn chia cho số bé.","en":"'How many more' uses subtraction, while 'how many times as many' divides the larger by the smaller."}}],
          {"vi":"Muốn biết buổi chiều gấp mấy lần buổi sáng, phải chia 32 : 8 = 4 lần (thử lại: 4 × 8 = 32), không dùng phép trừ.","en":"To find how many times as many, divide 32 ÷ 8 = 4 times (check: 4 × 8 = 32), do not subtract."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"cái bánh","en":"cakes"},"hang":[{"soHinh":2,"nhan":{"vi":"Buổi sáng","en":"Morning"}},{"soHinh":8,"nhan":{"vi":"Buổi chiều","en":"Afternoon"}}],"alt":{"vi":"Biểu đồ tranh số bánh giả sử, mỗi hình 4 cái: Buổi sáng 2 hình, Buổi chiều 8 hình.","en":"Sample bakery pictograph, each icon = 4 cakes: Morning 2 icons, Afternoon 8 icons."}}),
        q("fr-equal-tt1", "m3-fractions", 1,
          {"vi":"Tấm bìa thủ công kẻ ô đều nhau như hình. Phần ô tô đậm chiếm một phần mấy diện tích cả tấm bìa?","en":"A craft cardboard sheet is divided into equal squares as shown. What fraction of the whole sheet is shaded?"},
          {"vi":"1/4 tấm bìa","en":"1/4 of the sheet"},
          [{"vi":"1/3 tấm bìa","en":"1/3 of the sheet","loi":{"vi":"Cách này chỉ đếm 3 phần chưa tô đậm mà quên tính cả phần đã tô. Đếm tổng số phần bằng nhau của cả tấm bìa.","en":"This counted only the 3 unshaded parts and skipped the shaded part. Count all equal parts in total."}},
            {"vi":"1/2 tấm bìa","en":"1/2 of the sheet","loi":{"vi":"Phần tô đậm nhỏ hơn một nửa tấm bìa. Đếm xem cả tấm bìa gồm mấy phần bằng phần tô đậm.","en":"The shaded part is smaller than half the sheet. Count how many equal parts make the whole."}},
            {"vi":"1/8 tấm bìa","en":"1/8 of the sheet","loi":{"vi":"8 là số ô của chiều dài, nhưng phần tô đậm gồm 4 ô trong tổng 16 ô. Chia 16 ô cho 4 ô.","en":"8 is the length in squares, while the shaded part is 4 out of 16 squares. Divide 16 by 4."}}],
          {"vi":"Cả tấm bìa có 16 ô vuông bằng nhau, phần tô đậm có 4 ô. Vì 16 : 4 = 4 nên phần tô đậm chiếm 1/4 tấm bìa.","en":"The sheet has 16 equal squares and 4 are shaded. Since 16 ÷ 4 = 4, the shaded part is 1/4 of the sheet."},
          {"loai":"luoi","dong":["##......","##......"],"alt":{"vi":"Lưới ô vuông kích thước 2 hàng 8 cột (16 ô), trong đó 4 ô ở khối 2×2 bên trái được tô đậm.","en":"A 2-by-8 grid of 16 equal squares with the leftmost 2-by-2 block of 4 squares shaded."}}),
        q("fr-equal-tt2", "m3-fractions", 3,
          {"vi":"Mẹ cắt một chiếc bánh pía thành 3 miếng: 1 miếng to và 2 miếng nhỏ. Bạn Đạt lấy 1 miếng nhỏ rồi nói mình ăn 1/3 cái bánh. Bạn Đạt làm sai ở đâu?","en":"Mum cuts a pastry into 3 pieces: 1 large and 2 small. Dat takes a small piece and says he eats 1/3 of the pastry. Where did Dat go wrong?"},
          {"vi":"Ba miếng cắt không bằng nhau nên không gọi là 1/3","en":"The three pieces are unequal, so it is not 1/3"},
          [{"vi":"Đạt phải lấy miếng to nhất mới gọi là 1/3 cái bánh","en":"Dat must take the largest piece to call it 1/3","loi":{"vi":"Khi các miếng to nhỏ khác nhau thì miếng nào cũng không gọi là 1/3. Cần chia thành các phần bằng nhau.","en":"When pieces are unequal, none of them is 1/3. The whole must be cut into equal parts."}},
            {"vi":"Bạn Đạt nói đúng vì cái bánh đã cắt thành 3 miếng","en":"Dat is right because the pastry was cut into 3 pieces","loi":{"vi":"Chỉ cắt thành 3 miếng chưa đủ để có 1/3. Cả ba miếng phải có kích thước bằng nhau.","en":"Cutting into 3 pieces is not enough. All three pieces must be the same size."}},
            {"vi":"Miếng nhỏ của Đạt phải gọi là 1/2 chiếc bánh mới đúng","en":"Dat's small piece should be called 1/2 of the pastry","loi":{"vi":"Muốn gọi là 1/2 thì bánh phải cắt thành 2 phần bằng nhau. Ở đây ba miếng không đều nhau.","en":"Calling a piece 1/2 requires 2 equal parts. Here the three pieces are not equal."}}],
          {"vi":"Muốn gọi một phần là 1/3 cái bánh thì cả 3 phần phải bằng nhau; vì 3 miếng to nhỏ khác nhau nên không gọi được là 1/3.","en":"Calling a piece 1/3 requires 3 equal parts; since the 3 pieces are different sizes, none is 1/3."}),
        q("fr-compare-tt1", "m3-fractions", 0,
          {"vi":"Sau giờ thể dục, ba bạn uống nước từ ba bình giống hệt nhau. Nhìn bảng phần nước mỗi bạn đã uống (giả sử). Ai uống nhiều nước nhất?","en":"After PE class, three students drink from identical bottles. Look at the sample table of how much each drank. Who drank the most?"},
          {"vi":"Lan (uống 1/3 bình)","en":"Lan (1/3 bottle)"},
          [{"vi":"Đức (uống 1/5 bình)","en":"Duc (1/5 bottle)","loi":{"vi":"Số 5 lớn hơn 3 nhưng chia 5 phần thì mỗi phần lại bé nhất. So sánh lại cỡ mỗi phần khi chia đều.","en":"5 is bigger than 3, but dividing into 5 parts makes each part smallest. Compare part sizes again."}},
            {"vi":"Vy (uống 1/4 bình)","en":"Vy (1/4 bottle)","loi":{"vi":"Chia bình thành 4 phần cho mỗi phần nhỏ hơn khi chia thành 3 phần. Tìm bạn có số phần chia ít nhất.","en":"Splitting into 4 parts gives less than splitting into 3. Find who has the fewest parts."}},
            {"vi":"Cả ba bạn uống bằng nhau vì đều lấy 1 phần","en":"All three drank the same since each took 1 part","loi":{"vi":"Mỗi bình được chia số phần khác nhau nên 1 phần của mỗi bình cũng to nhỏ khác nhau.","en":"Each bottle is split into a different number of parts, so 1 part has a different size."}}],
          {"vi":"Cùng một bình nước giống nhau, chia càng ít phần thì mỗi phần càng nhiều: 1/3 lớn hơn 1/4 và 1/5. Vậy Lan uống nhiều nhất.","en":"With identical bottles, fewer equal parts mean a larger share: 1/3 is greater than 1/4 and 1/5. Lan drank the most."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Phần đã uống","en":"Drank"}],"hang":[["Lan",{"vi":"1/3 bình","en":"1/3 bottle"}],["Đức",{"vi":"1/5 bình","en":"1/5 bottle"}],["Vy",{"vi":"1/4 bình","en":"1/4 bottle"}]],"alt":{"vi":"Bảng lượng nước đã uống giả sử từ ba bình giống nhau: Lan 1/3 bình, Đức 1/5 bình, Vy 1/4 bình.","en":"Sample water table from identical bottles: Lan 1/3 bottle, Duc 1/5 bottle, Vy 1/4 bottle."}}),
        q("fr-compare-tt2", "m3-fractions", 2,
          {"vi":"Ở tiệm bánh, Tùng ăn 1/2 chiếc bánh của mình, còn Nga ăn 1/4 chiếc bánh của mình. Muốn biết ai ăn nhiều bánh hơn, còn thiếu điều gì?","en":"At a bakery, Tung eats 1/2 of his cake and Nga eats 1/4 of hers. What is missing to know who ate more cake?"},
          {"vi":"Hai chiếc bánh ban đầu có to bằng nhau không","en":"Whether the two whole cakes are the same size"},
          [{"vi":"Màu kem trang trí trên hai chiếc bánh là màu gì","en":"What colour frosting is on each cake","loi":{"vi":"Màu kem không làm thay đổi lượng bánh hai bạn ăn. Cần biết cỡ hai chiếc bánh ban đầu.","en":"Frosting colour does not change the amount of cake. We need to know the original cake sizes."}},
            {"vi":"Không thiếu gì, Tùng chắc chắn ăn nhiều hơn vì 1/2 lớn hơn 1/4","en":"Nothing missing, Tung surely ate more since 1/2 beats 1/4","loi":{"vi":"Nếu bánh của Nga rất to còn bánh của Tùng rất nhỏ thì 1/4 bánh to vẫn có thể nhiều hơn 1/2 bánh nhỏ.","en":"If Nga's cake is much larger than Tung's, 1/4 of a huge cake can beat 1/2 of a tiny cake."}},
            {"vi":"Hai bạn ăn bánh vào buổi sáng hay buổi chiều","en":"Whether they ate the cakes in the morning or afternoon","loi":{"vi":"Giờ ăn bánh không ảnh hưởng đến phần bánh ăn được. Xem điều kiện để so sánh 1/2 với 1/4.","en":"Time of day does not change cake amounts. Check the condition needed to compare 1/2 and 1/4."}}],
          {"vi":"Chỉ so sánh được 1/2 lớn hơn 1/4 khi hai chiếc bánh ban đầu to bằng nhau; chưa biết cỡ hai chiếc bánh thì chưa kết luận được.","en":"We can compare 1/2 and 1/4 only if both whole cakes are the same size; without that, we cannot decide."}),
        q("fr-of-tt1", "m3-fractions", 2,
          {"vi":"Nhìn biểu đồ số sách giả sử trên kệ thư viện lớp. Các bạn mượn 1/4 số Sách đố vui để đọc giờ ra chơi. Hỏi các bạn đã mượn mấy cuốn Sách đố vui?","en":"Look at the sample class library chart. Students borrow 1/4 of the Puzzle books for recess. How many Puzzle books did they borrow?"},
          {"vi":"6 cuốn sách","en":"6 books"},
          [{"vi":"9 cuốn sách","en":"9 books","loi":{"vi":"Số này là 1/4 của cột Truyện cổ tích (36 cuốn). Xem lại đúng cột Sách đố vui.","en":"That is 1/4 of Fairy tales (36 books). Check the Puzzle books bar instead."}},
            {"vi":"20 cuốn sách","en":"20 books","loi":{"vi":"Cách này lấy 24 trừ 4 thay vì chia cho 4. Muốn tìm 1/4 của một số phải chia cho 4.","en":"This subtracted 4 from 24 instead of dividing. To find 1/4 of a number, divide by 4."}},
            {"vi":"15 cuốn sách","en":"15 books","loi":{"vi":"Số này cộng cả hai cột rồi mới chia cho 4. Đề chỉ hỏi 1/4 của riêng Sách đố vui.","en":"This added both bars before dividing by 4. Find 1/4 of Puzzle books only."}}],
          {"vi":"Sách đố vui có 24 cuốn (không dùng cột Truyện cổ tích). Số sách mượn là 24 : 4 = 6 cuốn (thử lại: 6 × 4 = 24).","en":"There are 24 Puzzle books (ignore Fairy tales). Borrowed books: 24 ÷ 4 = 6 books (check: 6 × 4 = 24)."},
          {"loai":"cot","donVi":{"vi":"cuốn","en":"books"},"vach":6,"cot":[{"so":36,"nhan":{"vi":"Cổ tích","en":"Fairy tales"}},{"so":24,"nhan":{"vi":"Đố vui","en":"Puzzles"}}],"alt":{"vi":"Biểu đồ cột sách thư viện giả sử, mỗi vạch 6 cuốn: Cổ tích 36 cuốn, Đố vui 24 cuốn.","en":"Sample library chart, step 6 books: Fairy tales 36, Puzzles 24."}}),
        q("fr-of-tt2", "m3-fractions", 0,
          {"vi":"Nhìn biểu đồ tranh số ổi giả sử mẹ mua ngoài chợ. Mẹ biếu bà 1/5 tổng số ổi của cả hai rổ. Hỏi mẹ đã biếu bà mấy quả ổi?","en":"Look at the sample pictograph of guavas Mum bought at the market. Mum gives Grandma 1/5 of all the guavas from both baskets. How many guavas did Grandma get?"},
          {"vi":"9 quả ổi","en":"9 guavas"},
          [{"vi":"4 quả ổi","en":"4 guavas","loi":{"vi":"Số này mới là 1/5 của riêng Rổ 1. Cần gộp cả hai rổ rồi mới chia cho 5.","en":"That is only 1/5 of Basket 1. Combine both baskets first before dividing by 5."}},
            {"vi":"5 quả ổi","en":"5 guavas","loi":{"vi":"Số này mới là 1/5 của riêng Rổ 2. Tính tổng số ổi cả hai rổ rồi chia 5.","en":"That is only 1/5 of Basket 2. Find the combined total of both baskets, then divide by 5."}},
            {"vi":"40 quả ổi","en":"40 guavas","loi":{"vi":"Cách này lấy tổng 45 trừ đi 5 thay vì chia cho 5. Muốn tìm 1/5 phải dùng phép chia.","en":"This subtracted 5 from 45 instead of dividing. Finding 1/5 requires dividing by 5."}}],
          {"vi":"Rổ 1 có 4 × 5 = 20 quả, Rổ 2 có 5 × 5 = 25 quả; tổng là 20 + 25 = 45 quả. Mẹ biếu bà 45 : 5 = 9 quả ổi.","en":"Basket 1 has 4 × 5 = 20 and Basket 2 has 5 × 5 = 25, totalling 45 guavas. Grandma gets 45 ÷ 5 = 9 guavas."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"quả ổi","en":"guavas"},"hang":[{"soHinh":4,"nhan":{"vi":"Rổ 1","en":"Basket 1"}},{"soHinh":5,"nhan":{"vi":"Rổ 2","en":"Basket 2"}}],"alt":{"vi":"Biểu đồ tranh số ổi giả sử, mỗi hình 5 quả: Rổ 1 có 4 hình, Rổ 2 có 5 hình.","en":"Sample guava pictograph, each icon = 5 guavas: Basket 1 has 4 icons, Basket 2 has 5 icons."}})
      ]
    },
    {
      id: "toan3-ud-do-luong", title: {"vi":"Toán 3 · Đo lường, chu vi, diện tích trong đời thực","en":"Maths 3 · Measuring, perimeter and area in real life"}, goal: GOAL,
      levels: [
        lv("ms-convert", "Đổi đơn vị đo", "Converting units"),
        lv("ms-unit", "Chọn đơn vị, đọc dụng cụ đo", "Choosing units, reading tools"),
        lv("km-convert", "Đổi ki-lô-mét, mét, mi-li-mét", "Converting kilometres, metres and millimetres"),
        lv("km-unit", "Chọn đơn vị đo độ dài cho hợp lý", "Choosing a sensible unit of length"),
        lv("pa-peri", "Chu vi hình chữ nhật, hình vuông", "Perimeter of rectangles and squares"),
        lv("pa-area", "Diện tích hình chữ nhật", "Area of a rectangle"),
        lv("pa-which", "Chu vi hay diện tích", "Perimeter or area")
      ],
      questions: [
        q("ms-convert-tt1", "m3-measure", 3,
          {"vi":"Nhìn chiếc bút chì ngắn đặt trên thước đo xăng-ti-mét như hình. Hỏi chiếc bút chì dài bao nhiêu mi-li-mét?","en":"Look at the short pencil placed on the centimetre ruler as shown. How many millimetres long is the pencil?"},
          {"vi":"70 mm","en":"70 mm"},
          [{"vi":"90 mm","en":"90 mm","loi":{"vi":"Bút chì không đặt từ vạch 0 mà bắt đầu ở vạch 2 cm. Hãy trừ đi vạch đầu trước khi đổi sang mm.","en":"The pencil starts at 2 cm, not 0. Subtract the starting mark before converting to mm."}},
            {"vi":"7 mm","en":"7 mm","loi":{"vi":"7 là độ dài tính bằng xăng-ti-mét. Nhớ đổi từ cm sang mm bằng cách nhân với 10.","en":"7 is the length in centimetres. Convert cm to mm by multiplying by 10."}},
            {"vi":"700 mm","en":"700 mm","loi":{"vi":"1 cm chỉ bằng 10 mm, không phải 100 mm. Kiểm tra lại số chữ số 0 khi đổi cm ra mm.","en":"1 cm equals 10 mm, not 100 mm. Check the number of zeros when converting cm to mm."}}],
          {"vi":"Bút chì nằm từ vạch 2 cm đến 9 cm nên dài 9 − 2 = 7 cm. Đổi sang mi-li-mét: 7 × 10 = 70 mm.","en":"The pencil spans from 2 cm to 9 cm, so it is 9 − 2 = 7 cm long. In millimetres: 7 × 10 = 70 mm."},
          {"loai":"thuoc","dai":12,"tu":2,"den":9,"nhan":{"vi":"Bút chì ngắn","en":"Short pencil"},"alt":{"vi":"Thước chia xăng-ti-mét dài 12 cm; vật Bút chì ngắn đặt từ vạch 2 cm đến vạch 9 cm.","en":"A 12 cm ruler with a Short pencil placed from the 2 cm mark to the 9 cm mark."}}),
        q("ms-convert-tt2", "m3-measure", 1,
          {"vi":"Ở nhà sách, mỗi thanh sáp màu được đo trên thước cm như hình. Nếu xếp nối tiếp 2 thanh sáp màu giống hệt nhau thì dài tất cả bao nhiêu mi-li-mét?","en":"At a bookstore, one crayon is measured on the cm ruler as shown. How many millimetres long are 2 identical crayons placed end to end?"},
          {"vi":"120 mm","en":"120 mm"},
          [{"vi":"60 mm","en":"60 mm","loi":{"vi":"Số này mới là độ dài của 1 thanh sáp màu. Đề hỏi tổng độ dài của 2 thanh nối tiếp nhau.","en":"That is only the length of 1 crayon. Find the total length of 2 crayons end to end."}},
            {"vi":"140 mm","en":"140 mm","loi":{"vi":"Cách này đọc nhầm 1 thanh dài 7 cm do quên trừ vạch đầu 1 cm. Tính lại độ dài 1 thanh trước.","en":"This read 1 crayon as 7 cm by forgetting to subtract the 1 cm start mark. Re-measure 1 crayon."}},
            {"vi":"12 mm","en":"12 mm","loi":{"vi":"12 là độ dài hai thanh tính theo xăng-ti-mét. Đừng quên đổi từ cm sang mm.","en":"12 is the combined length in centimetres. Remember to convert from cm to mm."}}],
          {"vi":"1 thanh dài 7 − 1 = 6 cm. 2 thanh dài 6 × 2 = 12 cm, đổi ra mi-li-mét là 12 × 10 = 120 mm.","en":"1 crayon is 7 − 1 = 6 cm long. 2 crayons measure 6 × 2 = 12 cm, which is 12 × 10 = 120 mm."},
          {"loai":"thuoc","dai":10,"tu":1,"den":7,"nhan":{"vi":"Thanh sáp màu","en":"Crayon"},"alt":{"vi":"Thước chia xăng-ti-mét dài 10 cm; Thanh sáp màu đặt từ vạch 1 cm đến vạch 7 cm.","en":"A 10 cm ruler with a Crayon placed from the 1 cm mark to the 7 cm mark."}}),
        q("ms-unit-tt1", "m3-measure", 1,
          {"vi":"Nhìn hai nhiệt kế đo nhiệt độ ngoài vườn vào buổi sáng và buổi trưa (giả sử). Buổi trưa nóng hơn buổi sáng bao nhiêu độ C?","en":"Look at two sample thermometers measuring garden temperatures in the morning and at noon. How many °C warmer is noon than morning?"},
          {"vi":"8 °C","en":"8 °C"},
          [{"vi":"4 °C","en":"4 °C","loi":{"vi":"4 là số vạch chia cách nhau giữa hai cột, nhưng mỗi vạch ứng với 2 °C. Nhân số vạch với 2.","en":"4 is the number of tick marks between them, but each tick is 2 °C. Multiply ticks by 2."}},
            {"vi":"60 °C","en":"60 °C","loi":{"vi":"Cách này đã cộng hai nhiệt độ thay vì trừ để tìm phần nóng hơn.","en":"This added the two temperatures instead of subtracting to find the difference."}},
            {"vi":"18 °C","en":"18 °C","loi":{"vi":"Khi trừ 34 cho 26 bị quên nhớ sang hàng chục. Thử cộng lại với 26 °C xem có ra 34 °C không.","en":"Subtracting 34 − 26 missed regrouping. Add back 26 °C to see if it reaches 34 °C."}}],
          {"vi":"Buổi sáng là 26 °C, buổi trưa là 34 °C. Buổi trưa nóng hơn 34 − 26 = 8 °C (thử lại: 8 + 26 = 34).","en":"Morning is 26 °C and noon is 34 °C. Noon is warmer by 34 − 26 = 8 °C (check: 8 + 26 = 34)."},
          {"loai":"nhiet-ke","cot":[{"do":26,"nhan":{"vi":"Buổi sáng","en":"Morning"}},{"do":34,"nhan":{"vi":"Buổi trưa","en":"Noon"}}],"alt":{"vi":"Hai nhiệt kế vạch chia 2 °C (giả sử): Buổi sáng chỉ 26 °C, Buổi trưa chỉ 34 °C.","en":"Two sample thermometers with 2 °C ticks: Morning shows 26 °C, Noon shows 34 °C."}}),
        q("ms-unit-tt2", "m3-measure", 3,
          {"vi":"Nhìn hai nhiệt kế đo nhiệt độ trong thư viện và ngoài sân trường (giả sử). Bạn Quân đọc nhiệt độ Sân trường là 33 °C vì đếm thêm 3 vạch từ mốc 30. Bạn Quân làm sai ở đâu?","en":"Look at sample thermometers for the library and schoolyard. Quan reads the schoolyard as 33 °C by counting 3 ticks above 30. Where did Quan go wrong?"},
          {"vi":"Đếm mỗi vạch là 1 °C trong khi mỗi vạch chia là 2 °C","en":"Counted each tick as 1 °C instead of 2 °C"},
          [{"vi":"Quân nhìn nhầm sang cột nhiệt kế của Thư viện","en":"Quan looked at the Library thermometer by mistake","loi":{"vi":"Nhiệt kế Thư viện dưới 30 °C, còn Quân đọc trên mốc 30 °C. Kiểm tra mỗi vạch chia ứng với mấy độ.","en":"The Library thermometer is below 30 °C, while Quan read above 30 °C. Check the tick scale."}},
            {"vi":"Bạn Quân đọc đúng vì có đúng 3 vạch trên mốc 30 °C","en":"Quan is right because there are 3 ticks above 30 °C","loi":{"vi":"Đúng là cao hơn mốc 30 là 3 vạch, nhưng mỗi vạch cách nhau 2 °C nên 3 vạch là thêm 6 °C.","en":"It is 3 ticks above 30, but each tick equals 2 °C, so 3 ticks add 6 °C."}},
            {"vi":"Phải lấy 30 trừ đi 3 vạch để được 27 °C mới đúng","en":"Should subtract 3 ticks from 30 to get 27 °C","loi":{"vi":"Cột đỏ nằm cao hơn vạch 30 °C nên nhiệt độ phải lớn hơn 30 °C. Đếm mỗi vạch tăng thêm 2 °C.","en":"The red column is above 30 °C, so the temperature is higher than 30 °C. Count by 2 °C per tick."}}],
          {"vi":"Nhiệt kế có vạch chia 2 °C nên 3 vạch trên mốc 30 là 3 × 2 = 6 °C. Nhiệt độ đúng là 30 + 6 = 36 °C.","en":"Each tick is 2 °C, so 3 ticks above 30 add 3 × 2 = 6 °C. The true reading is 30 + 6 = 36 °C."},
          {"loai":"nhiet-ke","cot":[{"do":26,"nhan":{"vi":"Thư viện","en":"Library"}},{"do":36,"nhan":{"vi":"Sân trường","en":"Schoolyard"}}],"alt":{"vi":"Hai nhiệt kế vạch chia 2 °C (giả sử): Thư viện chỉ 26 °C, Sân trường chỉ 36 °C.","en":"Two sample thermometers with 2 °C ticks: Library shows 26 °C, Schoolyard shows 36 °C."}}),
        q("km-convert-tt1", "m3-km", 0,
          {"vi":"Nhìn sơ đồ quãng đường từ nhà bé Ngân đến thư viện quận (giả sử). Cả quãng đường đó dài tất cả bao nhiêu mét?","en":"Look at the sample route from Ngan's home to the district library. How many metres long is the whole route?"},
          {"vi":"2 450 m","en":"2 450 m"},
          [{"vi":"650 m","en":"650 m","loi":{"vi":"1 km bằng 1 000 m, không phải 100 m. Đổi 2 km ra đúng số mét rồi mới cộng với 450 m.","en":"1 km equals 1 000 m, not 100 m. Convert 2 km to metres properly before adding 450 m."}},
            {"vi":"452 m","en":"452 m","loi":{"vi":"Cách này cộng trực tiếp số 2 km với 450 m khi chưa đổi về cùng đơn vị mét.","en":"This added 2 km directly to 450 m without converting to the same unit first."}},
            {"vi":"20 450 m","en":"20 450 m","loi":{"vi":"2 km chỉ bằng 2 000 m, không phải 20 000 m. Kiểm tra lại số chữ số 0 khi đổi km sang m.","en":"2 km is 2 000 m, not 20 000 m. Check the number of zeros when converting km to m."}}],
          {"vi":"Đổi 2 km = 2 000 m. Cả quãng đường dài 2 000 + 450 = 2 450 m (thử lại: 2 450 − 450 = 2 000 m = 2 km).","en":"Convert 2 km = 2 000 m. Total length: 2 000 + 450 = 2 450 m (check: 2 450 − 450 = 2 000 m = 2 km)."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đến thư viện","en":"To library"},"chang":[{"vi":"2 km","en":"2 km"},{"vi":"450 m","en":"450 m"}]}],"alt":{"vi":"Sơ đồ đường Đến thư viện gồm hai chặng nối tiếp: 2 km và 450 m.","en":"Route To library diagram with two legs: 2 km and 450 m."}}),
        q("km-convert-tt2", "m3-km", 2,
          {"vi":"Nhìn sơ đồ hai quãng đường từ nhà đi chợ và đi công viên (giả sử). Đường đi công viên dài hơn đường đi chợ bao nhiêu mét?","en":"Look at the two sample routes from home to the market and to the park. How many metres longer is the park route than the market route?"},
          {"vi":"500 m","en":"500 m"},
          [{"vi":"1 500 m","en":"1 500 m","loi":{"vi":"Khi trừ 2 200 cho 1 700 bị quên nhớ sang hàng nghìn. Thử cộng lại với 1 700 m xem có ra 2 200 m không.","en":"Subtracting 2 200 − 1 700 missed regrouping in thousands. Add 1 700 m back to check."}},
            {"vi":"3 900 m","en":"3 900 m","loi":{"vi":"Cách này đã cộng hai quãng đường thay vì trừ để tìm phần dài hơn.","en":"This added both routes instead of subtracting to find how much longer the park route is."}},
            {"vi":"500 km","en":"500 km","loi":{"vi":"Đề hỏi chênh lệch tính bằng mét, không phải ki-lô-mét. Đổi cả hai đường ra mét rồi trừ.","en":"The question asks for metres, not kilometres. Convert both routes to metres before subtracting."}}],
          {"vi":"Đường đi chợ: 1 km 700 m = 1 700 m. Đường đi công viên: 2 km 200 m = 2 200 m. Hiệu là 2 200 − 1 700 = 500 m.","en":"Market route: 1 700 m. Park route: 2 200 m. Difference: 2 200 − 1 700 = 500 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đi chợ","en":"To market"},"chang":[{"vi":"1 km","en":"1 km"},{"vi":"700 m","en":"700 m"}]},{"ten":{"vi":"Đi công viên","en":"To park"},"chang":[{"vi":"2 km","en":"2 km"},{"vi":"200 m","en":"200 m"}]}],"alt":{"vi":"Hai đường đi giả sử: Đi chợ gồm 1 km và 700 m; Đi công viên gồm 2 km và 200 m.","en":"Two sample routes: To market has 1 km and 700 m; To park has 2 km and 200 m."}}),
        q("km-unit-tt1", "m3-km", 2,
          {"vi":"Nhìn bảng ghi ba số đo độ dài của bạn Thảo (giả sử). Dòng nào ghi đơn vị đo hợp lí với thực tế?","en":"Look at Thao's table of three sample length measurements. Which row uses a realistic unit?"},
          {"vi":"Quãng đường xe buýt (12 km)","en":"Bus route (12 km)"},
          [{"vi":"Chiều dài bút chì (15 m)","en":"Pencil length (15 m)","loi":{"vi":"15 m dài hơn cả một phòng học lớn, không thể là chiều dài bút chì. Bút chì nên đo bằng cm.","en":"15 m is longer than a classroom, far too big for a pencil. Pencils are measured in cm."}},
            {"vi":"Bề dày quyển vở (6 km)","en":"Notebook thickness (6 km)","loi":{"vi":"6 km là quãng đường rất xa giữa hai khu phố. Bề dày quyển vở rất mỏng nên đo bằng mm.","en":"6 km is a long road distance. A notebook is very thin and measured in mm."}},
            {"vi":"Cả ba dòng đều ghi đơn vị hợp lí","en":"All three rows use realistic units","loi":{"vi":"Hãy tưởng tượng cỡ thật của bút chì và bề dày quyển vở so với 1 m và 1 km.","en":"Picture the real size of a pencil and a notebook compared to 1 m and 1 km."}}],
          {"vi":"Quãng đường xe buýt dài nhiều ki-lô-mét nên 12 km là hợp lí; bút chì phải khoảng 15 cm và bề dày vở khoảng 6 mm.","en":"A 12 km bus route is realistic; a pencil is about 15 cm and a notebook is about 6 mm thick."},
          {"loai":"bang","cot":[{"vi":"Vật / Đường","en":"Item / Route"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Bút chì","en":"Pencil"},"15 m"],[{"vi":"Đường xe buýt","en":"Bus route"},"12 km"],[{"vi":"Bề dày vở","en":"Notebook"},"6 km"]],"alt":{"vi":"Bảng ba số đo của Thảo: Bút chì 15 m, Đường xe buýt 12 km, Bề dày vở 6 km.","en":"Thao's measurements table: Pencil 15 m, Bus route 12 km, Notebook 6 km."}}),
        q("km-unit-tt2", "m3-km", 0,
          {"vi":"Trong giải chạy bộ, bạn Hùng nói đường chạy 2 km dài hơn đường chạy 2 000 m vì đơn vị km lớn hơn đơn vị m. Bạn Hùng làm sai ở đâu?","en":"At a race, Hung says a 2 km track is longer than a 2 000 m track because km is larger than m. Where did Hung go wrong?"},
          {"vi":"Không đổi về cùng đơn vị vì 2 km bằng đúng 2 000 m","en":"Did not convert to the same unit since 2 km equals 2 000 m"},
          [{"vi":"Đường 2 000 m dài hơn vì số 2 000 lớn hơn số 2","en":"2 000 m is longer because 2 000 is bigger than 2","loi":{"vi":"Không chỉ nhìn số to hay nhỏ khi khác đơn vị. Hãy đổi 2 km sang mét rồi so sánh.","en":"Do not compare numbers with different units. Convert 2 km to metres first."}},
            {"vi":"Bạn Hùng nói đúng vì đơn vị km luôn dài hơn đơn vị m","en":"Hung is right because km is always longer than m","loi":{"vi":"1 km bằng 1 000 m, nên đổi 2 km sang mét sẽ thấy hai quãng đường có bằng nhau không.","en":"1 km equals 1 000 m, so convert 2 km to metres to compare the two tracks."}},
            {"vi":"2 km chỉ bằng 200 m nên ngắn hơn 2 000 m nhiều","en":"2 km is only 200 m, so it is shorter than 2 000 m","loi":{"vi":"1 km bằng 1 000 m, không phải 100 m. Đổi lại 2 km ra mét cho đúng.","en":"1 km equals 1 000 m, not 100 m. Convert 2 km to metres again."}}],
          {"vi":"Muốn so sánh hai độ dài phải đổi về cùng đơn vị: 2 km = 2 × 1 000 = 2 000 m, nên hai đường chạy dài bằng nhau.","en":"Convert to the same unit to compare: 2 km = 2 × 1 000 = 2 000 m, so both tracks are equal in length."}),
        q("pa-peri-tt1", "m3-perimeter-area", 3,
          {"vi":"Tấm thiệp chúc mừng hình chữ nhật được vẽ trên lưới ô vuông cạnh 1 cm như hình. Con cần ít nhất bao nhiêu xăng-ti-mét dây kim tuyến để viền kín quanh mép thiệp?","en":"A rectangular greeting card is drawn on a 1 cm square grid as shown. How many centimetres of ribbon are needed to go around its border?"},
          {"vi":"18 cm","en":"18 cm"},
          [{"vi":"9 cm","en":"9 cm","loi":{"vi":"Số này mới cộng 1 cạnh dài và 1 cạnh rộng (nửa chu vi). Đường viền quanh thiệp gồm đủ 4 cạnh.","en":"That adds only 1 length and 1 width (half the perimeter). The border has 4 sides."}},
            {"vi":"12 cm","en":"12 cm","loi":{"vi":"Cách này mới tính hai cạnh dài mà quên cộng hai cạnh rộng. Đếm kĩ số cạnh ô ở cả 4 mép.","en":"This counted only the two long sides and missed the two short sides. Count all 4 edges."}},
            {"vi":"15 cm","en":"15 cm","loi":{"vi":"Tổng 4 cạnh bị thiếu mất một cạnh rộng. Nhớ công thức chu vi hình chữ nhật là (dài + rộng) × 2.","en":"One short side is missing from the total. Use perimeter = (length + width) × 2."}}],
          {"vi":"Tấm thiệp dài 6 cm, rộng 3 cm. Chu vi tấm thiệp là (6 + 3) × 2 = 18 cm (thử lại: 18 : 2 − 3 = 6).","en":"The card is 6 cm long and 3 cm wide. Perimeter is (6 + 3) × 2 = 18 cm (check: 18 ÷ 2 − 3 = 6)."},
          {"loai":"luoi","dong":["######","######","######"],"alt":{"vi":"Lưới ô vuông 1 cm² thể hiện hình chữ nhật kín dài 6 ô, rộng 3 ô.","en":"1 cm² grid showing a solid rectangle 6 squares long and 3 squares wide."}}),
        q("pa-peri-tt2", "m3-perimeter-area", 1,
          {"vi":"Giả sử một sân chơi hình chữ nhật dài 13 m, rộng 6 m. Muốn kẻ vạch quanh mép sân, bạn Nam tính 13 + 6 = 19 m. Bạn Nam làm sai ở đâu?","en":"Suppose a rectangular play court is 13 m long and 6 m wide. To mark its border, Nam computes 13 + 6 = 19 m. Where did Nam go wrong?"},
          {"vi":"Quên nhân 2 vì hình chữ nhật có đủ 4 cạnh","en":"Forgot to multiply by 2 since a rectangle has 4 sides"},
          [{"vi":"Nam phải lấy 13 nhân 6 để tính độ dài vạch quanh sân","en":"Nam should multiply 13 by 6 to find the border length","loi":{"vi":"Lấy dài nhân rộng là tính diện tích phần mặt sân, không phải đường viền quanh sân.","en":"Length times width gives the area inside, not the border around the court."}},
            {"vi":"Nam cộng nhầm, 13 cộng 6 phải bằng 20 m mới đúng","en":"Nam misadded; 13 plus 6 should equal 20 m","loi":{"vi":"13 cộng 6 bằng 19 là đúng, nhưng 19 m mới chỉ là tổng hai cạnh kề nhau.","en":"13 + 6 = 19 is right, but 19 m is only two sides of the court."}},
            {"vi":"Bạn Nam tính đúng, vạch quanh sân dài đúng 19 m","en":"Nam is right; the full border is 19 m long","loi":{"vi":"Đi một vòng quanh sân hình chữ nhật phải qua 2 cạnh dài và 2 cạnh rộng, tổng cộng 4 cạnh.","en":"Going all the way around a rectangle covers 2 lengths and 2 widths, 4 sides in all."}}],
          {"vi":"Nam mới cộng một chiều dài và một chiều rộng; chu vi đúng phải nhân 2: (13 + 6) × 2 = 38 m.","en":"Nam added only one length and one width; the true perimeter multiplies by 2: (13 + 6) × 2 = 38 m."}),
        q("pa-area-tt1", "m3-perimeter-area", 1,
          {"vi":"Nhìn tấm bưu thiếp hình chữ nhật đặt trên lưới ô vuông 1 cm² như hình. Diện tích tấm bưu thiếp là bao nhiêu?","en":"Look at the rectangular postcard placed on a 1 cm² grid as shown. What is the area of the postcard?"},
          {"vi":"35 cm²","en":"35 cm²"},
          [{"vi":"24 cm²","en":"24 cm²","loi":{"vi":"24 là chu vi của tấm bưu thiếp tính bằng cm, không phải số ô vuông phủ kín bên trong.","en":"24 is the perimeter in cm, not the number of unit squares covering the inside."}},
            {"vi":"12 cm²","en":"12 cm²","loi":{"vi":"Cách này đã cộng chiều dài và chiều rộng thay vì nhân. Đếm số ô trong 5 hàng, mỗi hàng 7 ô.","en":"This added length and width instead of multiplying. Count 5 rows of 7 squares."}},
            {"vi":"35 cm","en":"35 cm","loi":{"vi":"Số đo 35 đúng nhưng thiếu đơn vị diện tích. Diện tích phải viết bằng cm², không phải cm.","en":"The number 35 is right, but area must use square centimetres (cm²), not cm."}}],
          {"vi":"Tấm bưu thiếp có 5 hàng, mỗi hàng 7 ô vuông 1 cm². Diện tích là 7 × 5 = 35 cm² (thử lại: 35 : 5 = 7).","en":"The postcard has 5 rows of 7 unit squares. Its area is 7 × 5 = 35 cm² (check: 35 ÷ 5 = 7)."},
          {"loai":"luoi","dong":["#######","#######","#######","#######","#######"],"alt":{"vi":"Lưới ô vuông 1 cm² thể hiện tấm bưu thiếp hình chữ nhật dài 7 ô, rộng 5 ô.","en":"1 cm² grid showing a rectangular postcard 7 squares long and 5 squares wide."}}),
        q("pa-area-tt2", "m3-perimeter-area", 3,
          {"vi":"Ở nhà sách, mỗi thẻ đánh dấu trang hình chữ nhật có kích thước trên lưới 1 cm² như hình. Ghép sát 2 thẻ giống hệt nhau thì tổng diện tích bằng bao nhiêu?","en":"At a bookstore, each rectangular bookmark is shown on a 1 cm² grid. What is the total area of 2 identical bookmarks placed side by side?"},
          {"vi":"30 cm²","en":"30 cm²"},
          [{"vi":"15 cm²","en":"15 cm²","loi":{"vi":"Số này mới là diện tích của 1 chiếc thẻ. Đề hỏi tổng diện tích của 2 thẻ giống nhau.","en":"That is only the area of 1 bookmark. Find the combined area of 2 identical bookmarks."}},
            {"vi":"32 cm²","en":"32 cm²","loi":{"vi":"Số này đã lấy chu vi của 1 thẻ (16 cm) nhân 2 thay vì tính diện tích. Nhân dài với rộng trước.","en":"This doubled the perimeter (16 cm) instead of the area. Multiply length by width first."}},
            {"vi":"16 cm²","en":"16 cm²","loi":{"vi":"16 là chu vi của 1 chiếc thẻ, không phải tổng diện tích hai thẻ. Tính số ô 1 thẻ rồi gấp đôi.","en":"16 is the perimeter of 1 bookmark, not the area of 2. Count squares in 1 card and double."}}],
          {"vi":"Diện tích 1 thẻ: 5 × 3 = 15 cm². Diện tích 2 thẻ giống nhau: 15 × 2 = 30 cm² (thử lại: 30 : 2 = 15).","en":"Area of 1 bookmark: 5 × 3 = 15 cm². Area of 2 bookmarks: 15 × 2 = 30 cm² (check: 30 ÷ 2 = 15)."},
          {"loai":"luoi","dong":["#####","#####","#####"],"alt":{"vi":"Lưới ô vuông 1 cm² thể hiện một thẻ hình chữ nhật dài 5 ô, rộng 3 ô.","en":"1 cm² grid showing one rectangular bookmark 5 squares long and 3 squares wide."}}),
        q("pa-which-tt1", "m3-perimeter-area", 0,
          {"vi":"Nhìn bảng bốn công việc chuẩn bị sửa khu vườn. Công việc nào cần tính chu vi?","en":"Look at the table of four garden tasks. Which task requires finding the perimeter?"},
          {"vi":"Sơn vạch trắng quanh mép sân","en":"Painting white lines around edges"},
          [{"vi":"Trải thảm cỏ phủ kín sân","en":"Covering the yard with grass","loi":{"vi":"Phủ kín toàn bộ mặt sân cần tính diện tích. Tìm việc chỉ chạy dọc theo đường viền bên ngoài.","en":"Covering the entire surface requires area. Look for the task along the outer border."}},
            {"vi":"Lát gạch kín lối đi vườn","en":"Tiling the garden path surface","loi":{"vi":"Lát gạch kín bề mặt là tính diện tích. Đọc lại bảng để tìm việc làm quanh mép.","en":"Tiling a surface uses area. Check the table for a task around the border."}},
            {"vi":"Phủ bạt kín mặt luống hoa","en":"Covering the flower bed top","loi":{"vi":"Phủ kín mặt luống hoa cần biết diện tích mặt trên. Chu vi chỉ đo đường viền bao quanh.","en":"Covering the top of a flower bed needs area. Perimeter measures only the outer boundary."}}],
          {"vi":"Sơn vạch trắng quanh mép sân là đo độ dài đường viền nên cần tính chu vi; ba việc phủ kín bề mặt còn lại đều tính diện tích.","en":"Painting lines around the edges measures the boundary (perimeter); the three surface-covering tasks need area."},
          {"loai":"bang","cot":[{"vi":"Kí hiệu","en":"Code"},{"vi":"Công việc","en":"Task"}],"hang":[["A",{"vi":"Trải cỏ kín","en":"Cover grass"}],["B",{"vi":"Sơn mép sân","en":"Paint border"}],["C",{"vi":"Lát gạch kín","en":"Tile path"}],["D",{"vi":"Phủ bạt kín","en":"Cover bed"}]],"alt":{"vi":"Bảng 4 công việc: A Trải cỏ kín, B Sơn mép sân, C Lát gạch kín, D Phủ bạt kín.","en":"Table of 4 tasks: A Cover grass, B Paint border, C Tile path, D Cover bed."}}),
        q("pa-which-tt2", "m3-perimeter-area", 2,
          {"vi":"Mẹ muốn mua vải trải vừa kín một mặt bàn ăn hình chữ nhật dài 120 cm. Muốn tính diện tích mặt bàn để cắt vải, còn thiếu điều gì?","en":"Mum wants fabric to cover a rectangular dining table that is 120 cm long. What is missing to calculate the table's area?"},
          {"vi":"Chiều rộng của mặt bàn ăn hình chữ nhật","en":"The width of the rectangular dining table"},
          [{"vi":"Chiều cao của bốn chân bàn tính từ mặt đất","en":"The height of the four table legs from the floor","loi":{"vi":"Chiều cao chân bàn không dùng để tính diện tích mặt bàn. Nhớ công thức diện tích hình chữ nhật.","en":"Leg height is not used for tabletop area. Recall the area formula for a rectangle."}},
            {"vi":"Số chiếc ghế đặt xung quanh chiếc bàn ăn","en":"The number of chairs placed around the table","loi":{"vi":"Số ghế không cho biết kích thước mặt bàn. Đã biết chiều dài, cần thêm cạnh nào nữa?","en":"Chair count does not give tabletop dimensions. You know the length; which side is missing?"}},
            {"vi":"Không thiếu gì, chỉ cần lấy 120 nhân với 4 là ra","en":"Nothing missing, just multiply 120 by 4","loi":{"vi":"Bàn hình chữ nhật chưa chắc là hình vuông, và nhân 4 là công thức chu vi hình vuông chứ không phải diện tích.","en":"A rectangle is not necessarily a square, and multiplying by 4 is square perimeter, not area."}}],
          {"vi":"Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng; đã biết chiều dài 120 cm nên còn thiếu chiều rộng của mặt bàn.","en":"Rectangle area equals length times width; knowing the length (120 cm), we still need the table's width."})
      ]
    },
    {
      id: "toan3-ud-bieu-thuc", title: {"vi":"Toán 3 · Tính nhẩm và biểu thức trong đời thực","en":"Maths 3 · Mental maths and expressions in real life"}, goal: GOAL,
      levels: [
        lv("mm-add-sub", "Cộng, trừ nhẩm số tròn", "Adding and subtracting round numbers"),
        lv("mm-mul-div", "Nhân, chia nhẩm số tròn", "Multiplying and dividing round numbers"),
        lv("mm-zeros", "Giữ đúng số chữ số 0", "Keeping the right number of zeros"),
        lv("ex-order", "Thứ tự tính trong biểu thức", "Order of operations"),
        lv("ex-left", "Biểu thức có ngoặc, biểu thức chỉ có cộng trừ hoặc chỉ có nhân chia", "Expressions with brackets, or with only + − or only × :"),
        lv("fu-addsub", "Tìm số hạng, số bị trừ, số trừ chưa biết", "Finding a missing addend, minuend or subtrahend"),
        lv("fu-muldiv", "Tìm thừa số, số bị chia, số chia chưa biết", "Finding a missing factor, dividend or divisor")
      ],
      questions: [
        q("mm-add-sub-tt1", "m3-mental-math", 2,
          {"vi":"Nhìn biểu đồ lượt khách tham quan bảo tàng trong ba ngày (giả sử). Tính nhẩm tổng lượt khách của Thứ Sáu và Thứ Bảy (không tính Chủ Nhật).","en":"Look at the sample three-day museum visitor chart. Mentally add the visitors for Friday and Saturday (excluding Sunday)."},
          {"vi":"11 000 lượt","en":"11 000 visitors"},
          [{"vi":"20 000 lượt","en":"20 000 visitors","loi":{"vi":"Số này đã cộng luôn cả cột Chủ Nhật (9 000 lượt). Đề chỉ hỏi tổng của Thứ Sáu và Thứ Bảy.","en":"This also added Sunday (9 000 visitors). Add only Friday and Saturday."}},
            {"vi":"1 100 lượt","en":"1 100 visitors","loi":{"vi":"Con cộng các số tròn nghìn thì kết quả phải có ba chữ số 0 ở cuối chứ không phải hai.","en":"You are adding whole thousands, so the answer needs three zeros at the end, not two."}},
            {"vi":"3 000 lượt","en":"3 000 visitors","loi":{"vi":"Cách này đã trừ hai cột thay vì cộng tổng. Đọc lại yêu cầu tính tổng hai ngày.","en":"This subtracted the two bars instead of adding them. Find the total of both days."}}],
          {"vi":"Nhẩm theo hàng nghìn: 4 nghìn + 7 nghìn = 11 nghìn, viết là 11 000 lượt (thử lại: 11 000 − 7 000 = 4 000).","en":"Mentally in thousands: 4 thousand + 7 thousand = 11 thousand, or 11 000 (check: 11 000 − 7 000 = 4 000)."},
          {"loai":"cot","donVi":{"vi":"lượt","en":"visits"},"vach":1000,"cot":[{"so":4000,"nhan":{"vi":"Thứ Sáu","en":"Friday"}},{"so":7000,"nhan":{"vi":"Thứ Bảy","en":"Saturday"}},{"so":9000,"nhan":{"vi":"Chủ Nhật","en":"Sunday"}}],"alt":{"vi":"Biểu đồ cột lượt khách bảo tàng giả sử, mỗi vạch 1 000 lượt: Thứ Sáu 4 000, Thứ Bảy 7 000, Chủ Nhật 9 000.","en":"Sample museum visitor chart, step 1 000: Friday 4 000, Saturday 7 000, Sunday 9 000."}}),
        q("mm-add-sub-tt2", "m3-mental-math", 0,
          {"vi":"Nhìn sơ đồ hai tuyến đường đạp xe giả sử. Tính nhẩm xem Đường A dài hơn Đường B bao nhiêu mét?","en":"Look at the two sample cycling routes. Mentally find how many metres longer Route A is than Route B."},
          {"vi":"2 000 m","en":"2 000 m"},
          [{"vi":"200 m","en":"200 m","loi":{"vi":"Hai đường đều dài tròn nghìn mét nên hiệu cũng tròn nghìn. Con giữ đủ ba chữ số 0.","en":"Both routes are whole thousands of metres, so the difference is too. Keep all three zeros."}},
            {"vi":"14 000 m","en":"14 000 m","loi":{"vi":"Cách này đã cộng độ dài hai tuyến đường lại thay vì tìm phần dài hơn.","en":"This added both routes instead of subtracting to find how much longer Route A is."}},
            {"vi":"3 000 m","en":"3 000 m","loi":{"vi":"Số này chỉ so chặng hai của hai đường (5 000 − 2 000) mà quên cộng cả chặng một.","en":"This compared only the second legs (5 000 − 2 000) and ignored the first legs."}}],
          {"vi":"Đường A dài 3 000 + 5 000 = 8 000 m; Đường B dài 4 000 + 2 000 = 6 000 m. Đường A dài hơn 8 000 − 6 000 = 2 000 m.","en":"Route A is 3 000 + 5 000 = 8 000 m; Route B is 4 000 + 2 000 = 6 000 m. Difference: 8 000 − 6 000 = 2 000 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường A","en":"Route A"},"chang":[{"vi":"3 000 m","en":"3 000 m"},{"vi":"5 000 m","en":"5 000 m"}]},{"ten":{"vi":"Đường B","en":"Route B"},"chang":[{"vi":"4 000 m","en":"4 000 m"},{"vi":"2 000 m","en":"2 000 m"}]}],"alt":{"vi":"Hai sơ đồ đường đi giả sử: Đường A gồm 3 000 m và 5 000 m; Đường B gồm 4 000 m và 2 000 m.","en":"Two sample routes: Route A has 3 000 m and 5 000 m; Route B has 4 000 m and 2 000 m."}}),
        q("mm-mul-div-tt1", "m3-mental-math", 3,
          {"vi":"Nhìn biểu đồ tranh khối lượng gạo chở mỗi chuyến của hai xe tải (giả sử). Nếu Xe 1 chở 3 chuyến như thế thì chở được bao nhiêu ki-lô-gam gạo?","en":"Look at the sample pictograph of rice carried per trip by two trucks. How many kg of rice does Truck 1 carry in 3 trips?"},
          {"vi":"21 000 kg","en":"21 000 kg"},
          [{"vi":"2 100 kg","en":"2 100 kg","loi":{"vi":"Mỗi chuyến 7 nghìn, nên kết quả cũng tính bằng nghìn và có ba chữ số 0 ở cuối. Đếm lại số chữ số 0.","en":"Each trip carries 7 thousand, so the answer is in thousands, with three zeros at the end. Recount the zeros."}},
            {"vi":"15 000 kg","en":"15 000 kg","loi":{"vi":"Số này tính nhầm cho 3 chuyến của Xe 2 (5 000 kg). Xem lại số hình ở hàng Xe 1.","en":"That is 3 trips for Truck 2 (5 000 kg). Check the Truck 1 row instead."}},
            {"vi":"10 000 kg","en":"10 000 kg","loi":{"vi":"Cách này lấy 7 nghìn cộng 3 nghìn thay vì nhân 7 nghìn với 3 chuyến.","en":"This added 7 thousand and 3 thousand instead of multiplying 7 thousand by 3 trips."}}],
          {"vi":"Mỗi chuyến Xe 1 chở 7 × 1 000 = 7 000 kg. 3 chuyến chở được 7 000 × 3 = 21 000 kg (thử lại: 21 000 : 3 = 7 000).","en":"Truck 1 carries 7 × 1 000 = 7 000 kg per trip. In 3 trips: 7 000 × 3 = 21 000 kg (check: 21 000 ÷ 3 = 7 000)."},
          {"loai":"tranh","moiHinh":1000,"vat":{"vi":"kg gạo","en":"kg rice"},"hang":[{"soHinh":7,"nhan":{"vi":"Xe 1","en":"Truck 1"}},{"soHinh":5,"nhan":{"vi":"Xe 2","en":"Truck 2"}}],"alt":{"vi":"Biểu đồ tranh khối lượng gạo mỗi chuyến giả sử, mỗi hình 1 000 kg: Xe 1 có 7 hình, Xe 2 có 5 hình.","en":"Sample rice per trip pictograph, each icon = 1 000 kg: Truck 1 has 7 icons, Truck 2 has 5 icons."}}),
        q("mm-mul-div-tt2", "m3-mental-math", 1,
          {"vi":"Ở hội chợ trường, lớp 3A thu được 30 000 đồng tiền bán nước và 15 000 đồng tiền bán bánh rồi chia đều cho 5 tổ làm quỹ. Mỗi tổ nhận bao nhiêu tiền?","en":"At a school fair, Class 3A earns 30 000 VND from drinks and 15 000 VND from cakes, then shares the total equally among 5 groups. How much does each group get?"},
          {"vi":"9 000 đồng","en":"9 000 VND"},
          [{"vi":"900 đồng","en":"900 VND","loi":{"vi":"Con chia số tròn nghìn nên kết quả tính bằng nghìn, không phải bằng trăm. Giữ đủ ba chữ số 0.","en":"You are sharing whole thousands, so the answer is in thousands, not hundreds. Keep all three zeros."}},
            {"vi":"6 000 đồng","en":"6 000 VND","loi":{"vi":"Số này mới chia riêng 30 000 đồng tiền bán nước cho 5 tổ, quên cộng 15 000 đồng tiền bán bánh.","en":"That divided only the 30 000 VND drink money by 5 and left out the cake money."}},
            {"vi":"90 000 đồng","en":"90 000 VND","loi":{"vi":"Số này viết thừa một chữ số 0 nên còn lớn hơn cả tổng tiền thu được. Kiểm tra lại hàng nghìn.","en":"That has an extra zero and is larger than the whole total. Check the thousands place."}}],
          {"vi":"Tổng tiền thu được: 30 000 + 15 000 = 45 000 đồng. Chia đều cho 5 tổ: 45 000 : 5 = 9 000 đồng mỗi tổ.","en":"Total earned: 30 000 + 15 000 = 45 000 VND. Divided among 5 groups: 45 000 ÷ 5 = 9 000 VND each."}),
        q("mm-zeros-tt1", "m3-mental-math", 1,
          {"vi":"Ở bưu điện, mỗi thùng đựng 500 phong bì. Để tìm số phong bì trong 6 thùng, bạn Tú tính nhẩm như sơ đồ. Bạn Tú làm sai ở đâu?","en":"At a post office, each box holds 500 envelopes. To find envelopes in 6 boxes, Tu computes mentally as shown. Where did Tu go wrong?"},
          {"vi":"Viết thiếu một chữ số 0 vì 30 đã có sẵn số 0","en":"Missed a zero because 5 × 6 = 30 already adds a zero"},
          [{"vi":"Tú nhân sai phép tính cơ bản, 5 nhân 6 phải bằng 35","en":"Tu miscomputed the basic fact; 5 × 6 should be 35","loi":{"vi":"5 nhân 6 bằng 30 là đúng. Kiểm tra xem 30 trăm viết thành số có mấy chữ số 0.","en":"5 × 6 = 30 is right. Check how many zeros 30 hundred has."}},
            {"vi":"Tú viết thừa một chữ số 0, kết quả đúng chỉ là 30","en":"Tu wrote an extra zero; the true answer is only 30","loi":{"vi":"1 thùng đã có 500 phong bì thì 6 thùng phải nhiều hơn 500 rất nhiều. Đọc kết quả theo hàng trăm.","en":"One box already has 500 envelopes, so 6 boxes must be far more than 500. Read it as 30 hundreds."}},
            {"vi":"Bạn Tú nhẩm đúng vì số 500 chỉ có hai chữ số 0","en":"Tu is right because 500 only has two zeros","loi":{"vi":"5 trăm nhân 6 bằng 30 trăm; bản thân số 30 có sẵn một số 0, ghép thêm hai số 0 của hàng trăm.","en":"5 hundreds × 6 = 30 hundreds; 30 already ends in 0, plus two zeros for hundreds."}}],
          {"vi":"500 là 5 trăm; 5 trăm × 6 = 30 trăm = 3 000 phong bì (thử lại: 3 000 : 6 = 500). Tú quên một chữ số 0 nên chỉ ra 300.","en":"500 is 5 hundreds; 5 hundreds × 6 = 30 hundreds = 3 000 (check: 3 000 ÷ 6 = 500). Tu missed one zero."},
          {"loai":"day","o":[{"vi":"500 × 6","en":"500 × 6"},{"vi":"300 phong bì","en":"300 envelopes"}],"alt":{"vi":"Sơ đồ tính nhẩm của Tú: 500 × 6 → 300 phong bì.","en":"Tu's mental maths diagram: 500 × 6 → 300 envelopes."}}),
        q("mm-zeros-tt2", "m3-mental-math", 3,
          {"vi":"Giả sử mỗi ngày sân vận động bán được 4 000 vé xem hội thao. Tính nhẩm xem trong 5 ngày sân vận động bán được bao nhiêu vé?","en":"Suppose a stadium sells 4 000 sports festival tickets each day. Mentally find how many tickets it sells in 5 days."},
          {"vi":"20 000 vé","en":"20 000 tickets"},
          [{"vi":"2 000 vé","en":"2 000 tickets","loi":{"vi":"Số này còn ít hơn vé bán trong 1 ngày. Tích 4 × 5 có sẵn một chữ số 0, rồi còn thêm ba chữ số 0 nữa.","en":"This is fewer than one day's tickets. 4 × 5 already ends in a zero, and three more zeros follow it."}},
            {"vi":"9 000 vé","en":"9 000 tickets","loi":{"vi":"Cách này đã cộng 4 nghìn với 5 nghìn thay vì nhân 4 nghìn với 5 ngày.","en":"This added 4 thousand and 5 thousand instead of multiplying 4 thousand by 5 days."}},
            {"vi":"200 vé","en":"200 tickets","loi":{"vi":"Kết quả bị thiếu mất hai chữ số 0 nên còn ít hơn số vé bán trong 1 ngày. Đếm lại theo hàng nghìn.","en":"Two zeros are missing, making it less than 1 day's sales. Count again in thousands."}}],
          {"vi":"4 nghìn × 5 = 20 nghìn, viết là 20 000 vé (có bốn chữ số 0). Thử lại: 20 000 : 5 = 4 000.","en":"4 thousand × 5 = 20 thousand, written 20 000 tickets (four zeros). Check: 20 000 ÷ 5 = 4 000."}),
        q("ex-order-tt1", "m3-expressions", 0,
          {"vi":"Ở căng tin, Linh mua 1 hộp sữa giá 3 000 đồng và 3 cái bánh, mỗi cái 4 000 đồng. Linh tính tổng tiền theo sơ đồ như hình. Bạn Linh làm sai ở đâu?","en":"At the canteen, Linh buys 1 milk for 3 000 VND and 3 cakes at 4 000 VND each. She calculates as shown. Where did Linh go wrong?"},
          {"vi":"Tính phép cộng trước phép nhân nên kết quả bị sai","en":"Added before multiplying, giving the wrong total"},
          [{"vi":"Linh cộng nhầm 3 000 với 4 000 thành 7 000 đồng","en":"Linh misadded 3 000 and 4 000 to get 7 000 VND","loi":{"vi":"3 000 cộng 4 000 đúng là 7 000, nhưng trong biểu thức có cả cộng và nhân thì không làm phép cộng trước.","en":"3 000 + 4 000 is 7 000, but with both addition and multiplication you must not add first."}},
            {"vi":"Linh nhân sai, 7 000 nhân 3 phải bằng 24 000 đồng","en":"Linh miscomputed 7 000 × 3, which should be 24 000 VND","loi":{"vi":"7 000 × 3 bằng 21 000 là đúng, nhưng bước đầu Linh đã làm sai thứ tự phép tính.","en":"7 000 × 3 is 21 000, but Linh's error happened in step one with the order of operations."}},
            {"vi":"Bạn Linh tính đúng vì phải tính từ trái sang phải","en":"Linh is right because you always work left to right","loi":{"vi":"Chỉ tính từ trái sang phải khi các phép tính cùng loại. Có cả cộng và nhân thì phải nhân trước.","en":"Left to right only applies to same-level operations. With addition and multiplication, multiply first."}}],
          {"vi":"Trong biểu thức 3 000 + 4 000 × 3 phải tính nhân trước: 4 000 × 3 = 12 000, rồi cộng 3 000 + 12 000 = 15 000 đồng.","en":"In 3 000 + 4 000 × 3, multiply first: 4 000 × 3 = 12 000, then add 3 000 + 12 000 = 15 000 VND."},
          {"loai":"day","o":[{"vi":"3 000 + 4 000 × 3","en":"3 000 + 4 000 × 3"},{"vi":"7 000 × 3","en":"7 000 × 3"},{"vi":"21 000 đồng","en":"21 000 VND"}],"alt":{"vi":"Sơ đồ 3 bước của Linh: 3 000 + 4 000 × 3 → 7 000 × 3 → 21 000 đồng.","en":"Linh's 3-step diagram: 3 000 + 4 000 × 3 → 7 000 × 3 → 21 000 VND."}}),
        q("ex-order-tt2", "m3-expressions", 2,
          {"vi":"Nhìn biểu đồ giá đồ dùng học tập giả sử ở nhà sách. Bé An mua 1 cái thước và 3 cây bút, không mua tẩy. An phải trả bao nhiêu tiền?","en":"Look at the sample bookstore price chart. An buys 1 ruler and 3 pens, no eraser. How much does An pay?"},
          {"vi":"18 000 đồng","en":"18 000 VND"},
          [{"vi":"30 000 đồng","en":"30 000 VND","loi":{"vi":"Cách này cộng giá thước và bút trước rồi mới nhân 3. Chỉ mua 1 cái thước nên phải tính tiền 3 cây bút trước.","en":"This added ruler and pen prices before multiplying by 3. Multiply the 3 pens first, then add 1 ruler."}},
            {"vi":"20 000 đồng","en":"20 000 VND","loi":{"vi":"Số này đã cộng thêm cả tiền cục tẩy 2 000 đồng dù An không mua tẩy.","en":"This included the 2 000 VND eraser even though An did not buy one."}},
            {"vi":"10 000 đồng","en":"10 000 VND","loi":{"vi":"Số này mới là tiền 1 cái thước và 1 cây bút. An mua 3 cây bút nên cần nhân giá bút với 3.","en":"That is only 1 ruler and 1 pen. An bought 3 pens, so multiply the pen price by 3."}}],
          {"vi":"Biểu thức tính tiền (không tính tẩy): 6 000 + 4 000 × 3 = 6 000 + 12 000 = 18 000 đồng.","en":"Expression (excluding eraser): 6 000 + 4 000 × 3 = 6 000 + 12 000 = 18 000 VND."},
          {"loai":"cot","donVi":{"vi":"đồng","en":"VND"},"vach":2000,"cot":[{"so":6000,"nhan":{"vi":"Thước","en":"Ruler"}},{"so":4000,"nhan":{"vi":"Bút","en":"Pen"}},{"so":2000,"nhan":{"vi":"Tẩy","en":"Eraser"}}],"alt":{"vi":"Biểu đồ cột giá đồ dùng giả sử, mỗi vạch 2 000 đồng: Thước 6 000, Bút 4 000, Tẩy 2 000.","en":"Sample stationery prices chart, step 2 000 VND: Ruler 6 000, Pen 4 000, Eraser 2 000."}}),
        q("ex-left-tt1", "m3-expressions", 2,
          {"vi":"Ngoài chợ, 3 túi gạo giống nhau có giá 36 000 đồng. Để tính tiền 2 túi gạo, bạn Bình làm biểu thức theo sơ đồ như hình. Bạn Bình làm sai ở đâu?","en":"At the market, 3 identical bags of rice cost 36 000 VND. To find the cost of 2 bags, Binh calculates as shown. Where did Binh go wrong?"},
          {"vi":"Không tính từ trái sang phải khi chỉ có chia và nhân","en":"Did not calculate left to right with division and multiplication"},
          [{"vi":"Bình nhân sai, 3 nhân 2 phải bằng 5 mới đúng","en":"Binh miscomputed 3 × 2, which should be 5","loi":{"vi":"3 × 2 = 6 là đúng, nhưng trong biểu thức chỉ có chia và nhân không được làm phép nhân bên phải trước.","en":"3 × 2 = 6 is right, but with only division and multiplication you cannot do the right side first."}},
            {"vi":"Bình viết sai biểu thức, phải cộng 3 rồi trừ 2","en":"Binh wrote the wrong expression; it should add 3 then subtract 2","loi":{"vi":"Biểu thức 36 000 : 3 × 2 để tìm giá 1 túi rồi nhân 2 là đúng. Xem thứ tự thực hiện các phép tính.","en":"36 000 ÷ 3 × 2 is the right expression. Check the order in which Binh solved it."}},
            {"vi":"Bạn Bình làm đúng vì phải luôn ưu tiên phép nhân trước","en":"Binh is right because multiplication always goes before division","loi":{"vi":"Nhân và chia cùng bậc ưu tiên nên phải làm lần lượt từ trái sang phải.","en":"Multiplication and division have the same priority, so work strictly from left to right."}}],
          {"vi":"Biểu thức chỉ có chia và nhân thì tính từ trái sang phải: 36 000 : 3 = 12 000, rồi 12 000 × 2 = 24 000 đồng.","en":"With only division and multiplication, work left to right: 36 000 ÷ 3 = 12 000, then 12 000 × 2 = 24 000 VND."},
          {"loai":"day","o":[{"vi":"36 000 : 3 × 2","en":"36 000 ÷ 3 × 2"},{"vi":"36 000 : 6","en":"36 000 ÷ 6"},{"vi":"6 000 đồng","en":"6 000 VND"}],"alt":{"vi":"Sơ đồ 3 bước của Bình: 36 000 : 3 × 2 → 36 000 : 6 → 6 000 đồng.","en":"Binh's 3-step diagram: 36 000 ÷ 3 × 2 → 36 000 ÷ 6 → 6 000 VND."}}),
        q("ex-left-tt2", "m3-expressions", 0,
          {"vi":"Ở tiệm bánh, mẹ nướng 18 cái bánh nhân đậu và 14 cái bánh nhân dừa rồi xếp đều tất cả vào 4 hộp. Biểu thức nào tính đúng số bánh mỗi hộp?","en":"At a bakery, Mum bakes 18 bean buns and 14 coconut buns, then packs them all equally into 4 boxes. Which expression gives the buns per box?"},
          {"vi":"(18 + 14) : 4","en":"(18 + 14) ÷ 4"},
          [{"vi":"18 + 14 : 4","en":"18 + 14 ÷ 4","loi":{"vi":"Không có dấu ngoặc thì phép chia 14 : 4 sẽ bị tính trước thay vì gộp tổng hai loại bánh trước.","en":"Without parentheses, 14 ÷ 4 happens first instead of combining both kinds of buns first."}},
            {"vi":"(18 − 14) : 4","en":"(18 − 14) ÷ 4","loi":{"vi":"Mẹ gộp tất cả hai loại bánh nên trong ngoặc phải là phép cộng, không phải phép trừ.","en":"Mum combined both kinds of buns, so use addition inside the parentheses, not subtraction."}},
            {"vi":"(18 + 14) × 4","en":"(18 + 14) × 4","loi":{"vi":"Xếp đều vào 4 hộp để tìm số bánh mỗi hộp cần dùng phép chia cho 4, không phải phép nhân.","en":"Packing equally into 4 boxes to find buns per box requires dividing by 4, not multiplying."}}],
          {"vi":"Cần gộp hai loại bánh trước nên đặt 18 + 14 trong ngoặc rồi chia 4: (18 + 14) : 4 = 32 : 4 = 8 cái bánh.","en":"Combine both buns first using parentheses, then divide by 4: (18 + 14) ÷ 4 = 32 ÷ 4 = 8 buns."}),
        q("fu-addsub-tt1", "m3-find-unknown", 3,
          {"vi":"Tủ sách lớp 3C có tất cả 95 cuốn gồm ba loại (giả sử). Biểu đồ mới vẽ số Sách truyện và Sách kĩ năng. Hỏi tủ có bao nhiêu cuốn Sách khoa học?","en":"Class 3C's bookcase holds 95 books of three types (sample). The chart shows Storybooks and Skills books. How many Science books are there?"},
          {"vi":"25 cuốn sách","en":"25 books"},
          [{"vi":"70 cuốn sách","en":"70 books","loi":{"vi":"Số này mới là tổng của hai loại sách đã vẽ trên biểu đồ. Hãy tìm số hạng còn lại để đủ 95 cuốn.","en":"That is only the total of the two charted types. Find the missing part to reach 95 books."}},
            {"vi":"55 cuốn sách","en":"55 books","loi":{"vi":"Cách này mới lấy 95 trừ riêng Sách truyện (40 cuốn), quên trừ tiếp Sách kĩ năng.","en":"This subtracted only Storybooks (40) from 95 and forgot to subtract Skills books too."}},
            {"vi":"165 cuốn sách","en":"165 books","loi":{"vi":"Cách này cộng tổng 95 với hai cột thay vì trừ. Số sách khoa học phải bé hơn tổng cả tủ sách.","en":"This added 95 and the two bars instead of subtracting. Science books must be less than the total."}}],
          {"vi":"Hai loại đã biết có 40 + 30 = 70 cuốn. Ta có 70 + ? = 95, nên Sách khoa học có 95 − 70 = 25 cuốn (thử lại: 70 + 25 = 95).","en":"The two known types total 40 + 30 = 70. Since 70 + ? = 95, Science books = 95 − 70 = 25 (check: 70 + 25 = 95)."},
          {"loai":"cot","donVi":{"vi":"cuốn","en":"books"},"vach":10,"cot":[{"so":40,"nhan":{"vi":"Truyện","en":"Stories"}},{"so":30,"nhan":{"vi":"Kĩ năng","en":"Skills"}}],"alt":{"vi":"Biểu đồ cột số sách lớp 3C giả sử, mỗi vạch 10 cuốn: Truyện 40 cuốn, Kĩ năng 30 cuốn.","en":"Sample Class 3C book chart, step 10 books: Stories 40, Skills 30."}}),
        q("fu-addsub-tt2", "m3-find-unknown", 1,
          {"vi":"Đi chợ, sau khi mua rau hết 35 000 đồng, trong ví mẹ còn 45 000 đồng. Nếu dùng toàn bộ số tiền lúc đầu đó mua vừa đủ 2 kg cam thì mỗi kg cam giá bao nhiêu?","en":"At the market, after spending 35 000 VND on vegetables, Mum has 45 000 VND left. If her starting money buys 2 kg of oranges, what is the price of 1 kg?"},
          {"vi":"40 000 đồng","en":"40 000 VND"},
          [{"vi":"80 000 đồng","en":"80 000 VND","loi":{"vi":"Số này là toàn bộ số tiền lúc đầu của mẹ (giá 2 kg cam). Cần chia đôi để tìm giá 1 kg.","en":"That is all of Mum's starting money (for 2 kg). Divide by 2 to find the price of 1 kg."}},
            {"vi":"5 000 đồng","en":"5 000 VND","loi":{"vi":"Bước 1 tìm số bị trừ đã lấy 45 000 trừ 35 000 thay vì cộng lại. Tìm số tiền ban đầu trước.","en":"Step 1 subtracted instead of adding to find the starting money. Add spent and leftover money first."}},
            {"vi":"35 000 đồng","en":"35 000 VND","loi":{"vi":"Khi cộng 45 000 với 35 000 bị quên nhớ 1 sang hàng chục nghìn thành 70 000 rồi chia 2. Cộng lại cẩn thận.","en":"Adding 45 000 + 35 000 missed a carry to give 70 000 before halving. Re-add carefully."}}],
          {"vi":"Số tiền ban đầu (? − 35 000 = 45 000) là 45 000 + 35 000 = 80 000 đồng. Giá 1 kg cam là 80 000 : 2 = 40 000 đồng.","en":"Starting money (? − 35 000 = 45 000) is 45 000 + 35 000 = 80 000 VND. One kg costs 80 000 ÷ 2 = 40 000 VND."}),
        q("fu-muldiv-tt1", "m3-find-unknown", 1,
          {"vi":"Mẹ làm 32 chiếc bánh xếp đều vào các đĩa, mỗi đĩa 4 chiếc (32 : ? = 4). Bạn Sơn tìm số đĩa theo sơ đồ như hình. Bạn Sơn làm sai ở đâu?","en":"Mum packs 32 cakes equally onto plates of 4 (32 ÷ ? = 4). Son solves for the number of plates as shown. Where did Son go wrong?"},
          {"vi":"Nhầm tìm số chia thành phép nhân, phải lấy 32 chia 4","en":"Multiplied instead of dividing to find the divisor (use 32 ÷ 4)"},
          [{"vi":"Sơn nhân sai, 32 nhân 4 phải bằng 124 đĩa mới đúng","en":"Son multiplied wrong; 32 × 4 should equal 124 plates","loi":{"vi":"Không dùng phép nhân để tìm số chia; 32 cái bánh không thể xếp ra hơn 100 đĩa được.","en":"Do not multiply to find a divisor; 32 cakes cannot fill over 100 plates."}},
            {"vi":"Sơn phải lấy 32 trừ đi 4 để tìm số đĩa bánh","en":"Son should subtract 4 from 32 to find the number of plates","loi":{"vi":"Trong phép chia 32 : ? = 4, muốn tìm số chia thì lấy số bị chia chia cho thương, không trừ.","en":"In 32 ÷ ? = 4, find the divisor by dividing the dividend by the quotient, not subtracting."}},
            {"vi":"Bạn Sơn làm đúng vì thấy dấu chia thì luôn nhân ngược","en":"Son is right because division always reverses to multiplication","loi":{"vi":"Chỉ tìm số bị chia mới nhân ngược; còn tìm số chia phải lấy số bị chia chia cho thương.","en":"Only finding the dividend uses multiplication; finding the divisor uses division."}}],
          {"vi":"Muốn tìm số chia chưa biết, lấy số bị chia chia cho thương: 32 : 4 = 8 đĩa (thử lại: 32 : 8 = 4).","en":"To find an unknown divisor, divide the dividend by the quotient: 32 ÷ 4 = 8 plates (check: 32 ÷ 8 = 4)."},
          {"loai":"day","o":[{"vi":"32 : ? = 4","en":"32 ÷ ? = 4"},{"vi":"? = 32 × 4","en":"? = 32 × 4"},{"vi":"? = 128 đĩa","en":"? = 128 plates"}],"alt":{"vi":"Sơ đồ 3 bước của Sơn: 32 : ? = 4 → ? = 32 × 4 → ? = 128 đĩa.","en":"Son's 3-step diagram: 32 ÷ ? = 4 → ? = 32 × 4 → ? = 128 plates."}}),
        q("fu-muldiv-tt2", "m3-find-unknown", 3,
          {"vi":"Ở căng tin, cô bán hàng xếp đều một số hộp sữa vào các khay, mỗi khay có đúng 8 hộp. Muốn tìm tổng số hộp sữa ban đầu, còn thiếu điều gì?","en":"At the canteen, the seller packs some milk boxes equally onto trays, with 8 boxes per tray. What is missing to find the starting total of milk boxes?"},
          {"vi":"Tổng số khay cô bán hàng đã xếp sữa","en":"The total number of trays the seller packed"},
          [{"vi":"Giá tiền của mỗi hộp sữa bán ở căng tin","en":"The price of each milk box at the canteen","loi":{"vi":"Giá tiền không cho biết có bao nhiêu hộp sữa. Xem phép nhân tìm số bị chia đang thiếu số nào.","en":"Price does not tell how many milk boxes there are. Check which factor is missing."}},
            {"vi":"Không thiếu gì, chỉ cần lấy 8 nhân với 8 là ra","en":"Nothing missing, just multiply 8 by 8","loi":{"vi":"Đề không cho biết số khay là 8 khay. Chưa biết số khay thì chưa tìm được tổng số hộp sữa.","en":"The problem does not say there are 8 trays. Without the tray count, we cannot multiply."}},
            {"vi":"Hương vị của các hộp sữa xếp trên mỗi khay","en":"The flavour of the milk boxes on each tray","loi":{"vi":"Hương vị sữa không liên quan đến phép tính tổng số hộp. Cần biết có mấy nhóm 8 hộp.","en":"Milk flavour does not help compute the total boxes. We need the number of groups of 8."}}],
          {"vi":"Tổng số hộp sữa là số bị chia (? : số khay = 8), tính bằng 8 × số khay. Vì chưa biết tổng số khay nên chưa tính được.","en":"Total milk boxes is the dividend (? ÷ trays = 8), found by 8 × trays. Without the tray count, we cannot solve it."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3UngDung2Drills };
})(typeof window === 'undefined' ? globalThis : window);
