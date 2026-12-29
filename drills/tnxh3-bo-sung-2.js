/* Bộ luyện bổ sung Tự nhiên và Xã hội 3, phần 2: 20 kĩ năng, mỗi kĩ năng 2 câu (thông hiểu, vận dụng).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-bo-sung.test.js.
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
      s += icon(30, 30).replace('data-part="icon"', 'data-part="key"') + sw(50, 37, { vi: '= ' + h.moiHinh + ' ' + two(h.vat).vi, en: '= ' + h.moiHinh + ' ' + two(h.vat).en }, 'start') + ln(12, 52, 388, 52, LINE, 1.5);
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
    var x = { id: id, type: 'mcq', kind: /sai ở|làm sai|thiếu hoặc sai|sai hoặc thiếu/.test(prompt.vi) ? 'find-error' : /^[\d ]+(?:$| )/.test(right.vi) ? 'compute' : /-de1$/.test(id) ? 'explain' : 'real-world', level: id.replace(/-de\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu thông hiểu, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };

  KL.tnxh3BoSung2Drills = [
    {
      id: "tnxh3-bs-thoi-tiet-dia-hinh", title: {"vi":"TNXH 3 · Thời tiết, lượng mưa và núi đồi","en":"Science 3 · Weather, rainfall and landforms"}, goal: GOAL,
      levels: [
        lv("s3-wc-tally", "Kiểm đếm ngày nắng, mưa", "Tallying sunny and rainy days"),
        lv("s3-wc-chance", "Chắc chắn, có thể, không thể", "Certain, possible, impossible"),
        lv("s3-rg-measure", "Đo lượng mưa", "Measuring rainfall"),
        lv("s3-rg-data", "Bảng và biểu đồ lượng mưa", "Rainfall tables and charts"),
        lv("s3-mh-numbers", "So sánh, làm tròn độ cao", "Comparing and rounding heights"),
        lv("s3-mh-landforms", "Núi, đồi và đồng bằng", "Mountains, hills and plains")
      ],
      questions: [
        q("s3-wc-tally-de1", "s3-weather-chance", 1,
          {"vi":"Nhìn biểu đồ kiểm đếm thời tiết tháng 4 giả sử (mỗi hình ứng với 1 bó 5 ngày). Số ngày nắng nhiều hơn số ngày mưa bao nhiêu ngày?","en":"Look at the April sample weather pictograph (each icon is a tally of 5 days). How many more sunny days than rainy days are there?"},
          {"vi":"10 ngày","en":"10 days"},
          [{"vi":"2 ngày","en":"2 days","loi":{"vi":"Số này mới trừ số hình (3 − 1) mà quên mỗi hình bằng 5 ngày. Nhân thêm với 5 nhé.","en":"This only subtracted icons (3 − 1) and forgot each icon equals 5 days. Multiply by 5."}},
            {"vi":"15 ngày","en":"15 days","loi":{"vi":"15 ngày là tổng số ngày nắng, chưa trừ số ngày mưa. Lấy ngày nắng trừ ngày mưa.","en":"15 days is the total sunny days, not the difference. Subtract the rainy days from 15."}},
            {"vi":"5 ngày","en":"5 days","loi":{"vi":"5 ngày là hiệu giữa ngày nắng và ngày nhiều mây. Đề hỏi so ngày nắng với ngày mưa.","en":"5 days compares sunny with cloudy days. Compare sunny days with rainy days instead."}}],
          {"vi":"Ngày nắng: 3 × 5 = 15 ngày; ngày mưa: 1 × 5 = 5 ngày. Nắng nhiều hơn mưa 15 − 5 = 10 ngày.","en":"Sunny: 3 × 5 = 15 days; rainy: 1 × 5 = 5 days. Sunny exceeds rainy by 15 − 5 = 10 days."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"ngày","en":"days"},"hang":[{"soHinh":3,"nhan":{"vi":"Nắng","en":"Sunny"}},{"soHinh":2,"nhan":{"vi":"Nhiều mây","en":"Cloudy"}},{"soHinh":1,"nhan":{"vi":"Mưa","en":"Rainy"}}],"alt":{"vi":"Biểu đồ tranh thời tiết tháng 4 giả sử, mỗi hình là 5 ngày: Nắng 3 hình, Nhiều mây 2 hình, Mưa 1 hình.","en":"April sample weather pictograph, 5 days per icon: Sunny 3 icons, Cloudy 2 icons, Rainy 1 icon."}}),
        q("s3-wc-tally-de2", "s3-weather-chance", 3,
          {"vi":"Nhìn bảng kiểm đếm thời tiết tháng 6 (giả sử). Bạn Tùng tính số ngày mưa là 3 + 1 = 4 ngày. Bạn Tùng làm sai ở đâu?","en":"Look at the June sample tally table. Tung counts the rainy days as 3 + 1 = 4 days. Where is Tung wrong?"},
          {"vi":"Tính mỗi bó 5 gạch là 1 ngày thay vì 5 ngày","en":"Counting each 5-tally bundle as 1 day instead of 5"},
          [{"vi":"Cộng 1 gạch lẻ vào số bó thay vì trừ đi","en":"Adding the 1 extra mark instead of subtracting it","loi":{"vi":"Gạch lẻ phải cộng thêm vào phần bó gạch. Xem lại mỗi bó 5 gạch ứng với mấy ngày.","en":"Extra marks should be added to the bundles. Check how many days each 5-tally bundle stands for."}},
            {"vi":"Đọc nhầm sang hàng số ngày nắng trong bảng","en":"Reading the sunny row instead of the rainy row","loi":{"vi":"Hàng Mưa đúng là có 3 bó và 1 gạch lẻ. Kiểm tra lại cách đổi 3 bó 5 gạch ra số ngày.","en":"The Rainy row really has 3 bundles and 1 mark. Check how to turn 3 bundles into days."}},
            {"vi":"Quên nhân 1 gạch lẻ với 5 để ra 8 ngày","en":"Forgetting to multiply the 1 extra mark by 5","loi":{"vi":"Chỉ có mỗi bó mới bằng 5 ngày, còn gạch lẻ là 1 ngày. Đổi riêng phần bó rồi mới thêm gạch lẻ.","en":"Only each bundle equals 5 days; each single mark is 1 day. Compute 3 × 5, then add 1."}}],
          {"vi":"Mỗi bó gồm 5 gạch nên 3 bó là 3 × 5 = 15 ngày, cộng 1 gạch lẻ thành 16 ngày mưa, không phải 3 + 1 = 4 ngày.","en":"Each bundle has 5 marks, so 3 bundles equal 3 × 5 = 15 days, plus 1 extra mark = 16 rainy days, not 3 + 1 = 4."},
          {"loai":"bang","cot":[{"vi":"Thời tiết","en":"Weather"},{"vi":"Kiểm đếm","en":"Tally"}],"hang":[[{"vi":"Nắng","en":"Sunny"},{"vi":"2 bó 5, 4 lẻ","en":"2 fives, 4"}],[{"vi":"Mưa","en":"Rainy"},{"vi":"3 bó 5, 1 lẻ","en":"3 fives, 1"}]],"alt":{"vi":"Bảng kiểm đếm tháng 6 giả sử: Nắng có 2 bó 5 gạch và 4 gạch lẻ; Mưa có 3 bó 5 gạch và 1 gạch lẻ.","en":"June sample tally table: Sunny has 2 bundles of 5 and 4 marks; Rainy has 3 bundles of 5 and 1 mark."}}),
        q("s3-wc-chance-de1", "s3-weather-chance", 0,
          {"vi":"Một hộp chỉ có 3 thẻ Nắng và 2 thẻ Mây (không có thẻ Mưa). Con nhắm mắt rút 1 thẻ. Khả năng rút được thẻ Nắng hoặc thẻ Mây thuộc mức nào?","en":"A box has only 3 Sunny cards and 2 Cloudy cards (no Rainy cards). You draw 1 card blindly. Drawing Sunny or Cloudy is which chance level?"},
          {"vi":"Chắc chắn","en":"Certain"},
          [{"vi":"Có thể","en":"Possible","loi":{"vi":"Trong hộp không có loại thẻ nào khác ngoài Nắng và Mây, nên kết quả luôn rơi vào hai loại này.","en":"There are no other cards besides Sunny and Cloudy, so one of them must be drawn."}},
            {"vi":"Không thể","en":"Impossible","loi":{"vi":"Không thể chỉ dùng khi thẻ đó không có trong hộp (như thẻ Mưa). Hộp có sẵn Nắng và Mây.","en":"Impossible is for cards not in the box (like Rainy). Both Sunny and Cloudy are inside."}},
            {"vi":"Chỉ có thể vì số thẻ Nắng nhiều hơn Mây","en":"Only possible since Sunny outnumbers Cloudy","loi":{"vi":"Đề hỏi rút được Nắng hoặc Mây (cả hai loại đều tính). Dù rút thẻ nào trong hộp cũng đúng.","en":"The question counts either Sunny or Cloudy. Every single card in the box matches."}}],
          {"vi":"Cả 5 thẻ trong hộp đều là Nắng hoặc Mây nên rút 1 thẻ chắc chắn được thẻ Nắng hoặc thẻ Mây.","en":"All 5 cards in the box are either Sunny or Cloudy, so drawing one is certain to be Sunny or Cloudy."}),
        q("s3-wc-chance-de2", "s3-weather-chance", 2,
          {"vi":"Túi kín có 5 thẻ thời tiết. Mai rút thử 1 thẻ thấy thẻ Mưa rồi bỏ lại vào túi. Muốn biết lần rút sau ra thẻ Mưa là chắc chắn hay có thể, còn thiếu điều gì?","en":"A closed bag holds 5 weather cards. Mai draws 1 Rainy card and puts it back. What is missing to know if drawing Rainy next is certain or possible?"},
          {"vi":"Bốn thẻ còn lại trong túi là thẻ gì","en":"What the other four cards in the bag are"},
          [{"vi":"Hôm nay ngoài trời có đang mưa không","en":"Whether it is raining outside today","loi":{"vi":"Thời tiết ngoài trời không đổi chữ ghi trên thẻ trong túi. Cần biết đủ các thẻ bên trong túi.","en":"Weather outside does not change cards inside the bag. We need to know all cards in the bag."}},
            {"vi":"Mai phải rút thêm đúng 2 lần nữa","en":"Mai must draw exactly two more times","loi":{"vi":"Rút thêm vài lần vẫn có thể chưa thấy hết các thẻ trong túi. Phải biết rõ mặt chữ của cả 5 thẻ.","en":"A few more draws might still miss some cards. We must know what all 5 cards say."}},
            {"vi":"Không thiếu gì, rút ra Mưa nên là chắc chắn","en":"Nothing missing, drawing Rainy proves it is certain","loi":{"vi":"Mới thấy 1 thẻ Mưa thì chưa biết 4 thẻ kia có thẻ Nắng hay Mây không.","en":"Seeing 1 Rainy card does not tell if the other 4 cards are Sunny or Cloudy."}}],
          {"vi":"Nếu cả 4 thẻ còn lại đều là Mưa thì là chắc chắn; nếu có thẻ khác (như Nắng, Mây) thì chỉ là có thể.","en":"If the other 4 cards are all Rainy, it is certain; if any card differs, it is only possible."}),
        q("s3-rg-measure-de1", "s3-rain-gauge", 2,
          {"vi":"Nhìn vạch đo mực nước trong ống đo mưa thẳng thành (giả sử, vạch 0 cm ngay đáy trong). Lượng mưa đo được là bao nhiêu mi-li-mét?","en":"Look at the water level in the straight-sided rain gauge (sample, 0 cm at the inner bottom). How many millimetres of rain fell?"},
          {"vi":"35 mm","en":"35 mm"},
          [{"vi":"30 mm","en":"30 mm","loi":{"vi":"Số này mới tính 3 cm mà bỏ qua nửa xăng-ti-mét (5 mm) ở trên. Cộng thêm 5 mm nữa.","en":"This only counted 3 cm and skipped the extra half centimetre (5 mm). Add 5 mm."}},
            {"vi":"8 mm","en":"8 mm","loi":{"vi":"Cách này cộng 3 + 5 thay vì đổi 3 cm = 30 mm trước. Đổi cm sang mm rồi cộng lại.","en":"This added 3 + 5 instead of changing 3 cm to 30 mm first. Convert cm to mm, then add."}},
            {"vi":"45 mm","en":"45 mm","loi":{"vi":"Nhìn lại mực nước nằm giữa vạch 3 cm và 4 cm, chưa vượt qua 4 cm.","en":"Look again: the level is between 3 cm and 4 cm, not past 4 cm."}}],
          {"vi":"Mực nước ở vạch 3 cm 5 mm. Đổi 3 cm = 30 mm, cộng thêm 5 mm được 35 mm.","en":"The water sits at 3 cm 5 mm. Convert 3 cm = 30 mm, plus 5 mm equals 35 mm."},
          {"loai":"thuoc","dai":10,"tu":0,"den":3.5,"nhan":{"vi":"Mực nước mưa","en":"Rainwater level"},"alt":{"vi":"Thước đo mưa dài 10 cm, mực nước mưa kéo dài từ vạch 0 cm đến vạch 3,5 cm (3 cm 5 mm).","en":"10 cm rain gauge ruler with water level from 0 cm to 3.5 cm (3 cm 5 mm)."}}),
        q("s3-rg-measure-de2", "s3-rain-gauge", 0,
          {"vi":"Nhìn sơ đồ các bước đo lượng mưa của bạn Khoa. Bạn Khoa làm sai ở bước nào?","en":"Look at Khoa's steps for measuring rainfall. Which step did Khoa do wrong?"},
          {"vi":"Đặt ống dưới tán cây thay vì ngoài sân trống","en":"Placing the gauge under a tree instead of open yard"},
          [{"vi":"Đợi hết sấm sét rồi mới ra sân đọc số đo","en":"Waiting until thunder stops before going outside","loi":{"vi":"Đợi hết sấm sét mới ra sân là quy tắc an toàn rất đúng. Kiểm tra lại bước đầu tiên.","en":"Waiting for lightning and thunder to stop is safe and right. Recheck the first step."}},
            {"vi":"Cúi xuống để mắt ngang mặt nước khi đọc","en":"Bending so eyes are level with the water","loi":{"vi":"Đặt mắt ngang mặt nước giúp đọc đúng vạch, không bị lệch. Xem lại chỗ đặt ống đo.","en":"Reading at eye level avoids parallax error. Check where the gauge was placed."}},
            {"vi":"Ghi số đo xong rồi đổ sạch nước trong ống","en":"Emptying the gauge after recording the number","loi":{"vi":"Đổ sạch nước giúp đo đúng ngày hôm sau và tránh đọng nước sinh muỗi. Xem lại ô đầu tiên.","en":"Emptying prepares for the next day and prevents mosquitoes. Look at the first box again."}}],
          {"vi":"Đặt ống dưới tán cây sẽ bị lá chắn mưa hoặc nhỏ giọt tụ từ lá xuống làm sai số; cần đặt ở sân trống.","en":"A tree canopy blocks rain or drips extra water into the gauge; place it in an open yard."},
          {"loai":"day","o":[{"vi":"Đặt ống dưới tán cây","en":"Put gauge under a tree"},{"vi":"Đợi hết sấm sét mới ra","en":"Wait until thunder stops"},{"vi":"Cúi mắt ngang mặt nước","en":"Read at water eye level"},{"vi":"Ghi số rồi đổ sạch ống","en":"Record then empty gauge"}],"alt":{"vi":"Sơ đồ 4 bước: Đặt ống dưới tán cây, Đợi hết sấm sét mới ra, Cúi mắt ngang mặt nước, Ghi số rồi đổ sạch ống.","en":"4-step chart: Put gauge under a tree, Wait until thunder stops, Read at water eye level, Record then empty gauge."}}),
        q("s3-rg-data-de1", "s3-rain-gauge", 3,
          {"vi":"Nhìn biểu đồ lượng mưa bốn ngày trong tuần (giả sử). Tổng lượng mưa cả bốn ngày là bao nhiêu mm?","en":"Look at the four-day rainfall bar chart (sample). What is the total rainfall for all four days?"},
          {"vi":"50 mm","en":"50 mm"},
          [{"vi":"40 mm","en":"40 mm","loi":{"vi":"Số này thiếu cột Thứ Năm (10 mm). Cộng đủ cả bốn cột từ Thứ Hai đến Thứ Năm.","en":"This missed Thursday's 10 mm bar. Add all four bars from Monday to Thursday."}},
            {"vi":"25 mm","en":"25 mm","loi":{"vi":"25 mm chỉ là lượng mưa của riêng Thứ Tư. Đề hỏi tổng lượng mưa cả bốn ngày.","en":"25 mm is only Wednesday's rainfall. Add all four days for the total."}},
            {"vi":"55 mm","en":"55 mm","loi":{"vi":"Kiểm tra lại Thứ Ba không có mưa (0 mm), không cộng thêm 5 mm cho Thứ Ba.","en":"Recheck Tuesday: it had 0 mm of rain, not 5 mm. Add the four bars again."}}],
          {"vi":"Cộng bốn ngày: Thứ Hai 15 mm, Thứ Ba 0 mm, Thứ Tư 25 mm, Thứ Năm 10 mm. Tổng: 15 + 0 + 25 + 10 = 50 mm.","en":"Add the four days: Mon 15, Tue 0, Wed 25, Thu 10. Total: 15 + 0 + 25 + 10 = 50 mm."},
          {"loai":"cot","donVi":{"vi":"mm","en":"mm"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"Thứ Hai","en":"Mon"}},{"so":0,"nhan":{"vi":"Thứ Ba","en":"Tue"}},{"so":25,"nhan":{"vi":"Thứ Tư","en":"Wed"}},{"so":10,"nhan":{"vi":"Thứ Năm","en":"Thu"}}],"alt":{"vi":"Biểu đồ cột lượng mưa (mm), mỗi vạch 5 mm: Thứ Hai 15 mm, Thứ Ba 0 mm, Thứ Tư 25 mm, Thứ Năm 10 mm.","en":"Rainfall bar chart (mm), step 5 mm: Mon 15 mm, Tue 0 mm, Wed 25 mm, Thu 10 mm."}}),
        q("s3-rg-data-de2", "s3-rain-gauge", 1,
          {"vi":"Sáng Thứ Sáu đo được 14 mm nhưng bé quên đổ nước đi. Sáng Thứ Bảy mực nước lên 32 mm như bảng (giả sử). Riêng ngày Thứ Bảy mưa bao nhiêu mm?","en":"Friday morning measured 14 mm, but the water was not emptied. Saturday morning it reached 32 mm as shown (sample). How much rain fell on Saturday alone?"},
          {"vi":"18 mm","en":"18 mm"},
          [{"vi":"32 mm","en":"32 mm","loi":{"vi":"32 mm gồm cả nước mưa Thứ Sáu còn sót lại. Nghĩ xem phần nước cũ là bao nhiêu.","en":"32 mm includes Friday's leftover water. Subtract the 14 mm from Friday."}},
            {"vi":"46 mm","en":"46 mm","loi":{"vi":"Cách này cộng 32 + 14 thay vì trừ phần nước cũ chưa đổ đi. Nước cũ phải bớt đi, không thêm vào.","en":"This added 32 + 14 instead of removing the leftover water. Subtract 14 from 32."}},
            {"vi":"22 mm","en":"22 mm","loi":{"vi":"Kiểm tra lại phép trừ có nhớ 32 − 14 ở hàng đơn vị và hàng chục.","en":"Recheck borrowing in 32 − 14 at the ones and tens places."}}],
          {"vi":"Vì quên đổ 14 mm nước cũ nên lượng mưa riêng Thứ Bảy là 32 − 14 = 18 mm.","en":"Since 14 mm of old water remained, Saturday's rainfall alone is 32 − 14 = 18 mm."},
          {"loai":"bang","cot":[{"vi":"Ngày đo","en":"Day"},{"vi":"Mực nước","en":"Water level"}],"hang":[[{"vi":"Thứ Sáu","en":"Friday"},"14 mm"],[{"vi":"Thứ Bảy","en":"Saturday"},"32 mm"]],"alt":{"vi":"Bảng mực nước trong ống đo mưa giả sử: Thứ Sáu 14 mm, Thứ Bảy 32 mm.","en":"Sample rain gauge level table: Friday 14 mm, Saturday 32 mm."}}),
        q("s3-mh-numbers-de1", "s3-mountain-heights", 1,
          {"vi":"Nhìn bảng độ cao ba ngọn núi giả sử. Núi C cao hơn Núi B bao nhiêu mét?","en":"Look at the table of three sample mountain heights. How many metres higher is Mountain C than Mountain B?"},
          {"vi":"1 485 m","en":"1 485 m"},
          [{"vi":"1 585 m","en":"1 585 m","loi":{"vi":"Kiểm tra lại phép trừ có nhớ ở hàng chục và hàng trăm khi tính 2 380 − 895.","en":"Recheck borrowing at the tens and hundreds places in 2 380 − 895."}},
            {"vi":"740 m","en":"740 m","loi":{"vi":"740 m là hiệu giữa Núi C và Núi A. Đề hỏi so Núi C với Núi B (895 m).","en":"740 m compares Mountain C and Mountain A. Compare Mountain C with Mountain B (895 m)."}},
            {"vi":"3 275 m","en":"3 275 m","loi":{"vi":"Cách này cộng hai độ cao thay vì trừ. Lấy độ cao Núi C trừ độ cao Núi B.","en":"This added the two heights instead of subtracting. Subtract Mountain B from Mountain C."}}],
          {"vi":"Đặt tính thẳng hàng: 2 380 − 895 = 1 485 m. Vậy Núi C cao hơn Núi B là 1 485 m.","en":"Line up the digits and subtract: 2 380 − 895 = 1 485 m."},
          {"loai":"bang","cot":[{"vi":"Ngọn núi","en":"Mountain"},{"vi":"Độ cao","en":"Height"}],"hang":[[{"vi":"Núi A","en":"Mountain A"},"1 640 m"],[{"vi":"Núi B","en":"Mountain B"},"895 m"],[{"vi":"Núi C","en":"Mountain C"},"2 380 m"]],"alt":{"vi":"Bảng độ cao ba ngọn núi giả sử: Núi A cao 1 640 m, Núi B cao 895 m, Núi C cao 2 380 m.","en":"Table of three sample mountain heights: Mountain A 1 640 m, Mountain B 895 m, Mountain C 2 380 m."}}),
        q("s3-mh-numbers-de2", "s3-mountain-heights", 3,
          {"vi":"Bạn Đức làm tròn độ cao ngọn núi giả sử 1 462 m đến hàng trăm thành 1 400 m. Bạn Đức làm sai ở đâu?","en":"Duc rounds a sample mountain height of 1 462 m to the nearest hundred and gets 1 400 m. Where is Duc wrong?"},
          {"vi":"Hàng chục là 6 nên phải làm tròn lên","en":"The tens digit is 6 so it must round up"},
          [{"vi":"Hàng đơn vị là 2 nên phải làm tròn lên","en":"The ones digit is 2 so it must round up","loi":{"vi":"Khi làm tròn đến hàng trăm, ta xem chữ số hàng chục, không xem hàng đơn vị.","en":"To round to the nearest hundred, check the tens digit, not the ones digit."}},
            {"vi":"Hàng trăm là 4 nên phải làm tròn về 1 000 m","en":"The hundreds digit is 4 so round to 1 000 m","loi":{"vi":"1 000 m là làm tròn đến hàng nghìn. Đề yêu cầu làm tròn đến hàng trăm.","en":"1 000 m rounds to the nearest thousand. The question asks for the nearest hundred."}},
            {"vi":"Không sai, vì 1 462 có chữ số hàng trăm là 4","en":"No mistake, because the hundreds digit is 4","loi":{"vi":"Làm tròn hàng trăm phải nhìn hàng chục: từ 5 trở lên thì thêm 1 trăm.","en":"Rounding to hundreds depends on the tens digit: 5 or more adds 1 hundred."}}],
          {"vi":"Số 1 462 có chữ số hàng chục là 6 (từ 5 trở lên) nên làm tròn đến hàng trăm phải lên 1 500 m.","en":"In 1 462, the tens digit is 6 (5 or greater), so rounding to the nearest hundred gives 1 500 m."}),
        q("s3-mh-landforms-de1", "s3-mountain-heights", 0,
          {"vi":"Biểu đồ ghi độ cao giả sử ba nơi: Nơi 1 đỉnh tròn, sườn thoải; Nơi 2 và Nơi 3 sườn dốc. Nơi nào là ngọn đồi?","en":"The chart shows sample heights of three places: Place 1 has a round top and gentle slopes; Places 2 and 3 are steep. Which is a hill?"},
          {"vi":"Nơi 1 (150 m)","en":"Place 1 (150 m)"},
          [{"vi":"Nơi 2 (900 m)","en":"Place 2 (900 m)","loi":{"vi":"Nơi 2 cao 900 m và có sườn dốc, đó là đặc điểm của núi. Tìm nơi thấp và đỉnh tròn.","en":"Place 2 is 900 m high with steep slopes, which fits a mountain. Find the low, round-topped one."}},
            {"vi":"Nơi 3 (1 350 m)","en":"Place 3 (1 350 m)","loi":{"vi":"Nơi 3 cao nhất (1 350 m) và sườn dốc nên là núi cao, không phải đồi.","en":"Place 3 is the tallest (1 350 m) and steep, so it is a mountain, not a hill."}},
            {"vi":"Cả Nơi 1 và Nơi 2","en":"Both Place 1 and Place 2","loi":{"vi":"Chỉ có một nơi thấp, đỉnh tròn, sườn thoải. So lại đặc điểm của Nơi 1 và Nơi 2.","en":"Only one place is low with a round top and gentle slopes. Recheck Place 1 and Place 2."}}],
          {"vi":"Đồi thấp hơn núi, đỉnh tròn và sườn thoải nên Nơi 1 (150 m) là ngọn đồi; Nơi 2 và Nơi 3 là núi.","en":"Hills are lower than mountains with round tops and gentle slopes, so Place 1 (150 m) is the hill."},
          {"loai":"cot","donVi":{"vi":"m","en":"m"},"vach":150,"cot":[{"so":150,"nhan":{"vi":"Nơi 1","en":"Place 1"}},{"so":900,"nhan":{"vi":"Nơi 2","en":"Place 2"}},{"so":1350,"nhan":{"vi":"Nơi 3","en":"Place 3"}}],"alt":{"vi":"Biểu đồ cột độ cao (m), mỗi vạch 150 m: Nơi 1 là 150 m, Nơi 2 là 900 m, Nơi 3 là 1 350 m.","en":"Height bar chart (m), step 150 m: Place 1 is 150 m, Place 2 is 900 m, Place 3 is 1 350 m."}}),
        q("s3-mh-landforms-de2", "s3-mountain-heights", 2,
          {"vi":"Một vùng đất rộng lớn, thấp và bằng phẳng có nhiều ruộng lúa, khác với một nơi nhô cao vừa phải có đỉnh tròn và sườn thoải. Hai dạng địa hình đó lần lượt là gì?","en":"A wide, low, flat area with rice fields differs from a moderately raised landform with a round top and gentle slopes. What are these two landforms?"},
          {"vi":"Đồng bằng và đồi","en":"Plain and hill"},
          [{"vi":"Đồi và đồng bằng","en":"Hill and plain","loi":{"vi":"Thứ tự hai địa hình bị đảo ngược. Đọc lại xem đề tả vùng bằng phẳng trước hay sau.","en":"The two landforms are flipped. Check whether the flat area is described first or second."}},
            {"vi":"Đồng bằng và núi","en":"Plain and mountain","loi":{"vi":"Núi cao hơn hẳn và sườn dốc, không phải nhô cao vừa phải có đỉnh tròn và sườn thoải.","en":"Mountains are much taller and steep, not moderately raised with round tops and gentle slopes."}},
            {"vi":"Đồi và núi","en":"Hill and mountain","loi":{"vi":"Vùng đất rộng lớn, thấp và bằng phẳng là đồng bằng, không phải đồi.","en":"A wide, low, flat area is a plain, not a hill."}}],
          {"vi":"Vùng rộng, thấp, bằng phẳng là đồng bằng; nơi nhô cao vừa phải, đỉnh tròn, sườn thoải là đồi.","en":"A wide, low, flat area is a plain; a moderately raised landform with a round top and gentle slopes is a hill."})
      ]
    },
    {
      id: "tnxh3-bs-cay-con-bua-sang", title: {"vi":"TNXH 3 · Cây, thú cưng và bữa sáng","en":"Science 3 · Plants, pets and breakfast"}, goal: GOAL,
      levels: [
        lv("s3-bb-money", "Tiền bữa sáng và tiền thừa", "Breakfast cost and change"),
        lv("s3-bb-groups", "Bữa sáng đủ nhóm chất", "A balanced breakfast"),
        lv("s3-pn-fair", "Thí nghiệm công bằng với cây", "Fair tests with plants"),
        lv("s3-pn-table", "Theo dõi cây lớn lên", "Tracking how plants grow"),
        lv("s3-pf-diet", "Con vật ăn gì", "What animals eat"),
        lv("s3-pf-grams", "Lượng thức ăn của thú cưng", "How much pets eat")
      ],
      questions: [
        q("s3-pn-fair-de1", "s3-plant-needs", 2,
          {"vi":"Nhìn bảng thí nghiệm giả sử (ba chậu cùng loại đất). Muốn kiểm tra cây có cần nước không, con so sánh cặp chậu nào?","en":"Look at the sample plant table (all three pots use the same soil). Which pair of pots tests whether plants need water?"},
          {"vi":"Chậu 1 và Chậu 3","en":"Pot 1 and Pot 3"},
          [{"vi":"Chậu 1 và Chậu 2","en":"Pot 1 and Pot 2","loi":{"vi":"Hai chậu này có lượng nước như nhau nhưng khác ánh sáng. Tìm cặp chỉ khác nhau về nước.","en":"These two get the same water and differ in light. Find a pair that differs only in water."}},
            {"vi":"Chậu 2 và Chậu 3","en":"Pot 2 and Pot 3","loi":{"vi":"Hai chậu này khác nhau cả ánh sáng lẫn nước nên không công bằng. Chọn cặp giống nhau về ánh sáng.","en":"These differ in both light and water, so it is not fair. Pick two with the same light."}},
            {"vi":"Chỉ cần theo dõi Chậu 3","en":"Watch Pot 3 by itself","loi":{"vi":"Xem một chậu thì không có chậu đối chiếu để so sánh. Cần hai chậu chỉ khác đúng lượng nước.","en":"One pot alone has nothing to compare with. Choose two pots that differ only in water."}}],
          {"vi":"Chậu 1 (Nắng, Đủ nước) và Chậu 3 (Nắng, Ít nước) giống nhau về đất và ánh sáng, chỉ khác đúng một điều kiện là nước.","en":"Pot 1 (Sun, Full) and Pot 3 (Sun, Little) share the same soil and light, differing only in water."},
          {"loai":"bang","cot":[{"vi":"Chậu","en":"Pot"},{"vi":"Ánh sáng","en":"Light"},{"vi":"Nước","en":"Water"}],"hang":[[{"vi":"Chậu 1","en":"Pot 1"},{"vi":"Nắng","en":"Sun"},{"vi":"Đủ nước","en":"Full"}],[{"vi":"Chậu 2","en":"Pot 2"},{"vi":"Tối","en":"Dark"},{"vi":"Đủ nước","en":"Full"}],[{"vi":"Chậu 3","en":"Pot 3"},{"vi":"Nắng","en":"Sun"},{"vi":"Ít nước","en":"Little"}]],"alt":{"vi":"Bảng 3 cột thí nghiệm cây giả sử: Chậu 1 Nắng Đủ nước, Chậu 2 Tối Đủ nước, Chậu 3 Nắng Ít nước.","en":"3-column sample plant table: Pot 1 Sun Full water, Pot 2 Dark Full water, Pot 3 Sun Little water."}}),
        q("s3-pn-fair-de2", "s3-plant-needs", 0,
          {"vi":"Bạn Hạnh muốn thử xem cây có cần chất khoáng trong đất không nên trồng hai chậu như bảng (đặt cùng ngoài nắng). Bạn Hạnh làm sai ở đâu?","en":"Hanh wants to test if plants need soil minerals and sets up two pots in the sun as shown. Where is Hanh wrong?"},
          {"vi":"Đổi cả đất lẫn nước ở hai chậu","en":"Changing both soil and water between pots"},
          [{"vi":"Đặt cả hai chậu cùng ở ngoài nắng","en":"Placing both pots together in the sun","loi":{"vi":"Giữ ánh sáng giống nhau giữa hai chậu là đúng quy tắc công bằng. Kiểm tra cột Nước trong bảng.","en":"Keeping light the same for both pots is fair and right. Check the Water column in the table."}},
            {"vi":"Chỉ dùng hai chậu nên chưa đủ để so sánh","en":"Using only two pots is not enough to compare","loi":{"vi":"Hai chậu là đủ cho phép thử một điều kiện. Xem hai chậu đang khác nhau mấy điều kiện.","en":"Two pots are enough to test one factor. Count how many factors differ between them."}},
            {"vi":"Không sai, đổi hai điều kiện sẽ thấy rõ hơn","en":"No mistake, changing two factors shows it better","loi":{"vi":"Đổi hai thứ cùng lúc sẽ không biết cây yếu do thiếu đất hay thiếu nước. Chỉ đổi một điều kiện.","en":"Changing two things hides whether soil or water caused the result. Change only one factor."}}],
          {"vi":"Muốn kiểm tra vai trò của đất, hai chậu phải được tưới nước như nhau; Chậu X và Chậu Y khác cả đất lẫn nước nên không công bằng.","en":"To test soil, both pots must get equal water; Pot X and Pot Y differ in both soil and water."},
          {"loai":"bang","cot":[{"vi":"Chậu","en":"Pot"},{"vi":"Đất","en":"Soil"},{"vi":"Nước","en":"Water"}],"hang":[[{"vi":"Chậu X","en":"Pot X"},{"vi":"Có đất","en":"Soil"},{"vi":"Đủ nước","en":"Full"}],[{"vi":"Chậu Y","en":"Pot Y"},{"vi":"Giấy ướt","en":"Wet paper"},{"vi":"Ít nước","en":"Little"}]],"alt":{"vi":"Bảng 3 cột hai chậu thí nghiệm: Chậu X Có đất và Đủ nước; Chậu Y Giấy ướt và Ít nước.","en":"3-column table of two pots: Pot X has Soil and Full water; Pot Y has Wet paper and Little water."}}),
        q("s3-pn-table-de1", "s3-plant-needs", 3,
          {"vi":"Nhìn bảng đo chiều cao cây giả sử. Từ Ngày 4 đến Ngày 10, Chậu M cao thêm bao nhiêu cm?","en":"Look at the sample plant height table. From Day 4 to Day 10, how many cm did Pot M grow?"},
          {"vi":"12 cm","en":"12 cm"},
          [{"vi":"9 cm","en":"9 cm","loi":{"vi":"9 cm là phần cao thêm của Chậu N (13 − 4). Dóng lại đúng hàng Chậu M trong bảng.","en":"9 cm is how much Pot N grew (13 − 4). Read across the Pot M row instead."}},
            {"vi":"17 cm","en":"17 cm","loi":{"vi":"17 cm là chiều cao ở Ngày 10, chưa trừ chiều cao Ngày 4. Lấy 17 trừ 5.","en":"17 cm is the Day 10 height, not the growth. Subtract Day 4 height (5 cm) from 17 cm."}},
            {"vi":"22 cm","en":"22 cm","loi":{"vi":"Cách này cộng 17 + 5 thay vì trừ. Muốn biết cao thêm bao nhiêu, lấy ngày sau trừ ngày trước.","en":"This added 17 + 5 instead of subtracting. Subtract the earlier height from the later height."}}],
          {"vi":"Ở hàng Chậu M, Ngày 4 cao 5 cm và Ngày 10 cao 17 cm. Cây cao thêm 17 − 5 = 12 cm.","en":"In Pot M's row, Day 4 is 5 cm and Day 10 is 17 cm. Growth: 17 − 5 = 12 cm."},
          {"loai":"bang","cot":[{"vi":"Chậu","en":"Pot"},{"vi":"Ngày 4","en":"Day 4"},{"vi":"Ngày 10","en":"Day 10"}],"hang":[[{"vi":"Chậu M","en":"Pot M"},"5 cm","17 cm"],[{"vi":"Chậu N","en":"Pot N"},"4 cm","13 cm"],[{"vi":"Chậu P","en":"Pot P"},"6 cm","11 cm"]],"alt":{"vi":"Bảng chiều cao ba chậu giả sử: Chậu M Ngày 4 là 5 cm, Ngày 10 là 17 cm; Chậu N là 4 cm và 13 cm; Chậu P là 6 cm và 11 cm.","en":"Sample plant height table: Pot M Day 4 is 5 cm, Day 10 is 17 cm; Pot N 4 cm and 13 cm; Pot P 6 cm and 11 cm."}}),
        q("s3-pn-table-de2", "s3-plant-needs", 1,
          {"vi":"Biểu đồ chỉ ghi chiều cao giả sử ba chậu đậu sau 10 ngày. Bảo nhìn cột 24 cm rồi kết luận Chậu 2 khoẻ nhất. Muốn biết Chậu 2 có thật sự khoẻ không, còn thiếu điều gì?","en":"The chart only shows sample heights of three bean pots after 10 days. Bao concludes Pot 2 (24 cm) is healthiest. What else is needed to be sure?"},
          {"vi":"Màu lá và độ cứng, mập của thân cây","en":"Leaf colour and how sturdy the stem is"},
          [{"vi":"Chiều cao của Chậu 2 vào ngày thứ nhất","en":"The height of Pot 2 on day one","loi":{"vi":"Biết chiều cao ngày đầu vẫn chưa phân biệt được cây khoẻ với cây mọc vống yếu trong tối.","en":"Day one height still cannot tell a healthy plant from a weak, stretched plant grown in the dark."}},
            {"vi":"Số lượng hạt đậu đã gieo lúc ban đầu","en":"How many bean seeds were planted at first","loi":{"vi":"Số hạt gieo không cho biết thân cây đang mập khoẻ hay mảnh vàng. Nghĩ tới dấu hiệu cây vống.","en":"Seed count does not show if the stem is sturdy or pale and thin. Think of signs of a weak plant."}},
            {"vi":"Không thiếu gì, cây cao nhất luôn là cây khoẻ nhất","en":"Nothing missing, the tallest plant is always healthiest","loi":{"vi":"Cây trong tủ tối có thể mọc cao vống nhưng thân mảnh, lá vàng yếu. Chiều cao thôi chưa đủ.","en":"A plant in the dark can grow very tall yet stay thin, pale, and weak. Height alone is not enough."}}],
          {"vi":"Cây mọc trong tối có thể vống cao hơn cây ngoài nắng nhưng thân mảnh, lá vàng yếu; cần xem thêm màu lá và độ mập của thân.","en":"A plant in the dark can stretch taller yet stay pale and thin; we also need leaf colour and stem sturdiness."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":3,"cot":[{"so":18,"nhan":{"vi":"Chậu 1","en":"Pot 1"}},{"so":24,"nhan":{"vi":"Chậu 2","en":"Pot 2"}},{"so":15,"nhan":{"vi":"Chậu 3","en":"Pot 3"}}],"alt":{"vi":"Biểu đồ cột chiều cao ba chậu đậu sau 10 ngày (cm), mỗi vạch 3 cm: Chậu 1 là 18 cm, Chậu 2 là 24 cm, Chậu 3 là 15 cm.","en":"Bar chart of bean heights after 10 days (cm), step 3 cm: Pot 1 is 18 cm, Pot 2 is 24 cm, Pot 3 is 15 cm."}}),
        q("s3-pf-diet-de1", "s3-pet-food", 1,
          {"vi":"Ở vườn nhà bác Tư có đàn vịt ăn được cả thóc, bèo xanh lẫn ốc nhỏ và giun đất. Vịt thuộc nhóm động vật ăn gì?","en":"Uncle Tu's ducks eat rice grains and pond weeds as well as small snails and worms. Which feeding group do ducks belong to?"},
          {"vi":"Ăn cả thực vật và động vật","en":"Eats both plants and animals"},
          [{"vi":"Chỉ ăn thực vật như thỏ","en":"Eats only plants like a rabbit","loi":{"vi":"Thóc và bèo là thực vật, nhưng vịt còn ăn ốc nhỏ và giun đất. Đọc đủ các món vịt ăn.","en":"Grains and weeds are plants, but ducks also eat snails and worms. Read all the foods listed."}},
            {"vi":"Chỉ ăn động vật như mèo","en":"Eats only animals like a cat","loi":{"vi":"Ốc và giun là động vật, nhưng vịt cũng ăn thóc và bèo xanh. Xếp vào nhóm ăn cả hai loại.","en":"Snails and worms are animals, yet ducks also eat rice and weeds. Pick the group for both."}},
            {"vi":"Chỉ ăn thức ăn đóng gói sẵn","en":"Eats only packaged pet pellets","loi":{"vi":"Đề nêu rõ vịt ăn thóc, bèo (thực vật) và ốc, giun (động vật). Chọn đúng nhóm thức ăn tự nhiên.","en":"The prompt lists rice, weeds (plants), and snails, worms (animals). Pick the matching diet group."}}],
          {"vi":"Thóc và bèo xanh là thực vật; ốc nhỏ và giun đất là động vật. Vì ăn cả hai nên vịt thuộc nhóm ăn cả thực vật và động vật.","en":"Rice and weeds are plants; snails and worms are animals. Eating both puts ducks in the plant-and-animal group."}),
        q("s3-pf-diet-de2", "s3-pet-food", 3,
          {"vi":"Bé Tú định lấy xương cá nhỏ sắc và thịt kho mặn thừa của nhà cho chú chó con ăn cùng. Vì sao Tú không nên làm vậy?","en":"Tu plans to give sharp small fish bones and salty braised meat to a puppy. Why should Tu not do that?"},
          {"vi":"Vì xương nhỏ sắc dễ hóc, đồ mặn hại chó","en":"Sharp small bones can choke and salty food harms dogs"},
          [{"vi":"Vì chó con chỉ ăn cỏ khô và rau xanh như thỏ","en":"Because puppies only eat hay and greens like rabbits","loi":{"vi":"Chó con không phải động vật chỉ ăn cỏ như thỏ. Xem lại lí do an toàn với xương sắc và đồ mặn.","en":"Puppies are not plant-only eaters like rabbits. Think of the danger of sharp bones and salt."}},
            {"vi":"Vì thức ăn thừa của người luôn quá nhạt với chó","en":"Because human leftovers are always too bland for dogs","loi":{"vi":"Đồ kho của người thường quá mặn chứ không nhạt, và xương nhỏ sắc dễ làm hóc.","en":"Braised human dishes are too salty, not too bland, and sharp small bones can cause choking."}},
            {"vi":"Nên cho ăn vì thịt kho giúp chó con lớn nhanh hơn","en":"It is fine because braised meat helps puppies grow","loi":{"vi":"Đồ kho mặn và xương nhỏ sắc của người không an toàn cho thú cưng. Chọn thức ăn riêng cho chó.","en":"Salty dishes and sharp small bones are unsafe for pets. Give food made safely for dogs."}}],
          {"vi":"Không cho chó, mèo, thỏ ăn đồ mặn, sô-cô-la hay xương nhỏ sắc của người vì dễ gây hóc hoặc hại sức khoẻ.","en":"Never give pets salty human food, chocolate, or sharp small bones because they can cause choking or illness."}),
        q("s3-pf-grams-de1", "s3-pet-food", 0,
          {"vi":"Nhìn biểu đồ lượng thức ăn giả sử trong 1 ngày của ba thú cưng. Trong 5 ngày, chó con ăn hết bao nhiêu gam?","en":"Look at the sample daily food chart for three pets. In 5 days, how many grams does the puppy eat?"},
          {"vi":"500 g","en":"500 g"},
          [{"vi":"300 g","en":"300 g","loi":{"vi":"300 g là lượng ăn 5 ngày của mèo (60 × 5). Đọc lại đúng cột Chó con trên biểu đồ.","en":"300 g is for the cat over 5 days (60 × 5). Read the Puppy bar instead."}},
            {"vi":"700 g","en":"700 g","loi":{"vi":"700 g là lượng ăn 5 ngày của thỏ (140 × 5), hoặc 7 ngày của chó con. Nhân cột Chó con với 5.","en":"700 g is 5 days for the rabbit (140 × 5), or 7 days for the puppy. Multiply Puppy by 5."}},
            {"vi":"105 g","en":"105 g","loi":{"vi":"Cách này cộng 100 + 5 thay vì nhân. Mỗi ngày 100 g thì 5 ngày phải lấy 100 × 5.","en":"This added 100 + 5 instead of multiplying. Multiply 100 g per day by 5 days."}}],
          {"vi":"Mỗi ngày chó con ăn 100 g, nên trong 5 ngày chó con ăn hết 100 × 5 = 500 g.","en":"The puppy eats 100 g each day, so in 5 days it eats 100 × 5 = 500 g."},
          {"loai":"cot","donVi":{"vi":"g","en":"g"},"vach":20,"cot":[{"so":60,"nhan":{"vi":"Mèo","en":"Cat"}},{"so":100,"nhan":{"vi":"Chó con","en":"Puppy"}},{"so":140,"nhan":{"vi":"Thỏ","en":"Rabbit"}}],"alt":{"vi":"Biểu đồ cột lượng thức ăn 1 ngày (g), mỗi vạch 20 g: Mèo 60 g, Chó con 100 g, Thỏ 140 g.","en":"Daily pet food bar chart (g), step 20 g: Cat 60 g, Puppy 100 g, Rabbit 140 g."}}),
        q("s3-pf-grams-de2", "s3-pet-food", 2,
          {"vi":"Mẹ mua một túi thức ăn 1 kg cho thỏ. Theo bảng khẩu phần (giả sử), sau 4 ngày thỏ ăn thì trong túi còn lại bao nhiêu gam?","en":"Mum buys a 1 kg bag of food for the rabbit. Using the sample daily table, how many grams remain after 4 days?"},
          {"vi":"560 g","en":"560 g"},
          [{"vi":"440 g","en":"440 g","loi":{"vi":"440 g là lượng thức ăn thỏ đã ăn trong 4 ngày, chưa phải phần còn lại trong túi 1 kg.","en":"440 g is what the rabbit ate in 4 days, not what is left in the 1 kg bag."}},
            {"vi":"720 g","en":"720 g","loi":{"vi":"Số này tính theo hàng của Mèo (70 × 4 = 280 g). Xem lại đúng hàng của Thỏ (110 g).","en":"This used the Cat's row (70 × 4 = 280 g). Use the Rabbit's row (110 g) instead."}},
            {"vi":"890 g","en":"890 g","loi":{"vi":"Số này mới trừ 1 ngày ăn (1 000 − 110). Tính đủ 4 ngày ăn rồi mới trừ khỏi 1 000 g.","en":"This only subtracted 1 day (1 000 − 110). Subtract 4 full days from 1 000 g."}}],
          {"vi":"Đổi 1 kg = 1 000 g. Trong 4 ngày thỏ ăn 110 × 4 = 440 g. Còn lại: 1 000 − 440 = 560 g.","en":"1 kg = 1 000 g. In 4 days the rabbit eats 110 × 4 = 440 g. Remaining: 1 000 − 440 = 560 g."},
          {"loai":"bang","cot":[{"vi":"Thú cưng","en":"Pet"},{"vi":"Mỗi ngày","en":"Per day"}],"hang":[[{"vi":"Mèo","en":"Cat"},"70 g"],[{"vi":"Thỏ","en":"Rabbit"},"110 g"]],"alt":{"vi":"Bảng khẩu phần giả sử mỗi ngày: Mèo 70 g, Thỏ 110 g.","en":"Sample daily food table: Cat 70 g, Rabbit 110 g."}}),
        q("s3-bb-money-de1", "s3-breakfast-budget", 2,
          {"vi":"Nhìn bảng giá bữa sáng (giả sử). Mua đủ cả ba món rồi đưa cô bán hàng hai tờ 20 000 đồng, tiền thừa là bao nhiêu?","en":"Look at the sample breakfast menu. You buy all three items and pay with two 20 000 dong notes. How much change do you get?"},
          {"vi":"13 000 đồng","en":"13 000 dong"},
          [{"vi":"27 000 đồng","en":"27 000 dong","loi":{"vi":"27 000 đồng là tổng tiền ba món, chưa phải tiền thừa. Lấy 40 000 trừ tổng tiền mua.","en":"27 000 dong is the total cost, not the change. Subtract it from 40 000 dong."}},
            {"vi":"3 000 đồng","en":"3 000 dong","loi":{"vi":"Số này trừ từ 30 000 đồng, nhưng người mua đưa hai tờ 20 000 đồng (tức 40 000 đồng).","en":"This subtracted from 30 000 dong, but two 20 000 dong notes equal 40 000 dong."}},
            {"vi":"17 000 đồng","en":"17 000 dong","loi":{"vi":"Số này quên cộng tiền món Ổi (4 000 đồng) vào tổng. Cộng đủ cả ba món rồi trừ.","en":"This forgot to include the guava (4 000 dong). Add all three items first, then subtract."}}],
          {"vi":"Tổng tiền ba món: 14 000 + 9 000 + 4 000 = 27 000 đồng. Tiền đưa: 40 000 đồng. Tiền thừa: 40 000 − 27 000 = 13 000 đồng.","en":"Total cost: 14 000 + 9 000 + 4 000 = 27 000 dong. Paid: 40 000 dong. Change: 40 000 − 27 000 = 13 000 dong."},
          {"loai":"bang","cot":[{"vi":"Món ăn","en":"Item"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"Cháo thịt","en":"Meat porridge"},"14 000 đ"],[{"vi":"Sữa tươi","en":"Fresh milk"},"9 000 đ"],[{"vi":"Ổi tươi","en":"Fresh guava"},"4 000 đ"]],"alt":{"vi":"Bảng giá bữa sáng giả sử: Cháo thịt 14 000 đ, Sữa tươi 9 000 đ, Ổi tươi 4 000 đ.","en":"Sample breakfast price table: Meat porridge 14 000 d, Fresh milk 9 000 d, Fresh guava 4 000 d."}}),
        q("s3-bb-money-de2", "s3-breakfast-budget", 0,
          {"vi":"Bé Thảo mua cả ba món trong bảng giá (giả sử) rồi trả tiền cho cô bán hàng. Muốn tính tiền thừa cô trả lại Thảo, còn thiếu điều gì?","en":"Thao buys all three items in the sample table and pays the seller. What else is needed to calculate Thao's change?"},
          {"vi":"Số tiền Thảo đã đưa cho cô bán hàng","en":"How much money Thao gave the seller"},
          [{"vi":"Tổng số tiền ba món Thảo đã mua","en":"The total price of the three items bought","loi":{"vi":"Tổng tiền ba món đã tính được ngay từ bảng (25 000 đồng). Nhớ công thức Tiền thừa = Tiền đưa − Tổng tiền.","en":"The total cost is already in the table (25 000 dong). Recall Change = Paid − Total cost."}},
            {"vi":"Giá tiền của một món đồ uống khác","en":"The price of another drink on the menu","loi":{"vi":"Thảo chỉ mua ba món có sẵn giá trong bảng. Cần biết tờ tiền Thảo đưa để làm phép trừ.","en":"Thao only bought the three listed items. We need the amount paid to subtract."}},
            {"vi":"Không thiếu gì, tiền thừa là 5 000 đồng","en":"Nothing missing, the change is 5 000 dong","loi":{"vi":"5 000 đồng chỉ đúng nếu Thảo đưa 30 000 đồng, nhưng đề chưa nói Thảo đưa bao nhiêu tiền.","en":"5 000 dong only works if Thao paid 30 000 dong, which the question never states."}}],
          {"vi":"Ta đã tính được tổng mua là 13 000 + 7 000 + 5 000 = 25 000 đồng, nên còn thiếu số tiền Thảo đưa để lấy tiền đưa trừ tổng.","en":"The total cost is 13 000 + 7 000 + 5 000 = 25 000 dong, so we still need the amount Thao paid."},
          {"loai":"bang","cot":[{"vi":"Món ăn","en":"Item"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"Bánh bao","en":"Steamed bun"},"13 000 đ"],[{"vi":"Sữa đậu","en":"Soy milk"},"7 000 đ"],[{"vi":"Chuối","en":"Banana"},"5 000 đ"]],"alt":{"vi":"Bảng giá giả sử: Bánh bao 13 000 đ, Sữa đậu 7 000 đ, Chuối 5 000 đ.","en":"Sample price table: Steamed bun 13 000 d, Soy milk 7 000 d, Banana 5 000 d."}}),
        q("s3-bb-groups-de1", "s3-breakfast-budget", 3,
          {"vi":"Có 25 000 đồng và bảng giá trong hình (giả sử). Chọn suất ăn sáng nào vừa đủ 3 nhóm chất vừa không vượt quá 25 000 đồng?","en":"You have 25 000 dong and the sample table. Which breakfast covers all 3 nutrient groups within 25 000 dong?"},
          {"vi":"Bánh mì + Trứng + Cam","en":"Bun + Egg + Orange"},
          [{"vi":"Bánh mì + Trứng + Nước ngọt","en":"Bun + Egg + Soda","loi":{"vi":"Suất này hết 27 000 đồng (vượt 25 000 đồng) và nước ngọt nhiều đường không thay trái cây.","en":"This costs 27 000 dong (over budget) and soda does not replace fruit."}},
            {"vi":"Hai bánh mì + Cam","en":"Two buns + Orange","loi":{"vi":"Suất này vượt 25 000 đồng (28 000 đồng) và thiếu nhóm chất đạm. Xem cột Nhóm trong bảng.","en":"This costs 28 000 dong (over budget) and lacks protein. Check the Group column."}},
            {"vi":"Bánh mì + Nước ngọt","en":"Bun + Soda","loi":{"vi":"Dù chỉ hết 20 000 đồng nhưng thiếu cả chất đạm lẫn trái cây. Chọn đủ 3 nhóm chất.","en":"It costs 20 000 dong but misses both protein and fruit. Pick all 3 nutrient groups."}}],
          {"vi":"Bánh mì (bột đường) + Trứng (đạm) + Cam (trái cây) đủ 3 nhóm chất và tổng 11 000 + 7 000 + 6 000 = 24 000 đồng (≤ 25 000 đồng).","en":"Bun (starch) + Egg (protein) + Orange (fruit) covers all 3 groups and totals 11 000 + 7 000 + 6 000 = 24 000 dong (≤ 25 000 dong)."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Item"},{"vi":"Nhóm","en":"Group"},{"vi":"Giá","en":"Price"}],"hang":[[{"vi":"Bánh mì","en":"Bun"},{"vi":"Bột đường","en":"Starch"},"11 000 đ"],[{"vi":"Trứng","en":"Egg"},{"vi":"Chất đạm","en":"Protein"},"7 000 đ"],[{"vi":"Cam","en":"Orange"},{"vi":"Trái cây","en":"Fruit"},"6 000 đ"],[{"vi":"Nước ngọt","en":"Soda"},{"vi":"Đồ ngọt","en":"Sugary"},"9 000 đ"]],"alt":{"vi":"Bảng 3 cột giá và nhóm chất giả sử: Bánh mì (Bột đường) 11 000 đ, Trứng (Chất đạm) 7 000 đ, Cam (Trái cây) 6 000 đ, Nước ngọt (Đồ ngọt) 9 000 đ.","en":"3-column menu table: Bun (Starch) 11 000 d, Egg (Protein) 7 000 d, Orange (Fruit) 6 000 d, Soda (Sugary) 9 000 d."}}),
        q("s3-bb-groups-de2", "s3-breakfast-budget", 1,
          {"vi":"Có 28 000 đồng, bé Long định mua hai ổ bánh mì không nhân (24 000 đồng) và không mua thêm sữa hay trái cây vì nghĩ ăn no là đủ chất. Nhận xét nào đúng?","en":"With 28 000 dong, Long plans to buy two plain buns (24 000 dong) with no milk or fruit, thinking feeling full is enough. Which comment is right?"},
          {"vi":"Chưa đủ chất vì thiếu đạm và trái cây","en":"Not balanced because it lacks protein and fruit"},
          [{"vi":"Đủ chất rồi vì bánh mì giúp bụng rất no","en":"Balanced already since buns fill the stomach","loi":{"vi":"No bụng chỉ từ bột đường vẫn chưa đủ dưỡng chất. Bữa sáng tốt cần kết hợp đủ 3 nhóm chất.","en":"Feeling full on starch alone is not balanced. A good breakfast combines 3 nutrient groups."}},
            {"vi":"Không mua được vì 24 000 đồng vượt quá 28 000 đồng","en":"Cannot afford it since 24 000 exceeds 28 000","loi":{"vi":"24 000 đồng nhỏ hơn 28 000 đồng nên đủ tiền, nhưng bữa ăn bị thiếu nhóm chất dinh dưỡng.","en":"24 000 dong is less than 28 000 dong, so money is fine, but the meal lacks nutrients."}},
            {"vi":"Chỉ cần đổi một ổ bánh mì lấy chai nước ngọt là đủ","en":"Just swap one bun for soda to make it balanced","loi":{"vi":"Nước ngọt nhiều đường không cung cấp đạm hay vitamin thay cho sữa và trái cây.","en":"Sugary soda cannot supply protein or vitamins in place of milk and fruit."}}],
          {"vi":"Hai ổ bánh mì chỉ cung cấp nhóm bột đường; bữa sáng khoẻ cần thêm chất đạm (như sữa, trứng) và rau hoặc trái cây.","en":"Two plain buns only give starch; a healthy breakfast also needs protein (like milk or egg) and fruit or vegetables."})
      ]
    },
    {
      id: "tnxh3-bs-nha-an-toan", title: {"vi":"TNXH 3 · Nhà an toàn, sạch và tiết kiệm nước","en":"Science 3 · A safe, clean and water-wise home"}, goal: GOAL,
      levels: [
        lv("s3-fs-hazard", "Nguy cơ cháy trong nhà", "Fire hazards at home"),
        lv("s3-fs-escape", "Thoát nạn khi có khói", "Escaping smoke"),
        lv("s3-hh-mosquito", "Nước đọng và muỗi", "Standing water and mosquitoes"),
        lv("s3-hh-clean", "Phân loại rác, rửa tay", "Sorting rubbish, washing hands"),
        lv("s3-sc-cover", "Che khi hắt hơi", "Covering a sneeze"),
        lv("s3-sc-spread", "Giọt bắn và thông gió", "Droplets and fresh air"),
        lv("s3-tw-convert", "Lít và mi-li-lít", "Litres and millilitres"),
        lv("s3-tw-save", "Tiết kiệm nước", "Saving water")
      ],
      questions: [
        q("s3-fs-hazard-de1", "s3-fire-safety", 1,
          {"vi":"Nhìn bảng kiểm tra an toàn giả sử trong nhà. Chỗ nào đang có nguy cơ gây cháy cần báo người lớn ngay?","en":"Look at the sample home safety checklist. Which spot has a fire hazard that needs an adult right away?"},
          {"vi":"Ổ điện đang cắm quá tải 6 phích","en":"The outlet overloaded with 6 plugs"},
          [{"vi":"Bàn học để sách vở xếp gọn gàng","en":"The desk with neatly stacked books","loi":{"vi":"Sách vở xếp gọn xa nguồn nhiệt là an toàn. Xem lại chỗ nào liên quan tới điện quá tải.","en":"Neat books away from heat are safe. Look for the row with an electrical hazard."}},
            {"vi":"Bếp ga đã tắt lửa và khoá van kín","en":"The gas stove with its valve turned off","loi":{"vi":"Bếp ga đã khoá van là đã giữ an toàn. Kiểm tra hàng đầu tiên trong bảng.","en":"A gas stove with the valve off is safe. Check the first row of the table."}},
            {"vi":"Không chỗ nào vì cả nhà không có nến","en":"None, because there are no candles lit","loi":{"vi":"Ngoài nến và bếp ga, ổ điện cắm quá nhiều phích cũng dễ quá tải và gây cháy.","en":"Besides candles and stoves, an overloaded electrical outlet can also start a fire."}}],
          {"vi":"Ổ điện cắm quá tải 6 phích rất dễ nóng lên và bốc cháy; cần báo người lớn rút bớt cho an toàn.","en":"An outlet overloaded with 6 plugs can overheat and catch fire; tell an adult right away."},
          {"loai":"bang","cot":[{"vi":"Chỗ kiểm tra","en":"Area"},{"vi":"Tình trạng","en":"Status"}],"hang":[[{"vi":"Ổ điện","en":"Outlet"},{"vi":"Cắm 6 phích","en":"6 plugs on"}],[{"vi":"Bàn học","en":"Desk"},{"vi":"Sách xếp gọn","en":"Neat books"}],[{"vi":"Bếp ga","en":"Gas stove"},{"vi":"Đã khoá van","en":"Valve off"}]],"alt":{"vi":"Bảng kiểm tra an toàn trong nhà: Ổ điện cắm 6 phích, Bàn học sách xếp gọn, Bếp ga đã khoá van.","en":"Home safety table: Outlet has 6 plugs on, Desk has neat books, Gas stove has valve off."}}),
        q("s3-fs-hazard-de2", "s3-fire-safety", 3,
          {"vi":"Thấy ổ cắm điện bốc khói có mùi khét, bạn Hải định lấy ca nước tạt vào rồi dùng tay không rút phích cắm. Hải sai ở đâu?","en":"Seeing smoke and a burning smell at an outlet, Hai plans to splash water on it and pull plugs bare-handed. Where is Hai wrong?"},
          {"vi":"Nước dẫn điện gây giật, phải tránh xa báo người lớn","en":"Water conducts electricity; step back and tell an adult"},
          [{"vi":"Nên dùng tay không rút hết phích trước rồi mới tạt nước","en":"Should pull all plugs bare-handed first, then splash water","loi":{"vi":"Cả chạm tay vào ổ điện đang cháy lẫn tạt nước đều cực kì nguy hiểm. Phải tránh xa ngay.","en":"Both touching a smoking outlet and splashing water can shock you. Stay away and call an adult."}},
            {"vi":"Chỉ sai ở chỗ dùng ca nhỏ, phải tạt cả xô nước mới tắt","en":"Only wrong to use a cup; a whole bucket works better","loi":{"vi":"Không bao giờ dùng nước dập lửa điện dù ít hay nhiều, vì nước dẫn điện gây giật.","en":"Never use any amount of water on an electrical fire because water conducts electricity."}},
            {"vi":"Không sai, miễn là đứng cách ổ điện một bước chân","en":"No mistake, as long as Hai stands one step away","loi":{"vi":"Nước văng ra vẫn dẫn điện gây giật. Khi thấy ổ điện bốc khói, tránh xa và gọi người lớn ngay.","en":"Splashed water still conducts electricity. Step away immediately and alert an adult."}}],
          {"vi":"Nước dẫn điện gây giật và rút phích bằng tay không rất nguy hiểm; con cần tránh xa, báo người lớn và gọi 114.","en":"Water conducts electricity and touching plugs is dangerous; stay away, alert an adult, and call 114."}),
        q("s3-fs-escape-de1", "s3-fire-safety", 0,
          {"vi":"Nhìn sơ đồ các bước thoát nạn khi chung cư có khói cháy của bạn Đạt. Bạn Đạt làm sai ở bước nào?","en":"Look at Dat's steps for escaping smoke in an apartment building. Which step did Dat do wrong?"},
          {"vi":"Chạy vào thang máy thay vì đi cầu thang bộ","en":"Taking the lift instead of the stairs"},
          [{"vi":"Hô to để báo người lớn khi phát hiện khói","en":"Shouting to alert adults when spotting smoke","loi":{"vi":"Hô to báo người lớn là bước đầu tiên rất đúng. Xem lại bước thứ ba trong sơ đồ.","en":"Shouting to alert adults is the right first step. Check the third box in the chart."}},
            {"vi":"Cúi thấp sát sàn khi di chuyển trong khói","en":"Staying low near the floor in smoke","loi":{"vi":"Khói bay lên cao nên cúi thấp sát sàn giúp hít ít khói độc hơn. Kiểm tra ô thứ ba.","en":"Smoke rises, so staying low helps you breathe cleaner air. Check the third box."}},
            {"vi":"Ra ngoài nơi thoáng an toàn rồi gọi số 114","en":"Going outside to safety and calling 114","loi":{"vi":"Thoát ra nơi an toàn rồi gọi 114 là hoàn toàn đúng. Xem lại lối xuống tầng trệt ở bước ba.","en":"Getting outside safely and calling 114 is correct. Check how Dat went downstairs in step three."}}],
          {"vi":"Khi chung cư có cháy, tuyệt đối không đi thang máy; luôn đi theo cầu thang bộ thoát hiểm rồi ra ngoài gọi 114.","en":"During an apartment fire, never use the lift; always take the stairs to escape and call 114."},
          {"loai":"day","o":[{"vi":"Hô to báo người lớn","en":"Shout to alert adults"},{"vi":"Cúi thấp sát sàn","en":"Stay low near floor"},{"vi":"Chạy vào thang máy","en":"Run into lift"},{"vi":"Ra ngoài gọi 114","en":"Go outside, call 114"}],"alt":{"vi":"Sơ đồ 4 bước thoát nạn: Hô to báo người lớn, Cúi thấp sát sàn, Chạy vào thang máy, Ra ngoài gọi 114.","en":"4-step escape chart: Shout to alert adults, Stay low near floor, Run into lift, Go outside, call 114."}}),
        q("s3-fs-escape-de2", "s3-fire-safety", 2,
          {"vi":"Khi nghe chuông báo cháy ngoài hành lang mà cửa phòng đang đóng, con kiểm tra cửa thế nào trước khi mở?","en":"When the fire alarm rings in the hallway while your room door is closed, how do you check the door before opening it?"},
          {"vi":"Chạm nhẹ mu bàn tay xem cửa có nóng không","en":"Touch gently with the back of your hand for heat"},
          [{"vi":"Mở tung cửa thật nhanh để nhìn ra ngoài hành lang","en":"Swing the door wide open quickly to look outside","loi":{"vi":"Nếu ngoài hành lang có khói lửa, mở tung ngay rất nguy hiểm. Cần thử độ nóng cửa trước.","en":"If smoke or fire is outside, opening fast is unsafe. Check if the door is hot first."}},
            {"vi":"Bỏ qua cửa, chui ngay vào tủ quần áo đóng kín lại","en":"Ignore the door and hide inside a closed closet","loi":{"vi":"Không bao giờ trốn trong tủ khi có cháy vì khói vẫn lọt vào và khó tìm thấy.","en":"Never hide in a closet during a fire; smoke gets in and rescuers cannot find you."}},
            {"vi":"Quay lại bàn gom đủ cặp sách rồi mới tới gần cửa","en":"Go back to pack your schoolbag before checking the door","loi":{"vi":"Khi có chuông báo cháy, không nán lại gom đồ đạc. Ưu tiên kiểm tra lối thoát an toàn.","en":"During a fire alarm, never stop to pack belongings. Focus on checking a safe exit."}}],
          {"vi":"Chạm nhẹ mu bàn tay lên cửa giúp kiểm tra xem bên ngoài có đang nóng vì lửa không trước khi quyết định mở.","en":"Gently touching the door with the back of your hand checks if fire is right outside before opening."}),
        q("s3-hh-mosquito-de1", "s3-home-hygiene", 2,
          {"vi":"Nhìn bảng kiểm tra sân nhà sau cơn mưa (giả sử). Đồ vật nào dễ trở thành nơi muỗi vằn đẻ trứng nhất?","en":"Look at the yard checklist after rain (sample). Which item is most likely to become a breeding spot for Aedes mosquitoes?"},
          {"vi":"Lốp xe cũ đang đọng nước","en":"The old tyre holding water"},
          [{"vi":"Nền sân xi măng khô ráo","en":"The dry concrete yard floor","loi":{"vi":"Muỗi vằn cần nước đọng để đẻ trứng và nở lăng quăng, không đẻ trên nền khô ráo.","en":"Aedes mosquitoes need stagnant water to lay eggs, not a dry floor."}},
            {"vi":"Xô nhựa đã được úp ngược","en":"The bucket turned upside down","loi":{"vi":"Úp ngược xô giúp không đọng nước mưa nên muỗi không đẻ trứng được. Xem hàng đầu tiên.","en":"Turning a bucket upside down stops water from pooling. Check the first row."}},
            {"vi":"Cả lốp xe cũ và xô úp ngược","en":"Both the old tyre and upside-down bucket","loi":{"vi":"Xô đã úp ngược nên không chứa nước. Chỉ có vật còn đọng nước mới thu hút muỗi đẻ trứng.","en":"An upside-down bucket holds no water. Only items holding standing water let mosquitoes breed."}}],
          {"vi":"Muỗi vằn đẻ trứng vào các vật chứa nước đọng quanh nhà; lốp xe cũ đọng nước cần được đổ khô và cất gọn.","en":"Aedes mosquitoes lay eggs in standing water around homes; empty and store the old tyre dry."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Item"},{"vi":"Tình trạng","en":"Status"}],"hang":[[{"vi":"Lốp xe cũ","en":"Old tyre"},{"vi":"Đọng nước","en":"Holds water"}],[{"vi":"Nền sân","en":"Yard floor"},{"vi":"Khô ráo","en":"Dry"}],[{"vi":"Xô nhựa","en":"Bucket"},{"vi":"Đã úp ngược","en":"Upside down"}]],"alt":{"vi":"Bảng kiểm tra sân sau mưa: Lốp xe cũ đọng nước, Nền sân khô ráo, Xô nhựa đã úp ngược.","en":"After-rain yard table: Old tyre holds water, Yard floor is dry, Bucket is upside down."}}),
        q("s3-hh-mosquito-de2", "s3-home-hygiene", 0,
          {"vi":"Thấy đĩa lót chậu cây ngoài hiên đọng nước mưa rất trong, bạn Châu bảo: \"Nước trong sạch thế này muỗi vằn không đẻ trứng đâu, cứ để nguyên.\" Châu hiểu nhầm ở đâu?","en":"Seeing clear rainwater in a plant saucer, Chau says: \"Aedes mosquitoes never lay eggs in clear water, so leave it.\" What did Chau misunderstand?"},
          {"vi":"Muỗi vằn vẫn đẻ trứng trong nước đọng rất trong","en":"Aedes mosquitoes still lay eggs in clear standing water"},
          [{"vi":"Muỗi vằn chỉ đẻ trứng trong ao bùn đục ngoài đồng","en":"Aedes mosquitoes only lay eggs in muddy field ponds","loi":{"vi":"Đây chính là hiểu nhầm thường gặp: muỗi vằn rất thích đẻ trứng trong nước mưa, nước máy đọng quanh nhà.","en":"That is a common myth: Aedes mosquitoes readily breed in clear rainwater pooled around homes."}},
            {"vi":"Chỉ cần đặt chiếc lá đậy hờ lên đĩa nước là đủ","en":"Just placing a leaf loosely over the saucer is enough","loi":{"vi":"Đậy hờ lá không ngăn được muỗi bay vào đẻ trứng. Phải đổ hết nước đọng và cọ rửa đĩa.","en":"A loose leaf cannot block mosquitoes. Empty the water and scrub the saucer clean."}},
            {"vi":"Châu nói đúng, chỉ nước bẩn có rác mới có lăng quăng","en":"Chau is right; only dirty water with rubbish has larvae","loi":{"vi":"Nước mưa hay nước máy đọng tuy rất trong nhưng vẫn có thể nở nhiều lăng quăng.","en":"Even clear rainwater or tap water sitting in containers can grow mosquito larvae."}}],
          {"vi":"Muỗi vằn truyền sốt xuất huyết vẫn đẻ trứng trong nước trong đọng ở xô, lốp xe, đĩa lót chậu cây nên cần đổ bỏ hằng tuần.","en":"Dengue-carrying mosquitoes lay eggs even in clear standing water in buckets, tyres, and plant saucers, so empty them weekly."}),
        q("s3-hh-clean-de1", "s3-home-hygiene", 3,
          {"vi":"Nhìn bảng phân loại rác của bạn Kiên. Món rác nào Kiên đã xếp nhầm thùng?","en":"Look at Kien's rubbish sorting table. Which rubbish item did Kien put in the wrong bin?"},
          {"vi":"Khăn giấy bẩn phải bỏ thùng rác khác","en":"Used tissue belongs in the other-waste bin"},
          [{"vi":"Vỏ chuối phải bỏ vào thùng rác tái chế","en":"Banana peel belongs in the recycling bin","loi":{"vi":"Vỏ chuối là thức ăn thực vật dễ phân huỷ nên bỏ thùng hữu cơ là đúng. Kiểm tra hàng cuối.","en":"Banana peel is organic waste, so the Organic bin is right. Check the last row."}},
            {"vi":"Lon sạch phải bỏ vào thùng rác hữu cơ","en":"Clean can belongs in the organic waste bin","loi":{"vi":"Lon kim loại đã rửa sạch bỏ thùng tái chế là đúng rồi. Xem lại món rác ở dòng thứ ba.","en":"A clean metal can belongs in Recycling. Check the item in the third row."}},
            {"vi":"Cả ba món đều xếp đúng thùng rồi","en":"All three items are in the right bins","loi":{"vi":"Khăn giấy đã dùng bị bẩn không tái chế được. Xem lại thùng phù hợp cho khăn giấy bẩn.","en":"Used, dirty tissue cannot be recycled. Check which bin used tissue belongs in."}}],
          {"vi":"Vỏ chuối bỏ thùng hữu cơ và lon sạch bỏ thùng tái chế đều đúng; khăn giấy bẩn phải bỏ thùng rác khác.","en":"Banana peel (organic) and clean can (recycle) are right; dirty tissue belongs in the other-waste bin."},
          {"loai":"bang","cot":[{"vi":"Món rác","en":"Rubbish item"},{"vi":"Thùng bỏ","en":"Bin"}],"hang":[[{"vi":"Vỏ chuối","en":"Banana peel"},{"vi":"Hữu cơ","en":"Organic"}],[{"vi":"Lon sạch","en":"Clean can"},{"vi":"Tái chế","en":"Recycle"}],[{"vi":"Khăn giấy bẩn","en":"Used tissue"},{"vi":"Tái chế","en":"Recycle"}]],"alt":{"vi":"Bảng phân loại rác của Kiên: Vỏ chuối vào Hữu cơ, Lon sạch vào Tái chế, Khăn giấy bẩn vào Tái chế.","en":"Kien's rubbish table: Banana peel in Organic, Clean can in Recycle, Used tissue in Recycle."}}),
        q("s3-hh-clean-de2", "s3-home-hygiene", 1,
          {"vi":"Sau khi phụ người lớn quét sân, phân loại rác và úp ngược xô chậu xong, con cần làm gì ngay trước khi vào ăn hoa quả?","en":"After helping an adult sweep the yard, sort rubbish, and turn buckets upside down, what should you do right before eating fruit?"},
          {"vi":"Rửa tay sạch bằng xà phòng và nước sạch","en":"Wash hands thoroughly with soap and clean water"},
          [{"vi":"Chỉ vỗ hai tay vào nhau cho rớt hết bụi","en":"Just clap both hands together to shake off dust","loi":{"vi":"Vi khuẩn rất nhỏ không nhìn thấy và không rụng hết khi vỗ tay. Cần rửa sạch bằng xà phòng.","en":"Germs are tiny and do not fall off by clapping. Wash thoroughly with soap and water."}},
            {"vi":"Lau tay qua khăn khô rồi cầm hoa quả ăn ngay","en":"Wipe hands on a dry towel and eat fruit right away","loi":{"vi":"Lau khăn khô không loại bỏ được vi khuẩn dính trên tay sau khi dọn rác.","en":"A dry towel cannot remove germs picked up while handling rubbish."}},
            {"vi":"Tráng nhanh hai tay qua nước lạnh không cần xà phòng","en":"Rinse hands briefly in plain water without soap","loi":{"vi":"Chỉ tráng nước không sạch hết vi khuẩn. Chà tay với xà phòng giúp vi khuẩn không theo thức ăn vào bụng.","en":"Plain water alone misses germs. Soap helps keep germs from entering the stomach with food."}}],
          {"vi":"Sau khi dọn vệ sinh và đổ rác, cần rửa tay bằng xà phòng và nước sạch để vi khuẩn không theo tay vào bụng.","en":"After cleaning and handling rubbish, wash with soap and clean water so germs do not enter your stomach."}),
        q("s3-sc-cover-de1", "s3-sneeze-cover", 1,
          {"vi":"Nhìn sơ đồ các bước sau khi hắt hơi của bạn Linh. Bạn Linh làm sai ở bước nào?","en":"Look at Linh's steps after sneezing. Which step did Linh do wrong?"},
          {"vi":"Gấp khăn giấy cất túi áo thay vì bỏ thùng rác có nắp","en":"Folding the tissue into a pocket instead of a lidded bin"},
          [{"vi":"Che cả mũi và miệng bằng khăn giấy khi hắt hơi","en":"Covering both nose and mouth with a tissue","loi":{"vi":"Dùng khăn giấy che kín cả mũi lẫn miệng là rất đúng. Kiểm tra ô thứ hai trong sơ đồ.","en":"Covering both nose and mouth with a tissue is right. Check the second box in the chart."}},
            {"vi":"Rửa tay sạch bằng xà phòng sau khi hắt hơi","en":"Washing hands with soap after sneezing","loi":{"vi":"Rửa tay với xà phòng giúp giảm mầm bệnh bám trên tay. Xem lại bước xử lí chiếc khăn giấy.","en":"Washing with soap removes germs from hands. Check what Linh did with the used tissue."}},
            {"vi":"Quay lại bàn học sau khi đã rửa tay sạch","en":"Returning to the desk after washing hands","loi":{"vi":"Rửa tay xong rồi quay lại học là đúng. Xem bước thứ hai xem khăn giấy dùng rồi để đâu.","en":"Returning after washing hands is fine. Check box two for where the used tissue went."}}],
          {"vi":"Khăn giấy chỉ dùng một lần rồi bỏ ngay vào thùng rác có nắp; cất vào túi áo dễ làm mầm bệnh dính sang ngón tay.","en":"Use a tissue once and toss it into a lidded bin; pocketing it can transfer germs back onto fingers."},
          {"loai":"day","o":[{"vi":"Che mũi miệng bằng khăn","en":"Cover nose, mouth"},{"vi":"Gấp khăn cất túi áo","en":"Put tissue in pocket"},{"vi":"Rửa tay với xà phòng","en":"Wash hands with soap"},{"vi":"Quay lại bàn học","en":"Return to desk"}],"alt":{"vi":"Sơ đồ 4 bước của Linh: Che mũi miệng bằng khăn, Gấp khăn cất túi áo, Rửa tay với xà phòng, Quay lại bàn học.","en":"Linh's 4-step chart: Cover nose and mouth, Put tissue in pocket, Wash hands with soap, Return to desk."}}),
        q("s3-sc-cover-de2", "s3-sneeze-cover", 3,
          {"vi":"Khi không có sẵn khăn giấy mà sắp hắt hơi trong lớp, vì sao che vào mặt trong khuỷu tay tốt hơn che bằng lòng bàn tay trần?","en":"Without a tissue when about to sneeze in class, why is using your inner elbow better than your bare palms?"},
          {"vi":"Vừa chắn giọt bắn vừa giữ bàn tay sạch","en":"Blocks droplets while keeping hands clean"},
          [{"vi":"Vì che vào khuỷu tay thì không cần rửa tay nữa","en":"Because using the elbow means never washing hands","loi":{"vi":"Che vào khuỷu tay giúp bàn tay đỡ dính mầm bệnh ngay lúc đó, nhưng vẫn nên giữ thói quen rửa tay sạch.","en":"Using the elbow keeps palms cleaner right away, though regular handwashing still matters."}},
            {"vi":"Vì lòng bàn tay không chắn được giọt bắn nào cả","en":"Because bare palms block zero droplets at all","loi":{"vi":"Bàn tay vẫn chắn được phần nào giọt bắn, nhưng mầm bệnh sẽ bám lên tay rồi dính sang đồ dùng chung.","en":"Palms block some droplets, but germs stick to fingers and spread onto shared items."}},
            {"vi":"Vì che khuỷu tay làm cơn hắt hơi biến mất hẳn","en":"Because the elbow makes the sneeze disappear","loi":{"vi":"Khuỷu tay không làm mất cơn hắt hơi mà giúp chắn giọt bắn và giữ sạch bàn tay cầm đồ chung.","en":"The elbow does not stop the sneeze; it catches droplets while keeping hands clean."}}],
          {"vi":"Che vào khuỷu tay giúp chắn giọt bắn từ mũi miệng mà bàn tay không dính mầm bệnh khi chạm bút, vở hay tay nắm cửa.","en":"Sneezing into your elbow blocks droplets while keeping germs off your hands when touching shared items."}),
        q("s3-sc-spread-de1", "s3-sneeze-cover", 0,
          {"vi":"Giọt bắn lớn khi hắt hơi không che thường rơi trong khoảng 1 đến 2 m (giả sử). Nhìn bảng khoảng cách trong lớp, bàn nào khó bị giọt bắn lớn rơi tới nhất?","en":"Large droplets from an uncovered sneeze usually fall within 1 to 2 m (sample). Looking at the table, which desk is least likely to be reached?"},
          {"vi":"Bàn C (cách 3 m)","en":"Desk C (3 m away)"},
          [{"vi":"Bàn A (cách 1 m)","en":"Desk A (1 m away)","loi":{"vi":"1 m nằm ngay trong tầm rơi 1–2 m của giọt bắn lớn. Chọn bàn xa hơn 2 m.","en":"1 m is right inside the 1–2 m range of large droplets. Pick the desk farther than 2 m."}},
            {"vi":"Bàn B (cách 2 m)","en":"Desk B (2 m away)","loi":{"vi":"2 m vẫn nằm trong khoảng 1–2 m giọt lớn có thể rơi tới. Tìm bàn có khoảng cách lớn hơn 2 m.","en":"2 m is still within the 1–2 m drop range. Find the desk beyond 2 m."}},
            {"vi":"Cả ba bàn đều như nhau","en":"All three desks are the same","loi":{"vi":"Giọt lớn thường rơi gần trong khoảng 1–2 m, nên bàn ở xa hơn sẽ khó bị rơi tới hơn.","en":"Large droplets tend to fall within 1–2 m, so a farther desk is less likely to be hit."}}],
          {"vi":"Bàn C cách 3 m, xa hơn khoảng rơi 1–2 m của giọt bắn lớn nên khó bị giọt lớn rơi tới nhất.","en":"Desk C is 3 m away, beyond the 1–2 m range where large droplets usually fall."},
          {"loai":"bang","cot":[{"vi":"Vị trí","en":"Desk"},{"vi":"Cách bạn ho","en":"Distance"}],"hang":[[{"vi":"Bàn A","en":"Desk A"},"1 m"],[{"vi":"Bàn B","en":"Desk B"},"2 m"],[{"vi":"Bàn C","en":"Desk C"},"3 m"]],"alt":{"vi":"Bảng khoảng cách tới bạn đang ho: Bàn A cách 1 m, Bàn B cách 2 m, Bàn C cách 3 m.","en":"Table of distances from coughing student: Desk A 1 m, Desk B 2 m, Desk C 3 m."}}),
        q("s3-sc-spread-de2", "s3-sneeze-cover", 2,
          {"vi":"Giờ ra chơi, cô giáo mở rộng cửa sổ lớp học cho gió trời lưu thông. Việc làm này giúp ích gì trong phòng tránh lây bệnh qua giọt bắn?","en":"During recess, the teacher opens the classroom windows to let fresh air flow through. How does this help reduce droplet spread?"},
          {"vi":"Làm loãng và đẩy các giọt rất nhỏ lơ lửng ra ngoài","en":"Dilutes and pushes tiny floating droplets outside"},
          [{"vi":"Giúp lớp không cần che mũi miệng khi ho hay hắt hơi","en":"Means students no longer need to cover sneezes","loi":{"vi":"Mở cửa sổ chỉ hỗ trợ thêm, vẫn luôn cần che mũi miệng đúng cách khi ho hay hắt hơi.","en":"Open windows only add protection; always cover coughs and sneezes too."}},
            {"vi":"Làm các giọt bắn lớn tự biến mất trước khi rơi xuống","en":"Makes large droplets vanish before falling down","loi":{"vi":"Giọt lớn vẫn rơi gần trong 1–2 m; thông gió chủ yếu giúp xử lí các giọt rất nhỏ lơ lửng.","en":"Large droplets still fall within 1–2 m; airflow mainly clears tiny floating droplets."}},
            {"vi":"Giúp rửa sạch hết mầm bệnh bám trên bút và bàn học","en":"Cleans all germs stuck on pencils and desks","loi":{"vi":"Gió không rửa sạch mầm bệnh bám trên đồ dùng chung; cần giữ tay sạch và rửa bằng xà phòng.","en":"Air does not wash germs off shared items; keep hands clean with soap."}}],
          {"vi":"Các giọt rất nhỏ có thể lơ lửng lâu trong phòng kín; mở cửa thông gió giúp làm loãng và đẩy chúng ra khỏi lớp.","en":"Tiny droplets can linger in closed rooms; opening windows dilutes and moves them out of the classroom."}),
        q("s3-tw-convert-de1", "s3-tap-water", 2,
          {"vi":"Nhìn biểu đồ lượng nước giả sử của ba đồ đựng. Bình lớn chứa đúng bằng bao nhiêu lít nước?","en":"Look at the sample water volume chart for three containers. How many litres does the large jug hold?"},
          {"vi":"2 lít","en":"2 litres"},
          [{"vi":"20 lít","en":"20 litres","loi":{"vi":"Số này chia 2 000 cho 100 thay vì 1 000. Nhớ 1 lít bằng 1 000 ml.","en":"This divided 2 000 by 100 instead of 1 000. Remember 1 litre equals 1 000 ml."}},
            {"vi":"200 lít","en":"200 litres","loi":{"vi":"Số này mới bớt đi một chữ số 0. Đổi từ ml sang lít phải chia cho 1 000.","en":"This only removed one zero. Divide millilitres by 1 000 to get litres."}},
            {"vi":"1 lít","en":"1 litre","loi":{"vi":"1 lít là 1 000 ml. Đọc lại chiều cao cột Bình lớn trên biểu đồ là bao nhiêu ml.","en":"1 litre is 1 000 ml. Read the height of the Large jug bar again."}}],
          {"vi":"Bình lớn chứa 2 000 ml. Vì 1 000 ml = 1 lít nên 2 000 ml = 2 lít.","en":"The large jug holds 2 000 ml. Since 1 000 ml = 1 litre, 2 000 ml = 2 litres."},
          {"loai":"cot","donVi":{"vi":"ml","en":"ml"},"vach":250,"cot":[{"so":250,"nhan":{"vi":"Cốc 1","en":"Cup 1"}},{"so":500,"nhan":{"vi":"Cốc 2","en":"Cup 2"}},{"so":2000,"nhan":{"vi":"Bình lớn","en":"Large jug"}}],"alt":{"vi":"Biểu đồ cột lượng nước (ml), mỗi vạch 250 ml: Cốc 1 là 250 ml, Cốc 2 là 500 ml, Bình lớn là 2 000 ml.","en":"Water volume bar chart (ml), step 250 ml: Cup 1 is 250 ml, Cup 2 is 500 ml, Large jug is 2 000 ml."}}),
        q("s3-tw-convert-de2", "s3-tap-water", 0,
          {"vi":"Mỗi người nhà bé Phong mở vòi chảy 6 lít mỗi phút trong 2 phút để đánh răng (giả sử). Muốn tính tổng số lít nước cả nhà dùng trong 1 lần đánh răng, còn thiếu điều gì?","en":"Each person in Phong's home runs a 6 L/min tap for 2 minutes while brushing (sample). What is missing to find the total litres used by everyone once?"},
          {"vi":"Số người trong nhà bé Phong","en":"How many people live in Phong's home"},
          [{"vi":"Một lít nước đổi ra được bao nhiêu ml","en":"How many millilitres equal one litre","loi":{"vi":"Đề hỏi kết quả theo đơn vị lít và ta đã biết 1 lít = 1 000 ml. Nghĩ xem cả nhà gồm mấy người.","en":"The answer is already in litres. Think what number you need to multiply 12 litres by."}},
            {"vi":"Một người mở vòi 2 phút tốn bao nhiêu lít","en":"How many litres one person uses in 2 minutes","loi":{"vi":"Số lít của một người đã tính được ngay là 6 × 2 = 12 lít. Còn thiếu số để nhân cho cả nhà.","en":"One person's water is already 6 × 2 = 12 litres. We still need the count for the whole home."}},
            {"vi":"Không thiếu gì, cả nhà dùng đúng 12 lít","en":"Nothing missing, the whole home uses 12 litres","loi":{"vi":"12 lít mới là lượng nước của 1 người. Chưa biết nhà có mấy người nên chưa tính được cho cả nhà.","en":"12 litres is only for 1 person. Without the number of people, we cannot find the family total."}}],
          {"vi":"Mỗi người dùng 6 × 2 = 12 lít, nhưng chưa biết nhà bé Phong có mấy người nên chưa nhân ra tổng lượng nước cả nhà.","en":"Each person uses 6 × 2 = 12 litres, so we still need the number of people to find the total."}),
        q("s3-tw-save-de1", "s3-tap-water", 3,
          {"vi":"Nhìn bảng lượng nước rửa rau giả sử mỗi ngày của nhà bé Mai. Dùng chậu thay vì mở vòi suốt giúp tiết kiệm bao nhiêu lít nước mỗi ngày?","en":"Look at Mai's sample daily water table for washing vegetables. Using a basin instead of a running tap saves how many litres each day?"},
          {"vi":"11 lít","en":"11 litres"},
          [{"vi":"5 lít","en":"5 litres","loi":{"vi":"5 lít là lượng nước khi dùng chậu, chưa phải lượng tiết kiệm được. So hai dòng trong bảng.","en":"5 litres is what the basin uses, not the amount saved. Subtract 5 from 16."}},
            {"vi":"21 lít","en":"21 litres","loi":{"vi":"Cách này cộng 16 + 5 thay vì trừ. Muốn biết tiết kiệm mấy lít, lấy số lớn trừ số bé.","en":"This added 16 + 5 instead of subtracting. Subtract the smaller amount from the larger."}},
            {"vi":"16 lít","en":"16 litres","loi":{"vi":"16 lít là nước khi mở vòi suốt, nhưng dùng chậu vẫn tốn 5 lít. Chỉ phần chênh nhau mới là tiết kiệm.","en":"16 litres is for the running tap, while the basin still uses 5 litres. Subtract 5."}}],
          {"vi":"Lượng nước tiết kiệm mỗi ngày khi dùng chậu thay cho mở vòi suốt là 16 − 5 = 11 lít.","en":"Daily water saved by using a basin instead of a running tap: 16 − 5 = 11 litres."},
          {"loai":"bang","cot":[{"vi":"Cách rửa","en":"Method"},{"vi":"Nước dùng","en":"Water used"}],"hang":[[{"vi":"Mở vòi suốt","en":"Tap running"},{"vi":"16 lít","en":"16 L"}],[{"vi":"Dùng chậu","en":"Use basin"},{"vi":"5 lít","en":"5 L"}]],"alt":{"vi":"Bảng lượng nước rửa rau giả sử mỗi ngày: Mở vòi suốt 16 lít, Dùng chậu 5 lít.","en":"Sample daily water table for washing vegetables: Tap running 16 L, Use basin 5 L."}}),
        q("s3-tw-save-de2", "s3-tap-water", 1,
          {"vi":"Nhìn biểu đồ lượng nước tưới cây trong 1 buổi (giả sử). Trong 3 buổi, dùng bình tưới tiết kiệm hơn dùng vòi phun bao nhiêu lít nước?","en":"Look at the chart of water used per watering session (sample). Over 3 sessions, how many litres does a watering can save over a hose?"},
          {"vi":"84 lít","en":"84 litres"},
          [{"vi":"28 lít","en":"28 litres","loi":{"vi":"28 lít mới là lượng tiết kiệm trong 1 buổi. Nhân thêm với 3 buổi nữa nhé.","en":"28 litres is saved in just 1 session. Multiply by 3 sessions."}},
            {"vi":"108 lít","en":"108 litres","loi":{"vi":"108 lít là tổng nước vòi phun trong 3 buổi, chưa trừ nước bình tưới (24 lít).","en":"108 litres is the hose total for 3 sessions; subtract the watering can's 24 litres."}},
            {"vi":"24 lít","en":"24 litres","loi":{"vi":"24 lít là tổng nước bình tưới trong 3 buổi (8 × 3), chưa phải phần tiết kiệm được.","en":"24 litres is the watering can's total for 3 sessions (8 × 3), not the savings."}}],
          {"vi":"Mỗi buổi bình tưới tiết kiệm 36 − 8 = 28 lít. Trong 3 buổi tiết kiệm 28 × 3 = 84 lít nước.","en":"Each session saves 36 − 8 = 28 litres. Over 3 sessions that saves 28 × 3 = 84 litres."},
          {"loai":"cot","donVi":{"vi":"lít","en":"litres"},"vach":4,"cot":[{"so":8,"nhan":{"vi":"Bình tưới","en":"Watering can"}},{"so":36,"nhan":{"vi":"Vòi phun","en":"Garden hose"}}],"alt":{"vi":"Biểu đồ cột lượng nước tưới 1 buổi (lít), mỗi vạch 4 lít: Bình tưới 8 lít, Vòi phun 36 lít.","en":"Watering bar chart per session (litres), step 4 L: Watering can 8 L, Garden hose 36 L."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3BoSung2Drills };
})(typeof window === 'undefined' ? globalThis : window);
