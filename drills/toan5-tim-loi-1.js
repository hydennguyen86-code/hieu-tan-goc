/* Bộ luyện Toán 5 tìm chỗ nhầm và đổi một dữ kiện, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan5-tim-loi.test.js.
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan5TimLoi1Drills = [
    {
      id: "toan5-tl-thap-phan-dien-tich", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: số thập phân và đơn vị diện tích","en":"Maths 5 · Spot the slip, try a change: decimals and units of area"}, goal: GOAL,
      levels: [
        lv("m5-dc-place", "Hàng của số thập phân", "Decimal places"),
        lv("m5-dc-cmp", "So sánh số thập phân", "Comparing decimals"),
        lv("m5-dc-apply", "Số thập phân trong đời sống", "Decimals in daily life"),
        lv("m5-au-units", "Đổi m², ha, km²", "Converting m², ha and km²"),
        lv("m5-au-calc", "Tính và so sánh diện tích", "Working out and comparing areas"),
        lv("m5-au-apply", "Diện tích trong đời sống", "Areas in daily life")
      ],
      questions: [
        q("m5-dc-place-tt9", "m5-decimals", 1,
          {"vi":"Huy đổi ba số đo sang số thập phân trong bảng sau. Bài làm này đúng hay sai ở đâu?","en":"Huy converted three measures into decimals in this table. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 1, vì 7 cm là 7 phần trăm mét","en":"Wrong in row 1, because 7 cm is 7 hundredths of a metre"},
          [{"vi":"Sai dòng 2, vì 350 g phải viết là 0,035 kg","en":"Wrong in row 2, because 350 g should be 0.035 kg","loi":{"vi":"Thử đổi 1 kg bằng bao nhiêu gam rồi chia 350 cho số đó.","en":"Check how many grams make 1 kg, then divide 350 by that number."}},
            {"vi":"Sai dòng 3, vì 4 dm là 4 phần trăm mét","en":"Wrong in row 3, because 4 dm is 4 hundredths of a metre","loi":{"vi":"Thử đếm xem 1 m có bao nhiêu đề-xi-mét rồi xác định hàng của chữ số 4.","en":"Check how many decimetres make 1 metre to find the place of digit 4."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Rà lại từng dòng bằng cách đối chiếu mỗi đơn vị nhỏ bằng một phần mấy đơn vị lớn.","en":"Check each row by finding what fraction of the larger unit each smaller unit is."}}],
          {"vi":"Vì 1 m = 100 cm nên 7 cm = 0,07 m; do đó 5 m 7 cm = 5,07 m, không phải 5,7 m nên dòng 1 sai.","en":"Since 1 m = 100 cm, 7 cm = 0.07 m; thus 5 m 7 cm = 5.07 m, not 5.7 m, so row 1 is wrong."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Measure"},{"vi":"Viết gọn","en":"Decimal"}],"hang":[["5 m 7 cm","5,7 m"],["2 kg 350 g","2,35 kg"],["6 m 4 dm","6,4 m"]],"alt":{"vi":"Bảng đổi số đo: 5 m 7 cm ghi 5,7 m; 2 kg 350 g ghi 2,35 kg; 6 m 4 dm ghi 6,4 m.","en":"Conversion table: 5 m 7 cm as 5.7 m; 2 kg 350 g as 2.35 kg; 6 m 4 dm as 6.4 m."}}),
        q("m5-dc-place-tt10", "m5-decimals", 3,
          {"vi":"Trong số 4,28, chữ số 8 ở hàng phần trăm. Nếu đổi chỗ chữ số 2 và chữ số 8 cho nhau thành 4,82, giá trị của chữ số 8 thay đổi thế nào?","en":"In 4.28, digit 8 is in the hundredths place. If digits 2 and 8 swap to make 4.82, how does the value of digit 8 change?"},
          {"vi":"Tăng gấp 10 lần, từ 0,08 thành 0,8","en":"Becomes 10 times larger, from 0.08 to 0.8"},
          [{"vi":"Giảm đi 10 lần, từ 0,8 thành 0,08","en":"Becomes 10 times smaller, from 0.8 to 0.08","loi":{"vi":"Thử ghi riêng giá trị của chữ số 8 ở số ban đầu và ở số mới rồi so sánh.","en":"Write the value of digit 8 in the first number and the new number, then compare."}},
            {"vi":"Giữ nguyên vì vẫn là chữ số 8 sau dấu phẩy","en":"Stays unchanged as it is still 8 after the point","loi":{"vi":"Hai chữ số đứng ngay sau dấu phẩy và ở vị trí thứ hai có cùng hàng không?","en":"Do the first and second places after the decimal point have the same value?"}},
            {"vi":"Tăng gấp 100 lần, từ 0,08 thành 8","en":"Becomes 100 times larger, from 0.08 to 8","loi":{"vi":"Chữ số 8 ở 4,82 đang đứng ở hàng đơn vị hay hàng phần mười?","en":"In 4.82, is digit 8 in the ones place or the tenths place?"}}],
          {"vi":"Ở 4,28 chữ số 8 có giá trị 0,08; ở 4,82 chữ số 8 sang hàng phần mười có giá trị 0,8, tăng gấp 10 lần (0,08 × 10 = 0,8).","en":"In 4.28, 8 stands for 0.08; in 4.82, 8 moves to tenths and stands for 0.8, which is 10 times larger (0.08 × 10 = 0.8)."}),
        q("m5-dc-cmp-tt9", "m5-decimals", 0,
          {"vi":"Trang viết bảng so sánh ba cặp số thập phân sau. Con đồng ý với nhận xét nào?","en":"Trang compared three pairs of decimals in this table. Which comment do you agree with?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì 3,40 có nhiều chữ số hơn nên lớn hơn","en":"Wrong in row 1, because 3.40 has more digits, so it is larger","loi":{"vi":"Thêm chữ số 0 vào tận cùng bên phải phần thập phân có làm đổi giá trị số không?","en":"Does adding a trailing zero at the right end of a decimal change its value?"}},
            {"vi":"Sai dòng 2, vì 65 lớn hơn 7 nên 1,65 lớn hơn","en":"Wrong in row 2, because 65 is larger than 7, so 1.65 is larger","loi":{"vi":"Thử viết thêm chữ số 0 để 1,7 có cùng hai chữ số phần thập phân rồi so.","en":"Try writing 1.7 with two decimal places, then compare both numbers."}},
            {"vi":"Sai dòng 3, vì 895 lớn hơn 9 nên 0,895 lớn hơn","en":"Wrong in row 3, because 895 is larger than 9, so 0.895 is larger","loi":{"vi":"Khi so hai số cùng phần nguyên 0, ta bắt đầu so từ hàng nào trước?","en":"When two numbers share whole part 0, which decimal place do you compare first?"}}],
          {"vi":"Cả ba dòng đều đúng: 3,40 = 3,4; 1,65 bé hơn 1,70; và 0,900 lớn hơn 0,895.","en":"All three rows are right: 3.40 equals 3.4; 1.65 is less than 1.70; and 0.900 is greater than 0.895."},
          {"loai":"bang","cot":[{"vi":"Cặp số","en":"Pair"},{"vi":"Kết quả","en":"Result"}],"hang":[["3,40 và 3,4",{"vi":"Bằng nhau","en":"Equal"}],["1,65 và 1,7",{"vi":"1,7 lớn hơn","en":"1.7 larger"}],["0,9 và 0,895",{"vi":"0,9 lớn hơn","en":"0.9 larger"}]],"alt":{"vi":"Bảng so sánh: 3,40 và 3,4 bằng nhau; 1,65 và 1,7 ghi 1,7 lớn hơn; 0,9 và 0,895 ghi 0,9 lớn hơn.","en":"Comparison table: 3.40 and 3.4 equal; 1.65 and 1.7 with 1.7 larger; 0.9 and 0.895 with 0.9 larger."}}),
        q("m5-dc-cmp-tt10", "m5-decimals", 2,
          {"vi":"Số 7,5 có một chữ số ở phần thập phân. Nếu viết thêm chữ số 0 vào tận cùng bên phải thành 7,50, điều gì thay đổi và điều gì giữ nguyên?","en":"The number 7.5 has one decimal place. If you add a zero at the right end to write 7.50, what changes and what stays the same?"},
          {"vi":"Cách viết dài hơn, nhưng giá trị số giữ nguyên","en":"The notation has more digits, but the value stays the same"},
          [{"vi":"Giá trị số tăng gấp 10 lần thành 75","en":"The value becomes 10 times larger","loi":{"vi":"Thử đổi cả 7,5 m và 7,50 m ra xăng-ti-mét rồi so sánh hai độ dài.","en":"Try converting both 7.5 m and 7.50 m into centimetres and compare them."}},
            {"vi":"Giá trị số giảm đi 10 lần vì thêm số 0","en":"The value becomes 10 times smaller","loi":{"vi":"Chữ số 5 trong 7,5 và trong 7,50 có cùng đứng ở hàng phần mười không?","en":"Is digit 5 in the tenths place in both 7.5 and 7.50?"}},
            {"vi":"Số 7,50 lớn hơn 7,5 vì 50 lớn hơn 5","en":"7.50 is larger than 7.5 because 50 is larger than 5","loi":{"vi":"5 phần mười bằng bao nhiêu phần trăm? Thử vẽ đoạn thẳng chia 10 và chia 100 phần.","en":"How many hundredths equal 5 tenths? Compare 5/10 and 50/100."}}],
          {"vi":"Viết thêm chữ số 0 vào tận cùng bên phải phần thập phân chỉ đổi cách viết (5/10 = 50/100), giá trị số vẫn bằng nhau.","en":"Adding a trailing zero to the right of a decimal changes only the notation (5/10 = 50/100); the value stays identical."}),
        q("m5-dc-apply-tt9", "m5-decimals", 2,
          {"vi":"Quân so kết quả của hai bạn ở ba môn (giả sử): dòng 1 là nhảy xa, dòng 2 là chạy 100 m, dòng 3 là ném bóng. Con kiểm tra lại, thấy thế nào?","en":"Quan compared two friends in three events (made-up data): row 1 is long jump, row 2 is a 100 m run, row 3 is ball throwing. Check it again. What do you find?"},
          {"vi":"Sai dòng 2, vì 15,8 giây là chạy nhanh hơn","en":"Wrong in row 2, because 15.8 seconds is the faster run"},
          [{"vi":"Sai dòng 1, vì 2,9 m xa hơn 3,05 m","en":"Wrong in row 1, because 2.9 m is farther than 3.05 m","loi":{"vi":"Thử viết cả hai số với hai chữ số ở phần thập phân rồi so.","en":"Try writing both numbers with two decimal places, then compare."}},
            {"vi":"Sai dòng 3, vì 9,35 m xa hơn 9,4 m","en":"Wrong in row 3, because 9.35 m is farther than 9.4 m","loi":{"vi":"35 và 4 ở đây có cùng là số phần trăm mét không?","en":"Are 35 and 4 here both numbers of hundredths of a metre?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Ở mỗi môn, con số lớn hơn có luôn là kết quả tốt hơn không?","en":"In each event, is the larger number always the better result?"}}],
          {"vi":"Chạy cùng quãng đường, ai tốn ít giây hơn thì nhanh hơn: 15,8 giây ít hơn 16,1 giây nên dòng 2 sai. Dòng 1 có 3,05 lớn hơn 2,90; dòng 3 có 9,40 lớn hơn 9,35 nên đều đúng.","en":"Over the same distance, fewer seconds is faster: 15.8 s is less than 16.1 s, so row 2 is wrong. In row 1, 3.05 is more than 2.90; in row 3, 9.40 is more than 9.35, so both are right."},
          {"loai":"bang","cot":[{"vi":"Hai kết quả","en":"Two results"},{"vi":"Quân ghi","en":"Quan wrote"}],"hang":[[{"vi":"3,05 m; 2,9 m","en":"3.05 m; 2.9 m"},{"vi":"3,05 m xa hơn","en":"3.05 m farther"}],[{"vi":"15,8 s; 16,1 s","en":"15.8 s; 16.1 s"},{"vi":"16,1 s nhanh","en":"16.1 s faster"}],[{"vi":"9,4 m; 9,35 m","en":"9.4 m; 9.35 m"},{"vi":"9,4 m xa hơn","en":"9.4 m farther"}]],"alt":{"vi":"Bảng: 3,05 m; 2,9 m – 3,05 m xa hơn; 15,8 s; 16,1 s – 16,1 s nhanh; 9,4 m; 9,35 m – 9,4 m xa hơn.","en":"Table: 3.05 m; 2.9 m – 3.05 m farther; 15.8 s; 16.1 s – 16.1 s faster; 9.4 m; 9.35 m – 9.4 m farther."}}),
        q("m5-dc-apply-tt10", "m5-decimals", 0,
          {"vi":"Ở lần đo đầu, túi cam nặng 1,35 kg và túi táo nặng 1,4 kg (giả sử) nên túi táo nặng hơn. Nếu mẹ thêm vào túi cam một quả nặng 0,15 kg, túi nào nặng hơn và hơn bao nhiêu?","en":"A bag of oranges weighs 1.35 kg and apples weigh 1.4 kg (made-up data), so apples are heavier. If Mum adds a 0.15 kg orange to the orange bag, which is heavier now and by how much?"},
          {"vi":"Túi cam nặng hơn 0,1 kg","en":"Oranges are heavier by 0.1 kg"},
          [{"vi":"Túi táo vẫn nặng hơn 0,05 kg","en":"Apples are still heavier by 0.05 kg","loi":{"vi":"Thử cộng cân nặng mới của túi cam rồi đặt thẳng dấu phẩy khi so với 1,40 kg.","en":"Add the new orange weight first, lining up the decimal points to compare with 1.40 kg."}},
            {"vi":"Hai túi nặng bằng nhau, đều 1,5 kg","en":"Both bags weigh the same at 1.5 kg","loi":{"vi":"Túi táo ban đầu là 1,4 kg có được thêm quả nào không?","en":"Did the apple bag get any extra fruit added to its 1.4 kg?"}},
            {"vi":"Túi cam nặng hơn 0,15 kg","en":"Oranges are heavier by 0.15 kg","loi":{"vi":"0,15 kg là cân nặng của quả thêm vào. Trước khi thêm, hai túi có nặng bằng nhau không?","en":"0.15 kg is the weight of the added orange. Were the bags equal before it was added?"}}],
          {"vi":"Sau khi thêm, túi cam nặng 1,35 + 0,15 = 1,5 kg. So với túi táo 1,4 kg, túi cam nặng hơn 1,5 − 1,4 = 0,1 kg.","en":"After adding the orange, the bag weighs 1.35 + 0.15 = 1.5 kg, which is 1.5 − 1.4 = 0.1 kg heavier than the 1.4 kg apple bag."}),
        q("m5-au-units-tt9", "m5-area-units", 3,
          {"vi":"Đạt ghi bảng đổi ba số đo diện tích sau. Nhận xét nào đúng?","en":"Dat converted three area measures in this table. Which comment is right?"},
          {"vi":"Sai dòng 1, vì 1 ha bằng 10 000 m²","en":"Wrong in row 1, because 1 ha equals 10 000 m²"},
          [{"vi":"Sai dòng 2, vì 1 km² chỉ bằng 10 ha","en":"Wrong in row 2, because 1 km² is only 10 ha","loi":{"vi":"Hình vuông cạnh 1 km chứa bao nhiêu hình vuông cạnh 100 m (tức 1 ha)?","en":"How many 100 m squares (1 ha) fit inside a 1 km square?"}},
            {"vi":"Sai dòng 3, vì 1 m² chỉ bằng 10 dm²","en":"Wrong in row 3, because 1 m² is only 10 dm²","loi":{"vi":"Mỗi đơn vị diện tích liền kề nhau gấp kém nhau 10 lần hay 100 lần?","en":"Are adjacent area units 10 times or 100 times apart?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Kiểm tra lại hệ số đổi giữa các cặp đơn vị ở từng dòng trong bảng.","en":"Check the conversion factor between the units in every row of the table."}}],
          {"vi":"Vì 1 ha = 10 000 m² nên 2,5 ha = 25 000 m², không phải 2 500 m²; hai dòng còn lại đều đúng nên sai ở dòng 1.","en":"Since 1 ha = 10 000 m², 2.5 ha = 25 000 m², not 2 500 m²; the other two rows are right, so row 1 is wrong."},
          {"loai":"bang","cot":[{"vi":"Ban đầu","en":"Original"},{"vi":"Đổi ra","en":"Converted"}],"hang":[["2,5 ha","2 500 m²"],["4 km²","400 ha"],["8 m²","800 dm²"]],"alt":{"vi":"Bảng đổi diện tích: 2,5 ha ghi 2 500 m²; 4 km² ghi 400 ha; 8 m² ghi 800 dm².","en":"Area conversion table: 2.5 ha as 2 500 m²; 4 km² as 400 ha; 8 m² as 800 dm²."}}),
        q("m5-au-units-tt10", "m5-area-units", 1,
          {"vi":"Một khu đất hình vuông có cạnh dài 100 m nên diện tích bằng 1 ha. Nếu mở rộng mỗi cạnh khu đất gấp đôi thành 200 m, diện tích khu đất thay đổi thế nào?","en":"A square plot has 100 m sides, so its area is 1 ha. If each side doubles to 200 m, how does the area change?"},
          {"vi":"Tăng gấp 4 lần, thành 4 ha","en":"Becomes 4 times larger, reaching 4 ha"},
          [{"vi":"Tăng gấp 2 lần, thành 2 ha","en":"Becomes 2 times larger, reaching 2 ha","loi":{"vi":"Thử vẽ hình vuông mới chia làm các ô 100 m × 100 m rồi đếm xem có mấy ô.","en":"Sketch the new square split into 100 m × 100 m squares and count them."}},
            {"vi":"Tăng thêm 100 m², thành 10 100 m²","en":"Increases by 100 m² to 10 100 m²","loi":{"vi":"Diện tích hình vuông tính bằng cạnh cộng cạnh hay cạnh nhân cạnh?","en":"Is square area found by adding sides or multiplying side by side?"}},
            {"vi":"Tăng gấp 10 lần, thành 10 ha","en":"Becomes 10 times larger, reaching 10 ha","loi":{"vi":"Cách này lấy hệ số 10 từ đâu? Thử vẽ hình vuông mới rồi xếp các ô 100 m × 100 m vào.","en":"Where does the 10 come from? Sketch the new square and fit 100 m × 100 m squares into it."}}],
          {"vi":"Cạnh 200 m thì diện tích là 200 × 200 = 40 000 m² = 4 ha, tăng gấp 4 lần so với 1 ha ban đầu.","en":"With 200 m sides, the area is 200 × 200 = 40 000 m² = 4 ha, which is 4 times the original 1 ha."}),
        q("m5-au-calc-tt9", "m5-area-units", 1,
          {"vi":"Bốn khu đất hình chữ nhật (giả sử) được Ngân tính diện tích theo héc-ta trong bảng. Bài làm này đúng hay sai ở đâu?","en":"Ngan found the areas of four rectangular plots in hectares (made-up data) in this table. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 3, vì diện tích phải là 6 ha","en":"Wrong in row 3, because the area should be 6 ha"},
          [{"vi":"Sai dòng 1, vì 200 × 50 chỉ được 0,1 ha","en":"Wrong in row 1, because 200 × 50 makes only 0.1 ha","loi":{"vi":"Thử tính 200 × 50 bằng bao nhiêu mét vuông rồi chia cho 10 000.","en":"Multiply 200 × 50 in square metres, then divide by 10 000."}},
            {"vi":"Sai dòng 2, vì 250 × 80 phải được 20 ha","en":"Wrong in row 2, because 250 × 80 should make 20 ha","loi":{"vi":"Thử tính 250 × 80 rồi đếm cẩn thận số chữ số 0 khi đổi ra héc-ta.","en":"Multiply 250 × 80 and count the zeros carefully when converting to hectares."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Tính thử tích chiều dài nhân chiều rộng của từng dòng rồi đổi từ mét vuông sang héc-ta.","en":"Calculate length × width for each row and convert square metres to hectares."}}],
          {"vi":"Dòng 3 có 300 × 200 = 60 000 m² = 6 ha, không phải 60 ha; các dòng 1, 2, 4 đều đúng (1 ha, 2 ha, 3 ha).","en":"Row 3 gives 300 × 200 = 60 000 m² = 6 ha, not 60 ha; rows 1, 2, and 4 are all right (1 ha, 2 ha, 3 ha)."},
          {"loai":"bang","cot":[{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"},{"vi":"Diện tích","en":"Area"}],"hang":[["200 m","50 m","1 ha"],["250 m","80 m","2 ha"],["300 m","200 m","60 ha"],["500 m","60 m","3 ha"]],"alt":{"vi":"Bảng 4 khu đất: 200 m x 50 m = 1 ha; 250 m x 80 m = 2 ha; 300 m x 200 m = 60 ha; 500 m x 60 m = 3 ha.","en":"Table of 4 plots: 200 m by 50 m = 1 ha; 250 m by 80 m = 2 ha; 300 m by 200 m = 60 ha; 500 m by 60 m = 3 ha."}}),
        q("m5-au-calc-tt10", "m5-area-units", 3,
          {"vi":"Biểu đồ ghi diện tích ba khu trồng cây (giả sử), tổng hiện chưa đủ 1 km². Nếu Khu C trồng thêm 15 ha nữa, tổng diện tích cả ba khu đổi thành bao nhiêu ki-lô-mét vuông?","en":"The chart shows sample areas of three planted zones, totalling under 1 km². If Zone C adds 15 ha, what does the total area become in square kilometres?"},
          {"vi":"Tăng từ 0,85 km² thành đúng 1 km²","en":"Rises from 0.85 km² to exactly 1 km²"},
          [{"vi":"Tăng từ 8,5 km² thành 10 km²","en":"Rises from 8.5 km² to 10 km²","loi":{"vi":"Thử nhớ lại 1 km² bằng 10 ha hay 100 ha trước khi đổi tổng.","en":"Recall whether 1 km² equals 10 ha or 100 ha before converting the total."}},
            {"vi":"Tăng từ 0,85 km² thành 0,865 km²","en":"Rises from 0.85 km² to 0.865 km²","loi":{"vi":"1 ha bằng một phần mấy của 1 km²? Thử viết 15 ha theo ki-lô-mét vuông.","en":"What fraction of 1 km² is 1 ha? Try writing 15 ha in square kilometres."}},
            {"vi":"Tăng từ 0,85 km² thành 1,05 km²","en":"Rises from 0.85 km² to 1.05 km²","loi":{"vi":"Thử cộng lại từng cột trong biểu đồ thật chậm, để ý số nhớ sang hàng chục.","en":"Add the bars again slowly and watch what you carry to the tens."}}],
          {"vi":"Tổng ban đầu là 25 + 35 + 25 = 85 ha = 0,85 km². Thêm 15 ha thành 100 ha = 1 km².","en":"The initial total is 25 + 35 + 25 = 85 ha = 0.85 km². Adding 15 ha makes 100 ha = 1 km²."},
          {"loai":"cot","donVi":{"vi":"ha","en":"ha"},"vach":5,"cot":[{"nhan":{"vi":"Khu A","en":"Zone A"},"so":25},{"nhan":{"vi":"Khu B","en":"Zone B"},"so":35},{"nhan":{"vi":"Khu C","en":"Zone C"},"so":25}],"alt":{"vi":"Biểu đồ cột diện tích trồng cây giả sử: Khu A 25 ha, Khu B 35 ha, Khu C 25 ha.","en":"Bar chart of sample planted areas: Zone A 25 ha, Zone B 35 ha, Zone C 25 ha."}}),
        q("m5-au-apply-tt9", "m5-area-units", 0,
          {"vi":"Một sân thể thao (giả sử) dài 120 m, rộng 50 m. Sơn tính số ki-lô-gam hạt cỏ cần gieo (biết 1 ha cần 40 kg) theo sơ đồ sau. Con đồng ý với nhận xét nào?","en":"A sports pitch (made-up data) is 120 m by 50 m. Son calculated grass seed needed (40 kg per ha) in three steps. Which comment do you agree with?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì diện tích là dài cộng rộng rồi nhân 2","en":"Wrong at step 1, because area is length plus width, then doubled","loi":{"vi":"Công thức cộng chiều dài và chiều rộng rồi nhân 2 dùng cho chu vi hay diện tích?","en":"Does adding length and width then doubling find perimeter or area?"}},
            {"vi":"Sai bước 2, vì 6 000 m² phải bằng 6 ha","en":"Wrong at step 2, because 6 000 m² should be 6 ha","loi":{"vi":"Thử so sánh 6 000 m² với 1 ha = 10 000 m² xem lớn hơn hay bé hơn 1 ha.","en":"Compare 6 000 m² with 1 ha = 10 000 m²: is it more or less than 1 ha?"}},
            {"vi":"Sai bước 3, vì phải lấy 40 chia cho 0,6","en":"Wrong at step 3, because 40 should be divided by 0.6","loi":{"vi":"Nếu 1 ha cần 40 kg thì 0,6 ha cần nhiều hơn hay ít hơn 40 kg?","en":"If 1 ha needs 40 kg, does 0.6 ha need more or less than 40 kg?"}}],
          {"vi":"Cả ba bước đều đúng: 120 × 50 = 6 000 m²; đổi ra 0,6 ha; và 0,6 × 40 = 24 kg hạt cỏ.","en":"All three steps are right: 120 × 50 = 6 000 m²; that is 0.6 ha; and 0.6 × 40 = 24 kg of seed."},
          {"loai":"day","o":[{"vi":"120 × 50 = 6 000 m²","en":"120 × 50 = 6 000 m²"},{"vi":"6 000 m² = 0,6 ha","en":"6 000 m² = 0.6 ha"},{"vi":"40 × 0,6 = 24 kg","en":"40 × 0.6 = 24 kg"}],"alt":{"vi":"Sơ đồ 3 bước: 120 nhân 50 bằng 6 000 m², 6 000 m² bằng 0,6 ha, 40 nhân 0,6 bằng 24 kg.","en":"Three-step diagram: 120 × 50 = 6 000 m², 6 000 m² = 0.6 ha, 40 × 0.6 = 24 kg."}}),
        q("m5-au-apply-tt10", "m5-area-units", 2,
          {"vi":"Một nông trại hình chữ nhật dài 400 m, rộng 150 m (giả sử) nên rộng 6 ha. Nếu giữ nguyên chiều dài 400 m nhưng tăng chiều rộng lên 200 m, diện tích nông trại đổi thế nào?","en":"A rectangular farm is 400 m by 150 m (made-up data), giving 6 ha. Keeping the 400 m length but widening it to 200 m, how does the area change?"},
          {"vi":"Tăng thêm 2 ha, thành 8 ha","en":"Increases by 2 ha, reaching 8 ha"},
          [{"vi":"Tăng thêm 50 ha, thành 56 ha","en":"Increases by 50 ha, reaching 56 ha","loi":{"vi":"50 là số mét chiều rộng thêm vào, hay là số héc-ta?","en":"Is 50 the extra metres of width, or a number of hectares?"}},
            {"vi":"Tăng thêm 0,5 ha, thành 6,5 ha","en":"Increases by 0.5 ha, reaching 6.5 ha","loi":{"vi":"Dải đất thêm vào rộng 50 m, nhưng dài bao nhiêu mét?","en":"The added strip is 50 m wide, but how long is it?"}},
            {"vi":"Tăng thêm 20 ha, thành 26 ha","en":"Increases by 20 ha, reaching 26 ha","loi":{"vi":"Thử nhớ lại: 1 ha bằng bao nhiêu mét vuông?","en":"Think again: how many square metres are in 1 ha?"}}],
          {"vi":"Diện tích mới là 400 × 200 = 80 000 m² = 8 ha, tăng thêm 8 − 6 = 2 ha so với trước.","en":"The new area is 400 × 200 = 80 000 m² = 8 ha, an increase of 8 − 6 = 2 ha."})
      ]
    },
    {
      id: "toan5-tl-ban-do-ti-so", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: tỉ lệ bản đồ, hiệu và tỉ số","en":"Maths 5 · Spot the slip, try a change: map scale, difference and ratio"}, goal: GOAL,
      levels: [
        lv("m5-sc-real", "Từ bản đồ ra độ dài thật", "From the map to real lengths"),
        lv("m5-sc-draw", "Từ độ dài thật ra bản đồ", "From real lengths to the map"),
        lv("m5-dr-solve", "Tìm hai số khi biết hiệu và tỉ số", "Finding two numbers from difference and ratio"),
        lv("m5-dr-apply", "Dùng hiệu và tỉ số", "Using difference and ratio")
      ],
      questions: [
        q("m5-sc-real-tt9", "m5-map-scale", 2,
          {"vi":"Trên bản đồ tỉ lệ 1 : 25 000 (giả sử), quãng đường dài 6 cm. Khoa đổi ra ki-lô-mét theo sơ đồ sau. Con đồng ý với nhận xét nào?","en":"On a 1 : 25 000 map (made-up data), a road measures 6 cm. Khoa converted it to kilometres in three steps. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì 150 000 cm bằng 1 500 m","en":"Wrong at step 2, because 150 000 cm equals 1 500 m"},
          [{"vi":"Sai bước 1, vì phải lấy 25 000 chia cho 6","en":"Wrong at step 1, because 25 000 should be divided by 6","loi":{"vi":"Mỗi 1 cm trên bản đồ ứng với 25 000 cm ngoài thật, vậy 6 cm gấp lên hay chia đi?","en":"Each 1 cm on the map equals 25 000 cm in reality, so should 6 cm multiply or divide?"}},
            {"vi":"Sai bước 3, vì 15 000 m chỉ bằng 1,5 km","en":"Wrong at step 3, because 15 000 m is only 1.5 km","loi":{"vi":"Thử lấy 15 000 chia cho 1 000 xem bước 3 có tính đúng theo kết quả bước 2 không.","en":"Check 15 000 divided by 1 000 to see if step 3 follows step 2 correctly."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Kiểm tra lại từng phép tính và hệ số đổi đơn vị ở mỗi ô của sơ đồ.","en":"Check every calculation and unit conversion factor in each box of the diagram."}}],
          {"vi":"Bước 1 đúng (150 000 cm). Vì 1 m = 100 cm nên 150 000 cm = 1 500 m, Khoa chia 10 ra 15 000 m nên sai ngay từ bước 2.","en":"Step 1 is right (150 000 cm). Since 1 m = 100 cm, 150 000 cm = 1 500 m; dividing by 10 makes step 2 the first error."},
          {"loai":"day","o":[{"vi":"6 × 25 000 = 150 000","en":"6 × 25 000 = 150 000"},{"vi":"150 000 cm = 15 000 m","en":"150 000 cm = 15 000 m"},{"vi":"15 000 m = 15 km","en":"15 000 m = 15 km"}],"alt":{"vi":"Sơ đồ 3 bước: 6 nhân 25 000 bằng 150 000 cm, đổi thành 15 000 m, rồi đổi thành 15 km.","en":"Three-step diagram: 6 × 25 000 = 150 000 cm, then 15 000 m, then 15 km."}}),
        q("m5-sc-real-tt10", "m5-map-scale", 0,
          {"vi":"Đường đi từ nhà qua bưu điện tới trường trên bản đồ tỉ lệ 1 : 10 000 (giả sử) gồm hai chặng như hình. Nếu cùng hình vẽ đó lại ghi tỉ lệ 1 : 20 000, độ dài thật đổi thế nào?","en":"The route from home via the post office to school on a 1 : 10 000 map (made-up data) is shown. If the exact same drawing used scale 1 : 20 000 instead, how would the real distance change?"},
          {"vi":"Tăng gấp đôi, từ 800 m thành 1 600 m","en":"Doubles, from 800 m to 1 600 m"},
          [{"vi":"Giảm một nửa, từ 800 m còn 400 m","en":"Halves, from 800 m to 400 m","loi":{"vi":"Ở tỉ lệ 1 : 20 000, mỗi 1 cm trên giấy ứng với bao nhiêu mét ngoài đời so với 1 : 10 000?","en":"At 1 : 20 000, does 1 cm on paper represent more or fewer real metres than at 1 : 10 000?"}},
            {"vi":"Giữ nguyên 800 m vì hình vẽ không đổi","en":"Stays at 800 m as the drawing is unchanged","loi":{"vi":"Khi tỉ lệ thu nhỏ gấp đôi mà số xăng-ti-mét trên giấy giữ nguyên, đường thật có đổi không?","en":"If the scale shrinks twice as much while paper centimetres stay the same, does real length change?"}},
            {"vi":"Tăng gấp đôi, từ 500 m thành 1 000 m","en":"Doubles, from 500 m to 1 000 m","loi":{"vi":"Thử cộng cả hai chặng trên hình xem tổng độ dài trên bản đồ là mấy xăng-ti-mét.","en":"Add both segments on the route to find the total centimetres on the map."}}],
          {"vi":"Tổng trên bản đồ là 3 + 5 = 8 cm. Ở tỉ lệ 1 : 10 000 dài 800 m; đổi sang 1 : 20 000 thì dài 1 600 m (gấp đôi).","en":"Total map length is 3 + 5 = 8 cm. At 1 : 10 000 that is 800 m; at 1 : 20 000 each 1 cm is 200 m, giving 1 600 m (double)."},
          {"loai":"duong","duong":[{"ten":{"vi":"Trên bản đồ","en":"On map"},"chang":[{"vi":"3 cm","en":"3 cm"},{"vi":"5 cm","en":"5 cm"}]}],"alt":{"vi":"Đường trên bản đồ gồm hai chặng nối tiếp nhau: chặng một 3 cm, chặng hai 5 cm.","en":"Map route with two consecutive segments: 3 cm then 5 cm."}}),
        q("m5-sc-draw-tt9", "m5-map-scale", 3,
          {"vi":"Cần vẽ con đường dài 3,6 km (giả sử) lên bản đồ tỉ lệ 1 : 60 000. Minh tính độ dài trên giấy theo sơ đồ sau. Con kiểm tra lại, thấy thế nào?","en":"A 3.6 km road (made-up data) is drawn at scale 1 : 60 000. Minh calculated the map length in three steps. Check it again. What do you find?"},
          {"vi":"Sai bước 1, vì 3,6 km bằng 360 000 cm","en":"Wrong at step 1, because 3.6 km equals 360 000 cm"},
          [{"vi":"Sai bước 2, vì phải nhân với 60 000","en":"Wrong at step 2, because it should be multiplied by 60 000","loi":{"vi":"Độ dài trên giấy phải nhỏ hơn hay lớn hơn độ dài ngoài thực tế?","en":"Should the length on paper be smaller or larger than the real length?"}},
            {"vi":"Sai bước 3, vì 36 000 : 60 000 phải bằng 6","en":"Wrong at step 3, because 36 000 : 60 000 should be 6","loi":{"vi":"Thử kiểm lại 36 000 chia 60 000 xem số bị chia nhỏ hơn số chia thì thương ra bao nhiêu.","en":"Check 36 000 : 60 000: if the dividend is smaller than the divisor, is the quotient 6 or 0.6?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Kiểm tra lại từng bước đổi đơn vị và phép chia trong sơ đồ.","en":"Check every unit conversion and division step in the diagram."}}],
          {"vi":"Vì 1 km = 100 000 cm nên 3,6 km = 360 000 cm; Minh đổi thiếu một chữ số 0 thành 36 000 cm nên sai ngay từ bước 1.","en":"Since 1 km = 100 000 cm, 3.6 km = 360 000 cm; dropping a zero makes step 1 the first mistake."},
          {"loai":"day","o":[{"vi":"3,6 km = 36 000 cm","en":"3.6 km = 36 000 cm"},{"vi":"36 000 : 60 000","en":"36 000 : 60 000"},{"vi":"Kết quả: 0,6 cm","en":"Result: 0.6 cm"}],"alt":{"vi":"Sơ đồ 3 bước: 3,6 km bằng 36 000 cm, lấy 36 000 chia 60 000, kết quả 0,6 cm.","en":"Three-step diagram: 3.6 km = 36 000 cm, divide 36 000 by 60 000, result 0.6 cm."}}),
        q("m5-sc-draw-tt10", "m5-map-scale", 1,
          {"vi":"Một sân trường dài 180 m (giả sử) được vẽ theo tỉ lệ 1 : 3 000 nên dài 6 cm trên giấy. Nếu giữ nguyên sân 180 m nhưng đổi sang tỉ lệ 1 : 1 500, đoạn vẽ trên giấy đổi thế nào?","en":"A 180 m schoolyard (made-up data) is 6 cm long on a 1 : 3 000 plan. Keeping 180 m but changing the scale to 1 : 1 500, how does the drawn length change?"},
          {"vi":"Dài gấp đôi, từ 6 cm thành 12 cm","en":"Doubles in length, from 6 cm to 12 cm"},
          [{"vi":"Ngắn một nửa, từ 6 cm còn 3 cm","en":"Halves in length, from 6 cm to 3 cm","loi":{"vi":"Tỉ lệ 1 : 1 500 thu nhỏ ít lần hơn hay nhiều lần hơn tỉ lệ 1 : 3 000?","en":"Does 1 : 1 500 shrink the yard fewer times or more times than 1 : 3 000?"}},
            {"vi":"Giữ nguyên 6 cm vì sân vẫn dài 180 m","en":"Stays at 6 cm because the yard is still 180 m","loi":{"vi":"Sân không đổi, nhưng mỗi 1 cm trên giấy có còn ứng với 3 000 cm nữa không?","en":"The yard is the same, but does 1 cm on paper still stand for 3 000 cm?"}},
            {"vi":"Dài thêm 1,5 cm, thành 7,5 cm","en":"Grows by 1.5 cm to 7.5 cm","loi":{"vi":"Số 1,5 này lấy từ đâu ra? Con số 1 500 trong tỉ lệ nói lên điều gì?","en":"Where does this 1.5 come from? What does 1 500 in the scale tell us?"}}],
          {"vi":"Đổi 180 m = 18 000 cm. Ở tỉ lệ 1 : 1 500, độ dài vẽ là 18 000 : 1 500 = 12 cm, gấp đôi so với 6 cm trước đó.","en":"180 m = 18 000 cm. At 1 : 1 500, the drawn length is 18 000 ÷ 1 500 = 12 cm, double the earlier 6 cm."}),
        q("m5-dr-solve-tt9", "m5-difference-ratio", 1,
          {"vi":"Hai số có hiệu bằng 56 và tỉ số của số bé với số lớn là 3 : 5. Kiên tìm số bé theo sơ đồ sau. Nhận xét nào đúng?","en":"Two numbers have difference 56 and ratio 3 : 5. Kien found the smaller number in three steps. Which comment is right?"},
          {"vi":"Sai bước 1, vì 56 ứng với 5 − 3 = 2 phần","en":"Wrong at step 1, because 56 stands for 5 − 3 = 2 parts"},
          [{"vi":"Sai bước 2, vì 56 : 8 phải bằng 8","en":"Wrong at step 2, because 56 : 8 should be 8","loi":{"vi":"Thử nhân ngược 7 × 8 xem phép chia ở bước 2 có khớp bước 1 không.","en":"Multiply 7 × 8 backwards to check whether step 2 matches step 1."}},
            {"vi":"Sai bước 3, vì số bé phải lấy 7 × 5","en":"Wrong at step 3, because the smaller number should be 7 × 5","loi":{"vi":"Trong tỉ số 3 : 5, số bé ứng với 3 phần hay 5 phần?","en":"In the ratio 3 : 5, does the smaller number have 3 parts or 5 parts?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Thử tìm cả hai số từ kết quả trên rồi kiểm xem hiệu có đúng 56 không.","en":"Find both numbers from these steps and test whether their difference is really 56."}}],
          {"vi":"Đề cho hiệu 56 nên phải tìm hiệu số phần là 5 − 3 = 2 phần, không phải cộng 5 + 3 = 8 phần; sai ngay từ bước 1.","en":"Given difference 56, find the difference of parts 5 − 3 = 2, not 5 + 3 = 8; step 1 is the first mistake."},
          {"loai":"day","o":[{"vi":"Số phần: 5 + 3 = 8","en":"Parts: 5 + 3 = 8"},{"vi":"1 phần: 56 : 8 = 7","en":"1 part: 56 ÷ 8 = 7"},{"vi":"Số bé: 7 × 3 = 21","en":"Smaller: 7 × 3 = 21"}],"alt":{"vi":"Sơ đồ 3 bước: số phần 5 cộng 3 bằng 8, 1 phần là 56 chia 8 bằng 7, số bé là 7 nhân 3 bằng 21.","en":"Three-step diagram: parts 5 + 3 = 8, 1 part 56 ÷ 8 = 7, smaller 7 × 3 = 21."}}),
        q("m5-dr-solve-tt10", "m5-difference-ratio", 3,
          {"vi":"Hai số có hiệu là 30 và tỉ số 1 : 4 nên số bé là 10. Nếu giữ nguyên hiệu 30 nhưng đổi tỉ số thành 1 : 6, số bé thay đổi thế nào?","en":"Two numbers have difference 30 and ratio 1 : 4, so the smaller is 10. Keeping difference 30 but changing the ratio to 1 : 6, how does the smaller number change?"},
          {"vi":"Giảm từ 10 xuống còn 6","en":"Decreases from 10 to 6"},
          [{"vi":"Tăng từ 10 lên thành 15","en":"Increases from 10 to 15","loi":{"vi":"Khi hiệu giữ nguyên 30 mà hiệu số phần tăng từ 3 lên 5, mỗi phần to lên hay nhỏ đi?","en":"If the difference stays 30 while the gap in parts grows from 3 to 5, does 1 part get bigger or smaller?"}},
            {"vi":"Giữ nguyên bằng 10 vì hiệu vẫn là 30","en":"Stays at 10 because the difference is still 30","loi":{"vi":"Số bé là 10 thì số lớn theo tỉ số mới là bao nhiêu? Hiệu có còn 30 không?","en":"If the smaller stays 10, what is the larger in the new ratio? Is the difference still 30?"}},
            {"vi":"Giảm từ 10 xuống còn 5","en":"Decreases from 10 to 5","loi":{"vi":"Cách này chia 30 cho số phần của số lớn. 30 là số lớn hay là hiệu?","en":"This divides 30 by the parts of the larger number. Is 30 the larger number or the difference?"}}],
          {"vi":"Với tỉ số 1 : 6, hiệu số phần là 6 − 1 = 5 phần. Giá trị 1 phần (cũng là số bé) là 30 : 5 = 6, giảm từ 10 xuống 6.","en":"With ratio 1 : 6, the difference is 6 − 1 = 5 parts. One part (the smaller number) is 30 ÷ 5 = 6, down from 10."}),
        q("m5-dr-apply-tt9", "m5-difference-ratio", 0,
          {"vi":"Bình lớn chứa gấp 4 lần bình nhỏ và nhiều hơn bình nhỏ 18 lít nước (giả sử). Hà tìm lượng nước bình lớn theo sơ đồ sau. Bài làm này đúng hay sai ở đâu?","en":"A large tank holds 4 times as much water as a small one, and 18 litres more (made-up data). Ha found the large tank's volume in three steps. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì phải cộng 4 + 1 = 5 phần","en":"Wrong at step 1, because it should be 4 + 1 = 5 parts","loi":{"vi":"Đề bài cho tổng hai bình hay hiệu lượng nước giữa hai bình?","en":"Does the problem give the total of both tanks or the difference between them?"}},
            {"vi":"Sai bước 2, vì phải lấy 18 chia cho 4","en":"Wrong at step 2, because 18 should be divided by 4","loi":{"vi":"18 lít là phần nhiều hơn giữa 4 phần và 1 phần, vậy 18 lít ứng với mấy phần?","en":"18 litres is the extra amount between 4 parts and 1 part; how many parts is that?"}},
            {"vi":"Sai bước 3, vì bình lớn chỉ có 3 phần","en":"Wrong at step 3, because the large tank has only 3 parts","loi":{"vi":"Thử lấy kết quả bình lớn trừ bình nhỏ (6 lít) xem có đúng hơn 18 lít không.","en":"Subtract the small tank (6 litres) from the large tank result to check if the difference is 18 litres."}}],
          {"vi":"Cả ba bước đều đúng: hiệu số phần 4 − 1 = 3 phần; bình nhỏ 18 : 3 = 6 lít; bình lớn 6 × 4 = 24 lít (thử lại: 24 − 6 = 18 lít).","en":"All three steps are right: 4 − 1 = 3 parts; small tank 18 ÷ 3 = 6 litres; large tank 6 × 4 = 24 litres (check: 24 − 6 = 18)."},
          {"loai":"day","o":[{"vi":"Hiệu: 4 − 1 = 3 phần","en":"Gap: 4 − 1 = 3 parts"},{"vi":"Nhỏ: 18 : 3 = 6 lít","en":"Small: 18 ÷ 3 = 6 litres"},{"vi":"Lớn: 6 × 4 = 24 lít","en":"Large: 6 × 4 = 24 litres"}],"alt":{"vi":"Sơ đồ 3 bước: hiệu 4 trừ 1 bằng 3 phần, bình nhỏ 18 chia 3 bằng 6 lít, bình lớn 6 nhân 4 bằng 24 lít.","en":"Three-step diagram: gap 4 − 1 = 3 parts, small 18 ÷ 3 = 6 litres, large 6 × 4 = 24 litres."}}),
        q("m5-dr-apply-tt10", "m5-difference-ratio", 2,
          {"vi":"Biểu đồ ghi tiền tiết kiệm giả sử của hai chị em (tỉ số 2 : 5, chị hơn em 150 000 đồng). Nếu cả hai cùng bỏ thêm 50 000 đồng, điều gì giữ nguyên và điều gì thay đổi?","en":"The pictogram shows sample savings of two siblings (ratio 2 : 5, difference 150 000 dong). If both add 50 000 dong, what stays the same and what changes?"},
          {"vi":"Hiệu vẫn là 150 000 đồng, nhưng tỉ số đổi","en":"Difference stays 150 000 dong, but the ratio changes"},
          [{"vi":"Cả hiệu lẫn tỉ số 2 : 5 đều giữ nguyên","en":"Both the difference and 2 : 5 ratio stay unchanged","loi":{"vi":"Thử vẽ thêm một hình vào mỗi hàng rồi đọc lại tỉ số.","en":"Draw one more icon in each row and read the ratio again."}},
            {"vi":"Hiệu tăng lên 200 000 đồng, tỉ số giữ nguyên","en":"Difference rises to 200 000 dong, ratio unchanged","loi":{"vi":"Mỗi hàng dài thêm một hình thì hàng dưới hơn hàng trên mấy hình?","en":"If each row grows by one icon, how many more icons does the lower row have?"}},
            {"vi":"Hiệu giảm còn 100 000 đồng và tỉ số đổi","en":"Difference drops to 100 000 dong and ratio changes","loi":{"vi":"Cách này bớt 50 000 đồng của chị. Đề cho chị bớt đi hay thêm vào?","en":"This takes 50 000 dong from the older one. Does the question take away or add?"}}],
          {"vi":"Sau khi mỗi người thêm 50 000 đồng, em có 150 000 đồng và chị có 300 000 đồng: hiệu vẫn là 150 000 đồng, nhưng tỉ số đổi từ 2 : 5 thành 1 : 2.","en":"After adding 50 000 dong each, savings become 150 000 and 300 000 dong: the difference stays 150 000 dong, while the ratio changes from 2 : 5 to 1 : 2."},
          {"loai":"tranh","moiHinh":50000,"vat":{"vi":"đồng","en":"dong"},"hang":[{"nhan":{"vi":"Em","en":"Younger"},"soHinh":2},{"nhan":{"vi":"Chị","en":"Older"},"soHinh":5}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 50 000 đồng): Em có 2 hình, Chị có 5 hình.","en":"Pictogram (each icon 50 000 dong): Younger has 2 icons, Older has 5 icons."}})
      ]
    },
    {
      id: "toan5-tl-may-tinh-van-toc", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: máy tính, thời gian và vận tốc","en":"Maths 5 · Spot the slip, try a change: calculators, time and speed"}, goal: GOAL,
      levels: [
        lv("m5-ca-keys", "Bấm máy tính cầm tay", "Pressing calculator keys"),
        lv("m5-ca-check", "Kiểm kết quả trên màn hình", "Checking the screen"),
        lv("m5-tc-mul", "Nhân số đo thời gian", "Multiplying times"),
        lv("m5-tc-div", "Chia số đo thời gian", "Dividing times"),
        lv("m5-sp-calc", "Tính vận tốc", "Working out speed"),
        lv("m5-sp-motion", "Hai xe cùng chuyển động", "Two bikes moving")
      ],
      questions: [
        q("m5-ca-keys-tt9", "m5-calculator", 2,
          {"vi":"Cần tính 200 − 15 × 6 trên máy tính bốn phép tính (làm lần lượt theo thứ tự bấm). Chi bấm theo sơ đồ sau. Con kiểm tra lại, thấy thế nào?","en":"To find 200 − 15 × 6 on a basic calculator (left-to-right), Chi pressed the sequence shown. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì phải tính 15 × 6 trước","en":"Wrong at step 2, because 15 × 6 must be done first"},
          [{"vi":"Sai bước 1, vì phải bấm AC sau khi tính xong","en":"Wrong at step 1, because AC should be pressed after the sum","loi":{"vi":"Nếu số cũ còn trên màn hình thì phép tính mới có bị lẫn không?","en":"If an old number is still on the screen, could it mix with the new sum?"}},
            {"vi":"Sai bước 3, vì 185 × 6 phải bằng 910","en":"Wrong at step 3, because 185 × 6 should be 910","loi":{"vi":"Thử tính nhẩm 185 × 6 xem bước 3 có ra đúng 1 110 theo bước 2 không.","en":"Check 185 × 6 to see if step 3 actually gives 1 110 from step 2."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Thử tính tay 200 − 15 × 6 theo đúng thứ tự thực hiện phép tính rồi so với kết quả trên máy.","en":"Work out 200 − 15 × 6 by hand using order of operations and compare with the screen."}}],
          {"vi":"Trong biểu thức 200 − 15 × 6 phải làm phép nhân 15 × 6 = 90 trước, rồi 200 − 90 = 110. Bấm 200 − 15 trước làm sai ngay từ bước 2.","en":"In 200 − 15 × 6, multiply 15 × 6 = 90 first, then 200 − 90 = 110. Pressing 200 − 15 first makes step 2 the first error."},
          {"loai":"day","o":[{"vi":"Bấm AC xoá máy","en":"Press AC to clear"},{"vi":"Bấm 200 − 15 = 185","en":"Press 200 − 15 = 185"},{"vi":"Bấm × 6 =","en":"Press × 6 ="},{"vi":"Màn hình hiện 1 110","en":"Screen shows 1 110"}],"alt":{"vi":"Sơ đồ 4 bước bấm máy: Bấm AC xoá máy, bấm 200 trừ 15 bằng 185, bấm nhân 6 bằng, màn hình hiện 1 110.","en":"Four-step calculator sequence: Press AC, press 200 − 15 = 185, press × 6 =, screen shows 1 110."}}),
        q("m5-ca-keys-tt10", "m5-calculator", 0,
          {"vi":"Đóng 87 cái bánh vào các hộp 8 cái, bấm 87 : 8 máy hiện 10,875 (tức 10 hộp, dư 7 cái). Nếu thêm 1 cái bánh thành 88 cái rồi bấm 88 : 8, màn hình đổi thế nào?","en":"Packing 87 cakes into boxes of 8, pressing 87 ÷ 8 shows 10.875 (10 boxes, 7 left). If 1 cake is added to make 88 and you press 88 ÷ 8, how does the screen change?"},
          {"vi":"Hiện số tự nhiên 11, không còn phần thập phân","en":"Shows whole number 11 with no decimal part"},
          [{"vi":"Hiện 10,876 vì chỉ thêm có 1 cái bánh","en":"Shows 10.876 as only 1 cake was added","loi":{"vi":"Sau dấu phẩy là phần của một hộp. Một cái bánh có phải là một phần nghìn hộp không?","en":"After the point is part of a box. Is one cake a thousandth of a box?"}},
            {"vi":"Hiện 11,1 vì còn dư 1 cái bánh mới thêm","en":"Shows 11.1 as the 1 added cake is left over","loi":{"vi":"Thử kiểm 11 × 8 bằng bao nhiêu rồi so với 88 cái bánh.","en":"Multiply 11 × 8 and compare it with 88 cakes."}},
            {"vi":"Hiện 10,975 vì phần thập phân tăng 0,1","en":"Shows 10.975 as the decimal rises by 0.1","loi":{"vi":"0,1 hộp là mấy cái bánh? Thử lấy 8 nhân với 0,1.","en":"How many cakes is 0.1 of a box? Try 8 times 0.1."}}],
          {"vi":"Thêm 1 cái thành 88 cái, chia hết cho 8 (88 : 8 = 11), nên màn hình hiện đúng số tự nhiên 11 và không còn số dư.","en":"Adding 1 makes 88 cakes, which divides evenly by 8 (88 ÷ 8 = 11), so the screen shows whole number 11 with no remainder."}),
        q("m5-ca-check-tt9", "m5-calculator", 3,
          {"vi":"Tùng bấm máy tính bốn phép nhân rồi ghi kết quả vào bảng. Nhận xét nào đúng?","en":"Tung used a calculator for four multiplications in this table. Which comment is right?"},
          {"vi":"Sai dòng 4, vì tích phải khoảng 12 000","en":"Wrong in row 4, because the product should be about 12 000"},
          [{"vi":"Sai dòng 1, vì 49 × 20 chỉ khoảng 100","en":"Wrong in row 1, because 49 × 20 is only about 100","loi":{"vi":"Thử làm tròn 49 thành 50 rồi nhân nhẩm với 20 xem kết quả cỡ bao nhiêu.","en":"Round 49 to 50 and multiply mentally by 20 to estimate the size."}},
            {"vi":"Sai dòng 2, vì 31 × 40 phải khoảng 12 000","en":"Wrong in row 2, because 31 × 40 should be about 12 000","loi":{"vi":"Thử làm tròn 31 thành 30 rồi nhân nhẩm với 40 xem có mấy chữ số 0.","en":"Round 31 to 30 and multiply by 40, counting the zeros carefully."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Ước lượng nhanh từng phép nhân bằng cách làm tròn các thừa số rồi so với bảng.","en":"Estimate each product by rounding the factors and compare with the table."}}],
          {"vi":"Ở dòng 4, 298 gần 300 nên 298 × 40 gần 12 000, không thể chỉ là 1 192 (thiếu một chữ số 0); ba dòng đầu đều đúng.","en":"In row 4, 298 is near 300 so 298 × 40 is near 12 000, not 1 192 (missing a zero); the first three rows are right."},
          {"loai":"bang","cot":[{"vi":"Phép tính","en":"Sum"},{"vi":"Kết quả","en":"Result"}],"hang":[["49 × 20","980"],["31 × 40","1 240"],["52 × 30","1 560"],["298 × 40","1 192"]],"alt":{"vi":"Bảng 4 phép nhân: 49 nhân 20 bằng 980; 31 nhân 40 bằng 1 240; 52 nhân 30 bằng 1 560; 298 nhân 40 bằng 1 192.","en":"Table of 4 products: 49 × 20 = 980; 31 × 40 = 1 240; 52 × 30 = 1 560; 298 × 40 = 1 192."}}),
        q("m5-ca-check-tt10", "m5-calculator", 1,
          {"vi":"Cửa hàng bán 25 hộp bút, mỗi hộp 14 000 đồng (giả sử), bấm đúng ra 350 000 đồng. Nếu người bấm quên gõ một chữ số 0 ở giá tiền thành 1 400 × 25, kết quả trên máy đổi thế nào?","en":"A shop sells 25 pencil boxes at 14 000 dong each (made-up data), giving 350 000 dong. If the cashier drops a zero and enters 1 400 × 25, how does the screen result change?"},
          {"vi":"Giảm 10 lần, chỉ còn hiện 35 000","en":"Drops 10 times, showing only 35 000"},
          [{"vi":"Giảm 100 lần, chỉ còn hiện 3 500","en":"Drops 100 times, showing only 3 500","loi":{"vi":"Giá tiền 1 400 kém 14 000 bao nhiêu lần: 10 lần hay 100 lần?","en":"How many times smaller is 1 400 than 14 000: 10 times or 100 times?"}},
            {"vi":"Giảm đi đúng 10 đồng, còn 349 990","en":"Drops by 10 dong to 349 990","loi":{"vi":"Bỏ bớt một chữ số 0 ở tận cùng của số tự nhiên là trừ 10 hay chia 10?","en":"Does dropping a final zero from a whole number subtract 10 or divide by 10?"}},
            {"vi":"Tăng gấp 10 lần thành 3 500 000","en":"Grows 10 times to 3 500 000","loi":{"vi":"1 400 nhỏ hơn hay lớn hơn 14 000?","en":"Is 1 400 smaller or larger than 14 000?"}}],
          {"vi":"Quên một chữ số 0 khiến giá giảm 10 lần từ 14 000 xuống 1 400, nên tích cũng giảm 10 lần còn 1 400 × 25 = 35 000.","en":"Dropping one zero cuts the price 10 times from 14 000 to 1 400, so the product also drops 10 times to 35 000."}),
        q("m5-tc-mul-tt9", "m5-time-calc", 1,
          {"vi":"Mỗi tiết thực hành dài 1 giờ 35 phút (giả sử). Vy tính tổng thời gian 3 tiết như vậy theo sơ đồ sau. Con đồng ý với nhận xét nào?","en":"Each workshop lasts 1 hour 35 minutes (made-up data). Vy calculated the total for 3 workshops in three steps. Which comment do you agree with?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì 35 × 3 chỉ bằng 95","en":"Wrong at step 1, because 35 × 3 is only 95","loi":{"vi":"Thử tính nhẩm 30 × 3 cộng với 5 × 3 xem bằng bao nhiêu phút.","en":"Try 30 × 3 plus 5 × 3 to check the total minutes."}},
            {"vi":"Sai bước 2, vì 105 phút là 1 giờ 5 phút","en":"Wrong at step 2, because 105 minutes is 1 hour 5 minutes","loi":{"vi":"1 giờ có 60 phút hay 100 phút? Thử lấy 105 trừ 60.","en":"Does 1 hour have 60 or 100 minutes? Try 105 − 60."}},
            {"vi":"Sai bước 3, vì phải giữ nguyên 3 giờ, thành 3 giờ 45 phút","en":"Wrong at step 3, because the 3 hours should stay, giving 3 h 45 min","loi":{"vi":"Phần 1 giờ đổi ra ở bước 2 cần cộng thêm vào 3 giờ hay bỏ đi?","en":"Should the 1 hour from step 2 be added to 3 hours or dropped?"}}],
          {"vi":"Cả ba bước đều đúng: 1 giờ 35 phút × 3 = 3 giờ 105 phút; đổi 105 phút = 1 giờ 45 phút; cộng vào 3 giờ được 4 giờ 45 phút.","en":"All three steps are right: 1 h 35 min × 3 = 3 h 105 min; 105 min = 1 h 45 min; adding 3 h gives 4 h 45 min."},
          {"loai":"day","o":[{"vi":"Nhân từng phần: 3 giờ 105 phút","en":"Multiply parts: 3 h 105 min"},{"vi":"105 phút = 1 giờ 45 phút","en":"105 min = 1 h 45 min"},{"vi":"Cộng lại: 4 giờ 45 phút","en":"Add up: 4 h 45 min"}],"alt":{"vi":"Sơ đồ 3 bước: nhân từng phần ra 3 giờ 105 phút, đổi 105 phút bằng 1 giờ 45 phút, cộng lại thành 4 giờ 45 phút.","en":"Three-step diagram: multiply parts to 3 h 105 min, convert 105 min = 1 h 45 min, add up to 4 h 45 min."}}),
        q("m5-tc-mul-tt10", "m5-time-calc", 3,
          {"vi":"Một máy lọc chạy 3 giờ 20 phút mỗi ngày nên trong 6 ngày chạy đúng 20 giờ (giả sử). Nếu mỗi ngày máy chạy tăng thêm 40 phút, tổng thời gian chạy trong 6 ngày đổi thành bao nhiêu?","en":"A filter runs 3 h 20 min daily, totalling 20 hours in 6 days (made-up data). If it runs 40 minutes longer each day, what does the 6-day total become?"},
          {"vi":"Tăng thêm 4 giờ, thành đúng 24 giờ","en":"Increases by 4 hours to exactly 24 hours"},
          [{"vi":"Tăng thêm 40 phút, thành 20 giờ 40 phút","en":"Increases by 40 minutes to 20 h 40 min","loi":{"vi":"Mỗi ngày đều tăng thêm 40 phút, vậy sau 6 ngày phải nhân 40 phút với mấy?","en":"Each of the 6 days adds 40 minutes, so what should you multiply 40 minutes by?"}},
            {"vi":"Tăng thêm 2 giờ 40 phút, thành 22 giờ 40 phút","en":"Increases by 2 h 40 min to 22 h 40 min","loi":{"vi":"Cách này đọc 240 phút thành 2 giờ 40 phút. Một giờ có bao nhiêu phút?","en":"This reads 240 minutes as 2 hours 40 minutes. How many minutes are in an hour?"}},
            {"vi":"Tăng thêm 6 giờ, thành 26 giờ","en":"Increases by 6 hours to 26 hours","loi":{"vi":"40 phút ít hơn 1 giờ, vậy 40 phút × 6 nhiều hơn hay ít hơn 6 giờ?","en":"40 minutes is less than 1 hour, so is 40 min × 6 more or less than 6 hours?"}}],
          {"vi":"Mỗi ngày tăng 40 phút thành đúng 4 giờ; trong 6 ngày máy chạy 4 × 6 = 24 giờ, tăng thêm 4 giờ (40 phút × 6 = 240 phút = 4 giờ).","en":"Adding 40 minutes makes 4 hours per day; over 6 days that is 4 × 6 = 24 hours, an increase of 4 hours (240 minutes)."}),
        q("m5-tc-div-tt9", "m5-time-calc", 0,
          {"vi":"Bốn bạn chia đều 6 giờ 20 phút trực thư viện (giả sử). Long tính thời gian mỗi bạn theo sơ đồ sau. Con kiểm tra lại, thấy thế nào?","en":"Four students share 6 h 20 min of library duty equally (made-up data). Long calculated each share as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì 2 giờ bằng 120 phút","en":"Wrong at step 2, because 2 hours equal 120 minutes"},
          [{"vi":"Sai bước 1, vì 6 giờ : 4 chỉ dư 1 giờ","en":"Wrong at step 1, because 6 h ÷ 4 leaves only 1 hour","loi":{"vi":"Thử lấy 1 giờ nhân với 4 rồi cộng số giờ dư xem có đủ 6 giờ không.","en":"Multiply 1 hour by 4, add the hours left and see if it makes 6 hours."}},
            {"vi":"Sai bước 3, vì 220 : 4 chỉ bằng 50","en":"Wrong at step 3, because 220 ÷ 4 is only 50","loi":{"vi":"Thử nhân ngược 55 với 4 rồi so với số phút đem chia.","en":"Multiply 55 by 4 and compare with the minutes being shared."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Thử nhân ngược kết quả 1 giờ 55 phút với 4 xem có ra đúng 6 giờ 20 phút không.","en":"Multiply 1 h 55 min back by 4 to test if it gives 6 h 20 min."}}],
          {"vi":"Bước 1 đúng (1 giờ, dư 2 giờ). Vì 1 giờ = 60 phút nên 2 giờ = 120 phút, cộng 20 phút thành 140 phút (không phải 220 phút); sai ở bước 2.","en":"Step 1 is right (1 h, remainder 2 h). Since 1 h = 60 min, 2 h = 120 min, plus 20 min is 140 min (not 220 min); step 2 is wrong."},
          {"loai":"day","o":[{"vi":"6 : 4 được 1, dư 2","en":"6 ÷ 4 is 1, 2 left"},{"vi":"2 giờ 20 phút = 220 phút","en":"2 h 20 min = 220 min"},{"vi":"220 phút : 4 = 55 phút","en":"220 min ÷ 4 = 55 min"},{"vi":"Mỗi bạn: 1 giờ 55 phút","en":"Each: 1 h 55 min"}],"alt":{"vi":"Dãy 4 ô: 6 : 4 được 1, dư 2, 2 giờ 20 phút = 220 phút, 220 phút : 4 = 55 phút, Mỗi bạn: 1 giờ 55 phút.","en":"4-step strip: 6 ÷ 4 is 1, 2 left, 2 h 20 min = 220 min, 220 min ÷ 4 = 55 min, Each: 1 h 55 min."}}),
        q("m5-tc-div-tt10", "m5-time-calc", 2,
          {"vi":"Một chương trình dài 2 giờ 40 phút chia đều cho 4 tiết mục nên mỗi tiết mục dài 40 phút (giả sử). Nếu giữ nguyên tổng 2 giờ 40 phút nhưng tăng thành 8 tiết mục đều nhau, mỗi tiết mục đổi thế nào?","en":"A 2 h 40 min show is split equally into 4 acts of 40 minutes each (made-up data). Keeping 2 h 40 min but splitting into 8 equal acts, how does each act change?"},
          {"vi":"Giảm một nửa, còn 20 phút mỗi tiết mục","en":"Halves to 20 minutes per act"},
          [{"vi":"Tăng gấp đôi, thành 80 phút mỗi tiết mục","en":"Doubles to 80 minutes per act","loi":{"vi":"Chia cùng một khoảng thời gian cho nhiều tiết mục hơn thì mỗi tiết mục dài ra hay ngắn lại?","en":"Sharing the same total time among more acts makes each act longer or shorter?"}},
            {"vi":"Giữ nguyên 40 phút vì tổng thời gian không đổi","en":"Stays at 40 minutes as total time is unchanged","loi":{"vi":"Thử nhân 40 phút × 8 tiết mục xem có vượt quá 2 giờ 40 phút không.","en":"Try multiplying 40 minutes × 8 acts: does it exceed 2 h 40 min?"}},
            {"vi":"Giảm còn 36 phút mỗi tiết mục","en":"Drops to 36 minutes per act","loi":{"vi":"Cách này thêm 4 tiết mục thì bớt 4 phút. Thử nhân 36 với 8 xem có khớp tổng không.","en":"This takes off 4 minutes for 4 more acts. Try 36 times 8: does it match the total?"}}],
          {"vi":"Tổng thời gian là 160 phút; khi số tiết mục tăng gấp đôi từ 4 lên 8, mỗi tiết mục giảm một nửa còn 160 : 8 = 20 phút.","en":"Total time is 160 minutes; doubling the acts from 4 to 8 halves each act to 160 ÷ 8 = 20 minutes."}),
        q("m5-sp-calc-tt9", "m5-speed", 2,
          {"vi":"Bác Hùng đạp xe đều hết 27 km trong 1 giờ 30 phút (giả sử). Dũng tính vận tốc theo sơ đồ sau. Nhận xét nào đúng?","en":"Uncle Hung cycled 27 km in 1 h 30 min (made-up data). Dung calculated the speed in three steps. Which comment is right?"},
          {"vi":"Sai bước 3, vì vận tốc là quãng đường chia thời gian","en":"Wrong at step 3, because speed is distance divided by time"},
          [{"vi":"Sai bước 1, vì 30 phút bằng 0,3 giờ","en":"Wrong at step 1, because 30 minutes equal 0.3 hours","loi":{"vi":"30 phút bằng một nửa của 60 phút, viết thành số thập phân là mấy phần mười giờ?","en":"30 minutes is half of 60 minutes; how is half an hour written as a decimal?"}},
            {"vi":"Sai bước 2, vì quãng đường phải đổi ra mét trước","en":"Wrong at step 2, because distance must be in metres first","loi":{"vi":"Khi cần tìm vận tốc theo đơn vị km/giờ, quãng đường để km và thời gian để giờ đã khớp chưa?","en":"For speed in km/h, do km for distance and hours for time already match?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Kiểm tra lại công thức liên hệ giữa vận tốc, quãng đường và thời gian ở từng bước.","en":"Check the formula linking speed, distance, and time across every step."}}],
          {"vi":"Bước 1 và bước 2 đúng (1,5 giờ và 27 km). Vận tốc bằng quãng đường chia thời gian (27 : 1,5 = 18 km/giờ), Dũng lại đem nhân nên sai ở bước 3.","en":"Steps 1 and 2 are right (1.5 h and 27 km). Speed equals distance divided by time (27 ÷ 1.5 = 18 km/h); multiplying makes step 3 wrong."},
          {"loai":"day","o":[{"vi":"1 giờ 30 phút = 1,5 giờ","en":"1 h 30 min = 1.5 h"},{"vi":"Quãng đường: 27 km","en":"Distance: 27 km"},{"vi":"27 × 1,5 = 40,5 km/giờ","en":"27 × 1.5 = 40.5 km/h"}],"alt":{"vi":"Sơ đồ 3 bước: đổi 1 giờ 30 phút bằng 1,5 giờ; quãng đường 27 km; vận tốc 27 nhân 1,5 bằng 40,5 km/giờ.","en":"Three-step diagram: 1 h 30 min = 1.5 h; distance 27 km; speed 27 × 1.5 = 40.5 km/h."}}),
        q("m5-sp-calc-tt10", "m5-speed", 0,
          {"vi":"Buổi sáng, chú An đạp xe đều quãng đường 30 km theo giờ đi và giờ tới trên hai đồng hồ (vận tốc 15 km/giờ, giả sử). Nếu chú đi chậm hơn để tới lúc 10 giờ, vận tốc mới đổi thế nào?","en":"In the morning, Uncle An cycles 30 km between the two clock times shown (15 km/h, sample). If Uncle An cycles slower to arrive at 10:00 instead, how does the speed change?"},
          {"vi":"Giảm từ 15 km/giờ xuống 10 km/giờ","en":"Drops from 15 km/h to 10 km/h"},
          [{"vi":"Tăng từ 15 km/giờ lên 20 km/giờ","en":"Rises from 15 km/h to 20 km/h","loi":{"vi":"Đi cùng quãng đường 30 km mà mất nhiều thời gian hơn thì vận tốc nhanh lên hay chậm đi?","en":"Covering the same 30 km in more time makes the speed faster or slower?"}},
            {"vi":"Giữ nguyên 15 km/giờ vì quãng đường vẫn 30 km","en":"Stays at 15 km/h as distance is still 30 km","loi":{"vi":"Quãng đường như cũ, nhưng số giờ đi có còn như cũ không?","en":"The distance is the same, but is the number of hours the same?"}},
            {"vi":"Giảm từ 15 km/giờ xuống 12 km/giờ","en":"Drops from 15 km/h to 12 km/h","loi":{"vi":"Đi 12 km mỗi giờ thì 30 km hết mấy giờ? Đối chiếu với giờ tới mới.","en":"At 12 km each hour, how long do 30 km take? Compare with the new arrival time."}}],
          {"vi":"Lúc đầu chú đi từ 7 giờ đến 9 giờ hết 2 giờ (30 : 2 = 15 km/giờ). Tới lúc 10 giờ là đi hết 3 giờ, vận tốc mới là 30 : 3 = 10 km/giờ.","en":"At first the ride is 7:00 to 9:00, or 2 hours (30 ÷ 2 = 15 km/h). Arriving at 10:00 takes 3 hours, so the new speed is 30 ÷ 3 = 10 km/h."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":0,"nhan":{"vi":"Giờ đi","en":"Start"}},{"gio":9,"phut":0,"nhan":{"vi":"Giờ tới","en":"Finish"}}],"alt":{"vi":"Hai đồng hồ buổi sáng: giờ đi chỉ 7 giờ đúng, giờ tới chỉ 9 giờ đúng.","en":"Two morning clocks: start at 7:00, finish at 9:00."}}),
        q("m5-sp-motion-tt9", "m5-speed", 3,
          {"vi":"Hai xe đạp ở hai đầu đường dài 54 km, cùng lúc đi về phía nhau, vận tốc 16 km/giờ và 11 km/giờ (giả sử). Thảo lập bảng tính lúc gặp. Bài làm này đúng hay sai ở đâu?","en":"Two cyclists 54 km apart start together towards each other at 16 km/h and 11 km/h (made-up). Thao fills in a table to find the meeting time. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 4, vì 54 : 27 bằng 2 giờ","en":"Wrong in row 4, because 54 ÷ 27 is 2 hours"},
          [{"vi":"Sai dòng 1, vì phải lấy 16 − 11 = 5","en":"Wrong in row 1, because it should be 16 − 11 = 5","loi":{"vi":"Hai xe đi ngược chiều về phía nhau thì sau 1 giờ khoảng cách giảm bằng tổng hay hiệu hai vận tốc?","en":"Moving towards each other, does the gap shrink by the sum or difference of speeds?"}},
            {"vi":"Sai dòng 2, vì sau 1 giờ hai xe chỉ gần lại 5 km","en":"Wrong in row 2, because after 1 hour they are only 5 km closer","loi":{"vi":"Sau 1 giờ, tổng quãng đường hai xe đi được có đúng bằng 27 km không?","en":"In 1 hour, do the two cyclists together cover 27 km?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Thử nhân ngược thời gian gặp nhau ghi trong bảng với tổng vận tốc xem có đúng 54 km không.","en":"Multiply the table's meeting time by the combined speed to check if it gives 54 km."}}],
          {"vi":"Tổng vận tốc là 16 + 11 = 27 km/giờ, nên thời gian gặp nhau là 54 : 27 = 2 giờ, không phải 3 giờ; dòng 4 sai.","en":"Combined speed is 16 + 11 = 27 km/h, so meeting time is 54 ÷ 27 = 2 hours, not 3 hours; row 4 is wrong."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Step"},{"vi":"Kết quả","en":"Value"}],"hang":[[{"vi":"Tổng vận tốc","en":"Sum speed"},"27 km/h"],[{"vi":"Gần sau 1 h","en":"1 h closer"},"27 km"],[{"vi":"Quãng đường","en":"Distance"},"54 km"],[{"vi":"Lúc gặp","en":"Meet time"},{"vi":"3 giờ","en":"3 hours"}]],"alt":{"vi":"Bảng tính gặp nhau: tổng vận tốc 27 km/h, gần sau 1 giờ là 27 km, quãng đường 54 km, lúc gặp ghi 3 giờ.","en":"Meeting table: sum speed 27 km/h, 1 h closer 27 km, distance 54 km, meet time listed as 3 hours."}}),
        q("m5-sp-motion-tt10", "m5-speed", 1,
          {"vi":"Hai xe đạp đi đều cùng chiều trên đường thẳng, cách nhau 16 km (giả sử); xe sau 22 km/giờ, xe trước 14 km/giờ nên đuổi kịp sau 2 giờ. Nếu xe trước tăng lên 18 km/giờ, thời gian đuổi kịp đổi thế nào?","en":"Two cyclists ride the same way 16 km apart (made-up data) at 22 km/h and 14 km/h, catching up in 2 hours. If the front cyclist speeds up to 18 km/h, how does catch-up time change?"},
          {"vi":"Tăng gấp đôi, từ 2 giờ thành 4 giờ","en":"Doubles, from 2 hours to 4 hours"},
          [{"vi":"Giảm một nửa, từ 2 giờ còn 1 giờ","en":"Halves, from 2 hours to 1 hour","loi":{"vi":"Xe trước chạy nhanh hơn thì mỗi giờ xe sau rút ngắn được nhiều hay ít khoảng cách hơn?","en":"If the front cyclist speeds up, does the rear cyclist close more or less distance per hour?"}},
            {"vi":"Giữ nguyên 2 giờ vì vẫn cách nhau 16 km","en":"Stays at 2 hours as they are still 16 km apart","loi":{"vi":"Hiệu vận tốc mới là 22 − 18 bằng bao nhiêu km/giờ?","en":"What is the new speed difference 22 − 18 in km/h?"}},
            {"vi":"Không bao giờ đuổi kịp được nữa","en":"Can never catch up any more","loi":{"vi":"So sánh 22 km/giờ với 18 km/giờ xem xe sau có vẫn nhanh hơn xe trước không?","en":"Compare 22 km/h with 18 km/h: is the rear cyclist still faster?"}}],
          {"vi":"Hiệu vận tốc giảm từ 8 km/giờ (22 − 14) xuống còn 4 km/giờ (22 − 18), nên thời gian đuổi kịp tăng gấp đôi thành 16 : 4 = 4 giờ.","en":"The speed difference drops from 8 km/h (22 − 14) to 4 km/h (22 − 18), so catch-up time doubles to 16 ÷ 4 = 4 hours."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5TimLoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
