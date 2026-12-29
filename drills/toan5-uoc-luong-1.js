/* Bộ luyện Toán 5 ước lượng, thử lại và chọn cách làm, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu (tt7: kết quả này có hợp lí không; tt8: chọn cách làm đúng, chưa cần ra kết quả).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoa4-toan5-uoc-luong.test.js.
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

  KL.toan5UocLuong1Drills = [
    {
      id: "toan5-ul-thap-phan-dien-tich", title: {"vi":"Toán 5 · Ước lượng, thử lại: số thập phân và đơn vị diện tích","en":"Maths 5 · Estimate and check: decimals and units of area"}, goal: GOAL,
      levels: [
        lv("m5-dc-place", "Hàng của số thập phân", "Decimal places"),
        lv("m5-dc-cmp", "So sánh số thập phân", "Comparing decimals"),
        lv("m5-dc-apply", "Số thập phân trong đời sống", "Decimals in daily life"),
        lv("m5-au-units", "Đổi m², ha, km²", "Converting m², ha and km²"),
        lv("m5-au-calc", "Tính và so sánh diện tích", "Working out and comparing areas"),
        lv("m5-au-apply", "Diện tích trong đời sống", "Areas in daily life")
      ],
      questions: [
        q("m5-dc-place-tt7", "m5-decimals", 1,
          {"vi":"Đọc số đo sợi dây 3,29 m (giả sử), An nói: “Chữ số 9 chỉ phần dây dài hơn chữ số 2, vì 9 lớn hơn 2.” An nói đúng hay sai?","en":"Reading a rope’s length of 3.29 m (made up), An says, “The digit 9 stands for a longer part than the digit 2, because 9 is greater than 2.” Is An right or wrong?"},
          {"vi":"Sai, vì 2 phần mười mét dài hơn 9 phần trăm mét","en":"Wrong, because 2 tenths of a metre is longer than 9 hundredths"},
          [{"vi":"Sai, vì 9 đứng cuối nên chỉ là 9 phần nghìn mét","en":"Wrong, because 9 is last, so it is just 9 thousandths of a metre","loi":{"vi":"Đếm xem chữ số 9 đứng thứ mấy sau dấu phẩy rồi gọi tên hàng.","en":"Count how many places after the point the 9 is, then name its place."}},
            {"vi":"Đúng, vì chữ số lớn hơn thì chỉ phần lớn hơn","en":"Right, because a greater digit always stands for a greater part","loi":{"vi":"Trong số 19, chữ số 1 và chữ số 9, chữ số nào chỉ phần lớn hơn?","en":"In the number 19, which stands for more, the 1 or the 9?"}},
            {"vi":"Đúng, vì càng xa dấu phẩy thì hàng càng lớn","en":"Right, because places get bigger further from the decimal point","loi":{"vi":"Một phần mười và một phần trăm của 1 mét, phần nào dài hơn? Thử chỉ trên thước.","en":"Which is longer, a tenth or a hundredth of a metre? Try showing it on a ruler."}}],
          {"vi":"Chữ số 2 ở hàng phần mười: 0,2 m = 20 cm. Chữ số 9 ở hàng phần trăm: 0,09 m = 9 cm. Phải xem hàng trước rồi mới xem chữ số.","en":"The 2 is in the tenths place: 0.2 m = 20 cm. The 9 is in the hundredths place: 0.09 m = 9 cm. Look at the place first, then the digit."}),
        q("m5-dc-place-tt8", "m5-decimals", 3,
          {"vi":"Trên tia số, đoạn từ 4 đến 5 đã chia thành 10 phần bằng nhau. Muốn đánh dấu đúng số 4,37 thì làm tiếp cách nào?","en":"On a number line, the part from 4 to 5 is already split into 10 equal parts. What should you do next to mark 4.37 exactly?"},
          {"vi":"Chia đoạn từ 4,3 đến 4,4 thành 10 phần, lấy vạch thứ 7","en":"Split 4.3 to 4.4 into 10 parts and take the 7th mark"},
          [{"vi":"Chia đoạn từ 4,7 đến 4,8 thành 10 phần, lấy vạch thứ 3","en":"Split 4.7 to 4.8 into 10 parts and take the 3rd mark","loi":{"vi":"Trong 4,37, chữ số nào ở hàng phần mười?","en":"In 4.37, which digit is in the tenths place?"}},
            {"vi":"Chia đoạn từ 4,3 đến 4,4 thành 7 phần, lấy vạch cuối","en":"Split 4.3 to 4.4 into 7 parts and take the last mark","loi":{"vi":"Vạch cuối của đoạn này là số nào? Nó đã có tên trên tia số chưa?","en":"What number is at the last mark of this part? Does it already have a name?"}},
            {"vi":"Lấy vạch thứ 3 sau số 4 rồi đếm thêm 7 vạch nữa","en":"Take the 3rd mark after 4, then count 7 more marks","loi":{"vi":"Mỗi vạch đang có là một phần mười. Đếm như vậy thì tới số nào?","en":"Each mark now is one tenth. Counting this way, which number do you reach?"}}],
          {"vi":"4,37 gồm 4 đơn vị, 3 phần mười và 7 phần trăm. Nó nằm giữa 4,3 và 4,4; chia tiếp đoạn này thành 10 phần thì mỗi phần là 1 phần trăm.","en":"4.37 is 4 ones, 3 tenths and 7 hundredths. It lies between 4.3 and 4.4; splitting that part into 10 makes each piece 1 hundredth."}),
        q("m5-dc-cmp-tt7", "m5-decimals", 0,
          {"vi":"Nhìn bảng ghi lượng nước giả sử của ba chai, Vy nói Chai B nhiều nước nhất dù số 0,5 có ít chữ số nhất. Ý kiến của Vy đúng hay sai?","en":"Looking at the table of made-up water amounts in three bottles, Vy says Bottle B holds the most even though 0.5 has the fewest digits. Is Vy right or wrong?"},
          {"vi":"Đúng, vì hàng phần mười là 5, lớn hơn 4 ở hai chai kia","en":"Right, because its tenths digit is 5, larger than 4 in the others"},
          [{"vi":"Đúng, vì ít chữ số sau dấu phẩy thì số càng lớn","en":"Right, because fewer digits after the point always makes a larger number","loi":{"vi":"Lí do này không đúng với mọi số thập phân. Thử so sánh 0,3 với 0,48 xem số ít chữ số hơn có lớn hơn không.","en":"That rule does not always hold. Compare 0.3 with 0.48 to see if fewer digits always means larger."}},
            {"vi":"Sai, vì 425 lớn hơn 48 và 5 nên Chai A nhiều nhất","en":"Wrong, because 425 is larger than 48 and 5 so Bottle A holds most","loi":{"vi":"Cách này bỏ dấu phẩy và coi như số tự nhiên. Thử viết thêm 0 ở cuối để cả ba số đều có ba chữ số sau dấu phẩy.","en":"This ignores the decimal point and compares whole numbers. Add trailing zeros so all three numbers have three decimal places."}},
            {"vi":"Sai, vì 48 lớn hơn 5 nên Chai C nhiều nước hơn Chai B","en":"Wrong, because 48 is larger than 5 so Bottle C beats Bottle B","loi":{"vi":"Số 0,48 tính theo phần trăm, còn 0,5 tính theo phần mười. Hãy đổi 0,5 thành số có hai chữ số sau dấu phẩy rồi so lại.","en":"0.48 counts hundredths while 0.5 counts tenths. Rewrite 0.5 with two decimal places and compare again."}}],
          {"vi":"Cả ba số đều có phần nguyên là 0. So hàng phần mười: 5 lớn hơn 4 nên 0,5 lớn hơn cả 0,425 và 0,48 (vì 0,500 lớn hơn 0,480 và 0,425).","en":"All three have whole part 0. Comparing tenths, 5 beats 4, so 0.5 is larger than both 0.425 and 0.48 (0.500 beats 0.480 and 0.425)."},
          {"loai":"bang","cot":[{"vi":"Chai","en":"Bottle"},{"vi":"Lượng nước","en":"Water"}],"hang":[[{"vi":"Chai A","en":"Bottle A"},{"vi":"0,425 lít","en":"0.425 l"}],[{"vi":"Chai B","en":"Bottle B"},{"vi":"0,5 lít","en":"0.5 l"}],[{"vi":"Chai C","en":"Bottle C"},{"vi":"0,48 lít","en":"0.48 l"}]],"alt":{"vi":"Bảng 3 chai nước: Chai A 0,425 lít, Chai B 0,5 lít, Chai C 0,48 lít.","en":"Table of 3 bottles: Bottle A 0.425 litres, Bottle B 0.5 litres, Bottle C 0.48 litres."}}),
        q("m5-dc-cmp-tt8", "m5-decimals", 2,
          {"vi":"Muốn so sánh nhanh hai số 2,7 và 2,685 mà không bị đánh lừa bởi số chữ số, cách làm nào dưới đây luôn đúng?","en":"To compare 2.7 and 2.685 quickly without being fooled by digit count, which method always works?"},
          {"vi":"Viết 2,7 thành 2,700 rồi so từng hàng từ trái sang phải","en":"Rewrite 2.7 as 2.700 and compare place by place from the left"},
          [{"vi":"Bỏ dấu phẩy ở cả hai số rồi so 27 với 2 685","en":"Drop both decimal points and compare 27 with 2 685","loi":{"vi":"Bỏ dấu phẩy khi số chữ số thập phân khác nhau làm hai số phóng to không đều. Thử thêm chữ số 0 ở tận cùng cho đều hàng.","en":"Dropping points when decimal lengths differ scales the numbers unevenly. Try matching decimal places with trailing zeros first."}},
            {"vi":"Chèn hai chữ số 0 ngay sau dấu phẩy để 2,7 thành 2,007","en":"Insert two zeros right after the point to make 2.7 into 2.007","loi":{"vi":"Chèn chữ số 0 ngay sau dấu phẩy đẩy chữ số 7 sang hàng khác và đổi giá trị số. Kiểm tra vị trí thêm 0 không đổi giá trị.","en":"Inserting zeros right after the point shifts 7 to a smaller place. Check where adding zeros keeps the value unchanged."}},
            {"vi":"Đếm tổng số chữ số, số nào nhiều chữ số hơn thì lớn","en":"Count total digits in each number and pick the one with more digits","loi":{"vi":"Quy tắc đếm chữ số chỉ đúng với số tự nhiên. Thử áp dụng quy tắc đó cho 0,9 và 0,125 xem có đúng không.","en":"Counting digits only works for whole numbers. Test that rule on 0.9 and 0.125 to see if it holds."}}],
          {"vi":"Thêm chữ số 0 vào tận cùng phần thập phân không làm đổi giá trị: 2,7 = 2,700. So từ trái sang phải thấy 7 phần mười lớn hơn 6 phần mười nên 2,7 lớn hơn 2,685.","en":"Adding trailing zeros leaves value unchanged: 2.7 = 2.700. Comparing from the left, 7 tenths beats 6 tenths, so 2.7 is greater than 2.685."}),
        q("m5-dc-apply-tt7", "m5-decimals", 2,
          {"vi":"Bảng ghi số đo bốn đồ vật của lớp (giả sử). Có một số đo bị đặt nhầm dấu phẩy nên không thể đúng ngoài đời. Đó là số đo của vật nào?","en":"The table lists measurements of four classroom items (made up). One has the decimal point in the wrong place, so it cannot be true in real life. Which item is it?"},
          {"vi":"Bút chì chưa gọt","en":"The new pencil"},
          [{"vi":"Quyển vở mỏng","en":"The thin notebook","loi":{"vi":"0,6 cm là 6 mm. So với bề dày một quyển vở thật.","en":"0.6 cm is 6 mm. Compare it with the thickness of a notebook you have."}},
            {"vi":"Mặt bàn học","en":"The desk","loi":{"vi":"0,7 m là 70 cm. So với chỗ thắt lưng của con khi đứng.","en":"0.7 m is 70 cm. Compare it with your waist height when you stand."}},
            {"vi":"Chai nước nhỏ","en":"The small bottle","loi":{"vi":"Hai chai như vậy được 1 lít. Tìm trong nhà xem có chai cỡ ấy không.","en":"Two of these make 1 litre. Look at home for a bottle of that size."}}],
          {"vi":"1,75 cm chỉ dài bằng khoảng bề ngang ngón tay cái, không thể là bút chì mới. Số đúng phải là 17,5 cm: dấu phẩy bị đặt lệch một hàng.","en":"1.75 cm is only about the width of a thumb, so it cannot be a new pencil. It should be 17.5 cm: the decimal point is one place off."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Item"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Vở mỏng","en":"Notebook"},{"vi":"Dày 0,6 cm","en":"0.6 cm thick"}],[{"vi":"Bút chì mới","en":"New pencil"},{"vi":"Dài 1,75 cm","en":"1.75 cm long"}],[{"vi":"Mặt bàn","en":"Desk"},{"vi":"Cao 0,7 m","en":"0.7 m high"}],[{"vi":"Chai nhỏ","en":"Small bottle"},{"vi":"0,5 lít","en":"0.5 litres"}]],"alt":{"vi":"Bảng số đo: vở mỏng dày 0,6 cm, bút chì mới dài 1,75 cm, mặt bàn cao 0,7 m, chai nhỏ 0,5 lít.","en":"Table of measurements: notebook 0.6 cm thick, new pencil 1.75 cm long, desk 0.7 m high, small bottle 0.5 litres."}}),
        q("m5-dc-apply-tt8", "m5-decimals", 0,
          {"vi":"Mẹ cần mua quả nặng gần 3,5 kg nhất. Dưa hấu nặng 3,42 kg và mít nặng 3,61 kg. Cách tính nào giúp chọn đúng quả gần 3,5 kg hơn?","en":"Mum wants the fruit closest to 3.5 kg. A watermelon is 3.42 kg and a jackfruit is 3.61 kg. Which calculation finds the closer one?"},
          {"vi":"Tính 3,50 − 3,42 và 3,61 − 3,50 rồi chọn hiệu bé hơn","en":"Find 3.50 − 3.42 and 3.61 − 3.50, then pick the smaller gap"},
          [{"vi":"Chọn quả nào nặng hơn 3,5 kg vì quả ấy chắc chắn đủ cân","en":"Pick whichever is heavier than 3.5 kg, as it is surely enough","loi":{"vi":"Mẹ cần quả nặng ít nhất 3,5 kg hay quả gần 3,5 kg nhất?","en":"Does Mum want at least 3.5 kg, or the one nearest to 3.5 kg?"}},
            {"vi":"Cộng 3,42 với 3,61 rồi chia đôi để tìm quả gần hơn","en":"Add 3.42 and 3.61 and halve it to find which fruit is closer","loi":{"vi":"Trung bình cộng chỉ cho số nằm giữa hai quả chứ chưa cho độ lệch từng quả với 3,5 kg. Thử tính hiệu từng quả với 3,50.","en":"The average gives the midpoint between the two fruits rather than each gap from 3.5 kg. Try subtracting to find each gap."}},
            {"vi":"So trực tiếp 42 với 61 ở phần thập phân, chọn số bé","en":"Compare 42 and 61 directly in the decimal parts and pick the smaller","loi":{"vi":"Số phần trăm bé hơn không luôn gần 50 phần trăm hơn (ví dụ 3,05 xa 3,50 hơn 3,61). Hãy so khoảng cách tới 3,50.","en":"A smaller decimal part is not always closer to 0.50 (for example 3.05 is further than 3.61). Compare distances to 3.50."}}],
          {"vi":"Viết 3,5 thành 3,50 rồi tìm độ lệch: dưa hấu lệch 3,50 − 3,42 = 0,08 kg, mít lệch 3,61 − 3,50 = 0,11 kg. Hiệu 0,08 bé hơn nên dưa hấu gần hơn.","en":"Rewrite 3.5 as 3.50 and find both gaps: 3.50 − 3.42 = 0.08 kg and 3.61 − 3.50 = 0.11 kg. The smaller gap wins."}),
        q("m5-au-units-tt7", "m5-area-units", 3,
          {"vi":"Đọc tin một khu sân trường rộng 1 ha, Hùng nói 1 ha chỉ bằng hình vuông cạnh 10 m, tức khoảng 100 m². Lời Hùng nói đúng hay sai?","en":"Reading that a school ground covers 1 ha, Hung says 1 ha is just a 10 m square, about 100 m². Is Hung right or wrong?"},
          {"vi":"Sai, vì 1 ha là hình vuông cạnh 100 m, tức 10 000 m²","en":"Wrong, because 1 ha is a 100 m square, covering 10 000 m²"},
          [{"vi":"Sai, vì 1 ha có cạnh 1 km, rộng 1 000 000 m²","en":"Wrong, because 1 ha is a 1 000 m square, covering 1 000 000 m²","loi":{"vi":"Hình vuông cạnh 1 000 m (1 km) ứng với một đơn vị lớn hơn héc-ta. Hãy kiểm tra lại cạnh của hình vuông 1 ha là bao nhiêu mét.","en":"A 1 000 m (1 km) square matches a larger unit than a hectare. Re-check the side length of a 1 ha square."}},
            {"vi":"Đúng, vì 1 ha bằng 100 m² nên vừa bằng một mảnh sân nhỏ","en":"Right, because 1 ha equals 100 m², the size of a small yard","loi":{"vi":"Số 100 m là độ dài cạnh chứ không phải diện tích. Hãy nhân cạnh 100 m với chính nó để tìm số mét vuông của 1 ha.","en":"100 m is the side length, not the area. Multiply 100 m by 100 m to find how many square metres make 1 ha."}},
            {"vi":"Đúng, vì mỗi bậc đơn vị diện tích chỉ cách nhau đúng 10 lần","en":"Right, because each step between area units is only 10 times","loi":{"vi":"Cách nghĩ này nhầm đơn vị độ dài với đơn vị diện tích. Hãy xem lại khi cạnh gấp 10 lần thì diện tích gấp mấy lần.","en":"This confuses length units with area units. Check how many times larger area grows when each side is 10 times longer."}}],
          {"vi":"1 ha là diện tích hình vuông cạnh 100 m, nên 1 ha = 100 × 100 = 10 000 m² (lớn gấp 100 lần hình vuông cạnh 10 m).","en":"1 ha is the area of a 100 m square, so 1 ha = 100 × 100 = 10 000 m², which is 100 times larger than a 10 m square."}),
        q("m5-au-units-tt8", "m5-area-units", 1,
          {"vi":"Muốn đổi 2,4 km² ra mét vuông mà không quên chữ số 0, nhóm bạn nêu bốn cách đổi như bảng. Cách làm nào cho kết quả đúng?","en":"To convert 2.4 km² into square metres without dropping zeros, a group lists four methods in the table. Which method gives the right result?"},
          {"vi":"Cách 3","en":"Way 3"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Số 1 000 là hệ số đổi độ dài từ km ra m. Hãy kiểm tra khi đổi diện tích từ km² sang m² phải nhân 1 000 mấy lần.","en":"1 000 converts length from km to m. Check how many times you multiply by 1 000 when converting area from km² to m²."}},
            {"vi":"Cách 2","en":"Way 2","loi":{"vi":"Nhân với 100 mới đưa từ km² xuống đơn vị héc-ta. Hãy kiểm tra xem từ héc-ta xuống mét vuông cần nhân thêm bao nhiêu nữa.","en":"Multiplying by 100 only reaches hectares. Check what else you must multiply by to go from hectares to square metres."}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Đổi từ đơn vị lớn sang đơn vị bé thì số đo phải tăng lên hay giảm đi. Hãy kiểm tra lại phép tính ở hàng đó.","en":"Converting from a larger unit to a smaller unit makes the number bigger or smaller? Check the operation in that row."}}],
          {"vi":"Vì 1 km² = 100 ha và 1 ha = 10 000 m², nên đổi 2,4 km² ra m² ta nhân 100 (được 240 ha) rồi nhân tiếp 10 000 (được 2 400 000 m²).","en":"Since 1 km² = 100 ha and 1 ha = 10 000 m², multiply 2.4 by 100 (240 ha) and then by 10 000 (2 400 000 m²)."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Bước 1","en":"Step 1"},{"vi":"Bước 2","en":"Step 2"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},{"vi":"Nhân 1 000","en":"× 1 000"},{"vi":"Xong","en":"Done"}],[{"vi":"Cách 2","en":"Way 2"},{"vi":"Nhân 100","en":"× 100"},{"vi":"Xong","en":"Done"}],[{"vi":"Cách 3","en":"Way 3"},{"vi":"Nhân 100","en":"× 100"},{"vi":"× 10 000","en":"× 10 000"}],[{"vi":"Cách 4","en":"Way 4"},{"vi":"Chia 100","en":": 100"},{"vi":": 10 000","en":": 10 000"}]],"alt":{"vi":"Bảng 3 cột: Cách 1 nhân 1 000; Cách 2 nhân 100; Cách 3 nhân 100 rồi nhân 10 000; Cách 4 chia 100 rồi chia 10 000.","en":"3-column table: Way 1 × 1 000; Way 2 × 100; Way 3 × 100 then × 10 000; Way 4 : 100 then : 10 000."}}),
        q("m5-au-calc-tt7", "m5-area-units", 1,
          {"vi":"Biểu đồ ghi diện tích trồng cây giả sử ở bốn khu đồi. Có người cộng nhẩm rồi bảo tổng diện tích cả bốn khu bằng 14 km². Kết luận đó có hợp lí không?","en":"The chart shows made-up planted areas across four hills. Someone adds them up and claims the total is 14 km². Does that claim hold up?"},
          {"vi":"Không, vì tổng là 140 ha, đổi ra chỉ bằng 1,4 km²","en":"No, because the total is 140 ha, which equals only 1.4 km²"},
          [{"vi":"Có, vì tổng là 140 ha và cứ 10 ha bằng 1 km²","en":"Yes, because the total is 140 ha and every 10 ha makes 1 km²","loi":{"vi":"Cách đổi này chia cho 10 thay vì số héc-ta trong 1 km². Hãy kiểm tra lại xem 1 km² gồm bao nhiêu héc-ta.","en":"This divides by 10 instead of the hectares in 1 km². Re-check how many hectares make 1 km²."}},
            {"vi":"Không, vì tổng là 140 ha nên đổi ra phải tới 14 000 km²","en":"No, because 140 ha converts to 14 000 km²","loi":{"vi":"Đổi từ đơn vị bé (ha) sang đơn vị lớn (km²) thì số đo phải nhỏ lại chứ không nhân thêm. Thử kiểm tra chiều chia hay nhân.","en":"Converting from a smaller unit (ha) to a larger one (km²) makes the number smaller. Check whether to divide or multiply."}},
            {"vi":"Có, vì tổng vượt 100 ha nên lớn hơn 10 km²","en":"Yes, because the four hills total over 100 ha so over 10 km²","loi":{"vi":"Mốc 100 ha ứng với bao nhiêu km²? Hãy đối chiếu 100 ha với 1 km² rồi ước lượng lại 140 ha.","en":"How many km² does 100 ha equal? Match 100 ha to 1 km², then re-estimate 140 ha."}}],
          {"vi":"Tổng bốn khu là 30 + 50 + 40 + 20 = 140 ha. Vì 1 km² = 100 ha nên 140 ha = 140 : 100 = 1,4 km², không thể là 14 km².","en":"The four hills total 30 + 50 + 40 + 20 = 140 ha. Since 1 km² = 100 ha, 140 ha = 140 : 100 = 1.4 km², not 14 km²."},
          {"loai":"cot","donVi":{"vi":"ha","en":"ha"},"vach":10,"cot":[{"so":30,"nhan":{"vi":"Khu A","en":"Hill A"}},{"so":50,"nhan":{"vi":"Khu B","en":"Hill B"}},{"so":40,"nhan":{"vi":"Khu C","en":"Hill C"}},{"so":20,"nhan":{"vi":"Khu D","en":"Hill D"}}],"alt":{"vi":"Biểu đồ cột đơn vị ha, mỗi vạch 10 ha: Khu A 30 ha, Khu B 50 ha, Khu C 40 ha, Khu D 20 ha.","en":"Bar chart in ha, step 10 ha: Hill A 30 ha, Hill B 50 ha, Hill C 40 ha, Hill D 20 ha."}}),
        q("m5-au-calc-tt8", "m5-area-units", 3,
          {"vi":"Một cánh đồng hình chữ nhật dài 400 m, rộng 250 m. Bình tính diện tích theo héc-ta như sơ đồ ba bước nhưng ra kết quả quá lớn. Sơ đồ sai ngay từ bước nào?","en":"A rectangular field is 400 m by 250 m. Binh finds its area in hectares using this chart but gets a huge answer. Which step goes wrong first?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử nhân ngược hoặc nhẩm 4 × 25 rồi thêm đủ các chữ số 0 xem có khớp không.","en":"Work out 4 × 25 and put back all the zeros. Does it match?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Ô này chỉ chép lại kết quả đã có. Câu hỏi cần chỗ sai xuất hiện đầu tiên.","en":"This box only copies a result already found. The question asks where the mistake first appears."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Thử đổi ngược 100 ha ra mét vuông rồi so với ô đầu tiên.","en":"Change 100 ha back into square metres and compare it with the first box."}}],
          {"vi":"Bước 1 đúng: 400 × 250 = 100 000 m². Bước 2 sai vì 1 ha = 10 000 m² nên phải chia 100 000 cho 10 000 (ra 10 ha), không chia 1 000.","en":"Step 1 is right: 400 × 250 = 100 000 m². Step 2 is wrong because 1 ha = 10 000 m², so you divide by 10 000 (giving 10 ha), not 1 000."},
          {"loai":"day","o":[{"vi":"1. 400×250 = 100 000 m²","en":"1. 400×250 = 100 000 m²"},{"vi":"2. Chia 100 000 cho 1 000","en":"2. Divide 100 000 by 1 000"},{"vi":"3. Đáp số: 100 ha","en":"3. Answer: 100 ha"}],"alt":{"vi":"Sơ đồ 3 bước: 1. 400 × 250 = 100 000 m² → 2. Lấy 100 000 : 1 000 → 3. Đáp số: 100 ha.","en":"3-step chart: 1. 400 × 250 = 100 000 m² → 2. Divide 100 000 : 1 000 → 3. Answer: 100 ha."}}),
        q("m5-au-apply-tt7", "m5-area-units", 0,
          {"vi":"Một công viên hình vuông có cạnh dài 200 m. Mai bảo công viên này rộng 4 ha, gấp bốn lần một khu đất hình vuông cạnh 100 m. Mai nói đúng hay sai?","en":"A square park has 200 m sides. Mai says it covers 4 ha, four times larger than a 100 m square plot. Is Mai right or wrong?"},
          {"vi":"Đúng, vì cạnh gấp đôi nên diện tích gấp 4 lần","en":"Right, because doubling the side makes area 2 × 2 = 4 times bigger"},
          [{"vi":"Đúng, vì chu vi 800 m chia 200 ra đúng 4 ha","en":"Right, because the 800 m perimeter divided by 200 gives 4 ha","loi":{"vi":"Lí do này trộn lẫn chu vi với diện tích. Hãy tính trực tiếp diện tích 200 × 200 m² rồi chia cho 10 000 m².","en":"This mixes up perimeter and area. Multiply 200 × 200 m² directly and convert to hectares."}},
            {"vi":"Sai, vì cạnh gấp đôi nên diện tích gấp 2 lần là 2 ha","en":"Wrong, because 200 m is twice 100 m so area is only 2 ha","loi":{"vi":"Thử vẽ một hình vuông chia thành 2 hàng, mỗi hàng 2 ô 1 ha rồi đếm tổng số ô vuông bên trong.","en":"Sketch a square split into 2 rows of 2 one-hectare squares and count how many squares fit inside."}},
            {"vi":"Sai, vì 200 × 200 = 40 000 m², đổi ra là 40 ha","en":"Wrong, because 200 × 200 = 40 000 m², which equals 40 ha","loi":{"vi":"Số mét vuông đã đúng nhưng bước đổi sang héc-ta bị lệch một chữ số 0. Hãy chia 40 000 cho 10 000.","en":"The square metres are right, but the hectare conversion is off by one zero. Divide 40 000 by 10 000."}}],
          {"vi":"Hình vuông cạnh 100 m rộng 1 ha. Khi cạnh gấp đôi lên 200 m, diện tích là 200 × 200 = 40 000 m² = 4 ha, gấp 2 × 2 = 4 lần.","en":"A 100 m square is 1 ha. Doubling the side to 200 m gives 200 × 200 = 40 000 m² = 4 ha, which is 2 × 2 = 4 times larger."}),
        q("m5-au-apply-tt8", "m5-area-units", 2,
          {"vi":"Bác Năm muốn mua lưới rào kín xung quanh thửa ruộng hình chữ nhật dài 250 m, rộng 160 m. Phép tính nào giúp bác tìm đúng số mét lưới cần mua?","en":"Uncle Nam wants to fence all the way around a 250 m by 160 m rectangular rice field. Which calculation finds the metres of fence needed?"},
          {"vi":"Tính chu vi (250 + 160) × 2 để ra số mét hàng rào","en":"Find the perimeter (250 + 160) × 2 to get metres of fence"},
          [{"vi":"Tính diện tích 250 × 160 rồi đổi ra héc-ta để mua lưới","en":"Find the area 250 × 160 and convert to hectares for the fence","loi":{"vi":"Diện tích đo phần mặt ruộng bên trong, còn hàng rào chạy dọc bốn cạnh ngoài. Hãy kiểm tra đại lượng đo bằng mét hay héc-ta.","en":"Area measures the inside of the field, while a fence runs around the outer edges. Check which measurement uses metres."}},
            {"vi":"Cộng một chiều dài với một chiều rộng là 250 + 160 mét","en":"Add one length and one width, 250 + 160 metres","loi":{"vi":"Cách tính này mới rào được nửa vòng quanh thửa ruộng. Hãy đếm xem hình chữ nhật có mấy chiều dài và mấy chiều rộng.","en":"This only fences half the field. Count how many long sides and short sides a rectangle has."}},
            {"vi":"Lấy 250 × 160 rồi chia 2 ra độ dài bốn cạnh","en":"Multiply 250 × 160 and divide by 2 for the four outer sides","loi":{"vi":"Nhân chiều dài với chiều rộng luôn cho diện tích chứ không phải độ dài đường viền. Hãy dùng phép cộng các cạnh ngoài.","en":"Multiplying length by width gives area, not border length. Use addition of the outer sides instead."}}],
          {"vi":"Rào quanh ruộng là tính chu vi (đơn vị mét), không phải diện tích (ha). Hình chữ nhật có 2 cạnh dài và 2 cạnh rộng nên cần (250 + 160) × 2 = 820 m lưới.","en":"Fencing around a field requires perimeter in metres, not area in hectares. A rectangle has two lengths and two widths: (250 + 160) × 2 = 820 m."})
      ]
    },
    {
      id: "toan5-ul-ban-do-ti-so", title: {"vi":"Toán 5 · Ước lượng, thử lại: tỉ lệ bản đồ, hiệu và tỉ số","en":"Maths 5 · Estimate and check: map scale, difference and ratio"}, goal: GOAL,
      levels: [
        lv("m5-sc-real", "Từ bản đồ ra độ dài thật", "From the map to real lengths"),
        lv("m5-sc-draw", "Từ độ dài thật ra bản đồ", "From real lengths to the map"),
        lv("m5-dr-solve", "Tìm hai số khi biết hiệu và tỉ số", "Finding two numbers from difference and ratio"),
        lv("m5-dr-apply", "Dùng hiệu và tỉ số", "Using difference and ratio")
      ],
      questions: [
        q("m5-sc-real-tt7", "m5-map-scale", 2,
          {"vi":"Hình vẽ hai chặng đường từ nhà tới công viên trên bản đồ tỉ lệ 1 : 1 000 (giả sử). Có bạn kết luận ngoài đời đường dài 8 km. Kết luận có hợp lí không?","en":"The diagram shows two road segments from home to the park on a 1 : 1 000 map (made up). Someone concludes the real road is 8 km long. Is that reasonable?"},
          {"vi":"Không, vì 1 cm ứng với 10 m nên đường dài 80 m","en":"No, because 1 cm stands for 10 m, so it is 80 m"},
          [{"vi":"Không, vì 1 cm ứng với 100 m nên đường dài 800 m","en":"No, because 1 cm stands for 100 m, so it is 800 m","loi":{"vi":"Số 100 m ứng với 10 000 cm chứ không phải 1 000 cm. Hãy đổi 1 000 cm sang mét bằng cách chia cho 100.","en":"100 m is 10 000 cm, not 1 000 cm. Convert 1 000 cm to metres by dividing by 100."}},
            {"vi":"Không, vì phải nhân 3 × 5 được 15 cm trước đã","en":"No, because you must first multiply 3 × 5 to get 15 cm","loi":{"vi":"Hai chặng nối tiếp nhau thì độ dài tổng phải cộng lại chứ không nhân. Hãy cộng 3 cm với 5 cm trước khi đổi.","en":"Segments placed end to end are added, not multiplied. Add 3 cm and 5 cm first before scaling."}},
            {"vi":"Có, vì 1 cm trên giấy ứng với 1 km ngoài đời","en":"Yes, because 1 cm on paper stands for 1 km in real life","loi":{"vi":"Số 1 000 là hệ số đổi mét sang ki-lô-mét, không phải xăng-ti-mét sang ki-lô-mét. Hãy đổi 1 000 cm ra mét trước.","en":"1 000 converts metres to kilometres, not centimetres to kilometres. Convert 1 000 cm into metres first."}}],
          {"vi":"Tổng trên bản đồ là 3 + 5 = 8 cm. Với tỉ lệ 1 : 1 000, đường thật là 8 × 1 000 = 8 000 cm = 80 m, ngắn hơn 8 km.","en":"Total map length is 3 + 5 = 8 cm. At 1 : 1 000, real length is 8 × 1 000 = 8 000 cm = 80 m, 100 times shorter than 8 km."},
          {"loai":"duong","duong":[{"ten":{"vi":"Nhà → Công viên","en":"Home → Park"},"chang":[{"vi":"3 cm","en":"3 cm"},{"vi":"5 cm","en":"5 cm"}]}],"alt":{"vi":"Đường đi từ Nhà tới Công viên trên bản đồ gồm hai chặng liên tiếp: 3 cm và 5 cm.","en":"Map route from Home to Park with two consecutive segments: 3 cm and 5 cm."}}),
        q("m5-sc-real-tt8", "m5-map-scale", 0,
          {"vi":"Đường A và đường B nằm trên hai bản đồ khác tỉ lệ, số đo ghi trong bảng (giả sử). Muốn biết ngoài đời đường nào dài hơn, nên làm cách nào?","en":"Road A and Road B are on two maps with different scales, as in the table (made up). How can you tell which road is longer in real life?"},
          {"vi":"Tính độ dài thật của từng đường rồi so hai kết quả","en":"Work out the real length of each road, then compare the two"},
          [{"vi":"So 4 cm với 3 cm, đường nào vẽ dài hơn thì dài hơn","en":"Compare 4 cm with 3 cm; the longer line is the longer road","loi":{"vi":"Hai bản đồ có thu nhỏ như nhau không? 1 cm ở mỗi bản đồ ứng với bao nhiêu mét?","en":"Do the maps shrink by the same amount? How many metres is 1 cm on each?"}},
            {"vi":"Chỉ so tỉ lệ: bản đồ 1 : 20 000 thì đường dài hơn","en":"Compare only the scales: the road on the 1 : 20 000 map is longer","loi":{"vi":"Nếu trên bản đồ 1 : 20 000 có đường chỉ dài 1 cm thì cách này còn đúng không?","en":"If a road were only 1 cm long on the 1 : 20 000 map, would this still work?"}},
            {"vi":"Lấy 10 000 : 4 và 20 000 : 3 rồi so hai thương","en":"Work out 10 000 : 4 and 20 000 : 3, then compare the quotients","loi":{"vi":"1 cm ứng với 10 000 cm thì 4 cm ứng với nhiều hơn hay ít hơn 10 000 cm?","en":"If 1 cm stands for 10 000 cm, do 4 cm stand for more or less than that?"}}],
          {"vi":"Hai bản đồ thu nhỏ khác nhau nên phải đổi ra độ dài thật: A là 4 × 10 000 = 40 000 cm = 400 m, B là 3 × 20 000 = 60 000 cm = 600 m.","en":"The maps shrink by different amounts, so find real lengths: A is 4 × 10 000 = 40 000 cm = 400 m; B is 3 × 20 000 = 60 000 cm = 600 m."},
          {"loai":"bang","cot":[{"vi":"Nét vẽ","en":"Line"},{"vi":"Tỉ lệ bản đồ","en":"Map scale"}],"hang":[[{"vi":"A dài 4 cm","en":"A: 4 cm"},"1 : 10 000"],[{"vi":"B dài 3 cm","en":"B: 3 cm"},"1 : 20 000"]],"alt":{"vi":"Bảng: đường A vẽ dài 4 cm, tỉ lệ 1 : 10 000; đường B vẽ dài 3 cm, tỉ lệ 1 : 20 000.","en":"Table: Road A is drawn 4 cm long at 1 : 10 000; Road B is drawn 3 cm long at 1 : 20 000."}}),
        q("m5-sc-draw-tt7", "m5-map-scale", 3,
          {"vi":"Cần vẽ đoạn đường dài 600 m lên khung vở rộng tối đa 15 cm. Bình nói chọn tỉ lệ 1 : 2 000 thì vẽ vừa gọn trong khung. Ý kiến của Bình đúng hay sai?","en":"A 600 m road must fit inside a 15 cm notebook frame. Binh says scale 1 : 2 000 will fit neatly. Is Binh right or wrong?"},
          {"vi":"Sai, vì đoạn vẽ dài tới 30 cm, gấp đôi khung vở 15 cm","en":"Wrong, because the drawing is 30 cm long, twice the 15 cm frame"},
          [{"vi":"Sai, vì đoạn vẽ chỉ dài 3 cm nên quá nhỏ","en":"Wrong, because the drawing is only 3 cm long, far too tiny","loi":{"vi":"Cách tính này thiếu một chữ số 0 khi đổi 600 m ra xăng-ti-mét. Hãy nhân 600 với 100 trước rồi mới chia cho 2 000.","en":"This misses a zero when converting 600 m to centimetres. Multiply 600 by 100 first, then divide by 2 000."}},
            {"vi":"Đúng, vì 2 000 lớn hơn 600 nên chắc chắn vừa khung","en":"Right, because 2 000 beats 600 so the line must fit under 15 cm","loi":{"vi":"Không so trực tiếp 600 m với số 2 000 khi chưa đổi sang xăng-ti-mét. Hãy đổi 600 m thành 60 000 cm rồi chia cho 2 000.","en":"Do not compare 600 m directly with 2 000 before converting units. Change 600 m to 60 000 cm, then divide by 2 000."}},
            {"vi":"Đúng, vì 1 cm là 200 m nên 600 m vẽ 3 cm","en":"Right, because each 1 cm is 200 m so 600 m draws as 3 cm","loi":{"vi":"Với tỉ lệ 1 : 2 000, 1 cm ứng với 2 000 cm. Hãy đổi 2 000 cm sang mét xem là 20 m hay 200 m.","en":"At 1 : 2 000, 1 cm equals 2 000 cm. Convert 2 000 cm to metres to check whether it is 20 m or 200 m."}}],
          {"vi":"Đổi 600 m = 60 000 cm. Theo tỉ lệ 1 : 2 000, độ dài trên giấy là 60 000 : 2 000 = 30 cm, dài gấp đôi khung 15 cm nên không vừa.","en":"Convert 600 m = 60 000 cm. At 1 : 2 000, the map length is 60 000 : 2 000 = 30 cm, twice the 15 cm frame, so it does not fit."}),
        q("m5-sc-draw-tt8", "m5-map-scale", 1,
          {"vi":"Muốn vẽ con đường dài 2 km vừa khít khung giấy rộng 10 cm. Phép tính nào cho biết phải thu nhỏ bao nhiêu lần?","en":"You want a 2 km road to fit exactly across a 10 cm frame. Which calculation tells you how many times to shrink it?"},
          {"vi":"Đổi 2 km ra xăng-ti-mét rồi chia cho 10","en":"Change 2 km into centimetres, then divide by 10"},
          [{"vi":"Đổi 2 km ra mét rồi chia cho 10","en":"Change 2 km into metres, then divide by 10","loi":{"vi":"Lấy mét chia cho xăng-ti-mét thì hai số đã cùng đơn vị chưa?","en":"If you divide metres by centimetres, are the units the same?"}},
            {"vi":"Đổi 2 km ra xăng-ti-mét rồi nhân với 10","en":"Change 2 km into centimetres, then multiply by 10","loi":{"vi":"Thu nhỏ bấy nhiêu lần rồi nét vẽ dài bao nhiêu? Thử với một đoạn ngắn 1 m xem.","en":"How long would the line be after shrinking that much? Try a short 1 m length first."}},
            {"vi":"Lấy 10 chia cho 2, không cần đổi đơn vị","en":"Divide 10 by 2 without changing units","loi":{"vi":"Vẽ 2 km thu nhỏ 5 lần thì tờ giấy phải rộng bao nhiêu?","en":"If 2 km were shrunk only 5 times, how wide would the paper be?"}}],
          {"vi":"2 km = 200 000 cm. Lấy 200 000 : 10 = 20 000, tức là thu nhỏ 20 000 lần, tỉ lệ 1 : 20 000. Hai độ dài phải cùng đơn vị trước khi chia.","en":"2 km = 200 000 cm. 200 000 : 10 = 20 000, so shrink it 20 000 times, a scale of 1 : 20 000. Both lengths need the same unit before dividing."}),
        q("m5-dr-solve-tt7", "m5-difference-ratio", 1,
          {"vi":"Hai số có hiệu là 35, tỉ số của số bé và số lớn là 3 : 8. Kiên tìm được số bé là 21. Chưa cần giải lại, nhận xét nào đúng?","en":"Two numbers differ by 35, and the ratio of the smaller to the larger is 3 : 8. Kien finds the smaller number is 21. Without solving again, which comment is right?"},
          {"vi":"Hợp lí, vì số lớn là 56, tỉ số đúng 3 : 8","en":"Reasonable, because the larger is 56, a ratio of exactly 3 : 8"},
          [{"vi":"Hợp lí, vì 21 chia hết cho 3 là số phần của số bé","en":"Reasonable, because 21 divides by 3, the parts of the smaller number","loi":{"vi":"Số 30 cũng chia hết cho 3. Lấy 30 làm số bé thì tỉ số có còn là 3 : 8 không?","en":"30 also divides by 3. If the smaller were 30, would the ratio still be 3 : 8?"}},
            {"vi":"Không hợp lí, vì 35 : 5 = 7 là số bé","en":"Unreasonable, because 35 : 5 = 7 is the smaller number","loi":{"vi":"7 là giá trị của mấy phần? Số bé có mấy phần?","en":"How many parts is 7 worth? How many parts does the smaller number have?"}},
            {"vi":"Không hợp lí, vì số bé phải lớn hơn hiệu của hai số","en":"Unreasonable, because the smaller number must be greater than the difference","loi":{"vi":"Thử hai số 1 và 10: hiệu là mấy, số bé có lớn hơn hiệu không?","en":"Try 1 and 10. What is the difference? Is the smaller number greater than it?"}}],
          {"vi":"Thử lại đủ hai điều kiện: số lớn là 21 + 35 = 56; 21 : 56 rút gọn (cùng chia cho 7) được 3 : 8. Cả hiệu và tỉ số đều khớp.","en":"Check both conditions: the larger is 21 + 35 = 56; 21 : 56 simplifies (divide both by 7) to 3 : 8. The difference and the ratio both fit."}),
        q("m5-dr-solve-tt8", "m5-difference-ratio", 3,
          {"vi":"Dây đỏ dài gấp 4 lần dây xanh và dài hơn dây xanh 27 m. An giải theo sơ đồ ba bước như hình nhưng thử lại không khớp. Sơ đồ sai ngay từ bước nào?","en":"A red ribbon is 4 times as long as a blue ribbon and 27 m longer. An solves it with this chart, but checking fails. Which step goes wrong first?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử với dây xanh dài 9 m xem dây đỏ gấp 4 lần thì hơn dây xanh bao nhiêu mét.","en":"Try a blue ribbon of 9 m. If red is 4 times as long, how much longer is it?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Đọc lại đề: dây đỏ hơn dây xanh bao nhiêu? Ô này có trái với đề không?","en":"Read again: how much longer is red than blue? Does this box disagree with that?"}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Thử vẽ 1 đoạn cho dây xanh và 4 đoạn cho dây đỏ rồi đếm xem phần dài hơn gồm mấy đoạn bằng nhau.","en":"Draw 1 bar for blue and 4 bars for red, then count how many equal parts make up the extra length."}}],
          {"vi":"Dây xanh 1 phần, dây đỏ 4 phần nên hiệu 27 m ứng với 4 − 1 = 3 phần, không phải 4 phần. Bước 1 chia 27 cho 4 là sai (đúng là 27 : 3 = 9 m).","en":"Blue has 1 part and red has 4 parts, so 27 m equals 4 − 1 = 3 parts, not 4. Dividing 27 by 4 in Step 1 is wrong (27 : 3 = 9 m)."},
          {"loai":"day","o":[{"vi":"1. Tìm 1 phần: 27 : 4","en":"1. One part: 27 : 4"},{"vi":"2. Dây xanh = 1 phần","en":"2. Blue = 1 part"},{"vi":"3. Dây đỏ = xanh + 27","en":"3. Red = blue + 27"}],"alt":{"vi":"Sơ đồ 3 bước: 1. Tìm 1 phần: 27 : 4 → 2. Dây xanh = 1 phần → 3. Dây đỏ = xanh + 27.","en":"3-step chart: 1. One part: 27 : 4 → 2. Blue = 1 part → 3. Red = blue + 27."}}),
        q("m5-dr-apply-tt7", "m5-difference-ratio", 0,
          {"vi":"Tiền tiết kiệm của chị gấp 3 lần của em và hơn em 140 000 đồng. Giải ra em có 70 000 đồng và chị có 210 000 đồng, Lan nói thử lại thấy đúng cả hai điều kiện. Lan đúng hay sai?","en":"A sister saved 3 times as much as her brother and 140 000 dong more. Finding 70 000 dong and 210 000 dong, Lan says checking meets both conditions. Is Lan right or wrong?"},
          {"vi":"Đúng, vì hiệu đúng 140 000 đồng và 210 000 gấp 3 lần","en":"Right, because the gap is 140 000 dong and 210 000 is 3 times 70 000"},
          [{"vi":"Đúng, vì cộng hai số ra 280 000 đồng là đã đủ","en":"Right, because adding them to get 280 000 dong already proves it","loi":{"vi":"Đề bài cho hiệu và tỉ số chứ không cho tổng. Hãy kiểm tra đủ hai phép thử: phép trừ tìm hiệu và phép chia kiểm tỉ số.","en":"The problem gives a difference and ratio, not a sum. Check both the subtraction for difference and division for ratio."}},
            {"vi":"Sai, vì 210 000 trừ 70 000 chỉ ra 130 000 đồng","en":"Wrong, because 210 000 minus 70 000 gives only 130 000 dong","loi":{"vi":"Phép trừ này tính nhầm hàng chục nghìn. Thử nhẩm 21 − 7 rồi viết thêm bốn chữ số 0 để kiểm tra lại hiệu.","en":"That subtraction slipped in the ten-thousands place. Try 21 − 7 and put back the four zeros."}},
            {"vi":"Sai, vì lấy 140 000 : 3 nên tiền em không chẵn","en":"Wrong, because dividing 140 000 by 3 cannot give a round amount","loi":{"vi":"Cách nghĩ này chia hiệu cho 3 phần thay vì hiệu số phần. Hãy tính hiệu số phần giữa chị (3 phần) và em (1 phần).","en":"This divides the gap by 3 parts instead of the part difference. Subtract the brother's 1 part from the sister's 3 parts."}}],
          {"vi":"Thử lại hai điều kiện: 210 000 − 70 000 = 140 000 đồng (đúng hiệu) và 210 000 : 70 000 = 3 (đúng gấp 3 lần). Vậy Lan kiểm tra đúng.","en":"Check both conditions: 210 000 − 70 000 = 140 000 dong (right gap) and 210 000 : 70 000 = 3 (right ratio). Lan is right."}),
        q("m5-dr-apply-tt8", "m5-difference-ratio", 2,
          {"vi":"Tỉ số lượng nước trong thùng nhỏ và thùng lớn là 2 : 7, thùng lớn nhiều hơn thùng nhỏ 45 lít. Biểu thức nào tìm đúng số lít của thùng nhỏ?","en":"Water in a small tank and a large tank is in ratio 2 : 7, with the large tank holding 45 litres more. Which expression finds the small tank's litres?"},
          {"vi":"45 : (7 − 2) × 2","en":"45 : (7 − 2) × 2"},
          [{"vi":"45 : (7 + 2) × 2","en":"45 : (7 + 2) × 2","loi":{"vi":"Cách này cộng tổng số phần như bài toán tổng – tỉ. Hãy kiểm tra xem 45 lít là tổng hay hiệu của hai thùng.","en":"This adds the parts as in a sum-and-ratio problem. Check whether 45 litres is the sum or the difference."}},
            {"vi":"45 : (7 − 2) × 7","en":"45 : (7 − 2) × 7","loi":{"vi":"Biểu thức này tính đúng 1 phần nhưng đang nhân với số phần của thùng kia. Hãy đọc lại đề hỏi thùng nhỏ hay thùng lớn.","en":"This finds one part properly but multiplies by the other tank's parts. Re-read which tank the question asks for."}},
            {"vi":"45 : 7 × 2","en":"45 : 7 × 2","loi":{"vi":"Biểu thức này chia 45 lít cho cả 7 phần của thùng lớn. Hãy vẽ sơ đồ xem 45 lít ứng với mấy phần chênh lệch.","en":"This divides 45 litres by all 7 parts of the large tank. Sketch the bars to see how many extra parts equal 45 litres."}}],
          {"vi":"Hiệu số phần là 7 − 2 = 5 phần ứng với 45 lít. Một phần là 45 : 5 = 9 lít; thùng nhỏ là 45 : (7 − 2) × 2 = 18 lít.","en":"The difference is 7 − 2 = 5 parts for 45 litres. One part is 45 : 5 = 9 litres, so the 2-part small tank is 45 : (7 − 2) × 2 = 18 litres."})
      ]
    },
    {
      id: "toan5-ul-may-tinh-van-toc", title: {"vi":"Toán 5 · Ước lượng, thử lại: máy tính, thời gian và vận tốc","en":"Maths 5 · Estimate and check: calculators, time and speed"}, goal: GOAL,
      levels: [
        lv("m5-ca-keys", "Bấm máy tính cầm tay", "Pressing calculator keys"),
        lv("m5-ca-check", "Kiểm kết quả trên màn hình", "Checking the screen"),
        lv("m5-tc-mul", "Nhân số đo thời gian", "Multiplying times"),
        lv("m5-tc-div", "Chia số đo thời gian", "Dividing times"),
        lv("m5-sp-calc", "Tính vận tốc", "Working out speed"),
        lv("m5-sp-motion", "Hai xe cùng chuyển động", "Two bikes moving")
      ],
      questions: [
        q("m5-ca-keys-tt7", "m5-calculator", 2,
          {"vi":"Mẹ có 700 nghìn đồng, mua 2 cái áo giá 250 nghìn mỗi cái (giả sử). Hà bấm liền 700 − 250 × 2 = trên máy bốn phép tính, máy hiện 900. Nhận xét nào đúng về số tiền còn lại?","en":"Mum has 700 thousand dong and buys 2 shirts at 250 thousand each (made up). Ha types 700 − 250 × 2 = straight into a basic calculator and it shows 900. What can we say about the money left?"},
          {"vi":"Không hợp lí, vì đã tiêu bớt thì phải còn ít hơn 700 nghìn","en":"Unreasonable, because after spending there must be less than 700 thousand"},
          [{"vi":"Không hợp lí, vì phải lấy 700 cộng 250 được 950 nghìn","en":"Unreasonable, because it should be 700 plus 250, which is 950 thousand","loi":{"vi":"Mua áo thì tiền tăng lên hay bớt đi?","en":"Does buying shirts add money or take it away?"}},
            {"vi":"Hợp lí, vì máy tính không bao giờ tính sai","en":"Reasonable, because a calculator never makes mistakes","loi":{"vi":"Máy làm theo thứ tự nào khi bấm liền? Thứ tự ấy có đúng với câu chuyện không?","en":"In what order does it work when you type straight through? Does that match the story?"}},
            {"vi":"Hợp lí, vì 700 − 250 = 450 và 450 × 2 = 900","en":"Reasonable, because 700 − 250 = 450 and 450 × 2 = 900","loi":{"vi":"Nhân đôi 450 nghĩa là nhân đôi tiền còn lại. Mẹ có được thêm tiền không?","en":"Doubling 450 means doubling the money left. Did Mum gain any money?"}}],
          {"vi":"Tiêu tiền thì không thể còn nhiều hơn lúc đầu. Máy đã trừ trước rồi mới nhân. Phải tính 250 × 2 = 500 trước, còn 700 − 500 = 200 nghìn đồng.","en":"After spending, there cannot be more than at the start. The calculator subtracted first, then multiplied. Do 250 × 2 = 500 first; 700 − 500 = 200 thousand is left."}),
        q("m5-ca-keys-tt8", "m5-calculator", 0,
          {"vi":"Phím số 5 của máy tính bị hỏng. Lan muốn tính 36 × 25 trên máy bốn phép tính. Cách bấm nào cho kết quả đúng?","en":"The 5 key on a basic calculator is broken. Lan wants to work out 36 × 25. Which key sequence gives the right result?"},
          {"vi":"36 × 24 + 36 =","en":"36 × 24 + 36 ="},
          [{"vi":"36 × 24 + 1 =","en":"36 × 24 + 1 =","loi":{"vi":"Có 24 hàng, mỗi hàng 36 chấm. Thêm một hàng nữa là thêm mấy chấm?","en":"Picture 24 rows of 36 dots. How many dots are in one more row?"}},
            {"vi":"36 × 24 + 24 =","en":"36 × 24 + 24 =","loi":{"vi":"Thử số nhỏ: 3 × 5 có bằng 3 × 4 + 4 không?","en":"Try small numbers: is 3 × 5 equal to 3 × 4 + 4?"}},
            {"vi":"36 × 26 − 26 =","en":"36 × 26 − 26 =","loi":{"vi":"Thử số nhỏ: 3 × 5 có bằng 3 × 6 − 6 không?","en":"Try small numbers: is 3 × 5 equal to 3 × 6 − 6?"}}],
          {"vi":"25 lần 36 là 24 lần 36 cộng thêm một lần 36. 36 × 24 + 36 = 864 + 36 = 900, đúng bằng 36 × 25.","en":"25 lots of 36 are 24 lots of 36 plus one more 36. 36 × 24 + 36 = 864 + 36 = 900, the same as 36 × 25."}),
        q("m5-ca-check-tt7", "m5-calculator", 3,
          {"vi":"Tú bấm máy tính tìm tổng số lít nước mắm trong các chai như bảng (giả sử). Dùng ước lượng, nhận xét nào đúng về số máy hiện?","en":"Tu uses a calculator to find the total litres of fish sauce in the bottles in the table (made up). By estimating, which comment about the screen is right?"},
          {"vi":"Hợp lí, vì 18 chai, mỗi chai gần 1 lít","en":"Reasonable, because there are 18 bottles, each nearly 1 litre"},
          [{"vi":"Hợp lí, vì 18 nhân số nào cũng bé hơn 18","en":"Reasonable, because 18 times any number is less than 18","loi":{"vi":"Thử 18 × 2 xem có bé hơn 18 không.","en":"Try 18 × 2. Is it less than 18?"}},
            {"vi":"Không hợp lí, vì nhân thì kết quả luôn lớn hơn cả hai số","en":"Unreasonable, because multiplying always gives more than both numbers","loi":{"vi":"Thử 10 × 0,5 xem có lớn hơn 10 không.","en":"Try 10 × 0.5. Is it more than 10?"}},
            {"vi":"Không hợp lí, vì 18 × 9 = 162 nên máy phải hiện 162","en":"Unreasonable, because 18 × 9 = 162, so it should show 162","loi":{"vi":"Mỗi chai chứa 9 lít hay 0,9 lít? Hình dung một chai 9 lít xem.","en":"Does each bottle hold 9 litres or 0.9 litres? Picture a 9-litre bottle."}}],
          {"vi":"Mỗi chai chưa tới 1 lít nên 18 chai được ít hơn 18 lít một chút. Số 16,2 khớp với ước lượng ấy; tính ra 18 × 0,9 = 16,2 lít.","en":"Each bottle holds a little under 1 litre, so 18 bottles hold a little under 18 litres. 16.2 fits that estimate; in fact 18 × 0.9 = 16.2 litres."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số chai","en":"Bottles"},"18"],[{"vi":"Mỗi chai","en":"Each holds"},{"vi":"0,9 lít","en":"0.9 litres"}],[{"vi":"Máy hiện","en":"Screen shows"},{"vi":"16,2","en":"16.2"}]],"alt":{"vi":"Bảng: 18 chai, mỗi chai 0,9 lít, máy hiện 16,2.","en":"Table: 18 bottles, 0.9 litres each, the screen shows 16.2."}}),
        q("m5-ca-check-tt8", "m5-calculator", 1,
          {"vi":"Lớp mua 38 chiếc bút bi, mỗi chiếc giá 12 000 đồng. Trước khi bấm máy tính, cách ước lượng nào giúp con nhẩm nhanh tầm giá đúng để phát hiện bấm nhầm chữ số 0?","en":"A class buys 38 pens at 12 000 dong each. Before pressing the calculator, which mental estimate quickly checks the right size to catch a wrong zero?"},
          {"vi":"Làm tròn 38 thành 40, 12 000 thành 10 000 rồi nhân","en":"Round 38 to 40 and 12 000 to 10 000, then multiply"},
          [{"vi":"Cộng 38 với 12 000 xem máy có gần 12 038 không","en":"Add 38 and 12 000 to see if the screen lands near 12 038","loi":{"vi":"Mua 38 chiếc cùng giá thì phải dùng phép nhân chứ không cộng số chiếc với giá tiền. Hãy chọn phép ước lượng bằng phép nhân.","en":"Buying 38 items at one price calls for multiplication, not adding count and price. Use multiplication to estimate."}},
            {"vi":"Làm tròn 38 thành 40, 12 000 thành 10 000 rồi cộng","en":"Round 38 to 40 and 12 000 to 10 000, then add","loi":{"vi":"Mua 2 chiếc bút thì trả tiền mấy lần 12 000? Cộng số bút với giá tiền có ra tiền không?","en":"For 2 pens, how many times do you pay 12 000? Does adding pens to a price give money?"}},
            {"vi":"Nhẩm 8 × 2 rồi so với chữ số cuối trên màn hình","en":"Work out 8 × 2 and compare it with the last digit on the screen","loi":{"vi":"Bấm thừa một chữ số 0 thì chữ số cuối trên màn hình có đổi không?","en":"If one zero too many is typed, does the last digit on the screen change?"}}],
          {"vi":"Làm tròn 38 gần 40 và 12 000 gần 10 000 rồi nhẩm 40 × 10 000 = 400 000 đồng (tích thật là 456 000 đồng). Nhờ vậy thấy ngay nếu máy hiện 45 600 hay 4 560 000.","en":"Rounding 38 to 40 and 12 000 to 10 000 gives 40 × 10 000 = 400 000 dong (exact: 456 000), immediately spotting 45 600 or 4 560 000."}),
        q("m5-tc-mul-tt7", "m5-time-calc", 1,
          {"vi":"Buổi sáng, lớp vẽ bắt đầu lúc đồng hồ chỉ trong hình và học liền 2 ca, mỗi ca 1 giờ 25 phút. Hà tính sẽ xong lúc 10 giờ 10 phút. Hà tính đúng hay sai?","en":"In the morning, an art class starts at the time shown and runs 2 back-to-back sessions of 1 hour 25 minutes each. Ha says it ends at 10:10. Is Ha right or wrong?"},
          {"vi":"Đúng, vì 2 ca hết 2 giờ 50 phút, xong lúc 10 giờ 10","en":"Right, because 2 sessions take 2 h 50 min, and 7:20 plus that is 10:10"},
          [{"vi":"Đúng, vì 2 ca hết 2 giờ 90 phút, vừa tròn 10 giờ 10","en":"Right, because 2 sessions take 2 h 90 min, reaching 10:10","loi":{"vi":"Lí do này nhân sai số phút (25 × 2 không ra 90). Nhân lại 1 giờ 25 phút × 2 rồi cộng giờ bắt đầu trên đồng hồ.","en":"That multiplies the minutes wrongly (25 × 2 is not 90). Multiply 1 h 25 min by 2 again and add to the clock time."}},
            {"vi":"Sai, vì 7 giờ 20 cộng 2 giờ 50 là 9 giờ 70","en":"Wrong, because 7 h 20 min plus 2 h 50 min must be written 9:70","loi":{"vi":"Số phút 70 đã vượt quá mốc 60 phút của một giờ. Hãy đổi 60 phút thành 1 giờ rồi cộng sang cột giờ.","en":"70 minutes exceeds the 60-minute hour mark. Convert 60 minutes into 1 hour and carry it over."}},
            {"vi":"Sai, vì 2 ca hết 2 giờ 25 phút, xong lúc 9 giờ 45","en":"Wrong, because 2 sessions take only 2 h 25 min, ending at 9:45","loi":{"vi":"Cách tính này chỉ nhân số giờ với 2 mà quên nhân số phút. Hãy nhân cả giờ lẫn phút của mỗi ca với 2.","en":"This multiplies only the hours by 2 and forgets the minutes. Multiply both hours and minutes by 2."}}],
          {"vi":"Đồng hồ chỉ 7 giờ 20 phút. Hai ca hết 1 giờ 25 phút × 2 = 2 giờ 50 phút. Cộng vào được 9 giờ 70 phút, tức 10 giờ 10 phút.","en":"The clock shows 7:20. Two sessions take 1 h 25 min × 2 = 2 h 50 min. Adding gives 9 h 70 min = 10:10."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":20,"nhan":{"vi":"Bắt đầu (sáng)","en":"Start (morning)"}}],"alt":{"vi":"Đồng hồ kim chỉ 7 giờ 20 phút buổi sáng, nhãn Bắt đầu (sáng).","en":"Analogue clock showing 7:20 in the morning, labelled Start (morning)."}}),
        q("m5-tc-mul-tt8", "m5-time-calc", 3,
          {"vi":"Khi nhân 3 giờ 40 phút × 2 được kết quả tạm là 6 giờ 80 phút, cách đổi nào viết lại kết quả đúng và gọn nhất?","en":"After multiplying 3 h 40 min × 2 to get 6 h 80 min, which conversion writes the result neatly and accurately?"},
          {"vi":"Đổi 60 phút thành 1 giờ cộng vào 6 giờ, còn thừa 20 phút","en":"Trade 60 minutes for 1 hour to add to 6 hours, leaving 20 minutes"},
          [{"vi":"Đổi 100 phút thành 1 giờ nên giữ nguyên 6 giờ 80 phút","en":"Use 100 minutes per hour, keeping 6 h 80 min since 80 is under 100","loi":{"vi":"Cách nghĩ này dùng mốc 100 như số thập phân. Hãy kiểm tra lại 1 giờ gồm bao nhiêu phút.","en":"This uses 100 as in decimals. Check how many minutes make 1 hour."}},
            {"vi":"Đổi 24 phút thành 1 giờ rồi cộng sang cột giờ cho gọn","en":"Trade 24 minutes for 1 hour and add to the hours column","loi":{"vi":"Mốc 24 dùng để đổi giờ sang ngày, không dùng để đổi phút sang giờ. Hãy kiểm tra lại hai mốc 60 và 24.","en":"24 converts hours to days, not minutes to hours. Re-check the 60 and 24 time boundaries."}},
            {"vi":"Giữ 6 giờ và chia đôi 80 phút thành 6 giờ 40 phút","en":"Keep 6 hours and halve 80 minutes to write 6 h 40 min","loi":{"vi":"Chia 80 cho 2 làm mất đi một nửa số phút vừa nhân. Hãy tách 80 phút thành 60 phút cộng phần còn lại.","en":"Halving 80 throws away half the minutes. Split 80 minutes into 60 minutes plus the leftover minutes."}}],
          {"vi":"Vì 1 giờ = 60 phút nên 80 phút = 1 giờ 20 phút. Cộng 1 giờ sang 6 giờ được kết quả gọn là 7 giờ 20 phút.","en":"Since 1 hour = 60 minutes, 80 minutes = 1 h 20 min. Adding 1 hour to 6 hours gives 7 h 20 min."}),
        q("m5-tc-div-tt7", "m5-time-calc", 0,
          {"vi":"Bốn tổ chia đều 7 giờ 20 phút chăm sóc vườn trường (giả sử). Dũng tính ra mỗi tổ 2 giờ 20 phút. Chưa cần chia lại, nhận xét nào đúng?","en":"Four teams share 7 h 20 min of school gardening equally (made up). Dung gets 2 h 20 min for each team. Without dividing again, which comment is right?"},
          {"vi":"Không hợp lí, vì riêng 4 lần 2 giờ đã là 8 giờ","en":"Unreasonable, because 4 times 2 hours is already 8 hours"},
          [{"vi":"Không hợp lí, vì 7 giờ không thể chia đều cho 4 tổ","en":"Unreasonable, because 7 hours cannot be shared equally by 4 teams","loi":{"vi":"Giờ lẻ còn dư có đổi ra phút để chia tiếp được không?","en":"Can leftover hours be changed into minutes and shared too?"}},
            {"vi":"Hợp lí, vì 7 : 4 gần bằng 2, còn phút giữ nguyên","en":"Reasonable, because 7 : 4 is nearly 2 and the minutes stay the same","loi":{"vi":"Thử nhân ngược lại với 4 xem được bao nhiêu giờ, bao nhiêu phút.","en":"Multiply back by 4. How many hours and minutes do you get?"}},
            {"vi":"Hợp lí, vì 2 giờ 20 phút ngắn hơn 7 giờ 20 phút","en":"Reasonable, because 2 h 20 min is shorter than 7 h 20 min","loi":{"vi":"5 giờ 20 phút cũng ngắn hơn. Vậy nó có là đáp số được không?","en":"5 h 20 min is shorter as well. Could that be the answer too?"}}],
          {"vi":"4 × 2 giờ = 8 giờ, đã dài hơn 7 giờ 20 phút nên kết quả sai. Đổi 7 giờ 20 phút = 440 phút, 440 : 4 = 110 phút = 1 giờ 50 phút.","en":"4 × 2 hours = 8 hours, already longer than 7 h 20 min, so it is wrong. 7 h 20 min = 440 min, and 440 : 4 = 110 min = 1 h 50 min."}),
        q("m5-tc-div-tt8", "m5-time-calc", 2,
          {"vi":"Chia 5 giờ 15 phút cho 3 buổi tập, Lan tính ra mỗi buổi 1 giờ 5 phút. Cách thử lại nào giúp Lan phát hiện ngay mình đã bỏ quên phần giờ dư?","en":"Dividing 5 h 15 min across 3 sessions, Lan gets 1 h 5 min per session. Which check immediately shows she dropped the leftover hours?"},
          {"vi":"Nhân ngược 1 giờ 5 phút × 3 xem có ra 5 giờ 15","en":"Multiply back 1 h 5 min × 3 to see if it equals 5 h 15 min"},
          [{"vi":"Cộng 1 giờ 5 phút với 3 giờ xem có gần 5 giờ 15","en":"Add 3 hours to 1 h 5 min to see if it nears 5 h 15 min","loi":{"vi":"Phép thử ngược của phép chia cho 3 là phép nhân với 3, không phải phép cộng 3 giờ. Hãy thử nhân kết quả với 3.","en":"The reverse of dividing by 3 is multiplying by 3, not adding 3 hours. Try multiplying the answer by 3."}},
            {"vi":"Chỉ thử 5 phút × 3 = 15 phút rồi kết luận đúng","en":"Check only 5 min × 3 = 15 min and conclude the answer is right","loi":{"vi":"Kiểm tra riêng cột phút không phát hiện được thiếu 2 giờ ở cột giờ. Hãy nhân ngược toàn bộ số đo giờ và phút với 3.","en":"Checking minutes alone misses the 2 missing hours. Multiply the full hours-and-minutes answer by 3."}},
            {"vi":"Chia tiếp 1 giờ 5 phút cho 3 để kiểm tra phút lẻ","en":"Divide 1 h 5 min by 3 again to check the remaining minutes","loi":{"vi":"Chia thêm lần nữa không quay lại được số bị chia ban đầu. Hãy dùng phép tính ngược với phép chia.","en":"Dividing again will not take you back to the starting time. Use the opposite operation of division."}}],
          {"vi":"Nhân ngược 1 giờ 5 phút × 3 = 3 giờ 15 phút, thiếu mất 2 giờ so với 5 giờ 15 phút, nên Lan thấy ngay mình quên đổi 2 giờ dư ra 120 phút để chia tiếp.","en":"Multiplying back gives 1 h 5 min × 3 = 3 h 15 min, 2 hours short of 5 h 15 min, showing right away that 2 leftover hours were dropped."}),
        q("m5-sp-calc-tt7", "m5-speed", 2,
          {"vi":"Biểu đồ tranh ghi quãng đường giả sử đi được trong 1 giờ của ba cách di chuyển (mỗi hình là 10 km). Nhìn biểu đồ, dòng nào ghi số đo phi lí so với thực tế?","en":"The pictogram shows made-up distances covered in 1 hour by three travel modes (each icon is 10 km). Which row shows an unrealistic speed?"},
          {"vi":"Người đi bộ (40 km trong 1 giờ)","en":"Walker (40 km in 1 hour)"},
          [{"vi":"Xe đạp (20 km trong 1 giờ)","en":"Bicycle (20 km in 1 hour)","loi":{"vi":"Xe đạp chạy đều 15–20 km/giờ là tốc độ bình thường trên đường bằng. Hãy kiểm tra lại tốc độ của hai dòng còn lại.","en":"Cycling at 15–20 km/h on a flat road is normal. Check the speeds of the other two rows."}},
            {"vi":"Ô tô (60 km trong 1 giờ)","en":"Car (60 km in 1 hour)","loi":{"vi":"Ô tô chạy 60 km/giờ trên đường lớn là mức rất quen thuộc. Hãy so sánh vận tốc của dòng còn lại với tốc độ đi bộ thật.","en":"Driving at 60 km/h on a highway is very typical. Compare the other rows with a real walking speed."}},
            {"vi":"Cả ba dòng đều hợp lí như nhau","en":"All three rows are equally realistic","loi":{"vi":"Thử nhớ xem người đi bộ bình thường đi được khoảng mấy ki-lô-mét trong một giờ rồi đối chiếu với số hình ở từng hàng.","en":"Think how many kilometres a person normally walks in one hour, then check the icons in each row."}}],
          {"vi":"Người đi bộ bình thường chỉ đi khoảng 4–5 km mỗi giờ, không thể đi tới 4 × 10 = 40 km trong 1 giờ (nhanh gấp đôi xe đạp).","en":"A person normally walks about 4–5 km per hour, never 4 × 10 = 40 km in 1 hour (twice as fast as a bicycle)."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"km","en":"km"},"hang":[{"soHinh":4,"nhan":{"vi":"Đi bộ","en":"Walking"}},{"soHinh":2,"nhan":{"vi":"Xe đạp","en":"Bicycle"}},{"soHinh":6,"nhan":{"vi":"Ô tô","en":"Car"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 10 km trong 1 giờ: Đi bộ 4 hình, Xe đạp 2 hình, Ô tô 6 hình.","en":"Pictogram, each icon 10 km per hour: Walking 4 icons, Bicycle 2 icons, Car 6 icons."}}),
        q("m5-sp-calc-tt8", "m5-speed", 0,
          {"vi":"Chú Sơn đạp xe đều quãng đường 18 km trong cùng buổi sáng, giờ đi và giờ tới ghi trên hai đồng hồ. Cách tính nào tìm đúng vận tốc theo km/giờ?","en":"Uncle Son cycles 18 km steadily during one morning between the two clock times shown. Which method finds his speed in km/h?"},
          {"vi":"Tính thời gian 1,5 giờ rồi lấy 18 : 1,5","en":"Find travel time 1 h 30 min = 1.5 h, then divide 18 : 1.5"},
          [{"vi":"Đổi 1 giờ 30 phút thành 1,3 giờ rồi lấy 18 : 1,3","en":"Write 1 h 30 min as 1.3 h, then divide 18 : 1.3","loi":{"vi":"Cách đổi này coi 1 giờ có 100 phút. Hãy kiểm tra xem 30 phút bằng bao nhiêu phần của 1 giờ (60 phút).","en":"This treats 1 hour as 100 minutes. Check what fraction of a 60-minute hour 30 minutes is."}},
            {"vi":"Tính thời gian đi 1,5 giờ rồi nhân 18 × 1,5","en":"Find travel time 1.5 h, then multiply 18 × 1.5","loi":{"vi":"Phép nhân vận tốc với thời gian dùng để tìm quãng đường. Hãy kiểm tra lại công thức tìm vận tốc khi đã biết quãng đường và thời gian.","en":"Multiplying speed by time finds distance. Check the formula for speed when distance and time are given."}},
            {"vi":"Đổi ra 90 phút rồi lấy 18 : 90 để ra km/giờ","en":"Convert 1 h 30 min to 90 min, then divide 18 : 90 for km/h","loi":{"vi":"Chia km cho phút sẽ cho đơn vị km/phút chứ không phải km/giờ. Hãy đổi thời gian sang giờ để khớp đơn vị đề hỏi.","en":"Dividing km by minutes gives km/min, not km/h. Convert time into hours to match the unit asked."}}],
          {"vi":"Từ 8 giờ đến 9 giờ 30 phút là 1 giờ 30 phút = 1,5 giờ. Áp dụng v = s : t ta lấy 18 : 1,5 = 12 km/giờ.","en":"From 8:00 to 9:30 is 1 h 30 min = 1.5 h. Using v = s : t gives 18 : 1.5 = 12 km/h."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":0,"nhan":{"vi":"Xuất phát","en":"Start"}},{"gio":9,"phut":30,"nhan":{"vi":"Tới nơi","en":"Arrive"}}],"alt":{"vi":"Hai đồng hồ buổi sáng: Xuất phát 8 giờ 00 phút và Tới nơi 9 giờ 30 phút.","en":"Two morning clocks: Start at 8:00 and Arrive at 9:30."}}),
        q("m5-sp-motion-tt7", "m5-speed", 3,
          {"vi":"Hai xe đạp xuất phát cùng lúc từ hai đầu đường thẳng dài 36 km, đi đều về phía nhau với vận tốc như bảng. Một bạn đoán sau 3 giờ mới gặp. Vì sao 3 giờ không thể đúng?","en":"Two bicycles start together from opposite ends of a 36 km straight road, riding towards each other as in the table. Someone guesses they meet after 3 hours. Why is 3 hours impossible?"},
          {"vi":"Mỗi giờ gần thêm 24 km nên chưa tới 2 giờ đã gặp","en":"They close 24 km each hour, so they meet in under 2 hours"},
          [{"vi":"Mỗi giờ chỉ gần thêm 4 km nên tới 9 giờ mới gặp","en":"They close only 4 km each hour, so they need 9 hours to meet","loi":{"vi":"Cách này lấy hiệu vận tốc như đi cùng chiều. Vẽ hai mũi tên đi ngược chiều về phía nhau xem khoảng cách giảm bao nhiêu mỗi giờ.","en":"This subtracts speeds as in same-direction travel. Draw two arrows moving towards each other to see how much distance shrinks each hour."}},
            {"vi":"Riêng Xe A đi 3 giờ hết 36 km nên gặp lúc 3 giờ","en":"Bike A alone rides 36 km in 3 hours so they meet right at 3 hours","loi":{"vi":"Thử tính 10 × 3 xem Xe A đi được bao nhiêu km, và đừng quên Xe B cũng đang đi ngược lại cùng lúc.","en":"Calculate 10 × 3 for Bike A, and do not forget Bike B is riding towards it at the same time."}},
            {"vi":"Hai xe đi ngược chiều nên không bao giờ gặp nhau trên đường thẳng","en":"Riding towards each other means they can never meet on a straight road","loi":{"vi":"Đi từ hai đầu về phía nhau làm khoảng cách giữa hai xe ngắn dần sau mỗi giờ. Hãy tính tổng quãng đường cả hai xe đi trong 1 giờ.","en":"Riding towards each other shrinks the gap every hour. Add the distances both bikes cover in 1 hour."}}],
          {"vi":"Đi về phía nhau, mỗi giờ gần thêm 10 + 14 = 24 km. Sau 2 giờ tổng quãng đường là 48 km (quá 36 km); hai xe gặp nhau sau 36 : 24 = 1,5 giờ.","en":"Heading towards each other, they close 10 + 14 = 24 km per hour. In 2 hours that would be 48 km (over 36 km); they meet in 36 : 24 = 1.5 hours."},
          {"loai":"bang","cot":[{"vi":"Xe đạp","en":"Bicycle"},{"vi":"Vận tốc","en":"Speed"}],"hang":[[{"vi":"Xe A","en":"Bike A"},{"vi":"10 km/giờ","en":"10 km/h"}],[{"vi":"Xe B","en":"Bike B"},{"vi":"14 km/giờ","en":"14 km/h"}]],"alt":{"vi":"Bảng vận tốc hai xe đạp: Xe A 10 km/giờ, Xe B 14 km/giờ.","en":"Table of bicycle speeds: Bike A 10 km/h, Bike B 14 km/h."}}),
        q("m5-sp-motion-tt8", "m5-speed", 1,
          {"vi":"Hai xe đạp xuất phát cùng lúc, đi đều cùng chiều trên đường thẳng cách nhau 12 km; xe sau đi 18 km/giờ, xe trước đi 12 km/giờ. Biểu thức nào tính đúng số giờ để xe sau đuổi kịp?","en":"Two bikes start together in the same direction 12 km apart; the rear bike rides at 18 km/h and the front at 12 km/h. Which expression finds the catch-up time in hours?"},
          {"vi":"12 : (18 − 12)","en":"12 : (18 − 12)"},
          [{"vi":"12 : (18 + 12)","en":"12 : (18 + 12)","loi":{"vi":"Cộng vận tốc chỉ dùng khi đi ngược chiều. Khi đi cùng chiều, sau 1 giờ xe sau thu hẹp khoảng cách bao nhiêu km?","en":"Adding speeds is for opposite directions. Moving the same way, how many km does the rear bike gain each hour?"}},
            {"vi":"12 × (18 − 12)","en":"12 × (18 − 12)","loi":{"vi":"Mỗi giờ xe sau gần thêm 6 km. Muốn biết cần mấy giờ để rút hết 12 km thì cần chia khoảng cách cho 6, không nhân.","en":"Each hour the gap shrinks by 6 km. To find how many hours clear 12 km, divide the gap by 6 instead of multiplying."}},
            {"vi":"12 : 18","en":"12 : 18","loi":{"vi":"Biểu thức này coi như xe trước đứng yên một chỗ. Hãy tính xem trong khi xe sau tiến 18 km thì xe trước cũng đi thêm bao nhiêu km.","en":"This assumes the front bike stands still. Think how far the front bike also moves while the rear bike rides 18 km."}}],
          {"vi":"Đi cùng chiều và xe nhanh ở phía sau, mỗi giờ khoảng cách giảm 18 − 12 = 6 km. Thời gian đuổi kịp là 12 : (18 − 12) = 2 giờ.","en":"Moving the same way with the faster bike behind, the gap shrinks by 18 − 12 = 6 km per hour. Catch-up time is 12 : (18 − 12) = 2 hours."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5UocLuong1Drills };
})(typeof window === 'undefined' ? globalThis : window);
