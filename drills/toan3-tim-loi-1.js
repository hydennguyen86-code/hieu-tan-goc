/* Bộ luyện Toán 3 tìm chỗ nhầm và đổi một dữ kiện, phần 1: 34 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan3TimLoi1Drills = [
    {
      id: "toan3-tl-nhan-chia", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: nhân, chia và gấp, giảm","en":"Maths 3 · Spot the slip, try a change: times, division and times as many"}, goal: GOAL,
      levels: [
        lv("md-meaning", "Ý nghĩa của phép nhân, phép chia", "What multiplying and dividing mean"),
        lv("md-rem", "Phép chia có dư", "Division with a remainder"),
        lv("tm-scale", "Gấp lên, giảm đi một số lần", "Making a number several times bigger or smaller"),
        lv("tm-ratio", "Số lớn gấp mấy lần số bé", "How many times bigger one number is")
      ],
      questions: [
        q("md-meaning-tt9", "m3-mul-div", 1,
          {"vi":"Sân trường có 7 hàng cây, mỗi hàng 8 cây, rồi trồng thêm 6 cây mới. Bạn Quân tính tổng số cây theo sơ đồ. Con kiểm tra lại, thấy thế nào?","en":"The schoolyard has 7 rows of 8 trees, then 6 more trees are planted. Quan finds the total as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 1, vì 7 hàng 8 cây phải dùng phép nhân","en":"Wrong at step 1, because 7 rows of 8 trees need multiplication"},
          [{"vi":"Sai bước 2, vì trồng thêm 6 cây thì phải nhân 15 × 6","en":"Wrong at step 2, because planting 6 more means multiplying 15 × 6","loi":{"vi":"Cách này biến việc thêm 6 cây rời thành gấp 6 lần; con thử vẽ 6 cây thêm vào xem nhé.","en":"This turns 6 extra trees into 6 times as many; try drawing 6 single trees added on."}},
            {"vi":"Sai bước 3, vì 15 + 6 phải bằng 22","en":"Wrong at step 3, because 15 + 6 should equal 22","loi":{"vi":"Cách này tính lại phép cộng ở cuối; con thử kiểm tra 5 + 6 bằng mấy trước đã.","en":"This rechecks the final addition; try checking what 5 + 6 equals first."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn kết quả. Con thử vẽ 2 hàng, mỗi hàng 8 cây rồi đếm.","en":"This trusts the answer. Draw 2 rows of 8 trees and count them."}}],
          {"vi":"Có 7 hàng, mỗi hàng 8 cây nên phải tính 8 × 7 = 56 cây ở Bước 1, rồi cộng 6 thành 62 cây.","en":"Seven rows of 8 trees require 8 × 7 = 56 trees in Step 1, then adding 6 gives 62 trees."},
          {"loai":"day","o":[{"vi":"7 hàng: 7 + 8 = 15","en":"Trees in 7 rows: 7 + 8 = 15"},{"vi":"Cộng thêm: 15 + 6 = 21","en":"Add more: 15 + 6 = 21"},{"vi":"Kết luận: có 21 cây","en":"Result: 21 trees"}],"alt":{"vi":"Sơ đồ 3 bước của Quân: 7 + 8 = 15; 15 + 6 = 21; Kết luận có 21 cây.","en":"Quan’s 3-step flow: 7 + 8 = 15; 15 + 6 = 21; Result 21 trees."}}),
        q("md-meaning-tt10", "m3-mul-div", 3,
          {"vi":"Biểu đồ tranh ghi số hộp bút trên 3 kệ như nhau (mỗi hình là 5 hộp). Nếu kê thêm 1 kệ giống hệt thế nữa, tổng số hộp bút đổi thế nào?","en":"The pictogram shows pencil cases on 3 identical shelves (each icon = 5 cases). If 1 more identical shelf is added, how does the total change?"},
          {"vi":"Tăng thêm đúng 20 hộp bút","en":"Increases by exactly 20 cases"},
          [{"vi":"Tăng thêm đúng 4 hộp bút","en":"Increases by exactly 4 cases","loi":{"vi":"Số này đếm số hình vẽ mà quên mỗi hình ứng với mấy hộp; con xem lại chú thích nhé.","en":"This counts icons without their value; check how many cases each icon stands for."}},
            {"vi":"Tăng thêm đúng 5 hộp bút","en":"Increases by exactly 5 cases","loi":{"vi":"Số này chỉ tính một hình vẽ thay vì cả kệ; con đếm xem một kệ có mấy hình.","en":"This counts only one icon instead of a whole shelf; count the icons on one shelf."}},
            {"vi":"Tổng số hộp bút tăng gấp đôi","en":"The total number of cases doubles","loi":{"vi":"Cách này nghĩ thêm 1 kệ là gấp đôi; muốn gấp đôi 3 kệ thì cần thêm mấy kệ?","en":"This assumes adding 1 shelf doubles the total; how many shelves must be added to double 3?"}}],
          {"vi":"Mỗi kệ có 5 × 4 = 20 hộp bút. Thêm 1 kệ giống hệt thì tổng tăng thêm đúng 20 hộp bút (từ 60 lên 80).","en":"Each shelf holds 5 × 4 = 20 cases. Adding 1 identical shelf increases the total by 20 cases (60 to 80)."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"hộp bút","en":"cases"},"hang":[{"nhan":{"vi":"Kệ 1","en":"Shelf 1"},"soHinh":4},{"nhan":{"vi":"Kệ 2","en":"Shelf 2"},"soHinh":4},{"nhan":{"vi":"Kệ 3","en":"Shelf 3"},"soHinh":4}],"alt":{"vi":"Biểu đồ tranh (mỗi hình là 5 hộp bút): Kệ 1, Kệ 2, Kệ 3 đều có 4 hình.","en":"Pictogram (each icon = 5 cases): Shelf 1, Shelf 2, and Shelf 3 each have 4 icons."}}),
        q("md-rem-tt9", "m3-mul-div", 0,
          {"vi":"Cần xếp hết 41 chiếc bánh vào các hộp, mỗi hộp đựng nhiều nhất 6 chiếc. Bạn Trang tìm số hộp ít nhất theo sơ đồ. Nhận xét nào đúng?","en":"41 cakes must all be packed into boxes holding at most 6 each. Trang finds the fewest boxes needed as shown. Which comment is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì 41 : 6 phải bằng 5 (dư 11)","en":"Wrong at step 1, because 41 : 6 should be 5 (rem 11)","loi":{"vi":"Cách này để số dư lớn hơn số chia; con thử xếp 11 chiếc bánh vào hộp 6 chiếc xem.","en":"This leaves a remainder larger than the divisor; try packing 11 cakes into boxes of 6."}},
            {"vi":"Sai bước 2, vì bỏ 5 chiếc dư đi, chỉ cần 6 hộp","en":"Wrong at step 2, because you ignore the 5 left, so 6 boxes","loi":{"vi":"Cách này bỏ lại phần bánh lẻ; con thử kiểm tra 6 hộp chứa được tất cả bao nhiêu chiếc.","en":"This leaves extra cakes unpacked; check how many cakes 6 boxes can hold in total."}},
            {"vi":"Sai bước 3, vì phải cộng 6 + 5 thành 11 hộp","en":"Wrong at step 3, because you should add 6 + 5 = 11 boxes","loi":{"vi":"Cách này dùng mỗi chiếc bánh dư một hộp riêng; 5 chiếc bánh có để vừa trong 1 hộp không?","en":"This puts each extra cake in its own box; can 5 cakes all fit inside 1 box?"}}],
          {"vi":"Thử lại: 6 × 6 + 5 = 41 và 5 bé hơn 6 nên phép chia đúng. 5 chiếc bánh dư cần thêm 1 hộp, thành 7 hộp.","en":"Check: 6 × 6 + 5 = 41 with 5 less than 6. The 5 extra cakes need 1 more box, giving 7 boxes."},
          {"loai":"day","o":[{"vi":"41 : 6 = 6 (dư 5)","en":"Divide: 41 : 6 = 6 (rem 5)"},{"vi":"Dư 5 chiếc cần thêm 1 hộp","en":"5 left need 1 more box"},{"vi":"Cần: 6 + 1 = 7 hộp","en":"At least: 6 + 1 = 7 boxes"}],"alt":{"vi":"Sơ đồ 3 bước của Trang: 41 : 6 = 6 (dư 5); Dư 5 chiếc cần thêm 1 hộp; Ít nhất 6 + 1 = 7 hộp.","en":"Trang’s 3-step flow: 41 : 6 = 6 (rem 5); 5 left need 1 more box; At least 6 + 1 = 7 boxes."}}),
        q("md-rem-tt10", "m3-mul-div", 2,
          {"vi":"Có 31 quả quýt xếp vào các túi 5 quả thì được 6 túi đầy và dư 1 quả. Nếu thêm 4 quả quýt nữa, kết quả đổi thế nào?","en":"31 tangerines packed into bags of 5 make 6 full bags with 1 left. If 4 more tangerines are added, how does this change?"},
          {"vi":"Tăng thêm 1 túi đầy và không còn dư","en":"One more full bag with none left over"},
          [{"vi":"Vẫn 6 túi đầy và dư thành 5 quả","en":"Still 6 full bags with 5 left over","loi":{"vi":"Cách này cộng thẳng 4 vào số dư mà quên kiểm tra; 5 quả dư có xếp đủ một túi mới không?","en":"This adds 4 straight to the remainder; do 5 extra tangerines fill a new bag?"}},
            {"vi":"Tăng thêm 4 túi đầy và vẫn dư 1 quả","en":"Four more full bags and still 1 left over","loi":{"vi":"Cách này coi mỗi quả thêm là một túi mới; cần mấy quả quýt mới đủ một túi?","en":"This treats each extra fruit as a bag; how many tangerines fill one bag?"}},
            {"vi":"Tăng thêm 1 túi đầy và vẫn dư 1 quả","en":"One more full bag and still 1 left over","loi":{"vi":"Cách này quên gộp quả dư ban đầu; 1 quả dư cộng thêm 4 quả vừa tròn mấy quả?","en":"This forgets the starting leftover; what do 1 leftover plus 4 added equal?"}}],
          {"vi":"Quả quýt dư ban đầu gộp với 4 quả thêm vừa đủ 5 quả (1 + 4 = 5), tạo thêm 1 túi đầy thành 7 túi và không còn dư.","en":"The 1 leftover plus 4 added make 5 (1 + 4 = 5), forming 1 new full bag (7 bags total) with 0 left."}),
        q("tm-scale-tt9", "m3-times-more-less", 2,
          {"vi":"Một cuộn dây dài 35 m. Chú thợ cắt một đoạn có độ dài giảm đi 5 lần so với cả cuộn. Bạn Vũ tính độ dài đoạn dây cắt ra theo sơ đồ. Con đồng ý với nhận xét nào?","en":"A rope roll is 35 m long. A worker cuts a piece 5 times shorter than the roll. Vu finds the cut piece’s length as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 1, vì phải lấy 35 chia cho 5","en":"Wrong at step 1, because you need 35 : 5"},
          [{"vi":"Sai bước 1, vì phải lấy 35 nhân với 5","en":"Wrong at step 1, because you need 35 × 5","loi":{"vi":"Cách này làm đoạn dây dài gấp 5 lần cả cuộn; đoạn cắt ra ngắn hơn hay dài hơn 35 m?","en":"This makes the piece 5 times longer than the roll; should the cut piece be shorter or longer than 35 m?"}},
            {"vi":"Sai bước 1, vì 35 − 5 phải bằng 25 m","en":"Wrong at step 1, because 35 − 5 should equal 25 m","loi":{"vi":"Cách này chỉ tính lại phép trừ. Con thử cộng 25 + 5 xem có ra 35 không.","en":"This only redoes the subtraction. Does 25 + 5 make 35?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Con vẽ đoạn dây 35 ô rồi thử giảm nó đi 5 lần xem.","en":"This trusts the diagram. Draw a strip of 35 squares and make it 5 times shorter."}}],
          {"vi":"Muốn giảm một số đi 5 lần, ta chia số đó cho 5: 35 : 5 = 7 m. Vũ đã nhầm sang \"giảm đi 5 đơn vị\" nên trừ 5.","en":"To make a number 5 times smaller, divide by 5: 35 : 5 = 7 m. Vu mistakenly subtracted 5."},
          {"loai":"day","o":[{"vi":"Tính: 35 − 5 = 30 m","en":"5 times shorter: 35 − 5 = 30"},{"vi":"Kết luận: đoạn dây dài 30 m","en":"Result: piece is 30 m long"}],"alt":{"vi":"Sơ đồ 2 bước của Vũ: Giảm đi 5 lần 35 − 5 = 30; Kết luận đoạn dây dài 30 m.","en":"Vu’s 2-step flow: 5 times shorter 35 − 5 = 30; Result piece is 30 m long."}}),
        q("tm-scale-tt10", "m3-times-more-less", 0,
          {"vi":"Dây đỏ dài 8 cm, dây xanh dài gấp 3 lần dây đỏ (24 cm). Nếu dây đỏ dài thêm 2 cm thành 10 cm và dây xanh vẫn gấp 3 lần dây đỏ, độ dài dây xanh đổi thế nào?","en":"A red ribbon is 8 cm long, and a blue ribbon is 3 times as long (24 cm). If the red ribbon grows by 2 cm to 10 cm and the blue stays 3 times as long, how does the blue ribbon change?"},
          {"vi":"Dài thêm 6 cm, từ 24 cm lên 30 cm","en":"Grows by 6 cm, from 24 cm to 30 cm"},
          [{"vi":"Dài thêm 2 cm, từ 24 cm lên 26 cm","en":"Grows by 2 cm, from 24 cm to 26 cm","loi":{"vi":"Cách này chỉ cộng thêm 2 cm vào dây xanh; dây xanh gấp 3 lần dây đỏ nên có mấy đoạn tăng thêm 2 cm?","en":"This adds only 2 cm to the blue ribbon; since blue is 3 times red, how many pieces grow by 2 cm?"}},
            {"vi":"Dài thêm 3 cm, từ 24 cm lên 27 cm","en":"Grows by 3 cm, from 24 cm to 27 cm","loi":{"vi":"Cách này cộng số lần (3) thay vì nhân; con thử tính 10 × 3 rồi so với 24 cm nhé.","en":"This adds the multiplier 3 instead of multiplying; compute 10 × 3 and compare with 24 cm."}},
            {"vi":"Dài thêm 10 cm, từ 24 cm lên 34 cm","en":"Grows by 10 cm, from 24 cm to 34 cm","loi":{"vi":"Cách này cộng cả chiều dài mới của dây đỏ; dây xanh mới dài 10 × 3 bằng bao nhiêu?","en":"This adds the entire new red length; what is 10 × 3 for the new blue ribbon?"}}],
          {"vi":"Dây đỏ mới dài 10 cm nên dây xanh mới dài 10 × 3 = 30 cm. So với 24 cm ban đầu, dây xanh dài thêm 30 − 24 = 6 cm.","en":"The new red ribbon is 10 cm, so blue becomes 10 × 3 = 30 cm, which is 30 − 24 = 6 cm longer."}),
        q("tm-ratio-tt9", "m3-times-more-less", 3,
          {"vi":"Rổ cam có 32 quả, rổ quýt có 4 quả. Sau khi bán đi 8 quả cam, bạn Liên tìm số cam còn lại gấp mấy lần số quýt theo sơ đồ. Con kiểm tra lại, thấy thế nào?","en":"A basket has 32 oranges and another has 4 tangerines. After selling 8 oranges, Lien finds how many times as many remaining oranges as tangerines as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì phải lấy 24 chia cho 4","en":"Wrong at step 2, because you need 24 : 4"},
          [{"vi":"Sai bước 1, vì 32 − 8 phải bằng 26 quả","en":"Wrong at step 1, because 32 − 8 should equal 26 oranges","loi":{"vi":"Cách này trừ nhầm ở hàng đơn vị; con thử cộng ngược 26 + 8 xem có ra 32 không.","en":"This miscalculates the ones place; check whether 26 + 8 equals 32."}},
            {"vi":"Sai bước 2, vì phải lấy 24 trừ đi 4","en":"Wrong at step 2, because you need 24 − 4","loi":{"vi":"Cách này tìm cam nhiều hơn quýt mấy quả; hỏi \"gấp mấy lần\" thì dùng phép tính nào?","en":"This finds how many more oranges there are; what operation finds 'how many times as many'?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này mới xem các phép tính. Con đọc lại xem câu hỏi nói về số cam lúc nào.","en":"This only checks the sums. Read again: which number of oranges does the question ask about?"}}],
          {"vi":"Liên tính đúng cam còn 24 quả ở Bước 1, nhưng Bước 2 lại lấy số cũ 32 chia 4. Đúng phải là 24 : 4 = 6 lần.","en":"Lien found 24 remaining oranges right in Step 1, but divided the old 32 by 4 in Step 2. It should be 24 : 4 = 6 times."},
          {"loai":"day","o":[{"vi":"Cam còn: 32 − 8 = 24","en":"Oranges left: 32 − 8 = 24"},{"vi":"Số lần: 32 : 4 = 8","en":"Times as many: 32 : 4 = 8"},{"vi":"Kết luận: gấp 8 lần","en":"Result: 8 times as many"}],"alt":{"vi":"Sơ đồ 3 bước của Liên: Cam còn lại 32 − 8 = 24; Gấp số lần 32 : 4 = 8; Kết luận gấp 8 lần.","en":"Lien’s 3-step flow: Oranges left 32 − 8 = 24; Times as many 32 : 4 = 8; Result 8 times."}}),
        q("tm-ratio-tt10", "m3-times-more-less", 1,
          {"vi":"Biểu đồ tranh ghi số quả bóng trong hai giỏ (mỗi hình là 3 quả). Hiện giỏ xanh gấp 3 lần giỏ đỏ. Nếu thêm 2 hình bóng nữa vào giỏ xanh, số bóng giỏ xanh gấp mấy lần giỏ đỏ?","en":"The pictogram shows balls in two baskets (each icon = 3 balls). Blue now has 3 times as many as Red. If 2 more ball icons are added to Blue, how does that ratio change?"},
          {"vi":"Tăng từ gấp 3 lần lên gấp 4 lần","en":"Increases from 3 times to 4 times"},
          [{"vi":"Tăng từ gấp 3 lần lên gấp 5 lần","en":"Increases from 3 times to 5 times","loi":{"vi":"Cách này cộng thẳng 2 hình vào số lần 3; giỏ đỏ đang có mấy hình tất cả?","en":"This adds 2 icons directly to 3 times; how many icons are in the Red basket?"}},
            {"vi":"Tăng từ gấp 3 lần lên gấp 6 lần","en":"Increases from 3 times to 6 times","loi":{"vi":"Cách này nhầm số bóng thêm (6 quả) thành số lần; con lấy tổng bóng mới ở giỏ xanh chia cho bóng ở giỏ đỏ.","en":"This confuses the 6 added balls with the ratio; divide Blue’s new total by Red’s total."}},
            {"vi":"Vẫn giữ nguyên là gấp 3 lần như lúc đầu","en":"Stays the same at 3 times as before","loi":{"vi":"Cách này nghĩ thêm bóng chỉ đổi số lượng chứ không đổi số lần; giỏ xanh lên 8 hình so với 2 hình giỏ đỏ là gấp mấy?","en":"This thinks adding balls does not change the ratio; 8 icons compared to 2 icons is how many times?"}}],
          {"vi":"Giỏ đỏ có 2 hình (6 quả). Giỏ xanh từ 6 hình tăng thêm 2 hình thành 8 hình (24 quả). Vì 8 : 2 = 4 (hay 24 : 6 = 4) nên tăng lên gấp 4 lần.","en":"Red has 2 icons (6 balls). Blue grows from 6 to 8 icons (24 balls). Since 8 : 2 = 4, it increases to 4 times."},
          {"loai":"tranh","moiHinh":3,"vat":{"vi":"quả bóng","en":"balls"},"hang":[{"nhan":{"vi":"Giỏ đỏ","en":"Red basket"},"soHinh":2},{"nhan":{"vi":"Giỏ xanh","en":"Blue basket"},"soHinh":6}],"alt":{"vi":"Biểu đồ tranh (mỗi hình là 3 quả bóng): Giỏ đỏ có 2 hình, Giỏ xanh có 6 hình.","en":"Pictogram (each icon = 3 balls): Red basket has 2 icons, Blue basket has 6 icons."}})
      ]
    },
    {
      id: "toan3-tl-mot-phan-tien", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: một phần mấy và tiền","en":"Maths 3 · Spot the slip, try a change: unit fractions and money"}, goal: GOAL,
      levels: [
        lv("fr-equal", "Một phần mấy: các phần phải bằng nhau", "Unit fractions: the parts must be equal"),
        lv("fr-compare", "So sánh một phần hai, một phần ba, một phần tư", "Comparing a half, a third and a quarter"),
        lv("fr-of", "Tìm một phần mấy của một số", "Finding a fraction of a number"),
        lv("mo-count", "Đếm và đổi tiền", "Counting and swapping money"),
        lv("mo-change", "Tính tiền thối", "Working out change")
      ],
      questions: [
        q("fr-equal-tt9", "m3-fractions", 1,
          {"vi":"Bạn Hải chia một tấm bìa 20 ô vuông thành 3 mảnh rồi kết luận theo sơ đồ. Bài làm này đúng hay sai ở đâu?","en":"Hai cuts a 20-square card into 3 pieces and concludes as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 3, vì ba mảnh không bằng nhau nên không là 1/3","en":"Wrong at step 3, because three unequal pieces cannot make 1/3"},
          [{"vi":"Sai bước 2, vì tổng 4 + 6 + 10 không đủ 20 ô","en":"Wrong at step 2, because 4 + 6 + 10 does not equal 20","loi":{"vi":"Cách này nghi ngờ tổng số ô; con thử cộng lại 4 + 6 rồi cộng thêm 10 xem.","en":"This doubts the total; try adding 4 + 6 and then adding 10."}},
            {"vi":"Sai bước 3, vì mảnh 10 ô mới đúng là 1/3 tấm bìa","en":"Wrong at step 3, because the 10-square piece is 1/3","loi":{"vi":"Cách này chọn mảnh lớn hơn; 10 ô so với cả 20 ô là một phần mấy?","en":"This picks a bigger piece; what fraction of 20 squares is 10 squares?"}},
            {"vi":"Đúng hết, cứ chia 3 mảnh là mỗi mảnh 1/3","en":"All correct, any 3 pieces are each 1/3","loi":{"vi":"Cách này chỉ đếm số mảnh; muốn gọi là 1/3 thì ba mảnh phải thế nào với nhau?","en":"This only counts pieces; for a piece to be 1/3, how must the 3 pieces compare?"}}],
          {"vi":"Tổng 4 + 6 + 10 = 20 ô là đúng, nhưng ba mảnh không bằng nhau nên không thể gọi mảnh 4 ô là 1/3 tấm bìa.","en":"4 + 6 + 10 = 20 is right, but the three pieces are unequal so the 4-square piece cannot be 1/3."},
          {"loai":"day","o":[{"vi":"Đếm cả tấm bìa: 20 ô","en":"Count whole card: 20 squares"},{"vi":"3 mảnh: 4, 6, 10 ô","en":"Cut 3 pieces: 4, 6, 10 squares"},{"vi":"Mảnh 4 ô là 1/3 tấm bìa","en":"Call 4-square piece 1/3 card"}],"alt":{"vi":"Sơ đồ 3 bước của Hải: Đếm cả tấm bìa 20 ô; Chia 3 mảnh 4, 6 và 10 ô; Gọi mảnh 4 ô là 1/3 tấm bìa.","en":"Hai’s 3-step flow: Count 20 squares; Cut 3 pieces of 4, 6, 10 squares; Call 4-square piece 1/3."}}),
        q("fr-equal-tt10", "m3-fractions", 3,
          {"vi":"Tấm bảng 15 ô bằng nhau đang tô 5 ô (bằng 1/3 tấm bảng). Nếu xoá bớt 2 ô tô màu, phần tô còn lại bằng một phần mấy?","en":"A 15-square board has 5 shaded squares (1/3 of the board). If 2 shaded squares are erased, what fraction remains shaded?"},
          {"vi":"Bằng 1/5 tấm bảng","en":"Equals 1/5 of the board"},
          [{"vi":"Bằng 1/2 tấm bảng","en":"Equals 1/2 of the board","loi":{"vi":"Cách này nghĩ xoá bớt ô thì số dưới nhỏ đi; 1/2 tấm bảng phải nhiều hơn hay ít hơn 1/3?","en":"This shrinks the bottom number when erasing; is 1/2 larger or smaller than 1/3?"}},
            {"vi":"Bằng 1/3 tấm bảng như cũ","en":"Still equals 1/3 of the board","loi":{"vi":"Cách này giữ nguyên phân số cũ; khi số ô tô giảm từ 5 xuống 3, cần mấy nhóm 3 ô để đủ 15?","en":"This keeps the old fraction; how many groups of 3 squares make 15?"}},
            {"vi":"Bằng 1/4 tấm bảng","en":"Equals 1/4 of the board","loi":{"vi":"Cách này đoán số dưới tăng 1; con thử kiểm tra 15 ô có chia đều thành 4 nhóm 3 ô không.","en":"This bumps the bottom number by 1; check whether 4 groups of 3 equal 15 squares."}}],
          {"vi":"Xoá 2 ô còn 3 ô tô màu. Vì 15 : 3 = 5 phần bằng nhau nên 3 ô chiếm 1/5 tấm bảng.","en":"Erasing 2 leaves 3 shaded squares. Since 15 : 3 = 5 equal parts, 3 squares make 1/5 of the board."},
          {"loai":"luoi","dong":["#####",".....","....."],"alt":{"vi":"Lưới 3 dòng 5 cột gồm 15 ô bằng nhau, có 5 ô tô màu và 10 ô trống.","en":"A 3 by 5 grid of 15 equal squares with 5 shaded and 10 empty squares."}}),
        q("fr-compare-tt9", "m3-fractions", 0,
          {"vi":"Hai sợi dây dài bằng nhau. Chi cắt 1/3 dây thứ nhất, Phúc cắt 1/5 dây thứ hai rồi lập luận theo bảng. Con đồng ý với nhận xét nào?","en":"Two ribbons have equal length. Chi cuts 1/3 of the first, Phuc cuts 1/5 of the second and reasons as in the table. Which comment do you agree with?"},
          {"vi":"Sai ý 2, vì chia càng nhiều phần thì mỗi phần càng ngắn","en":"Wrong at point 2, because more equal parts make each part shorter"},
          [{"vi":"Sai ý 1, vì hai sợi dây không cần dài bằng nhau","en":"Wrong at point 1, because the two ribbons need not be equal","loi":{"vi":"Cách này bỏ qua độ dài ban đầu; nếu một sợi dài 10 cm và sợi kia 100 cm thì sao?","en":"This ignores starting length; what if one ribbon were 10 cm and the other 100 cm?"}},
            {"vi":"Sai ý 3, vì dây của Chi và Phúc phải dài bằng nhau","en":"Wrong at point 3, because Chi’s and Phuc’s pieces must be equal","loi":{"vi":"Cách này cho hai phần bằng nhau; cắt một sợi làm 3 phần hay 5 phần sẽ cho đoạn dài hơn?","en":"This makes both pieces equal; does cutting into 3 parts or 5 parts give longer pieces?"}},
            {"vi":"Đúng hết, vì 5 lớn hơn 3","en":"All correct, because 5 is greater than 3","loi":{"vi":"Cách này so thẳng hai số 5 và 3; con thử gấp một băng giấy làm 3 rồi làm 5 xem phần nào ngắn hơn.","en":"This compares 5 and 3 directly; fold a strip into 3 then 5 parts to see which part is shorter."}}],
          {"vi":"Cùng độ dài ban đầu, chia làm 5 phần bằng nhau thì mỗi phần ngắn hơn khi chia làm 3 phần, nên 1/5 ngắn hơn 1/3.","en":"From equal ribbons, splitting into 5 equal parts gives shorter pieces than splitting into 3, so 1/5 is shorter than 1/3."},
          {"loai":"bang","cot":[{"vi":"Ý","en":"Point"},{"vi":"Lập luận","en":"Reasoning"}],"hang":[[{"vi":"Ý 1","en":"Point 1"},{"vi":"Hai dây bằng nhau","en":"Equal ribbons"}],[{"vi":"Ý 2","en":"Point 2"},{"vi":"5 hơn 3, 1/5 lớn","en":"5 over 3, so 1/5"}],[{"vi":"Ý 3","en":"Point 3"},{"vi":"Dây Phúc dài hơn","en":"Phuc’s is longer"}]],"alt":{"vi":"Bảng lập luận của Phúc: Ý 1 Hai dây bằng nhau; Ý 2 5 hơn 3 nên 1/5 hơn; Ý 3 Dây Phúc dài hơn.","en":"Phuc’s table: Point 1 Equal ribbons; Point 2 5 over 3 so 1/5 longer; Point 3 Phuc’s is longer."}}),
        q("fr-compare-tt10", "m3-fractions", 2,
          {"vi":"Bác thợ cưa một thanh gỗ thành 3 đoạn bằng nhau. Nếu cưa thanh gỗ giống hệt thế thành 6 đoạn bằng nhau, mỗi đoạn đổi thế nào?","en":"A carpenter saws a wooden bar into 3 equal pieces. If an identical bar is sawn into 6 equal pieces, how does each piece change?"},
          {"vi":"Ngắn đi một nửa (giảm đi 2 lần)","en":"Becomes half as long (2 times shorter)"},
          [{"vi":"Dài gấp đôi so với trước","en":"Becomes twice as long as before","loi":{"vi":"Cách này thấy số đoạn gấp đôi nên đoán độ dài gấp đôi; cưa nhỏ ra thêm thì mỗi đoạn dài hay ngắn?","en":"This doubles the length when parts double; cutting further makes pieces longer or shorter?"}},
            {"vi":"Ngắn đi đúng 3 cm so với trước","en":"Becomes shorter by exactly 3 cm","loi":{"vi":"Cách này lấy 6 − 3 làm số xăng-ti-mét; đề có cho biết thanh gỗ dài mấy xăng-ti-mét không?","en":"This uses 6 − 3 as centimetres; did the problem give the bar’s length in cm?"}},
            {"vi":"Độ dài mỗi đoạn vẫn giữ nguyên","en":"Each piece keeps the same length","loi":{"vi":"Cách này giữ nguyên độ dài; nếu mỗi đoạn không đổi thì 6 đoạn có vừa một thanh gỗ cũ không?","en":"This keeps pieces unchanged; could 6 unchanged pieces fit inside the same single bar?"}}],
          {"vi":"Số phần bằng nhau tăng gấp đôi (từ 3 lên 6) nên mỗi đoạn gỗ bị chia đôi, tức là ngắn đi một nửa (1/6 bằng nửa 1/3).","en":"Doubling the equal parts from 3 to 6 halves every piece (1/6 is half of 1/3)."}),
        q("fr-of-tt9", "m3-fractions", 2,
          {"vi":"Thùng có 42 quyển vở, trường tặng 1/6 số vở đó. Bạn Ngân tính số vở tặng và số vở còn lại theo sơ đồ. Con kiểm tra lại, thấy thế nào?","en":"A box holds 42 notebooks and the school gives away 1/6 of them. Ngan computes given away and remaining notebooks as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 1, vì tìm 1/6 phải chia cho 6 chứ không trừ","en":"Wrong at step 1, because finding 1/6 means dividing by 6"},
          [{"vi":"Sai bước 2, vì phải lấy 42 + 36 để ra số còn lại","en":"Wrong at step 2, because remaining needs 42 + 36","loi":{"vi":"Cách này cộng thêm vào tổng ban đầu; tặng đi rồi thì số vở còn lại nhiều hơn hay ít hơn 42?","en":"This adds to the total; after giving some away, are there more or fewer than 42 left?"}},
            {"vi":"Sai bước 3, vì số vở tặng phải là 6 quyển","en":"Wrong at step 3, because 6 notebooks were given away","loi":{"vi":"Cách này đổi kết luận lấy số 6; con thử nhân 6 × 6 xem có bằng 42 không nhé.","en":"This swaps in 6 as the answer; try checking whether 6 × 6 equals 42."}},
            {"vi":"Đúng hết, vì 36 + 6 bằng 42","en":"All correct, because 36 + 6 equals 42","loi":{"vi":"Cách này chỉ kiểm tra tổng hai phần; 36 quyển có phải là một trong 6 phần đều của 42 không?","en":"This only checks the sum; is 36 one of 6 equal parts of 42?"}}],
          {"vi":"Muốn tìm 1/6 của 42 phải chia 42 : 6 = 7 quyển, không phải trừ 42 − 6. Vậy Ngân nhầm ngay từ Bước 1.","en":"Finding 1/6 of 42 requires 42 : 6 = 7 notebooks, not 42 − 6. So Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"Tặng: 42 − 6 = 36 quyển","en":"Given: 42 − 6 = 36"},{"vi":"Còn: 42 − 36 = 6 quyển","en":"Left: 42 − 36 = 6"},{"vi":"Kết luận: tặng 36 quyển","en":"Result: 36 given away"}],"alt":{"vi":"Sơ đồ 3 bước của Ngân: Tặng 42 − 6 = 36 quyển; Còn lại 42 − 36 = 6 quyển; Kết luận tặng 36 quyển.","en":"Ngan’s 3-step flow: Given 42 − 6 = 36; Left 42 − 36 = 6; Result 36 given away."}}),
        q("fr-of-tt10", "m3-fractions", 0,
          {"vi":"Một khay có 30 quả trứng, mẹ lấy 1/6 số trứng làm bánh. Nếu đổi sang lấy 1/5 số trứng của khay đó, số trứng lấy ra đổi thế nào?","en":"A tray holds 30 eggs and Mum uses 1/6 of them. If she uses 1/5 of the tray instead, how does the number of eggs used change?"},
          {"vi":"Tăng thêm 1 quả trứng","en":"Increases by 1 egg"},
          [{"vi":"Giảm đi 1 quả trứng","en":"Decreases by 1 egg","loi":{"vi":"Cách này nghĩ 5 bé hơn 6 nên 1/5 ít hơn 1/6; cùng 30 quả thì chia 5 phần hay 6 phần nhiều hơn?","en":"This assumes 1/5 is less than 1/6; is one of 5 equal shares larger or smaller than one of 6?"}},
            {"vi":"Tăng thêm 5 quả trứng","en":"Increases by 5 eggs","loi":{"vi":"Số này nhầm với số trứng lấy lúc đầu; con thử tính riêng 1/5 và 1/6 của 30 rồi trừ nhau.","en":"This confuses the change with the starting eggs; find 1/5 and 1/6 of 30 and subtract."}},
            {"vi":"Giảm đi 2 quả trứng","en":"Decreases by 2 eggs","loi":{"vi":"Cách này đoán ngược chiều giảm; 1/5 của 30 là mấy quả, còn 1/6 của 30 là mấy quả?","en":"This guesses a decrease; how many eggs are 1/5 of 30 versus 1/6 of 30?"}}],
          {"vi":"Lúc đầu lấy 30 : 6 = 5 quả; khi đổi sang 1/5 thì lấy 30 : 5 = 6 quả. Vậy tăng thêm 6 − 5 = 1 quả trứng.","en":"Initially 30 : 6 = 5 eggs; switching to 1/5 gives 30 : 5 = 6 eggs, an increase of 1 egg."}),
        q("mo-count-tt9", "m3-money", 3,
          {"vi":"Bảng ghi số tờ tiền trong ví Linh. Linh nhẩm: 2 tờ 20 000 là 40 000; 3 tờ 5 000 là 10 000; cộng 2 000 thành 52 000 đồng. Bài làm này đúng hay sai ở đâu?","en":"The table shows notes in Linh’s wallet. Linh counts: two 20 000 make 40 000; three 5 000 make 10 000; plus 2 000 makes 52 000 dong. Is this right, or where does it go wrong?"},
          {"vi":"Sai ở nhóm tờ 5 000 đồng, 3 tờ phải là 15 000","en":"Wrong at the 5 000 notes, 3 notes make 15 000"},
          [{"vi":"Sai ở nhóm tờ 20 000 đồng, 2 tờ phải là 22 000","en":"Wrong at the 20 000 notes, 2 notes make 22 000","loi":{"vi":"Cách này cộng thêm 2 000 vào 20 000; con thử nhẩm 20 nghìn cộng thêm 20 nghìn xem.","en":"This adds 2 000 to 20 000; try adding 20 thousand plus another 20 thousand."}},
            {"vi":"Sai ở bước cộng cuối, tổng phải là 62 000","en":"Wrong at the last sum, the total is 62 000","loi":{"vi":"Cách này cộng nhầm hàng chục nghìn; 4 chục nghìn cộng 1 chục nghìn là mấy chục nghìn?","en":"This misadds the ten-thousands; what is 4 ten-thousands plus 1 ten-thousand?"}},
            {"vi":"Đúng hết, không nhóm tiền nào sai","en":"All correct, no group is wrong","loi":{"vi":"Cách này tin theo kết quả nhẩm; con thử đếm từng tờ 5 000 một: 5 000, 10 000, rồi mấy nữa?","en":"This accepts the mental total; try skip-counting three 5 000 notes one by one."}}],
          {"vi":"Ba tờ 5 000 đồng có giá trị 5 000 × 3 = 15 000 đồng (không phải 10 000 đồng). Tổng đúng trong ví là 57 000 đồng.","en":"Three 5 000 dong notes total 5 000 × 3 = 15 000 dong, not 10 000. The true wallet total is 57 000 dong."},
          {"loai":"bang","cot":[{"vi":"Loại tờ tiền","en":"Bill value"},{"vi":"Số tờ","en":"Count"}],"hang":[[{"vi":"20 000 đồng","en":"20 000 dong"},{"vi":"2 tờ","en":"2 notes"}],[{"vi":"5 000 đồng","en":"5 000 dong"},{"vi":"3 tờ","en":"3 notes"}],[{"vi":"2 000 đồng","en":"2 000 dong"},{"vi":"1 tờ","en":"1 note"}]],"alt":{"vi":"Bảng tiền trong ví Linh: 2 tờ 20 000 đồng, 3 tờ 5 000 đồng, 1 tờ 2 000 đồng.","en":"Table of Linh’s wallet: 2 notes of 20 000 dong, 3 of 5 000 dong, 1 of 2 000 dong."}}),
        q("mo-count-tt10", "m3-money", 1,
          {"vi":"An có 2 tờ 20 000 đồng và 1 tờ 10 000 đồng. Nếu An đổi 1 tờ 20 000 đồng lấy 4 tờ 5 000 đồng, điều gì đổi, điều gì không?","en":"An has two 20 000 dong notes and one 10 000 dong note. If An swaps one 20 000 note for four 5 000 notes, what changes and what stays the same?"},
          {"vi":"Số tờ thêm 3, tổng tiền giữ nguyên","en":"3 more notes, same total"},
          [{"vi":"Số tờ thêm 4, tổng tiền giữ nguyên","en":"4 more notes, same total","loi":{"vi":"Cách này chỉ đếm số tờ nhận về. Con thử đếm hết số tờ trước và sau khi đổi.","en":"This only counts the notes An gets. Try counting all the notes before and after."}},
            {"vi":"Số tờ thêm 3, tổng tiền nhiều hơn","en":"3 more notes, bigger total","loi":{"vi":"Cách này nghĩ nhiều tờ hơn là nhiều tiền hơn. Con thử cộng giá trị 4 tờ 5 000 đồng.","en":"This thinks more notes mean more money. Try adding up four 5 000 notes."}},
            {"vi":"Số tờ giữ nguyên, tổng tiền ít đi","en":"Same number of notes, smaller total","loi":{"vi":"Cách này so tờ 5 000 với tờ 20 000. Con xem An nhận về mấy tờ 5 000.","en":"This compares one 5 000 note with one 20 000 note. How many 5 000 notes does An get?"}}],
          {"vi":"Lúc đầu có 3 tờ. An đưa đi 1 tờ, nhận về 4 tờ nên có 6 tờ, thêm 3 tờ. Vì 5 000 × 4 = 20 000 nên tổng tiền vẫn là 50 000 đồng.","en":"An starts with 3 notes, gives 1 and gets 4, so there are 6 notes, 3 more. Since 5 000 × 4 = 20 000, the total is still 50 000 dong."}),
        q("mo-change-tt9", "m3-money", 1,
          {"vi":"Minh mua quyển vở giá 12 000 đồng và cái thước giá 6 000 đồng, rồi đưa cô bán hàng 1 tờ 50 000 đồng. Minh tính tiền trả lại theo sơ đồ. Con đồng ý với nhận xét nào?","en":"Minh buys a 12 000 dong notebook and a 6 000 dong ruler, paying with a 50 000 dong note. Minh finds the change as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì trừ 50 000 − 18 000 quên trả nhớ","en":"Wrong at step 3, because 50 000 − 18 000 forgot to borrow"},
          [{"vi":"Sai bước 1, vì 12 000 + 6 000 phải bằng 16 000 đồng","en":"Wrong at step 1, because 12 000 + 6 000 should be 16 000 dong","loi":{"vi":"Cách này cộng nhầm 2 + 6; con thử đếm thêm 6 nghìn từ 12 nghìn xem ra bao nhiêu.","en":"This misadds 2 + 6; try counting on 6 thousand starting from 12 thousand."}},
            {"vi":"Sai bước 2, vì phải lấy 50 000 cộng 18 000","en":"Wrong at step 2, because you need 50 000 + 18 000","loi":{"vi":"Cách này làm tiền trả lại nhiều hơn tờ tiền đưa ra; mua hàng xong tiền còn lại ít đi hay nhiều lên?","en":"This makes change larger than the note paid; after buying items, should money left be less or more?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này chưa thử lại bằng phép cộng; con thử cộng 42 000 với 18 000 xem có đúng 50 000 không.","en":"This skips checking by addition; try adding 42 000 and 18 000 to see if you get 50 000."}}],
          {"vi":"Bước 1 và Bước 2 đều đúng, nhưng 50 000 − 18 000 = 32 000 đồng (vì 32 000 + 18 000 = 50 000), không phải 42 000 đồng.","en":"Steps 1 and 2 are right, but 50 000 − 18 000 = 32 000 dong (since 32 000 + 18 000 = 50 000), not 42 000."},
          {"loai":"day","o":[{"vi":"Tiền hàng: 18 000 đồng","en":"Total cost: 18 000 dong"},{"vi":"Trả lại: 50 000 − 18 000","en":"Change: 50 000 − 18 000"},{"vi":"Kết quả: 42 000 đồng","en":"Result: 42 000 dong"}],"alt":{"vi":"Sơ đồ 3 bước của Minh: Tiền hàng 18 000 đồng; Trả lại 50 000 − 18 000; Kết quả 42 000 đồng.","en":"Minh’s 3-step flow: Total cost 18 000 dong; Change 50 000 − 18 000; Result 42 000 dong."}}),
        q("mo-change-tt10", "m3-money", 3,
          {"vi":"Huy mua chiếc xe đồ chơi giá 38 000 đồng và đưa 1 tờ 50 000 đồng. Nếu Huy mua thêm cục tẩy giá 4 000 đồng mà vẫn đưa tờ đó, tiền trả lại đổi thế nào?","en":"Huy buys a 38 000 dong toy car and pays with 50 000 dong. If Huy adds a 4 000 dong rubber using the same note, how does the change change?"},
          {"vi":"Giảm đi đúng 4 000 đồng","en":"Decreases by exactly 4 000 dong"},
          [{"vi":"Tăng thêm đúng 4 000 đồng","en":"Increases by exactly 4 000 dong","loi":{"vi":"Cách này nghĩ mua thêm đồ thì được trả lại nhiều hơn; tiền hàng tăng lên thì tiền thừa ra sao?","en":"This thinks buying more gives more change; when the total cost rises, what happens to leftover money?"}},
            {"vi":"Vẫn giữ nguyên là 12 000 đồng","en":"Stays the same at 12 000 dong","loi":{"vi":"Cách này quên tính thêm giá cục tẩy vào tổng tiền mua; con thử trừ lại từ 50 000 đồng nhé.","en":"This forgets to add the rubber to the total; try subtracting the new total from 50 000 dong."}},
            {"vi":"Giảm xuống còn đúng 4 000 đồng","en":"Drops down to exactly 4 000 dong","loi":{"vi":"Số này nhầm tiền trả lại với giá cục tẩy; con thử lấy tiền trả lại lúc đầu trừ đi 4 000 đồng.","en":"This confuses the change with the rubber’s price; try subtracting 4 000 from the original change."}}],
          {"vi":"Lúc đầu tiền trả lại là 50 000 − 38 000 = 12 000 đồng. Mua thêm món 4 000 đồng nên tiền trả lại giảm đi 4 000 đồng (còn 8 000 đồng).","en":"Initial change is 50 000 − 38 000 = 12 000 dong. Adding a 4 000 dong item lowers the change by 4 000 dong (to 8 000 dong)."})
      ]
    },
    {
      id: "toan3-tl-chu-vi-trung-diem", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: chu vi, diện tích và trung điểm","en":"Maths 3 · Spot the slip, try a change: perimeter, area and midpoints"}, goal: GOAL,
      levels: [
        lv("pa-peri", "Chu vi hình chữ nhật, hình vuông", "Perimeter of rectangles and squares"),
        lv("pa-area", "Diện tích hình chữ nhật", "Area of a rectangle"),
        lv("pa-which", "Khi nào tính chu vi, khi nào tính diện tích", "When to find the perimeter and when the area"),
        lv("mp-between", "Ba điểm thẳng hàng, điểm ở giữa hai điểm", "Collinear points and a point between two points"),
        lv("mp-mid", "Tìm trung điểm bằng đo và gấp", "Finding a midpoint by measuring and folding")
      ],
      questions: [
        q("pa-peri-tt9", "m3-perimeter-area", 0,
          {"vi":"Một mảnh vườn hình chữ nhật dài 14 m và rộng 9 m. Bạn Hà tính chu vi mảnh vườn theo sơ đồ. Con kiểm tra lại, thấy thế nào?","en":"A rectangular garden is 14 m long and 9 m wide. Ha finds its perimeter as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì chu vi hình chữ nhật chỉ nhân với 2","en":"Wrong at step 2, because a rectangle’s perimeter multiplies by 2"},
          [{"vi":"Sai bước 1, vì muốn tính chu vi phải nhân 14 × 9","en":"Wrong at step 1, because perimeter requires multiplying 14 × 9","loi":{"vi":"Cách này tính phần mặt bên trong thay vì đường viền; con thử đi quanh bốn cạnh xem.","en":"This finds the inside surface instead of the border; try tracing all four sides."}},
            {"vi":"Sai bước 3, vì 23 × 4 phải bằng 82 m","en":"Wrong at step 3, because 23 × 4 should equal 82 m","loi":{"vi":"Cách này quên cộng phần nhớ khi nhân; con thử nhẩm 20 × 4 và 3 × 4 nhé.","en":"This forgets the carry in multiplication; try finding 20 × 4 and 3 × 4 separately."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Con thử cộng lần lượt độ dài bốn cạnh xem.","en":"This trusts the diagram. Try adding the four sides one by one."}}],
          {"vi":"Hình chữ nhật gồm 2 chiều dài và 2 chiều rộng nên chu vi là (14 + 9) × 2 = 46 m, không nhân với 4.","en":"A rectangle has 2 lengths and 2 widths, so perimeter is (14 + 9) × 2 = 46 m, not times 4."},
          {"loai":"day","o":[{"vi":"Dài + rộng = 23 m","en":"Length + width = 23 m"},{"vi":"Chu vi: 23 × 4 = 92","en":"Perimeter: 23 × 4 = 92"},{"vi":"Kết luận: chu vi 92 m","en":"Result: perimeter 92 m"}],"alt":{"vi":"Sơ đồ 3 bước của Hà: Dài + rộng = 23 m; Chu vi 23 × 4 = 92; Kết luận chu vi 92 m.","en":"Ha’s 3-step flow: Length + width = 23 m; Perimeter 23 × 4 = 92; Result perimeter 92 m."}}),
        q("pa-peri-tt10", "m3-perimeter-area", 2,
          {"vi":"Tấm bìa hình chữ nhật trên lưới ô vuông 1 cm bị cắt bỏ 1 ô vuông ở góc trên bên phải. Chu vi tấm bìa đổi thế nào?","en":"One 1 cm corner square at the top right is cut off the rectangular card on the grid. How does its perimeter change?"},
          {"vi":"Vẫn giữ nguyên là 18 cm như lúc đầu","en":"Stays the same at 18 cm as before"},
          [{"vi":"Giảm đi đúng 2 cm so với lúc đầu","en":"Decreases by exactly 2 cm from before","loi":{"vi":"Cách này chỉ thấy hai đoạn viền cũ mất đi; con vẽ góc bị cắt xem có thêm cạnh mới không.","en":"This only sees two old border edges removed; draw the cutout to see if new edges appear."}},
            {"vi":"Giảm đi đúng 4 cm so với lúc đầu","en":"Decreases by exactly 4 cm from before","loi":{"vi":"Cách này lấy chu vi cả ô vuông nhỏ trừ đi; ô góc chỉ có mấy cạnh nằm ở viền ngoài?","en":"This subtracts the whole small square’s perimeter; how many of its sides were on the outside?"}},
            {"vi":"Tăng thêm đúng 2 cm so với lúc đầu","en":"Increases by exactly 2 cm from before","loi":{"vi":"Cách này cộng thêm hai cạnh mới mà quên hai cạnh cũ đã cắt bỏ; con đếm từng đoạn viền nhé.","en":"This adds the two new edges without removing the two cut ones; count every border edge."}}],
          {"vi":"Cắt 1 ô ở góc làm mất 2 đoạn viền 1 cm nhưng lại xuất hiện 2 đoạn viền mới 1 cm bên trong, nên chu vi vẫn là 18 cm.","en":"Cutting 1 corner square removes two 1 cm border edges but creates two new 1 cm inner edges, so perimeter stays 18 cm."},
          {"loai":"luoi","dong":["######","######","######"],"alt":{"vi":"Lưới ô vuông 1 cm vẽ hình chữ nhật kích thước 6 ô ngang và 3 ô dọc.","en":"A 1 cm grid showing a rectangle 6 squares wide and 3 squares tall."}}),
        q("pa-area-tt9", "m3-perimeter-area", 2,
          {"vi":"Một con tem hình chữ nhật dài 7 cm và rộng 4 cm. Bạn Nam tính diện tích con tem theo sơ đồ. Nhận xét nào đúng?","en":"A rectangular stamp is 7 cm long and 4 cm wide. Nam finds its area as shown. Which comment is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 2, vì phải lấy (7 + 4) × 2","en":"Wrong at step 2, because you need (7 + 4) × 2","loi":{"vi":"Cách này tính đường viền quanh tem; con thử vẽ lưới 4 hàng mỗi hàng 7 ô vuông nhé.","en":"This finds the border around the stamp; try drawing 4 rows of 7 unit squares."}},
            {"vi":"Sai bước 3, vì đơn vị diện tích phải là cm","en":"Wrong at step 3, because the area unit should be cm","loi":{"vi":"Cách này dùng đơn vị đo độ dài cho bề mặt; diện tích đo bằng từng ô vuông cạnh 1 cm.","en":"This uses a length unit for surface; area is measured in 1 cm by 1 cm squares."}},
            {"vi":"Sai bước 2, vì phải lấy 7 + 4 = 11","en":"Wrong at step 2, because you should add 7 + 4 = 11","loi":{"vi":"Cách này chỉ cộng hai cạnh kề nhau; muốn đếm hết 4 hàng 7 ô vuông thì làm sao?","en":"This only adds two adjacent sides; how do you count all squares in 4 rows of 7?"}}],
          {"vi":"Hai cạnh đã cùng đơn vị cm, diện tích hình chữ nhật bằng 7 × 4 = 28 cm². Nam làm đúng cả ba bước.","en":"Both sides are in cm, and the rectangle’s area is 7 × 4 = 28 cm². Nam got all three steps right."},
          {"loai":"day","o":[{"vi":"Kiểm tra: đã cùng đơn vị cm","en":"Check: both sides in cm"},{"vi":"Diện tích: 7 × 4 = 28","en":"Area: 7 × 4 = 28"},{"vi":"Kết luận: 28 cm²","en":"Result: 28 cm²"}],"alt":{"vi":"Sơ đồ 3 bước của Nam: đã cùng đơn vị cm; Diện tích 7 × 4 = 28; Kết luận 28 cm².","en":"Nam’s 3-step flow: both sides in cm; Area 7 × 4 = 28; Result 28 cm²."}}),
        q("pa-area-tt10", "m3-perimeter-area", 0,
          {"vi":"Hình chữ nhật trên lưới ô vuông 1 cm có chiều dài 5 cm và chiều rộng 4 cm. Nếu bớt đi 1 cột ngoài cùng bên phải, diện tích đổi thế nào?","en":"The rectangle on the 1 cm grid is 5 cm long and 4 cm wide. If the rightmost column is removed, how does its area change?"},
          {"vi":"Giảm đi đúng 4 cm²","en":"Decreases by exactly 4 cm²"},
          [{"vi":"Giảm đi đúng 5 cm²","en":"Decreases by exactly 5 cm²","loi":{"vi":"Số này đếm số ô của một hàng ngang; con đếm xem một cột dọc có mấy ô vuông nhé.","en":"This counts squares in a horizontal row; count how many squares are in one vertical column."}},
            {"vi":"Giảm đi đúng 1 cm²","en":"Decreases by exactly 1 cm²","loi":{"vi":"Số này mới tính 1 ô lẻ thay vì cả cột; một cột dọc kéo dài qua tất cả mấy hàng?","en":"This counts just 1 square instead of the whole column; how many rows tall is one column?"}},
            {"vi":"Giảm đi đúng một nửa diện tích","en":"Decreases by exactly half the area","loi":{"vi":"Cách này nghĩ bớt 1 cột là mất nửa hình; hình ban đầu có tất cả mấy cột?","en":"This assumes removing 1 column halves the shape; how many columns did the shape start with?"}}],
          {"vi":"Mỗi cột dọc gồm 4 ô vuông 1 cm². Bớt 1 cột thì diện tích giảm 4 cm² (từ 20 cm² xuống còn 16 cm²).","en":"Each vertical column has 4 unit squares. Removing 1 column reduces area by 4 cm² (from 20 cm² to 16 cm²)."},
          {"loai":"luoi","dong":["#####","#####","#####","#####"],"alt":{"vi":"Lưới ô vuông 1 cm vẽ hình chữ nhật 5 ô ngang và 4 ô dọc.","en":"A 1 cm grid showing a rectangle 5 squares wide and 4 squares tall."}}),
        q("pa-which-tt9", "m3-perimeter-area", 3,
          {"vi":"Bạn Hoa lập bảng chọn tính chu vi hay diện tích cho ba việc ở lớp. Bài làm này đúng hay sai ở đâu?","en":"Hoa made a table choosing what to measure for three classroom jobs. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 2, vì đóng viền khung tranh cần tính chu vi","en":"Wrong in row 2, because framing a picture requires perimeter"},
          [{"vi":"Sai dòng 1, vì lát gạch nền lớp cần tính chu vi","en":"Wrong in row 1, because tiling the floor requires perimeter","loi":{"vi":"Cách này chỉ tính phần mép tường; khi lát gạch thì gạch phủ kín chỗ nào của căn phòng?","en":"This only measures along the walls; when tiling, where do the floor tiles cover?"}},
            {"vi":"Sai dòng 3, vì dán giấy mặt bàn cần tính chu vi","en":"Wrong in row 3, because covering a desk requires perimeter","loi":{"vi":"Cách này nghĩ giấy chỉ dán quanh mép bàn; con thử nghĩ tờ giấy phủ toàn bộ phần nào nhé.","en":"This thinks paper only goes around the rim; think about what the sheet covers completely."}},
            {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con lấy ngón tay chỉ thử: việc nào phủ kín mặt, việc nào chạy quanh mép?","en":"This reads too fast. Point with your finger: which jobs cover a surface, and which go round an edge?"}}],
          {"vi":"Lát gạch và dán giấy phủ kín bề mặt nên tính diện tích; đóng viền khung tranh chỉ chạy quanh bốn cạnh nên phải tính chu vi.","en":"Tiling and covering fill surfaces (area), while a picture frame goes around the four edges (perimeter)."},
          {"loai":"bang","cot":[{"vi":"Công việc","en":"Task"},{"vi":"Hoa chọn","en":"Hoa’s choice"}],"hang":[[{"vi":"Lát gạch nền lớp","en":"Tile the floor"},{"vi":"Tính diện tích","en":"Find area"}],[{"vi":"Viền khung tranh","en":"Frame a picture"},{"vi":"Tính diện tích","en":"Find area"}],[{"vi":"Dán giấy mặt bàn","en":"Cover a desk"},{"vi":"Tính diện tích","en":"Find area"}]],"alt":{"vi":"Bảng 3 việc Hoa đều chọn Tính diện tích: Lát gạch nền lớp, Đóng viền khung tranh, Dán giấy mặt bàn.","en":"Table where Hoa chose Find area for all 3 tasks: Tile floor, Frame picture, Cover desk."}}),
        q("pa-which-tt10", "m3-perimeter-area", 1,
          {"vi":"Một bãi cỏ hình chữ nhật dài 8 m, rộng 4 m, có hàng rào chạy quanh mép. Nếu tăng chiều rộng thêm 1 m, hàng rào và phần cỏ đổi thế nào?","en":"A rectangular lawn is 8 m long and 4 m wide, with a fence around its edge. If it becomes 1 m wider, how do the fence and the grass change?"},
          {"vi":"Hàng rào dài thêm 2 m, phần cỏ tăng thêm 8 m²","en":"Fence grows by 2 m, grass area grows by 8 m²"},
          [{"vi":"Hàng rào dài thêm 1 m, phần cỏ tăng thêm 1 m²","en":"Fence grows by 1 m, grass area grows by 1 m²","loi":{"vi":"Cách này nghĩ rộng tăng 1 m thì cả hai đều tăng 1; con thử tính lại trước và sau nhé.","en":"This assumes +1 m width adds 1 to both; try computing both values before and after."}},
            {"vi":"Hàng rào dài thêm 2 m, phần cỏ tăng thêm 4 m²","en":"Fence grows by 2 m, grass area grows by 4 m²","loi":{"vi":"Số phần cỏ này lấy 1 nhân với chiều rộng cũ; dải đất mới thêm chạy dọc theo cạnh nào?","en":"This grass figure multiplies 1 by the old width; which side does the new strip run along?"}},
            {"vi":"Hàng rào dài thêm 4 m, phần cỏ tăng thêm 8 m²","en":"Fence grows by 4 m, grass area grows by 8 m²","loi":{"vi":"Số hàng rào này tăng cả bốn cạnh; ở đây chỉ có mấy cạnh chiều rộng dài thêm 1 m?","en":"This fence figure lengthens all four sides; how many width sides actually grow by 1 m?"}}],
          {"vi":"Trước: chu vi 24 m, diện tích 32 m². Sau khi rộng thành 5 m: chu vi 26 m (tăng 2 m), diện tích 40 m² (tăng 8 m²).","en":"Before: perimeter 24 m, area 32 m². At width 5 m: perimeter 26 m (+2 m), area 40 m² (+8 m²)."}),
        q("mp-between-tt9", "m3-midpoint", 1,
          {"vi":"Ba điểm A, B, C nằm trên một đường thẳng, biết AB = 9 m, BC = 7 m và AC = 16 m. Bạn Chi ghi ba nhận xét vào bảng. Con kiểm tra lại, thấy thế nào?","en":"Points A, B, C lie on a straight line with AB = 9 m, BC = 7 m, and AC = 16 m. Chi wrote three statements in a table. Check it again. What do you find?"},
          {"vi":"Sai dòng 2, vì điểm B mới ở giữa","en":"Wrong in row 2, because B is the one in between"},
          [{"vi":"Sai dòng 1, vì ba điểm khác khoảng cách không thể thẳng hàng","en":"Wrong in row 1, because unequal distances cannot lie on one line","loi":{"vi":"Cách này nhầm thẳng hàng với cách đều nhau; ba cây trên một hàng thẳng có bắt buộc cách đều không?","en":"This confuses being in a straight line with equal spacing; must three collinear trees be equally spaced?"}},
            {"vi":"Sai dòng 3, vì AB dài hơn AC","en":"Wrong in row 3, because AB is longer than AC","loi":{"vi":"Cách này so ngược hai số đo. Con đặt 9 m và 16 m lên cùng một thước xem.","en":"This compares the two lengths the wrong way round. Picture 9 m and 16 m on one ruler."}},
            {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này chưa vẽ thử vị trí ba điểm; nếu C ở giữa A và B thì đoạn nào phải dài nhất?","en":"This skips sketching the three points; if C were between A and B, which segment would be longest?"}}],
          {"vi":"Vì 9 + 7 = 16 nên AB + BC = AC. Đoạn AC dài nhất nên A và C ở hai đầu, còn điểm B nằm ở giữa A và C.","en":"Since 9 + 7 = 16, AB + BC = AC. AC is the longest segment, so A and C are the ends and B is between them."},
          {"loai":"bang","cot":[{"vi":"Nhận xét của Chi","en":"Chi’s statement"},{"vi":"Chi ghi","en":"Chi wrote"}],"hang":[[{"vi":"A, B, C thẳng hàng","en":"A, B, C are collinear"},{"vi":"Đúng","en":"True"}],[{"vi":"C ở giữa A, B","en":"C is between A and B"},{"vi":"Đúng","en":"True"}],[{"vi":"Đoạn AC dài hơn AB","en":"AC is longer than AB"},{"vi":"Đúng","en":"True"}]],"alt":{"vi":"Bảng nhận xét của Chi: A, B, C thẳng hàng (Đúng); Điểm C ở giữa A và B (Đúng); Đoạn AC dài hơn AB (Đúng).","en":"Chi’s table: A, B, C collinear (True); C between A and B (True); AC longer than AB (True)."}}),
        q("mp-between-tt10", "m3-midpoint", 3,
          {"vi":"Trên hàng thẳng có ba cây theo thứ tự: Phượng, Bàng, Xoài. Phượng cách Bàng 11 m, Bàng cách Xoài 13 m. Nếu dời cây Xoài ra xa thêm 5 m theo hàng đó, khoảng cách Phượng đến Xoài đổi thế nào?","en":"Three trees stand in order on a line: Flamboyant, Banyan, Mango. Flamboyant to Banyan is 11 m, Banyan to Mango is 13 m. If Mango moves 5 m farther along the line, how does Flamboyant to Mango change?"},
          {"vi":"Tăng thêm 5 m, từ 24 m lên 29 m","en":"Increases by 5 m, from 24 m to 29 m"},
          [{"vi":"Giảm đi 5 m, từ 24 m xuống còn 19 m","en":"Decreases by 5 m, from 24 m down to 19 m","loi":{"vi":"Cách này tính như dời cây Xoài lại gần; dời ra xa thêm 5 m thì hai đầu cách nhau xa hơn hay gần hơn?","en":"This acts as if Mango moved closer; moving farther away makes the distance longer or shorter?"}},
            {"vi":"Tăng thêm 10 m, từ 24 m lên 34 m","en":"Increases by 10 m, from 24 m to 34 m","loi":{"vi":"Cách này cộng hai lần 5 m; chỉ có một cây ở đầu hàng dịch chuyển mấy mét?","en":"This adds 5 m twice; how many metres did the single end tree move?"}},
            {"vi":"Vẫn giữ nguyên là 24 m vì cây Bàng không đổi chỗ","en":"Stays 24 m because the Banyan tree did not move","loi":{"vi":"Cách này quên đoạn từ Bàng đến Xoài vừa dài thêm; con thử vẽ sơ đồ ba điểm trước và sau khi dời nhé.","en":"This forgets Banyan to Mango grew longer; sketch the three trees before and after moving."}}],
          {"vi":"Ban đầu Phượng cách Xoài 11 + 13 = 24 m. Dời cây Xoài ra xa thêm 5 m theo đúng hàng thẳng thì khoảng cách tăng thêm 5 m thành 29 m.","en":"Initially the distance is 11 + 13 = 24 m. Moving Mango 5 m farther along the line increases it by 5 m to 29 m."}),
        q("mp-mid-tt9", "m3-midpoint", 0,
          {"vi":"Đoạn thẳng PQ dài 26 cm. Điểm M nằm trên đoạn PQ sao cho PM = 14 cm. Bạn Khoa xét xem M có là trung điểm PQ không theo sơ đồ. Nhận xét nào đúng?","en":"Segment PQ is 26 cm long. Point M lies on PQ with PM = 14 cm. Khoa checks if M is the midpoint as shown. Which comment is right?"},
          {"vi":"Sai bước 2, vì PM = 14 cm khác MQ = 12 cm","en":"Wrong at step 2, because PM = 14 cm differs from MQ = 12 cm"},
          [{"vi":"Sai bước 1, vì 26 − 14 phải bằng 14 cm","en":"Wrong at step 1, because 26 − 14 should equal 14 cm","loi":{"vi":"Cách này ép hai đoạn bằng nhau; con thử cộng 14 + 14 xem có bằng 26 không nhé.","en":"This forces both parts to be equal; check if 14 + 14 equals 26."}},
            {"vi":"Sai bước 1, vì tìm MQ phải lấy 26 + 14 = 40 cm","en":"Wrong at step 1, because finding MQ requires 26 + 14 = 40 cm","loi":{"vi":"Cách này làm một phần dài hơn cả đoạn PQ; M nằm trên đoạn PQ nên MQ dài hơn hay ngắn hơn PQ?","en":"This makes a part longer than all of PQ; since M is on PQ, is MQ shorter or longer than PQ?"}},
            {"vi":"Đúng hết, cứ nằm giữa P và Q là trung điểm","en":"All correct, any point between P and Q is the midpoint","loi":{"vi":"Cách này bỏ qua điều kiện chia đôi bằng nhau; muốn là trung điểm thì PM và MQ phải thế nào?","en":"This skips the equal-halves rule; for a midpoint, how must PM and MQ compare?"}}],
          {"vi":"Khoa tính đúng MQ = 12 cm, nhưng trung điểm phải vừa ở giữa vừa chia đoạn thẳng thành hai phần bằng nhau. Vì 14 cm khác 12 cm nên M không phải trung điểm.","en":"Khoa found MQ = 12 cm right, but a midpoint must split the segment equally. Since 14 cm ≠ 12 cm, M is not the midpoint."},
          {"loai":"day","o":[{"vi":"Đoạn MQ: 26 − 14 = 12","en":"Segment MQ: 26 − 14 = 12"},{"vi":"M ở giữa nên là trung điểm","en":"M is between, so midpoint"},{"vi":"Kết luận: M là trung điểm","en":"Result: M is midpoint"}],"alt":{"vi":"Sơ đồ 3 bước của Khoa: MQ = 26 − 14 = 12; M ở giữa nên là trung điểm; Kết luận M là trung điểm.","en":"Khoa’s 3-step flow: MQ = 26 − 14 = 12; M is between so midpoint; Result M is midpoint."}}),
        q("mp-mid-tt10", "m3-midpoint", 2,
          {"vi":"Thanh gỗ đặt trên thước từ vạch 2 cm đến vạch 8 cm như hình. Nếu đẩy cả thanh gỗ dịch sang phải đúng 2 cm (từ vạch 4 cm đến 10 cm), vạch trung điểm của thanh gỗ đổi thế nào?","en":"A wooden strip sits from 2 cm to 8 cm on the ruler. If the strip slides 2 cm right (to 4 cm–10 cm), how does its midpoint mark change?"},
          {"vi":"Dịch sang phải 2 cm, từ vạch 5 cm sang vạch 7 cm","en":"Shifts 2 cm right, from 5 cm to 7 cm"},
          [{"vi":"Vẫn đứng yên ở vạch 5 cm vì thanh gỗ không dài ra","en":"Stays at 5 cm since the strip’s length did not change","loi":{"vi":"Cách này nghĩ độ dài không đổi thì vị trí cũng không đổi; cả thanh gỗ đang trượt sang phải mà.","en":"This thinks fixed length means fixed position; remember the whole strip slid to the right."}},
            {"vi":"Dịch sang phải 1 cm, từ vạch 5 cm sang vạch 6 cm","en":"Shifts 1 cm right, from 5 cm to 6 cm","loi":{"vi":"Cách này chia đôi khoảng dịch chuyển; con thử tìm điểm chính giữa của 4 cm và 10 cm xem ở vạch mấy.","en":"This halves the slide distance; check which mark is halfway between 4 cm and 10 cm."}},
            {"vi":"Dịch sang phải 4 cm, từ vạch 5 cm sang vạch 9 cm","en":"Shifts 4 cm right, from 5 cm to 9 cm","loi":{"vi":"Cách này cộng phần dịch của cả hai đầu thanh; vạch 9 cm có nằm chính giữa 4 cm và 10 cm không?","en":"This adds the shift of both ends; is 9 cm halfway between 4 cm and 10 cm?"}}],
          {"vi":"Ban đầu trung điểm ở vạch 5 cm (cách đều 2 và 8 là 3 cm). Đẩy cả thanh sang phải 2 cm thì mọi điểm, kể cả trung điểm, đều dịch sang phải 2 cm thành vạch 7 cm.","en":"The midpoint starts at 5 cm (3 cm from 2 and 8). Sliding the strip 2 cm right moves every point, including the midpoint, by 2 cm to 7 cm."},
          {"loai":"thuoc","dai":12,"tu":2,"den":8,"nhan":{"vi":"Thanh gỗ","en":"Wooden strip"},"alt":{"vi":"Thước đo 12 cm, thanh gỗ đặt từ vạch 2 cm đến vạch 8 cm.","en":"A 12 cm ruler with a wooden strip placed from 2 cm to 8 cm."}})
      ]
    },
    {
      id: "toan3-tl-gio-do-luong", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: giờ, lịch và đo lường","en":"Maths 3 · Spot the slip, try a change: time, dates and measuring"}, goal: GOAL,
      levels: [
        lv("ck-read", "Xem đồng hồ", "Reading the clock"),
        lv("ck-dur", "Tính khoảng thời gian", "Working out how long"),
        lv("ck-cal", "Ngày, tháng, năm trên tờ lịch", "Days, months and years on a calendar"),
        lv("ms-convert", "Đổi đơn vị đo", "Converting units"),
        lv("ms-unit", "Chọn đơn vị, đọc dụng cụ đo", "Choosing units, reading tools")
      ],
      questions: [
        q("ck-read-tt9", "m3-clock", 2,
          {"vi":"Nhìn mặt đồng hồ lớp học, bạn Chi đọc là \"9 giờ 40 phút, hay 10 giờ kém 20 phút\". Nhận xét nào đúng?","en":"Looking at the classroom clock, Chi reads \"9:40, or 20 minutes to 10\". Which comment is right?"},
          {"vi":"Đúng hết, cả hai cách đọc","en":"All correct, both ways of reading"},
          [{"vi":"Sai giờ hơn, vì kim ngắn gần số 10 nên là 10 giờ 40","en":"Wrong past-time, near 10 means it is 10:40","loi":{"vi":"Cách này đọc theo số kim ngắn sắp tới; con kiểm tra xem kim ngắn đã đi qua số 10 chưa nhé.","en":"This reads the upcoming hour mark; check whether the hour hand has passed 10 yet."}},
            {"vi":"Sai giờ kém, vì phải đọc là 9 giờ kém 20 phút","en":"Wrong to-time, it should be 20 minutes to 9","loi":{"vi":"Cách này lấy giờ đã qua làm mốc kém; sau 9 giờ 40 phút thì đồng hồ sắp đến mấy giờ?","en":"This uses the past hour for 'to'; after 9:40, which hour is the clock approaching?"}},
            {"vi":"Sai số phút, vì kim dài ở số 8 là 8 phút","en":"Wrong minutes, minute hand on 8 means 8 minutes","loi":{"vi":"Cách này đọc thẳng số trên mặt đồng hồ làm phút; mỗi khoảng giữa hai số ứng với mấy phút?","en":"This reads the dial number as minutes; how many minutes is each gap between numbers?"}}],
          {"vi":"Kim ngắn qua số 9 chưa tới số 10, kim dài ở số 8 (8 × 5 = 40 phút) và còn 20 phút nữa đến 10 giờ. Chi đọc đúng cả hai cách.","en":"The hour hand is past 9 before 10, and the minute hand at 8 means 40 minutes (20 minutes to 10). Both readings are right."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":40,"nhan":{"vi":"Đồng hồ lớp học","en":"Classroom clock"}}],"alt":{"vi":"Mặt đồng hồ kim ngắn qua số 9 gần số 10, kim dài chỉ số 8 (9 giờ 40 phút).","en":"Clock face with hour hand past 9 near 10 and minute hand on 8 (9:40)."}}),
        q("ck-read-tt10", "m3-clock", 0,
          {"vi":"Đồng hồ đang chỉ 3 giờ 25 phút như hình. Nếu kim dài quay thêm đúng 3 khoảng số nữa (từ số 5 đến số 8), đồng hồ đổi thế nào?","en":"The clock shows 3:25. If the minute hand moves forward by 3 number marks (from 5 to 8), how does the time change?"},
          {"vi":"Tăng thêm 15 phút, thành 3 giờ 40 phút","en":"Increases by 15 minutes, becoming 3:40"},
          [{"vi":"Tăng thêm 3 phút, thành 3 giờ 28 phút","en":"Increases by 3 minutes, becoming 3:28","loi":{"vi":"Cách này coi mỗi khoảng giữa hai số là 1 phút; con đếm xem từ số 5 đến số 6 có mấy vạch phút.","en":"This treats each number gap as 1 minute; count the minute ticks from 5 to 6."}},
            {"vi":"Tăng thêm 3 giờ, thành 6 giờ 25 phút","en":"Increases by 3 hours, becoming 6:25","loi":{"vi":"Cách này nhầm kim dài thành kim ngắn; kim dài quay thêm 3 khoảng số thì đổi giờ hay đổi phút?","en":"This confuses the minute hand with the hour hand; which unit changes when the minute hand moves 3 marks?"}},
            {"vi":"Tăng thêm 20 phút, thành 3 giờ 45 phút","en":"Increases by 20 minutes, becoming 3:45","loi":{"vi":"Cách này đếm cả hai đầu mút 5, 6, 7, 8 thành 4 khoảng; từ 5 đến 8 có đúng mấy khoảng số?","en":"This counts endpoints 5, 6, 7, 8 as 4 gaps; how many gaps are actually between 5 and 8?"}}],
          {"vi":"Mỗi khoảng giữa hai số liên tiếp là 5 phút. Đi thêm 3 khoảng số là thêm 5 × 3 = 15 phút, từ 3 giờ 25 phút thành 3 giờ 40 phút.","en":"Each gap between numbers is 5 minutes. Moving 3 gaps adds 5 × 3 = 15 minutes, changing 3:25 to 3:40."},
          {"loai":"dong-ho","mat":[{"gio":3,"phut":25,"nhan":{"vi":"Lúc bắt đầu","en":"Start time"}}],"alt":{"vi":"Mặt đồng hồ kim ngắn qua số 3, kim dài chỉ số 5 (3 giờ 25 phút).","en":"Clock face with hour hand past 3 and minute hand on 5 (3:25)."}}),
        q("ck-dur-tt9", "m3-clock", 3,
          {"vi":"Một bộ phim hoạt hình bắt đầu lúc 8 giờ 15 phút và kết thúc lúc 9 giờ 5 phút. Bạn Sơn tính thời lượng phim theo sơ đồ. Bài làm này đúng hay sai ở đâu?","en":"A cartoon starts at 8:15 and ends at 9:05. Son finds its duration as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 1, vì đến 9 giờ chỉ có 45 phút","en":"Wrong at step 1, because it is only 45 minutes to 9:00"},
          [{"vi":"Sai bước 2, vì phải trừ đi 5 phút thay vì cộng thêm","en":"Wrong at step 2, because you must subtract 5 minutes","loi":{"vi":"Cách này bớt đi phần thời gian sau 9 giờ; phim kết thúc trước hay sau mốc 9 giờ đúng?","en":"This removes the time after 9:00; does the cartoon finish before or after 9:00?"}},
            {"vi":"Sai bước 3, vì 55 + 5 phải bằng 50 phút","en":"Wrong at step 3, because 55 + 5 should equal 50 minutes","loi":{"vi":"Cách này làm phép trừ thay cho phép cộng; con thử cộng nhẩm 55 với 5 xem ra mấy chục.","en":"This subtracts instead of adding; try adding 55 and 5 to see what ten you reach."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Con đếm từng 5 phút trên mặt đồng hồ xem.","en":"This trusts the diagram. Count in fives around a clock face."}}],
          {"vi":"Một giờ có 60 phút nên từ 8 giờ 15 đến 9 giờ là 60 − 15 = 45 phút (không phải 55 phút). Cộng thêm 5 phút được 50 phút.","en":"An hour has 60 minutes, so 8:15 to 9:00 is 60 − 15 = 45 minutes (not 55). Adding 5 minutes gives 50 minutes."},
          {"loai":"day","o":[{"vi":"Đến 9 giờ: 55 phút","en":"To 9:00: 55 minutes"},{"vi":"Thêm 5 phút sau 9 giờ","en":"Add 5 minutes past 9"},{"vi":"Tổng: 55 + 5 = 60 phút","en":"Total: 55 + 5 = 60 min"}],"alt":{"vi":"Sơ đồ 3 bước của Sơn: Đến 9 giờ 55 phút; Thêm 5 phút sau 9 giờ; Tổng 55 + 5 = 60 phút.","en":"Son’s 3-step flow: To 9:00 is 55 min; Add 5 min past 9; Total 55 + 5 = 60 min."}}),
        q("ck-dur-tt10", "m3-clock", 1,
          {"vi":"Buổi tập đá bóng diễn ra từ 16 giờ 10 phút đến 17 giờ. Nếu bắt đầu muộn hơn 15 phút mà vẫn kết thúc lúc 17 giờ, thời lượng tập đổi thế nào?","en":"Football practice runs from 16:10 to 17:00. If it starts 15 minutes later and still ends at 17:00, how does the duration change?"},
          {"vi":"Ngắn đi đúng 15 phút","en":"Shortens by exactly 15 minutes"},
          [{"vi":"Dài thêm đúng 15 phút","en":"Lengthens by exactly 15 minutes","loi":{"vi":"Cách này nghĩ giờ bắt đầu tăng lên thì thời gian tập cũng tăng; vào sân muộn hơn thì tập ít hay nhiều?","en":"This assumes a later start adds practice time; if you start later with the same end, is the practice longer or shorter?"}},
            {"vi":"Vẫn giữ nguyên là 50 phút","en":"Stays the same at 50 minutes","loi":{"vi":"Cách này nghĩ giờ kết thúc cũng tự lùi theo; đề bài nói buổi tập vẫn kết thúc lúc mấy giờ?","en":"This assumes the end time shifts too; what time does the problem say practice still ends?"}},
            {"vi":"Ngắn đi chỉ còn đúng 15 phút","en":"Drops down to just 15 minutes left","loi":{"vi":"Số này nhầm phần bị bớt với phần còn lại; con thử tính thời lượng ban đầu rồi trừ đi 15 phút.","en":"This confuses the amount lost with the amount left; find the original duration and subtract 15 minutes."}}],
          {"vi":"Ban đầu tập 50 phút. Bắt đầu muộn hơn 15 phút (lúc 16 giờ 25 phút) mà vẫn xong lúc 17 giờ nên thời lượng ngắn đi 15 phút (còn 35 phút).","en":"Practice was 50 minutes. Starting 15 minutes later (16:25) and still ending at 17:00 shortens practice by 15 minutes (to 35 min)."}),
        q("ck-cal-tt9", "m3-clock", 1,
          {"vi":"Bạn Bảo lập bảng ghi số ngày của ba tháng trong năm. Con đồng ý với nhận xét nào?","en":"Bao made a table listing the number of days in three months. Which comment do you agree with?"},
          {"vi":"Sai dòng 2, vì tháng 8 có 31 ngày","en":"Wrong in row 2, because August has 31 days"},
          [{"vi":"Sai dòng 1, vì tháng 4 có 31 ngày","en":"Wrong in row 1, because April has 31 days","loi":{"vi":"Cách này nhớ nhầm tháng chẵn; con thử nắm hai bàn tay đếm các khớp xương từ tháng 1 nhé.","en":"This misremembers even months; try counting months across your knuckles starting from January."}},
            {"vi":"Sai dòng 3, vì tháng 9 có 31 ngày","en":"Wrong in row 3, because September has 31 days","loi":{"vi":"Cách này nghĩ cứ tháng lẻ là 31 ngày; con đếm tiếp trên khớp tay sau tháng 7 và tháng 8 xem.","en":"This assumes every odd month has 31 days; count on your knuckles past July and August."}},
            {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này tin bảng ngay. Con thử đếm từng tháng trên các khớp tay xem.","en":"This trusts the table at once. Try counting each month on your knuckles."}}],
          {"vi":"Các tháng có 30 ngày gồm tháng 4, 6, 9, 11. Tháng 7 và tháng 8 liên tiếp nhau đều có 31 ngày, nên Bảo ghi nhầm ở dòng 2.","en":"April, June, September, and November have 30 days. Both July and August have 31 days, so Row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Tháng","en":"Month"},{"vi":"Bảo ghi","en":"Bao wrote"}],"hang":[[{"vi":"Tháng 4","en":"April"},{"vi":"30 ngày","en":"30 days"}],[{"vi":"Tháng 8","en":"August"},{"vi":"30 ngày","en":"30 days"}],[{"vi":"Tháng 9","en":"September"},{"vi":"30 ngày","en":"30 days"}]],"alt":{"vi":"Bảng Bảo ghi: Tháng 4 là 30 ngày, Tháng 8 là 30 ngày, Tháng 9 là 30 ngày.","en":"Bao’s table: April 30 days, August 30 days, September 30 days."}}),
        q("ck-cal-tt10", "m3-clock", 3,
          {"vi":"Ngày 12 tháng 5 là Thứ Ba. Nếu buổi dã ngoại của lớp lùi lại đúng 1 tuần sang ngày 19 tháng 5, thì thứ trong tuần đổi thế nào?","en":"May 12 is a Tuesday. If the class picnic is pushed back by exactly 1 week to May 19, how does the day of the week change?"},
          {"vi":"Vẫn là Thứ Ba như cũ","en":"Still a Tuesday as before"},
          [{"vi":"Chuyển sang Thứ Tư","en":"Moves to Wednesday","loi":{"vi":"Cách này tính nhầm 1 tuần là 8 ngày; con thử đếm từng thứ từ ngày 12 đến ngày 19 xem.","en":"This treats 1 week as 8 days; try counting the weekdays from May 12 to May 19."}},
            {"vi":"Chuyển sang Thứ Hai","en":"Moves to Monday","loi":{"vi":"Cách này tính nhầm 1 tuần là 6 ngày; một tuần lễ có đúng tất cả bao nhiêu ngày?","en":"This treats 1 week as 6 days; how many days are in one full week?"}},
            {"vi":"Chuyển sang Chủ nhật","en":"Moves to Sunday","loi":{"vi":"Cách này nghĩ sang tuần mới là quay về Chủ nhật; cộng thêm đúng 7 ngày thì quay lại thứ nào?","en":"This thinks a new week resets to Sunday; adding exactly 7 days lands on which weekday?"}}],
          {"vi":"Một tuần có đúng 7 ngày. Vì 12 + 7 = 19 nên ngày 19 tháng 5 rơi vào đúng Thứ Ba như ngày 12.","en":"One week is exactly 7 days. Since 12 + 7 = 19, May 19 falls on the exact same weekday, Tuesday."}),
        q("ms-convert-tt9", "m3-measure", 0,
          {"vi":"Một bình đựng 1 l 350 ml sữa. Mẹ rót 450 ml để làm bánh. Bạn Lan tính lượng sữa còn lại bằng mi-li-lít theo sơ đồ. Con đồng ý với nhận xét nào?","en":"A jug holds 1 l 350 ml of milk. Mum pours 450 ml for baking. Lan finds the remaining milk in ml as shown. Which comment do you agree with?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì 1 l chỉ bằng 100 ml","en":"Wrong at step 1, because 1 l equals only 100 ml","loi":{"vi":"Cách này đổi thiếu một chữ số 0; một chai nước 1 lít rót được mấy cốc 250 ml?","en":"This drops a zero when converting; how many 250 ml cups does a 1-litre bottle fill?"}},
            {"vi":"Sai bước 2, vì 1 l 350 ml phải là 1 035 ml","en":"Wrong at step 2, because 1 l 350 ml should be 1 035 ml","loi":{"vi":"Cách này xếp nhầm hàng trăm của 350 ml; con thử cộng 1 000 với 350 xem ra số nào.","en":"This misplaces the hundreds in 350 ml; try adding 1 000 and 350."}},
            {"vi":"Sai bước 3, vì 1 350 − 450 phải bằng 800 ml","en":"Wrong at step 3, because 1 350 − 450 should be 800 ml","loi":{"vi":"Cách này trừ nhầm hàng trăm; con thử cộng ngược 800 + 450 xem có bằng 1 350 không.","en":"This miscalculates the hundreds; try checking 800 + 450 to see if it equals 1 350."}}],
          {"vi":"1 l = 1 000 ml nên 1 l 350 ml = 1 350 ml. Rót đi 450 ml còn 1 350 − 450 = 900 ml. Lan làm đúng cả ba bước.","en":"1 l = 1 000 ml, so 1 l 350 ml = 1 350 ml. Pouring 450 ml leaves 900 ml. All three steps are right."},
          {"loai":"day","o":[{"vi":"Đổi: 1 l = 1 000 ml","en":"Convert: 1 l = 1 000 ml"},{"vi":"Cả bình: 1 350 ml","en":"Whole jug: 1 350 ml"},{"vi":"Còn: 1 350 − 450 = 900","en":"Left: 1 350 − 450 = 900"}],"alt":{"vi":"Sơ đồ 3 bước của Lan: Đổi 1 l = 1 000 ml; Cả bình 1 350 ml; Còn 1 350 − 450 = 900 ml.","en":"Lan’s 3-step flow: 1 l = 1 000 ml; Whole jug 1 350 ml; Left 1 350 − 450 = 900 ml."}}),
        q("ms-convert-tt10", "m3-measure", 2,
          {"vi":"Một dải ruy băng dài 7 cm 2 mm. Nếu cắt bớt đi đúng 2 cm, độ dài dải ruy băng tính bằng mi-li-mét đổi thế nào?","en":"A ribbon is 7 cm 2 mm long. If exactly 2 cm is cut off, how does its length in millimetres change?"},
          {"vi":"Ngắn đi 20 mm, còn lại 52 mm","en":"Shortens by 20 mm, leaving 52 mm"},
          [{"vi":"Ngắn đi 2 mm, còn lại 70 mm","en":"Shortens by 2 mm, leaving 70 mm","loi":{"vi":"Cách này quên đổi phần cắt đi sang mi-li-mét; 2 cm bằng bao nhiêu mi-li-mét?","en":"This forgets to convert the cut piece to millimetres; how many millimetres are in 2 cm?"}},
            {"vi":"Ngắn đi 20 mm, còn lại 682 mm","en":"20 mm shorter, 682 mm left","loi":{"vi":"Cách này viết 7 cm thành 700 mm. Con nhìn thước xem 1 cm có mấy vạch nhỏ.","en":"This writes 7 cm as 700 mm. How many small marks make 1 cm on a ruler?"}},
            {"vi":"Ngắn đi 20 mm, còn lại 50 mm","en":"Shortens by 20 mm, leaving 50 mm","loi":{"vi":"Cách này bỏ quên phần lẻ 2 mm ban đầu; con thử đổi cả 7 cm 2 mm sang mm trước rồi trừ.","en":"This drops the original 2 mm; convert all of 7 cm 2 mm to mm first, then subtract."}}],
          {"vi":"Đổi 7 cm 2 mm = 72 mm và 2 cm = 20 mm. Cắt đi 20 mm thì dải ruy băng ngắn đi 20 mm, còn 72 − 20 = 52 mm.","en":"7 cm 2 mm = 72 mm and 2 cm = 20 mm. Cutting 20 mm shortens it by 20 mm, leaving 52 mm."}),
        q("ms-unit-tt9", "m3-measure", 2,
          {"vi":"Nhìn chiếc bút chì màu đặt trên thước xăng-ti-mét, bạn Đức đo và nói chiếc bút dài 9 cm. Con kiểm tra lại, thấy thế nào?","en":"Looking at the coloured pencil on the centimetre ruler, Duc says it is 9 cm long. Check it again. What do you find?"},
          {"vi":"Sai, bút bắt đầu ở vạch 2 nên ngắn hơn 9 cm","en":"Wrong, it starts at 2, so it is shorter than 9 cm"},
          [{"vi":"Sai, số thì đúng nhưng đơn vị phải là mm","en":"Wrong, the number is right but the unit is mm","loi":{"vi":"Cách này đổi nhầm đơn vị của thước; mỗi số 1, 2, 3 trên thước học sinh chỉ đơn vị nào?","en":"This misreads the ruler’s unit; what unit do the numbered marks 1, 2, 3 show?"}},
            {"vi":"Sai, phải cộng thêm 2 cm nữa thành 11 cm","en":"Wrong, add 2 cm more to make 11 cm","loi":{"vi":"Cách này cộng hai vạch đầu và cuối; con thử đếm từng khoảng 1 cm dọc theo thân bút xem.","en":"This adds both end marks; try counting each 1 cm step along the pencil."}},
            {"vi":"Đúng, đầu nhọn chỉ vạch 9 nên bút dài 9 cm","en":"Right, the tip is at 9, so it is 9 cm","loi":{"vi":"Cách này chỉ đúng khi đầu trái đặt ở vạch 0; đầu trái chiếc bút này đang ở vạch mấy?","en":"That only works when the left end is at 0; which mark is the left end on here?"}}],
          {"vi":"Đầu trái bút đặt ở vạch 2 cm, đầu phải ở vạch 9 cm nên bút dài 9 − 2 = 7 cm. Đức quên trừ đi 2 cm.","en":"The pencil goes from 2 cm to 9 cm, so its length is 9 − 2 = 7 cm. Duc forgot to subtract 2 cm."},
          {"loai":"thuoc","dai":10,"tu":2,"den":9,"nhan":{"vi":"Bút chì màu","en":"Coloured pencil"},"alt":{"vi":"Thước đo 10 cm, chiếc bút chì màu đặt từ vạch 2 cm đến vạch 9 cm.","en":"A 10 cm ruler with a coloured pencil placed from the 2 cm mark to the 9 cm mark."}}),
        q("ms-unit-tt10", "m3-measure", 0,
          {"vi":"Hai nhiệt kế đo nhiệt độ trong phòng và ngoài sân như hình. Nếu bật máy lạnh làm nhiệt độ trong phòng giảm đi 3 °C còn ngoài sân giữ nguyên, hiệu nhiệt độ hai nơi đổi thế nào?","en":"Two thermometers show indoor and outdoor temperatures. If the air conditioner lowers the indoor temperature by 3 °C while outdoors stays the same, how does the difference change?"},
          {"vi":"Tăng thêm 3 °C, từ 6 °C lên 9 °C","en":"Increases by 3 °C, from 6 °C to 9 °C"},
          [{"vi":"Giảm đi 3 °C, từ 6 °C xuống còn 3 °C","en":"Decreases by 3 °C, from 6 °C down to 3 °C","loi":{"vi":"Cách này nghĩ trong phòng giảm thì chênh lệch cũng giảm; trong phòng mát thêm thì cách xa hay gần ngoài sân hơn?","en":"This thinks a lower room temperature shrinks the gap; does a cooler room move closer to or farther from 34 °C?"}},
            {"vi":"Vẫn giữ nguyên là 6 °C như lúc đầu","en":"Stays the same at 6 °C as before","loi":{"vi":"Cách này nghĩ cả hai nơi cùng giảm; đề bài nói nhiệt độ ngoài sân có đổi không?","en":"This assumes both places cool down; does the outdoor temperature change?"}},
            {"vi":"Tăng thêm 6 °C, từ 6 °C lên 12 °C","en":"Increases by 6 °C, from 6 °C to 12 °C","loi":{"vi":"Cách này nhân đôi mức thay đổi; con thử tính 34 trừ đi nhiệt độ mới trong phòng xem.","en":"This doubles the change; try subtracting the new indoor temperature from 34 °C."}}],
          {"vi":"Ban đầu hiệu là 34 − 28 = 6 °C. Trong phòng giảm còn 25 °C thì hiệu mới là 34 − 25 = 9 °C, tăng thêm 3 °C.","en":"Initially the gap is 34 − 28 = 6 °C. When indoors drops to 25 °C, the gap becomes 34 − 25 = 9 °C (+3 °C)."},
          {"loai":"nhiet-ke","cot":[{"do":28,"nhan":{"vi":"Trong phòng","en":"Indoors"}},{"do":34,"nhan":{"vi":"Ngoài sân","en":"Outdoors"}}],"alt":{"vi":"Hai nhiệt kế: Trong phòng chỉ 28 °C, Ngoài sân chỉ 34 °C.","en":"Two thermometers: Indoors shows 28 °C, Outdoors shows 34 °C."}})
      ]
    },
    {
      id: "toan3-tl-bang-ki-lo-met", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: bảng số liệu và ki-lô-mét","en":"Maths 3 · Spot the slip, try a change: data tables and kilometres"}, goal: GOAL,
      levels: [
        lv("dt-read", "Tìm đúng ô trong bảng", "Finding the right cell"),
        lv("dt-calc", "Đếm vạch và tính với số liệu trong bảng", "Counting tallies and working with table data"),
        lv("km-convert", "Đổi ki-lô-mét, mét, mi-li-mét", "Converting kilometres, metres and millimetres"),
        lv("km-unit", "Chọn đơn vị đo độ dài cho hợp lý", "Choosing a sensible unit of length")
      ],
      questions: [
        q("dt-read-tt9", "m3-data-tables", 3,
          {"vi":"Bảng ghi số học sinh nam và nữ của ba lớp. Bạn Khoa tìm số học sinh nữ lớp 3B và ghi là 14 bạn. Con kiểm tra lại, thấy thế nào?","en":"The table lists boys and girls in three classes. Khoa looks up the number of girls in 3B and writes 14. Check it again. What do you find?"},
          {"vi":"Sai, Khoa đọc nhầm sang cột Nam của lớp 3B","en":"Wrong, Khoa read the Boys column of 3B"},
          [{"vi":"Sai, Khoa đọc nhầm sang cột Nữ của lớp 3A","en":"Wrong, Khoa read the Girls column of 3A","loi":{"vi":"Cách này đoán hàng bị lệch; con dò lại ô ở hàng 3A, cột Nữ xem ghi số mấy nhé.","en":"This guesses the wrong row; check which number sits in row 3A, column Girls."}},
            {"vi":"Sai, Khoa đọc nhầm sang cột Nữ của lớp 3C","en":"Wrong, Khoa read the Girls column of 3C","loi":{"vi":"Cách này đoán nhầm sang lớp cuối; con dò hàng 3C, cột Nữ xem có phải số 14 không.","en":"This guesses the last class; check row 3C, column Girls to see if it shows 14."}},
            {"vi":"Đúng, lớp 3B có 14 bạn nữ","en":"Right, class 3B has 14 girls","loi":{"vi":"Cách này chưa đối chiếu tên cột phía trên; con gióng thẳng từ số 14 lên đầu cột xem ghi gì.","en":"This skips checking the column header; trace straight up from 14 to see the header."}}],
          {"vi":"Ở hàng 3B, số 14 nằm dưới cột Nam còn cột Nữ là 19. Khoa đã gióng đúng hàng nhưng nhầm sang cột Nam.","en":"In row 3B, 14 is under Boys while Girls is 19. Khoa found the right row but read the Boys column."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Nam","en":"Boys"},{"vi":"Nữ","en":"Girls"}],"hang":[[{"vi":"3A","en":"3A"},17,16],[{"vi":"3B","en":"3B"},14,19],[{"vi":"3C","en":"3C"},18,15]],"alt":{"vi":"Bảng số học sinh: 3A có 17 nam, 16 nữ; 3B có 14 nam, 19 nữ; 3C có 18 nam, 15 nữ.","en":"Student table: 3A has 17 boys, 16 girls; 3B has 14 boys, 19 girls; 3C has 18 boys, 15 girls."}}),
        q("dt-read-tt10", "m3-data-tables", 1,
          {"vi":"Bảng ghi số bánh mì và hộp sữa bán trong ba ngày. Nếu Thứ Ba bán thêm 6 ổ bánh mì nữa, bảng số liệu đổi thế nào?","en":"The table shows bread and milk sold over three days. If 6 more loaves of bread are sold on Tuesday, how does the table change?"},
          {"vi":"Chỉ ô hàng Thứ Ba, cột Bánh mì tăng lên 34","en":"Only the Tuesday Bread cell increases to 34"},
          [{"vi":"Cả hai ô ở hàng Thứ Ba đều tăng thêm 6","en":"Both cells in the Tuesday row increase by 6","loi":{"vi":"Cách này tăng cả số hộp sữa; đề bài nói Thứ Ba chỉ bán thêm loại hàng nào?","en":"This also increases milk cartons; which item alone had 6 more sold on Tuesday?"}},
            {"vi":"Cả ba ô ở cột Bánh mì đều tăng thêm 6","en":"All three cells in the Bread column increase by 6","loi":{"vi":"Cách này đổi số liệu của cả Thứ Hai và Thứ Tư; việc bán thêm chỉ xảy ra vào ngày nào?","en":"This changes Monday and Wednesday too; which single day had the extra sales?"}},
            {"vi":"Chỉ ô hàng Thứ Ba, cột Sữa hộp tăng lên 32","en":"Only the Tuesday Milk cell increases to 32","loi":{"vi":"Cách này đổi nhầm sang cột Sữa hộp; con đọc lại xem món bán thêm là bánh mì hay sữa.","en":"This changes the Milk column instead; re-read whether bread or milk increased."}}],
          {"vi":"Chỉ số bánh mì của Thứ Ba thay đổi: 28 + 6 = 34. Mọi ô khác trong bảng đều giữ nguyên.","en":"Only Tuesday’s bread count changes: 28 + 6 = 34. Every other cell in the table stays the same."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Bánh mì","en":"Bread"},{"vi":"Sữa hộp","en":"Milk"}],"hang":[[{"vi":"Thứ Hai","en":"Monday"},24,31],[{"vi":"Thứ Ba","en":"Tuesday"},28,26],[{"vi":"Thứ Tư","en":"Wednesday"},22,35]],"alt":{"vi":"Bảng bán hàng: Thứ Hai 24 bánh mì, 31 sữa; Thứ Ba 28 bánh mì, 26 sữa; Thứ Tư 22 bánh mì, 35 sữa.","en":"Sales table: Mon 24 bread, 31 milk; Tue 28 bread, 26 milk; Wed 22 bread, 35 milk."}}),
        q("dt-calc-tt9", "m3-data-tables", 1,
          {"vi":"Khi kiểm phiếu chọn quả yêu thích, Cam có 2 nhóm 5 vạch và 3 vạch lẻ; Xoài có 1 nhóm 5 vạch và 4 vạch lẻ. Tú tìm Cam hơn Xoài mấy phiếu theo sơ đồ. Nhận xét nào đúng?","en":"In a tally vote, Orange has two 5-tallies and 3 extra; Mango has one 5-tally and 4 extra. Tu finds how many more chose Orange as shown. Which comment is right?"},
          {"vi":"Sai bước 3, vì tìm phần hơn nhau phải làm phép trừ","en":"Wrong at step 3, because finding how many more requires subtraction"},
          [{"vi":"Sai bước 1, vì 2 nhóm 5 vạch và 3 vạch lẻ là 10","en":"Wrong at step 1, because two 5-tallies and 3 extra make 10","loi":{"vi":"Cách này bỏ quên 3 vạch lẻ; con thử vẽ 2 bó 5 que và 3 que rời rồi đếm tổng xem.","en":"This drops the 3 extra marks; draw two 5-bundles and 3 single marks and count them all."}},
            {"vi":"Sai bước 2, vì 1 nhóm 5 vạch và 4 vạch lẻ là 14","en":"Wrong at step 2, because one 5-tally and 4 extra make 14","loi":{"vi":"Cách này ghép 1 và 4 thành 14 thay vì 5 cộng 4; một nhóm đầy có mấy vạch?","en":"This writes 1 and 4 as 14 instead of 5 plus 4; how many marks are in one full group?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Cam hơn Xoài có thể nhiều hơn cả số phiếu của Cam không?","en":"This trusts the diagram. Can the difference be bigger than all of Orange’s votes?"}}],
          {"vi":"Tú đếm đúng Cam 13 phiếu và Xoài 9 phiếu, nhưng Bước 3 lại cộng thành tổng thay vì trừ: 13 − 9 = 4 phiếu.","en":"Tu counted Orange (13) and Mango (9) right, but Step 3 added instead of subtracting: 13 − 9 = 4 votes."},
          {"loai":"day","o":[{"vi":"Cam: 10 + 3 = 13 phiếu","en":"Orange: 10 + 3 = 13"},{"vi":"Xoài: 5 + 4 = 9 phiếu","en":"Mango: 5 + 4 = 9"},{"vi":"Hơn nhau: 13 + 9 = 22","en":"Difference: 13 + 9 = 22"}],"alt":{"vi":"Sơ đồ 3 bước của Tú: Cam 10 + 3 = 13; Xoài 5 + 4 = 9; Hơn nhau 13 + 9 = 22.","en":"Tu’s 3-step flow: Orange 10 + 3 = 13; Mango 5 + 4 = 9; Difference 13 + 9 = 22."}}),
        q("dt-calc-tt10", "m3-data-tables", 3,
          {"vi":"Biểu đồ cột ghi số cây bốn tổ đã trồng. Nếu Tổ 4 trồng thêm 8 cây nữa, hiệu số cây giữa Tổ 2 (nhiều nhất) và Tổ 4 đổi thế nào?","en":"The bar chart shows trees planted by four teams. If Team 4 plants 8 more trees, how does the gap between Team 2 (most) and Team 4 change?"},
          {"vi":"Giảm đi 8 cây, từ 12 cây xuống còn 4 cây","en":"Decreases by 8 trees, from 12 down to 4"},
          [{"vi":"Tăng thêm 8 cây, từ 12 cây lên 20 cây","en":"Increases by 8 trees, from 12 up to 20","loi":{"vi":"Cách này nghĩ số cây Tổ 4 tăng thì khoảng cách cũng tăng; Tổ 4 tiến lại gần hay xa Tổ 2 hơn?","en":"This thinks more trees for Team 4 widens the gap; does Team 4 move closer to or farther from Team 2?"}},
            {"vi":"Vẫn giữ nguyên là 12 cây như ban đầu","en":"Stays the same at 12 trees as before","loi":{"vi":"Cách này quên cập nhật cột của Tổ 4; sau khi trồng thêm 8 cây, Tổ 4 có tất cả bao nhiêu cây?","en":"This forgets to update Team 4’s bar; after planting 8 more trees, how many does Team 4 have?"}},
            {"vi":"Giảm đi 4 cây, từ 12 cây xuống còn 8 cây","en":"Decreases by 4 trees, from 12 down to 8","loi":{"vi":"Cách này lấy nhầm số cây tăng làm phần còn lại; con thử tính 24 trừ đi số cây mới của Tổ 4.","en":"This confuses the increase with the remaining gap; try subtracting Team 4’s new total from 24."}}],
          {"vi":"Lúc đầu hiệu là 24 − 12 = 12 cây. Tổ 4 trồng thêm 8 cây thành 20 cây nên hiệu giảm đi 8 cây, còn 24 − 20 = 4 cây.","en":"Initially the gap is 24 − 12 = 12 trees. Adding 8 trees brings Team 4 to 20, shrinking the gap by 8 to 4 trees."},
          {"loai":"cot","donVi":{"vi":"cây","en":"trees"},"vach":4,"cot":[{"nhan":{"vi":"Tổ 1","en":"Team 1"},"so":16},{"nhan":{"vi":"Tổ 2","en":"Team 2"},"so":24},{"nhan":{"vi":"Tổ 3","en":"Team 3"},"so":20},{"nhan":{"vi":"Tổ 4","en":"Team 4"},"so":12}],"alt":{"vi":"Biểu đồ cột số cây: Tổ 1 là 16, Tổ 2 là 24, Tổ 3 là 20, Tổ 4 là 12 cây.","en":"Bar chart of trees: Team 1 has 16, Team 2 has 24, Team 3 has 20, Team 4 has 12."}}),
        q("km-convert-tt9", "m3-km", 0,
          {"vi":"Bạn Thảo đổi 3 km 45 m sang đơn vị mét theo sơ đồ sau. Nhận xét nào đúng?","en":"Thao converts 3 km 45 m into metres as shown below. Which comment is right?"},
          {"vi":"Sai bước 1, vì 3 km phải đổi thành 3 000 m","en":"Wrong at step 1, because 1 km = 1 000 m so 3 km is 3 000 m"},
          [{"vi":"Sai bước 2, vì phải lấy 300 − 45 = 255 m","en":"Wrong at step 2, because you should subtract 300 − 45 = 255 m","loi":{"vi":"Cách này trừ bớt phần lẻ 45 m; quãng đường 3 km 45 m dài hơn hay ngắn hơn 3 km?","en":"This subtracts the extra 45 m; is 3 km 45 m longer or shorter than 3 km?"}},
            {"vi":"Sai bước 2, vì 300 + 45 phải bằng 354 m","en":"Wrong at step 2, because 300 + 45 should equal 354 m","loi":{"vi":"Cách này viết lộn hai chữ số cuối. Con thử đặt tính 300 + 45 cho thẳng hàng.","en":"This swaps the last two digits. Try lining up 300 + 45 in columns."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin cả ba bước. Mỗi vòng chạy dài 500 m thì mấy vòng được 1 km?","en":"This trusts all three steps. If one lap is 500 m, how many laps make 1 km?"}}],
          {"vi":"1 km = 1 000 m nên 3 km = 3 000 m (không phải 300 m). Do đó 3 km 45 m = 3 045 m.","en":"1 km = 1 000 m, so 3 km = 3 000 m (not 300 m). Thus 3 km 45 m = 3 045 m."},
          {"loai":"day","o":[{"vi":"Đổi: 3 km = 300 m","en":"Convert: 3 km = 300 m"},{"vi":"Cộng thêm: 300 + 45 = 345","en":"Add: 300 + 45 = 345"},{"vi":"Kết luận: 345 m","en":"Result: 345 m"}],"alt":{"vi":"Sơ đồ 3 bước của Thảo: Đổi 3 km = 300 m; Cộng 300 + 45 = 345; Kết luận 345 m.","en":"Thao’s 3-step flow: 3 km = 300 m; 300 + 45 = 345; Result 345 m."}}),
        q("km-convert-tt10", "m3-km", 2,
          {"vi":"Đường từ nhà đến trường gồm hai chặng như hình. Nếu chặng thứ hai dài thêm 550 m nữa, cả quãng đường đổi thế nào?","en":"The route from home to school has two stretches as shown. If the second stretch grows by 550 m, how does the total distance change?"},
          {"vi":"Dài thêm 550 m và vừa tròn đúng 2 km","en":"Grows by 550 m and reaches exactly 2 km"},
          [{"vi":"Dài thêm 550 m và thành đúng 1 km 550 m","en":"Grows by 550 m and becomes 1 km 550 m","loi":{"vi":"Cách này thay 450 m bằng 550 m thay vì cộng thêm; con thử cộng 450 m với 550 m xem bằng bao nhiêu.","en":"This replaces 450 m with 550 m instead of adding; try adding 450 m and 550 m."}},
            {"vi":"Dài thêm 550 m và thành đúng 3 km","en":"Grows by 550 m and reaches exactly 3 km","loi":{"vi":"Cách này cộng thừa 1 km; 1 000 m cộng 450 m cộng 550 m bằng mấy nghìn mét?","en":"This adds an extra km; how many thousand metres is 1 000 + 450 + 550?"}},
            {"vi":"Vẫn dưới 2 km vì 450 + 550 chỉ bằng 900 m","en":"Still under 2 km since 450 + 550 is 900 m","loi":{"vi":"Cách này cộng quên nhớ 1 trăm từ 50 + 50; con thử cộng lại 450 + 550 nhé.","en":"This forgets the hundred carried from 50 + 50; recheck 450 + 550."}}],
          {"vi":"Chặng hai mới là 450 + 550 = 1 000 m = 1 km. Gộp với chặng đầu 1 km thì cả quãng đường dài đúng 2 km.","en":"The new second stretch is 450 + 550 = 1 000 m = 1 km. Combined with the first 1 km, the total is exactly 2 km."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường đến trường","en":"Way to school"},"chang":[{"vi":"1 km","en":"1 km"},{"vi":"450 m","en":"450 m"}]}],"alt":{"vi":"Sơ đồ đường đến trường gồm 2 chặng: chặng đầu 1 km, chặng sau 450 m.","en":"Route diagram to school with 2 stretches: first 1 km, second 450 m."}}),
        q("km-unit-tt9", "m3-km", 2,
          {"vi":"Bạn Kiên ghi lại độ dài của ba vật vào bảng. Bài làm này đúng hay sai ở đâu?","en":"Kien recorded three lengths in a table. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 2, vì bề dày quyển vở rất mỏng nên phải dùng mm","en":"Wrong in row 2, because a thin notebook should be measured in mm"},
          [{"vi":"Sai dòng 1, vì sân bóng đá phải dài 100 km","en":"Wrong in row 1, because a football pitch must be 100 km long","loi":{"vi":"Cách này chọn đơn vị quá lớn cho sân bóng; 100 km đi ô tô mất hơn một giờ đấy.","en":"This picks a unit way too huge for a field; 100 km takes over an hour by car."}},
            {"vi":"Sai dòng 3, vì khoảng cách hai tỉnh phải ghi là 85 mm","en":"Wrong in row 3, because two provinces should be 85 mm apart","loi":{"vi":"Cách này chọn đơn vị nhỏ hơn cả gang tay; 85 mm chỉ dài gần bằng chiếc bút chì thôi.","en":"This picks a unit smaller than a handspan; 85 mm is shorter than a pencil."}},
            {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con hình dung từng vật rồi thử ước lượng xem nó dài cỡ nào.","en":"This reads too fast. Picture each thing and estimate how long it is."}}],
          {"vi":"Bề dày quyển vở chỉ khoảng 5 mm, không thể là 5 km (bằng 5 000 m). Kiên chọn nhầm đơn vị ở dòng 2.","en":"A notebook is about 5 mm thick, not 5 km (5 000 m). Row 2 has the mistaken unit."},
          {"loai":"bang","cot":[{"vi":"Vật đo","en":"Object"},{"vi":"Kiên ghi","en":"Kien wrote"}],"hang":[[{"vi":"Sân bóng đá","en":"football pitch"},{"vi":"100 m","en":"100 m"}],[{"vi":"Bề dày quyển vở","en":"Notebook thickness"},{"vi":"5 km","en":"5 km"}],[{"vi":"Hai tỉnh cách nhau","en":"Between two provinces"},{"vi":"85 km","en":"85 km"}]],"alt":{"vi":"Bảng số đo của Kiên: Sân bóng đá 100 m; Bề dày quyển vở 5 km; Hai tỉnh cách nhau 85 km.","en":"Kien’s table: football pitch 100 m; Notebook thickness 5 km; Between two provinces 85 km."}}),
        q("km-unit-tt10", "m3-km", 0,
          {"vi":"Một vòng quanh hồ dài 3 km. Nếu bảng chỉ dẫn viết lại độ dài ấy bằng mét thì điều gì đổi, điều gì không?","en":"One lap around a lake is 3 km. If the sign gives the same length in metres, what changes and what stays the same?"},
          {"vi":"Số đo gấp lên 1 000 lần, vòng hồ vẫn dài như cũ","en":"The number is 1 000 times bigger, the lap is the same length"},
          [{"vi":"Số đo gấp lên 1 000 lần, vòng hồ cũng dài hơn","en":"The number is 1 000 times bigger, so the lap is longer too","loi":{"vi":"Số lớn hơn nhưng đơn vị cũng khác. Đổi bảng thì con phải chạy thêm không?","en":"The number is bigger, but the unit is different too. Would you have to run further?"}},
            {"vi":"Số đo gấp lên 100 lần, vòng hồ vẫn dài như cũ","en":"The number is 100 times bigger, the lap is the same length","loi":{"vi":"Con nhớ lại xem 1 km bằng bao nhiêu mét.","en":"Think back: how many metres are in 1 km?"}},
            {"vi":"Số đo giảm đi 1 000 lần, vòng hồ vẫn dài như cũ","en":"The number is 1 000 times smaller, the lap is the same length","loi":{"vi":"Mét ngắn hơn ki-lô-mét. Đo bằng đơn vị ngắn hơn thì cần nhiều hay ít lần hơn?","en":"A metre is shorter than a kilometre. Do you need more or fewer of the shorter unit?"}}],
          {"vi":"3 km = 3 000 m. Số đo từ 3 thành 3 000, gấp lên 1 000 lần, vì mét là đơn vị ngắn hơn. Vòng hồ thì không dài thêm chút nào.","en":"3 km = 3 000 m. The number goes from 3 to 3 000, 1 000 times bigger, because a metre is a shorter unit. The lap itself does not get longer."})
      ]
    },
    {
      id: "toan3-tl-phep-tinh", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: phép tính và tính nhẩm","en":"Maths 3 · Spot the slip, try a change: calculation and mental maths"}, goal: GOAL,
      levels: [
        lv("o4-addsub", "Cộng, trừ trong phạm vi 10 000", "Adding and subtracting within 10 000"),
        lv("o4-muldiv", "Nhân, chia số có bốn chữ số", "Multiplying and dividing four-digit numbers"),
        lv("mm-add-sub", "Cộng, trừ nhẩm số tròn", "Adding and subtracting round numbers"),
        lv("mm-mul-div", "Nhân, chia nhẩm số tròn", "Multiplying and dividing round numbers"),
        lv("mm-zeros", "Giữ đúng số chữ số 0", "Keeping the right number of zeros")
      ],
      questions: [
        q("o4-addsub-tt9", "m3-ops-10000", 3,
          {"vi":"Thư viện có 4 285 quyển sách và nhập thêm 1 647 quyển. Minh đặt tính cộng thẳng cột, nhớ 1 ở hàng chục và hàng trăm, ra 5 932 quyển. Bài làm này đúng hay sai ở đâu?","en":"A library has 4 285 books and adds 1 647. Minh adds place by place: 5+7=12, 8+4+1=13, 2+6+1=9, 4+1=5, getting 5 932. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không hàng nào sai","en":"All correct, no place is wrong"},
          [{"vi":"Sai hàng chục, vì chỉ cộng 8 + 4 = 12","en":"Wrong in the tens, because it is only 8 + 4 = 12","loi":{"vi":"Cách này bỏ quên phần nhớ từ hàng đơn vị; 5 + 7 bằng 12 thì nhớ mấy sang hàng chục?","en":"This drops the carry from the ones; when 5 + 7 = 12, what carries to the tens?"}},
            {"vi":"Sai hàng trăm, vì 2 + 6 = 8","en":"Wrong in the hundreds, because 2 + 6 = 8","loi":{"vi":"Cách này quên cộng số nhớ từ hàng chục; ở hàng chục vừa cộng ra mười mấy?","en":"This forgets the carry from the tens; what sum did the tens place just make?"}},
            {"vi":"Sai hàng nghìn, vì phải nhớ thêm thành 6 932","en":"Wrong in the thousands, carry again to get 6 932","loi":{"vi":"Cách này tự thêm nhớ khi hàng trăm chưa tới 10; 2 + 6 + 1 bằng 9 có cần nhớ sang hàng nghìn không?","en":"This carries even when hundreds stay under 10; does 2 + 6 + 1 = 9 carry to thousands?"}}],
          {"vi":"Thử lại bằng phép trừ: 5 932 − 1 647 = 4 285. Minh nhớ đúng ở hàng chục, hàng trăm và không nhớ ở hàng nghìn.","en":"Check by subtracting: 5 932 − 1 647 = 4 285. Minh carried accurately at each place."}),
        q("o4-addsub-tt10", "m3-ops-10000", 1,
          {"vi":"Biết phép cộng 3 418 + 2 150 = 5 568. Nếu tăng số hạng thứ nhất lên 300 và đồng thời giảm số hạng thứ hai đi 300, tổng đổi thế nào?","en":"Given 3 418 + 2 150 = 5 568. If the first addend increases by 300 while the second decreases by 300, how does the sum change?"},
          {"vi":"Vẫn giữ nguyên là 5 568","en":"Stays the same at 5 568"},
          [{"vi":"Tăng thêm 600 thành 6 168","en":"Increases by 600 to 6 168","loi":{"vi":"Cách này cộng dồn cả hai lần đổi; một số tăng 300 còn số kia giảm 300 thì phần tăng và giảm ra sao?","en":"This adds both changes together; if one rises by 300 and the other drops by 300, what happens?"}},
            {"vi":"Tăng thêm 300 thành 5 868","en":"Increases by 300 to 5 868","loi":{"vi":"Cách này chỉ tính phần tăng của số đầu mà quên số sau đã giảm; con thử tính tổng hai số mới xem.","en":"This only applies the first increase and ignores the decrease; try adding the two new numbers."}},
            {"vi":"Giảm đi 300 còn 5 268","en":"Decreases by 300 to 5 268","loi":{"vi":"Cách này chỉ tính phần giảm của số sau; con thử lấy 3 718 + 1 850 xem có đúng 5 268 không.","en":"This only applies the second decrease; try adding 3 718 + 1 850 to check."}}],
          {"vi":"Chuyển 300 từ số hạng thứ hai sang số hạng thứ nhất (3 718 + 1 850) không làm thay đổi tổng, nên kết quả vẫn là 5 568.","en":"Shifting 300 from one addend to the other (3 718 + 1 850) leaves the sum unchanged at 5 568."}),
        q("o4-muldiv-tt9", "m3-ops-10000", 1,
          {"vi":"Bạn Hùng chia 4 218 : 6 theo sơ đồ sau. Con đồng ý với nhận xét nào?","en":"Hung divides 4 218 : 6 as shown in the steps below. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì hạ 1 bé hơn 6 phải viết 0 ở thương","en":"Wrong at step 2, because bringing down 1 gives 0 in the quotient"},
          [{"vi":"Sai bước 1, vì 42 : 6 phải bằng 8","en":"Wrong at step 1, because 42 : 6 should equal 8","loi":{"vi":"Cách này đọc nhầm bảng chia 6; con thử nhân ngược 6 × 8 xem có ra 42 không nhé.","en":"This misreads the 6s table; try multiplying 6 × 8 to see if it makes 42."}},
            {"vi":"Sai bước 2, vì 18 : 6 phải bằng 4","en":"Wrong at step 2, because 18 : 6 should equal 4","loi":{"vi":"Cách này tính nhầm thương cuối; con thử nhân lại 6 × 4 và 6 × 3 xem số nào ra 18.","en":"This miscalculates the last digit; compare 6 × 4 and 6 × 3 to see which equals 18."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này chưa thử lại bằng phép nhân; con ước lượng nhanh 73 × 6 gần mấy trăm, có tới 4 218 không?","en":"This skips checking by multiplication; estimate 73 × 6; is it anywhere near 4 218?"}}],
          {"vi":"Sau khi lấy 42 : 6 = 7, hạ chữ số 1 thấy 1 bé hơn 6 nên phải viết 0 ở thương rồi mới hạ tiếp 8. Thương đúng là 703.","en":"After 42 : 6 = 7, bringing down 1 (less than 6) requires writing 0 in the quotient before bringing down 8, giving 703."},
          {"loai":"day","o":[{"vi":"Chia: 42 : 6 = 7","en":"Divide: 42 : 6 = 7"},{"vi":"Chia tiếp: 18 : 6 = 3","en":"Next: 18 : 6 = 3"},{"vi":"Kết luận: thương là 73","en":"Result: quotient is 73"}],"alt":{"vi":"Sơ đồ 3 bước của Hùng: 42 : 6 = 7; 18 : 6 = 3; Kết luận thương là 73.","en":"Hung’s 3-step flow: 42 : 6 = 7; 18 : 6 = 3; Result quotient is 73."}}),
        q("o4-muldiv-tt10", "m3-ops-10000", 3,
          {"vi":"Một xưởng may mỗi ngày làm được 1 204 chiếc áo. Nếu mỗi ngày làm thêm 10 chiếc thì sau 4 ngày, tổng số áo tăng thêm bao nhiêu?","en":"A workshop makes 1 204 shirts a day. If it makes 10 more each day, how many more shirts does it make in 4 days?"},
          {"vi":"Tăng thêm 40 chiếc","en":"40 more"},
          [{"vi":"Tăng thêm 10 chiếc","en":"10 more","loi":{"vi":"Số này mới là phần tăng của một ngày. Xưởng làm mấy ngày như thế?","en":"That is the extra for one day. How many days are there?"}},
            {"vi":"Tăng thêm 14 chiếc","en":"14 more","loi":{"vi":"Cách này cộng số áo với số ngày. Con thử viết phần tăng của từng ngày ra giấy.","en":"This adds shirts to days. Try writing down the extra for each day."}},
            {"vi":"Tăng thêm 400 chiếc","en":"400 more","loi":{"vi":"Số này thừa một chữ số 0. Con thử cộng 10 bốn lần xem.","en":"This has one zero too many. Try adding 10 four times."}}],
          {"vi":"Mỗi ngày thêm 10 chiếc, 4 ngày thêm 10 × 4 = 40 chiếc. Thử lại: 1 204 × 4 = 4 816 và 1 214 × 4 = 4 856.","en":"10 more a day for 4 days is 10 × 4 = 40 more. Check: 1 204 × 4 = 4 816 and 1 214 × 4 = 4 856."}),
        q("mm-add-sub-tt9", "m3-mental-math", 0,
          {"vi":"Bạn Vy ghi kết quả tính nhẩm của ba phép tính vào bảng. Nhận xét nào đúng?","en":"Vy wrote her mental maths results for three problems in a table. Which comment is right?"},
          {"vi":"Sai dòng 2, vì 82 trăm trừ 5 trăm phải bằng 77 trăm","en":"Wrong in row 2, because 82 hundreds minus 5 hundreds is 77 hundreds"},
          [{"vi":"Sai dòng 1, vì 4 300 + 700 phải bằng 4 000","en":"Wrong in row 1, because 4 300 + 700 should equal 4 000","loi":{"vi":"Cách này cộng mà lại ra nhỏ hơn số ban đầu; 3 trăm cộng 7 trăm gộp thành mấy nghìn?","en":"This makes the sum smaller than the start; what do 3 hundreds plus 7 hundreds make?"}},
            {"vi":"Sai dòng 3, vì 6 500 − 1 500 phải bằng 4 000","en":"Wrong in row 3, because 6 500 − 1 500 should equal 4 000","loi":{"vi":"Cách này trừ thừa 1 nghìn; con thử cộng ngược 4 000 + 1 500 xem có ra 6 500 không.","en":"This subtracts an extra thousand; check if 4 000 + 1 500 equals 6 500."}},
            {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này tin bảng ngay. Con thử lại từng dòng bằng phép tính ngược xem.","en":"This trusts the table at once. Try checking each row with the opposite operation."}}],
          {"vi":"8 200 − 500 = 7 700 (vì 7 700 + 500 = 8 200). Vy đã lấy nhầm 5 − 2 = 3 ở hàng trăm nên viết thành 7 300.","en":"8 200 − 500 = 7 700 (since 7 700 + 500 = 8 200). Vy mistakenly did 5 − 2 = 3 in the hundreds."},
          {"loai":"bang","cot":[{"vi":"Phép tính","en":"Problem"},{"vi":"Vy nhẩm","en":"Vy’s answer"}],"hang":[[{"vi":"4 300 + 700","en":"4 300 + 700"},{"vi":"5 000","en":"5 000"}],[{"vi":"8 200 − 500","en":"8 200 − 500"},{"vi":"7 300","en":"7 300"}],[{"vi":"6 500 − 1 500","en":"6 500 − 1 500"},{"vi":"5 000","en":"5 000"}]],"alt":{"vi":"Bảng tính nhẩm của Vy: 4 300 + 700 = 5 000; 8 200 − 500 = 7 300; 6 500 − 1 500 = 5 000.","en":"Vy’s mental maths table: 4 300 + 700 = 5 000; 8 200 − 500 = 7 300; 6 500 − 1 500 = 5 000."}}),
        q("mm-add-sub-tt10", "m3-mental-math", 2,
          {"vi":"Biết phép tính nhẩm 6 400 + 1 600 = 8 000. Nếu tăng số hạng đầu thêm 2 000 thành 8 400 và giữ nguyên số sau, tổng mới đổi thế nào?","en":"Given 6 400 + 1 600 = 8 000. If the first number increases by 2 000 to 8 400 while the second stays 1 600, how does the sum change?"},
          {"vi":"Tăng thêm 2 000, từ 8 000 lên 10 000","en":"Increases by 2 000, from 8 000 to 10 000"},
          [{"vi":"Tăng thêm 200, từ 8 000 lên 8 200","en":"Increases by 200, from 8 000 to 8 200","loi":{"vi":"Cách này đọc thiếu một chữ số 0; từ 6 400 lên 8 400 là tăng thêm mấy nghìn?","en":"This drops a zero; going from 6 400 to 8 400 adds how many thousands?"}},
            {"vi":"Giảm đi 2 000, từ 8 000 xuống 6 000","en":"Decreases by 2 000, from 8 000 to 6 000","loi":{"vi":"Cách này trừ đi phần vừa tăng thêm; một số hạng lớn hơn thì tổng lớn lên hay nhỏ đi?","en":"This subtracts the increase; when an addend grows, does the sum get larger or smaller?"}},
            {"vi":"Tăng thêm 4 000, từ 8 000 lên 12 000","en":"Increases by 4 000, from 8 000 to 12 000","loi":{"vi":"Cách này tăng cả hai số hạng thêm 2 000; ở đây có mấy số hạng thay đổi?","en":"This increases both addends by 2 000; how many addends actually changed here?"}}],
          {"vi":"Tăng một số hạng thêm 2 000 và giữ nguyên số hạng kia thì tổng cũng tăng thêm đúng 2 000: 8 000 + 2 000 = 10 000.","en":"Increasing one addend by 2 000 while keeping the other fixed increases the sum by 2 000, to 10 000."}),
        q("mm-mul-div-tt9", "m3-mental-math", 2,
          {"vi":"Bạn Phong ghi kết quả tính nhẩm của ba phép tính vào bảng. Bài làm này đúng hay sai ở đâu?","en":"Phong wrote his mental maths results for three problems in a table. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 2, vì 18 nghìn chia 6 phải bằng 3 nghìn","en":"Wrong in row 2, because 18 thousand divided by 6 is 3 thousand"},
          [{"vi":"Sai dòng 1, vì 3 000 × 3 phải bằng 6 000","en":"Wrong in row 1, because 3 000 × 3 should equal 6 000","loi":{"vi":"Cách này cộng 3 + 3 thay vì nhân; 3 nghìn lấy 3 lần bằng mấy nghìn?","en":"This adds 3 + 3 instead of multiplying; what is 3 thousand taken 3 times?"}},
            {"vi":"Sai dòng 3, vì 20 000 × 4 phải bằng 8 000","en":"Wrong in row 3, because 20 000 × 4 should equal 8 000","loi":{"vi":"Cách này làm kết quả nhỏ hơn cả 20 000; con đếm xem 20 000 có mấy chữ số 0 nhé.","en":"This makes the product smaller than 20 000; count how many zeros are in 20 000."}},
            {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này tin bảng ngay. Con thử lại từng dòng bằng phép tính ngược xem.","en":"This trusts the table at once. Try checking each row with the opposite operation."}}],
          {"vi":"18 000 là 18 nghìn, chia cho 6 được 3 nghìn tức là 3 000 (3 000 × 6 = 18 000). Phong viết thiếu một chữ số 0 ở dòng 2.","en":"18 000 is 18 thousand, divided by 6 gives 3 thousand (3 000). Phong dropped a zero in Row 2."},
          {"loai":"bang","cot":[{"vi":"Phép tính","en":"Problem"},{"vi":"Phong nhẩm","en":"Phong’s answer"}],"hang":[[{"vi":"3 000 × 3","en":"3 000 × 3"},{"vi":"9 000","en":"9 000"}],[{"vi":"18 000 : 6","en":"18 000 : 6"},{"vi":"300","en":"300"}],[{"vi":"20 000 × 4","en":"20 000 × 4"},{"vi":"80 000","en":"80 000"}]],"alt":{"vi":"Bảng tính nhẩm của Phong: 3 000 × 3 = 9 000; 18 000 : 6 = 300; 20 000 × 4 = 80 000.","en":"Phong’s mental maths table: 3 000 × 3 = 9 000; 18 000 : 6 = 300; 20 000 × 4 = 80 000."}}),
        q("mm-mul-div-tt10", "m3-mental-math", 0,
          {"vi":"Biết phép chia nhẩm 9 000 : 3 = 3 000. Nếu gấp số bị chia lên 2 lần thành 18 000 và giữ nguyên số chia 3, thương đổi thế nào?","en":"Given 9 000 : 3 = 3 000. If the dividend doubles to 18 000 while the divisor stays 3, how does the quotient change?"},
          {"vi":"Gấp lên 2 lần, từ 3 000 thành 6 000","en":"Doubles from 3 000 to 6 000"},
          [{"vi":"Giảm đi 2 lần, từ 3 000 còn 1 500","en":"Halves from 3 000 down to 1 500","loi":{"vi":"Cách này nghĩ số bị chia lớn hơn thì thương nhỏ đi; nhiều kẹo gấp đôi mà vẫn chia 3 người thì mỗi người được nhiều hay ít hơn?","en":"This thinks a bigger dividend gives a smaller quotient; twice as much shared among 3 gives more or less each?"}},
            {"vi":"Tăng thêm 2, từ 3 000 thành 3 002","en":"Increases by 2, from 3 000 to 3 002","loi":{"vi":"Cách này nhầm gấp 2 lần thành cộng thêm 2; con thử nhẩm 18 nghìn chia cho 3 xem ra mấy nghìn.","en":"This confuses doubling with adding 2; try dividing 18 thousand by 3 mentally."}},
            {"vi":"Vẫn giữ nguyên là 3 000 như lúc đầu","en":"Stays the same at 3 000 as before","loi":{"vi":"Cách này nghĩ số chia giữ nguyên thì thương cũng giữ nguyên; con thử nhân 3 000 × 3 xem có ra 18 000 không.","en":"This assumes the quotient never changes; check if 3 000 × 3 equals 18 000."}}],
          {"vi":"Khi giữ nguyên số chia 3 và gấp số bị chia lên 2 lần (từ 9 000 lên 18 000), thương cũng gấp lên 2 lần: 18 000 : 3 = 6 000.","en":"Keeping the divisor 3 and doubling the dividend to 18 000 doubles the quotient: 18 000 : 3 = 6 000."}),
        q("mm-zeros-tt9", "m3-mental-math", 3,
          {"vi":"Bạn Mai tính nhẩm 200 × 5 theo sơ đồ sau. Con đồng ý với nhận xét nào?","en":"Mai calculates 200 × 5 mentally as shown below. Which comment do you agree with?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 3, vì 200 có hai số 0 nên ra 100","en":"Wrong at step 3, because 200 has two zeros so the answer is 100","loi":{"vi":"Cách này quên chữ số 0 vốn có trong số 10; 200 × 5 có thể nhỏ hơn 200 được không?","en":"This forgets the zero already inside 10; can 200 × 5 ever be smaller than 200?"}},
            {"vi":"Sai bước 2, vì phải viết thêm ba chữ số 0 thành 10 000","en":"Wrong at step 2, because you should append three zeros to get 10 000","loi":{"vi":"Cách này đếm thừa một chữ số 0; con thử cộng 5 lần số 200 xem được mấy trăm nhé.","en":"This appends an extra zero; try adding 200 five times to see how many hundreds you get."}},
            {"vi":"Sai bước 1, vì 2 × 5 phải bằng 7","en":"Wrong at step 1, because 2 × 5 should equal 7","loi":{"vi":"Cách này cộng 2 + 5 thay vì nhân; 5 đôi tất có tất cả mấy chiếc tất?","en":"This adds 2 + 5 instead of multiplying; how many socks are in 5 pairs?"}}],
          {"vi":"2 trăm × 5 = 10 trăm = 1 000. Số 10 đã có sẵn một chữ số 0, viết thêm hai chữ số 0 nữa thành ba chữ số 0. Mai làm đúng hết.","en":"2 hundreds × 5 = 10 hundreds = 1 000. The 10 already ends in one zero, plus two more zeros makes three. Mai is completely right."},
          {"loai":"day","o":[{"vi":"Nhẩm: 2 × 5 = 10","en":"Mental: 2 × 5 = 10"},{"vi":"Viết thêm hai chữ số 0","en":"Append two zeros"},{"vi":"Kết quả: 1 000 (ba số 0)","en":"Result: 1 000 (three zeros)"}],"alt":{"vi":"Sơ đồ 3 bước của Mai: Nhẩm 2 × 5 = 10; Viết thêm hai chữ số 0; Kết quả 1 000.","en":"Mai’s 3-step flow: 2 × 5 = 10; Append two zeros; Result 1 000."}}),
        q("mm-zeros-tt10", "m3-mental-math", 1,
          {"vi":"Phép nhân 200 × 4 = 800 có 2 chữ số 0 ở tận cùng. Nếu đổi thừa số 4 thành 5 (thành 200 × 5), số chữ số 0 ở tận cùng của tích đổi thế nào?","en":"The product 200 × 4 = 800 ends in 2 zeros. If the factor 4 changes to 5 (making 200 × 5), how does the number of trailing zeros change?"},
          {"vi":"Tăng thêm 1 chữ số 0, từ 2 lên 3 chữ số 0","en":"Increases by 1 zero, from 2 to 3 trailing zeros"},
          [{"vi":"Vẫn giữ nguyên là 2 chữ số 0 ở tận cùng","en":"Stays the same at 2 trailing zeros","loi":{"vi":"Cách này chỉ đếm số 0 của 200; con thử tính 2 × 5 xem tích nhỏ đó có tạo thêm số 0 nào không.","en":"This only counts the zeros in 200; check whether 2 × 5 creates an extra zero."}},
            {"vi":"Giảm đi 1 chữ số 0, chỉ còn 1 chữ số 0","en":"Decreases by 1 zero, leaving only 1 trailing zero","loi":{"vi":"Cách này nghĩ đổi số lớn hơn thì mất số 0; con thử cộng nhẩm năm lần 200 xem kết quả viết thế nào.","en":"This thinks a bigger factor loses zeros; try adding 200 five times and look at the digits."}},
            {"vi":"Tăng thêm 2 chữ số 0, thành 4 chữ số 0","en":"Increases by 2 zeros, becoming 4 trailing zeros","loi":{"vi":"Cách này viết thừa một chữ số 0; 10 trăm viết thành số có tất cả mấy chữ số 0?","en":"This adds an extra zero; how many zeros are in 10 hundreds?"}}],
          {"vi":"200 × 4 = 800 (2 chữ số 0). Khi đổi thành 200 × 5 = 1 000, vì 2 × 5 = 10 tạo thêm một số 0 nữa nên tận cùng có 3 chữ số 0.","en":"200 × 4 = 800 (2 zeros). For 200 × 5 = 1 000, since 2 × 5 = 10 adds a zero, there are 3 trailing zeros."})
      ]
    },
    {
      id: "toan3-tl-bieu-thuc-bai-toan", title: {"vi":"Toán 3 · Tìm chỗ nhầm, thử đổi: biểu thức và bài toán","en":"Maths 3 · Spot the slip, try a change: expressions and problems"}, goal: GOAL,
      levels: [
        lv("ex-order", "Thứ tự tính trong biểu thức", "Order of operations"),
        lv("ex-left", "Biểu thức có ngoặc, biểu thức chỉ có cộng trừ hoặc chỉ có nhân chia", "Expressions with brackets, or with only + − or only × :"),
        lv("ts-plan", "Tìm bước trung gian của bài toán hai bước", "Finding the middle step of a two-step problem"),
        lv("ts-solve", "Giải và viết lời giải bài toán hai bước", "Solving and writing up a two-step problem"),
        lv("fu-addsub", "Tìm số hạng, số bị trừ, số trừ chưa biết", "Finding a missing addend, minuend or subtrahend"),
        lv("fu-muldiv", "Tìm thừa số, số bị chia, số chia chưa biết", "Finding a missing factor, dividend or divisor")
      ],
      questions: [
        q("ex-order-tt9", "m3-expressions", 1,
          {"vi":"Bạn Nga tính giá trị biểu thức 72 − 24 : 4 theo sơ đồ sau. Bài làm này đúng hay sai ở đâu?","en":"Nga evaluates the expression 72 − 24 : 4 as shown below. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 1, vì không có ngoặc phải làm phép chia trước","en":"Wrong at step 1, because without brackets division comes first"},
          [{"vi":"Sai bước 1, vì 72 − 24 phải bằng 58","en":"Wrong at step 1, because 72 − 24 should be 58","loi":{"vi":"Cách này tính lại phép trừ; con thử cộng 48 + 24 xem phép trừ sai hay thứ tự tính sai.","en":"This rechecks the subtraction; check 48 + 24 to see if the arithmetic or the order is off."}},
            {"vi":"Sai bước 2, vì 48 : 4 phải bằng 14","en":"Wrong at step 2, because 48 : 4 should be 14","loi":{"vi":"Cách này tính nhầm phép chia; con thử nhân ngược 12 × 4 xem có đúng bằng 48 không.","en":"This miscalculates the division; multiply 12 × 4 to check if it equals 48."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Con nhớ lại quy tắc về thứ tự làm các phép tính.","en":"This trusts the diagram. Think back to the rule for the order of operations."}}],
          {"vi":"Biểu thức không có dấu ngoặc thì làm nhân, chia trước rồi mới cộng, trừ: 24 : 4 = 6, sau đó 72 − 6 = 66.","en":"Without brackets, divide before subtracting: 24 : 4 = 6, then 72 − 6 = 66."},
          {"loai":"day","o":[{"vi":"Trừ trước: 72 − 24 = 48","en":"Subtract first: 72 − 24 = 48"},{"vi":"Chia sau: 48 : 4 = 12","en":"Divide next: 48 : 4 = 12"},{"vi":"Kết luận: bằng 12","en":"Result: equals 12"}],"alt":{"vi":"Sơ đồ 3 bước của Nga: 72 − 24 = 48; 48 : 4 = 12; Kết luận bằng 12.","en":"Nga’s 3-step flow: 72 − 24 = 48; 48 : 4 = 12; Result equals 12."}}),
        q("ex-order-tt10", "m3-expressions", 3,
          {"vi":"Biểu thức 32 − 16 : 4 có giá trị bằng 28. Nếu thêm dấu ngoặc thành (32 − 16) : 4, giá trị biểu thức đổi thế nào?","en":"The expression 32 − 16 : 4 equals 28. If brackets are added to make (32 − 16) : 4, how does its value change?"},
          {"vi":"Giảm đi 24, từ 28 xuống còn 4","en":"Decreases by 24, from 28 down to 4"},
          [{"vi":"Vẫn giữ nguyên là 28 như lúc đầu","en":"Stays the same at 28 as before","loi":{"vi":"Cách này nghĩ dấu ngoặc không làm đổi kết quả; có dấu ngoặc thì phép tính nào phải làm trước?","en":"This assumes brackets do not change the result; with brackets, which step runs first?"}},
            {"vi":"Giảm đi 4, từ 28 xuống còn 24","en":"Decreases by 4, from 28 down to 24","loi":{"vi":"Cách này nhầm giá trị mới với phần bị giảm; con thử tính giá trị trong ngoặc rồi chia cho 4 xem.","en":"This swaps the new value with the drop; compute inside the brackets first, then divide by 4."}},
            {"vi":"Tăng thêm 4, từ 28 lên 32","en":"Increases by 4, from 28 up to 32","loi":{"vi":"Cách này cộng ngược 28 với 4; sau khi lấy 32 − 16 rồi chia 4 thì kết quả lớn hơn hay bé hơn 28?","en":"This adds 4 to 28; after computing (32 − 16) : 4, is the result bigger or smaller than 28?"}}],
          {"vi":"Khi thêm ngoặc: (32 − 16) : 4 = 16 : 4 = 4. So với 28, giá trị giảm đi 28 − 4 = 24.","en":"With brackets: (32 − 16) : 4 = 16 : 4 = 4, which is 28 − 4 = 24 less than 28."}),
        q("ex-left-tt9", "m3-expressions", 0,
          {"vi":"Bạn Đạt tính giá trị biểu thức 45 − 17 + 12 theo sơ đồ sau. Con đồng ý với nhận xét nào?","en":"Dat evaluates 45 − 17 + 12 as shown in the steps below. Which comment do you agree with?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải cộng 17 + 12 trước rồi mới trừ","en":"Wrong at step 1, because you must add 17 + 12 before subtracting","loi":{"vi":"Cách này nghĩ phép cộng luôn đứng trước phép trừ; biểu thức chỉ có cộng và trừ thì tính theo chiều nào?","en":"This thinks addition always beats subtraction; with only + and −, which direction do you calculate?"}},
            {"vi":"Sai bước 1, vì 45 − 17 phải bằng 38","en":"Wrong at step 1, because 45 − 17 should equal 38","loi":{"vi":"Cách này quên trả nhớ ở hàng chục; con thử cộng ngược 38 + 17 xem có ra 45 không.","en":"This forgets to borrow in the tens; try adding 38 + 17 to see if it equals 45."}},
            {"vi":"Sai bước 2, vì 28 + 12 phải bằng 30","en":"Wrong at step 2, because 28 + 12 should equal 30","loi":{"vi":"Cách này quên nhớ 1 sang hàng chục; 8 + 2 = 10 cộng thêm 20 + 10 bằng mấy chục?","en":"This forgets the carry to the tens; what is 20 + 10 plus 8 + 2?"}}],
          {"vi":"Biểu thức chỉ có cộng và trừ nên tính lần lượt từ trái sang phải: 45 − 17 = 28, rồi 28 + 12 = 40. Đạt làm đúng hết.","en":"With only addition and subtraction, work left to right: 45 − 17 = 28, then 28 + 12 = 40. Dat is completely right."},
          {"loai":"day","o":[{"vi":"Tính trước: 45 − 17 = 28","en":"First: 45 − 17 = 28"},{"vi":"Tính tiếp: 28 + 12 = 40","en":"Next: 28 + 12 = 40"},{"vi":"Kết luận: bằng 40","en":"Result: equals 40"}],"alt":{"vi":"Sơ đồ 3 bước của Đạt: 45 − 17 = 28; 28 + 12 = 40; Kết luận bằng 40.","en":"Dat’s 3-step flow: 45 − 17 = 28; 28 + 12 = 40; Result equals 40."}}),
        q("ex-left-tt10", "m3-expressions", 2,
          {"vi":"Biểu thức 36 : 6 × 2 có giá trị bằng 12. Nếu thêm dấu ngoặc thành 36 : (6 × 2), giá trị biểu thức đổi thế nào?","en":"The expression 36 : 6 × 2 equals 12. If brackets are added to make 36 : (6 × 2), how does its value change?"},
          {"vi":"Giảm đi 9, từ 12 xuống còn 3","en":"Decreases by 9, from 12 down to 3"},
          [{"vi":"Vẫn giữ nguyên là 12 như lúc đầu","en":"Stays the same at 12 as before","loi":{"vi":"Cách này nghĩ đổi thứ tự nhân chia không đổi kết quả; con thử tính 6 × 2 trước rồi lấy 36 chia cho số đó.","en":"This assumes grouping does not matter; try computing 6 × 2 first and dividing 36 by it."}},
            {"vi":"Giảm đi 3, từ 12 xuống còn 9","en":"Decreases by 3, from 12 down to 9","loi":{"vi":"Cách này đảo ngược giá trị mới với phần giảm; 36 chia cho 12 bằng mấy?","en":"This swaps the new value and the decrease; what is 36 divided by 12?"}},
            {"vi":"Tăng gấp đôi từ 12 lên 24","en":"Doubles from 12 up to 24","loi":{"vi":"Cách này nhân thêm 2 vào kết quả cũ; khi chia 36 cho một số lớn hơn (12 thay vì 6), thương to lên hay nhỏ đi?","en":"This multiplies the old result by 2; dividing 36 by a bigger number (12 vs 6) makes the quotient larger or smaller?"}}],
          {"vi":"Khi thêm ngoặc: 36 : (6 × 2) = 36 : 12 = 3. So với 12, giá trị giảm đi 12 − 3 = 9.","en":"With brackets: 36 : (6 × 2) = 36 : 12 = 3, which is 12 − 3 = 9 less than 12."}),
        q("ts-plan-tt9", "m3-two-step", 2,
          {"vi":"Buổi sáng cửa hàng bán 27 kg cam, buổi chiều bán nhiều hơn buổi sáng 8 kg. Bạn Bình tìm số cam bán cả ngày theo sơ đồ. Nhận xét nào đúng?","en":"A shop sold 27 kg of oranges in the morning, and 8 kg more in the afternoon. Binh finds the day’s total as shown. Which comment is right?"},
          {"vi":"Sai bước 1, vì buổi chiều bán nhiều hơn nên phải cộng","en":"Wrong at step 1, because selling more in the afternoon needs addition"},
          [{"vi":"Sai bước 2, vì tìm cả ngày phải lấy 27 − 19","en":"Wrong at step 2, because finding the whole day needs 27 − 19","loi":{"vi":"Cách này tìm hiệu hai buổi thay vì gộp chung; muốn biết cả ngày bán bao nhiêu thì làm phép gì?","en":"This finds the gap between sessions instead of combining them; how do you combine morning and afternoon?"}},
            {"vi":"Sai bước 2, vì 27 + 19 phải bằng 36 kg","en":"Wrong at step 2, because 27 + 19 should equal 36 kg","loi":{"vi":"Cách này quên số nhớ. Con thử cộng 7 + 9 trước xem.","en":"This forgets the carry. Try adding 7 + 9 first."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Con đọc lại đề rồi so số cam của hai buổi.","en":"This trusts the diagram. Read the story again and compare the two amounts."}}],
          {"vi":"Buổi chiều bán nhiều hơn buổi sáng 8 kg nên Bước 1 phải cộng: 27 + 8 = 35 kg. Cả ngày bán 27 + 35 = 62 kg.","en":"Afternoon sold 8 kg more than morning, so Step 1 must add: 27 + 8 = 35 kg, giving 27 + 35 = 62 kg total."},
          {"loai":"day","o":[{"vi":"Buổi chiều: 27 − 8 = 19","en":"Afternoon: 27 − 8 = 19"},{"vi":"Cả ngày: 27 + 19 = 46","en":"All day: 27 + 19 = 46"},{"vi":"Kết luận: 46 kg cam","en":"Result: 46 kg oranges"}],"alt":{"vi":"Sơ đồ 3 bước của Bình: Buổi chiều 27 − 8 = 19; Cả ngày 27 + 19 = 46; Kết luận 46 kg cam.","en":"Binh’s 3-step flow: Afternoon 27 − 8 = 19; All day 27 + 19 = 46; Result 46 kg."}}),
        q("ts-plan-tt10", "m3-two-step", 0,
          {"vi":"Bài toán: \"Tủ trên có 26 quyển truyện, tủ dưới gấp 3 lần tủ trên. Hỏi cả hai tủ có bao nhiêu quyển?\" Nếu đổi câu hỏi thành \"Tủ dưới nhiều hơn tủ trên bao nhiêu quyển?\", kế hoạch giải đổi thế nào?","en":"Problem: \"Top shelf has 26 books, bottom has 3 times as many. How many in all?\" If the question changes to \"How many more on the bottom than the top?\", how does the plan change?"},
          {"vi":"Giữ nguyên bước 1, chỉ đổi bước 2 từ phép cộng sang phép trừ","en":"Keep Step 1 the same, only change Step 2 from + to −"},
          [{"vi":"Đổi bước 1 từ phép nhân sang phép chia, giữ nguyên bước 2","en":"Change Step 1 from × to :, and keep Step 2 the same","loi":{"vi":"Cách này đổi dữ kiện tủ dưới; câu hỏi mới có làm thay đổi số sách ở tủ dưới không?","en":"This changes the bottom shelf count; did the new question change how many books are on the bottom shelf?"}},
            {"vi":"Chỉ cần làm một bước 26 × 3 là xong ngay","en":"Only one step 26 × 3 is needed now","loi":{"vi":"Cách này mới tìm được số sách tủ dưới; đề mới đang hỏi số sách tủ dưới hay phần hơn kém giữa hai tủ?","en":"This only finds the bottom shelf total; does the new question ask for that or the difference?"}},
            {"vi":"Cả hai bước giải đều giữ nguyên không cần đổi gì","en":"Both steps stay exactly the same with no changes","loi":{"vi":"Cách này vẫn tính tổng hai tủ; tìm phần nhiều hơn có dùng phép cộng hai tủ không?","en":"This still computes the combined total; does finding how many more use addition?"}}],
          {"vi":"Bước 1 vẫn tìm số truyện tủ dưới (26 × 3 = 78 quyển). Bước 2 đổi từ cộng hai tủ (78 + 26) sang trừ (78 − 26 = 52 quyển).","en":"Step 1 still finds the bottom shelf (26 × 3 = 78). Step 2 changes from adding (78 + 26) to subtracting (78 − 26 = 52)."}),
        q("ts-solve-tt9", "m3-two-step", 3,
          {"vi":"Lớp 3A có 4 tổ, mỗi tổ trồng 9 cây; lớp 3B trồng được 31 cây. Bạn Hà tìm tổng số cây cả hai lớp theo sơ đồ. Bài làm này đúng hay sai ở đâu?","en":"Class 3A has 4 teams planting 9 trees each; Class 3B planted 31 trees. Ha finds the total trees as shown. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải lấy 9 + 4 = 13 cây","en":"Wrong at step 1, because you should add 9 + 4 = 13 trees","loi":{"vi":"Cách này cộng số tổ với số cây một tổ; 4 tổ giống nhau mỗi tổ 9 cây thì dùng phép gì?","en":"This adds team count to trees per team; what operation finds 4 equal teams of 9 trees?"}},
            {"vi":"Sai bước 2, vì tìm cả hai lớp phải trừ 36 − 31","en":"Wrong at step 2, because finding both classes needs 36 − 31","loi":{"vi":"Cách này tìm lớp 3A hơn lớp 3B bao nhiêu cây; đề bài hỏi tổng số cây hay phần hơn kém?","en":"This finds how many more 3A planted; does the problem ask for the total or the difference?"}},
            {"vi":"Sai bước 2, vì 36 + 31 phải bằng 77 cây","en":"Wrong at step 2, because 36 + 31 should equal 77 trees","loi":{"vi":"Cách này tự thêm nhớ sang hàng chục; 6 + 1 bằng 7 có nhớ sang hàng chục không?","en":"This adds a carry to the tens; does 6 + 1 = 7 carry anything to the tens?"}}],
          {"vi":"Lớp 3A trồng 9 × 4 = 36 cây; gộp với 31 cây của lớp 3B được 36 + 31 = 67 cây. Hà làm đúng cả hai bước và đáp số.","en":"Class 3A planted 9 × 4 = 36 trees; adding Class 3B’s 31 gives 67 trees. Ha got every step right."},
          {"loai":"day","o":[{"vi":"3A: 9 × 4 = 36 cây","en":"Class 3A: 9 × 4 = 36"},{"vi":"Cả hai: 36 + 31 = 67","en":"Both classes: 36 + 31 = 67"},{"vi":"Đáp số: 67 cây","en":"Answer: 67 trees"}],"alt":{"vi":"Sơ đồ 3 bước của Hà: Lớp 3A 9 × 4 = 36 cây; Cả hai lớp 36 + 31 = 67; Đáp số 67 cây.","en":"Ha’s 3-step flow: Class 3A 9 × 4 = 36; Both classes 36 + 31 = 67; Answer 67 trees."}}),
        q("ts-solve-tt10", "m3-two-step", 1,
          {"vi":"Khay 1 có 17 chiếc bánh, khay 2 có ít hơn khay 1 là 5 chiếc (tổng 29 chiếc). Nếu xếp thêm 3 chiếc vào khay 2 và giữ nguyên khay 1, tổng số bánh cả hai khay đổi thế nào?","en":"Tray 1 has 17 cakes, and Tray 2 has 5 fewer (29 cakes total). If 3 cakes are added to Tray 2 while Tray 1 stays the same, how does the total change?"},
          {"vi":"Tăng thêm đúng 3 chiếc, từ 29 lên 32 chiếc","en":"Increases by exactly 3 cakes, from 29 to 32"},
          [{"vi":"Giảm đi 3 chiếc, từ 29 xuống còn 26 chiếc","en":"Decreases by 3 cakes, from 29 down to 26","loi":{"vi":"Cách này nghĩ khay 2 ít hơn nên thêm vào lại trừ đi; thêm bánh vào khay thì tổng tăng hay giảm?","en":"This subtracts because Tray 2 had fewer; adding cakes to a tray makes the total bigger or smaller?"}},
            {"vi":"Tăng thêm 6 chiếc, từ 29 lên 35 chiếc","en":"Increases by 6 cakes, from 29 to 35","loi":{"vi":"Cách này cộng 3 vào cả hai khay; đề bài chỉ xếp thêm bánh vào mấy khay?","en":"This adds 3 to both trays; how many trays received the extra 3 cakes?"}},
            {"vi":"Tăng thêm 8 chiếc, từ 29 lên 37 chiếc","en":"Increases by 8 cakes, from 29 to 37","loi":{"vi":"Cách này cộng gộp cả 5 và 3 vào tổng cũ; con thử tính số bánh mới ở khay 2 rồi cộng với 17 nhé.","en":"This adds both 5 and 3 to the old total; find Tray 2’s new count first, then add 17."}}],
          {"vi":"Khay 1 vẫn 17 chiếc, khay 2 tăng từ 12 lên 15 chiếc nên tổng tăng thêm đúng 3 chiếc: 17 + 15 = 32 chiếc.","en":"Tray 1 stays 17 while Tray 2 grows from 12 to 15, so the total increases by 3 to 32 cakes."}),
        q("fu-addsub-tt9", "m3-find-unknown", 1,
          {"vi":"Bạn Tân tìm số bị che trong phép trừ 64 − ? = 27 theo sơ đồ sau. Con kiểm tra lại, thấy thế nào?","en":"Tan finds the hidden number in 64 − ? = 27 as shown below. Check it again. What do you find?"},
          {"vi":"Sai bước 1, vì phải lấy 64 trừ đi 27","en":"Wrong at step 1, because you need 64 − 27"},
          [{"vi":"Sai bước 1, vì 64 + 27 phải bằng 81","en":"Wrong at step 1, because 64 + 27 should equal 81","loi":{"vi":"Cách này kiểm tra phép cộng mà quên xét phép tính; con thử đặt 81 vào 64 − ? = 27 xem có trừ được không.","en":"This rechecks the sum without checking the operation; try putting 81 into 64 − ? = 27."}},
            {"vi":"Sai bước 2, vì đáng lẽ phải kết luận số cần tìm là 19","en":"Wrong at step 2, because the conclusion should be 19","loi":{"vi":"Cách này đảo chữ số của 91; con thử tính 64 − 19 xem có ra đúng 27 không.","en":"This reverses the digits of 91; check whether 64 − 19 equals 27."}},
            {"vi":"Đúng hết, vì có phép trừ thì cộng lại","en":"All correct, because you undo minus by adding","loi":{"vi":"Cách này nhầm số trừ với số bị trừ; có 64 viên bi thì có thể lấy bớt đi 91 viên được không?","en":"This confuses subtrahend with minuend; if you have 64 marbles, can you take away 91?"}}],
          {"vi":"Số bị che là số trừ nên phải lấy số bị trừ trừ đi hiệu: 64 − 27 = 37 (thử lại: 64 − 37 = 27). Tân cộng nhầm thành 91.","en":"The missing number is the subtrahend, so subtract: 64 − 27 = 37 (check: 64 − 37 = 27). Tan mistakenly added."},
          {"loai":"day","o":[{"vi":"Tính: 64 + 27 = 91","en":"Compute: 64 + 27 = 91"},{"vi":"Kết luận: số cần tìm là 91","en":"Result: missing number is 91"}],"alt":{"vi":"Sơ đồ 2 bước của Tân: Tính 64 + 27 = 91; Kết luận số cần tìm là 91.","en":"Tan’s 2-step flow: Compute 64 + 27 = 91; Result missing number is 91."}}),
        q("fu-addsub-tt10", "m3-find-unknown", 3,
          {"vi":"Trong phép cộng ? + 19 = 54, ta tìm được số ở dấu ? là 35. Nếu giữ nguyên số 19 và tăng tổng thêm 10 thành ? + 19 = 64, số ở dấu ? đổi thế nào?","en":"In ? + 19 = 54, the missing number is 35. If 19 stays fixed and the sum rises by 10 to ? + 19 = 64, how does the missing number change?"},
          {"vi":"Tăng thêm 10, từ 35 lên 45","en":"Increases by 10, from 35 to 45"},
          [{"vi":"Giảm đi 10, từ 35 xuống còn 25","en":"Decreases by 10, from 35 down to 25","loi":{"vi":"Cách này đổi ngược chiều tăng giảm; con thử thay 25 + 19 xem có bằng 64 không nhé.","en":"This reverses the direction; try checking whether 25 + 19 equals 64."}},
            {"vi":"Vẫn giữ nguyên là 35 vì số 19 không đổi","en":"Stays 35 because 19 did not change","loi":{"vi":"Cách này nghĩ giữ nguyên một số thì số kia cũng giữ nguyên; 35 + 19 có bằng 64 không?","en":"This assumes keeping 19 fixed keeps ? fixed; does 35 + 19 equal 64?"}},
            {"vi":"Tăng thêm 19, từ 35 lên 54","en":"Increases by 19, from 35 to 54","loi":{"vi":"Cách này cộng thêm số hạng đã biết thay vì phần tổng tăng; con thử tính 54 + 19 xem ra bao nhiêu.","en":"This adds the fixed addend instead of the sum’s increase; check what 54 + 19 equals."}}],
          {"vi":"Khi giữ nguyên một số hạng (19) và tăng tổng thêm 10, số hạng còn lại cũng phải tăng thêm đúng 10: 64 − 19 = 45.","en":"Keeping one addend fixed at 19 and raising the sum by 10 raises the other addend by 10: 64 − 19 = 45."}),
        q("fu-muldiv-tt9", "m3-find-unknown", 0,
          {"vi":"Bạn Dung tìm số bị che trong phép chia ? : 7 = 8 theo sơ đồ sau. Nhận xét nào đúng?","en":"Dung finds the hidden number in ? : 7 = 8 as shown below. Which comment is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì tìm số trong phép chia phải lấy 8 + 7","en":"Wrong at step 1, because you should add 8 + 7","loi":{"vi":"Cách này dùng phép cộng cho phép chia; con thử đặt 15 vào ? : 7 = 8 xem có đúng không.","en":"This uses addition for division; check whether 15 : 7 equals 8."}},
            {"vi":"Sai bước 2, vì 8 × 7 phải bằng 54","en":"Wrong at step 2, because 8 × 7 should equal 54","loi":{"vi":"Cách này nhớ nhầm bảng nhân 8 với 9 × 6; con thử tính 7 × 7 = 49 rồi cộng thêm 7 xem.","en":"This confuses 8 × 7 with 9 × 6; try starting from 7 × 7 = 49 and adding 7."}},
            {"vi":"Sai bước 1, vì phải lấy 8 : 7 mới ra số bị chia","en":"Wrong at step 1, because you should divide 8 : 7","loi":{"vi":"Cách này làm số bị chia nhỏ hơn cả thương; trong phép chia hết, số bị chia thường lớn hơn hay bé hơn thương?","en":"This makes the dividend smaller than the quotient; when dividing by 7, is the dividend larger or smaller?"}}],
          {"vi":"Muốn tìm số bị chia, ta lấy thương nhân với số chia: 8 × 7 = 56. Thử lại 56 : 7 = 8 đúng nên Dung làm đúng hết.","en":"To find the dividend, multiply quotient by divisor: 8 × 7 = 56. Checking 56 : 7 = 8 confirms Dung is completely right."},
          {"loai":"day","o":[{"vi":"Tìm số bị chia: 8 × 7","en":"Find dividend: 8 × 7"},{"vi":"Tính: 8 × 7 = 56","en":"Compute: 8 × 7 = 56"},{"vi":"Thử lại: 56 : 7 = 8","en":"Check: 56 : 7 = 8"}],"alt":{"vi":"Sơ đồ 3 bước của Dung: Tìm số bị chia 8 × 7; Tính 8 × 7 = 56; Thử lại 56 : 7 = 8.","en":"Dung’s 3-step flow: Find dividend 8 × 7; Compute 8 × 7 = 56; Check 56 : 7 = 8."}}),
        q("fu-muldiv-tt10", "m3-find-unknown", 2,
          {"vi":"Trong phép nhân ? × 6 = 42, ta tìm được số ở dấu ? là 7. Nếu giữ nguyên thừa số 6 và tăng tích thêm 6 thành ? × 6 = 48, số ở dấu ? đổi thế nào?","en":"In ? × 6 = 42, the missing number is 7. If 6 stays fixed and the product rises by 6 to ? × 6 = 48, how does the missing number change?"},
          {"vi":"Tăng thêm 1, từ 7 lên 8","en":"Increases by 1, from 7 to 8"},
          [{"vi":"Tăng thêm 6, từ 7 lên 13","en":"Increases by 6, from 7 to 13","loi":{"vi":"Cách này cộng thẳng 6 vào thừa số; con thử kiểm tra 13 × 6 xem có bằng 48 không nhé.","en":"This adds 6 straight to the factor; check whether 13 × 6 equals 48."}},
            {"vi":"Giảm đi 1, từ 7 xuống còn 6","en":"Decreases by 1, from 7 down to 6","loi":{"vi":"Cách này đi ngược chiều; tích tăng từ 42 lên 48 thì thừa số cần lớn hơn hay nhỏ hơn 7?","en":"This moves the wrong way; when the product rises from 42 to 48, must the factor grow or shrink?"}},
            {"vi":"Gấp lên 6 lần, từ 7 lên 42","en":"Multiplies by 6, from 7 up to 42","loi":{"vi":"Cách này nhầm tích cũ làm thừa số mới; 48 chia cho 6 bằng mấy?","en":"This mistakes the old product for the new factor; what is 48 divided by 6?"}}],
          {"vi":"Tích tăng thêm đúng 6 tức là thêm 1 nhóm 6, nên thừa số ? chỉ tăng thêm 1: 48 : 6 = 8 (từ 7 lên 8).","en":"Adding 6 to the product adds 1 group of 6, so the factor increases by 1: 48 : 6 = 8 (from 7 to 8)."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3TimLoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
