/* Bộ luyện Toán 3 ghép hai bài, phần 1: 17 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan37-ket-hop.test.js.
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

  KL.toan3KetHop1Drills = [
    {
      id: "toan3-kh-gap-giam-tien", title: {"vi":"Toán 3 · Ghép hai bài: gấp, giảm và tiền","en":"Maths 3 · Two lessons in one: times as many and money"}, goal: GOAL,
      levels: [
        lv("tm-scale", "Gấp lên, giảm đi một số lần", "Making a number several times bigger or smaller"),
        lv("tm-ratio", "Số lớn gấp mấy lần số bé", "How many times bigger one number is"),
        lv("mo-count", "Đếm và đổi tiền", "Counting and swapping money"),
        lv("mo-change", "Tính tiền thối", "Working out change")
      ],
      questions: [
        q("tm-scale-tt5", "m3-times-more-less", 1,
          {"vi":"Một gói hạt điều nặng 500 g. Túi lớn nặng gấp 6 lần gói nhỏ. Hỏi túi lớn nặng bao nhiêu ki-lô-gam?","en":"A small pack of cashews weighs 500 g. A large bag weighs 6 times as much. How many kilograms does the large bag weigh?"},
          {"vi":"3 kg","en":"3 kg"},
          [{"vi":"3 000 kg","en":"3 000 kg","loi":{"vi":"Cách này tính ra số gam nhưng lại ghi nhầm đơn vị ki-lô-gam. Con hãy nhớ 1 000 g bằng mấy ki-lô-gam để đổi lại.","en":"This keeps the gram number with a kilogram label. Recall how many grams make 1 kg and convert the result."}},
            {"vi":"30 kg","en":"30 kg","loi":{"vi":"Cách này đổi từ gam sang ki-lô-gam còn thừa một chữ số 0. Con hãy kiểm tra lại 1 kg bằng bao nhiêu gam.","en":"This leaves an extra zero when converting grams to kilograms. Recheck how many grams equal 1 kg."}},
            {"vi":"506 kg","en":"506 kg","loi":{"vi":"Cách này nhầm gấp 6 lần thành cộng thêm 6 và quên đổi đơn vị. Con hãy dùng phép nhân theo gam trước rồi đổi sang ki-lô-gam.","en":"This adds 6 instead of multiplying by 6 and skips unit conversion. Multiply in grams first, then convert to kilograms."}}],
          {"vi":"Túi lớn nặng 500 × 6 = 3 000 g. Đổi 3 000 g = 3 kg.","en":"The large bag weighs 500 × 6 = 3 000 g, which converts to 3 kg."}),
        q("tm-scale-tt6", "m3-times-more-less", 3,
          {"vi":"Buổi sáng, An tập đàn từ 8 giờ 15 phút đến 8 giờ 35 phút. Thời gian An đọc sách giảm đi 2 lần so với thời gian tập đàn. An nói mình đọc sách 18 phút. An nói đúng hay sai?","en":"In the morning, An practises music from 8:15 to 8:35. An's reading takes half as long as the practice. An says the reading took 18 minutes. Is An right or wrong?"},
          {"vi":"Sai, vì giảm 2 lần của 20 phút là 10 phút","en":"Wrong, as 20 minutes divided by 2 is 10 minutes"},
          [{"vi":"Đúng, vì 20 phút bớt đi 2 phút còn 18 phút","en":"Right, as 20 minutes minus 2 minutes is 18 minutes","loi":{"vi":"Cách này nhầm giảm đi 2 lần thành bớt đi 2 phút. Con hãy nhớ chữ 'lần' gắn với phép tính nào.","en":"This subtracts 2 minutes. Recall which operation finds half of an amount."}},
            {"vi":"Sai, vì thời gian đọc sách phải là 40 phút","en":"Wrong, as reading time must be 40 minutes","loi":{"vi":"Cách này gấp lên 2 lần thay vì giảm đi 2 lần. Con hãy đọc kĩ xem đọc sách ít hơn hay nhiều hơn tập đàn.","en":"This doubles the time instead of halving it. Check whether reading takes less or more time than practice."}},
            {"vi":"Sai, vì An tập đàn 35 phút nên không chia hết cho 2","en":"Wrong, as practice was 35 minutes, not divisible by 2","loi":{"vi":"Cách này lấy luôn giờ kết thúc làm thời gian tập đàn. Con hãy tính khoảng thời gian từ lúc bắt đầu đến lúc kết thúc trước.","en":"This takes the end time directly as the duration. Find the elapsed time from start to finish first."}}],
          {"vi":"An tập đàn trong 35 − 15 = 20 phút. Giảm đi 2 lần thì thời gian đọc sách là 20 : 2 = 10 phút, vậy An nói sai.","en":"An practises for 35 − 15 = 20 minutes. Dividing by 2 gives 20 : 2 = 10 minutes of reading, so An is wrong."}),
        q("tm-ratio-tt5", "m3-times-more-less", 0,
          {"vi":"Một tấm bìa hình chữ nhật dài 8 cm, rộng 4 cm. Sợi dây xanh dài 6 cm. Hỏi chu vi tấm bìa gấp mấy lần độ dài sợi dây xanh?","en":"A rectangular card is 8 cm long and 4 cm wide. A green string is 6 cm long. How many times as long as the string is the card's perimeter?"},
          {"vi":"4 lần","en":"4 times"},
          [{"vi":"2 lần","en":"2 times","loi":{"vi":"Cách này mới lấy tổng một cạnh dài và một cạnh rộng để so với sợi dây. Con hãy nhớ chu vi hình chữ nhật gồm đủ bốn cạnh.","en":"This compares only one length plus one width to the string. Remember that a rectangle's perimeter has all four sides."}},
            {"vi":"18 lần","en":"18 times","loi":{"vi":"Cách này dùng phép trừ thay vì phép chia khi so sánh gấp mấy lần. Con hãy nhớ phép tính tìm số lớn gấp mấy lần số bé.","en":"This subtracts instead of dividing when finding how many times as long. Recall the operation for comparing by times."}},
            {"vi":"6 lần","en":"6 times","loi":{"vi":"Cách này vừa quên nhân 2 khi tính chu vi vừa dùng phép trừ. Con hãy tính đủ chu vi bốn cạnh rồi chia cho độ dài sợi dây.","en":"This both forgets to double for perimeter and subtracts. Find the full four-sided perimeter, then divide by the string's length."}}],
          {"vi":"Chu vi tấm bìa là (8 + 4) × 2 = 24 cm. Chu vi tấm bìa gấp độ dài sợi dây số lần là 24 : 6 = 4 lần.","en":"The card's perimeter is (8 + 4) × 2 = 24 cm. Dividing by the string gives 24 : 6 = 4 times."}),
        q("tm-ratio-tt6", "m3-times-more-less", 2,
          {"vi":"Bảng ghi độ dài hai đoạn dây của bốn bộ dây. Bộ nào có Đoạn 2 dài gấp 3 lần Đoạn 1 và tổng hai đoạn lớn hơn 10 cm?","en":"The table shows the lengths of two rope pieces in four sets. Which set has Part 2 equal to 3 times Part 1 and a total length over 10 cm?"},
          {"vi":"Bộ B","en":"Set B"},
          [{"vi":"Bộ A","en":"Set A","loi":{"vi":"Bộ này đạt điều kiện số lần nhưng tổng độ dài chưa vượt mức cần tìm. Con hãy đổi cùng đơn vị rồi cộng lại.","en":"This set meets the multiple, but its total length is not over the target. Convert to the same unit and add."}},
            {"vi":"Bộ C","en":"Set C","loi":{"vi":"Bộ này đủ tổng độ dài nhưng chưa đúng số lần gấp nhau. Con hãy đổi hai đoạn về cùng đơn vị rồi chia thử.","en":"This set meets the total length, but not the required multiple. Convert both parts to the same unit and divide."}},
            {"vi":"Bộ D","en":"Set D","loi":{"vi":"Bộ này chưa đạt cả số lần gấp lẫn tổng độ dài. Con hãy đổi về cùng đơn vị rồi kiểm tra lại hai điều kiện.","en":"This set misses both the multiple and the total length. Convert to the same unit and recheck both conditions."}}],
          {"vi":"Đổi đoạn 2 của Bộ B: 90 mm = 9 cm. Ta có 9 : 3 = 3 lần và tổng 3 + 9 = 12 cm (lớn hơn 10 cm), nên chọn Bộ B.","en":"For Set B, 90 mm = 9 cm. Then 9 : 3 = 3 times and 3 + 9 = 12 cm (over 10 cm), so Set B fits both conditions."},
          {"loai":"bang","cot":[{"vi":"Bộ","en":"Set"},{"vi":"Đoạn 1","en":"Part 1"},{"vi":"Đoạn 2","en":"Part 2"}],"hang":[["A","2 cm","60 mm"],["B","3 cm","90 mm"],["C","4 cm","80 mm"],["D","2 cm","80 mm"]],"alt":{"vi":"Bảng 4 bộ dây: Bộ A gồm 2 cm và 60 mm; Bộ B gồm 3 cm và 90 mm; Bộ C gồm 4 cm và 80 mm; Bộ D gồm 2 cm và 80 mm.","en":"Table of 4 rope sets: Set A has 2 cm and 60 mm; Set B has 3 cm and 90 mm; Set C has 4 cm and 80 mm; Set D has 2 cm and 80 mm."}}),
        q("mo-count-tt5", "m3-money", 2,
          {"vi":"Bảng ghi số tờ tiền trong hai hộp tiết kiệm của Hà và Linh. Hỏi hộp tiết kiệm của Linh có tất cả bao nhiêu đồng?","en":"The table shows the number of notes in Ha's and Linh's money boxes. How much money does Linh's box have in total?"},
          {"vi":"40 000 đồng","en":"40 000 dong"},
          [{"vi":"55 000 đồng","en":"55 000 dong","loi":{"vi":"Số này là tổng tiền trong hộp của bạn kia. Con hãy dò lại tên ở đầu cột để đọc đúng số tờ của bạn đề bài hỏi.","en":"This is the total in the other friend's box. Check the column headings again to read the right friend's notes."}},
            {"vi":"25 000 đồng","en":"25 000 dong","loi":{"vi":"Cách này chỉ cộng mệnh giá hai loại tờ tiền mà chưa nhân với số tờ mỗi loại. Con hãy tính từng loại tờ trước rồi cộng lại.","en":"This adds the two note values without multiplying by how many notes there are. Find the total for each note type before adding."}},
            {"vi":"60 000 đồng","en":"60 000 dong","loi":{"vi":"Cách này cộng nhầm số tờ của cả hai bạn ở cùng một hàng. Con hãy đọc dọc theo đúng một cột của bạn cần tìm.","en":"This adds both friends' notes across a row. Read down the single column for the friend asked about."}}],
          {"vi":"Nhìn cột Linh: có 1 tờ 20 000 đồng và 4 tờ 5 000 đồng. Tổng tiền là 20 000 + 5 000 × 4 = 40 000 đồng.","en":"In Linh's column there is 1 note of 20 000 dong and 4 notes of 5 000 dong. The total is 20 000 + 5 000 × 4 = 40 000 dong."},
          {"loai":"bang","cot":[{"vi":"Tờ tiền","en":"Note"},{"vi":"Hà","en":"Ha"},{"vi":"Linh","en":"Linh"}],"hang":[[{"vi":"20 000 đ","en":"20 000 d"},"2","1"],[{"vi":"5 000 đ","en":"5 000 d"},"3","4"]],"alt":{"vi":"Bảng số tờ tiền: loại 20 000 đ thì Hà có 2 tờ, Linh có 1 tờ; loại 5 000 đ thì Hà có 3 tờ, Linh có 4 tờ.","en":"Table of notes: for 20 000 d, Ha has 2 and Linh has 1; for 5 000 d, Ha has 3 and Linh has 4."}}),
        q("mo-count-tt6", "m3-money", 0,
          {"vi":"Minh có 1 tờ 50 000 đồng và 1 tờ 10 000 đồng. Số tiền của em gái giảm đi 3 lần so với số tiền của Minh. Hùng nói em gái Minh có 20 000 đồng. Hùng nói đúng hay sai?","en":"Minh has one 50 000 dong note and one 10 000 dong note. His sister has one third as much money as Minh. Hung says she has 20 000 dong. Is Hung right or wrong?"},
          {"vi":"Đúng, vì 60 000 đồng giảm 3 lần là 20 000 đồng","en":"Right, as 60 000 dong divided by 3 is 20 000 dong"},
          [{"vi":"Sai, vì giảm 3 lần thì phải trừ đi 3 000 đồng","en":"Wrong, as one third means taking away 3 000 dong","loi":{"vi":"Cách này nhầm giảm đi 3 lần sang phép trừ. Con hãy nhớ cụm 'giảm đi một số lần' gắn với phép tính nào.","en":"This mixes up one third with subtraction. Recall which operation finds one third of an amount."}},
            {"vi":"Sai, vì Minh chỉ có 2 tờ nên không chia được cho 3","en":"Wrong, as 2 notes cannot be divided by 3","loi":{"vi":"Cách này chia số tờ tiền thay vì chia tổng giá trị tiền. Con hãy cộng giá trị hai tờ tiền lại trước rồi mới chia.","en":"This divides the number of notes instead of the total money value. Add up the value of Minh's notes first, then divide."}},
            {"vi":"Sai, vì em gái Minh phải có 30 000 đồng mới đúng","en":"Wrong, as Minh's sister must have 30 000 dong","loi":{"vi":"Cách này chia cho 2 thay vì chia cho 3. Con hãy đọc lại xem số tiền của em gái giảm đi mấy lần.","en":"This divides by 2 instead of 3. Check again what fraction of Minh's money the sister has."}}],
          {"vi":"Tổng tiền của Minh là 50 000 + 10 000 = 60 000 đồng. Giảm đi 3 lần thì em gái Minh có 60 000 : 3 = 20 000 đồng, vậy Hùng nói đúng.","en":"Minh has 50 000 + 10 000 = 60 000 dong. Dividing by 3 gives 60 000 : 3 = 20 000 dong, so Hung is right."}),
        q("mo-change-tt5", "m3-money", 3,
          {"vi":"Một quyển vở giá 7 000 đồng. Hộp bút giá gấp 4 lần quyển vở. Nam mua 1 hộp bút và đưa 1 tờ 50 000 đồng. Nam được trả lại bao nhiêu tiền?","en":"A notebook costs 7 000 dong. A pencil case costs 4 times as much. Nam buys 1 pencil case with a 50 000 dong note. How much change does Nam get?"},
          {"vi":"22 000 đồng","en":"22 000 dong"},
          [{"vi":"28 000 đồng","en":"28 000 dong","loi":{"vi":"Số này mới là giá của hộp bút, chưa phải tiền trả lại. Con hãy lấy tờ tiền Nam đưa trừ đi giá hộp bút.","en":"This is only the price of the pencil case, not the change. Subtract the price from the note Nam handed over."}},
            {"vi":"39 000 đồng","en":"39 000 dong","loi":{"vi":"Cách này nhầm gấp 4 lần thành cộng thêm 4 000 đồng. Con hãy tính giá hộp bút bằng phép nhân trước rồi tính tiền thối.","en":"This treats '4 times as much' as adding 4 000 dong. Use multiplication to find the pencil case price first, then find the change."}},
            {"vi":"32 000 đồng","en":"32 000 dong","loi":{"vi":"Cách này trừ nhầm quên nhớ khi tính tiền thối. Con thử cộng ngược giá hộp bút với số này xem có đúng tờ tiền đưa không.","en":"This misses a borrow when subtracting. Add the price and this change back together to see if they match the note paid."}}],
          {"vi":"Giá hộp bút là 7 000 × 4 = 28 000 đồng. Tiền trả lại cho Nam là 50 000 − 28 000 = 22 000 đồng.","en":"The pencil case costs 7 000 × 4 = 28 000 dong. Nam's change is 50 000 − 28 000 = 22 000 dong."}),
        q("mo-change-tt6", "m3-money", 1,
          {"vi":"Ruy băng giá 8 000 đồng một mét. Hà mua đoạn dài 300 cm và đưa 1 tờ 50 000 đồng. Cô bán hàng trả lại 2 tờ 10 000 đồng và 1 tờ 5 000 đồng. Trả lại như vậy đúng chưa?","en":"Ribbon costs 8 000 dong a metre. Ha buys a 300 cm piece with one 50 000 dong note. The seller gives back two 10 000 dong notes and one 5 000 dong note. Is this change correct?"},
          {"vi":"Chưa đúng, còn thiếu 1 000 đồng","en":"No, it is 1 000 dong short"},
          [{"vi":"Đúng rồi, không thừa không thiếu","en":"Yes, it is exactly right","loi":{"vi":"Thử cộng tiền ruy băng với tiền trả lại xem có đủ 50 000 đồng không.","en":"Add the ribbon price and the change. Do they make 50 000 dong?"}},
            {"vi":"Chưa đúng, trả thừa 1 000 đồng","en":"No, it is 1 000 dong too much","loi":{"vi":"Hai số hơn kém nhau đúng 1 000 đồng. Thử so xem số nào lớn hơn: tiền phải trả lại hay tiền Hà nhận.","en":"The two amounts do differ by 1 000 dong. Which is larger: the change due or the change Ha got?"}},
            {"vi":"Chưa đúng, còn thiếu 17 000 đồng","en":"No, it is 17 000 dong short","loi":{"vi":"Cách này mới tính tiền của một mét. Thử xem đoạn ruy băng dài mấy mét.","en":"This counts the price of one metre only. How many metres long is the ribbon?"}}],
          {"vi":"300 cm = 3 m nên ruy băng hết 8 000 × 3 = 24 000 đồng, phải trả lại 50 000 − 24 000 = 26 000 đồng. Hà nhận 25 000 đồng, còn thiếu 1 000 đồng.","en":"300 cm = 3 m, so the ribbon costs 8 000 × 3 = 24 000 dong and the change should be 50 000 − 24 000 = 26 000 dong. Ha got 25 000 dong, which is 1 000 dong short."})
      ]
    },
    {
      id: "toan3-kh-gio-bang", title: {"vi":"Toán 3 · Ghép hai bài: giờ, lịch và bảng số liệu","en":"Maths 3 · Two lessons in one: time, dates and tables"}, goal: GOAL,
      levels: [
        lv("ck-read", "Xem đồng hồ", "Reading the clock"),
        lv("ck-dur", "Tính khoảng thời gian", "Working out how long"),
        lv("ck-cal", "Ngày, tháng, năm trên tờ lịch", "Days, months and years on a calendar"),
        lv("dt-read", "Tìm đúng ô trong bảng", "Finding the right cell"),
        lv("dt-calc", "Đếm vạch và tính với số liệu trong bảng", "Counting tallies and working with table data")
      ],
      questions: [
        q("ck-read-tt5", "m3-clock", 1,
          {"vi":"Đồng hồ buổi sáng chỉ giờ lớp 3A bắt đầu buổi ngoại khoá. Buổi ngoại khoá kéo dài đúng 1/2 giờ. Buổi ngoại khoá kết thúc lúc mấy giờ?","en":"The morning clock shows when Class 3A starts an activity. The activity lasts 1/2 an hour. What time does it finish?"},
          {"vi":"8 giờ 45 phút sáng","en":"8:45 in the morning"},
          [{"vi":"8 giờ 33 phút sáng","en":"8:33 in the morning","loi":{"vi":"Cách này đọc kim dài chỉ số 3 là 3 phút. Con hãy nhớ mỗi số trên mặt đồng hồ ứng với bao nhiêu phút.","en":"This reads the long hand on 3 as 3 minutes. Recall how many minutes each number on the clock stands for."}},
            {"vi":"8 giờ 30 phút sáng","en":"8:30 in the morning","loi":{"vi":"Cách này cộng một phần tư giờ thay vì một phần hai giờ. Con hãy chia 60 phút làm 2 phần bằng nhau rồi cộng thêm.","en":"This adds a quarter of an hour instead of half an hour. Split 60 minutes into 2 equal parts and count on."}},
            {"vi":"9 giờ 15 phút sáng","en":"9:15 in the morning","loi":{"vi":"Cách này cộng thêm cả 1 giờ đầy đủ. Con hãy xem lại buổi ngoại khoá kéo dài một phần mấy của giờ.","en":"This adds a full hour instead of a fraction of an hour. Check what fraction of an hour the activity lasts."}}],
          {"vi":"Đồng hồ chỉ 8 giờ 15 phút sáng. Một nửa giờ là 60 : 2 = 30 phút, nên buổi ngoại khoá kết thúc lúc 8 giờ 45 phút sáng.","en":"The clock shows 8:15 in the morning. Half an hour is 60 : 2 = 30 minutes, so the activity finishes at 8:45 in the morning."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":15,"nhan":{"vi":"Giờ bắt đầu (sáng)","en":"Start time (morning)"}}],"alt":{"vi":"Mặt đồng hồ kim buổi sáng có kim ngắn qua số 8 một chút và kim dài chỉ đúng số 3, ghi nhãn Giờ bắt đầu (sáng).","en":"An analogue morning clock with the short hand just past 8 and the long hand on 3, labelled Start time (morning)."}}),
        q("ck-read-tt6", "m3-clock", 3,
          {"vi":"Vé múa rối mua trước 15 giờ giá 25 000 đồng, từ 15 giờ trở đi giá 35 000 đồng. Buổi chiều, Lan mua 1 vé lúc đồng hồ chỉ như hình, đưa 1 tờ 100 000 đồng. Lan được trả lại bao nhiêu?","en":"A puppet show ticket costs 25 000 dong before 15:00 and 35 000 dong from 15:00 on. One afternoon Lan buys 1 ticket at the time shown, with a 100 000 dong note. How much change does Lan get?"},
          {"vi":"75 000 đồng","en":"75 000 dong"},
          [{"vi":"65 000 đồng","en":"65 000 dong","loi":{"vi":"Kim ngắn ở gần số 3. Thử nghĩ kim dài đã đi hết vòng để sang giờ mới chưa.","en":"The short hand is near 3. Has the long hand finished its turn to start a new hour?"}},
            {"vi":"25 000 đồng","en":"25 000 dong","loi":{"vi":"Số này là giá vé. Thử đọc lại xem đề hỏi giá vé hay tiền trả lại.","en":"This is the ticket price. Does the question ask for the price or the change?"}},
            {"vi":"40 000 đồng","en":"40 000 dong","loi":{"vi":"Cách này trừ cả hai giá vé. Thử xem Lan mua mấy vé và lúc mấy giờ.","en":"This takes away both prices. How many tickets does Lan buy, and at what time?"}}],
          {"vi":"Đồng hồ chỉ 2 giờ 50 phút chiều, tức là 14 giờ 50 phút, chưa đến 15 giờ. Vé giá 25 000 đồng nên Lan được trả lại 100 000 − 25 000 = 75 000 đồng.","en":"The clock shows 2:50 in the afternoon, which is 14:50, before 15:00. The ticket costs 25 000 dong, so the change is 100 000 − 25 000 = 75 000 dong."},
          {"loai":"dong-ho","mat":[{"gio":2,"phut":50,"nhan":{"vi":"Lúc mua vé (chiều)","en":"Buying time (PM)"}}],"alt":{"vi":"Đồng hồ kim buổi chiều: kim ngắn ở giữa số 2 và số 3, gần số 3; kim dài chỉ số 10.","en":"An afternoon clock: the short hand is between 2 and 3, close to 3; the long hand points to 10."}}),
        q("ck-dur-tt5", "m3-clock", 0,
          {"vi":"Hai đồng hồ buổi sáng chỉ giờ bắt đầu và kết thúc lúc Hà vẽ tranh. Thời gian Hà tô màu gấp 3 lần thời gian vẽ. Hà tô màu mất bao nhiêu phút?","en":"The two morning clocks show when Ha starts and finishes drawing. Colouring takes 3 times as long as drawing. How many minutes does Ha spend colouring?"},
          {"vi":"45 phút","en":"45 minutes"},
          [{"vi":"15 phút","en":"15 minutes","loi":{"vi":"Số này mới là thời gian Hà vẽ tranh, chưa tính thời gian tô màu. Con hãy làm thêm bước gấp lên theo yêu cầu đề bài.","en":"This is only the drawing time, not the colouring time. Complete the next step to scale it up."}},
            {"vi":"18 phút","en":"18 minutes","loi":{"vi":"Cách này cộng thêm 3 phút thay vì gấp lên 3 lần. Con hãy nhớ chữ 'lần' đi với phép tính nào.","en":"This adds 3 minutes instead of multiplying by 3. Recall which operation matches 'times as long'."}},
            {"vi":"5 phút","en":"5 minutes","loi":{"vi":"Cách này chia cho 3 nên thời gian tô màu lại ngắn hơn thời gian vẽ. Con hãy đọc kĩ xem tô màu lâu hơn hay nhanh hơn.","en":"This divides by 3, making colouring shorter than drawing. Check whether colouring takes longer or shorter than drawing."}}],
          {"vi":"Hà vẽ từ 8 giờ 10 phút đến 8 giờ 25 phút, hết 25 − 10 = 15 phút. Thời gian tô màu là 15 × 3 = 45 phút.","en":"Ha draws from 8:10 to 8:25, which is 25 − 10 = 15 minutes. Colouring takes 15 × 3 = 45 minutes."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":10,"nhan":{"vi":"Bắt đầu vẽ (sáng)","en":"Start drawing (AM)"}},{"gio":8,"phut":25,"nhan":{"vi":"Vẽ xong (sáng)","en":"Finish drawing (AM)"}}],"alt":{"vi":"Hai đồng hồ buổi sáng: đồng hồ trái chỉ 8 giờ 10 phút (Bắt đầu vẽ), đồng hồ phải chỉ 8 giờ 25 phút (Vẽ xong).","en":"Two morning clocks: the left shows 8:10 (Start drawing) and the right shows 8:25 (Finish drawing)."}}),
        q("ck-dur-tt6", "m3-clock", 2,
          {"vi":"Buổi tập đàn bắt đầu lúc 16 giờ 40 phút và kết thúc lúc 17 giờ 20 phút. Để tìm 1/4 thời gian buổi tập, bạn Khoa làm theo sơ đồ sau. Bước nào sai?","en":"Music practice runs from 16:40 to 17:20. To find 1/4 of the practice time, Khoa follows this chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử chia 40 que tính, 60 que tính thành 4 nhóm đều nhau xem cách tìm một phần tư ở bước này có hợp lí không.","en":"Share some counters into 4 equal groups. Does this step find one quarter in the same way?"}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Thử kiểm tra riêng từng bước: tính khoảng thời gian trước, xét phép chia sau.","en":"Check each step on its own: the length of time first, then the division."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Thử đếm từ giờ bắt đầu lên 17 giờ tròn rồi đếm tiếp đến lúc kết thúc.","en":"Count from the start time up to 17:00, then on to the finish."}}],
          {"vi":"Từ 16 giờ 40 phút đến 17 giờ là 20 phút, thêm 20 phút nữa là 40 phút (không phải 80 phút). Vậy Bước 1 sai.","en":"From 16:40 to 17:00 is 20 minutes, plus 20 more minutes makes 40 minutes (not 80). Thus Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Tính được 80 phút","en":"Step 1: Get 80 minutes"},{"vi":"B2: 80 : 4 = 20 phút","en":"Step 2: 80 : 4 = 20"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là Tính được 80 phút; B2 là 80 : 4 = 20 phút.","en":"A 2-step chart: Step 1 is Get 80 minutes; Step 2 is 80 : 4 = 20."}}),
        q("ck-cal-tt5", "m3-clock", 2,
          {"vi":"Từ ngày 29 tháng 9 đến hết ngày 3 tháng 10, mỗi ngày An bỏ vào ống heo 1 tờ 5 000 đồng. Cả đợt đó An tiết kiệm được bao nhiêu đồng?","en":"From 29 September through 3 October, An puts one 5 000 dong note into a piggy bank each day. How much does An save in total?"},
          {"vi":"25 000 đồng","en":"25 000 dong"},
          [{"vi":"30 000 đồng","en":"30 000 dong","loi":{"vi":"Cách này tính nhầm tháng 9 có 31 ngày nên đếm dư một ngày. Con hãy nhớ những tháng nào có 30 ngày rồi liệt kê từng ngày.","en":"This assumes September has 31 days and counts an extra day. Recall which months have 30 days and list each day."}},
            {"vi":"20 000 đồng","en":"20 000 dong","loi":{"vi":"Cách này đếm thiếu một ngày đầu hoặc ngày cuối. Con hãy viết rõ từng ngày từ 29 tháng 9 đến hết 3 tháng 10 rồi đếm lại.","en":"This misses either the first or the last day. Write out every date from 29 September through 3 October and recount."}},
            {"vi":"15 000 đồng","en":"15 000 dong","loi":{"vi":"Cách này chỉ tính số ngày trong tháng 10 mà quên các ngày cuối tháng 9. Con hãy đếm cả hai phần cuối tháng 9 và đầu tháng 10.","en":"This counts only the days in October and forgets late September. Count both the September days and the October days."}}],
          {"vi":"Tháng 9 có 30 ngày, nên đợt tiết kiệm gồm 5 ngày (29/9, 30/9, 1/10, 2/10, 3/10). Số tiền tiết kiệm là 5 000 × 5 = 25 000 đồng.","en":"September has 30 days, so there are 5 days (29/9, 30/9, 1/10, 2/10, 3/10). Total savings: 5 000 × 5 = 25 000 dong."}),
        q("ck-cal-tt6", "m3-clock", 0,
          {"vi":"Bảng ghi lịch mở bốn gian hàng sách từ cuối tháng 11 sang đầu tháng 12. Gian hàng nào mở đúng 5 ngày và có hơn 20 bạn tham gia?","en":"The table shows four book stalls open from late November into early December. Which stall is open for exactly 5 days and has more than 20 pupils?"},
          {"vi":"Gian B","en":"Stall B"},
          [{"vi":"Gian A","en":"Stall A","loi":{"vi":"Gian hàng này mở đủ số ngày nhưng số bạn tham gia chưa vượt mức đề bài yêu cầu. Con hãy kiểm tra lại cả hai điều kiện.","en":"This stall is open for the right number of days, but does not have enough pupils. Check both conditions together."}},
            {"vi":"Gian C","en":"Stall C","loi":{"vi":"Cách này quên đếm ngày bắt đầu mở gian hàng. Con hãy liệt kê đủ cả ngày mở đầu lẫn ngày cuối trên lịch tháng 11.","en":"This forgets to count the opening day. List every day from start to end on the November–December calendar."}},
            {"vi":"Gian D","en":"Stall D","loi":{"vi":"Cách này nghĩ tháng 11 có 31 ngày nên đếm thừa một ngày. Con hãy kiểm tra lại tháng 11 có bao nhiêu ngày.","en":"This assumes November has 31 days and adds an extra day. Check how many days November actually has."}}],
          {"vi":"Tháng 11 có 30 ngày. Gian B mở từ 27/11 đến 1/12 là đúng 5 ngày (27, 28, 29, 30/11 và 1/12) và có 24 bạn tham gia (hơn 20 bạn).","en":"November has 30 days. Stall B runs from 27/11 to 1/12, which is 5 days (27, 28, 29, 30 Nov and 1 Dec), with 24 pupils (more than 20)."},
          {"loai":"bang","cot":[{"vi":"Gian","en":"Stall"},{"vi":"Mở","en":"Start"},{"vi":"Hết","en":"End"},{"vi":"Số bạn","en":"Pupils"}],"hang":[["A","28/11","2/12","19"],["B","27/11","1/12","24"],["C","28/11","3/12","26"],["D","29/11","2/12","25"]],"alt":{"vi":"Bảng 4 gian: A 28/11–2/12 có 19 bạn; B 27/11–1/12 có 24 bạn; C 28/11–3/12 có 26 bạn; D 29/11–2/12 có 25 bạn.","en":"Table of 4 stalls: A 28/11–2/12 with 19 pupils; B 27/11–1/12 with 24; C 28/11–3/12 with 26; D 29/11–2/12 with 25."}}),
        q("dt-read-tt5", "m3-data-tables", 3,
          {"vi":"Bảng ghi giá đồ dùng học tập (đồng) ở hai quầy (giả sử). Bé Vy mua một hộp bút ở Quầy B và đưa hai tờ 20 000 đồng. Vy được trả lại bao nhiêu?","en":"The table shows stationery prices (VND) at two shops. Vy buys a pencil case at Shop B with two 20 000 dong notes. How much change does Vy receive?"},
          {"vi":"13 000 đồng","en":"13 000 dong"},
          [{"vi":"9 000 đồng","en":"9 000 dong","loi":{"vi":"Cách này đọc nhầm giá ở quầy kia. Con hãy dò lại đúng tên hàng và tên cột trước khi tính tiền thối.","en":"This reads the price from the other shop. Match both the row name and the column name before finding the change."}},
            {"vi":"27 000 đồng","en":"27 000 dong","loi":{"vi":"Số này mới là giá món đồ Vy mua, chưa phải tiền trả lại. Con hãy trừ giá đó khỏi số tiền đã đưa.","en":"This is only the price of the item Vy bought, not the change. Subtract the price from the money handed over."}},
            {"vi":"21 000 đồng","en":"21 000 dong","loi":{"vi":"Cách này đọc nhầm sang hàng món đồ khác. Con hãy nhìn kĩ tên món Vy mua rồi dò sang đúng cột.","en":"This reads from a different item's row. Check the item Vy bought and follow its row across."}}],
          {"vi":"Hai tờ 20 000 đồng là 40 000 đồng. Ở hàng Hộp bút, cột Quầy B ghi 27 000 đồng, nên tiền trả lại là 40 000 − 27 000 = 13 000 đồng.","en":"Two 20 000 dong notes make 40 000 dong. In the Case row and Shop B column, the price is 27 000 dong, so change is 40 000 − 27 000 = 13 000 dong."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Item"},{"vi":"Quầy A","en":"Shop A"},{"vi":"Quầy B","en":"Shop B"}],"hang":[[{"vi":"Bút sáp","en":"Crayons"},"17 000","19 000"],[{"vi":"Hộp bút","en":"Case"},"31 000","27 000"],[{"vi":"Balo nhỏ","en":"Bag"},"38 000","36 000"]],"alt":{"vi":"Bảng giá (đồng): Bút sáp A 17 000, B 19 000; Hộp bút A 31 000, B 27 000; Balo nhỏ A 38 000, B 36 000.","en":"Price table (VND): Crayons A 17 000, B 19 000; Case A 31 000, B 27 000; Bag A 38 000, B 36 000."}}),
        q("dt-read-tt6", "m3-data-tables", 1,
          {"vi":"Bảng ghi số hạc giấy ba tổ gấp trong hai buổi. Bạn Dũng nói số hạc buổi chiều của Tổ 3 gấp 3 lần buổi sáng của Tổ 3. Dũng nhầm ở đâu?","en":"The table shows paper cranes folded by three groups in two sessions. Dung says Group 3 folded 3 times as many in the afternoon as in the morning. What is Dung's mistake?"},
          {"vi":"Nhìn nhầm sang hàng tổ khác, Tổ 3 chỉ gấp 2 lần","en":"Read another group's row; Group 3 folded only 2 times as many"},
          [{"vi":"Dũng không nhầm, buổi chiều của cả ba tổ đều gấp 3 lần","en":"Dung is right; all three groups folded 3 times as many","loi":{"vi":"Không phải hàng nào trong bảng cũng có cùng số lần. Con hãy đọc riêng hai số ở đúng hàng Tổ 3 rồi chia thử.","en":"Not every row in the table has the same multiple. Read the two numbers on Group 3's row and divide them."}},
            {"vi":"Dũng nhầm phép chia, đáng ra Tổ 3 gấp 8 lần buổi sáng","en":"Dung divided wrongly; Group 3 folded 8 times as many","loi":{"vi":"Cách này dùng phép trừ thay vì phép chia khi tìm gấp mấy lần. Con hãy chia số lớn cho số bé ở đúng hàng Tổ 3.","en":"This subtracts instead of dividing to find how many times as many. Divide the larger number by the smaller on Group 3's row."}},
            {"vi":"Dũng đọc nhầm cột buổi sáng sang cột buổi chiều của Tổ 3","en":"Dung swapped Group 3's morning and afternoon columns","loi":{"vi":"Nếu đổi chỗ hai số của Tổ 3 thì cũng không ra kết quả gấp 3 lần. Con hãy kiểm tra lại hai số trên từng hàng của bảng.","en":"Swapping Group 3's two numbers would still not give 3 times. Check the pair of numbers on each row of the table."}}],
          {"vi":"Ở hàng Tổ 3, buổi sáng gấp 8 con, buổi chiều gấp 16 con, chỉ gấp 16 : 8 = 2 lần. Hai tổ trên mới gấp 3 lần, nên Dũng nhìn nhầm hàng.","en":"In Group 3's row, morning is 8 and afternoon is 16, which is 16 : 8 = 2 times. The other two groups are 3 times, so Dung read the wrong row."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Group"},{"vi":"Sáng","en":"AM"},{"vi":"Chiều","en":"PM"}],"hang":[[{"vi":"Tổ 1","en":"Group 1"},"6","18"],[{"vi":"Tổ 2","en":"Group 2"},"9","27"],[{"vi":"Tổ 3","en":"Group 3"},"8","16"]],"alt":{"vi":"Bảng số hạc giấy: Tổ 1 sáng 6 chiều 18; Tổ 2 sáng 9 chiều 27; Tổ 3 sáng 8 chiều 16.","en":"Table of paper cranes: Group 1 AM 6 PM 18; Group 2 AM 9 PM 27; Group 3 AM 8 PM 16."}}),
        q("dt-calc-tt5", "m3-data-tables", 1,
          {"vi":"Biểu đồ ghi số chậu hoa ba lớp trồng (giả sử). Cô giáo chọn 1/4 tổng số chậu hoa để trưng bày ở sảnh trường. Có bao nhiêu chậu hoa được chọn?","en":"The chart shows flower pots planted by three classes. The teacher picks 1/4 of the total pots for the school hall. How many pots are picked?"},
          {"vi":"9 chậu hoa","en":"9 flower pots"},
          [{"vi":"36 chậu hoa","en":"36 flower pots","loi":{"vi":"Số này là tổng số chậu hoa của cả ba lớp, chưa lấy một phần tư. Con hãy chia đều tổng này thành 4 phần bằng nhau.","en":"This is the total for all three classes, not one quarter. Split the total into 4 equal parts."}},
            {"vi":"4 chậu hoa","en":"4 flower pots","loi":{"vi":"Cách này mới lấy một phần tư của một lớp cao nhất thay vì cả ba lớp. Con hãy cộng cả ba cột trước khi chia.","en":"This takes one quarter of only the tallest bar instead of all three classes. Add all three bars before dividing."}},
            {"vi":"32 chậu hoa","en":"32 flower pots","loi":{"vi":"Cách này trừ đi 4 thay vì chia cho 4. Con hãy nhớ muốn tìm một phần tư của một số thì dùng phép tính nào.","en":"This subtracts 4 instead of dividing by 4. Recall which operation finds one quarter of a number."}}],
          {"vi":"Tổng số chậu hoa của cả ba lớp là 12 + 16 + 8 = 36 chậu. Số chậu hoa được chọn là 36 : 4 = 9 chậu hoa.","en":"The total number of pots is 12 + 16 + 8 = 36. One quarter of the total is 36 : 4 = 9 flower pots."},
          {"loai":"cot","donVi":{"vi":"chậu hoa","en":"flower pots"},"vach":4,"cot":[{"so":12,"nhan":{"vi":"Lớp 3A","en":"3A"}},{"so":16,"nhan":{"vi":"Lớp 3B","en":"3B"}},{"so":8,"nhan":{"vi":"Lớp 3C","en":"3C"}}],"alt":{"vi":"Biểu đồ cột số chậu hoa (mỗi vạch 4 chậu): Lớp 3A có 12 chậu, Lớp 3B có 16 chậu, Lớp 3C có 8 chậu.","en":"Bar chart of flower pots (each tick is 4): Class 3A has 12, Class 3B has 16, Class 3C has 8."}}),
        q("dt-calc-tt6", "m3-data-tables", 3,
          {"vi":"Biểu đồ tranh ghi số tấm thiệp lớp 3C bán được (mỗi hình là 2 tấm), mỗi tấm giá 5 000 đồng. Bạn Nga nói cả ba ngày lớp thu được 25 000 đồng. Nga nói đúng hay sai?","en":"The pictograph shows cards sold by Class 3C (each icon is 2 cards) at 5 000 dong each. Nga says the class earned 25 000 dong in total. Is Nga right or wrong?"},
          {"vi":"Sai, vì cả ba ngày bán được 9 tấm nên thu 45 000 đồng","en":"Wrong, as 9 cards were sold, earning 45 000 dong"},
          [{"vi":"Đúng, vì đếm trên biểu đồ thấy 5 hình nên thu 25 000 đồng","en":"Right, as 5 icons on the chart earn 25 000 dong","loi":{"vi":"Cách này quên mỗi hình đại diện cho 2 tấm thiệp và đếm nhầm nửa hình thành cả hình. Con hãy đổi từng hàng sang số tấm thật trước.","en":"This forgets each icon equals 2 cards and counts a half icon as a whole. Convert each row into actual cards first."}},
            {"vi":"Sai, vì cả ba ngày bán được 8 tấm nên thu 40 000 đồng","en":"Wrong, as 8 cards were sold, earning 40 000 dong","loi":{"vi":"Cách này bỏ sót nửa hình ở một hàng. Con hãy nhớ nửa của 2 tấm thiệp là mấy tấm rồi cộng lại cả ba ngày.","en":"This leaves out the half icon on one row. Recall how many cards half of a 2-card icon stands for, then add all three days."}},
            {"vi":"Sai, vì có nửa hình nên không tính được số tiền chính xác","en":"Wrong, as a half icon means the exact total cannot be found","loi":{"vi":"Khi mỗi hình là 2 tấm thì nửa hình là một số nguyên rõ ràng. Con hãy tìm giá trị nửa hình rồi tính tiếp.","en":"When each icon is 2 cards, half an icon is a clear whole number. Find its value and calculate again."}}],
          {"vi":"Số thiệp bán được là 4 + 3 + 2 = 9 tấm. Số tiền thu được là 9 × 5 000 = 45 000 đồng, nên Nga nói sai.","en":"Cards sold: 4 + 3 + 2 = 9 cards. Money earned: 9 × 5 000 = 45 000 dong, so Nga is wrong."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"tấm thiệp","en":"cards"},"hang":[{"soHinh":2,"nhan":{"vi":"Thứ Năm","en":"Thu"}},{"soHinh":1.5,"nhan":{"vi":"Thứ Sáu","en":"Fri"}},{"soHinh":1,"nhan":{"vi":"Thứ Bảy","en":"Sat"}}],"alt":{"vi":"Biểu đồ tranh số tấm thiệp (mỗi hình là 2 tấm): Thứ Năm có 2 hình, Thứ Sáu có 1 hình rưỡi, Thứ Bảy có 1 hình.","en":"Pictograph of cards sold (each icon is 2 cards): Thu has 2 icons, Fri has 1.5 icons, Sat has 1 icon."}})
      ]
    },
    {
      id: "toan3-kh-do-chu-vi", title: {"vi":"Toán 3 · Ghép hai bài: đo lường, chu vi và diện tích","en":"Maths 3 · Two lessons in one: measuring, perimeter and area"}, goal: GOAL,
      levels: [
        lv("ms-convert", "Đổi đơn vị đo", "Converting units"),
        lv("ms-unit", "Chọn đơn vị, đọc dụng cụ đo", "Choosing units, reading tools"),
        lv("pa-peri", "Chu vi hình chữ nhật, hình vuông", "Perimeter of rectangles and squares"),
        lv("pa-area", "Diện tích hình chữ nhật", "Area of a rectangle"),
        lv("pa-which", "Khi nào tính chu vi, khi nào tính diện tích", "When to find the perimeter and when the area")
      ],
      questions: [
        q("ms-convert-tt5", "m3-measure", 0,
          {"vi":"Một túi bột nặng 1 kg. Mẹ lấy 1/4 túi bột đó để làm bánh. Mẹ đã lấy bao nhiêu gam bột?","en":"A bag of flour weighs 1 kg. Mum uses 1/4 of the bag to bake a cake. How many grams of flour does Mum use?"},
          {"vi":"250 g","en":"250 g"},
          [{"vi":"25 g","en":"25 g","loi":{"vi":"Cách này đổi nhầm 1 kg sang gam bị thiếu một chữ số 0. Con hãy nhớ lại 1 kg bằng bao nhiêu gam rồi chia lại cho 4.","en":"This converts 1 kg to grams with a missing zero. Recall how many grams make 1 kg and divide by 4 again."}},
            {"vi":"750 g","en":"750 g","loi":{"vi":"Số này là lượng bột còn lại trong túi sau khi mẹ lấy ra. Con hãy đọc kĩ xem đề bài hỏi phần đã lấy hay phần còn lại.","en":"This is the flour left in the bag. Read carefully whether the question asks for the amount used or the amount left."}},
            {"vi":"400 g","en":"400 g","loi":{"vi":"Cách này nhẩm chưa đúng phép chia đều thành 4 phần. Con thử nhân ngược số này với 4 xem có vừa đúng 1 kg không.","en":"This miscalculates splitting into 4 equal parts. Try multiplying this number back by 4 to see if it equals 1 kg."}}],
          {"vi":"Đổi 1 kg = 1 000 g. Lượng bột mẹ lấy là 1 000 : 4 = 250 g.","en":"Convert 1 kg = 1 000 g. Mum uses 1 000 : 4 = 250 g of flour."}),
        q("ms-convert-tt6", "m3-measure", 2,
          {"vi":"Một thanh gỗ dài 3 cm 5 mm. Một đoạn dây dài gấp 2 lần thanh gỗ đó. Bạn Mai tính độ dài đoạn dây theo sơ đồ sau. Bước nào sai?","en":"A wooden stick is 3 cm 5 mm long. A rope is twice as long as the stick. Mai calculates the rope's length using this chart. Which step is wrong?"},
          {"vi":"Không có bước nào sai","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con hãy thử đổi 3 cm sang mi-li-mét rồi cộng thêm phần lẻ xem có khớp với bước đầu không.","en":"Try converting 3 cm to millimetres and adding the extra millimetres to check the first step."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Con hãy thử cộng hai thanh gỗ giống nhau lại xem tổng độ dài có khớp với phép nhân ở bước sau không.","en":"Try adding two identical sticks together to see if the total matches the multiplication in the second step."}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Con hãy kiểm tra thật kĩ từng bước một: đổi sang cùng một đơn vị trước, rồi gấp lên 2 lần bằng phép nhân.","en":"Check each step carefully one by one: convert to a single unit first, then double it by multiplying."}}],
          {"vi":"Đổi 3 cm 5 mm = 35 mm là đúng, và gấp 2 lần là 35 × 2 = 70 mm cũng đúng. Vậy không có bước nào sai.","en":"Converting 3 cm 5 mm = 35 mm is right, and doubling gives 35 × 2 = 70 mm. Therefore no step is wrong."},
          {"loai":"day","o":[{"vi":"B1: Đổi thành 35 mm","en":"Step 1: Convert to 35 mm"},{"vi":"B2: 35 × 2 = 70 mm","en":"Step 2: 35 × 2 = 70"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là Đổi thành 35 mm; B2 là 35 × 2 = 70 mm.","en":"A 2-step chart: Step 1 is Convert to 35 mm; Step 2 is 35 × 2 = 70."}}),
        q("ms-unit-tt5", "m3-measure", 2,
          {"vi":"Cục tẩy đặt trên thước đo như hình. Chiếc bút chì dài 15 cm. Hỏi chiếc bút chì dài gấp mấy lần cục tẩy?","en":"An eraser is placed along a ruler as shown. A pencil is 15 cm long. How many times as long as the eraser is the pencil?"},
          {"vi":"5 lần","en":"5 times"},
          [{"vi":"3 lần","en":"3 times","loi":{"vi":"Cách này đọc luôn vạch cuối của cục tẩy mà quên trừ vạch đầu. Con hãy đếm số khoảng 1 cm thật sự của cục tẩy.","en":"This reads the end mark without subtracting the start mark. Count the actual 1 cm gaps along the eraser."}},
            {"vi":"12 lần","en":"12 times","loi":{"vi":"Cách này dùng phép trừ thay vì phép chia khi so sánh gấp mấy lần. Con hãy nhớ phép tính tìm số lớn gấp mấy lần số bé.","en":"This subtracts instead of dividing when finding how many times as long. Recall the operation for comparing by times."}},
            {"vi":"10 lần","en":"10 times","loi":{"vi":"Cách này đọc nhầm độ dài cục tẩy và dùng phép trừ. Con hãy đo lại từ vạch đầu đến vạch cuối rồi chia.","en":"This misreads the eraser's length and subtracts. Remeasure from start mark to end mark, then divide."}}],
          {"vi":"Cục tẩy đặt từ vạch 2 cm đến vạch 5 cm nên dài 5 − 2 = 3 cm. Chiếc bút chì dài gấp cục tẩy số lần là 15 : 3 = 5 lần.","en":"The eraser runs from 2 cm to 5 cm, so it is 5 − 2 = 3 cm long. The pencil is 15 : 3 = 5 times as long."},
          {"loai":"thuoc","dai":10,"tu":2,"den":5,"nhan":{"vi":"Cục tẩy","en":"Eraser"},"alt":{"vi":"Thước đo xăng-ti-mét dài 10 cm, cục tẩy đặt từ vạch 2 cm đến vạch 5 cm.","en":"A 10 cm ruler with an eraser placed from the 2 cm mark to the 5 cm mark."}}),
        q("ms-unit-tt6", "m3-measure", 0,
          {"vi":"An có 1 tờ 20 000 đồng. Bảng ghi số đo và giá bốn chai nước ép cầm tay (có hai chai ghi sai đơn vị). An đủ tiền mua chai nào có đơn vị hợp lí?","en":"An has one 20 000 dong note. The table shows four handheld juice bottles, two with wrong units. Which bottle has a sensible unit and fits An's budget?"},
          {"vi":"Chai A","en":"Bottle A"},
          [{"vi":"Chai B","en":"Bottle B","loi":{"vi":"Chai này vừa tiền nhưng lượng nước ghi bằng đơn vị quá lớn so với chai cầm tay. Con hãy so với chai 1 lít quen thuộc.","en":"This bottle fits the budget, but the unit gives a huge volume for a handheld bottle. Compare it with a familiar 1-litre bottle."}},
            {"vi":"Chai C","en":"Bottle C","loi":{"vi":"Chai này ghi đơn vị hợp lí nhưng giá lại nhiều hơn tờ tiền An đang có. Con hãy so sánh giá với số tiền trong tay An.","en":"This bottle has a sensible unit, but costs more than An's note. Compare the price with the money An has."}},
            {"vi":"Chai D","en":"Bottle D","loi":{"vi":"Chai này vừa tiền nhưng lượng nước chỉ bằng vài giọt, không hợp với một chai nước ép. Một thìa thuốc ho nhỏ đã khoảng vài mi-li-lít.","en":"This bottle fits the budget, but its volume is only a few drops. Even a small medicine spoon holds several millilitres."}}],
          {"vi":"Chai nước ép cầm tay có đơn vị hợp lí là Chai A (250 ml) và Chai C (500 ml). Với 20 000 đồng, An chỉ đủ mua Chai A giá 12 000 đồng.","en":"Handheld juice bottles with sensible units are Bottle A (250 ml) and Bottle C (500 ml). With 20 000 dong, An can only afford Bottle A at 12 000 dong."},
          {"loai":"bang","cot":[{"vi":"Chai","en":"Bottle"},{"vi":"Lượng","en":"Volume"},{"vi":"Giá (đ)","en":"Price"}],"hang":[["A","250 ml","12 000"],["B","50 l","15 000"],["C","500 ml","22 000"],["D","2 ml","10 000"]],"alt":{"vi":"Bảng bốn chai nước ép: A 250 ml giá 12 000; B 50 l giá 15 000; C 500 ml giá 22 000; D 2 ml giá 10 000.","en":"Table of four juice bottles: A 250 ml for 12 000; B 50 l for 15 000; C 500 ml for 22 000; D 2 ml for 10 000."}}),
        q("pa-peri-tt5", "m3-perimeter-area", 3,
          {"vi":"Một khung ảnh hình chữ nhật dài 8 cm và rộng 40 mm. Cần ít nhất bao nhiêu mi-li-mét dây ruy băng để viền kín quanh mép khung ảnh?","en":"A rectangular picture frame is 8 cm long and 40 mm wide. At least how many millimetres of ribbon are needed to edge all around the frame?"},
          {"vi":"240 mm","en":"240 mm"},
          [{"vi":"120 mm","en":"120 mm","loi":{"vi":"Cách này mới cộng một cạnh dài và một cạnh rộng. Con hãy nhớ hình chữ nhật có đủ bốn cạnh quanh mép.","en":"This adds only one length and one width. Remember that a rectangle has four sides all around."}},
            {"vi":"96 mm","en":"96 mm","loi":{"vi":"Cách này cộng thẳng hai số đo khi chưa đổi về cùng một đơn vị. Con hãy đổi chiều dài sang mi-li-mét trước rồi mới tính.","en":"This adds the two numbers before converting to the same unit. Convert the length to millimetres first, then find the perimeter."}},
            {"vi":"24 mm","en":"24 mm","loi":{"vi":"Cách này tính chu vi theo xăng-ti-mét nhưng lại giữ nguyên số đó khi ghi mi-li-mét. Con hãy đổi kết quả sang đúng đơn vị.","en":"This finds the perimeter in centimetres but keeps the same number for millimetres. Convert the result to the unit asked."}}],
          {"vi":"Đổi 8 cm = 80 mm. Chu vi khung ảnh là (80 + 40) × 2 = 240 mm.","en":"Convert 8 cm = 80 mm. The perimeter of the frame is (80 + 40) × 2 = 240 mm."}),
        q("pa-peri-tt6", "m3-perimeter-area", 1,
          {"vi":"Cô giáo có 2 tờ 20 000 đồng và 1 tờ 5 000 đồng. Cô cần mua một tấm bảng hình chữ nhật có chu vi ít nhất 20 dm và không vượt quá số tiền đang có. Cô chọn tấm nào?","en":"A teacher has two 20 000 dong notes and one 5 000 dong note. She needs a rectangular board with perimeter at least 20 dm that she can afford. Which board should she pick?"},
          {"vi":"Tấm B","en":"Board B"},
          [{"vi":"Tấm A","en":"Board A","loi":{"vi":"Tấm này vừa túi tiền nhưng chu vi chưa đạt mức cô giáo cần. Con hãy tính lại tổng bốn cạnh của tấm này.","en":"This board is affordable, but its perimeter is below what the teacher needs. Recalculate the total of all four sides."}},
            {"vi":"Tấm C","en":"Board C","loi":{"vi":"Tấm này đủ chu vi nhưng giá lại vượt quá số tiền cô giáo đang có. Con hãy cộng lại tổng giá trị các tờ tiền cô mang theo.","en":"This board meets the perimeter, but costs more than the teacher has. Add up the total value of the teacher's notes again."}},
            {"vi":"Tấm D","en":"Board D","loi":{"vi":"Tấm này vừa đúng số tiền cô có nhưng chu vi chưa đủ yêu cầu. Con hãy tính lại chu vi rồi so với mức cần tìm.","en":"This board matches the teacher's money, but its perimeter is too small. Recalculate the perimeter and compare with the requirement."}}],
          {"vi":"Cô giáo có 20 000 × 2 + 5 000 = 45 000 đồng. Tấm B có chu vi (7 + 4) × 2 = 22 dm và giá 42 000 đồng nên thoả mãn cả hai điều kiện.","en":"The teacher has 20 000 × 2 + 5 000 = 45 000 dong. Board B has perimeter (7 + 4) × 2 = 22 dm and costs 42 000 dong, meeting both conditions."},
          {"loai":"bang","cot":[{"vi":"Tấm","en":"Board"},{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"},{"vi":"Giá (đ)","en":"Cost"}],"hang":[["A","6 dm","3 dm","38 000"],["B","7 dm","4 dm","42 000"],["C","8 dm","4 dm","48 000"],["D","5 dm","4 dm","45 000"]],"alt":{"vi":"Bảng 4 tấm: A 6×3 dm giá 38 000; B 7×4 dm giá 42 000; C 8×4 dm giá 48 000; D 5×4 dm giá 45 000.","en":"Table of 4 boards: A 6×3 dm for 38 000; B 7×4 dm for 42 000; C 8×4 dm for 48 000; D 5×4 dm for 45 000."}}),
        q("pa-area-tt5", "m3-perimeter-area", 1,
          {"vi":"Hình vẽ là một mảnh giấy màu hình chữ nhật trên lưới ô vuông 1 cm². Bé Mai tô vàng 1/3 diện tích mảnh giấy đó. Phần tô vàng có diện tích bao nhiêu?","en":"The grid shows a rectangular sheet of paper on 1 cm² squares. Mai colours 1/3 of its area yellow. What is the area of the yellow part?"},
          {"vi":"8 cm²","en":"8 cm²"},
          [{"vi":"24 cm²","en":"24 cm²","loi":{"vi":"Số này là diện tích cả mảnh giấy chứ chưa lấy một phần ba. Con hãy chia đều số ô vuông thành 3 phần bằng nhau.","en":"This is the area of the whole sheet, not one third of it. Divide the total squares into 3 equal parts."}},
            {"vi":"21 cm²","en":"21 cm²","loi":{"vi":"Cách này trừ đi 3 ô thay vì chia thành 3 phần bằng nhau. Con thử khoanh mảnh giấy thành 3 nhóm bằng nhau rồi đếm một nhóm.","en":"This subtracts 3 squares instead of splitting into 3 equal parts. Try grouping the sheet into 3 equal sections and counting one."}},
            {"vi":"16 cm²","en":"16 cm²","loi":{"vi":"Số này là diện tích phần chưa tô màu. Con hãy đọc kĩ xem đề bài hỏi phần đã tô vàng hay phần còn lại.","en":"This is the area of the uncoloured part. Read carefully whether the question asks for the yellow part or the rest."}}],
          {"vi":"Mảnh giấy dài 6 cm, rộng 4 cm nên có diện tích 6 × 4 = 24 cm². Phần tô vàng chiếm 1/3 diện tích là 24 : 3 = 8 cm².","en":"The sheet is 6 cm by 4 cm, so its area is 6 × 4 = 24 cm². One third of it is 24 : 3 = 8 cm²."},
          {"loai":"luoi","dong":["######","######","######","######"],"alt":{"vi":"Lưới ô vuông 1 cm² gồm 4 hàng, mỗi hàng 6 ô vuông tô đậm tạo thành hình chữ nhật.","en":"A 1 cm² grid with 4 rows of 6 shaded squares forming a rectangle."}}),
        q("pa-area-tt6", "m3-perimeter-area", 3,
          {"vi":"Tấm thẻ nhỏ đặt trên lưới ô vuông 1 cm² như hình. Tấm thẻ lớn dài 9 cm, rộng 2 cm. Bạn An nói diện tích tấm thẻ lớn gấp 3 lần diện tích tấm thẻ nhỏ. An nói đúng hay sai?","en":"A small card is shown on a 1 cm² grid. A large card is 9 cm long and 2 cm wide. An says the large card's area is 3 times the small card's area. Is An right or wrong?"},
          {"vi":"Đúng, vì 18 cm² gấp 3 lần 6 cm²","en":"Right, as 18 cm² is 3 times 6 cm²"},
          [{"vi":"Sai, vì diện tích tấm lớn gấp 6 lần tấm nhỏ","en":"Wrong, as the large area is 6 times the small area","loi":{"vi":"Cách này chia cho chiều dài tấm nhỏ thay vì chia cho diện tích tấm nhỏ. Con hãy tính diện tích từng tấm rồi so sánh.","en":"This divides by one side instead of the small card's area. Find both areas first, then compare them."}},
            {"vi":"Sai, vì tấm lớn chỉ gấp 2 lần tấm nhỏ","en":"Wrong, as the large card is only twice as big","loi":{"vi":"Thử cắt giấy theo tấm thẻ nhỏ rồi xếp kín tấm thẻ lớn xem cần mấy tấm.","en":"Cut paper copies of the small card and cover the large one. How many do you need?"}},
            {"vi":"Sai, vì diện tích hai tấm hơn nhau 12 cm²","en":"Wrong, as the two areas differ by 12 cm²","loi":{"vi":"Hơn nhau một số ô không làm câu so sánh gấp mấy lần bị sai. Con hãy dùng phép chia hai diện tích để kiểm tra.","en":"Having a difference in squares does not make a 'times as big' claim wrong. Use division on the two areas to test An's claim."}}],
          {"vi":"Tấm thẻ nhỏ có diện tích 3 × 2 = 6 cm², tấm thẻ lớn có diện tích 9 × 2 = 18 cm². Ta có 18 : 6 = 3 lần, vậy An nói đúng.","en":"The small card has area 3 × 2 = 6 cm² and the large card has area 9 × 2 = 18 cm². Since 18 : 6 = 3, An is right."},
          {"loai":"luoi","dong":["###","###"],"alt":{"vi":"Lưới ô vuông 1 cm² gồm 2 hàng, mỗi hàng 3 ô vuông tô đậm biểu thị tấm thẻ nhỏ.","en":"A 1 cm² grid with 2 rows of 3 shaded squares representing the small card."}}),
        q("pa-which-tt5", "m3-perimeter-area", 0,
          {"vi":"Một tấm thảm hình chữ nhật dài 9 m, chiều rộng giảm đi 3 lần so với chiều dài. Cần ít nhất bao nhiêu mét dây viền để may kín quanh mép tấm thảm?","en":"A rectangular rug is 9 m long, and its width is one third of its length. At least how many metres of edging tape are needed all around the rug?"},
          {"vi":"24 m","en":"24 m"},
          [{"vi":"27 m","en":"27 m","loi":{"vi":"Cách này tính diện tích bề mặt thay vì độ dài đường viền quanh mép. Con hãy xem việc may viền quanh mép cần chu vi hay diện tích.","en":"This calculates the surface area instead of the border length. Check whether edging around a rug needs perimeter or area."}},
            {"vi":"12 m","en":"12 m","loi":{"vi":"Cách này mới cộng chiều dài với chiều rộng một lần. Con hãy vẽ hình chữ nhật ra và đếm đủ cả bốn cạnh cần may viền.","en":"This adds the length and width only once. Sketch the rectangle and count all four edges to be taped."}},
            {"vi":"30 m","en":"30 m","loi":{"vi":"Cách này nhầm giảm đi 3 lần thành trừ đi 3 m. Con hãy nhớ chữ 'lần' đi với phép tính nào trước khi tính đường viền.","en":"This subtracts 3 m to get the width. Recall how to find one third of a length before finding the border."}}],
          {"vi":"Chiều rộng tấm thảm là 9 : 3 = 3 m. May viền quanh mép là tính chu vi: (9 + 3) × 2 = 24 m.","en":"The rug's width is 9 : 3 = 3 m. Edging around the border means finding the perimeter: (9 + 3) × 2 = 24 m."}),
        q("pa-which-tt6", "m3-perimeter-area", 2,
          {"vi":"Bạn Đức muốn dán giấy màu phủ kín một tấm thẻ hình chữ nhật dài 6 cm, rộng 40 mm. Để tìm số xăng-ti-mét vuông giấy cần dùng, bạn ấy làm theo sơ đồ sau. Bước nào sai?","en":"Duc wants to cover a rectangular card 6 cm long and 40 mm wide with coloured paper. To find the square centimetres needed, Duc follows this chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử nhìn 40 mm trên thước xem ứng với mấy xăng-ti-mét.","en":"Look at 40 mm on a ruler. How many centimetres is that?"}},
            {"vi":"Cả hai bước đều sai","en":"Both steps are wrong","loi":{"vi":"Thử kiểm tra riêng từng bước: đổi đơn vị trước, chọn phép tính sau.","en":"Check each step on its own: the units first, then the operation."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Thử vẽ tấm thẻ rồi tô phần giấy phủ lên. Phần tô ấy là đường viền hay mặt thẻ?","en":"Draw the card and shade the part the paper covers. Is it the border or the surface?"}}],
          {"vi":"Bước 1 đổi 40 mm = 4 cm là đúng. Phủ kín mặt bảng phải tính diện tích (6 × 4 = 24 cm²), còn Bước 2 lại tính chu vi nên Bước 2 sai.","en":"Step 1 correctly converts 40 mm = 4 cm. Covering the board needs area (6 × 4 = 24 cm²), but Step 2 finds perimeter, so Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"B1: 40 mm = 4 cm","en":"Step 1: 40 mm = 4 cm"},{"vi":"B2: (6 + 4) × 2","en":"Step 2: (6 + 4) × 2"}],"alt":{"vi":"Sơ đồ 2 bước: B1 là 40 mm = 4 cm; B2 là (6 + 4) × 2.","en":"A 2-step chart: Step 1 is 40 mm = 4 cm; Step 2 is (6 + 4) × 2."}})
      ]
    },
    {
      id: "toan3-kh-mot-phan", title: {"vi":"Toán 3 · Ghép hai bài: một phần mấy","en":"Maths 3 · Two lessons in one: unit fractions"}, goal: GOAL,
      levels: [
        lv("fr-equal", "Một phần mấy: các phần phải bằng nhau", "Unit fractions: the parts must be equal"),
        lv("fr-compare", "So sánh một phần hai, một phần ba, một phần tư", "Comparing a half, a third and a quarter"),
        lv("fr-of", "Tìm một phần mấy của một số", "Finding a fraction of a number")
      ],
      questions: [
        q("fr-equal-tt5", "m3-fractions", 2,
          {"vi":"Một tấm bìa hình chữ nhật được chia thành 4 phần bằng nhau. Hình vẽ là diện tích một phần trên lưới ô vuông 1 cm². Cả tấm bìa có diện tích bao nhiêu?","en":"A rectangular card is cut into 4 equal parts. The grid shows the area of one part on 1 cm² squares. What is the area of the whole card?"},
          {"vi":"32 cm²","en":"32 cm²"},
          [{"vi":"8 cm²","en":"8 cm²","loi":{"vi":"Số này mới là diện tích một phần nhỏ trên lưới. Con hãy nghĩ xem cả tấm bìa gồm mấy phần bằng nhau.","en":"This is only the area of one small part on the grid. Think how many equal parts make the whole card."}},
            {"vi":"12 cm²","en":"12 cm²","loi":{"vi":"Cách này cộng thêm số phần thay vì gấp đủ 4 phần bằng nhau. Con thử ghép 4 hình giống nhau lại rồi đếm số ô.","en":"This adds the number of parts instead of combining 4 equal parts. Try putting 4 identical parts together and counting the squares."}},
            {"vi":"48 cm²","en":"48 cm²","loi":{"vi":"Cách này tính đường viền quanh một phần thay vì đếm số ô vuông bên trong. Con hãy đếm số ô phủ kín một phần trước.","en":"This uses the border length of one part instead of the squares inside. Count the unit squares covering one part first."}}],
          {"vi":"Một phần trên lưới dài 4 cm, rộng 2 cm nên có diện tích 4 × 2 = 8 cm². Vì 4 phần bằng nhau, diện tích cả tấm bìa là 8 × 4 = 32 cm².","en":"One part on the grid is 4 cm by 2 cm, so its area is 4 × 2 = 8 cm². With 4 equal parts, the whole card has area 8 × 4 = 32 cm²."},
          {"loai":"luoi","dong":["####","####"],"alt":{"vi":"Lưới ô vuông 1 cm² gồm 2 hàng, mỗi hàng 4 ô vuông tô đậm tạo thành một hình chữ nhật.","en":"A 1 cm² grid with 2 rows of 4 shaded squares forming a rectangle."}}),
        q("fr-equal-tt6", "m3-fractions", 0,
          {"vi":"Sợi dây dài 10 cm được cắt thành hai đoạn: một đoạn dài 5 cm và một đoạn dài 50 mm. Bạn Lan nói không đoạn nào là 1/2 sợi dây vì hai số khác nhau. Bạn Lan nói đúng hay sai?","en":"A 10 cm string is cut into two pieces: 5 cm and 50 mm. Lan says neither piece is 1/2 of the string because the numbers differ. Is Lan right or wrong?"},
          {"vi":"Sai, vì 50 mm bằng 5 cm nên mỗi đoạn đúng là 1/2","en":"Wrong, as 50 mm equals 5 cm so each piece is 1/2"},
          [{"vi":"Đúng, vì 50 lớn hơn 5 nên hai đoạn không bằng nhau","en":"Right, as 50 is greater than 5 so the pieces differ","loi":{"vi":"Cách này so hai con số khi chưa cùng đơn vị đo. Con hãy đổi hai đoạn về cùng đơn vị rồi so lại.","en":"This compares the bare numbers without matching units. Convert both lengths to the same unit first and compare again."}},
            {"vi":"Đúng, vì ghi khác đơn vị thì không gọi tên được một phần mấy","en":"Right, as lengths in different units cannot be named as fractions","loi":{"vi":"Cách này chỉ nhìn tên đơn vị mà quên kiểm tra độ dài thật. Con thử đặt hai đoạn lên cùng một thước đo xem sao.","en":"This looks only at the unit names without checking actual lengths. Picture both pieces on the same ruler to compare."}},
            {"vi":"Sai, vì hễ cắt dây làm hai đoạn là mỗi đoạn luôn là 1/2","en":"Wrong, as cutting any string into two pieces always gives 1/2","loi":{"vi":"Cách này bỏ qua điều kiện các phần phải bằng nhau. Con hãy nhớ lại hai đoạn dài ngắn khác nhau có gọi là một phần hai không.","en":"This ignores the rule that parts must be equal. Recall whether two unequal pieces can be called one half."}}],
          {"vi":"Đổi 5 cm = 50 mm (hoặc 50 mm = 5 cm), nên hai đoạn dây dài bằng nhau. Chia thành 2 phần bằng nhau thì mỗi đoạn là 1/2 sợi dây, vậy Lan nói sai.","en":"Converting gives 5 cm = 50 mm (or 50 mm = 5 cm), so the two pieces are equal. Two equal parts mean each is 1/2 of the string, so Lan is wrong."}),
        q("fr-compare-tt5", "m3-fractions", 3,
          {"vi":"Hai chai nước giống hệt nhau, mỗi chai chứa 1 lít nước. An uống 1/2 chai, Bình uống 1/5 chai. Bạn uống ít hơn đã uống bao nhiêu mi-li-lít nước?","en":"Two identical bottles each hold 1 litre of water. An drinks 1/2 of a bottle and Binh drinks 1/5. How many millilitres did the one who drank less have?"},
          {"vi":"200 ml","en":"200 ml"},
          [{"vi":"500 ml","en":"500 ml","loi":{"vi":"Cách này tính phần của bạn uống nhiều hơn. Con hãy so lại xem chia 2 phần hay 5 phần thì mỗi phần ít hơn.","en":"This finds the amount for the one who drank more. Compare whether splitting into 2 parts or 5 parts gives a smaller share."}},
            {"vi":"20 ml","en":"20 ml","loi":{"vi":"Cách này đổi nhầm 1 lít sang mi-li-lít bị thiếu một chữ số 0. Con hãy nhớ lại 1 lít bằng bao nhiêu mi-li-lít.","en":"This converts 1 litre to millilitres with one zero missing. Recall how many millilitres make 1 litre and try again."}},
            {"vi":"5 ml","en":"5 ml","loi":{"vi":"Số này lấy luôn số phần chia làm số mi-li-lít. Con hãy đổi lượng nước trong cả chai sang mi-li-lít trước khi chia đều.","en":"This takes the number of parts directly as millilitres. Convert the whole bottle into millilitres before sharing it equally."}}],
          {"vi":"Cùng một chai nước, 1/5 ít hơn 1/2 nên Bình uống ít hơn. Đổi 1 lít = 1 000 ml, lượng nước Bình uống là 1 000 : 5 = 200 ml.","en":"For the same bottle, 1/5 is less than 1/2, so Binh drank less. Since 1 litre = 1 000 ml, Binh drank 1 000 : 5 = 200 ml."}),
        q("fr-compare-tt6", "m3-fractions", 1,
          {"vi":"Bốn bạn cùng mua bốn chiếc bánh cỡ bằng nhau. Bảng ghi phần bánh mỗi bạn nhận và số tiền đã góp (đồng). Bạn nào nhận phần bánh lớn hơn 1/4 và góp ít nhất 10 000 đồng?","en":"Four friends buy four same-sized cakes. The table shows each friend's cake share and money paid (VND). Who gets more than 1/4 of a cake and pays at least 10 000 dong?"},
          {"vi":"Bạn Chi","en":"Chi"},
          [{"vi":"Bạn An","en":"An","loi":{"vi":"Bạn này đạt điều kiện phần bánh nhưng chưa đạt điều kiện tiền góp. Con hãy kiểm tra đủ cả hai điều kiện cùng hàng.","en":"This friend meets the cake-share condition but not the payment condition. Check both conditions on the same row."}},
            {"vi":"Bạn Bình","en":"Binh","loi":{"vi":"Bạn này góp đủ tiền nhưng phần bánh chưa lớn hơn mức đề bài yêu cầu. Con hãy kiểm tra xem phần bánh có lớn hơn không.","en":"This friend pays enough, but the cake share is not larger than required. Check whether the share is strictly greater."}},
            {"vi":"Bạn Dũng","en":"Dung","loi":{"vi":"Cách này nghĩ số dưới gạch lớn hơn thì phần bánh to hơn. Con hãy nhớ chia càng nhiều phần thì mỗi phần bé đi hay to lên.","en":"This assumes a larger bottom number means a bigger share. Recall whether cutting into more parts makes each piece bigger or smaller."}}],
          {"vi":"Phần bánh lớn hơn 1/4 là 1/2 (An) và 1/3 (Chi). Trong hai bạn đó, chỉ Chi góp 10 000 đồng (đạt ít nhất 10 000 đồng), còn An chỉ góp 8 000 đồng.","en":"Shares larger than 1/4 are 1/2 (An) and 1/3 (Chi). Between them, only Chi pays at least 10 000 dong (10 000 dong), while An pays 8 000 dong."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Phần bánh","en":"Cake part"},{"vi":"Góp (đ)","en":"Paid (d)"}],"hang":[["An","1/2","8 000"],["Bình","1/4","12 000"],["Chi","1/3","10 000"],["Dũng","1/5","15 000"]],"alt":{"vi":"Bảng 3 cột gồm 4 bạn: An 1/2 góp 8 000 đ; Bình 1/4 góp 12 000 đ; Chi 1/3 góp 10 000 đ; Dũng 1/5 góp 15 000 đ.","en":"A 3-column table: An 1/2 paid 8 000; Binh 1/4 paid 12 000; Chi 1/3 paid 10 000; Dung 1/5 paid 15 000."}}),
        q("fr-of-tt5", "m3-fractions", 1,
          {"vi":"Một hộp màu giá 36 000 đồng. Bé góp 1/4 giá hộp màu, anh trả phần còn lại. Bé đưa cô bán hàng 1 tờ 20 000 đồng cho phần của mình thì được trả lại bao nhiêu?","en":"A paint set costs 36 000 dong. A child pays 1/4 of the price and an older brother pays the rest. If the child hands over a 20 000 dong note, what is the change?"},
          {"vi":"11 000 đồng","en":"11 000 dong"},
          [{"vi":"9 000 đồng","en":"9 000 dong","loi":{"vi":"Số này mới là phần tiền bé góp, chưa phải tiền trả lại. Con hãy làm thêm bước tính tiền thối từ tờ tiền đưa.","en":"This is only the child's share, not the change. Complete the step to find the change from the note handed over."}},
            {"vi":"16 000 đồng","en":"16 000 dong","loi":{"vi":"Cách này trừ số phần thay vì tìm một phần tư giá hộp màu trước. Con hãy chia đều giá hộp màu thành 4 phần trước.","en":"This subtracts the number of parts instead of finding one quarter first. Split the price into 4 equal parts first."}},
            {"vi":"29 000 đồng","en":"29 000 dong","loi":{"vi":"Cách này cộng giá vào tiền đưa nên tiền thối lớn hơn tờ tiền đưa. Tiền trả lại phải ít hơn tờ tiền đưa ra.","en":"This adds the cost to the note paid, making the change larger than the note. Change must be less than the note paid."}}],
          {"vi":"Phần tiền bé góp là 36 000 : 4 = 9 000 đồng. Đưa tờ 20 000 đồng thì tiền trả lại là 20 000 − 9 000 = 11 000 đồng.","en":"The child's share is 36 000 : 4 = 9 000 dong. Handing over 20 000 dong gives change of 20 000 − 9 000 = 11 000 dong."}),
        q("fr-of-tt6", "m3-fractions", 3,
          {"vi":"Sổ kiểm đếm ghi số sách quyên góp gồm 3 bó vạch (mỗi bó 5 vạch) và 3 vạch rời. Muốn tìm 1/3 số sách đó, bạn Tùng làm theo sơ đồ sau. Bước nào sai?","en":"Tally marks for donated books show 3 bundles of 5 marks and 3 single marks. To find 1/3 of the books, Tung follows this chart. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Cách đếm các bó vạch bằng phép nhân ở bước đầu đã đúng. Con hãy kiểm tra lần lượt từng bước xem bước nào sai phép tính.","en":"Counting the tally bundles by multiplication is right. Check each step in order to see where the wrong operation is used."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử vẽ các vạch rời cạnh các bó rồi đếm tất cả xem có khớp với bước này không.","en":"Draw the loose marks beside the bundles and count them all. Does it match this step?"}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Một phần ba của một nhóm phải nhỏ hơn cả nhóm. Con thử so kết quả cuối với tổng số sách ban đầu xem sao.","en":"One third of a group must be smaller than the whole group. Compare the final result with the total number of books."}}],
          {"vi":"Tổng số sách là 3 × 5 + 3 = 18 quyển. Muốn tìm 1/3 của 18, phải chia cho 3 (18 : 3 = 6), không phải nhân 3, nên Bước 3 sai.","en":"The total is 3 × 5 + 3 = 18 books. To find 1/3 of 18, divide by 3 (18 : 3 = 6) rather than multiply by 3, so Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"B1: 3 × 5 = 15","en":"Step 1: 3 × 5 = 15"},{"vi":"B2: 15 + 3 = 18","en":"Step 2: 15 + 3 = 18"},{"vi":"B3: 18 × 3 = 54","en":"Step 3: 18 × 3 = 54"}],"alt":{"vi":"Sơ đồ 3 bước: B1 là 3 × 5 = 15; B2 là 15 + 3 = 18; B3 là 18 × 3 = 54.","en":"A 3-step chart: Step 1 is 3 × 5 = 15; Step 2 is 15 + 3 = 18; Step 3 is 18 × 3 = 54."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);
