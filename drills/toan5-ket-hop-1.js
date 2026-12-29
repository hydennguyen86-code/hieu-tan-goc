/* Bộ luyện Toán 5 ghép hai bài, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-ket-hop.test.js.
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

  KL.toan5KetHop1Drills = [
    {
      id: "toan5-kh-thap-phan-dien-tich", title: {"vi":"Toán 5 · Ghép hai bài: số thập phân và đơn vị diện tích","en":"Maths 5 · Two lessons in one: decimals and units of area"}, goal: GOAL,
      levels: [
        lv("m5-dc-place", "Hàng của số thập phân", "Decimal places"),
        lv("m5-dc-cmp", "So sánh số thập phân", "Comparing decimals"),
        lv("m5-dc-apply", "Số thập phân trong đời sống", "Decimals in daily life"),
        lv("m5-au-units", "Đổi m², ha, km²", "Converting m², ha and km²"),
        lv("m5-au-calc", "Tính và so sánh diện tích", "Working out and comparing areas"),
        lv("m5-au-apply", "Diện tích trong đời sống", "Areas in daily life")
      ],
      questions: [
        q("m5-dc-place-tt5", "m5-decimals", 1,
          {"vi":"Một vườn cây rộng 3 450 m². Khi đổi diện tích vườn sang héc-ta và viết thành số thập phân, chữ số 4 đứng ở hàng nào?","en":"An orchard has an area of 3 450 m². When converted to hectares as a decimal, which place is the digit 4 in?"},
          {"vi":"Hàng phần trăm","en":"Hundredths place"},
          [{"vi":"Hàng phần mười","en":"Tenths place","loi":{"vi":"Hãy đổi 3 450 m² ra héc-ta bằng cách chia cho 10 000 rồi đếm các hàng sau dấu phẩy từ trái sang phải.","en":"Convert 3 450 m² to hectares by dividing by 10 000, then count decimal places from left to right."}},
            {"vi":"Hàng phần nghìn","en":"Thousandths place","loi":{"vi":"Hãy viết số đo theo héc-ta ra giấy rồi đọc tên từng hàng ngay sau dấu phẩy.","en":"Write the area in hectares, then name each place after the decimal point in turn."}},
            {"vi":"Hàng trăm","en":"Hundreds place","loi":{"vi":"Chữ số 4 chỉ ở hàng trăm khi giữ nguyên đơn vị mét vuông; đề bài yêu cầu đổi sang đơn vị héc-ta trước.","en":"4 is in the hundreds place only in square metres; convert the area to hectares first as asked."}}],
          {"vi":"Vì 1 ha = 10 000 m² nên 3 450 m² = 3 450 : 10 000 = 0,345 ha. Trong số 0,345, chữ số 4 đứng ở hàng phần trăm.","en":"Since 1 ha = 10 000 m², 3 450 m² = 3 450 : 10 000 = 0.345 ha. In 0.345, the digit 4 is in the hundredths place."}),
        q("m5-dc-place-tt6", "m5-decimals", 3,
          {"vi":"Chia đều 23 kg gạo vào 4 túi, bấm máy tính 23 : 4 thấy hiện 5,75. An nói mỗi túi nặng 5 kg và dư 75 g. An nói đúng hay sai?","en":"Sharing 23 kg of rice equally into 4 bags, a calculator shows 5.75 for 23 : 4. An says each bag holds 5 kg with 75 g left over. Is An right or wrong?"},
          {"vi":"Sai, vì 5,75 kg bằng 5 kg 750 g chứ không dư 75 g","en":"Wrong, because 5.75 kg equals 5 kg 750 g, not 75 g left"},
          [{"vi":"Đúng, vì số 75 sau dấu chấm trên máy chính là 75 g dư","en":"Right, because 75 after the dot means 75 g left over","loi":{"vi":"Dấu chấm trên máy tính là dấu phẩy thập phân; hãy kiểm tra 0,75 kg đổi ra gam bằng bao nhiêu.","en":"The dot on a calculator is a decimal point; check how many grams 0.75 kg equals."}},
            {"vi":"Sai, vì 5,75 kg bằng 5 kg 7 500 g","en":"Wrong, because 5.75 kg equals 5 kg 7 500 g","loi":{"vi":"Hãy xem 7 500 g là nhiều hơn hay ít hơn 1 kg, rồi so với phần sau dấu phẩy.","en":"Is 7 500 g more or less than 1 kg? Compare it with the part after the decimal point."}},
            {"vi":"Đúng, vì 23 không chia hết cho 4 nên chắc chắn còn dư","en":"Right, because 23 is not divisible by 4 so some stays left","loi":{"vi":"Nếu chia số đo khối lượng bằng số thập phân thì 5,75 × 4 = 23 kg vừa hết; phần .75 không phải số dư.","en":"With decimals, 5.75 × 4 = 23 kg divides evenly; the .75 part is tenths and hundredths, not a remainder."}}],
          {"vi":"Trên máy tính, 5,75 là số thập phân 5,75 kg = 5 kg 750 g (7 phần mười kg là 700 g, 5 phần trăm kg là 50 g), không phải dư 75 g. An nói sai.","en":"On a calculator, 5.75 means 5.75 kg = 5 kg 750 g (7 tenths kg = 700 g, 5 hundredths kg = 50 g), not 75 g remainder. An is wrong."}),
        q("m5-dc-cmp-tt5", "m5-decimals", 0,
          {"vi":"Bảng ghi diện tích bốn mảnh vườn cây ăn quả. Mảnh vườn nào có diện tích lớn nhất?","en":"The table lists the areas of four orchards. Which orchard has the largest area?"},
          {"vi":"Vườn C","en":"Plot C"},
          [{"vi":"Vườn A","en":"Plot A","loi":{"vi":"Cách này so 48 với 5 như hai số tự nhiên. Hãy viết cho hai số có cùng số chữ số sau dấu phẩy rồi so lại.","en":"This compares 48 with 5 as whole numbers. Give both decimals the same number of digits after the point, then compare."}},
            {"vi":"Vườn B","en":"Plot B","loi":{"vi":"Số 4 900 trông lớn nhất, nhưng đơn vị khác nhau. Hãy đổi cả bốn số về cùng một đơn vị.","en":"4 900 looks the biggest, but the units differ. Change all four areas to the same unit."}},
            {"vi":"Vườn D","en":"Plot D","loi":{"vi":"Hãy đổi về cùng đơn vị. Số có nhiều chữ số hơn sau dấu phẩy có chắc lớn hơn không?","en":"Change to the same unit. Is a decimal with more digits after the point always larger?"}}],
          {"vi":"Đổi tất cả sang héc-ta: Vườn A 0,48 ha; Vườn B 0,49 ha; Vườn C 0,5 ha (= 0,50 ha); Vườn D 0,485 ha. Lớn nhất là Vườn C.","en":"Convert all to hectares: Plot A 0.48 ha, Plot B 0.49 ha, Plot C 0.5 ha (= 0.50 ha), Plot D 0.485 ha. Plot C is largest."},
          {"loai":"bang","cot":[{"vi":"Vườn","en":"Plot"},{"vi":"Diện tích","en":"Area"}],"hang":[[{"vi":"Vườn A","en":"Plot A"},{"vi":"0,48 ha","en":"0.48 ha"}],[{"vi":"Vườn B","en":"Plot B"},"4 900 m²"],[{"vi":"Vườn C","en":"Plot C"},{"vi":"0,5 ha","en":"0.5 ha"}],[{"vi":"Vườn D","en":"Plot D"},"4 850 m²"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Vườn A 0,48 ha; Vườn B 4 900 m²; Vườn C 0,5 ha; Vườn D 4 850 m².","en":"Table with 2 columns and 4 rows: Plot A 0.48 ha; Plot B 4 900 m²; Plot C 0.5 ha; Plot D 4 850 m²."}}),
        q("m5-dc-cmp-tt6", "m5-decimals", 2,
          {"vi":"Hình vẽ hai tuyến đường trên bản đồ tỉ lệ 1 : 10 000. Ngoài thực tế, Tuyến 2 dài hơn Tuyến 1 bao nhiêu mét?","en":"The diagram shows two routes on a 1 : 10 000 scale map. In real life, how many metres longer is Route 2 than Route 1?"},
          {"vi":"10 m","en":"10 m"},
          [{"vi":"1 m","en":"1 m","loi":{"vi":"Trên bản đồ hiệu là 0,1 cm; hãy nhân 0,1 cm với 10 000 rồi chia cho 100 để đổi từ xăng-ti-mét sang mét.","en":"On the map the difference is 0.1 cm; multiply by 10 000 and divide by 100 to convert cm to metres."}},
            {"vi":"100 m","en":"100 m","loi":{"vi":"Số này là độ dài thật của 1 cm trên bản đồ; hãy tính lại tổng độ dài từng tuyến rồi trừ xem hơn nhau mấy cm.","en":"This is the real length of 1 cm on the map; add each route's segments and subtract to find the exact difference."}},
            {"vi":"1 000 m","en":"1 000 m","loi":{"vi":"Số 1 000 là số xăng-ti-mét chênh lệch ngoài thực tế chứ chưa đổi sang đơn vị mét.","en":"1 000 is the difference in centimetres before converting to metres."}}],
          {"vi":"Trên bản đồ, Tuyến 1 dài 3,5 + 2,7 = 6,2 cm, Tuyến 2 dài 4,4 + 1,9 = 6,3 cm (hơn 0,1 cm). Ngoài thực tế hơn 0,1 × 10 000 = 1 000 cm = 10 m.","en":"On the map, Route 1 is 3.5 + 2.7 = 6.2 cm and Route 2 is 4.4 + 1.9 = 6.3 cm (0.1 cm longer). In reality, 0.1 × 10 000 = 1 000 cm = 10 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Tuyến 1","en":"Route 1"},"chang":[{"vi":"3,5 cm","en":"3.5 cm"},{"vi":"2,7 cm","en":"2.7 cm"}]},{"ten":{"vi":"Tuyến 2","en":"Route 2"},"chang":[{"vi":"4,4 cm","en":"4.4 cm"},{"vi":"1,9 cm","en":"1.9 cm"}]}],"alt":{"vi":"Hai đường gồm hai chặng: Tuyến 1 có 3,5 cm và 2,7 cm; Tuyến 2 có 4,4 cm và 1,9 cm.","en":"Two two-segment routes: Route 1 has 3.5 cm and 2.7 cm; Route 2 has 4.4 cm and 1.9 cm."}}),
        q("m5-dc-apply-tt5", "m5-decimals", 2,
          {"vi":"Trên đường thẳng, Xe A đạp đều 25,7 km hết 2 giờ, Xe B đạp đều 6,45 km hết 0,5 giờ, Xe C đạp đều 38,4 km hết 3 giờ. Xe nào đi nhanh nhất?","en":"On a straight road, Bike A rides 25.7 km in 2 hours, Bike B rides 6.45 km in 0.5 hours, and Bike C rides 38.4 km in 3 hours. Which bike is fastest?"},
          {"vi":"Xe B","en":"Bike B"},
          [{"vi":"Xe A","en":"Bike A","loi":{"vi":"Xe này đi được nhiều hơn Xe B, nhưng thời gian cũng khác. Hãy tìm quãng đường mỗi xe đi trong 1 giờ.","en":"This bike went further than Bike B, but the times differ. Find how far each bike goes in 1 hour."}},
            {"vi":"Xe C","en":"Bike C","loi":{"vi":"Xe C đi quãng đường dài nhất nhưng cũng mất nhiều giờ nhất; hãy chia quãng đường cho thời gian của từng xe.","en":"Bike C covers the longest distance but also takes the most time; divide distance by time for each bike."}},
            {"vi":"Ba xe nhanh bằng nhau","en":"All three are equally fast","loi":{"vi":"Hãy tính chính xác vận tốc từng xe bằng phép chia s : t rồi so sánh ba số thập phân vừa tìm được.","en":"Compute each bike's speed using s : t and compare the three decimal speeds."}}],
          {"vi":"Vận tốc Xe A là 25,7 : 2 = 12,85 km/giờ; Xe B là 6,45 : 0,5 = 12,9 km/giờ; Xe C là 38,4 : 3 = 12,8 km/giờ. Vì 12,9 lớn nhất nên Xe B nhanh nhất.","en":"Speeds: Bike A 25.7 : 2 = 12.85 km/h; Bike B 6.45 : 0.5 = 12.9 km/h; Bike C 38.4 : 3 = 12.8 km/h. Bike B is fastest."}),
        q("m5-dc-apply-tt6", "m5-decimals", 0,
          {"vi":"Bốn vòng chạy tiếp sức mỗi vòng hết 1 phút 24 giây. Bình tính tổng thời gian là 5 phút 36 giây và nói nhanh hơn kỉ lục cũ 5,8 phút. Bình nói đúng hay sai?","en":"Four relay laps each take 1 minute 24 seconds. Binh calculates a total of 5 minutes 36 seconds and says this is faster than the old 5.8-minute record. Is Binh right or wrong?"},
          {"vi":"Đúng, vì 5,8 phút bằng 5 phút 48 giây nên nhanh hơn","en":"Right, since 5.8 minutes is 5 min 48 s, which is slower"},
          [{"vi":"Sai, vì 5,8 phút bằng 5 phút 8 giây nên chậm hơn","en":"Wrong, because 5.8 minutes is 5 min 8 s, which is faster","loi":{"vi":"Hãy đổi 0,8 phút sang giây theo mốc 60 giây một phút chứ không đọc chữ số 8 là 8 giây.","en":"Convert 0.8 minutes to seconds using 60 seconds per minute rather than reading 8 as 8 seconds."}},
            {"vi":"Sai, vì 1 phút 24 giây nhân 4 bằng 5 phút 56 giây","en":"Wrong, because 1 min 24 s times 4 equals 5 min 56 s","loi":{"vi":"Hãy nhân lại 24 giây × 4 được 96 giây rồi đổi 60 giây thành 1 phút xem còn dư bao nhiêu giây.","en":"Multiply 24 s × 4 to get 96 s, then trade 60 s for 1 minute to see how many seconds remain."}},
            {"vi":"Đúng, vì số 36 lớn hơn 8 nên 5 phút 36 giây nhanh hơn","en":"Right, because 36 is greater than 8 so 5 min 36 s is faster","loi":{"vi":"Trong thi chạy, thời gian ít hơn mới là nhanh hơn; hãy đổi 5,8 phút sang phút và giây rồi so sánh.","en":"In a race, less time means faster; convert 5.8 minutes into minutes and seconds before comparing."}}],
          {"vi":"Tổng 4 vòng: 1 phút 24 giây × 4 = 5 phút 36 giây. Đổi 5,8 phút = 5 phút 48 giây (0,8 × 60 = 48). Thời gian ít hơn nên nhanh hơn, Bình đúng.","en":"4 laps take 1 min 24 s × 4 = 5 min 36 s. 5.8 minutes = 5 min 48 s (0.8 × 60 = 48). Less time is faster, so Binh is right."}),
        q("m5-au-units-tt5", "m5-area-units", 3,
          {"vi":"Hai khu rừng phòng hộ có tỉ số diện tích là 2 : 5, khu lớn rộng hơn khu bé 180 ha. Khu lớn rộng bao nhiêu ki-lô-mét vuông?","en":"Two forest areas have an area ratio of 2 : 5, and the larger is 180 ha bigger than the smaller. What is the area of the larger forest in km²?"},
          {"vi":"3 km²","en":"3 km²"},
          [{"vi":"30 km²","en":"30 km²","loi":{"vi":"Diện tích khu lớn đúng là 300 ha, nhưng hãy nhớ 1 km² bằng 100 ha chứ không phải 10 ha.","en":"The larger forest is 300 ha, but remember 1 km² equals 100 ha rather than 10 ha."}},
            {"vi":"1,2 km²","en":"1.2 km²","loi":{"vi":"Số này là diện tích của khu rừng bé (120 ha); đề bài hỏi diện tích của khu rừng lớn.","en":"This is the area of the smaller forest (120 ha); the question asks for the larger forest."}},
            {"vi":"300 km²","en":"300 km²","loi":{"vi":"Số 300 là số héc-ta của khu lớn; cần đổi từ héc-ta sang ki-lô-mét vuông trước khi chọn đáp án.","en":"300 is the area in hectares; convert from hectares to square kilometres before answering."}}],
          {"vi":"Hiệu số phần: 5 − 2 = 3 phần. Một phần là 180 : 3 = 60 ha. Khu lớn rộng 60 × 5 = 300 ha = 3 km² (khu bé 120 ha).","en":"Difference in parts: 5 − 2 = 3 parts. One part = 180 : 3 = 60 ha. Larger forest = 60 × 5 = 300 ha = 3 km²."}),
        q("m5-au-units-tt6", "m5-area-units", 1,
          {"vi":"Trên bản đồ tỉ lệ 1 : 20 000, một khu đất hình vuông có cạnh dài 3 cm. Nam tính diện tích thật theo héc-ta theo sơ đồ ba bước. Nam sai ở bước nào?","en":"On a 1 : 20 000 scale map, a square plot has a 3 cm side. Nam finds the real area in hectares using this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy tính lại 3 cm trên bản đồ ứng với bao nhiêu mét ngoài thực tế.","en":"Work out again how many metres 3 cm on the map stands for."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy nhớ lại 1 ha bằng bao nhiêu mét vuông rồi thử đổi 20 000 m².","en":"Recall how many square metres make 1 ha, then try changing 20 000 m²."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy vẽ hình vuông cạnh 3 ô ra giấy, tô phần bên trong rồi thử từng bước với hình đó.","en":"Draw a square with sides of 3 squares, shade the inside, and try each step on it."}}],
          {"vi":"Cạnh thật 600 m đúng, đổi sang ha chia 10 000 đúng. Nhưng diện tích hình vuông phải là 600 × 600 = 360 000 m² chứ không phải 600 × 4. Bước 2 sai.","en":"The 600 m side and dividing by 10 000 are right, but square area is 600 × 600 = 360 000 m², not 600 × 4. Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"1. Cạnh thật: 600 m","en":"1. Real side: 600 m"},{"vi":"2. Diện tích bằng 600 × 4","en":"2. Area equals 600 × 4"},{"vi":"3. Đổi ha: chia cho 10 000","en":"3. To ha: divide by 10 000"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Cạnh thật 600 m; Bước 2 Diện tích bằng 600 × 4; Bước 3 Đổi ha chia cho 10 000.","en":"3-step arrow diagram: Step 1 Real side 600 m; Step 2 Area equals 600 × 4; Step 3 To ha divide by 10 000."}}),
        q("m5-au-calc-tt5", "m5-area-units", 1,
          {"vi":"Trên sơ đồ tỉ lệ 1 : 5 000, một mảnh đất hình chữ nhật dài 9 cm, rộng 4 cm. Diện tích thật của mảnh đất đó là bao nhiêu héc-ta?","en":"On a 1 : 5 000 scale plan, a rectangular plot is 9 cm long and 4 cm wide. What is the real area of the plot in hectares?"},
          {"vi":"9 ha","en":"9 ha"},
          [{"vi":"90 ha","en":"90 ha","loi":{"vi":"Diện tích 90 000 m² đúng, nhưng hãy nhớ 1 ha bằng 10 000 m² chứ không phải 1 000 m².","en":"90 000 m² is right, but remember 1 ha equals 10 000 m² rather than 1 000 m²."}},
            {"vi":"0,9 ha","en":"0.9 ha","loi":{"vi":"Cách tính bị chia thừa một chữ số 0 khi đổi từ mét vuông sang héc-ta; thử nhân ngược 0,9 × 10 000 xem.","en":"This divided by one extra factor of 10 when converting to hectares; check by multiplying 0.9 × 10 000."}},
            {"vi":"18 ha","en":"18 ha","loi":{"vi":"Hãy tính riêng chiều dài thật (9 × 5 000 cm) và chiều rộng thật (4 × 5 000 cm), đổi ra mét rồi nhân lại.","en":"Find the real length (9 × 5 000 cm) and real width (4 × 5 000 cm) separately, convert to metres, then multiply."}}],
          {"vi":"Dài thật: 9 × 5 000 = 45 000 cm = 450 m. Rộng thật: 4 × 5 000 = 20 000 cm = 200 m. Diện tích: 450 × 200 = 90 000 m² = 9 ha.","en":"Real length: 9 × 5 000 = 45 000 cm = 450 m. Real width: 4 × 5 000 = 20 000 cm = 200 m. Area: 450 × 200 = 90 000 m² = 9 ha."}),
        q("m5-au-calc-tt6", "m5-area-units", 3,
          {"vi":"Bảng ghi kích thước bốn thửa ruộng hình chữ nhật và diện tích theo héc-ta do một bạn bấm máy tính. Dựa vào ước lượng, thửa nào bị bấm nhầm kết quả?","en":"The table shows dimensions of four rectangular fields and areas in hectares calculated on a calculator. Using estimation, which field has a wrong result?"},
          {"vi":"Thửa B","en":"Field B"},
          [{"vi":"Thửa A","en":"Field A","loi":{"vi":"Thử nhân 250 × 120 = 30 000 m² rồi chia cho 10 000 xem có khớp đúng 3 ha không.","en":"Multiply 250 × 120 = 30 000 m² and divide by 10 000 to verify whether it matches 3 ha."}},
            {"vi":"Thửa C","en":"Field C","loi":{"vi":"Ước lượng 300 × 130 khoảng 40 000 m² (4 ha); hãy tính chính xác 320 × 125 để kiểm tra.","en":"Estimate 300 × 130 near 40 000 m² (4 ha); compute 320 × 125 exactly to verify."}},
            {"vi":"Thửa D","en":"Field D","loi":{"vi":"Thử tính 500 × 160 = 80 000 m² rồi đổi sang héc-ta xem có bằng đúng 8 ha không.","en":"Compute 500 × 160 = 80 000 m² and convert to hectares to check if it equals 8 ha."}}],
          {"vi":"Thửa B có diện tích 400 × 150 = 60 000 m² = 6 ha, nhưng máy lại ghi 60 ha (bấm thừa một chữ số 0). Ba thửa còn lại đều đúng.","en":"Field B's area is 400 × 150 = 60 000 m² = 6 ha, not 60 ha (an extra zero was typed). The other three are right."},
          {"loai":"bang","cot":[{"vi":"Thửa","en":"Field"},{"vi":"Dài × Rộng","en":"Size"},{"vi":"Trên máy","en":"Screen"}],"hang":[[{"vi":"Thửa A","en":"Field A"},"250×120 m","3 ha"],[{"vi":"Thửa B","en":"Field B"},"400×150 m","60 ha"],[{"vi":"Thửa C","en":"Field C"},"320×125 m","4 ha"],[{"vi":"Thửa D","en":"Field D"},"500×160 m","8 ha"]],"alt":{"vi":"Bảng 3 cột 4 hàng: Thửa A 250×120 m máy hiện 3 ha; Thửa B 400×150 m hiện 60 ha; Thửa C 320×125 m hiện 4 ha; Thửa D 500×160 m hiện 8 ha.","en":"Table with 3 columns and 4 rows: Field A 250×120 m shows 3 ha; Field B 400×150 m shows 60 ha; Field C 320×125 m shows 4 ha; Field D 500×160 m shows 8 ha."}}),
        q("m5-au-apply-tt5", "m5-area-units", 0,
          {"vi":"Biểu đồ cột ghi diện tích bốn cánh đồng cần thu hoạch. Máy gặt xong 1 ha mất 1 giờ 20 phút. Tổng thời gian máy gặt hết Đồng B và Đồng D là bao lâu?","en":"The bar chart shows areas of four fields to harvest. A harvester takes 1 hour 20 minutes per hectare. How long does it take to harvest Field B and Field D together?"},
          {"vi":"9 giờ 20 phút","en":"9 hours 20 minutes"},
          [{"vi":"8 giờ 20 phút","en":"8 hours 20 minutes","loi":{"vi":"Tổng diện tích Đồng B và Đồng D là 7 ha; hãy kiểm tra 20 phút × 7 bằng 140 phút đổi ra được mấy giờ.","en":"Fields B and D total 7 ha; check how many hours 20 min × 7 = 140 min converts to."}},
            {"vi":"7 giờ 20 phút","en":"7 hours 20 minutes","loi":{"vi":"Cách tính mới nhân số giờ với 7 mà quên nhân 20 phút với 7.","en":"This multiplied only the hours by 7 and forgot to multiply 20 minutes by 7."}},
            {"vi":"13 giờ 20 phút","en":"13 hours 20 minutes","loi":{"vi":"Số này là thời gian gặt cả bốn cánh đồng (10 ha); đề bài chỉ hỏi riêng Đồng B và Đồng D.","en":"This is the time for all four fields (10 ha); the question asks only for Fields B and D."}}],
          {"vi":"Tổng diện tích Đồng B và Đồng D là 3 + 4 = 7 ha. Thời gian gặt là 1 giờ 20 phút × 7 = 7 giờ 140 phút = 9 giờ 20 phút.","en":"Fields B and D total 3 + 4 = 7 ha. Time = 1 h 20 min × 7 = 7 h 140 min = 9 hours 20 minutes."},
          {"loai":"cot","donVi":{"vi":"Héc-ta","en":"ha"},"vach":1,"cot":[{"so":2,"nhan":{"vi":"Đồng A","en":"Field A"}},{"so":3,"nhan":{"vi":"Đồng B","en":"Field B"}},{"so":1,"nhan":{"vi":"Đồng C","en":"Field C"}},{"so":4,"nhan":{"vi":"Đồng D","en":"Field D"}}],"alt":{"vi":"Biểu đồ cột diện tích theo héc-ta, mỗi vạch 1 ha: Đồng A 2 ha, Đồng B 3 ha, Đồng C 1 ha, Đồng D 4 ha.","en":"Bar chart of field areas in ha, 1 per tick: Field A 2 ha, Field B 3 ha, Field C 1 ha, Field D 4 ha."}}),
        q("m5-au-apply-tt6", "m5-area-units", 2,
          {"vi":"Khu du lịch rộng 2,5 km², công viên rộng 180 ha. Mai bấm liền 2,5 × 100 − 180 = trên máy bốn phép tính ra 70 và nói khu du lịch rộng hơn 70 ha. Mai đúng hay sai?","en":"A resort covers 2.5 km² and a park covers 180 ha. Mai types 2.5 × 100 − 180 = on a four-function calculator, gets 70, and says the resort is 70 ha larger. Is Mai right or wrong?"},
          {"vi":"Đúng, vì 2,5 km² = 250 ha và phép nhân bấm trước phép trừ","en":"Right, since 2.5 km² = 250 ha and multiplication comes first"},
          [{"vi":"Sai, vì máy bốn phép tính không bấm liền nhân rồi trừ được","en":"Wrong, because a four-function calculator cannot chain multiply then subtract","loi":{"vi":"Máy bốn phép tính làm từ trái sang phải; khi phép nhân đứng ngay bên trái dấu trừ thì máy làm phép nào trước?","en":"A four-function calculator works left to right; when multiplication is already on the left, which step runs first?"}},
            {"vi":"Sai, vì đổi 2,5 km² sang héc-ta phải nhân với 1 000","en":"Wrong, because converting 2.5 km² to hectares requires multiplying by 1 000","loi":{"vi":"Hãy nhớ lại hình vuông cạnh 1 km gồm 10 × 10 = bao nhiêu ô 1 ha.","en":"Recall how many 1-hectare squares fit inside a 1 km by 1 km square."}},
            {"vi":"Sai, vì kết quả phải là 700 ha chứ không phải 70 ha","en":"Wrong, because the difference must be 700 ha instead of 70 ha","loi":{"vi":"Thử tính nhẩm 2,5 × 100 = 250 ha rồi lấy 250 − 180 xem hiệu bằng bao nhiêu héc-ta.","en":"Compute 2.5 × 100 = 250 ha mentally and subtract 180 to check the difference."}}],
          {"vi":"Đổi 2,5 km² = 250 ha. Vì phép nhân đứng trước phép trừ nên bấm liền trên máy bốn phép tính ra đúng 250 − 180 = 70 ha. Mai nói đúng.","en":"2.5 km² = 250 ha. Since multiplication is on the left, chaining left-to-right gives 250 − 180 = 70 ha. Mai is right."})
      ]
    },
    {
      id: "toan5-kh-ban-do-ti-so", title: {"vi":"Toán 5 · Ghép hai bài: tỉ lệ bản đồ, hiệu và tỉ số","en":"Maths 5 · Two lessons in one: map scale, difference and ratio"}, goal: GOAL,
      levels: [
        lv("m5-sc-real", "Từ bản đồ ra độ dài thật", "From the map to real lengths"),
        lv("m5-sc-draw", "Từ độ dài thật ra bản đồ", "From real lengths to the map"),
        lv("m5-dr-solve", "Tìm hai số khi biết hiệu và tỉ số", "Finding two numbers from difference and ratio"),
        lv("m5-dr-apply", "Dùng hiệu và tỉ số", "Using difference and ratio")
      ],
      questions: [
        q("m5-sc-real-tt5", "m5-map-scale", 2,
          {"vi":"Trên bản đồ tỉ lệ 1 : 50 000, đường đạp xe từ nhà tới bảo tàng gồm hai chặng như hình. Nếu đạp xe đều với vận tốc 12 km/giờ thì đi hết quãng đường đó mất bao lâu?","en":"On a 1 : 50 000 scale map, the bike path from home to the museum has two segments as shown. Riding steadily at 12 km/h, how long does the trip take?"},
          {"vi":"30 phút","en":"30 minutes"},
          [{"vi":"20 phút","en":"20 minutes","loi":{"vi":"Cách này mới tính một phần của đường đi. Hãy đếm lại xem hình có mấy chặng.","en":"This covers only part of the path. How many segments does the diagram show?"}},
            {"vi":"2 giờ","en":"2 hours","loi":{"vi":"Cách tính lấy vận tốc 12 chia cho quãng đường 6; nhớ công thức thời gian là quãng đường chia vận tốc.","en":"This divided speed 12 by distance 6; remember time equals distance divided by speed."}},
            {"vi":"5 giờ","en":"5 hours","loi":{"vi":"Số này đổi nhầm 600 000 cm thành 60 km thay vì 6 km; hãy nhớ 1 km bằng 100 000 cm.","en":"This converted 600 000 cm to 60 km instead of 6 km; remember 1 km equals 100 000 cm."}}],
          {"vi":"Trên bản đồ dài 4 + 8 = 12 cm. Quãng đường thật là 12 × 50 000 = 600 000 cm = 6 km. Thời gian là 6 : 12 = 0,5 giờ = 30 phút.","en":"Map length = 4 + 8 = 12 cm. Real distance = 12 × 50 000 = 600 000 cm = 6 km. Time = 6 : 12 = 0.5 hours = 30 minutes."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường đi","en":"Path"},"chang":[{"vi":"4 cm","en":"4 cm"},{"vi":"8 cm","en":"8 cm"}]}],"alt":{"vi":"Đường đi gồm hai chặng nối tiếp nhau: chặng 1 dài 4 cm, chặng 2 dài 8 cm.","en":"A path with two consecutive segments: 4 cm and 8 cm."}}),
        q("m5-sc-real-tt6", "m5-map-scale", 0,
          {"vi":"Trên bản đồ tỉ lệ 1 : 10 000, chiều dài mảnh đất hình chữ nhật bằng 5/3 chiều rộng và dài hơn chiều rộng 4 cm. Cặp kích thước thật nào trong bảng đúng với mảnh đất đó?","en":"On a 1 : 10 000 scale map, a rectangular plot's length is 5/3 of its width and is 4 cm longer than its width. Which real dimensions in the table match?"},
          {"vi":"Dòng A","en":"Row A"},
          [{"vi":"Dòng B","en":"Row B","loi":{"vi":"Tỉ số đúng là 5 : 3 nhưng độ dài thật bị thiếu một chữ số 0; hãy kiểm tra 1 cm trên bản đồ ứng với mấy mét.","en":"The ratio is 5 : 3 but the real lengths miss a zero; check how many metres 1 cm represents on this map."}},
            {"vi":"Dòng C","en":"Row C","loi":{"vi":"Hiệu số phần là 5 − 3 = 2 phần ứng với 4 cm, nên mỗi phần là 2 cm chứ không phải 1 cm.","en":"5 − 3 = 2 parts equal 4 cm, so each part is 2 cm rather than 1 cm."}},
            {"vi":"Dòng D","en":"Row D","loi":{"vi":"Hãy kiểm tra lại hai cột: chiều dài phải lớn hơn chiều rộng chứ không ngược lại.","en":"Check both columns: the length must be greater than the width, not the other way around."}}],
          {"vi":"Trên bản đồ: 1 phần là 4 : (5 − 3) = 2 cm; dài 10 cm, rộng 6 cm. Ngoài thực tế dài 10 × 100 = 1 000 m, rộng 6 × 100 = 600 m (Dòng A).","en":"On the map: 1 part = 4 : (5 − 3) = 2 cm, giving 10 cm by 6 cm. In reality, 1 000 m by 600 m (Row A)."},
          {"loai":"bang","cot":[{"vi":"Dòng","en":"Row"},{"vi":"Dài thật","en":"Length"},{"vi":"Rộng thật","en":"Width"}],"hang":[[{"vi":"Dòng A","en":"Row A"},"1 000 m","600 m"],[{"vi":"Dòng B","en":"Row B"},"100 m","60 m"],[{"vi":"Dòng C","en":"Row C"},"500 m","300 m"],[{"vi":"Dòng D","en":"Row D"},"600 m","1 000 m"]],"alt":{"vi":"Bảng 3 cột 4 hàng: Dòng A dài 1 000 m rộng 600 m; Dòng B 100 m và 60 m; Dòng C 500 m và 300 m; Dòng D 600 m và 1 000 m.","en":"Table with 3 columns and 4 rows: Row A 1 000 m by 600 m; Row B 100 m by 60 m; Row C 500 m by 300 m; Row D 600 m by 1 000 m."}}),
        q("m5-sc-draw-tt5", "m5-map-scale", 3,
          {"vi":"Một xe đạp đi đều với vận tốc 15 km/giờ hết 1 giờ 12 phút trên đoạn đường thẳng. Vẽ đoạn đường đó lên bản đồ tỉ lệ 1 : 300 000 thì dài bao nhiêu xăng-ti-mét?","en":"A bicycle rides steadily at 15 km/h for 1 hour 12 minutes on a straight road. How many centimetres long is that road on a 1 : 300 000 map?"},
          {"vi":"6 cm","en":"6 cm"},
          [{"vi":"5,6 cm","en":"5.6 cm","loi":{"vi":"Cách tính đổi nhầm 1 giờ 12 phút thành 1,12 giờ; hãy chia 12 phút cho 60 phút để đổi đúng sang giờ.","en":"This wrongly wrote 1 h 12 min as 1.12 hours; divide 12 minutes by 60 to convert to hours."}},
            {"vi":"60 cm","en":"60 cm","loi":{"vi":"Số này bị thừa một chữ số 0 khi chia cho 300 000; hãy thử nhân ngược 60 × 300 000 cm xem ra mấy km.","en":"This has an extra zero after dividing by 300 000; check by multiplying 60 × 300 000 cm into km."}},
            {"vi":"0,6 cm","en":"0.6 cm","loi":{"vi":"Cách đổi từ 18 km sang xăng-ti-mét bị thiếu một chữ số 0; nhớ 1 km bằng 100 000 cm.","en":"Converting 18 km to cm missed a zero; remember 1 km equals 100 000 cm."}}],
          {"vi":"Đổi 1 giờ 12 phút = 1,2 giờ. Quãng đường thật là 15 × 1,2 = 18 km = 1 800 000 cm. Trên bản đồ dài 1 800 000 : 300 000 = 6 cm.","en":"1 h 12 min = 1.2 hours. Real distance = 15 × 1.2 = 18 km = 1 800 000 cm. Map length = 1 800 000 : 300 000 = 6 cm."}),
        q("m5-sc-draw-tt6", "m5-map-scale", 1,
          {"vi":"Một sân hình vuông có diện tích 4 ha. Khoa tính độ dài cạnh sân trên bản đồ tỉ lệ 1 : 2 500 theo sơ đồ ba bước. Khoa sai ở bước nào?","en":"A square sports ground has an area of 4 ha. Khoa finds its side length on a 1 : 2 500 map using this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy nhớ lại 1 ha bằng bao nhiêu mét vuông rồi nhân lên.","en":"Recall how many square metres make 1 ha, then multiply."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy lấy độ dài cạnh nhân với chính nó rồi so với diện tích sân.","en":"Multiply the side by itself and compare it with the area of the ground."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy đọc kĩ đơn vị đi kèm số ở từng ô, rồi thử lại bằng cách tính ngược từ bản đồ ra sân thật.","en":"Read the unit that goes with the number in each box, then work backwards from the map to the real ground."}}],
          {"vi":"Bước 1 và 2 đều đúng (cạnh sân 200 m). Nhưng trước khi chia cho 2 500 phải đổi 200 m = 20 000 cm để được 20 000 : 2 500 = 8 cm. Bước 3 sai.","en":"Steps 1 and 2 are right (200 m side). You must convert 200 m = 20 000 cm first to get 20 000 : 2 500 = 8 cm. Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"1. Đổi 4 ha = 40 000 m²","en":"1. Convert 4 ha = 40 000 m²"},{"vi":"2. Cạnh sân là 200 m","en":"2. Square side is 200 m"},{"vi":"3. Bản đồ: 200 : 2 500","en":"3. On map: 200 : 2 500"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Đổi 4 ha = 40 000 m²; Bước 2 Cạnh sân là 200 m; Bước 3 Bản đồ lấy 200 : 2 500.","en":"3-step arrow diagram: Step 1 Convert 4 ha = 40 000 m²; Step 2 Square side is 200 m; Step 3 On map 200 : 2 500."}}),
        q("m5-dr-solve-tt5", "m5-difference-ratio", 1,
          {"vi":"Hai xe đạp đi cùng chiều, xuất phát cùng lúc trên đường thẳng cách nhau 18 km; sau 3 giờ xe sau đuổi kịp xe trước. Biết vận tốc xe sau bằng 5/3 xe trước. Vận tốc xe trước là bao nhiêu?","en":"Two bikes ride in the same direction, starting together 18 km apart on a straight road; the rear bike catches up in 3 hours. Its speed is 5/3 of the front bike's. What is the front bike's speed?"},
          {"vi":"9 km/giờ","en":"9 km/h"},
          [{"vi":"15 km/giờ","en":"15 km/h","loi":{"vi":"Số này là vận tốc của xe chạy sau (ứng với 5 phần); đề bài hỏi vận tốc của xe chạy trước.","en":"This is the rear bike's speed (5 parts); the question asks for the front bike's speed."}},
            {"vi":"27 km/giờ","en":"27 km/h","loi":{"vi":"Cách tính lấy luôn khoảng cách 18 km làm hiệu vận tốc mà quên chia cho 3 giờ để tìm hiệu mỗi giờ.","en":"This used 18 km directly as the speed difference without dividing by 3 hours first."}},
            {"vi":"6 km/giờ","en":"6 km/h","loi":{"vi":"Số 6 km/giờ mới là hiệu vận tốc của hai xe; hãy chia tiếp cho hiệu số phần rồi nhân với 3 phần.","en":"6 km/h is only the speed difference; divide by the part difference and multiply by 3 parts."}}],
          {"vi":"Hiệu vận tốc hai xe là 18 : 3 = 6 km/giờ, ứng với 5 − 3 = 2 phần. Một phần là 6 : 2 = 3 km/giờ, nên xe trước đi 3 × 3 = 9 km/giờ.","en":"Speed difference = 18 : 3 = 6 km/h for 5 − 3 = 2 parts. One part = 3 km/h, so the front bike rides 3 × 3 = 9 km/h."}),
        q("m5-dr-solve-tt6", "m5-difference-ratio", 3,
          {"vi":"Tỉ số thời gian tự học của An và Bình là 2 : 5, Bình học nhiều hơn An 1 giờ 30 phút. Hà tìm thời gian học của An theo sơ đồ ba bước. Hà sai ở bước nào?","en":"The ratio of An's and Binh's study time is 2 : 5, and Binh studies 1 hour 30 minutes longer. Ha finds An's time using this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy đổi lại 1 giờ 30 phút ra phút để kiểm tra.","en":"Change 1 hour 30 minutes into minutes again to check."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy vẽ sơ đồ đoạn thẳng rồi đếm xem đoạn của An gồm mấy phần.","en":"Draw a bar diagram and count how many parts belong to An."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy vẽ hai đoạn thẳng của An và Bình, đánh dấu chỗ 1 giờ 30 phút rồi so với từng ô.","en":"Draw one bar for An and one for Binh, mark where the 1 hour 30 minutes goes, then compare with each box."}}],
          {"vi":"Đề bài cho hiệu thời gian (Bình nhiều hơn An 90 phút) nên phải tìm hiệu số phần 5 − 2 = 3 phần, không cộng 2 + 5 = 7 phần. Bước 1 sai.","en":"Given the difference (90 minutes), you must find the difference in parts 5 − 2 = 3, not the sum 2 + 5 = 7. Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"1. Tổng phần: 2 + 5 = 7","en":"1. Sum: 2 + 5 = 7"},{"vi":"2. 1 giờ 30 phút = 90 phút","en":"2. 1 h 30 m = 90 min"},{"vi":"3. Tìm 1 phần rồi nhân với 2","en":"3. Find 1 part then multiply by 2"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Tổng phần 2 + 5 = 7; Bước 2 1 giờ 30 phút = 90 phút; Bước 3 Tìm 1 phần rồi nhân với 2.","en":"3-step arrow diagram: Step 1 Sum 2 + 5 = 7; Step 2 1 h 30 m = 90 min; Step 3 Find 1 part then multiply by 2."}}),
        q("m5-dr-apply-tt5", "m5-difference-ratio", 0,
          {"vi":"Hai thửa ruộng có tỉ số diện tích là 3 : 7, thửa lớn rộng hơn thửa bé 1,6 ha. Thửa bé rộng bao nhiêu mét vuông?","en":"Two fields have an area ratio of 3 : 7, and the larger is 1.6 ha bigger than the smaller. What is the area of the smaller field in square metres?"},
          {"vi":"12 000 m²","en":"12 000 m²"},
          [{"vi":"28 000 m²","en":"28 000 m²","loi":{"vi":"Số này là diện tích của thửa lớn (ứng với 7 phần); đề bài hỏi diện tích của thửa bé.","en":"This is the larger field's area (7 parts); the question asks for the smaller field."}},
            {"vi":"1 200 m²","en":"1 200 m²","loi":{"vi":"Thửa bé rộng đúng 1,2 ha, nhưng hãy nhớ 1 ha bằng 10 000 m² chứ không phải 1 000 m².","en":"The smaller field is 1.2 ha, but remember 1 ha equals 10 000 m² rather than 1 000 m²."}},
            {"vi":"4 000 m²","en":"4 000 m²","loi":{"vi":"Số 4 000 m² (0,4 ha) mới là giá trị của 1 phần; thửa bé gồm mấy phần trên sơ đồ?","en":"4 000 m² (0.4 ha) is only 1 part; how many parts make up the smaller field?"}}],
          {"vi":"Hiệu số phần: 7 − 3 = 4 phần ứng với 1,6 ha. Một phần là 1,6 : 4 = 0,4 ha. Thửa bé rộng 0,4 × 3 = 1,2 ha = 12 000 m².","en":"7 − 3 = 4 parts = 1.6 ha, so 1 part = 0.4 ha. Smaller field = 0.4 × 3 = 1.2 ha = 12 000 m²."}),
        q("m5-dr-apply-tt6", "m5-difference-ratio", 2,
          {"vi":"Tiền thưởng của tổ B gấp 4 lần tổ A và nhiều hơn tổ A 165 000 đồng. Bốn bạn bấm máy tính tìm tiền mỗi tổ như bảng. Bạn nào có kết quả đúng cả hai điều kiện?","en":"Group B's prize is 4 times Group A's and is 165 000 dong more. Four students use calculators to find both amounts as shown in the table. Whose result satisfies both conditions?"},
          {"vi":"An","en":"An"},
          [{"vi":"Bình","en":"Binh","loi":{"vi":"Thử trừ 165 000 − 41 250 xem hiệu có bằng đúng 165 000 đồng như đề bài cho không.","en":"Subtract 165 000 − 41 250 to check whether the difference equals 165 000 dong."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Số của Chi đúng gấp 4 lần, nhưng hãy lấy 132 000 − 33 000 để kiểm tra lại hiệu hai số.","en":"Chi's numbers have a 4-to-1 ratio, but subtract 132 000 − 33 000 to check the difference."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Hiệu hai số đúng bằng 165 000 đồng, nhưng hãy chia thử 215 000 cho 50 000 xem có gấp đúng 4 lần không.","en":"The difference is 165 000 dong, but divide 215 000 by 50 000 to see if it is exactly 4 times."}}],
          {"vi":"Hiệu 4 − 1 = 3 phần là 165 000 đồng. Tổ A có 165 000 : 3 = 55 000 đồng, tổ B có 55 000 × 4 = 220 000 đồng (An đúng cả hai).","en":"4 − 1 = 3 parts = 165 000 dong. Group A = 55 000 dong and Group B = 220 000 dong (An satisfies both difference and ratio)."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Kid"},{"vi":"Tổ A (đ)","en":"Gr A (d)"},{"vi":"Tổ B (đ)","en":"Gr B (d)"}],"hang":[["An","55 000","220 000"],[{"vi":"Bình","en":"Binh"},"41 250","165 000"],["Chi","33 000","132 000"],[{"vi":"Dũng","en":"Dung"},"50 000","215 000"]],"alt":{"vi":"Bảng 3 cột 4 hàng (đồng): An 55 000 và 220 000; Bình 41 250 và 165 000; Chi 33 000 và 132 000; Dũng 50 000 và 215 000.","en":"Table with 3 columns and 4 rows (dong): An 55 000 and 220 000; Binh 41 250 and 165 000; Chi 33 000 and 132 000; Dung 50 000 and 215 000."}})
      ]
    },
    {
      id: "toan5-kh-may-tinh-van-toc", title: {"vi":"Toán 5 · Ghép hai bài: máy tính, thời gian và vận tốc","en":"Maths 5 · Two lessons in one: calculators, time and speed"}, goal: GOAL,
      levels: [
        lv("m5-ca-keys", "Bấm máy tính cầm tay", "Pressing calculator keys"),
        lv("m5-ca-check", "Kiểm kết quả trên màn hình", "Checking the screen"),
        lv("m5-tc-mul", "Nhân số đo thời gian", "Multiplying times"),
        lv("m5-tc-div", "Chia số đo thời gian", "Dividing times"),
        lv("m5-sp-calc", "Tính vận tốc", "Working out speed"),
        lv("m5-sp-motion", "Hai xe cùng chuyển động", "Two bikes moving")
      ],
      questions: [
        q("m5-ca-keys-tt5", "m5-calculator", 2,
          {"vi":"Buổi chiếu phim dài 3 giờ 18 phút, phát liền các đoạn phim dài 12 phút. Minh đổi sang phút rồi bấm 198 : 12, máy hiện 16,5. Sau đoạn phim trọn vẹn cuối cùng còn thừa mấy phút?","en":"A science film session lasts 3 hours 18 minutes, playing 12-minute clips back-to-back. Minh converts to minutes and presses 198 : 12; the calculator shows 16.5. How many minutes are left after the last full clip?"},
          {"vi":"6 phút","en":"6 minutes"},
          [{"vi":"5 phút","en":"5 minutes","loi":{"vi":"Cách này đọc nhầm chữ số 5 sau dấu chấm là 5 phút dư; hãy thử nhân 16 đoạn với 12 phút rồi lấy 198 trừ đi.","en":"This reads the 5 after the decimal point as 5 minutes left; try multiplying 16 clips by 12 minutes and subtracting from 198."}},
            {"vi":"0,5 phút","en":"0.5 minutes","loi":{"vi":"Phần 0,5 là nửa đoạn phim chứ không phải nửa phút; hãy kiểm tra một đoạn phim dài bao nhiêu phút.","en":"The 0.5 is half a clip, not half a minute; check how long one full clip is."}},
            {"vi":"16 phút","en":"16 minutes","loi":{"vi":"Số 16 trên màn hình là số đoạn phim chiếu trọn vẹn, chưa phải số phút thừa; hãy tính tổng phút của các đoạn đó.","en":"The 16 on screen is the number of full clips, not leftover minutes; find the total minutes of those clips."}}],
          {"vi":"Đổi 3 giờ 18 phút = 198 phút. Máy hiện 16,5 nghĩa là chiếu trọn 16 đoạn phim, hết 16 × 12 = 192 phút. Số phút thừa là 198 − 192 = 6 phút.","en":"3 h 18 min = 198 min. Showing 16.5 means 16 full clips take 16 × 12 = 192 min. Leftover time = 198 − 192 = 6 minutes."}),
        q("m5-ca-keys-tt6", "m5-calculator", 0,
          {"vi":"Lan bấm máy tính chia 19 m dây thành 5 đoạn đều được 3,8, rồi chia 15 m dây thành 4 đoạn đều được 3,75. Lan nói đoạn 3,75 m dài hơn đoạn 3,8 m vì 75 lớn hơn 8. Lan nói đúng hay sai?","en":"Lan uses a calculator to split 19 m of rope into 5 equal pieces (3.8) and 15 m into 4 equal pieces (3.75). She says 3.75 m is longer than 3.8 m because 75 is greater than 8. Is Lan right or wrong?"},
          {"vi":"Sai, vì 3,8 bằng 3,80 nên lớn hơn 3,75","en":"Wrong, because 3.8 equals 3.80, which is greater than 3.75"},
          [{"vi":"Đúng, vì phần thập phân 75 lớn hơn 8","en":"Right, because decimal part 75 is greater than 8","loi":{"vi":"Cách này so như hai số tự nhiên khi hai số chưa cùng số chữ số thập phân; hãy viết thêm chữ số 0 tận cùng rồi so.","en":"This compares decimals like whole numbers with different lengths; add a trailing zero to match decimal places first."}},
            {"vi":"Sai, vì 19 m dây lúc đầu dài hơn 15 m dây","en":"Wrong, because 19 m of rope starts longer than 15 m","loi":{"vi":"Dây ban đầu dài hơn không tự làm mỗi đoạn dài hơn vì số đoạn chia khác nhau; hãy so trực tiếp hai số thập phân.","en":"A longer starting rope does not guarantee longer pieces when split differently; compare the two decimals directly."}},
            {"vi":"Đúng, vì chia cho 4 luôn ra đoạn dài hơn chia cho 5","en":"Right, because dividing by 4 always gives longer pieces than by 5","loi":{"vi":"Quy tắc đó chỉ đúng khi hai sợi dây ban đầu dài bằng nhau; hãy so chữ số hàng phần mười của hai kết quả.","en":"That rule only works when both starting ropes have the same length; compare the tenths digits of both results."}}],
          {"vi":"Máy tính ẩn chữ số 0 tận cùng nên 3,8 chính là 3,80. Ở hàng phần mười, 8 lớn hơn 7 nên 3,80 m dài hơn 3,75 m; Lan nói sai.","en":"Calculators drop trailing zeros, so 3.8 is 3.80. In the tenths place, 8 is greater than 7, so 3.80 m is longer than 3.75 m; Lan is wrong."}),
        q("m5-ca-check-tt5", "m5-calculator", 3,
          {"vi":"Bốn bạn dùng máy tính cầm tay bấm tìm quãng đường đi được từ vận tốc và thời gian như bảng. Dựa vào ước lượng, bạn nào đã bấm nhầm?","en":"Four students use calculators to find distance travelled from speed and time as shown. Using estimation, who pressed the keys wrong?"},
          {"vi":"Chi","en":"Chi"},
          [{"vi":"An","en":"An","loi":{"vi":"Hãy ước lượng gần 50 nhân 2,5 xem kết quả tầm hơn 100 có hợp lí với số trên máy không.","en":"Estimate about 50 times 2.5 to see if a result just over 100 fits the calculator screen."}},
            {"vi":"Bình","en":"Binh","loi":{"vi":"Hãy ước lượng 50 nhân 3 bằng 150 rồi so với kết quả trên màn hình xem có gần nhau không.","en":"Estimate 50 times 3 equals 150 and check if the screen value is close to that."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Hãy thử tính nhẩm 60 nhân 1 giờ rưỡi xem có ra đúng kết quả trên màn hình không.","en":"Mentally multiply 60 by one and a half hours to verify the screen result."}}],
          {"vi":"Ước lượng của Chi là 45 × 2 = 90 km (tính đúng 45 × 2,2 = 99 km), nhưng máy hiện 990 km (gấp 10 lần). Chi đã bấm nhầm dấu chấm thập phân.","en":"Chi's estimate is 45 × 2 = 90 km (exact 45 × 2.2 = 99 km), yet the screen shows 990 km (10 times too big). Chi pressed the decimal point wrong."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"km/giờ","en":"km/h"},{"vi":"Giờ","en":"Hours"},{"vi":"Máy km","en":"Calc km"}],"hang":[["An","48",{"vi":"2,5","en":"2.5"},"120"],[{"vi":"Bình","en":"Binh"},"52","3","156"],["Chi","45",{"vi":"2,2","en":"2.2"},"990"],[{"vi":"Dũng","en":"Dung"},"60",{"vi":"1,5","en":"1.5"},"90"]],"alt":{"vi":"Bảng 4 cột 4 hàng gồm vận tốc, thời gian và kết quả máy tính: An 48 km/giờ, 2,5 giờ, 120 km; Bình 52 km/giờ, 3 giờ, 156 km; Chi 45 km/giờ, 2,2 giờ, 990 km; Dũng 60 km/giờ, 1,5 giờ, 90 km.","en":"4-column 4-row table of speed, time, and calculator result: An 48 km/h, 2.5 h, 120 km; Binh 52 km/h, 3 h, 156 km; Chi 45 km/h, 2.2 h, 990 km; Dung 60 km/h, 1.5 h, 90 km."}}),
        q("m5-ca-check-tt6", "m5-calculator", 1,
          {"vi":"Đoạn đường trên bản đồ tỉ lệ 1 : 50 000 dài 12,4 cm. Nam bấm máy tìm độ dài thật bằng xăng-ti-mét thì màn hình hiện 62000, Nam bảo hợp lí. Nam nói đúng hay sai?","en":"A road on a 1 : 50 000 map is 12.4 cm long. Nam uses a calculator to find the real length in centimetres, gets 62000, and calls it reasonable. Is Nam right or wrong?"},
          {"vi":"Sai, vì ước lượng phải khoảng 600 000 cm","en":"Wrong, because the estimate should be about 600 000 cm"},
          [{"vi":"Đúng, vì 12 nhân 5 bằng 60 nên 62 000 rất gần","en":"Right, because 12 times 5 is 60 so 62 000 is close","loi":{"vi":"Cách này đếm thiếu chữ số 0 của 50 000 khi ước lượng; hãy đếm lại số chữ số 0 của tích 12 × 50 000.","en":"This misses a zero from 50 000 when estimating; recount the zeros in 12 × 50 000."}},
            {"vi":"Sai, vì kết quả đúng phải khoảng 6 000 cm","en":"Wrong, because the true result should be about 6 000 cm","loi":{"vi":"Chỉ riêng 1 cm trên bản đồ đã bằng 50 000 cm ngoài thực tế; hãy so 6 000 cm với 50 000 cm.","en":"Just 1 cm on this map is already 50 000 cm in reality; compare 6 000 cm with 50 000 cm."}},
            {"vi":"Đúng, vì 62 000 cm bằng đúng 6,2 km","en":"Right, because 62 000 cm equals exactly 6.2 km","loi":{"vi":"Hãy kiểm tra lại mối đổi 1 km bằng bao nhiêu xăng-ti-mét để xem 62 000 cm có tới 1 km không.","en":"Recheck how many centimetres make 1 km to see if 62 000 cm even reaches 1 km."}}],
          {"vi":"Ước lượng 12 × 50 000 = 600 000 cm (tính đúng 12,4 × 50 000 = 620 000 cm = 6,2 km). Màn hình 62000 thiếu một chữ số 0 nên Nam nói sai.","en":"Estimate: 12 × 50 000 = 600 000 cm (exact 12.4 × 50 000 = 620 000 cm = 6.2 km). Showing 62000 misses a zero, so Nam is wrong."}),
        q("m5-tc-mul-tt5", "m5-time-calc", 1,
          {"vi":"Đoàn đạp xe xuất phát vào buổi sáng theo đồng hồ dưới đây, đi liên tục 3 chặng bằng nhau, mỗi chặng 12 km với vận tốc 16 km/giờ. Đoàn tới đích lúc mấy giờ?","en":"A cycling group starts in the morning at the clock time shown, riding 3 equal 12 km stages nonstop at 16 km/h. What time do they finish?"},
          {"vi":"9 giờ 45 phút","en":"9:45 a.m."},
          [{"vi":"8 giờ 15 phút","en":"8:15 a.m.","loi":{"vi":"Giờ này mới cộng thời gian của một chặng đường; hãy nhớ đoàn đi tất cả 3 chặng bằng nhau.","en":"This only adds the time for one stage; remember the group rides 3 equal stages."}},
            {"vi":"9 giờ 05 phút","en":"9:05 a.m.","loi":{"vi":"Cách này đổi nhầm 135 phút theo mốc 100 phút thành 1 giờ 35 phút; hãy đổi theo mốc 1 giờ bằng 60 phút.","en":"This wrongly converted 135 minutes as 1 h 35 min using 100; convert using 60 minutes per hour."}},
            {"vi":"11 giờ 15 phút","en":"11:15 a.m.","loi":{"vi":"Cách này đổi nhầm 0,75 giờ thành 75 phút cho mỗi chặng; hãy nhân 0,75 với 60 để ra số phút đúng.","en":"This wrongly read 0.75 hours as 75 minutes per stage; multiply 0.75 by 60 to get the minutes."}}],
          {"vi":"Mỗi chặng hết 12 : 16 = 0,75 giờ = 45 phút. Ba chặng hết 45 × 3 = 135 phút = 2 giờ 15 phút. Cộng thêm 7 giờ 30 phút được 9 giờ 45 phút.","en":"Each stage takes 12 : 16 = 0.75 h = 45 min. Three stages take 45 × 3 = 135 min = 2 h 15 min. Finish time: 7:30 + 2 h 15 min = 9:45 a.m."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":30,"nhan":{"vi":"Lúc đi (sáng)","en":"Start (a.m.)"}}],"alt":{"vi":"Một mặt đồng hồ kim ghi nhãn Lúc đi (sáng), chỉ 7 giờ 30 phút.","en":"One analogue clock labelled Start (a.m.), showing 7:30."}}),
        q("m5-tc-mul-tt6", "m5-time-calc", 3,
          {"vi":"Mỗi ca trực dài 1 giờ 45 phút. Tính 4 ca, Hà đổi thành 1,75 giờ rồi nhân 4 ra 7 giờ và nói khớp với cách nhân số đo thời gian. Hà nói đúng hay sai?","en":"Each library shift lasts 1 hour 45 minutes. For 4 shifts, Ha writes 1 h 45 min as 1.75 hours, multiplies by 4 to get 7 hours, and says it matches multiplying time units. Is Ha right or wrong?"},
          {"vi":"Đúng, vì 45 phút bằng 0,75 giờ nên cả hai cách ra 7 giờ","en":"Right, because 45 min is 0.75 h and both ways give 7 hours"},
          [{"vi":"Sai, vì 1 giờ 45 phút phải viết là 1,45 giờ","en":"Wrong, because 1 h 45 min should be written as 1.45 hours","loi":{"vi":"Một giờ có 60 phút chứ không phải 100 phút; hãy thử chia 45 cho 60 để tìm phần thập phân của giờ.","en":"One hour has 60 minutes, not 100; divide 45 by 60 to find the decimal part of an hour."}},
            {"vi":"Sai, vì 4 giờ 180 phút đổi ra là 5 giờ 80 phút","en":"Wrong, because direct multiplication gives 4 h 180 min or 5 h 80 min","loi":{"vi":"Cách này đổi nhầm 180 phút theo mốc 100 phút; hãy chia 180 cho 60 xem được mấy giờ chẵn.","en":"This wrongly converted 180 minutes using 100; divide 180 by 60 to see how many full hours it equals."}},
            {"vi":"Đúng, vì 45 phút nhân 4 bằng đúng 2 giờ chẵn","en":"Right, because 45 minutes times 4 equals exactly 2 hours","loi":{"vi":"Hãy tính lại 45 × 4 bằng bao nhiêu phút rồi chia cho 60 xem có phải 2 giờ không.","en":"Recalculate 45 × 4 in minutes and divide by 60 to check whether it is 2 hours."}}],
          {"vi":"45 phút = 45/60 = 0,75 giờ nên 1 giờ 45 phút = 1,75 giờ và 1,75 × 4 = 7 giờ. Nhân trực tiếp: 4 giờ 180 phút = 7 giờ. Hà nói đúng.","en":"45 min = 45/60 = 0.75 h, so 1.75 × 4 = 7 h. Directly: 4 h 180 min = 7 h. Both match, so Ha is right."}),
        q("m5-tc-div-tt5", "m5-time-calc", 0,
          {"vi":"Biểu đồ tranh cho biết diện tích ba khu ruộng của một nông trại. Máy gặt làm việc đều tay hết cả ba khu trong 7 giờ 35 phút. Trung bình gặt 1 ha mất bao lâu?","en":"The pictogram shows the area of three fields on a farm. A harvester finishes all three fields steadily in 7 hours 35 minutes. On average, how long does 1 ha take?"},
          {"vi":"1 giờ 31 phút","en":"1 hour 31 minutes"},
          [{"vi":"1 giờ 7 phút","en":"1 hour 7 minutes","loi":{"vi":"Cách này chia 7 cho 5 lấy 1 và chia 35 cho 5 ra 7, bỏ quên 2 giờ dư chưa đổi sang phút.","en":"This divided 7 by 5 and 35 by 5 separately, leaving out the 2 leftover hours."}},
            {"vi":"1 giờ 47 phút","en":"1 hour 47 minutes","loi":{"vi":"Cách này đổi nhầm 2 giờ dư thành 200 phút rồi mới cộng 35; hãy nhớ 1 giờ bằng 60 phút.","en":"This wrongly turned 2 leftover hours into 200 minutes before adding 35; remember 1 hour equals 60 minutes."}},
            {"vi":"1 giờ 19 phút","en":"1 hour 19 minutes","loi":{"vi":"Cách này mới đổi 1 giờ dư thành 60 phút; hãy kiểm tra lại 7 chia 5 dư mấy giờ.","en":"This only converted 1 leftover hour into 60 minutes; recheck the remainder when dividing 7 by 5."}}],
          {"vi":"Tổng diện tích: 2 + 2 + 1 = 5 ha. Chia 7 giờ 35 phút cho 5: được 1 giờ, dư 2 giờ = 120 phút; 155 : 5 = 31 phút. Đáp án: 1 giờ 31 phút.","en":"Total area = 2 + 2 + 1 = 5 ha. Divide 7 h 35 min by 5: 7 : 5 = 1 h remainder 2 h = 120 min; (120 + 35) : 5 = 31 min. Answer: 1 h 31 min."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"ha","en":"ha"},"hang":[{"soHinh":2,"nhan":{"vi":"Khu Đông","en":"East"}},{"soHinh":2,"nhan":{"vi":"Khu Tây","en":"West"}},{"soHinh":1,"nhan":{"vi":"Khu Nam","en":"South"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình ứng với 1 ha: Khu Đông 2 hình, Khu Tây 2 hình, Khu Nam 1 hình.","en":"Pictogram where each icon equals 1 ha: East 2 icons, West 2 icons, South 1 icon."}}),
        q("m5-tc-div-tt6", "m5-time-calc", 2,
          {"vi":"Bốn bạn chạy đều 4 vòng sân trường với tổng thời gian như bảng. Để vào đội tuyển, thời gian chạy trung bình mỗi vòng phải nhanh hơn 1 phút 45 giây. Bạn nào đạt chuẩn?","en":"Four students run 4 steady laps with total times shown in the table. To join the team, average lap time must be faster than 1 min 45 s. Who qualifies?"},
          {"vi":"Bình","en":"Binh"},
          [{"vi":"An","en":"An","loi":{"vi":"Hãy đổi số phút dư sau khi chia cho 4 sang giây rồi cộng thêm 20 giây để xem mỗi vòng mất bao lâu.","en":"Convert the leftover minutes after dividing by 4 into seconds and add 20 s to find the lap time."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Chạy nhanh hơn nghĩa là thời gian mỗi vòng phải ít hơn chứ không phải nhiều hơn; hãy chia tổng thời gian cho 4.","en":"Running faster means taking less time per lap, not more; divide the total time by 4."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Hãy chia kỹ tổng thời gian của bạn này cho 4 xem mỗi vòng có thật sự ít hơn 1 phút 45 giây không.","en":"Carefully divide this student's total time by 4 to check if each lap is strictly under 1 min 45 s."}}],
          {"vi":"Chia 4 vòng: An 1 phút 50 giây, Bình 1 phút 40 giây, Chi 2 phút 03 giây, Dũng 1 phút 45 giây. Chỉ Bình nhanh hơn 1 phút 45 giây.","en":"Per lap (divide by 4): An 1 min 50 s, Binh 1 min 40 s, Chi 2 min 03 s, Dung 1 min 45 s. Only Binh is faster than 1 min 45 s."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Tổng 4 vòng","en":"4-lap total"}],"hang":[["An",{"vi":"7 phút 20 giây","en":"7 min 20 s"}],[{"vi":"Bình","en":"Binh"},{"vi":"6 phút 40 giây","en":"6 min 40 s"}],["Chi",{"vi":"8 phút 12 giây","en":"8 min 12 s"}],[{"vi":"Dũng","en":"Dung"},{"vi":"7 phút 00 giây","en":"7 min 00 s"}]],"alt":{"vi":"Bảng 2 cột 4 hàng ghi tổng thời gian chạy 4 vòng: An 7 phút 20 giây, Bình 6 phút 40 giây, Chi 8 phút 12 giây, Dũng 7 phút 00 giây.","en":"2-column 4-row table of 4-lap total times: An 7 min 20 s, Binh 6 min 40 s, Chi 8 min 12 s, Dung 7 min 00 s."}}),
        q("m5-sp-calc-tt5", "m5-speed", 2,
          {"vi":"Trên bản đồ tỉ lệ 1 : 100 000, tuyến đường xe đạp dài 18 cm. Một người xuất phát và tới đích trong cùng buổi sáng như hai đồng hồ. Vận tốc trung bình của người đó là bao nhiêu?","en":"On a 1 : 100 000 map, a cycling route is 18 cm long. A rider starts and finishes the same morning as shown on the two clocks. What is the average speed?"},
          {"vi":"12 km/giờ","en":"12 km/h"},
          [{"vi":"27 km/giờ","en":"27 km/h","loi":{"vi":"Cách này lấy quãng đường nhân với thời gian; nhớ công thức vận tốc là quãng đường chia cho thời gian.","en":"This multiplied distance by time; remember speed equals distance divided by time."}},
            {"vi":"1,2 km/giờ","en":"1.2 km/h","loi":{"vi":"Số này đổi nhầm độ dài thật từ 1 800 000 cm thành 1,8 km; hãy nhớ 1 km bằng 100 000 cm.","en":"This wrongly converted 1 800 000 cm to 1.8 km; remember 1 km equals 100 000 cm."}},
            {"vi":"18 km/giờ","en":"18 km/h","loi":{"vi":"Cách này tính như thể đi hết 1 giờ tròn, bỏ quên phần 30 phút lẻ trên đồng hồ thứ hai.","en":"This treated the trip as 1 full hour, leaving out the extra 30 minutes shown on the second clock."}}],
          {"vi":"Quãng đường thật: 18 × 100 000 = 1 800 000 cm = 18 km. Thời gian: 8 giờ 30 − 7 giờ = 1,5 giờ. Vận tốc: 18 : 1,5 = 12 km/giờ.","en":"Real distance = 18 × 100 000 = 1 800 000 cm = 18 km. Time = 8:30 − 7:00 = 1.5 hours. Speed = 18 : 1.5 = 12 km/h."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":0,"nhan":{"vi":"Lúc đi (sáng)","en":"Start (a.m.)"}},{"gio":8,"phut":30,"nhan":{"vi":"Lúc đến (sáng)","en":"Arrive (a.m.)"}}],"alt":{"vi":"Hai mặt đồng hồ kim: Lúc đi (sáng) chỉ 7 giờ đúng, Lúc đến (sáng) chỉ 8 giờ 30 phút.","en":"Two analogue clocks: Start (a.m.) shows 7:00, Arrive (a.m.) shows 8:30."}}),
        q("m5-sp-calc-tt6", "m5-speed", 0,
          {"vi":"Bảng ghi quãng đường và thời gian chạy đều của bốn xe đạp trong buổi tập. Xe nào có vận tốc lớn hơn 14,5 km/giờ?","en":"The table shows distance and steady riding time for four bicycles in practice. Which bike has a speed greater than 14.5 km/h?"},
          {"vi":"Xe 2","en":"Bike 2"},
          [{"vi":"Xe 1","en":"Bike 1","loi":{"vi":"Hãy lấy quãng đường chia cho thời gian rồi so hàng phần mười với 14,5.","en":"Divide distance by time and compare the tenths digit with 14.5."}},
            {"vi":"Xe 3","en":"Bike 3","loi":{"vi":"Xe có quãng đường dài nhất chưa chắc nhanh nhất; hãy tính vận tốc xem có lớn hơn hẳn 14,5 không.","en":"The longest distance is not always the fastest; compute its speed to see if it is strictly above 14.5."}},
            {"vi":"Xe 4","en":"Bike 4","loi":{"vi":"Hãy thử nhân 14,5 với thời gian của xe này rồi so với quãng đường thực tế trong bảng.","en":"Try multiplying 14.5 by this bike's time and compare with the distance shown."}}],
          {"vi":"Vận tốc (km/giờ): Xe 1 là 28,6 : 2 = 14,3; Xe 2 là 7,4 : 0,5 = 14,8; Xe 3 là 43,5 : 3 = 14,5; Xe 4 là 21,6 : 1,5 = 14,4. Chỉ Xe 2 hơn 14,5.","en":"Speeds: Bike 1 = 14.3; Bike 2 = 14.8; Bike 3 = 14.5; Bike 4 = 14.4 (km/h). Only Bike 2 exceeds 14.5 km/h."},
          {"loai":"bang","cot":[{"vi":"Xe","en":"Bike"},{"vi":"Quãng","en":"Dist"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Xe 1","en":"Bike 1"},{"vi":"28,6 km","en":"28.6 km"},{"vi":"2 giờ","en":"2 h"}],[{"vi":"Xe 2","en":"Bike 2"},{"vi":"7,4 km","en":"7.4 km"},{"vi":"0,5 giờ","en":"0.5 h"}],[{"vi":"Xe 3","en":"Bike 3"},{"vi":"43,5 km","en":"43.5 km"},{"vi":"3 giờ","en":"3 h"}],[{"vi":"Xe 4","en":"Bike 4"},{"vi":"21,6 km","en":"21.6 km"},{"vi":"1,5 giờ","en":"1.5 h"}]],"alt":{"vi":"Bảng 3 cột 4 hàng: Xe 1 đi 28,6 km trong 2 giờ; Xe 2 đi 7,4 km trong 0,5 giờ; Xe 3 đi 43,5 km trong 3 giờ; Xe 4 đi 21,6 km trong 1,5 giờ.","en":"3-column 4-row table: Bike 1 goes 28.6 km in 2 h; Bike 2 goes 7.4 km in 0.5 h; Bike 3 goes 43.5 km in 3 h; Bike 4 goes 21.6 km in 1.5 h."}}),
        q("m5-sp-motion-tt5", "m5-speed", 3,
          {"vi":"Hai bến xe cách nhau 16 cm trên bản đồ tỉ lệ 1 : 500 000. Cùng một lúc, hai xe đạp đi ngược chiều từ hai bến với vận tốc 18 km/giờ và 22 km/giờ. Sau mấy giờ hai xe gặp nhau?","en":"Two stations are 16 cm apart on a 1 : 500 000 map. Two bicycles leave both stations toward each other at 18 km/h and 22 km/h at the same time. After how many hours do they meet?"},
          {"vi":"2 giờ","en":"2 hours"},
          [{"vi":"20 giờ","en":"20 hours","loi":{"vi":"Cách này lấy hiệu hai vận tốc thay vì tổng; hai xe đi ngược chiều thì mỗi giờ lại gần nhau nhanh hơn.","en":"This subtracted the speeds instead of adding; riders moving toward each other close the gap faster each hour."}},
            {"vi":"0,2 giờ","en":"0.2 hours","loi":{"vi":"Số này đổi nhầm 8 000 000 cm thành 8 km; hãy đếm kĩ 1 km có 5 chữ số 0 khi đổi ra xăng-ti-mét.","en":"This wrongly converted 8 000 000 cm to 8 km; remember 1 km equals 100 000 cm."}},
            {"vi":"4 giờ","en":"4 hours","loi":{"vi":"Cách này lấy trung bình cộng hai vận tốc để chia; mỗi giờ cả hai xe cùng rút ngắn khoảng cách bằng tổng hai vận tốc.","en":"This divided by the average of the two speeds; each hour both riders shorten the gap by their combined speed."}}],
          {"vi":"Khoảng cách thật là 16 × 500 000 = 8 000 000 cm = 80 km. Tổng vận tốc là 18 + 22 = 40 km/giờ. Thời gian gặp nhau là 80 : 40 = 2 giờ.","en":"Real distance = 16 × 500 000 = 8 000 000 cm = 80 km. Combined speed = 18 + 22 = 40 km/h. Meeting time = 80 : 40 = 2 hours."}),
        q("m5-sp-motion-tt6", "m5-speed", 1,
          {"vi":"Lúc 7 giờ 45 phút sáng, hai xe đạp cách nhau 15 km cùng xuất phát theo một chiều. Xe sau chạy 18 km/giờ, xe trước chạy 12 km/giờ. Xe sau đuổi kịp xe trước lúc mấy giờ?","en":"At 7:45 a.m., two bicycles 15 km apart start in the same direction. The back bike rides at 18 km/h and the front bike at 12 km/h. At what time does the back bike catch up?"},
          {"vi":"10 giờ 15 phút","en":"10:15 a.m."},
          [{"vi":"8 giờ 15 phút","en":"8:15 a.m.","loi":{"vi":"Cách này cộng hai vận tốc như đi ngược chiều; hai xe đi cùng chiều nên mỗi giờ xe sau chỉ rút ngắn theo hiệu vận tốc.","en":"This added both speeds as if moving opposite; in the same direction, the gap shrinks by the difference in speeds."}},
            {"vi":"10 giờ 35 phút","en":"10:35 a.m.","loi":{"vi":"Cách này đổi nhầm 2,5 giờ thành 2 giờ 50 phút; hãy nhớ 0,5 giờ là nửa giờ, tức 30 phút.","en":"This wrongly read 2.5 hours as 2 h 50 min; remember 0.5 hours is half an hour, or 30 minutes."}},
            {"vi":"9 giờ 15 phút","en":"9:15 a.m.","loi":{"vi":"Khi cộng 45 phút với 30 phút được 75 phút, nhớ đổi 60 phút sang 1 giờ rồi cộng thêm vào phần giờ.","en":"When adding 45 min and 30 min gives 75 min, remember to carry 60 minutes as 1 extra hour."}}],
          {"vi":"Hiệu vận tốc: 18 − 12 = 6 km/giờ. Thời gian đuổi kịp: 15 : 6 = 2,5 giờ = 2 giờ 30 phút. Gặp lúc 7 giờ 45 phút + 2 giờ 30 phút = 10 giờ 15 phút.","en":"Speed difference = 18 − 12 = 6 km/h. Catch-up time = 15 : 6 = 2.5 h = 2 h 30 min. Catch-up time of day = 7:45 + 2 h 30 min = 10:15 a.m."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);
